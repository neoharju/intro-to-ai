// The models of the 3D scenes as they are sent. A sculpted wolf or a coat that has draped over a man takes long to work
// out, so that is done once, when the site is built (scripts/models.mjs), and what comes of it is packed: tens of thousands
// of points with the way each faces, its bones and its colours, in less than a tenth of the room that they take in memory.
// This file unpacks it (and says how it is packed: scripts/models/pack.mjs runs the same steps to write what they read here).
//
// A mesh is told as one would tell it over the telephone. First its triangles: from one triangle the mesh is wound up
// like a ball of wool, round and round its border, and for each step it is enough to say whether the next triangle has a
// new corner or closes a gap between two neighbours on the border (cut-border coding: Gumhold and Strasser, 1998; Touma
// and Gotsman, 1998). Then its points, in that order: each is guessed from the triangle it was added to (as if the two
// made a parallelogram), and only what the guess is off by is said, in steps of a fifth of a millimetre or so. A normal
// is said by how it leans away from that of the triangles round it; where a point of a cloth lay before it draped, by how
// its guess was off for the place where it lies now.
//
// All of that is yes and no, and how surprising each answer is decides how much room it takes (an adaptive binary range
// coder, as in LZMA): in a smooth, regular part of a mesh a triangle takes less than a bit.
//
// Everything is worked out with +, -, *, / and square roots, whose results are the same in every browser, so that both
// sides guess alike.

// --- the coder ---

// How many chances a whole number takes, and how many there are.
const NUMBER = 32;
export const CHANCES = 1 << 14;

// Reads the answers from bytes. bit(i) is one whose chance has the number i; raw(n), a number of n bits, all equally
// likely; tree(i, n), one of n bits that uses the chances from i on; number(i), a whole number, near 0 as a rule.
export function createReader(bytes) {
  // The chances that an answer is no: two for each, one that learns fast and one slowly.
  const fast = new Uint16Array(CHANCES).fill(32768);
  const slow = new Uint16Array(CHANCES).fill(32768);
  let at = 5;
  let range = 0xffffffff;
  let code = ((bytes[1] << 24) | (bytes[2] << 16) | (bytes[3] << 8) | bytes[4]) >>> 0;

  function bit(i) {
    const p = (fast[i] + slow[i]) >>> 5 || 1;
    const bound = (range >>> 12) * p;
    let yes = 0;

    if (code < bound) {
      range = bound;
      fast[i] += (65535 - fast[i]) >> 4;
      slow[i] += (65535 - slow[i]) >> 7;
    } else {
      code -= bound;
      range -= bound;
      fast[i] -= fast[i] >> 4;
      slow[i] -= slow[i] >> 7;
      yes = 1;
    }

    while (range < 0x1000000) {
      range = (range << 8) >>> 0;
      code = ((code << 8) | bytes[at++]) >>> 0;
    }

    return yes;
  }

  function raw(n) {
    let value = 0;

    for (let k = 0; k < n; k++) {
      range >>>= 1;

      const yes = code >= range ? 1 : 0;

      code -= yes * range;
      value = value * 2 + yes;

      while (range < 0x1000000) {
        range = (range << 8) >>> 0;
        code = ((code << 8) | bytes[at++]) >>> 0;
      }
    }

    return value;
  }

  return { bit, raw, ...composed(bit, raw) };
}

// The longer answers, made of yes and no (and written by the same steps: `value` is what is to be written, and nothing
// when it is read).
export function composed(bit, raw) {
  const tree = (i, n, value = 0) => {
    let node = 1;

    for (let k = n - 1; k >= 0; k--) {
      node = node * 2 + bit(i + node, (value >> k) & 1);
    }

    return node - (1 << n);
  };
  // How many binary digits it has, its sign, its second digit, and the rest as they are.
  const number = (i, value = 0) => {
    const size = Math.abs(value);
    const digits = tree(i, 4, 32 - Math.clz32(size));

    if (digits === 0) {
      return 0;
    }

    const minus = bit(i + 16, value < 0 ? 1 : 0);
    let result = 1;

    if (digits > 1) {
      result = 2 + bit(i + 16 + digits, (size >> (digits - 2)) & 1);

      if (digits > 2) {
        result = result * 2 ** (digits - 2) + raw(digits - 2, size & (2 ** (digits - 2) - 1));
      }
    }

    return minus ? -result : result;
  };

  // A number as it is, in 32 bits.
  const step = (value = 0) => {
    const real = new Float32Array([value]);
    const whole = new Uint32Array(real.buffer);

    whole[0] = raw(32, whole[0]);

    return real[0];
  };

  return { tree, number, step };
}

