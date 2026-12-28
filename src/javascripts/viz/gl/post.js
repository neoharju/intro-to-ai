// The frame's targets and its post-processing:
//
//   1. the scene is drawn into a multisampled HDR target (RGBA16F, 4 samples, and a depth buffer);
//   2. it is resolved into a texture of one sample per pixel (blitFramebuffer);
//   3. bloom: the bright parts are blurred over a chain of ever smaller copies (a 13-tap downsample, Jimenez 2014,
//      whose first step averages with Karis's weights so that a single bright sample does not flicker, then a tent
//      upsample added back level by level);
//   4. the composite turns the light into the colours of the screen (exposure, a little bloom, a vignette in the
//      dark theme, AgX, the sRGB curve, dithering against banding) at the canvas's own resolution: a scene that is
//      drawn smaller, as its canvas is very large (engine.js), is scaled up here, with a filter that keeps its edges
//      (Catmull-Rom, in nine taps).
//
// Without EXT_color_buffer_float (rare with WebGL 2) the target is RGBA8: the compressed colours (shaders.js) still
// fit in it, and the frame does without bloom.
import { createFramebuffer, createProgram, createRenderbuffer, createTexture, finishProgram } from './gpu';
import { AGX_GLSL } from './environment';
import { FULLSCREEN, HEADER } from './shaders';

const DECODE = `
vec3 decode(vec3 c) {
  return c / max(1.0 - max(max(c.r, c.g), c.b), 1e-3);
}
`;

const DOWNSAMPLE = `${HEADER}${DECODE}
uniform sampler2D uSource;
uniform vec2 uTexel;
uniform int uFirst;
in vec2 vUv;
out vec4 outColor;

vec3 tap(vec2 offset) {
  vec3 c = texture(uSource, vUv + uTexel * offset).rgb;
  return uFirst == 1 ? min(decode(c), vec3(64.0)) : c;
}

float weight(vec3 c) {
  return 1.0 / (1.0 + dot(c, vec3(0.2126, 0.7152, 0.0722)));
}

void main() {
  vec3 a = tap(vec2(-2.0, 2.0));
  vec3 b = tap(vec2(0.0, 2.0));
  vec3 c = tap(vec2(2.0, 2.0));
  vec3 d = tap(vec2(-2.0, 0.0));
  vec3 e = tap(vec2(0.0, 0.0));
  vec3 f = tap(vec2(2.0, 0.0));
  vec3 g = tap(vec2(-2.0, -2.0));
  vec3 h = tap(vec2(0.0, -2.0));
  vec3 i = tap(vec2(2.0, -2.0));
  vec3 j = tap(vec2(-1.0, 1.0));
  vec3 k = tap(vec2(1.0, 1.0));
  vec3 l = tap(vec2(-1.0, -1.0));
  vec3 m = tap(vec2(1.0, -1.0));
  vec3 color;

  if (uFirst == 1) {
    vec3 g0 = (j + k + l + m) * 0.25;
    vec3 g1 = (a + b + d + e) * 0.25;
    vec3 g2 = (b + c + e + f) * 0.25;
    vec3 g3 = (d + e + g + h) * 0.25;
    vec3 g4 = (e + f + h + i) * 0.25;
    float w0 = weight(g0) * 0.5;
    float w1 = weight(g1) * 0.125;
    float w2 = weight(g2) * 0.125;
    float w3 = weight(g3) * 0.125;
    float w4 = weight(g4) * 0.125;
    color = (g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3 + g4 * w4) / (w0 + w1 + w2 + w3 + w4);
  } else {
    color = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  }

  outColor = vec4(color, 1.0);
}
`;

const UPSAMPLE = `${HEADER}
uniform sampler2D uSource;
uniform vec2 uTexel;
in vec2 vUv;
out vec4 outColor;

void main() {
  vec2 d = uTexel;
  vec3 c = texture(uSource, vUv).rgb * 4.0;
  c += (texture(uSource, vUv + vec2(-d.x, 0.0)).rgb + texture(uSource, vUv + vec2(d.x, 0.0)).rgb
      + texture(uSource, vUv + vec2(0.0, -d.y)).rgb + texture(uSource, vUv + vec2(0.0, d.y)).rgb) * 2.0;
  c += texture(uSource, vUv + vec2(-d.x, -d.y)).rgb + texture(uSource, vUv + vec2(d.x, -d.y)).rgb
      + texture(uSource, vUv + vec2(-d.x, d.y)).rgb + texture(uSource, vUv + vec2(d.x, d.y)).rgb;
  outColor = vec4(c / 16.0, 1.0);
}
`;

