// An animal on four legs in the river crossing (scenes/river.js: the wolf and the goat): how it stands, walks and leaps. Its
// feet come first. A foot stays where it was set down, whatever the ground is like there, until it is lifted, and it is set
// down again where it will be under the animal halfway through its next stand. The body goes its way above the feet, along
// the slope of the ground, and each leg reaches from the one to the other, bent by inverse kinematics. In a leap the hind legs
// push the body off, it flies as a thrown body does, and the forelegs catch it.
//
// Lengths are in the animal's own metres, side on: [y, z], y up and z ahead, from the ground under its middle.

const GRAVITY = 9.8;
// How much of a cycle of its walk each foot stands on the ground, and the most that a step lifts it.
const STANDS = 0.6;
const LIFT = 0.05;
// How far a shoulder blade draws its leg up in the air.
const DRAWN = 0.055;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = t => t * t * (3 - 2 * t);
const mix = (a, b, t) => a + (b - a) * t;
// A cubic from a to b, with the slopes p and q at its ends.
const hermite = (t, a, p, b, q) => a + (b - a) * smooth(t) + t * (1 - t) * ((1 - t) * p - t * q);
// A point [y, z] turned by an angle (about x), and the angle of a way from straight down (ahead: negative).
const turn = ([y, z], angle) => [y * Math.cos(angle) - z * Math.sin(angle), y * Math.sin(angle) + z * Math.cos(angle)];
const way = ([y, z]) => Math.atan2(-z, -y);
const sum = (a, b) => [a[0] + b[0], a[1] + b[1]];
const less = (a, b) => [a[0] - b[0], a[1] - b[1]];
const times = (a, k) => [a[0] * k, a[1] * k];
const long = a => Math.hypot(a[0], a[1]);

// An animal's measures, from its skeleton ([bone, parent, pivot]; the bones as in wolf.js and goat.js: its trunk, its forelegs, its
// hind legs) and, of its forefeet and its hind feet, where the sole begins and ends (`sole`: z of the heel and of the toes), how much
// further ahead than at rest they are set down in its walk (`under`), how much of the ground's slope they take on (`flat`), how far
// they lean forward as they leave the ground (`push`) and how far they fold in the air (`fold`; radians). The legs: left fore, right fore, left hind, right hind; `after`: when in the
// cycle of its walk each is set down (left hind, left fore, right hind, right fore).
export function quadruped(skeleton, { fore, hind }) {
  const pivot = Object.fromEntries(skeleton.map(([bone, , at]) => [bone, at]));
  const leg = (bones, after, { sole: [heel, toe], ...how }) => ({
    bones,
    after,
    front: bones.length === 2,
    aside: pivot[bones[bones.length - 1]][0],
    joints: bones.map(bone => pivot[bone].slice(1)),
    heel: [0, heel],
    toe: [0, toe],
    sole: [0, (heel + toe) / 2],
    ...how,
  });

  return {
    middle: pivot[1].slice(1),
    legs: [leg([5, 6], 0.25, fore), leg([7, 8], 0.75, fore), leg([9, 10, 13], 0, hind), leg([11, 12, 14], 0.5, hind)],
  };
}

