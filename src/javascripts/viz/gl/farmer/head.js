// The farmer's head, bare: the skull, the face, the ears, the eyes between their lids, and how his skin and his hair are at
// each point of it: a man in his fifties who works outdoors, with a full beard that has begun to turn grey.
import { C, E, add, after, almond, cross, cut, dot, ease, eyeAxes, eyeball, eyelids, clamp, lerp as mix, mul, pair, unit } from '../clay';
import { cast, clip, slope } from '../cloth';
import { along } from '../hair';
import { bounced, cellsOf, openness, spread } from '../occlusion';
import { noise, sculpt } from '../sculpt';
import { ARM, EYE, EYES, NECK, OUT, SKELETON, laid } from './bones';
import { form } from './face';

// The head is modelled round the point between the eyes, level with them and above the ears' openings (x to the side, y up,
// z towards the nose), and stands at EYES.
const LIDS = {
  outer: 0.0131, inner: 0.0153, upper: 0.0041, lower: 0.0048, skew: [-0.17, 0.2], around: 72,
  floor: c => (c < 0 ? 0.8 : 0.17) * Math.min(1, Math.abs(c)) ** 6,
  rows: [[-0.0004, 0.0001, 10], [0.0003, 0.0009, 10], [0.0011, 0.0014, 10], [0.0011, 0.0014, 11], [0.0026, 0.0016, 11], [0.0043, 0.0014, 11], [0.0062, 0.0012, 11], [0.0082, 0.001, 11]],
  // How far each row is laid on the face and how high over it, below the eye and above it (where they end under the fold).
  laid: [
    [[0, 0], [0, 0], [0, 0], [0, 0], [0.45, 0.0002], [0.95, 0.00025], [1, 0.00025], [1, -0.0012]],
    [[0, 0], [0, 0], [0, 0], [0, 0], [1, 0.0002], [1, -0.0012], [1, -0.002], [1, -0.0025]],
  ],
  // How far from its edge the face ends beneath them.
  hole: [0.004, 0.0015],
};

// Where a point is in the opening of its eye (metres): along it, across it, towards what the eye looks at, and how far
// outside its edge.
function atEye(point, side) {
  const [look, e, f] = eyeAxes(EYE.axis(side), side, EYE.slant);
  const to = add(point, mul(EYE.at(side), -1));
  const [a, b, c] = [e, f, look].map(axis => dot(to, axis));
  const reach = a < 0 ? LIDS.inner : LIDS.outer;
  const gap = (b > 0 ? LIDS.upper : LIDS.lower) * almond(a / reach, LIDS.skew[b > 0 ? 0 : 1]);

  return [a, b, c, Math.abs(a) < reach ? Math.abs(b) - gap : Math.hypot(Math.abs(a) - reach, b)];
}

// A muscle on either side, from point to point, as thick at each as it says.
const chain = (points, thick, k) => points.slice(1).flatMap((to, i) => pair(C(points[i], to, [thick[i], thick[i + 1]], k, 3, 0)));

