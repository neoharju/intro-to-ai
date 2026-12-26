// The sculptor's shorthand, for the characters (characters.js, wolf.js) and for whatever else is sculpted: shapes and
// paints for sculpt.js in a line each, mirrored pairs, small vectors, and the details that are too fine for a
// sculpture's grid (eyes, claws, horns), merged with the tags of a sculpture.
import { sphere } from './geometry';
import { lathe, merge } from './shapes';

export const ball = sphere(1, 22, 14);
export const cone = (radius, height) => lathe([[0, 0], [radius, 0], [0, height]], 16, 1);
export const mirror = (points, sign) => points.map(([x, y, z]) => [x * sign, y, z]);

// Mirrored shapes: the same shape on the left (+x) and on the right, with their bones.
export const pair = (shape, left, right) => [mirrorShape(shape, 1, left), mirrorShape(shape, -1, right)];

function mirrorShape(shape, s, bone) {
  const turned = p => [p[0] * s, p[1], p[2]];
  const out = { ...shape, bone: bone ?? shape.bone };

  if (shape.at) {
    out.at = turned(shape.at);
    out.turn = shape.turn ? [shape.turn[0], shape.turn[1] * s, shape.turn[2] * s] : undefined;
  }

  if (shape.a) {
    out.a = turned(shape.a);
    out.b = turned(shape.b);
  }

  return out;
}

export const E = (at, r, k, bone, material, turn) => ({ kind: 'ellipsoid', at, r, k, bone, material, turn });
export const C = (a, b, r, k, bone, material) => ({ kind: 'cone', a, b, r, k, bone, material });
export const B = (at, r, round, k, bone, material, turn) => ({ kind: 'box', at, r, round, k, bone, material, turn });
// A shape that carves its bone (with the material of what it lays bare, if it has one); a shape added after the
// carving (an eyelid over its socket).
export const cut = shape => ({ ...shape, cut: true });
export const after = shape => ({ ...shape, layer: 2 });
// A paint: a shape that colours (and may raise) what lies inside it: { material, soft, ragged, grain, raise, bones }.
export const P = (shape, options) => ({ ...shape, ...options });
// A paint on both sides, kept to the bones of each side.
export const sides = (shape, left, right) => [{ ...mirrorShape(shape, 1), bones: left }, { ...mirrorShape(shape, -1), bones: right }];

// Small vectors, for the joints of the sculptures, and the steps that blend them.
export const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const unit = a => mul(a, 1 / (Math.hypot(...a) || 1));
export const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
export const flip = a => [-a[0], a[1], a[2]];
export const clamp = t => Math.min(1, Math.max(0, t));
export const ease = (a, b, x) => {
  const t = clamp((x - a) / (b - a));

  return t * t * (3 - 2 * t);
};

// Details merged with the tags of a sculpture (sculpt.js): one bone, one material each.
export const details = parts => merge(parts.map(([geometry, transform, [bone, material]]) => [geometry, transform, [bone, material, 0, 1]]));

// How an eye's opening closes towards its corners: its height at a share c of the reach is 1 - c ** ALMOND.
export const ALMOND = 1.8;
// The same with the highest point off the middle, as people's eyes have it: c is negative towards the inner corner.
export const almond = (c, skew = 0) => (1 - Math.min(1, Math.abs(c)) ** ALMOND) * (1 + skew * c);

// The axes of an eye: where it looks (unit), along the opening to its outer corner (raised by `slant`), and across it,
// upwards.
export function eyeAxes([ax, ay, az], side, slant) {
  const h = [side - ax * ax * side, -ay * ax * side, -az * ax * side];
  const l = Math.hypot(...h);
  const [hx, hy, hz] = h.map(v => v / l);
  const u = [(ay * hz - az * hy) * side, (az * hx - ax * hz) * side, (ax * hy - ay * hx) * side];
  const c = Math.cos(slant);
  const s = Math.sin(slant);

  return [[ax, ay, az], [hx * c + u[0] * s, hy * c + u[1] * s, hz * c + u[2] * s], [u[0] * c - hx * s, u[1] * c - hy * s, u[2] * c - hz * s]];
}

