// The motion of the river crossing's characters (scenes/river.js), as the turns of their skeletons (figures.js,
// characters.js): a man who walks, stands, turns on the spot, bends down to lift something or set it down, steps over
// the end of a boat into it and out of it, sits down on a thwart and rows; and animals on four legs that walk, jump and leap. A
// walk keeps the foot that bears the weight on the ground (the body rides on that leg, so it rises over it and
// sinks between steps); a leg that must reach a floor, an arm that must hold something (an oar's grip, a cabbage) and a
// neck that must bring a mouth to its food are bent by two-bone inverse kinematics.

const TAU = 2 * Math.PI;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const smooth = t => t * t * (3 - 2 * t);
// A bump of width w about c in the cycle u (both 0 to 1, wrapping round).
const bump = (u, c, w) => {
  let d = u - c;

  d -= Math.round(d);

  return Math.exp(-(d / w) * (d / w));
};

// --- 3 x 3 matrices, row by row --------------------------------------------------------------------------------------

const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const scale = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const plus = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const minus = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const unit = a => scale(a, 1 / (Math.hypot(a[0], a[1], a[2]) || 1));

// The rotation by `angle` about the unit axis a.
function axisAngle([x, y, z], angle) {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const t = 1 - c;

  return [c + x * x * t, x * y * t - z * s, x * z * t + y * s, y * x * t + z * s, c + y * y * t, y * z * t - x * s,
    z * x * t - y * s, z * y * t + x * s, c + z * z * t];
}

function multiply(a, b) {
  const m = new Array(9);

  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      m[r * 3 + c] = a[r * 3] * b[c] + a[r * 3 + 1] * b[3 + c] + a[r * 3 + 2] * b[6 + c];
    }
  }

  return m;
}

// The rotation that takes the frame (x, y, x cross y) to the frame (X, Y, X cross Y) (unit vectors, x _|_ y, X _|_ Y).
function frames(x, y, X, Y) {
  const z = cross(x, y);
  const Z = cross(X, Y);
  const m = new Array(9);

  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      m[r * 3 + c] = X[r] * x[c] + Y[r] * y[c] + Z[r] * z[c];
    }
  }

  return m;
}

// A point of the figure's space into the rest space of a bone (the inverse of its matrix, 3 x 4 row by row); and a
// direction.
const restPoint = (b, p) => {
  const d = [p[0] - b[3], p[1] - b[7], p[2] - b[11]];

  return [b[0] * d[0] + b[4] * d[1] + b[8] * d[2], b[1] * d[0] + b[5] * d[1] + b[9] * d[2], b[2] * d[0] + b[6] * d[1] + b[10] * d[2]];
};
const restDirection = (b, d) => [b[0] * d[0] + b[4] * d[1] + b[8] * d[2], b[1] * d[0] + b[5] * d[1] + b[9] * d[2],
  b[2] * d[0] + b[6] * d[1] + b[10] * d[2]];

// An arm that reaches: the upper arm and the forearm of `figure` (bones `upper`, `lower`, children of `parent`)
// turned so that the point `grip` beyond the wrist (along the arm, at rest) comes to `target` (in the figure's
// space), the elbow bending towards `pole` (a direction), the forearm rolled by `roll` (the palm turning down to an
// oar's grip). `arm` is the arm at rest (characters.js: shoulder, elbow, wrist; `side` -1 mirrors it). Out of reach,
// the arm points at the target, straight.
export function reach(figure, { parent, upper, lower }, arm, side, target, pole, roll = 0) {
  const flip = p => [p[0] * side, p[1], p[2]];
  const S = flip(arm.shoulder);
  const E = flip(arm.elbow);
  const G = plus(flip(arm.wrist), scale(flip(arm.along), arm.grip));
  const L1 = Math.hypot(...minus(E, S));
  const L2 = Math.hypot(...minus(G, E));
  const u0 = unit(minus(E, S));
  const h0 = unit(cross(u0, [0, 0, 1]));
  const frame = figure.bone(parent);
  const q = restPoint(frame, target);
  const p = restDirection(frame, pole);
  const D = minus(q, S);
  const d = clamp(Math.hypot(...D), Math.abs(L1 - L2) + 1e-3, L1 + L2 - 1e-4);
  const toward = unit(D);
  let bend = minus(p, scale(toward, dot(p, toward)));

  if (Math.hypot(...bend) < 1e-6) {
    bend = minus([0, -1, 0], scale(toward, -toward[1]));
  }

  bend = unit(bend);

  const alpha = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1));
  const U = plus(scale(toward, Math.cos(alpha)), scale(bend, Math.sin(alpha)));
  const F = unit(minus(plus(S, scale(toward, d)), plus(S, scale(U, L1))));
  const H = unit(cross(bend, toward));
  const phi = Math.acos(clamp(dot(U, F), -1, 1));

  figure.orient(upper, frames(u0, h0, U, H));
  figure.orient(lower, multiply(axisAngle(h0, phi), axisAngle(u0, roll)));
}

