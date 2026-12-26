// What the farmer wears: a flannel shirt with its sleeves rolled up, over a cotton vest; denim dungarees with a bib, crossed
// straps and patch pockets; laced leather boots. The shirt and the trousers are sculpted loose and then drape over his body
// (cloth.js); what is sewn or buttoned on lies on them. The meshes come with what their surfaces need (skin.js): `was`,
// where each vertex was before it draped, for the patterns, which follow the threads; `crest`, how far it stands out from
// the cloth round it; `edge`, how far it is from the edges of its piece, along it and across.
import { C, E, add, cross, dot, ease, lerp, mul, pair, unit } from '../clay';
import { borrow, cast, clip, crests, drape, hem, lining, onto, rim, sampled, slope, trim } from '../cloth';
import { noise, sculpt } from '../sculpt';
import { lathe, loft, merge, mirrored, tube } from '../shapes';
import { ARM, ARM_OUT, ELBOW, NECK, OUT, SHOULDER, SKELETON, laid } from './bones';
import { boot, uppers } from './body';

const TAU = 2 * Math.PI;
const RIGHT = { 4: 6, 5: 7, 8: 10, 9: 11, 12: 13 };
// A bump of height 1 about c, w wide.
const bump = (x, c, w) => Math.exp(-(((x - c) / w) ** 2));
// A smooth curve through a list of points, at t of 0 to 1.
const curve = (points, t) => {
  const at = Math.min(points.length - 1.0001, Math.max(0, t * (points.length - 1)));
  const i = Math.floor(at);
  const f = at - i;
  const [a, b, c, d] = [-1, 0, 1, 2].map(k => points[Math.min(points.length - 1, Math.max(0, i + k))]);

  return b.map((v, k) => 0.5 * (2 * v + (c[k] - a[k]) * f + (2 * a[k] - 5 * v + 4 * c[k] - d[k]) * f * f + (3 * v - a[k] - 3 * c[k] + d[k]) * f * f * f));
};
const nothing = () => [1, 1, 1, 1];

// --- The cut of the dungarees ----------------------------------------------------------------------------------------

// The bib: half its width at a height; the straps, from its corners over the shoulders and across each other down the back.
const BIB = { low: 1.085, high: 1.345 };
const bibHalf = y => 0.143 - 0.04 * ease(1.1, 1.24, y);
const STRAP = [[0.088, 1.318, 0.14], [0.098, 1.365, 0.13], [0.111, 1.42, 0.1], [0.12, 1.455, 0.045], [0.12, 1.465, -0.015], [0.106, 1.442, -0.08], [0.074, 1.392, -0.12], [0.032, 1.33, -0.14], [-0.01, 1.262, -0.14], [-0.052, 1.185, -0.135]];
// The panel at the back, up to where the straps end.
const panelHalf = y => 0.125 - 0.045 * ease(1.1, 1.2, y);
const PANEL = { low: 1.085, high: 1.2 };
// The pockets on the seat: their middle, half their size.
const SEAT_POCKET = { at: [0.083, 0.915], half: [0.066, 0.072] };

const onSeat = ([x, y, z]) => (z < 0 ? ease(0.012, 0, Math.abs(Math.abs(x) - SEAT_POCKET.at[0]) - SEAT_POCKET.half[0]) * ease(0.012, 0, Math.abs(y - SEAT_POCKET.at[1]) - SEAT_POCKET.half[1]) : 0);

