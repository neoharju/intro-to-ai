// Meshes built from a few lines of arithmetic, for the scenes that need figures rather than diagrams: a lathe that
// turns a profile about the vertical axis (a pawn, a wheel, a hat, a ring), and a merge that puts several meshes,
// each moved, turned and scaled, into one, so that a figure is drawn in one call. Same format as geometry.js:
// { positions, normals, indices, extra }.

// A surface of revolution about the y axis: `profile` is a list of [radius, height] from the bottom up, turned in
// `segments` steps. The normals are those of the profile's segments, smoothed between neighbours unless the angle
// between them is sharper than `crease` (radians), so that a rim stays crisp and a dome stays round. With `caps`, flat
// caps close the ends whose radius is not zero; without, the ends stay open (a bowl, a leaf, a ring).
export function lathe(profile, segments = 32, crease = 0.6, caps = true) {
  const positions = [];
  const normals = [];
  const indices = [];
  const n = profile.length;
  // The 2D normal (outwards, upwards) of each segment of the profile.
  const segmentNormals = [];

  for (let k = 0; k < n - 1; k++) {
    const dr = profile[k + 1][0] - profile[k][0];
    const dy = profile[k + 1][1] - profile[k][1];
    const length = Math.hypot(dr, dy) || 1;

    segmentNormals.push([dy / length, -dr / length]);
  }

  const ring = (radius, y, nr, ny) => {
    const start = positions.length / 3;

    for (let s = 0; s <= segments; s++) {
      const a = (s / segments) * 2 * Math.PI;
      const c = Math.cos(a);
      const si = Math.sin(a);

      positions.push(radius * c, y, radius * si);
      normals.push(nr * c, ny, nr * si);
    }

    return start;
  };

  const strip = (a, b) => {
    for (let s = 0; s < segments; s++) {
      indices.push(a + s, b + s, a + s + 1, a + s + 1, b + s, b + s + 1);
    }
  };

  // Each segment of the profile gets its own two rings, with normals smoothed into the neighbours where the turn is
  // gentle; a sharp turn keeps the segment's own normal, which makes the edge.
  for (let k = 0; k < n - 1; k++) {
    const own = segmentNormals[k];
    const ends = [k, k + 1].map((point, end) => {
      const other = segmentNormals[end ? k + 1 : k - 1];

      if (!other) {
        return own;
      }

      const dot = own[0] * other[0] + own[1] * other[1];

      if (Math.acos(Math.max(-1, Math.min(1, dot))) > crease) {
        return own;
      }

      const sr = own[0] + other[0];
      const sy = own[1] + other[1];
      const length = Math.hypot(sr, sy) || 1;

      return [sr / length, sy / length];
    });
    const a = ring(profile[k][0], profile[k][1], ends[0][0], ends[0][1]);
    const b = ring(profile[k + 1][0], profile[k + 1][1], ends[1][0], ends[1][1]);

    // Lower ring first: the triangles wind counter-clockwise seen from outside, the side the engine draws.
    strip(a, b);
  }

  // Flat caps at the ends that are open.
  [[0, -1], [n - 1, 1]].forEach(([k, ny]) => {
    const [radius, y] = profile[k];

    if (!caps || radius <= 1e-6) {
      return;
    }

    const centre = positions.length / 3;

    positions.push(0, y, 0);
    normals.push(0, ny, 0);

    const edge = ring(radius, y, 0, ny);

    for (let s = 0; s < segments; s++) {
      if (ny > 0) {
        indices.push(centre, edge + s + 1, edge + s);
      } else {
        indices.push(centre, edge + s, edge + s + 1);
      }
    }
  });

  return finish(positions, normals, indices);
}

