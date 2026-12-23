// The goat of the river crossing: a white goat with short, thick horns, modelled in metres (0.7 m at the withers, more at
// the hips) and facing +z, its feet on the ground at the origin, to the outline and the colours of one in a photograph: a
// long, deep body that hangs low, a rump that slopes to a tail held out behind, a short, steep neck, and a big wedge of a
// head carried low, its ears out to the sides. Under the coat it is sculpted (sculpt.js; the head, the muzzle, the ears
// and the lower legs on finer grids), with knobbly knees, hocks that point back, dewclaws and cloven hooves; its eyes are
// wet balls between pink lids (clay.js), with a bar of a pupil; round the nostrils, on the lips and at the lids the skin is
// bare and pink.
//
// The coat is hair (hair.js), as the wolf's is, but short and sleek: a warm white whose light and dark hairs hardly
// differ, tinted tan along the back, over the withers, on the neck, on the knees and round the tail; longer under the
// belly and behind the thighs, and long in the beard and at the end of the tail.
//
// Bones: as the wolf's (1 body, 2 neck, 3 head, 4 jaw, 5-8 the forelegs, 9-14 the hind legs, 15 the tail). Materials: 0
// coat (and the bare skin of the nose and the lips), 2 hooves, 3 eyes, 4 horns, 5 the beard, 7 the inside of the mouth, 9
// teeth, 10 the rims of the lids, 11 the lids' skin, 12 the inside of the ears.
import { ALMOND, B, C, E, add, ball, cut, details, eyeAxes, eyeball, eyelids, mul, pair } from './clay';
import { createFigure } from './figures';
import { along, createHair, dye, groom } from './hair';
import { cellsOf, openness } from './occlusion';
import { concat, noise, sculpt } from './sculpt';
import { MIRRORS, UNDERCOAT } from './skins';

const TAU = 2 * Math.PI;
// How many wisps the coat has at its finest, for which the widths and densities below are meant.
const WISPS = 90000;
// The head is modelled level and small, round the middle between the eyes (x to the side, y towards the forehead, z
// towards the nose), and carried here, HEAD times as large, its nose down by NOD: directions from its own frame to the
// body's (`tip`) and back (`level`), and places (W and H).
const EYES = [0, 0.795, 0.555];
const HEAD = 1.36;
const NOD = [Math.cos(0.22), Math.sin(0.22)];
const tip = ([x, y, z]) => [x, y * NOD[0] - z * NOD[1], y * NOD[1] + z * NOD[0]];
const level = ([x, y, z]) => [x, y * NOD[0] + z * NOD[1], z * NOD[0] - y * NOD[1]];
const W = (x, y, z) => add(EYES, mul(tip([x, y, z]), HEAD));
const H = ([x, y, z]) => mul(level([x, y - EYES[1], z - EYES[2]]), 1 / HEAD);
const unit = v => mul(v, 1 / Math.hypot(...v));
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

// The eyes look to the side and a little ahead, between heavy lids; the openings slope down towards the nose.
const EYE = { at: s => W(0.0425 * s, 0.0015, 0), radius: 0.0141 * HEAD, axis: s => unit([0.86 * s, 0.05, 0.5]), slant: 0.34 };
const LIDS = {
  outer: 0.0088 * HEAD, inner: 0.0112 * HEAD, upper: 0.0043 * HEAD, lower: 0.0041 * HEAD,
  rows: [[-0.0002, 0.0001, 10], [0.0006, 0.0012, 10], [0.0022, 0.002, 10], [0.0022, 0.002, 11], [0.0042, 0.0022, 11], [0.0072, 0.0016, 11], [0.0098, 0.0008, 11], [0.0122, 0.0004, 11], [0.0146, 0.0004, 11], [0.0172, -0.003, 11]],
};
// The ears, in the head's frame: where they grow, the way they point and the way they open. (They listen each to its own
// side: the right one turned forward, the left one raised.)
const EARS = [[1, [0.93, 0.33, -0.13], [0.3, -0.12, 0.94]], [-1, [0.78, 0.07, 0.5], [-0.35, -0.02, 0.92]]].map(([side, way, front]) => {
  const out = unit(way);
  const open = along(unit(front), out);

  return { side, at: [0.045, 0.012, -0.044], out, open, wide: cross(open, out) };
});

// In the head's frame too: a nostril (a slit that curves from the groove of the lip up and out), and the line where the lips
// meet, seen from the side (y, z), from the corner of the mouth to the front.
const NOSTRIL = [[0.0058, -0.0292, 0.1412], [0.0098, -0.0246, 0.1405], [0.0146, -0.0222, 0.1366], [0.0172, -0.0196, 0.13]];
const MOUTH = [[-0.0425, 0.043], [-0.0482, 0.053], [-0.0512, 0.068], [-0.0524, 0.086], [-0.0522, 0.104], [-0.0508, 0.12], [-0.0498, 0.142]];

const SKELETON = [
  [1, 0, [0, 0.55, 0]], [2, 1, [0, 0.6, 0.31], 0.08], [3, 2, [0, 0.775, 0.415], 0.05], [4, 3, W(0, -0.046, -0.04), 0.012],
  [5, 1, [0.078, 0.46, 0.255], 0.06], [6, 5, [0.07, 0.212, 0.24], 0.025], [7, 1, [-0.078, 0.46, 0.255], 0.06], [8, 7, [-0.07, 0.212, 0.24], 0.025],
  [9, 1, [0.085, 0.63, -0.265], 0.045], [10, 9, [0.093, 0.425, -0.205], 0.05], [13, 10, [0.078, 0.262, -0.34], 0.025],
  [11, 1, [-0.085, 0.63, -0.265], 0.045], [12, 11, [-0.093, 0.425, -0.205], 0.05], [14, 12, [-0.078, 0.262, -0.34], 0.025],
  [15, 1, [0, 0.69, -0.385], 0.03],
];

// The turn (about x, y, z, as the sculptor's shapes take it) that lays a shape's x along `a` and its z along `c`.
const laid = (a, c) => {
  const b = cross(c, a);

  return [Math.atan2(b[2], c[2]), -Math.asin(a[2]), Math.atan2(a[1], a[0])];
};

