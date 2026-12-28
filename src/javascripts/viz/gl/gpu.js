// Thin helpers over WebGL 2 for the engine and the scenes: programs, buffers, vertex arrays, textures and
// framebuffers. They hide no state: each returns the WebGL objects it made, which their owner deletes.
//
// Programs are made in three steps. createProgram only notes what one is made of. startProgram gives that to the driver
// and returns at once; where the browser compiles in parallel (KHR_parallel_shader_compile, which ANGLE has everywhere),
// the driver works while the worker goes on with other things, and finishProgram, which reads the result, waits only for
// what is still left. (The first two are apart so that the programs can come after everything else that the GPU is given:
// a call that waits for an answer, or for room, waits for all that was asked for before it.)

// The block of uniforms that every program shares (shaders.js): bound to binding point 0.
const FRAME_BLOCK = 'Frame';

function compile(gl, type, source) {
  const shader = gl.createShader(type);

  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  return shader;
}

// `samplers` maps the names of sampler uniforms to their texture units.
export function createProgram(gl, vertex, fragment, samplers = {}) {
  return { program: gl.createProgram(), sources: [vertex, fragment], vs: null, fs: null, samplers, uniforms: null };
}

// Has the driver compile and link the program, if it does not do so already.
export function startProgram(gl, entry) {
  if (!entry.sources) {
    return;
  }

  entry.vs = compile(gl, gl.VERTEX_SHADER, entry.sources[0]);
  entry.fs = compile(gl, gl.FRAGMENT_SHADER, entry.sources[1]);
  entry.sources = null;
  gl.attachShader(entry.program, entry.vs);
  gl.attachShader(entry.program, entry.fs);
  gl.linkProgram(entry.program);
  gl.flush();
}

// Waits for the link, reads the uniforms' locations and binds the shared block and the samplers. Throws with the
// driver's message if the program does not link.
export function finishProgram(gl, entry) {
  startProgram(gl, entry);

  const { program, vs, fs } = entry;

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const message = [gl.getShaderInfoLog(vs), gl.getShaderInfoLog(fs), gl.getProgramInfoLog(program)].filter(Boolean).join('\n');

    throw new Error(`A shader of the 3D figures did not compile: ${message}`);
  }

  gl.detachShader(program, vs);
  gl.detachShader(program, fs);
  gl.deleteShader(vs);
  gl.deleteShader(fs);

  const uniforms = {};
  const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);

  for (let i = 0; i < count; i++) {
    const info = gl.getActiveUniform(program, i);
    const location = gl.getUniformLocation(program, info.name);

    // Uniforms in the shared block have no location.
    if (location) {
      uniforms[info.name.replace(/\[0\]$/, '')] = location;
    }
  }

  const block = gl.getUniformBlockIndex(program, FRAME_BLOCK);

  if (block !== gl.INVALID_INDEX) {
    gl.uniformBlockBinding(program, block, 0);
  }

  gl.useProgram(program);
  Object.entries(entry.samplers).forEach(([name, unit]) => {
    if (uniforms[name]) {
      gl.uniform1i(uniforms[name], unit);
    }
  });

  entry.uniforms = uniforms;

  return entry;
}

export function createBuffer(gl, target, data, usage = gl.STATIC_DRAW) {
  const buffer = gl.createBuffer();

  gl.bindBuffer(target, buffer);
  gl.bufferData(target, data, usage);

  return buffer;
}

// Writes the first `length` numbers of `data` into a vertex buffer that changes while it is drawn from. The GPU may
// still be reading what the last frame drew, and writing over that would make the driver wait for it: so the buffer
// gets new storage with the new data, and the old one goes when nothing reads it any more.
export function upload(gl, buffer, data, length = data.length) {
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW, 0, length);
}

// A vertex array from attributes [{ buffer, location, size, stride, offset, divisor, type }] and optional indices.
export function createVertexArray(gl, attributes, indices = null) {
  const vao = gl.createVertexArray();

  gl.bindVertexArray(vao);
  attributes.forEach(({ buffer, location, size, stride = 0, offset = 0, divisor = 0, type = gl.FLOAT }) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, type, false, stride, offset);
    gl.vertexAttribDivisor(location, divisor);
  });

  if (indices) {
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indices);
  }

  gl.bindVertexArray(null);

  return vao;
}

