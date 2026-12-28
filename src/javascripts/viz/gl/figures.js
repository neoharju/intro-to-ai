// Articulated figures for the scenes that need characters and machines rather than markers: a mesh whose every
// vertex carries [bone, material] (merge() of shapes.js tags them), or the packed tags of the sculptures of
// sculpt.js ([first bone + 16 x second bone, material + 16 x second material, weight of the second bone, weight of
// the first material]), drawn in one call. Its skeleton has up to fifteen bones, each turning about its pivot and
// carrying its children (a thigh carries the shin, an upper arm the forearm): their matrices are made on the CPU each
// frame and the vertex shader skins each vertex with two of them, so that a knee or an elbow bends without tearing. A
// bone can also be a simple joint, turning about a pivot and an axis (a wheel, an oar's lock). The whole figure can
// squash and stretch about its feet (a hop that lands) and tilt, and up to sixteen materials give its parts their
// colour and roughness, a soft sheen at grazing angles for cloth and felt, a glow, and light through thin leaves; a
// vertex can lie between two materials, so that the edge of a marking is soft. A flash tints the whole figure (a
// warning).
//
// The surfaces are not flat colour: each material can have a procedural detail, drawn in the figure's own space so
// that it stays on its part as the part moves, both as colour and as relief (the height of the pattern bends the
// normal, bump mapping from screen-space derivatives, Mikkelsen's surface gradient): the planks and grain of wood,
// leather, speckled stone. A figure whose surfaces are more than that (the coat of a wolf, a man's skin and clothes, the
// leaves of a cabbage) brings GLSL of its own (`skin`), and hair that grows on it (hair.js).
import { createMesh, drawMesh } from './gpu';

const BONES = 16;
const MATERIALS = 16;
// How far a figure can reach beyond the balls round its bones (below), in its metres: where a joint bends, and with hair that grows
// on it (more than the longest there is, in the goat's beard).
const BEYOND = 0.02;
const HAIR = 0.2;

// How a figure stands: its place, size, tilt and bones, as uniforms, and the functions that carry a point or a direction
// of its rest pose into the scene (shared with the hair of hair.js, which grows on the same skeleton). Of each bone: its
// matrix (3 x 4, row by row), its turn (a quaternion), and its joint (its pivot at rest, and how far it bends along an
// arc).
export const RIG = `
uniform vec4 uPlace;
uniform vec4 uScale;
uniform vec2 uTilt;
uniform vec4 uBones[${BONES * 3}];
uniform vec4 uTurns[${BONES}];
uniform vec4 uJoints[${BONES}];

// A point (w = 1) or a direction (w = 0) carried by bone b.
vec3 bone(int b, vec4 v) {
  return vec3(dot(uBones[b * 3], v), dot(uBones[b * 3 + 1], v), dot(uBones[b * 3 + 2], v));
}

// The same, carried by two bones (share: how much by the second). Halfway between their two places it lies on the
// straight line from the one to the other, which cuts the corner: where a thin limb bends far (an elbow), it would lose
// half its thickness. There it goes along the arc instead, about the joint of the two: the pivot of the child, which is
// numbered after its parent.
vec3 carried(int first, int second, float share, vec4 v) {
  if (share == 0.0) {
    return bone(first, v);
  }

  vec3 straight = mix(bone(first, v), bone(second, v), share);
  vec4 joint = uJoints[max(first, second)];

  if (joint.w == 0.0) {
    return straight;
  }

  vec4 a = uTurns[first];
  vec4 b = uTurns[second];
  vec4 turn = normalize(mix(a, dot(a, b) < 0.0 ? -b : b, share));
  vec4 pivot = vec4(joint.xyz, 1.0) * v.w;
  vec3 arm = v.xyz - pivot.xyz;

  arm += 2.0 * cross(turn.xyz, cross(turn.xyz, arm) + turn.w * arm);

  return mix(straight, mix(bone(first, pivot), bone(second, pivot), share) + arm, joint.w);
}

// A direction of the figure's space turned as the figure is: its tilt (a pitch about x, then a roll about z), then
// its heading.
vec3 orient(vec3 v) {
  if (uTilt.x != 0.0 || uTilt.y != 0.0) {
    float cp = cos(uTilt.x);
    float sp = sin(uTilt.x);
    float cr = cos(uTilt.y);
    float sr = sin(uTilt.y);

    v = vec3(v.x, v.y * cp - v.z * sp, v.y * sp + v.z * cp);
    v = vec3(v.x * cr - v.y * sr, v.x * sr + v.y * cr, v.z);
  }

  float c = cos(uPlace.w);
  float s = sin(uPlace.w);

  return vec3(c * v.x + s * v.z, v.y, -s * v.x + c * v.z);
}
`;

