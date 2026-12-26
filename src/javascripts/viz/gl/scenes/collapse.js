// Model collapse in 3D (Week 7): the model of every generation as a ridge, the generations receding in depth from the
// newest in front back to the original distribution, so that the tails of the distribution visibly erode, generation
// after generation, until a few categories (and at last one) hold all the probability. Across are the 20 categories,
// from the most common on the left to the rarest on the right; the height of a ridge over a category is the probability
// that its generation's model gives it. The newest ridge is in the figure's blue (its top edge glowing in the dark
// theme), the older ones paler with age; the outline at the front is the original distribution, as in the 2D figure. A
// new generation rises in front as a copy of the last one and settles into its own shape while the older ridges move
// back; the depth holds every generation since the start, closer together as they accumulate. The ridge under the
// pointer (or a tap) shows its numbers in a card.
//
// The ridges are one instanced mesh: a fin with rounded top edges whose height the vertex shader reads, category by
// category, from a texture of the history (a row per generation, written once when it is made), with soft steps between
// the categories. The run itself is here, in the worker (collapse-core.js, the same code as the 2D figure), six
// generations a second.
//
// The scene starts with the page's settings (init: config, running) and, in the place of a scene that failed, with the
// run and the ridges of that one (state).
//
// Messages from the figure: config { size, share } (indices of the settings), step, reset, run { running }.
// To the figure: state { generation, alive, distance, xs, ys, cleared }, running { running }.
import { CATEGORIES, createRun } from '../../collapse-core';
import { roundedBox } from '../geometry';
import { createBuffer, createMesh, createTexture, drawMesh, upload } from '../gpu';
import { createLines } from '../lines';
import { damp, linearRgb, project, srgbRgb } from '../math';
import { createProps } from '../props';
import { jumpSpring, stepSpring } from '../spring';

// The rows of the history texture: row 0 is the original, the generations take the others in turn.
const ROWS = 512;
// The most ridges drawn at once (the generations, and those sinking after a reset), and the most generations kept.
const FINS = 512;
const LIVE = 400;
// The width of the categories, the depth that the generations fill, and the height of the most probable category.
const W = 2.8;
const SLOT = W / CATEGORIES;
const X0 = -W / 2;
const DEPTH = 2.3;
const FRONT = DEPTH / 2;
const BACK = FRONT - DEPTH;
const TALL = 1.05;
// Until this many generations the ridges keep their widest spacing (DEPTH / SPREAD); after that they draw closer.
const SPREAD = 12;
// The most a ridge is thick (less when they crowd), the radius of its top edges while the ridges stand apart (none once
// they touch: rounded edges side by side would make grooves too fine to draw), and how high it lies over a lost
// category (on the plate, but not in it).
const THICK = 0.075;
const BEVEL = 0.018;
const FLOOR_H = 0.004;
// The soft step between two categories, in slots on each side of their border.
const STEP = 0.16;
// Seconds for a new ridge to rise and settle into its shape, and for a ridge to sink after a reset.
const ARRIVE = 0.42;
const SINK = 0.3;
const SLIDE_RATE = 16;
const SCALE_RATE = 8;
const POST_EVERY = 0.05;
// The axes: the probability at the front left, the generations along the right.
const YX = X0 - 0.15;
const YZ = FRONT + 0.06;
const GX = X0 + W + 0.15;
// The spacings of the labelled generations, the first that leaves at most six of them.
const ROUND = [1, 2, 5, 10, 20, 25, 50, 100, 200, 500];

// A number for GLSL, which wants a point in every float literal.
const f = v => (Number.isInteger(v) ? v.toFixed(1) : String(v));

// The camera for a canvas of a given width: what must stay in view is the plate at its full depth, the tallest ridge,
// and the labels of the generations at the right, about 70 CSS pixels wide however small the canvas (so they take more
// of the scene on a phone; at the back, further away, a unit is fewer pixels).
export function camera(width) {
  const label = Math.min(1.3, (100 * 3.4) / (0.94 * Math.max(width, 1)));

  return {
    target: [0, 0.3, 0],
    points: [
      [YX - 0.1, -0.05, FRONT + 0.5], [GX + 0.1, -0.05, FRONT + 0.5], [YX - 0.1, -0.03, BACK - 0.1],
      [GX + 0.1 + label, -0.03, BACK - 0.3], [GX + 0.1 + label * 0.6, -0.03, FRONT],
      [YX, TALL + 0.18, FRONT], [GX, TALL, FRONT], [YX, TALL, BACK], [GX, TALL, BACK],
    ],
    margin: 0.94,
    azimuth: 0.32,
    elevation: 0.58,
    minElevation: 0.06,
    sway: 0.14,
    period: 30,
  };
}

