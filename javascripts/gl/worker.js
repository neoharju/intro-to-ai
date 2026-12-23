import{a as Be,c as ze}from"./chunks/chunk-J4Q5TKEW.js";import{B as $e,a as de,c as Te,d as Ce,e as Ie,f as Me,g as ke,l as Re,m as xe,n as ne,o as Se,p as Oe,q as He,r as Ue,s as Ge,t as pe,u as De,v as ye}from"./chunks/chunk-UVTULBTX.js";var Ve=3.5,je=.2,Xe=.1,We=1.18;function qe(e,l,T,t,f){let h=e[3]*l+e[7]*T+e[11]*t+e[15];f[0]=(e[0]*l+e[4]*T+e[8]*t+e[12])/h,f[1]=(e[1]*l+e[5]*T+e[9]*t+e[13])/h,f[2]=(e[2]*l+e[6]*T+e[10]*t+e[14])/h}function Ye({target:e=[0,0,0],points:l=[[-1,-1,-1],[1,1,1]],margin:T=.9,azimuth:t=0,elevation:f=.6,minElevation:h=.1,maxElevation:x=1.45,fov:g=.62,sway:r=.14,period:G=24}={}){let m=Math.max(...l.map(i=>Math.hypot(i[0]-e[0],i[1]-e[1],i[2]-e[2]))),a={azimuth:t,elevation:f,distance:1},s={azimuth:t,elevation:f,distance:1},d={azimuth:t,elevation:f,distance:1},R=new Map,v=new Float32Array(3),n=Float32Array.from(e),b=Float32Array.of(0,1,0),k=!1,c=Ve,A=0,N=0,u=0,p=0,y={width:1,height:1},U={min:.5,max:1.8},w={view:de(),projection:de(),viewProj:de(),inverse:de(),eye:v,center:n,fov:g,near:.1,far:100,get azimuth(){return d.azimuth+L()},get elevation(){return d.elevation},get distance(){return d.distance},setStill(i){k=i},resize:V,update:se,input:K,ray:Y,home:P};function L(){return r*A*Math.sin(2*Math.PI*N/G)}function O(){let i=Math.cos(a.elevation),S=-i*Math.sin(a.azimuth),_=-Math.sin(a.elevation),E=-i*Math.cos(a.azimuth),I=Math.hypot(E,S)||1,F=-E/I,X=S/I;return{fx:S,fy:_,fz:E,rx:F,rz:X,ux:-_*X,uy:X*S-F*E,uz:_*F}}function $(i,S,_,E){let I=Math.tan(g/2),F=1/0,X=-1/0,J=1/0,ue=-1/0;for(let ee=0;ee<l.length;ee++){let te=l[ee][0]-_[0]+E.fx*i,le=l[ee][1]-_[1]+E.fy*i,fe=l[ee][2]-_[2]+E.fz*i,oe=te*E.fx+le*E.fy+fe*E.fz;if(oe<=.01)return null;let ve=(te*E.rx+fe*E.rz)/(oe*I*S),me=(te*E.ux+le*E.uy+fe*E.uz)/(oe*I);F=Math.min(F,ve),X=Math.max(X,ve),J=Math.min(J,me),ue=Math.max(ue,me)}return[F,X,J,ue]}function V(i,S){let _=i/S,E=O(),I=Float32Array.from(e),F=.01,X=m*40;for(let ee=0;ee<3;ee++){F=.01,X=m*40;for(let ve=0;ve<40;ve++){let me=(F+X)/2,we=$(me,_,I,E);we&&Math.max(-we[0],we[1],-we[2],we[3])<=T?X=me:F=me}let te=$(X,_,I,E),le=Math.tan(g/2)*X,fe=(te[0]+te[1])/2*le*_,oe=(te[2]+te[3])/2*le;I[0]+=E.rx*fe+E.ux*oe,I[1]+=E.uy*oe,I[2]+=E.rz*fe+E.uz*oe}n.set(I);let J=X,ue=J/a.distance;y={width:i,height:S},a.distance=J,s.distance*=ue,d.distance*=ue,U={min:J*.42,max:J*1.7},w.near=Math.max(.01,J-m*3),w.far=J+m*4}function C(){let i=L();d.azimuth+=i,s.azimuth+=i,A=0,c=0}function P(){C(),s.azimuth=a.azimuth,s.elevation=a.elevation,s.distance=a.distance,u=0}function D(i,S){s.azimuth-=i/y.width*Math.PI*1.15,s.elevation=xe(s.elevation+S/y.height*Math.PI*.6,h,x)}function H(i){s.distance=xe(s.distance*i,U.min,U.max)}function K(i){switch(i.kind){case"down":return C(),u=0,R.set(i.pointerId,{x:i.x,y:i.y,vx:0,t:i.t}),R.size===2&&(p=Z()),!0;case"move":{let S=R.get(i.pointerId);if(!S)return!1;if(c=0,R.size===1){let _=Math.max(1,i.t-S.t);D(i.x-S.x,i.y-S.y),S.vx=(i.x-S.x)/_}if(S.x=i.x,S.y=i.y,S.t=i.t,R.size===2){let _=Z();p>0&&_>0&&H(p/_),p=_}return!0}case"up":{let S=R.get(i.pointerId);return S&&R.size===1&&!k&&i.t-S.t<60&&(u=xe(-S.vx*1e3/y.width*Math.PI*1.15,-4,4)),R.delete(i.pointerId),p=0,c=0,!0}case"wheel":return C(),H(Math.exp(xe(i.delta,-400,400)*.0016)),!0;case"key":return C(),i.key==="ArrowLeft"?s.azimuth+=je:i.key==="ArrowRight"?s.azimuth-=je:i.key==="ArrowUp"?s.elevation=xe(s.elevation+Xe,h,x):i.key==="ArrowDown"?s.elevation=xe(s.elevation-Xe,h,x):i.key==="+"||i.key==="="?H(1/We):i.key==="-"||i.key==="_"?H(We):(i.key==="0"||i.key==="Home")&&P(),!0;default:return!1}}function Z(){let i=0,S=0,_=!0,E=0;return R.forEach(I=>{_?(i=I.x,S=I.y,_=!1):E=Math.hypot(I.x-i,I.y-S)}),E}function se(i){let S=R.size>0,_=!1;if(u&&!S&&(s.azimuth+=u*i,u*=Math.exp(-3.2*i),Math.abs(u)<.01&&(u=0),_=!0),k)d.azimuth=s.azimuth,d.elevation=s.elevation,d.distance=s.distance,A=0;else{let F=S?16:7;d.azimuth=Re(d.azimuth,s.azimuth,F,i),d.elevation=Re(d.elevation,s.elevation,F,i),d.distance=Re(d.distance,s.distance,F,i),_=_||Math.abs(d.azimuth-s.azimuth)>1e-4||Math.abs(d.elevation-s.elevation)>1e-4||Math.abs(d.distance-s.distance)>1e-4*s.distance,c+=i,!S&&c>Ve&&r>0&&(A=Math.min(1,A+i/2.5),N+=i,_=!0)}let E=d.azimuth+L(),I=Math.cos(d.elevation);return v[0]=n[0]+d.distance*I*Math.sin(E),v[1]=n[1]+d.distance*Math.sin(d.elevation),v[2]=n[2]+d.distance*I*Math.cos(E),Me(w.view,v,n,b),Ce(w.projection,g,y.width/y.height,w.near,w.far),Te(w.viewProj,w.projection,w.view),ke(w.inverse,w.viewProj),_}function Y(i,S,_,E){let I=2*i/y.width-1,F=1-2*S/y.height;qe(w.inverse,I,F,-1,_),qe(w.inverse,I,F,1,E),E[0]-=_[0],E[1]-=_[1],E[2]-=_[2];let X=Math.hypot(E[0],E[1],E[2])||1;E[0]/=X,E[1]/=X,E[2]/=X}return w}var q=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DShadow;
`;var ce=`
layout(std140) uniform Frame {
  mat4 uView;
  mat4 uProj;
  mat4 uViewProj;
  mat4 uLightViewProj;
  vec4 uCamera;       // xyz: position of the camera, w: time in seconds
  vec4 uLightDir;     // xyz: towards the key light, w: its intensity
  vec4 uLightColor;   // rgb: its colour, w: width of the penumbra per unit of depth (in shadow-map texels)
  vec4 uViewport;     // xy: size of the target in pixels, zw: 1 / size
  vec4 uShadow;       // x: 1 / size of the shadow map, y: depth bias, z: 1 with shadows, w: how dark they get
  vec4 uEnv[10];      // the studio: five lobes, each (axis, sharpness), (amplitude, 0)
  vec4 uPoint[8];     // four point lights, each (position, range), (colour x intensity, 0)
  vec4 uBackdrop;     // rgb: linear colour of the floor and the background, w: 1 in the dark theme
  vec4 uFog;          // rgb: colour of the distance, w: density
  vec4 uFloor;        // x: height of the floor, y: radius of its pool of light, z: strength of the pool,
                      // w: number of point lights
  vec4 uFootprint;    // the contact shadow on the floor: centre (x, z) and half-size (x, z) of what stands on it
  vec4 uFootprint2;   // x: its strength, y: its reach, z: how far shadows can fall beyond it, w: unused
  vec4 uMisc;         // x: exposure, y: 1 under reduced motion, z: normal offset of the shadow lookup
                      // (world units), w: unused
  vec4 uSH[9];        // the studio's diffuse light as nine spherical harmonics (environment.js), ready to sum
};
`,Ne=`
const float PI = 3.14159265359;

