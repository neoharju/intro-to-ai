import { COLORS, createAnimator, createCanvas, el, fmt, frame, isDark, legend, prefersReducedMotion, slider, stat } from './lib';

const PEOPLE = 1000;
const PRIORS = [0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.3, 0.5];

const COLOR = {
  get truePositive() { return COLORS.orange; },
  get falseNegative() { return COLORS.orange; },
  get falsePositive() { return COLORS.blue; },
  get trueNegative() { return COLORS.quiet; },
};

const percent = (p, digits = 1) => `${fmt(100 * p, digits)}%`;

// The four kinds of people, in the order they are placed: has the condition and tests positive, has it and
// tests negative, no condition and positive, no condition and negative.
const TP = 0;
const FN = 1;
const FP = 2;
const TN = 3;
const COLS = 50;
const ROWS = PEOPLE / COLS;
// A change sweeps across the grid from left to right: each person changes over CHANGE of the transition,
// starting a little later the further right they stand.
const SWEEP_SECONDS = 0.75;
const CHANGE = 0.45;

// Bayes rule with natural frequencies: 1000 people, of whom P(condition) have the condition; the
// observation (a positive test) has probability P(positive | condition) and P(positive | no condition).
export function bayesCounts(prior, sensitivity, falsePositiveRate) {
  const withCondition = Math.round(PEOPLE * prior);
  const truePositives = Math.round(withCondition * sensitivity);
  const without = PEOPLE - withCondition;
  const falsePositives = Math.round(without * falsePositiveRate);

  return {
    withCondition,
    truePositives,
    falseNegatives: withCondition - truePositives,
    falsePositives,
    trueNegatives: without - falsePositives,
  };
}

export function posterior(prior, sensitivity, falsePositiveRate) {
  const joint = prior * sensitivity;
  const evidence = joint + (1 - prior) * falsePositiveRate;

  return { joint, evidence, posterior: evidence > 0 ? joint / evidence : NaN };
}

