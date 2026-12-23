// Q-learning in 3D (Week 6): the grid world as a board of columns, each as high as the value of its best action,
// so that the value of the goal visibly spreads back over the board as the agent learns, like a landscape filling
// in. The top of each column is split into the four triangles of the 2D figure, each coloured by the Q-value of
// moving up, right, down or left (the same diverging colours); an arrow on the top shows the greedy action; the
// numbers are printed on the tops where they are large enough to read (as in the 2D figure) and in a card for the
// cell under the pointer, under a tap or with the keyboard's focus. The goal is a glowing column at the height of
// +10, the pit a well at -10 with a red glow at its bottom, the walls tall slate columns, and the agent a small
// glowing body that hops from cell to cell, with the path of its episode drawn over the board.
//
// The learning itself runs here, in the worker (qlearning-core.js, the same code as the 2D figure), at the speed of
// the figure's slider; the page gets read-outs (the numbers of the last update, the episodes) for its panels.
//
// Messages from the figure: params { params }, run { running }, step, reset, focus { cell }.
// To the figure: state { episode, moves, goal, pit, timeout, last, xs, ys, cleared, q }.
import {
  ACTIONS, COLS, GOAL, MOVES_PER_SECOND, PIT, ROWS, START, WALLS, createSession, maxValue, policyArrow,
} from '../../qlearning-core';
import { arrow, roundedBox, sphere } from '../geometry';
import { createBuffer, createMesh, createVertexArray, drawMesh } from '../gpu';
import { damp, linearRgb, project, srgbRgb, srgbToLinear } from '../math';
import { sceneColor } from '../environment';
import { createProps } from '../props';

const CELLS = COLS * ROWS;
const HALF = 0.45;
const BEVEL = 0.07;
const BOTTOM = -0.9;
const WALL_TOP = 1.32;
// The 2D figure prints the numbers in cells of at least 78 px; here they show from this many CSS pixels a cell.
const LABEL_MIN = 66;
const POST_EVERY = 50;
// The yaw of an arrow pointing in the direction of each action (an arrow points to -z unturned).
const YAW = [0, -Math.PI / 2, Math.PI, Math.PI / 2];
// Where the card puts the four values, around its centre (CSS pixels, y up).
const SPOTS = [0, 21, 44, 0, 0, -21, -44, 0];

const top = value => 0.12 + value * 0.085;
const cellX = s => (s % COLS) - (COLS - 1) / 2;
const cellZ = s => Math.floor(s / COLS) - (ROWS - 1) / 2;
const kindOf = s => (WALLS.has(s) ? 1 : s === GOAL ? 2 : s === PIT ? 3 : 0);

// The name of each cell in its card.
const TITLES = Array.from({ length: CELLS }, (_, s) => {
  const kind = kindOf(s);

  if (kind) {
    return ['', 'Wall', 'Goal: +10, the episode ends', 'Pit: −10, the episode ends'][kind];
  }

  return `Row ${Math.floor(s / COLS) + 1}, column ${(s % COLS) + 1}${s === START ? ' (start)' : ''}`;
});

// What must stay in view: the board's corners from the floor to the height the values reach, the walls and the goal.
const EDGE_X = COLS / 2 - 0.05;
const EDGE_Z = ROWS / 2 - 0.05;

export const camera = {
  target: [0, 0, 0],
  points: [
    [-EDGE_X, BOTTOM, EDGE_Z], [EDGE_X, BOTTOM, EDGE_Z], [-EDGE_X, BOTTOM, -EDGE_Z], [EDGE_X, BOTTOM, -EDGE_Z],
    [-EDGE_X, top(10), -EDGE_Z], [EDGE_X, top(10), -EDGE_Z], [-EDGE_X, top(6), EDGE_Z], [EDGE_X, top(6), EDGE_Z],
    [-1.95, WALL_TOP, -0.95], [-1.05, WALL_TOP, 0.95],
  ],
  margin: 0.95,
  azimuth: -0.34,
  elevation: 0.84,
  minElevation: 0.25,
  sway: 0.1,
  period: 28,
};

