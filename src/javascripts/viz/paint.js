// Drawing helpers for the renderers of javascripts/viz-worker.js (boltzmann-render.js, refusal-render.js), which run
// in a worker or on the page: nothing here may touch the DOM or lib.js (which reads the page's CSS when it loads).

// "#rrggbb" → [r, g, b].
export function rgb(hex) {
  const value = parseInt(hex.slice(1), 16);

  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

export function rgba(hex, alpha) {
  const [r, g, b] = rgb(hex);

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// The colour t of the way from a to b, as [r, g, b].
export function mix(a, b, t) {
  const ca = rgb(a);
  const cb = rgb(b);

  return [0, 1, 2].map(i => ca[i] + (cb[i] - ca[i]) * t);
}

export const css = ([r, g, b], alpha = 1) => `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}, ${alpha})`;

// A canvas to draw into and copy from: an OffscreenCanvas where there is one (always in a worker).
export function layer(width, height) {
  if (typeof OffscreenCanvas === 'function') {
    return new OffscreenCanvas(Math.max(1, width), Math.max(1, height));
  }

  const canvas = document.createElement('canvas');

  canvas.width = Math.max(1, width);
  canvas.height = Math.max(1, height);

  return canvas;
}

// requestAnimationFrame where the scope has it (pages, and workers in current browsers), else a timer.
export const nextFrame = typeof requestAnimationFrame === 'function'
  ? callback => requestAnimationFrame(callback)
  : callback => setTimeout(() => callback(performance.now()), 1000 / 60);

export const cancelFrame = typeof cancelAnimationFrame === 'function' ? id => cancelAnimationFrame(id) : id => clearTimeout(id);

// A canvas sized for width × height CSS px at `ratio` device pixels per px, drawing in CSS px.
export function fit(canvas, context, width, height, ratio) {
  canvas.width = Math.max(1, Math.round(width * ratio));
  canvas.height = Math.max(1, Math.round(height * ratio));
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
}

// The coordinate nearest to v at which a line `lineWidth` px wide covers whole device pixels: sharp hairlines on
// screens of every density.
export function crisp(v, ratio, lineWidth = 1) {
  const device = Math.round(lineWidth * ratio);

  return device % 2 ? (Math.floor(v * ratio) + 0.5) / ratio : Math.round(v * ratio) / ratio;
}

// Frame times, for measuring only (the debug flag of offscreen.js): the interval between drawn frames and the work
// of each, in two rings of the last 4096 frames.
export function createRecorder(enabled) {
  const SIZE = 4096;
  const intervals = new Float64Array(SIZE);
  const work = new Float64Array(SIZE);
  let count = 0;
  let last = 0;

  return {
    // time: the frame's timestamp (from requestAnimationFrame); spent: the ms it took to draw.
    frame(time, spent) {
      if (!enabled) {
        return;
      }

      if (last) {
        intervals[count % SIZE] = time - last;
        work[count % SIZE] = spent;
        count += 1;
      }

      last = time;
    },
    // A pause (off screen, nothing to draw) is not a long frame.
    pause() {
      last = 0;
    },
    stats(extra) {
      const n = Math.min(count, SIZE);

      return { type: 'stats', intervals: Array.from(intervals.subarray(0, n)), work: Array.from(work.subarray(0, n)), ...extra };
    },
    reset() {
      count = 0;
      last = 0;
    },
  };
}
