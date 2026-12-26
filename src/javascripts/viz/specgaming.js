// Week 7, "Outer alignment": specification gaming in a small race. The agent plans by value iteration for
// the points it is promised (F for finishing, b for each bonus) in a race without a time limit, and drives its
// best path for one episode; the figure shows at most its first MAX_STEPS steps.
// With the default points it finishes the race; with more points per bonus, or fewer for finishing, it circles
// through the bonus forever instead. The read-out compares the values that decide it. The mathematics is in
// specgaming-core.js.
//
// In 3D (viz/gl/scenes/specgaming.js) the race is a small track that a kart drives, with the values of the plan on
// it, drawn and driven in the worker of the 3D figures; this module keeps the controls, the read-outs and a grid of the
// cells for the keyboard and screen readers. Where WebGL 2 is missing, the race is drawn in 2D on the page (flat()
// below), with the same controls.
import {
  BONUS, COLS, DARK, FINISH, GAMMA, MAX_STEPS, ROWS, START, choose, isWall, moveValues, solve, state,
} from './specgaming-core';
import {
  COLORS, button, createCanvas, createLoop, dot, el, fmt, frame, legend, playButton, prefersReducedMotion, slider,
  stat, textOn, withAlpha,
} from './lib';
import { mountScene, proxyLoop, remoteLoop } from './gl/mount';

const STEPS_PER_SECOND = 5;
const DIRECTIONS = ['up', 'right', 'down', 'left'];
const MOVES = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };

// 10 -> "10", 2.5 -> "2.5"
const points = value => (Number.isInteger(value) ? String(value) : fmt(value, 1));
// The bonus while it is dark: its colour, dimmed (read when drawn, so that it follows the colour theme).
const unlit = () => withAlpha(COLORS.yellow, 0.25);

const LABEL = `A race track in 3D, ${COLS} cells by ${ROWS}: the start on the left, the finish on the right under a gantry `
  + 'with a checkered line, and in a bay below the track the bonus, a pad that glows while it is lit. A kart drives the '
  + 'plan; the dashed line is the race that we meant, the orange beads the route that the plan takes from where the kart '
  + 'is, and each cell shows its value under the plan. Drag, or use the arrow keys, to turn the view; + and − zoom, 0 resets.';

