// The graphics of the site (javascripts/hero-render.js): the network of the page header on every page (for
// hero.js), and the course map of the front page (for course-map.js), each in a worker of its own running this
// script (in one worker, the header would stop whenever the map's context is made: course-map.js), on the canvas
// that the page hands over (OffscreenCanvas), so that they are drawn 60 times a second or more whatever the page
// itself is busy with: a change of page, a long week being set up, the first seconds of a visit. In a browser whose
// workers cannot draw, the same script runs on the page (window.IntroAIHeroRender, called once for each).
//
// A view has a WebGL 2 context (graphics/hero-view.js, graphics/map-view.js), drawn by a loop (graphics/loop.js).
// Where the header cannot have WebGL 2, it is drawn in 2D as before (hero-2d.js); where the course map cannot, it
// says so and the page shows its plain list. The page and this script talk with messages; those of the course map
// have view: 'map', the others are the header's:
//
//   to here:    init { canvas, still, dark, software, intro, previous, page, debug, flat } (software: WebGL 2 also
//               without a graphics card, for the checks; flat: in 2D), resize { width, height, ratio, shown },
//               visible { visible }, theme { dark }, motion { still } (reduced motion turned on or off), page
//               { address } (the router changes page), skip (the reader ends the intro), carry { previous } (back to
//               the page from the browser's memory), pointer { x, y } (-1 to 1 across the window, for the parallax),
//               text { boxes } (the lines of the header's text); with the debug flag, stats and lose (to test a lost
//               context)
//   map:        init { canvas, still, dark, software }, resize { width, height, ratio, slots }, visible { visible },
//               theme { dark }, motion { still }, focus { index }, pointer { x, y }, park (its page view has ended:
//               it stops, and gives back the GPU memory of its frames until the next resize)
//   from here:  ready, canvas (2D it must be, on another canvas: the page sends init again with one), intro { at }
//               (the intro has started, at this time since the epoch), mask { on } (2D only: the CSS mask of the
//               canvas during the intro), state { kind, time, ... } (twice a second, for the next page);
//               { view: 'map', type: 'ready' | 'fail' }; with debug, { view: 'stats', ... }
import { createHeroView } from './graphics/hero-view';
import { createMapView } from './graphics/map-view';
import { createLoop } from './graphics/loop';

// The 2D network (hero-2d.js), next to this script: loaded at once in a worker (importScripts), and with a script
// element on the page, `then` getting its constructor.
const HERE = typeof WorkerGlobalScope !== 'undefined' ? self.location.href : (document.currentScript || {}).src;

function load2D(then) {
  const url = new URL('hero-2d.js', HERE).href;

  if (typeof importScripts === 'function') {
    importScripts(url);
    then(self.IntroAIHero2D);
  } else {
    const script = document.createElement('script');

    script.src = url;
    script.onload = () => then(window.IntroAIHero2D);
    document.head.append(script);
  }
}

function createGraphics(post) {
  let loop = null;
  let debug = false;
  let hero = null;
  let flat = null;
  let map = null;
  const loopOf = () => {
    loop = loop || createLoop({ debug });
    return loop;
  };
  const wake = () => loopOf().wake();

  function toHero(message) {
    if (message.type === 'init') {
      debug = message.debug;

      if (hero) {
        loopOf().remove(hero);
      }

      hero = message.flat ? null : createHeroView(post, { ...message, wake });

      if (hero) {
        loopOf().add(hero);
      } else if (!message.flat && !message.canvas.getContext('2d')) {
        // It has had a WebGL 2 context, of a software renderer or one whose programs failed, and a canvas keeps the
        // kind of its first context.
        post({ type: 'canvas' });
      } else {
        // In 2D: the messages wait (on the page, while its script loads).
        const waiting = [message];

        flat = next => waiting.push(next);
        load2D(create => {
          flat = create(post);
          waiting.forEach(flat);
        });
      }
    } else if (flat) {
      flat(message);
    } else if (hero) {
      hero.receive(message);
      wake();
    }
  }

  function toMap(message) {
    if (message.type === 'init') {
      debug = message.debug;
      map = createMapView(post, { ...message, wake });

      if (map) {
        loopOf().add(map);
      } else {
        post({ view: 'map', type: 'fail' });
      }
    } else if (map) {
      map.receive(message);
      wake();
    }
  }

  // With the debug flag: the frames logged since the last call (their intervals and the work of the views on the
  // CPU, in ms), with "gpu" the GPU time of each frame of each view (timer queries), and the renderer.
  function stats() {
    const gpu = [];
    const mapGpu = [];

    if (hero) {
      hero.gpuTimes(gpu);
    }

    if (map) {
      map.gpuTimes(mapGpu);
    }

    post({ view: 'stats', type: 'stats', ...(loop ? loop.stats() : {}), gpu, mapGpu, renderer: hero ? hero.renderer : map ? map.renderer : flat ? '2d' : null });
  }

  return function receive(message) {
    if (message.type === 'stats') {
      if (debug) {
        stats();
      }
    } else if (message.view === 'map') {
      toMap(message);
    } else {
      toHero(message);
    }
  };
}

if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) {
  const receive = createGraphics(message => self.postMessage(message));

  self.onmessage = event => receive(event.data);
} else {
  window.IntroAIHeroRender = createGraphics;
}
