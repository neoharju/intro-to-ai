// The flock of Week 6 (formations.js): Reynolds' boids, each bird steering by its neighbours only (keep apart,
// fly the same way, stay together) and drawn towards a point that wanders slowly through the box, so that the
// flock stays in view. The swarm that comes out of it is emergent, as in the week's own figure of boids.
//
// The birds live in a space with the proportions of the view's box (aspect: its width over its height), so that
// they fly as fast across as up and down; positions() hands them back in the box of half-size 1. A fixed step of
// 1/60 s keeps the flight the same at any frame rate.
const STEP = 1 / 60;
const SEE = 0.55;
const APART = 0.34;
const FAST = 0.55;
const SLOW = 0.26;

export function createFlock(points, aspect) {
  const count = points.length / 3;
  const position = new Float32Array(count * 3);
  const velocity = new Float32Array(count * 3);
  const steer = new Float32Array(count * 3);
  const depth = 0.8;
  let owed = 0;
  let time = 0;

  for (let i = 0; i < count; i++) {
    position[i * 3] = points[i * 3] * aspect;
    position[i * 3 + 1] = points[i * 3 + 1];
    position[i * 3 + 2] = points[i * 3 + 2] * depth;
    velocity[i * 3] = 0.24 * Math.cos(i * 2.4);
    velocity[i * 3 + 1] = 0.08 * Math.sin(i * 1.7);
    velocity[i * 3 + 2] = 0.12 * Math.sin(i * 2.4);
  }

  function step() {
    const tx = 0.55 * aspect * Math.sin(time / 7.3);
    const ty = 0.32 * Math.sin(time / 5.1 + 1);
    const tz = 0.45 * depth * Math.sin(time / 6.3 + 2);

    for (let i = 0; i < count; i++) {
      const ix = i * 3;
      let ax = 0;
      let ay = 0;
      let az = 0;
      let cx = 0;
      let cy = 0;
      let cz = 0;
      let vx = 0;
      let vy = 0;
      let vz = 0;
      let seen = 0;

      for (let j = 0; j < count; j++) {
        if (j !== i) {
          const jx = j * 3;
          const dx = position[jx] - position[ix];
          const dy = position[jx + 1] - position[ix + 1];
          const dz = position[jx + 2] - position[ix + 2];
          const d2 = dx * dx + dy * dy + dz * dz;

          if (d2 < SEE * SEE) {
            seen += 1;
            cx += dx;
            cy += dy;
            cz += dz;
            vx += velocity[jx];
            vy += velocity[jx + 1];
            vz += velocity[jx + 2];

            if (d2 < APART * APART) {
              const push = (APART - Math.sqrt(d2)) / (APART * Math.max(d2, 1e-4) ** 0.5);

              ax -= dx * push * 2.2;
              ay -= dy * push * 2.2;
              az -= dz * push * 2.2;
            }
          }
        }
      }

      if (seen) {
        ax += cx / seen * 0.16 + (vx / seen - velocity[ix]) * 1.4;
        ay += cy / seen * 0.16 + (vy / seen - velocity[ix + 1]) * 1.4;
        az += cz / seen * 0.16 + (vz / seen - velocity[ix + 2]) * 1.4;
      }

      // The wandering point, and soft walls.
      ax += (tx - position[ix]) * 0.13 - Math.sign(position[ix]) * Math.max(0, Math.abs(position[ix]) - aspect * 0.95) * 4;
      ay += (ty - position[ix + 1]) * 0.13 - Math.sign(position[ix + 1]) * Math.max(0, Math.abs(position[ix + 1]) - 0.9) * 4;
      az += (tz - position[ix + 2]) * 0.13 - Math.sign(position[ix + 2]) * Math.max(0, Math.abs(position[ix + 2]) - depth) * 4;
      steer[ix] = ax;
      steer[ix + 1] = ay;
      steer[ix + 2] = az;
    }

    for (let i = 0; i < count; i++) {
      const ix = i * 3;
      let vx = velocity[ix] + steer[ix] * STEP;
      let vy = velocity[ix + 1] + steer[ix + 1] * STEP;
      let vz = velocity[ix + 2] + steer[ix + 2] * STEP;
      const speed = Math.hypot(vx, vy, vz);
      const limit = speed > FAST ? FAST / speed : speed < SLOW ? SLOW / Math.max(speed, 1e-4) : 1;

      vx *= limit;
      vy *= limit;
      vz *= limit;
      velocity[ix] = vx;
      velocity[ix + 1] = vy;
      velocity[ix + 2] = vz;
      position[ix] += vx * STEP;
      position[ix + 1] += vy * STEP;
      position[ix + 2] += vz * STEP;
    }

    time += STEP;
  }

  return {
    count,
    // Moves the flock on by `seconds` (at most one second's worth of steps after a pause).
    advance(seconds) {
      owed = Math.min(owed + seconds, 1);

      for (; owed >= STEP; owed -= STEP) {
        step();
      }
    },
    // Bird i in the box of half-size 1, into out[offset..offset + 2].
    point(i, out, offset) {
      out[offset] = position[i * 3] / aspect;
      out[offset + 1] = position[i * 3 + 1];
      out[offset + 2] = position[i * 3 + 2] / depth;
    },
  };
}