// A neck and a head bent so that the mouth comes to (y, z) from the root of the neck (the body's frame; z forward), the
// poll, where they meet, above the line between the two: the turns of the neck and of the head (about x). `poll` is where
// it is from the root and `mouth` where that is from the poll, both [y, z] at rest.
export function bow(y, z, poll, mouth) {
  const [neck, head] = [Math.hypot(...poll), Math.hypot(...mouth)];
  const d = clamp(Math.hypot(y, z), Math.abs(neck - head) + 1e-3, neck + head - 1e-4);
  const toward = Math.atan2(z, y);
  const first = toward - Math.acos(clamp((neck * neck + d * d - head * head) / (2 * neck * d), -1, 1));
  const second = Math.atan2(d * Math.sin(toward) - neck * Math.sin(first), d * Math.cos(toward) - neck * Math.cos(first));
  const turn = first - Math.atan2(poll[1], poll[0]);

  return [turn, second - Math.atan2(mouth[1], mouth[0]) - turn];
}

// A leg bent so that its ankle comes to (y, z) from its hip (the hip's frame; z forward): the turns of the thigh and
// the knee (about x: a negative thigh swings forward, a positive knee bends), and the turn of the foot that keeps it
// level (and `pitch` more: positive, the toes down). `thigh` and `shin`: their lengths.
export function legTo(y, z, thigh, shin, pitch = 0) {
  const d = clamp(Math.hypot(y, z), 0.05, thigh + shin - 1e-4);
  const along = Math.atan2(-z, -y);
  const beta = Math.acos(clamp((thigh * thigh + d * d - shin * shin) / (2 * thigh * d), -1, 1));
  const hip = along - beta;
  const knee = Math.PI - Math.acos(clamp((thigh * thigh + shin * shin - d * d) / (2 * thigh * shin), -1, 1));

  return [hip, knee, -(hip + knee) + pitch];
}

// Where an ankle is from its hip, for the turns of the thigh and the knee: [y, z].
export function ankleOf(hip, knee, thigh, shin) {
  return [-thigh * Math.cos(hip) - shin * Math.cos(hip + knee), -thigh * Math.sin(hip) - shin * Math.sin(hip + knee)];
}

// A man's walk, at `phase` (radians; a full cycle is two steps, the left foot striking the ground at 0) and `amount`
// (0 standing, 1 walking): for each leg (left, right) the turns of the thigh, the knee and the foot (the foot's
// turn from level: the heel striking, the toes pushing off), and of each arm (forward negative) and its elbow; the
// pelvis's twist and the spine's counter-twist. `high` lifts the swinging leg higher (a step over a thwart).
export function stride(phase, amount, high = 0) {
  const legs = [phase, phase + Math.PI].map(p => {
    const u = ((p / TAU) % 1 + 1) % 1;
    const swing = bump(u, 0.72, 0.13);
    const hip = -(0.38 * Math.cos(p) + 0.02 + 0.55 * high * swing) * amount;
    const knee = (0.1 + 0.25 * bump(u, 0.12, 0.06) + (1.05 + 0.9 * high) * swing) * amount;
    const foot = (-0.28 * bump(u, 0, 0.045) + 0.45 * bump(u, 0.62, 0.06) - 0.12 * bump(u, 0.82, 0.08)) * amount;

    return { hip, knee, foot, swing: 0.3 * Math.cos(p) * amount };
  });

  return {
    legs,
    arms: legs.map(leg => leg.swing),
    elbows: legs.map(leg => 0.25 + 0.3 * Math.max(0, -leg.swing)),
    twist: 0.08 * Math.sin(phase) * amount,
  };
}

// When, in a step over something (0 to 1 of it), the first foot is in the air, the second one, and the hips move, and when,
// of its time in the air, a foot goes across: going up and going down.
const STEPS = {
  up: [[0.03, 0.5], [0.54, 0.98], [0.2, 0.86], [0.12, 0.86]],
  down: [[0.03, 0.62], [0.38, 0.94], [0.14, 0.8], [0.24, 0.94]],
};