const COMPOSITE = `${HEADER}${DECODE}${AGX_GLSL}
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform float uExposure;
uniform float uBloomStrength;
uniform float uVignette;
uniform float uSeed;
uniform bool uScaled;
in vec2 vUv;
out vec4 outColor;

vec3 toSrgb(vec3 c) {
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

// The scene scaled up: a cubic through its pixels, not a line. (The middle two of each four are read at once, between them.)
vec3 enlarged() {
  vec2 size = vec2(textureSize(uScene, 0));
  vec2 p = vUv * size;
  vec2 c = floor(p - 0.5) + 0.5;
  vec2 f = p - c;
  vec2 w0 = f * (f * (1.0 - 0.5 * f) - 0.5);
  vec2 w2 = f * (0.5 + f * (2.0 - 1.5 * f));
  vec2 w3 = f * f * (0.5 * f - 0.5);
  vec2 w1 = 1.0 - w0 - w3;
  vec2 a = (c - 1.0) / size;
  vec2 b = (c + w2 / w1) / size;
  vec2 d = (c + 2.0) / size;
  vec3 sum = (texture(uScene, vec2(a.x, a.y)).rgb * w0.x + texture(uScene, vec2(b.x, a.y)).rgb * w1.x + texture(uScene, vec2(d.x, a.y)).rgb * w3.x) * w0.y
    + (texture(uScene, vec2(a.x, b.y)).rgb * w0.x + texture(uScene, b).rgb * w1.x + texture(uScene, vec2(d.x, b.y)).rgb * w3.x) * w1.y
    + (texture(uScene, vec2(a.x, d.y)).rgb * w0.x + texture(uScene, vec2(b.x, d.y)).rgb * w1.x + texture(uScene, d).rgb * w3.x) * w3.y;

  return clamp(sum, 0.0, 0.999);
}

void main() {
  vec3 color = decode(uScaled ? enlarged() : texture(uScene, vUv).rgb);

  if (uBloomStrength > 0.0) {
    color = mix(color, texture(uBloom, vUv).rgb, uBloomStrength);
  }

  vec2 centred = vUv - 0.5;
  color *= 1.0 - uVignette * dot(centred, centred) * 2.0;
  color = toSrgb(clamp(agx(color * uExposure), 0.0, 1.0));

  // Triangular dither of one step of 8 bits, so that gradients do not band.
  vec2 p = gl_FragCoord.xy + uSeed;
  float n = fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453) + fract(sin(dot(p, vec2(39.3468, 11.135))) * 24634.6345) - 1.0;
  outColor = vec4(color + n / 255.0, 1.0);
}
`;

const MAX_LEVELS = 6;

