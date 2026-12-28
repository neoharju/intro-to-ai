// The river crossing of Week 1 in 3D: a stretch of a small river and its banks, a rowing boat, and the four of the
// puzzle, all to the proportions of the real things: the farmer (farmer/), a man of 1.75 m in a straw hat, a grey wolf
// (wolf.js), a white goat (goat.js), and a cabbage (cabbage.js). The animals are alive while they wait (the wolf pants and wags, the
// goat chews), and the farmer sits in the boat, his hands on the oars, and keeps his seat for the whole game,
// facing the left bank: he pulls the boat to the right and pushes it to the left, leaning into each stroke. When the state changes by
// a crossing, an animal (quadruped.js) runs down to the boat, each foot planned, set down and left where it is until it is lifted again,
// and leaps in, past him at the left bank, over the gunwale and the oar, while he leans aside; as it lands he rows, and as the boat
// touches the other bank it leaps out and trots to its place, while he may be off again. Only for the cabbage he gets up: he pushes
// the oars aside, steps over the end of the boat (biped.js), stoops for the cabbage (motion.js), carries it in both hands and stows it
// in the bow before his seat, and at the other bank he takes it out to its place and comes back. A move that
// loses the game is made like any other, and once the boat is under way those left behind do as they would (meal.js): the
// wolf stalks up to the goat and bites, and the goat falls over on its side; the goat eats the cabbage down to the stump; and
// the farmer, across, takes his head in his hands. Taking a (safe) move back winds it back like a film, and a crossing that
// is still being played when the next move is made is finished quickly first. Reaching the goal makes the four rejoice: the animals
// jump, and he throws up his arms. While the search plays its path the crossings are quick: whoever comes along hops in and out.
//
// The water is drawn as water is seen. Its surface is simulated on the GPU (192 x 552 half floats, two textures in turn, a step
// each 60th of a second), on a grid that drifts downstream with the current. Its waves run as those of deep water do, the short ones
// slower than the long ones, and all of them slower than the boat, so that it draws a wake behind it: the hull pushes the water away
// where it comes and leaves a hollow where it goes. The blades of the oars, those who board and leave, a fish that leaps now and
// then, and the reader's pointer (moved over the water, or a tap on it) make rings; the shallows throw a little of it all back and
// swallow the rest, and where the waves are steep they leave foam, which drifts and fades. The
// surface reflects the scene: everything above the water is drawn again into a texture, mirrored in its plane
// (engine.reflection), and the waves bend the image. Through it the bed is seen, refracted: the ray into the water
// is marched against the riverbed's heightmap, and the bed (sand, pebbles, weed) is lit by the light that the waves
// focus into caustics, which a second pass computes from the simulated surface each frame (the light refracted
// through a fine grid of it, each cell's brightness the ratio of its area before and after, Evan Wallace's method),
// and shadowed by the boat; the water absorbs red first, so the bed turns green and dark with depth, and Fresnel's
// law weighs the reflection against what is seen through. The banks are a heightfield of meadow, mud and pebbles at
// the waterline, with thousands of blades of grass and reeds, stones, cattails, flowers, oaks and bushes (foliage.js), and water
// lilies riding the waves. The waves also throw light up on the side of the boat (glimmer.js), and mist lies between the trees and
// over the far end of the river, with shafts of light in it (mist.js). The ground fades into the page at its edges, and into the
// mist. A tree that comes between the reader and the river, as they turn the view, loses its leaves and goes, and comes back when
// it is no longer in the way. There is no wind: whatever grows on the banks stands still, and is drawn once for as long as the
// reader keeps the view as it is (plate.js), so that a frame has only the water to draw, and the four with their boat.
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
import { bend, onFoot } from '../biped';
import { CABBAGE } from '../cabbage';
import { BOAT, FISH, HULL, OAR, ROWING, lilyMesh, oarlock } from '../characters';
import { FARMER } from '../farmer';
import { createFigure, programOf } from '../figures';
import { GOAT } from '../goat';
import { planMeal } from '../meal';
import { bow, hold, lay, stoop } from '../motion';
import { createGrove, growPlants } from '../foliage';
import { GLIMMER_UNIT, createGlimmer, painted } from '../glimmer';
import { createBuffer, createFramebuffer, createMesh, createTexture, drawMesh } from '../gpu';
import { linearRgb, normalize } from '../math';
import { createMeadow, TURF } from '../meadow';
import { createMist } from '../mist';
import { fetchModel, meshOf } from '../models';
import { unhurried } from '../pace';
import { boards, jumps, leaves, legsOn, onBoards, quadruped, standing, sway, tread } from '../quadruped';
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
// (The cells of the waves' grid are as long as they are wide.)
const SIM_W = 192;
const SIM_H = 552;
const CELL = (Z1 - Z0) / SIM_H;
const CAUSTICS_W = 256;
const CAUSTICS_H = 768;
const SIM_STEP = 1 / 60;
const SOURCES = 8;
// How fast the river flows, and its waves with it (units a second), and how strongly the boat pushes the water (1: as deep as it lies).
const FLOW = 0.14;
const PUSH = 1.2;
// The riverbed as it is painted once, and the shade of what never moves on it (in texels); and in how many places what moves may
// shade the water (shades()).
const BED_W = 768;
const BED_H = 2208;
const SHADE_W = 512;
const SHADE_H = 1472;
const SHADED = 8;
const BED_UNIT = 27;
const SHADE_UNIT = 28;
// How far each of the four reaches from its middle, along x and z, and up (scene units), for the shade that it casts.
const CASTS = { f: [0.24, 0.24, 0.86], w: [0.3, 0.3, 0.42], g: [0.3, 0.3, 0.46], c: [0.12, 0.12, 0.22] };
// How high a wave of 1 in the simulation's numbers is.
const WAVE_HEIGHT = 0.02;
// The waves that are seen rise and fall by less than this (SURFACE_FRAGMENT sees to it): 13 centimetres.
const SWELL = 0.06;
// The boat's lane across the river, where it lies at each bank (x from its middle, in the scene's units), and how
// high its floorboards are.
const BOAT_Z = 0.78;
const BOAT_HALF = HULL.length * M;
const DOCK_X = W - BOAT_HALF - 0.02;
const DECK = HULL.floor * M;
// Where the others wait on a bank for the farmer (|x| and z, mirrored on the right bank; `f`: the middle of his meadow, where the
// grass is trodden, too), and where one gets into the boat. (The goat, the nearest to the reader, far enough from the edge of the
// picture to lie in it whole: meal.js.)
const SLOT = { f: [2.05, 0.05], w: [1.86, -0.42], g: [1.9, 1.16], c: [2.12, 0.42] };
const EMBARK = W + 0.1;
// The animals' ways on the left bank and on the right one (|x| and z, as above): from their places to where they leap from, and from
// where they land as they leap out to their places again, where they turn round to the river. At the left bank they pass the farmer,
// each on its own side of the boat, far enough from it; at the right one they leap over the end of the boat.
const WAYS = {
  w: {
    '-1': { out: [SLOT.w, [1.61, 0.23]], home: [[1.61, 0.12], [1.85, -0.1], SLOT.w] },
    1: { out: [SLOT.w, [1.66, 0.4]], home: [[1.66, 0.62], [1.86, 0.25], SLOT.w] },
  },
  g: {
    '-1': { out: [SLOT.g, [1.61, 1.33]], home: [[1.61, 1.46], [1.84, 1.42], SLOT.g] },
    1: { out: [SLOT.g, [1.66, 1.15]], home: [[1.66, 0.9], [1.87, 1.0], SLOT.g] },
  },
};
// How far from the middle of the boat they ride in it (metres), each on the side on which it passes him.
const ASIDE = { w: -0.04, g: 0.04 };
// Their bodies, by which they stand and walk (quadruped.js).
const BODY = { w: quadruped(WOLF.skeleton, WOLF.feet), g: quadruped(GOAT.skeleton, GOAT.feet) };
// The sizes of the characters: modelled in metres, they are at M; the cabbage (0.36 m across) is grown to 0.42 m.
const SIZE = { f: M, w: M, g: M, c: (0.42 / 0.36) * M };
// How far up the picture reaches on the banks: to the crown of the farmer's hat, and some air above it.
const HEADROOM = 1.87 * M + 0.3;
// How fast the animals run to the boat (metres a second); and in a losing move, how fast they walk (scene units a second: the wolf
// 1.4 m/s, the goat 1.1 m/s) and how many seconds a cycle of their legs lasts.
const RUNS = { w: 3.6, g: 2.5 };
const SPEED = { w: 0.64, g: 0.5 };
const PERIOD = { w: 0.66, g: 0.64 };
// A crossing: how long the boat takes across, how long before that the farmer swings forward for his first stroke, and how fast
// the strokes come (radians a second; he makes two: swing forward, pull, swing forward, pull, and back to rest; the other way
// he pushes, which is the same backwards); how long before it touches the bank an animal gathers itself to leap out; and the quick
// crossings of the search, in which a passenger hops, and he makes one stroke.
const ROW = 1.5;
const LEAD = 0.25;
const STROKE = (4 * Math.PI) / (LEAD + ROW);
const READY = 0.3;
const QUICK = { hop: 0.17, row: 0.26 };
// The joy at the goal: each animal jumps so many times.
const JUMPS = 2;
const JOY = { every: 1.22, rests: 0.26 };
// How long after the rowing has begun the meal of a losing move does; how long it takes at most to wind a move back, and to finish a
// crossing for a reader who has already made the next move; and at what pace at least (times its own).
const MEAL_AFTER = 0.5;
const REWIND = 1.4;
const HURRY = 2.2;
const HASTE = 2.4;
// How high the middle of the goat's body is, about which it leans and falls (its metres).
const HIGH = 0.55;
// The farmer's legs (his metres): his hips and his ankles above his soles, his thigh and his shin; the bones of the left one and the
// right one: the thigh, the shin, the foot; and where they turn.
const LEG = [0.92, 0.09, 0.43, 0.4];
const LEGS = [[8, 9, 12], [10, 11, 13]].map(bones => ({ bones, joints: bones.map(bone => FARMER.skeleton.find(([one]) => one === bone)[2]) }));
// Seated on the thwart: how high his hips are above the floorboards, and where his feet are: ahead of him, stretched out under the
// oars, to the side, and with the toes so far up (radians) and the ankles so high.
const SEATED = { hips: ROWING.high + 0.088, ahead: 0.6, aside: 0.13, toes: 0.26, high: 0.108 };
// The pivots of his pelvis and his chest and his shoulder (his metres), how much his chest leans as he holds something; and how far
// short of the cabbage he stops to lift it.
const TRUNK = [FARMER.skeleton[0][2], FARMER.skeleton[1][2], FARMER.arm.shoulder];
const LEAN = 0.07;
const REACH_DOWN = 0.41;
// Where his palms lie (that of his left hand; his metres), which way his fingers run and the backs of his hands face, and
// which way his elbows point: on the cabbage, from its base, under it from both sides as it lies before him; and on his
// head as it is at rest, on his cheeks with his fingers over his ears.
const CARRY = { at: [0.18, 0.066, 0.02], fingers: [-0.16, -0.24, 0.95], out: [0.8, -0.6, 0], elbow: [1, -1, -0.4] };
const DESPAIR = { at: [0.089, 1.632, 0.004], fingers: [-0.08, 0.62, -0.78], out: [1, 0, 0.1], elbow: [0.65, -0.4, 0.8] };
// Where he stops at the cabbage, on the right bank: [x, z, yaw] in metres from the middle of the boat that lies there.
const PLACE = [(SLOT.c[0] - DOCK_X) / M, (SLOT.c[1] - BOAT_Z) / M];
const FACES = Math.atan2(PLACE[0] - 1.92, PLACE[1]);
const STOP = [PLACE[0] - REACH_DOWN * Math.sin(FACES), PLACE[1] - REACH_DOWN * Math.cos(FACES), FACES];
// Where he stands before his thwart, and where he reaches the cabbage in the bow from.
const STANDS = -0.72;
const REACHES = -0.83;
// His ways to the cabbage and back, on either bank: where he sets his feet down (biped.js; places as above), one after the other: out over
// the end of the boat that touches the bank, and back to `x` before his thwart. At the left bank, close to his seat, he comes back
// into the boat no more than half turned; at the right one he goes the length of the boat, over the thwart.
const AHEAD = Math.PI / 2;
const FETCH = {
  '-1': {
    out: [[-1.36, 0, -AHEAD], [-2, -0.04, -1.7], [-2.6, -0.36, -2], [-STOP[0], STOP[1], -STOP[2]], [-STOP[0], STOP[1], -STOP[2]]],
    back: x => [[-2.16, -0.18, -0.7], [-1.32, 0, 0.5], [-0.97, 0, -0.6], [x, 0, -AHEAD], [x, 0, -AHEAD]],
  },
  1: {
    out: [[-0.62, 0, -0.2], [0.1, 0, 0.95], [0.74, 0, 1.5], [1.38, 0, AHEAD], [2, -0.04, 1.7], [2.6, -0.36, 2], STOP, STOP],
    back: x => [[2.16, -0.2, 3.4], [1.34, 0, 4.6], [0.66, 0, 3 * AHEAD], [0.02, 0, 3 * AHEAD], [-0.68, 0, 3 * AHEAD], [x, 0, 3 * AHEAD]],
  },
};
// What he steps over: the stems and his thwart (x from the middle of the boat, and how high above the way of his foot; metres), and
// how long that takes.
const HURDLES = [[-1.68, 0.46, 0.36], [1.68, 0.46, 0.36], [ROWING.seat, ROWING.high, 0.32]];
// How he leaves his seat and takes it again (seconds): when he lets go of the oars, has pushed them aside, draws in his feet, rises
// and sets out; and how he sits down again, stretches his legs and takes the oars.
const RISES = { oars: [0, 0.22], hands: [0.12, 0.22], feet: [0, 0.18], up: [0.04, 0.33], sets: 0.15 };
const SITS = { down: [0, 0.26], feet: [0.1, 0.34], hands: [0.14, 0.3], oars: [0.24, 0.46], ready: 0.26 };
// How long he takes to stoop, and to rise again, and stays down to grasp the cabbage or let go of it; and how long before his last
// step is done he has it (he stoops as he comes).
const STOOPS = { down: 0.32, stays: 0.06, up: 0.34, comes: 0.1 };
// How far his despair has come when his hands are off the oars.
const LETS_GO = 0.4;
// How long before the boat touches the bank he begins to take the cabbage out.
const GLIDES = 0.3;
// The stroke (radians): how far the oars swing about the oarlocks, more towards the catch than towards the finish, and how
// they slope with their blades clear of the water, and how much more in it.
const SWEEP = { middle: 0.13, wide: 0.49 };
const SLOPE = { clear: 0.15, dip: 0.125 };
// Where they are when he lets go of them (radians): their blades sink until they float; and before he gets up he pushes them round, along
// the sides of the boat.
const FLOATS = 0.075;
const TRAILS = 1.36;
// Which way his elbows point (out from him, up, ahead) as he rows, at the catch and at the finish.
const ELBOWS = { catch: [0.3, -1, -0.25], finish: [1, -0.6, -0.6] };
const TAU = 2 * Math.PI;
const TUFTS = 9500;
const FEET = 480;
const REEDS = 900;
// A fish's leap, in seconds.
const LEAP = 0.8;
// The water lilies: x, z, radius, turn, and whether a flower sits on the pad; upstream, clear of the boat's oars.
const LILIES = [
  [-0.95, -1.15, 0.13, 0.4, 0], [-0.62, -0.92, 0.1, 2.1, 1], [-1.05, -0.62, 0.085, 4.0, 0], [0.82, -1.62, 0.12, 1.2, 0],
  [1.02, -1.3, 0.09, 5.1, 1], [0.6, -1.95, 0.08, 3.3, 0], [-0.4, -2.2, 0.1, 0.9, 1], [-0.85, -2.5, 0.08, 2.6, 0],
];

