// Things laid on a sculpture, and cloth that drapes over it. A garment is sculpted like the body (sculpt.js), a little
// larger, cut open where it ends (clip), and then falls (drape): its threads are longer than the way they have to go
// (`slack`), so it buckles into folds where real clothes have too much length, over a shoe, behind a knee, above a belt,
// and it hangs from where it is held. This is position-based dynamics (Müller and others, 2007): each edge of the mesh
// keeps its length, sharp folds are smoothed out, the body stays inside. It is done once, when the site is built, on a
// mesh just fine enough for the folds, which is then made finer and smooth (refine) and turned in at its edges (hem).

// The direction in which a field (sculpt.js) grows at a point (a unit vector), and how fast.
export function slope(field, [x, y, z], e = 0.0008) {
  const g = [field(x + e, y, z) - field(x - e, y, z), field(x, y + e, z) - field(x, y - e, z), field(x, y, z + e) - field(x, y, z - e)];
  const l = Math.hypot(...g) || 1;

  return [g[0] / l, g[1] / l, g[2] / l, l / (2 * e)];
}

// A point brought to `off` metres above the surface of a field, along the field's gradient.
export function onto(field, point, off = 0, steps = 5) {
  let p = point;

  for (let i = 0; i < steps; i++) {
    const g = slope(field, p);
    const k = (field(...p) - off) / Math.max(0.35, g[3]);

    p = [p[0] - g[0] * k, p[1] - g[1] * k, p[2] - g[2] * k];
  }

  return p;
}

// The first point `off` metres above a field's surface on the way from `point` along `way` (a unit vector).
export function cast(field, point, way, off = 0) {
  let p = point;

  for (let i = 0; i < 40; i++) {
    const d = field(...p) - off;

    if (d < 0.0002) {
      break;
    }

    p = [p[0] + way[0] * d * 0.9, p[1] + way[1] * d * 0.9, p[2] + way[2] * d * 0.9];
  }

  return p;
}

// What a mesh may have for each of its vertices, and how many numbers each is.
const PARTS = { positions: 3, normals: 3, extra: 4, was: 3, crest: 1, edge: 2 };
const partsOf = mesh => Object.entries(PARTS).filter(([name]) => mesh[name]);
const indexed = (indices, count) => (count > 65535 ? new Uint32Array(indices) : new Uint16Array(indices));

// The edges of a mesh, each once: its two vertices, the corners across from it on either side (the second -1 where the mesh
// ends), and for each triangle the edges from its first, second and third corner on.
function edgesOf(indices, count) {
  const seen = new Map();
  const ends = [];
  const across = [];
  const sides = new Uint32Array(indices.length);

  for (let t = 0; t < indices.length; t += 3) {
    for (let k = 0; k < 3; k++) {
      const a = indices[t + k];
      const b = indices[t + ((k + 1) % 3)];
      const key = Math.min(a, b) * count + Math.max(a, b);
      let e = seen.get(key);

      if (e === undefined) {
        e = across.length / 2;
        seen.set(key, e);
        // (In the order in which the triangle goes round.)
        ends.push(a, b);
        across.push(indices[t + ((k + 2) % 3)], -1);
      } else {
        across[e * 2 + 1] = indices[t + ((k + 2) % 3)];
      }

      sides[t + k] = e;
    }
  }

  return { count: across.length / 2, ends: Uint32Array.from(ends), across: Int32Array.from(across), sides };
}

// The part of a mesh that is kept: the triangles whose middle passes `keep`.
export function trim(mesh, keep) {
  const { positions: p, indices } = mesh;
  const kept = [];
  const used = new Int32Array(p.length / 3).fill(-1);
  const old = [];

  for (let t = 0; t < indices.length; t += 3) {
    const [a, b, c] = [indices[t] * 3, indices[t + 1] * 3, indices[t + 2] * 3];

    if (keep([0, 1, 2].map(k => (p[a + k] + p[b + k] + p[c + k]) / 3))) {
      for (let k = 0; k < 3; k++) {
        const v = indices[t + k];

        if (used[v] < 0) {
          used[v] = old.length;
          old.push(v);
        }

        kept.push(used[v]);
      }
    }
  }

  const made = { ...mesh, indices: indexed(kept, old.length) };

  partsOf(mesh).forEach(([name, width]) => {
    made[name] = Float32Array.from({ length: old.length * width }, (_, i) => mesh[name][old[Math.floor(i / width)] * width + (i % width)]);
  });

  return made;
}

