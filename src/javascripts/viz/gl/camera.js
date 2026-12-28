// The orbit camera of a 3D figure: it circles a target at an azimuth, an elevation and a distance, which the reader
// changes by dragging (or with a finger), with the wheel or a pinch, and with the keyboard (the arrows turn it, + and
// - zoom, 0 or Home go back). The camera follows its goal with damping, so a drag glides to a stop, and a flick
// carries on for a moment. When nobody has touched it for a while it sways gently around its home, so that the
// scene's depth reads even in a still picture; under reduced motion it never moves by itself (no sway, no glide,
// no momentum: it goes where the reader puts it).
//
// In a scene that spreads out (its option `roam`) the camera does not only come nearer to the middle: zooming in, it goes
// towards what the reader points at (or, from the keyboard, towards the scene's subject), and circles that; on the way
// out it comes back to its home.
//
// The input arrives from the page as messages (host.js); this module only turns it into angles.
import { clamp, damp, invert, lookAt, mat4, multiply, perspective } from './math';

const IDLE_AFTER = 3.5;
const KEY_TURN = 0.2;
const KEY_TILT = 0.1;
const KEY_ZOOM = 1.18;
// How fast the turning after a flick dies away (per second).
const SLOWING = 3.2;

// A point of normalized device coordinates back into the world, through the inverse of the view-projection.
function unproject(m, nx, ny, z, out) {
  const w = m[3] * nx + m[7] * ny + m[11] * z + m[15];

  out[0] = (m[0] * nx + m[4] * ny + m[8] * z + m[12]) / w;
  out[1] = (m[1] * nx + m[5] * ny + m[9] * z + m[13]) / w;
  out[2] = (m[2] * nx + m[6] * ny + m[10] * z + m[14]) / w;
}

