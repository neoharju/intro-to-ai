// Search in 3D (Week 1): the grid as a board of tiles on a plinth, searched by BFS, DFS, Dijkstra, greedy best-first or
// A* (search-core.js, the same code as the 2D figure) at the speed of the figure's slider. A tile rises when the search
// takes it from node_list and takes the colour of its place in the order (the 2D figure's ramp: bluer = later), and
// for a moment it glows, so that a wave runs over the board behind the search: a ring that spreads evenly for
// breadth-first search, a single deep probe for depth-first search, a beam towards the goal for A*. The tiles in
// node_list, the frontier, are lifted a little and edged in yellow at the rim of the explored region; walls stand as
// walls, mud is sunk and hatched, the start and the goal are pedestals with their letters, and the path found is a lit
// tube that grows from the start to the goal. Where the tiles are large enough on the screen they carry their numbers
// (the order of a visited tile, and on the frontier the value that the priority queue sorts by), and a card gives
// every number of the cell under the pointer or with the keyboard's focus.
//
// The board is drawn on as in 2D: a press on a tile paints it with the figure's tool (wall, mud, erase), a press on S
// or G drags it, and a press beside the board turns the view (engine.js, held()). After a finished search, an edit
// runs the search again at once, as in 2D.
//
// The scene starts with the page's grid (init: cells, start, goal, algorithm, speed, tool, ramp, epoch, the cell with
// the keyboard's focus) and where the search is (visits, ended, running): at its beginning, or, in the place of a scene
// that failed, where that one was.
//
// Messages from the figure: restart { cells, start, goal, algorithm, edit, epoch } (every restart that the page asks
// for carries its grid: a reset, a new algorithm, a new map, an edit with the keyboard), speed { value }, tool { value },
// run { running }, step, focus { cell }, ramp { colors }.
// To the figure: state { expanded, list, ended, found, moves, cost, cleared, epoch }, running { running },
// grid { cells, start, goal, epoch } (after an edit on the board), over { what } (what a press would do there). The
// epoch counts the page's restarts, so that the page can tell what was sent before its latest one.
import { COLS, MUD, MUD_COST, ROWS, STEPS_PER_SECOND, WALL, createSearch, ordinalSuffix } from '../../search-core';
import { roundedBox, sphere } from '../geometry';
import { createBuffer, createMesh, drawMesh, upload } from '../gpu';
import { damp, linearRgb, luminance, project, scaled, srgbRgb } from '../math';
import { sceneColor } from '../environment';
import { createProps } from '../props';

const CELLS = COLS * ROWS;
// Half the side of a tile: the gaps between the tiles are the grid's lines.
const HALF = 0.455;
const BEVEL = 0.06;
// The plinth: its top (where the tiles stand), its thickness and its border around the tiles.
const BASE = 0;
const PLINTH = 0.28;
const MARGIN = 0.36;
// The heights of the tiles' tops: a free tile, a tile of mud (sunk), how much a tile in node_list is lifted and a
// visited one rises, a wall, and the pedestals of the start and the goal, which the path's tube runs into.
const FREE_TOP = 0.12;
const MUD_TOP = 0.06;
const LIFT = 0.05;
const RISE = 0.22;
const WALL_TOP = 0.72;
const END_TOP = 0.56;
const TUBE = 0.105;
const TUBE_Y = FREE_TOP + RISE + TUBE + 0.012;
// The path grows from the start to the goal in this many seconds (the 2D figure's 700 ms).
const GROW = 0.7;
// The glow of a tile just taken from node_list lasts about this many visits, so that it marks the front of the
// search at any speed (between FLASH_MIN and FLASH_MAX per second as its rate of decay).
const FLASH_VISITS = 14;
const FLASH_MIN = 1.2;
const FLASH_MAX = 9;
// The tiles' spring: a visited tile pops up a little past its height and settles.
const STIFF = 320;
const DAMPING = 18;
// A touch on a tile waits this long (ms) before it paints: a second finger in that time makes it a pinch.
const TOUCH_WAIT = 110;
const POST_EVERY = 50;
// The numbers show on the tiles from this many CSS pixels a cell.
const LABEL_MIN = 26;

const cellX = s => (s % COLS) - (COLS - 1) / 2;
const cellZ = s => Math.floor(s / COLS) - (ROWS - 1) / 2;
// A number for GLSL, always with a decimal point.
const glsl = v => (Number.isInteger(v) ? v.toFixed(1) : String(v));

const EDGE_X = COLS / 2 + MARGIN;
const EDGE_Z = ROWS / 2 + MARGIN;

// The board is wide: a phone sees it more from above, so that its cells are as large as the width allows.
export function camera(width) {
  const narrow = width < 560;

  return {
    target: [0, 0.2, 0],
    points: [
      [-EDGE_X, BASE - PLINTH, -EDGE_Z], [EDGE_X, BASE - PLINTH, -EDGE_Z], [-EDGE_X, BASE - PLINTH, EDGE_Z], [EDGE_X, BASE - PLINTH, EDGE_Z],
      [-EDGE_X, WALL_TOP, -EDGE_Z], [EDGE_X, WALL_TOP, -EDGE_Z], [-EDGE_X, END_TOP, EDGE_Z], [EDGE_X, END_TOP, EDGE_Z],
    ],
    margin: narrow ? 0.99 : 0.97,
    azimuth: narrow ? 0 : -0.12,
    elevation: narrow ? 1.16 : 1.0,
    minElevation: 0.3,
    sway: 0.05,
    period: 32,
  };
}

