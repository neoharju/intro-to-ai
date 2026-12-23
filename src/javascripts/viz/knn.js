import {
  CLASS_COLORS, COLORS, button, checkbox, createAnimator, createCanvas, createRandom, el, fmt, frame, isDark, legend,
  marker, pointerPosition, prefersReducedMotion, rgbOf, segmented, slider,
} from './lib';
import { onPageEnd } from '../page';
import { createKnnField } from './knn-field';

const CLASS_NAMES = ['A', 'B', 'C'];
const SHAPES = ['circle', 'square', 'triangle'];
const X_RANGE = [0, 1];
const Y_RANGE = [0, 0.62];

function makeData(seed) {
  const random = createRandom(seed);
  const centres = [[0.27, 0.42], [0.68, 0.45], [0.5, 0.17]];
  const points = [];

  centres.forEach(([cx, cy], label) => {
    for (let i = 0; i < 18; i++) {
      points.push({
        x: Math.min(0.98, Math.max(0.02, cx + 0.12 * random.normal())),
        y: Math.min(0.6, Math.max(0.02, cy + 0.09 * random.normal())),
        label,
      });
    }
  });

  return points;
}

const DISTANCES = {
  euclidean: (a, b) => Math.hypot(a.x - b.x, a.y - b.y),
  manhattan: (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y),
};

