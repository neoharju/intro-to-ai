// The farmer of the river crossing: a man in his fifties in a straw hat, a flannel shirt and denim dungarees, modelled in
// metres and facing +z, his soles on the ground at the origin (bones.js: his skeleton; head.js: his face and his hair; hat.js;
// body.js: his arms and hands; clothes.js; skin.js: how it all looks from close by).
//
// Materials: 0 skin, 1 flannel, 2 denim, 3 eyes, 4 straw, 5 the hat's ribbon, 6 leather, 7 rubber, 8 brass, 9 cotton, 10 the
// wet rims of the lids, 11 the lids, 12 the ears, 13 nails, 14 laces, 15 horn (the shirt's buttons).
import { createFigure } from '../figures';
import { createHair, growCoat, LEAST } from '../hair';
import { cellsOf, openness } from '../occlusion';
import { bodyField, hands } from './body';
import { ARM, ARM_OUT, ELBOW, SHOULDER, SKELETON, WRIST } from './bones';
import { clothes } from './clothes';
import { hat, ribbon } from './hat';
import { complexion, head, style } from './head';
import { SKIN } from './skin';

// How many wisps his hair, his beard and his brows have.
const WISPS = 24000;

// The clothes shaded in their folds, each vertex with its three numbers more (see clothes.js).
function shaded(worn, all) {
  const cells = cellsOf(all, 0.0105);

  return worn.map(mesh => {
    const count = mesh.positions.length / 3;
    const open = openness(mesh, cells, { reach: 13, rays: 36, ground: 0 });
    const place = mesh.was ?? mesh.positions;
    const skin = new Float32Array(count * 4);
    const flow = new Float32Array(count * 3);

    for (let v = 0; v < count; v++) {
      skin.set([place[v * 3], place[v * 3 + 1], place[v * 3 + 2], Math.max(0.3, open[v])], v * 4);
      flow.set([mesh.crest ? mesh.crest[v] : 0, ...(mesh.edge ? mesh.edge.subarray(v * 2, v * 2 + 2) : [1, 1])], v * 3);
    }

    return { positions: mesh.positions, normals: mesh.normals, indices: mesh.indices, extra: mesh.extra, skin, flow };
  });
}

// What is made of him when the site is built (scripts/models.mjs): his skin, his eyes, his hat and his clothes.
export const model = () => {
  const straw = [hat(), ribbon()];
  const { field, meshes: skull, eyes } = head(straw);
  const bare = hands();
  const worn = clothes(bodyField(), field);
  const cells = cellsOf([...bare, ...worn], 0.005);
  const arms = bare.map((mesh, i) => {
    const open = openness(mesh, cells, { reach: 14 }).map(v => Math.max(0.3, v));

    // (On his hands no hair is grown.)
    return { ...mesh, open, skin: complexion(mesh, open), bald: i % 2 === 1 };
  });

  return [
    {
      meshes: [...skull, ...arms],
      style,
      limits: { off: 0.0003, long: 0.02, lean: 0.18, skin: [0.06, 0.06, 0.06, 0.1], flow: [0.0015, 0.08, 1], open: [0.12] },
      steps: { skin: [1 / 80, 1 / 80, 1 / 80, 1 / 40], flow: [1 / 4000, 1 / 80, 1], open: [1 / 64] },
      roots: ['skin0', 'skin1', 'skin2'],
    },
    { meshes: eyes, limits: { off: 0.0002, long: 0.01, lean: 0.12, skin: [0.03, 0.03, 0.03, 1] }, steps: { skin: [1 / 400, 1 / 400, 1 / 400, 1] } },
    { meshes: straw, limits: { off: 0.0005, long: 0.02, lean: 0.18, skin: [0.0012, 0.006, 0.0012, 0.3] }, steps: { skin: [1 / 5000, 1 / 5000, 1 / 5000, 1] } },
    {
      // (Their skin is where each point lay before the cloth draped, in steps as fine as those of the places.)
      meshes: shaded(worn, [...worn, ...bare, ...skull.slice(0, 2), straw[0]]),
      limits: { off: 0.0006, long: 0.025, lean: 0.2, skin: [0.0015, 0.0015, 0.0015, 0.1], flow: [0.001, 0.002, 0.002] },
      steps: { skin: [2e-4, 2e-4, 2e-4, 1 / 40], flow: [1 / 5000, 1 / 2500, 1 / 2500] },
    },
  ];
};

export const FARMER = {
  skeleton: SKELETON,
  // How high his hips are above his soles, standing; his arm at rest (out from his side by `out`, along `along`, with the
  // point his hand holds things by `grip` beyond the wrist), for the scene to aim his hands.
  hips: 0.93,
  arm: { shoulder: SHOULDER, elbow: ELBOW, wrist: WRIST, along: ARM, out: ARM_OUT, grip: 0.075 },
  // His hair (hair.js: grown a little at a time) on his mesh (his model, unpacked).
  coat: mesh => growCoat(mesh, style, WISPS, 5, WISPS * LEAST),
  // The farmer, from his mesh and his hair.
  create(engine, mesh, coat) {
    const hair = createHair(engine, coat);
    const figure = createFigure(engine, mesh, { skin: SKIN, coat: true, hair });

    figure.skeleton(SKELETON);
    figure.hair = hair;

    return figure;
  },
  // His colours, by day and at night; `cloth` is the colour of the shirt (linear).
  dress(figure, dark, cloth = [0.44, 0.09, 0.02]) {
    const light = dark ? 0.88 : 1;
    const lit = color => color.map(v => v * light);
    const tan = lit([1.0, 0.46, 0.262]);
    const paint = (material, color, roughness, more = {}) => figure.material(material, { color: lit(color), roughness, ...more });

    figure.hair.dim(light);
    [0, 11, 12].forEach(material => figure.material(material, { color: tan, roughness: 0.52 }));
    figure.material(10, { color: tan, roughness: 0.4 });
    figure.material(13, { color: [tan[0] * 1.05, tan[1] * 1.15, tan[2] * 1.2], roughness: 0.3 });
    paint(1, cloth, 0.95, { sheen: 0.35 });
    paint(2, [1, 1, 1], 0.9, { sheen: 0.12 });
    paint(3, [1, 1, 1], 0.4, { glow: dark ? 0.06 : 0 });
    paint(4, [1.35, 0.8, 0.29], 0.62, { sheen: 0.1 });
    paint(5, [0.075, 0.035, 0.025], 0.75, { sheen: 0.2 });
    paint(6, [0.15, 0.072, 0.036], 0.5);
    paint(7, [0.03, 0.027, 0.025], 0.8);
    paint(8, [0.75, 0.52, 0.25], 0.35, { metalness: 1 });
    paint(9, [1.0, 0.86, 0.66], 0.9, { sheen: 0.2 });
    paint(14, [0.42, 0.27, 0.13], 0.8);
    paint(15, [0.3, 0.2, 0.12], 0.35);
  },
};
