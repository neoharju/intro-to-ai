// The characters of the river crossing, their boat and the riverside, as articulated figures (figures.js). The wolf,
// the goat and the farmer are sculpted (sculpt.js: shapes melted into one smooth body, with a skeleton), the boat is a
// parametric surface, the rest are meshes of smooth parts (ellipsoids, swept tubes, shapes turned on a lathe) tagged
// with the bone that moves them and their material. The characters, the boat and its oars are modelled in metres, to
// the proportions of the real things (a grey wolf 0.8 m at the shoulder, a goat 0.72 m, a man of 1.75 m, a rowing boat
// of 3.4 m), and the scene scales them all alike; each faces +z and stands on the ground at its origin. The bones and
// materials are listed with each, for the scene that animates and colours them.
import { roundedBox, sphere } from './geometry';
import { concat, sculpt } from './sculpt';
import { lathe, leaf, merge, torus, tube } from './shapes';

const ball = sphere(1, 22, 14);
const cone = (radius, height) => lathe([[0, 0], [radius, 0], [0, height]], 16, 1);
const mirror = (points, sign) => points.map(([x, y, z]) => [x * sign, y, z]);

// Mirrored shapes: the same shape on the left (+x) and on the right, with their bones.
const pair = (shape, left, right) => [mirrorShape(shape, 1, left), mirrorShape(shape, -1, right)];

function mirrorShape(shape, s, bone) {
  const flip = p => [p[0] * s, p[1], p[2]];
  const out = { ...shape, bone: bone ?? shape.bone };

  if (shape.at) {
    out.at = flip(shape.at);
    out.turn = shape.turn ? [shape.turn[0], shape.turn[1] * s, shape.turn[2] * s] : undefined;
  }

  if (shape.a) {
    out.a = flip(shape.a);
    out.b = flip(shape.b);
  }

  return out;
}

const E = (at, r, k, bone, material, turn) => ({ kind: 'ellipsoid', at, r, k, bone, material, turn });
const C = (a, b, r, k, bone, material) => ({ kind: 'cone', a, b, r, k, bone, material });

// Details that are too fine for the sculpture's grid (eyes, ears, horns, a hat), merged with the tags of a sculpture:
// [bone, material, 0, bone].
const details = parts => merge(parts.map(([geometry, transform, [bone, material]]) => [geometry, transform, [bone, material, 0, bone]]));

// The grey wolf, sculpted: a deep narrow chest, a tucked-up waist, a muscled croup, long thin legs with big paws, a
// thick ruff about the neck, a long muzzle, pointed ears and a bushy tail hanging low; grey-brown fur with a dark
// saddle, pale beneath and on the legs, the cheeks and the throat. Bones: 1 body, 2 neck and head, 3 jaw, 4 tail,
// 5-6 left foreleg (shoulder, elbow), 7-8 right foreleg, 9-10 left hind leg (hip, stifle), 11-12 right hind leg.
// Materials: 0 fur, 1 pale fur, 2 dark (nose, pupils, tail tip), 3 eyes (amber), 4 dark fur, 5 inside the ears.
export const WOLF = {
  skeleton: [
    [1, 0, [0, 0.62, 0]], [2, 1, [0, 0.72, 0.36]], [3, 2, [0, 0.805, 0.69]], [4, 1, [0, 0.67, -0.47]],
    [5, 1, [0.078, 0.62, 0.265]], [6, 5, [0.074, 0.36, 0.285]], [7, 1, [-0.078, 0.62, 0.265]], [8, 7, [-0.074, 0.36, 0.285]],
    [9, 1, [0.082, 0.65, -0.35]], [10, 9, [0.09, 0.45, -0.29]], [11, 1, [-0.082, 0.65, -0.35]], [12, 11, [-0.09, 0.45, -0.29]],
  ],
  mesh() {
    const shapes = [
      E([0, 0.6, 0.2], [0.135, 0.2, 0.22], 0.05, 1, 0),
      E([0, 0.62, 0.0], [0.125, 0.165, 0.2], 0.07, 1, 0),
      E([0, 0.645, -0.18], [0.095, 0.12, 0.16], 0.07, 1, 0),
      E([0, 0.655, -0.35], [0.11, 0.13, 0.14], 0.06, 1, 0),
      E([0, 0.725, 0.2], [0.095, 0.07, 0.13], 0.06, 1, 0),
      ...pair(E([0.075, 0.66, 0.24], [0.05, 0.11, 0.08], 0.04, 1, 0)),
      E([0, 0.72, 0.41], [0.125, 0.15, 0.12], 0.06, 2, 0),
      C([0, 0.7, 0.34], [0, 0.82, 0.54], [0.095, 0.07], 0.05, 2, 0),
      E([0, 0.87, 0.6], [0.077, 0.072, 0.09], 0.04, 2, 0),
      ...pair(E([0.036, 0.893, 0.675], [0.028, 0.02, 0.028], 0.025, 2, 0)),
      ...pair(E([0.058, 0.835, 0.62], [0.045, 0.05, 0.05], 0.035, 2, 1)),
      C([0, 0.856, 0.66], [0, 0.822, 0.84], [0.042, 0.024], 0.035, 2, 0),
      E([0, 0.826, 0.852], [0.02, 0.016, 0.016], 0.008, 2, 2),
      C([0, 0.808, 0.68], [0, 0.8, 0.82], [0.027, 0.016], 0.02, 3, 1),
      C([0, 0.67, -0.47], [0, 0.61, -0.59], [0.035, 0.058], 0.04, 4, 0),
      C([0, 0.61, -0.59], [0, 0.48, -0.665], [0.058, 0.062], 0.03, 4, 0),
      C([0, 0.48, -0.665], [0, 0.33, -0.69], [0.06, 0.03], 0.03, 4, 0),
      ...pair(C([0.078, 0.62, 0.265], [0.074, 0.36, 0.285], [0.055, 0.03], 0.04, 5, 0), 5, 7),
      ...pair(C([0.074, 0.36, 0.285], [0.07, 0.075, 0.3], [0.027, 0.021], 0.02, 6, 1), 6, 8),
      ...pair(C([0.07, 0.075, 0.3], [0.07, 0.03, 0.325], [0.021, 0.024], 0.015, 6, 1), 6, 8),
      ...pair(E([0.07, 0.026, 0.338], [0.032, 0.025, 0.044], 0.02, 6, 1), 6, 8),
      ...pair(C([0.082, 0.65, -0.35], [0.09, 0.45, -0.29], [0.08, 0.048], 0.05, 9, 0), 9, 11),
      ...pair(C([0.09, 0.45, -0.29], [0.08, 0.25, -0.42], [0.042, 0.026], 0.025, 10, 0), 10, 12),
      ...pair(C([0.08, 0.25, -0.42], [0.075, 0.06, -0.395], [0.024, 0.021], 0.02, 10, 1), 10, 12),
      ...pair(E([0.075, 0.026, -0.37], [0.031, 0.024, 0.042], 0.02, 10, 1), 10, 12),
    ];
    const paints = [
      E([0, 0.43, 0.02], [0.16, 0.12, 0.36], 0, 0, 1),
      E([0, 0.6, 0.44], [0.09, 0.17, 0.09], 0, 0, 1),
      E([0, 0.8, -0.05], [0.13, 0.11, 0.38], 0, 0, 4),
      E([0, 0.875, 0.76], [0.028, 0.025, 0.11], 0, 0, 4),
      E([0, 0.66, -0.58], [0.07, 0.06, 0.1], 0, 0, 4),
      E([0, 0.32, -0.69], [0.07, 0.05, 0.07], 0, 0, 4),
    ];
    const extras = [];

    [1, -1].forEach(s => {
      extras.push(
        [ball, { at: [0.041 * s, 0.889, 0.701], scale: 0.0115 }, [2, 3]],
        [ball, { at: [0.0445 * s, 0.89, 0.71], scale: 0.0055 }, [2, 2]],
        [cone(0.033, 0.088), { at: [0.047 * s, 0.928, 0.598], turn: [-0.22, 0, -0.3 * s] }, [2, 0]],
        [cone(0.021, 0.062), { at: [0.047 * s, 0.932, 0.606], turn: [-0.22, 0, -0.3 * s] }, [2, 5]],
      );
    });

    return concat([sculpt({ shapes, paints, step: 0.012 }), details(extras)]);
  },
};

