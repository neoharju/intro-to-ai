// Trees and bushes, grown rather than drawn. A plant begins with the places of its clumps of leaves: great masses over
// a dome, a handful of clumps on each. From the stem the limbs grow towards the clumps, step by step, each step towards
// all the clumps that are nearer to it than to any other (space colonization: Runions, Lane and Prusinkiewicz), so that
// they divide, bend and thin out as a tree's do and every clump hangs on a twig; how thick a limb is follows from the
// twigs it carries (da Vinci's rule). The clumps are made of sprays: small cards, bent back like the leaves round the
// end of a twig, each with a rosette of lobed leaves cut out of it. The rosettes are painted once, on the GPU, into an
// atlas: not a picture of leaves but what the light needs to know of them (how each leaf is tilted, how light it is,
// where it ends).
//
// What makes it look like a tree is the light. How much of the sky a spray sees past the masses round it, and which way
// out of the crown that is, are worked out once, when the plant is grown: the depth of a crown is dark. The sun comes
// through the shadow map, so that clumps shade one another, and it shines through a leaf that stands against it, more
// yellow than what the leaf gives back.
//
// Every plant is one of a few models of height 1, turned, leaning and set in its place. A model's sprays are stored in
// a random order, so that a part of them, each a little wider, is the same crown: from afar, in the shadow map and in
// the water's reflection fewer are drawn.
import { createRandom } from '../random';
import { add, mul } from './clay';
import { createBuffer, createFramebuffer, createMesh, createProgram, createTexture, drawMesh, finishProgram } from './gpu';
import { linearRgb } from './math';
import { noise } from './sculpt';
import { FULLSCREEN, HEADER } from './shaders';

// The atlas: its size and its texture unit; how many numbers a spray has.
const ATLAS = 1024;
const UNIT = 11;
const FLOATS = 16;

const unit = a => mul(a, 1 / (Math.hypot(...a) || 1));
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const apart = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;

// The atlas: four rosettes, two of an oak's lobed leaves and two of a shrub's plain ones, from the outermost leaves,
// which lie lowest, to the innermost. A leaf is a shape given by how wide it is along its length: an oak's widest past
// the middle, in rounded lobes that point forward; a shrub's an oval. Red and green are the leaf's tilt (it is folded
// along its midrib and curls down at its tip), blue how light it is (it shades the leaves under it, its veins are
// paler), alpha how far inside its edge a point lies (a half at the edge).
const PAINT = `${HEADER}
in vec2 vUv;
out vec4 outColor;

float hash(float n) {
  return fract(sin(n * 12.9898 + 4.1) * 43758.5453);
}

void main() {
  vec2 cell = floor(vUv * 2.0);
  vec2 p = fract(vUv * 2.0) * 2.0 - 1.0;
  bool oak = cell.y < 0.5;

  outColor = vec4(0.5, 0.5, 0.5, 0.0);

  for (int i = 0; i < 26; i++) {
    float up = float(i) / 26.0;
    float k = float(i) + cell.x * 40.0 + cell.y * 80.0;
    float a = float(i) * 2.39996 + (hash(k) - 0.5) * 1.3;
    float size = (oak ? 0.4 : 0.34) * (0.75 + 0.4 * hash(k + 0.31));
    vec2 q = p - vec2(cos(a), sin(a)) * (0.95 - size) * sqrt(1.0 - up) * (0.7 + 0.3 * hash(k + 0.77));

    a += (hash(k + 0.53) - 0.5) * 2.0;

    vec2 along = vec2(cos(a), sin(a));
    vec2 aside = vec2(-along.y, along.x);
    float y = dot(q, along) / size;
    float x = dot(q, aside) / size;
    float side = abs(x);
    float s = clamp(y - (oak ? 0.35 : 0.1) * side, 0.0, 1.0);
    float wide = 0.3 * pow(max(sin(3.14159 * pow(s, oak ? 1.35 : 0.85)), 0.0), 0.8);

    wide *= oak ? 1.0 - 0.4 * (0.5 + 0.5 * cos(27.0 * s + 0.75)) * smoothstep(1.0, 0.8, s) : 0.9;

    float inside = min(max(wide, y < 0.3 ? 0.014 : -1.0) - side, min(y + 0.12, 1.0 - y)) * size;
    float cover = clamp(0.5 + inside * 26.0, 0.0, 1.0);

    outColor.b *= 1.0 - 0.45 * smoothstep(-0.09, 0.0, inside);

    if (cover > 0.0) {
      vec2 tilt = along * (0.6 * y - 0.01) + aside * sign(x) * 0.25 + (vec2(hash(k + 0.41), hash(k + 0.67)) - 0.5) * 1.7;
      float vein = abs(fract((y - 0.55 * side) * 5.0) - 0.5);
      float tone = (0.5 + 0.5 * hash(k + 0.87)) * (0.7 + 0.3 * up) + 0.14 * smoothstep(0.018, 0.004, side) + 0.05 * smoothstep(0.42, 0.5, vein);

      outColor.rgb = mix(outColor.rgb, vec3(clamp(tilt, -1.0, 1.0) * 0.5 + 0.5, tone), smoothstep(0.35, 0.6, cover));
      outColor.a = cover < 0.5 ? max(outColor.a, cover) : cover;
    }
  }
}
`;

