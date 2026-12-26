// The renderer of one 3D figure: its WebGL 2 context, the frame (camera, studio, shadow map, floor, HDR target and
// post-processing), the input of the reader, and the scene that fills it (scenes/*.js). It runs in the worker of
// the page's 3D figures (worker.js), on the canvas that the page handed over, or on the page itself where workers
// cannot draw; it does not know which.
//
// A frame:
//   1. the camera and the scene move on (the scene runs its simulation: Q-learning, the flock, the training);
//   2. the shared uniforms are written once (one uniform buffer for every program);
//   3. the shadow map is drawn again, if something in it moved;
//   4. the floor and the scene are drawn into the multisampled HDR target;
//   5. post-processing writes the frame into the canvas (post.js), and the scene adds what is flat on the screen
//      (labels, read-outs), crisp at the canvas's own resolution.
// A frame is drawn only when something changed (the camera moves or sways, the scene is running, the size or the
// theme changed): a figure at rest under reduced motion costs nothing.
//
// The resolution of the scene follows the time the GPU takes: when frames take more than 85 % of the screen's
// interval, the scene is rendered at a lower scale (down to half, and scaled up by the composite), and back up when
// there is room again.
//
// The context can be lost at any moment (the GPU was reset, or the browser reclaimed it), also before the first frame.
// The page then hides the canvas, which would turn black; once the context is back, everything on the GPU is made again
// (build), and the scene goes on where it was, or starts. If it does not come back while the reader is looking, the
// figure's 2D drawing takes over.
import { createCamera } from './camera';
import { studio as makeStudio } from './environment';
import { createMesh, createProgram, drawMesh, finishProgram } from './gpu';
import { quad } from './geometry';
import { createPost } from './post';
import { createShadows } from './shadow';
import { FRAME, FRAME_FLOATS, HEADER, LIGHTING, OUTPUT, SHADOW_FRAGMENT } from './shaders';
import { createText } from './text';
import { isSoftware, rendererName } from '../../renderer-name';

// Texture units: post-processing uses 0 and 1, the scenes 2 to 4, the glyph atlas 5, the shadow map 6 and 7.
const SHADOW_UNITS = { uShadowMap: 6, uShadowDepth: 7 };
const DEBUG_FRAMES = 4096;
// The cadence cap, as for the header (hero-render.js): a frame is drawn no sooner than GAP after the last one, so
// a screen of up to 100 Hz gets every frame and a faster one every second (third, fourth) frame: 60 to 100 frames
// a second. Everything moves by time, not by frame, so the cap changes no speed.
const GAP = 9.2;
// At most this many pixels in the scene's target (about 1920 x 1250): a very large canvas at a high pixel ratio
// renders at a lower scale and is scaled up by the composite.
const MAX_PIXELS = 2.4e6;
// How long a lost context has to come back while the figure is on screen. After a reset of the GPU the browser tries
// again about once a second; one that it took because the page has too many does not come back by itself.
const RESTORE_WAIT = 5000;
// How long a figure keeps its targets and its shadow map once it is off screen.
const KEEP_TARGETS = 3000;

const FLOOR_VERTEX = `
layout(location = 0) in vec3 aPosition;
uniform float uSize;
out vec3 vWorld;

void main() {
  vWorld = vec3(uFootprint.x + aPosition.x * uSize, uFloor.x, uFootprint.y + aPosition.z * uSize);
  gl_Position = uViewProj * vec4(vWorld, 1.0);
}
`;

// The floor is the colour of the page's figure stage (environment.js), darkened only by shadows and by the soft
// contact shadow around what stands on it, and lit by a pool of light in the dark theme: the scene stands on the
// page, with no visible edge.
const FLOOR_FRAGMENT = `
in vec3 vWorld;

void main() {
  vec2 q = abs(vWorld.xz - uFootprint.xy) - uFootprint.zw;
  float outside = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
  // Shadows reach only so far from what stands on the floor: beyond, the floor is lit without asking.
  float shadow = outside > uFootprint2.z ? 1.0 : mix(1.0, shadowAt(vWorld, vec3(0.0, 1.0, 0.0)), uShadow.w);
  float contact = 1.0 - uFootprint2.x * exp(-max(outside, 0.0) / uFootprint2.y);
  vec2 d = vWorld.xz - uFootprint.xy;
  float pool = 1.0 + uFloor.z * exp(-dot(d, d) / (uFloor.y * uFloor.y));

  writeColor(uBackdrop.rgb * shadow * contact * pool, 1.0);
}
`;

