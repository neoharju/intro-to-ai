// What draws a WebGL context: the graphics card, or the processor in its place. For the header and the course map
// (graphics/gl.js) and the 3D figures (viz/gl/engine.js), which all have something lighter for a machine without a
// graphics card.

// The name of the renderer. Chrome and Safari tell it only through an extension; Firefox tells it without one, and
// logs a warning when it is asked for the extension.
export function rendererName(gl) {
  const name = String(gl.getParameter(gl.RENDERER));
  const info = name.startsWith('WebKit') && gl.getExtension('WEBGL_debug_renderer_info');

  return info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : name;
}

// Whether the processor draws it: SwiftShader (Chrome), llvmpipe or softpipe (Linux), the Basic Render Driver
// (Windows). The option failIfMajorPerformanceCaveat is there to refuse such a context, but the browser may make one
// all the same: Firefox ignores the option (its setting webgl.disable-fail-if-major-performance-caveat is on), and
// Chrome does when it was started with software rendering, as for the checks.
export const isSoftware = gl => /swiftshader|llvmpipe|softpipe|basic render|software/i.test(rendererName(gl));
