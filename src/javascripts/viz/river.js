import { GOAL, ITEMS, NAMES, START, bfs, label, meals, moves, neighbours, problem, side } from './river-core';
import { onPageEnd, pageSignal } from '../page';
import { mountScene } from './gl/mount';
import {
  animate, button, createLoop, ease, el, frame, observeResize, onReducedMotion, onThemeChange, prefersReducedMotion, stat, svg, uid,
} from './lib';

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

// Where a state that loses the game hangs from the state it was reached from: straight below it, or, on the two ways
// round the middle, between them (both places are free).
function deadEnd(from) {
  const [, column, row] = LAYOUT.find(([state]) => state === from);

  return [46 + column * 92, 24 + (row === 1 ? 2 : 1) * 46];
}

// Events per second while the breadth-first search is shown.
const BFS_RATE = 1.6;

// By how much of its size the scene grows while the reader plays, the seconds that takes, and what the window keeps free above it and
// below its buttons (CSS pixels).
const MORE = 0.5;
const GROWING = 0.45;
const FREE = 12;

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

// What a move that loses the game leaves behind, and how it ends.
function left(state) {
  const [first, second] = meals(state);

  return second ? 'the wolf, the goat and the cabbage to themselves' : `the ${NAMES[first[0]]} alone with the ${NAMES[first[1]]}`;
}

