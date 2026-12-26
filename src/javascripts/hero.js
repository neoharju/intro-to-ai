// The network behind the page title (javascripts/hero.js, loaded in the <head>).
//
// The script waits in the <head> for the header to be parsed and puts its canvas in at once. The network itself is
// drawn by javascripts/hero-render.js, in a worker that this script hands the canvas to (an OffscreenCanvas): so it
// is drawn 60 times a second or more whatever the page is busy with, and the page is not slowed down by it. In a
// browser whose workers cannot draw, hero-render.js runs on the page instead. This script tells it the size of the
// canvas, whether the header is on screen, the colour theme, the page it is on (each page has its formation, and a
// change of page morphs one into the next), the pointer (parallax) and the end of the intro, and keeps the network
// for the next page: when the reader leaves a page, the nodes and their formation are kept for this tab
// (sessionStorage), and the next page carries on from them. The network stays still while the reader prefers reduced
// motion, also when that changes while the page is open.
//
// On the first page of a visit (no network to carry on from), from its top, the network opens with the intro: this
// script marks it on <html> (hero-intro), and the text of the header comes in with it (hero-text.js, _hero.scss).
const KEY = 'introai-hero-v2';
const SCRIPT = document.currentScript ? document.currentScript.src : '';

function stored(key, storage = 'sessionStorage') {
  try {
    return window[storage].getItem(key);
  } catch (error) {
    return null;
  }
}

// The network that the previous page left, or null.
function saved() {
  try {
    const data = JSON.parse(stored(KEY));

    return data && Array.isArray(data.nodes) && data.width > 0 && data.height > 0 ? data : null;
  } catch (error) {
    return null;
  }
}

