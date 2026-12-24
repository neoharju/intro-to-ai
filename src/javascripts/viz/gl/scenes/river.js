// The river crossing of Week 1 in 3D: a stretch of a small river and its banks, a rowing boat, and the four of the
// puzzle, all to the proportions of the real things: the farmer (farmer/), a man of 1.75 m in a straw hat, a grey wolf
// (wolf.js), a white goat (goat.js), and a cabbage (cabbage.js). They are alive while they wait (the wolf pants and wags, the goat
// chews, the cabbage's leaves stir). When the state changes by a crossing they go down to the boat at the pace of
// the real things (motion.js): an animal leaps in over the end of the boat and the rower's thwart and hops over the other
// thwart to the far end; the farmer follows well behind it, lifts one foot after the other over the end of the boat, walks to
// his thwart, turns and sits down facing the bank they leave (the boat has a rowing station at each end, and a pair of oars
// for each, which lie along its sides while nobody rows there), takes the oars, swings them out and rows, his hands on their
// grips, leaning into each stroke, the boat rocking as they board; on the other side the animal leaps out first, and he lays
// the oars down, stands up, walks to the end of the boat stepping high over the thwarts and climbs out. With the cabbage he
// stoops for it, carries it in both hands and sets it down behind his seat, and at the other bank in its place. A move that
// loses the game is made like any other, and once the boat is under way those left behind do as they would (meal.js): the
// wolf stalks up to the goat and bites, and the goat falls over on its side; the goat eats the cabbage down to the stump; and
// the farmer, across, takes his head in his hands. Taking a (safe) move back winds it back like a film, and a crossing that
// is still being played when the next move is made is finished quickly first. Reaching the goal makes the four jump for joy.
// While the search plays its path the crossings are quick: they hop in, cross and hop out.
//
// The water is drawn as water is seen. Its surface is a wave equation integrated on the GPU (128 x 384 half floats,
// two textures in turn, a step each 60th of a second), carried downstream by the current and reflected at the
// shores; the boat's wake, the oars, those who board and leave, a fish that leaps now and then, and the reader's
// pointer (moved over the water, or a tap on it) all disturb it, and the foam they leave drifts and fades. The
// surface reflects the scene: everything above the water is drawn again into a texture, mirrored in its plane
// (engine.reflection), and the waves bend the image. Through it the bed is seen, refracted: the ray into the water
// is marched against the riverbed's heightmap, and the bed (sand, pebbles, weed) is lit by the light that the waves
// focus into caustics, which a second pass computes from the simulated surface each frame (the light refracted
// through a fine grid of it, each cell's brightness the ratio of its area before and after, Evan Wallace's method),
// and shadowed by the boat; the water absorbs red first, so the bed turns green and dark with depth, and Fresnel's
// law weighs the reflection against what is seen through. The banks are a heightfield of meadow, mud and pebbles at
// the waterline, with thousands of blades of grass and reeds swaying in the wind, stones, cattails, flowers, oaks
// and bushes (foliage.js), and water lilies riding the waves; at night (the dark theme) fireflies blink over the
// river, and by day pollen drifts. The ground fades into the page at its edges.
//
// The puzzle itself stays on the page (river-core.js, the code of the 2D figure); the scene is told each new state.
// A tap on a character on the farmer's bank, or on the boat, asks the page to make that move.
//
// Messages from the figure: state { state, quick, back, fresh } (back: a move taken back; fresh: a new game), palette
// { palette }.
// To the figure: take { cargo } (a tap; cargo null for the farmer alone), lost { state } (when it is plain that somebody
// has been eaten).
import cabbage from 'model:cabbage';
import man from 'model:farmer';
import goat from 'model:goat';
import wolf from 'model:wolf';
import { GOAL, ITEMS, meals, moves, side } from '../../river-core';
import { CABBAGE } from '../cabbage';
import { BOAT, FISH, HULL, OAR, ROWING, lilyMesh, oarlock } from '../characters';
import { FARMER } from '../farmer';
import { createFigure } from '../figures';
import { GOAT } from '../goat';
import { planMeal } from '../meal';
import { ankleOf, bow, jump, legTo, pace, reach, stepOver, stride } from '../motion';
import { quad } from '../geometry';
import { createGrove, growPlants } from '../foliage';
import { createBuffer, createFramebuffer, createMesh, createProgram, createTexture, drawMesh, finishProgram } from '../gpu';
import { linearRgb, srgbRgb } from '../math';
import { createMeadow, TURF } from '../meadow';
import { fetchModel, meshOf } from '../models';
import { unhurried } from '../pace';
import { RIVERSIDE } from '../riverside';
import { FRAME, FULLSCREEN, HEADER } from '../shaders';
import { WOLF } from '../wolf';

// The scene's unit is 2.24 m: the characters, the boat and the oars, modelled in metres, are scaled by M.
const M = 1 / 2.24;
// The river: its surface, its half-width at the waterline, its depth in the middle; the land a little above it, and
// the slope of the shore between.
const LEVEL = -0.1;
const W = 1.45;
const DEPTH = 0.42;
const TOP = 0;
const SHORE = 0.24;
// The ground: its extent (it fades into the page at its edges) and its grid (also the heightmap's).
const X0 = -5.4;
const X1 = 5.4;
const Z0 = -5.2;
const Z1 = 4.4;
const GX = 240;
const GZ = 230;
// How far in from its edges the ground fades into the page: gradually at the far edge, like haze in the distance.
const FADE = 1.3;
const FADE_FAR = 3.4;
// The water's domain (the simulation, the caustics and the surface's mesh): the river and its shores.
const SX = W + 0.22;
const SIM_W = 128;
const SIM_H = 384;
const CAUSTICS_W = 256;
const CAUSTICS_H = 768;
const SIM_STEP = 1 / 60;
const SOURCES = 8;
const WAVE_HEIGHT = 0.3;
// The boat's lane across the river, where it lies at each bank (x from its middle, in the scene's units), and how
// high its floorboards are.
const BOAT_Z = 0.78;
const BOAT_HALF = HULL.length * M;
const DOCK_X = W - BOAT_HALF - 0.02;
const DECK = HULL.floor * M;
// Where the four wait on a bank (|x| and z, mirrored on the right bank), and where they step into the boat. (The goat,
// the nearest to the reader, far enough from the edge of the picture to lie in it whole: meal.js.)
const SLOT = { f: [2.05, 0.05], w: [1.86, -0.42], g: [1.9, 1.16], c: [2.12, 0.42] };
const EMBARK = W + 0.1;
// Where an animal springs from as it leaps into the boat, and lands as it leaps out: its legs clear of the boat's end.
const SPRING = W + 0.2;
// The sizes of the characters: modelled in metres, they are at M; the cabbage (0.36 m across) is grown to 0.42 m.
const SIZE = { f: M, w: M, g: M, c: (0.42 / 0.36) * M };
// The heights of their tops, for their tags.
const TOP_OF = { f: 1.87 * M, w: 0.98 * M, g: 0.98 * M, c: 0.4 * M };
const NAMES = { f: 'farmer', w: 'wolf', g: 'goat', c: 'cabbage' };
// A crossing, at the pace of the real things: how fast they walk (scene units a second: the farmer 1.4 m/s, more
// slowly in the boat; the wolf and the goat), how far a full cycle of their legs takes them; how long a step into or
// out of the boat takes, a turn on the spot, sitting down and standing up, a stoop for the cabbage, an animal's leap
// into the boat and its hop over a thwart, and the rowing; how fast the strokes come (radians a second); the quick
// crossings of the search; and the goal's jumps.
const SPEED = { f: 0.62, boat: 0.46, w: 0.62, g: 0.52 };
const STRIDE = { f: 0.56, w: 0.54, g: 0.45 };
// How long they take to get up to that speed and to come to a stand, and how long to turn the way they go, setting out, and
// the way they must face at the end of it.
const RAMP = 0.24;
const VEER = { f: 0.4, w: 0.55, g: 0.55 };
const STEP = 1;
const TURN = 0.5;
const SIT = 0.65;
const STAND = 0.5;
const BEND = 0.95;
const JUMP = 0.62;
const HOP_OVER = 0.48;
const ROW = 2.8;
// (Two strokes: pull, swing forward, pull.)
const STROKE = (3 * Math.PI) / ROW;
// How long he takes to put the oars out, and to ship them again.
const OARS_OUT = 0.95;
const OARS_IN = 0.85;
const QUICK = { hop: 0.17, row: 0.26 };
const HOP = 1.4;
// How long after the rowing has begun the meal of a losing move does; how long it takes to wind a move back, and to finish a
// crossing for a reader who has already made the next move.
const MEAL_AFTER = 0.5;
const REWIND = 1.5;
const HURRY = 2;
// How high the middle of an animal's body is, about which it leans and falls (its metres).
const HIGH = 0.55;
// The farmer's legs (his metres): his hips and his ankles above his soles, his thigh and his shin; seated on a
// thwart, how high his hips are above the floorboards and how far ahead his feet, as he sits down (from standing that far
// before it) and as he rows, his legs stretched out under the oars; and how far short of the cabbage he stops to lift it
// (scene units).
const HIP = 0.92;
const ANKLE = 0.09;
const THIGH = 0.43;
const SHIN = 0.4;
const SEAT_HIP = ROWING.high + 0.1;
const FEET_OUT = [0.32, 0.66];
const REACH_DOWN = 0.41 * M;
// The end of the boat as he steps over it, a foot on either side of the stem: how far from the boat's middle its gunwale is
// there, and how high above the water, with its rail (the boat's metres).
const RIM = { at: HULL.length * 0.973, high: HULL.sheer + HULL.rise + 0.022 };
// Where the oars lie while nobody rows with them (the boat's metres): on the thwarts, along the sides, out of everybody's
// way, a pair for each rowing station, side by side: that of the left end, that of the right end.
const STOWED = { y: HULL.floor + ROWING.high + 0.028, z: [0.25, 0.306] };
// How much of the time in which he puts the oars out his hands take to come to their grips.
const TAKEN = 0.26;
// The stroke (radians): how far the oars swing about the oarlocks, more towards the catch than towards the finish, and how
// they slope with their blades clear of the water, and how much more in it.
const SWEEP = { middle: 0.13, wide: 0.49 };
const SLOPE = { clear: 0.13, dip: 0.145 };
const TAU = 2 * Math.PI;
const TUFTS = 9500;
const FEET = 480;
const REEDS = 900;
const FLIES = 30;
// A fish's leap, in seconds.
const LEAP = 0.8;
// The water lilies: x, z, radius, turn, and whether a flower sits on the pad; upstream, clear of the boat's oars.
const LILIES = [
  [-0.95, -1.15, 0.13, 0.4, 0], [-0.62, -0.92, 0.1, 2.1, 1], [-1.05, -0.62, 0.085, 4.0, 0], [0.82, -1.62, 0.12, 1.2, 0],
  [1.02, -1.3, 0.09, 5.1, 1], [0.6, -1.95, 0.08, 3.3, 0], [-0.4, -2.2, 0.1, 0.9, 1], [-0.85, -2.5, 0.08, 2.6, 0],
];

// A random number generator from a seed (the same banks on every visit).
function seeded(seed) {
  let s = seed;

  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const smoothstep = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));

  return t * t * (3 - 2 * t);
};

// Value noise on the plane, from an integer hash (the ground is made once, on the CPU, and sent as a heightmap).
function hash2(i, j) {
  let h = Math.imul(i, 374761393) + Math.imul(j, 668265263);

  h = Math.imul(h ^ (h >>> 13), 1274126177);

  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function noise2(x, z) {
  const i = Math.floor(x);
  const j = Math.floor(z);
  const fx = x - i;
  const fz = z - j;
  const ux = fx * fx * (3 - 2 * fx);
  const uz = fz * fz * (3 - 2 * fz);
  const a = hash2(i, j);
  const b = hash2(i + 1, j);
  const c = hash2(i, j + 1);
  const d = hash2(i + 1, j + 1);

  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}

// The river's middle wanders a little from side to side.
const centre = z => 0.09 * Math.sin(0.62 * z - 0.48) + 0.035 * Math.sin(1.7 * z + 1.1);

// The height of the ground (the riverbed under the water): deepest in the middle of the river, shelving to a narrow
// margin at the waterline, a short slope of shore, then meadow that rises gently away from the river, with lumps and
// ripples.
function groundHeight(x, z) {
  const d = Math.abs(x - centre(z));
  const under = Math.max(0, 1 - (d / W) ** 2);
  const bank = smoothstep(W, W + SHORE, d);
  const bed = 0.026 * (noise2(x * 3.1, z * 3.1) - 0.5) + 0.012 * (noise2(x * 9.3 + 4, z * 9.3) - 0.5);
  const land = 0.04 * (noise2(x * 0.9 + 7, z * 0.9) - 0.5) + 0.014 * (noise2(x * 3.7, z * 3.7 + 3) - 0.5);
  const rise = 0.07 * smoothstep(W + SHORE, W + 2.6, d);

  return LEVEL - DEPTH * under ** 1.15 + bed * under + (TOP - LEVEL) * bank + (land + rise) * bank;
}

// The ground on its grid, made once: the heights (the heightmap and the mesh's) and the normals.
const HEIGHTS = new Float32Array((GX + 1) * (GZ + 1));

for (let j = 0; j <= GZ; j++) {
  for (let i = 0; i <= GX; i++) {
    HEIGHTS[j * (GX + 1) + i] = groundHeight(X0 + ((X1 - X0) * i) / GX, Z0 + ((Z1 - Z0) * j) / GZ);
  }
}

// The ground's height at (x, z), between the points of its grid (as the mesh and the heightmap have it).
function ground(x, z) {
  const fx = Math.min(GX - 1e-4, Math.max(0, ((x - X0) / (X1 - X0)) * GX));
  const fz = Math.min(GZ - 1e-4, Math.max(0, ((z - Z0) / (Z1 - Z0)) * GZ));
  const i = Math.floor(fx);
  const j = Math.floor(fz);
  const u = fx - i;
  const v = fz - j;
  const k = j * (GX + 1) + i;

  return (HEIGHTS[k] * (1 - u) + HEIGHTS[k + 1] * u) * (1 - v) + (HEIGHTS[k + GX + 1] * (1 - u) + HEIGHTS[k + GX + 2] * u) * v;
}

// The ground's mesh: its grid's points at their heights, with normals from the differences of their neighbours.
function groundMesh() {
  const positions = new Float32Array((GX + 1) * (GZ + 1) * 3);
  const normals = new Float32Array((GX + 1) * (GZ + 1) * 3);
  const indices = new Uint16Array(GX * GZ * 6);
  const dx = (X1 - X0) / GX;
  const dz = (Z1 - Z0) / GZ;
  const at = (i, j) => HEIGHTS[Math.min(GZ, Math.max(0, j)) * (GX + 1) + Math.min(GX, Math.max(0, i))];

  for (let j = 0; j <= GZ; j++) {
    for (let i = 0; i <= GX; i++) {
      const k = j * (GX + 1) + i;
      const nx = -(at(i + 1, j) - at(i - 1, j)) / (2 * dx);
      const nz = -(at(i, j + 1) - at(i, j - 1)) / (2 * dz);
      const length = Math.hypot(nx, 1, nz);

      positions[k * 3] = X0 + dx * i;
      positions[k * 3 + 1] = HEIGHTS[k];
      positions[k * 3 + 2] = Z0 + dz * j;
      normals[k * 3] = nx / length;
      normals[k * 3 + 1] = 1 / length;
      normals[k * 3 + 2] = nz / length;
    }
  }

  let o = 0;

  for (let j = 0; j < GZ; j++) {
    for (let i = 0; i < GX; i++) {
      const k = j * (GX + 1) + i;

      indices.set([k, k + GX + 1, k + 1, k + 1, k + GX + 1, k + GX + 2], o);
      o += 6;
    }
  }

  return { positions, normals, indices, extra: null };
}

// A plane of nx by nz quads over [-1, 1] in x and z, facing up (the water's surface; the caustics' grid).
function plane(nx, nz) {
  const positions = [];
  const normals = [];
  const indices = [];

  for (let j = 0; j <= nz; j++) {
    for (let i = 0; i <= nx; i++) {
      positions.push((2 * i) / nx - 1, 0, (2 * j) / nz - 1);
      normals.push(0, 1, 0);
    }
  }

  for (let j = 0; j < nz; j++) {
    for (let i = 0; i < nx; i++) {
      const k = j * (nx + 1) + i;

      indices.push(k, k + nx + 1, k + 1, k + 1, k + nx + 1, k + nx + 2);
    }
  }

  return {
    positions: new Float32Array(positions), normals: new Float32Array(normals),
    indices: positions.length / 3 > 65535 ? new Uint32Array(indices) : new Uint16Array(indices), extra: null,
  };
}

// Whether (x, z) on a bank leaves room for the characters: away from where they wait, from the ways they walk to the
// boat, from the boat's lane and where they step in.
function fromSegment(x, z, ax, az, bx, bz) {
  const dx = bx - ax;
  const dz = bz - az;
  const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));

  return Math.hypot(x - ax - t * dx, z - az - t * dz);
}