// The trousers, up to the waist: closed and round, then cut open at the top and at the hems.
function trousers(body) {
  const shapes = [
    E([0, 1.1, 0.01], [0.164, 0.12, 0.135], 0.05, 2, 2),
    E([0, 0.985, 0.004], [0.168, 0.13, 0.13], 0.05, 1, 2),
    ...pair(E([0.074, 0.905, -0.054], [0.09, 0.095, 0.084], 0.045, 1, 2)),
    E([0, 0.91, 0.022], [0.138, 0.085, 0.1], 0.045, 1, 2),
    ...pair(C([0.0955, 0.875, 0], [0.101, 0.5, 0.01], [0.0905, 0.0755], 0.03, 8, 2), 8, 10),
    ...pair(C([0.101, 0.5, 0.01], [0.105, 0, -0.004], [0.0755, 0.0735], 0.02, 9, 2), 9, 11),
  ];
  // The edge at the waist, lower at the sides, where the buttons are; the hems, which lie on the boots in front.
  const top = ([x, , z]) => 1.112 - 0.05 * ease(0.84, 1, Math.abs(x) / Math.hypot(x, z));
  const low = ([, , z]) => 0.056 + 0.036 * Math.tanh(z / 0.05);
  const made = clip(sculpt({ shapes, step: 0.0145, skeleton: SKELETON }), p => Math.min(top(p) - p[1], p[1] - low(p)));
  const cloth = drape(made, {
    body,
    // Longer than his legs: it stands in folds on his boots, and is slack behind the knees and at the groin.
    slack: ([x, y, z], way) => {
      const up = way[1] * way[1];
      const long = 0.05 + 0.1 * bump(y, 0.19, 0.08) + 0.1 * bump(y, 0.49, 0.08) * ease(0.05, -0.03, z) + 0.07 * bump(y, 0.82, 0.07) + 0.04 * noise(x * 9, y * 6, z * 9);

      return 1 + up * long + (1 - up) * 0.012;
    },
    free: p => ease(1.02, 0.94, p[1]) * (1 - onSeat(p)),
    reach: ([, y]) => 0.012 + 0.03 * ease(0.95, 0.75, y),
    stir: ([x, y, z]) => 0.006 * noise(x * 8 + 3, y * 24, z * 8) + 0.002 * noise(x * 20, y * 40 + 5, z * 20),
    gap: 0.005, soft: 0.16, apart: 0.8, floor: 0.012,
  });

  const edge = new Float32Array((cloth.was.length / 3) * 2).fill(1);

  for (let v = 0; v < edge.length / 2; v++) {
    const p = cloth.was.subarray(v * 3, v * 3 + 3);
    // At the bottom the cloth goes over from his shins to his boots, which it lies on, so that they bend inside it.
    const rides = ease(0.18, 0.06, p[1]);

    if (rides > 0) {
      cloth.extra[v * 4] = p[0] > 0 ? 9 + 16 * 12 : 11 + 16 * 13;
      cloth.extra[v * 4 + 2] = rides;
    }

    edge[v * 2] = p[1] > 0.5 ? Math.max(0, top(p) - p[1]) : Math.max(0, p[1] - low(p));
  }

  // (At the waist the strip reaches in to the shirt.)
  return hem({ ...cloth, crest: crests(cloth), edge }, (p, n, back) => (p[1] > 0.5 ? [-n[0] * 0.018, -0.005, -n[2] * 0.018] : add(mul(back, 0.014), mul(n, -0.0045))));
}

// The strap that goes from the bib's left corner (s = 1) or its right one, on the cloth of a field, `off` above it: the points
// along its middle, taut between the places where it lies on something, and the way it faces at each.
function strapPath(field, s, off) {
  const COUNT = 49;
  const points = Array.from({ length: COUNT }, (_, i) => {
    const [x, y, z] = curve(STRAP, i / (COUNT - 1));

    return onto(field, [x * s, y, z], off, 6);
  });

  for (let round = 0; round < 3; round++) {
    for (let i = 1; i < COUNT - 1; i++) {
      const p = lerp(points[i], lerp(points[i - 1], points[i + 1], 0.5), 0.6);
      const d = field(...p);

      points[i] = d < off ? add(p, mul(slope(field, p, 0.004).slice(0, 3), off - d)) : p;
    }
  }

  let normals = points.map(p => slope(field, p, 0.012).slice(0, 3));

  for (let round = 0; round < 4; round++) {
    normals = normals.map((n, i) => unit(add(n, add(normals[Math.max(0, i - 1)], normals[Math.min(COUNT - 1, i + 1)]))));
  }

  return { points, normals };
}

function shirtShapes() {
  return [
    E([0, 1.09, 0.012], [0.153, 0.17, 0.123], 0.06, 2, 1),
    E([0, 1.27, -0.002], [0.176, 0.165, 0.126], 0.06, 2, 1),
    ...pair(E([0.07, 1.315, 0.054], [0.084, 0.068, 0.056], 0.04, 2, 1)),
    ...pair(E([0.085, 1.33, -0.058], [0.08, 0.1, 0.051], 0.04, 2, 1)),
    E([0, 1.405, -0.052], [0.116, 0.106, 0.066], 0.04, 2, 1),
    ...pair(C([0.045, 1.464, -0.034], [0.165, 1.419, -0.014], [0.047, 0.041], 0.04, 2, 1)),
    ...pair(E(add(SHOULDER, [0.013, -0.034, 0]), [0.054, 0.07, 0.062], 0.04, 4, 1, [0, 0, ARM_OUT]), 4, 6),
    ...pair(C(add(SHOULDER, mul(ARM, 0.03)), ELBOW, [0.058, 0.056], 0.03, 4, 1), 4, 6),
  ];
}