// The goat, sculpted: a lean barrel of a body with its hip bones and spine showing, thin legs with knobbly knees and
// small dark hooves, a long straight face, upright ears, horns sweeping back, a beard on its chin, wattles at its
// throat and a short tail held up; a brown coat with white legs, belly and muzzle, white stripes down its face and a
// dark stripe along its back (the markings of a Toggenburg), and a collar with a bell. Bones as the wolf's: 1 body,
// 2 neck and head (with the collar), 3 jaw (and beard), 4 tail, 5-12 the legs. Materials: 0 coat, 1 white, 2 dark
// (hooves, pupils), 3 eyes (gold), 4 horn, 5 collar, 6 bell (metal), 7 dark coat (beard, the stripe along the back).
export const GOAT = {
  skeleton: [
    [1, 0, [0, 0.55, 0]], [2, 1, [0, 0.62, 0.27]], [3, 2, [0, 0.8, 0.53]], [4, 1, [0, 0.645, -0.4]],
    [5, 1, [0.07, 0.5, 0.245]], [6, 5, [0.068, 0.3, 0.266]], [7, 1, [-0.07, 0.5, 0.245]], [8, 7, [-0.068, 0.3, 0.266]],
    [9, 1, [0.075, 0.58, -0.27]], [10, 9, [0.08, 0.42, -0.21]], [11, 1, [-0.075, 0.58, -0.27]], [12, 11, [-0.08, 0.42, -0.21]],
  ],
  mesh() {
    const shapes = [
      E([0, 0.53, -0.03], [0.145, 0.17, 0.32], 0.06, 1, 0),
      E([0, 0.52, 0.21], [0.125, 0.16, 0.14], 0.06, 1, 0),
      E([0, 0.64, 0.17], [0.075, 0.06, 0.12], 0.05, 1, 0),
      E([0, 0.575, -0.28], [0.115, 0.125, 0.13], 0.05, 1, 0),
      ...pair(E([0.088, 0.655, -0.24], [0.032, 0.032, 0.034], 0.03, 1, 0)),
      ...pair(E([0.048, 0.615, -0.385], [0.024, 0.024, 0.024], 0.025, 1, 0)),
      C([0, 0.655, 0.2], [0, 0.665, -0.3], [0.03, 0.028], 0.04, 1, 0),
      E([0, 0.42, 0.0], [0.12, 0.08, 0.24], 0.06, 1, 0),
      C([0, 0.6, 0.27], [0, 0.81, 0.43], [0.07, 0.042], 0.05, 2, 0),
      E([0, 0.86, 0.47], [0.052, 0.062, 0.07], 0.035, 2, 0),
      C([0, 0.855, 0.5], [0, 0.795, 0.655], [0.042, 0.025], 0.03, 2, 0),
      E([0, 0.787, 0.665], [0.029, 0.022, 0.02], 0.015, 2, 1),
      ...pair(E([0.03, 0.885, 0.51], [0.024, 0.018, 0.024], 0.02, 2, 0)),
      ...pair(C([0.02, 0.62, 0.36], [0.02, 0.57, 0.375], [0.008, 0.01], 0.01, 2, 0)),
      C([0, 0.8, 0.52], [0, 0.776, 0.635], [0.024, 0.014], 0.02, 3, 0),
      C([0, 0.772, 0.6], [0, 0.69, 0.6], [0.018, 0.004], 0.015, 3, 7),
      C([0, 0.645, -0.4], [0, 0.735, -0.44], [0.024, 0.012], 0.02, 4, 0),
      ...pair(C([0.07, 0.5, 0.245], [0.068, 0.305, 0.265], [0.044, 0.026], 0.04, 5, 0), 5, 7),
      ...pair(E([0.068, 0.3, 0.268], [0.025, 0.026, 0.026], 0.02, 6, 1), 6, 8),
      ...pair(C([0.068, 0.3, 0.266], [0.065, 0.05, 0.278], [0.019, 0.016], 0.015, 6, 1), 6, 8),
      ...pair(C([0.065, 0.05, 0.28], [0.065, 0.006, 0.292], [0.018, 0.021], 0.008, 6, 2), 6, 8),
      ...pair(C([0.075, 0.58, -0.27], [0.08, 0.42, -0.21], [0.068, 0.042], 0.045, 9, 0), 9, 11),
      ...pair(C([0.08, 0.42, -0.21], [0.072, 0.245, -0.325], [0.033, 0.021], 0.025, 10, 0), 10, 12),
      ...pair(E([0.072, 0.242, -0.33], [0.022, 0.024, 0.024], 0.015, 10, 1), 10, 12),
      ...pair(C([0.072, 0.24, -0.328], [0.068, 0.05, -0.31], [0.018, 0.016], 0.015, 10, 1), 10, 12),
      ...pair(C([0.068, 0.05, -0.308], [0.068, 0.006, -0.296], [0.018, 0.021], 0.008, 10, 2), 10, 12),
    ];
    const paints = [
      E([0, 0.36, 0.0], [0.14, 0.09, 0.28], 0, 0, 1),
      E([0, 0.69, -0.03], [0.03, 0.05, 0.36], 0, 0, 7),
      ...pair(E([0.028, 0.84, 0.575], [0.013, 0.014, 0.075], 0, 0, 1, [0.55, 0, 0])),
      E([0, 0.6, -0.42], [0.06, 0.07, 0.04], 0, 0, 1),
    ];
    const extras = [
      [torus(0.06, 0.01, 28, 8), { at: [0, 0.69, 0.335], turn: [-0.95, 0, 0] }, [2, 5]],
      [ball, { at: [0, 0.625, 0.37], scale: 0.02 }, [2, 6]],
    ];

    [1, -1].forEach(s => {
      extras.push(
        [ball, { at: [0.046 * s, 0.876, 0.508], scale: 0.0115 }, [2, 3]],
        [ball, { at: [0.0565 * s, 0.877, 0.511], scale: [0.0025, 0.0032, 0.008] }, [2, 2]],
        [ball, { at: [0.064 * s, 0.905, 0.462], scale: [0.048, 0.011, 0.021], turn: [0, 0, 0.62 * s] }, [2, 0]],
        [ball, { at: [0.065 * s, 0.908, 0.466], scale: [0.036, 0.005, 0.013], turn: [0, 0, 0.62 * s] }, [2, 1]],
        [tube(mirror([[0.024, 0.915, 0.465], [0.034, 0.97, 0.43], [0.046, 1.0, 0.36], [0.058, 0.985, 0.29]], s),
          [0.016, 0.012, 0.008, 0.003]), {}, [2, 4]],
      );
    });

    return concat([sculpt({ shapes, paints, step: 0.0105 }), details(extras)]);
  },
};

