// A network with one hidden layer for 2-D inputs:
//   h = act(W1 x + b1),  p = sigmoid(w2 · h + b2)
// trained on the mean binary cross-entropy with backpropagation and the Adam optimizer.
//
// The figure trains it on the page (its 2D drawing) or in the worker of the 3D figures (viz/gl/scenes/mlp.js),
// 240 epochs a second, so an epoch allocates nothing: the trainer keeps its buffers.
import { createRandom } from './random';

export const ACTIVATIONS = {
  relu: { f: z => (z > 0 ? z : 0), df: z => (z > 0 ? 1 : 0) },
  tanh: { f: Math.tanh, df: z => 1 - Math.tanh(z) ** 2 },
  sigmoid: {
    f: z => 1 / (1 + Math.exp(-z)),
    df: z => {
      const s = 1 / (1 + Math.exp(-z));
      return s * (1 - s);
    },
  },
  step: { f: z => (z > 0 ? 1 : 0), df: () => 0 },
};

export const RATE = 0.03;
export const MAX_EPOCHS = 4000;
// Four epochs a frame at 60 frames a second, whatever the refresh rate of the screen.
const EPOCHS_PER_SECOND = 240;

const sigmoid = z => 1 / (1 + Math.exp(-z));

// The three data sets of the figure, 100 points each, the same on every visit.
export function makeData(kind, seed) {
  const random = createRandom(seed);
  const points = [];

  if (kind === 'xor') {
    [[-0.5, -0.5, 0], [0.5, 0.5, 0], [-0.5, 0.5, 1], [0.5, -0.5, 1]].forEach(([cx, cy, label]) => {
      for (let i = 0; i < 25; i++) {
        points.push({ x: cx + 0.18 * random.normal(), y: cy + 0.18 * random.normal(), label });
      }
    });
  } else if (kind === 'circle') {
    for (let i = 0; i < 100; i++) {
      const inner = i % 2 === 0;
      const r = inner ? 0.35 * Math.sqrt(random()) : 0.62 + 0.3 * random();
      const a = 2 * Math.PI * random();

      points.push({ x: r * Math.cos(a), y: r * Math.sin(a), label: inner ? 1 : 0 });
    }
  } else {
    // Two interleaved half-moons.
    for (let i = 0; i < 100; i++) {
      const upper = i % 2 === 0;
      const a = Math.PI * random();
      const x = upper ? Math.cos(a) - 0.5 : 0.5 - Math.cos(a);
      const y = upper ? Math.sin(a) - 0.25 : 0.25 - Math.sin(a);

      points.push({ x: 0.8 * x + 0.06 * random.normal(), y: 0.8 * y + 0.06 * random.normal(), label: upper ? 1 : 0 });
    }
  }

  return points;
}

// Parameters as one flat array: W1 (hidden x 2), b1 (hidden), w2 (hidden), b2.
export function createNetwork(hidden, activation, random) {
  const size = hidden * 4 + 1;
  const params = new Float64Array(size);
  // Glorot-uniform limits for tanh/sigmoid, He-uniform for ReLU.
  const limit1 = activation === 'relu' ? Math.sqrt(6 / 2) : Math.sqrt(6 / (2 + hidden));
  const limit2 = Math.sqrt(6 / (hidden + 1));

  for (let j = 0; j < hidden; j++) {
    params[2 * j] = (2 * random() - 1) * limit1;
    params[2 * j + 1] = (2 * random() - 1) * limit1;
    params[3 * hidden + j] = (2 * random() - 1) * limit2;
  }

  return {
    hidden,
    activation,
    params,
    m: new Float64Array(size),
    v: new Float64Array(size),
    t: 0,
  };
}

export function forward(net, x, y, hiddenOut) {
  const { hidden, params } = net;
  const act = ACTIVATIONS[net.activation].f;
  let z = params[4 * hidden];

  for (let j = 0; j < hidden; j++) {
    const pre = params[2 * j] * x + params[2 * j + 1] * y + params[2 * hidden + j];
    const h = act(pre);

    if (hiddenOut) {
      hiddenOut[j] = pre;
    }

    z += params[3 * hidden + j] * h;
  }

  return sigmoid(z);
}

// Mean loss and its gradient with respect to all parameters.
export function lossAndGradient(net, points) {
  const grad = new Float64Array(net.params.length);

  return { loss: gradient(net, points, grad, new Float64Array(net.hidden)), grad };
}