function headShapes(bare) {
  const eye = [0.0318, 0, 0.0655];

  return [
    { ...bare, k: 0.02, bone: 3, material: 0 },
    // The lids, closed over the balls of the eyes (they are opened where the face is cut out: head); the fold of skin
    // that hangs over the upper one, down to the outer corner.
    ...pair(after(E(eye, [0.0138, 0.0135, 0.0135], 0.0025, 3, 0))),
    ...[[0.019, 0.0072, 0.0777, 0.0024], [0.0265, 0.0111, 0.0783, 0.0035], [0.0345, 0.0112, 0.0779, 0.0039], [0.0432, 0.0081, 0.0743, 0.0038], [0.0532, 0.0002, 0.0628, 0.0014]]
      .flatMap(([x, y, z, r], i, all) => (i ? pair(after(C(all[i - 1].slice(0, 3), [x, y, z], [all[i - 1][3], r], 0.0018, 3, 0))) : [])),
    // The wings of the nose, the ball of its tip, and the nostrils.
    ...pair(after(E([0.0131, -0.0385, 0.0952], [0.005, 0.0066, 0.0094], 0.0024, 3, 0, [0.12, -0.36, 0.14]))),
    ...pair(after(E([0.0042, -0.0366, 0.1072], [0.0066, 0.0068, 0.0078], 0.006, 3, 0))),
    ...pair({ ...cut(E([0.0077, -0.0432, 0.1043], [0.0029, 0.0062, 0.0058], 0.0014, 3, 0, [0, -0.45, 0.1])), layer: 3 }),
    // The groove from the nose down; the lips, that meet in a line (skin.js).
    cut(C([0, -0.0495, 0.1024], [0, -0.0585, 0.1034], [0.0026, 0.0032], 0.005, 3)),
    ...pair(after(C([0.004, -0.0626, 0.0957], [0.0225, -0.0669, 0.0838], [0.0046, 0.002], 0.003, 3, 0))),
    after(C([-0.007, -0.073, 0.0934], [0.007, -0.073, 0.0934], [0.0054, 0.0054], 0.003, 3, 0)),
    ...pair(after(C([0.007, -0.073, 0.0934], [0.0225, -0.069, 0.0838], [0.0054, 0.002], 0.003, 3, 0))),
    // The fold from the wing of the nose to the corner of the mouth.
    ...pair(cut(C([0.0205, -0.0385, 0.0878], [0.0335, -0.064, 0.0838], [0.0026, 0.0036], 0.005, 3))),
    // The neck: the column of its spine and muscles, before it the throat with its knob, and the bone that shows at the nape.
    C([0, -0.21, -0.0455], [0, -0.07, -0.028], [0.0505, 0.0455], 0.02, 3, 0),
    C([0, -0.225, -0.014], [0, -0.118, 0.003], [0.0265, 0.031], 0.018, 3, 0),
    E([0, -0.1395, 0.0245], [0.0088, 0.013, 0.0125], 0.012, 3, 0),
    E([0, -0.183, -0.0805], [0.011, 0.014, 0.0095], 0.014, 3, 0),
    // The muscles from behind the ears down to the pit between the collarbones, and those of the nape, which run out onto
    // the shoulders.
    ...chain([[0.0585, -0.036, -0.029], [0.0375, -0.115, -0.0165], [0.0245, -0.172, 0.002], [0.0095, -0.222, 0.0135]], [0.0095, 0.0125, 0.0095, 0.0055], 0.009),
    ...chain([[0.034, -0.15, -0.0105], [0.036, -0.225, -0.002]], [0.0085, 0.0075], 0.012),
    ...chain([[0.016, -0.058, -0.069], [0.0225, -0.12, -0.0575], [0.031, -0.16, -0.0535], [0.064, -0.198, -0.048], [0.11, -0.222, -0.038]], [0.014, 0.0185, 0.0195, 0.0235, 0.026], 0.016),
  ];
}

// What the neck runs into, as far as the open shirt shows it: the top of his chest, what is between his collarbones, his
// shoulders (a little within the body that his clothes lie on, body.js).
const shoulders = () => [
  E([0, -0.387, -0.002], [0.157, 0.147, 0.109], 0.012, 2, 0),
  E([0, -0.257, -0.035], [0.1, 0.096, 0.04], 0.012, 2, 0),
  ...pair(C([0.04, -0.191, -0.036], [0.12, -0.212, -0.022], [0.038, 0.034], 0.012, 2, 0)),
];

// How far round his neck that is (metres from its middle): in front down to the vest, elsewhere to just under the collar.
const reach = (x, z) => {
  const ahead = (z - NECK) / Math.hypot(x, z - NECK);

  return 0.078 + 0.036 * ease(0.1, 0.8, ahead) - 0.012 * ease(-0.1, -0.8, ahead);
};