// A lower leg, from the knee or the hock down: the joint, the cannon with its tendon behind, the fetlock and its
// dewclaws, and two toes, each with its pastern, sloping forward to its hoof.
function foot([x, y, z], [fx, fz], left, right, hock) {
  const under = (t, back = 0) => [x + (fx - x) * t, y + (0.082 - y) * t, z + (fz - z) * t - back];
  const [shin, sinew, behind, ahead] = hock ? [0.0198, 0.0122, 0.0148, 0.031] : [0.0195, 0.0112, 0.0138, 0.022];

  return [
    ...pair(E([x, y, z + (hock ? -0.002 : 0.004)], hock ? [0.0205, 0.034, 0.029] : [0.0245, 0.034, 0.0285], 0.016, left, 0), left, right),
    ...(hock ? pair(E([x, y + 0.015, z - 0.031], [0.012, 0.021, 0.014], 0.014, left, 0), left, right) : []),
    ...pair(C(under(0.02), under(1), [shin, shin * 0.88], 0.014, left, 0), left, right),
    ...pair(C(under(0.08, behind), under(0.94, behind), [sinew, sinew * 0.92], 0.011, left, 0), left, right),
    ...pair(E([fx, 0.081, fz], [0.0205, 0.0215, 0.0215], 0.012, left, 0), left, right),
    ...[-0.0125, 0.0125].flatMap(dx => [
      ...pair(E([fx + dx * 0.95, 0.069, fz - 0.0235], [0.0074, 0.0125, 0.0078], 0.003, left, 2, [0.75, 0, 0]), left, right),
      ...pair(C([fx + dx * 0.7, 0.07, fz + 0.002], [fx + dx, 0.038, fz + ahead], [0.0175, 0.0165], 0.008, left, 0), left, right),
      ...pair(E([fx + dx * 1.02, 0.0135, fz + ahead + 0.002], [0.0128, 0.0195, 0.0285], 0.002, left, 2, [0.62, 0, 0]), left, right),
      ...pair(E([fx + dx * 1.02, 0.008, fz + ahead - 0.008], [0.0125, 0.0135, 0.02], 0.004, left, 2), left, right),
    ]),
    // (Their front is flat and slopes to the toe; they are flat where they stand.)
    ...pair(cut(B([fx, 0.0545, fz + ahead + 0.0605], [0.06, 0.05, 0.03], 0.001, 0.003, left, 2, [-0.66, 0, 0])), left, right),
    ...pair(cut(B([fx, -0.03, fz + ahead], [0.06, 0.03, 0.09], 0.001, 0.0015, left)), left, right),
  ];
}