// A leg whose foot (the middle of its sole) is at [y, z, aside from where it is at rest] on ground that slopes down ahead by
// `slope` and leans forward by `lean` more (it rolls over its toes; back, over its heel), as the body stands: `height` higher
// than on level ground, `ahead`, and turned by `pitch`. Returns the turns of its bones, how far its upper end shifts in the
// body's frame (y, z), and how far it swings aside. The shoulder blade of a foreleg slides up as the leg bears the weight and
// down as it reaches, and swings with it (`raised`: how much of its own accord it draws the leg up instead, in the air); the
// pelvis gives a little where a hind leg would be stretched to the full.
function limb(leg, { middle }, { height, ahead = 0, pitch }, [y, z, aside = 0], slope, leans, raised = 0) {
  const { joints, front } = leg;
  const root = sum([middle[0] + height, middle[1] + ahead], turn(less(joints[0], middle), pitch));
  const swung = front ? clamp(0.16 * (z - ahead - leg.sole[1]), -0.05, 0.05) : 0;
  const top = [root[0], root[1] + swung];
  // The last joint (the wrist, the hock), over the foot, which lies along the slope.
  const lean = leg.flat * slope + leans;
  const edge = lean > slope ? leg.toe : leg.heel;
  const from = edge[1] - leg.sole[1];
  const end = sum([top[0] - Math.hypot(top[0] - y, aside) - Math.tan(slope) * from, z + from], turn(less(joints[joints.length - 1], edge), lean));
  const reaching = less(end, top);
  const d = long(reaching);
  const out = Math.atan2(aside, top[0] - y);

  if (front) {
    const bone = less(joints[1], joints[0]);
    const slides = mix(long(bone) - d, DRAWN, raised);
    const turned = way(reaching) - way(bone);

    return [turned - pitch, lean - turned, ...turn(sum(times(reaching, -slides / d), [0, swung]), -pitch), out];
  }

  const [thigh, shank] = [less(joints[1], joints[0]), less(joints[2], joints[1])];
  const [f, g] = [long(thigh), long(shank)];
  const [near, give] = [0.9 * (f + g), 0.07 * (f + g)];
  const bent = d < near ? Math.max(d, Math.abs(f - g) + 0.02) : near + give * (1 - Math.exp((near - d) / give));
  const along = way(reaching);
  const first = along - Math.acos((f * f + bent * bent - g * g) / (2 * f * bent));
  const second = way(less(turn([-bent, 0], along), turn([-f, 0], first)));
  const [one, two] = [first - way(thigh), second - way(shank)];

  return [one - pitch, two - one, lean - two, ...turn(times(reaching, Math.max(0, d - bent) / d), -pitch), out];
}

// How the body stands where the ground under its forefeet and under its hind feet is so high (metres): along the slope.
export function footing({ legs }, before, behind) {
  const [front, back] = [legs[0].sole[1], legs[2].sole[1]];

  return { height: before + ((behind - before) * front) / (front - back), ahead: 0, pitch: Math.atan2(behind - before, front - back) };
}

// How a walk moves the body, at u of its cycle (`much`: 0 standing to 1): it sinks a little, and over each foreleg that it passes
// its shoulders rise, over each hind leg its hips.
export function sway({ legs }, u, much) {
  const [shoulders, hips] = [legs[0], legs[2]].map(leg => much * (-0.014 + 0.007 * Math.cos(4 * Math.PI * (u - leg.after - STANDS / 2))));
  const [front, back] = [legs[0].joints[0][1], legs[2].joints[0][1]];

  return { height: mix(hips, shoulders, -back / (front - back)), pitch: Math.atan2(hips - shoulders, front - back) };
}

// A way through points ([x, z] in the scene), measured: { length, at(d) -> [x, z, yaw] }.
export function route(points) {
  const samples = [];
  const at = i => points[clamp(i, 0, points.length - 1)];

  for (let i = 0; i < points.length - 1; i++) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];

    for (let k = 0; k < 16; k++) {
      const t = k / 16;

      // (Catmull and Rom's spline: through every point.)
      samples.push([0, 1].map(j => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t
        + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t)));
    }
  }

  samples.push(at(points.length - 1));

  const lengths = [0];

  for (let i = 1; i < samples.length; i++) {
    lengths.push(lengths[i - 1] + long(less(samples[i], samples[i - 1])));
  }

  const length = lengths[lengths.length - 1];
  const place = d => {
    let i = 1;

    while (i < lengths.length - 1 && lengths[i] < d) {
      i += 1;
    }

    const t = clamp((d - lengths[i - 1]) / Math.max(1e-6, lengths[i] - lengths[i - 1]));

    return [0, 1].map(j => mix(samples[i - 1][j], samples[i][j], t));
  };

  return {
    length,
    at(d) {
      const [x, z] = place(d);
      const [ax, az] = place(Math.max(0, d - 0.07));
      const [bx, bz] = place(Math.min(length, d + 0.07));

      return [x, z, Math.atan2(bx - ax, bz - az)];
    },
  };
}

const wrap = a => a - 2 * Math.PI * Math.round(a / (2 * Math.PI));

// How fast it turns, on the whole (radians a second), and how long it takes at least to get up to its pace and to come to a stand
// (seconds).
const TURNS = 1.1;
const RAMP = 0.6;

