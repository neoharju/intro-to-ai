// Lines of the scene with a width in CSS pixels, whatever the distance and the pixel ratio: each segment is a quad
// that the vertex shader turns to face the screen, drawn in one instanced call (WebGL's own lines are one device
// pixel wide and not antialiased). For frames, axes and guides; 12 floats a segment: its two ends, its width, and a
// linear colour with its opacity.
import { createBuffer, createVertexArray } from './gpu';

const LINE_FLOATS = 12;

const VERTEX = `
layout(location = 3) in vec4 aFrom;
layout(location = 4) in vec4 aTo;
layout(location = 5) in vec4 aColor;
uniform float uPixel;
out vec4 vColor;

void main() {
  float end = float(gl_VertexID & 1);
  float side = float(gl_VertexID >> 1) * 2.0 - 1.0;
  vec4 a = uViewProj * vec4(aFrom.xyz, 1.0);
  vec4 b = uViewProj * vec4(aTo.xyz, 1.0);
  vec2 direction = normalize((b.xy / b.w - a.xy / a.w) * uViewport.xy + 1e-6);
  vec2 normal = vec2(-direction.y, direction.x);
  vec4 clip = mix(a, b, end);

  clip.xy += normal * side * aFrom.w * uPixel * 2.0 * uViewport.zw * clip.w;
  vColor = aColor;
  gl_Position = clip;
}
`;

const FRAGMENT = `
in vec4 vColor;

void main() {
  writeColor(vColor.rgb, vColor.a);
}
`;

export function createLines(engine, capacity) {
  const { gl } = engine;
  const data = new Float32Array(capacity * LINE_FLOATS);
  let gpu = null;
  let uploaded = false;

  const lines = {
    data,
    count: 0,
    // Segment i from (x0, y0, z0) to (x1, y1, z1), `width` CSS pixels wide.
    set(i, x0, y0, z0, x1, y1, z1, width, r, g, b, a) {
      const o = i * LINE_FLOATS;

      data[o] = x0; data[o + 1] = y0; data[o + 2] = z0; data[o + 3] = width / 2;
      data[o + 4] = x1; data[o + 5] = y1; data[o + 6] = z1; data[o + 7] = 0;
      data[o + 8] = r; data[o + 9] = g; data[o + 10] = b; data[o + 11] = a;
      uploaded = false;
    },
    gpu() {
      const buffer = createBuffer(gl, gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);

      gpu = {
        buffer,
        vao: createVertexArray(gl, [3, 4, 5].map((location, i) => ({
          buffer, location, size: 4, stride: LINE_FLOATS * 4, offset: i * 16, divisor: 1,
        }))),
        program: engine.program({ vertex: VERTEX, fragment: FRAGMENT }),
      };
      uploaded = false;
    },
    // Draws the lines blended over the scene (depth-tested, not written).
    draw() {
      if (!lines.count) {
        return;
      }

      if (!uploaded) {
        gl.bindBuffer(gl.ARRAY_BUFFER, gpu.buffer);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, data, 0, lines.count * LINE_FLOATS);
        uploaded = true;
      }

      const entry = gpu.program.color;

      gl.useProgram(entry.program);
      // CSS pixels to the target's pixels.
      gl.uniform1f(entry.uniforms.uPixel, engine.renderWidth / engine.width);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.depthMask(false);
      gl.disable(gl.CULL_FACE);
      gl.bindVertexArray(gpu.vao);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, lines.count);
      gl.depthMask(true);
      gl.enable(gl.CULL_FACE);
      gl.disable(gl.BLEND);
    },
  };

  return lines;
}
