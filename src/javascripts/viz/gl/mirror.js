// The scene mirrored in a plane of water: everything above it once more, upside down, in a texture of half the scene's resolution that
// the water's shader looks into. It is cleared to nothing: where its alpha is 0 the water reflects the sky.
//
// Only what the water can show is drawn: the part of the picture where there is water, and as much round it as the waves bend the
// image. Everywhere else the depth buffer is closed before anything is drawn, so that no pixel there is shaded, and what cannot reach
// into it need not be drawn at all (`planes`, for engine.sees). Without water in the picture there is no reflection to draw.
// What of the scene never moves is mirrored once, as long as the reader does not turn the view (plate.js): into a texture of its own
// (begin(.., .., true)). Every later reflection begins from the last one, with that put back where something moved in it.
// release() gives the textures back, for a figure that has left the screen (engine.js); the next reflection makes them again.
import { createFramebuffer, createProgram, createRenderbuffer, createTexture, finishProgram } from './gpu';
import { mat4, multiply } from './math';
import { HEADER, SHADOW_FRAGMENT } from './shaders';
import { enclose, hull, sides, within } from './sight';

// The unit of its texture.
const UNIT = 2;
// The most corners that the part with water can have.
const CORNERS = 24;
// How near to the eye (its distance along the view) the water is cut off.
const NEAR = 0.05;

// The part of the picture with water, as far away as anything can be.
const OPEN = `${HEADER}
uniform vec2 uCorners[${CORNERS}];

void main() {
  gl_Position = vec4(uCorners[gl_VertexID], 1.0, 1.0);
}
`;

