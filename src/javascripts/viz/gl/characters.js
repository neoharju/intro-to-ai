// The characters of the river crossing, their boat and the riverside, as articulated figures (figures.js): each a
// mesh of smooth parts (ellipsoids, swept tubes, shapes turned on a lathe, parametric surfaces) tagged with the joint
// that moves it and its material. The wolf, the goat, the farmer, the boat and its oars are modelled in metres, to
// the proportions of the real things (a grey wolf 0.8 m at the shoulder, a goat 0.72 m, a man of 1.75 m, a rowing
// boat of 3.4 m), and the scene scales them all alike; each faces +z and stands on the ground at its origin. The
// joints and materials are listed with each, for the scene that animates and colours them.
import { roundedBox, sphere } from './geometry';
import { lathe, leaf, merge, torus, tube } from './shapes';

const ball = sphere(1, 22, 14);
const cone = (radius, height) => lathe([[0, 0], [radius, 0], [0, height]], 16, 1);
const mirror = (points, sign) => points.map(([x, y, z]) => [x * sign, y, z]);

// The legs' joints of a quadruped: left fore, right fore, left hind, right hind (they swing about x at the top).
const legJoints = (fx, fy, fz, hx, hy, hz) => ({
  lf: [fx, fy, fz, 1, 0, 0], rf: [-fx, fy, fz, 1, 0, 0], lh: [hx, hy, hz, 1, 0, 0], rh: [-hx, hy, hz, 1, 0, 0],
});