// The same into buffers the caller keeps (`pre` has the size of the hidden layer): returns the loss.
export function gradient(net, points, grad, pre) {
  const { hidden, params } = net;
  const { f, df } = ACTIVATIONS[net.activation];
  let loss = 0;

  grad.fill(0);

  for (let i = 0; i < points.length; i++) {
    const point = points[i];
    const p = forward(net, point.x, point.y, pre);
    const eps = 1e-12;

    loss -= point.label ? Math.log(p + eps) : Math.log(1 - p + eps);

    // d loss / d z for a sigmoid output with cross-entropy is p - y.
    const delta = p - point.label;

    grad[4 * hidden] += delta;

    for (let j = 0; j < hidden; j++) {
      const h = f(pre[j]);
      const deltaHidden = delta * params[3 * hidden + j] * df(pre[j]);

      grad[3 * hidden + j] += delta * h;
      grad[2 * j] += deltaHidden * point.x;
      grad[2 * j + 1] += deltaHidden * point.y;
      grad[2 * hidden + j] += deltaHidden;
    }
  }

  const n = points.length || 1;

  for (let i = 0; i < grad.length; i++) {
    grad[i] /= n;
  }

  return loss / n;
}

export function adamStep(net, grad, rate, beta1 = 0.9, beta2 = 0.999, epsilon = 1e-8) {
  net.t += 1;

  for (let i = 0; i < net.params.length; i++) {
    net.m[i] = beta1 * net.m[i] + (1 - beta1) * grad[i];
    net.v[i] = beta2 * net.v[i] + (1 - beta2) * grad[i] * grad[i];

    const mHat = net.m[i] / (1 - beta1 ** net.t);
    const vHat = net.v[i] / (1 - beta2 ** net.t);

    net.params[i] -= (rate * mHat) / (Math.sqrt(vHat) + epsilon);
  }
}

export function accuracy(net, points) {
  let correct = 0;

  for (let i = 0; i < points.length; i++) {
    if ((forward(net, points[i].x, points[i].y) >= 0.5 ? 1 : 0) === points[i].label) {
      correct += 1;
    }
  }

  return correct / (points.length || 1);
}

// A run of the figure: the data set, the network and its training, and the loss every 10 epochs for the chart.
// Each epoch is a forward pass over all points, the loss, backpropagation and one Adam step.
export function createTrainer() {
  let grad = null;
  let pre = null;
  const trainer = {
    kind: 'xor',
    hidden: 4,
    activation: 'tanh',
    seed: 1,
    points: makeData('xor', 3),
    net: null,
    epoch: 0,
    history: { xs: [], ys: [] },
    owed: 0,
    reset,
    train,
    advance,
    snapshot,
    resume,
    setData(kind) {
      trainer.kind = kind;
      trainer.points = makeData(kind, 3);
      reset();
    },
  };

  // How far the training has come, as plain data, for another trainer to go on with (the figure's 3D scene can fail:
  // viz/gl/host.js).
  function snapshot() {
    const { kind, hidden, activation, seed, points, net, epoch, history } = trainer;

    return { kind, hidden, activation, seed, points, net, epoch, history };
  }

  // Goes on from another trainer's snapshot, if that trained the network that this one is set to; false if not.
  function resume(from) {
    if (!from || ['kind', 'hidden', 'activation', 'seed'].some(name => from[name] !== trainer[name])) {
      return false;
    }

    Object.assign(trainer, from, { owed: 0 });
    makeBuffers();

    return true;
  }

  function makeBuffers() {
    grad = new Float64Array(trainer.net.params.length);
    pre = new Float64Array(trainer.hidden);
  }

  function lossNow() {
    return gradient(trainer.net, trainer.points, grad, pre);
  }

  function reset() {
    trainer.net = createNetwork(trainer.hidden, trainer.activation, createRandom(1000 + trainer.seed * 31 + trainer.hidden));
    makeBuffers();
    trainer.epoch = 0;
    trainer.owed = 0;
    trainer.history.xs.length = 0;
    trainer.history.ys.length = 0;
    trainer.history.xs.push(0);
    trainer.history.ys.push(lossNow());
  }

  function train() {
    gradient(trainer.net, trainer.points, grad, pre);
    adamStep(trainer.net, grad, RATE);
    trainer.epoch += 1;

    if (trainer.epoch % 10 === 0) {
      trainer.history.xs.push(trainer.epoch);
      trainer.history.ys.push(lossNow());
    }
  }

  // Trains for `dt` milliseconds at EPOCHS_PER_SECOND (at most a second's worth at once); false once the training is
  // over (MAX_EPOCHS).
  function advance(dt) {
    trainer.owed = Math.min(EPOCHS_PER_SECOND, trainer.owed + (dt / 1000) * EPOCHS_PER_SECOND);

    while (trainer.owed >= 1 && trainer.epoch < MAX_EPOCHS) {
      trainer.owed -= 1;
      train();
    }

    return trainer.epoch < MAX_EPOCHS;
  }

  reset();

  return trainer;
}
