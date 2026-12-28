// The grey wolf of the river crossing: a large male in his winter coat, modelled in metres (0.78 m at the shoulder) and
// facing +z, his feet on the ground at the origin. His proportions were measured in a photograph of a wolf from the
// side: a deep, short body carried half-way between the ground and the back, a head as broad as it is long in its
// ruff and carried level with the back, small ears set wide, eyes close together and slanted, a deep muzzle, sturdy
// legs with big paws. Under the coat he is sculpted (sculpt.js; the head on a finer grid); his eyes are wet balls
// between black lids (clay.js), his mouth opens on a tongue and teeth.
//
// The coat is what makes the wolf: tens of thousands of wisps of hair (hair.js), long in the ruff that frames his face,
// over the shoulders, along the back, under the belly and on the tail, short on the legs and shorter on the face; it
// flows from the nose over the head and back along the body to the tail, down the flanks and the legs. Its colours
// were measured in the same photograph, in two coarse charts, of the body from the side and of the face from the front:
// for each few centimetres, the colour of the lightest hair, of the darkest (black over the back, brown on the thighs,
// hardly darker than the rest on the flanks) and the mean between them; every hair takes its tone from that range.
//
// Bones: 1 body, 2 neck, 3 head, 4 jaw, 5-6 left foreleg (from the shoulder, from the wrist), 7-8 the right one, 9-10
// left hind leg (hip, stifle) and 13 its hock, 11-12 and 14 the right one, 15 the tail. Materials: 0 coat, 2 the nose,
// 3 eyes, 6 claws, 7 the inside of the mouth, 8 tongue, 9 teeth, 10 the rims of the lids and the lips, 11 the lids'
// skin, which grows hair as the coat does.
import { ALMOND, C, E, ball, clamp, cone, cut, details, ease, eyeball, eyelids, lerp as mix, pair } from './clay';
import { createFigure } from './figures';
import { along, createHair, dye, growCoat, growing, LEAST } from './hair';
import { linearRgb } from './math';
import { noise, sculpt } from './sculpt';
import { lathe } from './shapes';
import { MIRRORS, UNDERCOAT, cornea } from './skins';

// How many wisps the coat has at its finest, for which the widths and densities below are meant.
const WISPS = 96000;
// The middle between his eyes, his head held level; the head is modelled round it.
const EYES = [0, 0.855, 0.68];
const F = (x, y, z) => [EYES[0] + x, EYES[1] + y, EYES[2] + z];
// Its opening, and the profile of its lids: a thin black rim, and skin on which the hair grows.
const LIDS = {
  outer: 0.0125, inner: 0.0165, upper: 0.0062, lower: 0.0068,
  rows: [[-0.0002, 0.0001, 10], [0.0003, 0.0006, 10], [0.0016, 0.0009, 10], [0.0016, 0.0009, 11], [0.0028, 0.0008, 11], [0.0046, 0.0003, 11], [0.0075, -0.0055, 11]],
};
const EYE = { at: s => F(0.0387 * s, 0.0012, -0.0032), radius: 0.0115, axis: s => [0.2 * s, 0.2, 0.9592], slant: 0.5 };

const SKELETON = [
  [1, 0, [0, 0.59, 0]], [2, 1, [0, 0.64, 0.22], 0.1], [3, 2, [0, 0.82, 0.515], 0.05], [4, 3, F(0, -0.05, -0.045), 0.01],
  [5, 1, [0.085, 0.54, 0.2], 0.07], [6, 5, [0.08, 0.15, 0.235], 0.03], [7, 1, [-0.085, 0.54, 0.2], 0.07], [8, 7, [-0.08, 0.15, 0.235], 0.03],
  [9, 1, [0.08, 0.59, -0.2], 0.08], [10, 9, [0.093, 0.415, -0.135], 0.05], [13, 10, [0.085, 0.235, -0.32], 0.03],
  [11, 1, [-0.08, 0.59, -0.2], 0.08], [12, 11, [-0.093, 0.415, -0.135], 0.05], [14, 12, [-0.085, 0.235, -0.32], 0.03],
  [15, 1, [0, 0.67, -0.29], 0.04],
];