// The grey wolf: a deep chest, a tucked-up waist, long thin legs, a ruff about the neck, a long muzzle, triangular
// ears and a bushy tail. Joints: 1 head and neck (nod), 2 tail (wag), 3 jaw (snap), 4-7 the legs (left fore, right
// fore, left hind, right hind). Materials: 0 fur, 1 pale fur (belly, chest, muzzle, cheeks, legs), 2 dark (nose,
// pupils, tail tip), 3 eyes (amber), 4 dark fur (the saddle on its back).
export const WOLF = {
  joints: {
    head: [0, 0.72, 0.38, 1, 0, 0], tail: [0, 0.68, -0.47, 0, 1, 0], jaw: [0, 0.8, 0.71, 1, 0, 0],
    ...legJoints(0.08, 0.6, 0.27, 0.085, 0.65, -0.37),
  },
  mesh() {
    const parts = [
      [ball, { at: [0, 0.6, 0.19], scale: [0.15, 0.2, 0.25] }, [0, 0]],
      [ball, { at: [0, 0.63, -0.1], scale: [0.115, 0.15, 0.24] }, [0, 0]],
      [ball, { at: [0, 0.64, -0.35], scale: [0.13, 0.155, 0.16] }, [0, 0]],
      [ball, { at: [0, 0.535, 0.0], scale: [0.105, 0.1, 0.3] }, [0, 1]],
      [ball, { at: [0, 0.72, -0.05], scale: [0.11, 0.07, 0.33] }, [0, 4]],
      [ball, { at: [0, 0.72, 0.23], scale: [0.125, 0.1, 0.15] }, [0, 4]],
      [ball, { at: [0, 0.56, 0.36], scale: [0.1, 0.14, 0.08] }, [0, 1]],
      [ball, { at: [0, 0.73, 0.4], scale: [0.14, 0.16, 0.13] }, [1, 0]],
      [tube([[0, 0.7, 0.34], [0, 0.79, 0.48], [0, 0.85, 0.55]], [0.105, 0.085, 0.07]), {}, [1, 0]],
      [ball, { at: [0, 0.875, 0.6], scale: [0.088, 0.085, 0.105] }, [1, 0]],
      [ball, { at: [0, 0.9, 0.655], scale: [0.07, 0.05, 0.06] }, [1, 0]],
      [tube([[0, 0.86, 0.66], [0, 0.835, 0.76], [0, 0.815, 0.85]], [0.055, 0.042, 0.03]), {}, [1, 0]],
      [tube([[0, 0.842, 0.66], [0, 0.817, 0.76], [0, 0.802, 0.83]], [0.046, 0.036, 0.026]), {}, [1, 1]],
      [ball, { at: [0, 0.822, 0.875], scale: [0.02, 0.016, 0.016] }, [1, 2]],
      [ball, { at: [0, 0.79, 0.765], scale: [0.035, 0.018, 0.075] }, [3, 1]],
      [tube([[0, 0.68, -0.47], [0, 0.64, -0.57], [0, 0.53, -0.65], [0, 0.4, -0.69], [0, 0.29, -0.7]],
        [0.035, 0.06, 0.066, 0.052, 0.022]), {}, [2, 0]],
      [ball, { at: [0, 0.29, -0.7], scale: [0.03, 0.035, 0.03] }, [2, 2]],
    ];

    [[1, 4, 6], [-1, 5, 7]].forEach(([s, fore, hind]) => {
      parts.push(
        [ball, { at: [0.065 * s, 0.835, 0.62], scale: [0.045, 0.06, 0.055] }, [1, 1]],
        [ball, { at: [0.04 * s, 0.892, 0.703], scale: 0.012 }, [1, 3]],
        [ball, { at: [0.043 * s, 0.893, 0.713], scale: 0.0055 }, [1, 2]],
        [cone(0.032, 0.085), { at: [0.048 * s, 0.94, 0.6], turn: [-0.2, 0, -0.32 * s] }, [1, 0]],
        [cone(0.02, 0.06), { at: [0.048 * s, 0.945, 0.607], turn: [-0.2, 0, -0.32 * s] }, [1, 1]],
        [tube(mirror([[0.08, 0.6, 0.27], [0.077, 0.45, 0.29], [0.074, 0.32, 0.3]], s), [0.05, 0.04, 0.03]), {}, [fore, 0]],
        [tube(mirror([[0.074, 0.32, 0.3], [0.071, 0.16, 0.305], [0.069, 0.05, 0.31]], s), [0.028, 0.024, 0.023]), {}, [fore, 1]],
        [ball, { at: [0.069 * s, 0.026, 0.325], scale: [0.032, 0.026, 0.045] }, [fore, 1]],
        [tube(mirror([[0.085, 0.65, -0.37], [0.09, 0.5, -0.32], [0.085, 0.38, -0.35]], s), [0.075, 0.062, 0.042]), {}, [hind, 0]],
        [tube(mirror([[0.085, 0.38, -0.35], [0.08, 0.27, -0.42], [0.078, 0.2, -0.44]], s), [0.038, 0.03, 0.026]), {}, [hind, 0]],
        [tube(mirror([[0.078, 0.2, -0.44], [0.075, 0.1, -0.42], [0.072, 0.05, -0.4]], s), [0.025, 0.023, 0.022]), {}, [hind, 1]],
        [ball, { at: [0.072 * s, 0.026, -0.385], scale: [0.03, 0.025, 0.043] }, [hind, 1]],
      );
    });

    return merge(parts);
  },
};

