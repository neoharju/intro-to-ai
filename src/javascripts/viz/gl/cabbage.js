// The cabbage of the river crossing, modelled in metres after a photograph: a tight, glossy head of leaves wrapped over
// each other, a third of a metre with the wrapper leaves that stand round it, darker, wavy at their rims and rolled
// back in places. Each leaf is a sheet, laid out flat (its outline, how its rim rolls and waves) and wrapped round the
// head, or standing up beside it; its veins, their net and its folds come from one texture (venation.js), raised on the
// outside of a leaf and pale on its inside. It is shaded as a leaf is: waxy, paler along its veins and towards its stalk,
// and lit through where the sun is behind it.
//
// It can be eaten: `bite(n, from)` takes n bites out of it (up to BITES, a share of the last one growing), from the side
// that lies at the angle `from`: balls that are cut out of its leaves, whose insides show what a cabbage is within,
// layer on layer round a white stalk. What is left in the end is the stump.
//
// Bones: 1 the cabbage, 2 what the bites lay bare (turned to where they come from). Materials: 0 the leaves of the head,
// 1 the wrapper leaves, 2 the inside, 3 the stalk; 15 carries the bites to the shader.
import { createFigure } from './figures';
import { sphere } from './geometry';
import { BITES } from './meal';
import { cellsOf, openness } from './occlusion';
import { concat, noise } from './sculpt';
import { lathe } from './shapes';
import { BELOW, PIECE, createVenation } from './venation';

// The head: its middle, its radius (without the wrapper leaves) and how it is stretched.
const HEAD = [0, 0.131, 0];
const RADIUS = 0.117;
const TALL = 1.07;
const LEAN = 0.2;
// The bites: their middles (from the side at +z) and radii, in the order they are taken.
const BITE = [
  [0.02, 0.245, 0.085, 0.066], [-0.07, 0.19, 0.095, 0.062], [0.075, 0.175, 0.09, 0.066], [0.0, 0.16, 0.085, 0.074],
  [-0.05, 0.255, 0.0, 0.092], [0.075, 0.235, -0.02, 0.098], [-0.01, 0.215, -0.075, 0.118],
];

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));

  return t * t * (3 - 2 * t);
};
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const unit = a => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;

  return [a[0] / l, a[1] / l, a[2] / l];
};
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

// How a bite tears (a factor of its radius less one) in a direction from its middle; the same in the shader.
const torn = ([x, y, z]) => 0.075 * (Math.sin(x * 7 + 1.3) * Math.sin(y * 6 + 0.4) + 0.6 * Math.sin(z * 11 + y * 9));