// Where his left ear stands, and its own directions: back along it, up, and out of it.
const EAR = (() => {
  const up = unit([0.08, 0.965, -0.24]);
  const out = along(unit([0.9, 0, 0.42]), up);

  return { at: [0.0715, -0.0145, -0.0135], back: cross(up, out), up, out };
})();
// A point of his head (on his left) by those directions; how far it is from the middle of the ear's opening, across it.
const atEar = p => [EAR.back, EAR.up, EAR.out].map(way => dot(add(p, mul(EAR.at, -1)), way));
const fromOpening = ([w, h]) => Math.hypot(w + 0.0078, h + 0.0062);

// An ear, by its own directions (w back, h up, n out): the plate, the rim that curls round it, the ridge within, the
// hollow, the flap before the opening and the lobe.
function earShapes(s) {
  const { at, back, up, out } = EAR;
  const turn = laid(back, out);
  const p = (w, h, n) => add(at, add(mul(back, w), add(mul(up, h), mul(out, n))));
  // (A rim runs smoothly through its points: a spline, three pieces between two of them.)
  const rim = (points, radii, k) => {
    const all = points.map((point, i) => [...point, radii[i]]);
    const at = t => {
      const i = Math.min(all.length - 2, Math.floor(t));
      const [a, b, c, e] = [-1, 0, 1, 2].map(j => all[Math.min(all.length - 1, Math.max(0, i + j))]);
      const f = t - i;

      return b.map((v, j) => v + 0.5 * f * (c[j] - a[j] + f * (2 * a[j] - 5 * v + 4 * c[j] - e[j] + f * (3 * (v - c[j]) + e[j] - a[j]))));
    };
    const fine = Array.from({ length: (all.length - 1) * 3 + 1 }, (_, i) => at(i / 3));

    return fine.slice(1).map((b, i) => C(p(...fine[i].slice(0, 3)), p(...b.slice(0, 3)), [fine[i][3], b[3]], k, 3, 12));
  };

  return [
    E(p(0.001, 0.002, -0.0005), [0.0148, 0.0275, 0.0027], 0.003, 3, 12, turn),
    E(p(0.003, 0.0135, 0.0002), [0.0142, 0.0172, 0.0027], 0.003, 3, 12, turn),
    E(p(-0.005, -0.001, -0.008), [0.0105, 0.021, 0.0085], 0.006, 3, 12, turn),
    ...rim([[-0.0095, -0.001, 0.0005], [-0.0125, 0.012, 0.0025], [-0.0088, 0.0245, 0.0035], [0.001, 0.0305, 0.004], [0.0118, 0.0255, 0.004], [0.0168, 0.0115, 0.0035], [0.0152, -0.0035, 0.003], [0.0098, -0.0165, 0.002], [0.0035, -0.0245, 0.001]],
      [0.0018, 0.0024, 0.0027, 0.0028, 0.0029, 0.0028, 0.0025, 0.0023, 0.0026], 0.0022),
    ...rim([[0.0005, 0.0195, 0.0005], [0.0068, 0.012, 0.0016], [0.0086, 0, 0.002], [0.0062, -0.0095, 0.0018], [0.0015, -0.0145, 0.002]], [0.0022, 0.0027, 0.0028, 0.0026, 0.0024], 0.003),
    E(p(-0.001, -0.0255, 0.0), [0.0074, 0.008, 0.0034], 0.005, 3, 12, turn),
    E(p(-0.0125, -0.0065, 0.0005), [0.0034, 0.0046, 0.0038], 0.003, 3, 12, turn),
    cut(E(p(-0.0005, -0.0015, 0.0035), [0.0068, 0.0102, 0.0055], 0.003, 3, 12, turn)),
    cut(E(p(-0.0078, -0.0062, 0.0), [0.0024, 0.0032, 0.0066], 0.002, 3, 12, turn)),
    cut(C(p(-0.004, 0.0205, 0.0046), p(0.0122, 0.0115, 0.0042), [0.002, 0.002], 0.0025, 3)),
  ].map(shape => pair(shape)[s > 0 ? 0 : 1]);
}

