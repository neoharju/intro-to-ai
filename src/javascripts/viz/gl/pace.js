// Long work, a little at a time. What a scene has to work out before it can start (the trees of the river crossing grow, its
// animals get their coats) is written as generators that yield now and then. unhurried() runs one for a few milliseconds
// and then lets whatever waits have its turn, again and again: the other 3D figures of the page in the worker, or the page
// itself in a browser whose workers cannot draw. atOnce() runs one from end to end.
const TURN = 6;

// The end of the queue: a message to oneself comes after all that waits already (a timer would wait longer than that).
const turn = () => new Promise(resolve => {
  const { port1, port2 } = new MessageChannel();

  port1.onmessage = () => {
    port1.close();
    resolve();
  };
  port2.postMessage(null);
});

export function atOnce(work) {
  let step = work.next();

  while (!step.done) {
    step = work.next();
  }

  return step.value;
}

export async function unhurried(work) {
  let since = performance.now();
  let step = work.next();

  while (!step.done) {
    if (performance.now() - since > TURN) {
      await turn();
      since = performance.now();
    }

    step = work.next();
  }

  return step.value;
}