function sculpted() {
  const body = [
    // The barrel, the hips, the chest; the line of the back, down to the withers in front and to the tail behind; the
    // shoulders, the brisket, the points of the hips and the hollow before them.
    E([0, 0.5, -0.06], [0.156, 0.206, 0.26], 0.08, 1, 0),
    E([0, 0.645, -0.2], [0.11, 0.126, 0.165], 0.07, 1, 0),
    E([0, 0.49, 0.2], [0.116, 0.184, 0.165], 0.08, 1, 0),
    C([0, 0.638, 0.24], [0, 0.704, -0.15], [0.045, 0.06], 0.05, 1, 0),
    C([0, 0.7, -0.2], [0, 0.652, -0.36], [0.064, 0.048], 0.05, 1, 0),
    E([0, 0.66, 0.255], [0.03, 0.03, 0.065], 0.035, 1, 0),
    ...pair(E([0.09, 0.53, 0.235], [0.04, 0.145, 0.082], 0.05, 1, 0, [0.3, 0, 0])),
    E([0, 0.425, 0.275], [0.077, 0.105, 0.082], 0.06, 1, 0),
    ...pair(E([0.082, 0.728, -0.15], [0.026, 0.02, 0.036], 0.035, 1, 0)),
    ...pair(E([0.05, 0.648, -0.385], [0.021, 0.024, 0.018], 0.025, 1, 0)),
    ...pair(cut(E([0.162, 0.655, -0.075], [0.036, 0.05, 0.06], 0.05, 1))),
    // The edge of the thigh; the belly, drawn in beneath the fold of the flank; the hollow behind the shoulder.
    ...pair(cut(E([0.182, 0.54, -0.112], [0.042, 0.11, 0.024], 0.03, 1, 0, [-0.2, 0, 0]))),
    ...pair(cut(B([0.178, 0.318, -0.088], [0.052, 0.082, 0.112], 0.03, 0.006, 1, 0, [0.36, 0.1, 0.16]))),
    ...pair(cut(E([0.17, 0.52, 0.135], [0.036, 0.13, 0.024], 0.035, 1, 0, [0.28, 0, 0]))),
    // The neck: its breast, its crest and its throat.
    E([0, 0.55, 0.35], [0.066, 0.1, 0.088], 0.06, 2, 0),
    C([0, 0.6, 0.35], [0, 0.8, 0.436], [0.056, 0.042], 0.04, 2, 0),
    C([0, 0.565, 0.365], [0, 0.725, 0.448], [0.08, 0.046], 0.05, 2, 0),
    // The forelegs down to the knee: the forearm, its muscle, the elbow.
    ...pair(C([0.078, 0.46, 0.25], [0.07, 0.218, 0.24], [0.052, 0.027], 0.04, 5, 0), 5, 7),
    ...pair(E([0.081, 0.368, 0.24], [0.034, 0.075, 0.046], 0.035, 5, 0), 5, 7),
    ...pair(E([0.08, 0.36, 0.198], [0.02, 0.034, 0.024], 0.03, 5, 0), 5, 7),
    // The hind legs down to the hock: the thigh, its back, the gaskin and the tendon behind it.
    ...pair(C([0.085, 0.63, -0.265], [0.093, 0.43, -0.2], [0.084, 0.058], 0.05, 9, 0), 9, 11),
    ...pair(E([0.072, 0.53, -0.305], [0.052, 0.15, 0.076], 0.05, 9, 0, [-0.1, 0, 0]), 9, 11),
    ...pair(C([0.093, 0.425, -0.205], [0.078, 0.27, -0.338], [0.053, 0.0235], 0.035, 10, 0), 10, 12),
    ...pair(E([0.087, 0.385, -0.258], [0.036, 0.078, 0.05], 0.035, 10, 0, [0.7, 0, 0]), 10, 12),
    ...pair(C([0.081, 0.385, -0.342], [0.078, 0.283, -0.37], [0.016, 0.0118], 0.025, 10, 0), 10, 12),
    // The tail, held out.
    C([0, 0.69, -0.385], [0, 0.692, -0.485], [0.022, 0.011], 0.025, 15, 0),
  ];
  const feet = [...foot([0.07, 0.212, 0.24], [0.069, 0.242], 6, 8, false), ...foot([0.078, 0.262, -0.34], [0.074, -0.336], 13, 14, true)];
  // The head, in its own frame: the skull, the forehead, the rims of the eyes, the wedge of the face and its bridge, the
  // cheeks, the nape, and the hollows for the eyes.
  const head = [
    E([0, -0.006, -0.05], [0.045, 0.05, 0.054], 0.03, 3, 0),
    E([0, 0.015, -0.018], [0.041, 0.0285, 0.046], 0.025, 3, 0),
    ...pair(E([0.0375, 0.011, -0.001], [0.018, 0.0165, 0.024], 0.018, 3, 0)),
    C([0, -0.021, 0.012], [0, -0.033, 0.108], [0.037, 0.0235], 0.03, 3, 0),
    E([0, -0.001, 0.05], [0.018, 0.0145, 0.07], 0.018, 3, 0),
    ...pair(E([0.03, -0.024, 0.032], [0.012, 0.017, 0.036], 0.02, 3, 0)),
    ...pair(E([0.028, -0.06, -0.004], [0.0175, 0.044, 0.05], 0.028, 3, 0)),
    C([0, -0.024, -0.05], [0, -0.026, -0.084], [0.05, 0.043], 0.04, 3, 0),
    ...pair(cut(E([0.044, -0.022, 0.05], [0.0145, 0.0125, 0.034], 0.016, 3))),
    ...pair(cut(E([0.052, -0.013, -0.036], [0.011, 0.016, 0.022], 0.014, 3))),
    ...pair(cut(E([0.0485, 0.0005, 0.001], [0.0165, 0.0095, 0.0145], 0.004, 3))),
  ];
  // The muzzle: its sides, the upper lip, the bare skin of the nose, the nostrils (commas that open to the sides) and the
  // groove that parts the lip.
  const muzzle = [
    C([0, -0.0305, 0.085], [0, -0.0325, 0.113], [0.0238, 0.0212], 0.01, 3, 0),
    ...pair(E([0.0108, -0.0295, 0.1195], [0.0142, 0.0195, 0.0205], 0.012, 3, 0)),
    ...pair(E([0.0088, -0.0405, 0.1215], [0.0132, 0.0102, 0.0172], 0.008, 3, 0)),
    ...pair(E([0.0088, -0.0195, 0.1295], [0.0088, 0.0066, 0.0092], 0.007, 3, 0)),
    ...pair(C([0.0222, -0.0405, 0.046], [0.0206, -0.0442, 0.068], [0.006, 0.0068], 0.008, 3, 0)),
    ...pair(C([0.0206, -0.0442, 0.068], [0.0165, -0.0446, 0.1], [0.0068, 0.0076], 0.008, 3, 0)),
    // The rims of the nostrils, and the skin between them down to the lip; the nostrils, slits that curve up and out.
    ...pair(E([0.0102, -0.0278, 0.1332], [0.0058, 0.0058, 0.0058], 0.004, 3, 0)),
    E([0, -0.0292, 0.1348], [0.0052, 0.0094, 0.0052], 0.005, 3, 0),
    ...NOSTRIL.slice(1).flatMap((b, i) => pair(cut(C(NOSTRIL[i], b, [[0.0026, 0.0034, 0.0027][i], [0.0034, 0.0027, 0.0012][i]], 0.0016, 3)))),
    cut(C([0, -0.032, 0.1432], [0, -0.0475, 0.1402], [0.0005, 0.0008], 0.002, 3)),
    E([0, -0.0482, 0.07], [0.0165, 0.0045, 0.052], 0.002, 3, 7),
  ];
  const jaw = [
    C([0, -0.078, -0.018], [0, -0.0605, 0.094], [0.0265, 0.0136], 0.02, 4, 0),
    E([0, -0.0572, 0.1105], [0.0142, 0.01, 0.0165], 0.01, 4, 0),
    ...pair(C([0.0205, -0.0515, 0.05], [0.0192, -0.0562, 0.07], [0.0052, 0.0062], 0.01, 4, 0)),
    ...pair(C([0.0192, -0.0562, 0.07], [0.0138, -0.0568, 0.102], [0.0062, 0.0064], 0.01, 4, 0)),
    cut(E([0, -0.0465, 0.07], [0.0125, 0.0055, 0.042], 0.002, 4, 7)),
  ];
  const ears = EARS.flatMap(({ side, at: root, out, open }) => {
    const ear = laid(out, open);
    const at = (l, o = 0) => add(root, add(mul(out, l), mul(open, o)));

    return [
      E(at(0.005), [0.0165, 0.0155, 0.0145], 0.012, 3, 0, ear),
      E(at(0.041), [0.041, 0.0178, 0.0096], 0.01, 3, 0, ear),
      E(at(0.069, -0.0015), [0.0245, 0.0106, 0.0054], 0.014, 3, 0, ear),
      cut(E(at(0.042, 0.0076), [0.043, 0.015, 0.0104], 0.003, 3, 12, ear)),
    ].map(shape => pair(shape)[side > 0 ? 0 : 1]);
  });
  // What the beard grows on: a wedge that hangs straight down from the chin, whichever way the head is held.
  const chin = [0, -0.062, 0.084];
  const under = (across, down, ahead) => add(chin, mul(level([across, -down, ahead]), 1 / HEAD));
  const beard = [[0.001, 0.058, 0.02, 0], [0.011, 0.036, 0.006, -0.002], [-0.01, 0.042, 0.004, 0.012], [0.002, 0.03, -0.012, -0.012]].map(([x, long, tip, from]) => (
    C(under(x * 0.8, -0.012, from), under(x * 1.1, long, from * 0.4 + tip), [0.0082, 0.0024], 0.002, 4, 5)));
  const inHead = SKELETON.map(([bone, parent, pivot, wide]) => [bone, parent, H(pivot), wide && wide / HEAD]);
  const carried = (shapes, step) => {
    const mesh = sculpt({ shapes, step, skeleton: inHead });

    for (let v = 0; v < mesh.positions.length; v += 3) {
      mesh.positions.set(W(...mesh.positions.subarray(v, v + 3)), v);
      mesh.normals.set(tip(mesh.normals.subarray(v, v + 3)), v);
    }

    return mesh;
  };
  const extras = [];

  // The front teeth of the lower jaw (a goat has none above).
  [-0.0085, -0.0051, -0.0017, 0.0017, 0.0051, 0.0085].forEach(x => {
    extras.push([ball, { at: W(x, -0.0485, 0.1155 - x * x * 90), scale: [0.0021, 0.0048, 0.0019] }, [4, 9]]);
  });

  const trunk = [sculpt({ shapes: body, step: 0.0115, skeleton: SKELETON }), sculpt({ shapes: feet, step: 0.0052, skeleton: SKELETON })];
  const face = [
    carried(head, 0.0042),
    carried(muzzle, 0.0021),
    carried(jaw, 0.003),
    carried(ears, 0.0028),
    carried(beard, 0.003),
    details(extras),
    ...[1, -1].flatMap(s => [
      horn(s),
      eyeball(EYE.at(s), EYE.radius, EYE.axis(s), s, EYE.slant, 3, 3),
      eyelids(EYE.at(s), EYE.radius, EYE.axis(s), s, EYE.slant, LIDS, 3),
    ]),
  ];

  // How open they are to the light: the trunk and the legs, among all of it; the head, finely, among its own parts and
  // the neck (without the beard, which is thin).
  const [wide, near] = [cellsOf([...trunk, ...face], 0.0125), cellsOf([trunk[0], ...face.filter((_, i) => i !== 4)], 0.0055)];

  // (What is buried in another part, where the two meet, is no darker than the crease. The bare parts keep it as their
  // skin; the eyes and the horns have a skin of their own.)
  const lit = (mesh, cells) => {
    const open = openness(mesh, cells, { reach: 16 }).map(v => Math.max(0.42, v));

    return { ...mesh, open, skin: mesh.skin ?? Float32Array.from({ length: open.length * 4 }, (_, i) => (i % 4 < 3 ? open[i >> 2] : 1)) };
  };

  return concat([
    ...trunk.map(mesh => lit(mesh, wide)),
    ...face.map((mesh, i) => (i === 4 ? mesh : lit(mesh, near))),
  ]);
}

