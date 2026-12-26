// The boat of the river crossing, its oars, the fish and the water lilies, as articulated figures (figures.js); the farmer,
// the wolf, the goat, the cabbage and what stands on the banks have modules of their own. The boat is a parametric surface,
// the rest are meshes of smooth parts (ellipsoids, swept tubes, shapes turned on a lathe) tagged with the bone that moves
// them and their material. They are modelled in metres, to the proportions of the real things (a rowing boat of 3.4 m), and
// the scene scales them all alike. The bones and materials are listed with each, for the scene that animates and colours
// them.
import { ball } from './clay';
import { roundedBox } from './geometry';
import { lathe, leaf, merge, torus, tube } from './shapes';

// The rowing boat: double-ended (a peapod, so that it can be rowed either way), 3.4 m long and 1.1 m in the beam,
// its waterline at y = 0 and its long axis along x. The hull is a parametric surface: its half-beam narrows to a stem
// at each end, its sheer rises towards them and its keel rocks up; the outside, the inside a plank's thickness in, and
// the gunwale between them, with a rail along it, a timber at each stem that the planks run up to, a breasthook that ties the
// two sides together there, a keel, floorboards from end to end, and two rowing stations, one towards each end (a thwart and a
// pair of oarlocks), so that the rower always faces the bank he leaves. Materials: 0 paint, 1 wood (inside), 2 floorboards,
// 3 dark wood along the boat (rails, breasthooks, keel), 4 metal (oarlocks), 5 dark wood upright (stems), 6 wood across it
// (thwarts).
export const HULL = { length: 1.7, beam: 0.55, sheer: 0.22, rise: 0.11, keel: -0.24, rocker: 0.25, thickness: 0.025, floor: -0.143 };

// Along the boat (metres from its middle, towards the end the rower faces): his thwart, its oarlocks (ahead of him),
// where one steps in at the near end, where the cabbage is set down (behind his back) and where an animal stands (at
// the far end); how high the thwarts are above the floorboards; and how far above the gunwale an oar turns in its oarlock.
export const ROWING = { seat: 0.5, oarlocks: 0.8, near: 1.25, cabbage: 0.12, cargo: 1.0, high: 0.2, lift: 0.09 };

function hullBeam(u) {
  return HULL.beam * (Math.max(0, 1 - Math.abs(u) ** 2.4) ** 0.62);
}

// The i-th of n steps along the hull, from stem to stem (u from -1 to 1): closer together where it turns in to the stems.
const along = (i, n) => Math.sin((i / n - 0.5) * Math.PI);

function hullPoint(u, phi, inset) {
  const { length, sheer, rise, keel, rocker } = HULL;
  const b = Math.max(0, hullBeam(u) - inset);
  const s = sheer + rise * u * u;
  const k = keel * (1 - rocker * u * u) + inset;

  return [length * u, s - (s - k) * Math.sin(phi) ** 1.5, b * Math.cos(phi)];
}

// The same in GLSL: hullSide(p), the half-breadth of its outside p.x metres along it and p.y above the waterline.
export const HULL_SIDE = `
float hullSide(vec2 p) {
  float u = clamp(p.x / ${HULL.length.toFixed(4)}, -1.0, 1.0);
  float sheer = ${HULL.sheer.toFixed(4)} + ${HULL.rise.toFixed(4)} * u * u;
  float keel = ${HULL.keel.toFixed(4)} * (1.0 - ${HULL.rocker.toFixed(4)} * u * u);
  float down = pow(clamp((sheer - p.y) / (sheer - keel), 0.0, 1.0), 1.3333);

  return ${HULL.beam.toFixed(4)} * pow(max(0.0, 1.0 - pow(abs(u), 2.4)), 0.62) * sqrt(max(0.0, 1.0 - down));
}
`;

// The half-beam of the inside of the hull at the gunwale, at x (metres).
export function innerBeam(x) {
  return Math.max(0, hullBeam(x / HULL.length) - HULL.thickness);
}

