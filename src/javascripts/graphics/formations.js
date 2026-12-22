// The formations of the network: what it shows on each page, drawn from the page's subject. The header
// (hero-view.js) shows the formation of the page it is on and morphs from one into the next; the course map of
// the front page (map-view.js) shows the seven weeks side by side, the same formations with fewer nodes.
//
//   field      the front page, the quiz and the glossary: a constellation of assemblies, wired to near neighbours
//   tree       Week 1, search and games: a game tree, its levels taking turns (MAX, MIN), its principal variation
//              lit, two branches pruned
//   bayes      Week 2, probability and naive Bayes: a class node and its features on a tilted wheel, each feature
//              with its observed values, and the prior; no feature is joined to another (conditional independence)
//   dag        Week 3, Bayesian networks: a directed acyclic graph of causes and effects, in layers
//   mlp        Week 4, neural networks: layers, fully connected, the weights blue or amber by their sign
//   attention  Week 5, transformers: a row of tokens and arcs of attention over it in three planes, one per head
//              (one head attends to the first token, as real ones do)
//   flock      Week 6, agents: a flock (flock.js), whose links come and go as its birds pass each other
//   align      Week 7, AI safety: two structures, an intended one (pale) and a learned one, slowly drawn into
//              alignment and never quite there
//
// A formation is built in a box of half-size 1 (u to the right, v up, w towards the viewer), which the view maps
// onto its space; `iso` asks for the same scale on every axis (a sphere stays round). Edges have a half-width and a
// brightness, may bend (an offset of the control point of their curve, in the same box), and may take a colour of
// their own instead of their nodes'. `meta` is what the formation's choreography needs (behaviors.js).
import { HUE } from './palette';
import { createRandom, gaussian } from './math';

export const KINDS = ['field', 'tree', 'bayes', 'dag', 'mlp', 'attention', 'flock', 'align'];