// The farmer, a man of 1.75 m, sculpted: a checked shirt with its sleeves rolled up, denim dungarees (bib and
// straps), boots, hands with thumbs, a face with a nose, brows and cheekbones, a beard, and a straw hat. His skeleton
// lets him walk, carry, sit down and row: 1 pelvis, 2 spine, 3 head, 4-5 left arm (shoulder, elbow), 6-7 right arm,
// 8-9 left leg (hip, knee), 10-11 right leg. Materials: 0 skin, 1 shirt, 2 denim, 3 boots, 4 straw, 5 hat band, 6 dark
// (eyes, buttons), 7 hair and beard.
export const FARMER = {
  skeleton: [
    [1, 0, [0, 0.93, 0]], [2, 1, [0, 1.02, 0]], [3, 2, [0, 1.5, 0]],
    [4, 2, [0.19, 1.415, 0]], [5, 4, [0.212, 1.155, 0.012]], [6, 2, [-0.19, 1.415, 0]], [7, 6, [-0.212, 1.155, 0.012]],
    [8, 1, [0.095, 0.92, 0]], [9, 8, [0.1, 0.51, 0.012]], [10, 1, [-0.095, 0.92, 0]], [11, 10, [-0.1, 0.51, 0.012]],
  ],
  // How high his hips are above his feet, standing; and the height of a seat that he sits on.
  hips: 0.93,
  mesh() {
    const shapes = [
      E([0, 0.95, 0], [0.16, 0.11, 0.1], 0.06, 1, 2),
      E([0, 0.92, -0.04], [0.15, 0.09, 0.09], 0.05, 1, 2),
      E([0, 1.12, 0.005], [0.15, 0.15, 0.1], 0.07, 2, 1),
      E([0, 1.3, 0.0], [0.165, 0.145, 0.105], 0.07, 2, 1),
      C([-0.165, 1.415, 0.0], [0.165, 1.415, 0.0], [0.058, 0.058], 0.06, 2, 1),
      E([0, 1.45, -0.01], [0.11, 0.05, 0.065], 0.05, 2, 1),
      C([0, 1.44, 0.0], [0, 1.56, 0.012], [0.052, 0.047], 0.03, 2, 0),
      E([0, 1.675, -0.005], [0.074, 0.088, 0.09], 0.03, 3, 0),
      E([0, 1.635, 0.03], [0.066, 0.085, 0.07], 0.04, 3, 0),
      E([0, 1.575, 0.042], [0.055, 0.04, 0.058], 0.035, 3, 0),
      C([0, 1.668, 0.088], [0, 1.638, 0.107], [0.011, 0.016], 0.012, 3, 0),
      E([0, 1.697, 0.072], [0.058, 0.016, 0.022], 0.02, 3, 0),
      ...pair(E([0.04, 1.645, 0.067], [0.024, 0.02, 0.02], 0.02, 3, 0)),
      ...pair(E([0.074, 1.655, 0.002], [0.012, 0.027, 0.019], 0.012, 3, 0)),
      E([0, 1.585, 0.062], [0.058, 0.05, 0.045], 0.03, 3, 7),
      E([0, 1.623, 0.094], [0.035, 0.01, 0.014], 0.01, 3, 7),
      ...pair(C([0.19, 1.415, 0], [0.212, 1.155, 0.012], [0.05, 0.041], 0.04, 4, 1), 4, 6),
      ...pair(C([0.212, 1.155, 0.012], [0.226, 0.905, 0.045], [0.039, 0.028], 0.025, 5, 0), 5, 7),
      ...pair(E([0.214, 1.12, 0.016], [0.046, 0.025, 0.046], 0.015, 5, 1), 5, 7),
      ...pair(E([0.229, 0.85, 0.052], [0.024, 0.048, 0.034], 0.02, 5, 0), 5, 7),
      ...pair(C([0.218, 0.875, 0.07], [0.212, 0.84, 0.088], [0.011, 0.009], 0.01, 5, 0), 5, 7),
      ...pair(C([0.095, 0.93, 0.0], [0.1, 0.52, 0.012], [0.083, 0.058], 0.06, 8, 2), 8, 10),
      ...pair(E([0.1, 0.51, 0.018], [0.058, 0.06, 0.06], 0.03, 9, 2), 9, 11),
      ...pair(C([0.1, 0.51, 0.012], [0.1, 0.11, 0.0], [0.056, 0.048], 0.03, 9, 2), 9, 11),
      ...pair(C([0.1, 0.14, 0.0], [0.1, 0.07, 0.0], [0.05, 0.052], 0.02, 9, 3), 9, 11),
      ...pair(E([0.1, 0.05, 0.045], [0.05, 0.05, 0.12], 0.03, 9, 3), 9, 11),
      ...pair(E([0.1, 0.012, 0.045], [0.054, 0.014, 0.13], 0.01, 9, 3), 9, 11),
    ];
    const paints = [
      E([0, 0.98, 0], [0.2, 0.1, 0.15], 0, 0, 2),
      E([0, 1.2, 0.085], [0.11, 0.14, 0.06], 0, 0, 2),
      E([0, 1.06, -0.075], [0.12, 0.07, 0.05], 0, 0, 2),
      ...pair(C([0.07, 1.33, 0.1], [0.11, 1.46, -0.02], [0.018, 0.018], 0, 0, 2)),
      ...pair(C([0.11, 1.46, -0.02], [0.06, 1.3, -0.11], [0.018, 0.018], 0, 0, 2)),
      E([0, 1.67, -0.045], [0.08, 0.055, 0.06], 0, 0, 7),
      ...pair(E([0.032, 1.7, 0.088], [0.018, 0.006, 0.01], 0, 0, 7)),
    ];
    const extras = [
      [lathe([[0, 0], [0.205, 0], [0.215, 0.008], [0.2, 0.014], [0, 0.014]], 40, 0.5), { at: [0, 1.738, 0.004] }, [3, 4]],
      [lathe([[0, 0], [0.096, 0], [0.093, 0.08], [0.078, 0.104], [0, 0.11]], 32, 0.6), { at: [0, 1.748, 0.004] }, [3, 4]],
      [torus(0.095, 0.011, 32, 8), { at: [0, 1.764, 0.004] }, [3, 5]],
    ];

    [1, -1].forEach(s => {
      extras.push(
        [ball, { at: [0.031 * s, 1.681, 0.084], scale: [0.0095, 0.007, 0.006] }, [3, 6]],
        [ball, { at: [0.07 * s, 1.29, 0.112], scale: 0.009 }, [2, 6]],
      );
    });

    return concat([sculpt({ shapes, paints, step: 0.0105 }), details(extras)]);
  },
};