// The goat: a barrel of a body with bony hips, thin legs with knobbly knees and dark hooves, a long face, drooping
// ears, gold eyes with the long pupils of a goat, a beard on its chin, horns curving back, and a collar with a bell.
// Joints: 1 head and neck (nod; the collar and bell go with it), 2 tail (flick), 3 jaw and beard (chew), 4-7 the
// legs. Materials: 0 coat, 1 shaded coat (belly, beard), 2 dark (hooves, pupils), 3 eyes (gold), 4 horn, 5 collar,
// 6 bell (metal), 7 pink (nose, inside the ears).
export const GOAT = {
  joints: {
    head: [0, 0.6, 0.29, 1, 0, 0], tail: [0, 0.65, -0.41, 0, 1, 0], jaw: [0, 0.79, 0.58, 1, 0, 0],
    ...legJoints(0.072, 0.47, 0.26, 0.078, 0.57, -0.29),
  },
  mesh() {
    const parts = [
      [ball, { at: [0, 0.52, -0.02], scale: [0.155, 0.18, 0.36] }, [0, 0]],
      [ball, { at: [0, 0.52, 0.23], scale: [0.135, 0.17, 0.15] }, [0, 0]],
      [ball, { at: [0, 0.57, -0.29], scale: [0.13, 0.145, 0.15] }, [0, 0]],
      [ball, { at: [0, 0.66, -0.03], scale: [0.065, 0.04, 0.3] }, [0, 0]],
      [ball, { at: [0, 0.445, 0.0], scale: [0.12, 0.09, 0.28] }, [0, 1]],
      [tube([[0, 0.6, 0.29], [0, 0.72, 0.39], [0, 0.83, 0.45]], [0.072, 0.058, 0.048]), {}, [1, 0]],
      [ball, { at: [0, 0.865, 0.485], scale: [0.058, 0.068, 0.08] }, [1, 0]],
      [tube([[0, 0.855, 0.52], [0, 0.82, 0.6], [0, 0.79, 0.665]], [0.048, 0.038, 0.03]), {}, [1, 0]],
      [ball, { at: [0, 0.787, 0.685], scale: [0.028, 0.02, 0.017] }, [1, 7]],
      [torus(0.066, 0.011, 28, 8), { at: [0, 0.69, 0.35], turn: [-0.95, 0, 0] }, [1, 5]],
      [ball, { at: [0, 0.625, 0.385], scale: 0.021 }, [1, 6]],
      [ball, { at: [0, 0.775, 0.625], scale: [0.028, 0.016, 0.045] }, [3, 0]],
      [cone(0.02, 0.09), { at: [0, 0.772, 0.6], turn: [Math.PI, 0, 0] }, [3, 1]],
      [tube([[0, 0.65, -0.41], [0, 0.71, -0.45], [0, 0.75, -0.46]], [0.024, 0.019, 0.008]), {}, [2, 0]],
    ];

    [[1, 4, 6], [-1, 5, 7]].forEach(([s, fore, hind]) => {
      parts.push(
        [ball, { at: [0.085 * s, 0.67, -0.27], scale: 0.042 }, [0, 0]],
        [ball, { at: [0.048 * s, 0.885, 0.52], scale: 0.013 }, [1, 3]],
        [ball, { at: [0.0565 * s, 0.886, 0.524], scale: [0.0025, 0.0035, 0.0085] }, [1, 2]],
        [ball, { at: [0.082 * s, 0.875, 0.46], scale: [0.062, 0.013, 0.026], turn: [0, 0, -0.4 * s] }, [1, 0]],
        [ball, { at: [0.083 * s, 0.88, 0.46], scale: [0.048, 0.006, 0.016], turn: [0, 0, -0.4 * s] }, [1, 7]],
        [tube(mirror([[0.028, 0.925, 0.47], [0.038, 0.985, 0.42], [0.052, 1.005, 0.345], [0.066, 0.97, 0.28]], s),
          [0.019, 0.015, 0.01, 0.004]), {}, [1, 4]],
        [tube(mirror([[0.072, 0.47, 0.26], [0.07, 0.36, 0.27], [0.068, 0.27, 0.275]], s), [0.04, 0.029, 0.025]), {}, [fore, 0]],
        [ball, { at: [0.068 * s, 0.27, 0.278], scale: 0.025 }, [fore, 0]],
        [tube(mirror([[0.068, 0.27, 0.275], [0.066, 0.13, 0.28], [0.064, 0.05, 0.28]], s), [0.021, 0.018, 0.017]), {}, [fore, 0]],
        [ball, { at: [0.064 * s, 0.024, 0.29], scale: [0.021, 0.024, 0.028] }, [fore, 2]],
        [tube(mirror([[0.078, 0.57, -0.29], [0.08, 0.45, -0.23], [0.076, 0.33, -0.26]], s), [0.065, 0.052, 0.033]), {}, [hind, 0]],
        [tube(mirror([[0.076, 0.33, -0.26], [0.072, 0.24, -0.32], [0.07, 0.21, -0.33]], s), [0.028, 0.023, 0.021]), {}, [hind, 0]],
        [tube(mirror([[0.07, 0.21, -0.33], [0.068, 0.12, -0.31], [0.066, 0.05, -0.3]], s), [0.019, 0.017, 0.017]), {}, [hind, 0]],
        [ball, { at: [0.066 * s, 0.024, -0.29], scale: [0.021, 0.024, 0.028] }, [hind, 2]],
      );
    });

    return merge(parts);
  },
};

