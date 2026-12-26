// Dead reckoning in 3D (Week 6): six small rovers, given the same commands, drive the planned polygon across a lab
// floor marked out in sides (50 cm each), the plan laid on it as floor tape and the start painted as a target. Their
// wheels roll with the distance they drive, their headlights glow, and each leaves its trail; the lead rover's trail
// changes colour from blue through amber to red as it drifts away from the plan, so the growth of the error can be
// read along it. A ghost of the lead rover, a translucent hologram, drives where the robot believes it is (on the
// plan, for it knows only the commands it gave), and a line from the ghost to the rover, labelled in centimetres, is
// its error now. An ellipse on the floor holds the six: two standard deviations of their scatter along its principal
// axes, it grows with every side driven blind and snaps tight when a position fix pulls them back (the lead rover's
// beacon flares and a ring runs over the floor at each fix, with a line to the corner it aims for, and the ghost jumps
// to where the rover really is). When the drive is over, the ghost is home, and a red line joins where each rover
// stopped to the start, where every lap should have ended.
//
// The drives themselves are computed on the page (drift-core.js, the code of the 2D figure), which needs their
// misses for its read-outs; the scene drives them, side by side, at the speed of the 2D figure.
//
// The scene is made with { drive }, the drive of the moment, which goes on from where another scene had come with it
// (state), if this one takes its place.
// Messages from the figure: drive { id, runs, fixEvery, animate } (id: its number, 1, 2, ...).
// To the figure: done { id } (the drive is over: the read-outs can show its numbers).
import { createFigure } from '../figures';
import { quad, roundedBox, sphere } from '../geometry';
import { createMesh, drawMesh } from '../gpu';
import { createLines } from '../lines';
import { linearRgb, srgbRgb } from '../math';
import { lathe, merge, torus, tube } from '../shapes';

const SIDES = 18;
// World units per side of the polygon (a side is 50 cm in the figure's read-out).
const S = 0.5;
// Sides driven per second (as in the 2D figure).
const SPEED = 7;
const RUNS = 6;
const APOTHEM = 1 / (2 * Math.tan(Math.PI / SIDES));
const RADIUS = 1 / (2 * Math.sin(Math.PI / SIDES));
// Half the width of the floor that the camera frames, in world units.
const EXTENT = (RADIUS + 1.2) * S;
// How long a rover takes to turn at a corner, as a share of a side, and a fix's flash, in seconds.
const TURN = 0.18;
const FLASH = 0.8;
const MAX_STEPS = SIDES * 5;
const LINES = 1400;
// The stops of the lead trail's colours (blue, aqua, amber, red), in sides from the plan.
const RAMP = [0, 0.25, 0.6, 1];
const WHEEL = 0.034;
// The rovers are drawn larger than life (a toy's proportions), so that they read at the size of the floor.
const ROVER_SIZE = 1.45;

const worldX = x => (x - 0.5) * S;
const worldZ = y => -(y - APOTHEM) * S;

// The corners of the plan on the floor (drift-core.js plannedCorners, in world units), made once.
const PLAN = new Float32Array((SIDES + 1) * 2);

for (let i = 0, x = 0, y = 0; i <= SIDES; i++) {
  PLAN[2 * i] = worldX(x);
  PLAN[2 * i + 1] = worldZ(y);
  x += Math.cos((i * 2 * Math.PI) / SIDES);
  y += Math.sin((i * 2 * Math.PI) / SIDES);
}

export function camera() {
  const e = EXTENT;

  return {
    target: [0, 0, 0.05 * e],
    points: [[-e, 0, -e], [e, 0, -e], [-e, 0, e], [e, 0, e], [0, 0.35, 0]],
    margin: 0.96,
    azimuth: 0,
    elevation: 1.05,
    minElevation: 0.3,
    sway: 0.12,
    period: 38,
  };
}