const VERTEX = `
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec4 aTag;
#ifdef SKIN
layout(location = 3) in vec4 aSkin;
out vec4 vSkin;
out vec3 vFacing;
#endif
#ifdef COAT
layout(location = 4) in vec3 aFlow;
out vec3 vFlow;
#endif
${RIG}
#ifdef SHAPED
uniform vec2 uShape;
@SHAPE@
#endif
out vec3 vWorld;
out vec3 vNormal;
out vec3 vLocal;
out float vPaint;
flat out int vMaterial;
flat out int vMaterialB;

void main() {
  int bones = int(aTag.x + 0.5);
  int materials = int(aTag.y + 0.5);
  int first = bones & 15;
  int second = bones >> 4;
  float weight = aTag.z;

  vLocal = aPosition;
  vMaterial = materials & 15;
  vMaterialB = materials >> 4;
  vPaint = 1.0 - aTag.w;
#ifdef SKIN
  vSkin = aSkin;
  vFacing = aNormal;
#endif
#ifdef COAT
  vFlow = aFlow;
#endif

  vec3 rest = aPosition;
  vec3 facing = aNormal;
#ifdef SHAPED
  reshape(rest, facing);
#endif

  // Skinned by its two bones.
  vec3 p = carried(first, second, weight, vec4(rest, 1.0));
  vec3 n = carried(first, second, weight, vec4(facing, 0.0));

  // Squash and stretch about the feet (the figure's origin is on the ground).
  p *= uScale.xyz;
  n /= uScale.xyz;

  vec3 world = uPlace.xyz + orient(p);

  vWorld = world;
  vNormal = orient(n);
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
in float vPaint;
#ifdef SKIN
in vec4 vSkin;
in vec3 vFacing;
#endif
#ifdef COAT
in vec3 vFlow;
#endif
flat in int vMaterial;
flat in int vMaterialB;
uniform vec4 uColor[${MATERIALS}];
uniform vec4 uSurface[${MATERIALS}];
uniform vec4 uDetail[${MATERIALS}];
uniform vec3 uTint;
uniform float uFlash;
uniform float uGlow;
uniform vec3 uRim;

float hash13(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}

// (hash13 of the eight corners of a cell, all at once: what two of them have in common is asked for once. A driver copies the noise to
// each of the many places where a skin looks it up, and works through every copy as it compiles.)
float noise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);
  vec3 a = fract(i * 0.1031);
  vec3 b = fract((i + 1.0) * 0.1031);
  // Its corners below (at a.y) and above (at b.y), each time left and right in front, then left and right behind.
  vec4 x = vec4(a.x, b.x, a.x, b.x);
  vec4 z = vec4(a.z, a.z, b.z, b.z);
  vec4 across = x * (z + 31.32);
  vec4 back = z * (x + 31.32);
  vec4 low = across + a.y * (a.y + 31.32) + back;
  vec4 high = across + b.y * (b.y + 31.32) + back;

  low = fract((x + low + (a.y + low)) * (z + low));
  high = fract((x + high + (b.y + high)) * (z + high));

  vec4 sides = mix(vec4(low.xz, high.xz), vec4(low.yw, high.yw), u.x);
  vec2 ends = mix(sides.xy, sides.zw, u.y);

  return mix(ends.x, ends.y, u.z);
}

// Noise, with so many of its cells to a pixel: where they are too small to be drawn, its mean. (Then it is not worked out: this is what
// most of the shading of a figure is spent on. So it is with whatever a skin draws that would be finer than the pixels.)
float resolved(vec3 p, float cells) {
  if (cells >= 1.1) {
    return 0.5;
  }

  return mix(noise3(p), 0.5, smoothstep(0.4, 1.1, cells));
}

// Noise that fades away as its cells grow smaller than the pixels: whole with up to so many of them to a pixel (least), gone with so
// many (most).
float fading(vec3 p, float cells, float least, float most) {
  if (cells >= most) {
    return 0.0;
  }

  return noise3(p) * (1.0 - smoothstep(least, most, cells));
}

// A material's detail at a point of the figure: the height of its relief (for the bump) and a factor of its
// colour. kind: 0 none, 1 wood, 2 leather, 3 stone. How wood lies (d.w): planks along x, one above the other (0) or side by side on
// the flat (1); or one piece, with its grain along x (2), y (3) or z (4). (All of them are made of a noise in two or three sizes, which
// is looked up in one place: see noise3.)
vec2 detail(vec4 d, vec3 q) {
  int kind = int(d.x + 0.5);
  float s = d.y;

  if (kind < 1) {
    return vec2(0.0, 1.0);
  }

  int lie = int(d.w + 0.5);
  bool planks = lie < 2;
  // Along the grain, across it, and through the wood.
  vec3 g = lie == 1 ? q.xzy : lie == 3 ? q.yxz : lie == 4 ? q.zyx : q;
  vec3 cells = vec3(0.0);
  vec3 share = kind == 1 ? vec3(0.6, 0.4, 0.0) : kind == 2 ? vec3(0.7, 0.3, 0.0) : vec3(0.5, 0.3, 0.2);
  float grain = 0.0;

  if (kind == 1) {
    cells = max(fwidth(g.y), planks ? 0.0 : fwidth(g.z)) * s * vec3(9.0, 30.0, 0.0);
  }

  for (int i = 0; i < (kind == 3 ? 3 : 2); i++) {
    vec3 at = q * s * (i == 0 ? 1.0 : kind == 2 ? 3.1 : i == 1 ? 3.7 : 11.0);

    if (kind == 1) {
      float along = i == 0 ? 4.0 : 2.0;
      float across = s * (i == 0 ? 9.0 : 30.0);

      at = vec3(g.x * along, g.y * across, g.z * (planks ? along : across));
    }

    grain += resolved(at, cells[i]) * share[i];
  }

  if (kind == 1 && planks) {
    float plank = fract(g.y * s);
    float seam = 1.0 - smoothstep(0.0, 0.07, min(plank, 1.0 - plank));
    float board = hash13(vec3(floor(g.y * s), 1.0, 1.0));

    return vec2(grain * 0.5 - seam, (0.84 + 0.22 * board + 0.16 * grain) * (1.0 - 0.45 * seam));
  }

  return kind == 1 ? vec2(grain * 0.5, 0.86 + 0.22 * grain) : vec2(grain, kind == 2 ? 0.8 + 0.35 * grain : 0.72 + 0.5 * grain);
}

// How open a point lies to what is round about: a skin may lower it in its folds, which no light from behind the figure reaches.
float open = 1.0;
// How much of the sun gets past what is so close above a point that the shadow map cannot tell them apart (a hat, on a
// forehead).
float sheltered = 1.0;

@SURFACE@

void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);
  // Between two materials (the soft edge of a marking): their colours and surfaces mixed.
  float paint = vPaint;
  vec4 colour = mix(uColor[vMaterial], uColor[vMaterialB], paint);
  vec4 surface = mix(uSurface[vMaterial], uSurface[vMaterialB], paint);
  vec4 dA = uDetail[vMaterial];
  vec4 dB = uDetail[vMaterialB];

  // Thin parts (leaves, the brim of a hat) are seen from both sides.
  if (!gl_FrontFacing) {
    n = -n;
  }

  vec2 detailed = vec2(0.0, 1.0);
  float relief = 0.0;
  float ao = 1.0;

  if (dA.x > 0.5 || dB.x > 0.5) {
    // (Between two kinds of detail both are worked out.)
    bool both = abs(dA.x - dB.x) >= 0.5 && paint >= 0.002 && paint <= 0.998;
    vec4 d = both || paint < 0.002 ? dA : paint > 0.998 ? dB : mix(dA, dB, paint);

    detailed = detail(d, vLocal);
    relief = d.z;

    if (both) {
      detailed = mix(detailed, detail(dB, vLocal), paint);
      relief = mix(dA.z, dB.z, paint);
    }
  }

#ifdef SKIN
  dress(n, colour, surface, detailed, relief, ao);
#endif

  // The relief: the gradient of the pattern's height on the surface bends the normal. (How things change from pixel to pixel is
  // taken before the branch, which not all the neighbours may go into.)
  vec3 dpdx = dFdx(vWorld);
  vec3 dpdy = dFdy(vWorld);
  vec2 rise = vec2(dFdx(detailed.x), dFdy(detailed.x));

  if (relief > 0.0) {
    vec3 r1 = cross(dpdy, n);
    vec3 r2 = cross(n, dpdx);
    float det = dot(dpdx, r1);

    if (abs(det) > 1e-12) {
      n = normalize(n - relief * (rise.x * r1 + rise.y * r2) / det);
    }
  }

  Material m;

  m.albedo = mix(colour.rgb * detailed.y, uTint, uFlash);
  m.roughness = colour.a;
  m.metalness = surface.z;
  m.emissive = m.albedo * (surface.y + uGlow) + uTint * uFlash * 0.6;
  m.ao = ao;

  float shadow = shadowAt(vWorld, n) * sheltered;
  vec3 color = shade(m, vWorld, n, v, shadow);
  float rim = pow(1.0 - max(dot(n, v), 0.0), 3.0);

  // Cloth and felt: a soft sheen of light at grazing angles (the retroreflection of fibres), brighter in the light.
  color += m.albedo * surface.x * rim * (0.45 + 0.55 * shadow) * 1.6;
  // Light through thin leaves: their back, seen against the key light, glows a little.
  color += m.albedo * surface.w * max(dot(-n, uLightDir.xyz), 0.0) * uLightColor.rgb * uLightDir.w * 0.35;
  color += uRim * rim * open;
#ifdef SKIN
  color += finish(n, v, shadow);
#endif
  writeColor(color, 1.0);
  among();
}
`;

