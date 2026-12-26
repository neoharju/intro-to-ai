(()=>{var be=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,Ge=`${be}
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
`,Yt=`${be}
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
`,$t=`${Ge}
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
`,Kt=Yt,Qt=`${Ge}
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
`,Jt=Yt,Zt=`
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
`,eo=`${be}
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
`,to=`
float stripHalf(float width, float d, out float thin) {
  float w = width * uFocal / d;
  float c = 0.45 * coc(d);
  float shown = max(sqrt(w * w + c * c) * uScale, 0.5);
  thin = w * uScale / shown;
  return shown;
}
`,oo=`${Ge}${Zt}${to}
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
`,no=eo,ro=`${Ge}${to}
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
`,ao=eo,io=`${Ge}${Zt}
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
`,so=`${be}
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
`,co=`${Ge}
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
`,lo=`${be}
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
`,tt=`${be}
out vec2 vUv;

void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`,uo=`${be}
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
`,fo=`${be}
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
`,ho=`${be}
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
`;function He(e){let t=String(e.getParameter(e.RENDERER)),r=t.startsWith("WebKit")&&e.getExtension("WEBGL_debug_renderer_info");return r?String(e.getParameter(r.UNMASKED_RENDERER_WEBGL)):t}var po=e=>/swiftshader|llvmpipe|softpipe|basic render|software/i.test(He(e));function Pe(e){let t=e.getExtension("WEBGL_lose_context");t&&t.loseContext()}function ot(e,t){let r=null;try{r=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1,powerPreference:"low-power",failIfMajorPerformanceCaveat:!t})}catch{return null}return r&&!t&&po(r)?(Pe(r),null):r}function vo(e,t,r){let a=e.createShader(t);return e.shaderSource(a,r),e.compileShader(a),a}function mo(e,t,r,a){let n=e.createProgram(),c=vo(e,e.VERTEX_SHADER,t),w=vo(e,e.FRAGMENT_SHADER,r),s={program:n,uniforms:null,ready:o};e.attachShader(n,c),e.attachShader(n,w),e.linkProgram(n);function o(){if(s.uniforms)return!0;if(a&&!e.getProgramParameter(n,a.COMPLETION_STATUS_KHR))return!1;if(!e.getProgramParameter(n,e.LINK_STATUS)){if(e.isContextLost())return!1;throw new Error(`WebGL program: ${[c,w].map(l=>e.getShaderInfoLog(l)).join(`
`)}${e.getProgramInfoLog(n)}`)}let f={},u=e.getProgramParameter(n,e.ACTIVE_UNIFORMS)||0;for(let l=0;l<u;l++){let{name:i}=e.getActiveUniform(n,l);f[i.replace(/\[0\]$/,"")]=e.getUniformLocation(n,i)}return e.deleteShader(c),e.deleteShader(w),s.uniforms=f,!0}return s}function nt(e,t,r){let a=e.createTexture();return e.bindTexture(e.TEXTURE_2D,a),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA32F,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),a}var ke={half:{internal:"RGBA16F",format:"RGBA",type:"HALF_FLOAT",float:!0},small:{internal:"R11F_G11F_B10F",format:"RGB",type:"HALF_FLOAT",float:!0},byte:{internal:"RGBA8",format:"RGBA",type:"UNSIGNED_BYTE",float:!1}};function xo(e,t,r,a){let n=e.createTexture(),c=e.createFramebuffer();e.bindTexture(e.TEXTURE_2D,n),e.texImage2D(e.TEXTURE_2D,0,e[a.internal],t,r,0,e[a.format],e[a.type],null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindFramebuffer(e.FRAMEBUFFER,c),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0);let w=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return e.bindFramebuffer(e.FRAMEBUFFER,null),w?{texture:n,framebuffer:c,width:t,height:r}:(e.deleteFramebuffer(c),e.deleteTexture(n),null)}function Pt(e,t){t&&(e.deleteFramebuffer(t.framebuffer),e.deleteTexture(t.texture))}function rt(e,t){let r=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,t,e.STATIC_DRAW),r}function at(e,t){let r=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,t,e.DYNAMIC_DRAW),r}var We=12,No=34e5;function it(e,t,r){return Math.min(r,Math.sqrt(No/Math.max(1,e*t)))}function st(e,t,{timing:r=!1,failed:a}={}){let n=!!e.getExtension("EXT_color_buffer_float"),c=r?e.getExtension("EXT_disjoint_timer_query_webgl2"):null,w=e.getExtension("KHR_parallel_shader_compile"),s=(M,V)=>mo(e,M,V,w),o={dust:s(Qt,Jt),edge:s(oo,no),link:s(ro,ao),node:s($t,Kt),signal:s(io,so),flare:s(co,lo),down:s(tt,uo),up:s(tt,fo),composite:s(tt,ho)},f=Object.values(o),u=!1,l=new Float32Array((We+1)*4);for(let M=0;M<=We;M++)l.set([M/We,-1,M/We,1],M*4);let i=rt(e,new Float32Array([-1,-1,1,-1,-1,1,1,1])),v=rt(e,l),d=rt(e,new Float32Array([0,-1,0,1,1,-1,1,1])),E=at(e,t.edges*4),y=at(e,t.links*16),T=at(e,t.signals*16);function D(M,V,z){let m=e.createVertexArray();return e.bindVertexArray(m),e.bindBuffer(e.ARRAY_BUFFER,M),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),V&&(e.bindBuffer(e.ARRAY_BUFFER,V),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,z,e.FLOAT,!1,0,0),e.vertexAttribDivisor(1,1)),e.bindVertexArray(null),m}let B={sprite:D(i),edge:D(v,E,1),link:D(d,y,4),signal:D(i,T,4),fullscreen:e.createVertexArray()},J=[nt(e,t.nodes,3),nt(e,t.nodes,3)],S=nt(e,t.edges,3),q=c?Array.from({length:4},()=>e.createQuery()):[],ee=[],ne=c?new Float32Array(2048):null,b=0,j=0,O=null,W=[],$=0,se=0,K=n?1:.25;function te(M,V,z){for(let m of z){let k=xo(e,M,V,m);if(k)return k}return null}function Ee(){Pt(e,O),W.forEach(M=>Pt(e,M)),O=null,W=[]}function oe(M,V,z){let m=Math.max(1,Math.round(M*z)),k=Math.max(1,Math.round(V*z));if($=M,se=V,O&&O.width===m&&O.height===k)return!0;Ee(),O=te(m,k,n?[ke.half,ke.byte]:[ke.byte]);let g=Math.max(1,Math.min(6,Math.floor(Math.log2(Math.min(m,k)))-2));for(let A=1;A<=g&&O;A++){let R=te(Math.max(1,m>>A),Math.max(1,k>>A),n?[ke.small,ke.half,ke.byte]:[ke.byte]);if(!R)break;W.push(R)}return!!(O&&W.length)}function ce(M,V,z){V>0&&(e.bindTexture(e.TEXTURE_2D,S),e.texSubImage2D(e.TEXTURE_2D,0,M,0,V,3,e.RGBA,e.FLOAT,z))}function le(M,V,z){let m=M.uniforms;return e.useProgram(M.program),e.uniformMatrix4fv(m.uViewProj,!1,V.viewProj),e.uniform2f(m.uViewport,O.width,O.height),e.uniform1f(m.uScale,z),e.uniform1f(m.uFocal,V.focal),e.uniform1f(m.uFocus,V.focus),e.uniform1f(m.uAperture,V.aperture),e.uniform1i(m.uNodes,0),m.uEdges&&(e.uniform1i(m.uEdges,1),e.uniformMatrix3fv(m.uTurn,!1,V.turn),e.uniform3fv(m.uSpan,V.span)),m}function we(M,V,z,m){let k=le(o.flare,M,V);e.uniform3fv(k.uCenter,z.center),e.uniform4f(k.uShape,z.size,z.spread,z.intensity*K,0),e.uniform1f(k.uMode,m),e.uniform3fv(k.uColor,z.color),e.bindVertexArray(B.sprite),e.drawArrays(e.TRIANGLE_STRIP,0,4)}function Se(){for(;ee.length&&e.getQueryParameter(ee[0],e.QUERY_RESULT_AVAILABLE);){let M=ee.shift();!e.getParameter(c.GPU_DISJOINT_EXT)&&b<ne.length&&(ne[b++]=e.getQueryParameter(M,e.QUERY_RESULT)/1e6)}}function Me(M){for(let V=0;V<b;V++)M.push(ne[V]);b=0}function ge(){try{u=u||f.every(M=>M.ready())}catch(M){a(M)}return u}function pe(M,V){if(!O||!ge())return!1;c&&Se();let z=V*O.width/$,m=J[j&1],k=c&&ee.length<q.length?q[j%q.length]:null;j+=1,k&&e.beginQuery(c.TIME_ELAPSED_EXT,k),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,m),e.texSubImage2D(e.TEXTURE_2D,0,0,0,t.nodes,3,e.RGBA,e.FLOAT,M.nodes),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,S),e.activeTexture(e.TEXTURE0),e.bindBuffer(e.ARRAY_BUFFER,E),e.bufferSubData(e.ARRAY_BUFFER,0,M.edgeAlpha,0,t.edges),M.linkCount&&(e.bindBuffer(e.ARRAY_BUFFER,y),e.bufferSubData(e.ARRAY_BUFFER,0,M.links,0,M.linkCount*4)),M.signalCount&&(e.bindBuffer(e.ARRAY_BUFFER,T),e.bufferSubData(e.ARRAY_BUFFER,0,M.signals,0,M.signalCount*4)),e.bindFramebuffer(e.FRAMEBUFFER,O.framebuffer),e.viewport(0,0,O.width,O.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE);let g=le(o.dust,M,z);e.uniform3fv(g.uBoxMin,M.dust.min),e.uniform3fv(g.uBoxSize,M.dust.size),e.uniform1f(g.uTime,M.time),e.uniform3f(g.uDustColor,M.dust.color[0]*K,M.dust.color[1]*K,M.dust.color[2]*K),e.uniform4fv(g.uShock,M.shock),e.bindVertexArray(B.sprite),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,M.dust.count),le(o.edge,M,z),e.bindVertexArray(B.edge),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,(We+1)*2,t.edges),M.linkCount&&(g=le(o.link,M,z),e.uniform3fv(g.uLinkTint,M.linkTint),e.bindVertexArray(B.link),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,M.linkCount)),le(o.node,M,z),e.bindVertexArray(B.sprite),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,t.nodes),M.signalCount&&(le(o.signal,M,z),e.bindVertexArray(B.signal),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,M.signalCount)),M.flare.intensity>0&&we(M,z,M.flare,0),M.ring.intensity>0&&we(M,z,M.ring,1),e.disable(e.BLEND),e.bindVertexArray(B.fullscreen),e.useProgram(o.down.program),e.uniform1i(o.down.uniforms.uSource,0);for(let R=0;R<W.length;R++){let H=R?W[R-1]:O;e.bindFramebuffer(e.FRAMEBUFFER,W[R].framebuffer),e.viewport(0,0,W[R].width,W[R].height),e.bindTexture(e.TEXTURE_2D,H.texture),e.uniform2f(o.down.uniforms.uTexel,1/H.width,1/H.height),e.uniform1f(o.down.uniforms.uFirst,R?0:1),e.drawArrays(e.TRIANGLES,0,3)}e.enable(e.BLEND),e.useProgram(o.up.program),e.uniform1i(o.up.uniforms.uSource,0);for(let R=W.length-1;R>0;R--)e.bindFramebuffer(e.FRAMEBUFFER,W[R-1].framebuffer),e.viewport(0,0,W[R-1].width,W[R-1].height),e.bindTexture(e.TEXTURE_2D,W[R].texture),e.uniform2f(o.up.uniforms.uTexel,1/W[R].width,1/W[R].height),e.drawArrays(e.TRIANGLES,0,3);e.disable(e.BLEND);let A=M.composite;return g=o.composite.uniforms,e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,$,se),e.useProgram(o.composite.program),e.bindTexture(e.TEXTURE_2D,O.texture),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,W[0].texture),e.activeTexture(e.TEXTURE0),e.uniform1i(g.uScene,0),e.uniform1i(g.uBloom,1),e.uniform1f(g.uBloomStrength,A.bloom),e.uniform1f(g.uExposure,A.exposure/K),e.uniform1f(g.uLight,A.light),e.uniform3fv(g.uPaper,A.paper),e.uniform4fv(g.uFade,A.fade),e.uniform4fv(g.uPool,A.pool),e.uniform3fv(g.uPoolColor,A.poolColor),e.uniform3fv(g.uWave,A.wave),e.uniform1f(g.uGrain,A.grain),e.uniform1f(g.uSeed,A.seed),e.uniform1f(g.uVignette,A.vignette),e.uniform1f(g.uAspect,$/se),e.uniform1f(g.uTime,M.time),e.uniform4fv(g.uText,A.text),e.uniform1f(g.uTexts,A.texts),e.uniform2f(g.uCanvas,M.width,M.height),e.drawArrays(e.TRIANGLES,0,3),e.bindVertexArray(null),k&&(e.endQuery(c.TIME_ELAPSED_EXT),ee.push(k)),!0}return{ready:ge,resize:oe,release:Ee,setEdges:ce,render:pe,readTimes:c?Me:null,hdr:K,drawCalls:()=>7+W.length*2}}var P={BLUE:0,SKY:1,VIOLET:2,AMBER:3,TEAL:4,SILVER:5,AMBIENT:6},Go=["#60a5fa","#38bdf8","#a78bfa","#fbbf24","#2dd4bf","#cbd5e1","#7d9cf2"],Vo=["#1d4ed8","#0369a1","#6d28d9","#9a3412","#0f766e","#8492a6","#64748b"];function Dt(e){return[1,3,5].map(t=>{let r=parseInt(e.slice(t,t+2),16)/255;return r<=.04045?r/12.92:((r+.055)/1.055)**2.4})}function Ct(e){let t=Dt(e).map(a=>-Math.log(Math.max(a,.002))),r=Math.max(...t);return t.map(a=>a/r)}var Ae={dark:{hues:Go.map(Dt),light:0,tint:1,node:1.4,edge:.66,link:.42,signal:6,dust:.5,flare:[.75,.82,1],bloom:.15,exposure:1,paper:[0,0,0],pool:Dt("#3b3f9e"),poolStrength:.065,wave:.12,grain:.03,vignette:.16},light:{hues:Vo.map(Ct),light:1,tint:1.45,node:1.6,edge:1.55,link:.7,signal:2.6,dust:.3,flare:Ct("#4f46e5"),bloom:.1,exposure:1,paper:[.973,.98,.988],pool:Ct("#93a8e8"),poolStrength:.06,wave:.07,grain:.022,vignette:0}};var Ce=e=>e<0?0:e>1?1:e;function je(e,t,r){let a=Ce((r-e)/(t-e));return a*a*(3-2*a)}var Ut=e=>1-(1-e)**3;function Ve(e){let t=e%2147483647||1;return()=>(t=t*16807%2147483647,(t-1)/2147483646)}function _e(e){return Math.sqrt(-2*Math.log(1-e()))*Math.cos(2*Math.PI*e())}function ct(e,t,r,a,n,c){let s=c+4e3,o=2*c/t,f=2*c/r,u=-2*a/t,l=-2*n/r,i=-(s+20)/(s-20);return e.fill(0),e[0]=o,e[5]=f,e[8]=u,e[9]=l,e[10]=i,e[11]=-1,e[12]=-o*a-u*c,e[13]=-f*n-l*c,e[14]=-i*c-2*s*20/(s-20),e[15]=c,e}var Oe=["field","tree","bayes","dag","mlp","attention","flock","align"];function Bt(e){let t=/\/week([1-7])\/(?:index\.html)?$/.exec(String(e).replace(/[?#].*$/,""));return t?Oe[Number(t[1])]:"field"}function Le(e){return{kind:e,iso:!1,points:[],radius:[],bright:[],hue:[],edges:[],meta:{}}}function me(e,t,r,a,n,c,w){return e.points.push(t,r,a),e.radius.push(n),e.bright.push(c),e.hue.push(w),e.radius.length-1}function xe(e,t,r,a,n,c={}){return e.edges.push({a:t,b:r,width:a,bright:n,bend:c.bend||[0,0,0],tint:c.tint??-1,amount:c.amount||0}),e.edges.length-1}function lt(e,t){let r=e.radius.map(()=>[]);return e.edges.forEach((a,n)=>{r[a.a].push({edge:n,to:a.b,reverse:!1}),t||r[a.b].push({edge:n,to:a.a,reverse:!0})}),r}function Oo(e,t){let r=Le("field"),a=Math.round(86*e),n=[[-.62,.28,-.3],[.05,-.32,.35],[.62,.34,-.1],[.28,.62,.55],[-.2,-.55,-.6]];for(let o=0;o<a;o++){let f=n[o%n.length],u=t()<.28,l=u?t()*2.1-1.1:f[0]+_e(t)*.24,i=u?t()*1.9-.95:f[1]+_e(t)*.3,v=u?t()*2-1:f[2]+_e(t)*.35,d=t()<.2?P.SKY:t()<.18?P.VIOLET:P.BLUE;me(r,Math.max(-1.15,Math.min(1.05,l)),Math.max(-1,Math.min(1,i)),Math.max(-1,Math.min(1,v)),1.7+t()*1.1,2+t()*1.2,d)}let c=(o,f)=>Math.hypot((r.points[o*3]-r.points[f*3])*2.4,r.points[o*3+1]-r.points[f*3+1],(r.points[o*3+2]-r.points[f*3+2])*.8),w=new Set,s=new Array(a).fill(0);for(let o=0;o<a;o++)[...Array(a).keys()].filter(u=>u!==o).sort((u,l)=>c(o,u)-c(o,l)).slice(0,2).forEach(u=>{let l=o<u?`${o}-${u}`:`${u}-${o}`;!w.has(l)&&c(o,u)<.52&&(w.add(l),s[o]+=1,s[u]+=1,xe(r,o,u,.55,.62))});for(let o=0;o<Math.round(5*e);o++){let f=Math.floor(t()*a),u=Math.floor(t()*a);f!==u&&c(f,u)>.9&&xe(r,f,u,.45,.32,{bend:[0,.18*(t()-.5),.4*(t()-.5)]})}return[...s.keys()].sort((o,f)=>s[f]-s[o]).slice(0,Math.max(2,Math.round(5*e))).forEach(o=>{r.hue[o]=P.AMBER,r.radius[o]=3,r.bright[o]=3.6}),r.meta.out=lt(r,!1),r}function zo(e){let t=Le("tree"),r=e>.6?[3,3,2,2]:[3,2,2],a=r.length,n=[],c=[],w=[],s=[1,0,1,1,0],o=[1.3,.75,.42,.26,.16];function f(E,y,T){let D=me(t,0,0,y,E?2.1-E*.08:3.1,E?2.6:3.8,E?E%2?P.VIOLET:P.BLUE:P.AMBER);if(n[D]=[],w[D]=E,T&&E&&(t.hue[D]=P.AMBER,t.radius[D]+=.3),E<a){let B=r[E];for(let J=0;J<B;J++){let S=f(E+1,y+(B>1?(J/(B-1)-.5)*o[E]:0),T&&J===s[E]);c[S]=D,n[D].push(S)}}return D}f(0,0,!0);let u=0,l=n.filter(E=>!E.length).length;(function E(y){let T=-.92+w[y]*1.84/a;n[y].length?(n[y].forEach(E),t.points[y*3+1]=n[y].reduce((D,B)=>D+t.points[B*3+1],0)/n[y].length):(t.points[y*3+1]=.92-1.84*u/(l-1),u+=1),t.points[y*3]=T})(0);let i=new Set,v=E=>{i.add(E),n[E].forEach(v)};v(n[n[0][2]][1]),v(n[n[0][0]][0]);let d=[];return n.forEach((E,y)=>E.forEach(T=>{let D=t.hue[T]===P.AMBER,B=xe(t,y,T,D?.75:.55,D?1.15:.62,D?{tint:P.AMBER,amount:.75}:{});D&&d.push(B),i.has(T)&&(t.edges[B].bright*=.22,t.bright[T]*=.3)})),t.meta={out:lt(t,!0),pv:d,pruned:i},t}function Xo(e,t){let r=Le("bayes"),a=e>.6?8:5,n=e>.6?3:2,c=me(r,-.22,.02,0,3.4,4,P.AMBER),w=me(r,-.98,.42,-.25,2.2,2.4,P.VIOLET),s=[],o=[];xe(r,w,c,.6,.8,{bend:[.1,.25,0],tint:P.VIOLET,amount:.5});for(let f=0;f<a;f++){let u=(f+.5)/a*Math.PI*2+.3,l=-.22+Math.cos(u)*.74,i=.02+Math.sin(u)*.62,v=Math.sin(u)*.85,d=me(r,l,i,v,2.3,2.7,f%3?P.BLUE:P.SKY);s.push(xe(r,c,d,.62,.85));for(let E=0;E<n;E++){let y=(E-(n-1)/2)*.17,T=me(r,-.22+Math.cos(u+y)*.98,.02+Math.sin(u+y)*.84,Math.sin(u+y)*1.05+(t()-.5)*.2,1.4,1.6,P.SKY);o.push({edge:xe(r,d,T,.42,.45),feature:d,spoke:s[f]})}}return r.meta={hub:c,prior:w,spokes:s,leaves:o,priorEdge:0},r}function qo(e,t){let r=Le("dag"),a=e>.6?[3,4,4,3,1]:[2,3,2,1],n=[],c=[P.VIOLET,P.VIOLET,P.BLUE,P.SKY,P.AMBER];a.forEach((o,f)=>{n.push([]);for(let u=0;u<o;u++){let l=o>1?.78-1.56*u/(o-1)+(t()-.5)*.16:(t()-.5)*.2;n[f].push(me(r,-.72+1.44*f/(a.length-1),l,(t()-.5)*1.5,f===a.length-1?3.1:2.7,3,c[Math.round(f/(a.length-1)*4)]))}});let w=new Set,s=(o,f)=>{w.add(o),xe(r,o,f,.6,.85,{bend:[0,(t()-.5)*.16,(t()-.5)*.4]})};for(let o=1;o<n.length;o++)n[o].forEach(f=>{let u=r.points[f*3+1];[...n[o-1]].sort((i,v)=>Math.abs(r.points[i*3+1]-u)-Math.abs(r.points[v*3+1]-u)).slice(0,t()<.55?2:1).forEach(i=>s(i,f)),o>1&&t()<.35&&s(n[o-2][Math.floor(t()*n[o-2].length)],f)}),n[o-1].filter(f=>!w.has(f)).forEach(f=>s(f,n[o][Math.floor(t()*n[o].length)]));return r.meta={out:lt(r,!0),roots:n[0]},r}function Ho(e,t){let r=Le("mlp"),a=e>.6?[4,6,6,3]:[3,4,4,2],n=Math.max(...a),c=a.map((s,o)=>Array.from({length:s},(f,u)=>{let l=(u+.5)/s-.5,i=o===0?P.TEAL:o===a.length-1?P.AMBER:P.BLUE;return me(r,-.88+1.76*o/(a.length-1),-l*1.72*Math.sqrt(s/n),.38*Math.cos(Math.PI*l)-.18,o===a.length-1?2.8:2.4,2.9,i)}));for(let s=1;s<c.length;s++)c[s-1].forEach(o=>c[s].forEach(f=>{let u=_e(t),l=Math.min(1,Math.abs(u)/1.6);r.edges.push({a:o,b:f,width:.38+.28*l,bright:.05+.85*l*l,bend:[0,0,0],tint:u>0?P.BLUE:P.AMBER,amount:u>0?.3:.65,weight:Math.abs(u)})}));let w=lt(r,!0).map(s=>s.sort((o,f)=>r.edges[f.edge].weight-r.edges[o.edge].weight).slice(0,2));return r.meta={out:w,inputs:c[0],outputs:c[c.length-1]},r}function Wo(e,t){let r=Le("attention"),a=e>.6?8:5,n=[],c=[[P.BLUE,0],[P.VIOLET,.8],[P.AMBER,-.8]],w=[];for(let f=0;f<a;f++)n.push(me(r,-.92+1.84*f/(a-1),-.58,.3*Math.sin(Math.PI*f/(a-1))-.1,2.9,3.2,P.SKY)),f&&xe(r,n[f-1],n[f],.4,.28);let s=[f=>[f,f-1-Math.floor(t()*Math.min(2,f))],f=>[f,Math.max(0,f-2-Math.floor(t()*(f-1)))],f=>[f,0]],o=e>.6?4:2;return c.forEach(([f,u],l)=>{w.push([]);for(let i=0;i<o;i++){let v=a-1-(i*2+l)%(a-1),[d,E]=s[l](Math.max(1,v)),y=.5+1.15*Math.abs(d-E)/(a-1);w[l].push({query:n[d],edge:xe(r,n[E],n[d],.55,.62+.35*t(),{bend:[0,y*Math.cos(u),y*Math.sin(u)*.9],tint:f,amount:.9})})}}),r.meta={arcs:w,row:n},r}function jo(e,t){let r=Le("flock"),a=e>.6?48:16;for(let n=0;n<a;n++){let c=n/(a-1)-.5;me(r,c*1.5+_e(t)*.08,Math.sin(c*4)*.3+_e(t)*.18,_e(t)*.45,1.6+t()*.5,2.5,t()<.3?P.BLUE:P.SKY)}return r.meta={birds:a},r}function Yo(){let e=(1+Math.sqrt(5))/2,t=[];[-1,1].forEach(n=>[-1,1].forEach(c=>{t.push([0,n,c*e],[n,c*e,0],[c*e,0,n])}));let r=1/Math.hypot(1,e),a=[];return t.forEach((n,c)=>t.forEach((w,s)=>{c<s&&Math.abs(Math.hypot(n[0]-w[0],n[1]-w[1],n[2]-w[2])-2)<1e-6&&a.push([c,s])})),{corners:t.map(n=>n.map(c=>c*r)),edges:a}}function $o(e){let t=Le("align"),{corners:r,edges:a}=Yo(),n=e>.6?.82:.78;t.iso=!0,r.forEach(([w,s,o])=>me(t,w*n,s*n,o*n,1.4,.9,P.SILVER)),r.forEach(([w,s,o])=>me(t,w*n,s*n,o*n,2.2,2.8,P.VIOLET)),a.forEach(([w,s])=>xe(t,w,s,.36,.2)),a.forEach(([w,s])=>xe(t,12+w,12+s,.55,.72,{tint:P.BLUE,amount:.35}));let c=r.map((w,s)=>xe(t,12+s,s,.32,.4,{tint:P.AMBER,amount:.8}));return t.meta={learned:12,threads:c,base:t.points.slice(36,72)},t}var Ko={field:Oo,tree:zo,bayes:Xo,dag:qo,mlp:Ho,attention:Wo,flock:jo,align:$o};function ut(e,t){return Ko[e](t,Ve(1+Oe.indexOf(e)*7919+Math.round(t*100)))}function ft(e,t,r){let{edges:a,meta:n}=e,c=0,w=0,s=(i,v)=>i+v/r*(.55+.9*t.random()),o=i=>i[Math.floor(t.random()*i.length)],f=(i,v)=>v?a[i].a:a[i].b;function u(i,v,d){let E=0;for(let T=0;T<i.length;T++)i[T].edge!==v&&!(d&&d.has(i[T].to))&&(E+=1);let y=Math.floor(t.random()*E);for(let T=0;T<i.length;T++)if(i[T].edge!==v&&!(d&&d.has(i[T].to))&&y--===0)return i[T];return null}function l(i,v,d){for(let E=0;E<i.length;E++)(d>=1||t.random()<d)&&t.signal(i[E].edge,!1,v)}switch(e.kind){case"field":return{update(i){if(i>=c){c=s(i,420);let v=u(o(n.out),-1,null);v&&t.signal(v.edge,v.reverse,.9)}},arrive(i,v){let d=f(i,v),E=t.random()<.55?u(n.out[d],i,null):null;t.glow(d,.55),E&&t.signal(E.edge,E.reverse,.85)}};case"tree":{let i=new Set(n.pv);return{update(v){v>=c&&(c=s(v,2300),t.signal(u(n.out[0],-1,n.pruned).edge,!1,.75)),v>=w&&(w=s(v,3800),t.signal(n.pv[0],!1,1.35))},arrive(v){let d=a[v].b;if(t.glow(d,i.has(v)?1:.6),i.has(v)){let y=n.pv[n.pv.indexOf(v)+1];y!==void 0&&t.signal(y,!1,1.35);return}let E=u(n.out[d],-1,n.pruned);if(E){t.signal(E.edge,!1,.75);let y=t.random()<.3?u(n.out[d],E.edge,n.pruned):null;y&&t.signal(y.edge,!1,.6)}}}}case"bayes":{let i=new Map(n.leaves.map(d=>[d.edge,d])),v=new Set(n.spokes);return{update(d){d>=c&&(c=s(d,380),t.signal(o(n.leaves).edge,!0,.75)),d>=w&&(w=s(d,4200),t.signal(n.priorEdge,!1,1.1))},arrive(d){let E=i.get(d);E?(t.glow(E.feature,.5),t.signal(E.spoke,!0,.95)):(v.has(d)||d===n.priorEdge)&&t.glow(n.hub,.8)}}}case"dag":return{update(i){if(i>=c){c=s(i,2300);let v=o(n.roots);t.glow(v,.8),l(n.out[v],1,1)}},arrive(i){let v=a[i].b;t.glow(v,.85),t.random()<.85&&l(n.out[v],.9,.75)}};case"mlp":{let i=new Int32Array(e.radius.length),v=0;return{update(d){if(d>=c){c=s(d,2600),v+=1;for(let E=0;E<n.inputs.length;E++)t.glow(n.inputs[E],.7),l(n.out[n.inputs[E]],.9,1)}},arrive(d){let E=a[d].b;t.glow(E,.9),i[E]!==v&&(i[E]=v,l(n.out[E],.9,1))}}}case"attention":{let i=0;return{update(v){v>=c&&(c=s(v,560),i=(i+1)%n.arcs.length,t.signal(o(n.arcs[i]).edge,!1,1))},arrive(v){t.glow(a[v].b,.85)}}}case"align":return{update(i){i>=c&&(c=s(i,950),t.signal(o(n.threads),!1,.8)),i>=w&&(w=s(i,1500),t.signal(30+Math.floor(t.random()*30),t.random()<.5,.6))},arrive(i,v){t.glow(f(i,v),.5)}};default:return{update(){},arrive(){}}}}var Re=.016666666666666666,Eo=.55,ht=.34,wo=.55,yo=.26;function dt(e,t){let r=e.length/3,a=new Float32Array(r*3),n=new Float32Array(r*3),c=new Float32Array(r*3),w=.8,s=0,o=0;for(let u=0;u<r;u++)a[u*3]=e[u*3]*t,a[u*3+1]=e[u*3+1],a[u*3+2]=e[u*3+2]*w,n[u*3]=.24*Math.cos(u*2.4),n[u*3+1]=.08*Math.sin(u*1.7),n[u*3+2]=.12*Math.sin(u*2.4);function f(){let u=.55*t*Math.sin(o/7.3),l=.32*Math.sin(o/5.1+1),i=.45*w*Math.sin(o/6.3+2);for(let v=0;v<r;v++){let d=v*3,E=0,y=0,T=0,D=0,B=0,J=0,S=0,q=0,ee=0,ne=0;for(let b=0;b<r;b++)if(b!==v){let j=b*3,O=a[j]-a[d],W=a[j+1]-a[d+1],$=a[j+2]-a[d+2],se=O*O+W*W+$*$;if(se<Eo*Eo&&(ne+=1,D+=O,B+=W,J+=$,S+=n[j],q+=n[j+1],ee+=n[j+2],se<ht*ht)){let K=(ht-Math.sqrt(se))/(ht*Math.max(se,1e-4)**.5);E-=O*K*2.2,y-=W*K*2.2,T-=$*K*2.2}}ne&&(E+=D/ne*.16+(S/ne-n[d])*1.4,y+=B/ne*.16+(q/ne-n[d+1])*1.4,T+=J/ne*.16+(ee/ne-n[d+2])*1.4),E+=(u-a[d])*.13-Math.sign(a[d])*Math.max(0,Math.abs(a[d])-t*.95)*4,y+=(l-a[d+1])*.13-Math.sign(a[d+1])*Math.max(0,Math.abs(a[d+1])-.9)*4,T+=(i-a[d+2])*.13-Math.sign(a[d+2])*Math.max(0,Math.abs(a[d+2])-w)*4,c[d]=E,c[d+1]=y,c[d+2]=T}for(let v=0;v<r;v++){let d=v*3,E=n[d]+c[d]*Re,y=n[d+1]+c[d+1]*Re,T=n[d+2]+c[d+2]*Re,D=Math.hypot(E,y,T),B=D>wo?wo/D:D<yo?yo/Math.max(D,1e-4):1;E*=B,y*=B,T*=B,n[d]=E,n[d+1]=y,n[d+2]=T,a[d]+=E*Re,a[d+1]+=y*Re,a[d+2]+=T*Re}o+=Re}return{count:r,advance(u){for(s=Math.min(s+u,1);s>=Re;s-=Re)f()},point(u,l,i){l[i]=a[u*3]/t,l[i+1]=a[u*3+1],l[i+2]=a[u*3+2]/w}}}var Ao=8;function pt(e){return{nodes:new Float32Array(e.nodes*12),edgeAlpha:new Float32Array(e.edges),links:new Float32Array(e.links*4),linkCount:0,signals:new Float32Array(e.signals*4),signalCount:0,viewProj:new Float32Array(16),turn:new Float32Array(Ao*9),span:new Float32Array(Ao*3),width:1,height:1,focal:1e3,focus:1e3,aperture:10,time:0,linkTint:new Float32Array([1,1,1]),dust:{count:0,min:new Float32Array(3),size:new Float32Array([1,1,1]),color:new Float32Array(3)},shock:new Float32Array(4),flare:{center:new Float32Array(3),size:1,spread:1,intensity:0,color:new Float32Array(3)},ring:{center:new Float32Array(3),size:1,spread:1,intensity:0,color:new Float32Array(3)},composite:{bloom:0,exposure:1,light:0,paper:new Float32Array(3),fade:new Float32Array(4),pool:new Float32Array(4),poolColor:new Float32Array(3),wave:new Float32Array([0,0,.1]),grain:0,seed:0,vignette:0,text:new Float32Array(24),texts:0}}}function Ye(e,t,r,a,n,c,w){let s=Math.cos(r),o=Math.sin(r),f=Math.cos(a),u=Math.sin(a),l=e.turn,i=t*9;l[i]=s,l[i+1]=u*o,l[i+2]=-f*o,l[i+3]=0,l[i+4]=f,l[i+5]=u,l[i+6]=o,l[i+7]=-u*s,l[i+8]=f*s,e.span[t*3]=n,e.span[t*3+1]=c,e.span[t*3+2]=w}function $e(e,t,r,a,n,c,w,s,o,f){let u=e.turn,l=t*9,i=r*e.span[t*3],v=a*e.span[t*3+1],d=n*e.span[t*3+2];o[f]=c+u[l]*i+u[l+3]*v+u[l+6]*d,o[f+1]=w+u[l+1]*i+u[l+4]*v+u[l+7]*d,o[f+2]=s+u[l+2]*i+u[l+5]*v+u[l+8]*d}function vt(e){return .62*(.2+.8*(.5+.5*Math.cos(e*2*Math.PI/17)))}function mt(e,t,r,a,n){let c=Math.cos(a),w=Math.sin(a),s=.36*e+.86*t+.36*r;n[0]=e*c+(.86*r-.36*t)*w+.36*s*(1-c)+a*.16,n[1]=t*c+(.36*e-.36*r)*w+.86*s*(1-c)-a*.1,n[2]=r*c+(.36*t-.86*e)*w+.36*s*(1-c)+a*.2}function xt(e,t,r,a,n,c,w,s,o){for(let f=0;f<a.length&&t<r;f++)for(let u=f+1;u<a.length&&t<r;u++){let l=a[f]*3,i=a[u]*3,v=Math.sqrt((n[l]-n[i])**2+(n[l+1]-n[i+1])**2+(n[l+2]-n[i+2])**2);v<c&&(e.links[t*4]=a[f],e.links[t*4+1]=a[u],e.links[t*4+2]=w*(1-v/c)*(o?Math.min(o[a[f]],o[a[u]]):1),e.links[t*4+3]=s,t+=1)}return t}function Et(e,t,r,a){let n=e.edges.length,c=new Float32Array(n*12);return e.edges.forEach((w,s)=>{let o=w.tint>=0?a.hues[w.tint]:a.hues[P.BLUE];c.set([t[w.a],t[w.b],w.width,w.bright],s*4),c.set([w.bend[0],w.bend[1],w.bend[2],r],(n+s)*4),c.set([o[0],o[1],o[2],w.tint>=0?Math.min(1,w.amount*a.tint):0],(n*2+s)*4)}),c}function wt(e){let t=new Int32Array(e),r=new Int32Array(e),a=new Array(e).fill(null),n=new Float64Array(e),c=new Float32Array(e),w=new Uint8Array(e),s=new Float32Array(e);return{send(o,f,u,l,i,v,d){for(let E=0;E<e;E++)if(!a[E])return a[E]=o,t[E]=f,r[E]=u,n[E]=v,c[E]=d,w[E]=l?1:0,s[E]=i,!0;return!1},advance(o,f,u,l,i){let v=0;for(let d=0;d<e;d++){let E=a[d];if(E){let y=(o-n[d])/c[d];if(y>=1)a[d]=null,E.arrive(r[d],w[d]===1,o);else{let T=u[t[d]],D=Math.min(1,y*8,(1-y)*5),B=v*4;T>.01&&(f.signals[B]=t[d],f.signals[B+1]=w[d]?1-y:y,f.signals[B+2]=s[d]*l*D*Math.min(1,T*1.6),f.signals[B+3]=w[d]?-i:i,v+=1)}}}f.signalCount=v},clear(o){for(let f=0;f<e;f++)(!o||a[f]===o)&&(a[f]=null)}}}function yt(e,t,r,a,n,c,w,s){let o=e.nodes,f=t*4;for(let u=0;u<t;u++){let l=u*4,i=u*3;o[l]=r[i],o[l+1]=r[i+1],o[l+2]=r[i+2],o[l+3]=n[u],o[f+l]=c[i]*s,o[f+l+1]=c[i+1]*s,o[f+l+2]=c[i+2]*s,o[f+l+3]=w[u],o[f*2+l]=r[i]-a[i],o[f*2+l+1]=r[i+1]-a[i+1],o[f*2+l+2]=r[i+2]-a[i+2],o[f*2+l+3]=0}}var G=176,gt=240,bt=3,At={nodes:G,edges:gt*bt,links:360,signals:72},Qo=1100,Ke=1e3,Nt=760,Gt=950,Tt=260,Jo=1500,Zo=500,en=.24,Qe=150,Mt=(e,t,r,a)=>{e[0]=t,e[1]=r,e[2]=a};function To(e){return e&&e.kind==="gl"&&Array.isArray(e.nodes)&&e.nodes.length===G*3&&Oe.includes(e.page)&&e.width>0&&e.height>0?e:null}function Mo(e,t){let{canvas:r,debug:a,still:n}=t,c=ot(r,t.software);if(!c)return null;let w=()=>st(c,At,{timing:a==="gpu",failed:Wt}),s;try{s=w()}catch{return Pe(c),null}let o=pt(At),f=wt(At.signals),u=Ve(7),l=t.dark?Ae.dark:Ae.light,i=!0,v=!1,d=!1,E=1,y=0,T=0,D=0,B=1,J=1,S={x:0,y:0,ax:1,ay:1,az:1,narrow:!1},q=0,ee=1e3/60,ne=0,b=new Float32Array(G*3),j=new Float32Array(G*3),O=new Float32Array(G),W=new Float32Array(G),$=new Float32Array(G),se=new Float32Array(G),K=new Float32Array(G*3),te=new Float32Array(G),Ee=new Float32Array(G*3),oe=new Float32Array(G*6),ce=new Int16Array(G).fill(-1),le=new Float32Array(G),we=new Float32Array(G),Se=new Uint8Array(G),Me=new Float32Array(G),ge=new Float32Array(G),pe=new Float32Array(G*3),M=new Float32Array(G).fill(1),V=new Float32Array(G*3),z=new Float32Array(G*3),m=new Float32Array(G*3),k=new Float32Array(G*3),g=new Float32Array(G),A=new Float32Array(3),R={x:0,y:0,vx:0,vy:0,tx:0,ty:0},H=null,re=null,X=t.intro&&!n?{time:0,speed:1,started:!1}:null;for(let p=0;p<G*6;p++)oe[p]=u();let ye={},Y=Array.from({length:bt},(p,x)=>({base:x*gt,count:0,shown:null,presence:new Float32Array(gt)})),N=null,ve=Bt(t.page),De=To(t.previous),qe=null,Ft=-1e9,Ot=0;De&&(q=De.clock+Math.min(6e4,Math.max(0,Date.now()-De.time)));function Fo(){for(let p=0;p<G;p++){let x=p*6,I=oe[x+2]<.12?90+220*oe[x+3]:-(130+640*oe[x+3]),U=(Ke-I)/Ke;Ee[p*3]=(oe[x]*1.12-.56)*y*U,Ee[p*3+1]=(.5-oe[x+1])*T*U,Ee[p*3+2]=I}}function ko(){let p=y<640;S.narrow=p,S.ax=p?y*.3:Math.min(400,Math.max(190,y*.205)),S.ay=D*(p?.18:.33),S.az=Math.min(S.ax*.72,210),S.x=(p?.66:.755)*y-y/2,S.y=T/2-D*(p?.74:.47),Fo()}function kt(p){p.count=p.shown.formation.edges.length,s&&!v&&s.setEdges(p.base,p.count,Et(p.shown.formation,p.shown.map,Y.indexOf(p),l))}function zt(p,x){let{formation:I}=p,U=I.iso?Math.min(S.ax,S.ay)*1.08:0,C=q/1e3,F=I.points,_=I.radius.length;if(Ye(o,x,n?-.16:.24*Math.sin(C*2*Math.PI/31)-.06,n?.06:.08*Math.sin(C*2*Math.PI/23+1),U||S.ax,U||S.ay,U||S.az),p.flock){for(let L=0;L<_;L++)p.flock.point(L,A,0),$e(o,x,A[0],A[1],A[2],S.x,S.y,0,p.world,L*3);return}let h=p.kind==="align"?vt(C):0;for(let L=0;L<_;L++)h&&L>=I.meta.learned?mt(F[L*3],F[L*3+1],F[L*3+2],h,A):(A[0]=F[L*3],A[1]=F[L*3+1],A[2]=F[L*3+2]),$e(o,x,A[0],A[1],A[2],S.x,S.y,0,p.world,L*3)}function Ze(p){let x=ye[p]||(ye[p]=ut(p,1)),I=x.radius.length,U=h=>h.presence.reduce((L,Q)=>L+Q,0),C=Y.find(h=>!h.shown)||Y.filter(h=>h.shown!==N).sort((h,L)=>U(h)-U(L))[0],F={kind:p,formation:x,map:new Int16Array(I),world:new Float32Array(I*3),behavior:null,flock:p==="flock"?dt(x.points,S.ax/S.ay):null},_=new Uint8Array(G);C.shown&&f.clear(C.shown.behavior),C.shown=F,C.presence.fill(0),N=F,qe=F.flock,zt(F,Y.indexOf(C)),ce.fill(-1);for(let h=0;h<I;h++){let L=0,Q=1/0;for(let Z=0;Z<G;Z++)if(!_[Z]){let ie=b[Z*3]-F.world[h*3],ue=b[Z*3+1]-F.world[h*3+1],de=b[Z*3+2]-F.world[h*3+2],ae=ie*ie+ue*ue+de*de*.5;ae<Q&&(Q=ae,L=Z)}_[L]=1,F.map[h]=L,ce[L]=h}for(let h=0;h<G;h++){let L=h*6;ce[h]>=0?(le[h]=x.radius[ce[h]],we[h]=x.bright[ce[h]],Se[h]=x.hue[ce[h]]):(le[h]=.9+1.1*oe[L+4],we[h]=.45+.5*oe[L+5],Se[h]=oe[L+4]<.15?P.VIOLET:oe[L+5]<.2?P.SKY:P.AMBIENT)}F.behavior=ft(x,{signal(h,L,Q){let Z=C.base+h;if(F===N&&o.edgeAlpha[Z]>.3*l.edge){let ie=F.map[x.edges[h].a]*3,ue=F.map[x.edges[h].b]*3,de=Math.sqrt((b[ie]-b[ue])**2+(b[ie+1]-b[ue+1])**2+(b[ie+2]-b[ue+2])**2);f.send(F.behavior,Z,h,L,Q,q,Math.min(1700,Math.max(280,de/en)))}},glow(h,L){let Q=F.map[h];te[Q]=Math.max(te[Q],L)},random:u},1),kt(C)}function Ue(p,x){return n?0:(ce[p]>=0?2.6:9)*Math.sin(q/(7e3+6e3*oe[p*6+x])*2*Math.PI+6.283*oe[p*6+(x+3)%6])}function _t(p,x){let I=!N||p!==N.kind,U=Math.max(ee,1);if(x&&!I){re={at:q};return}for(let C=0;C<G;C++){let F=C*3,_=x?Math.exp(-Ce((b[F]+y/2)/y)*Nt/Tt):1;g[C]=x?Ce((b[F]+y/2)/y)*Nt:0,Me[C]=$[C],ge[C]=se[C];for(let h=0;h<3;h++)V[F+h]=b[F+h]-Ue(C,h),z[F+h]=(b[F+h]-j[F+h])/U,pe[F+h]=K[F+h],m[F+h]=V[F+h]+z[F+h]*Tt*(1-_),k[F+h]=z[F+h]*_*Gt;M[C]=0}X=null,H={at:q,move:x?Gt:600,rewire:I},I&&Ze(p),x&&(re={at:q})}function Xt(p){let x=q-(H?H.at:0),I=re?(q-re.at)/Nt*y*1.08-y*.04:0,U=Math.exp(-p/280),C=Math.hypot(y,T),F=!1;qe&&qe.advance(n?0:p/1e3);for(let _=0;_<bt;_++)Y[_].shown&&zt(Y[_].shown,_);for(let _=0;_<G;_++){let h=_*3,L=ce[_],Q=L>=0?N.world:Ee,Z=L>=0?L*3:h,ie=1;if(j[h]=b[h],j[h+1]=b[h+1],j[h+2]=b[h+2],H&&M[_]<1){let de=x-g[_];if(de<0){let ae=Tt*(1-Math.exp(-x/Tt));b[h]=V[h]+z[h]*ae,b[h+1]=V[h+1]+z[h+1]*ae,b[h+2]=V[h+2]+z[h+2]*ae,ie=0,F=!0}else{let ae=Math.min(1,de/H.move),Fe=ae*ae,fe=Fe*ae,Be=2*fe-3*Fe+1,Ne=(fe-2*Fe+ae)*H.move/Gt,Ie=3*Fe-2*fe;b[h]=Be*m[h]+Ne*k[h]+Ie*Q[Z],b[h+1]=Be*m[h+1]+Ne*k[h+1]+Ie*Q[Z+1],b[h+2]=Be*m[h+2]+Ne*k[h+2]+Ie*Q[Z+2],M[_]=ae,ie=Ie,F=F||ae<1}}else b[h]=Q[Z],b[h+1]=Q[Z+1],b[h+2]=Q[Z+2];let ue=l.hues[Se[_]];if($[_]=Me[_]+(le[_]-Me[_])*ie,se[_]=ge[_]+(we[_]-ge[_])*ie,K[h]=pe[h]+(ue[0]-pe[h])*ie,K[h+1]=pe[h+1]+(ue[1]-pe[h+1])*ie,K[h+2]=pe[h+2]+(ue[2]-pe[h+2])*ie,b[h]+=Ue(_,0),b[h+1]+=Ue(_,1),b[h+2]+=Ue(_,2),re&&(te[_]=Math.max(te[_],.85*Math.exp(-(((b[h]+y/2-I)/70)**2)))),te[_]*=U,O[_]=$[_]*1.15,W[_]=se[_]*l.node*(1+1.6*te[_]),X){let de=b[h]-S.x,ae=b[h+1]-S.y,Fe=b[h+2]-60,fe=Ut(Ce((X.time-140-420*Math.sqrt(de*de+ae*ae+Fe*Fe)/C)/900)),Be=(1-fe)*1.4,Ne=(1-fe)*.7,Ie=Math.cos(Be)*fe,jt=Math.sin(Be)*fe;b[h]=S.x+de*Ie-ae*jt,b[h+1]=S.y+de*jt+ae*Ie,b[h+2]=60+Fe*fe*Math.cos(Ne)+de*fe*Math.sin(Ne)*.4,O[_]*=1+1.1*(1-fe),W[_]*=(1+1.6*(1-fe))*je(0,.06,fe),M[_]=fe}}if(H&&!F&&(H=null),re&&I>y*1.25&&(re=null),qe&&!n){q>Ft+3200&&(Ft=q,Ot=N.map[Math.floor(u()*N.map.length)]);let _=(q-Ft)*.17,h=Ot*3;for(let L=0;L<N.map.length;L++){let Q=N.map[L]*3,Z=Math.sqrt((b[Q]-b[h])**2+(b[Q+1]-b[h+1])**2+(b[Q+2]-b[h+2])**2);te[N.map[L]]=Math.max(te[N.map[L]],_<420?.7*Math.exp(-(((_-Z)/24)**2)):0)}}return I}function _o(p,x){let I=n?1:1-Math.exp(-p/90),U=H&&H.rewire;for(let C=0;C<bt;C++){let F=Y[C],_=F.shown,h=0;for(let L=0;L<gt;L++)if(_&&L<F.count){let Q=_.formation.edges[L],Z=_.map[Q.a],ie=_.map[Q.b],ue=0;_===N?ue=U||X?Math.min(M[Z],M[ie])**1.5:1:re&&(ue=1-je(-30,90,x-(b[Z*3]+b[ie*3])/2-y/2)),F.presence[L]+=(ue-F.presence[L])*I,h+=F.presence[L],o.edgeAlpha[F.base+L]=F.presence[L]*l.edge}else o.edgeAlpha[F.base+L]=0;_&&_!==N&&h<.01&&(f.clear(_.behavior),F.shown=null,F.count=0)}}function Lo(){let p=o.links,x=At.links,I=H&&H.rewire||X,U=0;for(let C=0;C<G&&U<x;C++)if(ce[C]<0)for(let F=C+1;F<G&&U<x;F++){let _=b[C*3]-b[F*3];if(ce[F]<0&&_<Qe&&_>-Qe){let h=b[C*3+1]-b[F*3+1],L=b[C*3+2]-b[F*3+2],Q=_*_+h*h+L*L;if(Q<Qe*Qe){let Z=1-Math.sqrt(Q)/Qe;p[U*4]=C,p[U*4+1]=F,p[U*4+2]=.4*Z*Z*(I?Math.min(M[C],M[F]):1),p[U*4+3]=.45,U+=1}}}o.linkCount=qe?xt(o,U,x,N.map,b,S.ay*.4,.95,.5,I?M:null):U}function Io(){let p=Y.find(I=>I.shown===N),x=0;if(p){let I=Math.max(1,Math.floor(p.count/7));for(let U=0;U<p.count&&x<7;U+=I)o.signals[x*4]=p.base+U,o.signals[x*4+1]=.55,o.signals[x*4+2]=l.signal*.8,o.signals[x*4+3]=14,x+=1}o.signalCount=x}function Po(p){let x=o.composite,I=X?Math.sin(Math.PI*Ce(X.time/700))*.85:0,U=X?Ut(Ce((X.time-120)/1100)):0,C=U>0&&U<1,F=Math.hypot(y,T),_=l.light?.08:1;o.time=q/1e3,o.width=y,o.height=T,o.focal=Ke,o.focus=Ke,o.aperture=10,o.linkTint.fill(l.link),o.dust.count=Qo,Mt(o.dust.min,-y*.8,-T*.8,-950),Mt(o.dust.size,y*1.6,T*1.6,1310),ct(o.viewProj,y,T,R.x,R.y,Ke);for(let h=0;h<3;h++)o.dust.color[h]=l.hues[P.AMBIENT][h]*l.dust,o.flare.color[h]=l.flare[h]*_,o.ring.color[h]=l.hues[P.VIOLET][h]*(l.light?.5:1),x.poolColor[h]=l.pool[h],x.paper[h]=l.paper[h];x.bloom=l.bloom,x.exposure=l.exposure*(S.narrow?.62:1),x.light=l.light,x.fade[0]=S.narrow?.2:.42,x.fade[1]=.8,x.fade[2]=S.narrow?.3:.16,x.fade[3]=1,x.pool[0]=(S.x+y/2)/y,x.pool[1]=(S.y+T/2)/T,x.pool[2]=.55,x.pool[3]=l.poolStrength*(1+3*I),x.wave[0]=p/y,x.wave[1]=re?l.wave*(1-je(.75,1.2,p/y)):0,x.wave[2]=.08,x.grain=l.grain,x.seed=n?0:q*.0613%97,x.vignette=l.vignette,Mt(o.flare.center,S.x,S.y,60),Mt(o.ring.center,S.x,S.y,60),o.flare.size=3+7*I,o.flare.spread=30+190*I,o.flare.intensity=14*I,o.ring.size=U*F*.55,o.ring.spread=2+3.5*(1-U),o.ring.intensity=C?2.2*(1-U)**1.6:0,o.shock[0]=S.x,o.shock[1]=S.y,o.shock[2]=U*F*.55,o.shock[3]=C?1-U:0,yt(o,G,b,j,O,K,W,s.hdr)}function qt(p){if(!y||v)return;let x=Xt(p);_o(p,x),Lo(),n?Io():(N&&!X&&(!re||x>S.x+y/2)&&N.behavior.update(q),f.advance(q,o,o.edgeAlpha,l.signal*(X?je(1100,1400,X.time):1),16)),Po(x),s.render(o,J)&&(d||(d=!0,e({type:"ready"})),X&&X.time>Jo&&(X=null))}let Lt=0;function It(){n&&y&&!v&&(qt(0),!d&&!Lt&&(Lt=setTimeout(()=>{Lt=0,It()},40)))}function Co(){let p=new Float32Array(G*3);for(let x=0;x<G;x++)for(let I=0;I<3;I++)p[x*3+I]=b[x*3+I]-Ue(x,I);e({type:"state",kind:"gl",time:Date.now(),clock:q,width:y,height:T,page:ve,nodes:p})}function et(){M.fill(1),Me.set(le),ge.set(we);for(let p=0;p<G;p++)pe.set(l.hues[Se[p]],p*3);H=null,Xt(0),j.set(b)}function Ht(p){for(let x=0;x<G*3;x+=3)b[x]=p.nodes[x]*y/p.width,b[x+1]=p.nodes[x+1]*T/p.height,b[x+2]=p.nodes[x+2];Ze(p.page),V.set(b),et();for(let x=0;x<G;x++)for(let I=0;I<3;I++)b[x*3+I]=V[x*3+I]+Ue(x,I);j.set(b),_t(ve,p.page!==ve)}function Do(p){let x=!y,I=Math.abs(p.width-y)>1||Math.abs(p.height-T)>1;y=p.width,T=p.height,D=Math.min(T,p.shown||T),B=p.ratio,J=it(y,T,B),r.width=Math.round(y*J),r.height=Math.round(T*J),s&&!v&&s.resize(r.width,r.height,E),ko(),x&&De?(Ht(De),De=null):x?(b.set(Ee),j.set(b),Ze(ve),et()):I&&!n?_t(ve,!1):I&&et()}function Uo(p,x){if(!s||!s.ready())return;X&&!X.started&&(X.started=!0,e({type:"intro",at:performance.timeOrigin+p})),X&&(X.time+=x*X.speed),q+=x,ee=x;let I=3.2,U=x/1e3,C=R.tx*22+9*Math.sin(q/23e3*2*Math.PI),F=-R.ty*12+5*Math.sin(q/17e3*2*Math.PI+.7);R.vx+=((C-R.x)*I*I-2*I*R.vx)*U,R.vy+=((F-R.y)*I*I-2*I*R.vy)*U,R.x+=R.vx*U,R.y+=R.vy*U,qt(x),q-ne>Zo&&(ne=q,Co())}function Wt(p){s=null,c.isContextLost()||(v=!0,Pe(c),console.error(p),e({type:"canvas"}))}return r.addEventListener("webglcontextlost",p=>{p.preventDefault(),v=!0,s=null}),r.addEventListener("webglcontextrestored",()=>{try{s=w(),v=!1,s.resize(r.width,r.height,E),Y.forEach(p=>p.shown&&kt(p)),t.wake(),It()}catch(p){Wt(p)}}),{running:()=>!n&&i&&!!y&&!v,draw:Uo,quality(p){E=p,s&&!v&&y&&s.resize(r.width,r.height,E)},receive(p){switch(p.type){case"resize":p.width>=1&&p.height>=1&&Do(p);break;case"visible":i=p.visible;break;case"theme":l=p.dark?Ae.dark:Ae.light,Y.forEach(x=>x.shown&&kt(x));break;case"page":ve=Bt(p.address),y&&n?(Ze(ve),et()):y&&_t(ve,!0);break;case"skip":X&&(X.speed=8);break;case"carry":{let x=To(p.previous);x&&y&&!n&&Ht(x);break}case"pointer":R.tx=Math.max(-1,Math.min(1,p.x)),R.ty=Math.max(-1,Math.min(1,p.y));return;case"text":o.composite.texts=Math.min(6,p.boxes.length/4),o.composite.text.fill(0),o.composite.text.set(p.boxes.slice(0,24));break;case"lose":{let x=a&&c.getExtension("WEBGL_lose_context");x&&(x.loseContext(),setTimeout(()=>x.restoreContext(),400));break}default:}It()},gpuTimes(p){s&&s.readTimes&&s.readTimes(p)},renderer:a?He(c):null}}var he=7,go=26,ze=80,Te=he*go,Rt=he*ze,Je={nodes:Te+he,edges:Rt+he,links:160,signals:56},tn=420,Vt=900,on=.11;function bo(e,t){let{canvas:r,still:a,debug:n}=t,c=ot(r,t.software);if(!c)return null;let w=()=>st(c,Je,{timing:n==="gpu",failed:z}),s;try{s=w()}catch{return Pe(c),null}let o=pt(Je),f=wt(Je.signals),u=Ve(11),l=Je.nodes,i=new Float32Array(l*3),v=new Float32Array(l*3),d=new Float32Array(l),E=new Float32Array(l),y=new Float32Array(l*3),T=new Float32Array(l),D=new Float32Array(3),B=new Float32Array(he).fill(1),J={x:0,y:0,tx:0,ty:0},S=t.dark?Ae.dark:Ae.light,q=!0,ee=!1,ne=!1,b=1,j=0,O=0,W=1,$=[],se=!0,K=-1,te=0,Ee=0,oe=Oe.slice(1).map((m,k)=>{let g=ut(m,.4),A={kind:m,formation:g,k,map:new Int16Array(g.radius.length),flock:null,behavior:null};return A.map.forEach((R,H)=>{A.map[H]=k*go+H}),A.behavior=ft(g,{signal(R,H,re){let X=k*ze+R,ye=A.map[g.edges[R].a]*3,Y=A.map[g.edges[R].b]*3,N=Math.sqrt((i[ye]-i[Y])**2+(i[ye+1]-i[Y+1])**2+(i[ye+2]-i[Y+2])**2);f.send(A.behavior,X,R,H,re,te,Math.min(1600,Math.max(300,N/on)))},glow(R,H){T[A.map[R]]=Math.max(T[A.map[R]],H)},random:u},.55),A}),ce={arrive(m){T[Te+m+1]=1,m+1<he-1&&le(m+1)}};function le(m){let k=(Te+m)*3,g=k+3,A=Math.sqrt((i[k]-i[g])**2+(i[k+1]-i[g+1])**2);f.send(ce,Rt+m,m,!1,1,te,Math.max(400,A/.09))}function we(){if(!s||ee||!$.length)return;oe.forEach(g=>s.setEdges(g.k*ze,g.formation.edges.length,Et(g.formation,g.map,g.k,S)));let m=new Float32Array((he-1)*12),k=he-1;for(let g=0;g<k;g++){let A=g%2?1:-1;m.set([Te+g,Te+g+1,.75,.55],g*4),m.set([se?0:A*22,se?A*18:0,0,7],(k+g)*4),m.set([0,0,0,0],(k*2+g)*4)}s.setEdges(Rt,k,m)}function Se(m){let k=$[m.k],{formation:g}=m,A=te/1e3,R=1+.07*(B[m.k]-1),H=k.ax*R,re=k.ay*R,X=g.iso?Math.min(H,re):0,ye=g.radius.length;Ye(o,m.k,a?-.35:.42*Math.sin(A*2*Math.PI/(19+2*m.k)+m.k)-.1,a?.12:.12*Math.sin(A*2*Math.PI/(15+m.k)+2*m.k),X||H,X||re,X||Math.min(H,re)*.75);let Y=m.kind==="align"?vt(A):0;for(let N=0;N<ye;N++)m.flock?m.flock.point(N,D,0):Y&&N>=g.meta.learned?mt(g.points[N*3],g.points[N*3+1],g.points[N*3+2],Y,D):(D[0]=g.points[N*3],D[1]=g.points[N*3+1],D[2]=g.points[N*3+2]),$e(o,m.k,D[0],D[1],D[2],k.x,k.y,0,i,m.map[N]*3)}function Me(m){if(!$.length||ee)return;let k=a?1:1-Math.exp(-m/140),g=Math.exp(-m/300);v.set(i),Ye(o,7,0,0,1,1,1);for(let A=0;A<he;A++){let R=oe[A],H=K<0?1:K===A?1.75:.62,re=R.formation.radius.length;B[A]+=(H-B[A])*k,R.flock&&R.flock.advance(a?0:m/1e3),Se(R);for(let Y=0;Y<re;Y++){let N=R.map[Y],ve=S.hues[R.formation.hue[Y]];T[N]*=g,d[N]=R.formation.radius[Y]*.72*(1+.1*(B[A]-1)),E[N]=R.formation.bright[Y]*S.node*B[A]*(1+1.5*T[N]),y[N*3]=ve[0],y[N*3+1]=ve[1],y[N*3+2]=ve[2]}for(let Y=0;Y<ze;Y++)o.edgeAlpha[A*ze+Y]=Y<R.formation.edges.length?S.edge*Math.min(1.5,B[A]):0;let X=(Te+A)*3,ye=S.hues[K>=0&&A<=K?P.AMBER:P.AMBIENT];i[X]=$[A].x,i[X+1]=$[A].y,i[X+2]=0,d[Te+A]=2.2,E[Te+A]=S.node*1.6*T[Te+A],T[Te+A]*=g,y.set(ye,X)}for(let A=0;A<he-1;A++)o.edgeAlpha[Rt+A]=S.edge*(K>=0&&A<K?1.5:.85);if(o.linkCount=xt(o,0,Je.links,oe[5].map,i,$[5].ay*.75,1.1*Math.min(1.5,B[5]),.45,null),a){let A=0;for(let R=0;R<he;R++){let H=oe[R].formation.edges.length;H&&(o.signals[A*4]=R*ze+Math.floor(H/2),o.signals[A*4+1]=.5,o.signals[A*4+2]=S.signal*.7*B[R],o.signals[A*4+3]=8,A+=1)}o.signalCount=A}else{for(let A=0;A<he;A++)oe[A].behavior.update(te);te>Ee&&(Ee=te+5600,le(0)),f.advance(te,o,o.edgeAlpha,S.signal,9)}ge(),yt(o,l,i,v,d,y,E,s.hdr),s.render(o,W)&&(ne||(ne=!0,e({view:"map",type:"ready"})))}function ge(){let m=o.composite,k=K>=0?$[K]:null;o.time=te/1e3,o.width=j,o.height=O,o.focal=Vt,o.focus=Vt,o.aperture=5,o.linkTint.fill(S.link),o.dust.count=tn,o.dust.min[0]=-j*.75,o.dust.min[1]=-O*.75,o.dust.min[2]=-520,o.dust.size[0]=j*1.5,o.dust.size[1]=O*1.5,o.dust.size[2]=780,ct(o.viewProj,j,O,J.x,J.y,Vt);for(let g=0;g<3;g++)o.dust.color[g]=S.hues[P.AMBIENT][g]*S.dust*.8,m.poolColor[g]=S.pool[g],m.paper[g]=S.paper[g];m.bloom=S.bloom,m.exposure=S.exposure,m.light=S.light,m.fade[3]=0,m.pool[0]=k?(k.x+j/2)/j:.5,m.pool[1]=k?(k.y+O/2)/O:.5,m.pool[2]=k?.45:.9,m.pool[3]=S.poolStrength*(k?1.2:.7),m.wave[1]=0,m.grain=S.grain*.8,m.seed=a?0:te*.0613%97,m.vignette=S.vignette*.6,o.flare.intensity=0,o.ring.intensity=0,o.shock[3]=0}function pe(m){$=m.map(([k,g,A,R])=>({x:k+A/2-j/2,y:O/2-(g+R/2),ax:A/2*.86,ay:R/2*.86})),se=m.length>1&&Math.abs(m[1][1]-m[0][1])<m[0][3]/2,oe.forEach(k=>{k.kind==="flock"&&(k.flock=dt(k.formation.points,$[k.k].ax/$[k.k].ay))}),we()}let M=0;function V(){a&&$.length&&!ee&&(Me(0),!ne&&!M&&(M=setTimeout(()=>{M=0,V()},40)))}function z(m){s=null,c.isContextLost()||(ee=!0,Pe(c),console.error(m),e({view:"map",type:"fail"}))}return r.addEventListener("webglcontextlost",m=>{m.preventDefault(),ee=!0,s=null}),r.addEventListener("webglcontextrestored",()=>{try{s=w(),ee=!1,s.resize(r.width,r.height,b),we(),t.wake(),V()}catch(m){z(m)}}),{running:()=>!a&&q&&$.length>0&&!ee,draw(m,k){if(!s||!s.ready())return;te+=k;let g=Math.min(1,k/220);J.x+=(J.tx*12-J.x)*g,J.y+=(-J.ty*7-J.y)*g,Me(k)},quality(m){b=m,s&&!ee&&j&&s.resize(r.width,r.height,b)},receive(m){switch(m.type){case"resize":m.width>=1&&m.height>=1&&m.slots&&m.slots.length===he&&(j=m.width,O=m.height,W=it(j,O,m.ratio),r.width=Math.round(j*W),r.height=Math.round(O*W),s&&!ee&&s.resize(r.width,r.height,b),pe(m.slots));break;case"visible":q=m.visible;break;case"theme":S=m.dark?Ae.dark:Ae.light,we();break;case"focus":K=m.index>=0&&m.index<he?m.index:-1;break;case"pointer":J.tx=Math.max(-1,Math.min(1,m.x)),J.ty=Math.max(-1,Math.min(1,m.y));return;case"park":q=!1,ne=!1,f.clear(),s&&!ee&&s.release();return;case"lose":{let k=n&&c.getExtension("WEBGL_lose_context");k&&(k.loseContext(),setTimeout(()=>k.restoreContext(),400));return}default:}V()},gpuTimes(m){s&&s.readTimes&&s.readTimes(m)},renderer:n?He(c):null}}var St=[1,.8,.66,.5],Xe=90,nn=30;function Ro({debug:e=!1}={}){let t=[],r=typeof requestAnimationFrame=="function"?v=>requestAnimationFrame(v):v=>setTimeout(()=>v(performance.now()),16.666666666666668),a=new Float32Array(Xe),n=0,c=0,w=0,s=0,o=0,f=0,u=e?{intervals:new Float32Array(8192),work:new Float32Array(8192),count:0,late:[]}:null;function l(v){if(++f<nn||(a[s++]=v,s<Xe))return;let d=1/0,E=0;for(let T=0;T<Xe;T++)d=Math.min(d,a[T]);for(let T=0;T<Xe;T++)E+=a[T]>d*1.6?1:0;s=0,o=E<Xe/50?o+1:0;let y=E>Xe/8?Math.min(St.length-1,w+1):o>=3?Math.max(0,w-1):w;if(y!==w){w=y,o=0,f=0;for(let T=0;T<t.length;T++)t[T].quality(St[w])}}function i(v){let d=!1;n=0;for(let T=0;T<t.length;T++)d=d||t[T].running();if(!d){c=0,f=0;return}if(n=r(i),c&&v-c<9.2)return;let E=c?v-c:0,y=u?performance.now():0;c=v,E&&l(E);for(let T=0;T<t.length;T++)t[T].running()&&t[T].draw(v,Math.min(E||1e3/60,100));u&&E&&(u.intervals[u.count%8192]=E,u.work[u.count%8192]=performance.now()-y,u.count+=1,E>25&&u.late.length<256&&u.late.push(Math.round(performance.timeOrigin+v),Math.round(E)))}return{add(v){t.push(v),v.quality(St[w])},remove(v){let d=t.indexOf(v);d>=0&&t.splice(d,1)},wake(){n||(n=r(i))},stats(){if(!u)return null;let v=Math.min(u.count,8192),d={intervals:u.intervals.slice(0,v),work:u.work.slice(0,v),late:u.late,scale:St[w]};return u.count=0,u.late=[],d}}}var rn=typeof WorkerGlobalScope<"u"?self.location.href:(document.currentScript||{}).src;function an(e){let t=new URL("hero-2d.js",rn).href;if(typeof importScripts=="function")importScripts(t),e(self.IntroAIHero2D);else{let r=document.createElement("script");r.src=t,r.onload=()=>e(window.IntroAIHero2D),document.head.append(r)}}function So(e){let t=null,r=!1,a=null,n=null,c=null,w=()=>(t=t||Ro({debug:r}),t),s=()=>w().wake();function o(l){if(l.type==="init")if(r=l.debug,a&&w().remove(a),a=l.flat?null:Mo(e,{...l,wake:s}),a)w().add(a);else if(!l.flat&&!l.canvas.getContext("2d"))e({type:"canvas"});else{let i=[l];n=v=>i.push(v),an(v=>{n=v(e),i.forEach(n)})}else n?n(l):a&&(a.receive(l),s())}function f(l){l.type==="init"?(r=l.debug,c=bo(e,{...l,wake:s}),c?w().add(c):e({view:"map",type:"fail"})):c&&(c.receive(l),s())}function u(){let l=[],i=[];a&&a.gpuTimes(l),c&&c.gpuTimes(i),e({view:"stats",type:"stats",...t?t.stats():{},gpu:l,mapGpu:i,renderer:a?a.renderer:c?c.renderer:n?"2d":null})}return function(i){i.type==="stats"?r&&u():i.view==="map"?f(i):o(i)}}if(typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope){let e=So(t=>self.postMessage(t));self.onmessage=t=>e(t.data)}else window.IntroAIHeroRender=So;})();