function sculpted() {
  const paw = (x, z, left, right) => [
    ...pair(E([x, 0.036, z], [0.046, 0.035, 0.058], 0.02, left, 0), left, right),
    // Its toes.
    ...[-0.0325, -0.011, 0.011, 0.0325].flatMap((dx, i) => pair(E([x + dx, 0.022, z + (i % 3 ? 0.05 : 0.036)], [0.0138, 0.0205, 0.028], 0.006, left, 0), left, right)),
  ];
  const body = [
    // Chest, ribs, loin and rump; the withers, the shoulders, the brisket.
    E([0, 0.585, 0.16], [0.125, 0.16, 0.165], 0.07, 1, 0),
    E([0, 0.57, 0.02], [0.126, 0.168, 0.17], 0.07, 1, 0),
    E([0, 0.575, -0.12], [0.116, 0.165, 0.15], 0.07, 1, 0),
    E([0, 0.588, -0.215], [0.115, 0.12, 0.1], 0.06, 1, 0),
    E([0, 0.7, 0.17], [0.075, 0.055, 0.11], 0.06, 1, 0),
    ...pair(E([0.082, 0.59, 0.2], [0.052, 0.125, 0.08], 0.05, 1, 0, [0.25, 0, 0])),
    E([0, 0.465, 0.24], [0.072, 0.06, 0.07], 0.05, 1, 0),
    // The neck, its mane and the front of the ruff.
    C([0, 0.645, 0.25], [0, 0.79, 0.49], [0.13, 0.105], 0.06, 2, 0),
    E([0, 0.605, 0.41], [0.118, 0.152, 0.115], 0.06, 2, 0),
    E([0, 0.755, 0.35], [0.085, 0.06, 0.12], 0.05, 2, 0),
    // The forelegs: the upper arm on the chest, elbow, forearm, wrist, pastern.
    ...pair(C([0.085, 0.54, 0.2], [0.086, 0.4, 0.21], [0.068, 0.05], 0.04, 5, 0), 5, 7),
    ...pair(E([0.088, 0.415, 0.185], [0.032, 0.038, 0.034], 0.03, 5, 0), 5, 7),
    ...pair(C([0.086, 0.4, 0.21], [0.08, 0.15, 0.235], [0.048, 0.034], 0.03, 5, 0), 5, 7),
    ...pair(E([0.08, 0.15, 0.24], [0.035, 0.034, 0.036], 0.02, 6, 0), 6, 8),
    ...pair(C([0.08, 0.145, 0.24], [0.08, 0.06, 0.26], [0.033, 0.034], 0.015, 6, 0), 6, 8),
    ...paw(0.08, 0.28, 6, 8),
    // The hind legs: the thigh, the gaskin, the hock, the long cannon.
    ...pair(C([0.08, 0.59, -0.2], [0.093, 0.415, -0.135], [0.098, 0.06], 0.05, 9, 0), 9, 11),
    ...pair(E([0.085, 0.51, -0.225], [0.066, 0.145, 0.105], 0.05, 9, 0, [-0.25, 0, 0]), 9, 11),
    ...pair(C([0.093, 0.415, -0.135], [0.085, 0.235, -0.32], [0.058, 0.034], 0.035, 10, 0), 10, 12),
    ...pair(E([0.09, 0.375, -0.195], [0.044, 0.08, 0.058], 0.03, 10, 0, [0.7, 0, 0]), 10, 12),
    ...pair(E([0.085, 0.235, -0.327], [0.03, 0.035, 0.035], 0.02, 13, 0), 13, 14),
    ...pair(C([0.085, 0.23, -0.322], [0.083, 0.06, -0.29], [0.03, 0.031], 0.015, 13, 0), 13, 14),
    ...paw(0.083, -0.262, 13, 14),
    // The tail, hanging.
    C([0, 0.67, -0.29], [0, 0.58, -0.345], [0.036, 0.042], 0.04, 15, 0),
    C([0, 0.58, -0.345], [0, 0.4, -0.37], [0.042, 0.042], 0.03, 15, 0),
    C([0, 0.4, -0.37], [0, 0.27, -0.365], [0.042, 0.02], 0.03, 15, 0),
  ];
  const head = [
    // The skull: its dome, broad and flat between the ears, the forehead, the brows, the cheekbones, the muscles of
    // the jaw, the nape.
    E(F(0, -0.004, -0.083), [0.061, 0.054, 0.082], 0.04, 3, 0),
    ...pair(E(F(0.036, 0.02, -0.105), [0.034, 0.036, 0.05], 0.03, 3, 0)),
    ...pair(E(F(0.05, 0.036, -0.112), [0.026, 0.031, 0.04], 0.03, 3, 0)),
    E(F(0, 0.01, -0.026), [0.049, 0.027, 0.05], 0.03, 3, 0),
    ...pair(E(F(0.033, 0.0165, -0.004), [0.023, 0.0105, 0.019], 0.015, 3, 0, [0, 0.25, 0.1])),
    ...pair(E(F(0.047, -0.023, -0.036), [0.023, 0.022, 0.048], 0.03, 3, 0)),
    ...pair(E(F(0.045, -0.052, -0.055), [0.028, 0.034, 0.042], 0.035, 3, 0)),
    // The muzzle: its bridge, its sides, the whisker pads, the hanging lips.
    C(F(0, -0.0255, -0.005), F(0, -0.037, 0.09), [0.035, 0.0255], 0.03, 3, 0),
    E(F(0, -0.009, 0.045), [0.017, 0.011, 0.06], 0.015, 3, 0),
    ...pair(E(F(0.019, -0.0495, 0.082), [0.0214, 0.0252, 0.031], 0.012, 3, 0)),
    ...pair(E(F(0.029, -0.055, 0.038), [0.0125, 0.018, 0.052], 0.014, 3, 0)),
    E(F(0, -0.056, 0.081), [0.0135, 0.0192, 0.0225], 0.008, 3, 0),
    // Hollows for the eyes.
    ...pair(cut(E(F(0.0395, 0.001, 0.0125), [0.0215, 0.0145, 0.0155], 0.006, 3))),
    // The ears: small and broad, cupped to the outside and a little to the front.
    ...pair(E(F(0.082, 0.047, -0.1), [0.0265, 0.036, 0.0125], 0.016, 3, 0, [-0.05, 0.4, -0.3])),
    ...pair(E(F(0.0945, 0.075, -0.103), [0.0175, 0.0285, 0.0085], 0.012, 3, 0, [-0.05, 0.4, -0.35])),
    ...pair(cut(E(F(0.092, 0.053, -0.0895), [0.0165, 0.036, 0.0095], 0.004, 3, 0, [-0.05, 0.4, -0.32]))),
    ...pair(E(F(0.102, 0.097, -0.104), [0.0085, 0.0145, 0.006], 0.01, 3, 0, [-0.05, 0.4, -0.35])),
    // The ruff: the coat of the cheeks, the throat and the nape, as deep as it is.
    ...pair(E(F(0.068, -0.058, -0.095), [0.052, 0.075, 0.045], 0.04, 3, 0)),
    C(F(0, -0.098, -0.06), F(0, -0.2, -0.16), [0.068, 0.092], 0.05, 3, 0),
    C(F(0, -0.032, -0.17), F(0, -0.01, -0.1), [0.082, 0.062], 0.05, 3, 0),
  ];
  // The roof of the mouth, the black edge of the upper lip and its corners; and the jaw (modelled closed; the pose opens
  // it) with its chin, its black lip and the tongue. Each is a sculpture of its own, for what is sculpted together
  // bends together.
  const upper = [
    E(F(0, -0.058, 0.032), [0.0255, 0.0085, 0.066], 0.002, 3, 7),
    ...pair(C(F(0.0365, -0.0705, 0), F(0.028, -0.0735, 0.078), [0.0035, 0.0025], 0.002, 3, 10)),
    C(F(-0.026, -0.0735, 0.086), F(0.026, -0.0735, 0.086), [0.002, 0.002], 0.002, 3, 10),
  ];
  // The lip of the jaw: from the corner of the mouth, high on the cheek, round to the chin.
  const lip = [[0.0405, -0.0715, -0.006, 0.0045], [0.0355, -0.0745, 0.02, 0.0052], [0.0262, -0.0772, 0.045, 0.0054], [0.0152, -0.0787, 0.068, 0.0056], [0.0058, -0.079, 0.079, 0.0058]];
  const jaw = [
    C(F(0, -0.074, -0.04), F(0, -0.0865, 0.06), [0.029, 0.0185], 0.02, 4, 0),
    E(F(0, -0.089, 0.068), [0.018, 0.0135, 0.016], 0.01, 4, 0),
    cut(E(F(0, -0.0655, 0.026), [0.0185, 0.0115, 0.052], 0.003, 4, 7)),
  ];
  const lips = [
    ...lip.slice(1).flatMap(([x, y, z, r], i) => pair(C(F(...lip[i].slice(0, 3)), F(x, y, z), [lip[i][3], r], 0.004, 4, 10))),
    C(F(-0.0058, -0.079, 0.079), F(0.0058, -0.079, 0.079), [0.0058, 0.0058], 0.004, 4, 10),
    // The cheek, black inside, that joins it to the upper lip.
    ...pair(E(F(0.0365, -0.066, 0.004), [0.0038, 0.0125, 0.0175], 0.004, 4, 10)),
  ];
  const tongue = [
    E(F(0, -0.0635, 0.028), [0.0195, 0.0105, 0.044], 0.002, 4, 8),
    E(F(0, -0.0682, 0.0618), [0.0186, 0.0098, 0.021], 0.01, 4, 8),
  ];
  // The nose, on a grid as fine as it is: its pad, its wings and the hollows of the nostrils (their black, their slits
  // and the groove between them are the shader's, finer than any grid).
  const nose = [
    E(F(0, -0.029, 0.111), [0.0232, 0.0152, 0.015], 0.005, 3, 2),
    ...pair(E(F(0.0102, -0.0398, 0.1125), [0.0116, 0.0124, 0.013], 0.006, 3, 2)),
    E(F(0, -0.0435, 0.1118), [0.012, 0.0098, 0.011], 0.006, 3, 2),
    ...pair(cut(E(F(0.0112, -0.0392, 0.1262), [0.0056, 0.0052, 0.0085], 0.004, 3, 2))),
  ];
  const extras = [];
  const canine = (r, h) => lathe([[0, 0], [r, 0], [r * 0.97, h * 0.3], [r * 0.78, h * 0.6], [r * 0.45, h * 0.85], [r * 0.16, h * 0.98], [0, h]], 14, 1);

  [1, -1].forEach(s => {
    extras.push(
      // The canines, below and above, and the small teeth between them.
      [canine(0.0033, 0.0175), { at: F(0.0193 * s, -0.0765, 0.0742), turn: [0.05, 0, -0.06 * s] }, [4, 9]],
      [canine(0.0036, 0.017), { at: F(0.0205 * s, -0.057, 0.083), turn: [Math.PI, 0, 0.08 * s] }, [3, 9]],
    );
    [0.0023, 0.0068, 0.0112].forEach(x => extras.push(
      [ball, { at: F(x * s, -0.0748, 0.0812 - x * 0.42), scale: [0.0019, 0.0028, 0.0014] }, [4, 9]],
      [ball, { at: F(x * s, -0.0635, 0.0935 - x * 0.3), scale: [0.0027, 0.004, 0.002] }, [3, 9]],
    ));
  });
  // A claw on each toe.
  [[0.08, 0.28, 6, 8], [0.083, -0.262, 13, 14]].forEach(([x, z, left, right]) => [1, -1].forEach(s => {
    [-0.0325, -0.011, 0.011, 0.0325].forEach((dx, i) => {
      extras.push([cone(0.0048, 0.022), { at: [(x + dx) * s, 0.017, z + (i % 3 ? 0.073 : 0.059)], turn: [1.85, 0, 0] }, [s > 0 ? left : right, 6]]);
    });
  }));

  return {
    body: [
      sculpt({ shapes: body, step: 0.012, skeleton: SKELETON }),
      sculpt({ shapes: head, step: 0.0045, skeleton: SKELETON }),
      sculpt({ shapes: upper, step: 0.0026, skeleton: SKELETON }),
      sculpt({ shapes: jaw, step: 0.0026, skeleton: SKELETON }),
      sculpt({ shapes: lips, step: 0.0024, skeleton: SKELETON }),
      sculpt({ shapes: tongue, step: 0.003, skeleton: SKELETON }),
      sculpt({ shapes: nose, step: 0.0013, skeleton: SKELETON }),
      details(extras),
      ...[1, -1].map(s => eyelids(EYE.at(s), EYE.radius, EYE.axis(s), s, EYE.slant, LIDS, 3)),
    ],
    eyes: [1, -1].map(s => eyeball(EYE.at(s), EYE.radius, EYE.axis(s), s, EYE.slant, 3, 3)),
  };
}

