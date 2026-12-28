// Hair: some tens of thousands of curved strips that grow on a figure's skin and move with its bones (figures.js), drawn in
// one instanced call. Each strip is a wisp of nine hairs, cut out of it with alpha to coverage: every hair has a length of
// its own, thins to its tip, and all of them draw together towards the wisp's. The strip rises off the skin, lies down along
// the way the hair flows, hangs a little, and turns its face to the reader about its own length, so that it never shows its
// edge.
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
// turn from the flow), clump (how strongly they gather), bend (how far a wisp may bend aside, 0.3 if not given), flow (the
// way it lies, a unit vector along the skin), light and dark (the linear colours of its palest and darkest hair), mean
// (where between them the coat is, on average, in steps of brightness), plain (whether each hair is of one colour from its
// root to its tip), mixed (if given, each hair is either `dark` or `light` for its whole length, and so many of them, 0 to
// 1, are light: hair that turns grey), deep (how dark the depth is), skin (the colour beneath, and a fourth number for the
// skin's own shader) }. A mesh that brings how open its vertices are to the light (`open`, occlusion.js) has a coat that is
// shaded in its creases.
//
// Two things are worked out when the site is built (scripts/models.mjs), on the mesh as it was sculpted: what lies beneath
// the coat (dye) and how much of it grows round each vertex (thickness). The wisps themselves, too many to send, are planted
// here (growCoat), and only as many of them as show: the others when the reader comes closer.
import { createRandom } from '../random';
import { RIG, setRig } from './figures';
import { createBuffer, createMesh, drawStrips } from './gpu';
import { bounced } from './occlusion';

