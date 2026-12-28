// Mist, and the light that falls through it: shafts of sun or of moonlight between the crowns of trees.
//
// How much light a point of the air sends to the eye depends on how thick the mist is there and on whether the sun reaches it.
// The second does not change while a scene is looked at (the light stands still, and so do the trees), so it is worked out once,
// when the scene starts, into a texture of three dimensions that lies along the light: what casts the shadows is drawn as the
// light sees it into a large depth map, and each cell of the texture keeps the share of the light that comes as far as it,
// averaged over the cell (the illuminated mass of the volumetric renderers, cached). The first changes all the time, as the mist
// drifts.
//
// Each frame the two are put together along the reader's rays, front to back, in a second texture that fills the camera's view
// (a grid of 160 x 96 columns, their cells further apart the further away: "froxels", Wronski 2014): the light that the mist
// has scattered towards the eye up to a cell, and the share of what lies behind that still comes through, by the law of Beer and
// Lambert, integrated exactly within each cell (Hillaire 2015); the light is scattered mostly onwards, so that the mist glows
// towards the sun (the phase function of Henyey and Greenstein). Seven cells are filled by one draw, one to each of the
// attachments of the framebuffer; the eighth carries the sum on to the next draw.
//
// Every surface of the scene then looks itself up in that texture, at its own pixel and its own distance (shaders.js, OUTPUT):
// hair, leaves and the edges that the multisampling smooths stand in the mist as they should, which a picture of the mist laid
// over the finished frame could not do. As no ray is random, nothing has to be averaged over frames: a picture that stands
// still (reduced motion) is right at once.
//
// Over a plate (plate.js), which stands in the mist as it was when it was drawn, the mist drifts on: it is worked out a draw a frame, one
// texture after the other (creep), and the plate's programs put the mist of now in the place of that of then (keep).
//
// Without float targets there is no mist, and the scene looks as it does without it.
//
// make() makes the textures that every frame fills anew, and release() gives them back, for a figure that has left the screen
// (engine.js). The light's texture stays: it is small, and takes the longest to work out.
import { cross, lookAt, mat4, multiply, normalize, ortho } from './math';
import { FRAME, FULLSCREEN, HEADER } from './shaders';

// The units on which the scene's programs find the mist (engine.js) and that in which the plate stands, and those of the passes here.
export const MIST_UNIT = 14;
export const THEN_UNIT = 25;
const UNITS = { uLit: 13, uPuffs: 12, uCarry: 15, uShadowMap: 15 };
const SMOOTH = 32;
// The cells of the light's texture: how wide they are, and how many lie one behind the other.
const CELL = 0.042;
const DEEP = 32;

// Noise that repeats, 0 to 1, on a cube of SMOOTH cells to a side: two octaves of smoothed random values.
function puffs() {
  const data = new Uint8Array(SMOOTH ** 3);
  const lattice = (n, seed) => {
    const values = new Float32Array(n ** 3);
    let s = seed;

    for (let i = 0; i < values.length; i++) {
      s = (s * 16807) % 2147483647;
      values[i] = s / 2147483647;
    }

    const at = (x, y, z) => values[((z % n) * n + (y % n)) * n + (x % n)];
    const ease = t => t * t * t * (t * (t * 6 - 15) + 10);
    const mix = (a, b, t) => a + (b - a) * t;

    return (x, y, z) => {
      const [i, j, k] = [x, y, z].map(v => Math.floor(v * n));
      const [u, v, w] = [x * n - i, y * n - j, z * n - k].map(ease);

      return mix(mix(mix(at(i, j, k), at(i + 1, j, k), u), mix(at(i, j + 1, k), at(i + 1, j + 1, k), u), v),
        mix(mix(at(i, j, k + 1), at(i + 1, j, k + 1), u), mix(at(i, j + 1, k + 1), at(i + 1, j + 1, k + 1), u), v), w);
    };
  };
  const coarse = lattice(4, 7);
  const fine = lattice(8, 23);

  for (let k = 0, o = 0; k < SMOOTH; k++) {
    for (let j = 0; j < SMOOTH; j++) {
      for (let i = 0; i < SMOOTH; i++) {
        const p = [i, j, k].map(v => (v + 0.5) / SMOOTH);

        data[o++] = Math.round(255 * (0.64 * coarse(...p) + 0.36 * fine(...p)));
      }
    }
  }

  return data;
}

