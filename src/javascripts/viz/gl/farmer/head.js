// The farmer's head, bare: the skull, the face, the ears, the eyes between their lids, and how his skin and his hair are at
// each point of it: a man in his fifties who works outdoors, with a full beard that has begun to turn grey.
import { C, E, add, after, cross, cut, dot, ease, eyeAxes, eyeball, eyelids, clamp, lerp as mix, mul, pair, unit } from '../clay';
import { onto, trim } from '../cloth';
import { along } from '../hair';
import { bounced, cellsOf, openness, spread } from '../occlusion';
import { noise, sculpt } from '../sculpt';
import { ARM, EYE, EYES, OUT, SKELETON, laid } from './bones';

// The head is modelled round the point between the eyes, level with them and above the ears' openings (x to the side, y up,
// z towards the nose), and stands at EYES.
const LIDS = {
  outer: 0.0142, inner: 0.0152, upper: 0.0036, lower: 0.0043,
  rows: [[-0.0004, 0.0001, 10], [0.0003, 0.0009, 10], [0.0011, 0.0014, 10], [0.0011, 0.0014, 11], [0.0026, 0.0016, 11], [0.0043, 0.0014, 11], [0.0062, 0.0012, 11], [0.0082, 0.001, 11]],
  // How far each row is laid on the face, and how deep in it.
  laid: [[0], [0], [0], [0], [0.3, 0.0002], [0.75, 0.0001], [1, 0.0001], [1, -0.0012]],
};

