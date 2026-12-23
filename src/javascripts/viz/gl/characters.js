// The characters of the river crossing, their boat and the riverside, as articulated figures (figures.js). The wolf,
// the goat and the farmer are sculpted (sculpt.js: shapes melted into one smooth body that knows its skeleton, carved
// where they need it, painted with soft edges and dressed in raised layers; their heads, and the farmer's hands, on
// finer grids than their bodies), the boat is a parametric surface, the rest are meshes of smooth parts (ellipsoids,
// swept tubes, shapes turned on a lathe) tagged with the bone that moves them and their material. The characters, the
// boat and its oars are modelled in metres, to the proportions of the real things (a grey wolf 0.8 m at the shoulder,
// a goat 0.72 m, a man of 1.75 m, a rowing boat of 3.4 m), and the scene scales them all alike; each faces +z and
// stands on the ground at its origin. The bones and materials are listed with each, for the scene that animates and
// colours them.
import { roundedBox, sphere } from './geometry';
import { concat, sculpt, surface } from './sculpt';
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
const B = (at, r, round, k, bone, material, turn) => ({ kind: 'box', at, r, round, k, bone, material, turn });
// A shape that carves its bone (with the material of what it lays bare, if it has one); a shape added after the
// carving (an eyelid over its socket).
const cut = shape => ({ ...shape, cut: true });
const after = shape => ({ ...shape, layer: 2 });
// A paint: a shape that colours (and may raise) what lies inside it: { material, soft, ragged, grain, raise, bones }.
const P = (shape, options) => ({ ...shape, ...options });
// A paint on both sides, kept to the bones of each side.
const sides = (shape, left, right) => [{ ...mirrorShape(shape, 1), bones: left }, { ...mirrorShape(shape, -1), bones: right }];

// Small vectors, for the joints of the sculptures.
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const flip = a => [-a[0], a[1], a[2]];

// Details that are too fine for the sculpture's grid (eyes, ears, horns, a hat), merged with the tags of a sculpture
// (sculpt.js): one bone, one material.
const details = parts => merge(parts.map(([geometry, transform, [bone, material]]) => [geometry, transform, [bone, material, 0, 1]]));

// An eye: the ball (iris, or white), and in front of it what makes it look: an iris and a round pupil, or (a goat's)
// a pupil that is a bar. `axis` is where it looks (a unit vector); the parts as [geometry, transform, tag].
function eye(at, radius, axis, bone, { white = -1, iris, pupil, irisSize = 0.5, bar = false }) {
  const yaw = Math.atan2(axis[0], axis[2]);
  const pitch = -Math.asin(axis[1]);
  const turn = [pitch, yaw, 0];
  const front = k => add(at, mul(axis, radius * k));
  const parts = [[ball, { at, scale: radius }, [bone, white >= 0 ? white : iris]]];

  if (white >= 0) {
    parts.push([ball, { at: front(0.93), scale: [radius * irisSize, radius * irisSize, radius * 0.14], turn }, [bone, iris]]);
  }

  parts.push([ball, { at: front(white >= 0 ? 1.0 : 0.94), scale: bar ? [radius * 0.62, radius * 0.2, radius * 0.1]
    : [radius * irisSize * 0.45, radius * irisSize * 0.45, radius * 0.07], turn }, [bone, pupil]]);

  return parts;
}