// --- The coat --------------------------------------------------------------------------------------------------------

const tone = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
// Between a dark hair's colour and a light one's, in steps of brightness (as hair.js mixes them).
const blend = (a, b, t) => [0, 1, 2].map(i => a[i] ** (1 - t) * b[i] ** t);
const ink = hex => linearRgb(hex, []);

// The charts: rows of cells, each seven characters: the light hair's colour, the dark hair's (a character a channel,
// 0 to 63, with a gamma of 2.2: how much light it must give back to look here, in this studio and through its tone
// curve, as it does in the photograph, so the palest give back more than they get), and where between them the coat
// is on average.
const DIGITS = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_';
const BODY = [
  'BxrfecBEAvgfdDEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DSROonnBSROonnBLKHmmlBPNLfeeFxwvffeExwvffeEKIFggeDAyvgfeAvutddcBvutddcBzzxeeeBzzxeeeB',
  'BxrfecBBxrfecBEAvgfdDEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DSROonnBSROonnBLKHmmlBPNLfeeFuts888Clkk555BGEBbaaGsrp998Eoooa99CzzxeeeBzzxeeeBzzxeeeB',
  'rmiecaBBxrfecBBxrfecBEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DNLI666ISQMkkjEEDBddcEFEDggfCtts887Eqqp665DAyxaa9Dusr988Ctsr777EzzxeeeBzzxeeeBzzxeeeB',
  'rmiecaBrmiecaBBxrfecBBxrfecBEAvgfdDEAvgfdDDAwdcbCywtbaaBxvt998Cyxv998CFEAcbaDJIEfedDFECccbBEDB888EDCB999BIHF888CEDB888Auts555DPNL777DHGEddcEHGEfeeDrrr888Donn888Bxwu999FGDAhgfDyxvddcByxvddcByxvddcBzzxeeeB',
  'zvqigeGrmiecaBrmiecaBBxrfecBBxrfecBICvigdzHCvigdCyuqdbaBvtqa98AyvsdcbBHEAfedCGFCcbbDzywaaaCCBzaaaDFECbbbEFECbbbFDCBaaaCAzyaaaCuutaaaCCAxcbbDIGDffeEvvu888Cxxw999Czyw887FJFAigfDvspcbazvspcbazAxsfdbCAxsfdbC',
  'zvqigeGzvqigeGrmiecaBrmiecaBExrkheCxsmhebBAvqgebyEztgecCBxrhfcDEzugecBJEzdcaEGCxedbDEAwddbEHDzgfeDJFBgfdDIFAdcbEDAwaa9FDCAbbaCEDBkkjDJGCihgBIFAfedDywuaa9CCyvaa9EFAxcbaFBxucbaEBxtgfcCAxsfdbCAxsfdbCAxsfdbC',
  'zvqigeGzvqigeGzvqigeGsnifc9CExpmidBAunjgdAwrmhebBEyrgdbBDxqlheBLEwqnjBGCwljgDFAuedbEKFAljgDRLEnliDTNGigeCMHBfdbEGCydcbEHFAfecGMKFmljFMIEhgeCIEzljhCJFCdcbEHBugecEMExhfcEJCvgebDKGAfdcGPJDljhCPJDljhCHAtolhD',
  'CysolhBCysolhBCysolhBysmheaxwqjjfbzBunkgcCwsmfc9Dwsndb8zDwogeaGIBtplgyNHArnkDLExnkgDOIApmjBQKCjheCQKDkigEPIBhfdENHzjheDKGzkifFQMFnljHMHBljhCOJDpnlCNHBmkhCMDuokgCQEvnjfCPGwifcFKFzecaDTMEmkhEIDwmjgBHAtolhD',
  'HCwlkiCHCwlkiCHCwlkiCGzqokfyBumjfbBCumifbCysleb8Dwrlec9BCwofdaDKDusoiCRNFxuqDRMFqnkDVNEpnjDUMDqokDYPFpmjGUMDsolBUMDnliGWOFomjETNEqokFMGzmkhDNHzqnkCMFxkhdENBrlhcFUGtsngDTIvlieEEysdb9DSJBqnkEUMCsokBMExmjgE',
  'CBAponyNJDpnkGNJDpnkGJBrtohCIyookezDvneb8Fwqjeb8Btpkca7Dxsma86EPHzuqkzSOGvtoGTOHyvrDVOGspmCYOEwsnCTKBxtnCULBuqlCWNDpmjEYQGurmDWPGwtoFSKAtqlCSJzuqlDRHytoiDTFstngBXItpkeDZKxkhcINDsifcESLDsokGWOEwsnDXPFurmE',
  'CBAponyCBAponyOKDwvsELDuyriBJzoqlfzEwngd8EDvmieaCztnca7Evqlca7CTLCmjfIUPHzwqEXQIEAvBWPGBxtEWNExtoDULAvrmCVLBvrmEUKAtpkC-RHvrmIYRIBwrDRIzwsmATIyxsmDQDrxqiARFsnjeEVHtmidD_NvlhcE_LwqlfFXPGCxrGXOEsplGZQHCytE',
  'xvrrpnxxvrrpnxLHBqolEMFwAvnBMCrtohCIzplhcCBulfc8EFxpeb8Exqjfc8ETLClhcEUOGzwrBTMFyuqCVOHyuoBWPGAxrHVMDCxsCTJztpkEWOFCysEXQHDzuGUNEDysBNGyzupDSKAAtlAOCopkdGNDshfbFWKzeb9F_PAfdaG_SDtpiF_UHJDwBZQHzvqEZSKAxsG',
  'AxstqmBAxstqmBCztljgyMGzzvpDNFvwrkzKBqpkfCBtlieaCxqhhe9CzsijfaCPJzmicFTNFyvrGLEwsoiAQJByunAWPIJFzAUOFFBvAVMDzunCWQHGAuzTOGFCxFRLDGBvCZTMCytAXPFxrkCQDpnicELExmjgEVLAkheD_PDqmiE_VIEAuC_TJIDxDZSKLHACZSKAxsG',
  'CzunlhFCzunlhFvrmmjfAMHArojEQJAyunCKBrnkeCAtkc97ICulgc8FGyomicBPIxlieGXRJCytEJDxwsmCQJCDysATOGJFzBUOGHDxBTMEGBuATNFIEyCUQJJFyGUPINJCCZUNNICA-PGztlCRFsplfELDuplgE_UIrojD_WJwsnFUNEwrmE_TJIDxDZSKLHACZSKLHAC',
  'DAuomiCDAuomiCytnlieAIExnkfwSMDxupEQJykgbEDvnb86HHzojfaGMFulieHRKzmjfJVRKvsoGHButpkAPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHETQLOLFvZWPSPJAZSJDyrCOFtpkfDRFtojeD_WKFzrGYQGkgdvKzorlfAKzorlfAZSKLHACZSKLHAC',
  'GEAyvrECzumkgzxrlmjeDytmnjfxTMCxtoGNEulhdGFyofd9GOIzkhdGSLCkieISOGAytFOKFxupEHButpkAPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHETQLOLFvZWOUNEJ_RFFAtyUKzrmgG_OytngD_UHsniBNCspkfyKzorlfAKzorlfAKzorlfAZSKLHAC',
  'HFBuspDEztkifBAuolieCCxqokfqPJAurlFIBslieHEyrdb8DOJBkieJSQMzxsFPNIAyvCOKFxupEOKFxupEPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHE_UKSJAF_UKSJAF-QFFzsAVKzztmF_TEtoiFTKynjdwRHxtmgxRHxtmgxRHxtmgxKzorlfAKzorlfA',
  'DzvspmDEysljfAAunnjfAKFyqniwNIBsqlDLGznkhENLEmkgHQPKwvsGSQMzxsFPNIAyvCPNIAyvCOKFxupEOKFxupESQKLIECRPKMJEDSQKLICzVTMSNHD-ULUOHD-ULUOHD-ULUOHD-RIFztCYNAxsnE_UIzunDXLxnjdxULDrleDULDrleDULDrleDULDrleDULDrleD',
  'HBvurmABwpnkfBxtnpkfuNJDrnkENIAqojGRPKywsBRPLqpnIQPKwvsGQPKwvsGPNIAyvCPNIAyvCPNIAyvCOKFxupESQKLIECRPKMJEDSQKLICz-UMOKED-UMOKED-UMOKED-UMOKED_TIBxrB_THyupC-ULEAuE_QDqlfxYSJsngCYSJsngCYSJsngCYSJsngCYSJsngC',
  'HBvurmAwrmhfeBPNLnkgANHznlhCUPGpnjFTRNvuqGRPLqpnIRPLqpnIQPKwvsGQPKwvsGPNIAyvCPNIAyvCPNIAyvCSQKLIECRPKMJEDYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFHZTJJDwv_UIMGyw_WNEAvEXSJplhF_WMCwpF_WMCwpF_WMCwpF_WMCwpF_WMCwpF',
  'wrmhfeBwrmhfeBPNLnkgAHBstpjBPNGwupETRNvuqGTRNvuqGRPLqpnIRPLqpnIQPKwvsGPNIAyvCPNIAyvCPNIAyvCPNIAyvCYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFH-QFNGzs_SHNGyt-WOvutD_UKAxty_WLMHBD_WLMHBD_WLMHBD_WLMHBD_WLMHBD',
];
const FACE = [
  'tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu',
  'tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu',
  'tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu',
  'tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeusomigewsomigew',
  'tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCCBAba9wJIGeeeuJIGeeeuJIGeeeuJIGeeeusomigewsomigewsomigewsomigew',
  'tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCCBAba9wCBAba9wVTQpppFVTQpppFsomigewsomigewsomigewsomigewsomigew',
  'uutaaaDwvucbbCCBzbbaEEDChgfCEDBhhgDMKIjjiExwvca9AKJHa87zIHFjhgAYVRgecwsomigewsomigewsomigewsomigewsomigewsomigew',
  'pppbbbDuut888GGFEdddCAAzdddDAzyggfAJIGjiiCDCB987FIHEba9ADByfeeBNMJdbaBpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbz',
  'srr999FvutaaaFBAz888EEDCgggBJIGeeeEKJHjjjBIHFccbDIHF988CCAycbbDIGEfdcCpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbz',
  'ttscccAAzyeeeCFECdddBONKeeeDFEDhhhAONLlllyOMKjjiCHGEfedCAzycccEwutihgAwutihgAwutihgApnkfdbzpnkfdbzeee655Eeee655E',
  'qqqdddCBAzcccCHGFcccDMLJcccDNLJgggCLJHgggCKJHiiiDPOMlllDQOMgggBtsrfeeAtsrfeeAqpocbbzqpocbbzeee655Eeee655Eeee655E',
  'rqqbbbDCBAcccDKJHgggCTRPeeeDNMKgggCKJHiihBEDCjjjEJIGjjjCPOLlllCGFDjiiFqpocbbzqpocbbzeee655Eeee655Eeee655Eeee655E',
  'tssccczCCAfffCRQNiiiDVTQiiiETRPeeeEONKfffADCBhhhzJIGjjjCONKlllBIHFlllABAzbaaBeee655Eeee655Eeee655Eeee655Eeee655E',
  'rrqccbCHGEffeCUSPpppEZWSoooDTROiiiDFFDdddCDCBcccDDCBgggAEECjjjDHGFhhhBGFDllkCxwv888Dxwv888Dxwv888DBAzlllzBAzlllz',
  'zyxeeexSQOhhgGVTPxwvyVTQssrDRQNoonBFEDhhhFwwvdddAFEDgggyEDCfffCxwvdddCzzygggCCBAiiiGCBAiiiGBAzlllzBAzlllzBAzlllz',
  'FECddcCTPLjigFWTPtsrGWUQvvuCQNKponDLJFponDHGEjjiBBAzggfACBAfffyyyxfffByxwdddEDCAiiixBAzlllzBAzlllzBAzlllzBAzlllz',
  'FECfeeBPLHhgfFPKGrqoBWUQvvuCQNKponDLJFponDJGEjihAAzyhggzxwvdddByxweeeBwwveeeABAzcccCBBzeeeEBBzeeeEBBzeeeEAAyiiiJ',
  'uts777EGCzjhgCLFCljhELFCljhENLJtrrAVTOponMVTOponMJHEiihxuutcccDyxweeeAssr888ArrqbbbAvvueeeyvvueeeyAAyiiiJAAyiiiJ',
  'wtsaa9GKDzmjiyBwtigeyDAyihgGNLJtrrAWUQEDBDXUQxwuDVSMqpoFNKFcbbCxwvaa9EqqobbbDppoaaaBqppeeezxwveeeCAAyiiiJAAyiiiJ',
  'GCyljiCTKEspmDXLDqnjDNGBtplCSQMzxvARQMqpoESQMnnlEYVOFEABWTMpooLMJCeeeDFBxbbbDywudddCuttcccDyyxdddEzzxdddIzzxdddI',
  'HByoljCTKDzurAYLExrnFOFxvplBVQLwurBVTQrqpEVTOvusF-XQSQMB-XQSQNJVTPqqpFJIGddcACCAhhhvuttcccDyyxdddEzzxdddIzzxdddI',
  'FAwuqoBUKEytqB_NGHzuDWJzDvpB_XQHCyE_ZTTROF-ZTNLIK_XRWTOD-XPUSLCWUNFFBzUSMyyvDMKHttrIDCAhhhxDCAhhhxzzxdddIzzxdddI',
  'TROzusBVTQGCzD-VRMGDy-RILEyz_YTKFAC-ZVUSPzZZW-XTB_ZTUQMF-XOQOHyYVMFEzFZWOCByDQPJkkjHzzxcccFzzxcccFzzxcccFzzxcccF',
  'TROzusBVTQGCzD_ZTRPNE-XTMJDBZWSECzB_YTFECzZWSJHFFYUQDAvD_VLLGzEZWLPNGAZWNLKFFXVOnnlKSRNoomFSRNoomFSRNoomFSRNoomF',
  'TROzusB_YTVTQw_YTVTQw_YTIHFEXURtssHXVRjjjJVSNzxwEYQGJExy_TIJExC_VMWQJv_XMOLFAXVOponGNLJrqqwNLJrqqwNLJrqqwNLJrqqw',
  '_YTNMKz_YTNMKz_YTNMKz--UHGEDWUQkjjDJHEhhhEMFxnlizYPEyupC_SHNHBG_TKWPHD_VMKIDDXVPAzxFNLJrqqwNLJrqqwNLJrqqwNLJrqqw',
  'ZZYEDCDZZYEDCDZZYEDCD_ZTGFECWUQkjjDXNDyvqE_PDDxrDTLAFzsDXOFCxtFYRKKGCxWTMtsqETRNyxvHTRNyxvHTRNyxvHNLJrqqwNLJrqqw',
  'ZZYEDCDZZYEDCDZZYEDCD_ZTGFEC_QCOGxD_QCOGxD_QDJDvBZPDICuz_RGJExz-UMMIDEWTMwwtFPOKBAyBPOKBAyBPOKBAyBPOKBAyBPOKBAyB',
  'ZZYEDCDZZYEDCDZZYEDCDUKywsmCUKywsmC_QDqpoM_QDNHxA_RFHCxD_UJQKDyZTKLHCyWTLBAxGPOKBAyBPOKBAyBPOKBAyBPOKBAyBPOKBAyB',
  '_WMFAxt_WMFAxtYMzOFvBYMzOFvBYMzOFvBYQHvsqG_QELEwz_SHEBvE_VJIEzAZWMROHD-XNzywE-XNzywE-XNzywEPOKBAyBPOKBAyBPOKBAyB',
  '_YTpppI_WMFAxt_WMFAxtVKzCxrCVKzCxrC-PEvsoB_SFKDwA_UJAxtH_VLAxtHZWOQOJz_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFyPOKBAyB',
  '_YTpppI_WMFAxt_WMFAxtXOFtroBTKAqolJ-PDpnkH_SGIDvF_VKQMFAZVMAyvGXVOzywD_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFy',
  '_YTpppIYVStrpG_VQtqoEYOEpmkI-ODvroD-PEtqnD_TJMGAz_WMByvGZUNutrKQOMjiiDQOMjiiDQOMjiiD_YOKJFy_YOKJFy_YOKJFy_YOKJFy',
  'XOHxuqE_RHzvqB-QGpljH_RGvsoF_PEwsoz-QFAxrC_RIEzuC_WLjihFSPLqqoAMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz_YOKJFy_YOKJFy',
  'ZQFytnF_SIytoFXOFuqmC_SGBwrD_QGAvqy_RIAwsCZSIBxtzUQIihfDCAynnmCMLIfffzMLIfffzMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz',
  '-THDztA-SIxsnFYPGxtpD_ULspmI-SICytCZRIusoFWRJutqCKIEjjiAIHFllkJIHFllkJIHFllkJMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz',
  '_UIEAvA_TIFAwz_SIEAvC_VMyuqI_ULIEACXQJqnlCKHDrqoyIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJMLIfffzMLIfffzMLIfffz',
  '_UKFBwA_SJFBxA_VLEBwB_XOJFAC_VOCywETLFolhwKHDrqoyIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJMLIfffz',
  '_WKIEzA_VLEBxF_VLEBwB_XOJFAC_VOCywETLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJ',
  '_WKIEzA_VLEBxF_VLEBxF_XOJFAC_VOCywETLFolhwTLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJ',
  '_WKIEzA_VLEBxF_VLEBxF_VLEBxF_VOCywETLFolhwTLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJ',
];

