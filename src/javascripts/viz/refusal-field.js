// The surface of the refusal figure (refusal-render.js): P(refuse) over the map, drawn as a relief, with contour
// lines and the boundary P = 1/2. Two ways to draw it, behind one interface:
//
//   createGlField(canvas)  WebGL 2, on a canvas of its own under the points. A first pass evaluates the network on a
//                          grid of a point every GL_CELL CSS px, one fragment per point, into a half-float texture
//                          (8-bit where the GPU cannot render to half floats); a second pass draws every pixel from it:
//                          a bicubic sample, the ramp, the light on the slope from the screen-space derivatives, and
//                          contour lines antialiased by their distance in pixels (fwidth), at any pixel density. The
//                          network costs the CPU nothing: in the browser, the same grid in JavaScript took 10 to 16 ms
//                          a frame on the reference laptop. Returns null where WebGL 2 is missing.
//   createCpuField()       The same picture in JavaScript, onto the 2-D canvas of the points: the network on a coarser
//                          grid (GRID_POINTS points), shaded into an image that the canvas scales up, and contours by
//                          marching squares. For browsers without WebGL 2, and while a GL context is lost.
//
// Both keep two surfaces, the live one (of the network on show, evaluate()) and a held one (hold(): the picture as
// it is drawn at that moment), and draw a blend of the two (draw(blend), 0 the held one, 1 the live one): so a new
// model, a reset or a restart of training melts the old surface into the new one instead of cutting to it. Both can
// draw at a lower resolution (setScale(scale), from 1 down), which refusal-render.js asks for while frames come
// slowly: the WebGL surface at fewer pixels, which the browser scales up (the surface is smooth, and its lines keep
// their width in CSS px), the JavaScript one on a grid of fewer points.
import { HIDDEN, LAYOUT, contour, createFieldScratch, field } from './refusal-core';
import { layer } from './paint';

// The relief: P from 0 to 1 is RELIEF CSS px high; the light comes from the upper right and above, so that the rise
// towards refusal (which faces left) falls into shade and the highlands stand up from the plain.
const RELIEF = 64;
const LIGHT = [0.55, -0.42, 0.72];
// The contour lines, besides the boundary, and the line widths in CSS px.
const LEVELS = [0.1, 0.25, 0.75, 0.9];
const LEVEL_WIDTH = 0.75;
const BOUNDARY_WIDTH = 1.6;
const GL_CELL = 4;
// The grid of the CPU field: at most this many points, and a point at most every MIN_CELL CSS px.
const GRID_POINTS = 4800;
const MIN_CELL = 5;

// --- WebGL 2 ------------------------------------------------------------------------------------------------------

// The network, as in refusal-core.js: the weights in 175 vec4 (W1 by x and by y, b1, the 24 rows of W2, b2, w3, b3),
// and its rational tanh, so that the surface is the function whose probabilities the read-outs count.
const NETWORK = `
uniform vec4 u_w[175];

vec4 act(vec4 x) {
  vec4 c = clamp(x, -4.97, 4.97);
  vec4 c2 = c * c;
  vec4 t = c * (135135.0 + c2 * (17325.0 + c2 * (378.0 + c2))) / (135135.0 + c2 * (62370.0 + c2 * (3150.0 + c2 * 28.0)));
  return mix(t, sign(x), step(4.97, abs(x)));
}

// The first hidden layer, and the input of one unit of the second (row r of W2 times it).
vec4 h[6];

float row(int r) {
  return dot(u_w[r], h[0]) + dot(u_w[r + 1], h[1]) + dot(u_w[r + 2], h[2])
    + dot(u_w[r + 3], h[3]) + dot(u_w[r + 4], h[4]) + dot(u_w[r + 5], h[5]);
}

float refuse(vec2 p) {
  for (int q = 0; q < 6; q++) {
    h[q] = act(u_w[q] * p.x + u_w[6 + q] * p.y + u_w[12 + q]);
  }
  float z = u_w[174].x;
  // The second layer four units at a time: units 4g to 4g + 3, rows 18 + 24g, + 6, + 12, + 18.
  for (int g = 0; g < 6; g++) {
    int r = 18 + g * 24;
    z += dot(u_w[168 + g], act(u_w[162 + g] + vec4(row(r), row(r + 6), row(r + 12), row(r + 18))));
  }
  return 1.0 / (1.0 + exp(-z));
}`;

