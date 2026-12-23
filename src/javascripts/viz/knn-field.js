// The decision regions of the k-NN figure (knn.js), drawn by the GPU (WebGL 2). A fragment shader classifies every
// pixel of the plot by its k nearest training points, with the rule of labelOf() in knn.js (squared Euclidean or
// Manhattan distance; a point goes after those at the same distance; a tied vote goes to the nearest of the tied
// classes), into a texture: one colour channel per class. That happens once for each change of k, distance or
// data, not in every frame. Each frame only draws the texture, and only when the picture changes: a pale tint of
// the class colours with an anti-aliased contour along the borders between the regions (four filtered taps give
// each pixel the share of every class around it), cross-fading from the previous field.
//
// The field has one texel per CSS pixel (fewer for many points or a large k), and the drawing pass scales it up
// smoothly to device pixels. Its cost grows with the points and with k (the insertions dominate), and on an
// integrated GPU a whole field can take longer than a frame. So a new field is computed in bands, one band a
// frame, each sized to about BAND_MS of GPU time (measured with a timer query where the browser offers one,
// otherwise a size meant to be safe on a slow GPU). The old field stays on screen until the new one is complete,
// and then cross-fades into it; a change that comes during a cross-fade first bakes the half-faded picture into
// a texture, so the regions never jump.
//
// createKnnField returns null where WebGL 2 is missing; the figure then draws its regions itself. While the
// context is lost (the GPU was reset, or the browser reclaimed it), lost() is true and the figure does the same,
// until the context is restored and the field is computed again.

// Work is counted as points x texels x (k + 1), which the GPU time follows closely. The most work of one field
// (beyond it the resolution goes down), of one band before anything is measured (a small share of a frame on an
// integrated GPU), and the GPU time a band aims at once it is measured.
const MAX_WORK = 1.3e8;
const SAFE_BAND = 2.5e7;
const BAND_MS = 2.5;
const MAX_K = 15;

const VERTEX = `#version 300 es
out vec2 v_uv;

void main() {
  vec2 corner = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);

  v_uv = 0.5 * (corner + 1.0);
  gl_Position = vec4(corner, 0.0, 1.0);
}`;

// The k nearest are kept in two small arrays by an insertion sort. Most points are rejected by one comparison
// with the k-th distance, kept in a register, without reading the arrays.
const CLASSIFY = `#version 300 es
precision highp float;
precision highp int;

uniform highp sampler2D u_points;
uniform int u_count;
uniform int u_k;
uniform bool u_manhattan;
uniform vec2 u_size;
uniform vec4 u_range;
out vec4 outColor;

void main() {
  vec2 uv = gl_FragCoord.xy / u_size;
  vec2 u = vec2(mix(u_range.x, u_range.y, uv.x), mix(u_range.z, u_range.w, uv.y));
  float nearD[${MAX_K}];
  int nearL[${MAX_K}];
  int count = 0;
  float worst = 1e30;

  for (int p = 0; p < u_count; p++) {
    vec4 point = texelFetch(u_points, ivec2(p, 0), 0);
    vec2 delta = point.xy - u;
    float d = u_manhattan ? abs(delta.x) + abs(delta.y) : dot(delta, delta);

    if (d >= worst) {
      continue;
    }

    int i = count < u_k ? count : u_k - 1;

    if (count < u_k) {
      count++;
    }

    while (i > 0 && nearD[i - 1] > d) {
      nearD[i] = nearD[i - 1];
      nearL[i] = nearL[i - 1];
      i--;
    }

    nearD[i] = d;
    nearL[i] = int(point.z + 0.5);

    if (count == u_k) {
      worst = nearD[u_k - 1];
    }
  }

  int v0 = 0;
  int v1 = 0;
  int v2 = 0;

  for (int i = 0; i < count; i++) {
    v0 += nearL[i] == 0 ? 1 : 0;
    v1 += nearL[i] == 1 ? 1 : 0;
    v2 += nearL[i] == 2 ? 1 : 0;
  }

  // A tied vote goes to the nearest of the tied classes.
  int best = max(v0, max(v1, v2));
  int label = 0;

  for (int i = 0; i < count; i++) {
    int votes = nearL[i] == 0 ? v0 : (nearL[i] == 1 ? v1 : v2);

    if (votes == best) {
      label = nearL[i];
      break;
    }
  }

  outColor = vec4(label == 0 ? 1.0 : 0.0, label == 1 ? 1.0 : 0.0, label == 2 ? 1.0 : 0.0, 1.0);
}`;

