// The four of the river crossing and their boat, as articulated figures (figures.js): each a mesh of smooth parts
// (ellipsoids, swept tubes, shapes turned on a lathe) tagged with the joint that moves it and its material. Each
// faces +z, stands on the ground at its origin, and is about the size of a board-game figure: the farmer 0.55 high,
// the wolf 0.45 long. The joints and materials are listed with each, for the scene that animates and colours them.
import { sphere } from './geometry';
import { lathe, leaf, merge, torus, tube } from './shapes';

const ball = sphere(1, 22, 14);
const cone = (radius, height) => lathe([[0, 0], [radius, 0], [0, height]], 16, 1);
const mirror = (points, sign) => points.map(([x, y, z]) => [x * sign, y, z]);

// The wolf. Joints: 1 head and neck (nod, about x), 2 tail (wag, about y). Materials: 0 fur, 1 pale fur (ruff,
// muzzle, chest, inner ears), 2 dark (nose, pupils, tail tip), 3 eyes (amber).
export const WOLF = {
  joints: { head: [0, 0.31, 0.12, 1, 0, 0], tail: [0, 0.3, -0.2, 0, 1, 0] },
  mesh() {
    const parts = [
      [ball, { at: [0, 0.28, -0.03], scale: [0.105, 0.112, 0.2] }, [0, 0]],
      [ball, { at: [0, 0.25, 0.07], scale: [0.086, 0.092, 0.12] }, [0, 1]],
      [ball, { at: [0, 0.29, -0.15], scale: [0.1, 0.11, 0.1] }, [0, 0]],
      [tube([[0, 0.3, 0.09], [0, 0.36, 0.17], [0, 0.4, 0.21]], [0.075, 0.066, 0.058]), {}, [1, 0]],
      [ball, { at: [0, 0.38, 0.19], scale: [0.08, 0.06, 0.055] }, [1, 1]],
      [ball, { at: [0, 0.435, 0.245], scale: [0.074, 0.07, 0.08] }, [1, 0]],
      [tube([[0, 0.425, 0.27], [0, 0.415, 0.33], [0, 0.405, 0.37]], [0.046, 0.034, 0.024]), {}, [1, 1]],
      [ball, { at: [0, 0.414, 0.378], scale: [0.019, 0.015, 0.016] }, [1, 2]],
      [ball, { at: [0, 0.389, 0.34], scale: [0.03, 0.012, 0.03] }, [1, 1]],
    ];

    [1, -1].forEach(s => {
      parts.push(
        [ball, { at: [0.036 * s, 0.458, 0.305], scale: 0.017 }, [1, 3]],
        [ball, { at: [0.039 * s, 0.459, 0.319], scale: 0.0085 }, [1, 2]],
        [cone(0.032, 0.085), { at: [0.042 * s, 0.48, 0.225], turn: [-0.2, 0, -0.28 * s] }, [1, 0]],
        [cone(0.019, 0.055), { at: [0.042 * s, 0.484, 0.236], turn: [-0.2, 0, -0.28 * s] }, [1, 1]],
        [tube(mirror([[0.055, 0.25, 0.1], [0.058, 0.13, 0.112], [0.058, 0.035, 0.118]], s), [0.032, 0.025, 0.021]), {}, [0, 0]],
        [ball, { at: [0.058 * s, 0.018, 0.128], scale: [0.027, 0.018, 0.035] }, [0, 1]],
        [tube(mirror([[0.06, 0.27, -0.16], [0.068, 0.16, -0.18], [0.062, 0.035, -0.145]], s), [0.042, 0.027, 0.021]), {}, [0, 0]],
        [ball, { at: [0.062 * s, 0.018, -0.135], scale: [0.027, 0.018, 0.035] }, [0, 1]],
      );
    });

    parts.push(
      [tube([[0, 0.3, -0.2], [0, 0.315, -0.27], [0, 0.29, -0.34], [0, 0.23, -0.385], [0, 0.18, -0.395]],
        [0.03, 0.05, 0.052, 0.04, 0.02]), {}, [2, 0]],
      [ball, { at: [0, 0.18, -0.396], scale: [0.03, 0.03, 0.026] }, [2, 2]],
    );

    return merge(parts);
  },
};