// The figures of a scene share one program (and its shadow variant), compiled once for each of the engine's contexts (after one that
// was lost there is another, and the old programs are of no use; the driver is not asked whether they are, for it answers only when it
// is through with all that it was given before, and that is every program of the scene). A figure whose skin differs from point to
// point has one of its own: `skin` is GLSL that defines dress(normal, colour and roughness, surface, detail, relief,
// ambient occlusion), which finds the skin's four numbers in vSkin, and in vLocal and vFacing where it is and which way it
// faces at rest; and finish(normal, view, shadow), light added at the end (what a wet eye mirrors). With `coat`, the fourth
// number is how long the fur is, and the flow at each vertex (vFlow) is the way it lies (three more numbers for a skin
// without fur). `samplers` names the textures it reads. `shape` is GLSL that defines reshape(point, normal): it changes the
// rest pose itself, before the bones carry it, as the two numbers of uShape say (a hand that closes).
const programs = new WeakMap();

// (A scene can have them made before it has the figures: these options are all that they need.)
export function programOf(engine, { skin = '', coat = false, shape = '', samplers = {} }) {
  const made = programs.get(engine.context) || new Map();
  const key = `${coat ? 'coat' : ''}${shape}${skin}`;
  let entry = made.get(key);

  programs.set(engine.context, made);

  if (!entry) {
    const defines = `${skin ? '#define SKIN\n' : ''}${coat ? '#define COAT\n' : ''}${shape ? '#define SHAPED\n' : ''}`;

    entry = engine.program({ vertex: defines + VERTEX.replace('@SHAPE@', () => shape), fragment: defines + FRAGMENT.replace('@SURFACE@', () => skin), samplers, shadow: true });
    made.set(key, entry);
  }

  return entry;
}

