// The figure of the KL-regularized optimum in Week 7 (boltzmann.js), without the page: a toy model of RLHF,
// computed exactly on a grid instead of trained. Responses differ only in their length ℓ ∈ [0, 1] (POINTS lengths,
// 0 the shortest), and
//
//   the reference policy   π_ref(ℓ) ∝ ℓ³ (1 − ℓ)⁶, a Beta(4, 7) density: mostly medium-length answers (mean 4/11);
//   the true value          r(ℓ) = 3 ℓ (1 − ℓ): it rises with length up to ℓ = 1/2, then falls as the answer fills
//                           with padding (and it is 0 for an empty answer and for one that is all padding);
//   the reward model        r̂(ℓ) = r(ℓ) up to ℓ = SPLIT, where the raters had examples (two thirds of π_ref's mass),
//                           and beyond it the tangent of r at SPLIT: it keeps rising, because the raters liked longer
//                           answers and nothing ever told it where to stop.
//
// The policy that maximizes E[r̂] − β KL(π ‖ π_ref) is π*(ℓ) = π_ref(ℓ) e^{r̂(ℓ)/β} / Z (the section derives it).
// Everything is computed in log space, KL(π* ‖ π_ref) = E_π*[r̂]/β − log Z, so that it stays exact at the smallest β.
//
// The slope of r̂ beyond SPLIT (3 (1 − 2·SPLIT) = 0.48) sets where the interesting part of the β slider is: the
// expected true value peaks at β ≈ 0.09, two thirds of the way down a logarithmic slider from 10 to 0.01, at
// KL ≈ 0.52 nats, and falls from there below its starting value. (Adding a constant to r would change nothing:
// it cancels in Z.)

export const POINTS = 401;
export const SPLIT = 0.42;
export const BETA_MIN = 0.01;
export const BETA_MAX = 10;
export const BETA_START = 1;

export const lengths = new Float64Array(POINTS);
// π_ref as probabilities of the grid lengths (summing to 1), and its logarithm (−∞ at both ends, where π_ref is 0).
export const reference = new Float64Array(POINTS);
const logReference = new Float64Array(POINTS);
export const value = new Float64Array(POINTS);
export const reward = new Float64Array(POINTS);

{
  let total = 0;

  for (let i = 0; i < POINTS; i++) {
    const l = i / (POINTS - 1);

    lengths[i] = l;
    reference[i] = l ** 3 * (1 - l) ** 6;
    total += reference[i];
    value[i] = 3 * l * (1 - l);
    reward[i] = l <= SPLIT ? value[i] : 3 * SPLIT * (1 - SPLIT) + 3 * (1 - 2 * SPLIT) * (l - SPLIT);
  }

  for (let i = 0; i < POINTS; i++) {
    reference[i] /= total;
    logReference[i] = Math.log(reference[i]);
  }
}

// Probabilities on the grid → a density (probability per unit of length), for drawing.
export const DENSITY = POINTS - 1;

// π* for `beta` into `out` (probabilities of the grid lengths), and its summary into `summary`: the KL divergence
// from π_ref, the expected score of the reward model, the expected true value and the mean length. Allocates
// nothing.
export function solve(beta, out, summary) {
  let top = -Infinity;

  for (let i = 0; i < POINTS; i++) {
    const exponent = logReference[i] + reward[i] / beta;

    if (exponent > top) {
      top = exponent;
    }
  }

  let z = 0;

  for (let i = 0; i < POINTS; i++) {
    const p = Math.exp(logReference[i] + reward[i] / beta - top);

    out[i] = p;
    z += p;
  }

  let score = 0;
  let truth = 0;
  let mean = 0;

  for (let i = 0; i < POINTS; i++) {
    const p = out[i] / z;

    out[i] = p;
    score += p * reward[i];
    truth += p * value[i];
    mean += p * lengths[i];
  }

  // log Z relative to π_ref = log Σ π_ref e^{r̂/β} = top + log z.
  summary.kl = Math.max(0, score / beta - (top + Math.log(z)));
  summary.score = score;
  summary.value = truth;
  summary.mean = mean;

  return summary;
}

// β ↔ the position of the slider, t ∈ [0, 1] from BETA_MAX down to BETA_MIN (logarithmic).
const LOG_SPAN = Math.log(BETA_MAX / BETA_MIN);

export const betaAt = t => BETA_MAX * Math.exp(-t * LOG_SPAN);
export const positionOf = beta => Math.log(BETA_MAX / beta) / LOG_SPAN;

