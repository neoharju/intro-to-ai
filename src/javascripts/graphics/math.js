// Small numeric helpers of the header and course map renderer: a seeded random number generator, easing, and the
// camera.

export const clamp01 = t => (t < 0 ? 0 : t > 1 ? 1 : t);

export function smooth(from, to, x) {
  const t = clamp01((x - from) / (to - from));

  return t * t * (3 - 2 * t);
}

export const easeOut = t => 1 - (1 - t) ** 3;

// Park-Miller, as the 2D network had: the same formations and the same still picture on every visit.
export function createRandom(seed) {
  let state = seed % 2147483647 || 1;

  return () => {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
}

// A normally distributed number (Box-Muller).
export function gaussian(random) {
  return Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());
}

// The camera, into `out` (a column-major 4 x 4 matrix): an eye at (ex, ey, distance) looking down -z, whose
// frustum is shifted so that it shows the rectangle of the plane z = 0 that the canvas covers (width x height CSS
// px, centred on the origin) exactly, wherever the eye is. Moving the eye then shifts what is in front of the plane
// and what is behind it against each other (parallax) while the plane itself stays in register with the page.
export function camera(out, width, height, ex, ey, distance) {
  const near = 20;
  const far = distance + 4000;
  const sx = 2 * distance / width;
  const sy = 2 * distance / height;
  const ox = -2 * ex / width;
  const oy = -2 * ey / height;
  const depth = -(far + near) / (far - near);

  out.fill(0);
  out[0] = sx;
  out[5] = sy;
  out[8] = ox;
  out[9] = oy;
  out[10] = depth;
  out[11] = -1;
  out[12] = -sx * ex - ox * distance;
  out[13] = -sy * ey - oy * distance;
  out[14] = -depth * distance - 2 * far * near / (far - near);
  out[15] = distance;

  return out;
}
