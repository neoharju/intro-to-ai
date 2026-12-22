// Figures whose canvases are drawn off the page (Week 7: boltzmann.js, refusal.js). Their renderers are in
// javascripts/viz-worker.js, which runs in a worker that this module hands the canvases to (OffscreenCanvas), so
// that a figure keeps moving at the screen's rate whatever the page itself is busy with, and its drawing (and the
// training of refusal.js) costs the page nothing. In a browser whose workers cannot draw, the same script runs on
// the page instead (window.IntroAIVizRenderers), with the same messages, like the header (hero.js).
//
// The page keeps everything that needs the DOM: the controls, the labels (in HTML, so that they are set in the
// site's type and follow its text size), the tooltips and the read-outs. It tells the renderer the size of each
// canvas, whether the figure is on screen, the colours of the theme and whether the reader prefers reduced motion,
// and ends it with the page view (page.js).
import { onPageEnd, pageSignal } from '../page';
import { COLORS, clamp, el, onThemeChange, prefersReducedMotion, rgbOf } from './lib';

// javascripts/viz-worker.js, wherever the bundler has put this module: in a week's script or in a shared chunk (as
// scripts-url.js does; neither it nor load-script.js is imported here, because a module that a week shares with
// main.js and math.js changes how the bundler splits the chunks that every page loads).
const SCRIPT = new URL(/\/chunks\/[^/]*$/.test(new URL(import.meta.url).pathname) ? '../viz-worker.js' : 'viz-worker.js', import.meta.url).href;

// The script as a plain script on the page (the renderers without a worker), once.
let loading = null;

function loadScript() {
  if (!loading) {
    loading = new Promise((resolve, reject) => {
      const script = document.createElement('script');

      script.src = SCRIPT;
      script.async = true;
      script.onload = resolve;
      script.onerror = () => {
        loading = null;
        reject(new Error(`${SCRIPT}: not loaded`));
      };
      document.head.append(script);
    });
  }

  return loading;
}

// The colours the renderers draw with (a worker cannot read the CSS tokens), and whether the theme is dark.
function palette() {
  const [r, g, b] = rgbOf(COLORS.surface);

  return { ...COLORS, dark: 0.2126 * r + 0.7152 * g + 0.0722 * b < 90 };
}

const ratio = () => Math.min(2, window.devicePixelRatio || 1);

// A canvas that fills the width of `stage` at width × aspect (clamped), like createCanvas in lib.js, but without a
// context of its own: its pixels belong to the renderer. onSize(width, height) runs whenever its size changes.
export function stageCanvas(stage, { aspect, minHeight, maxHeight, label }, onSize) {
  const canvas = document.createElement('canvas');
  let width = 0;

  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', label);
  stage.append(canvas);

  const measure = () => {
    const next = Math.floor(stage.clientWidth);

    if (!next || next === width) {
      return;
    }

    width = next;

    const height = Math.round(clamp(width * aspect, minHeight, maxHeight));

    canvas.style.height = `${height}px`;
    onSize(width, height);
  };

  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(measure);

    observer.observe(stage);
    onPageEnd(() => observer.disconnect());
  } else {
    window.addEventListener('resize', measure, { signal: pageSignal() });
  }

  return canvas;
}

// Messages that describe the state rather than an event: the latest of each kind is sent again to a renderer that
// has to start over on the page.
const STATE = new Set(['resize', 'visible', 'theme', 'motion', 'settings', 'beta']);

