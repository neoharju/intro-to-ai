// Hair, for a coat that is longer than shells of fur can draw (figures.js): some tens of thousands of curved strips
// that grow on a figure's skin and move with its bones, drawn in one instanced call. Each strip is a wisp of nine
// hairs, cut out of it with alpha to coverage: every hair has a length of its own, thins to its tip, and all of them
// draw together towards the wisp's. The strip rises off the skin, lies down along the way the hair flows, hangs a
// little, and turns its face to the reader about its own length, so that it never shows its edge.
//
// A coat has two layers, as an animal's has: the undercoat, short, dense and dim, and over it the guard hairs, longer
// and banded: of the coat's mean colour at the root, pale along the middle and dark at the tip. Where on its length a
// wisp turns dark differs from one to the next, from nowhere to nearly all of it: so a wolf's back is dashed with black.
// Guard hairs gather into locks, long and narrow, whose wisps lean to a common tip, share a tone and a turn, and lie
// lower and dimmer the further they are from the lock's middle: the dark gaps between locks are the depth of the coat.
// From further away a wisp has fewer and thicker hairs, so that they are never finer than the screen can show, and the
// smaller the figure is there, the fewer and the wider the wisps that are drawn.
//
// How a coat looks is one function of the place on the skin, its style: style(point, normal, bone, material), all at
// rest, returns null where nothing grows, or { density (wisps there compared with elsewhere), under (the share of them
// that is undercoat), length, width, lift (how far it stands off the skin, of its length), hang, stray (how far locks
// turn from the flow), clump (how strongly they gather), flow (the way it lies, a unit vector along the skin), light and
// dark (the linear colours of its palest and darkest hair), mean (where between them the coat is, on average, in steps of
// brightness), plain (whether each hair is of one colour from its root to its tip), deep (how dark the depth is), skin (the
// colour beneath, and a fourth number for the skin's own shader) }. dye() gives a mesh what lies beneath; groom() plants
// the wisps. A mesh that brings how open its vertices are to the light (`open`, occlusion.js) has a coat that is shaded in
// its creases.
import { RIG } from './figures';
import { createBuffer, createMesh, drawMesh } from './gpu';
import { bounced } from './occlusion';

const SEGMENTS = 4;
const FLOATS = 24;

const VERTEX = `
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aRoot;
layout(location = 4) in vec4 aSkin;
layout(location = 5) in vec4 aFlow;
layout(location = 6) in vec4 aLight;
layout(location = 7) in vec4 aDark;
layout(location = 8) in vec4 aHang;
${RIG}
out vec3 vWorld;
out vec3 vNormal;
out vec3 vRun;
out vec3 vAcross;
out vec2 vAt;
flat out vec3 vLight;
flat out vec3 vDark;
flat out vec4 vSeed;
uniform float uWide;

void main() {
  float t = aPosition.y;
  float along = aRoot.w;
  vec3 n = aSkin.xyz;
  vec3 aside = cross(n, aFlow.xyz);
  // The line it follows, and the way it runs.
  vec3 p = aRoot.xyz + along * (aFlow.xyz * t + n * aHang.x * t * (1.0 - 0.4 * t) + aside * aHang.z * t * t);
  vec3 run = aFlow.xyz + n * aHang.x * (1.0 - 0.8 * t) + aside * aHang.z * 2.0 * t;

  p.y -= along * aHang.y * t * t;
  run.y -= aHang.y * 2.0 * t;

  int bones = int(aLight.w + 0.5);
  int first = bones & 15;
  int second = bones >> 4;

  p = mix(bone(first, vec4(p, 1.0)), bone(second, vec4(p, 1.0)), aDark.w) * uScale.xyz;
  run = mix(bone(first, vec4(run, 0.0)), bone(second, vec4(run, 0.0)), aDark.w);
  n = mix(bone(first, vec4(n, 0.0)), bone(second, vec4(n, 0.0)), aDark.w);

  vec3 world = uPlace.xyz + orient(p);

  vRun = normalize(orient(run));
  vNormal = normalize(orient(n));

  // Its face turned to the reader, drawn together towards its tip (and narrow at its root, which does not show).
  vec3 across = cross(vRun, uCamera.xyz - world);

  across /= max(length(across), 1e-5);
  world += across * aPosition.x * aSkin.w * uWide * uScale.x * (0.35 + 0.65 * smoothstep(0.0, 0.25, t)) * (1.0 - 0.86 * pow(t, 1.7));
  vAcross = across;
  vWorld = world;
  vAt = aPosition.xy;
  vLight = aLight.rgb;
  vDark = aDark.rgb;
  // (The last number holds three: how dark the depth of the coat is, how late the wisp turns dark, and the coat's mean.)
  float tones = floor(aHang.w);

  vSeed = vec4(aFlow.w, fract(aHang.w), floor(tones / 64.0) / 63.0, mod(tones, 64.0) / 63.0);
  gl_Position = uViewProj * vec4(world, 1.0);
}
`;