// --- a mesh ---

// What a step round the border can say: nothing there (an edge of the mesh), a new corner, the next or the last point of
// the border, or some other point there is already.
export const BORDER = 0;
export const NEW = 1;
export const AFTER = 2;
export const BEFORE = 3;
export const OLD = 4;

// Where the chances of each kind of answer begin.
const STEPS = 0;
const FAR = STEPS + 5 * 10 * 8 * 8;
const SEED = FAR + NUMBER;
const TAGS = SEED + 4;
const FLIP = TAGS + 2 * (2 + 256);
const NUMBERS = FLIP + 2;

// Winds up the triangles. `made` counts the points as they appear, and `from` keeps the two at the edge that each was
// added to and the one across it.
function wind(io, source, vertices, triangles, nodes) {
  const indices = new (vertices > 65535 ? Uint32Array : Uint16Array)(triangles * 3);
  const from = new Int32Array(vertices * 3);
  const valence = new Uint8Array(vertices);
  // The border: a ring (or several) of nodes, each with its point (-1 once it is gone), the ones before and after it, and
  // the point across the edge that goes from it to the next.
  const [point, next, prev, across] = [0, 1, 2, 3].map(() => new Int32Array(nodes));
  const nodeOf = new Int32Array(vertices).fill(-1);
  let made = 0;
  let count = 0;
  let done = 0;
  let last = 0;

  const node = (v, before, after, opposite) => {
    point[count] = v; prev[count] = before; next[count] = after; across[count] = opposite;
    nodeOf[v] = count;

    return count++;
  };
  const triangle = (a, b, c) => {
    indices[done * 3] = a; indices[done * 3 + 1] = b; indices[done * 3 + 2] = c;
    valence[a] += 1; valence[b] += 1; valence[c] += 1;
    done += 1;
  };
  const fresh = (a, b, c) => {
    from[made * 3] = a; from[made * 3 + 1] = b; from[made * 3 + 2] = c;

    return made++;
  };

  for (let g = 0; done < triangles;) {
    // A part of the mesh begins with a triangle of its own.
    const start = source && source.begin(made);
    const corners = [];

    for (let k = 0; k < 3; k++) {
      const near = k ? corners[k - 1] : Math.max(0, made - 1);

      corners.push(io.bit(SEED + k, source && (start[k] === -1 ? 1 : 0)) ? fresh(k ? corners[0] : near, near, k ? corners[0] : near)
        : made - 1 - io.number(FAR, source && made - 1 - start[k]));
    }

    const [a, b, c] = corners;

    triangle(a, b, c);
    node(a, count + 2, count + 1, c);
    node(b, count - 1, count + 1, a);
    node(c, count - 1, count - 2, b);

    for (; g < count; g++) {
      // All that is still missing round this point of the border.
      while (point[g] >= 0) {
        const n = next[g];
        const p = prev[g];
        const [v, w] = [point[g], point[n]];
        // (A node with a lower number than this one is done with: nothing can be added to its edge.)
        const after = n > g ? point[next[n]] : -1;
        const before = p > g ? point[p] : -1;
        const step = io.tree(STEPS + 8 * (last + 5 * (Math.min(9, valence[v]) + 10 * Math.min(7, valence[w]))), 3, source && source.step(v, w, after, before, made));

        last = step;

        if (step === BORDER) {
          break;
        }

        if (step === NEW) {
          const u = fresh(v, w, across[g]);

          triangle(w, v, u);
          next[g] = prev[n] = node(u, g, n, v);
          across[g] = w;
        } else if (step === AFTER) {
          const q = next[n];

          triangle(w, v, point[q]);
          point[n] = -1;
          next[g] = q;
          prev[q] = g;
          across[g] = w;

          if (q === p) {
            point[g] = point[q] = -1;
          }
        } else if (step === BEFORE) {
          triangle(w, v, point[p]);
          point[g] = -1;
          next[p] = n;
          prev[n] = p;
          across[p] = v;
        } else {
          // The border meets itself (or another border): it is cut there, and its ends are joined crosswise.
          const u = made - 1 - io.number(FAR, source && made - 1 - source.old);
          const s = nodeOf[u];

          triangle(w, v, u);

          if (s >= 0 && point[s] === u) {
            const q = node(u, prev[s], n, v);

            next[prev[q]] = q;
            prev[n] = q;
            next[g] = s;
            prev[s] = g;
          } else {
            next[g] = prev[n] = node(u, g, n, v);
          }

          across[g] = w;
        }
      }
    }
  }

  return { indices, from, count };
}

