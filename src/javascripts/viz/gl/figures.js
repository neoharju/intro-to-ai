// Articulated figures for the scenes that need characters and machines rather than markers: a mesh whose every
// vertex carries [joint, material] (merge() of shapes.js tags them), drawn in one call. Up to eight joints turn their
// parts about a pivot and an axis in the vertex shader (a head nods, a tail wags, a leg or an arm swings, a jaw
// chews), the whole figure can squash and stretch about its feet (a hop that lands) and tilt, and up to eight
// materials give its parts their colour and roughness, a soft sheen at grazing angles for fur and felt, a glow, and
// light through thin leaves. A flash tints the whole figure (a warning).
//
// The surfaces are not flat colour: each material can have a procedural detail, drawn in the figure's own space so
// that it stays on its part as the part moves, both as colour and as relief (the height of the pattern bends the
// normal, bump mapping from screen-space derivatives, Mikkelsen's surface gradient): the planks and grain of wood, a
// checked shirt, the twill of denim, woven straw, leather, the rings of a horn, speckled stone, skin. And a figure can
// grow fur: its furry materials are drawn again as shells, layer on layer pushed out along the normal and drooping a
// little, in which strands (cells of a lattice in the figure's space, round, thinning to their tips) are cut out with
// alpha to coverage, so that their edges are smoothed by the multisampling.
import { createMesh, drawMesh } from './gpu';

const JOINTS = 8;
const MATERIALS = 8;

const VERTEX = `
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aTag;
uniform vec4 uPlace;
uniform vec4 uScale;
uniform vec2 uTilt;
uniform vec4 uPivot[${JOINTS}];
uniform vec4 uAxis[${JOINTS}];
uniform float uShell;
uniform vec4 uFur[${MATERIALS}];
out vec3 vWorld;
out vec3 vNormal;
out vec3 vLocal;
out vec3 vLocalNormal;
flat out int vMaterial;

// Rodrigues' rotation of v about a unit axis.
vec3 turn(vec3 v, vec3 axis, float angle) {
  float c = cos(angle);
  float s = sin(angle);

  return v * c + cross(axis, v) * s + axis * dot(axis, v) * (1.0 - c);
}

void main() {
  int joint = int(aTag.x + 0.5);
  int material = int(aTag.y + 0.5);
  vec3 p = aPosition;
  vec3 n = aNormal;

  vLocal = aPosition;
  vLocalNormal = aNormal;
  vMaterial = material;

  // A shell of fur: pushed out along the normal by its share of the fur's length, drooping as it goes; the parts
  // without fur are sent outside the view.
  if (uShell > 0.0) {
    vec4 fur = uFur[material];

    if (fur.x <= 0.0) {
      vWorld = vec3(0.0);
      vNormal = vec3(0.0, 1.0, 0.0);
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }

    p += n * fur.x * uShell;
    p.y -= fur.z * fur.x * uShell * uShell;
  }

  if (joint > 0) {
    vec4 pivot = uPivot[joint - 1];
    vec3 axis = uAxis[joint - 1].xyz;

    p = pivot.xyz + turn(p - pivot.xyz, axis, pivot.w);
    n = turn(n, axis, pivot.w);
  }

  // Squash and stretch about the feet (the figure's origin is on the ground).
  p *= uScale.xyz;
  n /= uScale.xyz;

  // A tilt about the origin: a pitch about x (a fish's leap, a rower leaning), then a roll about z.
  if (uTilt.x != 0.0 || uTilt.y != 0.0) {
    float cp = cos(uTilt.x);
    float sp = sin(uTilt.x);
    float cr = cos(uTilt.y);
    float sr = sin(uTilt.y);

    p = vec3(p.x, p.y * cp - p.z * sp, p.y * sp + p.z * cp);
    n = vec3(n.x, n.y * cp - n.z * sp, n.y * sp + n.z * cp);
    p = vec3(p.x * cr - p.y * sr, p.x * sr + p.y * cr, p.z);
    n = vec3(n.x * cr - n.y * sr, n.x * sr + n.y * cr, n.z);
  }

  float c = cos(uPlace.w);
  float s = sin(uPlace.w);
  vec3 world = uPlace.xyz + vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);

  vWorld = world;
  vNormal = vec3(c * n.x + s * n.z, n.y, -s * n.x + c * n.z);
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(world, 1.0);
#else
  gl_Position = uViewProj * vec4(world, 1.0);
#endif
}
`;