const FRAGMENT = `
in vec3 vWorld;
in vec3 vNormal;
in vec3 vRun;
in vec3 vAcross;
in vec2 vAt;
flat in vec3 vLight;
flat in vec3 vDark;
flat in vec4 vSeed;
uniform vec3 uTint;
uniform float uFlash;
uniform float uGlow;
uniform vec3 uRim;
uniform float uDim;

float hash12(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);

  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

void main() {
  float t = vAt.y;
  // The hairs across the wisp (nine; or four, or two, when they would be finer than the pixels): each wanders a
  // little, has a length of its own (those at its sides are shorter) and thins to its tip.
  float x = (vAt.x * 0.5 + 0.5) * 9.0 + 0.6 * t * sin(t * 4.0 + vSeed.x * 40.0);
  float soft = fwidth(x);
  float thick = exp2(clamp(floor(log2(max(soft * 2.2, 1.0)) + vSeed.x), 0.0, 2.0));

  x /= thick;
  soft /= thick;

  float cell = floor(x);
  float one = hash12(vec2(cell, vSeed.x * 91.7));
  float two = hash12(vec2(cell + 17.0, vSeed.x * 53.1));
  float along = t / ((0.5 + 0.5 * one) * (1.0 - 0.3 * vAt.x * vAt.x));
  float wide = 0.6 * (1.0 - along * along);
  float aside = abs(fract(x) - 0.5 + (two - 0.5) * 0.3);
  float fine = along < 1.0 ? 1.0 - smoothstep(wide - soft * 0.6, wide + soft * 0.6, aside) : 0.0;
  // (Where even those would be finer than two pixels the wisp is one stroke, soft at its sides.)
  float far = smoothstep(0.35, 0.8, soft);
  float alpha = mix(fine, (1.0 - vAt.x * vAt.x * vAt.x * vAt.x) * (1.0 - t * t * t), far);

  if (alpha < 0.12) {
    discard;
  }

  // Its bands: at the root what the coat is on the whole, then pale, then dark to its tip, from where the wisp turns
  // (each hair a little sooner or later).
  float band = smoothstep(0.05, 0.3, t + (one - 0.5) * 0.2 * (1.0 - far));
  float turn = 0.08 + 0.95 * vSeed.z + (two - 0.5) * 0.26 * (1.0 - far);
  float tone = mix(vSeed.w, 1.0 - smoothstep(turn - 0.09, turn + 0.09, t), band);
  vec3 v = normalize(uCamera.xyz - vWorld);
  vec3 n = normalize(vNormal + vAcross * mix((two - 0.5) * 0.7, vAt.x * 0.45, far) + v * 0.1);
  // It is darker in the depth of the coat, and between one hair and the next.
  float deep = mix(vSeed.y, 1.0, smoothstep(0.0, 0.55, t)) * (1.0 - 0.45 * smoothstep(0.2, 0.5, aside) * (1.0 - far));
  vec3 albedo = exp(mix(log(vDark), log(vLight), tone)) * uDim;
  float shadow = shadowAt(vWorld, n);
  vec3 sun = uLightColor.rgb * uLightDir.w;

  albedo = mix(albedo, uTint, uFlash);

  // Hair is lit as hair: by the sky and the sun, softly round it and dimly in the depth of the coat, without the veil
  // that a smooth surface mirrors (which would turn black hair grey). The light goes from hair to hair before it comes
  // out, so that the blue of the sky is evened out and white hair in the shade stays white.
  vec3 sky = irradiance(n);

  sky = mix(sky, vec3(dot(sky, vec3(0.2126, 0.7152, 0.0722))), 0.7);

  vec3 color = albedo / PI * deep * (sky * mix(0.75, 1.0, deep) + sun * shadow * max(0.0, (dot(n, uLightDir.xyz) + 0.3) / 1.3));

  for (int i = 0; i < int(uFloor.w); i++) {
    vec3 to = uPoint[2 * i].xyz - vWorld;
    float d = dot(to, to);

    color += albedo / PI * uPoint[2 * i + 1].rgb * max(0.0, 1.0 - d / (uPoint[2 * i].w * uPoint[2 * i].w)) * (0.5 + 0.5 * dot(n, to) * inversesqrt(d)) / (d + 1.0);
  }

  // It shines along its length (Kajiya and Kay): narrow and white, and broader in its own colour.
  vec3 strand = normalize(vRun + vNormal * (one - 0.5) * 0.35 * (1.0 - far));
  float th = dot(strand, normalize(uLightDir.xyz + v));
  float primary = pow(max(0.0, 1.0 - (th + 0.08) * (th + 0.08)), 70.0);
  float secondary = pow(max(0.0, 1.0 - (th - 0.14) * (th - 0.14)), 16.0);

  color += sun * shadow * smoothstep(-0.2, 0.5, dot(n, uLightDir.xyz)) * deep * (0.012 * primary * (0.15 + 0.85 * tone) + 0.12 * secondary * albedo);

  // At the outline the light comes through the tips.
  float rim = pow(1.0 - max(dot(normalize(vNormal), v), 0.0), 3.0);

  color += (albedo * 0.5 * (0.45 + 0.55 * shadow) + uRim) * rim * t;
  color += albedo * uGlow + uTint * uFlash * 0.6;
  writeColor(mix(uFog.rgb, color, exp(-uFog.w * length(uCamera.xyz - vWorld))), alpha);
}
`;

