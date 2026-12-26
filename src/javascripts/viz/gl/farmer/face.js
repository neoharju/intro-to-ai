// The form of his head, before its details: a smooth surface through landmarks, as a face is measured, rather than shapes
// melted together. A point of it is known by the way it lies from the middle of the head; how far out it is, is a spline
// over all those ways (radial functions: the cube of the distance between two ways on the unit sphere; and a plane), which
// bends as little as it can and need not go through each landmark to the tenth of a millimetre.
import { unit } from '../clay';

// The middle: every point of the face can be seen from it.
const MIDDLE = [0, -0.012, 0.004];

// Landmarks of a man's face (millimetres from the point between his eyes: aside, up, ahead; the left half, the right one
// is its mirror image): lean, with a heavy brow over deep eyes, a strong nose with a hint of a hump, high cheekbones, a
// square chin.
const FACE = [
  // Down the middle: the forehead, the brow, the root of the nose and its bridge, its tip and what is under it, ...
  [0, 84, 62], [0, 70, 75.5], [0, 56, 84.5], [0, 42, 89], [0, 30, 91.5], [0, 22, 93.5], [0, 16, 94.3], [0, 10, 92.3], [0, 4, 90], [0, -3, 92.6], [0, -10, 97.8], [0, -17, 103], [0, -24, 107.2],
  [0, -31, 111], [0, -37, 114], [0, -41.8, 112.4], [0, -45.5, 107], [0, -48, 101.4],
  // ... the lips, the hollow under them, the chin and the floor of the mouth.
  [0, -54, 99.6], [0, -60, 100.4], [0, -64, 99.4], [0, -67, 96.2], [0, -70, 97.6], [0, -75, 98], [0, -80, 94.8], [0, -85, 92.2], [0, -92, 93.4], [0, -101, 94.8], [0, -110, 92], [0, -117, 85], [0, -119.5, 74], [0, -118, 58], [0, -116, 42],
  // The forehead, from the middle out to the temples.
  [16, 70, 73.2], [32, 71, 66], [47, 70, 52], [16, 56, 82.5], [31, 56, 77.5], [45, 55, 66], [55, 52, 52], [63, 47, 36], [14, 42, 87.7], [28, 42, 84], [41, 41, 75], [51, 38, 64], [58, 34, 52], [64, 29, 38],
  // The ridge of the brow, and above it.
  [10, 28, 91.4], [20, 29, 90], [30, 30, 87.6], [40, 30, 82], [48, 28.5, 74.5], [54, 26, 65], [59.5, 22, 54], [8, 18, 94], [15, 19, 92.9], [23, 20, 92.2], [31, 21, 90.4], [39, 21, 86.4], [46, 20, 80.4], [52, 18, 73], [57, 15, 63.5],
  // Its lower edge, and the hollow between it and the lids.
  [14, 11.5, 87.4], [21, 12.5, 87.2], [28, 13.5, 87.4], [36, 14, 86], [43, 13.5, 81.8], [50, 12, 75], [55.5, 9, 66.8], [18.5, 6.5, 80.4], [25, 7.5, 80], [32, 8, 80.4], [40, 7.5, 78.6], [47, 6, 73.6], [52.5, 4.5, 67.6],
  // Round the eye: behind the lids (they lie on the ball: head.js), at its corners, the bag under it, and the furrow from
  // its inner corner down to the cheek.
  [32, 1, 74], [24, 0.5, 74], [40, 0.5, 71.6], [16, 0, 76], [47.5, -0.5, 69], [53, -1, 63.6], [59, 1, 54.4], [24, -7, 75.6], [32, -8.5, 77.4], [40, -7.5, 74.6], [46.5, -5.5, 70], [19.5, -10, 79], [25.5, -13, 77.6], [33, -14.5, 77.8], [40, -13.5, 75.8], [47, -11, 71.6], [53, -9.5, 65.4],
  // The nose: beside its bridge, its sides, where they meet the cheek; the ball of its tip; its wings and the crease
  // behind them.
  [4.5, 4, 88.6], [9, 4, 84.6], [5, -3, 90.4], [9.5, -3, 86.4], [13.5, -5, 81.8], [5.3, -10, 95.4], [10, -10, 89.4], [14.5, -12, 84.2], [5.8, -17, 100.2], [10.5, -17, 93], [15.2, -19, 87], [6.3, -24, 103.4], [11, -24, 96.6], [16, -26, 89.6], [6.8, -31, 107.6],
  [12, -31, 100.4], [16.5, -33, 93.4], [6.2, -36.5, 111.6], [12.2, -37, 102.4], [16.8, -38, 92.6], [5.6, -41.5, 109.6], [11.4, -42, 100.8], [4.2, -46, 104], [10, -46.5, 97.4], [15, -43.5, 92.6], [20, -30, 86.4], [20, -37, 85.6], [18.6, -43.5, 87.4],
  // The upper lip up to the fold beside it, the corners of the mouth, the lower lip, and the chin.
  [6, -54, 99.4], [6.5, -59.5, 99.9], [12, -51, 96.4], [12.5, -58, 96.8], [18, -51, 91.6], [19, -58, 91.8], [14, -62.5, 95.6], [20.5, -64.5, 90], [26, -67.5, 84], [8, -67, 95.4], [16, -67.2, 91.4], [7, -75, 97], [13.5, -73.5, 94.4], [20.5, -71, 89.6], [9, -84, 91.4],
  [18, -81, 88.4], [26, -78, 83.6], [10, -95, 92.4], [14.5, -103, 90.8], [24, -92, 84.4], [11, -113, 87.6], [20, -110, 83.6], [29, -104, 77.4],
  // The cheeks: beside the nose, over the cheekbone and back along its arch.
  [22, -22, 83.6], [28, -25, 83.6], [24.5, -33, 85.2], [30, -38, 85.2], [36, -24, 81.6], [37, -34, 82], [44, -21, 77.6], [45, -31, 77.2], [52, -19, 70.6], [53, -29, 68.6], [59, -17, 60.6], [60, -28, 57.4], [65, -15, 48.6], [65, -25, 45], [69, -13, 34], [70.2, -12, 19], [67.8, -11, 4],
  // Beside the mouth, and the hollow of the cheeks down to the jaw.
  [25, -45, 84.4], [29, -52, 83.4], [32.5, -59, 81.6], [32, -67, 79.6], [32, -75, 78.6], [36, -45, 80.4], [38, -56, 77.2], [39, -68, 74], [38, -80, 72.4], [45, -42, 74], [47, -55, 68.8], [48, -68, 64], [46.5, -82, 61], [52.6, -40, 64], [53.6, -54, 56], [54.4, -68, 49], [52, -83, 44.4],
  [59, -40, 51], [59, -54, 41], [58, -68, 32.4], [55, -82, 26.6], [64, -37, 35], [62.6, -52, 21.6], [60.6, -66, 14], [57, -79, 9], [67.4, -33, 15], [64.4, -50, 3], [60.4, -66, -3],
  // The edge of the jaw, and under it.
  [36, -99, 68.6], [44, -94, 57], [50, -89, 42], [54, -84, 26], [56, -80, 10], [20, -117, 70], [36, -107, 52], [42, -101, 35], [46, -95, 18], [18, -118, 44], [32, -111, 36],
  // The temples, hollow behind the edge of the brow, and what is before the ears.
  [61, 11, 52], [66, 17, 38.5], [70.5, 21, 22], [73, 26, 5], [64.5, 4, 43], [68.5, 6, 29], [71.2, 7, 15], [71, 9, 2], [69, -2, 5],
];

