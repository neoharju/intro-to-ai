import {
  CLASS_COLORS, COLORS, button, createAnimator, createCanvas, createLoop, createRandom, el, fmt, frame, isDark, legend,
  marker, segmented, stat,
} from './lib';

const RANGE = 1.2;
const MAX_EPOCHS = 30;
// The largest data set has 36 points; one spring for the ring of each.
const MAX_POINTS = 40;

// The longest texts the panel can show (every number at its widest), which reserve its height.
const LONGEST_UPDATE = 'x = (−0.00, −0.00), y = −1: w·x + b = −00.00, predicted +1. Mistake, so w ← w + y·x = '
  + '(−00.00, −00.00) − (−0.00, −0.00) = (−00.00, −00.00) and b ← b + y = −00.';
const LONGEST_RESULT = `Stopped after ${MAX_EPOCHS} epochs with 00 mistakes in the last one. No straight line separates `
  + 'these classes, so the rule never settles. Play again starts over from w = (0, 0).';

// The decision line is drawn three times, wide and faint to narrow and solid: [line width, opacity].
const GLOW = { light: [16, 0.035, 7, 0.07, 2, 1], dark: [14, 0.05, 6, 0.1, 2, 1] };

// Points closer than this would draw on top of each other (a marker is about 0.08 wide in these units).
const MIN_GAP = 0.1;

// Labels are -1 and +1, as in the perceptron rule.
export function makeData(kind, margin = 0.08, count = 36) {
  // The seeds give well-spread points: 18 per class and convergence in epoch 8 (separable).
  const random = createRandom(kind === 'xor' ? 17 : 116);
  const points = [];
  const add = point => {
    if (points.every(other => Math.hypot(other.x - point.x, other.y - point.y) >= MIN_GAP)) {
      points.push(point);
    }
  };

  if (kind === 'xor') {
    [[-0.55, -0.55, -1], [0.55, 0.55, -1], [-0.55, 0.55, 1], [0.55, -0.55, 1]].forEach(([cx, cy, label]) => {
      const goal = points.length + 8;

      while (points.length < goal) {
        add({ x: cx + 0.16 * random.normal(), y: cy + 0.16 * random.normal(), label });
      }
    });
  } else {
    // Two groups on either side of the line x + 0.6 y = 0.1, at least `margin` away from it.
    while (points.length < count) {
      const x = -1 + 2 * random();
      const y = -1 + 2 * random();
      const side = x + 0.6 * y - 0.1;

      if (Math.abs(side) > margin * Math.hypot(1, 0.6)) {
        add({ x, y, label: side > 0 ? 1 : -1 });
      }
    }
  }

  // A fixed order in which the examples are visited in every epoch.
  for (let i = points.length - 1; i > 0; i--) {
    const j = random.int(i + 1);

    [points[i], points[j]] = [points[j], points[i]];
  }

  return points;
}

export function predict(w, b, point) {
  // A score of exactly 0 counts as class +1, the convention of the course text (z ≥ 0).
  return w[0] * point.x + w[1] * point.y + b >= 0 ? 1 : -1;
}

