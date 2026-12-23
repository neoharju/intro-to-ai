// Sculpted figures: a body drawn as a field of signed distance, ellipsoids, rounded boxes and rounded cones melted
// into one another with a smooth minimum, as clay is worked rather than as parts that pierce each other, and turned
// into a mesh once, when the scene is made (in the worker), by surface nets: the field is sampled on a grid (only
// near the shapes: a coarse grid of buckets lists which shapes can matter where), each cell that the surface
// crosses gets a vertex where its edges cross it, every crossed edge joins the four cells round it with a quad, and
// each vertex is drawn onto the surface and given the field's gradient as its normal.
//
// The clay knows the skeleton. The shapes of one bone melt together (and a shape can also carve its bone instead: an
// eye socket, the line of a mouth, the cleft of a hoof), and a bone melts into its parent at their joint; but bones
// that are not joined never melt into each other, so a hand that hangs beside the hip stays a hand, and the hip
// stays whole when the arm swings away from it. (Without a skeleton every shape melts into every other.)
//
// Each vertex also learns what it is: the material of the nearest shape, or of a "paint", a shape that only colours
// what lies inside it (a saddle of dark fur, a pale belly, the stripes on a goat's face, the bib of a pair of
// dungarees), with an edge that is soft and, for fur, ragged, and that can be kept to some bones (the bib to the
// chest, not the arm that hangs over it); a paint can also raise the surface a little, a layer over what is there
// (the bib, the straps and the collar, a beard); and the bones that move it: its own, and blended towards the bone it
// is joined to where they meet, so that a knee or an elbow bends smoothly (figures.js skins with two bones a vertex).
// Its tag packs [first bone + 16 x second bone, material + 16 x second material, weight of the second bone, weight
// of the first material].
//
// A shape: { kind: 'ellipsoid', at, r: [rx, ry, rz], turn }, { kind: 'box', at, r: half sizes, round, turn } or
// { kind: 'cone', a, b, r: [r1, r2] }, with k, the width of its blend into what is already there, its bone and its
// material, and cut: true for a shape that carves (after every shape that adds, unless a shape that adds is given a
// later layer: eyelids, added after the sockets are carved). A paint: a shape with its material and, optionally,
// soft (the half-width of its edge), ragged (how far noise moves the edge, and grain, how fine that noise is), raise
// (how far it lifts the surface) and bones (the only bones it colours).

const smin = (a, b, k) => {
  if (k <= 0) {
    return Math.min(a, b);
  }

  const h = Math.max(k - Math.abs(a - b), 0) / k;

  return Math.min(a, b) - h * h * k * 0.25;
};

const smoothstep = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));

  return t * t * (3 - 2 * t);
};

// The rotation matrix (row-major) of turns about x, then y, then z.
function rotation([rx, ry, rz]) {
  const [cx, sx, cy, sy, cz, sz] = [Math.cos(rx), Math.sin(rx), Math.cos(ry), Math.sin(ry), Math.cos(rz), Math.sin(rz)];

  return [
    cz * cy, cz * sy * sx - sz * cx, cz * sy * cx + sz * sx,
    sz * cy, sz * sy * sx + cz * cx, sz * sy * cx - cz * sx,
    -sy, cy * sx, cy * cx,
  ];
}