function chart(rows) {
  const height = rows.length;
  const width = rows[0].length / 7;
  const cells = rows.flatMap(row => Array.from({ length: width }, (_, c) => Array.from({ length: 7 }, (__, k) => {
    const v = DIGITS.indexOf(row[c * 7 + k]) / 63;

    return k < 6 ? 2.4 * v ** 2.2 : v;
  })));

  // The cell at (x, y), between its neighbours: [light, dark, mean].
  return (x, y) => {
    const u = Math.min(width - 1.001, Math.max(0, x - 0.5));
    const v = Math.min(height - 1.001, Math.max(0, y - 0.5));
    const i = Math.floor(u);
    const j = Math.floor(v);
    const at = k => {
      const c = (a, b) => cells[(j + b) * width + i + a][k];

      return (c(0, 0) * (i + 1 - u) + c(1, 0) * (u - i)) * (j + 1 - v) + (c(0, 1) * (i + 1 - u) + c(1, 1) * (u - i)) * (v - j);
    };

    return [[at(0), at(1), at(2)], [at(3), at(4), at(5)], at(6)];
  };
}

const bodyChart = chart(BODY);
const faceChart = chart(FACE);
// The photograph: a pixel is 1.15 mm; from the side it looks at the body turned 0.4 towards it, from the front at a head
// bent down by 0.36.
const PIXEL = 0.00115;
const TURN = [Math.sin(0.4), Math.cos(0.4)];
const NOD = [Math.cos(0.36), Math.sin(0.36)];
const fromSide = (x, y, z) => bodyChart((640 + (z * TURN[1] - x * TURN[0] - 0.1566) / PIXEL - 150) / 24, (262 + (0.775 - y) / PIXEL - 240) / 24);
const fromFront = (x, y, z) => faceChart(x / PIXEL / 8, (248.5 - (y * NOD[0] - z * NOD[1]) / PIXEL - 112) / 8);