// Starts the renderer `name` for `canvases` ({ id: canvas element }). init: the fields of its first message.
// onMessage(message) receives what the renderer sends. Returns { send(message, transfer), resize(id, width,
// height) }.
export function startRenderer(figure, name, canvases, init, onMessage) {
  const signal = pageSignal();
  const debug = Boolean(window.IntroAIVizDebug);
  const latest = new Map();
  let send = null;
  let ended = false;
  // Messages for a renderer that is not running yet.
  let queue = [];

  const first = () => ({ type: 'init', name, colors: palette(), reduced: prefersReducedMotion(), debug, ...init });
  const handle = message => {
    if (ended) {
      return;
    }

    if (message.type === 'stats') {
      window.IntroAIVizDebug.figures[name].resolve(message);
    } else {
      onMessage(message);
    }
  };

  function deliver(message, transfer) {
    if (STATE.has(message.type)) {
      latest.set(message.type + (message.id || ''), message);
    }

    if (send) {
      send(message, transfer);
    } else {
      queue.push([message, transfer]);
    }
  }

  // On the page: the script defines the renderers instead of answering messages. Their messages arrive a microtask
  // later, as a worker's would, so that a renderer never runs inside the page's own handler of its message.
  function onPage(elements, replay) {
    send = null;
    loadScript().then(() => {
      if (ended) {
        return;
      }

      const receive = window.IntroAIVizRenderers[name](message => queueMicrotask(() => handle(message)));
      const pending = replay ? [...latest.values()].map(message => [message]) : queue;

      queue = [];
      receive({ ...first(), canvases: elements });
      pending.forEach(([message]) => receive(message));
      send = message => receive(message);
      onPageEnd(() => receive({ type: 'end' }));
    }).catch(() => {
      // The script did not load: the figure has no drawing, and its controls and read-outs still work.
    });
  }

  // Canvases that have been handed to a worker cannot be drawn on by the page: a renderer that starts over on the
  // page gets new ones in their place.
  function fresh() {
    const elements = {};

    Object.entries(canvases).forEach(([id, canvas]) => {
      const next = canvas.cloneNode(false);

      canvas.replaceWith(next);
      elements[id] = next;
    });

    return elements;
  }

  if (typeof Worker === 'function' && Object.values(canvases).every(canvas => canvas.transferControlToOffscreen)) {
    let worker = null;

    try {
      const transfers = {};

      Object.entries(canvases).forEach(([id, canvas]) => {
        transfers[id] = canvas.transferControlToOffscreen();
      });

      worker = new Worker(SCRIPT);
      worker.onmessage = event => handle(event.data);
      // A worker that cannot start (blocked, or the script missing), or that fails: the page draws instead.
      worker.onerror = () => {
        worker.terminate();
        onPage(fresh(), true);
      };
      worker.postMessage({ ...first(), canvases: transfers }, Object.values(transfers));
      queue.forEach(([message, transfer]) => worker.postMessage(message, transfer || []));
      queue = [];
      send = (message, transfer) => worker.postMessage(message, transfer || []);
      onPageEnd(() => worker.terminate());
    } catch (error) {
      if (worker) {
        worker.terminate();
      }

      onPage(fresh(), true);
    }
  } else {
    onPage(canvases, false);
  }

  onPageEnd(() => {
    ended = true;
  });

  // On screen (with a margin) and the tab visible: only then does the renderer animate.
  let onScreen = !('IntersectionObserver' in window);
  const visibility = () => deliver({ type: 'visible', visible: onScreen && !document.hidden });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      onScreen = entries[entries.length - 1].isIntersecting;
      visibility();
    }, { rootMargin: '100px' });

    observer.observe(figure);
    onPageEnd(() => observer.disconnect());
  }

  document.addEventListener('visibilitychange', visibility, { signal });
  onThemeChange(() => deliver({ type: 'theme', colors: palette() }));

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

  motion.addEventListener('change', () => deliver({ type: 'motion', reduced: motion.matches }), { signal });

  // A window moved to a screen of another pixel density: the canvases are sized again.
  const density = () => {
    window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`).addEventListener('change', () => {
      latest.forEach(message => {
        if (message.type === 'resize') {
          deliver({ ...message, ratio: ratio() });
        }
      });
      density();
    }, { once: true, signal });
  };

  density();

  if (debug) {
    const figures = window.IntroAIVizDebug.figures || (window.IntroAIVizDebug.figures = {});
    const waiting = [];

    figures[name] = {
      stats: () => new Promise(resolve => {
        waiting.push(resolve);
        deliver({ type: 'stats' });
      }),
      resolve: stats => (waiting.shift() || (() => {}))(stats),
    };
  }

  return {
    send: deliver,
    resize: (id, width, height) => deliver({ type: 'resize', id, width, height, ratio: ratio() }),
  };
}

// A stand-in for createLoop's object (lib.js), so that playButton can drive a renderer that runs its own frames:
// toggle() asks it to start or stop, and set(running) reports what it is doing.
export function remoteLoop(onToggle) {
  let running = false;
  const listeners = [];

  const set = next => {
    if (next !== running) {
      running = next;
      listeners.forEach(listener => listener(running));
    }
  };

  return {
    toggle: () => {
      set(!running);
      onToggle(running);
    },
    isRunning: () => running,
    onChange: listener => listeners.push(listener),
    set,
  };
}

// Calls apply(value) at most once per animation frame, with the latest value given since the last one: a renderer
// may report every frame, and the page writes its DOM once per frame.
export function perFrame(apply) {
  let pending = null;
  let scheduled = false;

  return value => {
    pending = value;

    if (!scheduled) {
      scheduled = true;
      window.requestAnimationFrame(() => {
        scheduled = false;
        apply(pending);
      });
    }
  };
}

// A word over a canvas (_viz-overlay.scss), placed in CSS px: place(x, y, ax, ay) puts the point (ax, ay) of the
// label's box (0 to 1 across and down) at (x, y). The labels are for the eye: the canvas describes the figure in its
// aria-label, and the numbers are in the read-outs.
export function overlayLabel(overlay, text, ...modifiers) {
  const node = el('span', {
    class: ['vz-overlay__label', ...modifiers.map(modifier => `vz-overlay__label--${modifier}`)].join(' '),
    'aria-hidden': 'true',
  }, text);

  overlay.append(node);

  return {
    node,
    place(x, y, ax = 0, ay = 0.5) {
      node.style.transform = `translate(${x}px, ${y}px) translate(${-ax * 100}%, ${-ay * 100}%)`;
    },
  };
}

// Puts a tooltip (.vz-tip, positioned in its stage) beside the point (x, y), on the side where it fits.
export function placeTip(tip, stageWidth, x, y) {
  tip.style.display = 'block';

  const width = tip.offsetWidth;
  const left = x + 14 + width > stageWidth ? Math.max(4, x - 14 - width) : x + 14;

  tip.style.left = `${left}px`;
  tip.style.top = `${Math.max(4, y)}px`;
}
