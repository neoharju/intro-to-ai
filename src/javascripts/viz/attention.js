import { D_K, SENTENCES, WORDS, attention } from './attention-core';
import { COLORS, el, fmt, frame, onThemeChange, segmented, sequential, svg, textOn } from './lib';

const ARC_W = 640;
const ARC_H = 172;
// Baseline of the words; each word's weight is written below it.
const BASE_Y = 128;

// Whether paths can morph: the CSS property d (Chrome, Firefox) can be transitioned, the attribute cannot.
const MORPH = typeof CSS !== 'undefined' && CSS.supports && CSS.supports('d', 'path("M0 0")');

// Sets a path's shape, by the CSS property where it morphs, and by the attribute everywhere.
function shape(path, d) {
  path.setAttribute('d', d);

  if (MORPH) {
    path.style.d = `path("${d}")`;
  }
}

export default function mountAttention(figure) {
  const { body } = frame(figure, 'Self-attention weights, step by step');
  let sentence = 0;
  let causal = false;
  let selected = 1;
  // The elements of the current sentence (made again only when the sentence changes): the token buttons,
  // the arcs and words, the cells of the heat map and the circles of the plane.
  let built = -1;
  let parts = null;

  const arcs = svg('svg', {
    viewBox: `0 0 ${ARC_W} ${ARC_H}`,
    class: 'vz-arcs',
    role: 'img',
    'aria-label': 'The tokens of the sentence with arcs from the selected token to the tokens it attends to; thicker arcs mean larger weights.',
  });
  const tokens = el('div', { class: 'vz-tokens', role: 'group', 'aria-label': 'Query token' });
  const heat = svg('svg', { class: 'vz-heat', role: 'img', 'aria-label': 'Attention weight matrix: rows are queries, columns are keys.' });
  const steps = el('div', { class: 'vz-table-wrap' });
  const plane = svg('svg', { viewBox: '0 0 220 212', class: 'vz-plane', role: 'img', 'aria-label': 'The value vectors and the output vector of the selected token in the (finance, nature) plane.' });
  const summary = el('p', { class: 'vz-narration', 'aria-live': 'polite', style: 'margin:.6rem 0 0' });

  body.append(
    el('div', { class: 'vz-controls' },
      segmented(SENTENCES.map((words, i) => ({ value: i, label: words.join(' ') })), sentence, value => {
        sentence = value;
        selected = SENTENCES[sentence].indexOf('bank');
        render();
      }, 'Sentence').node,
      segmented([
        { value: false, label: 'Bidirectional (encoder, BERT)' },
        { value: true, label: 'Causal mask (decoder, GPT)' },
      ], causal, value => { causal = value; render(); }, 'Attention mask').node),
    el('p', { class: 'vz-label', style: 'margin:.2rem 0 .35rem' }, 'Query token (select one)'),
    tokens,
    el('div', { class: 'vz-stage vz-stage--plain vz-scroll', style: 'margin-top:.5rem' }, arcs),
    summary,
    el('div', { class: 'vz-split', style: 'margin-top:.85rem' },
      el('div', {},
        el('p', { class: 'vz-multiples__title' }, 'softmax(QKᵀ / √dₖ): one row per query'),
        el('div', { class: 'vz-stage vz-stage--plain' }, heat)),
      el('div', {},
        el('p', { class: 'vz-multiples__title' }, 'Output = weighted sum of the values'),
        el('div', { class: 'vz-stage', style: 'background:var(--surface)' }, plane),
        el('ul', { class: 'vz-legend' },
          el('li', {}, el('i', { style: `background:${COLORS.blue};border-radius:50%;opacity:.6` }), 'value vectors (larger = more weight)'),
          el('li', {}, el('i', { style: `background:var(--surface);border-radius:50%;box-shadow:inset 0 0 0 2px ${COLORS.ink}` }), 'output of the selected token')))),
    steps
  );

  function build(words) {
    const buttons = words.map((word, i) => el('button', {
      type: 'button',
      class: 'vz-token',
      onClick: () => { selected = i; render(); },
    }, word));
    const arcPaths = words.map(() => svg('path', { class: 'vz-arcs__arc' }));
    const wordTexts = words.map(word => svg('text', { class: 'vz-arcs__word' }, word));
    const weightTexts = words.map(() => svg('text', { class: 'vz-arcs__weight' }));

    tokens.replaceChildren(...buttons);
    arcs.replaceChildren(...arcPaths, ...wordTexts, ...weightTexts);
    parts = { buttons, arcPaths, wordTexts, weightTexts, heat: null, plane: null };
    built = sentence;
  }

  function render() {
    const words = SENTENCES[sentence];
    const rows = attention(words, causal);
    const row = rows[selected];

    if (built !== sentence) {
      build(words);
    }

    parts.buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === selected)));

    renderArcs(words, row);
    renderHeat(words, rows);
    renderPlane(words, row);
    renderSteps(words, row);

    const [finance, nature] = row.output;
    const leaning = Math.abs(finance - nature) < 0.1 ? 'is still ambiguous' : finance > nature ? 'leans towards finance' : 'leans towards nature';

    summary.textContent = `The new representation of “${words[selected]}” is (${fmt(finance, 2)}, ${fmt(nature, 2)}): it ${leaning}.`
      + (causal && selected < words.length - 1 ? ' With the causal mask it cannot use the words after it.' : '');
  }

  // Every arc is a cubic curve (a self-loop or a quadratic arch, written as a cubic), so that a new query
  // token morphs each arc into its new place instead of redrawing it; a masked arc lies flat and fades out.
  function renderArcs(words, row) {
    const n = words.length;
    const gap = ARC_W / n;
    const cx = i => gap * (i + 0.5);
    const baseY = BASE_Y;
    const foot = baseY - 14;
    // Height of the apex above the start of an arc; the control point is twice as high.
    const arcHeight = distance => Math.min(baseY - 30, 22 + distance * 0.26);
    const largest = Math.max(...row.weights);
    const point = (x, y) => `${fmt(x, 1).replace('−', '-')},${fmt(y, 1).replace('−', '-')}`;

    row.weights.forEach((w, j) => {
      const path = parts.arcPaths[j];
      const x1 = cx(selected);
      const x2 = cx(j);

      if (j === selected) {
        shape(path, `M${point(x1 - 10, foot)} C${point(x1 - 26, baseY - 64)} ${point(x1 + 26, baseY - 64)} ${point(x1 + 10, foot)}`);
      } else {
        // The quadratic arch through (mid, foot − 2 height), as a cubic: control points 2/3 of the way to it.
        const top = foot - (w > 0 ? arcHeight(Math.abs(x2 - x1)) * 2 : 0);
        const mid = (x1 + x2) / 2;

        shape(path, `M${point(x1, foot)} C${point(x1 + (2 / 3) * (mid - x1), foot + (2 / 3) * (top - foot))} `
          + `${point(x2 + (2 / 3) * (mid - x2), foot + (2 / 3) * (top - foot))} ${point(x2, foot)}`);
      }

      path.style.strokeWidth = `${1 + 11 * w}px`;
      path.style.opacity = w > 0 ? String(0.25 + 0.75 * w) : '0';
    });

    // Every word with the weight that the selected word gives it (none for masked words). Equal weights
    // read as equal, which labels on the arcs could not show where arcs overlap.
    words.forEach((word, i) => {
      const masked = causal && i > selected;
      const w = row.weights[i];
      const text = parts.weightTexts[i];

      parts.wordTexts[i].setAttribute('x', cx(i));
      parts.wordTexts[i].setAttribute('y', baseY);
      parts.wordTexts[i].setAttribute('class', `vz-arcs__word${i === selected ? ' is-selected' : ''}${masked ? ' is-masked' : ''}`);
      text.setAttribute('x', cx(i));
      text.setAttribute('y', baseY + 22);
      text.setAttribute('class', `vz-arcs__weight${w === largest ? ' is-largest' : ''}${masked ? ' is-hidden' : ''}`);
      text.textContent = masked ? '' : fmt(w, 2);
    });
  }

  // The cells keep their elements while the sentence stays; a change of mask recolours them (a transition of
  // their fill), and the outline of the selected row slides to it.
  function renderHeat(words, rows) {
    const n = words.length;
    const cell = 46;
    const left = 74;
    const top = 58;

    if (!parts.heat) {
      const queries = words.map((word, i) => svg('text', { x: left - 8, y: top + i * cell + cell / 2 }, word));
      const cells = rows.map((r, i) => r.weights.map((w, j) => {
        const x = left + j * cell;
        const y = top + i * cell;

        return {
          rect: svg('rect', { x: x + 1, y: y + 1, width: cell - 2, height: cell - 2, rx: 4 }),
          title: svg('title'),
          text: svg('text', { x: x + cell / 2, y: y + cell / 2 + 1 }),
        };
      }));
      const outline = svg('rect', { class: 'vz-heat__row', x: left - 1, y: top - 1, width: n * cell + 2, height: cell + 2, rx: 5 });

      cells.flat().forEach(c => c.rect.append(c.title));
      heat.setAttribute('viewBox', `0 0 ${left + n * cell + 4} ${top + n * cell + 4}`);
      heat.replaceChildren(
        ...words.map((word, j) => svg('text', {
          x: left + j * cell + cell / 2, y: top - 8,
          class: 'vz-heat__key', transform: `rotate(-35 ${left + j * cell + cell / 2} ${top - 8})`,
        }, word)),
        ...queries,
        ...cells.flat().flatMap(c => [c.rect, c.text]),
        outline);
      parts.heat = { queries, cells, outline };
    }

    const { queries, cells, outline } = parts.heat;

    rows.forEach((r, i) => {
      queries[i].setAttribute('class', `vz-heat__query${i === selected ? ' is-selected' : ''}`);

      r.weights.forEach((w, j) => {
        const masked = r.scores[j] === -Infinity;
        const fill = masked ? COLORS.surface3 : sequential(0.05 + 0.95 * w);
        const c = cells[i][j];

        c.rect.setAttribute('fill', fill);
        c.title.textContent = masked
          ? `${words[i]} → ${words[j]}: masked (score −∞, weight 0)`
          : `${words[i]} → ${words[j]}: score ${fmt(r.scores[j], 2)}, weight ${fmt(w, 3)}`;
        c.text.setAttribute('class', `vz-heat__value${masked ? ' is-masked' : ''}`);
        // Dark or white, whichever reads better on the cell (inline, so that it wins over the class).
        c.text.setAttribute('style', masked ? '' : `fill:${textOn(fill)}`);
        c.text.textContent = masked ? '–' : fmt(w, 2);
      });
    });

    outline.style.transform = `translateY(${selected * cell}px)`;
  }

  // The circles keep their elements while the sentence stays: a new query token resizes them and moves the
  // output point (transitions).
  function renderPlane(words, row) {
    const left = 34;
    const bottom = 176;
    const size = 146;
    const px = v => left + v * size;
    const py = v => bottom - v * size;

    // Each distinct value vector once, labelled with its words.
    const seen = new Map();

    words.forEach((word, j) => {
      const key = WORDS[word].v.join(',');

      if (!seen.has(key)) {
        seen.set(key, { v: WORDS[word].v, words: new Set(), weight: 0 });
      }

      seen.get(key).words.add(word);
      seen.get(key).weight += row.weights[j];
    });

    if (!parts.plane) {
      const circles = new Map();
      const output = svg('g', { class: 'vz-plane__output' },
        svg('circle', { r: 7, fill: COLORS.surface, stroke: COLORS.ink, 'stroke-width': 2.5 }),
        svg('circle', { r: 3, fill: COLORS.ink }));

      plane.replaceChildren(
        svg('line', { x1: left, y1: bottom, x2: left + size + 10, y2: bottom, stroke: COLORS.axis }),
        svg('line', { x1: left, y1: bottom, x2: left, y2: bottom - size - 10, stroke: COLORS.axis }),
        svg('text', { x: left + size / 2, y: bottom + 28, class: 'vz-plane__axis' }, 'finance →'),
        svg('text', { x: left - 6, y: bottom - size - 14, class: 'vz-plane__axis is-start' }, '↑ nature'));

      seen.forEach(({ v, words: names }, key) => {
        const circle = svg('circle', { class: 'vz-plane__value', cx: px(v[0]), cy: py(v[1]) });

        circles.set(key, circle);
        plane.append(circle,
          // Points on the horizontal axis get their label below it, others to the right.
          svg('text', {
            x: px(v[0]) + (v[1] === 0 ? 0 : 9),
            y: py(v[1]) + (v[1] === 0 ? 11 : 0),
            class: `vz-plane__label${v[1] === 0 ? ' is-centred' : ''}`,
          }, [...names].join(', ')));
      });

      plane.append(output);
      parts.plane = { circles, output };
    }

    seen.forEach(({ weight }, key) => {
      const circle = parts.plane.circles.get(key);
      const r = 3 + 5 * weight;

      circle.setAttribute('r', r);
      circle.style.r = `${r}px`;
      circle.style.opacity = String(0.25 + 0.6 * weight);
    });

    const [ox, oy] = row.output;

    parts.plane.output.style.transform = `translate(${px(ox)}px, ${py(oy)}px)`;
  }

  // One row per key: the dot product with the query, scaled, turned into a weight by the softmax of
  // the row, and the weight times the key's value. The last row adds them up: the weights sum to 1 and
  // the weighted values sum to the output.
  function renderSteps(words, row) {
    const query = WORDS[words[selected]];
    const vec = (v, digits = 1) => `(${v.map(x => fmt(x, digits)).join(', ')})`;
    const mathHeader = text => el('th', { class: 'is-math' }, text);

    steps.replaceChildren(el('table', { class: 'vz-table' },
      el('thead', {}, el('tr', {},
        el('th', {}, 'Key'), mathHeader('q · k'), mathHeader(`÷ √${D_K}`), el('th', {}, 'Weight (softmax)'),
        mathHeader('value v'), mathHeader('weight × v'))),
      el('tbody', {}, words.map((word, j) => {
        const masked = row.scores[j] === -Infinity;
        const value = WORDS[word].v;

        return el('tr', { class: masked ? 'is-muted' : undefined },
          el('td', {}, word),
          el('td', {}, masked ? 'masked' : fmt(row.raw[j], 2)),
          el('td', {}, masked ? '−∞' : fmt(row.scores[j], 2)),
          el('td', {}, fmt(row.weights[j], 3)),
          el('td', {}, vec(value)),
          el('td', {}, masked ? '–' : vec(value.map(x => row.weights[j] * x), 3)));
      })),
      el('tfoot', {}, el('tr', {},
        el('td', {}, 'Sum'), el('td', {}), el('td', {}),
        el('td', {}, fmt(row.weights.reduce((a, b) => a + b, 0), 3)), el('td', {}),
        el('td', {}, `${vec(row.output, 3)} = output`)))),
    el('p', { class: 'vz-note' },
      `Query q = ${vec(query.q)} for “${words[selected]}”. Each word has the same toy vectors in both sentences (chosen by hand, not taken from a trained model), so only the context changes the result.`));
  }

  render();
  // The heatmap uses the colour ramp, which depends on the theme.
  onThemeChange(render);
}