// A mesh cut along a line, as with scissors: the part where `inside` (of a point, metres) is positive.
export function clip(mesh, inside) {
  const { indices } = mesh;
  const count = mesh.positions.length / 3;
  const parts = partsOf(mesh);
  const data = Object.fromEntries(parts.map(([name]) => [name, Array.from(mesh[name])]));
  const p = data.positions;
  const at = v => p.slice(v * 3, v * 3 + 3);
  const value = Array.from({ length: count }, (_, v) => inside(at(v)));
  // Where the edge from a to b crosses the line.
  const crossing = (a, b) => {
    const [from, to] = [at(a), at(b)];
    let [t, low, high] = [0, 0, 1];

    for (let i = 0; i < 12; i++) {
      t = (low + high) / 2;

      if ((inside(from.map((v, k) => v + (to[k] - v) * t)) < 0) === (value[a] < 0)) {
        low = t;
      } else {
        high = t;
      }
    }

    return t;
  };
  const { count: size, ends } = edgesOf(indices, count);

  // (A vertex close to the line is moved onto it, so that no slivers are left.)
  for (let e = 0; e < size; e++) {
    const [a, b] = [ends[e * 2], ends[e * 2 + 1]];

    if (value[a] * value[b] < 0) {
      const t = crossing(a, b);
      const [v, w, part] = t < 0.5 ? [a, b, t] : [b, a, 1 - t];

      if (part < 0.3) {
        for (let k = 0; k < 3; k++) {
          p[v * 3 + k] += (p[w * 3 + k] - p[v * 3 + k]) * part;
        }

        value[v] = 0;
      }
    }
  }

  const made = new Map();
  const cut = (a, b) => {
    const key = Math.min(a, b) * count + Math.max(a, b);

    if (!made.has(key)) {
      const [v, w] = value[a] > 0 ? [a, b] : [b, a];
      const t = crossing(v, w);

      made.set(key, p.length / 3);
      parts.forEach(([name, width]) => {
        for (let k = 0; k < width; k++) {
          const from = data[name][v * width + k];

          // (Its bones and its material are those of the end that stays.)
          data[name].push(name === 'extra' ? from : from + (data[name][w * width + k] - from) * t);
        }
      });
    }

    return made.get(key);
  };
  const kept = [];

  for (let t = 0; t < indices.length; t += 3) {
    const corners = [indices[t], indices[t + 1], indices[t + 2]];

    if (corners.some(v => value[v] > 0)) {
      const ring = corners.flatMap((v, k) => {
        const w = corners[(k + 1) % 3];

        return [...(value[v] >= 0 ? [v] : []), ...(value[v] * value[w] < 0 ? [cut(v, w)] : [])];
      });

      for (let k = 2; k < ring.length; k++) {
        kept.push(ring[0], ring[k - 1], ring[k]);
      }
    }
  }

  const whole = { ...mesh, indices: kept };

  parts.forEach(([name]) => {
    whole[name] = Float32Array.from(data[name]);
  });

  // (Without the vertices that nothing uses any more.)
  return trim(whole, () => true);
}

// The points along the open edges of a mesh that pass `keep`, in no order.
export function rim({ positions: p, indices }, keep) {
  const edges = edgesOf(indices, p.length / 3);
  const found = new Set();

  for (let e = 0; e < edges.count; e++) {
    if (edges.across[e * 2 + 1] < 0) {
      found.add(edges.ends[e * 2]).add(edges.ends[e * 2 + 1]);
    }
  }

  return Array.from(found, v => Array.from(p.subarray(v * 3, v * 3 + 3))).filter(keep);
}