// A toy rover, 17 cm long, facing +x: a rounded chassis with a cover and bumpers, four chunky wheels (tyre and hub,
// with a mark on the hub so that their rolling shows), headlights, and a beacon on a mast. Joints 1-4: the wheels
// (they roll about z). Materials: 0 paint, 1 rubber and trim, 2 hub, 3 headlights, 4 beacon.
const WHEELS = [[0.05, 0.063], [0.05, -0.063], [-0.05, 0.063], [-0.05, -0.063]];

function roverMesh() {
  const tyre = torus(0.022, 0.012, 24, 10);
  const hub = lathe([[0, -0.009], [0.017, -0.009], [0.017, 0.009], [0, 0.009]], 20, 0.5);
  const parts = [
    [roundedBox(0.075, 0.024, 0.048, 0.02, 4), { at: [0, 0.056, 0] }, [0, 0]],
    [roundedBox(0.05, 0.014, 0.038, 0.012, 3), { at: [-0.012, 0.086, 0] }, [0, 0]],
    [roundedBox(0.01, 0.012, 0.05, 0.008, 2), { at: [0.079, 0.046, 0] }, [0, 1]],
    [roundedBox(0.01, 0.012, 0.05, 0.008, 2), { at: [-0.079, 0.046, 0] }, [0, 1]],
    [sphere(1, 12, 8), { at: [0.081, 0.06, 0.028], scale: 0.0085 }, [0, 3]],
    [sphere(1, 12, 8), { at: [0.081, 0.06, -0.028], scale: 0.0085 }, [0, 3]],
    [tube([[-0.03, 0.095, 0], [-0.03, 0.148, 0]], [0.004, 0.0035], 8), {}, [0, 1]],
    [sphere(1, 14, 10), { at: [-0.03, 0.155, 0], scale: 0.012 }, [0, 4]],
  ];

  WHEELS.forEach(([x, z], k) => {
    const joint = k + 1;
    const out = Math.sign(z);

    parts.push(
      [tyre, { at: [x, WHEEL, z], turn: [Math.PI / 2, 0, 0] }, [joint, 1]],
      [hub, { at: [x, WHEEL, z], turn: [Math.PI / 2, 0, 0] }, [joint, 2]],
      [roundedBox(0.004, 0.009, 0.002, 0.0015, 1), { at: [x, WHEEL + 0.008, z + out * 0.0095] }, [joint, 0]],
    );
  });

  return merge(parts);
}

// An ellipse painted or projected on the floor (a circle when its axes are equal): a soft fill, rings, and a bright
// edge, blended over it.
const DECAL_VERTEX = `
layout(location = 0) in vec3 aPosition;
uniform vec3 uCentre;  // x, z, and the height above the floor
uniform vec4 uAxes;    // its semi-axes, (x, z) and (x, z)
out vec2 vLocal;

void main() {
  vLocal = aPosition.xz * 1.15;

  vec2 p = uCentre.xy + vLocal.x * uAxes.xy + vLocal.y * uAxes.zw;

  gl_Position = uViewProj * vec4(p.x, uCentre.z, p.y, 1.0);
}
`;

const DECAL_FRAGMENT = `
in vec2 vLocal;
uniform vec4 uColor;
uniform vec4 uStyle;   // fill, edge, rings, glow

void main() {
  float r = length(vLocal);
  float w = fwidth(r) * 1.2;
  float inside = 1.0 - smoothstep(1.0 - w, 1.0 + w, r);
  float edge = (1.0 - smoothstep(0.0, 0.04 + w, abs(r - 0.98))) * uStyle.y;
  float rings = 0.0;

  if (uStyle.z > 0.0) {
    float f = fract(r * uStyle.z);

    rings = (1.0 - smoothstep(0.0, 0.08 + w * uStyle.z, abs(f - 0.5) * 2.0 - 0.75)) * inside;
  }

  float fill = inside * uStyle.x * (0.6 + 0.4 * r * r);
  float alpha = clamp(fill + edge + rings * 0.8, 0.0, 1.0) * uColor.a;

  if (alpha < 0.003) {
    discard;
  }

  writeColor(uColor.rgb * (1.0 + uStyle.w), alpha);
}
`;