// One mesh from several: `parts` is a list of [geometry, transform, tag], where the transform is { at: [x, y, z],
// scale: [x, y, z] or a number, turn: [rx, ry, rz] in radians (applied x, then y, then z) }. Normals are transformed
// with the inverse transpose, so a squashed sphere stays lit as a squashed sphere. A `tag` (an array of numbers, the
// same length for every part) is given to every vertex of its part as the mesh's `extra` attribute: a figure's
// shader reads which joint moves a vertex and which material it has from it.
export function merge(parts) {
  const positions = [];
  const normals = [];
  const indices = [];
  const extra = [];

  parts.forEach(([geometry, { at = [0, 0, 0], scale = 1, turn = [0, 0, 0] } = {}, tag = null]) => {
    const s = typeof scale === 'number' ? [scale, scale, scale] : scale;
    const m = rotation(turn);
    const base = positions.length / 3;
    const p = geometry.positions;
    const nn = geometry.normals;

    for (let i = 0; i < p.length; i += 3) {
      const x = p[i] * s[0];
      const y = p[i + 1] * s[1];
      const z = p[i + 2] * s[2];

      positions.push(
        at[0] + m[0] * x + m[1] * y + m[2] * z,
        at[1] + m[3] * x + m[4] * y + m[5] * z,
        at[2] + m[6] * x + m[7] * y + m[8] * z);

      // The normal: divided by the scale (the inverse transpose of a scale), then turned, then normalized.
      const nx = nn[i] / s[0];
      const ny = nn[i + 1] / s[1];
      const nz = nn[i + 2] / s[2];
      const tx = m[0] * nx + m[1] * ny + m[2] * nz;
      const ty = m[3] * nx + m[4] * ny + m[5] * nz;
      const tz = m[6] * nx + m[7] * ny + m[8] * nz;
      const length = Math.hypot(tx, ty, tz) || 1;

      normals.push(tx / length, ty / length, tz / length);

      if (tag) {
        extra.push(...tag);
      }
    }

    geometry.indices.forEach(index => indices.push(base + index));
  });

  const mesh = finish(positions, normals, indices);

  mesh.extra = extra.length ? new Float32Array(extra) : null;

  return mesh;
}