// The goat. Joints: 1 head and neck (nod), 2 tail (wag). Materials: 0 coat, 1 shaded coat (beard), 2 dark (pupils,
// hooves), 3 eyes (gold), 4 horn, 5 collar, 6 bell (metal), 7 pink (nose, inner ears).
export const GOAT = {
  joints: { head: [0, 0.32, 0.12, 1, 0, 0], tail: [0, 0.32, -0.17, 0, 1, 0] },
  mesh() {
    const parts = [
      [ball, { at: [0, 0.28, -0.01], scale: [0.1, 0.105, 0.18] }, [0, 0]],
      [tube([[0, 0.3, 0.1], [0, 0.36, 0.16], [0, 0.4, 0.19]], [0.062, 0.05, 0.044]), {}, [1, 0]],
      [ball, { at: [0, 0.425, 0.21], scale: [0.055, 0.06, 0.08] }, [1, 0]],
      [ball, { at: [0, 0.392, 0.275], scale: [0.043, 0.04, 0.052] }, [1, 0]],
      [ball, { at: [0, 0.393, 0.323], scale: [0.021, 0.013, 0.014] }, [1, 7]],
      [cone(0.022, 0.075), { at: [0, 0.37, 0.29], turn: [Math.PI - 0.2, 0, 0] }, [1, 1]],
      [torus(0.05, 0.011, 28, 10), { at: [0, 0.345, 0.135], turn: [-0.85, 0, 0] }, [1, 5]],
      [ball, { at: [0, 0.3, 0.165], scale: 0.019 }, [1, 6]],
      [tube([[0, 0.32, -0.17], [0, 0.355, -0.195], [0, 0.38, -0.205]], [0.02, 0.022, 0.008]), {}, [2, 0]],
    ];

    [1, -1].forEach(s => {
      parts.push(
        [ball, { at: [0.046 * s, 0.442, 0.232], scale: 0.017 }, [1, 3]],
        [ball, { at: [0.061 * s, 0.442, 0.236], scale: [0.0035, 0.0045, 0.011] }, [1, 2]],
        [ball, { at: [0.072 * s, 0.446, 0.19], scale: [0.05, 0.012, 0.022], turn: [0, 0, 0.32 * s] }, [1, 0]],
        [ball, { at: [0.074 * s, 0.452, 0.19], scale: [0.036, 0.006, 0.014], turn: [0, 0, 0.32 * s] }, [1, 7]],
        [tube(mirror([[0.024, 0.465, 0.205], [0.034, 0.515, 0.17], [0.045, 0.53, 0.115], [0.052, 0.505, 0.07]], s),
          [0.016, 0.013, 0.009, 0.004]), {}, [1, 4]],
        [tube(mirror([[0.05, 0.25, 0.1], [0.052, 0.13, 0.11], [0.052, 0.045, 0.112]], s), [0.028, 0.02, 0.018]), {}, [0, 0]],
        [tube(mirror([[0.052, 0.045, 0.112], [0.052, 0.004, 0.114]], s), [0.02, 0.022]), {}, [0, 2]],
        [tube(mirror([[0.056, 0.26, -0.13], [0.06, 0.15, -0.15], [0.055, 0.045, -0.13]], s), [0.034, 0.021, 0.018]), {}, [0, 0]],
        [tube(mirror([[0.055, 0.045, -0.13], [0.055, 0.004, -0.128]], s), [0.02, 0.022]), {}, [0, 2]],
      );
    });

    return merge(parts);
  },
};

// The cabbage: a round, pale heart wrapped in leaves, the inner ones curling over it and the outer ones larger,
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

