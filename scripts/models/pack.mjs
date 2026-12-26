// Packs models for the 3D scenes: the writing side of src/javascripts/viz/gl/packed.js, whose steps it runs. For each answer
// that packedMesh would read, it says what there is to say about a mesh (sourceOf), and the coder below writes it down.
import { ACROSS, AFTER, ALIKE, BEFORE, BORDER, CHANCES, composed, HALFWAY, KEY, NEW, OLD, packedMesh } from '../../src/javascripts/viz/gl/packed.js';
import { atOnce } from '../../src/javascripts/viz/gl/pace.js';

const WIDTHS = { positions: 3, extra: 4, skin: 4, flow: 3, open: 1, dense: 1 };

// The coder: what createReader reads, written (as LZMA's range coder does, with its carry).
function createWriter() {
  const fast = new Uint16Array(CHANCES).fill(32768);
  const slow = new Uint16Array(CHANCES).fill(32768);
  const out = [];
  let low = 0;
  let range = 0xffffffff;
  let held = 0;
  let pending = 1;

  const shift = () => {
    if (low < 0xff000000 || low >= 0x100000000) {
      const carry = low >= 0x100000000 ? 1 : 0;

      for (let byte = held; pending; pending--, byte = 255) {
        out.push((byte + carry) & 255);
      }

      held = Math.floor(low / 0x1000000) & 255;
    }

    pending += 1;
    low = (low % 0x1000000) * 256;
  };
  const settle = () => {
    while (range < 0x1000000) {
      range = (range << 8) >>> 0;
      shift();
    }
  };

  function bit(i, yes) {
    if (i >= CHANCES) {
      throw new Error(`packed.js has ${CHANCES} chances, and number ${i} was asked for`);
    }

    const p = (fast[i] + slow[i]) >>> 5 || 1;
    const bound = (range >>> 12) * p;

    if (yes) {
      low += bound;
      range -= bound;
      fast[i] -= fast[i] >> 4;
      slow[i] -= slow[i] >> 7;
    } else {
      range = bound;
      fast[i] += (65535 - fast[i]) >> 4;
      slow[i] += (65535 - slow[i]) >> 7;
    }

    settle();

    return yes ? 1 : 0;
  }

  function raw(n, value) {
    for (let k = n - 1; k >= 0; k--) {
      range >>>= 1;
      low += (Math.floor(value / 2 ** k) % 2) * range;
      settle();
    }

    return value;
  }

  return {
    bit, raw, ...composed(bit, raw),
    size: () => out.length,
    finish() {
      for (let k = 0; k < 5; k++) {
        shift();
      }

      return out;
    },
  };
}

// What there is to say about a mesh: `steps`, how finely each of its numbers is told ({ skin: [a, b, c, d], ... }); `roots`,
// the ones that are told as square roots ('skin0'), which the mesh holds as such; `nodes`, how much room the border takes.
function sourceOf(mesh, steps, roots, nodes) {
  const all = mesh.positions.length / 3;
  const { indices } = mesh;
  // The triangles that are any, and where each edge is, by its direction.
  const list = [];
  const used = new Uint8Array(all);

  for (let t = 0; t < indices.length; t += 3) {
    const [a, b, c] = [indices[t], indices[t + 1], indices[t + 2]];

    if (a !== b && b !== c && a !== c) {
      list.push(a, b, c);
      used[a] = used[b] = used[c] = 1;
    }
  }

  const triangles = list.length / 3;
  const edges = new Map();

  for (let i = 0; i < list.length; i++) {
    const key = list[i] * all + list[i - (i % 3) + ((i + 1) % 3)];

    edges.set(key, [...(edges.get(key) || []), i]);
  }

  const taken = new Uint8Array(triangles);
  // The points in the order in which they are told, and the number that each gets by that.
  const order = [];
  const number = new Int32Array(all).fill(-1);
  const name = v => {
    number[v] = order.length;
    order.push(v);
  };
  let first = 0;

  return {
    vertices: used.reduce((sum, one) => sum + one, 0),
    triangles,
    nodes,
    steps,
    roots,
    old: 0,
    count: 0,
    wound(count) {
      this.count = count;
    },
    begin() {
      while (taken[first]) {
        first += 1;
      }

      taken[first] = 1;

      return [0, 1, 2].map(k => {
        const v = list[first * 3 + k];

        if (number[v] >= 0) {
          return number[v];
        }

        name(v);

        return -1;
      });
    },
    step(v, w, after, before) {
      const there = (edges.get(order[w] * all + order[v]) || []).find(i => !taken[Math.floor(i / 3)]);

      if (there === undefined) {
        return BORDER;
      }

      const apex = list[there - (there % 3) + ((there + 2) % 3)];

      taken[Math.floor(there / 3)] = 1;

      if (number[apex] < 0) {
        name(apex);

        return NEW;
      }

      this.old = number[apex];

      return this.old === after ? AFTER : this.old === before ? BEFORE : OLD;
    },
    value(column, i) {
      const width = WIDTHS[column];

      return mesh[column][order[Math.floor(i / width)] * width + (i % width)];
    },
    // The way of guessing that is off by least.
    way(column, k, from, step, placed) {
      const width = WIDTHS[column];
      const q = Int32Array.from(order, (_, v) => Math.round(this.value(column, v * width + k) / step));
      const alike = column === 'skin' && k < 3 && step === steps.positions[k] ? placed[k] : null;
      const cost = [0, 0, alike ? 0 : Infinity];

      for (let v = 1; v < q.length; v++) {
        const [a, b, c] = [from[v * 3], from[v * 3 + 1], from[v * 3 + 2]];

        cost[ACROSS] += Math.log2(1 + Math.abs(q[v] - (q[a] + q[b] - q[c])));
        cost[HALFWAY] += Math.log2(1 + Math.abs(q[v] - ((q[a] + q[b]) >> 1)));

        if (alike) {
          cost[ALIKE] += Math.log2(1 + Math.abs(q[v] - (q[a] + q[b] - q[c] + alike[v] - alike[a] - alike[b] + alike[c])));
        }
      }

      return cost.indexOf(Math.min(...cost));
    },
    lean(v, n, s, t, fine) {
      const m = Array.from(mesh.normals.subarray(order[v] * 3, order[v] * 3 + 3));
      const l = Math.hypot(...m) || 1;
      const dot = (a, b) => (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / l;

      return [Math.round(dot(m, s) * fine), Math.round(dot(m, t) * fine), dot(m, n)];
    },
  };
}

// The file of a model of several meshes: [{ mesh, steps, roots }]; `key` (KEY bytes) says which code it was made with.
export function pack(meshes, key) {
  const io = createWriter();

  io.raw(4, meshes.length);
  meshes.forEach(({ mesh, steps, roots }) => {
    // (Told to nobody first, to know how much room the border takes.)
    const dry = sourceOf(mesh, steps, roots, mesh.indices.length);

    atOnce(packedMesh(createWriter(), dry));
    atOnce(packedMesh(io, sourceOf(mesh, steps, roots, dry.count)));
  });

  const told = io.finish();
  const file = new Uint8Array(KEY + told.length);

  file.set(key);
  file.set(told, KEY);

  return file;
}