const COLUMN_VERTEX = `
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 3) in vec4 aCell;
layout(location = 4) in vec4 aQ;
layout(location = 5) in vec4 aState;
out vec3 vWorld;
out vec3 vNormal;
out vec2 vLocal;
flat out vec4 vQ;
flat out vec4 vCell;
flat out vec4 vState;

void main() {
  // The template's top half goes to the column's top and its bottom half to the floor (geometry.js, stretch).
  float y = aPosition.y > 0.0 ? aCell.z - ${BEVEL} + (aPosition.y - 1e-4) : ${BOTTOM} + ${BEVEL} + (aPosition.y + 1e-4);
  vec3 world = vec3(aCell.x + aPosition.x, y, aCell.y + aPosition.z);

  vWorld = world;
  vNormal = aNormal;
  vLocal = aPosition.xz;
  vQ = aQ;
  vCell = aCell;
  vState = aState;
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(world, 1.0);
#else
  gl_Position = uViewProj * vec4(world, 1.0);
#endif
}
`;

const COLUMN_FRAGMENT = `
in vec3 vWorld;
in vec3 vNormal;
in vec2 vLocal;
flat in vec4 vQ;
flat in vec4 vCell;
flat in vec4 vState;
uniform vec3 uNeutral;
uniform vec3 uNegative;
uniform vec3 uPositive;
uniform vec3 uWall;
uniform vec3 uHighlight;
uniform vec2 uGlow;

// The diverging colours of the 2D figure (diverging() of viz/lib.js, mixed in sRGB), as linear albedo.
vec3 diverging(float t) {
  t = clamp(t, -1.0, 1.0);
  return toLinear(t < 0.0 ? mix(uNeutral, uNegative, -t) : mix(uNeutral, uPositive, t));
}

void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);
  float onTop = smoothstep(0.55, 0.92, n.y);
  int kind = int(vCell.w + 0.5);
  float best = max(max(vQ.x, vQ.y), max(vQ.z, vQ.w));
  vec2 l = vLocal;
  // The triangle of the top that the point is in: up (-z), right (+x), down (+z) or left (-x).
  float q = abs(l.x) > abs(l.y) ? (l.x > 0.0 ? vQ.y : vQ.w) : (l.y < 0.0 ? vQ.x : vQ.z);
  float diagonal = abs(abs(l.x) - abs(l.y));
  float groove = smoothstep(0.0, max(fwidth(diagonal) * 1.2, 0.002), diagonal - 0.003);
  float lift = clamp((vWorld.y - ${BOTTOM}) / 0.9, 0.0, 1.0);
  Material m;

  m.albedo = mix(diverging(best) * 0.78, diverging(q) * mix(0.9, 1.0, groove), onTop);
  m.roughness = 0.44;
  m.metalness = 0.0;
  m.emissive = vec3(0.0);
  // The columns shade each other towards the floor.
  m.ao = mix(mix(0.42, 1.0, sqrt(lift)), 1.0, onTop);

  if (kind == 1) {
    m.albedo = uWall;
    m.roughness = 0.82;
  } else if (kind == 2) {
    m.albedo = toLinear(uPositive);
    m.emissive = toLinear(uPositive) * uGlow.x * onTop;
  } else if (kind == 3) {
    m.albedo = toLinear(uNegative) * 0.55;
    m.emissive = toLinear(uNegative) * uGlow.y * onTop;
  }

  // The cell under the pointer or with the keyboard's focus: a glowing rim round its top.
  float rim = smoothstep(0.33, 0.45, max(abs(l.x), abs(l.y)));
  m.emissive += uHighlight * vState.x * (rim * onTop + (1.0 - onTop) * 0.18);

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

// A ring of light that spreads over the goal or the pit when an episode ends there.
const RING_VERTEX = `
layout(location = 0) in vec3 aPosition;
uniform vec4 uCenter;
out vec2 vLocal;

void main() {
  vLocal = aPosition.xz;
  gl_Position = uViewProj * vec4(uCenter.xyz + vec3(aPosition.x, 0.0, aPosition.z) * uCenter.w, 1.0);
}
`;

const RING_FRAGMENT = `
in vec2 vLocal;
uniform vec4 uColor;