const eaten = state => meals(state).reverse().map(([eater, food]) => `the ${NAMES[eater]} ate the ${NAMES[food]}`).join(' and ');
const sentence = text => text[0].toUpperCase() + text.slice(1);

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
  // How many games were lost, and whether this one is (once its scene has been played: a state in which somebody is
  // eaten is lost as soon as it is reached, but the wolf has to walk up to the goat first).
  let losses = 0;
  let lost = false;
  // Whether the change of state being drawn is a move taken back (the 3D scene winds it back like a film), or a new game
  // (which it sets up afresh).
  let undoing = false;
  let fresh = false;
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
  // The last state that the 3D scene was told, and how many it has been told: each has its number (tell()).
  let shown = null;
  let told = 0;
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

  // In 2D the eater moves over to its food, which tips over (the goat) or shrinks away (the cabbage).
  function serve(W, BANK, SLOT) {
    const table = Object.fromEntries(meals(state).map(([eater, food]) => [eater, food]));
    const eatenItems = Object.values(table);

    ITEMS.forEach(item => {
      const [x, y] = SLOT[table[item] || item];
      const near = table[item] ? -30 : 0;

      place(tokens[item], (side(state, item) ? W - BANK + x : x) + near, y);
      tokens[item].classList.toggle('is-eater', Boolean(table[item]));
      tokens[item].classList.toggle('is-eaten', eatenItems.includes(item));
    });
  }

  const chooseLayout = () => {
    const next = controls.offsetWidth && controls.offsetWidth < COMPACT_BELOW ? SCENES.compact : SCENES.wide;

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
    observeResize(controls, chooseLayout);
    // (In its lower corner is the name of a piece. And a click has it go on too, as in 3D: gl/host.js.)
    stopButton.style.cssText = 'top:.7rem;bottom:auto';
    sceneStage.addEventListener('click', () => playing === false && resume());

    // (A losing move whose end the 3D scene did not come to show.)
    if (problem(state) && !lost) {
      lose();
    }
  }

  // --- controls ---
  const actions = [null, 'w', 'g', 'c'].map(cargo => ({
    cargo,
    node: button(cargo ? `Take the ${NAMES[cargo]}` : 'Cross alone', () => cross(cargo)),
  }));
  const undoButton = button('Undo', undo);
  const resetButton = button('Reset', () => { loop.stop(); restart(); render(); });
  const solveButton = button('Solve with BFS', solve, { primary: true });
  // Over the scene when the game is lost: what happened, and the only way on (a lost game cannot be taken back).
  const verdictText = el('p', {});
  const againButton = button('Start again', () => {
    restart();
    resume();
    render();
    actions[0].node.focus({ preventScroll: true });
  });
  const verdict = el('div', { class: 'wgc-verdict', hidden: true }, verdictText, againButton);
  // In a corner of it, once the game has begun: stops it, and then has it go on.
  const stopSign = svg('path');
  const stopButton = el('button', { type: 'button', class: 'wgc-stop', hidden: true, onClick: () => go(!playing) },
    svg('svg', { viewBox: '0 0 16 16', 'aria-hidden': 'true' }, stopSign));

  const loop = createLoop(figure, dt => {
    budget += (dt / 1000) * BFS_RATE;

    while (budget >= 1 && events.length) {
      budget -= 1;
      events.shift()();
    }

    render();

    return events.length > 0;
  });

  loop.onChange(() => render());

  // Reduced motion, turned on while the search is shown: the rest of it at once.
  onReducedMotion(reduced => {
    if (reduced && loop.isRunning()) {
      loop.stop();
      finish();
    }
  });

  // --- read-outs ---
  const graph = svg('svg', { viewBox: '0 0 736 140', class: 'wgc wgc-graph', role: 'img' });
  const narration = el('p', { class: 'vz-narration', 'aria-live': 'polite', style: 'margin-top:.75rem' });
  const queueLine = el('p', { class: 'vz-note wgc-queue' });
  const stats = { crossings: stat('Crossings'), found: stat('States found'), losses: stat('Games lost') };
  const controls = el('div', { class: 'vz-controls' },
    el('div', { class: 'vz-group' }, actions.map(action => action.node)),
    el('div', { class: 'vz-group' }, undoButton, resetButton, solveButton));

  body.append(
    el('div', { class: 'wgc-arena' }, sceneStage, verdict, stopButton),
    controls,
    narration,
    el('p', { class: 'vz-label', style: 'margin:.9rem 0 .35rem' }, 'State transition diagram (the states found so far)'),
    el('div', { class: 'vz-stage vz-stage--plain vz-scroll' }, graph),
    queueLine,
    el('div', { class: 'vz-stats' }, Object.values(stats).map(s => s.node))
  );

  // --- the game goes on, or is stopped ---
  // With the reader's first move the scene grows to half as large again, and stays so until they stop the game. It is drawn as before
  // and only shown larger (gl/host.js goes by the row of buttons, which keeps the width that the scene had). It reaches out of the
  // column on both sides, and the card with it, up to the sides of the window, while everything round it keeps its place (--vz-grow,
  // --vz-card: _viz.scss).
  const root = document.documentElement;
  const bar = document.querySelector('.header-wrapper');
  const box = node => node.getBoundingClientRect();
  // (Undefined until the reader begins to play.)
  let playing;
  // By how many pixels the scene is shown wider than usual, and how far the card reaches out on either side.
  let wide = 0;
  let card = 0;
  // Its way to another size, and whether it is on it (the rest is in resize()).
  const way = { on: false, step: grow };
  // Whether what changes its size, or where it is, is looked out for.
  let watching = false;

  onPageEnd(() => {
    root.style.overflowAnchor = '';
  });

  function show(wider) {
    wide = wider;
    card = Math.min(wider, root.clientWidth - box(figure).width + 2 * card) / 2;
    figure.style.cssText = wider ? `--vz-grow:${wider / 2}px;--vz-card:${card}px` : '';
  }

  // What the window has room for: the pixels that the scene can be wider than usual (to the sides of the window at most, and so that it
  // fits under the bar at the top together with its buttons); how high it is for its width; and what is free now above it and below the
  // buttons.
  function room() {
    const { width, height } = box(sceneStage.firstElementChild || sceneStage);
    // (The scene's, without its borders.)
    const usual = controls.offsetWidth - 2;
    const above = box(sceneStage).top - box(bar).bottom - FREE;
    const below = root.clientHeight - box(controls).bottom - FREE;
    const wider = Math.max(0, Math.min(MORE * usual, root.clientWidth - 2 - usual, ((above + height + below) * width) / height - usual));

    return [wider, height / width, above, below];
  }

  // Once it has grown, and until the game is stopped, it has the size that the window has room for. (If the figure is laid out: it has no
  // size to go by otherwise.)
  function refit() {
    if (playing && !way.on && controls.offsetWidth) {
      show(room()[0]);
    }
  }

  // Whether the figure is out of the window: over it (-1) or under it (1).
  const away = () => (box(controls).bottom < 0 ? -1 : Number(box(sceneStage).top > root.clientHeight));

  // While the scene is on its way, whatever else moves the buttons is made up for before anybody sees it: the browser lays out what is far
  // above the window only when the page comes nearer to it, and that can then be higher or lower than it had reckoned.
  function hold() {
    if (!way.on) {
      return;
    }

    // (The reader has left it meanwhile: it is there at once, and no longer moves the page.)
    if (way.t < 1 && away()) {
      resize();
      return;
    }

    const moved = box(controls).top + window.scrollY - way.buttons - (wide - way.from) * way.shape;

    if (Math.abs(moved) > 1) {
      way.buttons += moved;
      window.scrollBy(0, moved);
    }
  }

  function watch() {
    watching = true;
    window.addEventListener('resize', refit, { signal: pageSignal() });
    observeResize(controls, refit);
    // (Zen mode has no bar.)
    observeResize(bar, refit);
    observeResize(document.body, hold);
    window.addEventListener('scrollend', hold, { signal: pageSignal() });

    // Its canvas may come only now (the first move does not wait for it), and the 2D drawing has another shape.
    const content = new MutationObserver(() => (way.on ? resize() : refit()));

    content.observe(sceneStage, { childList: true });
    onPageEnd(() => content.disconnect());
  }

  // A step on that way.
  function grow(seconds) {
    const before = window.scrollY;
    const higher = (way.to - way.from) * way.shape;

    way.t = prefersReducedMotion() ? 1 : Math.min(1, way.t + seconds / GROWING);
    window.scrollBy(0, way.scroll * ease.out(way.t) - way.scrolled);
    way.scrolled += window.scrollY - before;

    // (A page scrolls by whole pixels only. Where the buttons are to stay, the scene grows by as many, or they would tremble.)
    const part = way.scroll && way.scroll === higher && way.t < 1 ? way.scrolled / higher : ease.out(way.t);

    show(way.from + (way.to - way.from) * part);
    hold();

    if (way.t < 1) {
      return true;
    }

    way.on = false;
    root.style.overflowAnchor = '';
    refit();

    return false;
  }

  // Takes the scene to its size: a larger one while the game goes on, or its usual one.
  function resize() {
    const [wider, shape, above, below] = room();
    const to = playing ? wider : 0;
    const higher = (to - wide) * shape;
    // (A button that has the focus can be pressed with the keyboard while it is out of the window: then the scene has its size at once, and
    // what the reader looks at does not move, be it under the scene or over it.)
    const out = away();
    // It grows upwards, and shrinks from above: the page scrolls with it, so that the buttons under it keep their place, and the one that
    // was pressed stays under the pointer. But not so far that the top of a growing scene leaves the window, and so that the buttons are
    // in it afterwards if they were not.
    const inSight = Math.min(Math.max(higher, higher - below), playing ? above : 0);
    const scroll = out < 0 ? higher : out ? 0 : inSight;

    if (!watching) {
      watch();
    }

    Object.assign(way, {
      on: true,
      // From which width to which, and how high it is for its width.
      from: wide,
      to,
      shape,
      // How far the page is to scroll with it, how far it has, and how much of the time has passed.
      scroll: higher && Math.max(-window.scrollY, scroll),
      scrolled: 0,
      t: out ? 1 : 0,
      // Where on the page the buttons were.
      buttons: box(controls).top + window.scrollY,
    });
    // (Only one of the two may hold the page in place: this, or the browser with its scroll anchoring.)
    root.style.overflowAnchor = 'none';

    if (way.t < 1) {
      animate(figure, way);
    } else {
      grow(0);
    }
  }

  // Has the game go on, or stops it: the scene then stands still at its usual size, and nothing of it is drawn any more.
  function go(on) {
    const name = on ? 'Stop the game' : 'Go on with the game';

    playing = on;
    stopSign.setAttribute('d', on ? 'M4 4h8v8H4z' : 'M5 3.2v9.6L13 8z');
    stopButton.setAttribute('aria-label', name);
    stopButton.title = name;
    stopButton.hidden = false;
    sceneStage.style.cursor = on ? '' : 'pointer';

    if (gl3d) {
      gl3d.rest(!on);
    }

    // (What is left is of a search that was stopped.)
    if (on && events.length) {
      search();
    } else {
      loop.stop();
    }

    resize();
  }

  function resume() {
    if (!playing) {
      go(true);
    }
  }

  // A move of the reader's has the game go on without what is left of a search that was stopped.
  function play() {
    events = [];
    queue = null;
    resume();
  }

  // --- state changes ---

  function restart() {
    state = START;
    history = [START];
    discovered = new Set([START]);
    lost = false;
    fresh = true;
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

    play();

    const before = state;
    const revisit = history.includes(move.next);

    attended = figure.contains(document.activeElement);

    state = move.next;
    history.push(state);

    if (move.problem) {
      // A losing move is made like any other; the scene then plays what comes of it, and says when it is over.
      narration.textContent = `${label(before)} → ${label(state)}: the farmer ${verb(cargo)}, leaving ${left(state)}…`;
      render();

      if (!gl3d) {
        lose();
      }

      return;
    }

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

  // The game is lost: somebody was eaten. (A reader whose focus was on the figure's buttons finds it on the one that
  // is left to press.)
  let attended = false;

  function lose() {
    lost = true;
    losses += 1;
    verdictText.replaceChildren(`${sentence(eaten(state))}. `, el('b', {}, 'You lost.'));
    narration.textContent = `${sentence(eaten(state))}: you have lost. ${label(state)} breaks the rules, so it is a dead end `
      + 'and not one of the 10 states of the puzzle. Start again.';
    render();

    if (attended && (document.activeElement === document.body || figure.contains(document.activeElement))) {
      againButton.focus({ preventScroll: true });
    }
  }

  // Takes the last move back, unless it lost the game.
  function undo() {
    if (history.length > 1 && !problem(state)) {
      play();
      history.pop();
      state = history[history.length - 1];
      narration.textContent = `Back to ${label(state)}.`;
      undoing = true;
      render();
      undoing = false;
    }
  }

  // Shows breadth-first search from the start: the states in the order they are visited, with the
  // queue after each visit, and then the farmer rows along the path that was found.
  function solve() {
    const result = bfs(START);

    loop.stop();
    restart();
    resume();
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

    // (The first step at once. One that is stopped goes on in the middle of a step, as the scene does.)
    budget = 1;
    search();
  }

  // Shows the search and the farmer's way step by step, or only where they lead.
  function search() {
    if (prefersReducedMotion()) {
      finish();
    } else {
      loop.start();
    }
  }

  // The search and the farmer's way to their end, without showing how they come there.
  function finish() {
    while (events.length) {
      events.shift()();
    }

    render();
  }

  // --- drawing ---

  // The bank the boat was drawn at (null before the first drawing and after a change of layout).
  let boatAt = null;

  function place(node, x, y) {
    node.style.transform = `translate(${x}px, ${y}px)`;
  }

  // Tells the 3D scene a state. Its number says whether a scene that is made later (init below) was made with it.
  function tell(message) {
    told += 1;
    shown = message.state;
    gl3d.send({ type: 'state', turn: told, ...message });
  }

  // The 3D scene set up for a new game: it goes out, is put back to the start, and comes back.
  let dimmed = null;

  function renew() {
    const canvas = sceneStage.querySelector('canvas');
    const setUp = () => {
      fresh = false;
      dimmed = null;

      if (gl3d) {
        tell({ state: START, fresh: true });
        // (A move made in the meantime.)
        renderScene();
      }
    };

    if (!canvas || prefersReducedMotion()) {
      setUp();
      return;
    }

    const out = canvas.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 170, easing: 'ease-in', fill: 'forwards' });

    dimmed = out;
    out.onfinish = () => {
      setUp();
      canvas.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 340, delay: 60, easing: 'ease-out', fill: 'backwards' });
      out.cancel();
    };
  }

  function renderScene() {
    if (!scene) {
      // The 3D scene animates each crossing itself: it is told the new state, quickly while the search plays it.
      if (gl3d && !dimmed) {
        // (If the game was stopped, the scene can stand still on its way to the start.)
        if (fresh && (shown !== START || playing === false)) {
          renew();
        } else {
          fresh = false;

          if (shown !== state) {
            tell({ state, quick: loop.isRunning(), back: undoing });
          }
        }
      }

      return;
    }

    const { W, BANK, SLOT } = layout;
    const farmer = side(state, 'f');

    serve(W, BANK, SLOT);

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

  // The dead end of a game that is lost: the last state, in red, hanging from the one before it.
  const lostLayer = svg('g');
  let shownEnd = null;

  graph.append(lostLayer, edgeLayer, nodeLayer);

  function renderDeadEnd() {
    const end = problem(state) ? state : null;

    if (end === shownEnd) {
      return;
    }

    shownEnd = end;

    if (end === null) {
      lostLayer.replaceChildren();
      return;
    }

    const from = history[history.length - 2];
    const [x1, y1] = POSITION.get(from);
    const [x, y] = deadEnd(from);

    lostLayer.replaceChildren(
      svg('line', { class: 'wgc-edge is-lost', x1, y1, x2: x, y2: y }),
      svg('g', { class: 'wgc-node is-lost' },
        svg('rect', { x: x - NODE_W / 2, y: y - NODE_H / 2, width: NODE_W, height: NODE_H, rx: NODE_H / 2 }),
        svg('text', { x, y: y + 0.5, class: 'wgc-notation' }, notation(end, true)),
        svg('g', { class: 'wgc-node__badge' },
          svg('circle', { cx: x + NODE_W / 2 - 2, cy: y - NODE_H / 2 + 1, r: 8 }),
          svg('path', { d: `M${x + NODE_W / 2 - 5} ${y - NODE_H / 2 - 2} l6 6 m0 -6 l-6 6` }))));
  }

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
      + `${LAYOUT.filter(([s]) => discovered.has(s)).map(([s]) => label(s)).join(', ')}.`
      + (problem(state) ? ` The last move led out of it, to ${label(state)}, where ${problem(state)}: a dead end.` : ''));
    renderDeadEnd();
  }

  function render() {
    const busy = loop.isRunning();
    const available = new Set(moves(state).map(m => m.cargo));

    renderScene();
    renderGraph();

    actions.forEach(({ cargo, node }) => {
      node.disabled = busy || state === GOAL || !available.has(cargo);
    });
    undoButton.disabled = busy || history.length < 2 || Boolean(problem(state));
    solveButton.disabled = busy;
    verdict.hidden = !lost;

    const chips = queue && queue.length
      ? queue.flatMap((s, i) => [i ? ', ' : '', el('span', { class: 'wgc-code' }, notation(s, false))])
      : ['empty'];

    queueLine.replaceChildren(...(queue ? ['node_list (a queue): ', ...chips] : []));

    stats.crossings.set(String(history.length - 1));
    stats.found.set(`${discovered.size} of 10`);
    stats.losses.set(String(losses));
  }

  // What a scene starts with. The first one starts with the game, and plays what the reader has done before it was there;
  // one that takes its place, because it could not go on, is set up as the game stands (gl/mount.js).
  let made = false;

  function init() {
    const game = made ? { at: state, turn: told, lost } : { at: START, turn: 0, lost: false };

    made = true;

    return { ...game, palette: palette() };
  }

  gl3d = mountScene(sceneStage, {
    scene: 'river',
    label: 'The farmer, the wolf, the goat and the cabbage on the banks of a river, seen in 3D, with the boat. Tap a piece on '
      + "the farmer's bank to take it across, or the boat or the farmer to cross alone. Drag, or use the arrow keys, to turn "
      + 'the view; + and − zoom, 0 resets.',
    aspect: 0.5,
    minHeight: 240,
    maxHeight: 440,
    init,
    still: 'river',
    waiting: 'Loading the game',
    ruler: controls,
    onMessage: message => {
      if (message.type === 'take' && !loop.isRunning() && state !== GOAL) {
        cross(message.cargo);
      } else if (message.type === 'lost' && message.state === state && !lost) {
        lose();
      }
    },
    onWake: resume,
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
