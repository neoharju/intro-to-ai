import{a as Be,c as ze}from"./chunks/chunk-J4Q5TKEW.js";import{B as $e,a as de,c as Te,d as ke,e as Ie,f as Me,g as Ce,l as Re,m as xe,n as ae,o as Se,p as Oe,q as He,r as Ue,s as Ge,t as ve,u as De,v as ye}from"./chunks/chunk-UVTULBTX.js";var Ve=3.5,je=.2,Xe=.1,We=1.18;function qe(e,u,A,o,f){let h=e[3]*u+e[7]*A+e[11]*o+e[15];f[0]=(e[0]*u+e[4]*A+e[8]*o+e[12])/h,f[1]=(e[1]*u+e[5]*A+e[9]*o+e[13])/h,f[2]=(e[2]*u+e[6]*A+e[10]*o+e[14])/h}function Ye({target:e=[0,0,0],points:u=[[-1,-1,-1],[1,1,1]],margin:A=.9,azimuth:o=0,elevation:f=.6,minElevation:h=.1,maxElevation:y=1.45,fov:F=.62,sway:r=.14,period:$=24}={}){let m=Math.max(...u.map(i=>Math.hypot(i[0]-e[0],i[1]-e[1],i[2]-e[2]))),n={azimuth:o,elevation:f,distance:1},s={azimuth:o,elevation:f,distance:1},d={azimuth:o,elevation:f,distance:1},S=new Map,v=new Float32Array(3),a=Float32Array.from(e),w=Float32Array.of(0,1,0),B=!1,c=Ve,g=0,k=0,l=0,p=0,E={width:1,height:1},D={min:.5,max:1.8},x={view:de(),projection:de(),viewProj:de(),inverse:de(),eye:v,center:a,fov:F,near:.1,far:100,get azimuth(){return d.azimuth+P()},get elevation(){return d.elevation},get distance(){return d.distance},setStill(i){B=i},resize:j,update:le,input:Z,ray:Q,home:U};function P(){return r*g*Math.sin(2*Math.PI*k/$)}function H(){let i=Math.cos(n.elevation),_=-i*Math.sin(n.azimuth),L=-Math.sin(n.elevation),b=-i*Math.cos(n.azimuth),C=Math.hypot(b,_)||1,T=-b/C,W=_/C;return{fx:_,fy:L,fz:b,rx:T,rz:W,ux:-L*W,uy:W*_-T*b,uz:L*T}}function V(i,_,L,b){let C=Math.tan(F/2),T=1/0,W=-1/0,M=1/0,me=-1/0;for(let ne=0;ne<u.length;ne++){let ee=u[ne][0]-L[0]+b.fx*i,ue=u[ne][1]-L[1]+b.fy*i,fe=u[ne][2]-L[2]+b.fz*i,te=ee*b.fx+ue*b.fy+fe*b.fz;if(te<=.01)return null;let pe=(ee*b.rx+fe*b.rz)/(te*C*_),ie=(ee*b.ux+ue*b.uy+fe*b.uz)/(te*C);T=Math.min(T,pe),W=Math.max(W,pe),M=Math.min(M,ie),me=Math.max(me,ie)}return[T,W,M,me]}function j(i,_){let L=i/_,b=H(),C=Float32Array.from(e),T=.01,W=m*40;for(let ne=0;ne<3;ne++){T=.01,W=m*40;for(let pe=0;pe<40;pe++){let ie=(T+W)/2,we=V(ie,L,C,b);we&&Math.max(-we[0],we[1],-we[2],we[3])<=A?W=ie:T=ie}let ee=V(W,L,C,b),ue=Math.tan(F/2)*W,fe=(ee[0]+ee[1])/2*ue*L,te=(ee[2]+ee[3])/2*ue;C[0]+=b.rx*fe+b.ux*te,C[1]+=b.uy*te,C[2]+=b.rz*fe+b.uz*te}a.set(C);let M=W,me=M/n.distance;E={width:i,height:_},n.distance=M,s.distance*=me,d.distance*=me,D={min:M*.42,max:M*1.7},x.near=Math.max(.01,M-m*3),x.far=M+m*4}function I(){let i=P();d.azimuth+=i,s.azimuth+=i,g=0,c=0}function U(){I(),s.azimuth=n.azimuth,s.elevation=n.elevation,s.distance=n.distance,l=0}function N(i,_){s.azimuth-=i/E.width*Math.PI*1.15,s.elevation=xe(s.elevation+_/E.height*Math.PI*.6,h,y)}function G(i){s.distance=xe(s.distance*i,D.min,D.max)}function Z(i){switch(i.kind){case"down":return I(),l=0,S.set(i.pointerId,{x:i.x,y:i.y,vx:0,t:i.t}),S.size===2&&(p=J()),!0;case"move":{let _=S.get(i.pointerId);if(!_)return!1;if(c=0,S.size===1){let L=Math.max(1,i.t-_.t);N(i.x-_.x,i.y-_.y),_.vx=(i.x-_.x)/L}if(_.x=i.x,_.y=i.y,_.t=i.t,S.size===2){let L=J();p>0&&L>0&&G(p/L),p=L}return!0}case"up":{let _=S.get(i.pointerId);return _&&S.size===1&&!B&&i.t-_.t<60&&(l=xe(-_.vx*1e3/E.width*Math.PI*1.15,-4,4)),S.delete(i.pointerId),p=0,c=0,!0}case"wheel":return I(),G(Math.exp(xe(i.delta,-400,400)*.0016)),!0;case"key":return I(),i.key==="ArrowLeft"?s.azimuth+=je:i.key==="ArrowRight"?s.azimuth-=je:i.key==="ArrowUp"?s.elevation=xe(s.elevation+Xe,h,y):i.key==="ArrowDown"?s.elevation=xe(s.elevation-Xe,h,y):i.key==="+"||i.key==="="?G(1/We):i.key==="-"||i.key==="_"?G(We):(i.key==="0"||i.key==="Home")&&U(),!0;default:return!1}}function J(){let i=0,_=0,L=!0,b=0;return S.forEach(C=>{L?(i=C.x,_=C.y,L=!1):b=Math.hypot(C.x-i,C.y-_)}),b}function le(i){let _=S.size>0,L=!1;if(l&&!_&&(s.azimuth+=l*i,l*=Math.exp(-3.2*i),Math.abs(l)<.01&&(l=0),L=!0),B)d.azimuth=s.azimuth,d.elevation=s.elevation,d.distance=s.distance,g=0;else{let T=_?16:7;d.azimuth=Re(d.azimuth,s.azimuth,T,i),d.elevation=Re(d.elevation,s.elevation,T,i),d.distance=Re(d.distance,s.distance,T,i),L=L||Math.abs(d.azimuth-s.azimuth)>1e-4||Math.abs(d.elevation-s.elevation)>1e-4||Math.abs(d.distance-s.distance)>1e-4*s.distance,c+=i,!_&&c>Ve&&r>0&&(g=Math.min(1,g+i/2.5),k+=i,L=!0)}let b=d.azimuth+P(),C=Math.cos(d.elevation);return v[0]=a[0]+d.distance*C*Math.sin(b),v[1]=a[1]+d.distance*Math.sin(d.elevation),v[2]=a[2]+d.distance*C*Math.cos(b),Me(x.view,v,a,w),ke(x.projection,F,E.width/E.height,x.near,x.far),Te(x.viewProj,x.projection,x.view),Ce(x.inverse,x.viewProj),L}function Q(i,_,L,b){let C=2*i/E.width-1,T=1-2*_/E.height;qe(x.inverse,C,T,-1,L),qe(x.inverse,C,T,1,b),b[0]-=L[0],b[1]-=L[1],b[2]-=L[2];let W=Math.hypot(b[0],b[1],b[2])||1;b[0]/=W,b[1]/=W,b[2]/=W}return x}var Y=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DShadow;
`;var se=`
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
`,_e=`${Y}
out vec2 vUv;