// The mesh with its edges turned in, so that the cloth has a thickness: a strip as deep as the vector `turn(point, normal,
// back)`, `back` the way along the cloth, away from its edge.
export function hem(mesh, turn) {
  const { positions: p, normals: n, indices } = mesh;
  const count = p.length / 3;
  const edges = edgesOf(indices, count);
  const more = Array.from(indices);
  const inner = new Map();
  const back = [];

  for (let e = 0; e < edges.count; e++) {
    if (edges.across[e * 2 + 1] < 0) {
      const [i, j] = [edges.ends[e * 2], edges.ends[e * 2 + 1]];
      const run = [0, 1, 2].map(k => p[j * 3 + k] - p[i * 3 + k]);
      const to = [0, 1, 2].map(k => p[edges.across[e * 2] * 3 + k] - p[i * 3 + k]);
      const part = (to[0] * run[0] + to[1] * run[1] + to[2] * run[2]) / (run[0] ** 2 + run[1] ** 2 + run[2] ** 2 || 1);
      const away = to.map((v, k) => v - run[k] * part);
      const l = Math.hypot(...away) || 1;

      [i, j].forEach(v => {
        if (!inner.has(v)) {
          inner.set(v, count + inner.size);
          back.push([0, 0, 0]);
        }

        const sum = back[inner.get(v) - count];

        away.forEach((a, k) => {
          sum[k] += a / l;
        });
      });

      more.push(j, i, inner.get(i), j, inner.get(i), inner.get(j));
    }
  }

  // (`outer`: how many vertices and corners it has without the strips.)
  const made = { ...mesh, indices: indexed(more, count + inner.size), outer: [count, indices.length] };

  partsOf(mesh).forEach(([name, width]) => {
    const data = new Float32Array((count + inner.size) * width);

    data.set(mesh[name]);
    inner.forEach((w, v) => data.set(mesh[name].subarray(v * width, (v + 1) * width), w * width));
    made[name] = data;
  });
  inner.forEach((w, v) => {
    const way = back[w - count];
    const l = Math.hypot(...way) || 1;
    const d = turn(Array.from(p.subarray(v * 3, v * 3 + 3)), Array.from(n.subarray(v * 3, v * 3 + 3)), way.map(a => a / l));

    for (let k = 0; k < 3; k++) {
      made.positions[w * 3 + k] += d[k];
      made.normals[w * 3 + k] *= -1;
    }
  });

  return made;
}

// The other side of a cloth that has been hemmed, for where it is seen from behind: `deep` metres below it, facing back.
export function lining(mesh, deep) {
  const [count, corners] = mesh.outer;
  const { positions, normals, ...rest } = Object.fromEntries(partsOf(mesh).map(([name, width]) => [name, mesh[name].slice(0, count * width)]));

  return { ...rest, positions: positions.map((v, i) => v - normals[i] * deep), normals: normals.map(v => -v), indices: mesh.indices.slice(0, corners).reverse() };
}

// The normals of a mesh, from its triangles.
export function faced(positions, indices) {
  const normals = new Float32Array(positions.length);

  for (let t = 0; t < indices.length; t += 3) {
    const [a, b, c] = [indices[t] * 3, indices[t + 1] * 3, indices[t + 2] * 3];
    const [ux, uy, uz] = [positions[b] - positions[a], positions[b + 1] - positions[a + 1], positions[b + 2] - positions[a + 2]];
    const [vx, vy, vz] = [positions[c] - positions[a], positions[c + 1] - positions[a + 1], positions[c + 2] - positions[a + 2]];
    const n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];

    for (let k = 0; k < 3; k++) {
      normals[a + k] += n[k];
      normals[b + k] += n[k];
      normals[c + k] += n[k];
    }
  }

  for (let v = 0; v < normals.length; v += 3) {
    const l = Math.hypot(normals[v], normals[v + 1], normals[v + 2]) || 1;

    normals[v] /= l;
    normals[v + 1] /= l;
    normals[v + 2] /= l;
  }

  return normals;
}

// The two bones of a vertex half-way between two others, packed like theirs, and how much of the second it follows.
function between(extra, a, b) {
  const weight = new Map();

  [a, b].forEach(v => {
    const [bones, second] = [extra[v * 4], extra[v * 4 + 2]];

    weight.set(bones & 15, (weight.get(bones & 15) || 0) + 1 - second);
    weight.set(bones >> 4, (weight.get(bones >> 4) || 0) + second);
  });

  const [[p, x], [q, y] = [p, 0]] = [...weight].sort((i, j) => j[1] - i[1]);

  return [p + 16 * q, y / (x + y)];
}