// A horn: from the forehead up, back and out to the side, thicker from front to back than from side to side, with a keel
// in front, and ringed, more so towards its root. Its skin: how far along it is (metres), how far round, and the rings.
function horn(s) {
  const line = [[0.027, 0.046, -0.048], [0.0305, 0.074, -0.058], [0.038, 0.104, -0.078], [0.049, 0.128, -0.106], [0.063, 0.142, -0.14], [0.08, 0.146, -0.176], [0.098, 0.139, -0.212]].map(p => add(EYES, p));
  const spline = u => {
    const k = Math.min(line.length - 2, Math.floor(u * (line.length - 1)));
    const f = u * (line.length - 1) - k;
    const [a, b, c, d] = [-1, 0, 1, 2].map(i => line[Math.min(line.length - 1, Math.max(0, k + i))]);

    return [0, 1, 2].map(i => 0.5 * (2 * b[i] + (c[i] - a[i]) * f + (2 * a[i] - 5 * b[i] + 4 * c[i] - d[i]) * f * f + (3 * b[i] - a[i] - 3 * c[i] + d[i]) * f * f * f));
  };
  const LENGTH = 0.215;
  // The rings: fine ones, and two deeper ones, where a winter was.
  const ring = u => 0.5 + 0.5 * Math.cos((TAU * u * LENGTH) / 0.0032 + 2.2 * Math.sin(u * 23));
  const winter = u => Math.exp(-(((u - 0.34) / 0.012) ** 2)) + 0.35 * Math.exp(-(((u - 0.58) / 0.014) ** 2));

  return wound(260, 20, (u, v) => {
    const p = spline(u);
    const run = unit(add(spline(Math.min(1, u + 0.01)), mul(spline(Math.max(0, u - 0.01)), -1)));
    const side = unit(along([0.93, 0, 0.37], run));
    const front = cross(run, side);
    const a = TAU * v;
    const radius = (0.0182 - 0.0086 * u) * Math.sqrt(1 - u ** 7) + 0.0004;
    const thick = radius * (1 + 0.025 * (ring(u) - 0.5) * (1 - u) - 0.05 * winter(u));
    const keel = 1.14 + 0.1 * Math.max(0, Math.sin(a)) ** 6;
    const at = add(p, add(mul(side, Math.cos(a) * thick * 0.84), mul(front, Math.sin(a) * thick * keel)));

    return [at[0] * s, at[1], at[2]];
  }, [3, 4], (u, v) => [u * LENGTH, v, ring(u), winter(u)]);
}

// A tube of points as a mesh: `at(u, v)` for u of 0 to 1 along it and v of 0 to 1 round it, in m by n steps, each vertex with
// its bone and material (`tag`) and its skin, its faces turned outwards.
function wound(m, n, at, tag, skin) {
  const positions = [];
  const skins = [];
  const indices = [];
  const normals = new Float32Array((m + 1) * (n + 1) * 3);
  const point = k => positions.slice(k * 3, k * 3 + 3);

  for (let i = 0; i <= m; i++) {
    for (let j = 0; j <= n; j++) {
      positions.push(...at(i / m, (j % n) / n));
      skins.push(...skin(i / m, j / n));

      if (i < m && j < n) {
        const k = i * (n + 1) + j;

        indices.push(k, k + 1, k + n + 2, k, k + n + 2, k + n + 1);
      }
    }
  }

  // (Outwards is where the volume within is positive.)
  const from = point(0);
  let volume = 0;

  for (let t = 0; t < indices.length; t += 3) {
    const [a, b, c] = [0, 1, 2].map(k => add(point(indices[t + k]), mul(from, -1)));

    volume += dot(a, cross(b, c));
  }

  if (volume < 0) {
    indices.reverse();
  }

  for (let t = 0; t < indices.length; t += 3) {
    const [a, b, c] = [0, 1, 2].map(k => point(indices[t + k]));
    const face = cross(add(b, mul(a, -1)), add(c, mul(a, -1)));

    [0, 1, 2].forEach(k => {
      // (The last of a ring is its first again.)
      const v = indices[t + k];
      const twin = v % (n + 1) === n ? v - n : v % (n + 1) === 0 ? v + n : v;

      new Set([v, twin]).forEach(w => face.forEach((value, d) => {
        normals[w * 3 + d] += value;
      }));
    });
  }

  for (let v = 0; v < normals.length; v += 3) {
    const [x, y, z] = normals.subarray(v, v + 3);
    const l = Math.hypot(x, y, z);

    normals.set(l > 0 ? [x / l, y / l, z / l] : [0, 1, 0], v);
  }

  return {
    positions: new Float32Array(positions), normals, indices: new Uint16Array(indices), skin: new Float32Array(skins),
    extra: new Float32Array((positions.length / 3) * 4).map((_, i) => [...tag, 0, 1][i % 4]),
  };
}