const FRAGMENT = `
in vec3 vWorld;
in vec3 vNormal;
in vec3 vLocal;
in vec3 vLocalNormal;
flat in int vMaterial;
uniform vec4 uColor[${MATERIALS}];
uniform vec4 uSurface[${MATERIALS}];
uniform vec4 uDetail[${MATERIALS}];
uniform vec4 uFur[${MATERIALS}];
uniform vec3 uTint;
uniform float uFlash;
uniform float uGlow;
uniform vec3 uRim;
uniform float uShell;

float hash13(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}

float noise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);

  return mix(mix(mix(hash13(i), hash13(i + vec3(1.0, 0.0, 0.0)), u.x),
      mix(hash13(i + vec3(0.0, 1.0, 0.0)), hash13(i + vec3(1.0, 1.0, 0.0)), u.x), u.y),
    mix(mix(hash13(i + vec3(0.0, 0.0, 1.0)), hash13(i + vec3(1.0, 0.0, 1.0)), u.x),
      mix(hash13(i + vec3(0.0, 1.0, 1.0)), hash13(i + vec3(1.0, 1.0, 1.0)), u.x), u.y), u.z);
}

// A material's detail at a point of the figure: the height of its relief (for the bump) and a factor of its
// colour. kind: 1 fur, 2 wood planks, 3 checked cloth, 4 denim, 5 woven straw, 6 leather, 7 horn, 8 stone, 9 skin.
vec2 detail(vec4 d, vec3 q) {
  int kind = int(d.x + 0.5);
  float s = d.y;

  if (kind == 1) {
    float streak = noise3(q * vec3(s, s * 0.35, s)) * 0.6 + noise3(q * s * 2.7) * 0.4;

    return vec2(streak, 0.82 + 0.36 * streak);
  }

  if (kind == 2) {
    float plank = fract(q.y * s);
    float seam = 1.0 - smoothstep(0.0, 0.07, min(plank, 1.0 - plank));
    float grain = noise3(vec3(q.x * 4.0, q.y * s * 9.0, q.z * 4.0)) * 0.6 + noise3(q * vec3(2.0, s * 30.0, 2.0)) * 0.4;
    float board = hash13(vec3(floor(q.y * s), 1.0, 1.0));

    return vec2(grain * 0.5 - seam, (0.84 + 0.22 * board + 0.16 * grain) * (1.0 - 0.45 * seam));
  }

  if (kind == 3) {
    vec2 cell = fract(q.xy * s + vec2(q.z * s * 0.5, 0.0));
    float a = step(0.5, cell.x);
    float b = step(0.5, cell.y);
    float thread = sin(q.x * s * 40.0) * sin(q.y * s * 40.0);

    return vec2(thread * 0.5 + 0.5, mix(1.0, d.w, (a + b) * 0.5) * (0.94 + 0.06 * thread));
  }

  if (kind == 4) {
    float twill = sin((q.x + q.y + q.z) * s * 6.2831853);
    float fade = noise3(q * 7.0);

    return vec2(twill * 0.5 + 0.5, (0.86 + 0.1 * twill) * (0.9 + 0.25 * fade));
  }

  if (kind == 5) {
    float r = length(q.xz);
    float a = atan(q.z, q.x);
    float weave = sin(r * s * 6.2831853) * sin(a * 48.0 + sin(r * s * 3.14159) * 1.5);

    return vec2(weave * 0.5 + 0.5, 0.86 + 0.16 * weave);
  }

  if (kind == 6) {
    float creases = noise3(q * s) * 0.7 + noise3(q * s * 3.1) * 0.3;

    return vec2(creases, 0.8 + 0.35 * creases);
  }

  if (kind == 7) {
    float rings = sin(length(q - vec3(0.0, d.w, 0.0)) * s * 6.2831853);

    return vec2(rings * 0.5 + 0.5, 0.88 + 0.14 * rings);
  }

  if (kind == 8) {
    float speckle = noise3(q * s) * 0.5 + noise3(q * s * 3.7) * 0.3 + noise3(q * s * 11.0) * 0.2;

    return vec2(speckle, 0.72 + 0.5 * speckle);
  }

  if (kind == 9) {
    float mottle = noise3(q * s) * 0.6 + noise3(q * s * 4.0) * 0.4;

    return vec2(mottle, 0.93 + 0.12 * mottle);
  }

  return vec2(0.0, 1.0);
}

void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);
  vec4 colour = uColor[vMaterial];
  vec4 surface = uSurface[vMaterial];
  vec4 d = uDetail[vMaterial];
  float alpha = 1.0;
  float tone = 1.0;

  // Thin parts (leaves, the brim of a hat) are seen from both sides.
  if (!gl_FrontFacing) {
    n = -n;
  }

  // A strand of fur, in a shell: round, thinning towards its tip, so that fewer strands reach the outer shells.
  if (uShell > 0.0) {
    vec4 fur = uFur[vMaterial];
    vec3 q = vLocal * fur.y;
    vec3 cell = floor(q);
    vec3 f = fract(q) - 0.5;
    vec3 ln = normalize(vLocalNormal);
    float r = length(f - dot(f, ln) * ln);
    float height = 0.35 + 0.65 * hash13(cell);
    float thick = 0.5 * (1.0 - uShell / height);

    alpha = 1.0 - smoothstep(thick - 0.14, thick, r);

    if (uShell > height || alpha < 0.02) {
      discard;
    }

    tone = mix(0.55, 1.12, uShell) * (0.85 + 0.3 * hash13(cell + 7.0));
  }

  vec2 detailed = vec2(0.0, 1.0);

  if (d.x > 0.5) {
    detailed = detail(d, vLocal);

    // The relief: the gradient of the pattern's height on the surface bends the normal.
    vec3 dpdx = dFdx(vWorld);
    vec3 dpdy = dFdy(vWorld);
    vec3 r1 = cross(dpdy, n);
    vec3 r2 = cross(n, dpdx);
    float det = dot(dpdx, r1);

    if (abs(det) > 1e-12) {
      vec3 gradient = (dFdx(detailed.x) * r1 + dFdy(detailed.x) * r2) / det;

      n = normalize(n - d.z * gradient);
    }
  }

  Material m;

  m.albedo = mix(colour.rgb * detailed.y * tone, uTint, uFlash);
  m.roughness = colour.a;
  m.metalness = surface.z;
  m.emissive = m.albedo * (surface.y + uGlow) + uTint * uFlash * 0.6;
  m.ao = uShell > 0.0 ? mix(0.6, 1.0, uShell) : 1.0;

  float shadow = shadowAt(vWorld, n);
  vec3 color = shade(m, vWorld, n, v, shadow);
  float rim = pow(1.0 - max(dot(n, v), 0.0), 3.0);

  // Fur and felt: a soft sheen of light at grazing angles (the retroreflection of fibres), brighter in the light.
  color += m.albedo * surface.x * rim * (0.45 + 0.55 * shadow) * 1.6;
  // Light through thin leaves: their back, seen against the key light, glows a little.
  color += m.albedo * surface.w * max(dot(-n, uLightDir.xyz), 0.0) * uLightColor.rgb * uLightDir.w * 0.35;
  color += uRim * rim;
  writeColor(color, alpha);
}
`;