// A plant's place (and its height), and the cosine and sine of its turn (times its width), its lean and the mist it
// stands in.
const PLANT = `
uniform vec4 uPlace;
uniform vec4 uTurn;
`;

// A point of the model in the scene; and how far the wind moves it: a slow sway of the whole plant, and of its limbs
// one after the other, that grows with the height and towards the ends of the limbs.
const PLACE = `${PLANT}
vec3 turned(vec3 p) {
  return vec3(p.x * uTurn.x + p.z * uTurn.y, p.y, p.z * uTurn.x - p.x * uTurn.y);
}

vec3 placed(vec3 p) {
  return uPlace.xyz + turned(p + vec3(uTurn.z * p.y * p.y, 0.0, 0.0)) * uPlace.w;
}

float wind() {
  return uCamera.w * (1.0 - uMisc.y);
}

vec3 swayed(vec3 p) {
  float t = wind();

  return (p.y * p.y + 2.0 * dot(p.xz, p.xz)) * uPlace.w * 0.006 * vec3(sin(t * 0.9 + uPlace.x) + 0.5 * sin(t * 2.3 + 5.0 * p.z),
    0.4 * sin(t * 1.7 + 6.0 * p.x), 0.7 * sin(t * 1.1 + uPlace.z + 4.0 * p.x));
}
`;

// The mist that the ground fades into lies over a plant that stands in it, thickest at its foot.
const MIST = `${PLANT}
void writeMisty(vec3 color, float alpha, vec3 world) {
  writeColor(mix(uFog.rgb, color, exp(-uFog.w * length(uCamera.xyz - world))), alpha);
  outColor.rgb = mix(outColor.rgb, uFog.rgb / (1.0 + max(max(uFog.r, uFog.g), uFog.b)),
    min(0.8, uTurn.w * (0.4 + 2.5 * exp(-6.0 * max(world.y - uPlace.y, 0.0)))));
}
`;

// A spray: where it grows and its size; the way it faces and its turn; the way out of the crown and how much of the sky
// it sees; its rosette, its tone, how young its leaves are, its moment in the wind. It turns a little to whoever looks
// (in the shadow map, to the sun), so that hardly one shows its edge, and flutters.
const LEAF_VERTEX = `
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aPlace;
layout(location = 4) in vec4 aFace;
layout(location = 5) in vec4 aOpen;
layout(location = 6) in vec4 aKind;
${PLACE}
uniform vec2 uWide;
out vec3 vWorld;
out vec3 vRest;
out vec2 vUv;
out vec2 vAt;
flat out vec3 vAcross;
flat out vec3 vAlong;
flat out vec3 vFace;
flat out vec4 vOpen;
flat out vec4 vKind;

void main() {
  float size = aPlace.w * uPlace.w * uWide.x * clamp(10.0 - 10.0 * float(gl_InstanceID) * uWide.y, 0.0, 1.0);
  vec3 rest = placed(aPlace.xyz);
  vec3 face = normalize(turned(aFace.xyz));
  vec3 across = normalize(abs(face.y) < 0.9 ? vec3(face.z, 0.0, -face.x) : vec3(0.0, -face.z, face.y));

  across = across * cos(aFace.w) + cross(face, across) * sin(aFace.w);
#ifdef SHADOW
  face = normalize(face + uLightDir.xyz * 0.5);
#else
  face = normalize(face + normalize(uCamera.xyz - rest) * 0.5);
#endif
  vFace = face;
  vAcross = normalize(across - face * dot(across, face));
  vAlong = cross(face, vAcross);
  vOpen = vec4(normalize(turned(aOpen.xyz)), aOpen.w);
  vKind = aKind;
  vAt = aPosition.xy;
  vUv = (vec2(mod(aKind.x, 2.0), floor(aKind.x * 0.5)) + vAt * 0.5 + 0.5) * 0.5;
  vRest = rest + (vAcross * vAt.x + vAlong * vAt.y + face * (aPosition.z - 0.5) * 0.45) * size;
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(vRest, 1.0);
#else
  vWorld = vRest + swayed(aPlace.xyz) + face * size * 0.12 * sin(wind() * (2.2 + aKind.w) + aKind.w * 40.0) * vAt.x;
  gl_Position = uViewProj * vec4(vWorld, 1.0);
#endif
}
`;