struct Material {
  vec3 albedo;
  float roughness;
  float metalness;
  vec3 emissive;
  float ao;
};

// Interleaved gradient noise (Jimenez): a per-pixel rotation for the shadow samples, without a noise texture.
float ign(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}

float D_GGX(float NoH, float a) {
  float a2 = a * a;
  float f = (NoH * a2 - NoH) * NoH + 1.0;
  return a2 / (PI * f * f);
}

float V_SmithGGXCorrelated(float NoV, float NoL, float a) {
  float a2 = a * a;
  float v = NoL * sqrt(NoV * NoV * (1.0 - a2) + a2);
  float l = NoV * sqrt(NoL * NoL * (1.0 - a2) + a2);
  return 0.5 / max(v + l, 1e-5);
}

vec3 F_Schlick(vec3 f0, float VoH) {
  float f = pow(1.0 - VoH, 5.0);
  return f0 + (1.0 - f0) * f;
}

// The scale and bias of F0 in the split-sum environment BRDF (Karis's analytic fit).
vec2 envBRDF(float roughness, float NoV) {
  const vec4 c0 = vec4(-1.0, -0.0275, -0.572, 0.022);
  const vec4 c1 = vec4(1.0, 0.0425, 1.04, -0.04);
  vec4 r = roughness * c0 + c1;
  float a004 = min(r.x * r.x, exp2(-9.28 * NoV)) * r.x + r.y;
  return vec2(-1.04, 1.04) * a004 + r.zw;
}

// The irradiance of the studio on a surface of normal n, from its spherical harmonics.
vec3 irradiance(vec3 n) {
  return max(uSH[0].rgb + uSH[1].rgb * n.y + uSH[2].rgb * n.z + uSH[3].rgb * n.x + uSH[4].rgb * (n.x * n.y)
    + uSH[5].rgb * (n.y * n.z) + uSH[6].rgb * (3.0 * n.z * n.z - 1.0) + uSH[7].rgb * (n.x * n.z)
    + uSH[8].rgb * (n.x * n.x - n.y * n.y), vec3(0.0));
}

// The integral of a lobe times a normalized Gaussian of sharpness s2 around r.
vec3 sgFiltered(vec4 lobe, vec3 amplitude, vec3 r, float s2) {
  float m = length(lobe.w * lobe.xyz + s2 * r);
  float inner = exp(m - lobe.w - s2) * (1.0 - exp(-2.0 * m)) / m;
  float normal = s2 / (1.0 - exp(-2.0 * s2));
  return amplitude * inner * normal;
}

// Percentage-closer soft shadows: the average depth of the blockers found near the point sets how wide the filter
// is, so that a shadow is sharp where an object touches what it shadows and softer further away.
uniform sampler2DShadow uShadowMap;
uniform sampler2D uShadowDepth;

const vec2 DISK[16] = vec2[16](
  vec2(-0.94201624, -0.39906216), vec2(0.94558609, -0.76890725), vec2(-0.09418410, -0.92938870),
  vec2(0.34495938, 0.29387760), vec2(-0.91588581, 0.45771432), vec2(-0.81544232, -0.87912464),
  vec2(-0.38277543, 0.27676845), vec2(0.97484398, 0.75648379), vec2(0.44323325, -0.97511554),
  vec2(0.53742981, -0.47373420), vec2(-0.26496911, -0.41893023), vec2(0.79197514, 0.19090188),
  vec2(-0.24188840, 0.99706507), vec2(-0.81409955, 0.91437590), vec2(0.19984126, 0.78641367),
  vec2(0.14383161, -0.14100790));

float shadowAt(vec3 position, vec3 normal) {
  if (uShadow.z < 0.5) {
    return 1.0;
  }

  vec3 lit = position + normal * uMisc.z;
  vec4 clip = uLightViewProj * vec4(lit, 1.0);
  vec3 coord = clip.xyz / clip.w * 0.5 + 0.5;

  if (coord.x <= 0.0 || coord.y <= 0.0 || coord.x >= 1.0 || coord.y >= 1.0 || coord.z >= 1.0) {
    return 1.0;
  }

  float depth = coord.z - uShadow.y;
  float angle = ign(gl_FragCoord.xy) * 6.2831853;
  mat2 spin = mat2(cos(angle), sin(angle), -sin(angle), cos(angle));
  float search = 14.0 * uShadow.x;
  float blockers = 0.0;
  float sum = 0.0;

  // The search for blockers: six taps; none means the point is lit, and nothing more is read.
  for (int i = 0; i < 6; i++) {
    float d = texture(uShadowDepth, coord.xy + spin * DISK[i * 2 + 1] * search).r;

    if (d < depth) {
      blockers += 1.0;
      sum += d;
    }
  }

  if (blockers < 0.5) {
    return 1.0;
  }

  float penumbra = clamp((depth - sum / blockers) * uLightColor.w, 1.2, 16.0) * uShadow.x;
  float light = 0.0;

  // Twelve filtered taps (each a bilinear 2x2 comparison), turned per pixel.
  for (int i = 0; i < 12; i++) {
    light += texture(uShadowMap, vec3(coord.xy + spin * DISK[i] * penumbra, depth));
  }

  return light / 12.0;
}

