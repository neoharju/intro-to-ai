// The river crossing of Week 1 in 3D: a diorama of two grassy banks with a river running between them, a rowing boat,
// and the four of the puzzle as small characters (characters.js): the farmer in his straw hat, a grey wolf, a goat in
// a violet collar with a bell, and a cabbage. They are alive while they wait (the wolf wags its tail, the goat chews,
// the farmer sways), and when the state changes by a crossing the farmer and his cargo hop into the boat, which rocks
// as they land, he rows across and they hop out, landing with a little squash. A move that the rules forbid makes the
// one that would eat lunge at the one that would be eaten, both flashing red; reaching the goal makes the four jump
// for joy.
//
// The river is a simulation on the GPU: the height of its surface is a wave equation integrated on a grid of 64 x 96
// half floats, two textures in turn (one step a 60th of a second), carried downstream by the current. The boat
// pushes a wake into it as it rows, the oars dip, the pieces splash as they hop in and out, now and then a fish leaps
// out of the water and dives back in, and the waves reflect from the banks; where the water is disturbed it leaves
// foam, which drifts downstream and fades. The water's surface is displaced by that height and lit with its slope,
// over waves of finer detail, and the water lilies ride it, tilting with the waves that pass under them. The banks
// are covered in thousands of blades of grass and reeds, instanced, swaying in the wind, with stones along the
// water's edge, cattails, bushes and flowers; the front of the diorama is cut away to show the water's depth and the
// sand of its bed. At night (the dark theme) fireflies blink over it, and by day pollen drifts in the light.
//
// The puzzle itself stays on the page (river-core.js, the code of the 2D figure); the scene is told each new state.
// A tap on a piece on the farmer's bank, or on the boat, asks the page to make that move.
//
// Messages from the figure: state { state, quick }, refuse { cargo }, palette { palette }.
// To the figure: take { cargo } (a tap; cargo null for the farmer alone).
import { GOAL, ITEMS, moves, side } from '../../river-core';
import { BOAT, CABBAGE, FARMER, FISH, GOAT, WOLF, lilyMesh, riverside } from '../characters';
import { createFigure } from '../figures';
import { grid, quad, roundedBox } from '../geometry';
import { createBuffer, createFramebuffer, createMesh, createProgram, createTexture, drawMesh, finishProgram } from '../gpu';
import { linearRgb, srgbRgb } from '../math';
import { FULLSCREEN, HEADER } from '../shaders';

const HALF_W = 0.95;
const HALF_L = 1.45;
const LEVEL = -0.1;
const BANK_TOP_Y = 0;
const BOTTOM = -0.42;
const BANK_HX = 0.88;
const BANK_X = HALF_W + BANK_HX;
const DOCK_X = 0.42;
const BOAT_Z = 0.78;
// The size of the characters and of the boat (their meshes are modelled at the size of board-game figures).
const SIZE = { f: 1.4, w: 1.4, g: 1.4, c: 1.5 };
const BOAT_SIZE = 1.25;
// The boat floats light, its floor inside above the water even where a wave lifts it (the water's surface would
// show through it otherwise), and the pieces stand on its floor: the farmer at the stern, the cargo at the bow.
const FLOAT = 0.075;
const DECK = -0.04 * BOAT_SIZE;
const SEAT_F = -0.19;
const SEAT_CARGO = 0.19;
// The places of the four on a bank, as |x| and z (mirrored on the right bank).
const SLOT = { f: [2.27, -0.48], w: [1.42, -0.52], g: [2.25, 0.47], c: [1.42, 0.42] };
// A crossing: stepping in, rowing and stepping out, as shares of its duration.
const STEP_IN = 0.22;
const STEP_OUT = 0.78;
const CROSS = 1.1;
const CROSS_QUICK = 0.56;
const FLASH = 1.0;
const HOP = 1.4;
const SQUASH = 0.22;
// Heights of the characters' tops, for their letters.
const TOP = { f: 0.6 * SIZE.f, w: 0.52 * SIZE.w, g: 0.56 * SIZE.g, c: 0.3 * SIZE.c };
const NAMES = { f: 'farmer', w: 'wolf', g: 'goat', c: 'cabbage' };
// The wave simulation: its grid, its steps, and how strongly its height shows.
const SIM_W = 64;
const SIM_H = 96;
const SIM_STEP = 1 / 60;
const SOURCES = 6;
const WAVE_HEIGHT = 0.35;
const BLADES = 2300;
const REEDS = 240;
const FLIES = 28;
// A fish's leap, in seconds.
const LEAP = 0.8;
// The water lilies: x, z, radius, turn, and whether a flower sits on the pad; upstream, clear of the boat and its
// oars.
const LILIES = [
  [-0.55, -1.05, 0.14, 0.4, 0], [-0.27, -0.83, 0.11, 2.1, 1], [-0.68, -0.7, 0.09, 4.0, 0], [0.47, -0.45, 0.13, 1.2, 0],
  [0.64, -0.2, 0.095, 5.1, 1], [0.27, -0.13, 0.08, 3.3, 0], [0.12, -1.2, 0.1, 0.9, 1],
];

// A random number generator from a seed (the same scenery on every visit).
function seeded(seed) {
  let s = seed;

  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// How far (x, z) is from the segment from (ax, az) to (bx, bz).
function fromSegment(x, z, ax, az, bx, bz) {
  const dx = bx - ax;
  const dz = bz - az;
  const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));

  return Math.hypot(x - ax - t * dx, z - az - t * dz);
}

// Whether (x, z) on a bank leaves room for the characters: away from where they stand, from the ways they hop to the
// boat and back, and from where the boat lands.
function roomy(x, z, room) {
  const s = Math.sign(x) || 1;

  return ITEMS.every(item => Math.hypot(x - s * SLOT[item][0], z - SLOT[item][1]) > room
    && fromSegment(x, z, s * SLOT[item][0], SLOT[item][1], s * 0.5, BOAT_Z) > room * 0.75)
    && !(Math.abs(x) < HALF_W + 0.2 && z > -0.02 && z < 1.16);
}

// The scenery's places: stones along the water's edge and in the grass, two in the river, cattails in clumps by the
// water, a bush or two at the back of each bank, and flowers in the grass.
const SCENERY = (function layout() {
  const random = seeded(7);
  const stones = [[-0.25, LEVEL - 0.01, -1.25, 0.085, 0.055, 0.065, 1.0, 1], [0.74, LEVEL - 0.005, -0.66, 0.065, 0.045, 0.055, 2.0, 1]];
  const cattails = [];
  const bushes = [];
  const flowers = [];

  for (const s of [-1, 1]) {
    bushes.push([s * 2.42, -1.12, 0.3], [s * 1.62, -1.27, 0.2]);

    // Stones at the water's edge in little groups: a large one half in the water, smaller ones round it, one or
    // two up on the bank's rim.
    for (let k = 0, tries = 0; k < 4 && tries < 400; tries++) {
      const z = -1.32 + random() * 2.64;

      if (roomy(s * HALF_W, z, 0.24)) {
        const big = 0.045 + random() * 0.03;

        stones.push([s * (HALF_W - 0.01), LEVEL + 0.01, z, big * 1.3, big * 0.9, big, random() * 6.3, 1]);

        for (let j = 0; j < 2; j++) {
          const r = 0.018 + random() * 0.022;
          const up = random() < 0.35;

          stones.push([s * (up ? HALF_W + 0.04 + random() * 0.05 : HALF_W - 0.05 - random() * 0.06), up ? -0.004 : LEVEL + 0.004,
            z + (random() - 0.5) * 0.22, r * 1.3, r * 0.75, r, random() * 6.3, up ? 0 : 1]);
        }

        k += 1;
      }
    }

    for (let k = 0, tries = 0; k < 4 && tries < 400; tries++) {
      const x = s * (HALF_W + 0.3 + random() * (2 * BANK_HX - 0.45));
      const z = -1.3 + random() * 2.5;
      const r = 0.03 + random() * 0.03;

      if (roomy(x, z, 0.32) && !(Math.abs(x - s * (BANK_X + 0.05)) < 0.55 && z > HALF_L - 0.45)) {
        stones.push([x, -0.008, z, r * 1.3, r * 0.6, r, random() * 6.3, 0]);
        k += 1;
      }
    }

    // Cattails in three clumps at the water's edge, leaning over it.
    [-1.18, -0.42, 1.3].forEach(centre => {
      for (let k = 0; k < 3; k++) {
        cattails.push([s * (HALF_W + 0.05 + random() * 0.08), centre + (random() - 0.5) * 0.2, 0.24 + random() * 0.12,
          0.02 + random() * 0.04, (s < 0 ? 1 : -1) * Math.PI / 2 + (random() - 0.5) * 0.8]);
      }
    });

    for (let k = 0, tries = 0; k < 16 && tries < 600; tries++) {
      const x = s * (HALF_W + 0.18 + random() * (2 * BANK_HX - 0.28));
      const z = -1.32 + random() * 2.64;
      const nearBush = bushes.some(([bx, bz, size]) => Math.hypot(x - bx, z - bz) < size * 1.6);

      if (roomy(x, z, 0.28) && !nearBush && !(Math.abs(x - s * (BANK_X + 0.05)) < 0.55 && z > HALF_L - 0.45)) {
        flowers.push([x, z, 0.09 + random() * 0.045, random() < 0.4 ? 1 : 0]);
        k += 1;
      }
    }
  }

  return { stones, cattails, bushes, flowers };
}());

