// What stands along the river: the stones at the waterline and in the grass, the cattails, and the flowers of the meadow, as two
// static meshes in the scene's units (the flowers stand too far from the water to be seen in it, so they are not drawn in its
// reflection). The stones are what a river leaves: boulders worn round, with a face knocked flat here and there, of several
// rocks, speckled and cracked, with lichen on their backs, dark and glossy as far up as the water keeps them wet.
import { cross, dot, mul, unit } from './clay';
import { createFigure } from './figures';
import { sphere } from './geometry';
import { linearRgb } from './math';
import { createRandom } from '../random';
import { noise } from './sculpt';
import { leaf, merge, tube } from './shapes';

// A stone of radius about 1: a ball whose surface swells and dips, cut flat (softly) by a few planes; `fine`: how many corners
// it has round its girth.
function stone(seed, fine) {
  const random = createRandom(seed);
  const cuts = Array.from({ length: 6 }, () => {
    const y = random() * 1.6 - 0.8;
    const a = random() * 2 * Math.PI;
    const r = Math.sqrt(1 - y * y);

    return { way: [Math.cos(a) * r, y, Math.sin(a) * r], at: 0.7 + 0.28 * random() };
  });
  const at = d => {
    const [x, y, z] = d;
    let r = 1 + 0.2 * noise(x * 1.1 + seed, y * 1.1, z * 1.1) + 0.1 * noise(x * 2.7, y * 2.7 + seed, z * 2.7) + 0.035 * noise(x * 6.5, y * 6.5, z * 6.5 + seed);

    cuts.forEach(({ way, at: far }) => {
      const along = dot(d, way);

      if (along > 0.1) {
        const most = far / along;
        const h = Math.max(0, 0.14 - Math.abs(r - most)) / 0.14;

        r = Math.min(r, most) - h * h * 0.035;
      }
    });

    return mul(d, r);
  };
  const mesh = sphere(1, fine, Math.round(fine / 1.5));
  const { positions, normals } = mesh;

  for (let i = 0; i < positions.length; i += 3) {
    const d = unit([positions[i], positions[i + 1], positions[i + 2]]);
    const aside = unit(cross(d, Math.abs(d[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]));
    const other = cross(d, aside);
    const step = (way, k) => at(unit(d.map((v, j) => v + way[j] * k)));
    const change = way => {
      const [a, b] = [step(way, 0.03), step(way, -0.03)];

      return a.map((v, j) => v - b[j]);
    };

    positions.set(at(d), i);
    normals.set(unit(cross(change(aside), change(other))), i);
  }

  return mesh;
}

// Materials: 0 stone, 1 stems and leaves, 2 cattails' heads, 3 white petals, 4 yellow petals and hearts. The stones are given as
// [x, y, z, sx, sy, sz, turn], the cattails as [x, y, z, height, lean, turn], the flowers as [x, y, z, height, kind] (0 a daisy, 1 a
// buttercup).
function* shore({ stones, cattails }) {
  const seeds = [3, 8, 14, 21, 27, 35];
  const parts = [];

  // (A stone has as many corners as keep it round, to a third of a pixel, when it is seen from as near as can be.)
  for (const [k, [x, y, z, sx, sy, sz, turn]] of stones.entries()) {
    parts.push([stone(seeds[k % seeds.length], Math.max(12, Math.round(112 * Math.sqrt(sz)))),
      { at: [x, y, z], scale: [sx, sy, sz], turn: [0.25 * Math.sin(turn * 3), turn, 0.2 * Math.cos(turn * 5)] }, [0, 0]]);
    yield;
  }

  cattails.forEach(([x, y, z, height, lean, turn]) => {
    const dx = Math.sin(turn) * lean;
    const dz = Math.cos(turn) * lean;
    const point = t => [x + dx * t * t, y + height * t, z + dz * t * t];

    parts.push(
      [tube([point(0), point(0.45), point(0.8), point(1.12)], [0.0034, 0.003, 0.0024, 0.0008], 6), {}, [0, 1]],
      [tube([point(0.755), point(0.765), point(0.85), point(0.94), point(0.95)], [0.004, 0.0082, 0.0088, 0.0082, 0.003], 9), {}, [0, 2]],
    );

    for (let k = 0; k < 4; k++) {
      const blade = leaf(height * (0.72 + 0.13 * ((k * 0.37 + lean * 40) % 1) + 0.12 * (k % 2)), 0.0062, 0.3 + 0.55 * ((k * 0.61 + turn) % 1), -0.3, 0, 8, 2).sheet;

      parts.push([blade, { at: [x, y, z], turn: [0, turn + 1.7 * k + 0.6, 0] }, [0, 1]]);
    }
  });

  return merge(parts);
}

function meadow({ flowers }) {
  const ray = leaf(0.0098, 0.0021, 0.25, 0.1, 0, 3, 1).sheet;
  const cup = leaf(0.0085, 0.0052, 0.5, 0.6, 0, 3, 2).sheet;
  const heart = sphere(1, 6, 4);
  const parts = [];

  flowers.forEach(([x, y, z, height, kind], f) => {
    const [dx, dz] = [Math.sin(f * 2.1) * 0.012, Math.cos(f * 2.1) * 0.012];
    const head = [x + dx, y + height, z + dz];
    const petals = kind ? 5 : 13;

    parts.push([tube([[x, y, z], [x + dx * 0.4, y + height * 0.6, z + dz * 0.4], head], [0.0013, 0.0011, 0.0009], 4), {}, [0, 1]]);

    for (let k = 0; k < petals; k++) {
      parts.push([kind ? cup : ray, { at: head, turn: [kind ? 0.75 : 1.32, (k / petals) * 2 * Math.PI, 0] }, [0, kind ? 4 : 3]]);
    }

    parts.push([heart, { at: [head[0], head[1] + (kind ? 0.0015 : 0.0006), head[2]], scale: kind ? 0.0018 : [0.0034, 0.0019, 0.0034] }, [0, 4]]);
  });

  return merge(parts);
}

// The rock (and nothing of the plants). `level`: how high the water stands.
const skin = level => `
void dress(inout vec3 n, inout vec4 colour, inout vec4 surface, inout vec2 detailed, inout float relief, inout float ao) {
  if (vMaterial != 0) {
    return;
  }

  vec3 p = vLocal;
  float far = length(fwidth(p));
  // Which rock it is: grey granite, brown sandstone or dark slate; then its clouds, its grains and its cracks.
  float kind = noise3(vec3(p.x * 4.3, 1.0, p.z * 4.3) + 3.0);
  float cloud = noise3(p * 26.0);
  float mottle = noise3(p * 88.0 + 5.0);
  float grain = 0.5;
  float crack = smoothstep(0.45, 0.7, noise3(p * 17.0 + 2.0));

  if (far < 0.0024) {
    grain = mix(noise3(p * 390.0) * 0.6 + noise3(p * 830.0) * 0.4, 0.5, smoothstep(0.0008, 0.0024, far));
  }

  if (crack > 0.0) {
    crack *= smoothstep(0.035, 0.0, abs(noise3(p * vec3(31.0, 47.0, 31.0) + 11.0) - 0.5));
  }

  vec3 rock = mix(mix(vec3(0.33, 0.325, 0.31), vec3(0.42, 0.33, 0.23), smoothstep(0.5, 0.68, kind)), vec3(0.16, 0.17, 0.185), smoothstep(0.42, 0.28, kind));

  rock *= (0.55 + 0.45 * cloud + 0.45 * mottle) * (0.62 + 0.76 * grain) * (1.0 - 0.6 * crack);

  // Lichen where it is dry and open to the sky: pale crusts, here and there an orange one; and moss low in the grass.
  float dry = smoothstep(${(level + 0.03).toFixed(3)}, ${(level + 0.06).toFixed(3)}, p.y);

  if (n.y > 0.0 && dry > 0.0) {
    float crust = smoothstep(0.57, 0.64, noise3(p * 61.0 + 21.0) * 0.75 + mottle * 0.25) * smoothstep(0.0, 0.5, n.y) * dry;

    if (crust > 0.0) {
      rock = mix(rock, mix(vec3(0.42, 0.43, 0.34), vec3(0.42, 0.27, 0.07), smoothstep(0.62, 0.7, noise3(p * 23.0 + 40.0))), 0.75 * crust);
    }
  }

  rock = mix(rock, vec3(0.055, 0.075, 0.018) * (0.6 + 0.8 * grain), 0.8 * dry * smoothstep(0.5, 0.7, cloud * 0.6 + 0.4 * mottle + 0.12 * n.y));

  float wet = 1.0 - smoothstep(${(level + 0.008).toFixed(3)}, ${(level + 0.024).toFixed(3)}, p.y + 0.012 * (mottle - 0.5));

  colour = vec4(colour.rgb * rock * mix(1.0, 0.55, wet), mix(0.88, 0.25, wet));
  surface.x = 0.0;
  detailed = vec2(mottle * 0.6 + 0.35 * grain - 0.8 * crack, 1.0);
  relief = 0.0016;
  ao = mix(0.3, 1.0, smoothstep(-0.5, 0.6, n.y));
  mirrored = mix(0.35, 1.0, wet);
}

vec3 finish(vec3 n, vec3 v, float shadow) {
  return vec3(0.0);
}
`;

export const RIVERSIDE = {
  // Its two meshes, a little at a time (pace.js).
  * meshes(places) {
    const banks = yield* shore(places);

    yield;

    return [banks, meadow(places)];
  },
  // What the program of the banks is made of (figures.js, programOf).
  look: level => ({ skin: skin(level) }),
  create: (engine, [banks, flowers], level) => [
    createFigure(engine, banks, { ...RIVERSIDE.look(level), twoSided: true }),
    createFigure(engine, flowers, { twoSided: true, reflected: false }),
  ],
  // By night all is cooler.
  dress(figure, dark) {
    const cool = hex => linearRgb(hex, []).map((v, i) => v * (dark ? [0.36, 0.52, 0.62][i] : 1));

    figure.material(0, { color: dark ? [0.42, 0.52, 0.66] : [1, 1, 1], roughness: 0.88 });
    figure.material(1, { color: cool('#6f8038'), roughness: 0.55, translucency: 0.5 });
    figure.material(2, { color: cool('#49331f'), roughness: 0.95, sheen: 0.4, detail: [3, 260, 0.0006, 0] });
    figure.material(3, { color: cool('#f4f3ec'), roughness: 0.6, translucency: 0.5 });
    figure.material(4, { color: cool('#ffd400'), roughness: 0.4, translucency: 0.3 });
  },
};