// The light of one direction (the key light or a point light) on the material: a soft diffuse (wrapped a little
// around the terminator) and the GGX lobe.
vec3 brdf(Material m, vec3 n, vec3 v, vec3 l, vec3 radiance) {
  vec3 h = normalize(v + l);
  float NoLraw = dot(n, l);
  float NoL = max(NoLraw, 0.0);
  float NoV = max(dot(n, v), 1e-4);
  float NoH = max(dot(n, h), 0.0);
  float VoH = max(dot(v, h), 0.0);
  float a = max(m.roughness * m.roughness, 0.002);
  vec3 f0 = mix(vec3(0.04), m.albedo, m.metalness);
  vec3 F = F_Schlick(f0, VoH);
  vec3 specular = D_GGX(NoH, a) * V_SmithGGXCorrelated(NoV, NoL, a) * F * NoL;
  float wrap = max((NoLraw + 0.25) / 1.25, 0.0);
  vec3 diffuse = (1.0 - F) * (1.0 - m.metalness) * m.albedo / PI * wrap;
  return (diffuse + specular) * radiance;
}

// Everything that lights a point of a surface: emission, the key light (with its shadow), the point lights and
// the studio, with the ambient occlusion of the material on the studio's light.
vec3 shade(Material m, vec3 position, vec3 n, vec3 v, float shadow) {
  vec3 color = m.emissive;

  color += brdf(m, n, v, uLightDir.xyz, uLightColor.rgb * uLightDir.w) * shadow;

  for (int i = 0; i < 4; i++) {
    if (float(i) >= uFloor.w) {
      break;
    }

    vec3 toLight = uPoint[2 * i].xyz - position;
    float d2 = dot(toLight, toLight);
    float range = uPoint[2 * i].w;
    float window = clamp(1.0 - (d2 * d2) / (range * range * range * range), 0.0, 1.0);

    color += brdf(m, n, v, toLight * inversesqrt(d2), uPoint[2 * i + 1].rgb) * window * window / (d2 + 1.0);
  }

  float NoV = max(dot(n, v), 1e-4);
  float a = max(m.roughness * m.roughness, 0.002);
  vec3 r = reflect(-v, n);
  // The GGX lobe as a Gaussian around the reflected ray, warped by the view angle.
  float sharpness = min(2.0 / (a * a) / (4.0 * NoV), 6000.0);
  vec3 radiance = vec3(0.0);

  for (int i = 0; i < 5; i++) {
    radiance += sgFiltered(uEnv[2 * i], uEnv[2 * i + 1].rgb, r, sharpness);
  }

  vec3 f0 = mix(vec3(0.04), m.albedo, m.metalness);
  vec2 ab = envBRDF(m.roughness, NoV);
  // Lagarde's specular occlusion from the ambient occlusion.
  float specularAo = clamp(pow(NoV + m.ao, exp2(-16.0 * a - 1.0)) - 1.0 + m.ao, 0.0, 1.0);

  color += irradiance(n) * m.albedo * (1.0 - m.metalness) / PI * m.ao;
  color += radiance * (f0 * ab.x + ab.y) * specularAo;

  float distance = length(uCamera.xyz - position);

  return mix(uFog.rgb, color, exp(-uFog.w * distance));
}

// A colour of the palette (sRGB, 0..1) as linear albedo.
vec3 toLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c));
}
`,be=`
layout(location = 0) out vec4 outColor;

void writeColor(vec3 color, float alpha) {
  color = max(color, vec3(0.0));
  outColor = vec4(color / (1.0 + max(max(color.r, color.g), color.b)), alpha);
}
`,_e=`${q}
out vec2 vUv;

void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`,Qe=`${q}
void main() {
}
`;var Ke=`
vec3 decode(vec3 c) {
  return c / max(1.0 - max(max(c.r, c.g), c.b), 1e-3);
}
`,vt=`${q}${Ke}
uniform sampler2D uSource;
uniform vec2 uTexel;
uniform int uFirst;
in vec2 vUv;
out vec4 outColor;

vec3 tap(vec2 offset) {
  vec3 c = texture(uSource, vUv + uTexel * offset).rgb;
  return uFirst == 1 ? min(decode(c), vec3(64.0)) : c;
}

float weight(vec3 c) {
  return 1.0 / (1.0 + dot(c, vec3(0.2126, 0.7152, 0.0722)));
}

void main() {
  vec3 a = tap(vec2(-2.0, 2.0));
  vec3 b = tap(vec2(0.0, 2.0));
  vec3 c = tap(vec2(2.0, 2.0));
  vec3 d = tap(vec2(-2.0, 0.0));
  vec3 e = tap(vec2(0.0, 0.0));
  vec3 f = tap(vec2(2.0, 0.0));
  vec3 g = tap(vec2(-2.0, -2.0));
  vec3 h = tap(vec2(0.0, -2.0));
  vec3 i = tap(vec2(2.0, -2.0));
  vec3 j = tap(vec2(-1.0, 1.0));
  vec3 k = tap(vec2(1.0, 1.0));
  vec3 l = tap(vec2(-1.0, -1.0));
  vec3 m = tap(vec2(1.0, -1.0));
  vec3 color;

  if (uFirst == 1) {
    vec3 g0 = (j + k + l + m) * 0.25;
    vec3 g1 = (a + b + d + e) * 0.25;
    vec3 g2 = (b + c + e + f) * 0.25;
    vec3 g3 = (d + e + g + h) * 0.25;
    vec3 g4 = (e + f + h + i) * 0.25;
    float w0 = weight(g0) * 0.5;
    float w1 = weight(g1) * 0.125;
    float w2 = weight(g2) * 0.125;
    float w3 = weight(g3) * 0.125;
    float w4 = weight(g4) * 0.125;
    color = (g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3 + g4 * w4) / (w0 + w1 + w2 + w3 + w4);
  } else {
    color = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  }

  outColor = vec4(color, 1.0);
}
`,wt=`${q}
uniform sampler2D uSource;
uniform vec2 uTexel;
in vec2 vUv;
out vec4 outColor;

