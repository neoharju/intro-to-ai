// What comes of a losing move in the river crossing (scenes/river.js): what happens on the bank that the farmer has
// left. The wolf looks round at the goat, stalks up to it on the side of the water, lunges and bites, and the goat
// topples over onto its side, away from the wolf, and lies still, its eyes shut (nothing worse is shown). The goat walks
// round to the cabbage and eats it, bite by bite, down to the stump. Where all three were left, the goat starts on the
// cabbage and the wolf comes up behind it. All of it is a function of the time since it began.

const TAU = 2 * Math.PI;
const clamp = t => Math.min(1, Math.max(0, t));
const smooth = t => t * t * (3 - 2 * t);
// How far t is from a to b, eased (0 before, 1 after); and a pulse that rises from a to b and is gone at c.
const ease = (a, b, t) => smooth(clamp((t - a) / (b - a)));
const pulse = (a, b, c, t) => (t < b ? ease(a, b, t) : 1 - ease(b, c, t));
const wrap = a => a - TAU * Math.round(a / TAU);

// How many bites the cabbage takes, how long each is (the plunge, the snap, the tug and the chewing), and how many of
// them the goat has time for when the wolf is there too.
export const BITES = 7;
const BITE = 0.72;
const INTERRUPTED = 3;
// How fast they walk (scene units a second), how far a cycle of their legs takes them.
const SPEED = { w: 0.6, g: 0.5 };
const STRIDE = { w: 0.54, g: 0.45 };
// Where the goat stands to eat (|x| and z, short of the cabbage on the side of the water), the way there; the wolf's
// ways to it where it waits, and where it eats: they end with the goat's neck before the wolf's jaws.
const TO_CABBAGE = [[1.83, 1.05], [1.68, 0.79], [1.665, 0.56], [1.785, 0.425]];
const TO_GOAT = [[1.77, -0.03], [1.68, 0.38], [1.69, 0.77]];
const TO_EATER = [[1.86, -0.2], [1.915, 0.005]];
// The body of the goat (metres): how far its middle is above the ground, how far its feet are out from under it, half
// the thickness of what it lies on.
const HIGH = 0.55;
const FEET = 0.09;
const LYING = 0.16;

// A path through points, measured: [length, at(d) -> [x, z, yaw]].
function route(points) {
  const samples = [];
  const at = i => points[Math.min(points.length - 1, Math.max(0, i))];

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
    lengths.push(lengths[i - 1] + Math.hypot(samples[i][0] - samples[i - 1][0], samples[i][1] - samples[i - 1][1]));
  }

  const place = d => {
    let i = 1;

    while (i < lengths.length - 1 && lengths[i] < d) {
      i += 1;
    }

    const t = clamp((d - lengths[i - 1]) / Math.max(1e-6, lengths[i] - lengths[i - 1]));

    return [0, 1].map(j => samples[i - 1][j] + (samples[i][j] - samples[i - 1][j]) * t);
  };
  const length = lengths[lengths.length - 1];

  return [length, d => {
    const [x, z] = place(d);
    const [ax, az] = place(Math.max(0, d - 0.04));
    const [bx, bz] = place(Math.min(length, d + 0.04));

    return [x, z, Math.atan2(bx - ax, bz - az)];
  }];
}

