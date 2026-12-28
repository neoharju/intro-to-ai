// Trees and bushes, grown rather than drawn. A plant begins with the places of its clumps of leaves: great masses
// over a dome, a handful of clumps on each. From the stem the limbs grow towards the clumps, step by step, each step
// towards all the clumps that are nearer to it than to any other (space colonization: Runions, Lane and
// Prusinkiewicz), so that they divide, bend and thin out as a tree's do and every clump hangs on a twig; how thick a
// limb is follows from the twigs it carries (da Vinci's rule). The clumps are made of sprays: small cards, twice as
// long as they are wide, arched, twisted and hanging a little, each with a leafy twig cut out of it. The twigs are
// painted once, on the GPU, into an atlas: not a picture of leaves but what the light needs to know of them (how each
// leaf is tilted, how light it is, where it ends).
//
// What makes it look like a tree is the light. How much of the sky a spray sees past the masses round it, and which
// way out of the crown that is, are worked out once, when the plant is grown: the depth of a crown is dark. The sun
// comes through the shadow map, so that clumps shade one another, and it shines through a leaf that stands against
// it, more yellow than what the leaf gives back.
//
// Every plant is one of a few models of height 1, turned, leaning and set in its place. A model's sprays are stored
// in a random order, so that a part of them, each a little wider, is the same crown; its wood is stored from the
// trunk to the thinnest twig, so that a part of it is what can be seen of it from afar. In the shadow map and in the
// water's reflection less is drawn.
import { createRandom } from '../random';
import { add, cross, dot, mul, unit } from './clay';
import { createBuffer, createFramebuffer, createMesh, createTexture, drawMesh } from './gpu';
import { linearRgb } from './math';
import { noise } from './sculpt';
import { FULLSCREEN, HEADER } from './shaders';

// The atlas: its size and its texture unit; how many numbers a spray has.
const ATLAS = 1024;
const UNIT = 11;
const FLOATS = 16;

const apart = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;

// The atlas: eight twigs, four with an oak's lobed leaves and four with a shrub's plain ones. From a stem that
// wanders a little ten shoots go out by turns to either side, and one ends it; each has a dozen leaves, the ones
// towards its tip over the ones before. A leaf is a shape given by how wide it is along its length: an oak's widest
// past the middle, in rounded lobes that point forward; a shrub's an oval. Red and green are the leaf's tilt (it is
// folded along its midrib and curls down at its tip), blue how light it is (it shades the leaves under it, its veins
// are paler; 0 is wood), alpha how far inside its edge a point lies (a half at the edge).
const PAINT = `${HEADER}
in vec2 vUv;
out vec4 outColor;

float hash(float n) {
  return fract(sin(n * 12.9898 + 4.1) * 43758.5453);
}

vec2 heading(float a) {
  return vec2(sin(a), cos(a));
}

// How far p is from a stalk from a to b.
float stalk(vec2 p, vec2 a, vec2 b) {
  return length(p - a - (b - a) * clamp(dot(p - a, b - a) / dot(b - a, b - a), 0.0, 1.0));
}

void main() {
  vec2 cell = floor(vUv * vec2(4.0, 2.0));
  vec2 p = (fract(vUv * vec2(4.0, 2.0)) - vec2(0.5, 0.0)) * vec2(1.1, 2.0);
  bool oak = cell.y < 0.5;
  float id = cell.x * 137.0 + cell.y * 571.0;

  outColor = vec4(0.5, 0.5, 0.5, 0.0);

  for (int i = 0; i < 132; i++) {
    float j = float(i % 11);
    float layer = float(i / 11);
    float side = mod(j, 2.0) * 2.0 - 1.0;
    float h = id + j * 7.0;
    // The shoot: it leaves the stem at its root; the last one goes on where the stem ends.
    float at = 0.12 + 0.126 * j;
    vec2 root = vec2(0.07 * sin(at * 2.3 + id), at);
    float a = j > 9.5 ? 0.3 * (hash(h) - 0.5) : side * (1.0 - 0.045 * j + 0.4 * (hash(h) - 0.5));
    float reach = 0.35 - 0.15 * hash(h + 1.3);
    float t = (layer + 1.0) / 12.0;

    if (layer == 6.0) {
      // Its wood, over half of the leaves and under the others.
      float d = min(stalk(p, root, root + heading(a) * reach) - 0.007, stalk(p, root, vec2(0.07 * sin((at - 0.126) * 2.3 + id), at - 0.126)) - 0.013 + 0.0008 * j);
      float cover = clamp(0.5 - d * 60.0, 0.0, 1.0);

      outColor = mix(outColor, vec4(0.5, 0.5, 0.0, max(outColor.a, cover)), step(0.5, cover));
    }

    float k = id + float(i) * 3.1;
    float size = (oak ? 0.2 : 0.18) * (0.75 + 0.45 * hash(k));
    vec2 q = p - root - heading(a) * reach * pow(t, 0.8);

    if (dot(q, q) > size * size * 1.3) {
      continue;
    }

    a += (mod(layer, 2.0) * 2.0 - 1.0) * (0.95 - 0.6 * t) + (hash(k + 0.53) - 0.5) * 1.1;

    vec2 along = heading(a);
    vec2 aside = vec2(along.y, -along.x);
    float y = dot(q, along) / size;
    float x = dot(q, aside) / size;
    float across = abs(x);
    float s = clamp(y - (oak ? 0.35 : 0.1) * across, 0.0, 1.0);
    float wide = 0.3 * pow(max(sin(3.14159 * pow(s, oak ? 1.35 : 0.85)), 0.0), 0.8);

    wide *= oak ? 1.0 - 0.4 * (0.5 + 0.5 * cos(27.0 * s + 0.75)) * smoothstep(1.0, 0.8, s) : 0.95;

    float inside = min(max(wide, y < 0.3 ? 0.02 : -1.0) - across, min(y + 0.12, 1.0 - y)) * size;
    float cover = clamp(0.5 + inside * 45.0, 0.0, 1.0);

    outColor.b = mix(outColor.b, min(outColor.b, 0.2), 0.65 * smoothstep(-0.05, 0.0, inside));

    if (cover > 0.0) {
      vec2 own = vec2(hash(k + 0.41), hash(k + 0.67)) - 0.5;
      vec2 shoot = vec2(hash(h + 0.2), hash(h + 0.8)) - 0.5;
      vec2 tilt = along * (0.6 * y - 0.01) + aside * sign(x) * 0.25 + own * 1.8 + shoot * 0.9;
      float vein = abs(fract((y - 0.55 * across) * 5.0) - 0.5);
      float tone = (0.34 + 0.86 * hash(k + 0.87)) * (0.58 + 0.42 * t) + 0.14 * smoothstep(0.03, 0.006, across) + 0.05 * smoothstep(0.42, 0.5, vein);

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

// A point of the model in the scene; and how far the plant and its limbs, each in its own way, hang out of the shape they grew in:
// more with the height and towards the ends of the limbs.
const PLACE = `${PLANT}
vec3 turned(vec3 p) {
  return vec3(p.x * uTurn.x + p.z * uTurn.y, p.y, p.z * uTurn.x - p.x * uTurn.y);
}

