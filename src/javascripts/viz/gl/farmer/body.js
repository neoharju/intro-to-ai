// The farmer's body: what his clothes drape over (only its shape matters there), and his forearms and hands, which show.
import { C, E, P, add, cross, dot, ease, lerp, mul, pair, unit } from '../clay';
import { trim } from '../cloth';
import { sculpt } from '../sculpt';
import { ARM, ELBOW, OUT, SHOULDER, SKELETON, WRIST, laid } from './bones';

// His feet point outwards a little: a point of the left boot, x, y, z from the ankle's foot on the ground.
const TOES_OUT = 0.13;
export const boot = (x, y, z) => [0.1 + x * Math.cos(TOES_OUT) + z * Math.sin(TOES_OUT), y, z * Math.cos(TOES_OUT) - x * Math.sin(TOES_OUT)];

// The uppers of his boots, on their soles: the shaft (which goes with his shin, so that the boot bends at the ankle), the heel,
// the arch, the instep, the ball of the foot, the toe cap.
export const uppers = () => [
  C(boot(0, 0.25, -0.016), boot(0, 0.12, -0.012), [0.048, 0.043], 0.02, 9, 6),
  E(boot(0, 0.05, -0.043), [0.0345, 0.056, 0.0385], 0.02, 12, 6),
  E(boot(0.001, 0.032, -0.042), [0.036, 0.034, 0.041], 0.012, 12, 6),
  E(boot(0.0, 0.036, 0.02), [0.0335, 0.036, 0.075], 0.014, 12, 6),
  C(boot(0, 0.096, 0.006), boot(0.002, 0.05, 0.088), [0.0405, 0.034], 0.02, 12, 6),
  E(boot(0.005, 0.032, 0.082), [0.048, 0.031, 0.056], 0.014, 12, 6),
  E(boot(0.003, 0.035, 0.126), [0.045, 0.0385, 0.0475], 0.012, 12, 6),
].flatMap(shape => pair(shape, shape.bone, { 9: 11, 12: 13 }[shape.bone]));

// The body under the clothes: a sturdy man, a little stout.
const trunk = () => [
  E([0, 0.965, -0.006], [0.152, 0.1, 0.1], 0.05, 1, 9),
  ...pair(E([0.07, 0.905, -0.055], [0.082, 0.088, 0.072], 0.04, 1, 9)),
  E([0, 0.865, 0], [0.05, 0.045, 0.07], 0.03, 1, 9),
  E([0, 1.09, 0.014], [0.142, 0.13, 0.114], 0.06, 2, 9),
  E([0, 1.27, -0.002], [0.16, 0.15, 0.112], 0.06, 2, 9),
  ...pair(E([0.07, 1.315, 0.052], [0.078, 0.062, 0.05], 0.04, 2, 9)),
  ...pair(E([0.085, 1.33, -0.055], [0.072, 0.095, 0.045], 0.04, 2, 9)),
  E([0, 1.4, -0.05], [0.108, 0.1, 0.058], 0.04, 2, 9),
  ...pair(C([0.04, 1.466, -0.036], [0.155, 1.418, -0.016], [0.041, 0.035], 0.04, 2, 9)),
  ...pair(E(add(SHOULDER, [0.012, -0.028, 0]), [0.047, 0.062, 0.054], 0.03, 4, 9, [0, 0, 0.38]), 4, 6),
  ...pair(C(add(SHOULDER, mul(ARM, 0.02)), ELBOW, [0.044, 0.039], 0.02, 4, 9), 4, 6),
  ...pair(C([0.092, 0.92, 0], [0.098, 0.5, 0.01], [0.086, 0.057], 0.025, 8, 9), 8, 10),
  ...pair(E([0.098, 0.49, 0.018], [0.055, 0.06, 0.056], 0.03, 9, 9), 9, 11),
  ...pair(E([0.1, 0.36, -0.022], [0.052, 0.11, 0.05], 0.03, 9, 9), 9, 11),
  ...pair(C([0.098, 0.49, 0.008], [0.1, 0.16, -0.006], [0.053, 0.043], 0.02, 9, 9), 9, 11),
];

// How far a point is outside the body (and the boots).
export const bodyField = () => sculpt({ shapes: [...trunk(), ...uppers()], step: 0.024, skeleton: SKELETON }).field;

// --- The arm that shows: from above the elbow, where the sleeve is rolled up, to the fingertips -----------------------

// A place on the left forearm and hand: metres along the arm from the elbow or the wrist, ahead (where the thumb is), and
// out (where the back of the hand is).
const place = from => (a, f, o) => add(from, add(mul(ARM, a), [OUT[0] * o, OUT[1] * o, f]));
const arm = place(ELBOW);
const hand = place(WRIST);
const AHEAD = [0, 0, 1];
// Shapes that lie along the arm: their size out, along and ahead.
const lies = laid(OUT, AHEAD);

