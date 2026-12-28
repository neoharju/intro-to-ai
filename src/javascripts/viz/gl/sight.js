// What of a scene can be seen: a picture, or a part of it with straight edges (a polygon on the screen), is a pyramid with its tip in
// the eye, and what lies outside one of its sides is not in it.

// The sides of the pyramid over a convex polygon, for the camera with this matrix (from the scene to the screen): for each edge the
// plane through it and the eye, as four numbers, [a, b, c, d], with a x + b y + c z + d the distance from it, more than 0 inside. The
// corners are [x, y], from -1 to 1 over the screen, in the order against the clock.
export function sides(polygon, m) {
  return polygon.map(([x0, y0], i) => {
    const [x1, y1] = polygon[(i + 1) % polygon.length];
    // The edge's line on the screen, a x + b y + c, which is linear before the division by the distance too.
    const [a, b] = [y0 - y1, x1 - x0];
    const c = -(a * x0 + b * y0);
    const plane = [0, 4, 8, 12].map(k => a * m[k] + b * m[k + 1] + c * m[k + 3]);
    const size = Math.hypot(plane[0], plane[1], plane[2]) || 1;

    return plane.map(v => v / size);
  });
}

// Whether any of a ball (its middle and its radius) can lie within all these planes.
export function within(planes, x, y, z, r) {
  for (let i = 0; i < planes.length; i++) {
    const p = planes[i];

    if (p[0] * x + p[1] * y + p[2] * z + p[3] < -r) {
      return false;
    }
  }

  return true;
}

// Where a ball lies in a picture of width x height pixels, for the camera with this matrix, into `box`: [x0, y0, x1, y1] in pixels, which
// grows by it. (In perspective its edge is as far off as that of the nearest or the farthest of its points, whichever is further out.)
export function enclose(box, m, width, height, x, y, z, r) {
  const w = m[3] * x + m[7] * y + m[11] * z + m[15];

  if (w < -r) {
    return;
  }

  if (w - r <= 0.02) {
    box[0] = 0;
    box[1] = 0;
    box[2] = width;
    box[3] = height;
    return;
  }

  for (let axis = 0; axis < 2; axis++) {
    const middle = m[axis] * x + m[axis + 4] * y + m[axis + 8] * z + m[axis + 12];
    const far = r * Math.hypot(m[axis], m[axis + 4], m[axis + 8]);
    const [least, most] = [middle - far, middle + far];
    const pixels = axis ? height : width;

    box[axis] = Math.min(box[axis], (least / (least > 0 ? w + r : w - r) * 0.5 + 0.5) * pixels - 1);
    box[axis + 2] = Math.max(box[axis + 2], (most / (most > 0 ? w - r : w + r) * 0.5 + 0.5) * pixels + 1);
  }
}

// The smallest convex polygon round points [x, y], against the clock.
export function hull(points) {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = list => {
    const edge = [];

    list.forEach(p => {
      while (edge.length > 1) {
        const [a, b] = edge.slice(-2);

        if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) {
          break;
        }

        edge.pop();
      }

      edge.push(p);
    });
    edge.pop();

    return edge;
  };

  return [...half(sorted), ...half(sorted.reverse())];
}
