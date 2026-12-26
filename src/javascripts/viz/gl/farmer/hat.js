// The farmer's straw hat and its ribbon.
import { clamp, ease } from '../clay';
import { noise } from '../sculpt';
import { loft } from '../shapes';

const TAU = 2 * Math.PI;

// A straw hat, one surface from the middle of its crown down its side, out along the brim, round its edge, back beneath
// it and up again inside the crown: oval, as his head is, with a crease along its top and a pinch on each side in front,
// the brim higher at the sides than in front and behind. Its skin: how far from the middle of the crown along the straw
// (metres), how far round (of 0 to 1), how far from the axis, and where that is: 0 outside, 1 beneath the brim, 2 inside
// the crown.
const HAT = [0, 1.712, -0.014];
const TILT = -0.1;
// The profile: how far from the axis and how high, for the crown's top, its shoulder, its side, the brim.
const LINE = [[0.00001, 0.106], [0.03, 0.1085], [0.055, 0.107], [0.0715, 0.0985], [0.079, 0.083], [0.0835, 0.05], [0.0865, 0.012], [0.09, 0.002], [0.1, -0.0025], [0.13, -0.0065], [0.16, -0.0095], [0.1735, -0.0105]];

// The line that goes round the hat: that, and all of it back again from within. at(u): a point at a share u of its
// length, how far from the axis, how high, and how far along; ends[i]: the share at which the i-th point of the profile
// is.
function outline() {
  const profile = [...LINE, ...[...LINE].reverse().map(([r, y], i) => [Math.max(0.00001, r - (i ? 0.0022 : 0.0006)), y - (i > 6 ? 0.0022 : i > 4 ? 0 : 0.003)])];
  const lengths = profile.reduce((sum, p, i) => [...sum, i ? sum[i - 1] + Math.hypot(p[0] - profile[i - 1][0], p[1] - profile[i - 1][1]) : 0], []);
  const whole = lengths[lengths.length - 1];

  return {
    ends: lengths.map(length => length / whole),
    at(u) {
      const d = u * whole;
      let i = 0;

      while (i < profile.length - 2 && lengths[i + 1] < d) {
        i += 1;
      }

      const t = (d - lengths[i]) / (lengths[i + 1] - lengths[i]);
      const [a, b, c, e] = [-1, 0, 1, 2].map(k => profile[Math.min(profile.length - 1, Math.max(0, i + k))]);

    // (Straight round its edge, where the outside turns into the inside.)
      return i >= LINE.length - 2 && i <= LINE.length ? [b[0] + (c[0] - b[0]) * t, b[1] + (c[1] - b[1]) * t, d]
        : [...[0, 1].map(k => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - e[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + e[k]) * t * t * t)), d];
    },
  };
}

// Where a point r from the axis and y high is, at an angle a round the hat (from the front).
function placed(r, y, a) {
  const [x, z] = [Math.sin(a), Math.cos(a)];
  const brim = ease(0.09, 0.17, r);
  // The crease along the top, the pinches in front, and straw that has been sat on. (It is as oval as his head.)
  const crease = ease(0.03, 0.09, y) * (0.02 * Math.exp(-(((x * r) / 0.02) ** 2)) * ease(0.075, 0.03, Math.abs(z * r + 0.01)));
  const pinch = 1 - 0.11 * ease(0.03, 0.095, y) * Math.exp(-((((a > Math.PI ? TAU - a : a) - 0.62) / 0.33) ** 2));
  const wave = 0.004 * brim * noise(x * 2.2 + 5, z * 2.2, 3);
  const oval = Math.min(1, r / 0.06);
  const px = x * (r * pinch - 0.0095 * oval);
  const pz = z * (r * pinch + 0.0145 * oval) - 0.0015 * oval;
  const py = y - crease + brim * (0.02 * x * x - 0.012 * z * z * (z > 0 ? 1.25 : 0.7)) + wave;

  return [HAT[0] + px, HAT[1] + py * Math.cos(TILT) - pz * Math.sin(TILT), HAT[2] + py * Math.sin(TILT) + pz * Math.cos(TILT)];
}

export function hat() {
  const { at, ends } = outline();

  return loft(136, 60, (u, v) => placed(...at(u).slice(0, 2), v * TAU), [3, 4], (u, v) => {
    const [r, y, d] = at(u);

    return [d, v, r, u <= ends[LINE.length - 1] + 0.001 ? 0 : y > -0.001 && r < 0.092 ? 2 : 1];
  });
}

// The ribbon round the crown, a little off it, its two edges turned in against the straw.
export function ribbon() {
  const { at, ends } = outline();
  // How far the crown's side is from the axis at a height.
  const side = y => {
    let [low, high] = [ends[4], ends[8]];

    for (let i = 0; i < 20; i++) {
      const u = (low + high) / 2;

      if (at(u)[1] > y) {
        low = u;
      } else {
        high = u;
      }
    }

    return at(low)[0];
  };

  const across = u => clamp((u * 8 - 1) / 6);

  return loft(8, 72, (u, v) => {
    const t = across(u);
    const y = 0.0095 + 0.027 * t;

    return placed(side(y) + (u === 0 || u === 1 ? -0.0008 : t === 0 || t === 1 ? 0.0012 : 0.0024), y, v * TAU);
  }, [3, 5], (u, v) => [across(u), v, 1, 0]);
}