// The grey wolf, a large male, sculpted: 0.8 m at the shoulder, a deep narrow chest and a tucked-up waist, a level
// back, long legs with big paws, a thick neck in its ruff, a broad skull and a long muzzle, pointed ears and a bushy
// tail hanging low. Its coat is fur of two lengths (long on the body, the neck and the tail; short on the face and
// the legs), combed back along the body and down the legs: grey, darker over the back, cream beneath, on the throat
// and the cheeks and round the mouth, tawny legs with a dark stripe down the front of the forelegs, a dark tip to the
// tail; dark lips, nose and rims to its amber eyes. The head is sculpted on a finer grid than the body. Bones: 1 body,
// 2 neck and head, 3 jaw, 4 tail, 5-6 left foreleg (from the shoulder, from the wrist), 7-8 right foreleg, 9-10 left
// hind leg (hip, stifle) and 13 its hock, 11-12 and 14 the right hind leg. Materials: 0 grey fur, 1 cream fur,
// 2 black (nose, lips, pupils), 3 amber (eyes), 4 dark fur, 5 inside the ears, 6 claws, 7 mouth and tongue, 8 short
// grey fur, 9 short cream fur, 10 short tawny fur, 11 short dark fur.
export const WOLF = {
  skeleton: [
    [1, 0, [0, 0.62, 0]], [2, 1, [0, 0.72, 0.36], 0.06], [3, 2, [0, 0.81, 0.69], 0.02], [4, 1, [0, 0.7, -0.47], 0.05],
    [5, 1, [0.08, 0.6, 0.25], 0.06], [6, 5, [0.076, 0.135, 0.28], 0.03], [7, 1, [-0.08, 0.6, 0.25], 0.06], [8, 7, [-0.076, 0.135, 0.28], 0.03],
    [9, 1, [0.085, 0.68, -0.36], 0.06], [10, 9, [0.095, 0.48, -0.27], 0.04], [13, 10, [0.085, 0.24, -0.45], 0.03],
    [11, 1, [-0.085, 0.68, -0.36], 0.06], [12, 11, [-0.095, 0.48, -0.27], 0.04], [14, 12, [-0.085, 0.24, -0.45], 0.03],
  ],
  mesh() {
    const body = [
      // The body: chest, ribs, a tucked waist, the croup, the brisket; the shoulders' ridge and blades.
      E([0, 0.6, 0.18], [0.13, 0.19, 0.2], 0.06, 1, 0),
      E([0, 0.635, 0.0], [0.12, 0.155, 0.19], 0.07, 1, 0),
      E([0, 0.66, -0.2], [0.095, 0.115, 0.16], 0.07, 1, 0),
      E([0, 0.68, -0.36], [0.105, 0.115, 0.13], 0.06, 1, 0),
      E([0, 0.47, 0.25], [0.075, 0.06, 0.07], 0.05, 1, 0),
      E([0, 0.75, 0.19], [0.09, 0.06, 0.13], 0.06, 1, 0),
      ...pair(E([0.075, 0.67, 0.24], [0.05, 0.1, 0.075], 0.04, 1, 0, [0.35, 0, 0])),
      // The tail: thick with fur at its root, then hanging.
      C([0, 0.7, -0.47], [0, 0.62, -0.59], [0.035, 0.058], 0.04, 4, 0),
      C([0, 0.62, -0.59], [0, 0.49, -0.66], [0.058, 0.062], 0.03, 4, 0),
      C([0, 0.49, -0.66], [0, 0.34, -0.69], [0.062, 0.03], 0.03, 4, 0),
      // The forelegs: the upper arm on the chest, the forearm, the wrist, the pastern and a big paw.
      ...pair(C([0.08, 0.6, 0.25], [0.076, 0.36, 0.27], [0.058, 0.036], 0.04, 5, 0), 5, 7),
      ...pair(C([0.076, 0.36, 0.27], [0.076, 0.135, 0.28], [0.03, 0.022], 0.02, 5, 0), 5, 7),
      ...pair(E([0.076, 0.135, 0.282], [0.024, 0.026, 0.026], 0.015, 6, 0), 6, 8),
      ...pair(C([0.076, 0.13, 0.282], [0.075, 0.05, 0.3], [0.022, 0.023], 0.015, 6, 0), 6, 8),
      ...pair(E([0.075, 0.028, 0.318], [0.033, 0.026, 0.045], 0.018, 6, 9), 6, 8),
      // The hind legs: the thigh, the gaskin, the hock and the long cannon, the paw.
      ...pair(C([0.085, 0.68, -0.36], [0.095, 0.48, -0.27], [0.085, 0.05], 0.05, 9, 0), 9, 11),
      ...pair(E([0.085, 0.6, -0.33], [0.06, 0.11, 0.09], 0.05, 9, 0, [-0.35, 0, 0]), 9, 11),
      ...pair(C([0.095, 0.48, -0.27], [0.085, 0.24, -0.45], [0.048, 0.024], 0.03, 10, 0), 10, 12),
      ...pair(E([0.085, 0.24, -0.455], [0.022, 0.026, 0.026], 0.015, 13, 0), 13, 14),
      ...pair(C([0.085, 0.24, -0.45], [0.08, 0.055, -0.41], [0.022, 0.021], 0.015, 13, 0), 13, 14),
      ...pair(E([0.08, 0.027, -0.386], [0.031, 0.025, 0.043], 0.018, 13, 9), 13, 14),
    ];

    // The toes of each paw (three cuts make four).
    [[6, 8, 0.318], [13, 14, -0.386]].forEach(([left, right, z]) => [1, -1].forEach(s => [-0.012, 0, 0.012].forEach(dx => {
      body.push(cut(B([0.077 * s + dx, 0.03, z + 0.03], [0.0012, 0.02, 0.022], 0.001, 0.002, s > 0 ? left : right)));
    })));

    const head = [
      // The neck in its ruff (with the head, on the finer grid, so that none of its long fur comes through the face).
      E([0, 0.72, 0.42], [0.12, 0.15, 0.12], 0.06, 2, 0),
      C([0, 0.7, 0.34], [0, 0.8, 0.5], [0.1, 0.072], 0.05, 2, 0),
      // The skull, the cheeks in their ruff, the brows, the long muzzle and the flews of the upper lip, the nose; the
      // inside of the mouth; eye sockets and dark-rimmed lids; nostrils.
      E([0, 0.866, 0.6], [0.078, 0.074, 0.088], 0.04, 2, 8),
      ...pair(E([0.058, 0.82, 0.6], [0.045, 0.052, 0.055], 0.035, 2, 8)),
      ...pair(E([0.04, 0.888, 0.684], [0.02, 0.01, 0.02], 0.015, 2, 8)),
      C([0, 0.856, 0.665], [0, 0.832, 0.848], [0.047, 0.027], 0.035, 2, 8),
      ...pair(E([0.022, 0.813, 0.77], [0.018, 0.016, 0.07], 0.02, 2, 9)),
      E([0, 0.83, 0.856], [0.02, 0.0165, 0.015], 0.008, 2, 2),
      E([0, 0.806, 0.76], [0.024, 0.01, 0.07], 0.01, 2, 7),
      ...pair(cut(E([0.041, 0.874, 0.698], [0.013, 0.0085, 0.012], 0.006, 2))),
      ...pair(after(E([0.041, 0.8835, 0.692], [0.0138, 0.0058, 0.0098], 0.004, 2, 11, [0, 0, -0.25]))),
      ...pair(after(E([0.041, 0.864, 0.692], [0.0122, 0.0045, 0.0085], 0.004, 2, 11, [0, 0, -0.25]))),
      ...pair(cut(E([0.0085, 0.8265, 0.869], [0.0042, 0.003, 0.004], 0.003, 2, 2))),
      // The jaw and the tongue.
      C([0, 0.806, 0.68], [0, 0.8, 0.83], [0.028, 0.015], 0.02, 3, 9),
      E([0, 0.808, 0.77], [0.016, 0.006, 0.05], 0.008, 3, 7),
    ];
    const paints = [
      // Cream beneath: the belly and the insides of the legs, the chest and the throat.
      P(E([0, 0.42, 0.02], [0.14, 0.12, 0.36]), { material: 1, soft: 0.04, ragged: 0.02, grain: 20 }),
      P(E([0, 0.62, 0.43], [0.08, 0.15, 0.1]), { material: 1, soft: 0.035, ragged: 0.015, grain: 20 }),
      // Darker over the back, from the shoulders to the tail.
      P(E([0, 0.83, -0.08], [0.115, 0.1, 0.42]), { material: 4, soft: 0.05, ragged: 0.02, grain: 15 }),
      // Tawny legs, a dark stripe down the front of each foreleg, cream paws.
      ...sides(P(C([0.076, 0.42, 0.27], [0.076, 0, 0.3], [0.07, 0.07]), { material: 10, soft: 0.05, ragged: 0.015 }), [5, 6], [7, 8]),
      ...sides(P(C([0.09, 0.42, -0.3], [0.08, 0, -0.4], [0.07, 0.07]), { material: 10, soft: 0.05, ragged: 0.015 }), [9, 10, 13], [11, 12, 14]),
      ...sides(P(C([0.076, 0.36, 0.305], [0.076, 0.15, 0.31], [0.014, 0.012]), { material: 11, soft: 0.006, ragged: 0.004 }), [5], [7]),
      ...sides(P(E([0.075, 0.03, 0.318], [0.04, 0.035, 0.05]), { material: 9, soft: 0.015 }), [6], [8]),
      ...sides(P(E([0.08, 0.03, -0.386], [0.04, 0.035, 0.05]), { material: 9, soft: 0.015 }), [13], [14]),
      // The face: short fur, longer towards the neck; cream round the mouth and on the cheeks, a darker bridge to
      // the nose, dark lips.
      P(E([0, 0.855, 0.67], [0.1, 0.1, 0.13]), { material: 8, soft: 0.03, ragged: 0.01, grain: 40, bones: [2] }),
      ...pair(P(E([0.03, 0.81, 0.76], [0.026, 0.026, 0.09]), { material: 9, soft: 0.008, ragged: 0.004, grain: 60, bones: [2, 3] })),
      ...pair(P(E([0.062, 0.815, 0.62], [0.04, 0.045, 0.055]), { material: 9, soft: 0.02, ragged: 0.006, grain: 50, bones: [2] })),
      P(E([0, 0.874, 0.74], [0.022, 0.012, 0.1]), { material: 11, soft: 0.01, ragged: 0.003, grain: 60, bones: [2] }),
      ...pair(P(C([0.031, 0.806, 0.7], [0.015, 0.808, 0.842], [0.006, 0.005]), { material: 2, soft: 0.003, bones: [2] })),
      // The tail: a dark tip, and a dark spot on top near its root.
      P(E([0, 0.33, -0.69], [0.08, 0.08, 0.08]), { material: 4, soft: 0.04, ragged: 0.01, grain: 30, bones: [4] }),
      P(E([0, 0.71, -0.55], [0.04, 0.04, 0.05]), { material: 4, soft: 0.015, ragged: 0.008, grain: 40, bones: [4] }),
    ];
    const extras = [];

    [1, -1].forEach(s => {
      extras.push(
        ...eye([0.0405 * s, 0.873, 0.6905], 0.0108, [0.34 * s, 0.05, 0.94], 2, { iris: 3, pupil: 2, irisSize: 0.55 }),
        // The ears: pointed, furred, cupped forward, pale inside.
        [cone(0.034, 0.092), { at: [0.048 * s, 0.928, 0.595], scale: [1, 1, 0.5], turn: [-0.18, 0, -0.28 * s] }, [2, 10]],
        [cone(0.024, 0.07), { at: [0.048 * s, 0.931, 0.604], scale: [1, 1, 0.35], turn: [-0.18, 0, -0.28 * s] }, [2, 5]],
      );
    });

    // The claws, one at the front of each toe.
    [[6, 8, 0.318], [13, 14, -0.386]].forEach(([left, right, z]) => [1, -1].forEach(s => [-0.018, -0.006, 0.006, 0.018].forEach(dx => {
      extras.push([cone(0.0045, 0.016), { at: [0.077 * s + dx, 0.012, z + 0.046], turn: [1.75, 0, 0] }, [s > 0 ? left : right, 6]]);
    })));

    return concat([
      sculpt({ shapes: body, paints, step: 0.011, skeleton: WOLF.skeleton }),
      sculpt({ shapes: head, paints, step: 0.0055, skeleton: WOLF.skeleton }),
      details(extras),
    ]);
  },
};