const VERTEX = `#version 300 es
in vec2 a_position;
void main() { gl_Position = vec4(a_position, 0.0, 1.0); }`;

// Pass 1: one fragment per point of the grid; texel (i, j) is the point u_origin + (i, j) · u_step of the plane.
const EVALUATE = `#version 300 es
precision highp float;
${NETWORK}
uniform vec2 u_origin;
uniform float u_step;
out vec4 o_value;
void main() {
  vec2 p = u_origin + floor(gl_FragCoord.xy) * u_step;
  o_value = vec4(refuse(p), 0.0, 0.0, 1.0);
}`;

// Holding the picture: the blend of the held and the live surface, as drawn now, into the other held texture.
const HOLD = `#version 300 es
precision highp float;
uniform sampler2D u_held;
uniform sampler2D u_live;
uniform float u_blend;
out vec4 o_value;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy);
  o_value = vec4(mix(texelFetch(u_held, t, 0).r, texelFetch(u_live, t, 0).r, u_blend), 0.0, 0.0, 1.0);
}`;

// Pass 2: every pixel of the canvas.
const DRAW = `#version 300 es
precision highp float;
uniform sampler2D u_held;
uniform sampler2D u_live;
uniform float u_blend;
uniform vec2 u_grid;
uniform vec4 u_map;
uniform vec3 u_origin;
uniform float u_ratio;
uniform float u_height;
uniform vec3 u_low;
uniform vec3 u_high;
uniform vec3 u_light;
uniform vec3 u_shade;
uniform vec2 u_amount;
uniform vec4 u_level;
uniform vec4 u_boundary;
uniform vec4 u_halo;
uniform float u_haloWidth;
uniform float u_levels[4];
out vec4 o_colour;

// Bicubic B-spline from four bilinear taps (GPU Gems 2, chapter 20): a smooth surface, so that the light and the
// contour lines show no trace of the grid.
vec4 cubic(float v) {
  vec4 n = vec4(1.0, 2.0, 3.0, 4.0) - v;
  vec4 s = n * n * n;
  float x = s.x;
  float y = s.y - 4.0 * s.x;
  float z = s.z - 4.0 * s.y + 6.0 * s.x;
  return vec4(x, y, z, 6.0 - x - y - z) * (1.0 / 6.0);
}

float bicubic(sampler2D tex, vec2 texel) {
  vec2 coord = texel - 0.5;
  vec2 f = fract(coord);
  coord -= f;
  vec4 xc = cubic(f.x);
  vec4 yc = cubic(f.y);
  vec4 c = coord.xxyy + vec2(-0.5, 1.5).xyxy;
  vec4 s = vec4(xc.xz + xc.yw, yc.xz + yc.yw);
  vec4 o = (c + vec4(xc.yw, yc.yw) / s) / u_grid.xxyy;
  float sx = s.x / (s.x + s.y);
  float sy = s.z / (s.z + s.w);
  return mix(mix(texture(tex, o.yw).r, texture(tex, o.xw).r, sx), mix(texture(tex, o.yz).r, texture(tex, o.xz).r, sx), sy);
}

// Coverage of a line of half-width w device px at distance d device px.
float line(float d, float w) {
  return clamp(w + 0.5 - d, 0.0, 1.0);
}

void main() {
  // The pixel in CSS px from the top left, then on the plane, then on the grid.
  vec2 css = vec2(gl_FragCoord.x, u_height - gl_FragCoord.y) / u_ratio;
  vec2 plane = vec2(css.x - u_map.y, u_map.z - css.y) / u_map.x;
  vec2 texel = (plane - u_origin.xy) / u_origin.z + 0.5;
  float p = mix(bicubic(u_held, texel), bicubic(u_live, texel), u_blend);

  // The slope per CSS px (screen y grows downwards), and the light on it relative to flat ground.
  vec2 slope = vec2(dFdx(p), -dFdy(p)) * u_ratio * ${RELIEF.toFixed(1)};
  vec3 l = vec3(${LIGHT.map(v => v.toFixed(2)).join(', ')});
  float shade = (-slope.x * l.x - slope.y * l.y + l.z) / sqrt(dot(slope, slope) + 1.0) - l.z;
  float e = p * p * (3.0 - 2.0 * p) * 0.65 + p * 0.35;
  vec3 colour = mix(u_low, u_high, e);
  colour = shade > 0.0 ? mix(colour, u_light, min(1.0, shade * u_amount.x)) : mix(colour, u_shade, min(1.0, -shade * u_amount.y));

  // Contour lines: the distance to each level in device px, from the gradient of p per pixel.
  float gradient = max(length(vec2(dFdx(p), dFdy(p))), 1e-6);
  float levels = 0.0;
  for (int i = 0; i < 4; i++) {
    levels = max(levels, line(abs(p - u_levels[i]) / gradient, ${(LEVEL_WIDTH / 2).toFixed(3)} * u_ratio));
  }
  colour = mix(colour, u_level.rgb, levels * u_level.a);
  float d = abs(p - 0.5) / gradient;
  colour = mix(colour, u_halo.rgb, line(d, u_haloWidth * 0.5 * u_ratio) * u_halo.a);
  colour = mix(colour, u_boundary.rgb, line(d, ${(BOUNDARY_WIDTH / 2).toFixed(2)} * u_ratio));
  o_colour = vec4(colour, 1.0);
}`;

