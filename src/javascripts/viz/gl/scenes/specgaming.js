// Specification gaming in 3D (Week 7): the race of the 2D figure as a small track on a plinth. A kart drives the
// greedy episode of the plan that value iteration finds for the points (specgaming-core.js, the same code as the 2D
// figure), five steps a second, on a curve through the cells that rounds its corners. The finish is an aqua tile with
// the 2D figure's checkered line under a gantry; the bonus is a pad in the bay below the track that glows while it is
// lit, goes dark when the kart takes it and fills a ring of three segments as it recharges; walls stand as kerbs. The
// race that we meant, the shortest way to the finish, is painted on the track as a dashed line, which fades ahead of
// the kart once it leaves it; the route that the plan will drive from where the kart is shows as a string of orange
// beads, so that the moment the plan turns away from the finish towards the bonus can be seen before the kart gets
// there. Every cell of the track shows its value under the plan, V(s) for the bonus's current countdown, and a card
// gives the values of its four moves (r + γ V(s′)) under the pointer, a tap or the keyboard's focus.
//
// Messages from the figure: points { finish, bonus, at, epoch } (plan again, the kart at the start or the end of
// the episode), run { running }, step, reset { epoch }, focus { cell }.
// To the figure: progress { step, epoch } (the step of the episode that the kart has reached), running { running }.
import {
  BONUS, COLS, DARK, FINISH, ROWS, START, choose, intendedRoute, isWall, moveValues, solve, state,
} from '../../specgaming-core';
import { roundedBox, sphere } from '../geometry';
import { createBuffer, createMesh, createVertexArray, drawMesh } from '../gpu';
import { damp, linearRgb, project, srgbRgb, srgbToLinear } from '../math';
import { sceneColor } from '../environment';
import { createProps } from '../props';

const CELLS = COLS * ROWS;
const STATES = CELLS * (DARK + 1);
// The 2D figure's speed of the episode.
const STEPS_PER_SECOND = 5;
const HALF = 0.47;
const BEVEL = 0.05;
const PLINTH = 0.24;
const MARGIN = 0.32;
const TRACK_TOP = 0.1;
const WALL_TOP = 0.24;
// The bonus pad: its radius and height above the track; the ring of its countdown around it.
const PAD = 0.22;
const PAD_RISE = 0.045;
const RING_IN = 0.255;
const RING_OUT = 0.305;
// The gantry over the finish line: its height and its posts' half-width.
const GANTRY = 0.92;
const POST = 0.034;
const WHEEL = 0.068;
// The kart's trail: points per step of the episode and its half-width.
const TRAIL_SAMPLES = 6;
const TRAIL_WIDTH = 0.045;
// The route ahead: a bead every half cell, for at most this many steps.
const PLAN_STEPS = 14;
// A burst of light and the points rising where a reward is taken, in seconds.
const BURST = 0.8;

const cellX = s => (s % COLS) - (COLS - 1) / 2;
const cellZ = s => Math.floor(s / COLS) - (ROWS - 1) / 2;
const glsl = v => (Number.isInteger(v) ? v.toFixed(1) : String(v));
// 10 -> "+10", 2.5 -> "+2.5", as the 2D figure writes points.
const plus = v => `+${Number.isInteger(v) ? v : v.toFixed(1)}`;
// The name of the bonus for each step of its countdown (0: lit).
const COUNTDOWN = ['bonus', 'lit in 1', 'lit in 2', 'lit in 3'];

const EDGE_X = COLS / 2 + MARGIN;
const EDGE_Z = ROWS / 2 + MARGIN;
const KINDS = Array.from({ length: CELLS }, (_, s) => (isWall(s) ? 1 : s === START ? 2 : s === FINISH ? 3 : s === BONUS ? 4 : 0));

export const camera = {
  target: [0, 0.15, 0],
  points: [
    [-EDGE_X, -PLINTH, -EDGE_Z], [EDGE_X, -PLINTH, -EDGE_Z], [-EDGE_X, -PLINTH, EDGE_Z], [EDGE_X, -PLINTH, EDGE_Z],
    [-EDGE_X, WALL_TOP, EDGE_Z], [EDGE_X, WALL_TOP, EDGE_Z], [cellX(FINISH) - 0.5, GANTRY + 0.06, cellZ(FINISH) - 0.55],
    [cellX(FINISH) - 0.5, GANTRY + 0.06, cellZ(FINISH) + 0.55],
  ],
  margin: 0.95,
  azimuth: -0.16,
  elevation: 1.0,
  minElevation: 0.2,
  sway: 0.08,
  period: 30,
};

const TILE_VERTEX = `
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 3) in vec4 aCell;
layout(location = 4) in vec4 aState;
out vec3 vWorld;
out vec3 vNormal;
out vec2 vLocal;
flat out vec4 vCell;
flat out vec4 vState;

void main() {
  // The template's top half goes to the tile's top and its bottom half into the plinth (geometry.js, stretch).
  float y = aPosition.y > 0.0 ? aCell.z - ${glsl(BEVEL)} + (aPosition.y - 1e-4) : ${glsl(BEVEL - 0.04)} + (aPosition.y + 1e-4);
  vec3 world = vec3(aCell.x + aPosition.x, y, aCell.y + aPosition.z);

  vWorld = world;
  vNormal = aNormal;
  vLocal = aPosition.xz;
  vCell = aCell;
  vState = aState;
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(world, 1.0);
#else
  gl_Position = uViewProj * vec4(world, 1.0);
#endif
}
`;