vec3 placed(vec3 p) {
  return uPlace.xyz + turned(p + vec3(uTurn.z * p.y * p.y, 0.0, 0.0)) * uPlace.w;
}

vec3 hung(vec3 p) {
  return (p.y * p.y + 2.0 * dot(p.xz, p.xz)) * uPlace.w * 0.006
    * vec3(sin(uPlace.x) + 0.5 * sin(5.0 * p.z), 0.4 * sin(6.0 * p.x), 0.7 * sin(uPlace.z + 4.0 * p.x));
}
`;

// A plant that stands where the land ends dissolves with it, most at its foot (as much as the ground there; where the scene has no
// mist, more), and not when the reader has gone round to that side, so that it stands before them.
const MIST = `${PLANT}
void writeMisty(vec3 color, float alpha, vec3 world) {
  writeColor(mix(uFog.rgb, color, exp(-uFog.w * length(uCamera.xyz - world))), alpha);

  if (uTurn.w > 0.0) {
    vec3 none = nothing();
    bool within = uMist.w > 0.5;
    float beyond = within ? smoothstep(-0.5, 1.5, 1.0 / gl_FragCoord.w - uMist.x) : 1.0;

    outColor.rgb = mix(outColor.rgb, none / (1.0 + max(max(none.r, none.g), none.b)),
      beyond * min(0.8, uTurn.w * (0.4 + (within ? 0.6 : 2.5) * exp(-6.0 * max(world.y - uPlace.y, 0.0)))));
  }
}
`;

// A spray: where it grows and its length; the way it grows and its roll about that; the way out of the crown and how
// much of the sky it sees; its twig in the atlas, its tone, how young its leaves are, a number of its own. It
// turns a little to whoever looks (in the shadow map, to the sun), so that hardly one shows its edge.
const LEAF_VERTEX = `
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aPlace;
layout(location = 4) in vec4 aFace;
layout(location = 5) in vec4 aOpen;
layout(location = 6) in vec4 aKind;
${PLACE}
uniform vec2 uWide;
uniform float uStays;
out vec3 vWorld;
out vec3 vRest;
out vec2 vUv;
out vec2 vAt;
out vec3 vAcross;
out vec3 vAlong;
out vec3 vFace;
flat out vec4 vOpen;
flat out vec4 vKind;