function compile(gl, vertex, fragment) {
  const program = gl.createProgram();

  [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]].forEach(([type, source]) => {
    const shader = gl.createShader(type);

    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  });

  gl.bindAttribLocation(program, 0, 'a_position');
  gl.linkProgram(program);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  const uniforms = {};
  const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);

  for (let i = 0; i < count; i++) {
    const name = gl.getActiveUniform(program, i).name.replace(/\[0\]$/, '');

    uniforms[name] = gl.getUniformLocation(program, name);
  }

  return { program, uniforms };
}

// The weights of a network (refusal-core.js's flat layout) in the order of the shader's vec4s: the weights of x of
// the first layer, those of y, b1, then W2, b2, w3 and b3 as they are.
function pack(params, out) {
  const { W1, B1, W2, B2, W3, B3 } = LAYOUT;

  for (let j = 0; j < HIDDEN; j++) {
    out[j] = params[W1 + 2 * j];
    out[HIDDEN + j] = params[W1 + 2 * j + 1];
    out[2 * HIDDEN + j] = params[B1 + j];
    out[B2 + j] = params[B2 + j];
    out[W3 + j] = params[W3 + j];
  }

  for (let i = 0; i < HIDDEN * HIDDEN; i++) {
    out[W2 + i] = params[W2 + i];
  }

  out[B3] = params[B3];
}

