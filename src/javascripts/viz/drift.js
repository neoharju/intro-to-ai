import { drive, miss, plannedCorners } from './drift-core';
import { mountScene } from './gl/mount';
import {
  button, createLoop, createRandom, el, fmt, frame, onReducedMotion, prefersReducedMotion, segmented, slider, stat, svg,
} from './lib';

const SIDES = 18;
const RUNS = 6;
const SLIPS = [0, 0.01, 0.02, 0.05, 0.1];
const TURNS = [0, 0.5, 1, 2, 4];
const FEEDBACK = [
  { value: 0, label: 'No feedback' },
  { value: 6, label: 'Fix every 6 corners' },
  { value: 1, label: 'Fix every corner' },
];
// Sides driven per second while the robots drive.
const SPEED = 7;
const SIDE_CM = 50;

// The planned polygon has side 1, starts at the origin and turns left: its centre is at (0.5, apothem).
const APOTHEM = 1 / (2 * Math.tan(Math.PI / SIDES));
const RADIUS = 1 / (2 * Math.sin(Math.PI / SIDES));
const VIEW = RADIUS + 1.2;
const SCALE = 40;

const toX = x => (x - 0.5 + VIEW) * SCALE;
const toY = y => (VIEW - (y - APOTHEM)) * SCALE;
const points = path => path.map(([x, y]) => `${fmt(toX(x), 1)},${fmt(toY(y), 1)}`).join(' ');

// Sets the number of points of a polyline to `count` and the last one to (x, y), changing its list of points in
// place: while the robots drive, a frame moves one point and adds a point only at a new corner.
function extend(line, path, count, x, y) {
  const list = line.points;

  while (list.numberOfItems > count) {
    list.removeItem(list.numberOfItems - 1);
  }

  while (list.numberOfItems < count) {
    const [px, py] = path[list.numberOfItems];
    const point = line.ownerSVGElement.createSVGPoint();

    point.x = toX(px);
    point.y = toY(py);
    list.appendItem(point);
  }

  const lastPoint = list.getItem(count - 1);

  lastPoint.x = toX(x);
  lastPoint.y = toY(y);
}

// The 2D drawing (an SVG of the plan and the six paths, driven a side at a time on the page), where WebGL 2 is not
// available. show(animate, from) draws the current runs, driven from `from` sides on, or at their end; the figure's
// read-outs follow through `done`.
function createFlat(figure, stage, state, done) {
  const size = 2 * VIEW * SCALE;
  const plot = svg('svg', {
    viewBox: `0 0 ${size} ${size}`,
    class: 'drift',
    role: 'img',
    'aria-label': 'The planned 18-sided path as a dashed line and the paths that six robots actually drove.',
  });
  // The elements of the drawing, made once: the plan, the glow under the first robot's path, each path with its
  // end point and the line from its end back to the start (shown when the drive is over), and the start.
  const trails = Array.from({ length: RUNS }, (x, k) => ({
    line: svg('polyline', { class: `drift-run${k === 0 ? ' is-first' : ''}` }),
    end: svg('circle', { class: 'drift-end', r: 4 }),
    miss: svg('line', { class: 'drift-miss', x1: toX(0), y1: toY(0) }),
  }));
  const glow = svg('polyline', { class: 'drift-glow' });
  let progress = 1;

  plot.append(
    svg('polygon', { class: 'drift-plan', points: points(plannedCorners(SIDES).slice(0, -1)) }),
    glow,
    ...trails.map(trail => trail.line),
    ...trails.map(trail => trail.miss),
    svg('circle', { class: 'drift-target', cx: toX(0), cy: toY(0), r: 13 }),
    ...trails.map(trail => trail.end),
    svg('circle', { class: 'drift-start', cx: toX(0), cy: toY(0), r: 6 }));
  stage.replaceChildren(plot);

  const loop = createLoop(figure, dt => {
    progress = Math.min(1, progress + (dt / 1000) * SPEED / (SIDES * state.laps));
    draw();

    return progress < 1;
  });

  function draw() {
    const steps = SIDES * state.laps;
    const shown = Math.floor(progress * steps);
    const partial = progress * steps - shown;

    state.runs.forEach((path, k) => {
      const trail = trails[k];
      let x = path[shown][0];
      let y = path[shown][1];

      // The side being driven, part of the way.
      if (shown < steps) {
        x += (path[shown + 1][0] - x) * partial;
        y += (path[shown + 1][1] - y) * partial;
        extend(trail.line, path, shown + 2, x, y);
      } else {
        extend(trail.line, path, shown + 1, x, y);
      }

      if (k === 0) {
        extend(glow, path, shown < steps ? shown + 2 : shown + 1, x, y);
      }

      trail.end.setAttribute('cx', toX(x));
      trail.end.setAttribute('cy', toY(y));
      trail.end.setAttribute('r', progress < 1 ? 5 : 4);
      trail.miss.setAttribute('x2', toX(x));
      trail.miss.setAttribute('y2', toY(y));
      trail.miss.classList.toggle('is-on', progress >= 1);
    });

    if (progress >= 1) {
      done();
    }
  }

  function show(animate, from = 0) {
    loop.stop();
    progress = animate ? from / (SIDES * state.laps) : 1;
    draw();

    if (progress < 1) {
      loop.start();
    }
  }

  // Reduced motion, turned on during a drive: its end at once, as in 3D.
  onReducedMotion(reduced => {
    if (reduced && loop.isRunning()) {
      show(false);
    }
  });

  return { show };
}