// A man's step over something that he cannot walk through (the end of a boat), at `a` (0 to 1) of it: from standing, his feet
// side by side, he lifts one foot over it and sets it down `far` ahead and `rise` higher (lower, if negative), moves his
// weight onto it, and brings the other after it. (Going down he drops a little: the second foot has left the ground before
// the first one lands, or its knee would have to go through what he steps over.) `rail`: how far ahead of him that is, and
// how high above where he stands; `leg`: the height of his hips and of his ankles above his soles, the lengths of his thigh
// and his shin. Returns how far his hips have come and how high they are, and for each leg (the first is the one that goes
// first) the turns of the thigh, the knee and the foot.
export function stepOver(a, { far, rise, rail, leg }) {
  const [hip, ankle, thigh, shin] = leg;
  const at = (from, to) => smooth(clamp((a - from) / (to - from), 0, 1));
  const [first, second, moved, over] = rise < 0 ? STEPS.down : STEPS.up;
  const hips = far * at(moved[0], moved[1]);
  // Where the ankles are, and how the feet are pitched: up, across and down, the toes clear of the rail; the second foot
  // first rolls up onto its toes, and hangs from them as it is lifted.
  const feet = [[first, 0, 0.07], [second, 0.6, 0.17]].map(([[start, end], hang, clear]) => {
    const q = clamp((a - start) / (end - start), 0, 1);
    const up = smooth(clamp(q / 0.36, 0, 1));
    const down = smooth(clamp((q - 0.6) / 0.4, 0, 1));
    const roll = hang * at(start - 0.22, start) * (1 - up);
    const high = Math.max(rail.high, rise) + clear;

    return {
      z: far * smooth(clamp((q - over[0]) / (over[1] - over[0]), 0, 1)) + 0.17 * (1 - Math.cos(roll)),
      y: ankle + 0.17 * Math.sin(roll) + high * up * (1 - down) + rise * down,
      pitch: roll + (hang + 0.12) * up * (1 - down) - 0.1 * Math.sin(Math.PI * down),
    };
  });
  // The hips go down (or up) with him, as low as both legs can reach what they stand on.
  const reach = 0.985 * (thigh + shin);
  const height = feet.reduce((least, foot) => {
    const most = foot.y + Math.sqrt(Math.max(0, reach ** 2 - (foot.z - hips) ** 2));
    const k = Math.max(0, 0.05 - Math.abs(least - most)) / 0.05;

    return Math.min(least, most) - 0.0125 * k * k;
  }, hip + rise * at(0.2, 0.9));

  return { hips, height, legs: feet.map(foot => legTo(foot.y - height, foot.z - hips, thigh, shin, foot.pitch)) };
}

// An animal's leg in its walk, at u (0 to 1) of its cycle: how far it has swept (1 forward, -1 back) and how much it
// is lifted (0 on the ground). It stands for `duty` of the cycle.
export function pace(u, duty = 0.62) {
  const v = ((u % 1) + 1) % 1;

  if (v < duty) {
    return [1 - (2 * v) / duty, 0];
  }

  const a = (v - duty) / (1 - duty);

  return [-1 + 2 * smooth(a), Math.sin(Math.PI * a)];
}

// The parts of a jump, at `a` (0 to 1) of it: how deep the crouch before it is, how far the body has flown (0 to 1,
// eased), how high (0 to 1 to 0), how much the forelegs are tucked and the hind legs pushed back, and how much the
// forelegs reach down to land.
export function jump(a) {
  const crouch = a < 0.22 ? Math.sin((Math.PI / 2) * (a / 0.22)) : a < 0.3 ? 1 - (a - 0.22) / 0.08 : a > 0.86 ? Math.sin(Math.PI * ((a - 0.86) / 0.14)) * 0.6 : 0;
  const flight = clamp((a - 0.22) / 0.64, 0, 1);

  return {
    crouch,
    flight: smooth(flight),
    height: Math.sin(Math.PI * flight),
    tuck: Math.sin(Math.PI * clamp((a - 0.25) / 0.45, 0, 1)),
    push: Math.sin(Math.PI * clamp((a - 0.18) / 0.3, 0, 1)),
    land: Math.sin(Math.PI * clamp((a - 0.6) / 0.35, 0, 1)),
  };
}