// How far down the (left or right) arm a point of a sleeve is from the shoulder (0 on the body); how far it is inside the
// opening for his neck, which is round, and runs down in front to the first button.
const downArm = ([x, y]) => (Math.abs(x) < 0.186 ? 0 : (Math.abs(x) - SHOULDER[0]) * ARM[0] + (y - SHOULDER[1]) * ARM[1]);
const atNeck = ([x, y, z]) => Math.max(y > 1.3 ? 0.068 * (1 - Math.hypot(x / 0.069, (z + 0.04 - Math.max(0, y - 1.42) * 0.19) / 0.068)) : -1, z > 0 ? 0.45 * (y - 1.4) - 0.9 * Math.abs(x) : -1);

function shirt(body, { field: outside }) {
  const made = sculpt({ shapes: shirtShapes(), step: 0.0125, skeleton: SKELETON });
  const { field } = made;
  const straps = [1, -1].flatMap(s => strapPath(field, s, 0).points.filter((_, i) => i % 2 === 0));
  // Where the bib, the panel and the straps press it down.
  const pressed = p => {
    const [x, y, z] = p;
    const bib = ease(0.02, 0, Math.abs(x) - bibHalf(y)) * ease(0.02, 0, y - BIB.high) * (z > 0 ? 1 : 0);
    const panel = ease(0.02, 0, Math.abs(x) - panelHalf(y)) * ease(0.02, 0, y - PANEL.high) * (z < 0 ? 1 : 0);

    return Math.max(bib, panel, ease(0.04, 0.022, Math.min(...straps.map(q => Math.hypot(q[0] - x, q[1] - y, q[2] - z)))));
  };
  const cloth = drape(clip(made, p => Math.min(p[1] - 1.03, 0.246 - downArm(p), -atNeck(p))), {
    body,
    // It is full in the body, above the waist, and its sleeves are bunched up above the elbow.
    slack: (p, way) => {
      const down = downArm(p);
      const sleeve = ease(0, 0.05, down);
      const along = sleeve ? dot(way, [ARM[0] * Math.sign(p[0]), ARM[1], 0]) ** 2 : way[1] * way[1];

      return 1 + along * (sleeve ? 0.06 + 0.1 * ease(0.1, 0.22, down) : 0.03 + 0.09 * bump(p[1], 1.14, 0.06)) + (1 - along) * (sleeve ? 0.045 : 0.03);
    },
    free: p => ease(1.09, 1.125, p[1]) * (1 - pressed(p)) * (p[2] > 0 ? ease(0.014, 0.045, Math.abs(p[0]) - 0.5 * Math.max(0, p[1] - 1.4)) : 1) * ease(0.246, 0.228, downArm(p)) * ease(1.505, 1.47, p[1] + Math.abs(p[0]) * 0.1),
    stir: ([x, y, z]) => 0.003 * noise(x * 12 + 1, y * 24, z * 12) + 0.002 * noise(x * 28, y * 28, z * 28),
    reach: p => 0.022 + 0.01 * ease(0.1, 0.2, downArm(p)),
    gap: 0.005, soft: 0.1,
  });

  // It is tucked in: below the edge of the trousers it stays inside them.
  for (let v = 0; v < cloth.positions.length; v += 3) {
    const p = Array.from(cloth.positions.subarray(v, v + 3));

    if (p[1] < 1.1 && outside(...p) > -0.004) {
      cloth.positions.set(onto(outside, p, -0.0045, 3), v);
    }
  }

  return hem({ ...cloth, crest: crests(cloth), field, neckline: opening(rim(cloth, p => p[1] > 1.38)) }, (p, n, back) => add(mul(back, 0.011), mul(n, -0.0022)));
}