function roomy(x, z, room) {
  const s = Math.sign(x) || 1;
  const ex = s * EMBARK;

  return ITEMS.every(item => Math.hypot(x - s * SLOT[item][0], z - SLOT[item][1]) > room
    && fromSegment(x, z, s * SLOT[item][0], SLOT[item][1], ex, BOAT_Z) > room * 0.8)
    && fromSegment(x, z, s * SLOT.f[0], SLOT.f[1], s * SLOT.c[0], SLOT.c[1]) > room * 0.8
    && !(Math.abs(z - BOAT_Z) < 0.6 && Math.abs(x) < EMBARK + 0.25);
}

// How trodden the grass is at (x, z), from 0 to 1: most where the four wait, less along the ways they walk to the boat.
function trodden(x, z) {
  const s = Math.sign(x) || 1;
  const near = ITEMS.reduce((least, item) => Math.min(least, Math.hypot(x - s * SLOT[item][0], z - SLOT[item][1]),
    0.08 + 1.3 * fromSegment(x, z, s * SLOT[item][0], SLOT[item][1], s * EMBARK, BOAT_Z)), Math.hypot(x - s * EMBARK, z - BOAT_Z));

  return Math.max(0, Math.min(1, 1.25 - near / 0.2));
}

// The scenery's places: stones at the waterline and in the shallows and a few in the grass, cattails in clumps at
// the water's edge, bushes, flowers in the grass, and trees behind.
const SCENERY = (function layout() {
  const random = seeded(7);
  const stones = [];
  const cattails = [];
  const bushes = [];
  const flowers = [];
  const shore = (s, z, out) => centre(z) + s * (W + out);

  for (const s of [-1, 1]) {
    for (let k = 0, tries = 0; k < 9 && tries < 600; tries++) {
      const z = -2.6 + random() * 4.6;
      const x = shore(s, z, -0.06 + random() * 0.14);

      if (roomy(x, z, 0.24)) {
        const r = 0.025 + random() * 0.045;

        stones.push([x, ground(x, z) + r * 0.25, z, r * 1.3, r * 0.8, r, random() * 6.3, 1]);

        for (let j = 0; j < 2; j++) {
          const rr = 0.012 + random() * 0.02;
          const xx = x + s * (random() - 0.4) * 0.12;
          const zz = z + (random() - 0.5) * 0.2;

          stones.push([xx, ground(xx, zz) + rr * 0.3, zz, rr * 1.3, rr * 0.75, rr, random() * 6.3, 1]);
        }

        k += 1;
      }
    }

    for (let k = 0, tries = 0; k < 6 && tries < 600; tries++) {
      const x = s * (W + 0.45 + random() * 1.6);
      const z = -2.2 + random() * 3.9;

      if (roomy(x, z, 0.32)) {
        const r = 0.025 + random() * 0.03;

        stones.push([x, ground(x, z) - r * 0.25, z, r * 1.3, r * 0.6, r, random() * 6.3, 0]);
        k += 1;
      }
    }

    [-2.1, -1.35, -0.45, 1.75, 2.2].forEach(at => {
      for (let k = 0; k < 4; k++) {
        const z = at + (random() - 0.5) * 0.22;
        const x = shore(s, z, -0.02 + random() * 0.09);

        cattails.push([x, ground(x, z), z, 0.2 + random() * 0.12, 0.02 + random() * 0.035,
          (s < 0 ? 1 : -1) * Math.PI / 2 + (random() - 0.5) * 0.9]);
      }
    });

    bushes.push([s * 3.2, ground(s * 3.2, -1.2), -1.2, 0.3], [s * 2.15, ground(s * 2.15, -2.05), -2.05, 0.24],
      [s * 3.15, ground(s * 3.15, 1.35), 1.35, 0.27]);

    // The flowers keep company: a dozen patches, each of one kind.
    for (let k = 0, tries = 0; k < 12 && tries < 900; tries++) {
      const [px, pz] = [s * (W + 0.45 + random() * 1.9), -2.4 + random() * 4.4];
      const kind = random() < 0.45 ? 1 : 0;

      if (roomy(px, pz, 0.16) && !bushes.some(([bx, , bz, size]) => Math.hypot(px - bx, pz - bz) < size * 1.7)) {
        for (let j = 0, most = 4 + Math.floor(random() * 8); j < most; j++) {
          const [a, far] = [random() * TAU, 0.2 * random() ** 0.7];
          const [x, z] = [px + Math.sin(a) * far, pz + Math.cos(a) * far];

          flowers.push([x, ground(x, z), z, 0.045 + random() * 0.03, kind]);
        }

        k += 1;
      }
    }
  }

  // The trees, oaks of four to seven metres: [x, z, height, lean, turn]. Those at the back stand in the mist into which
  // the ground fades (the last number: how deep).
  const grove = [[-3.4, -2.1, 2.9, 0.08, 0.5], [-1.95, -3.1, 2.0, 0.06, 2.1], [-4.2, -0.3, 2.5, 0.1, 4.4],
    [3.05, -2.2, 3.1, 0.07, 3.2], [4.1, -0.6, 2.5, 0.09, 1.3], [2.0, -3.3, 1.9, 0.05, 5.2]]
    .map(([x, z, height, lean, turn]) => [x, ground(x, z), z, height, lean, turn, 1 - smoothstep(0, FADE_FAR, z - Z0)]);

  return { stones, cattails, bushes, flowers, grove };
}());

export function camera(width) {
  const narrow = width < 520;

  return {
    target: [0, 0.08, 0.3],
    points: [
      [-2.24, LEVEL, -0.7], [2.24, LEVEL, -0.7], [-2.24, LEVEL, 1.42], [2.24, LEVEL, 1.42],
      [-SLOT.f[0], TOP_OF.f + 0.3, SLOT.f[1]], [SLOT.f[0], TOP_OF.f + 0.3, SLOT.f[1]],
    ],
    margin: narrow ? 0.86 : 0.95,
    azimuth: 0,
    elevation: narrow ? 0.72 : 0.56,
    minElevation: 0.2,
    sway: narrow ? 0.05 : 0.1,
    period: 34,
    // The reader can go and look at any of the four from near, but not so far away that the land ends.
    nearest: 0.3,
    farthest: 1.12,
    roam: { x: [-2.35, 2.35], y: [0.08, 0.72], z: [-1.4, 1.5] },
  };
}

// --- Shaders ---------------------------------------------------------------------------------------------------------

const f = v => v.toFixed(5);
const SIM_TEXEL = `vec2(${f((2 * SX) / SIM_W)}, ${f((Z1 - Z0) / SIM_H)})`;
const CAUSTIC_SCALE = 8.0;

// Fine waves running downstream (amplitude, wavenumber, speed, direction), added to the simulated surface: half as
// high on the surface that is seen as in the light that makes the caustics, where they draw the bed's net of light.
const FINE_WAVES = `
vec2 fineWaves(vec2 p, float t, float scale) {
  vec2 g = vec2(0.0);
  vec2 d0 = normalize(vec2(0.15, 1.0));
  vec2 d1 = normalize(vec2(-0.35, 1.0));
  vec2 d2 = normalize(vec2(0.6, 1.0));
  vec2 d3 = normalize(vec2(-0.8, 0.6));

  g += 0.004 * 13.0 * d0 * cos(13.0 * dot(d0, p) - 2.4 * t);
  g += 0.003 * 21.0 * d1 * cos(21.0 * dot(d1, p) - 3.1 * t);
  g += 0.002 * 34.0 * d2 * cos(34.0 * dot(d2, p) - 4.0 * t);
  g += 0.0012 * 55.0 * d3 * cos(55.0 * dot(d3, p) - 5.2 * t);

  return g * scale;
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

// The ground's height from its heightmap (unit 8) and how much of the sky's light the trees and bushes let through to
// it (the map's second channel), the water's domain, and the fade of the ground into the page.
const GROUND = `
uniform sampler2D uGround;

float ground(vec2 p) {
  vec2 uv = (p - vec2(${f(X0)}, ${f(Z0)})) / vec2(${f(X1 - X0)}, ${f(Z1 - Z0)});

  uv = (uv * vec2(${GX}.0, ${GZ}.0) + 0.5) / vec2(${GX + 1}.0, ${GZ + 1}.0);

  return texture(uGround, uv).r;
}

float sheltered(vec2 p) {
  return texture(uGround, (p - vec2(${f(X0)}, ${f(Z0)})) / vec2(${f(X1 - X0)}, ${f(Z1 - Z0)})).g;
}

vec2 waterUv(vec2 p) {
  return vec2((p.x + ${f(SX)}) / ${f(2 * SX)}, (p.y - ${f(Z0)}) / ${f(Z1 - Z0)});
}

float edgeFade(vec2 p) {
  float d = min(min(p.x - ${f(X0)}, ${f(X1)} - p.x), ${f(Z1)} - p.y);

  return smoothstep(0.0, ${f(FADE)}, d) * smoothstep(0.0, ${f(FADE_FAR)}, p.y - ${f(Z0)});
}
`;

// The sun on the meadow. The shadow map ends within the shadows of the trees; beyond it the shade is where the way to
// the sun leads through a crown.
const MEADOW = `
float meadowSun(vec3 world, vec3 n) {
  vec2 c = abs((uLightViewProj * vec4(world, 1.0)).xy);
  float shade = smoothstep(0.62, 0.95, sheltered(world.xz + uLightDir.xz * 1.5));

  return mix(shadowAt(world, n), shade, smoothstep(0.8, 0.98, max(c.x, c.y)));
}
`;

// The same for the blades of the grass, which are lit at their vertices: from four places in the shadow map.
const SUNLIT = `
uniform sampler2DShadow uShadowMap;

float sunlit(vec3 world) {
  vec3 c = (uLightViewProj * vec4(world, 1.0)).xyz;
  vec3 q = c * 0.5 + vec3(0.5, 0.5, 0.5 - uShadow.y);
  vec2 r = vec2(2.6, 1.1) * uShadow.x;
  float side = max(abs(c.x), abs(c.y));
  float shade = smoothstep(0.62, 0.95, sheltered(world.xz + uLightDir.xz * 1.5));

  if (uShadow.z < 0.5 || side > 0.98) {
    return shade;
  }

  return mix(0.25 * (texture(uShadowMap, vec3(q.xy + r, q.z)) + texture(uShadowMap, vec3(q.xy - r, q.z))
    + texture(uShadowMap, vec3(q.xy + r.yx * vec2(1.0, -1.0), q.z)) + texture(uShadowMap, vec3(q.xy - r.yx * vec2(1.0, -1.0), q.z))),
    shade, smoothstep(0.8, 0.98, side));
}
`;

const GROUND_VERTEX = `
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
out vec3 vWorld;
out vec3 vNormal;

void main() {
  vWorld = aPosition;
  vNormal = aNormal;
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(aPosition, 1.0);
#else
  gl_Position = uViewProj * vec4(aPosition, 1.0);
#endif
}
`;

// The ground: turf (meadow.js), worn where the four wait and walk so that the earth shows between its blades, first where
// they are low; towards the water it frays into earth, and that into sand and gravel, darker and glossy where wet.
const GROUND_FRAGMENT = `
in vec3 vWorld;
in vec3 vNormal;
uniform vec3 uSoil;
uniform vec3 uMud;
uniform vec3 uSand;
uniform vec3 uStone;
uniform vec4 uWorn[12];
${NOISE}${TURF}
${GROUND}${MEADOW}
// Pebbles strewn on the ground, a grid of them: how far p is inside the nearest (1 its middle, 0 its edge, less than 0 outside
// it), its number, its slope.
vec4 pebbles(vec2 p) {
  vec4 best = vec4(-9.0, 0.0, 0.0, 0.0);

  for (int k = 0; k < 9; k++) {
    vec2 c = floor(p) + vec2(k % 3 - 1, k / 3 - 1);
    vec3 own = vec3(hash(c), hash(c + 17.3), hash(c + 41.7));
    vec2 d = p - c - 0.2 - 0.6 * own.xy;
    vec2 way = vec2(cos(own.z * 6.283), sin(own.z * 6.283));
    float size = 0.2 + 0.4 * own.x * own.z + 0.12 * own.y;
    vec2 q = vec2(dot(d, way), 1.4 * dot(d, vec2(-way.y, way.x))) / size;
    float inside = 1.0 - dot(q, q);

    best = inside > best.x ? vec4(inside, own.y, d / size) : best;
  }

  return best;
}

void main() {
  vec3 smoothly = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);
  vec2 p = vWorld.xz;
  float above = vWorld.y - ${f(LEVEL)};
  float pixel = max(length(dFdx(p)), length(dFdy(p)));
  float crumbs = noise(p * 24.0) * 0.3 + noise(p * 67.0) * 0.4 + mix(noise(p * 151.0), 0.5, smoothstep(0.2, 0.6, pixel * 151.0)) * 0.3;
  float ragged = 0.03 * (noise(p * 7.0) - 0.5) + 0.03 * (noise(p * 23.0) - 0.5);
  Turf grass = turf(p, sward(p));
  // How bare the ground is.
  float bare = smoothstep(0.2, 0.6, 1.0 - smoothly.y);

  for (int i = 0; i < 12; i++) {
    vec4 w = uWorn[i];

    bare = max(bare, w.w * (1.0 - smoothstep(w.z * 0.35, w.z, length(p - w.xy))));
  }

  bare = max(bare, 1.0 - smoothstep(0.02, 0.085, above + ragged));

  float grown = smoothstep(-0.14, 0.14, grass.light * 0.75 + 0.12 - 1.1 * bare + 0.25 * (crumbs - 0.5));
  // The earth, and the sand and the gravel at the water.
  float beach = 1.0 - smoothstep(0.015, 0.05, above + 0.7 * ragged);
  vec3 earth = mix(mix(uSoil, uMud, 0.35 + 0.4 * noise(p * 5.0)), uSand * vec3(0.8, 0.77, 0.72), beach) * (0.5 + 0.85 * crumbs);
  vec3 n = smoothly;

  if (above < 0.14 && grown < 0.99) {
    // (Gravel finer than the pixels is only its mean.)
    vec4 fine = pebbles(p * 83.0 + 7.0);
    vec4 coarse = pebbles(p * 34.0);
    float strewn = noise(p * 4.3 + 9.0);

    earth *= 1.0 - 0.35 * strewn;

    for (int k = 0; k < 2; k++) {
      vec4 one = k == 0 ? fine : coarse;
      float sharp = pixel * (k == 0 ? 83.0 : 34.0);
      float strong = step(one.y, k == 0 ? 0.45 + 0.5 * strewn : 0.2 + 0.6 * strewn) * (1.0 - 0.75 * smoothstep(0.25, 0.6, sharp));
      float there = strong * smoothstep(-2.0 * sharp, max(0.1, 2.0 * sharp), one.x);
      vec3 rock = mix(uStone, uSand, 0.6 * fract(one.y * 7.3)) * mix(0.4, 1.15, fract(one.y * 13.7));

      // (In the shade at its foot; on it the light changes from side to side.)
      earth *= 1.0 - 0.5 * strong * smoothstep(-1.1, 0.0, one.x);
      earth = mix(earth, rock * (0.8 + 0.4 * crumbs) * mix(0.55, 1.0, smoothstep(0.0, 0.5, one.x)), there);
      n = normalize(n + vec3(one.z, 0.0, one.w) * 1.5 * there);
    }
  }

  float wet = 1.0 - smoothstep(0.004, 0.03, above + 0.3 * ragged);
  Material m;

  m.albedo = mix(earth * mix(1.0, 0.55, wet), grass.albedo, grown);
  m.roughness = mix(mix(0.92, 0.3, wet), 0.8, grown);
  m.metalness = 0.0;
  m.emissive = vec3(0.0);
  m.ao = sheltered(p) * mix(1.0, 0.45 + 0.5 * min(grass.light, 1.0), grown);
  mirrored = mix(0.7, 0.3, grown);
  n = normalize(mix(n, vec3(smoothly.x, 0.0, smoothly.z) + grass.n, grown));
  writeColor(mix(uFog.rgb, shade(m, vWorld, n, v, meadowSun(vWorld, smoothly)), edgeFade(p)), 1.0);
}
`;

// A reed: a tapered strip, bent by its own lean and by gusts of wind that travel downstream.
const REED_VERTEX = `
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aBlade;
layout(location = 4) in vec4 aVary;
uniform float uTime;
uniform float uWind;
uniform float uLean;
${GROUND}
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
  vec3 lean = vec3(sin(aVary.z), 0.0, cos(aVary.z)) * uLean + vec3(0.0, 0.0, gust * uWind);
  vec3 base = vec3(aBlade.x, ground(aBlade.xy) - 0.004, aBlade.y);
  vec3 world = base + tangent * (aPosition.x * aVary.w * (1.0 - 0.88 * h)) + vec3(0.0, h * aBlade.z, 0.0) + lean * bend;

  world.y -= dot(lean, lean) * bend * 0.3;
  vWorld = world;
  vNormal = normalize(vec3(s, 0.9, c));
  vHeight = h;
  vShade = aVary.y;
  gl_Position = uViewProj * vec4(world, 1.0);
}
`;

const REED_FRAGMENT = `
in vec3 vWorld;
in vec3 vNormal;
in float vHeight;
flat in float vShade;
uniform vec3 uBase;
uniform vec3 uTip;
uniform vec3 uDry;
${GROUND}${MEADOW}
void main() {
  vec3 n = normalize(vNormal);

  if (!gl_FrontFacing) {
    n = vec3(-n.x, n.y, -n.z);
  }

  vec3 v = normalize(uCamera.xyz - vWorld);
  vec3 tip = mix(uTip, uDry, smoothstep(0.72, 1.0, vShade) * 0.7);
  Material m;

  m.albedo = mix(uBase, tip, vHeight) * (0.82 + 0.36 * vShade);
  m.roughness = 0.6;
  m.metalness = 0.0;
  m.emissive = vec3(0.0);
  m.ao = mix(0.5, 1.0, vHeight) * sheltered(vWorld.xz);

  float shadow = meadowSun(vWorld, n);
  vec3 color = shade(m, vWorld, n, v, shadow);

  // Light through the blade towards its tip.
  color += m.albedo * max(dot(-v, uLightDir.xyz), 0.0) * vHeight * 0.35 * uLightColor.rgb * uLightDir.w * shadow;
  writeColor(mix(uFog.rgb, color, edgeFade(vWorld.xz)), 1.0);
}
`;

// One step of the waves: the wave equation on the grid (the height now and a step before in r and g), carried
// downstream, damped, absorbed at the ends of the river and reflected at its shores (where the ground stands above
// the water, the surface is held still), with the sources of the step added: the boat's wake and oars, those who
// board and leave, the fish, the reader's pointer. Foam (in b) is left where the water is disturbed; it drifts with
// the current, spreads a little and fades.
const STEP_FRAGMENT = `${HEADER}
uniform sampler2D uState;
uniform vec2 uTexel;
uniform float uFlow;
uniform vec4 uSource[${SOURCES}];
${GROUND}
in vec2 vUv;
out vec4 outColor;