// A random number generator from a seed (the same banks on every visit). Not the figures' own (random.js): where every stone, tuft
// and flower of the banks stands hangs on these numbers.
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

// The mesh of the water's surface: x over [-1, 1], z in the scene's units. (Its waves are drawn pixel by pixel; the mesh only lifts them
// up and down, and so says where they meet the banks.)
function sheet() {
  const mesh = plane(80, 200);

  for (let k = 2; k < mesh.positions.length; k += 3) {
    mesh.positions[k] = Z0 + ((mesh.positions[k] + 1) / 2) * (Z1 - Z0);
  }

  return mesh;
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
      [-SLOT.f[0], HEADROOM, SLOT.f[1]], [SLOT.f[0], HEADROOM, SLOT.f[1]],
    ],
    margin: narrow ? 0.86 : 0.95,
    azimuth: 0,
    elevation: narrow ? 0.72 : 0.56,
    minElevation: 0.2,
    // (It stands still until the reader moves it.)
    sway: 0,
    // The reader can go and look at any of the four from near, but not so far away that the land ends.
    nearest: 0.3,
    farthest: 1.12,
    roam: { x: [-2.35, 2.35], y: [0.08, 0.72], z: [-1.4, 1.5] },
  };
}

// --- Shaders ---------------------------------------------------------------------------------------------------------

const f = v => v.toFixed(5);
const SIM_TEXEL = `vec2(${f(1 / SIM_W)}, ${f(1 / SIM_H)})`;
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

// The surface of the water as the simulated waves leave it, at a place: how high it stands above its level (x), its slope along x and
// z (y, z), and how much foam is on it (w). (uDrift: how far the waves' grid has drifted, less than a cell.)
const SURFACE = `
uniform sampler2D uWaves;
uniform float uDrift;

vec4 surfaceAt(vec2 p) {
  return texture(uWaves, waterUv(p - vec2(0.0, uDrift)));
}
`;

// The slope of the water at a place, as the light sees it that makes the caustics and is thrown up on the boat.
const WAVES = `
uniform float uTime;
${SURFACE}
${FINE_WAVES}
vec2 slopeOf(vec2 p) {
  return surfaceAt(p).yz + fineWaves(p, uTime, 1.0);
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

// A reed: a tapered strip, bent by its own lean.
const REED_VERTEX = `
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aBlade;
layout(location = 4) in vec4 aVary;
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
  float bend = h * h * aBlade.z;
  vec3 tangent = vec3(c, 0.0, -s);
  vec3 lean = vec3(sin(aVary.z), 0.0, cos(aVary.z)) * uLean;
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

// How deep the boat reaches into the water at p (metres from its middle) when it lies `low` lower than at rest: narrower and rounder
// than it is, for the grid cannot follow sharp edges, and the waves are to come out from under it. And where a texel of the waves
// is (metres from the middle of the boat's lane).
const DRAUGHT = `
uniform vec4 uHull;

float draught(vec2 p, float low) {
  float u = min(abs(p.x) / ${f(HULL.length)}, 1.0);
  float beam = 0.08 + 0.36 * pow(1.0 - pow(u, 2.4), 0.62);
  float round = max(1.0 - p.y * p.y / (beam * beam), 0.0);

  return (${f(-HULL.keel)} + low) * (1.0 - pow(u, 6.0)) * round * round;
}

vec2 fromLane(vec2 uv, float drift) {
  return vec2(mix(${f(-SX)}, ${f(SX)}, uv.x), mix(${f(Z0)}, ${f(Z1)}, uv.y) + drift - ${f(BOAT_Z)}) / ${f(M)};
}
`;

// One step of the waves: how high the water stands (r), how much it rises in a step (g), the foam on it (b), and how freely it moves
// (a: 1 in the deep, 0 on the bank). Each place is drawn to the mean height of two rings of others round it, of four near ones and of
// eight further off. How far the rings are and how hard they pull is fitted so that waves of every length run as fast as on water
// 0.08 deep: the long ones at 0.55 units a second, those of 0.3 at 0.45, those of 0.1 at 0.27. (A wave equation has one speed for all:
// its waves keep their shape, and rings do not open into trains of ripples.)
// The boat acts by the difference between where it was a step ago and where it is: the water that it takes the place of piles up, and
// where it has left there is a hollow; the same with the blades of its oars (uSource with a negative radius: x, z, radius, height).
// What falls into the water (a positive radius) digs a hole and throws up a rim round it.
// uGrid: how far the grid has drifted (it goes back by a whole cell when it has drifted by one, so that nothing is ever blurred), and
// that cell in the step in which it does.
const STEP_FRAGMENT = `${HEADER}
uniform sampler2D uState;
uniform vec2 uGrid;
uniform vec4 uSource[${SOURCES}];
${GROUND}
${DRAUGHT}
in vec2 vUv;
out vec4 outColor;

void main() {
  vec2 uv = vUv - vec2(0.0, uGrid.y);
  vec4 now = texture(uState, uv);
  vec4 near = vec4(0.0);
  vec2 far = vec2(0.0);
  vec2 slope = vec2(0.0);
  vec2 a = vec2(1.73, 0.0);
  vec2 b = vec2(7.59, 3.34);

  for (int i = 0; i < 4; i++) {
    vec4 n = texture(uState, uv + a * ${SIM_TEXEL});
    vec4 l = texture(uState, uv + b * ${SIM_TEXEL});
    vec4 r = texture(uState, uv + b.yx * ${SIM_TEXEL});

    near += vec4(n.r * n.a, n.gb, n.a);
    slope += a * n.r;
    far += vec2(l.r * l.a + r.r * r.a, l.a + r.a);
    a = vec2(-a.y, a.x);
    b = vec2(-b.y, b.x);
  }

  vec2 q = fromLane(vUv, uGrid.x);
  vec2 p = q * ${f(M)} + vec2(0.0, ${f(BOAT_Z)});
  // (In the shallows the waves slow down and die; the shortest die a little everywhere, and at the river's ends they all do.)
  float wet = smoothstep(0.0, 0.09, ${f(LEVEL)} - ground(p));
  float change = mix(now.g, near.y * 0.25, 0.015) + 0.0234 * (near.x - now.r * near.w) + 0.00156 * (far.x - now.r * far.y);
  float foam = mix(now.b, near.z * 0.25, 0.1) * 0.985 + 0.025 * smoothstep(0.4, 1.0, length(slope) * ${f(WAVE_HEIGHT / (2 * 1.73 * 1.73 * CELL))});

  change *= mix(0.9, 0.995, wet);

  float next = (now.r + change) * mix(0.94, 0.9995, wet) * smoothstep(0.0, 0.04, vUv.y) * smoothstep(1.0, 0.96, vUv.y);

  if (abs(q.y) < 0.6) {
    float pushed = draught(q - vec2(uHull.x, 0.0), uHull.y) - draught(q - vec2(uHull.z, 0.0), uHull.w);

    next += pushed * ${f(PUSH * M / WAVE_HEIGHT)};
  }

  // (A blade churns the water up as far as it moves in it: one that floats leaves it as it is.)
  float churned = 0.0;

  for (int i = 0; i < ${SOURCES}; i++) {
    vec4 s = uSource[i];

    if (s.w != 0.0) {
      vec2 d = (p - s.xy) / s.z;
      float r = dot(d, d);
      float high = s.w * exp(-r);

      next += s.z > 0.0 ? high * (1.0 - r) : high;
      foam += s.z > 0.0 ? 0.02 * abs(high) : 0.0;
      churned += s.z > 0.0 ? 0.0 : high;
    }
  }

  foam += 0.1 * abs(churned);

  outColor = vec4(next, change, min(foam, 1.0), wet);
}
`;

// The surface of this moment from the state of the waves, for everything that looks at it: a height, its slopes and the foam in one
// texture, so that nobody has to look up the neighbours again. It is taken a little ahead of the last step, by as much of the next
// one as has passed (uGrid.y), so that the waves run smoothly however often the screen draws.
const SURFACE_FRAGMENT = `${HEADER}
uniform sampler2D uState;
uniform vec2 uGrid;
${DRAUGHT}
in vec2 vUv;
out vec4 outColor;

float high(float x, float z) {
  return dot(texture(uState, vUv + vec2(x, z) * ${SIM_TEXEL}).rg, vec2(${f(WAVE_HEIGHT)}, ${f(WAVE_HEIGHT)} * uGrid.y));
}

void main() {
  vec2 slope = vec2(high(1.0, 0.0) - high(-1.0, 0.0), high(0.0, 1.0) - high(0.0, -1.0)) / ${f(2 * CELL)};
  // (The higher it is, the less it still rises: SWELL is the most.)
  float height = tanh(high(0.0, 0.0) / ${f(SWELL)});

  slope *= 1.0 - height * height;
  height *= ${f(SWELL)};
  // (What the boat has pushed up under itself does not come up through it.)
  height -= max(height, 0.0) * smoothstep(0.0, 0.05, draught(fromLane(vUv, uGrid.x) - vec2(uHull.x, 0.0), 0.0));
  outColor = vec4(height, slope, texture(uState, vUv).b);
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
  vec4 wave = surfaceAt(p.xz);
  vec2 slope = wave.yz + fineWaves(p.xz, uTime, 1.0);
  vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y));
  vec3 light = -uLightDir.xyz;

  vBefore = bed(p, refract(light, vec3(0.0, 1.0, 0.0), 0.75));
  vAfter = bed(p + vec3(0.0, wave.x, 0.0), refract(light, n, 0.75));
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

// What of the riverbed depends only on the place, painted once (createBed): how bright its sand is, rippled across the current (r);
// where pebbles may lie (g) and weed may grow (a), and how bright both are (b). How deep it is there decides which of them there are.
const BED_SCALE = [0.8, 0.28];
const BED_FRAGMENT = `${HEADER}
${NOISE}
${GROUND}
in vec2 vUv;
out vec4 outColor;