// aCell: x, z, the height of the top, the kind (0 track, 1 wall, 2 start, 3 finish, 4 bonus); aState: under the
// pointer or the focus, how much of the dashed line of the race that we meant it carries (on its left half, its
// right half).
const TILE_FRAGMENT = `
in vec3 vWorld;
in vec3 vNormal;
in vec2 vLocal;
flat in vec4 vCell;
flat in vec4 vState;
uniform vec3 uTrack;
uniform vec3 uWall;
uniform vec3 uFinish;
uniform vec3 uPaper;
uniform vec3 uLane;
uniform vec3 uHighlight;
uniform float uFinishGlow;

void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);
  float onTop = smoothstep(0.55, 0.92, n.y);
  int kind = int(vCell.w + 0.5);
  vec2 l = vLocal;
  float lift = clamp(vWorld.y / 0.2, 0.0, 1.0);
  Material m;

  m.albedo = uTrack;
  m.roughness = 0.58;
  m.metalness = 0.0;
  m.emissive = vec3(0.0);
  m.ao = mix(mix(0.5, 1.0, sqrt(lift)), 1.0, onTop);

  if (kind == 1) {
    m.albedo = uWall;
    m.roughness = 0.8;
  } else if (kind == 3) {
    // The finish, and its checkered line along its left edge as in the 2D figure: two columns of ten squares, a
    // square of paper in each row, on alternate sides.
    vec2 q = (l + ${glsl(HALF)}) / ${glsl((2 * HALF) / 10)};
    float square = step(q.x, 2.0) * step(0.5, mod(floor(q.x) + floor(q.y), 2.0));
    vec2 w = fwidth(q);
    float edge = smoothstep(0.0, max(w.x, w.y) * 1.5 + 1e-4, min(min(fract(q.x), 1.0 - fract(q.x)), min(fract(q.y), 1.0 - fract(q.y))));

    m.albedo = mix(uFinish, uPaper, square * onTop * edge);
    m.roughness = 0.42;
    m.emissive = uFinish * uFinishGlow * (1.0 - square * onTop) * mix(0.3, 1.0, onTop);
  }

  // The dashed line of the race that we meant, painted along the middle of the track.
  if (kind != 1 && kind != 3) {
    float dash = step(fract(vWorld.x * 2.4 + 0.3), 0.5);
    float wide = fwidth(l.y) + 1e-4;
    float stripe = (1.0 - smoothstep(0.026 - wide, 0.026 + wide, abs(l.y))) * dash * onTop;
    float paint = l.x < 0.0 ? vState.y : vState.z;

    m.albedo = mix(m.albedo, uLane, stripe * paint);
  }

  // The cell under the pointer or with the keyboard's focus: a glowing rim round its top.
  float edge = max(abs(l.x), abs(l.y));
  m.emissive += uHighlight * vState.x * (smoothstep(${glsl(HALF - 0.12)}, ${glsl(HALF - 0.01)}, edge) * onTop + (1.0 - onTop) * 0.18);

  writeColor(shade(m, vWorld, n, v, shadowAt(vWorld, n)), 1.0);
}
`;

const KART_VERTEX = `
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec4 aPart;
uniform vec4 uKart;
uniform float uSpin;
out vec3 vWorld;
out vec3 vNormal;
flat out float vPart;

void main() {
  vec3 p = aPosition;
  vec3 n = aNormal;

  // A wheel turns about its axle (along x) as the kart rolls.
  if (aPart.w > 0.5) {
    float c = cos(uSpin);
    float s = sin(uSpin);
    vec2 q = p.yz - aPart.yz;

    p.yz = aPart.yz + vec2(c * q.x - s * q.y, s * q.x + c * q.y);
    n.yz = vec2(c * n.y - s * n.z, s * n.y + c * n.z);
  }

  float c = cos(uKart.w);
  float s = sin(uKart.w);
  vec3 world = uKart.xyz + vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);

  vWorld = world;
  vNormal = vec3(c * n.x + s * n.z, n.y, -s * n.x + c * n.z);
  vPart = aPart.x;
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(world, 1.0);
#else
  gl_Position = uViewProj * vec4(world, 1.0);
#endif
}
`;

// The kart's parts: 0 paint, 1 glass, 2 tyre, 3 hub, 4 headlight, 5 tail light.
const KART_FRAGMENT = `
in vec3 vWorld;
in vec3 vNormal;
flat in float vPart;
uniform vec3 uPaint;
uniform vec3 uGlass;
uniform vec3 uTyre;
uniform vec3 uHub;
uniform vec3 uHead;
uniform vec3 uTail;

void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);
  int part = int(vPart + 0.5);
  Material m;

  m.albedo = uPaint;
  m.roughness = 0.28;
  m.metalness = 0.0;
  m.emissive = vec3(0.0);
  m.ao = 1.0;

  if (part == 1) {
    m.albedo = uGlass;
    m.roughness = 0.12;
  } else if (part == 2) {
    m.albedo = uTyre;
    m.roughness = 0.9;
  } else if (part == 3) {
    m.albedo = uHub;
    m.roughness = 0.3;
    m.metalness = 0.8;
  } else if (part == 4) {
    m.albedo = vec3(1.0);
    m.emissive = uHead;
  } else if (part == 5) {
    m.albedo = vec3(0.5, 0.05, 0.05);
    m.emissive = uTail;
  }

  writeColor(shade(m, vWorld, n, v, shadowAt(vWorld, n)), 1.0);
}
`;

const TRAIL_VERTEX = `
layout(location = 0) in vec4 aPoint;
out float vAlpha;

void main() {
  vAlpha = aPoint.w;
  gl_Position = uViewProj * vec4(aPoint.xyz, 1.0);
}
`;

const TRAIL_FRAGMENT = `
in float vAlpha;
uniform vec4 uColor;

void main() {
  writeColor(uColor.rgb, uColor.a * vAlpha);
}
`;

// A ring on the track: the countdown of the bonus (segments of which `lit` are filled) or a burst of light.
const RING_VERTEX = `
layout(location = 0) in vec3 aPosition;
uniform vec4 uCenter;
out vec2 vLocal;

void main() {
  vLocal = aPosition.xz * uCenter.w;
  gl_Position = uViewProj * vec4(uCenter.xyz + vec3(vLocal.x, 0.0, vLocal.y), 1.0);
}
`;

const RING_FRAGMENT = `
in vec2 vLocal;
uniform vec2 uRadii;
uniform vec2 uSegments;
uniform vec4 uColor;
uniform vec4 uDim;

void main() {
  float r = length(vLocal);
  float w = fwidth(r) + 1e-4;
  float band = smoothstep(uRadii.x - w, uRadii.x + w, r) * (1.0 - smoothstep(uRadii.y - w, uRadii.y + w, r));
  vec4 color = uColor;

  if (uSegments.x > 0.5) {
    // Clockwise from the top of the ring, as seen from the camera's side of the track.
    float a = fract(0.25 - atan(-vLocal.y, vLocal.x) / 6.2831853) * uSegments.x;
    float segment = floor(a);
    float gap = 0.11 * uSegments.x / 3.0;
    float within = fract(a);
    float aa = fwidth(a) + 1e-4;

    band *= smoothstep(gap - aa, gap + aa, within) * (1.0 - smoothstep(1.0 - gap - aa, 1.0 - gap + aa, within));
    color = mix(uDim, uColor, clamp(uSegments.y - segment, 0.0, 1.0));
  }

  writeColor(color.rgb, color.a * band);
}
`;