void main() {
  vec2 d = uTexel;
  vec3 c = texture(uSource, vUv).rgb * 4.0;
  c += (texture(uSource, vUv + vec2(-d.x, 0.0)).rgb + texture(uSource, vUv + vec2(d.x, 0.0)).rgb
      + texture(uSource, vUv + vec2(0.0, -d.y)).rgb + texture(uSource, vUv + vec2(0.0, d.y)).rgb) * 2.0;
  c += texture(uSource, vUv + vec2(-d.x, -d.y)).rgb + texture(uSource, vUv + vec2(d.x, -d.y)).rgb
      + texture(uSource, vUv + vec2(-d.x, d.y)).rgb + texture(uSource, vUv + vec2(d.x, d.y)).rgb;
  outColor = vec4(c / 16.0, 1.0);
}
`,xt=`${q}${Ke}${Be}
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform float uExposure;
uniform float uBloomStrength;
uniform float uVignette;
uniform float uSeed;
in vec2 vUv;
out vec4 outColor;

vec3 toSrgb(vec3 c) {
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

void main() {
  vec3 color = decode(texture(uScene, vUv).rgb);

  if (uBloomStrength > 0.0) {
    color = mix(color, texture(uBloom, vUv).rgb, uBloomStrength);
  }

  vec2 centred = vUv - 0.5;
  color *= 1.0 - uVignette * dot(centred, centred) * 2.0;
  color = toSrgb(clamp(agx(color * uExposure), 0.0, 1.0));

  // Triangular dither of one step of 8 bits, so that gradients do not band.
  vec2 p = gl_FragCoord.xy + uSeed;
  float n = fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453) + fract(sin(dot(p, vec2(39.3468, 11.135))) * 24634.6345) - 1.0;
  outColor = vec4(color + n / 255.0, 1.0);
}
`,yt=6;function Ze(e,l){let T={down:ne(e,_e,vt,{uSource:0}),up:ne(e,_e,wt,{uSource:0}),composite:ne(e,_e,xt,{uScene:0,uBloom:1})},t=e.createVertexArray(),f=l.floatTargets,h={width:0,height:0},x=null;function g(){Object.values(T).forEach(n=>Se(e,n))}function r(){x&&(e.deleteFramebuffer(x.msaa),e.deleteFramebuffer(x.resolve),e.deleteRenderbuffer(x.color),e.deleteRenderbuffer(x.depth),e.deleteTexture(x.scene),x.levels.forEach(n=>{e.deleteFramebuffer(n.framebuffer),e.deleteTexture(n.texture)}),x=null)}function G(n,b){let k=[],c=n,A=b;for(let N=0;N<yt&&Math.min(c,A)>24;N++){c=Math.max(1,c>>1),A=Math.max(1,A>>1);let u=pe(e,{width:c,height:A,internalFormat:e.R11F_G11F_B10F,format:e.RGB,type:e.HALF_FLOAT}),p=ye(e,u);if(p||(e.deleteTexture(u),u=pe(e,{width:c,height:A,internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}),p=ye(e,u)),!p){e.deleteTexture(u);break}k.push({texture:u,framebuffer:p,width:c,height:A})}return k}function m(n,b){if(n===h.width&&b===h.height&&x)return!0;r(),h={width:n,height:b};let k=f?e.RGBA16F:e.RGBA8,c=Math.min(4,l.maxSamples),A=De(e,k,n,b,c),N=De(e,e.DEPTH_COMPONENT24,n,b,c),u=ye(e,A,N),p=pe(e,{width:n,height:b,internalFormat:k,format:e.RGBA,type:f?e.HALF_FLOAT:e.UNSIGNED_BYTE}),y=ye(e,p);return x={color:A,depth:N,msaa:u,scene:p,resolve:y,levels:f?G(n,b):[]},!!(u&&y)}function a(n){e.bindFramebuffer(e.FRAMEBUFFER,x.msaa),e.viewport(0,0,h.width,h.height),e.clearColor(n[0],n[1],n[2],0),e.clearDepth(1),e.depthMask(!0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT)}function s(n,b,k,c,A,N){e.bindFramebuffer(e.FRAMEBUFFER,c),e.viewport(0,0,A,N),e.useProgram(n.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,b),e.uniform2f(n.uniforms.uTexel,k[0],k[1]),e.drawArrays(e.TRIANGLES,0,3)}let d=new Float32Array(2);function R(n,b,{exposure:k,bloom:c,vignette:A,seed:N}){let{levels:u}=x;e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.bindFramebuffer(e.READ_FRAMEBUFFER,x.msaa),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,x.resolve),e.blitFramebuffer(0,0,h.width,h.height,0,0,h.width,h.height,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.bindVertexArray(t);let p=c>0&&u.length>1;if(p){let U=T.down;e.useProgram(U.program);for(let w=0;w<u.length;w++){let L=w===0?x.scene:u[w-1].texture,O=w===0?h:u[w-1];e.useProgram(U.program),e.uniform1i(U.uniforms.uFirst,w===0?1:0),d[0]=1/O.width,d[1]=1/O.height,s(U,L,d,u[w].framebuffer,u[w].width,u[w].height)}e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE);for(let w=u.length-1;w>0;w--)d[0]=1/u[w].width,d[1]=1/u[w].height,s(T.up,u[w].texture,d,u[w-1].framebuffer,u[w-1].width,u[w-1].height);e.disable(e.BLEND)}let y=T.composite;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,n,b),e.useProgram(y.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,x.scene),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,p?u[0].texture:x.scene),e.uniform1f(y.uniforms.uExposure,k),e.uniform1f(y.uniforms.uBloomStrength,p?c/u.length:0),e.uniform1f(y.uniforms.uVignette,A),e.uniform1f(y.uniforms.uSeed,N),e.drawArrays(e.TRIANGLES,0,3)}function v(){r(),Object.values(T).forEach(n=>e.deleteProgram(n.program)),e.deleteVertexArray(t)}return{finish:g,resize:m,begin:a,end:R,dispose:v,get size(){return h}}}var Et=.075;function Je(e,l){let T=pe(e,{width:l,height:l,internalFormat:e.DEPTH_COMPONENT24,format:e.DEPTH_COMPONENT,type:e.UNSIGNED_INT,filter:e.NEAREST}),t=ye(e,null,T),f=e.createSampler(),h=e.createSampler(),x=de(),g=de(),r=new Float32Array(3),G=new Float32Array(3),m={size:l,viewProj:de(),penumbra:0,texel:0,ok:!!t,fit:a,begin:s,bind:d,dispose:R};[[f,e.LINEAR],[h,e.NEAREST]].forEach(([v,n])=>{e.samplerParameteri(v,e.TEXTURE_MIN_FILTER,n),e.samplerParameteri(v,e.TEXTURE_MAG_FILTER,n),e.samplerParameteri(v,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.samplerParameteri(v,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}),e.samplerParameteri(f,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.samplerParameteri(f,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);function a(v,n,b){let k=b*.25,c=b*4;r[0]=n[0]+v[0]*b*2,r[1]=n[1]+v[1]*b*2,r[2]=n[2]+v[2]*b*2,G[0]=0,G[1]=Math.abs(v[1])>.99?0:1,G[2]=Math.abs(v[1])>.99?1:0,Me(x,r,n,G),Ie(g,-b,b,-b,b,k,c),Te(m.viewProj,g,x),m.texel=2*b/l,m.penumbra=(c-k)*Et/m.texel}function s(){e.bindFramebuffer(e.FRAMEBUFFER,t),e.viewport(0,0,l,l),e.depthMask(!0),e.clearDepth(1),e.clear(e.DEPTH_BUFFER_BIT),e.enable(e.DEPTH_TEST),e.depthFunc(e.LESS),e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(1.6,2.5)}function d(v,n){e.activeTexture(e.TEXTURE0+v),e.bindTexture(e.TEXTURE_2D,T),e.bindSampler(v,f),e.activeTexture(e.TEXTURE0+n),e.bindTexture(e.TEXTURE_2D,T),e.bindSampler(n,h)}function R(){e.deleteFramebuffer(t),e.deleteTexture(T),e.deleteSampler(f),e.deleteSampler(h)}return m}var et="IntroAI 3D Inter",Q=44,tt=7,he=512,it="\u2190\u2191\u2192\u2193",bt=`${Array.from({length:95},(e,l)=>String.fromCharCode(32+l)).join("")}\u2212\xD7\xB7\u2013${it}`,Fe=16,Ft=`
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
`,ct=`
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
`,gt=`${ct}${be}
void main() {
  vec4 c = glyph();

  if (c.a < 0.004) {
    discard;
  }

  writeColor(c.rgb, c.a);
}
`,At=`${ct}
layout(location = 0) out vec4 outColor;