// The cabbage (modelled at 0.34 across; the scene sizes it): a round, pale heart wrapped in leaves, the inner ones curling over it and the outer ones larger,
// cupped round it and opening a little at the top, each with a pale midrib. Joint 1 is the ring of outer leaves (they
// shiver). Materials: 0 heart, 1 inner leaves, 2 outer leaves, 3 midribs and stalk.
export const CABBAGE = {
  joints: { leaves: [0, 0.03, 0, 0, 1, 0] },
  mesh() {
    const parts = [
      [ball, { at: [0, 0.112, 0], scale: [0.084, 0.08, 0.084] }, [0, 0]],
      [tube([[0, 0.03, 0], [0, 0.0, 0]], [0.034, 0.03]), {}, [0, 3]],
    ];
    const inner = leaf(0.15, 0.1, -0.75, -0.3, 0.04);
    const outer = leaf(0.17, 0.13, 0.55, -0.45, 0.08);

    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * 2 * Math.PI + 0.3;

      parts.push([inner.sheet, { at: [Math.sin(a) * 0.07, 0.035, Math.cos(a) * 0.07], turn: [0, a, 0] }, [0, 1]]);
    }

    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * 2 * Math.PI;
      const at = [Math.sin(a) * 0.088, 0.012, Math.cos(a) * 0.088];
      const rib = outer.spine.slice(0, 10);

      parts.push(
        [outer.sheet, { at, turn: [0.12, a, 0] }, [1, 2]],
        [tube(rib.map(([x, y, z]) => [x, y, z + 0.004]), rib.map((p, i) => 0.006 * (1 - i / 11)), 6), { at, turn: [0.12, a, 0] }, [1, 3]],
      );
    }

    return merge(parts);
  },
};



