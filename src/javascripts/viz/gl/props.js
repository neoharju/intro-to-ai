// Props: many copies of one mesh, drawn in one instanced call with the engine's material model: markers, arrows,
// stems, an agent. Each copy has 12 floats: position and a turn about the vertical (yaw), a scale on each axis and
// how much it glows, a linear colour and its roughness. The scene writes them with set() into an array allocated
// once and calls draw() in each pass; the copies cast shadows.
//
// draw(pass, ghost) with ghost > 0 draws what is hidden behind other surfaces, faintly and flat (the depth test
// reversed): a scene uses it for markers that a surface covers, so that they stay readable.
import { createBuffer, createMesh, drawMesh } from './gpu';

const PROP_FLOATS = 12;

const VERTEX = `
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 3) in vec4 aPlace;
layout(location = 4) in vec4 aScale;
layout(location = 5) in vec4 aColor;
out vec3 vWorld;
out vec3 vNormal;
flat out vec4 vColor;
flat out float vGlow;

void main() {
  float c = cos(aPlace.w);
  float s = sin(aPlace.w);
  vec3 p = aPosition * aScale.xyz;
  vec3 world = aPlace.xyz + vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  vec3 n = aNormal / aScale.xyz;

  vWorld = world;
  vNormal = vec3(c * n.x + s * n.z, n.y, -s * n.x + c * n.z);
  vColor = aColor;
  vGlow = aScale.w;
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(world, 1.0);
#else
  gl_Position = uViewProj * vec4(world, 1.0);
#endif
}
`;

const FRAGMENT = `
in vec3 vWorld;
in vec3 vNormal;
flat in vec4 vColor;
flat in float vGlow;
uniform float uGhost;
uniform vec3 uRim;

void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);

  if (uGhost > 0.0) {
    writeColor(vColor.rgb * 0.9, uGhost);
    return;
  }

  Material m;
  m.albedo = vColor.rgb;
  m.roughness = vColor.a;
  m.metalness = 0.0;
  m.emissive = vColor.rgb * vGlow;
  m.ao = 1.0;

  vec3 color = shade(m, vWorld, n, v, shadowAt(vWorld, n));
  // A rim of light along the silhouette (the dark theme's accent).
  color += uRim * pow(1.0 - max(dot(n, v), 0.0), 3.0);
  writeColor(color, 1.0);
}
`;

export function createProps(engine, geometry, capacity) {
  const { gl } = engine;
  const data = new Float32Array(capacity * PROP_FLOATS);
  const rim = new Float32Array(3);
  let gpu = null;
  let uploaded = false;

  const props = {
    data,
    count: 0,
    rim,
    // Copy i: position, yaw, scale, glow, linear colour, roughness.
    set(i, x, y, z, yaw, sx, sy, sz, glow, r, g, b, roughness) {
      const o = i * PROP_FLOATS;

      data[o] = x; data[o + 1] = y; data[o + 2] = z; data[o + 3] = yaw;
      data[o + 4] = sx; data[o + 5] = sy; data[o + 6] = sz; data[o + 7] = glow;
      data[o + 8] = r; data[o + 9] = g; data[o + 10] = b; data[o + 11] = roughness;
      uploaded = false;
    },
    // The GPU's side (again after a lost context).
    gpu() {
      const buffer = createBuffer(gl, gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);

      gpu = {
        buffer,
        mesh: createMesh(gl, geometry, {
          buffer,
          stride: PROP_FLOATS * 4,
          attributes: [{ location: 3, size: 4, offset: 0 }, { location: 4, size: 4, offset: 16 }, { location: 5, size: 4, offset: 32 }],
        }),
        program: engine.program({ vertex: VERTEX, fragment: FRAGMENT, shadow: true }),
      };
      uploaded = false;
    },
    draw(pass, ghost = 0) {
      if (!props.count) {
        return;
      }

      if (!uploaded) {
        gl.bindBuffer(gl.ARRAY_BUFFER, gpu.buffer);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, data, 0, props.count * PROP_FLOATS);
        uploaded = true;
      }

      const entry = pass === 'shadow' ? gpu.program.shadow : gpu.program.color;

      gl.useProgram(entry.program);

      if (pass !== 'shadow') {
        gl.uniform1f(entry.uniforms.uGhost, ghost);
        gl.uniform3f(entry.uniforms.uRim, rim[0], rim[1], rim[2]);
      }

      drawMesh(gl, gpu.mesh, props.count);
    },
  };

  return props;
}