// A tube swept along a path of points with a radius at each, closed at both ends with round caps: a leg, a tail, a
// horn. Its rings are carried along the path by parallel transport, so a curved tube does not twist.
export function tube(points, radii, segments = 16) {
  const positions = [];
  const normals = [];
  const indices = [];
  const n = points.length;
  const tangent = i => {
    const a = points[Math.max(0, i - 1)];
    const b = points[Math.min(n - 1, i + 1)];
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const l = Math.hypot(...d) || 1;

    return d.map(v => v / l);
  };
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = a => {
    const l = Math.hypot(...a) || 1;

    return a.map(v => v / l);
  };
  let t = tangent(0);
  // A first normal: any direction across the tangent.
  let u = norm(cross(t, Math.abs(t[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]));

  for (let i = 0; i < n; i++) {
    const ti = tangent(i);
    // Parallel transport: turn the frame by the change of the tangent.
    const axis = cross(t, ti);

    if (Math.hypot(...axis) > 1e-6) {
      const b = norm(cross(ti, u));

      u = norm(cross(b, ti));
    }

    t = ti;

    const v = cross(t, u);

    for (let s = 0; s <= segments; s++) {
      const a = (s / segments) * 2 * Math.PI;
      const nx = u[0] * Math.cos(a) + v[0] * Math.sin(a);
      const ny = u[1] * Math.cos(a) + v[1] * Math.sin(a);
      const nz = u[2] * Math.cos(a) + v[2] * Math.sin(a);

      positions.push(points[i][0] + radii[i] * nx, points[i][1] + radii[i] * ny, points[i][2] + radii[i] * nz);
      normals.push(nx, ny, nz);
    }
  }

  for (let i = 0; i < n - 1; i++) {
    for (let s = 0; s < segments; s++) {
      const a = i * (segments + 1) + s;
      const b = a + segments + 1;

      indices.push(a, a + 1, b, a + 1, b + 1, b);
    }
  }

  // Round caps: a small sphere at each end, as wide as the tube there.
  const caps = [[0, -1], [n - 1, 1]];

  caps.forEach(([i, sign]) => {
    const base = positions.length / 3;
    const tt = tangent(i).map(x => x * sign);
    const uu = norm(cross(tt, Math.abs(tt[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]));
    const vv = cross(tt, uu);
    const rings = 5;

    for (let r = 0; r <= rings; r++) {
      const phi = (r / rings) * (Math.PI / 2);

      for (let s = 0; s <= segments; s++) {
        const a = (s / segments) * 2 * Math.PI;
        const across = Math.cos(phi);
        const nx = (uu[0] * Math.cos(a) + vv[0] * Math.sin(a)) * across + tt[0] * Math.sin(phi);
        const ny = (uu[1] * Math.cos(a) + vv[1] * Math.sin(a)) * across + tt[1] * Math.sin(phi);
        const nz = (uu[2] * Math.cos(a) + vv[2] * Math.sin(a)) * across + tt[2] * Math.sin(phi);

        positions.push(points[i][0] + radii[i] * nx, points[i][1] + radii[i] * ny, points[i][2] + radii[i] * nz);
        normals.push(nx, ny, nz);
      }
    }

    for (let r = 0; r < rings; r++) {
      for (let s = 0; s < segments; s++) {
        const a = base + r * (segments + 1) + s;
        const b = a + segments + 1;

        if (sign > 0) {
          indices.push(a, a + 1, b, a + 1, b + 1, b);
        } else {
          indices.push(a, b, a + 1, a + 1, b, b + 1);
        }
      }
    }
  });

  return finish(positions, normals, indices);
}

// A torus about the y axis: a ring of radius `major`, `minor` thick (a collar).
export function torus(major, minor, segments = 32, sides = 12) {
  const profile = [];

  for (let k = 0; k <= sides; k++) {
    const a = -Math.PI / 2 + (k / sides) * 2 * Math.PI;

    profile.push([major + minor * Math.cos(a), minor * Math.sin(a)]);
  }

  return lathe(profile, segments, 3.2, false);
}

// A leaf: a curved sheet that tapers from a narrow base to a round tip, cupped across, curling outwards (+z) as it
// rises (or inwards, with a negative curl), its edge ruffled: a cabbage's leaf, a petal, a reed's. U by V quads; its
// spine is returned too, for a midrib.
export function leaf(length, width, curl, cup, ruffle, U = 12, V = 10) {
  const spine = [[0, 0, 0]];
  const frames = [[0, 1, 0]];
  let y = 0;
  let z = 0;

  for (let i = 1; i <= U; i++) {
    const phi = curl * (i / U);

    y += (Math.cos(phi) * length) / U;
    z += (Math.sin(phi) * length) / U;
    spine.push([0, y, z]);
    frames.push([0, Math.cos(phi), Math.sin(phi)]);
  }

  const point = (i, j) => {
    const u = i / U;
    const v = (j / V) * 2 - 1;
    const w = width * Math.sin(Math.PI * (0.1 + 0.9 * u)) * (1 - 0.15 * u);
    const [, ty, tz] = frames[i];
    // The leaf's face normal at the spine: across the tangent, towards +z (outwards).
    const ny = -tz;
    const nz = ty;
    const bend = cup * v * v * w + ruffle * w * Math.sin(9 * v + 7 * u) * u;

    return [v * w, spine[i][1] + ny * bend, spine[i][2] + nz * bend];
  };
  const positions = [];
  const normals = [];
  const indices = [];

  for (let i = 0; i <= U; i++) {
    for (let j = 0; j <= V; j++) {
      const p = point(i, j);
      const du = point(Math.min(U, i + 1), j).map((a, k) => a - point(Math.max(0, i - 1), j)[k]);
      const dv = point(i, Math.min(V, j + 1)).map((a, k) => a - point(i, Math.max(0, j - 1))[k]);
      let n = [du[1] * dv[2] - du[2] * dv[1], du[2] * dv[0] - du[0] * dv[2], du[0] * dv[1] - du[1] * dv[0]];
      const l = Math.hypot(...n) || 1;

      n = n.map(a => a / l);

      // Facing outwards (+z) on the outer face.
      if (n[2] < 0) {
        n = n.map(a => -a);
      }

      positions.push(...p);
      normals.push(...n);
    }
  }

  for (let i = 0; i < U; i++) {
    for (let j = 0; j < V; j++) {
      const a = i * (V + 1) + j;

      indices.push(a, a + V + 1, a + 1, a + 1, a + V + 1, a + V + 2);
    }
  }

  return {
    sheet: { positions: new Float32Array(positions), normals: new Float32Array(normals), indices: new Uint16Array(indices), extra: null },
    spine,
  };
}

// The rotation matrix (row-major, 3 x 3) of turns about x, then y, then z.
function rotation([rx, ry, rz]) {
  const [cx, sx, cy, sy, cz, sz] = [Math.cos(rx), Math.sin(rx), Math.cos(ry), Math.sin(ry), Math.cos(rz), Math.sin(rz)];
  // Rz * Ry * Rx.
  return [
    cz * cy, cz * sy * sx - sz * cx, cz * sy * cx + sz * sx,
    sz * cy, sz * sy * sx + cz * cx, sz * sy * cx - cz * sx,
    -sy, cy * sx, cy * cx,
  ];
}

function finish(positions, normals, indices) {
  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    indices: positions.length / 3 > 65535 ? new Uint32Array(indices) : new Uint16Array(indices),
    extra: null,
  };
}

// A surface of points: `at(u, v)` for u of 0 to 1 along it and v of 0 to 1 round it (or across it, if it is not `closed`:
// a sheet), in m by n steps, each vertex with its bone and material (`tag`, or a function of u and v) and its skin (four
// numbers, a function of u and v too). A closed one faces outwards, a sheet the way `up` (a direction) points.
export function loft(m, n, at, tag, skin, { closed = true, up = null } = {}) {
  const positions = [];
  const skins = [];
  const tags = [];
  const indices = [];
  const normals = new Float32Array((m + 1) * (n + 1) * 3);
  const point = k => positions.slice(k * 3, k * 3 + 3);
  const less = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const across = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const along = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

  for (let i = 0; i <= m; i++) {
    for (let j = 0; j <= n; j++) {
      positions.push(...at(i / m, closed ? (j % n) / n : j / n));
      skins.push(...skin(i / m, j / n));
      tags.push(...(typeof tag === 'function' ? tag(i / m, j / n) : tag), 0, 1);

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
    const [a, b, c] = [0, 1, 2].map(k => less(point(indices[t + k]), from));

    volume += up ? along(across(less(b, a), less(c, a)), typeof up === 'function' ? up(point(indices[t])) : up) : along(a, across(b, c));
  }

  if (volume < 0) {
    indices.reverse();
  }

  for (let t = 0; t < indices.length; t += 3) {
    const [a, b, c] = [0, 1, 2].map(k => point(indices[t + k]));
    const face = across(less(b, a), less(c, a));

    [0, 1, 2].forEach(k => {
      // (The last of a ring is its first again.)
      const v = indices[t + k];
      const twin = !closed ? v : v % (n + 1) === n ? v - n : v % (n + 1) === 0 ? v + n : v;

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
    positions: new Float32Array(positions), normals, skin: new Float32Array(skins), extra: new Float32Array(tags),
    indices: positions.length / 3 > 65535 ? new Uint32Array(indices) : new Uint16Array(indices),
  };
}

// The mesh on the other side of x = 0, its bones (packed as sculpt.js packs them) exchanged for those of `bones`.
export function mirrored(mesh, bones = {}) {
  const across = data => data.map((v, i) => (i % 3 ? v : -v));
  const other = bone => bones[bone] ?? bone;

  return {
    ...mesh, positions: across(mesh.positions), normals: across(mesh.normals), indices: mesh.indices.slice().reverse(),
    extra: mesh.extra.map((v, i) => (i % 4 ? v : other(v & 15) + 16 * other(v >> 4))),
  };
}
