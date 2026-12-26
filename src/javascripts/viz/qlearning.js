// The Q-learning figure of Week 6. In 3D (viz/gl/scenes/qlearning.js) the grid world is a board of columns that rise
// to the values the agent learns, drawn and simulated in the worker of the 3D figures; this module keeps the
// controls and the read-outs, and a grid of the cells for the keyboard and screen readers (each cell's values).
// Where WebGL 2 is missing, the same figure is drawn in 2D on the page (draw() below), with the same controls.
import {
  ACTIONS, ACTION_NAMES, COLS, GOAL, GOAL_REWARD, MOVES_PER_SECOND, PIT, PIT_REWARD, ROWS, START, WALLS, createSession,
  policyArrow,
} from './qlearning-core';
import {
  COLORS, button, createCanvas, createLoop, diverging, el, fmt, frame, legend, lineChart, playButton, slider, stat, textOn,
  withAlpha,
} from './lib';
import { mountScene, proxyLoop, remoteLoop } from './gl/mount';

const LABEL = 'Grid world in 3D: a board of columns, one for each cell, each as high as the value of its best action. The top of '
  + 'a column is split into four triangles coloured by the Q-values of moving up, right, down and left, with an arrow for the '
  + 'best action. The start is at the front left, the goal (+10) a glowing column at the back right, the pit (−10) a well, '
  + 'the walls tall columns. Drag, or use the arrow keys, to turn the view; + and − zoom, 0 resets.';