void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`,Qe=`${Y}
void main() {
}
`;var Ke=`
vec3 decode(vec3 c) {
  return c / max(1.0 - max(max(c.r, c.g), c.b), 1e-3);
}
`,yt=`${Y}${Ke}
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
`,Et=`${Y}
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
`,bt=`${Y}${Ke}${Be}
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
`,Ft=6;function Ze(e,u){let A={down:ae(e,_e,yt,{uSource:0}),up:ae(e,_e,Et,{uSource:0}),composite:ae(e,_e,bt,{uScene:0,uBloom:1})},o=e.createVertexArray(),f=u.floatTargets,h={width:0,height:0},y=null;function F(){Object.values(A).forEach(a=>Se(e,a))}function r(){y&&(e.deleteFramebuffer(y.msaa),e.deleteFramebuffer(y.resolve),e.deleteRenderbuffer(y.color),e.deleteRenderbuffer(y.depth),e.deleteTexture(y.scene),y.levels.forEach(a=>{e.deleteFramebuffer(a.framebuffer),e.deleteTexture(a.texture)}),y=null)}function $(a,w){let B=[],c=a,g=w;for(let k=0;k<Ft&&Math.min(c,g)>24;k++){c=Math.max(1,c>>1),g=Math.max(1,g>>1);let l=ve(e,{width:c,height:g,internalFormat:e.R11F_G11F_B10F,format:e.RGB,type:e.HALF_FLOAT}),p=ye(e,l);if(p||(e.deleteTexture(l),l=ve(e,{width:c,height:g,internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}),p=ye(e,l)),!p){e.deleteTexture(l);break}B.push({texture:l,framebuffer:p,width:c,height:g})}return B}function m(a,w){if(a===h.width&&w===h.height&&y)return!0;r(),h={width:a,height:w};let B=f?e.RGBA16F:e.RGBA8,c=Math.min(4,u.maxSamples),g=De(e,B,a,w,c),k=De(e,e.DEPTH_COMPONENT24,a,w,c),l=ye(e,g,k),p=ve(e,{width:a,height:w,internalFormat:B,format:e.RGBA,type:f?e.HALF_FLOAT:e.UNSIGNED_BYTE}),E=ye(e,p);return y={color:g,depth:k,msaa:l,scene:p,resolve:E,levels:f?$(a,w):[]},!!(l&&E)}function n(a){e.bindFramebuffer(e.FRAMEBUFFER,y.msaa),e.viewport(0,0,h.width,h.height),e.clearColor(a[0],a[1],a[2],0),e.clearDepth(1),e.depthMask(!0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT)}function s(a,w,B,c,g,k){e.bindFramebuffer(e.FRAMEBUFFER,c),e.viewport(0,0,g,k),e.useProgram(a.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,w),e.uniform2f(a.uniforms.uTexel,B[0],B[1]),e.drawArrays(e.TRIANGLES,0,3)}let d=new Float32Array(2);function S(a,w,{exposure:B,bloom:c,vignette:g,seed:k}){let{levels:l}=y;e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.bindFramebuffer(e.READ_FRAMEBUFFER,y.msaa),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,y.resolve),e.blitFramebuffer(0,0,h.width,h.height,0,0,h.width,h.height,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.bindVertexArray(o);let p=c>0&&l.length>1;if(p){let D=A.down;e.useProgram(D.program);for(let x=0;x<l.length;x++){let P=x===0?y.scene:l[x-1].texture,H=x===0?h:l[x-1];e.useProgram(D.program),e.uniform1i(D.uniforms.uFirst,x===0?1:0),d[0]=1/H.width,d[1]=1/H.height,s(D,P,d,l[x].framebuffer,l[x].width,l[x].height)}e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE);for(let x=l.length-1;x>0;x--)d[0]=1/l[x].width,d[1]=1/l[x].height,s(A.up,l[x].texture,d,l[x-1].framebuffer,l[x-1].width,l[x-1].height);e.disable(e.BLEND)}let E=A.composite;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,a,w),e.useProgram(E.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,y.scene),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,p?l[0].texture:y.scene),e.uniform1f(E.uniforms.uExposure,B),e.uniform1f(E.uniforms.uBloomStrength,p?c/l.length:0),e.uniform1f(E.uniforms.uVignette,g),e.uniform1f(E.uniforms.uSeed,k),e.drawArrays(e.TRIANGLES,0,3)}function v(){r(),Object.values(A).forEach(a=>e.deleteProgram(a.program)),e.deleteVertexArray(o)}return{finish:F,resize:m,begin:n,end:S,dispose:v,get size(){return h}}}var gt=.075;function Je(e,u){let A=ve(e,{width:u,height:u,internalFormat:e.DEPTH_COMPONENT24,format:e.DEPTH_COMPONENT,type:e.UNSIGNED_INT,filter:e.NEAREST}),o=ye(e,null,A),f=e.createSampler(),h=e.createSampler(),y=de(),F=de(),r=new Float32Array(3),$=new Float32Array(3),m={size:u,viewProj:de(),penumbra:0,texel:0,ok:!!o,fit:n,begin:s,bind:d,dispose:S};[[f,e.LINEAR],[h,e.NEAREST]].forEach(([v,a])=>{e.samplerParameteri(v,e.TEXTURE_MIN_FILTER,a),e.samplerParameteri(v,e.TEXTURE_MAG_FILTER,a),e.samplerParameteri(v,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.samplerParameteri(v,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}),e.samplerParameteri(f,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.samplerParameteri(f,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);function n(v,a,w){let B=w*.25,c=w*4;r[0]=a[0]+v[0]*w*2,r[1]=a[1]+v[1]*w*2,r[2]=a[2]+v[2]*w*2,$[0]=0,$[1]=Math.abs(v[1])>.99?0:1,$[2]=Math.abs(v[1])>.99?1:0,Me(y,r,a,$),Ie(F,-w,w,-w,w,B,c),Te(m.viewProj,F,y),m.texel=2*w/u,m.penumbra=(c-B)*gt/m.texel}function s(){e.bindFramebuffer(e.FRAMEBUFFER,o),e.viewport(0,0,u,u),e.depthMask(!0),e.clearDepth(1),e.clear(e.DEPTH_BUFFER_BIT),e.enable(e.DEPTH_TEST),e.depthFunc(e.LESS),e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(1.6,2.5)}function d(v,a){e.activeTexture(e.TEXTURE0+v),e.bindTexture(e.TEXTURE_2D,A),e.bindSampler(v,f),e.activeTexture(e.TEXTURE0+a),e.bindTexture(e.TEXTURE_2D,A),e.bindSampler(a,h)}function S(){e.deleteFramebuffer(o),e.deleteTexture(A),e.deleteSampler(f),e.deleteSampler(h)}return m}var et="IntroAI 3D Inter",K=44,tt=7,he=512,it="\u2190\u2191\u2192\u2193",At=`${Array.from({length:95},(e,u)=>String.fromCharCode(32+u)).join("")}\u2212\xD7\xB7\u2013${it}`,Fe=16,Tt=`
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
`,Mt=`${ct}${be}
void main() {
  vec4 c = glyph();

  if (c.a < 0.004) {
    discard;
  }

  writeColor(c.rgb, c.a);
}
`,Rt=`${ct}
layout(location = 0) out vec4 outColor;

