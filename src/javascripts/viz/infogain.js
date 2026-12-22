import {
  CLASS_COLORS, COLORS, button, createAnimator, createCanvas, createRandom, dot, el, fmt, frame, isDark, legend, marker,
  pointerPosition, withAlpha,
} from './lib';

const X_MAX = 10;
const COUNT = 16;
const YES = 1;

// Entropy of a yes/no set with a fraction p of yes, in bits; 0 log 0 = 0.
export function entropy(p) {
  if (p <= 0 || p >= 1) {
    return 0;
  }

  return -p * Math.log2(p) - (1 - p) * Math.log2(1 - p);
}

function summary(points) {
  const yes = points.filter(point => point.label === YES).length;

  return { n: points.length, yes, no: points.length - yes, p: points.length ? yes / points.length : 0 };
}

// Gain(S, [x <= t]) = Entropy(S) - sum over the two children of |S_v| / |S| * Entropy(S_v).
export function split(points, t) {
  const all = summary(points);
  const left = summary(points.filter(point => point.x <= t));
  const right = summary(points.filter(point => point.x > t));
  const weighted = (left.n / all.n) * entropy(left.p) + (right.n / all.n) * entropy(right.p);

  return { all, left, right, weighted, gain: entropy(all.p) - weighted };
}

// Thresholds halfway between neighbouring values: every distinct split of the points.
export function candidates(points) {
  const xs = [...new Set(points.map(point => point.x))].sort((a, b) => a - b);

  return xs.slice(1).map((x, i) => (xs[i] + x) / 2);
}

function makeData(seed) {
  const random = createRandom(seed);
  const xs = [];

  while (xs.length < COUNT) {
    const x = Math.round((0.3 + random() * (X_MAX - 0.6)) * 10) / 10;

    if (xs.every(other => Math.abs(other - x) >= 0.35)) {
      xs.push(x);
    }
  }

  // Mostly "yes" for small x and "no" for large x, with some noise.
  return xs.sort((a, b) => a - b).map(x => {
    const pYes = 1 / (1 + Math.exp((x - 5.2) * 1.1));

    return { x, label: random() < pYes ? YES : 0 };
  });
}

