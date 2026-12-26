// The farmer at rest: a man of 1.75 m, standing, his arms held out a little from his sides. In metres, +x his left, +z
// ahead of him, his soles at y = 0. His bones (figures.js): 1 the pelvis, 2 the chest, 3 the head, 4 and 5 the left arm,
// 6 and 7 the right, 8, 9 and 12 the left leg and its foot, 10, 11 and 13 the right, 14 and 15 the hands.
import { add, cross, flip, mul, unit } from '../clay';

export const ARM_OUT = 0.38;
// The left arm hangs along ARM; the back of its hand faces OUT and its thumb ahead.
export const ARM = [Math.sin(ARM_OUT), -Math.cos(ARM_OUT), 0];
export const OUT = [Math.cos(ARM_OUT), Math.sin(ARM_OUT), 0];
export const SHOULDER = [0.185, 1.415, -0.01];
export const ELBOW = add(SHOULDER, mul(ARM, 0.29));
export const WRIST = add(ELBOW, mul(ARM, 0.255));
// The point between his eyes, round which the head is modelled.
export const EYES = [0, 1.657, 0];
// The middle of his neck where the collar goes round it (its z).
export const NECK = -0.036;
// Each eye (s: 1 the left, -1 the right): its middle, the radius of the ball, where it looks, and how far its opening is slanted.
export const EYE = { at: s => add(EYES, [0.0318 * s, 0, 0.0655]), radius: 0.0121, axis: s => unit([0.03 * s, -0.03, 1]), slant: 0.05 };

export const SKELETON = [
  [1, 0, [0, 0.95, 0]], [2, 1, [0, 1.06, -0.01], 0.06], [3, 2, [0, 1.5, -0.005], 0.035],
  [4, 2, SHOULDER, 0.05], [5, 4, ELBOW, 0.03, 1], [6, 2, flip(SHOULDER), 0.05], [7, 6, flip(ELBOW), 0.03, 1],
  [8, 1, [0.092, 0.92, 0], 0.05], [9, 8, [0.098, 0.49, 0.012], 0.035], [10, 1, [-0.092, 0.92, 0], 0.05],
  [11, 10, [-0.098, 0.49, 0.012], 0.035], [12, 9, [0.1, 0.09, -0.005], 0.02], [13, 11, [-0.1, 0.09, -0.005], 0.02],
  [14, 5, WRIST, 0.015, 1], [15, 7, flip(WRIST), 0.015, 1],
];

// The turn that lays a shape's x along `a` and its z along `c` (unit vectors, at right angles).
export const laid = (a, c) => {
  const b = cross(c, a);

  return [Math.atan2(b[2], c[2]), -Math.asin(Math.max(-1, Math.min(1, a[2]))), Math.atan2(a[1], a[0])];
};