// A mesh from a geometry (geometry.js): positions at location 0, normals at 1, its `extra` attribute at 2, what its
// skin is like at each vertex (`skin`, four numbers) at 3 and the way its hair lies (`flow`, a vector) at 4, if it has
// them, and per-instance attributes from `instances` ({ buffer, stride, attributes: [{ location, size, offset }] }),
// if given.
export function createMesh(gl, geometry, instances = null) {
  const positions = createBuffer(gl, gl.ARRAY_BUFFER, geometry.positions);
  const normals = createBuffer(gl, gl.ARRAY_BUFFER, geometry.normals);
  const indices = createBuffer(gl, gl.ELEMENT_ARRAY_BUFFER, geometry.indices);
  const attributes = [
    { buffer: positions, location: 0, size: 3 },
    { buffer: normals, location: 1, size: 3 },
  ];
  const buffers = [positions, normals, indices];

  if (geometry.extra) {
    const extra = createBuffer(gl, gl.ARRAY_BUFFER, geometry.extra);

    attributes.push({ buffer: extra, location: 2, size: geometry.extra.length / (geometry.positions.length / 3) });
    buffers.push(extra);
  }

  [[geometry.skin, 3, 4], [geometry.flow, 4, 3]].forEach(([data, location, size]) => {
    if (data) {
      const buffer = createBuffer(gl, gl.ARRAY_BUFFER, data);

      attributes.push({ buffer, location, size });
      buffers.push(buffer);
    }
  });

  if (instances) {
    instances.attributes.forEach(({ location, size, offset }) => {
      attributes.push({ buffer: instances.buffer, location, size, stride: instances.stride, offset, divisor: 1 });
    });
  }

  return {
    vao: createVertexArray(gl, attributes, indices),
    count: geometry.indices.length,
    type: geometry.indices instanceof Uint32Array ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT,
    buffers,
  };
}

// Draws a mesh, or so many copies of it; or only `count` of its indices, from `first` on.
export function drawMesh(gl, mesh, instances = 0, count = mesh.count, first = 0) {
  const offset = first * (mesh.type === gl.UNSIGNED_INT ? 4 : 2);

  gl.bindVertexArray(mesh.vao);

  if (instances) {
    gl.drawElementsInstanced(gl.TRIANGLES, count, mesh.type, offset, instances);
  } else {
    gl.drawElements(gl.TRIANGLES, count, mesh.type, offset);
  }
}

// Draws so many copies of a mesh whose corners lie in the order of one strip of triangles.
export function drawStrips(gl, mesh, instances) {
  gl.bindVertexArray(mesh.vao);
  gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, mesh.count, instances);
}

// Lets the copies of a mesh begin with this one of its instances (WebGL 2 cannot be told so in the call that draws them).
export function beginWith(gl, mesh, { buffer, stride, attributes }, instance) {
  gl.bindVertexArray(mesh.vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  attributes.forEach(({ location, size, offset }) => gl.vertexAttribPointer(location, size, gl.FLOAT, false, stride, offset + instance * stride));
}

export function createTexture(gl, { width, height, internalFormat, format, type, filter = gl.LINEAR, wrap = gl.CLAMP_TO_EDGE, data = null }) {
  const texture = gl.createTexture();

  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter === gl.LINEAR_MIPMAP_LINEAR ? gl.LINEAR : filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
  gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, width, height, 0, format, type, data);

  return texture;
}

export function createRenderbuffer(gl, internalFormat, width, height, samples = 0) {
  const renderbuffer = gl.createRenderbuffer();

  gl.bindRenderbuffer(gl.RENDERBUFFER, renderbuffer);

  if (samples > 0) {
    gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, internalFormat, width, height);
  } else {
    gl.renderbufferStorage(gl.RENDERBUFFER, internalFormat, width, height);
  }

  return renderbuffer;
}

// A framebuffer with a colour attachment (a texture or a renderbuffer) and optionally a depth attachment; null if
// the driver cannot render to that combination (checkFramebufferStatus), which is how unsupported formats show.
export function createFramebuffer(gl, color, depth = null) {
  const framebuffer = gl.createFramebuffer();
  const attach = (point, target) => {
    if (target instanceof WebGLTexture) {
      gl.framebufferTexture2D(gl.FRAMEBUFFER, point, gl.TEXTURE_2D, target, 0);
    } else if (target) {
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, point, gl.RENDERBUFFER, target);
    }
  };

  gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
  attach(gl.COLOR_ATTACHMENT0, color);
  attach(gl.DEPTH_ATTACHMENT, depth);

  if (!color) {
    gl.drawBuffers([gl.NONE]);
    gl.readBuffer(gl.NONE);
  }

  const complete = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;

  gl.bindFramebuffer(gl.FRAMEBUFFER, null);

  if (!complete) {
    gl.deleteFramebuffer(framebuffer);
    return null;
  }

  return framebuffer;
}