export function camera(width) {
  const narrow = width < 520;

  return {
    target: [0, -0.04, 0.12],
    points: [
      [-BANK_X - BANK_HX, BOTTOM, -HALF_L], [BANK_X + BANK_HX, BOTTOM, -HALF_L],
      [-BANK_X - BANK_HX, BOTTOM, HALF_L], [BANK_X + BANK_HX, BOTTOM, HALF_L],
      [-SLOT.f[0], TOP.f + 0.32, SLOT.f[1]], [SLOT.f[0], TOP.f + 0.32, SLOT.f[1]],
    ],
    margin: narrow ? 0.98 : 0.95,
    azimuth: 0,
    elevation: narrow ? 0.8 : 0.58,
    minElevation: 0.18,
    sway: 0.14,
    period: 30,
  };
}

// --- Shaders ---------------------------------------------------------------------------------------------------------

const BANK_VERTEX = `
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
uniform vec3 uOffset;
out vec3 vWorld;
out vec3 vNormal;

void main() {
  vec3 world = aPosition + uOffset;

  vWorld = world;
  vNormal = aNormal;
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(world, 1.0);
#else
  gl_Position = uViewProj * vec4(world, 1.0);
#endif
}
`;

const NOISE = `
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);

  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
`;

// The banks: earth on the sides in layers, and a darker soil under the grass on top; the grass itself is the blades.
const BANK_FRAGMENT = `
in vec3 vWorld;
in vec3 vNormal;
uniform vec3 uGrass;
uniform vec3 uSoil;
uniform vec4 uPatches[8];
${NOISE}
void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);
  float top = smoothstep(0.5, 0.85, n.y);
  float tuft = noise(vWorld.xz * 9.0) * 0.6 + noise(vWorld.xz * 31.0) * 0.4;
  float layers = noise(vec2(vWorld.x * 3.0 + vWorld.z * 3.0, vWorld.y * 22.0));
  // Bare earth where the characters stand, worn into the turf.
  float bare = 0.0;

  for (int i = 0; i < 8; i++) {
    bare = max(bare, 1.0 - smoothstep(uPatches[i].z * 0.55, uPatches[i].z, length(vWorld.xz - uPatches[i].xy)));
  }

  vec3 worn = mix(uGrass, uSoil, 0.5) * (0.85 + 0.3 * tuft);
  vec3 turf = mix(uGrass * (0.55 + 0.3 * tuft), worn, bare * 0.4);
  Material m;

  m.albedo = mix(uSoil * (0.8 + 0.35 * layers), turf, top);
  m.roughness = mix(0.95, 0.88, top);
  m.metalness = 0.0;
  m.emissive = vec3(0.0);
  m.ao = mix(0.85, 1.0, top);
  writeColor(shade(m, vWorld, n, v, shadowAt(vWorld, n)), 1.0);
}
`;

// A blade of grass: a tapered strip, bent by its own lean and by gusts of wind that travel downstream.
const GRASS_VERTEX = `
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aBlade;
layout(location = 4) in vec4 aVary;
uniform float uTime;
uniform float uTop;
uniform float uWind;
out vec3 vWorld;
out vec3 vNormal;
out float vHeight;
flat out float vShade;

void main() {
  float h = aPosition.y;
  float c = cos(aBlade.w);
  float s = sin(aBlade.w);
  float gust = sin(uTime * 1.4 - aBlade.y * 2.1 + aBlade.x * 0.5) * 0.6 + sin(uTime * 3.1 + aVary.x * 6.2831853) * 0.25;
  float bend = h * h * aBlade.z;
  vec3 tangent = vec3(c, 0.0, -s);
  vec3 lean = vec3(sin(aVary.z), 0.0, cos(aVary.z)) * 0.35 + vec3(0.0, 0.0, gust * uWind);
  vec3 world = vec3(aBlade.x, uTop, aBlade.y) + tangent * (aPosition.x * aVary.w * (1.0 - 0.88 * h))
    + vec3(0.0, h * aBlade.z, 0.0) + lean * bend;

  world.y -= dot(lean, lean) * bend * 0.3;
  vWorld = world;
  vNormal = normalize(vec3(s, 0.9, c));
  vHeight = h;
  vShade = aVary.y;
  gl_Position = uViewProj * vec4(world, 1.0);
}
`;

const GRASS_FRAGMENT = `
in vec3 vWorld;
in vec3 vNormal;
in float vHeight;
flat in float vShade;
uniform vec3 uBase;
uniform vec3 uTip;

void main() {
  vec3 n = normalize(vNormal);

  if (!gl_FrontFacing) {
    n = vec3(-n.x, n.y, -n.z);
  }

  vec3 v = normalize(uCamera.xyz - vWorld);
  Material m;

  m.albedo = mix(uBase, uTip, vHeight) * (0.82 + 0.36 * vShade);
  m.roughness = 0.62;
  m.metalness = 0.0;
  m.emissive = vec3(0.0);
  m.ao = mix(0.55, 1.0, vHeight);

  float shadow = shadowAt(vWorld, n);
  vec3 color = shade(m, vWorld, n, v, shadow);
  // Light through the blade towards its tip.
  color += m.albedo * max(dot(-v, uLightDir.xyz), 0.0) * vHeight * 0.35 * uLightColor.rgb * uLightDir.w * shadow;
  writeColor(color, 1.0);
}
`;

// One step of the waves: the wave equation on the grid (the height now and a step before in r and g), carried
// downstream, damped, absorbed at the ends of the river (the banks at the sides reflect), with the sources of the
// step added: the boat's wake, the oars, splashes and the fish. Foam (in b) is left where the water is disturbed; it
// drifts downstream with the current, spreads a little and fades.
const STEP_FRAGMENT = `${HEADER}
uniform sampler2D uState;
uniform vec2 uTexel;
uniform float uFlow;
uniform vec4 uSource[${SOURCES}];
in vec2 vUv;
out vec4 outColor;

void main() {
  vec2 uv = vUv - vec2(0.0, uFlow);
  vec4 now = texture(uState, uv);
  vec4 l = texture(uState, uv - vec2(uTexel.x, 0.0));
  vec4 r = texture(uState, uv + vec2(uTexel.x, 0.0));
  vec4 d = texture(uState, uv - vec2(0.0, uTexel.y));
  vec4 u = texture(uState, uv + vec2(0.0, uTexel.y));
  float next = (2.0 * now.r - now.g + 0.42 * (l.r + r.r + d.r + u.r - 4.0 * now.r)) * 0.988;
  float foam = mix(now.b, (l.b + r.b + d.b + u.b) * 0.25, 0.12) * 0.992;

  next *= smoothstep(0.0, 0.08, vUv.y) * smoothstep(1.0, 0.92, vUv.y);

  for (int i = 0; i < ${SOURCES}; i++) {
    vec4 s = uSource[i];

    if (s.w != 0.0) {
      vec2 delta = (vUv - s.xy) / uTexel;
      float spot = exp(-dot(delta, delta) / (s.z * s.z));

      next += s.w * spot;
      foam += abs(s.w) * 55.0 * spot;
    }
  }

  outColor = vec4(next, now.r, min(foam, 1.0), 1.0);
}
`;

const WATER_VERTEX = `
layout(location = 0) in vec3 aPosition;
uniform vec4 uRiver;
uniform sampler2D uWaves;
uniform float uHasWaves;
out vec3 vWorld;
out vec2 vUv;

void main() {
  vec2 uv = vec2(aPosition.x * uRiver.x / ${HALF_W.toFixed(2)}, aPosition.z) * 0.5 + 0.5;
  vec3 world = vec3(aPosition.x * uRiver.x, uRiver.z, aPosition.z * uRiver.y);

  world.y += texture(uWaves, uv).r * ${WAVE_HEIGHT.toFixed(2)} * uHasWaves;
  vWorld = world;
  vUv = uv;
  gl_Position = uViewProj * vec4(world, 1.0);
}
`;