// The share of the light that reaches a cell of the light's texture: sixteen places of the depth map within it and a little
// round it, each the comparison of four of its texels.
const LIT = `${HEADER}
uniform highp sampler2DShadow uShadowMap;
uniform vec2 uCell;
uniform float uDepth;
in vec2 vUv;
out vec4 outColor;

void main() {
  float light = 0.0;

  for (int i = 0; i < 16; i++) {
    light += texture(uShadowMap, vec3(vUv + (vec2(i % 4, i / 4) - 1.5) * 0.36 * uCell, uDepth));
  }

  outColor = vec4(light / 16.0);
}
`;

// `air` is the scene's own GLSL: float density(vec3 p, float beyond), how thick the mist is at a place of the scene (what it takes
// away of the light, per unit of length), so far beyond what the reader looks at; it can use puffs(p), the noise.
const fill = (air, per) => `${HEADER}
precision highp sampler3D;
${FRAME}
uniform sampler3D uLit;
uniform sampler3D uPuffs;
uniform sampler2D uCarry;
uniform mat4 uToLight;
uniform vec4 uSpan;       // x: where the cells begin (depth), y: how deep one is, z: the first of this draw, w: 1 if it is the very first
uniform vec3 uSun;
uniform vec3 uSky;
uniform vec3 uDrift;
uniform float uThick;
uniform float uFocus;
in vec2 vUv;
${Array.from({ length: per }, (_, i) => `layout(location = ${i}) out vec4 outCell${i};`).join('\n')}
layout(location = ${per}) out vec4 outCarry;

float puffs(vec3 p) {
  return texture(uPuffs, p).r;
}

${air}
vec3 light = vec3(0.0);
float through = 1.0;
vec3 ray;
vec3 sun;

void cell(float k) {
  for (int i = 0; i < 2; i++) {
    float deep = uSpan.x + uSpan.y * (k + 0.25 + 0.5 * float(i));
    vec3 p = uCamera.xyz + ray * deep;
    float gone = exp(-uThick * density(p, deep - uFocus) * uSpan.y * 0.5 * length(ray));
    vec3 q = (uToLight * vec4(p, 1.0)).xyz;

    light += through * (1.0 - gone) * (uSky + sun * texture(uLit, q).r);
    through *= gone;
  }
}

void main() {
  vec2 at = (vUv * 2.0 - 1.0 + vec2(uProj[2][0], uProj[2][1])) / vec2(uProj[0][0], uProj[1][1]);
  float g = 0.62;

  ray = at.x * vec3(uView[0][0], uView[1][0], uView[2][0]) + at.y * vec3(uView[0][1], uView[1][1], uView[2][1])
    - vec3(uView[0][2], uView[1][2], uView[2][2]);
  // How much of the light goes on towards the eye: most when the eye looks towards the sun.
  sun = uSun * (0.55 + 0.45 * pow((1.0 + g * g) / (1.0 + g * g - 2.0 * g * dot(normalize(ray), uLightDir.xyz)), 1.5));

  if (uSpan.w < 0.5) {
    vec4 before = texelFetch(uCarry, ivec2(gl_FragCoord.xy), 0);

    light = before.rgb;
    through = before.a;
  }

${Array.from({ length: per }, (_, i) => `  cell(uSpan.z + ${i}.0);\n  outCell${i} = vec4(light, through);`).join('\n')}
  outCarry = vec4(light, through);
}
`;

// What lies behind everything: drawn after what hides it, so that only what is left of it is worked out.
const FAR = `
void main() {
  gl_Position = vec4(vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)) * 2.0 - 1.0, 1.0, 1.0);
}
`;

const BEHIND = `
void main() {
  writeBare(nothing(), 1.0);
}
`;

