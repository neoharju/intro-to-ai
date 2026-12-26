// The course map of the front page (_course-map.scss; its links are written by scripts/sync.mjs): the seven weeks as
// seven small formations of the header's network, on a path, drawn on a canvas behind the links by the renderer of
// the header (hero-render.js, graphics/map-view.js). The links stay the page's own, for the keyboard and screen
// readers; this script tells the renderer where their places are (whenever the layout changes), which week the
// pointer or the keyboard is on, the pointer (parallax), whether the map is on screen, the colour theme, and whether
// the reader prefers reduced motion.
//
// The map has a worker of its own, running the same script as the header's, made the first time the front page is
// shown and kept for the life of the document: creating a WebGL context, and destroying one, is work for the
// browser's GPU process, which every context shares, and the header's frames wait for it even though they are drawn
// in another worker (in one worker with the header, they would wait for the creation itself too). So the map's
// context is made once, and when its page view ends, all that
// the page view set up ends (listeners, observers, the drawing), the GPU memory of its frames is given back
// (`park`), and its canvas leaves the page; when the front page comes back, the same canvas goes into the new map and
// is drawn in the next frame. On the first page of a visit, the map's renderer is made after the intro of the header,
// which it would otherwise interrupt. In a browser whose workers cannot draw, the renderer runs on the page.
//
// Until the map has been drawn, and where it cannot be (no WebGL 2), it is a plain list of the weeks, with their
// numbers in its places; the drawing fades in over it (course-map--live).
import { onPageEnd, pageSignal } from './page';
import { loadScript } from './load-script';
import { SCRIPTS } from './scripts-url';

const RENDERER = new URL('hero-render.js', SCRIPTS).href;
const root = document.documentElement;
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

// The renderer of the map once made: { canvas, send(message), receive (the handler of the current page view),
// end() }; and whether the map cannot be drawn here (no WebGL 2), so that it stays the plain list from then on.
let renderer = null;
let unavailable = false;

function stored(storage, key) {
  try {
    return window[storage].getItem(key);
  } catch (error) {
    return null;
  }
}

const debugFlag = () => stored('sessionStorage', 'introai-graphics-debug');

function createRenderer() {
  const canvas = document.createElement('canvas');
  const made = { canvas, send: null, receive: () => {}, end: () => {} };
  const init = {
    view: 'map', type: 'init', still: motion.matches, dark: root.getAttribute('data-theme') === 'dark',
    software: stored('localStorage', 'introai-gl-software') === '1', debug: debugFlag(),
  };

  canvas.className = 'course-map__canvas';
  canvas.setAttribute('aria-hidden', 'true');

  if (canvas.transferControlToOffscreen && typeof Worker === 'function') {
    const offscreen = canvas.transferControlToOffscreen();
    const worker = new Worker(RENDERER);

    worker.onmessage = event => made.receive(event.data);
    worker.onerror = () => made.receive({ type: 'fail' });
    worker.postMessage({ ...init, canvas: offscreen }, [offscreen]);
    made.send = message => worker.postMessage({ view: 'map', ...message });
    made.end = () => worker.terminate();
  } else {
    // hero.js may have put the renderer on the page already; each call of it makes a renderer of its own.
    let local = null;
    let queue = [];

    made.send = message => (local ? local({ view: 'map', ...message }) : queue.push({ view: 'map', ...message }));
    (window.IntroAIHeroRender ? Promise.resolve() : loadScript(RENDERER)).then(() => {
      local = window.IntroAIHeroRender(message => made.receive(message));
      local({ ...init, canvas });
      queue.forEach(local);
      queue = null;
    }, () => made.receive({ type: 'fail' }));
  }

  return made;
}