void main() {
  vec2 uv = vUv - vec2(0.0, uFlow);
  vec4 now = texture(uState, uv);
  vec4 l = texture(uState, uv - vec2(uTexel.x, 0.0));
  vec4 r = texture(uState, uv + vec2(uTexel.x, 0.0));
  vec4 d = texture(uState, uv - vec2(0.0, uTexel.y));
  vec4 u = texture(uState, uv + vec2(0.0, uTexel.y));
  float next = (2.0 * now.r - now.g + 0.42 * (l.r + r.r + d.r + u.r - 4.0 * now.r)) * 0.992;
  float foam = mix(now.b, (l.b + r.b + d.b + u.b) * 0.25, 0.12) * 0.992;

  next *= smoothstep(0.0, 0.04, vUv.y) * smoothstep(1.0, 0.96, vUv.y);

  for (int i = 0; i < ${SOURCES}; i++) {
    vec4 s = uSource[i];

    if (s.w != 0.0) {
      vec2 delta = (vUv - s.xy) / uTexel;
      float spot = exp(-dot(delta, delta) / (s.z * s.z));

      next += s.w * spot;
      foam += abs(s.w) * 55.0 * spot;
    }
  }

  vec2 world = vec2(mix(${f(-SX)}, ${f(SX)}, vUv.x), mix(${f(Z0)}, ${f(Z1)}, vUv.y));
  float wet = 1.0 - step(${f(LEVEL - 0.003)}, ground(world));

  outColor = vec4(next * wet, now.r * wet, min(foam, 1.0) * wet, 1.0);
}
`;

// The caustics: a fine grid over the water, each point's light (the key light) refracted through the simulated
// surface down to the bed, and once more through a flat surface; each cell of the grid lands somewhere on the bed,
// brighter as it lands smaller (the ratio of its areas before and after, from the derivatives across the target's
// pixels), and the cells add up where the light is focused.
const CAUSTICS_VERTEX = `
layout(location = 0) in vec3 aPosition;
uniform sampler2D uWaves;
uniform vec2 uTexel;
uniform float uTime;
${GROUND}
${FINE_WAVES}
out vec3 vBefore;
out vec3 vAfter;

vec3 bed(vec3 p, vec3 r) {
  float t = max(p.y - ground(p.xz), 0.0) / max(-r.y, 0.2);

  for (int i = 0; i < 3; i++) {
    vec3 q = p + r * t;

    t = max(t - (q.y - ground(q.xz)) / max(-r.y, 0.2), 0.0);
  }

  return p + r * t;
}

void main() {
  vec2 uv = aPosition.xz * 0.5 + 0.5;
  vec3 p = vec3(mix(${f(-SX)}, ${f(SX)}, uv.x), ${f(LEVEL)}, mix(${f(Z0)}, ${f(Z1)}, uv.y));
  float h = texture(uWaves, uv).r * ${f(WAVE_HEIGHT)};
  vec2 slope = vec2(texture(uWaves, uv + vec2(uTexel.x, 0.0)).r - texture(uWaves, uv - vec2(uTexel.x, 0.0)).r,
    texture(uWaves, uv + vec2(0.0, uTexel.y)).r - texture(uWaves, uv - vec2(0.0, uTexel.y)).r) * ${f(WAVE_HEIGHT)} / (2.0 * ${SIM_TEXEL});

  slope += fineWaves(p.xz, uTime, 1.0);

  vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y));
  vec3 light = -uLightDir.xyz;

  vBefore = bed(p, refract(light, vec3(0.0, 1.0, 0.0), 0.75));
  vAfter = bed(p + vec3(0.0, h, 0.0), refract(light, n, 0.75));
  gl_Position = vec4(waterUv(vAfter.xz) * 2.0 - 1.0, 0.0, 1.0);
}
`;

const CAUSTICS_FRAGMENT = `
in vec3 vBefore;
in vec3 vAfter;
out vec4 outColor;

void main() {
  float before = length(dFdx(vBefore)) * length(dFdy(vBefore));
  float after = length(dFdx(vAfter)) * length(dFdy(vAfter));

  outColor = vec4(clamp(before / max(after, 1e-12), 0.0, ${CAUSTIC_SCALE.toFixed(1)}) / ${CAUSTIC_SCALE.toFixed(1)}, 0.0, 0.0, 1.0);
}
`;

const WATER_VERTEX = `
layout(location = 0) in vec3 aPosition;
uniform sampler2D uWaves;
uniform float uHasWaves;
out vec3 vWorld;
out vec2 vUv;

void main() {
  vec2 uv = aPosition.xz * 0.5 + 0.5;
  vec3 world = vec3(mix(${f(-SX)}, ${f(SX)}, uv.x), ${f(LEVEL)}, mix(${f(Z0)}, ${f(Z1)}, uv.y));

  world.y += texture(uWaves, uv).r * ${f(WAVE_HEIGHT)} * uHasWaves;
  vWorld = world;
  vUv = uv;
  gl_Position = uViewProj * vec4(world, 1.0);
}
`;

// The water as it is seen: the normal of the simulated surface and of finer waves; the scene reflected in it (the
// mirrored pass, bent by the waves; the sky where nothing is reflected) weighed by Fresnel's law against what is seen
// through it, the bed refracted and lit by the caustics, its light absorbed and scattered by the water; the sun's
// glints; foam at the shore, in the trail of what disturbed the water and on steep crests.
const WATER_FRAGMENT = `
in vec3 vWorld;
in vec2 vUv;
uniform sampler2D uReflection;
uniform sampler2D uCaustics;
uniform sampler2D uWaves;
uniform float uHasWaves;
uniform vec2 uTexel;
uniform vec4 uWater;
uniform vec3 uScatter;
uniform vec3 uAbsorb;
uniform vec3 uFoam;
uniform vec3 uSand;
uniform vec3 uMud;
uniform vec3 uStone;
uniform vec3 uWeed;
uniform vec3 uFirst;
${NOISE}
${GROUND}
${FINE_WAVES}
vec3 sky(vec3 r) {
  vec3 radiance = vec3(0.0);

  for (int i = 0; i < 5; i++) {
    radiance += sgFiltered(uEnv[2 * i], uEnv[2 * i + 1].rgb, r, 400.0);
  }

  return radiance;
}

// How far the ray from p along r goes in the water. (It makes more of the bed's slope than there is: towards a bank the
// water is deeper than the bed alone would have it, and away from one shallower.)
float march(vec3 p, vec3 r) {
  float t = max(p.y - ground(p.xz), 0.0) / max(-r.y, 0.15);

  for (int i = 0; i < 4; i++) {
    vec3 q = p + r * t;

    t = max(t - (q.y - ground(q.xz)) / max(-r.y, 0.15), 0.0);
  }

  return t;
}

// The riverbed: sand rippled across the current, mud at the edge, pebbles towards the banks, weed in the deep.
vec3 bedColor(vec2 p, float depth) {
  float ripples = sin(p.y * 46.0 + noise(p * 5.0) * 5.0) * 0.5 + 0.5;
  vec3 sand = uSand * (0.82 + 0.12 * ripples + 0.12 * noise(p * 90.0));
  float stones = smoothstep(0.55, 0.75, noise(p * 26.0)) * (1.0 - smoothstep(0.08, 0.25, depth));
  vec3 color = mix(sand, uStone * (0.7 + 0.5 * noise(p * 60.0)), stones);
  float weed = smoothstep(0.55, 0.8, noise(p * 3.0 + 11.0)) * smoothstep(0.12, 0.3, depth);

  color = mix(color, uWeed * (0.7 + 0.5 * noise(p * 40.0)), weed * 0.8);

  return mix(uMud * 0.6, color, smoothstep(0.0, 0.035, depth));
}