export function createPost(gl, caps) {
  const programs = {
    down: createProgram(gl, FULLSCREEN, DOWNSAMPLE, { uSource: 0 }),
    up: createProgram(gl, FULLSCREEN, UPSAMPLE, { uSource: 0 }),
    composite: createProgram(gl, FULLSCREEN, COMPOSITE, { uScene: 0, uBloom: 1 }),
  };
  const empty = gl.createVertexArray();
  const hdr = caps.floatTargets;
  let size = { width: 0, height: 0 };
  let targets = null;

  function finish() {
    Object.values(programs).forEach(entry => finishProgram(gl, entry));
  }

  // Gives the targets back to the GPU: the next resize() makes them again.
  function release() {
    if (!targets) {
      return;
    }

    gl.deleteFramebuffer(targets.msaa);
    gl.deleteFramebuffer(targets.resolve);
    gl.deleteRenderbuffer(targets.color);
    gl.deleteRenderbuffer(targets.depth);
    gl.deleteRenderbuffer(targets.single);
    gl.deleteTexture(targets.scene);
    targets.levels.forEach(level => {
      gl.deleteFramebuffer(level.framebuffer);
      gl.deleteTexture(level.texture);
    });
    targets = null;
  }

  // The bloom's levels: half the size of the frame, then half again, down to about 16 pixels. R11F_G11F_B10F
  // halves their bandwidth where the driver renders to it.
  function bloomLevels(width, height) {
    const levels = [];
    let w = width;
    let h = height;

    for (let i = 0; i < MAX_LEVELS && Math.min(w, h) > 24; i++) {
      w = Math.max(1, w >> 1);
      h = Math.max(1, h >> 1);

      let texture = createTexture(gl, { width: w, height: h, internalFormat: gl.R11F_G11F_B10F, format: gl.RGB, type: gl.HALF_FLOAT });
      let framebuffer = createFramebuffer(gl, texture);

      if (!framebuffer) {
        gl.deleteTexture(texture);
        texture = createTexture(gl, { width: w, height: h, internalFormat: gl.RGBA16F, format: gl.RGBA, type: gl.HALF_FLOAT });
        framebuffer = createFramebuffer(gl, texture);
      }

      if (!framebuffer) {
        gl.deleteTexture(texture);
        break;
      }

      levels.push({ texture, framebuffer, width: w, height: h });
    }

    return levels;
  }

  // Makes the targets for a frame of width x height pixels (`plated`: with what a plate needs besides, see plate.js). Returns false if the
  // driver cannot render to them.
  function resize(width, height, plated) {
    if (width === size.width && height === size.height && targets) {
      return true;
    }

    release();
    size = { width, height };
    // (On a unit that no program of a scene reads.)
    gl.activeTexture(gl.TEXTURE15);

    const format = hdr ? gl.RGBA16F : gl.RGBA8;
    const samples = Math.min(4, caps.maxSamples);
    const color = createRenderbuffer(gl, format, width, height, samples);
    const depth = createRenderbuffer(gl, gl.DEPTH_COMPONENT24, width, height, samples);
    const msaa = createFramebuffer(gl, color, depth);
    const scene = createTexture(gl, {
      width, height, internalFormat: format, format: gl.RGBA, type: hdr ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE,
    });
    const single = plated ? createRenderbuffer(gl, gl.DEPTH_COMPONENT24, width, height) : null;
    const resolve = createFramebuffer(gl, scene, single);

    targets = { color, depth, msaa, scene, single, resolve, levels: hdr ? bloomLevels(width, height) : [] };

    if (!msaa || !resolve) {
      release();
      return false;
    }

    return true;
  }

  // Binds the HDR target and clears it to the backdrop (already compressed like every colour in it).
  // (`closed`: with the nearest depth there is, so that nothing can be drawn but where a plate opens it, plate.js.)
  function begin(backdrop, closed = false) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, targets.msaa);
    gl.viewport(0, 0, size.width, size.height);
    gl.clearColor(backdrop[0], backdrop[1], backdrop[2], 0);
    gl.clearDepth(closed ? 0 : 1);
    gl.depthMask(true);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.clearDepth(1);
  }

  // Binds the picture that the post-processing begins with, one sample a pixel, to be drawn into straight away; what is in it stays.
  function picture() {
    gl.bindFramebuffer(gl.FRAMEBUFFER, targets.resolve);
    gl.viewport(0, 0, size.width, size.height);
    gl.clearDepth(1);
    gl.depthMask(true);
    gl.clear(gl.DEPTH_BUFFER_BIT);
  }

  // Makes one of the four samples, for the picture: of all pixels, or only of these rectangles [x0, y0, x1, y1].
  function resolve(areas = null) {
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, targets.msaa);
    gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, targets.resolve);
    (areas || [[0, 0, size.width, size.height]]).forEach(([x0, y0, x1, y1]) => {
      gl.blitFramebuffer(x0, y0, x1, y1, x0, y0, x1, y1, gl.COLOR_BUFFER_BIT, gl.NEAREST);
    });
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, null);
  }

  function pass(entry, source, texel, framebuffer, width, height) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
    gl.viewport(0, 0, width, height);
    gl.useProgram(entry.program);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, source);
    gl.uniform2f(entry.uniforms.uTexel, texel[0], texel[1]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  const texel = new Float32Array(2);

  // Blurs the bright parts of the picture and writes the frame to the canvas (width x height pixels).
  function end(canvasWidth, canvasHeight, { exposure, bloom, vignette, seed }) {
    const { levels } = targets;

    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);
    gl.disable(gl.BLEND);
    gl.bindVertexArray(empty);

    const useBloom = bloom > 0 && levels.length > 1;

    if (useBloom) {
      const down = programs.down;

      gl.useProgram(down.program);

      for (let i = 0; i < levels.length; i++) {
        const source = i === 0 ? targets.scene : levels[i - 1].texture;
        const from = i === 0 ? size : levels[i - 1];

        gl.useProgram(down.program);
        gl.uniform1i(down.uniforms.uFirst, i === 0 ? 1 : 0);
        texel[0] = 1 / from.width;
        texel[1] = 1 / from.height;
        pass(down, source, texel, levels[i].framebuffer, levels[i].width, levels[i].height);
      }

      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);

      for (let i = levels.length - 1; i > 0; i--) {
        texel[0] = 1 / levels[i].width;
        texel[1] = 1 / levels[i].height;
        pass(programs.up, levels[i].texture, texel, levels[i - 1].framebuffer, levels[i - 1].width, levels[i - 1].height);
      }

      gl.disable(gl.BLEND);
    }

    const composite = programs.composite;

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvasWidth, canvasHeight);
    gl.useProgram(composite.program);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, targets.scene);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, useBloom ? levels[0].texture : targets.scene);
    gl.uniform1f(composite.uniforms.uExposure, exposure);
    // The levels were added up: their mean is the bloom.
    gl.uniform1f(composite.uniforms.uBloomStrength, useBloom ? bloom / levels.length : 0);
    gl.uniform1f(composite.uniforms.uVignette, vignette);
    gl.uniform1f(composite.uniforms.uSeed, seed);
    gl.uniform1i(composite.uniforms.uScaled, size.width < canvasWidth ? 1 : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function dispose() {
    release();
    Object.values(programs).forEach(entry => gl.deleteProgram(entry.program));
    gl.deleteVertexArray(empty);
  }

  return { programs: Object.values(programs), finish, resize, release, begin, picture, resolve, end, dispose, get size() { return size; }, get scene() { return targets.scene; } };
}
