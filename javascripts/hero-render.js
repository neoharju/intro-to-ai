(()=>{var Se=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,Oe=`${Se}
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
`,$t=`${Se}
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
`,Kt=`${Oe}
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
`,Qt=$t,Jt=`${Oe}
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
`,Zt=$t,eo=`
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
`,to=`${Se}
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
`,oo=`
float stripHalf(float width, float d, out float thin) {
  float w = width * uFocal / d;
  float c = 0.45 * coc(d);
  float shown = max(sqrt(w * w + c * c) * uScale, 0.5);
  thin = w * uScale / shown;
  return shown;
}
`,no=`${Oe}${eo}${oo}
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
`,ro=to,ao=`${Oe}${oo}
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
`,io=to,so=`${Oe}${eo}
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
`,co=`${Se}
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
`,lo=`${Oe}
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
`,uo=`${Se}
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
`,rt=`${Se}
out vec2 vUv;

void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`,fo=`${Se}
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
`,ho=`${Se}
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
`,po=`${Se}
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
`;function We(e){let t=String(e.getParameter(e.RENDERER)),r=t.startsWith("WebKit")&&e.getExtension("WEBGL_debug_renderer_info");return r?String(e.getParameter(r.UNMASKED_RENDERER_WEBGL)):t}var vo=e=>/swiftshader|llvmpipe|softpipe|basic render|software/i.test(We(e));function De(e){let t=e.getExtension("WEBGL_lose_context");t&&t.loseContext()}function at(e,t){let r=null;try{r=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1,powerPreference:"low-power",failIfMajorPerformanceCaveat:!t})}catch{return null}return r&&!t&&vo(r)?(De(r),null):r}function mo(e,t,r){let a=e.createShader(t);return e.shaderSource(a,r),e.compileShader(a),a}function xo(e,t,r,a){let n=e.createProgram(),u=mo(e,e.VERTEX_SHADER,t),f=mo(e,e.FRAGMENT_SHADER,r),o={program:n,uniforms:null,ready:s};e.attachShader(n,u),e.attachShader(n,f),e.linkProgram(n);function s(){if(o.uniforms)return!0;if(a&&!e.getProgramParameter(n,a.COMPLETION_STATUS_KHR))return!1;if(!e.getProgramParameter(n,e.LINK_STATUS)){if(e.isContextLost())return!1;throw new Error(`WebGL program: ${[u,f].map(c=>e.getShaderInfoLog(c)).join(`
`)}${e.getProgramInfoLog(n)}`)}let d={},i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS)||0;for(let c=0;c<i;c++){let{name:l}=e.getActiveUniform(n,c);d[l.replace(/\[0\]$/,"")]=e.getUniformLocation(n,l)}return e.deleteShader(u),e.deleteShader(f),o.uniforms=d,!0}return o}function it(e,t,r){let a=e.createTexture();return e.bindTexture(e.TEXTURE_2D,a),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA32F,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),a}var Le={half:{internal:"RGBA16F",format:"RGBA",type:"HALF_FLOAT",float:!0},small:{internal:"R11F_G11F_B10F",format:"RGB",type:"HALF_FLOAT",float:!0},byte:{internal:"RGBA8",format:"RGBA",type:"UNSIGNED_BYTE",float:!1}};function Eo(e,t,r,a){let n=e.createTexture(),u=e.createFramebuffer();e.bindTexture(e.TEXTURE_2D,n),e.texImage2D(e.TEXTURE_2D,0,e[a.internal],t,r,0,e[a.format],e[a.type],null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindFramebuffer(e.FRAMEBUFFER,u),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0);let f=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return e.bindFramebuffer(e.FRAMEBUFFER,null),f?{texture:n,framebuffer:u,width:t,height:r}:(e.deleteFramebuffer(u),e.deleteTexture(n),null)}function Pt(e,t){t&&(e.deleteFramebuffer(t.framebuffer),e.deleteTexture(t.texture))}function st(e,t){let r=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,t,e.STATIC_DRAW),r}function ct(e,t){let r=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,t,e.DYNAMIC_DRAW),r}var je=12,Go=34e5;function lt(e,t,r){return Math.min(r,Math.sqrt(Go/Math.max(1,e*t)))}function ut(e,t,{timing:r=!1,failed:a}={}){let n=!!e.getExtension("EXT_color_buffer_float"),u=r?e.getExtension("EXT_disjoint_timer_query_webgl2"):null,f=e.getExtension("KHR_parallel_shader_compile"),o=(M,z)=>xo(e,M,z,f),s={dust:o(Jt,Zt),edge:o(no,ro),link:o(ao,io),node:o(Kt,Qt),signal:o(so,co),flare:o(lo,uo),down:o(rt,fo),up:o(rt,ho),composite:o(rt,po)},d=Object.values(s),i=!1,c=new Float32Array((je+1)*4);for(let M=0;M<=je;M++)c.set([M/je,-1,M/je,1],M*4);let l=st(e,new Float32Array([-1,-1,1,-1,-1,1,1,1])),x=st(e,c),v=st(e,new Float32Array([0,-1,0,1,1,-1,1,1])),w=ct(e,t.edges*4),y=ct(e,t.links*16),T=ct(e,t.signals*16);function D(M,z,q){let H=e.createVertexArray();return e.bindVertexArray(H),e.bindBuffer(e.ARRAY_BUFFER,M),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),z&&(e.bindBuffer(e.ARRAY_BUFFER,z),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,q,e.FLOAT,!1,0,0),e.vertexAttribDivisor(1,1)),e.bindVertexArray(null),H}let P={sprite:D(l),edge:D(x,w,1),link:D(v,y,4),signal:D(l,T,4),fullscreen:e.createVertexArray()},X=[it(e,t.nodes,3),it(e,t.nodes,3)],_=it(e,t.edges,3),W=u?Array.from({length:4},()=>e.createQuery()):[],he=[],Y=u?new Float32Array(2048):null,g=0,ee=0,O=null,V=[],ce=0,$=0,re=n?1:.25;function oe(M,z,q){for(let H of q){let J=Eo(e,M,z,H);if(J)return J}return null}function ae(){Pt(e,O),V.forEach(M=>Pt(e,M)),O=null,V=[]}function ue(M,z,q){let H=Math.max(1,Math.round(M*q)),J=Math.max(1,Math.round(z*q));if(ce=M,$=z,O&&O.width===H&&O.height===J)return!0;ae(),O=oe(H,J,n?[Le.half,Le.byte]:[Le.byte]);let p=Math.max(1,Math.min(6,Math.floor(Math.log2(Math.min(H,J)))-2));for(let R=1;R<=p&&O;R++){let A=oe(Math.max(1,H>>R),Math.max(1,J>>R),n?[Le.small,Le.half,Le.byte]:[Le.byte]);if(!A)break;V.push(A)}return!!(O&&V.length)}function ie(M,z,q){z>0&&(e.bindTexture(e.TEXTURE_2D,_),e.texSubImage2D(e.TEXTURE_2D,0,M,0,z,3,e.RGBA,e.FLOAT,q))}function me(M,z,q){let H=M.uniforms;return e.useProgram(M.program),e.uniformMatrix4fv(H.uViewProj,!1,z.viewProj),e.uniform2f(H.uViewport,O.width,O.height),e.uniform1f(H.uScale,q),e.uniform1f(H.uFocal,z.focal),e.uniform1f(H.uFocus,z.focus),e.uniform1f(H.uAperture,z.aperture),e.uniform1i(H.uNodes,0),H.uEdges&&(e.uniform1i(H.uEdges,1),e.uniformMatrix3fv(H.uTurn,!1,z.turn),e.uniform3fv(H.uSpan,z.span)),H}function Ae(M,z,q,H){let J=me(s.flare,M,z);e.uniform3fv(J.uCenter,q.center),e.uniform4f(J.uShape,q.size,q.spread,q.intensity*re,0),e.uniform1f(J.uMode,H),e.uniform3fv(J.uColor,q.color),e.bindVertexArray(P.sprite),e.drawArrays(e.TRIANGLE_STRIP,0,4)}function Te(){for(;he.length&&e.getQueryParameter(he[0],e.QUERY_RESULT_AVAILABLE);){let M=he.shift();!e.getParameter(u.GPU_DISJOINT_EXT)&&g<Y.length&&(Y[g++]=e.getQueryParameter(M,e.QUERY_RESULT)/1e6)}}function ke(M){for(let z=0;z<g;z++)M.push(Y[z]);g=0}function Me(){try{i=i||d.every(M=>M.ready())}catch(M){a(M)}return i}function Ee(M,z){if(!O||!Me())return!1;u&&Te();let q=z*O.width/ce,H=X[ee&1],J=u&&he.length<W.length?W[ee%W.length]:null;ee+=1,J&&e.beginQuery(u.TIME_ELAPSED_EXT,J),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,H),e.texSubImage2D(e.TEXTURE_2D,0,0,0,t.nodes,3,e.RGBA,e.FLOAT,M.nodes),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,_),e.activeTexture(e.TEXTURE0),e.bindBuffer(e.ARRAY_BUFFER,w),e.bufferSubData(e.ARRAY_BUFFER,0,M.edgeAlpha,0,t.edges),M.linkCount&&(e.bindBuffer(e.ARRAY_BUFFER,y),e.bufferSubData(e.ARRAY_BUFFER,0,M.links,0,M.linkCount*4)),M.signalCount&&(e.bindBuffer(e.ARRAY_BUFFER,T),e.bufferSubData(e.ARRAY_BUFFER,0,M.signals,0,M.signalCount*4)),e.bindFramebuffer(e.FRAMEBUFFER,O.framebuffer),e.viewport(0,0,O.width,O.height),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE);let p=me(s.dust,M,q);e.uniform3fv(p.uBoxMin,M.dust.min),e.uniform3fv(p.uBoxSize,M.dust.size),e.uniform1f(p.uTime,M.time),e.uniform3f(p.uDustColor,M.dust.color[0]*re,M.dust.color[1]*re,M.dust.color[2]*re),e.uniform4fv(p.uShock,M.shock),e.bindVertexArray(P.sprite),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,M.dust.count),me(s.edge,M,q),e.bindVertexArray(P.edge),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,(je+1)*2,t.edges),M.linkCount&&(p=me(s.link,M,q),e.uniform3fv(p.uLinkTint,M.linkTint),e.bindVertexArray(P.link),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,M.linkCount)),me(s.node,M,q),e.bindVertexArray(P.sprite),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,t.nodes),M.signalCount&&(me(s.signal,M,q),e.bindVertexArray(P.signal),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,M.signalCount)),M.flare.intensity>0&&Ae(M,q,M.flare,0),M.ring.intensity>0&&Ae(M,q,M.ring,1),e.disable(e.BLEND),e.bindVertexArray(P.fullscreen),e.useProgram(s.down.program),e.uniform1i(s.down.uniforms.uSource,0);for(let A=0;A<V.length;A++){let b=A?V[A-1]:O;e.bindFramebuffer(e.FRAMEBUFFER,V[A].framebuffer),e.viewport(0,0,V[A].width,V[A].height),e.bindTexture(e.TEXTURE_2D,b.texture),e.uniform2f(s.down.uniforms.uTexel,1/b.width,1/b.height),e.uniform1f(s.down.uniforms.uFirst,A?0:1),e.drawArrays(e.TRIANGLES,0,3)}e.enable(e.BLEND),e.useProgram(s.up.program),e.uniform1i(s.up.uniforms.uSource,0);for(let A=V.length-1;A>0;A--)e.bindFramebuffer(e.FRAMEBUFFER,V[A-1].framebuffer),e.viewport(0,0,V[A-1].width,V[A-1].height),e.bindTexture(e.TEXTURE_2D,V[A].texture),e.uniform2f(s.up.uniforms.uTexel,1/V[A].width,1/V[A].height),e.drawArrays(e.TRIANGLES,0,3);e.disable(e.BLEND);let R=M.composite;return p=s.composite.uniforms,e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,ce,$),e.useProgram(s.composite.program),e.bindTexture(e.TEXTURE_2D,O.texture),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,V[0].texture),e.activeTexture(e.TEXTURE0),e.uniform1i(p.uScene,0),e.uniform1i(p.uBloom,1),e.uniform1f(p.uBloomStrength,R.bloom),e.uniform1f(p.uExposure,R.exposure/re),e.uniform1f(p.uLight,R.light),e.uniform3fv(p.uPaper,R.paper),e.uniform4fv(p.uFade,R.fade),e.uniform4fv(p.uPool,R.pool),e.uniform3fv(p.uPoolColor,R.poolColor),e.uniform3fv(p.uWave,R.wave),e.uniform1f(p.uGrain,R.grain),e.uniform1f(p.uSeed,R.seed),e.uniform1f(p.uVignette,R.vignette),e.uniform1f(p.uAspect,ce/$),e.uniform1f(p.uTime,M.time),e.uniform4fv(p.uText,R.text),e.uniform1f(p.uTexts,R.texts),e.uniform2f(p.uCanvas,M.width,M.height),e.drawArrays(e.TRIANGLES,0,3),e.bindVertexArray(null),J&&(e.endQuery(u.TIME_ELAPSED_EXT),he.push(J)),!0}return{ready:Me,resize:ue,release:ae,setEdges:ie,render:Ee,readTimes:u?ke:null,hdr:re,drawCalls:()=>7+V.length*2}}var I={BLUE:0,SKY:1,VIOLET:2,AMBER:3,TEAL:4,SILVER:5,AMBIENT:6},Oo=["#60a5fa","#38bdf8","#a78bfa","#fbbf24","#2dd4bf","#cbd5e1","#7d9cf2"],Vo=["#1d4ed8","#0369a1","#6d28d9","#9a3412","#0f766e","#8492a6","#64748b"];function Dt(e){return[1,3,5].map(t=>{let r=parseInt(e.slice(t,t+2),16)/255;return r<=.04045?r/12.92:((r+.055)/1.055)**2.4})}function Ct(e){let t=Dt(e).map(a=>-Math.log(Math.max(a,.002))),r=Math.max(...t);return t.map(a=>a/r)}var be={dark:{hues:Oo.map(Dt),light:0,tint:1,node:1.4,edge:.66,link:.42,signal:6,dust:.5,flare:[.75,.82,1],bloom:.15,exposure:1,paper:[0,0,0],pool:Dt("#3b3f9e"),poolStrength:.065,wave:.12,grain:.03,vignette:.16},light:{hues:Vo.map(Ct),light:1,tint:1.45,node:1.6,edge:1.55,link:.7,signal:2.6,dust:.3,flare:Ct("#4f46e5"),bloom:.1,exposure:1,paper:[.973,.98,.988],pool:Ct("#93a8e8"),poolStrength:.06,wave:.07,grain:.022,vignette:0}};var Ue=e=>e<0?0:e>1?1:e;function Ye(e,t,r){let a=Ue((r-e)/(t-e));return a*a*(3-2*a)}var Ut=e=>1-(1-e)**3;function Ve(e){let t=e%2147483647||1;return()=>(t=t*16807%2147483647,(t-1)/2147483646)}function Ie(e){return Math.sqrt(-2*Math.log(1-e()))*Math.cos(2*Math.PI*e())}function ft(e,t,r,a,n,u){let o=u+4e3,s=2*u/t,d=2*u/r,i=-2*a/t,c=-2*n/r,l=-(o+20)/(o-20);return e.fill(0),e[0]=s,e[5]=d,e[8]=i,e[9]=c,e[10]=l,e[11]=-1,e[12]=-s*a-i*u,e[13]=-d*n-c*u,e[14]=-l*u-2*o*20/(o-20),e[15]=u,e}var ze=["field","tree","bayes","dag","mlp","attention","flock","align"];function Bt(e){let t=/\/week([1-7])\/(?:index\.html)?$/.exec(String(e).replace(/[?#].*$/,""));return t?ze[Number(t[1])]:"field"}function Pe(e){return{kind:e,iso:!1,points:[],radius:[],bright:[],hue:[],edges:[],meta:{}}}function we(e,t,r,a,n,u,f){return e.points.push(t,r,a),e.radius.push(n),e.bright.push(u),e.hue.push(f),e.radius.length-1}function ye(e,t,r,a,n,u={}){return e.edges.push({a:t,b:r,width:a,bright:n,bend:u.bend||[0,0,0],tint:u.tint??-1,amount:u.amount||0}),e.edges.length-1}function ht(e,t){let r=e.radius.map(()=>[]);return e.edges.forEach((a,n)=>{r[a.a].push({edge:n,to:a.b,reverse:!1}),t||r[a.b].push({edge:n,to:a.a,reverse:!0})}),r}function zo(e,t){let r=Pe("field"),a=Math.round(86*e),n=[[-.62,.28,-.3],[.05,-.32,.35],[.62,.34,-.1],[.28,.62,.55],[-.2,-.55,-.6]];for(let s=0;s<a;s++){let d=n[s%n.length],i=t()<.28,c=i?t()*2.1-1.1:d[0]+Ie(t)*.24,l=i?t()*1.9-.95:d[1]+Ie(t)*.3,x=i?t()*2-1:d[2]+Ie(t)*.35,v=t()<.2?I.SKY:t()<.18?I.VIOLET:I.BLUE;we(r,Math.max(-1.15,Math.min(1.05,c)),Math.max(-1,Math.min(1,l)),Math.max(-1,Math.min(1,x)),1.7+t()*1.1,2+t()*1.2,v)}let u=(s,d)=>Math.hypot((r.points[s*3]-r.points[d*3])*2.4,r.points[s*3+1]-r.points[d*3+1],(r.points[s*3+2]-r.points[d*3+2])*.8),f=new Set,o=new Array(a).fill(0);for(let s=0;s<a;s++)[...Array(a).keys()].filter(i=>i!==s).sort((i,c)=>u(s,i)-u(s,c)).slice(0,2).forEach(i=>{let c=s<i?`${s}-${i}`:`${i}-${s}`;!f.has(c)&&u(s,i)<.52&&(f.add(c),o[s]+=1,o[i]+=1,ye(r,s,i,.55,.62))});for(let s=0;s<Math.round(5*e);s++){let d=Math.floor(t()*a),i=Math.floor(t()*a);d!==i&&u(d,i)>.9&&ye(r,d,i,.45,.32,{bend:[0,.18*(t()-.5),.4*(t()-.5)]})}return[...o.keys()].sort((s,d)=>o[d]-o[s]).slice(0,Math.max(2,Math.round(5*e))).forEach(s=>{r.hue[s]=I.AMBER,r.radius[s]=3,r.bright[s]=3.6}),r.meta.out=ht(r,!1),r}function Xo(e){let t=Pe("tree"),r=e>.6?[3,3,2,2]:[3,2,2],a=r.length,n=[],u=[],f=[],o=[1,0,1,1,0],s=[1.3,.75,.42,.26,.16];function d(w,y,T){let D=we(t,0,0,y,w?2.1-w*.08:3.1,w?2.6:3.8,w?w%2?I.VIOLET:I.BLUE:I.AMBER);if(n[D]=[],f[D]=w,T&&w&&(t.hue[D]=I.AMBER,t.radius[D]+=.3),w<a){let P=r[w];for(let X=0;X<P;X++){let _=d(w+1,y+(P>1?(X/(P-1)-.5)*s[w]:0),T&&X===o[w]);u[_]=D,n[D].push(_)}}return D}d(0,0,!0);let i=0,c=n.filter(w=>!w.length).length;(function w(y){let T=-.92+f[y]*1.84/a;n[y].length?(n[y].forEach(w),t.points[y*3+1]=n[y].reduce((D,P)=>D+t.points[P*3+1],0)/n[y].length):(t.points[y*3+1]=.92-1.84*i/(c-1),i+=1),t.points[y*3]=T})(0);let l=new Set,x=w=>{l.add(w),n[w].forEach(x)};x(n[n[0][2]][1]),x(n[n[0][0]][0]);let v=[];return n.forEach((w,y)=>w.forEach(T=>{let D=t.hue[T]===I.AMBER,P=ye(t,y,T,D?.75:.55,D?1.15:.62,D?{tint:I.AMBER,amount:.75}:{});D&&v.push(P),l.has(T)&&(t.edges[P].bright*=.22,t.bright[T]*=.3)})),t.meta={out:ht(t,!0),pv:v,pruned:l},t}function qo(e,t){let r=Pe("bayes"),a=e>.6?8:5,n=e>.6?3:2,u=we(r,-.22,.02,0,3.4,4,I.AMBER),f=we(r,-.98,.42,-.25,2.2,2.4,I.VIOLET),o=[],s=[];ye(r,f,u,.6,.8,{bend:[.1,.25,0],tint:I.VIOLET,amount:.5});for(let d=0;d<a;d++){let i=(d+.5)/a*Math.PI*2+.3,c=-.22+Math.cos(i)*.74,l=.02+Math.sin(i)*.62,x=Math.sin(i)*.85,v=we(r,c,l,x,2.3,2.7,d%3?I.BLUE:I.SKY);o.push(ye(r,u,v,.62,.85));for(let w=0;w<n;w++){let y=(w-(n-1)/2)*.17,T=we(r,-.22+Math.cos(i+y)*.98,.02+Math.sin(i+y)*.84,Math.sin(i+y)*1.05+(t()-.5)*.2,1.4,1.6,I.SKY);s.push({edge:ye(r,v,T,.42,.45),feature:v,spoke:o[d]})}}return r.meta={hub:u,prior:f,spokes:o,leaves:s,priorEdge:0},r}function Ho(e,t){let r=Pe("dag"),a=e>.6?[3,4,4,3,1]:[2,3,2,1],n=[],u=[I.VIOLET,I.VIOLET,I.BLUE,I.SKY,I.AMBER];a.forEach((s,d)=>{n.push([]);for(let i=0;i<s;i++){let c=s>1?.78-1.56*i/(s-1)+(t()-.5)*.16:(t()-.5)*.2;n[d].push(we(r,-.72+1.44*d/(a.length-1),c,(t()-.5)*1.5,d===a.length-1?3.1:2.7,3,u[Math.round(d/(a.length-1)*4)]))}});let f=new Set,o=(s,d)=>{f.add(s),ye(r,s,d,.6,.85,{bend:[0,(t()-.5)*.16,(t()-.5)*.4]})};for(let s=1;s<n.length;s++)n[s].forEach(d=>{let i=r.points[d*3+1];[...n[s-1]].sort((l,x)=>Math.abs(r.points[l*3+1]-i)-Math.abs(r.points[x*3+1]-i)).slice(0,t()<.55?2:1).forEach(l=>o(l,d)),s>1&&t()<.35&&o(n[s-2][Math.floor(t()*n[s-2].length)],d)}),n[s-1].filter(d=>!f.has(d)).forEach(d=>o(d,n[s][Math.floor(t()*n[s].length)]));return r.meta={out:ht(r,!0),roots:n[0]},r}function Wo(e,t){let r=Pe("mlp"),a=e>.6?[4,6,6,3]:[3,4,4,2],n=Math.max(...a),u=a.map((o,s)=>Array.from({length:o},(d,i)=>{let c=(i+.5)/o-.5,l=s===0?I.TEAL:s===a.length-1?I.AMBER:I.BLUE;return we(r,-.88+1.76*s/(a.length-1),-c*1.72*Math.sqrt(o/n),.38*Math.cos(Math.PI*c)-.18,s===a.length-1?2.8:2.4,2.9,l)}));for(let o=1;o<u.length;o++)u[o-1].forEach(s=>u[o].forEach(d=>{let i=Ie(t),c=Math.min(1,Math.abs(i)/1.6);r.edges.push({a:s,b:d,width:.38+.28*c,bright:.05+.85*c*c,bend:[0,0,0],tint:i>0?I.BLUE:I.AMBER,amount:i>0?.3:.65,weight:Math.abs(i)})}));let f=ht(r,!0).map(o=>o.sort((s,d)=>r.edges[d.edge].weight-r.edges[s.edge].weight).slice(0,2));return r.meta={out:f,inputs:u[0],outputs:u[u.length-1]},r}function jo(e,t){let r=Pe("attention"),a=e>.6?8:5,n=[],u=[[I.BLUE,0],[I.VIOLET,.8],[I.AMBER,-.8]],f=[];for(let d=0;d<a;d++)n.push(we(r,-.92+1.84*d/(a-1),-.58,.3*Math.sin(Math.PI*d/(a-1))-.1,2.9,3.2,I.SKY)),d&&ye(r,n[d-1],n[d],.4,.28);let o=[d=>[d,d-1-Math.floor(t()*Math.min(2,d))],d=>[d,Math.max(0,d-2-Math.floor(t()*(d-1)))],d=>[d,0]],s=e>.6?4:2;return u.forEach(([d,i],c)=>{f.push([]);for(let l=0;l<s;l++){let x=a-1-(l*2+c)%(a-1),[v,w]=o[c](Math.max(1,x)),y=.5+1.15*Math.abs(v-w)/(a-1);f[c].push({query:n[v],edge:ye(r,n[w],n[v],.55,.62+.35*t(),{bend:[0,y*Math.cos(i),y*Math.sin(i)*.9],tint:d,amount:.9})})}}),r.meta={arcs:f,row:n},r}function Yo(e,t){let r=Pe("flock"),a=e>.6?48:16;for(let n=0;n<a;n++){let u=n/(a-1)-.5;we(r,u*1.5+Ie(t)*.08,Math.sin(u*4)*.3+Ie(t)*.18,Ie(t)*.45,1.6+t()*.5,2.5,t()<.3?I.BLUE:I.SKY)}return r.meta={birds:a},r}function $o(){let e=(1+Math.sqrt(5))/2,t=[];[-1,1].forEach(n=>[-1,1].forEach(u=>{t.push([0,n,u*e],[n,u*e,0],[u*e,0,n])}));let r=1/Math.hypot(1,e),a=[];return t.forEach((n,u)=>t.forEach((f,o)=>{u<o&&Math.abs(Math.hypot(n[0]-f[0],n[1]-f[1],n[2]-f[2])-2)<1e-6&&a.push([u,o])})),{corners:t.map(n=>n.map(u=>u*r)),edges:a}}function Ko(e){let t=Pe("align"),{corners:r,edges:a}=$o(),n=e>.6?.82:.78;t.iso=!0,r.forEach(([f,o,s])=>we(t,f*n,o*n,s*n,1.4,.9,I.SILVER)),r.forEach(([f,o,s])=>we(t,f*n,o*n,s*n,2.2,2.8,I.VIOLET)),a.forEach(([f,o])=>ye(t,f,o,.36,.2)),a.forEach(([f,o])=>ye(t,12+f,12+o,.55,.72,{tint:I.BLUE,amount:.35}));let u=r.map((f,o)=>ye(t,12+o,o,.32,.4,{tint:I.AMBER,amount:.8}));return t.meta={learned:12,threads:u,base:t.points.slice(36,72)},t}var Qo={field:zo,tree:Xo,bayes:qo,dag:Ho,mlp:Wo,attention:jo,flock:Yo,align:Ko};function dt(e,t){return Qo[e](t,Ve(1+ze.indexOf(e)*7919+Math.round(t*100)))}function pt(e,t,r){let{edges:a,meta:n}=e,u=0,f=0,o=(l,x)=>l+x/r*(.55+.9*t.random()),s=l=>l[Math.floor(t.random()*l.length)],d=(l,x)=>x?a[l].a:a[l].b;function i(l,x,v){let w=0;for(let T=0;T<l.length;T++)l[T].edge!==x&&!(v&&v.has(l[T].to))&&(w+=1);let y=Math.floor(t.random()*w);for(let T=0;T<l.length;T++)if(l[T].edge!==x&&!(v&&v.has(l[T].to))&&y--===0)return l[T];return null}function c(l,x,v){for(let w=0;w<l.length;w++)(v>=1||t.random()<v)&&t.signal(l[w].edge,!1,x)}switch(e.kind){case"field":return{update(l){if(l>=u){u=o(l,420);let x=i(s(n.out),-1,null);x&&t.signal(x.edge,x.reverse,.9)}},arrive(l,x){let v=d(l,x),w=t.random()<.55?i(n.out[v],l,null):null;t.glow(v,.55),w&&t.signal(w.edge,w.reverse,.85)}};case"tree":{let l=new Set(n.pv);return{update(x){x>=u&&(u=o(x,2300),t.signal(i(n.out[0],-1,n.pruned).edge,!1,.75)),x>=f&&(f=o(x,3800),t.signal(n.pv[0],!1,1.35))},arrive(x){let v=a[x].b;if(t.glow(v,l.has(x)?1:.6),l.has(x)){let y=n.pv[n.pv.indexOf(x)+1];y!==void 0&&t.signal(y,!1,1.35);return}let w=i(n.out[v],-1,n.pruned);if(w){t.signal(w.edge,!1,.75);let y=t.random()<.3?i(n.out[v],w.edge,n.pruned):null;y&&t.signal(y.edge,!1,.6)}}}}case"bayes":{let l=new Map(n.leaves.map(v=>[v.edge,v])),x=new Set(n.spokes);return{update(v){v>=u&&(u=o(v,380),t.signal(s(n.leaves).edge,!0,.75)),v>=f&&(f=o(v,4200),t.signal(n.priorEdge,!1,1.1))},arrive(v){let w=l.get(v);w?(t.glow(w.feature,.5),t.signal(w.spoke,!0,.95)):(x.has(v)||v===n.priorEdge)&&t.glow(n.hub,.8)}}}case"dag":return{update(l){if(l>=u){u=o(l,2300);let x=s(n.roots);t.glow(x,.8),c(n.out[x],1,1)}},arrive(l){let x=a[l].b;t.glow(x,.85),t.random()<.85&&c(n.out[x],.9,.75)}};case"mlp":{let l=new Int32Array(e.radius.length),x=0;return{update(v){if(v>=u){u=o(v,2600),x+=1;for(let w=0;w<n.inputs.length;w++)t.glow(n.inputs[w],.7),c(n.out[n.inputs[w]],.9,1)}},arrive(v){let w=a[v].b;t.glow(w,.9),l[w]!==x&&(l[w]=x,c(n.out[w],.9,1))}}}case"attention":{let l=0;return{update(x){x>=u&&(u=o(x,560),l=(l+1)%n.arcs.length,t.signal(s(n.arcs[l]).edge,!1,1))},arrive(x){t.glow(a[x].b,.85)}}}case"align":return{update(l){l>=u&&(u=o(l,950),t.signal(s(n.threads),!1,.8)),l>=f&&(f=o(l,1500),t.signal(30+Math.floor(t.random()*30),t.random()<.5,.6))},arrive(l,x){t.glow(d(l,x),.5)}};default:return{update(){},arrive(){}}}}var Fe=.016666666666666666,wo=.55,vt=.34,yo=.55,Ao=.26;function mt(e,t){let r=e.length/3,a=new Float32Array(r*3),n=new Float32Array(r*3),u=new Float32Array(r*3),f=.8,o=0,s=0;for(let i=0;i<r;i++)a[i*3]=e[i*3]*t,a[i*3+1]=e[i*3+1],a[i*3+2]=e[i*3+2]*f,n[i*3]=.24*Math.cos(i*2.4),n[i*3+1]=.08*Math.sin(i*1.7),n[i*3+2]=.12*Math.sin(i*2.4);function d(){let i=.55*t*Math.sin(s/7.3),c=.32*Math.sin(s/5.1+1),l=.45*f*Math.sin(s/6.3+2);for(let x=0;x<r;x++){let v=x*3,w=0,y=0,T=0,D=0,P=0,X=0,_=0,W=0,he=0,Y=0;for(let g=0;g<r;g++)if(g!==x){let ee=g*3,O=a[ee]-a[v],V=a[ee+1]-a[v+1],ce=a[ee+2]-a[v+2],$=O*O+V*V+ce*ce;if($<wo*wo&&(Y+=1,D+=O,P+=V,X+=ce,_+=n[ee],W+=n[ee+1],he+=n[ee+2],$<vt*vt)){let re=(vt-Math.sqrt($))/(vt*Math.max($,1e-4)**.5);w-=O*re*2.2,y-=V*re*2.2,T-=ce*re*2.2}}Y&&(w+=D/Y*.16+(_/Y-n[v])*1.4,y+=P/Y*.16+(W/Y-n[v+1])*1.4,T+=X/Y*.16+(he/Y-n[v+2])*1.4),w+=(i-a[v])*.13-Math.sign(a[v])*Math.max(0,Math.abs(a[v])-t*.95)*4,y+=(c-a[v+1])*.13-Math.sign(a[v+1])*Math.max(0,Math.abs(a[v+1])-.9)*4,T+=(l-a[v+2])*.13-Math.sign(a[v+2])*Math.max(0,Math.abs(a[v+2])-f)*4,u[v]=w,u[v+1]=y,u[v+2]=T}for(let x=0;x<r;x++){let v=x*3,w=n[v]+u[v]*Fe,y=n[v+1]+u[v+1]*Fe,T=n[v+2]+u[v+2]*Fe,D=Math.hypot(w,y,T),P=D>yo?yo/D:D<Ao?Ao/Math.max(D,1e-4):1;w*=P,y*=P,T*=P,n[v]=w,n[v+1]=y,n[v+2]=T,a[v]+=w*Fe,a[v+1]+=y*Fe,a[v+2]+=T*Fe}s+=Fe}return{count:r,advance(i){for(o=Math.min(o+i,1);o>=Fe;o-=Fe)d()},point(i,c,l){c[l]=a[i*3]/t,c[l+1]=a[i*3+1],c[l+2]=a[i*3+2]/f}}}var To=8;function xt(e){return{nodes:new Float32Array(e.nodes*12),edgeAlpha:new Float32Array(e.edges),links:new Float32Array(e.links*4),linkCount:0,signals:new Float32Array(e.signals*4),signalCount:0,viewProj:new Float32Array(16),turn:new Float32Array(To*9),span:new Float32Array(To*3),width:1,height:1,focal:1e3,focus:1e3,aperture:10,time:0,linkTint:new Float32Array([1,1,1]),dust:{count:0,min:new Float32Array(3),size:new Float32Array([1,1,1]),color:new Float32Array(3)},shock:new Float32Array(4),flare:{center:new Float32Array(3),size:1,spread:1,intensity:0,color:new Float32Array(3)},ring:{center:new Float32Array(3),size:1,spread:1,intensity:0,color:new Float32Array(3)},composite:{bloom:0,exposure:1,light:0,paper:new Float32Array(3),fade:new Float32Array(4),pool:new Float32Array(4),poolColor:new Float32Array(3),wave:new Float32Array([0,0,.1]),grain:0,seed:0,vignette:0,text:new Float32Array(24),texts:0}}}function $e(e,t,r,a,n,u,f){let o=Math.cos(r),s=Math.sin(r),d=Math.cos(a),i=Math.sin(a),c=e.turn,l=t*9;c[l]=o,c[l+1]=i*s,c[l+2]=-d*s,c[l+3]=0,c[l+4]=d,c[l+5]=i,c[l+6]=s,c[l+7]=-i*o,c[l+8]=d*o,e.span[t*3]=n,e.span[t*3+1]=u,e.span[t*3+2]=f}function Ke(e,t,r,a,n,u,f,o,s,d){let i=e.turn,c=t*9,l=r*e.span[t*3],x=a*e.span[t*3+1],v=n*e.span[t*3+2];s[d]=u+i[c]*l+i[c+3]*x+i[c+6]*v,s[d+1]=f+i[c+1]*l+i[c+4]*x+i[c+7]*v,s[d+2]=o+i[c+2]*l+i[c+5]*x+i[c+8]*v}function Qe(e){return .62*(.2+.8*(.5+.5*Math.cos(e*2*Math.PI/17)))}function Et(e,t,r,a,n){let u=Math.cos(a),f=Math.sin(a),o=.36*e+.86*t+.36*r;n[0]=e*u+(.86*r-.36*t)*f+.36*o*(1-u)+a*.16,n[1]=t*u+(.36*e-.36*r)*f+.86*o*(1-u)-a*.1,n[2]=r*u+(.36*t-.86*e)*f+.36*o*(1-u)+a*.2}function wt(e,t,r,a,n,u,f,o,s){for(let d=0;d<a.length&&t<r;d++)for(let i=d+1;i<a.length&&t<r;i++){let c=a[d]*3,l=a[i]*3,x=Math.sqrt((n[c]-n[l])**2+(n[c+1]-n[l+1])**2+(n[c+2]-n[l+2])**2);x<u&&(e.links[t*4]=a[d],e.links[t*4+1]=a[i],e.links[t*4+2]=f*(1-x/u)*(s?Math.min(s[a[d]],s[a[i]]):1),e.links[t*4+3]=o,t+=1)}return t}function yt(e,t,r,a){let n=e.edges.length,u=new Float32Array(n*12);return e.edges.forEach((f,o)=>{let s=f.tint>=0?a.hues[f.tint]:a.hues[I.BLUE];u.set([t[f.a],t[f.b],f.width,f.bright],o*4),u.set([f.bend[0],f.bend[1],f.bend[2],r],(n+o)*4),u.set([s[0],s[1],s[2],f.tint>=0?Math.min(1,f.amount*a.tint):0],(n*2+o)*4)}),u}function At(e){let t=new Int32Array(e),r=new Int32Array(e),a=new Array(e).fill(null),n=new Float64Array(e),u=new Float32Array(e),f=new Uint8Array(e),o=new Float32Array(e);return{send(s,d,i,c,l,x,v){for(let w=0;w<e;w++)if(!a[w])return a[w]=s,t[w]=d,r[w]=i,n[w]=x,u[w]=v,f[w]=c?1:0,o[w]=l,!0;return!1},advance(s,d,i,c,l){let x=0;for(let v=0;v<e;v++){let w=a[v];if(w){let y=(s-n[v])/u[v];if(y>=1)a[v]=null,w.arrive(r[v],f[v]===1,s);else{let T=i[t[v]],D=Math.min(1,y*8,(1-y)*5),P=x*4;T>.01&&(d.signals[P]=t[v],d.signals[P+1]=f[v]?1-y:y,d.signals[P+2]=o[v]*c*D*Math.min(1,T*1.6),d.signals[P+3]=f[v]?-l:l,x+=1)}}}d.signalCount=x},clear(s){for(let d=0;d<e;d++)(!s||a[d]===s)&&(a[d]=null)}}}function Tt(e,t,r,a,n,u,f,o){let s=e.nodes,d=t*4;for(let i=0;i<t;i++){let c=i*4,l=i*3;s[c]=r[l],s[c+1]=r[l+1],s[c+2]=r[l+2],s[c+3]=n[i],s[d+c]=u[l]*o,s[d+c+1]=u[l+1]*o,s[d+c+2]=u[l+2]*o,s[d+c+3]=f[i],s[d*2+c]=r[l]-a[l],s[d*2+c+1]=r[l+1]-a[l+1],s[d*2+c+2]=r[l+2]-a[l+2],s[d*2+c+3]=0}}var G=176,Rt=240,St=3,Mt={nodes:G,edges:Rt*St,links:360,signals:72},Jo=1100,Je=1e3,Nt=760,Gt=950,gt=260,Zo=1500,en=500,tn=.24,Ze=150,bt=(e,t,r,a)=>{e[0]=t,e[1]=r,e[2]=a};function Mo(e){return e&&e.kind==="gl"&&Array.isArray(e.nodes)&&e.nodes.length===G*3&&ze.includes(e.page)&&e.width>0&&e.height>0?e:null}function go(e,t){let{canvas:r,debug:a}=t,n=at(r,t.software);if(!n)return null;let u=()=>ut(n,Mt,{timing:a==="gpu",failed:jt}),f;try{f=u()}catch{return De(n),null}let o=xt(Mt),s=At(Mt.signals),d=Ve(7),i=t.dark?be.dark:be.light,{still:c}=t,l=!0,x=!1,v=!1,w=1,y=0,T=0,D=0,P=1,X=1,_={x:0,y:0,ax:1,ay:1,az:1,narrow:!1},W=0,he=1e3/60,Y=0,g=new Float32Array(G*3),ee=new Float32Array(G*3),O=new Float32Array(G),V=new Float32Array(G),ce=new Float32Array(G),$=new Float32Array(G),re=new Float32Array(G*3),oe=new Float32Array(G),ae=new Float32Array(G*3),ue=new Float32Array(G*6),ie=new Int16Array(G).fill(-1),me=new Float32Array(G),Ae=new Float32Array(G),Te=new Uint8Array(G),ke=new Float32Array(G),Me=new Float32Array(G),Ee=new Float32Array(G*3),M=new Float32Array(G).fill(1),z=new Float32Array(G*3),q=new Float32Array(G*3),H=new Float32Array(G*3),J=new Float32Array(G*3),p=new Float32Array(G),R=new Float32Array(3),A={x:0,y:0,vx:0,vy:0,tx:0,ty:0},b=null,U=null,N=t.intro&&!c?{time:0,speed:1,started:!1}:null;for(let m=0;m<G*6;m++)ue[m]=d();let ge={},ne=Array.from({length:St},(m,E)=>({base:E*Rt,count:0,shown:null,presence:new Float32Array(Rt)})),K=null,j=Bt(t.page),se=Mo(t.previous),te=null,He=-1e9,Vt=0;se&&(W=se.clock+Math.min(6e4,Math.max(0,Date.now()-se.time)));function ko(){for(let m=0;m<G;m++){let E=m*6,L=ue[E+2]<.12?90+220*ue[E+3]:-(130+640*ue[E+3]),B=(Je-L)/Je;ae[m*3]=(ue[E]*1.12-.56)*y*B,ae[m*3+1]=(.5-ue[E+1])*T*B,ae[m*3+2]=L}}function _o(){let m=y<640;_.narrow=m,_.ax=m?y*.3:Math.min(400,Math.max(190,y*.205)),_.ay=D*(m?.18:.33),_.az=Math.min(_.ax*.72,210),_.x=(m?.66:.755)*y-y/2,_.y=T/2-D*(m?.74:.47),ko()}function _t(m){m.count=m.shown.formation.edges.length,f&&!x&&f.setEdges(m.base,m.count,yt(m.shown.formation,m.shown.map,ne.indexOf(m),i))}function zt(m,E){let{formation:L}=m,B=L.iso?Math.min(_.ax,_.ay)*1.08:0,C=W/1e3,S=L.points,F=L.radius.length;if($e(o,E,c?-.16:.24*Math.sin(C*2*Math.PI/31)-.06,c?.06:.08*Math.sin(C*2*Math.PI/23+1),B||_.ax,B||_.ay,B||_.az),m.flock){for(let k=0;k<F;k++)m.flock.point(k,R,0),Ke(o,E,R[0],R[1],R[2],_.x,_.y,0,m.world,k*3);return}let h=m.kind==="align"?Qe(c?0:C):0;for(let k=0;k<F;k++)h&&k>=L.meta.learned?Et(S[k*3],S[k*3+1],S[k*3+2],h,R):(R[0]=S[k*3],R[1]=S[k*3+1],R[2]=S[k*3+2]),Ke(o,E,R[0],R[1],R[2],_.x,_.y,0,m.world,k*3)}function tt(m){let E=ge[m]||(ge[m]=dt(m,1)),L=E.radius.length,B=h=>h.presence.reduce((k,Q)=>k+Q,0),C=ne.find(h=>!h.shown)||ne.filter(h=>h.shown!==K).sort((h,k)=>B(h)-B(k))[0],S={kind:m,formation:E,map:new Int16Array(L),world:new Float32Array(L*3),behavior:null,flock:m==="flock"?mt(E.points,_.ax/_.ay):null},F=new Uint8Array(G);C.shown&&s.clear(C.shown.behavior),C.shown=S,C.presence.fill(0),K=S,te=S.flock,zt(S,ne.indexOf(C)),ie.fill(-1);for(let h=0;h<L;h++){let k=0,Q=1/0;for(let Z=0;Z<G;Z++)if(!F[Z]){let fe=g[Z*3]-S.world[h*3],de=g[Z*3+1]-S.world[h*3+1],xe=g[Z*3+2]-S.world[h*3+2],le=fe*fe+de*de+xe*xe*.5;le<Q&&(Q=le,k=Z)}F[k]=1,S.map[h]=k,ie[k]=h}for(let h=0;h<G;h++){let k=h*6;ie[h]>=0?(me[h]=E.radius[ie[h]],Ae[h]=E.bright[ie[h]],Te[h]=E.hue[ie[h]]):(me[h]=.9+1.1*ue[k+4],Ae[h]=.45+.5*ue[k+5],Te[h]=ue[k+4]<.15?I.VIOLET:ue[k+5]<.2?I.SKY:I.AMBIENT)}S.behavior=pt(E,{signal(h,k,Q){let Z=C.base+h;if(S===K&&o.edgeAlpha[Z]>.3*i.edge){let fe=S.map[E.edges[h].a]*3,de=S.map[E.edges[h].b]*3,xe=Math.sqrt((g[fe]-g[de])**2+(g[fe+1]-g[de+1])**2+(g[fe+2]-g[de+2])**2);s.send(S.behavior,Z,h,k,Q,W,Math.min(1700,Math.max(280,xe/tn)))}},glow(h,k){let Q=S.map[h];oe[Q]=Math.max(oe[Q],k)},random:d},1),_t(C)}function Be(m,E){return c?0:(ie[m]>=0?2.6:9)*Math.sin(W/(7e3+6e3*ue[m*6+E])*2*Math.PI+6.283*ue[m*6+(E+3)%6])}function ot(m,E){let L=!K||m!==K.kind,B=Math.max(he,1);if(E&&!L){U={at:W};return}for(let C=0;C<G;C++){let S=C*3,F=E?Math.exp(-Ue((g[S]+y/2)/y)*Nt/gt):1;p[C]=E?Ue((g[S]+y/2)/y)*Nt:0,ke[C]=ce[C],Me[C]=$[C];for(let h=0;h<3;h++)z[S+h]=g[S+h]-Be(C,h),q[S+h]=(g[S+h]-ee[S+h])/B,Ee[S+h]=re[S+h],H[S+h]=z[S+h]+q[S+h]*gt*(1-F),J[S+h]=q[S+h]*F*Gt;M[C]=0}N=null,b={at:W,move:E?Gt:600,rewire:L},L&&tt(m),E&&(U={at:W})}function Xt(m){let E=W-(b?b.at:0),L=U?(W-U.at)/Nt*y*1.08-y*.04:0,B=Math.exp(-m/280),C=Math.hypot(y,T),S=!1;te&&te.advance(c?0:m/1e3);for(let F=0;F<St;F++)ne[F].shown&&zt(ne[F].shown,F);for(let F=0;F<G;F++){let h=F*3,k=ie[F],Q=k>=0?K.world:ae,Z=k>=0?k*3:h,fe=1;if(ee[h]=g[h],ee[h+1]=g[h+1],ee[h+2]=g[h+2],b&&M[F]<1){let xe=E-p[F];if(xe<0){let le=gt*(1-Math.exp(-E/gt));g[h]=z[h]+q[h]*le,g[h+1]=z[h+1]+q[h+1]*le,g[h+2]=z[h+2]+q[h+2]*le,fe=0,S=!0}else{let le=Math.min(1,xe/b.move),_e=le*le,pe=_e*le,Ne=2*pe-3*_e+1,Ge=(pe-2*_e+le)*b.move/Gt,Ce=3*_e-2*pe;g[h]=Ne*H[h]+Ge*J[h]+Ce*Q[Z],g[h+1]=Ne*H[h+1]+Ge*J[h+1]+Ce*Q[Z+1],g[h+2]=Ne*H[h+2]+Ge*J[h+2]+Ce*Q[Z+2],M[F]=le,fe=Ce,S=S||le<1}}else g[h]=Q[Z],g[h+1]=Q[Z+1],g[h+2]=Q[Z+2];let de=i.hues[Te[F]];if(ce[F]=ke[F]+(me[F]-ke[F])*fe,$[F]=Me[F]+(Ae[F]-Me[F])*fe,re[h]=Ee[h]+(de[0]-Ee[h])*fe,re[h+1]=Ee[h+1]+(de[1]-Ee[h+1])*fe,re[h+2]=Ee[h+2]+(de[2]-Ee[h+2])*fe,g[h]+=Be(F,0),g[h+1]+=Be(F,1),g[h+2]+=Be(F,2),U&&(oe[F]=Math.max(oe[F],.85*Math.exp(-(((g[h]+y/2-L)/70)**2)))),oe[F]*=B,O[F]=ce[F]*1.15,V[F]=$[F]*i.node*(1+1.6*oe[F]),N){let xe=g[h]-_.x,le=g[h+1]-_.y,_e=g[h+2]-60,pe=Ut(Ue((N.time-140-420*Math.sqrt(xe*xe+le*le+_e*_e)/C)/900)),Ne=(1-pe)*1.4,Ge=(1-pe)*.7,Ce=Math.cos(Ne)*pe,Yt=Math.sin(Ne)*pe;g[h]=_.x+xe*Ce-le*Yt,g[h+1]=_.y+xe*Yt+le*Ce,g[h+2]=60+_e*pe*Math.cos(Ge)+xe*pe*Math.sin(Ge)*.4,O[F]*=1+1.1*(1-pe),V[F]*=(1+1.6*(1-pe))*Ye(0,.06,pe),M[F]=pe}}if(b&&!S&&(b=null),U&&L>y*1.25&&(U=null),te&&!c){W>He+3200&&(He=W,Vt=K.map[Math.floor(d()*K.map.length)]);let F=(W-He)*.17,h=Vt*3;for(let k=0;k<K.map.length;k++){let Q=K.map[k]*3,Z=Math.sqrt((g[Q]-g[h])**2+(g[Q+1]-g[h+1])**2+(g[Q+2]-g[h+2])**2);oe[K.map[k]]=Math.max(oe[K.map[k]],F<420?.7*Math.exp(-(((F-Z)/24)**2)):0)}}return L}function Lo(m,E){let L=c?1:1-Math.exp(-m/90),B=b&&b.rewire;for(let C=0;C<St;C++){let S=ne[C],F=S.shown,h=0;for(let k=0;k<Rt;k++)if(F&&k<S.count){let Q=F.formation.edges[k],Z=F.map[Q.a],fe=F.map[Q.b],de=0;F===K?de=B||N?Math.min(M[Z],M[fe])**1.5:1:U&&(de=1-Ye(-30,90,E-(g[Z*3]+g[fe*3])/2-y/2)),S.presence[k]+=(de-S.presence[k])*L,h+=S.presence[k],o.edgeAlpha[S.base+k]=S.presence[k]*i.edge}else o.edgeAlpha[S.base+k]=0;F&&F!==K&&h<.01&&(s.clear(F.behavior),S.shown=null,S.count=0)}}function Io(){let m=o.links,E=Mt.links,L=b&&b.rewire||N,B=0;for(let C=0;C<G&&B<E;C++)if(ie[C]<0)for(let S=C+1;S<G&&B<E;S++){let F=g[C*3]-g[S*3];if(ie[S]<0&&F<Ze&&F>-Ze){let h=g[C*3+1]-g[S*3+1],k=g[C*3+2]-g[S*3+2],Q=F*F+h*h+k*k;if(Q<Ze*Ze){let Z=1-Math.sqrt(Q)/Ze;m[B*4]=C,m[B*4+1]=S,m[B*4+2]=.4*Z*Z*(L?Math.min(M[C],M[S]):1),m[B*4+3]=.45,B+=1}}}o.linkCount=te?wt(o,B,E,K.map,g,_.ay*.4,.95,.5,L?M:null):B}function Po(){let m=ne.find(L=>L.shown===K),E=0;if(m){let L=Math.max(1,Math.floor(m.count/7));for(let B=0;B<m.count&&E<7;B+=L)o.signals[E*4]=m.base+B,o.signals[E*4+1]=.55,o.signals[E*4+2]=i.signal*.8,o.signals[E*4+3]=14,E+=1}o.signalCount=E}function Co(m){let E=o.composite,L=N?Math.sin(Math.PI*Ue(N.time/700))*.85:0,B=N?Ut(Ue((N.time-120)/1100)):0,C=B>0&&B<1,S=Math.hypot(y,T),F=i.light?.08:1;o.time=W/1e3,o.width=y,o.height=T,o.focal=Je,o.focus=Je,o.aperture=10,o.linkTint.fill(i.link),o.dust.count=Jo,bt(o.dust.min,-y*.8,-T*.8,-950),bt(o.dust.size,y*1.6,T*1.6,1310),ft(o.viewProj,y,T,A.x,A.y,Je);for(let h=0;h<3;h++)o.dust.color[h]=i.hues[I.AMBIENT][h]*i.dust,o.flare.color[h]=i.flare[h]*F,o.ring.color[h]=i.hues[I.VIOLET][h]*(i.light?.5:1),E.poolColor[h]=i.pool[h],E.paper[h]=i.paper[h];E.bloom=i.bloom,E.exposure=i.exposure*(_.narrow?.62:1),E.light=i.light,E.fade[0]=_.narrow?.2:.42,E.fade[1]=.8,E.fade[2]=_.narrow?.3:.16,E.fade[3]=1,E.pool[0]=(_.x+y/2)/y,E.pool[1]=(_.y+T/2)/T,E.pool[2]=.55,E.pool[3]=i.poolStrength*(1+3*L),E.wave[0]=m/y,E.wave[1]=U?i.wave*(1-Ye(.75,1.2,m/y)):0,E.wave[2]=.08,E.grain=i.grain,E.seed=c?0:W*.0613%97,E.vignette=i.vignette,bt(o.flare.center,_.x,_.y,60),bt(o.ring.center,_.x,_.y,60),o.flare.size=3+7*L,o.flare.spread=30+190*L,o.flare.intensity=14*L,o.ring.size=B*S*.55,o.ring.spread=2+3.5*(1-B),o.ring.intensity=C?2.2*(1-B)**1.6:0,o.shock[0]=_.x,o.shock[1]=_.y,o.shock[2]=B*S*.55,o.shock[3]=C?1-B:0,Tt(o,G,g,ee,O,re,V,f.hdr)}function qt(m){if(!y||x)return;let E=Xt(m);Lo(m,E),Io(),c?Po():(K&&!N&&(!U||E>_.x+y/2)&&K.behavior.update(W),s.advance(W,o,o.edgeAlpha,i.signal*(N?Ye(1100,1400,N.time):1),16)),Co(E),f.render(o,X)&&(v||(v=!0,e({type:"ready"})),N&&N.time>Zo&&(N=null))}let Lt=0;function It(){c&&y&&!x&&(qt(0),!v&&!Lt&&(Lt=setTimeout(()=>{Lt=0,It()},40)))}function Do(){let m=new Float32Array(G*3);for(let E=0;E<G;E++)for(let L=0;L<3;L++)m[E*3+L]=g[E*3+L]-Be(E,L);e({type:"state",kind:"gl",time:Date.now(),clock:W,width:y,height:T,page:j,nodes:m})}function nt(){M.fill(1),ke.set(me),Me.set(Ae);for(let m=0;m<G;m++)Ee.set(i.hues[Te[m]],m*3);b=null,Xt(0),ee.set(g)}function Ht(){g.set(ae),ee.set(g),tt(j),nt()}function Wt(m){for(let E=0;E<G*3;E+=3)g[E]=m.nodes[E]*y/m.width,g[E+1]=m.nodes[E+1]*T/m.height,g[E+2]=m.nodes[E+2];tt(m.page),z.set(g),nt();for(let E=0;E<G;E++)for(let L=0;L<3;L++)g[E*3+L]=z[E*3+L]+Be(E,L);ee.set(g),ot(j,m.page!==j)}function Uo(m){let E=!y,L=Math.abs(m.width-y)>1||Math.abs(m.height-T)>1;y=m.width,T=m.height,D=Math.min(T,m.shown||T),P=m.ratio,X=lt(y,T,P),r.width=Math.round(y*X),r.height=Math.round(T*X),f&&!x&&f.resize(r.width,r.height,w),_o(),E&&se?(Wt(se),se=null):E?Ht():L&&!c?ot(j,!1):L&&nt()}function Bo(m,E){if(!f||!f.ready())return;N&&!N.started&&(N.started=!0,e({type:"intro",at:performance.timeOrigin+m})),N&&(N.time+=E*N.speed),W+=E,he=E;let L=3.2,B=E/1e3,C=A.tx*22+9*Math.sin(W/23e3*2*Math.PI),S=-A.ty*12+5*Math.sin(W/17e3*2*Math.PI+.7);A.vx+=((C-A.x)*L*L-2*L*A.vx)*B,A.vy+=((S-A.y)*L*L-2*L*A.vy)*B,A.x+=A.vx*B,A.y+=A.vy*B,qt(E),W-Y>en&&(Y=W,Do())}function jt(m){f=null,n.isContextLost()||(x=!0,De(n),console.error(m),e({type:"canvas"}))}return r.addEventListener("webglcontextlost",m=>{m.preventDefault(),x=!0,v=!1,f=null}),r.addEventListener("webglcontextrestored",()=>{try{f=u(),x=!1,f.resize(r.width,r.height,w),ne.forEach(m=>m.shown&&_t(m)),t.wake(),It()}catch(m){jt(m)}}),{running:()=>!c&&l&&!!y&&!x,draw:Bo,quality(m){w=m,f&&!x&&y&&f.resize(r.width,r.height,w)},receive(m){switch(m.type){case"resize":m.width>=1&&m.height>=1&&Uo(m);break;case"visible":l=m.visible;break;case"theme":i=m.dark?be.dark:be.light,ne.forEach(E=>E.shown&&_t(E));break;case"motion":c=m.still,c&&(N=null,U=null,oe.fill(0),Object.assign(A,{x:0,y:0,vx:0,vy:0})),y&&c?Ht():y&&ot(j,!1);break;case"page":j=Bt(m.address),y&&c?(tt(j),nt()):y&&ot(j,!0);break;case"skip":N&&(N.speed=8);break;case"carry":{let E=Mo(m.previous);E&&y&&!c&&Wt(E);break}case"pointer":A.tx=Math.max(-1,Math.min(1,m.x)),A.ty=Math.max(-1,Math.min(1,m.y));return;case"text":o.composite.texts=Math.min(6,m.boxes.length/4),o.composite.text.fill(0),o.composite.text.set(m.boxes.slice(0,24));break;case"lose":{let E=a&&n.getExtension("WEBGL_lose_context");E&&(E.loseContext(),setTimeout(()=>E.restoreContext(),400));break}default:}It()},gpuTimes(m){f&&f.readTimes&&f.readTimes(m)},renderer:a?We(n):null}}var ve=7,bo=26,Xe=80,Re=ve*bo,Ft=ve*Xe,et={nodes:Re+ve,edges:Ft+ve,links:160,signals:56},on=420,Ot=900,nn=.11;function Ro(e,t){let{canvas:r,debug:a}=t,n=at(r,t.software);if(!n)return null;let u=()=>ut(n,et,{timing:a==="gpu",failed:J}),f;try{f=u()}catch{return De(n),null}let o=xt(et),s=At(et.signals),d=Ve(11),i=et.nodes,c=new Float32Array(i*3),l=new Float32Array(i*3),x=new Float32Array(i),v=new Float32Array(i),w=new Float32Array(i*3),y=new Float32Array(i),T=new Float32Array(3),D=new Float32Array(ve).fill(1),P={x:0,y:0,tx:0,ty:0},X=t.dark?be.dark:be.light,{still:_}=t,W=_?1:0,he=!0,Y=!1,g=!1,ee=1,O=0,V=0,ce=1,$=[],re=!0,oe=-1,ae=0,ue=0,ie=ze.slice(1).map((p,R)=>{let A=dt(p,.4),b={kind:p,formation:A,k:R,map:new Int16Array(A.radius.length),flock:null,behavior:null};return b.map.forEach((U,N)=>{b.map[N]=R*bo+N}),b.behavior=pt(A,{signal(U,N,ge){let ne=R*Xe+U,K=b.map[A.edges[U].a]*3,j=b.map[A.edges[U].b]*3,se=Math.sqrt((c[K]-c[j])**2+(c[K+1]-c[j+1])**2+(c[K+2]-c[j+2])**2);s.send(b.behavior,ne,U,N,ge,ae,Math.min(1600,Math.max(300,se/nn)))},glow(U,N){y[b.map[U]]=Math.max(y[b.map[U]],N)},random:d},.55),b}),me={arrive(p){y[Re+p+1]=1,p+1<ve-1&&Ae(p+1)}};function Ae(p){let R=(Re+p)*3,A=R+3,b=Math.sqrt((c[R]-c[A])**2+(c[R+1]-c[A+1])**2);s.send(me,Ft+p,p,!1,1,ae,Math.max(400,b/.09))}function Te(){if(!f||Y||!$.length)return;ie.forEach(A=>f.setEdges(A.k*Xe,A.formation.edges.length,yt(A.formation,A.map,A.k,X)));let p=new Float32Array((ve-1)*12),R=ve-1;for(let A=0;A<R;A++){let b=A%2?1:-1;p.set([Re+A,Re+A+1,.75,.55],A*4),p.set([re?0:b*22,re?b*18:0,0,7],(R+A)*4),p.set([0,0,0,0],(R*2+A)*4)}f.setEdges(Ft,R,p)}function ke(p){let R=$[p.k],{formation:A}=p,b=ae/1e3,U=1+.07*(D[p.k]-1),N=R.ax*U,ge=R.ay*U,ne=A.iso?Math.min(N,ge):0,K=A.radius.length,j=(te,He)=>te+(He-te)*W;$e(o,p.k,j(.42*Math.sin(b*2*Math.PI/(19+2*p.k)+p.k)-.1,-.35),j(.12*Math.sin(b*2*Math.PI/(15+p.k)+2*p.k),.12),ne||N,ne||ge,ne||Math.min(N,ge)*.75);let se=p.kind==="align"?j(Qe(b),Qe(0)):0;for(let te=0;te<K;te++)p.flock?p.flock.point(te,T,0):se&&te>=A.meta.learned?Et(A.points[te*3],A.points[te*3+1],A.points[te*3+2],se,T):(T[0]=A.points[te*3],T[1]=A.points[te*3+1],T[2]=A.points[te*3+2]),Ke(o,p.k,T[0],T[1],T[2],R.x,R.y,0,c,p.map[te]*3)}function Me(p){if(!$.length||Y)return;let R=_?1:1-Math.exp(-p/140),A=Math.exp(-p/300);l.set(c),$e(o,7,0,0,1,1,1);for(let b=0;b<ve;b++){let U=ie[b],N=oe<0?1:oe===b?1.75:.62,ge=U.formation.radius.length;D[b]+=(N-D[b])*R,U.flock&&U.flock.advance(_?0:p/1e3),ke(U);for(let j=0;j<ge;j++){let se=U.map[j],te=X.hues[U.formation.hue[j]];y[se]*=A,x[se]=U.formation.radius[j]*.72*(1+.1*(D[b]-1)),v[se]=U.formation.bright[j]*X.node*D[b]*(1+1.5*y[se]),w[se*3]=te[0],w[se*3+1]=te[1],w[se*3+2]=te[2]}for(let j=0;j<Xe;j++)o.edgeAlpha[b*Xe+j]=j<U.formation.edges.length?X.edge*Math.min(1.5,D[b]):0;let ne=(Re+b)*3,K=X.hues[oe>=0&&b<=oe?I.AMBER:I.AMBIENT];c[ne]=$[b].x,c[ne+1]=$[b].y,c[ne+2]=0,x[Re+b]=2.2,v[Re+b]=X.node*1.6*y[Re+b],y[Re+b]*=A,w.set(K,ne)}for(let b=0;b<ve-1;b++)o.edgeAlpha[Ft+b]=X.edge*(oe>=0&&b<oe?1.5:.85);if(o.linkCount=wt(o,0,et.links,ie[5].map,c,$[5].ay*.75,1.1*Math.min(1.5,D[5]),.45,null),_){let b=0;l.set(c);for(let U=0;U<ve;U++){let N=ie[U].formation.edges.length;N&&(o.signals[b*4]=U*Xe+Math.floor(N/2),o.signals[b*4+1]=.5,o.signals[b*4+2]=X.signal*.7*D[U],o.signals[b*4+3]=8,b+=1)}o.signalCount=b}else{for(let b=0;b<ve;b++)ie[b].behavior.update(ae);ae>ue&&(ue=ae+5600,Ae(0)),s.advance(ae,o,o.edgeAlpha,X.signal,9)}Ee(),Tt(o,i,c,l,x,w,v,f.hdr),f.render(o,ce)&&(g||(g=!0,e({view:"map",type:"ready"})))}function Ee(){let p=o.composite,R=oe>=0?$[oe]:null;o.time=ae/1e3,o.width=O,o.height=V,o.focal=Ot,o.focus=Ot,o.aperture=5,o.linkTint.fill(X.link),o.dust.count=on,o.dust.min[0]=-O*.75,o.dust.min[1]=-V*.75,o.dust.min[2]=-520,o.dust.size[0]=O*1.5,o.dust.size[1]=V*1.5,o.dust.size[2]=780,ft(o.viewProj,O,V,P.x,P.y,Ot);for(let A=0;A<3;A++)o.dust.color[A]=X.hues[I.AMBIENT][A]*X.dust*.8,p.poolColor[A]=X.pool[A],p.paper[A]=X.paper[A];p.bloom=X.bloom,p.exposure=X.exposure,p.light=X.light,p.fade[3]=0,p.pool[0]=R?(R.x+O/2)/O:.5,p.pool[1]=R?(R.y+V/2)/V:.5,p.pool[2]=R?.45:.9,p.pool[3]=X.poolStrength*(R?1.2:.7),p.wave[1]=0,p.grain=X.grain*.8,p.seed=_?0:ae*.0613%97,p.vignette=X.vignette*.6,o.flare.intensity=0,o.ring.intensity=0,o.shock[3]=0}function M(){ie.forEach(p=>{p.kind==="flock"&&(p.flock=mt(p.formation.points,$[p.k].ax/$[p.k].ay))})}function z(p){$=p.map(([R,A,b,U])=>({x:R+b/2-O/2,y:V/2-(A+U/2),ax:b/2*.86,ay:U/2*.86})),re=p.length>1&&Math.abs(p[1][1]-p[0][1])<p[0][3]/2,M(),Te()}let q=0;function H(){_&&$.length&&!Y&&(Me(0),!g&&!q&&(q=setTimeout(()=>{q=0,H()},40)))}function J(p){f=null,n.isContextLost()||(Y=!0,De(n),console.error(p),e({view:"map",type:"fail"}))}return r.addEventListener("webglcontextlost",p=>{p.preventDefault(),Y=!0,g=!1,f=null}),r.addEventListener("webglcontextrestored",()=>{try{f=u(),Y=!1,f.resize(r.width,r.height,ee),Te(),t.wake(),H()}catch(p){J(p)}}),{running:()=>!_&&he&&$.length>0&&!Y,draw(p,R){if(!f||!f.ready())return;ae+=R,W*=Math.exp(-R/400);let A=Math.min(1,R/220);P.x+=(P.tx*12-P.x)*A,P.y+=(-P.ty*7-P.y)*A,Me(R)},quality(p){ee=p,f&&!Y&&O&&f.resize(r.width,r.height,ee)},receive(p){switch(p.type){case"resize":p.width>=1&&p.height>=1&&p.slots&&p.slots.length===ve&&(O=p.width,V=p.height,ce=lt(O,V,p.ratio),r.width=Math.round(O*ce),r.height=Math.round(V*ce),f&&!Y&&f.resize(r.width,r.height,ee),z(p.slots));break;case"visible":he=p.visible;break;case"theme":X=p.dark?be.dark:be.light,Te();break;case"motion":p.still!==_&&(_=p.still,_&&(W=1,y.fill(0),s.clear(),Object.assign(P,{x:0,y:0}),$.length&&M()));break;case"focus":oe=p.index>=0&&p.index<ve?p.index:-1;break;case"pointer":P.tx=Math.max(-1,Math.min(1,p.x)),P.ty=Math.max(-1,Math.min(1,p.y));return;case"park":he=!1,g=!1,s.clear(),f&&!Y&&f.release();return;case"lose":{let R=a&&n.getExtension("WEBGL_lose_context");R&&(R.loseContext(),setTimeout(()=>R.restoreContext(),400));return}default:}H()},gpuTimes(p){f&&f.readTimes&&f.readTimes(p)},renderer:a?We(n):null}}var kt=[1,.8,.66,.5],qe=90,rn=30;function So({debug:e=!1}={}){let t=[],r=typeof requestAnimationFrame=="function"?x=>requestAnimationFrame(x):x=>setTimeout(()=>x(performance.now()),16.666666666666668),a=new Float32Array(qe),n=0,u=0,f=0,o=0,s=0,d=0,i=e?{intervals:new Float32Array(8192),work:new Float32Array(8192),count:0,late:[]}:null;function c(x){if(++d<rn||(a[o++]=x,o<qe))return;let v=1/0,w=0;for(let T=0;T<qe;T++)v=Math.min(v,a[T]);for(let T=0;T<qe;T++)w+=a[T]>v*1.6?1:0;o=0,s=w<qe/50?s+1:0;let y=w>qe/8?Math.min(kt.length-1,f+1):s>=3?Math.max(0,f-1):f;if(y!==f){f=y,s=0,d=0;for(let T=0;T<t.length;T++)t[T].quality(kt[f])}}function l(x){let v=!1;n=0;for(let T=0;T<t.length;T++)v=v||t[T].running();if(!v){u=0,d=0;return}if(n=r(l),u&&x-u<9.2)return;let w=u?x-u:0,y=i?performance.now():0;u=x,w&&c(w);for(let T=0;T<t.length;T++)t[T].running()&&t[T].draw(x,Math.min(w||1e3/60,100));i&&w&&(i.intervals[i.count%8192]=w,i.work[i.count%8192]=performance.now()-y,i.count+=1,w>25&&i.late.length<256&&i.late.push(Math.round(performance.timeOrigin+x),Math.round(w)))}return{add(x){t.push(x),x.quality(kt[f])},remove(x){let v=t.indexOf(x);v>=0&&t.splice(v,1)},wake(){n||(n=r(l))},stats(){if(!i)return null;let x=Math.min(i.count,8192),v={intervals:i.intervals.slice(0,x),work:i.work.slice(0,x),late:i.late,scale:kt[f]};return i.count=0,i.late=[],v}}}var an=typeof WorkerGlobalScope<"u"?self.location.href:(document.currentScript||{}).src;function sn(e){let t=new URL("hero-2d.js",an).href;if(typeof importScripts=="function")importScripts(t),e(self.IntroAIHero2D);else{let r=document.createElement("script");r.src=t,r.onload=()=>e(window.IntroAIHero2D),document.head.append(r)}}function Fo(e){let t=null,r=!1,a=null,n=null,u=null,f=()=>(t=t||So({debug:r}),t),o=()=>f().wake();function s(c){if(c.type==="init")if(r=c.debug,a&&f().remove(a),a=c.flat?null:go(e,{...c,wake:o}),a)f().add(a);else if(!c.flat&&!c.canvas.getContext("2d"))e({type:"canvas"});else{let l=[c];n=x=>l.push(x),sn(x=>{n=x(e),l.forEach(n)})}else n?n(c):a&&(a.receive(c),o())}function d(c){c.type==="init"?(r=c.debug,u=Ro(e,{...c,wake:o}),u?f().add(u):e({view:"map",type:"fail"})):u&&(u.receive(c),o())}function i(){let c=[],l=[];a&&a.gpuTimes(c),u&&u.gpuTimes(l),e({view:"stats",type:"stats",...t?t.stats():{},gpu:c,mapGpu:l,renderer:a?a.renderer:u?u.renderer:n?"2d":null})}return function(l){l.type==="stats"?r&&i():l.view==="map"?d(l):s(l)}}if(typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope){let e=Fo(t=>self.postMessage(t));self.onmessage=t=>e(t.data)}else window.IntroAIHeroRender=Fo;})();