// A walk through points, at `speed` (scene units a second). It faces the way it goes; but it faced another way before (`from`), and
// must face another in the end (`to`): it gets up to its pace as it turns the first way, and slows down as it turns the last.
// Returns { lasts, at(t) -> { x, z, yaw, walk: how much it walks, 0 to 1 } }; before and after, it stands still.
export function walkThrough(points, { speed, from, to }) {
  const { length, at } = route(points);
  const [starts, ends] = [Math.abs(wrap(at(0)[2] - from)), Math.abs(wrap(to - at(length)[2]))].map(angle => Math.max(RAMP, angle / TURNS));
  const lasts = Math.max(starts + ends, length / speed + (starts + ends) / 2);
  const top = length / (lasts - (starts + ends) / 2);
  // How far a ramp has brought it, `a` (0 to 1) into it, as a part of its whole length at the full pace.
  const ramp = a => a * a * a * (1 - a / 2);

  return {
    lasts,
    at(time) {
      const t = clamp(time, 0, lasts);
      const left = lasts - t;
      const [a, b] = [clamp(t / starts), clamp(left / ends)];
      const gone = top * (starts * ramp(a) + Math.max(0, Math.min(t, lasts - ends) - starts) + ends * (0.5 - ramp(b)));
      const [x, z, heading] = at(gone);
      const yaw = from + wrap(heading - from) * smooth(a);

      return { x, z, yaw: yaw + wrap(to - yaw) * smooth(1 - b), walk: (top / speed) * Math.min(smooth(a), smooth(b)) };
    },
  };
}

// Where in the cycle it must set out at `begin` so that its last steps bring its feet under it soonest once it stops at `stop`:
// the forefeet first, a hind foot last (REST: how much of a cycle that takes).
export const REST = 0.33;
export const setOut = (begin, stop, period) => ((((1.17 - (stop - begin) / period) % 1) + 1) % 1);

// Where its feet are, t seconds into a way: `at(t)` tells where it is ({ x, z, yaw, walk }: in the scene, how much it walks), from
// `begin` to `end`; `period`: the seconds of a cycle; `first`: where in the cycle it sets out; `unit`: its metre in the scene.
// For each leg: { x, z: in the scene, air: how far it is through a step (0 on the ground, to 1), step: how long that is (metres) }.
export function tread({ legs }, t, { begin, end, period, first, at, unit }) {
  return legs.map(leg => {
    const from = begin + (leg.after - first) * period;
    const n = Math.floor((t - from) / period);
    const lifts = j => from + (j + STANDS) * period;
    // Where it stands the j-th time: under the animal as it is halfway through (its first place, if there is no time for the
    // step before).
    const stands = j => {
      const middle = from + (j + STANDS / 2) * period;
      const p = at(lifts(j - 1) < begin - 0.5 * (1 - STANDS) * period ? begin : clamp(middle, begin, end));
      const [c, s] = [Math.cos(p.yaw), Math.sin(p.yaw)];
      const ahead = leg.sole[1] + leg.under * p.walk;

      return [p.x + (c * leg.aside + s * ahead) * unit, p.z + (-s * leg.aside + c * ahead) * unit];
    };
    const here = stands(n);
    const off = Math.max(lifts(n), begin);

    if (t <= off) {
      return { x: here[0], z: here[1], air: 0, step: 0 };
    }

    const there = stands(n + 1);
    const air = clamp((t - off) / (from + (n + 1) * period - off));
    const done = smooth(air);

    return { x: mix(here[0], there[0], done), z: mix(here[1], there[1], done), air, step: Math.hypot(there[0] - here[0], there[1] - here[1]) / unit };
  });
}

// Its legs as it stands or walks: the body as it stands (as for limb), the slope of the ground, how much it walks, and its feet:
// each [y (the ground under it), z, aside, air, step], as tread() has them, from where it is.
export function legsOn(body, stance, slope, walk, feet) {
  return body.legs.map((leg, k) => {
    const [y, z, aside, air, step] = feet[k];
    const e = z - (stance.ahead || 0) - leg.sole[1] - leg.under * walk;
    const much = Math.min(1, step / 0.45);
    const lean = (e > 0 ? -0.1 * smooth(clamp(e / 0.25)) : leg.push * smooth(clamp((-e - 0.05) / 0.23))) + leg.fold * much * Math.sin(Math.PI * air ** 0.72) ** 2;

    return limb(leg, body, stance, [y + LIFT * much * Math.sin(Math.PI * air ** 0.85) ** 2, z, aside], slope, lean,
      much * smooth(clamp(Math.min(air, 1 - air) / 0.3)));
  });
}