// The strip that every wisp is: x from -1 to 1 across, y from 0 (the root) to 1 (the tip).
function strip() {
  const positions = [];
  const indices = [];

  for (let i = 0; i <= SEGMENTS; i++) {
    positions.push(-1, i / SEGMENTS, 0, 1, i / SEGMENTS, 0);

    if (i < SEGMENTS) {
      const a = i * 2;

      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }

  return { positions: new Float32Array(positions), normals: new Float32Array(positions.length), indices: new Uint16Array(indices), extra: null };
}

// A random number generator from a seed (the same coat on every visit).
function seeded(seed) {
  let a = seed;

  return () => {
    a = (a + 0x6d2b79f5) | 0;

    let t = Math.imul(a ^ (a >>> 15), 1 | a);

    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;

    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// The bones and the material of a vertex of a sculpture, from its tags.
const tagsOf = (mesh, v) => {
  const packed = Math.round(mesh.extra[v * 4]);

  return { bones: packed, bone: mesh.extra[v * 4 + 2] > 0.5 ? packed >> 4 : packed & 15, weight: mesh.extra[v * 4 + 2], material: Math.round(mesh.extra[v * 4 + 1]) & 15 };
};

// A colour of the coat where it is open to so much of the light (of colours that may be above 1: as white as hair is, in
// a studio's light and through its tone curve, is about 2.6).
const inShade = (colour, open) => {
  const kept = bounced(open, colour.map(v => Math.min(0.94, v / 2.6)));

  return colour.map((v, k) => v * kept[k]);
};

// The undercoat of a mesh, by its style: the colour and the length of the fur at each vertex, and the way it lies.
export function dye(mesh, style) {
  const count = mesh.positions.length / 3;
  const { positions: p, normals: n } = mesh;

  const given = mesh.skin;

  mesh.skin = new Float32Array(count * 4);
  mesh.flow = new Float32Array(count * 3);

  for (let v = 0; v < count; v++) {
    const { bone, material } = tagsOf(mesh, v);
    const s = style([p[v * 3], p[v * 3 + 1], p[v * 3 + 2]], [n[v * 3], n[v * 3 + 1], n[v * 3 + 2]], bone, material);

    // (Where nothing grows the skin keeps the numbers it came with: where on an eyeball a vertex is.)
    mesh.skin.set(s ? s.skin : given ? given.subarray(v * 4, v * 4 + 4) : [1, 1, 1, 0], v * 4);

    if (mesh.open && s) {
      mesh.skin.set(inShade(s.skin.slice(0, 3), mesh.open[v]), v * 4);
    }

    mesh.flow.set(s ? s.flow : [0, 0, 0], v * 3);
  }

  return mesh;
}

// The wisps of a coat: `count` of them, spread over the mesh by its area and the style's density, as the data of
// createHair (in a random order, so that any first part of them is an even, thinner coat).
export function groom(mesh, style, count, seed = 1) {
  const random = seeded(seed);
  const { positions: p, normals: n, indices } = mesh;
  const triangles = indices.length / 3;
  const sums = new Float64Array(triangles + 1);
  const mixed = (data, i, w) => [0, 1, 2].map(k => data[indices[i * 3] * 3 + k] * w[0] + data[indices[i * 3 + 1] * 3 + k] * w[1] + data[indices[i * 3 + 2] * 3 + k] * w[2]);
  const normal = (i, w) => {
    const m = mixed(n, i, w);
    const l = Math.hypot(...m) || 1;

    return m.map(v => v / l);
  };
  const third = [1 / 3, 1 / 3, 1 / 3];

  for (let i = 0; i < triangles; i++) {
    const [a, b, c] = [indices[i * 3] * 3, indices[i * 3 + 1] * 3, indices[i * 3 + 2] * 3];
    const e = [p[b] - p[a], p[b + 1] - p[a + 1], p[b + 2] - p[a + 2]];
    const f = [p[c] - p[a], p[c + 1] - p[a + 1], p[c + 2] - p[a + 2]];
    const area = Math.hypot(e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]) / 2;
    const { bone, material } = tagsOf(mesh, indices[i * 3]);
    const s = area > 0 ? style(mixed(p, i, third), normal(i, third), bone, material) : null;

    sums[i + 1] = sums[i] + (s ? area * s.density : 0);
  }

  // Where each grows: a point at random in a triangle, with the bones of its nearest corner.
  const wisps = [];

  for (let k = 0, i = 0; k < count; k++) {
    const at = ((k + random()) / count) * sums[triangles];

    while (i < triangles - 1 && sums[i + 1] < at) {
      i += 1;
    }

    const r = Math.sqrt(random());
    const q = random();
    const w = [1 - r, r * (1 - q), r * q];
    const corner = indices[i * 3 + (w[0] > w[1] && w[0] > w[2] ? 0 : w[1] > w[2] ? 1 : 2)];
    const { bones, bone, weight, material } = tagsOf(mesh, corner);
    const place = mixed(p, i, w);
    const out = normal(i, w);
    const s = style(place, out, bone, material);

    if (s && mesh.open) {
      const open = w[0] * mesh.open[indices[i * 3]] + w[1] * mesh.open[indices[i * 3 + 1]] + w[2] * mesh.open[indices[i * 3 + 2]];

      s.light = inShade(s.light, open);
      s.dark = inShade(s.dark, open);
    }

    if (s) {
      wisps.push({ place, out, s, bones, weight, under: random() < s.under });
    }
  }

  for (let i = wisps.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));

    [wisps[i], wisps[j]] = [wisps[j], wisps[i]];
  }

  // Every twelfth leads a lock, with a tone, a turn and a rise of its own; they are sorted into a grid of cells.
  const leaders = wisps.filter((_, i) => i % 12 === 0).map(({ place, out, s }) => ({
    place, out, length: s.length * (0.85 + 0.35 * random()), flow: turned(s.flow, out, (random() - 0.5) * 2 * s.stray),
    tone: random(), rise: 0.6 + 0.8 * random(), curl: random() - 0.5,
  }));
  const CELL = 0.04;
  const low = [0, 1, 2].map(k => leaders.reduce((m, leader) => Math.min(m, leader.place[k]), Infinity) - CELL);
  const size = [0, 1, 2].map(k => Math.floor((leaders.reduce((m, leader) => Math.max(m, leader.place[k]), -Infinity) - low[k]) / CELL) + 2);
  const cell = place => place.map((v, k) => Math.min(size[k] - 2, Math.max(1, Math.floor((v - low[k]) / CELL))));
  const first = new Int32Array(size[0] * size[1] * size[2]).fill(-1);
  const next = new Int32Array(leaders.length);

  leaders.forEach(({ place }, i) => {
    const [x, y, z] = cell(place);
    const key = x + size[0] * (y + size[1] * z);

    next[i] = first[key];
    first[key] = i;
  });

  const data = new Float32Array(wisps.length * FLOATS);

  wisps.forEach(({ place, out, s, bones, weight, under }, i) => {
    // The lock it belongs to: the one whose leader is nearest, across the way the hair flows rather than along it.
    const [x, y, z] = cell(place);
    const { flow } = s;
    let best = null;
    let least = Infinity;
    let second = Infinity;

    for (let c = 0; c < 27; c++) {
      const key = x + (c % 3) - 1 + size[0] * (y + (Math.floor(c / 3) % 3) - 1 + size[1] * (z + Math.floor(c / 9) - 1));

      for (let j = first[key]; j >= 0; j = next[j]) {
        const leader = leaders[j];
        const [dx, dy, dz] = [leader.place[0] - place[0], leader.place[1] - place[1], leader.place[2] - place[2]];
        const run = dx * flow[0] + dy * flow[1] + dz * flow[2];
        const d = Math.sqrt(Math.max(0, dx * dx + dy * dy + dz * dz - 0.86 * run * run));

        if (d < second && leader.out[0] * out[0] + leader.out[1] * out[1] + leader.out[2] * out[2] > 0.5) {
          second = Math.max(d, least);

          if (d < least) {
            second = least;
            least = d;
            best = leader;
          }
        }
      }
    }

    const mean = Math.min(0.92, Math.max(0.08, s.mean));
    const own = seededBy(i, seed);
    let length = s.length * (0.8 + 0.4 * own(1));
    let run = flow;
    let { light, dark, lift } = s;
    let width = s.width * (0.75 + 0.5 * own(2));
    let chance = own(3);
    let curl = 0.3 * (own(4) - 0.5);

    if (best) {
      // Towards the tip of the lock; the nearer to its edge, the lower and the dimmer.
      const pull = s.clump * Math.min(1, Math.max(0, 1.8 - least / length));
      const edge = Math.min(1, Math.max(0, (least / Math.max(second, 1e-6) - 0.45) / 0.55));

      run = along(flow.map((v, k) => v + ((best.place[k] + best.flow[k] * best.length - place[k]) / length - v) * pull), out);
      const shared = s.plain ? 0.45 : 0.8;

      chance = chance < shared ? best.tone : (chance - shared) / (1 - shared);
      lift *= best.rise * (1 - 0.35 * edge);
      curl += 0.35 * best.curl;

      const dim = 1 - s.clump * 0.95 * edge * edge;

      light = light.map(v => v * dim);
      dark = dark.map(v => v * dim);
    }

    // How late it turns dark, of 0 to 1, so that the coat's mean is the style's.
    let turn = chance ** (1 / mean - 1);

    if (under) {
      const middle = light.map((v, k) => (s.plain ? 0.93 : 0.62) * dark[k] ** (1 - mean) * v ** mean);

      light = middle;
      dark = middle;
      length *= 0.72;
      lift *= 0.5;
      width *= 1.35;
      turn = 1;
    } else {
      if (s.plain) {
        // (Of its own colour all along, somewhere between the darkest and the palest.)
        light = light.map((v, k) => dark[k] ** (1 - turn) * v ** turn);
        dark = light;
      }

      if (own(5) < 0.07) {
        // A few single hairs stand out of the coat.
        length *= 1.3;
        lift *= 1.7;
        width *= 0.55;
      }
    }

    data.set([...place, length, ...out, width, ...run, own(6), ...light, bones, ...dark, weight,
      lift * (0.8 + 0.4 * own(7)), s.hang, curl, Math.round(turn * 63) * 64 + Math.round(mean * 63) + Math.min(0.98, s.deep)], i * FLOATS);
  });

  return data;
}