// Where the leaves of the atlas end: as sharply as the screen can show it.
const CUT = `
uniform sampler2D uSprays;

float cut(float a, vec2 uv) {
  float level = max(0.0, log2(length(fwidth(uv)) * ${(ATLAS / Math.SQRT2).toFixed(1)}));

  return clamp((a * (1.0 + 0.04 * level) - 0.5) / max(fwidth(a), 0.12) + 0.5, 0.0, 1.0);
}
`;

const LEAF_SHADOW = `
in vec2 vUv;
${CUT}
void main() {
  if (cut(texture(uSprays, vUv).a, vUv) < 0.5) {
    discard;
  }
}
`;

// A leaf in the light: the sun on it or through it, the sky past the masses round it (deep in the crown a little light
// is left that has come through leaves), the shine of its wax, and by night the rim light. The sun is looked up in the
// shadow map four times, a little towards the light, past the point's own spray; beyond the map's edge what the spray
// sees of the sky has to do. uHard is 1 where the target has no samples to dither the edges with.
const LEAF_FRAGMENT = `
in vec3 vWorld;
in vec3 vRest;
in vec2 vUv;
in vec2 vAt;
flat in vec3 vAcross;
flat in vec3 vAlong;
flat in vec3 vFace;
flat in vec4 vOpen;
flat in vec4 vKind;
uniform vec3 uLeaf;
uniform vec3 uYoung;
uniform vec3 uRim;
uniform float uHard;
${CUT}${MIST}
float sunAt(vec3 p, float seen) {
  vec3 c = (uLightViewProj * vec4(p + uLightDir.xyz * 0.016, 1.0)).xyz * 0.5 + 0.5;

  if (uShadow.z < 0.5 || min(min(c.x, c.y), 1.0 - max(max(c.x, c.y), c.z)) <= 0.0) {
    return smoothstep(0.2, 0.6, seen);
  }

  float a = ign(gl_FragCoord.xy) * 6.2831853;
  vec2 r = vec2(cos(a), sin(a)) * uShadow.x * 1.4;
  vec2 q = vec2(-r.y, r.x) * 0.6;

  return 0.25 * (texture(uShadowMap, vec3(c.xy + r, c.z)) + texture(uShadowMap, vec3(c.xy - r, c.z))
    + texture(uShadowMap, vec3(c.xy + q, c.z)) + texture(uShadowMap, vec3(c.xy - q, c.z)));
}

void main() {
  vec4 spray = texture(uSprays, vUv, -0.6);
  float alpha = cut(spray.a, vUv);

  if (alpha < mix(0.1, 0.5, uHard)) {
    discard;
  }

  vec3 v = normalize(uCamera.xyz - vWorld);
  vec3 l = uLightDir.xyz;
  vec3 open = vOpen.xyz;
  float seen = vOpen.w;
  // The side of the leaf that is seen; the spray bends back towards its border.
  vec2 tilt = (spray.rg * 2.0 - 1.0) * 1.3 + vAt * 0.35;
  vec3 n = normalize(vAcross * tilt.x + vAlong * tilt.y + vFace * 0.8);

  n *= dot(n, v) < 0.0 ? -1.0 : 1.0;

  vec3 albedo = mix(uLeaf, uYoung, vKind.z) * spray.b * vKind.y;
  float facing = dot(n, l);
  float form = smoothstep(-0.7, 0.5, dot(open, l));
  vec3 sun = uLightColor.rgb * uLightDir.w * sunAt(vRest, seen);
  vec3 color = sun * mix(0.17, 0.55, form) * albedo * (facing > 0.0 ? vec3(facing) : vec3(1.0, 0.94, 0.23) * -facing);

  color += irradiance(normalize(open + n * 0.7)) * albedo * 0.22 * pow(vec3(0.13 + 0.87 * seen), vec3(0.88, 0.96, 1.0));
  color += sun * form * max(facing, 0.0) * D_GGX(max(dot(n, normalize(l + v)), 0.0), 0.24) * 0.025;
  color += irradiance(reflect(-v, n)) * seen * (0.0045 + 0.056 * pow(1.0 - max(dot(n, v), 0.0), 5.0));
  color += uRim * pow(1.0 - max(dot(open, v), 0.0), 2.0) * seen * 0.5 * max(n.y + 0.4, 0.0);
  writeMisty(color, mix(alpha, 1.0, uHard), vWorld);
}
`;

