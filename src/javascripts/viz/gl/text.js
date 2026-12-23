// Text in the 3D figures: labels and numbers drawn by the GPU from a signed-distance-field glyph atlas, so that they
// stay crisp at any size and angle (on the faces of the scene or flat on the screen) and can have a halo.
//
// The atlas is made once per worker: the page's text font (Inter, from the site itself) is loaded with FontFace,
// each glyph is drawn into an OffscreenCanvas with its 2D context, and the distance to its outline is computed with
// the exact Euclidean distance transform of Felzenszwalb and Huttenlocher (two passes of a 1D lower envelope of
// parabolas), seeded with sub-pixel distances from the antialiased coverage. The arrows of the actions are drawn as
// paths, since Inter's files for the Latin script do not have all four.
//
// A batch holds the glyphs of many labels in one instanced draw: 16 floats a glyph (where, how big, which part of
// the atlas, which colour), written into a Float32Array that is allocated once, so that rewriting the numbers of a
// scene every frame allocates nothing.
import { createBuffer, createProgram, createTexture, createVertexArray } from './gpu';
import { FRAME, HEADER, OUTPUT } from './shaders';

const FAMILY = 'IntroAI 3D Inter';
const FONT_SIZE = 44;
const RADIUS = 7;
const ATLAS_WIDTH = 512;
const ARROWS = '←↑→↓';
const CHARS = `${Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join('')}−×·–${ARROWS}`;
const GLYPH_FLOATS = 16;

const SHADER = `
layout(location = 3) in vec4 aAnchor;
layout(location = 4) in vec4 aRect;
layout(location = 5) in vec4 aUv;
layout(location = 6) in vec4 aColor;
uniform int uMode;
uniform vec3 uRight;
uniform vec3 uUp;
uniform vec2 uScreen;
out vec2 vUv;
out vec4 vColor;
out vec2 vLocal;
out vec4 vRect;
flat out vec4 vPanel;

void main() {
  vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));
  vec2 em = mix(aRect.xy, aRect.zw, corner);

  vUv = vec2(mix(aUv.x, aUv.z, corner.x), mix(aUv.w, aUv.y, corner.y));
  vPanel = aUv;
  vColor = aColor;
  vLocal = em * aAnchor.w;
  vRect = aRect * aAnchor.w;

  if (uMode == 0) {
    gl_Position = uViewProj * vec4(aAnchor.xyz + (uRight * em.x + uUp * em.y) * aAnchor.w, 1.0);
  } else if (uMode == 2) {
    // Anchored at a pixel of the canvas (from its bottom left corner), for read-outs laid out by the scene.
    gl_Position = vec4((floor(aAnchor.xy + 0.5) + em * aAnchor.w) / uScreen * 2.0 - 1.0, 0.0, 1.0);
  } else {
    vec4 clip = uViewProj * vec4(aAnchor.xyz, 1.0);
    // Snapped to whole pixels, so that screen text is as sharp as the atlas allows.
    vec2 pixel = floor((clip.xy / clip.w * 0.5 + 0.5) * uScreen + 0.5);
    gl_Position = vec4(((pixel + em * aAnchor.w) / uScreen * 2.0 - 1.0) * clip.w, clip.z, clip.w);
  }
}
`;

const FRAGMENT = `
uniform sampler2D uAtlas;
uniform vec4 uHalo;
uniform float uHaloWidth;
uniform int uLinear;
in vec2 vUv;
in vec4 vColor;
in vec2 vLocal;
in vec4 vRect;
flat in vec4 vPanel;

vec4 glyph() {
  // A panel behind a label: uv.x < 0, a rounded rectangle of radius uv.y, with a border if uv.z is 1.
  if (vPanel.x < -0.5) {
    vec2 extent = (vRect.zw - vRect.xy) * 0.5;
    vec2 q = abs(vLocal - (vRect.xy + extent)) - extent + vPanel.y;
    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - vPanel.y;
    float fill = clamp(0.5 - d, 0.0, 1.0);
    float border = clamp(1.0 - abs(d + 0.75), 0.0, 1.0) * step(0.5, vPanel.z);
    return vec4(mix(vColor.rgb, uHalo.rgb, border * 0.85), fill * vColor.a);
  }

  float v = texture(uAtlas, vUv).r;
  float w = max(fwidth(v), 1e-4) * 0.6;
  float ink = smoothstep(0.5 - w, 0.5 + w, v);
  float halo = smoothstep(0.5 - uHaloWidth - w, 0.5 - uHaloWidth + w, v) * uHalo.a;

  return vec4(mix(uHalo.rgb, vColor.rgb, ink), max(ink, halo) * vColor.a);
}
`;

