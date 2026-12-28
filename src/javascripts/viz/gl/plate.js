// The plate. In a film what stands still behind the actors is shot once, on a plate, and the actors are laid over it. So here: as long
// as the reader does not turn the view, all of a scene that never moves (trees, grass, stones, the ground) looks the same in every
// frame, and it is most of what a frame costs. It is drawn once, when the view has come to rest, and then only looked up.
//
// What moves goes behind a blade of grass here and before one there, so the plate keeps more than a picture. A pixel of the
// multisampled target has four samples, each with a colour and a depth, and the plate has the same four: the still part of the scene is
// drawn four times, each time moved by a part of a pixel, so that the middles of the pixels lie where the graphics card has one of its
// samples. (All four have a colour worked out for themselves, where the direct way works out one for a pixel of a surface: edges and
// fine grain come out smoother.) Where they lie in the pixel is up to the graphics card, and so it is measured, once (measure). A card
// that does it in any other way has no plate, and draws everything in every frame.
//
// Then a frame is: the plate as a picture (the mean of its samples); the water, drawn straight onto it; and round each of those who move a
// rectangle of the multisampled target, with them, and what has been drawn already behind them (SEEN), put into the picture at last. The
// programs of all that is drawn over the plate end by looking which of its samples lie in front of them, and mix those in (OVER).
//
// The plate is lit without the shadows of those who move. They are laid on it afterwards: where such a shadow may fall (cast) the shadow
// map is asked what they alone take away of the sun, and how much of the plate's light is the sun's is known from one more picture, without
// it (uDim). What is left of the light is kept, for as long as nobody moves (uLeft).
//
// Nor does the mist stand still. The plate stands in that of the moment when it was drawn, and is seen through that of now (drifted,
// mist.js). The picture of it (uMean) is kept as it looks now: under the shadows of those who move it is made anew whenever they have
// moved, and everywhere else a few rows of tiles in every frame.
import { createFramebuffer, createProgram, createRenderbuffer, createTexture } from './gpu';
import { mat4, multiply } from './math';
import { MIST_UNIT, THEN_UNIT } from './mist';
import { FRAME, FULLSCREEN, HEADER, LIGHTING, SHADOW_FRAGMENT } from './shaders';
import { enclose } from './sight';

// Its texture units: beyond the first seventeen, which the scenes use. (Those of uDim and the settled shadows are only its own.)
export const PLATE_UNITS = { uPlate: 17, uPlateDepth: 18, uMean: 19, uLeft: 20, uNearest: 21, uThen: THEN_UNIT, uPicture: 26 };
const UNITS = { ...PLATE_UNITS, uDim: 22, uSettledMap: 23, uSettledDepth: 24 };
export const SETTLED_UNITS = [UNITS.uSettledMap, UNITS.uSettledDepth];
const SAMPLES = 4;
// The size of a tile, in pixels: what is new in a frame is found by these.
const TILE = 16;
// What a rectangle of its own costs, in tiles: two that together would cover no more than so many besides are one.
const APART = 40;
// So many frames the view must have stood still before the plate is begun.
const REST = 3;
// In so many frames all rows of tiles have come round once, where the mist drifts. (It is slow: in that time no pixel changes by a step.)
const ROUND = 16;
// How far the edge of a shadow reaches: at least, for each unit of the way that it falls, and at most (shaders.js, shadowAt, for a map
// of 1024 texels over the scene's ball).
const SOFT = [0.012, 0.1, 0.15];