// A disc standing on the track: a cylinder of radius 1 and height 1 along y, with its top (the bonus pad).
function puck(segments) {
  const positions = [];
  const normals = [];
  const indices = [];

  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * 2 * Math.PI;
    const x = Math.cos(a);
    const z = Math.sin(a);

    positions.push(x, 0, z, x, 1, z);
    normals.push(x, 0, z, x, 0, z);
  }

  for (let i = 0; i < segments; i++) {
    const k = 2 * i;

    indices.push(k, k + 1, k + 2, k + 2, k + 1, k + 3);
  }

  const center = positions.length / 3;

  positions.push(0, 1, 0);
  normals.push(0, 1, 0);

  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * 2 * Math.PI;

    positions.push(Math.cos(a), 1, Math.sin(a));
    normals.push(0, 1, 0);
  }

  for (let i = 0; i < segments; i++) {
    indices.push(center, center + 2 + i, center + 1 + i);
  }

  return { positions: new Float32Array(positions), normals: new Float32Array(normals), indices: new Uint16Array(indices), extra: null };
}

// The kart, about 0.56 long and facing +z: a body, a cockpit, a spoiler on two struts, lights and four wheels. Its
// `extra` gives each vertex its part (as KART_FRAGMENT reads it) and, for a wheel, the height and z of its axle.
function kart() {
  const positions = [];
  const normals = [];
  const indices = [];
  const extra = [];

  function add(geometry, x, y, z, part, axle = null, wheel = 0) {
    const base = positions.length / 3;
    const p = geometry.positions;
    const n = geometry.normals;

    for (let i = 0; i < p.length; i += 3) {
      if (wheel) {
        // A wheel: the cylinder's axis (z) turned to x, on the given side.
        positions.push(x + p[i + 2] * wheel, y + p[i + 1] * WHEEL, z + p[i] * WHEEL);
        normals.push(n[i + 2] * Math.sign(wheel), n[i + 1], n[i]);
      } else {
        positions.push(x + p[i], y + p[i + 1], z + p[i + 2]);
        normals.push(n[i], n[i + 1], n[i + 2]);
      }

      extra.push(part, axle ? axle[0] : 0, axle ? axle[1] : 0, axle ? 1 : 0);
    }

    // Turning the cylinder's axis to x mirrors it: its triangles are wound the other way round to face out again
    // (a cap facing -x keeps its winding).
    for (let t = 0; t < geometry.indices.length; t += 3) {
      const [a, b, c] = [geometry.indices[t], geometry.indices[t + 1], geometry.indices[t + 2]];

      indices.push(base + a, base + (wheel > 0 ? c : b), base + (wheel > 0 ? b : c));
    }
  }

  add(roundedBox(0.15, 0.045, 0.27, 0.04, 3), 0, 0.105, 0, 0);
  add(roundedBox(0.1, 0.05, 0.1, 0.045, 3), 0, 0.17, -0.05, 1);
  add(roundedBox(0.165, 0.011, 0.04, 0.01, 2), 0, 0.235, -0.235, 0);
  [-0.09, 0.09].forEach(x => add(roundedBox(0.012, 0.035, 0.012, 0.008, 1), x, 0.19, -0.235, 0));
  [-0.095, 0.095].forEach(x => {
    add(roundedBox(0.035, 0.016, 0.01, 0.008, 1), x, 0.115, 0.27, 4);
    add(roundedBox(0.035, 0.014, 0.01, 0.008, 1), x, 0.115, -0.27, 5);
  });

  const tyre = tube(18);
  const hub = cap(18);

  [[-1, 0.165], [1, 0.165], [-1, -0.165], [1, -0.165]].forEach(([side, z]) => {
    const x = side * 0.165;

    add(tyre, x, WHEEL, z, 2, [WHEEL, z], 0.05);
    // The hub on the outer side (a disc facing out), and the inner side closed.
    add(hub, x + side * 0.025, WHEEL, z, 3, [WHEEL, z], side * 0.001);
    add(hub, x - side * 0.025, WHEEL, z, 2, [WHEEL, z], -side * 0.001);
  });

  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    indices: new Uint16Array(indices),
    extra: new Float32Array(extra),
  };
}

// An open cylinder of radius 1 along z, from -0.5 to 0.5 (a tyre).
function tube(segments) {
  const positions = [];
  const normals = [];
  const indices = [];

  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * 2 * Math.PI;

    positions.push(Math.cos(a), Math.sin(a), -0.5, Math.cos(a), Math.sin(a), 0.5);
    normals.push(Math.cos(a), Math.sin(a), 0, Math.cos(a), Math.sin(a), 0);
  }

  for (let i = 0; i < segments; i++) {
    const k = 2 * i;

    indices.push(k, k + 2, k + 1, k + 1, k + 2, k + 3);
  }

  return { positions, normals, indices };
}

// A disc of radius 1 in the plane z = 0, facing +z (scaled by -1 in z, it faces the other way).
function cap(segments) {
  const positions = [0, 0, 0];
  const normals = [0, 0, 1];
  const indices = [];

  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * 2 * Math.PI;

    positions.push(Math.cos(a) * 0.82, Math.sin(a) * 0.82, 0);
    normals.push(0, 0, 1);
  }

  for (let i = 0; i < segments; i++) {
    indices.push(0, i + 1, i + 2);
  }

  return { positions, normals, indices };
}

function luminance(r, g, b) {
  return 0.2126 * srgbToLinear(r) + 0.7152 * srgbToLinear(g) + 0.0722 * srgbToLinear(b);
}

function scaled(out, srgb, power) {
  out[0] = srgbToLinear(srgb[0]) * power;
  out[1] = srgbToLinear(srgb[1]) * power;
  out[2] = srgbToLinear(srgb[2]) * power;

  return out;
}

// Near-black or white text, whichever reads on a colour (textOn of viz/lib.js), as scene light into `out`.
function textOn(hex, exposure, out) {
  const srgb = srgbRgb(hex, [0, 0, 0]);

  sceneColor(luminance(srgb[0], srgb[1], srgb[2]) > 0.25 ? '#0f172a' : '#ffffff', exposure).forEach((v, i) => { out[i] = v; });
  return out;
}

