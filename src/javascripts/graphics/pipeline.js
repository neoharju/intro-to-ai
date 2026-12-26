// The GPU side of a view of the renderer (the header, or the course map of the front page): its programs, buffers,
// textures and render targets, and the passes of a frame:
//
//   1. the scene, into a half-float target, all additive: the dust, the edges, the links, the nodes, the signals and
//      the light of the intro;
//   2. bloom: the scene filtered down a chain of half-size targets and back up (shaders.js);
//   3. the composite into the canvas: tone mapping or ink, atmosphere, fade, grain and vignette.
//
// The view (hero-view.js, map-view.js) computes what moves and fills `frame` with it; this module only uploads it
// (the nodes as a small texture, the alphas of the edges, the links and the signals as buffers: at most 18 kB a
// frame, written into storage allocated once) and draws, with fewer than twenty draw calls whatever the size of the
// scene. The edges themselves (which nodes they join, how they bend, their colour) change only with a formation
// (setEdges).
import * as shaders from './shaders';
import { FORMATS, createDataTexture, createProgram, createTarget, deleteTarget, staticBuffer, streamBuffer } from './gl';

// Segments of an edge's strip: enough for the arcs of attention to look round.
const SEGMENTS = 12;
// The most pixels a canvas is drawn with (a 4K screen at twice the density would otherwise be 7 million).
const MOST_PIXELS = 3.4e6;

export function backingRatio(width, height, ratio) {
  return Math.min(ratio, Math.sqrt(MOST_PIXELS / Math.max(1, width * height)));
}