const RIDGE_VERTEX = `
layout(location = 0) in vec3 aPosition;
layout(location = 2) in vec4 aSection;
layout(location = 3) in vec4 aFin;
layout(location = 4) in vec4 aFin2;
uniform sampler2D uHistory;
uniform float uScale;
uniform float uThick;
uniform float uBevel;
out vec3 vWorld;
out vec3 vNormal;
out float vAlive;
flat out vec4 vFin;
flat out vec4 vFin2;

// The probability that a row of the history gives the point x of the width, with soft steps between the categories,
// and its slope (per unit of x).
vec2 profile(float x, int row) {
  float u = (x - ${f(X0)}) / ${f(SLOT)};
  float k = clamp(floor(u), 0.0, ${f(CATEGORIES - 1)});
  float into = u - k;
  bool left = into < 0.5;
  float d = left ? into : 1.0 - into;
  float pa = texelFetch(uHistory, ivec2(int(k), row), 0).r;
  float pb = texelFetch(uHistory, ivec2(int(clamp(k + (left ? -1.0 : 1.0), 0.0, ${f(CATEGORIES - 1)})), row), 0).r;
  float t = clamp((${f(STEP)} - d) / ${f(2 * STEP)}, 0.0, 1.0);
  float w = t * t * (3.0 - 2.0 * t);
  float dw = 6.0 * t * (1.0 - t) / ${f(2 * STEP * SLOT)} * (left ? -1.0 : 1.0);

  return vec2(mix(pa, pb, w), (pb - pa) * dw);
}

void main() {
  vFin = aFin;
  vFin2 = aFin2;

  // A ridge that has not risen yet, or has sunk: nothing to draw.
  if (aFin.y < 0.01) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  float x = aPosition.x;
  vec2 p = mix(profile(x, int(aFin2.y)), profile(x, int(aFin2.x)), aFin.z);
  float tall = p.x * uScale;
  float h = max(tall, ${f(FLOOR_H)}) * aFin.y;
  float slope = tall > ${f(FLOOR_H)} ? p.y * uScale * aFin.y : 0.0;
  float side = aSection.x;

  vAlive = smoothstep(0.0, 0.02, tall);
  float angle = aSection.y;
  float r = min(uBevel, min(0.45 * h, 0.4 * uThick));
  vec3 local;
  vec3 n;

  if (aSection.z > 0.5) {
    local = vec3(x, 0.0, side * uThick * 0.5);
    n = vec3(0.0, 0.0, side);
  } else {
    local = vec3(x, h - r + r * sin(angle), side * (uThick * 0.5 - r + r * cos(angle)));
    n = normalize(vec3(-slope * sin(angle), sin(angle), side * cos(angle)));
  }

  if (aSection.w != 0.0) {
    n = vec3(aSection.w, 0.0, 0.0);
  }

  vec3 world = vec3(local.x, local.y, aFin.x + local.z);

  vWorld = world;
  vNormal = n;
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(world, 1.0);
#else
  gl_Position = uViewProj * vec4(world, 1.0);
#endif
}
`;

const RIDGE_FRAGMENT = `
in vec3 vWorld;
in vec3 vNormal;
in float vAlive;
flat in vec4 vFin;
flat in vec4 vFin2;
uniform vec3 uOld;
uniform vec3 uNew;
uniform vec3 uFront;
uniform vec3 uHover;
uniform vec3 uPlate;
uniform float uGlow;

void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);
  float age = vFin.w;
  float front = vFin2.w;
  float top = smoothstep(0.55, 0.95, n.y);
  // Over a lost category an older ridge takes the plate's colour, so that only what is left of each distribution
  // stands out; the newest keeps its own, to show its zeros against the outline of the original.
  float alive = max(vAlive, front);
  Material m;

  m.albedo = mix(uPlate, mix(mix(uNew, uOld, smoothstep(0.0, 1.0, age)), uFront, front), alive);
  m.roughness = mix(0.52, 0.34, front);
  m.metalness = 0.0;
  // In the dark theme the top edges glow: brightly on the newest ridge, faintly on the recent ones, so that the ridges
  // read as lines of light receding into the dark.
  m.emissive = m.albedo * uGlow * top * alive * mix(0.35 * (1.0 - age) * (1.0 - age), 1.0, front)
    + uHover * vFin2.z * (0.3 + 0.7 * top);
  // The ridges shade one another towards the plate.
  m.ao = mix(0.6, 1.0, smoothstep(0.0, 0.3, vWorld.y));

  writeColor(shade(m, vWorld, n, v, shadowAt(vWorld, n)), 1.0);
}
`;