// The opening for his neck as it lies once the cloth has draped, from the points of its rim: how far it is from the axis of
// the neck and how high, at an angle round it (0 in front, his left first).
function opening(points) {
  const at = points.map(([x, y, z]) => [Math.atan2(x, z - NECK), Math.hypot(x, z - NECK), y]).sort((a, b) => a[0] - b[0]);
  const exact = angle => {
    const a = Math.atan2(Math.sin(angle), Math.cos(angle));
    const i = at.findIndex(([b]) => b > a);
    const [from, to] = [at.at(i > 0 ? i - 1 : -1), at.at(Math.max(0, i))];
    const f = (a - from[0] + (a < from[0] ? TAU : 0)) / (to[0] - from[0] + (i > 0 ? 0 : TAU));

    return [1, 2].map(k => from[k] + (to[k] - from[k]) * f);
  };

  // (Without the small steps of its corners.)
  return a => [-2, -1, 0, 1, 2].map(k => exact(a + 0.035 * k)).reduce(([r, y], one) => [r + one[0] / 5, y + one[1] / 5], [0, 0]);
}

// --- What is sewn on -------------------------------------------------------------------------------------------------

// A piece of cloth that lies on others: a grid of points, `at(u, v)` (each of 0 to 1), its edges turned down by `deep` metres,
// so that it has a thickness; `size` its length and width in metres, by which each point knows how far the edges are.
function piece(m, n, at, material, size, { up = null, deep = 0.004, bone = 2 } = {}) {
  // (A row close to each edge, which keeps the turn sharp.)
  const near = (i, count) => (i === 0 ? 0 : i === count ? 1 : i === 1 ? 0.012 : i === count - 1 ? 0.988 : (i - 1) / (count - 2));
  const sheet = loft(m, n, (u, v) => at(near(Math.round(u * m), m), near(Math.round(v * n), n)), [bone, material], nothing, { closed: false, up });

  sheet.edge = Float32Array.from({ length: (sheet.positions.length / 3) * 2 }, (_, i) => {
    const k = Math.floor(i / 2);
    const t = i % 2 ? near(k % (n + 1), n) : near(Math.floor(k / (n + 1)), m);

    return Math.min(t, 1 - t) * size[i % 2];
  });

  return { ...hem(sheet, (p, normal) => mul(normal, -deep)), deep };
}

// The other side of a cloth, which is in the shade, where it shows (`keep`, of a point).
const inside = (mesh, keep, deep = 0.002) => ({ ...trim(lining(mesh, deep), keep), shade: 0.4, off: 0.0012 });
// A piece and its other side: for what hangs free or goes straight across a hollow, and is seen from behind there.
const both = mesh => [mesh, inside(mesh, () => true, mesh.deep)];

// The bib (or the panel at the back, `s` -1): taut from its corners to the waist, over what hollows there are below it.
function taut(field, half, { low, high }, s) {
  const [M, N] = [22, 18];
  const depth = Array.from({ length: M + 1 }, (_, i) => Array.from({ length: N + 1 }, (_, j) => {
    const y = low + ((high - low) * i) / M;
    const x = ((j / N) * 2 - 1) * half(y);

    return cast(field, [x, y, 0.3 * s], [0, 0, -s], 0.0055)[2] * s;
  }));

  for (let round = 0; round < 14; round++) {
    for (let i = 1; i < M; i++) {
      for (let j = 0; j <= N; j++) {
        depth[i][j] = Math.max(depth[i][j], (depth[i - 1][j] + depth[i + 1][j]) / 2, j > 0 && j < N ? (depth[i][j - 1] + depth[i][j + 1]) / 2 : 0);
      }
    }
  }

  // Its depth at a height and at a place across it (0 to 1), and where that is.
  return (u, v, off = 0) => {
    const [a, b] = [u * M, v * N];
    const [i, j] = [Math.min(M - 1, Math.floor(a)), Math.min(N - 1, Math.floor(b))];
    const [f, g] = [a - i, b - j];
    const z = (depth[i][j] * (1 - g) + depth[i][j + 1] * g) * (1 - f) + (depth[i + 1][j] * (1 - g) + depth[i + 1][j + 1] * g) * f;
    const y = low + (high - low) * u;
    const x = (v * 2 - 1) * half(y);
    // (Slack where it is not pulled: soft creases that run up to the corners.)
    const crease = 0.0022 * noise(x * 26 + s, y * 14, 2) * Math.sin(Math.PI * v) + 0.0016 * noise(x * 11 + y * 30, y * 9, 7 + s);

    return [x, y - (s > 0 ? 0.007 * Math.sin(Math.PI * v) * ease(0.6, 1, u) : 0), (z + crease * ease(0, 0.15, u) + off) * s];
  };
}