function headShapes() {
  const eye = [0.0318, 0, 0.0655];

  return [
    // The skull: the vault, the forehead, the temples' hollows; the block of the face, the cheekbones and their arches.
    E([0, 0.028, -0.02], [0.0735, 0.081, 0.093], 0.02, 3, 0),
    E([0, 0.036, 0.03], [0.058, 0.05, 0.053], 0.025, 3, 0),
    E([0, -0.022, 0.026], [0.052, 0.052, 0.052], 0.02, 3, 0),
    ...pair(E([0.0445, -0.0165, 0.052], [0.0175, 0.0108, 0.0205], 0.016, 3, 0, [0, 0.6, 0.12])),
    ...pair(C([0.055, -0.012, 0.038], [0.0632, -0.004, -0.002], [0.006, 0.0052], 0.014, 3, 0)),
    ...pair(cut(E([0.077, 0.013, 0.045], [0.0145, 0.026, 0.026], 0.02, 3))),
    // The brow: its ridge over each eye, and between them.
    ...pair(E([0.0285, 0.0182, 0.0725], [0.0215, 0.0068, 0.0105], 0.012, 3, 0, [0, 0.42, -0.02])),
    E([0, 0.0165, 0.0775], [0.0125, 0.0105, 0.0088], 0.012, 3, 0),
    // The jaw: from the ear down to its angle, forward to the chin; the floor of the mouth; the chin.
    ...pair(C([0.0555, -0.018, -0.008], [0.0455, -0.07, 0.004], [0.009, 0.0102], 0.018, 3, 0)),
    ...pair(C([0.0448, -0.073, 0.006], [0.0145, -0.1025, 0.07], [0.0102, 0.0102], 0.014, 3, 0)),
    E([0, -0.066, 0.04], [0.0375, 0.0355, 0.042], 0.02, 3, 0),
    E([0, -0.1005, 0.0795], [0.0165, 0.0115, 0.0118], 0.012, 3, 0),
    // The flesh of the cheeks, and what fills the lips from behind.
    ...pair(E([0.0345, -0.0395, 0.053], [0.02, 0.0245, 0.0205], 0.018, 3, 0)),
    E([0, -0.0575, 0.0755], [0.0255, 0.0185, 0.0183], 0.014, 3, 0),
    // The sockets, and in them the lids over the balls, opened again; the fold of skin over each, and what lies below.
    ...pair(cut(E([0.0315, -0.0005, 0.083], [0.0185, 0.0122, 0.0135], 0.01, 3))),
    ...pair(cut(E([0.0145, 0.002, 0.0845], [0.0062, 0.0105, 0.0085], 0.008, 3))),
    ...pair(after(E(eye, [0.0138, 0.0135, 0.0135], 0.004, 3, 0))),
    ...pair(after(E([0.0332, 0.0122, 0.0722], [0.0175, 0.0046, 0.0084], 0.005, 3, 0, [0.25, 0.42, -0.05]))),
    ...pair(after(E([0.0318, -0.0122, 0.0732], [0.0138, 0.0042, 0.005], 0.007, 3, 0, [-0.3, 0.32, 0.1]))),
    ...pair({ ...cut(E([eye[0] + 0.0002, eye[1] + 0.0002, eye[2] + 0.0115], [0.0158, 0.006, 0.0115], 0.001, 3)), layer: 3 }),
    // The nose: its bridge and sides, the ball of its tip, its wings, the skin between the nostrils; the nostrils.
    C([0, 0.0085, 0.0795], [0, -0.0265, 0.0985], [0.0062, 0.0076], 0.01, 3, 0),
    ...pair(C([0.0055, -0.002, 0.0775], [0.01, -0.0335, 0.0905], [0.006, 0.0082], 0.011, 3, 0)),
    E([0, -0.0335, 0.1045], [0.0095, 0.0088, 0.0098], 0.008, 3, 0),
    ...pair(E([0.0042, -0.0345, 0.1055], [0.006, 0.0066, 0.007], 0.005, 3, 0)),
    ...pair(after(E([0.0126, -0.0372, 0.0925], [0.0053, 0.0068, 0.0095], 0.004, 3, 0, [0.15, -0.25, 0.2]))),
    after(C([0, -0.0395, 0.1045], [0, -0.0445, 0.0915], [0.0036, 0.0042], 0.004, 3, 0)),
    ...pair({ ...cut(E([0.007, -0.0432, 0.0975], [0.003, 0.0042, 0.0058], 0.0025, 3, 0, [0.35, -0.35, 0])), layer: 3 }),
    // The groove from the nose down, the lips and the line between them, the hollow over the chin.
    cut(C([0, -0.046, 0.1015], [0, -0.0555, 0.1005], [0.0032, 0.0034], 0.006, 3)),
    ...pair(after(C([0.0025, -0.0578, 0.0942], [0.0225, -0.0637, 0.0802], [0.0042, 0.002], 0.005, 3, 0))),
    ...pair(after(C([0.0, -0.0698, 0.0918], [0.0205, -0.0662, 0.0802], [0.0048, 0.0022], 0.005, 3, 0))),
    ...pair({ ...cut(C([0, -0.0645, 0.1], [0.0255, -0.0652, 0.0832], [0.001, 0.0008], 0.0025, 3)), layer: 3 }),
    cut(E([0, -0.083, 0.0985], [0.0165, 0.0045, 0.0085], 0.01, 3)),
    // The fold from the wing of the nose to the corner of the mouth.
    ...pair(cut(C([0.0185, -0.037, 0.0975], [0.031, -0.0635, 0.0812], [0.0014, 0.0026], 0.011, 3))),
    // The neck, its muscles from behind the ears to the collarbones, and the throat.
    C([0, -0.235, -0.047], [0, -0.075, -0.016], [0.056, 0.05], 0.02, 3, 0),
    ...pair(C([0.05, -0.045, -0.03], [0.014, -0.212, 0.008], [0.0105, 0.0095], 0.014, 3, 0)),
    E([0, -0.142, 0.0215], [0.0085, 0.013, 0.0105], 0.016, 3, 0),
    ...pair(C([0.034, -0.1, -0.055], [0.07, -0.24, -0.046], [0.021, 0.024], 0.03, 3, 0)),
  ];
}

