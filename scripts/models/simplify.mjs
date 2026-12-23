// Makes a sculpted mesh lighter without anybody seeing it. Points are taken out one after another, those that say the least
// about the shape first (their edge collapses onto a neighbour: Garland and Heckbert, Surface Simplification Using Quadric
// Error Metrics, 1997), and every step is checked against the mesh as it was: each of its points keeps the place on the
// lighter surface that is nearest to it, and if there it would lie too far off, face another way, move with other bones or
// have another colour than it had, the step is not taken. What is left is a mesh whose worst point is off by less than
// what is asked for, whatever it is that differs.

const WIDTHS = { skin: 4, flow: 3, open: 1 };

// A heap of [cost, vertex, stamp], the lowest cost on top.
function createHeap() {
  const items = [];
  const swap = (i, j) => {
    [items[i], items[j]] = [items[j], items[i]];
  };

  return {
    push(item) {
      let i = items.push(item) - 1;

      while (i > 0 && items[(i - 1) >> 1][0] > items[i][0]) {
        swap(i, (i - 1) >> 1);
        i = (i - 1) >> 1;
      }
    },
    pop() {
      const top = items[0];
      const last = items.pop();

      if (items.length) {
        items[0] = last;

        for (let i = 0; ;) {
          const l = 2 * i + 1;
          const least = [l, l + 1].reduce((best, j) => (j < items.length && items[j][0] < items[best][0] ? j : best), i);

          if (least === i) {
            break;
          }

          swap(i, least);
          i = least;
        }
      }

      return top;
    },
    size: () => items.length,
  };
}

// The point of a triangle nearest to p, as the shares of its corners in out[0..2], and how far off it is, squared, in
// out[3] (Ericson, Real-Time Collision Detection, 2005).
function nearest(px, py, pz, P, a, b, c, out) {
  const [ax, ay, az] = [P[a], P[a + 1], P[a + 2]];
  const [abx, aby, abz] = [P[b] - ax, P[b + 1] - ay, P[b + 2] - az];
  const [acx, acy, acz] = [P[c] - ax, P[c + 1] - ay, P[c + 2] - az];
  const [apx, apy, apz] = [px - ax, py - ay, pz - az];
  const d1 = abx * apx + aby * apy + abz * apz;
  const d2 = acx * apx + acy * apy + acz * apz;
  const [bpx, bpy, bpz] = [px - P[b], py - P[b + 1], pz - P[b + 2]];
  const d3 = abx * bpx + aby * bpy + abz * bpz;
  const d4 = acx * bpx + acy * bpy + acz * bpz;
  const [cpx, cpy, cpz] = [px - P[c], py - P[c + 1], pz - P[c + 2]];
  const d5 = abx * cpx + aby * cpy + abz * cpz;
  const d6 = acx * cpx + acy * cpy + acz * cpz;
  const va = d3 * d6 - d5 * d4;
  const vb = d5 * d2 - d1 * d6;
  const vc = d1 * d4 - d3 * d2;
  let v = 0;
  let w = 0;

  if (d1 <= 0 && d2 <= 0) {
    v = 0;
  } else if (d3 >= 0 && d4 <= d3) {
    v = 1;
  } else if (d6 >= 0 && d5 <= d6) {
    w = 1;
  } else if (vc <= 0 && d1 >= 0 && d3 <= 0) {
    v = d1 / (d1 - d3);
  } else if (vb <= 0 && d2 >= 0 && d6 <= 0) {
    w = d2 / (d2 - d6);
  } else if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) {
    w = (d4 - d3) / (d4 - d3 + d5 - d6);
    v = 1 - w;
  } else {
    v = vb / (va + vb + vc);
    w = vc / (va + vb + vc);
  }

  const [x, y, z] = [apx - abx * v - acx * w, apy - aby * v - acy * w, apz - abz * v - acz * w];

  out[0] = 1 - v - w; out[1] = v; out[2] = w; out[3] = x * x + y * y + z * z;
}

