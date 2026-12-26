// The surface of a cabbage leaf, as a texture that is drawn once, on the GPU: its veins, grown from the stalk as a leaf
// grows them (a midrib; veins that leave it close to the stalk, run up beside it and fan out; their branches, and the
// branches' branches, each thinner than the last and ending where it meets another, a vein bending a little away from
// every branch it sends out), the net of the finest ones between them, and the leaf between its veins. The left half
// holds a leaf of the head, stretched tight, with long smooth folds that fan out from the stalk; the right half a wrapper
// leaf, blown up like a quilt between the threads of its net. First the heights are drawn (the leaf and its net over
// the whole piece, then every vein as a stroke, the highest winning), then what a shader needs of them: the slopes, how
// much of a vein there is, and how high the leaf stands, with mipmaps, so that the veins stay smooth at any distance.
import { createRandom } from '../random';
import { createBuffer, createFramebuffer, createTexture, createVertexArray } from './gpu';
import { FULLSCREEN, HEADER } from './shaders';

// The piece of leaf in each half of the texture, in metres: its side, and how far it reaches below the point where the
// leaf begins.
export const PIECE = 0.4;
export const BELOW = 0.02;
const SIZE = 1024;

// The veins that leave the midrib on one side: how far up it, their heading there and at their end (from the midrib's),
// their length and their width.
const SECONDARY = [
  [-0.01, 1.0, 1.5, 0.14, 0.0034], [-0.002, 0.6, 1.2, 0.19, 0.0046], [0.008, 0.32, 0.98, 0.23, 0.0056], [0.034, 0.18, 0.8, 0.255, 0.0056],
  [0.084, 0.26, 0.7, 0.225, 0.0048], [0.142, 0.36, 0.64, 0.17, 0.0039], [0.2, 0.42, 0.6, 0.115, 0.0031], [0.252, 0.44, 0.56, 0.07, 0.0024],
];
// The grid in which the veins look out for each other: cells of 2.5 mm.
const LANE = 0.0025;
const LANES = 160;

// The veins as strokes: x0, y0, x1, y1 and the widths at both ends, in metres.
function veins(seed) {
  const random = createRandom(seed);
  const strokes = [];
  const step = 0.004;
  const lanes = new Uint16Array(LANES * LANES);
  // The veins still to grow, the largest first: [x, y, heading, width, length, goal(t), order, parent].
  const orders = [[], [], [], []];
  let id = 0;

  function grow([x, y, heading, width, length, goal, order, parent]) {
    const steps = Math.max(3, Math.round(length / step));
    const gap = [99, 13, 6.5, 99][order];
    const own = ++id;
    // (The midrib loses half its width low down, where most of the others leave it; those thin out to nothing.)
    const taper = order ? t => 1 - 0.97 * t : t => (0.55 + 0.45 * Math.exp(-t * 6)) * (1 - 0.72 * t);
    let next = gap * (0.7 + 0.6 * random());
    let side = random() < 0.5 ? 1 : -1;
    let a = heading;

    for (let i = 0; i < steps; i++) {
      const t = i / steps;

      a += (goal(t) - a) * 0.14 + random.normal() * (order ? 0.04 : 0.006);

      const x1 = x + Math.sin(a) * step;
      const y1 = y + Math.cos(a) * step;
      const w = width * taper(t);
      const lane = Math.floor((y1 + BELOW) / LANE) * LANES + Math.floor((x1 + PIECE / 2) / LANE);
      const met = lanes[lane];

      strokes.push(x, y, x1, y1, w, width * taper((i + 1) / steps));

      if (order > 1 && met && met !== own && (met !== parent || i > 5)) {
        return;
      }

      lanes[lane] = lanes[lane] || own;
      x = x1;
      y = y1;

      if (order && order < 3 && i > next) {
        const turn = side * (0.75 + 0.35 * random());
        const from = a;

        orders[order + 1].push([x, y, a + turn, w * (order === 1 ? 0.46 : 0.6), (order === 1 ? 0.13 : 0.06) * (0.6 + 0.8 * random()) * (1 - 0.4 * t),
          u => from + turn * (1 - 0.35 * u), order + 1, own]);
        a -= side * 0.13;
        side = -side;
        next = i + gap * (0.7 + 0.6 * random());
      }
    }
  }

  grow([0, -BELOW, 0, 0.0125, 0.37, t => 0.05 * Math.sin(t * 5), 0, 0]);

  // (Where the midrib is at a height: the others leave it there.)
  const midrib = strokes.slice();
  const rib = y => midrib[Math.min(midrib.length - 6, 6 * Math.max(0, Math.round((y + BELOW) / step)))];

  [1, -1].forEach(side => {
    SECONDARY.forEach(([y, from, to, length, width]) => {
      const at = y + (side < 0 ? 0.015 : 0) + 0.006 * random();
      const bend = 0.92 + 0.16 * random();

      orders[1].push([rib(at) + side * 0.002, at, side * from, width, length * (0.92 + 0.16 * random()),
        t => side * (from + (to * bend - from) * t), 1, 1]);
    });
  });

  // How many strokes there are without the finest veins, which the leaves of the head hardly show.
  let coarse = 0;

  orders.forEach((list, order) => {
    coarse = order === 3 ? strokes.length / 6 : coarse;

    for (let i = 0; i < list.length; i++) {
      grow(list[i]);
    }
  });

  return { strokes: new Float32Array(strokes), coarse };
}