// The goat, a Toggenburg doe, sculpted: 0.72 m at the withers, a lean barrel of a body with its hip bones and spine
// showing, a long neck, a long straight face, erect ears carried forward, horns sweeping back, a beard and wattles,
// thin legs with knobbly knees, hocks that point back and small cloven hooves, a short tail held up. Its coat is
// short and brown, with the breed's white: two stripes down the face, the muzzle, the ears (with a dark spot in
// each), the legs from the knees
// and hocks down and a triangle each side of the tail; a collar with a bell. The head is sculpted on a finer grid
// than the body. Bones as the wolf's: 1 body, 2 neck and head, 3 jaw (and beard), 4 tail, 5-8 the forelegs, 9-14 the
// hind legs (13 and 14 the hocks). Materials: 0 coat, 1 white, 2 dark (hooves, nostrils), 3 eyes (gold), 4 horn,
// 5 collar, 6 bell (metal), 7 beard, 8 pupils.
export const GOAT = {
  skeleton: [
    [1, 0, [0, 0.55, 0]], [2, 1, [0, 0.61, 0.26], 0.06], [3, 2, [0, 0.8, 0.53], 0.02], [4, 1, [0, 0.655, -0.45], 0.03],
    [5, 1, [0.072, 0.5, 0.235], 0.05], [6, 5, [0.07, 0.255, 0.252], 0.025], [7, 1, [-0.072, 0.5, 0.235], 0.05], [8, 7, [-0.07, 0.255, 0.252], 0.025],
    [9, 1, [0.085, 0.6, -0.3], 0.08], [10, 9, [0.09, 0.44, -0.2], 0.04], [13, 10, [0.076, 0.26, -0.36], 0.025],
    [11, 1, [-0.085, 0.6, -0.3], 0.08], [12, 11, [-0.09, 0.44, -0.2], 0.04], [14, 12, [-0.076, 0.26, -0.36], 0.025],
  ],
  mesh() {
    const body = [
      // The body: barrel, forequarters, brisket, the withers and the line of the back, hook and pin bones, the rump.
      E([0, 0.535, -0.04], [0.15, 0.165, 0.3], 0.06, 1, 0),
      E([0, 0.55, 0.19], [0.12, 0.16, 0.13], 0.06, 1, 0),
      E([0, 0.43, 0.24], [0.07, 0.06, 0.07], 0.05, 1, 0),
      E([0, 0.665, 0.17], [0.055, 0.05, 0.13], 0.05, 1, 0),
      ...pair(E([0.08, 0.6, 0.2], [0.04, 0.09, 0.06], 0.04, 1, 0, [0.3, 0, 0])),
      C([0, 0.67, 0.15], [0, 0.668, -0.3], [0.055, 0.058], 0.05, 1, 0),
      ...pair(E([0.08, 0.668, -0.25], [0.024, 0.024, 0.03], 0.035, 1, 0)),
      ...pair(E([0.045, 0.64, -0.42], [0.024, 0.024, 0.024], 0.025, 1, 0)),
      E([0, 0.6, -0.34], [0.115, 0.11, 0.12], 0.05, 1, 0),
      // The neck (with the crest along its top) and the throat, and the wattles.
      C([0, 0.6, 0.26], [0, 0.81, 0.45], [0.085, 0.05], 0.05, 2, 0),
      E([0, 0.66, 0.335], [0.055, 0.075, 0.055], 0.04, 2, 0),
      E([0, 0.75, 0.33], [0.035, 0.08, 0.05], 0.04, 2, 0, [0.7, 0, 0]),
      ...pair(C([0.022, 0.63, 0.365], [0.022, 0.575, 0.382], [0.009, 0.011], 0.012, 2, 0)),
      // The tail, held up.
      C([0, 0.655, -0.45], [0, 0.74, -0.49], [0.025, 0.012], 0.02, 4, 0),
      // The forelegs: forearm, knee, cannon, fetlock, pastern and hoof (cloven, by a cut).
      ...pair(C([0.072, 0.5, 0.235], [0.07, 0.255, 0.252], [0.04, 0.024], 0.025, 5, 0), 5, 7),
      ...pair(E([0.072, 0.43, 0.236], [0.038, 0.07, 0.043], 0.03, 5, 0), 5, 7),
      ...pair(E([0.07, 0.25, 0.258], [0.024, 0.026, 0.025], 0.015, 6, 1), 6, 8),
      ...pair(C([0.07, 0.25, 0.256], [0.069, 0.06, 0.262], [0.019, 0.016], 0.012, 6, 1), 6, 8),
      ...pair(E([0.069, 0.058, 0.263], [0.019, 0.02, 0.021], 0.012, 6, 1), 6, 8),
      ...pair(C([0.069, 0.055, 0.264], [0.069, 0.03, 0.276], [0.017, 0.016], 0.008, 6, 1), 6, 8),
      ...pair(B([0.069, 0.017, 0.284], [0.02, 0.017, 0.025], 0.008, 0.004, 6, 2, [0.25, 0, 0]), 6, 8),
      ...pair(cut(B([0.069, 0.017, 0.302], [0.0018, 0.022, 0.02], 0.001, 0.001, 6, 2)), 6, 8),
      // The hind legs: thigh, gaskin, hock (and its point), cannon, fetlock, pastern and hoof.
      ...pair(C([0.085, 0.6, -0.3], [0.09, 0.44, -0.2], [0.062, 0.045], 0.04, 9, 0), 9, 11),
      ...pair(E([0.07, 0.53, -0.3], [0.05, 0.105, 0.08], 0.05, 9, 0, [-0.4, 0, 0]), 9, 11),
      ...pair(C([0.09, 0.44, -0.2], [0.076, 0.26, -0.36], [0.042, 0.022], 0.025, 10, 0), 10, 12),
      ...pair(E([0.087, 0.41, -0.24], [0.037, 0.065, 0.045], 0.03, 10, 0, [0.7, 0, 0]), 10, 12),
      ...pair(E([0.076, 0.258, -0.365], [0.02, 0.024, 0.026], 0.012, 13, 1), 13, 14),
      ...pair(E([0.076, 0.272, -0.386], [0.012, 0.016, 0.014], 0.01, 13, 1), 13, 14),
      ...pair(C([0.076, 0.255, -0.36], [0.072, 0.06, -0.335], [0.018, 0.015], 0.012, 13, 1), 13, 14),
      ...pair(E([0.072, 0.058, -0.333], [0.019, 0.02, 0.021], 0.012, 13, 1), 13, 14),
      ...pair(C([0.072, 0.055, -0.332], [0.072, 0.03, -0.32], [0.017, 0.016], 0.008, 13, 1), 13, 14),
      ...pair(B([0.072, 0.017, -0.312], [0.02, 0.017, 0.025], 0.008, 0.004, 13, 2, [0.25, 0, 0]), 13, 14),
      ...pair(cut(B([0.072, 0.017, -0.294], [0.0018, 0.022, 0.02], 0.001, 0.001, 13, 2)), 13, 14),
    ];
    // Where the eye looks (to the side, a little forward), turned so that its lids lie along it.
    const look = Math.atan2(0.86, 0.5);
    const head = [
      // The poll, the long face, the cheeks, the muzzle and the upper lip; the bony rims of the eyes, the eye
      // sockets and the lids; the slits of the nostrils and the line of the mouth.
      E([0, 0.86, 0.47], [0.044, 0.048, 0.05], 0.035, 2, 0),
      C([0, 0.872, 0.5], [0, 0.8, 0.645], [0.046, 0.022], 0.03, 2, 0),
      ...pair(E([0.03, 0.83, 0.525], [0.019, 0.03, 0.036], 0.025, 2, 0)),
      E([0, 0.786, 0.656], [0.022, 0.02, 0.021], 0.015, 2, 0),
      E([0, 0.775, 0.664], [0.019, 0.008, 0.016], 0.01, 2, 0),
      ...pair(E([0.04, 0.892, 0.508], [0.017, 0.01, 0.02], 0.015, 2, 0)),
      ...pair(cut(E([0.0465, 0.876, 0.515], [0.012, 0.012, 0.013], 0.006, 2))),
      ...pair(after(E([0.0478, 0.8835, 0.5165], [0.0135, 0.0058, 0.0105], 0.004, 2, 0, [0, look, 0]))),
      ...pair(after(E([0.0478, 0.8685, 0.5165], [0.012, 0.0045, 0.0095], 0.004, 2, 0, [0, look, 0]))),
      ...pair(cut(E([0.0105, 0.789, 0.68], [0.0038, 0.0062, 0.0045], 0.003, 2, 2, [0, 0, 0.4]))),
      cut(E([0, 0.767, 0.655], [0.021, 0.0015, 0.024], 0.002, 2, 2)),
      // The jaw and the beard: a tuft hanging from the chin, flat and long, wispy at its end.
      C([0, 0.8, 0.52], [0, 0.773, 0.642], [0.024, 0.012], 0.02, 3, 0),
      E([0, 0.756, 0.598], [0.009, 0.026, 0.027], 0.012, 3, 7),
      E([0, 0.722, 0.603], [0.0075, 0.034, 0.019], 0.012, 3, 7),
      C([0, 0.7, 0.606], [0, 0.668, 0.612], [0.0065, 0.0015], 0.008, 3, 7),
    ];
    // The neck's axis at the collar, and across it, towards the throat.
    const collar = [0, 0.68, 0.332];
    const throat = [0, -0.669, 0.743];
    const paints = [
      // White: the stripes down the face, the muzzle, the triangles beside the tail.
      ...pair(P(E([0.027, 0.848, 0.572], [0.011, 0.013, 0.085], 0, 0, 0, [0.55, 0, 0]), { material: 1, soft: 0.002, ragged: 0.002, grain: 120, bones: [2] })),
      P(E([0, 0.786, 0.655], [0.038, 0.032, 0.034]), { material: 1, soft: 0.004, ragged: 0.003, grain: 90, bones: [2, 3] }),
      ...pair(P(E([0.03, 0.62, -0.44], [0.034, 0.05, 0.04]), { material: 1, soft: 0.004, ragged: 0.003, grain: 80, bones: [1, 4] })),
      // The collar, a strap round the neck.
      P(B(collar, [0.12, 0.012, 0.12], 0.004, 0, 0, 0, [0.733, 0, 0]), { material: 5, raise: 0.009, soft: 0.0015, bones: [2] }),
    ];
    const coat = sculpt({ shapes: body, paints, step: 0.01, skeleton: GOAT.skeleton });
    const bell = surface(coat, collar, throat, 0.012) || add(collar, mul(throat, 0.05));
    const extras = [
      [ball, { at: add(bell, [0, -0.005, 0.004]), scale: 0.0075 }, [2, 5]],
      [lathe([[0, 0.012], [0.008, 0.01], [0.014, -0.012], [0.016, -0.024], [0, -0.024]], 18, 0.6), { at: add(bell, [0, -0.008, 0.006]) }, [2, 6]],
    ];

    [1, -1].forEach(s => {
      extras.push(
        ...eye([0.0468 * s, 0.876, 0.514], 0.0125, [0.86 * s, 0.1, 0.5], 2, { iris: 3, pupil: 8, bar: true }),
        // The ears: erect and carried forward, thin, white with a dark spot in the middle.
        [ball, { at: [0.076 * s, 0.925, 0.474], scale: [0.052, 0.0055, 0.023], turn: [0.4, -0.5 * s, 0.75 * s] }, [2, 1]],
        [ball, { at: [0.078 * s, 0.9265, 0.4755], scale: [0.025, 0.0045, 0.01], turn: [0.4, -0.5 * s, 0.75 * s] }, [2, 0]],
        // The horns: rising from the poll and sweeping back over the neck, ridged.
        [tube(mirror([[0.027, 0.893, 0.462], [0.032, 0.94, 0.44], [0.041, 0.975, 0.4], [0.05, 0.99, 0.35], [0.058, 0.982, 0.3],
          [0.062, 0.962, 0.262]], s), [0.017, 0.015, 0.012, 0.0085, 0.005, 0.002], 12), {}, [2, 4]],
      );
    });

    return concat([coat, sculpt({ shapes: head, paints, step: 0.0055, skeleton: GOAT.skeleton }), details(extras)]);
  },
};