// The rowing boat: double-ended (a peapod, so that it can be rowed either way), 3.4 m long and 1.1 m in the beam,
// its waterline at y = 0 and its long axis along x. The hull is a parametric surface: its half-beam narrows to a stem
// at each end, its sheer rises towards them and its keel rocks up; the outside, the inside a plank's thickness in, and
// the gunwale between them, with a rail along it, stem posts, a keel, floorboards, two thwarts (the rower's, and one
// at the far end) and the oarlocks. Materials: 0 paint, 1 wood (inside, floorboards, thwarts), 3 dark wood (rails,
// stems, keel), 4 metal (oarlocks).
export const HULL = { length: 1.7, beam: 0.55, sheer: 0.17, rise: 0.12, keel: -0.24, rocker: 0.25, thickness: 0.025, floor: -0.143 };

// Along the boat (x, in metres): the rower's thwart, the oarlocks (ahead of him, as he faces the end he rows away
// from) and where the cargo stands; and how far above the gunwale an oar turns in its oarlock.
export const ROWING = { seat: -0.55, oarlocks: -0.85, cargo: 0.6, lift: 0.1 };

function hullBeam(u) {
  return HULL.beam * (Math.max(0, 1 - Math.abs(u) ** 2.4) ** 0.62);
}

function hullPoint(u, phi, inset) {
  const { length, sheer, rise, keel, rocker } = HULL;
  const b = Math.max(0, hullBeam(u) - inset);
  const s = sheer + rise * u * u;
  const k = keel * (1 - rocker * u * u) + inset;

  return [length * u, s - (s - k) * Math.sin(phi) ** 1.5, b * Math.cos(phi)];
}

// The half-beam of the inside of the hull at the gunwale, at x (metres).
export function innerBeam(x) {
  return Math.max(0, hullBeam(x / HULL.length) - HULL.thickness);
}

// Where an oar turns, in the boat's metres: in the oarlock on the side `side` (1 or -1).
export function oarlock(side) {
  const u = ROWING.oarlocks / HULL.length;

  return [ROWING.oarlocks, HULL.sheer + HULL.rise * u * u + ROWING.lift, side * hullBeam(u)];
}

// A small mesh builder: vertices with normals, and quads wound so that they face a given way.
function builder() {
  const positions = [];
  const normals = [];
  const indices = [];

  return {
    vertex(p, n) {
      positions.push(p[0], p[1], p[2]);
      normals.push(n[0], n[1], n[2]);
      return positions.length / 3 - 1;
    },
    // The quad a, b, c, d (in order round it), wound to face along `facing`.
    quad(a, b, c, d, facing) {
      const P = i => [positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]];
      const [pa, pb, pc] = [P(a), P(b), P(c)];
      const e1 = [pb[0] - pa[0], pb[1] - pa[1], pb[2] - pa[2]];
      const e2 = [pc[0] - pa[0], pc[1] - pa[1], pc[2] - pa[2]];
      const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];

      if (n[0] * facing[0] + n[1] * facing[1] + n[2] * facing[2] >= 0) {
        indices.push(a, b, c, a, c, d);
      } else {
        indices.push(a, c, b, a, d, c);
      }
    },
    geometry() {
      return {
        positions: new Float32Array(positions),
        normals: new Float32Array(normals),
        indices: positions.length / 3 > 65535 ? new Uint32Array(indices) : new Uint16Array(indices),
        extra: null,
      };
    },
  };
}

