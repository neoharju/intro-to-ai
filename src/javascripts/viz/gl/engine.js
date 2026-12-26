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
// The scene follows the time the GPU takes: when frames take more than 85 % of the screen's interval, it is rendered at a
// lower scale and scaled up by the composite, but never with less than one pixel for each of the page's (CSS) pixels, as
// hair, leaves and fine lines would blur. If that is not enough, every second refresh of the screen is left out: an even
// 30 frames a second look better than 40 uneven ones. Both go back up when there is room again. A lost context (the GPU
// reset, or the browser reclaimed it) is rebuilt when it is restored, with the scene's state intact.
//
// A scene with water sets engine.reflection = { height }: before the colour pass the scene is drawn again, mirrored
// in the plane y = height and clipped to what lies above it (an oblique near plane), at half the resolution, into a
// texture on unit 2 that the water samples at its own pixel (scene.draw('reflection')).
import { createCamera } from './camera';
import { studio as makeStudio } from './environment';
import { createFramebuffer, createMesh, createProgram, createRenderbuffer, createTexture, drawMesh, finishProgram } from './gpu';
import { quad } from './geometry';
import { mat4, multiply } from './math';
import { MIST_UNIT } from './mist';
import { createPost } from './post';
import { createShadows } from './shadow';
import { FRAME, FRAME_FLOATS, HEADER, LIGHTING, OUTPUT, SHADOW_FRAGMENT } from './shaders';
import { createText } from './text';

