// Week 7, bonus "Alignment in practice": the KL-regularized optimum of RLHF, computed exactly in a toy model where
// answers differ only in length (boltzmann-core.js). The slider sets β; the panels show the reward curves and the
// policies π_ref and π* ∝ π_ref e^{r̂/β}; the small chart follows the reward model's score and the true value
// against KL(π* ‖ π_ref) over the whole range of β. The drawing and its motion run in a worker
// (boltzmann-render.js, through offscreen.js); this module builds the controls, the labels, the tooltips and the
// read-outs.
import {
  BETA_START, DENSITY, KL_TICKS, POINTS, SPLIT, VALUE_TICKS, betaAt, chartLayout, chartY, densityTicks,
  densityY, klX, lengthX, lengths, panelLayout, positionOf, reference, reward, rewardY, solve, sweep, sweepIndexAt, value,
} from './boltzmann-core';
import { overlayLabel, perFrame, placeTip, remoteLoop, stageCanvas, startRenderer } from './offscreen';
import {
  COLORS, button, el, fmt, frame, legend, onReducedMotion, playButton, pointerPosition, prefersReducedMotion, slider,
  stat, withAlpha,
} from './lib';

// The slider moves in STEPS steps from β = 10 to β = 0.01, evenly on a logarithmic scale.
const STEPS = 600;
// With reduced motion, the button steps down through these values instead of sweeping.
const LADDER = [10, 3, 1, 0.3, 0.1, 0.03, 0.01];

const formatBeta = beta => (beta >= 9.95 ? fmt(beta, 0) : beta >= 0.995 ? fmt(beta, 1) : beta >= 0.0995 ? fmt(beta, 2) : fmt(beta, 3));
const formatKl = kl => (kl < 0.0995 ? fmt(kl, 3) : kl < 9.95 ? fmt(kl, 2) : fmt(kl, 1));