// --- The coat --------------------------------------------------------------------------------------------------------

const clamp = t => Math.min(1, Math.max(0, t));
const ease = (a, b, x) => {
  const t = clamp((x - a) / (b - a));

  return t * t * (3 - 2 * t);
};
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const blend = (a, b, t) => [0, 1, 2].map(i => a[i] ** (1 - t) * b[i] ** t);

// The colours of its hair, the lightest and the darkest (how much light they must give back to look, in this studio and
// through its tone curve, as they do in the photograph: white hair, more than it gets), and where between them the
// coat is on the whole: white, tan, the dark hair under the root of the tail, and the skin that shows through where hair is thin.
const WHITE = [[3.1, 2.3, 1.45], [2.35, 1.68, 1.03], 0.6];
const TAN = [[2.2, 1.3, 0.66], [0.8, 0.45, 0.2], 0.5];
const DARK = [[0.62, 0.34, 0.17], [0.2, 0.105, 0.05], 0.45];
const PINK = [0.98, 0.55, 0.42];
// A share of one kind of hair among another: the darkest turn first.
const tint = (a, b, t) => [mix(a[0], b[0], t * t), mix(a[1], b[1], Math.min(1, 1.5 * t)), a[2] + (b[2] - a[2]) * t];
// How tan it is over the trunk and the neck: spots [z, y, how far along z, how far along y, how much], as in the photograph.
const TANS = [
  [0.285, 0.675, 0.03, 0.03, 0.55], [0.36, 0.7, 0.09, 0.1, 0.42], [-0.06, 0.755, 0.17, 0.06, 0.62], [0.12, 0.69, 0.13, 0.04, 0.4], [0.04, 0.64, 0.17, 0.05, 0.22], [-0.27, 0.735, 0.1, 0.045, 0.42],
  [-0.41, 0.625, 0.045, 0.075, 0.5], [-0.375, 0.5, 0.03, 0.12, 0.4], [0.2, 0.345, 0.022, 0.045, 0.5], [0.02, 0.385, 0.075, 0.022, 0.28], [0.06, 0.29, 0.06, 0.02, 0.3],
];

function tans(y, z) {
  return clamp(TANS.reduce((sum, [az, ay, rz, ry, much]) => sum + much * Math.exp(-(((z - az) / rz) ** 2) - ((y - ay) / ry) ** 2), 0) * (0.9 + 0.3 * noise(z * 34 + 5, y * 20, 2) + 0.4 * noise(z * 150, y * 60, 4)));
}

// How far a point is from a line through some points (in as many dimensions as they have).
const apart = (p, line) => line.slice(1).reduce((least, b, i) => {
  const a = line[i];
  const run = b.map((v, k) => v - a[k]);
  const t = clamp(run.reduce((sum, v, k) => sum + v * (p[k] - a[k]), 0) / run.reduce((sum, v) => sum + v * v, 0));

  return Math.min(least, Math.hypot(...run.map((v, k) => p[k] - a[k] - v * t)));
}, Infinity);

// The hair of the body, the neck, the legs and the tail: x is the distance from the middle.
function bodyCoat(x, y, z, n, bone, side) {
  if (bone === 15) {
    // The tail: long and tan, and dark under its root.
    const far = ease(-0.39, -0.47, z);

    return {
      density: n[2] < -0.75 ? 0 : 19, under: 0.2, width: 0.0012, lift: 0.17, hang: 0.22 + 0.14 * far, clump: 0.55, length: 0.066 + 0.045 * far, flow: [0.2 * side, -0.05 - 0.5 * ease(0.1, -0.6, n[1]), -1],
      paint: tint(WHITE, tint(TAN, DARK, 0.7 * ease(-0.2, -0.8, n[1]) * (1 - far)), 0.62 - 0.2 * far), pink: 0, deep: 0.9, stray: 0.1, plain: true,
    };
  }

  const leg = bone >= 5 && bone <= 14;
  const fore = bone <= 8;
  // How far up a leg it is: from the knee or the hock to the trunk.
  const up = leg ? ease(fore ? 0.24 : 0.28, 0.42, y) : 1;
  const inner = leg ? ease(0, -0.6, n[0] * side) : 0;
  const behind = ease(-0.2, -0.75, n[2]);
  const neck = !leg && (bone === 2 || z > 0.3) ? 1 : 0;
  const high = clamp((y - 0.32) / 0.4);
  const top = ease(0.7, 0.98, n[1]) * (neck ? 0.4 : 1);
  const under = leg ? 0 : ease(-0.35, -0.85, n[1]);
  const rear = leg ? 0 : ease(-0.12, -0.3, z);
  const front = ease(0.25, 0.8, n[2]);
  // The long hair of the belly, which begins with an edge low on the flank.
  const belly = leg ? 0 : ease(0.425, 0.385, y + 0.02 * noise(z * 30, 1, 8)) * ease(0.14, 0.05, z) * ease(-0.24, -0.18, z);
  let flow = mix(mix([0, -1, -0.28], [0, -0.74, -0.68], ease(0.1, 0.6, high)), [0.2 * side, -0.25, -0.97], ease(0.55, 0.95, n[1]));

  if (neck) {
    flow = mix(mix([0, -0.88, -0.46], [0, -0.7, -0.72], ease(0.3, 0.9, n[1])), [0.1 * side, -1, 0], front);
  }

  flow = mix(mix(flow, [0.1 * side, -0.5, -0.87], under), [0, -1, -0.22], belly * ease(-0.95, -0.7, n[1]));

  if (leg) {
    flow = mix([0, -1, fore ? -0.06 : 0.04], fore ? [0, -1, -0.25] : flow, up);
  }

  // Where the hair of the neck and of the back meet, on the withers, it stands in a whorl.
  const whorl = leg ? 0 : Math.exp(-(((z - 0.285) / 0.02) ** 2) - ((y - 0.668) / 0.022) ** 2);

  // Tan, besides the spots: the front of the knees, the back of the hocks, above the hooves.
  const knee = leg && fore ? 0.85 * ease(0.25, 0.8, n[2]) * ease(0.165, 0.185, y) * ease(0.255, 0.235, y) : 0;
  const hock = leg && !fore ? 0.6 * behind * ease(0.2, 0.24, y) * ease(0.32, 0.28, y) : 0;
  const coronet = leg ? ease(0.062, 0.05, y) : 0;
  const dirt = 0.06 + 0.08 * noise(x * side * 21, y * 21, z * 21);
  const tan = Math.max(leg && !up ? 0 : tans(y, z) * up, knee, hock, 0.35 * coronet) + dirt * (leg ? 1 - 0.4 * up : 0.6);

  return {
    density: 5.4 + 3.4 * (1 - up) + 0.8 * neck + 0.6 * belly + 9 * coronet, under: 0.22, width: 0.001 - 0.0002 * (1 - up) + 0.0003 * belly, lift: 0.07 + 0.03 * top + 0.05 * behind * (leg ? up : 0) + 0.08 * coronet + 0.05 * belly,
    hang: 0.02 + 0.12 * under + 0.12 * belly, clump: 0.36 - 0.2 * (1 - up) + 0.1 * belly + 0.3 * whorl,
    length: 0.0085 + (0.0195 + 0.006 * top + 0.006 * rear) * up + 0.013 * behind * up * (leg && !fore ? 1 : 0) + 0.026 * belly + 0.006 * under + 0.009 * coronet,
    flow, paint: tint(WHITE, TAN, clamp(tan)), pink: 0.35 * inner + 0.25 * under + 0.2 * belly, deep: 0.93 - 0.4 * whorl, stray: 0.09 + 0.08 * belly + 0.3 * whorl, plain: true,
  };
}

