// The shaders of the header and course map renderer (GLSL ES 3.00, WebGL 2). The scene is drawn into a
// floating-point target (pipeline.js) with additive blending: in the dark theme its values are light, in the light
// theme they are the absorbance of ink (how much of each colour the paper loses), so the same scene and the same
// bloom serve both, and only the composite tells them apart.
//
// Every element of the scene is a sprite or a strip whose shape is computed per pixel, already anti-aliased:
//
//   - nodes: an emissive core with a soft halo. Out of focus (depth of field), the core widens into a flat disc with
//     a brighter rim, like the bokeh of a real lens, with its energy kept (the larger the disc, the fainter); moving
//     fast, it is stretched along its motion (a streak);
//   - edges: quadratic curves (straight when their bend is zero) drawn as strips of segments, as wide as their
//     line plus a soft falloff, widened and dimmed by defocus; their colour runs from one node's to the other's;
//   - signals: a bright head with a tail, travelling along an edge;
//   - dust: thousands of motes in depth, placed and moved entirely here (from their index and the time), drawn
//     as bokeh discs;
//   - the light of the intro: a point of light with an anamorphic streak, and the ring of its shockwave.
//
// Positions are in CSS pixels: the camera (math.js) shows the plane z = 0 at exactly the size of the canvas.

const VERSION = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`;

// What every sprite of the scene shares: the camera, the size of the target, the depth of field, and the nodes.
// A node is three texels: (position, radius), (colour, brightness) and (motion since the last frame, unused).
const SCENE = `${VERSION}
uniform mat4 uViewProj;
uniform vec2 uViewport;
uniform float uScale;
uniform float uFocal;
uniform float uFocus;
uniform float uAperture;
uniform sampler2D uNodes;

float coc(float d) {
  return uAperture * abs(d - uFocus) / d;
}

vec4 nodeAt(int i, int row) {
  return texelFetch(uNodes, ivec2(i, row), 0);
}

vec2 clipOffset(vec2 css, float w) {
  return css * uScale * 2.0 / uViewport * w;
}

const vec4 HIDDEN = vec4(2.0, 2.0, 2.0, 1.0);
`;

// A sprite in the frame of its motion: x along it (the streak behind, towards -x), y across.
const SPRITE_FRAGMENT = `${VERSION}
in vec2 vLocal;
in float vRadius;
in float vStreak;
in vec3 vColor;
in float vSharp;
out vec4 outColor;

void main() {
  float x = clamp(vLocal.x, -vStreak, 0.0);
  vec2 q = vec2(vLocal.x - x, vLocal.y) / vRadius;
  float d2 = dot(q, q);
  float d = sqrt(d2);
  float core = exp(-2.2 * d2);
  float disc = (1.0 - smoothstep(0.8, 1.04, d)) * (0.74 + 0.34 * smoothstep(0.42, 0.96, d));
  float halo = 0.055 * exp(-1.6 * d);
  float tail = vStreak > 0.0 ? 1.0 + 0.8 * x / vStreak : 1.0;
  outColor = vec4(vColor * (mix(disc * 0.6, core, vSharp) + halo) * tail, 0.0);
}
`;

export const NODE_VERTEX = `${SCENE}
layout(location = 0) in vec2 aCorner;
out vec2 vLocal;
out float vRadius;
out float vStreak;
out vec3 vColor;
out float vSharp;

