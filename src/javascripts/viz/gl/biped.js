// A man on foot in the river crossing (scenes/river.js: the farmer): how he stands, walks and turns. As with the animals
// (quadruped.js) his feet come first. Where each will stand is planned before he sets out: step after step ahead, one short of
// what he must step over and the next beyond it, and round, a bit with every step, as he turns. A foot is set down on its heel, lies
// flat on whatever the ground is like there, rolls over its toes and is lifted; until then it stays where it is. His body goes
// from the middle between two footprints to the middle between the next two, his hips as high as his legs reach, and each leg is
// bent from the one to the other by inverse kinematics.
//
// Lengths and heights are his own metres; places on the ground, [x, z], are the scene's (`unit`: his metre there), and so is what
// `floor(x, z)` returns, how high it is there.

import { through } from './quadruped';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = t => t * t * (3 - 2 * t);
const mix = (a, b, t) => a + (b - a) * t;
const wrap = a => a - 2 * Math.PI * Math.round(a / (2 * Math.PI));
// A cubic from a to b, with the slopes p and q at its ends.
const hermite = (t, a, p, b, q) => a + (b - a) * smooth(t) + t * (1 - t) * ((1 - t) * p - t * q);
// The smaller of two, rounded off where they are within k of each other.
const least = (a, b, k) => Math.min(a, b) - (k > 0 ? Math.max(0, k - Math.abs(a - b)) ** 2 / (4 * k) : 0);

// His boots, from his ankle as he stands (z): the heel, the ball of the foot and the toes, over which they roll. His legs: the
// ankle above the sole and how far it is from the middle; the hip; from the one to the other.
const BOOT = { heel: -0.08, ball: 0.105, toe: 0.185 };
const ANKLE = 0.09;
const ASIDE = 0.1;
const HIP = 0.092;
const LEG = 0.8303;
// How much shorter than his leg the way from his hip to his ankle is, at least: as he stands, and more as he goes. (A knee that
// is never quite straight never snaps.)
const GIVES = [0.002, 0.002];
// How long a step is, at most, on the ground and where there is something to step over, and how much of one the first is; how
// far a foot turns from the other, at most (radians); how long a step takes, on, over something, and round on the spot (seconds);
// and how much of that its foot is in the air.
const STEP = { on: 0.66, over: 0.56, first: 0.6 };
const ROUND = 1;
const TAKES = { on: 0.42, over: 0.56, round: 0.35 };
const SWINGS = 0.78;
// How far (radians) his toes are up as his heel is set down, and how far his heel is up as his toes leave the ground, in a
// full step; how long his heel takes to come up (seconds); how far his toes clear the ground; and how his hips move over the
// foot that bears him (metres, and radians), how much sooner than the other one is lifted, and how they turn with his legs.
const HEEL = 0.3;
const PEEL = 0.62;
const PEELS = 0.26;
const LIFT = 0.042;
const SWAY = 0.017;
const LIST = 0.032;
const EARLY = 0.05;
const TWIST = 0.07;
// How fast his hips may change their way up and down (metres a second, each second): not much faster than he would fall. And how
// close together the moments are for which their height is worked out (seconds).
const YIELDS = 9;
const GRID = 0.02;
// How long he takes to shift his weight before his first step, and to come to rest after his last (seconds).
const SETS_OUT = 0.16;
const RESTS = 0.06;

// Where a foot stands that points `yaw`, its ankle over [x, z] : { x, z, yaw, y: the height of the ground there, slope: how
// far it goes down towards the toes (radians) }.
function placed(x, z, yaw, floor, unit) {
  const ground = [0, 1 / 3, 2 / 3, 1].map(k => {
    const d = mix(BOOT.heel, BOOT.toe, k);

    return [d, floor(x + Math.sin(yaw) * d * unit, z + Math.cos(yaw) * d * unit) / unit];
  });
  const slope = Math.atan2(ground[0][1] - ground[3][1], BOOT.toe - BOOT.heel);

  // (It lies on the ground where that stands up most.)
  return { x, z, yaw, y: Math.max(...ground.map(([d, y]) => y + Math.tan(slope) * d)), slope };
}

// Where the ankle of a foot is that leans forward by `pitch` over its toes (back, over its heel), from where it is when the foot
// lies flat: { up: above the sole's place, ahead }.
function rolled(pitch) {
  const edge = pitch > 0 ? mix(BOOT.ball, BOOT.toe, smooth(clamp(pitch / 0.3))) : BOOT.heel;
  const [c, s] = [Math.cos(pitch), Math.sin(pitch)];

  return { up: ANKLE * c + edge * s, ahead: edge + ANKLE * s - edge * c };
}

