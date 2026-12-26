// The figure of Week 3 on logistic regression and the decision threshold. In 3D (viz/gl/scenes/logreg.js) the model's
// predicted probability is a surface over the plane of the two features, cut by a plane of glass at the threshold,
// trained and drawn in the worker of the 3D figures; this module keeps the controls and the read-outs. Where WebGL 2 is
// missing, the same figure is drawn in 2D on the page (draw() below).
import { X_RANGE, Y_RANGE, createModel, evaluate, lossAndGradient, sigmoid } from './logreg-core';
import {
  CLASS_COLORS, COLORS, button, createCanvas, createLoop, el, fmt, frame, legend, lineChart, marker, playButton,
  pointerPosition, rgbOf, segmented, select, slider, stat, withAlpha,
} from './lib';
import { mountScene, proxyLoop, remoteLoop } from './gl/mount';

const LABEL = 'The model\'s predicted probability of class 1 as a surface over the plane of the two features: its height is p, '
  + 'from 0 to 1, coloured blue towards class 0 and orange towards class 1. The points sit on the surface at their predicted '
  + 'p, class 0 as spheres and class 1 as cubes. A plane of glass at the height of the threshold t cuts the surface along '
  + 'the decision line; points on the wrong side of it are ringed. Click or tap the surface to add a point. Drag, or use '
  + 'the arrow keys, to turn the view; + and − zoom, 0 resets.';