// The hair of the head: x is the distance from the middle, y and z are in the head's own frame.
function headCoat(p, x, y, z, n, bone, side, material) {
  // How far along the ear, and across it.
  const { at: root, out, wide } = EARS[side > 0 ? 0 : 1];
  const from = add([x, y, z], mul(root, -1));
  const far = dot(from, out);
  const over = dot(from, wide);
  const ear = x > 0.047 && far > 0.004 ? ease(0.004, 0.018, far) : 0;
  const edge = ease(0.45, 1, Math.hypot((far - 0.042) / 0.041, over / 0.0148));

  if (material === 12) {
    // In the ear: thin pale hair that grows from its edges, over pink skin that is dark in the depth.
    return {
      density: 2.4 + 8 * edge, under: 0, length: 0.017, width: 0.0006, lift: 0.16, hang: 0.02, clump: 0.45, paint: tint(TAN, WHITE, 0.4 + 0.6 * edge), pink: 0, deep: 0.85, stray: 0.2, lobe: edge,
      flow: tip(out.map((v, k) => (k ? 1 : side) * (v - (over > 0 ? 0.3 : -0.3) * wide[k]))), plain: true,
    };
  }

  if (material === 5) {
    // The beard hangs: the hair on what it grows on runs down it, and on past its end.
    return {
      density: n[1] < -0.7 ? 0 : 26, under: 0.15, length: 0.042, width: 0.0012, lift: 0.02, hang: 0.05, clump: 0.75, flow: [0, -1, 0.16], paint: tint(WHITE, TAN, 0.08 + 0.2 * ease(0.62, 0.57, p[1])), pink: 0, deep: 0.88, stray: 0.03, plain: true,
    };
  }

  // How far from the opening of the eye.
  const lid = material === 11;
  const [look, e, f] = eyeAxes(EYE.axis(side), side, EYE.slant);
  const to = add(p, mul(EYE.at(side), -1));
  const [a, b, c] = [e, f, look].map(axis => dot(to, axis));
  const reach = a < 0 ? LIDS.inner : LIDS.outer;
  const gap = (b > 0 ? LIDS.upper : LIDS.lower) * (1 - Math.min(1, Math.abs(a) / reach) ** ALMOND);
  const eye = c > 0 ? Math.hypot(Math.max(0, Math.abs(b) - gap), Math.max(0, Math.abs(a) - reach)) : 1;
  const back = ease(0.03, -0.05, z);
  const cheek = ease(0.02, 0.035, x) * ease(-0.01, -0.04, y);
  // The tuft between the horns, and the hair round their roots.
  const crown = ease(0.022, 0.038, y) * ease(-0.012, -0.035, z) * ease(0.036, 0.022, x);
  let flow = mix([0.35 * side, 0.12, -1], [0.15 * side, -0.5, -0.86], cheek);

  // (Above the eye it runs up and back, below it down and back.)
  flow = mix(flow, b > 0 ? [0.4 * side, 0.8, -0.6] : [0.3 * side, -0.8, -0.5], ease(0.014, 0.002, eye));

  // (Along the mouth it runs with the lips.)
  const mouth = apart([y, z], MOUTH);

  flow = mix(flow, [0.12 * side, z > 0.09 ? 0 : 0.2, -1], z > 0.04 ? ease(0.012, 0.004, mouth) : 0);

  let length = 0.0072 + 0.0055 * back + 0.004 * cheek + 0.012 * crown;
  let width = 0.0007 + 0.0002 * back;
  let density = 13 - 3 * back;
  let lift = 0.1 + 0.1 * crown;

  // (Short round the eyes, on the muzzle and by the lips, which it must not cover.)
  length *= (0.45 + 0.55 * ease(0, 0.014, eye)) * (1 - 0.35 * ease(0.08, 0.12, z)) * (0.4 + 0.6 * Math.max(ease(0.002, 0.013, mouth), ease(0.07, 0.055, z)));

  if (ear) {
    flow = mix(flow, out.map((v, k) => (k ? v : v * side)), ear);
    length = 0.0085;
    width = 0.0007;
    density = 12;
    lift = 0.12;
  }

  // Bare: the lips (and what the lids lie over), and thin round the eyes and on the muzzle.
  const lips = z > 0.03 && (bone === 4 ? n[1] > 0.45 : n[1] < -0.8);
  // (More of it towards the inner corner, and above the eye.)
  const round = eye * (1 - 0.35 * ease(0, -0.012, a) - 0.15 * ease(0, 0.006, b));
  // (The bare skin of the nose is little more than the rims of the nostrils and the groove between them.)
  const slit = z > 0.12 ? apart([x, y, z], NOSTRIL) : 1;
  const groove = z > 0.12 && y < -0.027 && y > -0.0512 && bone === 3 ? Math.max(0, x - 0.0012 - 0.1 * (y + 0.05)) : 1;
  const nose = Math.min(slit, groove + 0.002);
  const bare = round < (lid ? 0.0046 : 0.009) || lips || nose < 0.0042 || (z > 0.045 && mouth < 0.0024);
  // How moist it is and how dark: the lids at the eye, the lips where they meet, the rims of the nostrils and their inside.
  const seam = z > 0.042 ? ease(0.0026, 0.0009, mouth) : 0;
  const moist = Math.max(ease(0.004, 0.001, round), ease(0.0058, 0.0034, nose), seam);
  const dim = Math.max(ease(0.0036, 0.002, slit), 0.75 * seam);
  const thin = Math.max(ease(0.015, 0.003, round), 0.4 * ease(0.095, 0.125, z), 0.9 * ease(0.011, 0.005, nose));

  return {
    density: bare ? 0 : density * (1 - 0.45 * thin), under: 0.26, length, width, lift, hang: 0, clump: 0.3 + 0.1 * back, flow: tip(flow),
    paint: tint(WHITE, TAN, 0.2 + 0.14 * noise(p[0] * 40, p[1] * 40, p[2] * 40) + 0.12 * back), pink: 0.2 + 0.75 * thin, deep: 0.94, stray: 0.1, plain: true, moist, dim,
  };
}