// The ankle over a foot in its place, leaning by `pitch` more than the ground does.
function ankle({ x, z, yaw, y, slope }, pitch, unit) {
  const { up, ahead } = rolled(pitch);
  const along = (up * Math.sin(slope) + ahead * Math.cos(slope)) * unit;

  return { x: x + Math.sin(yaw) * along, z: z + Math.cos(yaw) * along, y: y + up * Math.cos(slope) - ahead * Math.sin(slope), yaw, pitch: slope + pitch };
}

// How high his hips may be over his feet (metres in the scene's heights), for a man at `at` whose legs keep back `less` of
// their length.
function hipsOver(feet, { x, z, yaw }, unit, less, round) {
  const [one, two] = feet.map((foot, k) => {
    const side = k ? -HIP : HIP;
    const dx = foot.x - x - Math.cos(yaw) * side * unit;
    const dz = foot.z - z + Math.sin(yaw) * side * unit;

    return foot.y + Math.sqrt(Math.max(0.01, (LEG - less) ** 2 - (dx * dx + dz * dz) / (unit * unit)));
  });

  return least(one, two, round);
}

// He stands at { x, z, yaw }, his feet side by side, his heels up by `tiptoe` (radians): { hips: how high they are, feet: [left,
// right], each { x, z, y: its ankle, yaw, pitch } }.
export function upright(at, floor, unit, tiptoe = 0) {
  const feet = [ASIDE, -ASIDE].map(side => ankle(placed(at.x + Math.cos(at.yaw) * side * unit, at.z - Math.sin(at.yaw) * side * unit, at.yaw, floor, unit), tiptoe, unit));

  return { feet, hips: hipsOver(feet, at, unit, GIVES[0], 0) };
}

// The footprints of a man who goes `far` metres straight ahead, having turned by `one` first, and turns by `two` in the end:
// [{ at: how far along the way, turned: by how much of `one` and of `two`, takes: seconds, over: what it steps over }]. The last
// two are where he then stands. `hurdles`: what is in his way, each { at, wide: half its width, high }.
function footprints(far, one, two, hurdles) {
  const [turns, ends] = [one, two].map(angle => (Math.abs(angle) > 0.05 ? Math.ceil(Math.abs(angle) / ROUND) : 0));
  const prints = [];
  const add = (at, a, b, over = null) => prints.push({ at, a, b, over, takes: over ? TAKES.over : TAKES.round });
  // Where his foot must stand before each hurdle, its toes short of it, and beyond it, its heel past it.
  const bounds = hurdles.map(hurdle => ({ hurdle, near: hurdle.at - hurdle.wide - BOOT.toe - 0.02, beyond: hurdle.at + hurdle.wide - BOOT.heel + 0.02 }));
  const starts = bounds.length ? Math.min(0, bounds[0].near) : 0;

  // Round, on the spot. (The last bit of that he does with his first step ahead.)
  for (let k = 1; k < turns; k++) {
    add(starts, k / turns, 0);
  }

  if (far > 0.05 && far < 0.6 && ends > 1 && !hurdles.length) {
    // A little way, and round as he goes it.
    for (let k = 1; k <= ends; k++) {
      add(Math.min(far, (far * k) / 2), 1, k / ends);
    }

    add(far, 1, 1);

    return prints;
  }

  if (far > 0.05) {
    // Ahead: steps as long as each other, but a shorter one first.
    const longest = hurdles.length ? STEP.over : STEP.on;
    const step = far / (Math.max(1, Math.ceil(far / longest + 1 - STEP.first)) - 1 + STEP.first);
    let at = starts;

    while (far - at > 0.02) {
      const next = bounds.find(({ beyond }) => beyond - at > 0.02);
      const wanted = hurdles.length ? at + STEP.over : at + step * (at === starts ? STEP.first : 1);
      const crosses = next && at > next.near - 0.02;

      at = Math.min(far, crosses ? Math.max(next.beyond, Math.min(wanted, far)) : next ? Math.min(wanted, next.near) : wanted);
      add(at, 1, 0, crosses ? next.hurdle : null);
      prints[prints.length - 1].takes = crosses ? TAKES.over : TAKES.on;
    }
  } else {
    add(0, 1, 0);
  }

  // Round again: a bit with the foot that is there first, and so on; and the other one beside it.
  if (ends) {
    prints[prints.length - 1].b = 1 / ends;

    for (let k = 2; k <= ends; k++) {
      add(far, 1, k / ends);
    }
  }

  add(far, 1, 1);

  // (Whatever a foot passes on its way from two footprints ago.)
  prints.forEach((print, k) => {
    const from = k < 2 ? 0 : prints[k - 2].at;
    const passed = bounds.find(({ hurdle }) => from < hurdle.at && print.at > hurdle.at);

    if (passed) {
      print.over = passed.hurdle;
      print.takes = TAKES.over;
    }
  });

  return prints;
}