const CREAM = [1.2, 0.95, 0.6];
const RUST = [0.31, 0.205, 0.14];
const WHITE = [1.9, 1.82, 1.7];

// The hair of the body, the neck, the legs and the tail: x is the distance from the middle.
function bodyCoat(x, y, z, n, bone, side) {
  const legs = bone >= 5 && bone <= 14;
  const tail = bone === 15;
  const inner = legs ? ease(0, -0.7, n[0] * side) : 0;
  // How high on the trunk, from the belly to the back.
  const high = clamp((y - 0.43) / 0.3);
  let length = 0.054 - 0.01 * ease(0.55, 0.9, high);
  let width = 0.0016;
  let lift = 0.15;
  let hang = 0.04;
  let density = 2.4;
  let clump = 0.62;
  let deep = 0.46;
  let calm = 0.35;
  let plain = false;
  let flow = mix(mix([0, -1, -0.15], [0, -0.85, -0.52], ease(0.05, 0.35, high)), [0, -0.5, -0.86], ease(0.6, 0.95, high));

  if (tail) {
    flow = [0, -1, -0.08];
    length = 0.064;
    lift = 0.26;
    density = 2.4;
  } else if (legs) {
    const fore = bone <= 8;
    const up = ease(fore ? 0.28 : 0.26, 0.48, y);

    flow = [0, -1, fore ? -0.15 - 0.25 * up : -0.1 - 0.75 * up];
    length = 0.018 + 0.03 * up;
    width = 0.0011 + 0.001 * up;
    lift = 0.13 + 0.03 * up;
    hang = 0;
    density = 5.4 - 2.8 * up;
    clump = 0.24 + 0.38 * up;
    // Short and close there, its hairs have no bands, and differ little from each other.
    plain = up < 0.45 + 0.4 * noise(x * 40, y * 40, z * 40);
    deep = 0.86 - 0.32 * up;
    calm = 0.9 - 0.55 * up;

    // Longer behind, where it feathers.
    const behind = ease(-0.2, -0.75, n[2]) * ease(0.1, 0.2, y);

    length += 0.014 * behind;
    lift += 0.09 * behind;
  } else {
    // The belly's fringe.
    const under = ease(-0.3, -0.8, n[1]);

    flow = mix(flow, [0.1 * side, -0.6, -0.7], under);
    hang += 0.35 * under;
    length += 0.012 * under;
    density += 0.9 * ease(0.55, 0.9, high);

    if (bone === 2 || z > 0.27) {
      // The neck: a mane above, a deep ruff before the chest, all of it longer.
      const front = ease(0.2, 0.75, n[2]);

      flow = mix(mix([0, -0.72, -0.7], [0, -0.1, -1], ease(0.3, 0.9, n[1])), [0.12 * side, -1, 0], front);
      length = 0.052 + 0.02 * front;
      width = 0.0017;
      lift = 0.17;
      hang = 0.06;
      density = 2.5;
    }
  }

  // What the photograph shows where the hair ends (not where it grows); the insides of the legs are cream.
  let [light, dark, mean] = fromSide(x, y + flow[1] * length * 0.6, z + flow[2] * length * 0.6);

  if (legs) {
    // (The snow of the photograph hid his feet: they are of a warmer cream, brown between the toes.)
    const foot = ease(0.2, 0.06, y);
    const toe = ease(0.055, 0.03, y) * ease(0.0045, 0.001, Math.min(...[-0.021, 0, 0.021].map(d => Math.abs(x - (bone <= 8 ? 0.08 : 0.083) - d)))) * ease(-0.1, 0.5, n[2]);

    light = mix(light, [0.98, 0.76, 0.5], 0.45 * foot);
    dark = mix(mix(dark, [0.42, 0.3, 0.18], 0.45 * foot), [0.05, 0.035, 0.025], toe);
    light = mix(light, [0.16, 0.12, 0.08], toe);
    mean -= 0.12;
  }

  const cream = Math.max(inner, tail || legs ? 0 : ease(-0.4, -0.9, n[1]));

  return {
    density, under: legs ? 0.2 : 0.38, length, width, lift, hang, clump, flow, light: mix(light, CREAM, cream * 0.75), dark: mix(dark, tone(CREAM, 0.5), cream * 0.7), mean, deep, calm, plain, stray: 0.3,
  };
}