// One side of the hull (outside or inside) as a grid over (u, phi), with normals from its partial derivatives.
function hullSurface(inset, outward) {
  const U = 56;
  const V = 18;
  const mesh = builder();
  const grid = [];
  const e = 1e-3;

  for (let i = 0; i <= U; i++) {
    const u = -1 + (2 * i) / U;
    const row = [];

    for (let j = 0; j <= V; j++) {
      const phi = (Math.PI * j) / V;
      const p = hullPoint(u, phi, inset);
      const du = hullPoint(Math.min(1, u + e), phi, inset).map((v, k) => v - hullPoint(Math.max(-1, u - e), phi, inset)[k]);
      const dp = hullPoint(u, phi + e, inset).map((v, k) => v - hullPoint(u, phi - e, inset)[k]);
      let n = [dp[1] * du[2] - dp[2] * du[1], dp[2] * du[0] - dp[0] * du[2], dp[0] * du[1] - dp[1] * du[0]];
      const mid = (HULL.sheer + HULL.keel) / 2;
      const away = [0, p[1] - mid, p[2]];
      const length = Math.hypot(...n) || 1;

      n = n.map(v => v / length);

      if ((n[1] * away[1] + n[2] * away[2] < 0) === outward) {
        n = n.map(v => -v);
      }

      row.push({ index: mesh.vertex(p, n), n });
    }

    grid.push(row);
  }

  for (let i = 0; i < U; i++) {
    for (let j = 0; j < V; j++) {
      const a = grid[i][j];
      const facing = a.n;

      mesh.quad(a.index, grid[i + 1][j].index, grid[i + 1][j + 1].index, grid[i][j + 1].index, facing);
    }
  }

  return mesh.geometry();
}

// The gunwale: the strip on top between the outside and the inside, on both sides.
function gunwale() {
  const U = 56;
  const mesh = builder();

  [0, Math.PI].forEach(phi => {
    let last = null;

    for (let i = 0; i <= U; i++) {
      const u = -1 + (2 * i) / U;
      const outer = mesh.vertex(hullPoint(u, phi, 0), [0, 1, 0]);
      const inner = mesh.vertex(hullPoint(u, phi, HULL.thickness), [0, 1, 0]);

      if (last) {
        mesh.quad(last[0], outer, inner, last[1], [0, 1, 0]);
      }

      last = [outer, inner];
    }
  });

  return mesh.geometry();
}

export const BOAT = {
  mesh() {
    const { length, sheer, rise, keel, rocker } = HULL;
    const rail = s => {
      const points = [];

      for (let i = 0; i <= 24; i++) {
        const u = -0.96 + (1.92 * i) / 24;

        points.push([length * u, sheer + rise * u * u + 0.012, s * (hullBeam(u) + 0.008)]);
      }

      return tube(points, points.map(() => 0.016), 8);
    };
    const thwart = x => {
      const half = innerBeam(x) * 0.92;

      return [roundedBox(0.11, 0.016, half, 0.012, 2), { at: [x, HULL.floor + 0.285, 0] }, [0, 1]];
    };
    const parts = [
      [hullSurface(0, true), {}, [0, 0]],
      [hullSurface(HULL.thickness, false), {}, [0, 1]],
      [gunwale(), {}, [0, 3]],
      [rail(1), {}, [0, 3]],
      [rail(-1), {}, [0, 3]],
      [roundedBox(0.95, 0.012, 0.2, 0.01, 2), { at: [0, HULL.floor - 0.012, 0] }, [0, 1]],
      thwart(ROWING.seat),
      thwart(1.25),
    ];

    [-1, 1].forEach(end => {
      parts.push([tube([[end * length, keel * (1 - rocker), 0], [end * (length + 0.025), sheer + rise + 0.035, 0]], [0.024, 0.02], 8), {}, [0, 3]]);
    });

    const keelLine = [];

    for (let i = 0; i <= 16; i++) {
      const u = -0.97 + (1.94 * i) / 16;

      keelLine.push([length * u, keel * (1 - rocker * u * u) - 0.01, 0]);
    }

    parts.push([tube(keelLine, keelLine.map(() => 0.02), 6), {}, [0, 3]]);

    // The oarlocks: a pin and its fork on each gunwale.
    [-1, 1].forEach(s => {
      const [x, y, z] = oarlock(s);

      parts.push(
        [tube([[x, y - ROWING.lift, z], [x, y - 0.008, z]], [0.012, 0.012], 6), {}, [0, 4]],
        [torus(0.024, 0.006, 16, 6), { at: [x, y, z], turn: [0, 0, Math.PI / 2] }, [0, 4]],
      );
    });

    return merge(parts);
  },
  // The lid over the inside of the hull, just under the gunwale: drawn into the depth buffer only, it keeps the river's
  // surface from showing through the floor of a boat that sits, as boats do, with its floor below the waterline.
  lid() {
    const U = 56;
    const mesh = builder();
    let last = null;

    for (let i = 0; i <= U; i++) {
      const u = -1 + (2 * i) / U;
      const y = HULL.sheer + HULL.rise * u * u - 0.012;
      const half = Math.max(0, hullBeam(u) - HULL.thickness);
      const left = mesh.vertex([HULL.length * u, y, half], [0, 1, 0]);
      const right = mesh.vertex([HULL.length * u, y, -half], [0, 1, 0]);

      if (last) {
        mesh.quad(last[0], left, right, last[1], [0, 1, 0]);
      }

      last = [left, right];
    }

    return merge([[mesh.geometry(), {}, [0, 0]]]);
  },
};

