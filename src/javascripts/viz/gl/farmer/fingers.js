// The farmer's fingers: where they are as his hands hang at his sides, half bent, and how they move from there, closing
// round the grip of an oar or stretching as he reaches for it. They have no bones of their own (figures.js has none to
// spare): each point of a finger knows how far along it is (body.js, kept in the mesh), and the vertex shader turns it
// about the joints before it. Everything is in metres from the wrist: along the arm, ahead (where the thumb is) and out
// (where the back of the hand is).
import { ARM, OUT, WRIST } from './bones';

// Where the knuckle is, how long the three bones are, how thick at each joint, how far each bone is bent at rest (from
// the first, all told), how the fingers lean towards each other, and how much further each joint bends to lie round a
// grip.
export const FINGERS = [
  { at: [0.091, 0.0315, 0.001], bones: [0.043, 0.026, 0.0235], thick: [0.0108, 0.0099, 0.0088, 0.0077], bent: [0.42, 0.98, 1.26], lean: -0.03, closes: [0.01, 0.84, 0.06] },
  { at: [0.0955, 0.0105, 0.004], bones: [0.048, 0.03, 0.0245], thick: [0.0112, 0.0102, 0.009, 0.0079], bent: [0.5, 1.18, 1.5], lean: 0.0, closes: [0.27, 0.75, 0.16] },
  { at: [0.0905, -0.0112, 0.003], bones: [0.044, 0.028, 0.0245], thick: [0.0106, 0.0096, 0.0085, 0.0074], bent: [0.58, 1.34, 1.68], lean: 0.05, closes: [0.17, 0.56, 0.19] },
  { at: [0.08, -0.0305, -0.002], bones: [0.035, 0.02, 0.021], thick: [0.0094, 0.0084, 0.0074, 0.0066], bent: [0.62, 1.4, 1.74], lean: 0.12, closes: [-0.26, 0.5, -0.24] },
];

// The thumb, across the palm's edge towards the first finger: its joints and its tip, how thick it is there, and how each
// joint turns to lay its pad on the end of the grip, as rowers do.
export const THUMB = {
  points: [[0.016, 0.02, -0.009], [0.056, 0.0445, -0.0175], [0.089, 0.0545, -0.0285], [0.115, 0.0545, -0.0415]],
  thick: [0.0145, 0.0122, 0.0112, 0.0092],
  closes: [[-0.017, 0.035, 0.023], [0.097, -0.085, 0.213], [-0.228, -0.079, -0.455]],
};

// Where the grip lies in the closed hand: its middle, as far beyond the wrist and out from it, and at what angle it
// crosses the hand (nearer to the wrist at the little finger); and how far its end is from there.
export const HELD = { beyond: 0.09, out: -0.0335, askew: 0.21, end: 0.05 };

// Where the inside of the flat hand is, at the roots of the fingers: beyond the wrist, and out from it.
export const PALM = { beyond: 0.085, out: -0.017 };

// The way a bone of a finger runs, bent by `angle` towards the palm.
export const way = (angle, lean) => [Math.cos(angle), lean, -Math.sin(angle)].map(v => v / Math.hypot(1, lean));

// Each finger, the first to the little one, and then the thumb: its joints and its tip, and how each joint turns to close
// and to stretch (about an axis, by its length in radians).
const all = [
  ...FINGERS.map(({ at, bones, thick, bent, lean, closes }) => {
    const points = [at];

    bones.forEach((length, i) => points.push(points[i].map((v, k) => v + way(bent[i], lean)[k] * length)));

    return { points, thick, closes: closes.map(v => [0, v, 0]), opens: bent.map((v, i) => [0, -0.55 * (v - (bent[i - 1] ?? 0)), 0]) };
  }),
  { ...THUMB, opens: [[0, 0, 0.2], [0, 0, 0.1], [0, 0, 0]] },
];

const ease = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));

  return t * t * (3 - 2 * t);
};
const minus = (a, b) => a.map((v, i) => v - b[i]);
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = a => a.map(v => v / Math.hypot(...a));

// How far along a finger a point of the hand is, in joints: 4, 8, 12, 16 or 20 for the finger it belongs to, and up to 3
// more for the joints that lie before it, each of them reached little by little as the skin over it bends; 0 on the palm.
export function along(p) {
  const near = all.map(({ points, thick }) => Math.min(...[0, 1, 2].map(i => {
    const run = minus(points[i + 1], points[i]);
    const t = Math.min(1, Math.max(0, dot(minus(p, points[i]), run) / dot(run, run)));

    return Math.hypot(...p.map((v, k) => v - points[i][k] - run[k] * t)) - thick[i] - (thick[i + 1] - thick[i]) * t;
  })));
  const nearest = Math.min(...near);
  const finger = near.indexOf(nearest);
  const { points } = all[finger];
  const joints = [0.011, 0.0055, 0.005].reduce((sum, wide, i) => {
    const before = i ? unit(minus(points[i], points[i - 1])) : [1, 0, 0];
    const after = unit(minus(points[i + 1], points[i]));

    return sum + ease(-wide, wide, dot(minus(p, points[i]), unit(before.map((v, k) => v + after[k])))) * (i ? 1 : ease(0.009, 0.003, nearest));
  }, 0);

  return joints > 0.02 ? 4 * (finger + 1) + Math.min(3, joints) : 0;
}

const vectors = name => {
  const list = all.flatMap(finger => finger[name].slice(0, 3)).map(v => `vec3(${v.map(x => x.toFixed(4)).join(', ')})`);

  return `vec3[${list.length}](${list.join(', ')})`;
};
const vector = v => `vec3(${v.map(x => x.toFixed(5)).join(', ')})`;

// The same in the vertex shader (figures.js: `shape`). uShape: how far his hands are closed, and how far their fingers
// are stretched.
export const HANDS = `
const vec3 JOINTS[15] = ${vectors('points')};
const vec3 CLOSES[15] = ${vectors('closes')};
const vec3 OPENS[15] = ${vectors('opens')};

vec3 turned(vec3 v, vec3 axis, float angle) {
  return v * cos(angle) + cross(axis, v) * sin(angle) + axis * dot(axis, v) * (1.0 - cos(angle));
}

void reshape(inout vec3 p, inout vec3 n) {
  if (aFlow.z < 4.0 || uShape == vec2(0.0)) {
    return;
  }

  // Into the hand: along the arm, ahead and out (the right hand as the left one's mirror image).
  vec3 side = vec3(p.x < 0.0 ? -1.0 : 1.0, 1.0, 1.0);
  mat3 hand = mat3(${vector(ARM)}, vec3(0.0, 0.0, 1.0), ${vector(OUT)});
  vec3 q = (p * side - ${vector(WRIST)}) * hand;
  vec3 m = (n * side) * hand;
  int finger = int(aFlow.z / 4.0) - 1;
  float reached = aFlow.z - 4.0 * float(finger + 1);

  // The last joint first: each turns all that is beyond it.
  for (int i = 2; i >= 0; i--) {
    int j = finger * 3 + i;
    vec3 turn = uShape.x * CLOSES[j] + uShape.y * OPENS[j];
    float angle = length(turn);

    if (angle > 0.0001) {
      vec3 axis = turn / angle;

      angle *= clamp(reached - float(i), 0.0, 1.0);
      q = JOINTS[j] + turned(q - JOINTS[j], axis, angle);
      m = turned(m, axis, angle);
    }
  }

  p = (hand * q + ${vector(WRIST)}) * side;
  n = (hand * m) * side;
}
`;