export default function mountBayes(figure) {
  const { body } = frame(figure, 'Bayes rule with 1000 people');
  let prior = 0.05;
  let sensitivity = 0.9;
  let falsePositiveRate = 0.2;

  const stage = el('div', { class: 'vz-stage', style: 'padding:.6rem' });
  const view = createCanvas(stage, {
    aspect: 0.4,
    minHeight: 150,
    maxHeight: 300,
    label: 'A grid of 1000 people coloured by whether they have the condition and whether they test positive.',
    onResize: () => { sprites = null; render(); },
  });
  // The kind of every person before and after the change, and how far the sweep has come (0 to 1).
  const before = new Uint8Array(PEOPLE);
  const after = new Uint8Array(PEOPLE);
  let sweep = 1;
  let sprites = null;
  const animator = createAnimator(figure, render);

  const priorControl = slider({
    label: 'P(condition)',
    min: 0,
    max: PRIORS.length - 1,
    value: PRIORS.indexOf(prior),
    format: i => percent(PRIORS[i], PRIORS[i] < 0.01 ? 1 : 0),
    onInput: i => { prior = PRIORS[i]; update(); },
  });
  const sensitivityControl = slider({
    label: 'P(positive | condition)',
    min: 50,
    max: 100,
    value: 90,
    format: v => `${v}%`,
    onInput: v => { sensitivity = v / 100; update(); },
  });
  const falsePositiveControl = slider({
    label: 'P(positive | no condition)',
    min: 0,
    max: 50,
    value: 20,
    format: v => `${v}%`,
    onInput: v => { falsePositiveRate = v / 100; update(); },
  });

  const priorStat = stat('Prior P(condition)');
  const posteriorStat = stat('Posterior P(condition | positive)');
  const sentence = el('p', { class: 'vz-narration', 'aria-live': 'polite' });
  const formula = el('p', { class: 'vz-math', style: 'margin:0' });
  const ratio = el('p', { class: 'vz-math', style: 'margin:.35rem 0 0' });

  body.append(
    el('div', { class: 'vz-controls' }, priorControl.node, sensitivityControl.node, falsePositiveControl.node),
    stage,
    legend([
      { color: COLOR.truePositive, label: 'Has the condition, tests positive' },
      { style: `background:var(--surface);box-shadow:inset 0 0 0 2px ${COLOR.falseNegative}`, label: 'Has the condition, tests negative' },
      { color: COLOR.falsePositive, label: 'No condition, tests positive' },
      { color: COLOR.trueNegative, label: 'No condition, tests negative' },
    ]),
    el('div', { class: 'vz-split', style: 'margin-top:.85rem' },
      el('div', { class: 'vz-panel' }, el('h5', {}, 'In numbers'), sentence, formula, ratio,
        el('p', { class: 'vz-note' }, 'c = has the condition, + = tests positive; the dots are rounded to whole people.')),
      el('div', { class: 'vz-stats', style: 'margin-top:0' }, priorStat.node, posteriorStat.node))
  );

  function update() {
    const counts = bayesCounts(prior, sensitivity, falsePositiveRate);
    const { joint, evidence, posterior: post } = posterior(prior, sensitivity, falsePositiveRate);
    const positives = counts.truePositives + counts.falsePositives;
    const notJoint = (1 - prior) * falsePositiveRate;

    sentence.textContent = positives
      ? `Of ${PEOPLE} people, ${counts.withCondition} have the condition and ${positives} test positive. `
        + `Only ${counts.truePositives} of the ${positives} positives have the condition.`
      : `Of ${PEOPLE} people, ${counts.withCondition} have the condition and nobody tests positive.`;

    formula.textContent = `P(c | +) = P(c) P(+|c) / P(+) = ${fmt(prior, 3)} × ${fmt(sensitivity, 2)} / `
      + `(${fmt(prior, 3)} × ${fmt(sensitivity, 2)} + ${fmt(1 - prior, 3)} × ${fmt(falsePositiveRate, 2)}) `
      + `= ${fmt(joint, 4)} / ${fmt(evidence, 4)} = ${Number.isFinite(post) ? fmt(post, 3) : 'undefined'}`;

    ratio.textContent = notJoint > 0
      ? `Ratio form: R = ${fmt(joint, 4)} / ${fmt(notJoint, 4)} = ${fmt(joint / notJoint, 3)}, and R / (1 + R) = ${fmt(post, 3)}.`
      : 'Ratio form: no false positives, so R is infinite and every positive has the condition.';

    priorStat.set(percent(prior, prior < 0.01 ? 1 : 0));
    posteriorStat.set(Number.isFinite(post) ? percent(post) : '–');
    arrange(counts);
  }

  // People are placed column by column: first those with the condition (positives on top), then
  // those without (positives on top). A person whose kind changes does so in a sweep across the grid;
  // a change during a sweep starts from what is on screen.
  function arrange(counts) {
    const ends = [counts.truePositives, counts.truePositives + counts.falseNegatives,
      counts.truePositives + counts.falseNegatives + counts.falsePositives];

    for (let i = 0; i < PEOPLE; i++) {
      before[i] = progressOf(i) >= 0.5 ? after[i] : before[i];
      after[i] = i < ends[0] ? TP : i < ends[1] ? FN : i < ends[2] ? FP : TN;
    }

    sweep = prefersReducedMotion() ? 1 : 0;
    animator.run();
  }

  // How far person i is through the change (0 to 1).
  function progressOf(i) {
    const delay = (Math.floor(i / ROWS) / COLS) * (1 - CHANGE);

    return Math.max(0, Math.min(1, (sweep - delay) / CHANGE));
  }

  // One picture for each kind at the current size and pixel ratio: a dot lit softly from above, or the ring
  // of a person who has the condition but tests negative.
  function makeSprites(r) {
    const ratio = view.ratio;
    const half = Math.ceil(r + 2);
    const size = Math.ceil(2 * half * ratio);
    const colors = [COLOR.truePositive, COLOR.falseNegative, COLOR.falsePositive, COLOR.trueNegative];

    return colors.map((color, kind) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');

      canvas.width = size;
      canvas.height = size;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.beginPath();

      if (kind === FN) {
        ctx.arc(half, half, r - Math.max(1, r * 0.45) / 2, 0, Math.PI * 2);
        ctx.strokeStyle = color;
        ctx.lineWidth = Math.max(1, r * 0.45);
        ctx.stroke();
      } else {
        ctx.arc(half, half, r, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();

        if (kind !== TN) {
          const light = ctx.createRadialGradient(half - r * 0.35, half - r * 0.4, 0, half, half, r);

          light.addColorStop(0, `rgba(255, 255, 255, ${isDark() ? 0.3 : 0.36})`);
          light.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = light;
          ctx.fill();
        }
      }

      return { canvas, half };
    });
  }

  function render(seconds) {
    const { ctx, width, height } = view;

    if (!width) {
      return false;
    }

    if (seconds) {
      sweep = Math.min(1, sweep + seconds / SWEEP_SECONDS);
    }

    const size = Math.min((width - 4) / COLS, (height - 4) / ROWS);
    const ox = (width - size * COLS) / 2;
    const oy = (height - size * ROWS) / 2;
    const r = Math.max(1.2, size * 0.36);

    if (!sprites || sprites.r !== r) {
      sprites = { r, list: makeSprites(r) };
    }

    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < PEOPLE; i++) {
      const x = ox + Math.floor(i / ROWS) * size + size / 2;
      const y = oy + (i % ROWS) * size + size / 2;
      const p = before[i] === after[i] ? 1 : progressOf(i);

      if (p < 1) {
        const old = sprites.list[before[i]];

        ctx.globalAlpha = 1 - p;
        ctx.drawImage(old.canvas, x - old.half, y - old.half, 2 * old.half, 2 * old.half);
      }

      if (p > 0) {
        const next = sprites.list[after[i]];
        // The new kind swells a little as it arrives.
        const half = next.half * (1 + 0.4 * Math.sin(Math.PI * p) * (p < 1 ? 1 : 0));

        ctx.globalAlpha = p;
        ctx.drawImage(next.canvas, x - half, y - half, 2 * half, 2 * half);
      }
    }

    ctx.globalAlpha = 1;

    return sweep < 1;
  }

  update();
  before.set(after);
  sweep = 1;
}