export function createPipeline(gl, capacity, { timing = false, failed } = {}) {
  const float = Boolean(gl.getExtension('EXT_color_buffer_float'));
  const timer = timing ? gl.getExtension('EXT_disjoint_timer_query_webgl2') : null;
  const parallel = gl.getExtension('KHR_parallel_shader_compile');
  const make = (vertex, fragment) => createProgram(gl, vertex, fragment, parallel);
  const program = {
    dust: make(shaders.DUST_VERTEX, shaders.DUST_FRAGMENT),
    edge: make(shaders.EDGE_VERTEX, shaders.EDGE_FRAGMENT),
    link: make(shaders.LINK_VERTEX, shaders.LINK_FRAGMENT),
    node: make(shaders.NODE_VERTEX, shaders.NODE_FRAGMENT),
    signal: make(shaders.SIGNAL_VERTEX, shaders.SIGNAL_FRAGMENT),
    flare: make(shaders.FLARE_VERTEX, shaders.FLARE_FRAGMENT),
    down: make(shaders.FULLSCREEN_VERTEX, shaders.DOWNSAMPLE_FRAGMENT),
    up: make(shaders.FULLSCREEN_VERTEX, shaders.UPSAMPLE_FRAGMENT),
    composite: make(shaders.FULLSCREEN_VERTEX, shaders.COMPOSITE_FRAGMENT),
  };
  const programs = Object.values(program);
  let compiled = false;

  // The corners of a sprite, the (t, side) pairs of a strip, and the two ends of a link.
  const strip = new Float32Array((SEGMENTS + 1) * 4);

  for (let k = 0; k <= SEGMENTS; k++) {
    strip.set([k / SEGMENTS, -1, k / SEGMENTS, 1], k * 4);
  }

  const quad = staticBuffer(gl, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]));
  const stripBuffer = staticBuffer(gl, strip);
  const ends = staticBuffer(gl, new Float32Array([0, -1, 0, 1, 1, -1, 1, 1]));
  const alphas = streamBuffer(gl, capacity.edges * 4);
  const links = streamBuffer(gl, capacity.links * 16);
  const signals = streamBuffer(gl, capacity.signals * 16);

  // Vertex arrays: attribute 0 is per vertex, attribute 1 per instance.
  function vertexArray(perVertex, perInstance, size) {
    const vao = gl.createVertexArray();

    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, perVertex);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    if (perInstance) {
      gl.bindBuffer(gl.ARRAY_BUFFER, perInstance);
      gl.enableVertexAttribArray(1);
      gl.vertexAttribPointer(1, size, gl.FLOAT, false, 0, 0);
      gl.vertexAttribDivisor(1, 1);
    }

    gl.bindVertexArray(null);

    return vao;
  }

  const vao = {
    sprite: vertexArray(quad),
    edge: vertexArray(stripBuffer, alphas, 1),
    link: vertexArray(ends, links, 4),
    signal: vertexArray(quad, signals, 4),
    fullscreen: gl.createVertexArray(),
  };

  // The nodes are written every frame into one of two textures in turn, so that a frame never waits for the GPU to
  // finish reading the texture of the frame before.
  const nodeTextures = [createDataTexture(gl, capacity.nodes, 3), createDataTexture(gl, capacity.nodes, 3)];
  const edgeTexture = createDataTexture(gl, capacity.edges, 3);
  const queries = timer ? Array.from({ length: 4 }, () => gl.createQuery()) : [];
  const pending = [];
  // The GPU times of the frames since the debug statistics last asked (hero-render.js).
  const times = timer ? new Float32Array(2048) : null;
  let timed = 0;
  let frames = 0;
  let scene = null;
  let chain = [];
  let canvasWidth = 0;
  let canvasHeight = 0;
  // Without float targets the scene is drawn at a quarter of its values into 8 bits, and scaled back up.
  const hdr = float ? 1 : 0.25;

  function target(width, height, formats) {
    for (const format of formats) {
      const made = createTarget(gl, width, height, format);

      if (made) {
        return made;
      }
    }

    return null;
  }

  // Gives back the render targets (the bulk of the GPU memory); resize() makes them again.
  function release() {
    deleteTarget(gl, scene);
    chain.forEach(level => deleteTarget(gl, level));
    scene = null;
    chain = [];
  }

  // The canvas is `width` x `height` pixels; the scene and its bloom are drawn at `scale` of that (1, or less when
  // frames are slow).
  function resize(width, height, scale) {
    const sceneWidth = Math.max(1, Math.round(width * scale));
    const sceneHeight = Math.max(1, Math.round(height * scale));

    canvasWidth = width;
    canvasHeight = height;

    if (scene && scene.width === sceneWidth && scene.height === sceneHeight) {
      return true;
    }

    release();
    scene = target(sceneWidth, sceneHeight, float ? [FORMATS.half, FORMATS.byte] : [FORMATS.byte]);

    const levels = Math.max(1, Math.min(6, Math.floor(Math.log2(Math.min(sceneWidth, sceneHeight))) - 2));

    for (let k = 1; k <= levels && scene; k++) {
      const level = target(Math.max(1, sceneWidth >> k), Math.max(1, sceneHeight >> k),
        float ? [FORMATS.small, FORMATS.half, FORMATS.byte] : [FORMATS.byte]);

      if (!level) {
        break;
      }

      chain.push(level);
    }

    return Boolean(scene && chain.length);
  }

  // The edges `offset` to `offset + count`: three rows of `count` texels in `data` (shaders.js).
  function setEdges(offset, count, data) {
    if (count > 0) {
      gl.bindTexture(gl.TEXTURE_2D, edgeTexture);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, offset, 0, count, 3, gl.RGBA, gl.FLOAT, data);
    }
  }

  function common(p, frame, scale) {
    const u = p.uniforms;

    gl.useProgram(p.program);
    gl.uniformMatrix4fv(u.uViewProj, false, frame.viewProj);
    gl.uniform2f(u.uViewport, scene.width, scene.height);
    gl.uniform1f(u.uScale, scale);
    gl.uniform1f(u.uFocal, frame.focal);
    gl.uniform1f(u.uFocus, frame.focus);
    gl.uniform1f(u.uAperture, frame.aperture);
    gl.uniform1i(u.uNodes, 0);

    if (u.uEdges) {
      gl.uniform1i(u.uEdges, 1);
      gl.uniformMatrix3fv(u.uTurn, false, frame.turn);
      gl.uniform3fv(u.uSpan, frame.span);
    }

    return u;
  }

  function drawFlare(frame, scale, light, mode) {
    const u = common(program.flare, frame, scale);

    gl.uniform3fv(u.uCenter, light.center);
    gl.uniform4f(u.uShape, light.size, light.spread, light.intensity * hdr, 0);
    gl.uniform1f(u.uMode, mode);
    gl.uniform3fv(u.uColor, light.color);
    gl.bindVertexArray(vao.sprite);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  // The GPU times of the frames whose queries have finished (EXT_disjoint_timer_query_webgl2, only when timing).
  function collect() {
    while (pending.length && gl.getQueryParameter(pending[0], gl.QUERY_RESULT_AVAILABLE)) {
      const query = pending.shift();

      if (!gl.getParameter(timer.GPU_DISJOINT_EXT) && timed < times.length) {
        times[timed++] = gl.getQueryParameter(query, gl.QUERY_RESULT) / 1e6;
      }
    }
  }

  function readTimes(out) {
    for (let k = 0; k < timed; k++) {
      out.push(times[k]);
    }

    timed = 0;
  }

  // Whether every program has compiled (without waiting for the driver). If one cannot be, `failed` gets the error.
  function ready() {
    try {
      compiled = compiled || programs.every(p => p.ready());
    } catch (error) {
      failed(error);
    }

    return compiled;
  }

  // Draws a frame; false if the programs are still compiling.
  function render(frame, ratio) {
    if (!scene || !ready()) {
      return false;
    }

    if (timer) {
      collect();
    }

    const scale = ratio * scene.width / canvasWidth;
    const nodes = nodeTextures[frames & 1];
    const query = timer && pending.length < queries.length ? queries[frames % queries.length] : null;

    frames += 1;

    if (query) {
      gl.beginQuery(timer.TIME_ELAPSED_EXT, query);
    }

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, nodes);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, capacity.nodes, 3, gl.RGBA, gl.FLOAT, frame.nodes);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, edgeTexture);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindBuffer(gl.ARRAY_BUFFER, alphas);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, frame.edgeAlpha, 0, capacity.edges);

    if (frame.linkCount) {
      gl.bindBuffer(gl.ARRAY_BUFFER, links);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, frame.links, 0, frame.linkCount * 4);
    }

    if (frame.signalCount) {
      gl.bindBuffer(gl.ARRAY_BUFFER, signals);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, frame.signals, 0, frame.signalCount * 4);
    }

    // 1. The scene.
    gl.bindFramebuffer(gl.FRAMEBUFFER, scene.framebuffer);
    gl.viewport(0, 0, scene.width, scene.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);

    let u = common(program.dust, frame, scale);

    gl.uniform3fv(u.uBoxMin, frame.dust.min);
    gl.uniform3fv(u.uBoxSize, frame.dust.size);
    gl.uniform1f(u.uTime, frame.time);
    gl.uniform3f(u.uDustColor, frame.dust.color[0] * hdr, frame.dust.color[1] * hdr, frame.dust.color[2] * hdr);
    gl.uniform4fv(u.uShock, frame.shock);
    gl.bindVertexArray(vao.sprite);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, frame.dust.count);

    // The brightness of the edges, links, nodes and signals is scaled with `hdr` through the nodes' colours (row
    // 1 of the node texture), which the view writes already scaled: see `frame.hdr`.
    common(program.edge, frame, scale);
    gl.bindVertexArray(vao.edge);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (SEGMENTS + 1) * 2, capacity.edges);

    if (frame.linkCount) {
      u = common(program.link, frame, scale);
      gl.uniform3fv(u.uLinkTint, frame.linkTint);
      gl.bindVertexArray(vao.link);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, frame.linkCount);
    }

    common(program.node, frame, scale);
    gl.bindVertexArray(vao.sprite);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, capacity.nodes);

    if (frame.signalCount) {
      common(program.signal, frame, scale);
      gl.bindVertexArray(vao.signal);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, frame.signalCount);
    }

    if (frame.flare.intensity > 0) {
      drawFlare(frame, scale, frame.flare, 0);
    }

    if (frame.ring.intensity > 0) {
      drawFlare(frame, scale, frame.ring, 1);
    }

    // 2. Bloom, down the chain and back up (adding each level to the one above).
    gl.disable(gl.BLEND);
    gl.bindVertexArray(vao.fullscreen);
    gl.useProgram(program.down.program);
    gl.uniform1i(program.down.uniforms.uSource, 0);

    for (let k = 0; k < chain.length; k++) {
      const source = k ? chain[k - 1] : scene;

      gl.bindFramebuffer(gl.FRAMEBUFFER, chain[k].framebuffer);
      gl.viewport(0, 0, chain[k].width, chain[k].height);
      gl.bindTexture(gl.TEXTURE_2D, source.texture);
      gl.uniform2f(program.down.uniforms.uTexel, 1 / source.width, 1 / source.height);
      gl.uniform1f(program.down.uniforms.uFirst, k ? 0 : 1);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    gl.enable(gl.BLEND);
    gl.useProgram(program.up.program);
    gl.uniform1i(program.up.uniforms.uSource, 0);

    for (let k = chain.length - 1; k > 0; k--) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, chain[k - 1].framebuffer);
      gl.viewport(0, 0, chain[k - 1].width, chain[k - 1].height);
      gl.bindTexture(gl.TEXTURE_2D, chain[k].texture);
      gl.uniform2f(program.up.uniforms.uTexel, 1 / chain[k].width, 1 / chain[k].height);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    gl.disable(gl.BLEND);

    // 3. The composite.
    const c = frame.composite;

    u = program.composite.uniforms;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvasWidth, canvasHeight);
    gl.useProgram(program.composite.program);
    gl.bindTexture(gl.TEXTURE_2D, scene.texture);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, chain[0].texture);
    gl.activeTexture(gl.TEXTURE0);
    gl.uniform1i(u.uScene, 0);
    gl.uniform1i(u.uBloom, 1);
    gl.uniform1f(u.uBloomStrength, c.bloom);
    gl.uniform1f(u.uExposure, c.exposure / hdr);
    gl.uniform1f(u.uLight, c.light);
    gl.uniform3fv(u.uPaper, c.paper);
    gl.uniform4fv(u.uFade, c.fade);
    gl.uniform4fv(u.uPool, c.pool);
    gl.uniform3fv(u.uPoolColor, c.poolColor);
    gl.uniform3fv(u.uWave, c.wave);
    gl.uniform1f(u.uGrain, c.grain);
    gl.uniform1f(u.uSeed, c.seed);
    gl.uniform1f(u.uVignette, c.vignette);
    gl.uniform1f(u.uAspect, canvasWidth / canvasHeight);
    gl.uniform1f(u.uTime, frame.time);
    gl.uniform4fv(u.uText, c.text);
    gl.uniform1f(u.uTexts, c.texts);
    gl.uniform2f(u.uCanvas, frame.width, frame.height);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindVertexArray(null);

    if (query) {
      gl.endQuery(timer.TIME_ELAPSED_EXT);
      pending.push(query);
    }

    return true;
  }

  return {
    ready,
    resize,
    release,
    setEdges,
    render,
    readTimes: timer ? readTimes : null,
    hdr,
    // For the debug statistics (hero-render.js): the draw calls of a frame, at most.
    drawCalls: () => 7 + chain.length * 2,
  };
}