const BARK_VERTEX = `
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec4 aBark;
${PLACE}
out vec3 vWorld;
out vec3 vNormal;
out vec4 vBark;

void main() {
  vNormal = turned(aNormal);
  vBark = aBark;
  vWorld = placed(aPosition);
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(vWorld, 1.0);
#else
  vWorld += swayed(aPosition);
  gl_Position = uViewProj * vec4(vWorld, 1.0);
#endif
}
`;

// Bark: long narrow plates (the cells of points strewn round the limb), between furrows that wander and are deep in one
// place and shallow in another, with finer cracks across them, and a little moss on what faces up. (Finer than the
// pixels all this is only its mean.) vBark: how far round the limb in plates, how far along it, how many plates go
// round it, and how much of the sky it sees.
const BARK_FRAGMENT = `
in vec3 vWorld;
in vec3 vNormal;
in vec4 vBark;
uniform vec3 uBark;
uniform vec3 uRim;
${MIST}
vec2 hash22(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.103, 0.0973));

  q += dot(q, q.yzx + 33.33);
  return fract((q.xx + q.yz) * q.zy);
}

float furrow(vec2 p, float around) {
  float one = 9.0;
  float two = 9.0;

  for (int k = 0; k < 9; k++) {
    vec2 c = floor(p) + vec2(k % 3 - 1, k / 3 - 1);
    float l = length(c + 0.1 + 0.8 * hash22(vec2(mod(c.x, around), c.y)) - p);

    two = min(two, max(one, l));
    one = min(one, l);
  }

  return 1.0 - smoothstep(0.0, 0.26, two - one);
}

void main() {
  vec3 smoothly = normalize(vNormal);
  vec3 n = smoothly;
  vec3 v = normalize(uCamera.xyz - vWorld);
  float around = floor(vBark.z + 0.5);
  float angle = vBark.x * 6.2831853 / around;
  vec2 q = vec2(vBark.x, vBark.y * 19.0);
  float fine = 1.0 - smoothstep(0.3, 0.8, max(fwidth(q.x), fwidth(q.y)));
  vec2 wild = (hash22(floor(q * vec2(5.0, 24.0))) - 0.5) * fine;

  q.x += 0.35 * sin(q.y * 2.6 + 1.7 * sin(q.y * 0.9 + angle)) + 0.12 * sin(q.y * 11.0 + 9.0 * angle);

  float ridge = mix(0.7, 1.0 - (0.6 + 0.4 * sin(4.0 * angle + 2.0 * sin(q.y * 1.7))) * furrow(q, around) - 0.22 * furrow(q * vec2(3.0, 5.0), around * 3.0), fine);
  float high = ridge + 0.08 * wild.y;
  vec3 dx = dFdx(vWorld);
  vec3 dy = dFdy(vWorld);
  vec3 r1 = cross(dy, n);
  vec3 r2 = cross(n, dx);
  float det = dot(dx, r1);

  if (abs(det) > 1e-12) {
    n = normalize(n - 0.003 * uPlace.w * clamp((dFdx(high) * r1 + dFdy(high) * r2) / det, -300.0, 300.0));
  }

  Material m;

  m.albedo = uBark * mix(0.22, 1.05, ridge) * (1.0 + 0.45 * wild.x) * mix(vec3(1.0), vec3(0.5, 0.75, 0.2), 0.25 * smoothstep(0.1, 0.8, n.y + 0.4 * sin(2.0 * angle + q.y * 0.6)));
  m.roughness = 0.9;
  m.metalness = 0.0;
  m.emissive = vec3(0.0);
  m.ao = vBark.w * mix(0.55, 1.0, ridge);

  vec3 color = shade(m, vWorld, n, v, shadowAt(vWorld, smoothly) * mix(0.6, 1.0, ridge));

  writeMisty(color + uRim * pow(1.0 - max(dot(smoothly, v), 0.0), 3.0) * vBark.w, 1.0, vWorld);
}
`;

// The two shapes, for a height of 1. The dome: the height of its middle, how far it reaches up, down and to the sides,
// and how hollow it is beneath, round the stem. Its masses (how many, how large), the clumps on each and their size,
// the sprays of a clump and their size; how many more there are along the twigs and within; how much light the masses
// keep out. The wood: how far a step goes, how thick a twig is and how slowly limbs thicken. The first of its two rosettes.
const TREE = {
  middle: 0.4, up: 0.6, down: 0.22, wide: 0.55, hollow: 0.06, masses: 64, mass: 0.115, clumps: 7, clump: 0.042, sprays: 18, spray: 0.0195,
  core: 1500, dense: 6.8, step: 0.028, twig: 0.00092, taper: 1.95, kinds: 0,
};
const BUSH = {
  middle: 0.26, up: 0.7, down: 0.27, wide: 0.82, hollow: 0, masses: 24, mass: 0.17, clumps: 5, clump: 0.095, sprays: 13, spray: 0.068,
  core: 130, dense: 4.5, step: 0.06, twig: 0.004, taper: 2.2, kinds: 2,
};