// A strap: a band along its path, flat across, that lies on the shirt.
function strap(field, s) {
  const HALF = 0.0185;
  // (The left one lies under the right one where they cross.)
  const off = 0.0065 + (s > 0 ? 0 : 0.0028);
  const { points, normals } = strapPath(field, s, off);

  return piece(48, 6, (u, v) => {
    const middle = curve(points, u);
    const n = unit(curve(normals, u));
    const across = unit(cross(n, add(curve(points, Math.min(1, u + 0.02)), mul(curve(points, Math.max(0, u - 0.02)), -1))));
    const p = add(middle, mul(across, (v * 2 - 1) * HALF));

    return add(p, mul(n, Math.max(0, off * 0.8 - field(...p))));
  }, 2, [0.62, HALF * 2], { deep: 0.0045 });
}

// Metal: a stud with a rim, or the wire loop that a strap hangs in, on a surface at `at` that faces `n`.
const STUD = lathe([[0, 0], [0.0088, 0], [0.0092, 0.0012], [0.0082, 0.0026], [0.0062, 0.002], [0.0045, 0.0024], [0, 0.0029]], 20, 0.5);
const facing = n => {
  const a = unit(cross([0, 1, 0], n));

  return laid(a, cross(a, n));
};
const loop = (at, n, [w, h]) => {
  const a = unit(cross([0, 1, 0], n));
  const b = cross(n, a);
  const points = [];

  for (let k = 0; k <= 24; k++) {
    // (A rectangle with round corners.)
    const t = (k / 24) * TAU;
    const [c, s] = [Math.cos(t), Math.sin(t)];

    points.push(add(at, add(add(mul(a, Math.sign(c) * Math.abs(c) ** 0.35 * w), mul(b, Math.sign(s) * Math.abs(s) ** 0.35 * h)), mul(n, 0.0035))));
  }

  return [tube(points, points.map(() => 0.0016), 8), {}];
};

function sewn(shirtCloth, trouserCloth) {
  // (Above its edge the trousers are only a shape that was cut away.)
  const over = (x, y, z) => Math.min(shirtCloth.field(x, y, z), trouserCloth.field(x, y, z) + 0.008 + 0.8 * Math.max(0, y - 1.095));
  const front = taut(over, bibHalf, BIB, 1);
  const behind = taut(over, panelHalf, PANEL, -1);
  const [ahead, back] = [[0, 0, 1], [0, 0, -1]];
  const pocket = (u, v) => front(0.3 + 0.42 * u, 0.5 + (v - 0.5) * 0.56, 0.003 + 0.002 * Math.sin(Math.PI * v) * u);
  const seat = s => (u, v) => {
    const [x, y] = [SEAT_POCKET.at[0] + (v * 2 - 1) * SEAT_POCKET.half[0] * (0.92 + 0.08 * u), SEAT_POCKET.at[1] + (u * 2 - 1) * SEAT_POCKET.half[1] - 0.012 * (1 - Math.abs(v * 2 - 1)) * (1 - u)];

    return cast(trouserCloth.field, [x * s, y, -0.35], ahead, 0.0035 + 0.0015 * u);
  };
  const cloth = [
    ...[1, -1].map(s => borrow(strap(shirtCloth.field, s), shirtCloth)),
    borrow(piece(24, 20, front, 2, [BIB.high - BIB.low, 0.22], { up: ahead, deep: 0.0045 }), shirtCloth),
    borrow(piece(12, 12, pocket, 2, [0.11, 0.125], { up: ahead, deep: 0.003 }), shirtCloth),
    borrow(piece(12, 16, behind, 2, [PANEL.high - PANEL.low, 0.2], { up: back, deep: 0.0045 }), shirtCloth),
    ...[1, -1].map(s => borrow(piece(12, 12, seat(s), 2, [0.144, 0.13], { up: back, deep: 0.0032, bone: 1 }), trouserCloth)),
  ].flatMap(both);
  const metal = [];

  [1, -1].forEach(s => {
    const corner = front(0.93, 0.5 + s * 0.42, 0.002);
    const n = slope(over, corner, 0.006).slice(0, 3);

    metal.push([...loop(add(corner, [0, 0.012, 0.0025]), n, [0.0205, 0.016]), [2, 8]], [STUD, { at: add(corner, mul(n, 0.0045)), turn: facing(n) }, [2, 8]]);
    // The buttons at his hips.
    [0.018, 0.048].forEach(down => {
      const at = cast(trouserCloth.field, [0.4 * s, 1.062 - down, 0.012], [-s, 0, 0], 0.0012);

      metal.push([STUD, { at, turn: facing(slope(trouserCloth.field, at, 0.006).slice(0, 3)), scale: 0.95 }, [1, 8]]);
    });
  });

  // The shirt's buttons, below its collar.
  [1.372].forEach(y => {
    const at = cast(shirtCloth.field, [0.0, y, 0.3], back, 0.001);

    metal.push([STUD, { at, turn: facing(slope(shirtCloth.field, at, 0.006).slice(0, 3)), scale: [0.62, 0.9, 0.62] }, [2, 15]]);
  });

  return { cloth, metal: merge(metal.map(([geometry, transform, [bone, material]]) => [geometry, transform, [bone, material, 0, 1]])) };
}

