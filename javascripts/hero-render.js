(()=>{var Me=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,Be=`${Me}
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
`,Ht=`${Me}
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
`,jt=`${Be}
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
`,Wt=Ht,Yt=`${Be}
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
`,$t=Ht,Kt=`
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
`,Qt=`${Me}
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
`,Jt=`
float stripHalf(float width, float d, out float thin) {
  float w = width * uFocal / d;
  float c = 0.45 * coc(d);
  float shown = max(sqrt(w * w + c * c) * uScale, 0.5);
  thin = w * uScale / shown;
  return shown;
}
`,Zt=`${Be}${Kt}${Jt}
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
`,eo=Qt,to=`${Be}${Jt}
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
`,oo=Qt,no=`${Be}${Kt}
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
`,ro=`${Me}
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
`,ao=`${Be}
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
`,io=`${Me}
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
`,et=`${Me}
out vec2 vUv;

void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`,so=`${Me}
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
`,co=`${Me}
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
`,lo=`${Me}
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
`;function tt(e){try{return e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1,powerPreference:"low-power",failIfMajorPerformanceCaveat:!0})}catch{return null}}function ot(e){let t=e.getExtension("WEBGL_debug_renderer_info");return e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER)}function uo(e,t,a){let r=e.createShader(t);return e.shaderSource(r,a),e.compileShader(r),r}function fo(e,t,a,r){let n=e.createProgram(),f=uo(e,e.VERTEX_SHADER,t),s=uo(e,e.FRAGMENT_SHADER,a),o={program:n,uniforms:null,ready:u};e.attachShader(n,f),e.attachShader(n,s),e.linkProgram(n);function u(){if(o.uniforms)return!0;if(r&&!e.getProgramParameter(n,r.COMPLETION_STATUS_KHR))return!1;if(!e.getProgramParameter(n,e.LINK_STATUS)){if(e.isContextLost())return!1;throw new Error(`WebGL program: ${[f,s].map(d=>e.getShaderInfoLog(d)).join(`
`)}${e.getProgramInfoLog(n)}`)}let h={},i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS)||0;for(let d=0;d<i;d++){let{name:l}=e.getActiveUniform(n,d);h[l.replace(/\[0\]$/,"")]=e.getUniformLocation(n,l)}return e.deleteShader(f),e.deleteShader(s),o.uniforms=h,!0}return o}function nt(e,t,a){let r=e.createTexture();return e.bindTexture(e.TEXTURE_2D,r),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA32F,t,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),r}var Fe={half:{internal:"RGBA16F",format:"RGBA",type:"HALF_FLOAT",float:!0},small:{internal:"R11F_G11F_B10F",format:"RGB",type:"HALF_FLOAT",float:!0},byte:{internal:"RGBA8",format:"RGBA",type:"UNSIGNED_BYTE",float:!1}};function ho(e,t,a,r){let n=e.createTexture(),f=e.createFramebuffer();e.bindTexture(e.TEXTURE_2D,n),e.texImage2D(e.TEXTURE_2D,0,e[r.internal],t,a,0,e[r.format],e[r.type],null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindFramebuffer(e.FRAMEBUFFER,f),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0);let s=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return e.bindFramebuffer(e.FRAMEBUFFER,null),s?{texture:n,framebuffer:f,width:t,height:a}:(e.deleteFramebuffer(f),e.deleteTexture(n),null)}function Lt(e,t){t&&(e.deleteFramebuffer(t.framebuffer),e.deleteTexture(t.texture))}function rt(e,t){let a=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,t,e.STATIC_DRAW),a}function at(e,t){let a=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,a),e.bufferData(e.ARRAY_BUFFER,t,e.DYNAMIC_DRAW),a}var He=12,Co=34e5;function it(e,t,a){return Math.min(a,Math.sqrt(Co/Math.max(1,e*t)))}function Ne(e,t,{timing:a=!1}={}){let r=!!e.getExtension("EXT_color_buffer_float"),n=a?e.getExtension("EXT_disjoint_timer_query_webgl2"):null,f=e.getExtension("KHR_parallel_shader_compile"),s=(y,V)=>fo(e,y,V,f),o={dust:s(Yt,$t),edge:s(Zt,eo),link:s(to,oo),node:s(jt,Wt),signal:s(no,ro),flare:s(ao,io),down:s(et,so),up:s(et,co),composite:s(et,lo)},u=Object.values(o),h=!1,i=new Float32Array((He+1)*4);for(let y=0;y<=He;y++)i.set([y/He,-1,y/He,1],y*4);let d=rt(e,new Float32Array([-1,-1,1,-1,-1,1,1,1])),l=rt(e,i),E=rt(e,new Float32Array([0,-1,0,1,1,-1,1,1])),v=at(e,t.edges*4),c=at(e,t.links*16),M=at(e,t.signals*16);function g(y,V,x){let b=e.createVertexArray();return e.bindVertexArray(b),e.bindBuffer(e.ARRAY_BUFFER,y),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),V&&(e.bindBuffer(e.ARRAY_BUFFER,V),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,x,e.FLOAT,!1,0,0),e.vertexAttribDivisor(1,1)),e.bindVertexArray(null),b}let D={sprite:g(d),edge:g(l,v,1),link:g(E,c,4),signal:g(d,M,4),fullscreen:e.createVertexArray()},O=[nt(e,t.nodes,3),nt(e,t.nodes,3)],S=nt(e,t.edges,3),z=n?Array.from({length:4},()=>e.createQuery()):[],ee=[],se=n?new Float32Array(2048):null,T=0,j=0,G=null,X=[],Y=0,ie=0,W=r?1:.25;function $(y,V,x){for(let b of x){let R=ho(e,y,V,b);if(R)return R}return null}function xe(){Lt(e,G),X.forEach(y=>Lt(e,y)),G=null,X=[]}function te(y,V,x){let b=Math.max(1,Math.round(y*x)),R=Math.max(1,Math.round(V*x));if(Y=y,ie=V,G&&G.width===b&&G.height===R)return!0;xe(),G=$(b,R,r?[Fe.half,Fe.byte]:[Fe.byte]);let A=Math.max(1,Math.min(6,Math.floor(Math.log2(Math.min(b,R)))-2));for(let _=1;_<=A&&G;_++){let P=$(Math.max(1,b>>_),Math.max(1,R>>_),r?[Fe.small,Fe.half,Fe.byte]:[Fe.byte]);if(!P)break;X.push(P)}return!!(G&&X.length)}function ce(y,V,x){V>0&&(e.bindTexture(e.TEXTURE_2D,S),e.texSubImage2D(e.TEXTURE_2D,0,y,0,V,3,e.RGBA,e.FLOAT,x))}function le(y,V,x){let b=y.uniforms;return e.useProgram(y.program),e.uniformMatrix4fv(b.uViewProj,!1,V.viewProj),e.uniform2f(b.uViewport,G.width,G.height),e.uniform1f(b.uScale,x),e.uniform1f(b.uFocal,V.focal),e.uniform1f(b.uFocus,V.focus),e.uniform1f(b.uAperture,V.aperture),e.uniform1i(b.uNodes,0),b.uEdges&&(e.uniform1i(b.uEdges,1),e.uniformMatrix3fv(b.uTurn,!1,V.turn),e.uniform3fv(b.uSpan,V.span)),b}function Ee(y,V,x,b){let R=le(o.flare,y,V);e.uniform3fv(R.uCenter,x.center),e.uniform4f(R.uShape,x.size,x.spread,x.intensity*W,0),e.uniform1f(R.uMode,b),e.uniform3fv(R.uColor,x.color),e.bindVertexArray(D.sprite),e.drawArrays(e.TRIANGLE_STRIP,0,4)}function be(){for(;ee.length&&e.getQueryParameter(ee[0],e.QUERY_RESULT_AVAILABLE);){let y=ee.shift();!e.getParameter(n.GPU_DISJOINT_EXT)&&T<se.length&&(se[T++]=e.getQueryParameter(y,e.QUERY_RESULT)/1e6)}}function ye(y){for(let V=0;V<T;V++)y.push(se[V]);T=0}function Te(){return h=h||u.every(y=>y.ready()),h}function pe(y,V){if(!G||!Te())return!1;n&&be();let x=V*G.width/Y,b=O[j&1],R=n&&ee.length<z.length?z[j%z.length]:null;j+=1,R&&e.beginQuery(n.TIME_ELAPSED_EXT,R),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,b),e.texSubImage2D(e.TEXTURE_2D,0,0,0,t.nodes,3,e.RGBA,e.FLOAT,y.nodes),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,S),e.activeTexture(e.TEXTURE0),e.bindBuffer(e.ARRAY_BUFFER,v),e.bufferSubData(e.ARRAY_BUFFER,0,y.edgeAlpha,0,t.edges),y.linkCount&&(e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferSubData(e.ARRAY_BUFFER,0,y.links,0,y.linkCount*4)),y.signalCount&&(e.bindBuffer(e.ARRAY_BUFFER,M),e.bufferSubData(e.ARRAY_BUFFER,0,y.signals,0,y.signalCount*4)),e.bindFramebuffer(e.FRAMEBUFFER,G.framebuffer),e.viewport(0,0,G.width,G.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE);let A=le(o.dust,y,x);e.uniform3fv(A.uBoxMin,y.dust.min),e.uniform3fv(A.uBoxSize,y.dust.size),e.uniform1f(A.uTime,y.time),e.uniform3f(A.uDustColor,y.dust.color[0]*W,y.dust.color[1]*W,y.dust.color[2]*W),e.uniform4fv(A.uShock,y.shock),e.bindVertexArray(D.sprite),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,y.dust.count),le(o.edge,y,x),e.bindVertexArray(D.edge),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,(He+1)*2,t.edges),y.linkCount&&(A=le(o.link,y,x),e.uniform3fv(A.uLinkTint,y.linkTint),e.bindVertexArray(D.link),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,y.linkCount)),le(o.node,y,x),e.bindVertexArray(D.sprite),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,t.nodes),y.signalCount&&(le(o.signal,y,x),e.bindVertexArray(D.signal),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,y.signalCount)),y.flare.intensity>0&&Ee(y,x,y.flare,0),y.ring.intensity>0&&Ee(y,x,y.ring,1),e.disable(e.BLEND),e.bindVertexArray(D.fullscreen),e.useProgram(o.down.program),e.uniform1i(o.down.uniforms.uSource,0);for(let P=0;P<X.length;P++){let Q=P?X[P-1]:G;e.bindFramebuffer(e.FRAMEBUFFER,X[P].framebuffer),e.viewport(0,0,X[P].width,X[P].height),e.bindTexture(e.TEXTURE_2D,Q.texture),e.uniform2f(o.down.uniforms.uTexel,1/Q.width,1/Q.height),e.uniform1f(o.down.uniforms.uFirst,P?0:1),e.drawArrays(e.TRIANGLES,0,3)}e.enable(e.BLEND),e.useProgram(o.up.program),e.uniform1i(o.up.uniforms.uSource,0);for(let P=X.length-1;P>0;P--)e.bindFramebuffer(e.FRAMEBUFFER,X[P-1].framebuffer),e.viewport(0,0,X[P-1].width,X[P-1].height),e.bindTexture(e.TEXTURE_2D,X[P].texture),e.uniform2f(o.up.uniforms.uTexel,1/X[P].width,1/X[P].height),e.drawArrays(e.TRIANGLES,0,3);e.disable(e.BLEND);let _=y.composite;return A=o.composite.uniforms,e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,Y,ie),e.useProgram(o.composite.program),e.bindTexture(e.TEXTURE_2D,G.texture),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,X[0].texture),e.activeTexture(e.TEXTURE0),e.uniform1i(A.uScene,0),e.uniform1i(A.uBloom,1),e.uniform1f(A.uBloomStrength,_.bloom),e.uniform1f(A.uExposure,_.exposure/W),e.uniform1f(A.uLight,_.light),e.uniform3fv(A.uPaper,_.paper),e.uniform4fv(A.uFade,_.fade),e.uniform4fv(A.uPool,_.pool),e.uniform3fv(A.uPoolColor,_.poolColor),e.uniform3fv(A.uWave,_.wave),e.uniform1f(A.uGrain,_.grain),e.uniform1f(A.uSeed,_.seed),e.uniform1f(A.uVignette,_.vignette),e.uniform1f(A.uAspect,Y/ie),e.uniform1f(A.uTime,y.time),e.uniform4fv(A.uText,_.text),e.uniform1f(A.uTexts,_.texts),e.uniform2f(A.uCanvas,y.width,y.height),e.drawArrays(e.TRIANGLES,0,3),e.bindVertexArray(null),R&&(e.endQuery(n.TIME_ELAPSED_EXT),ee.push(R)),!0}return{ready:Te,resize:te,release:xe,setEdges:ce,render:pe,readTimes:n?ye:null,hdr:W,drawCalls:()=>7+X.length*2}}var C={BLUE:0,SKY:1,VIOLET:2,AMBER:3,TEAL:4,SILVER:5,AMBIENT:6},Do=["#60a5fa","#38bdf8","#a78bfa","#fbbf24","#2dd4bf","#cbd5e1","#7d9cf2"],Uo=["#1d4ed8","#0369a1","#6d28d9","#9a3412","#0f766e","#8492a6","#64748b"];function Pt(e){return[1,3,5].map(t=>{let a=parseInt(e.slice(t,t+2),16)/255;return a<=.04045?a/12.92:((a+.055)/1.055)**2.4})}function It(e){let t=Pt(e).map(r=>-Math.log(Math.max(r,.002))),a=Math.max(...t);return t.map(r=>r/a)}var we={dark:{hues:Do.map(Pt),light:0,tint:1,node:1.4,edge:.66,link:.42,signal:6,dust:.5,flare:[.75,.82,1],bloom:.15,exposure:1,paper:[0,0,0],pool:Pt("#3b3f9e"),poolStrength:.065,wave:.12,grain:.03,vignette:.16},light:{hues:Uo.map(It),light:1,tint:1.45,node:1.6,edge:1.55,link:.7,signal:2.6,dust:.3,flare:It("#4f46e5"),bloom:.1,exposure:1,paper:[.973,.98,.988],pool:It("#93a8e8"),poolStrength:.06,wave:.07,grain:.022,vignette:0}};var Ie=e=>e<0?0:e>1?1:e;function je(e,t,a){let r=Ie((a-e)/(t-e));return r*r*(3-2*r)}var Ct=e=>1-(1-e)**3;function Ge(e){let t=e%2147483647||1;return()=>(t=t*16807%2147483647,(t-1)/2147483646)}function ke(e){return Math.sqrt(-2*Math.log(1-e()))*Math.cos(2*Math.PI*e())}function st(e,t,a,r,n,f){let o=f+4e3,u=2*f/t,h=2*f/a,i=-2*r/t,d=-2*n/a,l=-(o+20)/(o-20);return e.fill(0),e[0]=u,e[5]=h,e[8]=i,e[9]=d,e[10]=l,e[11]=-1,e[12]=-u*r-i*f,e[13]=-h*n-d*f,e[14]=-l*f-2*o*20/(o-20),e[15]=f,e}var Ve=["field","tree","bayes","dag","mlp","attention","flock","align"];function Dt(e){let t=/\/week([1-7])\/(?:index\.html)?$/.exec(String(e).replace(/[?#].*$/,""));return t?Ve[Number(t[1])]:"field"}function _e(e){return{kind:e,iso:!1,points:[],radius:[],bright:[],hue:[],edges:[],meta:{}}}function ve(e,t,a,r,n,f,s){return e.points.push(t,a,r),e.radius.push(n),e.bright.push(f),e.hue.push(s),e.radius.length-1}function me(e,t,a,r,n,f={}){return e.edges.push({a:t,b:a,width:r,bright:n,bend:f.bend||[0,0,0],tint:f.tint??-1,amount:f.amount||0}),e.edges.length-1}function ct(e,t){let a=e.radius.map(()=>[]);return e.edges.forEach((r,n)=>{a[r.a].push({edge:n,to:r.b,reverse:!1}),t||a[r.b].push({edge:n,to:r.a,reverse:!0})}),a}function Bo(e,t){let a=_e("field"),r=Math.round(86*e),n=[[-.62,.28,-.3],[.05,-.32,.35],[.62,.34,-.1],[.28,.62,.55],[-.2,-.55,-.6]];for(let u=0;u<r;u++){let h=n[u%n.length],i=t()<.28,d=i?t()*2.1-1.1:h[0]+ke(t)*.24,l=i?t()*1.9-.95:h[1]+ke(t)*.3,E=i?t()*2-1:h[2]+ke(t)*.35,v=t()<.2?C.SKY:t()<.18?C.VIOLET:C.BLUE;ve(a,Math.max(-1.15,Math.min(1.05,d)),Math.max(-1,Math.min(1,l)),Math.max(-1,Math.min(1,E)),1.7+t()*1.1,2+t()*1.2,v)}let f=(u,h)=>Math.hypot((a.points[u*3]-a.points[h*3])*2.4,a.points[u*3+1]-a.points[h*3+1],(a.points[u*3+2]-a.points[h*3+2])*.8),s=new Set,o=new Array(r).fill(0);for(let u=0;u<r;u++)[...Array(r).keys()].filter(i=>i!==u).sort((i,d)=>f(u,i)-f(u,d)).slice(0,2).forEach(i=>{let d=u<i?`${u}-${i}`:`${i}-${u}`;!s.has(d)&&f(u,i)<.52&&(s.add(d),o[u]+=1,o[i]+=1,me(a,u,i,.55,.62))});for(let u=0;u<Math.round(5*e);u++){let h=Math.floor(t()*r),i=Math.floor(t()*r);h!==i&&f(h,i)>.9&&me(a,h,i,.45,.32,{bend:[0,.18*(t()-.5),.4*(t()-.5)]})}return[...o.keys()].sort((u,h)=>o[h]-o[u]).slice(0,Math.max(2,Math.round(5*e))).forEach(u=>{a.hue[u]=C.AMBER,a.radius[u]=3,a.bright[u]=3.6}),a.meta.out=ct(a,!1),a}function No(e){let t=_e("tree"),a=e>.6?[3,3,2,2]:[3,2,2],r=a.length,n=[],f=[],s=[],o=[1,0,1,1,0],u=[1.3,.75,.42,.26,.16];function h(c,M,g){let D=ve(t,0,0,M,c?2.1-c*.08:3.1,c?2.6:3.8,c?c%2?C.VIOLET:C.BLUE:C.AMBER);if(n[D]=[],s[D]=c,g&&c&&(t.hue[D]=C.AMBER,t.radius[D]+=.3),c<r){let O=a[c];for(let S=0;S<O;S++){let z=h(c+1,M+(O>1?(S/(O-1)-.5)*u[c]:0),g&&S===o[c]);f[z]=D,n[D].push(z)}}return D}h(0,0,!0);let i=0,d=n.filter(c=>!c.length).length;(function c(M){let g=-.92+s[M]*1.84/r;n[M].length?(n[M].forEach(c),t.points[M*3+1]=n[M].reduce((D,O)=>D+t.points[O*3+1],0)/n[M].length):(t.points[M*3+1]=.92-1.84*i/(d-1),i+=1),t.points[M*3]=g})(0);let l=new Set,E=c=>{l.add(c),n[c].forEach(E)};E(n[n[0][2]][1]),E(n[n[0][0]][0]);let v=[];return n.forEach((c,M)=>c.forEach(g=>{let D=t.hue[g]===C.AMBER,O=me(t,M,g,D?.75:.55,D?1.15:.62,D?{tint:C.AMBER,amount:.75}:{});D&&v.push(O),l.has(g)&&(t.edges[O].bright*=.22,t.bright[g]*=.3)})),t.meta={out:ct(t,!0),pv:v,pruned:l},t}function Go(e,t){let a=_e("bayes"),r=e>.6?8:5,n=e>.6?3:2,f=ve(a,-.22,.02,0,3.4,4,C.AMBER),s=ve(a,-.98,.42,-.25,2.2,2.4,C.VIOLET),o=[],u=[];me(a,s,f,.6,.8,{bend:[.1,.25,0],tint:C.VIOLET,amount:.5});for(let h=0;h<r;h++){let i=(h+.5)/r*Math.PI*2+.3,d=-.22+Math.cos(i)*.74,l=.02+Math.sin(i)*.62,E=Math.sin(i)*.85,v=ve(a,d,l,E,2.3,2.7,h%3?C.BLUE:C.SKY);o.push(me(a,f,v,.62,.85));for(let c=0;c<n;c++){let M=(c-(n-1)/2)*.17,g=ve(a,-.22+Math.cos(i+M)*.98,.02+Math.sin(i+M)*.84,Math.sin(i+M)*1.05+(t()-.5)*.2,1.4,1.6,C.SKY);u.push({edge:me(a,v,g,.42,.45),feature:v,spoke:o[h]})}}return a.meta={hub:f,prior:s,spokes:o,leaves:u,priorEdge:0},a}function Vo(e,t){let a=_e("dag"),r=e>.6?[3,4,4,3,1]:[2,3,2,1],n=[],f=[C.VIOLET,C.VIOLET,C.BLUE,C.SKY,C.AMBER];r.forEach((u,h)=>{n.push([]);for(let i=0;i<u;i++){let d=u>1?.78-1.56*i/(u-1)+(t()-.5)*.16:(t()-.5)*.2;n[h].push(ve(a,-.72+1.44*h/(r.length-1),d,(t()-.5)*1.5,h===r.length-1?3.1:2.7,3,f[Math.round(h/(r.length-1)*4)]))}});let s=new Set,o=(u,h)=>{s.add(u),me(a,u,h,.6,.85,{bend:[0,(t()-.5)*.16,(t()-.5)*.4]})};for(let u=1;u<n.length;u++)n[u].forEach(h=>{let i=a.points[h*3+1];[...n[u-1]].sort((l,E)=>Math.abs(a.points[l*3+1]-i)-Math.abs(a.points[E*3+1]-i)).slice(0,t()<.55?2:1).forEach(l=>o(l,h)),u>1&&t()<.35&&o(n[u-2][Math.floor(t()*n[u-2].length)],h)}),n[u-1].filter(h=>!s.has(h)).forEach(h=>o(h,n[u][Math.floor(t()*n[u].length)]));return a.meta={out:ct(a,!0),roots:n[0]},a}function Oo(e,t){let a=_e("mlp"),r=e>.6?[4,6,6,3]:[3,4,4,2],n=Math.max(...r),f=r.map((o,u)=>Array.from({length:o},(h,i)=>{let d=(i+.5)/o-.5,l=u===0?C.TEAL:u===r.length-1?C.AMBER:C.BLUE;return ve(a,-.88+1.76*u/(r.length-1),-d*1.72*Math.sqrt(o/n),.38*Math.cos(Math.PI*d)-.18,u===r.length-1?2.8:2.4,2.9,l)}));for(let o=1;o<f.length;o++)f[o-1].forEach(u=>f[o].forEach(h=>{let i=ke(t),d=Math.min(1,Math.abs(i)/1.6);a.edges.push({a:u,b:h,width:.38+.28*d,bright:.05+.85*d*d,bend:[0,0,0],tint:i>0?C.BLUE:C.AMBER,amount:i>0?.3:.65,weight:Math.abs(i)})}));let s=ct(a,!0).map(o=>o.sort((u,h)=>a.edges[h.edge].weight-a.edges[u.edge].weight).slice(0,2));return a.meta={out:s,inputs:f[0],outputs:f[f.length-1]},a}function zo(e,t){let a=_e("attention"),r=e>.6?8:5,n=[],f=[[C.BLUE,0],[C.VIOLET,.8],[C.AMBER,-.8]],s=[];for(let h=0;h<r;h++)n.push(ve(a,-.92+1.84*h/(r-1),-.58,.3*Math.sin(Math.PI*h/(r-1))-.1,2.9,3.2,C.SKY)),h&&me(a,n[h-1],n[h],.4,.28);let o=[h=>[h,h-1-Math.floor(t()*Math.min(2,h))],h=>[h,Math.max(0,h-2-Math.floor(t()*(h-1)))],h=>[h,0]],u=e>.6?4:2;return f.forEach(([h,i],d)=>{s.push([]);for(let l=0;l<u;l++){let E=r-1-(l*2+d)%(r-1),[v,c]=o[d](Math.max(1,E)),M=.5+1.15*Math.abs(v-c)/(r-1);s[d].push({query:n[v],edge:me(a,n[c],n[v],.55,.62+.35*t(),{bend:[0,M*Math.cos(i),M*Math.sin(i)*.9],tint:h,amount:.9})})}}),a.meta={arcs:s,row:n},a}function Xo(e,t){let a=_e("flock"),r=e>.6?48:16;for(let n=0;n<r;n++){let f=n/(r-1)-.5;ve(a,f*1.5+ke(t)*.08,Math.sin(f*4)*.3+ke(t)*.18,ke(t)*.45,1.6+t()*.5,2.5,t()<.3?C.BLUE:C.SKY)}return a.meta={birds:r},a}function qo(){let e=(1+Math.sqrt(5))/2,t=[];[-1,1].forEach(n=>[-1,1].forEach(f=>{t.push([0,n,f*e],[n,f*e,0],[f*e,0,n])}));let a=1/Math.hypot(1,e),r=[];return t.forEach((n,f)=>t.forEach((s,o)=>{f<o&&Math.abs(Math.hypot(n[0]-s[0],n[1]-s[1],n[2]-s[2])-2)<1e-6&&r.push([f,o])})),{corners:t.map(n=>n.map(f=>f*a)),edges:r}}function Ho(e){let t=_e("align"),{corners:a,edges:r}=qo(),n=e>.6?.82:.78;t.iso=!0,a.forEach(([s,o,u])=>ve(t,s*n,o*n,u*n,1.4,.9,C.SILVER)),a.forEach(([s,o,u])=>ve(t,s*n,o*n,u*n,2.2,2.8,C.VIOLET)),r.forEach(([s,o])=>me(t,s,o,.36,.2)),r.forEach(([s,o])=>me(t,12+s,12+o,.55,.72,{tint:C.BLUE,amount:.35}));let f=a.map((s,o)=>me(t,12+o,o,.32,.4,{tint:C.AMBER,amount:.8}));return t.meta={learned:12,threads:f,base:t.points.slice(36,72)},t}var jo={field:Bo,tree:No,bayes:Go,dag:Vo,mlp:Oo,attention:zo,flock:Xo,align:Ho};function lt(e,t){return jo[e](t,Ge(1+Ve.indexOf(e)*7919+Math.round(t*100)))}function ut(e,t,a){let{edges:r,meta:n}=e,f=0,s=0,o=(l,E)=>l+E/a*(.55+.9*t.random()),u=l=>l[Math.floor(t.random()*l.length)],h=(l,E)=>E?r[l].a:r[l].b;function i(l,E,v){let c=0;for(let g=0;g<l.length;g++)l[g].edge!==E&&!(v&&v.has(l[g].to))&&(c+=1);let M=Math.floor(t.random()*c);for(let g=0;g<l.length;g++)if(l[g].edge!==E&&!(v&&v.has(l[g].to))&&M--===0)return l[g];return null}function d(l,E,v){for(let c=0;c<l.length;c++)(v>=1||t.random()<v)&&t.signal(l[c].edge,!1,E)}switch(e.kind){case"field":return{update(l){if(l>=f){f=o(l,420);let E=i(u(n.out),-1,null);E&&t.signal(E.edge,E.reverse,.9)}},arrive(l,E){let v=h(l,E),c=t.random()<.55?i(n.out[v],l,null):null;t.glow(v,.55),c&&t.signal(c.edge,c.reverse,.85)}};case"tree":{let l=new Set(n.pv);return{update(E){E>=f&&(f=o(E,2300),t.signal(i(n.out[0],-1,n.pruned).edge,!1,.75)),E>=s&&(s=o(E,3800),t.signal(n.pv[0],!1,1.35))},arrive(E){let v=r[E].b;if(t.glow(v,l.has(E)?1:.6),l.has(E)){let M=n.pv[n.pv.indexOf(E)+1];M!==void 0&&t.signal(M,!1,1.35);return}let c=i(n.out[v],-1,n.pruned);if(c){t.signal(c.edge,!1,.75);let M=t.random()<.3?i(n.out[v],c.edge,n.pruned):null;M&&t.signal(M.edge,!1,.6)}}}}case"bayes":{let l=new Map(n.leaves.map(v=>[v.edge,v])),E=new Set(n.spokes);return{update(v){v>=f&&(f=o(v,380),t.signal(u(n.leaves).edge,!0,.75)),v>=s&&(s=o(v,4200),t.signal(n.priorEdge,!1,1.1))},arrive(v){let c=l.get(v);c?(t.glow(c.feature,.5),t.signal(c.spoke,!0,.95)):(E.has(v)||v===n.priorEdge)&&t.glow(n.hub,.8)}}}case"dag":return{update(l){if(l>=f){f=o(l,2300);let E=u(n.roots);t.glow(E,.8),d(n.out[E],1,1)}},arrive(l){let E=r[l].b;t.glow(E,.85),t.random()<.85&&d(n.out[E],.9,.75)}};case"mlp":{let l=new Int32Array(e.radius.length),E=0;return{update(v){if(v>=f){f=o(v,2600),E+=1;for(let c=0;c<n.inputs.length;c++)t.glow(n.inputs[c],.7),d(n.out[n.inputs[c]],.9,1)}},arrive(v){let c=r[v].b;t.glow(c,.9),l[c]!==E&&(l[c]=E,d(n.out[c],.9,1))}}}case"attention":{let l=0;return{update(E){E>=f&&(f=o(E,560),l=(l+1)%n.arcs.length,t.signal(u(n.arcs[l]).edge,!1,1))},arrive(E){t.glow(r[E].b,.85)}}}case"align":return{update(l){l>=f&&(f=o(l,950),t.signal(u(n.threads),!1,.8)),l>=s&&(s=o(l,1500),t.signal(30+Math.floor(t.random()*30),t.random()<.5,.6))},arrive(l,E){t.glow(h(l,E),.5)}};default:return{update(){},arrive(){}}}}var ge=.016666666666666666,po=.55,ft=.34,vo=.55,mo=.26;function ht(e,t){let a=e.length/3,r=new Float32Array(a*3),n=new Float32Array(a*3),f=new Float32Array(a*3),s=.8,o=0,u=0;for(let i=0;i<a;i++)r[i*3]=e[i*3]*t,r[i*3+1]=e[i*3+1],r[i*3+2]=e[i*3+2]*s,n[i*3]=.24*Math.cos(i*2.4),n[i*3+1]=.08*Math.sin(i*1.7),n[i*3+2]=.12*Math.sin(i*2.4);function h(){let i=.55*t*Math.sin(u/7.3),d=.32*Math.sin(u/5.1+1),l=.45*s*Math.sin(u/6.3+2);for(let E=0;E<a;E++){let v=E*3,c=0,M=0,g=0,D=0,O=0,S=0,z=0,ee=0,se=0,T=0;for(let j=0;j<a;j++)if(j!==E){let G=j*3,X=r[G]-r[v],Y=r[G+1]-r[v+1],ie=r[G+2]-r[v+2],W=X*X+Y*Y+ie*ie;if(W<po*po&&(T+=1,D+=X,O+=Y,S+=ie,z+=n[G],ee+=n[G+1],se+=n[G+2],W<ft*ft)){let $=(ft-Math.sqrt(W))/(ft*Math.max(W,1e-4)**.5);c-=X*$*2.2,M-=Y*$*2.2,g-=ie*$*2.2}}T&&(c+=D/T*.16+(z/T-n[v])*1.4,M+=O/T*.16+(ee/T-n[v+1])*1.4,g+=S/T*.16+(se/T-n[v+2])*1.4),c+=(i-r[v])*.13-Math.sign(r[v])*Math.max(0,Math.abs(r[v])-t*.95)*4,M+=(d-r[v+1])*.13-Math.sign(r[v+1])*Math.max(0,Math.abs(r[v+1])-.9)*4,g+=(l-r[v+2])*.13-Math.sign(r[v+2])*Math.max(0,Math.abs(r[v+2])-s)*4,f[v]=c,f[v+1]=M,f[v+2]=g}for(let E=0;E<a;E++){let v=E*3,c=n[v]+f[v]*ge,M=n[v+1]+f[v+1]*ge,g=n[v+2]+f[v+2]*ge,D=Math.hypot(c,M,g),O=D>vo?vo/D:D<mo?mo/Math.max(D,1e-4):1;c*=O,M*=O,g*=O,n[v]=c,n[v+1]=M,n[v+2]=g,r[v]+=c*ge,r[v+1]+=M*ge,r[v+2]+=g*ge}u+=ge}return{count:a,advance(i){for(o=Math.min(o+i,1);o>=ge;o-=ge)h()},point(i,d,l){d[l]=r[i*3]/t,d[l+1]=r[i*3+1],d[l+2]=r[i*3+2]/s}}}var xo=8;function dt(e){return{nodes:new Float32Array(e.nodes*12),edgeAlpha:new Float32Array(e.edges),links:new Float32Array(e.links*4),linkCount:0,signals:new Float32Array(e.signals*4),signalCount:0,viewProj:new Float32Array(16),turn:new Float32Array(xo*9),span:new Float32Array(xo*3),width:1,height:1,focal:1e3,focus:1e3,aperture:10,time:0,linkTint:new Float32Array([1,1,1]),dust:{count:0,min:new Float32Array(3),size:new Float32Array([1,1,1]),color:new Float32Array(3)},shock:new Float32Array(4),flare:{center:new Float32Array(3),size:1,spread:1,intensity:0,color:new Float32Array(3)},ring:{center:new Float32Array(3),size:1,spread:1,intensity:0,color:new Float32Array(3)},composite:{bloom:0,exposure:1,light:0,paper:new Float32Array(3),fade:new Float32Array(4),pool:new Float32Array(4),poolColor:new Float32Array(3),wave:new Float32Array([0,0,.1]),grain:0,seed:0,vignette:0,text:new Float32Array(24),texts:0}}}function We(e,t,a,r,n,f,s){let o=Math.cos(a),u=Math.sin(a),h=Math.cos(r),i=Math.sin(r),d=e.turn,l=t*9;d[l]=o,d[l+1]=i*u,d[l+2]=-h*u,d[l+3]=0,d[l+4]=h,d[l+5]=i,d[l+6]=u,d[l+7]=-i*o,d[l+8]=h*o,e.span[t*3]=n,e.span[t*3+1]=f,e.span[t*3+2]=s}function Ye(e,t,a,r,n,f,s,o,u,h){let i=e.turn,d=t*9,l=a*e.span[t*3],E=r*e.span[t*3+1],v=n*e.span[t*3+2];u[h]=f+i[d]*l+i[d+3]*E+i[d+6]*v,u[h+1]=s+i[d+1]*l+i[d+4]*E+i[d+7]*v,u[h+2]=o+i[d+2]*l+i[d+5]*E+i[d+8]*v}function pt(e){return .62*(.2+.8*(.5+.5*Math.cos(e*2*Math.PI/17)))}function vt(e,t,a,r,n){let f=Math.cos(r),s=Math.sin(r),o=.36*e+.86*t+.36*a;n[0]=e*f+(.86*a-.36*t)*s+.36*o*(1-f)+r*.16,n[1]=t*f+(.36*e-.36*a)*s+.86*o*(1-f)-r*.1,n[2]=a*f+(.36*t-.86*e)*s+.36*o*(1-f)+r*.2}function mt(e,t,a,r,n,f,s,o,u){for(let h=0;h<r.length&&t<a;h++)for(let i=h+1;i<r.length&&t<a;i++){let d=r[h]*3,l=r[i]*3,E=Math.sqrt((n[d]-n[l])**2+(n[d+1]-n[l+1])**2+(n[d+2]-n[l+2])**2);E<f&&(e.links[t*4]=r[h],e.links[t*4+1]=r[i],e.links[t*4+2]=s*(1-E/f)*(u?Math.min(u[r[h]],u[r[i]]):1),e.links[t*4+3]=o,t+=1)}return t}function xt(e,t,a,r){let n=e.edges.length,f=new Float32Array(n*12);return e.edges.forEach((s,o)=>{let u=s.tint>=0?r.hues[s.tint]:r.hues[C.BLUE];f.set([t[s.a],t[s.b],s.width,s.bright],o*4),f.set([s.bend[0],s.bend[1],s.bend[2],a],(n+o)*4),f.set([u[0],u[1],u[2],s.tint>=0?Math.min(1,s.amount*r.tint):0],(n*2+o)*4)}),f}function Et(e){let t=new Int32Array(e),a=new Int32Array(e),r=new Array(e).fill(null),n=new Float64Array(e),f=new Float32Array(e),s=new Uint8Array(e),o=new Float32Array(e);return{send(u,h,i,d,l,E,v){for(let c=0;c<e;c++)if(!r[c])return r[c]=u,t[c]=h,a[c]=i,n[c]=E,f[c]=v,s[c]=d?1:0,o[c]=l,!0;return!1},advance(u,h,i,d,l){let E=0;for(let v=0;v<e;v++){let c=r[v];if(c){let M=(u-n[v])/f[v];if(M>=1)r[v]=null,c.arrive(a[v],s[v]===1,u);else{let g=i[t[v]],D=Math.min(1,M*8,(1-M)*5),O=E*4;g>.01&&(h.signals[O]=t[v],h.signals[O+1]=s[v]?1-M:M,h.signals[O+2]=o[v]*d*D*Math.min(1,g*1.6),h.signals[O+3]=s[v]?-l:l,E+=1)}}}h.signalCount=E},clear(u){for(let h=0;h<e;h++)(!u||r[h]===u)&&(r[h]=null)}}}function wt(e,t,a,r,n,f,s,o){let u=e.nodes,h=t*4;for(let i=0;i<t;i++){let d=i*4,l=i*3;u[d]=a[l],u[d+1]=a[l+1],u[d+2]=a[l+2],u[d+3]=n[i],u[h+d]=f[l]*o,u[h+d+1]=f[l+1]*o,u[h+d+2]=f[l+2]*o,u[h+d+3]=s[i],u[h*2+d]=a[l]-r[l],u[h*2+d+1]=a[l+1]-r[l+1],u[h*2+d+2]=a[l+2]-r[l+2],u[h*2+d+3]=0}}var N=176,Tt=240,Mt=3,$e={nodes:N,edges:Tt*Mt,links:360,signals:72},Wo=1100,Ke=1e3,Ut=760,Bt=950,At=260,Yo=1500,$o=500,Ko=.24,Qe=150,yt=(e,t,a,r)=>{e[0]=t,e[1]=a,e[2]=r};function Eo(e){return e&&e.kind==="gl"&&Array.isArray(e.nodes)&&e.nodes.length===N*3&&Ve.includes(e.page)&&e.width>0&&e.height>0?e:null}function wo(e,t){let{canvas:a,debug:r,still:n}=t,f=tt(a);if(!f)return null;let s;try{s=Ne(f,$e,{timing:r==="gpu"})}catch{return null}let o=dt($e),u=Et($e.signals),h=Ge(7),i=t.dark?we.dark:we.light,d=!0,l=!1,E=!1,v=1,c=0,M=0,g=0,D=1,O=1,S={x:0,y:0,ax:1,ay:1,az:1,narrow:!1},z=0,ee=1e3/60,se=0,T=new Float32Array(N*3),j=new Float32Array(N*3),G=new Float32Array(N),X=new Float32Array(N),Y=new Float32Array(N),ie=new Float32Array(N),W=new Float32Array(N*3),$=new Float32Array(N),xe=new Float32Array(N*3),te=new Float32Array(N*6),ce=new Int16Array(N).fill(-1),le=new Float32Array(N),Ee=new Float32Array(N),be=new Uint8Array(N),ye=new Float32Array(N),Te=new Float32Array(N),pe=new Float32Array(N*3),y=new Float32Array(N).fill(1),V=new Float32Array(N*3),x=new Float32Array(N*3),b=new Float32Array(N*3),R=new Float32Array(N*3),A=new Float32Array(N),_=new Float32Array(3),P={x:0,y:0,vx:0,vy:0,tx:0,ty:0},Q=null,oe=null,H=t.intro&&!n?{time:0,speed:1,started:!1}:null;for(let m=0;m<N*6;m++)te[m]=h();let ne={},q=Array.from({length:Mt},(m,w)=>({base:w*Tt,count:0,shown:null,presence:new Float32Array(Tt)})),Z=null,Re=Dt(t.page),Pe=Eo(t.previous),qe=null,Rt=-1e9,Gt=0;Pe&&(z=Pe.clock+Math.min(6e4,Math.max(0,Date.now()-Pe.time)));function go(){for(let m=0;m<N;m++){let w=m*6,I=te[w+2]<.12?90+220*te[w+3]:-(130+640*te[w+3]),B=(Ke-I)/Ke;xe[m*3]=(te[w]*1.12-.56)*c*B,xe[m*3+1]=(.5-te[w+1])*M*B,xe[m*3+2]=I}}function bo(){let m=c<640;S.narrow=m,S.ax=m?c*.3:Math.min(400,Math.max(190,c*.205)),S.ay=g*(m?.18:.33),S.az=Math.min(S.ax*.72,210),S.x=(m?.66:.755)*c-c/2,S.y=M/2-g*(m?.74:.47),go()}function St(m){m.count=m.shown.formation.edges.length,s&&!l&&s.setEdges(m.base,m.count,xt(m.shown.formation,m.shown.map,q.indexOf(m),i))}function Vt(m,w){let{formation:I}=m,B=I.iso?Math.min(S.ax,S.ay)*1.08:0,U=z/1e3,F=I.points,k=I.radius.length;if(We(o,w,n?-.16:.24*Math.sin(U*2*Math.PI/31)-.06,n?.06:.08*Math.sin(U*2*Math.PI/23+1),B||S.ax,B||S.ay,B||S.az),m.flock){for(let L=0;L<k;L++)m.flock.point(L,_,0),Ye(o,w,_[0],_[1],_[2],S.x,S.y,0,m.world,L*3);return}let p=m.kind==="align"?pt(U):0;for(let L=0;L<k;L++)p&&L>=I.meta.learned?vt(F[L*3],F[L*3+1],F[L*3+2],p,_):(_[0]=F[L*3],_[1]=F[L*3+1],_[2]=F[L*3+2]),Ye(o,w,_[0],_[1],_[2],S.x,S.y,0,m.world,L*3)}function Je(m){let w=ne[m]||(ne[m]=lt(m,1)),I=w.radius.length,B=p=>p.presence.reduce((L,K)=>L+K,0),U=q.find(p=>!p.shown)||q.filter(p=>p.shown!==Z).sort((p,L)=>B(p)-B(L))[0],F={kind:m,formation:w,map:new Int16Array(I),world:new Float32Array(I*3),behavior:null,flock:m==="flock"?ht(w.points,S.ax/S.ay):null},k=new Uint8Array(N);U.shown&&u.clear(U.shown.behavior),U.shown=F,U.presence.fill(0),Z=F,qe=F.flock,Vt(F,q.indexOf(U)),ce.fill(-1);for(let p=0;p<I;p++){let L=0,K=1/0;for(let J=0;J<N;J++)if(!k[J]){let ae=T[J*3]-F.world[p*3],ue=T[J*3+1]-F.world[p*3+1],de=T[J*3+2]-F.world[p*3+2],re=ae*ae+ue*ue+de*de*.5;re<K&&(K=re,L=J)}k[L]=1,F.map[p]=L,ce[L]=p}for(let p=0;p<N;p++){let L=p*6;ce[p]>=0?(le[p]=w.radius[ce[p]],Ee[p]=w.bright[ce[p]],be[p]=w.hue[ce[p]]):(le[p]=.9+1.1*te[L+4],Ee[p]=.45+.5*te[L+5],be[p]=te[L+4]<.15?C.VIOLET:te[L+5]<.2?C.SKY:C.AMBIENT)}F.behavior=ut(w,{signal(p,L,K){let J=U.base+p;if(F===Z&&o.edgeAlpha[J]>.3*i.edge){let ae=F.map[w.edges[p].a]*3,ue=F.map[w.edges[p].b]*3,de=Math.sqrt((T[ae]-T[ue])**2+(T[ae+1]-T[ue+1])**2+(T[ae+2]-T[ue+2])**2);u.send(F.behavior,J,p,L,K,z,Math.min(1700,Math.max(280,de/Ko)))}},glow(p,L){let K=F.map[p];$[K]=Math.max($[K],L)},random:h},1),St(U)}function Ce(m,w){return n?0:(ce[m]>=0?2.6:9)*Math.sin(z/(7e3+6e3*te[m*6+w])*2*Math.PI+6.283*te[m*6+(w+3)%6])}function Ft(m,w){let I=!Z||m!==Z.kind,B=Math.max(ee,1);if(w&&!I){oe={at:z};return}for(let U=0;U<N;U++){let F=U*3,k=w?Math.exp(-Ie((T[F]+c/2)/c)*Ut/At):1;A[U]=w?Ie((T[F]+c/2)/c)*Ut:0,ye[U]=Y[U],Te[U]=ie[U];for(let p=0;p<3;p++)V[F+p]=T[F+p]-Ce(U,p),x[F+p]=(T[F+p]-j[F+p])/B,pe[F+p]=W[F+p],b[F+p]=V[F+p]+x[F+p]*At*(1-k),R[F+p]=x[F+p]*k*Bt;y[U]=0}H=null,Q={at:z,move:w?Bt:600,rewire:I},I&&Je(m),w&&(oe={at:z})}function Ot(m){let w=z-(Q?Q.at:0),I=oe?(z-oe.at)/Ut*c*1.08-c*.04:0,B=Math.exp(-m/280),U=Math.hypot(c,M),F=!1;qe&&qe.advance(n?0:m/1e3);for(let k=0;k<Mt;k++)q[k].shown&&Vt(q[k].shown,k);for(let k=0;k<N;k++){let p=k*3,L=ce[k],K=L>=0?Z.world:xe,J=L>=0?L*3:p,ae=1;if(j[p]=T[p],j[p+1]=T[p+1],j[p+2]=T[p+2],Q&&y[k]<1){let de=w-A[k];if(de<0){let re=At*(1-Math.exp(-w/At));T[p]=V[p]+x[p]*re,T[p+1]=V[p+1]+x[p+1]*re,T[p+2]=V[p+2]+x[p+2]*re,ae=0,F=!0}else{let re=Math.min(1,de/Q.move),Se=re*re,fe=Se*re,De=2*fe-3*Se+1,Ue=(fe-2*Se+re)*Q.move/Bt,Le=3*Se-2*fe;T[p]=De*b[p]+Ue*R[p]+Le*K[J],T[p+1]=De*b[p+1]+Ue*R[p+1]+Le*K[J+1],T[p+2]=De*b[p+2]+Ue*R[p+2]+Le*K[J+2],y[k]=re,ae=Le,F=F||re<1}}else T[p]=K[J],T[p+1]=K[J+1],T[p+2]=K[J+2];let ue=i.hues[be[k]];if(Y[k]=ye[k]+(le[k]-ye[k])*ae,ie[k]=Te[k]+(Ee[k]-Te[k])*ae,W[p]=pe[p]+(ue[0]-pe[p])*ae,W[p+1]=pe[p+1]+(ue[1]-pe[p+1])*ae,W[p+2]=pe[p+2]+(ue[2]-pe[p+2])*ae,T[p]+=Ce(k,0),T[p+1]+=Ce(k,1),T[p+2]+=Ce(k,2),oe&&($[k]=Math.max($[k],.85*Math.exp(-(((T[p]+c/2-I)/70)**2)))),$[k]*=B,G[k]=Y[k]*1.15,X[k]=ie[k]*i.node*(1+1.6*$[k]),H){let de=T[p]-S.x,re=T[p+1]-S.y,Se=T[p+2]-60,fe=Ct(Ie((H.time-140-420*Math.sqrt(de*de+re*re+Se*Se)/U)/900)),De=(1-fe)*1.4,Ue=(1-fe)*.7,Le=Math.cos(De)*fe,qt=Math.sin(De)*fe;T[p]=S.x+de*Le-re*qt,T[p+1]=S.y+de*qt+re*Le,T[p+2]=60+Se*fe*Math.cos(Ue)+de*fe*Math.sin(Ue)*.4,G[k]*=1+1.1*(1-fe),X[k]*=(1+1.6*(1-fe))*je(0,.06,fe),y[k]=fe}}if(Q&&!F&&(Q=null),oe&&I>c*1.25&&(oe=null),qe&&!n){z>Rt+3200&&(Rt=z,Gt=Z.map[Math.floor(h()*Z.map.length)]);let k=(z-Rt)*.17,p=Gt*3;for(let L=0;L<Z.map.length;L++){let K=Z.map[L]*3,J=Math.sqrt((T[K]-T[p])**2+(T[K+1]-T[p+1])**2+(T[K+2]-T[p+2])**2);$[Z.map[L]]=Math.max($[Z.map[L]],k<420?.7*Math.exp(-(((k-J)/24)**2)):0)}}return I}function Ro(m,w){let I=n?1:1-Math.exp(-m/90),B=Q&&Q.rewire;for(let U=0;U<Mt;U++){let F=q[U],k=F.shown,p=0;for(let L=0;L<Tt;L++)if(k&&L<F.count){let K=k.formation.edges[L],J=k.map[K.a],ae=k.map[K.b],ue=0;k===Z?ue=B||H?Math.min(y[J],y[ae])**1.5:1:oe&&(ue=1-je(-30,90,w-(T[J*3]+T[ae*3])/2-c/2)),F.presence[L]+=(ue-F.presence[L])*I,p+=F.presence[L],o.edgeAlpha[F.base+L]=F.presence[L]*i.edge}else o.edgeAlpha[F.base+L]=0;k&&k!==Z&&p<.01&&(u.clear(k.behavior),F.shown=null,F.count=0)}}function So(){let m=o.links,w=$e.links,I=Q&&Q.rewire||H,B=0;for(let U=0;U<N&&B<w;U++)if(ce[U]<0)for(let F=U+1;F<N&&B<w;F++){let k=T[U*3]-T[F*3];if(ce[F]<0&&k<Qe&&k>-Qe){let p=T[U*3+1]-T[F*3+1],L=T[U*3+2]-T[F*3+2],K=k*k+p*p+L*L;if(K<Qe*Qe){let J=1-Math.sqrt(K)/Qe;m[B*4]=U,m[B*4+1]=F,m[B*4+2]=.4*J*J*(I?Math.min(y[U],y[F]):1),m[B*4+3]=.45,B+=1}}}o.linkCount=qe?mt(o,B,w,Z.map,T,S.ay*.4,.95,.5,I?y:null):B}function Fo(){let m=q.find(I=>I.shown===Z),w=0;if(m){let I=Math.max(1,Math.floor(m.count/7));for(let B=0;B<m.count&&w<7;B+=I)o.signals[w*4]=m.base+B,o.signals[w*4+1]=.55,o.signals[w*4+2]=i.signal*.8,o.signals[w*4+3]=14,w+=1}o.signalCount=w}function ko(m){let w=o.composite,I=H?Math.sin(Math.PI*Ie(H.time/700))*.85:0,B=H?Ct(Ie((H.time-120)/1100)):0,U=B>0&&B<1,F=Math.hypot(c,M),k=i.light?.08:1;o.time=z/1e3,o.width=c,o.height=M,o.focal=Ke,o.focus=Ke,o.aperture=10,o.linkTint.fill(i.link),o.dust.count=Wo,yt(o.dust.min,-c*.8,-M*.8,-950),yt(o.dust.size,c*1.6,M*1.6,1310),st(o.viewProj,c,M,P.x,P.y,Ke);for(let p=0;p<3;p++)o.dust.color[p]=i.hues[C.AMBIENT][p]*i.dust,o.flare.color[p]=i.flare[p]*k,o.ring.color[p]=i.hues[C.VIOLET][p]*(i.light?.5:1),w.poolColor[p]=i.pool[p],w.paper[p]=i.paper[p];w.bloom=i.bloom,w.exposure=i.exposure*(S.narrow?.62:1),w.light=i.light,w.fade[0]=S.narrow?.2:.42,w.fade[1]=.8,w.fade[2]=S.narrow?.3:.16,w.fade[3]=1,w.pool[0]=(S.x+c/2)/c,w.pool[1]=(S.y+M/2)/M,w.pool[2]=.55,w.pool[3]=i.poolStrength*(1+3*I),w.wave[0]=m/c,w.wave[1]=oe?i.wave*(1-je(.75,1.2,m/c)):0,w.wave[2]=.08,w.grain=i.grain,w.seed=n?0:z*.0613%97,w.vignette=i.vignette,yt(o.flare.center,S.x,S.y,60),yt(o.ring.center,S.x,S.y,60),o.flare.size=3+7*I,o.flare.spread=30+190*I,o.flare.intensity=14*I,o.ring.size=B*F*.55,o.ring.spread=2+3.5*(1-B),o.ring.intensity=U?2.2*(1-B)**1.6:0,o.shock[0]=S.x,o.shock[1]=S.y,o.shock[2]=B*F*.55,o.shock[3]=U?1-B:0,wt(o,N,T,j,G,W,X,s.hdr)}function zt(m){if(!c||l)return;let w=Ot(m);Ro(m,w),So(),n?Fo():(Z&&!H&&(!oe||w>S.x+c/2)&&Z.behavior.update(z),u.advance(z,o,o.edgeAlpha,i.signal*(H?je(1100,1400,H.time):1),16)),ko(w),s.render(o,O)&&(E||(E=!0,e({type:"ready"})),H&&H.time>Yo&&(H=null))}let kt=0;function _t(){n&&c&&!l&&(zt(0),!E&&!kt&&(kt=setTimeout(()=>{kt=0,_t()},40)))}function _o(){let m=new Float32Array(N*3);for(let w=0;w<N;w++)for(let I=0;I<3;I++)m[w*3+I]=T[w*3+I]-Ce(w,I);e({type:"state",kind:"gl",time:Date.now(),clock:z,width:c,height:M,page:Re,nodes:m})}function Ze(){y.fill(1),ye.set(le),Te.set(Ee);for(let m=0;m<N;m++)pe.set(i.hues[be[m]],m*3);Q=null,Ot(0),j.set(T)}function Xt(m){for(let w=0;w<N*3;w+=3)T[w]=m.nodes[w]*c/m.width,T[w+1]=m.nodes[w+1]*M/m.height,T[w+2]=m.nodes[w+2];Je(m.page),V.set(T),Ze();for(let w=0;w<N;w++)for(let I=0;I<3;I++)T[w*3+I]=V[w*3+I]+Ce(w,I);j.set(T),Ft(Re,m.page!==Re)}function Lo(m){let w=!c,I=Math.abs(m.width-c)>1||Math.abs(m.height-M)>1;c=m.width,M=m.height,g=Math.min(M,m.shown||M),D=m.ratio,O=it(c,M,D),a.width=Math.round(c*O),a.height=Math.round(M*O),s&&!l&&s.resize(a.width,a.height,v),bo(),w&&Pe?(Xt(Pe),Pe=null):w?(T.set(xe),j.set(T),Je(Re),Ze()):I&&!n?Ft(Re,!1):I&&Ze()}function Io(m,w){if(!s||!s.ready())return;H&&!H.started&&(H.started=!0,e({type:"intro",at:performance.timeOrigin+m})),H&&(H.time+=w*H.speed),z+=w,ee=w;let I=3.2,B=w/1e3,U=P.tx*22+9*Math.sin(z/23e3*2*Math.PI),F=-P.ty*12+5*Math.sin(z/17e3*2*Math.PI+.7);P.vx+=((U-P.x)*I*I-2*I*P.vx)*B,P.vy+=((F-P.y)*I*I-2*I*P.vy)*B,P.x+=P.vx*B,P.y+=P.vy*B,zt(w),z-se>$o&&(se=z,_o())}return a.addEventListener("webglcontextlost",m=>{m.preventDefault(),l=!0,s=null}),a.addEventListener("webglcontextrestored",()=>{try{s=Ne(f,$e,{timing:r==="gpu"}),l=!1,s.resize(a.width,a.height,v),q.forEach(m=>m.shown&&St(m)),t.wake(),_t()}catch{s=null}}),{running:()=>!n&&d&&!!c&&!l,draw:Io,quality(m){v=m,s&&!l&&c&&s.resize(a.width,a.height,v)},receive(m){switch(m.type){case"resize":m.width>=1&&m.height>=1&&Lo(m);break;case"visible":d=m.visible;break;case"theme":i=m.dark?we.dark:we.light,q.forEach(w=>w.shown&&St(w));break;case"page":Re=Dt(m.address),c&&n?(Je(Re),Ze()):c&&Ft(Re,!0);break;case"skip":H&&(H.speed=8);break;case"carry":{let w=Eo(m.previous);w&&c&&!n&&Xt(w);break}case"pointer":P.tx=Math.max(-1,Math.min(1,m.x)),P.ty=Math.max(-1,Math.min(1,m.y));return;case"text":o.composite.texts=Math.min(6,m.boxes.length/4),o.composite.text.fill(0),o.composite.text.set(m.boxes.slice(0,24));break;case"lose":{let w=r&&f.getExtension("WEBGL_lose_context");w&&(w.loseContext(),setTimeout(()=>w.restoreContext(),400));break}default:}_t()},gpuTimes(m){s&&s.readTimes&&s.readTimes(m)},renderer:r?ot(f):null}}var he=7,Ao=26,ze=80,Ae=he*Ao,gt=he*ze,Oe={nodes:Ae+he,edges:gt+he,links:160,signals:56},Qo=420,Nt=900,Jo=.11;function yo(e,t){let{canvas:a,still:r,debug:n}=t,f=tt(a);if(!f)return null;let s;try{s=Ne(f,Oe,{timing:n==="gpu"})}catch{return null}let o=dt(Oe),u=Et(Oe.signals),h=Ge(11),i=Oe.nodes,d=new Float32Array(i*3),l=new Float32Array(i*3),E=new Float32Array(i),v=new Float32Array(i),c=new Float32Array(i*3),M=new Float32Array(i),g=new Float32Array(3),D=new Float32Array(he).fill(1),O={x:0,y:0,tx:0,ty:0},S=t.dark?we.dark:we.light,z=!0,ee=!1,se=!1,T=1,j=0,G=0,X=1,Y=[],ie=!0,W=-1,$=0,xe=0,te=Ve.slice(1).map((x,b)=>{let R=lt(x,.4),A={kind:x,formation:R,k:b,map:new Int16Array(R.radius.length),flock:null,behavior:null};return A.map.forEach((_,P)=>{A.map[P]=b*Ao+P}),A.behavior=ut(R,{signal(_,P,Q){let oe=b*ze+_,H=A.map[R.edges[_].a]*3,ne=A.map[R.edges[_].b]*3,q=Math.sqrt((d[H]-d[ne])**2+(d[H+1]-d[ne+1])**2+(d[H+2]-d[ne+2])**2);u.send(A.behavior,oe,_,P,Q,$,Math.min(1600,Math.max(300,q/Jo)))},glow(_,P){M[A.map[_]]=Math.max(M[A.map[_]],P)},random:h},.55),A}),ce={arrive(x){M[Ae+x+1]=1,x+1<he-1&&le(x+1)}};function le(x){let b=(Ae+x)*3,R=b+3,A=Math.sqrt((d[b]-d[R])**2+(d[b+1]-d[R+1])**2);u.send(ce,gt+x,x,!1,1,$,Math.max(400,A/.09))}function Ee(){if(!s||ee||!Y.length)return;te.forEach(R=>s.setEdges(R.k*ze,R.formation.edges.length,xt(R.formation,R.map,R.k,S)));let x=new Float32Array((he-1)*12),b=he-1;for(let R=0;R<b;R++){let A=R%2?1:-1;x.set([Ae+R,Ae+R+1,.75,.55],R*4),x.set([ie?0:A*22,ie?A*18:0,0,7],(b+R)*4),x.set([0,0,0,0],(b*2+R)*4)}s.setEdges(gt,b,x)}function be(x){let b=Y[x.k],{formation:R}=x,A=$/1e3,_=1+.07*(D[x.k]-1),P=b.ax*_,Q=b.ay*_,oe=R.iso?Math.min(P,Q):0,H=R.radius.length;We(o,x.k,r?-.35:.42*Math.sin(A*2*Math.PI/(19+2*x.k)+x.k)-.1,r?.12:.12*Math.sin(A*2*Math.PI/(15+x.k)+2*x.k),oe||P,oe||Q,oe||Math.min(P,Q)*.75);let ne=x.kind==="align"?pt(A):0;for(let q=0;q<H;q++)x.flock?x.flock.point(q,g,0):ne&&q>=R.meta.learned?vt(R.points[q*3],R.points[q*3+1],R.points[q*3+2],ne,g):(g[0]=R.points[q*3],g[1]=R.points[q*3+1],g[2]=R.points[q*3+2]),Ye(o,x.k,g[0],g[1],g[2],b.x,b.y,0,d,x.map[q]*3)}function ye(x){if(!Y.length||ee)return;let b=r?1:1-Math.exp(-x/140),R=Math.exp(-x/300);l.set(d),We(o,7,0,0,1,1,1);for(let A=0;A<he;A++){let _=te[A],P=W<0?1:W===A?1.75:.62,Q=_.formation.radius.length;D[A]+=(P-D[A])*b,_.flock&&_.flock.advance(r?0:x/1e3),be(_);for(let ne=0;ne<Q;ne++){let q=_.map[ne],Z=S.hues[_.formation.hue[ne]];M[q]*=R,E[q]=_.formation.radius[ne]*.72*(1+.1*(D[A]-1)),v[q]=_.formation.bright[ne]*S.node*D[A]*(1+1.5*M[q]),c[q*3]=Z[0],c[q*3+1]=Z[1],c[q*3+2]=Z[2]}for(let ne=0;ne<ze;ne++)o.edgeAlpha[A*ze+ne]=ne<_.formation.edges.length?S.edge*Math.min(1.5,D[A]):0;let oe=(Ae+A)*3,H=S.hues[W>=0&&A<=W?C.AMBER:C.AMBIENT];d[oe]=Y[A].x,d[oe+1]=Y[A].y,d[oe+2]=0,E[Ae+A]=2.2,v[Ae+A]=S.node*1.6*M[Ae+A],M[Ae+A]*=R,c.set(H,oe)}for(let A=0;A<he-1;A++)o.edgeAlpha[gt+A]=S.edge*(W>=0&&A<W?1.5:.85);if(o.linkCount=mt(o,0,Oe.links,te[5].map,d,Y[5].ay*.75,1.1*Math.min(1.5,D[5]),.45,null),r){let A=0;for(let _=0;_<he;_++){let P=te[_].formation.edges.length;P&&(o.signals[A*4]=_*ze+Math.floor(P/2),o.signals[A*4+1]=.5,o.signals[A*4+2]=S.signal*.7*D[_],o.signals[A*4+3]=8,A+=1)}o.signalCount=A}else{for(let A=0;A<he;A++)te[A].behavior.update($);$>xe&&(xe=$+5600,le(0)),u.advance($,o,o.edgeAlpha,S.signal,9)}Te(),wt(o,i,d,l,E,c,v,s.hdr),s.render(o,X)&&(se||(se=!0,e({view:"map",type:"ready"})))}function Te(){let x=o.composite,b=W>=0?Y[W]:null;o.time=$/1e3,o.width=j,o.height=G,o.focal=Nt,o.focus=Nt,o.aperture=5,o.linkTint.fill(S.link),o.dust.count=Qo,o.dust.min[0]=-j*.75,o.dust.min[1]=-G*.75,o.dust.min[2]=-520,o.dust.size[0]=j*1.5,o.dust.size[1]=G*1.5,o.dust.size[2]=780,st(o.viewProj,j,G,O.x,O.y,Nt);for(let R=0;R<3;R++)o.dust.color[R]=S.hues[C.AMBIENT][R]*S.dust*.8,x.poolColor[R]=S.pool[R],x.paper[R]=S.paper[R];x.bloom=S.bloom,x.exposure=S.exposure,x.light=S.light,x.fade[3]=0,x.pool[0]=b?(b.x+j/2)/j:.5,x.pool[1]=b?(b.y+G/2)/G:.5,x.pool[2]=b?.45:.9,x.pool[3]=S.poolStrength*(b?1.2:.7),x.wave[1]=0,x.grain=S.grain*.8,x.seed=r?0:$*.0613%97,x.vignette=S.vignette*.6,o.flare.intensity=0,o.ring.intensity=0,o.shock[3]=0}function pe(x){Y=x.map(([b,R,A,_])=>({x:b+A/2-j/2,y:G/2-(R+_/2),ax:A/2*.86,ay:_/2*.86})),ie=x.length>1&&Math.abs(x[1][1]-x[0][1])<x[0][3]/2,te.forEach(b=>{b.kind==="flock"&&(b.flock=ht(b.formation.points,Y[b.k].ax/Y[b.k].ay))}),Ee()}let y=0;function V(){r&&Y.length&&!ee&&(ye(0),!se&&!y&&(y=setTimeout(()=>{y=0,V()},40)))}return a.addEventListener("webglcontextlost",x=>{x.preventDefault(),ee=!0,s=null}),a.addEventListener("webglcontextrestored",()=>{try{s=Ne(f,Oe,{timing:n==="gpu"}),ee=!1,s.resize(a.width,a.height,T),Ee(),t.wake(),V()}catch{s=null}}),{running:()=>!r&&z&&Y.length>0&&!ee,draw(x,b){if(!s||!s.ready())return;$+=b;let R=Math.min(1,b/220);O.x+=(O.tx*12-O.x)*R,O.y+=(-O.ty*7-O.y)*R,ye(b)},quality(x){T=x,s&&!ee&&j&&s.resize(a.width,a.height,T)},receive(x){switch(x.type){case"resize":x.width>=1&&x.height>=1&&x.slots&&x.slots.length===he&&(j=x.width,G=x.height,X=it(j,G,x.ratio),a.width=Math.round(j*X),a.height=Math.round(G*X),s&&!ee&&s.resize(a.width,a.height,T),pe(x.slots));break;case"visible":z=x.visible;break;case"theme":S=x.dark?we.dark:we.light,Ee();break;case"focus":W=x.index>=0&&x.index<he?x.index:-1;break;case"pointer":O.tx=Math.max(-1,Math.min(1,x.x)),O.ty=Math.max(-1,Math.min(1,x.y));return;case"park":z=!1,se=!1,u.clear(),s&&!ee&&s.release();return;case"lose":{let b=n&&f.getExtension("WEBGL_lose_context");b&&(b.loseContext(),setTimeout(()=>b.restoreContext(),400));return}default:}V()},gpuTimes(x){s&&s.readTimes&&s.readTimes(x)},renderer:n?ot(f):null}}var bt=[1,.8,.66,.5],Xe=90,Zo=30;function To({debug:e=!1}={}){let t=[],a=typeof requestAnimationFrame=="function"?E=>requestAnimationFrame(E):E=>setTimeout(()=>E(performance.now()),16.666666666666668),r=new Float32Array(Xe),n=0,f=0,s=0,o=0,u=0,h=0,i=e?{intervals:new Float32Array(8192),work:new Float32Array(8192),count:0,late:[]}:null;function d(E){if(++h<Zo||(r[o++]=E,o<Xe))return;let v=1/0,c=0;for(let g=0;g<Xe;g++)v=Math.min(v,r[g]);for(let g=0;g<Xe;g++)c+=r[g]>v*1.6?1:0;o=0,u=c<Xe/50?u+1:0;let M=c>Xe/8?Math.min(bt.length-1,s+1):u>=3?Math.max(0,s-1):s;if(M!==s){s=M,u=0,h=0;for(let g=0;g<t.length;g++)t[g].quality(bt[s])}}function l(E){let v=!1;n=0;for(let g=0;g<t.length;g++)v=v||t[g].running();if(!v){f=0,h=0;return}if(n=a(l),f&&E-f<9.2)return;let c=f?E-f:0,M=i?performance.now():0;f=E,c&&d(c);for(let g=0;g<t.length;g++)t[g].running()&&t[g].draw(E,Math.min(c||1e3/60,100));i&&c&&(i.intervals[i.count%8192]=c,i.work[i.count%8192]=performance.now()-M,i.count+=1,c>25&&i.late.length<256&&i.late.push(Math.round(performance.timeOrigin+E),Math.round(c)))}return{add(E){t.push(E),E.quality(bt[s])},remove(E){let v=t.indexOf(E);v>=0&&t.splice(v,1)},wake(){n||(n=a(l))},stats(){if(!i)return null;let E=Math.min(i.count,8192),v={intervals:i.intervals.slice(0,E),work:i.work.slice(0,E),late:i.late,scale:bt[s]};return i.count=0,i.late=[],v}}}var en=typeof WorkerGlobalScope<"u"?self.location.href:(document.currentScript||{}).src;function tn(e){let t=new URL("hero-2d.js",en).href;if(typeof importScripts=="function")importScripts(t),e(self.IntroAIHero2D);else{let a=document.createElement("script");a.src=t,a.onload=()=>e(window.IntroAIHero2D),document.head.append(a)}}function Mo(e){let t=null,a=!1,r=null,n=null,f=null,s=()=>(t=t||To({debug:a}),t),o=()=>s().wake();function u(d){if(d.type==="init")if(a=d.debug,r=wo(e,{...d,wake:o}),r)s().add(r);else{let l=[d];n=E=>l.push(E),tn(E=>{n=E(e),l.forEach(n)})}else n?n(d):r&&(r.receive(d),o())}function h(d){d.type==="init"?(a=d.debug,f=yo(e,{...d,wake:o}),f?s().add(f):e({view:"map",type:"fail"})):f&&(f.receive(d),o())}function i(){let d=[],l=[];r&&r.gpuTimes(d),f&&f.gpuTimes(l),e({view:"stats",type:"stats",...t?t.stats():{},gpu:d,mapGpu:l,renderer:r?r.renderer:f?f.renderer:n?"2d":null})}return function(l){l.type==="stats"?a&&i():l.view==="map"?h(l):u(l)}}if(typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope){let e=Mo(t=>self.postMessage(t));self.onmessage=t=>e(t.data)}else window.IntroAIHeroRender=Mo;})();