// He goes straight from one place to another, or turns on the spot, if the two are the same: from standing there, facing
// `faces[0]`, to standing here, facing `faces[1]`. `floor(x, z)`: how high what he walks on is; `hurdles`: what he steps over on
// the way, each { x: where it lies across it, wide: half its width, high (metres) }. Returns { lasts, at(t) }: how long it takes,
// and how he is t seconds into it: { x, z, yaw, walk: how much he walks, lead: how far he is about to turn; hips and feet, as he
// stands; sway, list and twist of his hips, and swing: how far his left foot is before his right one }.
export function onFoot({ from, to, faces: [first, last], unit, floor, hurdles = [] }) {
  const far = Math.hypot(to[0] - from[0], to[1] - from[1]) / unit;
  const heading = far > 0.05 ? Math.atan2(to[0] - from[0], to[1] - from[1]) : last;
  const [one, two] = far > 0.05 ? [wrap(heading - first), wrap(last - heading)] : [wrap(last - first), 0];
  const passed = hurdles.filter(({ x }) => (x - from[0]) * (x - to[0]) < 0).map(({ x, ...rest }) => ({ ...rest, at: Math.abs(x - from[0]) / unit }));
  const prints = footprints(far, one, two, passed.sort((a, b) => a.at - b.at));
  const n = prints.length;
  // The foot on the side to which he turns goes first.
  const leads = (Math.abs(one) > 0.3 ? one : two) < 0 ? 1 : 0;
  // The k-th step is in the air from lifts[k] to lands[k].
  const lifts = [];
  const lands = [];

  prints.reduce((t, { takes }, k) => {
    lifts[k] = t;
    lands[k] = t + takes * SWINGS;

    return t + takes;
  }, SETS_OUT);

  // Where his feet stand, one after the other: as he sets out, and after each step (closer together as he walks); and where his body
  // is as each is set down, halfway between it and the other.
  const steps = [{ at: 0, a: 0, b: 0 }, { at: 0, a: 0, b: 0 }, ...prints];
  const long = steps.map(({ at }, j) => (j < 2 ? 0 : clamp(Math.abs(at - steps[j - 1].at) / 0.6)));
  const yawAt = ({ a, b }) => first + one * a + two * b;
  const stands = steps.map((step, j) => {
    const yaw = yawAt(step);
    const side = ((j + leads) % 2 ? -1 : 1) * (ASIDE - (j > n - 1 ? 0 : 0.028 * long[j])) * unit;

    return placed(from[0] + Math.sin(heading) * step.at * unit + Math.cos(yaw) * side, from[1] + Math.cos(heading) * step.at * unit - Math.sin(yaw) * side, yaw, floor, unit);
  });
  const middle = j => [(steps[j].at + steps[j + 1].at) / 2, (yawAt(steps[j]) + yawAt(steps[j + 1])) / 2];
  const keys = [[SETS_OUT / 2, ...middle(0)], ...prints.map((print, k) => [lands[k], ...middle(k + 1)])];
  const lasts = lands[n - 1] + RESTS;
  const body = t => {
    const [at, yaw] = through(keys, clamp(t, keys[0][0], lands[n - 1]), [0, 0], [0, 0]);
    const k = prints.findIndex((print, i) => t < lands[i]);

    return {
      x: from[0] + Math.sin(heading) * at * unit,
      z: from[1] + Math.cos(heading) * at * unit,
      yaw,
      // (From step to step.)
      walk: t <= 0 || k < 0 ? 0 : mix(k ? Math.max(long[k + 1], long[k + 2]) : 0, k < n - 1 ? Math.max(long[k + 2], long[k + 3]) : 0, smooth(clamp((t - (k ? lands[k - 1] : 0)) / (lands[k] - (k ? lands[k - 1] : 0))))),
    };
  };

  // How far his heel is up as step k leaves the ground, and how long it takes to come up; and how far his toes are as it is set
  // down again.
  const peel = k => 0.2 + (PEEL - 0.2) * long[k + 1];
  const peels = k => Math.min(PEELS, lifts[k]);
  const strike = k => HEEL * long[k + 2];
  // A foot in its place, a moment after it was set down there or before it is lifted.
  const planted = (j, t) => {
    const down = j < 2 ? Infinity : t - lands[j - 2];
    const a = j < n ? clamp(1 - (lifts[j] - t) / peels(j)) : 0;

    return ankle(stands[j], (j < 2 ? 0 : -strike(j - 2) * (1 - smooth(clamp(down / 0.12)))) + (j < n ? peel(j) * a * a : 0), unit);
  };
  // In the air, step k at q (0 to 1) of it: on from how it left the ground to how it is set down, over what is in its way and over
  // the ground between the two places, wherever that stands up (by `hump`; `sunk`: how far into it the foot would be without).
  const arch = q => smooth(clamp(q / 0.36)) * smooth(clamp((1 - q) / 0.36));
  const flying = (k, q, hump) => {
    const wide = lands[k] - lifts[k];
    const [heel, toes, { over }] = [peel(k), -strike(k), prints[k]];
    const [left, set] = [ankle(stands[k], heel, unit), ankle(stands[k + 2], toes, unit)];
    const step = Math.hypot(set.x - left.x, set.z - left.z) / unit;
    // (On at the speed with which it was rolling over its toes.)
    const leaves = ((rolled(heel).ahead - rolled(heel * (1 - 0.02 / peels(k)) ** 2).ahead) / 0.02) * wide;
    const done = over ? smooth(clamp((q - 0.1) / 0.8)) : hermite(q, 0, Math.min(1, leaves / Math.max(0.05, step)), 1, 0);
    const pitch = hermite(q, heel, Math.min(1.6, (2 * heel * wide) / peels(k)), toes, 0) - (over ? 0.35 * Math.sin(Math.PI * q) ** 2 : 0);
    const slope = mix(stands[k].slope, stands[k + 2].slope, smooth(q));
    const [x, z, yaw] = [mix(left.x, set.x, done), mix(left.z, set.z, done), left.yaw + wrap(set.yaw - left.yaw) * smooth(q)];
    const line = mix(left.y, set.y, done) - mix(rolled(heel).up, rolled(toes).up, done);
    const high = LIFT * Math.sin(Math.PI * q) ** 2 + (over ? (over.high + 0.045) * smooth(clamp(q / 0.4)) * smooth(clamp((1 - q) / 0.38)) : 0);

    return {
      x, z, y: line + hump * arch(q) + rolled(pitch).up + high, yaw, pitch: slope + pitch,
      sunk: Math.max(...[BOOT.heel, 0, BOOT.ball, BOOT.toe].map(d => floor(x + Math.sin(yaw) * d * unit, z + Math.cos(yaw) * d * unit) / unit + Math.tan(slope) * d)) - line,
    };
  };
  const humps = prints.map((print, k) => Array.from({ length: 17 }, (_, i) => 0.1 + 0.05 * i).reduce((most, q) => Math.max(most, flying(k, q, 0).sunk / arch(q)), 0));
  const footAt = (foot, t) => {
    let k = (foot + leads) % 2 - 2;

    while (k + 2 < n && lifts[k + 2] <= t) {
      k += 2;
    }

    return k < 0 || t >= lands[k] ? planted(k + 2, t) : flying(k, (t - lifts[k]) / (lands[k] - lifts[k]), humps[k]);
  };
  // His hips, all the way (every GRID seconds): as high as his legs reach, and lower for a while before and after his legs need them
  // to be low, so that they sink and rise gently.
  const reached = Array.from({ length: Math.ceil(lasts / GRID) + 1 }, (_, i) => {
    const t = Math.min(lasts, i * GRID);
    const moves = smooth(clamp(t / 0.2)) * smooth(clamp((lasts - t) / 0.2));

    return hipsOver([footAt(0, t), footAt(1, t)], body(t), unit, GIVES[0] + GIVES[1] * moves, 0.03 * moves);
  });
  const eased = reached.map((_, i) => reached.reduce((low, high, j) => Math.min(low, high + (YIELDS / 2) * ((i - j) * GRID) ** 2), Infinity));
  const heights = eased.map((high, i) => {
    const wide = Math.min(4, i, eased.length - 1 - i);
    let [sum, all] = [0, 0];

    for (let d = -wide; d <= wide; d++) {
      const weight = wide + 1 - Math.abs(d);

      sum += weight * eased[i + d];
      all += weight;
    }

    return sum / all;
  });
  const hipsAt = t => {
    const at = clamp(t / GRID, 0, heights.length - 1);
    const i = Math.min(heights.length - 2, Math.floor(at));

    return mix(heights[i], heights[i + 1], at - i);
  };

  return {
    lasts,
    at(t) {
      const p = body(t);
      const feet = [footAt(0, t), footAt(1, t)];
      // Over the foot that bears him while the other one is in the air.
      const next = k => (k < n - 1 ? lifts[k + 1] : lasts + EARLY);
      const k = lifts.findIndex((lift, i) => t >= lift - EARLY && t < next(i) - EARLY);
      const bears = k < 0 ? 0 : ((k + leads) % 2 ? 1 : -1) * Math.sin(Math.PI * clamp((t - lifts[k] + EARLY) / (next(k) - lifts[k]))) * (0.35 + 0.65 * p.walk);
      const swing = ((feet[0].x - feet[1].x) * Math.sin(p.yaw) + (feet[0].z - feet[1].z) * Math.cos(p.yaw)) / unit;

      return {
        ...p,
        feet,
        hips: hipsAt(t),
        lead: wrap(body(t + 0.24).yaw - p.yaw) * smooth(clamp(t / 0.24)),
        sway: SWAY * bears,
        list: LIST * bears,
        twist: -TWIST * clamp(swing / 0.6, -1, 1),
        swing,
      };
    },
  };
}