// debug: measure the GPU time of each frame's passes (EXT_disjoint_timer_query_webgl2, where the GPU has it), for
// the measuring scripts only.
export function createGlField(canvas, debug = false) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, premultipliedAlpha: false, preserveDrawingBuffer: false });

  if (!gl) {
    return null;
  }

  const timer = debug ? gl.getExtension('EXT_disjoint_timer_query_webgl2') : null;
  const queries = [];
  const gpu = { total: 0, count: 0 };
  let query = null;

  const weights = new Float32Array(700);
  const levels = new Float32Array(LEVELS);
  const colours = {};
  const size = { width: 0, height: 0, ratio: 1, scale: 1, view: null, cols: 0, rows: 0, x0: 0, y0: 0, step: 1 };
  let programs = null;
  let buffer = null;
  let format = null;
  let live = null;
  let held = [null, null];
  let lost = false;

  function setup() {
    const evaluate = compile(gl, VERTEX, EVALUATE);
    const hold = compile(gl, VERTEX, HOLD);
    const draw = compile(gl, VERTEX, DRAW);

    if (!evaluate || !hold || !draw) {
      return false;
    }

    programs = { evaluate, hold, draw };
    buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    // One triangle that covers the viewport.
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    // Half floats where the GPU can render to them (EXT_color_buffer_float, checked on a real framebuffer), else
    // 8 bits: P in steps of 1/255, which still places the boundary within a fraction of a pixel.
    format = { internal: gl.RGBA8, type: gl.UNSIGNED_BYTE };

    if (gl.getExtension('EXT_color_buffer_float')) {
      const probe = target(1, 1, { internal: gl.R16F, type: gl.HALF_FLOAT, format: gl.RED });
      const complete = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;

      gl.deleteFramebuffer(probe.framebuffer);
      gl.deleteTexture(probe.texture);

      if (complete) {
        format = { internal: gl.R16F, type: gl.HALF_FLOAT, format: gl.RED };
      }
    }

    format.format = format.format || gl.RGBA;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    return true;
  }

  function target(width, height, kind = format) {
    const texture = gl.createTexture();

    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, kind.internal, width, height, 0, kind.format || gl.RGBA, kind.type, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const framebuffer = gl.createFramebuffer();

    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);

    return { texture, framebuffer };
  }

  function release(t) {
    if (t) {
      gl.deleteFramebuffer(t.framebuffer);
      gl.deleteTexture(t.texture);
    }
  }

  // The grid covers the canvas and two cells beyond each edge, so that the bicubic sample has neighbours there.
  function grid() {
    const { width, height, view } = size;

    size.step = GL_CELL / view.scale;
    size.cols = Math.ceil(width / GL_CELL) + 5;
    size.rows = Math.ceil(height / GL_CELL) + 5;
    size.x0 = (-2 * GL_CELL - view.cx) / view.scale;
    size.y0 = (view.cy - height - 2 * GL_CELL) / view.scale;
    [live, held[0], held[1]].forEach(release);
    live = target(size.cols, size.rows);
    held = [target(size.cols, size.rows), target(size.cols, size.rows)];

    // Nothing held yet: the plain, until the first hold().
    gl.clearColor(0, 0, 0, 1);
    [live, ...held].forEach(t => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, t.framebuffer);
      gl.clear(gl.COLOR_BUFFER_BIT);
    });
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }

  function pass(program, framebuffer, width, height) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
    gl.viewport(0, 0, width, height);
    gl.useProgram(program.program);
  }

  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    lost = true;
  });

  canvas.addEventListener('webglcontextrestored', () => {
    lost = false;
    live = null;
    held = [null, null];

    if (setup() && size.width) {
      grid();
    }
  });

  if (!setup()) {
    return null;
  }

  // The GPU time of the passes of finished frames (queries are read a few frames later, when the GPU has them).
  function collect() {
    while (queries.length && gl.getQueryParameter(queries[0], gl.QUERY_RESULT_AVAILABLE)) {
      const done = queries.shift();

      if (!gl.getParameter(timer.GPU_DISJOINT_EXT)) {
        gpu.total += gl.getQueryParameter(done, gl.QUERY_RESULT) / 1e6;
        gpu.count += 1;
      }

      gl.deleteQuery(done);
    }
  }

  return {
    gl: true,
    // Whether it can draw now (not while the context is lost).
    ready: () => !lost && Boolean(live),
    begin() {
      if (timer && !lost && !query) {
        collect();
        query = gl.createQuery();
        gl.beginQuery(timer.TIME_ELAPSED_EXT, query);
      }
    },
    end() {
      if (query) {
        gl.endQuery(timer.TIME_ELAPSED_EXT);
        queries.push(query);
        query = null;
      }
    },
    gpuTime: () => (gpu.count ? +(gpu.total / gpu.count).toFixed(3) : null),
    resize(width, height, ratio, view) {
      Object.assign(size, { width, height, ratio, view });
      canvas.width = Math.max(1, Math.round(width * ratio * size.scale));
      canvas.height = Math.max(1, Math.round(height * ratio * size.scale));

      if (!lost) {
        grid();
      }
    },
    // Fewer pixels for the second pass only: the grid of the first does not depend on the pixel density.
    setScale(scale) {
      size.scale = scale;
      canvas.width = Math.max(1, Math.round(size.width * size.ratio * scale));
      canvas.height = Math.max(1, Math.round(size.height * size.ratio * scale));
    },
    setColors(paint) {
      Object.assign(colours, paint);
    },
    evaluate(net) {
      if (lost || !live) {
        return;
      }

      const { evaluate } = programs;

      pack(net.params, weights);
      pass(evaluate, live.framebuffer, size.cols, size.rows);
      gl.uniform4fv(evaluate.uniforms.u_w, weights);
      gl.uniform2f(evaluate.uniforms.u_origin, size.x0, size.y0);
      gl.uniform1f(evaluate.uniforms.u_step, size.step);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    hold(blend) {
      if (lost || !live) {
        return;
      }

      const { hold } = programs;

      pass(hold, held[1].framebuffer, size.cols, size.rows);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, held[0].texture);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, live.texture);
      gl.uniform1i(hold.uniforms.u_held, 0);
      gl.uniform1i(hold.uniforms.u_live, 1);
      gl.uniform1f(hold.uniforms.u_blend, blend);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      held = [held[1], held[0]];
    },
    draw(blend) {
      if (lost || !live) {
        return;
      }

      const { draw } = programs;
      const u = draw.uniforms;
      const c = colours;
      const view = size.view;

      pass(draw, null, canvas.width, canvas.height);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, held[0].texture);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, live.texture);
      gl.uniform1i(u.u_held, 0);
      gl.uniform1i(u.u_live, 1);
      gl.uniform1f(u.u_blend, blend);
      gl.uniform2f(u.u_grid, size.cols, size.rows);
      gl.uniform4f(u.u_map, view.scale, view.cx, view.cy, 0);
      gl.uniform3f(u.u_origin, size.x0, size.y0, size.step);
      gl.uniform1f(u.u_ratio, canvas.width / size.width);
      gl.uniform1f(u.u_height, canvas.height);
      gl.uniform3fv(u.u_low, c.low);
      gl.uniform3fv(u.u_high, c.high);
      gl.uniform3fv(u.u_light, c.lightColour);
      gl.uniform3fv(u.u_shade, c.shadeColour);
      gl.uniform2f(u.u_amount, c.lit, c.shadow);
      gl.uniform4fv(u.u_level, c.levelColour);
      gl.uniform4fv(u.u_boundary, c.boundaryColour);
      gl.uniform4fv(u.u_halo, c.haloColour);
      gl.uniform1f(u.u_haloWidth, c.haloWidth);
      gl.uniform1fv(u.u_levels, levels);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    // Frees the GPU memory at once, when the page view ends (the worker would free it too, later).
    dispose() {
      const extension = gl.getExtension('WEBGL_lose_context');

      if (extension) {
        extension.loseContext();
      }
    },
  };
}