export default function createDriftScene(engine, init) {
  const { gl } = engine;
  const roverGeometry = roverMesh();
  const rovers = Array.from({ length: RUNS }, () => createFigure(engine, roverGeometry));
  const ghost = createFigure(engine, roverGeometry);

  // Each wheel rolls about its own axle (along z, through its hub).
  [...rovers, ghost].forEach(figure => WHEELS.forEach(([x, z], k) => figure.joint(k + 1, x, WHEEL, z, 0, 0, 1, 0)));
  const lines = createLines(engine, LINES);
  const labels = engine.text.batch(8);
  // The lead rover's error, flat on the screen beside the line from the ghost to the rover (so that no rover hides
  // it): where, and how many centimetres.
  const errorText = engine.text.batch(12);
  const errorDraw = { world: false, screenWidth: 1, screenHeight: 1, halo: new Float32Array(4), haloWidth: 0.2 };
  const error = { x: 0, z: 0, cm: 0, shown: false, color: new Float32Array(3) };
  const labelDraw = { world: true, right: new Float32Array([1, 0, 0]), up: new Float32Array([0, 0, -1]), halo: new Float32Array(4), haloWidth: 0 };
  // The paths on the floor (x and z of every point of every run), the distance driven to each point, and the colour
  // of each side of the lead rover's trail (by how far it is from the plan).
  const paths = Array.from({ length: RUNS }, () => new Float32Array((MAX_STEPS + 1) * 2));
  const driven = Array.from({ length: RUNS }, () => new Float32Array(MAX_STEPS + 1));
  // Where the lead rover believes it is as it leaves each corner: the plan's corner, except where a fix has just told
  // it the truth.
  const believed = new Float32Array((MAX_STEPS + 1) * 2);
  const leadColors = new Float32Array(MAX_STEPS * 3);
  // The lead rover's fixes: when each happened (seconds into the drive), where it was and the corner it aimed at.
  const flashes = [];
  // The decals: their centres (x, z, height) and semi-axes.
  const decal = {
    start: { centre: new Float32Array([worldX(0), worldZ(0), 0.002]), axes: new Float32Array([0.17, 0, 0, 0.17]) },
    spread: { centre: new Float32Array(3), axes: new Float32Array(4) },
    ring: { centre: new Float32Array(3), axes: new Float32Array(4), alpha: 0 },
  };
  const belief = { x: worldX(0), z: worldZ(0), yaw: 0 };
  const c = {};
  const pose = { x: worldX(0), z: worldZ(0), yaw: 0, distance: 0 };
  const xs = new Float32Array(RUNS);
  const zs = new Float32Array(RUNS);
  // The drive: its number, how many sides it has and how many of them are driven, the seconds since it began (for the fixes),
  // whether it is under way, and whether the page has been told of its end.
  let number = 0;
  let steps = 0;
  let progress = 0;
  let clock = 0;
  let driving = false;
  let told = true;
  let changed = true;
  let gpu = null;

  engine.floor.height = 0;
  engine.floor.footprint = [0, 0, EXTENT * 0.8, EXTENT * 0.8];
  engine.floor.contact = 0.15;
  engine.floor.reach = 0.2;
  engine.floor.pool = EXTENT * 1.4;
  engine.floor.shadowReach = 0.6;
  engine.bounds.center = [0, 0.1, 0];
  engine.bounds.radius = EXTENT * 1.5;

  // The colour of each side of the lead rover's trail: its error as it reaches the side's end, how far it is from
  // where it believes it is (the plan's corner: a fix there tells it the truth only on arrival); blue with none, aqua
  // at a quarter of a side, amber beyond half a side and red at a side or more.
  function colourLead() {
    if (!steps || !c.blue) {
      return;
    }

    for (let i = 0; i < steps; i++) {
      const corner = (i + 1) % SIDES;
      const off = Math.hypot(paths[0][2 * i + 2] - PLAN[2 * corner], paths[0][2 * i + 3] - PLAN[2 * corner + 1]) / S;
      const t = Math.min(1, off);
      let j = 0;

      while (j < 2 && t > RAMP[j + 1]) {
        j += 1;
      }

      const f = (t - RAMP[j]) / (RAMP[j + 1] - RAMP[j]);
      const e = f * f * (3 - 2 * f);
      const from = c.ramp[j];
      const to = c.ramp[j + 1];

      for (let k = 0; k < 3; k++) {
        leadColors[i * 3 + k] = from[k] + (to[k] - from[k]) * e;
      }
    }
  }

  function theme() {
    const { colors, dark } = engine;
    const lin = hex => linearRgb(hex, []);
    const surface = lin(colors.surface3);

    c.blue = lin(colors.blue);
    c.red = lin(colors.red);
    c.aqua = lin(colors.aqua);
    c.amber = lin(colors.yellow);
    c.grid = lin(dark ? colors.axis : colors.grid);
    // (The quieter colour of labels would come out too pale on the floor, in the scene's light.)
    c.label = lin(colors.text);
    // The tape on the floor: cream on the dark floor, a dark grey on the light one.
    c.tape = dark ? [0.72, 0.66, 0.5] : [0.16, 0.15, 0.13];
    c.others = c.blue.map((v, i) => v * 0.5 + surface[i] * 0.5);
    c.ramp = [c.blue, c.aqua, c.amber, c.red];

    rovers.forEach((figure, k) => {
      figure.material(0, { color: k === 0 ? c.blue : c.others, roughness: 0.32 });
      figure.material(1, { color: lin('#1c1f26'), roughness: 0.7 });
      figure.material(2, { color: lin('#c9ced6'), roughness: 0.3, metalness: 1 });
      figure.material(3, { color: [1, 0.92, 0.75], roughness: 0.2, glow: k === 0 ? 5 : 2.5 });
      figure.material(4, { color: c.aqua, roughness: 0.2, glow: 0.6 });
      figure.rim.set(dark ? [0.05, 0.08, 0.16] : [0, 0, 0]);
    });

    // The ghost: a hologram in aqua, glowing faintly.
    for (let i = 0; i < 5; i++) {
      ghost.material(i, { color: c.aqua.map(v => v * (i === 0 ? 1 : 0.7)), roughness: 0.3, glow: i === 3 ? 2 : dark ? 0.5 : 0.2 });
    }

    ghost.rim.set(c.aqua.map(v => v * (dark ? 0.8 : 0.5)));

    linearRgb(dark ? colors.surface : colors.surface2, labelDraw.halo);
    labelDraw.halo[3] = 0.9;
    srgbRgb(dark ? colors.surface : colors.surface2, errorDraw.halo);
    errorDraw.halo[3] = 0.92;
    srgbRgb(colors.aqua, error.color);

    // (On the light floor this green is too pale for text, 2.6:1 where 4.5:1 is needed. At two thirds of its strength it has 5.3:1.)
    if (!dark) {
      error.color.forEach((v, i) => { error.color[i] = v * 0.68; });
    }

    engine.fog = dark ? 0.02 : 0;
    colourLead();
    changed = true;
  }

  // Where rover k is at `p` sides into the drive, which way it faces (turning at the start of each side), and how far
  // it has driven (for its wheels).
  function poseAt(k, p) {
    const path = paths[k];
    const i = Math.min(steps - 1, Math.floor(p));
    const u = Math.min(1, p - i);
    const x0 = path[2 * i];
    const z0 = path[2 * i + 1];
    const dx = path[2 * i + 2] - x0;
    const dz = path[2 * i + 3] - z0;
    let yaw = Math.atan2(-dz, dx);

    if (i > 0 && u < TURN) {
      const before = Math.atan2(-(z0 - path[2 * i - 1]), x0 - path[2 * i - 2]);
      let turn = yaw - before;

      turn -= 2 * Math.PI * Math.round(turn / (2 * Math.PI));

      const t = u / TURN;

      yaw = before + turn * t * t * (3 - 2 * t);
    }

    pose.x = x0 + dx * u;
    pose.z = z0 + dz * u;
    pose.yaw = yaw;
    pose.distance = driven[k][i] + (driven[k][i + 1] - driven[k][i]) * u;

    return pose;
  }

  // Where the lead rover believes it is at `p` sides into the drive, and which way it believes it faces: from where
  // it believed it was at the side's start (where it really was, after a fix) to the plan's next corner, which it
  // believes it reaches.
  function beliefAt(p) {
    const i = Math.min(steps - 1, Math.floor(p));
    const u = Math.min(1, p - i);
    const corner = (i + 1) % SIDES;
    const x0 = believed[2 * i];
    const z0 = believed[2 * i + 1];
    const dx = PLAN[2 * corner] - x0;
    const dz = PLAN[2 * corner + 1] - z0;

    belief.x = x0 + dx * u;
    belief.z = z0 + dz * u;
    belief.yaw = Math.atan2(-dz, dx);

    return belief;
  }

  // Dashes of a line from (x0, z0) to (x1, z1): `on` of every `period` world units.
  function dashed(k, x0, z0, x1, z1, period, on, width, color, alpha, y = 0.004) {
    const length = Math.hypot(x1 - x0, z1 - z0);
    const count = Math.max(1, Math.floor(length / period));
    let n = k;

    for (let d = 0; d < count && n < LINES; d++) {
      const a = d / count;
      const b = Math.min(1, a + on / count);

      lines.set(n++, x0 + (x1 - x0) * a, y, z0 + (z1 - z0) * a, x0 + (x1 - x0) * b, y, z0 + (z1 - z0) * b,
        width, color[0], color[1], color[2], alpha);
    }

    return n;
  }

  // The latest fix that is still flashing, or -1.
  function flashing() {
    let latest = -1;

    for (let f = 0; f < flashes.length; f++) {
      const age = (clock - flashes[f].time) / FLASH;

      if (age >= 0 && age < 1) {
        latest = f;
      }
    }

    return latest;
  }

  function write() {
    const dark = engine.dark;
    const done = progress >= steps;
    const shown = Math.min(steps, Math.floor(progress));
    const flash = flashing();
    let n = 0;

    // The floor's tiles, a seam every side, fading towards the edge.
    for (let g = -Math.floor(EXTENT / S); g <= Math.floor(EXTENT / S); g++) {
      const alpha = (dark ? 0.3 : 0.42) * (1 - Math.abs(g * S) / (EXTENT * 1.15));

      lines.set(n++, g * S, 0.001, -EXTENT, g * S, 0.001, EXTENT, 1, c.grid[0], c.grid[1], c.grid[2], alpha);
      lines.set(n++, -EXTENT, 0.001, g * S, EXTENT, 0.001, g * S, 1, c.grid[0], c.grid[1], c.grid[2], alpha);
    }

    // The rovers' places now (their trails end there).
    for (let k = 0; k < RUNS; k++) {
      const p = steps ? poseAt(k, Math.min(progress, steps)) : pose;
      const figure = rovers[k];

      figure.place(p.x, 0, p.z, p.yaw);
      figure.scale(ROVER_SIZE, ROVER_SIZE, ROVER_SIZE);

      for (let w = 1; w <= 4; w++) {
        figure.angle(w, -p.distance / (WHEEL * ROVER_SIZE));
      }

      xs[k] = p.x;
      zs[k] = p.z;
    }

    // The trails as far as each rover has come: the others faint, the lead one coloured by its error, with a glow.
    if (steps) {
      for (let k = RUNS - 1; k >= 0; k--) {
        const path = paths[k];
        const width = k === 0 ? 3.2 : 1.6;
        const alpha = k === 0 ? 1 : dark ? 0.42 : 0.5;
        const last = done ? steps : shown + 1;

        for (let i = 0; i < last && n < LINES - 3; i++) {
          const x1 = i < shown || done ? path[2 * i + 2] : xs[k];
          const z1 = i < shown || done ? path[2 * i + 3] : zs[k];

          if (k === 0) {
            const r = leadColors[i * 3];
            const g = leadColors[i * 3 + 1];
            const b = leadColors[i * 3 + 2];

            lines.set(n++, path[2 * i], 0.005, path[2 * i + 1], x1, 0.005, z1, 11, r, g, b, dark ? 0.24 : 0.16);
            lines.set(n++, path[2 * i], 0.006, path[2 * i + 1], x1, 0.006, z1, width, r, g, b, alpha);
          } else {
            lines.set(n++, path[2 * i], 0.006, path[2 * i + 1], x1, 0.006, z1, width, c.others[0], c.others[1], c.others[2], alpha);
          }
        }
      }
    }

    // The plan, as tape on the floor, over the trails: the path that every rover was told to drive.
    for (let i = 0; i < SIDES; i++) {
      n = dashed(n, PLAN[2 * i], PLAN[2 * i + 1], PLAN[2 * i + 2], PLAN[2 * i + 3], S / 3, 0.62, 4, c.tape, dark ? 0.55 : 0.45, 0.009);
    }

    // The lead rover's latest fix: a beam up from where it was, and a dashed line to the corner it aimed at.
    if (flash >= 0) {
      const f = flashes[flash];
      const age = (clock - f.time) / FLASH;
      const alpha = (1 - age) * (1 - age);

      lines.set(n++, f.x, 0.01, f.z, f.x, 0.65 * (0.4 + 0.6 * Math.min(1, age * 4)), f.z, 3, c.aqua[0], c.aqua[1], c.aqua[2], alpha);
      n = dashed(n, f.x, f.z, f.tx, f.tz, 0.06, 0.6, 1.8, c.aqua, alpha * 0.9, 0.01);

      const r = 0.08 + age * 0.55;

      decal.ring.centre[0] = f.x;
      decal.ring.centre[1] = f.z;
      decal.ring.centre[2] = 0.004;
      decal.ring.axes[0] = r;
      decal.ring.axes[3] = r;
      decal.ring.alpha = alpha;
    } else {
      decal.ring.alpha = 0;
    }

    // The ghost, where the lead rover believes it is, and its error: a line from the ghost to the rover, with its
    // length in centimetres (a side is 50 cm).
    labels.clear();
    labels.text('start', worldX(0), 0.004, worldZ(0) + 0.3, 0.11, c.label, 0.5, -0.36, 1);

    if (steps) {
      const b = beliefAt(Math.min(progress, steps));
      const gap = Math.hypot(xs[0] - b.x, zs[0] - b.z);

      ghost.place(b.x, 0, b.z, b.yaw);
      ghost.scale(ROVER_SIZE, ROVER_SIZE, ROVER_SIZE);

      for (let w = 1; w <= 4; w++) {
        ghost.angle(w, -(Math.min(progress, steps) * S) / (WHEEL * ROVER_SIZE));
      }

      error.shown = gap > 0.012;

      if (error.shown) {
        n = dashed(n, b.x, b.z, xs[0], zs[0], 0.035, 0.55, 1.6, c.aqua, dark ? 0.9 : 0.8, 0.012);
        error.x = (b.x + xs[0]) / 2;
        error.z = (b.z + zs[0]) / 2;
        error.cm = Math.round((gap / S) * 50);
      }
    } else {
      error.shown = false;
    }

    // At the end, the misses: a red line from where each rover stopped back to the start.
    if (done && steps) {
      for (let k = 0; k < RUNS; k++) {
        n = dashed(n, paths[k][2 * steps], paths[k][2 * steps + 1], worldX(0), worldZ(0), 0.08, 0.6, k === 0 ? 2.4 : 1.6,
          c.red, k === 0 ? 0.95 : 0.6, 0.011);
      }
    }

    lines.count = n;

    // The lead rover's beacon blinks while it drives and flares at a fix.
    const flare = flash >= 0 ? 6 * (1 - (clock - flashes[flash].time) / FLASH) : 0;

    rovers[0].setGlow(4, 0.6 + flare + (driving ? 0.5 * Math.max(0, Math.sin(clock * 9)) : 0));

    // The spread of the six: an ellipse round their mean, along the principal axes of their scatter (the eigenvectors
    // of its covariance), two standard deviations long, and never smaller than a rover.
    let mx = 0;
    let mz = 0;
    let sxx = 0;
    let szz = 0;
    let sxz = 0;

    for (let k = 0; k < RUNS; k++) {
      mx += xs[k] / RUNS;
      mz += zs[k] / RUNS;
    }

    for (let k = 0; k < RUNS; k++) {
      const dx = xs[k] - mx;
      const dz = zs[k] - mz;

      sxx += (dx * dx) / RUNS;
      szz += (dz * dz) / RUNS;
      sxz += (dx * dz) / RUNS;
    }

    const mean = (sxx + szz) / 2;
    const spread = Math.hypot((sxx - szz) / 2, sxz);
    const angle = 0.5 * Math.atan2(2 * sxz, sxx - szz);
    const major = 2 * Math.sqrt(mean + spread) + 0.16;
    const minor = 2 * Math.sqrt(Math.max(0, mean - spread)) + 0.16;
    const axes = decal.spread.axes;

    decal.spread.centre[0] = mx;
    decal.spread.centre[1] = mz;
    decal.spread.centre[2] = 0.003;
    axes[0] = Math.cos(angle) * major;
    axes[1] = Math.sin(angle) * major;
    axes[2] = -Math.sin(angle) * minor;
    axes[3] = Math.cos(angle) * minor;
    changed = true;
  }

  function drawDecal(entry, { centre, axes }, color, alpha, fill, edge, rings, glow) {
    const u = entry.uniforms;

    gl.uniform3fv(u.uCentre, centre);
    gl.uniform4fv(u.uAxes, axes);
    gl.uniform4f(u.uColor, color[0], color[1], color[2], alpha);
    gl.uniform4f(u.uStyle, fill, edge, rings, glow);
    drawMesh(gl, gpu.decal);
  }

  // Sets off on a drive, `from` so many sides on, or shows its end.
  function drive({ id, runs, fixEvery, animate }, from = 0) {
    steps = Math.min(MAX_STEPS, runs[0].length - 1);
    runs.slice(0, RUNS).forEach((run, k) => {
      driven[k][0] = 0;

      for (let i = 0; i <= steps; i++) {
        paths[k][2 * i] = worldX(run[i][0]);
        paths[k][2 * i + 1] = worldZ(run[i][1]);

        if (i > 0) {
          driven[k][i] = driven[k][i - 1]
            + Math.hypot(paths[k][2 * i] - paths[k][2 * i - 2], paths[k][2 * i + 1] - paths[k][2 * i - 1]);
        }
      }
    });
    // Where the lead rover believes it is: on the plan, except at a fix (drift-core.js measures at the corners i > 0
    // with i % fixEvery === 0), where it knows where it really is.
    for (let i = 0; i <= steps; i++) {
      const fixed = fixEvery > 0 && i > 0 && i < steps && i % fixEvery === 0;
      const corner = i % SIDES;

      believed[2 * i] = fixed ? paths[0][2 * i] : PLAN[2 * corner];
      believed[2 * i + 1] = fixed ? paths[0][2 * i + 1] : PLAN[2 * corner + 1];
    }

    colourLead();
    flashes.length = 0;

    // The lead rover's fixes, in the order it reaches them: drift-core.js measures at the corners i > 0 with
    // i % fixEvery === 0, then aims at the corner of the plan where it should be next.
    if (fixEvery > 0) {
      for (let i = fixEvery; i < steps; i += fixEvery) {
        const corner = (i % SIDES) + 1;

        flashes.push({ time: i / SPEED, x: paths[0][2 * i], z: paths[0][2 * i + 1], tx: PLAN[2 * corner], tz: PLAN[2 * corner + 1] });
      }
    }

    number = id;
    driving = animate && !engine.still;
    progress = driving ? Math.min(from, steps) : steps;
    clock = driving ? progress / SPEED : Infinity;
    told = false;
    write();
    engine.shadowsMoved();

    if (!driving) {
      told = true;
      engine.send({ type: 'done', id });
    }
  }

  // The page's drive of the moment, from where the scene had come with it that this one takes the place of, if there was one.
  const { drive: first, state: reached } = init;

  theme();
  drive(first, reached && reached.id === first.id ? reached.progress : 0);

  return {
    drawsFloor: true,
    gpu() {
      rovers.forEach(figure => figure.gpu());
      ghost.gpu();
      lines.gpu();
      gpu = {
        decal: createMesh(gl, quad()),
        decalProgram: engine.program({ vertex: DECAL_VERTEX, fragment: DECAL_FRAGMENT }),
      };
      changed = true;
    },
    theme() {
      theme();
      write();
    },
    message(message) {
      // (What the page said before this scene was made, it was made with.)
      if (message.type === 'drive' && !(message.id <= number)) {
        drive(message);
      }
    },
    motion() {
      // Reduced motion during a drive, or while its last fix still flares: show its end at once.
      if (engine.still) {
        driving = false;
        progress = steps;
        clock = Infinity;
        write();
        engine.shadowsMoved();
      }
    },
    update(dt) {
      const lit = flashes.length > 0 && clock - flashes[flashes.length - 1].time < FLASH;

      if (driving) {
        progress = Math.min(steps, progress + dt * SPEED);
        clock += dt;
        driving = progress < steps;
        write();
        engine.shadowsMoved();
      } else if (lit) {
        clock += dt;
        write();
      }

      if (!driving && !told) {
        told = true;
        engine.send({ type: 'done', id: number });
      }

      const moving = changed;

      changed = false;

      return driving || moving || lit;
    },
    draw(pass) {
      for (let k = RUNS - 1; k >= 0; k--) {
        rovers[k].draw(pass);
      }

      if (pass === 'shadow' || !gpu) {
        return;
      }

      engine.drawFloor();

      // The decals on the floor, blended: the start's target, the spread of the six, and the ring of a fix.
      const entry = gpu.decalProgram.color;

      gl.useProgram(entry.program);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.depthMask(false);
      gl.disable(gl.CULL_FACE);
      drawDecal(entry, decal.start, c.red, engine.dark ? 0.9 : 0.75, 0.12, 0.9, 3, engine.dark ? 0.6 : 0);

      if (steps) {
        drawDecal(entry, decal.spread, c.blue, engine.dark ? 0.42 : 0.36, 0.12, 0.6, 0, engine.dark ? 0.25 : 0);
      }

      if (decal.ring.alpha > 0) {
        drawDecal(entry, decal.ring, c.aqua, decal.ring.alpha, 0, 1, 0, engine.dark ? 1 : 0.2);
      }

      gl.enable(gl.CULL_FACE);
      gl.depthMask(true);

      // The ghost, translucent.
      if (steps) {
        gl.blendColor(0, 0, 0, engine.dark ? 0.5 : 0.55);
        gl.blendFunc(gl.CONSTANT_ALPHA, gl.ONE_MINUS_CONSTANT_ALPHA);
        ghost.draw(pass);
      }

      gl.disable(gl.BLEND);

      lines.draw();

      const a = engine.camera.azimuth;

      labelDraw.right[0] = Math.cos(a); labelDraw.right[2] = -Math.sin(a);
      labelDraw.up[0] = -Math.sin(a); labelDraw.up[2] = -Math.cos(a);
      labels.draw(labelDraw);
    },
    overlay(width, height) {
      errorText.clear();

      if (error.shown) {
        const size = 12 * engine.ratio;

        errorText.number(error.cm, 0, error.x, 0.06, error.z, size, error.color, 1, -0.36, 1);
        errorText.text(' cm', error.x, 0.06, error.z, size, error.color, 0, -0.36, 1);
      }

      errorDraw.screenWidth = width;
      errorDraw.screenHeight = height;
      errorText.draw(errorDraw);
    },
    resize() {
      changed = true;
    },
    // How far the drive has come, for the scene or the 2D drawing that takes this one's place.
    state: () => ({ id: number, progress }),
  };
}