export default function mountCourseMap() {
  const map = document.querySelector('.course-map');

  if (!map) {
    return;
  }

  if (unavailable || typeof ResizeObserver !== 'function' || typeof IntersectionObserver !== 'function') {
    return;
  }

  const signal = pageSignal();
  const dark = () => root.getAttribute('data-theme') === 'dark';
  const links = [...map.querySelectorAll('.course-map__week')];
  const places = links.map(link => link.querySelector('.course-map__place'));
  let ended = false;
  let begun = false;
  let made = null;
  let seen = false;
  let hovered = -1;
  let focused = -1;

  const send = message => {
    if (made && !ended) {
      made.send(message);
    }
  };

  // No drawing after all (no WebGL 2, or the renderer did not start): the plain list, now and on later visits.
  const fail = () => {
    unavailable = true;
    renderer = null;
    map.classList.remove('course-map--live');

    if (made) {
      made.canvas.remove();
      made.end();
    }
  };

  // The places of the weeks, relative to the canvas, whenever the layout changes (in a ResizeObserver, where the
  // layout is already done, so measuring costs nothing more).
  const resizes = new ResizeObserver(() => {
    const box = made.canvas.getBoundingClientRect();

    if (box.width >= 1 && box.height >= 1) {
      send({
        type: 'resize',
        width: box.width,
        height: box.height,
        ratio: Math.min(2, window.devicePixelRatio || 1),
        slots: places.map(place => {
          const rect = place.getBoundingClientRect();

          return [rect.left - box.left, rect.top - box.top, rect.width, rect.height];
        }),
      });
    }
  });
  // Drawn only while the map is on screen and the page is shown.
  const show = () => send({ type: 'visible', visible: seen && !document.hidden });
  const move = () => send({ type: 'motion', still: motion.matches });
  const sight = new IntersectionObserver(entries => {
    seen = entries[entries.length - 1].isIntersecting;
    show();
  });
  // The week the pointer is on, or else the one the keyboard is on.
  const lit = () => send({ type: 'focus', index: hovered >= 0 ? hovered : focused });

  function begin() {
    if (begun || ended || unavailable) {
      return;
    }

    begun = true;

    try {
      renderer = renderer || createRenderer();
    } catch (error) {
      fail();
      return;
    }

    made = renderer;
    made.receive = message => {
      if (ended) {
        return;
      }

      if (message.view === 'stats') {
        document.dispatchEvent(new CustomEvent('introai:graphics-stats', { detail: { ...message, from: 'map' } }));
      } else if (message.type === 'ready') {
        map.classList.add('course-map--live');
      } else if (message.type === 'fail') {
        fail();
      }
    };
    map.prepend(made.canvas);
    send({ type: 'theme', dark: dark() });
    move();
    lit();
    resizes.observe(map);
    sight.observe(map);
  }

  links.forEach((link, index) => {
    link.addEventListener('pointerenter', () => {
      hovered = index;
      lit();
    }, { signal });
    link.addEventListener('pointerleave', () => {
      hovered = -1;
      lit();
    }, { signal });
    link.addEventListener('focus', () => {
      focused = index;
      lit();
    }, { signal });
    link.addEventListener('blur', () => {
      focused = -1;
      lit();
    }, { signal });
  });

  map.addEventListener('pointermove', event => {
    if (event.pointerType !== 'touch') {
      send({ type: 'pointer', x: event.clientX / window.innerWidth * 2 - 1, y: event.clientY / window.innerHeight * 2 - 1 });
    }
  }, { signal });
  map.addEventListener('pointerleave', () => send({ type: 'pointer', x: 0, y: 0 }), { signal });
  document.addEventListener('visibilitychange', show, { signal });
  document.addEventListener('introai:themechange', () => send({ type: 'theme', dark: dark() }), { signal });
  motion.addEventListener('change', move, { signal });

  // For measuring and testing only (hero.js): the renderer's statistics, or a lost context.
  if (debugFlag()) {
    document.addEventListener('introai:graphics-ask', event => send({ type: event.detail === 'lose' ? 'lose' : 'stats' }), { signal });
  }

  // The intro of the header plays (hero.js, hero-text.js): the renderer is made when it is over.
  if (!renderer && root.classList.contains('hero-intro')) {
    let late = 0;
    const watch = new MutationObserver(() => {
      if (!root.classList.contains('hero-intro')) {
        watch.disconnect();
        window.clearTimeout(late);
        begin();
      }
    });

    late = window.setTimeout(() => {
      watch.disconnect();
      begin();
    }, 2600);

    watch.observe(root, { attributes: true, attributeFilter: ['class'] });
    onPageEnd(() => {
      watch.disconnect();
      window.clearTimeout(late);
    });
  } else {
    begin();
  }

  onPageEnd(() => {
    send({ type: 'park' });
    ended = true;
    resizes.disconnect();
    sight.disconnect();

    if (made) {
      made.receive = () => {};
      made.canvas.remove();
    }
  });
}
