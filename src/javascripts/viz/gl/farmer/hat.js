// The farmer's straw hat and its ribbon.
import { ease } from '../clay';
import { noise } from '../sculpt';
import { loft } from '../shapes';

const TAU = 2 * Math.PI;

// A straw hat, one surface from the middle of its crown down its side, out along the brim, round its edge and back beneath
// it: oval, as a head is, with a crease along its top and a pinch on each side in front, the brim higher at the sides than in
// front and behind. Its skin: how far from the middle of the crown along the straw (metres), how far round (of 0 to 1),
// how far from the axis, and whether it is the inside.
const HAT = [0, 1.712, -0.014];
const TILT = -0.1;

export function hat() {
  // The profile: how far from the axis, how high, for the crown's top, its shoulder, its side, the brim.
  const line = [[0.0005, 0.106], [0.03, 0.1085], [0.055, 0.107], [0.0715, 0.0985], [0.079, 0.083], [0.0835, 0.05], [0.0865, 0.012], [0.09, 0.002], [0.1, -0.0025], [0.13, -0.0065], [0.16, -0.0095], [0.1735, -0.0105]];
  const back = line.slice(4).reverse().map(([r, y], i, list) => [r - (i ? 0.0022 : 0.0006), y - (i > list.length - 4 ? 0 : 0.003)]);
  const profile = [...line, ...back];
  const lengths = profile.reduce((sum, p, i) => [...sum, i ? sum[i - 1] + Math.hypot(p[0] - profile[i - 1][0], p[1] - profile[i - 1][1]) : 0], []);
  const whole = lengths[lengths.length - 1];
  const on = u => {
    const d = u * whole;
    let i = 0;

    while (i < profile.length - 2 && lengths[i + 1] < d) {
      i += 1;
    }

    const t = (d - lengths[i]) / (lengths[i + 1] - lengths[i]);
    const [a, b, c, e] = [-1, 0, 1, 2].map(k => profile[Math.min(profile.length - 1, Math.max(0, i + k))]);

    // (Straight round its edge, where the outside turns into the inside.)
    return i >= line.length - 2 && i <= line.length ? [b[0] + (c[0] - b[0]) * t, b[1] + (c[1] - b[1]) * t, d]
      : [...[0, 1].map(k => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - e[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + e[k]) * t * t * t)), d];
  };

  return loft(116, 60, (u, v) => {
    const [r, y] = on(u);
    const a = v * TAU;
    const [x, z] = [Math.sin(a), Math.cos(a)];
    const brim = ease(0.09, 0.17, r);
    const crown = ease(0.03, 0.09, y);
    // The crease along the top, the pinches in front, and straw that has been sat on.
    const crease = crown * (0.02 * Math.exp(-(((x * r) / 0.02) ** 2)) * ease(0.075, 0.03, Math.abs(z * r + 0.01)));
    const pinch = 1 - 0.11 * ease(0.03, 0.095, y) * Math.exp(-((((a > Math.PI ? TAU - a : a) - 0.62) / 0.33) ** 2));
    const wave = 0.004 * brim * noise(x * 2.2 + 5, z * 2.2, 3);
    const px = x * r * pinch * 0.985;
    const pz = z * (r * pinch + 0.0195 * Math.min(1, r / 0.06));
    const py = y - crease + brim * (0.02 * x * x - 0.012 * z * z * (z > 0 ? 1.25 : 0.7)) + wave;

    return [HAT[0] + px, HAT[1] + py * Math.cos(TILT) - pz * Math.sin(TILT), HAT[2] + py * Math.sin(TILT) + pz * Math.cos(TILT)];
  }, [3, 4], (u, v) => {
    const [r, y, d] = on(u);

    return [d, v, r, u > (lengths[line.length - 1] + 0.001) / whole ? 1 : 0];
  });
}

// The ribbon round the crown.
export function ribbon() {
  return loft(6, 72, (u, v) => {
    const a = v * TAU;
    const y = 0.004 + 0.027 * u;
    const r = 0.0868 - 0.0033 * u + (u === 0 || u === 1 ? 0.0004 : 0.002);
    const pinch = 1 - 0.11 * ease(0.03, 0.095, y) * Math.exp(-((((a > Math.PI ? TAU - a : a) - 0.62) / 0.33) ** 2));
    const [px, pz] = [Math.sin(a) * r * pinch * 0.985, Math.cos(a) * r * pinch + 0.0195];

    return [HAT[0] + px, HAT[1] + y * Math.cos(TILT) - pz * Math.sin(TILT), HAT[2] + y * Math.sin(TILT) + pz * Math.cos(TILT)];
  }, [3, 5], (u, v) => [u, v, 1, 0]);
}
