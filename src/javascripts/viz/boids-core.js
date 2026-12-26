// Reynolds' boids in three dimensions, for the 3D flock of Week 6 (simulated in the worker of the 3D figures,
// viz/gl/scenes/boids.js). The rules are those of the 2D figure (boids.js), with the same constants (boids-rules.js):
// each boid steers by separation, alignment and cohesion with the neighbours within its view radius, at a speed between
// MIN_SPEED and MAX_SPEED, one step every 1/60 s. Two things differ, both for the third dimension: the space is a box
// that the boids turn back from near its walls (a wrap-around space looks like teleporting in 3D), and a boid looks at
// no more than NEIGHBOURS neighbours, so that a flock squeezed into a ball (separation at 0) cannot make a step cost
// the square of the number of boids.
//
// Thousands of boids cannot all compare themselves with each other 60 times a second, so they are sorted into a
// grid of cells as wide as the view radius (a counting sort, every step): a boid's neighbours are in its own cell
// and the 26 around it. Everything is in typed arrays allocated once; a step allocates nothing.
import { MAX_FORCE, MAX_SPEED, MIN_SPEED, SEPARATION_RADIUS } from './boids-rules';
import { createRandom } from './random';

const NEIGHBOURS = 32;
// How far inside the walls the boids start to turn back, and how hard.
const MARGIN = 60;
const CONTAIN = 0.08;

// The 27 cells around a cell, as offsets; a boid starts its search at a different one every step, so that the
// cap on neighbours does not always favour the same side.
const AROUND = [];

for (let z = -1; z <= 1; z++) {
  for (let y = -1; y <= 1; y++) {
    for (let x = -1; x <= 1; x++) {
      AROUND.push(x, y, z);
    }
  }
}

// The force of one rule: the rule asks for a velocity at full speed in the direction (wx, wy, wz); its force is the
// difference to the current velocity (ux, uy, uz), limited to MAX_FORCE, and is added to `force` with `weight`.
function rule(force, wx, wy, wz, ux, uy, uz, weight) {
  const length = Math.sqrt(wx * wx + wy * wy + wz * wz);

  if (!length || !weight) {
    return;
  }

  let ax = (wx / length) * MAX_SPEED - ux;
  let ay = (wy / length) * MAX_SPEED - uy;
  let az = (wz / length) * MAX_SPEED - uz;
  const size = Math.sqrt(ax * ax + ay * ay + az * az);

  if (size > MAX_FORCE) {
    ax *= MAX_FORCE / size;
    ay *= MAX_FORCE / size;
    az *= MAX_FORCE / size;
  }

  force[0] += weight * ax;
  force[1] += weight * ay;
  force[2] += weight * az;
}