// The hair of the head: x is the distance from the middle, the rest from between the eyes.
function headCoat(x, y, z, n, bone, side, lid, lip) {
  const back = ease(0.005, -0.08, z);
  // The cheeks, whose hair sweeps out and down; the ruff, the long hair under the ears and of the throat; the crown,
  // whose tufts stand up between the ears.
  const cheek = ease(0.035, 0.06, x) * ease(0.035, 0.005, y) * ease(0.035, -0.01, z);
  const ruff = Math.max(back * ease(0.05, 0.085, x) * ease(0.05, -0.005, y), ease(-0.082, -0.12, y) * ease(0.045, -0.03, z));
  const crown = ease(0.04, 0.06, y) * ease(-0.03, -0.07, z);
  // The ear, in its own directions: how far up it, and how far out from its middle, of its half width there.
  const [ex, ey] = [x - 0.0855, y - 0.047];
  const up = ex * 0.314 + ey * 0.95;
  const out = (ex * 0.95 - ey * 0.314) / (0.004 + 0.026 * Math.max(0, 1 - up / 0.075));
  const ear = x > 0.052 && y > 0.03 && z < -0.05 ? ease(-0.008, 0.006, up) * ease(-1.25, -0.95, out) : 0;
  // Hair flows away from the nose: up over the forehead, out and back over the cheeks.
  const away = [x * side, y + 0.035, (z - 0.07) * 1.15];
  const far = Math.hypot(...away) || 1;
  let flow = mix(mix(away.map(v => v / far), [0.8 * side, -0.55, -0.35], cheek), [0.5 * side, -0.9, -0.25], ruff);
  // How far it is from the opening of the eye (along the slanted opening, and across it).
  const [ax, ay] = [x - 0.0387, y - 0.0012];
  const [p, q] = [ax * 0.878 + ay * 0.479, ay * 0.878 - ax * 0.479];
  const reach = p < 0 ? LIDS.inner : LIDS.outer;
  const gap = (q > 0 ? LIDS.upper : LIDS.lower) * (1 - Math.min(1, Math.abs(p) / reach) ** ALMOND);
  const eye = z > -0.03 && x > 0.015 ? Math.hypot(Math.max(0, Math.abs(q) - gap), Math.max(0, Math.abs(p) - reach)) : 1;

  // (There it flows away from the eye, down and out below it.)
  flow = mix(flow, q > 0 ? [0.45 * side, 1, -0.4] : [0.75 * side, -0.7, -0.3], ease(0.011, 0.002, eye) * ease(-0.017, -0.006, p));

  // Bare: the nose's edge, the rims of the lids (and what the lids lie over), along the lips.
  const nose = Math.hypot(x / 0.0245, (y + 0.0345) / 0.0215, (z - 0.114) / 0.021);
  const lips = bone === 4 ? y > -0.085 && n[1] > -0.5 : (n[1] < -0.8 && y < -0.07 && z > -0.02 && x < 0.036) || (Math.abs(y + 0.0725) < 0.0045 && x > 0.03 && x < 0.0465 && z < 0.03 && z > -0.01);
  const bare = eye < (lid ? 0.0013 : 0.0042) || nose < 1 || (lip ? n[0] * side < 0.35 - 0.9 * Math.max(0, -n[1]) || (z > 0.05 && n[1] > -0.25) : lips);
  let length = 0.0095 + 0.007 * back + 0.006 * cheek + 0.028 * ruff + 0.009 * crown;
  let width = 0.0007 + 0.0002 * back + 0.0004 * ruff;
  let lift = 0.12 + 0.03 * ruff + 0.1 * crown;
  let density = 15 - 3 * back - 5.5 * ruff;
  let clump = 0.3 + 0.2 * back + 0.12 * ruff;
  let deep = 0.7 - 0.12 * back;

  if (z > 0.03) {
    // The muzzle's velvet.
    length = 0.0065;
    width = 0.0007;
    lift = 0.09;
    density = 17;
    clump = 0.15;
    deep = 0.85;
  }

  // (Shorter beside the eyes.)
  length *= 0.45 + 0.55 * ease(0, 0.014, eye);

  let [light, dark, mean] = fromFront(x + flow[0] * side * length * 0.6, y + flow[1] * length * 0.6, z);
  // Under the jaw, where the photograph shows only shadow, the throat is cream; the chin is white.
  const throat = ease(-0.12, -0.15, y * NOD[0] - z * NOD[1]);
  const chin = bone === 4 ? ease(0.03, 0.055, z) : 0;

  light = mix(mix(light, CREAM, throat), WHITE, chin);
  dark = mix(mix(dark, tone(CREAM, 0.42), throat), tone(WHITE, 0.5), chin);
  mean += (0.62 - mean) * throat - 0.07 * ease(0.03, 0.06, y);

  // The forehead and the brows, greyer; the patches beside the bridge of the nose, tawny.
  const brow = ease(0.008, 0.02, y) * ease(0.066, 0.05, y) * ease(0.07, 0.05, x);
  const tawny = Math.exp(-(((x - 0.021) / 0.0095) ** 2) - ((y + 0.028) / 0.016) ** 2) * ease(-0.02, 0.01, z);

  light = mix(tone(light, 1 - 0.3 * brow), [0.72, 0.47, 0.24], 0.5 * tawny);
  dark = mix(tone(dark, 1 - 0.25 * brow), [0.3, 0.16, 0.07], 0.5 * tawny);

  if (ear) {
    // Brown in front, black where it meets the crown and greyer to its tip; along the outer edge the long white hair
    // that grows inside it.
    const fringe = ease(0.3, 0.7, out) * ease(0.052, 0.034, up);
    const tip = ease(0.02, 0.06, up);
    const base = ease(-0.45, -0.95, out) * ease(0.04, 0.01, up);
    const brown = mix(mix(RUST, [0.17, 0.135, 0.112], tip), [0.03, 0.02, 0.014], 0.8 * base);

    flow = mix(flow, mix([0.3 * side, 1, -0.1], [0.95 * side, 0.4, 0.2], fringe), ear);
    length = 0.0115 + 0.0155 * fringe;
    width = 0.0008 + 0.0002 * fringe;
    lift = 0.12 + 0.14 * fringe;
    density = 13;
    clump = 0.35;
    light = mix(light, mix(brown, WHITE, fringe), ear);
    dark = mix(dark, mix(tone(brown, 0.34), tone(WHITE, 0.4), fringe), ear);
    mean += (0.55 + 0.15 * fringe - mean) * ear;
  }

  // Round the eyes the lids are dark (and what is seen between them, in the corners).
  const kohl = lid ? Math.max(ease(0.0036, 0.002, eye), 0.9 * ease(0.005, 0.002, eye) * ease(-0.009, -0.013, p)) : ease(0.0012, 0.0004, eye);

  if (lip) {
    // The outside of the black lip, where it meets the coat: short dark hair, so that its edge is soft.
    const fade = bone === 4 ? ease(-0.083, -0.092, y) : 0;

    length = 0.0075;
    width = 0.0007;
    lift = 0.16;
    density = 9;
    clump = 0.35;
    flow = z > 0.055 ? [0.35 * side, -1, 0.1] : [0.55 * side, -0.75, -0.6];
    light = mix([0.075, 0.088, 0.115], [0.5, 0.5, 0.5], fade);
    dark = mix([0.02, 0.02, 0.022], [0.09, 0.095, 0.11], fade);
    mean = 0.45;
  } else if (bone === 4 && z > 0.02) {
    // (And the chin's white begins grey.)
    const near = ease(-0.094, -0.086, y) * chin;

    light = mix(light, [0.26, 0.28, 0.32], 0.8 * near);
    dark = mix(dark, [0.05, 0.055, 0.065], 0.8 * near);
  }

  return {
    density: bare ? 0 : density, under: 0.3, length, width, lift, hang: 0.06 * ruff, clump, flow, light: mix(light, [0.03, 0.028, 0.027], kohl),
    dark: mix(dark, [0.012, 0.012, 0.012], kohl), mean, deep, stray: 0.12 + 0.14 * ruff,
  };
}