// The farmer, a man of 1.75 m, sculpted in the proportions of a man (the head an eighth of his height). He stands
// with his arms a little out from his sides, so that no hand ever melts into a hip; the scene brings them down. A
// face with eyes (whites, irises, lids), brows, a nose with its nostrils, lips, ears, hair, a trimmed beard and a
// moustache; a checked shirt with a collar and its sleeves rolled up above the elbows, forearms, and hands with four
// fingers and a thumb; denim dungarees with their bib and its pocket, straps over the shoulders and buttons, a
// waistband, loose legs; work boots with soles, heels and toe caps; a straw hat with a band. The head and the hands
// are sculpted on finer grids than the rest. His skeleton lets him walk, carry, sit down and row: 1 pelvis, 2 spine,
// 3 head, 4-5 left arm (shoulder, elbow) and 14 the hand, 6-7 and 15 the right arm, 8-9 left leg (hip, knee) and 12 the
// foot, 10-11 and 13 the right leg. Materials: 0 skin, 1 shirt, 2 denim, 3 boots, 4 straw, 5 hat band, 6 dark (soles,
// pupils), 7 hair and beard, 8 whites of the eyes, 9 irises, 10 metal (buttons), 11 lips.
const ARM_OUT = 0.38;
const ARM = [Math.sin(ARM_OUT), -Math.cos(ARM_OUT), 0];
const SHOULDER = [0.185, 1.415, -0.01];
const ELBOW = add(SHOULDER, mul(ARM, 0.29));
const WRIST = add(ELBOW, mul(ARM, 0.255));