// How the plate is read. A colour is kept as it is written (compressed, shaders.js); less a part of its light it is another.
const READ = `
uniform highp sampler2DArray uPlate;
uniform highp sampler2DArray uPlateDepth;
uniform highp sampler2D uMean;
uniform highp sampler2D uLeft;
uniform highp sampler2D uNearest;

float most(vec3 c) {
  return max(max(c.r, c.g), c.b);
}

vec3 decoded(vec3 c) {
  return c / max(1.0 - most(c), 1e-3);
}

// How far into the mist a depth lies, of 0 to 1 (less than 0: before it).
float into(float depth) {
  return (uProj[3][2] / (depth * 2.0 - 1.0 + uProj[2][2]) - uMist.x) * uMist.y;
}

#ifdef MIST
uniform highp sampler3D uThen;

// What was seen through the mist that the plate stands in, through that of now.
vec3 drifted(vec3 c, float deep) {
  vec3 q = vec3(gl_FragCoord.xy * uViewport.zw, deep - 0.5 / uMist.z);
  vec4 clear = vec4(0.0, 0.0, 0.0, 1.0);
  float there = clamp(deep * uMist.z, 0.0, 1.0);
  vec4 then = mix(clear, textureLod(uThen, q, 0.0), there);
  vec4 now = mix(clear, textureLod(uAir, q, 0.0), there);

  return max(c - then.rgb, 0.0) * now.a / max(then.a, 0.01) + now.rgb;
}
#endif

// What the plate showed at this depth, as it looks now: with so much of its light left, and in the mist of now.
vec3 plated(vec3 c, float depth, vec3 left) {
  c = decoded(c) * left;
#ifdef MIST
  float deep = into(depth);

  if (deep > 0.0) {
    c = drifted(c, deep);
  }
#endif

  return c / (1.0 + most(c));
}

// Where sample i lies, from the middle of the pixel.
vec2 aside(int i) {
  return i % 2 == 0 ? uSamples[i / 2].xy : uSamples[i / 2].zw;
}
`;

// What the programs of a scene with a plate have besides. buried(), at the beginning: whether all of the plate lies before the water in
// this pixel, which has its colour then, and is done. among(), at the end: mixes what has been written with those samples of the
// plate that lie in front.
export const OVER = `${READ}
bool buried() {
  vec4 plate = uOver.x > 0.5 ? texelFetch(uMean, ivec2(gl_FragCoord.xy), 0) : vec4(0.0);

  // (So it is for all four pixels of a quad or for none: how anything changes from one to the next is known only where all four go on.)
  if (plate.a < 0.5) {
    return false;
  }

  outColor = vec4(plate.rgb, 1.0);

  return true;
}

void among() {
  // (How the depth changes is taken before the branch, which not all the neighbours may go into.)
  vec2 slope = vec2(dFdx(gl_FragCoord.z), dFdy(gl_FragCoord.z));

  if (uOver.x > 0.5) {
    ivec2 p = ivec2(gl_FragCoord.xy);
    float nearest = texelFetch(uNearest, p, 0).r;

    if (gl_FragCoord.z + 0.5 * (abs(slope.x) + abs(slope.y)) > nearest) {
      vec4 before = vec4(0.0);

      for (int i = 0; i < 4; i++) {
        if (gl_FragCoord.z + dot(slope, aside(i)) > texelFetch(uPlateDepth, ivec3(p, i), 0).r) {
          before += vec4(texelFetch(uPlate, ivec3(p, i), 0).rgb, 1.0);
        }
      }

      // (They are of one thing, or as good as: all of them are as far off as the nearest.)
      if (before.a > 0.0) {
        outColor.rgb = mix(outColor.rgb, plated(before.rgb / before.a, nearest, texelFetch(uLeft, p, 0).rgb), 0.25 * before.a);
      }
    }
  }
}
`;

// For what is drawn once more among the samples: what the picture has there already.
export const SEEN = `
uniform highp sampler2D uPicture;

void main() {
  outColor = texelFetch(uPicture, ivec2(gl_FragCoord.xy), 0);
}
`;

// Rectangles, in tiles.
const AREAS = `${HEADER}
layout(location = 0) in vec4 aArea;
uniform vec2 uStep;
uniform float uFar;

void main() {
  gl_Position = vec4(mix(aArea.xy, aArea.zw, vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1))) * uStep - 1.0, uFar, 1.0);
}
`;

// The plate as it looks now: the mean of its samples.
const PICTURE = mist => `${HEADER}${mist ? '#define MIST\nuniform highp sampler3D uAir;\n' : ''}${FRAME}${READ}
out vec4 outColor;

void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  vec3 left = texelFetch(uLeft, p, 0).rgb;
  vec3 sum = vec3(0.0);

  for (int i = 0; i < 4; i++) {
    sum += plated(texelFetch(uPlate, ivec3(p, i), 0).rgb, texelFetch(uPlateDepth, ivec3(p, i), 0).r, left);
  }

  outColor = vec4(sum * 0.25, 1.0);
}
`;

const COPY = `${HEADER}
out vec4 outColor;
${SEEN}`;

