// The river crossing of Week 1 in 3D: a stretch of a small river and its banks, a rowing boat, and the four of the
// puzzle, all to the proportions of the real things: the farmer (farmer/), a man of 1.75 m in a straw hat, a grey wolf
// (wolf.js), a white goat (goat.js), and a cabbage (cabbage.js). They are alive while they wait (the wolf pants and wags, the goat
// chews, the cabbage's leaves stir). When the state changes by a crossing they go down to the boat at the pace of
// the real things, each foot planned, set down and left where it is until it is lifted again: an animal (quadruped.js) leaps in
// over the end of the boat and the rower's thwart and hops over the other thwart to the far end; the farmer (biped.js,
// motion.js) follows well behind it, lifts one foot after the other over the end of the boat, walks to his thwart, turns, step by
// step, and sits down facing the bank they leave (the boat has a rowing station at each end, and a pair of oars for each, which
// lie along its sides while nobody rows there), takes the oars, swings them out and rows, his hands on their grips, leaning into
// each stroke, the boat rocking as they board; on the other side the animal leaps out first, and he lays the oars down, stands
// up, walks to the end of the boat stepping high over the thwarts and climbs out. With the cabbage he stoops for it, carries it in
// both hands and sets it down behind his seat, and at the other bank in its place. A move that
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
// river, and by day pollen drifts. The waves also throw light up on the side of the boat (glimmer.js), and mist lies between
// the trees and over the far end of the river, with shafts of light in it (mist.js). The ground fades into the page at its edges,
// and into the mist. A tree that comes between the reader and the
// river, as they turn the view, loses its leaves and goes, and comes back when it is no longer in the way.
//
// The puzzle itself stays on the page (river-core.js, the code of the 2D figure); the scene is told each new state.
// A tap on a character on the farmer's bank, or on the boat, asks the page to make that move.
//
// The scene is made with { at, turn, lost, palette }: the state it begins in, the number of the last message that this state
// comes from (0: none), and whether the page knows already that the game is lost.
// Messages from the figure: state { state, turn, quick, back, fresh } (turn: its number, 1, 2, ...; back: a move taken back;
// fresh: a new game), palette { palette }.
// To the figure: take { cargo } (a tap; cargo null for the farmer alone), lost { state } (when it is plain that somebody
// has been eaten).
import cabbage from 'model:cabbage';
import man from 'model:farmer';
import goat from 'model:goat';
import wolf from 'model:wolf';
import { GOAL, ITEMS, meals, moves, side } from '../../river-core';
import { bend, onFoot, upright } from '../biped';
import { CABBAGE } from '../cabbage';
import { BOAT, FISH, HULL, OAR, ROWING, lilyMesh, oarlock } from '../characters';
import { FARMER } from '../farmer';
import { createFigure } from '../figures';
import { GOAT } from '../goat';
import { planMeal } from '../meal';
import { ankleOf, bow, CHEER, cheer, hold, lay, legTo, stepOver, stoop } from '../motion';
import { quad } from '../geometry';
import { createGrove, growPlants } from '../foliage';
import { GLIMMER_UNIT, createGlimmer, painted } from '../glimmer';
import { createBuffer, createFramebuffer, createMesh, createProgram, createTexture, drawMesh, finishProgram } from '../gpu';
import { linearRgb, normalize, srgbRgb } from '../math';
import { createMeadow, TURF } from '../meadow';
import { createMist } from '../mist';
import { fetchModel, meshOf } from '../models';
import { unhurried } from '../pace';
import { LEAPS, REST, footing, lastsLeap, leap as leapOf, legsOn, quadruped, setOut, sway, tread, walkThrough } from '../quadruped';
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
// How many of its cells a patch of the ground's mesh has.
const PATCH = [8, 23];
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
// The waves rise and fall by less than this (the deepest trough, 0.049, is the one that the boat's bow digs).
const SWELL = 0.06;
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
// Where an animal springs from as it leaps into the boat, and lands as it leaps out: its legs clear of the boat's end; and
// where it lands in the boat (the boat's metres, from its middle towards the bank): its feet between the two thwarts.
const SPRING = [W + 0.2, BOAT_Z];
const LANDS = { w: 0.035, g: -0.02 };
// The animals' ways on a bank (|x| and z, as above): from their places down to the boat, and from the boat to their places.
const WAYS = {
  w: { out: [SLOT.w, [1.79, -0.1], [1.78, 0.35], SPRING], home: [SPRING, [1.82, 0.5], [1.92, 0], SLOT.w] },
  g: { out: [SLOT.g, SPRING], home: [SPRING, [1.82, 0.92], SLOT.g] },
};
// Their bodies, by which they stand and walk (quadruped.js).
const BODY = { w: quadruped(WOLF.skeleton, WOLF.feet), g: quadruped(GOAT.skeleton, GOAT.feet) };
// The sizes of the characters: modelled in metres, they are at M; the cabbage (0.36 m across) is grown to 0.42 m.
const SIZE = { f: M, w: M, g: M, c: (0.42 / 0.36) * M };
// The heights of their tops, for their tags.
const TOP_OF = { f: 1.87 * M, w: 0.98 * M, g: 0.98 * M, c: 0.4 * M };
const NAMES = { f: 'farmer', w: 'wolf', g: 'goat', c: 'cabbage' };
// A crossing, at the pace of the real things: how fast the animals walk (scene units a second: the wolf 1.4 m/s, the goat
// 1.1 m/s) and how many seconds a cycle of their legs lasts; how long the farmer takes to step into the boat or out of it, to sit
// down and to stand up, to stoop for the cabbage, and to row; how fast the strokes come (radians a second); the quick crossings
// of the search; and the joy at the goal, in which each jumps so many times, one after another.
const SPEED = { w: 0.64, g: 0.5 };
const PERIOD = { w: 0.66, g: 0.64 };
const STEP = 1.25;
const SIT = 0.65;
const STAND = 0.5;
const BEND = 1.3;
const ROW = 2.8;
// (Two strokes: pull, swing forward, pull.)
const STROKE = (3 * Math.PI) / ROW;
// How long he takes to put the oars out, and to ship them again; for so long of it he is still sitting down, or already
// standing up.
const OARS_OUT = 1.2;
const OARS_IN = 1.1;
const AT_ONCE = 0.25;
const QUICK = { hop: 0.17, row: 0.26 };
const JUMPS = 2;
const JOY = { every: 1.22, after: { f: 0.02, w: 0.16, g: 0.4 }, lasts: 2.7 };
// How long after the rowing has begun the meal of a losing move does; how long it takes to wind a move back, and to finish a
// crossing for a reader who has already made the next move.
const MEAL_AFTER = 0.5;
const REWIND = 1.5;
const HURRY = 2;
// How high the middle of the goat's body is, about which it leans and falls (its metres).
const HIGH = 0.55;
// The farmer's legs (his metres): his hips and his ankles above his soles, his thigh and his shin; seated on a
// thwart, how high his hips are above the floorboards and how far ahead his feet, as he sits down (from standing that far
// before it) and as he rows, his legs stretched out under the oars; and how far short of the cabbage he stops to lift it
// (scene units), and how high above its foot he takes it, and how far to its sides.
const HIP = 0.92;
const STANDS = 0.918;
const ANKLE = 0.09;
const THIGH = 0.43;
const SHIN = 0.4;
const LEG = [HIP, ANKLE, THIGH, SHIN];
// The bones of his legs, the left one and the right one: the thigh, the shin, the foot; and where they turn.
const LEGS = [[8, 9, 12], [10, 11, 13]].map(bones => ({ bones, joints: bones.map(bone => FARMER.skeleton.find(([one]) => one === bone)[2]) }));
const SEAT_HIP = ROWING.high + 0.1;
const FEET_OUT = [0.32, 0.66];
// The pivots of his pelvis and his chest and his shoulder (his metres), and how much his chest leans as he holds something.
const TRUNK = [FARMER.skeleton[0][2], FARMER.skeleton[1][2], FARMER.arm.shoulder];
const LEAN = 0.07;
const REACH_DOWN = 0.41 * M;
// Where his palms lie (that of his left hand; his metres), which way his fingers run and the backs of his hands face, and
// which way his elbows point: on the cabbage, from its base, under it from both sides as it lies before him; and on his
// head as it is at rest, on his cheeks with his fingers over his ears.
const CARRY = { at: [0.18, 0.066, 0.02], fingers: [-0.16, -0.24, 0.95], out: [0.8, -0.6, 0], elbow: [1, -1, -0.4] };
const DESPAIR = { at: [0.089, 1.632, 0.004], fingers: [-0.08, 0.62, -0.78], out: [1, 0, 0.1], elbow: [0.65, -0.4, 0.8] };
// The end of the boat as he steps over it, a foot on either side of the stem: how far from the boat's middle its gunwale is
// there, and how high above the water, with its rail (the boat's metres).
const RIM = { at: HULL.length * 0.973, high: HULL.sheer + HULL.rise + 0.022 };
// The thwarts, which he steps over as he walks along the boat (x in the scene, from the boat's middle; his metres).
const THWARTS = [ROWING.seat, -ROWING.seat].map(x => ({ x: x * M, wide: 0.11, high: ROWING.high }));
// Where the oars lie while nobody rows with them (the boat's metres): on the thwarts, along the sides, out of everybody's
// way, a pair for each rowing station, side by side: that of the left end, that of the right end.
const STOWED = { y: HULL.floor + ROWING.high + 0.028, z: [0.25, 0.306] };
// How much of the time in which he puts the oars out his hands take to come to their grips.
const TAKEN = 0.3;
// The stroke (radians): how far the oars swing about the oarlocks, more towards the catch than towards the finish, and how
// they slope with their blades clear of the water, and how much more in it.
const SWEEP = { middle: 0.13, wide: 0.49 };
const SLOPE = { clear: 0.13, dip: 0.145 };
// Which way his elbows point (out from him, up, ahead) as he rows, at the catch and at the finish, and as he lifts the
// oars out and in.
const ELBOWS = { catch: [0.3, -1, -0.25], finish: [1, -0.6, -0.6], lift: [1, -0.4, -0.3] };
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