const carried = mesh => {
  for (let v = 0; v < mesh.positions.length; v += 3) {
    mesh.positions[v] += EYES[0];
    mesh.positions[v + 1] += EYES[1];
    mesh.positions[v + 2] += EYES[2];
  }

  return { ...mesh, field: (x, y, z) => mesh.field(x - EYES[0], y - EYES[1], z - EYES[2]) };
};

// The meshes of the head, the eyes by themselves, and its field; `over` are the meshes that shade it (the hat).
export function head(over) {
  // (The face is finer than the back of the head, his nose, his mouth and round his eyes finer still; they meet on the
  // same surface.)
  const all = headShapes(form());
  const [skull, back, nose, brow] = [
    [0.0024, all], [0.005, [...all, ...shoulders()]],
    [0.0013, all, [-0.036, -0.082, 0.07, 0.036, -0.022, 0.13]], [0.0013, all, [-0.062, -0.018, 0.04, 0.062, 0.02, 0.1]],
  ].map(([step, shapes, within]) => carried(sculpt({ shapes, step, skeleton: SKELETON, within })));
  // The lids run out into the face, on which they lie and which ends beneath them.
  const between = ([below, above], b) => below + (above - below) * ease(-0.002, 0.002, b);
  const beside = p => {
    const [, b, , off] = atEye(p, Math.sign(p[0]) || 1);

    return p[2] > 0.05 ? off - between(LIDS.hole, b) : 1;
  };
  const share = (p, row) => between(LIDS.laid.map(side => side[row][0]), atEye(p, Math.sign(p[0]))[1]);
  // (Laid on it along the way the eye looks, so that each point stays as far from the edge as it is.)
  const lay = (p, row) => {
    const much = share(p, row);
    const look = EYE.axis(Math.sign(p[0]));

    return much ? mix(p, cast(skull.field, add(p, mul(look, 0.02)), mul(look, -1), between(LIDS.laid.map(side => side[row][1]), atEye(p, Math.sign(p[0]))[1])), much) : p;
  };
  // (Where they lie on it they are lit as it is.)
  const lids = s => {
    const mesh = eyelids(EYE.at(s), EYE.radius, EYE.axis(s), s, EYE.slant, LIDS, 3, lay);

    for (let v = 0; v < mesh.positions.length / 3; v++) {
      const p = [...mesh.positions.subarray(v * 3, v * 3 + 3)];

      mesh.normals.set(unit(mix([...mesh.normals.subarray(v * 3, v * 3 + 3)], slope(skull.field, p), share(p, v % LIDS.rows.length))), v * 3);
    }

    return mesh;
  };

  // (The foot of his neck stays with his chest when he bows or turns his head.)
  [skull, back].forEach(({ positions, extra }) => {
    for (let v = 0; v < positions.length / 3; v++) {
      const [x, y, z] = positions.subarray(v * 3, v * 3 + 3);
      const still = y < 1.52 ? Math.max(ease(1.555, 1.455, y), ease(0.06, 0.085, Math.hypot(x, z - NECK))) : ease(1.555, 1.455, y);

      if (still > 0) {
        extra[v * 4] = 3 + 16 * 2;
        extra[v * 4 + 2] = still;
      }
    }
  });

  const parts = [
    clip(skull, ([x, y, z]) => Math.min(z - 0.018, y - 1.51, Math.max(Math.abs(x) - 0.0335, 1.5775 - y, y - 1.6325, 0.06 - z), Math.max(Math.abs(x) - 0.0585, 1.6415 - y, y - 1.674, 0.045 - z))),
    clip(nose, ([x, y]) => Math.min(0.035 - Math.abs(x), y - 1.576, 1.634 - y)),
    clip(brow, p => Math.min(0.06 - Math.abs(p[0]), p[1] - 1.64, 1.6755 - p[1], p[2] - 0.0435, beside(p))),
    // (Below the collar only what the opening of the shirt shows; and no skin behind the opening of an ear.)
    clip(back, ([x, y, z]) => {
      const ear = atEar(local([x, y, z]));

      return Math.min(Math.max(Math.min(0.0195 - z, y - 1.5), Math.min(1.512 - y, y - 1.385, reach(x, z) - Math.hypot(x, z - NECK))), Math.max(fromOpening(ear) - 0.0046, -0.02 - ear[2]));
    }),
    ...[1, -1].map(s => ({ ...carried(sculpt({ shapes: earShapes(s), step: 0.0018, skeleton: SKELETON })), off: 0.0001 })),
    ...[1, -1].flatMap(s => [
      eyeball(EYE.at(s), EYE.radius, EYE.axis(s), s, EYE.slant, 3, 3),
      lids(s),
      // (The small red flesh in its inner corner, which it fills to its tip, and what closes the outer one.)
      carried(sculpt({ shapes: [
        E([0.0189 * s, -0.001, 0.0714], [0.0031, 0.0018, 0.0022], 0, 3, 10), C([0.0166 * s, -0.0007, 0.0747], [0.0196 * s, -0.0007, 0.0695], [0.0013, 0.0027], 0.001, 3, 10),
        E([0.0434 * s, 0.0004, 0.0676], [0.0024, 0.002, 0.002], 0, 3, 10),
      ], step: 0.0009, skeleton: SKELETON })),
    ]),
  ];
  const cells = cellsOf([...parts, ...over], 0.0036);

  const isEye = mesh => mesh.extra[1] === 3;

  return {
    field: back.field,
    meshes: parts.filter(mesh => !isEye(mesh)).map(mesh => {
      // (Round the eyes everything lies open, though it is too fine for the cells that say so.)
      const open = spread(openness(mesh, cells, { reach: 14 }).map(v => Math.max(mesh.extra[1] > 9 && mesh.extra[1] < 12 ? 0.75 : 0.3, v)), mesh.indices);

      return { ...mesh, open, skin: complexion(mesh, open) };
    }),
    eyes: parts.filter(isEye),
  };
}