// A leaf as a sheet. Flat, it is round, `long` and at most twice `wide`, its rim a little scalloped, narrowing to its
// stalk at (0, 0); `at(x, y)` carries a point of the flat leaf (x across, y along, in metres) to its place. The last
// `roll[0]` metres before its rim roll back round a cylinder of radius `roll[1]` (more in some places than in others:
// `roll[2]` how much; on the side `roll[3]`, if that is given), and within `frill[0]` of the rim it waves by `frill[1]`.
// Its grid is a square bent into a disc, so that the grid's border is the rim.
function sheet({ long, wide, at, roll = null, frill = [0.05, 0.006], material, code, seed, mirrored = false, cells = 34 }) {
  const middle = 0.55 * long;
  // (A leaf larger than the piece in the texture shows it enlarged.)
  const shown = Math.min(1, 0.36 / long, 0.19 / wide);
  // The rim in the direction (s, c) from the leaf's middle (c: towards its tip).
  const rim = (s, c, a) => {
    const down = Math.max(0, -c);
    const k = 1 + 0.03 * noise(a * 2.6 + seed, seed, 0) + 0.018 * noise(a * 8 + seed, seed, 4);

    return [wide * s * (1 - 0.3 * down * down) * k, (c > 0 ? long - middle : middle) * c * (c > 0 ? k : 1)];
  };
  // The place of a flat point, the leaf's outward normal there and the way (dx, dy) leads.
  const framed = (x, y, dx, dy) => {
    const e = 0.001;
    const across = unit(add(at(x + e, y), at(x - e, y), -1));
    const along = unit(add(at(x, y + e), at(x, y - e), -1));

    return [at(x, y), unit(cross(across, along)), unit([0, 1, 2].map(k => across[k] * dx + along[k] * dy))];
  };
  const positions = [];
  const skin = [];

  for (let i = 0; i <= cells; i++) {
    for (let j = 0; j <= cells; j++) {
      const [u, v] = [(2 * j) / cells - 1, (2 * i) / cells - 1];
      const dx = u * Math.sqrt(1 - (v * v) / 2);
      const dy = v * Math.sqrt(1 - (u * u) / 2);
      const l = Math.hypot(dx, dy);
      // (Closer together towards the rim, where the leaf waves and rolls.)
      const rho = l * (1 + 0.32 * (1 - l));
      const [sin, cos] = l > 1e-6 ? [dx / l, dy / l] : [0, 1];
      const angle = Math.atan2(sin, cos);
      const [ex, ey] = rim(sin, cos, angle);
      const far = Math.hypot(ex, ey) || 1;
      const [ux, uy] = [ex / far, ey / far];
      const d = (1 - rho) * far;
      const x = ex * rho;
      const y = middle + ey * rho;
      // How far up the leaf the rim is loose (it is not at the stalk).
      const loose = smooth(0.12, 0.45, y / long);
      let over = 0;

      if (roll) {
        over = Math.max(0, roll[0] * (1 + roll[2] * noise(angle * 1.9 + seed, seed * 1.7, 3)) * loose
          * (roll[3] ? smooth(-0.2, 0.5, roll[3] * sin) : 1) - d);
      }

      let [p, n, out] = framed(x - ux * over, y - uy * over, ux, uy);

      if (over > 0) {
        const turn = over / roll[1];

        p = add(add(p, out, Math.sin(turn) * roll[1]), n, (1 - Math.cos(turn)) * roll[1]);
        n = add([n[0] * Math.cos(turn), n[1] * Math.cos(turn), n[2] * Math.cos(turn)], out, -Math.sin(turn));
      }

      p = add(p, n, Math.pow(1 - smooth(0, frill[0], d), 1.5) * frill[1] * loose
        * (Math.sin(angle * 11 + seed * 2.1) + 0.8 * noise(angle * 5.5, seed, 9) + 0.45 * Math.sin(angle * 27 + seed)));
      positions.push(...p);
      skin.push((mirrored ? -x : x) * shown / PIECE + 0.5, (y * shown + BELOW) / PIECE, d, code);
    }
  }

  const indices = [];
  const w = cells + 1;

  for (let i = 0; i < cells; i++) {
    for (let j = 0; j < cells; j++) {
      const k = i * w + j;

      indices.push(k, k + 1, k + w + 1, k, k + w + 1, k + w);
    }
  }

  // It lies as the photograph's does, leaning back; nothing goes into the ground.
  const lying = new Float32Array(positions.length);

  for (let v = 0; v < positions.length; v += 3) {
    lying.set(lean(positions[v], positions[v + 1], positions[v + 2]), v);
    lying[v + 1] = lying[v + 1] > 0.01 ? lying[v + 1] : 0.01 * Math.exp((lying[v + 1] - 0.01) / 0.01);
  }

  // The normals, from the sheet as it lies now.
  const normals = new Float32Array(lying.length);

  for (let t = 0; t < indices.length; t += 3) {
    const [a, b, c] = [indices[t] * 3, indices[t + 1] * 3, indices[t + 2] * 3];
    const n = cross([0, 1, 2].map(k => lying[b + k] - lying[a + k]), [0, 1, 2].map(k => lying[c + k] - lying[a + k]));

    [a, b, c].forEach(v => n.forEach((value, k) => { normals[v + k] += value; }));
  }

  for (let v = 0; v < normals.length; v += 3) {
    normals.set(unit(normals.subarray(v, v + 3)), v);
  }

  return tagged({ positions: lying, normals, indices, skin: new Float32Array(skin) }, 1, material);
}

