import { PARENTS, QUERIES, VARIABLES, exactValue, matches, sampleTuple } from './bn-core';
import {
  COLORS, animate, button, createLoop, el, fmt, frame, lineChart, playButton, prefersReducedMotion, select, stat, svg, uid,
} from './lib';

const NAMES = { B: 'Battery', R: 'Radio', I: 'Ignition', G: 'Gas', S: 'Starts', M: 'Moves' };
const POSITION = { B: [130, 64], G: [390, 64], R: [52, 184], I: [236, 184], S: [312, 290], M: [440, 290] };
const R = 30;
// Seconds between two variables of a tuple drawn one variable at a time.
const REVEAL_SECONDS = 0.26;

function edgePath(from, to) {
  const [x1, y1] = POSITION[from];
  const [x2, y2] = POSITION[to];
  const d = Math.hypot(x2 - x1, y2 - y1);
  const ux = (x2 - x1) / d;
  const uy = (y2 - y1) / d;

  return `M${x1 + ux * R},${y1 + uy * R} L${x2 - ux * (R + 6)},${y2 - uy * (R + 6)}`;
}

export default function mountBayesNet(figure) {
  const { body } = frame(figure, 'Monte Carlo estimates from the car network');
  let query = QUERIES[2];
  let exact = exactValue(query);
  let total = 0;
  let evidenceCount = 0;
  let hitCount = 0;
  let history = { xs: [], ys: [] };
  let last = null;
  let reveal = VARIABLES.length;
  let draws = [];
  const arrow = uid('vz-bn-arrow');
  // The variables of one tuple appear one after another, in the figure's motion loop (so they wait while the
  // figure is off screen, and stop with the page).
  const revealing = {
    queued: false,
    elapsed: 0,
    step(seconds) {
      revealing.elapsed += seconds;

      while (revealing.elapsed >= REVEAL_SECONDS && reveal < VARIABLES.length) {
        revealing.elapsed -= REVEAL_SECONDS;
        reveal += 1;
        render();
      }

      return reveal < VARIABLES.length;
    },
  };

  const graph = svg('svg', {
    viewBox: '0 0 480 350',
    class: 'vz-bn',
    role: 'img',
    'aria-label': 'The car network: Battery to Radio and Ignition, Ignition and Gas to Starts, Starts to Moves. Each node shows the value in the latest tuple.',
  });
  const drawing = el('p', { class: 'vz-math vz-bn__drawing', 'aria-live': 'off' });
  const tuple = el('p', { class: 'vz-bn__tuple' });

  const stats = {
    tuples: stat('Tuples n'),
    evidence: stat('Tuples matching the evidence'),
    hits: stat('… also matching the query'),
    estimate: stat('Estimate'),
    exact: stat('Exact (all 64 events)'),
    error: stat('Error'),
  };

  const chartYs = [history.ys];
  const chart = lineChart(null, {
    series: [{ name: 'estimate', color: COLORS.blue }],
    height: 180,
    xLabel: 'tuples',
    yMin: 0,
    yMax: 1,
    xFormat: v => Math.round(10 ** v).toLocaleString('en-US'),
    reference: { value: exact, label: `exact ${fmt(exact, 3)}` },
    label: 'Line chart of the running estimate against the number of tuples on a logarithmic axis, with the exact value as a horizontal line.',
  });

  // Continuous sampling: the number of tuples per frame grows with n, so the run covers several
  // orders of magnitude in a few seconds.
  const loop = createLoop(figure, () => {
    draw(Math.max(1, Math.round(total / 40)));
    return total < 1_000_000;
  });

  const querySelect = select(QUERIES.map(q => ({ value: q.id, label: q.label })), query.id, id => {
    query = QUERIES.find(q => q.id === id);
    exact = exactValue(query);
    reset();
  }, 'Probability to estimate');

  body.append(
    el('div', { class: 'vz-controls' }, el('span', { class: 'vz-label' }, 'Estimate'), querySelect),
    el('div', { class: 'vz-split' },
      el('div', {},
        el('div', { class: 'vz-stage', style: 'padding:.25rem' }, graph),
        tuple,
        drawing),
      el('div', {},
        el('div', { class: 'vz-stats', style: 'margin-top:0' }, Object.values(stats).map(s => s.node)))),
    el('div', { class: 'vz-controls' },
      el('div', { class: 'vz-group' },
        button('Draw 1 tuple', () => { loop.stop(); drawOne(); }),
        button('+100', () => { loop.stop(); draw(100); }, { ariaLabel: 'Draw 100 tuples' }),
        button('+10 000', () => { loop.stop(); draw(10000); }, { ariaLabel: 'Draw 10 000 tuples' }),
        playButton(loop, { play: 'Keep drawing', pause: 'Pause' }),
        button('Reset', () => { loop.stop(); reset(); })))
  );
  body.append(chart.node);

  function count(v) {
    total += 1;

    if (matches(v, query.evidence)) {
      evidenceCount += 1;

      if (matches(v, query.query)) {
        hitCount += 1;
      }
    }
  }

  function record() {
    if (evidenceCount > 0) {
      history.xs.push(Math.log10(total));
      history.ys.push(hitCount / evidenceCount);
    }
  }

  function draw(n) {
    for (let i = 0; i < n; i++) {
      last = sampleTuple();
      count(last);

      // Record at most ~300 points, spread evenly on the logarithmic axis.
      if (i === n - 1 || total < 50 || total % Math.ceil(total / 60) === 0) {
        record();
      }
    }

    reveal = VARIABLES.length;
    draws = [];
    render();
  }

  // One tuple, drawn variable by variable (instantly when reduced motion is preferred).
  function drawOne() {
    const choices = [];
    const v = sampleTuple(Math.random, choice => choices.push(choice));

    count(v);
    record();
    last = v;
    draws = choices;

    if (prefersReducedMotion()) {
      reveal = VARIABLES.length;
      render();
      return;
    }

    reveal = 0;
    revealing.elapsed = REVEAL_SECONDS;
    render();
    animate(figure, revealing);
  }

  function reset() {
    reveal = VARIABLES.length;
    total = 0;
    evidenceCount = 0;
    hitCount = 0;
    history = { xs: [], ys: [] };
    chartYs[0] = history.ys;
    last = null;
    draws = [];
    reveal = VARIABLES.length;
    chart.setReference({ value: exact, label: `exact ${fmt(exact, 3)}` });
    build();
    render();
  }

  // The elements of the network, made again only when the probability to estimate changes (its tags differ).
  let parts = null;

  function build() {
    const edges = [];
    const nodes = {};
    const inQuery = { ...query.evidence, ...query.query };

    VARIABLES.forEach(name => PARENTS[name].forEach(parent => {
      const d = edgePath(parent, name);

      edges.push({
        parent,
        child: name,
        path: svg('path', { class: 'vz-bn__edge', d, 'marker-end': `url(#${arrow})` }),
        pulse: svg('path', { class: 'vz-bn__pulse', d, pathLength: 1 }),
      });
    }));

    VARIABLES.forEach(name => {
      const [x, y] = POSITION[name];
      const tag = name in inQuery
        ? (name in query.evidence ? `evidence ${query.evidence[name] ? name : `¬${name}`}` : `query ${query.query[name] ? name : `¬${name}`}`)
        : null;
      const width = tag ? 12 + tag.length * 6.4 : 0;

      nodes[name] = {
        glow: svg('circle', { class: 'vz-bn__glow', cx: x, cy: y, r: R + 9 }),
        circle: svg('circle', { class: 'vz-bn__node', cx: x, cy: y, r: R }),
        letter: svg('text', { x, y: y + 1, class: 'vz-bn__letter is-unknown' }, name),
        name: svg('text', { x, y: y + R + 14, class: 'vz-bn__name' }, NAMES[name]),
        tag: tag && [
          svg('rect', { class: 'vz-bn__tag-box', x: x - width / 2, y: y - R - 19, width, height: 17, rx: 8.5 }),
          svg('text', { x, y: y - R - 10, class: 'vz-bn__tag' }, tag),
        ],
        state: '',
        text: '',
      };
    });

    graph.replaceChildren(
      svg('defs', {},
        svg('marker', { id: arrow, viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' },
          svg('path', { d: 'M0,0 L10,5 L0,10 z', fill: COLORS.muted }))),
      ...edges.map(edge => edge.path),
      ...edges.map(edge => edge.pulse),
      ...VARIABLES.flatMap(name => [nodes[name].glow, nodes[name].circle, nodes[name].letter, nodes[name].name, ...(nodes[name].tag || [])]));

    parts = { edges, nodes };
  }

  // A signal runs along the edges from the parents of a variable that has just been drawn.
  function signal(name) {
    if (prefersReducedMotion()) {
      return;
    }

    parts.edges.filter(edge => edge.child === name).forEach(edge => {
      if (edge.pulse.animate) {
        edge.pulse.animate([
          { strokeDasharray: '0.25 1', strokeDashoffset: 0.25, opacity: 0.9 },
          { strokeDasharray: '0.25 1', strokeDashoffset: -0.9, opacity: 0.9 },
        ], { duration: REVEAL_SECONDS * 1000, easing: 'cubic-bezier(.4, 0, .2, 1)' });
      }
    });
  }

  function render() {
    VARIABLES.forEach((name, i) => {
      const node = parts.nodes[name];
      const shown = last && i < reveal;
      const value = shown ? last[name] : null;
      const active = draws.length && i === reveal - 1;
      const state = `${value === 1 ? ' is-on' : ''}${value !== null ? ' is-known' : ''}${active ? ' is-drawing' : ''}`;
      const text = value === 0 ? `¬${name}` : name;

      if (state !== node.state) {
        node.circle.setAttribute('class', `vz-bn__node${state}`);
        node.glow.setAttribute('class', `vz-bn__glow${value === 1 ? ' is-on' : ''}`);
        node.letter.setAttribute('class', `vz-bn__letter${value === 1 ? ' is-on' : value === null ? ' is-unknown' : ''}`);

        if (active && node.state.indexOf('is-drawing') < 0) {
          signal(name);
        }

        node.state = state;
      }

      if (text !== node.text) {
        node.letter.textContent = text;
        node.text = text;
      }
    });

    if (last) {
      const assigned = VARIABLES.map((name, i) => (i < reveal ? `${name}=${last[name]}` : `${name}=?`));
      const done = reveal >= VARIABLES.length;
      const fitsEvidence = matches(last, query.evidence);
      const fitsBoth = fitsEvidence && matches(last, query.query);
      const evidenceText = Object.keys(query.evidence).length
        ? (fitsEvidence ? 'matches the evidence' : 'does not match the evidence, so it is not counted')
        : '';
      const verdict = done
        ? ` It ${[evidenceText, fitsEvidence ? (fitsBoth ? 'matches the query' : 'does not match the query') : ''].filter(Boolean).join(' and ')}.`
        : '';

      tuple.textContent = `Latest tuple: ${assigned.join(' ')}.${verdict}`;
    } else {
      tuple.textContent = 'No tuples yet.';
    }

    const choice = draws[reveal - 1];

    if (choice && reveal <= VARIABLES.length && draws.length) {
      const given = choice.parents.length
        ? ` given ${choice.parents.map(([p, value]) => `${p}=${value}`).join(', ')}`
        : '';

      drawing.textContent = `${choice.name}${given}: P(${choice.name}=0) = ${fmt(choice.p0, 2)}, r = ${fmt(choice.r, 3)} `
        + `${choice.r < choice.p0 ? '<' : '≥'} ${fmt(choice.p0, 2)}, so ${choice.name} = ${choice.value}.`;
    } else {
      drawing.textContent = '';
    }

    const estimate = evidenceCount ? hitCount / evidenceCount : NaN;

    stats.tuples.set(total.toLocaleString('en-US'));
    stats.evidence.set(Object.keys(query.evidence).length ? evidenceCount.toLocaleString('en-US') : 'all');
    stats.hits.set(hitCount.toLocaleString('en-US'));
    stats.estimate.set(Number.isFinite(estimate) ? fmt(estimate, 4) : '–');
    stats.exact.set(fmt(exact, 4));
    stats.error.set(Number.isFinite(estimate) ? fmt(Math.abs(estimate - exact), 4) : '–');
    chart.setData(history.xs, chartYs);
  }

  reset();
}