// What is left of the plate's light where those who move stand before the sun: the share of it that comes through with them, against
// that without them. It is found as in shadowAt (shaders.js), for the four samples of a pixel in turn.
const CAST = `${HEADER}${FRAME}${LIGHTING}
uniform highp sampler2DArray uPlateDepth;
uniform highp sampler2D uDim;
uniform sampler2DShadow uSettledMap;
uniform sampler2D uSettledDepth;
uniform mat4 uToLight;
out vec4 outColor;

void main() {
  ivec2 pixel = ivec2(gl_FragCoord.xy);
  vec3 lift = (uLightViewProj * vec4(0.0, uMisc.z, 0.0, 0.0)).xyz * 0.5 - vec3(0.0, 0.0, uShadow.y);
  vec3 at[4];
  float angle = ign(gl_FragCoord.xy) * 6.2831853;
  mat2 spin = mat2(cos(angle), sin(angle), -sin(angle), cos(angle));
  vec3 found = vec3(0.0);
  float light = 1.0;

  for (int i = 0; i < 4; i++) {
    vec2 aside = i % 2 == 0 ? uSamples[i / 2].xy : uSamples[i / 2].zw;
    vec4 q = uToLight * vec4(vec3((gl_FragCoord.xy + aside) * uViewport.zw, texelFetch(uPlateDepth, ivec3(pixel, i), 0).r) * 2.0 - 1.0, 1.0);

    at[i] = q.xyz / q.w * 0.5 + 0.5 + lift;
  }

  // (Beyond the map nothing is found: it is read at its edge there, where all is far.)
  for (int i = 0; i < 6; i++) {
    vec3 q = at[i & 3];
    vec2 p = q.xy + spin * SEEK[i] * 18.0 * uShadow.x;
    float d = texture(uShadowDepth, p).r;

    found += d < q.z && d < texture(uSettledDepth, p).r ? vec3(1.0, d, q.z) : vec3(0.0);
  }

  found = vec3(shared(found.xy), shared(found.zz).x);

  if (found.x > 0.1) {
    float penumbra = clamp((found.z - found.y) / found.x * uLightColor.w * 1.25, 1.4, 20.0) * uShadow.x;
    vec2 sum = vec2(0.0);

    for (int i = 0; i < 12; i++) {
      vec3 p = vec3(at[i & 3].xy + spin * TAPS[i] * penumbra, at[i & 3].z);

      sum += vec2(texture(uShadowMap, p), texture(uSettledMap, p));
    }

    light = sum.y > 0.01 ? min(sum.x / sum.y, 1.0) : 1.0;
  }

  outColor = vec4(mix(texelFetch(uDim, pixel, 0).rgb, vec3(1.0), clamp(shared(vec2(light)).x, 0.0, 1.0)), 1.0);
}
`;

// How much of the plate's light is left where the sun does not come: of the first of its samples.
const DIM = `${HEADER}${FRAME}${READ}
out vec4 outColor;

void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);

  outColor = vec4(clamp(decoded(texelFetch(uMean, p, 0).rgb) / max(decoded(texelFetch(uPlate, ivec3(p, 0), 0).rgb), vec3(1e-5)), 0.0, 1.0), 1.0);
}
`;

// The plate as a picture; as its depth that of the nearest sample; and as its alpha whether it lies before the water with all of its samples
// here and in the other three pixels of the quad (buried()). uHigh and uDeep give the height of a point on the screen; the waves stay
// below uTop.
const GATHER = `${HEADER}${FRAME}
uniform highp sampler2DArray uPlate;
uniform highp sampler2DArray uPlateDepth;
uniform vec4 uHigh;
uniform vec4 uDeep;
uniform float uTop;
out vec4 outColor;

void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  vec3 sum = vec3(0.0);
  float nearest = 1.0;
  float before = 1.0;

  for (int i = 0; i < 4; i++) {
    sum += texelFetch(uPlate, ivec3(p, i), 0).rgb;
    nearest = min(nearest, texelFetch(uPlateDepth, ivec3(p, i), 0).r);
  }

  for (int i = 0; i < 16; i++) {
    ivec2 q = min(p / 2 * 2 + ivec2(i & 1, (i >> 1) & 1), ivec2(uViewport.xy) - 1);
    vec4 at = vec4(vec3((vec2(q) + 0.5) * uViewport.zw, texelFetch(uPlateDepth, ivec3(q, i >> 2), 0).r) * 2.0 - 1.0, 1.0);

    before *= step(uTop, dot(uHigh, at) / dot(uDeep, at));
  }

  outColor = vec4(sum * 0.25, before);
  gl_FragDepth = nearest;
}
`;