// The farmer, toy-like: boots, trousers, a shirt with a belt, a round head with a moustache and a straw hat.
// Joints: 1 head (turns, about y), 2 left arm and 3 right arm (swing, about x at the shoulder). Materials: 0 skin,
// 1 shirt, 2 trousers, 3 boots, 4 straw, 5 hat band, 6 dark (eyes, moustache), 7 belt.
export const FARMER = {
  joints: { head: [0, 0.4, 0, 0, 1, 0], left: [0.078, 0.36, 0, 1, 0, 0], right: [-0.078, 0.36, 0, 1, 0, 0] },
  mesh() {
    const parts = [
      [tube([[0, 0.215, 0], [0, 0.3, 0], [0, 0.385, 0]], [0.07, 0.08, 0.066]), {}, [0, 1]],
      [torus(0.071, 0.012, 28, 8), { at: [0, 0.232, 0] }, [0, 7]],
      [tube([[0, 0.385, 0], [0, 0.415, 0]], [0.028, 0.026]), {}, [1, 0]],
      [ball, { at: [0, 0.462, 0.004], scale: [0.066, 0.07, 0.063] }, [1, 0]],
      [ball, { at: [0, 0.456, 0.066], scale: 0.015 }, [1, 0]],
      [ball, { at: [0, 0.437, 0.06], scale: [0.036, 0.01, 0.013] }, [1, 6]],
      [lathe([[0, 0], [0.125, 0], [0.13, 0.004], [0.12, 0.008], [0, 0.008]], 32, 0.5), { at: [0, 0.505, 0] }, [1, 4]],
      [lathe([[0, 0], [0.058, 0], [0.056, 0.048], [0.045, 0.062], [0, 0.064]], 28, 0.6), { at: [0, 0.51, 0] }, [1, 4]],
      [torus(0.057, 0.008, 28, 8), { at: [0, 0.518, 0] }, [1, 5]],
    ];

    [[1, 2], [-1, 3]].forEach(([s, joint]) => {
      parts.push(
        [ball, { at: [0.024 * s, 0.476, 0.056], scale: 0.0085 }, [1, 6]],
        [ball, { at: [0.065 * s, 0.462, 0], scale: [0.012, 0.018, 0.01] }, [1, 0]],
        [tube(mirror([[0.04, 0.235, 0], [0.043, 0.13, 0.004], [0.041, 0.05, 0]], s), [0.041, 0.035, 0.032]), {}, [0, 2]],
        [ball, { at: [0.041 * s, 0.03, 0.016], scale: [0.037, 0.031, 0.056] }, [0, 3]],
        [tube(mirror([[0.078, 0.365, 0], [0.096, 0.295, 0.012], [0.101, 0.225, 0.022]], s), [0.027, 0.024, 0.021]), {}, [joint, 1]],
        [ball, { at: [0.101 * s, 0.205, 0.026], scale: 0.022 }, [joint, 0]],
      );
    });

    return merge(parts);
  },
};