// Texture units: post-processing uses 0 and 1, the scenes 2 to 4 (2 is the reflection, when a scene has one) and 8
// and up, the glyph atlas 5, the shadow map 6 and 7.
const SHADOW_UNITS = { uShadowMap: 6, uShadowDepth: 7 };
const DEBUG_FRAMES = 4096;
// The cadence cap, as for the header (hero-render.js): a frame is drawn no sooner than GAP after the last one, so
// a screen of up to 100 Hz gets every frame and a faster one every second (third, fourth) frame: 60 to 100 frames
// a second. Everything moves by time, not by frame, so the cap changes no speed.
const GAP = 9.2;
// At most this many pixels in the scene's target (about 1920 x 1250): a very large canvas at a high pixel ratio
// renders at a lower scale and is scaled up by the composite.
const MAX_PIXELS = 2.4e6;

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
  // Shadows reach only so far from what stands on the floor: beyond, the floor is lit without asking (a quad of pixels at a time, for
  // its four share what they find).
  float shadow = shared(vec2(outside)).x > uFootprint2.z ? 1.0 : mix(1.0, shadowAt(vWorld, vec3(0.0, 1.0, 0.0)), uShadow.w);
  float contact = 1.0 - uFootprint2.x * exp(-max(outside, 0.0) / uFootprint2.y);
  vec2 d = vWorld.xz - uFootprint.xy;
  float pool = 1.0 + uFloor.z * exp(-dot(d, d) / (uFloor.y * uFloor.y));

  writeColor(uBackdrop.rgb * shadow * contact * pool, 1.0);
}
`;

// Makes the renderer of a canvas; null if the browser gives no WebGL 2 context for it.
export function createEngine(canvas, options, post) {
  const gl = canvas.getContext('webgl2', {
    alpha: false, antialias: false, depth: false, stencil: false, premultipliedAlpha: true, preserveDrawingBuffer: false,
  });

  if (!gl) {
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
  const queries = timer ? [gl.createQuery(), gl.createQuery(), gl.createQuery(), gl.createQuery()] : [];
  const pending = [];
  const settings = { exposure: 1, bloom: 0, vignette: 0, seed: 0 };
  // The figure's messages that arrive while the scene's module is still loading.
  const early = [];
  let gpu = null;
  let scene = null;
  let camera = null;
  let text = null;
  let atlas = null;
  let lost = false;
  let started = false;
  // The page's colours that the scene wears.
  let dressed = null;
  let ready = false;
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
  // Every how manieth refresh of the screen is drawn; how many easy frames there must be before more is tried, and whether
  // more was tried last.
  let rest = 1;
  let patience = 240;
  let tried = false;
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
    // A plane of water to reflect the scene in: { height }, or null; and whether the reflection of this frame was
    // drawn (false if the driver cannot render to its texture: the water then reflects only the studio).
    reflection: null,
    reflected: false,
    // The mist that the scene stands in (mist.js), or null: a scene that has one sets it before it makes its programs.
    mist: null,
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
    light,
  };

  // A program of the scene: `vertex` and `fragment` are the scene's GLSL, put after the shared code (shaders.js).
  // With `shadow`, also its variant for the shadow pass (the vertex shader with SHADOW defined, depth only).
  function program({ vertex, fragment, samplers = {}, shadow = false }) {
    const units = { ...samplers, ...SHADOW_UNITS, uAir: MIST_UNIT };
    const entry = {
      color: createProgram(gl, `${HEADER}${FRAME}${vertex}`,
        `${HEADER}${engine.mist ? '#define MIST\n' : ''}${FRAME}${LIGHTING}${OUTPUT}${fragment}`, units),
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

  // Waits for every program made so far; false (and the figure falls back) if one does not link.
  function finishPrograms() {
    try {
      gpu.post.finish();

      while (pending.length) {
        finishProgram(gl, pending.shift());
      }

      return true;
    } catch (error) {
      if (!gl.isContextLost()) {
        console.warn(error.message);
        post({ type: 'fail', id, reason: 'shader' });
      }

      return false;
    }
  }

  // The least scale: a pixel drawn for each of the page's.
  const least = () => Math.max(0.5, Math.min(1, 1 / ratio));

  function updateRenderSize() {
    scale = Math.max(scale, least());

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

    if (camera) {
      camera.resize(width, height);
    }

    updateRenderSize();

    if (!gpu.post.resize(renderWidth, renderHeight)) {
      post({ type: 'fail', id, reason: 'targets' });
      return false;
    }

    return true;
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
  // The camera's matrices mirrored in the plane y = h, for the reflection pass: the view after the reflection
  // (x, y, z) -> (x, 2h - y, z), and a projection whose near plane is the water's plane (Lengyel's oblique clipping),
  // so that nothing below the water is drawn into the reflection.
  const mirrored = { mirror: mat4(), view: mat4(), projection: mat4(), viewProj: mat4() };

  function mirrorCamera(h) {
    const { mirror, view, projection, viewProj } = mirrored;
    const v = camera.view;

    mirror[5] = -1;
    mirror[13] = 2 * h;
    multiply(view, v, mirror);
    projection.set(camera.projection);

    // The plane y = h in the mirrored world keeps what lies below it (the images of what stands above the water):
    // normal (0, -1, 0) through (0, h, 0), carried into the camera's space by its view.
    const nx = -v[4];
    const ny = -v[5];
    const nz = -v[6];
    const px = v[4] * h + v[12];
    const py = v[5] * h + v[13];
    const pz = v[6] * h + v[14];
    const cw = -(nx * px + ny * py + nz * pz);
    const p = projection;
    const qx = (Math.sign(nx) + p[8]) / p[0];
    const qy = (Math.sign(ny) + p[9]) / p[5];
    const qw = (1 + p[10]) / p[14];
    const s = 2 / (nx * qx + ny * qy - nz + cw * qw);

    p[2] = nx * s;
    p[6] = ny * s;
    p[10] = nz * s + 1;
    p[14] = cw * s;
    multiply(viewProj, projection, view);
  }

  // The reflection's target, at half the scene's resolution (made again when that changes); null if the driver
  // cannot render to it.
  function reflectionTarget() {
    const w = Math.max(1, Math.round(renderWidth / 2));
    const h = Math.max(1, Math.round(renderHeight / 2));
    let target = gpu.reflection;

    if (target && target.width === w && target.height === h) {
      return target.ok ? target : null;
    }

    if (target) {
      gl.deleteFramebuffer(target.framebuffer);
      gl.deleteTexture(target.texture);
      gl.deleteRenderbuffer(target.depth);
    }

    gl.activeTexture(gl.TEXTURE2);

    const texture = createTexture(gl, { width: w, height: h, internalFormat: gl.RGBA8, format: gl.RGBA, type: gl.UNSIGNED_BYTE });
    const depth = createRenderbuffer(gl, gl.DEPTH_COMPONENT24, w, h);
    const framebuffer = createFramebuffer(gl, texture, depth);

    target = { texture, depth, framebuffer, width: w, height: h, ok: Boolean(framebuffer) };
    gpu.reflection = target;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    return target.ok ? target : null;
  }

  // The scene mirrored in the water, into the reflection's texture (cleared to nothing: where its alpha is 0 the
  // water reflects the sky), and the frame's camera put back.
  function drawReflection() {
    const target = reflectionTarget();

    engine.reflected = Boolean(target);

    if (!target) {
      return;
    }

    const h = engine.reflection.height;

    mirrorCamera(h);
    frame.set(mirrored.view, 0);
    frame.set(mirrored.projection, 16);
    frame.set(mirrored.viewProj, 32);
    frame[65] = 2 * h - camera.eye[1];
    // (The mist is worked out for the reader's own view.)
    frame[219] = 0;
    gl.bindBuffer(gl.UNIFORM_BUFFER, gpu.ubo);
    gl.bufferSubData(gl.UNIFORM_BUFFER, 0, frame);

    // The texture is drawn into: it must not be bound where a pass could read it.
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, target.framebuffer);
    gl.viewport(0, 0, target.width, target.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clearDepth(1);
    gl.depthMask(true);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.enable(gl.CULL_FACE);
    gl.cullFace(gl.BACK);
    // A mirror turns every triangle over.
    gl.frontFace(gl.CW);
    gl.disable(gl.BLEND);
    scene.draw('reflection');
    gl.frontFace(gl.CCW);
    gl.disable(gl.BLEND);
    gl.depthMask(true);

    frame.set(camera.view, 0);
    frame.set(camera.projection, 16);
    frame.set(camera.viewProj, 32);
    frame[65] = camera.eye[1];
    frame[219] = misty() ? 1 : 0;
    gl.bindBuffer(gl.UNIFORM_BUFFER, gpu.ubo);
    gl.bufferSubData(gl.UNIFORM_BUFFER, 0, frame);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, target.texture);
  }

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
    frame[219] = 0;

    if (misty()) {
      engine.mist.aim(frame, 216);
    }

    gl.bindBuffer(gl.UNIFORM_BUFFER, gpu.ubo);
    gl.bufferSubData(gl.UNIFORM_BUFFER, 0, frame);
  }

  const misty = () => Boolean(engine.mist && engine.mist.ok);

  // Draws what the scene gives as the light sees it, through another of its cameras than the shadow map's.
  function withLight(viewProj, draw) {
    frame.set(viewProj, 48);
    gl.bindBuffer(gl.UNIFORM_BUFFER, gpu.ubo);
    gl.bufferSubData(gl.UNIFORM_BUFFER, 0, frame);
    draw();
    frame.set(gpu.shadows.viewProj, 48);
    gl.bufferSubData(gl.UNIFORM_BUFFER, 0, frame);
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

  // The resolution and the cadence follow the GPU's load (without timer queries: frames that come late). What was tried in
  // vain is tried again later, each time after twice as long.
  function adapt(late) {
    const heavy = timer ? load > 0.85 * rest : late;
    const easy = timer ? load < (rest > 1 ? 0.7 : 0.45) : !late;

    slow = heavy ? slow + 1 : 0;
    fast = easy ? fast + 1 : 0;

    const less = slow > 24 && (scale > least() || rest < 2);
    const more = fast > patience && (scale < 1 || rest > 1);

    if (!less && !more) {
      return;
    }

    const next = rest > 1 ? scale : less ? Math.max(least(), scale * 0.85) : Math.min(1, scale / 0.85);

    if (less && tried) {
      patience = Math.min(4000, patience * 2);
    }

    if (next === scale) {
      rest = less ? 2 : 1;
    } else {
      scale = next;
      updateRenderSize();
      gpu.post.resize(renderWidth, renderHeight);
    }

    tried = more;
    slow = 0;
    fast = 0;
  }

  function render(now) {
    const t0 = debug ? performance.now() : 0;
    const dt = last ? Math.min(0.1, (now - last) / 1000) : 1 / 60;
    const gap = last ? now - last : 0;

    // The interval of the screen: the shortest recent gap between frames (frames are drawn only when needed, so
    // longer gaps say nothing about the screen).
    if (gap > 4) {
      const beat = gap / rest;

      interval = beat < interval ? beat : interval + (Math.min(beat, 34) - interval) * 0.002;
    }

    last = now;

    const moving = camera.update(dt);

    if (hover && scene.hover) {
      camera.ray(hover.x, hover.y, hover.origin, hover.direction);
      scene.hover(hover.origin, hover.direction);
    }

    const active = scene.update ? scene.update(dt, now / 1000) : false;

    if (pending.length && !finishPrograms()) {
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

    if (misty()) {
      engine.mist.prepare(studio.light.direction, withLight);
      engine.mist.draw();
    }

    if (engine.reflection && scene.draw) {
      drawReflection();
    }

    gpu.post.begin(backdrop);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.enable(gl.CULL_FACE);
    gl.cullFace(gl.BACK);
    gl.disable(gl.BLEND);

    if (misty()) {
      engine.mist.behind();
    } else {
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
    adapt(continuous && gap > interval * (rest + 0.6));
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
    const renderer = gl.getExtension('WEBGL_debug_renderer_info');

    return {
      id,
      renderer: renderer ? gl.getParameter(renderer.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER),
      canvas: [canvas.width, canvas.height],
      render: [renderWidth, renderHeight],
      scale,
      rest,
      interval: summary(debug.intervals, debug.count),
      cpu: summary(debug.cpu, debug.count),
      gpu: summary(debug.gpu, debug.gpuCount),
      draws: summary(debug.draws, debug.count).median,
      caps,
      state: { started, visible, dirty, lost, ready },
    };
  }

  // Waits until the driver has compiled every program that was started, where it tells (elsewhere finishPrograms waits for
  // it): meanwhile the worker goes on with the page's other figures.
  async function compiled() {
    const parallel = gl.getExtension('KHR_parallel_shader_compile');
    const busy = ({ program }) => !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR);

    while (parallel && !gl.isContextLost() && (pending.some(busy) || gpu.post.programs.some(busy))) {
      await new Promise(resolve => {
        setTimeout(resolve, 8);
      });
    }
  }

  // The scene is there, and what it is drawn with: it begins (or goes on, after the context was lost), in the theme and
  // the size of now.
  function begin() {
    if (!finishPrograms() || !applySize()) {
      return;
    }

    if (dressed !== engine.colors) {
      applyTheme();
      scene.theme();
    }

    camera.setStill(engine.still);
    fitShadows();
    started = true;
    engine.redraw();
  }

  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    lost = true;
    pending.length = 0;
  });

  canvas.addEventListener('webglcontextrestored', () => {
    lost = false;
    extensions();

    // The queries of the lost context are gone with it.
    for (let i = 0; i < queries.length; i++) {
      queries[i] = gl.createQuery();
    }

    queryHead = 0;
    queryTail = 0;
    gpu = createGpu();

    if (text) {
      text.restore();
      pending.push(...text.programs);
    }

    if (scene) {
      scene.gpu();
      begin();
    }
  });

  gpu = createGpu();

  return {
    // Starts the scene once its module, what it loads and the glyph atlas are there.
    async start(module, glyphs, init, loaded) {
      if (lost) {
        post({ type: 'fail', id, reason: 'context' });
        return;
      }

      atlas = glyphs;
      text = createText(gl, atlas);
      pending.push(...text.programs);
      // A scene's camera: its options, or a function of the canvas's width that returns them.
      camera = createCamera(typeof module.camera === 'function' ? module.camera(width) : module.camera);
      camera.setStill(engine.still);
      Object.assign(engine, { camera, text, atlas });
      applyTheme();
      scene = module.default(engine, init, loaded);
      scene.gpu();
      early.splice(0).forEach(message => scene.message(message));
      await compiled();

      // (With its context lost it begins once that is restored; or never, if the figure is gone from the page.)
      if (!gl.isContextLost()) {
        begin();
      }
    },
    wants() {
      return started && !lost && visible && dirty && width > 0;
    },
    // Whether a frame wanted now is due under the cadence cap (and when every second refresh is left out).
    due(now) {
      return now - drawn >= GAP + (rest - 1) * interval;
    },
    frame(now) {
      if (!lost) {
        drawn = now;
        render(now);
      }
    },
    receive(message) {
      switch (message.type) {
        case 'resize':
          width = Math.max(1, message.width);
          height = Math.max(1, message.height);
          ratio = message.ratio || 1;

          if (started && applySize()) {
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
      if (scene && scene.dispose) {
        scene.dispose();
      }

      const extension = gl.getExtension('WEBGL_lose_context');

      if (extension) {
        extension.loseContext();
      }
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