// `count` boids in a box of half-extents `size` ([x, y, z], centred on the origin).
export function createFlock(count, size, seed = 4) {
  const random = createRandom(seed);
  const [bx, by, bz] = size;
  const f32 = () => new Float32Array(count);
  const flock = {
    count,
    size,
    weights: { separation: 1, alignment: 1, cohesion: 1 },
    radius: 50,
    // Positions and velocities now and one step ago (for drawing between steps), and the roll of each boid
    // into its turns.
    px: f32(), py: f32(), pz: f32(),
    vx: f32(), vy: f32(), vz: f32(),
    qx: f32(), qy: f32(), qz: f32(),
    bank: f32(),
    polarization: 0,
    steps: 0,
    scatter,
    step,
  };
  const { px, py, pz, vx, vy, vz, qx, qy, qz, bank } = flock;
  // The same, sorted by cell, and the forces.
  const sx = f32(); const sy = f32(); const sz = f32();
  const svx = f32(); const svy = f32(); const svz = f32();
  const fx = f32(); const fy = f32(); const fz = f32();
  const force = new Float64Array(3);
  const cellOf = new Int32Array(count);
  let grid = { cell: 0, nx: 0, ny: 0, nz: 0, start: null };

  // The grid for a view radius: cells as wide as the radius over the box and its margin (boids may stray a little
  // beyond the walls before they turn).
  function gridFor(radius) {
    const cell = Math.max(radius, 8);
    const nx = Math.max(1, Math.ceil((2 * bx + 2 * MARGIN) / cell));
    const ny = Math.max(1, Math.ceil((2 * by + 2 * MARGIN) / cell));
    const nz = Math.max(1, Math.ceil((2 * bz + 2 * MARGIN) / cell));

    return { cell, nx, ny, nz, start: new Int32Array(nx * ny * nz + 1) };
  }

  function scatter() {
    for (let i = 0; i < count; i++) {
      // A direction uniformly on the sphere, a speed between the limits.
      const z = 2 * random() - 1;
      const a = 2 * Math.PI * random();
      const r = Math.sqrt(1 - z * z);
      const speed = MIN_SPEED + (MAX_SPEED - MIN_SPEED) * random();

      px[i] = qx[i] = (2 * random() - 1) * bx;
      py[i] = qy[i] = (2 * random() - 1) * by;
      pz[i] = qz[i] = (2 * random() - 1) * bz;
      vx[i] = r * Math.cos(a) * speed;
      vy[i] = z * speed * 0.5;
      vz[i] = r * Math.sin(a) * speed;
      bank[i] = 0;
    }

    flock.polarization = order();
  }

  // 1 when all boids move in the same direction, near 0 when their directions are random.
  function order() {
    let hx = 0;
    let hy = 0;
    let hz = 0;

    for (let i = 0; i < count; i++) {
      const speed = Math.sqrt(vx[i] * vx[i] + vy[i] * vy[i] + vz[i] * vz[i]) || 1;

      hx += vx[i] / speed;
      hy += vy[i] / speed;
      hz += vz[i] / speed;
    }

    return Math.sqrt(hx * hx + hy * hy + hz * hz) / count;
  }

  // Sorts the boids by cell: grid.start[c] is the first of cell c in the sorted arrays.
  function sort() {
    const { cell, nx, ny, nz, start } = grid;
    const ox = bx + MARGIN;
    const oy = by + MARGIN;
    const oz = bz + MARGIN;

    start.fill(0);

    for (let i = 0; i < count; i++) {
      const cx = Math.min(nx - 1, Math.max(0, Math.floor((px[i] + ox) / cell)));
      const cy = Math.min(ny - 1, Math.max(0, Math.floor((py[i] + oy) / cell)));
      const cz = Math.min(nz - 1, Math.max(0, Math.floor((pz[i] + oz) / cell)));
      const c = cx + nx * (cy + ny * cz);

      cellOf[i] = c;
      start[c + 1] += 1;
    }

    for (let c = 1; c < start.length; c++) {
      start[c] += start[c - 1];
    }

    // Placed from the end of each cell backwards, so that start[c] ends up at the first one.
    for (let i = count - 1; i >= 0; i--) {
      const c = cellOf[i];
      const k = start[c + 1] - 1;

      start[c + 1] = k;
      sx[k] = px[i]; sy[k] = py[i]; sz[k] = pz[i];
      svx[k] = vx[i]; svy[k] = vy[i]; svz[k] = vz[i];
    }

    // start[c + 1] now holds the first of cell c; shift it back by one.
    for (let c = 0; c < start.length - 1; c++) {
      start[c] = start[c + 1];
    }

    start[start.length - 1] = count;
  }

  // The steering force of boid i, into fx, fy, fz.
  function steer(i, first) {
    const { cell, nx, ny, nz, start } = grid;
    const radius = flock.radius;
    const r2 = radius * radius;
    const s2 = Math.min(radius, SEPARATION_RADIUS) ** 2;
    const x = px[i]; const y = py[i]; const z = pz[i];
    const ux = vx[i]; const uy = vy[i]; const uz = vz[i];
    const c = cellOf[i];
    const cx = c % nx;
    const cy = Math.floor(c / nx) % ny;
    const cz = Math.floor(c / (nx * ny));
    let sepX = 0; let sepY = 0; let sepZ = 0;
    let aliX = 0; let aliY = 0; let aliZ = 0;
    let cohX = 0; let cohY = 0; let cohZ = 0;
    let neighbours = 0;

    for (let n = 0; n < 27 && neighbours < NEIGHBOURS; n++) {
      const o = 3 * ((first + n) % 27);
      const gx = cx + AROUND[o];
      const gy = cy + AROUND[o + 1];
      const gz = cz + AROUND[o + 2];

      if (gx < 0 || gy < 0 || gz < 0 || gx >= nx || gy >= ny || gz >= nz) {
        continue;
      }

      const g = gx + nx * (gy + ny * gz);

      for (let k = start[g], end = start[g + 1]; k < end && neighbours < NEIGHBOURS; k++) {
        const dx = sx[k] - x;
        const dy = sy[k] - y;
        const dz = sz[k] - z;
        const d2 = dx * dx + dy * dy + dz * dz;

        // d2 > 0 leaves out the boid itself.
        if (d2 < r2 && d2 > 0) {
          neighbours += 1;
          aliX += svx[k]; aliY += svy[k]; aliZ += svz[k];
          cohX += dx; cohY += dy; cohZ += dz;

          if (d2 < s2) {
            sepX -= dx / d2; sepY -= dy / d2; sepZ -= dz / d2;
          }
        }
      }
    }

    force[0] = 0; force[1] = 0; force[2] = 0;

    if (neighbours) {
      const { separation, alignment, cohesion } = flock.weights;

      rule(force, sepX, sepY, sepZ, ux, uy, uz, separation * 1.5);
      rule(force, aliX, aliY, aliZ, ux, uy, uz, alignment);
      // The centre of the neighbours, relative to the boid (cohX / neighbours, but only the direction counts).
      rule(force, cohX, cohY, cohZ, ux, uy, uz, cohesion);
    }

    // The walls of the box: a push back that grows from the margin inwards.
    fx[i] = force[0] + wall(x, bx);
    fy[i] = force[1] + wall(y, by);
    fz[i] = force[2] + wall(z, bz);
  }

  function wall(p, half) {
    const inner = half - MARGIN;

    if (p > inner) {
      return -CONTAIN * Math.min(2, (p - inner) / MARGIN);
    }

    if (p < -inner) {
      return CONTAIN * Math.min(2, (-inner - p) / MARGIN);
    }

    return 0;
  }

  function step() {
    if (grid.cell !== Math.max(flock.radius, 8)) {
      grid = gridFor(flock.radius);
    }

    sort();

    const first = flock.steps % 27;

    for (let i = 0; i < count; i++) {
      steer(i, (first + i) % 27);
    }

    for (let i = 0; i < count; i++) {
      let ux = vx[i] + fx[i];
      let uy = vy[i] + fy[i];
      let uz = vz[i] + fz[i];
      const speed = Math.sqrt(ux * ux + uy * uy + uz * uz) || 1;
      const clamped = Math.min(MAX_SPEED, Math.max(MIN_SPEED, speed));

      ux = (ux / speed) * clamped; uy = (uy / speed) * clamped; uz = (uz / speed) * clamped;

      // The roll into a turn follows the sideways part of the force (to the boid's right is positive).
      const rx = -uz / clamped;
      const rz = ux / clamped;
      const side = (fx[i] * rx + fz[i] * rz) / MAX_FORCE;

      bank[i] += (Math.max(-1.1, Math.min(1.1, side * 0.9)) - bank[i]) * 0.12;
      qx[i] = px[i]; qy[i] = py[i]; qz[i] = pz[i];
      vx[i] = ux; vy[i] = uy; vz[i] = uz;
      px[i] += ux; py[i] += uy; pz[i] += uz;
    }

    flock.polarization = order();
    flock.steps += 1;
  }

  scatter();

  return flock;
}