// Makes the renderer of a canvas; null if the browser gives no WebGL 2 context for it, or only one that the processor
// would draw without a graphics card (a few frames a second, at the cost of the whole page: the 2D figure is better
// then; options.software takes it all the same, to check the scenes on a machine without a GPU).
export function createEngine(canvas, options, post) {
  const gl = canvas.getContext('webgl2', {
    alpha: false, antialias: false, depth: false, stencil: false, premultipliedAlpha: true, preserveDrawingBuffer: false,
    failIfMajorPerformanceCaveat: !options.software,
  });

  if (!gl) {
    return null;
  }

  // The browser may have made one all the same.
  if (!options.software && isSoftware(gl)) {
    release();
    return null;
  }

  const caps = { floatTargets: false, maxSamples: 0, timer: false };
  let timer = null;

  // The extensions the engine uses: enabled again after a lost context, whose extensions are lost with it.
  function extensions() {
    timer = gl.getExtension('EXT_disjoint_timer_query_webgl2');
    caps.floatTargets = Boolean(gl.getExtension('EXT_color_buffer_float'));
    caps.maxSamples = gl.getParameter(gl.MAX_SAMPLES) || 0;
    caps.timer = Boolean(timer);
    gl.getExtension('KHR_parallel_shader_compile');
  }

  extensions();

  const id = options.id;
  const frame = new Float32Array(FRAME_FLOATS);
  const backdrop = new Float32Array(3);
  const debug = options.debug ? {
    intervals: new Float32Array(DEBUG_FRAMES), cpu: new Float32Array(DEBUG_FRAMES), gpu: new Float32Array(DEBUG_FRAMES),
    draws: new Float32Array(DEBUG_FRAMES), count: 0, gpuCount: 0, drawCalls: 0,
  } : null;
  // A ring of timer queries, reused: one in flight per frame, read a few frames later.
  const queries = [];
  const pending = [];
  const settings = { exposure: 1, bloom: 0, vignette: 0, seed: 0 };
  // The figure's messages that arrive while the scene's module is still loading.
  const early = [];
  // The scene's module, the glyph atlas and what the scene starts with, once they are there.
  let parts = null;
  let gpu = null;
  let scene = null;
  let camera = null;
  let text = null;
  // The page's colours that the scene wears.
  let dressed = null;
  // How often the GPU's side was built: a build that a lost context has overtaken goes no further.
  let builds = 0;
  let lost = false;
  let disposed = false;
  // The scene has begun: it takes the reader's input. And everything that a frame is drawn with is there: from then on,
  // except from a lost context until it is built again.
  let started = false;
  let whole = false;
  let ready = false;
  let restoreTimer = 0;
  let releaseTimer = 0;
  let visible = false;
  let dirty = true;
  let shadowsDirty = true;
  let last = 0;
  let width = Math.max(1, options.width);
  let height = Math.max(1, options.height);
  let ratio = options.ratio || 1;
  let scale = 1;
  let drawn = 0;
  let renderWidth = 1;
  let renderHeight = 1;
  let studio = null;
  // The screen's interval between frames, and how loaded the GPU is (an average of its time over that interval).
  let interval = 1000 / 60;
  let load = 0;
  let slow = 0;
  let fast = 0;
  let continuous = false;
  let queryHead = 0;
  let queryTail = 0;
  let hover = null;
  let press = null;
  // The pointer that the scene holds while the reader draws on it (see held() below), and where it is; and the
  // pointers that the camera has, in a scene that can hold one.
  const grip = { id: null, x: 0, y: 0, t: 0, origin: new Float32Array(3), direction: new Float32Array(3) };
  const fingers = new Set();

  const engine = {
    gl,
    caps,
    colors: options.colors,
    dark: options.dark,
    still: options.still,
    studio: null,
    camera: null,
    text: null,
    atlas: null,
    width,
    height,
    ratio,
    // The size of the scene's target in pixels (the canvas's, times the resolution scale).
    renderWidth: 1,
    renderHeight: 1,
    // What the scene stands on, and what the shadow map must cover (the scene sets them).
    // shadowReach: how far beyond the footprint a shadow can fall on the floor (no shadow lookups further out).
    floor: { height: 0, footprint: [0, 0, 1, 1], contact: 0.35, reach: 0.25, pool: 3, shadowReach: 2 },
    bounds: { center: [0, 0, 0], radius: 1 },
    lightCount: 0,
    // The density of the distance haze (shaders.js, shade): 0 for none.
    fog: 0,
    program,
    mesh: (geometry, instances) => createMesh(gl, geometry, instances),
    send: message => post({ type: 'scene', id, message }),
    redraw() {
      dirty = true;
      options.schedule();
    },
    shadowsMoved() {
      shadowsDirty = true;
    },
    // Draws the floor, for a scene that says it does so itself (scene.drawsFloor): after its opaque meshes, and before
    // what it blends over them. The floor's soft shadows are the dearest pixels of a frame, and this way they are
    // worked out only where the floor is seen. (Where a mesh stands on it, the mesh is in front, as in the other
    // order.)
    drawFloor() {
      gl.depthFunc(gl.LESS);
      drawFloor();
      gl.depthFunc(gl.LEQUAL);
    },
    light,
  };

  // A program of the scene: `vertex` and `fragment` are the scene's GLSL, put after the shared code (shaders.js).
  // With `shadow`, also its variant for the shadow pass (the vertex shader with SHADOW defined, depth only).
  function program({ vertex, fragment, samplers = {}, shadow = false }) {
    const units = { ...samplers, ...SHADOW_UNITS };
    const entry = {
      color: createProgram(gl, `${HEADER}${FRAME}${vertex}`, `${HEADER}${FRAME}${LIGHTING}${OUTPUT}${fragment}`, units),
      shadow: shadow ? createProgram(gl, `${HEADER}#define SHADOW\n${FRAME}${vertex}`, SHADOW_FRAGMENT, {}) : null,
    };

    pending.push(entry.color);

    if (entry.shadow) {
      pending.push(entry.shadow);
    }

    return entry;
  }

  function light(index, x, y, z, range, r, g, b) {
    const o = 124 + index * 8;

    frame[o] = x; frame[o + 1] = y; frame[o + 2] = z; frame[o + 3] = range;
    frame[o + 4] = r; frame[o + 5] = g; frame[o + 6] = b; frame[o + 7] = 0;
  }

  // The timer queries (made again after a lost context, with which they are gone).
  function createQueries() {
    queries.length = 0;
    queryHead = 0;
    queryTail = 0;

    while (timer && queries.length < 4) {
      queries.push(gl.createQuery());
    }
  }

  // The GPU's side of the frame (made again after a lost context).
  function createGpu() {
    const floorProgram = createProgram(gl, `${HEADER}${FRAME}${FLOOR_VERTEX}`, `${HEADER}${FRAME}${LIGHTING}${OUTPUT}${FLOOR_FRAGMENT}`, SHADOW_UNITS);
    const ubo = gl.createBuffer();

    gl.bindBuffer(gl.UNIFORM_BUFFER, ubo);
    gl.bufferData(gl.UNIFORM_BUFFER, frame.byteLength, gl.DYNAMIC_DRAW);
    gl.bindBufferBase(gl.UNIFORM_BUFFER, 0, ubo);
    pending.push(floorProgram);

    return {
      ubo,
      post: createPost(gl, caps),
      shadows: createShadows(gl, 1024),
      floor: { program: floorProgram, mesh: createMesh(gl, quad()) },
    };
  }

  // The driver refused something without which nothing can be drawn: the figure falls back. A context that is being
  // lost refuses everything too, a moment before the browser says so; then the figure is built again when it is back.
  function refused(reason, error) {
    const build = builds;

    whole = false;
    setTimeout(() => {
      if (build === builds && !disposed && !gl.isContextLost()) {
        options.fail(reason, error);
      }
    }, 100);
  }

  // Waits until the driver has compiled every program that was started, where it tells (elsewhere finishPrograms waits
  // for it): meanwhile the worker goes on with the page's other figures.
  async function compiled() {
    const parallel = gl.getExtension('KHR_parallel_shader_compile');
    const busy = ({ program }) => !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR);

    while (parallel && !gl.isContextLost() && (pending.some(busy) || gpu.post.programs.some(busy))) {
      await new Promise(resolve => {
        setTimeout(resolve, 8);
      });
    }
  }

  // Waits for every program made so far; false (and the figure falls back) if one does not link.
  function finishPrograms() {
    try {
      gpu.post.finish();

      while (pending.length) {
        finishProgram(gl, pending.shift());
      }

      return true;
    } catch (error) {
      refused('shader', error);

      return false;
    }
  }

  function updateRenderSize() {
    const fit = Math.min(1, scale, Math.sqrt(MAX_PIXELS / (width * height * ratio * ratio)));

    renderWidth = Math.max(1, Math.round(width * ratio * fit));
    renderHeight = Math.max(1, Math.round(height * ratio * fit));
    engine.renderWidth = renderWidth;
    engine.renderHeight = renderHeight;
  }

  function applySize() {
    canvas.width = Math.max(1, Math.round(width * ratio));
    canvas.height = Math.max(1, Math.round(height * ratio));
    engine.width = width;
    engine.height = height;
    engine.ratio = ratio;
    camera.resize(width, height);
    updateRenderSize();
  }

  // What a frame is drawn into: the targets, at the size of now, and the shadow map. False (and the figure falls back)
  // if the driver cannot make them.
  function makeTargets() {
    if (gpu.shadows.make()) {
      shadowsDirty = true;
    }

    if (gpu.post.resize(renderWidth, renderHeight)) {
      return true;
    }

    refused('targets');

    return false;
  }

  // They are most of what a figure takes of the GPU's memory, so a figure that has been off screen for a while gives
  // them back, and its next frame makes them again. The programs and the meshes stay, and the canvas keeps its picture.
  function releaseTargets() {
    clearTimeout(releaseTimer);

    if (!visible) {
      releaseTimer = setTimeout(() => {
        if (whole) {
          gpu.post.release();
          gpu.shadows.release();
        }
      }, KEEP_TARGETS);
    }
  }

  // A context that is lost while the reader looks at the figure has so long to come back.
  function awaitContext() {
    clearTimeout(restoreTimer);

    if (lost && visible) {
      restoreTimer = setTimeout(() => options.fail('lost'), RESTORE_WAIT);
    }
  }

  function applyTheme() {
    dressed = engine.colors;
    studio = makeStudio(engine.colors, engine.dark);
    engine.studio = studio;

    // The backdrop, compressed like every colour of the HDR target (shaders.js, writeColor).
    const peak = Math.max(...studio.backdrop);

    for (let i = 0; i < 3; i++) {
      backdrop[i] = studio.backdrop[i] / (1 + peak);
    }

    fitShadows();
  }

  function fitShadows() {
    if (gpu && studio) {
      gpu.shadows.fit(studio.light.direction, engine.bounds.center, engine.bounds.radius);
      shadowsDirty = true;
    }
  }

  // The shared uniforms of the frame (the layout of the Frame block in shaders.js).
  function writeFrame(time) {
    const { light: key, env } = studio;
    const w = renderWidth;
    const h = renderHeight;
    const { floor } = engine;

    frame.set(camera.view, 0);
    frame.set(camera.projection, 16);
    frame.set(camera.viewProj, 32);
    frame.set(gpu.shadows.viewProj, 48);
    frame[64] = camera.eye[0]; frame[65] = camera.eye[1]; frame[66] = camera.eye[2]; frame[67] = time;
    frame[68] = key.direction[0]; frame[69] = key.direction[1]; frame[70] = key.direction[2]; frame[71] = key.intensity;
    frame[72] = key.color[0]; frame[73] = key.color[1]; frame[74] = key.color[2]; frame[75] = gpu.shadows.penumbra;
    frame[76] = w; frame[77] = h; frame[78] = 1 / w; frame[79] = 1 / h;
    frame[80] = 1 / gpu.shadows.size; frame[81] = 0.001; frame[82] = gpu.shadows.ok ? 1 : 0; frame[83] = key.shadow;
    frame.set(env, 84);
    frame[156] = studio.backdrop[0]; frame[157] = studio.backdrop[1]; frame[158] = studio.backdrop[2]; frame[159] = engine.dark ? 1 : 0;
    frame[160] = studio.fog[0]; frame[161] = studio.fog[1]; frame[162] = studio.fog[2]; frame[163] = engine.fog;
    frame[164] = floor.height; frame[165] = floor.pool; frame[166] = studio.pool; frame[167] = engine.lightCount;
    frame[168] = floor.footprint[0]; frame[169] = floor.footprint[1]; frame[170] = floor.footprint[2]; frame[171] = floor.footprint[3];
    frame[172] = floor.contact; frame[173] = floor.reach; frame[174] = floor.shadowReach; frame[175] = 0;
    frame[176] = studio.exposure; frame[177] = engine.still ? 1 : 0; frame[178] = gpu.shadows.texel * 2.5; frame[179] = 0;
    frame.set(studio.sh, 180);
    // (New storage in every frame: the GPU may still be reading the last one's.)
    gl.bindBuffer(gl.UNIFORM_BUFFER, gpu.ubo);
    gl.bufferData(gl.UNIFORM_BUFFER, frame, gl.DYNAMIC_DRAW);
  }

  function drawFloor() {
    const { floor } = gpu;

    gl.useProgram(floor.program.program);
    gl.uniform1f(floor.program.uniforms.uSize, engine.bounds.radius * 40);
    drawMesh(gl, floor.mesh);
  }

  // GPU timer queries, read a few frames late (they are asynchronous): how long the GPU took for a frame. Returns
  // false when all four are still in flight (that frame is not timed).
  function beginQuery() {
    if (!timer || queryHead - queryTail >= queries.length) {
      return false;
    }

    gl.beginQuery(timer.TIME_ELAPSED_EXT, queries[queryHead % queries.length]);
    queryHead += 1;

    return true;
  }

  function readQueries() {
    while (queryTail < queryHead && gl.getQueryParameter(queries[queryTail % queries.length], gl.QUERY_RESULT_AVAILABLE)) {
      const query = queries[queryTail % queries.length];
      const disjoint = gl.getParameter(timer.GPU_DISJOINT_EXT);
      const ms = gl.getQueryParameter(query, gl.QUERY_RESULT) / 1e6;

      queryTail += 1;

      if (!disjoint) {
        load = load * 0.9 + (ms / interval) * 0.1;

        if (debug) {
          debug.gpu[debug.gpuCount % DEBUG_FRAMES] = ms;
          debug.gpuCount += 1;
        }
      }
    }
  }

  // The resolution follows the GPU's load (without timer queries: frames that come late).
  function adapt(late) {
    const heavy = timer ? load > 0.85 : late;
    const easy = timer ? load < 0.45 : !late;

    slow = heavy ? slow + 1 : 0;
    fast = easy ? fast + 1 : 0;

    let next = scale;

    if (slow > 24 && scale > 0.5) {
      next = Math.max(0.5, scale * 0.85);
    } else if (fast > 240 && scale < 1) {
      next = Math.min(1, scale / 0.85);
    }

    if (next !== scale) {
      scale = next;
      slow = 0;
      fast = 0;
      // The next frame makes its targets at the new size.
      updateRenderSize();
    }
  }

  function render(now) {
    const t0 = debug ? performance.now() : 0;
    const dt = last ? Math.min(0.1, (now - last) / 1000) : 1 / 60;
    const gap = last ? now - last : 0;

    // The interval of the screen: the shortest recent gap between frames (frames are drawn only when needed, so
    // longer gaps say nothing about the screen).
    if (gap > 4) {
      interval = gap < interval ? gap : interval + (Math.min(gap, 34) - interval) * 0.002;
    }

    last = now;

    const moving = camera.update(dt);

    if (hover && scene.hover) {
      camera.ray(hover.x, hover.y, hover.origin, hover.direction);
      scene.hover(hover.origin, hover.direction);
    }

    const active = scene.update ? scene.update(dt, now / 1000) : false;

    if ((pending.length && !finishPrograms()) || !makeTargets()) {
      return;
    }

    if (timer) {
      readQueries();
    }

    const query = beginQuery();

    writeFrame(now / 1000);

    if (shadowsDirty && gpu.shadows.ok && scene.draw) {
      gpu.shadows.begin();
      gl.enable(gl.CULL_FACE);
      gl.cullFace(gl.BACK);
      scene.draw('shadow');
      gl.disable(gl.POLYGON_OFFSET_FILL);
      shadowsDirty = false;
    }

    gpu.shadows.bind(SHADOW_UNITS.uShadowMap, SHADOW_UNITS.uShadowDepth);
    gpu.post.begin(backdrop);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.enable(gl.CULL_FACE);
    gl.cullFace(gl.BACK);
    gl.disable(gl.BLEND);

    if (!scene.drawsFloor) {
      drawFloor();
    }

    scene.draw('color');
    gl.disable(gl.BLEND);
    gl.depthMask(true);

    settings.exposure = studio.exposure;
    settings.bloom = engine.dark ? 0.085 : 0.035;
    settings.vignette = engine.dark ? 0.32 : 0.04;
    settings.seed = ((now % 997) / 997) * 61;
    gpu.post.end(canvas.width, canvas.height, settings);

    if (scene.overlay) {
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      scene.overlay(canvas.width, canvas.height);
      gl.disable(gl.BLEND);
    }

    if (query) {
      gl.endQuery(timer.TIME_ELAPSED_EXT);
    }

    // A late frame counts only when it followed another one at once (after a pause, a long gap is expected).
    adapt(continuous && gap > interval * 1.6);
    dirty = moving || active;
    continuous = dirty;

    if (debug) {
      const k = debug.count % DEBUG_FRAMES;

      debug.intervals[k] = gap;
      debug.cpu[k] = performance.now() - t0;
      debug.draws[k] = debug.drawCalls;
      debug.drawCalls = 0;
      debug.count += 1;
    }

    if (!ready) {
      ready = true;
      post({ type: 'ready', id });
    }
  }

  // Counts draw calls, for the debug report only (with fixed arities, so that counting allocates nothing).
  if (debug) {
    const { drawArrays, drawElements, drawArraysInstanced, drawElementsInstanced } = gl;

    gl.drawArrays = (a, b, c) => { debug.drawCalls += 1; drawArrays.call(gl, a, b, c); };
    gl.drawElements = (a, b, c, d) => { debug.drawCalls += 1; drawElements.call(gl, a, b, c, d); };
    gl.drawArraysInstanced = (a, b, c, d) => { debug.drawCalls += 1; drawArraysInstanced.call(gl, a, b, c, d); };
    gl.drawElementsInstanced = (a, b, c, d, e) => { debug.drawCalls += 1; drawElementsInstanced.call(gl, a, b, c, d, e); };
  }

  function percentile(values, p) {
    return values.length ? values[Math.min(values.length - 1, Math.floor(p * values.length))] : 0;
  }

  function summary(buffer, count) {
    const values = Array.from(buffer.subarray(0, Math.min(count, DEBUG_FRAMES))).filter(v => v > 0).sort((a, b) => a - b);

    return {
      frames: values.length,
      median: percentile(values, 0.5),
      p95: percentile(values, 0.95),
      p99: percentile(values, 0.99),
      max: values.length ? values[values.length - 1] : 0,
      // Late frames: an interval longer than one of a 60 Hz screen, or than two (timestamps carry some jitter).
      over16: values.filter(v => v > 17.5).length,
      over33: values.filter(v => v > 34).length,
    };
  }

  function report() {
    return {
      id,
      renderer: rendererName(gl),
      canvas: [canvas.width, canvas.height],
      render: [renderWidth, renderHeight],
      scale,
      interval: summary(debug.intervals, debug.count),
      cpu: summary(debug.cpu, debug.count),
      gpu: summary(debug.gpu, debug.gpuCount),
      draws: summary(debug.draws, debug.count).median,
      caps,
      state: { started, visible, dirty, lost, ready },
    };
  }

  // The scene is there, and what it is drawn with: it begins (or goes on, after the context was lost), in the theme and
  // the size of now.
  function begin() {
    applySize();

    if (!finishPrograms() || !makeTargets()) {
      return;
    }

    if (dressed !== engine.colors) {
      applyTheme();
      scene.theme();
    }

    if (scene.resize) {
      scene.resize(width, height);
    }

    camera.setStill(engine.still);
    fitShadows();
    started = true;
    whole = true;
    releaseTargets();
    engine.redraw();
  }

  // Makes everything on the GPU, and has the scene begin: at the start, and again whenever a lost context is back. The
  // scene itself is made once, on its first context.
  async function build() {
    const turn = (builds += 1);

    try {
      gpu = gpu || createGpu();

      if (scene) {
        text.restore();
        pending.push(...text.programs);
        scene.gpu();
      } else {
        const { module, glyphs, init } = parts;

        text = createText(gl, glyphs);
        pending.push(...text.programs);
        // A scene's camera: its options, or a function of the canvas's width that returns them.
        camera = createCamera(typeof module.camera === 'function' ? module.camera(width) : module.camera);
        camera.setStill(engine.still);
        Object.assign(engine, { camera, text, atlas: glyphs });
        applyTheme();

        const made = module.default(engine, init);

        made.gpu();
        scene = made;
      }

      early.splice(0).forEach(message => scene.message(message));
      await compiled();

      if (turn === builds && !disposed && !gl.isContextLost()) {
        begin();
      }
    } catch (error) {
      // On a lost context nothing can be made. The next build does it, when the context is back.
      if (!gl.isContextLost()) {
        throw error;
      }
    }
  }

  canvas.addEventListener('webglcontextlost', event => {
    // (Its own end, in dispose(), is for good.)
    if (disposed) {
      return;
    }

    event.preventDefault();
    lost = true;
    whole = false;
    ready = false;
    pending.length = 0;
    post({ type: 'lost', id });
    awaitContext();
  });

  canvas.addEventListener('webglcontextrestored', () => {
    if (disposed) {
      release();
      return;
    }

    lost = false;
    awaitContext();
    extensions();
    createQueries();
    gpu = null;

    if (parts) {
      build().catch(error => options.fail('error', error));
    }
  });

  // Gives the context back to the browser now, not when the canvas is collected as garbage.
  function release() {
    const extension = gl.getExtension('WEBGL_lose_context');

    if (extension) {
      extension.loseContext();
    }
  }

  // The programs of every scene are compiled while the scene's module loads.
  if (!gl.isContextLost()) {
    createQueries();
    gpu = createGpu();
  }

  return {
    // Starts the scene once its module and the glyph atlas are there. (Without a context at that moment, it starts when
    // the context is back.)
    async start(module, glyphs, init) {
      parts = { module, glyphs, init };

      if (!gl.isContextLost()) {
        await build();
      }
    },
    wants() {
      return whole && visible && dirty && width > 0;
    },
    // Whether a frame wanted now is due under the cadence cap.
    due(now) {
      return now - drawn >= GAP;
    },
    frame(now) {
      drawn = now;

      try {
        render(now);
      } catch (error) {
        // (A context that is lost meanwhile gives out nothing to draw with: the figure is built again when it is back.)
        if (!gl.isContextLost()) {
          throw error;
        }
      }
    },
    // What the scene has reached, as plain data, for whoever goes on with it when this renderer cannot.
    state() {
      return scene && scene.state ? scene.state() : null;
    },
    receive(message) {
      switch (message.type) {
        case 'resize':
          width = Math.max(1, message.width);
          height = Math.max(1, message.height);
          ratio = message.ratio || 1;

          if (started) {
            applySize();

            if (scene.resize) {
              scene.resize(width, height);
            }

            engine.redraw();
          }

          break;
        case 'visible':
          visible = message.visible;

          // No catching up after a pause: the next frame moves on by one frame's time.
          last = 0;
          releaseTargets();
          awaitContext();

          if (visible) {
            engine.redraw();
          }

          break;
        case 'theme':
          engine.colors = message.colors;
          engine.dark = message.dark;

          if (started) {
            applyTheme();
            scene.theme();
            engine.redraw();
          }

          break;
        case 'motion':
          engine.still = message.still;

          if (started) {
            camera.setStill(message.still);

            if (scene.motion) {
              scene.motion();
            }

            engine.redraw();
          }

          break;
        case 'input':
          if (started) {
            input(message);
          }

          break;
        case 'scene':
          if (scene) {
            scene.message(message.message);
            engine.redraw();
          } else {
            early.push(message.message);
          }

          break;
        case 'debug':
          if (message.action === 'report' && debug) {
            post({ type: 'debug', id, report: report() });
          } else if (message.action === 'reset' && debug) {
            debug.count = 0;
            debug.gpuCount = 0;
          } else if (message.action === 'lose') {
            const extension = gl.getExtension('WEBGL_lose_context');

            if (extension) {
              extension.loseContext();
              setTimeout(() => extension.restoreContext(), message.after || 500);
            }
          }

          break;
        default:
      }
    },
    dispose() {
      disposed = true;
      whole = false;
      clearTimeout(restoreTimer);
      clearTimeout(releaseTimer);

      if (scene && scene.dispose) {
        scene.dispose();
      }

      release();
    },
  };

  // A press that the scene takes for itself, in a scene with press(), drag() and release(): the reader draws on it
  // (the board of scenes/search.js), and the drag goes to the scene instead of turning the camera. A press that the
  // scene does not take turns the camera as in every scene. A second finger makes a gesture of two, which is always
  // the camera's (a pinch zooms): the scene lets go, with release(true) so that it can undo what the press did, and
  // the camera gets both pointers. Returns true when the event was the scene's.
  function held(event) {
    if (event.kind === 'down') {
      if (grip.id !== null) {
        scene.release(true);
        camera.input({ kind: 'down', pointerId: grip.id, x: grip.x, y: grip.y, t: grip.t });
        fingers.add(grip.id);
        grip.id = null;

        return false;
      }

      // A pointer that comes down while the camera has one joins the camera's gesture.
      if (fingers.size) {
        return false;
      }

      camera.ray(event.x, event.y, grip.origin, grip.direction);

      if (!scene.press(grip.origin, grip.direction, event.pointer)) {
        return false;
      }

      grip.id = event.pointerId;
      grip.x = event.x;
      grip.y = event.y;
      grip.t = event.t;

      return true;
    }

    if (grip.id === null || event.pointerId !== grip.id) {
      return false;
    }

    if (event.kind === 'move') {
      grip.x = event.x;
      grip.y = event.y;
      grip.t = event.t;
      camera.ray(event.x, event.y, grip.origin, grip.direction);
      scene.drag(grip.origin, grip.direction);
    } else if (event.kind === 'up' || event.kind === 'cancel') {
      grip.id = null;
      scene.release(event.kind === 'cancel');
    }

    return true;
  }

  // The reader's input: the camera turns and zooms; a point under the pointer (hover) or a tap goes to the scene.
  function input(event) {
    if (scene.press) {
      if (held(event)) {
        engine.redraw();
        return;
      }

      if (event.kind === 'down') {
        fingers.add(event.pointerId);
      } else if (event.kind === 'up' || event.kind === 'cancel') {
        fingers.delete(event.pointerId);
      }
    }

    if (event.kind === 'down') {
      press = { x: event.x, y: event.y, t: event.t, moved: false };
    } else if (event.kind === 'move' && press) {
      press.moved = press.moved || Math.hypot(event.x - press.x, event.y - press.y) > 6;
    }

    if (event.kind === 'move' && !event.buttons && event.pointer !== 'touch') {
      hover = hover || { x: 0, y: 0, origin: new Float32Array(3), direction: new Float32Array(3) };
      hover.x = event.x;
      hover.y = event.y;
    } else if (event.kind === 'leave') {
      hover = null;

      if (scene.hover) {
        scene.hover(null, null);
      }
    }

    if (event.kind === 'up' && press && !press.moved && event.t - press.t < 500 && scene.tap) {
      const origin = new Float32Array(3);
      const direction = new Float32Array(3);

      camera.ray(event.x, event.y, origin, direction);
      scene.tap(origin, direction);
    }

    if (event.kind === 'up' || event.kind === 'cancel') {
      press = null;
    }

    camera.input(event.kind === 'cancel' ? { ...event, kind: 'up' } : event);
    engine.redraw();
  }
}