// The water: the slope of the simulated waves and of finer waves running downstream gives the normal, in which the
// shared material reflects the studio; shallows and foam along the banks, and foam where the waves are steep.
const WATER_FRAGMENT = `
in vec3 vWorld;
in vec2 vUv;
uniform vec4 uRiver;
uniform sampler2D uWaves;
uniform float uHasWaves;
uniform vec2 uTexel;
uniform vec3 uDeep;
uniform vec3 uShallow;
uniform vec3 uFoam;
uniform float uBank;
${NOISE}
void wave(vec2 p, vec2 d, float k, float speed, float amplitude, float t, inout vec2 g) {
  g += amplitude * k * d * cos(k * dot(d, p) - speed * t);
}

void main() {
  vec2 p = vWorld.xz;
  float t = uRiver.w;
  vec2 g = vec2(0.0);

  wave(p, normalize(vec2(0.15, 1.0)), 9.0, 2.1, 0.003, t, g);
  wave(p, normalize(vec2(-0.35, 1.0)), 14.0, 2.9, 0.002, t, g);
  wave(p, normalize(vec2(0.6, 1.0)), 23.0, 3.7, 0.0012, t, g);
  wave(p, normalize(vec2(-0.8, 0.6)), 37.0, 4.9, 0.0007, t, g);

  float steep = 0.0;
  float trail = 0.0;

  if (uHasWaves > 0.0) {
    trail = texture(uWaves, vUv).b;
    float l = texture(uWaves, vUv - vec2(uTexel.x, 0.0)).r;
    float r = texture(uWaves, vUv + vec2(uTexel.x, 0.0)).r;
    float d = texture(uWaves, vUv - vec2(0.0, uTexel.y)).r;
    float u = texture(uWaves, vUv + vec2(0.0, uTexel.y)).r;
    vec2 slope = vec2(r - l, u - d) * ${WAVE_HEIGHT.toFixed(2)} / (2.0 * vec2(${((2 * HALF_W) / 64).toFixed(4)}, ${((2 * HALF_L) / 96).toFixed(4)}));

    g += slope;
    steep = length(slope);
  }

  vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
  vec3 v = normalize(uCamera.xyz - vWorld);
  float edge = 1.0 - smoothstep(0.0, 0.34, uBank - abs(p.x));
  Material m;

  m.albedo = mix(uDeep, uShallow, edge * 0.85);
  m.roughness = 0.06;
  m.metalness = 0.0;
  m.emissive = vec3(0.0);
  m.ao = 1.0;

  vec3 color = shade(m, vWorld, n, v, shadowAt(vWorld, n));
  float churn = noise(vec2(p.x * 16.0, p.y * 9.0 - t * 0.9)) * 0.6 + noise(vec2(p.x * 37.0, p.y * 23.0 - t * 1.7)) * 0.4;
  float foam = max(smoothstep(0.84, 1.0, edge + (churn - 0.5) * 0.4), smoothstep(0.35, 0.8, steep) * 0.7);

  // The trail of foam that the boat, the oars, the landings and the fish leave, broken into bubbles that thin out as
  // it fades.
  float bubbles = noise(p * vec2(58.0, 42.0) + vec2(0.0, -t * 0.4)) * 0.6 + noise(p * 131.0) * 0.4;

  foam = max(foam, smoothstep(0.3, 0.75, trail * 1.3 + (bubbles - 0.5) * 0.9) * 0.78 * smoothstep(0.02, 0.12, trail));

  writeColor(mix(color, uFoam, foam * 0.6), 1.0);
}
`;

// A water lily, instanced: its pad (and, on some, its flower) floats at the height of the simulated waves under its
// centre and tilts with their slope, and turns a little on its stem.
const LILY_VERTEX = `
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aTag;
layout(location = 3) in vec4 aPad;
layout(location = 4) in float aFlower;
uniform sampler2D uWaves;
uniform float uHasWaves;
uniform vec2 uTexel;
uniform float uTime;
out vec3 vWorld;
out vec3 vNormal;
out vec2 vLocal;
flat out int vPart;

void main() {
  vec3 p = aPosition * aPad.z * (aTag.x > 0.5 ? aFlower : 1.0);
  float yaw = aPad.w + 0.12 * sin(uTime * 0.45 + aPad.x * 7.0);
  float c = cos(yaw);
  float s = sin(yaw);
  vec2 uv = vec2(aPad.x / ${HALF_W.toFixed(2)}, aPad.y / ${HALF_L.toFixed(2)}) * 0.5 + 0.5;
  float h = texture(uWaves, uv).r * uHasWaves;
  vec2 slope = vec2(texture(uWaves, uv + vec2(uTexel.x, 0.0)).r - texture(uWaves, uv - vec2(uTexel.x, 0.0)).r,
    texture(uWaves, uv + vec2(0.0, uTexel.y)).r - texture(uWaves, uv - vec2(0.0, uTexel.y)).r)
    * ${WAVE_HEIGHT.toFixed(2)} / (2.0 * vec2(${((2 * HALF_W) / 64).toFixed(4)}, ${((2 * HALF_L) / 96).toFixed(4)})) * uHasWaves;
  vec3 n = vec3(c * aNormal.x + s * aNormal.z, aNormal.y, -s * aNormal.x + c * aNormal.z);

  p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  p.y += dot(slope, p.xz);
  n = normalize(n - vec3(slope.x, 0.0, slope.y) * n.y);

  vec3 world = vec3(aPad.x, ${LEVEL.toFixed(2)} + h * ${WAVE_HEIGHT.toFixed(2)} + 0.007, aPad.y) + p;

  vWorld = world;
  vNormal = n;
  vLocal = aPosition.xz;
  vPart = int(aTag.x + 0.5);
  gl_Position = uViewProj * vec4(world, 1.0);
}
`;

const LILY_FRAGMENT = `
in vec3 vWorld;
in vec3 vNormal;
in vec2 vLocal;
flat in int vPart;
uniform vec3 uPad;
uniform vec3 uPetal;
uniform vec3 uHeart;

void main() {
  vec3 n = normalize(vNormal);

  if (!gl_FrontFacing) {
    n = -n;
  }

  vec3 v = normalize(uCamera.xyz - vWorld);
  float translucency = 0.0;
  Material m;

  m.metalness = 0.0;
  m.emissive = vec3(0.0);
  m.ao = 1.0;

  if (vPart == 0) {
    // The pad: veins running out from its middle, a waxy shine, and a rim that turns red.
    float r = length(vLocal);
    float veins = pow(abs(cos(atan(vLocal.x, vLocal.y) * 9.0)), 24.0) * smoothstep(0.08, 0.3, r) * (1.0 - smoothstep(0.78, 0.92, r));
    float rim = smoothstep(0.86, 0.99, r);

    m.albedo = mix(uPad * (0.82 + 0.3 * r) * (1.0 - 0.22 * veins), uPad * vec3(1.5, 0.7, 0.55), rim * 0.55);
    m.roughness = 0.3;
  } else if (vPart == 1) {
    m.albedo = uPetal;
    m.roughness = 0.5;
    translucency = 0.7;
  } else {
    m.albedo = uHeart;
    m.roughness = 0.55;
    m.emissive = uHeart * 0.12;
  }

  float shadow = shadowAt(vWorld, n);
  vec3 color = shade(m, vWorld, n, v, shadow);

  color += m.albedo * translucency * max(dot(-n, uLightDir.xyz), 0.0) * uLightColor.rgb * uLightDir.w * 0.35;
  writeColor(color, 1.0);
}
`;

// The front of the diorama, cut away: the depth of the water, lit from its surface with moving caustics, over a bed
// of sand and pebbles.
const SIDE_VERTEX = `
layout(location = 0) in vec3 aPosition;
out vec3 vWorld;

void main() {
  vec3 world = vec3(aPosition.x * ${(HALF_W + 0.07).toFixed(2)}, mix(${BOTTOM.toFixed(2)}, ${LEVEL.toFixed(2)}, aPosition.z * 0.5 + 0.5),
    ${(HALF_L - 0.003).toFixed(3)});

  vWorld = world;
  gl_Position = uViewProj * vec4(world, 1.0);
}
`;

const SIDE_FRAGMENT = `
in vec3 vWorld;
uniform vec3 uDeep;
uniform vec3 uShallow;
uniform vec3 uSand;
uniform float uTime;
${NOISE}
void main() {
  float depth = clamp((${LEVEL.toFixed(2)} - vWorld.y) / ${(LEVEL - BOTTOM).toFixed(2)}, 0.0, 1.0);
  vec3 water = mix(uShallow * 1.15, uDeep * 0.45, sqrt(depth));
  float caustic = noise(vec2(vWorld.x * 11.0 + uTime * 0.25, vWorld.y * 30.0 + uTime * 0.6))
    * noise(vec2(vWorld.x * 23.0 - uTime * 0.4, vWorld.y * 12.0 - uTime * 0.3));

  water += uShallow * caustic * (1.0 - depth) * 0.9;

  float bedTop = ${(BOTTOM + 0.07).toFixed(2)} + 0.025 * noise(vec2(vWorld.x * 7.0, 1.0));
  float bed = smoothstep(bedTop + 0.006, bedTop - 0.006, vWorld.y);
  float pebbles = smoothstep(0.55, 0.75, noise(vWorld.xy * 60.0));
  vec3 sand = uSand * (0.75 + 0.35 * noise(vWorld.xy * 90.0)) * (1.0 - 0.35 * pebbles);
  vec3 color = mix(water, sand, bed);

  // The surface, seen from below: a bright line.
  color += uShallow * (1.0 - smoothstep(0.0, 0.012, ${LEVEL.toFixed(2)} - vWorld.y)) * 1.2;

  Material m;

  m.albedo = color;
  m.roughness = 0.22;
  m.metalness = 0.0;
  m.emissive = color * 0.3;
  m.ao = 1.0;
  writeColor(shade(m, vWorld, vec3(0.0, 0.0, 1.0), normalize(uCamera.xyz - vWorld), 1.0), 1.0);
}
`;