// The formation of a page, from its address: weekN/ has the formation of week N, any other page the field.
export function kindOf(address) {
  const match = /\/week([1-7])\/(?:index\.html)?$/.exec(String(address).replace(/[?#].*$/, ''));

  return match ? KINDS[Number(match[1])] : 'field';
}

function create(kind) {
  return { kind, iso: false, points: [], radius: [], bright: [], hue: [], edges: [], meta: {} };
}

function addNode(f, u, v, w, radius, bright, hue) {
  f.points.push(u, v, w);
  f.radius.push(radius);
  f.bright.push(bright);
  f.hue.push(hue);

  return f.radius.length - 1;
}

function addEdge(f, a, b, width, bright, options = {}) {
  f.edges.push({ a, b, width, bright, bend: options.bend || [0, 0, 0], tint: options.tint ?? -1, amount: options.amount || 0 });

  return f.edges.length - 1;
}

// The nodes that each node's edges lead to (directed: from a to b) and the edges themselves.
function adjacency(f, directed) {
  const out = f.radius.map(() => []);

  f.edges.forEach((edge, index) => {
    out[edge.a].push({ edge: index, to: edge.b, reverse: false });

    if (!directed) {
      out[edge.b].push({ edge: index, to: edge.a, reverse: true });
    }
  });

  return out;
}

function field(detail, random) {
  const f = create('field');
  const count = Math.round(86 * detail);
  const centres = [[-0.62, 0.28, -0.3], [0.05, -0.32, 0.35], [0.62, 0.34, -0.1], [0.28, 0.62, 0.55], [-0.2, -0.55, -0.6]];

  for (let i = 0; i < count; i++) {
    const centre = centres[i % centres.length];
    const loose = random() < 0.28;
    const u = loose ? random() * 2.1 - 1.1 : centre[0] + gaussian(random) * 0.24;
    const v = loose ? random() * 1.9 - 0.95 : centre[1] + gaussian(random) * 0.3;
    const w = loose ? random() * 2 - 1 : centre[2] + gaussian(random) * 0.35;
    const hue = random() < 0.2 ? HUE.SKY : random() < 0.18 ? HUE.VIOLET : HUE.BLUE;

    addNode(f, Math.max(-1.15, Math.min(1.05, u)), Math.max(-1, Math.min(1, v)), Math.max(-1, Math.min(1, w)), 1.7 + random() * 1.1,
      2 + random() * 1.2, hue);
  }

  // Each node to its two nearest neighbours (the box is about 2.5 times wider than high, so u counts for more), and
  // a few long links between assemblies, as in a small-world network.
  const near = (i, j) => Math.hypot((f.points[i * 3] - f.points[j * 3]) * 2.4, f.points[i * 3 + 1] - f.points[j * 3 + 1],
    (f.points[i * 3 + 2] - f.points[j * 3 + 2]) * 0.8);
  const seen = new Set();
  const degree = new Array(count).fill(0);

  for (let i = 0; i < count; i++) {
    const order = [...Array(count).keys()].filter(j => j !== i).sort((a, b) => near(i, a) - near(i, b));

    order.slice(0, 2).forEach(j => {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;

      if (!seen.has(key) && near(i, j) < 0.52) {
        seen.add(key);
        degree[i] += 1;
        degree[j] += 1;
        addEdge(f, i, j, 0.55, 0.62);
      }
    });
  }

  for (let k = 0; k < Math.round(5 * detail); k++) {
    const i = Math.floor(random() * count);
    const j = Math.floor(random() * count);

    if (i !== j && near(i, j) > 0.9) {
      addEdge(f, i, j, 0.45, 0.32, { bend: [0, 0.18 * (random() - 0.5), 0.4 * (random() - 0.5)] });
    }
  }

  // The best connected nodes are the hubs, in amber.
  [...degree.keys()].sort((a, b) => degree[b] - degree[a]).slice(0, Math.max(2, Math.round(5 * detail))).forEach(i => {
    f.hue[i] = HUE.AMBER;
    f.radius[i] = 3;
    f.bright[i] = 3.6;
  });

  f.meta.out = adjacency(f, false);

  return f;
}

function tree(detail) {
  const f = create('tree');
  const branching = detail > 0.6 ? [3, 3, 2, 2] : [3, 2, 2];
  const levels = branching.length;
  const children = [];
  const parent = [];
  const depth = [];
  // The principal variation (the line both players should follow) takes these children, level by level.
  const line = [1, 0, 1, 1, 0];
  const spread = [1.3, 0.75, 0.42, 0.26, 0.16];

  function grow(level, w, onLine) {
    const index = addNode(f, 0, 0, w, level ? 2.1 - level * 0.08 : 3.1, level ? 2.6 : 3.8, level ? (level % 2 ? HUE.VIOLET : HUE.BLUE) : HUE.AMBER);

    children[index] = [];
    depth[index] = level;

    if (onLine && level) {
      f.hue[index] = HUE.AMBER;
      f.radius[index] += 0.3;
    }

    if (level < levels) {
      const n = branching[level];

      for (let c = 0; c < n; c++) {
        const child = grow(level + 1, w + (n > 1 ? (c / (n - 1) - 0.5) * spread[level] : 0), onLine && c === line[level]);

        parent[child] = index;
        children[index].push(child);
      }
    }

    return index;
  }

  grow(0, 0, true);

  // Leaves evenly spaced from top to bottom, every other node at the mean of its children; levels from left to right.
  let leaf = 0;
  const leaves = children.filter(list => !list.length).length;

  (function place(index) {
    const u = -0.92 + depth[index] * 1.84 / levels;

    if (children[index].length) {
      children[index].forEach(place);
      f.points[index * 3 + 1] = children[index].reduce((sum, child) => sum + f.points[child * 3 + 1], 0) / children[index].length;
    } else {
      f.points[index * 3 + 1] = 0.92 - 1.84 * leaf / (leaves - 1);
      leaf += 1;
    }

    f.points[index * 3] = u;
  }(0));

  // Two branches below the root that alpha-beta pruning never looks at: drawn faint.
  const pruned = new Set();
  const prune = index => {
    pruned.add(index);
    children[index].forEach(prune);
  };

  prune(children[children[0][2]][1]);
  prune(children[children[0][0]][0]);

  const pv = [];

  children.forEach((list, index) => list.forEach(child => {
    const onLine = f.hue[child] === HUE.AMBER;
    const edge = addEdge(f, index, child, onLine ? 0.75 : 0.55, onLine ? 1.15 : 0.62,
      onLine ? { tint: HUE.AMBER, amount: 0.75 } : {});

    if (onLine) {
      pv.push(edge);
    }

    if (pruned.has(child)) {
      f.edges[edge].bright *= 0.22;
      f.bright[child] *= 0.3;
    }
  }));

  f.meta = { out: adjacency(f, true), pv, pruned };

  return f;
}

function bayes(detail, random) {
  const f = create('bayes');
  const features = detail > 0.6 ? 8 : 5;
  const values = detail > 0.6 ? 3 : 2;
  const hub = addNode(f, -0.22, 0.02, 0, 3.4, 4, HUE.AMBER);
  const prior = addNode(f, -0.98, 0.42, -0.25, 2.2, 2.4, HUE.VIOLET);
  const spokes = [];
  const leaves = [];

  addEdge(f, prior, hub, 0.6, 0.8, { bend: [0.1, 0.25, 0], tint: HUE.VIOLET, amount: 0.5 });

  // The features on a ring around the class node, tilted away from the viewer, so that it reads as a wheel in
  // depth; each with its observed values a little further out.
  for (let k = 0; k < features; k++) {
    const angle = (k + 0.5) / features * Math.PI * 2 + 0.3;
    const u = -0.22 + Math.cos(angle) * 0.74;
    const v = 0.02 + Math.sin(angle) * 0.62;
    const w = Math.sin(angle) * 0.85;
    const feature = addNode(f, u, v, w, 2.3, 2.7, k % 3 ? HUE.BLUE : HUE.SKY);

    spokes.push(addEdge(f, hub, feature, 0.62, 0.85));

    for (let s = 0; s < values; s++) {
      const off = (s - (values - 1) / 2) * 0.17;
      const value = addNode(f, -0.22 + Math.cos(angle + off) * 0.98, 0.02 + Math.sin(angle + off) * 0.84,
        Math.sin(angle + off) * 1.05 + (random() - 0.5) * 0.2, 1.4, 1.6, HUE.SKY);

      leaves.push({ edge: addEdge(f, feature, value, 0.42, 0.45), feature, spoke: spokes[k] });
    }
  }

  f.meta = { hub, prior, spokes, leaves, priorEdge: 0 };

  return f;
}

function dag(detail, random) {
  const f = create('dag');
  const layers = detail > 0.6 ? [3, 4, 4, 3, 1] : [2, 3, 2, 1];
  const rows = [];
  const hues = [HUE.VIOLET, HUE.VIOLET, HUE.BLUE, HUE.SKY, HUE.AMBER];

  layers.forEach((n, l) => {
    rows.push([]);

    for (let k = 0; k < n; k++) {
      const v = n > 1 ? 0.78 - 1.56 * k / (n - 1) + (random() - 0.5) * 0.16 : (random() - 0.5) * 0.2;

      rows[l].push(addNode(f, -0.72 + 1.44 * l / (layers.length - 1), v, (random() - 0.5) * 1.5, l === layers.length - 1 ? 3.1 : 2.7,
        3, hues[Math.round(l / (layers.length - 1) * 4)]));
    }
  });

  // Every node has one or two parents in the layer before (the nearest), sometimes one two layers back; every node
  // but the last layer's has a child.
  const hasChild = new Set();
  const join = (a, b) => {
    hasChild.add(a);
    addEdge(f, a, b, 0.6, 0.85, { bend: [0, (random() - 0.5) * 0.16, (random() - 0.5) * 0.4] });
  };

  for (let l = 1; l < rows.length; l++) {
    rows[l].forEach(node => {
      const v = f.points[node * 3 + 1];
      const order = [...rows[l - 1]].sort((a, b) => Math.abs(f.points[a * 3 + 1] - v) - Math.abs(f.points[b * 3 + 1] - v));

      order.slice(0, random() < 0.55 ? 2 : 1).forEach(p => join(p, node));

      if (l > 1 && random() < 0.35) {
        join(rows[l - 2][Math.floor(random() * rows[l - 2].length)], node);
      }
    });

    rows[l - 1].filter(node => !hasChild.has(node)).forEach(node => join(node, rows[l][Math.floor(random() * rows[l].length)]));
  }

  f.meta = { out: adjacency(f, true), roots: rows[0] };

  return f;
}

function mlp(detail, random) {
  const f = create('mlp');
  const layers = detail > 0.6 ? [4, 6, 6, 3] : [3, 4, 4, 2];
  const most = Math.max(...layers);
  const rows = layers.map((n, l) => Array.from({ length: n }, (unused, k) => {
    const t = (k + 0.5) / n - 0.5;
    const hue = l === 0 ? HUE.TEAL : l === layers.length - 1 ? HUE.AMBER : HUE.BLUE;

    return addNode(f, -0.88 + 1.76 * l / (layers.length - 1), -t * 1.72 * Math.sqrt(n / most), 0.38 * Math.cos(Math.PI * t) - 0.18,
      l === layers.length - 1 ? 2.8 : 2.4, 2.9, hue);
  }));

  for (let l = 1; l < rows.length; l++) {
    rows[l - 1].forEach(a => rows[l].forEach(b => {
      const weight = gaussian(random);
      const strength = Math.min(1, Math.abs(weight) / 1.6);

      f.edges.push({ a, b, width: 0.38 + 0.28 * strength, bright: 0.05 + 0.85 * strength * strength, bend: [0, 0, 0],
        tint: weight > 0 ? HUE.BLUE : HUE.AMBER, amount: weight > 0 ? 0.3 : 0.65, weight: Math.abs(weight) });
    }));
  }

  // From every node, its two strongest edges onwards: the paths that the activations of a forward pass take.
  const out = adjacency(f, true).map(list => list.sort((x, y) => f.edges[y.edge].weight - f.edges[x.edge].weight).slice(0, 2));

  f.meta = { out, inputs: rows[0], outputs: rows[rows.length - 1] };

  return f;
}

function attention(detail, random) {
  const f = create('attention');
  const tokens = detail > 0.6 ? 8 : 5;
  const row = [];
  const heads = [[HUE.BLUE, 0], [HUE.VIOLET, 0.8], [HUE.AMBER, -0.8]];
  const arcs = [];

  for (let k = 0; k < tokens; k++) {
    row.push(addNode(f, -0.92 + 1.84 * k / (tokens - 1), -0.58, 0.3 * Math.sin(Math.PI * k / (tokens - 1)) - 0.1, 2.9, 3.2, HUE.SKY));

    if (k) {
      addEdge(f, row[k - 1], row[k], 0.4, 0.28);
    }
  }

  // Head 1 looks at its neighbours, head 2 far back, head 3 at the first token (an attention sink).
  const pairs = [
    q => [q, q - 1 - Math.floor(random() * Math.min(2, q))],
    q => [q, Math.max(0, q - 2 - Math.floor(random() * (q - 1)))],
    q => [q, 0],
  ];
  const each = detail > 0.6 ? 4 : 2;

  heads.forEach(([hue, angle], h) => {
    arcs.push([]);

    for (let n = 0; n < each; n++) {
      const q = tokens - 1 - ((n * 2 + h) % (tokens - 1));
      const [query, key] = pairs[h](Math.max(1, q));
      const height = 0.5 + 1.15 * Math.abs(query - key) / (tokens - 1);

      arcs[h].push({ query: row[query], edge: addEdge(f, row[key], row[query], 0.55, 0.62 + 0.35 * random(),
        { bend: [0, height * Math.cos(angle), height * Math.sin(angle) * 0.9], tint: hue, amount: 0.9 }) });
    }
  });

  f.meta = { arcs, row };

  return f;
}

function flock(detail, random) {
  const f = create('flock');
  const birds = detail > 0.6 ? 48 : 16;

  // They start as a loose stream across the box, and fly from there (flock.js).
  for (let i = 0; i < birds; i++) {
    const t = i / (birds - 1) - 0.5;

    addNode(f, t * 1.5 + gaussian(random) * 0.08, Math.sin(t * 4) * 0.3 + gaussian(random) * 0.18, gaussian(random) * 0.45,
      1.6 + random() * 0.5, 2.5, random() < 0.3 ? HUE.BLUE : HUE.SKY);
  }

  f.meta = { birds };

  return f;
}

// The twelve corners of an icosahedron, and its thirty edges (the pairs of corners at the shortest distance).
function icosahedron() {
  const g = (1 + Math.sqrt(5)) / 2;
  const corners = [];

  [-1, 1].forEach(a => [-1, 1].forEach(b => {
    corners.push([0, a, b * g], [a, b * g, 0], [b * g, 0, a]);
  }));

  const scale = 1 / Math.hypot(1, g);
  const edges = [];

  corners.forEach((p, i) => corners.forEach((q, j) => {
    if (i < j && Math.abs(Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) - 2) < 1e-6) {
      edges.push([i, j]);
    }
  }));

  return { corners: corners.map(p => p.map(c => c * scale)), edges };
}

function align(detail) {
  const f = create('align');
  const { corners, edges } = icosahedron();
  const size = detail > 0.6 ? 0.82 : 0.78;

  f.iso = true;
  corners.forEach(([x, y, z]) => addNode(f, x * size, y * size, z * size, 1.4, 0.9, HUE.SILVER));
  corners.forEach(([x, y, z]) => addNode(f, x * size, y * size, z * size, 2.2, 2.8, HUE.VIOLET));
  edges.forEach(([i, j]) => addEdge(f, i, j, 0.36, 0.2));
  edges.forEach(([i, j]) => addEdge(f, 12 + i, 12 + j, 0.55, 0.72, { tint: HUE.BLUE, amount: 0.35 }));

  const threads = corners.map((corner, i) => addEdge(f, 12 + i, i, 0.32, 0.4, { tint: HUE.AMBER, amount: 0.8 }));

  f.meta = { learned: 12, threads, base: f.points.slice(36, 72) };

  return f;
}

const BUILDERS = { field, tree, bayes, dag, mlp, attention, flock, align };

// The formation `kind` at a level of detail (1 in the header, less in the course map), always the same.
export function buildFormation(kind, detail) {
  return BUILDERS[kind](detail, createRandom(1 + KINDS.indexOf(kind) * 7919 + Math.round(detail * 100)));
}