export default function mountPerceptron(figure) {
  const { body } = frame(figure, 'The perceptron learning rule');
  let kind = 'separable';
  let points = makeData(kind);
  let w = [0, 0];
  let b = 0;
  let index = 0;
  let epoch = 0;
  let mistakesThisEpoch = 0;
  let mistakes = [];
  let last = null;
  let done = false;

  const stage = el('div', { class: 'vz-stage' });
  const view = createCanvas(stage, {
    aspect: 0.62,
    minHeight: 200,
    maxHeight: 420,
    label: 'Training points of two classes, the current decision line of the perceptron and the example being processed.',
    onResize: () => render(),
  });

  const barStage = el('div', { class: 'vz-stage', style: 'margin-top:.75rem;padding:.25rem .4rem' });
  const bars = createCanvas(barStage, { aspect: 0.25, minHeight: 110, maxHeight: 140, label: 'Column chart of the number of mistakes in each epoch.', onResize: () => render() });

  // The drawing follows the state on springs: the decision line turns and slides to its new place (its
  // angle and its distance from the origin), the ring of the processed example glides to the next one,
  // the rings of misclassified points fade in and out, and the columns grow.
  const animator = createAnimator(figure, render);
  const line = {
    angle: animator.spring(0, { rate: 15, precision: 1e-4 }),
    offset: animator.spring(0, { rate: 15, precision: 1e-4 }),
    alpha: animator.spring(0, { rate: 16 }),
  };
  const focus = {
    x: animator.spring(0, { rate: 24, precision: 1e-4 }),
    y: animator.spring(0, { rate: 24, precision: 1e-4 }),
    alpha: animator.spring(0, { rate: 18 }),
  };
  // A mistake made by Step sends a wave out of its example (0 to 1).
  const wave = { progress: animator.spring(1, { rate: 5 }), x: 0, y: 0 };
  const rings = Array.from({ length: MAX_POINTS }, () => animator.spring(0, { rate: 14 }));
  const columns = Array.from({ length: MAX_EPOCHS }, () => animator.spring(0, { rate: 14, precision: 1e-2 }));
  const scale = animator.spring(4, { rate: 12, precision: 1e-2 });

  // The panel shows the last update while a run goes on and the result when it has ended, in a box that
  // always has the height of the longest message: invisible copies of the longest texts reserve it.
  // Otherwise the panel would grow and shrink with every step during Play, and the figure and the page
  // below it would jump up and down.
  const heading = el('h5', {}, 'Last update');
  const explanation = el('p', { class: 'vz-math', 'aria-live': 'polite' });
  const status = el('p', { class: 'vz-narration', role: 'status', hidden: true });
  const message = el('div', { class: 'vz-reserve' },
    el('p', { class: 'vz-math', 'aria-hidden': 'true', 'data-sizer': '' }, LONGEST_UPDATE),
    el('p', { class: 'vz-narration', 'aria-hidden': 'true', 'data-sizer': '' }, LONGEST_RESULT),
    explanation,
    status);
  // Fixed labels (a changing one would wrap onto one line or two). Epoch, mistakes and b share a row;
  // w gets a row of its own, so that "(−0.41, −0.59)" fits on one line at every text size.
  const stats = { epoch: stat('Epoch'), mistakes: stat('Mistakes in this epoch'), bias: stat('b'), weights: stat('w') };

  stats.weights.node.classList.add('vz-stat--wide');

  const loop = createLoop(figure, () => {
    for (let i = 0; i < 2 && !done; i++) {
      step();
    }

    update();
    return !done;
  });

  // When a run has ended (converged, or MAX_EPOCHS on XOR), Step and Epoch have nothing left to do and
  // are disabled, and Play becomes "Play again", which starts over from w = 0.
  const stepButton = button('Step', () => { loop.stop(); step(true); update(); }, { ariaLabel: 'Process the next example' });
  const epochButton = button('Epoch', () => {
    loop.stop();
    const target = epoch + 1;

    while (!done && epoch < target) {
      step();
    }

    update();
  }, { ariaLabel: 'Process a whole pass over the examples' });
  const playNode = button('Play', () => {
    if (loop.isRunning()) {
      loop.stop();
      return;
    }

    if (done) {
      reset();
    }

    loop.start();
  }, { primary: true });

  playNode.classList.add('vz-btn--play');
  loop.onChange(() => updateControls());

  body.append(
    el('div', { class: 'vz-controls' },
      segmented([
        { value: 'separable', label: 'Linearly separable' },
        { value: 'xor', label: 'XOR' },
      ], kind, value => { kind = value; points = makeData(kind); reset(true); }, 'Data set').node),
    el('div', { class: 'vz-split' },
      el('div', {}, stage,
        legend([
          { color: CLASS_COLORS[0], label: 'y = −1 (circles)', shape: 'circle' },
          { color: CLASS_COLORS[1], label: 'y = +1 (squares)', shape: 'square' },
          { color: COLORS.ink, label: 'Decision line w·x + b = 0, arrow = w' },
        ])),
      el('div', {},
        el('div', { class: 'vz-panel' }, heading, message),
        el('div', { class: 'vz-stats vz-stats--3' }, Object.values(stats).map(s => s.node)),
        barStage)),
    el('div', { class: 'vz-controls' },
      el('div', { class: 'vz-group' },
        stepButton,
        epochButton,
        playNode,
        button('Reset', () => { loop.stop(); reset(); })))
  );

  // One example; `single` (a press of Step) lets a mistake send out its wave.
  function step(single = false) {
    if (done) {
      return;
    }

    const point = points[index];
    const z = w[0] * point.x + w[1] * point.y + b;
    const predicted = z >= 0 ? 1 : -1;
    const before = { w: w.slice(), b };

    if (predicted !== point.label) {
      w = [w[0] + point.label * point.x, w[1] + point.label * point.y];
      b += point.label;
      mistakesThisEpoch += 1;

      if (single) {
        wave.x = point.x;
        wave.y = point.y;
        wave.progress.jump(0).set(1);
      }
    }

    last = { point, z, predicted, before, after: { w: w.slice(), b } };
    index += 1;

    if (index === points.length) {
      mistakes.push(mistakesThisEpoch);
      epoch += 1;
      index = 0;

      if (mistakesThisEpoch === 0 || epoch >= MAX_EPOCHS) {
        done = true;
      }

      mistakesThisEpoch = 0;
    }
  }

  // `fresh`: a new data set, whose rings have nothing to fade from.
  function reset(fresh = false) {
    w = [0, 0];
    b = 0;
    index = 0;
    epoch = 0;
    mistakesThisEpoch = 0;
    mistakes = [];
    last = null;
    done = false;
    update(fresh);
  }

  // The springs' targets from the state, then the read-outs, then the drawing (in the next frame).
  function update(fresh = false) {
    const norm = Math.hypot(w[0], w[1]);

    if (norm > 1e-12) {
      let angle = Math.atan2(w[1], w[0]);
      // The signed distance of the line from the origin, kept near the plot (beyond it nothing shows).
      const offset = Math.max(-4, Math.min(4, -b / norm));

      // The short way round, from where the line is heading now.
      while (angle - line.angle.target > Math.PI) {
        angle -= 2 * Math.PI;
      }

      while (angle - line.angle.target < -Math.PI) {
        angle += 2 * Math.PI;
      }

      // A line that appears starts where it is, instead of sweeping in from where the last one faded out.
      if (line.alpha.value < 0.05) {
        line.angle.jump(angle);
        line.offset.jump(offset);
      } else {
        line.angle.set(angle);
        line.offset.set(offset);
      }

      line.alpha.set(1);
    } else {
      line.alpha.set(0);
    }

    if (last) {
      if (focus.alpha.value < 0.05) {
        focus.x.jump(last.point.x);
        focus.y.jump(last.point.y);
      } else {
        focus.x.set(last.point.x);
        focus.y.set(last.point.y);
      }

      focus.alpha.set(1);
    } else {
      focus.alpha.set(0);
    }

    for (let i = 0; i < MAX_POINTS; i++) {
      const wrong = i < points.length && predict(w, b, points[i]) !== points[i].label ? 1 : 0;

      if (fresh || i >= points.length) {
        rings[i].jump(wrong);
      } else {
        rings[i].set(wrong);
      }
    }

    let most = 4;

    for (let i = 0; i < MAX_EPOCHS; i++) {
      columns[i].set(i < mistakes.length ? mistakes[i] : 0);
      most = Math.max(most, i < mistakes.length ? mistakes[i] : 0);
    }

    scale.set(most);

    describe();
    animator.run();
  }

  const sx = x => view.width / 2 + (x / RANGE) * (view.height / 2);
  const sy = y => view.height / 2 - (y / RANGE) * (view.height / 2);

  function render() {
    const { ctx, width, height } = view;

    if (!width) {
      return;
    }

    const deep = isDark();

    ctx.clearRect(0, 0, width, height);

    const alpha = line.alpha.value;

    if (alpha > 0.002) {
      // Shade the side predicted +1 and the side predicted −1, then the line w·x + b = 0 with a soft glow,
      // and the weight vector from the foot of the perpendicular.
      const ux = Math.cos(line.angle.value);
      const uy = Math.sin(line.angle.value);
      const fx = line.offset.value * ux;
      const fy = line.offset.value * uy;
      const far = 10;
      const x1 = sx(fx - uy * far);
      const y1 = sy(fy + ux * far);
      const x2 = sx(fx + uy * far);
      const y2 = sy(fy - ux * far);
      const px = sx(fx + ux * far) - sx(fx);
      const py = sy(fy + uy * far) - sy(fy);

      ctx.fillStyle = CLASS_COLORS[1];
      ctx.globalAlpha = alpha * (deep ? 0.13 : 0.09);
      halfPlane(ctx, x1, y1, x2, y2, px, py);
      ctx.fillStyle = CLASS_COLORS[0];
      ctx.globalAlpha = alpha * (deep ? 0.12 : 0.08);
      halfPlane(ctx, x1, y1, x2, y2, -px, -py);

      axes(ctx, width, height);

      const glow = deep ? GLOW.dark : GLOW.light;

      ctx.strokeStyle = COLORS.ink;
      ctx.lineCap = 'round';

      for (let i = 0; i < glow.length; i += 2) {
        ctx.globalAlpha = alpha * glow[i + 1];
        ctx.lineWidth = glow[i];
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      ctx.globalAlpha = alpha;
      arrow(ctx, sx(fx), sy(fy), sx(fx + ux * 0.3), sy(fy + uy * 0.3));
      ctx.globalAlpha = 1;
    } else {
      axes(ctx, width, height);
    }

    for (let i = 0; i < points.length; i++) {
      const point = points[i];
      const ring = rings[i].value;
      const px = sx(point.x);
      const py = sy(point.y);

      if (ring > 0.01) {
        ctx.strokeStyle = COLORS.ink;
        ctx.globalAlpha = ring * 0.55;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(px, py, 6 + 2.5 * ring, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      marker(ctx, point.label > 0 ? 1 : 0, px, py, 4.5, CLASS_COLORS[point.label > 0 ? 1 : 0]);
    }

    if (focus.alpha.value > 0.01) {
      const fx = sx(focus.x.value);
      const fy = sy(focus.y.value);

      ctx.strokeStyle = COLORS.amber;
      ctx.globalAlpha = focus.alpha.value * (deep ? 0.3 : 0.18);
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(fx, fy, 12, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = focus.alpha.value;
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    if (wave.progress.value < 0.995) {
      const p = wave.progress.value;

      ctx.strokeStyle = COLORS.amber;
      ctx.globalAlpha = 0.7 * (1 - p);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(sx(wave.x), sy(wave.y), 12 + 26 * p, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    renderBars();
  }

  function halfPlane(ctx, x1, y1, x2, y2, dx, dy) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineTo(x2 + dx, y2 + dy);
    ctx.lineTo(x1 + dx, y1 + dy);
    ctx.closePath();
    ctx.fill();
  }

  // Axes through the origin.
  function axes(ctx, width, height) {
    ctx.strokeStyle = COLORS.grid;
    ctx.globalAlpha = 1;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, Math.round(sy(0)) + 0.5);
    ctx.lineTo(width, Math.round(sy(0)) + 0.5);
    ctx.moveTo(Math.round(sx(0)) + 0.5, 0);
    ctx.lineTo(Math.round(sx(0)) + 0.5, height);
    ctx.stroke();
  }

  function arrow(ctx, x1, y1, x2, y2) {
    const angle = Math.atan2(y2 - y1, x2 - x1);

    ctx.strokeStyle = COLORS.ink;
    ctx.fillStyle = COLORS.ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x1, y1, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2 - 5 * Math.cos(angle), y2 - 5 * Math.sin(angle));
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - 10 * Math.cos(angle - 0.42), y2 - 10 * Math.sin(angle - 0.42));
    ctx.lineTo(x2 - 7 * Math.cos(angle), y2 - 7 * Math.sin(angle));
    ctx.lineTo(x2 - 10 * Math.cos(angle + 0.42), y2 - 10 * Math.sin(angle + 0.42));
    ctx.closePath();
    ctx.fill();
  }

  const vec = v => `(${fmt(v[0], 2)}, ${fmt(v[1], 2)})`;
  const sign = v => (v > 0 ? '+1' : '−1');

  function describe() {
    stats.epoch.set(String(epoch + (index > 0 && !done ? 1 : 0)));
    // Between epochs, the count of the epoch that just ended; during an epoch, the count so far.
    stats.mistakes.set(String(index === 0 && mistakes.length ? mistakes[mistakes.length - 1] : mistakesThisEpoch));
    stats.weights.set(vec(w));
    stats.bias.set(fmt(b, 0));

    if (!last) {
      explanation.textContent = 'w = (0, 0) and b = 0, so every example is first predicted −1. Press Step.';
    } else {
      const { point, z, predicted, before, after } = last;
      const head = `x = ${vec([point.x, point.y])}, y = ${sign(point.label)}: w·x + b = ${fmt(z, 2)}, predicted ${sign(predicted)}`;

      explanation.textContent = predicted === point.label
        ? `${head}. Correct, so nothing changes.`
        : `${head}. Mistake, so w ← w + y·x = ${vec(before.w)} ${point.label > 0 ? '+' : '−'} ${vec([point.x, point.y])} = ${vec(after.w)} and b ← b + y = ${fmt(after.b, 0)}.`;
    }

    if (done && mistakes[mistakes.length - 1] === 0) {
      status.textContent = `Converged: a whole epoch without mistakes (epoch ${epoch}). Every training point is on the correct side. Play again starts over from w = (0, 0).`;
    } else if (done) {
      status.textContent = `Stopped after ${MAX_EPOCHS} epochs with ${mistakes[mistakes.length - 1]} mistakes in the last one. No straight line separates these classes, so the rule never settles. Play again starts over from w = (0, 0).`;
    } else {
      status.textContent = '';
    }

    heading.textContent = done ? 'Result' : 'Last update';
    explanation.hidden = done;
    status.hidden = !done;

    updateControls();
  }

  function updateControls() {
    const running = loop.isRunning();
    const focused = document.activeElement;

    stepButton.disabled = done;
    epochButton.disabled = done;
    playNode.textContent = running ? 'Pause' : done ? 'Play again' : 'Play';
    playNode.setAttribute('aria-pressed', String(running));

    // A keyboard user who just finished the run with Step or Epoch keeps the focus inside the figure.
    if (done && (focused === stepButton || focused === epochButton)) {
      playNode.focus({ preventScroll: true });
    }
  }

  function renderBars() {
    const { ctx, width, height } = bars;

    if (!width) {
      return;
    }

    ctx.clearRect(0, 0, width, height);

    const top = 16;
    const bottom = height - 18;
    const slot = (width - 8) / MAX_EPOCHS;
    const barWidth = Math.min(14, slot - 2);

    ctx.font = '11px "Inter Variable", system-ui, sans-serif';
    ctx.fillStyle = COLORS.muted;
    ctx.textBaseline = 'top';
    ctx.textAlign = 'left';
    ctx.fillText('Mistakes per epoch', 4, 0);
    ctx.fillText('1', 4 + slot / 2 - 3, bottom + 4);
    ctx.textAlign = 'right';
    ctx.fillText(String(MAX_EPOCHS), width - 4, bottom + 4);

    ctx.strokeStyle = COLORS.axis;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(4, bottom + 0.5);
    ctx.lineTo(width - 4, bottom + 0.5);
    ctx.stroke();

    for (let i = 0; i < MAX_EPOCHS; i++) {
      const m = columns[i].value;
      const x = 4 + i * slot + (slot - barWidth) / 2;

      if (i < mistakes.length && mistakes[i] === 0) {
        ctx.fillStyle = COLORS.ink;
        ctx.fillRect(x, bottom - 2, barWidth, 2);
      } else if (m > 0.01) {
        const h = (m / scale.value) * (bottom - top);

        ctx.fillStyle = COLORS.blue;
        roundTop(ctx, x, bottom - h, barWidth, h, Math.min(4, barWidth / 2));
      }
    }
  }

  update(true);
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