// --- The skin and the hair -------------------------------------------------------------------------------------------

const near = (p, [x, y, z], [rx, ry, rz]) => Math.exp(-(((p[0] - x) / rx) ** 2) - ((p[1] - y) / ry) ** 2 - ((p[2] - z) / rz) ** 2);

// The lips: how far a point of the face (x from the middle) is inside them, up to 1.
const lipsAt = ([x, y, z]) => {
  const w = x / 0.0258;

  if (z < 0.074 || w >= 1) {
    return 0;
  }

  const top = -0.0674 + (0.0074 - 0.0016 * Math.exp(-((x / 0.0035) ** 2))) * (1 - w * w);
  const bottom = -0.0676 - 0.009 * (1 - w * w);

  return ease(0.0009, -0.0009, Math.max(y - top, bottom - y));
};

// Where hair grows on the head (each of 0 to 1), its edges ragged: the beard up to the sideburns and down to the throat, the
// moustache, the hair below the hat, the brows.
const beardAt = ([x, y, z], rag) => {
  const cheek = -0.034 - 0.03 * ease(0.018, 0.074, z) + 0.05 * ease(0.022, 0.012, z);
  const throat = -0.08 - 0.046 * ease(-0.02, 0.04, z);
  const under = z > 0.074 ? ease(0.0145, 0.0235, x + rag * 0.001) + ease(-0.0775, -0.0875, y + rag * 0.001) + 0.8 * ease(0.009, 0.003, x) * ease(-0.0755, -0.0795, y) : 1;

  return ease(0.007, -0.011, y - cheek + rag * 0.005) * ease(-0.008, 0.008, y - throat + rag * 0.007) * ease(-0.008, 0.002, z + rag * 0.004) * Math.min(1, under) * (1 - lipsAt([x, y, z]));
};
const lipAt = ([x, y, z], rag) => (z < 0.072 ? 0 : ease(0.0015, -0.0015, y + 0.0492 + 0.3 * x + rag * 0.002) * ease(-0.0695, -0.066, y + 0.1 * x) * ease(0.036, 0.031, x) * (1 - 0.9 * lipsAt([x, y, z])));
const scalpAt = ([x, y, z], rag) => {
  const [w, h] = atEar([x, y, z]);

  // (None grows beneath an ear.)
  return ease(-0.088, -0.066, y + 0.3 * x + rag * 0.006) * ease(0.033, 0.018, z - 0.3 * Math.max(0, y - 0.016) + rag * 0.005)
    * Math.max(ease(-0.012, -0.022, z), ease(-0.008, 0.002, y + rag * 0.003)) * ease(0.085, 0.07, y) * ease(0.85, 1.1, Math.hypot((w - 0.002) / 0.0155, (h - 0.003) / 0.0295));
};
// (A brow, at a point: how far along it that is, 0 to 1 from its inner end, and how far above its middle line, -1 to 1
// from its lower edge to its upper one. It runs nearly straight along the ridge over the eye, then down; thick at first,
// thin at its end.)
const alongBrow = ([x, y]) => {
  const t = (x - 0.0115) / 0.044;

  return [t, (y - 0.0166 - 0.0048 * ease(-0.1, 0.68, t) + 0.0072 * ease(0.6, 1.05, t)) / (0.0047 - 0.0027 * ease(0.35, 1, t))];
};
const browAt = p => {
  const [t, over] = alongBrow(p);

  return p[2] < 0.04 ? 0 : ease(-0.08, 0.2, t) * ease(1.06, 0.8, t) * Math.exp(-(Math.abs(over) ** 2.8));
};