// Points kept apart: of a few candidates at a time the one furthest from all that are there already.
function spread(count, tries, candidate) {
  const list = [];

  for (let k = 0; k < count; k++) {
    let most = -1;

    for (let i = 0; i < tries; i++) {
      const one = candidate(k);
      const d = list.reduce((least, other, j) => (j < k ? Math.min(least, apart(one.at, other.at)) : least), 9);

      if (d > most) {
        most = d;
        list[k] = one;
      }
    }
  }

  return list;
}

// Grows a plant: the data of its sprays and the mesh of its wood.
function grow(shape, seed) {
  const { middle, up, down, wide, clump, step } = shape;
  const random = createRandom(seed);
  // A direction at random; and one between several, each with its weight.
  const around = () => {
    const y = random() * 2 - 1;
    const a = random() * 2 * Math.PI;
    const r = Math.sqrt(1 - y * y);

    return [Math.cos(a) * r, y, Math.sin(a) * r];
  };
  const blend = (...pairs) => unit(pairs.reduce((sum, [d, k]) => add(sum, mul(d, k)), [0, 0, 0]));
  const above = [0, 1, 0];
  // How far the dome reaches in a direction: round above, square below, and uneven.
  const reach = ([x, y, z]) => {
    const p = y > 0 ? 2 : 4;

    return (0.95 + 0.12 * noise(x * 1.7 + seed, y * 1.7, z * 1.7)) * ((Math.hypot(x, z) / wide) ** p + (Math.abs(y) / (y > 0 ? up : down)) ** p) ** (-1 / p);
  };

  // The masses: three of four at the border of the dome, the others within; and the clumps on their outer sides.
  const masses = spread(shape.masses, 20, k => {
    const out = around();
    const size = shape.mass * (0.75 + 0.5 * random());
    const [x, y, z] = mul(out, Math.max(0, reach(out) - size) * (k % 4 ? 1 : 0.5));

    return { at: [x, middle + y + (y < 0 ? shape.hollow * (1 - (x * x + z * z) / wide ** 2) : 0), z], out, size };
  });
  const clumps = spread(shape.masses * shape.clumps, 6, k => {
    const { at, out, size } = masses[k % masses.length];
    const d = blend([around(), 1], [out, 0.7], [above, 0.35]);

    return { at: add(at, mul([d[0], d[1] * 0.8, d[2]], size)), out: d, size: clump * (0.75 + 0.5 * random()) };
  }).filter(({ at }) => at[1] > clump * 0.35);

  // How much of the sky a point sees past the masses, looking a dozen ways, and which way out it is.
  const light = p => {
    let sum = 0;
    let all = 0;
    let way = [0, 1e-3, 0];

    for (let i = 0; i < 12; i++) {
      const y = 1 - (2 * i + 1) / 12;
      const r = Math.sqrt(1 - y * y);
      const d = [Math.cos(i * 2.39996) * r, y, Math.sin(i * 2.39996) * r];
      let deep = 0;

      masses.forEach(({ at, size }) => {
        const to = [at[0] - p[0], at[1] - p[1], at[2] - p[2]];
        const b = dot(to, d);
        const half = Math.sqrt(Math.max(0, (size * 1.15) ** 2 - dot(to, to) + b * b));

        deep += Math.max(0, b + half) - Math.max(0, b - half);
      });

      const through = Math.exp(-shape.dense * deep) * (0.62 + 0.38 * y);

      sum += through;
      all += 0.62 + 0.38 * y;
      way = add(way, mul(d, through));
    }

    return { seen: sum / all, way: unit(way) };
  };

  // The sprays of the clumps, lighter outside and above.
  const sprays = [];
  const spray = (at, size, face, way, seen, tone, young) => sprays.push([...at, shape.spray * size, ...face, random() * 6.283,
    ...way, Math.max(0.03, seen), shape.kinds + random.int(2), tone, young, random()]);

  clumps.forEach(({ at, out, size }) => {
    for (let k = 0; k < shape.sprays; k++) {
      const d = blend([around(), 1], [out, 0.45], [above, 0.4]);
      const shallow = random();
      const [x, y, z] = add(mul(d, 2), mul(at, 40));
      const r = size * (0.35 + 0.75 * Math.sqrt(shallow)) * (random() < 0.2 ? 1.25 : 1) * (1 + 0.4 * noise(x, y, z));
      const place = add(at, mul([d[0], d[1] * 0.7, d[2]], r));
      const { seen, way } = light(place);

      spray(place, 0.75 + 0.5 * random(), blend([d, 0.7], [above, 0.45], [around(), 0.5]), blend([way, 0.7], [d, 0.8]),
        seen * (0.55 + 0.45 * Math.min(1, Math.max(0, 0.6 + 0.7 * d[1]))) * (0.5 + 0.5 * shallow), 1.25 + 0.2 * random(), random() ** 2);
    }
  });

  // The wood begins with a tree's trunk and the great limbs at its head, which go out and bend up, or with a bush's
  // stems; `parent` is the node below.
  const nodes = [];
  const node = (at, parent) => nodes.push({ at, parent, load: 0 }) - 1;

  if (shape === TREE) {
    for (let i = 0; i < 13; i++) {
      node([0.004 * Math.sin(i * 0.8 + seed), i * 0.0165 - 0.02, 0.004 * Math.cos(i * 0.7 + seed)], i - 1);
    }

    for (let b = 0; b < 6; b++) {
      for (let i = 1, last = 12 - (b % 3); i <= 8; i++) {
        const steep = b ? 0.7 + 0.5 * ((b * 0.37) % 1) - 0.075 * i : 1.45;
        const run = [Math.cos(b * 2.4 + seed) * Math.cos(steep), Math.sin(steep), Math.sin(b * 2.4 + seed) * Math.cos(steep)];

        last = node(add(nodes[last].at, mul(blend([run, 1], [around(), 0.25]), step)), last);
      }
    }
  } else {
    for (let b = 0; b < 7; b++) {
      const [x, z] = [Math.cos(b * 2.4 + seed), Math.sin(b * 2.4 + seed)];

      node([x * 0.12, 0.06, z * 0.12], node([x * 0.05, -0.05, z * 0.05], -1));
    }
  }

  // It grows until it has reached the middle of every clump and a place at its side.
  let tips = clumps.flatMap(({ at, size }) => [0, 0.9].map(k => ({ at: add(at, mul(around(), k * size)), node: 0, d: 9 })));

  for (let round = 0, from = 0; round < 80 && tips.length; round++) {
    const pulls = new Map();

    tips.forEach(tip => {
      for (let i = from; i < nodes.length; i++) {
        const d = apart(tip.at, nodes[i].at);

        if (d < tip.d) {
          tip.d = d;
          tip.node = i;
        }
      }

      pulls.set(tip.node, add(pulls.get(tip.node) || [0, 0, 0], unit(add(tip.at, mul(nodes[tip.node].at, -1)))));
    });
    from = nodes.length;
    pulls.forEach((pull, parent) => node(add(nodes[parent].at, mul(blend([unit(pull), 1], [around(), 0.35]), step)), parent));
    tips = tips.filter(tip => tip.d > (step * 1.4) ** 2 || node(tip.at, tip.node) < 0);
  }

  // How thick: from the twigs down. A limb goes on in the thickest of what grows from it.
  for (let i = nodes.length - 1; i >= 0; i--) {
    const { load, parent } = nodes[i];
    const below = nodes[parent];

    nodes[i].r = Math.max(shape.twig, load ** (1 / shape.taper));

    if (below) {
      below.load += nodes[i].r ** shape.taper;
      below.next = below.next && below.next.r >= nodes[i].r ? below.next : nodes[i];
    }
  }

  // Half of the other sprays grow along the twigs and hide them; half, larger, lie further in, in the dark, and close
  // the crown.
  const twigs = nodes.filter(({ at, r }) => r < shape.twig * 6 && at[1] > clump * 2);

  for (let k = 0; k < shape.core; k++) {
    const { at } = twigs[random.int(twigs.length)];
    const deep = k % 2;
    const from = add(at, [0, -middle, 0]);
    const place = add(add([0, middle, 0], mul(from, deep ? 0.55 + 0.35 * random() : 1)), mul(around(), shape.spray));
    const { seen, way } = light(place);

    spray(place, deep ? 2.1 : 1.3, blend([unit(from), 0.8], [around(), 1]), way, seen * (deep ? 0.6 : 0.8), 1.15, 0);
  }

  for (let i = sprays.length - 1; i > 0; i--) {
    const j = random.int(i + 1);

    [sprays[i], sprays[j]] = [sprays[j], sprays[i]];
  }

  return { sprays: new Float32Array(sprays.flat()), wood: wood(nodes, light) };
}