const PLACE = `
const float PIECE = ${PIECE.toFixed(3)};
const float BELOW = ${BELOW.toFixed(3)};
`;

// The leaf between its veins, and the net: heights in units of 12 mm (the leaf's round a half), and how much of a vein.
const GROUND = `${HEADER}
in vec2 vUv;
layout(location = 0) out vec4 outColor;
uniform float uHead;
${PLACE}
vec2 hash22(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.xx + q.yz) * q.zy);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash22(i).x, hash22(i + vec2(1.0, 0.0)).x, u.x), mix(hash22(i + vec2(0.0, 1.0)).x, hash22(i + 1.0).x, u.x), u.y) * 2.0 - 1.0;
}

// How far a point is from the border of its cell, in a mosaic of irregular cells (Quilez's second pass finds the
// distance to the borders themselves).
float border(vec2 p) {
  vec2 n = floor(p);
  vec2 f = fract(p);
  vec2 mg = vec2(0.0);
  vec2 mr = vec2(0.0);
  float md = 8.0;

  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 r = g + hash22(n + g) - f;
      float d = dot(r, r);

      if (d < md) {
        md = d;
        mr = r;
        mg = g;
      }
    }
  }

  md = 8.0;

  for (int j = -2; j <= 2; j++) {
    for (int i = -2; i <= 2; i++) {
      vec2 g = mg + vec2(float(i), float(j));
      vec2 r = g + hash22(n + g) - f;

      if (dot(mr - r, mr - r) > 1e-5) {
        md = min(md, dot(0.5 * (mr + r), normalize(r - mr)));
      }
    }
  }

  return md;
}

void main() {
  vec2 p = vec2((vUv.x - 0.5) * PIECE, vUv.y * PIECE - BELOW);
  // Folds that fan out from the stalk: long along the veins, short across them.
  float r = length(p + vec2(0.0, 0.07));
  float a = atan(p.x, p.y + 0.07);
  float bend = noise(p * 11.0) * 0.12;
  float broad = noise(vec2(a * 8.0 + bend * 6.0, r * 10.0));
  float narrow = noise(vec2(a * 19.0 + bend * 9.0 + 5.0, r * 15.0));
  float creases = noise(vec2(a * 40.0 + bend * 24.0 + 9.0, r * 24.0));
  float wrinkles = 1.0 - 2.0 * abs(noise(vec2(a * 62.0 + bend * 40.0 + 2.0, r * 38.0)));
  // The net, its cells of a centimetre and a half and, fainter, of a third of that; the leaf bulges between.
  vec2 q = p + 0.004 * vec2(noise(p * 60.0), noise(p * 60.0 + 7.0));
  float d = border(q / 0.0155) * 15.5;
  float e = border(q / 0.0056 + 3.0) * 5.6;
  float net = exp(-d * d / mix(0.42, 0.16, uHead));
  float fine = exp(-e * e / 0.05);
  float quilt = 1.0 - exp(-d / 2.2);
  float grain = noise(p * 420.0) * 0.5 + noise(p * 900.0) * 0.5;
  float open = smoothstep(0.02, 0.12, r);
  float leaf = uHead > 0.5
    ? (1.9 * broad + 1.7 * narrow + (0.95 * creases + 0.36 * wrinkles) * smoothstep(-0.45, 0.35, noise(p * 15.0 + 3.0))) * open + 0.1 * quilt
      + 0.03 * grain + 0.9 * noise(p * 21.0)
    : (1.1 * broad + 0.6 * narrow) * open + 0.8 * quilt + 0.16 * (1.0 - fine) + 0.05 * grain + 1.1 * noise(p * 24.0);

  net *= mix(1.0, 0.3, uHead);
  fine *= mix(1.0, 0.15, uHead);
  outColor = vec4(0.5 + leaf / 12.0, (0.32 * net + 0.08 * fine) / 12.0, mix(0.86, 0.72, uHead) * net + 0.3 * fine * (1.0 - net), 1.0);
}
`;