// The figures of a scene share one program (and its shadow variant), compiled once: made again only when the
// context has been lost and restored, which leaves the old program invalid.
const programs = new WeakMap();

function sharedProgram(engine) {
  let entry = programs.get(engine);

  if (!entry || !engine.gl.isProgram(entry.color.program)) {
    entry = engine.program({ vertex: VERTEX, fragment: FRAGMENT, shadow: true });
    programs.set(engine, entry);
  }

  return entry;
}

// A figure: its mesh (with tags) and its materials. Each material is { color: linear [r, g, b], roughness, sheen,
// glow, metalness, translucency, detail: [kind, scale, strength, extra], fur: [length, density, droop] }. Options:
// twoSided (thin parts seen from behind), shells (layers of fur, for the materials that have it), mask (drawn into
// the depth buffer only: a lid that keeps the water out of a boat), reflected (false: not drawn in a reflection).
export function createFigure(engine, geometry, { twoSided = false, shells = 0, mask = false, reflected = true } = {}) {
  const { gl } = engine;
  const place = new Float32Array([0, 0, 0, 0]);
  const scale = new Float32Array([1, 1, 1, 0]);
  const tilt = new Float32Array(2);
  const pivots = new Float32Array(JOINTS * 4);
  const axes = new Float32Array(JOINTS * 4);
  const colors = new Float32Array(MATERIALS * 4);
  const surfaces = new Float32Array(MATERIALS * 4);
  const details = new Float32Array(MATERIALS * 4);
  const furs = new Float32Array(MATERIALS * 4);
  const tint = new Float32Array(3);
  const rim = new Float32Array(3);
  let flash = 0;
  let glow = 0;
  let hidden = false;
  let gpu = null;

  for (let j = 0; j < JOINTS; j++) {
    axes[j * 4 + 1] = 1;
  }

  const figure = {
    place(x, y, z, yaw) {
      place[0] = x; place[1] = y; place[2] = z; place[3] = yaw;
    },
    scale(x, y, z) {
      scale[0] = x; scale[1] = y; scale[2] = z;
    },
    tilt(pitch, roll) {
      tilt[0] = pitch; tilt[1] = roll;
    },
    // Joint j (1-4): its pivot, its unit axis and its angle now.
    joint(j, px, py, pz, ax, ay, az, angle) {
      const o = (j - 1) * 4;

      pivots[o] = px; pivots[o + 1] = py; pivots[o + 2] = pz; pivots[o + 3] = angle;
      axes[o] = ax; axes[o + 1] = ay; axes[o + 2] = az;
    },
    angle(j, angle) {
      pivots[(j - 1) * 4 + 3] = angle;
    },
    material(i, { color, roughness = 0.6, sheen = 0, glow: own = 0, metalness = 0, translucency = 0, detail = null, fur = null }) {
      const o = i * 4;

      colors[o] = color[0]; colors[o + 1] = color[1]; colors[o + 2] = color[2]; colors[o + 3] = roughness;
      surfaces[o] = sheen; surfaces[o + 1] = own; surfaces[o + 2] = metalness; surfaces[o + 3] = translucency;
      details.fill(0, o, o + 4);
      furs.fill(0, o, o + 4);

      if (detail) {
        details.set(detail, o);
      }

      if (fur) {
        furs.set(fur, o);
      }
    },
    // The glow of material i alone (a light that flares), without making a new material.
    setGlow(i, amount) {
      surfaces[i * 4 + 1] = amount;
    },
    // A tint over the whole figure (0 to 1 of `color`), and a glow (a highlight under the pointer).
    flash(amount, r = 1, g = 0, b = 0) {
      flash = amount;
      tint[0] = r; tint[1] = g; tint[2] = b;
    },
    glow(amount) {
      glow = amount;
    },
    // Whether it is drawn (a fish under the water is not).
    show(visible) {
      hidden = !visible;
    },
    rim,
    gpu() {
      gpu = {
        mesh: createMesh(gl, geometry),
        program: sharedProgram(engine),
      };
    },
    draw(pass) {
      if (!gpu || hidden || (pass === 'reflection' && !reflected) || (mask && pass !== 'color')) {
        return;
      }

      const entry = pass === 'shadow' ? gpu.program.shadow : gpu.program.color;
      const u = entry.uniforms;

      gl.useProgram(entry.program);
      gl.uniform4fv(u.uPlace, place);
      gl.uniform4fv(u.uScale, scale);
      gl.uniform2fv(u.uTilt, tilt);
      gl.uniform4fv(u.uPivot, pivots);
      gl.uniform4fv(u.uAxis, axes);
      gl.uniform1f(u.uShell, 0);

      if (pass !== 'shadow') {
        gl.uniform4fv(u.uColor, colors);
        gl.uniform4fv(u.uSurface, surfaces);
        gl.uniform4fv(u.uDetail, details);
        gl.uniform4fv(u.uFur, furs);
        gl.uniform3fv(u.uTint, tint);
        gl.uniform1f(u.uFlash, flash);
        gl.uniform1f(u.uGlow, glow);
        gl.uniform3fv(u.uRim, rim);
      }

      if (twoSided) {
        gl.disable(gl.CULL_FACE);
      }

      if (mask) {
        gl.colorMask(false, false, false, false);
      }

      drawMesh(gl, gpu.mesh);

      if (mask) {
        gl.colorMask(true, true, true, true);
      }

      // The fur, in the colour pass only: shell after shell, outwards.
      if (shells > 0 && pass === 'color') {
        gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);

        for (let k = 1; k <= shells; k++) {
          gl.uniform1f(u.uShell, k / shells);
          drawMesh(gl, gpu.mesh);
        }

        gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
      }

      if (twoSided) {
        gl.enable(gl.CULL_FACE);
      }
    },
  };

  return figure;
}