// Value noise in three dimensions, from -1 to 1: the raggedness of an edge of fur, the mottling of a coat.
function hash(i, j, k) {
  let h = Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(k, 1274126177);

  h = Math.imul(h ^ (h >>> 13), 1274126177);

  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export function noise(x, y, z) {
  const i = Math.floor(x);
  const j = Math.floor(y);
  const k = Math.floor(z);
  const fx = x - i;
  const fy = y - j;
  const fz = z - k;
  const u = fx * fx * (3 - 2 * fx);
  const v = fy * fy * (3 - 2 * fy);
  const w = fz * fz * (3 - 2 * fz);
  const lerp = (a, b, t) => a + (b - a) * t;
  const plane = kk => lerp(lerp(hash(i, j, kk), hash(i + 1, j, kk), u), lerp(hash(i, j + 1, kk), hash(i + 1, j + 1, kk), u), v);

  return lerp(plane(k), plane(k + 1), w) * 2 - 1;
}

// A shape made ready: its constants, its distance function and its box.
function prepare(shape) {
  const s = { ...shape, k: shape.k ?? 0.03, bone: shape.bone ?? 0, material: shape.material ?? 0, own: shape.material !== undefined };

  if (shape.kind === 'ellipsoid' || shape.kind === 'box') {
    const [rx, ry, rz] = shape.r;
    const m = shape.turn ? rotation(shape.turn) : null;
    const reach = shape.kind === 'box' ? Math.hypot(rx, ry, rz) : Math.max(rx, ry, rz);
    const round = shape.kind === 'box' ? Math.min(shape.round ?? 0.004, rx, ry, rz) : 0;

    Object.assign(s, {
      cx: shape.at[0], cy: shape.at[1], cz: shape.at[2], rx: rx - round, ry: ry - round, rz: rz - round, round,
      // Into the shape's own frame: the transpose of its turn.
      m: m ? [m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]] : null,
      box: [shape.at[0] - reach, shape.at[1] - reach, shape.at[2] - reach, shape.at[0] + reach, shape.at[1] + reach, shape.at[2] + reach],
    });

    if (shape.kind === 'ellipsoid') {
      Object.assign(s, { rx, ry, rz });
    }
  } else {
    const [ax, ay, az] = shape.a;
    const [bx, by, bz] = shape.b;
    const [r1, r2] = shape.r;
    const bax = bx - ax;
    const bay = by - ay;
    const baz = bz - az;
    const l2 = bax * bax + bay * bay + baz * baz;
    const rr = r1 - r2;

    Object.assign(s, {
      ax, ay, az, bax, bay, baz, l2, rr, a2: l2 - rr * rr, il2: 1 / l2, r1, r2,
      box: [Math.min(ax - r1, bx - r2), Math.min(ay - r1, by - r2), Math.min(az - r1, bz - r2),
        Math.max(ax + r1, bx + r2), Math.max(ay + r1, by + r2), Math.max(az + r1, bz + r2)],
    });
  }

  return s;
}

// The signed distance from (x, y, z) to a shape (for the ellipsoid, Quilez's bound; the rounded box and the rounded
// cone, exact).
function distance(s, x, y, z) {
  if (s.kind === 'ellipsoid' || s.kind === 'box') {
    let px = x - s.cx;
    let py = y - s.cy;
    let pz = z - s.cz;

    if (s.m) {
      const m = s.m;
      const qx = m[0] * px + m[1] * py + m[2] * pz;
      const qy = m[3] * px + m[4] * py + m[5] * pz;
      const qz = m[6] * px + m[7] * py + m[8] * pz;

      px = qx;
      py = qy;
      pz = qz;
    }

    if (s.kind === 'box') {
      const qx = Math.abs(px) - s.rx;
      const qy = Math.abs(py) - s.ry;
      const qz = Math.abs(pz) - s.rz;
      const ox = Math.max(qx, 0);
      const oy = Math.max(qy, 0);
      const oz = Math.max(qz, 0);

      return Math.sqrt(ox * ox + oy * oy + oz * oz) + Math.min(Math.max(qx, qy, qz), 0) - s.round;
    }

    const ux = px / s.rx;
    const uy = py / s.ry;
    const uz = pz / s.rz;
    const k0 = Math.sqrt(ux * ux + uy * uy + uz * uz);
    const vx = ux / s.rx;
    const vy = uy / s.ry;
    const vz = uz / s.rz;
    const k1 = Math.sqrt(vx * vx + vy * vy + vz * vz);

    return k1 > 1e-12 ? (k0 * (k0 - 1)) / k1 : -Math.min(s.rx, s.ry, s.rz);
  }

  const pax = x - s.ax;
  const pay = y - s.ay;
  const paz = z - s.az;
  const yv = pax * s.bax + pay * s.bay + paz * s.baz;
  const zv = yv - s.l2;
  const xx = pax * s.l2 - s.bax * yv;
  const xy = pay * s.l2 - s.bay * yv;
  const xz = paz * s.l2 - s.baz * yv;
  const x2 = xx * xx + xy * xy + xz * xz;
  const y2 = yv * yv * s.l2;
  const z2 = zv * zv * s.l2;
  const k = Math.sign(s.rr) * s.rr * s.rr * x2;

  if (Math.sign(zv) * s.a2 * z2 > k) {
    return Math.sqrt(x2 + z2) * s.il2 - s.r2;
  }

  if (Math.sign(yv) * s.a2 * y2 < k) {
    return Math.sqrt(x2 + y2) * s.il2 - s.r1;
  }

  return (Math.sqrt(x2 * s.a2 * s.il2) + yv * s.rr) * s.il2 - s.r1;
}