export const FARMER = {
  skeleton: [
    [1, 0, [0, 0.95, 0]], [2, 1, [0, 1.06, -0.01], 0.06], [3, 2, [0, 1.5, -0.005], 0.035],
    [4, 2, SHOULDER, 0.05], [5, 4, ELBOW, 0.03], [6, 2, flip(SHOULDER), 0.05], [7, 6, flip(ELBOW), 0.03],
    [8, 1, [0.092, 0.92, 0], 0.05], [9, 8, [0.098, 0.49, 0.012], 0.035], [10, 1, [-0.092, 0.92, 0], 0.05],
    [11, 10, [-0.098, 0.49, 0.012], 0.035], [12, 9, [0.1, 0.09, -0.005], 0.02], [13, 11, [-0.1, 0.09, -0.005], 0.02],
    [14, 5, WRIST, 0.015], [15, 7, flip(WRIST), 0.015],
  ],
  // How high his hips are above his feet, standing; his arm at rest (out from his side by `out`, along `along`,
  // with the point his hand holds things by `grip` beyond the wrist), for the scene to aim his hands.
  hips: 0.93,
  arm: { shoulder: SHOULDER, elbow: ELBOW, wrist: WRIST, along: ARM, out: ARM_OUT, grip: 0.075 },
  mesh() {
    const body = [
      // The pelvis and the seat; the abdomen, the chest and the shoulders.
      E([0, 0.955, -0.005], [0.158, 0.105, 0.112], 0.05, 1, 2),
      ...pair(E([0.072, 0.9, -0.05], [0.082, 0.09, 0.075], 0.04, 1, 2)),
      E([0, 0.865, 0.0], [0.09, 0.05, 0.075], 0.04, 1, 2),
      E([0, 1.1, 0.0], [0.148, 0.13, 0.108], 0.06, 2, 1),
      E([0, 1.27, 0.0], [0.168, 0.15, 0.112], 0.06, 2, 1),
      ...pair(E([0.068, 1.285, 0.048], [0.07, 0.065, 0.055], 0.04, 2, 1)),
      ...pair(E([0.085, 1.33, -0.05], [0.075, 0.1, 0.055], 0.04, 2, 1)),
      ...pair(C([0.045, 1.455, -0.015], [0.16, 1.43, -0.01], [0.055, 0.048], 0.04, 2, 1)),
      // The arms: deltoid, upper arm and biceps in the sleeve; the forearm.
      ...pair(E(add(SHOULDER, [0.012, -0.015, 0]), [0.055, 0.08, 0.06], 0.03, 4, 1, [0, 0, ARM_OUT]), 4, 6),
      ...pair(C(SHOULDER, ELBOW, [0.046, 0.039], 0.02, 4, 1), 4, 6),
      ...pair(E(add(lerp(SHOULDER, ELBOW, 0.5), [0, 0, 0.012]), [0.039, 0.07, 0.04], 0.03, 4, 1, [0, 0, ARM_OUT]), 4, 6),
      ...pair(C(ELBOW, WRIST, [0.037, 0.026], 0.015, 5, 0), 5, 7),
      ...pair(E(add(lerp(ELBOW, WRIST, 0.3), [0, 0, 0.006]), [0.04, 0.07, 0.036], 0.025, 5, 0, [0, 0, ARM_OUT]), 5, 7),
      // The legs, in loose trousers: thigh, knee, shin and the hem over the boot; the boot, its toe cap, sole and
      // heel.
      ...pair(C([0.092, 0.93, 0.0], [0.098, 0.5, 0.012], [0.088, 0.066], 0.025, 8, 2), 8, 10),
      ...pair(E([0.098, 0.49, 0.024], [0.06, 0.063, 0.058], 0.03, 9, 2), 9, 11),
      ...pair(C([0.098, 0.49, 0.012], [0.1, 0.15, 0.0], [0.062, 0.06], 0.02, 9, 2), 9, 11),
      ...pair(E([0.1, 0.14, 0.0], [0.065, 0.028, 0.068], 0.015, 9, 2), 9, 11),
      ...pair(C([0.1, 0.17, -0.01], [0.1, 0.08, -0.004], [0.05, 0.052], 0.015, 12, 3), 12, 13),
      ...pair(B([0.1, 0.053, 0.036], [0.047, 0.041, 0.106], 0.016, 0.02, 12, 3), 12, 13),
      ...pair(E([0.1, 0.044, 0.136], [0.046, 0.032, 0.05], 0.018, 12, 3), 12, 13),
      ...pair(B([0.1, 0.01, 0.045], [0.049, 0.01, 0.138], 0.006, 0.006, 12, 6), 12, 13),
      ...pair(B([0.1, 0.026, -0.055], [0.046, 0.02, 0.036], 0.008, 0.006, 12, 6), 12, 13),
    ];
    const head = [
      // The neck and the head: cranium, face, jaw and chin, cheekbones, the brow; eye sockets and lids; the nose,
      // its tip, wings and nostrils; the lips; the ears and their hollows.
      C([0, 1.43, -0.015], [0, 1.57, 0.005], [0.057, 0.05], 0.03, 3, 0),
      E([0, 1.665, -0.012], [0.074, 0.088, 0.094], 0.03, 3, 0),
      E([0, 1.622, 0.028], [0.064, 0.08, 0.072], 0.035, 3, 0),
      E([0, 1.58, 0.035], [0.057, 0.04, 0.062], 0.03, 3, 0),
      E([0, 1.556, 0.074], [0.027, 0.022, 0.022], 0.02, 3, 0),
      ...pair(E([0.046, 1.636, 0.058], [0.022, 0.016, 0.02], 0.02, 3, 0)),
      E([0, 1.688, 0.073], [0.05, 0.012, 0.017], 0.02, 3, 0),
      ...pair(cut(E([0.032, 1.666, 0.084], [0.018, 0.012, 0.014], 0.01, 3))),
      ...pair(after(E([0.032, 1.676, 0.0745], [0.0155, 0.0068, 0.0105], 0.004, 3, 0, [-0.1, 0, 0]))),
      ...pair(after(E([0.032, 1.6555, 0.0745], [0.0145, 0.0048, 0.0095], 0.004, 3, 0))),
      C([0, 1.673, 0.088], [0, 1.633, 0.111], [0.0075, 0.0125], 0.012, 3, 0),
      E([0, 1.629, 0.11], [0.0115, 0.0105, 0.0115], 0.008, 3, 0),
      ...pair(E([0.0125, 1.623, 0.1], [0.0085, 0.0068, 0.0085], 0.006, 3, 0)),
      ...pair(cut(E([0.0066, 1.618, 0.1062], [0.0032, 0.002, 0.0036], 0.002, 3, 11))),
      E([0, 1.5975, 0.091], [0.022, 0.0058, 0.01], 0.006, 3, 11),
      E([0, 1.5865, 0.0885], [0.0195, 0.0065, 0.0105], 0.006, 3, 11),
      ...pair(E([0.075, 1.646, -0.008], [0.011, 0.03, 0.019], 0.01, 3, 0, [0, -0.3, 0])),
      ...pair(cut(E([0.082, 1.645, -0.004], [0.005, 0.017, 0.01], 0.004, 3))),
    ];
    const hands = [];

    // The hands (their wrists inside the forearms' ends): the palm and the ball of the thumb, four fingers in two
    // joints each, curled a little, and the thumb.
    [[1, 14], [-1, 15]].forEach(([s, bone]) => {
      const out = [s * Math.cos(ARM_OUT), Math.sin(ARM_OUT), 0];
      const along = [s * ARM[0], ARM[1], 0];
      const wrist = [s * WRIST[0], WRIST[1], WRIST[2]];
      const at = (a, f, o) => add(wrist, add(mul(along, a), add([0, 0, f], mul(out, o))));
      const bend = (direction, angle) => add(mul(along, Math.cos(angle) * direction), mul(out, -Math.sin(angle) * direction));

      hands.push(
        C(at(-0.03, 0, 0), at(0.012, 0, 0), [0.026, 0.026], 0.01, bone, 0),
        B(at(0.05, 0, 0), [0.014, 0.046, 0.041], 0.012, 0.01, bone, 0, [0, 0, s * ARM_OUT]),
        E(at(0.035, 0.022, -0.008), [0.016, 0.026, 0.018], 0.01, bone, 0, [0, 0, s * ARM_OUT]),
      );
      [[0.03, 0.075], [0.01, 0.082], [-0.01, 0.077], [-0.03, 0.063]].forEach(([f, length]) => {
        const knuckle = at(0.095, f, 0);
        const middle = add(knuckle, mul(bend(1, 0.12), length * 0.55));
        const tip = add(middle, mul(bend(1, 0.7), length * 0.45));

        hands.push(C(knuckle, middle, [0.0088, 0.0078], 0.003, bone, 0), C(middle, tip, [0.0078, 0.0066], 0.003, bone, 0));
      });
      hands.push(
        C(at(0.02, 0.026, -0.004), at(0.055, 0.048, -0.012), [0.012, 0.0098], 0.006, bone, 0),
        C(at(0.055, 0.048, -0.012), at(0.085, 0.058, -0.022), [0.0098, 0.0082], 0.004, bone, 0),
      );
    });

    const denim = { material: 2, raise: 0.0065, soft: 0.0015, bones: [2] };
    const hair = { material: 7, raise: 0.004, soft: 0.003, ragged: 0.004, grain: 90, bones: [3] };
    const paints = [
      // The dungarees: the waistband all round (and denim below it), the bib and its pocket, the panel at the back,
      // the straps.
      P(B([0, 1.035, 0], [0.25, 0.04, 0.25], 0.012), { ...denim, bones: [1, 2] }),
      P(B([0, 0.94, 0], [0.25, 0.065, 0.25], 0.01), { material: 2, soft: 0.002, bones: [2] }),
      P(B([0, 1.21, 0.2], [0.098, 0.155, 0.2], 0.025), denim),
      P(B([0, 1.265, 0.2], [0.048, 0.042, 0.2], 0.008), { ...denim, raise: 0.0035, soft: 0.0012 }),
      P(B([0, 1.1, -0.2], [0.11, 0.07, 0.2], 0.03), denim),
      ...pair(P(B([0.092, 1.41, 0.1], [0.02, 0.065, 0.1], 0.004, 0, 0, 0, [0, 0, -0.34]), denim)),
      ...pair(P(B([0.09, 1.3, -0.1], [0.02, 0.17, 0.1], 0.004, 0, 0, 0, [0, 0, -0.14]), denim)),
      // The shirt's collar, and its sleeves rolled up above the elbows.
      P(E([0, 1.452, -0.006], [0.072, 0.028, 0.07]), { material: 1, raise: 0.006, soft: 0.002, bones: [2] }),
      ...sides(P(C(add(ELBOW, mul(ARM, -0.06)), add(ELBOW, mul(ARM, -0.012)), [0.066, 0.066]), { material: 1, raise: 0.008, soft: 0.002 }), [4], [6]),
      // Hair over the ears and at the back, sideburns, brows, the beard and the moustache; the lower lip bare.
      P(B([0, 1.72, -0.03], [0.095, 0.048, 0.08], 0.03), hair),
      P(B([0, 1.66, -0.085], [0.09, 0.07, 0.05], 0.035), hair),
      ...pair(P(B([0.07, 1.645, 0.008], [0.008, 0.024, 0.007], 0.006), { ...hair, raise: 0.0015, soft: 0.004, ragged: 0.003, grain: 140 })),
      ...pair(P(E([0.033, 1.6925, 0.084], [0.018, 0.0048, 0.012], 0, 0, 0, [0, 0, -0.12]), { ...hair, raise: 0.0025, soft: 0.0015, ragged: 0.0015, grain: 160 })),
      P(E([0, 1.567, 0.048], [0.07, 0.056, 0.072]), { ...hair, raise: 0.008, soft: 0.004, ragged: 0.005 }),
      P(E([0, 1.6025, 0.096], [0.031, 0.0085, 0.02]), { ...hair, raise: 0.0035, soft: 0.002, ragged: 0.002, grain: 140 }),
      P(E([0, 1.5865, 0.095], [0.016, 0.0055, 0.012]), { material: 11, soft: 0.0015, bones: [3] }),
    ];
    const torso = sculpt({ shapes: body, paints, step: 0.0095, skeleton: FARMER.skeleton });
    const hat = [0, 1.712, -0.012];
    const extras = [
      // The straw hat: its brim, drooping a little at its edge; the crown, rounded, with a dent in the top; the band.
      [lathe([[0.09, 0.002], [0.17, -0.002], [0.212, -0.014], [0.216, -0.02], [0.206, -0.02], [0.168, -0.01], [0.09, -0.008]], 56, 0.5, false), { at: hat }, [3, 4]],
      [lathe([[0.095, -0.01], [0.093, 0.04], [0.086, 0.078], [0.072, 0.1], [0.05, 0.11], [0.022, 0.106], [0, 0.101]], 48, 0.6), { at: hat }, [3, 4]],
      [lathe([[0.0955, 0], [0.0958, 0.026], [0.0945, 0.028]], 48, 0.6, false), { at: add(hat, [0, 0.002, 0]) }, [3, 5]],
    ];

    [1, -1].forEach(s => {
      extras.push(...eye([0.032 * s, 1.6655, 0.069], 0.0118, [0, 0, 1], 3, { white: 8, iris: 9, pupil: 6, irisSize: 0.5 }));

      // The buttons where the straps meet the bib.
      const button = surface(torso, [0.078 * s, 1.352, 0], [0, 0, 1], 0.008);

      if (button) {
        extras.push([ball, { at: button, scale: [0.009, 0.009, 0.004] }, [2, 10]]);
      }
    });

    return concat([
      torso,
      sculpt({ shapes: head, paints, step: 0.0045, skeleton: FARMER.skeleton }),
      sculpt({ shapes: hands, step: 0.004, skeleton: FARMER.skeleton }),
      details(extras),
    ]);
  },
};