// `points` are what must be in view (world positions), `margin` how much of the canvas they may fill: the camera's
// home is as close as they allow, aimed so that they are centred on the canvas. `nearest`, `farthest`: how near it comes
// and how far it goes, as shares of the home's distance. `roam`: { x: [from, to], y: [from, to], z: [from, to] }, where
// the view may be aimed, or null.
export function createCamera({
  target = [0, 0, 0], points = [[-1, -1, -1], [1, 1, 1]], margin = 0.9, azimuth = 0, elevation = 0.6, minElevation = 0.1,
  maxElevation = 1.45, fov = 0.62, sway = 0.14, period = 24, nearest = 0.42, farthest = 1.7, roam = null,
} = {}) {
  const radius = Math.max(...points.map(p => Math.hypot(p[0] - target[0], p[1] - target[1], p[2] - target[2])));
  const home = { azimuth, elevation, distance: 1 };
  const goal = { azimuth, elevation, distance: 1 };
  const current = { azimuth, elevation, distance: 1 };
  const pointers = new Map();
  const eye = new Float32Array(3);
  const center = Float32Array.from(target);
  // Where the view is aimed at home, and where it goes.
  const middle = Float32Array.from(target);
  const aimed = Float32Array.from(target);
  const up = Float32Array.of(0, 1, 0);
  const from = new Float32Array(3);
  const along = new Float32Array(3);
  const spot = new Float32Array(3);
  let still = false;
  let quiet = IDLE_AFTER;
  let swayWeight = 0;
  let swayTime = 0;
  let spin = 0;
  let pinch = 0;
  let size = { width: 1, height: 1 };
  let zoom = { min: 0.5, max: 1.8 };

  const camera = {
    view: mat4(),
    projection: mat4(),
    viewProj: mat4(),
    inverse: mat4(),
    eye,
    center,
    fov,
    near: 0.1,
    far: 100,
    // For a camera that roams, set by the scene: what the keyboard zooms towards (a place); and what is under a ray, as
    // look(origin, direction, out), which writes the place and returns true, or false if there is only ground.
    subject: null,
    look: null,
    // Where the eye is at home.
    first: new Float32Array(3),
    // The azimuth that the reader sees (with the sway), for labels that turn to face the camera.
    get azimuth() {
      return current.azimuth + swayOffset();
    },
    get elevation() {
      return current.elevation;
    },
    get distance() {
      return current.distance;
    },
    setStill(value) {
      still = value;
    },
    resize,
    update,
    input,
    ray,
    home: goHome,
  };

  function swayOffset() {
    return sway * swayWeight * Math.sin((2 * Math.PI * swayTime) / period);
  }

  // The home view's axes: forward (from the eye to the target), right and up.
  function axes() {
    const ce = Math.cos(home.elevation);
    const fx = -ce * Math.sin(home.azimuth);
    const fy = -Math.sin(home.elevation);
    const fz = -ce * Math.cos(home.azimuth);
    const rl = Math.hypot(fz, fx) || 1;
    const rx = -fz / rl;
    const rz = fx / rl;

    return { fx, fy, fz, rx, rz, ux: -fy * rz, uy: rz * fx - rx * fz, uz: fy * rx };
  }

  // The extent of the points on the canvas (normalized device coordinates) from the home angles at this distance,
  // aimed at `aim`; null if a point is behind the camera.
  function extent(distance, aspect, aim, a) {
    const t = Math.tan(fov / 2);
    let x0 = Infinity;
    let x1 = -Infinity;
    let y0 = Infinity;
    let y1 = -Infinity;

    for (let i = 0; i < points.length; i++) {
      // The point relative to the eye (at aim - forward * distance).
      const px = points[i][0] - aim[0] + a.fx * distance;
      const py = points[i][1] - aim[1] + a.fy * distance;
      const pz = points[i][2] - aim[2] + a.fz * distance;
      const depth = px * a.fx + py * a.fy + pz * a.fz;

      if (depth <= 0.01) {
        return null;
      }

      const x = (px * a.rx + pz * a.rz) / (depth * t * aspect);
      const y = (px * a.ux + py * a.uy + pz * a.uz) / (depth * t);

      x0 = Math.min(x0, x); x1 = Math.max(x1, x);
      y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }

    return [x0, x1, y0, y1];
  }

  // The home for a canvas of width x height: the target moved so that the points are centred, and the shortest
  // distance at which they fit; and the zoom's limits.
  function resize(width, height) {
    const aspect = width / height;
    const a = axes();
    const aim = Float32Array.from(target);
    let near = 0.01;
    let far = radius * 40;

    for (let round = 0; round < 3; round++) {
      near = 0.01;
      far = radius * 40;

      for (let i = 0; i < 40; i++) {
        const half = (near + far) / 2;
        const e = extent(half, aspect, aim, a);

        if (e && Math.max(-e[0], e[1], -e[2], e[3]) <= margin) {
          far = half;
        } else {
          near = half;
        }
      }

      // Centre the points: move the aim along the view's right and up by the offset of their middle.
      const e = extent(far, aspect, aim, a);
      const t = Math.tan(fov / 2) * far;
      const dx = ((e[0] + e[1]) / 2) * t * aspect;
      const dy = ((e[2] + e[3]) / 2) * t;

      aim[0] += a.rx * dx + a.ux * dy;
      aim[1] += a.uy * dy;
      aim[2] += a.rz * dx + a.uz * dy;
    }

    for (let i = 0; i < 3; i++) {
      center[i] += aim[i] - middle[i];
      aimed[i] += aim[i] - middle[i];
      middle[i] = aim[i];
    }

    const distance = far;
    const scale = distance / home.distance;

    size = { width, height };
    home.distance = distance;
    goal.distance *= scale;
    current.distance *= scale;
    zoom = { min: distance * nearest, max: distance * farthest };
    camera.first[0] = middle[0] - a.fx * distance;
    camera.first[1] = middle[1] - a.fy * distance;
    camera.first[2] = middle[2] - a.fz * distance;
    camera.near = Math.max(0.01, distance - radius * 3);
    // (Beyond the corners of the floor, which reaches 40 radii from the middle (engine.js): where the far plane cuts it, some
    // graphics drivers now and then lose the depth of a few rows of pixels, and a line in the floor's colour shows across the scene.)
    camera.far = distance + radius * 60;
  }

  // Folds the sway into the angles, so that a drag starts from what the reader sees.
  function settle() {
    const offset = swayOffset();

    current.azimuth += offset;
    goal.azimuth += offset;
    swayWeight = 0;
    quiet = 0;
  }

  function goHome() {
    settle();
    goal.azimuth = home.azimuth;
    goal.elevation = home.elevation;
    goal.distance = home.distance;
    aimed.set(middle);
    spin = 0;
  }

  function turn(dx, dy) {
    goal.azimuth -= (dx / size.width) * Math.PI * 1.15;
    goal.elevation = clamp(goal.elevation + (dy / size.height) * Math.PI * 0.6, minElevation, maxElevation);
  }

  // The view nearer or further by a factor, about the point (x, y) of the canvas (CSS pixels), or none.
  function zoomBy(factor, x = null, y = null) {
    const before = goal.distance;

    goal.distance = clamp(before * factor, zoom.min, zoom.max);

    if (!roam) {
      return;
    }

    if (goal.distance < before) {
      // What the reader points at stays where it is on the screen; the subject comes to its middle by the time the view is
      // as near as it gets, so that the arrows then circle it.
      const at = x === null ? camera.subject : under(x, y);
      const k = x === null ? (goal.distance - zoom.min) / (before - zoom.min) : goal.distance / before;

      if (at) {
        [roam.x, roam.y, roam.z].forEach(([least, most], i) => {
          aimed[i] = clamp(at[i] + (aimed[i] - at[i]) * k, least, most);
        });
      }
    } else {
      const left = Math.max(0, home.distance - goal.distance) / Math.max(1e-6, home.distance - before);

      for (let i = 0; i < 3; i++) {
        aimed[i] = middle[i] + (aimed[i] - middle[i]) * clamp(left, 0, 1);
      }
    }
  }

  // What lies under a point of the canvas: something in the scene, or the ground (as far as the view may go); null for
  // the sky.
  function under(x, y) {
    ray(x, y, from, along);

    if (camera.look && camera.look(from, along, spot)) {
      return spot;
    }

    if (along[1] > -0.02) {
      return null;
    }

    const t = (roam.y[0] - from[1]) / along[1];

    spot[0] = clamp(from[0] + along[0] * t, ...roam.x);
    spot[1] = roam.y[0];
    spot[2] = clamp(from[2] + along[2] * t, ...roam.z);

    return spot;
  }

  // One input message from the page: { kind, x, y, t, pointerId, key, delta } (host.js).
  function input(event) {
    switch (event.kind) {
      case 'down':
        settle();
        spin = 0;
        pointers.set(event.pointerId, { x: event.x, y: event.y, vx: 0, t: event.t });

        if (pointers.size === 2) {
          pinch = span();
        }

        return true;
      case 'move': {
        const pointer = pointers.get(event.pointerId);

        if (!pointer) {
          return false;
        }

        quiet = 0;

        if (pointers.size === 1) {
          const dt = Math.max(1, event.t - pointer.t);

          turn(event.x - pointer.x, event.y - pointer.y);
          pointer.vx = (event.x - pointer.x) / dt;
        }

        pointer.x = event.x;
        pointer.y = event.y;
        pointer.t = event.t;

        if (pointers.size === 2) {
          const next = span();

          if (pinch > 0 && next > 0) {
            const [a, b] = pointers.values();

            zoomBy(pinch / next, (a.x + b.x) / 2, (a.y + b.y) / 2);
          }

          pinch = next;
        }

        return true;
      }
      case 'up': {
        const pointer = pointers.get(event.pointerId);

        // A flick keeps turning for a moment (not under reduced motion).
        if (pointer && pointers.size === 1 && !still && event.t - pointer.t < 60) {
          spin = clamp(-pointer.vx * 1000 / size.width * Math.PI * 1.15, -4, 4);
        }

        pointers.delete(event.pointerId);
        pinch = 0;
        quiet = 0;
        return true;
      }
      case 'wheel':
        settle();
        zoomBy(Math.exp(clamp(event.delta, -400, 400) * 0.0016), event.x, event.y);
        return true;
      case 'key':
        settle();

        if (event.key === 'ArrowLeft') {
          goal.azimuth += KEY_TURN;
        } else if (event.key === 'ArrowRight') {
          goal.azimuth -= KEY_TURN;
        } else if (event.key === 'ArrowUp') {
          goal.elevation = clamp(goal.elevation + KEY_TILT, minElevation, maxElevation);
        } else if (event.key === 'ArrowDown') {
          goal.elevation = clamp(goal.elevation - KEY_TILT, minElevation, maxElevation);
        } else if (event.key === '+' || event.key === '=') {
          zoomBy(1 / KEY_ZOOM);
        } else if (event.key === '-' || event.key === '_') {
          zoomBy(KEY_ZOOM);
        } else if (event.key === '0' || event.key === 'Home') {
          goHome();
        }

        return true;
      default:
        return false;
    }
  }

  function span() {
    let x0 = 0;
    let y0 = 0;
    let first = true;
    let result = 0;

    pointers.forEach(pointer => {
      if (first) {
        x0 = pointer.x;
        y0 = pointer.y;
        first = false;
      } else {
        result = Math.hypot(pointer.x - x0, pointer.y - y0);
      }
    });

    return result;
  }

  // Moves the camera on by dt seconds; returns true while it is still moving (the scene must be drawn again).
  function update(dt) {
    const dragging = pointers.size > 0;
    let moving = false;

    if (spin && !dragging) {
      const left = Math.exp(-SLOWING * dt);

      goal.azimuth += (spin * (1 - left)) / SLOWING;
      spin *= left;

      if (Math.abs(spin) < 0.01) {
        spin = 0;
      }

      moving = true;
    }

    if (still) {
      current.azimuth = goal.azimuth;
      current.elevation = goal.elevation;
      current.distance = goal.distance;
      center.set(aimed);
      swayWeight = 0;
    } else {
      const rate = dragging ? 16 : 7;

      current.azimuth = damp(current.azimuth, goal.azimuth, rate, dt);
      current.elevation = damp(current.elevation, goal.elevation, rate, dt);
      current.distance = damp(current.distance, goal.distance, rate, dt);
      moving = moving || Math.abs(current.azimuth - goal.azimuth) > 1e-4 || Math.abs(current.elevation - goal.elevation) > 1e-4
        || Math.abs(current.distance - goal.distance) > 1e-4 * goal.distance;

      for (let i = 0; i < 3; i++) {
        center[i] = damp(center[i], aimed[i], rate, dt);
        moving = moving || Math.abs(center[i] - aimed[i]) > 1e-4;
      }

      // (What is left of the way is too short to be seen: from here on the view does not change by itself.)
      if (!moving) {
        Object.assign(current, goal);
        center.set(aimed);
      }

      quiet += dt;

      // The sway fades in after a quiet moment, and runs only while it is shown.
      if (!dragging && quiet > IDLE_AFTER && sway > 0) {
        swayWeight = Math.min(1, swayWeight + dt / 2.5);
        swayTime += dt;
        moving = true;
      }
    }

    const azimuth = current.azimuth + swayOffset();
    const cosElevation = Math.cos(current.elevation);

    eye[0] = center[0] + current.distance * cosElevation * Math.sin(azimuth);
    eye[1] = center[1] + current.distance * Math.sin(current.elevation);
    eye[2] = center[2] + current.distance * cosElevation * Math.cos(azimuth);
    lookAt(camera.view, eye, center, up);
    perspective(camera.projection, fov, size.width / size.height, camera.near, camera.far);
    multiply(camera.viewProj, camera.projection, camera.view);
    invert(camera.inverse, camera.viewProj);

    return moving;
  }

  // The ray under a point of the canvas (CSS pixels): origin and direction into the given arrays.
  function ray(x, y, origin, direction) {
    const nx = (2 * x) / size.width - 1;
    const ny = 1 - (2 * y) / size.height;

    unproject(camera.inverse, nx, ny, -1, origin);
    unproject(camera.inverse, nx, ny, 1, direction);
    direction[0] -= origin[0];
    direction[1] -= origin[1];
    direction[2] -= origin[2];

    const length = Math.hypot(direction[0], direction[1], direction[2]) || 1;

    direction[0] /= length;
    direction[1] /= length;
    direction[2] /= length;
  }

  return camera;
}