export default function mountDrift(figure) {
  const { body } = frame(figure, 'Dead reckoning: why a robot misses its own starting point');
  // The settings and the current drive, shared with the 2D drawing.
  const state = { laps: 3, runs: [] };
  let slip = 2;
  let turn = 3;
  let fixEvery = 0;
  let seed = 1;
  // The number of the drive on show, and whether it is still under way.
  let number = 0;
  let driving = false;
  let scene = null;
  let flat = null;

  const stage = el('div', { class: 'vz-stage', style: 'padding:.5rem' });

  const controls = {
    slip: slider({ label: 'Wheel slip', min: 0, max: SLIPS.length - 1, value: slip, format: i => `${fmt(SLIPS[i] * 100, 0)} %`, onInput: v => { slip = v; simulate(false); }, width: '6rem' }),
    turn: slider({ label: 'Turn error', min: 0, max: TURNS.length - 1, value: turn, format: i => `${TURNS[i]}°`, onInput: v => { turn = v; simulate(false); }, width: '6rem' }),
    laps: slider({ label: 'Laps', min: 1, max: 5, value: state.laps, onInput: v => { state.laps = v; simulate(false); }, width: '6rem' }),
    feedback: segmented(FEEDBACK, fixEvery, value => { fixEvery = value; simulate(false); }, 'Feedback'),
  };

  const stats = {
    mean: stat('Average miss at the end'),
    worst: stat('Worst of the six'),
    cm: stat(`If a side is ${SIDE_CM} cm`),
  };
  const note = el('p', { class: 'vz-narration', 'aria-live': 'polite', style: 'margin-top:.75rem' });

  body.append(
    el('div', { class: 'vz-controls' }, controls.feedback.node),
    stage,
    el('div', { class: 'vz-controls' },
      button('Drive again', () => simulate(true), { primary: true }),
      controls.slip.node, controls.turn.node, controls.laps.node),
    el('ul', { class: 'vz-legend' },
      el('li', {}, el('i', { class: 'drift-key drift-key--plan', 'aria-hidden': 'true' }), 'planned path'),
      el('li', {}, el('i', { class: 'drift-key drift-key--run', 'aria-hidden': 'true' }), 'six robots, same commands'),
      el('li', {}, el('i', { class: 'drift-key drift-key--start', 'aria-hidden': 'true' }), 'start, where every lap should end')),
    el('div', { class: 'vz-stats' }, Object.values(stats).map(s => s.node)),
    note
  );

  // The read-outs of the finished drive, or dots while it is driven.
  function report() {
    driving = false;

    const misses = state.runs.map(miss);
    const mean = misses.reduce((a, b) => a + b, 0) / misses.length;

    stats.mean.set(`${fmt(mean, 2)} sides`);
    stats.worst.set(`${fmt(Math.max(...misses), 2)} sides`);
    stats.cm.set(`about ${fmt(mean * SIDE_CM, 0)} cm off`);
    note.textContent = fixEvery === 0
      ? 'Without feedback every small turn error rotates all the sides that follow it, so the errors add up lap after lap.'
      : fixEvery === 1
        ? 'With a position fix at every corner the robot steers back towards the plan: the errors no longer add up.'
        : 'A fix every few corners pulls the robot back now and then; between the fixes the errors add up again.';
  }

  function waiting() {
    stats.mean.set('…');
    stats.worst.set('…');
    stats.cm.set('…');
  }

  // The drive on show, for the 3D scene.
  const drive3d = () => ({ id: number, runs: state.runs, fixEvery, animate: driving });

  // New runs with the current settings; drawn at once, or driven one side at a time.
  function simulate(animate) {
    const random = createRandom(seed);

    seed += 1;
    number += 1;
    driving = animate && !prefersReducedMotion();
    state.runs = Array.from({ length: RUNS }, () => drive({
      sides: SIDES,
      laps: state.laps,
      slip: SLIPS[slip],
      turnError: (TURNS[turn] * Math.PI) / 180,
      fixEvery,
      normal: random.normal,
    }));

    if (driving) {
      waiting();
    } else {
      report();
    }

    if (scene) {
      scene.send({ type: 'drive', ...drive3d() });
    } else if (flat) {
      flat.show(driving);
    }
  }

  // In 2D: a drive that is under way goes on from where the scene had come with it (reached), if there was one.
  function fallBack(reached) {
    scene = null;
    flat = createFlat(figure, stage, state, report);
    flat.show(driving && !prefersReducedMotion(), reached && reached.id === number ? reached.progress : 0);
  }

  scene = mountScene(stage, {
    scene: 'drift',
    label: 'Six small robots, given the same commands, drive the planned 18-sided path (dashed) on a floor marked out in '
      + `sides of ${SIDE_CM} cm, and their trails show how far they drift; a robot that gets a position fix flashes a beacon. `
      + 'When the drive is over, red lines join where each robot stopped to the start. Drag, or use the arrow keys, to turn '
      + 'the view; + and − zoom, 0 resets.',
    aspect: 0.72,
    minHeight: 280,
    maxHeight: 560,
    init: () => ({ drive: drive3d() }),
    onMessage: message => {
      // (Not the end of an earlier drive.)
      if (message.type === 'done' && message.id === number) {
        report();
      }
    },
    onFallback: fallBack,
  });

  simulate(false);

  if (!scene) {
    fallBack();
  }
}