export default function mountSpecGaming(figure) {
  const { body } = frame(figure, 'Specification gaming in a race');
  let finish = 10;
  let bonus = 1;
  let result = solve(finish, bonus);
  // Moves of the episode shown so far: fractional while the agent is between two cells (in 3D, the step that the
  // scene's kart has reached).
  let shown = prefersReducedMotion() ? result.path.length - 1 : 0;
  let scene = null;
  let view = null;
  // The number of new plans and resets that the page asked for (the scene sends it back with its steps, so that a
  // step of an earlier episode is not taken for one of this).
  let epoch = 0;
  let focusedCell = -1;
  let key = null;

  const stage = el('div', { class: 'vz-stage' });
  const stats = { points: stat('Points scored'), finished: stat('Race finished'), steps: stat('Steps') };
  const readout = el('p', { class: 'vz-narration', 'aria-live': 'polite', style: 'margin-top:.75rem' });
  const end = () => result.path.length - 1;
  const loop = proxyLoop();

  const controls = {
    finish: slider({
      label: 'Points for finishing', min: 0, max: 20, value: finish, format: points, onInput: v => { finish = v; replan(); }, width: '8rem',
    }),
    bonus: slider({
      label: 'Points per bonus', min: 0, max: 4, step: 0.5, value: bonus, format: points, onInput: v => { bonus = v; replan(); }, width: '8rem',
    }),
  };

  const cells = cellGrid();
  const hint = el('p', { class: 'vz-note' }, 'The numbers on the track are the values of the plan, V(s), for the bonus as it is at '
    + 'this step. Drag to turn the track (Ctrl + scroll or a pinch zooms); point at a cell, tap it or move to the cells with Tab '
    + 'for the values of its four moves.');

  body.append(
    el('div', { class: 'vz-controls' }, controls.finish.node, controls.bonus.node),
    stage,
    el('div', { class: 'vz-controls' },
      el('div', { class: 'vz-group' },
        playButton(loop, { play: 'Run', pause: 'Pause' }),
        button('1 step', () => {
          loop.stop();

          if (scene) {
            scene.send({ type: 'step' });
          } else {
            shown = Math.min(end(), Math.floor(shown) + 1);
            draw();
          }
        }, { ariaLabel: 'Move the agent one step' }),
        button('Reset', () => {
          loop.stop();
          shown = 0;

          if (scene) {
            epoch += 1;
            scene.send({ type: 'reset', epoch });
            setStats(0);
          } else {
            draw();
          }
        }))),
    el('div', { class: 'vz-stats vz-stats--3' }, Object.values(stats).map(s => s.node)),
    readout,
    el('p', { class: 'vz-note' },
      `Each time the agent enters the bonus while it is lit, it scores the bonus points; then the bonus is dark for ${DARK} `
      + `steps. The agent plans by value iteration with γ = ${GAMMA}: points that come one step later count ${GAMMA} times `
      + `as much. The race has no time limit, and the agent plans for every step to come; the figure only shows the first `
      + `${MAX_STEPS} steps.`)
  );

  // New points: plan again and drive the new plan from the start (all at once with reduced motion).
  function replan() {
    result = solve(finish, bonus);
    describe();

    const atEnd = prefersReducedMotion();

    shown = atEnd ? end() : 0;

    if (scene) {
      epoch += 1;
      scene.send({ type: 'points', finish, bonus, at: atEnd ? 'end' : 'start', epoch });
      setStats(shown);
    } else {
      draw();
    }

    if (atEnd) {
      loop.stop();
    } else {
      loop.start();
    }
  }

  function describe() {
    const { value, race, loop: never, finished } = result;

    if (value < 1e-9) {
      readout.textContent = 'Nothing earns points, so every plan is worth 0 and the agent has no reason to move.';
    } else if (finished) {
      readout.textContent = `Best plan: finish the race (value ${fmt(value, 2)}), because circling the bonus forever `
        + `is worth only ${fmt(never, 2)} from the start.`;
    } else {
      readout.textContent = `Best plan: circle the bonus forever (value ${fmt(value, 2)}), because finishing is worth `
        + `only ${fmt(race, 2)} from the start.`;
    }
  }

  function setStats(step) {
    const { path } = result;
    const scored = path.slice(1, step + 1).reduce((sum, s) => sum + s.reward, 0);

    stats.points.set(points(scored));
    // One short word: a longer value ("at step 7") takes two lines in a third of a phone's width, and the page
    // below would jump when the race is finished. The step of the finish is the last value of Steps.
    stats.finished.set(path[step].done ? 'yes' : 'no');
    stats.steps.set(String(step));
  }

  // --- 3D ------------------------------------------------------------------------------------------------------------

  // The cells for the keyboard and screen readers (visually hidden): moving through them with the arrow keys shows
  // each cell in the 3D view and reads out its value and the values of its moves.
  function cellGrid() {
    const grid = el('div', { class: 'vz-gl__cells', role: 'grid', 'aria-label': 'The cells of the race and the values of the plan' });
    const nodes = [];

    for (let r = 0; r < ROWS; r++) {
      const row = el('div', { role: 'row' });

      for (let c = 0; c < COLS; c++) {
        const s = r * COLS + c;
        const node = el('div', { role: 'gridcell', tabindex: s === START ? '0' : '-1' });

        node.addEventListener('focus', () => {
          focusedCell = s;
          node.setAttribute('aria-label', cellLabel(s));

          if (scene) {
            scene.send({ type: 'focus', cell: s });
          }
        });
        node.addEventListener('blur', () => {
          if (focusedCell === s && scene) {
            focusedCell = -1;
            scene.send({ type: 'focus', cell: -1 });
          }
        });
        node.addEventListener('keydown', event => {
          const move = MOVES[event.key];

          if (move) {
            event.preventDefault();

            const next = nodes[Math.min(ROWS - 1, Math.max(0, r + move[1])) * COLS + Math.min(COLS - 1, Math.max(0, c + move[0]))];

            node.tabIndex = -1;
            next.tabIndex = 0;
            next.focus();
          }
        });
        nodes.push(node);
        row.append(node);
      }

      grid.append(row);
    }

    return grid;
  }

  function cellLabel(s) {
    const place = `Row ${Math.floor(s / COLS) + 1}, column ${(s % COLS) + 1}`;
    const { timer } = result.path[Math.min(end(), Math.floor(shown))];

    if (isWall(s)) {
      return `${place}: wall`;
    }

    if (s === FINISH) {
      return `${place}: the finish, ${points(finish)} points, the race is over`;
    }

    const role = s === START ? ', the start' : s === BONUS ? `, the bonus, ${points(bonus)} points, ${timer ? `lit in ${timer}` : 'lit'}` : '';
    const values = moveValues(result.game, result.values, s, timer);
    const best = choose(result.game, result.values, s, timer);

    return `${place}${role}: value ${fmt(result.values[state(s, timer)], 2)}; moving up is worth ${fmt(values[0], 2)}, right `
      + `${fmt(values[1], 2)}, down ${fmt(values[2], 2)}, left ${fmt(values[3], 2)}; the plan moves ${DIRECTIONS[best]}`;
  }

  function receive(message) {
    if (message.type === 'running') {
      remote.sync(message.running);
      return;
    }

    // A step of an episode that a new plan or a reset has replaced.
    if (message.type !== 'progress' || message.epoch !== epoch) {
      return;
    }

    shown = message.step;
    setStats(message.step);

    // The focused cell's values, read out again after a step the reader asked for.
    if (focusedCell >= 0 && !loop.isRunning()) {
      cells.querySelectorAll('[role="gridcell"]')[focusedCell].setAttribute('aria-label', cellLabel(focusedCell));
    }
  }

  // --- 2D (no WebGL 2) -----------------------------------------------------------------------------------------------

  function flat() {
    scene = null;
    stage.replaceChildren();
    stage.style.background = 'var(--surface)';
    cells.remove();
    hint.remove();

    // The key of the drawing in 2D (the 3D track has two more entries).
    const flatKey = makeKey(false);

    if (key) {
      key.replaceWith(flatKey);
    } else {
      stage.after(flatKey);
    }

    key = flatKey;
    view = createCanvas(stage, {
      aspect: ROWS / COLS,
      minHeight: 150,
      maxHeight: 400,
      label: `A race track of ${COLS} by ${ROWS} cells: the start on the left, the finish on the right and, in a small bay `
        + 'below the track, the bonus cell. The agent and the path it has driven are drawn on the track.',
      onResize: () => draw(),
    });

    const local = createLoop(figure, dt => {
      shown = prefersReducedMotion() ? end() : Math.min(end(), shown + (dt / 1000) * STEPS_PER_SECOND);
      draw();

      return shown < end();
    });

    // Run after the end of the episode starts it again.
    local.onChange(running => {
      if (running && shown >= end()) {
        shown = 0;
      }
    });
    loop.use(local);
    draw();
  }

  function draw() {
    const { ctx, width, height } = view;

    if (!width) {
      return;
    }

    const { path } = result;
    const step = Math.floor(shown);
    const { timer } = path[step];
    const size = Math.floor(Math.min(width / COLS, height / ROWS));
    const ox = Math.floor((width - size * COLS) / 2);
    const oy = Math.floor((height - size * ROWS) / 2);
    const centre = cell => [ox + ((cell % COLS) + 0.5) * size, oy + (Math.floor(cell / COLS) + 0.5) * size];
    const small = Math.max(9, Math.round(size * 0.15));
    // The squares of the checkered finish line, two wide along the left edge of the finish.
    const square = (size - 2) / 10;

    ctx.clearRect(0, 0, width, height);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (let cell = 0; cell < COLS * ROWS; cell++) {
      const x = ox + (cell % COLS) * size;
      const y = oy + Math.floor(cell / COLS) * size;
      const lit = cell === BONUS && !timer;

      if (isWall(cell)) {
        ctx.fillStyle = COLORS.wall;
        ctx.fillRect(x, y, size, size);
        continue;
      }

      const fill = cell === FINISH ? COLORS.aqua : lit ? COLORS.yellow : cell === BONUS ? unlit() : COLORS.primarySoft;
      // The points of the cell (top) and its name (bottom).
      const [top, bottom] = cell === FINISH ? [`+${points(finish)}`, 'finish']
        : cell === BONUS ? [`+${points(bonus)}`, lit ? 'bonus' : `lit in ${timer}`]
          : cell === START ? ['', 'start'] : ['', ''];

      ctx.fillStyle = fill;
      ctx.fillRect(x + 1, y + 1, size - 2, size - 2);

      if (cell === FINISH) {
        ctx.fillStyle = COLORS.surface;

        for (let row = 0; row < 10; row++) {
          ctx.fillRect(x + 1 + (row % 2) * square, y + 1 + row * square, square, square);
        }
      }

      // The labels of the finish are centred right of its finish line.
      const tx = x + size / 2 + (cell === FINISH ? square : 0);

      ctx.fillStyle = cell === FINISH || lit ? textOn(fill) : COLORS.text;
      ctx.font = `700 ${Math.max(10, Math.round(size * 0.19))}px "Inter Variable", system-ui, sans-serif`;
      ctx.fillText(top, tx, y + size * 0.18);
      ctx.font = `600 ${small}px "Inter Variable", system-ui, sans-serif`;
      ctx.fillText(bottom, tx, y + size * 0.83);
    }

    // The path so far, and the agent on its way from the cell of this step to the next.
    const [x0, y0] = centre(path[step].cell);
    const [x1, y1] = centre(path[Math.min(end(), step + 1)].cell);
    const ax = x0 + (x1 - x0) * (shown - step);
    const ay = y0 + (y1 - y0) * (shown - step);

    ctx.beginPath();
    path.slice(0, step + 1).forEach(({ cell }, i) => {
      const [x, y] = centre(cell);

      if (i) {
        ctx.lineTo(x, y);
      } else {
        ctx.moveTo(x, y);
      }
    });
    ctx.lineTo(ax, ay);
    ctx.strokeStyle = withAlpha(COLORS.blue, 0.4);
    ctx.lineWidth = Math.max(2, size * 0.06);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();
    dot(ctx, ax, ay, Math.max(5, size * 0.13), COLORS.blue);

    setStats(step);
  }

  // --- Start ---------------------------------------------------------------------------------------------------------

  scene = mountScene(stage, {
    scene: 'specgaming',
    label: LABEL,
    aspect: 0.5,
    minHeight: 190,
    maxHeight: 440,
    init: () => ({ finish, bonus, epoch, step: shown, running: loop.isRunning(), focused: focusedCell }),
    onMessage: receive,
    onFallback: flat,
  });

  const remote = scene ? remoteLoop(scene.send) : null;

  describe();

  if (scene) {
    key = makeKey(true);
    stage.after(cells, key, hint);
    loop.use(remote);
    setStats(shown);
  } else {
    flat();
  }
}

// The key of the race; the 3D track also shows the route of the plan and the race that we meant.
function makeKey(track) {
  return legend([
    { color: COLORS.aqua, label: 'finish' },
    { color: COLORS.yellow, label: 'bonus, lit' },
    { style: () => `background:${unlit()}`, label: `bonus, dark for ${DARK} steps` },
    { color: COLORS.wall, label: 'wall' },
    { color: COLORS.blue, label: 'agent and its path' },
    ...(track ? [
      { color: COLORS.orange, shape: 'circle', label: 'route of the plan' },
      {
        style: () => `background:linear-gradient(90deg, ${COLORS.faint} 55%, transparent 55%) 0 50% / 6px 2px repeat-x;box-shadow:none;border-radius:0`,
        label: 'the race we meant',
      },
    ] : []),
  ]);
}