// One of them on its way: from `begin` along the route, at its pace, turning from the way it faced to the way it goes and
// at the end to face `towards`. Writes where it is at t into p, with its walk; returns nothing before and after it moves
// but its place.
function walker(item, [x0, z0], facing, points, towards, begin) {
  const [length, at] = route([[x0, z0], ...points]);
  const end = begin + (1.25 * length) / SPEED[item];
  const last = at(length);
  const final = Math.atan2(towards[0] - last[0], towards[1] - last[1]);

  return {
    end,
    yaw: final,
    at: [last[0], last[1]],
    walk(t, p) {
      const a = clamp((t - begin) / (end - begin));
      // (It sets off slowly and slows down before it is there.)
      const d = length * (0.75 * a + 0.25 * smooth(a) + 0.12 * Math.sin(TAU * a) * -0.5);
      const [x, z, yaw] = at(d);
      const turned = ease(begin - 0.25, begin + 0.45, t);
      const arrived = ease(end - 0.45, end + 0.05, t);
      const along = facing + wrap(yaw - facing) * turned;

      p.x = x;
      p.z = z;
      p.yaw = along + wrap(final - along) * arrived;
      p.walk = Math.min(ease(begin - 0.2, begin + 0.15, t), 1 - ease(end - 0.2, end + 0.1, t));
      p.phase = (d / STRIDE[item]) * TAU;
    },
  };
}

