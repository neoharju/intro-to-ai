// A meadow. What the eye takes for grass is thousands of blades that cross, shade one another and catch the light each in
// its own way, far more than can be drawn. So the ground wears a tile of turf, seen from above: some fifteen thousand
// blades in tufts, painted once on the GPU, the later over the earlier. It holds not a picture but what the light needs to
// know of them (how a blade is tilted, how light it is and how dry). On it stand tufts of real blades, which rise in front
// of one another, bend in the wind and hide where a foot meets the ground; they take their colours from the same sward, and
// so are not seen to end where the turf goes on.
//
// The blades are lit at their vertices: a blade is a pixel or two wide, and so the light changes along it, not across.
//
// Two things are worked out only once: how the sward changes over the meadow (younger here, drier there), which is painted on a
// map; and in which piece of the meadow each tuft stands, so that the pieces out of the picture are not drawn.
import { beginWith, createBuffer, createFramebuffer, createMesh, createTexture, drawMesh } from './gpu';
import { linearRgb } from './math';
import { FULLSCREEN, HEADER, SKY } from './shaders';

// The tile: its size in pixels and in the scene's units, its texture unit, how many blades are painted on it and in how
// many tufts (a square number).
const SIZE = 1024;
const TILE = 0.62;
const UNIT = 12;
const STRANDS = 15000;
const CLUMPS = 81;
// How many blades a tuft has, and how many numbers it is given.
const BLADES = 9;
export const TUFT = 8;
// The sward's map: its texture unit, and how many of its pixels go to one of the scene's units.
const MAP_UNIT = 13;
const FINE = 120;
// How wide a piece of the meadow is, in the scene's units; and how far a blade can reach from its foot: as many times its
// tuft's height, and a little (half its own width).
const PIECE = 0.7;
const REACH = 2.7;
const SPARE = 0.04;
// So many tufts between two pieces in sight are drawn with them, rather than the two apart.
const FEW = 60;

// Random numbers from a seed (O'Neill's PCG), the same on every GPU.
const RANDOM = `
float next(inout uint seed) {
  seed = seed * 747796405u + 2891336453u;

  uint word = ((seed >> ((seed >> 28u) + 4u)) ^ seed) * 277803737u;

  return float((word >> 22u) ^ word) / 4294967296.0;
}

vec2 heading(float a) {
  return vec2(sin(a), cos(a));
}
`;

// A blade of the tile: a strip of five steps that leaves its tuft outwards and curves. Every blade is drawn four times, one
// after the other, at its place and across the borders that it may cross, so that the tile goes on in itself.
const STRAND_VERTEX = `${HEADER}
out vec3 vAt;
flat out vec4 vKind;
flat out vec2 vWay;
${RANDOM}
void main() {
  int id = gl_InstanceID / 4;
  uint seed = uint(id) * 7919u + 17u;
  float level = float(id) / ${STRANDS}.0;
  float side = float(gl_VertexID % 2) * 2.0 - 1.0;
  float t = float(gl_VertexID / 2) / 5.0;
  // Its tuft (one of a jittered grid), or, for one in four, no tuft at all.
  uint tuft = uint(next(seed) * ${CLUMPS}.0);
  uint grown = tuft * 104729u + 5u;
  vec2 heart = (vec2(float(tuft % ${Math.sqrt(CLUMPS)}u), float(tuft / ${Math.sqrt(CLUMPS)}u)) + vec2(next(grown), next(grown))) / ${Math.sqrt(CLUMPS)}.0;
  float a = next(seed) * 6.2831853;
  float out1 = next(seed);
  float wide = mix(0.035, 0.075, next(grown));
  bool loose = next(seed) < 0.28;
  vec2 root = loose ? vec2(next(seed), next(seed)) : heart + heading(a) * wide * sqrt(out1) * 0.75;

  a += loose ? 0.0 : (next(seed) - 0.5) * 1.7;

  float reach = mix(0.035, 0.1, next(seed)) * (loose ? 0.8 : 0.55 + 0.6 * out1);
  float curve = (next(seed) - 0.5) * 1.9;
  float thick = mix(0.0016, 0.0034, next(seed)) * (1.0 - pow(t, 2.6)) * (0.7 + 0.6 * t);
  vec2 way = heading(a + curve * t);
  vec2 p = fract(root) + heading(a + curve * t * 0.5) * reach * t;
  int copy = gl_InstanceID % 4;

  p.x += (copy & 1) == 0 ? 0.0 : (fract(root.x) < 0.5 ? 1.0 : -1.0);
  p.y += (copy & 2) == 0 ? 0.0 : (fract(root.y) < 0.5 ? 1.0 : -1.0);
  p += vec2(way.y, -way.x) * side * thick;
  vAt = vec3(side, t, level);
  // How dry it is, how light, how steeply it rises.
  vKind = vec4(next(seed), next(seed), next(seed), next(seed));
  vWay = heading(a + curve * 0.5);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`;