const forearm = () => [
  C(lerp(SHOULDER, ELBOW, 0.45), ELBOW, [0.0445, 0.0375], 0.02, 4, 0),
  E(add(lerp(SHOULDER, ELBOW, 0.62), [0, 0, 0.012]), [0.037, 0.065, 0.037], 0.02, 4, 0, lies),
  E(arm(-0.004, -0.03, 0), [0.016, 0.026, 0.0145], 0.016, 5, 0, lies),
  C(arm(-0.012, 0, 0), arm(0.1, 0.002, 0), [0.0365, 0.0355], 0.02, 5, 0),
  E(arm(0.06, 0.012, 0.007), [0.0295, 0.07, 0.034], 0.02, 5, 0, lies),
  E(arm(0.075, -0.012, -0.004), [0.031, 0.075, 0.031], 0.02, 5, 0, lies),
  C(arm(0.1, 0.002, 0), arm(0.232, 0, 0), [0.034, 0.0212], 0.02, 5, 0),
  E(arm(0.238, 0, 0), [0.0198, 0.034, 0.0282], 0.012, 5, 0, lies),
  E(arm(0.232, -0.0215, 0.0115), [0.0075, 0.0095, 0.0075], 0.008, 5, 0, lies),
];

// The fingers: where the knuckle is, how long their three bones are, how thick at each joint, how far each bone is bent
// (from the first, all told) and how they lean towards each other.
const FINGERS = [
  { at: [0.091, 0.0315, 0.001], bones: [0.043, 0.026, 0.0235], thick: [0.0108, 0.0099, 0.0088, 0.0077], bent: [0.42, 0.98, 1.26], lean: -0.03 },
  { at: [0.0955, 0.0105, 0.004], bones: [0.048, 0.03, 0.0245], thick: [0.0112, 0.0102, 0.009, 0.0079], bent: [0.5, 1.18, 1.5], lean: 0.0 },
  { at: [0.0905, -0.0112, 0.003], bones: [0.044, 0.028, 0.0245], thick: [0.0106, 0.0096, 0.0085, 0.0074], bent: [0.58, 1.34, 1.68], lean: 0.05 },
  { at: [0.08, -0.0305, -0.002], bones: [0.035, 0.02, 0.021], thick: [0.0094, 0.0084, 0.0074, 0.0066], bent: [0.62, 1.4, 1.74], lean: 0.12 },
];

