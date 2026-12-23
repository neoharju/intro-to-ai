// The drawing of the KL-regularized optimum (boltzmann.js), in the worker of javascripts/viz-worker.js or on the
// page (offscreen.js). Two canvases: "panels", the reward curves above the distributions on a shared axis of
// lengths, and "chart", the score and the true value against the KL divergence over the whole range of β.
//
// The renderer owns the motion: a new β from the slider is reached by a short glide (exponential, 90 ms), and Play
// sweeps the slider from β = 10 to 0.01 in SWEEP_SECONDS. Each frame it reports the β it shows, for the page's
// read-outs. What does not move (gridlines, the reward curves, π_ref, the full sweep) is drawn once per size and
// theme into a layer that each frame copies; a frame computes π* (401 exponentials) and draws it, allocating
// nothing. With reduced motion, β changes at once and nothing moves by itself.
//
//   to here:    init { canvases: { panels, chart }, colors, reduced, debug, beta }, resize { id, width, height, ratio },
//               beta { value } (the slider), play { on }, hover { id, value } (an index of lengths or of the sweep,
//               −1 for none), visible { visible }, theme { colors }, motion { reduced }, stats, end
//   from here:  beta { beta, target, playing } (the β shown, the β it is heading for, whether Play is on)
import {
  DENSITY, KL_TICKS, POINTS, REWARD_TICKS, SPLIT, SWEEP, VALUE_TICKS, betaAt, chartLayout, chartY, densityTicks, densityY,
  klX, lengthX, lengths, panelLayout, positionOf, reference, reward, rewardY, solve, sweep, value,
} from './boltzmann-core';
import { cancelFrame, createRecorder, crisp, css, fit, layer, mix, nextFrame, rgba } from './paint';

const SWEEP_SECONDS = 9;
const GLIDE = 0.09;
// Never two frames within GAP ms: a screen faster than 100 Hz is drawn with every second (third) frame, as the header
// is (hero-render.js).
const GAP = 9.2;