// Red and green: how the blade is tilted, along itself (it rises, and droops at its tip) and to either side of its midrib;
// blue: how dry it is; alpha: how light, less at its foot and in the depth of the turf.
const STRAND_FRAGMENT = `${HEADER}
in vec3 vAt;
flat in vec4 vKind;
flat in vec2 vWay;
out vec4 outColor;

void main() {
  float rise = mix(0.9, 0.35, vKind.z) - 0.9 * vAt.y;
  vec2 tilt = -vWay * rise + vec2(vWay.y, -vWay.x) * (vAt.x * 0.4 + (vKind.w - 0.5) * 0.9);
  float rib = 1.0 + 0.16 * smoothstep(0.3, 0.0, abs(vAt.x)) - 0.1 * smoothstep(0.6, 1.0, abs(vAt.x));
  float light = mix(0.13, 1.0, pow(vAt.z, 1.5)) * mix(0.5, 1.0, smoothstep(0.0, 0.7, vAt.y)) * (0.7 + 0.6 * vKind.y) * rib;

  outColor = vec4(clamp(tilt, -1.0, 1.0) * 0.5 + 0.5, vKind.x, clamp(light * 0.75, 0.0, 1.0));
}
`;

// The sward's map: how young it is at a place, how dry, and how deep its green. (noise(p) is the scene's: smooth noise in the
// plane, from 0 to 1. uField: where the meadow begins, and 1 / its size.)
const MAP_FRAGMENT = noise => `${HEADER}
${noise}
in vec2 vUv;
uniform vec4 uField;
out vec4 outColor;

void main() {
  vec2 p = uField.xy + vUv / uField.zw;

  outColor = vec4(noise(p * 0.8 + 7.0) * 0.55 + noise(p * 2.9) * 0.45, noise(p * 1.5 + 3.0) * 0.65 + noise(p * 5.3 + 1.0) * 0.35,
    noise(p * 1.9 + 11.0) * 0.6 + noise(p * 7.7 + 5.0) * 0.4, 1.0);
}
`;

// The sward at a place, from its map. Then the colour of a blade of it, from how light it is and its own part (0 to 1, the last
// being straw).
const SWARD = `
uniform vec3 uLeaf;
uniform vec3 uYoung;
uniform vec3 uStraw;
uniform sampler2D uSward;
uniform vec4 uField;

vec3 sward(vec2 p) {
  vec3 s = texture(uSward, (p - uField.xy) * uField.zw).rgb;

  // (Only some of it is dry: so steep a step would lose too much on the map.)
  return vec3(s.x, smoothstep(0.5, 0.78, s.y), s.z);
}

vec3 blade(float light, float own, vec3 s) {
  vec3 green = mix(uLeaf, uYoung, clamp(own * 0.75 + 1.3 * s.x - 0.55, 0.0, 1.0)) * mix(0.72, 1.2, s.z);

  return mix(green, uStraw, 0.85 * smoothstep(0.95 - 0.3 * s.y, 1.0 - 0.12 * s.y, own)) * light;
}
`;