// The normals that the triangles themselves give the points (those of the larger triangles count more).
function facing(positions, indices) {
  const normals = new Float64Array(positions.length);

  for (let t = 0; t < indices.length; t += 3) {
    const a = indices[t] * 3;
    const b = indices[t + 1] * 3;
    const c = indices[t + 2] * 3;
    const ux = positions[b] - positions[a];
    const uy = positions[b + 1] - positions[a + 1];
    const uz = positions[b + 2] - positions[a + 2];
    const vx = positions[c] - positions[a];
    const vy = positions[c + 1] - positions[a + 1];
    const vz = positions[c + 2] - positions[a + 2];
    const x = uy * vz - uz * vy;
    const y = uz * vx - ux * vz;
    const z = ux * vy - uy * vx;

    normals[a] += x; normals[a + 1] += y; normals[a + 2] += z;
    normals[b] += x; normals[b + 1] += y; normals[b + 2] += z;
    normals[c] += x; normals[c + 1] += y; normals[c + 2] += z;
  }

  return normals;
}

// How finely a normal is told: in steps of its lean of one part in so many.
const LEAN = 255;

// How a number of a point is guessed: as the fourth corner of a parallelogram, as halfway between the two points at the edge,
// or as the parallelogram and what that was off by for the place of the point.
export const ACROSS = 0;
export const HALFWAY = 1;
export const ALIKE = 2;