// The ground's mesh: its grid's points at their heights, with normals from the differences of their neighbours. Its triangles come
// patch by patch, row after row of them, so that those that cannot be seen are left out: of each patch, which indices are its own,
// its corners (the least and the greatest x, y and z), the ball it lies in, and the cone of its normals: its axis and how far they
// go from that. (Made a little at a time: pace.js.)
function* groundMesh() {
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

  const patches = [];
  let o = 0;

  for (let row = 0; row < GZ; row += PATCH[1]) {
    for (let column = 0; column < GX; column += PATCH[0]) {
      const first = o;

      for (let j = row; j < row + PATCH[1]; j++) {
        for (let i = column; i < column + PATCH[0]; i++) {
          const k = j * (GX + 1) + i;

          indices.set([k, k + GX + 1, k + 1, k + 1, k + GX + 1, k + GX + 2], o);
          o += 6;
        }
      }

      patches.push(patchOf(positions, indices.subarray(first, o), first));
    }

    yield;
  }

  return { positions, normals, indices, extra: null, patches };
}

function patchOf(positions, own, first) {
  const point = k => Array.from(positions.subarray(k * 3, k * 3 + 3));
  const points = Array.from(own, point);
  const [least, most] = [Math.min, Math.max].map(pick => [0, 1, 2].map(k => pick(...points.map(p => p[k]))));
  const middle = least.map((v, k) => (v + most[k]) / 2);
  const faces = [];

  for (let i = 0; i < points.length; i += 3) {
    const [a, b, c] = points.slice(i, i + 3);
    const [u, v] = [b, c].map(p => p.map((w, k) => w - a[k]));

    faces.push(normalize([0, 0, 0], [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]));
  }

  const axis = normalize([0, 0, 0], faces.reduce((sum, n) => sum.map((v, k) => v + n[k]), [0, 0, 0]));

  return {
    first, count: own.length, least, most, middle,
    radius: Math.max(...points.map(p => Math.hypot(...p.map((v, k) => v - middle[k])))),
    axis, spread: Math.acos(Math.min(1, ...faces.map(n => n.reduce((sum, v, k) => sum + v * axis[k], 0)))),
  };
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

// The slope of the water at a place, as the light sees it that makes the caustics and is thrown up on the boat.
const WAVES = `
uniform sampler2D uWaves;
uniform vec2 uTexel;
uniform float uTime;
${FINE_WAVES}
vec2 slopeOf(vec2 p) {
  vec2 uv = waterUv(p);

  return vec2(texture(uWaves, uv + vec2(uTexel.x, 0.0)).r - texture(uWaves, uv - vec2(uTexel.x, 0.0)).r,
    texture(uWaves, uv + vec2(0.0, uTexel.y)).r - texture(uWaves, uv - vec2(0.0, uTexel.y)).r) * ${f(WAVE_HEIGHT)} / (2.0 * ${SIM_TEXEL}) + fineWaves(p, uTime, 1.0);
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
  // (Where the land is higher than this the ragged edges of the shore do not come.)
  float ragged = above < 0.12 ? 0.03 * (noise(p * 7.0) - 0.5) + 0.03 * (noise(p * 23.0) - 0.5) : 0.0;
  Turf grass = turf(p, sward(p));
  // How bare the ground is.
  float bare = smoothstep(0.2, 0.6, 1.0 - smoothly.y);

  for (int i = 0; i < 12; i++) {
    vec4 w = uWorn[i];

    bare = max(bare, w.w * (1.0 - smoothstep(w.z * 0.35, w.z, length(p - w.xy))));
  }

  bare = max(bare, 1.0 - smoothstep(0.02, 0.085, above + ragged));

  float turfy = grass.light * 0.75 + 0.12 - 1.1 * bare;
  float grown = 1.0;
  vec3 earth = vec3(0.0);
  vec3 n = smoothly;

  // The earth, and the sand and the gravel at the water. (Where the turf is closed, whatever the crumbs, it does not show.)
  if (turfy < 0.265) {
    float crumbs = noise(p * 24.0) * 0.3 + noise(p * 67.0) * 0.4 + (pixel * 151.0 < 0.6 ? mix(noise(p * 151.0), 0.5, smoothstep(0.2, 0.6, pixel * 151.0)) : 0.5) * 0.3;
    float beach = 1.0 - smoothstep(0.015, 0.05, above + 0.7 * ragged);

    grown = smoothstep(-0.14, 0.14, turfy + 0.25 * (crumbs - 0.5));
    earth = mix(mix(uSoil, uMud, 0.35 + 0.4 * noise(p * 5.0)), uSand * vec3(0.8, 0.77, 0.72), beach) * (0.5 + 0.85 * crumbs);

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
  writeFading(shade(m, vWorld, n, v, meadowSun(vWorld, smoothly)), edgeFade(p), 1.0);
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
  writeFading(color, edgeFade(vWorld.xz), 1.0);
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
${GROUND}
${WAVES}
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
  vec2 slope = slopeOf(p.xz);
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
  vec3 color = uSand * (0.82 + 0.12 * ripples + 0.12 * noise(p * 90.0));

  // (Neither is worked out where there is none.)
  if (depth < 0.25) {
    float stones = smoothstep(0.55, 0.75, noise(p * 26.0)) * (1.0 - smoothstep(0.08, 0.25, depth));

    if (stones > 0.0) {
      color = mix(color, uStone * (0.7 + 0.5 * noise(p * 60.0)), stones);
    }
  }

  if (depth > 0.12) {
    float weed = smoothstep(0.55, 0.8, noise(p * 3.0 + 11.0)) * smoothstep(0.12, 0.3, depth);

    if (weed > 0.0) {
      color = mix(color, uWeed * (0.7 + 0.5 * noise(p * 40.0)), weed * 0.8);
    }
  }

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
  // (The sky, where nothing stands before it.)
  vec4 image = uWater.y > 0.5 ? texture(uReflection, gl_FragCoord.xy * uViewport.zw + n.xz * 0.045) : vec4(0.0);
  vec3 reflected = image.rgb / max(1.0 - max(max(image.r, image.g), image.b), 0.02);

  if (image.a < 1.0) {
    reflected = mix(sky(reflect(-v, n)), reflected, image.a);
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

  float foam = 0.0;

  // (At the shore; and where something has churned the water up.)
  if (depthHere < 0.009) {
    float churn = noise(vec2(p.x * 16.0, p.y * 9.0 - t * 0.9)) * 0.6 + noise(vec2(p.x * 37.0, p.y * 23.0 - t * 1.7)) * 0.4;

    foam = (1.0 - smoothstep(0.0, 0.006, depthHere + (churn - 0.5) * 0.006)) * 0.75;
  }

  if (state.b > 0.02) {
    float bubbles = noise(p * vec2(58.0, 42.0) + vec2(0.0, -t * 0.4)) * 0.6 + noise(p * 131.0) * 0.4;

    foam = max(foam, smoothstep(0.3, 0.75, state.b * 1.3 + (bubbles - 0.5) * 0.9) * 0.8 * smoothstep(0.02, 0.12, state.b));
  }

  foam = max(foam, smoothstep(0.5, 1.0, steep) * 0.5);

  vec3 lit = (irradiance(vec3(0.0, 1.0, 0.0)) + uLightColor.rgb * uLightDir.w * max(L.y, 0.0) * shadow) / PI;

  writeFading(mix(color, uFoam * lit, foam), edgeFade(p), 1.0);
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
  // (A point of light is a glow as wide on the picture from near as it is from further off, and none right before the eye.)
  float away = length(centre - uCamera.xyz);

  vGlow = mix(0.8, 0.15 + 0.85 * pow(max(0.0, sin(uTime * (1.1 + aFly.w * 0.8) + aFly.w * 40.0)), 4.0), uBlink) * smoothstep(0.12, 0.45, away);
  vCorner = aPosition.xz;
  gl_Position = uViewProj * vec4(centre + (right * aPosition.x + up * aPosition.z) * uSize * min(1.0, away / 2.2), 1.0);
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

  writeBare(uColor.rgb * a, a * uColor.a);
}
`;

// The mist: round about, where the land ends, among the trees; not over the four and the river, and always beyond what the reader
// looks at, from wherever they look. It is thickest low over the ground, where it drifts in wisps.
const AIR = `
float density(vec3 p, float beyond) {
  float high = max(p.y - ${f(LEVEL)}, 0.0);
  float edge = min(min(p.x - ${f(X0)}, ${f(X1)} - p.x), min(p.z - ${f(Z0)}, ${f(Z1)} - p.z));
  float there = (1.0 - smoothstep(1.2, 4.0, edge)) * smoothstep(-0.2, 1.4, beyond);
  float wisps = puffs(p * vec3(0.16, 0.3, 0.16) + uDrift) * 0.62 + puffs(p * vec3(0.43, 0.8, 0.43) - uDrift * 1.7) * 0.38;

  return there * (0.05 * exp(-0.4 * high) + 0.2 * exp(-1.6 * high) * (0.35 + 1.1 * smoothstep(0.36, 0.7, wisps)));
}
`;

// The parts of a pose that only a losing move has, at rest.
const CALM = {
  ahead: 0, prowl: 0, lunge: 0, jaws: 0, shake: 0, sniff: 0, notice: 0, graze: 0, low: 0, gape: 0, tug: 0, chew: 0, startle: 0, away: 1, buckle: 0,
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
const easeGently = t => t * t * t * (t * (t * 6 - 15) + 10);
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
      ground: yield* groundMesh(),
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
  const glimmer = createGlimmer(engine, {
    water: `${GROUND}${WAVES}`, samplers: { uWaves: 4, uGround: 8 }, set: setWaves, grid: plane(256, 64), scale: M,
  });
  const boat = createFigure(engine, BOAT.mesh(), { skin: painted(LEVEL, M), samplers: { uGlimmer: GLIMMER_UNIT }, bind: () => glimmer.bind() });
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

  engine.mist = createMist(engine, {
    within: [[X0, LEVEL, Z0], [X1, 2.7, Z1]], from: -0.2, beyond: 4, cast: () => grove.draw('shadow', 0.16), air: AIR,
  });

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
    x: 0, y: 0, z: 0, yaw: 0, calm: 1, walk: 0, sit: 0, bend: 0, holding: false, carried: false, stoop: null, lift: 0, back: 0,
    // Whether they stand in the boat, or are in the air in a quick crossing; an animal's leap (quadruped.js), and where it stood
    // before it fell over; the farmer on foot (biped.js), and his jump.
    aboard: false, hops: false, leap: null, stood: [0, 0], foot: null, cheer: null,
    // What a losing move brings (meal.js): stalking and biting, eating, being bitten and falling over, despair.
    ...CALM,
  }]));
  const canTake = { f: false, w: false, g: false, c: false, boat: false };
  const leap = { start: -10, x: 0, z: 0, heading: 0, splashed: true };
  const pointer = { x: 1e9, z: 1e9 };
  const c = {};
  let palette = (init && init.palette) || {};
  let state = (init && init.at) || 0;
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
  // (The waves rise and fall by less than this, and are never steeper than a half: see how the water's shader looks into it.)
  engine.reflection = { height: LEVEL, area: [-SX, Z0, SX, Z1], swell: SWELL, bend: 0.0225 };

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
  const meadow = createMeadow(engine, { noise: NOISE, land: `${GROUND}${SUNLIT}`, area: [X0, Z0, X1, Z1], height: ground, tufts });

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

    // By night the mist is brighter than the page, in the moonlight, and dark in the shade of the trees. By day it is as bright as
    // the page, which lights it from all sides, and thin, so that the trees keep their colours.
    const page = engine.studio.backdrop;

    engine.mist.sun.set(dark ? [0.36, 0.46, 0.66] : page.map(v => v * 0.5));
    engine.mist.sky.set(dark ? [0.045, 0.055, 0.09] : page.map((v, i) => v * [0.53, 0.55, 0.57][i]));
    engine.mist.thick = dark ? 1 : 0.3;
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
  // down into the boat or up out of it); roam (an animal's, along its way on a bank); leap (an animal's: from the bank into the
  // boat, over a thwart, out); sit and stand (on the thwart); bend (the farmer stooping to lift the cabbage or
  // to set it down); ride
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
    const facing = {};
    const landings = [];
    const roams = [];
    const land = p => ({ ground: p });
    const boat = x => ({ boat: x });
    const embark = sign => land([sign * EMBARK, BOAT_Z]);
    const spring = sign => land([sign * SPRING[0], SPRING[1]]);
    const yawTo = (a, b) => Math.atan2(b[0] - a[0], b[1] - a[1]);
    const add = (item, kind, length, extra = {}) => {
      const t0 = clock[item] || 0;
      const segment = { t0, t1: t0 + length, kind, faced: facing[item] ?? restYaw(s), ...extra };

      (plan[item] = plan[item] || []).push(segment);
      clock[item] = segment.t1;
      // (Into the boat, along it and out of it they face the way they cross.)
      facing[item] = segment.yaw ?? along(-s);

      return segment;
    };
    // The farmer's way on foot (biped.js), from one place to another, both on a bank or both in the boat, until he faces `face`
    // (if that isn't given, the way he goes).
    const onWay = (a, b, { face, holding = false } = {}) => {
      const [from2, to2] = [a, b].map(place => place.ground || [place.boat * M, BOAT_Z]);
      const yaw = face ?? yawTo(from2, to2);

      return {
        way: onFoot({ from: from2, to: to2, faces: [facing.f ?? restYaw(s), yaw], unit: M, floor: a.ground ? ground : () => 0, hurdles: a.ground ? [] : THWARTS }),
        aboard: !a.ground, yaw, holding,
      };
    };
    const walk = (a, b, how) => {
      const segment = onWay(a, b, how);

      add('f', 'walk', segment.way.lasts, segment);
    };
    // His step over the end of the boat, from the bank into it or out of it: how high the ground is there, and how it slopes.
    const step = (a, b, holding) => {
      const levels = [a, b].map(place => {
        const { y, pitch } = place.ground ? upright({ x: place.ground[0], z: place.ground[1], yaw: along(-s) }, ground, M).feet[0] : { y: ANKLE, pitch: 0 };

        return { high: y - ANKLE, slope: pitch };
      });
      const segment = add('f', 'step', STEP, { from: a, to: b, holding, levels });

      landings.push(segment.t0 + 0.5 * STEP);
    };
    // An animal's walk along its way on bank `sign`, from facing one way to facing another, until its last steps have brought its
    // feet under it.
    const roam = (item, sign, name, faced, yaw) => {
      const begin = clock[item] || 0;
      const way = walkThrough(WAYS[item][name].map(([x, z]) => [sign * x, z]), { speed: SPEED[item], from: faced, to: yaw });
      const segment = add(item, 'roam', way.lasts + REST * PERIOD[item], { way, yaw });

      roams.push({
        begin, end: name === 'out' ? segment.t1 : Infinity, period: PERIOD[item], first: setOut(begin, begin + way.lasts, PERIOD[item]), at: t => way.at(t - begin), unit: M,
      });

      return segment;
    };
    // Its leap from one place to another: how it leaps, and how it stands on the bank, before it or after it. The boat rocks as it
    // lands in it or pushes itself off.
    const leap = (item, how, a, b, stands) => {
      const [gather, push, , land] = LEAPS[how].times;
      const segment = add(item, 'leap', lastsLeap(LEAPS[how]), { how, from: a, to: b, stands });

      landings.push(how === 'out' ? segment.t0 + gather + push / 2 : segment.t1 - land);

      return segment;
    };
    // Where the farmer stops to stoop for the cabbage at `spot`, coming from `origin`: just short of it.
    const before = (spot, origin) => {
      const d = Math.hypot(origin[0] - spot[0], origin[1] - spot[1]) || 1;

      return [spot[0] + ((origin[0] - spot[0]) / d) * REACH_DOWN, spot[1] + ((origin[1] - spot[1]) / d) * REACH_DOWN];
    };
    const seat = s * ROWING.seat;
    const stand = s * (ROWING.seat + FEET_OUT[0]);
    const over = s * (REACH_DOWN / M - ROWING.cabbage);

    if (quick) {
      const { hop, row } = QUICK;

      movers.forEach(item => {
        const at = item === 'f' ? seat : item === 'c' ? -s * ROWING.cabbage : -s * ROWING.cargo;
        const yaw = item === 'f' ? along(s) : along(-s);

        add(item, 'hop', hop, { from: land(slotOf(item, s)), to: boat(at), yaw });
        add(item, 'ride', row, { at: boat(at), yaw, seated: item === 'f' });
        add(item, 'hop', hop, { from: boat(at), to: land(slotOf(item, to)), yaw: restYaw(to) });
      });

      return {
        plan, rowStart: hop, rowEnd: hop + row, putOut: hop, ship: hop, arrives: 2 * hop + row, end: 2 * hop + row, landings: [hop, hop + row], roams, from,
      };
    }

    // Down to the boat: the animal first (it leaps in over the rower's thwart and on over the other to the far
    // end), the farmer after it, well clear of it; or the farmer alone, fetching the cabbage on his way if it is his cargo.
    let fromF = slotOf('f', s);

    if (animal) {
      const here = roam(animal, s, 'out', restYaw(s), along(-s));
      const [x, z] = spring(s).ground;
      const lands = boat(s * LANDS[animal]);
      const into = leap(animal, 'in', spring(s), lands, standing(animal, { x, z, yaw: along(-s) }, groundHeight(x, z), roams[0], here.t1));

      leap(animal, 'over', lands, boat(-s * ROWING.cargo));

      const lead = into.t1 + 0.65 - onWay(land(fromF), embark(s), { face: along(-s) }).way.lasts;

      if (lead > 0) {
        add('f', 'wait', lead, { at: land(fromF), yaw: restYaw(s) });
      }
    } else if (holding) {
      const spot = slotOf('c', s);
      const stop = before(spot, fromF);

      walk(land(fromF), land(stop));
      add('f', 'bend', BEND, { at: land(stop), yaw: yawTo(stop, spot), act: 'lift', spot: land(spot) });
      fromF = stop;
    }

    walk(land(fromF), embark(s), { holding, face: along(-s) });

    // Into the boat: a step over its end, down from the bank, along it to the thwart, round to face the bank, and down onto
    // the thwart. With the cabbage, he first carries it past his thwart and sets it down behind his seat.
    step(embark(s), boat(s * ROWING.near), holding);

    if (holding) {
      walk(boat(s * ROWING.near), boat(over), { holding });
      add('f', 'bend', BEND, { at: boat(over), yaw: along(-s), act: 'set', spot: boat(-s * ROWING.cabbage) });
      walk(boat(over), boat(stand));
    } else {
      walk(boat(s * ROWING.near), boat(stand), { face: along(s) });
    }

    add('f', 'sit', SIT, { from: boat(stand), to: boat(seat), yaw: along(s) });

    // Across: he puts the oars out and rows, and as the boat touches the bank he ships them.
    const rowStart = clock.f + OARS_OUT - AT_ONCE;
    const rowEnd = rowStart + ROW;
    const out = rowEnd + 0.05;

    add('f', 'ride', rowEnd + OARS_IN - AT_ONCE - clock.f, { at: boat(seat), yaw: along(s), seated: true });

    if (animal) {
      add(animal, 'ride', out - clock[animal], { at: boat(-s * ROWING.cargo), yaw: along(-s) });

      // Out: the animal leaps onto the bank and goes to its place.
      const [x, z] = spring(to).ground;

      leap(animal, 'out', boat(-s * ROWING.cargo), spring(to), standing(animal, { x, z, yaw: along(to) }, groundHeight(x, z)));
      roam(animal, to, 'home', along(to), restYaw(to));
    }

    // The farmer stands, turns, walks to the far end of the boat over both thwarts (taking up the cabbage on the
    // way), steps out onto the bank, sets the cabbage down at its place and goes to his own.
    add('f', 'stand', STAND, { from: boat(seat), to: boat(stand), yaw: along(s) });

    if (holding) {
      walk(boat(stand), boat(over));
      add('f', 'bend', BEND, { at: boat(over), yaw: along(-s), act: 'lift', spot: boat(-s * ROWING.cabbage) });
      walk(boat(over), boat(-s * ROWING.near), { holding });
    } else {
      walk(boat(stand), boat(-s * ROWING.near));
    }

    step(boat(-s * ROWING.near), embark(to), holding);

    let toF = embark(to).ground;

    if (holding) {
      const spot = slotOf('c', to);
      const stop = before(spot, toF);

      walk(land(toF), land(stop), { holding });
      add('f', 'bend', BEND, { at: land(stop), yaw: yawTo(stop, spot), act: 'set', spot: land(spot) });
      toF = stop;
    }

    walk(land(toF), land(slotOf('f', to)), { face: restYaw(to) });

    // The cabbage: on the ground, in his hands from the moment he lifts it, in the boat where he set it down, and so
    // on (each change at the bottom of his stoop).
    if (holding) {
      const stoops = plan.f.filter(segment => segment.kind === 'bend');
      const bends = stoops.map(segment => (segment.t0 + segment.t1) / 2);
      const spots = [land(slotOf('c', s)), boat(-s * ROWING.cabbage), land(slotOf('c', to))];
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
      plan, rowStart, rowEnd, putOut: OARS_OUT, ship: OARS_IN, arrives: clock.f, end: Math.max(...Object.values(clock), out + 1), landings, roams, from,
    };
  }

  // How an animal stands on the ground at `here` ({ x, z, yaw }; quadruped.js: its body along the slope, its feet), the heights
  // from y (the scene's); its feet at their places under it or, t seconds into a walk, where they are then.
  function standing(item, here, y, roam = null, t = 0) {
    const { legs } = BODY[item];
    const [c, s] = [Math.cos(here.yaw), Math.sin(here.yaw)];
    const high = (x, z) => (ground(x, z) - y) / M;
    const under = legs.map(({ aside, sole }) => high(here.x + (c * aside + s * sole[1]) * M, here.z + (-s * aside + c * sole[1]) * M));

    return {
      stance: footing(BODY[item], (under[0] + under[1]) / 2, (under[2] + under[3]) / 2),
      feet: roam ? tread(BODY[item], t, roam).map(({ x, z, air, step }, k) => {
        const [dx, dz] = [(x - here.x) / M, (z - here.z) / M];

        return [high(x, z), s * dx + c * dz, c * dx - s * dz - legs[k].aside, air, step];
      }) : legs.map(({ sole }, k) => [under[k], sole[1], 0, 0, 0]),
    };
  }

  // How it stands on the floorboards, so high above where the heights are measured from; and the same stand, so much higher.
  const onBoards = (item, high = 0) => ({ stance: { height: high, ahead: 0, pitch: 0 }, feet: BODY[item].legs.map(({ sole }) => [high, sole[1], 0, 0, 0]) });
  const raised = ({ stance, feet }, up) => ({ stance: { ...stance, height: stance.height + up }, feet: feet.map(([y, ...rest]) => [y + up, ...rest]) });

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

    if (item === 'f') {
      // (He leaves his ease as he sets out, and takes it again at the end of it.)
      const waits = segments[0].kind === 'wait' ? segments[0].t1 : 0;

      p.calm = 1 - easeInOut(clamp01(Math.min((u - waits) / 0.4, (crossing.arrives - u) / 0.5)));
    }

    switch (segment.kind) {
      case 'wait':
      case 'rest':
      case 'ride':
      case 'bend': {
        placeAt(segment.at, u, fromPoint);
        p.x = fromPoint[0];
        p.y = fromPoint[1];
        p.z = fromPoint[2];
        p.aboard = segment.at.boat !== undefined;

        if (segment.yaw !== undefined) {
          p.yaw = segment.yaw;
        }

        if (segment.kind === 'ride') {
          p.sit = segment.seated ? 1 : 0;
        }

        if (segment.kind === 'bend') {
          // (At the bottom of it he takes a moment to grasp the cabbage, or to let go of it.)
          p.bend = easeInOut(clamp01(Math.min(a, 1 - a) / 0.42));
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
        const [low, high] = [segment.from, segment.to].map((place, k) => (place.ground ? segment.levels[k].high * M : deckY()));
        const rise = (high - low) / M;

        p.step = stepOver(a, {
          far: Math.abs(toPoint[0] - fromPoint[0]) / M,
          rise,
          rail: { at: Math.abs(end - fromPoint[0]) / M, high: (boatY - low) / M + RIM.high },
          slopes: segment.levels.map(({ slope }) => slope),
          leg: LEG,
        });
        p.aboard = (a < 0.5 ? segment.from : segment.to).boat !== undefined;
        p.poise = Math.sin(Math.PI * a);
        p.x = fromPoint[0] + Math.sign(toPoint[0] - fromPoint[0]) * p.step.hips * M;
        p.y = low;
        p.z = BOAT_Z;
        p.yaw = along(crossing.to);
        p.holding = Boolean(segment.holding);
        p.grasp = p.holding ? 1 : 0;
        break;
      }
      case 'walk': {
        const now = segment.way.at(u - segment.t0);
        const over = segment.aboard ? boatAt(u) : 0;

        // (His weight over the foot that bears him.)
        p.x = over + now.x + Math.cos(now.yaw) * now.sway * M;
        p.z = now.z - Math.sin(now.yaw) * now.sway * M;
        p.y = segment.aboard ? deckY() : groundHeight(p.x, p.z);
        p.yaw = now.yaw;
        p.walk = now.walk;
        p.aboard = segment.aboard;
        p.foot = { ...now, over };
        p.holding = segment.holding;
        p.grasp = p.holding ? 1 : 0;
        break;
      }
      case 'sit':
      case 'stand': {
        // Down onto the thwart, or up from it: his feet stay where they are. (Gently at both ends: as he stands almost
        // straight, his knees turn far for a small way down.)
        const e = easeGently(a);

        placeAt(segment.from, u, fromPoint);
        placeAt(segment.to, u, toPoint);
        p.x = fromPoint[0] + (toPoint[0] - fromPoint[0]) * e;
        p.y = fromPoint[1];
        p.z = fromPoint[2];
        p.yaw = segment.yaw;
        p.aboard = true;
        p.sit = segment.kind === 'sit' ? e : 1 - e;
        break;
      }
      case 'roam': {
        const now = segment.way.at(u - segment.t0);

        p.x = now.x;
        p.z = now.z;
        p.y = groundHeight(p.x, p.z);
        p.yaw = now.yaw;
        p.walk = now.walk;
        break;
      }
      case 'leap': {
        placeAt(segment.from, u, fromPoint);
        placeAt(segment.to, u, toPoint);

        // (All heights from what it stands on as it sets out.)
        const up = (toPoint[1] - fromPoint[1]) / M;

        p.leap = leapOf(a * lasts, LEAPS[segment.how], {
          far: Math.abs(toPoint[0] - fromPoint[0]) / M,
          from: segment.from.ground ? segment.stands : onBoards(item),
          to: segment.to.ground ? raised(segment.stands, up) : onBoards(item, up),
          body: BODY[item],
        });
        p.x = fromPoint[0] + Math.sign(toPoint[0] - fromPoint[0]) * p.leap.gone * M;
        p.y = fromPoint[1];
        p.z = BOAT_Z;
        p.yaw = along(crossing.to);
        break;
      }
      case 'hop': {
        placeAt(segment.from, u, fromPoint);
        placeAt(segment.to, u, toPoint);

        const f = easeInOut(a);

        for (let k = 0; k < 3; k++) {
          p['xyz'[k]] = fromPoint[k] + (toPoint[k] - fromPoint[k]) * f;
        }

        p.y += (0.06 + 0.12 * Math.hypot(toPoint[0] - fromPoint[0], toPoint[2] - fromPoint[2])) * Math.sin(Math.PI * a);
        p.yaw = segment.faced + wrap(segment.yaw - segment.faced) * f;
        p.aboard = true;
        p.hops = true;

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
    p.calm = 1;
    p.walk = 0;
    p.sit = 0;
    p.bend = 0;
    p.step = null;
    p.poise = 0;
    p.leap = null;
    p.aboard = false;
    p.hops = false;
    p.foot = null;
    p.cheer = null;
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
      }

      // (Where its feet are; it falls over to one side of them.)
      p.stood[0] = p.x;
      p.stood[1] = p.z;

      if (p.aside) {
        p.x += p.aside * Math.cos(p.yaw) * M;
        p.z -= p.aside * Math.sin(p.yaw) * M;
      }

      if (meal && meal.there.includes(item)) {
        p.y = groundHeight(p.x, p.z);
      }

      // The goal: they jump for joy, one after another.
      if (hops && item !== 'c') {
        const since = time - hops.start - JOY.after[item];
        const n = Math.floor(since / JOY.every);
        const t = since - n * JOY.every;

        if (n >= 0 && n < JUMPS && t < (item === 'f' ? CHEER : lastsLeap(LEAPS.joy))) {
          if (item === 'f') {
            p.cheer = cheer(t);
          } else {
            const here = standing(item, p, p.y);

            p.leap = leapOf(t, LEAPS.joy, { far: 0, from: here, to: here, body: BODY[item] });
          }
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
  const grip = new Float32Array(12);
  const held = new Float32Array(3);

  function fromFarmer(x, y, z, out, o = 0) {
    const f = pose.f;
    const c = Math.cos(f.yaw);
    const s = Math.sin(f.yaw);

    out[o] = f.x + (c * x + s * (z - f.back)) * M;
    out[o + 1] = f.y + f.lift + y * M;
    out[o + 2] = f.z + (-s * x + c * (z - f.back)) * M;

    return out;
  }

  function toFarmer(x, y, z) {
    const f = pose.f;
    const c = Math.cos(f.yaw);
    const s = Math.sin(f.yaw);
    const dx = (x - f.x) / M;
    const dz = (z - f.z) / M;

    return [c * dx - s * dz, (y - f.y - f.lift) / M, s * dx + c * dz + f.back];
  }

  // The figures in their poses: idle life, walking, carrying, stooping, sitting and rowing, a meal, joy.
  function posed() {
    const t = engine.still ? 0 : time;
    const joy = hops ? easeInOut(clamp01((time - hops.start) / 0.45)) * easeInOut(clamp01((hops.start + JOY.lasts - time) / 0.45)) : 0;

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

  // How an animal holds itself now: as it leaps, or on its feet, wherever its walk has set them down (`u`: where in the cycle of
  // it it is); lower as it stalks, throws itself forward, eats what is left close to the ground or gives way.
  function bearing(item) {
    const p = pose[item];

    if (p.leap) {
      return { ...p.leap, ahead: 0, u: 0 };
    }

    const eating = meal && meal.there.includes(item);
    const now = eating ? Math.max(0, meal.u) : crossing ? crossing.u : 0;
    const roam = eating ? meal.plan.roams[item] : crossing && crossing.plan[item] && crossing.roams.find(one => now >= one.begin && now <= one.end);
    const [x, z] = p.stood;
    const { stance: level, feet } = p.aboard ? onBoards(item) : standing(item, { x, z, yaw: p.yaw }, groundHeight(x, z), roam || null, now);
    const u = roam ? (now - roam.begin) / roam.period + roam.first : 0;
    const swing = sway(BODY[item], u, p.walk);
    const stance = {
      height: level.height + swing.height - 0.08 * p.prowl - 0.03 * p.lunge - 0.07 * p.buckle - 0.03 * p.graze * p.low,
      ahead: p.ahead,
      pitch: level.pitch + swing.pitch + 0.06 * p.lunge + 0.12 * p.graze * p.low,
    };

    // (As it throws itself forward, one forefoot reaches out.)
    feet[0][0] += 0.05 * p.lunge;
    feet[0][1] += (p.ahead + 0.12) * p.lunge;

    return { ...stance, legs: legsOn(BODY[item], stance, level.pitch, p.walk, feet), push: 0, reach: 0, u };
  }

  // An animal: how it stands, walks and leaps (quadruped.js), its idle life (the wolf pants and wags, looks about; the goat
  // chews, flicks its tail), and what a losing move brings (meal.js): the wolf stalks low, throws itself forward, bites and
  // shakes; the goat eats, starts, gives way and lies on its side, its legs and its neck slack.
  function animalPose(item, t) {
    const p = pose[item];
    const figure = figures[item];
    const w = p.walk;
    const wolf = item === 'w';
    const { height, ahead, pitch, legs, push, reach: reaches, u } = bearing(item);
    // How much of its bearing is left in its limbs. (The legs that are uppermost when it lies sink towards the ground.)
    const slack = p.slump;
    const taut = 1 - slack;

    BODY[item].legs.forEach(({ bones, front }, k) => {
      const side = k % 2 ? -1 : 1;
      const [lying, bent] = front ? [side > 0 ? -0.12 : -0.3, side > 0 ? 0.3 : 0.12] : [side > 0 ? 0.05 : 0.2, 0.12];
      const [up, over, out] = legs[k].slice(bones.length);

      bones.forEach((bone, i) => figure.pose(bone, legs[k][i] * taut + [lying, bent, -0.1][i] * slack, 0,
        i ? 0 : out * taut - p.away * slack * (side === p.away ? 0.3 : 0.1)));
      figure.shift(bones[0], -up * Math.sin(out) * taut, up * Math.cos(out) * taut, over * taut);
    });

    figure.pose(1, pitch, 0, p.fall);
    p.lift = (height + p.sunk) * M;
    figure.place(p.x + Math.sin(p.yaw) * ahead * M, p.y + p.lift, p.z + Math.cos(p.yaw) * ahead * M, p.yaw);
    figure.scale(SIZE[item], SIZE[item], SIZE[item]);

    // It nods as it walks, and holds its head level as its body tips, looking where it is going to land.
    const nod = 0.05 * w * Math.sin(2 * TAU * u) * (1 - 0.6 * p.prowl) - 0.5 * pitch - 0.1 * push + 0.14 * reaches;
    const calm = settle(item, (1 - w) * (1 - p.lunge) * (1 - p.notice) * (1 - p.prowl) * (p.leap ? 0 : 1));

    if (wolf) {
      // It pants, its mouth open, its tail wagging (fast when happy); it looks along the river and, now and then, at
      // the reader. Stalking, it carries its head low and still, its mouth shut and its eyes on the goat.
      const look = (0.3 * Math.sin(t * 0.31) + 0.85 * Math.max(-1, Math.min(1, -2 * Math.sin(p.yaw))) * easeInOut(clamp01(2.2 * Math.sin(t * 0.19 + 0.9) - 0.9))) * calm * (1 - p.sniff);
      const eye = glance(p, pose.g) * Math.max(p.notice, 0.8 * p.prowl * (1 - p.lunge));
      const pant = (0.24 + 0.05 * Math.sin(t * 9) * (1 - 0.6 * w)) * (1 - 0.85 * Math.max(p.prowl, p.notice)) * (1 - 0.6 * p.sniff);

      figure.pose(WOLF.neck, 0.05 * Math.sin(t * 0.7) * calm + 0.34 * p.prowl + 0.12 * p.lunge + 0.85 * p.sniff + nod,
        0.4 * look + 0.45 * eye + 0.16 * p.shake * Math.sin((meal ? meal.u : 0) * 30 + 1), 0.1 * p.shake * Math.sin((meal ? meal.u : 0) * 30));
      figure.pose(WOLF.head, 0.16 - 0.26 * p.prowl - 0.1 * p.lunge + 0.2 * p.sniff + 0.02 * Math.sin(t * 0.9), 0.6 * look + 0.5 * eye,
        0.04 * Math.sin(t * 0.43) * calm);
      figure.pose(WOLF.jaw, Math.max(0.02, pant + p.jaws), 0, 0);
      figure.pose(WOLF.tail, 0.12 + 0.15 * w + 0.1 * p.prowl + 0.5 * push, Math.sin(t * (hops ? 15 : 3)) * (hops ? 0.5 : 0.16) * (1 - 0.5 * w) * (1 - p.prowl), 0);
    } else {
      // It chews, flicks its tail, glances about. Eating, it brings its mouth to the cabbage, bite by bite, and tugs;
      // hearing the wolf it looks round; lying, its neck is stretched out on the ground.
      const chewing = Math.max(p.chew, (1 - w) * (1 - p.graze) * (1 - p.startle) * taut);
      const turn = 0.36 * Math.sin(t * 0.23 + 1) * calm * (1 - p.graze) + 0.42 * p.startle * glance(p, pose.w);
      const flick = Math.max(0, Math.sin(t * 0.83 + 2)) ** 6 * Math.sin(t * 24);
      let neck = 0.05 * Math.sin(t * 0.5) * calm + nod - 0.22 * p.startle + 0.3 * p.buckle;
      let head = 0.03 * Math.sin(t * 0.37 + 2) * calm + 0.12 * p.startle;

      if (p.graze > 0) {
        // (From the root of the neck, as its body has sunk and leans.)
        const up = p.height / M - height - HIGH;
        const off = p.reach / M;
        const [down, over] = bow(up * Math.cos(pitch) + off * Math.sin(pitch) + HIGH - GOAT.root[0],
          off * Math.cos(pitch) - up * Math.sin(pitch) - GOAT.root[1], GOAT.poll, GOAT.mouth);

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

  // The farmer. He is on his feet, which are where they stand, walk (biped.js) or, as he steps over the end of the boat or sits,
  // where that takes them; his hips are above them, lower as he stoops, bends his knees or sits down, and his legs reach from the
  // ones to the others. His spine leans into what he does (stooping, carrying, the stroke), and turns ahead of him as he turns; his
  // head looks about. His hands close round the oars' grips while he rows, lie under the cabbage while he carries it and on his head
  // when he has lost (all found by reaching: motion.js, hold and lay; farmer/fingers.js); otherwise his arms swing against his legs
  // as he walks, rest on his thighs when he sits, and are thrown up as he jumps for joy, off his toes and down onto bent knees.
  function farmerPose(t, joy) {
    const f = pose.f;
    const { bend: sinks, high: flies, point } = f.cheer || { bend: 0, high: 0, point: 0 };
    const deck = f.aboard ? deckY() : 0;
    const on = { sway: 0, list: 0, twist: 0, swing: 0, lead: 0, over: 0, ...(f.foot || upright(f, f.aboard ? () => 0 : ground, M, 0.7 * point)) };
    const down = stoop(f.bend, LEG, TRUNK);
    // Sitting down, his hips go back and down over his feet. Seated, he stretches his legs out under the oars as he takes
    // them, one after the other, his heels on the floorboards.
    const seated = f.sit > 0 && [0.2, 0.42].map(late => {
      const a = f.sit * easeInOut(clamp01((oarsOut - late) / 0.55));

      return legTo(ANKLE - STANDS + (STANDS - SEAT_HIP) * f.sit + 0.018 * a, FEET_OUT[0] * f.sit + (FEET_OUT[1] - FEET_OUT[0]) * a, THIGH, SHIN, -0.26 * a);
    });
    // Standing at his ease, he puts his weight on his left leg: that hip is higher, the other knee gives a little.
    const eased = f.calm * (1 - f.walk) * (1 - f.sit) * (1 - joy);
    const tilt = 0.045 * eased + on.list;
    // His legs where he sits or steps over something, and how much he does.
    const own = seated || (f.step ? f.step.legs : [[0, 0, 0], [0, 0, 0]]);
    const much = f.hops ? 1 : seated ? 1 - f.calm * (1 - clamp01(8 * f.sit)) : easeInOut(clamp01(3 * f.poise));
    const lowest = Math.min(...(seated || [[down.thigh - 0.66 * sinks, down.knee + 1.24 * sinks]]).map(([hip, knee]) => ankleOf(hip, knee, THIGH, SHIN)[0]));
    const rowed = f.sit * easeInOut(oarsOut);
    // How far he is through a pull: 0 at the catch, 1 at the finish. And how much he leans to take the grips before him.
    const finish = (1 - Math.sin(stroke)) / 2;
    // (He lifts them with his back, on long arms.)
    const fetch = f.sit * easeInOut(clamp01(Math.min(oarsOut / TAKEN, (0.72 - oarsOut) / (0.72 - TAKEN))));
    // His back swings from the hips, as in rowing, and bends a little on top of that.
    const back = 0.8 * fetch + (0.18 - 0.44 * finish) * rowed;
    // How far his pelvis is turned forward, in rowing and in stooping (his thighs are held against it).
    const hinge = 0.4 * back + down.pelvis;
    // How high his hips are over his feet, standing, and how much lower he has gone.
    const stands = (on.hips - HIP + flies - 0.0042 * eased) * M + deck - f.y;
    const sunk = (-(HIP - ANKLE) - lowest - (TRUNK[0][1] - HIP) * (1 - Math.cos(hinge))) * M;

    f.lift = f.step ? stands + ((f.step.height - HIP) * M - stands) * much : stands * (1 - much) + sunk;
    f.back = down.back;

    farmer.place(f.x - Math.sin(f.yaw) * f.back * M, f.y + f.lift, f.z - Math.cos(f.yaw) * f.back * M, f.yaw);
    farmer.scale(M, M, M);
    farmer.pose(1, hinge, on.twist, tilt);
    farmer.pose(2, 0.04 * f.walk + 0.2 * f.poise + LEAN * f.grasp + down.chest + 0.55 * Math.sin(Math.PI * f.sit) * (1 - rowed) + 0.6 * back + 0.3 * sinks,
      -0.8 * on.twist + 0.3 * on.lead, -1.5 * tilt);
    farmer.pose(3, 0.4 * Math.sin(Math.PI * f.bend) - 0.12 * f.bend - 0.1 * rowed + 0.16 * f.grief, 0.22 * Math.sin(t * 0.45) * (1 - f.walk) * (1 - rowed) * (1 - f.bend) * (1 - f.grief)
      + 0.2 * Math.sin(t * 2.6) * f.grief + 0.5 * on.lead, 0.8 * tilt);

    const hips = Float32Array.from(farmer.bone(1));

    LEGS.forEach(({ bones, joints }, k) => {
      const side = k ? -1 : 1;
      const { x, y, z, yaw, pitch } = on.feet[k];
      const [swing, turn, foot] = own[k];
      const [low, ahead] = ankleOf(swing, turn, THIGH, SHIN);
      const there = [low, ahead].map((v, i) => joints[0][0] * hips[4 * i + 4] + joints[0][1] * hips[4 * i + 5] + joints[0][2] * hips[4 * i + 6] + hips[4 * i + 7] + v);
      const here = toFarmer(x + on.over, deck + (y + flies) * M, z);
      const turned = wrap(yaw - f.yaw) * (1 - much);

      // (His knees a little apart as he sits.)
      bend(farmer, 1, bones, joints, {
        at: [joints[2][0] + 0.03 * side * f.sit, there[0], there[1]].map((v, i) => here[i] + (v - here[i]) * much),
        yaw: turned,
        pitch: pitch + (swing + turn + foot - pitch) * much,
        knee: 0.6 * turned + 0.1 * side * f.sit,
      });
    });

    // The arms, by their angles (the rest pose holds them out from his sides: brought down here).
    const idle = 0.04 * Math.sin(t * 1.3);
    const up = (angle, high) => angle + (high - angle) * joy * (1 - 0.75 * sinks);

    [[4, 5, 14, 1], [6, 7, 15, -1]].forEach(([upper, lower, hand, side], k) => {
      const against = 0.3 * side * Math.max(-1, Math.min(1, on.swing / 0.62));
      const swing = against + idle * side;
      const down = -0.3 * side;
      const resting = f.sit * (1 - rowed);

      // (Stepping over the end of the boat, he holds them out a little to keep his balance.)
      farmer.pose(upper, up((swing - 0.16 * f.poise) * (1 - resting) - 0.5 * resting, -2.6), 0,
        up(down + 0.08 * side * resting + 0.26 * side * f.poise, 0));
      farmer.pose(lower, up(-(0.2 + (0.25 + 0.3 * Math.max(0, -against)) * f.walk + 0.4 * f.poise) * (1 - resting) - 0.95 * resting, -0.2), 0, 0);
      farmer.pose(hand, 0, 0, 0);
    });

    farmer.shape(0, 0);

    // The hands that hold something: the oars' grips, from when he takes them where they lie until he has laid them down
    // again, or the cabbage, at the carry point before him (lower while he stoops, down to where it lies).
    if (rowed > 0) {
      const taken = f.sit * easeInOut(easeInOut(clamp01(oarsOut / TAKEN)));
      const closed = easeInOut(clamp01((taken - 0.85) / 0.15));
      const rows = easeInOut(clamp01((oarsOut - 0.6) / 0.4));
      const [out, above, ahead] = ELBOWS.lift.map((v, i) => v + (ELBOWS.catch[i] + (ELBOWS.finish[i] - ELBOWS.catch[i]) * finish - v) * rows);

      // (His fingers stretch on the way there, and close.)
      farmer.shape(closed, easeInOut(clamp01(taken / 0.4)) * (1 - closed));

      for (let k = 0; k < 2; k++) {
        const side = k === 0 ? 1 : -1;
        // (The oar on this side of him, whichever way he faces.)
        const [x, y, z, ...end] = grip.subarray(...(-Math.sin(f.yaw) * side > 0 ? [0, 6] : [6, 12]));
        const at = toFarmer(x, y, z);

        hold(farmer, ARMS[k], FARMER.arm, side, { at, along: toFarmer(...end).map((v, i) => v - at[i]) }, [out * side, above, ahead], taken);
      }
    } else if (f.grief > 0 || f.grasp > 0) {
      // His head in his hands (they go with it as he shakes it), or the cabbage. His fingers stretch to lie along it.
      const { at, fingers, out, elbow } = f.grief > 0 ? DESPAIR : CARRY;
      const much = f.grief > 0 ? f.grief : f.grasp;
      const head = farmer.bone(3);
      const from = f.grief > 0 ? 0 : carried();
      const [place, way] = from
        ? [p => p.map((v, i) => v + from[i]), p => p]
        : [p => [3, 7, 11].map(r => head[r - 3] * p[0] + head[r - 2] * p[1] + head[r - 1] * p[2] + head[r]), p => [0, 4, 8].map(r => head[r] * p[0] + head[r + 1] * p[1] + head[r + 2] * p[2])];

      farmer.shape(0, much);

      ARMS.forEach((bones, k) => {
        const left = ([x, ...rest]) => [k === 0 ? x : -x, ...rest];

        lay(farmer, bones, FARMER.arm, k === 0 ? 1 : -1, { at: place(left(at)), fingers: way(left(fingers)), out: way(left(out)) }, left(elbow), much,
          [0, 0, from ? 0 : 0.2 * Math.sin(Math.PI * much)]);
      });
    }
  }

  // The bones of the farmer's arms, the left one and the right one.
  const ARMS = [{ parent: 2, upper: 4, lower: 5, hand: 14 }, { parent: 2, upper: 6, lower: 7, hand: 15 }];

  // Where the cabbage is in the farmer's figure (his metres; its base) when he holds it or stoops for it: before his
  // belly (higher as he lifts his knee over the end of the boat), or, at the bottom of a stoop, where it lies; between the
  // two it swings on the length of his arms, so that it passes before his knees.
  function carried() {
    const f = pose.f;
    const high = [0, 0.86 + 0.17 * f.poise, 0.33];

    if (!f.stoop) {
      return high;
    }

    placeAt(f.stoop.spot, crossing ? crossing.u : 0, fromPoint);

    const x = toFarmer(fromPoint[0], fromPoint[1], fromPoint[2])[0];
    const low = [(fromPoint[1] - f.y) / M, Math.hypot(fromPoint[0] - f.x, fromPoint[2] - f.z) / M];
    const shoulder = b => stoop(b, LEG, TRUNK, LEAN).shoulder;
    // From his shoulders to his hands: how far, and at what angle from straight down, standing and at the bottom.
    const [[far, swung], [deep, hung]] = [[high.slice(1), 0], [low, 1]].map(([[y, z], b]) => {
      const [sy, sz] = shoulder(b);

      return [Math.hypot(y + CARRY.at[1] - sy, z - sz), Math.atan2(z - sz, sy - y - CARRY.at[1])];
    });
    const [y, z] = shoulder(f.bend);
    const arm = far + (deep - far) * f.bend;
    const angle = swung + (hung - swung) * f.bend;

    return [x * f.bend, y - Math.cos(angle) * arm - CARRY.at[1] - f.lift / M, z + Math.sin(angle) * arm + f.back];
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
      // (Out to the oarlock before they have come round, so that the grips do not cross in the middle of the boat.)
      const aside = easeInOut(clamp01((out - TAKEN - 0.04) / 0.36));
      const kz = k === 0 ? 1 : -1;
      const [lx, ly, lz] = oarlock(kz, end);
      const x = end * OAR.middle + (lx - end * OAR.middle) * round;
      const y = STOWED.y + (ly - STOWED.y) * up + 0.08 * Math.sin(Math.PI * clamp01((out - TAKEN) / (1 - TAKEN)));
      const z = kz * (STOWED.z[pair] + (Math.abs(lz) - STOWED.z[pair]) * aside);
      const lying = (-end * Math.PI) / 2;
      const yaw = lying + wrap((kz > 0 ? -end * angle : Math.PI + end * angle) - lying) * round;
      const tilt = (SLOPE.clear + SLOPE.dip * dip) * round;

      oar.place(boatX + x * M, boatY + y * M, BOAT_Z + z * M, yaw);
      oar.scale(M, M, M);
      oar.tilt(tilt, 0);

      if (used) {
        [OAR.grip, OAR.end].forEach((far, n) => {
          grip[k * 6 + n * 3] = boatX + (x + Math.sin(yaw) * Math.cos(tilt) * far) * M;
          grip[k * 6 + n * 3 + 1] = boatY + (y - Math.sin(tilt) * far) * M;
          grip[k * 6 + n * 3 + 2] = BOAT_Z + (z + Math.cos(yaw) * Math.cos(tilt) * far) * M;
        });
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
    if (hops && time - hops.start < JOY.lasts) {
      const a = Math.sin(Math.PI * ((time - hops.start) / JOY.lasts));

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
    const plan = planMeal(s, Object.fromEntries(there.map(item => [item, slotOf(item, s)])), restYaw(s), CABBAGE.bites.map(bite => bite.map(v => v * SIZE.c)), { speed: SPEED, period: PERIOD, unit: M });

    meal = { plan, there, u: -wait, told: false, eaten: 0, seen: 0, state };
  }

  // The meal at its end, without showing how it comes there: the farmer has seen it too.
  function endMeal() {
    meal.u = meal.plan.end;
    meal.seen = meal.plan.told;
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
          endMeal();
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

  // The heights of the ground, where the programs look for them.
  function bindGround() {
    gl.activeTexture(gl.TEXTURE8);
    gl.bindTexture(gl.TEXTURE_2D, gpu.groundMap);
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
    bindGround();

    for (let s = steps - 1; s >= 0; s--) {
      disturb(s * SIM_STEP);
      gl.uniform4fv(u.uSource, sources);
      gl.activeTexture(gl.TEXTURE9);
      gl.bindTexture(gl.TEXTURE_2D, sim.textures[sim.current]);
      gl.bindFramebuffer(gl.FRAMEBUFFER, sim.framebuffers[1 - sim.current]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      sim.current = 1 - sim.current;
      // (A source acts for one step.)
      sources.fill(0);
    }

    gl.activeTexture(gl.TEXTURE9);
    gl.bindTexture(gl.TEXTURE_2D, null);

    lightUp();
  }

  // The caustics on the bed and the light on the boat, for the water as it is now.
  function lightUp() {
    // (Where the water has no waves, nothing has asked for the ground before the first frame.)
    bindGround();

    if (caustics) {
      drawCaustics();
    }

    glimmer.draw(boatX, LEVEL, BOAT_Z);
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
    setWaves(u);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    drawMesh(gl, caustics.mesh);
    gl.disable(gl.BLEND);
  }

  // What the light finds on the water, for the caustics and for what is thrown up on the boat.
  function setWaves(u) {
    gl.uniform2f(u.uTexel, 1 / SIM_W, 1 / SIM_H);
    gl.uniform1f(u.uTime, engine.still ? 0 : time);
    gl.activeTexture(gl.TEXTURE4);
    gl.bindTexture(gl.TEXTURE_2D, sim ? sim.textures[sim.current] : gpu.flat);
  }

  // What disturbs the water in one step of its waves, so many seconds `ago`: the boat as it rows (a wave at its bow, foam at its
  // stern) and its oars as they dip.
  function disturb(ago) {
    if (rowing && crossing && crossing.rate > 0) {
      const direction = Math.sign(crossing.to - crossing.from);
      const then = stroke - STROKE * crossing.rate * ago;

      splash(boatX + direction * BOAT_HALF * 0.85, BOAT_Z, 3.2, -0.006);
      splash(boatX - direction * BOAT_HALF * 0.95, BOAT_Z, 2.2, 0.0022);

      // The blades catching the water.
      if (Math.abs(Math.cos(then) + 0.6) < 0.055) {
        const angle = SWEEP.middle + SWEEP.wide * Math.sin(then);

        [1, -1].forEach(s => {
          const [lx, , lz] = oarlock(s, crossing.from);

          splash(boatX + (lx - crossing.from * OAR.blade * Math.sin(angle)) * M, BOAT_Z + (lz + s * OAR.blade * Math.cos(angle)) * M, 1.5, -0.005);
        });
      }
    }
  }

  // The patches of the ground that can be seen in this pass: not those out of the picture; nor, for the reader, those that lie
  // under the water all over, as they see them; nor, in the mirror, those that turn their backs.
  function shownGround(pass) {
    const [ex, ey, ez] = engine.camera.eye;
    // Whether the ways from the eye to all corners of a patch go through the water, whatever its waves do.
    const under = ({ least, most }) => most[1] < LEVEL - SWELL && [LEVEL - SWELL, LEVEL + SWELL].every(y => ey > y
      && [least, most].every(([x]) => [least, most].every(([, , z]) => [least, most].every(([, deep]) => {
        const t = (ey - y) / (ey - deep);
        const [cx, cz] = [ex + (x - ex) * t, ez + (z - ez) * t];

        return Math.abs(cx) < SX && cz > Z0 && cz < Z1;
      }))));
    const turned = ({ middle, radius, axis, spread }) => {
      const d = [ex - middle[0], 2 * LEVEL - ey - middle[1], ez - middle[2]];
      const far = Math.hypot(...d);

      return far > radius && Math.acos((d[0] * axis[0] + d[1] * axis[1] + d[2] * axis[2]) / far) - spread > Math.PI / 2 + Math.asin(radius / far);
    };

    return gpu.ground.patches.filter(patch => engine.sees(...patch.middle, patch.radius) && !(pass === 'reflection' ? turned : under)(patch));
  }

  function drawGround(pass) {
    const { program: { color: { program, uniforms: u } }, mesh } = gpu.ground;
    const shown = shownGround(pass);

    gl.useProgram(program);
    meadow.bind(u);
    gl.uniform3fv(u.uSoil, c.soil);
    gl.uniform3fv(u.uMud, c.mud);
    gl.uniform3fv(u.uSand, c.sand);
    gl.uniform3fv(u.uStone, c.stone);
    gl.uniform4fv(u.uWorn, worn);

    // (Those that follow one another in one go.)
    for (let i = 0; i < shown.length;) {
      const { first } = shown[i];
      let end = first;

      while (i < shown.length && shown[i].first === end) {
        end += shown[i].count;
        i += 1;
      }

      drawMesh(gl, mesh, 0, end - first, first);
    }
  }

  function drawReeds() {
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
  }

  // The water, on the reflection (unit 2, bound by the engine), the caustics (3), the waves (4) and the ground (8).
  function drawWater() {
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
  }

  // The lilies, on the waves, seen from both sides.
  function drawLilies() {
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
  function drawFlies() {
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
  }

  theme();
  rig();
  allowed();

  // Made in a game that is lost (in the place of a scene that could not go on): what comes of it is still to be seen, or it
  // is over, if the page has said so.
  if (meals(state).length) {
    serve(0);

    if (engine.still || init.lost) {
      endMeal();
    }

    meal.told = Boolean(init.lost);
  }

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
          mesh: createMesh(gl, made.ground),
          patches: made.ground.patches,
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
      glimmer.gpu();
      engine.mist.gpu();
      all.forEach(figure => figure.gpu());
      meadow.gpu();
      pending = 1;
      changed = true;
    },
    theme,
    message(message) {
      switch (message.type) {
        case 'state':
          // (What the page said before this scene was made, it was made with: init.turn.)
          if (!(init && message.turn <= init.turn)) {
            setState(message.state, message.quick, message.back, message.fresh);
          }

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
          endMeal();
        }

        leap.splashed = true;
      }

      changed = true;
    },
    update(dt) {
      const animating = Boolean(crossing || (meal && !engine.still) || (hops && time - hops.start < JOY.lasts));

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

      if (hops && time - hops.start >= JOY.lasts) {
        hops = null;
      }

      if (!engine.still && time > nextFish) {
        leapNow();
      }

      place();
      grove.clear(engine.still ? 0 : dt);
      water[0] = time;
      engine.mist.drift.set(engine.still ? [0, 0, 0] : [0.011 * time, 0.002 * time, 0.006 * time]);

      // The waves: a step a 60th of a second (at most a quarter of a second in one frame), not at all under reduced motion.
      if (gpu && sim && !engine.still) {
        owed = Math.min(15, owed + dt / SIM_STEP);

        const steps = Math.floor(owed);

        owed -= steps;

        if (steps) {
          simulate(steps);
        }
      } else if (gpu && pending) {
        if (sim) {
          simulate(1);
        } else {
          lightUp();
        }
      }

      pending = 0;

      if (animating || changed) {
        engine.shadowsMoved(!grove.settled());
      }

      const moving = changed;

      changed = false;

      // The water and the characters live whenever the reader allows motion.
      return !engine.still || animating || moving;
    },
    // What never moves, for the shadow map (drawn again only when the reader comes so near, or goes so far, that other twigs show).
    settled() {
      scenery.forEach(figure => figure.draw('shadow'));
      grove.draw('shadow');
    },
    // From near to far, roughly, so that what is hidden is not shaded first and then covered: at the end the ground, most of which
    // lies under the grass and the water (which is drawn with its bed). It is seen only where it is nearer than they are, not where
    // it lies as deep, at their edges.
    draw(pass) {
      if (!gpu) {
        return;
      }

      const color = pass === 'color';

      bindGround();

      // First the boat and all that can be in it; then its lid, which keeps the ground and the water out of it.
      figures.w.draw(pass);
      figures.g.draw(pass);
      figures.c.draw(pass);
      farmer.draw(pass);
      boat.draw(pass);
      oars.forEach(oar => oar.draw(pass));
      fish.draw(pass);

      if (pass === 'shadow') {
        return;
      }

      if (color) {
        lid.draw(pass);
      }

      scenery.forEach(figure => figure.draw(pass));
      grove.draw(pass);
      meadow.draw(pass);
      drawReeds();

      if (color) {
        drawWater();
        drawLilies();
      }

      gl.depthFunc(gl.LESS);
      drawGround(pass);
      gl.depthFunc(gl.LEQUAL);

      if (color) {
        engine.mist.behind();
      }

      drawFlies();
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