// The turf at a point of the ground, for the scene's own shader: its colour, how light it is there, its normal. The tile is
// laid twice, turned and in another size, and one or the other lies on top, so that nobody sees it come again.
export const TURF = `${SWARD}
uniform sampler2D uTurf;

struct Turf {
  vec3 albedo;
  float light;
  vec3 n;
};

Turf turf(vec2 p, vec3 s) {
  vec2 q = vec2(0.8 * p.x - 0.6 * p.y, 0.6 * p.x + 0.8 * p.y);
  vec4 a = texture(uTurf, p / ${TILE.toFixed(3)});
  vec4 b = texture(uTurf, q / ${(TILE * 1.27).toFixed(3)} + 0.37);
  float which = smoothstep(-0.12, 0.12, noise(p * 6.5 + 2.0) - 0.5 + 0.35 * (b.a - a.a));
  vec2 tilt = mix(a.rg * 2.0 - 1.0, mat2(0.8, -0.6, 0.6, 0.8) * (b.rg * 2.0 - 1.0), which);
  float light = mix(a.a, b.a, which) / 0.75;

  return Turf(blade(light, mix(a.b, b.b, which), s), light, normalize(vec3(tilt.x, 0.85, tilt.y)));
}
`;

// A tuft: its place, height and turn; its seed, how far apart its blades stand and how far they lean, how dry it is. The
// blades go out from its middle to all sides, rise, bend and droop, each a little differently. They are never thinner than a
// pixel shows. `land` is the scene's own GLSL: its noise, the height of its ground, its sun and its mist.
const blades = land => `
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aTuft;
layout(location = 4) in vec4 aKind;
uniform float uWind;
uniform float uWide;
out vec3 vColor;
out float vAcross;
out float vThere;
${SKY}${land}${SWARD}${RANDOM}
void main() {
  float t = aPosition.y;
  uint seed = uint(aKind.x * 65535.0) * 31u + uint(aPosition.z) * 977u;
  float a = aTuft.w + aPosition.z * 2.399963 + next(seed) * 0.9;
  float own = next(seed);
  float tall = aTuft.z * mix(0.5, 1.15, next(seed));
  float lean = aKind.z * mix(0.15, 1.1, next(seed));
  float droop = mix(0.1, 0.75, next(seed));
  float thick = mix(0.0011, 0.0019, next(seed));
  // (One in a dozen is a stalk: taller, thinner, straighter and dry.)
  float stalk = step(0.92, own) * step(0.035, aTuft.z);
  vec2 out2 = heading(a);
  vec2 foot = aTuft.xy + out2 * aKind.y * next(seed);
  float moment = uCamera.w * (1.0 - uMisc.y);
  float gust = uWind * (noise(foot * 1.1 - vec2(0.12, 0.75) * moment) - 0.35 + 0.16 * sin(moment * 4.3 + aKind.x * 40.0 + foot.y * 9.0));

  tall *= 1.0 + 0.55 * stalk;
  thick *= 1.0 - 0.35 * stalk;
  lean *= 1.0 - 0.6 * stalk;
  droop *= 1.0 - 0.7 * stalk;

  vec2 bend = out2 * (lean * t + droop * t * t) + vec2(0.25, 1.0) * gust * t * t;
  float up = t / sqrt(1.0 + dot(bend, bend) * 0.8);
  vec3 p = vec3(foot.x, ground(foot) - 0.003, foot.y) + tall * vec3(bend.x, up, bend.y) * vec3(up / max(t, 1e-3), 1.0, up / max(t, 1e-3));
  vec3 along = normalize(vec3(out2.x * (lean + 2.0 * droop * t), 1.0 - 0.8 * droop * t, out2.y * (lean + 2.0 * droop * t)));
  vec3 v = normalize(uCamera.xyz - p);
  vec3 across = normalize(cross(along, vec3(out2.x, 0.15, out2.y)));

  // (It turns its broad side a little to whoever looks.)
  across = normalize(across + 0.8 * normalize(cross(along, v)) * sign(dot(across, cross(along, v))));

  float pixel = 2.0 * uViewport.w * length(uCamera.xyz - p) / uProj[1][1];
  float half1 = max(thick * uWide, 0.42 * pixel) * (1.0 - pow(t, 2.2));

  p += across * aPosition.x * half1;

  vec3 n = cross(across, along);

  n *= dot(n, v) < 0.0 ? -1.0 : 1.0;

  // Dark at its foot, where the others stand round it. The sun shines on it or through it.
  vec3 s = sward(foot);
  vec3 albedo = blade(mix(0.4, 1.12, t), max(own, aKind.w), s);
  vec3 l = uLightDir.xyz;
  vec3 soft = normalize(n + vec3(0.0, 0.9, 0.0));
  vec3 sun = uLightColor.rgb * uLightDir.w * sunlit(vec3(foot.x, p.y, foot.y)) * mix(0.35, 1.0, t);
  float open = sheltered(foot) * mix(0.35, 1.0, t);
  float facing = dot(n, l);
  vec3 light = sun * (0.55 * max(dot(soft, l), 0.0) + (facing > 0.0 ? vec3(0.45 * facing) : vec3(0.5, 0.52, 0.14) * -facing));

  light += irradiance(soft) * open;

  vec3 color = albedo * light / 3.14159 + sun * pow(max(dot(n, normalize(l + v)), 0.0), 24.0) * 0.03 * t;

  for (int i = 0; i < int(uFloor.w); i++) {
    vec4 lamp = uPoint[2 * i];
    vec3 to = lamp.xyz - p;
    float d2 = dot(to, to);
    float window = max(1.0 - (d2 * d2) / (lamp.w * lamp.w * lamp.w * lamp.w), 0.0);

    color += albedo / 3.14159 * uPoint[2 * i + 1].rgb * (0.5 + 0.5 * dot(soft, to) / sqrt(d2)) * window * window / (d2 + 1.0);
  }

  vColor = mix(uFog.rgb, color, exp(-uFog.w * length(uCamera.xyz - p)));
  vThere = edgeFade(foot);
  vAcross = aPosition.x;
  gl_Position = uViewProj * vec4(p, 1.0);
}
`;