// Fireflies (or by day, pollen): points that wander about their homes, facing the camera, and blink.
const FLY_VERTEX = `
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aFly;
uniform float uTime;
uniform float uSize;
uniform float uBlink;
out vec2 vCorner;
out float vGlow;

void main() {
  float t = uTime * 0.3 + aFly.w * 6.2831853;
  vec3 centre = vec3(aFly.x + 0.22 * sin(t * 1.3) + 0.08 * sin(t * 3.1 + 1.0), aFly.z + 0.05 * sin(t * 2.3),
    aFly.y + 0.22 * cos(t * 1.1) + 0.08 * cos(t * 2.7));
  vec3 right = vec3(uView[0][0], uView[1][0], uView[2][0]);
  vec3 up = vec3(uView[0][1], uView[1][1], uView[2][1]);

  vGlow = mix(0.8, 0.15 + 0.85 * pow(max(0.0, sin(uTime * (1.1 + aFly.w * 0.8) + aFly.w * 40.0)), 4.0), uBlink);
  vCorner = aPosition.xz;
  gl_Position = uViewProj * vec4(centre + (right * aPosition.x + up * aPosition.z) * uSize, 1.0);
}
`;

// Premultiplied: a glow that adds light (alpha 0) or a mote that covers what is behind it (alpha 1).
const FLY_FRAGMENT = `
in vec2 vCorner;
in float vGlow;
uniform vec4 uColor;

void main() {
  float a = exp(-dot(vCorner, vCorner) * 5.0) * vGlow;

  if (a < 0.01) {
    discard;
  }

  writeColor(uColor.rgb * a, a * uColor.a);
}
`;

// --- The scene -------------------------------------------------------------------------------------------------------

const easeInOut = t => t * t * (3 - 2 * t);

// A blade of grass: a strip in 3 segments, x across (-1 to 1) and y along (0 to 1).
function bladeMesh() {
  const positions = [-1, 0, 0, 1, 0, 0, -0.8, 0.34, 0, 0.8, 0.34, 0, -0.52, 0.68, 0, 0.52, 0.68, 0, 0, 1, 0];
  const normals = positions.map((v, i) => (i % 3 === 2 ? 1 : 0));
  const indices = [0, 1, 2, 2, 1, 3, 2, 3, 4, 4, 3, 5, 4, 5, 6];

  return { positions: new Float32Array(positions), normals: new Float32Array(normals), indices: new Uint16Array(indices), extra: null };
}