// The mesh made finer: each triangle in four, on a smooth surface through their middle (Loop's subdivision, 1987).
function refine(mesh) {
  const { indices } = mesh;
  const count = mesh.positions.length / 3;
  const { count: size, ends, across, sides } = edgesOf(indices, count);
  const total = count + size;
  const made = { ...mesh };
  // How many neighbours a vertex has, and how many of them along the edge of the mesh.
  const degree = new Uint8Array(count);
  const border = new Uint8Array(count);

  for (let e = 0; e < size; e++) {
    const open = across[e * 2 + 1] < 0 ? 1 : 0;

    for (let k = 0; k < 2; k++) {
      degree[ends[e * 2 + k]] += 1;
      border[ends[e * 2 + k]] += open;
    }
  }

  ['positions', 'was'].filter(name => mesh[name]).forEach(name => {
    const from = mesh[name];
    const to = new Float32Array(total * 3);

    for (let k = 0; k < 3; k++) {
      for (let v = 0; v < count; v++) {
        const keep = border[v] ? 0.75 : 1 - (degree[v] === 3 ? 9 / 16 : 3 / 8);

        to[v * 3 + k] = from[v * 3 + k] * keep;
      }

      for (let e = 0; e < size; e++) {
        const [a, b, c, d] = [ends[e * 2], ends[e * 2 + 1], across[e * 2], across[e * 2 + 1]];
        const [pa, pb] = [from[a * 3 + k], from[b * 3 + k]];
        const share = v => (border[v] ? (d < 0 ? 0.25 / border[v] : 0) : (degree[v] === 3 ? 3 / 16 : 3 / 8 / degree[v]));

        to[(count + e) * 3 + k] = d < 0 ? (pa + pb) / 2 : (pa + pb) * 0.375 + (from[c * 3 + k] + from[d * 3 + k]) * 0.125;
        to[a * 3 + k] += pb * share(a);
        to[b * 3 + k] += pa * share(b);
      }
    }

    made[name] = to;
  });

  made.extra = new Float32Array(total * 4);
  made.extra.set(mesh.extra);

  for (let e = 0; e < size; e++) {
    const [bones, second] = between(mesh.extra, ends[e * 2], ends[e * 2 + 1]);

    made.extra.set([bones, mesh.extra[ends[e * 2] * 4 + 1], second, mesh.extra[ends[e * 2] * 4 + 3]], (count + e) * 4);
  }

  const finer = [];

  for (let t = 0; t < indices.length; t += 3) {
    const [a, b, c] = [indices[t], indices[t + 1], indices[t + 2]];
    const [ab, bc, ca] = [count + sides[t], count + sides[t + 1], count + sides[t + 2]];

    finer.push(a, ab, ca, b, bc, ab, c, ca, bc, ab, bc, ca);
  }

  made.indices = indexed(finer, total);
  made.normals = faced(made.positions, made.indices);

  return made;
}

// A field sampled on a grid between two corners, `step` metres apart: the same function, much cheaper, for a body that is
// asked for its distance again and again. `at(x, y, z, out)` puts the direction away from it in `out` as well.
export function sampled(field, lo, hi, step) {
  const [nx, ny, nz] = lo.map((v, k) => Math.ceil((hi[k] - v) / step) + 1);
  const values = new Float32Array(nx * ny * nz);

  for (let k = 0, i = 0; k < nz; k++) {
    for (let j = 0; j < ny; j++) {
      for (let l = 0; l < nx; l++, i++) {
        values[i] = field(lo[0] + l * step, lo[1] + j * step, lo[2] + k * step);
      }
    }
  }

  return (x, y, z, out) => {
    const u = Math.max(0, Math.min(nx - 1.001, (x - lo[0]) / step));
    const v = Math.max(0, Math.min(ny - 1.001, (y - lo[1]) / step));
    const w = Math.max(0, Math.min(nz - 1.001, (z - lo[2]) / step));
    const l = Math.floor(u);
    const j = Math.floor(v);
    const k = Math.floor(w);
    const f = u - l;
    const g = v - j;
    const h = w - k;
    const i = l + nx * (j + ny * k);
    const m = i + nx * ny;
    const [a, b, c, d] = [values[i], values[i + 1], values[i + nx], values[i + nx + 1]];
    const [p, q, r, s] = [values[m], values[m + 1], values[m + nx], values[m + nx + 1]];
    const low = (a + (b - a) * f) * (1 - g) + (c + (d - c) * f) * g;
    const high = (p + (q - p) * f) * (1 - g) + (r + (s - r) * f) * g;

    if (out) {
      const gx = ((b - a) * (1 - g) + (d - c) * g) * (1 - h) + ((q - p) * (1 - g) + (s - r) * g) * h;
      const gy = (c + (d - c) * f - a - (b - a) * f) * (1 - h) + (r + (s - r) * f - p - (q - p) * f) * h;
      const gz = high - low;
      const length = Math.sqrt(gx * gx + gy * gy + gz * gz) || 1;

      out[0] = gx / length;
      out[1] = gy / length;
      out[2] = gz / length;
    }

    return low + (high - low) * h;
  };
}