const local = p => [Math.abs(p[0]), p[1] - EYES[1], p[2] - EYES[2]];
const ragged = p => noise(p[0] * 150, p[1] * 150, p[2] * 150);

// The colour of the skin at each vertex, compared with its material's: redder where the blood is close (the nose, the
// cheeks, the ears, the lips, the knuckles), darker round the eyes, under the hair and on his arms, which have seen more of
// the sun than what is under his hat, paler on the palms; and, the fourth, how moist it is.
export function complexion({ positions, normals, extra, flow }, open) {
  const skin = new Float32Array(open.length * 4);

  for (let v = 0; v < open.length; v++) {
    const at = [positions[v * 3], positions[v * 3 + 1], positions[v * 3 + 2]];
    const p = local(at);
    const material = Math.round(extra[v * 4 + 1]) & 15;
    const red = clamp(0.8 * near(p, [0, -0.036, 0.105], [0.017, 0.013, 0.02]) + 0.6 * near(p, [0.044, -0.026, 0.06], [0.02, 0.016, 0.03])
      + (material === 12 ? 0.22 : 0) + 0.25 * near(p, [0, 0.04, 0.085], [0.05, 0.02, 0.03]) + 0.1 * ease(-0.1, -0.14, p[1]));
    const eyes = near(p, [0.03, -0.006, 0.078], [0.016, 0.0095, 0.02]);
    // (Dark: the nostrils and the openings of the ears.)
    const ear = atEar(p);
    const within = material === 12 ? 0.85 * ease(0.0046, 0.002, fromOpening(ear)) * ease(0.0, -0.004, ear[2]) : 1.3 * near(p, [0.0077, -0.0398, 0.1038], [0.0036, 0.0042, 0.006]);
    const lip = lipsAt(p);
    const rag = ragged(at);
    const hair = material === 0 ? Math.max(beardAt(p, rag), 0.9 * lipAt(p, rag), scalpAt(p, rag), 0.7 * browAt(p)) : 0;
    const arm = ease(-0.22, -0.34, p[1]);
    const palm = arm * ease(0.35, 0.75, -(Math.abs(at[0]) < 0.01 ? 0 : Math.sign(at[0]) * normals[v * 3]) * OUT[0] - normals[v * 3 + 1] * OUT[1]) * ease(-0.68, -0.74, p[1]);
    // (He is browner below the shade of his hat.)
    let tone = mix(mix([1, 1, 1], [0.92, 0.85, 0.78], ease(0.045, 0.005, p[1])), [0.93, 0.68, 0.62], red);

    tone = mix(tone, [0.8, 0.67, 0.66], eyes * 0.6);

    tone = mix(mix(mix(tone, [0.74, 0.67, 0.61], arm), [0.88, 0.76, 0.73], palm * 0.8), [0.62, 0.46, 0.42], 0.6 * (flow ? flow[v * 3 + 1] : 0));

    tone = mix(mix(mix(tone, [0.72, 0.55, 0.62], lip), [0.2, 0.22, 0.25], 0.8 * hair ** 1.5), [0.2, 0.12, 0.12], clamp(within));

    if (material === 10) {
      // (The rims of the lids are pale and pink, pinker in the inner corner; the upper one is in the shade of its lashes.)
      tone = mix(p[1] > 0.001 ? [0.44, 0.4, 0.48] : [0.72, 0.72, 0.92], [0.74, 0.62, 0.8], ease(0.0205, 0.018, p[0]));
    }

    const kept = bounced(open[v], [0.62, 0.42, 0.32]);

    skin.set([...tone.map((c, k) => c * kept[k]), material === 10 ? 1 : 0.25 * lip], v * 4);
  }

  return skin;
}

