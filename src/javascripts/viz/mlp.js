// The figure of Week 4 that trains a network with one hidden layer. In 3D (viz/gl/scenes/mlp.js) the network's
// output is a surface over the input plane that bends into shape as it trains, trained and drawn in the worker of
// the 3D figures; this module keeps the controls and the read-outs. Where WebGL 2 is missing, the same figure is
// drawn in 2D on the page (draw() below).
import { RATE, accuracy, createTrainer, forward } from './mlp-core';
import {
  CLASS_COLORS, COLORS, button, checkbox, createCanvas, createLoop, el, fmt, frame, legend, lineChart, marker, playButton,
  rgbOf, segmented, select, slider, stat, withAlpha,
} from './lib';
import { mountScene, proxyLoop, remoteLoop } from './gl/mount';

const RANGE = 1.15;

export default function mountMlp(figure) {
  const { body } = frame(figure, 'Training a small neural network');
  // The 2D drawing's training. In 3D the scene trains, and this one only keeps what the controls are set to; if the
  // scene fails, it goes on with the scene's network.
  const trainer = createTrainer();
  const history = { xs: [], ys: [] };
  let showUnits = false;
  let scene = null;
  let view = null;

  const stage = el('div', { class: 'vz-stage' });
  const stats = { epoch: stat('Epochs'), loss: stat('Training loss'), accuracy: stat('Training accuracy') };
  const chart = lineChart(null, {
    series: [{ name: 'cross-entropy loss', color: COLORS.violet }],
    height: 140,
    xLabel: 'epochs',
    yMin: 0,
    label: 'Line chart of the training loss against the number of epochs.',
  });
  const loop = proxyLoop();
  const config = () => ({ kind: trainer.kind, hidden: trainer.hidden, activation: trainer.activation, seed: trainer.seed });

  // A new network for the controls: in the scene, or here.
  function restart() {
    loop.stop();

    if (scene) {
      scene.send({ type: 'config', ...config() });
    } else {
      trainer.setData(trainer.kind);
      draw();
    }
  }

  const hiddenControl = slider({
    label: 'Hidden units',
    min: 1,
    max: 8,
    value: trainer.hidden,
    onInput: v => { trainer.hidden = v; restart(); },
    width: '6rem',
  });
  const statsNode = el('div', { class: 'vz-stats', style: 'margin-top:0' }, Object.values(stats).map(s => s.node));
  const note = el('p', { class: 'vz-note' },
    `Each epoch is a forward pass over all points, the cross-entropy loss, backpropagation and one Adam step (learning rate ${RATE}).`);
  const layout = el('div');

  body.append(
    el('div', { class: 'vz-controls' },
      el('label', { class: 'vz-group' }, el('span', { class: 'vz-label' }, 'Data'),
        select([
          { value: 'xor', label: 'XOR' },
          { value: 'circle', label: 'Circle' },
          { value: 'moons', label: 'Two moons' },
        ], trainer.kind, value => { trainer.kind = value; restart(); }, 'Data set')),
      hiddenControl.node,
      segmented([
        { value: 'relu', label: 'ReLU' },
        { value: 'tanh', label: 'tanh' },
        { value: 'sigmoid', label: 'sigmoid' },
      ], trainer.activation, value => { trainer.activation = value; restart(); }, 'Activation function').node),
    layout,
    el('div', { class: 'vz-controls' },
      el('div', { class: 'vz-group' },
        playButton(loop, { play: 'Train', pause: 'Pause' }),
        button('New initial weights', () => { trainer.seed += 1; restart(); })),
      checkbox('Show the line of each hidden unit', showUnits, value => {
        showUnits = value;

        if (scene) {
          scene.send({ type: 'units', on: value });
        } else {
          draw();
        }
      }).node)
  );

  function describe(epoch, loss, share) {
    stats.epoch.set(String(epoch));
    stats.loss.set(fmt(loss, 3));
    stats.accuracy.set(`${fmt(100 * share, 0)}%`);
    chart.setData(history.xs, [history.ys]);
  }

  // --- 3D ------------------------------------------------------------------------------------------------------------

  function receive(message) {
    if (message.type === 'running') {
      remote.sync(message.running);
      return;
    }

    if (message.type !== 'progress') {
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
    describe(message.epoch, message.loss, message.accuracy);
  }

  // --- 2D (no WebGL 2) -----------------------------------------------------------------------------------------------

  const shade = document.createElement('canvas');

  // With the network that the scene had trained, if there was a scene (state), or a new one for the controls.
  function flat(state) {
    scene = null;

    if (!trainer.resume(state)) {
      trainer.setData(trainer.kind);
    }

    stage.replaceChildren();
    layout.replaceChildren(el('div', { class: 'vz-split' },
      el('div', {}, stage,
        legend([
          { color: CLASS_COLORS[0], label: 'Class 0 (circles)' },
          { color: CLASS_COLORS[1], label: 'Class 1 (squares)' },
          { style: `background:linear-gradient(90deg, ${CLASS_COLORS[0]}66, ${COLORS.neutral}, ${CLASS_COLORS[1]}66)`, label: 'Predicted p' },
        ])),
      el('div', {}, statsNode, chart.node, note)));
    view = createCanvas(stage, {
      aspect: 0.62,
      minHeight: 200,
      maxHeight: 400,
      label: 'Training points of two classes and the predicted probability of the network over the plane.',
      onResize: () => draw(),
    });
    loop.use(createLoop(figure, dt => {
      const going = trainer.advance(dt);

      draw();
      return going;
    }));
    draw();
  }

  const scale = () => view.height / 2 / RANGE;
  const sx = x => view.width / 2 + x * scale();
  const sy = y => view.height / 2 - y * scale();

  function draw() {
    const { ctx, width, height } = view;
    const { net, points } = trainer;

    if (!width) {
      return;
    }

    const cols = Math.ceil(width / 5);
    const rows = Math.ceil(height / 5);
    const shadeCtx = shade.getContext('2d');

    shade.width = cols;
    shade.height = rows;

    const image = shadeCtx.createImageData(cols, rows);
    // Read at every draw, so that the shading follows the colour theme.
    const blue = rgbOf(COLORS.blue);
    const orange = rgbOf(COLORS.orange);
    const neutral = rgbOf(COLORS.neutral);

    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const x = (((i + 0.5) / cols) * width - width / 2) / scale();
        const y = (height / 2 - ((j + 0.5) / rows) * height) / scale();
        const p = forward(net, x, y);
        const t = Math.abs(2 * p - 1);
        const pole = p < 0.5 ? blue : orange;
        const k = 4 * (j * cols + i);

        for (let c = 0; c < 3; c++) {
          image.data[k + c] = Math.round(neutral[c] + (pole[c] - neutral[c]) * t * 0.45);
        }

        image.data[k + 3] = 255;
      }
    }

    shadeCtx.putImageData(image, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(shade, 0, 0, width, height);

    if (showUnits) {
      const { hidden } = net;

      // Hidden unit j changes sign along W1[j] · x + b1[j] = 0.
      ctx.strokeStyle = withAlpha(COLORS.ink, 0.45);
      ctx.lineWidth = 1;

      for (let j = 0; j < hidden; j++) {
        const a = net.params[2 * j];
        const b = net.params[2 * j + 1];
        const c = net.params[2 * hidden + j];
        const norm = Math.hypot(a, b);

        if (norm < 1e-9) {
          continue;
        }

        const foot = [(-c * a) / (norm * norm), (-c * b) / (norm * norm)];
        const along = [-b / norm, a / norm];

        ctx.beginPath();
        ctx.moveTo(sx(foot[0] - along[0] * 5), sy(foot[1] - along[1] * 5));
        ctx.lineTo(sx(foot[0] + along[0] * 5), sy(foot[1] + along[1] * 5));
        ctx.stroke();
      }
    }

    points.forEach(point => marker(ctx, point.label, sx(point.x), sy(point.y), 4, CLASS_COLORS[point.label]));

    history.xs = trainer.history.xs;
    history.ys = trainer.history.ys;
    describe(trainer.epoch, trainer.history.ys[trainer.history.ys.length - 1], accuracy(net, points));
  }

  // --- Start ---------------------------------------------------------------------------------------------------------

  scene = mountScene(stage, {
    scene: 'mlp',
    label: 'The network\'s predicted probability of class 1 as a surface over the input plane: its height is p, from 0 to 1, '
      + 'coloured blue towards class 0 and orange towards class 1, and the bright line on it is the decision boundary, where p '
      + 'crosses one half. Class 0 points (spheres) stand on the plane and class 1 points (cubes) on stems at height 1. Drag, '
      + 'or use the arrow keys, to turn the view; + and − zoom, 0 resets.',
    aspect: 0.62,
    minHeight: 260,
    maxHeight: 500,
    init: () => ({ config: config(), units: showUnits, running: loop.isRunning() }),
    onMessage: receive,
    onFallback: flat,
  });

  const remote = scene ? remoteLoop(scene.send) : null;

  if (scene) {
    layout.replaceChildren(
      stage,
      legend([
        { color: CLASS_COLORS[0], label: 'Class 0 (spheres, on the plane)' },
        { color: CLASS_COLORS[1], label: 'Class 1 (cubes, at height 1)' },
        { style: () => `background:linear-gradient(90deg, ${CLASS_COLORS[0]}, ${COLORS.neutral}, ${CLASS_COLORS[1]})`, label: 'Predicted p (the height)' },
        { color: COLORS.ink, label: 'Decision boundary (p = 0.5)' },
      ]),
      el('p', { class: 'vz-note' }, 'Drag to turn the surface (Ctrl + scroll or a pinch zooms). Points the network gets wrong '
        + 'sit far from the surface; those it hides show faintly through it.'),
      el('div', { class: 'vz-split vz-split--even', style: 'margin-top:.85rem' }, el('div', {}, statsNode, note), chart.node)
    );
    loop.use(remote);
    history.xs.push(0);
    history.ys.push(trainer.history.ys[0]);
    describe(0, trainer.history.ys[0], accuracy(trainer.net, trainer.points));
  } else {
    flat();
  }
}
