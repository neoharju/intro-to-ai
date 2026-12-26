// How open a model is to the light round it, point by point: rays marched from each point of its surface through a
// coarse grid of the cells that the surface (its own, or another's) passes through. Worked out once, when the site is
// built, and drawn as shade: in the creases between a head and its neck, under a belly, between the leaves of a cabbage.

// The cells of `size` metres that the surfaces of some meshes pass through.
export function cellsOf(meshes, size) {
  const low = [Infinity, Infinity, Infinity];
  const high = [-Infinity, -Infinity, -Infinity];

  meshes.forEach(({ positions }) => {
    for (let i = 0; i < positions.length; i++) {
      low[i % 3] = Math.min(low[i % 3], positions[i]);
      high[i % 3] = Math.max(high[i % 3], positions[i]);
    }
  });

  const first = low.map(v => Math.floor(v / size));
  const count = high.map((v, k) => Math.floor(v / size) - first[k] + 1);
  const full = new Uint8Array(count[0] * count[1] * count[2]);
  const cellOf = (x, y, z) => {
    const i = Math.floor(x / size) - first[0];
    const j = Math.floor(y / size) - first[1];
    const k = Math.floor(z / size) - first[2];

    return i < 0 || j < 0 || k < 0 || i >= count[0] || j >= count[1] || k >= count[2] ? -1 : (k * count[1] + j) * count[0] + i;
  };

  meshes.forEach(({ positions: p, indices }) => {
    for (let t = 0; t < indices.length; t += 3) {
      const [a, b, c] = [indices[t] * 3, indices[t + 1] * 3, indices[t + 2] * 3];

      full[cellOf(p[a], p[a + 1], p[a + 2])] = 1;
      full[cellOf((p[a] + p[b] + p[c]) / 3, (p[a + 1] + p[b + 1] + p[c + 1]) / 3, (p[a + 2] + p[b + 2] + p[c + 2]) / 3)] = 1;
    }
  });

  return { size, isFull: (x, y, z) => full[cellOf(x, y, z)] === 1 };
}

// How open each vertex of a mesh is, of 0 to 1, on the side its normal points to (`face` 1) or on the other (-1): the
// share of the light from all round that reaches it, where what is further off (up to `reach` steps of 0.8 cells) hides
// less. Nothing comes from below `ground`.
export function openness({ positions, normals }, { size, isFull }, { face = 1, rays = 40, reach = 14, ground = -Infinity } = {}) {
  const open = new Float32Array(positions.length / 3);
  const ways = Array.from({ length: rays }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / rays;
    const a = i * 2.39996;

    return [Math.cos(a) * Math.sqrt(1 - y * y), y, Math.sin(a) * Math.sqrt(1 - y * y)];
  });

  for (let v = 0; v < open.length; v++) {
    const [nx, ny, nz] = [normals[v * 3] * face, normals[v * 3 + 1] * face, normals[v * 3 + 2] * face];
    // (From two cells above the surface, or it would hide itself.)
    const [x, y, z] = [positions[v * 3] + nx * size * 1.9, positions[v * 3 + 1] + ny * size * 1.9, positions[v * 3 + 2] + nz * size * 1.9];
    let light = 0;
    let total = 0;

    for (let w = 0; w < rays; w++) {
      const [dx, dy, dz] = ways[w];
      const facing = dx * nx + dy * ny + dz * nz;

      if (facing > 0.05) {
        let reached = 1;

        for (let i = 0; i < reach; i++) {
          const l = i * size * 0.8;

          if (y + dy * l < ground || isFull(x + dx * l, y + dy * l, z + dz * l)) {
            reached = Math.pow(i / reach, 1.5);
            break;
          }
        }

        total += facing;
        light += facing * reached;
      }
    }

    open[v] = total ? light / total : 1;
  }

  return open;
}

// What `openness` gives, spread between neighbours over the mesh (`rounds` times): a single point that a fold just happens to close
// over is no black fleck then.
export function spread(open, indices, rounds = 2) {
  for (let r = 0; r < rounds; r++) {
    const sum = new Float32Array(open.length);
    const count = new Uint16Array(open.length);

    for (let t = 0; t < indices.length; t += 3) {
      for (let k = 0; k < 3; k++) {
        sum[indices[t + k]] += open[indices[t + ((k + 1) % 3)]] + open[indices[t + ((k + 2) % 3)]];
        count[indices[t + k]] += 2;
      }
    }

    open.forEach((v, i) => {
      open[i] = count[i] ? 0.4 * v + (0.6 * sum[i]) / count[i] : v;
    });
  }

  return open;
}

// The light that reaches a place that is `open` to so much of it, once it has gone to and fro between surfaces of the
// colour `albedo` (each channel of 0 to 1): white things hardly darken in their creases, and what they lose is their
// palest light, so that the creases are warm (Jimenez and others, Practical Realtime Strategies for Accurate Indirect
// Occlusion, 2016).
export const bounced = (open, albedo) => albedo.map(v => Math.max(open, ((open * (2.0404 * v - 0.3324) - 4.7951 * v + 0.6417) * open + 2.7552 * v + 0.6903) * open));
