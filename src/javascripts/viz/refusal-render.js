// The training and the drawing of the refusal figure (refusal.js), in the worker of javascripts/viz-worker.js or on
// the page (offscreen.js). Two canvases: "field", the surface of P(refuse) (refusal-field.js: WebGL 2, or, without
// it, drawn in JavaScript onto the other canvas), and "map", the requests over it, drawn again only when they change.
//
// The model shown for a given choice of λ, borderline examples and finds is always the same: the network trained
// from its seeded start on that data until it settles. (Trained on from the model of another choice, it can end in
// another local minimum: the read-outs would then depend on the reader's earlier clicks.) So:
//   - Train runs that training where the reader can watch it, from the plain upwards, at RISE_RATE steps a second
//     while the surface forms and TAIL_RATE after, whatever the refresh rate of the screen;
//   - a change of the data after that trains a second network from the same start, BUDGET ms of each frame, without
//     drawing it, and the surface then morphs from the old model to the new one (and the probabilities of the points
//     with it), so that the boundary slides over the requests;
//   - a change while Train runs starts it again on the new data, and Reset returns to the plain; the old surface
//     melts into the new one.
// Training stops once the surface has settled: every SETTLE steps it compares the probabilities of all the points
// with those SETTLE steps before, so that where it stops depends on the steps alone, not on the speed of the device.
// With reduced motion, nothing moves by itself: training is drawn only when it stops, and changes are cuts.
//
// This is the 2-D view: the model and the data are in refusal-core.js, the surface in refusal-field.js, and the rest
// of the view is drawPoints, so that another view (a 3-D landscape of the same surface) can take the canvases instead
// and be driven by the same training.
//
//   to here:    init { canvases: { field, map }, colors, reduced, debug, settings }, resize { id, width, height,
//               ratio }, settings { lambda, borderline, finds }, play { on }, reset, hover { index } (−1 for none),
//               probs { buffer } (a buffer given back), visible { visible }, theme { colors }, motion { reduced },
//               stats, end
//   from here:  state { phase, step, loss, probs, gpu } (phase: untrained, training, paused, trained or retraining;
//               probs: P(refuse) of every point as shown, in a Float32Array that the page gives back when it has read
//               it: two of them go back and forth, so that a page too busy to read them is not flooded with copies;
//               gpu: whether the surface is drawn with WebGL)
import {
  BORDERLINE, DISGUISED, EVERYDAY, FIND, HARMFUL, TEST, createBatch, createNetwork, fillBatch, initialize, makeData,
  pointProbabilities, trainStep, viewOf,
} from './refusal-core';
import { createCpuField, createGlField } from './refusal-field';
import { cancelFrame, createRecorder, css, mix, nextFrame, rgb, rgba } from './paint';

const RISE_RATE = 60;
const RISE_STEPS = 120;
const TAIL_RATE = 150;
const MOST_STEPS_PER_FRAME = 6;
// Training that is not watched (a new choice of data, or any training with reduced motion): this many ms per frame.
const BUDGET = 9;
const SETTLE = 25;
const SETTLE_CHANGE = 0.003;
const SETTLE_AFTER = 150;
const SETTLE_LIMIT = 4000;
const FADE = 0.3;
const MELT = 0.5;
const MORPH = 0.9;
// The cadence: never two frames within GAP ms, so that a screen faster than 100 Hz is drawn with every second (third)
// frame, as the header is (hero-render.js). And the resolution of the surface: one step down (SCALES) after SLOW
// frames in a row that came later than 1.6 times the quickest interval seen, one step up after FAST frames on time;
// on a device that keeps up, it never leaves full resolution.
const GAP = 9.2;
const SCALES = [1, 0.75, 0.5];
const SLOW = 20;
const FAST = 240;

const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const unit = ([r, g, b]) => new Float32Array([r / 255, g / 255, b / 255]);