void main() {
  vec2 p = mix(vec2(${f(-SX)}, ${f(Z0)}), vec2(${f(SX)}, ${f(Z1)}), vUv);
  float ripples = sin(p.y * 46.0 + noise(p * 5.0) * 5.0) * 0.5 + 0.5;
  float sand = 0.82 + 0.12 * ripples + 0.12 * noise(p * 90.0);

  outColor = vec4((sand - ${f(BED_SCALE[0])}) / ${f(BED_SCALE[1])}, smoothstep(0.55, 0.75, noise(p * 26.0)),
    mix(noise(p * 60.0), noise(p * 40.0), smoothstep(0.17, 0.21, ${f(LEVEL)} - ground(p))), smoothstep(0.55, 0.8, noise(p * 3.0 + 11.0)));
}
`;

// The shade of what never moves, worked out once for each place, on the bed (r) and on the water (g).
const SHADE_FRAGMENT = `
${GROUND}
in vec2 vUv;

void main() {
  vec2 p = mix(vec2(${f(-SX)}, ${f(Z0)}), vec2(${f(SX)}, ${f(Z1)}), vUv);
  vec3 up = vec3(0.0, 1.0, 0.0);

  outColor = vec4(shadowAt(vec3(p.x, min(ground(p), ${f(LEVEL)}), p.y), up), shadowAt(vec3(p.x, ${f(LEVEL)}, p.y), up), 0.0, 1.0);
}
`;

// How far the ray from p along r goes in the water, which is so deep at p. (It makes more of the bed's slope than there is: towards a
// bank the water is deeper than the bed alone would have it, and away from one shallower.)
const MARCH = `
float march(vec3 p, float deep, vec3 r) {
  float down = max(-r.y, 0.15);
  float t = max(deep, 0.0) / down;

  for (int i = 0; i < 4; i++) {
    vec3 q = p + r * t;

    t = max(t - (q.y - ground(q.xz)) / down, 0.0);
  }

  return t;
}
`;

// The surface, at the height of its waves; and whether the shade of anything that moves may fall on it (y) or on the bed that is seen
// through it (x): in which of the rectangles (uShaded) they lie. It is said for a whole triangle, so that all pixels go the same way.
const WATER_VERTEX = `
layout(location = 0) in vec3 aPosition;
uniform vec4 uShaded[${SHADED}];
uniform vec3 uFirst;
${GROUND}
${SURFACE}
${MARCH}
out vec3 vWorld;
flat out vec2 vNear;

void main() {
  vec3 world = vec3(aPosition.x * ${f(SX)}, ${f(LEVEL)}, aPosition.z);
  vec3 up = vec3(0.0, 1.0, 0.0);
  vec3 ray = refract(normalize(world - uCamera.xyz), up, 0.75);
  vec3 first = refract(normalize(world - uFirst), up, 0.75);
  vec3 bed = world + ray * march(world, world.y - ground(world.xz), first) * max(-first.y, 0.15) / max(-ray.y, 0.15);

  vNear = vec2(0.0);

  for (int i = 0; i < ${SHADED}; i++) {
    vec4 a = vec4(bed.xz, world.xz) - uShaded[i].xyxy;
    vec4 b = uShaded[i].zwzw - vec4(bed.xz, world.xz);

    vNear += step(0.0, min(min(a.xz, a.yw), min(b.xz, b.yw)));
  }

  world.y += surfaceAt(world.xz).x;
  vWorld = world;
  gl_Position = uViewProj * vec4(world, 1.0);
}
`;

// The water as it is seen: the normal of the simulated surface and of finer waves; the scene reflected in it (the
// mirrored pass, bent by the waves; the sky where nothing is reflected) weighed by Fresnel's law against what is seen
// through it, the bed refracted and lit by the caustics, its light absorbed and scattered by the water; the sun's
// glints; foam at the shore and where the waves have left it.
const WATER_FRAGMENT = `
in vec3 vWorld;
flat in vec2 vNear;
uniform sampler2D uReflection;
uniform sampler2D uCaustics;
uniform sampler2D uBed;
uniform sampler2D uShade;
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
${SURFACE}
${FINE_WAVES}
// The light of the studio's lobes from one direction, a little blurred: sgFiltered (shaders.js) for a sharpness of 400, without what
// is one there.
vec3 sky(vec3 r) {
  vec3 radiance = vec3(0.0);

  for (int i = 0; i < 5; i++) {
    vec4 lobe = uEnv[2 * i];
    float m = sqrt(lobe.w * lobe.w + 160000.0 + 800.0 * lobe.w * dot(lobe.xyz, r));

    radiance += uEnv[2 * i + 1].rgb * exp(m - lobe.w - 400.0) * 400.0 / m;
  }

  return radiance;
}

${MARCH}
// The riverbed: sand rippled across the current, mud at the edge, pebbles towards the banks, weed in the deep.
vec3 bedColor(vec2 p, float depth) {
  vec4 bed = texture(uBed, waterUv(p));
  float tone = 0.7 + 0.5 * bed.b;
  vec3 color = uSand * (${f(BED_SCALE[0])} + ${f(BED_SCALE[1])} * bed.r);

  color = mix(color, uStone * tone, bed.g * (1.0 - smoothstep(0.08, 0.25, depth)));
  color = mix(color, uWeed * tone, 0.8 * bed.a * smoothstep(0.12, 0.3, depth));

  return mix(uMud * 0.6, color, smoothstep(0.0, 0.035, depth));
}