// The cabbage leans back about the middle of its head, its stalk coming a little to the front.
function lean(x, y, z) {
  const [s, c] = [Math.sin(LEAN), Math.cos(LEAN)];

  return [x, HEAD[1] + (y - HEAD[1]) * c + z * s, z * c - (y - HEAD[1]) * s];
}

function tagged(mesh, bone, material) {
  const count = mesh.positions.length / 3;
  const extra = new Float32Array(count * 4);

  for (let v = 0; v < count; v++) {
    extra.set([bone * 17, material * 17, 0, 1], v * 4);
  }

  return { ...mesh, extra };
}

// The head is no ball: a little square, its shoulders fuller.
const shoulders = d => Math.pow(d.reduce((sum, v) => sum + Math.pow(Math.abs(v), 2.35), 0), -1 / 2.35);

// A leaf of the head: wrapped over it from the stalk below, up the side at the azimuth `turn` and over the top; each
// lies on those before it, one edge tucked in and the other lifted.
function headLeaf(turn, layer, long, wide, seed) {
  const [s, c] = [Math.sin(turn), Math.cos(turn)];
  const at = (x, y) => {
    const up = 0.18 + y / RADIUS;
    const aside = x / RADIUS;
    const m = [Math.sin(up) * s, -Math.cos(up), Math.sin(up) * c];
    const d = [Math.cos(aside) * m[0] + Math.sin(aside) * c, Math.cos(aside) * m[1], Math.cos(aside) * m[2] - Math.sin(aside) * s];
    const lift = 0.0036 * layer + 0.0045 * smooth(0.02, 0.16, x) - 0.002 * smooth(0.04, 0.16, -x) + 0.003 * smooth(0.2, 0.31, y)
      + 0.0045 * noise(d[0] * 2.3 + seed, d[1] * 2.3, d[2] * 2.3);
    const r = (RADIUS - 0.012) * shoulders(d) + lift;

    return [HEAD[0] + d[0] * r, HEAD[1] + d[1] * r * TALL, HEAD[2] + d[2] * r];
  };

  return sheet({ long, wide, at, roll: [0.009, 0.007, 0.8], frill: [0.02, 0.0015], material: 0, code: layer, seed, mirrored: layer % 2 > 0 });
}

// A wrapper leaf: it leaves the stalk under the head and stands up round it, along a line given by its distances from
// the axis and its heights; `hug` how much its sides lean towards the head.
function wrapper(turn, line, { long = 0.34, wide = 0.17, hug = 0.1, ...options }) {
  // The line, as a smooth curve by its length.
  const table = [];
  let length = 0;

  for (let i = 0; i <= 80; i++) {
    const u = (i / 80) * (line.length - 1);
    const k = Math.min(line.length - 2, Math.floor(u));
    const f = u - k;
    const P = [line[Math.max(0, k - 1)], line[k], line[k + 1], line[Math.min(line.length - 1, k + 2)]];
    const point = [0, 1].map(a => 0.5 * (2 * P[1][a] + (P[2][a] - P[0][a]) * f + (2 * P[0][a] - 5 * P[1][a] + 4 * P[2][a] - P[3][a]) * f * f
      + (3 * P[1][a] - P[0][a] - 3 * P[2][a] + P[3][a]) * f * f * f));

    length += i ? Math.hypot(point[0] - table[i - 1][1], point[1] - table[i - 1][2]) : 0;
    table.push([length, ...point]);
  }

  const at = (x, y) => {
    const l = Math.max(0, (y / long) * length);
    let i = 1;

    while (i < 80 && table[i][0] < l) {
      i += 1;
    }

    const [a, b] = [table[i - 1], table[i]];
    const f = (l - a[0]) / (b[0] - a[0]);
    const r = a[1] + (b[1] - a[1]) * f;
    const h = a[2] + (b[2] - a[2]) * f;
    const angle = turn + x / Math.max(0.085, r);
    const near = r * (1 - hug * (x / wide) * (x / wide)) + 0.011 * noise(x * 13 + options.seed, y * 13, options.seed * 3)
      + 0.0055 * noise(x * 31, y * 24 + options.seed, 5);

    return [Math.sin(angle) * near, h - 0.03 * smooth(0, 1, Math.abs(x) / wide) * smooth(0.05, 0.2, h) + 0.004, Math.cos(angle) * near];
  };

  return sheet({ long, wide, at, material: 1, ...options });
}