export function createMirror(gl) {
  const program = createProgram(gl, OPEN, SHADOW_FRAGMENT);
  const empty = gl.createVertexArray();
  const corners = new Float32Array(CORNERS * 2);
  const flip = mat4();
  let count = 0;
  let target = null;
  let settled = null;
  // The part of the texture where it differs from what never moves: [x0, y0, x1, y1], in its pixels.
  let worn = null;

  const mirror = {
    program,
    view: mat4(),
    projection: mat4(),
    viewProj: mat4(),
    // The height of the mirrored eye, and the sides of what is seen in the water.
    eye: 0,
    planes: [],
    make,
    aim,
    begin,
    end,
    release,
  };

  // The camera mirrored in the plane y = h: the view after the reflection (x, y, z) -> (x, 2h - y, z), and a projection whose
  // near plane is the water's plane (Lengyel's oblique clipping), so that nothing below the water is drawn into the reflection.
  function turnOver(camera, h) {
    const { view, projection, viewProj } = mirror;
    const v = camera.view;

    flip[5] = -1;
    flip[13] = 2 * h;
    multiply(view, v, flip);
    projection.set(camera.projection);

    // The plane y = h in the mirrored world keeps what lies below it (the images of what stands above the water):
    // normal (0, -1, 0) through (0, h, 0), carried into the camera's space by its view.
    const nx = -v[4];
    const ny = -v[5];
    const nz = -v[6];
    const px = v[4] * h + v[12];
    const py = v[5] * h + v[13];
    const pz = v[6] * h + v[14];
    const cw = -(nx * px + ny * py + nz * pz);
    const p = projection;
    const qx = (Math.sign(nx) + p[8]) / p[0];
    const qy = (Math.sign(ny) + p[9]) / p[5];
    const qw = (1 + p[10]) / p[14];
    const s = 2 / (nx * qx + ny * qy - nz + cw * qw);

    p[2] = nx * s;
    p[6] = ny * s;
    p[10] = nz * s + 1;
    p[14] = cw * s;
    multiply(viewProj, projection, view);
    mirror.eye = 2 * h - camera.eye[1];
  }

  // The part of the picture with water: its rectangle in the scene at the least and the greatest height of its waves, cut off at the
  // eye, and round it as far as the waves bend the image (and two of the texture's pixels, for its filter).
  function outline(m, { height: h, area: [x0, z0, x1, z1], swell, bend }, width, height) {
    const points = [];
    const [wide, high] = [2 * bend + 8 / width, 2 * bend + 8 / height];
    const mark = ([x, y, w]) => [-1, 1].forEach(i => [-1, 1].forEach(j => points.push([x / w + i * wide, y / w + j * high])));

    [h - swell, h + swell].forEach(y => {
      const around = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]
        .map(([x, z]) => [0, 1, 3].map(row => m[row] * x + m[row + 4] * y + m[row + 8] * z + m[row + 12]));

      around.forEach((a, i) => {
        const b = around[(i + 1) % 4];

        if (a[2] >= NEAR) {
          mark(a);
        }

        if ((a[2] >= NEAR) !== (b[2] >= NEAR)) {
          mark(a.map((v, k) => v + ((b[k] - v) * (NEAR - a[2])) / (b[2] - a[2])));
        }
      });
    });

    return hull(points);
  }

  // For the camera of this frame and a scene of this size; false if there is no water in the picture.
  function aim(camera, water, width, height) {
    const polygon = outline(camera.viewProj, water, width, height);

    count = Math.min(CORNERS, polygon.length);

    if (count < 3 || [0, 1].some(k => polygon.every(p => p[k] < -1) || polygon.every(p => p[k] > 1))) {
      return false;
    }

    turnOver(camera, water.height);
    corners.set(polygon.slice(0, CORNERS).flat());
    // (Above the water, and in the picture.)
    mirror.planes = [[0, 1, 0, -water.height], ...sides(polygon, mirror.viewProj), ...sides([[-1, -1], [1, -1], [1, 1], [-1, 1]], mirror.viewProj)];

    return true;
  }

  // A texture and its depth, at half the scene's resolution; without a framebuffer if the driver cannot render to it.
  function image(w, h) {
    gl.activeTexture(gl.TEXTURE0 + UNIT);

    const texture = createTexture(gl, { width: w, height: h, internalFormat: gl.RGBA8, format: gl.RGBA, type: gl.UNSIGNED_BYTE });
    const depth = createRenderbuffer(gl, gl.DEPTH_COMPONENT24, w, h);
    const framebuffer = createFramebuffer(gl, texture, depth);

    return { texture, depth, framebuffer, width: w, height: h };
  }

  // The one to draw into, made again when the scene's size has changed; null if the driver cannot.
  function made(width, height, still) {
    const w = Math.max(1, Math.round(width / 2));
    const h = Math.max(1, Math.round(height / 2));

    if (target && (target.width !== w || target.height !== h)) {
      release();
    }

    target = target || image(w, h);

    if (still) {
      settled = settled || image(w, h);
    }

    const one = still ? settled : target;

    return one.framebuffer ? one : null;
  }

  // Makes its textures for a scene of this size (`still`: also that of what never moves), which otherwise are made when they are first
  // drawn into.
  function make(width, height, still) {
    made(width, height, false);

    if (still) {
      made(width, height, true);
    }
  }

  function release() {
    [target, settled].forEach(one => {
      if (one) {
        gl.deleteFramebuffer(one.framebuffer);
        gl.deleteTexture(one.texture);
        gl.deleteRenderbuffer(one.depth);
      }
    });
    target = null;
    settled = null;
  }

  // The part of the texture that those who move can lie in (`movers`: see plate.js; what casts no shadow is not mirrored either).
  function reached(movers) {
    const { width, height } = target;
    const box = [width, height, 0, 0];

    movers((x, y, z, r, casts) => {
      if (casts && within(mirror.planes, x, y, z, r)) {
        enclose(box, mirror.viewProj, width, height, x, y, z, r);
      }
    }, () => {});

    return [Math.max(0, Math.floor(box[0])), Math.max(0, Math.floor(box[1])), Math.min(width, Math.ceil(box[2])), Math.min(height, Math.ceil(box[3]))];
  }

  // Begins to draw into the texture, for a scene of this size (`still`: into that of what never moves; `movers`: what moves, to be drawn
  // over that); false if the driver cannot.
  function begin(width, height, still = false, movers = null) {
    const one = made(width, height, still);

    if (!one) {
      return false;
    }

    // It is drawn into: it must not be bound where a pass could read it.
    gl.activeTexture(gl.TEXTURE0 + UNIT);
    gl.bindTexture(gl.TEXTURE_2D, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, one.framebuffer);
    gl.viewport(0, 0, one.width, one.height);

    if (movers) {
      const [x0, y0, x1, y1] = worn || [0, 0, one.width, one.height];

      if (x0 < x1 && y0 < y1) {
        gl.depthMask(true);
        gl.bindFramebuffer(gl.READ_FRAMEBUFFER, settled.framebuffer);
        gl.blitFramebuffer(x0, y0, x1, y1, x0, y0, x1, y1, gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT, gl.NEAREST);
        gl.bindFramebuffer(gl.READ_FRAMEBUFFER, null);
      }

      worn = reached(movers);
      gl.disable(gl.BLEND);
      gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LEQUAL);
      gl.enable(gl.CULL_FACE);
      gl.cullFace(gl.BACK);
      gl.frontFace(gl.CW);

      return true;
    }

    worn = null;
    gl.clearColor(0, 0, 0, 0);
    gl.depthMask(true);
    gl.clearDepth(0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.clearDepth(1);
    gl.disable(gl.BLEND);
    gl.enable(gl.DEPTH_TEST);

    // Nothing is nearer than the nearest there is; where there is water, everything is.
    gl.disable(gl.CULL_FACE);
    gl.depthFunc(gl.ALWAYS);
    gl.colorMask(false, false, false, false);
    gl.useProgram(program.program);
    gl.uniform2fv(program.uniforms.uCorners, corners);
    gl.bindVertexArray(empty);
    gl.drawArrays(gl.TRIANGLE_FAN, 0, count);
    gl.colorMask(true, true, true, true);
    gl.depthFunc(gl.LEQUAL);
    gl.enable(gl.CULL_FACE);
    gl.cullFace(gl.BACK);
    // A mirror turns every triangle over.
    gl.frontFace(gl.CW);

    return true;
  }

  function end() {
    gl.frontFace(gl.CCW);
    gl.disable(gl.BLEND);
    gl.depthMask(true);
    gl.activeTexture(gl.TEXTURE0 + UNIT);
    gl.bindTexture(gl.TEXTURE_2D, target.texture);
  }

  return mirror;
}