// `within`: the box of the scene in which there can be mist, [least, most]; `from`: how far beyond what the reader looks at it begins;
// `beyond`: how far towards the light from the box something can stand that keeps it off; `cast`: draws what does; `air`: see above.
export function createMist(engine, { within, from, beyond, cast, air }) {
  const { gl } = engine;
  const [WIDTH, HEIGHT] = [160, 96];
  const [least, most] = within;
  const corners = [0, 1, 2, 3, 4, 5, 6, 7].map(i => [i & 1 ? most[0] : least[0], i & 2 ? most[1] : least[1], i & 4 ? most[2] : least[2]]);
  const toLight = mat4();
  const fromLight = mat4();
  const mist = {
    // The colour that thick mist has in the light, more than in the shade, and in the shade; how thick it is, against what `air`
    // says; how far it has drifted.
    sun: new Float32Array(3),
    sky: new Float32Array(3),
    thick: 1,
    drift: new Float32Array(3),
    ok: false,
    gpu: createGpu,
    make,
    release,
    prepare,
    aim,
    draw,
    keep,
    creep,
    behind,
  };
  const span = new Float32Array(2);
  // How many cells deep one draw goes (as many as the driver lets it), in how many draws, and how many that are.
  let count = 0;
  let groups = 0;
  let cells = 0;
  let gpu = null;
  let light = null;
  // The draw that creep() is at, and how far the mist has drifted in what it draws.
  let next = 0;
  const drifted = new Float32Array(3);
  // How far from the eye that is what the reader looks at.
  let focus = 0;

  function volume(width, height, depth, internalFormat, format, type, data, wrap = gl.CLAMP_TO_EDGE) {
    const texture = gl.createTexture();

    gl.bindTexture(gl.TEXTURE_3D, texture);
    gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_3D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T, gl.TEXTURE_WRAP_R].forEach(side => gl.texParameteri(gl.TEXTURE_3D, side, wrap));

    if (data) {
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
      gl.texImage3D(gl.TEXTURE_3D, 0, internalFormat, width, height, depth, 0, format, type, data);
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4);
    } else {
      gl.texStorage3D(gl.TEXTURE_3D, 1, internalFormat, width, height, depth);
    }

    return texture;
  }

  function flat(internalFormat, width, height) {
    const texture = gl.createTexture();

    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texStorage2D(gl.TEXTURE_2D, 1, internalFormat, width, height);

    return texture;
  }

  function createGpu() {
    mist.ok = false;
    light = null;
    gpu = null;

    if (!engine.caps.floatTargets) {
      return;
    }

    count = Math.min(gl.getParameter(gl.MAX_DRAW_BUFFERS), gl.getParameter(gl.MAX_COLOR_ATTACHMENTS), 8) - 1;
    groups = Math.ceil(56 / count);
    cells = groups * count;
    gl.activeTexture(gl.TEXTURE15);
    gpu = {
      // The textures that fill the camera's view, each with what draws into it: that of now, that in which the plate stands, and the
      // one that is being worked out.
      volumes: [],
      now: null,
      then: null,
      soon: null,
      carries: [],
      puffs: volume(SMOOTH, SMOOTH, SMOOTH, gl.R8, gl.RED, gl.UNSIGNED_BYTE, puffs(), gl.REPEAT),
      fill: engine.link(FULLSCREEN, fill(air, count), UNITS),
      lit: engine.link(FULLSCREEN, LIT, UNITS),
      behind: engine.program({ vertex: FAR, fragment: BEHIND }).color,
      empty: gl.createVertexArray(),
    };
    make();
  }

  // Makes the texture that fills the camera's view and what carries the sum from one draw to the next, unless they are there.
  function make() {
    if (!gpu || mist.ok) {
      return;
    }

    gl.activeTexture(gl.TEXTURE15);
    gpu.carries = [0, 1].map(() => flat(gl.RGBA16F, WIDTH, HEIGHT));
    gpu.now = another();

    // (A driver that cannot draw into them is not asked again.)
    if (gpu.now.targets.some(target => !target)) {
      release();
      gpu = null;
      return;
    }

    mist.ok = true;
    show();
  }

  function another() {
    gl.activeTexture(gl.TEXTURE15);

    const texture = volume(WIDTH, HEIGHT, cells, gl.RGBA16F);
    const targets = Array.from({ length: groups }, (_, group) => {
      const framebuffer = gl.createFramebuffer();
      const points = Array.from({ length: count + 1 }, (__, i) => gl.COLOR_ATTACHMENT0 + i);

      gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);

      for (let i = 0; i < count; i++) {
        gl.framebufferTextureLayer(gl.FRAMEBUFFER, points[i], texture, 0, group * count + i);
      }

      gl.framebufferTexture2D(gl.FRAMEBUFFER, points[count], gl.TEXTURE_2D, gpu.carries[(group + 1) % 2], 0);
      gl.drawBuffers(points);

      return gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE ? framebuffer : null;
    });

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    const one = { texture, targets };

    gpu.volumes.push(one);

    return one;
  }

  // Binds the mist of now, and that in which the plate stands.
  function show() {
    [[MIST_UNIT, gpu.now], [THEN_UNIT, gpu.then || gpu.now]].forEach(([unit, one]) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_3D, one.texture);
    });
  }

  function release() {
    if (gpu) {
      gpu.volumes.splice(0).forEach(one => {
        one.targets.forEach(target => gl.deleteFramebuffer(target));
        gl.deleteTexture(one.texture);
      });
      gpu.carries.splice(0).forEach(texture => gl.deleteTexture(texture));
      Object.assign(gpu, { now: null, then: null, soon: null });
    }

    next = 0;
    mist.ok = false;
  }

  // The light's texture: along the light (its depth), and across it a grid that the box fits into.
  function prepare(direction, withLight) {
    if (!mist.ok || light) {
      return;
    }

    const side = normalize([0, 0, 0], cross([0, 0, 0], [0, 1, 0], direction));
    const up = cross([0, 0, 0], direction, side);
    const middle = [0, 1, 2].map(i => (least[i] + most[i]) / 2);
    const along = axis => Math.max(...corners.map(p => Math.abs(p.reduce((sum, v, i) => sum + (v - middle[i]) * axis[i], 0))));
    const [halfWidth, halfHeight, half] = [side, up, direction].map(along);
    const [width, height] = [halfWidth, halfHeight].map(v => Math.ceil((2 * v) / CELL));
    const view = lookAt(mat4(), middle.map((v, i) => v + direction[i] * (half + beyond)), middle, up);
    const far = 2 * half + beyond;
    const fine = Math.min(6, gl.getParameter(gl.MAX_TEXTURE_SIZE) / Math.max(width, height));
    const [mapWidth, mapHeight] = [width, height].map(v => Math.floor(v * fine));

    multiply(fromLight, ortho(mat4(), -halfWidth, halfWidth, -halfHeight, halfHeight, 0, far), view);

    // The depth map, needed only now.
    gl.activeTexture(gl.TEXTURE15);

    const map = flat(gl.DEPTH_COMPONENT24, mapWidth, mapHeight);

    [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(filter => gl.texParameteri(gl.TEXTURE_2D, filter, gl.LINEAR));
    [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(edge => gl.texParameteri(gl.TEXTURE_2D, edge, gl.CLAMP_TO_EDGE));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);

    const framebuffer = gl.createFramebuffer();

    gl.bindTexture(gl.TEXTURE_2D, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, map, 0);
    gl.drawBuffers([gl.NONE]);
    gl.viewport(0, 0, mapWidth, mapHeight);
    gl.depthMask(true);
    gl.clearDepth(1);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LESS);
    gl.enable(gl.CULL_FACE);
    gl.disable(gl.BLEND);
    withLight(fromLight, cast);

    // The texture, one layer at a time.
    gl.activeTexture(gl.TEXTURE0 + UNITS.uLit);
    light = volume(width, height, DEEP, gl.R8);
    gl.activeTexture(gl.TEXTURE15);
    gl.bindTexture(gl.TEXTURE_2D, map);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, null, 0);
    gl.drawBuffers([gl.COLOR_ATTACHMENT0]);
    gl.viewport(0, 0, width, height);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);
    gl.useProgram(gpu.lit.program);
    gl.uniform2f(gpu.lit.uniforms.uCell, 1 / width, 1 / height);
    gl.bindVertexArray(gpu.empty);

    for (let k = 0; k < DEEP; k++) {
      gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, light, 0, k);
      gl.uniform1f(gpu.lit.uniforms.uDepth, (beyond + ((k + 0.5) / DEEP) * 2 * half) / far);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    gl.bindTexture(gl.TEXTURE_2D, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.deleteFramebuffer(framebuffer);
    gl.deleteTexture(map);

    // From the scene into that texture: its middle, its sides and its depth from 0 to 1.
    toLight.fill(0);
    [[side, halfWidth], [up, halfHeight], [direction.map(v => -v), half]].forEach(([axis, size], row) => {
      for (let i = 0; i < 3; i++) {
        toLight[i * 4 + row] = axis[i] / (2 * size);
      }

      toLight[12 + row] = 0.5 - axis.reduce((sum, v, i) => sum + v * middle[i], 0) / (2 * size);
    });
    toLight[15] = 1;
  }

  // Where the mist begins in front of the eye and how deep it is, for the camera of this frame, as the Frame block has it.
  function aim(out, offset) {
    const { view, eye, center } = engine.camera;
    const depths = corners.map(p => -(view[2] * p[0] + view[6] * p[1] + view[10] * p[2] + view[14]));

    focus = Math.hypot(center[0] - eye[0], center[1] - eye[1], center[2] - eye[2]);
    span[0] = Math.max(0.05, focus + from, Math.min(...depths));
    span[1] = Math.max(0.1, Math.max(...depths) - span[0]);
    out[offset] = span[0];
    out[offset + 1] = 1 / span[1];
    out[offset + 2] = cells;
    out[offset + 3] = 1;
  }

  // The mist of this frame, along the rays of the camera whose uniforms are in the Frame block.
  function draw() {
    gpu.then = null;
    next = 0;
    fillIn(gpu.now, 0, groups, mist.drift);
    show();
  }

  // The mist of now is that in which the plate stands.
  function keep() {
    gpu.then = gpu.now;
    next = 0;
    show();
  }

  // While the reader's view stays as it is: the next of the draws that make the mist of a moment.
  function creep() {
    if (!next) {
      gpu.soon = gpu.volumes.find(one => one !== gpu.now && one !== gpu.then) || another();
      drifted.set(mist.drift);
    }

    fillIn(gpu.soon, next, next + 1, drifted);
    next = (next + 1) % groups;

    if (!next) {
      gpu.now = gpu.soon;
    }

    show();
  }

  // Draws from one group of cells of a texture up to another.
  function fillIn({ targets }, from, to, drift) {
    const u = gpu.fill.uniforms;

    [MIST_UNIT, THEN_UNIT].forEach(unit => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_3D, null);
    });
    gl.viewport(0, 0, WIDTH, HEIGHT);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);
    gl.disable(gl.BLEND);
    gl.useProgram(gpu.fill.program);
    gl.bindVertexArray(gpu.empty);
    gl.uniformMatrix4fv(u.uToLight, false, toLight);
    gl.uniform3fv(u.uSun, mist.sun);
    gl.uniform3fv(u.uSky, mist.sky);
    gl.uniform3fv(u.uDrift || null, drift);
    gl.uniform1f(u.uThick, mist.thick);
    gl.uniform1f(u.uFocus || null, focus);
    gl.activeTexture(gl.TEXTURE0 + UNITS.uLit);
    gl.bindTexture(gl.TEXTURE_3D, light);
    gl.activeTexture(gl.TEXTURE0 + UNITS.uPuffs);
    gl.bindTexture(gl.TEXTURE_3D, gpu.puffs);
    gl.activeTexture(gl.TEXTURE0 + UNITS.uCarry);

    for (let group = from; group < to; group++) {
      gl.bindTexture(gl.TEXTURE_2D, gpu.carries[group % 2]);
      gl.bindFramebuffer(gl.FRAMEBUFFER, targets[group]);
      gl.uniform4f(u.uSpan, span[0], span[1] / cells, group * count, group ? 0 : 1);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    gl.bindTexture(gl.TEXTURE_2D, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);
  }

  function behind() {
    if (!mist.ok) {
      return;
    }

    gl.depthFunc(gl.LEQUAL);
    gl.disable(gl.CULL_FACE);
    gl.depthMask(false);
    gl.useProgram(gpu.behind.program);
    gl.bindVertexArray(gpu.empty);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.depthMask(true);
    gl.enable(gl.CULL_FACE);
  }

  return mist;
}