// The farmer, a man of 1.75 m in a checked shirt with its sleeves rolled up, denim dungarees and boots, with a beard
// and a straw hat; standing, or seated to row (the seat 0.3 m above his feet, his knees forward). Joints: 1 head
// (turns, about y), 2 left arm and 3 right arm (swing, about x at the shoulder), and standing 4 left leg and 5
// right leg (swing, about x at the hip). Materials: 0 skin, 1 shirt, 2 denim, 3 boots, 4 straw, 5 hat band, 6 dark
// (eyes, buttons), 7 hair and beard.
const SEAT_DROP = 0.5;

function farmer(seated) {
  const drop = seated ? SEAT_DROP : 0;
  const up = ([x, y, z]) => [x, y - drop, z];
  const at = (x, y, z) => [x, y - drop, z];
  const parts = [
    [ball, { at: at(0, 0.94, 0), scale: [0.165, 0.115, 0.105] }, [0, 2]],
    [ball, { at: at(0, 1.1, 0), scale: [0.15, 0.165, 0.102] }, [0, 2]],
    [ball, { at: at(0, 1.2, 0.068), scale: [0.105, 0.11, 0.038] }, [0, 2]],
    [ball, { at: at(0, 1.31, -0.005), scale: [0.175, 0.155, 0.11] }, [0, 1]],
    [tube([at(0, 1.45, 0), at(0, 1.555, 0.008)], [0.052, 0.047]), {}, [0, 0]],
    [torus(0.058, 0.014, 24, 8), { at: at(0, 1.465, 0.005) }, [0, 1]],
    [ball, { at: at(0, 1.655, 0.012), scale: [0.072, 0.098, 0.088] }, [1, 0]],
    [ball, { at: at(0, 1.592, 0.038), scale: [0.066, 0.055, 0.068] }, [1, 7]],
    [ball, { at: at(0, 1.626, 0.09), scale: [0.038, 0.011, 0.017] }, [1, 7]],
    [ball, { at: at(0, 1.652, 0.096), scale: [0.016, 0.026, 0.023] }, [1, 0]],
    [ball, { at: at(0, 1.69, -0.025), scale: [0.075, 0.075, 0.08] }, [1, 7]],
    [lathe([[0, 0], [0.205, 0], [0.215, 0.008], [0.2, 0.014], [0, 0.014]], 40, 0.5), { at: at(0, 1.732, 0.006) }, [1, 4]],
    [lathe([[0, 0], [0.096, 0], [0.093, 0.08], [0.078, 0.104], [0, 0.11]], 32, 0.6), { at: at(0, 1.742, 0.006) }, [1, 4]],
    [torus(0.095, 0.011, 32, 8), { at: at(0, 1.758, 0.006) }, [1, 5]],
  ];

  [[1, 2, 4], [-1, 3, 5]].forEach(([s, arm, leg]) => {
    parts.push(
      [ball, { at: at(0.18 * s, 1.41, 0), scale: [0.062, 0.058, 0.062] }, [0, 1]],
      [tube(mirror([[0.07, 1.27, 0.085], [0.095, 1.4, 0.07], [0.1, 1.455, 0.0], [0.085, 1.36, -0.1]], s).map(up), [0.012, 0.012, 0.012, 0.012], 6), {}, [0, 2]],
      [ball, { at: at(0.07 * s, 1.27, 0.098), scale: 0.01 }, [0, 6]],
      [ball, { at: at(0.072 * s, 1.656, 0.0), scale: [0.012, 0.028, 0.02] }, [1, 0]],
      [ball, { at: at(0.031 * s, 1.68, 0.083), scale: [0.01, 0.0075, 0.006] }, [1, 6]],
      [ball, { at: at(0.032 * s, 1.698, 0.087), scale: [0.017, 0.0048, 0.006] }, [1, 7]],
      [ball, { at: at(0.195 * s, 1.415, 0), scale: 0.052 }, [arm, 1]],
      [tube(mirror([[0.198, 1.41, 0], [0.212, 1.28, 0.008], [0.222, 1.16, 0.018]], s).map(up), [0.049, 0.044, 0.04]), {}, [arm, 1]],
      [torus(0.04, 0.012, 20, 6), { at: at(0.223 * s, 1.15, 0.02), turn: [0, 0, 0.08 * s] }, [arm, 1]],
      [tube(mirror([[0.223, 1.15, 0.02], [0.23, 1.03, 0.036], [0.234, 0.905, 0.05]], s).map(up), [0.036, 0.032, 0.026]), {}, [arm, 0]],
      [ball, { at: at(0.236 * s, 0.85, 0.058), scale: [0.027, 0.05, 0.021] }, [arm, 0]],
    );

    if (seated) {
      parts.push(
        [tube(mirror([[0.1, 0.44, 0.0], [0.1, 0.45, 0.22], [0.1, 0.45, 0.42]], s), [0.08, 0.07, 0.06]), {}, [0, 2]],
        [ball, { at: [0.1 * s, 0.45, 0.43], scale: 0.062 }, [0, 2]],
        [tube(mirror([[0.1, 0.45, 0.43], [0.1, 0.27, 0.45], [0.1, 0.09, 0.47]], s), [0.058, 0.055, 0.048]), {}, [0, 2]],
        [ball, { at: [0.1 * s, 0.055, 0.51], scale: [0.052, 0.055, 0.125] }, [0, 3]],
      );
    } else {
      parts.push(
        [ball, { at: [0.1 * s, 0.055, 0.035], scale: [0.052, 0.055, 0.125] }, [leg, 3]],
        [tube(mirror([[0.1, 0.09, 0], [0.1, 0.3, 0.004], [0.1, 0.49, 0.01]], s), [0.048, 0.056, 0.058]), {}, [leg, 2]],
        [ball, { at: [0.1 * s, 0.5, 0.014], scale: 0.06 }, [leg, 2]],
        [tube(mirror([[0.1, 0.5, 0.01], [0.098, 0.72, 0.0], [0.094, 0.9, 0.0]], s), [0.06, 0.072, 0.082]), {}, [leg, 2]],
      );
    }
  });

  return merge(parts);
}

export const FARMER = {
  joints: {
    head: [0, 1.52, 0, 0, 1, 0], left: [0.198, 1.41, 0, 1, 0, 0], right: [-0.198, 1.41, 0, 1, 0, 0],
    leftLeg: [0.1, 0.92, 0, 1, 0, 0], rightLeg: [-0.1, 0.92, 0, 1, 0, 0],
  },
  mesh: () => farmer(false),
};

export const FARMER_SEATED = {
  joints: {
    head: [0, 1.52 - SEAT_DROP, 0, 0, 1, 0], left: [0.198, 1.41 - SEAT_DROP, 0, 1, 0, 0], right: [-0.198, 1.41 - SEAT_DROP, 0, 1, 0, 0],
  },
  // The height of his seat above his feet.
  seat: 0.3,
  mesh: () => farmer(true),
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
