// The page's side of the 3D figures (javascripts/gl/host.js), loaded by mount.js when the first 3D figure of a page
// is about to be built. It makes each figure's canvas and hands it to the worker of the page's 3D figures
// (worker.js, one for all of them: a canvas becomes an OffscreenCanvas there), and from then on only sends messages:
// the size of the canvas, whether it is on screen, the colour theme, the reduced-motion setting, and the reader's
// pointer, wheel, touch and keys, which arrive here and are forwarded. The figure's own messages (its parameters)
// go the same way, and its read-outs come back.
//
// The canvas is handed over when the reader comes near the figure. A page has up to three of them, some of its readers
// never get there, and each takes a context, a few programs and tens of megabytes of the GPU's memory. Until then the
// worker only loads what the figure will need (the scene's module, the glyph atlas), so that it starts at once.
//
// Where that cannot work, a figure falls back step by step: when the browser cannot start the module worker or
// hand a canvas over, or when the worker gets no WebGL 2 context for it, the same scene is drawn on the page
// (worker.js imported here, on a new canvas); where the page has no WebGL 2 either (or only one without a graphics
// card), a shader does not compile, or a lost context does not come back, the figure draws its 2D picture instead
// (options.onFallback). Whatever takes over goes on where the figure was: with its controls as they are at that moment
// (options.init), and with what the scene had reached, if it could still say so (its state()).
//
// A scene that takes a moment to start (options.still: it loads its models, once the reader is near) has a picture of its first
// frame (javascripts/stills/, made by scripts/stills.mjs) in its place until it is there; then it fades in over the picture.
// What the reader does meanwhile waits in the queue.
//
// Everything ends with the page view: the worker is terminated, and the observers and listeners are removed.
import { onPageEnd, pageSignal } from '../../page';

// The folder of this file, wherever the bundler has put the code that asks.
const BASE = new URL(/\/chunks\/[^/]*$/.test(new URL(import.meta.url).pathname) ? '../' : './', import.meta.url);
const RUNTIME_URL = new URL('worker.js', BASE).href;
// The keys that the canvas takes when it has the focus (camera.js).
const KEYS = new Set(['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', '+', '=', '-', '_', '0', 'Home']);

function setting(key) {
  try {
    return window.localStorage.getItem(key);
  } catch (error) {
    return null;
  }
}

// Below this width (CSS pixels) a scene's still picture is the narrow one.
const NARROW = 520;

// Off in production: introai-gl-debug = 1 in localStorage records the worker's frame times (window.IntroAI.gl);
// introai-gl-mode = page draws on the page's thread instead of the worker, to compare the two; introai-gl-software = 1
// draws the scenes also where the processor stands in for the graphics card, as on the machine that runs the checks
// (scripts/check-pages.mjs).
const DEBUG = setting('introai-gl-debug') === '1';
const ON_PAGE = setting('introai-gl-mode') === 'page';
const SOFTWARE = setting('introai-gl-software') === '1';

const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
let view = null;
let counter = 0;

// The state of the current page view: its figures, its worker and its runtime on the page (both made when needed).
function current() {
  if (view && !view.signal.aborted) {
    return view;
  }

  const signal = pageSignal();
  const state = { signal, figures: new Map(), worker: null, broken: false, page: null, debug: new Map() };

  view = state;
  onPageEnd(() => {
    state.figures.forEach(figure => figure.stop());

    if (state.worker) {
      state.worker.terminate();
    }

    if (state.page) {
      state.figures.forEach(figure => state.page.then(receive => receive({ type: 'dispose', id: figure.id })));
    }

    state.figures.clear();
  });
  motion.addEventListener('change', () => state.figures.forEach(figure => figure.post({ type: 'motion', id: figure.id, still: motion.matches })),
    { signal });

  if (DEBUG) {
    // (Those that have a renderer: a figure gets its own when the reader comes near it.)
    const drawn = () => [...state.figures.values()].filter(figure => figure.mode !== 'none');

    window.IntroAI = window.IntroAI || {};
    window.IntroAI.gl = {
      // The frame times that each figure's renderer recorded: [{ id, renderer, interval, cpu, gpu, ... }].
      report: () => Promise.all(drawn().map(figure => request(state, figure, 'report'))),
      reset: () => drawn().forEach(figure => figure.post({ type: 'debug', id: figure.id, action: 'reset' })),
      // Loses every figure's WebGL context and restores it after so many milliseconds (500), to try the recovery.
      lose: after => drawn().forEach(figure => figure.post({ type: 'debug', id: figure.id, action: 'lose', after })),
      modes: () => [...state.figures.values()].map(figure => figure.mode),
    };
  }

  return state;
}