export default function mountLogisticRegression(figure) {
  const { body } = frame(figure, 'Logistic regression and the decision threshold');
  // The 2D drawing's model. In 3D the scene trains its own, and this one only keeps the data's seed and the learning
  // rate; if the scene fails, it goes on with the scene's weights and points.
  const model = createModel(3);
  const history = { xs: [], ys: [] };
  const scores = { correct: 0, positives: 0 };
  let threshold = 0.5;
  let addLabel = 1;
  let scene = null;
  let view = null;

  const stage = el('div', { class: 'vz-stage' });
  const key = el('div');
  const loop = proxyLoop();
  const send = message => {
    if (scene) {
      scene.send(message);
    }
  };

  const thresholdControl = slider({
    label: 'Threshold t',
    min: 0.05,
    max: 0.95,
    step: 0.05,
    value: threshold,
    format: v => fmt(v, 2),
    onInput: v => {
      threshold = v;

      if (scene) {
        scene.send({ type: 'threshold', value: v });
      } else {
        draw();
      }
    },
    width: '8rem',
  });

  const stats = {
    iterations: stat('Iterations'),
    loss: stat('Mean log-loss'),
    accuracy: stat('Accuracy at t'),
    positives: stat('Predicted class 1'),
  };

  const formula = el('p', { class: 'vz-math', style: 'margin:.75rem 0 0' });

  const chart = lineChart(null, {
    series: [{ name: 'mean log-loss', color: COLORS.violet }],
    height: 150,
    xLabel: 'iterations',
    yMin: 0,
    yFormat: v => fmt(v, 2),
    label: 'Line chart of the mean log-loss against the number of gradient descent iterations.',
  });

  body.append(
    stage,
    key,
    el('div', { class: 'vz-controls' },
      el('div', { class: 'vz-group' },
        playButton(loop, { play: 'Train', pause: 'Pause' }),
        button('1 step', () => {
          loop.stop();

          if (scene) {
            scene.send({ type: 'step' });
          } else {
            model.step();
            draw();
          }
        }, { ariaLabel: 'One gradient descent step' }),
        button('Reset weights', () => {
          loop.stop();

          if (scene) {
            scene.send({ type: 'reset' });
          } else {
            model.resetWeights();
            draw();
          }
        })),
      el('label', { class: 'vz-group' }, el('span', { class: 'vz-label' }, 'Learning rate'),
        select([0.1, 0.3, 1, 3].map(v => ({ value: String(v), label: String(v) })), String(model.rate), v => {
          model.rate = Number(v);
          send({ type: 'rate', rate: model.rate });
        }, 'Learning rate')),
      thresholdControl.node),
    el('div', { class: 'vz-controls' },
      el('span', { class: 'vz-label' }, 'Click to add'),
      segmented([{ value: 0, label: 'Class 0' }, { value: 1, label: 'Class 1' }], addLabel, v => {
        addLabel = v;
        send({ type: 'label', value: v });
      }, 'Class of new points').node,
      button('New data', () => {
        loop.stop();
        model.seed += 1;

        if (scene) {
          scene.send({ type: 'data', seed: model.seed });
        } else {
          model.newData(model.seed);
          draw();
        }
      })),
    el('div', { class: 'vz-stats' }, Object.values(stats).map(s => s.node)),
    formula,
    chart.node
  );

  // The read-outs, from the 3D scene's numbers or the 2D drawing's own.
  function describe(iterations, loss, w, correct, positives, count) {
    const logit = Math.log(threshold / (1 - threshold));

    stats.iterations.set(String(iterations));
    stats.loss.set(fmt(loss, 3));
    stats.accuracy.set(`${fmt((100 * correct) / count, 0)}%`);
    stats.positives.set(`${positives} of ${count}`);

    formula.textContent = `p = σ(w₁x₁ + w₂x₂ + w₀) with w₁ = ${fmt(w[0], 2)}, w₂ = ${fmt(w[1], 2)}, w₀ = ${fmt(w[2], 2)}. `
      + `Decision line: w₁x₁ + w₂x₂ + w₀ = log(t / (1 − t)) = ${fmt(logit, 2)}. Ringed points are misclassified at t = ${fmt(threshold, 2)}.`;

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
    describe(message.iterations, message.loss, message.w, message.correct, message.positives, message.count);
  }

  // --- 2D (no WebGL 2) -----------------------------------------------------------------------------------------------

  // The probability shading is computed on a coarse grid and scaled up.
  const shade = document.createElement('canvas');

  // With the model that the scene had trained, if there was a scene (state), or a new one on the data of now.
  function flat(state) {
    scene = null;

    if (!model.resume(state)) {
      model.newData(model.seed);
    }

    stage.replaceChildren();
    stage.classList.add('vz-stage--draw');
    key.replaceChildren(legend([
      { color: CLASS_COLORS[0], label: 'Class 0 (circles)' },
      { color: CLASS_COLORS[1], label: 'Class 1 (squares)' },
      { style: () => `background:linear-gradient(90deg, ${CLASS_COLORS[0]}66, ${COLORS.neutral}, ${CLASS_COLORS[1]}66)`, label: 'Shading: predicted p from 0 to 1' },
      { color: COLORS.ink, label: 'Decision line: p = t' },
    ]));
    view = createCanvas(stage, {
      aspect: (Y_RANGE[1] - Y_RANGE[0]) / (X_RANGE[1] - X_RANGE[0]),
      // Large enough bounds that the scale stays the same in x and y (distances look right).
      minHeight: 120,
      maxHeight: 560,
      label: 'Two classes of points in the plane, shaded by the predicted probability of class 1, with the decision line for the chosen threshold.',
      onResize: () => draw(),
    });
    view.canvas.addEventListener('pointerdown', event => {
      const { x, y } = pointerPosition(view.canvas, event);

      if (model.add(dx(x), dy(y), addLabel)) {
        draw();
      }
    });
    loop.use(createLoop(figure, dt => {
      const going = model.advance(dt);

      draw();
      return going;
    }));
    draw();
  }

  // Data coordinates <-> canvas pixels.
  const sx = x => ((x - X_RANGE[0]) / (X_RANGE[1] - X_RANGE[0])) * view.width;
  const sy = y => (1 - (y - Y_RANGE[0]) / (Y_RANGE[1] - Y_RANGE[0])) * view.height;
  const dx = px => X_RANGE[0] + (px / view.width) * (X_RANGE[1] - X_RANGE[0]);
  const dy = py => Y_RANGE[0] + (1 - py / view.height) * (Y_RANGE[1] - Y_RANGE[0]);

  function drawShading(ctx, width, height) {
    const cols = Math.ceil(width / 6);
    const rows = Math.ceil(height / 6);
    const shadeCtx = shade.getContext('2d');
    const { w } = model;

    shade.width = cols;
    shade.height = rows;

    const image = shadeCtx.createImageData(cols, rows);
    // Read at every draw, so that the shading follows the colour theme.
    const blue = rgbOf(COLORS.blue);
    const orange = rgbOf(COLORS.orange);
    const neutral = rgbOf(COLORS.neutral);

    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const x = dx(((i + 0.5) / cols) * width);
        const y = dy(((j + 0.5) / rows) * height);
        const p = sigmoid(w[0] * x + w[1] * y + w[2]);
        const t = Math.abs(2 * p - 1);
        const pole = p < 0.5 ? blue : orange;
        const k = 4 * (j * cols + i);

        for (let c = 0; c < 3; c++) {
          image.data[k + c] = Math.round(neutral[c] + (pole[c] - neutral[c]) * t * 0.42);
        }

        image.data[k + 3] = 255;
      }
    }

    shadeCtx.putImageData(image, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(shade, 0, 0, width, height);
  }

  function draw() {
    const { ctx, width, height } = view;
    const { points, w } = model;

    if (!width) {
      return;
    }

    ctx.clearRect(0, 0, width, height);
    drawShading(ctx, width, height);

    // Decision line: w1 x + w2 y + w0 = log(t / (1 - t)).
    const logit = Math.log(threshold / (1 - threshold));
    const [a, b, c] = w;

    if (Math.hypot(a, b) > 1e-9) {
      const ends = [];

      if (Math.abs(b) > 1e-9) {
        [X_RANGE[0], X_RANGE[1]].forEach(x => ends.push([x, (logit - c - a * x) / b]));
      }

      if (Math.abs(a) > 1e-9) {
        [Y_RANGE[0], Y_RANGE[1]].forEach(y => ends.push([(logit - c - b * y) / a, y]));
      }

      const inside = ends.filter(([x, y]) => x >= X_RANGE[0] - 1e-9 && x <= X_RANGE[1] + 1e-9 && y >= Y_RANGE[0] - 1e-9 && y <= Y_RANGE[1] + 1e-9);

      if (inside.length >= 2) {
        ctx.strokeStyle = COLORS.ink;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(sx(inside[0][0]), sy(inside[0][1]));
        ctx.lineTo(sx(inside[1][0]), sy(inside[1][1]));
        ctx.stroke();
      }
    }

    points.forEach(point => {
      const predicted = sigmoid(a * point.x + b * point.y + c) >= threshold ? 1 : 0;
      const px = sx(point.x);
      const py = sy(point.y);

      if (predicted !== point.label) {
        ctx.strokeStyle = COLORS.ink;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(px, py, 9, 0, Math.PI * 2);
        ctx.stroke();
      }

      marker(ctx, point.label, px, py, 4.5, CLASS_COLORS[point.label]);
    });

    evaluate(points, w, threshold, scores);
    history.xs = model.history.xs;
    history.ys = model.history.ys;
    describe(model.iterations, lossAndGradient(points, w), w, scores.correct, scores.positives, points.length);
  }

  // --- Start ---------------------------------------------------------------------------------------------------------

  scene = mountScene(stage, {
    scene: 'logreg',
    label: LABEL,
    aspect: 0.62,
    minHeight: 260,
    maxHeight: 520,
    init: () => ({ seed: model.seed, rate: model.rate, threshold, label: addLabel, running: loop.isRunning() }),
    onMessage: receive,
    onFallback: flat,
  });

  const remote = scene ? remoteLoop(scene.send) : null;

  if (scene) {
    key.replaceChildren(
      legend([
        { color: CLASS_COLORS[0], label: 'Class 0 (spheres)' },
        { color: CLASS_COLORS[1], label: 'Class 1 (cubes)' },
        { style: () => `background:linear-gradient(90deg, ${CLASS_COLORS[0]}, ${COLORS.neutral}, ${CLASS_COLORS[1]})`, label: 'Predicted p (the height)' },
        { style: () => `background:${withAlpha(COLORS.faint, 0.22)};box-shadow:inset 0 0 0 1.5px ${COLORS.muted}`, label: 'Threshold t (the glass)' },
        { color: COLORS.ink, label: 'Decision line: p = t' },
      ]),
      el('p', { class: 'vz-note' }, 'Drag to turn the surface (Ctrl + scroll or a pinch zooms); click or tap it to add a point. '
        + 'Points above the glass are predicted class 1, those below it class 0.')
    );
    loop.use(remote);
    evaluate(model.points, model.w, threshold, scores);
    describe(0, lossAndGradient(model.points, model.w), model.w, scores.correct, scores.positives, model.points.length);
  } else {
    flat();
  }
}