const STROKE_VERTEX = `${HEADER}
layout(location = 0) in vec4 aEnds;
layout(location = 1) in vec2 aWidths;
out vec2 vPoint;
flat out vec4 vEnds;
flat out vec2 vWidths;
${PLACE}
void main() {
  vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2.0 - 1.0;
  vec2 along = normalize(aEnds.zw - aEnds.xy);
  float reach = max(aWidths.x, aWidths.y) * 2.6 + 0.0004;
  vec2 p = mix(aEnds.xy, aEnds.zw, corner.x * 0.5 + 0.5) + along * corner.x * reach + vec2(-along.y, along.x) * corner.y * reach;

  vPoint = p;
  vEnds = aEnds;
  vWidths = aWidths;
  gl_Position = vec4(p.x / PIECE * 2.0, (p.y + BELOW) / PIECE * 2.0 - 1.0, 0.0, 1.0);
}
`;

const STROKE_FRAGMENT = `${HEADER}
in vec2 vPoint;
flat in vec4 vEnds;
flat in vec2 vWidths;
layout(location = 0) out vec4 outColor;

void main() {
  vec2 axis = vEnds.zw - vEnds.xy;
  float t = clamp(dot(vPoint - vEnds.xy, axis) / dot(axis, axis), 0.0, 1.0);
  float radius = 0.5 * mix(vWidths.x, vWidths.y, t);
  float d = length(vPoint - vEnds.xy - axis * t) / radius;
  // A round ridge, standing on a broad low one.
  float ridge = exp(-d * d * 1.1) * 0.8 + exp(-d * d * 0.12) * 0.34;

  outColor = vec4(0.0, min(1.0, ridge * radius * 1000.0 * 0.62 / 12.0), smoothstep(1.35, 0.7, d) * smoothstep(0.0, 0.0005, radius) * 0.96, 1.0);
}
`;

// What the shader of the leaf reads: the slopes (halved, round a half), how much of a vein, how high the leaf is.
const SLOPES = `${HEADER}
in vec2 vUv;
layout(location = 0) out vec4 outColor;
uniform sampler2D uHeights;
${PLACE}
float height(vec2 uv) {
  vec3 h = textureLod(uHeights, uv, 0.0).rgb;
  return (mix((h.r - 0.5), 0.0, 0.6 * h.b) + h.g) * 12.0;
}

void main() {
  vec2 e = 1.0 / vec2(${2 * SIZE}.0, ${SIZE}.0);
  float texel = PIECE * 1000.0 / ${SIZE}.0;
  vec2 slope = vec2(height(vUv + vec2(e.x, 0.0)) - height(vUv - vec2(e.x, 0.0)), height(vUv + vec2(0.0, e.y)) - height(vUv - vec2(0.0, e.y))) / (2.0 * texel);
  vec3 h = textureLod(uHeights, vUv, 0.0).rgb;

  outColor = vec4(clamp(slope * 0.5 + 0.5, 0.0, 1.0), h.b, h.r);
}
`;