// How open each point of the leaves is to the light, on its outside and on its inside (occlusion.js), beside the leaves
// of `others`; the ground is below.
const CELL = 0.009;

function shaded(mesh, others) {
  const cells = cellsOf(others, CELL);
  const [outside, inside] = [1, -1].map(face => openness(mesh, cells, { face, ground: 0 }));

  return new Float32Array(outside.length * 3).map((_, i) => [outside, inside, null][i % 3]?.[Math.floor(i / 3)] ?? 0);
}

function sculpted() {
  const inner = sphere(RADIUS - 0.0125, 40, 24);

  // (Under the leaves of the head, a ball that shows where they leave a gap.)
  for (let v = 0; v < inner.positions.length; v += 3) {
    const k = shoulders([0, 1, 2].map(i => inner.positions[v + i] / (RADIUS - 0.0125)));

    inner.positions.set(lean(inner.positions[v] * k, HEAD[1] + inner.positions[v + 1] * k * TALL, inner.positions[v + 2] * k), v);
  }

  const head = concat([
    tagged({ ...inner, skin: new Float32Array(inner.positions.length / 3 * 4).map((_, i) => [0.62, 0.55, 1, 0][i % 4]) }, 1, 0),
    ...[2.75, -1.35, 1.1, -2.7].map((turn, i) => headLeaf(turn, i, 0.35, 0.165, i * 3.7 + 1)),
    headLeaf(-0.5, 4, 0.31, 0.142, 7.7),
  ]);
  // The tall leaf behind the head to the left, the one at the right that rolls back its rim, a third behind; the low
  // ones, of which little but the rims shows, at the left and at the right.
  const wrappers = concat([
    wrapper(-2.65, [[0.018, 0.02], [0.088, 0.022], [0.14, 0.062], [0.165, 0.125], [0.169, 0.192], [0.156, 0.256], [0.124, 0.31], [0.084, 0.34]],
      { long: 0.45, wide: 0.185, hug: 0.0, frill: [0.045, 0.0052], code: 5, seed: 1.3, cells: 50 }),
    wrapper(1.95, [[0.018, 0.02], [0.084, 0.026], [0.128, 0.07], [0.142, 0.13], [0.14, 0.2], [0.128, 0.265], [0.108, 0.31]],
      { long: 0.38, wide: 0.205, roll: [0.08, 0.017, 0.35, -1], frill: [0.04, 0.004], code: 6, seed: 4.1, mirrored: true, cells: 50 }),
    wrapper(2.95, [[0.018, 0.02], [0.085, 0.004], [0.15, 0.048], [0.178, 0.12], [0.187, 0.19], [0.205, 0.24]],
      { long: 0.33, wide: 0.18, roll: [0.022, 0.012, 1], frill: [0.045, 0.007], code: 7, seed: 8.6, cells: 42 }),
    wrapper(-1.6, [[0.018, 0.02], [0.08, 0.004], [0.121, 0.034], [0.136, 0.08], [0.141, 0.125]],
      { long: 0.21, wide: 0.125, hug: 0.04, roll: [0.013, 0.008, 1], frill: [0.03, 0.004], code: 8, seed: 2.2, mirrored: true }),
    wrapper(1.62, [[0.018, 0.02], [0.08, 0.0], [0.12, 0.018], [0.136, 0.045], [0.144, 0.065]],
      { long: 0.185, wide: 0.14, hug: 0.02, roll: [0.012, 0.008, 1], frill: [0.03, 0.005], code: 9, seed: 5.9 }),
  ]);

  // (What stands in the light of a leaf of the head is the wrapper leaves; of those, everything.)
  head.flow = shaded(head, [wrappers]);
  wrappers.flow = shaded(wrappers, [wrappers, head]);

  const insides = BITE.map(([x, y, z, radius], k) => {
    const mesh = sphere(1, 26, 16);
    const count = mesh.positions.length / 3;
    const skin = new Float32Array(count * 4);

    for (let v = 0; v < count; v++) {
      const d = mesh.positions.subarray(v * 3, v * 3 + 3);
      const r = radius * (1 + torn(d));

      skin.set([k, 0, 0, 20], v * 4);
      mesh.normals.set([-d[0], -d[1], -d[2]], v * 3);
      mesh.positions.set([x + d[0] * r, y + d[1] * r, z + d[2] * r], v * 3);
    }

    // (Seen from within.)
    for (let t = 0; t < mesh.indices.length; t += 3) {
      [mesh.indices[t], mesh.indices[t + 1]] = [mesh.indices[t + 1], mesh.indices[t]];
    }

    return tagged({ ...mesh, skin, flow: new Float32Array(count * 3).fill(1) }, 2, 2);
  });
  const stalk = lathe([[0, 0.004], [0.018, 0.003], [0.022, 0.008], [0.026, 0.03], [0.03, 0.05], [0, 0.06]], 20, 0.8);
  const stalks = stalk.positions.length / 3;

  for (let v = 0; v < stalks * 3; v += 3) {
    stalk.positions.set(lean(...stalk.positions.subarray(v, v + 3)), v);
  }

  return [head, wrappers, ...insides, tagged({ ...stalk, skin: new Float32Array(stalks * 4), flow: new Float32Array(stalks * 3).fill(1) }, 1, 3)];
}