void main() {
  vec4 c = glyph();

  if (c.a < 0.004) {
    discard;
  }

  outColor = c;
}
`,ge=1e20;function ot(e,u,A,o,f,h,y){for(let r=0;r<o;r++)f[r]=e[u+r*A];h[0]=0,y[0]=-ge,y[1]=ge;let F=0;for(let r=1;r<o;r++){let $=(f[r]+r*r-(f[h[F]]+h[F]*h[F]))/(2*r-2*h[F]);for(;$<=y[F];)F-=1,$=(f[r]+r*r-(f[h[F]]+h[F]*h[F]))/(2*r-2*h[F]);F+=1,h[F]=r,y[F]=$,y[F+1]=ge}F=0;for(let r=0;r<o;r++){for(;y[F+1]<r;)F+=1;e[u+r*A]=(r-h[F])*(r-h[F])+f[h[F]]}}function rt(e,u,A,o){for(let f=0;f<u;f++)ot(e,f,u,A,o.f,o.v,o.z);for(let f=0;f<A;f++)ot(e,f*u,1,u,o.f,o.v,o.z)}function at(e,u){return(typeof OffscreenCanvas=="function"?new OffscreenCanvas(e,u):Object.assign(document.createElement("canvas"),{width:e,height:u})).getContext("2d",{willReadFrequently:!0})}function St(e,u,A,o,f){let h={"\u2191":0,"\u2192":Math.PI/2,"\u2193":Math.PI,"\u2190":-Math.PI/2}[u];e.save(),e.translate(A,o),e.rotate(h),e.beginPath(),e.moveTo(0,-.36*f),e.lineTo(.27*f,-.07*f),e.lineTo(.085*f,-.07*f),e.lineTo(.085*f,.34*f),e.lineTo(-.085*f,.34*f),e.lineTo(-.085*f,-.07*f),e.lineTo(-.27*f,-.07*f),e.closePath(),e.fill(),e.restore()}async function st(e,u=1500){let A="sans-serif";if(e&&typeof FontFace=="function"&&self.fonts)try{let c=new FontFace(et,`url(${e})`,{weight:"100 900"});await Promise.race([c.load(),new Promise((g,k)=>setTimeout(k,u))]),self.fonts.add(c),A=`"${et}", sans-serif`}catch{}let o=`500 ${K}px ${A}`,f=at(8,8),h=new Map,y=tt+1,F=0,r=0,$=0;f.font=o;let m=[...At].map(c=>{let g=it.includes(c),k=f.measureText(c===" "?"n":c),l=Math.ceil(g?.3*K:k.actualBoundingBoxLeft),p=Math.ceil(g?.3*K:k.actualBoundingBoxRight),E=Math.ceil(g?.62*K:k.actualBoundingBoxAscent),D=Math.ceil(g?.1*K:k.actualBoundingBoxDescent),x=g?.72*K:f.measureText(c).width,P=c===" "?0:l+p+2*y,H=c===" "?0:E+D+2*y;F+P>he&&(F=0,r+=$,$=0);let V={char:c,arrow:g,left:l,right:p,ascent:E,descent:D,advance:x,width:P,height:H,x:F,y:r};return F+=P,$=Math.max($,H),V}),n=r+$,s=at(he,n);s.font=o,s.fillStyle="#fff",s.textBaseline="alphabetic",m.forEach(c=>{c.width&&(c.arrow?St(s,c.char,c.x+y+c.left,c.y+y+c.ascent-.26*K,K):s.fillText(c.char,c.x+y+c.left,c.y+y+c.ascent))});let d=s.getImageData(0,0,he,n).data,S=new Uint8Array(he*n),v=Math.max(...m.map(c=>Math.max(c.width,c.height))),a=new Float64Array(v*v),w=new Float64Array(v*v),B={f:new Float64Array(v),v:new Uint16Array(v),z:new Float64Array(v+1)};return m.forEach(c=>{let{width:g,height:k}=c;if(h.set(c.char,{advance:c.advance/K,x0:-(c.left+y)/K,x1:(c.right+y)/K,y0:-(c.descent+y)/K,y1:(c.ascent+y)/K,u0:c.x/he,v0:c.y/n,u1:(c.x+g)/he,v1:(c.y+k)/n,blank:!g}),!!g){for(let l=0;l<k;l++)for(let p=0;p<g;p++){let E=d[4*((c.y+l)*he+c.x+p)+3]/255,D=l*g+p;a[D]=E===1?0:E===0?ge:Math.max(0,.5-E)**2,w[D]=E===1?ge:E===0?0:Math.max(0,E-.5)**2}rt(a,g,k,B),rt(w,g,k,B);for(let l=0;l<k;l++)for(let p=0;p<g;p++){let E=l*g+p,D=Math.sqrt(a[E])-Math.sqrt(w[E]);S[(c.y+l)*he+c.x+p]=Math.round(255*Math.min(1,Math.max(0,.5-D/(2*tt))))}}}),{width:he,height:n,data:S,glyphs:h}}function lt(e,u){let A=`${Y}${se}${Tt}`,o={uAtlas:5},f=new Set,h=null,y=null;function F(){h={world:ae(e,A,`${Y}${se}${Mt}`,o),overlay:ae(e,A,`${Y}${se}${Rt}`,o)},e.pixelStorei(e.UNPACK_ALIGNMENT,1),y=ve(e,{width:u.width,height:u.height,internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,data:u.data}),e.pixelStorei(e.UNPACK_ALIGNMENT,4),f.forEach(m=>m())}function r(m){let n=new Float32Array(m*Fe),s=Fe*4,d=new Int8Array(24),S=null,v=null,a=0,w=-1;function B(){S=Oe(e,e.ARRAY_BUFFER,n.byteLength,e.DYNAMIC_DRAW),v=He(e,[3,4,5,6].map((l,p)=>({buffer:S,location:l,size:4,stride:s,offset:p*16,divisor:1}))),w=-1}B(),f.add(B);function c(l,p,E,D,x,P,H,V,j){let I=u.glyphs.get(l)||u.glyphs.get("?");if(!I.blank&&a<m){let U=a*Fe;n[U]=p,n[U+1]=E,n[U+2]=D,n[U+3]=x,n[U+4]=P+I.x0,n[U+5]=H+I.y0,n[U+6]=P+I.x1,n[U+7]=H+I.y1,n[U+8]=I.u0,n[U+9]=I.v0,n[U+10]=I.u1,n[U+11]=I.v1,n[U+12]=V[0],n[U+13]=V[1],n[U+14]=V[2],n[U+15]=j,a+=1}return I.advance}function g(l){let p=0;for(let E=0;E<l.length;E++){let D=u.glyphs.get(l[E])||u.glyphs.get("?");p+=D.advance}return p}return{get count(){return a},clear(){a=0,w=-1},text(l,p,E,D,x,P,H=.5,V=-.36,j=1){let I=g(l),U=-I*H;for(let N=0;N<l.length;N++)U+=c(l[N],p,E,D,x,U,V,P,j);return I},number(l,p,E,D,x,P,H,V=.5,j=-.36,I=1){let U=10**p,N=Math.round(Math.abs(l)*U);Math.abs(Math.abs(l)*U-Math.floor(Math.abs(l)*U)-.5)<1e-9&&(N=Math.round(Number(Math.abs(l).toFixed(p))*U));let G=0;do d[G]=N%10,N=Math.floor(N/10),G+=1;while(N>0||G<=p);let Z=!1,J=p?u.glyphs.get(".").advance:0;for(let i=0;i<G;i++)Z=Z||d[i]!==0,J+=u.glyphs.get(nt[d[i]]).advance;let le=l<0&&Z;le&&(J+=u.glyphs.get("\u2212").advance);let Q=-J*V;le&&(Q+=c("\u2212",E,D,x,P,Q,j,H,I));for(let i=G-1;i>=0;i--)Q+=c(nt[d[i]],E,D,x,P,Q,j,H,I),i===p&&p&&(Q+=c(".",E,D,x,P,Q,j,H,I));return J},panel(l,p,E,D,x,P,H,V,j,I,U=!1){if(a<m){let N=a*Fe;n[N]=l,n[N+1]=p,n[N+2]=E,n[N+3]=1,n[N+4]=D,n[N+5]=x,n[N+6]=P,n[N+7]=H,n[N+8]=-1,n[N+9]=V,n[N+10]=U?1:0,n[N+11]=0,n[N+12]=j[0],n[N+13]=j[1],n[N+14]=j[2],n[N+15]=I,a+=1}},width:g,draw({world:l,right:p,up:E,screenWidth:D,screenHeight:x,halo:P,haloWidth:H=.12,pixels:V=!1}){if(!a)return;w!==a&&(e.bindBuffer(e.ARRAY_BUFFER,S),e.bufferSubData(e.ARRAY_BUFFER,0,n,0,a*Fe),w=a);let j=l?h.world:h.overlay,I=j.uniforms;e.useProgram(j.program),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,y),e.uniform1i(I.uMode,l?0:V?2:1),l?(e.uniform3f(I.uRight,p[0],p[1],p[2]),e.uniform3f(I.uUp,E[0],E[1],E[2])):e.uniform2f(I.uScreen,D,x),e.uniform4f(I.uHalo,P[0],P[1],P[2],P[3]),e.uniform1f(I.uHaloWidth,H),e.bindVertexArray(v),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,a)},touch(){w=-1},dispose(){f.delete(B),e.deleteBuffer(S),e.deleteVertexArray(v)}}}function $(){e.deleteTexture(y),Object.values(h).forEach(m=>e.deleteProgram(m.program))}return F(),{get programs(){return Object.values(h)},batch:r,restore:F,dispose:$}}var nt="0123456789";var Le={uShadowMap:6,uShadowDepth:7},Ee=4096,Lt=9.2,Pt=24e5,Ut=`
layout(location = 0) in vec3 aPosition;
uniform float uSize;
out vec3 vWorld;

