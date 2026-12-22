// Seeded pseudo-random numbers (mulberry32) for the code that also runs in the worker of the 3D figures
// (viz/gl/), which has no DOM: lib.js reads the colour tokens of the page when it is loaded, so a worker cannot
// import it. This is the same generator as createRandom in lib.js, so a figure draws the same "random" data
// whichever of the two it uses.
export function createRandom(seed = 1) {
  let state = seed >>> 0;

  const random = () => {
    state = (state + 0x6D2B79F5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  // Standard normal variate (Box-Muller).
  random.normal = () => {
    const u = 1 - random();
    const v = random();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };

  random.int = n => Math.floor(random() * n);

  return random;
}