function request(state, figure, action) {
  return new Promise(resolve => {
    state.debug.set(figure.id, resolve);
    figure.post({ type: 'debug', id: figure.id, action });
  });
}

function deliver(state, message) {
  const figure = state.figures.get(message.id);

  if (message.type === 'debug') {
    const resolve = state.debug.get(message.id);

    state.debug.delete(message.id);

    if (resolve) {
      resolve({ mode: figure ? figure.mode : '', ...message.report });
    }

    return;
  }

  if (figure) {
    figure.receive(message);
  }
}

function workerOf(state) {
  if (!state.worker) {
    const worker = new Worker(RUNTIME_URL, { type: 'module' });

    worker.onmessage = event => deliver(state, event.data);
    // The worker did not start (an old browser without module workers, or the file is missing), or something in it
    // broke: its figures move to the page, and those that start later start there. It is stopped, or it would go on
    // drawing them too.
    worker.onerror = event => {
      event.preventDefault();
      state.broken = true;
      worker.terminate();
      state.figures.forEach(figure => {
        if (figure.mode === 'worker') {
          figure.onPage();
        }
      });
    };
    state.worker = worker;
  }

  return state.worker;
}

function pageRuntimeOf(state) {
  if (!state.page) {
    state.page = import(RUNTIME_URL).then(module => module.createRuntime(message => {
      if (!state.signal.aborted) {
        deliver(state, message);
      }
    }));
  }

  return state.page;
}

function fontUrl() {
  const link = document.querySelector('link[rel="preload"][as="font"]');

  return link ? link.href : '';
}