export default function createBoltzmannRenderer(post) {
  const views = {};
  let paint = null;
  let reduced = false;
  let visible = false;
  let recorder = createRecorder(false);
  // The slider positions (0 at β = 10, 1 at β = 0.01) that the picture shows and that it is heading for.
  let position = 0;
  let target = 0;
  let playing = false;
  let hoverLength = -1;
  let hoverSweep = -1;
  let frame = 0;
  let last = 0;
  let reported = -1;
  const policy = new Float64Array(POINTS);
  const summary = { kl: 0, score: 0, value: 0, mean: 0 };
  const report = { type: 'beta', beta: 0, target: 0, playing: false };

  // The colours of a theme, as the strings that drawing needs (made once per theme, not per frame).
  function makePaint(colors) {
    return {
      colors,
      band: rgba(colors.ink, colors.dark ? 0.05 : 0.028),
      split: rgba(colors.ink, colors.dark ? 0.32 : 0.28),
      grid: colors.grid,
      axis: colors.axis,
      green: colors.aqua,
      orange: colors.orange,
      gap: rgba(colors.orange, colors.dark ? 0.16 : 0.12),
      referenceFill: rgba(colors.ink, colors.dark ? 0.1 : 0.07),
      referenceLine: colors.muted,
      blue: colors.blue,
      blueTop: rgba(colors.blue, colors.dark ? 0.42 : 0.3),
      blueBottom: rgba(colors.blue, colors.dark ? 0.06 : 0.04),
      future: 0.32,
      guide: rgba(colors.ink, 0.22),
      hover: colors.faint,
      surface: colors.surface,
      peakFill: css(mix(colors.surface, colors.aqua, 0.18)),
    };
  }

  function view(id) {
    return views[id];
  }

  // --- The panels ---

  function drawPanelLayer(v) {
    const { context: c, width, height, layout: L } = v;
    const ratio = v.ratio;
    const x0 = lengthX(L, 0);
    const xs = lengthX(L, SPLIT);
    const x1 = lengthX(L, 1);

    c.clearRect(0, 0, width, height);

    // Where the raters had examples: both panels, up to the dashed line.
    c.fillStyle = paint.band;
    c.fillRect(x0, L.top, xs - x0, L.split - L.top);
    c.fillRect(x0, L.lower, xs - x0, L.bottom - L.lower);

    c.lineWidth = 1;
    c.strokeStyle = paint.grid;
    c.beginPath();
    REWARD_TICKS.forEach(t => {
      const y = crisp(rewardY(L, t), ratio);

      c.moveTo(x0, y);
      c.lineTo(x1, y);
    });
    densityTicks(L).slice(1).forEach(t => {
      const y = crisp(densityY(L, t), ratio);

      c.moveTo(x0, y);
      c.lineTo(x1, y);
    });
    c.stroke();

    c.strokeStyle = paint.axis;
    c.beginPath();
    c.moveTo(x0, crisp(L.bottom, ratio));
    c.lineTo(x1, crisp(L.bottom, ratio));
    c.stroke();

    c.strokeStyle = paint.split;
    c.setLineDash([3, 4]);
    c.beginPath();
    c.moveTo(crisp(xs, ratio), L.top);
    c.lineTo(crisp(xs, ratio), L.bottom);
    c.stroke();
    c.setLineDash([]);

    // Between the reward model and the truth, where they part: what the optimizer will exploit.
    const first = Math.ceil(SPLIT * (POINTS - 1));

    c.fillStyle = paint.gap;
    c.beginPath();
    c.moveTo(lengthX(L, lengths[first]), rewardY(L, reward[first]));

    for (let i = first; i < POINTS; i++) {
      c.lineTo(lengthX(L, lengths[i]), rewardY(L, reward[i]));
    }

    for (let i = POINTS - 1; i >= first; i--) {
      c.lineTo(lengthX(L, lengths[i]), rewardY(L, value[i]));
    }

    c.closePath();
    c.fill();

    c.lineJoin = 'round';
    c.lineCap = 'round';
    c.lineWidth = 2.25;
    curve(c, L, value, 0, POINTS - 1, rewardY, paint.green);
    curve(c, L, reward, first, POINTS - 1, rewardY, paint.orange);
    // Where the two agree, the reward model is dashed over the truth: both colours, one line.
    c.lineCap = 'butt';
    c.setLineDash([5, 5]);
    curve(c, L, reward, 0, first, rewardY, paint.orange);
    c.setLineDash([]);
    c.lineCap = 'round';

    // The reference policy.
    area(c, L, reference, paint.referenceFill);
    c.lineWidth = 1.5;
    density(c, L, reference, paint.referenceLine);
  }

  function curve(c, L, values, from, to, y, color) {
    c.strokeStyle = color;
    c.beginPath();
    c.moveTo(lengthX(L, lengths[from]), y(L, values[from]));

    for (let i = from + 1; i <= to; i++) {
      c.lineTo(lengthX(L, lengths[i]), y(L, values[i]));
    }

    c.stroke();
  }

  function area(c, L, probabilities, fill) {
    c.fillStyle = fill;
    c.beginPath();
    c.moveTo(lengthX(L, 0), L.bottom);

    for (let i = 0; i < POINTS; i++) {
      c.lineTo(lengthX(L, lengths[i]), densityY(L, probabilities[i] * DENSITY));
    }

    c.lineTo(lengthX(L, 1), L.bottom);
    c.closePath();
    c.fill();
  }

  function density(c, L, probabilities, color) {
    c.strokeStyle = color;
    c.beginPath();

    for (let i = 0; i < POINTS; i++) {
      const x = lengthX(L, lengths[i]);
      const y = densityY(L, probabilities[i] * DENSITY);

      if (i) {
        c.lineTo(x, y);
      } else {
        c.moveTo(x, y);
      }
    }

    c.stroke();
  }

  function drawPanels() {
    const v = view('panels');

    if (!v || !v.width) {
      return;
    }

    const { context: c, layout: L } = v;

    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, v.canvas.width, v.canvas.height);
    c.drawImage(v.layer, 0, 0);
    c.setTransform(v.ratio, 0, 0, v.ratio, 0, 0);

    // The optimal policy: a soft gradient under a firm line.
    area(c, L, policy, v.gradient);
    c.lineWidth = 2.5;
    c.lineJoin = 'round';
    density(c, L, policy, paint.blue);

    // Its mean length: a small mark under the axis.
    const mx = lengthX(L, summary.mean);

    c.fillStyle = paint.blue;
    c.beginPath();
    c.moveTo(mx, L.bottom + 2);
    c.lineTo(mx + 4.5, L.bottom + 8);
    c.lineTo(mx - 4.5, L.bottom + 8);
    c.closePath();
    c.fill();

    if (hoverLength >= 0) {
      const x = crisp(lengthX(L, lengths[hoverLength]), v.ratio);

      c.strokeStyle = paint.hover;
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(x, L.top);
      c.lineTo(x, L.bottom);
      c.stroke();
      dot(c, x, rewardY(L, value[hoverLength]), 3.5, paint.green);
      dot(c, x, rewardY(L, reward[hoverLength]), 3.5, paint.orange);
      dot(c, x, densityY(L, reference[hoverLength] * DENSITY), 3.5, paint.referenceLine);
      dot(c, x, densityY(L, policy[hoverLength] * DENSITY), 3.5, paint.blue);
    }
  }

  function dot(c, x, y, r, color) {
    c.fillStyle = paint.surface;
    c.beginPath();
    c.arc(x, y, r + 2, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  }

  // --- The chart ---

  function drawChartLayer(v) {
    const { context: c, width, height, layout: L } = v;
    const data = sweep();

    c.clearRect(0, 0, width, height);
    c.lineWidth = 1;
    c.strokeStyle = paint.grid;
    c.beginPath();
    VALUE_TICKS.forEach(t => {
      if (t >= L.yMin && t <= L.yMax) {
        const y = crisp(chartY(L, t), v.ratio);

        c.moveTo(L.left, y);
        c.lineTo(L.right, y);
      }
    });
    c.stroke();

    c.strokeStyle = paint.axis;
    c.beginPath();
    c.moveTo(L.left, crisp(L.bottom, v.ratio));
    c.lineTo(L.right, crisp(L.bottom, v.ratio));
    KL_TICKS.forEach(t => {
      const x = crisp(klX(L, t), v.ratio);

      c.moveTo(x, L.bottom);
      c.lineTo(x, L.bottom + 4);
    });
    c.stroke();

    // The whole sweep, faint: where the policy is heading.
    c.globalAlpha = paint.future;
    c.lineWidth = 1.75;
    c.lineJoin = 'round';
    sweepCurve(c, L, data.score, SWEEP - 1, paint.orange);
    c.stroke();
    sweepCurve(c, L, data.value, SWEEP - 1, paint.green);
    c.stroke();
    c.globalAlpha = 1;
  }

  // The path of the sweep from β = 10 to its point `to` (not stroked: the caller may extend it).
  function sweepCurve(c, L, values, to, color) {
    const { kl } = sweep();

    c.strokeStyle = color;
    c.beginPath();
    c.moveTo(klX(L, kl[0]), chartY(L, values[0]));

    for (let k = 1; k <= to; k++) {
      c.lineTo(klX(L, kl[k]), chartY(L, values[k]));
    }
  }

  function drawChart() {
    const v = view('chart');

    if (!v || !v.width) {
      return;
    }

    const { context: c, layout: L } = v;
    const data = sweep();
    const reached = Math.min(SWEEP - 1, Math.floor(position * (SWEEP - 1)));
    const x = klX(L, summary.kl);

    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, v.canvas.width, v.canvas.height);
    c.drawImage(v.layer, 0, 0);
    c.setTransform(v.ratio, 0, 0, v.ratio, 0, 0);

    // The guide at the current KL, then the path so far, ending exactly at the current β.
    c.strokeStyle = paint.guide;
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(crisp(x, v.ratio), L.top);
    c.lineTo(crisp(x, v.ratio), L.bottom);
    c.stroke();

    c.lineWidth = 2.5;
    c.lineJoin = 'round';
    c.lineCap = 'round';
    sweepCurve(c, L, data.score, reached, paint.orange);
    c.lineTo(x, chartY(L, summary.score));
    c.stroke();
    sweepCurve(c, L, data.value, reached, paint.green);
    c.lineTo(x, chartY(L, summary.value));
    c.stroke();

    // The best that the true value gets: a ring on its curve.
    c.fillStyle = paint.peakFill;
    c.strokeStyle = paint.green;
    c.lineWidth = 1.5;
    c.beginPath();
    c.arc(klX(L, data.kl[data.peak]), chartY(L, data.value[data.peak]), 5.5, 0, Math.PI * 2);
    c.fill();
    c.stroke();

    dot(c, x, chartY(L, summary.score), 4, paint.orange);
    dot(c, x, chartY(L, summary.value), 4, paint.green);

    if (hoverSweep >= 0) {
      const hx = crisp(klX(L, data.kl[hoverSweep]), v.ratio);

      c.strokeStyle = paint.hover;
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(hx, L.top);
      c.lineTo(hx, L.bottom);
      c.stroke();
      dot(c, hx, chartY(L, data.score[hoverSweep]), 3, paint.orange);
      dot(c, hx, chartY(L, data.value[hoverSweep]), 3, paint.green);
    }
  }

  // --- Frames ---

  function draw() {
    solve(betaAt(position), policy, summary);
    drawPanels();
    drawChart();

    if (position !== reported || report.playing !== playing) {
      reported = position;
      report.beta = betaAt(position);
      report.target = betaAt(target);
      report.playing = playing;
      post(report);
    }
  }

  function moving() {
    return playing || position !== target;
  }

  function tick(time) {
    frame = 0;

    if (!visible) {
      last = 0;
      recorder.pause();
      return;
    }

    if (last && time - last < GAP) {
      frame = nextFrame(tick);
      return;
    }

    const started = performance.now();
    const dt = last ? Math.min(0.1, (time - last) / 1000) : 1 / 60;

    last = time;

    if (playing) {
      target = Math.min(1, target + dt / SWEEP_SECONDS);
      playing = target < 1;
    }

    position = reduced ? target : target + (position - target) * Math.exp(-dt / GLIDE);

    if (Math.abs(position - target) < 2e-4) {
      position = target;
    }

    draw();
    recorder.frame(time, performance.now() - started);

    if (moving()) {
      frame = nextFrame(tick);
    } else {
      last = 0;
      recorder.pause();
    }
  }

  function wake() {
    if (!frame && visible && moving()) {
      frame = nextFrame(tick);
    }
  }

  // A still picture now, for anything that changes what is drawn while nothing moves.
  function redraw() {
    if (!moving() || !visible) {
      draw();
    }
  }

  function resize(message) {
    const v = view(message.id);

    if (!v) {
      return;
    }

    v.width = message.width;
    v.height = message.height;
    v.ratio = message.ratio;
    v.layout = v.id === 'panels' ? panelLayout(v.width, v.height) : chartLayout(v.width, v.height);
    fit(v.canvas, v.context, v.width, v.height, v.ratio);
    v.layer = layer(v.canvas.width, v.canvas.height);
    v.layerContext = v.layer.getContext('2d');
    v.layerContext.setTransform(v.ratio, 0, 0, v.ratio, 0, 0);
    restyle(v);
  }

  // The layer and the gradient of a view, for its size and the theme.
  function restyle(v) {
    if (!v.width) {
      return;
    }

    const shim = { context: v.layerContext, width: v.width, height: v.height, layout: v.layout, ratio: v.ratio };

    if (v.id === 'panels') {
      v.gradient = v.context.createLinearGradient(0, v.layout.lower, 0, v.layout.bottom);
      v.gradient.addColorStop(0, paint.blueTop);
      v.gradient.addColorStop(1, paint.blueBottom);
      drawPanelLayer(shim);
    } else {
      drawChartLayer(shim);
    }
  }

  return function receive(message) {
    switch (message.type) {
      case 'init':
        paint = makePaint(message.colors);
        reduced = message.reduced;
        recorder = createRecorder(message.debug);
        position = positionOf(message.beta);
        target = position;
        Object.entries(message.canvases).forEach(([id, canvas]) => {
          const context = canvas.getContext('2d');

          views[id] = { id, canvas, context, width: 0, height: 0, ratio: 1 };
          // A context lost by the system (a GPU reset) comes back blank: draw it again.
          canvas.addEventListener('contextrestored', () => {
            if (views[id].width) {
              resize({ id, width: views[id].width, height: views[id].height, ratio: views[id].ratio });
              draw();
            }
          });
        });
        break;
      case 'resize':
        resize(message);
        draw();
        break;
      case 'beta':
        target = positionOf(message.value);
        playing = false;

        if (reduced) {
          position = target;
        }

        redraw();
        wake();
        break;
      case 'play':
        playing = message.on && !reduced;

        // Play at the end of the sweep starts it again from the top.
        if (playing && target >= 1) {
          target = 0;
        }

        redraw();
        wake();
        break;
      case 'hover':
        if (message.id === 'panels') {
          hoverLength = message.value;
        } else {
          hoverSweep = message.value;
        }

        redraw();
        break;
      case 'visible':
        visible = message.visible;
        wake();
        break;
      case 'theme':
        paint = makePaint(message.colors);
        Object.values(views).forEach(restyle);
        redraw();
        break;
      case 'motion':
        reduced = message.reduced;

        if (reduced) {
          playing = false;
          position = target;
          redraw();
        }

        break;
      case 'stats':
        post(recorder.stats());
        break;
      case 'end':
        cancelFrame(frame);
        frame = 0;
        visible = false;
        break;
      default:
    }
  };
}