// An oar of 2.35 m, its pivot (where it sits in the oarlock) at the origin and its shaft along +z, out from the boat:
// the grip inboard, a leather sleeve at the oarlock, the blade at the end (flat across x, so that it pulls along the
// boat). Materials: 0 wood, 1 leather and grip.
export const OAR = {
  mesh() {
    return merge([
      [tube([[0, 0, -0.74], [0, 0, -0.6]], [0.02, 0.02], 10), {}, [0, 1]],
      [tube([[0, 0, -0.6], [0, 0, 0.3], [0, 0, 1.22]], [0.022, 0.024, 0.019], 10), {}, [0, 0]],
      [tube([[0, 0, -0.06], [0, 0, 0.09]], [0.028, 0.028], 10), {}, [0, 1]],
      [ball, { at: [0, 0, 1.43], scale: [0.01, 0.078, 0.25] }, [0, 0]],
    ]);
  },
};

// A fish, 0.17 long, facing +z: a body turned on a lathe and flattened from the sides, a pale belly, a forked tail,
// fins and eyes. Joint 1: the tail (it beats about y). Materials: 0 back, 1 belly, 2 fins, 3 eyes.
export const FISH = {
  joints: { tail: [0, 0, -0.07, 0, 1, 0] },
  mesh() {
    const body = lathe([[0, -0.085], [0.012, -0.075], [0.026, -0.045], [0.032, -0.005], [0.028, 0.035], [0.017, 0.065],
      [0, 0.085]], 18, 1.2);
    const parts = [
      [body, { scale: [0.72, 1, 1], turn: [Math.PI / 2, 0, 0] }, [0, 0]],
      [ball, { at: [0, -0.011, 0.004], scale: [0.02, 0.02, 0.064] }, [0, 1]],
      [ball, { at: [0, 0.017, -0.098], scale: [0.004, 0.028, 0.017], turn: [0.65, 0, 0] }, [1, 2]],
      [ball, { at: [0, -0.017, -0.098], scale: [0.004, 0.028, 0.017], turn: [-0.65, 0, 0] }, [1, 2]],
      [ball, { at: [0, 0.031, -0.004], scale: [0.003, 0.016, 0.03], turn: [-0.35, 0, 0] }, [0, 2]],
    ];

    [1, -1].forEach(s => {
      parts.push(
        [ball, { at: [0.021 * s, -0.012, 0.028], scale: [0.013, 0.003, 0.016], turn: [0, 0, 0.5 * s] }, [0, 2]],
        [ball, { at: [0.0175 * s, 0.007, 0.052], scale: 0.0058 }, [0, 3]],
      );
    });

    return merge(parts);
  },
};


// The riverside's scenery as one static mesh, in the scene's units: stones, cattails with their leaves, bushes and
// small flowers, each given as a list of placements on the ground. Stones: [x, y, z, sx, sy, sz, yaw, wet];
// cattails: [x, y, z, height, lean, turn]; bushes: [x, y, z, size]; flowers: [x, y, z, height, kind (0 a daisy, 1 a
// buttercup)]. Materials: 0 stone, 1 wet stone, 2 stems and leaves, 3 cattails' heads, 4 foliage, 5 light foliage,
// 6 white petals, 7 yellow petals and hearts.
export function riverside({ stones = [], cattails = [], bushes = [], flowers = [] }) {
  const pebble = sphere(1, 14, 9);
  const lump = sphere(1, 16, 10);
  const petal = sphere(1, 6, 4);
  const parts = [];

  stones.forEach(([x, y, z, sx, sy, sz, yaw, wet]) => {
    parts.push([pebble, { at: [x, y, z], scale: [sx, sy, sz], turn: [0.25 * Math.sin(yaw * 3), yaw, 0.2 * Math.cos(yaw * 5)] }, [0, wet ? 1 : 0]]);
  });

  cattails.forEach(([x, y, z, height, lean, turn]) => {
    const dx = Math.sin(turn) * lean;
    const dz = Math.cos(turn) * lean;
    const point = t => [x + dx * t * t, y + height * t, z + dz * t * t];

    parts.push(
      [tube([point(0), point(0.45), point(0.8), point(1.08)], [0.004, 0.0035, 0.003, 0.001], 6), {}, [0, 2]],
      [tube([point(0.76), point(0.95)], [0.0095, 0.0095], 8), {}, [0, 3]],
    );

    for (let k = 0; k < 2; k++) {
      const yaw = turn + (k ? 2.2 : -1.9);
      const blade = leaf(height * (0.75 + 0.15 * k), 0.011, 0.75, -0.3, 0, 7, 2).sheet;

      parts.push([blade, { at: [x, y, z], turn: [0, yaw, 0] }, [0, 2]]);
    }
  });

  bushes.forEach(([x, y, z, size]) => {
    [[0, 0.55, 0, 0.62], [0.45, 0.4, 0.15, 0.48], [-0.42, 0.42, 0.1, 0.5], [0.1, 0.36, 0.45, 0.46], [-0.15, 0.4, -0.4, 0.5],
      [0.25, 0.86, -0.05, 0.42], [-0.22, 0.8, 0.15, 0.4]].forEach(([lx, ly, lz, r], k) => {
      parts.push([lump, { at: [x + lx * size, y + ly * size, z + lz * size], scale: r * size }, [0, k % 3 === 1 ? 5 : 4]]);
    });
  });

  flowers.forEach(([x, y, z, height, kind]) => {
    parts.push([tube([[x, y, z], [x, y + height, z]], [0.0022, 0.0018], 4), {}, [0, 2]]);

    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * 2 * Math.PI;

      parts.push([petal, {
        at: [x + Math.sin(a) * 0.009, y + height + 0.002, z + Math.cos(a) * 0.009], scale: [0.0072, 0.002, 0.0044],
        turn: [0, a - Math.PI / 2, 0],
      }, [0, kind ? 7 : 6]]);
    }

    parts.push([petal, { at: [x, y + height + 0.003, z], scale: [0.0048, 0.003, 0.0048] }, [0, kind ? 3 : 7]]);
  });

  return merge(parts);
}