// The shirt's collar: sewn to the rim of the opening, it stands round the neck, turns over and lies on the shoulders, its
// points in front.
function collar({ field, neckline }, neck) {
  const POINTS = [[0.047, 1.396, 0.125], [0.078, 1.432, 0.088], [0.095, 1.468, 0.02], [0.091, 1.482, -0.05], [0.06, 1.476, -0.104], [0, 1.466, -0.126]];
  // It is open in front: from this far round on either side.
  const OPEN = 0.52;
  const outer = t => {
    const [x, y, z] = curve(POINTS, 1 - Math.abs(t * 2 - 1));

    return onto(field, [t < 0.5 ? x : -x, y, z], 0.006);
  };
  const round = t => OPEN + (TAU - 2 * OPEN) * t;
  // (Its foot is just inside the rim.)
  const foot = t => {
    const [r, y] = neckline(round(t));

    return [(r - 0.0015) * Math.sin(round(t)), y - 0.003, NECK + (r - 0.0015) * Math.cos(round(t))];
  };

  return both(piece(72, 13, (t, v) => {
    const away = [Math.sin(round(t)), 0, Math.cos(round(t))];
    const height = 0.017 + 0.021 * ease(0.86, -0.4, away[2]);
    const base = cast(field, [0.072 * away[0], 1.62, NECK + (away[2] > 0 ? 0.066 : 0.064) * away[2]], [0, -1, 0]);
    const top = add(base, add([0, height, 0], mul(away, -0.004)));
    // Up on the inside, over, and down to the edge.
    let p;

    if (v < 0.25) {
      p = lerp(foot(t), top, v / 0.25);
    } else if (v < 0.45) {
      const b = ((v - 0.25) / 0.2) * Math.PI * 0.75;

      p = add(top, add(mul(away, 0.0042 * (1 - Math.cos(b))), [0, 0.0042 * Math.sin(b), 0]));
    } else {
      const f = (v - 0.45) / 0.55;
      const from = add(top, add(mul(away, 0.0072), [0, 0.003, 0]));

      p = add(lerp(from, outer(t), f), [0, 0.007 * Math.sin(Math.PI * f), 0]);

      if (field(...p) < 0.0055) {
        p = onto(field, p, 0.0055);
      }
    }

    // (Clear of the neck.)
    return neck(...p) < 0.0035 ? onto(neck, p, 0.0035) : p;
  }, 1, [0.4, 0.09], { deep: 0.002, up: ([x, , z]) => [x, 0.05, z - NECK] }));
}

// The vest that shows where the collar is open, on his chest and the foot of his neck.
const vest = (body, neck) => piece(8, 16, (u, v) => {
  const x = (v * 2 - 1) * 0.056;
  const y = 1.37 + (1.437 + 5 * x * x - 1.37) * u;

  return cast((...p) => Math.min(body(...p), neck(...p)), [x, y, 0.3], [0, 0, -1], 0.0025 + 0.0018 * ease(0.8, 0.86, u));
}, 9, [0.07, 0.11], { up: [0, 0, 1], deep: 0.003 });

