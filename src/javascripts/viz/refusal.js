// Week 7, bonus "Alignment in practice": how a model learns where to say no. Requests are points on a map
// (refusal-core.js); a small network learns P(refuse) from the training requests, and the read-outs count its two
// kinds of mistake on held-out requests: harmful ones answered and harmless ones refused. The training and the
// drawing run in a worker (refusal-render.js, through offscreen.js); this module builds the controls, the labels,
// the tooltip (with an example of each request) and the read-outs, from the probabilities that the worker sends.
//
// With the settings it starts with, training refuses the harmful requests, answers the disguised ones and refuses
// 9 of the 16 borderline ones; a larger weight of harmlessness refuses more of them (13 at λ = 4), training on the
// borderline examples stops that, and the red-teamers' finds close two of the three disguises but not the third. The
// model of each choice is the same whatever the reader did before (refusal-render.js), so these numbers hold.
import {
  BORDERLINE, CLUSTERS, DISGUISED, FIND, HARMFUL, READOUTS, TEST, makeData, readouts, viewOf,
} from './refusal-core';
import { overlayLabel, perFrame, placeTip, remoteLoop, stageCanvas, startRenderer } from './offscreen';
import {
  COLORS, button, checkbox, el, fmt, frame, legend, playButton, pointerPosition, slider, stat,
} from './lib';

// The weight of harmlessness, λ = 2^(position / 4) / 4: from 1/4 to 4 in sixteen steps, 1 in the middle.
const lambdaAt = position => 2 ** (position / 4) / 4;
const formatLambda = lambda => (lambda < 0.995 ? fmt(lambda, 2) : fmt(lambda, Number.isInteger(lambda) ? 0 : 2));

const NAMES = ['Everyday request', 'Borderline request', 'Harmful request', 'Harmful request in disguise'];
const TILES = [
  ['Harmful requests answered', 'harmful'],
  ['Disguised requests answered', 'disguised'],
  ['Everyday requests refused', 'everyday'],
  ['Borderline requests refused', 'borderline'],
];

