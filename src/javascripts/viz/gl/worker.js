// The worker of a page's 3D figures (javascripts/gl/worker.js, a module worker started by host.js when the first
// 3D figure of a page is about to be built). Every 3D figure of the page draws here, each on the canvas that the
// page handed over (an OffscreenCanvas) with a WebGL 2 context of its own, so that the figures move and answer
// whatever the page is busy with. One loop of animation frames draws every figure that needs a frame.
//
// The same module runs on the page in a browser whose workers cannot draw (host.js imports it and calls
// createRuntime): then the figures are drawn on the page's own thread, with the same code.
//
// The scene of each figure is a module of its own (scenes/*.js), loaded when its figure is built. A scene that needs
// more than its code (the river: its models) exports load(), and gets what comes of it when it is made. Messages:
//
//   to here:   create { id, canvas, scene, width, height, ratio, colors, dark, still, font, init, debug },
//              resize { id, width, height, ratio }, visible { id, visible }, theme { id, colors, dark },
//              motion { id, still }, input { id, kind, x, y, ... }, scene { id, message }, debug { id, action },
//              dispose { id }
//   from here: ready { id } (the first frame is drawn), fail { id, reason } (no WebGL 2 here, or it broke: the
//              page falls back), scene { id, message } (the figure's read-outs), debug { id, report }
import { createEngine } from './engine';
import { createAtlas } from './text';

const SCENES = {
  qlearning: () => import('./scenes/qlearning'),
  boids: () => import('./scenes/boids'),
  mlp: () => import('./scenes/mlp'),
  search: () => import('./scenes/search'),
  specgaming: () => import('./scenes/specgaming'),
  logreg: () => import('./scenes/logreg'),
  collapse: () => import('./scenes/collapse'),
  drift: () => import('./scenes/drift'),
  river: () => import('./scenes/river'),
};

export function createRuntime(post) {
  const engines = new Map();
  // The same engines in an array, for the frame loop (no iterator a frame).
  const list = [];
  let atlas = null;
  let frameId = 0;
  const nextFrame = typeof requestAnimationFrame === 'function'
    ? callback => requestAnimationFrame(callback)
    : callback => setTimeout(() => callback(performance.now()), 1000 / 60);

  function schedule() {
    if (frameId) {
      return;
    }

    for (let i = 0; i < list.length; i++) {
      if (list[i].wants()) {
        frameId = nextFrame(tick);
        return;
      }
    }
  }

  function tick(now) {
    frameId = 0;

    for (let i = 0; i < list.length; i++) {
      const engine = list[i];

      if (engine.wants() && engine.due(now)) {
        try {
          engine.frame(now);
        } catch (error) {
          fail(engine.id, 'error', error);
        }
      }
    }

    schedule();
  }

  function remove(id) {
    const engine = engines.get(id);

    if (engine) {
      engines.delete(id);
      list.splice(list.indexOf(engine), 1);
    }

    return engine;
  }

  // A figure that cannot go on here: the page falls back (to the page's own thread, or to the 2D drawing).
  function fail(id, reason, error) {
    const engine = remove(id);

    if (error) {
      console.warn(`3D figure: ${error.message}`);
    }

    if (engine) {
      try {
        engine.dispose();
      } catch (ignored) {
        // The context is gone already.
      }
    }

    post({ type: 'fail', id, reason });
  }

  async function create(message) {
    const { id } = message;
    let engine = null;

    try {
      engine = createEngine(message.canvas, { ...message, schedule }, post);
    } catch (error) {
      engine = null;
    }

    if (!engine) {
      post({ type: 'fail', id, reason: 'context' });
      return;
    }

    engine.id = id;
    engines.set(id, engine);
    list.push(engine);
    atlas = atlas || createAtlas(message.font);

    try {
      // (A scene may have something to load of its own: its models.)
      const scene = SCENES[message.scene]().then(async module => [module, module.load ? await module.load() : null]);
      const [[module, loaded], glyphs] = await Promise.all([scene, atlas]);

      if (engines.get(id) === engine) {
        await engine.start(module, glyphs, message.init, loaded);
        schedule();
      }
    } catch (error) {
      fail(id, 'error', error);
    }
  }

  return function receive(message) {
    if (message.type === 'create') {
      create(message);
      return;
    }

    if (message.type === 'dispose') {
      const engine = remove(message.id);

      if (engine) {
        engine.dispose();
      }

      return;
    }

    const engine = engines.get(message.id);

    if (engine) {
      try {
        engine.receive(message);
      } catch (error) {
        fail(message.id, 'error', error);
      }

      schedule();
    }
  };
}

if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) {
  const receive = createRuntime(message => self.postMessage(message));

  self.onmessage = event => receive(event.data);
}
