// The search figure of Week 1: breadth-first, depth-first, Dijkstra, greedy best-first and A* search on a grid with
// walls and mud. In 3D (viz/gl/scenes/search.js) the grid is a board whose tiles rise as the search visits them,
// searched, drawn on and drawn in the worker of the 3D figures; this module keeps the controls, the read-outs, the
// comparison and a grid of the cells for the keyboard and screen readers. Where WebGL 2 is missing, the same figure is
// drawn in 2D on the page (flat() below), with the same controls.
import {
  COLS, FREE, GOAL, MUD, MUD_COST, ROWS, START, STEPS_PER_SECOND, WALL, createSearch, defaultCells, ordinalSuffix,
} from './search-core';
import {
  COLORS, button, createCanvas, createLoop, el, fmt, frame, legend, onThemeChange, playButton, pointerPosition,
  prefersReducedMotion, segmented, sequential, slider, stat, textOn,
} from './lib';
import { mountScene, proxyLoop, remoteLoop } from './gl/mount';

const ALGORITHMS = [
  { value: 'bfs', label: 'BFS' },
  { value: 'dfs', label: 'DFS' },
  { value: 'dijkstra', label: 'Dijkstra' },
  { value: 'greedy', label: 'Greedy' },
  { value: 'astar', label: 'A*' },
];

const NAMES = {
  bfs: 'Breadth-first search',
  dfs: 'Depth-first search',
  dijkstra: 'Dijkstra',
  greedy: 'Greedy best-first',
  astar: 'A*',
};

const MOVES = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };

// Getters, so that the colours follow the theme (lib.js updates COLORS when it changes).
const COLOR = {
  get free() { return COLORS.surface; },
  get grid() { return COLORS.grid; },
  get wall() { return COLORS.wall; },
  get mud() { return COLORS.mud; },
  get mudHatch() { return COLORS.mudHatch; },
  get frontier() { return COLORS.yellow; },
  get path() { return COLORS.orange; },
  get start() { return COLORS.blue; },
  get goal() { return COLORS.violet; },
};

// The read-outs of a search that has not begun: only the start is in node_list.
const BLANK = { expanded: 0, list: 1, ended: false, found: false, moves: 0, cost: 0 };

const LABEL = `A grid of ${COLS} by ${ROWS} cells in 3D, as a board of tiles: the start S and the goal G are pedestals, walls `
  + 'stand up and mud is sunk and hatched. A tile rises as the search visits it, bluer the later, the tiles in node_list are '
  + 'edged in yellow, and the path found is an orange tube. Press a tile to draw on it with the tool, drag S or G to move '
  + 'them, and drag beside the board, or use the arrow keys, to turn the view; + and − zoom, 0 resets.';

// The ramp of the visited cells (sequential() from 0.1 to 0.52, as the 2D drawing uses it) in 16 steps, as sRGB from
// 0 to 1, for the 3D board's shader.
const ramp = () => Array.from({ length: 16 }, (_, i) => sequential(0.1 + (0.42 * i) / 15).match(/\d+/g).slice(0, 3).map(v => Number(v) / 255)).flat();