const TILE_VERTEX = `
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 3) in vec4 aCell;
layout(location = 4) in vec4 aSearch;
layout(location = 5) in vec4 aState;
out vec3 vWorld;
out vec3 vNormal;
out vec2 vLocal;
flat out vec4 vCell;
flat out vec4 vSearch;
flat out vec4 vState;

void main() {
  // The template's top half goes to the tile's top and its bottom half into the plinth (geometry.js, stretch).
  float y = aPosition.y > 0.0 ? aCell.z - ${glsl(BEVEL)} + (aPosition.y - 1e-4) : ${glsl(BASE - 0.04 + BEVEL)} + (aPosition.y + 1e-4);
  vec3 world = vec3(aCell.x + aPosition.x, y, aCell.y + aPosition.z);

  vWorld = world;
  vNormal = aNormal;
  vLocal = aPosition.xz;
  vCell = aCell;
  vSearch = aSearch;
  vState = aState;
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(world, 1.0);
#else
  gl_Position = uViewProj * vec4(world, 1.0);
#endif
}
`;

// aCell: x, z, the height of the top, the terrain (0 free, 1 wall, 2 mud); aSearch: the order of the visit (-1 for
// none), in node_list, the glow of a fresh visit, visited; aState: under the pointer or the focus, start (1) or goal
// (2), the node taken last.
const TILE_FRAGMENT = `
in vec3 vWorld;
in vec3 vNormal;
in vec2 vLocal;
flat in vec4 vCell;
flat in vec4 vSearch;
flat in vec4 vState;
uniform vec3 uRamp[16];
uniform vec3 uFree;
uniform vec3 uWall;
uniform vec3 uMud;
uniform vec3 uHatch;
uniform vec3 uFrontier;
uniform vec3 uStart;
uniform vec3 uGoal;
uniform vec3 uInk;
uniform vec3 uHighlight;
uniform vec3 uFlash;
// x: how much node_list glows, y: how much the start and the goal glow, z: how much of the frontier's yellow a fresh
// visit keeps.
uniform vec3 uGlow;
uniform float uExpanded;

// The 2D figure's ramp for the order of the visits (sRGB, from the page), as linear albedo.
vec3 ramp(float t) {
  float x = clamp(t, 0.0, 1.0) * 15.0;
  float i = min(floor(x), 14.0);
  int k = int(i);

  return toLinear(mix(uRamp[k], uRamp[k + 1], x - i));
}

// 1 between a and b of d (the distance from the centre of a top towards its border), antialiased.
float band(float d, float a, float b) {
  float w = max(fwidth(d), 1e-4);

  return smoothstep(a - w, a + w, d) * (1.0 - smoothstep(b - w, b + w, d));
}

void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);
  float onTop = smoothstep(0.55, 0.92, n.y);
  int kind = int(vCell.w + 0.5);
  int endpoint = int(vState.y + 0.5);
  float edge = max(abs(vLocal.x), abs(vLocal.y));
  float lift = clamp((vWorld.y - ${glsl(BASE)}) / 0.25, 0.0, 1.0);
  Material m;

  m.albedo = uFree;
  m.roughness = 0.46;
  m.metalness = 0.0;
  m.emissive = vec3(0.0);
  // The tiles shade each other towards the plinth.
  m.ao = mix(mix(0.45, 1.0, sqrt(lift)), 1.0, onTop);

  if (kind == 1) {
    m.albedo = uWall;
    m.roughness = 0.78;
  } else if (kind == 2) {
    // Mud: hatched like the 2D figure's, and wet on its top.
    float u = (vWorld.x - vWorld.z) * 3.4;
    float w = max(fwidth(u), 1e-4);
    float stripe = smoothstep(0.38 - w, 0.38 + w, fract(u)) * (1.0 - smoothstep(0.62 - w, 0.62 + w, fract(u)));

    m.albedo = mix(uMud, uHatch, stripe * mix(0.55, 1.0, onTop));
    m.roughness = mix(0.7, 0.3, onTop);
  }

  if (kind != 1 && vSearch.w > 0.0) {
    // Over mud at three quarters, so that its hatch shows through, as in the 2D figure.
    m.albedo = mix(m.albedo, ramp(vSearch.x / max(1.0, uExpanded - 1.0)), vSearch.w * (kind == 2 ? 0.75 : 1.0));
  }

  // A fresh visit leaves node_list in the frontier's colour and cools to the colour of its order.
  m.albedo = mix(m.albedo, uFrontier, vSearch.z * uGlow.z);
  m.emissive += uFlash * vSearch.z * mix(0.55, 1.0, onTop);

  // node_list: a yellow border round the top, as in the 2D figure, glowing on the dark board.
  float border = (band(edge, ${glsl(HALF - 0.13)}, 1.0) * onTop + (1.0 - onTop) * 0.4) * vSearch.y;

  m.albedo = mix(m.albedo, uFrontier, border);
  m.emissive += uFrontier * uGlow.x * border;

  if (endpoint > 0) {
    vec3 c = endpoint == 1 ? uStart : uGoal;

    m.albedo = c;
    m.roughness = 0.34;
    m.emissive = c * uGlow.y * mix(0.35, 1.0, onTop);
  }

  // The node taken from node_list last: an ink frame on its top, the 2D figure's.
  m.albedo = mix(m.albedo, uInk, vState.z * band(edge, ${glsl(HALF - 0.12)}, ${glsl(HALF - 0.055)}) * onTop);
  // The cell under the pointer or with the keyboard's focus: a glowing rim round its top.
  m.emissive += uHighlight * vState.x * (smoothstep(${glsl(HALF - 0.12)}, ${glsl(HALF - 0.01)}, edge) * onTop + (1.0 - onTop) * 0.18);

  writeColor(shade(m, vWorld, n, v, shadowAt(vWorld, n)), 1.0);
}
`;

