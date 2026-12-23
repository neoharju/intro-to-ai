// Procedural meshes for the scenes, as { positions, normals, indices } (and `extra`, a per-vertex attribute, where a
// scene needs one), made once when a scene starts. Nothing is loaded: every shape here is a few lines of arithmetic.

function build(positions, normals, indices, extra = null) {
  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    indices: positions.length / 3 > 65535 ? new Uint32Array(indices) : new Uint16Array(indices),
    extra: extra ? new Float32Array(extra) : null,
  };
}

// A box of half-extents hx, hy, hz with edges rounded at radius r. Each face is a grid whose lines cluster in the
// rounded border; every vertex is pushed out from the inner box (the box shrunk by r) to the distance r, which
// rounds the edges and corners and gives exact normals.
//
// With `stretch`, the box's middle in y has no height (hy = r): the vertices above the middle form its top and those
// below its bottom, and a vertex shader moves the two apart to any height without deforming the rounded edges.
export function roundedBox(hx, hy, hz, r, segments = 4, stretch = false) {
  const half = [hx, stretch ? r + 1e-4 : hy, hz];
  const inner = half.map(h => Math.max(h - r, 1e-4));
  const positions = [];
  const normals = [];
  const indices = [];
  const coords = axis => {
    const list = [];

    for (let k = 0; k <= segments; k++) {
      list.push(-half[axis] + (r * k) / segments);
    }

    for (let k = 0; k <= segments; k++) {
      list.push(inner[axis] + (r * k) / segments);
    }

    return list;
  };

  // Each face: the axis of its normal, the sign, and two tangent axes a, b with a x b along the normal axis; they
  // are swapped on the negative side, so that every face is wound counter-clockwise seen from outside.
  [[0, 1, 1, 2], [0, -1, 1, 2], [1, 1, 2, 0], [1, -1, 2, 0], [2, 1, 0, 1], [2, -1, 0, 1]].forEach(([n, sign, a, b]) => {
    const [u, v] = sign > 0 ? [a, b] : [b, a];
    const us = coords(u);
    const vs = coords(v);
    const base = positions.length / 3;

    vs.forEach(cv => {
      us.forEach(cu => {
        const p = [0, 0, 0];

        p[n] = sign * half[n];
        p[u] = cu;
        p[v] = cv;

        const q = p.map((value, i) => Math.min(inner[i], Math.max(-inner[i], value)));
        const d = p.map((value, i) => value - q[i]);
        const length = Math.hypot(d[0], d[1], d[2]) || 1;

        positions.push(q[0] + (d[0] / length) * r, q[1] + (d[1] / length) * r, q[2] + (d[2] / length) * r);
        normals.push(d[0] / length, d[1] / length, d[2] / length);
      });
    });

    const columns = us.length;

    for (let j = 0; j < vs.length - 1; j++) {
      for (let i = 0; i < columns - 1; i++) {
        const k = base + j * columns + i;

        indices.push(k, k + 1, k + columns, k + 1, k + columns + 1, k + columns);
      }
    }
  });

  return build(positions, normals, indices);
}

export function sphere(radius = 1, segments = 32, rings = 18) {
  const positions = [];
  const normals = [];
  const indices = [];

  for (let j = 0; j <= rings; j++) {
    const theta = (j / rings) * Math.PI;

    for (let i = 0; i <= segments; i++) {
      const phi = (i / segments) * 2 * Math.PI;
      const x = Math.sin(theta) * Math.cos(phi);
      const y = Math.cos(theta);
      const z = Math.sin(theta) * Math.sin(phi);

      positions.push(x * radius, y * radius, z * radius);
      normals.push(x, y, z);
    }
  }

  // Counter-clockwise seen from outside (φ turns from +x towards +z, θ from the top down), so that culling the back
  // faces keeps the outside.
  for (let j = 0; j < rings; j++) {
    for (let i = 0; i < segments; i++) {
      const k = j * (segments + 1) + i;

      indices.push(k, k + 1, k + segments + 1, k + 1, k + segments + 2, k + segments + 1);
    }
  }

  return build(positions, normals, indices);
}

// Flat-shaded triangles from a list of corners (three per triangle), with outward normals.
function facets(corners, extraPerCorner = null) {
  const positions = [];
  const normals = [];
  const indices = [];
  const extra = extraPerCorner ? [] : null;

  for (let t = 0; t < corners.length; t += 3) {
    const [a, b, c] = [corners[t], corners[t + 1], corners[t + 2]];
    const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    const length = Math.hypot(n[0], n[1], n[2]) || 1;

    [a, b, c].forEach((p, i) => {
      positions.push(p[0], p[1], p[2]);
      normals.push(n[0] / length, n[1] / length, n[2] / length);
      indices.push(t + i);

      if (extra) {
        extra.push(...extraPerCorner[t + i]);
      }
    });
  }

  return build(positions, normals, indices, extra);
}