// The style of the coat (hair.js) at a point of the skin.
function style([x, y, z], n, bone, material) {
  // (Of the lips, those of the jaw; the upper one is a line under the hair.)
  if (material !== 0 && material !== 11 && !(material === 10 && bone === 4)) {
    return null;
  }

  const side = x < 0 ? -1 : 1;
  const head = bone === 3 || bone === 4;
  const s = head ? headCoat(Math.abs(x), y - EYES[1], z - EYES[2], n, bone, side, material === 11, material === 10) : bodyCoat(Math.abs(x), y, z, n, bone, side);
  // The coat lies in folds.
  const fold = noise(x * 16 + 3, y * 16, z * 10);

  // And its flow wanders: locks turn a little together, more where the hair is long.
  const wander = (0.5 * noise(x * 13 + 7, y * 13, z * 13) + 0.35 * noise(x * 34, y * 34 + 5, z * 34)) * ease(0.012, 0.045, s.length);

  s.flow = along(s.flow, n);
  s.flow = along(s.flow.map((v, k) => v + wander * (n[(k + 1) % 3] * s.flow[(k + 2) % 3] - n[(k + 2) % 3] * s.flow[(k + 1) % 3])), n);
  s.lift *= 1 + 0.4 * fold;
  // What faces the sky gets more light in the studio than it did over the snow, and what faces the ground less.
  s.light = s.light.map(v => Math.max(v, 1e-3));
  s.dark = s.dark.map(v => Math.max(v, 1e-3));

  const even = (3.05 / (2.8 + 2.05 * n[1] + 0.55 * n[1] * n[1])) ** 0.75;

  s.light = tone(s.light, 1.08 * even * (1 + 0.08 * fold));
  // (What lies between the wisps lightens the dark hair of a coat: where it is much darker than the rest it has to be
  // darker than it looks. And short hair lies too close for its dark to show as more than a shade: long hair is dashed with it.)
  const differ = ease(0.7, 2.2, Math.log(s.light[1] / s.dark[1]));

  s.dark = blend(tone(s.dark, (0.92 - 0.42 * differ - 0.2 * ease(0.3, 0.9, n[1])) * even), tone(s.light, 0.75), 0.6 * ease(0.03, 0.016, s.length) * (head ? 0.15 + 0.7 * ease(0.5, 1.3, s.light[1]) : s.calm));
  // The skin: the colour of the coat on the whole, and how far its hairs are from one another (the shader streaks it).
  const below = tone(blend(s.dark, s.light, s.mean), 0.6 + 0.35 * ease(0.03, 0.016, s.length));

  s.skin = [...below, Math.log(s.light[1] / s.dark[1])];

  return s;
}