void main() {
  vec4 n0 = nodeAt(gl_InstanceID, 0);
  vec4 n1 = nodeAt(gl_InstanceID, 1);
  vec4 n2 = nodeAt(gl_InstanceID, 2);
  vec4 clip = uViewProj * vec4(n0.xyz, 1.0);
  float d = max(clip.w, 1.0);
  float r = n0.w * uFocal / d;
  float c = coc(d);
  float pixel = 0.6 / uScale;
  float radius = sqrt(r * r + c * c + pixel * pixel);
  float energy = n1.w * (r * r + pixel * pixel) / (radius * radius);

  if (energy < 0.002 || clip.w < 1.0) {
    gl_Position = HIDDEN;
    return;
  }

  vec4 before = uViewProj * vec4(n0.xyz - n2.xyz, 1.0);
  vec2 motion = (clip.xy / clip.w - before.xy / max(before.w, 1.0)) * 0.5 * uViewport / uScale;
  float speed = length(motion);
  vec2 along = speed > 0.05 ? motion / speed : vec2(1.0, 0.0);
  float streak = min(speed, 56.0);
  float extent = radius * 2.4;
  vec2 local = vec2(aCorner.x > 0.0 ? extent : -extent - streak, aCorner.y * extent);

  clip.xy += clipOffset(along * local.x + vec2(-along.y, along.x) * local.y, clip.w);
  gl_Position = clip;
  vLocal = local;
  vRadius = radius;
  vStreak = streak;
  vColor = n1.rgb * energy / (1.0 + 0.5 * streak / radius);
  vSharp = r * r / (r * r + c * c + 1e-4);
}
`;

export const NODE_FRAGMENT = SPRITE_FRAGMENT;

// The dust: its motes drift through a box (wrapping around, faded near its faces so that they never pop), twinkle
// slowly, and are pushed outwards by the shockwave of the intro as it passes.
export const DUST_VERTEX = `${SCENE}
layout(location = 0) in vec2 aCorner;
uniform vec3 uBoxMin;
uniform vec3 uBoxSize;
uniform float uTime;
uniform vec3 uDustColor;
uniform vec4 uShock;
out vec2 vLocal;
out float vRadius;
out float vStreak;
out vec3 vColor;
out float vSharp;

uvec3 pcg(uvec3 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z;
  v.y += v.z * v.x;
  v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z;
  v.y += v.z * v.x;
  v.z += v.x * v.y;
  return v;
}

void main() {
  uint id = uint(gl_InstanceID);
  vec3 h = vec3(pcg(uvec3(id, id ^ 0xA511E9B3u, id * 747796405u + 7u))) / 4294967295.0;
  vec3 k = vec3(pcg(uvec3(id + 7919u, id * 3u + 1u, id ^ 0x63D83595u))) / 4294967295.0;
  vec3 drift = (k - 0.5) * vec3(11.0, 7.0, 9.0);
  vec3 rel = mod(h * uBoxSize + drift * uTime, uBoxSize);
  vec3 near = min(rel, uBoxSize - rel) / (uBoxSize * 0.07);
  vec3 p = uBoxMin + rel;

  if (uShock.w > 0.0) {
    vec2 off = p.xy - uShock.xy;
    float r = max(length(off), 1.0);
    p.xy += off / r * uShock.w * 22.0 * exp(-pow((r - uShock.z) / 46.0, 2.0));
  }

  vec4 clip = uViewProj * vec4(p, 1.0);
  float d = max(clip.w, 1.0);
  float r = (0.45 + 0.85 * k.x) * uFocal / d;
  float c = coc(d);
  float pixel = 0.6 / uScale;
  float radius = sqrt(r * r + c * c + pixel * pixel);
  float twinkle = 0.55 + 0.45 * sin(uTime * (0.35 + 0.8 * h.y) + 6.2832 * h.z);
  float energy = (r * r + pixel * pixel) / (radius * radius) * twinkle * clamp(min(min(near.x, near.y), near.z), 0.0, 1.0)
    * (0.3 + 0.7 * k.z);

  if (energy < 0.004 || clip.w < 1.0) {
    gl_Position = HIDDEN;
    return;
  }

  vec2 local = aCorner * radius * 2.4;

  clip.xy += clipOffset(local, clip.w);
  gl_Position = clip;
  vLocal = local;
  vRadius = radius;
  vStreak = 0.0;
  vColor = uDustColor * energy;
  vSharp = r * r / (r * r + c * c + 1e-4);
}
`;

export const DUST_FRAGMENT = SPRITE_FRAGMENT;

// An edge is three texels: (node a, node b, half-width, brightness), (bend, group) and (colour, how much of it
// replaces the colours of the nodes). The bend moves the control point of the curve from the midpoint; it is given
// in the box of its formation (formations.js), and its group (the formation it belongs to) turns and scales it as
// that formation is turned and scaled this frame, so that an arc stays an arc while its formation sways.
const EDGE_GEOMETRY = `
uniform sampler2D uEdges;
uniform mat3 uTurn[8];
uniform vec3 uSpan[8];