// (A light line along its midrib, where it is wide enough to have one.)
const BLADE_FRAGMENT = `
in vec3 vColor;
in float vAcross;
in float vThere;

void main() {
  writeFading(vColor * (1.0 + 0.14 * (smoothstep(0.35, 0.0, abs(vAcross)) - 0.4) * (1.0 - smoothstep(0.3, 1.0, fwidth(vAcross)))), vThere, 1.0);
}
`;

// The blades of a tuft: strips of two steps and a tip; x across, y along, z which blade.
function tuftMesh() {
  const positions = [];
  const indices = [];

  for (let b = 0; b < BLADES; b++) {
    const o = b * 5;

    positions.push(-1, 0, b, 1, 0, b, -1, 0.5, b, 1, 0.5, b, 0, 1, b);
    indices.push(o, o + 1, o + 2, o + 2, o + 1, o + 3, o + 2, o + 3, o + 4);
  }

  return { positions: new Float32Array(positions), normals: new Float32Array(positions.length), indices: new Uint16Array(indices), extra: null };
}

// Sorts the first `most` tufts of a list into the pieces of the meadow, row after row of them: the tufts in that order, and of each
// piece which of them are its own and the ball that holds all their blades.
function cut(list, most, [x0, z0], height) {
  const lots = new Map();

  for (let i = 0; i < most; i++) {
    const tuft = list.subarray(i * TUFT, (i + 1) * TUFT);
    const [row, column] = [tuft[1] - z0, tuft[0] - x0].map(v => Math.floor(v / PIECE));
    const key = row * 1000 + column;

    lots.set(key, lots.get(key) || []);
    lots.get(key).push(tuft);
  }

  const data = new Float32Array(most * TUFT);
  let first = 0;
  const pieces = [...lots].sort((a, b) => a[0] - b[0]).map(([, own]) => {
    const feet = own.map(([x, z]) => [x, height(x, z), z]);
    const middle = [0, 1, 2].map(k => (Math.min(...feet.map(p => p[k])) + Math.max(...feet.map(p => p[k]))) / 2);
    const radius = Math.max(...feet.map((p, i) => Math.hypot(...p.map((v, k) => v - middle[k])) + REACH * own[i][2] + own[i][5])) + SPARE;

    own.forEach((tuft, i) => data.set(tuft, (first + i) * TUFT));
    first += own.length;

    return { first: first - own.length, count: own.length, x: middle[0], y: middle[1], z: middle[2], radius };
  });

  return { data, pieces };
}