// Builds a 3D figure in `stage` (a .vz-stage): options are { scene, label, aspect, minHeight, maxHeight, init, still,
// colors, dark, onMessage, onFallback }. Returns { send(message), theme(colors, dark) }. options.init is what the scene
// starts with, or a function that returns it: it is asked each time a scene is made, also when another one failed.
export function attach(stage, options) {
  const state = current();
  const id = (counter += 1);
  let canvas = null;
  let listeners = null;
  let size = { width: 0, height: 0 };
  let visible = false;
  let colors = options.colors;
  let dark = options.dark;
  let queue = [];
  let still = null;
  let clearing = 0;
  // What the last scene had reached when it failed.
  let kept = null;

  const figure = {
    id,
    mode: 'none',
    post: () => {},
    receive,
    onPage,
    stop,
  };

  state.figures.set(id, figure);

  // The picture of the first frame: of this theme, and of a narrow or a wide scene.
  function picture() {
    const place = `../stills/${options.still}-${dark ? 'dark' : 'light'}${size.width < NARROW ? '-narrow' : ''}.webp`;
    const { href } = new URL(place, BASE);

    still.style.height = `${size.height}px`;

    if (still.src !== href) {
      still.src = href;
    }
  }

  function clear() {
    if (still) {
      still.remove();
      stage.classList.remove('is-waiting');
      still = null;
    }
  }

  function makeCanvas() {
    const next = document.createElement('canvas');

    next.className = 'vz-gl__canvas';
    next.setAttribute('role', 'img');
    next.setAttribute('aria-label', options.label);
    next.tabIndex = 0;

    if (canvas) {
      canvas.replaceWith(next);
    } else {
      stage.append(next);
    }

    canvas = next;
    bind(next);
    resize(true);
  }

  // The canvas's height follows its width, like createCanvas in viz/lib.js.
  function resize(force = false) {
    const width = Math.floor(stage.clientWidth);

    if (!width || (!force && width === size.width)) {
      return;
    }

    const height = Math.round(Math.min(options.maxHeight, Math.max(options.minHeight, width * options.aspect)));

    canvas.style.height = `${height}px`;
    size = { width, height };

    if (still) {
      picture();
    }

    figure.post({ type: 'resize', id, width, height, ratio: Math.min(2, window.devicePixelRatio || 1) });
  }

  function common() {
    const init = typeof options.init === 'function' ? options.init() : options.init;

    return {
      id, scene: options.scene, init: { ...init, state: kept }, width: size.width, height: size.height,
      ratio: Math.min(2, window.devicePixelRatio || 1), colors, dark, still: motion.matches, font: fontUrl(),
      debug: DEBUG, software: SOFTWARE,
    };
  }

  // Messages sent before a runtime is there wait for it.
  function queued(message, transfer) {
    queue.push([message, transfer]);
  }

  function flush(post) {
    figure.post = post;
    queue.forEach(([message, transfer]) => post(message, transfer));
    queue = [];
    post({ type: 'visible', id, visible: visible && !document.hidden });
  }

  function inWorker() {
    let worker;
    let offscreen;

    try {
      worker = workerOf(state);
      offscreen = canvas.transferControlToOffscreen();
    } catch (error) {
      onPage();
      return;
    }

    figure.mode = 'worker';
    worker.postMessage({ ...common(), type: 'create', canvas: offscreen }, [offscreen]);
    flush((message, transfer) => worker.postMessage(message, transfer || []));
  }

  // On the page's own thread, on a new canvas (one that was handed to the worker cannot come back).
  function onPage(replace = true) {
    figure.mode = 'page';
    figure.post = queued;
    // (The picture of the first frame stays, if it is still there, until this scene has drawn its own.)
    clearTimeout(clearing);

    if (replace) {
      makeCanvas();
    }

    pageRuntimeOf(state).then(runtime => {
      if (state.signal.aborted || figure.mode !== 'page') {
        return;
      }

      runtime({ ...common(), type: 'create', canvas });

      // (Where the page has no WebGL 2 either, the figure is a 2D one already.)
      if (figure.mode === 'page') {
        flush(message => runtime(message));
      }
    }, () => fallback());
  }

  function fallback() {
    if (figure.mode === 'flat') {
      return;
    }

    figure.mode = 'flat';
    figure.post = () => {};
    stop();
    clear();
    canvas.remove();
    stage.classList.remove('vz-gl');
    state.figures.delete(id);
    options.onFallback(kept);
  }

  function receive(message) {
    if (message.type === 'ready') {
      canvas.classList.add('is-ready');
      // (Once the canvas has faded in: _viz3d.scss.)
      clearing = setTimeout(clear, 700);
    } else if (message.type === 'lost') {
      // A canvas without its context is blank or black: the stage's own colour until there is a picture again.
      canvas.classList.remove('is-ready');
      clearTimeout(clearing);
    } else if (message.type === 'scene') {
      options.onMessage(message.message);
    } else if (message.type === 'fail') {
      kept = message.state || kept;

      // Without WebGL 2 in the worker (or with a broken one), the page may still have it; a shader or a context
      // that fails on the page too leaves the 2D figure.
      if (figure.mode === 'worker' && (message.reason === 'context' || message.reason === 'error')) {
        onPage();
      } else {
        fallback();
      }
    }
  }

  // The reader's input on the canvas, forwarded (the coordinates in CSS pixels from its top left corner).
  function bind(target) {
    if (listeners) {
      listeners.abort();
    }

    listeners = new AbortController();

    const on = { signal: listeners.signal };
    const at = (event, kind) => {
      const rect = target.getBoundingClientRect();

      figure.post({
        type: 'input', id, kind, x: event.clientX - rect.left, y: event.clientY - rect.top, t: event.timeStamp,
        pointer: event.pointerType, buttons: event.buttons, pointerId: event.pointerId,
      });
    };

    target.addEventListener('pointerdown', event => {
      if (event.pointerType === 'mouse' && event.button !== 0) {
        return;
      }

      target.setPointerCapture(event.pointerId);
      target.classList.add('is-dragging');
      at(event, 'down');
    }, on);
    ['pointermove', 'pointerup', 'pointercancel'].forEach(type => target.addEventListener(type, event => {
      const kind = type === 'pointermove' ? 'move' : type === 'pointerup' ? 'up' : 'cancel';

      if (kind !== 'move') {
        target.classList.remove('is-dragging');
      }

      at(event, kind);
    }, on));
    target.addEventListener('pointerleave', event => at(event, 'leave'), on);

    // The wheel zooms only when the reader asks for it (Ctrl, or a pinch on a touchpad, which comes as the wheel
    // with Ctrl) or once the figure has the focus; otherwise it scrolls the page as everywhere else.
    target.addEventListener('wheel', event => {
      if (!event.ctrlKey && document.activeElement !== target) {
        return;
      }

      event.preventDefault();

      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? size.height : 1);
      const rect = target.getBoundingClientRect();

      figure.post({
        type: 'input', id, kind: 'wheel', delta, x: event.clientX - rect.left, y: event.clientY - rect.top, t: event.timeStamp,
      });
    }, { ...on, passive: false });

    target.addEventListener('keydown', event => {
      if (KEYS.has(event.key) && !event.altKey && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        figure.post({ type: 'input', id, kind: 'key', key: event.key, t: event.timeStamp });
      }
    }, on);
  }

  function stop() {
    if (listeners) {
      listeners.abort();
    }
  }

  if (options.still) {
    still = document.createElement('img');
    still.className = 'vz-gl__still';
    still.alt = '';
    still.loading = 'lazy';
    stage.classList.add('is-waiting');
    stage.append(still);
  }

  figure.post = queued;
  makeCanvas();

  const offPage = () => !ON_PAGE && !state.broken && typeof Worker === 'function' && canvas.transferControlToOffscreen;
  const start = () => {
    if (offPage()) {
      inWorker();
    } else {
      onPage(false);
    }
  };
  const prepare = () => {
    if (offPage()) {
      try {
        workerOf(state).postMessage({ type: 'prepare', scene: options.scene, font: fontUrl() });
      } catch (error) {
        // No worker: the figure starts on the page.
      }
    }
  };

  if ('IntersectionObserver' in window) {
    // Two screens away. (The first call says where the figure is now.)
    const near = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        near.disconnect();
        start();
      } else {
        prepare();
      }
    }, { rootMargin: '200% 0px' });

    near.observe(stage);
    onPageEnd(() => near.disconnect());
  } else {
    start();
  }

  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(() => resize());

    observer.observe(stage);
    onPageEnd(() => observer.disconnect());
  } else {
    window.addEventListener('resize', () => resize(), { signal: state.signal });
  }

  // Drawn only while on screen (with a margin, so that it is ready when it arrives) and while the tab is shown.
  const show = () => figure.post({ type: 'visible', id, visible: visible && !document.hidden });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      visible = entries[entries.length - 1].isIntersecting;
      show();
    }, { rootMargin: '100px' });

    observer.observe(stage);
    onPageEnd(() => observer.disconnect());
  } else {
    visible = true;
  }

  document.addEventListener('visibilitychange', show, { signal: state.signal });

  return {
    send(message, transfer) {
      figure.post({ type: 'scene', id, message }, transfer);
    },
    theme(nextColors, nextDark) {
      colors = nextColors;
      dark = nextDark;

      if (still) {
        picture();
      }

      figure.post({ type: 'theme', id, colors, dark });
    },
  };
}