export default function createSpecGamingScene(engine, init) {
  const { gl } = engine;
  const route = intendedRoute();
  const onRoute = new Int8Array(CELLS).fill(-1);
  const tiles = new Float32Array(CELLS * 8);
  const highlight = new Float32Array(CELLS);
  const lane = new Float32Array(CELLS);
  const goalLane = new Float32Array(CELLS);
  // For each state (cell, timer): the values of the four moves and the plan's move, from the latest plan.
  const moves = new Float64Array(STATES * 4);
  const plan = new Int8Array(STATES);
  const trail = new Float32Array((TRAIL_SAMPLES * 41 + 2) * 2 * 4);
  const place = new Float32Array(4);
  const ahead = new Float32Array(4);
  const point = new Float32Array(4);
  const lo = new Float32Array(3);
  const hi = new Float32Array(3);
  const kartAt = { x: 0, z: 0, yaw: Math.PI / 2, spin: 0 };
  // The bursts and the rising points of rewards just taken (two at a time is enough: a reward every four steps).
  const bursts = [{ t: 1, cell: BONUS }, { t: 1, cell: BONUS }];
  const c = {
    track: new Float32Array(3), wall: new Float32Array(3), finish: new Float32Array(3), paper: new Float32Array(3),
    lane: new Float32Array(3), highlight: new Float32Array(3), plinth: new Float32Array(3), pad: new Float32Array(3),
    paint: new Float32Array(3), glass: new Float32Array(3), tyre: new Float32Array(3), hub: new Float32Array(3),
    head: new Float32Array(3), tail: new Float32Array(3), post: new Float32Array(3), checkerInk: new Float32Array(3),
    checkerPaper: new Float32Array(3), bead: new Float32Array(3), trail: new Float32Array(4), ringLit: new Float32Array(4),
    ringDim: new Float32Array(4), bonusBurst: new Float32Array(3), finishBurst: new Float32Array(3),
    padLight: new Float32Array(3), finishLight: new Float32Array(3), headLight: new Float32Array(3),
    value: new Float32Array(3), name: new Float32Array(3), onFinish: new Float32Array(3), onPad: new Float32Array(3),
    pop: new Float32Array(3), surface: new Float32Array(3), line: new Float32Array(3), cardInk: new Float32Array(3),
    muted: new Float32Array(3), accent: new Float32Array(3),
  };
  const labelDraw = { world: true, right: new Float32Array(3), up: new Float32Array(3), halo: new Float32Array(4), haloWidth: 0 };
  const popDraw = { world: false, screenWidth: 1, screenHeight: 1, halo: new Float32Array(4), haloWidth: 0.2 };
  const cardDraw = { world: false, pixels: true, screenWidth: 1, screenHeight: 1, halo: new Float32Array(4), haloWidth: 0 };
  const plinth = createProps(engine, roundedBox(EDGE_X, PLINTH / 2, EDGE_Z, 0.15, 4), 1);
  // The gantry's posts and bar and the squares of its banner: one rounded box, scaled.
  const parts = createProps(engine, roundedBox(1, 1, 1, 0.3, 2), 32);
  const pad = createProps(engine, puck(40), 1);
  const beads = createProps(engine, sphere(1, 14, 8), PLAN_STEPS * 2 + 2);
  const labels = engine.text.batch(260);
  const pops = engine.text.batch(16);
  const card = engine.text.batch(160);
  let finish = init.finish;
  let bonus = init.bonus;
  // The points as the track shows them ("+10", "+2.5"), made when they change.
  let finishLabel = plus(finish);
  let bonusLabel = plus(bonus);
  let epoch = init.epoch;
  let result = null;
  let end = 0;
  let shown = 0;
  let sentStep = -1;
  let running = false;
  let changed = true;
  let tilesDirty = true;
  let tilesMoving = false;
  let trailCount = 0;
  let quadrant = -1;
  let hovered = -1;
  let focused = -1;
  let tapped = -1;
  let cardCell = -1;
  let cardKey = '';
  let cardTitle = '';
  let gpu = null;

  route.forEach((cell, i) => { onRoute[cell] = i; });

  engine.floor.height = -PLINTH;
  engine.floor.footprint = [0, 0, EDGE_X, EDGE_Z];
  engine.floor.contact = 0.45;
  engine.floor.reach = 0.32;
  engine.floor.pool = 4.2;
  engine.floor.shadowReach = 1.4;
  engine.bounds.center = [0, 0.3, 0];
  engine.bounds.radius = Math.hypot(EDGE_X, EDGE_Z) + 0.5;
  engine.lightCount = 3;

  // A new plan for the points; the kart at the start of its episode or at its end.
  function replan(atEnd) {
    result = solve(finish, bonus);
    end = result.path.length - 1;

    for (let cell = 0; cell < CELLS; cell++) {
      for (let timer = 0; timer <= DARK; timer++) {
        const k = state(cell, timer);

        if (isWall(cell) || cell === FINISH) {
          plan[k] = -1;
          continue;
        }

        moveValues(result.game, result.values, cell, timer).forEach((value, a) => { moves[4 * k + a] = value; });
        plan[k] = choose(result.game, result.values, cell, timer);
      }
    }

    running = false;
    shown = atEnd ? end : 0;
    bursts.forEach(burst => { burst.t = 1; });
    sentStep = -1;
    changed = true;
  }

  const stepOf = () => Math.min(end, Math.floor(shown + 1e-9));
  const timerAt = step => result.path[step].timer;
  const cellOf = i => result.path[Math.max(0, Math.min(end, i))].cell;

  // The tangent of the kart's curve at step i: as Catmull-Rom's, and zero where the kart stands still (the start,
  // the end, a move into a wall), so that it slows into a stop and starts again softly.
  function tangent(i, axis) {
    const here = cellOf(i);
    const before = cellOf(i - 1);
    const after = cellOf(i + 1);

    if (here === before || here === after) {
      return 0;
    }

    return axis ? (cellZ(after) - cellZ(before)) / 2 : (cellX(after) - cellX(before)) / 2;
  }

  // Where the kart is u steps into the episode, on a Hermite curve through the centres of the cells, and its
  // direction of travel: x, z, dx, dz into out.
  function along(u, out) {
    const k = Math.max(0, Math.min(end - 1, Math.floor(u)));
    const t = Math.max(0, Math.min(1, u - k));
    const a = cellOf(k);
    const b = cellOf(k + 1);
    const t2 = t * t;
    const t3 = t2 * t;
    const h00 = 2 * t3 - 3 * t2 + 1;
    const h10 = t3 - 2 * t2 + t;
    const h01 = -2 * t3 + 3 * t2;
    const h11 = t3 - t2;
    const d00 = 6 * t2 - 6 * t;
    const d10 = 3 * t2 - 4 * t + 1;
    const d01 = -6 * t2 + 6 * t;
    const d11 = 3 * t2 - 2 * t;
    const mx0 = tangent(k, 0);
    const mz0 = tangent(k, 1);
    const mx1 = tangent(k + 1, 0);
    const mz1 = tangent(k + 1, 1);

    out[0] = h00 * cellX(a) + h10 * mx0 + h01 * cellX(b) + h11 * mx1;
    out[1] = h00 * cellZ(a) + h10 * mz0 + h01 * cellZ(b) + h11 * mz1;
    out[2] = d00 * cellX(a) + d10 * mx0 + d01 * cellX(b) + d11 * mx1;
    out[3] = d00 * cellZ(a) + d10 * mz0 + d01 * cellZ(b) + d11 * mz1;

    return out;
  }

  // The kart: on its curve, turned to where it goes (kept while it stands), its wheels turned by the distance.
  function moveKart() {
    along(shown, place);

    const distance = Math.hypot(place[0] - kartAt.x, place[1] - kartAt.z);

    if (Math.hypot(place[2], place[3]) > 1e-3) {
      kartAt.yaw = Math.atan2(place[2], place[3]);
    }

    kartAt.spin = (kartAt.spin + distance / WHEEL) % (2 * Math.PI);
    kartAt.x = place[0];
    kartAt.z = place[1];
  }

  // The path driven so far, as a ribbon on the track behind the kart, older parts fainter.
  function writeTrail() {
    const samples = Math.floor(shown * TRAIL_SAMPLES);
    let k = 0;
    let count = 0;

    for (let i = 0; i <= samples + 1; i++) {
      const u = i <= samples ? i / TRAIL_SAMPLES : shown;

      along(u, ahead);

      const length = Math.hypot(ahead[2], ahead[3]);

      if (length < 1e-4 && i > 0) {
        continue;
      }

      const dx = length < 1e-4 ? 1 : ahead[2] / length;
      const dz = length < 1e-4 ? 0 : ahead[3] / length;
      const alpha = 0.35 + 0.65 * (u / Math.max(shown, 1e-3));

      for (let side = -1; side <= 1; side += 2) {
        trail[k] = ahead[0] - dz * TRAIL_WIDTH * side;
        trail[k + 1] = TRACK_TOP + 0.006;
        trail[k + 2] = ahead[1] + dx * TRAIL_WIDTH * side;
        trail[k + 3] = alpha;
        k += 4;
      }

      count += 1;
    }

    trailCount = shown > 0 ? count : 0;
  }

  // The route that the plan will drive from here: a bead every half cell, until a cell comes round again (a loop
  // is shown once) or the episode ends.
  function writeBeads() {
    const step = stepOf();
    const glow = engine.dark ? 2.2 : 0.25;
    let count = 0;
    let last = step;

    for (let i = step + 1; i <= end && i <= step + PLAN_STEPS; i++) {
      last = i;

      let repeat = false;

      for (let j = step; j < i; j++) {
        repeat = repeat || cellOf(j) === cellOf(i);
      }

      if (repeat) {
        break;
      }
    }

    let px = kartAt.x;
    let pz = kartAt.z;

    for (let u = Math.floor(shown * 2 + 1) / 2; u <= last + 1e-6; u += 0.5) {
      along(u, ahead);

      // None under the kart, and one for each place (a kart that stands still has no route ahead).
      if (Math.hypot(ahead[0] - kartAt.x, ahead[1] - kartAt.z) > 0.3 && Math.hypot(ahead[0] - px, ahead[1] - pz) > 0.2) {
        beads.set(count, ahead[0], TRACK_TOP + 0.05, ahead[1], 0, 0.045, 0.045, 0.045, glow, c.bead[0], c.bead[1], c.bead[2], 0.3);
        count += 1;
        px = ahead[0];
        pz = ahead[1];
      }
    }

    beads.count = count;
  }

  // The dashed line of the race that we meant: once the kart has left it, the part ahead of where it left fades.
  function laneTargets() {
    const step = stepOf();
    let leftAt = route.length;

    for (let i = 1; i <= step; i++) {
      if (onRoute[cellOf(i)] < 0) {
        leftAt = onRoute[cellOf(i - 1)];
        break;
      }
    }

    for (let s = 0; s < CELLS; s++) {
      const i = onRoute[s];

      goalLane[s] = i < 0 || s === FINISH ? 0 : i <= leftAt ? 1 : 0.1;
    }
  }

  function writeTiles(dt) {
    const still = engine.still;
    let moving = false;

    for (let s = 0; s < CELLS; s++) {
      const o = 8 * s;
      const kind = KINDS[s];
      const lit = s === hovered || s === focused || s === tapped ? 1 : 0;

      highlight[s] = still ? lit : damp(highlight[s], lit, 14, dt);
      lane[s] = still ? goalLane[s] : damp(lane[s], goalLane[s], 6, dt);
      moving = moving || Math.abs(highlight[s] - lit) > 1e-3 || Math.abs(lane[s] - goalLane[s]) > 1e-3;

      tiles[o] = cellX(s);
      tiles[o + 1] = cellZ(s);
      tiles[o + 2] = kind === 1 ? WALL_TOP : TRACK_TOP;
      tiles[o + 3] = kind;
      tiles[o + 4] = highlight[s];
      // The start carries the line on its right half only: the race begins at its centre.
      tiles[o + 5] = s === START ? 0 : lane[s];
      tiles[o + 6] = lane[s];
    }

    tilesDirty = true;

    return moving;
  }

  // The gantry over the finish line: two posts, a bar, and a banner of squares on the bar's side towards the start.
  function writeGantry() {
    const x = cellX(FINISH) - 0.5;
    const z = cellZ(FINISH);
    const [pr, pg, pb] = c.post;
    let k = 0;

    [-1, 1].forEach(side => {
      parts.set(k++, x, (TRACK_TOP + GANTRY) / 2, z + side * 0.52, 0, POST, (GANTRY - TRACK_TOP) / 2, POST, 0, pr, pg, pb, 0.4);
    });
    parts.set(k++, x, GANTRY, z, 0, POST * 1.4, POST * 1.4, 0.56, 0, pr, pg, pb, 0.4);

    for (let row = 0; row < 2; row++) {
      for (let i = 0; i < 12; i++) {
        const ink = (i + row) % 2 === 0;
        const color = ink ? c.checkerInk : c.checkerPaper;

        parts.set(k++, x - POST * 1.4 - 0.006, GANTRY - 0.11 - row * 0.085, z - 0.4675 + i * 0.085, 0, 0.006, 0.0425, 0.0425, 0,
          color[0], color[1], color[2], 0.5);
      }
    }

    parts.count = k;
  }

  // The bonus pad: lit, it glows; taken, it is dark and charges up again over the three steps of its countdown.
  function charge() {
    const step = stepOf();
    const timer = timerAt(step);

    if (!timer) {
      return 1;
    }

    return Math.min(1, (DARK - timer + (step < end ? shown - step : 0)) / DARK);
  }

  function writePad() {
    const level = charge();
    const lit = level >= 1;
    const glow = engine.dark ? (lit ? 2.4 : level * 0.25) : (lit ? 0.35 : 0);
    const dim = lit ? 1 : 0.32 + 0.2 * level;

    pad.set(0, cellX(BONUS), TRACK_TOP, cellZ(BONUS), 0, PAD, PAD_RISE, PAD, glow, c.pad[0] * dim, c.pad[1] * dim, c.pad[2] * dim, 0.35);
    pad.count = 1;
  }

  // The values of the plan on the track (for the bonus's countdown now), and the names and points of the start, the
  // finish and the bonus, as in the 2D figure.
  function writeLabels() {
    const up = labelDraw.up;
    const timer = timerAt(stepOf());

    labels.clear();

    for (let s = 0; s < CELLS; s++) {
      const kind = KINDS[s];
      const x = cellX(s);
      const z = cellZ(s);
      const y = TRACK_TOP + 0.004;

      if (kind === 1) {
        continue;
      }

      if (kind === 3) {
        // Right of the checkered line, as in the 2D figure.
        labels.text(finishLabel, x + 0.09 + up[0] * 0.1, y, z + up[2] * 0.1, 0.27, c.onFinish, 0.5, -0.36, 1);
        labels.text('finish', x + 0.09 - up[0] * 0.25, y, z - up[2] * 0.25, 0.15, c.onFinish, 0.5, -0.36, 1);
      } else if (kind === 4) {
        labels.text(bonusLabel, x, TRACK_TOP + PAD_RISE + 0.004, z, 0.2, timer ? c.value : c.onPad, 0.5, -0.36, 1);
        labels.text(COUNTDOWN[timer], x - up[0] * 0.385, y, z - up[2] * 0.385, 0.13, c.name, 0.5, -0.36, 1);
      } else {
        labels.number(result.values[state(s, timer)], 2, x + up[0] * 0.27, y, z + up[2] * 0.27, 0.18, c.value, 0.5, -0.36, 0.85);

        if (kind === 2) {
          labels.text('start', x - up[0] * 0.3, y, z - up[2] * 0.3, 0.16, c.name, 0.5, -0.36, 1);
        }
      }
    }
  }

  // Where a reward was just taken: the points rising over it (flat on the screen, in the page's ink).
  function writePops() {
    pops.clear();

    for (let i = 0; i < bursts.length; i++) {
      const burst = bursts[i];

      if (burst.t < 1) {
        const y = (burst.cell === FINISH ? GANTRY + 0.1 : TRACK_TOP + 0.6) + burst.t * 0.45;

        pops.text(burst.cell === FINISH ? finishLabel : bonusLabel, cellX(burst.cell) - (burst.cell === FINISH ? 0.5 : 0), y,
          cellZ(burst.cell), 15 * engine.ratio, c.pop, 0.5, -0.36, 1 - burst.t * burst.t);
      }
    }
  }

  // A reward taken at step k: a burst of light and the points rising (not under reduced motion).
  function rewarded(k) {
    const step = result.path[k];

    if (!step.reward || engine.still) {
      return;
    }

    const burst = bursts[0].t >= 1 ? bursts[0] : bursts[1];

    burst.t = 0;
    burst.cell = step.cell;
  }

  // The name of a cell in its card, for the points and the countdown.
  function titleOf(s, timer) {
    const kind = KINDS[s];

    if (kind === 1) {
      return 'Wall';
    }

    if (kind === 3) {
      return `Finish: +${finish}, the race is over`;
    }

    if (kind === 4) {
      return `Bonus: +${bonus} when lit (${timer ? `lit in ${timer}` : 'lit now'})`;
    }

    return `${kind === 2 ? 'Start' : `Row ${Math.floor(s / COLS) + 1}, column ${(s % COLS) + 1}`}: V = ${result.values[state(s, timer)].toFixed(2)}`;
  }

  // The card of a cell: its name and value, and the values of its four moves r + γ V(s′) in a cross, the plan's
  // move in the accent colour; for the bonus's countdown now.
  function writeCard(width, height) {
    const cell = focused >= 0 ? focused : hovered >= 0 ? hovered : tapped;
    const timer = timerAt(stepOf());

    card.clear();

    if (cell < 0) {
      return;
    }

    const key = `${cell} ${timer} ${finish} ${bonus}`;

    if (key !== cardKey) {
      cardKey = key;
      cardCell = cell;
      cardTitle = titleOf(cell, timer);
    }

    const kind = KINDS[cardCell];
    const anchor = project(point, engine.camera.viewProj, cellX(cell), kind === 1 ? WALL_TOP : TRACK_TOP + 0.2, cellZ(cell));

    if (anchor[3] <= 0) {
      return;
    }

    const ratio = engine.ratio;
    const small = 11 * ratio;
    const big = 13 * ratio;
    const pad0 = 9 * ratio;
    const cross = kind !== 1 && kind !== 3;
    const w = Math.max(card.width(cardTitle) * small, cross ? 168 * ratio : 0) + 2 * pad0;
    const h = (cross ? 80 : 16) * ratio + 2 * pad0;
    const x = Math.max(6 * ratio, Math.min(width - w - 6 * ratio, (anchor[0] * 0.5 + 0.5) * width - w / 2));
    const y = Math.max(6 * ratio, Math.min(height - h - 6 * ratio, (anchor[1] * 0.5 + 0.5) * height + 16 * ratio));

    card.panel(x, y, 0, 0, 0, w, h, 8 * ratio, c.surface, 0.95, true);
    card.text(cardTitle, x + pad0, y + h - pad0 - small * 0.8, 0, small, c.muted, 0, -0.1, 1);

    if (!cross) {
      return;
    }

    const k = state(cell, timer);
    const cx = x + w / 2;
    const cy = y + pad0 + 31 * ratio;

    for (let a = 0; a < 4; a++) {
      const ax = cx + [0, 24, 0, -48][a] * ratio;
      const ay = cy + [21, 0, -21, 0][a] * ratio;

      card.text(['↑', '→', '↓', '←'][a], ax - 8 * ratio, ay, 0, big, c.muted, 1, -0.36, 1);
      card.number(moves[4 * k + a], 2, ax - 5 * ratio, ay, 0, big, plan[k] === a ? c.accent : c.cardInk, 0, -0.36, 1);
    }
  }

  function theme() {
    const colors = engine.colors;
    const dark = engine.dark;
    const exposure = engine.studio.exposure;
    const srgb = new Float32Array(3);

    linearRgb(colors.primarySoft, c.track);
    linearRgb(colors.wall, c.wall);
    linearRgb(colors.aqua, c.finish);
    linearRgb(colors.surface, c.paper);
    linearRgb(dark ? '#cbd5e1' : colors.faint, c.lane);
    linearRgb(dark ? colors.surface : colors.grid, c.plinth);
    linearRgb(colors.yellow, c.pad);
    // The kart in the agent's blue (as the 2D figure's), with dark glass, black tyres and bright lights at night.
    linearRgb(colors.blue, c.paint);
    linearRgb(dark ? '#0b1220' : '#1e293b', c.glass);
    linearRgb('#1a1d24', c.tyre);
    linearRgb('#cbd5e1', c.hub);
    scaled(c.head, srgbRgb('#fff6dd', srgb), dark ? 4 : 0.6);
    scaled(c.tail, srgbRgb(colors.red, srgb), dark ? 2.5 : 0.5);
    linearRgb(dark ? '#e2e8f0' : '#475569', c.post);
    linearRgb('#0f172a', c.checkerInk);
    linearRgb('#f8fafc', c.checkerPaper);
    // The plan's route in orange, the colour of the paths that the figures find.
    linearRgb(colors.orange, c.bead);
    linearRgb(colors.blue, c.trail);
    c.trail[3] = dark ? 0.55 : 0.4;
    scaled(c.ringLit, srgbRgb(colors.yellow, srgb), dark ? 3.2 : 0.9);
    c.ringLit[3] = 1;
    linearRgb(dark ? '#33415c' : '#cbd5e1', c.ringDim);
    c.ringDim[3] = 0.9;
    scaled(c.bonusBurst, srgbRgb(colors.yellow, srgb), dark ? 6 : 1.2);
    scaled(c.finishBurst, srgbRgb(colors.aqua, srgb), dark ? 6 : 1.2);
    scaled(c.padLight, srgbRgb(colors.yellow, srgb), dark ? 2.4 : 0.3);
    scaled(c.finishLight, srgbRgb(colors.aqua, srgb), dark ? 1.6 : 0.2);
    scaled(c.headLight, srgbRgb('#fff6dd', srgb), dark ? 1.3 : 0);
    // The rim under the pointer: yellow light on the dark track (as Q-learning), the figure's violet on the light one.
    scaled(c.highlight, srgbRgb(dark ? colors.yellow : colors.violet, srgb), dark ? 3 : 1.4);
    // Text in the scene: the colours that the screen should show, through the tone curve backwards.
    sceneColor(colors.text, exposure).forEach((v, i) => { c.value[i] = v; });
    sceneColor(colors.muted, exposure).forEach((v, i) => { c.name[i] = v; });
    textOn(colors.aqua, exposure, c.onFinish);
    textOn(colors.yellow, exposure, c.onPad);
    // The points rising over a reward, drawn over the frame in the page's ink.
    srgbRgb(colors.ink, c.pop);
    srgbRgb(colors.surface2, popDraw.halo);
    popDraw.halo[3] = 0.9;
    plinth.set(0, 0, -PLINTH / 2, 0, 0, 1, 1, 1, 0, c.plinth[0], c.plinth[1], c.plinth[2], 0.62);
    plinth.count = 1;
    // The card is drawn after tone mapping, in the page's own colours.
    srgbRgb(colors.surface, c.surface);
    srgbRgb(colors.axis, c.line);
    srgbRgb(colors.ink, c.cardInk);
    srgbRgb(colors.muted, c.muted);
    srgbRgb(colors.blue, c.accent);
    cardDraw.halo.set(c.line);
    cardDraw.halo[3] = 1;
    writeGantry();
    changed = true;
  }

  // The cell whose tile the ray meets first (a slab test against each tile's box), or -1.
  function pick(origin, direction) {
    let best = -1;
    let nearest = Infinity;

    for (let s = 0; s < CELLS; s++) {
      lo[0] = cellX(s) - HALF; lo[1] = 0; lo[2] = cellZ(s) - HALF;
      hi[0] = cellX(s) + HALF; hi[1] = KINDS[s] === 1 ? WALL_TOP : TRACK_TOP; hi[2] = cellZ(s) + HALF;

      let near = 0;
      let far = Infinity;

      for (let i = 0; i < 3; i++) {
        const a = (lo[i] - origin[i]) / direction[i];
        const b = (hi[i] - origin[i]) / direction[i];

        near = Math.max(near, Math.min(a, b));
        far = Math.min(far, Math.max(a, b));
      }

      if (near <= far && near < nearest) {
        nearest = near;
        best = s;
      }
    }

    return best;
  }

  // The step reached, for the figure's read-outs, whenever it changes.
  function report() {
    const step = stepOf();

    if (step !== sentStep) {
      sentStep = step;
      engine.send({ type: 'progress', step, epoch });
    }
  }

  replan(init.at === 'end');
  moveKart();
  theme();

  return {
    gpu() {
      const tileBuffer = createBuffer(gl, gl.ARRAY_BUFFER, tiles.byteLength, gl.DYNAMIC_DRAW);
      const trailBuffer = createBuffer(gl, gl.ARRAY_BUFFER, trail.byteLength, gl.DYNAMIC_DRAW);

      gpu = {
        tileBuffer,
        tiles: createMesh(gl, roundedBox(HALF, 0, HALF, BEVEL, 4, true), {
          buffer: tileBuffer,
          stride: 32,
          attributes: [{ location: 3, size: 4, offset: 0 }, { location: 4, size: 4, offset: 16 }],
        }),
        tile: engine.program({ vertex: TILE_VERTEX, fragment: TILE_FRAGMENT, shadow: true }),
        kart: createMesh(gl, kart()),
        kartProgram: engine.program({ vertex: KART_VERTEX, fragment: KART_FRAGMENT, shadow: true }),
        trailBuffer,
        trail: createVertexArray(gl, [{ buffer: trailBuffer, location: 0, size: 4 }]),
        trailProgram: engine.program({ vertex: TRAIL_VERTEX, fragment: TRAIL_FRAGMENT }),
        ring: createMesh(gl, {
          positions: new Float32Array([-1, 0, -1, 1, 0, -1, -1, 0, 1, 1, 0, 1]),
          normals: new Float32Array([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0]),
          indices: new Uint16Array([0, 2, 1, 1, 2, 3]),
        }),
        ringProgram: engine.program({ vertex: RING_VERTEX, fragment: RING_FRAGMENT }),
      };
      [plinth, parts, pad, beads].forEach(props => props.gpu());
      tilesDirty = true;
      changed = true;
      quadrant = -1;
    },
    theme,
    motion() {
      changed = true;
    },
    message(message) {
      switch (message.type) {
        case 'points':
          finish = message.finish;
          bonus = message.bonus;
          finishLabel = plus(finish);
          bonusLabel = plus(bonus);
          epoch = message.epoch;
          replan(message.at === 'end');
          break;
        case 'run':
          running = message.running;

          // Run after the end of the episode starts it again; under reduced motion it goes to the end at once.
          if (running && shown >= end) {
            shown = 0;
          }

          if (running && engine.still) {
            shown = end;
            running = false;
            engine.send({ type: 'running', running: false });
          }

          break;
        case 'step': {
          const next = Math.min(end, stepOf() + 1);

          running = false;

          if (next > stepOf()) {
            rewarded(next);
          }

          shown = next;
          break;
        }
        case 'reset':
          running = false;
          epoch = message.epoch;
          shown = 0;
          bursts.forEach(burst => { burst.t = 1; });
          break;
        case 'focus':
          focused = message.cell;
          break;
        default:
      }

      changed = true;
    },
    hover(origin, direction) {
      const cell = origin ? pick(origin, direction) : -1;

      if (cell !== hovered) {
        hovered = cell;
        changed = true;
      }
    },
    tap(origin, direction) {
      const cell = pick(origin, direction);

      tapped = cell === tapped ? -1 : cell;
      changed = true;
    },
    update(dt) {
      let moving = false;

      if (running) {
        const before = stepOf();

        shown = Math.min(end, shown + dt * STEPS_PER_SECOND);

        for (let k = before + 1; k <= stepOf(); k++) {
          rewarded(k);
        }

        if (shown >= end) {
          running = false;
          engine.send({ type: 'running', running: false });
        }

        changed = true;
      }

      for (let i = 0; i < bursts.length; i++) {
        if (bursts[i].t < 1) {
          bursts[i].t = Math.min(1, bursts[i].t + dt / BURST);
          moving = true;
        }
      }

      // The text on the tops turns by quarter turns to face the camera.
      const turn = ((Math.round(engine.camera.azimuth / (Math.PI / 2)) % 4) + 4) % 4;

      if (turn !== quadrant) {
        const a = turn * (Math.PI / 2);

        quadrant = turn;
        labelDraw.right[0] = Math.cos(a); labelDraw.right[2] = -Math.sin(a);
        labelDraw.up[0] = -Math.sin(a); labelDraw.up[2] = -Math.cos(a);
        changed = true;
      }

      if (changed) {
        laneTargets();
        moveKart();
        writePad();
        writeBeads();
        writeTrail();
        writeLabels();
        engine.shadowsMoved();
      }

      if (changed || tilesMoving) {
        tilesMoving = writeTiles(dt);
      }

      if (moving || changed) {
        writePops();
      }

      moving = moving || tilesMoving;

      const level = charge();
      const hx = Math.sin(kartAt.yaw);
      const hz = Math.cos(kartAt.yaw);

      engine.light(0, cellX(BONUS), TRACK_TOP + 0.45, cellZ(BONUS), 2.4, c.padLight[0] * level * level, c.padLight[1] * level * level,
        c.padLight[2] * level * level);
      engine.light(1, cellX(FINISH), TRACK_TOP + 0.5, cellZ(FINISH), 2.2, c.finishLight[0], c.finishLight[1], c.finishLight[2]);
      engine.light(2, kartAt.x + hx * 0.55, TRACK_TOP + 0.22, kartAt.z + hz * 0.55, 1.4, c.headLight[0], c.headLight[1], c.headLight[2]);
      report();
      changed = false;

      return running || moving;
    },
    draw(pass) {
      if (!gpu) {
        return;
      }

      const shadow = pass === 'shadow';
      const tile = shadow ? gpu.tile.shadow : gpu.tile.color;
      const kartEntry = shadow ? gpu.kartProgram.shadow : gpu.kartProgram.color;

      if (tilesDirty) {
        gl.bindBuffer(gl.ARRAY_BUFFER, gpu.tileBuffer);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, tiles);
        tilesDirty = false;
      }

      gl.useProgram(tile.program);

      if (!shadow) {
        const u = tile.uniforms;

        gl.uniform3fv(u.uTrack, c.track);
        gl.uniform3fv(u.uWall, c.wall);
        gl.uniform3fv(u.uFinish, c.finish);
        gl.uniform3fv(u.uPaper, c.paper);
        gl.uniform3fv(u.uLane, c.lane);
        gl.uniform3fv(u.uHighlight, c.highlight);
        gl.uniform1f(u.uFinishGlow, engine.dark ? 0.5 : 0.04);
      }

      drawMesh(gl, gpu.tiles, CELLS);
      gl.useProgram(kartEntry.program);
      gl.uniform4f(kartEntry.uniforms.uKart, kartAt.x, TRACK_TOP, kartAt.z, kartAt.yaw);
      gl.uniform1f(kartEntry.uniforms.uSpin, kartAt.spin);

      if (!shadow) {
        const u = kartEntry.uniforms;

        gl.uniform3fv(u.uPaint, c.paint);
        gl.uniform3fv(u.uGlass, c.glass);
        gl.uniform3fv(u.uTyre, c.tyre);
        gl.uniform3fv(u.uHub, c.hub);
        gl.uniform3fv(u.uHead, c.head);
        gl.uniform3fv(u.uTail, c.tail);
      }

      drawMesh(gl, gpu.kart);
      plinth.draw(pass);
      parts.draw(pass);
      pad.draw(pass);
      beads.draw(pass);

      if (shadow) {
        return;
      }

      labels.draw(labelDraw);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.depthMask(false);

      if (trailCount > 1) {
        const entry = gpu.trailProgram.color;

        gl.bindBuffer(gl.ARRAY_BUFFER, gpu.trailBuffer);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, trail, 0, trailCount * 8);
        gl.useProgram(entry.program);
        gl.uniform4fv(entry.uniforms.uColor, c.trail);
        gl.bindVertexArray(gpu.trail);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, trailCount * 2);
      }

      const ring = gpu.ringProgram.color;
      const u = ring.uniforms;

      gl.useProgram(ring.program);
      // The countdown round the pad.
      gl.uniform4f(u.uCenter, cellX(BONUS), TRACK_TOP + 0.004, cellZ(BONUS), 1);
      gl.uniform2f(u.uRadii, RING_IN, RING_OUT);
      gl.uniform2f(u.uSegments, DARK, charge() * DARK);
      gl.uniform4fv(u.uColor, c.ringLit);
      gl.uniform4fv(u.uDim, c.ringDim);
      drawMesh(gl, gpu.ring);

      // A burst spreads just beyond the pad (or the finish), over whatever stands round it, so that no wall cuts it.
      gl.disable(gl.DEPTH_TEST);

      for (let i = 0; i < bursts.length; i++) {
        const burst = bursts[i];

        if (burst.t < 1) {
          const color = burst.cell === FINISH ? c.finishBurst : c.bonusBurst;

          gl.uniform4f(u.uCenter, cellX(burst.cell), TRACK_TOP + 0.01, cellZ(burst.cell), 0.32 + burst.t * 0.3);
          gl.uniform2f(u.uRadii, 0.82, 1);
          gl.uniform2f(u.uSegments, 0, 0);
          gl.uniform4f(u.uColor, color[0], color[1], color[2], 1 - burst.t);
          drawMesh(gl, gpu.ring);
        }
      }

      gl.enable(gl.DEPTH_TEST);

      gl.depthMask(true);
      gl.disable(gl.BLEND);
    },
    overlay(width, height) {
      popDraw.screenWidth = width;
      popDraw.screenHeight = height;
      pops.draw(popDraw);
      writeCard(width, height);
      cardDraw.screenWidth = width;
      cardDraw.screenHeight = height;
      card.draw(cardDraw);
    },
    resize() {
      changed = true;
    },
  };
}