struct Curve {
  vec3 point;
  vec3 tangent;
  vec3 color;
  float width;
  float bright;
};

Curve curveAt(int e, float t) {
  vec4 e0 = texelFetch(uEdges, ivec2(e, 0), 0);
  vec4 e1 = texelFetch(uEdges, ivec2(e, 1), 0);
  vec4 e2 = texelFetch(uEdges, ivec2(e, 2), 0);
  int i = int(e0.x);
  int j = int(e0.y);
  vec3 a = nodeAt(i, 0).xyz;
  vec3 b = nodeAt(j, 0).xyz;
  int group = int(e1.w);
  vec3 control = 0.5 * (a + b) + uTurn[group] * (uSpan[group] * e1.xyz);
  Curve curve;
  curve.point = mix(mix(a, control, t), mix(control, b, t), t);
  curve.tangent = mix(control - a, b - control, t);
  curve.color = mix(mix(nodeAt(i, 1).rgb, nodeAt(j, 1).rgb, t), e2.rgb, e2.a);
  curve.width = e0.z;
  curve.bright = e0.w;
  return curve;
}

vec2 screenDirection(vec4 clip, vec3 point, vec3 tangent) {
  vec4 ahead = uViewProj * vec4(point + tangent * 0.01, 1.0);
  vec2 dir = (ahead.xy / max(ahead.w, 1.0) - clip.xy / clip.w) * uViewport;
  float len = length(dir);
  return len > 1e-6 ? dir / len : vec2(1.0, 0.0);
}
`;

const STRIP_FRAGMENT = `${VERSION}
in float vAcross;
in float vHalf;
in float vGlow;
in vec3 vColor;
out vec4 outColor;

void main() {
  float x = abs(vAcross);
  float core = clamp(vHalf + 0.5 - x, 0.0, 1.0);
  float glow = 0.2 * exp(-2.0 * (x / vGlow) * (x / vGlow));
  outColor = vec4(vColor * (core + glow), 0.0);
}
`;

// The width of a strip in render pixels: its line, widened by defocus; a line thinner than a pixel is drawn a pixel
// wide and dimmer, so that it neither flickers nor disappears.
const STRIP_WIDTH = `
float stripHalf(float width, float d, out float thin) {
  float w = width * uFocal / d;
  float c = 0.45 * coc(d);
  float shown = max(sqrt(w * w + c * c) * uScale, 0.5);
  thin = w * uScale / shown;
  return shown;
}
`;

// The edges of the formations: as many strips as there are edges in the texture, each of SEGMENTS segments. An
// edge whose alpha is zero is dropped before rasterization.
export const EDGE_VERTEX = `${SCENE}${EDGE_GEOMETRY}${STRIP_WIDTH}
layout(location = 0) in vec2 aSegment;
layout(location = 1) in float aAlpha;
out float vAcross;
out float vHalf;
out float vGlow;
out vec3 vColor;

