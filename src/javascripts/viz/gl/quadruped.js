// An animal on four legs in the river crossing (scenes/river.js: the wolf and the goat): how it stands, walks, runs and leaps. Its
// feet come first. A foot stays where it was set down, whatever the ground is like there, until it is lifted, and it is set
// down again where it will be under the animal halfway through its next stand. The body goes its way above the feet, along
// the slope of the ground, and each leg reaches from the one to the other, bent by inverse kinematics. In a leap the hind legs
// push the body off, it flies as a thrown body does, and the forelegs catch it. It runs up to the boat and leaps in as it runs
// (boards), and leaps out and runs on from where it lands, more and more slowly, to its place (leaves).
//
// Lengths are in the animal's own metres, side on: [y, z], y up and z ahead, from the ground under its middle.

const GRAVITY = 9.8;
// Its strides as it walks and as it runs: when in their cycle each foot is set down (left fore, right fore, left hind, right hind;
// in a run the hind feet push it off, one just after the other, and the forefeet catch it), for how much of it that foot stands on
// the ground, and how the body goes up and down over the shoulders and over the hips: how often in a cycle, how much lower than it
// stands, and how much higher it is over a leg that it passes (metres).
const WALK = { after: [0.25, 0.75, 0, 0.5], stands: 0.6, sways: [2, 0.014, 0.007] };
const RUN = { after: [0.5, 0.62, 0, 0.1], stands: 0.4, sways: [1, 0.02, -0.022] };
// The most that a step lifts a foot.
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
// they lean forward as they leave the ground (`push`) and how far they fold in the air (`fold`; radians). The legs: left fore,
// right fore, left hind, right hind.
export function quadruped(skeleton, { fore, hind }) {
  const pivot = Object.fromEntries(skeleton.map(([bone, , at]) => [bone, at]));
  const leg = (bones, { sole: [heel, toe], ...how }) => ({
    bones,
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
    legs: [leg([5, 6], fore), leg([7, 8], fore), leg([9, 10, 13], hind), leg([11, 12, 14], hind)],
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

// How it stands at `here` ({ x, z, yaw }) in a scene in which the ground is floor(x, z) high and its metre is `unit` long: { y: the
// ground under its middle (the scene's), stance: how its body lies along the slope (as for limb), feet: for each leg where it is
// (legOn) }. Its feet are at their places under it or, if they are given (tread), there; their heights are from y.
export function standing(body, here, { floor, unit }, feet = null, y = floor(here.x, here.z)) {
  const [c, s] = [Math.cos(here.yaw), Math.sin(here.yaw)];
  const high = (x, z) => (floor(x, z) - y) / unit;
  const [front, back] = [body.legs[0].sole[1], body.legs[2].sole[1]];
  const under = body.legs.map(({ aside, sole }) => high(here.x + (c * aside + s * sole[1]) * unit, here.z + (-s * aside + c * sole[1]) * unit));
  const [before, behind] = [(under[0] + under[1]) / 2, (under[2] + under[3]) / 2];

  return {
    y,
    stance: { height: before + ((behind - before) * front) / (front - back), ahead: 0, pitch: Math.atan2(behind - before, front - back) },
    feet: body.legs.map(({ aside, sole }, k) => {
      if (!feet) {
        return [under[k], sole[1], 0, 0, 0];
      }

      const { x, z, air, step } = feet[k];
      const [dx, dz] = [(x - here.x) / unit, (z - here.z) / unit];

      return [high(x, z), s * dx + c * dz, c * dx - s * dz - aside, air, step];
    }),
  };
}

// How it stands on the floorboards of a boat, so high above where the heights are measured from.
export const onBoards = ({ legs }, high = 0) => ({ stance: { height: high, ahead: 0, pitch: 0 }, feet: legs.map(({ sole }) => [high, sole[1], 0, 0, 0]) });

// How its strides move the body, at u of their cycle (`much`: 0 standing to 1).
export function sway({ legs }, u, much, { after, stands, sways: [often, low, high] } = WALK) {
  const [shoulders, hips] = [0, 2].map(k => much * (high * Math.cos(2 * Math.PI * often * (u - after[k] - stands / 2)) - low));
  const [front, back] = [legs[0].joints[0][1], legs[2].joints[0][1]];

  return { height: mix(hips, shoulders, -back / (front - back)), pitch: Math.atan2(hips - shoulders, front - back) };
}

// A way through points ([x, z] in the scene), measured: { length, at(d) -> [x, z, yaw] }.
export function route(points) {
  const samples = [];
  const at = i => points[clamp(i, 0, points.length - 1)];

  for (let i = 0; i < points.length - 1; i++) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    // (Catmull and Rom's spline, through every point; how steep it is there goes by how long the pieces on both sides are, or it
    // would swing out where a short one follows a long one.)
    const [h0, h, h1] = [long(less(b, a)), long(less(c, b)) || 1, long(less(d, c))];

    for (let k = 0; k < 16; k++) {
      const t = k / 16;

      samples.push([0, 1].map(j => {
        const v = (c[j] - b[j]) / h;
        const p = h0 ? (((b[j] - a[j]) / h0) * h + v * h0) / (h0 + h) : v;
        const q = h1 ? (((d[j] - c[j]) / h1) * h + v * h1) / (h + h1) : v;

        return hermite(t, b[j], p * h, c[j], q * h);
      }));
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

// How many cycles of its strides are a run's: for a leg, the first so many of its own (the hind feet land after the forefeet).
const gaitOf = (k, j, runs) => (j < runs + (k > 1 ? 1 : 0) ? RUN : WALK);
// When a leg is set down for the j-th time, on a way as in tread.
const sets = (k, j, { begin, period, first, runs = -Infinity }) => begin + (j + gaitOf(k, j, runs).after[k] - first) * period;

// Where its feet are, t seconds into a way: `at(t)` tells where it is ({ x, z, yaw, walk }: in the scene, how much it walks), from
// `begin` to `end`; `period`: the seconds of a cycle; `first`: where in the cycle it sets out; `runs`: how many cycles it runs, before
// it walks; `lands`: whether it comes out of the air, and not from standing; `unit`: its metre in the scene.
// For each leg: { x, z: in the scene, air: how far it is through a step (0 on the ground, to 1), step: how long that is (metres) }.
export function tread({ legs }, t, way) {
  const { begin, end, period, first, at, unit, runs = -Infinity, lands = false } = way;

  return legs.map((leg, k) => {
    let n = Math.floor((t - begin) / period + first) - 2;

    while (sets(k, n + 1, way) <= t) {
      n += 1;
    }

    const lifts = j => sets(k, j, way) + gaitOf(k, j, runs).stands * period;
    // Where it stands the j-th time: under the animal as it is halfway through (its first place, if there is no time for the
    // step before).
    const stands = j => {
      const middle = (sets(k, j, way) + lifts(j)) / 2;
      const p = at(!lands && lifts(j - 1) < begin - 0.5 * (sets(k, j, way) - lifts(j - 1)) ? begin : clamp(middle, begin, end));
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
    const air = clamp((t - off) / (sets(k, n + 1, way) - off));
    const done = smooth(air);

    return { x: mix(here[0], there[0], done), z: mix(here[1], there[1], done), air, step: Math.hypot(there[0] - here[0], there[1] - here[1]) / unit };
  });
}

// The k-th of its legs as it stands, walks or runs: the body as it stands (as for limb), the slope of the ground, how much it walks,
// and its foot: [y (the ground under it), z, aside, air, step], as tread() has them, from where it is. And all of them.
function legOn(body, k, stance, slope, walk, [y, z, aside, air, step]) {
  const leg = body.legs[k];
  const e = z - (stance.ahead || 0) - leg.sole[1] - leg.under * walk;
  const much = Math.min(1, step / 0.45);
  const lean = (e > 0 ? -0.1 * smooth(clamp(e / 0.25)) : leg.push * smooth(clamp((-e - 0.05) / 0.23))) + leg.fold * much * Math.sin(Math.PI * air ** 0.72) ** 2;

  return limb(leg, body, stance, [y + LIFT * much * Math.sin(Math.PI * air ** 0.85) ** 2, z, aside], slope, lean,
    much * smooth(clamp(Math.min(air, 1 - air) / 0.3)));
}

export const legsOn = (body, stance, slope, walk, feet) => feet.map((foot, k) => legOn(body, k, stance, slope, walk, foot));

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

// How it leaps into the boat (from a run), out of it, and for joy: for how long (seconds) it gathers itself, pushes off and lands;
// how its body is turned as it gathers itself, as it leaves the ground (its head up) and as it comes
// down again; how low it gathers, how high its body is as it leaves the ground and as it touches it again (metres), and how much of
// the landing it takes to stand as it should; how early its forefeet leave the ground, and how late its hind feet touch it
// (seconds), and how these lean then; and its legs in the air, from when they leave the ground (0) to when they touch it (1): the
// turns of a foreleg's shoulder and wrist, tucked up and then reaching out, and of a hind leg's hip, stifle and hock,
// stretched out behind, drawn up and brought forward.
const LEAPS = {
  in: {
    times: [0.07, 0.17, 0.21], turned: [-0.2, -0.46, 0.05], low: -0.045, high: 0.07, met: 0.002, settles: 0.9, late: 0.06, lean: 0.074,
    tucked: [[0.22, -0.416, 2.147], [0.774, -0.832, 1.062]], trailed: [[0.2, 0.6, 0.75, -0.65], [0.62, -0.75, 1.2, -1.25]],
  },
  out: {
    times: [0.129, 0.157, 0.208], turned: [-0.33, -0.66, 0.096], low: -0.069, high: 0.11, met: -0.006, settles: 0.807, early: 0.09, late: 0.08, lean: -0.235,
    tucked: [[0.214, -0.423, 2.2], [0.722, -1.175, 0.978]], trailed: [[0.241, 0.393, 1.062, -0.628], [0.764, -0.636, 1.282, -1.067]],
  },
  joy: {
    times: [0.178, 0.157, 0.17], turned: [-0.162, -0.385, 0.068], low: -0.036, high: 0.02, met: 0.001, settles: 0.892, early: 0.001, late: 0.043, lean: 0.002,
    tucked: [[0.351, -0.398, 1.012], [0.697, -0.403, 0.708]], trailed: [[0.394, 0.304, 0.398, -0.337], [0.695, -0.012, 0.596, -0.604]],
  },
};
// How long it is in the air (seconds): for joy, and over so many metres.
const JUMPS = 0.28;
const flies = far => 0.27 + 0.1 * far;
// How far it draws back as it gathers itself to leap from where it stands (metres).
const DRAWS = 0.05;
// How it comes to a halt at its place (the more, the more gently), and how fast it turns round there (radians a second).
const STOPS = 1.9;
const ROUND = 3.2;

// Its body and its legs in a leap: it gathers itself, sinking on its hind legs; its forefeet leave the ground, its hind legs push it
// off; it flies as a thrown body does; it lands on its forefeet, and its hind feet come down behind them. `how` it leaps, for how
// long it is in the air (`flight`), how its body is as it begins (`first`) and from when it has landed (`last(t)`; both as for limb, {
// height, pitch }); its k-th leg on the ground, for the body as it is then: `before(k, t, stance)` and `after(k, t, stance)`; and
// when each leg leaves the ground and touches it again (`leaves`, `touches`). All times are from its beginning. Returns { off,
// lands: when it leaves the ground and touches it again, lasts, at(t) } : how it is then, as for limb, with `legs`, and how much it pushes off
// and how much it reaches for the ground, for its neck and its tail.
function leaping(how, flight, { first, last, before, after, leaves, touches }) {
  const { times: [gather, push, land], turned, low, high, met, settles, tucked, trailed } = how;
  const off = gather + push;
  const lands = off + flight;
  const stands = last(lands + land);
  // Up: as fast as it must be to come down where it does.
  const meets = stands.height + met;
  const climb = (meets - first.height - high) / flight + (GRAVITY * flight) / 2;
  const spin = (turned[2] + stands.pitch - turned[1]) / flight;
  const state = t => {
    if (t < gather) {
      const a = smooth(clamp(t / gather));

      return { height: first.height + low * a, pitch: mix(first.pitch, turned[0], a) };
    }

    if (t < off) {
      const a = (t - gather) / push;

      return { height: hermite(a, first.height + low, 0, first.height + high, climb * push), pitch: hermite(a, turned[0], 0, turned[1], spin * push) };
    }

    if (t < lands) {
      const a = t - off;

      return { height: first.height + high + climb * a - (GRAVITY * a * a) / 2, pitch: turned[1] + spin * a };
    }

    if (t < lands + land) {
      const [soon, b] = [settles * land, clamp((t - lands) / (settles * land))];

      return { height: hermite(b, meets, (climb - GRAVITY * flight) * soon, stands.height, 0), pitch: hermite(b, turned[2] + stands.pitch, spin * soon, stands.pitch, 0) };
    }

    return last(t);
  };
  // (In the air a leg goes from how it leaves the ground to how it touches it, at the speeds that it has there.)
  const limbs = leaves.map((from, k) => {
    const [to, e, most] = [touches[k], 0.004, 5];
    const [a0, a] = [from - e, from].map(t => before(k, t, state(t)));
    const [b, b1] = [to, to + e].map(t => after(k, t, state(t)));
    const speeds = [[a0, a], [b, b1]].map(([one, two]) => two.map((v, i) => clamp(((v - one[i]) / e) * (to - from), -most, most)));
    const keys = [[0, ...a], ...(k < 2 ? tucked : trailed).map(key => [...key, 0, 0, 0]), [1, ...b]];

    return (t, stance) => (t <= from ? before(k, t, stance) : t >= to ? after(k, t, stance) : through(keys, (t - from) / (to - from), ...speeds));
  });

  return {
    off,
    lands,
    lasts: Math.max(lands + land, ...touches),
    at(t) {
      const stance = state(t);

      return {
        ...stance,
        ahead: 0,
        legs: limbs.map(leg => leg(t, stance)),
        push: Math.sin(Math.PI * clamp((t - gather) / (push + 0.6 * flight))),
        reach: Math.sin(Math.PI * clamp((t - off - 0.5 * flight) / (0.5 * flight + land))),
        u: 0,
      };
    },
  };
}

// When its feet leave the ground as it leaps from where it stands, and when they touch it as it lands on the spot (the right ones a
// moment after the left ones); and its k-th leg meanwhile, its foot where it is from the body (legOn). (A hind foot leans back as the animal
// gathers itself, forward as it pushes, and as it is set down again; a forefoot rolls over its toes as it leaves the ground.)
const lifted = ({ times: [gather, push], early }) => [gather - early, gather - early + 0.02, gather + push - 0.012, gather + push + 0.004];
const landed = ({ late }, lands) => [lands + 0.03, lands + 0.05, lands + late, lands + late + 0.016];
const braced = (body, { times: [gather, push], early }) => (k, t, stance, foot, slope = 0) => limb(body.legs[k], body, stance, foot, slope,
  k < 2 ? 0.3 * smooth(clamp((t - gather + early + 0.1) / 0.1))
    : t < gather ? -0.12 * smooth(clamp(t / gather)) : -0.12 + 0.92 * clamp((t - gather) / push) ** 1.6);
const caught = (body, { times: [, , land], late, lean }, lands) => (k, t, stance, foot, slope = 0) => limb(body.legs[k], body, stance, foot, slope,
  k < 2 ? 0 : lean * (1 - smooth(clamp((t - lands - late) / (land - late)))));

// It jumps for joy where it stands: { lasts, at(t) } (leaping), for how it stands there (standing).
export function jumps(body, { stance, feet }) {
  const how = LEAPS.joy;
  const lands = how.times[0] + how.times[1] + JUMPS;
  const [up, down] = [braced(body, how), caught(body, how, lands)];

  return leaping(how, JUMPS, {
    first: stance, last: () => stance, leaves: lifted(how), touches: landed(how, lands),
    before: (k, t, now) => up(k, t, now, feet[k], stance.pitch), after: (k, t, now) => down(k, t, now, feet[k], stance.pitch),
  });
}

// Its feet at their places under where it stands at `there`, for its body at `here` (both { x, z, yaw }), so high.
const under = ({ legs }, there, here, high, unit) => {
  const [c, s, ch, sh] = [Math.cos(there.yaw), Math.sin(there.yaw), Math.cos(here.yaw), Math.sin(here.yaw)];

  return legs.map(({ aside, sole }) => {
    const dx = (there.x - here.x) / unit + c * aside + s * sole[1];
    const dz = (there.z - here.z) / unit - s * aside + c * sole[1];

    return [high, sh * dx + ch * dz, ch * dx - sh * dz - aside];
  });
};

// A way with a leap in it, in the scene as for standing: `at(t)`, where it is then ({ x, z, yaw, walk }), on foot from `begin` to
// `end` (`way`: as for tread), and in the air from `leaps` on. Returns { at, lasts, bears(t) }: how it is on foot at a time, or in
// the leap (leaping, and `y`: where in the scene its heights are measured from).
const afoot = (body, way, scene, gait, y) => t => {
  const here = way.at(t);
  const on = standing(body, here, scene, tread(body, t, way), y);
  const u = (t - way.begin) / way.period + way.first;
  const swing = sway(body, u, here.sways ?? here.walk, gait);
  const stance = { height: on.stance.height + swing.height, ahead: 0, pitch: on.stance.pitch + swing.pitch };

  return { ...on, stance, slope: on.stance.pitch, walk: here.walk, u };
};
const bearing = (body, { y, stance, slope, walk, feet, u }) => ({ y, ...stance, legs: legsOn(body, stance, slope, walk, feet), push: 0, reach: 0, u });

// It runs from where it waits, facing `faced`, along `points` ([x, z] in the scene), and from the last of them leaps to its place in
// the boat, without stopping: `to` ({ x, z, yaw }), on boards that are `deck` high (the scene's). It gets up to `speed` (metres a
// second) and leaps as far as it must. `scene`: { floor, unit } (standing). Returns { at(t) -> { x, z, yaw, walk }, bears(t): how it bears itself
// (leaping), lands: when it touches the boards, lasts }.
export function boards(body, { points, faced, to, deck, speed, scene }) {
  const { floor, unit } = scene;
  const how = LEAPS.in;
  const [gather, push, land] = how.times;
  const from = points[points.length - 1];
  const [dx, dz] = [to.x - from[0], to.z - from[1]];
  const far = long([dx, dz]) / unit;
  const heading = Math.atan2(dx, dz);
  // (Its way ends in the direction of the leap.)
  const path = route([...points.slice(0, -1), sum(from, times([dx, dz], (-0.22 * unit) / (far * unit))), from]);
  const length = path.length / unit;
  const begins = (1.5 * length) / speed;
  const flight = flies(far);
  const off = gather + push;
  const lands = off + flight;
  // In the air it goes as fast as it must.
  const fast = (far - speed * (gather + push / 2)) / (push / 2 + flight + land / 3);
  const gone = t => (t < off ? speed * t + ((fast - speed) * Math.max(0, t - gather) ** 2) / (2 * push)
    : t < lands ? speed * off + ((fast - speed) * push) / 2 + fast * (t - off)
      : far - ((fast * land) / 3) * (1 - clamp((t - lands) / land)) ** 3);
  const at = time => {
    const t = time - begins;

    if (t < 0) {
      const a = clamp(time / begins);
      const [x, z, yaw] = path.at(1.5 * path.length * (a * a - (a * a * a) / 3));

      return { x, z, yaw: faced + wrap(yaw - faced) * smooth(clamp(a / 0.6)), walk: a * (2 - a) };
    }

    const d = gone(t) / far;

    return { x: from[0] + dx * d, z: from[1] + dz * d, yaw: heading + wrap(to.yaw - heading) * smooth(clamp((t - off) / flight)), walk: 1 };
  };
  // (From how it stands, its forefeet about to rise, to its hind feet being set down for the leap.)
  const period = begins / (1.1 + Math.max(0, Math.round(begins / 0.4 - 1.1)));
  const way = { begin: 0, end: begins + off, period, first: 0.9, at, unit, runs: Infinity };
  const y = floor(...from);
  const [runs, leaps] = [afoot(body, way, scene, RUN), afoot(body, way, scene, RUN, y)];
  const { stance: first, slope } = leaps(begins);
  const last = { height: (deck - y) / unit, pitch: 0 };
  const catches = caught(body, how, lands);
  const leap = leaping(how, flight, {
    first,
    last: () => last,
    leaves: [0, 0, off - 0.012, off + 0.004],
    touches: landed(how, lands),
    // (Its hind feet stay where they are set down for the leap until they leave the ground.)
    before: (k, t, stance) => legOn(body, k, stance, slope, 1,
      standing(body, at(begins + t), scene, tread(body, begins + Math.min(t, k < 2 ? 0 : 0.15 * period), way), y).feet[k]),
    after: (k, t, stance) => catches(k, t, stance, under(body, to, at(begins + t), last.height, unit)[k]),
  });

  return {
    at,
    lands: begins + lands,
    lasts: begins + leap.lasts,
    bears: t => (t < begins ? bearing(body, runs(t)) : { y, ...leap.at(t - begins) }),
  };
}

// It leaps from where it stands in the boat, `from(t)` ({ x, z, yaw }: the boat may still be moving), on boards that are `deck` high,
// to the first of `points` and goes on from there along the others, more and more slowly, until it stands at the last one, facing
// `faces`. The rest as for boards; `off`: when it has left the boat.
export function leaves(body, { from, deck, points, faces, scene }) {
  const { floor, unit } = scene;
  const how = LEAPS.out;
  const [gather, push] = how.times;
  const off = gather + push;
  const [stood, before] = [from(off), from(off - 0.01)];
  const [dx, dz] = [points[0][0] - stood.x, points[0][1] - stood.z];
  const far = long([dx, dz]) / unit;
  const heading = Math.atan2(dx, dz);
  const flight = flies(far);
  const lands = off + flight;
  // How fast the boat is, and how fast the animal must be in the air.
  const drifts = [(stood.x - before.x) / 0.01, (stood.z - before.z) / 0.01];
  const back = times([dx, dz], (DRAWS * unit) / (far * unit));
  const fast = [dx, dz].map((d, i) => (d + back[i] + (drifts[i] * push) / 2) / (flight + push / 2));
  const flown = t => [points[0][0] - fast[0] * (lands - t), points[0][1] - fast[1] * (lands - t)];
  const path = route([points[0], sum(points[0], times([dx, dz], (0.22 * unit) / (far * unit))), ...points.slice(1)]);
  const home = (STOPS * path.length) / long(fast);
  // As it comes to its place it turns round, step by step.
  const round = Math.abs(wrap(faces - path.at(path.length)[2])) / ROUND;
  const begins = home - 0.4 * round;
  const period = 0.34;
  const at = t => {
    if (t < off) {
      const a = Math.max(0, (t - gather) / push);
      const here = from(t);
      const [x, z] = [here.x, here.z].map((v, i) => v - back[i] * smooth(clamp(t / gather)) + ((fast[i] - drifts[i]) * push * a * a) / 2);

      return { x, z, yaw: here.yaw, walk: 0 };
    }

    if (t < lands) {
      const [x, z] = flown(t);

      return { x, z, yaw: stood.yaw + wrap(heading - stood.yaw) * smooth((t - off) / flight), walk: 0 };
    }

    const a = clamp((t - lands) / home);
    const [x, z, yaw] = path.at(path.length * (1 - (1 - a) ** STOPS));
    const walk = Math.min(1, (long(fast) / unit / 1.3) * (1 - a) ** (STOPS - 1));

    // (Its body begins to sway once it has landed.)
    return { x, z, yaw: yaw + wrap(faces - yaw) * smooth(clamp((t - lands - begins) / round)), walk, sways: walk * smooth(clamp((t - lands - 0.3) / 0.25)) };
  };
  const way = { begin: lands, end: lands + begins + round, period, first: RUN.after[0] - 0.03 / period, at, unit, runs: 1, lands: true };
  const [walks, runs] = [afoot(body, way, scene, WALK), afoot(body, way, scene, WALK, deck)];
  const springs = braced(body, how);
  const leap = leaping(how, flight, {
    first: { height: 0, pitch: 0 },
    last: t => runs(t).stance,
    leaves: lifted(how),
    touches: [0, 1, 2, 3].map(k => sets(k, k < 2 ? 0 : 1, way)),
    before: (k, t, stance) => springs(k, t, stance, under(body, from(t), at(t), 0, unit)[k]),
    after(k, t, stance) {
      const { feet, slope, walk } = runs(t);

      return legOn(body, k, stance, slope, walk, feet[k]);
    },
  });

  return {
    at,
    off,
    lands,
    lasts: way.end + 0.75 * period,
    bears: t => (t < leap.lasts ? { y: deck, ...leap.at(t) } : bearing(body, walks(t))),
  };
}
