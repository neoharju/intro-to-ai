import { COLORS, createAnimator, createCanvas, el, fmt, frame, isDark, lineChart, pointerPosition, rgbOf } from './lib';

const D_MODEL = 64;
const POSITIONS = 60;
const AXIS_POSITIONS = [0, 20, 40, 59];
const AXIS_DIMENSIONS = [0, 16, 32, 48, 63];

// The sinusoidal encodings of the original Transformer:
//   PE(pos, 2i) = sin(pos / 10000^(2i / d_model)),  PE(pos, 2i + 1) = cos(pos / 10000^(2i / d_model))
export function positionalEncoding(pos, dim, dModel = D_MODEL) {
  const i = Math.floor(dim / 2);
  const angle = pos / 10000 ** ((2 * i) / dModel);

  return dim % 2 === 0 ? Math.sin(angle) : Math.cos(angle);
}

export default function mountPositionalEncoding(figure) {
  const { body } = frame(figure, 'Sinusoidal positional encodings');
  let dim = 4;
  let hover = { pos: 10, dim: 4 };
  let shownDim = -1;
  // The heat map at the size and in the colours of the moment, made once and then copied in every frame.
  let mosaic = null;

  const stage = el('div', { class: 'vz-stage', style: 'background:var(--surface);padding:.4rem' });
  const view = createCanvas(stage, {
    aspect: 0.5,
    minHeight: 180,
    maxHeight: 330,
    label: 'Heat map of the positional encoding values: positions from top to bottom, dimensions from left to right; blue is −1 and red is +1.',
    onResize: () => { mosaic = null; render(); },
  });
  // The spotlight on the selected dimension slides to the next one.
  const animator = createAnimator(figure, render);
  const column = animator.spring(dim, { rate: 18, precision: 1e-3 });
  const readout = el('p', { class: 'vz-math', 'aria-live': 'polite', style: 'margin:.6rem 0 0' });
  const chart = lineChart(null, {
    series: [{ name: 'PE(pos, dimension)', color: COLORS.violet }],
    height: 150,
    xLabel: 'position',
    yMin: -1,
    yMax: 1,
    xFormat: v => String(v),
    label: 'Line chart of the selected dimension of the encoding against the position.',
  });
  const chartTitle = el('p', { class: 'vz-multiples__title', style: 'margin-top:.85rem' });
  const xs = Array.from({ length: POSITIONS }, (v, pos) => pos);

  body.append(stage, readout, chartTitle, chart.node);

  const pad = { left: 30, top: 18, right: 4, bottom: 4 };

  function layout() {
    const cw = (view.width - pad.left - pad.right) / D_MODEL;
    const ch = (view.height - pad.top - pad.bottom) / POSITIONS;

    return { cw, ch };
  }

  // Every cell once, at device pixels, with a hairline between the cells (the colours of diverging(), mixed
  // as numbers instead of strings).
  function makeMosaic() {
    const { cw, ch } = layout();
    const ratio = view.ratio;
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const width = Math.round(D_MODEL * cw * ratio);
    const height = Math.round(POSITIONS * ch * ratio);
    const image = ctx.createImageData(width, height);
    const neutral = rgbOf(COLORS.neutral);
    const negative = rgbOf(COLORS.blue);
    const positive = rgbOf(COLORS.red);
    const cells = new Uint8ClampedArray(D_MODEL * POSITIONS * 3);

    for (let pos = 0; pos < POSITIONS; pos++) {
      for (let d = 0; d < D_MODEL; d++) {
        const value = positionalEncoding(pos, d);
        const pole = value < 0 ? negative : positive;
        const t = Math.abs(value);
        const o = (pos * D_MODEL + d) * 3;

        cells[o] = neutral[0] + (pole[0] - neutral[0]) * t;
        cells[o + 1] = neutral[1] + (pole[1] - neutral[1]) * t;
        cells[o + 2] = neutral[2] + (pole[2] - neutral[2]) * t;
      }
    }

    // A device pixel at the left edge of every column is a hairline between the dimensions, where the columns
    // are wide enough. The pixels of one row of cells are made once and copied to every pixel row of it.
    const gap = cw * ratio >= 6;
    const line = new Uint8ClampedArray(width * 4);
    let row = -1;

    for (let y = 0; y < height; y++) {
      const pos = Math.min(POSITIONS - 1, Math.floor(y / (ch * ratio)));

      if (pos !== row) {
        for (let x = 0, o = 0; x < width; x++, o += 4) {
          const d = Math.min(D_MODEL - 1, Math.floor(x / (cw * ratio)));
          const c = (pos * D_MODEL + d) * 3;

          line[o] = cells[c];
          line[o + 1] = cells[c + 1];
          line[o + 2] = cells[c + 2];
          line[o + 3] = gap && x > 0 && Math.floor((x - 1) / (cw * ratio)) !== d ? 185 : 255;
        }

        row = pos;
      }

      image.data.set(line, y * width * 4);
    }

    canvas.width = width;
    canvas.height = height;
    ctx.putImageData(image, 0, 0);

    return canvas;
  }

  function render() {
    const { ctx, width, height } = view;
    const { cw, ch } = layout();

    // No room yet: a block that the browser skips (content-visibility) is measured without its contents, as the
    // padding of the stage alone. The real size follows when the block is shown.
    if (cw <= 0 || ch <= 0) {
      return;
    }

    if (!mosaic) {
      mosaic = makeMosaic();
    }

    ctx.clearRect(0, 0, width, height);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(mosaic, pad.left, pad.top, D_MODEL * cw, POSITIONS * ch);

    ctx.font = '10px "Inter Variable", system-ui, sans-serif';
    ctx.fillStyle = COLORS.muted;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'right';

    for (let i = 0; i < AXIS_POSITIONS.length; i++) {
      ctx.fillText(String(AXIS_POSITIONS[i]), pad.left - 4, pad.top + (AXIS_POSITIONS[i] + 0.5) * ch);
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';

    for (let i = 0; i < AXIS_DIMENSIONS.length; i++) {
      ctx.fillText(String(AXIS_DIMENSIONS[i]), pad.left + (AXIS_DIMENSIONS[i] + 0.5) * cw, pad.top - 3);
    }

    // The selected dimension: the other columns are dimmed, and the column is outlined with a soft glow.
    const left = pad.left + column.value * cw;
    const top = pad.top;
    const bottom = pad.top + POSITIONS * ch;

    ctx.fillStyle = COLORS.surface;
    ctx.globalAlpha = isDark() ? 0.42 : 0.3;
    ctx.fillRect(pad.left, top, Math.max(0, left - pad.left), bottom - top);
    ctx.fillRect(left + cw, top, Math.max(0, pad.left + D_MODEL * cw - left - cw), bottom - top);
    ctx.globalAlpha = isDark() ? 0.3 : 0.18;
    ctx.strokeStyle = COLORS.ink;
    ctx.lineWidth = 6;
    ctx.strokeRect(left - 1, top - 1, cw + 2, bottom - top + 2);
    ctx.globalAlpha = 1;
    ctx.lineWidth = 2;
    ctx.strokeRect(left, top, cw, bottom - top);

    // The hovered cell.
    ctx.lineWidth = 1.5;
    ctx.strokeRect(pad.left + hover.dim * cw - 1, pad.top + hover.pos * ch - 1, cw + 2, ch + 2);
  }

  // The read-out and the chart (morphing to the new dimension), when the selection changes.
  function update() {
    const value = positionalEncoding(hover.pos, hover.dim);
    const i = Math.floor(hover.dim / 2);
    const fn = hover.dim % 2 === 0 ? 'sin' : 'cos';

    readout.textContent = `PE(pos = ${hover.pos}, dimension ${hover.dim}) = ${fn}(${hover.pos} / 10000^(${2 * i}/${D_MODEL})) = ${fmt(value, 3)}`;

    if (dim !== shownDim) {
      const wavelength = 2 * Math.PI * 10000 ** ((2 * Math.floor(dim / 2)) / D_MODEL);

      chartTitle.textContent = `Dimension ${dim} (${dim % 2 === 0 ? 'sine' : 'cosine'}), wavelength 2π · 10000^(${2 * Math.floor(dim / 2)}/${D_MODEL}) ≈ ${fmt(wavelength, 1)} positions`;
      chart.setData(xs, [xs.map(pos => positionalEncoding(pos, dim))], { animate: shownDim >= 0 });
      shownDim = dim;
    }

    column.set(dim);
    animator.run();
  }

  function cellAt(event) {
    const { x, y } = pointerPosition(view.canvas, event);
    const { cw, ch } = layout();
    const d = Math.floor((x - pad.left) / cw);
    const pos = Math.floor((y - pad.top) / ch);

    return d >= 0 && d < D_MODEL && pos >= 0 && pos < POSITIONS ? { pos, dim: d } : null;
  }

  view.canvas.addEventListener('pointermove', event => {
    const cell = cellAt(event);

    if (cell && (cell.pos !== hover.pos || cell.dim !== hover.dim)) {
      hover = cell;
      update();
    }
  });

  view.canvas.addEventListener('pointerdown', event => {
    const cell = cellAt(event);

    if (cell) {
      hover = cell;
      dim = cell.dim;
      update();
    }
  });

  view.canvas.tabIndex = 0;
  view.canvas.addEventListener('keydown', event => {
    const moves = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] };
    const move = moves[event.key];

    if (move) {
      event.preventDefault();
      hover = {
        pos: Math.max(0, Math.min(POSITIONS - 1, hover.pos + move[0])),
        dim: Math.max(0, Math.min(D_MODEL - 1, hover.dim + move[1])),
      };
      dim = hover.dim;
      update();
    }
  });

  update();
}