const SKIN = `
uniform sampler2D uLeaf;

const vec4 BITE[${BITES}] = vec4[](${BITE.map(b => `vec4(${b.map(v => v.toFixed(4)).join(', ')})`).join(', ')});
const vec3 HEAD = vec3(${HEAD.map(v => v.toFixed(4)).join(', ')});

float torn(vec3 d) {
  return 0.075 * (sin(d.x * 7.0 + 1.3) * sin(d.y * 6.0 + 0.4) + 0.6 * sin(d.z * 11.0 + d.y * 9.0));
}

// How far a point is outside the bites taken so far (negative within one), but for bite 'but'; the bites cut a leaf that
// stands off the head as if they were larger.
float bitten(vec3 p, float grown, int but) {
  float taken = uColor[15].r;
  float d = 1.0;

  for (int k = 0; k < ${BITES}; k++) {
    if (float(k) >= taken) {
      break;
    }

    if (k != but) {
      vec3 from = p - BITE[k].xyz;
      float l = length(from);

      d = min(d, l - (BITE[k].w * grown) * (1.0 + torn(from / max(l, 1e-4))) * min(1.0, taken - float(k)));
    }
  }

  return d;
}

float through;

void dress(inout vec3 n, inout vec4 colour, inout vec4 surface, inout vec2 detailed, inout float relief, inout float ao) {
  float taken = uColor[15].r;

  through = 0.0;

  if (vMaterial == 2) {
    // What a bite lays bare: only where there is a head to bite, and no other bite.
    if (vSkin.x >= taken) {
      discard;
    }

    vec3 q = (vLocal - HEAD) / vec3(1.0, ${TALL.toFixed(3)}, 1.0);
    float r = length(q);
    float wave = noise3(vLocal * 42.0) * 0.011 + noise3(vLocal * 95.0) * 0.004;
    float layers = (r + wave) / 0.0068;
    // (Before the rest of it is cut away: a pixel at the edge takes the difference to its neighbour there.)
    float wide = fwidth(layers);

    if (r > ${(RADIUS - 0.006).toFixed(4)} || bitten(vLocal, 1.0, int(vSkin.x + 0.5)) < 0.0) {
      discard;
    }

    // Layer on layer of leaves, pale green outside and cream within, wavy, with a gap here and there, round the stalk,
    // which is white and sends out a rib into the leaves.
    vec3 up = vec3(0.0, ${Math.cos(LEAN).toFixed(4)}, ${(-Math.sin(LEAN)).toFixed(4)});
    float high = dot(vLocal - HEAD, up) + HEAD.y;
    float stalk = length(vLocal - HEAD - up * (high - HEAD.y)) - mix(0.021, 0.004, smoothstep(0.02, 0.17, high));
    float leaf = abs(fract(layers) - 0.5) * 2.0;
    float gap = smoothstep(0.72, 0.95, leaf) * (1.0 - smoothstep(0.35, 0.8, wide)) * step(0.0, stalk);
    float skinned = smoothstep(0.35, 0.72, leaf) * (1.0 - smoothstep(0.35, 0.8, wide));
    vec3 flesh = mix(vec3(0.86, 0.9, 0.56), vec3(0.62, 0.78, 0.26), smoothstep(0.045, 0.115, r));

    flesh = mix(flesh, flesh * vec3(0.62, 0.82, 0.36), skinned);
    colour.rgb = mix(flesh * mix(1.0, 0.3, gap), vec3(0.92, 0.94, 0.7), smoothstep(0.0025, -0.001, stalk));
    colour.a = 0.42;
    detailed.x = (1.0 - gap) * step(0.0, stalk);
    relief = 0.0012 * (1.0 - smoothstep(0.35, 0.8, wide));
    ao = mix(0.55, 1.0, smoothstep(0.05, 0.115, r));
    return;
  }

  if (vMaterial == 3) {
    float cut = 1.0 - smoothstep(0.012, 0.016, dot(vLocal - HEAD, vec3(0.0, ${Math.cos(LEAN).toFixed(4)}, ${(-Math.sin(LEAN)).toFixed(4)})) + HEAD.y);

    colour.rgb *= mix(vec3(1.0), vec3(0.5, 0.36, 0.2), cut);
    return;
  }

  vec3 p = vec3(uColor[15].g * vLocal.x - uColor[15].b * vLocal.z, vLocal.y, uColor[15].b * vLocal.x + uColor[15].g * vLocal.z);
  bool head = vMaterial == 0;
  float edge = taken > 0.0 ? bitten(p, head ? 1.0 : 1.32, -1) : 1.0;
  // The leaf: its veins and its slopes in the texture, the outside raised where the inside is sunken.
  vec4 leaf = texture(uLeaf, vec2(clamp(vSkin.x, 0.004, 0.996) * 0.5 + (head ? 0.0 : 0.5), vSkin.y));
  vec3 dpdx = dFdx(vWorld);
  vec3 dpdy = dFdy(vWorld);
  vec2 dx = dFdx(vSkin.xy);
  vec2 dy = dFdy(vSkin.xy);
  float rim = fwidth(vSkin.z);

  if (edge < 0.0) {
    discard;
  }

  vec2 slope = (leaf.xy - 0.5) * 2.0;
  bool inside = !gl_FrontFacing;
  vec3 r1 = cross(dpdy, n);
  vec3 r2 = cross(n, dpdx);
  float side = sign(dot(dpdx, r1));
  vec3 across = side * (dx.x * r1 + dy.x * r2);
  vec3 along = side * (dx.y * r1 + dy.y * r2);

  n = normalize(n - (inside ? -0.6 : head ? 1.25 : 1.1) * (slope.x * across / max(length(across), 1e-9) + slope.y * along / max(length(along), 1e-9)));

  float vein = leaf.z;
  float quilt = leaf.w - 0.5;
  // Every fold has a light and a dark side, however even the light on the leaf.
  float lit = clamp(1.0 + (inside ? -0.5 : 1.15) * dot(slope, vec2(0.5, -0.8)), 0.4, 1.8);
  float stalk = length(vec2((vSkin.x - 0.5) * 1.25, vSkin.y));
  float layer = fract(vSkin.w * 0.37);
  // Its own shade of green from leaf to leaf and from place to place.
  float mottled = noise3(vLocal * 45.0 + vSkin.w) * 0.4 + noise3(vLocal * 130.0) * 0.35 + noise3(vLocal * 330.0) * 0.25 - 0.5;
  float patches = noise3(vLocal * 17.0 + vSkin.w * 3.1);
  vec3 lamina;
  vec3 ribs;

  if (head) {
    lamina = mix(vec3(0.14, 0.36, 0.014), vec3(0.62, 1.12, 0.045), clamp(0.36 + (patches - 0.5) * 1.6 + quilt * 2.4 + 0.5 * smoothstep(0.85, 0.35, stalk), 0.0, 1.0));
    lamina = mix(lamina, vec3(0.95, 1.3, 0.16), smoothstep(0.34, 0.04, stalk));
    ribs = mix(vec3(0.78, 1.15, 0.12), vec3(1.1, 1.45, 0.3), smoothstep(0.7, 0.1, stalk));
    lamina *= exp(mottled * 0.9 + (layer - 0.5) * 0.12);
    vein *= mix(0.3, 1.0, smoothstep(0.6, 0.95, vein));
  } else if (inside) {
    lamina = mix(vec3(0.075, 0.225, 0.005), vec3(0.17, 0.43, 0.011), clamp(smoothstep(0.85, 0.3, stalk) * 0.6 + patches * 0.4 + quilt * 1.2, 0.0, 1.0));
    ribs = mix(vec3(0.58, 1.05, 0.06), vec3(0.85, 1.2, 0.18), smoothstep(0.6, 0.1, stalk));
    lamina *= exp(mottled * 1.2);
  } else {
    // (The outside of an old leaf: duller, its wax greyer.)
    lamina = mix(vec3(0.085, 0.16, 0.038), vec3(0.2, 0.34, 0.07), clamp(smoothstep(0.6, 0.1, stalk) + patches * 0.35 + quilt * 1.0, 0.0, 1.0));
    ribs = mix(vec3(0.32, 0.5, 0.14), vec3(0.7, 0.9, 0.28), smoothstep(0.6, 0.1, stalk));
    lamina *= exp(mottled * 1.0);
  }

  colour.rgb = mix(lamina * lit, ribs * mix(1.0, lit, 0.5), vein * 0.92);
  // Its cut edge is pale, and so is a torn one.
  colour.rgb = mix(colour.rgb, vec3(0.66, 0.84, 0.28), 0.8 * smoothstep(0.0016 + rim, 0.0004, vSkin.z) * smoothstep(0.1, 0.3, vSkin.y));
  colour.rgb = mix(colour.rgb, vec3(0.78, 0.9, 0.42), smoothstep(0.0045, 0.0012, edge));
  colour.a = head ? 0.36 : inside ? 0.44 : 0.5;
  // Between the leaves it is dark, and what a leaf mirrors there is the next one, no sky.
  ao = inside ? vFlow.y : vFlow.x;
  colour.rgb *= head ? vec3(mix(0.45, 1.0, smoothstep(0.0, 0.55, ao))) : mix(vec3(0.2, 0.3, 0.16), vec3(1.0), smoothstep(0.08, 0.72, ao));
  mirrored = smoothstep(0.1, 1.0, ao) * (head ? 1.0 : inside ? 0.35 : 0.6);
  ao = max(ao, head ? 0.22 : 0.2);
  through = (head ? 0.0 : 0.85) * (1.0 - 0.45 * vein);
}

// Its wax mirrors the bright sky, broken up by its folds and veins; and the sun shines through a thin leaf that it
// reaches from behind, yellower than the light a leaf sends back.
vec3 finish(vec3 n, vec3 v, float shadow) {
  if (vMaterial > 1) {
    return vec3(0.0);
  }

  vec3 r = reflect(-v, n);
  float f = 0.04 + 0.96 * pow(1.0 - max(dot(n, v), 0.0), 5.0);
  vec3 above = vec3(uView[0][1], uView[1][1], uView[2][1]);
  vec3 right = vec3(uView[0][0], uView[1][0], uView[2][0]);
  float lamp = smoothstep(0.76, 1.0, dot(r, normalize(v * 0.72 + above * 0.55 - right * 0.1)));
  vec3 sky = irradiance(vec3(0.0, 1.0, 0.0)) / PI;
  vec3 light = sky * (smoothstep(-0.1, 0.9, r.y) * f * (vMaterial == 0 ? 0.7 : 0.25) + lamp * lamp * lamp * (vMaterial == 0 ? 0.55 : 0.16) * vFlow.x);

  return light + vec3(0.2, 0.36, 0.012) * through * max(dot(-n, uLightDir.xyz), 0.0) * uLightColor.rgb * uLightDir.w * 0.28;
}
`;