// The rings of a wisp's strip along its length: near, and from afar (where it is a few pixels long).
const NEAR = [0, 0.25, 0.5, 0.75, 1];
const FAR = [0, 0.3, 1];
const FLOATS = 24;
// The cells in which a wisp looks for the nearest lock (metres).
const CELL = 0.04;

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
flat out float vWidth;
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

  p = carried(first, second, aDark.w, vec4(p, 1.0)) * uScale.xyz;
  run = carried(first, second, aDark.w, vec4(run, 0.0));
  n = carried(first, second, aDark.w, vec4(n, 0.0));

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
  // How wide it is on the screen where it is widest, in pixels.
  vWidth = aSkin.w * uWide * uScale.x * uProj[1][1] * uViewport.y / gl_Position.w;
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
flat in float vWidth;
uniform vec3 uTint;
uniform float uFlash;
uniform float uGlow;
uniform vec3 uRim;
uniform float uDim;
uniform float uHard;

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

  // (uHard is 1 where the target has no samples to dither the edges with: a pixel is hair there, or it is not. One that is not goes
  // only at the end, unless none of its quad is: the four share what they find of the shadow, shaders.js, and some graphics cards
  // have no more than zeros to share from one that is gone, which made the coat darker on them.)
  float hair = step(mix(0.12, 0.4, uHard), alpha);

  if (shared(vec2(hair)).x < 0.01) {
    discard;
  }

  // Its bands: at the root what the coat is on the whole, then pale, then dark to its tip, from where the wisp turns
  // (each hair a little sooner or later).
  float band = smoothstep(0.05, 0.3, t + (one - 0.5) * 0.2 * (1.0 - far));
  float turn = 0.08 + 0.95 * vSeed.z + (two - 0.5) * 0.26 * (1.0 - far);
  float tone = mix(vSeed.w, 1.0 - smoothstep(turn - 0.09, turn + 0.09, t), band);
  float whole = clamp(0.95 * vSeed.z, 0.0, 1.0);

  // (Hair of two colours: which of them this one has, for its whole length.)
  if (vSeed.z > 1.01) {
    whole = vSeed.z - 64.0 / 63.0;
    tone = mix(step(fract(two * 7.31 + one), whole), whole, far);
  }

  vec3 v = normalize(uCamera.xyz - vWorld);
  vec3 n = normalize(vNormal + vAcross * mix((two - 0.5) * 0.7, vAt.x * 0.45, far) + v * 0.1);
  // It is darker in the depth of the coat, and between one hair and the next.
  float deep = mix(vSeed.y, 1.0, smoothstep(0.0, 0.55, t)) * (1.0 - 0.45 * smoothstep(0.2, 0.5, aside) * (1.0 - far));
  vec3 albedo = exp(mix(log(vDark), log(vLight), tone));

  // From afar a pixel sees many hairs, and a wisp no wider than a pixel cannot show its own bands: it would be a speck.
  // The finer it is, the nearer it comes to what it is on the whole.
  albedo = mix(mix(vDark, vLight, whole), albedo, clamp(vWidth * 0.4 - 0.2, 0.0, 1.0)) * uDim;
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
  writeColor(mix(uFog.rgb, color, exp(-uFog.w * length(uCamera.xyz - vWorld))), mix(alpha, 1.0, uHard));
  among();

  if (hair < 0.5) {
    discard;
  }
}
`;

// The strip that every wisp is: x from -1 to 1 across, y from 0 (the root) to 1 (the tip). (Drawn as a strip, corner after corner:
// with a list of triangles for so many copies of so small a mesh, some GPUs take longer to read it than to draw them.)
function strip(rings) {
  const positions = rings.flatMap(t => [-1, t, 0, 1, t, 0]);
  const indices = rings.flatMap((t, i) => [i * 2, i * 2 + 1]);

  return { positions: new Float32Array(positions), normals: new Float32Array(positions.length), indices: new Uint16Array(indices), extra: null };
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

// How much of a coat grows round each vertex of a mesh, by its style: areas, each times the density there.
export function thickness(mesh, style) {
  const { positions: p, normals: n, indices } = mesh;
  const much = new Float64Array(p.length / 3);
  const middle = (data, t) => [0, 1, 2].map(k => (data[indices[t] * 3 + k] + data[indices[t + 1] * 3 + k] + data[indices[t + 2] * 3 + k]) / 3);

  for (let t = 0; t < indices.length; t += 3) {
    const out = middle(n, t);
    const l = Math.hypot(...out) || 1;
    const { bone, material } = tagsOf(mesh, indices[t]);
    const s = style(middle(p, t), out.map(v => v / l), bone, material);

    if (s) {
      const share = (areaOf(p, indices, t) * s.density) / 3;

      much[indices[t]] += share;
      much[indices[t + 1]] += share;
      much[indices[t + 2]] += share;
    }
  }

  return much;
}

export function areaOf(p, indices, t) {
  const [a, b, c] = [indices[t] * 3, indices[t + 1] * 3, indices[t + 2] * 3];
  const e = [p[b] - p[a], p[b + 1] - p[a + 1], p[b + 2] - p[a + 2]];
  const f = [p[c] - p[a], p[c + 1] - p[a + 1], p[c + 2] - p[a + 2]];

  return Math.hypot(e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]) / 2;
}

// A coat of `count` wisps on a mesh, spread over it as thickly as it says (`dense`: the thickness round each vertex, by the
// area round it), in a random order, so that any first part of them is an even, thinner coat. The first `begun` are planted: their
// numbers are in `data` then, for createHair; the others with growing(), from the `plan`. It is made a little at a time (pace.js),
// and it is plain data, for whoever goes on with it in another thread.
export function* growCoat(mesh, style, count, seed = 1, begun = 0) {
  const random = createRandom(seed);
  const { positions: p, indices, dense } = mesh;
  const triangles = indices.length / 3;
  const sums = new Float64Array(triangles + 1);

  for (let i = 0; i < triangles; i++) {
    const much = dense[indices[i * 3]] + dense[indices[i * 3 + 1]] + dense[indices[i * 3 + 2]];

    sums[i + 1] = sums[i] + (much > 0 ? areaOf(p, indices, i * 3) * much : 0);
  }

  // The triangle that each grows on.
  const on = new Uint32Array(count);

  for (let k = 0, i = 0; k < count; k++) {
    const at = ((k + random()) / count) * sums[triangles];

    while (i < triangles - 1 && sums[i + 1] < at) {
      i += 1;
    }

    on[k] = i;
  }

  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    const one = on[i];

    on[i] = on[j];
    on[j] = one;
  }

  const root = rooting(mesh, style, on, seed);
  // Every twelfth leads a lock, with a tone, a turn and a rise of its own; they are sorted into a grid of cells.
  const first = [];

  for (let i = 0; i < count; i += 12) {
    first.push(root(i));

    if (i % 768 === 0) {
      yield;
    }
  }

  const leaders = first.filter(one => one).map(({ place, out, s }) => ({
    place, out, length: s.length * (0.85 + 0.35 * random()), flow: turned(s.flow, out, (random() - 0.5) * 2 * s.stray),
    tone: random(), rise: 0.6 + 0.8 * random(), curl: random() - 0.5, plain: s.plain,
  }));
  // Locks go together in turn: most of them have the tone of the nearest of a few, so that a coat with bands has streaks,
  // dark and pale, that show from afar too.
  const chiefs = leaders.filter((one, i) => i % 5 === 0 && !one.plain).map(({ ...one }) => one);

  for (let i = 0; i < leaders.length; i++) {
    const leader = leaders[i];

    if (!leader.plain && seededBy(i, seed + 1)(0) < 0.7) {
      let least = Infinity;

      for (const chief of chiefs) {
        const d = beside(chief.place, leader.place, leader.flow);

        if (d < least) {
          least = d;
          leader.tone = chief.tone;
        }
      }
    }

    if (i % 64 === 0) {
      yield;
    }
  }

  const low = [0, 1, 2].map(k => leaders.reduce((m, leader) => Math.min(m, leader.place[k]), Infinity) - CELL);
  const size = [0, 1, 2].map(k => Math.floor((leaders.reduce((m, leader) => Math.max(m, leader.place[k]), -Infinity) - low[k]) / CELL) + 2);
  const heads = new Int32Array(size[0] * size[1] * size[2]).fill(-1);
  const next = new Int32Array(leaders.length);

  leaders.forEach(({ place }, i) => {
    const [x, y, z] = cellOf(place, low, size);
    const key = x + size[0] * (y + size[1] * z);

    next[i] = heads[key];
    heads[key] = i;
  });

  const coat = {
    data: new Float32Array(count * FLOATS), count, grown: 0, seed, plan: { on, first, leaders, low, size, heads, next },
  };
  const grow = growing(mesh, style, coat);

  while (coat.grown < Math.min(count, begun)) {
    grow(Math.min(count, begun, coat.grown + 64));
    yield;
  }

  return coat;
}

// Where wisp i of a coat grows and how: at a random point of its triangle `on[i]` (or another, where nothing grows at the first), with
// the bones of the corner nearest to it.
function rooting(mesh, style, on, seed) {
  const { positions: p, normals: n, indices, open } = mesh;

  return i => {
    const t = on[i] * 3;

    for (let k = 0; k < 8; k++) {
      const own = seededBy(i, seed + 101 * (k + 1));
      const r = Math.sqrt(own(1));
      const w = [1 - r, r * (1 - own(2)), r * own(2)];
      const mixed = data => [0, 1, 2].map(j => data[indices[t] * 3 + j] * w[0] + data[indices[t + 1] * 3 + j] * w[1] + data[indices[t + 2] * 3 + j] * w[2]);
      const place = mixed(p);
      const slope = mixed(n);
      const l = Math.hypot(...slope) || 1;
      const out = slope.map(v => v / l);
      const { bones, bone, weight, material } = tagsOf(mesh, indices[t + (w[0] > w[1] && w[0] > w[2] ? 0 : w[1] > w[2] ? 1 : 2)]);
      const s = style(place, out, bone, material);

      if (s) {
        if (open) {
          const light = w[0] * open[indices[t]] + w[1] * open[indices[t + 1]] + w[2] * open[indices[t + 2]];

          s.light = inShade(s.light, light);
          s.dark = inShade(s.dark, light);
        }

        return { place, out, s, bones, weight, under: own(3) < s.under };
      }
    }

    return null;
  };
}

// What goes on with a coat that growCoat has begun (here, or in another thread: crew.js): grow(n, ms) plants the first n of its wisps,
// those that are not there yet, or as many of them as it can in so many milliseconds.
export function growing(mesh, style, coat) {
  const { data, seed, plan: { on, first, leaders, low, size, heads, next } } = coat;
  const root = rooting(mesh, style, on, seed);

  function plant(i) {
    const wisp = i % 12 ? root(i) : first[i / 12];

    // (Where nothing grows after all: a wisp of no length.)
    if (!wisp) {
      return;
    }

    const { place, out, s, bones, weight, under } = wisp;
    // The lock it belongs to: the one whose leader is nearest, across the way the hair flows rather than along it.
    const [x, y, z] = cellOf(place, low, size);
    const { flow } = s;
    let best = null;
    let least = Infinity;
    let second = Infinity;

    for (let c = 0; c < 27; c++) {
      const key = x + (c % 3) - 1 + size[0] * (y + (Math.floor(c / 3) % 3) - 1 + size[1] * (z + Math.floor(c / 9) - 1));

      for (let j = heads[key]; j >= 0; j = next[j]) {
        const leader = leaders[j];
        const d = beside(leader.place, place, flow);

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
    let curl = (s.bend ?? 0.3) * (own(4) - 0.5);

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

    if (s.mixed !== undefined) {
      // (The dark ones differ a little from wisp to wisp, and so does how many are light. More than 1 says that it is of
      // two colours.)
      dark = dark.map(v => v * (0.65 + 0.7 * chance) * (under ? 0.8 : 1));
      turn = 64 / 63 + Math.min(1, Math.max(0, s.mixed + (s.mixed && 0.5 * (own(8) - 0.5))));
      length *= under ? 0.75 : 1;
    } else if (under) {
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
    }

    if (!under && own(5) < 0.07) {
        // A few single hairs stand out of the coat.
      length *= 1.3;
      lift *= 1.7;
      width *= 0.55;
    }

    data.set([...place, length, ...out, width, ...run, own(6), ...light, bones, ...dark, weight,
      lift * (0.8 + 0.4 * own(7)), s.hang, curl, Math.round(turn * 63) * 64 + Math.round(mean * 63) + Math.min(0.98, s.deep)], i * FLOATS);
  }

  return (many, ms = Infinity) => {
    const end = performance.now() + ms;

    while (coat.grown < many) {
      plant(coat.grown);
      coat.grown += 1;

      if (coat.grown % 16 === 0 && performance.now() > end) {
        return;
      }
    }
  };
}

// The cell of the grid (of `size` cells, from `low` on) that a place is in, not at its edge.
const cellOf = (place, low, size) => place.map((v, k) => Math.min(size[k] - 2, Math.max(1, Math.floor((v - low[k]) / CELL))));

// How far apart two places are, across the way the hair flows rather than along it.
function beside(a, b, flow) {
  const [dx, dy, dz] = [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const run = dx * flow[0] + dy * flow[1] + dz * flow[2];

  return Math.sqrt(Math.max(0, dx * dx + dy * dy + dz * dz - 0.86 * run * run));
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

// The smallest share of a coat's wisps that is drawn, from afar.
export const LEAST = 0.16;
// How long (ms) a frame may plant wisps, when the reader comes closer before the whole coat is there; half as long for a reflection,
// which is drawn first.
const PLANTING = 2;

// The hair of a figure (createFigure's `hair`): it is drawn with the figure, in its place and pose. `grow`: see growing(). `full` is how many
// wisps the coat was meant to have (its style's widths and densities): with fewer, each is drawn wider.
export function createHair(engine, coat, grow, full = coat.count) {
  const { gl } = engine;
  let gpu = null;
  let dim = 1;
  let seen = false;
  // In the pass that is being drawn: how large a metre of the figure is on the screen, in pixels, and how many wisps it needs there.
  let metre = 0;
  let wanted = 0;

  return {
    // How much of its light the coat gives back (a little less at night).
    dim(value) {
      dim = value;
    },
    // The numbers of all its wisps, once another thread has them: from now on nothing has to be planted here.
    complete(data) {
      coat.data = data;
      coat.plan = null;
      grow = many => {
        coat.grown = many;
      };
    },
    gpu() {
      const buffer = createBuffer(gl, gl.ARRAY_BUFFER, coat.data);

      const wisps = {
        buffer, stride: FLOATS * 4, attributes: [3, 4, 5, 6, 7, 8].map((location, i) => ({ location, size: 4, offset: i * 16 })),
      };

      gpu = {
        buffer,
        near: createMesh(gl, strip(NEAR), wisps),
        far: createMesh(gl, strip(FAR), wisps),
        program: engine.program({ vertex: VERTEX, fragment: FRAGMENT }),
      };
    },
    // Before each pass that shows it, also while the figure is out of the picture, so that it comes into it with its whole coat:
    // sees to the wisps that it needs and does not have yet. Before the first frame that is all of them at once, later (when the
    // reader comes closer, and the whole coat is not there yet) as many in each frame as there is time for.
    grow(pass, { place, scale }) {
      const { eye, projection } = engine.camera;

      metre = (engine.renderHeight * 0.5 * projection[5] * scale[0]) / Math.max(0.1, Math.hypot(eye[0] - place[0], eye[1] - place[1], eye[2] - place[2]));
      // (From afar a part of the wisps, each wider, is the same coat, and a third of that is coat enough for a reflection.)
      wanted = Math.min(coat.count, Math.ceil(full * Math.min(1, Math.max(LEAST, metre / 850)) * (pass === 'reflection' ? 0.34 : 1)));

      const color = pass === 'color';
      const from = coat.grown;

      if (from < wanted) {
        grow(wanted, seen ? PLANTING * (color ? 1 : 0.5) : Infinity);
        gl.bindBuffer(gl.ARRAY_BUFFER, gpu.buffer);
        gl.bufferSubData(gl.ARRAY_BUFFER, from * FLOATS * 4, coat.data, from * FLOATS, (coat.grown - from) * FLOATS);

        if (coat.grown < wanted) {
          engine.redraw();
        }
      }

      seen = seen || color;
    },
    draw(pass, { rig, tint, flash, glow, rim }) {
      const { program, uniforms: u } = gpu.program.color;
      const reflection = pass === 'reflection';
      const drawn = Math.min(wanted, coat.grown);
      const far = metre < 150 || reflection;

      gl.useProgram(program);
      setRig(gl, u, rig);
      gl.uniform3fv(u.uTint, tint);
      gl.uniform1f(u.uFlash, flash);
      gl.uniform1f(u.uGlow, glow);
      gl.uniform3fv(u.uRim, rim);
      gl.uniform1f(u.uDim, dim);
      gl.uniform1f(u.uHard, reflection ? 1 : 0);
      // (The shorter strip is a little narrower on the whole.)
      gl.uniform1f(u.uWide, Math.sqrt(full / drawn) * (far ? 1.08 : 1));
      gl.disable(gl.CULL_FACE);
      gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);
      drawStrips(gl, far ? gpu.far : gpu.near, drawn);
      gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
      gl.enable(gl.CULL_FACE);
    },
  };
}
