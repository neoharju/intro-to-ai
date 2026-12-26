// A toy version of model collapse (Week 7's figure): the "model" is a probability distribution over 20 categories,
// and each generation is fitted to samples drawn from the previous generation's model. The figure runs it on the page
// (its 2D drawing) or in the worker of the 3D figures (viz/gl/scenes/collapse.js), with the same code.
export const CATEGORIES = 20;
export const SAMPLE_SIZES = [25, 50, 100, 200, 500, 1000];
export const REAL_SHARES = [0, 0.05, 0.1, 0.25, 0.5];
export const MAX_GENERATIONS = 200;
const GENERATIONS_PER_SECOND = 6;

// A long-tailed distribution over 20 categories (Zipf-like, p_k proportional to 1 / k^1.2).
export function original() {
  const weights = Array.from({ length: CATEGORIES }, (v, k) => 1 / (k + 1) ** 1.2);
  const total = weights.reduce((a, b) => a + b, 0);

  return weights.map(w => w / total);
}

// Adds n samples drawn from the distribution dist to counts.
function sample(dist, n, counts, random) {
  const cumulative = [];
  let sum = 0;

  dist.forEach(p => {
    sum += p;
    cumulative.push(sum);
  });

  for (let i = 0; i < n; i++) {
    const r = random() * sum;
    let k = cumulative.findIndex(c => r < c);

    if (k < 0) {
      k = dist.length - 1;
    }

    counts[k] += 1;
  }
}

// One generation: draw n samples and fit the next model to them, here simply the observed frequencies
// (the maximum-likelihood estimate). The samples come from the current model, except for a share of
// fresh real data drawn from the original distribution. Without real data, a category that gets no
// samples has probability 0 from then on.
export function nextGeneration(model, n, random = Math.random, real = null, share = 0) {
  const fresh = real ? Math.round(n * share) : 0;
  const counts = new Array(model.length).fill(0);

  sample(model, n - fresh, counts, random);
  sample(real || model, fresh, counts, random);

  return counts.map(c => c / n);
}

// The total variation distance between two distributions: the largest difference between the probabilities that
// they give to any set of categories, half the sum of the differences of the single ones.
export function distanceBetween(a, b) {
  let sum = 0;

  for (let k = 0; k < a.length; k++) {
    sum += Math.abs(a[k] - b[k]);
  }

  return sum / 2;
}

export function aliveIn(model) {
  let alive = 0;

  for (let k = 0; k < model.length; k++) {
    alive += model[k] > 0 ? 1 : 0;
  }

  return alive;
}

// A run of the figure: the current model, its generation, the settings, and the categories left in each generation
// for the chart. `onGeneration(model)` hears of every new model (the 3D scene keeps them all).
export function createRun(onGeneration = () => {}) {
  const truth = original();
  const run = {
    truth,
    model: truth.slice(),
    generation: 0,
    sizeIndex: 2,
    shareIndex: 0,
    history: { xs: [0], ys: [CATEGORIES] },
    budget: 0,
    step,
    reset,
    advance,
    snapshot,
    resume,
    // A run ends after MAX_GENERATIONS, or earlier when one category has all the probability and no real data comes
    // in, because then nothing can change any more.
    finished: () => run.generation >= MAX_GENERATIONS || (REAL_SHARES[run.shareIndex] === 0 && run.model.includes(1)),
    alive: () => aliveIn(run.model),
    distance: () => distanceBetween(run.model, truth),
  };

  function step() {
    run.model = nextGeneration(run.model, SAMPLE_SIZES[run.sizeIndex], Math.random, truth, REAL_SHARES[run.shareIndex]);
    run.generation += 1;
    run.history.xs.push(run.generation);
    run.history.ys.push(aliveIn(run.model));
    onGeneration(run.model);
  }

  function reset() {
    run.model = truth.slice();
    run.generation = 0;
    run.history.xs.length = 0;
    run.history.ys.length = 0;
    run.history.xs.push(0);
    run.history.ys.push(CATEGORIES);
  }

  // How far the run has come, as plain data, for another run to go on with (the figure's 3D scene can fail:
  // viz/gl/host.js).
  function snapshot() {
    const { sizeIndex, shareIndex, model, generation, history } = run;

    return { sizeIndex, shareIndex, model, generation, history };
  }

  // Goes on from another run's snapshot, if that had the settings of this one; false if not.
  function resume(from) {
    if (!from || from.sizeIndex !== run.sizeIndex || from.shareIndex !== run.shareIndex) {
      return false;
    }

    run.model = from.model;
    run.generation = from.generation;
    run.history = from.history;
    run.budget = 0;

    return true;
  }

  // Runs for `dt` milliseconds at GENERATIONS_PER_SECOND; false once the run has finished.
  function advance(dt) {
    run.budget += (dt / 1000) * GENERATIONS_PER_SECOND;

    while (run.budget >= 1 && !run.finished()) {
      run.budget -= 1;
      step();
    }

    return !run.finished();
  }

  return run;
}