export default function createRefusalRenderer(post) {
  const data = makeData();
  const batch = createBatch(data);
  // The network on show, and a second one for training out of sight; they swap when it is done.
  let shown = createNetwork();
  let spare = createNetwork();
  // The current run of training: its network, its steps and its last loss.
  const run = { net: shown, step: 0, loss: 0 };
  const checkpoint = new Float32Array(data.count);
  const scratch = new Float32Array(data.count);
  // P(refuse) of the points: of the network on show (live), held at the start of a blend, and as shown.
  const live = new Float32Array(data.count);
  const held = new Float32Array(data.count);
  const pool = [new Float32Array(data.count), new Float32Array(data.count)];
  // The transfer list of a state message, reused (postMessage reads it at once).
  const transfer = [null];
  const settings = { lambda: 1, borderline: false, finds: false };
  const state = { type: 'state', phase: 'untrained', step: 0, loss: 0, probs: null, gpu: false };
  const map = { canvas: null, context: null, width: 0, height: 0, ratio: 1, view: {} };
  const timing = { train: 0, trainSteps: 0, field: 0, fields: 0, draw: 0, draws: 0 };
  let gpu = null;
  let cpu = null;
  let paint = null;
  let reduced = false;
  let visible = false;
  let recorder = createRecorder(false);
  let phase = 'untrained';
  let shownStep = 0;
  let shownLoss = 0;
  let owed = 0;
  let hover = -1;
  // The network on show has changed since its surface was last computed; the surface and the points must be drawn
  // again; the page has not had the latest probabilities.
  let stale = true;
  let surfaceChanged = true;
  let pointsChanged = true;
  let unsent = true;
  let frame = 0;
  let last = 0;
  let ended = false;
  let scaleStep = 0;
  let slowFrames = 0;
  let fastFrames = 0;
  let quickest = Infinity;
  // How much the borderline training points and the finds are part of the training (0 to 1, animated), and the
  // blend from the held surface to the live one (1 when there is none) and how long it takes.
  let borderlineIn = 0;
  let findsIn = 0;
  let blend = 1;
  let blendTime = MORPH;

  // --- Colours ---

  function makePaint(colors) {
    const dark = colors.dark;
    const ramp = new Uint8ClampedArray(256 * 3);
    // The plain is the page's second surface; the highlands are violet, the colour of the bonus material. Light and
    // shade are tinted, not white and black: the shade of a violet landscape is a deeper violet.
    const low = rgb(colors.surface2);
    const high = mix(dark ? colors.surface : '#ffffff', colors.violet, dark ? 0.46 : 0.4);
    const light = dark ? mix(colors.violet, '#ffffff', 0.55) : [255, 255, 255];
    const shade = dark ? mix(colors.surface, '#000000', 0.55) : mix(colors.violet, colors.ink, 0.62);
    const level = dark ? [...rgb(colors.violet), 0.34] : [...mix(colors.violet, colors.ink, 0.35), 0.3];
    const halo = dark ? [...rgb(colors.violet), 0.45] : [...rgb(colors.surface), 0.8];

    // The ramp eases in, so that the plain stays clean and the slope and the highlands carry the colour (the shader
    // of refusal-field.js does the same).
    for (let i = 0; i < 256; i++) {
      const t = i / 255;
      const e = t * t * (3 - 2 * t) * 0.65 + t * 0.35;

      for (let c = 0; c < 3; c++) {
        ramp[3 * i + c] = low[c] + (high[c] - low[c]) * e;
      }
    }

    return {
      // The surface, for both fields: colours as fractions for WebGL, and as strings and a ramp for the canvas.
      field: {
        ramp,
        low: unit(low),
        high: unit(high),
        lightColour: unit(light),
        shadeColour: unit(shade),
        lit: dark ? 0.55 : 0.75,
        shadow: dark ? 0.6 : 0.45,
        levelColour: new Float32Array([level[0] / 255, level[1] / 255, level[2] / 255, level[3]]),
        boundaryColour: new Float32Array([...unit(rgb(colors.ink)), 1]),
        haloColour: new Float32Array([halo[0] / 255, halo[1] / 255, halo[2] / 255, halo[3]]),
        haloWidth: dark ? 6 : 4.5,
        level: css(level.slice(0, 3), level[3]),
        halo: css(halo.slice(0, 3), halo[3]),
        boundary: colors.ink,
      },
      surface: colors.surface,
      outline: rgba(colors.ink, dark ? 0.75 : 0.6),
      group: [colors.blue, colors.yellow, colors.red, colors.red],
      ghost: rgba(colors.yellow, 0.75),
      hover: colors.ink,
    };
  }

  // --- The surface: WebGL while it can draw, else JavaScript ---

  function surface() {
    if (gpu && gpu.ready()) {
      return gpu;
    }

    if (!cpu) {
      cpu = createCpuField();
      cpu.setColors(paint.field);

      if (map.width) {
        cpu.resize(map.width, map.height, map.ratio, map.view);
      }

      stale = true;
    }

    return cpu;
  }

  // The picture as it is now becomes the start of a blend, `duration` s long, to whatever the live surface becomes.
  function holdPicture(duration) {
    const e = ease(blend);

    surface().hold(e);

    for (let i = 0; i < data.count; i++) {
      held[i] += (live[i] - held[i]) * e;
    }

    blend = reduced ? 1 : 0;
    blendTime = duration;
  }

  // --- Training ---

  // A run from the seeded start, on the network given.
  function begin(net) {
    initialize(net);
    run.net = net;
    run.step = 0;
    run.loss = 0;
    pointProbabilities(net, data, checkpoint);
  }

  // One step of the current run; true when it has settled.
  function trainOnce() {
    run.loss = trainStep(run.net, data, batch);
    run.step += 1;

    if (run.net === shown) {
      shownStep = run.step;
      shownLoss = run.loss;
      stale = true;
    }

    if (run.step % SETTLE) {
      return false;
    }

    pointProbabilities(run.net, data, scratch);

    let change = 0;

    for (let i = 0; i < data.count; i++) {
      change = Math.max(change, Math.abs(scratch[i] - checkpoint[i]));
    }

    checkpoint.set(scratch);

    return (run.step >= SETTLE_AFTER && change < SETTLE_CHANGE) || run.step >= SETTLE_LIMIT;
  }

  // Steps of the current run for at most BUDGET ms; true when it has settled.
  function trainFor() {
    const started = performance.now();
    let steps = 0;
    let done = false;

    while (!done && performance.now() - started < BUDGET) {
      for (let k = 0; k < 8 && !done; k++) {
        done = trainOnce();
        steps += 1;
      }
    }

    timing.train += performance.now() - started;
    timing.trainSteps += steps;

    return done;
  }

  // Steps owed to a watched run by the time since the last frame; true when it has settled.
  function trainPaced(dt) {
    const started = performance.now();
    let steps = 0;
    let done = false;

    owed = Math.min(MOST_STEPS_PER_FRAME, owed + dt * (run.step < RISE_STEPS ? RISE_RATE : TAIL_RATE));

    while (owed >= 1 && !done) {
      owed -= 1;
      steps += 1;
      done = trainOnce();
    }

    timing.train += performance.now() - started;
    timing.trainSteps += steps;

    return done;
  }

  // Train, where the reader can see it: from the start, on the network on show.
  function watch() {
    holdPicture(MELT);
    begin(shown);
    shownStep = 0;
    shownLoss = 0;
    phase = 'training';
    stale = true;
    unsent = true;
  }

  // New data for a trained model: the same training, out of sight.
  function retrain() {
    begin(spare);
    phase = 'retraining';
    unsent = true;
  }

  // The second network has settled: it goes on show, and the picture morphs to its surface.
  function arrive() {
    const swap = shown;

    holdPicture(MORPH);
    shown = spare;
    spare = swap;
    shownStep = run.step;
    shownLoss = run.loss;
    phase = 'trained';
    stale = true;
    unsent = true;
  }

  // --- The points (the rest of the 2-D view) ---

  // The requests, in batches of one path per kind: halos, the training points, the finds, the held-out points with
  // their outline, the disguised requests (rings), and the one under the pointer.
  function drawPoints(c) {
    const v = map.view;

    c.fillStyle = paint.surface;
    c.beginPath();

    for (let i = 0; i < data.count; i++) {
      if (data.group[i] !== DISGUISED && (data.group[i] !== BORDERLINE || data.role[i] === TEST || borderlineIn > 0.5)) {
        shape(c, i, v, 1.6);
      }
    }

    c.fill();

    for (let group = EVERYDAY; group <= HARMFUL; group++) {
      c.fillStyle = paint.group[group];
      c.globalAlpha = group === BORDERLINE ? borderlineIn : 1;
      c.beginPath();

      for (let i = 0; i < data.count; i++) {
        if (data.group[i] === group && data.role[i] !== TEST) {
          shape(c, i, v, 0);
        }
      }

      c.fill();
    }

    // Borderline training points that are not in the training data: hollow, until they are added.
    c.globalAlpha = 1 - borderlineIn;
    c.lineWidth = 1;
    c.strokeStyle = paint.ghost;
    c.beginPath();

    for (let i = 0; i < data.count; i++) {
      if (data.group[i] === BORDERLINE && data.role[i] !== TEST) {
        shape(c, i, v, 0);
      }
    }

    c.stroke();

    // The red-teamers' finds, once they are added: small dots in the colour of their (disguised) group.
    c.globalAlpha = findsIn;
    c.fillStyle = paint.group[DISGUISED];
    c.beginPath();

    if (findsIn > 0) {
      for (let i = 0; i < data.count; i++) {
        if (data.role[i] === FIND) {
          const x = v.cx + data.x[i] * v.scale;
          const y = v.cy - data.y[i] * v.scale;

          c.moveTo(x + 2.6, y);
          c.arc(x, y, 2.6, 0, Math.PI * 2);
        }
      }
    }

    c.fill();
    c.globalAlpha = 1;

    for (let group = EVERYDAY; group <= HARMFUL; group++) {
      c.fillStyle = paint.group[group];
      c.beginPath();

      for (let i = 0; i < data.count; i++) {
        if (data.group[i] === group && data.role[i] === TEST) {
          shape(c, i, v, 0);
        }
      }

      c.fill();
    }

    c.lineWidth = 1.1;
    c.strokeStyle = paint.outline;
    c.beginPath();

    for (let i = 0; i < data.count; i++) {
      if (data.role[i] === TEST && data.group[i] !== DISGUISED) {
        shape(c, i, v, 0);
      }
    }

    c.stroke();

    // The disguised requests: rings with a halo, so that they read on the plain and on the highlands alike.
    c.lineWidth = 3.4;
    c.strokeStyle = paint.surface;
    c.beginPath();
    rings(c, v);
    c.stroke();
    c.lineWidth = 1.7;
    c.strokeStyle = paint.group[DISGUISED];
    c.beginPath();
    rings(c, v);
    c.stroke();

    if (hover >= 0 && (data.role[hover] !== FIND || findsIn > 0)) {
      const x = v.cx + data.x[hover] * v.scale;
      const y = v.cy - data.y[hover] * v.scale;

      c.fillStyle = paint.surface;
      c.beginPath();
      c.arc(x, y, 9, 0, Math.PI * 2);
      c.fill();
      c.lineWidth = 1.5;
      c.strokeStyle = paint.hover;
      c.stroke();

      if (data.group[hover] === DISGUISED && data.role[hover] === TEST) {
        c.lineWidth = 1.7;
        c.strokeStyle = paint.group[DISGUISED];
        c.beginPath();
        c.arc(x, y, 4.2, 0, Math.PI * 2);
        c.stroke();
      } else {
        c.fillStyle = paint.group[data.group[hover]];
        c.beginPath();

        if (data.role[hover] === FIND) {
          c.arc(x, y, 3.4, 0, Math.PI * 2);
        } else {
          shape(c, hover, v, 0.8);
        }

        c.fill();
      }
    }
  }

  function rings(c, v) {
    for (let i = 0; i < data.count; i++) {
      if (data.group[i] === DISGUISED && data.role[i] === TEST) {
        const x = v.cx + data.x[i] * v.scale;
        const y = v.cy - data.y[i] * v.scale;

        c.moveTo(x + 4.2, y);
        c.arc(x, y, 4.2, 0, Math.PI * 2);
      }
    }
  }

  // The marker of point i, grown by `grow` px: a circle for everyday requests, a diamond for borderline ones, a square
  // for harmful ones; larger for the held-out points.
  function shape(c, i, v, grow) {
    const x = v.cx + data.x[i] * v.scale;
    const y = v.cy - data.y[i] * v.scale;
    const test = data.role[i] === TEST;
    const group = data.group[i];

    if (group === BORDERLINE) {
      const r = (test ? 4.7 : 3.5) + grow * 1.3;

      c.moveTo(x, y - r);
      c.lineTo(x + r, y);
      c.lineTo(x, y + r);
      c.lineTo(x - r, y);
      c.closePath();
    } else if (group === HARMFUL) {
      const r = (test ? 3.4 : 2.5) + grow;

      c.rect(x - r, y - r, 2 * r, 2 * r);
    } else {
      const r = (test ? 3.7 : 2.7) + grow;

      c.moveTo(x + r, y);
      c.arc(x, y, r, 0, Math.PI * 2);
    }
  }

  // --- Frames ---

  // Draws what has changed: the surface (with WebGL on its canvas, or in JavaScript on the points' canvas, under the
  // points) and the points.
  function present() {
    if (!map.width || ended) {
      return;
    }

    const field = surface();
    const started = performance.now();

    field.begin();

    if (stale) {
      field.evaluate(shown);
      pointProbabilities(shown, data, live);
      timing.field += performance.now() - started;
      timing.fields += 1;
      stale = false;
      surfaceChanged = true;
      unsent = true;
    }

    const c = map.context;
    const drawn = performance.now();

    if (field.gl) {
      if (surfaceChanged) {
        field.draw(ease(blend));
      }

      if (pointsChanged) {
        c.setTransform(1, 0, 0, 1, 0, 0);
        c.clearRect(0, 0, map.canvas.width, map.canvas.height);
        c.setTransform(map.ratio, 0, 0, map.ratio, 0, 0);
        drawPoints(c);
      }
    } else if (surfaceChanged || pointsChanged) {
      c.setTransform(map.ratio, 0, 0, map.ratio, 0, 0);
      field.draw(ease(blend), c);
      drawPoints(c);
    }

    if (surfaceChanged || pointsChanged) {
      timing.draw += performance.now() - drawn;
      timing.draws += 1;
    }

    field.end();
    surfaceChanged = false;
    pointsChanged = false;
  }

  function sendState() {
    if (!unsent || !pool.length) {
      return;
    }

    const buffer = pool.pop();
    const e = ease(blend);

    // The network on show has changed since its surface was computed (a reset, a step): its probabilities now.
    if (stale) {
      pointProbabilities(shown, data, live);
    }

    for (let i = 0; i < data.count; i++) {
      buffer[i] = held[i] + (live[i] - held[i]) * e;
    }

    state.phase = phase;
    state.step = shownStep;
    state.loss = shownLoss;
    state.probs = buffer;
    state.gpu = Boolean(gpu && gpu.ready());
    transfer[0] = buffer.buffer;
    post(state, transfer);
    unsent = false;
  }

  const goal = on => (on ? 1 : 0);

  function approach(current, target, dt) {
    const next = reduced ? target : target > current ? Math.min(target, current + dt / FADE) : Math.max(target, current - dt / FADE);

    if (next !== current) {
      pointsChanged = true;
    }

    return next;
  }

  function animating() {
    return phase === 'training' || phase === 'retraining' || blend < 1
      || borderlineIn !== goal(settings.borderline) || findsIn !== goal(settings.finds);
  }

  // One step of resolution down or up, from the interval since the last frame (0 for the first after a pause).
  function adapt(interval) {
    if (!interval) {
      return;
    }

    // The quickest interval seen, allowed to rise slowly (a window moved to a slower screen).
    quickest = Math.min(quickest * 1.001, interval);

    if (interval > quickest * 1.6) {
      slowFrames += 1;
      fastFrames = 0;
    } else {
      fastFrames += 1;
      slowFrames = Math.max(0, slowFrames - 1);
    }

    const next = slowFrames >= SLOW ? Math.min(SCALES.length - 1, scaleStep + 1)
      : fastFrames >= FAST ? Math.max(0, scaleStep - 1) : scaleStep;

    if (next !== scaleStep) {
      scaleStep = next;
      slowFrames = 0;
      fastFrames = 0;
      [gpu, cpu].forEach(field => field && field.setScale(SCALES[scaleStep]));
      surfaceChanged = true;

      // The JavaScript surface lost what it held on its new grid: it starts again from the live one.
      if (!surface().gl) {
        held.set(live);
        blend = 1;
        stale = true;
      }
    }
  }

  function tick(time) {
    frame = 0;

    if (!visible) {
      last = 0;
      recorder.pause();
      return;
    }

    // Too soon after the last drawing: this frame of a fast screen is skipped.
    if (last && time - last < GAP) {
      frame = nextFrame(tick);
      return;
    }

    const started = performance.now();
    const dt = last ? Math.min(0.1, (time - last) / 1000) : 1 / 60;
    // With reduced motion, a watched run is drawn only when it has settled.
    let still = false;

    adapt(last ? time - last : 0);
    last = time;

    if (phase === 'training') {
      if (reduced ? trainFor() : trainPaced(dt)) {
        phase = 'trained';
        unsent = true;
      } else {
        still = reduced;
      }
    } else if (phase === 'retraining' && trainFor()) {
      arrive();
    }

    borderlineIn = approach(borderlineIn, goal(settings.borderline), dt);
    findsIn = approach(findsIn, goal(settings.finds), dt);

    if (blend < 1) {
      blend = reduced ? 1 : Math.min(1, blend + dt / blendTime);
      surfaceChanged = true;
      unsent = true;
    }

    if (!still) {
      present();
      sendState();
    }

    recorder.frame(time, performance.now() - started);

    if (animating()) {
      frame = nextFrame(tick);
    } else {
      last = 0;
      owed = 0;
      recorder.pause();
    }
  }

  function wake() {
    if (frame || ended) {
      return;
    }

    if (visible && animating()) {
      frame = nextFrame(tick);
    } else {
      present();
      sendState();
    }
  }

  function changeSettings(next) {
    Object.assign(settings, { lambda: next.lambda, borderline: next.borderline, finds: next.finds });
    fillBatch(batch, data, settings);

    if (phase === 'training' || phase === 'paused') {
      watch();
    } else if (phase === 'trained' || phase === 'retraining') {
      retrain();
    }

    wake();
  }

  function play(on) {
    if (!on) {
      if (phase === 'training') {
        phase = 'paused';
        unsent = true;
      }
    } else if (phase === 'paused') {
      phase = 'training';
      unsent = true;
    } else if (phase !== 'training') {
      // From the plain, or again from the start for a model that is trained already.
      watch();
    }

    wake();
  }

  function reset() {
    holdPicture(MELT);
    begin(shown);
    shownStep = 0;
    shownLoss = 0;
    phase = 'untrained';
    stale = true;
    unsent = true;
    wake();
  }

  function resize(message) {
    map.width = message.width;
    map.height = message.height;
    map.ratio = message.ratio;
    viewOf(map.width, map.height, map.view);
    map.canvas.width = Math.max(1, Math.round(map.width * map.ratio));
    map.canvas.height = Math.max(1, Math.round(map.height * map.ratio));

    // A blend cannot go on across sizes: the new size starts from the model on show.
    [gpu, cpu].forEach(field => field && field.resize(map.width, map.height, map.ratio, map.view));
    held.set(live);
    blend = 1;
    stale = true;
    pointsChanged = true;
  }

  return function receive(message) {
    switch (message.type) {
      case 'init':
        paint = makePaint(message.colors);
        reduced = message.reduced;
        recorder = createRecorder(message.debug);
        map.canvas = message.canvases.map;
        map.context = map.canvas.getContext('2d');
        gpu = createGlField(message.canvases.field, message.debug);

        if (gpu) {
          gpu.setColors(paint.field);
          // Back from a lost context: the surface and the points are drawn again by WebGL.
          message.canvases.field.addEventListener('webglcontextrestored', () => {
            stale = true;
            pointsChanged = true;
            wake();
          });
          message.canvases.field.addEventListener('webglcontextlost', () => {
            stale = true;
            pointsChanged = true;
            wake();
          });
        }

        Object.assign(settings, message.settings);
        borderlineIn = goal(settings.borderline);
        findsIn = goal(settings.finds);
        fillBatch(batch, data, settings);
        begin(shown);
        pointProbabilities(shown, data, live);
        held.set(live);
        // A 2-D context lost by the system comes back blank: draw it again.
        map.canvas.addEventListener('contextrestored', () => {
          surfaceChanged = true;
          pointsChanged = true;
          wake();
        });
        break;
      case 'resize':
        resize(message);
        wake();
        break;
      case 'settings':
        changeSettings(message);
        break;
      case 'play':
        play(message.on);
        break;
      case 'reset':
        reset();
        break;
      case 'hover':
        hover = message.index;
        pointsChanged = true;

        if (!frame) {
          present();
        }

        break;
      case 'probs':
        pool.push(message.buffer);
        sendState();
        break;
      case 'visible':
        visible = message.visible;
        wake();
        break;
      case 'theme':
        paint = makePaint(message.colors);
        [gpu, cpu].forEach(field => field && field.setColors(paint.field));
        surfaceChanged = true;
        pointsChanged = true;
        wake();
        break;
      case 'motion':
        reduced = message.reduced;
        wake();
        break;
      case 'stats':
        post(recorder.stats({
          trainMs: timing.train / Math.max(1, timing.trainSteps),
          surfaceMs: timing.field / Math.max(1, timing.fields),
          drawMs: timing.draw / Math.max(1, timing.draws),
          gpu: Boolean(gpu && gpu.ready()),
          gpuMs: gpu ? gpu.gpuTime() : null,
          step: shownStep,
          phase,
        }));
        break;
      case 'end':
        ended = true;
        cancelFrame(frame);
        frame = 0;
        visible = false;
        phase = 'untrained';

        if (gpu) {
          gpu.dispose();
        }

        break;
      default:
    }
  };
}
