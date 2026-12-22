// The studio of the 3D figures, in each colour theme, and the tone mapping that turns its light into the colours
// of the screen.
//
// Tone mapping is AgX (Sobotka's, in the polynomial fit of Wrensch): bright light rolls off towards white and loses
// its saturation like film, instead of clipping, and hues do not drift as they brighten (a blue glow stays blue
// rather than turning purple as with ACES). Its constants are defined once here, for the shader (post.js) and for
// the CPU, which runs the curve backwards: the floor and the background of a figure must come out of it as exactly
// the colour of the page's figure stage (a token of the theme), so that the scene stands on the page itself rather
// than in a box.
//
// The light theme is a high-key studio, white on white: a broad soft key from the upper left, soft grey shadows,
// little glow (additive light disappears on a white page). The dark theme is a low-key studio on the navy of the
// page: a dimmer cool key, a strong blue rim light from behind that draws the outlines, a pool of light on the floor
// under the subject, and emissive parts that glow (bloom).
import { linearRgb, normalize } from './math';

// AgX in Rec. 709: the inset and outset matrices (GLSL order: column by column) and the range of exposures that it
// maps, in stops around middle grey.
const AGX_IN = [0.842479062253094, 0.0423282422610123, 0.0423756549057051, 0.0784335999999992, 0.878468636469772,
  0.0784336, 0.0792237451477643, 0.0791661274605434, 0.879142973793104];
const AGX_OUT = [1.19687900512017, -0.0528968517574562, -0.0529716355144438, -0.0980208811401368, 1.15190312990417,
  -0.0980434501171241, -0.0990297440797205, -0.0989611768448433, 1.15107367264116];
const MIN_EV = -12.47393;
const MAX_EV = 4.026069;
// The "look": a little more contrast and saturation than AgX's neutral base, for diagrams.
const POWER = 1.18;
const SATURATION = 1.22;
const LUMA = [0.2126, 0.7152, 0.0722];

const list = values => values.map(v => v.toPrecision(15)).join(', ');

export const AGX_GLSL = `
const mat3 AGX_IN = mat3(${list(AGX_IN)});
const mat3 AGX_OUT = mat3(${list(AGX_OUT)});

vec3 agxCurve(vec3 x) {
  vec3 x2 = x * x;
  vec3 x4 = x2 * x2;
  return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
}

// Scene-linear light -> display-linear colour.
vec3 agx(vec3 color) {
  color = AGX_IN * max(color, vec3(1e-10));
  color = clamp(log2(color), ${MIN_EV}, ${MAX_EV});
  color = agxCurve((color - (${MIN_EV})) / (${MAX_EV - MIN_EV}));
  float luma = dot(color, vec3(${LUMA.join(', ')}));
  color = pow(max(color, vec3(0.0)), vec3(${POWER}));
  color = luma + ${SATURATION} * (color - luma);
  return pow(max(AGX_OUT * color, vec3(0.0)), vec3(2.2));
}
`;

function mul3(m, v, out) {
  const x = v[0];
  const y = v[1];
  const z = v[2];

  out[0] = m[0] * x + m[3] * y + m[6] * z;
  out[1] = m[1] * x + m[4] * y + m[7] * z;
  out[2] = m[2] * x + m[5] * y + m[8] * z;

  return out;
}

function curve(x) {
  const x2 = x * x;
  const x4 = x2 * x2;

  return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
}

// The same as agx() in GLSL, on the CPU: scene-linear [r, g, b] -> display-linear.
export function agx(color, out = [0, 0, 0]) {
  const c = mul3(AGX_IN, color.map(v => Math.max(v, 1e-10)), [0, 0, 0]).map(v => curve((Math.min(MAX_EV, Math.max(MIN_EV, Math.log2(v))) - MIN_EV) / (MAX_EV - MIN_EV)));
  const luma = c[0] * LUMA[0] + c[1] * LUMA[1] + c[2] * LUMA[2];
  const looked = c.map(v => luma + SATURATION * (Math.max(v, 0) ** POWER - luma));

  mul3(AGX_OUT, looked, out);

  for (let i = 0; i < 3; i++) {
    out[i] = Math.max(out[i], 0) ** 2.2;
  }

  return out;
}

// The scene-linear light that AgX turns into the display-linear colour `target` (Newton's method on the three
// channels, in stops; the curve is smooth and nearly separable, so a few steps reach it to 1e-6).
function unAgx(target) {
  const goal = target.map(v => Math.log2(Math.max(v, 1e-6)));
  const x = target.map(v => Math.log2(Math.max(v, 1e-4)) + 1);
  const at = [0, 0, 0];
  const f = point => agx(point.map(v => 2 ** v), at).map(v => Math.log2(Math.max(v, 1e-9)));

  for (let iteration = 0; iteration < 24; iteration++) {
    const fx = f(x);
    const error = fx.map((v, i) => goal[i] - v);

    if (Math.max(...error.map(Math.abs)) < 1e-7) {
      break;
    }

    // The Jacobian, by finite differences.
    const jacobian = [0, 1, 2].map(j => {
      const shifted = x.slice();

      shifted[j] += 1e-4;
      return f(shifted).map((v, i) => (v - fx[i]) / 1e-4);
    });
    const step = solve3(jacobian, error);

    for (let i = 0; i < 3; i++) {
      x[i] += Math.max(-2, Math.min(2, step[i]));
    }
  }

  return x.map(v => 2 ** v);
}