// The lighter mesh, and `of`: which of its points each point of the first has become a part of. What may differ, at most:
// `off` the place (metres), `lean` the way it faces (radians), `weight` how it moves with its bones, `skin`, `flow` and
// `open` the numbers of its skin (one limit for each; Infinity where it does not matter); `long`, the longest edge there may
// be. A point where two materials meet stays, and so does one that has a twin in the same place (a seam).
export function simplify(mesh, { off, long, lean = 0.2, weight = 0.06, mix = 0.12, ...limits }) {
  const P = mesh.positions;
  const N = mesh.normals;
  const X = mesh.extra;
  const count = P.length / 3;
  const corners = Int32Array.from(mesh.indices);
  const triangles = corners.length / 3;
  const gone = new Uint8Array(triangles);
  const star = Array.from({ length: count }, () => []);
  const held = Array.from({ length: triangles }, () => []);
  const of = Int32Array.from({ length: count }, (_, v) => v);
  const stays = new Uint8Array(count);
  const border = new Uint8Array(count);
  const stamp = new Int32Array(count);
  const quadrics = new Float64Array(count * 10);
  const upright = Math.cos(lean);
  const others = Object.entries(WIDTHS).filter(([name]) => mesh[name] && limits[name]).map(([name, width]) => ({ data: mesh[name], width, limits: limits[name] }));

  // The triangles round each point; the ones that are none are left out.
  for (let t = 0; t < triangles; t++) {
    const [a, b, c] = [corners[t * 3], corners[t * 3 + 1], corners[t * 3 + 2]];

    if (a === b || b === c || a === c) {
      gone[t] = 1;
      continue;
    }

    [a, b, c].forEach(v => star[v].push(t));

    if (X[a * 4 + 1] !== X[b * 4 + 1] || X[b * 4 + 1] !== X[c * 4 + 1]) {
      stays[a] = stays[b] = stays[c] = 1;
    }
  }

  const twins = new Map();

  for (let v = 0; v < count; v++) {
    const key = [0, 1, 2].map(k => Math.round(P[v * 3 + k] * 2e5)).join();

    if (twins.has(key)) {
      stays[v] = stays[twins.get(key)] = 1;
    } else {
      twins.set(key, v);
    }

    if (star[v].length) {
      held[star[v][0]].push(v);
    }
  }

  const neighbours = u => {
    const list = [];

    star[u].forEach(t => {
      for (let k = 0; k < 3; k++) {
        const v = corners[t * 3 + k];

        if (v !== u && !list.includes(v)) {
          list.push(v);
        }
      }
    });

    return list;
  };
  const between = (u, v) => star[u].filter(t => corners[t * 3] === v || corners[t * 3 + 1] === v || corners[t * 3 + 2] === v);
  // A plane added to a point's quadric.
  const lay = (v, [a, b, c], d, w) => {
    const q = v * 10;

    [a * a, a * b, a * c, a * d, b * b, b * c, b * d, c * c, c * d, d * d].forEach((value, k) => {
      quadrics[q + k] += value * w;
    });
  };
  const flat = (a, b, c) => {
    const [ux, uy, uz] = [P[b * 3] - P[a * 3], P[b * 3 + 1] - P[a * 3 + 1], P[b * 3 + 2] - P[a * 3 + 2]];
    const [vx, vy, vz] = [P[c * 3] - P[a * 3], P[c * 3 + 1] - P[a * 3 + 1], P[c * 3 + 2] - P[a * 3 + 2]];

    return [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
  };

  for (let t = 0; t < triangles; t++) {
    if (!gone[t]) {
      const [a, b, c] = [corners[t * 3], corners[t * 3 + 1], corners[t * 3 + 2]];
      const n = flat(a, b, c);
      const area = Math.hypot(...n) || 1e-20;
      const unit = n.map(v => v / area);
      const d = -(unit[0] * P[a * 3] + unit[1] * P[a * 3 + 1] + unit[2] * P[a * 3 + 2]);

      [a, b, c].forEach(v => lay(v, unit, d, area));

      // An edge of the mesh is held by the plane that stands on it.
      [[a, b], [b, c], [c, a]].forEach(([p, q]) => {
        if (between(p, q).length === 1) {
          const e = [0, 1, 2].map(k => P[q * 3 + k] - P[p * 3 + k]);
          const l = Math.hypot(...e) || 1e-20;
          const out = [(e[1] * unit[2] - e[2] * unit[1]) / l, (e[2] * unit[0] - e[0] * unit[2]) / l, (e[0] * unit[1] - e[1] * unit[0]) / l];
          const far = -(out[0] * P[p * 3] + out[1] * P[p * 3 + 1] + out[2] * P[p * 3 + 2]);

          border[p] = border[q] = 1;
          [p, q].forEach(v => lay(v, out, far, l * l * 8));
        }
      });
    }
  }

  const cost = (u, v) => {
    const [x, y, z] = [P[v * 3], P[v * 3 + 1], P[v * 3 + 2]];
    const q = k => quadrics[u * 10 + k] + quadrics[v * 10 + k];
    const reach = (P[u * 3] - x) ** 2 + (P[u * 3 + 1] - y) ** 2 + (P[u * 3 + 2] - z) ** 2;

    // (Of two that cost the same, the shorter edge.)
    return x * (x * q(0) + 2 * (y * q(1) + z * q(2) + q(3))) + y * (y * q(4) + 2 * (z * q(5) + q(6))) + z * (z * q(7) + 2 * q(8)) + q(9) + reach * reach * 1e-3;
  };

  // Whether the point o of the first mesh is still what it was where the triangle (a, b, c) has the shares s.
  const share = new Float64Array(16);
  const alike = (o, a, b, c, s) => {
    let [x, y, z] = [0, 0, 0];

    share.fill(0);
    share[X[o * 4] & 15] += 1 - X[o * 4 + 2];
    share[X[o * 4] >> 4] += X[o * 4 + 2];

    let blend = -X[o * 4 + 3];

    for (let k = 0; k < 3; k++) {
      const v = k === 0 ? a : k === 1 ? b : c;

      x += N[v * 3] * s[k]; y += N[v * 3 + 1] * s[k]; z += N[v * 3 + 2] * s[k];
      share[X[v * 4] & 15] -= (1 - X[v * 4 + 2]) * s[k];
      share[X[v * 4] >> 4] -= X[v * 4 + 2] * s[k];
      blend += X[v * 4 + 3] * s[k];
    }

    if ((x * N[o * 3] + y * N[o * 3 + 1] + z * N[o * 3 + 2]) < upright * Math.sqrt(x * x + y * y + z * z) || Math.abs(blend) > mix) {
      return false;
    }

    for (let k = 0; k < 16; k++) {
      if (Math.abs(share[k]) > weight) {
        return false;
      }
    }

    return others.every(({ data, width, limits: most }) => {
      for (let k = 0; k < width; k++) {
        if (Math.abs(data[a * width + k] * s[0] + data[b * width + k] * s[1] + data[c * width + k] * s[2] - data[o * width + k]) > most[k]) {
          return false;
        }
      }

      return true;
    });
  };

  const found = new Float64Array(4);
  const best = new Float64Array(4);
  // Whether u can be drawn onto v: where every point that lay on the triangles round it goes then; null if it cannot.
  const drawn = (u, v) => {
    const shared = between(u, v);

    if (X[u * 4 + 1] !== X[v * 4 + 1] || (border[u] && (shared.length !== 1 || !border[v]))) {
      return null;
    }

    const near = neighbours(u);
    const common = neighbours(v).filter(w => near.includes(w)).length;

    if (common !== shared.length || near.some(w => w !== v && (P[w * 3] - P[v * 3]) ** 2 + (P[w * 3 + 1] - P[v * 3 + 1]) ** 2 + (P[w * 3 + 2] - P[v * 3 + 2]) ** 2 > long * long)) {
      return null;
    }

    const moved = star[u].filter(t => !shared.includes(t));

    if (!moved.length) {
      return null;
    }

    const now = moved.map(t => [0, 1, 2].map(k => (corners[t * 3 + k] === u ? v : corners[t * 3 + k])));

    for (let i = 0; i < moved.length; i++) {
      const was = flat(corners[moved[i] * 3], corners[moved[i] * 3 + 1], corners[moved[i] * 3 + 2]);
      const is = flat(...now[i]);
      const [l, m] = [Math.hypot(...was), Math.hypot(...is)];
      const [a, b, c] = now[i];
      const longest = Math.max(...[[a, b], [b, c], [c, a]].map(([p, q]) => (P[p * 3] - P[q * 3]) ** 2 + (P[p * 3 + 1] - P[q * 3 + 1]) ** 2 + (P[p * 3 + 2] - P[q * 3 + 2]) ** 2));

      // (Not turned over, and no splinter.)
      if (was[0] * is[0] + was[1] * is[1] + was[2] * is[2] < 0.3 * l * m || m < 0.12 * longest) {
        return null;
      }
    }

    const places = [];

    for (const t of star[u]) {
      for (const o of held[t]) {
        let at = -1;

        best[3] = off * off;

        for (let i = 0; i < now.length; i++) {
          const [a, b, c] = now[i];

          nearest(P[o * 3], P[o * 3 + 1], P[o * 3 + 2], P, a * 3, b * 3, c * 3, found);

          if (found[3] <= best[3]) {
            best.set(found);
            at = i;
          }
        }

        if (at < 0 || !alike(o, ...now[at], best)) {
          return null;
        }

        // (Along the edge of a mesh, what was on the edge stays on it.)
        if (border[u] && border[o] && Math.min(best[0], best[1], best[2]) > 0.05) {
          return null;
        }

        places.push([o, moved[at]]);
      }
    }

    return { shared, moved, places };
  };

  const heap = createHeap();
  const offer = u => {
    if (!stays[u] && star[u].length) {
      stamp[u] += 1;
      heap.push([Math.min(...neighbours(u).map(v => cost(u, v))), u, stamp[u]]);
    }
  };

  for (let v = 0; v < count; v++) {
    offer(v);
  }

  while (heap.size()) {
    const [, u, when] = heap.pop();

    if (when !== stamp[u] || !star[u].length) {
      continue;
    }

    for (const v of neighbours(u).map(w => [cost(u, w), w]).sort((a, b) => a[0] - b[0]).map(([, w]) => w)) {
      const plan = drawn(u, v);

      if (plan) {
        star[u].forEach(t => {
          held[t] = [];
        });
        plan.places.forEach(([o, t]) => held[t].push(o));
        plan.shared.forEach(t => {
          gone[t] = 1;

          for (let k = 0; k < 3; k++) {
            const w = corners[t * 3 + k];

            star[w] = star[w].filter(one => one !== t);
          }
        });
        plan.moved.forEach(t => {
          for (let k = 0; k < 3; k++) {
            if (corners[t * 3 + k] === u) {
              corners[t * 3 + k] = v;
            }
          }

          star[v].push(t);
        });
        star[u] = [];
        of[u] = v;

        for (let k = 0; k < 10; k++) {
          quadrics[v * 10 + k] += quadrics[u * 10 + k];
        }

        [v, ...neighbours(v)].forEach(offer);
        break;
      }
    }
  }

  // What is left, numbered afresh.
  const fresh = new Int32Array(count).fill(-1);
  const kept = [];

  for (let v = 0; v < count; v++) {
    if (star[v].length) {
      fresh[v] = kept.push(v) - 1;
    }
  }

  const end = v => {
    while (of[v] !== v) {
      v = of[v];
    }

    return fresh[v];
  };
  const pick = (data, width) => (data ? Float32Array.from({ length: kept.length * width }, (_, i) => data[kept[Math.floor(i / width)] * width + (i % width)]) : null);
  const indices = [];

  for (let t = 0; t < triangles; t++) {
    if (!gone[t]) {
      indices.push(fresh[corners[t * 3]], fresh[corners[t * 3 + 1]], fresh[corners[t * 3 + 2]]);
    }
  }

  return {
    positions: pick(P, 3), normals: pick(N, 3), extra: pick(X, 4), indices: Uint32Array.from(indices),
    skin: pick(mesh.skin, 4), flow: pick(mesh.flow, 3), open: pick(mesh.open, 1),
    of: Int32Array.from({ length: count }, (_, v) => (star[v].length || of[v] !== v ? end(v) : -1)),
  };
}