void main() {
  float r = length(vLocal);
  float ring = smoothstep(0.72, 0.86, r) * (1.0 - smoothstep(0.96, 1.0, r));
  writeColor(uColor.rgb, uColor.a * ring);
}
`;

// Linear RGB of an sRGB colour (0..1) scaled, into `out`.
function scaled(out, srgb, power) {
  out[0] = srgbToLinear(srgb[0]) * power;
  out[1] = srgbToLinear(srgb[1]) * power;
  out[2] = srgbToLinear(srgb[2]) * power;

  return out;
}

function luminance(r, g, b) {
  return 0.2126 * srgbToLinear(r) + 0.7152 * srgbToLinear(g) + 0.0722 * srgbToLinear(b);
}

export default function createQLearningScene(engine, init) {
  const { gl } = engine;
  const session = createSession();
  const columns = new Float32Array(CELLS * 12);
  const heights = new Float32Array(CELLS);
  const goalHeights = new Float32Array(CELLS);
  const shown = new Float32Array(CELLS * 4);
  const angles = new Float32Array(CELLS);
  const goalAngles = new Float32Array(CELLS);
  const arrowsOn = new Float32Array(CELLS);
  const goalArrows = new Float32Array(CELLS);
  const highlight = new Float32Array(CELLS);
  const trail = new Float32Array(2 * 101 * 4);
  const q = new Float32Array(CELLS * 4);
  const point = new Float32Array(4);
  const lo = new Float32Array(3);
  const hi = new Float32Array(3);
  const c = {
    neutral: new Float32Array(3), negative: new Float32Array(3), positive: new Float32Array(3), wall: new Float32Array(3),
    ink: new Float32Array(3), agent: new Float32Array(3), inkText: new Float32Array(3), white: new Float32Array(3),
    onGoal: new Float32Array(3),
    highlight: new Float32Array(3),
    trail: new Float32Array(4), glow: new Float32Array(2), goalLight: new Float32Array(3), pitLight: new Float32Array(3),
    goalRing: new Float32Array(3), pitRing: new Float32Array(3),
    surface: new Float32Array(3), line: new Float32Array(3), cardInk: new Float32Array(3), muted: new Float32Array(3), accent: new Float32Array(3),
  };
  const agent = { from: START, to: START, t: 1, duration: 0.3, respawn: false, vanish: 0, appear: 1, x: cellX(START), y: 0.3, z: cellZ(START) };
  const ring = { cell: -1, t: 1 };
  const labelDraw = { world: true, right: new Float32Array(3), up: new Float32Array(3), halo: new Float32Array(4), haloWidth: 0 };
  const sideDraw = { world: true, right: Float32Array.of(1, 0, 0), up: Float32Array.of(0, 1, 0), halo: new Float32Array(4), haloWidth: 0 };
  const cardDraw = { world: false, pixels: true, screenWidth: 1, screenHeight: 1, halo: new Float32Array(4), haloWidth: 0 };
  const arrows = createProps(engine, arrow(), CELLS);
  const body = createProps(engine, sphere(1, 40, 24), 1);
  const labels = engine.text.batch(640);
  const side = engine.text.batch(16);
  const card = engine.text.batch(96);
  let running = Boolean(init && init.running);
  let changed = true;
  let columnsDirty = true;
  let quadrant = -1;
  let hovered = -1;
  let focused = -1;
  let tapped = -1;
  let lastPost = -Infinity;
  let stateDirty = true;
  let cleared = true;
  let sent = 0;
  let labelsAlpha = 0;
  let gpu = null;

  Object.assign(session.params, init && init.params);

  engine.floor.height = BOTTOM;
  engine.floor.footprint = [0, 0, COLS / 2 - 0.05, ROWS / 2 - 0.05];
  engine.floor.contact = 0.4;
  engine.floor.reach = 0.32;
  engine.floor.pool = 4.5;
  engine.bounds.center = [0, 0, 0];
  engine.bounds.radius = 4.2;
  engine.lightCount = 3;

  // The heights, colours and arrows that the board moves to, from the Q-table.
  function targets(snap) {
    for (let s = 0; s < CELLS; s++) {
      const kind = kindOf(s);
      const values = session.q[s];

      goalHeights[s] = kind === 1 ? WALL_TOP : kind === 2 ? top(10) : kind === 3 ? top(-10) : top(maxValue(values));

      for (let a = 0; a < 4; a++) {
        q[4 * s + a] = values[a];
      }

      const best = kind ? -1 : policyArrow(values);

      goalArrows[s] = best >= 0 ? 1 : 0;

      if (best >= 0) {
        let angle = YAW[best];

        // The shortest way round.
        while (angle - angles[s] > Math.PI) {
          angle -= 2 * Math.PI;
        }

        while (angle - angles[s] < -Math.PI) {
          angle += 2 * Math.PI;
        }

        goalAngles[s] = angle;

        if (snap || arrowsOn[s] < 0.01) {
          angles[s] = angle;
        }
      }

      if (snap) {
        heights[s] = goalHeights[s];
      }
    }

    changed = true;
  }

  // Moves the board on towards its goals; true while anything still moves.
  function settle(dt) {
    const still = engine.still;
    let moving = false;

    for (let s = 0; s < CELLS; s++) {
      const kind = kindOf(s);
      const values = session.q[s];
      const lit = s === hovered || s === focused || s === tapped ? 1 : 0;

      heights[s] = still ? goalHeights[s] : damp(heights[s], goalHeights[s], 9, dt);
      arrowsOn[s] = still ? goalArrows[s] : damp(arrowsOn[s], goalArrows[s], 10, dt);
      angles[s] = still ? goalAngles[s] : damp(angles[s], goalAngles[s], 12, dt);
      highlight[s] = still ? lit : damp(highlight[s], lit, 14, dt);
      moving = moving || Math.abs(heights[s] - goalHeights[s]) > 1e-3 || Math.abs(arrowsOn[s] - goalArrows[s]) > 1e-3
        || Math.abs(angles[s] - goalAngles[s]) > 1e-3 || Math.abs(highlight[s] - lit) > 1e-3;

      for (let a = 0; a < 4; a++) {
        const value = kind === 2 ? 1 : kind === 3 ? -1 : kind === 1 ? 0 : values[a] / 10;
        const k = 4 * s + a;

        shown[k] = still ? value : damp(shown[k], value, 9, dt);
        moving = moving || Math.abs(shown[k] - value) > 1e-3;
      }
    }

    return moving;
  }

  function writeColumns() {
    for (let s = 0; s < CELLS; s++) {
      const o = 12 * s;

      columns[o] = cellX(s);
      columns[o + 1] = cellZ(s);
      columns[o + 2] = heights[s];
      columns[o + 3] = kindOf(s);
      columns[o + 4] = shown[4 * s];
      columns[o + 5] = shown[4 * s + 1];
      columns[o + 6] = shown[4 * s + 2];
      columns[o + 7] = shown[4 * s + 3];
      columns[o + 8] = highlight[s];
    }

    columnsDirty = true;
  }

  function writeArrows() {
    // Smaller when the numbers share the top, as in the 2D figure.
    const length = 0.34 - 0.15 * labelsAlpha;
    let count = 0;

    for (let s = 0; s < CELLS; s++) {
      const k = arrowsOn[s];

      if (k > 0.01) {
        arrows.set(count, cellX(s), heights[s] - 0.004, cellZ(s), angles[s], length * k, 0.55 * k, length * k,
          engine.dark ? 0.6 : 0, c.ink[0], c.ink[1], c.ink[2], 0.32);
        count += 1;
      }
    }

    arrows.count = count;
  }

  // The agent: a hop from cell to cell (an arc over the difference in height); at the end of an episode it sinks
  // into the goal or the pit (or fades on a timeout) and appears at the start again.
  function writeAgent(dt) {
    const still = engine.still;

    if (agent.t < 1) {
      agent.t = still ? 1 : Math.min(1, agent.t + dt / agent.duration);
    }

    const t = agent.t;
    const e = t * t * (3 - 2 * t);
    const fromTop = heights[agent.from];
    const toTop = heights[agent.to];
    const arc = still ? 0 : 4 * (0.32 + Math.abs(toTop - fromTop) * 0.6) * e * (1 - e);
    let scale = 1;

    if (agent.respawn && t >= 1) {
      agent.vanish = still ? 1 : Math.min(1, agent.vanish + dt / 0.22);

      if (agent.vanish >= 1) {
        agent.respawn = false;
        agent.vanish = 0;
        agent.from = START;
        agent.to = START;
        agent.appear = still ? 1 : 0;
      }
    }

    if (agent.respawn) {
      scale = 1 - agent.vanish;
    } else if (agent.appear < 1) {
      agent.appear = still ? 1 : Math.min(1, agent.appear + dt / 0.22);
      scale = agent.appear;
    }

    agent.x = cellX(agent.from) + (cellX(agent.to) - cellX(agent.from)) * e;
    agent.z = cellZ(agent.from) + (cellZ(agent.to) - cellZ(agent.from)) * e;
    agent.y = fromTop + (toTop - fromTop) * e + 0.17 + arc;
    body.set(0, agent.x, agent.y, agent.z, 0, 0.15 * scale, 0.15 * scale, 0.15 * scale, engine.dark ? 5 : 0.3, c.agent[0], c.agent[1], c.agent[2], 0.3);
    body.count = scale > 0.01 ? 1 : 0;

    return agent.t < 1 || agent.respawn || agent.appear < 1;
  }

  // The path of the current episode: a ribbon over the tops, its older part fainter.
  function writeTrail() {
    const path = session.trail;
    const count = Math.min(path.length, 101);
    const first = path.length - count;
    let k = 0;

    for (let i = 0; i < count; i++) {
      const s = path[first + i];
      const prev = path[Math.max(0, first + i - 1)];
      const next = path[Math.min(path.length - 1, first + i + 1)];
      let dx = cellX(next) - cellX(prev);
      let dz = cellZ(next) - cellZ(prev);
      const length = Math.hypot(dx, dz) || 1;
      const alpha = 0.2 + (0.8 * (i + 1)) / count;
      const y = heights[s] + 0.17;

      dx /= length;
      dz /= length;

      for (let sideOf = -1; sideOf <= 1; sideOf += 2) {
        trail[k] = cellX(s) - dz * 0.045 * sideOf;
        trail[k + 1] = y;
        trail[k + 2] = cellZ(s) + dx * 0.045 * sideOf;
        trail[k + 3] = alpha;
        k += 4;
      }
    }

    return count;
  }

  // The colour of a value's triangle, as the 2D figure picks white or dark numbers on it (textOn of viz/lib.js).
  function onDark(value) {
    const t = Math.max(-1, Math.min(1, value / 10));
    const pole = t < 0 ? c.negative : c.positive;
    const k = Math.abs(t);

    return luminance(c.neutral[0] + (pole[0] - c.neutral[0]) * k, c.neutral[1] + (pole[1] - c.neutral[1]) * k,
      c.neutral[2] + (pole[2] - c.neutral[2]) * k) <= 0.25;
  }

  // The numbers of the four actions on every top, and the labels of the goal, the pit and the start.
  function writeLabels() {
    const up = labelDraw.up;

    labels.clear();
    side.clear();

    for (let s = 0; s < CELLS; s++) {
      const kind = kindOf(s);
      const x = cellX(s);
      const z = cellZ(s);

      if (kind === 2 || kind === 3) {
        const y = kind === 2 ? heights[s] + 0.004 : top(0) + 0.02;
        const color = kind === 2 ? c.onGoal : engine.dark ? c.white : c.inkText;

        labels.text(kind === 2 ? '+10' : '−10', x + up[0] * 0.07, y, z + up[2] * 0.07, 0.32, color, 0.5, -0.12, 1);
        labels.text(kind === 2 ? 'goal' : 'pit', x - up[0] * 0.2, y, z - up[2] * 0.2, 0.17, color, 0.5, -0.36, 1);
      } else if (!kind && labelsAlpha > 0.01) {
        for (let a = 0; a < 4; a++) {
          const value = q[4 * s + a];
          const color = Math.abs(value) > 6 && onDark(value) ? c.white : c.inkText;

          labels.number(value, 1, x + ACTIONS[a][0] * 0.3, heights[s] + 0.004, z + ACTIONS[a][1] * 0.3, 0.14, color, 0.5, -0.36, labelsAlpha);
        }
      }
    }

    // "start" on the front of its column, facing the camera's home.
    side.text('start', cellX(START), heights[START] - 0.19, cellZ(START) + HALF + 0.004, 0.17, engine.dark ? c.white : c.inkText, 0.5, -0.36, 0.9);
  }

  function theme() {
    const colors = engine.colors;
    const exposure = engine.studio.exposure;
    const dark = engine.dark;

    srgbRgb(colors.neutral, c.neutral);
    srgbRgb(colors.red, c.negative);
    srgbRgb(colors.blue, c.positive);
    linearRgb(colors.wall, c.wall);
    // The arrows are ink: near-black on the light board, near-white on the dark one. The agent glows white on the dark
    // board; on the light one a black ball would only mirror the white studio, so it is violet, the figure's accent.
    linearRgb(colors.ink, c.ink);
    linearRgb(dark ? colors.ink : colors.violet, c.agent);
    // Text in the scene: the colours that the screen should show, through the tone curve backwards.
    sceneColor(colors.ink, exposure).forEach((v, i) => { c.inkText[i] = v; });
    sceneColor(dark ? '#e2e8f0' : '#ffffff', exposure).forEach((v, i) => { c.white[i] = v; });
    // On the goal's top: white on the light theme's blue, the page's navy on the dark theme's glowing light blue.
    sceneColor(dark ? colors.surface : '#ffffff', exposure).forEach((v, i) => { c.onGoal[i] = v; });
    c.glow[0] = dark ? 3.2 : 0.55;
    c.glow[1] = dark ? 3.6 : 0.6;
    scaled(c.highlight, srgbRgb(dark ? colors.yellow : colors.violet, c.highlight), dark ? 3.5 : 1.6);
    scaled(c.goalLight, c.positive, dark ? 2.2 : 0.35);
    scaled(c.pitLight, c.negative, dark ? 2.4 : 0.35);
    scaled(c.goalRing, c.positive, dark ? 6 : 1.2);
    scaled(c.pitRing, c.negative, dark ? 6 : 1.2);
    c.trail[0] = c.ink[0] * (dark ? 1.4 : 1);
    c.trail[1] = c.ink[1] * (dark ? 1.4 : 1);
    c.trail[2] = c.ink[2] * (dark ? 1.4 : 1);
    c.trail[3] = dark ? 0.5 : 0.34;

    // The card is drawn after tone mapping, in the page's own colours.
    srgbRgb(colors.surface, c.surface);
    srgbRgb(colors.axis, c.line);
    srgbRgb(colors.ink, c.cardInk);
    srgbRgb(colors.muted, c.muted);
    srgbRgb(colors.blue, c.accent);
    cardDraw.halo.set(c.line);
    cardDraw.halo[3] = 1;
    changed = true;
  }

  // The card of a cell: its name, and its four values in a cross like the cell, the best one in the accent colour.
  function writeCard(width, height) {
    const cell = focused >= 0 ? focused : hovered >= 0 ? hovered : tapped;

    card.clear();

    if (cell < 0) {
      return;
    }

    const kind = kindOf(cell);
    const anchor = project(point, engine.camera.viewProj, cellX(cell), heights[cell] + (kind === 1 ? 0.05 : 0.3), cellZ(cell));

    if (anchor[3] <= 0) {
      return;
    }

    const ratio = engine.ratio;
    const small = 11 * ratio;
    const big = 13 * ratio;
    const pad = 9 * ratio;
    const w = Math.max(card.width(TITLES[cell]) * small, kind ? 0 : 150 * ratio) + 2 * pad;
    const h = (kind ? 16 : 78) * ratio + 2 * pad;
    // Above the cell, inside the canvas.
    const x = Math.max(6 * ratio, Math.min(width - w - 6 * ratio, (anchor[0] * 0.5 + 0.5) * width - w / 2));
    const y = Math.max(6 * ratio, Math.min(height - h - 6 * ratio, (anchor[1] * 0.5 + 0.5) * height + 14 * ratio));

    card.panel(x, y, 0, 0, 0, w, h, 8 * ratio, c.surface, 0.95, true);
    card.text(TITLES[cell], x + pad, y + h - pad - small * 0.8, 0, small, c.muted, 0, -0.1, 1);

    if (kind) {
      return;
    }

    const values = session.q[cell];
    const best = maxValue(values);
    const cx = x + w / 2;
    const cy = y + pad + 30 * ratio;

    for (let a = 0; a < 4; a++) {
      const ax = cx + SPOTS[2 * a] * ratio;
      const ay = cy + SPOTS[2 * a + 1] * ratio;

      card.text(a === 0 ? '↑' : a === 1 ? '→' : a === 2 ? '↓' : '←', ax - 8 * ratio, ay, 0, big, c.muted, 1, -0.36, 1);
      card.number(values[a], 2, ax - 5 * ratio, ay, 0, big, values[a] === best && best !== 0 ? c.accent : c.cardInk, 0, -0.36, 1);
    }
  }

  // The cell whose column the ray meets first (slab test against each column's box), or -1.
  function pick(origin, direction) {
    let best = -1;
    let nearest = Infinity;

    for (let s = 0; s < CELLS; s++) {
      lo[0] = cellX(s) - HALF; lo[1] = BOTTOM; lo[2] = cellZ(s) - HALF;
      hi[0] = cellX(s) + HALF; hi[1] = heights[s]; hi[2] = cellZ(s) + HALF;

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

  function post(now) {
    const { history, outcomes, last } = session;
    let first = history.xs.length;

    while (first > 0 && history.xs[first - 1] > sent) {
      first -= 1;
    }

    engine.send({
      type: 'state',
      episode: session.episode,
      moves: session.moves,
      goal: outcomes.goal,
      pit: outcomes.pit,
      timeout: outcomes.timeout,
      last: last ? { ...last } : null,
      xs: history.xs.slice(first),
      ys: history.ys.slice(first),
      cleared,
      q: q.slice(),
    });

    sent = history.xs.length ? history.xs[history.xs.length - 1] : 0;
    cleared = false;
    stateDirty = false;
    lastPost = now;
  }

  // After moves: the agent hops (at the speeds where a hop can be seen; faster, it is simply where it is).
  function moved(steps) {
    const rate = MOVES_PER_SECOND[session.params.speed - 1];

    if (steps === 1 && rate <= 15 && !engine.still) {
      agent.from = agent.respawn ? START : agent.to;
      agent.to = session.last.next;
      agent.t = 0;
      agent.duration = Math.min(0.3, 0.8 / rate);
      agent.respawn = session.ended;
      agent.vanish = 0;
      agent.appear = 1;

      if (session.ended && (session.last.next === GOAL || session.last.next === PIT)) {
        ring.cell = session.last.next;
        ring.t = -agent.duration / 0.75;
      }
    } else if (steps > 0) {
      agent.from = session.state;
      agent.to = session.state;
      agent.t = 1;
      agent.respawn = false;
      agent.vanish = 0;
      agent.appear = 1;
    }

    targets(false);
    stateDirty = true;
  }

  targets(true);
  theme();

  return {
    gpu() {
      const columnBuffer = createBuffer(gl, gl.ARRAY_BUFFER, columns.byteLength, gl.DYNAMIC_DRAW);
      const trailBuffer = createBuffer(gl, gl.ARRAY_BUFFER, trail.byteLength, gl.DYNAMIC_DRAW);
      const quad = {
        positions: new Float32Array([-1, 0, -1, 1, 0, -1, -1, 0, 1, 1, 0, 1]),
        normals: new Float32Array([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0]),
        indices: new Uint16Array([0, 2, 1, 1, 2, 3]),
      };

      gpu = {
        columnBuffer,
        columns: createMesh(gl, roundedBox(HALF, 0, HALF, BEVEL, 4, true), {
          buffer: columnBuffer,
          stride: 48,
          attributes: [{ location: 3, size: 4, offset: 0 }, { location: 4, size: 4, offset: 16 }, { location: 5, size: 4, offset: 32 }],
        }),
        column: engine.program({ vertex: COLUMN_VERTEX, fragment: COLUMN_FRAGMENT, shadow: true }),
        trailBuffer,
        trail: createVertexArray(gl, [{ buffer: trailBuffer, location: 0, size: 4 }]),
        trailProgram: engine.program({ vertex: TRAIL_VERTEX, fragment: TRAIL_FRAGMENT }),
        trailCount: 0,
        ring: createMesh(gl, quad),
        ringProgram: engine.program({ vertex: RING_VERTEX, fragment: RING_FRAGMENT }),
      };
      arrows.gpu();
      body.gpu();
      columnsDirty = true;
      changed = true;
      quadrant = -1;
    },
    theme() {
      theme();
    },
    motion() {
      changed = true;
    },
    message(message) {
      switch (message.type) {
        case 'params':
          Object.assign(session.params, message.params);
          break;
        case 'run':
          running = message.running;
          session.budget = 0;
          break;
        case 'step':
          running = false;
          session.move();
          moved(1);
          break;
        case 'reset':
          running = false;
          session.reset();
          agent.from = START;
          agent.to = START;
          agent.t = 1;
          agent.respawn = false;
          agent.vanish = 0;
          agent.appear = 1;
          cleared = true;
          sent = 0;
          targets(false);
          stateDirty = true;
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
    update(dt, time) {
      const now = time * 1000;

      if (running) {
        const steps = session.advance(dt * 1000);

        if (steps) {
          moved(steps);
        }
      }

      const moving = settle(dt);
      const hopping = writeAgent(dt);

      if (ring.t < 1) {
        ring.t = engine.still ? 1 : ring.t + dt / 0.75;
      }

      // The numbers show where a cell is large enough on the screen to read them.
      const cam = engine.camera;
      const perUnit = engine.height / 2 / Math.tan(cam.fov / 2) / cam.distance;
      const wantLabels = perUnit >= LABEL_MIN ? 1 : 0;
      const before = labelsAlpha;

      labelsAlpha = engine.still ? wantLabels : damp(labelsAlpha, wantLabels, 10, dt);

      // The text on the tops turns by quarter turns to face the camera.
      const turn = ((Math.round(cam.azimuth / (Math.PI / 2)) % 4) + 4) % 4;

      if (turn !== quadrant) {
        const a = turn * (Math.PI / 2);

        quadrant = turn;
        labelDraw.right[0] = Math.cos(a); labelDraw.right[2] = -Math.sin(a);
        labelDraw.up[0] = -Math.sin(a); labelDraw.up[2] = -Math.cos(a);
        changed = true;
      }

      if (changed || moving || hopping || Math.abs(before - labelsAlpha) > 1e-4) {
        writeColumns();
        writeArrows();
        writeLabels();

        if (gpu) {
          gpu.trailCount = writeTrail();
        }

        engine.shadowsMoved();
      }

      engine.light(0, cellX(GOAL), top(10) + 0.45, cellZ(GOAL), 3.2, c.goalLight[0], c.goalLight[1], c.goalLight[2]);
      engine.light(1, cellX(PIT), top(-10) + 0.3, cellZ(PIT), 2.4, c.pitLight[0], c.pitLight[1], c.pitLight[2]);
      engine.light(2, agent.x, agent.y, agent.z, 2.2, engine.dark ? 1.6 : 0, engine.dark ? 1.5 : 0, engine.dark ? 1.4 : 0);

      if (stateDirty && (!running || now - lastPost >= POST_EVERY)) {
        post(now);
      }

      changed = false;

      return running || moving || hopping || ring.t < 1 || Math.abs(labelsAlpha - wantLabels) > 1e-4 || stateDirty;
    },
    draw(pass) {
      if (!gpu) {
        return;
      }

      const shadow = pass === 'shadow';
      const entry = shadow ? gpu.column.shadow : gpu.column.color;

      if (columnsDirty) {
        gl.bindBuffer(gl.ARRAY_BUFFER, gpu.columnBuffer);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, columns);
        columnsDirty = false;
      }

      gl.useProgram(entry.program);

      if (!shadow) {
        const u = entry.uniforms;

        gl.uniform3fv(u.uNeutral, c.neutral);
        gl.uniform3fv(u.uNegative, c.negative);
        gl.uniform3fv(u.uPositive, c.positive);
        gl.uniform3fv(u.uWall, c.wall);
        gl.uniform3fv(u.uHighlight, c.highlight);
        gl.uniform2fv(u.uGlow, c.glow);
      }

      drawMesh(gl, gpu.columns, CELLS);
      arrows.draw(pass);
      body.draw(pass);

      if (shadow) {
        return;
      }

      labels.draw(labelDraw);
      side.draw(sideDraw);

      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.depthMask(false);

      if (gpu.trailCount > 1) {
        const trailEntry = gpu.trailProgram.color;

        gl.bindBuffer(gl.ARRAY_BUFFER, gpu.trailBuffer);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, trail, 0, gpu.trailCount * 8);
        gl.useProgram(trailEntry.program);
        gl.uniform4fv(trailEntry.uniforms.uColor, c.trail);
        gl.bindVertexArray(gpu.trail);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, gpu.trailCount * 2);
      }

      if (ring.t > 0 && ring.t < 1 && ring.cell >= 0) {
        const ringEntry = gpu.ringProgram.color;
        const color = ring.cell === GOAL ? c.goalRing : c.pitRing;

        gl.useProgram(ringEntry.program);
        gl.uniform4f(ringEntry.uniforms.uCenter, cellX(ring.cell), heights[ring.cell] + 0.012, cellZ(ring.cell), 0.12 + ring.t * 0.85);
        gl.uniform4f(ringEntry.uniforms.uColor, color[0], color[1], color[2], 1 - ring.t);
        drawMesh(gl, gpu.ring);
      }

      gl.depthMask(true);
      gl.disable(gl.BLEND);
    },
    overlay(width, height) {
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
