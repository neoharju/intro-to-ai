import { GOAL, ITEMS, NAMES, START, bfs, label, moves, neighbours, side } from './river-core';
import { mountScene } from './gl/mount';
import { button, createLoop, el, frame, observeResize, onThemeChange, prefersReducedMotion, stat, svg, uid } from './lib';

// The scene: two banks with the river in between; every item has a fixed place on either bank. The
// compact layout is for narrow screens, where the wide one would shrink its labels too much.
const H = 196;
const SCENES = {
  wide: { W: 640, BANK: 236, SLOT: { f: [62, 66], w: [170, 66], g: [62, 140], c: [170, 140] }, boat: 66 },
  compact: { W: 420, BANK: 156, SLOT: { f: [42, 66], w: [114, 66], g: [42, 140], c: [114, 140] }, boat: 46 },
};
const COMPACT_BELOW = 520;

// The state transition diagram: [state, column, row]. It has the shape of a diamond: one way in,
// two ways round the middle, one way out.
const LAYOUT = [
  [0b0000, 0, 1], [0b1010, 1, 1], [0b0010, 2, 1], [0b1110, 3, 0], [0b1011, 3, 2],
  [0b0100, 4, 0], [0b0001, 4, 2], [0b1101, 5, 1], [0b0101, 6, 1], [0b1111, 7, 1],
];
const POSITION = new Map(LAYOUT.map(([state, column, row]) => [state, [46 + column * 92, 24 + row * 46]]));
const NODE_W = 78;
const NODE_H = 28;

// Events per second while the breadth-first search is shown.
const BFS_RATE = 1.6;

const verb = cargo => (cargo ? `takes the ${NAMES[cargo]}` : 'rows across alone');

// 'c|fwg' with each letter in the colour of its item.
function notation(state, inSvg) {
  return [...label(state)].map(ch => (ch === '|'
    ? (inSvg ? svg('tspan', { class: 'wgc-bar' }, '|') : el('span', { class: 'wgc-bar' }, '|'))
    : (inSvg ? svg('tspan', { class: `wgc-ink--${ch}` }, ch) : el('span', { class: `wgc-ink--${ch}` }, ch))));
}

// The colours of the 2D figure and of its diagram (the --wgc-* tokens of the theme), for the 3D scene.
function palette() {
  const style = window.getComputedStyle(document.documentElement);
  const read = name => style.getPropertyValue(`--wgc-${name}`).trim();

  return Object.fromEntries(['bank', 'river', 'wave', 'boat', 'f', 'w', 'g', 'c'].map(name => [name, read(name)]));
}

function describe(state) {
  const names = bank => ITEMS.filter(item => side(state, item) === bank).map(item => NAMES[item]).join(', ') || 'nobody';

  return `State ${label(state)}: on the left bank ${names(0)}; on the right bank ${names(1)}.`;
}