// The style of the coat (hair.js) at a point of the skin.
function style(p, n, bone, material) {
  if (material !== 0 && material !== 5 && material !== 11 && material !== 12) {
    return null;
  }

  const side = p[0] < 0 ? -1 : 1;
  const head = bone === 3 || bone === 4;
  const [, y, z] = head ? H(p) : p;
  const s = head ? headCoat(p, Math.abs(p[0]) / HEAD, y, z, level(n), bone, side, material) : bodyCoat(Math.abs(p[0]), p[1], p[2], n, bone, side);
  const fold = noise(p[0] * 15 + 3, p[1] * 15, p[2] * 11);
  // The locks turn a little together, in waves.
  const wander = (0.45 * noise(p[0] * 12 + 7, p[1] * 12, p[2] * 12) + 0.35 * noise(p[0] * 32, p[1] * 32 + 5, p[2] * 32)) * ease(0.01, 0.028, s.length);

  s.flow = along(s.flow, n);
  s.flow = along(s.flow.map((v, k) => v + wander * (n[(k + 1) % 3] * s.flow[(k + 2) % 3] - n[(k + 2) % 3] * s.flow[(k + 1) % 3])), n);

  // What faces the sky gets more light than the colours were made for, and what faces the ground less.
  const even = (3.05 / (2.8 + 2.05 * n[1] + 0.55 * n[1] * n[1])) ** 0.6;
  const [light, dark, mean] = s.paint;

  s.light = light.map(v => v * even * (1 + 0.05 * fold));
  s.dark = dark.map(v => v * even * (1 + 0.05 * fold));
  s.mean = mean + 0.05 * fold;
  s.lift *= 1 + 0.35 * fold;

  // The skin beneath: the coat on the whole, pink where the hair is thin; bare, the lips.
  const below = mix(blend(s.dark, s.light, s.mean).map(v => v * (0.72 + 0.2 * ease(0.03, 0.012, s.length))), PINK, s.pink);

  s.skin = [...below, Math.log(s.light[1] / s.dark[1])];

  if (s.moist > 0) {
    const wet = mix([0.78, 0.4, 0.27], [0.1, 0.04, 0.028], s.dim);

    s.skin = [...mix(below, wet, s.moist), s.skin[3] * (1 - s.moist) - s.moist];
  }

  if (material === 12) {
    s.skin = [...mix([0.11, 0.055, 0.038], [0.95, 0.56, 0.42], s.lobe), 0.4];
  }

  return s;
}