// The two fields may have different sizes (k changes the resolution), so they are sampled where they cover
// the same point of the plot.
const BLEND = `#version 300 es
precision mediump float;

uniform sampler2D u_from;
uniform sampler2D u_to;
uniform float u_mix;
in vec2 v_uv;
out vec4 outColor;

void main() {
  outColor = mix(texture(u_from, v_uv), texture(u_to, v_uv), u_mix);
}`;

const COMPOSITE = `#version 300 es
precision highp float;

uniform sampler2D u_from;
uniform sampler2D u_to;
uniform float u_mix;
uniform vec2 u_texelFrom;
uniform vec2 u_texelTo;
uniform vec3 u_colors[3];
uniform vec3 u_ink;
uniform float u_alpha;
uniform float u_line;
in vec2 v_uv;
out vec4 outColor;

// The share of each class around the pixel: a tent filter over 3 x 3 field pixels, from four bilinear taps.
vec3 coverage(sampler2D field, vec2 texel) {
  vec2 o = 0.5 * texel;

  return 0.25 * (texture(field, v_uv + vec2(-o.x, -o.y)).rgb + texture(field, v_uv + vec2(o.x, -o.y)).rgb
    + texture(field, v_uv + vec2(-o.x, o.y)).rgb + texture(field, v_uv + vec2(o.x, o.y)).rgb);
}

void main() {
  // One texture when no cross-fade is under way.
  vec3 share = u_mix <= 0.0 ? coverage(u_from, u_texelFrom) : u_mix >= 1.0 ? coverage(u_to, u_texelTo)
    : mix(coverage(u_from, u_texelFrom), coverage(u_to, u_texelTo), u_mix);
  vec3 tint = share.r * u_colors[0] + share.g * u_colors[1] + share.b * u_colors[2];
  // 0 inside a region, about 0.5 on a border between two.
  float edge = 1.0 - max(share.r, max(share.g, share.b));
  float line = smoothstep(0.06, 0.42, edge) * u_line;

  // Premultiplied: the contour over the tint.
  outColor = vec4(u_ink * line, line) + vec4(tint * u_alpha, u_alpha) * (1.0 - line);
}`;

