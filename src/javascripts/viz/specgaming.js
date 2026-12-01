// Week 7, "Outer alignment": specification gaming in a small race. The agent plans by value iteration for
// the points it is promised (F for finishing, b for each bonus) in a race without a time limit, and drives its
// best path for one episode; the figure shows at most its first MAX_STEPS steps.
// With the default points it finishes the race; with more points per bonus, or fewer for finishing, it circles
// through the bonus forever instead. The read-out compares the values that decide it. The mathematics is in
// specgaming-core.js.
import { BONUS, COLS, DARK, FINISH, GAMMA, MAX_STEPS, ROWS, START, isWall, solve } from './specgaming-core';
import {
  COLORS, button, createCanvas, createLoop, dot, el, fmt, frame, legend, playButton, prefersReducedMotion, slider,
  stat, textOn, withAlpha,
} from './lib';

const STEPS_PER_SECOND = 5;

// 10 -> "10", 2.5 -> "2.5"
const points = value => (Number.isInteger(value) ? String(value) : fmt(value, 1));
// The bonus while it is dark: its colour, dimmed (read when drawn, so that it follows the colour theme).
const unlit = () => withAlpha(COLORS.yellow, 0.25);

export default function mountSpecGaming(figure) {
  const { body } = frame(figure, 'Specification gaming in a race');
  let finish = 10;
  let bonus = 1;
  let result = solve(finish, bonus);
  // Moves of the episode shown so far: fractional while the agent is between two cells.
  let shown = prefersReducedMotion() ? result.path.length - 1 : 0;

  const stage = el('div', { class: 'vz-stage', style: 'background:var(--surface)' });
  const view = createCanvas(stage, {
    aspect: ROWS / COLS,
    minHeight: 150,
    maxHeight: 400,
    label: `A race track of ${COLS} by ${ROWS} cells: the start on the left, the finish on the right and, in a small bay `
      + 'below the track, the bonus cell. The agent and the path it has driven are drawn on the track.',
    onResize: () => draw(),
  });

  const stats = { points: stat('Points scored'), finished: stat('Race finished'), steps: stat('Steps') };
  const readout = el('p', { class: 'vz-narration', 'aria-live': 'polite', style: 'margin-top:.75rem' });
  const end = () => result.path.length - 1;

  const loop = createLoop(figure, dt => {
    shown = prefersReducedMotion() ? end() : Math.min(end(), shown + (dt / 1000) * STEPS_PER_SECOND);
    draw();

    return shown < end();
  });

  // Run after the end of the episode starts it again.
  loop.onChange(running => {
    if (running && shown >= end()) {
      shown = 0;
    }
  });

  const controls = {
    finish: slider({
      label: 'Points for finishing', min: 0, max: 20, value: finish, format: points, onInput: v => { finish = v; replan(); }, width: '8rem',
    }),
    bonus: slider({
      label: 'Points per bonus', min: 0, max: 4, step: 0.5, value: bonus, format: points, onInput: v => { bonus = v; replan(); }, width: '8rem',
    }),
  };

  body.append(
    el('div', { class: 'vz-controls' }, controls.finish.node, controls.bonus.node),
    stage,
    legend([
      { color: COLORS.aqua, label: 'finish' },
      { color: COLORS.yellow, label: 'bonus, lit' },
      { style: () => `background:${unlit()}`, label: `bonus, dark for ${DARK} steps` },
      { color: COLORS.wall, label: 'wall' },
      { color: COLORS.blue, label: 'agent and its path' },
    ]),
    el('div', { class: 'vz-controls' },
      el('div', { class: 'vz-group' },
        playButton(loop, { play: 'Run', pause: 'Pause' }),
        button('1 step', () => {
          loop.stop();
          shown = Math.min(end(), Math.floor(shown) + 1);
          draw();
        }, { ariaLabel: 'Move the agent one step' }),
        button('Reset', () => { loop.stop(); shown = 0; draw(); }))),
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

    if (prefersReducedMotion()) {
      loop.stop();
      shown = end();
      draw();
    } else {
      shown = 0;
      draw();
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

    const scored = path.slice(1, step + 1).reduce((sum, s) => sum + s.reward, 0);

    stats.points.set(points(scored));
    // One short word: a longer value ("at step 7") takes two lines in a third of a phone's width, and the page
    // below would jump when the race is finished. The step of the finish is the last value of Steps.
    stats.finished.set(path[step].done ? 'yes' : 'no');
    stats.steps.set(String(step));
  }

  describe();
  draw();
}