// Reads a mesh (or writes `source`, see scripts/models/pack.mjs, and returns it as it will be read), a part at a time
// (pace.js).
export function* packedMesh(io, source = null) {
  const vertices = io.raw(20, source && source.vertices);
  const triangles = io.raw(20, source && source.triangles);
  const nodes = io.raw(21, source && source.nodes);
  const { indices, from, count } = wind(io, source, vertices, triangles, nodes);
  const mesh = { indices };
  let stream = 0;

  if (source) {
    source.wound(count);
  }

  yield;

  // One number of every point: how fine it is, how it is guessed, whether it is the square root that is told (of a colour, so
  // that a dark one is told as well as a light one), and how far off each guess is. How far off the last guesses were says
  // how far off this one may be.
  const placed = [];
  const column = (name, width, k, out) => {
    const step = io.step(source && source.steps[name][k]);
    const root = io.raw(1, source && (source.roots.includes(name + k) ? 1 : 0));
    const way = io.raw(2, source && source.way(name, k, from, step, placed));
    const like = way === ALIKE ? placed[k] : null;
    const values = new Int32Array(vertices);
    const base = NUMBERS + NUMBER * 16 * stream;
    let off = 0;

    for (let v = 0; v < vertices; v++) {
      const a = from[v * 3];
      const b = from[v * 3 + 1];
      const c = from[v * 3 + 2];
      const guess = way === HALFWAY ? (values[a] + values[b]) >> 1
        : values[a] + values[b] - values[c] + (like ? like[v] - like[a] - like[b] + like[c] : 0);
      const error = io.number(base + NUMBER * Math.min(15, off), source && Math.round(source.value(name, v * width + k) / step) - guess);

      values[v] = guess + error;
      off = (off + 32 - Math.clz32(Math.abs(error)) + 1) >> 1;
    }

    for (let v = 0; v < vertices; v++) {
      const value = values[v] * step;

      out[v * width + k] = root ? value * Math.abs(value) : value;
    }

    stream += 1;

    return values;
  };
  function* columns(name, width, kept = []) {
    const out = new Float32Array(vertices * width);

    for (let k = 0; k < width; k++) {
      kept[k] = column(name, width, k, out);
      yield;
    }

    return out;
  }

  mesh.positions = yield* columns('positions', 3, placed);

  // The normals, each by its lean from the mean of the triangles round it, along two directions across that.
  const mean = facing(mesh.positions, indices);
  const base = NUMBERS + NUMBER * 16 * stream;

  mesh.normals = new Float32Array(vertices * 3);
  stream += 2;

  let off = 0;

  for (let v = 0; v < vertices; v++) {
    let [x, y, z] = [mean[v * 3], mean[v * 3 + 1], mean[v * 3 + 2]];
    const length = Math.sqrt(x * x + y * y + z * z);

    if (length > 0) {
      x /= length; y /= length; z /= length;
    } else {
      y = 1;
    }

    // Across it: s and t (Duff and others, Building an Orthonormal Basis, Revisited, 2017).
    const sign = z >= 0 ? 1 : -1;
    const a = -1 / (sign + z);
    const b = x * y * a;
    const s = [1 + sign * x * x * a, sign * b, -sign * x];
    const t = [b, sign + y * y * a, -y];
    const lean = source && source.lean(v, [x, y, z], s, t, LEAN);
    const back = io.bit(FLIP, source && (lean[2] < 0 ? 1 : 0)) ? -1 : 1;
    const p = io.number(base + NUMBER * Math.min(15, off), source && lean[0]);
    const q = io.number(base + NUMBER * (16 + Math.min(15, off)), source && lean[1]);
    const [i, j] = [p / LEAN, q / LEAN];
    const k = back * Math.sqrt(Math.max(0, 1 - i * i - j * j));

    off = (off + 32 - Math.clz32(Math.abs(p) + Math.abs(q))) >> 1;
    mesh.normals[v * 3] = i * s[0] + j * t[0] + k * x;
    mesh.normals[v * 3 + 1] = i * s[1] + j * t[1] + k * y;
    mesh.normals[v * 3 + 2] = i * s[2] + j * t[2] + k * z;
  }

  yield;

  // Its two bones and its two materials (packed two to a number, see sculpt.js), as a rule those of a neighbour; and how much
  // of the second of each.
  mesh.extra = new Float32Array(vertices * 4);

  for (let k = 0; k < 2; k++) {
    for (let v = 0; v < vertices; v++) {
      const near = [0, 1].map(j => mesh.extra[from[v * 3 + j] * 4 + k]);
      const own = source && source.value('extra', v * 4 + k);
      const room = TAGS + k * (2 + 256);

      mesh.extra[v * 4 + k] = io.bit(room, source && (own === near[0] ? 0 : 1)) === 0 ? near[0]
        : near[1] !== near[0] && io.bit(room + 1, source && (own === near[1] ? 0 : 1)) === 0 ? near[1]
          : io.tree(room + 2, 8, own || 0);
    }
  }

  column('extra', 4, 2, mesh.extra);
  column('extra', 4, 3, mesh.extra);
  yield;

  // What else its points bring: the numbers of their skin, how open they are to the light, how thickly hair grows on them.
  for (const [name, width] of [['skin', 4], ['flow', 3], ['open', 1], ['dense', 1]]) {
    mesh[name] = io.raw(1, source && (source.steps[name] ? 1 : 0)) ? yield* columns(name, width) : null;
  }

  return mesh;
}

// A model from a file: which code it was made with (KEY bytes, for scripts/models.mjs), then its meshes, those whose numbers
// mean the same in one.
export const KEY = 8;

export function* unpack(bytes) {
  const io = createReader(bytes.subarray(KEY));
  const meshes = [];

  for (let left = io.raw(4); left > 0; left--) {
    meshes.push(yield* packedMesh(io));
  }

  return meshes;
}