// The rowing boat, its long axis along x: a hull (painted outside, wooden inside), two thwarts and two oars. Joints:
// 1 and 2 the oars (they sweep about y at their oarlocks). Materials: 0 paint, 1 wood, 2 oar.
export const BOAT = {
  joints: { left: [0.02, 0.035, 0.16, 0, 1, 0], right: [0.02, 0.035, -0.16, 0, 1, 0] },
  mesh() {
    const hull = { at: [0, -0.07, 0], scale: [0.42, 0.3, 0.175] };
    const parts = [
      [lathe([[0, 0], [0.62, 0.04], [0.88, 0.2], [1, 0.46], [0.97, 0.5]], 40, 0.55, false), hull, [0, 0]],
      [lathe([[0.97, 0.5], [0.9, 0.47], [0.8, 0.26], [0.55, 0.12], [0, 0.1]], 40, 0.55, false), hull, [0, 1]],
      [tube([[-0.13, 0.025, -0.15], [-0.13, 0.025, 0.15]], [0.014, 0.014], 8), {}, [0, 1]],
      [tube([[0.13, 0.025, -0.15], [0.13, 0.025, 0.15]], [0.014, 0.014], 8), {}, [0, 1]],
    ];

    [[1, 1], [-1, 2]].forEach(([s, joint]) => {
      parts.push(
        [tube([[0.02, 0.035, 0.16 * s], [0.02, 0.0, 0.32 * s], [0.02, -0.06, 0.45 * s]], [0.008, 0.008, 0.007], 8), {}, [joint, 2]],
        [ball, { at: [0.02, -0.07, 0.47 * s], scale: [0.035, 0.006, 0.026], turn: [0.45 * s, 0, 0] }, [joint, 2]],
      );
    });

    return merge(parts);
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

// The riverside's scenery as one static mesh: stones, cattails with their leaves, bushes and small flowers, each
// given as a list of placements. Stones: [x, y, z, sx, sy, sz, yaw, wet]; cattails: [x, z, height, lean, turn];
// bushes: [x, z, size]; flowers: [x, z, height, kind (0 a daisy, 1 a buttercup)]. Materials: 0 stone, 1 wet stone,
// 2 stems and leaves, 3 cattails' heads, 4 foliage, 5 light foliage, 6 white petals, 7 yellow petals and hearts.
export function riverside({ stones = [], cattails = [], bushes = [], flowers = [] }) {
  const pebble = sphere(1, 12, 8);
  const lump = sphere(1, 16, 10);
  const petal = sphere(1, 6, 4);
  const parts = [];

  stones.forEach(([x, y, z, sx, sy, sz, yaw, wet]) => {
    parts.push([pebble, { at: [x, y, z], scale: [sx, sy, sz], turn: [0, yaw, 0] }, [0, wet ? 1 : 0]]);
  });

  cattails.forEach(([x, z, height, lean, turn]) => {
    const dx = Math.sin(turn) * lean;
    const dz = Math.cos(turn) * lean;
    const point = t => [x + dx * t * t, height * t, z + dz * t * t];

    parts.push(
      [tube([point(0), point(0.45), point(0.8), point(1.08)], [0.0045, 0.004, 0.0035, 0.0012], 6), {}, [0, 2]],
      [tube([point(0.76), point(0.95)], [0.0105, 0.0105], 8), {}, [0, 3]],
    );

    // Its leaves: long, narrow and arching away.
    for (let k = 0; k < 2; k++) {
      const yaw = turn + (k ? 2.2 : -1.9);
      const blade = leaf(height * (0.75 + 0.15 * k), 0.012, 0.75, -0.3, 0, 7, 2).sheet;

      parts.push([blade, { at: [x, 0, z], turn: [0, yaw, 0] }, [0, 2]]);
    }
  });

  bushes.forEach(([x, z, size]) => {
    [[0, 0.55, 0, 0.62], [0.45, 0.4, 0.15, 0.48], [-0.42, 0.42, 0.1, 0.5], [0.1, 0.36, 0.45, 0.46], [-0.15, 0.4, -0.4, 0.5],
      [0.25, 0.86, -0.05, 0.42], [-0.22, 0.8, 0.15, 0.4]].forEach(([lx, ly, lz, r], k) => {
      parts.push([lump, { at: [x + lx * size, ly * size, z + lz * size], scale: r * size }, [0, k % 3 === 1 ? 5 : 4]]);
    });
  });

  flowers.forEach(([x, z, height, kind]) => {
    parts.push([tube([[x, 0, z], [x, height, z]], [0.0026, 0.002], 4), {}, [0, 2]]);

    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * 2 * Math.PI;

      parts.push([petal, {
        at: [x + Math.sin(a) * 0.012, height + 0.002, z + Math.cos(a) * 0.012], scale: [0.0095, 0.0025, 0.0058], turn: [0, a - Math.PI / 2, 0],
      }, [0, kind ? 7 : 6]]);
    }

    parts.push([petal, { at: [x, height + 0.004, z], scale: [0.0062, 0.004, 0.0062] }, [0, kind ? 3 : 7]]);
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
