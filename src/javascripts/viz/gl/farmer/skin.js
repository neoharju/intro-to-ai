// How the farmer's surfaces look, point by point (GLSL; see `skin` in figures.js).
import { MIRRORS, cornea } from '../skins';
import { ARM, EYE, EYES, OUT, SHOULDER } from './bones';

const vec = p => `vec3(${p.map(v => v.toFixed(4)).join(', ')})`;

export const SKIN = `${MIRRORS}${cornea(EYE.axis(1), EYE.slant, 0.83, 0.475)}
const vec3 EYES = ${vec(EYES)};
const vec3 ARM = ${vec(ARM)};
const vec3 OUT = ${vec(OUT)};
const vec3 SHOULDER = ${vec(SHOULDER)};
const vec3 STITCH = vec3(0.62, 0.27, 0.075);
vec3 flesh = vec3(0.0);

// A line of a wrinkle, drawn as a groove: how deep it is at a distance d from it, w wide.
float groove(float d, float w) {
  return exp(-(d * d) / (w * w));
}

// A fold of the skin: a broad dip with a fine line at the bottom of it.
float fold(float d) {
  return 0.6 * groove(d, 0.0026) + 0.5 * groove(d, 0.0006);
}

// The fine creases of cloth and leather that has been worn for years: the ridges of a noise, in two sizes.
float creases(vec3 q, float scale) {
  float a = 1.0 - abs(2.0 * noise3(q * scale + 0.7 * noise3(q * scale * 0.45)) - 1.0);
  float b = 1.0 - abs(2.0 * noise3(q * scale * 2.7 + 3.0) - 1.0);

  return pow(a, 5.0) + 0.45 * pow(b, 4.0);
}

// A stripe of half-width w about c in a pattern that repeats from 0 to 1.
float stripe(float x, float c, float w, float soft) {
  return smoothstep(w + soft, w - soft, abs(x - c));
}

// One set of threads of the tartan, across the cloth at at metres: broad dark bands, fine dark and pale lines.
vec3 threads(float at, vec3 ground, float soft) {
  float s = fract(at / 0.066);
  vec3 dark = vec3(0.028, 0.024, 0.03);
  vec3 c = mix(ground, dark, 0.94 * stripe(s, 0.24, 0.17, soft));

  c = mix(c, vec3(0.62, 0.4, 0.2), 0.8 * stripe(s, 0.24, 0.016, soft));
  c = mix(c, dark, 0.8 * stripe(s, 0.6, 0.02, soft));
  return mix(c, dark, 0.8 * stripe(s, 0.86, 0.02, soft));
}

// A row of stitches along a line: d how far from the line, along how far down it (metres), w the row's distance from it.
float stitches(float d, float along, float w, float pixel) {
  float near = 1.0 - smoothstep(0.0006, 0.0016, pixel);

  return near * smoothstep(0.0009, 0.0003, abs(d - w)) * smoothstep(0.42, 0.3, abs(fract(along / 0.0042) - 0.5));
}

void dress(inout vec3 n, inout vec4 colour, inout vec4 surface, inout vec2 detailed, inout float relief, inout float ao) {
  float pixel = length(fwidth(vLocal));
  float edge = 1.0 - max(dot(n, normalize(uCamera.xyz - vWorld)), 0.0);

  if (vMaterial == 0 || vMaterial == 10 || vMaterial == 11 || vMaterial == 12 || vMaterial == 13) {
    colour = uColor[vMaterial];
    surface = uSurface[vMaterial];

    // Pores and fine creases, blotches where the blood shows through, and freckles.
    vec3 q = vLocal;
    float pores = fading(q * 1700.0, pixel * 1700.0, 0.15, 0.5);
    float grain = fading(q * 700.0, pixel * 700.0, 0.15, 0.5);
    float blotch = noise3(q * 55.0) * 0.55 + noise3(q * 150.0 + 7.0) * 0.45;
    float spots = smoothstep(0.4, 0.7, noise3(q * 40.0 + 1.0));
    float lines = 0.0;
    float shut = 0.0;
    float behind = 1.0;
    vec2 rough = vec2(0.6, 1.0);

    if (spots > 0.0) {
      spots *= smoothstep(0.7, 0.95, noise3(q * 330.0 + 3.0));
    }

    if (vMaterial == 13) {
      pores = noise3(q * vec3(500.0, 60.0, 500.0));
    } else if (q.y < 1.25) {
      // His hands: the skin folded over each joint (see folds in body.js), and dry, in small lozenges, all over.
      if (pixel < 0.0018) {
        if (vFlow.y > 0.0) {
          float past = vFlow.x + 0.0026 * (noise3(q * 260.0) - 0.5);

          for (int i = -1; i < 2; i++) {
            lines += (0.75 - 0.3 * abs(float(i))) * groove(past - 0.0026 * float(i), 0.0006) * (0.4 + 0.9 * noise3(q * 300.0 + float(i) * 5.0));
          }

          lines *= vFlow.y;
        }

        lines += 0.22 * creases(q, 210.0);
        lines *= 1.0 - smoothstep(0.0006, 0.0018, pixel);
      }

      float aged = smoothstep(0.35, 0.6, noise3(q * 30.0));

      if (aged > 0.0) {
        spots = max(spots, 0.8 * smoothstep(0.62, 0.85, noise3(q * 210.0 + 9.0)) * aged);
      }
    }

    if (q.y > 1.25) {
      // On his face and his neck the skin is finer; its pores show on the nose and beside it, where it is also oilier.
      vec3 f = vec3(abs(q.x), q.yz - EYES.yz);
      float middle = smoothstep(0.034, 0.01, f.x) * step(0.06, f.z);

      // (Under his hat it mirrors no sky, and no sun gets to it. And no light from behind him gets to what faces the
      // middle of his face, the cheeks beside the nose, nor to what is under the nose.)
      sheltered = smoothstep(0.045, 0.02, f.y);
      vec3 facing = normalize(vFacing);

      behind = 1.0 - smoothstep(0.03, 0.05, f.z) * max(smoothstep(-0.05, 0.25, -sign(q.x) * facing.x) * smoothstep(0.004, 0.012, f.x), smoothstep(0.3, 0.7, -facing.y));
      rough = vec2(-0.12 - 0.2 * middle, 0.16);
      colour.a *= 1.0 - 0.16 * middle;

      if (vMaterial != 12 && f.z > 0.03) {
        // (Where his lips meet.)
        shut = groove(f.y + 0.0672 + 0.0008 * groove(f.x, 0.004) + 0.0016 * smoothstep(0.013, 0.026, f.x), 0.0006) * smoothstep(0.0285, 0.024, f.x) * step(0.07, f.z);

        // The folds of his age, soft and broken: across the forehead, between the brows, from the corners of the eyes,
        // beneath them. (From the corner of the eye the face turns back to the temple.)
        if (pixel < 0.0026) {
          float side = 0.4 * (f.x - 0.0455) + 0.92 * (0.0695 - f.z);
          float r = length(vec2(side, f.y));
          float a = atan(f.y, side);

          for (int i = 0; i < 3; i++) {
            float k = float(i);

            if (f.y > 0.0 && f.x < 0.056) {
              float at = 0.0325 + 0.0088 * k + 0.003 * sin(min(f.x, 0.05) * 52.0) + 0.0034 * (noise3(vec3(q.x * 55.0, k * 5.0, 1.0)) - 0.5);

              lines += (0.18 + 0.42 * noise3(vec3(q.x * 60.0, k * 9.0, 2.0))) * fold(f.y - at) * smoothstep(0.056, 0.024, f.x);
            }

            if (side >= 0.0 && r > 0.003 && r < 0.024) {
              lines += 0.3 * groove((a + 0.62 - 0.5 * k - 7.0 * r * (noise3(vec3(k * 7.0, r * 90.0, 1.0)) - 0.5)) * r, 0.0009) * smoothstep(0.003, 0.009, r) * smoothstep(0.024, 0.01, r);
            }
          }

          lines += 0.5 * fold(f.x - 0.0072 - 0.1 * (f.y - 0.02)) * smoothstep(0.008, 0.016, f.y) * smoothstep(0.034, 0.022, f.y);
          lines += 0.3 * fold(f.y + 0.0088 + 7.0 * (f.x - 0.034) * (f.x - 0.034)) * smoothstep(0.016, 0.024, f.x) * smoothstep(0.05, 0.042, f.x);
          lines += 0.34 * fold(f.y + 0.0142 - 9.0 * (f.x - 0.034) * (f.x - 0.034)) * smoothstep(0.014, 0.02, f.x) * smoothstep(0.05, 0.036, f.x);
          lines *= 0.75 * (1.0 - smoothstep(0.0009, 0.0026, pixel));
        }
      }
    }

    colour.rgb *= vSkin.rgb * mix(vec3(0.94, 0.83, 0.81), vec3(1.06, 1.14, 1.14), blotch) * (0.9 + 0.12 * grain + 0.06 * pores) * (1.0 - vec3(0.1, 0.18, 0.22) * spots) * (1.0 - vec3(0.16, 0.24, 0.25) * min(1.0, lines)) * (1.0 - vec3(0.72, 0.82, 0.82) * shut);
    colour.a = mix(colour.a, 0.3, vSkin.w) * (0.86 + 0.3 * grain);
    detailed.x = pores * rough.x + grain * rough.y - 1.3 * lines - 1.6 * shut;
    relief = 0.0003;
    flesh = colour.rgb;
    // (Skin is covered with down: seen at a slant it does not mirror what lies behind it, as glass would.)
    // Nor do its folds mirror the sky.
    open = smoothstep(0.35, 0.85, dot(vSkin.rgb, vec3(0.3, 0.45, 0.25))) * (1.0 - 0.8 * min(1.0, lines + shut)) * sheltered * behind;
    mirrored = (1.0 - 0.85 * smoothstep(0.35, 0.95, edge)) * open;
  } else if (vMaterial == 1) {
    // Flannel: a tartan, whose colour lies in its threads, half of them running round him and half down; the sleeves are cut
    // on their own. Its nap, brushed up, blurs it, and it is a little worn on its folds.
    vec3 q = vSkin.xyz;
    vec3 a = vec3(abs(q.x), q.yz) - SHOULDER;
    float down = dot(a, ARM);
    float sleeve = abs(q.x) - 0.172 + 0.14 * (q.y - 1.36);
    // (Over the shoulder the sleeve is flatter: its threads run on, and do not meet in a point.)
    vec2 t = sleeve > 0.0 ? vec2(atan(a.z, dot(a, OUT) + 0.07 * smoothstep(0.07, -0.05, down)) * 0.058 + 0.013, down) : vec2(atan(q.x, q.z + 0.012) * 0.165 + 0.0165, q.y);
    // (The collar is cut across, and the cuffs show the other side of the sleeve.)
    float collar = step(vFlow.z, 0.9);
    float cuff = (1.0 - collar) * step(0.216, down) * step(0.0, sleeve);
    float edge = min(vFlow.y, vFlow.z);
    float fuzz = noise3(q * 900.0);
    float soft = max(pixel * 9.0, 0.02);

    t = mix(t, vec2(atan(q.x, q.z + 0.04) * 0.09 + 0.02, vFlow.z + 0.012), collar);
    t.y = mix(t.y, 0.0085 - t.y, cuff);

    t += 0.0012 * (vec2(fuzz, noise3(q * 900.0 + 5.0)) - 0.5);

    vec3 warp = threads(t.x, uColor[1].rgb, soft);
    vec3 weft = threads(t.y, uColor[1].rgb, soft);
    // (Each thread over two and under two: from close by one sees them one by one.)
    float twill = smoothstep(0.35, 0.65, abs(fract((t.x + t.y) / 0.0016) - 0.5) * 2.0);
    float near = 1.0 - smoothstep(0.00025, 0.0007, pixel);
    // (What stands up less wide than two pixels is only a glitter to them.)
    float nap = 1.0 - smoothstep(0.0002, 0.00085, pixel);

    colour.rgb = mix(warp, weft, mix(0.5, twill, near * 0.8));

    // (Its seams: at the shoulder, along the collar's edge, and the band down the front that has the buttons.)
    float seam = groove(sleeve, 0.0016) * (1.0 - collar) + groove(edge - 0.006, 0.0008) + 0.8 * groove(q.x - 0.0165, 0.001) * step(0.0, q.z) * step(q.y, 1.41) * (1.0 - collar);
    float lint = noise3(q * 60.0) * 0.6 + noise3(q * 190.0) * 0.4;

    colour.rgb *= (0.72 + 0.5 * lint) * (1.0 + 30.0 * clamp(vFlow.x, -0.006, 0.008)) * (1.0 - 0.45 * min(seam, 1.0));
    colour.rgb = mix(colour.rgb, vec3(dot(colour.rgb, vec3(0.3, 0.55, 0.15))) + 0.02, 0.12 + 0.1 * fuzz);
    ao = vSkin.w;
    colour.rgb *= mix(0.5, 1.0, vSkin.w);
    mirrored = 0.35;
    detailed.x = fuzz * 0.6 * nap + twill * near * 0.5 + 0.5 * creases(q, 24.0) - 1.4 * seam * mix(0.2, 1.0, nap);
    relief = 0.0011;
  } else if (vMaterial == 2) {
    // Denim: a twill, its blue warp worn off to the white within wherever it stands out: on folds, on the knees and the
    // thighs, along the edges and the seams; dark where it lies deep. It is dusty at the knees and at the hems.
    vec3 q = vSkin.xyz;
    float edge = min(vFlow.y, vFlow.z);
    // (The trousers; the rest is what is sewn on: the bib, the straps, the pockets.)
    float cut = step(0.9, vFlow.z);
    float leg = cut * step(q.y, 0.86);
    float side = abs(q.x) - 0.104;
    float round = atan(q.x, q.z) * 0.16;
    // The seams, and the rows of stitches beside them: down the outside and the inside of the legs, up the middle, round the
    // waist and the hems; along the edges of what is sewn on.
    float outer = q.z - 0.004 * (1.0 - leg);
    float middle = step(0.84, q.y) * step(q.y, 1.05);
    float low = step(q.y, 0.5);
    float seams = cut * (groove(outer, 0.0024) * step(q.y, 1.05) + groove(q.x, 0.0024) * middle) + (1.0 - cut) * 0.5 * groove(edge - 0.0065, 0.0035)
      + cut * mix(groove(q.y - 1.055, 0.004), groove(edge - 0.0145, 0.003), low);
    float rows = 0.0;

    if (pixel < 0.0016) {
      rows = cut * step(q.y, 1.04) * (stitches(outer * sign(side), q.y, 0.0045, pixel) + stitches(outer * sign(side), q.y, 0.0105, pixel))
        + cut * middle * stitches(abs(q.x), q.y, 0.004, pixel)
        + cut * (1.0 - low) * (stitches(q.y, round, 1.052, pixel) + stitches(q.y, round, 1.058, pixel)) + cut * low * stitches(edge, atan(q.z, side) * 0.08, 0.0125, pixel);

      if (cut < 0.5) {
        float run = vFlow.y < vFlow.z ? vFlow.z : vFlow.y;

        rows += stitches(edge, run, 0.0035, pixel) + stitches(edge, run, 0.0095, pixel);
      }
    }

    float cloudy = noise3(q * 11.0) * 0.6 + noise3(q * 37.0) * 0.4;
    float slub = fading(vec3(q.x * 700.0, q.y * 60.0, q.z * 700.0), pixel, 0.0006, 0.002);
    float knee = exp(-pow((q.y - 0.51) / 0.1, 2.0)) * smoothstep(0.0, 0.07, q.z);
    float thigh = exp(-pow((q.y - 0.75) / 0.14, 2.0)) * smoothstep(0.02, 0.09, q.z) * smoothstep(0.95, 0.85, q.y);
    float seat = exp(-pow((q.y - 0.9) / 0.09, 2.0)) * smoothstep(-0.06, -0.12, q.z);
    float beside = 0.2 * cut * groove(outer - 0.0075, 0.004);

    if (beside > 0.0) {
      beside *= noise3(vec3(1.0, q.y * 160.0, 1.0));
    }

    float worn = 0.3 + 0.28 * knee + 0.22 * thigh + 0.16 * seat + 0.34 * (cloudy - 0.5) + 60.0 * clamp(vFlow.x, -0.005, 0.007) + 0.26 * smoothstep(0.0045, 0.0, edge) * cloudy + 0.12 * (slub - 0.5)
      + beside;

    colour.rgb = exp(mix(log(vec3(0.034, 0.046, 0.08)), log(vec3(0.33, 0.42, 0.55)), clamp(worn, 0.0, 1.0))) * uColor[2].rgb;

    float twill = abs(fract((q.x + q.z + q.y * 1.7) / 0.0011) - 0.5) * 2.0;
    float near = 1.0 - smoothstep(0.0001, 0.00028, pixel);

    colour.rgb *= mix(1.0, 0.7 + 0.6 * twill, near) * (1.0 - 0.4 * min(seams, 1.0));
    colour.rgb = mix(colour.rgb, STITCH * (0.7 + 0.5 * cloudy), min(rows, 1.0) * 0.85);

    float dust = 0.55 * knee + 0.6 * smoothstep(0.17, 0.04, q.y) * cut;

    if (dust > 1e-6) {
      dust *= smoothstep(0.35, 0.75, noise3(q * 23.0) * 0.6 + noise3(q * 90.0) * 0.4);
      colour.rgb = mix(colour.rgb, vec3(0.2, 0.145, 0.095), dust * 0.6);
    }

    ao = vSkin.w;
    colour.rgb *= mix(0.55, 1.0, vSkin.w);
    mirrored = 0.4;
    detailed.x = twill * near * 0.4 + slub * 0.5 + 0.35 * creases(q, 13.0) - 2.0 * seams + 0.8 * rows;
    relief = 0.0011;
  } else if (vMaterial == 6 || vMaterial == 7) {
    // Boots: oiled leather, scuffed pale on the toes and the heels, creased across where the foot bends, muddy at the welt;
    // the sole of black rubber, ribbed along its side.
    vec3 q = vSkin.xyz;
    float grain = noise3(q * 420.0) * 0.6 + noise3(q * 1100.0) * 0.4;
    float mud = 0.0;

    if (q.y < 0.056) {
      mud = smoothstep(0.045, 0.012, q.y + 0.02 * (noise3(q * 70.0) - 0.5)) * (0.25 + 0.55 * smoothstep(0.3, 0.7, noise3(q * 45.0) * 0.5 + noise3(q * 210.0) * 0.5));
    }

    if (vMaterial == 6) {
      // (Creased across, where the foot bends.)
      float bend = 0.0;

      if (q.z > 0.035 && q.z < 0.105) {
        float wave = q.z * 88.0 + 0.8 * noise3(q * 48.0) + 2.4 * noise3(q * 17.0);

        bend = pow(1.0 - abs(2.0 * fract(wave) - 1.0), 5.0) * smoothstep(0.035, 0.06, q.z) * smoothstep(0.105, 0.085, q.z) * noise3(q * 60.0 + 4.0) * 1.4;
      }

      float scuff = smoothstep(0.45, 0.8, noise3(q * 60.0) * 0.5 + noise3(q * vec3(210.0, 330.0, 210.0)) * 0.5) * (smoothstep(0.1, 0.16, q.z) + 0.8 * smoothstep(-0.04, -0.075, q.z) + 0.25);
      float cap = groove(q.z - 0.105 + 2.2 * (abs(q.x) - 0.115) * (abs(q.x) - 0.115), 0.0012);

      colour.rgb *= (0.7 + 0.5 * noise3(q * 26.0)) * (0.85 + 0.3 * grain) * (1.0 - 0.4 * bend) * (1.0 - 0.55 * cap);
      colour.rgb = mix(colour.rgb, vec3(0.33, 0.19, 0.1), 0.6 * scuff);
      colour.a = mix(colour.a, 0.75, scuff);
      detailed.x = grain * 0.5 - 2.4 * bend - 2.0 * cap;
      relief = 0.0009;
    } else {
      float ribs = step(0.004, q.y) * step(q.y, 0.015) * sin((q.x + q.z) * 900.0) * (1.0 - smoothstep(0.0008, 0.0025, pixel));

      colour.rgb *= 0.8 + 0.4 * grain + 0.3 * ribs;
      detailed.x = ribs + grain * 0.4;
      relief = 0.0006;
    }

    colour.rgb = mix(colour.rgb, vec3(0.24, 0.165, 0.1), 0.75 * mud);
    colour.a = mix(colour.a, 0.9, mud);
    ao = vSkin.w;
    colour.rgb *= mix(0.5, 1.0, vSkin.w);
  } else if (vMaterial == 8 || vMaterial == 15) {
    colour.rgb *= 0.75 + 0.4 * noise3(vSkin.xyz * 380.0);
    colour.a *= 0.8 + 0.5 * noise3(vSkin.xyz * 700.0);
    ao = vSkin.w;
  } else if (vMaterial == 9 || vMaterial == 14) {
    vec3 q = vSkin.xyz;
    float knit = vMaterial == 9 ? sin(q.x * 4200.0) : sin((q.x + q.y + q.z) * 2600.0);
    float near = 1.0 - smoothstep(0.0003, 0.0009, pixel);

    colour.rgb *= (0.92 + 0.1 * knit * near) * (0.86 + 0.26 * noise3(q * 90.0)) * mix(0.5, 1.0, vSkin.w);
    detailed.x = knit * near;
    relief = 0.0003;
    ao = vSkin.w;
  } else if (vMaterial == 3) {
    // The eye: the white, with its veins and in the shade of the lids; the iris behind the cornea, its fibres running to the
    // pupil, dark at its rim, and brighter where the light comes through the cornea to its lower half.
    vec2 e = irisAt(normalize(uCamera.xyz - vWorld));
    float r = length(e);
    float a = atan(e.y, e.x);
    float fibres = noise3(vec3(cos(a) * 9.0, sin(a) * 9.0, r * 5.0)) * 0.55 + noise3(vec3(cos(a) * 24.0, sin(a) * 24.0, r * 9.0)) * 0.45;
    vec3 iris = mix(vec3(0.03, 0.045, 0.052), vec3(0.15, 0.185, 0.185), fibres) * mix(vec3(1.0), vec3(1.4, 1.0, 0.6), smoothstep(0.32, 0.17, r));

    iris *= mix(1.4, 0.35, smoothstep(-0.3, 0.33, e.y)) * (1.0 - 0.85 * smoothstep(0.35, 0.455, r)) * smoothstep(0.14, 0.175, r);

    e = vSkin.xy;

    float veins = smoothstep(0.7, 0.85, noise3(vec3(e * 7.0, 3.0) + noise3(vec3(e * 16.0, 1.0)))) * smoothstep(0.55, 0.95, abs(e.x));
    vec3 white = mix(vec3(0.52, 0.45, 0.4), vec3(0.5, 0.25, 0.2), 0.6 * smoothstep(0.7, 1.15, abs(e.x)) + 0.3 * veins);

    white *= (1.0 - 0.7 * smoothstep(-0.05, 0.4, e.y)) * (1.0 - 0.4 * smoothstep(0.45, 1.1, abs(e.x)));
    colour.rgb *= mix(iris, white, smoothstep(0.45, 0.495, length(e)));
  } else if (vMaterial == 4) {
    // Straw, plaited into a braid and sewn round and round: each round lies over the next, its straws crossing at a slant.
    float row = vSkin.x / 0.0075;
    float across = fract(row);
    float at = vSkin.y * 6.2832 * vSkin.z / 0.0042 + floor(row) * 0.37;
    float plait = at + abs(across - 0.5) * 2.2;
    float near = 1.0 - smoothstep(0.0006, 0.0022, pixel);
    float straw = 0.5 + 0.5 * cos(6.2832 * plait);
    vec2 cell = vec2(floor(plait), floor(row) * 2.0 + step(0.5, across));
    float own = hash13(vec3(cell, 1.0));
    float edge = smoothstep(0.0, 0.16, across) * (1.0 - 0.6 * smoothstep(0.86, 1.0, across));
    float old = noise3(vLocal * 24.0) * 0.6 + noise3(vLocal * 90.0) * 0.4;

    colour.rgb *= mix(1.0, (0.62 + 0.38 * straw) * (0.72 + 0.56 * own) * (0.45 + 0.55 * edge) * 1.22, near) * mix(vec3(0.72, 0.62, 0.5), vec3(1.12, 1.1, 1.06), old);
    // (Beneath the brim in his shade; within the crown nearly dark, with a band of leather where it lies on his head.)
    float within = smoothstep(1.4, 1.6, vSkin.w);

    colour.rgb *= mix(vec3(1.0), vec3(0.6, 0.5, 0.4), 0.45 * min(vSkin.w, 1.0));

    if (within > 0.0) {
      colour.rgb = mix(colour.rgb, vec3(0.13, 0.066, 0.034) * (0.75 + 0.5 * noise3(vLocal * 400.0)), within);
    }

    ao *= 1.0 - 0.6 * within;
    detailed.x = (straw * 0.5 + edge * 1.6) * near * (1.0 - within);
    relief = 0.0007;
  } else if (vMaterial == 5) {
    float ribs = sin(vSkin.y * 6.2832 * 0.086 / 0.0011);
    float near = 1.0 - smoothstep(0.0002, 0.0006, pixel);

    colour.rgb *= (0.9 + 0.12 * ribs * near) * (0.8 + 0.4 * noise3(vLocal * vec3(60.0, 160.0, 60.0))) * (vSkin.x < 0.1 || vSkin.x > 0.9 ? 0.75 : 1.0);
    detailed.x = ribs * near;
    relief = 0.0002;
  }
}

vec3 finish(vec3 n, vec3 v, float shadow) {
  if (vMaterial == 0 || vMaterial == 10 || vMaterial == 11 || vMaterial == 12 || vMaterial == 13) {
    // Light that goes into the skin comes out again beside where it went in, the red the furthest: past the edge of the
    // shade the skin glows red. (It gets no further than some millimetres: round a nose, a finger or an ear that is a long way,
    // round a neck next to nothing. So it goes by how sharply the skin is curved.)
    float l = dot(n, uLightDir.xyz);
    float curved = length(fwidth(normalize(vNormal))) / max(length(fwidth(vLocal)), 1e-6);
    vec3 wrap = clamp(curved * vec3(0.0075, 0.004, 0.003), vec3(0.25), vec3(0.6, 0.32, 0.26));
    vec3 round = max((l + wrap) / (1.0 + wrap), 0.0) / (1.0 + wrap) - max((l + 0.25) / 1.25, 0.0) / 1.25;
    vec3 light = flesh / PI * uLightColor.rgb * uLightDir.w * mix(0.1, 1.0, shadow) * max(round, vec3(0.0)) * vec3(1.0, 0.7, 0.6);

    if (vMaterial == 12) {
      // (An ear lets the light through.)
      light += flesh * vec3(1.0, 0.34, 0.22) / PI * uLightColor.rgb * uLightDir.w * max(-l, 0.0) * 0.35;
    }

    if (vSkin.w > 0.01) {
      vec4 m = mirrors(n, v, 0.0);

      light += vSkin.w * (irradiance(vec3(0.0, 1.0, 0.0)) / PI * m.x * (0.004 + 0.05 * m.w) + vec3(0.03 * m.y + 0.02 * m.z));
    }

    return light;
  }

  if (vMaterial == 3) {
    // (Smaller lights than in the eyes of the animals: his are smaller, and seen from nearer.)
    vec4 m = mirrors(n, v, 1.0);

    m.yz *= m.yz;

    vec3 sky = irradiance(vec3(0.0, 1.0, 0.0)) / PI * vec3(0.75, 0.95, 1.3);

    m.x *= 1.0 - 0.85 * smoothstep(0.05, 0.35, vSkin.y);
    return sky * m.x * (0.02 + 0.6 * m.w) + vec3(1.0, 0.98, 0.95) * (m.y * 1.6 + m.z * 1.3);
  }

  return vec3(0.0);
}
`;