export default function mountQLearning(figure) {
  const { body } = frame(figure, 'Q-learning in a small grid world');
  // The run of the 2D drawing. In 3D the scene has its own, and this one only keeps the parameters; if the scene fails,
  // it goes on with what the agent had learnt there.
  const session = createSession();
  const params = session.params;
  const history = { xs: [], ys: [] };
  let q = new Float32Array(COLS * ROWS * 4);
  let scene = null;
  let view = null;
  let focusedCell = -1;

  const stage = el('div', { class: 'vz-stage' });
  const explanation = el('div', { class: 'vz-math', 'aria-live': 'off' });
  const stats = {
    episode: stat('Episode'),
    moves: stat('Moves this episode'),
    outcomes: stat('Goal / pit / timeout'),
  };
  const chart = lineChart(null, {
    series: [{ name: 'moves', color: COLORS.violet }],
    height: 130,
    xLabel: 'episode',
    yMin: 0,
    yFormat: v => fmt(v, 0),
    integer: true,
    label: 'Line chart of the number of moves in each finished episode.',
  });
  const loop = proxyLoop();

  loop.onChange(running => {
    session.budget = 0;
    explanation.setAttribute('aria-live', running ? 'off' : 'polite');
  });

  const setParam = (key, value) => {
    params[key] = value;

    if (scene) {
      scene.send({ type: 'params', params: { [key]: value } });
    }
  };
  const controls = {
    alpha: slider({ label: 'Learning rate α', min: 0.05, max: 1, step: 0.05, value: params.alpha, format: v => fmt(v, 2), onInput: v => setParam('alpha', v), width: '7rem' }),
    gamma: slider({ label: 'Discount γ', min: 0, max: 0.99, step: 0.01, value: params.gamma, format: v => fmt(v, 2), onInput: v => setParam('gamma', v), width: '7rem' }),
    epsilon: slider({ label: 'Exploration ε', min: 0, max: 1, step: 0.05, value: params.epsilon, format: v => fmt(v, 2), onInput: v => setParam('epsilon', v), width: '7rem' }),
    speed: slider({ label: 'Speed', min: 1, max: MOVES_PER_SECOND.length, value: params.speed, format: v => `${MOVES_PER_SECOND[v - 1]}/s`, onInput: v => setParam('speed', v), width: '6rem' }),
  };
  // The key: in 3D the agent is violet on the light board (scenes/qlearning.js), ink otherwise.
  const makeKey = agent => legend([
    { style: () => `background:linear-gradient(90deg, ${diverging(-1, COLORS.red, COLORS.blue)}, ${COLORS.neutral}, ${diverging(1, COLORS.red, COLORS.blue)})`, label: 'Q-value from −10 to +10' },
    { style: agent, label: 'Agent' },
  ]);
  let key = makeKey(() => `background:${document.documentElement.getAttribute('data-theme') === 'dark' ? COLORS.ink : COLORS.violet}`);
  const panel = el('div', { class: 'vz-panel' }, el('h5', {}, 'Last update'), explanation);
  const statsNode = el('div', { class: 'vz-stats' }, Object.values(stats).map(s => s.node));
  const layout = el('div');
  const cells = cellGrid();
  const hint = el('p', { class: 'vz-note' }, 'The height of a column is the value of its best action. Drag to turn the board (Ctrl + scroll or a pinch '
    + 'zooms); point at a cell, tap it or move to the cells with Tab for its four values.');

  body.append(
    layout,
    el('div', { class: 'vz-controls' },
      el('div', { class: 'vz-group' },
        button('Step', () => step(), { ariaLabel: 'Take one action' }),
        playButton(loop),
        button('Forget', () => forget(), { ariaLabel: 'Reset all Q-values to zero' })),
      controls.speed.node),
    el('div', { class: 'vz-controls' }, controls.alpha.node, controls.gamma.node, controls.epsilon.node),
    el('p', { class: 'vz-multiples__title', style: 'margin-top:.85rem' }, 'Moves per episode'),
    chart.node
  );

  function step() {
    loop.stop();

    if (scene) {
      scene.send({ type: 'step' });
    } else {
      session.move();
      draw();
    }
  }

  function forget() {
    loop.stop();

    if (scene) {
      scene.send({ type: 'reset' });
    } else {
      session.reset();
      draw();
    }
  }

  // The read-outs: the episodes, the last update and the chart, from the 2D run or from the scene.
  function describe(state) {
    stats.episode.set(String(state.episode));
    stats.moves.set(String(state.moves));
    stats.outcomes.set(`${state.goal} / ${state.pit} / ${state.timeout}`);
    chart.setData(history.xs, [history.ys]);

    const { last } = state;

    if (!last) {
      explanation.replaceChildren(el('p', { style: 'margin:0' },
        'All Q-values start at 0. The agent chooses the best known action, or a random one with probability ε.'));
      return;
    }

    const { action, reward, done, old, future, target, error, value } = last;
    const lines = [
      `Action ${ACTION_NAMES[action]}, reward r = ${fmt(reward, 0)}${done ? ', episode ends' : ''}.`,
      done
        ? `target = r = ${fmt(target, 2)} (no future value after the end)`
        : `target = r + γ·max Q(s′, a′) = ${fmt(reward, 0)} + ${fmt(last.gamma, 2)} × ${fmt(future, 2)} = ${fmt(target, 2)}`,
      `TD error = target − old = ${fmt(target, 2)} − ${fmt(old, 2)} = ${fmt(error, 2)}`,
      `new Q(s, ${ACTION_NAMES[action]}) = ${fmt(old, 2)} + ${fmt(last.alpha, 2)} × ${fmt(error, 2)} = ${fmt(value, 2)}`,
    ];

    explanation.replaceChildren(...lines.map(text => el('p', { style: 'margin:0 0 .2rem' }, text)));
  }

  // --- 3D ------------------------------------------------------------------------------------------------------------

  // The cells for the keyboard and screen readers (visually hidden): moving through them with the arrow keys shows
  // each cell's values in the 3D view and reads them out.
  function cellGrid() {
    const grid = el('div', { class: 'vz-gl__cells', role: 'grid', 'aria-label': 'The cells of the grid world and their Q-values' });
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
          const moves = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
          const move = moves[event.key];

          if (move) {
            event.preventDefault();

            const nc = Math.min(COLS - 1, Math.max(0, c + move[0]));
            const nr = Math.min(ROWS - 1, Math.max(0, r + move[1]));
            const next = nodes[nr * COLS + nc];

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

    if (WALLS.has(s)) {
      return `${place}: wall`;
    }

    if (s === GOAL || s === PIT) {
      return `${place}: ${s === GOAL ? `goal, +${GOAL_REWARD}` : `pit, ${fmt(PIT_REWARD, 0)}`}, the episode ends`;
    }

    const values = [0, 1, 2, 3].map(a => q[4 * s + a]);
    const best = policyArrow(values);

    return `${place}${s === START ? ', start' : ''}: Q up ${fmt(values[0], 2)}, right ${fmt(values[1], 2)}, down ${fmt(values[2], 2)}, `
      + `left ${fmt(values[3], 2)}; best action ${best >= 0 ? ['up', 'right', 'down', 'left'][best] : 'none yet'}`;
  }

  function receive(message) {
    if (message.type !== 'state') {
      return;
    }

    if (message.cleared) {
      history.xs.length = 0;
      history.ys.length = 0;
    }

    message.xs.forEach((x, i) => {
      history.xs.push(x);
      history.ys.push(message.ys[i]);
    });

    if (history.xs.length > 400) {
      history.xs.splice(0, history.xs.length - 400);
      history.ys.splice(0, history.ys.length - 400);
    }

    q = message.q;
    describe(message);

    // The focused cell's values, read out again after a step the reader asked for.
    if (focusedCell >= 0 && !loop.isRunning()) {
      cells.querySelectorAll('[role="gridcell"]')[focusedCell].setAttribute('aria-label', cellLabel(focusedCell));
    }
  }

  // --- 2D (no WebGL 2) -----------------------------------------------------------------------------------------------

  // With what the agent has learnt in the scene, if there was one (state).
  function flat(state) {
    scene = null;
    session.resume(state);
    stage.replaceChildren();
    stage.style.background = 'var(--surface)';
    cells.remove();
    hint.remove();
    key = makeKey(() => `background:${COLORS.ink}`);
    layout.replaceChildren(el('div', { class: 'vz-split' }, el('div', {}, stage, key), el('div', {}, panel, statsNode)));
    view = createCanvas(stage, {
      aspect: ROWS / COLS,
      minHeight: 160,
      maxHeight: 420,
      label: 'Grid world with a start, a goal worth +10 and a pit worth −10. Each cell is split into four triangles coloured by the Q-value of moving up, right, down or left; arrows show the best action.',
      onResize: () => draw(),
    });
    loop.use(createLoop(figure, dt => {
      session.advance(dt);
      draw();
    }));
    draw();
  }

  function cellRect(index, cell, ox, oy) {
    return [ox + (index % COLS) * cell, oy + Math.floor(index / COLS) * cell];
  }

  function draw() {
    const { ctx, width, height } = view;

    if (!width) {
      return;
    }

    const cell = Math.floor(Math.min(width / COLS, height / ROWS));
    const ox = Math.floor((width - cell * COLS) / 2);
    const oy = Math.floor((height - cell * ROWS) / 2);
    const showNumbers = cell >= 78;
    const values = session.q;

    ctx.clearRect(0, 0, width, height);
    ctx.font = `${showNumbers ? 11 : 10}px "Inter Variable", system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (let s = 0; s < COLS * ROWS; s++) {
      const [x, y] = cellRect(s, cell, ox, oy);
      const cx = x + cell / 2;
      const cy = y + cell / 2;

      if (WALLS.has(s)) {
        ctx.fillStyle = COLORS.wall;
        ctx.fillRect(x, y, cell, cell);
        continue;
      }

      if (s === GOAL || s === PIT) {
        ctx.fillStyle = s === GOAL ? diverging(1, COLORS.red, COLORS.blue) : diverging(-1, COLORS.red, COLORS.blue);
        ctx.fillRect(x, y, cell, cell);
        ctx.fillStyle = textOn(ctx.fillStyle);
        ctx.font = `700 ${Math.round(cell * 0.2)}px "Inter Variable", system-ui, sans-serif`;
        ctx.fillText(s === GOAL ? `+${GOAL_REWARD}` : `${PIT_REWARD}`.replace('-', '−'), cx, cy - cell * 0.08);
        ctx.font = `600 ${Math.max(9, Math.round(cell * 0.12))}px "Inter Variable", system-ui, sans-serif`;
        ctx.fillText(s === GOAL ? 'goal' : 'pit', cx, cy + cell * 0.16);
        ctx.font = `${showNumbers ? 11 : 10}px "Inter Variable", system-ui, sans-serif`;
        continue;
      }

      // Four triangles: up, right, down, left.
      const corners = [[x, y], [x + cell, y], [x + cell, y + cell], [x, y + cell]];

      ACTIONS.forEach((a, i) => {
        const [p1, p2] = [corners[i], corners[(i + 1) % 4]];
        const fill = diverging(values[s][i] / 10, COLORS.red, COLORS.blue);

        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(p1[0], p1[1]);
        ctx.lineTo(p2[0], p2[1]);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = COLORS.surface;
        ctx.lineWidth = 1;
        ctx.stroke();

        if (showNumbers) {
          ctx.fillStyle = Math.abs(values[s][i]) > 6 ? textOn(fill) : COLORS.ink;
          ctx.fillText(fmt(values[s][i], 1), cx + a[0] * cell * 0.33, cy + a[1] * cell * 0.33);
        }
      });

      if (s === START) {
        ctx.fillStyle = COLORS.muted;
        ctx.font = `600 ${Math.max(9, Math.round(cell * 0.11))}px "Inter Variable", system-ui, sans-serif`;
        ctx.fillText('start', cx, y + cell - Math.max(8, cell * 0.08));
        ctx.font = `${showNumbers ? 11 : 10}px "Inter Variable", system-ui, sans-serif`;
      }

      // Arrow for the best action, when there is a single best one.
      const best = policyArrow(values[s]);

      if (best >= 0) {
        const a = ACTIONS[best];
        const length = cell * (showNumbers ? 0.09 : 0.16);

        ctx.strokeStyle = COLORS.ink;
        ctx.fillStyle = COLORS.ink;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx - a[0] * length, cy - a[1] * length);
        ctx.lineTo(cx + a[0] * length, cy + a[1] * length);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx + a[0] * (length + 5), cy + a[1] * (length + 5));
        ctx.lineTo(cx + a[0] * length - a[1] * 4, cy + a[1] * length + a[0] * 4);
        ctx.lineTo(cx + a[0] * length + a[1] * 4, cy + a[1] * length - a[0] * 4);
        ctx.closePath();
        ctx.fill();
      }
    }

    // The path of the current episode and the agent.
    if (session.trail.length > 1) {
      ctx.strokeStyle = withAlpha(COLORS.ink, 0.3);
      ctx.lineWidth = 2;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      session.trail.forEach((s, i) => {
        const [x, y] = cellRect(s, cell, ox, oy);

        if (i === 0) {
          ctx.moveTo(x + cell / 2, y + cell / 2);
        } else {
          ctx.lineTo(x + cell / 2, y + cell / 2);
        }
      });
      ctx.stroke();
    }

    const [ax, ay] = cellRect(session.state, cell, ox, oy);

    ctx.beginPath();
    ctx.arc(ax + cell / 2, ay + cell / 2, Math.max(6, cell * 0.13) + 2.5, 0, Math.PI * 2);
    ctx.fillStyle = COLORS.surface;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(ax + cell / 2, ay + cell / 2, Math.max(6, cell * 0.13), 0, Math.PI * 2);
    ctx.fillStyle = COLORS.ink;
    ctx.fill();

    history.xs = session.history.xs;
    history.ys = session.history.ys;
    describe({ episode: session.episode, moves: session.moves, ...session.outcomes, last: session.last });
  }

  // --- Start ---------------------------------------------------------------------------------------------------------

  scene = mountScene(stage, {
    scene: 'qlearning',
    label: LABEL,
    aspect: 0.62,
    minHeight: 260,
    maxHeight: 520,
    init: () => ({ params: { ...params }, running: loop.isRunning(), focused: focusedCell }),
    onMessage: receive,
    onFallback: flat,
  });

  if (scene) {
    layout.replaceChildren(stage, cells, key, hint, el('div', { class: 'vz-split vz-split--even', style: 'margin-top:.85rem' }, panel, statsNode));
    loop.use(remoteLoop(scene.send));
    describe({ episode: 1, moves: 0, goal: 0, pit: 0, timeout: 0, last: null });
  } else {
    flat();
  }
}