function mountHero(hero) {
  const root = document.documentElement;
  const motion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : {};
  const isStill = () => Boolean(motion.matches);
  const previous = isStill() ? null : saved();
  const navigation = performance.getEntriesByType ? performance.getEntriesByType('navigation')[0] : null;
  const dark = () => root.getAttribute('data-theme') === 'dark';
  // For measuring and testing only (sessionStorage 'introai-graphics-debug': "1" for the frames, "gpu" for GPU times
  // too): the event introai:graphics-ask asks the renderer for its statistics, or (detail "lose") to lose its context.
  const debug = stored('introai-graphics-debug');
  let canvas = null;
  let visible = true;
  let size = { width: 0, height: 0 };
  // The latest state of the network (from the renderer), kept for the next page.
  let state = null;
  // Messages for the renderer, until it is there; and what gives it the canvas (`flat`: to draw on it in 2D).
  let queue = [];
  let send = message => queue.push(message);
  let hand = null;

  if (!isStill() && !previous && !window.location.hash && !document.hidden && !root.hasAttribute('data-zen')
    && !(navigation && navigation.type === 'back_forward')) {
    root.classList.add('hero-intro');
  }

  function receive(message) {
    if (message.view === 'stats') {
      document.dispatchEvent(new CustomEvent('introai:graphics-stats', { detail: { ...message, from: 'hero' } }));
    } else if (message.type === 'state') {
      state = message;
    } else if (message.type === 'ready') {
      canvas.classList.add('is-ready');
    } else if (message.type === 'canvas') {
      // WebGL 2 could not be used after all: another canvas, for the network in 2D.
      newCanvas();
      hand(true);
      send(measure());
      show();
    } else if (message.type === 'mask') {
      canvas.classList.toggle('is-masked', message.on);
    } else if (message.type === 'intro') {
      root.setAttribute('data-hero-intro', String(Math.round(message.at - performance.timeOrigin)));
      root.classList.add('hero-intro--go');
      // The text is not kept waiting: if the page is not ready to bring it in soon, it is shown now (the largest
      // text of the page, which the browser times as the moment the page is seen) while the burst goes on.
      window.setTimeout(() => {
        if (root.classList.contains('hero-intro') && !root.classList.contains('hero-intro--run')) {
          root.classList.add('hero-intro--late');
        }
      }, 650);
    }
  }

  function newCanvas() {
    const next = document.createElement('canvas');

    next.className = 'page-hero__canvas';
    next.setAttribute('aria-hidden', 'true');

    if (canvas) {
      canvas.replaceWith(next);
    } else {
      hero.prepend(next);
    }

    canvas = next;
  }

  const init = flat => ({
    type: 'init', still: isStill(), dark: dark(), software: stored('introai-gl-software', 'localStorage') === '1',
    intro: root.classList.contains('hero-intro'), previous, page: window.location.href, debug, flat,
  });
  const pending = () => {
    const messages = queue;

    queue = null;
    return messages;
  };
  const measure = () => ({ type: 'resize', ...size, ratio: Math.min(2, window.devicePixelRatio || 1), shown: hero.offsetHeight });

  // On the page: hero-render.js as a plain script, with a canvas of its own.
  function onPage() {
    const script = document.createElement('script');
    const messages = queue || [];

    newCanvas();
    queue = [];
    send = message => queue.push(message);
    script.src = new URL('hero-render.js', SCRIPT).href;
    script.onload = () => {
      const render = window.IntroAIHeroRender(receive);

      send = render;
      hand = flat => render({ ...init(flat), canvas });
      hand();
      [...messages.filter(message => message.type !== 'init'), ...pending()].forEach(render);
    };
    document.head.append(script);

    // The size of the new canvas, if it is known already (a worker that could not start).
    if (size.width) {
      send(measure());
    }
  }

  newCanvas();

  if (SCRIPT && canvas.transferControlToOffscreen && typeof Worker === 'function') {
    try {
      const worker = new Worker(new URL('hero-render.js', SCRIPT).href);

      hand = flat => {
        const offscreen = canvas.transferControlToOffscreen();

        worker.postMessage({ ...init(flat), canvas: offscreen }, [offscreen]);
      };
      worker.onmessage = event => receive(event.data);
      // A worker that cannot start (blocked, or the file missing): the page draws instead.
      worker.onerror = () => {
        worker.terminate();
        onPage();
      };
      hand();
      pending().forEach(message => worker.postMessage(message));
      send = message => worker.postMessage(message);
    } catch (error) {
      onPage();
    }
  } else if (SCRIPT) {
    onPage();
  }

  if (debug) {
    document.addEventListener('introai:graphics-ask', event => send({ type: event.detail === 'lose' ? 'lose' : 'stats' }));
  }

  // The lines of the header's text, in CSS px from the top left of the canvas, for the network to recede behind them
  // (the text of a block is its lines, not its whole width; a page that is leaving is not counted).
  const range = document.createRange();
  const texts = () => {
    const origin = canvas.getBoundingClientRect();
    const boxes = [];

    hero.querySelectorAll(':scope > .container:not(.is-leaving) > *').forEach(element => {
      range.selectNodeContents(element);

      const box = range.getBoundingClientRect();

      if (box.width && boxes.length < 24) {
        boxes.push(box.left - origin.left, box.top - origin.top, box.right - origin.left, box.bottom - origin.top);
      }
    });
    send({ type: 'text', boxes });
  };
  let measuring = 0;
  const textsSoon = () => {
    window.cancelAnimationFrame(measuring);
    measuring = window.requestAnimationFrame(texts);
  };

  // The size of the canvas, after the browser's first layout and whenever it changes; not while the header is not
  // shown at all (zen mode), which would squeeze the network into nothing.
  const resize = () => {
    const rect = canvas.getBoundingClientRect();

    if (rect.width >= 1 && rect.height >= 1 && (Math.abs(rect.width - size.width) > 1 || Math.abs(rect.height - size.height) > 1)) {
      size = { width: rect.width, height: rect.height };
      send(measure());
    }

    textsSoon();
  };

  // The text changes with the page (router.js puts the new header in) and when the fonts arrive.
  new MutationObserver(textsSoon).observe(hero, { childList: true });

  if (document.fonts) {
    document.fonts.ready.then(textsSoon);
  }

  if ('ResizeObserver' in window) {
    new ResizeObserver(resize).observe(hero);
  } else {
    window.requestAnimationFrame(resize);
    window.addEventListener('resize', resize);
  }

  // Drawn only while the header is on screen and the page is shown.
  const show = () => send({ type: 'visible', visible: visible && !document.hidden });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      visible = entries[entries.length - 1].isIntersecting;
      show();
    }).observe(hero);
  }

  document.addEventListener('visibilitychange', show);
  document.addEventListener('introai:themechange', () => send({ type: 'theme', dark: dark() }));

  if (motion.addEventListener) {
    motion.addEventListener('change', () => send({ type: 'motion', still: isStill() }));
  }

  // The intro gives way to the reader at once: a click, a key, the wheel or a touch ends it.
  ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(type => window.addEventListener(type, () => send({ type: 'skip' }),
    { once: true, passive: true, capture: true }));

  // A change of page by the router (main.js): the network morphs into the new page's formation.
  document.addEventListener('introai:pagechange', event => send({ type: 'page', address: event.detail.address }));

  // The parallax: where a mouse or a pen is over the window, while the header is seen (a touch has no hover).
  window.addEventListener('pointermove', event => {
    if (visible && !isStill() && event.pointerType !== 'touch') {
      send({ type: 'pointer', x: event.clientX / window.innerWidth * 2 - 1, y: event.clientY / window.innerHeight * 2 - 1 });
    }
  }, { passive: true });

  // Leaving the page (a link, the history, a reload): the next page carries on from here. When the header
  // is off screen, the header of the next page does not morph from it (_hero.scss).
  window.addEventListener('pageswap', event => {
    if (event.viewTransition && !visible) {
      root.classList.add('no-hero-morph');
    }
  });

  window.addEventListener('pagehide', () => {
    if (state) {
      try {
        // The WebGL network sends its nodes as numbers in a Float32Array, the 2D one as rounded arrays already.
        window.sessionStorage.setItem(KEY, JSON.stringify({ ...state, type: undefined,
          nodes: state.kind === 'gl' ? Array.from(state.nodes, value => Math.round(value * 100) / 100) : state.nodes }));
      } catch (error) {
        // No storage: the next page starts afresh.
      }
    }
  });

  // Back to this page from the browser's memory (the back button): carry on from the page that was left.
  window.addEventListener('pageshow', event => {
    if (event.persisted && !isStill()) {
      send({ type: 'carry', previous: saved() });
    }
  });
}

// Arriving at a section further down (an address with #...) through a view transition: the header of the new
// page is off screen, so it does not morph from the header of the old one; the page crossfades as a whole.
window.addEventListener('pagereveal', event => {
  if (event.viewTransition && window.location.hash) {
    const root = document.documentElement;

    root.classList.add('no-hero-morph');
    event.viewTransition.finished.then(() => root.classList.remove('no-hero-morph'), () => {});
  }
});

// The header as soon as the parser has made it, before the page is first drawn.
const hero = document.querySelector('.page-hero');

if (hero) {
  mountHero(hero);
} else {
  const watcher = new MutationObserver(() => {
    const found = document.querySelector('.page-hero');

    if (found) {
      watcher.disconnect();
      mountHero(found);
    }
  });

  watcher.observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', () => watcher.disconnect(), { once: true });
}