// The texture: RGBA8 with mipmaps, two pieces side by side; drawn as soon as its programs are there.
export function createVenation(engine, seed = 3) {
  const { gl } = engine;
  const lines = veins(seed);

  gl.activeTexture(gl.TEXTURE15);

  const texture = createTexture(gl, { width: 2 * SIZE, height: SIZE, internalFormat: gl.RGBA8, format: gl.RGBA, type: gl.UNSIGNED_BYTE, filter: gl.LINEAR_MIPMAP_LINEAR });
  const programs = [engine.link(FULLSCREEN, GROUND), engine.link(STROKE_VERTEX, STROKE_FRAGMENT), engine.link(FULLSCREEN, SLOPES, { uHeights: 15 })];

  gl.bindTexture(gl.TEXTURE_2D, null);
  engine.once(() => drawVenation(engine, lines, texture, programs));

  return texture;
}

function drawVenation({ gl, caps }, { strokes, coarse }, texture, programs) {
  gl.activeTexture(gl.TEXTURE15);

  const heights = createTexture(gl, caps.floatTargets
    ? { width: 2 * SIZE, height: SIZE, internalFormat: gl.RGBA16F, format: gl.RGBA, type: gl.HALF_FLOAT, filter: gl.NEAREST }
    : { width: 2 * SIZE, height: SIZE, internalFormat: gl.RGBA8, format: gl.RGBA, type: gl.UNSIGNED_BYTE, filter: gl.NEAREST });
  const targets = [createFramebuffer(gl, heights), createFramebuffer(gl, texture)];
  const buffer = createBuffer(gl, gl.ARRAY_BUFFER, strokes);
  const vao = createVertexArray(gl, [
    { buffer, location: 0, size: 4, stride: 24, offset: 0, divisor: 1 },
    { buffer, location: 1, size: 2, stride: 24, offset: 16, divisor: 1 },
  ]);
  const bare = gl.createVertexArray();
  const anisotropic = gl.getExtension('EXT_texture_filter_anisotropic');

  gl.disable(gl.DEPTH_TEST);
  gl.disable(gl.CULL_FACE);
  gl.disable(gl.BLEND);
  gl.bindFramebuffer(gl.FRAMEBUFFER, targets[0]);
  [1, 0].forEach((head, k) => {
    gl.viewport(k * SIZE, 0, SIZE, SIZE);
    gl.useProgram(programs[0].program);
    gl.uniform1f(programs[0].uniforms.uHead, head);
    gl.bindVertexArray(bare);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  });
  gl.enable(gl.BLEND);
  gl.blendEquation(gl.MAX);
  gl.useProgram(programs[1].program);
  gl.bindVertexArray(vao);
  [coarse, strokes.length / 6].forEach((count, k) => {
    gl.viewport(k * SIZE, 0, SIZE, SIZE);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, count);
  });
  gl.blendEquation(gl.FUNC_ADD);
  gl.disable(gl.BLEND);
  gl.viewport(0, 0, 2 * SIZE, SIZE);
  gl.bindFramebuffer(gl.FRAMEBUFFER, targets[1]);
  gl.useProgram(programs[2].program);
  gl.bindTexture(gl.TEXTURE_2D, heights);
  gl.bindVertexArray(bare);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.generateMipmap(gl.TEXTURE_2D);

  if (anisotropic) {
    gl.texParameterf(gl.TEXTURE_2D, anisotropic.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(anisotropic.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
  }

  // Only the texture is kept.
  gl.bindTexture(gl.TEXTURE_2D, null);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.bindVertexArray(null);
  targets.forEach(target => gl.deleteFramebuffer(target));
  programs.forEach(entry => gl.deleteProgram(entry.program));
  gl.deleteVertexArray(vao);
  gl.deleteVertexArray(bare);
  gl.deleteBuffer(buffer);
  gl.deleteTexture(heights);
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
}