void main() {
  float y = aPosition.y;
  float whole = aPlace.w * uPlace.w * uWide.x;
  float size = whole * clamp(10.0 - 10.0 * float(gl_InstanceID) * uWide.y, 0.0, 1.0);
  vec3 rest = placed(aPlace.xyz);
  vec3 along = normalize(turned(aFace.xyz));
  vec3 across = normalize(cross(along, abs(along.y) < 0.95 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
  vec3 aside = cross(across, along);
  float roll = aFace.w + (y - 0.5) * (aKind.w - 0.5) * 1.6;
  vec3 face = aside * cos(roll) + across * sin(roll);
#ifdef SHADOW
  vec3 eye = uLightDir.xyz;
#else
  vec3 eye = normalize(uCamera.xyz - rest);
#endif

  eye = normalize(eye - along * dot(eye, along));
  // (One that shows its edge all the same would be a line: it shrinks to nothing, towards the foot of its stem.)
  size *= smoothstep(0.04, 0.2, abs(dot(aside * cos(aFace.w) + across * sin(aFace.w), eye)));
#ifndef SHADOW
  // (A plant in the reader's way loses its leaves, one after the other.)
  size *= clamp((uStays * 1.2 - aKind.w) * 5.0, 0.0, 1.0);
#endif
  face = normalize(face + eye * dot(face, eye));
  across = cross(along, face);
  vFace = face;
  vAcross = across;
  vAlong = along;
  vOpen = vec4(normalize(turned(aOpen.xyz)), aOpen.w);
  vKind = aKind;
  vAt = vec2(aPosition.x, y * 2.0 - 1.0);
  vUv = (vec2(mod(aKind.x, 4.0), floor(aKind.x * 0.25)) + vec2(aPosition.x * 0.5 + 0.5, 0.02 + 0.96 * y)) * vec2(0.25, 0.5);
  vRest = rest - along * whole * 0.5 + size * (along * y + across * aPosition.x * 0.25 + face * aPosition.z * 0.14 - vec3(0.0, 0.12 * y * y, 0.0));
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(vRest, 1.0);
#else
  vWorld = vRest + hung(aPlace.xyz) + face * size * 0.05 * sin(aKind.w * 40.0) * (y + aPosition.x * 0.5);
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

// A leaf in the light: the sun on it or through it, the sky past the masses round it (deep in the crown a little
// light is left that has come through leaves), the shine of its wax, and by night the rim light. The sun is looked up
// in the shadow map four times, a little towards the light, past the point's own spray; beyond the map's edge what
// the spray sees of the sky has to do. uHard is 1 where the target has no samples to dither the edges with.
const LEAF_FRAGMENT = `
in vec3 vWorld;
in vec3 vRest;
in vec2 vUv;
in vec2 vAt;
in vec3 vAcross;
in vec3 vAlong;
in vec3 vFace;
flat in vec4 vOpen;
flat in vec4 vKind;
uniform vec3 uLeaf;
uniform vec3 uYoung;
uniform vec3 uBark;
uniform vec3 uRim;
uniform float uHard;
${CUT}${MIST}
float sunAt(vec3 p, float seen) {
  vec3 c = (uLightViewProj * vec4(p + uLightDir.xyz * 0.016, 1.0)).xyz * 0.5 + 0.5;

  if (uShadow.z < 0.5 || min(min(c.x, c.y), 1.0 - max(max(c.x, c.y), c.z)) <= 0.0) {
    return smoothstep(0.2, 0.6, seen);
  }

  float a = ign(gl_FragCoord.xy + uMisc.w) * 6.2831853;
  vec2 r = vec2(cos(a), sin(a)) * uShadow.x * 1.4;
  vec2 q = vec2(-r.y, r.x) * 0.6;

  return 0.25 * (texture(uShadowMap, vec3(c.xy + r, c.z)) + texture(uShadowMap, vec3(c.xy - r, c.z))
    + texture(uShadowMap, vec3(c.xy + q, c.z)) + texture(uShadowMap, vec3(c.xy - q, c.z)));
}

void main() {
  vec4 spray = texture(uSprays, vUv, -0.9);
  float alpha = cut(spray.a, vUv);

  if (alpha < mix(0.1, 0.5, uHard)) {
    discard;
  }

  vec3 v = normalize(uCamera.xyz - vWorld);
  vec3 l = uLightDir.xyz;
  vec3 open = vOpen.xyz;
  float seen = vOpen.w;
  // The side of the leaf that is seen; the spray bends back towards its sides and its end.
  vec2 tilt = (spray.rg * 2.0 - 1.0) * 1.3 + vec2(0.2, 0.45) * vAt;
  vec3 n = normalize(vAcross * tilt.x + vAlong * tilt.y + vFace * 0.8);

  n *= dot(n, v) < 0.0 ? -1.0 : 1.0;

  vec3 albedo = mix(uBark * 0.6, mix(uLeaf, uYoung, vKind.z) * spray.b * vKind.y, smoothstep(0.02, 0.15, spray.b));
  float facing = dot(n, l);
  float form = smoothstep(-0.7, 0.5, dot(open, l));
  vec3 sun = uLightColor.rgb * uLightDir.w * sunAt(vRest, seen);
  vec3 color = sun * mix(0.22, 0.7, form) * albedo * (facing > 0.0 ? vec3(facing) : vec3(1.0, 0.94, 0.23) * -facing);

  color += irradiance(normalize(open + n * 0.7)) * albedo * 0.235 * pow(vec3(0.21 + 0.79 * seen), vec3(0.76, 0.9, 0.6));
  color += sun * form * max(facing, 0.0) * D_GGX(max(dot(n, normalize(l + v)), 0.0), 0.24) * 0.03;
  color += irradiance(reflect(-v, n)) * seen * (0.002 + 0.03 * pow(1.0 - max(dot(n, v), 0.0), 5.0));
  // The point lights, as the shared shader has them.
  for (int i = 0; i < int(uFloor.w); i++) {
    vec4 lamp = uPoint[2 * i];
    vec3 to = lamp.xyz - vWorld;
    float d2 = dot(to, to);
    float window = max(1.0 - (d2 * d2) / (lamp.w * lamp.w * lamp.w * lamp.w), 0.0);

    color += albedo / PI * uPoint[2 * i + 1].rgb * (0.5 + 0.5 * dot(n, to) / sqrt(d2)) * window * window / (d2 + 1.0);
  }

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
  vWorld += hung(aPosition);
  gl_Position = uViewProj * vec4(vWorld, 1.0);
#endif
}
`;

// Bark: long narrow plates (the cells of points strewn round the limb), between furrows that wander and are deep in
// one place and shallow in another, with finer cracks across them, and a little moss on what faces up. (Finer than
// the pixels all this is only its mean.) vBark: how far round the limb in plates, how far along it, how many plates
// go round it, and how much of the sky it sees.
const BARK_FRAGMENT = `
in vec3 vWorld;
in vec3 vNormal;
in vec4 vBark;
uniform vec3 uBark;
uniform vec3 uRim;
uniform float uStays;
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

  float ridge = 0.7;

  if (fine > 0.0) {
    ridge = mix(0.7, 1.0 - (0.6 + 0.4 * sin(4.0 * angle + 2.0 * sin(q.y * 1.7))) * furrow(q, around) - 0.22 * furrow(q * vec2(3.0, 5.0), around * 3.0), fine);
  }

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

  writeMisty(color + uRim * pow(1.0 - max(dot(smoothly, v), 0.0), 3.0) * vBark.w, uStays, vWorld);
}
`;

// The two shapes, for a height of 1. The dome over which the masses lie: the height of its middle, how far it reaches
// up, down and to the sides, and how hollow it is beneath, round the stem. The masses (how many, how large), the
// clumps on each and their size, the sprays of a clump and their length; how many more there are along the twigs and
// within; how much light the masses keep out. The wood: how far a step goes, how thick a twig is and how slowly limbs
// thicken. The first of its four twigs in the atlas.
const TREE = {
  middle: 0.34, up: 0.535, down: 0.05, wide: 0.44, hollow: 0.02, masses: 100, mass: 0.09, clumps: 5, clump: 0.042, sprays: 18, spray: 0.05,
  core: 1500, dense: 6.2, step: 0.028, twig: 0.00092, taper: 1.95, kinds: 0,
};
const BUSH = {
  middle: 0.17, up: 0.63, down: 0.11, wide: 0.64, hollow: 0, masses: 44, mass: 0.16, clumps: 5, clump: 0.085, sprays: 12, spray: 0.115,
  core: 420, dense: 4.5, step: 0.05, twig: 0.0028, taper: 2.5, kinds: 4,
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

// Grows a plant, a little at a time (pace.js): the data of its sprays and the mesh of its wood.
function* grow(shape, seed) {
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
  // How far the dome reaches in a direction: round above, almost flat below, and uneven but at its top.
  const reach = ([x, y, z]) => {
    const p = y > 0 ? 2.25 : 5;

    return (1 + 0.13 * (1 - y * y) * noise(x * 1.7 + seed, y * 1.7, z * 1.7)) * ((Math.hypot(x, z) / wide) ** p + (Math.abs(y) / (y > 0 ? up : down)) ** p) ** (-1 / p);
  };

  // The masses: three of four at the border of the dome, the others within; and the clumps on their outer sides.
  const masses = spread(shape.masses, 20, k => {
    const out = k ? around() : above;
    const size = shape.mass * (0.75 + 0.5 * random());
    const [x, y, z] = mul(out, reach(out) * (k % 4 ? 1 : 0.5));

    return { at: [x, middle + y + (y < 0 ? shape.hollow * (1 - (x * x + z * z) / wide ** 2) : 0), z], out, size };
  });
  const clumps = spread(shape.masses * shape.clumps, 6, k => {
    const { at, out, size } = masses[k % masses.length];
    const d = blend([around(), 1], [out, 0.7], [above, 0.35]);

    return { at: add(at, mul([d[0], d[1] * 0.8, d[2]], size)), out: d, size: clump * (0.75 + 0.5 * random()) };
  }).filter(({ at }) => at[1] > clump * 0.35);

  // How much of the sky a point sees past the masses, looking a dozen ways, and which way out it is. (Some ten thousand
  // points ask, so it is worked out over plain rows of numbers: for each mass, the way to it, and how far outside it is.)
  const rays = Array.from({ length: 12 }, (_, i) => {
    const y = 1 - (2 * i + 1) / 12;
    const r = Math.sqrt(1 - y * y);

    return [Math.cos(i * 2.39996) * r, y, Math.sin(i * 2.39996) * r];
  });
  const whole = rays.reduce((sum, [, y]) => sum + 0.62 + 0.38 * y, 0);
  const near = new Float64Array(masses.length * 4);
  const light = ([px, py, pz]) => {
    let seen = 0;
    let [wx, wy, wz] = [0, 1e-3, 0];

    masses.forEach(({ at, size }, k) => {
      const [x, y, z] = [at[0] - px, at[1] - py, at[2] - pz];

      near[k * 4] = x;
      near[k * 4 + 1] = y;
      near[k * 4 + 2] = z;
      near[k * 4 + 3] = x * x + y * y + z * z - (size * 1.15) ** 2;
    });

    for (let i = 0; i < 12; i++) {
      const [x, y, z] = rays[i];
      let deep = 0;

      for (let k = 0; k < near.length; k += 4) {
        const b = near[k] * x + near[k + 1] * y + near[k + 2] * z;
        const half = b * b - near[k + 3];

        if (half > 0) {
          const root = Math.sqrt(half);

          deep += Math.max(0, b + root) - Math.max(0, b - root);
        }
      }

      const through = Math.exp(-shape.dense * deep) * (0.62 + 0.38 * y);

      seen += through;
      wx += x * through;
      wy += y * through;
      wz += z * through;
    }

    return { seen: seen / whole, way: unit([wx, wy, wz]) };
  };

  // The sprays of the clumps, lighter outside and above.
  const sprays = [];
  const spray = (at, size, along, face, way, seen, tone, young) => {
    const aside = unit(cross(along, Math.abs(along[1]) < 0.95 ? above : [1, 0, 0]));

    sprays.push([...at, shape.spray * size, ...along, Math.atan2(dot(face, aside), dot(face, cross(aside, along))),
      ...way, Math.max(0.03, seen), shape.kinds + random.int(4), tone, young, random()]);
  };

  yield;

  for (const { at, out, size } of clumps) {
    for (let k = 0; k < shape.sprays; k++) {
      const d = blend([around(), 1], [out, 0.45], [above, 0.4]);
      const shallow = random();
      const [x, y, z] = add(mul(d, 2), mul(at, 40));
      const r = size * (0.2 + 0.85 * Math.sqrt(shallow)) * (1 + 0.2 * noise(x, y, z));
      const place = add(at, mul([d[0], d[1] * 0.7, d[2]], r));
      const { seen, way } = light(place);
      const lit = seen * (0.55 + 0.45 * Math.min(1, Math.max(0, 0.6 + 0.7 * d[1]))) * (0.5 + 0.5 * shallow);

      // (The outermost point outwards, so that their stems begin among the others.)
      spray(place, 0.75 + 0.5 * random(), blend([d, 0.15 + 0.85 * shallow ** 2], [around(), 1]),
        blend([d, 0.7], [above, 0.45], [around(), 0.5]), blend([way, 0.7], [d, 0.8]), lit, 1.25 + 0.2 * random(), random() ** 2);
    }

    yield;
  }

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
        const steep = b ? 1.05 + 0.4 * ((b * 0.37) % 1) - 0.115 * i : 1.45;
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
    yield;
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

  // Half of the other sprays grow from the twigs and hide them; half, larger, lie further in, in the dark, and close
  // the crown.
  const twigs = nodes.filter(({ at, r }) => r < shape.twig * 6 && at[1] > clump * 2);

  for (let k = 0; k < shape.core; k++) {
    const { at } = twigs[random.int(twigs.length)];
    const deep = k % 2;
    const from = add(at, [0, -middle, 0]);
    const along = blend([unit(from), 0.3], [around(), 1]);
    const place = deep ? add([0, middle, 0], mul(from, 0.55 + 0.35 * random())) : add(at, mul(along, shape.spray * 0.5));
    const { seen, way } = light(place);

    spray(place, deep ? 1.8 : 1.2, along, blend([unit(from), 0.8], [around(), 1]), way, seen * (deep ? 0.6 : 0.8), 1.15, 0);

    if (k % 32 === 0) {
      yield;
    }
  }

  for (let i = sprays.length - 1; i > 0; i--) {
    const j = random.int(i + 1);

    [sprays[i], sprays[j]] = [sprays[j], sprays[i]];
  }

  return { sprays: new Float32Array(sprays.flat()), wood: yield* wood(nodes, light) };
}

// The mesh of the wood: a tube along each limb, from the one that carries it to its thinnest twig, thicker where it
// leaves it; the trunk spreads at its foot into roots, and a little at its head, where it divides. Its triangles come in
// classes, from thick to thin (each half as thick again as the next); `upTo` holds a class's thickness and how many
// indices there are up to its end.
function* wood(nodes, light) {
  const positions = [];
  const normals = [];
  const extra = [];
  const classes = new Map();

  for (const first of nodes) {
    const below = nodes[first.parent];

    if (below && below.next === first) {
      continue;
    }

    const limb = below ? [{ at: below.at, r: first.r }] : [];
    const sides = first.r > 0.016 ? 26 : first.r > 0.005 ? 8 : first.r > 0.0025 ? 5 : 3;
    const plates = Math.max(4, Math.round(first.r * 805));
    let run = 0;
    let across = null;

    for (let one = first, r = 0; one; one = one.next) {
      r = Math.max(one.r, r * (below || one.at[1] > 0.18 ? 0.86 : 0.99));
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
      const foot = below ? 0 : Math.exp(-Math.max(0, p[1]) / 0.042);
      const head = below ? 0 : Math.exp(-(((p[1] - 0.18) / 0.05) ** 2));
      const thick = below ? Math.min(below.r, r * (1 + 0.7 * Math.exp(-Math.sqrt(apart(p, below.at)) / (0.9 * below.r)))) : r;
      const { seen } = light(p);

      const size = Math.round(Math.log(r) / Math.log(1.5));

      run += Math.sqrt(apart(at, before));

      if (!classes.has(size)) {
        classes.set(size, []);
      }

      for (let s = 0; s <= sides; s++) {
        const a = (s / sides) * 2 * Math.PI;
        const out = add(mul(across, Math.cos(a)), mul(aside, Math.sin(a)));
        const roots = foot * (0.85 + (0.35 * Math.cos(3 * a + 1) + 0.3 * Math.cos(5 * a + 2)) * foot);

        positions.push(...add(p, mul(out, thick * (1 + roots + 0.2 * head + 0.12 * noise(out[0] * 1.6, p[1] * 14, out[2] * 1.6 + first.r * 900)))));
        normals.push(...unit(add(out, [0, foot * 0.6, 0])));
        extra.push((s / sides) * plates, run, plates, seen * (1 - 0.6 * foot));

        if (i && s) {
          const b = positions.length / 3 - 1;
          const c = b - sides - 1;

          classes.get(size).push(c - 1, c, b - 1, c, b, b - 1);
        }
      }
    });
    yield;
  }

  const order = [...classes].sort((a, b) => b[0] - a[0]);
  let end = 0;

  return {
    positions: new Float32Array(positions), normals: new Float32Array(normals), extra: new Float32Array(extra),
    indices: new Uint32Array(order.flatMap(([, list]) => list)),
    upTo: order.map(([size, list]) => [1.5 ** size, end += list.length]),
  };
}

// A spray's card: two squares, one behind the other, that arch where they meet.
const CARD = {
  positions: new Float32Array([-1, 0, 0, 1, 0, 0, -1, 0.5, 1, 1, 0.5, 1, -1, 1, 0, 1, 1, 0]), normals: new Float32Array(18),
  indices: new Uint16Array([0, 1, 3, 0, 3, 2, 2, 3, 5, 2, 5, 4]), extra: null,
};

// The plants that a grove is made of, two trees or two bushes, grown a little at a time (pace.js): each stands in several places,
// turned and stretched.
export function* growPlants(bushy) {
  const shape = bushy ? BUSH : TREE;
  const models = [];

  for (let i = 0; i < 2; i++) {
    models.push({ bushy, ...(yield* grow(shape, shape.kinds * 2 + 3 + i)) });
  }

  return models;
}

// The ball that a plant lies in, for a height of 1: the height of its middle, and how far its leaves and its wood reach.
function ballOf({ sprays, wood }) {
  const middle = 0.5;
  let most = 0;

  for (let i = 0; i < sprays.length; i += FLOATS) {
    most = Math.max(most, Math.hypot(sprays[i], sprays[i + 1] - middle, sprays[i + 2]) + sprays[i + 3]);
  }

  for (let i = 0; i < wood.positions.length; i += 3) {
    most = Math.max(most, Math.hypot(wood.positions[i], wood.positions[i + 1] - middle, wood.positions[i + 2]));
  }

  return { middle, most };
}

// The trees and bushes of a scene, from those plants: trees [x, y, z, height, lean, turn, mist], bushes [x, y, z, size,
// mist] (how far the mist into which the ground fades has them: 0 to 1).
export function createGrove(engine, { trees, bushes }, models) {
  const { gl } = engine;
  const plant = (bushy, i, place, turn, wide, lean, mist = 0) => ({
    model: models.filter(one => one.bushy === bushy)[i % 2], place, turn: [Math.cos(turn) * wide, Math.sin(turn) * wide, lean, mist],
    bushy, stays: null,
  });
  const plants = [
    ...trees.map(([x, y, z, height, lean, turn, mist], i) => plant(false, i, [x, y, z, height], turn, 0.93 + 0.1 * ((i * 0.37) % 1), lean, mist)),
    ...bushes.map(([x, y, z, size, mist], i) => plant(true, i, [x, y, z, size * 1.3], i * 2.4, 0.85 + 0.35 * ((i * 0.41) % 1), 0, mist)),
  ];
  const colors = {};
  const rim = new Float32Array(3);
  let gpu = null;

  models.forEach(model => {
    model.ball = model.ball || ballOf(model);
  });

  // Whether any of a plant can be seen in the pass that is being drawn (its lean, and how it hangs, take it a little further).
  const inSight = ({ model: { ball }, place: [x, y, z, height], turn }) => engine.sees(x, y + ball.middle * height, z,
    height * (ball.most * Math.max(1, Math.hypot(turn[0], turn[1])) + turn[2] + 0.03));

  // How far a plant is from the eye, and how tall it is on the screen, in pixels.
  function distance({ place }) {
    const { eye } = engine.camera;

    return Math.max(0.1, Math.hypot(eye[0] - place[0], eye[1] - place[1], eye[2] - place[2]));
  }

  const tallness = one => (engine.renderHeight * 0.5 * engine.camera.projection[5] * one.place[3]) / distance(one);

  // How much of its wood is drawn, down to the twigs that are too thin to show: less than half a pixel wide; in the reflection (of
  // half the size, and never still) and in the shadow map, where the leaves are what counts, two pixels.
  function woodOf(one, pass) {
    const thin = (pass === 'color' ? 0.25 : 1) / tallness(one);
    let count = 0;

    for (const [size, end] of one.model.wood.upTo) {
      count = size >= thin || !count ? end : count;
    }

    return count;
  }

  // The atlas of the sprays, painted as soon as its program is there.
  function createAtlas() {
    gl.activeTexture(gl.TEXTURE0 + UNIT);

    const atlas = createTexture(gl, {
      width: ATLAS, height: ATLAS, internalFormat: gl.RGBA8, format: gl.RGBA, type: gl.UNSIGNED_BYTE, filter: gl.LINEAR_MIPMAP_LINEAR,
    });
    const { program } = engine.link(FULLSCREEN, PAINT);

    engine.once(() => paint(atlas, program));

    return atlas;
  }

  function paint(atlas, program) {
    const framebuffer = createFramebuffer(gl, atlas);

    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
    gl.viewport(0, 0, ATLAS, ATLAS);
    [gl.DEPTH_TEST, gl.CULL_FACE, gl.BLEND].forEach(state => gl.disable(state));
    gl.useProgram(program);
    gl.bindVertexArray(null);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.deleteFramebuffer(framebuffer);
    gl.deleteProgram(program);
    gl.activeTexture(gl.TEXTURE0 + UNIT);
    gl.bindTexture(gl.TEXTURE_2D, atlas);
    gl.generateMipmap(gl.TEXTURE_2D);

    // (A spray seen askew stays sharp where the driver can filter along the slant.)
    const slant = gl.getExtension('EXT_texture_filter_anisotropic');

    if (slant) {
      gl.texParameterf(gl.TEXTURE_2D, slant.TEXTURE_MAX_ANISOTROPY_EXT, 4);
    }
  }

  return {
    rim,
    // How much of the sky's light reaches the ground at (x, z), under the crowns and round the bushes.
    shelter: (x, z) => plants.reduce((light, { place, bushy }) => {
      const d = ((x - place[0]) ** 2 + (z - place[2]) ** 2) / place[3] ** 2;

      return light * (1 - (bushy ? 0.75 * Math.exp(-d / 0.55) : 0.5 * Math.exp(-d / 0.16) + 0.42 * Math.exp(-d / 0.012)));
    }, 1),
    // A plant between the reader and what they look at would hide it: it goes (its shadow stays), and comes back when it is no
    // longer in the way, within half a second (`dt`: seconds since the last time; the first time: at once). Returns whether any is
    // coming or going.
    clear(dt) {
      const { eye, center, projection } = engine.camera;
      const ahead = [0, 1, 2].map(i => center[i] - eye[i]);
      const far = Math.hypot(...ahead);
      let changing = false;

      plants.forEach(one => {
        const { place, bushy } = one;
        const [middle, round] = bushy ? [0.4, 0.62] : [0.56, 0.47];
        const to = [place[0] - eye[0], place[1] + middle * place[3] - eye[1], place[2] - eye[2]];
        const depth = to.reduce((sum, v, i) => sum + (v * ahead[i]) / far, 0);
        const aside = Math.sqrt(Math.max(0, to.reduce((sum, v) => sum + v * v, 0) - depth * depth)) - round * place[3];
        // (A bush only where it hides the very middle; a tree wherever it hides more than the edge of the picture.)
        const hides = depth < 0.74 * far && aside < (bushy ? 0 : (0.7 * Math.max(0, depth)) / projection[0]);
        const goal = hides ? 0 : 1;

        const stays = one.stays === null ? goal : Math.min(1, Math.max(0, one.stays + (Math.sign(goal - one.stays) * dt) / 0.5));

        changing = changing || stays !== one.stays;
        one.stays = stays;
      });

      return changing;
    },
    // Whether the shadows are still those that were drawn last: the thinnest twigs cast theirs only as long as the reader is near.
    settled: () => plants.every(one => one.cast === woodOf(one, 'shadow')),
    // The colours of the leaves (old and young), of the bushes' and of the bark; by night cooler.
    dress(dark) {
      Object.entries({ leaf: '#778d4e', young: '#b4c262', shrub: '#64893f', shoot: '#a3bf5c', bark: '#857b6e' }).forEach(([key, hex]) => {
        colors[key] = linearRgb(hex, []).map((v, i) => v * (dark ? [0.36, 0.52, 0.62][i] : 1));
      });
    },
    gpu() {
      const samplers = { uSprays: UNIT };

      gpu = {
        atlas: createAtlas(),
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
    // `thin`: for the shadow map, the share of the leaves that is drawn, if not the usual.
    draw(pass, thin = 0.65) {
      const shadow = pass === 'shadow';
      const reflection = pass === 'reflection';
      // Those that can be seen, the nearest first: what they hide of the others need not be shaded.
      const seen = shadow ? plants : plants.filter(one => one.stays > 0 && inSight(one)).sort((a, b) => distance(a) - distance(b));

      if (!seen.length) {
        return;
      }

      // (A uniform that a program does not have is a null location, which WebGL passes over.)
      const use = ({ program, uniforms }) => {
        gl.useProgram(program);
        gl.uniform3fv(uniforms.uBark || null, colors.bark);
        gl.uniform3fv(uniforms.uRim || null, rim);

        return uniforms;
      };
      const stand = (u, { place, turn, stays }) => {
        gl.uniform4fv(u.uPlace, place);
        gl.uniform4fv(u.uTurn, turn);
        gl.uniform1f(u.uStays || null, stays);
      };
      const leaf = use(shadow ? gpu.shade : gpu.leaf);

      // The leaves, before the wood that they hide.
      gl.activeTexture(gl.TEXTURE0 + UNIT);
      gl.bindTexture(gl.TEXTURE_2D, gpu.atlas);
      gl.uniform1f(leaf.uHard || null, engine.smooth ? 0 : 1);
      gl.disable(gl.CULL_FACE);

      if (pass === 'color') {
        gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);
      }

      seen.forEach(one => {
        // Its size on the screen says how large a share of its sprays is drawn (the last tenth shrinks to nothing, so
        // that none comes or goes all at once).
        const { model, bushy } = one;
        const count = model.sprays.length / FLOATS;
        const share = shadow ? thin : Math.min(1.1, Math.max(0.33, tallness(one) / 400)) * (reflection ? 0.4 : 1);

        stand(leaf, one);
        gl.uniform3fv(leaf.uLeaf || null, bushy ? colors.shrub : colors.leaf);
        gl.uniform3fv(leaf.uYoung || null, bushy ? colors.shoot : colors.young);
        gl.uniform2f(leaf.uWide, 1 / Math.sqrt(Math.min(1, 0.93 * share)), 1 / (count * share));
        drawMesh(gl, model.leaves, Math.ceil(count * Math.min(1, share)));
      });
      gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
      gl.enable(gl.CULL_FACE);

      // The wood, where it is nearer than they are.
      const bark = use(shadow ? gpu.bark.shadow : gpu.bark.color);

      gl.depthFunc(gl.LESS);
      seen.forEach(one => {
        const { model, stays } = one;
        const count = woodOf(one, pass);

        one.cast = shadow ? count : one.cast;
        stand(bark, one);

        if (stays < 1 && pass === 'color') {
          gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);
        }

        drawMesh(gl, model.limbs, 0, count);
        gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
      });
      gl.depthFunc(shadow ? gl.LESS : gl.LEQUAL);
    },
  };
}