// Where a point is from a paint's edge (negative inside), the edge ragged (and grown by `grow`); and how much of
// the point the paint covers (0 to 1), the edge soft.
function edgeOf(s, x, y, z, grow = 0) {
  const scale = s.grain ?? 70;

  return distance(s, x, y, z) - grow + (s.ragged ? s.ragged * (noise(x * scale, y * scale, z * scale)
    + 0.5 * noise(x * scale * 2.3 + 7.1, y * scale * 2.3 + 1.3, z * scale * 2.3 + 4.7)) : 0);
}

function cover(s, x, y, z, grow = 0) {
  const soft = s.soft ?? 0.003;

  return 1 - smoothstep(-soft, soft, edgeOf(s, x, y, z, grow));
}

// The mesh of the sculpture: shapes melted together, paints, the grid's spacing (metres), and the skeleton
// ([bone, parent, pivot, blend of the joint]) that says which bones melt into which.
export function sculpt({ shapes, paints = [], step = 0.012, skeleton = null }) {
  // The shapes in their layers (those that add, those that carve, then any that add after the carving); the sort
  // keeps their order within a layer.
  const layer = s => s.layer ?? (s.cut ? 1 : 0);
  const list = shapes.map(prepare).sort((a, b) => layer(a) - layer(b));
  const painted = paints.map(prepare);
  // The paints that raise the surface, with their boxes grown by their edges.
  const raised = painted.filter(p => p.raise).map(p => {
    const grow = (p.soft ?? 0.003) + 1.5 * (p.ragged ?? 0) + p.raise + 2 * step;

    return { p, box: p.box.map((v, i) => v + (i < 3 ? -grow : grow)) };
  });
  const parent = new Int8Array(16).fill(-1);
  const joint = new Float64Array(16).fill(0.03);
  const h = step;
  const margin = 3 * h;
  const lo = [Infinity, Infinity, Infinity];
  const hi = [-Infinity, -Infinity, -Infinity];

  if (skeleton) {
    skeleton.forEach(([bone, up, , blend]) => {
      parent[bone] = up;
      joint[bone] = blend ?? 0.03;
    });
  }

  // The bones that melt together: a bone and its parent (with a skeleton); every shape (without one).
  const group = s => (skeleton ? s.bone : 0);
  const joined = (a, b) => (skeleton ? parent[a] === b || parent[b] === a : a !== b);
  const reachOf = s => Math.max(s.k, skeleton ? joint[s.bone] : 0);

  list.forEach(s => {
    s.group = group(s);

    for (let a = 0; a < 3; a++) {
      lo[a] = Math.min(lo[a], s.box[a] - reachOf(s));
      hi[a] = Math.max(hi[a], s.box[a + 3] + reachOf(s));
    }
  });

  const origin = lo.map(v => v - margin);
  const nx = Math.ceil((hi[0] - lo[0] + 2 * margin) / h) + 1;
  const ny = Math.ceil((hi[1] - lo[1] + 2 * margin) / h) + 1;
  const nz = Math.ceil((hi[2] - lo[2] + 2 * margin) / h) + 1;

  // The buckets: a coarse grid, each listing the shapes whose box (grown by their blend and a margin) reaches it.
  const B = 6;
  const bx = Math.ceil(nx / B);
  const by = Math.ceil(ny / B);
  const bz = Math.ceil(nz / B);
  const buckets = new Array(bx * by * bz);
  const size = B * h;

  for (let k = 0; k < bz; k++) {
    for (let j = 0; j < by; j++) {
      for (let i = 0; i < bx; i++) {
        const x0 = origin[0] + i * size - h;
        const y0 = origin[1] + j * size - h;
        const z0 = origin[2] + k * size - h;
        const x1 = x0 + size + 2 * h;
        const y1 = y0 + size + 2 * h;
        const z1 = z0 + size + 2 * h;
        const near = [];

        list.forEach((s, n) => {
          const grow = reachOf(s) + 2 * h;

          if (s.box[0] - grow < x1 && s.box[3] + grow > x0 && s.box[1] - grow < y1 && s.box[4] + grow > y0
            && s.box[2] - grow < z1 && s.box[5] + grow > z0) {
            near.push(n);
          }
        });

        buckets[i + bx * (j + by * k)] = near;
      }
    }
  }

  const bucketAt = (x, y, z) => {
    const i = Math.min(bx - 1, Math.max(0, Math.floor((x - origin[0]) / size)));
    const j = Math.min(by - 1, Math.max(0, Math.floor((y - origin[1]) / size)));
    const k = Math.min(bz - 1, Math.max(0, Math.floor((z - origin[2]) / size)));

    return buckets[i + bx * (j + by * k)];
  };

  // The field: each bone's shapes melted (or carved), then the bones joined, a bone melting into its parent only.
  const F = new Float64Array(16);

  const field = (x, y, z, near) => {
    let touched = 0;

    for (let n = 0; n < near.length; n++) {
      const s = list[near[n]];
      const g = s.group;
      const bit = 1 << g;

      if (!(touched & bit)) {
        if (!s.cut) {
          F[g] = distance(s, x, y, z);
          touched |= bit;
        }
      } else if (s.cut) {
        F[g] = -smin(-F[g], distance(s, x, y, z), s.k);
      } else {
        F[g] = smin(F[g], distance(s, x, y, z), s.k);
      }
    }

    let d = 1e9;
    let nearest = 0;

    for (let g = 0; g < 16; g++) {
      if ((touched & (1 << g)) && F[g] < d) {
        d = F[g];
        nearest = g;
      }
    }

    if (skeleton) {
      for (let g = 1; g < 16; g++) {
        const p = parent[g];

        if (p > 0 && (touched & (1 << g)) && (touched & (1 << p))) {
          d = Math.min(d, smin(F[g], F[p], joint[g]));
        }
      }
    }

    // The layers: the paints that raise the surface where they cover it (on their bones only).
    for (let r = 0; r < raised.length; r++) {
      const { p, box } = raised[r];

      if (x > box[0] && x < box[3] && y > box[1] && y < box[4] && z > box[2] && z < box[5]
        && (!p.bones || p.bones.includes(nearest))) {
        d -= p.raise * cover(p, x, y, z);
      }
    }

    return d;
  };

  const at = (x, y, z) => field(x, y, z, bucketAt(x, y, z));

  // The field on the grid (far from every shape, simply "outside").
  const values = new Float32Array(nx * ny * nz);
  const index = (i, j, k) => i + nx * (j + ny * k);

  for (let k = 0; k < nz; k++) {
    for (let j = 0; j < ny; j++) {
      for (let i = 0; i < nx; i++) {
        const near = buckets[Math.min(bx - 1, Math.floor(i / B)) + bx * (Math.min(by - 1, Math.floor(j / B)) + by * Math.min(bz - 1, Math.floor(k / B)))];

        values[index(i, j, k)] = near.length ? field(origin[0] + i * h, origin[1] + j * h, origin[2] + k * h, near) : size;
      }
    }
  }

  // A vertex in each cell that the surface crosses: the mean of the points where it crosses the cell's edges.
  const cells = new Int32Array((nx - 1) * (ny - 1) * (nz - 1)).fill(-1);
  const cell = (i, j, k) => i + (nx - 1) * (j + (ny - 1) * k);
  const corners = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]];
  const edges = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  const d = new Float64Array(8);
  const points = [];

  for (let k = 0; k < nz - 1; k++) {
    for (let j = 0; j < ny - 1; j++) {
      for (let i = 0; i < nx - 1; i++) {
        let inside = 0;

        for (let c = 0; c < 8; c++) {
          d[c] = values[index(i + corners[c][0], j + corners[c][1], k + corners[c][2])];
          inside += d[c] < 0 ? 1 : 0;
        }

        if (inside === 0 || inside === 8) {
          continue;
        }

        let sx = 0;
        let sy = 0;
        let sz = 0;
        let count = 0;

        for (let e = 0; e < 12; e++) {
          const [c0, c1] = edges[e];

          if ((d[c0] < 0) !== (d[c1] < 0)) {
            const t = d[c0] / (d[c0] - d[c1]);

            sx += corners[c0][0] + (corners[c1][0] - corners[c0][0]) * t;
            sy += corners[c0][1] + (corners[c1][1] - corners[c0][1]) * t;
            sz += corners[c0][2] + (corners[c1][2] - corners[c0][2]) * t;
            count += 1;
          }
        }

        cells[cell(i, j, k)] = points.length / 3;
        points.push(origin[0] + (i + sx / count) * h, origin[1] + (j + sy / count) * h, origin[2] + (k + sz / count) * h);
      }
    }
  }

  // The quads: each grid edge that the surface crosses joins the four cells round it, wound to face outwards.
  const indices = [];
  const quad = (a, b, c, e, ax, ay, az) => {
    if (a < 0 || b < 0 || c < 0 || e < 0) {
      return;
    }

    const P = v => [points[v * 3], points[v * 3 + 1], points[v * 3 + 2]];
    const [pa, pb, pc, pe] = [P(a), P(b), P(c), P(e)];
    const u = [pc[0] - pa[0], pc[1] - pa[1], pc[2] - pa[2]];
    const w = [pe[0] - pb[0], pe[1] - pb[1], pe[2] - pb[2]];
    const n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];

    if (n[0] * ax + n[1] * ay + n[2] * az >= 0) {
      indices.push(a, b, c, a, c, e);
    } else {
      indices.push(a, c, b, a, e, c);
    }
  };

  for (let k = 0; k < nz; k++) {
    for (let j = 0; j < ny; j++) {
      for (let i = 0; i < nx; i++) {
        const v = values[index(i, j, k)];

        // Along x.
        if (i < nx - 1 && j > 0 && k > 0 && j < ny - 1 && k < nz - 1 && (v < 0) !== (values[index(i + 1, j, k)] < 0)) {
          const s = v < 0 ? 1 : -1;

          quad(cells[cell(i, j - 1, k - 1)], cells[cell(i, j, k - 1)], cells[cell(i, j, k)], cells[cell(i, j - 1, k)], s, 0, 0);
        }

        // Along y.
        if (j < ny - 1 && i > 0 && k > 0 && i < nx - 1 && k < nz - 1 && (v < 0) !== (values[index(i, j + 1, k)] < 0)) {
          const s = v < 0 ? 1 : -1;

          quad(cells[cell(i - 1, j, k - 1)], cells[cell(i, j, k - 1)], cells[cell(i, j, k)], cells[cell(i - 1, j, k)], 0, s, 0);
        }

        // Along z.
        if (k < nz - 1 && i > 0 && j > 0 && i < nx - 1 && j < ny - 1 && (v < 0) !== (values[index(i, j, k + 1)] < 0)) {
          const s = v < 0 ? 1 : -1;

          quad(cells[cell(i - 1, j - 1, k)], cells[cell(i, j - 1, k)], cells[cell(i, j, k)], cells[cell(i - 1, j, k)], 0, 0, s);
        }
      }
    }
  }

  // Each vertex drawn onto the surface (steps of Newton's method), its normal the field's gradient, its materials
  // and its bones.
  const count = points.length / 3;
  const positions = new Float32Array(count * 3);
  const normals = new Float32Array(count * 3);
  const extra = new Float32Array(count * 4);
  // Each vertex's two materials and how much of the second it is.
  const first = new Uint8Array(count);
  const second = new Uint8Array(count);
  const mix = new Float32Array(count);
  const e = h * 0.5;

  for (let v = 0; v < count; v++) {
    let x = points[v * 3];
    let y = points[v * 3 + 1];
    let z = points[v * 3 + 2];

    for (let iteration = 0; iteration < 2; iteration++) {
      const near = bucketAt(x, y, z);
      const f = field(x, y, z, near);
      const gx = (field(x + e, y, z, near) - field(x - e, y, z, near)) / (2 * e);
      const gy = (field(x, y + e, z, near) - field(x, y - e, z, near)) / (2 * e);
      const gz = (field(x, y, z + e, near) - field(x, y, z - e, near)) / (2 * e);
      const g2 = gx * gx + gy * gy + gz * gz;

      if (g2 > 1e-12 && Math.abs(f) < 2 * h) {
        // (At most a cell: in a cleft, half-way between its walls, the field is flat, and a step would go far astray.)
        const k = f / Math.max(g2, (Math.abs(f) * Math.sqrt(g2)) / h);

        x -= k * gx;
        y -= k * gy;
        z -= k * gz;
      }
    }

    const near = bucketAt(x, y, z);
    const gx = at(x + e, y, z) - at(x - e, y, z);
    const gy = at(x, y + e, z) - at(x, y - e, z);
    const gz = at(x, y, z + e) - at(x, y, z - e);
    const length = Math.sqrt(gx * gx + gy * gy + gz * gz) || 1;

    positions[v * 3] = x;
    positions[v * 3 + 1] = y;
    positions[v * 3 + 2] = z;
    normals[v * 3] = gx / length;
    normals[v * 3 + 1] = gy / length;
    normals[v * 3 + 2] = gz / length;

    // The nearest shape that adds gives the material and the first bone; a carving whose surface is nearer, and
    // that has a material of its own, gives that (the inside of a mouth or of an ear); the nearest shape of a bone
    // joined to the first gives the second bone.
    let nearest = -1;
    let dFirst = Infinity;
    let carved = -1;
    let dCarved = Infinity;

    for (let n = 0; n < near.length; n++) {
      const s = list[near[n]];
      const dn = distance(s, x, y, z);

      if (s.cut) {
        if (s.own && Math.abs(dn) < dCarved) {
          dCarved = Math.abs(dn);
          carved = near[n];
        }
      } else if (dn < dFirst) {
        dFirst = dn;
        nearest = near[n];
      }
    }

    const shape = nearest >= 0 ? list[nearest] : list[0];
    let partner = -1;
    let dSecond = Infinity;

    for (let n = 0; n < near.length; n++) {
      const s = list[near[n]];

      if (!s.cut && s.bone !== shape.bone && joined(s.bone, shape.bone)) {
        const dn = distance(s, x, y, z);

        if (dn < dSecond) {
          dSecond = dn;
          partner = near[n];
        }
      }
    }

    let a = carved >= 0 && dCarved < Math.abs(dFirst) ? list[carved].material : shape.material;
    let b = a;
    let paint = 0;

    // The paints, in order, each over what is there: a mix of at most two materials survives. A vertex just outside
    // a paint takes its material too, unmixed, so that every triangle across the edge mixes the same two (a
    // triangle takes its pair of materials from one of its corners).
    for (let p = 0; p < painted.length; p++) {
      const s = painted[p];

      if (s.bones && !s.bones.includes(shape.bone)) {
        continue;
      }

      // (A paint that raises the surface colours the step it makes too.)
      const soft = s.soft ?? 0.003;
      const edge = edgeOf(s, x, y, z, s.raise ? 2 * soft : 0);
      const amount = 1 - smoothstep(-soft, soft, edge);

      if (amount <= 0) {
        if (a === b && edge < soft + 2.5 * h) {
          b = s.material;
        }

        continue;
      }

      if (a === b) {
        paint = 0;
      }

      if (s.material === b && a !== b) {
        paint += (1 - paint) * amount;
      } else if (s.material === a) {
        paint *= 1 - amount;
      } else if (amount >= paint) {
        if (paint > 0.5) {
          a = b;
        }

        b = s.material;
        paint = amount;
      }
    }

    if (paint <= 0.002) {
      paint = 0;
    }

    const bone = shape.bone;
    const other = partner >= 0 ? list[partner].bone : bone;
    const child = parent[other] === bone ? other : bone;
    const width = Math.max(skeleton ? joint[child] * 1.5 : shape.k, 0.03);
    const t = partner >= 0 ? Math.min(1, Math.max(0, (dSecond - dFirst) / width)) : 1;

    extra[v * 4] = bone + 16 * other;
    extra[v * 4 + 2] = 0.5 * (1 - t * t * (3 - 2 * t));
    first[v] = a;
    second[v] = b;
    mix[v] = paint;
  }

  agree(indices, first, second, mix);

  for (let v = 0; v < count; v++) {
    extra[v * 4 + 1] = first[v] + 16 * second[v];
    extra[v * 4 + 3] = 1 - mix[v];
  }

  return {
    positions,
    normals,
    indices: count > 65535 ? new Uint32Array(indices) : new Uint16Array(indices),
    extra,
  };
}