// Sixteen pixels in a row, each covered from its left side (or, in the second row, from below) a sixteenth further than the one before.
const EDGES = `${HEADER}
void main() {
  float k = float(gl_InstanceID % 16);
  vec2 c = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));
  float part = (k + 0.5) / 16.0;

  gl_Position = vec4((gl_InstanceID < 16 ? vec2(k + c.x * part, c.y) : vec2(k + c.x, 1.0 + c.y * part)) / vec2(16.0, 2.0) * 2.0 - 1.0, 0.0, 1.0);
}
`;

const WHITE = `${HEADER}
out vec4 outColor;

void main() {
  outColor = vec4(1.0);
}
`;

// (`mist`: whether the scene has one.)
export function createPlate(gl, mist) {
  const own = { ...UNITS, uShadowMap: 6, uShadowDepth: 7, uAir: MIST_UNIT };
  const programs = {
    areas: createProgram(gl, AREAS, SHADOW_FRAGMENT),
    picture: createProgram(gl, AREAS, PICTURE(mist), own),
    copy: createProgram(gl, AREAS, COPY, own),
    cast: createProgram(gl, AREAS, CAST, own),
    dim: createProgram(gl, FULLSCREEN, DIM, own),
    gather: createProgram(gl, FULLSCREEN, GATHER, own),
    edges: createProgram(gl, EDGES, WHITE),
  };
  const empty = gl.createVertexArray();
  const buffer = gl.createBuffer();
  const vao = gl.createVertexArray();
  const viewProj = mat4();
  const inverse = mat4();
  const toLight = mat4();
  // How large the picture is that it was begun for; and how large its textures are.
  let begun = [0, 0];
  let size = { width: 0, height: 0, columns: 0, rows: 0 };
  let targets = null;
  // What is bound where there is no plate.
  let nothing = null;
  let rested = 0;
  // By tiles: where something moves and where its shadow may fall, now and in the last frame; those whose picture of the plate is to be
  // made anew; and those that need it again in the frame.
  let moving = null;
  let moved = null;
  let shaded = null;
  let shadedBefore = null;
  let due = null;
  let again = null;
  let recast = false;
  let round = 0;
  // Rectangles for the graphics card, in tiles: how many there are of those with something that moves, after them of `due`, and of `again`.
  let list = new Uint16Array(0);
  const count = [0, 0, 0];

  const plate = {
    programs: Object.values(programs),
    // Whether this graphics card can have one, once that is known; where its samples lie in the pixel, from its middle, in pixels.
    ok: false,
    measured: false,
    samples: new Float32Array(SAMPLES * 2),
    // Which of its pictures is next, and whether they are all there.
    step: 0,
    ready: false,
    fresh: true,
    // Where something moves: rectangles [x0, y0, x1, y1], in pixels.
    areas: [],
    measure,
    shows,
    restart,
    rests,
    resize,
    release,
    begin,
    dim,
    gather,
    cast,
    mark,
    renew,
    restore,
    read,
    open,
    behind,
    dispose,
  };

  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribDivisor(0, 1);
  gl.bindVertexArray(null);

  // Finds out how this graphics card cuts down the coverage: draws the sixteen edges with each share, and counts in every pixel how many
  // samples lie before the edge.
  function measure() {
    plate.measured = true;

    const [many, one] = [gl.createFramebuffer(), gl.createFramebuffer()];
    const samples = createRenderbuffer(gl, gl.RGBA8, 16, 2, SAMPLES);

    gl.activeTexture(gl.TEXTURE15);

    const picture = createTexture(gl, { width: 16, height: 2, internalFormat: gl.RGBA8, format: gl.RGBA, type: gl.UNSIGNED_BYTE });
    const pixels = new Uint8Array(16 * 2 * 4);

    gl.bindFramebuffer(gl.FRAMEBUFFER, one);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, picture, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, many);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, samples);

    const right = gl.getParameter(gl.SAMPLES) === SAMPLES;
    const count = (share, others) => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, many);
      gl.viewport(0, 0, 16, 2);
      [gl.DEPTH_TEST, gl.CULL_FACE, gl.BLEND].forEach(state => gl.disable(state));
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(programs.edges.program);
      gl.bindVertexArray(empty);
      gl.enable(gl.SAMPLE_COVERAGE);
      gl.sampleCoverage(share, others);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, 32);
      gl.disable(gl.SAMPLE_COVERAGE);
      gl.sampleCoverage(1, false);
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, many);
      gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, one);
      gl.blitFramebuffer(0, 0, 16, 2, 0, 0, 16, 2, gl.COLOR_BUFFER_BIT, gl.NEAREST);
      gl.bindFramebuffer(gl.FRAMEBUFFER, one);
      gl.readPixels(0, 0, 16, 2, gl.RGBA, gl.UNSIGNED_BYTE, pixels);

      return Array.from({ length: 32 }, (_, i) => Math.round((pixels[i * 4] * SAMPLES) / 255));
    };
    // Where the one sample lies that `more` has and `less` has not, along x and y; null if they do not differ by one sample.
    const between = (less, more) => {
      const at = [0, 16].map(from => {
        const steps = more.slice(from, from + 16).map((n, i) => n - less[from + i]);
        const first = steps.indexOf(1);

        return first >= 0 && steps.every((n, i) => n === (i >= first ? 1 : 0)) ? first / 16 - 0.5 : null;
      });

      return at.includes(null) ? null : at;
    };
    // From `less`, which has k samples, on to all of them: the way there, one after the other, or null.
    const climb = (less, k) => {
      if (k === SAMPLES) {
        return [];
      }

      for (const way of [[(k + 1) / SAMPLES, false], [1 - (k + 1) / SAMPLES, true]]) {
        const more = count(...way);
        const at = between(less, more);
        const rest = at && climb(more, k + 1);

        if (rest) {
          return [at, ...rest];
        }
      }

      return null;
    };
    const way = right ? climb(new Array(32).fill(0), 0) : null;
    // (Two that lie one above the other or side by side could be taken for one another.)
    const apart = way && [0, 1].every(axis => new Set(way.map(at => at[axis])).size === SAMPLES);

    plate.ok = Boolean(apart);

    if (apart) {
      way.forEach((at, i) => plate.samples.set(at, i * 2));
    }

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.bindTexture(gl.TEXTURE_2D, null);
    [many, one].forEach(framebuffer => gl.deleteFramebuffer(framebuffer));
    gl.deleteRenderbuffer(samples);
    gl.deleteTexture(picture);
    free();
  }

  // Whether the plate was begun for the view of this camera, and for a picture of width x height pixels.
  function shows(camera, width, height) {
    if (begun[0] !== width || begun[1] !== height) {
      return false;
    }

    for (let i = 0; i < 16; i++) {
      if (viewProj[i] !== camera.viewProj[i]) {
        return false;
      }
    }

    return true;
  }

  // Begins again, for the view of this camera (what stands still has changed, or is seen from elsewhere).
  function restart(camera, width, height) {
    begun = [width, height];
    viewProj.set(camera.viewProj);
    inverse.set(camera.inverse);
    plate.step = 0;
    plate.ready = false;
    plate.fresh = true;
    rested = 0;
  }

  // Whether the view has stood still for long enough. (Asked once a frame.)
  function rests() {
    rested += 1;

    return rested > REST;
  }

  function layers(internalFormat, width = size.width, height = size.height, depth = SAMPLES) {
    const texture = gl.createTexture();

    gl.bindTexture(gl.TEXTURE_2D_ARRAY, texture);
    [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(filter => gl.texParameteri(gl.TEXTURE_2D_ARRAY, filter, gl.NEAREST));
    [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(side => gl.texParameteri(gl.TEXTURE_2D_ARRAY, side, gl.CLAMP_TO_EDGE));
    gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 1, internalFormat, width, height, depth);

    return texture;
  }

  function flat(internalFormat, format, type, width = size.width, height = size.height) {
    return createTexture(gl, { width, height, internalFormat, format, type, filter: gl.NEAREST });
  }

  const framebuffers = () => [...targets.pictures, targets.whole, targets.mean, targets.dark, targets.shade];

  // Makes its textures for a picture of width x height pixels; false if the driver cannot draw into them.
  function resize(width, height) {
    if (targets && size.width === width && size.height === height) {
      return true;
    }

    release();
    size = { width, height, columns: Math.ceil(width / TILE), rows: Math.ceil(height / TILE) };
    [moving, moved, shaded, shadedBefore, due, again] = Array.from({ length: 6 }, () => new Uint8Array(size.columns * size.rows));
    list = new Uint16Array(size.columns * size.rows * 3 * 4);
    gl.activeTexture(gl.TEXTURE15);

    const color = layers(gl.RGBA16F);
    const depth = layers(gl.DEPTH_COMPONENT24);
    const mean = flat(gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT);
    const nearest = flat(gl.DEPTH_COMPONENT24, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT);
    const dark = flat(gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE);
    // (As a screen has them, for the steps between dark ones.)
    const shade = flat(gl.SRGB8_ALPHA8, gl.RGBA, gl.UNSIGNED_BYTE);
    const picture = k => {
      const framebuffer = gl.createFramebuffer();

      gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);

      if (k < 0) {
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, mean, 0);
      } else {
        gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, color, 0, k);
      }

      gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, depth, 0, Math.max(0, k));

      if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE) {
        return framebuffer;
      }

      gl.deleteFramebuffer(framebuffer);

      return null;
    };

    // (The first picture, without the sun, lies in `mean` until the light that is left without it is known.)
    targets = {
      textures: [color, depth, mean, shade, nearest, dark],
      pictures: [-1, 0, 1, 2, 3].map(picture),
      whole: createFramebuffer(gl, mean, nearest),
      mean: createFramebuffer(gl, mean),
      dark: createFramebuffer(gl, dark),
      shade: createFramebuffer(gl, shade),
    };
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, null);
    gl.bindTexture(gl.TEXTURE_2D, null);

    // (A driver that cannot draw into them now could not in the next frame either: everything is drawn in every frame then.)
    if (!framebuffers().every(Boolean)) {
      release();
      plate.ok = false;
      return false;
    }

    return true;
  }

  function release() {
    if (targets) {
      free();
      framebuffers().forEach(framebuffer => gl.deleteFramebuffer(framebuffer));
      targets.textures.forEach(texture => gl.deleteTexture(texture));
      targets = null;
    }

    plate.step = 0;
    plate.ready = false;
    plate.fresh = true;
  }

  // Binds its textures: [the four colours, their depths, the picture, what is left of the light, the nearest depths, that without the sun].
  function bind(textures) {
    textures.forEach((texture, i) => {
      gl.activeTexture(gl.TEXTURE0 + UNITS.uPlate + i);
      gl.bindTexture(i < 2 ? gl.TEXTURE_2D_ARRAY : gl.TEXTURE_2D, texture);
    });
  }

  // In their place such as hold nothing: where the scene is drawn into them they must not be bound (and something must).
  function free() {
    if (!nothing) {
      gl.activeTexture(gl.TEXTURE15);
      nothing = [layers(gl.RGBA8, 1, 1, 1), layers(gl.DEPTH_COMPONENT24, 1, 1, 1)];

      const one = flat(gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, 1, 1);

      nothing.push(one, one, one, one);
    }

    bind(nothing);
  }

  // Begins to draw picture k: 0 without the sun, 1 to 4 the samples; where its middles lie: at(k).
  function begin(k, backdrop) {
    free();
    gl.bindFramebuffer(gl.FRAMEBUFFER, targets.pictures[k]);
    gl.viewport(0, 0, size.width, size.height);
    gl.clearColor(backdrop[0], backdrop[1], backdrop[2], 0);
    gl.clearDepth(1);
    gl.depthMask(true);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  }

  function whole({ program }, framebuffer) {
    [gl.CULL_FACE, gl.BLEND].forEach(state => gl.disable(state));
    // (The depth is written as it comes, where there is one.)
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.ALWAYS);
    gl.depthMask(true);
    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
    gl.viewport(0, 0, size.width, size.height);
    gl.bindVertexArray(empty);
    gl.useProgram(program);
  }

  // Of its textures, all but the one at place i.
  const but = i => targets.textures.map((texture, k) => (k === i ? nothing[k] : texture));

  // How much light is left without the sun, once picture 1 is there.
  function dim() {
    bind(but(5));
    whole(programs.dim, targets.dark);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.depthFunc(gl.LEQUAL);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }

  // All pictures are there: they are one, for the frames to come. `water`: { height, swell } (engine.reflection), or null.
  function gather(water) {
    const u = programs.gather.uniforms;

    bind(but(2).map((texture, k) => (k === 4 ? nothing[4] : texture)));
    whole(programs.gather, targets.whole);
    gl.uniform4f(u.uHigh, inverse[1], inverse[5], inverse[9], inverse[13]);
    gl.uniform4f(u.uDeep, inverse[3], inverse[7], inverse[11], inverse[15]);
    gl.uniform1f(u.uTop, water ? water.height + water.swell : 1e9);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.depthFunc(gl.LEQUAL);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    bind(targets.textures);
    plate.ready = true;
    plate.fresh = true;
  }

  // The tiles that a box lies in: [column, row, column, row], the last ones not in it; null if it is out of the picture.
  function tiled([x0, y0, x1, y1]) {
    const area = [Math.max(0, Math.floor(x0 / TILE)), Math.max(0, Math.floor(y0 / TILE)),
      Math.min(size.columns, Math.ceil(x1 / TILE)), Math.min(size.rows, Math.ceil(y1 / TILE))];

    return area[0] < area[2] && area[1] < area[3] ? area : null;
  }

  function fill(tiles, [x0, y0, x1, y1]) {
    for (let row = y0; row < y1; row++) {
      tiles.fill(1, row * size.columns + x0, row * size.columns + x1);
    }
  }

  // The tiles as rectangles, into the list from place `at` on: runs along the rows, those of the same width one above the other as one.
  // Returns how many.
  function listed(tiles, at) {
    const { columns, rows } = size;
    let last = [];
    let n = 0;

    for (let row = 0; row < rows; row++) {
      const runs = [];

      for (let column = 0; column < columns; column++) {
        if (tiles[row * columns + column]) {
          const from = column;

          while (column < columns && tiles[row * columns + column]) {
            column += 1;
          }

          const under = last.find(o => list[o] === from && list[o + 2] === column);
          const o = under === undefined ? (at + n) * 4 : under;

          if (under === undefined) {
            list[o] = from;
            list[o + 1] = row;
            list[o + 2] = column;
            n += 1;
          }

          list[o + 3] = row + 1;
          runs.push(o);
        }
      }

      last = runs;
    }

    return n;
  }

  function send(many) {
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, list, gl.DYNAMIC_DRAW, 0, Math.max(1, many) * 4);
  }

  // Draws so many of the rectangles in the list, from this one on.
  function drawAreas({ program, uniforms }, first, many, far = 0) {
    gl.useProgram(program);
    gl.uniform2f(uniforms.uStep, (2 * TILE) / size.width, (2 * TILE) / size.height);
    gl.uniform1f(uniforms.uFar, far);
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.vertexAttribPointer(0, 4, gl.UNSIGNED_SHORT, false, 8, first * 8);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, many);
  }

  // The shadow map is new: what is left of the plate's light under the shadows of those who move. `movers(visit)`: see mark; `light`: the way
  // to the sun; `low`: the height under which no shadow is seen on the plate; `lightViewProj`: the shadow map's matrix.
  function cast(movers, light, low, lightViewProj) {
    [shadedBefore, shaded] = [shaded, shadedBefore];
    shaded.fill(0);
    movers((x, y, z, r, casts) => {
      const end = casts ? Math.max(0, y + r - low) / Math.max(0.1, light[1]) + r : -1;

      for (let t = 0; t <= end; t += Math.max(0.05, r)) {
        const box = [Infinity, Infinity, -Infinity, -Infinity];

        enclose(box, viewProj, size.width, size.height, x - light[0] * t, y - light[1] * t, z - light[2] * t,
          1.12 * r + Math.min(SOFT[2], SOFT[0] + SOFT[1] * (t + r)));

        const area = tiled(box);

        if (area) {
          fill(shaded, area);
        }
      }
    }, () => {});

    const many = listed(shaded, 0);

    send(many);
    multiply(toLight, lightViewProj, inverse);
    bind(but(3));
    gl.bindFramebuffer(gl.FRAMEBUFFER, targets.shade);
    gl.viewport(0, 0, size.width, size.height);
    gl.clearColor(1, 1, 1, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    [gl.DEPTH_TEST, gl.CULL_FACE, gl.BLEND].forEach(state => gl.disable(state));
    gl.useProgram(programs.cast.program);
    gl.uniformMatrix4fv(programs.cast.uniforms.uToLight, false, toLight);
    drawAreas(programs.cast, 0, many);
    recast = true;
  }

  // Finds out where the picture is another than in the last frame: `movers(visit, next)` calls visit(x, y, z, r, casts) for every ball in which
  // something lies that moves (casts: whether its shadow can fall on what stands still), and next() after the last ball of each thing.
  function mark(movers) {
    const areas = [];
    let box = [Infinity, Infinity, -Infinity, -Infinity];

    movers((x, y, z, r) => enclose(box, viewProj, size.width, size.height, x, y, z, r), () => {
      const area = tiled(box);

      if (area) {
        areas.push(area);
      }

      box = [Infinity, Infinity, -Infinity, -Infinity];
    });
    join(areas);

    [moved, moving] = [moving, moved];
    moving.fill(0);
    areas.forEach(area => fill(moving, area));

    round = (round + 1) % ROUND;

    for (let i = 0; i < again.length; i++) {
      due[i] = (recast && shadedBefore[i]) || ((recast || plate.fresh) && shaded[i]) || (mist && Math.floor(i / size.columns) % ROUND === round) ? 1 : 0;
      again[i] = plate.fresh || due[i] || moved[i] || moving[i] ? 1 : 0;
    }

    areas.forEach((area, i) => list.set(area, i * 4));
    count[0] = areas.length;
    count[1] = listed(due, count[0]);
    count[2] = listed(again, count[0] + count[1]);
    send(count[0] + count[1] + count[2]);
    plate.areas = areas.map(([x0, y0, x1, y1]) => [x0 * TILE, y0 * TILE, Math.min(size.width, x1 * TILE), Math.min(size.height, y1 * TILE)]);
    plate.fresh = false;
    recast = false;
  }

  // Makes one of any two that would cost more apart.
  function join(areas) {
    const much = ([x0, y0, x1, y1]) => (x1 - x0) * (y1 - y0);

    for (let i = 0; i < areas.length; i++) {
      for (let k = i + 1; k < areas.length; k++) {
        const [a, b] = [areas[i], areas[k]];
        const both = [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])];

        if (much(both) <= much(a) + much(b) + APART) {
          areas[i] = both;
          areas.splice(k, 1);
          k = i;
        }
      }
    }
  }

  // Makes the picture of the plate anew where it looks different by now.
  function renew() {
    if (count[1]) {
      bind(but(2));
      [gl.DEPTH_TEST, gl.CULL_FACE, gl.BLEND].forEach(state => gl.disable(state));
      gl.bindFramebuffer(gl.FRAMEBUFFER, targets.mean);
      gl.viewport(0, 0, size.width, size.height);
      // (Its alpha stays: see GATHER.)
      gl.colorMask(true, true, true, false);
      drawAreas(programs.picture, count[0], count[1]);
      gl.colorMask(true, true, true, true);
    }
  }

  // Into the picture of the frame (which is bound to be drawn into): that of the plate, where the last frame had something else, or this one
  // will.
  function restore() {
    bind(targets.textures);
    read(targets.textures[2]);
    [gl.DEPTH_TEST, gl.CULL_FACE, gl.BLEND].forEach(state => gl.disable(state));
    drawAreas(programs.copy, count[0] + count[1], count[2]);
    read(null);
  }

  // In the multisampled target, where nothing can be drawn as yet: opens the areas where something moves.
  function open() {
    gl.enable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);
    gl.depthFunc(gl.ALWAYS);
    gl.depthMask(true);
    gl.colorMask(false, false, false, false);
    drawAreas(programs.areas, 0, count[0], 1);
    gl.colorMask(true, true, true, true);
    gl.depthFunc(gl.LEQUAL);
  }

  // Puts the picture (which is to be read by SEEN too) behind all that has been drawn there.
  function behind() {
    gl.disable(gl.CULL_FACE);
    gl.depthMask(false);
    drawAreas(programs.copy, 0, count[0], 1);
    gl.depthMask(true);
  }

  // Gives the picture to be read; null: it is drawn into again.
  function read(picture) {
    gl.activeTexture(gl.TEXTURE0 + UNITS.uPicture);
    gl.bindTexture(gl.TEXTURE_2D, picture);
  }

  function dispose() {
    release();
    gl.deleteBuffer(buffer);
    [vao, empty].forEach(array => gl.deleteVertexArray(array));
    (nothing || []).forEach(texture => gl.deleteTexture(texture));
    nothing = null;
    plate.programs.forEach(entry => gl.deleteProgram(entry.program));
  }

  return plate;
}
