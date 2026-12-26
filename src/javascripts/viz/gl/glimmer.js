// The light that the waves throw up on the side of a boat: a net of light that dances over its planks.
//
// It is worked out as the caustics on the riverbed are (scenes/river.js), only that the light is mirrored in the water and not
// bent into it. A fine grid lies on the water before the side of the boat that the light comes from. Each of its points sends its
// light, mirrored in the slope that the waves have there, up to the planks, and each cell of the grid lands on them somewhere:
// the smaller it lands, the brighter it is (the ratio of its areas on the water and on the planks, from the derivatives across the
// target's pixels, which is the Jacobian of the map from the one to the other). Where the waves focus the light the cells land on
// top of each other, and add up. The target is a map of that side of the boat, from end to end and from the water upwards, in
// which the boat's skin (`painted`) looks itself up.
import { HULL, HULL_SIDE } from './characters';
import { createFramebuffer, createMesh, createProgram, createTexture, drawMesh, finishProgram } from './gpu';
import { FRAME, HEADER } from './shaders';

export const GLIMMER_UNIT = 16;
const WIDTH = 768;
const HEIGHT = 144;
// How high the map reaches (metres above the water), how far out from the boat the grid does, and the most that a cell can shine,
// against the light on the water.
const HIGH = 0.36;
const OUT = 0.62;
const MOST = 8;
const f = v => v.toFixed(4);

const VERTEX = (water, scale) => `
layout(location = 0) in vec3 aPosition;
uniform vec3 uBoat;
out vec3 vWater;
out vec3 vSide;
${water}
${HULL_SIDE}
void main() {
  // (In metres, from the middle of the boat's waterline.)
  float x = aPosition.x * ${f(HULL.length * 1.2)};
  float out1 = (aPosition.z * 0.5 + 0.5) * ${f(OUT)};
  vec3 p = vec3(x, 0.0, hullSide(vec2(x, 0.0)) + out1);
  vec2 slope = slopeOf(uBoat.xz + p.xz * ${f(scale)});
  vec3 r = reflect(-uLightDir.xyz, normalize(vec3(-slope.x, 1.0, -slope.y)));
  float near = max(-r.z, 0.08);
  float t = out1 / near;

  for (int i = 0; i < 4; i++) {
    vec3 q = p + r * t;

    t = max(t + 0.8 * (q.z - hullSide(q.xy)) / near, 0.0);
  }

  vWater = p;
  vSide = p + r * t;
  gl_Position = vec4(vSide.x / ${f(HULL.length)}, vSide.y / ${f(HIGH)} * 2.0 - 1.0, 0.0, 1.0);
}
`;

const FRAGMENT = `
in vec3 vWater;
in vec3 vSide;
out vec4 outColor;

void main() {
  float before = length(cross(dFdx(vWater), dFdy(vWater)));
  float after = length(cross(dFdx(vSide), dFdy(vSide)));

  outColor = vec4(min(before / max(after, 1e-12), ${f(MOST)}) / ${f(MOST)});
}
`;