// The k nearest training points of u and the majority vote. Ties in the vote go to the class of the
// nearest neighbour among the tied classes.
export function classify(points, u, k, distance) {
  const neighbours = points
    .map(point => ({ point, d: distance(point, u) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, k);
  const votes = [0, 0, 0];

  neighbours.forEach(({ point }) => { votes[point.label] += 1; });

  const best = Math.max(...votes);
  const tied = votes.map((v, label) => (v === best ? label : -1)).filter(label => label >= 0);
  const label = tied.length === 1 ? tied[0] : neighbours.find(n => tied.includes(n.point.label)).point.label;

  return { neighbours, votes, label, tie: tied.length > 1 };
}

// The label that classify() gives u, without its allocations: the decision regions classify about 10 000
// points per drawing. The k nearest are kept in two small arrays in the order that classify's stable sort
// gives (a point goes after those at the same distance), so ties are broken in the same way. Euclidean
// distances are compared squared (the same order, without Math.hypot, which is slow).
export function labelOf(points, u, k, metric, nearD = new Float64Array(16), nearL = new Int8Array(16)) {
  const manhattan = metric === 'manhattan';
  let count = 0;

  for (let p = 0; p < points.length; p++) {
    const ddx = points[p].x - u.x;
    const ddy = points[p].y - u.y;
    const d = manhattan ? Math.abs(ddx) + Math.abs(ddy) : ddx * ddx + ddy * ddy;

    if (count === k && d >= nearD[count - 1]) {
      continue;
    }

    let i = count < k ? count++ : count - 1;

    while (i > 0 && nearD[i - 1] > d) {
      nearD[i] = nearD[i - 1];
      nearL[i] = nearL[i - 1];
      i -= 1;
    }

    nearD[i] = d;
    nearL[i] = points[p].label;
  }

  const votes = [0, 0, 0];

  for (let i = 0; i < count; i++) {
    votes[nearL[i]] += 1;
  }

  const best = Math.max(votes[0], votes[1], votes[2]);

  // A tie: the class of the nearest neighbour among the tied classes.
  for (let i = 0; i < count; i++) {
    if (votes[nearL[i]] === best) {
      return nearL[i];
    }
  }

  return 0;
}

export default function mountKnn(figure) {
  const { body } = frame(figure, 'k-nearest neighbours');
  let seed = 11;
  let points = makeData(seed);
  let query = { x: 0.47, y: 0.35 };
  let k = 5;
  let metric = 'euclidean';
  let regions = true;
  let addLabel = 0;
  let result = null;
  // The regions drawn on the page (without WebGL 2, or while its context is lost): the current picture and
  // the one it fades from.
  let regionCache = null;
  let previousRegions = null;
  // How far each point's line to the query is drawn (it fades in and out as the point joins or leaves the
  // k nearest), and whether it is among them.
  let spokes = new Float32Array(64);
  let near = new Uint8Array(64);
  let spokesOf = points;

  const stage = el('div', { class: 'vz-stage vz-stage--draw' });
  const layers = el('div', { class: 'vz-layers' });
  const field = createKnnField();

  stage.append(layers);

  if (field) {
    layers.append(field.canvas);
    onPageEnd(() => field.dispose());
  }

  const view = createCanvas(layers, {
    aspect: (Y_RANGE[1] - Y_RANGE[0]) / (X_RANGE[1] - X_RANGE[0]),
    // Large enough bounds that the scale stays the same in x and y (distances look right).
    minHeight: 120,
    maxHeight: 560,
    label: 'Training points of three classes and a query point; lines join the query to its k nearest neighbours.',
    onResize: () => {
      colors = null;
      regionCache = null;
      previousRegions = null;
      sizeField();
      refresh(false);
    },
  });

  // The cross-fade between region fields, the regions' opacity (the checkbox), the radius of the
  // neighbourhood and the halo of the query point, on springs.
  const animator = createAnimator(figure, render);
  const fade = animator.spring(1, { rate: 11 });
  const shown = animator.spring(1, { rate: 12 });
  const radius = animator.spring(0, { rate: 20, precision: 1e-4 });
  const pulse = animator.spring(0, { rate: 9 });
  let colors = null;

  const kControl = slider({
    label: 'k',
    min: 1,
    max: 15,
    value: k,
    onInput: v => { k = v; refresh(true); },
    width: '8rem',
  });

  const voteRows = CLASS_NAMES.map(name => {
    const bar = el('div', { class: 'vz-vote__bar' });
    const value = el('b');

    return { node: el('div', { class: 'vz-vote' }, el('span', {}, `Class ${name}`), el('div', { class: 'vz-vote__track' }, bar), value), bar, value };
  });
  const verdict = el('p', { class: 'vz-narration', 'aria-live': 'polite', style: 'margin-top:.6rem' });

  body.append(
    el('div', { class: 'vz-controls' },
      kControl.node,
      segmented([
        { value: 'euclidean', label: 'Euclidean' },
        { value: 'manhattan', label: 'Manhattan' },
      ], metric, value => { metric = value; refresh(true); }, 'Distance').node,
      checkbox('Decision regions', regions, value => { regions = value; shown.set(regions ? 1 : 0); animator.run(); }).node),
    stage,
    legend([
      ...CLASS_NAMES.map((name, i) => ({ color: CLASS_COLORS[i], label: `Class ${name} (${['circles', 'squares', 'triangles'][i]})`, shape: SHAPES[i] })),
      { color: COLORS.ink, label: 'Query point u (drag it)', shape: 'circle' },
    ]),
    el('div', { class: 'vz-controls' },
      el('span', { class: 'vz-label' }, 'Click to add'),
      segmented(CLASS_NAMES.map((name, i) => ({ value: i, label: `Class ${name}` })), addLabel, v => { addLabel = v; }, 'Class of new points').node,
      button('New data', () => { seed += 1; points = makeData(seed); refresh(true); })),
    el('div', { class: 'vz-panel', style: 'margin-top:.85rem' },
      el('h5', {}, 'Votes of the k nearest neighbours: P(u ~ y) = (1/k) Σ I[y_u(i) = y]'),
      el('div', { class: 'vz-votes' }, voteRows.map(row => row.node)),
      verdict)
  );

  const sx = x => ((x - X_RANGE[0]) / (X_RANGE[1] - X_RANGE[0])) * view.width;
  const sy = y => (1 - (y - Y_RANGE[0]) / (Y_RANGE[1] - Y_RANGE[0])) * view.height;
  const dx = px => X_RANGE[0] + (px / view.width) * (X_RANGE[1] - X_RANGE[0]);
  const dy = py => Y_RANGE[0] + (1 - py / view.height) * (Y_RANGE[1] - Y_RANGE[0]);

  const gpu = () => Boolean(field) && !field.lost() && field.fits(points);

  function sizeField() {
    if (field && view.width) {
      field.resize(view.width, view.height, view.ratio);
    }
  }

  // The class colours for the shader (0 to 1), read again after a change of theme.
  function shaderColors() {
    if (!colors) {
      colors = {
        classes: new Float32Array(CLASS_COLORS.flatMap(color => rgbOf(color).map(v => v / 255))),
        ink: new Float32Array(rgbOf(COLORS.ink).map(v => v / 255)),
      };
    }

    return colors;
  }

  // The query's neighbours and vote (only when something changed, not in every frame).
  function neighbours() {
    result = classify(points, query, Math.min(k, points.length), DISTANCES[metric]);

    if (near.length < points.length) {
      const grown = new Float32Array(points.length * 2);

      grown.set(spokes);
      spokes = grown;
      near = new Uint8Array(points.length * 2);
    }

    // A new data set: its lines start from nothing.
    if (spokesOf !== points) {
      spokes.fill(0);
      spokesOf = points;
    }

    near.fill(0);
    result.neighbours.forEach(({ point }) => { near[points.indexOf(point)] = 1; });
    radius.set(result.neighbours.length ? result.neighbours[result.neighbours.length - 1].d : 0);
    renderVotes();
  }

  // After a change of k, distance or data: new regions (cross-faded when `smooth`), new neighbours. On the GPU a
  // smooth change is computed over a few frames, and its cross-fade starts when it is complete (render).
  function refresh(smooth) {
    if (gpu()) {
      field.compute({
        points, k, manhattan: metric === 'manhattan', range: [X_RANGE[0], X_RANGE[1], Y_RANGE[0], Y_RANGE[1]],
      }, smooth);
      drawn.t = -1;

      if (!smooth) {
        fade.jump(1);
      }
    } else {
      if (smooth && regionCache) {
        previousRegions = currentRegions(fade.value);
      } else {
        previousRegions = null;
      }

      regionCache = null;

      if (smooth) {
        fade.jump(0).set(1);
      } else {
        fade.jump(1);
      }
    }

    neighbours();
    animator.run();
  }

  // What the WebGL canvas shows (it is drawn again only when that changes, not when the query point moves).
  const drawn = { t: -1, alpha: -1, colors: null };

  // The class predicted for every 6 x 6 pixel block, drawn as a pale tint (16 % opaque), written into one
  // ImageData: about 10 000 blocks. (Without WebGL 2.)
  function regionImage(width, height) {
    if (regionCache) {
      return regionCache;
    }

    const cols = Math.ceil(width / 6);
    const rows = Math.ceil(height / 6);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const image = ctx.createImageData(cols, rows);
    const data = image.data;
    const tints = CLASS_COLORS.map(color => rgbOf(color));
    const alpha = Math.round(0.16 * 255);
    const nearD = new Float64Array(16);
    const nearL = new Int8Array(16);
    const kk = Math.min(k, points.length);
    const u = { x: 0, y: 0 };

    canvas.width = cols;
    canvas.height = rows;

    for (let j = 0, o = 0; j < rows; j++) {
      u.y = dy(((j + 0.5) / rows) * height);

      for (let i = 0; i < cols; i++, o += 4) {
        u.x = dx(((i + 0.5) / cols) * width);

        const [r, g, b] = tints[labelOf(points, u, kk, metric, nearD, nearL)];

        data[o] = r;
        data[o + 1] = g;
        data[o + 2] = b;
        data[o + 3] = alpha;
      }
    }

    ctx.putImageData(image, 0, 0);
    regionCache = canvas;

    return canvas;
  }

  // The regions as they are on screen (half-way through a cross-fade, both pictures), for the next fade.
  function currentRegions(t) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const image = regionImage(view.width, view.height);

    canvas.width = image.width;
    canvas.height = image.height;

    if (previousRegions && t < 1) {
      ctx.globalAlpha = 1 - t;
      ctx.drawImage(previousRegions, 0, 0, image.width, image.height);
    }

    ctx.globalAlpha = previousRegions ? t : 1;
    ctx.drawImage(image, 0, 0);

    return canvas;
  }

  function render(seconds) {
    const { ctx, width, height } = view;

    if (!width || !result) {
      return false;
    }

    const deep = isDark();
    const regionsAlpha = shown.value;

    ctx.clearRect(0, 0, width, height);

    let moving = false;

    if (gpu()) {
      // A field being computed: one band this frame, and its cross-fade once it is complete.
      if (field.busy()) {
        if (field.work(fade.value)) {
          fade.jump(0).set(1);
        }

        moving = true;
      }

      const shaderPalette = shaderColors();

      if (fade.value !== drawn.t || regionsAlpha !== drawn.alpha || shaderPalette !== drawn.colors) {
        if (regionsAlpha > 0.002) {
          field.draw(fade.value, shaderPalette.classes, shaderPalette.ink, (deep ? 0.15 : 0.16) * regionsAlpha,
            (deep ? 0.34 : 0.26) * regionsAlpha);
        } else {
          field.clear();
        }

        drawn.t = fade.value;
        drawn.alpha = regionsAlpha;
        drawn.colors = shaderPalette;
      }
    } else if (regionsAlpha > 0.002 && points.length) {
      ctx.imageSmoothingEnabled = false;

      if (previousRegions && fade.value < 1) {
        ctx.globalAlpha = regionsAlpha * (1 - fade.value);
        ctx.drawImage(previousRegions, 0, 0, width, height);
      }

      ctx.globalAlpha = regionsAlpha * (previousRegions ? fade.value : 1);
      ctx.drawImage(regionImage(width, height), 0, 0, width, height);
      ctx.globalAlpha = 1;
    }

    const qx = sx(query.x);
    const qy = sy(query.y);
    const predicted = CLASS_COLORS[result.label];

    // The neighbourhood: all points within the distance of the k-th neighbour, as a lens.
    const rx = (radius.value / (X_RANGE[1] - X_RANGE[0])) * width;
    const ry = (radius.value / (Y_RANGE[1] - Y_RANGE[0])) * height;

    ctx.beginPath();

    if (metric === 'euclidean') {
      ctx.ellipse(qx, qy, rx, ry, 0, 0, Math.PI * 2);
    } else {
      ctx.moveTo(qx, qy - ry);
      ctx.lineTo(qx + rx, qy);
      ctx.lineTo(qx, qy + ry);
      ctx.lineTo(qx - rx, qy);
      ctx.closePath();
    }

    ctx.fillStyle = COLORS.ink;
    ctx.globalAlpha = deep ? 0.06 : 0.035;
    ctx.fill();
    ctx.strokeStyle = COLORS.ink;
    ctx.globalAlpha = deep ? 0.55 : 0.45;
    ctx.lineWidth = 1.25;
    ctx.stroke();

    // A line from the query to each neighbour, in the neighbour's colour: the votes, drawn.
    const decay = prefersReducedMotion() ? 0 : seconds ? Math.exp(-18 * seconds) : 1;

    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';

    for (let i = 0; i < points.length; i++) {
      const target = near[i];

      spokes[i] = target + (spokes[i] - target) * decay;

      if (Math.abs(spokes[i] - target) > 0.004) {
        moving = true;
      } else {
        spokes[i] = target;
      }

      if (spokes[i] > 0.01) {
        const point = points[i];

        ctx.strokeStyle = CLASS_COLORS[point.label];
        ctx.globalAlpha = 0.9 * spokes[i];
        ctx.beginPath();
        ctx.moveTo(qx, qy);
        ctx.lineTo(qx + (sx(point.x) - qx) * spokes[i], qy + (sy(point.y) - qy) * spokes[i]);
        ctx.stroke();
      }
    }

    ctx.globalAlpha = 1;

    for (let i = 0; i < points.length; i++) {
      const point = points[i];

      marker(ctx, point.label, sx(point.x), sy(point.y), 4.5, CLASS_COLORS[point.label]);
    }

    // The query point: a halo and a ringed dot in the colour of its predicted class; the halo swells when
    // the prediction changes.
    ctx.fillStyle = predicted;
    ctx.globalAlpha = deep ? 0.26 : 0.2;
    ctx.beginPath();
    ctx.arc(qx, qy, 15 + 9 * pulse.value, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.arc(qx, qy, 10, 0, Math.PI * 2);
    ctx.fillStyle = COLORS.surface;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = COLORS.ink;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(qx, qy, 5, 0, Math.PI * 2);
    ctx.fillStyle = predicted;
    ctx.fill();

    return moving;
  }

  let lastLabel = -1;

  function renderVotes() {
    const n = result.neighbours.length || 1;

    voteRows.forEach((row, label) => {
      row.bar.style.background = CLASS_COLORS[label];
      row.bar.style.transform = `translateX(${(100 * result.votes[label]) / n - 100}%)`;
      row.value.textContent = `${result.votes[label]} / ${n} = ${fmt(result.votes[label] / n, 2)}`;
    });

    verdict.textContent = result.tie
      ? `The vote is tied, so u gets the class of its nearest neighbour among the tied classes: class ${CLASS_NAMES[result.label]}.`
      : `Prediction a(u) = class ${CLASS_NAMES[result.label]}, the most frequent class among the ${n} nearest neighbours.`;

    if (lastLabel >= 0 && result.label !== lastLabel) {
      pulse.jump(1).set(0);
    }

    lastLabel = result.label;
  }

  function moveQuery(x, y) {
    query = {
      x: Math.min(X_RANGE[1], Math.max(X_RANGE[0], x)),
      y: Math.min(Y_RANGE[1], Math.max(Y_RANGE[0], y)),
    };
    neighbours();
    animator.run();
  }

  if (field) {
    // Until the context comes back, the page draws the regions; then the GPU computes them again.
    field.onLost(() => { regionCache = null; previousRegions = null; animator.run(); });
    field.onRestored(() => { sizeField(); refresh(false); });
  }

  let dragging = false;

  view.canvas.addEventListener('pointerdown', event => {
    const { x, y } = pointerPosition(view.canvas, event);

    event.preventDefault();

    if (Math.hypot(x - sx(query.x), y - sy(query.y)) < 18) {
      dragging = true;
      view.canvas.setPointerCapture(event.pointerId);
    } else {
      points.push({ x: dx(x), y: dy(y), label: addLabel });
      refresh(true);
    }
  });

  view.canvas.addEventListener('pointermove', event => {
    if (dragging) {
      const { x, y } = pointerPosition(view.canvas, event);

      moveQuery(dx(x), dy(y));
    }
  });

  const stop = () => { dragging = false; };

  view.canvas.addEventListener('pointerup', stop);
  view.canvas.addEventListener('pointercancel', stop);

  // Keyboard: the arrow keys move the query point.
  view.canvas.tabIndex = 0;
  view.canvas.addEventListener('keydown', event => {
    const moves = { ArrowLeft: [-0.02, 0], ArrowRight: [0.02, 0], ArrowUp: [0, 0.02], ArrowDown: [0, -0.02] };
    const move = moves[event.key];

    if (move) {
      event.preventDefault();
      moveQuery(query.x + move[0], query.y + move[1]);
    }
  });

  sizeField();
  refresh(false);
  radius.jump(radius.target);
  render();
}