// The mesh of the wood: a tube along each limb, from the one that carries it to its thinnest twig, thicker where it
// leaves it; the trunk spreads at its foot into roots.
function wood(nodes, light) {
  const positions = [];
  const normals = [];
  const extra = [];
  const indices = [];

  nodes.forEach(first => {
    const below = nodes[first.parent];

    if (below && below.next === first) {
      return;
    }

    const limb = below ? [{ at: below.at, r: first.r }] : [];
    const sides = first.r > 0.016 ? 26 : first.r > 0.005 ? 8 : first.r > 0.0025 ? 5 : 3;
    const plates = Math.max(4, Math.round(first.r * 805));
    let run = 0;
    let across = null;

    for (let one = first, r = 0; one; one = one.next) {
      r = Math.max(one.r, r * 0.86);
      limb.push({ at: one.at, r });
    }

    limb.forEach(({ at, r }, i) => {
      const before = limb[Math.max(0, i - 1)].at;
      const after = limb[Math.min(limb.length - 1, i + 1)].at;
      const p = add(mul(at, 0.5), mul(add(before, after), 0.25));
      const t = unit(add(after, mul(before, -1)));

      across = across || (Math.abs(t[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]);
      across = unit(add(across, mul(t, -dot(across, t))));

      const aside = cross(t, across);
      const foot = below ? 0 : Math.exp(-Math.max(0, p[1]) / 0.03);
      const thick = below ? Math.min(below.r, r * (1 + 0.7 * Math.exp(-Math.sqrt(apart(p, below.at)) / (0.9 * below.r)))) : r;
      const { seen } = light(p);

      run += Math.sqrt(apart(at, before));

      for (let s = 0; s <= sides; s++) {
        const a = (s / sides) * 2 * Math.PI;
        const out = add(mul(across, Math.cos(a)), mul(aside, Math.sin(a)));
        const roots = foot * (0.75 + 0.35 * Math.cos(3 * a + 1) + 0.3 * Math.cos(5 * a + 2));

        positions.push(...add(p, mul(out, thick * (1 + roots + 0.12 * noise(out[0] * 1.6, p[1] * 14, out[2] * 1.6 + first.r * 900)))));
        normals.push(...unit(add(out, [0, foot * 0.6, 0])));
        extra.push((s / sides) * plates, run, plates, seen * (1 - 0.6 * foot));

        if (i && s) {
          const b = positions.length / 3 - 1;
          const c = b - sides - 1;

          indices.push(c - 1, c, b - 1, c, b, b - 1);
        }
      }
    });
  });

  return {
    positions: new Float32Array(positions), normals: new Float32Array(normals), extra: new Float32Array(extra), indices: new Uint32Array(indices),
  };
}

// A spray's card: a square whose middle stands out.
const CARD = {
  positions: new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0, 0, 0, 1]), normals: new Float32Array(15),
  indices: new Uint16Array([0, 1, 4, 1, 2, 4, 2, 3, 4, 3, 0, 4]), extra: null,
};

