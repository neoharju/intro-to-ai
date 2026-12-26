// Logistic regression on two features, p = σ(w₁x₁ + w₂x₂ + w₀), trained by gradient descent on the mean log-loss
// (cross-entropy): the model of Week 3's figure. The figure trains it on the page (its 2D drawing) or in the worker of
// the 3D figures (viz/gl/scenes/logreg.js), with the same code, so an iteration allocates nothing.
import { createRandom } from './random';

export const X_RANGE = [-1, 1];
export const Y_RANGE = [-0.6, 0.6];
export const MAX_ITERATIONS = 5000;
// The reader adds points by clicking; the figure takes at most this many, a bound for its buffers that no reader
// clicking reaches.
export const MAX_POINTS = 512;
// Two iterations a frame at 60 frames a second, whatever the refresh rate of the screen.
const ITERATIONS_PER_SECOND = 120;

export const sigmoid = z => 1 / (1 + Math.exp(-z));

// Two overlapping clouds of 36 points, the same for every visit with the same seed.
export function makeData(seed) {
  const random = createRandom(seed);
  const points = [];
  const centres = [[-0.32, -0.18], [0.3, 0.22]];

  for (let label = 0; label < 2; label++) {
    for (let i = 0; i < 36; i++) {
      points.push({
        x: Math.max(-0.97, Math.min(0.97, centres[label][0] + 0.3 * random.normal())),
        y: Math.max(-0.57, Math.min(0.57, centres[label][1] + 0.22 * random.normal())),
        label,
      });
    }
  }

  return points;
}

// The mean log-loss of p = σ(w[0] x + w[1] y + w[2]) on the points; with `grad` (three numbers), its gradient too.
export function lossAndGradient(points, w, grad = null) {
  let loss = 0;

  if (grad) {
    grad[0] = 0;
    grad[1] = 0;
    grad[2] = 0;
  }

  for (let i = 0; i < points.length; i++) {
    const { x, y, label } = points[i];
    const z = w[0] * x + w[1] * y + w[2];

    // log(1 + exp(-z)) terms, written to avoid log(0).
    loss += label ? Math.log1p(Math.exp(-z)) : Math.log1p(Math.exp(z));

    if (grad) {
      const e = sigmoid(z) - label;

      grad[0] += e * x;
      grad[1] += e * y;
      grad[2] += e;
    }
  }

  const n = points.length || 1;

  if (grad) {
    grad[0] /= n;
    grad[1] /= n;
    grad[2] /= n;
  }

  return loss / n;
}

// How the model classifies the points at threshold t (class 1 where p ≥ t): into `out`, how many it gets right and
// how many it calls class 1.
export function evaluate(points, w, threshold, out) {
  out.correct = 0;
  out.positives = 0;

  for (let i = 0; i < points.length; i++) {
    const point = points[i];
    const predicted = sigmoid(w[0] * point.x + w[1] * point.y + w[2]) >= threshold ? 1 : 0;

    out.positives += predicted;
    out.correct += predicted === point.label ? 1 : 0;
  }

  return out;
}

// A run of the figure: the data, the weights and their training, and the loss after every iteration for the chart.
export function createModel(seed = 3) {
  const grad = new Float64Array(3);
  const model = {
    seed,
    points: makeData(seed),
    w: new Float64Array(3),
    rate: 1,
    iterations: 0,
    history: { xs: [], ys: [] },
    owed: 0,
    step,
    advance,
    resetWeights,
    newData,
    add,
    snapshot,
    resume,
    loss: () => lossAndGradient(model.points, model.w),
  };

  // The data, with the reader's points, and how far the training has come, as plain data, for another model to go on
  // with (the figure's 3D scene can fail: viz/gl/host.js).
  function snapshot() {
    return { seed: model.seed, points: model.points, w: model.w, iterations: model.iterations, history: model.history };
  }

  // Goes on from another model's snapshot, if it had the data that this one is set to; false if not.
  function resume(from) {
    if (!from || from.seed !== model.seed) {
      return false;
    }

    Object.assign(model, from, { owed: 0 });

    return true;
  }

  // One gradient descent step, and the loss it leads to (with the loss at the start before the first).
  function step() {
    const loss = lossAndGradient(model.points, model.w, grad);

    if (model.iterations === 0) {
      model.history.xs.push(0);
      model.history.ys.push(loss);
    }

    for (let i = 0; i < 3; i++) {
      model.w[i] -= model.rate * grad[i];
    }

    model.iterations += 1;
    model.history.xs.push(model.iterations);
    model.history.ys.push(lossAndGradient(model.points, model.w));
  }

  // Trains for `dt` milliseconds at ITERATIONS_PER_SECOND (at most a second's worth at once); false once the training is
  // over (MAX_ITERATIONS).
  function advance(dt) {
    model.owed = Math.min(ITERATIONS_PER_SECOND, model.owed + (dt / 1000) * ITERATIONS_PER_SECOND);

    while (model.owed >= 1 && model.iterations < MAX_ITERATIONS) {
      model.owed -= 1;
      step();
    }

    return model.iterations < MAX_ITERATIONS;
  }

  function resetWeights() {
    model.w.fill(0);
    model.iterations = 0;
    model.owed = 0;
    model.history.xs.length = 0;
    model.history.ys.length = 0;
  }

  function newData(next) {
    model.seed = next;
    model.points = makeData(next);
    resetWeights();
  }

  // A point of the reader's; false once the figure has all it takes.
  function add(x, y, label) {
    if (model.points.length >= MAX_POINTS) {
      return false;
    }

    model.points.push({ x, y, label });

    return true;
  }

  return model;
}
