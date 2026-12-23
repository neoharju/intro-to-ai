import { ACTIVATIONS } from './mlp-core';
import { COLORS, createAnimator, createCanvas, dot, el, fmt, frame, isDark, legend, pointerPosition } from './lib';

// One small plot per function, each with the function and its derivative, and a shared z.
const FUNCTIONS = [
  { id: 'step', name: 'Step', range: [-0.25, 1.25], ticks: [0, 1] },
  { id: 'sigmoid', name: 'Sigmoid', range: [-0.25, 1.25], ticks: [0, 0.25, 1] },
  { id: 'tanh', name: 'tanh', range: [-1.25, 1.25], ticks: [-1, 0, 1] },
  { id: 'relu', name: 'ReLU', range: [-0.5, 3.25], ticks: [0, 1, 2, 3] },
];

const Z_RANGE = [-3, 3];
const Z_TICKS = [-3, 0, 3];
const SERIES = [
  { key: 'f', label: 'f(z)', color: () => COLORS.blue },
  { key: 'df', label: 'derivative f′(z)', color: () => COLORS.orange },
];
// The derivative is drawn first, so that the function is on top of it.
const DRAW_ORDER = [SERIES[1], SERIES[0]];

export default function mountActivations(figure) {
  const { body } = frame(figure, 'Activation functions and their derivatives');
  let z = 1;

  const grid = el('div', { class: 'vz-multiples' });
  // z as drawn: under the pointer at once, gliding when the arrow keys step it.
  const animator = createAnimator(figure, () => panels.forEach(({ fn, view }) => drawPanel(fn, view)));
  const shownZ = animator.spring(z, { rate: 22, precision: 1e-3 });
  const panels = FUNCTIONS.map(fn => {
    const holder = el('div', { class: 'vz-stage', style: 'background:var(--surface);padding:.4rem .4rem .1rem' });
    const title = el('p', { class: 'vz-multiples__title' }, fn.name);
    const panel = el('div', {}, title, holder);

    grid.append(panel);

    const view = createCanvas(holder, {
      aspect: 0.8,
      minHeight: 120,
      maxHeight: 200,
      label: `${fn.name} and its derivative for z from −3 to 3.`,
      onResize: () => drawPanel(fn, view),
    });

    return { fn, view };
  });

  // The table of values, made once: a change of z writes into its cells.
  const heading = el('th');
  const values = FUNCTIONS.map(() => ({ f: el('td'), df: el('td') }));
  const readout = el('div', { class: 'vz-table-wrap' }, el('table', { class: 'vz-table' },
    el('thead', {}, el('tr', {}, heading, ...FUNCTIONS.map(fn => el('th', {}, fn.name)))),
    el('tbody', {},
      el('tr', {}, el('td', {}, 'f(z)'), values.map(cell => cell.f)),
      el('tr', {}, el('td', {}, 'f′(z)'), values.map(cell => cell.df)))));

  body.append(
    legend(SERIES.map(s => ({ color: s.color(), label: s.label }))),
    grid,
    readout,
    el('p', { class: 'vz-note' }, 'Point at a plot, or select one and use the arrow keys, to move z in all four.')
  );

  const pad = { left: 26, right: 6, top: 6, bottom: 18 };

  function drawPanel(fn, view) {
    const { ctx, width, height } = view;

    if (!width) {
      return;
    }

    const [lo, hi] = fn.range;
    const sx = v => pad.left + ((v - Z_RANGE[0]) / (Z_RANGE[1] - Z_RANGE[0])) * (width - pad.left - pad.right);
    const sy = v => pad.top + (1 - (v - lo) / (hi - lo)) * (height - pad.top - pad.bottom);
    const activation = ACTIVATIONS[fn.id];
    const deep = isDark();

    ctx.clearRect(0, 0, width, height);
    ctx.font = '10px "Inter Variable", system-ui, sans-serif';

    for (let i = 0; i < fn.ticks.length; i++) {
      const t = fn.ticks[i];
      const y = Math.round(sy(t)) + 0.5;

      ctx.strokeStyle = t === 0 ? COLORS.axis : COLORS.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(width - pad.right, y);
      ctx.stroke();
      ctx.fillStyle = COLORS.muted;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(t), pad.left - 4, y);
    }

    for (let i = 0; i < Z_TICKS.length; i++) {
      const t = Z_TICKS[i];

      ctx.fillStyle = COLORS.muted;
      ctx.textAlign = t === -3 ? 'left' : t === 3 ? 'right' : 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(String(t), sx(t), height - pad.bottom + 4);
    }

    ctx.strokeStyle = COLORS.axis;
    ctx.beginPath();
    ctx.moveTo(Math.round(sx(0)) + 0.5, pad.top);
    ctx.lineTo(Math.round(sx(0)) + 0.5, height - pad.bottom);
    ctx.stroke();

    for (let k = 0; k < DRAW_ORDER.length; k++) {
      const series = DRAW_ORDER[k];
      const value = series.key === 'f' ? activation.f : activation.df;
      let previous = null;

      ctx.beginPath();

      for (let i = 0; i <= 240; i++) {
        const v = Z_RANGE[0] + (i / 240) * (Z_RANGE[1] - Z_RANGE[0]);
        const y = value(v);
        const px = sx(v);
        const py = sy(Math.max(lo, Math.min(hi, y)));

        // Step and ReLU' jump at 0: leave a gap instead of a vertical line.
        if (i === 0 || (previous !== null && Math.abs(y - previous) > 0.5)) {
          ctx.moveTo(px, py);
        } else {
          ctx.lineTo(px, py);
        }

        previous = y;
      }

      ctx.strokeStyle = series.color();
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.globalAlpha = deep ? 0.22 : 0.12;
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    const at = shownZ.value;
    const x = Math.round(sx(at)) + 0.5;

    ctx.strokeStyle = COLORS.faint;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, pad.top);
    ctx.lineTo(x, height - pad.bottom);
    ctx.stroke();

    for (let k = 0; k < SERIES.length; k++) {
      const series = SERIES[k];
      const y = (series.key === 'f' ? activation.f : activation.df)(at);

      if (y >= lo && y <= hi) {
        ctx.fillStyle = series.color();
        ctx.globalAlpha = deep ? 0.3 : 0.2;
        ctx.beginPath();
        ctx.arc(sx(at), sy(y), 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        dot(ctx, sx(at), sy(y), 3.5, series.color());
      }
    }

    view.zFromPixel = px => Z_RANGE[0] + ((px - pad.left) / (width - pad.left - pad.right)) * (Z_RANGE[1] - Z_RANGE[0]);
  }

  // The numbers at once, the plots on the spring of z (`follow`: under the pointer, without lag).
  function setZ(next, follow) {
    z = Math.max(Z_RANGE[0], Math.min(Z_RANGE[1], next));

    if (follow) {
      shownZ.jump(z);
    } else {
      shownZ.set(z);
    }

    heading.textContent = `z = ${fmt(z, 2)}`;
    FUNCTIONS.forEach((fn, i) => {
      values[i].f.textContent = fmt(ACTIVATIONS[fn.id].f(z), 3);
      values[i].df.textContent = fmt(ACTIVATIONS[fn.id].df(z), 3);
    });
    animator.run();
  }

  panels.forEach(({ view }) => {
    const move = event => {
      if (view.zFromPixel) {
        setZ(view.zFromPixel(pointerPosition(view.canvas, event).x), true);
      }
    };

    view.canvas.addEventListener('pointermove', move);
    view.canvas.addEventListener('pointerdown', move);
    view.canvas.tabIndex = 0;
    view.canvas.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        setZ(z + (event.key === 'ArrowLeft' ? -0.1 : 0.1), false);
      }
    });
  });

  setZ(z, true);
}