// The rest: the skull, round above the ears (its middle, and how wide, high and deep it is), below them the bone behind
// each ear and the back of the head down to the nape; and under the head what lies within the neck.
const SKULL = [[0, 28, -20], [73.5, 81, 93]];
const BELOW = [
  [66.4, -15, -14], [67, -16, -42], [61, -17, -66], [46, -18, -88], [24, -19, -103], [0, -20, -108], [64, -36, -14], [64.5, -37, -32], [60, -38, -53], [48, -39, -75], [28, -40, -91], [0, -41, -97],
  [51, -60, -26], [45, -60, -58], [22, -62, -78], [0, -63, -82],
];
const NECK = [[0, -112, 5], [30, -100, 0], [0, -98, -40], [36, -82, -32]];

// The weights of a spline: a set of linear equations, solved by elimination.
function solved(rows, right) {
  const n = right.length;

  for (let i = 0; i < n; i++) {
    let best = i;

    for (let j = i + 1; j < n; j++) {
      best = Math.abs(rows[j][i]) > Math.abs(rows[best][i]) ? j : best;
    }

    [rows[i], rows[best]] = [rows[best], rows[i]];
    [right[i], right[best]] = [right[best], right[i]];

    for (let j = i + 1; j < n; j++) {
      const share = rows[j][i] / rows[i][i];

      if (share) {
        for (let k = i; k < n; k++) {
          rows[j][k] -= share * rows[i][k];
        }

        right[j] -= share * right[i];
      }
    }
  }

  for (let i = n - 1; i >= 0; i--) {
    for (let k = i + 1; k < n; k++) {
      right[i] -= rows[i][k] * right[k];
    }

    right[i] /= rows[i][i];
  }

  return right;
}