void main() {
  vec4 c = glyph();

  if (c.a < 0.004) {
    discard;
  }

  outColor = c;
}
`,ge=1e20;function ot(e,l,T,t,f,h,x){for(let r=0;r<t;r++)f[r]=e[l+r*T];h[0]=0,x[0]=-ge,x[1]=ge;let g=0;for(let r=1;r<t;r++){let G=(f[r]+r*r-(f[h[g]]+h[g]*h[g]))/(2*r-2*h[g]);for(;G<=x[g];)g-=1,G=(f[r]+r*r-(f[h[g]]+h[g]*h[g]))/(2*r-2*h[g]);g+=1,h[g]=r,x[g]=G,x[g+1]=ge}g=0;for(let r=0;r<t;r++){for(;x[g+1]<r;)g+=1;e[l+r*T]=(r-h[g])*(r-h[g])+f[h[g]]}}function rt(e,l,T,t){for(let f=0;f<l;f++)ot(e,f,l,T,t.f,t.v,t.z);for(let f=0;f<T;f++)ot(e,f*l,1,l,t.f,t.v,t.z)}function at(e,l){return(typeof OffscreenCanvas=="function"?new OffscreenCanvas(e,l):Object.assign(document.createElement("canvas"),{width:e,height:l})).getContext("2d",{willReadFrequently:!0})}function Tt(e,l,T,t,f){let h={"\u2191":0,"\u2192":Math.PI/2,"\u2193":Math.PI,"\u2190":-Math.PI/2}[l];e.save(),e.translate(T,t),e.rotate(h),e.beginPath(),e.moveTo(0,-.36*f),e.lineTo(.27*f,-.07*f),e.lineTo(.085*f,-.07*f),e.lineTo(.085*f,.34*f),e.lineTo(-.085*f,.34*f),e.lineTo(-.085*f,-.07*f),e.lineTo(-.27*f,-.07*f),e.closePath(),e.fill(),e.restore()}async function st(e,l=1500){let T="sans-serif";if(e&&typeof FontFace=="function"&&self.fonts)try{let c=new FontFace(et,`url(${e})`,{weight:"100 900"});await Promise.race([c.load(),new Promise((A,N)=>setTimeout(N,l))]),self.fonts.add(c),T=`"${et}", sans-serif`}catch{}let t=`500 ${Q}px ${T}`,f=at(8,8),h=new Map,x=tt+1,g=0,r=0,G=0;f.font=t;let m=[...bt].map(c=>{let A=it.includes(c),N=f.measureText(c===" "?"n":c),u=Math.ceil(A?.3*Q:N.actualBoundingBoxLeft),p=Math.ceil(A?.3*Q:N.actualBoundingBoxRight),y=Math.ceil(A?.62*Q:N.actualBoundingBoxAscent),U=Math.ceil(A?.1*Q:N.actualBoundingBoxDescent),w=A?.72*Q:f.measureText(c).width,L=c===" "?0:u+p+2*x,O=c===" "?0:y+U+2*x;g+L>he&&(g=0,r+=G,G=0);let $={char:c,arrow:A,left:u,right:p,ascent:y,descent:U,advance:w,width:L,height:O,x:g,y:r};return g+=L,G=Math.max(G,O),$}),a=r+G,s=at(he,a);s.font=t,s.fillStyle="#fff",s.textBaseline="alphabetic",m.forEach(c=>{c.width&&(c.arrow?Tt(s,c.char,c.x+x+c.left,c.y+x+c.ascent-.26*Q,Q):s.fillText(c.char,c.x+x+c.left,c.y+x+c.ascent))});let d=s.getImageData(0,0,he,a).data,R=new Uint8Array(he*a),v=Math.max(...m.map(c=>Math.max(c.width,c.height))),n=new Float64Array(v*v),b=new Float64Array(v*v),k={f:new Float64Array(v),v:new Uint16Array(v),z:new Float64Array(v+1)};return m.forEach(c=>{let{width:A,height:N}=c;if(h.set(c.char,{advance:c.advance/Q,x0:-(c.left+x)/Q,x1:(c.right+x)/Q,y0:-(c.descent+x)/Q,y1:(c.ascent+x)/Q,u0:c.x/he,v0:c.y/a,u1:(c.x+A)/he,v1:(c.y+N)/a,blank:!A}),!!A){for(let u=0;u<N;u++)for(let p=0;p<A;p++){let y=d[4*((c.y+u)*he+c.x+p)+3]/255,U=u*A+p;n[U]=y===1?0:y===0?ge:Math.max(0,.5-y)**2,b[U]=y===1?ge:y===0?0:Math.max(0,y-.5)**2}rt(n,A,N,k),rt(b,A,N,k);for(let u=0;u<N;u++)for(let p=0;p<A;p++){let y=u*A+p,U=Math.sqrt(n[y])-Math.sqrt(b[y]);R[(c.y+u)*he+c.x+p]=Math.round(255*Math.min(1,Math.max(0,.5-U/(2*tt))))}}}),{width:he,height:a,data:R,glyphs:h}}function ut(e,l){let T=`${q}${ce}${Ft}`,t={uAtlas:5},f=new Set,h=null,x=null;function g(){h={world:ne(e,T,`${q}${ce}${gt}`,t),overlay:ne(e,T,`${q}${ce}${At}`,t)},e.pixelStorei(e.UNPACK_ALIGNMENT,1),x=pe(e,{width:l.width,height:l.height,internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,data:l.data}),e.pixelStorei(e.UNPACK_ALIGNMENT,4),f.forEach(m=>m())}function r(m){let a=new Float32Array(m*Fe),s=Fe*4,d=new Int8Array(24),R=null,v=null,n=0,b=-1;function k(){R=Oe(e,e.ARRAY_BUFFER,a.byteLength,e.DYNAMIC_DRAW),v=He(e,[3,4,5,6].map((u,p)=>({buffer:R,location:u,size:4,stride:s,offset:p*16,divisor:1}))),b=-1}k(),f.add(k);function c(u,p,y,U,w,L,O,$,V){let C=l.glyphs.get(u)||l.glyphs.get("?");if(!C.blank&&n<m){let P=n*Fe;a[P]=p,a[P+1]=y,a[P+2]=U,a[P+3]=w,a[P+4]=L+C.x0,a[P+5]=O+C.y0,a[P+6]=L+C.x1,a[P+7]=O+C.y1,a[P+8]=C.u0,a[P+9]=C.v0,a[P+10]=C.u1,a[P+11]=C.v1,a[P+12]=$[0],a[P+13]=$[1],a[P+14]=$[2],a[P+15]=V,n+=1}return C.advance}function A(u){let p=0;for(let y=0;y<u.length;y++){let U=l.glyphs.get(u[y])||l.glyphs.get("?");p+=U.advance}return p}return{get count(){return n},clear(){n=0,b=-1},text(u,p,y,U,w,L,O=.5,$=-.36,V=1){let C=A(u),P=-C*O;for(let D=0;D<u.length;D++)P+=c(u[D],p,y,U,w,P,$,L,V);return C},number(u,p,y,U,w,L,O,$=.5,V=-.36,C=1){let P=10**p,D=Math.round(Math.abs(u)*P);Math.abs(Math.abs(u)*P-Math.floor(Math.abs(u)*P)-.5)<1e-9&&(D=Math.round(Number(Math.abs(u).toFixed(p))*P));let H=0;do d[H]=D%10,D=Math.floor(D/10),H+=1;while(D>0||H<=p);let K=!1,Z=p?l.glyphs.get(".").advance:0;for(let i=0;i<H;i++)K=K||d[i]!==0,Z+=l.glyphs.get(nt[d[i]]).advance;let se=u<0&&K;se&&(Z+=l.glyphs.get("\u2212").advance);let Y=-Z*$;se&&(Y+=c("\u2212",y,U,w,L,Y,V,O,C));for(let i=H-1;i>=0;i--)Y+=c(nt[d[i]],y,U,w,L,Y,V,O,C),i===p&&p&&(Y+=c(".",y,U,w,L,Y,V,O,C));return Z},panel(u,p,y,U,w,L,O,$,V,C,P=!1){if(n<m){let D=n*Fe;a[D]=u,a[D+1]=p,a[D+2]=y,a[D+3]=1,a[D+4]=U,a[D+5]=w,a[D+6]=L,a[D+7]=O,a[D+8]=-1,a[D+9]=$,a[D+10]=P?1:0,a[D+11]=0,a[D+12]=V[0],a[D+13]=V[1],a[D+14]=V[2],a[D+15]=C,n+=1}},width:A,draw({world:u,right:p,up:y,screenWidth:U,screenHeight:w,halo:L,haloWidth:O=.12,pixels:$=!1}){if(!n)return;b!==n&&(e.bindBuffer(e.ARRAY_BUFFER,R),e.bufferSubData(e.ARRAY_BUFFER,0,a,0,n*Fe),b=n);let V=u?h.world:h.overlay,C=V.uniforms;e.useProgram(V.program),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,x),e.uniform1i(C.uMode,u?0:$?2:1),u?(e.uniform3f(C.uRight,p[0],p[1],p[2]),e.uniform3f(C.uUp,y[0],y[1],y[2])):e.uniform2f(C.uScreen,U,w),e.uniform4f(C.uHalo,L[0],L[1],L[2],L[3]),e.uniform1f(C.uHaloWidth,O),e.bindVertexArray(v),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,n)},touch(){b=-1},dispose(){f.delete(k),e.deleteBuffer(R),e.deleteVertexArray(v)}}}function G(){e.deleteTexture(x),Object.values(h).forEach(m=>e.deleteProgram(m.program))}return g(),{get programs(){return Object.values(h)},batch:r,restore:g,dispose:G}}var nt="0123456789";var Le={uShadowMap:6,uShadowDepth:7},Ee=4096,Rt=9.2,St=24e5,_t=`
layout(location = 0) in vec3 aPosition;
uniform float uSize;
out vec3 vWorld;