void main() {
  if (buried()) {
    return;
  }

  vec2 p = vWorld.xz;
  float t = uWater.x;
  vec4 wave = surfaceAt(p);
  vec3 world = vec3(p.x, ${f(LEVEL)} + wave.x, p.y);
  vec2 g = wave.yz + fineWaves(p, t, 0.5);
  vec3 up = vec3(0.0, 1.0, 0.0);
  vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
  vec3 v = normalize(uCamera.xyz - world);
  // (The slopes of the waves count twice for how much of the sky they mirror: the eye makes more of what moves.)
  float grazing = 1.0 - max(dot(normalize(vec3(-g.x - wave.y, 1.0, -g.y - wave.z)), v), 0.0);
  float fresnel = 0.02 + 0.98 * grazing * grazing * grazing * grazing * grazing;
  // (The sky, where nothing stands before it. The picture is no wider than it has to be for waves of a slope of a half: engine.reflection.)
  vec4 image = uWater.y > 0.5 ? texture(uReflection, gl_FragCoord.xy * uViewport.zw + clamp(n.xz * 0.045, -0.0225, 0.0225)) : vec4(0.0);
  vec3 reflected = image.rgb / max(1.0 - max(max(image.r, image.g), image.b), 0.02);

  if (image.a < 1.0) {
    reflected = mix(sky(reflect(-v, n)), reflected, image.a);
  }

  vec3 ray = refract(-v, n, 0.75);
  float depthHere = world.y - ground(p);
  // How deep it is under this point is worked out for an eye at the scene's home, wherever the reader has gone: the water
  // keeps its colours when they come nearer or walk round it.
  vec3 first = refract(-normalize(uFirst - world), n, 0.75);
  float travel = march(world, depthHere, first) * max(-first.y, 0.15) / max(-ray.y, 0.15);
  vec3 bedPoint = world + ray * travel;
  float depth = max(${f(LEVEL)} - bedPoint.y, 0.0);
  float caustic = uWater.z > 0.5 ? texture(uCaustics, waterUv(bedPoint.xz)).r * ${CAUSTIC_SCALE.toFixed(1)} : 1.0;
  vec3 L = uLightDir.xyz;
  vec3 sun = uLightColor.rgb * uLightDir.w;
  vec3 skylight = irradiance(up);

  float foam = 0.0;

  // (At the shore; and where something has churned the water up.)
  if (depthHere < 0.009) {
    float churn = noise(vec2(p.x * 16.0, p.y * 9.0 - t * 0.9)) * 0.6 + noise(vec2(p.x * 37.0, p.y * 23.0 - t * 1.7)) * 0.4;

    foam = (1.0 - smoothstep(0.0, 0.006, depthHere + (churn - 0.5) * 0.006)) * 0.75;
  }

  if (wave.w > 0.02) {
    float bubbles = noise(p * vec2(58.0, 42.0) + vec2(0.0, -t * 0.4)) * 0.6 + noise(p * 131.0) * 0.4;

    foam = max(foam, smoothstep(0.3, 0.75, wave.w * 1.3 + (bubbles - 0.5) * 0.9) * 0.8 * smoothstep(0.02, 0.12, wave.w));
  }

  Material glint;

  glint.albedo = vec3(0.0);
  glint.roughness = 0.07;
  glint.metalness = 0.0;
  glint.emissive = vec3(0.0);
  glint.ao = 1.0;

  vec3 glitter = brdf(glint, n, v, L, sun);
  // The shade on the bed and on the water. What moves shades only what lies near it: elsewhere it is known (uShade), and there it is
  // looked up, on the water only where it shows. (All four pixels of a quad go the same way, for shadowAt shares what they find.)
  vec2 shade = vec2(texture(uShade, waterUv(bedPoint.xz)).r, texture(uShade, waterUv(p)).g);

  if (vNear.x > 0.0) {
    shade.x = shadowAt(vec3(bedPoint.x, min(ground(bedPoint.xz), ${f(LEVEL)}), bedPoint.z), up);
  }

  if (vNear.y > 0.0 && shared(vec2(glitter.g + foam > 0.002 ? 1.0 : 0.0)).x > 0.0) {
    shade.y = shadowAt(world, n);
  }

  vec3 sunlight = sun * max(L.y, 0.0) * caustic * exp(-uAbsorb * depth / max(L.y, 0.3)) * shade.x;
  vec3 bed = bedColor(bedPoint.xz, depth) * (sunlight + skylight * exp(-uAbsorb * depth * 1.4)) / PI;
  vec3 scattered = uScatter * skylight / PI * (1.0 - exp(-2.6 * travel));
  vec3 color = mix(bed * exp(-uAbsorb * travel) + scattered, reflected, fresnel) + glitter * shade.y;
  vec3 lit = (skylight + sun * max(L.y, 0.0) * shade.y) / PI;

  writeFading(mix(color, uFoam * lit, foam), edgeFade(p), 1.0);
  among();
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
uniform float uTime;
${GROUND}
${SURFACE}
out vec3 vWorld;
out vec3 vNormal;
out vec2 vLocal;
flat out int vPart;

void main() {
  vec3 p = aPosition * aPad.z * (aTag.x > 0.5 ? aFlower : 1.0);
  float yaw = aPad.w + 0.12 * sin(uTime * 0.45 + aPad.x * 7.0);
  float c = cos(yaw);
  float s = sin(yaw);
  vec4 wave = surfaceAt(aPad.xy);
  vec2 slope = wave.yz;
  vec3 n = vec3(c * aNormal.x + s * aNormal.z, aNormal.y, -s * aNormal.x + c * aNormal.z);

  p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  p.y += dot(slope, p.xz);
  n = normalize(n - vec3(slope.x, 0.0, slope.y) * n.y);

  vec3 world = vec3(aPad.x, ${f(LEVEL)} + wave.x + 0.006, aPad.y) + p;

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
  among();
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
const clamp01 = t => Math.min(1, Math.max(0, t));

// --- The scene -------------------------------------------------------------------------------------------------------

// What the boat's program is made of (figures.js, programOf).
const PAINTED = { skin: painted(LEVEL, M), samplers: { uGlimmer: GLIMMER_UNIT } };

// What the driver can begin with while the rest is loaded and worked out: the programs of the figures, which take it as long as all the
// others together. (They are other programs in a scene that has a mist and a plate, as this one will.)
export function ahead(engine) {
  engine.mist = { ok: false };
  engine.plated = true;
  [FARMER.look, WOLF.look, GOAT.look, PAINTED, CABBAGE.look, RIVERSIDE.look(LEVEL), {}].forEach(look => programOf(engine, look));
}

// So many wisps of hair at most have the wolf and the goat here.
const WISPS = 36000;

// One of its characters: its model, made when the site was built (scripts/models.mjs), and the hair that grows on it.
async function character(place, coat = null) {
  const file = await fetchModel(place);

  return unhurried(function* prepare() {
    const mesh = yield* meshOf(file);

    return coat ? [mesh, yield* coat(mesh)] : [mesh];
  }());
}

// What it is made of, in parts for several threads (crew.js), those that take the longest first: the characters, the trees and
// bushes, the ground, and what stands along the river.
export const parts = new Map([
  ['farmer', () => character(man, FARMER.coat)],
  ['trees', () => unhurried(growPlants(false))],
  ['ground', () => unhurried(groundMesh())],
  ['w', () => character(wolf, mesh => WOLF.coat(mesh, WISPS))],
  ['g', () => character(goat, mesh => GOAT.coat(mesh, WISPS))],
  ['banks', () => unhurried(RIVERSIDE.meshes(SCENERY))],
  ['bushes', () => unhurried(growPlants(true))],
  ['c', () => character(cabbage)],
]);

// What can wait until the game is there (crew.js): all of the hair, in the same numbers, of which a part is enough until the reader comes closer.
const whole = async (place, coat) => (await character(place, mesh => coat(mesh, Infinity)))[1].data;

export const later = new Map([
  ['w', () => whole(wolf, (mesh, all) => WOLF.coat(mesh, WISPS, all))],
  ['g', () => whole(goat, (mesh, all) => GOAT.coat(mesh, WISPS, all))],
  ['farmer', () => whole(man, FARMER.coat)],
]);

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
  const boat = createFigure(engine, BOAT.mesh(), { ...PAINTED, bind: () => glimmer.bind() });
  const lid = createFigure(engine, BOAT.lid(), { mask: true });
  const oarMesh = OAR.mesh();
  const oars = [0, 1].map(() => createFigure(engine, oarMesh));
  const fish = createFigure(engine, FISH.mesh());
  const scenery = RIVERSIDE.create(engine, made.banks, LEVEL);
  const grove = createGrove(engine, { trees: SCENERY.grove, bushes: SCENERY.bushes }, [...made.trees, ...made.bushes]);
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

  const water = new Float32Array(4);
  const sources = new Float32Array(SOURCES * 4);
  // What reaches into the water: the boat (where it is along x, and how much lower than at rest; metres) and the blades of the two oars
  // that he rows with (x, y, z): now, in the frame before, and at the last step of the waves. And how far their grid has drifted.
  const dips = [0, 1, 2].map(() => new Float32Array(8).fill(NaN));
  let drift = 0;
  const shaded = new Float32Array(SHADED * 4);
  const worn = new Float32Array(12 * 4);
  const reeds = new Float32Array(REEDS * 8);
  const lilies = new Float32Array(LILIES.flat());
  const random = seeded(23);
  // Where each of the four is now, which way it faces, and how it holds itself.
  const pose = Object.fromEntries(ITEMS.map(item => [item, {
    x: 0, y: 0, z: 0, yaw: 0, walk: 0, lift: 0,
    // How much they are in the boat, and go with it (0 to 1), and whether they stand on its boards; how an animal on its way to the
    // boat or from it bears itself, or as it jumps for joy (quadruped.js), and where it stood before it fell over.
    aboard: 0, level: false, bears: null, stood: [0, 0],
    // The farmer: how far he sits, his feet stretched out, his hands on the oars, how far these are pushed aside; on foot (biped.js); and
    // how he stoops for the cabbage and holds it.
    sit: 0, feet: 0, hands: 0, trails: 0, foot: null, bend: 0, stoop: null, holding: false, grasp: 0, back: 0,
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
  // The crossings before it whose passenger is still on the way to its place on the bank, though the farmer is off again.
  let errands = [];
  // What the reader has done while a crossing was still being played, a move made or taken back, { next, back }: each has its
  // turn when the farmer is free for it.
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
  // Where he is in his stroke (radians): the oars rest at 0, are furthest back, for the catch, at a quarter, and pull until three quarters;
  // as he pushes, all that goes backwards.
  let stroke = 0;
  let rocked = -10;
  let time = 0;
  let owed = 0;
  let nextFish = 3;
  let pending = 0;
  // Whether what never moves looks as it did in the last frame.
  let stands = false;
  let repainted = true;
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

  // The grass and the reeds, sown from a fixed seed: tufts over the meadow (long in one place and short in another, low where the
  // four wait and walk, sparse towards the water and in the mist), and taller ones at the feet of the trees and bushes; reeds along
  // the waterline (not in the boat's lane).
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
    engine.fog = dark ? 0.02 : 0;

    // By night the mist is brighter than the page, in the moonlight, and dark in the shade of the trees. By day it is as bright as
    // the page, which lights it from all sides, and thin, so that the trees keep their colours.
    const page = engine.studio.backdrop;

    engine.mist.sun.set(dark ? [0.36, 0.46, 0.66] : page.map(v => v * 0.5));
    engine.mist.sky.set(dark ? [0.045, 0.055, 0.09] : page.map((v, i) => v * [0.53, 0.55, 0.57][i]));
    engine.mist.thick = dark ? 1 : 0.3;
    changed = true;
    repainted = true;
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

  // Where the boat is at u seconds into a crossing (it lies at its bank before and after the rowing): it gathers
  // way as he rows and glides in at the end, surging a little as each stroke pulls.
  function sails({ from, to, rowStart, rowEnd }, u) {
    const a = clamp01((u - rowStart) / (rowEnd - rowStart));
    const surge = 0.008 * Math.sin(Math.PI * a) ** 2 * Math.cos(STROKE * (u - rowStart + LEAD));

    return DOCK_X * (from + (to - from) * (easeInOut(a) + surge));
  }

  // Where he is in his strokes then: they begin before the boat moves, and end with it, gently at both ends.
  function strokeAt({ to, rowStart, rowEnd, lead, strokes }, u) {
    const a = clamp01((u - rowStart + lead) / (rowEnd - rowStart + lead));
    const gentle = 0.16;
    const done = a < gentle ? (a * a) / (2 * gentle) : a > 1 - gentle ? 1 - gentle - ((1 - a) * (1 - a)) / (2 * gentle) : a - gentle / 2;

    return (to * strokes * TAU * done) / (1 - gentle);
  }

  // How the animals find their footing (quadruped.js).
  const scene = { floor: ground, unit: M };
  // A place on bank s, of those given for the right one; and one in metres from the middle of the boat that lies there.
  const across = s => ([x, z]) => [s * x, z];
  const beside = s => ([x, z, yaw]) => [s * DOCK_X + x * M, BOAT_Z + z * M, yaw];

  // A crossing's plan: when the boat sets out (`rowStart`) and touches the other bank (`rowEnd`), how long before that he begins to
  // row and how many strokes he makes; when he is across and has done what he does there (`arrives`), when the next crossing can begin
  // (`frees`: the farmer sits at his oars and the passenger has left the boat), and when all of it is over (`end`); when somebody lands in
  // the boat or leaves it (`landings`); and for each of those who cross, but for the farmer, their segments in time (seconds
  // from the crossing's start), in places { ground: [x, z] } or { boat: x } (metres along the boat from its middle; `aside`: from there
  // to the reader; `up`: above the floorboards). Segments: way (an animal's to its place in the boat, or from there to its place on
  // the bank: quadruped.js), ride (in the boat as it crosses), hop (while the search plays its path), rest and carried (the cabbage).
  // The farmer keeps his seat. Only the cabbage he fetches, and takes out: `outings`, when he leaves his seat and when he sits down
  // again, his ways on foot between the two, and his stoops.
  function planCrossing(from, movers, quick) {
    const to = -from;
    const cargo = movers.find(item => item !== 'f') || null;
    const heads = along(to);
    const land = item => ({ ground: slotOf(item, from) });
    const [stem, up] = ROWING.cabbage;
    const berth = cargo === 'c' ? { boat: stem, up } : { boat: ROWING.cargo, aside: ASIDE[cargo] };
    const trip = { from, to, rowStart: LEAD, lead: LEAD, strokes: 2, plan: {}, outings: [], stoops: [], landings: [] };
    const row = lasts => {
      trip.rowEnd = trip.rowStart + lasts;
      trip.arrives = trip.rowEnd;
      trip.frees = trip.rowEnd;
      trip.end = trip.rowEnd;
    };

    if (quick) {
      const { hop } = QUICK;

      trip.rowStart = hop;
      trip.lead = 0.6 * hop;
      trip.strokes = 1;
      row(QUICK.row);

      if (cargo) {
        const [yaw, faces] = cargo === 'c' ? [restYaw(from), restYaw(to)] : [heads, restYaw(to)];
        const [t1, t2] = [trip.rowEnd, trip.rowEnd + hop];

        trip.plan[cargo] = [
          { t0: 0, t1: hop, kind: 'hop', from: land(cargo), to: berth, faced: restYaw(from), yaw },
          { t0: hop, t1, kind: 'ride', at: berth, yaw },
          { t0: t1, t1: t2, kind: 'hop', from: berth, to: { ground: slotOf(cargo, to) }, faced: yaw, yaw: faces },
        ];
        trip.landings = [hop, t1];
        trip.frees = t2;
        trip.end = t2;
      }

      return trip;
    }

    if (cargo === 'c') {
      fetch(trip, 0, true);
      row(ROW);
      trip.arrives = fetch(trip, trip.rowEnd - GLIDES, false);
      trip.frees = trip.arrives;
      trip.end = trip.arrives;

      // The cabbage: on the ground, in his hands from the moment he has it, stowed in the bow, and so on; and how it is turned in his
      // hands as he lifts it, and as he sets it down over there.
      const times = trip.stoops.map(({ at }) => at);
      const [first, , , last] = trip.stoops.map(({ yaw }, i) => restYaw(i < 2 ? from : to) - yaw);
      const stowed = trip.stoops[1].yaw + first;

      trip.plan.c = [
        { t0: 0, t1: times[0], kind: 'rest', at: land('c'), yaw: restYaw(from) },
        { t0: times[0], t1: times[1], kind: 'carried', from: first, to: first },
        { t0: times[1], t1: times[2], kind: 'rest', at: berth, yaw: stowed },
        { t0: times[2], t1: times[3], kind: 'carried', from: stowed - trip.stoops[2].yaw, to: last },
      ];
    } else if (cargo) {
      const here = boards(BODY[cargo], {
        points: WAYS[cargo][from].out.map(across(from)), faced: restYaw(from), deck: LEVEL + DECK, speed: RUNS[cargo], scene,
        to: { x: from * DOCK_X + berth.boat * M, z: BOAT_Z + berth.aside * M, yaw: heads },
      });

      // (He swings forward while it is in the air, and pulls as it lands.)
      trip.rowStart = here.lands;
      row(ROW);

      const begins = trip.rowEnd - READY;
      const there = leaves(BODY[cargo], {
        from: t => ({ x: sails(trip, begins + t) + berth.boat * M, z: BOAT_Z + berth.aside * M, yaw: heads }),
        points: WAYS[cargo][to].home.map(across(to)), faces: restYaw(to), deck: LEVEL + DECK, scene,
      });

      trip.plan[cargo] = [
        { t0: 0, t1: here.lasts, kind: 'way', way: here, boards: true },
        { t0: here.lasts, t1: begins, kind: 'ride', at: berth, yaw: heads },
        { t0: begins, t1: begins + there.lasts, kind: 'way', way: there },
      ];
      trip.landings = [here.lands, begins + there.off];
      trip.frees = Math.max(trip.rowEnd, begins + there.off);
      trip.end = begins + there.lasts;
    } else {
      row(ROW);
    }

    return trip;
  }

  // The farmer goes for the cabbage: from `begin` on he leaves his seat, lifts it where it stands on the bank and stows it in the
  // bow (`brings`; then the boat can set out), or he takes it out of the bow to its place on the other bank; and sits down again at his oars.
  // Adds that to the trip; returns when he is ready.
  function fetch(trip, begin, brings) {
    const s = brings ? trip.from : trip.to;
    const { out, back } = FETCH[s];
    const walk = (t0, from, prints, leads) => {
      const way = onFoot({
        from, prints, leads, unit: M, hurdles: HURDLES.map(([x, high, takes]) => ({ x: s * DOCK_X + x * M, high, takes })),
        // (The floorboards, and the bank beyond the stem.)
        floor: (x, z) => (Math.abs(x) < W ? LEVEL + DECK : ground(x, z)),
      });

      return { t0, way, ends: t0 + way.lasts, last: prints[prints.length - 1] };
    };
    const stoop = (at, last, act, spot) => {
      trip.stoops.push({ at, act, spot, yaw: last[2] });

      return at + STOOPS.stays;
    };
    const [stem, up] = ROWING.cabbage;
    const [bow, bank] = [{ boat: stem, up }, { ground: slotOf('c', s) }];
    const seat = beside(s);
    const sets = seat([brings ? STANDS : REACHES, 0, -Math.PI / 2]);
    // (He takes the cabbage out of the bow before he turns round with it, and reaches for it once his hands are off the oars.)
    const first = walk(brings ? begin + RISES.sets : stoop(begin + RISES.hands[1] + 0.7 * STOOPS.down, sets, 'lift', bow), sets,
      out.map(seat), s < 0 ? 1 : 0);
    const turns = Math.max(first.ends, stoop(first.ends - STOOPS.comes, first.last, brings ? 'lift' : 'set', bank));
    const second = walk(turns, first.last, back(brings ? REACHES : STANDS).map(seat), 0);
    const sits = brings ? stoop(second.ends - STOOPS.comes, second.last, 'set', bow) : second.ends - STOOPS.comes;

    trip.outings.push({ begin, back: sits, ways: [first, second] });
    // (The boat rocks as his second foot leaves it, and as his first one comes back into it.)
    trip.landings.push(first.ends - 0.8, second.t0 + 0.6);
    trip.rowStart = brings ? sits + SITS.ready + LEAD : trip.rowStart;

    // (With the oars back in their places.)
    return sits + SITS.oars[1];
  }

  const fromPoint = new Float32Array(3);
  const toPoint = new Float32Array(3);

  // Where a place is at this moment (into out: x, height of what one stands on, z).
  function placeAt(place, out) {
    if (place.ground) {
      out[0] = place.ground[0];
      out[2] = place.ground[1];
      out[1] = groundHeight(out[0], out[2]);
    } else {
      out[0] = boatX + place.boat * M;
      out[1] = deckY() + (place.up || 0) * M;
      out[2] = BOAT_Z + (place.aside || 0) * M;
    }

    return out;
  }

  // Where one of those who cross is in a crossing, which way it faces, and how it holds itself.
  function follow(item, trip) {
    const p = pose[item];
    const { u } = trip;
    const segments = trip.plan[item];
    const segment = segments.find(({ t1 }) => u < t1);

    if (!segment) {
      // The crossing is over for this one: at its place on the other bank.
      stay(p, item, trip.to);
      return;
    }

    const a = clamp01((u - segment.t0) / (segment.t1 - segment.t0));

    relax(p);

    switch (segment.kind) {
      case 'rest':
      case 'ride':
        placeAt(segment.at, fromPoint);
        p.x = fromPoint[0];
        p.y = fromPoint[1];
        p.z = fromPoint[2];
        p.yaw = segment.yaw;
        p.aboard = segment.at.ground ? 0 : 1;
        p.level = !segment.at.ground;
        break;
      case 'way': {
        const t = u - segment.t0;
        const { lands, off } = segment.way;
        const now = segment.way.at(t);

        // (Once it has landed in the boat it goes with that; the boat's own motion comes to it, or leaves it, while it is in the air.)
        p.aboard = segment.boards ? easeInOut(clamp01(1 + (t - lands) / 0.2)) : 1 - easeInOut(clamp01((t - off) / 0.2));
        p.x = now.x + (segment.boards ? boatX - trip.from * DOCK_X : 0);
        p.z = now.z;
        p.yaw = now.yaw;
        p.walk = now.walk;
        p.bears = segment.way.bears(t);
        p.y = p.bears.y + (boatY - LEVEL) * p.aboard;
        break;
      }
      case 'hop': {
        placeAt(segment.from, fromPoint);
        placeAt(segment.to, toPoint);

        const f = easeInOut(a);

        for (let k = 0; k < 3; k++) {
          p['xyz'[k]] = fromPoint[k] + (toPoint[k] - fromPoint[k]) * f;
        }

        p.y += (0.06 + 0.12 * Math.hypot(toPoint[0] - fromPoint[0], toPoint[2] - fromPoint[2])) * Math.sin(Math.PI * a);
        p.yaw = segment.faced + wrap(segment.yaw - segment.faced) * f;
        p.aboard = segment.from.ground ? f : 1 - f;
        p.level = true;
        break;
      }
      default:
        // Carried: placed with the farmer's hands (cabbagePose), and turned in them as he goes.
        p.turned = segment.from + wrap(segment.to - segment.from) * easeInOut(a);
    }
  }

  // One of them at its place on bank s.
  function stay(p, item, s) {
    relax(p);
    [p.x, p.z] = slotOf(item, s);
    p.y = groundHeight(p.x, p.z);
    p.yaw = restYaw(s);
  }

  // The farmer: at his oars, or on his way to the cabbage and back.
  function attend() {
    const p = pose.f;
    const u = crossing ? crossing.u : 0;
    const during = ([a, b]) => easeInOut(clamp01((u - a) / (b - a)));
    const outing = crossing && crossing.outings.find(({ begin, back }) => u > begin && u < back + SITS.oars[1]);

    relax(p);
    p.x = boatX + ROWING.seat * M;
    p.y = deckY();
    p.z = BOAT_Z;
    p.yaw = along(-1);
    p.aboard = 1;
    p.sit = 1;
    p.feet = 1;
    p.hands = 1;

    if (!outing) {
      return;
    }

    // (How far he is from his seat: as he leaves it, and as he takes it again.)
    const { begin, back, ways } = outing;
    const away = (leaves, takes) => during(leaves.map(t => begin + t)) * (1 - during(takes.map(t => back + t)));
    const { t0, way } = u < ways[1].t0 ? ways[0] : ways[1];
    const now = way.at(u - t0);
    // (The boat may still be moving, and rises and falls.)
    const drifts = boatX - (crossing.rowStart > back ? crossing.from : crossing.to) * DOCK_X;
    const inside = inBoat(now.x);
    const [x, z] = [now.x + drifts * inside + Math.cos(now.yaw) * now.sway * M, now.z - Math.sin(now.yaw) * now.sway * M];

    p.sit = 1 - away(RISES.up, SITS.down);
    p.feet = 1 - away(RISES.feet, SITS.feet);
    p.hands = 1 - away(RISES.hands, SITS.hands);
    p.trails = away(RISES.oars, SITS.oars);
    p.y = Math.abs(x) < W ? deckY() : groundHeight(x, z);
    // (His weight over the foot that bears him; `up`: how much higher he is than as it was planned.)
    p.foot = { ...now, x, y: p.y, z, drifts, up: (boatY - LEVEL) * inside };
    p.x = x + (p.x - x) * p.sit;
    p.z = z + (p.z - z) * p.sit;
    p.yaw = now.yaw + wrap(along(-1) - now.yaw) * p.sit;
    p.walk = now.walk;
    p.aboard = Math.max(p.sit, inside);

    // (His hands are on the cabbage a little before he lifts it, and leave it only once it stands.)
    crossing.stoops.forEach(one => {
      const since = u - one.at;
      const { down, stays, up } = STOOPS;

      p.holding = one.act === 'lift' ? p.holding || since >= 0 : p.holding && since < 0;

      if (since > -down && since < stays + up) {
        const bend = since < 0 ? during([one.at - down, one.at]) : 1 - during([one.at + stays, one.at + stays + up]);

        if (bend > p.bend) {
          p.bend = bend;
          p.stoop = one;
        }

        p.grasp = Math.max(p.grasp, one.act === 'lift' ? during([one.at - 0.7 * down, one.at]) : 1 - during([one.at, one.at + 0.7 * up]));
      }
    });

    p.grasp = p.holding ? 1 : p.grasp;
  }

  // How much somebody at x is in the boat, and goes with it (0 to 1).
  const inBoat = x => clamp01((1.72 - Math.abs(x - boatX) / M) / 0.2);

  // A figure's pose before what it is doing now is added.
  function relax(p) {
    p.walk = 0;
    p.sit = 0;
    p.feet = 0;
    p.hands = 0;
    p.trails = 0;
    p.bend = 0;
    p.bears = null;
    p.aboard = 0;
    p.level = false;
    p.foot = null;
    p.holding = false;
    p.grasp = 0;
    p.stoop = null;
    Object.assign(p, CALM);
  }

  // Rings from (x, z) of the scene, where something falls into the water or leaves it: `radius` and `strength` as they are told from
  // each other (a drop: 2.6 and -0.02).
  function splash(x, z, radius, strength) {
    source(x, z, radius * 0.022, strength * 2.6);
    pending = 1;
  }

  // For the next step of the waves (STEP_FRAGMENT): what comes up by `high` within `radius` of (x, z).
  function source(x, z, radius, high) {
    for (let i = 3; i < sources.length; i += 4) {
      if (sources[i] === 0) {
        sources.set([x, z, radius, high / WAVE_HEIGHT], i - 3);

        return;
      }
    }
  }

  // The places, poses and joints of everything at this moment.
  function place() {
    const still = engine.still;
    const u = crossing ? crossing.u : 0;

    boatY = LEVEL + (still ? 0 : 0.004 * Math.sin(time * 1.7) + 0.002 * Math.sin(time * 3.1 + 1));
    boatX = crossing ? sails(crossing, u) : DOCK_X * (side(state, 'f') ? 1 : -1);
    rowing = crossing && u > crossing.rowStart && u < crossing.rowEnd ? 1 : 0;
    stroke = crossing ? strokeAt(crossing, u) : 0;
    rock();

    for (let k = 0; k < ITEMS.length; k++) {
      const item = ITEMS[k];
      const p = pose[item];

      const trip = underway(item);

      if (item === 'f') {
        attend();
      } else if (trip) {
        follow(item, trip);
      } else {
        stay(p, item, side(state, item) ? 1 : -1);
      }

      // A losing move: what those who were left behind do.
      const eats = feeds(item);

      if (eats) {
        meal.plan.pose(item, meal.u, p);
      }

      // (Where its feet are; it falls over to one side of them.)
      p.stood[0] = p.x;
      p.stood[1] = p.z;

      if (p.aside) {
        p.x += p.aside * Math.cos(p.yaw) * M;
        p.z -= p.aside * Math.sin(p.yaw) * M;
      }

      if (eats) {
        p.y = groundHeight(p.x, p.z);
      }

      // The goal: the animals jump for joy, each once it is at its place.
      if (hops && hops.after[item] !== undefined && !trip) {
        const since = time - hops.start - hops.after[item];
        const n = Math.floor(since / JOY.every);

        if (n >= 0 && n < JUMPS) {
          hops.jumps[item] = hops.jumps[item] || jumps(BODY[item], standing(BODY[item], p, scene));

          if (since - n * JOY.every < hops.jumps[item].lasts) {
            p.bears = hops.jumps[item].at(since - n * JOY.every);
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

    // It is over; or the next one begins, for which he is free, while the passenger of this one is still on its way.
    const last = crossing;

    if (crossing && (crossing.rate > 0 ? u >= crossing.end : u <= 0)) {
      crossing = null;
    }

    errands = errands.filter(trip => trip.u < trip.end);

    if (queue.length && ready(queue[0])) {
      const { next, back } = queue.shift();

      play(next, false, back, false);
      hurry();
    } else if (state === GOAL && last && last.rate > 0 && u >= last.frees && !last.cheered && !still) {
      last.cheered = true;
      rejoice(last.end - u);
    }

    subject[0] = pose.f.x;
    subject[1] = pose.f.y + 0.4 - 0.13 * pose.f.sit;
    subject[2] = pose.f.z;
    posed();
    swim();
    lights();
  }

  // How the boat lies now: its turns about x and z, rocking from side to side and end to end as they board and leave, and pitching a
  // little with each stroke.
  const rocks = [0, 0];

  function rock() {
    const since = time - rocked;
    const wild = since < 1.6 ? 0.07 * Math.exp(-2.8 * since) * Math.sin(since * 9) : 0;
    const calm = engine.still ? 0 : 1;
    const pulls = rowing ? Math.sin((Math.PI * (crossing.u - crossing.rowStart)) / (crossing.rowEnd - crossing.rowStart)) * Math.cos(stroke) : 0;

    rocks[0] = calm * (0.015 * Math.sin(time * 1.3) + wild * 0.4);
    rocks[1] = calm * (0.006 * Math.sin(time * 0.9 + 1) + 0.01 * pulls + wild * 0.6);
  }

  // What is in the boat, and stands at (x, y, z) facing `yaw` while that lies level, goes with it as it rocks (by `much`: 0 to 1):
  // where it is then, and how it is tilted (figures.js).
  function afloat(x, y, z, yaw, much = 1) {
    const [a, b] = rocks.map(turn => turn * much);
    const [dx, dy, dz] = [x - boatX, y - boatY, z - BOAT_Z];

    return {
      x: x - b * dy, y: y + b * dx - a * dz, z: z + a * dy,
      pitch: a * Math.cos(yaw) - b * Math.sin(yaw), roll: a * Math.sin(yaw) + b * Math.cos(yaw),
    };
  }

  // Which way the axes of a figure point that is turned like this (figures.js: a pitch about x, a roll about z, then its heading): a
  // matrix, row by row.
  function axes(yaw, pitch, roll) {
    const [c, s, cp, sp, cr, sr] = [yaw, pitch, roll].flatMap(a => [Math.cos(a), Math.sin(a)]);

    return [c * cr, s * sp - c * cp * sr, c * sp * sr + s * cp, sr, cp * cr, -sp * cr, -s * cr, s * cp * sr + c * sp, c * cp - s * sp * sr];
  }

  // The farmer's figure in the scene: where it stands, and its axes; a point of it (his metres) in the scene, and back.
  const grip = new Float32Array(12);
  const blades = new Float32Array(6);
  const held = new Float32Array(3);
  const man = { at: [0, 0, 0], turn: axes(0, 0, 0) };

  function fromFarmer(x, y, z, out) {
    for (let i = 0; i < 3; i++) {
      out[i] = man.at[i] + (man.turn[i * 3] * x + man.turn[i * 3 + 1] * y + man.turn[i * 3 + 2] * z) * M;
    }

    return out;
  }

  function toFarmer(...point) {
    return [0, 1, 2].map(i => point.reduce((sum, v, r) => sum + (man.turn[r * 3 + i] * (v - man.at[r])) / M, 0));
  }

  // The figures in their poses: idle life, running and leaping, rowing, walking, stooping and carrying, a meal, joy.
  function posed() {
    const t = engine.still ? 0 : time;
    const joy = hops ? easeInOut(clamp01((time - hops.start) / 0.45)) * easeInOut(clamp01((hops.start + hops.lasts - time) / 0.45)) : 0;

    settled.dt = Math.max(0, time - settled.at);
    settled.at = time;
    // (He lets go of the oars for joy, and in despair, before his hands go to his head.)
    pose.f.hands *= (1 - joy) * (1 - easeInOut(clamp01(pose.f.grief / LETS_GO)));
    oarsPose();
    ['w', 'g'].forEach(item => animalPose(item, t));
    farmerPose(t, joy);
    cabbagePose();
    boatPose();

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

  // Whether somebody has begun to eat, or is being eaten.
  const feeds = item => Boolean(meal) && meal.u > 0 && meal.there.includes(item);

  // How an animal bears itself now: as its way to the boat or from it takes it, as it leaps for joy, or on its feet, wherever its
  // walk has set them down (`u`: where in the cycle of it it is); lower as it stalks, throws itself forward, eats what is left close
  // to the ground or gives way.
  function bearing(item) {
    const p = pose[item];

    if (p.bears) {
      return p.bears;
    }

    const roam = feeds(item) ? meal.plan.roams[item] : null;
    const [x, z] = p.stood;
    const { stance: level, feet } = p.level ? onBoards(BODY[item])
      : standing(BODY[item], { x, z, yaw: p.yaw }, scene, roam && tread(BODY[item], meal.u, roam), groundHeight(x, z));
    const u = roam ? (meal.u - roam.begin) / roam.period + roam.first : 0;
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

    const at = afloat(p.x + Math.sin(p.yaw) * ahead * M, p.y + p.lift, p.z + Math.cos(p.yaw) * ahead * M, p.yaw, p.aboard);

    figure.place(at.x, at.y, at.z, p.yaw);
    figure.tilt(at.pitch, at.roll);
    figure.scale(SIZE[item], SIZE[item], SIZE[item]);

    // It nods as it walks, and holds its head level as its body tips, looking where it is going to land.
    const nod = 0.05 * w * Math.sin(2 * TAU * u) * (1 - 0.6 * p.prowl) - 0.5 * pitch - 0.1 * push + 0.14 * reaches;
    const calm = settle(item, (1 - w) * (1 - p.lunge) * (1 - p.notice) * (1 - p.prowl) * (p.bears ? 0 : 1));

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

  // Where the farmer looks, from where he faces (radians, to his left), and how fast that changes: his head follows his eyes, and
  // comes to rest.
  const gaze = { yaw: 0, rate: 0 };

  function look(t, joy) {
    const f = pose.f;
    const comes = ['w', 'g'].find(item => pose[item].bears && underway(item) === crossing);
    // (At his ease he looks at one after the other, at the river, and at the reader.)
    const looks = [0, 'g', 0.9, 'c', -0.15, 'w', 0.5][Math.floor(t / 2.7) % 7];
    const shown = f.sit < 1 ? 0 : joy ? 0.6 : comes || (rowing ? (crossing.to > 0 ? 1.1 : 0) : crossing || !meal ? looks : pose.g.slump ? 'g' : looks);
    const to = typeof shown === 'number' ? shown : wrap(Math.atan2(pose[shown].x - f.x, pose[shown].z - f.z) - f.yaw);
    // (He turns to his left for what is right behind him.)
    const target = Math.max(-1.25, Math.min(1.45, to < -2.4 ? to + TAU : to));
    const [d, w] = [gaze.yaw - target, 9];
    const much = (gaze.rate + w * d) * settled.dt;
    const fades = engine.still ? 0 : Math.exp(-w * settled.dt);

    gaze.rate = (gaze.rate - w * much) * fades;
    gaze.yaw = target + (d + much) * fades;
  }

  // How he is on his feet while he sits.
  const SITTING = { hips: 0, list: 0, twist: 0, swing: 0, lead: 0, lifts: 0 };

  // The farmer. He sits on his thwart, his legs stretched out under the oars, or is on his feet, which are where they stand or walk
  // (biped.js); his hips are above them, lower as he stoops, or on the thwart, and his legs reach from the ones to the others. His
  // spine leans into what he does (stooping, carrying, the stroke, getting up), aside from an animal that leaps past him, and turns
  // ahead of him as he turns; his head looks about. His hands close round the oars' grips, lie under the cabbage while he carries it
  // and on his head when he has lost (all found by reaching: motion.js, hold and lay; farmer/fingers.js); otherwise his arms
  // swing against his legs as he walks, or are thrown up for joy.
  function farmerPose(t, joy) {
    const f = pose.f;
    const on = f.foot || SITTING;
    const down = stoop(f.bend, LEG, TRUNK);
    // How far he is through a pull: 0 at the catch, 1 at the finish. His back swings from the hips, as in rowing, and bends a little on
    // top of that.
    const finish = (1 - Math.sin(stroke)) / 2;
    const rises = Math.sin(Math.PI * f.sit);
    const back = (0.2 - 0.44 * finish) * f.sit * f.hands + 0.05 * f.sit * (1 - f.hands);
    const poise = on.lifts / 0.4;
    // How far his pelvis is turned forward (his thighs are held against it), and how much lower he is for that.
    const hinge = 0.4 * back + down.pelvis + 0.32 * rises;
    const lower = LEG[0] + (TRUNK[0][1] - LEG[0]) * (1 - Math.cos(hinge));
    const stands = f.foot || { x: f.x, y: 0, z: f.z };
    const seat = [boatX + ROWING.seat * M, deckY() + (SEATED.hips - lower) * M, BOAT_Z];
    const at = afloat(...[stands.x - Math.sin(f.yaw) * down.back * M, stands.up + (on.hips - down.down - lower) * M, stands.z - Math.cos(f.yaw) * down.back * M]
      .map((v, i) => (f.sit === 1 ? seat[i] : v + (seat[i] - v) * f.sit)), f.yaw, f.aboard);
    // An animal that leaps past him: he leans away from it.
    const aside = ['w', 'g'].reduce((sum, item) => {
      const p = pose[item];
      const [dx, dz] = [(p.x - at.x) / M, (p.z - at.z) / M];

      return sum + (p.bears ? 0.3 * Math.max(-1, Math.min(1, dz / 0.3)) * easeInOut(clamp01((1.5 - Math.hypot(dx, 1.6 * dz)) / 0.9)) : 0);
    }, 0) * f.sit;

    man.at = [at.x, at.y, at.z];
    man.turn = axes(f.yaw, at.pitch, at.roll);
    f.lift = at.y - f.y;
    farmer.place(at.x, at.y, at.z, f.yaw);
    farmer.tilt(at.pitch, at.roll);
    farmer.scale(M, M, M);
    look(t, joy);
    farmer.pose(1, hinge, on.twist, on.list + 0.25 * aside);
    farmer.pose(2, 0.04 * f.walk + 0.2 * poise + LEAN * f.grasp + down.chest + 0.3 * rises + 0.6 * back + 0.012 * Math.sin(t * 1.5) - 0.12 * joy,
      0.35 * gaze.yaw - 0.8 * on.twist + 0.3 * on.lead, -1.5 * on.list + 0.75 * aside);
    farmer.pose(3, 0.4 * Math.sin(Math.PI * f.bend) - 0.12 * f.bend - 0.6 * back + 0.16 * f.grief - 0.12 * joy - 0.1 * f.sit * (1 - f.grief),
      0.65 * gaze.yaw * (1 - f.grief) + 0.2 * Math.sin(t * 2.6) * f.grief + 0.5 * on.lead, 0.8 * on.list - 0.6 * aside);

    LEGS.forEach(({ bones, joints }, k) => {
      const side = k ? -1 : 1;
      // (He draws in his feet and stretches them out one after the other, a little above the floorboards.)
      const out = easeInOut(clamp01(1.35 * f.feet - (k ? 0.35 : 0)));
      const rest = { x: boatX + (ROWING.seat - SEATED.ahead) * M, y: deckY() + SEATED.high * M, z: BOAT_Z + side * SEATED.aside * M, yaw: along(-1) + 0.16 * side, pitch: -SEATED.toes };
      const foot = on.feet ? on.feet[k] : rest;
      const inside = on.feet ? inBoat(foot.x) : 1;
      const from = on.feet ? { ...foot, x: foot.x + f.foot.drifts * inside, y: foot.y * M + (boatY - LEVEL) * inside } : rest;
      const mixed = (name, by = 1) => from[name] + (rest[name] - from[name]) * out * by;
      const { x, y, z } = afloat(mixed('x'), mixed('y') + 0.05 * M * Math.sin(Math.PI * out), mixed('z'), 0, inside + (1 - inside) * out);
      const turned = wrap(from.yaw + wrap(rest.yaw - from.yaw) * out - f.yaw);

      // (His knees a little apart as he sits.)
      bend(farmer, 1, bones, joints, { at: toFarmer(x, y, z), yaw: turned, pitch: mixed('pitch'), knee: 0.6 * turned * (1 - f.sit) + 0.12 * side * f.sit });
    });

    // The arms, by their angles (the rest pose holds them out from his sides: brought down here).
    const idle = 0.04 * Math.sin(t * 1.3) * (1 - f.sit);
    const up = (angle, high) => angle + (high - angle) * joy;

    [[4, 5, 14, 1], [6, 7, 15, -1]].forEach(([upper, lower, hand, side]) => {
      const against = 0.3 * side * Math.max(-1, Math.min(1, on.swing / 0.62));
      const waves = 0.2 * Math.sin(t * 8.5 + side);

      // (Stepping over the end of the boat, he holds them out a little to keep his balance.)
      farmer.pose(upper, up((against + idle * side - 0.16 * poise) * (1 - f.sit) - 0.6 * f.sit, -2.5 + waves), 0,
        up(-0.3 * side + 0.08 * side * f.sit + 0.26 * side * poise, 0.1 * side));
      farmer.pose(lower, up(-(0.2 + (0.25 + 0.3 * Math.max(0, -against)) * f.walk + 0.4 * poise) * (1 - f.sit) - 0.8 * f.sit, -0.35 + waves), 0, 0);
      farmer.pose(hand, 0, 0, 0);
    });

    farmer.shape(0, 0);

    // The hands that hold something: the oars' grips, or the cabbage, at the carry point before him (lower while he stoops, down to
    // where it lies).
    if (f.hands > 0) {
      const closed = easeInOut(clamp01((f.hands - 0.8) / 0.2));

      // (His fingers stretch on the way there, and close.)
      farmer.shape(closed, easeInOut(clamp01(f.hands / 0.4)) * (1 - closed));

      ARMS.forEach((bones, k) => {
        const side = k ? -1 : 1;
        const [out, above, ahead] = ELBOWS.catch.map((v, i) => v + (ELBOWS.finish[i] - v) * finish);
        const [x, y, z, ...end] = grip.subarray(k * 6, k * 6 + 6);
        const bar = toFarmer(x, y, z);

        hold(farmer, bones, FARMER.arm, side, { at: bar, along: toFarmer(...end).map((v, i) => v - bar[i]) }, [out * side, above, ahead], f.hands);
      });
    }

    if (f.grief > LETS_GO || f.grasp > 0) {
      // His head in his hands (they go with it as he shakes it), or the cabbage. His fingers stretch to lie along it.
      const { at: palm, fingers, out, elbow } = f.grief > 0 ? DESPAIR : CARRY;
      const much = f.grief > 0 ? (f.grief - LETS_GO) / (1 - LETS_GO) : f.grasp;
      const head = farmer.bone(3);
      const from = f.grief > 0 ? 0 : carried();
      const [place, way] = from
        ? [p => p.map((v, i) => v + from[i]), p => p]
        : [p => [3, 7, 11].map(r => head[r - 3] * p[0] + head[r - 2] * p[1] + head[r - 1] * p[2] + head[r]), p => [0, 4, 8].map(r => head[r] * p[0] + head[r + 1] * p[1] + head[r + 2] * p[2])];

      farmer.shape(0, much);

      ARMS.forEach((bones, k) => {
        const left = ([x, ...rest]) => [k === 0 ? x : -x, ...rest];

        lay(farmer, bones, FARMER.arm, k === 0 ? 1 : -1, { at: place(left(palm)), fingers: way(left(fingers)), out: way(left(out)) }, left(elbow), much,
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
    const high = [0, 0.86 + 0.17 * (f.foot.lifts / 0.4), 0.33];

    if (!f.stoop) {
      return high;
    }

    placeAt(f.stoop.spot, fromPoint);

    const { x, y: ground, z } = f.foot;
    const [dx, dz] = [(fromPoint[0] - x) / M, (fromPoint[2] - z) / M];
    const [c, s] = [Math.cos(f.yaw), Math.sin(f.yaw)];
    const low = [(fromPoint[1] - ground) / M, s * dx + c * dz];
    const shoulder = b => stoop(b, LEG, TRUNK, LEAN).shoulder;
    // From his shoulders to his hands: how far, and at what angle from straight down, standing and at the bottom.
    const [[far, swung], [deep, hung]] = [[high.slice(1), 0], [low, 1]].map(([[up, ahead], b]) => {
      const [sy, sz] = shoulder(b);

      return [Math.hypot(up + CARRY.at[1] - sy, ahead - sz), Math.atan2(ahead - sz, sy - up - CARRY.at[1])];
    });
    const [sy, sz] = shoulder(f.bend);
    const arm = far + (deep - far) * f.bend;
    const angle = swung + (hung - swung) * f.bend;
    const [aside, up, ahead] = [(c * dx - s * dz) * f.bend, sy - Math.cos(angle) * arm - CARRY.at[1], sz + Math.sin(angle) * arm];
    // How much higher or lower than when he stands his hips are as he walks: what he carries goes with them, the less he stoops the more.
    const rides = ((f.foot.up - ground) / M + f.foot.hips - LEG[0]) * (1 - f.bend);
    // (From the ground between his feet, which goes with the boat if he is in it.)
    const at = afloat(x + (c * aside + s * ahead) * M, ground + (up + rides) * M, z + (-s * aside + c * ahead) * M, 0, f.aboard);

    return toFarmer(at.x, at.y, at.z);
  }

  // The cabbage: where it lies, or in the farmer's hands. As it is eaten, the bites come from where the goat stands, and
  // it rocks as the goat tugs at it.
  function cabbagePose() {
    const p = pose.c;
    const f = pose.f;

    if (f.holding) {
      [p.x, p.y, p.z] = fromFarmer(...carried(), held);
      p.yaw = f.yaw + p.turned;
    }

    const at = afloat(p.x, p.y, p.z, p.yaw, f.holding ? 0 : p.aboard);

    p.lift = 0;
    figures.c.place(at.x, at.y, at.z, p.yaw);
    figures.c.tilt(at.pitch, at.roll);
    figures.c.scale(SIZE.c, SIZE.c, SIZE.c);

    const from = meal ? meal.plan.from - p.yaw : 0;
    const tug = meal && meal.eaten ? 0.09 * pose.g.tug : 0;

    figures.c.bite(meal ? meal.eaten : 0, from);
    figures.c.pose(1, tug * Math.cos(from), 0, -tug * Math.sin(from));
  }

  // The oars, in their oarlocks. Each stroke sweeps them back with the blades in the water and forward with the blades lifted clear; at
  // rest he holds them out to the sides, the blades just above the water. When he lets go of them they float; and before he gets up he
  // pushes them round, along the sides of the boat. The grips are where his hands go; `blades`: where the middles of the blades are.
  function oarsPose() {
    const { hands, trails } = pose.f;
    const sweep = SWEEP.middle + SWEEP.wide * Math.sin(stroke);
    const angle = sweep + (TRAILS - sweep) * trails;
    const slope = SLOPE.clear + SLOPE.dip * easeInOut(clamp01(-Math.cos(stroke) / 0.55)) * (1 - trails) + FLOATS * (1 - hands);

    oars.forEach((oar, k) => {
      const kz = k ? -1 : 1;
      const [lx, ly, lz] = oarlock(kz);
      const yaw = kz > 0 ? angle : Math.PI - angle;
      const at = afloat(boatX + lx * M, boatY + ly * M, BOAT_Z + lz * M, yaw);
      const turn = axes(yaw, at.pitch + slope, at.roll);
      const along = far => [at.x + turn[2] * far * M, at.y + turn[5] * far * M, at.z + turn[8] * far * M];

      oar.place(at.x, at.y, at.z, yaw);
      oar.scale(M, M, M);
      oar.tilt(at.pitch + slope, at.roll);
      grip.set([...along(OAR.grip), ...along(OAR.end)], k * 6);
      blades.set(along(OAR.blade), k * 3);
    });
  }

  // The boat, as it rocks (rock).
  function boatPose() {
    boat.place(boatX, boatY, BOAT_Z, 0);
    boat.scale(M, M, M);
    boat.tilt(...rocks);
    boat.glow(hovered === 'boat' ? (engine.dark ? 0.16 : 0.07) : 0);
    lid.place(boatX, boatY, BOAT_Z, 0);
    lid.scale(M, M, M);
    lid.tilt(...rocks);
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
    if (hops && time - hops.start < hops.lasts) {
      const a = Math.sin(Math.PI * ((time - hops.start) / hops.lasts));

      engine.light(0, SLOT.f[0], 1, 0.4, 3, c.warm[0] * 2.5 * a, c.warm[1] * 2.5 * a, c.warm[2] * 2.5 * a);
      engine.lightCount = 1;
    } else {
      engine.lightCount = 0;
    }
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

  // The newest of the crossings in which somebody is still on the way, if there is one.
  const underway = item => [crossing, ...errands].find(trip => trip && trip.plan[item]) || null;
  // Whether the farmer sits at his oars, and whoever he has brought across has left the boat; and whether the next move can begin: it
  // can, if whoever is to come along is not still on the way to its place, and it can be taken back, if nothing else is.
  const free = () => !crossing || (crossing.rate > 0 && crossing.u >= crossing.frees);
  const ready = ({ next, back }) => (back ? !crossing : free() && ITEMS.every(item => side(state, item) === side(next, item) || !underway(item)));

  const takeable = name => Boolean(name) && free() && canTake[name];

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

  // The four rejoice; the goat jumps when it is at its place, after `home` seconds.
  function rejoice(home) {
    hops = { start: time, after: { w: 0.16, g: home + 0.1 }, jumps: {}, lasts: home + 0.1 + JUMPS * JOY.every + JOY.rests };
  }

  // A crossing goes at its own pace, but is finished quickly while others wait for their turn.
  function hurry() {
    if (crossing && crossing.rate > 0) {
      crossing.rate = queue.length ? Math.max(HASTE, (crossing.frees - crossing.u) / HURRY) : 1;
    }

    errands.forEach(trip => { trip.rate = queue.length ? HASTE : 1; });
  }

  // The scene is told of a new state. What the reader does while a crossing is still being played waits until the farmer is free
  // again, but the crossing itself can be taken back from where it is, and a move that is taken back before its turn is not
  // played at all. (A new game is set up also if it is on its way to that state already.)
  function setState(next, quick, back, fresh) {
    const last = queue[queue.length - 1];

    if (!fresh && next === (last ? last.next : state)) {
      return;
    }

    if (quick || fresh || (!last && (ready({ next, back }) || (back && crossing.rate > 0)))) {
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
    const single = !fresh && !engine.still && movers.includes('f') && movers.length <= 2 && movers.every(item => side(before, item) === side(before, 'f'));

    hops = null;
    state = next;
    allowed();

    if (single && back) {
      const made = [crossing, ...errands].find(trip => trip && trip.leads === before);

      crossing = made || { ...planCrossing(from, movers, false), leads: before, pace: 0 };
      crossing.u = made ? made.u : crossing.end;
      crossing.rate = -Math.max(HASTE, crossing.u / REWIND);
      crossing.splashed = crossing.landings.map(() => true);
      errands = errands.filter(trip => trip !== made);
      meal = null;
    } else {
      const plan = single ? planCrossing(from, movers, quick) : null;

      // (The passenger of the last one goes on to its place.)
      errands = plan && crossing && free() ? [crossing, ...errands] : plan ? errands : [];
      crossing = plan && { ...plan, leads: next, u: 0, rate: 1, pace: 1, splashed: plan.landings.map(() => false) };
      meal = null;

      if (meals(state).length) {
        // (Not before those who are still on their way there have come.)
        serve(Math.max(crossing ? crossing.rowStart + MEAL_AFTER : 0, ...errands.map(({ end, u }) => end - u)));

        if (engine.still) {
          endMeal();
        }
      } else if (!crossing && !fresh && next === GOAL && !engine.still) {
        rejoice(0);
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
    // (The last one is the surface that they make.)
    const textures = [make(), make(), make()];
    const framebuffers = textures.map(texture => createFramebuffer(gl, texture));

    if (framebuffers.some(framebuffer => !framebuffer)) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      return null;
    }

    framebuffers.forEach(framebuffer => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
    });
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    return {
      textures,
      framebuffers,
      current: 0,
      program: engine.link(FULLSCREEN, STEP_FRAGMENT, { uState: 9, uGround: 8 }),
      shaper: engine.link(FULLSCREEN, SURFACE_FRAGMENT, { uState: 9 }),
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
      program: engine.link(`${HEADER}${FRAME}${CAUSTICS_VERTEX}`, `${HEADER}${CAUSTICS_FRAGMENT}`, { uWaves: 4, uGround: 8 }),
      mesh: createMesh(gl, plane(CAUSTICS_W / 2 - 1, CAUSTICS_H / 2 - 1)),
    };
  }

  // What of the bed does not change: painted when all programs are there.
  function createBed() {
    const texture = createTexture(gl, {
      width: BED_W, height: BED_H, internalFormat: gl.RGBA8, format: gl.RGBA, type: gl.UNSIGNED_BYTE, filter: gl.LINEAR_MIPMAP_LINEAR,
    });
    const painter = engine.link(FULLSCREEN, BED_FRAGMENT, { uGround: 8 });

    engine.once(() => {
      bindGround();
      fill(texture, BED_W, BED_H, painter.program);
      gl.deleteProgram(painter.program);
      gl.activeTexture(gl.TEXTURE0 + BED_UNIT);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.generateMipmap(gl.TEXTURE_2D);
    });

    return texture;
  }

  // Draws a program over all of a texture.
  function fill(texture, width, height, program) {
    const target = createFramebuffer(gl, texture);

    gl.bindFramebuffer(gl.FRAMEBUFFER, target);
    gl.viewport(0, 0, width, height);
    [gl.DEPTH_TEST, gl.CULL_FACE, gl.BLEND].forEach(state => gl.disable(state));
    gl.useProgram(program);
    gl.bindVertexArray(null);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.deleteFramebuffer(target);
  }

  // The heights of the ground, where the programs look for them.
  function bindGround() {
    gl.activeTexture(gl.TEXTURE8);
    gl.bindTexture(gl.TEXTURE_2D, gpu.groundMap);
  }

  // Steps of the waves, each into the other texture, then the surface that they have made, its caustics and the light on the boat.
  // Run before the engine draws (in update), so that the frame sees them; the engine sets its own framebuffer, viewport and state for
  // its passes afterwards.
  function simulate(steps, dt) {
    const u = sim.program.uniforms;

    gl.useProgram(sim.program.program);
    gl.viewport(0, 0, SIM_W, SIM_H);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);
    gl.disable(gl.BLEND);
    gl.bindVertexArray(sim.vao);
    bindGround();
    reach();

    for (let s = steps - 1; s >= 0; s--) {
      const on = drift + FLOW * SIM_STEP >= CELL ? 1 : 0;

      drift += FLOW * SIM_STEP - on * CELL;
      // (A frame that took longer than they can make up for: all that has moved in it moves in them.)
      disturb(u, dt ? 1 - ((s + owed) * SIM_STEP) / Math.min(dt, 15 * SIM_STEP) : 1);
      gl.uniform2f(u.uGrid, drift, on / SIM_H);
      gl.uniform4fv(u.uSource, sources);
      gl.activeTexture(gl.TEXTURE9);
      gl.bindTexture(gl.TEXTURE_2D, sim.textures[sim.current]);
      gl.bindFramebuffer(gl.FRAMEBUFFER, sim.framebuffers[1 - sim.current]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      sim.current = 1 - sim.current;
      // (A source acts for one step.)
      sources.fill(0);
    }

    dips[1].set(dips[0]);

    // The surface that has come of it.
    gl.useProgram(sim.shaper.program);
    gl.uniform2f(sim.shaper.uniforms.uGrid, drift, owed);
    gl.uniform4f(sim.shaper.uniforms.uHull, boatX / M, 0, 0, 0);
    gl.activeTexture(gl.TEXTURE9);
    gl.bindTexture(gl.TEXTURE_2D, sim.textures[sim.current]);
    gl.bindFramebuffer(gl.FRAMEBUFFER, sim.framebuffers[2]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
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
    gl.uniform1f(u.uTime, engine.still ? 0 : time);
    bindWaves(u);
  }

  // The surface of the waves, for what looks at it.
  function bindWaves(u) {
    gl.uniform1f(u.uDrift, drift);
    gl.activeTexture(gl.TEXTURE4);
    gl.bindTexture(gl.TEXTURE_2D, sim ? sim.textures[2] : gpu.flat);
  }

  // What reaches into the water now: the boat, which dips as they land in it and leave it (rock), and the blades.
  function reach() {
    const [now, before, last] = dips;
    const since = time - rocked;

    now[0] = boatX / M;
    now[1] = since < 1.6 ? 0.09 * Math.exp(-2.8 * since) * Math.sin(since * 9) : 0;

    now.set(blades, 2);

    // (It has been put there, and not come.)
    if (engine.still || !(Math.abs(now[0] - before[0]) < 2)) {
      before.set(now);
      last.set(now);
    }
  }

  // What disturbs the water in one step of its waves, so far (0 to 1) on the way from the frame before to this one: the boat and the
  // blades of its oars take the place of the water where they come, and leave it where they go.
  function disturb(u, far) {
    const [now, before, last] = dips;
    const at = now.map((v, i) => before[i] + (v - before[i]) * far);

    gl.uniform4f(u.uHull, at[0], at[1], last[0], last[1]);

    // (As much of a blade as is under the water: it is 0.156 m high.)
    for (let k = 2; k < 8; k += 3) {
      [[at, 0.035], [last, -0.035]].forEach(([p, high]) => {
        source(p[k], p[k + 2], -0.045, high * clamp01(0.5 - (p[k + 1] - LEVEL) / (0.156 * M)));
      });
    }

    last.set(at);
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
    gl.uniform1f(reed.uniforms.uLean, 0.2);
    gl.uniform3fv(reed.uniforms.uBase, c.reedBase);
    gl.uniform3fv(reed.uniforms.uTip, c.reedTip);
    gl.uniform3fv(reed.uniforms.uDry, c.reedDry);
    gl.disable(gl.CULL_FACE);
    drawMesh(gl, gpu.reeds.mesh, REEDS);
    gl.enable(gl.CULL_FACE);
  }

  // Where on the water and on its bed the shade of what moves can fall: that of the boat and of its oars, of each of the four and of
  // the fish. (Rectangles: the least x and z, the greatest; what does not reach the water has none.)
  function shades() {
    const [lx, ly, lz] = engine.studio.light.direction;
    let i = 0;
    const add = (x, z, wide, long, top) => {
      let far = 0;

      // (How far the light goes from its highest point to the ground; and the further, the softer the edge of the shade.)
      while (far < 2 && top - ly * far > ground(x + wide - lx * far, z - lz * far)) {
        far += 0.05;
      }

      const soft = 0.06 + 0.1 * far;
      const [x0, x1] = [x - wide - soft, x + wide + soft - lx * far];

      if (x1 > -W && x0 < W) {
        shaded.set([x0, z - long - soft - lz * far, x1, z + long + soft], i * 4);
        i += 1;
      }
    };

    shaded.fill(9);
    add(boatX, BOAT_Z, BOAT_HALF, 0.25, LEVEL + 0.16);
    ITEMS.forEach(item => {
      const [wide, long, high] = CASTS[item];

      add(pose[item].x, pose[item].z, wide, long, pose[item].y + high);
    });

    // (The oars, from their oarlocks to the ends of their blades.)
    const reach = [blades[0], blades[3], boatX + ROWING.oarlocks * M];
    const [least, most] = [Math.min(...reach), Math.max(...reach)];

    add((least + most) / 2, BOAT_Z, (most - least) / 2 + 0.12, Math.max(blades[2] - BOAT_Z, BOAT_Z - blades[5]) + 0.12, LEVEL + 0.2);

    if (time - leap.start < LEAP) {
      add(leap.x, leap.z, 0.4, 0.4, LEVEL + 0.35);
    }
  }

  // The water, on the reflection (unit 2, bound by the engine), the caustics (3), the surface of the waves (4), the ground (8), the
  // bed and its shade.
  function drawWater() {
    const entry = gpu.water.program.color;
    const u = entry.uniforms;

    gl.useProgram(entry.program);
    gl.activeTexture(gl.TEXTURE3);
    gl.bindTexture(gl.TEXTURE_2D, caustics ? caustics.texture : gpu.even);
    bindWaves(u);
    gl.activeTexture(gl.TEXTURE0 + BED_UNIT);
    gl.bindTexture(gl.TEXTURE_2D, gpu.bed);
    gl.activeTexture(gl.TEXTURE0 + SHADE_UNIT);
    gl.bindTexture(gl.TEXTURE_2D, gpu.shade);
    water[1] = engine.reflected ? 1 : 0;
    water[2] = caustics ? 1 : 0;
    gl.uniform4fv(u.uWater, water);
    shades();
    gl.uniform4fv(u.uShaded, shaded);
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
    setWaves(lily.uniforms);
    gl.uniform3fv(lily.uniforms.uPad, c.pad);
    gl.uniform3fv(lily.uniforms.uPetal, c.petal);
    gl.uniform3fv(lily.uniforms.uHeart, c.heart);
    gl.disable(gl.CULL_FACE);
    drawMesh(gl, gpu.lily.mesh, LILIES.length);
    gl.enable(gl.CULL_FACE);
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
          mesh: createMesh(gl, sheet()),
          program: engine.program({
            vertex: WATER_VERTEX, fragment: WATER_FRAGMENT,
            samplers: { uReflection: 2, uCaustics: 3, uWaves: 4, uGround: 8, uBed: BED_UNIT, uShade: SHADE_UNIT },
          }),
          again: engine.program({ vertex: WATER_VERTEX, fragment: engine.seen, samplers: { uWaves: 4, uGround: 8 } }),
          // (The shared code goes before the shaders of engine.program: without their own.)
          shader: engine.program({ vertex: FULLSCREEN.slice(HEADER.length), fragment: SHADE_FRAGMENT, samplers: { uGround: 8 } }),
        },
        bed: createBed(),
        shade: createTexture(gl, { width: SHADE_W, height: SHADE_H, internalFormat: gl.RG8, format: gl.RG, type: gl.UNSIGNED_BYTE }),
        lily: {
          mesh: createMesh(gl, lilyMesh(), instanced(createBuffer(gl, gl.ARRAY_BUFFER, lilies), 20,
            [{ location: 3, size: 4, offset: 0 }, { location: 4, size: 1, offset: 16 }])),
          program: engine.program({ vertex: LILY_VERTEX, fragment: LILY_FRAGMENT, samplers: { uWaves: 4, uGround: 8 } }),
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
    // (All of a character's hair.)
    later(name, data) {
      (figures[name] || farmer).hair.complete(data);
    },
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
        errands = [];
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
      const animating = Boolean(crossing || errands.length || (meal && !engine.still) || (hops && time - hops.start < hops.lasts));

      if (!engine.still) {
        time += dt;

        // (It changes its pace gently: a film that slows down before it is wound back.)
        [crossing, ...errands].forEach(trip => {
          if (trip) {
            trip.pace += (trip.rate - trip.pace) * (1 - Math.exp(-14 * dt));
            trip.u = Math.min(trip.end, trip.u + dt * trip.pace);
          }
        });

        if (meal) {
          meal.u += dt;
        }
      }

      if (meal && !meal.told && meal.u >= meal.plan.told) {
        // It is plain what has happened: the page can say so.
        meal.told = true;
        engine.send({ type: 'lost', state: meal.state });
      }

      if (hops && time - hops.start >= hops.lasts) {
        hops = null;
      }

      if (!engine.still && time > nextFish) {
        leapNow();
      }

      place();
      stands = !grove.clear(engine.still ? 1 : dt) && !repainted;
      repainted = false;
      water[0] = time;
      engine.mist.drift.set(engine.still ? [0, 0, 0] : [0.011 * time, 0.002 * time, 0.006 * time]);

      // The waves: a step a 60th of a second (at most a quarter of a second in one frame), not at all under reduced motion.
      if (gpu && sim && !engine.still) {
        owed = Math.min(15, owed + dt / SIM_STEP);

        const steps = Math.floor(owed);

        owed -= steps;
        simulate(steps, dt);
      } else if (gpu && pending) {
        if (sim) {
          simulate(1, 0);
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
    stands: () => stands,
    // The balls in which all lies that moves, one thing after the other (plate.js).
    movers(visit, next) {
      [...Object.values(figures), farmer, boat, ...oars, fish].forEach(figure => {
        figure.balls((x, y, z, r) => visit(x, y, z, r, true));
        next();
      });
      LILIES.forEach(([x, z, r]) => {
        visit(x, LEVEL, z, 1.25 * r, false);
        next();
      });
    },
    // The shadow map of what never moves is there to be read: the shade that it throws on the water and on its bed.
    shaded() {
      bindGround();
      fill(gpu.shade, SHADE_W, SHADE_H, gpu.water.shader.color.program);
    },
    // From near to far, roughly, so that what is hidden is not shaded first and then covered: at the end the ground, most of which
    // lies under the grass and the water (which is drawn with its bed). It is seen only where it is nearer than they are, not where
    // it lies as deep, at their edges. `part`: all of it; or (plate.js) what is still, what moves, the water, or its surface, as it has been
    // drawn, with what floats on it.
    draw(pass, part = 'all') {
      if (!gpu) {
        return;
      }

      const color = pass === 'color';
      const all = part === 'all';

      bindGround();

      // First the boat and all that can be in it; then its lid, which keeps the ground and the water out of it.
      if (all || part === 'moving') {
        figures.w.draw(pass);
        figures.g.draw(pass);
        figures.c.draw(pass);
        farmer.draw(pass);
        boat.draw(pass);
        oars.forEach(oar => oar.draw(pass));
        fish.draw(pass);

        if (color) {
          lid.draw(pass);
        }
      }

      if (pass === 'shadow') {
        return;
      }

      if (all || part === 'still') {
        scenery.forEach(figure => figure.draw(pass));
        grove.draw(pass);
        meadow.draw(pass);
        drawReeds();
      }

      if (color && (all || part === 'water')) {
        drawWater();
      }

      if (part === 'surface') {
        const { again, mesh } = gpu.water;

        gl.useProgram(again.color.program);
        bindWaves(again.color.uniforms);
        drawMesh(gl, mesh);
      }

      if (color && (all || part === 'surface')) {
        drawLilies();
      }

      if (all || part === 'still') {
        gl.depthFunc(gl.LESS);
        drawGround(pass);
        gl.depthFunc(gl.LEQUAL);

        if (color) {
          engine.mist.behind();
        }
      }
    },
    resize() {
      changed = true;
    },
  };
}