// How freely the surface passes its landmarks by.
const EASE = 2e-6;

// The surface through the landmarks: out(x, y, z), how far out it is in a direction (a unit vector), and how that changes
// along the sphere (its slope).
function surface() {
  const above = Array.from({ length: 5 }, (_, i) => 4 + 21 * i).flatMap((up, i) => {
    const [[, y, z], [rx, ry, rz]] = SKULL;
    const h = (up - y) / ry;
    const wide = Math.sqrt(Math.max(0, 1 - h * h));

    return Array.from({ length: 9 }, (_, k) => (Math.PI * (k + (i % 2) * 0.5)) / 8.5).filter(a => a < 3.2)
      .map(a => [rx * wide * Math.sin(a), up, z - rz * wide * Math.cos(a)]).filter(p => p[2] < (p[1] > 60 ? 45 : -6));
  });
  const landmarks = [...FACE, ...above, [0, 109, -20], ...BELOW, ...NECK].map(p => p.map((v, k) => v / 1000 - MIDDLE[k]));
  const ways = landmarks.map(unit);
  const mirrored = ways.map(([x, y, z]) => [-x, y, z]);
  const gap = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  const weights = solved([
    ...ways.map((a, i) => [...ways.map((b, j) => gap(a, b) ** 3 + gap(a, mirrored[j]) ** 3 + (i === j ? EASE : 0)), 1, a[1], a[2]]),
    [...ways.map(() => 1), 0, 0, 0], [...ways.map(a => a[1]), 0, 0, 0], [...ways.map(a => a[2]), 0, 0, 0],
  ], [...landmarks.map(p => Math.hypot(...p)), 0, 0, 0]);
  const N = ways.length;
  const flat = Float64Array.from([...ways, ...mirrored].flat());

  return (x, y, z) => {
    let r = weights[N] + weights[N + 1] * y + weights[N + 2] * z;
    let gx = 0;
    let gy = weights[N + 1];
    let gz = weights[N + 2];

    for (let i = 0; i < 2 * N; i++) {
      const dx = x - flat[i * 3];
      const dy = y - flat[i * 3 + 1];
      const dz = z - flat[i * 3 + 2];
      const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
      const w = weights[i % N] * d;

      r += w * d * d;
      gx += 3 * w * dx;
      gy += 3 * w * dy;
      gz += 3 * w * dz;
    }

    const along = gx * x + gy * y + gz * z;

    return [r, Math.hypot(gx - along * x, gy - along * y, gz - along * z)];
  };
}

// The whole of it, as a shape for sculpt.js: how far a point is outside it. (A function, so that only the
// build works it out, and no page.)
export const form = () => {
  const out = surface();

  return {
    kind: 'form',
    box: [-0.076, -0.125, -0.115, 0.076, 0.111, 0.117],
    field(x, y, z) {
      const [px, py, pz] = [x - MIDDLE[0], y - MIDDLE[1], z - MIDDLE[2]];
      const l = Math.sqrt(px * px + py * py + pz * pz);

      // (Nowhere near the surface it need not be known.)
      if (l > 0.15) {
        return l - 0.135;
      }

      if (l < 0.05) {
        return -0.02;
      }

      const [r, slope] = out(px / l, py / l, pz / l);

      return (l - r) / Math.sqrt(1 + (slope / l) ** 2);
    },
  };
};