// A curve through keys, [t, ...values] in the order of t: its slope at each that of the line from the one before to the one
// after; at the first and at the last it is given.
export function through(keys, t, starts, ends) {
  let i = 0;

  while (i < keys.length - 2 && t > keys[i + 1][0]) {
    i += 1;
  }

  const slope = (j, k) => (j === 0 ? starts[k] : j === keys.length - 1 ? ends[k]
    : (keys[j + 1][k + 1] - keys[j - 1][k + 1]) / (keys[j + 1][0] - keys[j - 1][0]));
  const [a, b] = [keys[i], keys[i + 1]];
  const wide = b[0] - a[0];
  const u = clamp((t - a[0]) / wide);

  return a.slice(1).map((v, k) => hermite(u, v, slope(i, k) * wide, b[k + 1], slope(i + 1, k) * wide));
}

// How it leaps into the boat, over a thwart, out of the boat, and for joy: for how long (seconds) it gathers itself, pushes
// off, flies and lands; how its body is turned as it gathers itself, as it leaves the ground (its head up) and as it comes
// down again; how low it gathers, how high its body is as it leaves the ground and as it touches it again (metres), and how much of
// the landing it takes to stand as it should; how early its forefeet leave the ground, and how late its hind feet touch it
// (seconds), and how these lean then; and its legs in the air, from when they leave the ground (0) to when they touch it (1): the
// turns of a foreleg's shoulder and wrist, tucked up and then reaching out, and of a hind leg's hip, stifle and hock,
// stretched out behind, drawn up and brought forward.
export const LEAPS = {
  in: {
    times: [0.148, 0.2, 0.535, 0.195], turned: [-0.327, -0.618, -0.039], low: -0.055, high: 0.082, met: 0.002, settles: 0.9, early: 0.14, late: 0.046, lean: 0.074,
    tucked: [[0.22, -0.416, 2.147], [0.774, -0.832, 1.062]], trailed: [[0.241, 0.708, 0.579, -0.449], [0.724, -0.846, 0.944, -1.016]],
  },
  over: {
    times: [0.12, 0.15, 0.344, 0.197], turned: [-0.219, -0.648, 0.055], low: -0.05, high: 0.075, met: 0.004, settles: 0.905, early: 0.008, late: 0.073, lean: 0.01,
    tucked: [[0.276, 0.102, 1.841], [0.7, -0.929, 1.124]], trailed: [[0.304, 0.49, 0.646, -0.537], [0.693, -0.563, 0.989, -1.081]],
  },
  out: {
    times: [0.129, 0.157, 0.441, 0.208], turned: [-0.363, -0.9, 0.096], low: -0.069, high: 0.125, met: -0.006, settles: 0.807, early: 0.09, late: 0.08, lean: -0.235,
    tucked: [[0.214, -0.423, 2.2], [0.722, -1.175, 0.978]], trailed: [[0.241, 0.393, 1.062, -0.628], [0.764, -0.636, 1.282, -1.067]],
  },
  joy: {
    times: [0.178, 0.157, 0.28, 0.17], turned: [-0.162, -0.385, 0.068], low: -0.036, high: 0.02, met: 0.001, settles: 0.892, early: 0.001, late: 0.043, lean: 0.002,
    tucked: [[0.351, -0.398, 1.012], [0.697, -0.403, 0.708]], trailed: [[0.394, 0.304, 0.398, -0.337], [0.695, -0.012, 0.596, -0.604]],
  },
};
export const lastsLeap = ({ times: parts }) => parts.reduce((a, b) => a + b);