// Brown hair that has begun to turn grey, more so at the chin and before the ears.
const BROWN = [0.125, 0.069, 0.04];
const AUBURN = [0.21, 0.092, 0.038];
const GREY = [0.5, 0.42, 0.34];

// The style of his hair (hair.js) at a point of the skin.
export function style(point, n, bone, material) {
  if (bone === 5 || bone === 7) {
    // A little hair on his forearms, bleached by the sun, that lies down the arm and round it, away from its inside.
    const way = [bone === 5 ? ARM[0] : -ARM[0], ARM[1], 0];
    const out = [bone === 5 ? OUT[0] : -OUT[0], OUT[1], 0];
    const outer = ease(-0.5, 0.35, dot(n, out));

    return outer > 0.1 && point[1] < 1.12 && point[1] > 0.915 ? {
      density: 0.1 * outer, under: 0, length: 0.017, width: 0.00017, lift: 0.14, hang: 0.05, stray: 0.6, clump: 0, bend: 0.6, flow: along(add(way, mul([0, 0, -1], 0.5)), n),
      light: [0.5, 0.32, 0.18], dark: [0.24, 0.135, 0.075], mean: 0.5, plain: true, deep: 1, skin: [1, 1, 1, 0],
    } : null;
  }

  if (bone !== 3 || (material !== 0 && material !== 11 && material !== 10)) {
    return null;
  }

  const side = point[0] < 0 ? -1 : 1;
  const p = local(point);
  const [x, y, z] = p;
  const rag = ragged(point);
  const turn = noise(point[0] * 45, point[1] * 45 + 9, point[2] * 45);
  // (`full`: how close to the middle of where it grows, 0 to 1. Towards the edge the hairs are finer, shorter and paler.)
  const grown = (how, grey, full = 1) => {
    const brown = mix(BROWN, AUBURN, clamp(0.35 + 0.9 * noise(point[0] * 900, point[1] * 900, point[2] * 900)));

    return {
      under: 0.25 * full, hang: 0.12, stray: 0.35, plain: true, mixed: clamp(grey * (1 + 0.6 * turn)), light: GREY, dark: mul(brown, 1.5 - 0.5 * full), mean: 0.5, skin: [1, 1, 1, 0], ...how,
      deep: (how.deep ?? 0.55) * full + 0.95 * (1 - full), clump: (how.clump ?? 0.3) * full, width: how.width * (0.35 + 0.65 * full), length: how.length * (0.6 + 0.4 * ease(0.1, 0.8, full)), flow: along(how.flow, n),
    };
  };

  if (material === 10 || material === 11) {
    // The lashes: from the edge of each lid forward, away from the eye, the upper ones first a little down, then curling
    // up; longer towards the outer corner, and so close above that they hide the rim of the lid.
    const [, e, f] = eyeAxes(EYE.axis(side), side, EYE.slant);
    const [a, b, c, off] = atEye(point, side);
    const upper = b > 0;

    return c > 0 && (material === 11 || upper) && off < 0.0013 && off > 0.0003 && a > -0.012 && a < 0.0126 ? grown({
      density: upper ? 8 * ease(-0.012, -0.007, a) * ease(0.013, 0.01, a) : 3, length: upper ? 0.0018 + 0.0007 * ease(-0.002, 0.008, a) - 0.0008 * ease(0.0085, 0.0126, a) : 0.0018, width: upper ? 0.0001 : 0.00007, lift: upper ? 2.4 : 1.4, hang: upper ? -1.3 : 0.1,
      clump: 0, stray: 0.25, under: 0, deep: 1, flow: add(mul(f, -1), mul(e, a * 40)), dark: [0.055, 0.034, 0.024],
    }, 0) : null;
  }

  const [beard, lip, scalp, brow] = [beardAt(p, rag), lipAt(p, rag), scalpAt(p, rag), browAt(p)];
  const most = Math.max(beard, lip, scalp, brow);

  if (most < 0.12) {
    return null;
  }

  if (brow === most) {
    // (They rise at its inner end; further out the lower ones run up and the upper ones down, towards its middle line.)
    const [t, over] = alongBrow(p);

    return grown({
      density: 2 * brow, length: 0.009 - 0.0015 * clamp(t), width: 0.00032, lift: 0.22, hang: 0.03, clump: 0.12, stray: 0.35, under: 0.1, deep: 0.85,
      flow: mix([0.5 * side, 0.85, 0], [side, 0.5 - 0.42 * over - 0.85 * ease(0.45, 1, t), -0.35 * clamp(t)], ease(-0.02, 0.3, t)),
    }, 0.12, brow);
  }

  if (lip === most) {
    return grown({ density: 1.9 * lip, length: 0.011 + 0.004 * ease(0.01, 0.025, x), width: 0.00045, lift: 0.26, stray: 0.4, bend: 0.5, flow: [side * (0.22 + 34 * x), -1, 0] }, 0.26, lip);
  }

  if (beard >= scalp) {
    const chin = ease(0.035, 0.012, x) * ease(-0.07, -0.09, y);
    const burn = ease(-0.045, -0.02, y);
    // (Under the lip they stand off, clear of the chin.)
    const tuft = ease(0.016, 0.006, x) * ease(-0.094, -0.082, y);

    return grown({
      density: 1.6 * beard ** 1.1, length: (0.012 + 0.006 * chin) * (1 - 0.45 * burn) * (1 - 0.35 * tuft), width: 0.0005, lift: 0.36 - 0.1 * burn + 0.5 * tuft, hang: 0.16, clump: 0.3, stray: 0.7, bend: 0.8,
      flow: mix([0.12 * side + 0.35 * turn, -1, 0.28 + 0.25 * chin], [0.08 * side + 0.3 * turn, -0.35, 0.95], ease(-0.25, -0.85, n[1]) * ease(-0.09, -0.105, y)),
    }, 0.2 + 0.42 * chin + 0.2 * burn, beard);
  }

  // (Cut short, and shorter and finer still down the nape; above an ear combed back over it, before it straight down.)
  const nape = ease(0.03, -0.075, y);
  const [w, h] = atEar(p);
  const round = ease(0.034, 0.02, Math.abs(w + 0.004)) * ease(0.062, 0.046, h) * ease(-0.03, -0.015, h);

  return grown({
    density: (1 + 0.8 * nape) * scalp ** 1.1, length: 0.021 - 0.0135 * nape - 0.008 * Math.max(0.8 * round, ease(-0.005, 0.02, z)), width: 0.00055 - 0.0002 * nape, lift: 0.16, hang: 0.06, clump: 0.35 - 0.25 * nape, stray: 0.35,
    flow: mix(mix([0, -1, -0.42], [0, -0.75, -0.85], ease(-0.02, 0.02, z)), mix([0, -1, -0.05], [0, -0.16, -1], ease(0.012, 0.032, h)), round),
  }, 0.14 + 0.36 * ease(-0.03, 0.01, z), scalp);
}
