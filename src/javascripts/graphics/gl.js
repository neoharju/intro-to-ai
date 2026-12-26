// WebGL 2 helpers of the header and course map renderer: programs (with their uniforms looked up once), render
// targets and the data textures that the shaders read with texelFetch.
import { isSoftware } from '../renderer-name';

// Gives a context back, for good (left alone, it would keep its memory until the browser collects it).
export function release(gl) {
  const extension = gl.getExtension('WEBGL_lose_context');

  if (extension) {
    extension.loseContext();
  }
}

// A WebGL 2 context for a view, or null. A software renderer (no GPU, or a GPU the browser does not trust) is
// refused: by the browser (failIfMajorPerformanceCaveat), or here by its name if the browser made one all the same.
// The 2D network of hero-2d.js costs it far less than this scene. (`software` takes it, to check the scene on a
// machine without a GPU.) The low-power GPU is asked for, since this is decoration: on a laptop with two GPUs it
// stays on the integrated one, which is also what the scene is measured on.
export function createContext(canvas, software) {
  let gl = null;

  try {
    gl = canvas.getContext('webgl2', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
      powerPreference: 'low-power',
      failIfMajorPerformanceCaveat: !software,
    });
  } catch (error) {
    return null;
  }

  if (gl && !software && isSoftware(gl)) {
    release(gl);
    return null;
  }

  return gl;
}

function compile(gl, type, source) {
  const shader = gl.createShader(type);

  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  return shader;
}

// A program, compiled in the background where the browser can (`parallel`, KHR_parallel_shader_compile): ready()
// is false until the driver has finished, without waiting for it, and then looks up the locations of the uniforms
// ({ name: location }). Asking for the link status at once would block the worker until the driver is done with all
// nine programs of a view, and nothing could be drawn meanwhile. Without the extension, the first ready() waits.
export function createProgram(gl, vertexSource, fragmentSource, parallel) {
  const program = gl.createProgram();
  const vertex = compile(gl, gl.VERTEX_SHADER, vertexSource);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource);
  const result = { program, uniforms: null, ready };

  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);

  function ready() {
    if (result.uniforms) {
      return true;
    }

    if (parallel && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
      return false;
    }

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      if (gl.isContextLost()) {
        return false;
      }

      throw new Error(`WebGL program: ${[vertex, fragment].map(shader => gl.getShaderInfoLog(shader)).join('\n')}${gl.getProgramInfoLog(program)}`);
    }

    const uniforms = {};
    const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS) || 0;

    for (let i = 0; i < count; i++) {
      const { name } = gl.getActiveUniform(program, i);

      // An array is named "uTurn[0]": its location takes the whole array.
      uniforms[name.replace(/\[0\]$/, '')] = gl.getUniformLocation(program, name);
    }

    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    result.uniforms = uniforms;

    return true;
  }

  return result;
}

// A texture of RGBA 32-bit floats, read texel by texel (NEAREST, so that no filtering extension is needed).
export function createDataTexture(gl, width, height) {
  const texture = gl.createTexture();

  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA32F, width, height);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  return texture;
}

// The formats a target can be, in order of preference, with what they need: half floats keep the light of the
// scene above 1 (HDR) and the faint dust below 1/255 apart; R11F_G11F_B10F does the same for the bloom chain,
// which needs no alpha, at half the memory traffic. Without EXT_color_buffer_float, 8-bit targets (the scene is
// then scaled down by uHdr, pipeline.js, to keep some headroom).
export const FORMATS = {
  half: { internal: 'RGBA16F', format: 'RGBA', type: 'HALF_FLOAT', float: true },
  small: { internal: 'R11F_G11F_B10F', format: 'RGB', type: 'HALF_FLOAT', float: true },
  byte: { internal: 'RGBA8', format: 'RGBA', type: 'UNSIGNED_BYTE', float: false },
};

// A texture and its framebuffer, or null if this format cannot be drawn into here.
export function createTarget(gl, width, height, format) {
  const texture = gl.createTexture();
  const framebuffer = gl.createFramebuffer();

  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl[format.internal], width, height, 0, gl[format.format], gl[format.type], null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);

  const complete = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;

  gl.bindFramebuffer(gl.FRAMEBUFFER, null);

  if (!complete) {
    gl.deleteFramebuffer(framebuffer);
    gl.deleteTexture(texture);
    return null;
  }

  return { texture, framebuffer, width, height };
}

export function deleteTarget(gl, target) {
  if (target) {
    gl.deleteFramebuffer(target.framebuffer);
    gl.deleteTexture(target.texture);
  }
}

// A buffer of vertices that never changes.
export function staticBuffer(gl, data) {
  const buffer = gl.createBuffer();

  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);

  return buffer;
}

// A buffer rewritten every frame, `bytes` long.
export function streamBuffer(gl, bytes) {
  const buffer = gl.createBuffer();

  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, bytes, gl.DYNAMIC_DRAW);

  return buffer;
}