export function createKnnField() {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2', {
    alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false,
  });

  if (!gl) {
    return null;
  }

  canvas.setAttribute('aria-hidden', 'true');

  let lost = false;
  let disposed = false;
  let programs = null;
  let vao = null;
  let pointTexture = null;
  let timer = null;
  // Four field textures: the one faded from, the one faded to, the one being computed, and a spare.
  let fields = [];
  const role = { from: 0, to: 1, next: 2, spare: 3 };
  let size = { width: 0, height: 0, ratio: 1 };
  // The field being computed (its input and the next row), and the GPU time per point-pixel when measured.
  let job = null;
  let msPerWork = 0;
  let query = null;
  let maxPoints = 0;
  const handlers = { lost: () => {}, restored: () => {} };

  function compile(source, type) {
    const shader = gl.createShader(type);

    gl.shaderSource(shader, source);
    gl.compileShader(shader);

    return shader;
  }

  function program(fragment) {
    const vertexShader = compile(VERTEX, gl.VERTEX_SHADER);
    const fragmentShader = compile(fragment, gl.FRAGMENT_SHADER);
    const result = gl.createProgram();

    gl.attachShader(result, vertexShader);
    gl.attachShader(result, fragmentShader);
    gl.linkProgram(result);
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);

    if (!gl.getProgramParameter(result, gl.LINK_STATUS) && !gl.isContextLost()) {
      throw new Error(`knn-field: ${gl.getProgramInfoLog(result)}`);
    }

    const uniforms = {};
    const count = gl.getProgramParameter(result, gl.ACTIVE_UNIFORMS);

    for (let i = 0; i < count; i++) {
      const name = gl.getActiveUniform(result, i).name.replace(/\[0\]$/, '');

      uniforms[name] = gl.getUniformLocation(result, name);
    }

    return { program: result, uniforms };
  }

  function texture(filter) {
    const result = gl.createTexture();

    gl.bindTexture(gl.TEXTURE_2D, result);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    return result;
  }

  // Everything the GPU holds, made at the start and again after a lost context is restored.
  function setUp() {
    programs = { classify: program(CLASSIFY), blend: program(BLEND), composite: program(COMPOSITE) };
    vao = gl.createVertexArray();
    pointTexture = texture(gl.NEAREST);
    fields = [0, 1, 2, 3].map(() => ({ texture: texture(gl.LINEAR), framebuffer: gl.createFramebuffer(), width: 0, height: 0 }));
    Object.assign(role, { from: 0, to: 1, next: 2, spare: 3 });
    maxPoints = gl.getParameter(gl.MAX_TEXTURE_SIZE);
    timer = gl.getExtension('EXT_disjoint_timer_query_webgl2');
    job = null;
    query = null;
    gl.disable(gl.BLEND);
    gl.disable(gl.DEPTH_TEST);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  }

  // A field texture of the given size (made again only when the size changes).
  function allocate(index, width, height) {
    const field = fields[index];

    if (field.width === width && field.height === height) {
      return;
    }

    gl.bindTexture(gl.TEXTURE_2D, field.texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, field.framebuffer);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, field.texture, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    field.width = width;
    field.height = height;
  }

  // The work of a field per texel.
  const workPerTexel = input => Math.max(1, input.points.length) * (Math.min(input.k, MAX_K) + 1);

  // The size of the field of `input`: one texel per CSS pixel, or fewer if the work would be more than MAX_WORK.
  function fieldSize(input) {
    const scale = Math.min(1, Math.sqrt(MAX_WORK / (workPerTexel(input) * Math.max(1, size.width * size.height))));

    return [Math.max(1, Math.round(size.width * scale)), Math.max(1, Math.round(size.height * scale))];
  }

  function upload(points) {
    const data = new Float32Array(points.length * 4);

    points.forEach((point, i) => {
      data[4 * i] = point.x;
      data[4 * i + 1] = point.y;
      data[4 * i + 2] = point.label;
    });

    gl.bindTexture(gl.TEXTURE_2D, pointTexture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, points.length, 1, 0, gl.RGBA, gl.FLOAT, data);
  }

  // Rows [first, first + rows) of the field of `input` into the texture `target`.
  function classify(input, target, first, rows) {
    const { points, k, manhattan, range } = input;
    const { classify: pass } = programs;

    const { width, height } = fields[target];

    gl.bindFramebuffer(gl.FRAMEBUFFER, fields[target].framebuffer);
    gl.viewport(0, 0, width, height);
    gl.enable(gl.SCISSOR_TEST);
    gl.scissor(0, first, width, rows);
    gl.useProgram(pass.program);
    gl.bindVertexArray(vao);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, pointTexture);
    gl.uniform1i(pass.uniforms.u_points, 0);
    gl.uniform1i(pass.uniforms.u_count, points.length);
    gl.uniform1i(pass.uniforms.u_k, Math.max(1, Math.min(k, MAX_K, points.length)));
    gl.uniform1i(pass.uniforms.u_manhattan, manhattan ? 1 : 0);
    gl.uniform2f(pass.uniforms.u_size, width, height);
    gl.uniform4f(pass.uniforms.u_range, range[0], range[1], range[2], range[3]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.disable(gl.SCISSOR_TEST);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }

  // mix(from, to, t) into the texture `target`.
  function blend(t, target) {
    const { blend: pass } = programs;

    gl.bindFramebuffer(gl.FRAMEBUFFER, fields[target].framebuffer);
    gl.viewport(0, 0, fields[target].width, fields[target].height);
    gl.useProgram(pass.program);
    gl.bindVertexArray(vao);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, fields[role.from].texture);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, fields[role.to].texture);
    gl.uniform1i(pass.uniforms.u_from, 0);
    gl.uniform1i(pass.uniforms.u_to, 1);
    gl.uniform1f(pass.uniforms.u_mix, t);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }

  // The GPU time of the last measured band, once the GPU has it: the size of the next bands follows from it.
  function readTimer() {
    if (!query || !gl.getQueryParameter(query.handle, gl.QUERY_RESULT_AVAILABLE)) {
      return;
    }

    if (!gl.getParameter(timer.GPU_DISJOINT_EXT)) {
      msPerWork = gl.getQueryParameter(query.handle, gl.QUERY_RESULT) / 1e6 / query.work;
    }

    gl.deleteQuery(query.handle);
    query = null;
  }

  function rowsPerBand(input, field) {
    const work = workPerTexel(input) * field.width;
    const budget = msPerWork > 0 ? BAND_MS / msPerWork : SAFE_BAND;

    return Math.max(1, Math.min(field.height, Math.floor(budget / work)));
  }

  canvas.addEventListener('webglcontextlost', event => {
    lost = true;

    // Given back by dispose(): not to be restored.
    if (!disposed) {
      event.preventDefault();
      handlers.lost();
    }
  });

  canvas.addEventListener('webglcontextrestored', () => {
    setUp();
    lost = false;
    handlers.restored();
  });

  setUp();

  return {
    canvas,
    lost: () => lost,
    // Too many points for one row of the point texture: the figure draws the regions itself.
    fits: points => points.length <= maxPoints,
    onLost(callback) {
      handlers.lost = callback;
    },
    onRestored(callback) {
      handlers.restored = callback;
    },
    // The canvas size in CSS pixels and the device pixel ratio; the field follows with compute().
    resize(width, height, ratio) {
      size = { ...size, width, height, ratio };
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    },
    // A new field. With `smooth`, it is computed band by band by work() and then cross-fades; without (the
    // first field, a new size), it is computed at once and shown as it is.
    compute(input, smooth) {
      if (lost || !size.width) {
        return;
      }

      const [width, height] = fieldSize(input);

      upload(input.points);

      if (!smooth || !fields[role.to].width) {
        allocate(role.to, width, height);
        classify(input, role.to, 0, height);
        role.from = role.to;
        job = null;
        return;
      }

      allocate(role.next, width, height);
      job = { input, row: 0 };
    },
    busy: () => job !== null,
    // One band of the field being computed; true when the field is complete (the figure then starts the
    // cross-fade from 0). `fading` is how far the current cross-fade has come.
    work(fading) {
      if (lost || !job) {
        return false;
      }

      readTimer();

      const field = fields[role.next];
      const rows = Math.min(rowsPerBand(job.input, field), field.height - job.row);
      const measure = timer && !query;

      if (measure) {
        query = { handle: gl.createQuery(), work: workPerTexel(job.input) * field.width * rows };
        gl.beginQuery(timer.TIME_ELAPSED_EXT, query.handle);
      }

      classify(job.input, role.next, job.row, rows);

      if (measure) {
        gl.endQuery(timer.TIME_ELAPSED_EXT);
      }

      job.row += rows;

      if (job.row < field.height) {
        return false;
      }

      job = null;

      // The picture on screen becomes the start of the new cross-fade.
      if (fading < 1) {
        allocate(role.spare, field.width, field.height);
        blend(fading, role.spare);
        Object.assign(role, { from: role.spare, to: role.next, next: role.from, spare: role.to });
      } else {
        Object.assign(role, { from: role.to, to: role.next, next: role.from });
      }

      return true;
    },
    // One frame: the cross-fade at t (0 to 1), in the class colours ([r, g, b] from 0 to 1, nine numbers),
    // the tint's opacity, and the contour in `ink` at opacity `line`.
    draw(t, colors, ink, alpha, line) {
      const from = fields[role.from];
      const to = fields[role.to];

      if (lost || !to.width) {
        return;
      }

      const { composite: pass } = programs;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(pass.program);
      gl.bindVertexArray(vao);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, fields[role.from].texture);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, fields[role.to].texture);
      gl.uniform1i(pass.uniforms.u_from, 0);
      gl.uniform1i(pass.uniforms.u_to, 1);
      gl.uniform1f(pass.uniforms.u_mix, t);
      gl.uniform2f(pass.uniforms.u_texelFrom, 1 / from.width, 1 / from.height);
      gl.uniform2f(pass.uniforms.u_texelTo, 1 / to.width, 1 / to.height);
      gl.uniform3fv(pass.uniforms.u_colors, colors);
      gl.uniform3fv(pass.uniforms.u_ink, ink);
      gl.uniform1f(pass.uniforms.u_alpha, alpha);
      gl.uniform1f(pass.uniforms.u_line, line);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    // Clears the drawing (regions switched off).
    clear() {
      if (!lost) {
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
      }
    },
    // The page view has ended: the GPU's memory and the context itself are given back at once (the router
    // keeps the document, and browsers allow only some contexts at a time).
    dispose() {
      disposed = true;

      if (!lost) {
        if (query) {
          gl.deleteQuery(query.handle);
        }

        Object.values(programs).forEach(({ program: p }) => gl.deleteProgram(p));
        fields.forEach(field => {
          gl.deleteTexture(field.texture);
          gl.deleteFramebuffer(field.framebuffer);
        });
        gl.deleteTexture(pointTexture);
        gl.deleteVertexArray(vao);
      }

      const extension = gl.getExtension('WEBGL_lose_context');

      if (extension) {
        extension.loseContext();
      }
    },
  };
}