// An open cylinder of radius 1 along z, from -0.5 to 0.5: a straight piece of the path's tube.
function cylinder(segments) {
  const positions = [];
  const normals = [];
  const indices = [];

  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * 2 * Math.PI;
    const x = Math.cos(a);
    const y = Math.sin(a);

    positions.push(x, y, -0.5, x, y, 0.5);
    normals.push(x, y, 0, x, y, 0);
  }

  for (let i = 0; i < segments; i++) {
    const k = 2 * i;

    indices.push(k, k + 2, k + 1, k + 1, k + 2, k + 3);
  }

  return { positions: new Float32Array(positions), normals: new Float32Array(normals), indices: new Uint16Array(indices), extra: null };
}

export default function createSearchScene(engine, init) {
  const { gl } = engine;
  const grid = { cols: COLS, rows: ROWS, cells: Uint8Array.from(init.cells) };
  const tiles = new Float32Array(CELLS * 12);
  const top = new Float32Array(CELLS);
  const velocity = new Float32Array(CELLS);
  const goalTop = new Float32Array(CELLS);
  const visited = new Float32Array(CELLS);
  const goalVisited = new Float32Array(CELLS);
  const frontier = new Float32Array(CELLS);
  const goalFrontier = new Float32Array(CELLS);
  const highlight = new Float32Array(CELLS);
  const marked = new Float32Array(CELLS);
  // When each cell was taken from node_list (scene seconds), for its glow.
  const fresh = new Float64Array(CELLS).fill(-1e9);
  const ramp = new Float32Array(48);
  const point = new Float32Array(4);
  const lo = new Float32Array(3);
  const hi = new Float32Array(3);
  const c = {
    free: new Float32Array(3), plinth: new Float32Array(3), wall: new Float32Array(3), mud: new Float32Array(3),
    hatch: new Float32Array(3), frontier: new Float32Array(3), start: new Float32Array(3), goal: new Float32Array(3),
    ink: new Float32Array(3), path: new Float32Array(3), highlight: new Float32Array(3), flash: new Float32Array(3),
    glow: new Float32Array(3), lights: new Float32Array(9), inkText: new Float32Array(3), white: new Float32Array(3),
    onStart: new Float32Array(3), onGoal: new Float32Array(3),
    surface: new Float32Array(3), line: new Float32Array(3), cardInk: new Float32Array(3), muted: new Float32Array(3),
    accent: new Float32Array(3),
  };
  const labelDraw = { world: true, right: new Float32Array(3), up: new Float32Array(3), halo: new Float32Array(4), haloWidth: 0 };
  const cardDraw = { world: false, pixels: true, screenWidth: 1, screenHeight: 1, halo: new Float32Array(4), haloWidth: 0 };
  const plinth = createProps(engine, roundedBox(EDGE_X, PLINTH / 2, EDGE_Z, 0.16, 4), 1);
  const tube = createProps(engine, cylinder(18), CELLS);
  const joints = createProps(engine, sphere(1, 22, 12), CELLS);
  const labels = engine.text.batch(1200);
  const card = engine.text.batch(140);
  let start = init.start;
  let goal = init.goal;
  let algorithm = init.algorithm;
  let speed = init.speed;
  let tool = init.tool;
  let epoch = init.epoch;
  let search = null;
  let current = -1;
  let pathProgress = 0;
  let budget = 0;
  let running = init.running;
  let clock = 0;
  let lastVisit = -1e9;
  let changed = true;
  let tilesDirty = true;
  let stateDirty = true;
  let cleared = false;
  let lastPost = -Infinity;
  let labelsAlpha = 0;
  let quadrant = -1;
  let hovered = -1;
  let focused = init.focused;
  let over = '';
  // A press on the board: what it does ('paint', 'start', 'goal'), and a touch's tile that waits for a pinch.
  let hold = null;
  let pending = -1;
  let pendingAt = 0;
  // The card's cell and its name, made again when the cell or the grid (its version) changes.
  let version = 0;
  let cardCell = -1;
  let cardVersion = -1;
  let cardTitle = '';
  let head = null;
  let gpu = null;

  engine.floor.height = BASE - PLINTH;
  engine.floor.footprint = [0, 0, EDGE_X, EDGE_Z];
  engine.floor.contact = 0.42;
  engine.floor.reach = 0.35;
  engine.floor.pool = 9;
  engine.floor.shadowReach = 1.5;
  engine.bounds.center = [0, 0.15, 0];
  engine.bounds.radius = Math.hypot(EDGE_X, EDGE_Z) + 0.2;
  engine.lightCount = 3;

  // The heights and states that the tiles move to, from the grid and the search.
  function targets() {
    const order = search ? search.order : null;
    const inList = search ? search.inList : null;

    for (let s = 0; s < CELLS; s++) {
      const kind = grid.cells[s];
      const isVisited = order !== null && order[s] >= 0;
      const isFrontier = inList !== null && inList[s] > 0 && !isVisited;

      goalVisited[s] = isVisited ? 1 : 0;
      goalFrontier[s] = isFrontier ? 1 : 0;

      if (s === start || s === goal) {
        goalTop[s] = END_TOP;
      } else if (kind === WALL) {
        goalTop[s] = WALL_TOP;
      } else {
        goalTop[s] = (kind === MUD ? MUD_TOP : FREE_TOP) + (isVisited ? RISE : isFrontier ? LIFT : 0);
      }
    }

    changed = true;
  }

  // Moves the tiles on towards their goals; true while any still moves.
  function settle(dt) {
    const still = engine.still;
    const steps = Math.min(8, Math.ceil(dt * 120));
    const h = dt / Math.max(1, steps);
    const live = search && !search.result;
    let moving = false;

    for (let s = 0; s < CELLS; s++) {
      const lit = s === hovered || s === focused ? 1 : 0;
      const last = live && s === current ? 1 : 0;
      let x = top[s];
      let v = velocity[s];
      const g = goalTop[s];

      if (still || (Math.abs(x - g) < 1e-4 && Math.abs(v) < 1e-3)) {
        x = g;
        v = 0;
      } else {
        for (let k = 0; k < steps; k++) {
          v += (STIFF * (g - x) - DAMPING * v) * h;
          x += v * h;
        }

        moving = true;
      }

      top[s] = x;
      velocity[s] = v;
      visited[s] = still ? goalVisited[s] : damp(visited[s], goalVisited[s], 12, dt);
      frontier[s] = still ? goalFrontier[s] : damp(frontier[s], goalFrontier[s], 14, dt);
      highlight[s] = still ? lit : damp(highlight[s], lit, 14, dt);
      marked[s] = still ? last : damp(marked[s], last, 18, dt);
      moving = moving || Math.abs(visited[s] - goalVisited[s]) > 1e-3 || Math.abs(frontier[s] - goalFrontier[s]) > 1e-3
        || Math.abs(highlight[s] - lit) > 1e-3 || Math.abs(marked[s] - last) > 1e-3;
    }

    return moving;
  }

  // How fast a fresh visit's glow fades at the figure's speed (per second).
  function fading() {
    return Math.min(FLASH_MAX, Math.max(FLASH_MIN, STEPS_PER_SECOND[speed - 1] / FLASH_VISITS));
  }

  function writeTiles() {
    const still = engine.still;
    const order = search ? search.order : null;
    const rate = fading();

    for (let s = 0; s < CELLS; s++) {
      const o = 12 * s;
      const glow = still ? 0 : Math.exp(-(clock - fresh[s]) * rate);

      tiles[o] = cellX(s);
      tiles[o + 1] = cellZ(s);
      tiles[o + 2] = top[s];
      tiles[o + 3] = grid.cells[s];
      tiles[o + 4] = order !== null ? order[s] : -1;
      tiles[o + 5] = frontier[s];
      tiles[o + 6] = glow > 0.004 ? glow : 0;
      tiles[o + 7] = visited[s];
      tiles[o + 8] = highlight[s];
      tiles[o + 9] = s === start ? 1 : s === goal ? 2 : 0;
      tiles[o + 10] = marked[s];
    }

    tilesDirty = true;
  }

  // The path found, as a tube from the start's pedestal to the goal's: a straight piece for each move and a ball at
  // each turn, grown as far as the path has been drawn; and the bright head of a path still growing.
  function writePath() {
    const result = search && search.result;
    let pieces = 0;
    let balls = 0;

    head = null;

    if (result && result.found && pathProgress > 0) {
      const { path } = result;
      const moves = path.length - 1;
      const reach = moves * pathProgress;
      const glow = engine.dark ? 2.4 : 0.28;
      const [r, g, b] = c.path;

      for (let i = 0; i < moves && i < reach; i++) {
        const share = Math.min(1, reach - i);
        let x0 = cellX(path[i]);
        let z0 = cellZ(path[i]);
        let x1 = cellX(path[i + 1]);
        let z1 = cellZ(path[i + 1]);
        const dx = Math.sign(x1 - x0);
        const dz = Math.sign(z1 - z0);

        // The ends start and stop at the pedestals' sides.
        if (i === 0) {
          x0 += dx * HALF;
          z0 += dz * HALF;
        }

        if (i === moves - 1) {
          x1 -= dx * HALF;
          z1 -= dz * HALF;
        }

        const xe = x0 + (x1 - x0) * share;
        const ze = z0 + (z1 - z0) * share;
        const length = Math.abs(xe - x0) + Math.abs(ze - z0);

        tube.set(pieces, (x0 + xe) / 2, TUBE_Y, (z0 + ze) / 2, dx ? Math.PI / 2 : 0, TUBE, TUBE, length, glow, r, g, b, 0.3);
        pieces += 1;

        if (share >= 1 && i < moves - 1) {
          joints.set(balls, x1, TUBE_Y, z1, 0, TUBE, TUBE, TUBE, glow, r, g, b, 0.3);
          balls += 1;
        } else if (share < 1) {
          head = [xe, ze];
          joints.set(balls, xe, TUBE_Y, ze, 0, TUBE * 1.35, TUBE * 1.35, TUBE * 1.35, glow * 1.8, r, g, b, 0.25);
          balls += 1;
        }
      }
    }

    tube.count = pieces;
    joints.count = balls;
  }

  // The colour of the numbers on a visited tile, white or ink, as textOn() of viz/lib.js chooses on its colour.
  function onRamp(order, expanded) {
    const x = Math.min(1, order / Math.max(1, expanded - 1)) * 15;
    const i = Math.min(14, Math.floor(x));
    const f = x - i;
    const k = 3 * i;

    return luminance(ramp[k] + (ramp[k + 3] - ramp[k]) * f, ramp[k + 1] + (ramp[k + 4] - ramp[k + 1]) * f,
      ramp[k + 2] + (ramp[k + 5] - ramp[k + 2]) * f) > 0.25 ? c.inkText : c.white;
  }

  // What a priority queue sorts a node by: the path cost (Dijkstra), h (greedy) or both (A*); -1 for BFS and DFS.
  function sortKey(s) {
    if (algorithm === 'dijkstra') {
      return search.seen[s];
    }

    if (algorithm === 'greedy') {
      return search.h(s);
    }

    return algorithm === 'astar' ? search.seen[s] + search.h(s) : -1;
  }

  // The letters of the start and the goal, and where the tiles are large enough, the order of each visited tile and
  // on the frontier what the queue sorts by.
  function writeLabels() {
    labels.clear();
    labels.text('S', cellX(start), top[start] + 0.004, cellZ(start), 0.62, c.onStart, 0.5, -0.36, 1);
    labels.text('G', cellX(goal), top[goal] + 0.004, cellZ(goal), 0.62, c.onGoal, 0.5, -0.36, 1);

    if (!search || labelsAlpha < 0.01) {
      return;
    }

    const { order, inList } = search;
    const expanded = search.expanded;
    const free = engine.dark ? c.white : c.inkText;

    for (let s = 0; s < CELLS; s++) {
      if (s === start || s === goal || grid.cells[s] === WALL) {
        continue;
      }

      if (order[s] >= 0) {
        const n = order[s] + 1;

        labels.number(n, 0, cellX(s), top[s] + 0.004, cellZ(s), n >= 100 ? 0.25 : 0.3, onRamp(order[s], expanded), 0.5, -0.36,
          labelsAlpha * visited[s]);
      } else if (inList[s] > 0) {
        const key = sortKey(s);

        if (key >= 0) {
          labels.number(key, 0, cellX(s), top[s] + 0.004, cellZ(s), key >= 100 ? 0.25 : 0.3, free, 0.5, -0.36, labelsAlpha * frontier[s]);
        }
      }
    }
  }

  // The name of a cell in its card.
  function titleOf(s) {
    const place = `Row ${Math.floor(s / COLS) + 1}, column ${(s % COLS) + 1}`;
    const kind = grid.cells[s];

    if (kind === WALL) {
      return `${place} · wall`;
    }

    return `${place}${s === start ? ' · start' : s === goal ? ' · goal' : ''}${kind === MUD ? ` · mud, a move into it costs ${MUD_COST}` : ''}`;
  }

  // The card of a cell: its name; whether the search has visited it (and when) or holds it in node_list; its path
  // cost, its h and, for A*, their sum, with what the queue sorts by in the accent colour.
  function writeCard(width, height) {
    const cell = focused >= 0 ? focused : hovered;

    card.clear();

    if (cell < 0 || hold) {
      return;
    }

    if (cell !== cardCell || version !== cardVersion) {
      cardCell = cell;
      cardVersion = version;
      cardTitle = titleOf(cell);
    }

    const anchor = project(point, engine.camera.viewProj, cellX(cell), top[cell] + 0.12, cellZ(cell));

    if (anchor[3] <= 0) {
      return;
    }

    const ratio = engine.ratio;
    const small = 11 * ratio;
    const big = 12.5 * ratio;
    const pad = 9 * ratio;
    const gap = 18 * ratio;
    const lines = grid.cells[cell] === WALL ? 0 : 2;
    const w = Math.max(card.width(cardTitle) * small, lines ? 196 * ratio : 0) + 2 * pad;
    const h = small + lines * gap + 2 * pad;
    const x = Math.max(6 * ratio, Math.min(width - w - 6 * ratio, (anchor[0] * 0.5 + 0.5) * width - w / 2));
    const y = Math.max(6 * ratio, Math.min(height - h - 6 * ratio, (anchor[1] * 0.5 + 0.5) * height + 16 * ratio));
    let line = y + h - pad - small * 0.8;

    card.panel(x, y, 0, 0, 0, w, h, 8 * ratio, c.surface, 0.95, true);
    card.text(cardTitle, x + pad, line, 0, small, c.muted, 0, -0.1, 1);

    if (!lines) {
      return;
    }

    const isVisited = search && search.order[cell] >= 0;
    const inList = search && !isVisited ? search.inList[cell] : 0;
    let pen = x + pad;

    line -= gap;

    if (isVisited) {
      const n = search.order[cell] + 1;

      pen += card.text('Visited ', pen, line, 0, big, c.cardInk, 0, -0.1, 1) * big;
      pen += card.number(n, 0, pen, line, 0, big, c.cardInk, 0, -0.1, 1) * big;
      card.text(ordinalSuffix(n), pen, line, 0, big, c.cardInk, 0, -0.1, 1);
    } else if (inList) {
      pen += card.text('In node_list', pen, line, 0, big, c.cardInk, 0, -0.1, 1) * big;

      if (inList > 1) {
        pen += card.text(' ×', pen, line, 0, big, c.muted, 0, -0.1, 1) * big;
        card.number(inList, 0, pen, line, 0, big, c.muted, 0, -0.1, 1);
      }
    } else {
      card.text('Not visited', pen, line, 0, big, c.cardInk, 0, -0.1, 1);
    }

    const cost = isVisited ? search.cost[cell] : inList ? search.seen[cell] : Infinity;
    const h0 = Math.abs((cell % COLS) - (goal % COLS)) + Math.abs(Math.floor(cell / COLS) - Math.floor(goal / COLS));
    const known = Number.isFinite(cost);

    line -= gap;
    pen = x + pad;

    if (known) {
      pen += card.text('cost ', pen, line, 0, big, c.muted, 0, -0.1, 1) * big;
      pen += card.number(cost, 0, pen, line, 0, big, algorithm === 'dijkstra' ? c.accent : c.cardInk, 0, -0.1, 1) * big;
      pen += card.text('   ', pen, line, 0, big, c.muted, 0, -0.1, 1) * big;
    }

    pen += card.text('h ', pen, line, 0, big, c.muted, 0, -0.1, 1) * big;
    pen += card.number(h0, 0, pen, line, 0, big, algorithm === 'greedy' ? c.accent : c.cardInk, 0, -0.1, 1) * big;

    if (known && algorithm === 'astar') {
      pen += card.text('   cost + h ', pen, line, 0, big, c.muted, 0, -0.1, 1) * big;
      card.number(cost + h0, 0, pen, line, 0, big, c.accent, 0, -0.1, 1);
    }
  }

  function theme() {
    const colors = engine.colors;
    const dark = engine.dark;
    const exposure = engine.studio.exposure;
    const srgb = new Float32Array(3);

    linearRgb(dark ? colors.surface3 : colors.surface, c.free);
    linearRgb(dark ? colors.surface : colors.grid, c.plinth);
    linearRgb(colors.wall, c.wall);
    linearRgb(colors.mud, c.mud);
    linearRgb(colors.mudHatch, c.hatch);
    linearRgb(colors.yellow, c.frontier);
    linearRgb(colors.blue, c.start);
    linearRgb(colors.violet, c.goal);
    linearRgb(colors.ink, c.ink);
    linearRgb(colors.orange, c.path);
    // The rim under the pointer: violet light (yellow, as in Q-learning, would read as node_list here).
    scaled(c.highlight, srgbRgb(colors.violet, srgb), dark ? 3 : 1.4);
    // A fresh visit glows hot white on the dark board; on the light one, where glow would wash out, it keeps the
    // frontier's yellow for a moment instead.
    scaled(c.flash, srgbRgb(dark ? '#fff1cc' : colors.yellow, srgb), dark ? 3.2 : 0.08);
    c.glow[0] = dark ? 1.5 : 0;
    c.glow[1] = dark ? 0.7 : 0.1;
    c.glow[2] = dark ? 0.12 : 0.85;
    // The point lights of the dark theme: the node taken last, the goal and the head of a growing path.
    scaled(c.lights.subarray(0, 3), srgbRgb('#fff4d6', srgb), dark ? 1.4 : 0);
    scaled(c.lights.subarray(3, 6), srgbRgb(colors.violet, srgb), dark ? 1.6 : 0);
    scaled(c.lights.subarray(6, 9), srgbRgb(colors.orange, srgb), dark ? 2.2 : 0);
    // Text in the scene: the colours that the screen should show, through the tone curve backwards.
    sceneColor(colors.ink, exposure).forEach((v, i) => { c.inkText[i] = v; });
    sceneColor(dark ? '#e2e8f0' : '#ffffff', exposure).forEach((v, i) => { c.white[i] = v; });
    // The letters on the pedestals, white or the page's navy, whichever reads on their colour (textOn of viz/lib.js).
    [[colors.blue, c.onStart], [colors.violet, c.onGoal]].forEach(([color, out]) => {
      srgbRgb(color, srgb);
      sceneColor(luminance(srgb[0], srgb[1], srgb[2]) > 0.25 ? colors.surface : '#ffffff', exposure).forEach((v, i) => { out[i] = v; });
    });
    plinth.set(0, 0, BASE - PLINTH / 2, 0, 0, 1, 1, 1, 0, c.plinth[0], c.plinth[1], c.plinth[2], 0.62);
    plinth.count = 1;
    // The card is drawn after tone mapping, in the page's own colours.
    srgbRgb(colors.surface, c.surface);
    srgbRgb(colors.axis, c.line);
    srgbRgb(colors.ink, c.cardInk);
    srgbRgb(colors.muted, c.muted);
    srgbRgb(dark ? colors.yellow : colors.violet, c.accent);
    cardDraw.halo.set(c.line);
    cardDraw.halo[3] = 1;
    changed = true;
  }

  // The 2D figure's ramp (sequential() of viz/lib.js) in 16 steps, as sRGB from 0 to 1.
  function setRamp(values) {
    ramp.set(values);
    changed = true;
  }

  // The cell whose tile the ray meets first (a slab test against each tile's box) or, between the tiles, the cell
  // under the ray at the height of the board; -1 beside the board.
  function pick(origin, direction) {
    let best = -1;
    let nearest = Infinity;

    for (let s = 0; s < CELLS; s++) {
      lo[0] = cellX(s) - HALF; lo[1] = BASE; lo[2] = cellZ(s) - HALF;
      hi[0] = cellX(s) + HALF; hi[1] = top[s]; hi[2] = cellZ(s) + HALF;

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

    return best >= 0 ? best : under(origin, direction);
  }

  // The cell under the ray at the height of the free tiles, or -1.
  function under(origin, direction) {
    if (direction[1] > -1e-6) {
      return -1;
    }

    const t = (FREE_TOP - origin[1]) / direction[1];
    const col = Math.round(origin[0] + t * direction[0] + (COLS - 1) / 2);
    const row = Math.round(origin[2] + t * direction[2] + (ROWS - 1) / 2);

    return col >= 0 && row >= 0 && col < COLS && row < ROWS ? row * COLS + col : -1;
  }

  // Starts over, as restart() of the 2D figure: with `instant` (an edit after a finished search), the same search
  // runs again at once.
  function restart(instant) {
    if (running) {
      running = false;
      engine.send({ type: 'running', running: false });
    }

    budget = 0;
    current = -1;
    pathProgress = 0;
    search = null;

    if (instant) {
      search = createSearch(grid, start, goal, algorithm);
      search.run();
      pathProgress = 1;
    }

    targets();
    stateDirty = true;
  }

  function paint(cell) {
    if (cell < 0 || cell === start || cell === goal || grid.cells[cell] === tool) {
      return false;
    }

    grid.cells[cell] = tool;
    return true;
  }

  // After an edit on the board: the search starts over (at once if it had finished), and the page gets the new grid.
  function edited() {
    version += 1;
    restart(Boolean(search && search.result));
    cleared = true;
    engine.send({ type: 'grid', cells: grid.cells.slice(), start, goal, epoch });
  }

  function flushPending() {
    if (pending >= 0) {
      const cell = pending;

      pending = -1;

      if (paint(cell)) {
        edited();
      }
    }
  }

  // The cell a drag is over: the tile under it, unless the drag would change nothing there (a wall drawn over a wall,
  // S or G over a wall), and then the cell under the pointer at the height of the board, behind it.
  function dragTarget(origin, direction) {
    const cell = pick(origin, direction);

    if (cell >= 0 && (hold === 'paint' ? grid.cells[cell] === tool : grid.cells[cell] === WALL)) {
      return under(origin, direction);
    }

    return cell;
  }

  function post(now) {
    const result = search && search.result;

    engine.send({
      type: 'state',
      expanded: search ? search.expanded : 0,
      list: search ? search.listSize : 1,
      ended: Boolean(result),
      found: Boolean(result && result.found),
      moves: result && result.found ? result.path.length - 1 : 0,
      cost: result && result.found ? result.cost : 0,
      cleared,
      epoch,
    });

    cleared = false;
    stateDirty = false;
    lastPost = now;
  }

  // Moves the search on by dt seconds at the figure's speed; once it has ended, the path grows, and then it stops.
  function advance(dt) {
    if (!search) {
      search = createSearch(grid, start, goal, algorithm);
    }

    if (!search.result) {
      const rate = STEPS_PER_SECOND[speed - 1];

      budget += dt * rate;

      while (budget >= 1 && !search.result) {
        budget -= 1;
        current = search.advance();

        if (current >= 0) {
          // The visits of one frame are spread over it, so that the glow behind the search is smooth at any speed.
          fresh[current] = clock - budget / rate;
          lastVisit = clock;
        }
      }

      if (search.result) {
        pathProgress = engine.still ? 1 : 0;
      }

      targets();
      stateDirty = true;
    } else if (pathProgress < 1) {
      pathProgress = Math.min(1, pathProgress + dt / GROW);
      changed = true;
    }

    if (search.result && pathProgress >= 1) {
      running = false;
      engine.send({ type: 'running', running: false });
    }
  }

  // The search as far as it had come: it is deterministic, so the same grid and the same number of visits give the same
  // state again.
  if (init.ended || init.visits > 0) {
    search = createSearch(grid, start, goal, algorithm);

    while (!search.result && (init.ended || search.expanded < init.visits)) {
      current = search.advance();
    }

    if (search.result) {
      pathProgress = 1;
      running = false;
      engine.send({ type: 'running', running: false });
    }
  }

  setRamp(init.ramp);
  targets();
  top.set(goalTop);
  visited.set(goalVisited);
  frontier.set(goalFrontier);
  theme();

  return {
    drawsFloor: true,
    gpu() {
      const buffer = createBuffer(gl, gl.ARRAY_BUFFER, tiles.byteLength, gl.DYNAMIC_DRAW);

      gpu = {
        buffer,
        tiles: createMesh(gl, roundedBox(HALF, 0, HALF, BEVEL, 3, true), {
          buffer,
          stride: 48,
          attributes: [{ location: 3, size: 4, offset: 0 }, { location: 4, size: 4, offset: 16 }, { location: 5, size: 4, offset: 32 }],
        }),
        program: engine.program({ vertex: TILE_VERTEX, fragment: TILE_FRAGMENT, shadow: true }),
      };
      [plinth, tube, joints].forEach(props => props.gpu());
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
        case 'restart':
          version += 1;
          grid.cells.set(message.cells);
          start = message.start;
          goal = message.goal;
          algorithm = message.algorithm;
          epoch = message.epoch;
          restart(message.edit && Boolean(search && search.result));
          break;
        case 'speed':
          speed = message.value;
          break;
        case 'tool':
          tool = message.value;
          break;
        case 'run':
          running = message.running;
          budget = 0;

          // Running again after a finished search starts a new one (as in 2D).
          if (running && search && search.result) {
            search = null;
            current = -1;
            pathProgress = 0;
            cleared = true;
            targets();
            stateDirty = true;
          }

          break;
        case 'step':
          running = false;

          if (!search) {
            search = createSearch(grid, start, goal, algorithm);
          }

          current = search.advance();

          if (current >= 0) {
            fresh[current] = clock;
            lastVisit = clock;
          }

          if (search.result) {
            pathProgress = 1;
          }

          targets();
          stateDirty = true;
          break;
        case 'focus':
          focused = message.cell;
          break;
        case 'ramp':
          setRamp(message.colors);
          break;
        default:
      }

      changed = true;
    },
    hover(origin, direction) {
      const cell = origin ? pick(origin, direction) : -1;
      const what = cell < 0 ? '' : cell === start || cell === goal ? 'marker' : 'cell';

      if (cell !== hovered) {
        hovered = cell;
        changed = true;
      }

      if (what !== over) {
        over = what;
        engine.send({ type: 'over', what });
      }
    },
    press(origin, direction, pointer) {
      const cell = pick(origin, direction);

      if (cell < 0) {
        return false;
      }

      hold = cell === start ? 'start' : cell === goal ? 'goal' : 'paint';

      if (hold === 'paint') {
        if (pointer === 'touch') {
          pending = cell;
          pendingAt = performance.now();
        } else if (paint(cell)) {
          edited();
        }
      }

      changed = true;
      return true;
    },
    drag(origin, direction) {
      const cell = dragTarget(origin, direction);

      if (cell < 0) {
        return;
      }

      if (hold === 'paint') {
        // A finger that stays on its tile is still waiting for a pinch.
        if (cell === pending && performance.now() - pendingAt < TOUCH_WAIT) {
          return;
        }

        flushPending();

        if (paint(cell)) {
          edited();
        }
      } else if (hold && grid.cells[cell] !== WALL && cell !== start && cell !== goal) {
        if (hold === 'start') {
          start = cell;
        } else {
          goal = cell;
        }

        edited();
      }
    },
    release(cancelled) {
      // A pinch (a second finger) or a cancelled touch paints nothing.
      if (!cancelled) {
        flushPending();
      }

      pending = -1;
      hold = null;
      changed = true;
    },
    update(dt, time) {
      const now = time * 1000;

      clock = time;

      if (pending >= 0 && performance.now() - pendingAt >= TOUCH_WAIT) {
        flushPending();
      }

      if (running) {
        advance(dt);
      }

      const moving = settle(dt);
      const glowing = !engine.still && (clock - lastVisit) * fading() < 5.5;
      const growing = pathProgress > 0 && pathProgress < 1;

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

      if (changed || moving || glowing || Math.abs(before - labelsAlpha) > 1e-4) {
        writeTiles();
        writeLabels();
      }

      if (changed || moving) {
        writePath();
        engine.shadowsMoved();
      }

      const lights = c.lights;
      const live = search && !search.result && current >= 0;
      const at = live ? current : goal;

      engine.light(0, cellX(at), top[at] + 0.9, cellZ(at), 2.6, live ? lights[0] : 0, live ? lights[1] : 0, live ? lights[2] : 0);
      engine.light(1, cellX(goal), END_TOP + 0.55, cellZ(goal), 2.4, lights[3], lights[4], lights[5]);
      engine.light(2, head ? head[0] : 0, TUBE_Y + 0.5, head ? head[1] : 0, 2.4, head ? lights[6] : 0, head ? lights[7] : 0, head ? lights[8] : 0);

      if (stateDirty && (!running || now - lastPost >= POST_EVERY)) {
        post(now);
      }

      changed = false;

      return running || moving || glowing || growing || pending >= 0 || Math.abs(labelsAlpha - wantLabels) > 1e-4 || stateDirty;
    },
    draw(pass) {
      if (!gpu) {
        return;
      }

      const shadow = pass === 'shadow';
      const entry = shadow ? gpu.program.shadow : gpu.program.color;

      if (tilesDirty) {
        upload(gl, gpu.buffer, tiles);
        tilesDirty = false;
      }

      gl.useProgram(entry.program);

      if (!shadow) {
        const u = entry.uniforms;

        gl.uniform3fv(u.uRamp, ramp);
        gl.uniform3fv(u.uFree, c.free);
        gl.uniform3fv(u.uWall, c.wall);
        gl.uniform3fv(u.uMud, c.mud);
        gl.uniform3fv(u.uHatch, c.hatch);
        gl.uniform3fv(u.uFrontier, c.frontier);
        gl.uniform3fv(u.uStart, c.start);
        gl.uniform3fv(u.uGoal, c.goal);
        gl.uniform3fv(u.uInk, c.ink);
        gl.uniform3fv(u.uHighlight, c.highlight);
        gl.uniform3fv(u.uFlash, c.flash);
        gl.uniform3fv(u.uGlow, c.glow);
        gl.uniform1f(u.uExpanded, search ? search.expanded : 0);
      }

      drawMesh(gl, gpu.tiles, CELLS);
      plinth.draw(pass);
      tube.draw(pass);
      joints.draw(pass);

      if (!shadow) {
        engine.drawFloor();
        labels.draw(labelDraw);
      }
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