void main() {
  if (aAlpha < 0.003) {
    gl_Position = HIDDEN;
    return;
  }

  Curve curve = curveAt(gl_InstanceID, aSegment.x);
  vec4 clip = uViewProj * vec4(curve.point, 1.0);

  if (clip.w < 1.0) {
    gl_Position = HIDDEN;
    return;
  }

  vec2 dir = screenDirection(clip, curve.point, curve.tangent);
  float thin;
  float hw = stripHalf(curve.width, clip.w, thin);
  float glow = hw * 1.8 + 1.0;
  float extent = max(hw + 1.0, glow * 1.7);

  clip.xy += vec2(-dir.y, dir.x) * aSegment.y * extent * 2.0 / uViewport * clip.w;
  gl_Position = clip;
  vAcross = aSegment.y * extent;
  vHalf = hw;
  vGlow = glow;
  // Brighter where it meets its nodes than in its middle: the light gathers at the nodes, and long edges stay quiet.
  vColor = curve.color * curve.bright * aAlpha * thin * (1.0 - 0.45 * 4.0 * aSegment.x * (1.0 - aSegment.x));
}
`;

export const EDGE_FRAGMENT = STRIP_FRAGMENT;

// The links that come and go with distance (the background web, a flock): straight, one quad each, from a buffer
// written every frame: (node a, node b, alpha, half-width).
export const LINK_VERTEX = `${SCENE}${STRIP_WIDTH}
layout(location = 0) in vec2 aSegment;
layout(location = 1) in vec4 aLink;
uniform vec3 uLinkTint;
out float vAcross;
out float vHalf;
out float vGlow;
out vec3 vColor;

void main() {
  int i = int(aLink.x);
  int j = int(aLink.y);
  vec3 a = nodeAt(i, 0).xyz;
  vec3 b = nodeAt(j, 0).xyz;
  vec3 p = mix(a, b, aSegment.x);
  vec4 clip = uViewProj * vec4(p, 1.0);

  if (clip.w < 1.0) {
    gl_Position = HIDDEN;
    return;
  }

  vec4 other = uViewProj * vec4(mix(b, a, aSegment.x), 1.0);
  vec2 dir = (other.xy / max(other.w, 1.0) - clip.xy / clip.w) * uViewport;
  dir = length(dir) > 1e-6 ? normalize(dir) * (aSegment.x < 0.5 ? 1.0 : -1.0) : vec2(1.0, 0.0);
  float thin;
  float hw = stripHalf(aLink.w, clip.w, thin);
  float glow = hw * 1.8 + 1.0;
  float extent = max(hw + 1.0, glow * 1.7);

  clip.xy += vec2(-dir.y, dir.x) * aSegment.y * extent * 2.0 / uViewport * clip.w;
  gl_Position = clip;
  vAcross = aSegment.y * extent;
  vHalf = hw;
  vGlow = glow;
  vColor = mix(nodeAt(i, 1).rgb, nodeAt(j, 1).rgb, aSegment.x) * uLinkTint * aLink.z * thin;
}
`;

export const LINK_FRAGMENT = STRIP_FRAGMENT;

// A signal: (edge, position along it from 0 to 1, brightness, tail length in CSS px; negative when it runs from the
// edge's second node to its first).
export const SIGNAL_VERTEX = `${SCENE}${EDGE_GEOMETRY}
layout(location = 0) in vec2 aCorner;
layout(location = 1) in vec4 aSignal;
out vec2 vLocal;
out float vRadius;
out float vStreak;
out vec3 vColor;
out float vSharp;

void main() {
  Curve curve = curveAt(int(aSignal.x), aSignal.y);
  vec4 clip = uViewProj * vec4(curve.point, 1.0);

  if (clip.w < 1.0) {
    gl_Position = HIDDEN;
    return;
  }

  vec2 dir = screenDirection(clip, curve.point, curve.tangent) * sign(aSignal.w);
  float d = clip.w;
  float r = 1.9 * uFocal / d;
  float c = coc(d);
  float radius = sqrt(r * r + c * c + 0.36 / (uScale * uScale));
  float tail = abs(aSignal.w) * uFocal / d;
  float extent = radius * 2.6;
  vec2 local = vec2(aCorner.x > 0.0 ? extent : -extent - tail, aCorner.y * extent);

  clip.xy += clipOffset(dir * local.x + vec2(-dir.y, dir.x) * local.y, clip.w);
  gl_Position = clip;
  vLocal = local;
  vRadius = radius;
  vStreak = tail;
  vColor = curve.color * aSignal.z * r * r / (radius * radius);
  vSharp = r * r / (r * r + c * c + 1e-4);
}
`;

export const SIGNAL_FRAGMENT = `${VERSION}
in vec2 vLocal;
in float vRadius;
in float vStreak;
in vec3 vColor;
in float vSharp;
out vec4 outColor;