void main() {
  vWorld = vec3(uFootprint.x + aPosition.x * uSize, uFloor.x, uFootprint.y + aPosition.z * uSize);
  gl_Position = uViewProj * vec4(vWorld, 1.0);
}
`,Dt=`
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
`;function ut(e,u,A){let o=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!1});if(!o)return null;let f={floatTargets:!1,maxSamples:0,timer:!1},h=null;function y(){h=o.getExtension("EXT_disjoint_timer_query_webgl2"),f.floatTargets=!!o.getExtension("EXT_color_buffer_float"),f.maxSamples=o.getParameter(o.MAX_SAMPLES)||0,f.timer=!!h,o.getExtension("KHR_parallel_shader_compile")}y();let F=u.id,r=new Float32Array(216),$=new Float32Array(3),m=u.debug?{intervals:new Float32Array(Ee),cpu:new Float32Array(Ee),gpu:new Float32Array(Ee),draws:new Float32Array(Ee),count:0,gpuCount:0,drawCalls:0}:null,n=h?[o.createQuery(),o.createQuery(),o.createQuery(),o.createQuery()]:[],s=[],d={exposure:1,bloom:0,vignette:0,seed:0},S=[],v=null,a=null,w=null,B=null,c=null,g=!1,k=!1,l=!1,p=!1,E=!0,D=!0,x=0,P=Math.max(1,u.width),H=Math.max(1,u.height),V=u.ratio||1,j=1,I=0,U=1,N=1,G=null,Z=1e3/60,J=0,le=0,Q=0,i=!1,_=0,L=0,b=null,C=null,T={id:null,x:0,y:0,t:0,origin:new Float32Array(3),direction:new Float32Array(3)},W=new Set,M={gl:o,caps:f,colors:u.colors,dark:u.dark,still:u.still,studio:null,camera:null,text:null,atlas:null,width:P,height:H,ratio:V,renderWidth:1,renderHeight:1,floor:{height:0,footprint:[0,0,1,1],contact:.35,reach:.25,pool:3,shadowReach:2},bounds:{center:[0,0,0],radius:1},lightCount:0,fog:0,program:me,mesh:(t,R)=>Ue(o,t,R),send:t=>A({type:"scene",id:F,message:t}),redraw(){E=!0,u.schedule()},shadowsMoved(){D=!0},light:ne};function me({vertex:t,fragment:R,samplers:z={},shadow:O=!1}){let q={...z,...Le},X={color:ae(o,`${Y}${se}${t}`,`${Y}${se}${Ne}${be}${R}`,q),shadow:O?ae(o,`${Y}#define SHADOW
${se}${t}`,Qe,{}):null};return s.push(X.color),X.shadow&&s.push(X.shadow),X}function ne(t,R,z,O,q,X,oe,re){let ce=124+t*8;r[ce]=R,r[ce+1]=z,r[ce+2]=O,r[ce+3]=q,r[ce+4]=X,r[ce+5]=oe,r[ce+6]=re,r[ce+7]=0}function ee(){let t=ae(o,`${Y}${se}${Ut}`,`${Y}${se}${Ne}${be}${Dt}`,Le),R=o.createBuffer();return o.bindBuffer(o.UNIFORM_BUFFER,R),o.bufferData(o.UNIFORM_BUFFER,r.byteLength,o.DYNAMIC_DRAW),o.bindBufferBase(o.UNIFORM_BUFFER,0,R),s.push(t),{ubo:R,post:Ze(o,f),shadows:Je(o,1024),floor:{program:t,mesh:Ue(o,$e())}}}function ue(){try{for(v.post.finish();s.length;)Se(o,s.shift());return!0}catch(t){return o.isContextLost()||(console.warn(t.message),A({type:"fail",id:F,reason:"shader"})),!1}}function fe(){let t=Math.min(1,j,Math.sqrt(Pt/(P*H*V*V)));U=Math.max(1,Math.round(P*V*t)),N=Math.max(1,Math.round(H*V*t)),M.renderWidth=U,M.renderHeight=N}function te(){return e.width=Math.max(1,Math.round(P*V)),e.height=Math.max(1,Math.round(H*V)),M.width=P,M.height=H,M.ratio=V,w&&w.resize(P,H),fe(),v.post.resize(U,N)?!0:(A({type:"fail",id:F,reason:"targets"}),!1)}function pe(){G=ze(M.colors,M.dark),M.studio=G;let t=Math.max(...G.backdrop);for(let R=0;R<3;R++)$[R]=G.backdrop[R]/(1+t);ie()}function ie(){v&&G&&(v.shadows.fit(G.light.direction,M.bounds.center,M.bounds.radius),D=!0)}function we(t){let{light:R,env:z}=G,O=U,q=N,{floor:X}=M;r.set(w.view,0),r.set(w.projection,16),r.set(w.viewProj,32),r.set(v.shadows.viewProj,48),r[64]=w.eye[0],r[65]=w.eye[1],r[66]=w.eye[2],r[67]=t,r[68]=R.direction[0],r[69]=R.direction[1],r[70]=R.direction[2],r[71]=R.intensity,r[72]=R.color[0],r[73]=R.color[1],r[74]=R.color[2],r[75]=v.shadows.penumbra,r[76]=O,r[77]=q,r[78]=1/O,r[79]=1/q,r[80]=1/v.shadows.size,r[81]=.001,r[82]=v.shadows.ok?1:0,r[83]=R.shadow,r.set(z,84),r[156]=G.backdrop[0],r[157]=G.backdrop[1],r[158]=G.backdrop[2],r[159]=M.dark?1:0,r[160]=G.fog[0],r[161]=G.fog[1],r[162]=G.fog[2],r[163]=M.fog,r[164]=X.height,r[165]=X.pool,r[166]=G.pool,r[167]=M.lightCount,r[168]=X.footprint[0],r[169]=X.footprint[1],r[170]=X.footprint[2],r[171]=X.footprint[3],r[172]=X.contact,r[173]=X.reach,r[174]=X.shadowReach,r[175]=0,r[176]=G.exposure,r[177]=M.still?1:0,r[178]=v.shadows.texel*2.5,r[179]=0,r.set(G.sh,180),o.bindBuffer(o.UNIFORM_BUFFER,v.ubo),o.bufferSubData(o.UNIFORM_BUFFER,0,r)}function ft(){let{floor:t}=v;o.useProgram(t.program.program),o.uniform1f(t.program.uniforms.uSize,M.bounds.radius*40),Ge(o,t.mesh)}function dt(){return!h||_-L>=n.length?!1:(o.beginQuery(h.TIME_ELAPSED_EXT,n[_%n.length]),_+=1,!0)}function ht(){for(;L<_&&o.getQueryParameter(n[L%n.length],o.QUERY_RESULT_AVAILABLE);){let t=n[L%n.length],R=o.getParameter(h.GPU_DISJOINT_EXT),z=o.getQueryParameter(t,o.QUERY_RESULT)/1e6;L+=1,R||(J=J*.9+z/Z*.1,m&&(m.gpu[m.gpuCount%Ee]=z,m.gpuCount+=1))}}function mt(t){let R=h?J>.85:t,z=h?J<.45:!t;le=R?le+1:0,Q=z?Q+1:0;let O=j;le>24&&j>.5?O=Math.max(.5,j*.85):Q>240&&j<1&&(O=Math.min(1,j/.85)),O!==j&&(j=O,le=0,Q=0,fe(),v.post.resize(U,N))}function pt(t){let R=m?performance.now():0,z=x?Math.min(.1,(t-x)/1e3):1/60,O=x?t-x:0;O>4&&(Z=O<Z?O:Z+(Math.min(O,34)-Z)*.002),x=t;let q=w.update(z);b&&a.hover&&(w.ray(b.x,b.y,b.origin,b.direction),a.hover(b.origin,b.direction));let X=a.update?a.update(z,t/1e3):!1;if(s.length&&!ue())return;h&&ht();let oe=dt();if(we(t/1e3),D&&v.shadows.ok&&a.draw&&(v.shadows.begin(),o.enable(o.CULL_FACE),o.cullFace(o.BACK),a.draw("shadow"),o.disable(o.POLYGON_OFFSET_FILL),D=!1),v.shadows.bind(Le.uShadowMap,Le.uShadowDepth),v.post.begin($),o.enable(o.DEPTH_TEST),o.depthFunc(o.LEQUAL),o.enable(o.CULL_FACE),o.cullFace(o.BACK),o.disable(o.BLEND),ft(),a.draw("color"),o.disable(o.BLEND),o.depthMask(!0),d.exposure=G.exposure,d.bloom=M.dark?.085:.035,d.vignette=M.dark?.32:.04,d.seed=t%997/997*61,v.post.end(e.width,e.height,d),a.overlay&&(o.enable(o.BLEND),o.blendFunc(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA),a.overlay(e.width,e.height),o.disable(o.BLEND)),oe&&o.endQuery(h.TIME_ELAPSED_EXT),mt(i&&O>Z*1.6),E=q||X,i=E,m){let re=m.count%Ee;m.intervals[re]=O,m.cpu[re]=performance.now()-R,m.draws[re]=m.drawCalls,m.drawCalls=0,m.count+=1}l||(l=!0,A({type:"ready",id:F}))}if(m){let{drawArrays:t,drawElements:R,drawArraysInstanced:z,drawElementsInstanced:O}=o;o.drawArrays=(q,X,oe)=>{m.drawCalls+=1,t.call(o,q,X,oe)},o.drawElements=(q,X,oe,re)=>{m.drawCalls+=1,R.call(o,q,X,oe,re)},o.drawArraysInstanced=(q,X,oe,re)=>{m.drawCalls+=1,z.call(o,q,X,oe,re)},o.drawElementsInstanced=(q,X,oe,re,ce)=>{m.drawCalls+=1,O.call(o,q,X,oe,re,ce)}}function Pe(t,R){return t.length?t[Math.min(t.length-1,Math.floor(R*t.length))]:0}function Ae(t,R){let z=Array.from(t.subarray(0,Math.min(R,Ee))).filter(O=>O>0).sort((O,q)=>O-q);return{frames:z.length,median:Pe(z,.5),p95:Pe(z,.95),p99:Pe(z,.99),max:z.length?z[z.length-1]:0,over16:z.filter(O=>O>17.5).length,over33:z.filter(O=>O>34).length}}function vt(){let t=o.getExtension("WEBGL_debug_renderer_info");return{id:F,renderer:t?o.getParameter(t.UNMASKED_RENDERER_WEBGL):o.getParameter(o.RENDERER),canvas:[e.width,e.height],render:[U,N],scale:j,interval:Ae(m.intervals,m.count),cpu:Ae(m.cpu,m.count),gpu:Ae(m.gpu,m.gpuCount),draws:Ae(m.draws,m.count).median,caps:f,state:{started:k,visible:p,dirty:E,lost:g,ready:l}}}return e.addEventListener("webglcontextlost",t=>{t.preventDefault(),g=!0,s.length=0}),e.addEventListener("webglcontextrestored",()=>{g=!1,y();for(let t=0;t<n.length;t++)n[t]=o.createQuery();_=0,L=0,v=ee(),B&&(B.restore(),s.push(...B.programs)),a&&a.gpu(),ue()&&te()&&(ie(),M.redraw())}),v=ee(),{start(t,R,z){g||(c=R,B=lt(o,c),s.push(...B.programs),w=Ye(typeof t.camera=="function"?t.camera(P):t.camera),w.setStill(M.still),Object.assign(M,{camera:w,text:B,atlas:c}),pe(),a=t.default(M,z),a.gpu(),S.splice(0).forEach(O=>a.message(O)),!(!ue()||!te())&&(ie(),k=!0,M.redraw()))},wants(){return k&&!g&&p&&E&&P>0},due(t){return t-I>=Lt},frame(t){g||(I=t,pt(t))},receive(t){switch(t.type){case"resize":P=Math.max(1,t.width),H=Math.max(1,t.height),V=t.ratio||1,k&&te()&&(a.resize&&a.resize(P,H),M.redraw());break;case"visible":p=t.visible,x=0,p&&M.redraw();break;case"theme":M.colors=t.colors,M.dark=t.dark,k&&(pe(),a.theme(),M.redraw());break;case"motion":M.still=t.still,k&&(w.setStill(t.still),a.motion&&a.motion(),M.redraw());break;case"input":k&&xt(t);break;case"scene":a?(a.message(t.message),M.redraw()):S.push(t.message);break;case"debug":if(t.action==="report"&&m)A({type:"debug",id:F,report:vt()});else if(t.action==="reset"&&m)m.count=0,m.gpuCount=0;else if(t.action==="lose"){let R=o.getExtension("WEBGL_lose_context");R&&(R.loseContext(),setTimeout(()=>R.restoreContext(),t.after||500))}break;default:}},dispose(){a&&a.dispose&&a.dispose();let t=o.getExtension("WEBGL_lose_context");t&&t.loseContext()}};function wt(t){return t.kind==="down"?T.id!==null?(a.release(!0),w.input({kind:"down",pointerId:T.id,x:T.x,y:T.y,t:T.t}),W.add(T.id),T.id=null,!1):W.size||(w.ray(t.x,t.y,T.origin,T.direction),!a.press(T.origin,T.direction,t.pointer))?!1:(T.id=t.pointerId,T.x=t.x,T.y=t.y,T.t=t.t,!0):T.id===null||t.pointerId!==T.id?!1:(t.kind==="move"?(T.x=t.x,T.y=t.y,T.t=t.t,w.ray(t.x,t.y,T.origin,T.direction),a.drag(T.origin,T.direction)):(t.kind==="up"||t.kind==="cancel")&&(T.id=null,a.release(t.kind==="cancel")),!0)}function xt(t){if(a.press){if(wt(t)){M.redraw();return}t.kind==="down"?W.add(t.pointerId):(t.kind==="up"||t.kind==="cancel")&&W.delete(t.pointerId)}if(t.kind==="down"?C={x:t.x,y:t.y,t:t.t,moved:!1}:t.kind==="move"&&C&&(C.moved=C.moved||Math.hypot(t.x-C.x,t.y-C.y)>6),t.kind==="move"&&!t.buttons&&t.pointer!=="touch"?(b=b||{x:0,y:0,origin:new Float32Array(3),direction:new Float32Array(3)},b.x=t.x,b.y=t.y):t.kind==="leave"&&(b=null,a.hover&&a.hover(null,null)),t.kind==="up"&&C&&!C.moved&&t.t-C.t<500&&a.tap){let R=new Float32Array(3),z=new Float32Array(3);w.ray(t.x,t.y,R,z),a.tap(R,z)}(t.kind==="up"||t.kind==="cancel")&&(C=null),w.input(t.kind==="cancel"?{...t,kind:"up"}:t),M.redraw()}}var Nt={qlearning:()=>import("./chunks/qlearning-Z4AHJHON.js"),boids:()=>import("./chunks/boids-LA3BYAOM.js"),mlp:()=>import("./chunks/mlp-6NHPPMA5.js"),search:()=>import("./chunks/search-RY4PVUZQ.js"),specgaming:()=>import("./chunks/specgaming-DWKSQWX5.js"),logreg:()=>import("./chunks/logreg-WTETAWLT.js"),collapse:()=>import("./chunks/collapse-E2ST3HEL.js")};function kt(e){let u=new Map,A=[],o=null,f=0,h=typeof requestAnimationFrame=="function"?n=>requestAnimationFrame(n):n=>setTimeout(()=>n(performance.now()),1e3/60);function y(){if(!f){for(let n=0;n<A.length;n++)if(A[n].wants()){f=h(F);return}}}function F(n){f=0;for(let s=0;s<A.length;s++){let d=A[s];if(d.wants()&&d.due(n))try{d.frame(n)}catch(S){$(d.id,"error",S)}}y()}function r(n){let s=u.get(n);return s&&(u.delete(n),A.splice(A.indexOf(s),1)),s}function $(n,s,d){let S=r(n);if(d&&console.warn(`3D figure: ${d.message}`),S)try{S.dispose()}catch{}e({type:"fail",id:n,reason:s})}async function m(n){let{id:s}=n,d=null;try{d=ut(n.canvas,{...n,schedule:y},e)}catch{d=null}if(!d){e({type:"fail",id:s,reason:"context"});return}d.id=s,u.set(s,d),A.push(d),o=o||st(n.font);try{let[S,v]=await Promise.all([Nt[n.scene](),o]);u.get(s)===d&&(d.start(S,v,n.init),y())}catch(S){$(s,"error",S)}}return function(s){if(s.type==="create"){m(s);return}if(s.type==="dispose"){let S=r(s.id);S&&S.dispose();return}let d=u.get(s.id);if(d){try{d.receive(s)}catch(S){$(s.id,"error",S)}y()}}}if(typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope){let e=kt(u=>self.postMessage(u));self.onmessage=u=>e(u.data)}export{kt as createRuntime};