// An animal's leap, t seconds into it, `far` ahead. `from` and `to`: how it stands before it and after it, { stance (as for limb),
// feet: [y, z, aside] each } (its pitch is that of the ground): the heights from the ground where it starts, the rest from where its middle is then. It gathers itself,
// sinking on its hind legs; its forefeet leave the ground, its hind legs push it off; it flies as a thrown body does; it
// lands on its forefeet, and its hind feet come down behind them. A foot on the ground stays where it is. Returns how far
// it has come, how high its body is above how it stands on level ground there and how it is turned; the poses of its
// legs (as limb() has them); and how much it pushes off and how much it reaches for the ground, for its neck and its tail.
export function leap(t, how, { far, from, to, body }) {
  const { times: [gather, push, flight, land], turned, low, high, met, settles, early, late, tucked, trailed } = how;
  const [first, last] = [from.stance, to.stance];
  const off = gather + push;
  const lands = off + flight;
  const held = 0.05 * Math.min(1, far);
  // Along: a steady push up to its speed, steadily on in the air, and to a stand, most of it at once. Up: as fast as it must
  // be to come down where it does.
  const speed = (far + held) / (push / 2 + flight + land / 3);
  const meets = last.height + met;
  const climb = (meets - first.height - high) / flight + (GRAVITY * flight) / 2;
  const spin = (turned[2] + last.pitch - turned[1]) / flight;
  // How it is at a time: { ahead, height, pitch }.
  const state = at => {
    if (at < gather) {
      const a = smooth(clamp(at / gather));

      return { ahead: -held * a, height: first.height + low * a, pitch: first.pitch + (turned[0] - first.pitch) * a };
    }

    if (at < off) {
      const a = (at - gather) / push;

      return {
        ahead: -held + (speed * push * a * a) / 2,
        height: hermite(a, first.height + low, 0, first.height + high, climb * push),
        pitch: hermite(a, turned[0], 0, turned[1], spin * push),
      };
    }

    if (at < lands) {
      const a = at - off;

      return { ahead: (speed * push) / 2 - held + speed * a, height: first.height + high + climb * a - (GRAVITY * a * a) / 2, pitch: turned[1] + spin * a };
    }

    const a = clamp((at - lands) / land);
    const [soon, b] = [settles * land, clamp(a / settles)];

    return {
      ahead: far - ((speed * land) / 3) * (1 - a) ** 3,
      height: hermite(b, meets, (climb - GRAVITY * flight) * soon, last.height, 0),
      pitch: hermite(b, turned[2] + last.pitch, spin * soon, last.pitch, 0),
    };
  };
  // A leg on the ground at a time, before the leap or after it. (A hind foot leans back as the animal gathers itself, forward as
  // it pushes, and as it is set down again; a forefoot rolls over its toes as it leaves the ground.)
  const planted = (leg, k, at, after) => {
    const now = state(at);
    const [y, z, aside = 0] = (after ? to : from).feet[k];
    const lean = leg.front ? (after ? 0 : 0.3 * smooth(clamp((at - gather + early + 0.1) / 0.1)))
      : after ? how.lean * (1 - smooth(clamp((at - lands - late) / (land - late))))
        : at < gather ? -0.12 * smooth(clamp(at / gather)) : -0.12 + 0.92 * clamp((at - gather) / push) ** 1.6;

    return limb(leg, body, now, [y, z + (after ? far : 0), aside], (after ? last : first).pitch, lean);
  };
  const legs = body.legs.map((leg, k) => {
    // (The right feet a moment after the left ones.)
    const behind = k % 2 ? (leg.front ? 0.02 : 0.016) : 0;
    const [leaves, touches] = leg.front ? [gather - early + behind, lands + 0.03 + behind] : [off - 0.012 + behind, lands + late + behind];

    if (t <= leaves || t >= touches) {
      return planted(leg, k, t, t >= touches);
    }

    const wide = touches - leaves;
    const e = 0.004;
    const [a, b] = [planted(leg, k, leaves, false), planted(leg, k, touches, true)];
    const [a0, b1] = [planted(leg, k, leaves - e, false), planted(leg, k, touches + e, true)];
    const most = 5;

    return through([[0, ...a], ...(leg.front ? tucked : trailed).map(key => [...key, 0, 0, 0]), [1, ...b]], (t - leaves) / wide,
      a.map((v, i) => clamp(((v - a0[i]) / e) * wide, -most, most)), b.map((v, i) => clamp(((b1[i] - v) / e) * wide, -most, most)));
  });
  const { ahead, height, pitch } = state(t);

  return {
    gone: ahead,
    height,
    pitch,
    legs,
    push: Math.sin(Math.PI * clamp((t - gather) / (push + 0.6 * flight))),
    reach: Math.sin(Math.PI * clamp((t - off - 0.5 * flight) / (0.5 * flight + land))),
  };
}