void main() {
  float x = clamp(vLocal.x, -vStreak, 0.0);
  vec2 q = vec2(vLocal.x - x, vLocal.y) / vRadius;
  float d2 = dot(q, q);
  float fall = vStreak > 0.0 ? exp(3.2 * x / vStreak) : 1.0;
  float head = mix((1.0 - smoothstep(0.8, 1.04, sqrt(d2))) * 0.6, exp(-2.2 * d2), vSharp);
  float halo = 0.07 * exp(-1.5 * sqrt(d2));
  outColor = vec4(vColor * (head + halo) * fall, 0.0);
}
`;

// The light of the intro: mode 0 is the point of light (a core and a thin horizontal streak, as an anamorphic lens
// draws a bright source), mode 1 the ring of the shockwave, its colours split a little at its edge.
export const FLARE_VERTEX = `${SCENE}
layout(location = 0) in vec2 aCorner;
uniform vec3 uCenter;
uniform vec4 uShape;
uniform float uMode;
out vec2 vLocal;

void main() {
  vec4 clip = uViewProj * vec4(uCenter, 1.0);
  vec2 extent = uMode < 0.5 ? vec2(uShape.y, uShape.x * 5.0) : vec2(uShape.x + uShape.y * 5.0);

  vLocal = aCorner * extent;
  clip.xy += clipOffset(vLocal, clip.w);
  gl_Position = clip;
}
`;

export const FLARE_FRAGMENT = `${VERSION}
in vec2 vLocal;
uniform vec4 uShape;
uniform float uMode;
uniform vec3 uColor;
out vec4 outColor;

void main() {
  vec3 light;

  if (uMode < 0.5) {
    float r = length(vLocal) / uShape.x;
    float streak = exp(-abs(vLocal.x) / (uShape.y * 0.3)) * exp(-vLocal.y * vLocal.y / 2.5);
    light = uColor * (exp(-2.0 * r * r) + 0.12 * exp(-r) + 0.35 * streak);
  } else {
    float r = length(vLocal);
    vec3 off = (r - uShape.x - vec3(-1.5, 0.0, 1.5) * (1.0 + uShape.y * 0.15)) / uShape.y;
    light = uColor * exp(-off * off) + uColor * 0.25 * exp(-max(uShape.x - r, 0.0) / (uShape.y * 6.0)) * step(r, uShape.x);
  }

  outColor = vec4(light * uShape.z, 0.0);
}
`;

// The passes over the whole target: a triangle that covers it.
export const FULLSCREEN_VERTEX = `${VERSION}
out vec2 vUv;

void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`;

// Bloom (pipeline.js): each level of a chain of half-size targets is filtered down from the one above with 13
// taps (Jimenez, "Next generation post processing in Call of Duty: Advanced Warfare", 2014); the first step
// weighs its five groups of taps by 1 / (1 + brightness) (Karis), so that a single bright pixel does not flicker.
export const DOWNSAMPLE_FRAGMENT = `${VERSION}
in vec2 vUv;
uniform sampler2D uSource;
uniform vec2 uTexel;
uniform float uFirst;
out vec4 outColor;

vec3 tap(float x, float y) {
  return texture(uSource, vUv + vec2(x, y) * uTexel).rgb;
}

