// The frame loop of the renderer's views (the header, and the course map of the front page): one loop for all of
// them, in the worker, so that they move together and stop together.
//
// A view is drawn with every frame of a screen of up to 100 Hz, and with every second (third, fourth) frame of a
// faster one: 60 to 100 times a second. A frame that comes less than GAP after the last drawing is skipped: 9.2 ms is
// halfway between the frames of a 100 Hz screen (10 ms apart) and those of a 120 Hz one (8.3 ms), so that a frame a
// little early or late never changes the choice. Everything moves by the time that has passed, not by frames.
//
// When frames come late (the GPU cannot keep up), the views draw their scene at a lower resolution, a step at a
// time, and climb back when frames are on time again: more than one frame in eight late over 1.5 s steps down,
// fewer than one in fifty for 4.5 s steps up.
const GAP = 9.2;
const LEVELS = [1, 0.8, 0.66, 0.5];
const WINDOW = 90;
const WARMUP = 30;

export function createLoop({ debug = false } = {}) {
  const views = [];
  const nextFrame = typeof requestAnimationFrame === 'function'
    ? callback => requestAnimationFrame(callback)
    : callback => setTimeout(() => callback(performance.now()), 1000 / 60);
  const intervals = new Float32Array(WINDOW);
  let frame = 0;
  let drawn = 0;
  let level = 0;
  let measured = 0;
  let calm = 0;
  let warm = 0;
  // Debug statistics (hero-render.js): the time between drawings, and each view's work on the CPU, in ms.
  const log = debug ? { intervals: new Float32Array(8192), work: new Float32Array(8192), count: 0, late: [] } : null;

  function judge(interval) {
    if (++warm < WARMUP) {
      return;
    }

    intervals[measured++] = interval;

    if (measured < WINDOW) {
      return;
    }

    let fastest = Infinity;
    let late = 0;

    for (let k = 0; k < WINDOW; k++) {
      fastest = Math.min(fastest, intervals[k]);
    }

    for (let k = 0; k < WINDOW; k++) {
      late += intervals[k] > fastest * 1.6 ? 1 : 0;
    }

    measured = 0;
    calm = late < WINDOW / 50 ? calm + 1 : 0;

    const next = late > WINDOW / 8 ? Math.min(LEVELS.length - 1, level + 1) : calm >= 3 ? Math.max(0, level - 1) : level;

    if (next !== level) {
      level = next;
      calm = 0;
      warm = 0;

      for (let k = 0; k < views.length; k++) {
        views[k].quality(LEVELS[level]);
      }
    }
  }

  function tick(time) {
    let running = false;

    frame = 0;

    for (let k = 0; k < views.length; k++) {
      running = running || views[k].running();
    }

    if (!running) {
      drawn = 0;
      warm = 0;
      return;
    }

    frame = nextFrame(tick);

    if (drawn && time - drawn < GAP) {
      return;
    }

    const interval = drawn ? time - drawn : 0;
    const started = log ? performance.now() : 0;

    drawn = time;

    if (interval) {
      judge(interval);
    }

    for (let k = 0; k < views.length; k++) {
      if (views[k].running()) {
        views[k].draw(time, Math.min(interval || 1000 / 60, 100));
      }
    }

    if (log && interval) {
      log.intervals[log.count % 8192] = interval;
      log.work[log.count % 8192] = performance.now() - started;
      log.count += 1;

      // When the late frames came (ms since the epoch), to set them beside what the page was doing.
      if (interval > 25 && log.late.length < 256) {
        log.late.push(Math.round(performance.timeOrigin + time), Math.round(interval));
      }
    }
  }

  return {
    add(view) {
      views.push(view);
      view.quality(LEVELS[level]);
    },
    remove(view) {
      const index = views.indexOf(view);

      if (index >= 0) {
        views.splice(index, 1);
      }
    },
    wake() {
      if (!frame) {
        frame = nextFrame(tick);
      }
    },
    // For the debug statistics: what has been logged since the last call, and the level of resolution.
    stats() {
      if (!log) {
        return null;
      }

      const count = Math.min(log.count, 8192);
      const result = { intervals: log.intervals.slice(0, count), work: log.work.slice(0, count), late: log.late, scale: LEVELS[level] };

      log.count = 0;
      log.late = [];

      return result;
    },
  };
}
