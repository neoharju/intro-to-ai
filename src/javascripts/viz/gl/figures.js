// Articulated figures for the scenes that need characters and machines rather than markers: a mesh whose every
// vertex carries [joint, material] (merge() of shapes.js tags them), drawn in one call. Up to four joints turn their
// parts about a pivot and an axis in the vertex shader (a head nods, a tail wags, an arm swings, a wheel rolls), the
// whole figure can squash and stretch about its feet (a hop that lands) and tilt, and up to eight materials give its parts
// their colour and roughness, a soft sheen at grazing angles for fur and felt, and a glow. A flash tints the whole
// figure (a warning), and both sides of thin parts (leaves) are lit.
import { createMesh, drawMesh } from './gpu';

const JOINTS = 4;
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
out vec3 vWorld;
out vec3 vNormal;
flat out int vMaterial;

// Rodrigues' rotation of v about a unit axis.
vec3 turn(vec3 v, vec3 axis, float angle) {
  float c = cos(angle);
  float s = sin(angle);

  return v * c + cross(axis, v) * s + axis * dot(axis, v) * (1.0 - c);
}

void main() {
  int joint = int(aTag.x + 0.5);
  vec3 p = aPosition;
  vec3 n = aNormal;

  if (joint > 0) {
    vec4 pivot = uPivot[joint - 1];
    vec3 axis = uAxis[joint - 1].xyz;

    p = pivot.xyz + turn(p - pivot.xyz, axis, pivot.w);
    n = turn(n, axis, pivot.w);
  }

  // Squash and stretch about the feet (the figure's origin is on the ground).
  p *= uScale.xyz;
  n /= uScale.xyz;

  // A tilt about the origin: a pitch about x (a fish's leap, a boat that rocks), then a roll about z.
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
  vMaterial = int(aTag.y + 0.5);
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
flat in int vMaterial;
uniform vec4 uColor[${MATERIALS}];
uniform vec4 uSurface[${MATERIALS}];
uniform vec3 uTint;
uniform float uFlash;
uniform float uGlow;
uniform vec3 uRim;

void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);

  // Thin parts (leaves, the brim of a hat) are seen from both sides.
  if (!gl_FrontFacing) {
    n = -n;
  }

  vec4 colour = uColor[vMaterial];
  vec4 surface = uSurface[vMaterial];
  Material m;

  m.albedo = mix(colour.rgb, uTint, uFlash);
  m.roughness = colour.a;
  m.metalness = surface.z;
  m.emissive = m.albedo * (surface.y + uGlow) + uTint * uFlash * 0.6;
  m.ao = 1.0;

  float shadow = shadowAt(vWorld, n);
  vec3 color = shade(m, vWorld, n, v, shadow);
  float rim = pow(1.0 - max(dot(n, v), 0.0), 3.0);

  // Fur and felt: a soft sheen of light at grazing angles (the retroreflection of fibres), brighter in the light.
  color += m.albedo * surface.x * rim * (0.45 + 0.55 * shadow) * 1.6;
  // Light through thin leaves: their back, seen against the key light, glows a little.
  color += m.albedo * surface.w * max(dot(-n, uLightDir.xyz), 0.0) * uLightColor.rgb * uLightDir.w * 0.35;
  color += uRim * rim;
  writeColor(color, 1.0);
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
// glow, metalness, translucency }.
export function createFigure(engine, geometry, { twoSided = false } = {}) {
  const { gl } = engine;
  const place = new Float32Array([0, 0, 0, 0]);
  const scale = new Float32Array([1, 1, 1, 0]);
  const tilt = new Float32Array(2);
  const pivots = new Float32Array(JOINTS * 4);
  const axes = new Float32Array(JOINTS * 4);
  const colors = new Float32Array(MATERIALS * 4);
  const surfaces = new Float32Array(MATERIALS * 4);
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
    material(i, { color, roughness = 0.6, sheen = 0, glow: own = 0, metalness = 0, translucency = 0 }) {
      colors[i * 4] = color[0]; colors[i * 4 + 1] = color[1]; colors[i * 4 + 2] = color[2]; colors[i * 4 + 3] = roughness;
      surfaces[i * 4] = sheen; surfaces[i * 4 + 1] = own; surfaces[i * 4 + 2] = metalness; surfaces[i * 4 + 3] = translucency;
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
      if (!gpu || hidden) {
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

      if (pass !== 'shadow') {
        gl.uniform4fv(u.uColor, colors);
        gl.uniform4fv(u.uSurface, surfaces);
        gl.uniform3fv(u.uTint, tint);
        gl.uniform1f(u.uFlash, flash);
        gl.uniform1f(u.uGlow, glow);
        gl.uniform3fv(u.uRim, rim);
      }

      if (twoSided) {
        gl.disable(gl.CULL_FACE);
      }

      drawMesh(gl, gpu.mesh);

      if (twoSided) {
        gl.enable(gl.CULL_FACE);
      }
    },
  };

  return figure;
}