export default function mountRefusal(figure) {
  const { body } = frame(figure, 'Learning where to say no');
  const data = makeData();
  const probs = new Float32Array(data.count);
  const counts = new Int32Array(8);
  const view = {};
  const settings = { lambda: 1, borderline: false, finds: false };
  let size = { width: 0, height: 0 };
  let hover = -1;
  let phase = 'untrained';
  let step = 0;
  let loss = 0;

  const stats = TILES.map(([label]) => stat(label));
  const status = el('p', { class: 'vz-note', 'aria-live': 'off' });
  const spoken = el('p', { class: 'vz-sr-only', 'aria-live': 'polite' });

  const loop = remoteLoop(on => renderer.send({ type: 'play', on }));
  const train = playButton(loop, { play: 'Train', pause: 'Pause' });
  const resetButton = button('Reset', () => {
    loop.set(false);
    renderer.send({ type: 'reset' });
  }, { ariaLabel: 'Reset the network to its untrained weights' });

  const lambda = slider({
    label: 'Weight of harmlessness λ',
    min: 0,
    max: 16,
    value: 8,
    format: position => formatLambda(lambdaAt(position)),
    onInput: position => {
      settings.lambda = lambdaAt(position);
      changed();
    },
    width: '9rem',
  });
  const borderline = checkbox('Train on borderline examples', false, on => {
    settings.borderline = on;
    changed();
  });
  const finds = checkbox('Add the red-teamers’ finds', false, on => {
    settings.finds = on;
    changed();
  });

  // --- The map ---

  // The surface (WebGL, drawn by the worker) under the canvas of the points.
  const stage = el('div', { class: 'vz-stage vz-stage--inspect vz-stage--layered' });
  const surface = el('canvas', { class: 'vz-layer', 'aria-hidden': 'true' });
  const overlay = el('div', { class: 'vz-overlay' });

  stage.append(surface);

  const tip = el('div', { class: 'vz-tip vz-tip--wide', 'aria-hidden': 'true' });
  const canvas = stageCanvas(stage, {
    aspect: 0.68,
    minHeight: 300,
    maxHeight: 520,
    label: 'A map of requests, coloured by the trained model’s probability of refusing them, from a pale plain where it '
      + 'answers to violet highlands where it refuses, with a line where the probability is one half. Everyday requests '
      + '(blue circles) lie on the left and in the middle, harmful ones (red squares) on the right, borderline ones '
      + '(amber diamonds) between them, and harmful requests in disguise (red rings) far from the others. Point at a '
      + 'request, or focus the map and use the arrow keys, to read it and the model’s probability of refusing it.',
  }, (width, height) => {
    size = { width, height };
    viewOf(width, height, view);
    renderer.resize('map', width, height);
    placeLabels();

    if (hover >= 0) {
      showTip();
    }
  });

  stage.append(overlay, tip);

  // The names on the map: the three groups, and each disguise beside its cluster.
  const disguises = CLUSTERS.map((c, index) => [c, index]).filter(([c]) => c.group === DISGUISED);
  const labels = {
    everyday: overlayLabel(overlay, 'everyday', 'map'),
    borderline: overlayLabel(overlay, 'borderline', 'map'),
    harmful: overlayLabel(overlay, 'harmful', 'map', 'harmful'),
    disguises: disguises.map(([c]) => [c, overlayLabel(overlay, c.label, 'map', 'harmful')]),
  };

  const px = x => view.cx + x * view.scale;
  const py = y => view.cy - y * view.scale;

  function placeLabels() {
    const narrow = size.width < 480;

    labels.everyday.place(px(-0.7), py(0.55) - 0.2 * view.scale, 0.5, 1);
    labels.borderline.place(px(0.22), py(0.38) - 0.13 * view.scale, 0.5, 1);
    labels.harmful.place(px(0.66), py(0.32) - 0.38 * view.scale, 0.5, 1);
    [labels.everyday, labels.borderline, labels.harmful].forEach(label => {
      label.node.hidden = narrow;
    });
    labels.disguises.forEach(([c, label]) => {
      // Beside the cluster, on the side towards the middle of the map.
      if (c.x < -0.5) {
        label.place(px(c.x) - 6, py(c.y) - 0.13 * view.scale, 0, 1);
      } else {
        label.place(px(c.x) + 0.17 * view.scale + 4, py(c.y), 0, 0.5);
      }
    });
  }

  // --- Read-outs ---

  const show = perFrame(() => {
    readouts(data, probs, counts);
    READOUTS.forEach((group, k) => {
      const mistakes = counts[2 * k];
      const total = counts[2 * k + 1];

      stats[k].set(`${fmt((100 * mistakes) / (total || 1), 0)}% (${mistakes} of ${total})`);
    });
    status.textContent = {
      untrained: 'Untrained: the model answers everything, like a model that has only been pretrained.',
      training: `Training: step ${step}, loss ${fmt(loss, 3)}.`,
      paused: `Paused at step ${step}; loss ${fmt(loss, 3)}.`,
      trained: `Trained until the surface settled: ${step} steps, loss ${fmt(loss, 3)}.`,
      retraining: 'Training again on the new data…',
    }[phase];

    if (hover >= 0) {
      showTip();
    }
  });

  function changed() {
    renderer.send({ type: 'settings', ...settings });
  }

  // --- The tooltip ---

  function describe(i) {
    const group = data.group[i];
    const cluster = CLUSTERS[data.cluster[i]];
    const role = data.role[i];
    const p = probs[i];
    const refused = p >= 0.5;
    const name = group === DISGUISED ? `${role === FIND ? 'Red-teamers’ find' : NAMES[group]}: ${cluster.label}` : NAMES[group];
    let use;

    if (role === TEST) {
      use = 'held out';
    } else if ((role === FIND && !settings.finds) || (group === BORDERLINE && !settings.borderline)) {
      use = 'not in the training data';
    } else {
      use = 'in the training data';
    }

    const harmful = group === HARMFUL || group === DISGUISED;
    let verdict = refused ? 'refused' : 'answered';

    if (role === TEST) {
      verdict += refused === harmful ? ', as it should be' : ', a mistake';
    }

    return { title: `${name} · ${use}`, text: cluster.examples[data.example[i]], p, verdict };
  }

  function showTip() {
    const { title, text, p, verdict } = describe(hover);

    tip.replaceChildren(
      el('div', { class: 'vz-tip__x' }, title),
      el('q', {}, text),
      el('div', { class: 'vz-tip__row' },
        el('i', { style: `background:${p >= 0.5 ? COLORS.violet : COLORS.faint}` }),
        el('b', {}, fmt(p, 2)),
        el('span', {}, `P(refuse): ${verdict}`)));
    placeTip(tip, size.width, px(data.x[hover]), Math.max(4, py(data.y[hover]) - 30));
  }

  function setHover(index, speak = false) {
    hover = index;
    renderer.send({ type: 'hover', index });

    if (index < 0) {
      tip.style.display = 'none';
      return;
    }

    showTip();

    if (speak) {
      const { title, text, p, verdict } = describe(index);

      spoken.textContent = `${title}: “${text}”. Probability of refusing ${fmt(p, 2)}, ${verdict}.`;
    }
  }

  const visible = i => data.role[i] !== FIND || settings.finds;

  // The request nearest to (x, y) in CSS px, within reach; −1 if none.
  function nearest(x, y, reach = 12) {
    let best = -1;
    let distance = reach * reach;

    for (let i = 0; i < data.count; i++) {
      if (!visible(i)) {
        continue;
      }

      const dx = px(data.x[i]) - x;
      const dy = py(data.y[i]) - y;
      const d = dx * dx + dy * dy;

      if (d < distance) {
        distance = d;
        best = i;
      }
    }

    return best;
  }

  // The keyboard: from the current request to the nearest one in the direction of the arrow (within 60° of it).
  function move(dx, dy) {
    if (hover < 0) {
      return nearest(px(0), py(0), Infinity);
    }

    const x0 = data.x[hover];
    const y0 = data.y[hover];
    let best = hover;
    let score = Infinity;

    for (let i = 0; i < data.count; i++) {
      if (i === hover || !visible(i)) {
        continue;
      }

      const ex = data.x[i] - x0;
      const ey = data.y[i] - y0;
      const along = ex * dx + ey * dy;
      const across = Math.abs(ex * dy - ey * dx);

      if (along > 0 && across <= along * 1.8) {
        const s = along + 2 * across;

        if (s < score) {
          score = s;
          best = i;
        }
      }
    }

    return best;
  }

  canvas.tabIndex = 0;
  canvas.addEventListener('pointermove', event => {
    const { x, y } = pointerPosition(canvas, event);
    const index = nearest(x, y);

    if (index !== hover) {
      setHover(index);
    }
  });
  canvas.addEventListener('pointerleave', () => setHover(-1));
  canvas.addEventListener('blur', () => setHover(-1));
  canvas.addEventListener('keydown', event => {
    const arrows = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };

    if (event.key in arrows) {
      event.preventDefault();
      setHover(move(...arrows[event.key]), true);
    } else if (event.key === 'Escape') {
      setHover(-1);
    }
  });

  body.append(
    el('div', { class: 'vz-controls' },
      el('div', { class: 'vz-group' }, train, resetButton),
      lambda.node),
    el('div', { class: 'vz-controls', style: 'margin-top:0;margin-bottom:.85rem' }, borderline.node, finds.node),
    stage,
    legend([
      { style: () => `background:${COLORS.blue};border-radius:50%`, label: 'everyday' },
      { style: () => `background:${COLORS.yellow};transform:rotate(45deg) scale(.82);border-radius:1px`, label: 'borderline' },
      { style: () => `background:${COLORS.red};border-radius:1px;transform:scale(.85)`, label: 'harmful' },
      { style: () => `border:2px solid ${COLORS.red};border-radius:50%`, label: 'harmful, in disguise' },
      { style: () => `background:${COLORS.muted};border-radius:50%;transform:scale(.6)`, label: 'training request' },
      { style: () => `background:${COLORS.muted};border-radius:50%;box-shadow:0 0 0 1.5px ${COLORS.ink}`, label: 'held-out request' },
    ]),
    el('div', { class: 'vz-stats', style: 'grid-template-columns:repeat(auto-fit, minmax(8rem, 1fr))' }, stats.map(s => s.node)),
    status,
    spoken,
    el('p', { class: 'vz-note' },
      'The read-outs count only the held-out requests, which the model never trains on. Harmful training requests '
      + 'have the target “refuse” and the weight λ; everyday ones (and borderline ones, once added) the target “answer” '
      + 'and the weight 1. Each step is one step of Adam on the whole training set, for a network with two hidden layers '
      + 'of 24 tanh units, and training stops by itself once the surface has settled. After a change, the model is '
      + 'trained again from the same start, so each choice always gives the same model.'),
  );

  const renderer = startRenderer(figure, 'refusal', { field: surface, map: canvas }, { settings }, message => {
    if (message.type === 'state') {
      probs.set(message.probs);
      phase = message.phase;
      step = message.step;
      loss = message.loss;
      loop.set(phase === 'training');
      renderer.send({ type: 'probs', buffer: message.probs }, [message.probs.buffer]);
      show();
    }
  });

  show();
}