// The random numbers of one wisp: own(k) of 0 to 1.
function seededBy(i, seed) {
  return k => {
    let t = Math.imul(i * 8 + k + seed * 65537, 0x9e3779b1);

    t = Math.imul(t ^ (t >>> 15), 0x85ebca77);
    t = Math.imul(t ^ (t >>> 13), 0xc2b2ae3d);

    return ((t ^ (t >>> 16)) >>> 0) / 4294967296;
  };
}

// A direction along the skin turned by `angle` about its normal n (and kept on the skin).
function turned(f, n, angle) {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const g = [f[0] * c + (n[1] * f[2] - n[2] * f[1]) * s, f[1] * c + (n[2] * f[0] - n[0] * f[2]) * s, f[2] * c + (n[0] * f[1] - n[1] * f[0]) * s];

  return along(g, n);
}

// A direction laid along the skin of normal n (a unit vector).
export function along(d, n) {
  const k = d[0] * n[0] + d[1] * n[1] + d[2] * n[2];
  const g = [d[0] - k * n[0], d[1] - k * n[1], d[2] - k * n[2]];
  const l = Math.hypot(...g);

  return l > 1e-4 ? g.map(v => v / l) : [0, -1, 0];
}

// The hair of a figure (createFigure's `hair`): it is drawn with the figure, in its place and pose. `full` is how many
// wisps the coat was meant to have (its style's widths and densities): with fewer, each is drawn wider.
export function createHair(engine, data, full = data.length / FLOATS) {
  const { gl } = engine;
  const count = data.length / FLOATS;
  let gpu = null;
  let dim = 1;

  return {
    // How much of its light the coat gives back (a little less at night).
    dim(value) {
      dim = value;
    },
    gpu() {
      const buffer = createBuffer(gl, gl.ARRAY_BUFFER, data);

      gpu = {
        mesh: createMesh(gl, strip(), {
          buffer, stride: FLOATS * 4, attributes: [3, 4, 5, 6, 7, 8].map((location, i) => ({ location, size: 4, offset: i * 16 })),
        }),
        program: engine.program({ vertex: VERTEX, fragment: FRAGMENT }),
      };
    },
    draw(pass, { place, scale, tilt, matrices, tint, flash, glow, rim }) {
      const { program, uniforms: u } = gpu.program.color;
      // How large a metre of it is on the screen, in pixels: from afar a part of the wisps, each wider, is the same coat
      // (and a third of that is coat enough for a reflection).
      const { eye, projection } = engine.camera;
      const metre = (engine.renderHeight * 0.5 * projection[5] * scale[0]) / Math.max(0.1, Math.hypot(eye[0] - place[0], eye[1] - place[1], eye[2] - place[2]));
      const share = Math.min(1, Math.max(0.16, metre / 850)) * (pass === 'reflection' ? 0.34 : 1);
      const drawn = Math.min(count, Math.ceil(full * share));

      gl.useProgram(program);
      gl.uniform4fv(u.uPlace, place);
      gl.uniform4fv(u.uScale, scale);
      gl.uniform2fv(u.uTilt, tilt);
      gl.uniform4fv(u.uBones, matrices);
      gl.uniform3fv(u.uTint, tint);
      gl.uniform1f(u.uFlash, flash);
      gl.uniform1f(u.uGlow, glow);
      gl.uniform3fv(u.uRim, rim);
      gl.uniform1f(u.uDim, dim);
      gl.uniform1f(u.uWide, Math.sqrt(full / drawn));
      gl.disable(gl.CULL_FACE);
      gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);
      drawMesh(gl, gpu.mesh, drawn);
      gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
      gl.enable(gl.CULL_FACE);
    },
  };
}