const WORLD_FRAGMENT = `${FRAGMENT}${OUTPUT}
void main() {
  vec4 c = glyph();

  if (c.a < 0.004) {
    discard;
  }

  writeColor(c.rgb, c.a);
}
`;

const OVERLAY_FRAGMENT = `${FRAGMENT}
layout(location = 0) out vec4 outColor;

void main() {
  vec4 c = glyph();

  if (c.a < 0.004) {
    discard;
  }

  outColor = c;
}
`;

// --- The atlas (CPU, once per worker) ---------------------------------------------------------------

const INF = 1e20;

// The squared distance transform of one row or column of `grid` (Felzenszwalb and Huttenlocher), in place.
function edt1d(grid, offset, stride, length, f, v, z) {
  for (let q = 0; q < length; q++) {
    f[q] = grid[offset + q * stride];
  }

  v[0] = 0;
  z[0] = -INF;
  z[1] = INF;

  let k = 0;

  for (let q = 1; q < length; q++) {
    let s = (f[q] + q * q - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]);

    while (s <= z[k]) {
      k -= 1;
      s = (f[q] + q * q - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]);
    }

    k += 1;
    v[k] = q;
    z[k] = s;
    z[k + 1] = INF;
  }

  k = 0;

  for (let q = 0; q < length; q++) {
    while (z[k + 1] < q) {
      k += 1;
    }

    grid[offset + q * stride] = (q - v[k]) * (q - v[k]) + f[v[k]];
  }
}

function edt(grid, width, height, scratch) {
  for (let x = 0; x < width; x++) {
    edt1d(grid, x, width, height, scratch.f, scratch.v, scratch.z);
  }

  for (let y = 0; y < height; y++) {
    edt1d(grid, y * width, 1, width, scratch.f, scratch.v, scratch.z);
  }
}

function canvas2d(width, height) {
  const surface = typeof OffscreenCanvas === 'function' ? new OffscreenCanvas(width, height) : Object.assign(document.createElement('canvas'), { width, height });

  return surface.getContext('2d', { willReadFrequently: true });
}

// The arrows of the four actions, drawn like a glyph of the font: a shaft and a head, pointing up before rotation.
function drawArrow(ctx, char, x, y, size) {
  const angle = { '↑': 0, '→': Math.PI / 2, '↓': Math.PI, '←': -Math.PI / 2 }[char];

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, -0.36 * size);
  ctx.lineTo(0.27 * size, -0.07 * size);
  ctx.lineTo(0.085 * size, -0.07 * size);
  ctx.lineTo(0.085 * size, 0.34 * size);
  ctx.lineTo(-0.085 * size, 0.34 * size);
  ctx.lineTo(-0.085 * size, -0.07 * size);
  ctx.lineTo(-0.27 * size, -0.07 * size);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// Loads the font (at most `wait` ms) and makes the atlas: { width, height, data (one byte a texel: 0.5 is the