float karis(vec3 c) {
  return 1.0 / (1.0 + max(max(c.r, c.g), c.b));
}

void main() {
  vec3 a = tap(-2.0, 2.0), b = tap(0.0, 2.0), c = tap(2.0, 2.0);
  vec3 d = tap(-2.0, 0.0), e = tap(0.0, 0.0), f = tap(2.0, 0.0);
  vec3 g = tap(-2.0, -2.0), h = tap(0.0, -2.0), i = tap(2.0, -2.0);
  vec3 j = tap(-1.0, 1.0), k = tap(1.0, 1.0), l = tap(-1.0, -1.0), m = tap(1.0, -1.0);

  if (uFirst > 0.5) {
    vec3 g0 = (j + k + l + m) * 0.25;
    vec3 g1 = (a + b + d + e) * 0.25;
    vec3 g2 = (b + c + e + f) * 0.25;
    vec3 g3 = (d + e + g + h) * 0.25;
    vec3 g4 = (e + f + h + i) * 0.25;
    float w0 = 0.5 * karis(g0), w1 = 0.125 * karis(g1), w2 = 0.125 * karis(g2), w3 = 0.125 * karis(g3), w4 = 0.125 * karis(g4);
    outColor = vec4((g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3 + g4 * w4) / (w0 + w1 + w2 + w3 + w4), 1.0);
  } else {
    outColor = vec4(e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125, 1.0);
  }
}
`;

// ... and on the way back up, each level is spread with a 3 x 3 tent and added to the level above.
export const UPSAMPLE_FRAGMENT = `${VERSION}
in vec2 vUv;
uniform sampler2D uSource;
uniform vec2 uTexel;
out vec4 outColor;

vec3 tap(float x, float y) {
  return texture(uSource, vUv + vec2(x, y) * uTexel).rgb;
}

void main() {
  vec3 sum = tap(-1.0, 1.0) + 2.0 * tap(0.0, 1.0) + tap(1.0, 1.0)
    + 2.0 * tap(-1.0, 0.0) + 4.0 * tap(0.0, 0.0) + 2.0 * tap(1.0, 0.0)
    + tap(-1.0, -1.0) + 2.0 * tap(0.0, -1.0) + tap(1.0, -1.0);
  outColor = vec4(sum / 16.0, 1.0);
}
`;

// The composite, into the canvas, whose page shows through it (premultiplied alpha). The scene and its bloom, an
// atmosphere (pools of light that breathe, broken up by slow noise, and the band of light of a change of page),
// and the fade towards the text on the left; then:
//
//   - dark theme: the light is tone-mapped with AgX (Sobotka; the polynomial fit of Wrensch, "Minimal AgX", 2023),
//     so that bright light desaturates as on film instead of clipping, and laid over the page with an alpha as
//     large as its brightest channel: on the dark page that is the same as adding it, and it stays valid
//     premultiplied colour;
//   - light theme: the values are absorbance, so the paper keeps exp(-absorbance) of its light in each channel
//     (ink and washes of colour, never glow); the result is written so that, laid over the paper of the page
//     (uPaper), it gives exactly that colour.
//
// Then film grain (two hashes per pixel and frame, a triangular distribution) and a vignette, both very light.
export const COMPOSITE_FRAGMENT = `${VERSION}
in vec2 vUv;
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform float uBloomStrength;
uniform float uExposure;
uniform float uLight;
uniform vec3 uPaper;
uniform vec4 uFade;
uniform vec4 uPool;
uniform vec3 uPoolColor;
uniform vec3 uWave;
uniform float uGrain;
uniform float uSeed;
uniform float uVignette;
uniform float uAspect;
uniform float uTime;
uniform vec4 uText[6];
uniform float uTexts;
uniform vec2 uCanvas;
out vec4 outColor;