// The skin of the boat (figures.js): the paint of its planks as a boat has it that is used, and that light on it. `level`: how high
// the water stands; `scale`: how many of the scene's units a metre is.
export const painted = (level, scale) => `
uniform sampler2D uGlimmer;
vec3 paint = vec3(0.0);

void dress(inout vec3 n, inout vec4 colour, inout vec4 surface, inout vec2 detailed, inout float relief, inout float ao) {
  if (vMaterial != 0) {
    return;
  }

  // Brushed on along the planks, bleached towards the rail, with the runs of rain, and chipped where a boat is: along the edges of
  // the planks, under the rail and towards its ends.
  vec3 p = vLocal;
  float pixel = length(fwidth(p));
  float cloud = noise3(p * vec3(2.6, 9.0, 2.6) + 4.0);
  float brush = 0.5;
  float runs = 0.0;
  float chips = 0.0;
  float grey = dot(colour.rgb, vec3(0.3, 0.55, 0.15));

  // (What is finer than the pixels is not worked out; and the runs are not above where they begin.)
  if (pixel < 0.0026) {
    brush = mix(noise3(p * vec3(14.0, 330.0, 330.0)), 0.5, smoothstep(0.0008, 0.0026, pixel));
  }

  if (p.y < 0.3) {
    runs = noise3(vec3(p.x * 46.0, p.y * 3.0, 1.0)) * 0.6 + noise3(vec3(p.x * 120.0, p.y * 5.0, 5.0)) * 0.4;
  }

  if (pixel < 0.004) {
    float seam = abs(fract(p.y * 14.0 + 0.5) - 0.5) / 14.0;
    float worn = noise3(p * vec3(5.0, 11.0, 5.0) + 17.0) + 0.24 * exp(-seam * 260.0) + 0.2 * smoothstep(1.2, 1.7, abs(p.x)) - 0.26;

    chips = noise3(p * vec3(34.0, 120.0, 34.0) + 8.0) * 0.6 + noise3(p * vec3(110.0, 330.0, 110.0)) * 0.4;
    chips = smoothstep(0.0, 0.03, chips - 0.96 + 0.52 * worn) * (1.0 - smoothstep(0.0012, 0.004, pixel));
  }

  colour.rgb = mix(colour.rgb, vec3(grey * 1.5), 0.16 * smoothstep(0.02, 0.3, p.y) * (0.5 + cloud));
  colour.rgb *= (0.8 + 0.3 * cloud) * (0.93 + 0.14 * brush) * (1.0 - 0.22 * smoothstep(0.55, 0.85, runs) * smoothstep(0.3, 0.1, p.y));
  colour.rgb = mix(colour.rgb, vec3(0.3, 0.22, 0.15) * (0.7 + 0.5 * brush), 0.85 * chips);
  colour.a = mix(colour.a + 0.16 * (cloud - 0.4), 0.85, chips);

  // The dark line that the water has left where it stands, and what is wet of it now.
  float high = (vWorld.y - ${f(level)}) / ${f(scale)};
  float ragged = 0.0;

  // (They wander up and down by less than twelve millimetres.)
  if (p.y < 0.062 || high < 0.036) {
    ragged = 0.016 * (noise3(vec3(p.x * 9.0, 2.0, p.z)) - 0.5) + 0.007 * (noise3(vec3(p.x * 60.0, 3.0, p.z)) - 0.5);
  }

  float stain = smoothstep(0.05, 0.012, p.y + ragged);
  float wet = smoothstep(0.024, 0.01, high + ragged);

  colour.rgb *= mix(vec3(1.0), vec3(0.4, 0.46, 0.36), 0.8 * stain) * mix(1.0, 0.72, wet);
  colour.a = mix(colour.a, 0.14, wet);
  detailed.x += 0.5 * brush - 0.8 * chips;
  paint = colour.rgb * detailed.y;
}

vec3 finish(vec3 n, vec3 v, float shadow) {
  float high = (vWorld.y - ${f(level)}) / ${f(scale)};
  vec2 q = vec2(vLocal.x / ${f(2 * HULL.length)} + 0.5, high / ${f(HIGH)});
  // (Worked out under the water too: a pixel at the waterline takes the difference to its neighbour there.)
  vec2 texels = fwidth(q) * vec2(${WIDTH}.0, ${HEIGHT}.0);

  if (vMaterial != 0 || vLocal.z < 0.0 || high < 0.0) {
    return vec3(0.0);
  }

  // (The water mirrors two hundredths of the light that falls on it at this slant. It is given more here, for the eye makes more of
  // what moves.
  // The map is read no finer than a pixel is, nor than the light is sharp: the sun and the moon are discs, not points.)
  float net = textureLod(uGlimmer, q, max(1.0, log2(max(texels.x, texels.y)))).r * ${f(MOST)};

  return paint / PI * uLightColor.rgb * uLightDir.w * uLightDir.y * net * 0.14;
}
`;

// `water`: the scene's GLSL, with vec2 slopeOf(vec2 p), the slope of the water at a place, and `samplers` and `set(uniforms)` what it
// reads; `grid`: a plane of quads over [-1, 1] in x and z; `scale`: how many of the scene's units a metre is.
export function createGlimmer(engine, { water, samplers, set, grid, scale }) {
  const { gl } = engine;
  let gpu = null;

  return {
    gpu() {
      const texture = createTexture(gl, {
        width: WIDTH, height: HEIGHT, internalFormat: gl.RGBA8, format: gl.RGBA, type: gl.UNSIGNED_BYTE, filter: gl.LINEAR_MIPMAP_LINEAR,
      });

      gpu = {
        texture,
        framebuffer: createFramebuffer(gl, texture),
        program: createProgram(gl, `${HEADER}${FRAME}${VERTEX(water, scale)}`, `${HEADER}${FRAGMENT}`, samplers),
        mesh: createMesh(gl, grid),
        ready: false,
      };
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    },
    // The light of this moment on the boat whose waterline has its middle at (x, y, z).
    draw(x, y, z) {
      if (!gpu.ready) {
        finishProgram(gl, gpu.program);
        gpu.ready = true;
      }

      const u = gpu.program.uniforms;

      gl.bindFramebuffer(gl.FRAMEBUFFER, gpu.framebuffer);
      gl.viewport(0, 0, WIDTH, HEIGHT);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(gpu.program.program);
      gl.uniform3f(u.uBoat, x, y, z);
      set(u);
      gl.disable(gl.DEPTH_TEST);
      gl.disable(gl.CULL_FACE);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);
      drawMesh(gl, gpu.mesh);
      gl.disable(gl.BLEND);
      gl.activeTexture(gl.TEXTURE0 + GLIMMER_UNIT);
      gl.bindTexture(gl.TEXTURE_2D, gpu.texture);
      gl.generateMipmap(gl.TEXTURE_2D);
    },
    bind() {
      gl.activeTexture(gl.TEXTURE0 + GLIMMER_UNIT);
      gl.bindTexture(gl.TEXTURE_2D, gpu.texture);
    },
  };
}