void main() {
  vWorld = vec3(uFootprint.x + aPosition.x * uSize, uFloor.x, uFootprint.y + aPosition.z * uSize);
  gl_Position = uViewProj * vec4(vWorld, 1.0);
}
`,Lt=`
in vec3 vWorld;

void main() {
  vec2 q = abs(vWorld.xz - uFootprint.xy) - uFootprint.zw;
  float outside = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
  // Shadows reach only so far from what stands on the floor: beyond, the floor is lit without asking.
  float shadow = outside > uFootprint2.z ? 1.0 : mix(1.0, shadowAt(vWorld, vec3(0.0, 1.0, 0.0)), uShadow.w);
  float contact = 1.0 - uFootprint2.x * exp(-max(outside, 0.0) / uFootprint2.y);
  vec2 d = vWorld.xz - uFootprint.xy;
  float pool = 1.0 + uFloor.z * exp(-dot(d, d) / (uFloor.y * uFloor.y));

  writeColor(uBackdrop.rgb * shadow * contact * pool, 1.0);
}
`;function lt(e,l,T){let t=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!1});if(!t)return null;let f={floatTargets:!1,maxSamples:0,timer:!1},h=null;function x(){h=t.getExtension("EXT_disjoint_timer_query_webgl2"),f.floatTargets=!!t.getExtension("EXT_color_buffer_float"),f.maxSamples=t.getParameter(t.MAX_SAMPLES)||0,f.timer=!!h,t.getExtension("KHR_parallel_shader_compile")}x();let g=l.id,r=new Float32Array(216),G=new Float32Array(3),m=l.debug?{intervals:new Float32Array(Ee),cpu:new Float32Array(Ee),gpu:new Float32Array(Ee),draws:new Float32Array(Ee),count:0,gpuCount:0,drawCalls:0}:null,a=h?[t.createQuery(),t.createQuery(),t.createQuery(),t.createQuery()]:[],s=[],d={exposure:1,bloom:0,vignette:0,seed:0},R=[],v=null,n=null,b=null,k=null,c=null,A=!1,N=!1,u=!1,p=!1,y=!0,U=!0,w=0,L=Math.max(1,l.width),O=Math.max(1,l.height),$=l.ratio||1,V=1,C=0,P=1,D=1,H=null,K=1e3/60,Z=0,se=0,Y=0,i=!1,S=0,_=0,E=null,I=null,F={gl:t,caps:f,colors:l.colors,dark:l.dark,still:l.still,studio:null,camera:null,text:null,atlas:null,width:L,height:O,ratio:$,renderWidth:1,renderHeight:1,floor:{height:0,footprint:[0,0,1,1],contact:.35,reach:.25,pool:3,shadowReach:2},bounds:{center:[0,0,0],radius:1},lightCount:0,fog:0,program:X,mesh:(o,M)=>Ue(t,o,M),send:o=>T({type:"scene",id:g,message:o}),redraw(){y=!0,l.schedule()},shadowsMoved(){U=!0},light:J};function X({vertex:o,fragment:M,samplers:B={},shadow:z=!1}){let W={...B,...Le},j={color:ne(t,`${q}${ce}${o}`,`${q}${ce}${Ne}${be}${M}`,W),shadow:z?ne(t,`${q}#define SHADOW
${ce}${o}`,Qe,{}):null};return s.push(j.color),j.shadow&&s.push(j.shadow),j}function J(o,M,B,z,W,j,re,ae){let ie=124+o*8;r[ie]=M,r[ie+1]=B,r[ie+2]=z,r[ie+3]=W,r[ie+4]=j,r[ie+5]=re,r[ie+6]=ae,r[ie+7]=0}function ue(){let o=ne(t,`${q}${ce}${_t}`,`${q}${ce}${Ne}${be}${Lt}`,Le),M=t.createBuffer();return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,r.byteLength,t.DYNAMIC_DRAW),t.bindBufferBase(t.UNIFORM_BUFFER,0,M),s.push(o),{ubo:M,post:Ze(t,f),shadows:Je(t,1024),floor:{program:o,mesh:Ue(t,$e())}}}function ee(){try{for(v.post.finish();s.length;)Se(t,s.shift());return!0}catch(o){return t.isContextLost()||(console.warn(o.message),T({type:"fail",id:g,reason:"shader"})),!1}}function te(){let o=Math.min(1,V,Math.sqrt(St/(L*O*$*$)));P=Math.max(1,Math.round(L*$*o)),D=Math.max(1,Math.round(O*$*o)),F.renderWidth=P,F.renderHeight=D}function le(){return e.width=Math.max(1,Math.round(L*$)),e.height=Math.max(1,Math.round(O*$)),F.width=L,F.height=O,F.ratio=$,b&&b.resize(L,O),te(),v.post.resize(P,D)?!0:(T({type:"fail",id:g,reason:"targets"}),!1)}function fe(){H=ze(F.colors,F.dark),F.studio=H;let o=Math.max(...H.backdrop);for(let M=0;M<3;M++)G[M]=H.backdrop[M]/(1+o);oe()}function oe(){v&&H&&(v.shadows.fit(H.light.direction,F.bounds.center,F.bounds.radius),U=!0)}function ve(o){let{light:M,env:B}=H,z=P,W=D,{floor:j}=F;r.set(b.view,0),r.set(b.projection,16),r.set(b.viewProj,32),r.set(v.shadows.viewProj,48),r[64]=b.eye[0],r[65]=b.eye[1],r[66]=b.eye[2],r[67]=o,r[68]=M.direction[0],r[69]=M.direction[1],r[70]=M.direction[2],r[71]=M.intensity,r[72]=M.color[0],r[73]=M.color[1],r[74]=M.color[2],r[75]=v.shadows.penumbra,r[76]=z,r[77]=W,r[78]=1/z,r[79]=1/W,r[80]=1/v.shadows.size,r[81]=.001,r[82]=v.shadows.ok?1:0,r[83]=M.shadow,r.set(B,84),r[156]=H.backdrop[0],r[157]=H.backdrop[1],r[158]=H.backdrop[2],r[159]=F.dark?1:0,r[160]=H.fog[0],r[161]=H.fog[1],r[162]=H.fog[2],r[163]=F.fog,r[164]=j.height,r[165]=j.pool,r[166]=H.pool,r[167]=F.lightCount,r[168]=j.footprint[0],r[169]=j.footprint[1],r[170]=j.footprint[2],r[171]=j.footprint[3],r[172]=j.contact,r[173]=j.reach,r[174]=j.shadowReach,r[175]=0,r[176]=H.exposure,r[177]=F.still?1:0,r[178]=v.shadows.texel*2.5,r[179]=0,r.set(H.sh,180),t.bindBuffer(t.UNIFORM_BUFFER,v.ubo),t.bufferSubData(t.UNIFORM_BUFFER,0,r)}function me(){let{floor:o}=v;t.useProgram(o.program.program),t.uniform1f(o.program.uniforms.uSize,F.bounds.radius*40),Ge(t,o.mesh)}function we(){return!h||S-_>=a.length?!1:(t.beginQuery(h.TIME_ELAPSED_EXT,a[S%a.length]),S+=1,!0)}function ft(){for(;_<S&&t.getQueryParameter(a[_%a.length],t.QUERY_RESULT_AVAILABLE);){let o=a[_%a.length],M=t.getParameter(h.GPU_DISJOINT_EXT),B=t.getQueryParameter(o,t.QUERY_RESULT)/1e6;_+=1,M||(Z=Z*.9+B/K*.1,m&&(m.gpu[m.gpuCount%Ee]=B,m.gpuCount+=1))}}function dt(o){let M=h?Z>.85:o,B=h?Z<.45:!o;se=M?se+1:0,Y=B?Y+1:0;let z=V;se>24&&V>.5?z=Math.max(.5,V*.85):Y>240&&V<1&&(z=Math.min(1,V/.85)),z!==V&&(V=z,se=0,Y=0,te(),v.post.resize(P,D))}function ht(o){let M=m?performance.now():0,B=w?Math.min(.1,(o-w)/1e3):1/60,z=w?o-w:0;z>4&&(K=z<K?z:K+(Math.min(z,34)-K)*.002),w=o;let W=b.update(B);E&&n.hover&&(b.ray(E.x,E.y,E.origin,E.direction),n.hover(E.origin,E.direction));let j=n.update?n.update(B,o/1e3):!1;if(s.length&&!ee())return;h&&ft();let re=we();if(ve(o/1e3),U&&v.shadows.ok&&n.draw&&(v.shadows.begin(),t.enable(t.CULL_FACE),t.cullFace(t.BACK),n.draw("shadow"),t.disable(t.POLYGON_OFFSET_FILL),U=!1),v.shadows.bind(Le.uShadowMap,Le.uShadowDepth),v.post.begin(G),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.enable(t.CULL_FACE),t.cullFace(t.BACK),t.disable(t.BLEND),me(),n.draw("color"),t.disable(t.BLEND),t.depthMask(!0),d.exposure=H.exposure,d.bloom=F.dark?.085:.035,d.vignette=F.dark?.32:.04,d.seed=o%997/997*61,v.post.end(e.width,e.height,d),n.overlay&&(t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),n.overlay(e.width,e.height),t.disable(t.BLEND)),re&&t.endQuery(h.TIME_ELAPSED_EXT),dt(i&&z>K*1.6),y=W||j,i=y,m){let ae=m.count%Ee;m.intervals[ae]=z,m.cpu[ae]=performance.now()-M,m.draws[ae]=m.drawCalls,m.drawCalls=0,m.count+=1}u||(u=!0,T({type:"ready",id:g}))}if(m){let{drawArrays:o,drawElements:M,drawArraysInstanced:B,drawElementsInstanced:z}=t;t.drawArrays=(W,j,re)=>{m.drawCalls+=1,o.call(t,W,j,re)},t.drawElements=(W,j,re,ae)=>{m.drawCalls+=1,M.call(t,W,j,re,ae)},t.drawArraysInstanced=(W,j,re,ae)=>{m.drawCalls+=1,B.call(t,W,j,re,ae)},t.drawElementsInstanced=(W,j,re,ae,ie)=>{m.drawCalls+=1,z.call(t,W,j,re,ae,ie)}}function Pe(o,M){return o.length?o[Math.min(o.length-1,Math.floor(M*o.length))]:0}function Ae(o,M){let B=Array.from(o.subarray(0,Math.min(M,Ee))).filter(z=>z>0).sort((z,W)=>z-W);return{frames:B.length,median:Pe(B,.5),p95:Pe(B,.95),p99:Pe(B,.99),max:B.length?B[B.length-1]:0,over16:B.filter(z=>z>17.5).length,over33:B.filter(z=>z>34).length}}function mt(){let o=t.getExtension("WEBGL_debug_renderer_info");return{id:g,renderer:o?t.getParameter(o.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER),canvas:[e.width,e.height],render:[P,D],scale:V,interval:Ae(m.intervals,m.count),cpu:Ae(m.cpu,m.count),gpu:Ae(m.gpu,m.gpuCount),draws:Ae(m.draws,m.count).median,caps:f,state:{started:N,visible:p,dirty:y,lost:A,ready:u}}}return e.addEventListener("webglcontextlost",o=>{o.preventDefault(),A=!0,s.length=0}),e.addEventListener("webglcontextrestored",()=>{A=!1,x();for(let o=0;o<a.length;o++)a[o]=t.createQuery();S=0,_=0,v=ue(),k&&(k.restore(),s.push(...k.programs)),n&&n.gpu(),ee()&&le()&&(oe(),F.redraw())}),v=ue(),{start(o,M,B){A||(c=M,k=ut(t,c),s.push(...k.programs),b=Ye(typeof o.camera=="function"?o.camera(L):o.camera),b.setStill(F.still),Object.assign(F,{camera:b,text:k,atlas:c}),fe(),n=o.default(F,B),n.gpu(),R.splice(0).forEach(z=>n.message(z)),!(!ee()||!le())&&(oe(),N=!0,F.redraw()))},wants(){return N&&!A&&p&&y&&L>0},due(o){return o-C>=Rt},frame(o){A||(C=o,ht(o))},receive(o){switch(o.type){case"resize":L=Math.max(1,o.width),O=Math.max(1,o.height),$=o.ratio||1,N&&le()&&(n.resize&&n.resize(L,O),F.redraw());break;case"visible":p=o.visible,w=0,p&&F.redraw();break;case"theme":F.colors=o.colors,F.dark=o.dark,N&&(fe(),n.theme(),F.redraw());break;case"motion":F.still=o.still,N&&(b.setStill(o.still),n.motion&&n.motion(),F.redraw());break;case"input":N&&pt(o);break;case"scene":n?(n.message(o.message),F.redraw()):R.push(o.message);break;case"debug":if(o.action==="report"&&m)T({type:"debug",id:g,report:mt()});else if(o.action==="reset"&&m)m.count=0,m.gpuCount=0;else if(o.action==="lose"){let M=t.getExtension("WEBGL_lose_context");M&&(M.loseContext(),setTimeout(()=>M.restoreContext(),o.after||500))}break;default:}},dispose(){n&&n.dispose&&n.dispose();let o=t.getExtension("WEBGL_lose_context");o&&o.loseContext()}};function pt(o){if(o.kind==="down"?I={x:o.x,y:o.y,t:o.t,moved:!1}:o.kind==="move"&&I&&(I.moved=I.moved||Math.hypot(o.x-I.x,o.y-I.y)>6),o.kind==="move"&&!o.buttons&&o.pointer!=="touch"?(E=E||{x:0,y:0,origin:new Float32Array(3),direction:new Float32Array(3)},E.x=o.x,E.y=o.y):o.kind==="leave"&&(E=null,n.hover&&n.hover(null,null)),o.kind==="up"&&I&&!I.moved&&o.t-I.t<500&&n.tap){let M=new Float32Array(3),B=new Float32Array(3);b.ray(o.x,o.y,M,B),n.tap(M,B)}(o.kind==="up"||o.kind==="cancel")&&(I=null),b.input(o.kind==="cancel"?{...o,kind:"up"}:o),F.redraw()}}var Pt={qlearning:()=>import("./chunks/qlearning-Z4AHJHON.js"),boids:()=>import("./chunks/boids-LA3BYAOM.js"),mlp:()=>import("./chunks/mlp-DA4PBJJH.js"),logreg:()=>import("./chunks/logreg-2YKT3SMG.js"),collapse:()=>import("./chunks/collapse-5ZDNYMVR.js")};function Ut(e){let l=new Map,T=[],t=null,f=0,h=typeof requestAnimationFrame=="function"?a=>requestAnimationFrame(a):a=>setTimeout(()=>a(performance.now()),1e3/60);function x(){if(!f){for(let a=0;a<T.length;a++)if(T[a].wants()){f=h(g);return}}}function g(a){f=0;for(let s=0;s<T.length;s++){let d=T[s];if(d.wants()&&d.due(a))try{d.frame(a)}catch(R){G(d.id,"error",R)}}x()}function r(a){let s=l.get(a);return s&&(l.delete(a),T.splice(T.indexOf(s),1)),s}function G(a,s,d){let R=r(a);if(d&&console.warn(`3D figure: ${d.message}`),R)try{R.dispose()}catch{}e({type:"fail",id:a,reason:s})}async function m(a){let{id:s}=a,d=null;try{d=lt(a.canvas,{...a,schedule:x},e)}catch{d=null}if(!d){e({type:"fail",id:s,reason:"context"});return}d.id=s,l.set(s,d),T.push(d),t=t||st(a.font);try{let[R,v]=await Promise.all([Pt[a.scene](),t]);l.get(s)===d&&(d.start(R,v,a.init),x())}catch(R){G(s,"error",R)}}return function(s){if(s.type==="create"){m(s);return}if(s.type==="dispose"){let R=r(s.id);R&&R.dispose();return}let d=l.get(s.id);if(d){try{d.receive(s)}catch(R){G(s.id,"error",R)}x()}}}if(typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope){let e=Ut(l=>self.postMessage(l));self.onmessage=l=>e(l.data)}export{Ut as createRuntime};