// How much of the scene shows behind the text of the page (hero.js measures its lines): little, with soft edges, so
// that the network recedes behind the title instead of crossing it. The atmosphere, which is soft anyway, stays.
float behindText(vec2 px) {
  float hidden = 0.0;

  for (int k = 0; k < 6; k++) {
    if (float(k) < uTexts) {
      vec4 r = uText[k];
      vec2 d = max(max(r.xy - px, px - r.zw), 0.0);
      hidden = max(hidden, 1.0 - smoothstep(0.0, 34.0, length(d)));
    }
  }

  return 1.0 - 0.78 * hidden;
}

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

vec3 agx(vec3 v) {
  const mat3 inset = mat3(0.842479062253094, 0.0423282422610123, 0.0423756549057051,
    0.0784335999999992, 0.878468636469772, 0.0784336,
    0.0792237451477643, 0.0791661274605434, 0.879142973793104);
  const mat3 outset = mat3(1.19687900512017, -0.0528968517574562, -0.0529716355144438,
    -0.0980208811401368, 1.15190312990417, -0.0980434501171241,
    -0.0990297440797205, -0.0989611768448433, 1.15107367264116);
  v = clamp((log2(inset * max(v, vec3(1e-10))) + 12.47393) / 16.49999, 0.0, 1.0);
  vec3 v2 = v * v;
  vec3 v4 = v2 * v2;
  v = 15.5 * v4 * v2 - 40.14 * v4 * v + 31.96 * v4 - 6.868 * v2 * v + 0.4298 * v2 + 0.1191 * v - 0.00232;
  return clamp(outset * v, 0.0, 1.0);
}

vec3 toLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c));
}

vec3 toSrgb(vec3 c) {
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

void main() {
  vec3 hdr = (texture(uScene, vUv).rgb + texture(uBloom, vUv).rgb * uBloomStrength) * behindText(vec2(vUv.x, 1.0 - vUv.y) * uCanvas);
  vec2 q = (vUv - uPool.xy) * vec2(uAspect, 1.0);
  float n = 0.62 * noise(vUv * vec2(2.2 * uAspect, 2.2) + vec2(uTime * 0.017, -uTime * 0.009))
    + 0.38 * noise(vUv * vec2(5.0 * uAspect, 5.0) + vec2(-uTime * 0.013, uTime * 0.011));

  hdr += uPoolColor * (uPool.w * exp(-dot(q, q) / (uPool.z * uPool.z)) * (0.45 + 1.1 * n));
  hdr += uPoolColor * (uWave.y * exp(-pow((vUv.x - uWave.x) / uWave.z, 2.0)) * (0.6 + 0.8 * n));

  float fade = uFade.w > 0.5 ? mix(uFade.z * smoothstep(0.0, uFade.x, vUv.x), 1.0, smoothstep(uFade.x, uFade.y, vUv.x)) : 1.0;
  float grain = (hash(gl_FragCoord.xy + uSeed) + hash(gl_FragCoord.yx * 1.37 + uSeed * 1.71) - 1.0) * uGrain;
  vec2 v = (vUv - vec2(0.55, 0.5)) * vec2(1.0, 1.25);
  float vignette = uVignette * smoothstep(0.3, 0.95, length(v));

  hdr *= fade * uExposure;

  if (uLight < 0.5) {
    vec3 c = min(agx(hdr) + max(grain, 0.0), vec3(1.0));
    float m = max(max(c.r, c.g), c.b);
    outColor = vec4(c, m + (1.0 - m) * clamp(vignette + max(-grain, 0.0), 0.0, 1.0));
  } else {
    vec3 seen = toSrgb(toLinear(uPaper) * exp(-hdr)) * (1.0 - clamp(vignette + max(-grain, 0.0), 0.0, 1.0));
    float keep = clamp(min(min(seen.r / uPaper.r, seen.g / uPaper.g), seen.b / uPaper.b), 0.0, 1.0);
    outColor = vec4(max(seen - keep * uPaper, 0.0), 1.0 - keep);
  }
}
`;