// Where an oar turns, in the boat's metres: in the oarlock, on the gunwale, on the side `side` (1 or -1, across the boat) of
// the rowing station at the end `end` (1 or -1, along it).
export function oarlock(side, end) {
  const u = ROWING.oarlocks / HULL.length;

  return [end * ROWING.oarlocks, HULL.sheer + HULL.rise * u * u + ROWING.lift, side * (hullBeam(u) - HULL.thickness / 2)];
}

// The half-width of the inside of the hull at height y, at u along it (0 where the hull is not that deep).
function insideAt(u, y) {
  const { sheer, rise, keel, rocker, thickness } = HULL;
  const s = sheer + rise * u * u;
  const t = (s - y) / (s - keel * (1 - rocker * u * u) - thickness);

  return t >= 1 ? 0 : Math.max(0, hullBeam(u) - thickness) * Math.cos(Math.asin(Math.max(0, t) ** (1 / 1.5)));
}

// The floorboards: a deck of planks along the bottom, its top at HULL.floor, as wide as the hull is there.
function floorboards() {
  const mesh = builder();
  const N = 40;
  const rows = [];

  for (let i = 0; i <= N; i++) {
    const x = -1.45 + (2.9 * i) / N;
    const w = insideAt(x / HULL.length, HULL.floor) * 0.97;
    const top = HULL.floor;
    const under = HULL.floor - 0.012;

    rows.push([mesh.vertex([x, top, w], [0, 1, 0]), mesh.vertex([x, top, -w], [0, 1, 0]),
      mesh.vertex([x, top, w], [0, 0, 1]), mesh.vertex([x, under, w], [0, 0, 1]),
      mesh.vertex([x, top, -w], [0, 0, -1]), mesh.vertex([x, under, -w], [0, 0, -1])]);
  }

  for (let i = 0; i < N; i++) {
    const [a, b] = [rows[i], rows[i + 1]];

    mesh.quad(a[0], b[0], b[1], a[1], [0, 1, 0]);
    mesh.quad(a[2], b[2], b[3], a[3], [0, 0, 1]);
    mesh.quad(a[4], b[4], b[5], a[5], [0, 0, -1]);
  }

  return mesh.geometry();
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
    const u = along(i, U);
    const row = [];

    for (let j = 0; j <= V; j++) {
      const phi = (Math.PI * j) / V;
      const p = hullPoint(u, phi, inset);
      const du = hullPoint(Math.min(1, u + e), phi, inset).map((v, k) => v - hullPoint(Math.max(-1, u - e), phi, inset)[k]);
      // (Not beyond the gunwale, where there is no hull.)
      const dp = hullPoint(u, Math.min(Math.PI, phi + e), inset).map((v, k) => v - hullPoint(u, Math.max(0, phi - e), inset)[k]);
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
      const u = along(i, U);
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

// A breasthook, the knee that ties the two sides together at the stem of the end `end`: a flat piece just under the
// gunwale, fitted into the hull, its free edge hollowed out towards the stem.
function breasthook(end) {
  const { length, beam, sheer, rise, thickness } = HULL;
  const mesh = builder();
  const N = 24;
  const wide = innerBeam(1.5);
  // How far along the boat the inside of the hull is as wide as z.
  const hullAt = z => length * (1 - ((Math.abs(z) + thickness) / beam) ** (1 / 0.62)) ** (1 / 2.4);
  const top = x => sheer + rise * (x / length) ** 2 - 0.003;
  let last = null;

  for (let i = 0; i <= N; i++) {
    const t = -1 + (2 * i) / N;
    const outer = hullAt(t * wide);
    const inner = Math.min(outer, 1.6 - 0.1 * t * t);
    const edge = [-end, 0, 0];
    const now = [
      mesh.vertex([end * outer, top(outer), t * wide], [0, 1, 0]), mesh.vertex([end * inner, top(inner), t * wide], [0, 1, 0]),
      mesh.vertex([end * inner, top(inner), t * wide], edge), mesh.vertex([end * inner, top(inner) - 0.024, t * wide], edge),
    ];

    if (last) {
      mesh.quad(last[0], now[0], now[1], last[1], [0, 1, 0]);
      mesh.quad(last[2], now[2], now[3], last[3], edge);
    }

    last = now;
  }

  return mesh.geometry();
}

export const BOAT = {
  mesh() {
    const { length, sheer, rise, keel, rocker } = HULL;
    const rail = s => {
      const points = [];

      for (let i = 0; i <= 48; i++) {
        const u = along(i, 48);

        points.push([length * u, sheer + rise * u * u + 0.012, s * (hullBeam(u) + 0.008)]);
      }

      return tube(points, points.map(() => 0.016), 8);
    };
    // (As long as the hull is wide where the thwart is, at its lower edge and its outer side.)
    const thwart = x => {
      const half = insideAt((Math.abs(x) + 0.11) / length, HULL.floor + ROWING.high - 0.032);

      return [roundedBox(0.11, 0.016, half, 0.008, 2), { at: [x, HULL.floor + ROWING.high - 0.016, 0] }, [0, 6]];
    };
    const parts = [
      [hullSurface(0, true), {}, [0, 0]],
      [hullSurface(HULL.thickness, false), {}, [0, 1]],
      [gunwale(), {}, [0, 3]],
      [rail(1), {}, [0, 3]],
      [rail(-1), {}, [0, 3]],
      [floorboards(), {}, [0, 2]],
      thwart(ROWING.seat),
      thwart(-ROWING.seat),
    ];

    // The stems: timbers that the planks run up to, from the keel to a little above the rails.
    [-1, 1].forEach(end => {
      const foot = keel * (1 - rocker) - 0.03;
      const head = sheer + rise + 0.055;

      parts.push([breasthook(end), {}, [0, 3]],
        [roundedBox(0.03, (head - foot) / 2, 0.02, 0.009, 2), { at: [end * (length + 0.012), (head + foot) / 2, 0] }, [0, 5]]);
    });

    const keelLine = [];

    for (let i = 0; i <= 16; i++) {
      const u = -1 + (2 * i) / 16;

      keelLine.push([length * u, keel * (1 - rocker * u * u) - 0.01, 0]);
    }

    parts.push([tube(keelLine, keelLine.map(() => 0.02), 6), {}, [0, 3]]);

    // The oarlocks: a pin and the ring that holds the oar on each gunwale, at both rowing stations.
    [-1, 1].forEach(end => [-1, 1].forEach(s => {
      const [x, y, z] = oarlock(s, end);

      parts.push(
        [tube([[x, y - ROWING.lift, z], [x, y - 0.036, z]], [0.012, 0.01], 6), {}, [0, 4]],
        [torus(0.036, 0.006, 20, 6), { at: [x, y, z], turn: [Math.PI / 2, 0, 0] }, [0, 4]],
      );
    }));

    return merge(parts);
  },
  // The lid over the inside of the hull, just under the gunwale: drawn into the depth buffer only, it keeps the river's
  // surface, and the shore it lies at, from showing through the floor of a boat that sits, as boats do, with its floor
  // below the waterline.
  lid() {
    const U = 56;
    const mesh = builder();
    let last = null;

    for (let i = 0; i <= U; i++) {
      const u = along(i, U);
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

// An oar of 2.16 m, its pivot (where it sits in the oarlock) at the origin and its shaft along +z, out from the boat: the
// grip inboard (as far in as leaves room for his two hands side by side), a leather sleeve at the oarlock, the blade at
// the end (flat across x, so that it pulls along the boat). `end`, `grip`, `blade`, `middle`: the end of the grip, where
// the middle of the hand is on it (the thumb on its end), the middle of the blade, and that of the whole oar, from the
// pivot. Materials: 0 wood, 1 leather and grip.
export const OAR = {
  end: -0.456,
  grip: -0.406,
  blade: 1.45,
  middle: 0.622,
  mesh() {
    return merge([
      [tube([[0, 0, OAR.end + 0.019], [0, 0, -0.33]], [0.019, 0.019], 20), {}, [0, 1]],
      [tube([[0, 0, -0.33], [0, 0, 0.45], [0, 0, 1.24]], [0.022, 0.024, 0.019], 20), {}, [0, 0]],
      [tube([[0, 0, -0.06], [0, 0, 0.09]], [0.028, 0.028], 20), {}, [0, 1]],
      [ball, { at: [0, 0, OAR.blade], scale: [0.01, 0.078, 0.25] }, [0, 0]],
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