// The turn in a bone's matrix (3 x 4, row by row, from m[o] on), as a quaternion, into q[at]: from the largest of its
// four parts, which the others are divided by.
function turnOf(m, o, q, at) {
  const [xx, yy, zz] = [m[o], m[o + 5], m[o + 10]];
  const [x, y, z] = [m[o + 9] - m[o + 6], m[o + 2] - m[o + 8], m[o + 4] - m[o + 1]];
  const [xy, yz, zx] = [m[o + 1] + m[o + 4], m[o + 6] + m[o + 9], m[o + 8] + m[o + 2]];
  const four = xx + yy + zz > 0 ? [x, y, z, 1 + xx + yy + zz]
    : xx > yy && xx > zz ? [1 + xx - yy - zz, xy, zx, x]
      : yy > zz ? [xy, 1 - xx + yy - zz, yz, y] : [zx, yz, 1 - xx - yy + zz, z];
  const size = Math.hypot(...four);

  four.forEach((v, i) => {
    q[at + i] = v / size;
  });
}

// The balls that a figure lies in: for each bone that carries any of it, the middle of what it carries (at rest) and how far that
// reaches, [bone, x, y, z, radius].
function ballsOf({ positions, extra }) {
  const count = positions.length / 3;
  const size = extra.length / count;
  const least = new Float64Array(BONES * 3).fill(Infinity);
  const most = new Float64Array(BONES * 3).fill(-Infinity);
  const reach = new Float64Array(BONES);
  const each = visit => {
    for (let i = 0; i < count; i++) {
      const tag = Math.round(extra[i * size]);
      const share = size > 2 ? extra[i * size + 2] : 0;

      if (share < 1) {
        visit(tag & 15, i * 3);
      }

      if (share > 0) {
        visit(tag >> 4, i * 3);
      }
    }
  };

  each((bone, i) => {
    for (let k = 0; k < 3; k++) {
      least[bone * 3 + k] = Math.min(least[bone * 3 + k], positions[i + k]);
      most[bone * 3 + k] = Math.max(most[bone * 3 + k], positions[i + k]);
    }
  });

  const middle = least.map((v, k) => (v + most[k]) / 2);

  each((bone, i) => {
    const o = bone * 3;

    reach[bone] = Math.max(reach[bone], Math.hypot(positions[i] - middle[o], positions[i + 1] - middle[o + 1], positions[i + 2] - middle[o + 2]));
  });

  return Array.from(reach, (r, bone) => [bone, middle[bone * 3], middle[bone * 3 + 1], middle[bone * 3 + 2], r]).filter(ball => Number.isFinite(ball[1]));
}

