// The figure of Week 7 on model collapse. In 3D (viz/gl/scenes/collapse.js) the model of every generation is a ridge,
// the generations receding in depth from the newest in front back to the original distribution, run and drawn in the
// worker of the 3D figures; this module keeps the controls and the read-outs. Where WebGL 2 is missing, the same figure
// is drawn in 2D on the page (draw() below).
import { CATEGORIES, REAL_SHARES, SAMPLE_SIZES, createRun } from './collapse-core';
import {
  COLORS, button, createCanvas, createLoop, el, fmt, frame, legend, lineChart, mixHex, playButton, slider, stat,
} from './lib';
import { mountScene, proxyLoop, remoteLoop } from './gl/mount';

const LABEL = 'The model of each generation as a ridge, the newest in front and the earlier ones receding behind it, back to '
  + 'the original distribution: across are the 20 categories, from the most common on the left to the rarest on the right, '
  + 'and the height of a ridge over a category is the probability that its model gives it. The outline at the front is the '
  + 'original distribution. Point at a ridge, or tap it, for its numbers. Drag, or use the arrow keys, to turn the view; + '
  + 'and − zoom, 0 resets.';

export default function mountCollapse(figure) {
  const { body } = frame(figure, 'Training on generated data, generation after generation');
  // The 2D drawing's run. In 3D the scene has its own, and this one only keeps the settings; if the scene fails, it
  // goes on from the scene's generation.
  const run = createRun();
  const history = { xs: [], ys: [] };
  let scene = null;
  let view = null;

  const stage = el('div', { class: 'vz-stage' });
  const key = el('div');
  const stats = { generation: stat('Generation'), alive: stat('Categories left'), distance: stat('Total variation distance') };
  const chart = lineChart(null, {
    series: [{ name: 'categories left', color: COLORS.violet }],
    height: 140,
    xLabel: 'generation',
    yMin: 0,
    yMax: CATEGORIES,
    yFormat: v => fmt(v, 0),
    integer: true,
    label: 'Line chart of the number of categories that still have a positive probability, by generation.',
  });
  const loop = proxyLoop();

  // New settings start a new run (and a played run goes on from the start).
  function restart() {
    if (scene) {
      scene.send({ type: 'config', size: run.sizeIndex, share: run.shareIndex });
    } else {
      run.reset();
      draw();
    }
  }

  const sizeControl = slider({
    label: 'Samples per generation',
    min: 0,
    max: SAMPLE_SIZES.length - 1,
    value: run.sizeIndex,
    format: i => String(SAMPLE_SIZES[i]),
    onInput: i => { run.sizeIndex = i; restart(); },
    width: '8rem',
  });

  const shareControl = slider({
    label: 'Fresh real data',
    min: 0,
    max: REAL_SHARES.length - 1,
    value: run.shareIndex,
    format: i => `${Math.round(REAL_SHARES[i] * 100)} %`,
    onInput: i => { run.shareIndex = i; restart(); },
    width: '7rem',
  });

  body.append(
    el('div', { class: 'vz-controls' }, sizeControl.node, shareControl.node),
    stage,
    key,
    el('div', { class: 'vz-controls' },
      el('div', { class: 'vz-group' },
        button('Next generation', () => {
          loop.stop();

          if (scene) {
            scene.send({ type: 'step' });
          } else {
            run.step();
            draw();
          }
        }, { primary: true }),
        playButton(loop, { play: 'Run', pause: 'Pause' }),
        button('Reset', () => {
          loop.stop();

          if (scene) {
            scene.send({ type: 'reset' });
          } else {
            run.reset();
            draw();
          }
        }))),
    el('div', { class: 'vz-stats' }, Object.values(stats).map(s => s.node)),
    chart.node
  );

  function describe(generation, alive, distance) {
    stats.generation.set(String(generation));
    stats.alive.set(`${alive} of ${CATEGORIES}`);
    stats.distance.set(fmt(distance, 3));
    chart.setData(history.xs, [history.ys]);
  }

  // --- 3D ------------------------------------------------------------------------------------------------------------

  function receive(message) {
    if (message.type === 'running') {
      remote.sync(message.running);
      return;
    }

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
    describe(message.generation, message.alive, message.distance);
  }

  // --- 2D (no WebGL 2) -----------------------------------------------------------------------------------------------

  // With the run of the scene, if there was one (state), or a new one with the settings of now.
  function flat(state) {
    scene = null;

    if (!run.resume(state)) {
      run.reset();
    }

    stage.replaceChildren();
    stage.style.background = 'var(--surface)';
    key.replaceChildren(legend([
      { color: COLORS.blue, label: 'Current model' },
      { style: () => `background:var(--surface);box-shadow:inset 0 0 0 1.5px ${COLORS.ink}`, label: 'Original data' },
    ]));
    view = createCanvas(stage, {
      aspect: 0.36,
      minHeight: 170,
      maxHeight: 260,
      label: 'Column chart of the probability of each of 20 categories in the current model, with the original distribution as outlines.',
      onResize: () => draw(),
    });

    const flatLoop = createLoop(figure, dt => {
      const going = run.advance(dt);

      draw();
      return going;
    });

    // Run after the end of a run starts a new one.
    flatLoop.onChange(running => {
      if (running && run.finished()) {
        run.reset();
        draw();
      }
    });
    loop.use(flatLoop);
    draw();
  }

  function draw() {
    const { ctx, width, height } = view;
    const { model, truth } = run;

    if (width) {
      const pad = { left: 30, right: 6, top: 10, bottom: 20 };
      const slot = (width - pad.left - pad.right) / CATEGORIES;
      const bar = Math.min(24, slot - 4);
      const max = Math.max(truth[0], ...model) * 1.05;
      const y = p => height - pad.bottom - (p / max) * (height - pad.top - pad.bottom);

      ctx.clearRect(0, 0, width, height);
      ctx.font = '10px "Inter Variable", system-ui, sans-serif';
      ctx.fillStyle = COLORS.muted;
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'right';

      const tickStep = max > 0.5 ? 0.2 : 0.1;
      const ticks = Array.from({ length: Math.floor(max / tickStep) + 1 }, (v, i) => Math.round(i * tickStep * 10) / 10);

      ticks.forEach(t => {
        ctx.strokeStyle = t ? COLORS.grid : COLORS.axis;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(pad.left, Math.round(y(t)) + 0.5);
        ctx.lineTo(width - pad.right, Math.round(y(t)) + 0.5);
        ctx.stroke();
        ctx.fillText(fmt(t, 1), pad.left - 5, y(t));
      });

      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText('most common → rarest category', (pad.left + width - pad.right) / 2, height - pad.bottom + 5);

      model.forEach((p, k) => {
        const x = pad.left + k * slot + (slot - bar) / 2;

        if (p > 0) {
          ctx.fillStyle = COLORS.blue;
          roundTop(ctx, x, y(p), bar, y(0) - y(p), Math.min(4, bar / 2));
        }

        ctx.strokeStyle = COLORS.ink;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x + 0.75, y(truth[k]), bar - 1.5, y(0) - y(truth[k]));
      });
    }

    history.xs = run.history.xs;
    history.ys = run.history.ys;
    describe(run.generation, run.alive(), run.distance());
  }

  // --- Start ---------------------------------------------------------------------------------------------------------

  scene = mountScene(stage, {
    scene: 'collapse',
    label: LABEL,
    aspect: 0.6,
    minHeight: 260,
    maxHeight: 500,
    init: () => ({ config: { size: run.sizeIndex, share: run.shareIndex }, running: loop.isRunning() }),
    onMessage: receive,
    onFallback: flat,
  });

  const remote = scene ? remoteLoop(scene.send) : null;

  if (scene) {
    key.replaceChildren(
      legend([
        { color: COLORS.blue, label: 'Current model (the ridge in front)' },
        { style: () => `background:linear-gradient(90deg, ${mixHex(COLORS.blue, COLORS.surface3, 0.85)}, ${mixHex(COLORS.blue, COLORS.surface3, 0.45)})`, label: 'Earlier generations, the oldest at the back' },
        { style: () => `background:var(--surface);box-shadow:inset 0 0 0 1.5px ${COLORS.ink}`, label: 'Original data' },
      ]),
      el('p', { class: 'vz-note' }, 'Drag to turn the ridges (Ctrl + scroll or a pinch zooms). Point at a ridge, or tap it, for '
        + 'the probability it gives a category.')
    );
    loop.use(remote);
    history.xs.push(0);
    history.ys.push(CATEGORIES);
    describe(0, CATEGORIES, 0);
  } else {
    flat();
  }
}

function roundTop(ctx, x, y, w, h, r) {
  const radius = Math.min(r, h);

  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + radius);
  ctx.arcTo(x, y, x + radius, y, radius);
  ctx.lineTo(x + w - radius, y);
  ctx.arcTo(x + w, y, x + w, y + radius, radius);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.fill();
}