// The materials of the triangles made to agree. A triangle is drawn with the two materials of one of its corners
// (they are whole numbers, which cannot be blended), and with the blend between them of each corner; so the
// corners of a triangle must name the same two materials, in the same order, or the triangle is coloured wrongly
// (a sawtooth along the edge of a marking, a stripe where two parts of the same colour meet). Each triangle that
// holds two materials votes for that pair at its corners; each corner takes the pair it got most votes for (of
// those that can say what it is); then each triangle is drawn from a corner whose pair says what all three are.
function agree(indices, first, second, mix) {
  const holds = (v, m) => (first[v] === m && mix[v] < 0.999) || (second[v] === m && mix[v] > 0.001);
  const votes = new Map();
  const vote = (v, pair) => {
    const key = v * 256 + pair;

    votes.set(key, (votes.get(key) || 0) + 1);
  };

  for (let i = 0; i < indices.length; i += 3) {
    const found = [];

    for (let k = 0; k < 3; k++) {
      const v = indices[i + k];

      [first[v], second[v]].forEach(m => {
        if (holds(v, m) && !found.includes(m)) {
          found.push(m);
        }
      });
    }

    if (found.length === 2) {
      const pair = Math.min(found[0], found[1]) * 16 + Math.max(found[0], found[1]);

      for (let k = 0; k < 3; k++) {
        vote(indices[i + k], pair);
      }
    }
  }

  const best = new Map();

  votes.forEach((n, key) => {
    const v = Math.floor(key / 256);
    const pair = key % 256;
    const a = pair >> 4;
    const b = pair & 15;
    // The pair can say what the vertex is only if it holds no other material.
    const fits = [first[v], second[v]].every(m => !holds(v, m) || m === a || m === b);

    if (fits && n > (best.get(v) || [0])[0]) {
      best.set(v, [n, a, b]);
    }
  });

  best.forEach(([, a, b], v) => {
    const amount = (second[v] === b ? mix[v] : 0) + (first[v] === b ? 1 - mix[v] : 0);

    first[v] = a;
    second[v] = b;
    mix[v] = Math.min(1, amount);
  });

  // Each triangle drawn from a corner (the last: the provoking vertex) whose pair says what all three are.
  const says = (c, v) => (mix[v] >= 0.999 || first[v] === first[c]) && (mix[v] <= 0.001 || second[v] === second[c]);

  for (let i = 0; i < indices.length; i += 3) {
    const [p, q, r] = [indices[i], indices[i + 1], indices[i + 2]];

    if (!(says(r, p) && says(r, q))) {
      if (says(p, q) && says(p, r)) {
        indices[i] = q;
        indices[i + 1] = r;
        indices[i + 2] = p;
      } else if (says(q, p) && says(q, r)) {
        indices[i] = r;
        indices[i + 1] = p;
        indices[i + 2] = q;
      }
    }
  }
}