export default function mountSearch(figure) {
  const { body } = frame(figure, 'Search on a grid: BFS, DFS, Dijkstra, greedy best-first and A*');
  const grid = { cols: COLS, rows: ROWS, cells: defaultCells() };
  let start = START;
  let goal = GOAL;
  let algorithm = 'astar';
  let tool = WALL;
  let speed = 4;
  let compareVisible = false;
  let scene = null;
  // In 3D: the read-outs of the scene's search; the number of restarts that the page asked for (the scene sends it
  // back, so that a read-out sent before the latest one is ignored); whether the end of the search has been
  // announced; and a copy of the search made from the read-outs for the labels of the cells (a search is
  // deterministic: the same grid and the same number of visits give the same state).
  let shown = BLANK;
  let epoch = 0;
  let announced = false;
  let copy = null;
  let focusedCell = -1;
  // In 2D: the drawing, its search and the path's growth.
  let view = null;
  let search = null;
  let current = -1;
  let pathProgress = 0;
  let budget = 0;
  let layout = { cell: 20, ox: 0, oy: 0 };

  const stage = el('div', { class: 'vz-stage vz-stage--draw' });
  const loop = proxyLoop();

  // --- controls ---
  // A new algorithm starts from an empty grid: it only runs when asked to (Run, Step or Compare all).
  const algorithmControl = segmented(ALGORITHMS, algorithm, value => {
    algorithm = value;
    restart(false);
    status.textContent = `${NAMES[algorithm]}: press Run or Step to start the search.`;
  }, 'Search algorithm');

  const play = playButton(loop, { play: 'Run', pause: 'Pause' });

  const stepButton = button('Step', () => {
    loop.stop();

    if (scene) {
      scene.send({ type: 'step' });
      return;
    }

    if (!search) {
      search = createSearch(grid, start, goal, algorithm);
    }

    current = search.advance();

    if (search.result) {
      pathProgress = 1;
      announce(search.expanded, summary(search.result));
    }

    draw();
  }, { ariaLabel: 'Take the next node from node_list' });

  const resetButton = button('Reset', () => restart(false));

  const speedControl = slider({
    label: 'Speed',
    min: 1,
    max: STEPS_PER_SECOND.length,
    value: speed,
    format: v => `${STEPS_PER_SECOND[v - 1]}/s`,
    onInput: v => {
      speed = v;

      if (scene) {
        scene.send({ type: 'speed', value: v });
      }
    },
    width: '6rem',
  });

  const toolControl = segmented([
    { value: WALL, label: 'Wall' },
    { value: MUD, label: 'Mud' },
    { value: FREE, label: 'Erase' },
  ], tool, value => {
    tool = value;

    if (scene) {
      scene.send({ type: 'tool', value });
    }
  }, 'Drawing tool');

  const clearButton = button('Clear map', () => {
    grid.cells.fill(FREE);
    restart(false);
  });

  const defaultButton = button('Default map', () => {
    grid.cells = defaultCells();
    start = START;
    goal = GOAL;
    restart(false);
  });

  const compareButton = button('Compare all', () => {
    compareVisible = true;
    renderComparison();
  });

  const stats = {
    expanded: stat('Visited'),
    list: stat('In node_list'),
    steps: stat('Path moves'),
    cost: stat('Path cost'),
  };

  const status = el('p', { class: 'vz-note', 'aria-live': 'polite' });
  const comparison = el('div');
  const cells = cellGrid();
  const hint = el('p', { class: 'vz-note' }, 'Press a tile to draw on it with the tool, drag S or G to move them, and drag '
    + 'beside the board to turn it (Ctrl + scroll or a pinch zooms). Point at a cell for its numbers, or move to the cells '
    + 'with Tab: Enter draws there, S and G move the start and the goal.');
  const key = legend([
    { color: COLOR.start, label: 'Start' },
    { color: COLOR.goal, label: 'Goal' },
    { color: COLOR.wall, label: 'Wall' },
    { color: COLOR.mud, label: `Mud (a move into it costs ${MUD_COST})` },
    { style: () => `background:linear-gradient(90deg, ${sequential(0.1)}, ${sequential(0.5)})`, label: 'Visited (bluer = later)' },
    { style: () => `background:var(--surface);box-shadow:inset 0 0 0 2px ${COLOR.frontier}`, label: 'In node_list' },
    { color: COLOR.path, label: 'Path found' },
  ]);

  body.append(
    el('div', { class: 'vz-controls' }, algorithmControl.node),
    stage,
    el('div', { class: 'vz-controls' },
      el('div', { class: 'vz-group' }, play, stepButton, resetButton),
      speedControl.node),
    el('div', { class: 'vz-controls' },
      el('span', { class: 'vz-label' }, 'Draw'),
      toolControl.node,
      el('div', { class: 'vz-group' }, clearButton, defaultButton, compareButton)),
    key,
    el('div', { class: 'vz-stats' }, Object.values(stats).map(s => s.node)),
    status,
    comparison
  );

  // --- state changes ---

  // Starts over. Drawing on the map after a finished run passes instant = true: the same algorithm is run again at
  // once, so that the effect of the edit shows immediately. Everything else starts blank. In 3D the scene starts
  // over, with the page's grid (and decides itself whether its search had finished).
  function restart(instant) {
    loop.stop();
    status.textContent = '';

    if (scene) {
      epoch += 1;
      announced = false;
      shown = instant && shown.ended ? shown : BLANK;
      copy = null;
      scene.send({ type: 'restart', cells: grid.cells, start, goal, algorithm, edit: instant, epoch });
    } else {
      budget = 0;
      current = -1;
      pathProgress = 0;
      search = null;

      if (instant) {
        search = createSearch(grid, start, goal, algorithm);
        search.run();
        pathProgress = 1;
        announce(search.expanded, summary(search.result));
      }

      draw();
    }

    if (compareVisible) {
      renderComparison();
    }
  }

  function announce(expanded, result) {
    status.textContent = result.found
      ? `${NAMES[algorithm]}: the goal was taken from node_list after visiting ${expanded} nodes. Path: ${result.moves} moves, cost ${result.cost}.`
      : `${NAMES[algorithm]}: node_list became empty after visiting ${expanded} nodes; the goal cannot be reached.`;
  }

  function setStats(expanded, list, result) {
    stats.expanded.set(String(expanded));
    stats.list.set(String(list));
    stats.steps.set(result && result.found ? String(result.moves) : '–');
    stats.cost.set(result && result.found ? fmt(result.cost, 0) : '–');
  }

  function renderComparison() {
    const rows = ALGORITHMS.map(({ value, label }) => {
      const s = createSearch(grid, start, goal, value);
      const r = s.run();

      return el('tr', { class: value === algorithm ? 'is-current' : undefined },
        el('td', {}, label),
        el('td', {}, String(s.expanded)),
        el('td', {}, r.found ? String(r.path.length - 1) : '–'),
        el('td', {}, r.found ? String(r.cost) : 'no path'));
    });

    comparison.replaceChildren(el('table', { class: 'vz-table' },
      el('thead', {}, el('tr', {},
        el('th', {}, 'Algorithm'), el('th', {}, 'Visited'), el('th', {}, 'Path moves'), el('th', {}, 'Path cost'))),
      el('tbody', {}, rows)));
  }

  // --- 3D ------------------------------------------------------------------------------------------------------------

  // The cells for the keyboard and screen readers (visually hidden): moving through them with the arrow keys shows
  // each cell in the 3D view and reads out its numbers; Enter or Space draws on the cell with the tool, S and G move
  // the start and the goal there.
  function cellGrid() {
    const node = el('div', { class: 'vz-gl__cells', role: 'grid', 'aria-label': 'The cells of the grid and their numbers' });
    const nodes = [];

    for (let r = 0; r < ROWS; r++) {
      const row = el('div', { role: 'row' });

      for (let c = 0; c < COLS; c++) {
        const s = r * COLS + c;
        const cell = el('div', { role: 'gridcell', tabindex: s === START ? '0' : '-1' });

        cell.addEventListener('focus', () => {
          focusedCell = s;
          cell.setAttribute('aria-label', cellLabel(s));

          if (scene) {
            scene.send({ type: 'focus', cell: s });
          }
        });
        cell.addEventListener('blur', () => {
          if (focusedCell === s && scene) {
            focusedCell = -1;
            scene.send({ type: 'focus', cell: -1 });
          }
        });
        cell.addEventListener('keydown', event => {
          const move = MOVES[event.key];

          if (move) {
            event.preventDefault();

            const next = nodes[Math.min(ROWS - 1, Math.max(0, r + move[1])) * COLS + Math.min(COLS - 1, Math.max(0, c + move[0]))];

            cell.tabIndex = -1;
            next.tabIndex = 0;
            next.focus();
          } else if (!event.altKey && !event.ctrlKey && !event.metaKey && edit(s, event.key)) {
            event.preventDefault();
            cell.setAttribute('aria-label', cellLabel(s));
          }
        });
        nodes.push(cell);
        row.append(cell);
      }

      node.append(row);
    }

    return node;
  }

  // An edit with the keyboard, as a press on the board: the tool on the cell, or the start or the goal moved there.
  function edit(s, pressed) {
    const name = pressed.toLowerCase();

    if (pressed === 'Enter' || pressed === ' ') {
      if (s === start || s === goal || grid.cells[s] === tool) {
        return pressed === ' ';
      }

      grid.cells[s] = tool;
    } else if (name === 's' || name === 'g') {
      if (grid.cells[s] === WALL || s === start || s === goal) {
        return true;
      }

      if (name === 's') {
        start = s;
      } else {
        goal = s;
      }
    } else {
      return false;
    }

    restart(true);
    return true;
  }

  // A copy of the scene's search at its read-outs, for the labels of the cells and for the 2D drawing that takes over
  // from the scene.
  function copyOfSearch() {
    if (!copy && (shown.expanded > 0 || shown.ended)) {
      copy = createSearch(grid, start, goal, algorithm);

      if (shown.ended) {
        copy.run();
      } else {
        while (copy.expanded < shown.expanded && !copy.result) {
          copy.advance();
        }
      }
    }

    return copy;
  }

  function cellLabel(s) {
    const place = `Row ${Math.floor(s / COLS) + 1}, column ${(s % COLS) + 1}`;

    if (grid.cells[s] === WALL) {
      return `${place}: wall`;
    }

    const copied = copyOfSearch();
    const h = Math.abs((s % COLS) - (goal % COLS)) + Math.abs(Math.floor(s / COLS) - Math.floor(goal / COLS));
    const role = s === start ? ', start' : s === goal ? ', goal' : '';
    const terrain = grid.cells[s] === MUD ? `, mud (a move into it costs ${MUD_COST})` : '';
    let cost = Infinity;
    let state = 'not visited';

    if (copied && copied.order[s] >= 0) {
      const n = copied.order[s] + 1;

      cost = copied.cost[s];
      state = `visited ${n}${ordinalSuffix(n)}, path cost ${cost}`;
    } else if (copied && copied.inList[s] > 0) {
      cost = copied.seen[s];
      state = `in node_list, path cost ${cost}`;
    }

    const sum = algorithm === 'astar' && Number.isFinite(cost) ? `, cost + h ${cost + h}` : '';
    const onPath = copied && copied.result && copied.result.found && copied.result.path.includes(s) ? '; on the path found' : '';

    return `${place}${role}${terrain}: ${state}; h ${h}${sum}${onPath}`;
  }

  function receive(message) {
    if (message.type === 'running') {
      remote.sync(message.running);
      return;
    }

    // What a press would do where the pointer is: the cursor says it (_viz3d.scss).
    if (message.type === 'over') {
      stage.classList.toggle('is-over-cell', message.what === 'cell');
      stage.classList.toggle('is-over-marker', message.what === 'marker');
      return;
    }

    // Sent before the page's latest restart, which replaced it.
    if (message.epoch !== epoch) {
      return;
    }

    // An edit on the board: a search that had ended has run again, any other starts over.
    if (message.type === 'grid') {
      grid.cells = message.cells;
      start = message.start;
      goal = message.goal;
      shown = shown.ended ? shown : BLANK;
      copy = null;

      if (compareVisible) {
        renderComparison();
      }

      return;
    }

    if (message.type !== 'state') {
      return;
    }

    // The scene started over by itself: an edit on the board, or Run after a finished search.
    if (message.cleared) {
      status.textContent = '';
      announced = false;
    }

    shown = message;
    copy = null;
    setStats(message.expanded, message.list, message.ended ? message : null);

    if (message.ended && !announced) {
      announced = true;
      announce(message.expanded, message);
    }

    // The focused cell's numbers, read out again after a step the reader asked for.
    if (focusedCell >= 0 && !loop.isRunning()) {
      cells.querySelectorAll('[role="gridcell"]')[focusedCell].setAttribute('aria-label', cellLabel(focusedCell));
    }
  }

  // --- 2D (no WebGL 2) -----------------------------------------------------------------------------------------------

  function flat() {
    scene = null;
    stage.replaceChildren();
    stage.classList.remove('is-over-cell', 'is-over-marker');
    cells.remove();
    hint.remove();

    // Where the scene's search was, if there was a scene.
    search = copyOfSearch();
    current = search ? search.order.indexOf(search.expanded - 1) : -1;

    if (search && search.result) {
      pathProgress = 1;
      loop.stop();
    }

    view = createCanvas(stage, {
      aspect: ROWS / COLS,
      minHeight: 150,
      maxHeight: 460,
      label: 'Grid with a start cell S, a goal cell G, walls and mud; visited cells are shaded in the order the search expanded them.',
      onResize: () => draw(),
    });

    const local = createLoop(figure, dt => {
      if (!search) {
        search = createSearch(grid, start, goal, algorithm);
      }

      if (!search.result) {
        budget += (dt / 1000) * STEPS_PER_SECOND[speed - 1];

        while (budget >= 1 && !search.result) {
          budget -= 1;
          current = search.advance();
        }

        if (search.result) {
          pathProgress = prefersReducedMotion() ? 1 : 0;
          announce(search.expanded, summary(search.result));
        }
      } else if (pathProgress < 1) {
        pathProgress = Math.min(1, pathProgress + dt / 700);
      }

      draw();

      return !(search.result && pathProgress >= 1);
    });

    // Running again after a finished search starts a new one.
    local.onChange(running => {
      if (running && search && search.result) {
        search = null;
        current = -1;
        pathProgress = 0;
        status.textContent = '';
      }
    });
    loop.use(local);
    bindDrawing();
    draw();
  }

  function computeLayout() {
    const cell = Math.max(6, Math.floor(Math.min(view.width / COLS, view.height / ROWS)));

    layout = {
      cell,
      ox: Math.floor((view.width - cell * COLS) / 2),
      oy: Math.floor((view.height - cell * ROWS) / 2),
    };
  }

  function cellRect(index) {
    const { cell, ox, oy } = layout;

    return [ox + (index % COLS) * cell, oy + Math.floor(index / COLS) * cell, cell];
  }

  function centre(index) {
    const [x, y, size] = cellRect(index);

    return [x + size / 2, y + size / 2];
  }

  function draw() {
    const { ctx, width, height } = view;

    computeLayout();

    const { cell, ox, oy } = layout;
    const expanded = search ? search.expanded : 0;

    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < grid.cells.length; i++) {
      const [x, y] = cellRect(i);
      const type = grid.cells[i];

      if (type === WALL) {
        ctx.fillStyle = COLOR.wall;
        ctx.fillRect(x, y, cell, cell);
        continue;
      }

      ctx.fillStyle = type === MUD ? COLOR.mud : COLOR.free;
      ctx.fillRect(x, y, cell, cell);

      if (search && search.order[i] >= 0) {
        const t = expanded > 1 ? search.order[i] / (expanded - 1) : 0;

        ctx.fillStyle = sequential(0.1 + 0.42 * t);
        ctx.globalAlpha = type === MUD ? 0.75 : 1;
        ctx.fillRect(x, y, cell, cell);
        ctx.globalAlpha = 1;
      }

      if (type === MUD) {
        hatch(ctx, x, y, cell);
      }

      if (search && search.inList[i] > 0 && search.order[i] < 0) {
        ctx.strokeStyle = COLOR.frontier;
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 2, y + 2, cell - 4, cell - 4);
      }
    }

    // Hairline grid.
    ctx.strokeStyle = COLOR.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();

    for (let c = 0; c <= COLS; c++) {
      ctx.moveTo(ox + c * cell + 0.5, oy);
      ctx.lineTo(ox + c * cell + 0.5, oy + ROWS * cell);
    }

    for (let r = 0; r <= ROWS; r++) {
      ctx.moveTo(ox, oy + r * cell + 0.5);
      ctx.lineTo(ox + COLS * cell, oy + r * cell + 0.5);
    }

    ctx.stroke();

    if (current >= 0 && search && !search.result) {
      const [x, y] = cellRect(current);

      ctx.strokeStyle = COLORS.ink;
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 1, y + 1, cell - 2, cell - 2);
    }

    if (search && search.result && search.result.found && pathProgress > 0) {
      drawPath(search.result.path);
    }

    endpoint(start, COLOR.start, 'S');
    endpoint(goal, COLOR.goal, 'G');

    setStats(expanded, search ? search.listSize : 1, search && search.result ? summary(search.result) : null);
  }

  function hatch(ctx, x, y, size) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, size, size);
    ctx.clip();
    ctx.strokeStyle = COLOR.mudHatch;
    ctx.lineWidth = 1;
    ctx.beginPath();

    const gap = Math.max(4, size / 4);

    for (let d = -size; d < size; d += gap) {
      ctx.moveTo(x + d, y + size);
      ctx.lineTo(x + d + size, y);
    }

    ctx.stroke();
    ctx.restore();
  }

  function drawPath(path) {
    const { ctx } = view;
    const segments = (path.length - 1) * pathProgress;
    const whole = Math.floor(segments);

    ctx.strokeStyle = COLOR.path;
    ctx.lineWidth = Math.max(2, layout.cell / 6);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();

    const [x0, y0] = centre(path[0]);

    ctx.moveTo(x0, y0);

    for (let i = 1; i <= whole; i++) {
      const [x, y] = centre(path[i]);

      ctx.lineTo(x, y);
    }

    if (whole < path.length - 1) {
      const [xa, ya] = centre(path[whole]);
      const [xb, yb] = centre(path[whole + 1]);
      const f = segments - whole;

      ctx.lineTo(xa + (xb - xa) * f, ya + (yb - ya) * f);
    }

    ctx.stroke();
  }

  function endpoint(index, color, letter) {
    const { ctx } = view;
    const [x, y, size] = cellRect(index);
    const inset = Math.max(1, size * 0.08);

    ctx.fillStyle = color;
    roundRect(ctx, x + inset, y + inset, size - 2 * inset, size - 2 * inset, Math.max(2, size * 0.2));
    ctx.fill();
    ctx.fillStyle = textOn(color);
    ctx.font = `700 ${Math.max(8, Math.round(size * 0.55))}px "Inter Variable", system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(letter, x + size / 2, y + size / 2 + 0.5);
  }

  // --- editing (2D) ---

  function bindDrawing() {
    let drag = null;

    const cellAt = event => {
      const { x, y } = pointerPosition(view.canvas, event);
      const { cell, ox, oy } = layout;
      const cx = Math.floor((x - ox) / cell);
      const cy = Math.floor((y - oy) / cell);

      return cx >= 0 && cy >= 0 && cx < COLS && cy < ROWS ? cy * COLS + cx : -1;
    };

    const paint = index => {
      if (index < 0 || index === start || index === goal || grid.cells[index] === tool) {
        return false;
      }

      grid.cells[index] = tool;
      return true;
    };

    view.canvas.addEventListener('pointerdown', event => {
      const index = cellAt(event);

      if (index < 0) {
        return;
      }

      event.preventDefault();
      view.canvas.setPointerCapture(event.pointerId);
      drag = index === start ? 'start' : index === goal ? 'goal' : 'paint';

      if (drag === 'paint' && paint(index)) {
        restart(search && search.result);
      }
    });

    view.canvas.addEventListener('pointermove', event => {
      if (!drag) {
        return;
      }

      const index = cellAt(event);

      if (index < 0) {
        return;
      }

      if (drag === 'paint') {
        if (paint(index)) {
          restart(search && search.result);
        }
      } else if (grid.cells[index] !== WALL && index !== start && index !== goal) {
        if (drag === 'start') {
          start = index;
        } else {
          goal = index;
        }

        restart(search && search.result);
      }
    });

    const endDrag = () => { drag = null; };

    view.canvas.addEventListener('pointerup', endDrag);
    view.canvas.addEventListener('pointercancel', endDrag);
  }

  // --- Start ---------------------------------------------------------------------------------------------------------

  scene = mountScene(stage, {
    scene: 'search',
    label: LABEL,
    aspect: 0.46,
    minHeight: 200,
    maxHeight: 520,
    init: () => ({
      cells: grid.cells, start, goal, algorithm, speed, tool, ramp: ramp(), epoch, focused: focusedCell,
      visits: shown.expanded, ended: shown.ended, running: loop.isRunning(),
    }),
    onMessage: receive,
    onFallback: flat,
  });

  const remote = scene ? remoteLoop(scene.send) : null;

  if (scene) {
    stage.after(cells);
    key.after(hint);
    loop.use(remote);
    // Running again after a finished search starts a new one.
    remote.onChange(running => {
      if (running && shown.ended) {
        shown = BLANK;
        copy = null;
      }
    });
    setStats(0, 1, null);
    // The ramp follows the theme (the palette itself goes to the scene with the theme, from mount.js).
    onThemeChange(() => {
      if (scene) {
        scene.send({ type: 'ramp', colors: ramp() });
      }
    });
  } else {
    flat();
  }
}

// The end of a search as the read-outs give it: whether it found the goal, the moves of its path and their cost.
function summary(result) {
  return result.found ? { found: true, moves: result.path.length - 1, cost: result.cost } : { found: false, moves: 0, cost: 0 };
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