// outline), glyphs: Map(char -> metrics in em) }.
export async function createAtlas(fontUrl, wait = 1500) {
  let family = 'sans-serif';

  if (fontUrl && typeof FontFace === 'function' && self.fonts) {
    try {
      const face = new FontFace(FAMILY, `url(${fontUrl})`, { weight: '100 900' });

      await Promise.race([face.load(), new Promise((resolve, reject) => setTimeout(reject, wait))]);
      self.fonts.add(face);
      family = `"${FAMILY}", sans-serif`;
    } catch (error) {
      // The font did not arrive in time: the labels use the system's sans-serif.
    }
  }

  const font = `500 ${FONT_SIZE}px ${family}`;
  const measure = canvas2d(8, 8);
  const glyphs = new Map();
  const pad = RADIUS + 1;
  let x = 0;
  let y = 0;
  let row = 0;

  measure.font = font;

  const boxes = [...CHARS].map(char => {
    const arrow = ARROWS.includes(char);
    const m = measure.measureText(char === ' ' ? 'n' : char);
    // Whole pixels, so that every glyph sits on the atlas's grid.
    const left = Math.ceil(arrow ? 0.3 * FONT_SIZE : m.actualBoundingBoxLeft);
    const right = Math.ceil(arrow ? 0.3 * FONT_SIZE : m.actualBoundingBoxRight);
    const ascent = Math.ceil(arrow ? 0.62 * FONT_SIZE : m.actualBoundingBoxAscent);
    const descent = Math.ceil(arrow ? 0.1 * FONT_SIZE : m.actualBoundingBoxDescent);
    const advance = arrow ? 0.72 * FONT_SIZE : measure.measureText(char).width;
    const width = char === ' ' ? 0 : left + right + 2 * pad;
    const height = char === ' ' ? 0 : ascent + descent + 2 * pad;

    if (x + width > ATLAS_WIDTH) {
      x = 0;
      y += row;
      row = 0;
    }

    const box = { char, arrow, left, right, ascent, descent, advance, width, height, x, y };

    x += width;
    row = Math.max(row, height);

    return box;
  });
  const atlasHeight = y + row;
  const ctx = canvas2d(ATLAS_WIDTH, atlasHeight);

  ctx.font = font;
  ctx.fillStyle = '#fff';
  ctx.textBaseline = 'alphabetic';
  boxes.forEach(box => {
    if (!box.width) {
      return;
    }

    if (box.arrow) {
      drawArrow(ctx, box.char, box.x + pad + box.left, box.y + pad + box.ascent - 0.26 * FONT_SIZE, FONT_SIZE);
    } else {
      ctx.fillText(box.char, box.x + pad + box.left, box.y + pad + box.ascent);
    }
  });

  const pixels = ctx.getImageData(0, 0, ATLAS_WIDTH, atlasHeight).data;
  const data = new Uint8Array(ATLAS_WIDTH * atlasHeight);
  const largest = Math.max(...boxes.map(box => Math.max(box.width, box.height)));
  const outer = new Float64Array(largest * largest);
  const inner = new Float64Array(largest * largest);
  const scratch = { f: new Float64Array(largest), v: new Uint16Array(largest), z: new Float64Array(largest + 1) };

  boxes.forEach(box => {
    const { width, height } = box;

    glyphs.set(box.char, {
      advance: box.advance / FONT_SIZE,
      x0: -(box.left + pad) / FONT_SIZE,
      x1: (box.right + pad) / FONT_SIZE,
      y0: -(box.descent + pad) / FONT_SIZE,
      y1: (box.ascent + pad) / FONT_SIZE,
      u0: box.x / ATLAS_WIDTH,
      v0: box.y / atlasHeight,
      u1: (box.x + width) / ATLAS_WIDTH,
      v1: (box.y + height) / atlasHeight,
      blank: !width,
    });

    if (!width) {
      return;
    }

    for (let j = 0; j < height; j++) {
      for (let i = 0; i < width; i++) {
        const a = pixels[4 * ((box.y + j) * ATLAS_WIDTH + box.x + i) + 3] / 255;
        const k = j * width + i;

        outer[k] = a === 1 ? 0 : a === 0 ? INF : Math.max(0, 0.5 - a) ** 2;
        inner[k] = a === 1 ? INF : a === 0 ? 0 : Math.max(0, a - 0.5) ** 2;
      }
    }

    edt(outer, width, height, scratch);
    edt(inner, width, height, scratch);

    for (let j = 0; j < height; j++) {
      for (let i = 0; i < width; i++) {
        const k = j * width + i;
        const d = Math.sqrt(outer[k]) - Math.sqrt(inner[k]);

        data[(box.y + j) * ATLAS_WIDTH + box.x + i] = Math.round(255 * Math.min(1, Math.max(0, 0.5 - d / (2 * RADIUS))));
      }
    }
  });

  return { width: ATLAS_WIDTH, height: atlasHeight, data, glyphs };
}