// Where a sculpture's surface is, seen from far along a direction: the outermost of its vertices within `radius` of
// the line through (x, y, z) along (dx, dy, dz) (a unit vector, pointing out of the surface), or null. For details
// that must sit on the surface: a button on a bib, a bell on a collar.
export function surface(mesh, [x, y, z], [dx, dy, dz], radius = 0.01) {
  const p = mesh.positions;
  let best = null;
  let reach = -Infinity;

  for (let i = 0; i < p.length; i += 3) {
    const ox = p[i] - x;
    const oy = p[i + 1] - y;
    const oz = p[i + 2] - z;
    const along = ox * dx + oy * dy + oz * dz;
    const ax = ox - along * dx;
    const ay = oy - along * dy;
    const az = oz - along * dz;

    if (ax * ax + ay * ay + az * az < radius * radius && along > reach) {
      reach = along;
      best = [x + along * dx, y + along * dy, z + along * dz];
    }
  }

  return best;
}

// Meshes joined into one (each with its own tags, all of the same length; `skin`, four numbers a vertex, if one of
// them brings it).
export function concat(meshes) {
  const vertices = meshes.reduce((sum, m) => sum + m.positions.length / 3, 0);
  const indices = new (vertices > 65535 ? Uint32Array : Uint16Array)(meshes.reduce((sum, m) => sum + m.indices.length, 0));
  // One of the numbers that each vertex brings, `none` where a mesh does not have it.
  const joined = (name, width, none) => {
    if (!meshes.some(m => m[name])) {
      return null;
    }

    const data = new Float32Array(vertices * width).fill(none);
    let base = 0;

    meshes.forEach(m => {
      if (m[name]) {
        data.set(m[name], base * width);
      }

      base += m.positions.length / 3;
    });

    return data;
  };
  let base = 0;
  let offset = 0;

  meshes.forEach(m => {
    for (let i = 0; i < m.indices.length; i++) {
      indices[offset + i] = m.indices[i] + base;
    }

    base += m.positions.length / 3;
    offset += m.indices.length;
  });

  return {
    positions: joined('positions', 3, 0), normals: joined('normals', 3, 0), indices,
    extra: joined('extra', meshes[0].extra.length / (meshes[0].positions.length / 3), 0),
    skin: joined('skin', 4, 1), flow: joined('flow', 3, 0), open: joined('open', 1, 1),
  };
}