// A wet eye: the whole ball, each vertex of which knows where on the eye it is (its `skin`: along the opening, across
// it and towards what it looks at, in radii), so that a shader can draw the iris and what the cornea mirrors.
export function eyeball(at, radius, axis, side, slant, bone, material) {
  const mesh = sphere(1, 36, 24);
  const count = mesh.positions.length / 3;
  const [a, e, f] = eyeAxes(axis, side, slant);
  const positions = new Float32Array(count * 3);
  const normals = new Float32Array(count * 3);
  const skin = new Float32Array(count * 4);
  const extra = new Float32Array(count * 4);

  for (let v = 0; v < count; v++) {
    const d = mesh.positions.subarray(v * 3, v * 3 + 3);
    const along = k => d[0] * k[0] + d[1] * k[1] + d[2] * k[2];

    const [x, y, z] = [along(e), along(f), along(a)];
    // The cornea stands out of the ball in front of the iris, more curved than it: where it mirrors a light, the
    // glint is over the iris.
    const bulge = Math.max(0, 1 - (x * x + y * y) / 0.5) * (z > 0 ? 1 : 0);
    const k = 1 + 0.09 * bulge;
    const n = [0, 1, 2].map(i => d[i] + (d[i] - a[i] * z) * 0.45 * Math.min(1, bulge * 3));
    const l = Math.hypot(...n);

    skin.set([x, y, z, 0], v * 4);
    extra.set([bone, material, 0, 1], v * 4);
    normals.set(n.map(value => value / l), v * 3);
    positions.set([at[0] + d[0] * radius * k, at[1] + d[1] * radius * k, at[2] + d[2] * radius * k], v * 3);
  }

  return { positions, normals, indices: mesh.indices, extra, skin };
}

// The lids round an eye, as a ring: from the edge of the opening, wet against the ball, over the rim and out into the
// face. The opening is an almond: `outer` and `inner` its reach to the two corners (the inner one long: the tear duct),
// `upper` and `lower` its height above and below the middle; `rows` the ring's profile, each [how far out from the edge,
// how far off the ball, its material] (where the material changes the row is given twice, once in each). If given: `skew`,
// how much further each lid (the upper, the lower) reaches beside the middle than at it (almond); `floor(c)`, how far
// forward the rim lies at least at a share c of its reach (squared, in radii: the inner corner, the tear duct, lies forward
// on the side of the nose, the outer one runs back into the face); `around`, how many pieces go round. `lay`, if given, is
// lay(point, row): where a point of that row (counted from the edge) goes, to run the lids out into the face.
export function eyelids(at, radius, axis, side, slant, { outer, inner, upper, lower, rows, skew = [0, 0], floor = c => (c < 0 ? 0.3 : 0.02), around = 48 }, bone, lay = null) {
  const N = around;
  const [a, e, f] = eyeAxes(axis, side, slant);
  const positions = [];
  const normals = new Float32Array((N + 1) * rows.length * 3);
  const indices = [];

  for (let i = 0; i <= N; i++) {
    const c = Math.cos((i / N) * 2 * Math.PI);
    const s = Math.sin((i / N) * 2 * Math.PI);
    const x = c > 0 ? outer * c : inner * c;
    const y = s > 0 ? upper * almond(c, skew[0]) : -lower * almond(c, skew[1]);
    const n = [x / (outer * inner), y / (upper * lower) + s * 1e-3];
    const l = Math.hypot(...n) || 1;

    rows.forEach(([out, off], row) => {
      const px = x + (n[0] / l) * out;
      const py = y + (n[1] / l) * out;
      const pz = Math.sqrt(Math.max(radius * radius - px * px - py * py, radius * radius * floor(px / (px < 0 ? inner : outer)))) + off;
      const p = [at[0] + e[0] * px + f[0] * py + a[0] * pz, at[1] + e[1] * px + f[1] * py + a[1] * pz, at[2] + e[2] * px + f[2] * py + a[2] * pz];

      positions.push(...(lay ? lay(p, row) : p));
    });
  }

  const M = rows.length;
  const P = v => [positions[v * 3], positions[v * 3 + 1], positions[v * 3 + 2]];

  for (let i = 0; i < N; i++) {
    for (let j = 0; j < M - 1; j++) {
      const [p, q, r, t] = [i * M + j, i * M + j + 1, (i + 1) * M + j + 1, (i + 1) * M + j];

      [side > 0 ? [p, q, r] : [p, r, q], side > 0 ? [p, r, t] : [p, t, r]].forEach(triangle => {
        const [A, B0, C0] = triangle.map(P);
        const u = [B0[0] - A[0], B0[1] - A[1], B0[2] - A[2]];
        const w = [C0[0] - A[0], C0[1] - A[1], C0[2] - A[2]];
        const n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];

        indices.push(...triangle);
        triangle.forEach(v => n.forEach((value, k) => { normals[v * 3 + k] += value; }));
      });
    }
  }

  // The seam's two ends share their normals; then each is made a unit.
  for (let j = 0; j < M; j++) {
    for (let k = 0; k < 3; k++) {
      const sum = normals[j * 3 + k] + normals[(N * M + j) * 3 + k];

      normals[j * 3 + k] = sum;
      normals[(N * M + j) * 3 + k] = sum;
    }
  }

  for (let v = 0; v < normals.length; v += 3) {
    const l = Math.hypot(normals[v], normals[v + 1], normals[v + 2]) || 1;

    normals[v] /= l;
    normals[v + 1] /= l;
    normals[v + 2] /= l;
  }

  return {
    positions: new Float32Array(positions), normals, indices: new Uint16Array(indices),
    extra: new Float32Array(positions.length / 3 * 4).map((_, i) => [bone, rows[(i >> 2) % M][2], 0, 1][i % 4]), skin: null,
  };
}