// An arrow lying flat (in x and z, pointing to -z), extruded to a thickness: a shaft and a head, length 1.
export function arrow(width = 0.34, shaft = 0.14, head = 0.42, thickness = 0.06) {
  const outline = [[-shaft / 2, 0.5], [shaft / 2, 0.5], [shaft / 2, -0.5 + head], [width / 2, -0.5 + head], [0, -0.5],
    [-width / 2, -0.5 + head], [-shaft / 2, -0.5 + head]];
  const top = thickness;
  const corners = [];
  const tri = (a, b, c, y) => corners.push([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]]);

  // The top: the shaft (two triangles) and the head.
  tri(outline[0], outline[1], outline[2], top);
  tri(outline[0], outline[2], outline[6], top);
  tri(outline[3], outline[4], outline[5], top);

  // The sides, all round the outline.
  for (let i = 0; i < outline.length; i++) {
    const a = outline[i];
    const b = outline[(i + 1) % outline.length];

    corners.push([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], top, b[1]]);
    corners.push([a[0], 0, a[1]], [b[0], top, b[1]], [a[0], top, a[1]]);
  }

  // Facing outwards: the outline runs clockwise seen from above, so the triangles above are wound for +y.
  return facets(corners.map(([x, y, z]) => [x, y, z]));
}

// A small bird, flying towards +z with its back up, about 1 long and 1.25 across: a faceted body, two swept wings
// and a tail. `extra` is, for each vertex, how far along a wing it is (0 at the body, 1 at the tip) and its side
// (-1 left, 1 right, 0 body), which the shader uses to flap the wings.
export function bird() {
  const nose = [0, 0.01, 0.56];
  const tail = [0, 0.03, -0.4];
  const left = [-0.085, 0, 0.06];
  const right = [0.085, 0, 0.06];
  const top = [0, 0.075, 0.08];
  const bottom = [0, -0.07, 0.05];
  const body = [
    [nose, right, top], [nose, top, left], [nose, bottom, right], [nose, left, bottom],
    [tail, top, right], [tail, left, top], [tail, right, bottom], [tail, bottom, left],
  ];
  const corners = [];
  const extra = [];
  const add = (triangle, wing) => triangle.forEach((p, i) => {
    corners.push(p);
    extra.push(wing ? wing[i] : [0, 0]);
  });

  body.forEach(triangle => add(triangle));

  [-1, 1].forEach(side => {
    const rootFront = [side * 0.06, 0.02, 0.2];
    const rootBack = [side * 0.06, 0.02, -0.1];
    const elbow = [side * 0.34, 0.03, 0.12];
    const tip = [side * 0.64, 0.0, -0.12];
    const trail = [side * 0.3, 0.02, -0.12];
    const w = p => [Math.abs(p[0]) / 0.64, side];

    add(side > 0 ? [rootFront, rootBack, elbow] : [rootFront, elbow, rootBack], [w(rootFront), w(side > 0 ? rootBack : elbow), w(side > 0 ? elbow : rootBack)]);
    add(side > 0 ? [rootBack, trail, elbow] : [rootBack, elbow, trail], [w(rootBack), w(side > 0 ? trail : elbow), w(side > 0 ? elbow : trail)]);
    add(side > 0 ? [elbow, trail, tip] : [elbow, tip, trail], [w(elbow), w(side > 0 ? trail : tip), w(side > 0 ? tip : trail)]);
  });

  add([[0, 0.03, -0.36], [0.14, 0.03, -0.6], [-0.14, 0.03, -0.6]]);

  return facets(corners, extra);
}

// A grid of n x n quads over [-1, 1] in x and z, at y = 0, facing up.
export function grid(n) {
  const positions = [];
  const normals = [];
  const indices = [];

  for (let j = 0; j <= n; j++) {
    for (let i = 0; i <= n; i++) {
      positions.push((2 * i) / n - 1, 0, (2 * j) / n - 1);
      normals.push(0, 1, 0);
    }
  }

  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const k = j * (n + 1) + i;

      indices.push(k, k + n + 1, k + 1, k + 1, k + n + 1, k + n + 2);
    }
  }

  return build(positions, normals, indices);
}

// A square of side 2 at y = 0, facing up (the floor).
export function quad() {
  return build([-1, 0, -1, 1, 0, -1, -1, 0, 1, 1, 0, 1], [0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], [0, 2, 1, 1, 2, 3]);
}