export default function createRiverScene(engine, init) {
  const { gl } = engine;
  const figures = {
    f: createFigure(engine, FARMER.mesh()),
    w: createFigure(engine, WOLF.mesh()),
    g: createFigure(engine, GOAT.mesh()),
    c: createFigure(engine, CABBAGE.mesh(), { twoSided: true }),
  };
  const boat = createFigure(engine, BOAT.mesh());
  const fish = createFigure(engine, FISH.mesh());
  const scenery = createFigure(engine, riverside(SCENERY), { twoSided: true });
  const bankGeometry = roundedBox(BANK_HX, (BANK_TOP_Y - BOTTOM) / 2, HALF_L, 0.11, 5);
  const waterGeometry = grid(64);
  const tags = engine.text.batch(32);
  const ground = engine.text.batch(24);
  // The tags over the characters are flat on the screen, a size in pixels that reads on a phone as on a desk.
  const tagDraw = { world: false, screenWidth: 1, screenHeight: 1, halo: new Float32Array(4), haloWidth: 0.2 };
  const tagColor = Object.fromEntries([...ITEMS, 'ink'].map(key => [key, new Float32Array(3)]));
  const groundDraw = { world: true, right: new Float32Array([1, 0, 0]), up: new Float32Array([0, 0, -1]), halo: new Float32Array(4), haloWidth: 0 };
  const river = new Float32Array([HALF_W + 0.07, HALF_L, LEVEL, 0]);
  const sources = new Float32Array(SOURCES * 4);
  const patches = new Float32Array(8 * 4);
  const blades = new Float32Array(BLADES * 2 * 8);
  const reeds = new Float32Array(REEDS * 2 * 8);
  const lilies = new Float32Array(LILIES.flat());
  const flies = new Float32Array(FLIES * 4);
  const random = seeded(23);
  // The fish's leap: when it started, from where and which way.
  const leap = { start: -10, x: 0, z: 0, heading: 0, splashed: true };
  const at = Object.fromEntries(ITEMS.map(item => [item, new Float32Array(3)]));
  const yaw = { f: 0, w: 0, g: 0, c: 0 };
  const landed = { f: -10, w: -10, g: -10, c: -10 };
  const canTake = { f: false, w: false, g: false, c: false, boat: false };
  const c = {
    grass: new Float32Array(3), soil: new Float32Array(3), deep: new Float32Array(3), shallow: new Float32Array(3),
    foam: new Float32Array(3), base: new Float32Array(3), tip: new Float32Array(3), red: new Float32Array(3),
    reedBase: new Float32Array(3), reedTip: new Float32Array(3), sand: new Float32Array(3), pad: new Float32Array(3),
    petal: new Float32Array(3), heart: new Float32Array(3),
  };
  let palette = (init && init.palette) || {};
  let state = (init && init.state) || 0;
  let crossing = null;
  let flash = null;
  let hops = null;
  let hovered = null;
  let boatX = side(state, 'f') ? DOCK_X : -DOCK_X;
  let rowing = 0;
  let oars = 0;
  let rocked = -10;
  let time = 0;
  let owed = 0;
  let nextFish = 2;
  let pending = 0;
  let gpu = null;
  let sim = null;
  let changed = true;

  engine.floor.height = BOTTOM;
  engine.floor.footprint = [0, 0, BANK_X + BANK_HX, HALF_L];
  engine.floor.contact = 0.35;
  engine.floor.reach = 0.3;
  engine.floor.pool = 5;
  engine.floor.shadowReach = 0.8;
  engine.bounds.center = [0, -0.1, 0];
  engine.bounds.radius = 3.6;

  // The grass: blades on both banks' tops, kept clear of where the characters stand and of the banks' names, their
  // place, height, turn, phase, shade, lean and width drawn from a fixed seed.
  (function sow() {
    let seed = 11;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    let k = 0;

    for (let bank = -1; bank <= 1; bank += 2) {
      let placed = 0;

      while (placed < BLADES) {
        const x = bank * (HALF_W + 0.14 + random() * (2 * BANK_HX - 0.24));
        const z = -HALF_L + 0.08 + random() * (2 * HALF_L - 0.16);
        const clear = ITEMS.every(item => Math.hypot(x - bank * SLOT[item][0], z - SLOT[item][1]) > 0.22)
          && !(Math.abs(x - bank * (BANK_X + 0.05)) < 0.5 && z > HALF_L - 0.42);

        if (clear) {
          const o = k * 8;

          blades[o] = x;
          blades[o + 1] = z;
          blades[o + 2] = 0.045 + random() * 0.07;
          blades[o + 3] = random() * Math.PI;
          blades[o + 4] = random();
          blades[o + 5] = random();
          blades[o + 6] = random() * 2 * Math.PI;
          blades[o + 7] = 0.006 + random() * 0.006;
          k += 1;
          placed += 1;
        }
      }
    }

    // The reeds: tall and thin, thick at the water's edge and thinning away from it, leaning over the water; not
    // where the boat lands and the characters hop.
    k = 0;

    for (let bank = -1; bank <= 1; bank += 2) {
      let placed = 0;

      while (placed < REEDS) {
        const x = bank * (HALF_W + 0.03 + random() ** 2 * 0.2);
        const z = -1.38 + random() * 2.76;

        if (z < -0.02 || z > 1.16) {
          const o = k * 8;

          reeds[o] = x;
          reeds[o + 1] = z;
          reeds[o + 2] = 0.13 + random() * 0.17;
          reeds[o + 3] = random() * Math.PI;
          reeds[o + 4] = random();
          reeds[o + 5] = random();
          reeds[o + 6] = (bank < 0 ? 1 : -1) * Math.PI / 2 + (random() - 0.5) * 1.2;
          reeds[o + 7] = 0.0035 + random() * 0.003;
          k += 1;
          placed += 1;
        }
      }
    }

    // The fireflies' homes: over both banks and the river, a little above the grass.
    for (let i = 0; i < FLIES; i++) {
      flies[i * 4] = (random() - 0.5) * 2 * (BANK_X + BANK_HX - 0.3);
      flies[i * 4 + 1] = (random() - 0.5) * 2 * (HALF_L - 0.25);
      flies[i * 4 + 2] = 0.14 + random() * 0.42;
      flies[i * 4 + 3] = random();
    }
  }());

  // Bare patches under the eight places where the characters stand.
  ITEMS.forEach((item, k) => {
    [-1, 1].forEach((bank, b) => {
      const o = (k * 2 + b) * 4;

      patches[o] = bank * SLOT[item][0];
      patches[o + 1] = SLOT[item][1];
      patches[o + 2] = item === 'c' ? 0.2 : 0.24;
    });
  });

  const colour = (key, fallback) => palette[key] || fallback;
  const lin = hex => linearRgb(hex, []);
  const mixed = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

  // The colours: the characters' accents (the farmer's shirt, the goat's collar, the wolf's coat, the cabbage) and the
  // boat from the page's palette, the colours of the 2D figure and of its diagram; the rest natural.
  function theme() {
    const { colors, dark } = engine;
    const bank = lin(colour('bank', dark ? '#132a1c' : '#eef7ee'));
    const green = lin(colour('c', dark ? '#4ade80' : '#15803d'));
    const blue = lin(colors.blue);
    const aqua = lin(colors.aqua);
    const white = [1, 1, 1];

    // The grass: a fresh green in the light, a deep one at night, both leaning a little to the palette's green.
    const meadow = lin('#5f9f3c');

    for (let i = 0; i < 3; i++) {
      c.grass[i] = dark ? bank[i] + (green[i] - bank[i]) * 0.3 : meadow[i] + (green[i] - meadow[i]) * 0.15;
      c.deep[i] = blue[i] * (dark ? 0.26 : 0.6);
      c.shallow[i] = (blue[i] + aqua[i]) * (dark ? 0.2 : 0.46);
      c.base[i] = c.grass[i] * (dark ? 0.5 : 0.42);
      c.tip[i] = c.grass[i] * (dark ? 1.1 : 1.15) + (dark ? 0.02 : 0.05) * (i === 2 ? 0 : 1);
    }

    linearRgb(dark ? '#3b2d22' : '#9c7a55', c.soil);
    linearRgb(dark ? '#a8c8f0' : '#ffffff', c.foam);

    if (dark) {
      c.foam[0] *= 0.55; c.foam[1] *= 0.55; c.foam[2] *= 0.55;
    }

    linearRgb(colors.red, c.red);
    srgbRgb(dark ? colors.surface : colors.surface2, tagDraw.halo);
    tagDraw.halo[3] = 0.92;
    ITEMS.forEach(item => srgbRgb(colour(item, '#888888'), tagColor[item]));
    srgbRgb(dark ? colors.text : colors.ink, tagColor.ink);
    c.ink = lin(dark ? colors.text : colors.ink);
    c.item = Object.fromEntries(ITEMS.map(item => [item, lin(colour(item, '#888888'))]));
    c.warm = lin(colors.yellow);

    const fur = mixed(lin(colour('w', dark ? '#cbd5e1' : '#475569')), lin('#8a8f98'), dark ? 0.55 : 0.35);
    const shade = dark ? 0.85 : 1;

    figures.w.material(0, { color: fur, roughness: 0.8, sheen: 0.7 });
    figures.w.material(1, { color: mixed(fur, white, 0.62), roughness: 0.8, sheen: 0.6 });
    figures.w.material(2, { color: lin('#17171b'), roughness: 0.25 });
    figures.w.material(3, { color: lin('#e3a21a'), roughness: 0.15, glow: dark ? 0.25 : 0.05 });

    const coat = lin(dark ? '#d6d0c2' : '#f3efe6').map(v => v * shade);

    figures.g.material(0, { color: coat, roughness: 0.85, sheen: 0.55 });
    figures.g.material(1, { color: mixed(coat, lin('#9a8f7a'), 0.45), roughness: 0.9, sheen: 0.4 });
    figures.g.material(2, { color: lin('#2a2420'), roughness: 0.35 });
    figures.g.material(3, { color: lin('#dcb03a'), roughness: 0.15, glow: dark ? 0.2 : 0.04 });
    figures.g.material(4, { color: lin('#b5a487'), roughness: 0.45 });
    figures.g.material(5, { color: c.item.g, roughness: 0.5, sheen: 0.2 });
    figures.g.material(6, { color: lin('#e0b24a'), roughness: 0.28, metalness: 1 });
    figures.g.material(7, { color: lin('#e3a19a'), roughness: 0.6 });

    // The cabbage in natural greens (a tenth of the palette's), matte, a little light coming through its leaves.
    figures.c.material(0, { color: mixed(lin('#c9df98'), c.item.c, 0.1), roughness: 0.7, translucency: 0.15 });
    figures.c.material(1, { color: mixed(lin('#78a95c'), c.item.c, 0.1), roughness: 0.8, translucency: 0.3 });
    figures.c.material(2, { color: mixed(lin('#3d7434'), c.item.c, 0.1), roughness: 0.8, translucency: 0.3 });
    figures.c.material(3, { color: lin('#d6e6b4'), roughness: 0.7 });

    figures.f.material(0, { color: lin(dark ? '#d9a17c' : '#eab18a'), roughness: 0.6, sheen: 0.15 });
    figures.f.material(1, { color: c.item.f, roughness: 0.75, sheen: 0.3 });
    figures.f.material(2, { color: lin(dark ? '#4c6ca8' : '#3b5a8e'), roughness: 0.8, sheen: 0.25 });
    figures.f.material(3, { color: lin('#4a3424'), roughness: 0.55 });
    figures.f.material(4, { color: lin('#e8c878'), roughness: 0.8, sheen: 0.3 });
    figures.f.material(5, { color: lin('#8e2f1e'), roughness: 0.6 });
    figures.f.material(6, { color: lin('#2b221d'), roughness: 0.5 });
    figures.f.material(7, { color: lin('#5a3a22'), roughness: 0.5 });

    // The riverside: stones, darker and glossy where wet; reeds and cattails; foliage; flowers.
    const stem = mixed(Array.from(c.grass), lin('#557a2a'), 0.5);

    scenery.material(0, { color: lin(dark ? '#85878c' : '#b4b5b8'), roughness: 0.85 });
    scenery.material(1, { color: lin(dark ? '#646a73' : '#868b92'), roughness: 0.32 });
    scenery.material(2, { color: stem, roughness: 0.6, translucency: 0.4 });
    scenery.material(3, { color: lin(dark ? '#5b3a22' : '#6e4426'), roughness: 0.9, sheen: 0.4 });
    scenery.material(4, { color: mixed(Array.from(c.grass), lin('#2f5a24'), 0.55).map(v => v * 0.8), roughness: 0.75, sheen: 0.35, translucency: 0.5 });
    scenery.material(5, { color: mixed(Array.from(c.grass), lin('#6f9a35'), 0.5), roughness: 0.75, sheen: 0.35, translucency: 0.5 });
    scenery.material(6, { color: lin(dark ? '#d9d6e6' : '#ffffff'), roughness: 0.5, translucency: 0.5 });
    scenery.material(7, { color: lin('#f2c230'), roughness: 0.45, glow: dark ? 0.08 : 0 });

    for (let i = 0; i < 3; i++) {
      c.reedBase[i] = stem[i] * 0.5;
      c.reedTip[i] = stem[i] * 0.7 + lin('#c9b46a')[i] * 0.3 * (dark ? 0.6 : 1);
    }

    linearRgb(dark ? '#8a7350' : '#d8c08c', c.sand);
    linearRgb(dark ? '#f1dbe6' : '#fff0f5', c.petal);
    linearRgb('#f3c63c', c.heart);

    for (let i = 0; i < 3; i++) {
      c.pad[i] = stem[i] * 0.85;
      c.petal[i] *= dark ? 0.8 : 1;
    }

    fish.material(0, { color: lin('#4b6a5c'), roughness: 0.3, metalness: 0.3 });
    fish.material(1, { color: lin('#e3e8e6'), roughness: 0.22, metalness: 0.6 });
    fish.material(2, { color: lin('#d27a40'), roughness: 0.5, translucency: 0.5 });
    fish.material(3, { color: lin('#101012'), roughness: 0.1 });

    boat.material(0, { color: lin(colour('boat', dark ? '#f59e0b' : '#92400e')), roughness: 0.45 });
    boat.material(1, { color: lin(dark ? '#9a6a42' : '#b98552'), roughness: 0.75 });
    boat.material(2, { color: lin('#c79a64'), roughness: 0.6 });

    const rim = dark ? [0.05, 0.08, 0.16] : [0, 0, 0];

    [...Object.values(figures), boat, fish, scenery].forEach(figure => figure.rim.set(rim));
    // Thin leaves are seen edge-on so often that a rim light turns them pale: none on the cabbage.
    figures.c.rim.fill(0);
    writeGround();
    engine.fog = dark ? 0.02 : 0;
    changed = true;
  }

  // The joints' pivots and axes, which do not change.
  function rig() {
    const set = (figure, j, [px, py, pz, ax, ay, az]) => figure.joint(j, px, py, pz, ax, ay, az, 0);

    set(figures.w, 1, WOLF.joints.head);
    set(figures.w, 2, WOLF.joints.tail);
    set(figures.g, 1, GOAT.joints.head);
    set(figures.g, 2, GOAT.joints.tail);
    set(figures.c, 1, CABBAGE.joints.leaves);
    set(figures.f, 1, FARMER.joints.head);
    set(figures.f, 2, FARMER.joints.left);
    set(figures.f, 3, FARMER.joints.right);
    set(boat, 1, BOAT.joints.left);
    set(boat, 2, BOAT.joints.right);
    set(fish, 1, FISH.joints.tail);
  }

  const slotX = (item, s) => s * SLOT[item][0];
  const seat = (item, x) => x + (item === 'f' ? SEAT_F : SEAT_CARGO);

  // A hop from (x0, y0, z0) to (x1, y1, z1), `a` of the way, on an arc.
  function hop(out, x0, y0, z0, x1, y1, z1, a, lift) {
    const e = easeInOut(a);

    out[0] = x0 + (x1 - x0) * e;
    out[1] = y0 + (y1 - y0) * e + lift * Math.sin(Math.PI * a);
    out[2] = z0 + (z1 - z0) * e;
  }

  // A source for the next step of the waves: at (x, z) of the scene, `radius` texels wide, `strength` a step.
  function splash(x, z, radius, strength) {
    for (let i = 0; i < SOURCES; i++) {
      if (sources[i * 4 + 3] === 0) {
        sources[i * 4] = (x / HALF_W) * 0.5 + 0.5;
        sources[i * 4 + 1] = (z / HALF_L) * 0.5 + 0.5;
        sources[i * 4 + 2] = radius;
        sources[i * 4 + 3] = strength;
        pending = 1;

        return;
      }
    }
  }

  // The places and turns of everything at this moment.
  function place() {
    const still = engine.still;
    const bob = still ? 0 : 0.006 * Math.sin(time * 1.7) + 0.003 * Math.sin(time * 3.1 + 1);
    let u = 1;

    boatX = (side(state, 'f') ? 1 : -1) * DOCK_X;
    rowing = 0;

    if (crossing) {
      u = Math.min(1, (time - crossing.start) / crossing.duration);
      const row = Math.min(1, Math.max(0, (u - STEP_IN) / (STEP_OUT - STEP_IN)));

      boatX = crossing.from * DOCK_X + (crossing.to - crossing.from) * DOCK_X * easeInOut(row);
      rowing = row > 0 && row < 1 ? 1 : 0;
    }

    // The oars come out as he starts to row and are shipped again as he lands.
    oars = crossing ? easeInOut(Math.min(1, Math.max(0, Math.min((u - STEP_IN + 0.1) / 0.12, (STEP_OUT + 0.1 - u) / 0.12)))) : 0;

    const boatY = LEVEL + FLOAT + bob;

    for (let k = 0; k < ITEMS.length; k++) {
      const item = ITEMS[k];
      const p = at[item];
      const s = side(state, item) ? 1 : -1;
      let facing = s < 0 ? 1.0 : -1.0;

      if (crossing && crossing.movers.includes(item)) {
        const dockFrom = crossing.from * DOCK_X;
        const dockTo = crossing.to * DOCK_X;
        const deckY = boatY + DECK;

        if (u < STEP_IN) {
          hop(p, slotX(item, crossing.from), 0, SLOT[item][1], seat(item, dockFrom), deckY, BOAT_Z, u / STEP_IN, 0.26);
        } else if (u < STEP_OUT) {
          p[0] = seat(item, boatX);
          p[1] = deckY;
          p[2] = BOAT_Z;
        } else {
          hop(p, seat(item, dockTo), deckY, BOAT_Z, slotX(item, crossing.to), 0, SLOT[item][1], (u - STEP_OUT) / (1 - STEP_OUT), 0.26);
        }

        if (u >= STEP_IN && u < STEP_OUT) {
          facing = crossing.to > 0 ? Math.PI / 2 : -Math.PI / 2;
        }
      } else {
        p[0] = slotX(item, s);
        p[1] = 0;
        p[2] = SLOT[item][1];
      }

      // The forbidden pair: the one that would eat lunges, the other one recoils.
      if (flash && flash.items.includes(item)) {
        const age = (time - flash.start) / FLASH;
        const other = flash.items[flash.items[0] === item ? 1 : 0];
        const dx = at[other][0] - p[0];
        const dz = at[other][2] - p[2];
        const length = Math.hypot(dx, dz) || 1;
        const lunge = age < 1 ? Math.sin(Math.PI * Math.min(1, age * 1.8)) : 0;
        const amount = item === flash.items[0] ? 0.16 * lunge : -0.06 * lunge;

        p[0] += (dx / length) * amount;
        p[2] += (dz / length) * amount;
        facing = Math.atan2(dx, dz);
      }

      if (hops) {
        const a = Math.min(1, Math.max(0, ((time - hops.start) / HOP - k * 0.1) / 0.38));

        p[1] += 0.2 * Math.sin(Math.PI * a);
      }

      yaw[item] = facing;
    }

    // The landings: a squash as they reach the boat and as they reach the bank, and a splash in the water.
    if (crossing && !still) {
      if (!crossing.inside && u >= STEP_IN) {
        crossing.inside = true;
        rocked = time;
        crossing.movers.forEach(item => { landed[item] = time; });
        splash(crossing.from * DOCK_X, BOAT_Z, 3.2, -0.012);
      }

      if (!crossing.out && u >= 1) {
        crossing.out = true;
        rocked = time;
        crossing.movers.forEach(item => { landed[item] = time; });
        splash(crossing.to * DOCK_X, BOAT_Z, 3.0, -0.008);
      }
    }

    if (crossing && u >= 1) {
      crossing = null;

      if (state === GOAL && !still) {
        hops = { start: time };
      }
    }

    pose(boatY);
    swim();
    lights();
  }

  // The fish: under the water it is not drawn; in a leap it arcs out of the water, nose up and then down, its tail
  // beating, and it splashes as it dives back in.
  function swim() {
    const age = (time - leap.start) / LEAP;

    if (age >= 0 && age < 1) {
      const d = 0.34 * age;

      fish.show(true);
      fish.place(leap.x + Math.sin(leap.heading) * d, LEVEL - 0.035 + 1.08 * age * (1 - age), leap.z + Math.cos(leap.heading) * d,
        leap.heading);
      fish.tilt(-1.05 + 2.1 * age, 0);
      fish.scale(1.3, 1.3, 1.3);
      fish.angle(1, 0.45 * Math.sin(time * 28));
      return;
    }

    fish.show(false);

    if (!leap.splashed) {
      leap.splashed = true;
      splash(leap.x + Math.sin(leap.heading) * 0.34, leap.z + Math.cos(leap.heading) * 0.34, 2.2, -0.016);
    }
  }

  // Now and then a fish leaps, upstream of the boat.
  function leapNow() {
    leap.start = time;
    leap.x = (random() - 0.5) * 1.0;
    leap.z = -1.05 + random() * 0.9;
    leap.heading = random() * 2 * Math.PI;
    leap.splashed = false;
    splash(leap.x, leap.z, 1.5, -0.01);
    nextFish = time + 4.5 + 4 * random();
  }

  function flashTint(item) {
    if (!flash || !flash.items.includes(item)) {
      return 0;
    }

    const age = (time - flash.start) / FLASH;

    return age < 1 ? (1 - age) * (0.5 + 0.5 * Math.cos(age * 20)) * 0.7 : 0;
  }

  // The characters' poses: idle life, rowing, flashes and joy.
  function pose(boatY) {
    const t = time;
    const joy = hops ? Math.min(1, (time - hops.start) / 0.3) * (1 - Math.max(0, (time - hops.start - HOP + 0.4) / 0.4)) : 0;

    for (let k = 0; k < ITEMS.length; k++) {
      const item = ITEMS[k];
      const p = at[item];
      const figure = figures[item];
      const since = time - landed[item];
      const squash = since < SQUASH ? Math.sin(Math.PI * since / SQUASH) * 0.16 : 0;

      const size = SIZE[item];

      figure.place(p[0], p[1], p[2], yaw[item]);
      figure.scale(size * (1 + squash * 0.5), size * (1 - squash), size * (1 + squash * 0.5));
      figure.glow(hovered === item ? (engine.dark ? 0.22 : 0.1) : 0);
      figure.flash(flashTint(item), c.red[0], c.red[1], c.red[2]);
    }

    // The wolf wags (fast when happy) and looks about; the goat chews; the cabbage's leaves shiver; the farmer sways,
    // rows, and throws his arms up at the goal.
    figures.w.angle(2, Math.sin(t * (joy ? 16 : 5.5)) * (joy ? 0.55 : 0.32));
    figures.w.angle(1, 0.06 * Math.sin(t * 0.7) - (flash && flash.items[0] === 'w' ? 0.25 : 0));
    figures.g.angle(1, 0.12 * Math.max(0, Math.sin(t * 2.4)) + 0.04 * Math.sin(t * 0.5) + (flash && flash.items[0] === 'g' ? 0.35 : 0));
    figures.g.angle(2, Math.sin(t * 7) * 0.25);
    figures.c.angle(1, 0.03 * Math.sin(t * 2.2) + (flash && flash.items.includes('c') ? 0.12 * Math.sin(t * 40) : 0));
    figures.f.angle(1, 0.25 * Math.sin(t * 0.45));

    const stroke = Math.sin(t * 7.5);
    const arm = rowing ? -0.9 + 0.45 * stroke : joy ? -2.6 * joy : 0.07 * Math.sin(t * 1.3);

    figures.f.angle(2, arm);
    figures.f.angle(3, rowing ? arm : joy ? -2.6 * joy : -0.07 * Math.sin(t * 1.3));

    // The boat rocks from side to side as they land in it and leave it, and pitches a little with each stroke.
    const since = time - rocked;
    const rock = since < 1.4 ? 0.09 * Math.exp(-3.2 * since) * Math.sin(since * 11) : 0;
    const calm = engine.still ? 0 : 1;

    boat.place(boatX, boatY, BOAT_Z, 0);
    boat.scale(BOAT_SIZE, BOAT_SIZE, BOAT_SIZE);
    boat.tilt(calm * (0.02 * Math.sin(t * 1.3) + rock), calm * (0.008 * Math.sin(t * 0.9 + 1) + 0.012 * stroke * rowing));
    // The oars: shipped along the hull at rest, swept while he rows.
    boat.angle(1, -1.2 * (1 - oars) + 0.55 * stroke * oars);
    boat.angle(2, 1.2 * (1 - oars) - 0.55 * stroke * oars);
    boat.glow(hovered === 'boat' ? (engine.dark ? 0.2 : 0.1) : 0);
  }

  // The point light: red over a forbidden pair, warm over the goal while the four jump.
  function lights() {
    if (flash && time - flash.start < FLASH) {
      const a = 1 - (time - flash.start) / FLASH;
      const [first, second] = flash.items;

      engine.light(0, (at[first][0] + at[second][0]) / 2, 0.7, (at[first][2] + at[second][2]) / 2, 2.2,
        c.red[0] * 3 * a, c.red[1] * 3 * a, c.red[2] * 3 * a);
      engine.lightCount = 1;
    } else if (hops && time - hops.start < HOP) {
      const a = Math.sin(Math.PI * ((time - hops.start) / HOP));

      engine.light(0, BANK_X, 1, 0, 3.2, c.warm[0] * 2.5 * a, c.warm[1] * 2.5 * a, c.warm[2] * 2.5 * a);
      engine.lightCount = 1;
    } else {
      engine.lightCount = 0;
    }
  }

  // Over each character its letter (as in the states of the diagram) and its name under it, in pixels; on a phone's
  // narrow scene, where the names would crowd the characters, the letter alone.
  function writeTags() {
    const ratio = engine.ratio;
    const named = engine.width >= 520;

    tags.clear();

    for (let k = 0; k < ITEMS.length; k++) {
      const item = ITEMS[k];
      const p = at[item];
      const y = p[1] + TOP[item] + 0.05;

      tags.text(item, p[0], y, p[2], 17 * ratio, tagColor[item], 0.5, named ? 0.95 : 0.2, 1);

      if (named) {
        tags.text(NAMES[item], p[0], y, p[2], 11 * ratio, tagColor.ink, 0.5, 0.15, 0.9);
      }
    }
  }

  // The banks' names, on the grass at the front.
  function writeGround() {
    const alpha = engine.dark ? 0.65 : 0.5;

    ground.clear();
    ground.text('left bank', -BANK_X - 0.05, 0.004, HALF_L - 0.24, 0.16, c.ink, 0.5, -0.36, alpha);
    ground.text('right bank', BANK_X + 0.05, 0.004, HALF_L - 0.24, 0.16, c.ink, 0.5, -0.36, alpha);
  }

  // How far along a ray (origin o, unit direction d) it enters a sphere, or Infinity.
  function enters(o, d, x, y, z, radius) {
    const ox = o[0] - x;
    const oy = o[1] - y;
    const oz = o[2] - z;
    const b = ox * d[0] + oy * d[1] + oz * d[2];
    const disc = b * b - (ox * ox + oy * oy + oz * oz - radius * radius);
    const t = disc >= 0 ? -b - Math.sqrt(disc) : -1;

    return t > 0 ? t : Infinity;
  }

  // The character (or 'boat') under a ray, or null: the nearest of their bounding spheres that the ray enters.
  function pick(origin, direction) {
    let best = enters(origin, direction, boatX, LEVEL, BOAT_Z, 0.42);
    let hit = best < Infinity ? 'boat' : null;

    for (let k = 0; k < ITEMS.length; k++) {
      const item = ITEMS[k];
      const p = at[item];
      const t = enters(origin, direction, p[0], p[1] + TOP[item] / 2, p[2], item === 'c' ? 0.24 : 0.34);

      if (t < best) {
        best = t;
        hit = item;
      }
    }

    return hit;
  }

  // Which moves the state allows (made when the state changes: hover asks every frame while the pointer is over the
  // canvas, and moves() allocates).
  function allowed() {
    ITEMS.forEach(item => { canTake[item] = false; });
    moves(state).forEach(move => {
      canTake[move.cargo || 'f'] = true;
    });
    canTake.boat = canTake.f;
  }

  const takeable = name => Boolean(name) && !crossing && canTake[name];

  function setState(next, quick) {
    if (next === state) {
      return;
    }

    const before = state;
    const changedItems = ITEMS.filter(item => side(before, item) !== side(next, item));
    const fromSide = side(before, 'f') ? 1 : -1;
    const single = changedItems.includes('f') && changedItems.length <= 2
      && changedItems.every(item => side(before, item) === side(before, 'f'));

    crossing = null;
    hops = null;
    state = next;
    allowed();

    if (single && !engine.still) {
      crossing = {
        start: time, duration: quick ? CROSS_QUICK : CROSS, from: fromSide, to: -fromSide, movers: changedItems, inside: false, out: false,
      };
    } else if (next === GOAL && !engine.still) {
      hops = { start: time };
    }

    changed = true;
  }

  function refuse(cargo) {
    const move = moves(state).find(m => m.cargo === cargo);

    if (!move || !move.problem || engine.still) {
      return;
    }

    // The two that would be left together without the farmer, on the bank he leaves: the eater first.
    const goat = side(move.next, 'g');
    const items = side(move.next, 'w') === goat && side(move.next, 'f') !== goat ? ['w', 'g'] : ['g', 'c'];

    flash = { start: time, items };
    changed = true;
  }

  // --- The waves on the GPU --------------------------------------------------------------------------------------------

  function createSim() {
    if (!engine.caps.floatTargets) {
      return null;
    }

    const make = () => createTexture(gl, { width: SIM_W, height: SIM_H, internalFormat: gl.RGBA16F, format: gl.RGBA, type: gl.HALF_FLOAT });
    const textures = [make(), make()];
    const framebuffers = textures.map(texture => createFramebuffer(gl, texture));

    if (framebuffers.some(framebuffer => !framebuffer)) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      return null;
    }

    framebuffers.forEach(framebuffer => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
    });
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    return {
      textures,
      framebuffers,
      current: 0,
      program: createProgram(gl, FULLSCREEN, STEP_FRAGMENT, { uState: 3 }),
      ready: false,
      vao: gl.createVertexArray(),
    };
  }

  // Steps of the waves, each into the other texture. Run before the engine draws (in update), so that the frame sees
  // the new surface; the engine sets its own framebuffer, viewport and state for its passes afterwards.
  function simulate(steps) {
    if (!sim.ready) {
      finishProgram(gl, sim.program);
      sim.ready = true;
    }

    const u = sim.program.uniforms;

    gl.useProgram(sim.program.program);
    gl.viewport(0, 0, SIM_W, SIM_H);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);
    gl.disable(gl.BLEND);
    gl.bindVertexArray(sim.vao);
    gl.uniform2f(u.uTexel, 1 / SIM_W, 1 / SIM_H);
    gl.uniform1f(u.uFlow, 0.0009);

    for (let s = 0; s < steps; s++) {
      gl.uniform4fv(u.uSource, sources);
      gl.activeTexture(gl.TEXTURE3);
      gl.bindTexture(gl.TEXTURE_2D, sim.textures[sim.current]);
      gl.bindFramebuffer(gl.FRAMEBUFFER, sim.framebuffers[1 - sim.current]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      sim.current = 1 - sim.current;
      // A source acts for one step; the boat's wake is written again every step while it rows.
      sources.fill(0);
    }

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);
  }

  // What disturbs the water this step: the boat as it rows, and its oars.
  function disturb() {
    if (rowing && crossing) {
      const direction = Math.sign(crossing.to - crossing.from);

      splash(boatX + direction * 0.24, BOAT_Z, 3.4, -0.0065);
      splash(boatX - direction * 0.5, BOAT_Z, 2.4, 0.0025);

      if (Math.sin(time * 7.5) > 0.96) {
        splash(boatX, BOAT_Z + 0.42, 1.6, -0.006);
        splash(boatX, BOAT_Z - 0.42, 1.6, -0.006);
      }
    }

  }

  theme();
  rig();
  allowed();
  place();

  return {
    gpu() {
      const bankProgram = engine.program({ vertex: BANK_VERTEX, fragment: BANK_FRAGMENT, shadow: true });
      const waterProgram = engine.program({ vertex: WATER_VERTEX, fragment: WATER_FRAGMENT, samplers: { uWaves: 4 } });
      const grassProgram = engine.program({ vertex: GRASS_VERTEX, fragment: GRASS_FRAGMENT });
      const bladeBuffer = createBuffer(gl, gl.ARRAY_BUFFER, blades);
      const reedBuffer = createBuffer(gl, gl.ARRAY_BUFFER, reeds);
      const lilyBuffer = createBuffer(gl, gl.ARRAY_BUFFER, lilies);
      const instanced = buffer => ({
        buffer, stride: 32, attributes: [{ location: 3, size: 4, offset: 0 }, { location: 4, size: 4, offset: 16 }],
      });

      gpu = {
        bank: { mesh: createMesh(gl, bankGeometry), program: bankProgram },
        water: { mesh: createMesh(gl, waterGeometry), program: waterProgram },
        grass: { mesh: createMesh(gl, bladeMesh(), instanced(bladeBuffer)), program: grassProgram },
        reeds: createMesh(gl, bladeMesh(), instanced(reedBuffer)),
        lily: {
          mesh: createMesh(gl, lilyMesh(), {
            buffer: lilyBuffer, stride: 20, attributes: [{ location: 3, size: 4, offset: 0 }, { location: 4, size: 1, offset: 16 }],
          }),
          program: engine.program({ vertex: LILY_VERTEX, fragment: LILY_FRAGMENT, samplers: { uWaves: 4 } }),
        },
        side: { mesh: createMesh(gl, quad()), program: engine.program({ vertex: SIDE_VERTEX, fragment: SIDE_FRAGMENT }) },
        flies: {
          mesh: createMesh(gl, quad(), {
            buffer: createBuffer(gl, gl.ARRAY_BUFFER, flies), stride: 16, attributes: [{ location: 3, size: 4, offset: 0 }],
          }),
          program: engine.program({ vertex: FLY_VERTEX, fragment: FLY_FRAGMENT }),
        },
        // A texture of zero height, for the water where there is no simulation.
        flat: createTexture(gl, { width: 1, height: 1, internalFormat: gl.RGBA8, format: gl.RGBA, type: gl.UNSIGNED_BYTE, data: new Uint8Array(4) }),
      };
      sim = createSim();
      [...Object.values(figures), boat, fish, scenery].forEach(figure => figure.gpu());
      changed = true;
    },
    theme,
    message(message) {
      switch (message.type) {
        case 'state':
          setState(message.state, message.quick);
          break;
        case 'refuse':
          refuse(message.cargo);
          break;
        case 'palette':
          palette = message.palette || palette;
          theme();
          break;
        default:
      }
    },
    hover(origin, direction) {
      const name = pick(origin, direction);
      const next = takeable(name) ? name : null;

      if (next !== hovered) {
        hovered = next;
        changed = true;
      }
    },
    tap(origin, direction) {
      const name = pick(origin, direction);

      if (takeable(name)) {
        engine.send({ type: 'take', cargo: name === 'f' || name === 'boat' ? null : name });
      }
    },
    motion() {
      if (engine.still) {
        crossing = null;
        hops = null;
        flash = null;
        leap.start = -10;
        leap.splashed = true;
      }

      changed = true;
    },
    update(dt) {
      const animating = Boolean(crossing || (flash && time - flash.start < FLASH) || (hops && time - hops.start < HOP));

      if (!engine.still) {
        time += dt;
      }

      if (flash && time - flash.start >= FLASH) {
        flash = null;
      }

      if (hops && time - hops.start >= HOP) {
        hops = null;
      }

      if (!engine.still && time > nextFish) {
        leapNow();
      }

      place();
      river[3] = time;

      // The waves: a step a 60th of a second (at most three a frame), not at all under reduced motion.
      if (sim && gpu && !engine.still) {
        owed = Math.min(3, owed + dt / SIM_STEP);

        let steps = 0;

        while (owed >= 1) {
          owed -= 1;
          steps += 1;
        }

        if (steps) {
          disturb();
          simulate(steps);
        }
      } else if (sim && gpu && pending) {
        simulate(1);
      }

      pending = 0;

      if (animating || changed) {
        engine.shadowsMoved();
      }

      const moving = changed;

      changed = false;

      // The water and the characters live whenever the reader allows motion.
      return !engine.still || animating || moving;
    },
    draw(pass) {
      if (!gpu) {
        return;
      }

      const bankEntry = pass === 'shadow' ? gpu.bank.program.shadow : gpu.bank.program.color;

      gl.useProgram(bankEntry.program);

      if (pass !== 'shadow') {
        gl.uniform3fv(bankEntry.uniforms.uGrass, c.grass);
        gl.uniform3fv(bankEntry.uniforms.uSoil, c.soil);
        gl.uniform4fv(bankEntry.uniforms.uPatches, patches);
      }

      gl.uniform3f(bankEntry.uniforms.uOffset, -BANK_X, (BANK_TOP_Y + BOTTOM) / 2, 0);
      drawMesh(gl, gpu.bank.mesh);
      gl.uniform3f(bankEntry.uniforms.uOffset, BANK_X, (BANK_TOP_Y + BOTTOM) / 2, 0);
      drawMesh(gl, gpu.bank.mesh);

      figures.f.draw(pass);
      figures.w.draw(pass);
      figures.g.draw(pass);
      figures.c.draw(pass);
      boat.draw(pass);
      fish.draw(pass);
      scenery.draw(pass);

      if (pass === 'shadow') {
        return;
      }

      const grass = gpu.grass.program.color;

      gl.useProgram(grass.program);
      gl.uniform1f(grass.uniforms.uTime, engine.still ? 0 : time);
      gl.uniform1f(grass.uniforms.uTop, BANK_TOP_Y);
      gl.uniform1f(grass.uniforms.uWind, engine.still ? 0 : 0.4);
      gl.uniform3fv(grass.uniforms.uBase, c.base);
      gl.uniform3fv(grass.uniforms.uTip, c.tip);
      gl.disable(gl.CULL_FACE);
      drawMesh(gl, gpu.grass.mesh, BLADES * 2);
      gl.uniform3fv(grass.uniforms.uBase, c.reedBase);
      gl.uniform3fv(grass.uniforms.uTip, c.reedTip);
      gl.uniform1f(grass.uniforms.uWind, engine.still ? 0 : 0.25);
      drawMesh(gl, gpu.reeds, REEDS * 2);
      gl.enable(gl.CULL_FACE);

      const water = gpu.water.program.color;

      gl.useProgram(water.program);
      gl.activeTexture(gl.TEXTURE4);
      gl.bindTexture(gl.TEXTURE_2D, sim ? sim.textures[sim.current] : gpu.flat);
      gl.uniform1f(water.uniforms.uHasWaves, sim ? 1 : 0);
      gl.uniform2f(water.uniforms.uTexel, 1 / SIM_W, 1 / SIM_H);
      gl.uniform4fv(water.uniforms.uRiver, river);
      gl.uniform3fv(water.uniforms.uDeep, c.deep);
      gl.uniform3fv(water.uniforms.uShallow, c.shallow);
      gl.uniform3fv(water.uniforms.uFoam, c.foam);
      gl.uniform1f(water.uniforms.uBank, HALF_W);
      drawMesh(gl, gpu.water.mesh);

      // The lilies, on the waves (the same texture is still bound to unit 4), seen from both sides.
      const lily = gpu.lily.program.color;

      gl.useProgram(lily.program);
      gl.uniform1f(lily.uniforms.uHasWaves, sim ? 1 : 0);
      gl.uniform2f(lily.uniforms.uTexel, 1 / SIM_W, 1 / SIM_H);
      gl.uniform1f(lily.uniforms.uTime, engine.still ? 0 : time);
      gl.uniform3fv(lily.uniforms.uPad, c.pad);
      gl.uniform3fv(lily.uniforms.uPetal, c.petal);
      gl.uniform3fv(lily.uniforms.uHeart, c.heart);
      gl.disable(gl.CULL_FACE);
      drawMesh(gl, gpu.lily.mesh, LILIES.length);

      // The cut-away front of the water.
      const side = gpu.side.program.color;

      gl.useProgram(side.program);
      gl.uniform3fv(side.uniforms.uDeep, c.deep);
      gl.uniform3fv(side.uniforms.uShallow, c.shallow);
      gl.uniform3fv(side.uniforms.uSand, c.sand);
      gl.uniform1f(side.uniforms.uTime, engine.still ? 0 : time);
      drawMesh(gl, gpu.side.mesh);
      gl.enable(gl.CULL_FACE);

      // The fireflies at night, adding light (and blooming); pollen by day.
      const fly = gpu.flies.program.color;
      const dark = engine.dark;

      gl.useProgram(fly.program);
      gl.uniform1f(fly.uniforms.uTime, engine.still ? 0 : time);
      gl.uniform1f(fly.uniforms.uSize, dark ? 0.04 : 0.018);
      gl.uniform1f(fly.uniforms.uBlink, dark && !engine.still ? 1 : 0);
      gl.uniform4f(fly.uniforms.uColor, dark ? 2.2 : 1, dark ? 2.6 : 0.98, dark ? 0.7 : 0.9, dark ? 0 : 0.75);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.depthMask(false);
      gl.disable(gl.CULL_FACE);
      drawMesh(gl, gpu.flies.mesh, FLIES);
      gl.enable(gl.CULL_FACE);
      gl.depthMask(true);
      gl.disable(gl.BLEND);

      const a = engine.camera.azimuth;

      groundDraw.right[0] = Math.cos(a); groundDraw.right[2] = -Math.sin(a);
      groundDraw.up[0] = -Math.sin(a); groundDraw.up[2] = -Math.cos(a);
      ground.draw(groundDraw);
    },
    overlay(width, height) {
      writeTags();
      tagDraw.screenWidth = width;
      tagDraw.screenHeight = height;
      tags.draw(tagDraw);
    },
    resize() {
      changed = true;
    },
  };
}