// Gives a program with RIG how a figure stands.
export function setRig(gl, u, { place, scale, tilt, matrices, turns, joints }) {
  gl.uniform4fv(u.uPlace, place);
  gl.uniform4fv(u.uScale, scale);
  gl.uniform2fv(u.uTilt, tilt);
  gl.uniform4fv(u.uBones, matrices);
  gl.uniform4fv(u.uTurns, turns);
  gl.uniform4fv(u.uJoints, joints);
}

// A figure: its mesh (with tags) and its materials. Each material is { color: linear [r, g, b], roughness, sheen,
// glow, metalness, translucency, detail: [kind, scale, strength, extra] }. Options: twoSided (thin parts seen from
// behind), mask (drawn into the depth buffer only: a lid that keeps the water out of a boat), reflected (false: not drawn
// in a reflection), skin, coat and shape (a skin that differs from point to point, a rest pose that changes: see above),
// samplers and bind (the units of the textures that the skin reads, and what binds them before it is drawn), hair (wisps that
// grow on it: hair.js).
export function createFigure(engine, geometry, {
  twoSided = false, mask = false, reflected = true, skin = '', coat = false, shape = '', samplers = {}, bind = null, hair = null,
} = {}) {
  const { gl } = engine;
  const balls = ballsOf(geometry);
  const place = new Float32Array([0, 0, 0, 0]);
  const scale = new Float32Array([1, 1, 1, 0]);
  const tilt = new Float32Array(2);
  const shaped = new Float32Array(2);
  // The bones: parent, pivot, and their turn (Euler angles, or an axis and an angle); and their matrices.
  const bones = Array.from({ length: BONES }, () => ({ parent: 0, pivot: [0, 0, 0], shift: null, euler: null, axis: [0, 1, 0], angle: 0, matrix: null }));
  const matrices = new Float32Array(BONES * 12);
  const turns = new Float32Array(BONES * 4);
  const joints = new Float32Array(BONES * 4);
  const world = new Float64Array(BONES * 12);
  const rig = { place, scale, tilt, matrices, turns, joints };
  let posed = true;
  const colors = new Float32Array(MATERIALS * 4);
  const surfaces = new Float32Array(MATERIALS * 4);
  const details = new Float32Array(MATERIALS * 4);
  const tint = new Float32Array(3);
  const rim = new Float32Array(3);
  let flash = 0;
  let glow = 0;
  let hidden = false;
  let gpu = null;

  // Each bone's matrix in the figure's space: its parent's, then a turn about its pivot.
  function pose() {
    const r = new Float64Array(9);

    world.fill(0);
    world[0] = 1;
    world[5] = 1;
    world[10] = 1;

    for (let j = 1; j < BONES; j++) {
      const b = bones[j];

      if (b.matrix) {
        r.set(b.matrix);
      } else if (b.euler) {
        const [x, y, z] = b.euler;
        const [cx, sx, cy, sy, cz, sz] = [Math.cos(x), Math.sin(x), Math.cos(y), Math.sin(y), Math.cos(z), Math.sin(z)];

        r.set([cz * cy, cz * sy * sx - sz * cx, cz * sy * cx + sz * sx, sz * cy, sz * sy * sx + cz * cx, sz * sy * cx - cz * sx,
          -sy, cy * sx, cy * cx]);
      } else {
        const [ax, ay, az] = b.axis;
        const c = Math.cos(b.angle);
        const s = Math.sin(b.angle);
        const t = 1 - c;

        r.set([c + ax * ax * t, ax * ay * t - az * s, ax * az * t + ay * s, ay * ax * t + az * s, c + ay * ay * t, ay * az * t - ax * s,
          az * ax * t - ay * s, az * ay * t + ax * s, c + az * az * t]);
      }

      const [px, py, pz] = b.pivot;
      const [sx, sy, sz] = b.shift || [0, 0, 0];
      // The local matrix: turn about the pivot, T(p + shift) R T(-p).
      const local = [
        r[0], r[1], r[2], px + sx - (r[0] * px + r[1] * py + r[2] * pz),
        r[3], r[4], r[5], py + sy - (r[3] * px + r[4] * py + r[5] * pz),
        r[6], r[7], r[8], pz + sz - (r[6] * px + r[7] * py + r[8] * pz),
      ];
      const P = b.parent * 12;
      const o = j * 12;

      for (let row = 0; row < 3; row++) {
        const p0 = world[P + row * 4];
        const p1 = world[P + row * 4 + 1];
        const p2 = world[P + row * 4 + 2];

        for (let col = 0; col < 4; col++) {
          world[o + row * 4 + col] = p0 * local[col] + p1 * local[4 + col] + p2 * local[8 + col] + (col === 3 ? world[P + row * 4 + 3] : 0);
        }
      }
    }

    matrices.set(world);
    bones.forEach(({ pivot, arc = 0 }, j) => {
      turnOf(world, j * 12, turns, j * 4);
      joints.set(pivot, j * 4);
      joints[j * 4 + 3] = arc;
    });
    posed = false;
  }

  // Calls visit(x, y, z, radius) for its balls, carried by their bones as the shader carries its points, until one returns true.
  function reach(visit) {
    const [cp, sp, cr, sr, c, s] = [tilt[0], tilt[1], place[3]].flatMap(a => [Math.cos(a), Math.sin(a)]);
    const largest = Math.max(scale[0], scale[1], scale[2]);

    return balls.some(([j, bx, by, bz, r]) => {
      const m = j * 12;
      const x = scale[0] * (matrices[m] * bx + matrices[m + 1] * by + matrices[m + 2] * bz + matrices[m + 3]);
      const y = scale[1] * (matrices[m + 4] * bx + matrices[m + 5] * by + matrices[m + 6] * bz + matrices[m + 7]);
      const z = scale[2] * (matrices[m + 8] * bx + matrices[m + 9] * by + matrices[m + 10] * bz + matrices[m + 11]);
      const [y1, z1] = [y * cp - z * sp, y * sp + z * cp];
      const [x2, y2] = [x * cr - y1 * sr, x * sr + y1 * cr];

      return visit(place[0] + c * x2 + s * z1, place[1] + y2, place[2] - s * x2 + c * z1, (r + (hair ? HAIR : BEYOND)) * largest);
    });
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
    // The two numbers that its `shape` goes by.
    shape(a, b) {
      shaped[0] = a; shaped[1] = b;
    },
    // A simple joint j (1-15): its pivot, its unit axis and its angle now.
    joint(j, px, py, pz, ax, ay, az, angle) {
      bones[j] = { parent: 0, pivot: [px, py, pz], euler: null, axis: [ax, ay, az], angle, matrix: null };
      posed = true;
    },
    angle(j, angle) {
      bones[j].angle = angle;
      posed = true;
    },
    // A skeleton: for each bone j (1-15, parents before their children) its parent (0 for none), its pivot, and how much
    // of the way what lies at its joint goes along an arc as it bends (0 to 1; the fourth number is for the sculptor,
    // sculpt.js).
    skeleton(list) {
      list.forEach(([j, parent, pivot, , arc]) => {
        bones[j] = { parent, pivot, arc, euler: [0, 0, 0], axis: [0, 1, 0], angle: 0, matrix: null };
      });
      posed = true;
    },
    // A bone's turn about its pivot, relative to its parent: about x, then y, then z.
    pose(j, x, y = 0, z = 0) {
      const e = bones[j].euler;

      e[0] = x; e[1] = y; e[2] = z;
      bones[j].matrix = null;
      posed = true;
    },
    // How far a bone is shifted from its place on its parent (a shoulder blade that slides over the ribs).
    shift(j, x, y, z) {
      const b = bones[j];

      b.shift = b.shift || [0, 0, 0];
      b.shift[0] = x; b.shift[1] = y; b.shift[2] = z;
      posed = true;
    },
    // A bone's turn as a rotation matrix (3 x 3, row by row), relative to its parent: what an arm that reaches for
    // something is given.
    orient(j, m) {
      const b = bones[j];

      b.matrix = b.matrix || new Float64Array(9);
      b.matrix.set(m);
      posed = true;
    },
    // Where bone j is now: its matrix in the figure's space (3 x 4, row by row; read it at once, it is reused).
    bone(j) {
      if (posed) {
        pose();
      }

      return world.subarray(j * 12, j * 12 + 12);
    },
    material(i, { color, roughness = 0.6, sheen = 0, glow: own = 0, metalness = 0, translucency = 0, detail = null }) {
      const o = i * 4;

      colors[o] = color[0]; colors[o + 1] = color[1]; colors[o + 2] = color[2]; colors[o + 3] = roughness;
      surfaces[o] = sheen; surfaces[o + 1] = own; surfaces[o + 2] = metalness; surfaces[o + 3] = translucency;
      details.fill(0, o, o + 4);

      if (detail) {
        details.set(detail, o);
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
    // The balls in the scene that it lies in, if it is drawn: visit(x, y, z, radius).
    balls(visit) {
      if (!hidden) {
        if (posed) {
          pose();
        }

        reach((x, y, z, r) => {
          visit(x, y, z, r);

          return false;
        });
      }
    },
    gpu() {
      gpu = {
        mesh: createMesh(gl, geometry),
        program: programOf(engine, { skin, coat, shape, samplers }),
      };

      if (hair) {
        hair.gpu();
      }
    },
    draw(pass) {
      if (!gpu || hidden || (pass === 'reflection' && !reflected) || (mask && pass !== 'color')) {
        return;
      }

      const entry = pass === 'shadow' ? gpu.program.shadow : gpu.program.color;
      const u = entry.uniforms;

      if (posed) {
        pose();
      }

      if (hair && pass !== 'shadow') {
        hair.grow(pass, rig);
      }

      // (Only if any of it can be seen in the pass that is being drawn.)
      if (!mask && !reach(engine.sees)) {
        return;
      }

      gl.useProgram(entry.program);
      setRig(gl, u, rig);
      gl.uniform2fv(u.uShape, shaped);

      if (pass !== 'shadow') {
        gl.uniform4fv(u.uColor, colors);
        gl.uniform4fv(u.uSurface, surfaces);
        gl.uniform4fv(u.uDetail, details);
        gl.uniform3fv(u.uTint, tint);
        gl.uniform1f(u.uFlash, flash);
        gl.uniform1f(u.uGlow, glow);
        gl.uniform3fv(u.uRim, rim);

        if (bind) {
          bind();
        }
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

      if (twoSided) {
        gl.enable(gl.CULL_FACE);
      }

      if (hair && pass !== 'shadow') {
        hair.draw(pass, { rig, tint, flash, glow, rim });
      }
    },
  };

  return figure;
}