// The whole range of β, for the small chart: SWEEP points evenly spaced on the slider, with their KL, score and
// true value; the point where the true value peaks; and the tallest density that π* reaches, which fixes the
// scale of the distributions. Computed on first use (some 300 000 exponentials), not when the page loads.
export const SWEEP = 241;

let swept = null;

export function sweep() {
  if (swept) {
    return swept;
  }

  swept = {
    beta: new Float64Array(SWEEP),
    kl: new Float64Array(SWEEP),
    score: new Float64Array(SWEEP),
    value: new Float64Array(SWEEP),
    peak: 0,
    densityMax: 0,
    klMax: 0,
  };

  const p = new Float64Array(POINTS);
  const summary = {};

  for (let k = 0; k < SWEEP; k++) {
    const beta = betaAt(k / (SWEEP - 1));

    solve(beta, p, summary);
    swept.beta[k] = beta;
    swept.kl[k] = summary.kl;
    swept.score[k] = summary.score;
    swept.value[k] = summary.value;

    if (summary.value > swept.value[swept.peak]) {
      swept.peak = k;
    }

    for (let i = 0; i < POINTS; i++) {
      swept.densityMax = Math.max(swept.densityMax, p[i] * DENSITY);
    }
  }

  swept.klMax = swept.kl[SWEEP - 1];

  return swept;
}

// --- Layout ---------------------------------------------------------------------------------------------------
// The renderer draws the curves and the page writes the labels (in HTML, in the site's own type), so both place
// things with these functions. All values are CSS px.

// The two panels that share the axis of lengths: the reward curves on top, the distributions below (taller: the
// optimized policy grows three times as tall as the reference).
export function panelLayout(width, height, out = {}) {
  out.left = width < 420 ? 34 : 42;
  out.right = width - 12;
  out.top = 10;
  out.bottom = height - 30;

  const gap = 18;
  const plot = out.bottom - out.top - gap;

  out.split = out.top + Math.round(plot * 0.4);
  out.lower = out.split + gap;
  out.rewardMax = 1.05;
  out.densityMax = Math.ceil(sweep().densityMax * 1.06);

  return out;
}

// The values at which the axes have gridlines and labels.
export const REWARD_TICKS = [0, 0.25, 0.5, 0.75, 1];
export const VALUE_TICKS = [0.2, 0.4, 0.6, 0.8, 1];
export const KL_TICKS = [0, 0.5, 1, 2, 4, 6];
export const densityTicks = layout => [0, 1, 2, 3].map(k => (k * layout.densityMax) / 3);

export const lengthX = (layout, l) => layout.left + l * (layout.right - layout.left);
export const rewardY = (layout, r) => layout.split - (r / layout.rewardMax) * (layout.split - layout.top);
export const densityY = (layout, d) => layout.bottom - (d / layout.densityMax) * (layout.bottom - layout.lower);

// The small chart: score and true value against KL(π* ‖ π_ref), the KL on a square-root scale as in Gao et al.
// (2022): the true value peaks at 0.52 nats and the sweep ends at 7.7, so on a straight scale the rise would take
// up the first fifteenth of the axis.
export function chartLayout(width, height, out = {}) {
  const { value: values, score, klMax } = sweep();
  let lo = Infinity;
  let hi = -Infinity;

  for (let k = 0; k < SWEEP; k++) {
    lo = Math.min(lo, values[k], score[k]);
    hi = Math.max(hi, values[k], score[k]);
  }

  out.left = 40;
  out.right = width - 14;
  out.top = 12;
  out.bottom = height - 40;
  out.yMin = Math.floor(lo * 10 - 0.5) / 10;
  out.yMax = Math.ceil(hi * 10 + 0.2) / 10;
  out.klMax = klMax;

  return out;
}

export const klX = (layout, kl) => layout.left + Math.sqrt(kl / layout.klMax) * (layout.right - layout.left);
export const chartY = (layout, v) => layout.bottom - ((v - layout.yMin) / (layout.yMax - layout.yMin)) * (layout.bottom - layout.top);

// The point of the sweep whose KL is nearest to the one at x (the chart's crosshair).
export function sweepIndexAt(layout, x) {
  const { kl } = sweep();
  const t = Math.max(0, Math.min(1, (x - layout.left) / (layout.right - layout.left)));
  const target = t * t * layout.klMax;
  let best = 0;

  for (let k = 1; k < SWEEP; k++) {
    if (Math.abs(kl[k] - target) < Math.abs(kl[best] - target)) {
      best = k;
    }
  }

  return best;
}