// --- A leg, from the hip to a foot -----------------------------------------------------------------------------------

const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const scale = (a, k) => a.map(v => v * k);
const plus = (a, b) => a.map((v, i) => v + b[i]);
const minus = (a, b) => a.map((v, i) => v - b[i]);
const unitOf = a => scale(a, 1 / (Math.hypot(...a) || 1));
// Matrices (3 x 3, row by row): a transposed times b; and the turn that takes the unit vectors x, y (at right angles) to X, Y.
const under = (a, b) => Array.from({ length: 9 }, (_, i) => a[i / 3 | 0] * b[i % 3] + a[(i / 3 | 0) + 3] * b[i % 3 + 3] + a[(i / 3 | 0) + 6] * b[i % 3 + 6]);
const taking = (x, y, X, Y) => {
  const [z, Z] = [cross(x, y), cross(X, Y)];

  return Array.from({ length: 9 }, (_, i) => X[i / 3 | 0] * x[i % 3] + Y[i / 3 | 0] * y[i % 3] + Z[i / 3 | 0] * z[i % 3]);
};

// Bends a leg of `figure` (`bones`: its thigh, its shin and its foot; `joints`: where they turn, at rest; both of the leg on this
// side) so that its ankle comes to `at` (in the figure's space), its knee pointing `knee` (an angle about y), the foot
// `yaw` and `pitch` (toes down). `hips`: the bone that it hangs from.
export function bend(figure, hips, bones, joints, { at, yaw, pitch, knee }) {
  const m = figure.bone(hips);
  const frame = [m[0], m[1], m[2], m[4], m[5], m[6], m[8], m[9], m[10]];
  const into = d => [0, 1, 2].map(i => frame[i] * d[0] + frame[i + 3] * d[1] + frame[i + 6] * d[2]);
  const reaching = minus(into(minus(at, [m[3], m[7], m[11]])), joints[0]);
  const [thigh, shin] = [minus(joints[1], joints[0]), minus(joints[2], joints[1])];
  const [f, g] = [Math.hypot(...thigh), Math.hypot(...shin)];
  const far = clamp(Math.hypot(...reaching), Math.abs(f - g) + 0.02, f + g - 1e-4);
  const toward = unitOf(reaching);
  const pole = into([Math.sin(knee), 0, Math.cos(knee)]);
  const out = unitOf(minus(pole, scale(toward, dot(pole, toward))));
  const alpha = Math.acos(clamp((f * f + far * far - g * g) / (2 * f * far), -1, 1));
  const down = plus(scale(toward, Math.cos(alpha)), scale(out, Math.sin(alpha)));
  const on = unitOf(minus(scale(toward, far), scale(down, f)));
  const hinge = unitOf(cross(out, toward));
  // (At rest the knee turns about x, across the thigh and the shin.)
  const rest = v => unitOf(minus([1, 0, 0], scale(v, v[0])));
  const [u, w] = [unitOf(thigh), unitOf(shin)];
  const [upper, lower] = [taking(u, rest(u), down, hinge), taking(w, rest(w), on, hinge)];
  const [c, s, cy, sy] = [Math.cos(pitch), Math.sin(pitch), Math.cos(yaw), Math.sin(yaw)];
  const foot = under(frame, [cy, sy * s, sy * c, 0, c, -s, -sy, cy * s, cy * c]);

  figure.orient(bones[0], upper);
  figure.orient(bones[1], under(upper, lower));
  figure.orient(bones[2], under(lower, foot));
}