// An ear, in its own frame (w back, h up, n out): the plate, the rim that curls round it, the ridge within, the hollow, the
// flap before the opening and the lobe.
function earShapes(s) {
  const at = [0.0715, -0.0145, -0.0135];
  const up = unit([0.08, 0.965, -0.24]);
  const out = along(unit([0.9, 0, 0.42]), up);
  const back = cross(up, out);
  const turn = laid(back, out);
  const p = (w, h, n) => add(at, add(mul(back, w), add(mul(up, h), mul(out, n))));
  const chain = (points, radii, k) => points.slice(1).map((b, i) => C(p(...points[i]), p(...b), [radii[i], radii[i + 1]], k, 3, 12));

  return [
    E(p(0.001, 0.002, -0.0005), [0.0145, 0.027, 0.0026], 0.003, 3, 12, turn),
    E(p(-0.005, -0.001, -0.008), [0.0105, 0.021, 0.0085], 0.006, 3, 12, turn),
    ...chain([[-0.0095, -0.001, 0.0005], [-0.0125, 0.012, 0.0025], [-0.0088, 0.0245, 0.0035], [0.001, 0.0305, 0.004], [0.0118, 0.0255, 0.004], [0.0168, 0.0115, 0.0035], [0.0152, -0.0035, 0.003], [0.0098, -0.0165, 0.002], [0.0035, -0.0245, 0.001]],
      [0.0018, 0.0024, 0.0027, 0.0028, 0.0029, 0.0028, 0.0025, 0.0023, 0.0026], 0.0022),
    ...chain([[0.0005, 0.0195, 0.0005], [0.0068, 0.012, 0.0016], [0.0086, 0, 0.002], [0.0062, -0.0095, 0.0018], [0.0015, -0.0145, 0.002]], [0.0022, 0.0027, 0.0028, 0.0026, 0.0024], 0.003),
    E(p(-0.001, -0.0255, 0.0), [0.0074, 0.008, 0.0034], 0.005, 3, 12, turn),
    E(p(-0.0125, -0.0065, 0.0005), [0.0034, 0.0046, 0.0038], 0.003, 3, 12, turn),
    cut(E(p(-0.0005, -0.0015, 0.0035), [0.0068, 0.0102, 0.0055], 0.003, 3, 12, turn)),
    cut(E(p(-0.0068, -0.0065, 0.0), [0.003, 0.0034, 0.0066], 0.002, 3, 12, turn)),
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
  // (The face is finer than the back of the head; they meet before the ears, on the same surface.)
  const [skull, back] = [0.0024, 0.005].map(step => carried(sculpt({ shapes: headShapes(), step, skeleton: SKELETON })));
  const lay = (p, row) => {
    const [share, off] = LIDS.laid[row];

    return share ? mix(p, onto(skull.field, p, off), share) : p;
  };

  // (The foot of his neck stays with his chest when he bows or turns his head.)
  [skull, back].forEach(({ positions, extra }) => {
    for (let v = 0; v < positions.length / 3; v++) {
      const still = ease(1.555, 1.455, positions[v * 3 + 1]);

      if (still > 0) {
        extra[v * 4] = 3 + 16 * 2;
        extra[v * 4 + 2] = still;
      }
    }
  });

  const parts = [
    trim(skull, ([, y, z]) => z > 0.018 && y > 1.51),
    // (Below the collar only what is inside it and what the open shirt shows.)
    trim(back, ([x, y, z]) => (z < 0.0195 || y < 1.512) && (y > 1.476 || (y > 1.39 && (Math.hypot(x / 0.066, (z + 0.036) / 0.064) < 1 || (z > -0.04 && Math.abs(x) < 0.07))))),
    ...[1, -1].map(s => ({ ...carried(sculpt({ shapes: earShapes(s), step: 0.0018, skeleton: SKELETON })), off: 0.0001 })),
    ...[1, -1].flatMap(s => [
      eyeball(EYE.at(s), EYE.radius, EYE.axis(s), s, EYE.slant, 3, 3),
      eyelids(EYE.at(s), EYE.radius, EYE.axis(s), s, EYE.slant, LIDS, 3, lay),
    ]),
  ];
  const cells = cellsOf([...parts, ...over], 0.0036);

  const isEye = mesh => mesh.extra[1] === 3;

  return {
    field: skull.field,
    meshes: parts.filter(mesh => !isEye(mesh)).map(mesh => {
      const open = spread(openness(mesh, cells, { reach: 14 }).map(v => Math.max(0.3, v)), mesh.indices);

      return { ...mesh, open, skin: complexion(mesh, open) };
    }),
    eyes: parts.filter(isEye),
  };
}

// --- The skin and the hair -------------------------------------------------------------------------------------------

const near = (p, [x, y, z], [rx, ry, rz]) => Math.exp(-(((p[0] - x) / rx) ** 2) - ((p[1] - y) / ry) ** 2 - ((p[2] - z) / rz) ** 2);

// The lips: how far a point of the face (x from the middle) is inside them, up to 1.
const lipsAt = ([x, y, z]) => {
  const w = x / 0.0245;

  if (z < 0.074 || w >= 1) {
    return 0;
  }

  const top = -0.0645 + (0.0082 - 0.002 * Math.exp(-((x / 0.0035) ** 2))) * (1 - w * w);
  const bottom = -0.0648 - 0.0092 * (1 - w * w);

  return ease(0.0009, -0.0009, Math.max(y - top, bottom - y));
};

// Where hair grows on the head (each of 0 to 1), its edges ragged: the beard up to the sideburns and down to the throat, the
// moustache, the hair below the hat, the brows.
const beardAt = ([x, y, z], rag) => {
  const cheek = -0.034 - 0.03 * ease(0.018, 0.074, z) + 0.05 * ease(0.022, 0.012, z);
  const throat = -0.08 - 0.046 * ease(-0.02, 0.04, z);
  const under = z > 0.074 ? ease(0.017, 0.0215, x) + ease(-0.0755, -0.0795, y) + 0.8 * ease(0.0065, 0.003, x) * ease(-0.0735, -0.076, y) : 1;

  return ease(0.004, -0.004, y - cheek + rag * 0.006) * ease(-0.006, 0.006, y - throat + rag * 0.007) * ease(-0.008, 0.002, z + rag * 0.004) * Math.min(1, under) * (1 - lipsAt([x, y, z]));
};
const lipAt = ([x, y, z], rag) => (z < 0.072 ? 0 : ease(0.0015, -0.0015, y + 0.0462 + 0.34 * x + rag * 0.002) * ease(-0.067, -0.0635, y + 0.1 * x) * ease(0.034, 0.029, x) * (1 - 0.9 * lipsAt([x, y, z])));
const scalpAt = ([x, y, z], rag) => ease(-0.074, -0.066, y + 0.35 * Math.max(0, x - 0.03) + rag * 0.004) * ease(0.03, 0.022, z - 0.28 * Math.max(0, y - 0.012) + rag * 0.004)
  * Math.max(ease(-0.012, -0.022, z), ease(-0.008, 0.002, y + rag * 0.003)) * ease(0.085, 0.07, y);
const browAt = ([x, y, z]) => {
  // Along the ridge over the eye, thick at its inner end, thin at its outer, with a bend past its middle.
  const t = (x - 0.011) / 0.037;
  const line = 0.0172 + 0.0056 * Math.sin(Math.PI * Math.min(1, Math.max(0, t) * 0.78)) - 0.0035 * ease(0.62, 1, t);

  return z < 0.04 ? 0 : ease(-0.04, 0.05, t) * ease(1.03, 0.9, t) * Math.exp(-(((y - line) / (0.0038 - 0.0018 * clamp(t))) ** 4));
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
      + (material === 12 ? 0.55 : 0) + 0.25 * near(p, [0, 0.04, 0.085], [0.05, 0.02, 0.03]) + 0.4 * ease(-0.1, -0.14, p[1]));
    const eyes = near(p, [0.03, -0.006, 0.078], [0.016, 0.0095, 0.02]);
    const lip = lipsAt(p);
    const rag = ragged(at);
    const hair = material === 0 ? Math.max(beardAt(p, rag), 0.9 * lipAt(p, rag), scalpAt(p, rag), 0.7 * browAt(p)) : 0;
    const arm = ease(-0.22, -0.34, p[1]);
    const palm = arm * ease(0.35, 0.75, -(Math.abs(at[0]) < 0.01 ? 0 : Math.sign(at[0]) * normals[v * 3]) * OUT[0] - normals[v * 3 + 1] * OUT[1]) * ease(-0.68, -0.74, p[1]);
    let tone = mix(mix([1, 1, 1], [0.98, 0.74, 0.7], red), [0.84, 0.7, 0.7], eyes * 0.6);

    tone = mix(mix(mix(tone, [0.62, 0.52, 0.47], arm), [0.78, 0.68, 0.66], palm * 0.8), [0.54, 0.38, 0.34], 0.6 * (flow ? flow[v * 3 + 1] : 0));

    tone = mix(mix(tone, [0.72, 0.55, 0.55], lip), [0.2, 0.23, 0.26], 0.85 * hair);

    if (material === 10) {
      // (The rims of the lids are pale and pink; the upper one is in the shade of its lashes.)
      tone = p[1] > 0 ? [0.6, 0.45, 0.44] : [0.84, 0.66, 0.65];
    }

    const kept = bounced(open[v], [0.62, 0.42, 0.32]);

    skin.set([...tone.map((c, k) => c * kept[k]), material === 10 ? 1 : 0.25 * lip], v * 4);
  }

  return skin;
}

