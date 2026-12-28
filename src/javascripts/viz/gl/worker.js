// The worker of a page's 3D figures (javascripts/gl/worker.js, a module worker started by host.js when the first
// 3D figure of a page is about to be built). Every 3D figure of the page draws here, each on the canvas that the
// page handed over (an OffscreenCanvas) with a WebGL 2 context of its own, so that the figures move and answer
// whatever the page is busy with. One loop of animation frames draws every figure that needs a frame.
//
// The same module runs on the page in a browser whose workers cannot draw (host.js imports it and calls
// createRuntime): then the figures are drawn on the page's own thread, with the same code.
//
// The scene of each figure is a module of its own (scenes/*.js), loaded when the page has the figure. A scene that needs
// more than its code (the river: its models) exports `parts`, which are worked out when the reader is near, by several workers
// (crew.js), and gets what comes of them when it is made; with ahead() it names programs that the driver can begin with meanwhile;
// and what it needs only later, `later`, is worked out once the game is there. Messages:
//
//   to here:   prepare { scene, font } (a figure will need them: the reader is not near it yet),
//              create { id, canvas, scene, width, height, ratio, colors, dark, still, resting, font, init, debug, software },
//              resize { id, width, height, ratio }, visible { id, visible }, rest { id, resting }, theme { id, colors, dark },
//              motion { id, still }, input { id, kind, x, y, ... }, scene { id, message }, debug { id, action },
//              dispose { id }; and to a helper, from the worker that started it: part { scene, name, later }
//   from here: ready { id } (there is a picture), lost { id } (its context was lost, and with it the picture:
//              the next one comes with another ready), fail { id, reason, state } (no WebGL 2 here, or it broke: the
//              page falls back, with what the scene had reached), scene { id, message } (the figure's read-outs),
//              debug { id, report }; and from a helper: { name, made } or { name, error }
import { follow, help, share } from './crew';
import { createEngine } from './engine';
import { createAtlas } from './text';

// (A map: the name of a scene comes in a message, and an object would also find what every object has, such as "constructor".)
const SCENES = new Map(Object.entries({
  qlearning: () => import('./scenes/qlearning'),
  boids: () => import('./scenes/boids'),
  mlp: () => import('./scenes/mlp'),
  search: () => import('./scenes/search'),
  specgaming: () => import('./scenes/specgaming'),
  logreg: () => import('./scenes/logreg'),
  collapse: () => import('./scenes/collapse'),
  drift: () => import('./scenes/drift'),
  river: () => import('./scenes/river'),
}));

// Another worker of this script, for a part of the work (crew.js).
const helper = () => new Worker(import.meta.url, { type: 'module' });

async function part({ scene, name, later }, post) {
  const getScene = SCENES.get(scene);

  if (typeof getScene === 'function') {
    const module = await getScene();

    await help(later ? module.later : module.parts, name, post);
  }
}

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

      if (engine.stop) {
        engine.stop();
      }
    }

    return engine;
  }

  // A figure that cannot go on here: the page falls back (to the page's own thread, or to the 2D drawing), and goes on
  // there from what the scene had reached.
  function fail(id, reason, error) {
    const engine = remove(id);
    let state = null;

    // It has failed already, or the page has left it.
    if (!engine) {
      return;
    }

    if (error) {
      console.warn(`3D figure: ${error.message}`);
    }

    try {
      state = engine.state();
    } catch (ignored) {
      // The scene broke halfway through something: what takes over starts anew.
    }

    try {
      engine.dispose();
    } catch (ignored) {
      // The context is gone already.
    }

    post({ type: 'fail', id, reason, state });
  }

  // What a figure needs besides its canvas: its scene's module, with what the scene loads itself if it is made now (by `engine`),
  // and the glyph atlas that all of them share.
  async function load({ scene, font }, engine = null) {
    const getScene = SCENES.get(scene);

    if (typeof getScene !== 'function') {
      throw new Error(`there is no scene “${scene}”`);
    }

    atlas = atlas || createAtlas(font);

    const whole = async module => {
      if (engine) {
        engine.ahead(module);
      }

      return [module, engine && module.parts ? await share(scene, module.parts, helper) : null];
    };

    return Promise.all([getScene().then(whole), atlas]);
  }

  async function create(message) {
    const { id } = message;
    let engine = null;

    try {
      engine = createEngine(message.canvas, { ...message, schedule, fail: (reason, error) => fail(id, reason, error) }, post);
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

    try {
      const [[module, loaded], glyphs] = await load(message, engine);

      if (engines.get(id) === engine) {
        await engine.start(module, glyphs, message.init, loaded);
      }

      if (engines.get(id) === engine && module.later) {
        engine.stop = follow(message.scene, module.later, helper, engine.later);
      }
    } catch (error) {
      fail(id, 'error', error);
    }
  }

  return function receive(message) {
    if (message.type === 'part') {
      part(message, post).catch(error => post({ name: message.name, error: error.message || 'failed' }));
      return;
    }

    if (message.type === 'prepare') {
      // (Whatever does not load here shows when the figure is made.)
      load(message).catch(() => {});
      return;
    }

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
  const receive = createRuntime((message, transfer = []) => self.postMessage(message, transfer));

  self.onmessage = event => receive(event.data);
}