// Solves J d = e for d, with J given as its columns.
function solve3([a, b, c], e) {
  const det = a[0] * (b[1] * c[2] - b[2] * c[1]) - b[0] * (a[1] * c[2] - a[2] * c[1]) + c[0] * (a[1] * b[2] - a[2] * b[1]);

  if (Math.abs(det) < 1e-12) {
    return [0, 0, 0];
  }

  const column = (u, v, w) => u[0] * (v[1] * w[2] - v[2] * w[1]) - v[0] * (u[1] * w[2] - u[2] * w[1]) + w[0] * (u[1] * v[2] - u[2] * v[1]);

  return [column(e, b, c) / det, column(a, e, c) / det, column(a, b, e) / det];
}

// The scene-linear colour that the screen shows as the sRGB colour `hex`, at the given exposure.
export function sceneColor(hex, exposure) {
  const display = linearRgb(hex, [0, 0, 0]);

  return unAgx(display).map(v => v / exposure);
}

function lobe(out, index, axis, sharpness, color, intensity) {
  const a = normalize([0, 0, 0], axis);

  out[index * 8] = a[0];
  out[index * 8 + 1] = a[1];
  out[index * 8 + 2] = a[2];
  out[index * 8 + 3] = sharpness;
  out[index * 8 + 4] = color[0] * intensity;
  out[index * 8 + 5] = color[1] * intensity;
  out[index * 8 + 6] = color[2] * intensity;
  out[index * 8 + 7] = 0;
}

const WHITE = [1, 1, 1];

// The diffuse light of the lobes as nine spherical harmonics, already convolved with the cosine (Ramamoorthi and
// Hanrahan) and multiplied by the constants of each harmonic, so that the shader only sums them (shaders.js,
// irradiance): 36 floats, one vec4 each. The sphere is sampled at 4096 directions of a Fibonacci spiral.
function harmonics(env) {
  const sh = new Float64Array(27);
  const samples = 4096;
  const golden = Math.PI * (3 - Math.sqrt(5));

  for (let k = 0; k < samples; k++) {
    const y = 1 - (2 * (k + 0.5)) / samples;
    const r = Math.sqrt(1 - y * y);
    const x = Math.cos(golden * k) * r;
    const z = Math.sin(golden * k) * r;
    const basis = [1, y, z, x, x * y, y * z, 3 * z * z - 1, x * z, x * x - y * y];

    for (let i = 0; i < 5; i++) {
      const o = i * 8;
      const g = Math.exp(env[o + 3] * (env[o] * x + env[o + 1] * y + env[o + 2] * z - 1));

      for (let b = 0; b < 9; b++) {
        for (let c = 0; c < 3; c++) {
          sh[b * 3 + c] += env[o + 4 + c] * g * basis[b];
        }
      }
    }
  }

  // The constants of the harmonics squared (projection and evaluation), times the cosine's band factors.
  const k = [0.282095 ** 2 * Math.PI, ...Array(3).fill(0.488603 ** 2 * (2 * Math.PI) / 3),
    1.092548 ** 2 * Math.PI / 4, 1.092548 ** 2 * Math.PI / 4, 0.315392 ** 2 * Math.PI / 4, 1.092548 ** 2 * Math.PI / 4,
    0.546274 ** 2 * Math.PI / 4];
  const out = new Float32Array(36);

  for (let b = 0; b < 9; b++) {
    for (let c = 0; c < 3; c++) {
      out[b * 4 + c] = (sh[b * 3 + c] * 4 * Math.PI) / samples * k[b];
    }
  }

  return out;
}

// The studio of a theme, from the colour tokens of the page (COLORS of viz/lib.js, sent by the page): the five
// lobes of the environment (40 floats, as the Frame block takes them), the key light, the backdrop, the fog and the
// exposure.
export function studio(colors, dark) {
  const env = new Float32Array(40);
  const accent = linearRgb(colors.blue, [0, 0, 0]);
  const warm = linearRgb(colors.orange, [0, 0, 0]);
  const exposure = dark ? 0.9 : 1.05;
  const backdrop = sceneColor(colors.surface2, exposure);
  const tint = backdrop.map(v => v / Math.max(...backdrop));

  if (dark) {
    lobe(env, 0, [-0.55, 0.8, 0.4], 5.5, [0.86, 0.92, 1.0], 0.85);
    lobe(env, 1, [0.85, 0.25, 0.45], 2.2, warm.map(v => 0.35 + v * 0.65), 0.22);
    lobe(env, 2, [0.15, 0.3, -0.95], 3.5, accent.map(v => 0.25 + v), 1.25);
    lobe(env, 3, [0, 1, 0], 0.9, [0.38, 0.47, 0.72], 0.2);
    lobe(env, 4, [0, -1, 0], 1.2, tint, 0.1);
  } else {
    lobe(env, 0, [-0.55, 0.78, 0.42], 4.5, [1.0, 0.985, 0.96], 1.5);
    lobe(env, 1, [0.85, 0.3, 0.5], 2.2, [0.94, 0.97, 1.0], 0.45);
    lobe(env, 2, [0.1, 0.35, -0.95], 3.5, WHITE, 0.8);
    lobe(env, 3, [0, 1, 0], 0.8, [0.93, 0.96, 1.0], 0.42);
    lobe(env, 4, [0, -1, 0], 1.2, tint, 0.35);
  }

  return {
    env,
    sh: harmonics(env),
    exposure,
    backdrop,
    dark,
    light: {
      direction: normalize([0, 0, 0], [-0.42, 0.84, 0.36]),
      color: dark ? [0.92, 0.96, 1.0] : [1.0, 0.97, 0.93],
      intensity: dark ? 2.2 : 2.6,
      // How dark a full shadow gets on the floor: soft grey on white, deeper on navy.
      shadow: dark ? 0.72 : 0.5,
    },
    fog: backdrop,
    pool: dark ? 0.55 : 0,
  };
}