// Trees for the banks behind, as one static mesh in the scene's units: a trunk that flares at its roots, leans and
// tapers, a few boughs, and a crown of clumps (the scene gives the clumps fur, which turns them into foliage). Each
// tree: [x, y, z, height, lean, turn]. Materials: 0 bark, 1 leaves, 2 lighter leaves.
export function trees(list) {
  const lump = sphere(1, 18, 12);
  const parts = [];

  list.forEach(([x, y, z, height, lean, turn], k) => {
    const dx = Math.sin(turn) * lean;
    const dz = Math.cos(turn) * lean;
    const stem = t => [x + dx * t * t, y + height * 0.6 * t, z + dz * t * t];
    const top = stem(1);

    parts.push(
      [tube([stem(0), stem(0.35), stem(0.7), stem(1)], [height * 0.045, height * 0.034, height * 0.026, height * 0.018], 10), {}, [0, 0]],
      [tube([[x, y - 0.03, z], [x, y + height * 0.07, z]], [height * 0.075, height * 0.046], 10), {}, [0, 0]],
    );

    for (let b = 0; b < 4; b++) {
      const a = turn + b * 1.7 + k * 0.9;
      const start = stem(0.5 + 0.13 * b);
      const reach = height * (0.2 + 0.04 * (b % 2));
      const end = [start[0] + Math.sin(a) * reach, start[1] + height * 0.16, start[2] + Math.cos(a) * reach];
      const middle = [(start[0] + end[0]) / 2, (start[1] + end[1]) / 2 + height * 0.02, (start[2] + end[2]) / 2];

      parts.push([tube([start, middle, end], [height * 0.016, height * 0.012, height * 0.007], 6), {}, [0, 0]]);
    }

    // The crown: a broad dome of clumps round the top, and a few hanging lower at its edge.
    const crown = [[0, 0.16, 0, 0.3], [0.22, 0.1, 0.06, 0.24], [-0.2, 0.12, 0.1, 0.25], [0.05, 0.12, 0.22, 0.24],
      [-0.06, 0.1, -0.22, 0.25], [0.16, 0.28, -0.1, 0.2], [-0.14, 0.3, -0.04, 0.2], [0.02, 0.36, 0.08, 0.18],
      [0.3, -0.04, -0.14, 0.17], [-0.3, -0.02, 0.18, 0.17], [0.12, -0.05, 0.3, 0.16]];

    crown.forEach(([cx, cy, cz, r], c) => {
      const a = turn + k;
      const rx = cx * Math.cos(a) + cz * Math.sin(a);
      const rz = -cx * Math.sin(a) + cz * Math.cos(a);

      parts.push([lump, { at: [top[0] + rx * height, top[1] + cy * height, top[2] + rz * height], scale: [r * height, r * height * 0.82, r * height] },
        [0, c % 3 === 1 ? 2 : 1]]);
    });
  });

  return merge(parts);
}

// A water lily's pad, of radius 1: a disc with a notch, its rim turned up a little; and the flower that may sit on
// it, two rings of petals round a golden heart. extra = [part, 0]: 0 the pad, 1 a petal, 2 the heart.
export function lilyMesh() {
  const N = 30;
  const notch = 0.55;
  const positions = [0, 0.012, 0];
  const normals = [0, 1, 0];
  const indices = [];

  for (let i = 0; i <= N; i++) {
    const a = notch / 2 + (i / N) * (2 * Math.PI - notch);
    const sa = Math.sin(a);
    const ca = Math.cos(a);

    positions.push(sa * 0.86, 0.008, ca * 0.86, sa, 0.05, ca);
    normals.push(0, 1, 0, -sa * 0.35, 0.94, -ca * 0.35);
  }

  for (let i = 0; i < N; i++) {
    const a = 1 + i * 2;
    const b = a + 2;

    indices.push(0, a, b, a, a + 1, b, b, a + 1, b + 1);
  }

  const pad = { positions: new Float32Array(positions), normals: new Float32Array(normals), indices: new Uint16Array(indices) };
  const outer = leaf(0.42, 0.13, -0.45, -0.25, 0, 4, 3).sheet;
  const inner = leaf(0.34, 0.11, -0.5, -0.25, 0, 4, 3).sheet;
  const centre = [0.12, 0.03, -0.16];
  const parts = [[pad, {}, [0, 0]], [ball, { at: [centre[0], 0.09, centre[2]], scale: [0.08, 0.06, 0.08] }, [2, 0]]];

  for (let k = 0; k < 8; k++) {
    parts.push([outer, { at: centre, turn: [1.05, (k / 8) * 2 * Math.PI, 0] }, [1, 0]]);
  }

  for (let k = 0; k < 6; k++) {
    parts.push([inner, { at: centre, turn: [0.5, (k / 6) * 2 * Math.PI + 0.4, 0] }, [1, 0]]);
  }

  return merge(parts);
}