// The mean of each vertex's neighbours, in `mean`.
function level(from, edges, degree, mean) {
  mean.fill(0);

  for (let e = 0; e < edges.count; e++) {
    const a = edges.ends[e * 2] * 3;
    const b = edges.ends[e * 2 + 1] * 3;

    for (let k = 0; k < 3; k++) {
      mean[a + k] += from[b + k];
      mean[b + k] += from[a + k];
    }
  }

  for (let i = 0; i < mean.length; i++) {
    mean[i] /= degree[Math.floor(i / 3)] || 1;
  }
}

function degreesOf(edges, count) {
  const degree = new Uint8Array(count);

  for (let i = 0; i < edges.count * 2; i++) {
    degree[edges.ends[i]] += 1;
  }

  return degree;
}

// How far each vertex stands out from the cloth round it, metres: positive on a fold, negative between two. `wide` is how
// many edges far "round it" goes.
export function crests(mesh, wide = 6) {
  const { positions: p, normals: n, indices } = mesh;
  const count = p.length / 3;
  const edges = edgesOf(indices, count);
  const degree = degreesOf(edges, count);
  const mean = new Float64Array(count * 3);
  let round = Float64Array.from(p);

  for (let k = 0; k < wide; k++) {
    level(round, edges, degree, mean);
    round = Float64Array.from(mean);
  }

  return Float32Array.from({ length: count }, (_, v) => [0, 1, 2].reduce((sum, k) => sum + (p[v * 3 + k] - round[v * 3 + k]) * n[v * 3 + k], 0));
}

// A garment let fall over a `body` (a sampled field), which it stays `gap` metres clear of. `slack(point, way)` is how much
// longer than its way the cloth is there, along the unit vector `way`; `free(point)` how free it is to move (0 where it is
// sewn or buttoned to something, 1 where it hangs); `stir(point)` how far it is pushed out before it falls (metres: what
// decides where the folds begin); `reach(point)` how far it can get from where it was sculpted (what it hangs from holds
// it, however far away); `soft` how stiff it is against short folds; `fall` how far it falls in a round, squared time;
// `apart` the height below which its left and its right side stay on their own side (the legs of trousers); `floor` the
// ground. The mesh comes back finer, with `was`, where each of its vertices lay before (the threads' own coordinates).
export function drape(mesh, { body, slack, free = () => 1, stir = () => 0, reach = () => 0.03, gap = 0.004, soft = 0.1, fall = 0.00015, rounds = 90, apart = -1, floor = 0 }) {
  const { indices } = mesh;
  const was = mesh.positions;
  const count = was.length / 3;
  const edges = edgesOf(indices, count);
  const degree = degreesOf(edges, count);
  const { ends } = edges;
  const p = Float64Array.from(was);
  const length = new Float64Array(edges.count);
  const loose = new Float64Array(count);
  const far = new Float64Array(count);
  const mean = new Float64Array(count * 3);
  const away = [0, 0, 0];

  for (let v = 0; v < count; v++) {
    const at = Array.from(was.subarray(v * 3, v * 3 + 3));
    const out = stir(at);

    loose[v] = free(at);
    far[v] = reach(at);

    for (let k = 0; k < 3; k++) {
      p[v * 3 + k] += mesh.normals[v * 3 + k] * out * loose[v];
    }
  }

  for (let e = 0; e < edges.count; e++) {
    const [a, b] = [ends[e * 2] * 3, ends[e * 2 + 1] * 3];
    const d = [was[b] - was[a], was[b + 1] - was[a + 1], was[b + 2] - was[a + 2]];
    const l = Math.hypot(...d) || 1e-9;

    length[e] = l * slack([(was[a] + was[b]) / 2, (was[a + 1] + was[b + 1]) / 2, (was[a + 2] + was[b + 2]) / 2], d.map(v => v / l));
  }

  const before = Float64Array.from(p);

  for (let round = 0; round < rounds; round++) {
    // It goes on as it went, a little slower, and falls.
    for (let i = 0; i < p.length; i++) {
      const w = loose[Math.floor(i / 3)];
      const step = Math.max(-0.006, Math.min(0.006, (p[i] - before[i]) * 0.9 - (i % 3 === 1 ? fall : 0)));

      before[i] = p[i];
      p[i] += step * w;
    }

    // Its threads keep their length (forwards and backwards in turn, so that neither end is favoured).
    for (let pass = 0; pass < 4; pass++) {
      for (let j = 0; j < edges.count; j++) {
        const e = pass % 2 ? edges.count - 1 - j : j;
        const va = ends[e * 2];
        const vb = ends[e * 2 + 1];
        const sum = loose[va] + loose[vb];

        if (sum > 0) {
          const a = va * 3;
          const b = vb * 3;
          const dx = p[b] - p[a];
          const dy = p[b + 1] - p[a + 1];
          const dz = p[b + 2] - p[a + 2];
          const l = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-9;
          const k = ((l - length[e]) / (l * sum)) * (l > length[e] ? 1 : 0.7);
          const ka = k * loose[va];
          const kb = k * loose[vb];

          p[a] += dx * ka;
          p[a + 1] += dy * ka;
          p[a + 2] += dz * ka;
          p[b] -= dx * kb;
          p[b + 1] -= dy * kb;
          p[b + 2] -= dz * kb;
        }
      }
    }

    // It is too stiff for short folds.
    level(p, edges, degree, mean);

    for (let i = 0; i < p.length; i++) {
      p[i] += (mean[i] - p[i]) * soft * loose[Math.floor(i / 3)];
    }

    // The body keeps it out, with some friction; what it hangs from holds it.
    for (let v = 0; v < count; v++) {
      const i = v * 3;

      if (loose[v] > 0) {
        const inside = gap - body(p[i], p[i + 1], p[i + 2], away);

        if (inside > 0) {
          for (let k = 0; k < 3; k++) {
            p[i + k] += away[k] * inside;
            before[i + k] += (p[i + k] - before[i + k]) * 0.6;
          }
        }

        const ox = p[i] - was[i];
        const oy = p[i + 1] - was[i + 1];
        const oz = p[i + 2] - was[i + 2];
        const over = far[v] / (Math.sqrt(ox * ox + oy * oy + oz * oz) || 1);

        if (over < 1) {
          p[i] = was[i] + ox * over;
          p[i + 1] = was[i + 1] + oy * over;
          p[i + 2] = was[i + 2] + oz * over;
        }

        if (was[i + 1] < apart && p[i] * was[i] < 0.002 * Math.abs(was[i])) {
          p[i] = 0.002 * Math.sign(was[i]);
        }

        p[i + 1] = Math.max(floor, p[i + 1]);
      }
    }
  }

  const fine = refine({ ...mesh, positions: Float32Array.from(p), was });

  // (Made finer, it is smoother too, and may have sunk into the body here and there.)
  for (let i = 0; i < fine.positions.length; i += 3) {
    const q = fine.positions;
    const inside = gap * 0.8 - body(q[i], q[i + 1], q[i + 2], away);

    if (inside > 0) {
      for (let k = 0; k < 3; k++) {
        q[i + k] += away[k] * inside;
      }
    }
  }

  fine.normals = faced(fine.positions, fine.indices);

  return fine;
}