// The template of a ridge, one copy of the instanced mesh: columns across the width (one at each end, and five in each
// soft step between two categories, where the height changes; the flat middle of a category needs none), each with the
// vertices of the cross-section up the front, over the rounded edge, across the top and down the back; and the two
// ends. `extra` gives each vertex its side (front 1, back -1, 0 at the middle of an end), its angle on the rounded edge
// (0 on a face, π/2 on the top), whether it is at the foot, and which end it closes (-1 left, 1 right, 0 none).
function ridge() {
  const xs = [X0];
  const section = [[1, 0, 1], [1, 0, 0], [1, Math.PI / 4, 0], [1, Math.PI / 2, 0], [-1, Math.PI / 2, 0], [-1, Math.PI / 4, 0],
    [-1, 0, 0], [-1, 0, 1]];
  const rows = section.length;
  const positions = [];
  const extra = [];
  const indices = [];

  for (let b = 1; b < CATEGORIES; b++) {
    [-1, -0.5, 0, 0.5, 1].forEach(s => xs.push(X0 + (b + s * STEP) * SLOT));
  }

  xs.push(X0 + W);
  xs.forEach(x => section.forEach(([side, angle, foot]) => {
    positions.push(x, 0, 0);
    extra.push(side, angle, foot, 0);
  }));

  // Wound counter-clockwise seen from outside: along x, then round the section from the front to the back.
  for (let i = 0; i < xs.length - 1; i++) {
    for (let j = 0; j < rows - 1; j++) {
      const a = i * rows + j;
      const b = a + rows;

      indices.push(a, b, b + 1, a, b + 1, a + 1);
    }
  }

  // The ends: a fan from the foot of the middle round the cross-section.
  [[X0, -1], [X0 + W, 1]].forEach(([x, end]) => {
    const centre = positions.length / 3;

    positions.push(x, 0, 0);
    extra.push(0, 0, 1, end);
    section.forEach(([side, angle, foot]) => {
      positions.push(x, 0, 0);
      extra.push(side, angle, foot, end);
    });

    for (let j = 0; j < rows - 1; j++) {
      const a = centre + 1 + j;

      if (end < 0) {
        indices.push(centre, a, a + 1);
      } else {
        indices.push(centre, a + 1, a);
      }
    }
  });

  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(positions.length),
    indices: new Uint16Array(indices),
    extra: new Float32Array(extra),
  };
}

function mixInto(out, a, b, t) {
  for (let i = 0; i < 3; i++) {
    out[i] = a[i] + (b[i] - a[i]) * t;
  }

  return out;
}

const smoothstep = (a, b, x) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));

  return t * t * (3 - 2 * t);
};