// The trees and bushes of a scene: trees [x, y, z, height, lean, turn, mist], bushes [x, y, z, size, mist] (how far the
// mist into which the ground fades has them: 0 to 1).
export function createGrove(engine, { trees, bushes }) {
  const { gl } = engine;
  const models = [];
  const plant = (shape, i, place, turn, wide, lean, mist = 0) => {
    const seed = shape.kinds * 4 + 3 + (i % 2);
    const model = models.find(one => one.seed === seed) || models[models.push({ seed, ...grow(shape, seed) }) - 1];

    return { model, place, turn: [Math.cos(turn) * wide, Math.sin(turn) * wide, lean, mist], bushy: shape === BUSH };
  };
  const plants = [
    ...trees.map(([x, y, z, height, lean, turn, mist], i) => plant(TREE, i, [x, y, z, height], turn, 0.96 + 0.1 * ((i * 0.37) % 1), lean, mist)),
    ...bushes.map(([x, y, z, size, mist], i) => plant(BUSH, i, [x, y, z, size * 1.3], i * 2.4, 0.85 + 0.35 * ((i * 0.41) % 1), 0, mist)),
  ];
  const colors = {};
  const rim = new Float32Array(3);
  let gpu = null;

  function paint() {
    gl.activeTexture(gl.TEXTURE0 + UNIT);

    const atlas = createTexture(gl, {
      width: ATLAS, height: ATLAS, internalFormat: gl.RGBA8, format: gl.RGBA, type: gl.UNSIGNED_BYTE, filter: gl.LINEAR_MIPMAP_LINEAR,
    });
    const framebuffer = createFramebuffer(gl, atlas);
    const { program } = finishProgram(gl, createProgram(gl, FULLSCREEN, PAINT));

    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
    gl.viewport(0, 0, ATLAS, ATLAS);
    [gl.DEPTH_TEST, gl.CULL_FACE, gl.BLEND].forEach(state => gl.disable(state));
    gl.useProgram(program);
    gl.bindVertexArray(null);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.deleteFramebuffer(framebuffer);
    gl.deleteProgram(program);
    gl.generateMipmap(gl.TEXTURE_2D);

    return atlas;
  }

  return {
    rim,
    // How much of the sky's light reaches the ground at (x, z), under the crowns and round the bushes.
    shelter: (x, z) => plants.reduce((light, { place, bushy }) => {
      const d = ((x - place[0]) ** 2 + (z - place[2]) ** 2) / place[3] ** 2;

      return light * (1 - (bushy ? 0.75 * Math.exp(-d / 0.55) : 0.5 * Math.exp(-d / 0.16) + 0.3 * Math.exp(-d / 0.008)));
    }, 1),
    // The colours of the leaves (old and young), of the bushes' and of the bark; by night cooler.
    dress(dark) {
      Object.entries({ leaf: '#6e873e', young: '#a9bc58', shrub: '#64893f', shoot: '#a3bf5c', bark: '#857b6e' }).forEach(([key, hex]) => {
        colors[key] = linearRgb(hex, []).map((v, i) => v * (dark ? [0.36, 0.52, 0.62][i] : 1));
      });
    },
    gpu() {
      const samplers = { uSprays: UNIT };

      gpu = {
        atlas: paint(),
        leaf: engine.program({ vertex: LEAF_VERTEX, fragment: LEAF_FRAGMENT, samplers }).color,
        shade: engine.program({ vertex: `#define SHADOW\n${LEAF_VERTEX}`, fragment: LEAF_SHADOW, samplers }).color,
        bark: engine.program({ vertex: BARK_VERTEX, fragment: BARK_FRAGMENT, shadow: true }),
      };
      models.forEach(model => {
        model.limbs = createMesh(gl, model.wood);
        model.leaves = createMesh(gl, CARD, {
          buffer: createBuffer(gl, gl.ARRAY_BUFFER, model.sprays), stride: FLOATS * 4,
          attributes: [3, 4, 5, 6].map((location, i) => ({ location, size: 4, offset: i * 16 })),
        });
      });
    },
    draw(pass) {
      const shadow = pass === 'shadow';
      const reflection = pass === 'reflection';
      const { eye, projection } = engine.camera;
      // (A uniform that a program does not have is a null location, which WebGL passes over.)
      const use = ({ program, uniforms }) => {
        gl.useProgram(program);
        gl.uniform3fv(uniforms.uBark || null, colors.bark);
        gl.uniform3fv(uniforms.uRim || null, rim);

        return uniforms;
      };
      let u = use(shadow ? gpu.bark.shadow : gpu.bark.color);

      plants.forEach(({ model, place, turn }) => {
        gl.uniform4fv(u.uPlace, place);
        gl.uniform4fv(u.uTurn, turn);
        drawMesh(gl, model.limbs);
      });

      u = use(shadow ? gpu.shade : gpu.leaf);
      gl.activeTexture(gl.TEXTURE0 + UNIT);
      gl.bindTexture(gl.TEXTURE_2D, gpu.atlas);
      gl.uniform1f(u.uHard || null, reflection ? 1 : 0);
      gl.disable(gl.CULL_FACE);

      if (pass === 'color') {
        gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);
      }

      plants.forEach(({ model, place, turn, bushy }) => {
        // How tall it is on the screen, in pixels, says how large a share of its sprays is drawn (the last tenth
        // shrinks to nothing, so that none comes or goes all at once).
        const tall = (engine.renderHeight * 0.5 * projection[5] * place[3]) / Math.max(0.1, Math.hypot(eye[0] - place[0], eye[1] - place[1], eye[2] - place[2]));
        const count = model.sprays.length / FLOATS;
        const share = shadow ? 0.65 : Math.min(1.1, Math.max(0.33, tall / 400)) * (reflection ? 0.4 : 1);

        gl.uniform4fv(u.uPlace, place);
        gl.uniform4fv(u.uTurn, turn);
        gl.uniform3fv(u.uLeaf || null, bushy ? colors.shrub : colors.leaf);
        gl.uniform3fv(u.uYoung || null, bushy ? colors.shoot : colors.young);
        gl.uniform2f(u.uWide, 1 / Math.sqrt(Math.min(1, 0.93 * share)), 1 / (count * share));
        drawMesh(gl, model.leaves, Math.ceil(count * Math.min(1, share)));
      });
      gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
      gl.enable(gl.CULL_FACE);
    },
  };
}