// The skin beneath: the coat between the wisps, in streaks; wet eyes with their irises, a wet nose, the mouth.
const SKIN = `${UNDERCOAT}${MIRRORS}${cornea(EYE.axis(1), EYE.slant, 0.74, 0.64)}
// How far a point of the nose is from the black of a nostril: under 0 within it. The nostril is round, with a slit that
// curls out and up to the edge of the nose.
float nostril(vec3 at) {
  vec2 q = vec2(abs(at.x), at.y) - vec2(0.0112, 0.8158);
  float hole = length(q / vec2(1.12, 1.0)) - 0.0043;
  vec2 along = vec2(0.0088, 0.0030);
  float t = clamp(dot(q - vec2(0.002, -0.0012), along) / dot(along, along), 0.0, 1.0);
  float slit = length(q - vec2(0.002, -0.0012) - along * t + vec2(0.0, 0.0016 * t * (1.0 - t) * 4.0)) - mix(0.0021, 0.0004, t);

  return at.z > 0.785 ? min(hole, slit) : 1.0;
}

void dress(inout vec3 n, inout vec4 colour, inout vec4 surface, inout vec2 detailed, inout float relief, inout float ao) {
  if (vMaterial == 0 || vMaterial == 11) {
    undercoat(colour, detailed, relief);
  } else if (vMaterial == 3) {
    vec2 e = irisAt(normalize(uCamera.xyz - vWorld));
    float r = length(e);
    vec2 ray = e / max(r, 1e-4);
    float fibres = noise3(vec3(ray * 9.0, r * 2.0)) * 0.6 + noise3(vec3(ray * 23.0, r * 5.0)) * 0.4;
    // The iris: fibres round the pupil, paler towards the middle, the dark ring of the limbus, lit from above through
    // the cornea (so brightest below the pupil, and in the shade of the lid at its top); round it the ball is dark, as
    // an animal's is.
    vec3 iris = colour.rgb * (0.62 + 0.7 * fibres) * (1.0 - 0.8 * smoothstep(0.48, 0.64, r)) * mix(1.6, 0.16, smoothstep(-0.25, 0.5, e.y));

    iris *= smoothstep(0.18, 0.235, r);
    colour.rgb = mix(iris, vec3(0.018, 0.013, 0.011), smoothstep(0.61, 0.67, length(vSkin.xy)));
  } else if (vMaterial == 2) {
    // The pebbled leather of the nose.
    detailed.x = fading(vLocal * 750.0, length(fwidth(vLocal)) * 750.0, 0.12, 0.4);
    relief = 0.0005;

    // The nostrils, black, and the groove that runs down from between them.
    float black = smoothstep(0.0011, -0.0004, nostril(vLocal));
    float groove = exp(-vLocal.x * vLocal.x * 2.2e6) * smoothstep(0.8225, 0.8165, vLocal.y) * step(0.78, vLocal.z);

    colour.rgb *= (1.0 - 0.97 * black) * (1.0 - 0.75 * groove);
    surface.z = max(surface.z, black);
    colour.a = mix(colour.a, 1.0, black);
  } else if (vMaterial >= 7) {
    // Inside the mouth it is darker the deeper it is; the tongue is in the shade of the roof of the mouth but for its
    // end, and has its groove.
    colour.rgb *= mix(0.03, 1.0, smoothstep(0.685, 0.764, vLocal.z));

    if (vMaterial == 8) {
      colour.rgb *= mix(vec3(0.1, 0.06, 0.1), vec3(1.0), smoothstep(0.004, 0.0185, (vLocal.z - 0.736) * 0.62 - (vLocal.y - 0.797) * 0.8));
      colour.rgb *= 1.0 - 0.4 * exp(-vLocal.x * vLocal.x * 3.0e5);
      detailed.x = fading(vLocal * 1400.0, length(fwidth(vLocal)) * 1400.0, 0.15, 0.5);
      relief = 0.0002;
    }
  }
}

// What its wet eyes, nose, tongue and lips mirror.
vec3 finish(vec3 n, vec3 v, float shadow) {
  if (vMaterial != 3 && vMaterial != 2 && vMaterial != 8 && vMaterial != 10) {
    return vec3(0.0);
  }

  float eye = vMaterial == 3 ? 1.0 : 0.0;
  vec4 m = mirrors(n, v, eye);
  vec3 sky = irradiance(vec3(0.0, 1.0, 0.0)) / PI * vec3(0.75, 0.95, 1.3);
  float up = m.x;
  float sun = m.y;
  float lamp = m.z;
  float f = m.w;

  // (The upper lid keeps the sky from the top of the eye.)
  up *= 1.0 - 0.85 * eye * smoothstep(0.15, 0.45, vSkin.y);

  // (The nose is blue with it, and black in its nostrils.)
  if (vMaterial == 2) {
    return irradiance(vec3(0.0, 1.0, 0.0)) / PI * (vec3(0.012, 0.0215, 0.041) * up + vec3(0.05, 0.07, 0.1) * up * f)
      * smoothstep(-0.0002, 0.0014, nostril(vLocal)) + vec3(1.0, 0.98, 0.95) * (sun * 0.02 + lamp * 0.012);
  }

  return sky * up * mix(0.012 + 0.1 * f, 0.03 + 0.9 * f, eye) + vec3(1.0, 0.98, 0.95) * (sun * mix(0.03, 2.2, eye) + lamp * mix(0.02, 1.8, eye));
}
`;

// What is made of him when the site is built (scripts/models.mjs): his body with its undercoat, and his eyes.
export const model = () => {
  const { body, eyes } = sculpted();

  return [
    {
      // (The trunk is deep in its coat; the head is not.)
      meshes: body.map((mesh, i) => ({ ...dye(mesh, style), off: i ? 0.00035 : 0.0009 })),
      style,
      limits: { long: 0.03, lean: 0.25, skin: [0.09, 0.09, 0.09, 0.25], flow: [0.35, 0.35, 0.35] },
      steps: { skin: [1 / 80, 1 / 80, 1 / 80, 1 / 40], flow: [1 / 40, 1 / 40, 1 / 40] },
      roots: ['skin0', 'skin1', 'skin2'],
    },
    { meshes: eyes, limits: { off: 0.0002, long: 0.01, lean: 0.12, skin: [0.03, 0.03, 0.03, 1] }, steps: { skin: [1 / 400, 1 / 400, 1 / 400, 1] } },
  ];
};

export const WOLF = {
  skeleton: SKELETON,
  // Its feet (quadruped.js; metres, radians): the soles as they are sculpted, and how they tread.
  feet: {
    fore: { sole: [0.255, 0.36], under: -0.075, flat: 0.8, push: 0.5, fold: 1.1 },
    hind: { sole: [-0.29, -0.18], under: 0.02, flat: 0.8, push: 0.6, fold: 0.75 },
  },
  neck: 2,
  head: 3,
  jaw: 4,
  tail: 15,
  // Its coat (hair.js: grown a little at a time) on its mesh (its model, unpacked), of at most so many wisps: as large as it
  // is in the river's scene, a part of them is all that shows. From afar as many as are `begun` are enough.
  coat: (mesh, wisps = WISPS, begun = WISPS * LEAST) => growCoat(mesh, style, wisps, 5, begun),
  // What its program is made of (figures.js, programOf).
  look: { skin: SKIN, coat: true },
  // The figure, from its mesh and its coat.
  create(engine, mesh, coat) {
    const hair = createHair(engine, coat, growing(mesh, style, coat), WISPS);
    const figure = createFigure(engine, mesh, { ...WOLF.look, hair });

    figure.skeleton(SKELETON);
    figure.hair = hair;

    return figure;
  },
  // Its materials, by day and by night.
  dress(figure, dark) {
    const light = dark ? 0.85 : 1;

    figure.hair.dim(light);
    figure.material(0, { color: [light, light, light], roughness: 1 });
    figure.material(2, { color: [0.011, 0.015, 0.021], roughness: 0.7, metalness: 0.75 });
    figure.material(10, { color: ink('#0f0c0c'), roughness: 0.75, metalness: 0.5 });
    figure.material(11, { color: [light, light, light], roughness: 1 });
    figure.material(3, { color: ink('#b8ac99'), roughness: 0.6, glow: dark ? 0.15 : 0 });
    figure.material(6, { color: ink('#1c1a18'), roughness: 0.35 });
    figure.material(7, { color: ink('#2a1013'), roughness: 0.9 });
    figure.material(8, { color: ink('#c06a80'), roughness: 0.9 });
    figure.material(9, { color: [1.6 * light, 1.52 * light, 1.36 * light], roughness: 0.5 });
  },
};