export default function mountInfoGain(figure) {
  const { body } = frame(figure, 'Choosing a threshold by information gain');
  let seed = 5;
  let points = makeData(seed);
  let t = 4.1;
  let result = split(points, t);

  const stripStage = el('div', { class: 'vz-stage vz-stage--draw' });
  const strip = createCanvas(stripStage, {
    aspect: 0.3,
    minHeight: 200,
    maxHeight: 250,
    label: 'Points on a line labelled yes or no, a movable threshold t, and below them the information gain of every threshold.',
    onResize: () => { gradient = null; render(); },
  });

  const curveStage = el('div', { class: 'vz-stage' });
  const curve = createCanvas(curveStage, {
    aspect: 0.62,
    minHeight: 170,
    maxHeight: 250,
    label: 'The entropy curve with the parent set and both child sets marked; the gain is the gap between the parent and the line joining the children.',
    onResize: () => render(),
  });

  // The drawing follows on springs: the threshold glides to the next split, the child sets glide along the
  // entropy curve, and the points of new data slide to their places (the i-th smallest to the i-th smallest).
  const animator = createAnimator(figure, render);
  const shownT = animator.spring(t, { rate: 16, precision: 1e-3 });
  const pLeft = animator.spring(result.left.p, { rate: 16, precision: 1e-4 });
  const pRight = animator.spring(result.right.p, { rate: 16, precision: 1e-4 });
  const pAll = animator.spring(result.all.p, { rate: 16, precision: 1e-4 });
  const weighted = animator.spring(result.weighted, { rate: 16, precision: 1e-4 });
  const xs = Array.from({ length: COUNT }, (x, i) => animator.spring(points[i].x, { rate: 13, precision: 1e-3 }));
  let gradient = null;
  // The gain of every candidate threshold, for the data shown (not computed again in every frame).
  let gains = null;

  // The table of the three sets, made once; a change writes into its cells.
  const cells = ['S', 'x ≤ t', 'x > t'].map(name => {
    const row = [el('td', {}, name), el('td'), el('td'), el('td'), el('td')];

    return { row: row.slice(1), node: el('tr', {}, row) };
  });
  const weightedLine = el('p', { style: 'margin:.6rem 0 0' });
  const gainLine = el('b');
  const numbers = el('div', { class: 'vz-math', 'aria-live': 'polite' },
    el('table', { class: 'vz-table', style: 'margin-top:0' },
      el('thead', {}, el('tr', {},
        el('th', {}, 'Set'), el('th', {}, 'Yes'), el('th', {}, 'No'), el('th', {}, 'Weight'), el('th', {}, 'Entropy'))),
      el('tbody', {}, cells.map(cell => cell.node))),
    weightedLine,
    el('p', { style: 'margin:.25rem 0 0' }, 'Gain = ', gainLine));

  body.append(
    stripStage,
    legend([
      { color: CLASS_COLORS[1], label: 'Yes (squares)', shape: 'square' },
      { color: CLASS_COLORS[0], label: 'No (circles)', shape: 'circle' },
      { color: COLORS.violet, label: 'Gain of each threshold' },
    ]),
    el('div', { class: 'vz-controls' },
      el('div', { class: 'vz-group' },
        button('◀', () => moveTo(-1), { ariaLabel: 'Previous threshold' }),
        button('▶', () => moveTo(1), { ariaLabel: 'Next threshold' }),
        button('Best threshold', () => {
          const best = candidates(points).reduce((a, b) => (split(points, b).gain > split(points, a).gain ? b : a));

          setThreshold(best);
        }),
        button('New data', () => {
          seed += 1;
          points = makeData(seed);
          points.forEach((point, i) => xs[i].set(point.x));
          update();
        }))),
    el('div', { class: 'vz-split vz-split--even', style: 'margin-top:.85rem' },
      curveStage,
      el('div', { class: 'vz-panel' }, el('h5', {}, 'Predicate [x ≤ t]'), numbers))
  );

  const pad = 18;
  const sx = x => pad + (x / X_MAX) * (strip.width - 2 * pad);
  const dx = px => ((px - pad) / (strip.width - 2 * pad)) * X_MAX;

  function moveTo(direction) {
    const list = candidates(points);
    const index = direction > 0 ? list.findIndex(c => c > t + 1e-9) : list.length - 1 - [...list].reverse().findIndex(c => c < t - 1e-9);

    if (index >= 0 && index < list.length) {
      setThreshold(list[index]);
    }
  }

  // `follow`: the threshold is under the pointer, so the drawing does not lag behind it.
  function setThreshold(next, follow = false) {
    t = next;

    if (follow) {
      shownT.jump(t);
    } else {
      shownT.set(t);
    }

    update();
  }

  // The numbers at once, the drawing on its springs.
  function update() {
    if (!gains || gains.points !== points) {
      const list = candidates(points);
      const values = list.map(c => split(points, c).gain);

      gains = { points, list, values, best: Math.max(...values) };
    }

    result = split(points, t);
    pLeft.set(result.left.p);
    pRight.set(result.right.p);
    pAll.set(result.all.p);
    weighted.set(result.weighted);

    const { all, left, right } = result;

    [all, left, right].forEach((set, i) => {
      const [yes, no, weight, h] = cells[i].row;

      yes.textContent = String(set.yes);
      no.textContent = String(set.no);
      weight.textContent = `${set.n}/${all.n}`;
      h.textContent = fmt(entropy(set.p), 3);
    });

    weightedLine.textContent = `Weighted entropy = ${left.n}/${all.n} × ${fmt(entropy(left.p), 3)} + ${right.n}/${all.n} × ${fmt(entropy(right.p), 3)} = ${fmt(result.weighted, 3)}`;
    gainLine.textContent = `${fmt(entropy(all.p), 3)} − ${fmt(result.weighted, 3)} = ${fmt(result.gain, 3)} bits`;
    animator.run();
  }

  // The soft fill under the gain curve, made again when the size or theme changes.
  function gainFill(ctx, top, bottom) {
    if (!gradient) {
      gradient = ctx.createLinearGradient(0, top, 0, bottom);
      gradient.addColorStop(0, withAlpha(COLORS.violet, isDark() ? 0.32 : 0.2));
      gradient.addColorStop(1, withAlpha(COLORS.violet, 0));
    }

    return gradient;
  }

  function drawStrip() {
    const { ctx, width, height } = strip;
    const axisY = 70;
    const gainTop = 104;
    const gainBottom = height - 28;
    const gy = g => gainBottom - g * (gainBottom - gainTop);
    const tx = sx(shownT.value);
    const deep = isDark();

    ctx.clearRect(0, 0, width, height);

    // Left side of the threshold.
    ctx.fillStyle = COLORS.blue;
    ctx.globalAlpha = deep ? 0.08 : 0.06;
    ctx.fillRect(pad, 8, Math.max(0, tx - pad), gainBottom - 8);
    ctx.globalAlpha = 1;

    // Axis with ticks.
    ctx.strokeStyle = COLORS.axis;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad, axisY + 0.5);
    ctx.lineTo(width - pad, axisY + 0.5);
    ctx.stroke();
    ctx.fillStyle = COLORS.muted;
    ctx.font = '11px "Inter Variable", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';

    for (let x = 0; x <= X_MAX; x += 2) {
      ctx.fillRect(Math.round(sx(x)), axisY - 2, 1, 5);
      ctx.fillText(String(x), sx(x), axisY + 6);
    }

    // Gain of every candidate threshold (constant between neighbouring points).
    ctx.strokeStyle = COLORS.grid;
    ctx.beginPath();
    ctx.moveTo(pad, gainBottom + 0.5);
    ctx.lineTo(width - pad, gainBottom + 0.5);
    ctx.stroke();

    const { list, values, best } = gains;

    if (list.length) {
      ctx.beginPath();
      ctx.moveTo(sx(list[0]), gainBottom);

      for (let i = 0; i < list.length; i++) {
        ctx.lineTo(sx(list[i]), gy(values[i]));
      }

      ctx.lineTo(sx(list[list.length - 1]), gainBottom);
      ctx.closePath();
      ctx.fillStyle = gainFill(ctx, gainTop, gainBottom);
      ctx.fill();
    }

    ctx.strokeStyle = COLORS.violet;
    ctx.lineJoin = 'round';
    ctx.beginPath();

    for (let i = 0; i < list.length; i++) {
      if (i === 0) {
        ctx.moveTo(sx(list[i]), gy(values[i]));
      } else {
        ctx.lineTo(sx(list[i]), gy(values[i]));
      }
    }

    ctx.globalAlpha = deep ? 0.22 : 0.12;
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.lineWidth = 2;
    ctx.stroke();

    for (let i = 0; i < list.length; i++) {
      if (values[i] === best) {
        dot(ctx, sx(list[i]), gy(values[i]), 4, COLORS.violet);
      }
    }

    ctx.fillStyle = COLORS.muted;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('Gain(t)', pad + 2, gainTop - 6);
    ctx.fillText(`best ${fmt(best, 3)} bits`, pad + 2, gainBottom + 6);

    // Points (stacked slightly so that equal x would not overlap).
    for (let i = 0; i < points.length; i++) {
      const shape = points[i].label === YES ? 1 : 0;

      marker(ctx, shape, sx(xs[i].value), axisY - 16, 5, CLASS_COLORS[shape]);
    }

    // Threshold handle: a line with a knob, and the gain of the threshold on the gain curve.
    ctx.strokeStyle = COLORS.ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(tx, 20);
    ctx.lineTo(tx, gainBottom);
    ctx.stroke();
    ctx.fillStyle = COLORS.ink;
    ctx.globalAlpha = deep ? 0.25 : 0.14;
    ctx.beginPath();
    ctx.arc(tx, 14, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    dot(ctx, tx, 14, 5, COLORS.ink);
    ctx.textAlign = tx > width - 70 ? 'right' : 'left';
    ctx.textBaseline = 'middle';
    ctx.font = '600 11px "Inter Variable", system-ui, sans-serif';
    ctx.fillText(`t = ${fmt(shownT.value, 2)}`, tx + (tx > width - 70 ? -14 : 14), 14);

    // The gain at the shown threshold: the step of the curve under it (no split left of the first one).
    let g = 0;

    for (let i = 0; i < list.length; i++) {
      if (shownT.value >= list[i] - 1e-9) {
        g = values[i];
      }
    }

    dot(ctx, tx, gy(g), 4, COLORS.ink);
  }

  function drawCurve() {
    const { ctx, width, height } = curve;
    const left = 34;
    const right = width - 12;
    const top = 12;
    const bottom = height - 26;
    const px = p => left + p * (right - left);
    const py = h => bottom - h * (bottom - top);
    const deep = isDark();

    ctx.clearRect(0, 0, width, height);
    ctx.font = '11px "Inter Variable", system-ui, sans-serif';
    ctx.fillStyle = COLORS.muted;
    ctx.strokeStyle = COLORS.grid;
    ctx.lineWidth = 1;

    for (let h = 0; h <= 1; h += 0.5) {
      ctx.beginPath();
      ctx.moveTo(left, Math.round(py(h)) + 0.5);
      ctx.lineTo(right, Math.round(py(h)) + 0.5);
      ctx.stroke();
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(h), left - 6, py(h));
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('0', px(0), bottom + 6);
    ctx.fillText('fraction of yes, p', px(0.5), bottom + 6);
    ctx.fillText('1', px(1), bottom + 6);

    ctx.beginPath();

    for (let i = 0; i <= 100; i++) {
      const p = i / 100;

      if (i === 0) {
        ctx.moveTo(px(p), py(entropy(p)));
      } else {
        ctx.lineTo(px(p), py(entropy(p)));
      }
    }

    ctx.strokeStyle = COLORS.muted;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.lineTo(px(1), py(0));
    ctx.lineTo(px(0), py(0));
    ctx.fillStyle = COLORS.muted;
    ctx.globalAlpha = deep ? 0.08 : 0.05;
    ctx.fill();
    ctx.globalAlpha = 1;

    const { left: l, right: r } = result;
    const lp = pLeft.value;
    const rp = pRight.value;
    const ap = pAll.value;

    // Chord between the children: its height at p(S) is the weighted average entropy.
    if (l.n && r.n) {
      ctx.strokeStyle = COLORS.ink;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(px(lp), py(entropy(lp)));
      ctx.lineTo(px(rp), py(entropy(rp)));
      ctx.stroke();
    }

    // The gain: from the weighted average up to Entropy(S).
    ctx.strokeStyle = COLORS.violet;
    ctx.lineCap = 'round';
    ctx.globalAlpha = deep ? 0.3 : 0.18;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(px(ap), py(weighted.value));
    ctx.lineTo(px(ap), py(entropy(ap)));
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.lineWidth = 3;
    ctx.stroke();

    if (l.n) {
      dot(ctx, px(lp), py(entropy(lp)), 4, COLORS.muted);
    }

    if (r.n) {
      dot(ctx, px(rp), py(entropy(rp)), 4, COLORS.muted);
    }

    dot(ctx, px(ap), py(entropy(ap)), 4, COLORS.ink);

    ctx.fillStyle = COLORS.ink;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText('S', px(ap) + 7, py(entropy(ap)) - 3);

    const childLabel = (p, text) => {
      ctx.textAlign = p > 0.75 ? 'right' : 'left';
      ctx.fillText(text, px(p) + (p > 0.75 ? -7 : 7), py(entropy(p)) + 16);
    };

    if (l.n) {
      childLabel(lp, 'x ≤ t');
    }

    if (r.n) {
      childLabel(rp, 'x > t');
    }
  }

  function render() {
    if (!strip.width || !curve.width) {
      return;
    }

    drawStrip();
    drawCurve();
  }

  let dragging = false;

  const setFromPointer = event => {
    const { x } = pointerPosition(strip.canvas, event);

    setThreshold(Math.min(X_MAX, Math.max(0, dx(x))), true);
  };

  strip.canvas.addEventListener('pointerdown', event => {
    event.preventDefault();
    dragging = true;
    strip.canvas.setPointerCapture(event.pointerId);
    setFromPointer(event);
  });
  strip.canvas.addEventListener('pointermove', event => {
    if (dragging) {
      setFromPointer(event);
    }
  });
  strip.canvas.addEventListener('pointerup', () => { dragging = false; });
  strip.canvas.addEventListener('pointercancel', () => { dragging = false; });

  strip.canvas.tabIndex = 0;
  strip.canvas.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      moveTo(event.key === 'ArrowRight' ? 1 : -1);
    }
  });

  update();
}