// Brown hair that has begun to turn grey, more so at the chin and before the ears.
const BROWN = [[0.26, 0.15, 0.09], [0.075, 0.045, 0.03], 0.45];
const GREY = [[0.5, 0.42, 0.35], [0.22, 0.18, 0.145], 0.5];

// The style of his hair (hair.js) at a point of the skin.
export function style(point, n, bone, material) {
  if (bone === 5 || bone === 7) {
    // A little hair on his forearms, bleached by the sun, that lies down the arm and round it, away from its inside.
    const way = [bone === 5 ? ARM[0] : -ARM[0], ARM[1], 0];
    const out = [bone === 5 ? OUT[0] : -OUT[0], OUT[1], 0];
    const outer = ease(-0.5, 0.35, dot(n, out));

    return outer > 0.1 && point[1] < 1.12 && point[1] > 0.915 ? {
      density: 0.05 * outer, under: 0, length: 0.013, width: 0.0003, lift: 0.22, hang: 0.05, stray: 0.6, clump: 0.1, flow: along(add(way, mul([0, 0, -1], 0.5)), n),
      light: [0.42, 0.25, 0.13], dark: [0.16, 0.085, 0.045], mean: 0.5, plain: true, deep: 0.9, skin: [1, 1, 1, 0],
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
  const grown = (how, grey) => {
    const [light, dark, mean] = noise(point[0] * 1300 + 11, point[1] * 1300, point[2] * 1300) + 0.25 * turn > 0.42 - grey ? GREY : BROWN;

    return { under: 0.25, hang: 0.12, stray: 0.35, clump: 0.3, deep: 0.55, plain: true, light, dark, mean, skin: [1, 1, 1, 0], ...how, flow: along(how.flow, n) };
  };

  if (material === 10 || material === 11) {
    // The lashes: from the edge of each lid, forward and away from the eye, longer above and towards the outer corner; above they
    // are so close that they hide its rim.
    const [look, e, f] = eyeAxes(EYE.axis(side), side, EYE.slant);
    const to = add(point, mul(EYE.at(side), -1));
    const [a, b, c] = [e, f, look].map(axis => dot(to, axis));
    const upper = b > 0;
    const gap = (upper ? LIDS.upper : LIDS.lower) * (1 - Math.min(1, Math.abs(a) / (a < 0 ? LIDS.inner : LIDS.outer)) ** 1.8);

    return c > 0 && (material === 11 || upper) && Math.abs(b) - gap < 0.0015 && Math.abs(b) - gap > 0.0004 && a > -0.0115 && a < 0.0138 ? grown({
      density: upper ? 12 : 4, length: upper ? 0.0048 + 0.0016 * ease(0, 0.01, a) : 0.003, width: 0.0002, lift: upper ? 0.55 : 0.4, hang: 0, clump: 0, stray: 0.12, under: 0, deep: 1,
      flow: add(mul(f, upper ? 1 : -1), mul(e, a * 45)), light: [0.05, 0.03, 0.022], dark: [0.02, 0.013, 0.01],
    }, -1) : null;
  }

  const [beard, lip, scalp, brow] = [beardAt(p, rag), lipAt(p, rag), scalpAt(p, rag), browAt(p)];
  const most = Math.max(beard, lip, scalp, brow);

  if (most < 0.12) {
    return null;
  }

  if (brow === most) {
    const t = (x - 0.011) / 0.037;

    return grown({
      density: 2.6 * brow, length: 0.0105 - 0.002 * clamp(t), width: 0.00055, lift: 0.2, hang: 0.03, clump: 0.15, stray: 0.3, under: 0.1, deep: 0.85,
      flow: mix([0.75 * side, 0.65, 0], [side, 0.35 - 0.9 * clamp(t), -0.3], ease(0, 0.4, t)),
    }, 0.06);
  }

  if (lip === most) {
    return grown({ density: 2 * lip, length: 0.0115 + 0.003 * ease(0.01, 0.025, x), width: 0.0008, lift: 0.22, flow: [side * (0.25 + 32 * x), -1, 0] }, 0.14);
  }

  if (beard >= scalp) {
    const chin = ease(0.035, 0.012, x) * ease(-0.07, -0.09, y);
    const burn = ease(-0.045, -0.02, y);

    return grown({
      density: 1.5 * beard, length: (0.0125 + 0.006 * chin) * (1 - 0.45 * burn) * (0.65 + 0.35 * ease(0.3, 0.9, beard)), width: 0.0009, lift: 0.36 - 0.1 * burn, hang: 0.16, clump: 0.3, stray: 0.6,
      flow: mix([0.12 * side + 0.35 * turn, -1, 0.28 + 0.25 * chin], [0.08 * side + 0.3 * turn, -0.35, 0.95], ease(-0.25, -0.85, n[1])),
    }, 0.12 + 0.24 * chin + 0.16 * burn);
  }

  const nape = ease(-0.03, -0.06, y);

  return grown({
    density: scalp, length: 0.021 - 0.008 * nape - 0.008 * ease(-0.005, 0.02, z), width: 0.001, lift: 0.16, hang: 0.06, clump: 0.35, stray: 0.3,
    flow: mix([0, -1, -0.42], [0, -0.75, -0.85], ease(-0.02, 0.02, z)),
  }, 0.08 + 0.2 * ease(-0.02, 0.01, z));
}