export default function mountRiver(figure) {
  const { body } = frame(figure, 'Wolf, goat and cabbage: find the way across');
  const ids = { bank: uid('wgc-bank'), water: uid('wgc-water'), shine: uid('wgc-shine'), shade: uid('wgc-shade') };
  let state = START;
  let history = [START];
  let discovered = new Set([START]);
  let refused = 0;
  let visitOrder = new Map();
  let solution = [];
  let queue = null;
  let events = [];
  let budget = 0;

  // --- scene ---
  // In 3D (gl/scenes/river.js) where the browser has WebGL 2; otherwise the 2D drawing below (flat()).
  const sceneStage = el('div', { class: 'vz-stage', style: 'padding:.5rem' });
  let scene = null;
  let gl3d = null;
  let shown = null;
  let layout = null;
  let boat;
  let wake;
  let tokens;

  // Draws the banks, the river, the boat and the items for the wide or the compact layout. The banks and the
  // water are lit from above (gradients of their theme colours), every item stands on a soft shadow and has
  // a sheen, and the boat leaves a wake when it sets off.
  function buildScene(next) {
    const { W, BANK } = next;
    const waves = [];
    const river = W - 2 * BANK;

    for (let y = 34; y < H - 20; y += 34) {
      waves.push(svg('path', {
        class: 'wgc-wave',
        d: `M${BANK + river * 0.14} ${y} q${river / 20} -7 ${river / 10} 0` + ` t${river / 10} 0`.repeat(6),
      }));
    }

    const stop = (offset, style) => svg('stop', { offset, style });

    layout = next;
    boat = svg('g', { class: 'wgc-scene__boat' },
      svg('path', { class: 'wgc-boat', d: `M0 0 h${next.boat} l-${next.boat * 0.18} 18 h-${next.boat * 0.64} z` }),
      svg('path', { class: 'wgc-scene__rim', d: `M1.5 1.25 h${next.boat - 3}` }));
    wake = [0, 1].map(() => svg('ellipse', { class: 'wgc-scene__wake', rx: next.boat * 0.55, ry: 6 }));
    tokens = Object.fromEntries(ITEMS.map(item => [item, svg('g', { class: `wgc-token wgc-token--${item} wgc-scene__token` },
      svg('ellipse', { class: 'wgc-scene__shadow', cy: 21, rx: 19, ry: 5, fill: `url(#${ids.shade})` }),
      svg('circle', { r: 23 }),
      svg('circle', { r: 23, fill: `url(#${ids.shine})` }),
      svg('text', { y: 1 }, item),
      svg('text', { class: 'wgc-scene__name', y: 36 }, NAMES[item]))]));

    // No gliding while the scene is rebuilt: the items would fly in from the corner.
    scene.classList.remove('is-animated');
    scene.setAttribute('viewBox', `0 0 ${W} ${H}`);
    scene.replaceChildren(
      svg('defs', {},
        svg('linearGradient', { id: ids.bank, x1: 0, y1: 0, x2: 0, y2: 1 },
          stop('0', 'stop-color:var(--wgc-bank);stop-opacity:.75'), stop('1', 'stop-color:var(--wgc-bank)')),
        svg('linearGradient', { id: ids.water, x1: 0, y1: 0, x2: 0, y2: 1 },
          stop('0', 'stop-color:var(--wgc-river);stop-opacity:.8'), stop('.6', 'stop-color:var(--wgc-river)'),
          stop('1', 'stop-color:var(--wgc-wave);stop-opacity:.45')),
        svg('radialGradient', { id: ids.shine, cx: '.36', cy: '.3', r: '.75' },
          stop('0', 'stop-color:#fff;stop-opacity:.42'), stop('.45', 'stop-color:#fff;stop-opacity:.08'), stop('1', 'stop-color:#fff;stop-opacity:0')),
        svg('radialGradient', { id: ids.shade },
          stop('0', 'stop-color:#000;stop-opacity:.32'), stop('1', 'stop-color:#000;stop-opacity:0'))),
      svg('rect', { class: 'wgc-bank', x: 0, y: 0, width: W, height: H, rx: 14 }),
      svg('rect', { x: 0, y: 0, width: W, height: H, rx: 14, fill: `url(#${ids.bank})` }),
      svg('rect', { class: 'wgc-river', x: BANK, y: 0, width: river, height: H }),
      svg('rect', { x: BANK, y: 0, width: river, height: H, fill: `url(#${ids.water})` }),
      ...waves,
      svg('text', { class: 'wgc-zone', x: BANK / 2, y: 16 }, 'left bank'),
      svg('text', { class: 'wgc-zone', x: W - BANK / 2, y: 16 }, 'right bank'),
      ...wake,
      boat,
      ...Object.values(tokens)
    );
    window.requestAnimationFrame(() => window.requestAnimationFrame(() => scene.classList.add('is-animated')));
  }

  // Two rings of water spread from where the boat set off.
  function ripple(x, y) {
    if (prefersReducedMotion() || !wake[0].animate) {
      return;
    }

    wake.forEach((ring, i) => {
      ring.setAttribute('cx', x);
      ring.setAttribute('cy', y);
      ring.animate([{ opacity: 0.55, transform: 'scale(.5)' }, { opacity: 0, transform: 'scale(1.5)' }],
        { duration: 900, delay: i * 160, easing: 'cubic-bezier(.2, .7, .3, 1)', fill: 'backwards' });
    });
  }

  const chooseLayout = () => {
    const next = sceneStage.clientWidth && sceneStage.clientWidth < COMPACT_BELOW ? SCENES.compact : SCENES.wide;

    if (next !== layout) {
      buildScene(next);
      boatAt = null;
      renderScene();
    }
  };

  // The 2D drawing of the scene (an SVG of the banks, the river, the boat and the four), where there is no WebGL 2.
  function flat() {
    gl3d = null;
    scene = svg('svg', { class: 'wgc wgc-scene', role: 'img' });
    sceneStage.replaceChildren(scene);
    buildScene(SCENES.wide);
    boatAt = null;
    renderScene();
    observeResize(sceneStage, chooseLayout);
  }

  // --- controls ---
  const actions = [null, 'w', 'g', 'c'].map(cargo => ({
    cargo,
    node: button(cargo ? `Take the ${NAMES[cargo]}` : 'Cross alone', () => cross(cargo)),
  }));
  const undoButton = button('Undo', undo);
  const resetButton = button('Reset', () => { loop.stop(); restart(); render(); });
  const solveButton = button('Solve with BFS', solve, { primary: true });

  const loop = createLoop(figure, dt => {
    budget += (dt / 1000) * BFS_RATE;

    while (budget >= 1 && events.length) {
      budget -= 1;
      events.shift()();
    }

    render();

    return events.length > 0;
  });

  loop.onChange(running => {
    budget = running ? 1 : 0;
    render();
  });

  // --- read-outs ---
  const graph = svg('svg', { viewBox: '0 0 736 140', class: 'wgc wgc-graph', role: 'img' });
  const narration = el('p', { class: 'vz-narration', 'aria-live': 'polite', style: 'margin-top:.75rem' });
  const queueLine = el('p', { class: 'vz-note wgc-queue' });
  const stats = { crossings: stat('Crossings'), found: stat('States found'), refused: stat('Moves not allowed') };

  body.append(
    sceneStage,
    el('div', { class: 'vz-controls' },
      el('div', { class: 'vz-group' }, actions.map(action => action.node)),
      el('div', { class: 'vz-group' }, undoButton, resetButton, solveButton)),
    narration,
    el('p', { class: 'vz-label', style: 'margin:.9rem 0 .35rem' }, 'State transition diagram (the states found so far)'),
    el('div', { class: 'vz-stage vz-stage--plain vz-scroll' }, graph),
    queueLine,
    el('div', { class: 'vz-stats' }, Object.values(stats).map(s => s.node))
  );

  // --- state changes ---

  function restart() {
    state = START;
    history = [START];
    discovered = new Set([START]);
    refused = 0;
    visitOrder = new Map();
    solution = [];
    queue = null;
    events = [];
    narration.textContent = 'Everyone starts on the left bank. Choose who goes in the boat with the farmer.';
  }

  function cross(cargo) {
    const move = moves(state).find(m => m.cargo === cargo);

    if (!move) {
      return;
    }

    if (move.problem) {
      const bank = side(state, 'f') ? 'right' : 'left';

      refused += 1;

      if (gl3d) {
        gl3d.send({ type: 'refuse', cargo });
      }

      narration.textContent = `Not allowed: if the farmer ${verb(cargo)}, ${move.problem} on the ${bank} bank. `
        + `${label(move.next)} breaks the rules, so it is not a state in the diagram.`;
      render();
      return;
    }

    const before = state;
    const revisit = history.includes(move.next);

    state = move.next;
    history.push(state);
    discovered.add(state);

    const crossings = history.length - 1;

    if (state === GOAL) {
      narration.textContent = `${label(before)} → ${label(state)}. Everyone is across after ${crossings} crossings`
        + (crossings === 7 ? ', the fewest possible!' : '. The shortest solution needs 7: can you find it?');
    } else {
      narration.textContent = `${label(before)} → ${label(state)}: the farmer ${verb(cargo)}.`
        + (revisit ? ' You have been in this state before: a search that forgets where it has been can go round in circles.' : '');
    }

    render();
  }

  function undo() {
    if (history.length > 1) {
      history.pop();
      state = history[history.length - 1];
      narration.textContent = `Back to ${label(state)}.`;
      render();
    }
  }

  // Shows breadth-first search from the start: the states in the order they are visited, with the
  // queue after each visit, and then the farmer rows along the path that was found.
  function solve() {
    const result = bfs(START);

    loop.stop();
    restart();
    discovered = new Set();
    queue = [START];
    narration.textContent = 'Breadth-first search starts with node_list = [fwgc|].';

    result.visits.forEach(({ state: visited, queue: after }, i) => {
      events.push(() => {
        visitOrder.set(visited, i + 1);
        discovered.add(visited);
        queue = after;
        narration.textContent = visited === GOAL
          ? `Visit ${i + 1}: ${label(visited)} is the goal, so the search stops. It visited every state of the puzzle on the way.`
          : `Visit ${i + 1}: take ${label(visited)} from the front of the queue and add its unvisited neighbours to the back.`;
      });
    });

    events.push(() => {
      solution = result.path;
      queue = null;
      narration.textContent = `The path back from the goal has ${result.path.length - 1} crossings. Watch the farmer follow it.`;
    });

    result.path.slice(1).forEach(next => {
      events.push(() => {
        state = next;
        history.push(next);
      });
    });

    events.push(() => {
      narration.textContent = `Solved in ${result.path.length - 1} crossings, found without any cleverness: just a queue and a visited set.`;
    });

    if (prefersReducedMotion()) {
      while (events.length) {
        events.shift()();
      }

      render();
    } else {
      render();
      loop.start();
    }
  }

  // --- drawing ---

  // The bank the boat was drawn at (null before the first drawing and after a change of layout).
  let boatAt = null;

  function place(node, x, y) {
    node.style.transform = `translate(${x}px, ${y}px)`;
  }

  function renderScene() {
    if (!scene) {
      // The 3D scene animates each crossing itself: it is told the new state, quickly while the search plays it.
      if (gl3d && shown !== state) {
        gl3d.send({ type: 'state', state, quick: loop.isRunning() });
        shown = state;
      }

      return;
    }

    const { W, BANK, SLOT } = layout;
    const farmer = side(state, 'f');

    ITEMS.forEach(item => {
      const [x, y] = SLOT[item];

      place(tokens[item], side(state, item) ? W - BANK + x : x, y);
    });

    const boatX = farmer ? W - BANK - layout.boat - 8 : BANK + 8;

    if (boatAt !== null && boatAt !== farmer) {
      ripple((boatAt ? W - BANK - layout.boat - 8 : BANK + 8) + layout.boat / 2, H - 21);
    }

    boatAt = farmer;
    place(boat, boatX, H - 30);
    scene.setAttribute('aria-label', describe(state));
  }

  // The elements of the diagram, kept while their states stay found: a state that is found pops in, an edge
  // draws itself, and a travelled edge or a visited state changes colour by a transition.
  const edgeLayer = svg('g');
  const nodeLayer = svg('g');
  const edges = new Map();
  const nodes = new Map();

  graph.append(edgeLayer, nodeLayer);

  function renderGraph() {
    const onPath = (a, b) => {
      const pairs = [...(solution.length ? [solution] : []), history];

      return pairs.some(list => list.some((s, i) => i > 0 && ((list[i - 1] === a && s === b) || (list[i - 1] === b && s === a))));
    };

    // Edges run between the centres; the opaque nodes drawn afterwards cover their ends.
    LAYOUT.forEach(([a]) => neighbours(a).forEach(b => {
      if (a >= b) {
        return;
      }

      const key = a * 16 + b;
      let edge = edges.get(key);

      if (discovered.has(a) && discovered.has(b)) {
        if (!edge) {
          const [x1, y1] = POSITION.get(a);
          const [x2, y2] = POSITION.get(b);

          edge = svg('line', { x1, y1, x2, y2, pathLength: 1 });
          edges.set(key, edge);
          edgeLayer.append(edge);
        }

        edge.setAttribute('class', `wgc-edge${onPath(a, b) ? ' is-travelled' : ''}`);
      } else if (edge) {
        edge.remove();
        edges.delete(key);
      }
    }));

    LAYOUT.forEach(([s]) => {
      let node = nodes.get(s);

      if (!discovered.has(s)) {
        if (node) {
          node.group.remove();
          nodes.delete(s);
        }

        return;
      }

      const [x, y] = POSITION.get(s);

      if (!node) {
        node = {
          group: svg('g', {},
            svg('rect', { x: x - NODE_W / 2, y: y - NODE_H / 2, width: NODE_W, height: NODE_H, rx: NODE_H / 2 }),
            svg('text', { x, y: y + 0.5, class: 'wgc-notation' }, notation(s, true))),
          order: null,
        };
        nodes.set(s, node);
        nodeLayer.append(node.group);
      }

      node.group.setAttribute('class', ['wgc-node', s === state ? 'is-current' : '', s === GOAL ? 'is-goal' : '',
        solution.includes(s) ? 'is-solution' : ''].filter(Boolean).join(' '));

      if (visitOrder.has(s) && !node.order) {
        node.order = svg('g', { class: 'wgc-node__badge' },
          svg('circle', { class: 'wgc-node__order', cx: x - NODE_W / 2 + 2, cy: y - NODE_H / 2 + 1, r: 8 }),
          svg('text', { class: 'wgc-node__order-text', x: x - NODE_W / 2 + 2, y: y - NODE_H / 2 + 1.5 }, String(visitOrder.get(s))));
        node.group.append(node.order);
      } else if (!visitOrder.has(s) && node.order) {
        node.order.remove();
        node.order = null;
      }
    });

    graph.setAttribute('aria-label', `State transition diagram with ${discovered.size} of 10 states found: `
      + `${LAYOUT.filter(([s]) => discovered.has(s)).map(([s]) => label(s)).join(', ')}.`);
  }

  function render() {
    const busy = loop.isRunning();
    const available = new Set(moves(state).map(m => m.cargo));

    renderScene();
    renderGraph();

    actions.forEach(({ cargo, node }) => {
      node.disabled = busy || state === GOAL || !available.has(cargo);
    });
    undoButton.disabled = busy || history.length < 2;
    solveButton.disabled = busy;

    const chips = queue && queue.length
      ? queue.flatMap((s, i) => [i ? ', ' : '', el('span', { class: 'wgc-code' }, notation(s, false))])
      : ['empty'];

    queueLine.replaceChildren(...(queue ? ['node_list (a queue): ', ...chips] : []));

    stats.crossings.set(String(history.length - 1));
    stats.found.set(`${discovered.size} of 10`);
    stats.refused.set(String(refused));
  }

  gl3d = mountScene(sceneStage, {
    scene: 'river',
    label: 'The farmer, the wolf, the goat and the cabbage on the banks of a river, seen in 3D, with the boat. Tap a piece on '
      + "the farmer's bank to take it across, or the boat or the farmer to cross alone. Drag, or use the arrow keys, to turn "
      + 'the view; + and − zoom, 0 resets.',
    aspect: 0.5,
    minHeight: 240,
    maxHeight: 440,
    init: { state: START, palette: palette() },
    onMessage: message => {
      if (message.type === 'take' && !loop.isRunning() && state !== GOAL) {
        cross(message.cargo);
      }
    },
    onFallback: flat,
  });

  if (gl3d) {
    shown = START;
    onThemeChange(() => {
      if (gl3d) {
        gl3d.send({ type: 'palette', palette: palette() });
      }
    });
  } else {
    flat();
  }

  restart();
  render();
}