export default function createCollapseScene(engine, init) {
  const { gl } = engine;
  const rows = new Float32Array(ROWS * CATEGORIES);
  // The ridges, oldest first: the row of their model, their generation, how far they have risen into shape (0 to 1),
  // their place from the front in spacings (a spring), their highlights, and whether they are sinking after a reset
  // (then their place is frozen, in world units, with their age).
  const slot = new Int32Array(FINS);
  const generation = new Int32Array(FINS);
  const arrival = new Float32Array(FINS);
  const place = new Float32Array(FINS);
  const placeVelocity = new Float32Array(FINS);
  const front = new Float32Array(FINS);
  const lit = new Float32Array(FINS);
  const sinking = new Uint8Array(FINS);
  const rise = new Float32Array(FINS);
  const z = new Float32Array(FINS);
  const age = new Float32Array(FINS);
  const fields = [slot, generation, arrival, place, placeVelocity, front, lit, sinking, rise, z, age];
  const instances = new Float32Array(FINS * 8);
  const scale = new Float32Array(1);
  const scaleVelocity = new Float32Array(1);
  const point = new Float32Array(4);
  const hit = { fin: -1, category: 0 };
  const uploads = new Int32Array(32);
  const c = {
    old: new Float32Array(3), recent: new Float32Array(3), front: new Float32Array(3), hover: new Float32Array(3),
    plate: new Float32Array(3), outline: new Float32Array(3), muted: new Float32Array(3), mark: new Float32Array(3),
    label: new Float32Array(3), surface: new Float32Array(3), line: new Float32Array(3), cardInk: new Float32Array(3),
    cardMuted: new Float32Array(3), accent: new Float32Array(3), stage: new Float32Array(3),
  };
  const plate = createProps(engine, roundedBox(1, 1, 1, 0.02, 3), 1);
  const outline = createLines(engine, CATEGORIES * 3 + 1);
  const axes = createLines(engine, 64);
  const labels = engine.text.batch(160);
  const card = engine.text.batch(80);
  const labelDraw = { world: false, screenWidth: 1, screenHeight: 1, halo: new Float32Array(4), haloWidth: 0.16 };
  const cardDraw = { world: false, pixels: true, screenWidth: 1, screenHeight: 1, halo: new Float32Array(4), haloWidth: 0 };
  let count = 0;
  let cursor = 0;
  let pending = 0;
  let uploadAll = false;
  let instancesDirty = true;
  let maxP = 0;
  let spacing = DEPTH / SPREAD;
  let thick = THICK;
  let bevel = BEVEL;
  let plateHalf = 0;
  let round = 1;
  let hovered = -1;
  let hoveredCategory = 0;
  let tapped = -1;
  let tappedCategory = 0;
  let running = init.running;
  let changed = true;
  let dirty = true;
  let cleared = true;
  let sent = 0;
  let sincePost = POST_EVERY;
  let gpu = null;

  const run = createRun(model => add(model));

  run.sizeIndex = init.config.size;
  run.shareIndex = init.config.share;

  engine.floor.height = -0.05;
  engine.floor.footprint = [0, FRONT, W / 2 + 0.1, 0.16];
  engine.floor.contact = 0.4;
  engine.floor.reach = 0.3;
  engine.floor.pool = 3.2;
  engine.floor.shadowReach = 1.4;
  engine.bounds.center = [0, 0.4, 0];
  engine.bounds.radius = 2.25;

  // A model into its row of the history, and into the queue of rows for the GPU.
  function store(row, model) {
    for (let k = 0; k < CATEGORIES; k++) {
      rows[row * CATEGORIES + k] = model[k];
    }

    if (pending < uploads.length) {
      uploads[pending] = row;
      pending += 1;
    } else {
      uploadAll = true;
    }
  }

  function removeAt(i) {
    for (let j = i; j < count - 1; j++) {
      for (let k = 0; k < fields.length; k++) {
        fields[k][j] = fields[k][j + 1];
      }
    }

    count -= 1;
    hovered = hovered === i ? -1 : hovered > i ? hovered - 1 : hovered;
    tapped = tapped === i ? -1 : tapped > i ? tapped - 1 : tapped;
  }

  function firstLive() {
    for (let i = 0; i < count; i++) {
      if (!sinking[i]) {
        return i;
      }
    }

    return 0;
  }

  function newestLive() {
    for (let i = count - 1; i >= 0; i--) {
      if (!sinking[i]) {
        return i;
      }
    }

    return 0;
  }

  // A new generation (the run's): its ridge rises in front, as a copy of the last one that settles into its own shape.
  function add(model, number = run.generation) {
    let live = 0;

    for (let i = 0; i < count; i++) {
      live += sinking[i] ? 0 : 1;
    }

    // Room for it: past LIVE generations the oldest after the original goes; with every ridge in use, one that sinks.
    if (live >= LIVE) {
      let oldest = 1;

      while (sinking[oldest]) {
        oldest += 1;
      }

      removeAt(oldest);
    } else if (count >= FINS) {
      let sunk = 1;

      while (!sinking[sunk]) {
        sunk += 1;
      }

      removeAt(sunk);
    }

    cursor = (cursor % (ROWS - 1)) + 1;
    store(cursor, model);

    const i = count;
    const still = engine.still ? 1 : 0;

    slot[i] = cursor;
    generation[i] = number;
    arrival[i] = still;
    place[i] = 0;
    placeVelocity[i] = 0;
    front[i] = still;
    lit[i] = 0;
    sinking[i] = 0;
    rise[i] = still;
    z[i] = FRONT;
    age[i] = 0;
    count += 1;

    for (let k = 0; k < CATEGORIES; k++) {
      maxP = Math.max(maxP, model[k]);
    }

    dirty = true;
    changed = true;
  }

  // The ridges of a scene that this one takes the place of, all where they stood.
  function stand(ridges) {
    ridges.forEach(ridge => add(ridge.model, ridge.generation));

    for (let i = 0; i < count; i++) {
      arrival[i] = 1;
      place[i] = count - 1 - i;
      front[i] = i === count - 1 ? 1 : 0;
    }
  }

  // A new run: the generations sink where they are, and the original moves to the front.
  function restart() {
    run.reset();

    for (let i = 1; i < count; i++) {
      sinking[i] = 1;
      lit[i] = 0;
    }

    if (engine.still) {
      count = Math.min(count, 1);
    }

    hovered = -1;
    tapped = -1;
    maxP = Math.max(...run.truth);
    cleared = true;
    sent = 0;
    dirty = true;
    changed = true;
  }

  // Moves the ridges on by dt seconds: the sinking of old ones, the places of the others (from the front, in spacings),
  // the spacing that lets every generation fit in the depth, the rising of new ridges, the highlights and the height of
  // the probabilities. Returns 2 if the ridges moved (the shadows must be drawn again), 1 if only their highlights did,
  // 0 if nothing moved.
  function layout(dt) {
    const still = engine.still;
    let shaped = false;
    let lighting = false;

    for (let i = count - 1; i >= 1; i--) {
      if (sinking[i]) {
        rise[i] = still ? 0 : Math.max(0, rise[i] - dt / SINK);
        shaped = true;

        if (rise[i] <= 0) {
          removeAt(i);
        }
      }
    }

    const newest = newestLive();
    let ahead = 0;

    for (let i = count - 1; i >= 0; i--) {
      if (sinking[i]) {
        continue;
      }

      if (still) {
        jumpSpring(place, placeVelocity, i, ahead);
        arrival[i] = 1;
      } else {
        shaped = stepSpring(place, placeVelocity, i, ahead, SLIDE_RATE, dt) || shaped;

        if (arrival[i] < 1) {
          arrival[i] = Math.min(1, arrival[i] + dt / ARRIVE);
          shaped = true;
        }
      }

      ahead += 1;
    }

    const target = TALL / Math.max(maxP, 0.2);

    if (still) {
      jumpSpring(scale, scaleVelocity, 0, target);
    } else {
      shaped = stepSpring(scale, scaleVelocity, 0, target, SCALE_RATE, dt, 1e-3) || shaped;
    }

    // The original is the oldest ridge: its place is how many spacings the generations take.
    const span = place[0];

    spacing = DEPTH / Math.max(span, SPREAD);
    thick = Math.min(THICK, spacing);
    bevel = BEVEL * smoothstep(THICK, THICK * 2.2, spacing);

    // The plate reaches as far back as the generations do.
    const back = FRONT - span * spacing - 0.16;
    const half = (FRONT + 0.16 - back) / 2;

    if (Math.abs(half - plateHalf) > 1e-4) {
      plateHalf = half;
      plate.set(0, 0, -0.025, back + half, 0, W / 2 + 0.1, 0.025, half, 0, c.plate[0], c.plate[1], c.plate[2], 0.62);
      engine.floor.footprint[1] = back + half;
      engine.floor.footprint[3] = half;
      shaped = true;
    }

    for (let i = 0; i < count; i++) {
      const wanted = i === newest ? 1 : 0;
      const hover = i === hovered || i === tapped ? 1 : 0;

      front[i] = still ? wanted : damp(front[i], wanted, 10, dt);
      lit[i] = still ? hover : damp(lit[i], hover, 14, dt);
      lighting = lighting || Math.abs(front[i] - wanted) > 1e-3 || Math.abs(lit[i] - hover) > 1e-3;

      if (!sinking[i]) {
        // A new ridge rises quickly, as a copy of the previous generation, and then takes its own shape.
        rise[i] = smoothstep(0, 0.35, arrival[i]);
        z[i] = FRONT - place[i] * spacing;
        age[i] = place[i] / Math.max(span, 1);
      }
    }

    // The round numbers of the generations that the axis labels.
    const range = generation[newest] - generation[0];

    round = ROUND[ROUND.length - 1];

    for (let k = 0; k < ROUND.length; k++) {
      if (range / ROUND[k] <= 6) {
        round = ROUND[k];
        break;
      }
    }

    return shaped ? 2 : lighting ? 1 : 0;
  }

  // The instances of the ridges: place, rise, morph and age; row, previous row, highlight and front.
  function writeInstances() {
    let previous = 0;

    for (let i = 0; i < count; i++) {
      const o = i * 8;

      instances[o] = z[i];
      instances[o + 1] = rise[i];
      instances[o + 2] = sinking[i] ? 1 : smoothstep(0.18, 0.9, arrival[i]);
      instances[o + 3] = age[i];
      instances[o + 4] = slot[i];
      instances[o + 5] = sinking[i] ? slot[i] : previous;
      instances[o + 6] = lit[i];
      instances[o + 7] = front[i];

      if (!sinking[i]) {
        previous = slot[i];
      }
    }

    instancesDirty = true;
  }

  // The height of category k on ridge i as drawn (between its predecessor's and its own while it settles).
  function topOf(i, k) {
    const o = i * 8;
    const from = rows[instances[o + 5] * CATEGORIES + k];
    const to = rows[slot[i] * CATEGORIES + k];

    return Math.max((from + (to - from) * instances[o + 2]) * scale[0], FLOOR_H) * rise[i];
  }

  // The ridge (and the category on it) that a ray meets first: where the ray crosses each ridge's slab (its thickness
  // in z), whether it passes under the top there. Into `hit`; false if it meets none.
  function pick(origin, direction) {
    let nearest = Infinity;

    hit.fin = -1;

    if (Math.abs(direction[2]) < 1e-6) {
      return false;
    }

    for (let i = 0; i < count; i++) {
      if (sinking[i] || rise[i] < 0.5) {
        continue;
      }

      const a = (z[i] + thick / 2 - origin[2]) / direction[2];
      const b = (z[i] - thick / 2 - origin[2]) / direction[2];
      const s0 = Math.max(0, Math.min(a, b));
      const s1 = Math.max(a, b);

      if (s1 < 0 || s0 >= nearest) {
        continue;
      }

      for (let n = 0; n <= 2; n++) {
        const s = s0 + ((s1 - s0) * n) / 2;
        const x = origin[0] + s * direction[0];
        const y = origin[1] + s * direction[1];
        const k = Math.floor((x - X0) / SLOT);

        if (k >= 0 && k < CATEGORIES && y >= 0 && y <= topOf(i, k)) {
          nearest = s;
          hit.fin = i;
          hit.category = k;
          break;
        }
      }
    }

    return hit.fin >= 0;
  }

  // The ridge whose numbers are shown (under the pointer, or tapped), or -1, and its category.
  const shown = () => (hovered >= 0 ? hovered : tapped);
  const shownCategory = () => (hovered >= 0 ? hoveredCategory : tappedCategory);

  // The outline of the original distribution at the front, a box over each category as in the 2D figure, and the line
  // across the category whose numbers are shown.
  function writeOutline() {
    const [r, g, b] = c.outline;
    const zf = FRONT + thick / 2 + 0.004;
    let n = 0;

    for (let k = 0; k < CATEGORIES; k++) {
      const x0 = X0 + (k + 0.08) * SLOT;
      const x1 = X0 + (k + 0.92) * SLOT;
      const y = Math.max(run.truth[k] * scale[0], FLOOR_H);

      outline.set(n++, x0, 0, zf, x0, y, zf, 1.5, r, g, b, 0.8);
      outline.set(n++, x0, y, zf, x1, y, zf, 1.5, r, g, b, 0.8);
      outline.set(n++, x1, y, zf, x1, 0, zf, 1.5, r, g, b, 0.8);
    }

    const i = shown();

    if (i >= 0) {
      const k = shownCategory();
      const y = topOf(i, k);
      const zi = z[i] + thick / 2 + 0.003;

      outline.set(n++, X0 + (k + 0.04) * SLOT, y, zi, X0 + (k + 0.96) * SLOT, y, zi, 2.5, c.mark[0], c.mark[1], c.mark[2], 1);
    }

    outline.count = n;
  }

  // The probability's ticks: every 0.1, or every 0.2 once a category has more than half, and twice as far apart when
  // they would be closer than 16 pixels on the screen (a phone).
  let step = 0.1;

  function chooseStep() {
    const cam = engine.camera;
    const perUnit = engine.height / 2 / Math.tan(cam.fov / 2) / cam.distance;
    let next = TALL / scale[0] > 0.5 ? 0.2 : 0.1;

    if (next * scale[0] * perUnit < 16) {
      next *= 2;
    }

    if (next !== step) {
      step = next;
      changed = true;
    }
  }

  function tickStep() {
    return step;
  }

  function topTick() {
    const step = tickStep();

    return Math.floor(TALL / scale[0] / step + 1e-6) * step;
  }

  // A generation with a tick on its axis: the original, the newest and the round numbers between.
  function ticked(i) {
    return !sinking[i] && rise[i] >= 0.5 && (i === 0 || i === newestLive() || generation[i] % round === 0);
  }

  // The axis of the probability at the front left and the axis of the generations along the right.
  function writeAxes() {
    const [r, g, b] = c.muted;
    const step = tickStep();
    const top = topTick();
    let n = 0;

    axes.set(n++, YX, 0, YZ, YX, top * scale[0], YZ, 1.5, r, g, b, 0.8);

    for (let v = 0; v <= top + 1e-6; v += step) {
      axes.set(n++, YX - 0.04, v * scale[0], YZ, YX + 0.04, v * scale[0], YZ, 1.5, r, g, b, 0.8);
    }

    axes.set(n++, GX, 0, FRONT, GX, 0, z[0], 1.5, r, g, b, 0.8);

    for (let i = 0; i < count && n < 64; i++) {
      if (ticked(i)) {
        axes.set(n++, GX - 0.04, 0, z[i], GX + 0.04, 0, z[i], 1.5, r, g, b, 0.8);
      }
    }

    axes.count = n;
  }

  // The labels of the axes, flat on the screen beside them. The original's generation is always labelled; the others
  // from the newest back, each at least 26 pixels from the last one and from the original's.
  function writeLabels(width, height) {
    const size = 11 * engine.ratio;
    const color = c.label;
    const step = tickStep();
    const top = topTick();
    const gap = 26 * engine.ratio;
    let lastX = -1e9;
    let lastY = -1e9;

    labels.clear();
    labels.text('p', YX, top * scale[0] + 0.14, YZ, size * 1.1, color, 0.5, -0.36, 1);

    for (let v = 0; v <= top + 1e-6; v += step) {
      labels.number(v, 1, YX - 0.07, v * scale[0], YZ, size, color, 1, -0.36, 1);
    }

    // Across the front: the arrow is a glyph centred on its pen (text.js), so the words are set on either side of it.
    labels.text('most common', 0, -0.05, FRONT + 0.4, size, color, 1 + 0.6 / labels.width('most common'), -0.36, 1);
    labels.text('→', 0, -0.05, FRONT + 0.4, size, color, 0, -0.36, 1);
    labels.text('rarest category', 0, -0.05, FRONT + 0.4, size, color, -0.6 / labels.width('rarest category'), -0.36, 1);
    project(point, engine.camera.viewProj, GX + 0.1, 0, z[0]);

    const originX = (point[0] * 0.5 + 0.5) * width;
    const originY = (point[1] * 0.5 + 0.5) * height;

    for (let i = count - 1; i >= 1; i--) {
      if (!ticked(i)) {
        continue;
      }

      project(point, engine.camera.viewProj, GX + 0.1, 0, z[i]);

      const x = (point[0] * 0.5 + 0.5) * width;
      const y = (point[1] * 0.5 + 0.5) * height;

      if (Math.hypot(x - lastX, y - lastY) >= gap && Math.hypot(x - originX, y - originY) >= gap) {
        labels.number(generation[i], 0, GX + 0.1, 0, z[i], size, color, 0, -0.36, 1);
        lastX = x;
        lastY = y;
      }
    }

    labels.number(0, 0, GX + 0.1, 0, z[0], size, color, 0, -0.36, 1);
    labels.text('generation', GX + 0.1, 0, z[0] - 0.3, size, color, 0, -0.36, 1);
    labelDraw.screenWidth = width;
    labelDraw.screenHeight = height;
  }

  // The card of the ridge under the pointer (or tapped): its generation, and the probability it gives the category,
  // against the original's.
  function writeCard(width, height) {
    const i = shown();

    card.clear();

    if (i < 0) {
      return;
    }

    const k = shownCategory();
    const anchor = project(point, engine.camera.viewProj, X0 + (k + 0.5) * SLOT, topOf(i, k), z[i]);

    if (anchor[3] <= 0) {
      return;
    }

    const ratio = engine.ratio;
    const small = 11 * ratio;
    const big = 13 * ratio;
    const pad = 9 * ratio;
    const w = 178 * ratio;
    const h = 66 * ratio;
    const x = Math.max(6 * ratio, Math.min(width - w - 6 * ratio, (anchor[0] * 0.5 + 0.5) * width - w / 2));
    const y = Math.max(6 * ratio, Math.min(height - h - 6 * ratio, (anchor[1] * 0.5 + 0.5) * height + 14 * ratio));
    const title = y + h - pad - small * 0.8;
    const row1 = y + pad + 27 * ratio;
    const row2 = y + pad + 8 * ratio;
    let pen = x + pad;

    card.panel(x, y, 0, 0, 0, w, h, 8 * ratio, c.surface, 0.95, true);
    pen += card.text('Generation ', pen, title, 0, small, c.cardMuted, 0, -0.1, 1) * small;
    pen += card.number(generation[i], 0, pen, title, 0, small, c.cardMuted, 0, -0.1, 1) * small;

    if (i === newestLive() || i === 0) {
      card.text(i === 0 ? ', the original' : ', the newest', pen, title, 0, small, c.cardMuted, 0, -0.1, 1);
    }

    pen = x + pad;
    pen += card.text('Category ', pen, row1, 0, small, c.cardInk, 0, -0.36, 1) * small;
    card.number(k + 1, 0, pen, row1, 0, small, c.cardInk, 0, -0.36, 1);
    card.number(rows[slot[i] * CATEGORIES + k], 3, x + w - pad, row1, 0, big, c.accent, 1, -0.36, 1);
    card.text('Original', x + pad, row2, 0, small, c.cardMuted, 0, -0.36, 1);
    card.number(run.truth[k], 3, x + w - pad, row2, 0, small, c.cardMuted, 1, -0.36, 1);
  }

  function theme() {
    const colors = engine.colors;
    const dark = engine.dark;

    linearRgb(colors.blue, c.front);
    linearRgb(dark ? colors.surface3 : '#ffffff', c.stage);
    // The older a ridge, the paler: towards white on the light page, towards the navy of the stage on the dark one.
    mixInto(c.recent, c.front, c.stage, dark ? 0.45 : 0.3);
    mixInto(c.old, c.front, c.stage, dark ? 0.8 : 0.82);
    // The ridge under the pointer glows a little in the highlight colour of the figures.
    linearRgb(dark ? colors.yellow : colors.violet, c.hover);
    c.hover[0] *= dark ? 0.9 : 0.35;
    c.hover[1] *= dark ? 0.9 : 0.35;
    c.hover[2] *= dark ? 0.9 : 0.35;
    linearRgb(colors.surface3, c.plate);
    linearRgb(dark ? '#cbd5e1' : colors.ink, c.outline);
    linearRgb(colors.muted, c.muted);
    linearRgb(dark ? colors.yellow : colors.violet, c.mark);
    // The labels and the card are drawn after tone mapping, in the page's own colours.
    srgbRgb(colors.muted, c.label);
    srgbRgb(colors.surface2, labelDraw.halo);
    labelDraw.halo[3] = 0.9;
    srgbRgb(colors.surface, c.surface);
    srgbRgb(colors.axis, c.line);
    srgbRgb(colors.ink, c.cardInk);
    srgbRgb(colors.muted, c.cardMuted);
    srgbRgb(colors.blue, c.accent);
    cardDraw.halo.set(c.line);
    cardDraw.halo[3] = 1;
    // The plate is set again (in its new colour) by the next layout.
    plateHalf = 0;
    plate.count = 1;
    changed = true;
  }

  function post() {
    const { history } = run;

    engine.send({
      type: 'state',
      generation: run.generation,
      alive: run.alive(),
      distance: run.distance(),
      xs: history.xs.slice(sent),
      ys: history.ys.slice(sent),
      cleared,
    });

    sent = history.xs.length;
    cleared = false;
    dirty = false;
    sincePost = 0;
  }

  // The original, in front, before the first generation.
  store(0, run.truth);
  pending = 0;
  arrival[0] = 1;
  rise[0] = 1;
  front[0] = 1;
  z[0] = FRONT;
  count = 1;
  maxP = Math.max(...run.truth);

  if (run.resume(init.state)) {
    stand(init.state.ridges);
  }

  scale[0] = TALL / maxP;
  theme();

  return {
    drawsFloor: true,
    // The run, and the ridges that stand (but for the original's, which every scene starts with).
    state() {
      const ridges = [];

      for (let i = 1; i < count; i++) {
        if (!sinking[i]) {
          ridges.push({ generation: generation[i], model: rows.slice(slot[i] * CATEGORIES, (slot[i] + 1) * CATEGORIES) });
        }
      }

      return { ...run.snapshot(), ridges };
    },
    gpu() {
      const buffer = createBuffer(gl, gl.ARRAY_BUFFER, instances.byteLength, gl.DYNAMIC_DRAW);

      gpu = {
        buffer,
        ridges: createMesh(gl, ridge(), {
          buffer,
          stride: 32,
          attributes: [{ location: 3, size: 4, offset: 0 }, { location: 4, size: 4, offset: 16 }],
        }),
        program: engine.program({ vertex: RIDGE_VERTEX, fragment: RIDGE_FRAGMENT, samplers: { uHistory: 2 }, shadow: true }),
        // The whole history, made again (with every row) after a lost context.
        history: createTexture(gl, {
          width: CATEGORIES, height: ROWS, internalFormat: gl.R32F, format: gl.RED, type: gl.FLOAT, filter: gl.NEAREST, data: rows,
        }),
      };
      plate.gpu();
      outline.gpu();
      axes.gpu();
      pending = 0;
      uploadAll = false;
      instancesDirty = true;
      changed = true;
    },
    theme,
    motion() {
      changed = true;
    },
    message(message) {
      switch (message.type) {
        case 'config':
          run.sizeIndex = message.size;
          run.shareIndex = message.share;
          restart();
          break;
        case 'step':
          running = false;
          run.step();
          break;
        case 'reset':
          running = false;
          restart();
          break;
        case 'run':
          running = message.running;

          // Run after the end of a run starts a new one.
          if (running && run.finished()) {
            restart();
          }

          break;
        default:
      }

      dirty = true;
      changed = true;
    },
    hover(origin, direction) {
      const fin = origin && pick(origin, direction) ? hit.fin : -1;

      if (fin !== hovered || (fin >= 0 && hit.category !== hoveredCategory)) {
        hovered = fin;
        hoveredCategory = hit.category;
        changed = true;
      }
    },
    tap(origin, direction) {
      if (pick(origin, direction) && (hit.fin !== tapped || hit.category !== tappedCategory)) {
        tapped = hit.fin;
        tappedCategory = hit.category;
      } else {
        tapped = -1;
      }

      changed = true;
    },
    update(dt) {
      const wasRunning = running;

      if (running) {
        running = run.advance(dt * 1000);
        dirty = true;
      }

      const moved = layout(dt);

      chooseStep();

      if (moved || changed) {
        writeInstances();
        writeOutline();
        writeAxes();
      }

      if (moved === 2 || changed) {
        engine.shadowsMoved();
      }

      sincePost += dt;

      if (dirty && (!running || sincePost >= POST_EVERY)) {
        post();
      }

      // The run ended by itself: the button goes back, after the last numbers.
      if (wasRunning && !running) {
        engine.send({ type: 'running', running: false });
      }

      changed = false;

      return running || moved > 0 || dirty;
    },
    draw(pass) {
      if (!gpu) {
        return;
      }

      const shadow = pass === 'shadow';
      const entry = shadow ? gpu.program.shadow : gpu.program.color;
      const u = entry.uniforms;

      plate.draw(pass);

      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, gpu.history);

      if (uploadAll) {
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, CATEGORIES, ROWS, gl.RED, gl.FLOAT, rows);
      } else {
        for (let i = 0; i < pending; i++) {
          gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, uploads[i], CATEGORIES, 1, gl.RED, gl.FLOAT, rows, uploads[i] * CATEGORIES);
        }
      }

      uploadAll = false;
      pending = 0;

      if (instancesDirty) {
        upload(gl, gpu.buffer, instances, count * 8);
        instancesDirty = false;
      }

      gl.useProgram(entry.program);
      // The shadow pass's program is made without the scene's samplers: its texture unit is set here.
      gl.uniform1i(u.uHistory, 2);
      gl.uniform1f(u.uScale, scale[0]);
      gl.uniform1f(u.uThick, thick);
      gl.uniform1f(u.uBevel, bevel);

      if (!shadow) {
        gl.uniform3fv(u.uOld, c.old);
        gl.uniform3fv(u.uNew, c.recent);
        gl.uniform3fv(u.uFront, c.front);
        gl.uniform3fv(u.uHover, c.hover);
        gl.uniform3fv(u.uPlate, c.plate);
        gl.uniform1f(u.uGlow, engine.dark ? 1.6 : 0);
      }

      drawMesh(gl, gpu.ridges, count);

      if (shadow) {
        return;
      }

      engine.drawFloor();
      outline.draw();
      axes.draw();
    },
    overlay(width, height) {
      writeLabels(width, height);
      labels.draw(labelDraw);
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