function handShapes() {
  const shapes = [
    // The wrist, the bones of the palm, its flesh: the ball of the thumb, the edge below the little finger, the middle.
    C(hand(-0.03, 0, 0), hand(0.012, 0, -0.001), [0.021, 0.0195], 0.012, 5, 0),
    E(hand(0.002, 0, 0), [0.0185, 0.026, 0.0282], 0.012, 5, 0, lies),
    E(hand(0.055, 0.001, -0.0045), [0.0135, 0.042, 0.034], 0.012, 5, 0, lies),
    E(hand(0.04, 0.0265, -0.0125), [0.0155, 0.034, 0.0165], 0.014, 5, 0, lies),
    E(hand(0.044, -0.0275, -0.0095), [0.0135, 0.036, 0.0125], 0.012, 5, 0, lies),
    E(hand(0.066, 0.036, -0.0075), [0.0068, 0.022, 0.0135], 0.012, 5, 0, lies),
  ];
  const nails = [];
  // Where the fingers bend: the joint, the way the finger runs there, and which side is its back.
  const joints = [];
  // A bone of a finger: where it goes, bent by `angle` towards the palm, and where its nail would face.
  const way = (angle, lean) => unit(add(add(mul(ARM, Math.cos(angle)), mul(OUT, -Math.sin(angle))), [0, 0, lean]));
  const nail = (from, to, r, back) => {
    const run = unit(add(to, mul(from, -1)));
    const up = unit(add(back, mul(run, -(back[0] * run[0] + back[1] * run[1] + back[2] * run[2]))));

    nails.push(P(E(add(lerp(from, to, 0.78), mul(up, r * 0.92)), [0.0072, 0.0062, 0.0036], 0, 0, 0, laid(run, up)), { material: 13, soft: 0.0006, raise: 0.0005 }));
  };

  FINGERS.forEach(({ at, bones, thick, bent, lean }) => {
    let from = hand(...at);

    shapes.push(
      C(hand(0.012, at[1] * 0.5, 0), from, [0.0135, thick[0] * 1.02], 0.012, 5, 0),
      E(add(from, mul(OUT, 0.0052)), [0.0066, 0.0098, 0.0082], 0.007, 5, 0, lies),
      C(hand(0.018, at[1] * 0.35, 0.0135), add(from, mul(OUT, 0.0088)), [0.0016, 0.0026], 0.007, 5, 0),
    );
    bones.forEach((length, i) => {
      const run = way(bent[i], lean);
      const to = add(from, mul(run, length));
      const half = ((bent[i - 1] ?? 0) + bent[i]) / 2;

      joints.push({ at: from, run: way(half, lean), back: add(mul(OUT, Math.cos(half)), mul(ARM, Math.sin(half))), wide: i ? 0.0052 : 0.009 });

      shapes.push(C(from, to, [thick[i], thick[i + 1]], 0.0035, 5, 0));

      if (i < 2) {
        // (The joint, thicker than the bones that meet in it.)
        shapes.push(E(to, mul([1, 1, 1], thick[i + 1] * 1.07), 0.003, 5, 0));
      } else {
        nail(from, to, thick[i + 1], add(mul(OUT, Math.cos(bent[i])), mul(ARM, Math.sin(bent[i]))));
      }

      from = to;
    });
  });

  // The thumb, across the palm's edge towards the first finger.
  const thumb = [hand(0.016, 0.02, -0.009), hand(0.056, 0.0445, -0.0175), hand(0.089, 0.0545, -0.0285), hand(0.115, 0.0545, -0.0415)];
  const thick = [0.0145, 0.0122, 0.0112, 0.0092];

  thumb.slice(1).forEach((to, i) => {
    if (i) {
      const run = unit(add(to, mul(thumb[i - 1], -1)));

      joints.push({ at: thumb[i], run, back: unit(add(cross(run, cross([0.3, 0.2, 1], run)), mul(OUT, 0.55))), wide: 0.006 });
    }

    shapes.push(C(thumb[i], to, [thick[i], thick[i + 1]], i ? 0.004 : 0.012, 5, 0));

    if (i < 2) {
      shapes.push(E(to, mul([1, 1, 1], thick[i + 1] * 1.05), 0.004, 5, 0));
    }
  });

  const run = unit(add(thumb[3], mul(thumb[2], -1)));

  nail(thumb[2], thumb[3], thick[3], unit(add(cross(run, cross([0.3, 0.2, 1], run)), mul(OUT, 0.55))));

  return { shapes, nails, joints };
}

// For each vertex of the left hand (side 1) or the right: how far it is past the nearest joint of a finger, along the finger,
// and how much it is on the back of that joint, where the skin is folded (0 to 1).
function folds({ positions }, joints, side) {
  const flow = new Float32Array(positions.length);

  for (let v = 0; v < positions.length; v += 3) {
    const p = [positions[v] * side, positions[v + 1], positions[v + 2]];

    joints.forEach(({ at, run, back, wide }) => {
      const d = add(p, mul(at, -1));
      const past = dot(d, run);
      const off = Math.hypot(...add(d, mul(run, -past)));
      const much = off < 0.017 ? Math.exp(-((past / wide) ** 2)) * ease(0.1, 0.75, dot(d, back) / off) * (wide > 0.008 ? 0.4 : 1) : 0;

      if (much > flow[v + 1]) {
        flow[v] = past;
        flow[v + 1] = much;
      }
    });
  }

  return flow;
}

// The two arms and hands (the hand turns with the forearm), in two meshes each that meet at the wrist, the hand's finer.
export function hands() {
  const { shapes, nails, joints } = handShapes();
  const past = p => (Math.abs(p[0]) - WRIST[0]) * ARM[0] + (p[1] - WRIST[1]) * ARM[1];
  const wrist = [C(arm(0.19, 0.0006, 0), arm(0.232, 0, 0), [0.0253, 0.0212], 0.02, 5, 0), ...forearm().slice(-2)];

  return [1, -1].flatMap(s => {
    const side = shape => pair(shape, shape.bone, { 4: 6, 5: 7 }[shape.bone])[s > 0 ? 0 : 1];
    const of = (list, step, paints, keep) => trim(sculpt({ shapes: list.map(side), paints: paints.map(side), step, skeleton: SKELETON }), keep);

    const fingers = of([...wrist, ...shapes], 0.0026, nails, p => past(p) > -0.017);

    // (The arm begins inside the sleeve.)
    return [of([...forearm(), ...shapes.slice(0, 2)], 0.006, [], p => past(p) < -0.004 && past(p) > -0.302), { ...fingers, flow: folds(fingers, joints, s) }];
  });
}
