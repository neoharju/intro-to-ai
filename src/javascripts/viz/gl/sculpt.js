// Sculpted figures: a body drawn as a field of signed distance, ellipsoids and rounded cones melted into one another
// with a smooth minimum, as clay is worked rather than as parts that pierce each other, and turned into a mesh once,
// when the scene is made (in the worker), by surface nets: the field is sampled on a grid (only near the shapes: a
// coarse grid of buckets lists which shapes can matter where), each cell that the surface crosses gets a vertex
// where its edges cross it, every crossed edge joins the four cells round it with a quad, and each vertex is drawn
// onto the surface and given the field's gradient as its normal.
//
// Each vertex also learns what it is: the material of the shape whose surface is nearest (or of a "paint", a shape
// that only colours what lies inside it: a saddle of dark fur, a pale belly, the stripes on a goat's face), and the
// bones that move it: that shape's, and blended towards the nearest shape of another bone where they meet, so that a
// knee or an elbow bends smoothly (figures.js skins with two bones a vertex). Its tag is [bone, material, weight of
// the second bone, second bone].
//
// A shape: { kind: 'ellipsoid', at, r: [rx, ry, rz], turn } or { kind: 'cone', a, b, r: [r1, r2] }, with k, the
// width of its blend into what is already there, and its bone and material.

const smin = (a, b, k) => {
  if (k <= 0) {
    return Math.min(a, b);
  }

  const h = Math.max(k - Math.abs(a - b), 0) / k;

  return Math.min(a, b) - h * h * k * 0.25;
};

// The rotation matrix (row-major) of turns about x, then y, then z, and its transpose (the inverse).
function rotation([rx, ry, rz]) {
  const [cx, sx, cy, sy, cz, sz] = [Math.cos(rx), Math.sin(rx), Math.cos(ry), Math.sin(ry), Math.cos(rz), Math.sin(rz)];

  return [
    cz * cy, cz * sy * sx - sz * cx, cz * sy * cx + sz * sx,
    sz * cy, sz * sy * sx + cz * cx, sz * sy * cx - cz * sx,
    -sy, cy * sx, cy * cx,
  ];
}

// A shape made ready: its constants, its distance function and its box.
function prepare(shape) {
  const s = { ...shape, k: shape.k ?? 0.03, bone: shape.bone ?? 0, material: shape.material ?? 0 };

  if (shape.kind === 'ellipsoid') {
    const [rx, ry, rz] = shape.r;
    const m = shape.turn ? rotation(shape.turn) : null;
    const reach = Math.max(rx, ry, rz);

    Object.assign(s, {
      cx: shape.at[0], cy: shape.at[1], cz: shape.at[2], rx, ry, rz,
      // Into the ellipsoid's own frame: the transpose of its turn.
      m: m ? [m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]] : null,
      box: [shape.at[0] - reach, shape.at[1] - reach, shape.at[2] - reach, shape.at[0] + reach, shape.at[1] + reach, shape.at[2] + reach],
    });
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

// The signed distance from (x, y, z) to a shape (for the ellipsoid, Quilez's bound; for the rounded cone, exact).
function distance(s, x, y, z) {
  if (s.kind === 'ellipsoid') {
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

// The mesh of the sculpture: shapes melted together, paints, and the grid's spacing (metres).
export function sculpt({ shapes, paints = [], step = 0.012 }) {
  const list = shapes.map(prepare);
  const painted = paints.map(prepare);
  const h = step;
  const margin = 3 * h;
  const lo = [Infinity, Infinity, Infinity];
  const hi = [-Infinity, -Infinity, -Infinity];

  list.forEach(s => {
    for (let a = 0; a < 3; a++) {
      lo[a] = Math.min(lo[a], s.box[a] - s.k);
      hi[a] = Math.max(hi[a], s.box[a + 3] + s.k);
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
          const grow = s.k + 2 * h;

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

  const field = (x, y, z, near) => {
    let d = 1e9;

    for (let n = 0; n < near.length; n++) {
      const s = list[near[n]];

      d = smin(d, distance(s, x, y, z), s.k);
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

  // Each vertex drawn onto the surface (a step of Newton's method), its normal the field's gradient, its material
  // and its bones.
  const count = points.length / 3;
  const positions = new Float32Array(count * 3);
  const normals = new Float32Array(count * 3);
  const extra = new Float32Array(count * 4);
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
        x -= (f * gx) / g2;
        y -= (f * gy) / g2;
        z -= (f * gz) / g2;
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

    // The nearest shape gives the material and the first bone; the nearest of another bone, the second.
    let first = -1;
    let dFirst = Infinity;

    for (let n = 0; n < near.length; n++) {
      const dn = distance(list[near[n]], x, y, z);

      if (dn < dFirst) {
        dFirst = dn;
        first = near[n];
      }
    }

    let second = -1;
    let dSecond = Infinity;

    for (let n = 0; n < near.length; n++) {
      const s = list[near[n]];

      if (first >= 0 && s.bone !== list[first].bone) {
        const dn = distance(s, x, y, z);

        if (dn < dSecond) {
          dSecond = dn;
          second = near[n];
        }
      }
    }

    const shape = first >= 0 ? list[first] : list[0];
    let material = shape.material;

    for (let p = 0; p < painted.length; p++) {
      if (distance(painted[p], x, y, z) < 0) {
        material = painted[p].material;
      }
    }

    const width = Math.max(shape.k, 0.03);
    const t = second >= 0 ? Math.min(1, Math.max(0, (dSecond - dFirst) / width)) : 1;
    const weight = 0.5 * (1 - t * t * (3 - 2 * t));

    extra[v * 4] = shape.bone;
    extra[v * 4 + 1] = material;
    extra[v * 4 + 2] = weight;
    extra[v * 4 + 3] = second >= 0 ? list[second].bone : shape.bone;
  }

  return {
    positions,
    normals,
    indices: count > 65535 ? new Uint32Array(indices) : new Uint16Array(indices),
    extra,
  };
}

// Meshes joined into one (each with its own tags, all of the same length).
export function concat(meshes) {
  const vertices = meshes.reduce((sum, m) => sum + m.positions.length / 3, 0);
  const total = meshes.reduce((sum, m) => sum + m.indices.length, 0);
  const width = meshes[0].extra.length / (meshes[0].positions.length / 3);
  const positions = new Float32Array(vertices * 3);
  const normals = new Float32Array(vertices * 3);
  const extra = new Float32Array(vertices * width);
  const indices = vertices > 65535 ? new Uint32Array(total) : new Uint16Array(total);
  let base = 0;
  let offset = 0;

  meshes.forEach(m => {
    const n = m.positions.length / 3;

    positions.set(m.positions, base * 3);
    normals.set(m.normals, base * 3);
    extra.set(m.extra, base * width);

    for (let i = 0; i < m.indices.length; i++) {
      indices[offset + i] = m.indices[i] + base;
    }

    base += n;
    offset += m.indices.length;
  });

  return { positions, normals, indices, extra };
}
