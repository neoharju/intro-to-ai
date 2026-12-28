// The shadow map of the key light: a depth texture seen from the light, through an orthographic box around the
// scene's bounding sphere. It is sampled twice in the same shader (shaders.js, shadowAt): through a comparison
// sampler, whose bilinear filtering gives 2x2 percentage-closer filtering for free on every tap, and through a plain
// sampler that reads the depths themselves for the search of blockers that sizes the penumbra (PCSS). WebGL 2's
// sampler objects let one texture be both.
//
// The light is fixed to the scene, not to the camera, so the map is redrawn only when something in it has moved
// (the scene says so); turning the view costs nothing here. What never moves (trees, stones) can be drawn into a map of its
// own, once, from which every later one begins: begin(true) for that, then begin(false, true) and only what moves. make() makes
// the map and release() gives both back, for a figure that has left the screen (engine.js).
import { createFramebuffer, createTexture } from './gpu';
import { lookAt, multiply, ortho, mat4 } from './math';

// The apparent size of the key light (a large softbox): the tangent of its angular radius.
const LIGHT_SIZE = 0.075;

export function createShadows(gl, size) {
  const map = () => createTexture(gl, {
    width: size, height: size, internalFormat: gl.DEPTH_COMPONENT24, format: gl.DEPTH_COMPONENT, type: gl.UNSIGNED_INT, filter: gl.NEAREST,
  });
  let texture = null;
  let framebuffer = null;
  // The map of what never moves, made when it is first asked for: { texture, framebuffer }.
  let settled = null;
  const compare = gl.createSampler();
  const raw = gl.createSampler();
  const view = mat4();
  const projection = mat4();
  const eye = new Float32Array(3);
  const up = new Float32Array(3);
  const shadows = {
    size,
    viewProj: mat4(),
    // The width of the penumbra per unit of depth, in texels, and the size of a texel in world units.
    penumbra: 0,
    texel: 0,
    // Whether there is a map to draw into (the figure does without shadows where the driver cannot).
    ok: false,
    make,
    release,
    fit,
    begin,
    bind,
    dispose,
  };

  [[compare, gl.LINEAR], [raw, gl.NEAREST]].forEach(([sampler, filter]) => {
    gl.samplerParameteri(sampler, gl.TEXTURE_MIN_FILTER, filter);
    gl.samplerParameteri(sampler, gl.TEXTURE_MAG_FILTER, filter);
    gl.samplerParameteri(sampler, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.samplerParameteri(sampler, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  });
  gl.samplerParameteri(compare, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
  gl.samplerParameteri(compare, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);

  // Makes the map, unless it is there: true if it is new, and has to be drawn.
  function make() {
    if (texture) {
      return false;
    }

    // (On a unit that no program of a scene reads.)
    gl.activeTexture(gl.TEXTURE15);
    texture = map();
    framebuffer = createFramebuffer(gl, null, texture);
    gl.bindTexture(gl.TEXTURE_2D, null);
    shadows.ok = Boolean(framebuffer);

    return true;
  }

  function release() {
    [{ texture, framebuffer }, settled || {}].forEach(one => {
      gl.deleteFramebuffer(one.framebuffer || null);
      gl.deleteTexture(one.texture || null);
    });
    texture = null;
    framebuffer = null;
    settled = null;
    shadows.ok = false;
  }

  // The light's box around a sphere (centre, radius), looking along -direction.
  function fit(direction, center, radius) {
    const near = radius * 0.25;
    const far = radius * 4;

    eye[0] = center[0] + direction[0] * radius * 2;
    eye[1] = center[1] + direction[1] * radius * 2;
    eye[2] = center[2] + direction[2] * radius * 2;
    up[0] = 0;
    up[1] = Math.abs(direction[1]) > 0.99 ? 0 : 1;
    up[2] = Math.abs(direction[1]) > 0.99 ? 1 : 0;
    lookAt(view, eye, center, up);
    ortho(projection, -radius, radius, -radius, radius, near, far);
    multiply(shadows.viewProj, projection, view);
    shadows.texel = (2 * radius) / size;
    shadows.penumbra = ((far - near) * LIGHT_SIZE) / shadows.texel;
  }

  // Begins to draw into the map (`still`: into that of what never moves), an empty one or a copy of what never moves (`onto`).
  function begin(still = false, onto = false) {
    if (still && !settled) {
      gl.activeTexture(gl.TEXTURE15);
      settled = { texture: map() };
      settled.framebuffer = createFramebuffer(gl, null, settled.texture);
      gl.bindTexture(gl.TEXTURE_2D, null);
    }

    gl.bindFramebuffer(gl.FRAMEBUFFER, still ? settled.framebuffer : framebuffer);
    gl.viewport(0, 0, size, size);
    gl.depthMask(true);

    if (onto) {
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, settled.framebuffer);
      gl.blitFramebuffer(0, 0, size, size, 0, 0, size, size, gl.DEPTH_BUFFER_BIT, gl.NEAREST);
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, null);
    } else {
      gl.clearDepth(1);
      gl.clear(gl.DEPTH_BUFFER_BIT);
    }

    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LESS);
    // A slope-scaled offset keeps lit surfaces from shadowing themselves (acne).
    gl.enable(gl.POLYGON_OFFSET_FILL);
    gl.polygonOffset(1.6, 2.5);
  }

  // Binds the map (`still`: that of what never moves) for the scene's shaders: the comparison sampler and the plain one.
  function bind(compareUnit, rawUnit, still = false) {
    [[compareUnit, compare], [rawUnit, raw]].forEach(([unit, sampler]) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, still ? settled.texture : texture);
      gl.bindSampler(unit, sampler);
    });
  }

  function dispose() {
    release();
    gl.deleteSampler(compare);
    gl.deleteSampler(raw);
  }

  return shadows;
}