// The bones of what lies on another mesh (a pocket, a strap): those of the nearest vertex under each of its own, so that
// it goes where the cloth under it goes.
export function borrow(mesh, from) {
  const SIZE = 0.02;
  // (Whole numbers for the cells of a box four metres wide.)
  const cell = v => Math.floor((v + 2) / SIZE);
  const key = (i, j, k) => i + 256 * (j + 256 * k);
  const cells = new Map();
  const q = from.positions;

  for (let v = 0; v < q.length / 3; v++) {
    const k = key(cell(q[v * 3]), cell(q[v * 3 + 1]), cell(q[v * 3 + 2]));

    if (cells.has(k)) {
      cells.get(k).push(v);
    } else {
      cells.set(k, [v]);
    }
  }

  for (let v = 0; v < mesh.positions.length / 3; v++) {
    const [x, y, z] = mesh.positions.subarray(v * 3, v * 3 + 3);
    let best = -1;
    let least = Infinity;

    for (let c = 0; c < 27; c++) {
      const near = cells.get(key(cell(x) + (c % 3) - 1, cell(y) + (Math.floor(c / 3) % 3) - 1, cell(z) + Math.floor(c / 9) - 1)) || [];

      near.forEach(w => {
        const d = (q[w * 3] - x) ** 2 + (q[w * 3 + 1] - y) ** 2 + (q[w * 3 + 2] - z) ** 2;

        if (d < least) {
          least = d;
          best = w;
        }
      });
    }

    if (best >= 0) {
      mesh.extra[v * 4] = from.extra[best * 4];
      mesh.extra[v * 4 + 2] = from.extra[best * 4 + 2];
    }
  }

  return mesh;
}
