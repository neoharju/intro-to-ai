// The motion of the river crossing's farmer (scenes/river.js), as the turns of his skeleton (figures.js, characters.js): he
// stoops to lift something or set it down, steps over the end of a boat into it and out of it, sits down on a thwart, rows and
// jumps for joy. A leg that must reach a floor, an arm that must hold something (an oar's grip, a cabbage) and the neck of an
// animal that must bring its mouth to its food are bent by two-bone inverse kinematics. (How he stands, walks and turns: biped.js;
// how the animals walk and leap: quadruped.js.)

const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const smooth = t => t * t * (3 - 2 * t);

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

// How much of its length an arm keeps back (metres).
const SOFT = 0.03;

// An arm that reaches: the upper arm and the forearm of `figure` (bones `upper`, `lower`, children of `parent`)
// turned so that the point `grip` beyond the wrist (along the arm, at rest) comes to `target` (in the figure's
// space), the elbow bending towards `pole` (a direction), the forearm rolled by `roll` (the palm turning down to an
// oar's grip). `arm` is the arm at rest (characters.js: shoulder, elbow, wrist; `side` -1 mirrors it). Within its last
// centimetres it reaches less and less far for what is further away, so that the elbow never snaps straight (`soft`: how
// much so, 0 to 1); out of reach, the arm points at the target.
export function reach(figure, { parent, upper, lower }, arm, side, target, pole, roll = 0, soft = 1) {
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
  const kept = Math.max(1e-4, SOFT * soft);
  const near = L1 + L2 - kept;
  const far = Math.max(Math.hypot(...D), Math.abs(L1 - L2) + 1e-3);
  const d = far < near ? far : near + kept * (1 - Math.exp((near - far) / kept));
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
  const d = clamp(Math.hypot(y, z), 0.05, thigh + shin - 1e-6);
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

// How far a man bends for something on the ground (radians): his thighs, his knees, his pelvis and, on it, his chest.
const STOOP = { thigh: -1.36, knee: 1.83, pelvis: 0.7, chest: 0.8 };

// A man's stoop, at `b` (0 standing, 1 at the bottom of it), his feet staying where they are: his hips go back and down over
// his heels as his trunk comes forward to the level. `leg` as for stepOver; `trunk`: the pivots of his pelvis and his chest and
// his shoulder, at rest ([x, y, z]). Returns those turns, how far he has gone back over his feet (metres), and where his
// shoulders are then, [y, z] from the ground between his feet; `more`: how much further his chest leans.
export function stoop(b, [hip, ankle, thigh, shin], trunk, more = 0) {
  const turns = { thigh: STOOP.thigh * b, knee: STOOP.knee * b, pelvis: STOOP.pelvis * b, chest: STOOP.chest * b };
  const [pelvis, chest, shoulder] = trunk.map(([, y, z]) => [y, z]);
  const turned = ([y, z], angle) => [y * Math.cos(angle) - z * Math.sin(angle), y * Math.sin(angle) + z * Math.cos(angle)];
  const [low, ahead] = ankleOf(turns.thigh, turns.knee, thigh, shin);
  const joint = turned([hip - pelvis[0], -pelvis[1]], turns.pelvis);
  const up = turned([chest[0] - pelvis[0], chest[1] - pelvis[1]], turns.pelvis);
  const on = turned([shoulder[0] - chest[0], shoulder[1] - chest[1]], turns.pelvis + turns.chest + more);
  const back = ahead + joint[1];

  return { ...turns, back, shoulder: [ankle - low - joint[0] + up[0] + on[0], -back + up[1] + on[1]] };
}

// How a man steps over something, going up and going down: when (0 to 1 of it) his first foot is in the air and when his
// second one, and when his hips move; when, of its time in the air, a foot goes across, until when it rises and from when it
// comes down; how far each of them clears what he steps over; and how far the second one hangs down as it follows (the turn
// of its ankle).
const STEPS = {
  up: { air: [[0.02, 0.472], [0.492, 0.976]], moves: [0.211, 0.934], across: [0.213, 0.826], rises: 0.524, falls: 0.631, clear: [0.115, 0.13], hang: 0.615 },
  down: { air: [[0.032, 0.644], [0.434, 0.98]], moves: [0.307, 0.7], across: [0.109, 0.867], rises: 0.327, falls: 0.532, clear: [0.14, 0.087], hang: 0.6 },
};

// An ankle bends up no further than ankles do, some twenty-five degrees. And how far his toes are ahead of it (metres).
const BENDS = 0.4;
const TOES = 0.185;
const bent = turn => (turn > -BENDS ? turn : -BENDS - 0.1 * (1 - Math.exp((turn + BENDS) / 0.1)));
// How far x is above 0, beginning gently, w before that.
const over = (x, w) => (x > w ? x : x < -w ? 0 : (x + w) ** 2 / (4 * w));

// A man's step over something that he cannot walk through (the end of a boat), at `a` (0 to 1) of it: from standing, his feet
// side by side, he lifts one foot over it and sets it down `far` ahead and `rise` higher (lower, if negative), moves his
// weight onto it, and brings the other after it. (Going down he drops a little: the second foot has left the ground before
// the first one lands, or its knee would have to go through what he steps over.) `rail`: how far ahead of him that is, and
// how high above where he stands; `slopes`: how far what he stands on goes down ahead of him, before it and after it (radians);
// `leg`: the height of his hips and of his ankles above his soles, the lengths of his thigh and his shin. Returns how far his hips have come and how high they are, and for each leg (the first is the one that goes
// first) the turns of the thigh, the knee and the foot.
export function stepOver(a, { far, rise, rail, slopes = [0, 0], leg }) {
  const [hip, ankle, thigh, shin] = leg;
  const { air, moves, across, rises, falls, clear, hang } = rise < 0 ? STEPS.down : STEPS.up;
  const at = (from, to) => smooth(clamp((a - from) / (to - from), 0, 1));
  const hips = far * at(moves[0], moves[1]);
  // Where the ankles are, and how the feet are pitched: up, across and down, the toes clear of the rail; the second foot
  // first rolls up onto its toes, and in the air hangs loosely from its shin.
  const feet = air.map(([start, end], k) => {
    const q = clamp((a - start) / (end - start), 0, 1);
    const up = smooth(clamp(q / rises, 0, 1));
    const down = smooth(clamp((q - falls) / (1 - falls), 0, 1));
    const roll = 0.6 * k * at(start - 0.22, start) * (1 - up);
    const high = Math.max(rail.high, rise) + clear[k];

    return {
      z: far * smooth(clamp((q - across[0]) / (across[1] - across[0]), 0, 1)) + 0.17 * (1 - Math.cos(roll)) + ankle * (Math.sin(slopes[0]) * (1 - up) + Math.sin(slopes[1]) * down),
      y: ankle + 0.17 * Math.sin(roll) + high * up * (1 - down) + rise * down,
      pitch: roll + 0.12 * up * (1 - down) + slopes[0] * (1 - up) + slopes[1] * down,
      loose: k * up * (1 - down),
      stands: 1 - up * (1 - down),
    };
  });
  // The hips go down (or up) with him, as low as both legs can reach what they stand on.
  const reach = 0.985 * (thigh + shin);
  const height = feet.reduce((least, foot) => {
    const most = foot.y + Math.sqrt(Math.max(0, reach ** 2 - (foot.z - hips) ** 2));
    const k = Math.max(0, 0.05 - Math.abs(least - most)) / 0.05;

    return Math.min(least, most) - 0.0125 * k * k;
  }, hip + rise * at(0.2, 0.9));

  return {
    hips,
    height,
    legs: feet.map(({ y, z, pitch, loose, stands }) => {
      let [up, ahead, roll] = [0, 0, 0];
      let turns = legTo(y - height, z - hips, thigh, shin, pitch);

      // (A foot on the ground lies flat there as long as his ankle can bend so far; then its heel comes up, over its toes.)
      for (let i = 0; i < 4; i++) {
        roll += stands * over(-BENDS - turns[2], 0.25);
        up = ankle * (Math.cos(pitch + roll) - Math.cos(pitch)) + TOES * (Math.sin(pitch + roll) - Math.sin(pitch));
        ahead = ankle * (Math.sin(pitch + roll) - Math.sin(pitch)) - TOES * (Math.cos(pitch + roll) - Math.cos(pitch));
        turns = legTo(y + up - height, z + ahead - hips, thigh, shin, pitch + roll);
      }

      return [turns[0], turns[1], bent(turns[2]) * (1 - loose) + hang * loose];
    }),
  };
}

// A man's jump for joy, t seconds into it: how deep he bends his knees (0 to 1), before it and as he lands; how high he is off
// the ground (metres), as a thrown body is; and how far his toes point down (0 to 1).
const [SINKS, DRIVES, HIGHEST] = [0.24, 0.13, 0.17];
const FLIES = 2 * Math.sqrt((2 * HIGHEST) / 9.8);

export const CHEER = SINKS + DRIVES + FLIES + 0.45;

export function cheer(t) {
  const off = SINKS + DRIVES;
  const lands = off + FLIES;
  const air = clamp((t - off) / FLIES, 0, 1);
  const into = (a, b) => smooth(clamp((t - a) / (b - a), 0, 1));

  return {
    bend: t < off ? into(0, SINKS) * (1 - 0.88 * into(SINKS, off)) : 0.12 + 0.6 * into(lands - 0.04, lands + 0.13) - 0.72 * into(lands + 0.13, lands + 0.45),
    high: 4 * HIGHEST * air * (1 - air),
    point: into(off - 0.05, off + 0.08) * (1 - into(lands - 0.14, lands)),
  };
}