void main() {
  vec2 p = vWorld.xz;
  float t = uWater.x;
  vec2 g = fineWaves(p, t, 0.5);

  vec4 state = texture(uWaves, vUv);
  float steep = 0.0;

  if (uHasWaves > 0.0) {
    float l = texture(uWaves, vUv - vec2(uTexel.x, 0.0)).r;
    float r = texture(uWaves, vUv + vec2(uTexel.x, 0.0)).r;
    float d = texture(uWaves, vUv - vec2(0.0, uTexel.y)).r;
    float u = texture(uWaves, vUv + vec2(0.0, uTexel.y)).r;
    vec2 slope = vec2(r - l, u - d) * ${f(WAVE_HEIGHT)} / (2.0 * ${SIM_TEXEL});

    g += slope;
    steep = length(slope);
  }

  vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
  vec3 v = normalize(uCamera.xyz - vWorld);
  float fresnel = 0.02 + 0.98 * pow(1.0 - max(dot(n, v), 0.0), 5.0);
  vec3 reflected = sky(reflect(-v, n));

  if (uWater.y > 0.5) {
    vec4 mirrored = texture(uReflection, gl_FragCoord.xy * uViewport.zw + n.xz * 0.045);
    vec3 decoded = mirrored.rgb / max(1.0 - max(max(mirrored.r, mirrored.g), mirrored.b), 0.02);

    reflected = mix(reflected, decoded, mirrored.a);
  }

  vec3 ray = refract(-v, n, 0.75);
  float depthHere = vWorld.y - ground(p);
  // How deep it is under this point is worked out for an eye at the scene's home, wherever the reader has gone: the water
  // keeps its colours when they come nearer or walk round it.
  vec3 first = refract(-normalize(uFirst - vWorld), n, 0.75);
  float travel = march(vWorld, first) * max(-first.y, 0.15) / max(-ray.y, 0.15);
  vec3 bedPoint = vWorld + ray * travel;
  float depth = max(${f(LEVEL)} - bedPoint.y, 0.0);
  float caustic = uWater.z > 0.5 ? texture(uCaustics, waterUv(bedPoint.xz)).r * ${CAUSTIC_SCALE.toFixed(1)} : 1.0;
  vec3 L = uLightDir.xyz;
  vec3 sunlight = uLightColor.rgb * uLightDir.w * max(L.y, 0.0) * caustic * exp(-uAbsorb * depth / max(L.y, 0.3))
    * shadowAt(bedPoint, vec3(0.0, 1.0, 0.0));
  vec3 skylight = irradiance(vec3(0.0, 1.0, 0.0)) * exp(-uAbsorb * depth * 1.4);
  vec3 bed = bedColor(bedPoint.xz, depth) * (sunlight + skylight) / PI;
  vec3 scattered = uScatter * irradiance(vec3(0.0, 1.0, 0.0)) / PI * (1.0 - exp(-2.6 * travel));
  vec3 color = mix(bed * exp(-uAbsorb * travel) + scattered, reflected, fresnel);

  Material glint;

  glint.albedo = vec3(0.0);
  glint.roughness = 0.07;
  glint.metalness = 0.0;
  glint.emissive = vec3(0.0);
  glint.ao = 1.0;

  float shadow = shadowAt(vWorld, n);

  color += brdf(glint, n, v, L, uLightColor.rgb * uLightDir.w) * shadow;

  float churn = noise(vec2(p.x * 16.0, p.y * 9.0 - t * 0.9)) * 0.6 + noise(vec2(p.x * 37.0, p.y * 23.0 - t * 1.7)) * 0.4;
  float bubbles = noise(p * vec2(58.0, 42.0) + vec2(0.0, -t * 0.4)) * 0.6 + noise(p * 131.0) * 0.4;
  float foam = (1.0 - smoothstep(0.0, 0.006, depthHere + (churn - 0.5) * 0.006)) * 0.75;

  foam = max(foam, smoothstep(0.3, 0.75, state.b * 1.3 + (bubbles - 0.5) * 0.9) * 0.8 * smoothstep(0.02, 0.12, state.b));
  foam = max(foam, smoothstep(0.5, 1.0, steep) * 0.5);

  vec3 lit = (irradiance(vec3(0.0, 1.0, 0.0)) + uLightColor.rgb * uLightDir.w * max(L.y, 0.0) * shadow) / PI;

  writeColor(mix(uFog.rgb, mix(color, uFoam * lit, foam), edgeFade(p)), 1.0);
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
${GROUND}
out vec3 vWorld;
out vec3 vNormal;
out vec2 vLocal;
flat out int vPart;

void main() {
  vec3 p = aPosition * aPad.z * (aTag.x > 0.5 ? aFlower : 1.0);
  float yaw = aPad.w + 0.12 * sin(uTime * 0.45 + aPad.x * 7.0);
  float c = cos(yaw);
  float s = sin(yaw);
  vec2 uv = waterUv(aPad.xy);
  float h = texture(uWaves, uv).r * uHasWaves;
  vec2 slope = vec2(texture(uWaves, uv + vec2(uTexel.x, 0.0)).r - texture(uWaves, uv - vec2(uTexel.x, 0.0)).r,
    texture(uWaves, uv + vec2(0.0, uTexel.y)).r - texture(uWaves, uv - vec2(0.0, uTexel.y)).r)
    * ${f(WAVE_HEIGHT)} / (2.0 * ${SIM_TEXEL}) * uHasWaves;
  vec3 n = vec3(c * aNormal.x + s * aNormal.z, aNormal.y, -s * aNormal.x + c * aNormal.z);

  p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  p.y += dot(slope, p.xz);
  n = normalize(n - vec3(slope.x, 0.0, slope.y) * n.y);

  vec3 world = vec3(aPad.x, ${f(LEVEL)} + h * ${f(WAVE_HEIGHT)} + 0.006, aPad.y) + p;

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

// The parts of a pose that only a losing move has, at rest.
const CALM = {
  prowl: 0, lunge: 0, jaws: 0, shake: 0, sniff: 0, notice: 0, graze: 0, low: 0, gape: 0, tug: 0, chew: 0, startle: 0, away: 1, buckle: 0,
  fall: 0, slump: 0, aside: 0, sunk: 0, grief: 0, aim: 0, reach: 0, height: 0,
};

// A blade of grass: a strip in 3 segments, x across (-1 to 1) and y along (0 to 1).
function bladeMesh() {
  const positions = [-1, 0, 0, 1, 0, 0, -0.8, 0.34, 0, 0.8, 0.34, 0, -0.52, 0.68, 0, 0.52, 0.68, 0, 0, 1, 0];
  const normals = positions.map((v, i) => (i % 3 === 2 ? 1 : 0));
  const indices = [0, 1, 2, 2, 1, 3, 2, 3, 4, 4, 3, 5, 4, 5, 6];

  return { positions: new Float32Array(positions), normals: new Float32Array(normals), indices: new Uint16Array(indices), extra: null };
}

const easeInOut = t => t * t * (3 - 2 * t);
const clamp01 = t => Math.min(1, Math.max(0, t));

// --- The scene -------------------------------------------------------------------------------------------------------

// What it is made of: the models of its characters, made when the site was built (scripts/models.mjs), their hair, the trees
// and bushes, and what stands along the river.
export async function load() {
  const files = await Promise.all([wolf, goat, cabbage, man].map(fetchModel));

  return unhurried(function* prepare() {
    const w = yield* meshOf(files[0]);
    const g = yield* meshOf(files[1]);
    const c = yield* meshOf(files[2]);
    const farmer = yield* meshOf(files[3]);

    return {
      w: [w, yield* WOLF.coat(w, 36000)],
      g: [g, yield* GOAT.coat(g, 36000)],
      c: [c],
      farmer: [farmer, yield* FARMER.coat(farmer)],
      plants: yield* growPlants(),
      banks: yield* RIVERSIDE.meshes(SCENERY),
    };
  }());
}

export default function createRiverScene(engine, init, made) {
  const { gl } = engine;
  const figures = {
    w: WOLF.create(engine, ...made.w),
    g: GOAT.create(engine, ...made.g),
    c: CABBAGE.create(engine, ...made.c),
  };
  const farmer = FARMER.create(engine, ...made.farmer);
  const boat = createFigure(engine, BOAT.mesh());
  const lid = createFigure(engine, BOAT.lid(), { mask: true });
  const oarMesh = OAR.mesh();
  // (A pair for the rowing station at the left end of the boat, and one for that at the right end.)
  const oars = [0, 1, 2, 3].map(() => createFigure(engine, oarMesh));
  const fish = createFigure(engine, FISH.mesh());
  const scenery = RIVERSIDE.create(engine, made.banks, LEVEL);
  const grove = createGrove(engine, { trees: SCENERY.grove, bushes: SCENERY.bushes }, made.plants);
  // The heightmap's data: at each point of the grid the ground's height and the light that the trees and bushes let through.
  const land = new Float32Array(HEIGHTS.length * 2);

  HEIGHTS.forEach((height, k) => {
    land[k * 2] = height;
    land[k * 2 + 1] = grove.shelter(X0 + ((X1 - X0) * (k % (GX + 1))) / GX, Z0 + ((Z1 - Z0) * Math.floor(k / (GX + 1))) / GZ);
  });

  const all = [...Object.values(figures), farmer, boat, lid, ...oars, fish, ...scenery, grove];
  const tags = engine.text.batch(56);
  const tagDraw = { world: false, screenWidth: 1, screenHeight: 1, halo: new Float32Array(4), haloWidth: 0.2 };
  const tagColor = Object.fromEntries([...ITEMS, 'ink'].map(key => [key, new Float32Array(3)]));
  const water = new Float32Array(4);
  const sources = new Float32Array(SOURCES * 4);
  const worn = new Float32Array(12 * 4);
  const reeds = new Float32Array(REEDS * 8);
  const lilies = new Float32Array(LILIES.flat());
  const flies = new Float32Array(FLIES * 4);
  const random = seeded(23);
  // Where each of the four is now, which way it faces, and how it holds itself.
  const pose = Object.fromEntries(ITEMS.map(item => [item, {
    x: 0, y: 0, z: 0, yaw: 0, phase: 0, walk: 0, sit: 0, bend: 0, high: 0, jump: -1, holding: false, carried: false,
    stoop: null, lift: 0,
    // What a losing move brings (meal.js): stalking and biting, eating, being bitten and falling over, despair.
    ...CALM,
  }]));
  const canTake = { f: false, w: false, g: false, c: false, boat: false };
  const leap = { start: -10, x: 0, z: 0, heading: 0, splashed: true };
  const pointer = { x: 1e9, z: 1e9 };
  const c = {};
  let palette = (init && init.palette) || {};
  let state = (init && init.state) || 0;
  let crossing = null;
  // What the reader has done while a crossing was still being played, a move made or taken back, { next, back }: each has its
  // turn when the one before it is over.
  const queue = [];
  // What a losing move has led to (meal.js), and how far into it we are; null while nobody is being eaten. And whether the
  // goat's eyes are shut, as they are when it has fallen.
  let meal = null;
  let shut = false;
  let hops = null;
  let hovered = null;
  let boatX = side(state, 'f') ? DOCK_X : -DOCK_X;
  let boatY = LEVEL;
  let rowing = 0;
  // How far the oars that he rows with are out of the boat (0 they lie in it, 1 he rows).
  let oarsOut = 0;
  let stroke = 0;
  let rocked = -10;
  let time = 0;
  let owed = 0;
  let nextFish = 3;
  let pending = 0;
  let gpu = null;
  let sim = null;
  let caustics = null;
  let changed = true;

  engine.floor.height = LEVEL - DEPTH - 0.6;
  engine.floor.footprint = [0, 0, 0.01, 0.01];
  engine.floor.contact = 0;
  engine.floor.reach = 0.01;
  engine.floor.pool = 0.01;
  engine.floor.shadowReach = 0.01;
  engine.bounds.center = [0, 0.2, -0.3];
  engine.bounds.radius = 3.7;
  engine.reflection = { height: LEVEL };

  // The grass, the reeds and the fireflies, sown from a fixed seed: tufts over the meadow (long in one place and short in
  // another, low where the four wait and walk, sparse towards the water and in the mist), and taller ones at the feet of
  // the trees and bushes; reeds along the waterline (not in the boat's lane), and the fireflies' homes over the banks and
  // the river.
  const tufts = (function sow() {
    const r = seeded(11);
    const lots = [[], []];
    const tuft = (x, z, height, apart, lean, turn = r() * TAU, dry = 0) => {
      lots[Math.abs(x - centre(z)) < W + 0.36 ? 0 : 1].push(x, z, height, turn, r(), apart, lean, dry);
    };
    let k = 0;

    while (k < TUFTS) {
      const x = (r() - 0.5) * 8.6;
      const z = -4.4 + r() * 7.0;
      const above = groundHeight(x, z) - LEVEL;
      const low = trodden(x, z);
      const long = clamp01(1.4 * noise2(x * 1.3 + 4, z * 1.3) + 0.7 * noise2(x * 4.2, z * 4.2) - 0.55);

      if (above < 0.01 + 0.08 * noise2(x * 7, z * 7) || r() < 0.45 * low + (above < 0.09 ? 0.35 : 0) + (z < -2.6 ? 0.4 : 0)) {
        continue;
      }

      tuft(x, z, (0.03 + 0.034 * long + 0.008 * r()) * (1 - 0.68 * low), 0.012 + 0.022 * r(), 0.45 + 0.6 * r());
      k += 1;
    }

    // Where the four stand it is short and close, and their feet are in it.
    ITEMS.forEach(item => [-1, 1].forEach(s => {
      for (let i = 0; i < 90; i++) {
        const [a, far] = [r() * TAU, 0.21 * Math.sqrt(r())];

        tuft(s * SLOT[item][0] + Math.sin(a) * far, SLOT[item][1] + Math.cos(a) * far, 0.015 + 0.011 * r() + 0.04 * far, 0.014, 0.35 + 0.5 * r());
      }
    }));

    // Three of four stand at a tree and lean away from it; the others at a bush.
    const feet = [...SCENERY.grove, ...SCENERY.grove, ...SCENERY.grove, ...SCENERY.bushes];

    for (let i = 0; i < FEET; i++) {
      const [x, , z, size] = feet[i % feet.length];
      const a = r() * TAU;
      const out = r() ** 2;
      const far = size * (i % feet.length < 3 * SCENERY.grove.length ? 0.064 + 0.06 * out : 0.75 + 0.5 * out);

      tuft(x + Math.sin(a) * far, z + Math.cos(a) * far, 0.06 + (0.08 - 0.05 * out) * r(), 0.012, 0.5);
    }

    k = 0;

    while (k < REEDS) {
      const s = r() < 0.5 ? -1 : 1;
      const z = -2.8 + r() * 5.4;
      const x = centre(z) + s * (W - 0.05 + r() ** 1.5 * 0.17);

      if (Math.abs(z - BOAT_Z) < 0.62) {
        continue;
      }

      const o = k * 8;

      reeds[o] = x;
      reeds[o + 1] = z;
      reeds[o + 2] = 0.1 + r() * 0.15;
      reeds[o + 3] = r() * Math.PI;
      reeds[o + 4] = r();
      reeds[o + 5] = r();
      reeds[o + 6] = (s < 0 ? 1 : -1) * Math.PI / 2 + (r() - 0.5) * 1.3;
      reeds[o + 7] = 0.0028 + r() * 0.0025;
      k += 1;
    }

    for (let i = 0; i < FLIES; i++) {
      flies[i * 4] = (r() - 0.5) * 5.6;
      flies[i * 4 + 1] = -2.0 + r() * 3.6;
      flies[i * 4 + 2] = 0.12 + r() * 0.45;
      flies[i * 4 + 3] = r();
    }

    return lots.map(lot => new Float32Array(lot));
  }());
  const meadow = createMeadow(engine, { land: `${NOISE}${GROUND}${SUNLIT}`, tufts });

  // The worn ground: where each of the four waits on each bank, where they step into the boat, and the way between.
  [...ITEMS.flatMap(item => [-1, 1].map(s => [s * SLOT[item][0], SLOT[item][1], 0.17, 0.25])),
    [-EMBARK - 0.05, BOAT_Z, 0.26, 0.6], [EMBARK + 0.05, BOAT_Z, 0.26, 0.6]].forEach((w, i) => worn.set(w, i * 4));

  const colour = (key, fallback) => palette[key] || fallback;
  const lin = hex => linearRgb(hex, []);
  const mixed = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

  // The colours: the farmer's shirt and the boat from the page's palette (the colours of the 2D figure and of its
  // diagram), the rest natural; and the materials' detail.
  function theme() {
    const { colors, dark } = engine;
    const night = hex => lin(hex).map((v, i) => v * (dark ? [0.36, 0.52, 0.62][i] : 1));

    c.soil = lin(dark ? '#3a2b20' : '#7a5c3e');
    c.mud = lin(dark ? '#251c15' : '#4d3b2b');
    c.sand = lin(dark ? '#5f513d' : '#c2a87c');
    c.stone = lin(dark ? '#55524e' : '#8e8a84');
    c.weed = lin(dark ? '#16261a' : '#3e5a2e');
    c.reedBase = night('#3f5426');
    c.reedTip = night('#97a35c');
    c.reedDry = night('#c9b46a');
    c.scatter = lin(dark ? '#0d2b2c' : '#2f6058');
    c.absorb = [1.55, 0.62, 0.72];
    c.foam = dark ? [0.5, 0.56, 0.62] : [0.95, 0.97, 1.0];
    c.pad = dark ? [0.0351, 0.1584, 0.0414] : [0.0671, 0.239, 0.0328];
    c.petal = lin(dark ? '#f1dbe6' : '#fff0f5').map(v => v * (dark ? 0.8 : 1));
    c.heart = lin('#f3c63c');
    c.red = lin(colors.red);
    c.warm = lin(colors.yellow);
    c.ink = lin(dark ? colors.text : colors.ink);
    c.item = Object.fromEntries(ITEMS.map(item => [item, lin(colour(item, '#888888'))]));

    WOLF.dress(figures.w, dark);
    GOAT.dress(figures.g, dark, shut);
    CABBAGE.dress(figures.c, dark);

    // (The farmer's shirt is a rust red that leans towards his colour.)
    FARMER.dress(farmer, dark, mixed([0.42, 0.08, 0.02], c.item.f, 0.35));

    // The boat: painted planks outside, bare wood inside, dark trim, iron oarlocks; the oars of ash.
    boat.material(0, { color: lin(colour('boat', dark ? '#d98a12' : '#9a4a12')), roughness: 0.42, detail: [1, 14, 0.0005, 0] });
    boat.material(1, { color: lin(dark ? '#8a613d' : '#b58552'), roughness: 0.75, detail: [1, 14, 0.0005, 0] });
    boat.material(2, { color: lin(dark ? '#7a5636' : '#a87a4b'), roughness: 0.8, detail: [1, 9, 0.0006, 1] });
    boat.material(3, { color: lin('#4a3222'), roughness: 0.55, detail: [1, 30, 0.0004, 2] });
    boat.material(4, { color: lin('#3a3a3c'), roughness: 0.35, metalness: 1 });
    boat.material(5, { color: lin('#4a3222'), roughness: 0.55, detail: [1, 30, 0.0004, 3] });
    boat.material(6, { color: lin(dark ? '#8a613d' : '#b58552'), roughness: 0.7, detail: [1, 14, 0.0005, 4] });
    oars.forEach(oar => {
      oar.material(0, { color: lin(dark ? '#a98458' : '#cfa877'), roughness: 0.6, detail: [1, 24, 0.0004, 4] });
      oar.material(1, { color: lin('#3b2a1d'), roughness: 0.5, detail: [2, 40, 0.0008, 0] });
    });

    fish.material(0, { color: lin('#4b6a5c'), roughness: 0.3, metalness: 0.3 });
    fish.material(1, { color: lin('#e3e8e6'), roughness: 0.22, metalness: 0.6 });
    fish.material(2, { color: lin('#d27a40'), roughness: 0.5, translucency: 0.5 });
    fish.material(3, { color: lin('#101012'), roughness: 0.1 });

    scenery.forEach(figure => RIVERSIDE.dress(figure, dark));
    grove.dress(dark);
    meadow.dress(dark);

    const rim = dark ? [0.05, 0.08, 0.16] : [0, 0, 0];

    all.forEach(figure => figure.rim.set(rim));
    figures.c.rim.fill(0);
    srgbRgb(dark ? colors.surface : colors.surface2, tagDraw.halo);
    tagDraw.halo[3] = 0.92;
    ITEMS.forEach(item => srgbRgb(colour(item, '#888888'), tagColor[item]));
    srgbRgb(dark ? colors.text : colors.ink, tagColor.ink);
    engine.fog = dark ? 0.02 : 0;
    changed = true;
  }

  // The joints' pivots and axes, which do not change.
  function rig() {
    const set = (figure, joints, names) => names.forEach((name, k) => {
      const [px, py, pz, ax, ay, az] = joints[name];

      figure.joint(k + 1, px, py, pz, ax, ay, az, 0);
    });

    set(fish, FISH.joints, ['tail']);
  }

  // Where one of the four waits on bank s, and which way it faces there: towards the water and a little towards the
  // reader.
  const slotOf = (item, s) => [s * SLOT[item][0], SLOT[item][1]];
  const restYaw = s => (s < 0 ? 1.2 : -1.2);
  const deckY = () => boatY + DECK;
  // Facing along the boat: towards +x (1) or -x (-1).
  const along = direction => (direction * Math.PI) / 2;
  const wrap = a => a - TAU * Math.round(a / TAU);

  // Where the boat is at u seconds into the crossing (it lies at its bank before and after the rowing): it gathers
  // way over the first strokes and glides in at the end, surging a little as each stroke pulls.
  function boatAt(u) {
    if (!crossing) {
      return (side(state, 'f') ? 1 : -1) * DOCK_X;
    }

    const a = clamp01((u - crossing.rowStart) / (crossing.rowEnd - crossing.rowStart));
    const surge = 0.016 * Math.sin(Math.PI * a) * Math.sin(STROKE * (u - crossing.rowStart));

    return crossing.from * DOCK_X + (crossing.to - crossing.from) * DOCK_X * clamp01(easeInOut(a) + surge);
  }

  // A crossing's plan: for each of those who cross, its segments in time (seconds from the crossing's start), in
  // places { ground: [x, z] } or { boat: x } (metres along the boat from its middle). Segments: wait; walk (from one
  // place to another, on the ground or in the boat, stepping high over a thwart); step (the farmer's, from the bank
  // down into the boat or up out of it); jump (an animal's: from the bank into the boat, over a thwart, out); turn (on
  // the spot); sit and stand (on the thwart); bend (the farmer stooping to lift the cabbage or to set it down); ride
  // (in the boat as it crosses); carried and rest (the cabbage). The farmer rows from the end of the boat nearer the
  // bank they leave, facing it, as one rows; an animal stands at the far end, looking where it goes, well clear of
  // him: it leaps in over his thwart and hops over the other one, and leaps out first. While the search plays its
  // path, they only hop in, cross and hop out.
  function planCrossing(from, movers, quick) {
    const s = from;
    const to = -from;
    const cargo = movers.find(item => item !== 'f') || null;
    const animal = cargo && cargo !== 'c' ? cargo : null;
    const holding = cargo === 'c';
    const plan = {};
    const clock = {};
    const walked = {};
    const facing = {};
    const landings = [];
    const ground = p => ({ ground: p });
    const boat = x => ({ boat: x });
    const embark = sign => ground([sign * EMBARK, BOAT_Z]);
    const spring = sign => ground([sign * SPRING, BOAT_Z]);
    const yawTo = (a, b) => Math.atan2(b[0] - a[0], b[1] - a[1]);
    const add = (item, kind, length, extra = {}) => {
      const t0 = clock[item] || 0;
      const segment = { t0, t1: t0 + length, kind, phase: walked[item] || 0, faced: facing[item] ?? restYaw(s), ...extra };

      (plan[item] = plan[item] || []).push(segment);
      clock[item] = segment.t1;
      // (Into the boat, along it and out of it they face the way they cross.)
      facing[item] = segment.yaw ?? (kind === 'turn' ? segment.to : along(-s));

      return segment;
    };
    const span = (a, b) => (a.ground ? Math.hypot(b.ground[0] - a.ground[0], b.ground[1] - a.ground[1]) : Math.abs(b.boat - a.boat) * M);
    const lasts = (distance, speed) => Math.max(2 * RAMP, distance / speed + RAMP);
    // A walk, on the ground from wherever they face to the way they go (`face`: how they end up facing, if not so). An
    // animal's legs go round as far as it goes; the farmer takes whole steps, from standing with his feet side by side to
    // standing so again.
    const walk = (item, a, b, speed, extra) => {
      const distance = span(a, b);
      const steps = item === 'f' ? Math.max(1, Math.ceil(distance / (STRIDE.f / 2) - 0.12)) : 0;
      const round = steps ? steps * Math.PI : (distance / STRIDE[item]) * TAU;
      const yaw = a.ground ? yawTo(a.ground, b.ground) : along(Math.sign(b.boat - a.boat));
      const segment = add(item, 'walk', lasts(distance, speed), {
        from: a, to: b, way: yaw, round, wide: steps ? Math.min(1, distance / (steps * STRIDE.f / 2)) : 1, phase: walked[item] ?? (steps ? Math.PI / 2 : 0), ...extra,
      });

      facing[item] = segment.face ?? yaw;
      walked[item] = segment.phase + round;

      return segment;
    };
    // Where the farmer stops to stoop for the cabbage at `spot`, coming from `origin`: just short of it.
    const before = (spot, origin) => {
      const d = Math.hypot(origin[0] - spot[0], origin[1] - spot[1]) || 1;

      return [spot[0] + ((origin[0] - spot[0]) / d) * REACH_DOWN, spot[1] + ((origin[1] - spot[1]) / d) * REACH_DOWN];
    };
    const seat = s * ROWING.seat;
    const stand = s * (ROWING.seat + FEET_OUT[0]);
    const stoop = s * 0.12;

    if (quick) {
      const { hop, row } = QUICK;

      movers.forEach(item => {
        const at = item === 'f' ? seat : item === 'c' ? -s * ROWING.cabbage : -s * ROWING.cargo;
        const yaw = item === 'f' ? along(s) : along(-s);

        add(item, 'hop', hop, { from: ground(slotOf(item, s)), to: boat(at), yaw });
        add(item, 'ride', row, { at: boat(at), yaw, seated: item === 'f' });
        add(item, 'hop', hop, { from: boat(at), to: ground(slotOf(item, to)), yaw: restYaw(to) });
      });

      return {
        plan, rowStart: hop, rowEnd: hop + row, putOut: hop, ship: hop, arrives: 2 * hop + row, end: 2 * hop + row, landings: [hop, hop + row], from,
      };
    }

    // Down to the boat: the animal first (it leaps in over the rower's thwart and hops over the other to the far
    // end), the farmer after it, well clear of it; or the farmer alone, fetching the cabbage on his way if it is his cargo.
    let fromF = slotOf('f', s);

    if (animal) {
      walk(animal, ground(slotOf(animal, s)), spring(s), SPEED[animal], { face: along(-s) });

      const leap = add(animal, 'jump', JUMP, { from: spring(s), to: boat(s * 0.22) });

      add(animal, 'jump', HOP_OVER, { from: boat(s * 0.22), to: boat(-s * ROWING.cargo) });
      landings.push(leap.t1, clock[animal]);

      const lead = leap.t1 + 0.65 - lasts(span(ground(fromF), embark(s)), SPEED.f);

      if (lead > 0) {
        add('f', 'wait', lead, { at: ground(fromF), yaw: restYaw(s) });
      }
    } else if (holding) {
      const spot = slotOf('c', s);
      const stop = before(spot, fromF);

      walk('f', ground(fromF), ground(stop), SPEED.f);
      add('f', 'bend', BEND, { at: ground(stop), yaw: yawTo(stop, spot), act: 'lift', spot: ground(spot) });
      fromF = stop;
    }

    walk('f', ground(fromF), embark(s), SPEED.f, { holding, face: along(-s) });

    // Into the boat: a step over its end, down from the bank, along it to the thwart, round to face the bank, and down onto
    // the thwart. With the cabbage, he first carries it past his thwart and sets it down behind his seat.
    const stepIn = add('f', 'step', STEP, { from: embark(s), to: boat(s * ROWING.near), holding });

    landings.push(stepIn.t0 + 0.5 * STEP);

    if (holding) {
      walk('f', boat(s * ROWING.near), boat(stoop), SPEED.boat, { holding });
      add('f', 'bend', BEND, { at: boat(stoop), yaw: along(-s), act: 'set', spot: boat(-s * ROWING.cabbage) });
      add('f', 'turn', TURN, { at: boat(stoop), from: along(-s), to: along(s) });
      walk('f', boat(stoop), boat(stand), SPEED.boat);
    } else {
      walk('f', boat(s * ROWING.near), boat(stand), SPEED.boat);
      add('f', 'turn', TURN, { at: boat(stand), from: along(-s), to: along(s) });
    }

    add('f', 'sit', SIT, { from: boat(stand), to: boat(seat), yaw: along(s) });

    // Across: he puts the oars out and rows, and as the boat touches the bank he ships them.
    const rowStart = clock.f + OARS_OUT;
    const rowEnd = rowStart + ROW;
    const out = rowEnd + 0.05;

    add('f', 'ride', rowEnd + OARS_IN * 0.85 - clock.f, { at: boat(seat), yaw: along(s), seated: true });

    if (animal) {
      add(animal, 'ride', out - clock[animal], { at: boat(-s * ROWING.cargo), yaw: along(-s) });

      // Out: the animal leaps onto the bank and goes to its place.
      const leap = add(animal, 'jump', JUMP, { from: boat(-s * ROWING.cargo), to: spring(to) });

      landings.push(leap.t0);
      walk(animal, spring(to), ground(slotOf(animal, to)), SPEED[animal]);
      add(animal, 'turn', TURN * 0.6, { at: ground(slotOf(animal, to)), from: yawTo(spring(to).ground, slotOf(animal, to)), to: restYaw(to) });
    }

    // The farmer stands, turns, walks to the far end of the boat over both thwarts (taking up the cabbage on the
    // way), steps out onto the bank, sets the cabbage down at its place and goes to his own.
    add('f', 'stand', STAND, { from: boat(seat), to: boat(stand), yaw: along(s) });
    add('f', 'turn', TURN, { at: boat(stand), from: along(s), to: along(-s) });

    if (holding) {
      walk('f', boat(stand), boat(stoop), SPEED.boat);
      add('f', 'bend', BEND, { at: boat(stoop), yaw: along(-s), act: 'lift', spot: boat(-s * ROWING.cabbage) });
      walk('f', boat(stoop), boat(-s * ROWING.near), SPEED.boat, { holding });
    } else {
      walk('f', boat(stand), boat(-s * ROWING.near), SPEED.boat);
    }

    const stepOut = add('f', 'step', STEP, { from: boat(-s * ROWING.near), to: embark(to), holding });
    let toF = embark(to).ground;

    landings.push(stepOut.t0 + 0.5 * STEP);

    if (holding) {
      const spot = slotOf('c', to);
      const stop = before(spot, toF);

      walk('f', ground(toF), ground(stop), SPEED.f, { holding });
      add('f', 'bend', BEND, { at: ground(stop), yaw: yawTo(stop, spot), act: 'set', spot: ground(spot) });
      toF = stop;
    }

    walk('f', ground(toF), ground(slotOf('f', to)), SPEED.f);
    add('f', 'turn', TURN * 0.6, { at: ground(slotOf('f', to)), from: yawTo(toF, slotOf('f', to)), to: restYaw(to) });

    // The cabbage: on the ground, in his hands from the moment he lifts it, in the boat where he set it down, and so
    // on (each change at the bottom of his stoop).
    if (holding) {
      const stoops = plan.f.filter(segment => segment.kind === 'bend');
      const bends = stoops.map(segment => (segment.t0 + segment.t1) / 2);
      const spots = [ground(slotOf('c', s)), boat(-s * ROWING.cabbage), ground(slotOf('c', to))];
      // How it is turned in his hands as he lifts it, and as he sets it down over there.
      const [first, last] = [restYaw(s) - stoops[0].yaw, restYaw(to) - stoops[3].yaw];

      plan.c = [
        { t0: 0, t1: bends[0], kind: 'rest', at: spots[0], yaw: restYaw(s) },
        { t0: bends[0], t1: bends[1], kind: 'carried', from: first, to: first },
        { t0: bends[1], t1: bends[2], kind: 'rest', at: spots[1], yaw: along(-s) + first },
        { t0: bends[2], t1: bends[3], kind: 'carried', from: first, to: last },
        { t0: bends[3], t1: bends[3] + 0.01, kind: 'rest', at: spots[2], yaw: restYaw(to) },
      ];
    }

    return {
      plan, rowStart, rowEnd, putOut: OARS_OUT, ship: OARS_IN, arrives: clock.f, end: Math.max(...Object.values(clock), out + 1), landings, from,
    };
  }

  const fromPoint = new Float32Array(3);
  const toPoint = new Float32Array(3);

  // Where a place is at u seconds into the crossing (into out: x, height of what one stands on, z).
  function placeAt(place, u, out) {
    if (place.ground) {
      out[0] = place.ground[0];
      out[2] = place.ground[1];
      out[1] = groundHeight(out[0], out[2]);
    } else {
      out[0] = boatAt(u) + place.boat * M;
      out[1] = deckY();
      out[2] = BOAT_Z;
    }

    return out;
  }

  // How much a man walking along the boat at x (metres) must lift his feet to step over a thwart.
  const overThwart = x => Math.max(0, 1 - Math.min(Math.abs(x - ROWING.seat), Math.abs(x + ROWING.seat)) / 0.3);

  // Where one of the four is at u seconds into the crossing, which way it faces, and how it holds itself.
  function follow(item, u) {
    const p = pose[item];
    const segments = crossing.plan[item];
    let segment = segments[segments.length - 1];

    for (let i = 0; i < segments.length; i++) {
      if (u < segments[i].t1) {
        segment = segments[i];
        break;
      }
    }

    const lasts = segment.t1 - segment.t0;
    const a = clamp01((u - segment.t0) / Math.max(1e-6, lasts));

    relax(p);

    if (u >= segment.t1 && segment === segments[segments.length - 1] && segment.kind !== 'ride') {
      // The crossing is over for this one: at its place on the other bank.
      const [x, z] = slotOf(item, crossing.to);

      p.x = x;
      p.z = z;
      p.y = groundHeight(x, z);
      p.yaw = restYaw(crossing.to);
      return;
    }

    switch (segment.kind) {
      case 'wait':
      case 'rest':
      case 'ride':
      case 'turn':
      case 'bend': {
        placeAt(segment.at, u, fromPoint);
        p.x = fromPoint[0];
        p.y = fromPoint[1];
        p.z = fromPoint[2];

        if (segment.kind === 'turn') {
          p.yaw = segment.from + wrap(segment.to - segment.from) * easeInOut(a);
          p.walk = 0.35 * Math.sin(Math.PI * a);
          p.phase = segment.phase + Math.PI * a;
        } else if (segment.yaw !== undefined) {
          p.yaw = segment.yaw;
        }

        if (segment.kind === 'ride') {
          p.sit = segment.seated ? 1 : 0;
        }

        if (segment.kind === 'bend') {
          p.bend = Math.sin(Math.PI * a);
          p.stoop = segment;
          p.holding = segment.act === 'lift' ? a >= 0.5 : a < 0.5;
          // (His hands are on it well before he lifts it, and let go of it only once it stands.)
          p.grasp = p.holding ? 1 : easeInOut(easeInOut(clamp01((segment.act === 'lift' ? a : 1 - a) / 0.46)));
        }

        break;
      }
      case 'step': {
        placeAt(segment.from, u, fromPoint);
        placeAt(segment.to, u, toPoint);

        // Over the end of the boat: its gunwale, on either side of the stem, in his metres from where he stands.
        const end = boatAt(u) + Math.sign(segment.from.boat || segment.to.boat) * RIM.at * M;
        const rise = (toPoint[1] - fromPoint[1]) / M;

        p.step = stepOver(a, {
          far: Math.abs(toPoint[0] - fromPoint[0]) / M,
          rise,
          rail: { at: Math.abs(end - fromPoint[0]) / M, high: (boatY - fromPoint[1]) / M + RIM.high },
          leg: [HIP, ANKLE, THIGH, SHIN],
        });
        // (How high he stands, before it or after it.)
        p.step.stands = a < 0.5 ? 0 : rise;
        p.poise = Math.sin(Math.PI * a);
        p.x = fromPoint[0] + Math.sign(toPoint[0] - fromPoint[0]) * p.step.hips * M;
        p.y = fromPoint[1];
        p.z = BOAT_Z;
        p.yaw = along(crossing.to);
        p.holding = Boolean(segment.holding);
        p.grasp = p.holding ? 1 : 0;
        break;
      }
      case 'walk': {
        placeAt(segment.from, u, fromPoint);
        placeAt(segment.to, u, toPoint);

        // Up to its speed, steadily on, and to a stand.
        const t = a * lasts;
        const left = lasts - t;
        const way = Math.min(t, RAMP) ** 2 / (2 * RAMP) + Math.max(0, Math.min(t, lasts - RAMP) - RAMP) + (RAMP ** 2 - Math.min(left, RAMP) ** 2) / (2 * RAMP);
        const gone = way / (lasts - RAMP);
        const veer = Math.min(VEER[item], lasts / 2);
        const turned = segment.faced + wrap(segment.way - segment.faced) * easeInOut(clamp01(t / veer));

        p.x = fromPoint[0] + (toPoint[0] - fromPoint[0]) * gone;
        p.z = fromPoint[2] + (toPoint[2] - fromPoint[2]) * gone;
        p.y = segment.from.ground ? groundHeight(p.x, p.z) : deckY();
        p.yaw = segment.face === undefined ? turned : turned + wrap(segment.face - turned) * easeInOut(clamp01(1 - left / veer));
        p.walk = segment.wide * easeInOut(clamp01(Math.min(t, left) / RAMP));
        p.phase = segment.phase + segment.round * gone;
        p.holding = Boolean(segment.holding);
        p.grasp = p.holding ? 1 : 0;

        if (segment.from.boat !== undefined && segment.to.boat !== undefined) {
          p.high = overThwart(segment.from.boat + (segment.to.boat - segment.from.boat) * gone);
        }

        break;
      }
      case 'sit':
      case 'stand': {
        // Down onto the thwart, or up from it: his feet stay where they are.
        const e = easeInOut(a);

        placeAt(segment.from, u, fromPoint);
        placeAt(segment.to, u, toPoint);
        p.x = fromPoint[0] + (toPoint[0] - fromPoint[0]) * e;
        p.y = fromPoint[1];
        p.z = fromPoint[2];
        p.yaw = segment.yaw;
        p.sit = segment.kind === 'sit' ? e : 1 - e;
        break;
      }
      case 'jump':
      case 'hop': {
        placeAt(segment.from, u, fromPoint);
        placeAt(segment.to, u, toPoint);

        const j = jump(a);
        const reach = Math.hypot(toPoint[0] - fromPoint[0], toPoint[2] - fromPoint[2]);
        const f = segment.kind === 'hop' ? easeInOut(a) : j.flight;

        p.x = fromPoint[0] + (toPoint[0] - fromPoint[0]) * f;
        p.z = fromPoint[2] + (toPoint[2] - fromPoint[2]) * f;
        p.y = fromPoint[1] + (toPoint[1] - fromPoint[1]) * f + (0.06 + 0.12 * reach) * (segment.kind === 'hop' ? Math.sin(Math.PI * a) : j.height);
        p.yaw = segment.kind === 'jump' ? along(crossing.to) : segment.faced + wrap(segment.yaw - segment.faced) * f;
        p.jump = segment.kind === 'jump' ? a : -1;

        if (item === 'f') {
          p.sit = segment.to.boat !== undefined ? a : 1 - a;
        }

        break;
      }
      default: {
        // Carried: placed with the farmer's hands (posed), and turned in them as he goes.
        p.carried = true;
        p.turned = segment.from + wrap(segment.to - segment.from) * easeInOut(a);
      }
    }
  }

  // A figure's pose before what it is doing now is added.
  function relax(p) {
    p.walk = 0;
    p.sit = 0;
    p.bend = 0;
    p.high = 0;
    p.step = null;
    p.poise = 0;
    p.jump = -1;
    p.holding = false;
    p.grasp = 0;
    p.carried = false;
    p.stoop = null;
    Object.assign(p, CALM);
  }

  // A source for the next step of the waves: at (x, z) of the scene, `radius` texels wide, `strength` a step.
  function splash(x, z, radius, strength) {
    for (let i = 0; i < SOURCES; i++) {
      if (sources[i * 4 + 3] === 0) {
        sources[i * 4] = (x + SX) / (2 * SX);
        sources[i * 4 + 1] = (z - Z0) / (Z1 - Z0);
        sources[i * 4 + 2] = radius;
        sources[i * 4 + 3] = strength;
        pending = 1;

        return;
      }
    }
  }

  // The places, poses and joints of everything at this moment.
  function place() {
    const still = engine.still;
    const u = crossing ? crossing.u : 0;

    boatY = LEVEL + (still ? 0 : 0.004 * Math.sin(time * 1.7) + 0.002 * Math.sin(time * 3.1 + 1));
    boatX = boatAt(u);
    rowing = crossing && u > crossing.rowStart && u < crossing.rowEnd ? 1 : 0;
    oarsOut = crossing ? clamp01(1 + Math.min((u - crossing.rowStart) / crossing.putOut, (crossing.rowEnd - u) / crossing.ship)) : 0;
    stroke = crossing ? STROKE * Math.max(0, Math.min(u, crossing.rowEnd) - crossing.rowStart) + Math.PI / 2 : Math.PI / 2;

    for (let k = 0; k < ITEMS.length; k++) {
      const item = ITEMS[k];
      const p = pose[item];

      if (crossing && crossing.plan[item]) {
        follow(item, u);
      } else {
        const s = side(state, item) ? 1 : -1;
        const [x, z] = slotOf(item, s);

        relax(p);
        p.x = x;
        p.z = z;
        p.y = groundHeight(x, z);
        p.yaw = restYaw(s);
      }

      // A losing move: what those who were left behind do.
      if (meal && meal.there.includes(item)) {
        meal.plan.pose(item, Math.max(0, meal.u), p);
        p.x += p.aside * Math.cos(p.yaw) * M;
        p.z -= p.aside * Math.sin(p.yaw) * M;
        p.y = groundHeight(p.x, p.z);
      }

      // The goal: they leap for joy, one after another.
      if (hops && item !== 'c') {
        const a = clamp01(((time - hops.start) / HOP - k * 0.1) / 0.5);

        if (a > 0 && a < 1) {
          p.y += (item === 'f' ? 0.05 : 0.1) * jump(a).height;
          p.jump = a;
        }
      }
    }

    // The boat rocks as they land in it and leave it.
    if (crossing && !still) {
      for (let i = 0; i < crossing.landings.length; i++) {
        if (u >= crossing.landings[i] && !crossing.splashed[i]) {
          crossing.splashed[i] = true;
          rocked = time;
          splash(boatX, BOAT_Z, 3.4, -0.012);
        }
      }
    }

    // The farmer, once he is across and has seen what he has done, takes his head in his hands.
    if (meal) {
      meal.eaten = meal.plan.eaten(meal.u);

      if (!meal.seen && !still && (!crossing || crossing.u >= crossing.arrives)) {
        meal.seen = meal.u;
      }

      pose.f.grief = crossing && crossing.u < crossing.arrives ? 0 : easeInOut(clamp01((meal.u - Math.max(meal.plan.told, meal.seen)) / 0.6));
    }

    if (crossing && (crossing.rate > 0 ? u >= crossing.end : u <= 0)) {
      crossing = null;

      if (queue.length) {
        const { next, back } = queue.shift();

        play(next, false, back, false);
        hurry();
      } else if (state === GOAL && !still) {
        hops = { start: time };
      }
    }

    subject[0] = pose.f.x;
    subject[1] = pose.f.y + 0.4;
    subject[2] = pose.f.z;
    posed();
    swim();
    lights();
  }

  // A point of the farmer's figure (his metres) in the scene, and back (with his place and heading now).
  const grip = new Float32Array(6);
  const held = new Float32Array(3);

  function fromFarmer(x, y, z, out, o = 0) {
    const f = pose.f;
    const c = Math.cos(f.yaw);
    const s = Math.sin(f.yaw);

    out[o] = f.x + (c * x + s * z) * M;
    out[o + 1] = f.y + f.lift + y * M;
    out[o + 2] = f.z + (-s * x + c * z) * M;

    return out;
  }

  function toFarmer(x, y, z) {
    const f = pose.f;
    const c = Math.cos(f.yaw);
    const s = Math.sin(f.yaw);
    const dx = (x - f.x) / M;
    const dz = (z - f.z) / M;

    return [c * dx - s * dz, (y - f.y - f.lift) / M, s * dx + c * dz];
  }

  // The figures in their poses: idle life, walking, carrying, stooping, sitting and rowing, a meal, joy.
  function posed() {
    const t = engine.still ? 0 : time;
    const joy = hops ? Math.min(1, (time - hops.start) / 0.3) * (1 - Math.max(0, (time - hops.start - HOP + 0.4) / 0.4)) : 0;

    settled.dt = Math.max(0, time - settled.at);
    settled.at = time;
    oarsPose();
    ['w', 'g'].forEach(item => animalPose(item, t));
    farmerPose(t, joy);
    cabbagePose();
    boatPose(t);

    ITEMS.forEach(item => {
      const figure = item === 'f' ? farmer : figures[item];

      figure.glow(hovered === item ? (engine.dark ? 0.2 : 0.08) : 0);
    });
  }

  // How calm an animal is, 0 to 1 (it looks about only when it is): it takes a moment to settle, and to be roused.
  const settled = { w: 1, g: 1, at: 0, dt: 0 };

  function settle(item, calm) {
    settled[item] = engine.still ? calm : settled[item] + (calm - settled[item]) * (1 - Math.exp(-6 * settled.dt));

    return settled[item];
  }

  // How far an animal has to turn its head from where it faces to look at another one.
  const glance = (p, q) => Math.max(-1.2, Math.min(1.2, wrap(Math.atan2(q.x - p.x, q.z - p.z) - p.yaw)));

  // An animal: its walk (a four-beat walk, left hind, left fore, right hind, right fore, each leg swinging from
  // shoulder or hip and folding as it swings forward: the knee of a foreleg, the stifle and the hock of a hind leg
  // together), its jumps (a crouch, the hind legs driving it off and the forelegs tucked, the forelegs reaching down
  // to land), its idle life (the wolf pants and wags, looks about; the goat chews, flicks its tail), and what a losing
  // move brings (meal.js): the wolf stalks low, throws itself forward, bites and shakes; the goat eats, starts, gives
  // way and lies on its side, its legs and its neck slack.
  function animalPose(item, t) {
    const p = pose[item];
    const figure = figures[item];
    const w = p.walk;
    const u = p.phase / TAU;
    const j = p.jump >= 0 ? jump(p.jump) : null;
    const wolf = item === 'w';
    // How far its legs are bent under it, and how much of its bearing is left in them.
    const crouch = (j ? j.crouch : 0) + 0.45 * p.prowl + 0.35 * p.lunge + 0.8 * p.buckle;
    const slack = p.slump;
    const taut = 1 - slack;
    // The legs that are uppermost when it lies sink towards the ground.
    const sink = side => -p.away * slack * (side === p.away ? 0.3 : 0.1);

    [[0, 9, 10, 13, 1], [0.5, 11, 12, 14, -1]].forEach(([offset, femur, tibia, cannon, side]) => {
      const [sweep, lift] = pace(u + offset);
      let a = -0.3 * sweep * w - 0.35 * crouch + 0.34 * p.lunge;
      let b = 0.5 * lift * w + 0.6 * crouch - 0.12 * p.lunge;
      let c = -0.8 * lift * w - 0.6 * crouch;

      if (j) {
        a += 0.6 * j.push - 0.4 * j.tuck * (1 - j.push);
        b += -0.35 * j.push + 0.45 * j.tuck;
        c += 0.45 * j.push - 0.55 * j.tuck;
      }

      figure.pose(femur, a * taut + (side > 0 ? 0.05 : 0.2) * slack, 0, sink(side));
      figure.pose(tibia, b * taut + 0.12 * slack, 0, 0);
      figure.pose(cannon, c * taut - 0.1 * slack, 0, 0);
    });
    [[0.25, 5, 6, 1], [0.75, 7, 8, -1]].forEach(([offset, upper, lower, side]) => {
      const [sweep, lift] = pace(u + offset);
      // (As it throws itself forward one foreleg reaches out and the other stays behind.)
      let a = -0.32 * sweep * w - 0.15 * crouch + (side > 0 ? -0.35 : 0.34) * p.lunge - 0.22 * p.graze * p.low;
      let b = 0.95 * lift * w + 0.5 * crouch + (side > 0 ? 0.2 : 0) * p.lunge + 0.34 * p.graze * p.low;

      if (j) {
        a += -0.55 * j.tuck * (1 - j.land) - 0.35 * j.land;
        b += 1.5 * j.tuck * (1 - j.land);
      }

      figure.pose(upper, a * taut + (side > 0 ? -0.12 : -0.3) * slack, 0, sink(side));
      figure.pose(lower, b * taut + (side > 0 ? 0.3 : 0.12) * slack, 0, 0);
    });

    const pitch = (j ? -0.28 * j.push + 0.22 * j.land : 0) + 0.06 * p.lunge + 0.12 * p.graze * p.low;
    const drop = -0.09 * crouch * taut - 0.006 * w * Math.abs(Math.cos(2 * TAU * u)) - 0.03 * p.graze * p.low;

    figure.pose(1, pitch, 0, p.fall);
    p.lift = (drop + p.sunk) * M;
    figure.place(p.x, p.y + p.lift, p.z, p.yaw);
    figure.scale(SIZE[item], SIZE[item], SIZE[item]);

    const nod = 0.05 * w * Math.sin(2 * TAU * u) * (1 - 0.6 * p.prowl);
    const calm = settle(item, (1 - w) * (1 - p.lunge) * (1 - p.notice) * (1 - p.prowl) * (j ? 0 : 1));

    if (wolf) {
      // It pants, its mouth open, its tail wagging (fast when happy); it looks along the river and, now and then, at
      // the reader. Stalking, it carries its head low and still, its mouth shut and its eyes on the goat.
      const look = (0.3 * Math.sin(t * 0.31) + 0.85 * Math.max(-1, Math.min(1, -2 * Math.sin(p.yaw))) * easeInOut(clamp01(2.2 * Math.sin(t * 0.19 + 0.9) - 0.9))) * calm * (1 - p.sniff);
      const eye = glance(p, pose.g) * Math.max(p.notice, 0.8 * p.prowl * (1 - p.lunge));
      const pant = (0.24 + 0.05 * Math.sin(t * 9) * (1 - 0.6 * w)) * (1 - 0.85 * Math.max(p.prowl, p.notice)) * (1 - 0.6 * p.sniff);

      figure.pose(WOLF.neck, 0.05 * Math.sin(t * 0.7) * calm + 0.34 * p.prowl + 0.12 * p.lunge + 0.85 * p.sniff + nod - (j ? 0.2 * j.push : 0),
        0.4 * look + 0.45 * eye + 0.16 * p.shake * Math.sin(p.phase + (meal ? meal.u : 0) * 30), 0.1 * p.shake * Math.sin((meal ? meal.u : 0) * 30));
      figure.pose(WOLF.head, 0.16 - 0.26 * p.prowl - 0.1 * p.lunge + 0.2 * p.sniff + 0.02 * Math.sin(t * 0.9), 0.6 * look + 0.5 * eye,
        0.04 * Math.sin(t * 0.43) * calm);
      figure.pose(WOLF.jaw, Math.max(0.02, pant + p.jaws), 0, 0);
      figure.pose(WOLF.tail, 0.12 + 0.15 * w + 0.1 * p.prowl + (j ? 0.5 * j.push : 0), Math.sin(t * (hops ? 15 : 3)) * (hops ? 0.5 : 0.16) * (1 - 0.5 * w) * (1 - p.prowl), 0);
    } else {
      // It chews, flicks its tail, glances about. Eating, it brings its mouth to the cabbage, bite by bite, and tugs;
      // hearing the wolf it looks round; lying, its neck is stretched out on the ground.
      const chewing = Math.max(p.chew, (1 - w) * (1 - p.graze) * (1 - p.startle) * taut);
      const turn = 0.36 * Math.sin(t * 0.23 + 1) * calm * (1 - p.graze) + 0.42 * p.startle * glance(p, pose.w);
      const flick = Math.max(0, Math.sin(t * 0.83 + 2)) ** 6 * Math.sin(t * 24);
      let neck = 0.05 * Math.sin(t * 0.5) * calm + nod - (j ? 0.25 * j.push : 0) - 0.22 * p.startle + 0.3 * p.buckle;
      let head = 0.03 * Math.sin(t * 0.37 + 2) * calm + 0.12 * p.startle;

      if (p.graze > 0) {
        // (From the root of the neck, as its body has sunk and leans.)
        const up = p.height / M - drop - HIGH;
        const ahead = p.reach / M;
        const [down, over] = bow(up * Math.cos(pitch) + ahead * Math.sin(pitch) + HIGH - GOAT.root[0],
          ahead * Math.cos(pitch) - up * Math.sin(pitch) - GOAT.root[1], GOAT.poll, GOAT.mouth);

        neck += (down - 0.06 * p.tug - neck) * p.graze;
        head += (over - 0.12 * p.tug - head) * p.graze;
      }

      figure.pose(GOAT.neck, neck * taut + 0.1 * slack, (0.45 * turn + 0.4 * p.aim * p.graze) * taut - p.away * 0.22 * slack, 0);
      figure.pose(GOAT.head, head * taut + 0.12 * slack, (0.55 * turn + 0.6 * p.aim * p.graze + 0.1 * p.tug * Math.sin(p.low * 40)) * taut - p.away * 0.16 * slack,
        0.05 * Math.sin(t * 0.41) * calm);
      figure.pose(GOAT.jaw, (0.01 + 0.07 * Math.max(0, Math.sin(t * (p.chew ? 11 : 5.2))) * chewing + 0.34 * p.gape + 0.2 * p.startle) * taut + 0.05 * slack,
        0.05 * Math.sin(t * (p.chew ? 5.5 : 2.6)) * chewing, 0);
      figure.pose(GOAT.tail, (0.12 + 0.2 * Math.abs(flick) + (hops ? 0.6 : 0) + 0.3 * p.startle) * taut - 0.5 * slack, 0.45 * flick * taut, 0);

      if (shut !== p.slump > 0.5) {
        shut = !shut;
        GOAT.dress(figure, engine.dark, shut);
      }
    }
  }

  // The farmer. His legs walk (the foot that bears his weight on the ground, the body riding on that leg), stoop,
  // sit (his feet finding the floorboards) and step high over a thwart; his figure stands as low as his lower ankle
  // allows. His spine leans into what he does (stooping, carrying, the stroke), his head looks about. His hands hold
  // the oars' grips while he rows and the cabbage while he carries it (both found by reaching: two-bone inverse
  // kinematics, the elbows out); otherwise his arms swing as he walks, rest on his thighs when he sits, go up for joy.
  function farmerPose(t, joy) {
    const f = pose.f;
    const g = stride(f.phase, f.walk, f.high);
    // Sitting down, his hips go back and down over his feet. Seated, he stretches his legs out under the oars as he takes
    // them, one after the other, his heels on the floorboards.
    const seated = f.sit > 0 && [0, 0.3].map(late => {
      const a = f.sit * easeInOut(clamp01((oarsOut - late) / 0.65));

      return legTo(ANKLE - HIP + (HIP - SEAT_HIP) * f.sit + 0.018 * a, FEET_OUT[0] * f.sit + (FEET_OUT[1] - FEET_OUT[0]) * a, THIGH, SHIN, -0.26 * a);
    });
    // Standing still, he puts his weight on his left leg: that hip is higher, the other knee gives a little.
    const stepped = clamp01(3 * f.poise);
    const eased = (1 - f.walk) * (1 - f.sit) * (1 - f.bend) * (1 - joy) * (1 - stepped);
    const tilt = 0.045 * eased;
    const legs = g.legs.map((leg, k) => {
      const hip = leg.hip - 1.25 * f.bend - 0.13 * k * eased;
      const knee = leg.knee + 2.0 * f.bend + 0.24 * k * eased;
      const turns = [hip, knee, -(hip + knee) + leg.foot * (1 - f.bend)];
      // (Into what he does with his feet in a place of their own.)
      const [other, much] = seated ? [seated[k], clamp01(8 * f.sit)] : f.step ? [f.step.legs[k], stepped] : [turns, 0];

      return turns.map((turn, i) => turn + (other[i] - turn) * much);
    });
    const lowest = Math.min(...legs.map(([hip, knee]) => ankleOf(hip, knee, THIGH, SHIN)[0]));
    const hop = 0.05 * joy * Math.max(0, Math.sin(t * 9));
    const rowed = f.sit * easeInOut(oarsOut);
    // How far he is through a pull: 0 at the catch, 1 at the finish. And how much he leans to take the grips before him.
    const finish = (1 - Math.sin(stroke)) / 2;
    const fetch = f.sit * Math.sin(Math.PI * clamp01(oarsOut / 0.8));
    // His back swings from the hips, as in rowing, and bends a little on top of that.
    const back = 0.4 * fetch + (0.34 - 0.58 * finish) * rowed;

    f.lift = (-(HIP - ANKLE) - lowest) * M + hop;

    if (f.step) {
      const stands = f.lift + f.step.stands * M;

      f.lift = stands + ((f.step.height - HIP) * M - stands) * stepped;
    }

    farmer.place(f.x, f.y + f.lift, f.z, f.yaw);
    farmer.scale(M, M, M);
    farmer.pose(1, 0.4 * back, g.twist, tilt);
    farmer.pose(2, 0.04 * f.walk + 0.2 * f.poise + 0.07 * f.grasp + 0.62 * f.bend + 0.55 * Math.sin(Math.PI * f.sit) * (1 - rowed) + 0.6 * back,
      -0.8 * g.twist, -1.5 * tilt);
    farmer.pose(3, 0.3 * f.bend - 0.1 * rowed + 0.16 * f.grief, 0.22 * Math.sin(t * 0.45) * (1 - f.walk) * (1 - rowed) * (1 - f.bend) * (1 - f.grief)
      + 0.2 * Math.sin(t * 2.6) * f.grief, 0.8 * tilt);
    [[8, 9, 12, 1], [10, 11, 13, -1]].forEach(([thigh, knee, foot, side], k) => {
      farmer.pose(thigh, legs[k][0] - 0.4 * back, 0, 0.05 * side * f.sit - tilt - 0.05 * k * eased);
      farmer.pose(knee, legs[k][1], 0, 0);
      farmer.pose(foot, legs[k][2], 0, 0);
    });

    // The arms, by their angles (the rest pose holds them out from his sides: brought down here).
    const idle = 0.04 * Math.sin(t * 1.3);
    const up = (angle, high) => angle + (high - angle) * joy;

    [[4, 5, 14, 1], [6, 7, 15, -1]].forEach(([upper, lower, hand, side], k) => {
      const swing = g.arms[k] + idle * side;
      const down = -0.3 * side;
      const resting = f.sit * (1 - rowed);

      // (Stepping over the end of the boat, he holds them out a little to keep his balance.)
      farmer.pose(upper, up((swing - 0.16 * f.poise) * (1 - resting) - 0.5 * resting, -2.6), 0,
        up(down + 0.08 * side * resting + 0.26 * side * f.poise, 0));
      farmer.pose(lower, up(-(0.2 + g.elbows[k] * f.walk + 0.4 * f.poise) * (1 - resting) - 0.95 * resting, -0.2), 0, 0);
      farmer.pose(hand, 0, 0, 0);
    });

    // The hands that hold something: the oars' grips, from when he takes them where they lie until he has laid them down
    // again, or the cabbage, at the carry point before him (lower while he stoops, down to where it lies).
    if (rowed > 0) {
      const hold = f.sit * easeInOut(easeInOut(clamp01(oarsOut / TAKEN)));

      for (let k = 0; k < 2; k++) {
        const side = k === 0 ? 1 : -1;
        // (The oar on this side of him, whichever way he faces.)
        const o = -Math.sin(f.yaw) * side > 0 ? 0 : 3;

        bring(k, toFarmer(grip[o], grip[o + 1], grip[o + 2]), [side, -0.5, -0.6], 1.2 * side, hold);
      }
    } else if (f.grief > 0) {
      // His head in his hands.
      for (let k = 0; k < 2; k++) {
        const side = k === 0 ? 1 : -1;

        bring(k, [0.115 * side, 1.6, 0.09], [side, -0.6, 0.35], 0, f.grief, 0.24 * Math.sin(Math.PI * f.grief));
      }
    } else if (f.grasp > 0) {
      const at = carried();

      for (let k = 0; k < 2; k++) {
        const side = k === 0 ? 1 : -1;

        bring(k, [at[0] + 0.2 * side, at[1] + 0.12, at[2]], [side, -1, -0.4], 0, f.grasp);
      }
    }
  }

  // The bones of the farmer's arms, for reaching.
  const ARMS = [{ parent: 2, upper: 4, lower: 5 }, { parent: 2, upper: 6, lower: 7 }];

  // Brings one of his hands (0 the left, 1 the right) to a place (in his figure), its elbow towards `pole`, from where the arm
  // has it as it is posed: `much` (0 to 1) of the way, and `out` further ahead of him than straight there.
  function bring(k, place, pole, roll, much, out = 0) {
    const side = k === 0 ? 1 : -1;
    const { shoulder, elbow, wrist, along: arm, grip: palm } = FARMER.arm;
    const at = (bone, x, y, z) => {
      const b = farmer.bone(bone);

      return [0, 4, 8].map(r => b[r] * x * side + b[r + 1] * y + b[r + 2] * z + b[r + 3]);
    };
    const from = at(ARMS[k].upper, ...shoulder);
    const hand = at(ARMS[k].lower, ...wrist.map((v, i) => v + arm[i] * palm));
    // Which way his elbow bends now: across the line from the shoulder to the hand.
    const line = hand.map((v, i) => v - from[i]);
    const bend = at(ARMS[k].upper, ...elbow).map((v, i) => v - from[i]);
    const share = (bend[0] * line[0] + bend[1] * line[1] + bend[2] * line[2]) / (line[0] ** 2 + line[1] ** 2 + line[2] ** 2);
    const across = bend.map((v, i) => v - line[i] * share);
    const size = Math.hypot(...across) || 1;

    reach(farmer, ARMS[k], FARMER.arm, side, hand.map((v, i) => v + (place[i] - v) * much + (i === 2 ? out : 0)),
      across.map((v, i) => v / size + (pole[i] - v / size) * much), roll * much);
  }

  // Where the cabbage is in the farmer's figure (his metres; its base) when he holds it or stoops for it: before his
  // belly (higher as he lifts his knee over the end of the boat), or, at the bottom of a stoop, where it lies.
  function carried() {
    const f = pose.f;
    const high = [0, 0.86 + 0.17 * f.poise, 0.33];

    if (!f.stoop) {
      return high;
    }

    placeAt(f.stoop.spot, crossing ? crossing.u : 0, fromPoint);

    const low = toFarmer(fromPoint[0], fromPoint[1], fromPoint[2]);

    return high.map((v, i) => v + (low[i] - v) * f.bend);
  }

  // The cabbage: where it lies, or in the farmer's hands. As it is eaten, the bites come from where the goat stands, and
  // it rocks as the goat tugs at it.
  function cabbagePose() {
    const p = pose.c;
    const f = pose.f;

    if (p.carried || (f.stoop && f.holding)) {
      const at = carried();

      fromFarmer(at[0], at[1], at[2], held);
      p.x = held[0];
      p.y = held[1];
      p.z = held[2];
      p.yaw = f.yaw + (p.turned || 0);
    }

    p.lift = 0;
    figures.c.place(p.x, p.y, p.z, p.yaw);
    figures.c.scale(SIZE.c, SIZE.c, SIZE.c);

    const from = meal ? meal.plan.from - p.yaw : 0;
    const tug = meal && meal.eaten ? 0.09 * pose.g.tug : 0;

    figures.c.bite(meal ? meal.eaten : 0, from);
    figures.c.pose(1, tug * Math.cos(from), 0, -tug * Math.sin(from));
  }

  // The oars. Each pair lies along the sides of the boat, its grips before the thwart of its rowing station. Once he sits
  // there he takes them, lifts them over the gunwale and swings them round into the oarlocks. Each stroke sweeps them back
  // with the blades in the water and forward with the blades lifted clear. As the boat glides in he swings them in again and
  // lays them down where they were. The grips are where his hands go.
  function oarsPose() {
    const angle = SWEEP.middle + SWEEP.wide * Math.sin(stroke);
    const dip = easeInOut(clamp01(-Math.cos(stroke) / 0.55));

    oars.forEach((oar, i) => {
      const k = i % 2;
      const pair = i < 2 ? 0 : 1;
      const end = pair ? 1 : -1;
      const used = Boolean(crossing) && crossing.from === end;
      const out = used ? oarsOut : 0;
      // (Up from when he has them in his hands.)
      const up = easeInOut(clamp01((out - TAKEN) / 0.4));
      const round = easeInOut(clamp01((out - TAKEN - 0.14) / (0.86 - TAKEN)));
      const kz = k === 0 ? 1 : -1;
      const [lx, ly, lz] = oarlock(kz, end);
      const x = end * OAR.middle + (lx - end * OAR.middle) * round;
      const y = STOWED.y + (ly - STOWED.y) * up + 0.08 * Math.sin(Math.PI * clamp01((out - TAKEN) / (1 - TAKEN)));
      const z = kz * (STOWED.z[pair] + (Math.abs(lz) - STOWED.z[pair]) * round);
      const lying = (-end * Math.PI) / 2;
      const yaw = lying + wrap((kz > 0 ? -end * angle : Math.PI + end * angle) - lying) * round;
      const tilt = (SLOPE.clear + SLOPE.dip * dip) * round;
      const reached = OAR.grip * Math.cos(tilt);

      oar.place(boatX + x * M, boatY + y * M, BOAT_Z + z * M, yaw);
      oar.scale(M, M, M);
      oar.tilt(tilt, 0);

      if (used) {
        grip[k * 3] = boatX + (x + Math.sin(yaw) * reached) * M;
        grip[k * 3 + 1] = boatY + (y - OAR.grip * Math.sin(tilt)) * M;
        grip[k * 3 + 2] = BOAT_Z + (z + Math.cos(yaw) * reached) * M;
      }
    });
  }

  // The boat: rocking from side to side as they board and leave, pitching a little with each stroke.
  function boatPose(t) {
    const since = time - rocked;
    const rock = since < 1.6 ? 0.07 * Math.exp(-2.8 * since) * Math.sin(since * 9) : 0;
    const calm = engine.still ? 0 : 1;
    const pitch = calm * (0.015 * Math.sin(t * 1.3) + rock * 0.4);
    const roll = calm * (0.006 * Math.sin(t * 0.9 + 1) + 0.01 * Math.cos(stroke) * rowing + rock * 0.6);

    boat.place(boatX, boatY, BOAT_Z, 0);
    boat.scale(M, M, M);
    boat.tilt(pitch, roll);
    boat.glow(hovered === 'boat' ? (engine.dark ? 0.16 : 0.07) : 0);
    lid.place(boatX, boatY, BOAT_Z, 0);
    lid.scale(M, M, M);
    lid.tilt(pitch, roll);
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
      splash(leap.x + Math.sin(leap.heading) * 0.34, leap.z + Math.cos(leap.heading) * 0.34, 2.4, -0.016);
    }
  }

  // Now and then a fish leaps, upstream of the boat.
  function leapNow() {
    leap.start = time;
    leap.x = centre(-1.4) + (random() - 0.5) * 1.6;
    leap.z = -2.3 + random() * 1.6;
    leap.heading = random() * 2 * Math.PI;
    leap.splashed = false;
    splash(leap.x, leap.z, 1.6, -0.01);
    nextFish = time + 5 + 5 * random();
  }

  // The point light: warm, over the goal while the four jump.
  function lights() {
    if (hops && time - hops.start < HOP) {
      const a = Math.sin(Math.PI * ((time - hops.start) / HOP));

      engine.light(0, SLOT.f[0], 1, 0.4, 3, c.warm[0] * 2.5 * a, c.warm[1] * 2.5 * a, c.warm[2] * 2.5 * a);
      engine.lightCount = 1;
    } else {
      engine.lightCount = 0;
    }
  }

  // The tags: where each is on the screen (in CSS pixels, y up), half the width of its name, how far that has gone aside,
  // and how much of its letter and of its name is shown.
  const tagOf = Object.fromEntries(ITEMS.map(item => [item, { across: 0, up: 0, half: 22, aside: 0, letter: 1, name: 1 }]));
  const NAME_AT = [-1, 10];
  const MOST_ASIDE = 14;
  let tagged = 0;

  // How far a part of the tag `a` (`half` pixels to either side of its place and `at` that far above it) must go aside to
  // be clear of a part of the tag `b`: 0 if it is.
  function crowded(a, half, at, b, half2, at2) {
    const dx = a.across - b.across;
    const most = half + half2 + 2 - Math.abs(dx);

    return most > 0 && a.up + at[0] < b.up + at2[1] && b.up + at2[0] < a.up + at[1] ? (dx < 0 ? -most : most) : 0;
  }

  // Over each character its letter (as in the states of the diagram) and its name under it, in pixels; on a phone's
  // narrow scene, where the names would crowd the characters, the letter alone. Where two come to lie over each other, as
  // when somebody walks by, the later in the order of ITEMS gives way: its name goes aside, or fades with its letter. And
  // the cabbage has no tag where that would hide what one looks at: the man who has it in his hands, or the goat eating it.
  function writeTags() {
    const ratio = engine.ratio;
    const named = engine.width >= 520;
    const letterAt = named ? [16, 26] : [3, 13];
    const m = engine.camera.viewProj;
    const ease = engine.still ? 1 : 1 - Math.exp(-9 * Math.max(0, time - tagged));

    tags.clear();
    tagged = time;

    for (let k = 0; k < ITEMS.length; k++) {
      const item = ITEMS[k];
      const p = pose[item];
      const tag = tagOf[item];
      // (The goat's is over its back, behind its horns: over its middle it would hide the cabbage on a phone.)
      const behind = item === 'g' ? 0.11 : 0;
      const x = p.x - Math.sin(p.yaw) * behind;
      const z = p.z - Math.cos(p.yaw) * behind;
      // (Lower over a goat that lies.)
      const y = p.y + (p.fall ? 0 : p.lift) + TOP_OF[item] * (1 - 0.62 * p.slump) + 0.05;
      const w = m[3] * x + m[7] * y + m[11] * z + m[15];
      let letter = item === 'c' && (p.carried || pose.f.holding || pose.g.graze > 0.3 || (meal && meal.eaten)) ? 0 : 1;
      let aside = 0;

      // (Behind the reader it is in nobody's way.)
      tag.across = w > 0 ? (((m[0] * x + m[4] * y + m[8] * z + m[12]) / w + 1) * engine.width) / 2 : 1e9;
      tag.up = (((m[1] * x + m[5] * y + m[9] * z + m[13]) / w + 1) * engine.height) / 2;

      for (let j = 0; j < k; j++) {
        const other = tagOf[ITEMS[j]];

        if (crowded(tag, 6, letterAt, other, 6, letterAt) || (named && crowded(tag, 6, letterAt, other, other.half, NAME_AT))) {
          letter = 0;
        }

        [crowded(tag, tag.half, NAME_AT, other, 6, letterAt), crowded(tag, tag.half, NAME_AT, other, other.half, NAME_AT)].forEach(most => {
          aside = Math.abs(most) > Math.abs(aside) ? most : aside;
        });
      }

      const name = Math.abs(aside) > MOST_ASIDE ? 0 : letter;

      tag.letter += (letter - tag.letter) * ease;
      tag.name += (name - tag.name) * ease;
      tag.aside += (Math.max(-MOST_ASIDE, Math.min(MOST_ASIDE, aside)) - tag.aside) * ease;

      if (tag.letter > 0.02) {
        tags.text(item, x, y, z, 17 * ratio, tagColor[item], 0.5, named ? 0.95 : 0.2, tag.letter);
      }

      if (named && tag.name > 0.02) {
        tag.half = 5.5 * tags.text(NAMES[item], x, y, z, 11 * ratio, tagColor.ink, 0.5 - tag.aside / (2 * tag.half), 0.15, 0.9 * tag.name);
      }
    }

    // The banks' names, at the front of each bank (in front of a goat that lies there).
    tags.text('left bank', -1.8, groundHeight(-1.8, 1.7), 1.7, 12 * ratio, tagColor.ink, 0.5, -0.36, 0.7);
    tags.text('right bank', 1.8, groundHeight(1.8, 1.7), 1.7, 12 * ratio, tagColor.ink, 0.5, -0.36, 0.7);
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

  // The spheres round each of them: the height of the middle, and the radius.
  const REACH = { f: [[0.25, 0.26], [0.6, 0.26]], w: [[0.22, 0.3]], g: [[0.22, 0.32]], c: [[0.07, 0.14]] };
  // How far along the last ray the middle of what it hit is.
  let depth = 0;

  // The character (or 'boat') under a ray, or null: the nearest of their bounding spheres that the ray enters (the
  // boat has three along its length).
  function pick(origin, direction) {
    let best = Infinity;
    let hit = null;
    const test = (name, x, y, z, radius) => {
      const t = enters(origin, direction, x, y, z, radius);

      if (t < best) {
        best = t;
        hit = name;
        depth = (x - origin[0]) * direction[0] + (y - origin[1]) * direction[1] + (z - origin[2]) * direction[2];
      }
    };

    for (let i = -1; i <= 1; i++) {
      test('boat', boatX + i * BOAT_HALF * 0.6, LEVEL + 0.03, BOAT_Z, 0.3);
    }

    for (let k = 0; k < ITEMS.length; k++) {
      const p = pose[ITEMS[k]];

      REACH[ITEMS[k]].forEach(([up, radius]) => test(ITEMS[k], p.x, p.y + p.lift + up, p.z, radius));
    }

    return hit;
  }

  // The reader who zooms in goes to whatever they point at, or with the keyboard to the farmer.
  const subject = new Float32Array(3);

  engine.camera.subject = subject;
  engine.camera.look = (origin, direction, out) => {
    if (!pick(origin, direction)) {
      return false;
    }

    for (let i = 0; i < 3; i++) {
      out[i] = origin[i] + direction[i] * depth;
    }

    return true;
  };

  // Where a ray meets the river's surface, if it does, into `out` (x, z).
  function onWater(origin, direction, out) {
    if (direction[1] >= -1e-4) {
      return false;
    }

    const t = (LEVEL - origin[1]) / direction[1];
    const x = origin[0] + direction[0] * t;
    const z = origin[2] + direction[2] * t;

    if (Math.abs(x) > SX || z < Z0 + 0.3 || z > Z1 - 0.3 || groundHeight(x, z) > LEVEL - 0.01) {
      return false;
    }

    out[0] = x;
    out[1] = z;

    return true;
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

  // What a state that loses the game leads to on the bank that the farmer has left: after `wait` seconds, those left
  // behind begin.
  function serve(wait) {
    const s = side(state, 'f') ? -1 : 1;
    const there = ['w', 'g', 'c'].filter(item => side(state, item) !== side(state, 'f'));
    const plan = planMeal(s, Object.fromEntries(there.map(item => [item, slotOf(item, s)])), restYaw(s), CABBAGE.bites.map(bite => bite.map(v => v * SIZE.c)));

    meal = { plan, there, u: -wait, told: false, eaten: 0, seen: 0, state };
  }

  // A crossing goes at its own pace, but is finished quickly while others wait for their turn.
  function hurry() {
    if (crossing && crossing.rate > 0) {
      crossing.rate = queue.length ? Math.max(3, (crossing.end - crossing.u) / HURRY) : 1;
    }
  }

  // The scene is told of a new state. What the reader does while a crossing is still being played waits until it is over,
  // but the crossing itself can be taken back from where it is, and a move that is taken back before its turn is not
  // played at all.
  function setState(next, quick, back, fresh) {
    const last = queue[queue.length - 1];

    if (next === (last ? last.next : state)) {
      return;
    }

    if (!crossing || quick || fresh || (back && !last && crossing.rate > 0)) {
      queue.length = 0;
      play(next, quick, back, fresh);
      return;
    }

    if (back && last && !last.back) {
      queue.pop();
    } else {
      queue.push({ next, back });
    }

    hurry();
  }

  // Plays the change to a new state: a move as a crossing (quickly while the search plays its path), and what a losing one
  // leads to after it; a move that is taken back is wound back like a film (a losing one never is). A new game is simply
  // set up.
  function play(next, quick, back, fresh) {
    const before = state;
    const movers = ITEMS.filter(item => side(before, item) !== side(next, item));
    const from = side(back ? next : before, 'f') ? 1 : -1;
    const single = !fresh && movers.includes('f') && movers.length <= 2 && movers.every(item => side(before, item) === side(before, 'f'));
    const underway = back && crossing && crossing.rate > 0 ? crossing : null;

    hops = null;
    state = next;
    allowed();

    if (single && !engine.still && back) {
      crossing = underway || { from, to: -from, ...planCrossing(from, movers, false) };
      crossing.u = underway ? crossing.u : crossing.end;
      crossing.rate = -Math.max(3, crossing.u / REWIND);
      crossing.splashed = crossing.landings.map(() => true);
      meal = null;
    } else {
      const plan = single && !engine.still ? planCrossing(from, movers, quick) : null;

      crossing = plan && { from, to: -from, ...plan, u: 0, rate: 1, splashed: plan.landings.map(() => false) };
      meal = null;

      if (meals(state).length) {
        serve(crossing ? crossing.rowStart + MEAL_AFTER : 0);

        if (engine.still) {
          meal.u = meal.plan.end;
        }
      } else if (!crossing && !fresh && next === GOAL && !engine.still) {
        hops = { start: time };
      }
    }

    changed = true;
  }

  // --- The water on the GPU --------------------------------------------------------------------------------------------

  // The waves: two textures of half floats in turn. Null without float targets (the water is then still).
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
      program: createProgram(gl, FULLSCREEN, STEP_FRAGMENT, { uState: 9, uGround: 8 }),
      ready: false,
      vao: gl.createVertexArray(),
    };
  }

  // The caustics' target (8-bit, the light added cell by cell) and their program; null if the driver cannot.
  function createCaustics() {
    const texture = createTexture(gl, { width: CAUSTICS_W, height: CAUSTICS_H, internalFormat: gl.RGBA8, format: gl.RGBA, type: gl.UNSIGNED_BYTE });
    const framebuffer = createFramebuffer(gl, texture);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    if (!framebuffer) {
      return null;
    }

    return {
      texture,
      framebuffer,
      program: createProgram(gl, `${HEADER}${FRAME}${CAUSTICS_VERTEX}`, `${HEADER}${CAUSTICS_FRAGMENT}`, { uWaves: 4, uGround: 8 }),
      mesh: createMesh(gl, plane(SIM_W - 1, SIM_H - 1)),
      ready: false,
    };
  }

  // Steps of the waves, each into the other texture, then the caustics of the new surface. Run before the engine
  // draws (in update), so that the frame sees them; the engine sets its own framebuffer, viewport and state for its
  // passes afterwards.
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
    gl.activeTexture(gl.TEXTURE8);
    gl.bindTexture(gl.TEXTURE_2D, gpu.groundMap);

    for (let s = 0; s < steps; s++) {
      gl.uniform4fv(u.uSource, sources);
      gl.activeTexture(gl.TEXTURE9);
      gl.bindTexture(gl.TEXTURE_2D, sim.textures[sim.current]);
      gl.bindFramebuffer(gl.FRAMEBUFFER, sim.framebuffers[1 - sim.current]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      sim.current = 1 - sim.current;
      // A source acts for one step; the boat's wake is written again every step while it rows.
      sources.fill(0);
    }

    gl.activeTexture(gl.TEXTURE9);
    gl.bindTexture(gl.TEXTURE_2D, null);

    if (caustics) {
      drawCaustics();
    }

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);
  }

  function drawCaustics() {
    if (!caustics.ready) {
      finishProgram(gl, caustics.program);
      caustics.ready = true;
    }

    const u = caustics.program.uniforms;

    gl.bindFramebuffer(gl.FRAMEBUFFER, caustics.framebuffer);
    gl.viewport(0, 0, CAUSTICS_W, CAUSTICS_H);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(caustics.program.program);
    gl.uniform2f(u.uTexel, 1 / SIM_W, 1 / SIM_H);
    gl.uniform1f(u.uTime, engine.still ? 0 : time);
    gl.activeTexture(gl.TEXTURE4);
    gl.bindTexture(gl.TEXTURE_2D, sim ? sim.textures[sim.current] : gpu.flat);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    drawMesh(gl, caustics.mesh);
    gl.disable(gl.BLEND);
  }

  // What disturbs the water this step: the boat as it rows (a wave at its bow, foam at its stern) and its oars as
  // they dip.
  function disturb() {
    if (rowing && crossing && crossing.rate > 0) {
      const direction = Math.sign(crossing.to - crossing.from);

      splash(boatX + direction * BOAT_HALF * 0.85, BOAT_Z, 3.2, -0.006);
      splash(boatX - direction * BOAT_HALF * 0.95, BOAT_Z, 2.2, 0.0022);

      // The blades catching the water.
      if (Math.abs(Math.cos(stroke) + 0.6) < 0.055) {
        const angle = SWEEP.middle + SWEEP.wide * Math.sin(stroke);

        [1, -1].forEach(s => {
          const [lx, , lz] = oarlock(s, crossing.from);

          splash(boatX + (lx - crossing.from * OAR.blade * Math.sin(angle)) * M, BOAT_Z + (lz + s * OAR.blade * Math.cos(angle)) * M, 1.5, -0.005);
        });
      }
    }
  }

  theme();
  rig();
  allowed();
  place();

  return {
    gpu() {
      // Textures are made on a unit that no program reads, so that none is ever left where a pass samples it.
      gl.activeTexture(gl.TEXTURE15);

      const groundMap = createTexture(gl, {
        width: GX + 1, height: GZ + 1, internalFormat: gl.RG16F, format: gl.RG, type: gl.FLOAT, data: land,
      });
      const instanced = (buffer, stride, attributes) => ({ buffer, stride, attributes });

      gpu = {
        groundMap,
        ground: {
          mesh: createMesh(gl, groundMesh()),
          program: engine.program({ vertex: GROUND_VERTEX, fragment: GROUND_FRAGMENT, samplers: { uGround: 8, ...meadow.samplers } }),
        },
        reeds: {
          mesh: createMesh(gl, bladeMesh(), instanced(createBuffer(gl, gl.ARRAY_BUFFER, reeds), 32,
            [{ location: 3, size: 4, offset: 0 }, { location: 4, size: 4, offset: 16 }])),
          program: engine.program({ vertex: REED_VERTEX, fragment: REED_FRAGMENT, samplers: { uGround: 8 } }),
        },
        water: {
          mesh: createMesh(gl, plane(80, 200)),
          program: engine.program({
            vertex: WATER_VERTEX, fragment: WATER_FRAGMENT, samplers: { uReflection: 2, uCaustics: 3, uWaves: 4, uGround: 8 },
          }),
        },
        lily: {
          mesh: createMesh(gl, lilyMesh(), instanced(createBuffer(gl, gl.ARRAY_BUFFER, lilies), 20,
            [{ location: 3, size: 4, offset: 0 }, { location: 4, size: 1, offset: 16 }])),
          program: engine.program({ vertex: LILY_VERTEX, fragment: LILY_FRAGMENT, samplers: { uWaves: 4, uGround: 8 } }),
        },
        flies: {
          mesh: createMesh(gl, quad(), instanced(createBuffer(gl, gl.ARRAY_BUFFER, flies), 16, [{ location: 3, size: 4, offset: 0 }])),
          program: engine.program({ vertex: FLY_VERTEX, fragment: FLY_FRAGMENT }),
        },
        // Textures of zero height and of even light, for the water where there is no simulation or no caustics.
        flat: createTexture(gl, { width: 1, height: 1, internalFormat: gl.RGBA8, format: gl.RGBA, type: gl.UNSIGNED_BYTE, data: new Uint8Array(4) }),
        even: createTexture(gl, {
          width: 1, height: 1, internalFormat: gl.RGBA8, format: gl.RGBA, type: gl.UNSIGNED_BYTE, data: new Uint8Array([32, 0, 0, 255]),
        }),
      };
      sim = createSim();
      caustics = createCaustics();
      all.forEach(figure => figure.gpu());
      meadow.gpu();
      pending = 1;
      changed = true;
    },
    theme,
    message(message) {
      switch (message.type) {
        case 'state':
          setState(message.state, message.quick, message.back, message.fresh);
          break;
        case 'palette':
          palette = message.palette || palette;
          theme();
          break;
        default:
      }
    },
    // (No ray: the pointer has left the scene.)
    hover(origin, direction) {
      const name = origin ? pick(origin, direction) : null;
      const next = takeable(name) ? name : null;

      if (next !== hovered) {
        hovered = next;
        changed = true;
      }

      // The pointer drawn over the water ruffles it.
      if (origin && !name && onWater(origin, direction, toPoint)) {
        if (Math.hypot(toPoint[0] - pointer.x, toPoint[1] - pointer.z) > 0.035) {
          splash(toPoint[0], toPoint[1], 1.6, -0.0032);
          pointer.x = toPoint[0];
          pointer.z = toPoint[1];
        }
      }
    },
    tap(origin, direction) {
      const name = pick(origin, direction);

      if (takeable(name)) {
        engine.send({ type: 'take', cargo: name === 'f' || name === 'boat' ? null : name });
      } else if (!name && onWater(origin, direction, toPoint)) {
        // A tap on the water: a drop.
        splash(toPoint[0], toPoint[1], 2.6, -0.02);
      }
    },
    motion() {
      if (engine.still) {
        crossing = null;
        hops = null;
        leap.start = -10;

        if (queue.length) {
          const { next } = queue.pop();

          queue.length = 0;
          play(next, false, false, true);
        }

        if (meal) {
          meal.u = meal.plan.end;
        }

        leap.splashed = true;
      }

      changed = true;
    },
    update(dt) {
      const animating = Boolean(crossing || meal || (hops && time - hops.start < HOP));

      if (!engine.still) {
        time += dt;

        if (crossing) {
          crossing.u += dt * crossing.rate;
        }

        if (meal) {
          meal.u += dt;
        }
      }

      if (meal && !meal.told && meal.u >= meal.plan.told) {
        // It is plain what has happened: the page can say so.
        meal.told = true;
        engine.send({ type: 'lost', state: meal.state });
      }

      if (hops && time - hops.start >= HOP) {
        hops = null;
      }

      if (!engine.still && time > nextFish) {
        leapNow();
      }

      place();
      water[0] = time;

      // The waves: a step a 60th of a second (at most three a frame), not at all under reduced motion.
      if (gpu && sim && !engine.still) {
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
      } else if (gpu && pending) {
        if (sim) {
          simulate(1);
        } else if (caustics) {
          drawCaustics();
          gl.bindFramebuffer(gl.FRAMEBUFFER, null);
          gl.enable(gl.DEPTH_TEST);
          gl.enable(gl.CULL_FACE);
        }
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

      const color = pass !== 'shadow';
      const reflection = pass === 'reflection';

      gl.activeTexture(gl.TEXTURE8);
      gl.bindTexture(gl.TEXTURE_2D, gpu.groundMap);

      // First the boat and all that can be in it; then its lid, which keeps the ground and the water out of it.
      figures.w.draw(pass);
      figures.g.draw(pass);
      figures.c.draw(pass);
      farmer.draw(pass);
      boat.draw(pass);
      oars.forEach(oar => oar.draw(pass));

      if (color) {
        if (!reflection) {
          lid.draw(pass);
        }

        const entry = gpu.ground.program.color;
        const u = entry.uniforms;

        gl.useProgram(entry.program);
        meadow.bind(u);
        gl.uniform3fv(u.uSoil, c.soil);
        gl.uniform3fv(u.uMud, c.mud);
        gl.uniform3fv(u.uSand, c.sand);
        gl.uniform3fv(u.uStone, c.stone);
        gl.uniform4fv(u.uWorn, worn);
        drawMesh(gl, gpu.ground.mesh);
      }

      fish.draw(pass);
      scenery.forEach(figure => figure.draw(pass));
      grove.draw(pass);

      if (!color) {
        return;
      }

      meadow.draw(pass);

      const reed = gpu.reeds.program.color;

      gl.useProgram(reed.program);
      gl.uniform1f(reed.uniforms.uTime, engine.still ? 0 : time);
      gl.uniform1f(reed.uniforms.uWind, engine.still ? 0 : 0.25);
      gl.uniform1f(reed.uniforms.uLean, 0.2);
      gl.uniform3fv(reed.uniforms.uBase, c.reedBase);
      gl.uniform3fv(reed.uniforms.uTip, c.reedTip);
      gl.uniform3fv(reed.uniforms.uDry, c.reedDry);
      gl.disable(gl.CULL_FACE);
      drawMesh(gl, gpu.reeds.mesh, REEDS);
      gl.enable(gl.CULL_FACE);

      if (!reflection) {
        // The water, on the reflection (unit 2, bound by the engine), the caustics (3), the waves (4) and the ground (8).
        const entry = gpu.water.program.color;
        const u = entry.uniforms;

        gl.useProgram(entry.program);
        gl.activeTexture(gl.TEXTURE3);
        gl.bindTexture(gl.TEXTURE_2D, caustics ? caustics.texture : gpu.even);
        gl.activeTexture(gl.TEXTURE4);
        gl.bindTexture(gl.TEXTURE_2D, sim ? sim.textures[sim.current] : gpu.flat);
        water[1] = engine.reflected ? 1 : 0;
        water[2] = caustics ? 1 : 0;
        gl.uniform4fv(u.uWater, water);
        gl.uniform1f(u.uHasWaves, sim ? 1 : 0);
        gl.uniform2f(u.uTexel, 1 / SIM_W, 1 / SIM_H);
        gl.uniform3fv(u.uScatter, c.scatter);
        gl.uniform3fv(u.uAbsorb, c.absorb);
        gl.uniform3fv(u.uFoam, c.foam);
        gl.uniform3fv(u.uSand, c.sand);
        gl.uniform3fv(u.uMud, c.mud);
        gl.uniform3fv(u.uStone, c.stone);
        gl.uniform3fv(u.uWeed, c.weed);
        gl.uniform3fv(u.uFirst, engine.camera.first);
        drawMesh(gl, gpu.water.mesh);

        // The lilies, on the waves, seen from both sides.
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
        gl.enable(gl.CULL_FACE);
      }

      // The fireflies at night, adding light (and blooming); pollen by day.
      const fly = gpu.flies.program.color;
      const dark = engine.dark;

      gl.useProgram(fly.program);
      gl.uniform1f(fly.uniforms.uTime, engine.still ? 0 : time);
      gl.uniform1f(fly.uniforms.uSize, dark ? 0.035 : 0.014);
      gl.uniform1f(fly.uniforms.uBlink, dark && !engine.still ? 1 : 0);
      gl.uniform4f(fly.uniforms.uColor, dark ? 2.2 : 1, dark ? 2.6 : 0.98, dark ? 0.7 : 0.9, dark ? 0 : 0.7);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.depthMask(false);
      gl.disable(gl.CULL_FACE);
      drawMesh(gl, gpu.flies.mesh, FLIES);
      gl.enable(gl.CULL_FACE);
      gl.depthMask(true);
      gl.disable(gl.BLEND);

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