// The cabbage (modelled at 0.34 across; the scene sizes it): a round, pale heart wrapped in leaves, the inner ones
// curling over it and the outer ones larger, cupped round it and opening a little at the top, each with a pale
// midrib. Joint 1 is the ring of outer leaves (they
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
// the gunwale between them, with a rail along it, stem posts, a keel, floorboards from end to end, and two rowing
// stations, one towards each end (a thwart and a pair of oarlocks), so that the rower always faces the bank he
// leaves. Materials: 0 paint, 1 wood (inside, thwarts), 2 floorboards, 3 dark wood (rails, stems, keel), 4 metal
// (oarlocks).
export const HULL = { length: 1.7, beam: 0.55, sheer: 0.17, rise: 0.12, keel: -0.24, rocker: 0.25, thickness: 0.025, floor: -0.143 };

// Along the boat (metres from its middle, towards the end the rower faces): his thwart, its oarlocks (ahead of him),
// where one steps in at the near end, where the cabbage is set down (behind his back) and where an animal stands (at
// the far end); and how far above the gunwale an oar turns in its oarlock.
export const ROWING = { seat: 0.5, oarlocks: 0.8, near: 1.25, cabbage: 0.12, cargo: 1.0, lift: 0.1 };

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

// Where an oar turns, in the boat's metres: in the oarlock on the side `side` (1 or -1, across the boat) of the
// rowing station at the end `end` (1 or -1, along it).
export function oarlock(side, end) {
  const u = ROWING.oarlocks / HULL.length;

  return [end * ROWING.oarlocks, HULL.sheer + HULL.rise * u * u + ROWING.lift, side * hullBeam(u)];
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
    const x = -1.4 + (2.8 * i) / N;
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
      [floorboards(), {}, [0, 2]],
      thwart(ROWING.seat),
      thwart(-ROWING.seat),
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

    // The oarlocks: a pin and its fork on each gunwale, at both rowing stations.
    [-1, 1].forEach(end => [-1, 1].forEach(s => {
      const [x, y, z] = oarlock(s, end);

      parts.push(
        [tube([[x, y - ROWING.lift, z], [x, y - 0.008, z]], [0.012, 0.012], 6), {}, [0, 4]],
        [torus(0.024, 0.006, 16, 6), { at: [x, y, z], turn: [0, 0, Math.PI / 2] }, [0, 4]],
      );
    }));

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