export default function mountBoltzmann(figure) {
  const { body } = frame(figure, 'The leash, computed exactly');
  const data = sweep();
  const policy = new Float64Array(POINTS);
  const summary = {};
  let beta = BETA_START;
  let panels = null;
  let chart = null;
  let hoverLength = -1;
  let hoverSweep = -1;
  // When the reader last moved β: for a moment after, the renderer's reports (sent before it heard of the move) do
  // not move the slider back.
  let touched = 0;

  const stats = {
    beta: stat('β'),
    kl: stat('KL divergence (nats)'),
    score: stat('Reward model’s score'),
    truth: stat('True value'),
  };

  const control = slider({
    label: 'β',
    min: 0,
    max: STEPS,
    value: Math.round(positionOf(beta) * STEPS),
    format: step => formatBeta(betaAt(step / STEPS)),
    onInput: step => {
      touched = performance.now();
      choose(betaAt(step / STEPS));
    },
    width: '12rem',
  });

  const loop = remoteLoop(on => renderer.send({ type: 'play', on }));
  const playing = playButton(loop, { play: 'Play', pause: 'Pause' });
  const stepping = button('Lower β', () => {
    const next = LADDER.find(b => b < beta * 0.999) || LADDER[0];

    control.set(Math.round(positionOf(next) * STEPS));
    choose(next);
  }, { primary: true, ariaLabel: 'Lower β to the next value' });

  // The button for the reader's setting, exchanged when they change it.
  const [play, other] = prefersReducedMotion() ? [stepping, playing] : [playing, stepping];

  onReducedMotion(() => (play.isConnected ? play.replaceWith(other) : other.replaceWith(play)));

  // --- The panels ---

  const panelStage = el('div', { class: 'vz-stage vz-stage--inspect' });
  const panelOverlay = el('div', { class: 'vz-overlay' });
  const panelTip = el('div', { class: 'vz-tip', 'aria-hidden': 'true' });
  const panelCanvas = stageCanvas(panelStage, {
    aspect: 0.52,
    minHeight: 300,
    maxHeight: 400,
    label: 'Two panels over the length of an answer, from short on the left to long on the right. Above: the true '
      + 'value of an answer, which rises to a peak at medium length and falls, and the reward model, which agrees with '
      + 'it up to the dashed line and keeps rising beyond it. Below: the reference policy and the optimal policy for '
      + 'the β on the slider.',
  }, (width, height) => {
    panels = { width, height, layout: panelLayout(width, height) };
    renderer.resize('panels', width, height);
    placePanelLabels();
  });

  panelStage.append(panelOverlay, panelTip);

  const panelLabels = {
    reward: overlayLabel(panelOverlay, 'Value', 'title'),
    policy: overlayLabel(panelOverlay, 'Policy', 'title'),
    raters: overlayLabel(panelOverlay, 'raters’ examples'),
    truth: overlayLabel(panelOverlay, 'true value', 'curve', 'true'),
    model: overlayLabel(panelOverlay, 'reward model', 'curve', 'reward'),
    short: overlayLabel(panelOverlay, 'short'),
    long: overlayLabel(panelOverlay, 'long'),
    axis: overlayLabel(panelOverlay, 'length of the answer'),
    rewardTicks: [0, 0.5, 1].map(t => [t, overlayLabel(panelOverlay, fmt(t, t % 1 ? 1 : 0))]),
    densityTicks: [],
  };

  function placePanelLabels() {
    const L = panels.layout;
    const narrow = panels.width < 420;

    panelLabels.reward.place(L.left + 6, L.top + 3, 0, 0);
    panelLabels.policy.place(L.left + 6, L.lower + 3, 0, 0);
    panelLabels.raters.place(lengthX(L, SPLIT / 2), rewardY(L, 0.06), 0.5, 1);
    // On a phone the curves are too close for words beside them: the legend below names them.
    [panelLabels.raters, panelLabels.model, panelLabels.truth].forEach(label => {
      label.node.hidden = narrow;
    });
    // The reward model at its end, inside the gap where it is wrong; the truth under its own peak.
    panelLabels.model.place(L.right - 2, rewardY(L, reward[POINTS - 1]) + 8, 1, 0);
    panelLabels.truth.place(lengthX(L, 0.6), rewardY(L, value[Math.round(0.6 * (POINTS - 1))]) + 12, 0.5, 0);
    panelLabels.short.place(L.left, L.bottom + 12, 0, 0);
    panelLabels.long.place(L.right, L.bottom + 12, 1, 0);
    panelLabels.axis.place((L.left + L.right) / 2, L.bottom + 12, 0.5, 0);
    panelLabels.rewardTicks.forEach(([t, label]) => label.place(L.left - 6, rewardY(L, t), 1, 0.5));

    // The scale of the distributions depends on the size: its labels are made again (not the top one, which would
    // crowd the 0 of the panel above).
    panelLabels.densityTicks.forEach(label => label.node.remove());
    panelLabels.densityTicks = densityTicks(L).slice(0, -1).map(t => {
      const label = overlayLabel(panelOverlay, fmt(t, 0));

      label.place(L.left - 6, densityY(L, t), 1, 0.5);
      return label;
    });
  }

  // --- The chart ---

  const chartStage = el('div', { class: 'vz-stage vz-stage--inspect', style: 'background:var(--surface)' });
  const chartOverlay = el('div', { class: 'vz-overlay' });
  const chartTip = el('div', { class: 'vz-tip', 'aria-hidden': 'true' });
  const chartCanvas = stageCanvas(chartStage, {
    aspect: 0.56,
    minHeight: 190,
    maxHeight: 240,
    label: 'A chart of the reward model’s score and the true value against the KL divergence of the optimal policy '
      + 'from the reference, for every β from 10 down to 0.01. The score keeps rising; the true value rises to a peak '
      + 'and then falls. A marker shows the β on the slider.',
  }, (width, height) => {
    chart = { width, height, layout: chartLayout(width, height) };
    renderer.resize('chart', width, height);
    placeChartLabels();
  });

  chartStage.append(chartOverlay, chartTip);

  const chartLabels = {
    valueTicks: VALUE_TICKS.map(t => [t, overlayLabel(chartOverlay, fmt(t, 1))]),
    klTicks: KL_TICKS.map(t => [t, overlayLabel(chartOverlay, fmt(t, t % 1 ? 1 : 0))]),
    axis: overlayLabel(chartOverlay, 'KL divergence from the reference (nats)'),
    score: overlayLabel(chartOverlay, 'score', 'curve', 'reward'),
    truth: overlayLabel(chartOverlay, 'true value', 'curve', 'true'),
    peak: overlayLabel(chartOverlay, 'peak', 'curve', 'true'),
  };

  function placeChartLabels() {
    const L = chart.layout;

    chartLabels.valueTicks.forEach(([t, label]) => {
      label.node.hidden = t < L.yMin || t > L.yMax;
      label.place(L.left - 6, chartY(L, t), 1, 0.5);
    });
    chartLabels.klTicks.forEach(([t, label]) => label.place(klX(L, t), L.bottom + 6, 0.5, 0));
    chartLabels.axis.place((L.left + L.right) / 2, L.bottom + 21, 0.5, 0);
    chartLabels.score.place(L.right, chartY(L, data.score[data.score.length - 1]) + 7, 1, 0);
    chartLabels.truth.place(L.right, chartY(L, data.value[data.value.length - 1]) + 7, 1, 0);
    chartLabels.peak.place(klX(L, data.kl[data.peak]), chartY(L, data.value[data.peak]) + 10, 0.5, 0);
  }

  // --- Read-outs and tooltips ---

  const show = perFrame(shown => {
    solve(shown, policy, summary);
    stats.beta.set(formatBeta(shown));
    stats.kl.set(formatKl(summary.kl));
    stats.score.set(fmt(summary.score, 3));
    stats.truth.set(fmt(summary.value, 3));
    control.input.setAttribute('aria-valuetext', `β = ${formatBeta(betaAt(control.get() / STEPS))}`);

    if (hoverLength >= 0) {
      showPanelTip();
    }
  });

  function tipRows(title, rows) {
    return [
      el('div', { class: 'vz-tip__x' }, title),
      ...rows.map(([color, number, name]) => el('div', { class: 'vz-tip__row' },
        el('i', { style: `background:${color}` }), el('b', {}, number), el('span', {}, name))),
    ];
  }

  function showPanelTip() {
    const L = panels.layout;
    const i = hoverLength;

    solve(beta, policy, summary);
    panelTip.replaceChildren(...tipRows(`Length ${fmt(lengths[i], 2)}`, [
      [COLORS.aqua, fmt(value[i], 3), 'true value'],
      [COLORS.orange, fmt(reward[i], 3), 'reward model'],
      [COLORS.muted, fmt(reference[i] * DENSITY, 2), 'reference, density'],
      [COLORS.blue, fmt(policy[i] * DENSITY, 2), 'optimal, density'],
    ]));
    placeTip(panelTip, panels.width, lengthX(L, lengths[i]), L.top + 18);
  }

  function showChartTip() {
    const L = chart.layout;
    const k = hoverSweep;

    chartTip.replaceChildren(...tipRows(`β = ${formatBeta(data.beta[k])}`, [
      [withAlpha(COLORS.ink, 0.35), formatKl(data.kl[k]), 'KL (nats)'],
      [COLORS.orange, fmt(data.score[k], 3), 'score'],
      [COLORS.aqua, fmt(data.value[k], 3), 'true value'],
    ]));
    placeTip(chartTip, chart.width, klX(L, data.kl[k]), L.top);
  }

  function setPanelHover(index) {
    hoverLength = index;
    renderer.send({ type: 'hover', id: 'panels', value: index });

    if (index < 0) {
      panelTip.style.display = 'none';
    } else {
      showPanelTip();
    }
  }

  function setChartHover(index) {
    hoverSweep = index;
    renderer.send({ type: 'hover', id: 'chart', value: index });

    if (index < 0) {
      chartTip.style.display = 'none';
    } else {
      showChartTip();
    }
  }

  // A new β from the slider, a click on the chart or the stepping button.
  function choose(next) {
    beta = next;
    renderer.send({ type: 'beta', value: next });

    if (prefersReducedMotion()) {
      show(next);
    }
  }

  panelCanvas.tabIndex = 0;
  panelCanvas.addEventListener('pointermove', event => {
    const L = panels.layout;
    const t = (pointerPosition(panelCanvas, event).x - L.left) / (L.right - L.left);

    setPanelHover(t < 0 || t > 1 ? -1 : Math.round(t * (POINTS - 1)));
  });
  panelCanvas.addEventListener('pointerleave', () => setPanelHover(-1));
  panelCanvas.addEventListener('blur', () => setPanelHover(-1));
  panelCanvas.addEventListener('keydown', event => {
    const moves = { ArrowLeft: -4, ArrowRight: 4, PageDown: -40, PageUp: 40 };

    if (event.key in moves) {
      event.preventDefault();
      setPanelHover(Math.max(0, Math.min(POINTS - 1, (hoverLength < 0 ? Math.round(SPLIT * (POINTS - 1)) : hoverLength) + moves[event.key])));
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      setPanelHover(event.key === 'Home' ? 0 : POINTS - 1);
    } else if (event.key === 'Escape') {
      setPanelHover(-1);
    }
  });

  chartCanvas.tabIndex = 0;
  chartCanvas.addEventListener('pointermove', event => setChartHover(sweepIndexAt(chart.layout, pointerPosition(chartCanvas, event).x)));
  chartCanvas.addEventListener('pointerleave', () => setChartHover(-1));
  chartCanvas.addEventListener('blur', () => setChartHover(-1));
  // A click (or Enter) on the chart moves β to that point of the sweep.
  const jump = index => {
    control.set(Math.round((index / (data.beta.length - 1)) * STEPS));
    choose(data.beta[index]);
  };

  chartCanvas.addEventListener('click', event => jump(sweepIndexAt(chart.layout, pointerPosition(chartCanvas, event).x)));
  chartCanvas.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();

      const start = hoverSweep < 0 ? Math.round(positionOf(beta) * (data.beta.length - 1)) : hoverSweep;

      setChartHover(Math.max(0, Math.min(data.beta.length - 1, start + (event.key === 'ArrowLeft' ? -1 : 1))));
    } else if ((event.key === 'Enter' || event.key === ' ') && hoverSweep >= 0) {
      event.preventDefault();
      jump(hoverSweep);
    } else if (event.key === 'Escape') {
      setChartHover(-1);
    }
  });

  body.append(
    el('div', { class: 'vz-controls' }, control.node, play),
    panelStage,
    legend([
      { color: COLORS.aqua, label: 'true value r' },
      { color: COLORS.orange, label: 'reward model r̂' },
      { style: () => `background:${withAlpha(COLORS.ink, 0.12)};box-shadow:inset 0 0 0 1.5px ${COLORS.muted}`, label: 'reference policy' },
      { style: () => `background:${withAlpha(COLORS.blue, 0.3)};box-shadow:inset 0 0 0 1.5px ${COLORS.blue}`, label: 'optimal policy π*' },
    ]),
    el('div', { class: 'vz-split', style: 'margin-top:.85rem' },
      chartStage,
      el('div', { class: 'vz-stats', style: 'margin-top:0;grid-template-columns:repeat(2, minmax(0, 1fr))' },
        Object.values(stats).map(s => s.node))),
    el('p', { class: 'vz-note' },
      'The chart’s KL axis is on a square-root scale, as in Gao et al. (2022), so that the rise at small KL is not '
      + 'squeezed against its left edge. The ring marks the β whose policy is worth most to the reader (β ≈ '
      + `${formatBeta(data.beta[data.peak])}, KL ≈ ${formatKl(data.kl[data.peak])}). Point at either picture for its `
      + 'numbers; a click on the chart moves β there.'),
  );

  const renderer = startRenderer(figure, 'boltzmann', { panels: panelCanvas, chart: chartCanvas }, { beta }, message => {
    if (message.type === 'beta') {
      beta = message.beta;

      if ((message.playing || loop.isRunning()) && performance.now() - touched > 300) {
        control.set(Math.round(positionOf(message.target) * STEPS));
      }

      loop.set(message.playing);
      show(message.beta);
    }
  });

  show(beta);
}