const SKIN = `${UNDERCOAT}${MIRRORS}
// How bare the skin is here, and moist: the nose, the lips, the lids (the style's fourth number, below nought).
float bareness() {
  return vMaterial == 0 || vMaterial == 11 ? smoothstep(0.0, 1.0, -vSkin.w) : 0.0;
}

void dress(inout vec3 n, inout vec4 colour, inout vec4 surface, inout vec2 detailed, inout float relief, inout float ao) {
  if (vMaterial == 0 || vMaterial == 5 || vMaterial == 11 || vMaterial == 12) {
    float bare = bareness();

    // (At its edges none of the colour of what it borders on.)
    colour = uColor[vMaterial];
    surface = uSurface[vMaterial];

    vec3 under = colour.rgb * vSkin.rgb;

    undercoat(colour, detailed, relief);

    // The bare skin of the nose, the lips and the lids: pink, in pebbles, blotched with grey.
    if (bare > 0.0) {
      float pebbles = noise3(vLocal * 800.0) * (1.0 - smoothstep(0.12, 0.4, length(fwidth(vLocal)) * 800.0));
      float blotch = noise3(vLocal * 95.0 + 3.0);

      under *= mix(vec3(1.0), vec3(0.55, 0.52, 0.52), smoothstep(0.55, 0.8, blotch)) * mix(0.75, 1.2, noise3(vLocal * 190.0)) * (0.8 + 0.4 * pebbles);
      colour.rgb = mix(colour.rgb, under, bare);
      surface.x = mix(surface.x, 0.5, bare);
      detailed.x = mix(detailed.x, pebbles, bare);
      relief = mix(relief, 0.0004, bare);
    }
  } else if (vMaterial == 3 && uSurface[3].x > 0.9) {
    // The eye, shut: the skin of the lids over the ball, and the line of the lashes where they meet.
    float line = abs(vSkin.y + 0.34 - 0.3 * vSkin.x * vSkin.x);

    colour.rgb *= mix(vec3(0.12, 0.07, 0.05), vec3(1.0), smoothstep(0.03, 0.1, line)) * (0.8 + 0.4 * noise3(vLocal * vec3(300.0, 900.0, 300.0)));
  } else if (vMaterial == 3) {
    // The eye: amber, its fibres running to the bar of the pupil, darker towards its edge; round it the ball is brown. Lit
    // from above through the cornea, so brightest in its lower half, and in the shade of the lid at its top.
    vec2 e = vSkin.xy;
    float r = length(e / vec2(1.0, 0.9));
    vec2 q = max(abs(e) - vec2(0.31, 0.06), 0.0);
    float bar = length(q) - 0.105;
    float a = atan(e.y, e.x);
    float fibres = noise3(vec3(cos(a) * 8.0, sin(a) * 8.0, r * 3.0)) * 0.6 + noise3(vec3(cos(a) * 21.0, sin(a) * 21.0, r * 6.0)) * 0.4;
    vec3 iris = mix(vec3(0.05, 0.024, 0.01), vec3(0.25, 0.125, 0.045), smoothstep(0.0, 0.3, bar) * (0.5 + 0.85 * fibres));

    iris *= (1.0 - 0.85 * smoothstep(0.6, 0.76, r)) * mix(1.5, 0.22, smoothstep(-0.25, 0.46, e.y));
    iris *= smoothstep(-0.012, 0.03, bar);
    colour.rgb *= mix(iris, vec3(0.05, 0.026, 0.018), smoothstep(0.72, 0.8, r)) + vec3(0.003, 0.004, 0.007);
  } else if (vMaterial == 4) {
    // The horns: pale tan and mottled with brown, in fine worn ridges across them, broken here and there and brown in their
    // grooves, with a dark ring for each winter; smooth and the colour of honey towards the tip.
    vec2 round = vec2(cos(vSkin.y * 6.2832), sin(vSkin.y * 6.2832));
    float worn = noise3(vec3(vSkin.x * 90.0, round * 3.5));
    float speck = noise3(vec3(vSkin.x * 520.0, round * 10.0)) * 0.6 + noise3(vec3(vSkin.x * 900.0, round * 26.0)) * 0.4;
    float patches = noise3(vec3(vSkin.x * 38.0, round * 2.2 + 7.0));
    float tip = smoothstep(0.07, 0.17, vSkin.x + 0.03 * (patches - 0.5));
    float far = smoothstep(0.0005, 0.0018, length(fwidth(vLocal)));
    float groove = mix((1.0 - vSkin.z) * smoothstep(0.2, 0.55, worn), 0.35, far) * (1.0 - tip);
    float stain = smoothstep(0.46, 0.66, speck * 0.62 + patches * 0.38) * (1.0 - tip);

    colour.rgb *= mix(vec3(1.2, 1.16, 1.08), vec3(1.2, 0.93, 0.58), tip) * (0.72 + 0.5 * patches) * mix(vec3(1.0), vec3(0.45, 0.35, 0.27), groove * 0.75)
      * mix(vec3(1.0), vec3(0.55, 0.42, 0.32), smoothstep(0.45, 1.0, abs(round.y) + 0.35 * (speck - 0.5)) * (0.8 - 0.45 * tip))
      * mix(vec3(1.0), vec3(0.4, 0.29, 0.21), stain * 0.75) * mix(vec3(1.0), vec3(0.36, 0.27, 0.21), min(1.0, vSkin.w) * 0.85) * min(1.0, 0.5 + 16.0 * vSkin.x);
    detailed.x = (vSkin.z * 0.7 * (1.0 - far) + stain * -0.4) * (1.0 - tip) + speck * 0.3;
    relief = 0.0008;
  } else if (vMaterial == 2) {
    // The hooves: horn in rings of growth, golden above and dark and stained where they stand; the dewclaws brown.
    float rings = noise3(vec3(vLocal.x * 30.0, vLocal.y * 420.0, vLocal.z * 30.0));
    float stain = noise3(vLocal * vec3(260.0, 90.0, 260.0));
    float clean = smoothstep(0.007, 0.021, vLocal.y + 0.016 * (stain - 0.5)) * (vLocal.y > 0.05 ? 0.35 + 0.4 * stain : 1.0);

    colour.rgb *= min(1.0, vSkin.b) * (0.75 + 0.5 * rings) * mix(vec3(0.3, 0.26, 0.22), vec3(1.25, 1.2, 1.08), clean);
    detailed.x = rings;
    relief = 0.0004;
  } else if (vMaterial == 7) {
    colour.rgb *= 0.35;
  } else if (vMaterial == 10) {
    // The rims of the lids.
    colour.rgb *= min(1.0, vSkin.b);
  }
}

// What its wet eyes mirror, and its nose, its lips and the rims of the lids a little.
vec3 finish(vec3 n, vec3 v, float shadow) {
  float wet = vMaterial == 3 || vMaterial == 10 ? 1.0 : bareness() * min(1.0, vSkin.b * 1.6);

  if (wet < 0.01 || (vMaterial == 3 && uSurface[3].x > 0.9)) {
    return vec3(0.0);
  }

  float eye = vMaterial == 3 ? 1.0 : 0.0;
  vec4 m = mirrors(n, v, eye);
  vec3 sky = irradiance(vec3(0.0, 1.0, 0.0)) / PI * vec3(0.75, 0.95, 1.3);

  m.x *= 1.0 - 0.85 * eye * smoothstep(0.15, 0.45, vSkin.y);
  return wet * (sky * m.x * mix(0.003 + 0.04 * m.w, 0.018 + 0.8 * m.w, eye) + vec3(1.0, 0.98, 0.95) * (m.y * mix(0.02, 2.0, eye) + m.z * mix(0.012, 1.7, eye)));
}
`;

export const GOAT = {
  neck: 2,
  head: 3,
  jaw: 4,
  tail: 15,
  // How its neck and its head reach (metres; [y, z]): the root of the neck, the poll from there, the mouth from the poll.
  root: SKELETON[1][2].slice(1),
  poll: add(SKELETON[2][2], mul(SKELETON[1][2], -1)).slice(1),
  mouth: add(W(0, -0.047, 0.135), mul(SKELETON[2][2], -1)).slice(1),
  create(engine, wisps = WISPS) {
    const mesh = dye(sculpted(), style);
    const hair = createHair(engine, groom(mesh, style, wisps, 9), WISPS);
    const figure = createFigure(engine, mesh, { skin: SKIN, coat: true, hair });

    figure.skeleton(SKELETON);
    figure.hair = hair;

    return figure;
  },
  // Its materials, by day and by night; and its eyes shut.
  dress(figure, dark, shut = false) {
    const light = dark ? 0.85 : 1;
    const even = [light, light, light];

    figure.hair.dim(light);
    [0, 5, 11, 12].forEach(material => figure.material(material, { color: even, roughness: 1 }));
    figure.material(2, { color: [0.62, 0.36, 0.15], roughness: 0.6 });
    figure.material(3, shut ? { color: [1.5 * light, 0.95 * light, 0.66 * light], roughness: 1 } : { color: even, roughness: 0.5, glow: dark ? 0.12 : 0 });
    figure.material(4, { color: [1.02 * light, 0.63 * light, 0.35 * light], roughness: 0.42 });
    figure.material(7, { color: [0.2, 0.05, 0.06], roughness: 0.6 });
    figure.material(9, { color: [0.7, 0.62, 0.42], roughness: 0.4 });
    figure.material(10, { color: [0.3 * light, 0.13 * light, 0.1 * light], roughness: 0.5 });
  },
};