// --- Drawing (per context) -------------------------------------------------------------------------

// The text of one WebGL context. Its GPU side (the atlas's texture, the programs, the batches' buffers) is made
// again by restore() after a lost context; the batches keep their glyphs.
export function createText(gl, atlas) {
  const vertex = `${HEADER}${FRAME}${SHADER}`;
  const samplers = { uAtlas: 5 };
  const batches = new Set();
  let programs = null;
  let texture = null;

  function build() {
    programs = {
      world: createProgram(gl, vertex, `${HEADER}${FRAME}${WORLD_FRAGMENT}`, samplers),
      overlay: createProgram(gl, vertex, `${HEADER}${FRAME}${OVERLAY_FRAGMENT}`, samplers),
    };
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    texture = createTexture(gl, {
      width: atlas.width, height: atlas.height, internalFormat: gl.R8, format: gl.RED, type: gl.UNSIGNED_BYTE, data: atlas.data,
    });
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4);
    batches.forEach(rebuild => rebuild());
  }

  // A batch of up to `capacity` glyphs.
  function batch(capacity) {
    const data = new Float32Array(capacity * GLYPH_FLOATS);
    const stride = GLYPH_FLOATS * 4;
    const digits = new Int8Array(24);
    let buffer = null;
    let vao = null;
    let count = 0;
    let uploaded = -1;

    function rebuild() {
      buffer = createBuffer(gl, gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
      vao = createVertexArray(gl, [3, 4, 5, 6].map((location, i) => ({
        buffer, location, size: 4, stride, offset: i * 16, divisor: 1,
      })));
      uploaded = -1;
    }

    rebuild();
    batches.add(rebuild);

    function glyph(char, ax, ay, az, size, penX, penY, color, alpha) {
      const g = atlas.glyphs.get(char) || atlas.glyphs.get('?');

      if (!g.blank && count < capacity) {
        const o = count * GLYPH_FLOATS;

        data[o] = ax; data[o + 1] = ay; data[o + 2] = az; data[o + 3] = size;
        data[o + 4] = penX + g.x0; data[o + 5] = penY + g.y0; data[o + 6] = penX + g.x1; data[o + 7] = penY + g.y1;
        data[o + 8] = g.u0; data[o + 9] = g.v0; data[o + 10] = g.u1; data[o + 11] = g.v1;
        data[o + 12] = color[0]; data[o + 13] = color[1]; data[o + 14] = color[2]; data[o + 15] = alpha;
        count += 1;
      }

      return g.advance;
    }

    function width(text) {
      let w = 0;

      for (let i = 0; i < text.length; i++) {
        const g = atlas.glyphs.get(text[i]) || atlas.glyphs.get('?');

        w += g.advance;
      }

      return w;
    }

    const self = {
      get count() {
        return count;
      },
      clear() {
        count = 0;
        uploaded = -1;
      },
      // A label at an anchor, `size` world units (or pixels on the overlay) per em: `align` is 0 (left), 0.5
      // (centre) or 1 (right) and `dy` shifts it up or down, in em (-0.36 centres digits on the anchor). The
      // arguments are positional so that a call allocates nothing. Returns the width in em.
      text(text, ax, ay, az, size, color, align = 0.5, dy = -0.36, alpha = 1) {
        const w = width(text);
        let pen = -w * align;

        for (let i = 0; i < text.length; i++) {
          pen += glyph(text[i], ax, ay, az, size, pen, dy, color, alpha);
        }

        return w;
      },
      // A number as fmt() of viz/lib.js writes it (digits after the point, a real minus sign, never "-0"), without
      // making a string.
      number(value, decimals, ax, ay, az, size, color, align = 0.5, dy = -0.36, alpha = 1) {
        const scale = 10 ** decimals;
        let n = Math.round(Math.abs(value) * scale);

        // Near a tie, toFixed (which fmt uses) can round the other way than Math.round on the scaled value: then
        // ask it, which happens with numbers within a billionth of a tie only.
        if (Math.abs(Math.abs(value) * scale - Math.floor(Math.abs(value) * scale) - 0.5) < 1e-9) {
          n = Math.round(Number(Math.abs(value).toFixed(decimals)) * scale);
        }

        let length = 0;

        do {
          digits[length] = n % 10;
          n = Math.floor(n / 10);
          length += 1;
        } while (n > 0 || length <= decimals);

        let nonzero = false;
        let w = decimals ? atlas.glyphs.get('.').advance : 0;

        for (let i = 0; i < length; i++) {
          nonzero = nonzero || digits[i] !== 0;
          w += atlas.glyphs.get(DIGITS[digits[i]]).advance;
        }

        const negative = value < 0 && nonzero;

        if (negative) {
          w += atlas.glyphs.get('−').advance;
        }

        let pen = -w * align;

        if (negative) {
          pen += glyph('−', ax, ay, az, size, pen, dy, color, alpha);
        }

        for (let i = length - 1; i >= 0; i--) {
          pen += glyph(DIGITS[digits[i]], ax, ay, az, size, pen, dy, color, alpha);

          if (i === decimals && decimals) {
            pen += glyph('.', ax, ay, az, size, pen, dy, color, alpha);
          }
        }

        return w;
      },
      // A rounded panel (overlay only), in pixels around its anchor: x0, y0, x1, y1, corner radius, with a border
      // of the halo's colour if `border`.
      panel(ax, ay, az, x0, y0, x1, y1, radius, color, alpha, border = false) {
        if (count < capacity) {
          const o = count * GLYPH_FLOATS;

          data[o] = ax; data[o + 1] = ay; data[o + 2] = az; data[o + 3] = 1;
          data[o + 4] = x0; data[o + 5] = y0; data[o + 6] = x1; data[o + 7] = y1;
          data[o + 8] = -1; data[o + 9] = radius; data[o + 10] = border ? 1 : 0; data[o + 11] = 0;
          data[o + 12] = color[0]; data[o + 13] = color[1]; data[o + 14] = color[2]; data[o + 15] = alpha;
          count += 1;
        }
      },
      width,
      // Draws the batch: `world` (in the HDR pass, on a plane given by right and up, depth-tested) or the overlay
      // (after tone mapping, flat on the screen, sizes in pixels; with `pixels`, the anchors are pixels of the
      // canvas from its bottom left corner instead of points of the scene).
      draw({ world, right, up, screenWidth, screenHeight, halo, haloWidth = 0.12, pixels = false }) {
        if (!count) {
          return;
        }

        if (uploaded !== count) {
          gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
          gl.bufferSubData(gl.ARRAY_BUFFER, 0, data, 0, count * GLYPH_FLOATS);
          uploaded = count;
        }

        const entry = world ? programs.world : programs.overlay;
        const u = entry.uniforms;

        gl.useProgram(entry.program);
        gl.activeTexture(gl.TEXTURE5);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.uniform1i(u.uMode, world ? 0 : pixels ? 2 : 1);

        if (world) {
          gl.uniform3f(u.uRight, right[0], right[1], right[2]);
          gl.uniform3f(u.uUp, up[0], up[1], up[2]);
        } else {
          gl.uniform2f(u.uScreen, screenWidth, screenHeight);
        }

        gl.uniform4f(u.uHalo, halo[0], halo[1], halo[2], halo[3]);
        gl.uniform1f(u.uHaloWidth, haloWidth);
        gl.bindVertexArray(vao);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, count);
      },
      // The glyphs changed in place (same count): upload them again on the next draw.
      touch() {
        uploaded = -1;
      },
      dispose() {
        batches.delete(rebuild);
        gl.deleteBuffer(buffer);
        gl.deleteVertexArray(vao);
      },
    };

    return self;
  }

  function dispose() {
    gl.deleteTexture(texture);
    Object.values(programs).forEach(entry => gl.deleteProgram(entry.program));
  }

  build();

  return {
    // The programs, for the engine to check once they are linked (finishProgram).
    get programs() {
      return Object.values(programs);
    },
    batch,
    restore: build,
    dispose,
  };
}

const DIGITS = '0123456789';