// A sleeve rolled up to above the elbow: three turns of cloth round the arm, from inside the sleeve on.
function cuff() {
  const PROFILE = [[0.2235, 0.044], [0.216, 0.052], [0.2185, 0.0592], [0.226, 0.0628], [0.2335, 0.0622], [0.236, 0.0612], [0.24, 0.0638], [0.252, 0.0652], [0.264, 0.0642], [0.2705, 0.0605], [0.272, 0.053], [0.266, 0.0455]];

  return loft(22, 44, (u, v) => {
    const [d, r] = curve(PROFILE, u);
    const a = v * TAU;
    const wide = r + (r > 0.055 ? 0.0024 * noise(Math.cos(a) * 3.2, Math.sin(a) * 3.2, d * 34) + 0.0012 * noise(Math.cos(a) * 9, Math.sin(a) * 9, d * 60) : 0);
    const down = d + 0.004 * noise(Math.cos(a) * 1.4 + 4, Math.sin(a) * 1.4, 1);

    return add(add(SHOULDER, mul(ARM, down)), [OUT[0] * Math.cos(a) * wide, OUT[1] * Math.cos(a) * wide, Math.sin(a) * wide]);
  }, [4, 1], nothing);
}

// --- The boots -------------------------------------------------------------------------------------------------------

// The sole of the left boot: its outline, from the heel round the toes, the welt that stands out round the upper, the side
// and the bottom, hollow under the arch.
function sole() {
  const WIDE = [[0.0375, 0], [0.0385, 0], [0.0365, 0.001], [0.0405, 0.003], [0.0505, 0.0055], [0.053, 0.0055], [0.0505, 0.004], [0.047, 0.002]];
  const PROFILE = [[0, 0.004], [0.8, 0.002], [0.955, 0.0022], [0.972, 0.005], [0.972, 0.0125], [0.985, 0.0145], [0.995, 0.0165], [0.985, 0.0195], [0.92, 0.0205], [0.5, 0.0205]];

  return loft(18, 64, (u, v) => {
    const [k, y] = curve(PROFILE, u);
    const a = v * TAU;
    const along = -Math.cos(a);
    const [w, x] = curve(WIDE, (along + 1) / 2);
    const z = 0.0455 + 0.1415 * along * k;
    const under = 0.011 * bump(z, 0.008, 0.026) * ease(0.012, 0.004, y);

    return boot(x + Math.sin(a) ** 2 * 0 + Math.sign(Math.sin(a)) * w * Math.sqrt(Math.max(0, 1 - Math.abs(along) ** 5)) * k, Math.max(0, y - 0.002) + under, z);
  }, [12, 7], nothing);
}

// The laces, crossing over the instep, and the seam of the tongue below them.
function laces(field) {
  const parts = [];
  const across = (from, to) => {
    const points = Array.from({ length: 9 }, (_, i) => onto(field, lerp(from, to, i / 8), 0.0012 + 0.001 * Math.sin((Math.PI * i) / 8)));

    parts.push([tube(points, points.map(() => 0.0019), 6), {}, [12, 14, 0, 1]]);
  };

  // (The ones above are under his trousers.)
  for (let i = 0; i < 3; i++) {
    const row = k => [0.086 - 0.0112 * k, 0.065 + 0.0118 * k];
    const [[y0, z0], [y1, z1]] = [row(i), row(i + 1)];

    across(boot(-0.0175, y0, z0), boot(0.0175, y1, z1));
    across(boot(0.0175, y0, z0), boot(-0.0175, y1, z1));
  }

  return merge(parts);
}

function boots() {
  const upper = sculpt({ shapes: uppers(), step: 0.0055, skeleton: SKELETON });
  const left = [sole(), laces(upper.field)].map(mesh => ({ ...mesh, skin: null }));

  return [trim(upper, p => p[1] > 0.016), ...left, ...left.map(mesh => mirrored(mesh, RIGHT))];
}

// Everything he wears but his hat; `body` and `neck` are the fields of his body and of his head.
export function clothes(figure, neck) {
  const body = sampled(figure, [-0.38, -0.03, -0.2], [0.38, 1.57, 0.24], 0.016);
  const trouser = trousers(body);
  const flannel = shirt(body, trouser);
  const { cloth, metal } = sewn(flannel, trouser);
  const sleeve = cuff();

  // (One can look up his trousers from beside his boots, past his neck into his shirt, and past his elbows into its sleeves.)
  const linings = [inside(trouser, p => p[1] < 0.1), inside(flannel, p => (p[1] > 1.36 && Math.hypot(p[0], p[2] - NECK) < 0.15) || downArm(p) > 0.1)];

  return [trouser, flannel, ...linings, ...cloth, metal, ...collar(flannel, neck), vest(figure, neck), sleeve, mirrored(sleeve, RIGHT), ...boots()];
}
