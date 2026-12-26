// Bakes a model of the 3D scenes: from its meshes as they were sculpted to the file that the scene loads (packed.js). Each
// mesh is made lighter (simplify.mjs) within the limits that the model gives, and learns how thickly hair grows round its
// points; then all of them are packed.
//
// A model is a list of groups, each with meshes whose numbers mean the same: { meshes, style (of the hair on them, if any grows;
// not on a mesh that is `bald`), limits (how far a lighter mesh may be off, see simplify.mjs; a mesh may bring an `off` of its
// own), steps (how finely the numbers of the skin are told, see packed.js), roots (which of them are told as square roots,
// and compared as such: colours) }.
import { areaOf, thickness } from '../../src/javascripts/viz/gl/hair.js';
import { concat } from '../../src/javascripts/viz/gl/sculpt.js';
import { pack } from './pack.mjs';
import { simplify } from './simplify.mjs';

// A fifth of a millimetre, and a hundredth or so of a bone's or a material's share.
const STEPS = { positions: [2e-4, 2e-4, 2e-4], extra: [0, 0, 1 / 127, 1 / 127] };

const rooted = (data, columns) => {
  if (data) {
    const width = 4;

    return data.map((value, i) => (columns.includes(`skin${i % width}`) ? Math.sign(value) * Math.sqrt(Math.abs(value)) : value));
  }

  return data;
};

// How thickly hair grows on each point of the lighter mesh: what grew round the points that it stands for, by the area that
// is round it now.
function growth(much, { of, positions, indices }) {
  const dense = new Float32Array(positions.length / 3);
  const area = new Float64Array(dense.length);

  much.forEach((value, v) => {
    if (of[v] >= 0) {
      dense[of[v]] += value;
    }
  });

  for (let t = 0; t < indices.length; t += 3) {
    const share = areaOf(positions, indices, t) / 3;

    area[indices[t]] += share;
    area[indices[t + 1]] += share;
    area[indices[t + 2]] += share;
  }

  // (As a square root: it is told as one.)
  return dense.map((value, v) => Math.sqrt(value / (area[v] || 1)));
}

export function bake(model, key) {
  return pack(model.map(({ meshes, style = null, limits, steps = {}, roots = [] }) => {
    const mesh = concat(meshes.map(one => {
      const lighter = simplify({ ...one, skin: rooted(one.skin, roots) }, { ...limits, off: one.off ?? limits.off });

      if (style) {
        lighter.dense = growth(one.bald ? new Float64Array(one.positions.length / 3) : thickness(one, style), lighter);
      } else {
        lighter.open = null;
      }

      return lighter;
    }));
    const told = { ...STEPS, ...steps, ...(style ? { dense: [1 / 40] } : {}) };

    return { mesh, steps: Object.fromEntries(Object.entries(told).filter(([name]) => mesh[name])), roots: [...roots, 'dense0'] };
  }), key);
}