// The meadow of a scene. `tufts` are lists of tufts, TUFT numbers each (x, z, height, turn, seed from 0 to 1, how far apart its
// blades stand, how far they lean, how dry it is), in a random order: those at the water, which are seen in it, and the
// others. `area`: how far the ground goes, [x0, z0, x1, z1]; `height(x, z)`: how high it is. `noise` is the scene's GLSL for
// noise(p), and `land` that for ground(p), sheltered(p), edgeFade(p) and sunlit(world).
export function createMeadow(engine, { noise, land, area, height, tufts }) {
  const { gl } = engine;
  const colors = {};
  const field = [area[0], area[1], 1 / (area[2] - area[0]), 1 / (area[3] - area[1])];
  let gpu = null;

  // The tile, painted as soon as its program is there.
  function createTile() {
    gl.activeTexture(gl.TEXTURE0 + UNIT);

    const tile = createTexture(gl, {
      width: SIZE, height: SIZE, internalFormat: gl.RGBA8, format: gl.RGBA, type: gl.UNSIGNED_BYTE, filter: gl.LINEAR_MIPMAP_LINEAR, wrap: gl.REPEAT,
    });
    const { program } = engine.link(STRAND_VERTEX, STRAND_FRAGMENT);

    engine.once(() => paint(tile, program));

    return tile;
  }

  // Paints it, its edges smoothed in a multisampled buffer.
  function paint(tile, program) {
    const [many, one] = [gl.createFramebuffer(), gl.createFramebuffer()];
    const buffer = gl.createRenderbuffer();

    gl.bindRenderbuffer(gl.RENDERBUFFER, buffer);
    gl.renderbufferStorageMultisample(gl.RENDERBUFFER, Math.min(4, gl.getParameter(gl.MAX_SAMPLES)), gl.RGBA8, SIZE, SIZE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, one);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tile, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, many);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, buffer);
    gl.viewport(0, 0, SIZE, SIZE);
    [gl.DEPTH_TEST, gl.CULL_FACE, gl.BLEND].forEach(state => gl.disable(state));
    // (Under the blades: dead leaves in the dark.)
    gl.clearColor(0.5, 0.5, 0.9, 0.07);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(program);
    gl.bindVertexArray(null);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 12, STRANDS * 4);
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, many);
    gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, one);
    gl.blitFramebuffer(0, 0, SIZE, SIZE, 0, 0, SIZE, SIZE, gl.COLOR_BUFFER_BIT, gl.NEAREST);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.deleteFramebuffer(many);
    gl.deleteFramebuffer(one);
    gl.deleteRenderbuffer(buffer);
    gl.deleteProgram(program);
    gl.activeTexture(gl.TEXTURE0 + UNIT);
    gl.bindTexture(gl.TEXTURE_2D, tile);
    gl.generateMipmap(gl.TEXTURE_2D);

    const slant = gl.getExtension('EXT_texture_filter_anisotropic');

    if (slant) {
      gl.texParameterf(gl.TEXTURE_2D, slant.TEXTURE_MAX_ANISOTROPY_EXT, 4);
    }
  }

  // The sward's map, painted as soon as its program is there.
  function createMap() {
    const [width, height] = [area[2] - area[0], area[3] - area[1]].map(v => Math.round(v * FINE));

    gl.activeTexture(gl.TEXTURE0 + MAP_UNIT);

    const map = createTexture(gl, { width, height, internalFormat: gl.RGB10_A2, format: gl.RGBA, type: gl.UNSIGNED_INT_2_10_10_10_REV });
    const surveyor = engine.link(FULLSCREEN, MAP_FRAGMENT(noise));

    engine.once(() => survey(map, width, height, surveyor));

    return map;
  }

  function survey(map, width, height, { program, uniforms }) {
    const target = createFramebuffer(gl, map);

    gl.bindFramebuffer(gl.FRAMEBUFFER, target);
    gl.viewport(0, 0, width, height);
    [gl.DEPTH_TEST, gl.CULL_FACE, gl.BLEND].forEach(state => gl.disable(state));
    gl.useProgram(program);
    gl.uniform4fv(uniforms.uField, field);
    gl.bindVertexArray(null);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.deleteFramebuffer(target);
    gl.deleteProgram(program);
  }

  const wear = uniforms => {
    gl.uniform3fv(uniforms.uLeaf, colors.leaf);
    gl.uniform3fv(uniforms.uYoung, colors.young);
    gl.uniform3fv(uniforms.uStraw, colors.straw);
    gl.uniform4fv(uniforms.uField, field);
    gl.activeTexture(gl.TEXTURE0 + MAP_UNIT);
    gl.bindTexture(gl.TEXTURE_2D, gpu.map);
  };

  // The first `most` tufts of a list, but for the pieces out of sight. (Those that follow one another go in one call, and so do
  // two with only a few tufts between them.)
  function drawTufts(lot, most) {
    if (lot.most !== most) {
      const { data, pieces } = cut(lot.list, most, area, height);

      gl.bindBuffer(gl.ARRAY_BUFFER, lot.instances.buffer);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      Object.assign(lot, { most, pieces });
    }

    let from = 0;
    let end = 0;

    for (let i = 0; i <= lot.pieces.length; i++) {
      const piece = lot.pieces[i];

      if (piece && !engine.sees(piece.x, piece.y, piece.z, piece.radius)) {
        continue;
      }

      if (end && (!piece || piece.first - end > FEW)) {
        beginWith(gl, lot.mesh, lot.instances, from);
        drawMesh(gl, lot.mesh, end - from);
        end = 0;
      }

      if (piece) {
        from = end ? from : piece.first;
        end = piece.first + piece.count;
      }
    }
  }

  return {
    samplers: { uTurf: UNIT, uSward: MAP_UNIT },
    // The colours of the grass, after a photograph of a meadow in June; by night cooler.
    dress(dark) {
      Object.entries({ leaf: '#7d8f35', young: '#afbd52', straw: '#c8b47c' }).forEach(([key, hex]) => {
        colors[key] = linearRgb(hex, []).map((v, i) => v * (dark ? [0.36, 0.52, 0.62][i] : 1));
      });
    },
    gpu() {
      const mesh = tuftMesh();

      gpu = {
        tile: createTile(),
        map: createMap(),
        program: engine.program({ vertex: blades(`${noise}${land}`), fragment: BLADE_FRAGMENT, samplers: { uGround: 8, uSward: MAP_UNIT } }).color,
        tufts: tufts.map(list => {
          const instances = {
            buffer: createBuffer(gl, gl.ARRAY_BUFFER, list), stride: TUFT * 4,
            attributes: [{ location: 3, size: 4, offset: 0 }, { location: 4, size: 4, offset: 16 }],
          };

          return { list, instances, mesh: createMesh(gl, mesh, instances), most: 0, pieces: [] };
        }),
      };
    },
    // The turf and its colours, for a program of the scene (the one in use) that has TURF.
    bind(uniforms) {
      gl.activeTexture(gl.TEXTURE0 + UNIT);
      gl.bindTexture(gl.TEXTURE_2D, gpu.tile);
      wear(uniforms);
    },
    // The tufts: on a small canvas fewer, each blade a little wider; in the water's reflection only those that stand at it.
    draw(pass) {
      const { program, uniforms } = gpu.program;
      const share = Math.min(1, Math.max(0.3, engine.renderHeight / 700));

      gl.useProgram(program);
      wear(uniforms);
      gl.uniform1f(uniforms.uWind, engine.still ? 0 : 0.5);
      gl.uniform1f(uniforms.uWide, 1 / Math.sqrt(share));
      gl.disable(gl.CULL_FACE);
      gpu.tufts.slice(0, pass === 'reflection' ? 1 : 2).forEach(lot => drawTufts(lot, Math.ceil((lot.list.length / TUFT) * share)));
      gl.enable(gl.CULL_FACE);
    },
  };
}
