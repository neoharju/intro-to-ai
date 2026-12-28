// Work for several threads at once. What a scene has to work out before it can start comes in parts that need nothing of each other
// (the river: its characters and their hair, the trees, the ground, ...), and whoever is free makes the next one: the worker that
// draws, and helpers, workers of the same script (worker.js) that are started for this and stopped when all is there. A part is a
// function that gives plain data, so that it can come from another thread.
//
// Where a helper cannot be started, or does not answer, its part is made here.
//
// And what a scene does not need until later (the rest of the hair, which shows when the reader comes close) one helper makes once the
// game is there, so that the one that draws never has to stop for it.
const MOST = 4;
// How long (ms) the last helpers are waited for.
const PATIENCE = 6000;

// The buffers of all arrays in some data: they are handed over, not copied.
function buffersOf(one, found = new Set()) {
  if (ArrayBuffer.isView(one)) {
    found.add(one.buffer);
  } else if (one && typeof one === 'object') {
    Object.values(one).forEach(each => buffersOf(each, found));
  }

  return found;
}

// `parts`: a map from names to functions, the longest first; `start`: starts a helper, which is sent { type: 'part', scene, name }.
// Returns what came of them, by their names.
export async function share(scene, parts, start) {
  const left = [...parts.keys()];
  const made = new Map();
  const helpers = [];
  // (One of the processor's threads is the page's, and one draws for the browser.)
  const hands = Math.max(0, Math.min(MOST, left.length - 1, (navigator.hardwareConcurrency || 1) - 2));
  const here = name => parts.get(name)();

  async function take(make) {
    while (left.length) {
      const name = left.shift();

      made.set(name, await make(name));
    }
  }

  async function hire() {
    const helper = start();

    helpers.push(helper);
    await take(name => new Promise((resolve, reject) => {
      helper.onmessage = ({ data }) => (data.error ? reject(new Error(data.error)) : resolve(data.made));
      helper.onerror = event => {
        event.preventDefault();
        reject(new Error(event.message));
      };
      helper.postMessage({ type: 'part', scene, name });
    }));
  }

  try {
    const helped = Array.from({ length: hands }, () => hire().catch(() => {}));

    await take(here);
    await Promise.race([Promise.all(helped), new Promise(resolve => {
      setTimeout(resolve, PATIENCE);
    })]);

    for (const name of parts.keys()) {
      if (!made.has(name)) {
        made.set(name, await here(name));
      }
    }
  } finally {
    helpers.forEach(helper => helper.terminate());
  }

  return Object.fromEntries(made);
}

// Has a helper make what the scene needs later (a map like that of its parts), one thing after the other; `give` gets each by its name.
// Where there is none for it, the scene does without. Returns what stops it.
export function follow(scene, later, start, give) {
  const left = [...later.keys()];
  let helper = null;

  function stop() {
    if (helper) {
      helper.terminate();
      helper = null;
    }
  }

  function next() {
    if (left.length) {
      helper.postMessage({ type: 'part', scene, name: left.shift(), later: true });
    } else {
      stop();
    }
  }

  if ((navigator.hardwareConcurrency || 1) > 2) {
    try {
      helper = start();
      helper.onmessage = ({ data }) => {
        if (data.error) {
          stop();
        } else {
          give(data.name, data.made);
          next();
        }
      };
      helper.onerror = event => {
        event.preventDefault();
        stop();
      };
      next();
    } catch (error) {
      stop();
    }
  }

  return stop;
}

// What a helper does: one of the parts, sent back with `post`.
export async function help(parts, name, post) {
  try {
    const make = parts.get(name);

    if (typeof make !== 'function') {
      throw new Error(`no part ${name}`);
    }

    const made = await make();

    post({ name, made }, [...buffersOf(made)]);
  } catch (error) {
    post({ name, error: error.message || 'failed' });
  }
}