// The meal on bank s (-1 or 1) of those left there: `places` says where each stands ({ w, g, c }: [x, z], absent if it
// isn't there), `facing` which way, and `bitten` where the cabbage's bites are: [aside, high, towards the eater] of each from
// its middle on the ground. Returns { end, told, pose(item, t, p), eaten(t), from }: how long it all takes; when
// it is plain what has happened; the pose at t; how many bites are gone from the cabbage, and the direction (an angle in
// the scene) that they come from.
export function planMeal(s, places, facing, bitten) {
  const side = points => points.map(([x, z]) => [s * x, z]);
  const wolf = Boolean(places.w);
  const cabbage = Boolean(places.c);
  const eater = cabbage ? walker('g', places.g, facing, side(TO_CABBAGE), places.c, 0.45) : null;
  const bites = eater ? eater.end + 0.4 : 0;
  const far = eater ? Math.hypot(places.c[0] - eater.at[0], places.c[1] - eater.at[1]) : 0;
  // The goat's neck, which the wolf goes for.
  const neck = eater ? [eater.at[0] + Math.sin(eater.yaw) * 0.14, eater.at[1] + Math.cos(eater.yaw) * 0.14]
    : [places.g[0] + Math.sin(facing) * 0.17, places.g[1] + Math.cos(facing) * 0.17];
  let hunter = null;
  let strike = Infinity;

  if (wolf) {
    const points = side(eater ? TO_EATER : TO_GOAT);
    const trial = walker('w', places.w, facing, points, neck, 0);

    hunter = walker('w', places.w, facing, points, neck, Math.max(0.55, bites + INTERRUPTED * BITE - trial.end - 0.2));
    strike = hunter.end + 0.12;
  }

  // The goat falls away from the wolf: to its right (1) if the wolf is on its left.
  const goat = eater ? { yaw: eater.yaw, at: eater.at } : { yaw: facing, at: places.g };
  const topple = strike + 0.3;
  const down = topple + 0.72;
  const away = wolf && (hunter.at[0] - goat.at[0]) * Math.cos(goat.yaw) - (hunter.at[1] - goat.at[1]) * Math.sin(goat.yaw) > 0 ? 1 : -1;
  const lastBite = bites + (wolf ? INTERRUPTED : BITES) * BITE;

  const poses = {
    w(t, p) {
      hunter.walk(t, p);

      const lunge = pulse(strike - 0.16, strike + 0.12, strike + 0.85, t);

      // It lowers its head as it stalks, throws itself forward, holds on for a moment and lets go; then it looks up.
      p.prowl = ease(hunter.end - 2.2, hunter.end - 1.2, t) * (1 - ease(strike + 0.5, strike + 1.2, t));
      p.lunge = lunge;
      p.jaws = pulse(strike - 0.22, strike - 0.02, strike + 0.1, t) * 0.6 - ease(strike, strike + 0.1, t) * (1 - ease(strike + 0.5, strike + 0.8, t)) * 0.12;
      p.shake = ease(strike + 0.1, strike + 0.2, t) * (1 - ease(strike + 0.45, strike + 0.6, t));
      p.sniff = pulse(down + 0.35, down + 0.9, down + 2.4, t);
      p.x += Math.sin(p.yaw) * (0.09 * lunge - 0.05 * ease(strike + 0.5, strike + 1.1, t));
      p.z += Math.cos(p.yaw) * (0.09 * lunge - 0.05 * ease(strike + 0.5, strike + 1.1, t));
      p.notice = ease(0, 0.4, t) * (1 - ease(hunter.end - 2.4, hunter.end - 1.6, t));
    },
    g(t, p) {
      if (eater) {
        eater.walk(t, p);

        // Bite after bite, its mouth goes to the next place, closes on it, and is drawn back with what it tears off; it
        // leans further in as there is less left.
        const taken = Math.min((wolf ? INTERRUPTED : BITES) - 1e-6, Math.max(0, (t - bites) / BITE));
        const b = taken % 1;
        const eating = t > bites && t < lastBite ? 1 : 0;
        const [last, next] = [bitten[Math.max(0, Math.floor(taken) - 1)], bitten[Math.floor(taken)]];
        const on = ease(0, 0.18, b);
        const back = 1 - eating * on * (1 - ease(0.3, 0.5, b));

        p.graze = ease(eater.end - 0.15, bites, t) * (1 - ease(lastBite, lastBite + 0.6, t));
        p.low = (taken / BITES) ** 0.8;
        p.aim = -(last[0] + (next[0] - last[0]) * on);
        p.reach = far - (last[2] + (next[2] - last[2]) * on) - 0.022 * back;
        p.height = last[1] + (next[1] - last[1]) * on + 0.02 * back;
        p.gape = eating * pulse(0, 0.17, 0.3, b);
        p.tug = eating * pulse(0.26, 0.42, 0.66, b);
        p.chew = Math.max(eating * ease(0.5, 0.62, b), ease(lastBite, lastBite + 0.4, t)) * (1 - ease(strike - 0.1, strike, t));
        p.x += Math.sin(p.yaw) * 0.035 * p.low * p.graze;
        p.z += Math.cos(p.yaw) * 0.035 * p.low * p.graze;
      }

      if (!wolf) {
        return;
      }

      // It starts when the wolf is upon it, buckles as it is hit, and goes over like a table whose legs give way:
      // slowly, then all at once; a small bounce, and its head and its legs follow.
      const a = clamp((t - topple) / (down - topple));
      const since = Math.max(0, t - down);
      const bounce = t > down ? 0.09 * Math.exp(-7 * since) * Math.abs(Math.sin(14 * since)) : 0;
      const roll = Math.min(1.53, (Math.PI / 2) * a ** 2.3) - bounce;

      p.startle = pulse(strike - 0.55, strike - 0.2, topple + 0.3, t);
      p.away = away;
      p.graze *= 1 - ease(strike - 0.5, strike - 0.15, t);
      p.buckle = pulse(strike, strike + 0.25, down, t);
      p.fall = away * Math.max(0, roll);
      p.slump = ease(down - 0.1, down + 0.45, t);

      const over = FEET * (1 - Math.cos(roll)) + HIGH * Math.sin(roll) * (1 - 0.12 * a);

      p.aside = -away * over;
      p.sunk = Math.max(HIGH * Math.cos(roll) + FEET * Math.sin(roll), LYING) - HIGH;
    },
    c() {},
  };

  return {
    end: wolf ? down + 2.6 : lastBite + 0.8,
    told: wolf ? down + 0.25 : bites + 2.2 * BITE,
    pose: (item, t, p) => poses[item](t, p),
    // Each bite is gone as the jaws snap shut.
    eaten(t) {
      if (!eater || t <= bites) {
        return 0;
      }

      const taken = Math.min(wolf ? INTERRUPTED : BITES, (t - bites) / BITE);
      const whole = Math.floor(taken);

      return whole + (taken > whole ? ease(0.2, 0.32, taken - whole) : 0);
    },
    from: eater ? Math.atan2(eater.at[0] - places.c[0], eater.at[1] - places.c[1]) : 0,
  };
}