// What is made of it when the site is built (scripts/models.mjs).
export const model = () => [{
  meshes: sculpted(),
  limits: { off: 0.0006, long: 0.03, lean: 0.22, skin: [0.004, 0.004, 0.0015, 0.5], flow: [0.1, 0.1, 0.1] },
  steps: { skin: [1 / 2000, 1 / 2000, 1 / 5000, 1], flow: [1 / 60, 1 / 60, 1 / 60] },
}];

export const CABBAGE = {
  // Where each bite is (metres): aside, high, and towards the eater.
  bites: BITE.map(([x, y, z]) => [x, y, z]),
  // What its program is made of (figures.js, programOf).
  look: { skin: SKIN, coat: true, samplers: { uLeaf: 10 } },
  // The cabbage, from its mesh (its model, unpacked).
  create(engine, mesh) {
    const { gl } = engine;
    let leaf = null;
    const figure = createFigure(engine, mesh, {
      ...CABBAGE.look,
      twoSided: true,
      bind() {
        gl.activeTexture(gl.TEXTURE10);
        gl.bindTexture(gl.TEXTURE_2D, leaf);
      },
    });
    const { draw, gpu, scale } = figure;
    const size = [1, 1, 1];
    let eaten = 0;

    figure.skeleton([[1, 0, [0, 0, 0]], [2, 1, [0, 0, 0]]]);
    figure.scale = (x, y, z) => {
      size.splice(0, 3, x, y, z);
      scale(x, y, z);
    };
    figure.gpu = () => {
      gpu();
      leaf = createVenation(engine);
    };
    // How many bites have been taken (the last one may be a share of one), and from which side (an angle about its axis,
    // from the side at +z towards +x).
    figure.bite = (count, from = 0) => {
      eaten = count;
      figure.material(15, { color: [count, Math.cos(from), Math.sin(from)] });
      figure.pose(2, 0, from, 0);
    };
    // (What has been eaten throws no shadow: the shadow is that of a smaller cabbage.)
    figure.draw = pass => {
      if (pass === 'shadow' && eaten > 0) {
        const left = eaten / BITES;

        scale(size[0] * (1 - 0.3 * left), size[1] * (1 - 0.66 * left), size[2] * (1 - 0.3 * left));
        draw(pass);
        scale(...size);
      } else {
        draw(pass);
      }
    };
    figure.bite(0);

    return figure;
  },
  dress(figure, dark) {
    const light = dark ? 0.9 : 1;

    figure.material(0, { color: [light, light, light], roughness: 0.36 });
    figure.material(1, { color: [light, light, light], roughness: 0.45 });
    figure.material(2, { color: [light, light, light], roughness: 0.42 });
    figure.material(3, { color: [0.62 * light, 0.72 * light, 0.36 * light], roughness: 0.6 });
  },
};