// --- JavaScript ---------------------------------------------------------------------------------------------------

export function createCpuField() {
  const grid = {
    cols: 0, rows: 0, cell: 1, live: null, held: null, values: null, image: null, layer: null, context: null,
    scratch: null, segments: null, counts: new Int32Array(LEVELS.length + 1),
  };
  const size = { width: 0, height: 0, ratio: 1, view: null };
  let colours = null;
  let shownBlend = -1;
  let scale = 1;

  // P → the ramp, lit by the slope of the surface (P as height), and the contour lines in grid coordinates (one run
  // of segments per level, the boundary last).
  function shade() {
    const { cols, rows, cell, values } = grid;
    const pixels = grid.image.data;
    const { ramp, lightColour, shadeColour, shadow, lit } = colours;
    const k = RELIEF / (2 * cell);
    const [lx, ly, lz] = LIGHT;

    for (let r = 0; r < rows; r++) {
      const up = r > 0 ? r - 1 : r;
      const down = r < rows - 1 ? r + 1 : r;

      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        const left = c > 0 ? c - 1 : c;
        const right = c < cols - 1 ? c + 1 : c;
        const sx = -(values[r * cols + right] - values[r * cols + left]) * k;
        const sy = -(values[down * cols + c] - values[up * cols + c]) * k;
        const light = (sx * lx + sy * ly + lz) / Math.sqrt(sx * sx + sy * sy + 1) - lz;
        const index = 3 * Math.min(255, Math.max(0, Math.round(values[i] * 255)));
        const amount = Math.min(1, Math.abs(light) * (light > 0 ? lit : shadow));
        const o = 4 * i;

        for (let channel = 0; channel < 3; channel++) {
          const base = ramp[index + channel];
          const toward = 255 * (light > 0 ? lightColour[channel] : shadeColour[channel]);

          pixels[o + channel] = base + (toward - base) * amount;
        }

        pixels[o + 3] = 255;
      }
    }

    grid.context.putImageData(grid.image, 0, 0);

    let n = 0;

    for (let l = 0; l <= LEVELS.length; l++) {
      const before = n;

      n += contour(values, cols, rows, l < LEVELS.length ? LEVELS[l] : 0.5, grid.segments.subarray(n));
      grid.counts[l] = n - before;
    }
  }

  function stroke(c, from, to, cell) {
    const segments = grid.segments;

    for (let n = from; n < to; n += 4) {
      c.moveTo(segments[n] * cell, segments[n + 1] * cell);
      c.lineTo(segments[n + 2] * cell, segments[n + 3] * cell);
    }
  }

  return {
    gl: false,
    ready: () => Boolean(grid.values),
    begin() {},
    end() {},
    gpuTime: () => null,
    resize(width, height, ratio, view) {
      Object.assign(size, { width, height, ratio, view });

      const cell = Math.max(MIN_CELL, Math.sqrt((width * height) / (GRID_POINTS * scale * scale)));
      const cols = Math.ceil(width / cell) + 1;
      const rows = Math.ceil(height / cell) + 1;

      grid.cell = cell;
      grid.cols = cols;
      grid.rows = rows;
      grid.live = new Float32Array(cols * rows);
      grid.held = new Float32Array(cols * rows);
      grid.values = new Float32Array(cols * rows);
      grid.layer = layer(cols, rows);
      grid.context = grid.layer.getContext('2d');
      grid.image = grid.context.createImageData(cols, rows);
      grid.scratch = createFieldScratch(cols);
      grid.segments = new Float32Array(cols * rows * 8);
      shownBlend = -1;
    },
    // A grid of fewer points (the surface held for a blend is dropped: the next one starts from the live surface).
    setScale(next) {
      scale = next;

      if (size.width) {
        this.resize(size.width, size.height, size.ratio, size.view);
      }
    },
    setColors(paint) {
      colours = paint;
      shownBlend = -1;
    },
    evaluate(net) {
      const { view } = size;

      field(net, grid.live, grid.cols, grid.rows, -view.cx / view.scale, view.cy / view.scale, grid.cell / view.scale, grid.scratch);
      shownBlend = -1;
    },
    hold(blend) {
      const { held, live } = grid;

      for (let i = 0; i < held.length; i++) {
        held[i] += (live[i] - held[i]) * blend;
      }

      shownBlend = -1;
    },
    // Onto the 2-D context `c` (in CSS px), under whatever is drawn after.
    draw(blend, c) {
      const { held, live, values, cols, rows, cell } = grid;

      if (blend !== shownBlend) {
        for (let i = 0; i < values.length; i++) {
          values[i] = held[i] + (live[i] - held[i]) * blend;
        }

        shade();
        shownBlend = blend;
      }

      c.imageSmoothingEnabled = true;
      c.imageSmoothingQuality = 'high';
      c.drawImage(grid.layer, 0.5, 0.5, cols - 1, rows - 1, 0, 0, (cols - 1) * cell, (rows - 1) * cell);
      c.lineCap = 'round';
      c.lineJoin = 'round';

      let n = 0;
      let end = 0;

      for (let l = 0; l < LEVELS.length; l++) {
        end += grid.counts[l];
      }

      c.lineWidth = LEVEL_WIDTH;
      c.strokeStyle = colours.level;
      c.beginPath();
      stroke(c, n, end, cell);
      c.stroke();
      n = end;
      end += grid.counts[LEVELS.length];
      c.beginPath();
      stroke(c, n, end, cell);
      c.strokeStyle = colours.halo;
      c.lineWidth = colours.haloWidth;
      c.stroke();
      c.strokeStyle = colours.boundary;
      c.lineWidth = BOUNDARY_WIDTH;
      c.stroke();
    },
    dispose() {},
  };
}
