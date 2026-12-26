import{a as Ze,c as Je}from"./chunks/chunk-6U4RK2AS.js";import{D as at,a as fe,c as Ae,d as Ke,e as Ye,f as Me,g as Qe,m as Se,n as xe,o as ce,p as Re,q as et,r as tt,s as ot,t as ke,u as rt,v as pe,w as Ce,x as ye}from"./chunks/chunk-ORAVNI2I.js";var nt=3.5,it=.2,st=.1,ct=1.18;function lt(e,l,b,t,h){let m=e[3]*l+e[7]*b+e[11]*t+e[15];h[0]=(e[0]*l+e[4]*b+e[8]*t+e[12])/m,h[1]=(e[1]*l+e[5]*b+e[9]*t+e[13])/m,h[2]=(e[2]*l+e[6]*b+e[10]*t+e[14])/m}function ut({target:e=[0,0,0],points:l=[[-1,-1,-1],[1,1,1]],margin:b=.9,azimuth:t=0,elevation:h=.6,minElevation:m=.1,maxElevation:y=1.45,fov:F=.62,sway:r=.14,period:O=24}={}){let p=Math.max(...l.map(s=>Math.hypot(s[0]-e[0],s[1]-e[1],s[2]-e[2]))),d={azimuth:t,elevation:h,distance:1},c={azimuth:t,elevation:h,distance:1},f={azimuth:t,elevation:h,distance:1},S=new Map,R=new Float32Array(3),n=Float32Array.from(e),i=Float32Array.of(0,1,0),g=!1,a=nt,A=0,C=0,u=0,w=0,x={width:1,height:1},D={min:.5,max:1.8},E={view:fe(),projection:fe(),viewProj:fe(),inverse:fe(),eye:R,center:n,fov:F,near:.1,far:100,get azimuth(){return f.azimuth+z()},get elevation(){return f.elevation},get distance(){return f.distance},setStill(s){g=s},resize:W,update:ve,input:te,ray:oe,home:k};function z(){return r*A*Math.sin(2*Math.PI*C/O)}function $(){let s=Math.cos(d.elevation),T=-s*Math.sin(d.azimuth),U=-Math.sin(d.elevation),M=-s*Math.cos(d.azimuth),H=Math.hypot(M,T)||1,j=-M/H,X=T/H;return{fx:T,fy:U,fz:M,rx:j,rz:X,ux:-U*X,uy:X*T-j*M,uz:U*j}}function V(s,T,U,M){let H=Math.tan(F/2),j=1/0,X=-1/0,J=1/0,re=-1/0;for(let q=0;q<l.length;q++){let Q=l[q][0]-U[0]+M.fx*s,I=l[q][1]-U[1]+M.fy*s,ne=l[q][2]-U[2]+M.fz*s,_=Q*M.fx+I*M.fy+ne*M.fz;if(_<=.01)return null;let we=(Q*M.rx+ne*M.rz)/(_*H*T),he=(Q*M.ux+I*M.uy+ne*M.uz)/(_*H);j=Math.min(j,we),X=Math.max(X,we),J=Math.min(J,he),re=Math.max(re,he)}return[j,X,J,re]}function W(s,T){let U=s/T,M=$(),H=Float32Array.from(e),j=.01,X=p*40;for(let q=0;q<3;q++){j=.01,X=p*40;for(let we=0;we<40;we++){let he=(j+X)/2,me=V(he,U,H,M);me&&Math.max(-me[0],me[1],-me[2],me[3])<=b?X=he:j=he}let Q=V(X,U,H,M),I=Math.tan(F/2)*X,ne=(Q[0]+Q[1])/2*I*U,_=(Q[2]+Q[3])/2*I;H[0]+=M.rx*ne+M.ux*_,H[1]+=M.uy*_,H[2]+=M.rz*ne+M.uz*_}n.set(H);let J=X,re=J/d.distance;x={width:s,height:T},d.distance=J,c.distance*=re,f.distance*=re,D={min:J*.42,max:J*1.7},E.near=Math.max(.01,J-p*3),E.far=J+p*4}function N(){let s=z();f.azimuth+=s,c.azimuth+=s,A=0,a=0}function k(){N(),c.azimuth=d.azimuth,c.elevation=d.elevation,c.distance=d.distance,u=0}function L(s,T){c.azimuth-=s/x.width*Math.PI*1.15,c.elevation=xe(c.elevation+T/x.height*Math.PI*.6,m,y)}function Y(s){c.distance=xe(c.distance*s,D.min,D.max)}function te(s){switch(s.kind){case"down":return N(),u=0,S.set(s.pointerId,{x:s.x,y:s.y,vx:0,t:s.t}),S.size===2&&(w=Z()),!0;case"move":{let T=S.get(s.pointerId);if(!T)return!1;if(a=0,S.size===1){let U=Math.max(1,s.t-T.t);L(s.x-T.x,s.y-T.y),T.vx=(s.x-T.x)/U}if(T.x=s.x,T.y=s.y,T.t=s.t,S.size===2){let U=Z();w>0&&U>0&&Y(w/U),w=U}return!0}case"up":{let T=S.get(s.pointerId);return T&&S.size===1&&!g&&s.t-T.t<60&&(u=xe(-T.vx*1e3/x.width*Math.PI*1.15,-4,4)),S.delete(s.pointerId),w=0,a=0,!0}case"wheel":return N(),Y(Math.exp(xe(s.delta,-400,400)*.0016)),!0;case"key":return N(),s.key==="ArrowLeft"?c.azimuth+=it:s.key==="ArrowRight"?c.azimuth-=it:s.key==="ArrowUp"?c.elevation=xe(c.elevation+st,m,y):s.key==="ArrowDown"?c.elevation=xe(c.elevation-st,m,y):s.key==="+"||s.key==="="?Y(1/ct):s.key==="-"||s.key==="_"?Y(ct):(s.key==="0"||s.key==="Home")&&k(),!0;default:return!1}}function Z(){let s=0,T=0,U=!0,M=0;return S.forEach(H=>{U?(s=H.x,T=H.y,U=!1):M=Math.hypot(H.x-s,H.y-T)}),M}function ve(s){let T=S.size>0,U=!1;if(u&&!T&&(c.azimuth+=u*s,u*=Math.exp(-3.2*s),Math.abs(u)<.01&&(u=0),U=!0),g)f.azimuth=c.azimuth,f.elevation=c.elevation,f.distance=c.distance,A=0;else{let j=T?16:7;f.azimuth=Se(f.azimuth,c.azimuth,j,s),f.elevation=Se(f.elevation,c.elevation,j,s),f.distance=Se(f.distance,c.distance,j,s),U=U||Math.abs(f.azimuth-c.azimuth)>1e-4||Math.abs(f.elevation-c.elevation)>1e-4||Math.abs(f.distance-c.distance)>1e-4*c.distance,a+=s,!T&&a>nt&&r>0&&(A=Math.min(1,A+s/2.5),C+=s,U=!0)}let M=f.azimuth+z(),H=Math.cos(f.elevation);return R[0]=n[0]+f.distance*H*Math.sin(M),R[1]=n[1]+f.distance*Math.sin(f.elevation),R[2]=n[2]+f.distance*H*Math.cos(M),Me(E.view,R,n,i),Ke(E.projection,F,x.width/x.height,E.near,E.far),Ae(E.viewProj,E.projection,E.view),Qe(E.inverse,E.viewProj),U}function oe(s,T,U,M){let H=2*s/x.width-1,j=1-2*T/x.height;lt(E.inverse,H,j,-1,U),lt(E.inverse,H,j,1,M),M[0]-=U[0],M[1]-=U[1],M[2]-=U[2];let X=Math.hypot(M[0],M[1],M[2])||1;M[0]/=X,M[1]/=X,M[2]/=X}return E}var ee=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DShadow;
`;var ue=`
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
`,Ie=`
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
`,_e=`${ee}
out vec2 vUv;

void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`,ft=`${ee}
void main() {
}
`;var dt=`
vec3 decode(vec3 c) {
  return c / max(1.0 - max(max(c.r, c.g), c.b), 1e-3);
}
`,It=`${ee}${dt}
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
`,Bt=`${ee}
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
`,zt=`${ee}${dt}${Ze}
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
`,Ot=6;function ht(e,l){let b={down:ce(e,_e,It,{uSource:0}),up:ce(e,_e,Bt,{uSource:0}),composite:ce(e,_e,zt,{uScene:0,uBloom:1})},t=e.createVertexArray(),h=l.floatTargets,m={width:0,height:0},y=null;function F(){Object.values(b).forEach(n=>Re(e,n))}function r(){y&&(e.deleteFramebuffer(y.msaa),e.deleteFramebuffer(y.resolve),e.deleteRenderbuffer(y.color),e.deleteRenderbuffer(y.depth),e.deleteTexture(y.scene),y.levels.forEach(n=>{e.deleteFramebuffer(n.framebuffer),e.deleteTexture(n.texture)}),y=null)}function O(n,i){let g=[],a=n,A=i;for(let C=0;C<Ot&&Math.min(a,A)>24;C++){a=Math.max(1,a>>1),A=Math.max(1,A>>1);let u=pe(e,{width:a,height:A,internalFormat:e.R11F_G11F_B10F,format:e.RGB,type:e.HALF_FLOAT}),w=ye(e,u);if(w||(e.deleteTexture(u),u=pe(e,{width:a,height:A,internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}),w=ye(e,u)),!w){e.deleteTexture(u);break}g.push({texture:u,framebuffer:w,width:a,height:A})}return g}function p(n,i){if(n===m.width&&i===m.height&&y)return!0;r(),m={width:n,height:i};let g=h?e.RGBA16F:e.RGBA8,a=Math.min(4,l.maxSamples),A=Ce(e,g,n,i,a),C=Ce(e,e.DEPTH_COMPONENT24,n,i,a),u=ye(e,A,C),w=pe(e,{width:n,height:i,internalFormat:g,format:e.RGBA,type:h?e.HALF_FLOAT:e.UNSIGNED_BYTE}),x=ye(e,w);return y={color:A,depth:C,msaa:u,scene:w,resolve:x,levels:h?O(n,i):[]},!u||!x?(r(),!1):!0}function d(n){e.bindFramebuffer(e.FRAMEBUFFER,y.msaa),e.viewport(0,0,m.width,m.height),e.clearColor(n[0],n[1],n[2],0),e.clearDepth(1),e.depthMask(!0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT)}function c(n,i,g,a,A,C){e.bindFramebuffer(e.FRAMEBUFFER,a),e.viewport(0,0,A,C),e.useProgram(n.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,i),e.uniform2f(n.uniforms.uTexel,g[0],g[1]),e.drawArrays(e.TRIANGLES,0,3)}let f=new Float32Array(2);function S(n,i,{exposure:g,bloom:a,vignette:A,seed:C}){let{levels:u}=y;e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.bindFramebuffer(e.READ_FRAMEBUFFER,y.msaa),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,y.resolve),e.blitFramebuffer(0,0,m.width,m.height,0,0,m.width,m.height,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.bindVertexArray(t);let w=a>0&&u.length>1;if(w){let D=b.down;e.useProgram(D.program);for(let E=0;E<u.length;E++){let z=E===0?y.scene:u[E-1].texture,$=E===0?m:u[E-1];e.useProgram(D.program),e.uniform1i(D.uniforms.uFirst,E===0?1:0),f[0]=1/$.width,f[1]=1/$.height,c(D,z,f,u[E].framebuffer,u[E].width,u[E].height)}e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE);for(let E=u.length-1;E>0;E--)f[0]=1/u[E].width,f[1]=1/u[E].height,c(b.up,u[E].texture,f,u[E-1].framebuffer,u[E-1].width,u[E-1].height);e.disable(e.BLEND)}let x=b.composite;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,n,i),e.useProgram(x.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,y.scene),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,w?u[0].texture:y.scene),e.uniform1f(x.uniforms.uExposure,g),e.uniform1f(x.uniforms.uBloomStrength,w?a/u.length:0),e.uniform1f(x.uniforms.uVignette,A),e.uniform1f(x.uniforms.uSeed,C),e.drawArrays(e.TRIANGLES,0,3)}function R(){r(),Object.values(b).forEach(n=>e.deleteProgram(n.program)),e.deleteVertexArray(t)}return{programs:Object.values(b),finish:F,resize:p,release:r,begin:d,end:S,dispose:R,get size(){return m}}}var Ht=.075;function mt(e,l){let b=null,t=null,h=e.createSampler(),m=e.createSampler(),y=fe(),F=fe(),r=new Float32Array(3),O=new Float32Array(3),p={size:l,viewProj:fe(),penumbra:0,texel:0,ok:!1,make:d,release:c,fit:f,begin:S,bind:R,dispose:n};[[h,e.LINEAR],[m,e.NEAREST]].forEach(([i,g])=>{e.samplerParameteri(i,e.TEXTURE_MIN_FILTER,g),e.samplerParameteri(i,e.TEXTURE_MAG_FILTER,g),e.samplerParameteri(i,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.samplerParameteri(i,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}),e.samplerParameteri(h,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.samplerParameteri(h,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);function d(){return b?!1:(b=pe(e,{width:l,height:l,internalFormat:e.DEPTH_COMPONENT24,format:e.DEPTH_COMPONENT,type:e.UNSIGNED_INT,filter:e.NEAREST}),t=ye(e,null,b),p.ok=!!t,!0)}function c(){e.deleteFramebuffer(t),e.deleteTexture(b),b=null,t=null,p.ok=!1}function f(i,g,a){let A=a*.25,C=a*4;r[0]=g[0]+i[0]*a*2,r[1]=g[1]+i[1]*a*2,r[2]=g[2]+i[2]*a*2,O[0]=0,O[1]=Math.abs(i[1])>.99?0:1,O[2]=Math.abs(i[1])>.99?1:0,Me(y,r,g,O),Ye(F,-a,a,-a,a,A,C),Ae(p.viewProj,F,y),p.texel=2*a/l,p.penumbra=(C-A)*Ht/p.texel}function S(){e.bindFramebuffer(e.FRAMEBUFFER,t),e.viewport(0,0,l,l),e.depthMask(!0),e.clearDepth(1),e.clear(e.DEPTH_BUFFER_BIT),e.enable(e.DEPTH_TEST),e.depthFunc(e.LESS),e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(1.6,2.5)}function R(i,g){e.activeTexture(e.TEXTURE0+i),e.bindTexture(e.TEXTURE_2D,b),e.bindSampler(i,h),e.activeTexture(e.TEXTURE0+g),e.bindTexture(e.TEXTURE_2D,b),e.bindSampler(g,m)}function n(){c(),e.deleteSampler(h),e.deleteSampler(m)}return p}var pt="IntroAI 3D Inter",ae=44,vt=7,de=512,bt="\u2190\u2191\u2192\u2193",Gt=`${Array.from({length:95},(e,l)=>String.fromCharCode(32+l)).join("")}\u2212\xD7\xB7\u2013${bt}`,ge=16,$t=`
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
`,gt=`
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
`,Vt=`${gt}${be}
void main() {
  vec4 c = glyph();

  if (c.a < 0.004) {
    discard;
  }

  writeColor(c.rgb, c.a);
}
`,jt=`${gt}
layout(location = 0) out vec4 outColor;

void main() {
  vec4 c = glyph();

  if (c.a < 0.004) {
    discard;
  }

  outColor = c;
}
`,Te=1e20;function wt(e,l,b,t,h,m,y){for(let r=0;r<t;r++)h[r]=e[l+r*b];m[0]=0,y[0]=-Te,y[1]=Te;let F=0;for(let r=1;r<t;r++){let O=(h[r]+r*r-(h[m[F]]+m[F]*m[F]))/(2*r-2*m[F]);for(;O<=y[F];)F-=1,O=(h[r]+r*r-(h[m[F]]+m[F]*m[F]))/(2*r-2*m[F]);F+=1,m[F]=r,y[F]=O,y[F+1]=Te}F=0;for(let r=0;r<t;r++){for(;y[F+1]<r;)F+=1;e[l+r*b]=(r-m[F])*(r-m[F])+h[m[F]]}}function xt(e,l,b,t){for(let h=0;h<l;h++)wt(e,h,l,b,t.f,t.v,t.z);for(let h=0;h<b;h++)wt(e,h*l,1,l,t.f,t.v,t.z)}function yt(e,l){return(typeof OffscreenCanvas=="function"?new OffscreenCanvas(e,l):Object.assign(document.createElement("canvas"),{width:e,height:l})).getContext("2d",{willReadFrequently:!0})}function Wt(e,l,b,t,h){let m={"\u2191":0,"\u2192":Math.PI/2,"\u2193":Math.PI,"\u2190":-Math.PI/2}[l];e.save(),e.translate(b,t),e.rotate(m),e.beginPath(),e.moveTo(0,-.36*h),e.lineTo(.27*h,-.07*h),e.lineTo(.085*h,-.07*h),e.lineTo(.085*h,.34*h),e.lineTo(-.085*h,.34*h),e.lineTo(-.085*h,-.07*h),e.lineTo(-.27*h,-.07*h),e.closePath(),e.fill(),e.restore()}async function Tt(e,l=1500){let b="sans-serif";if(e&&typeof FontFace=="function"&&self.fonts)try{let a=new FontFace(pt,`url(${e})`,{weight:"100 900"});await Promise.race([a.load(),new Promise((A,C)=>setTimeout(C,l))]),self.fonts.add(a),b=`"${pt}", sans-serif`}catch{}let t=`500 ${ae}px ${b}`,h=yt(8,8),m=new Map,y=vt+1,F=0,r=0,O=0;h.font=t;let p=[...Gt].map(a=>{let A=bt.includes(a),C=h.measureText(a===" "?"n":a),u=Math.ceil(A?.3*ae:C.actualBoundingBoxLeft),w=Math.ceil(A?.3*ae:C.actualBoundingBoxRight),x=Math.ceil(A?.62*ae:C.actualBoundingBoxAscent),D=Math.ceil(A?.1*ae:C.actualBoundingBoxDescent),E=A?.72*ae:h.measureText(a).width,z=a===" "?0:u+w+2*y,$=a===" "?0:x+D+2*y;F+z>de&&(F=0,r+=O,O=0);let V={char:a,arrow:A,left:u,right:w,ascent:x,descent:D,advance:E,width:z,height:$,x:F,y:r};return F+=z,O=Math.max(O,$),V}),d=r+O,c=yt(de,d);c.font=t,c.fillStyle="#fff",c.textBaseline="alphabetic",p.forEach(a=>{a.width&&(a.arrow?Wt(c,a.char,a.x+y+a.left,a.y+y+a.ascent-.26*ae,ae):c.fillText(a.char,a.x+y+a.left,a.y+y+a.ascent))});let f=c.getImageData(0,0,de,d).data,S=new Uint8Array(de*d),R=Math.max(...p.map(a=>Math.max(a.width,a.height))),n=new Float64Array(R*R),i=new Float64Array(R*R),g={f:new Float64Array(R),v:new Uint16Array(R),z:new Float64Array(R+1)};return p.forEach(a=>{let{width:A,height:C}=a;if(m.set(a.char,{advance:a.advance/ae,x0:-(a.left+y)/ae,x1:(a.right+y)/ae,y0:-(a.descent+y)/ae,y1:(a.ascent+y)/ae,u0:a.x/de,v0:a.y/d,u1:(a.x+A)/de,v1:(a.y+C)/d,blank:!A}),!!A){for(let u=0;u<C;u++)for(let w=0;w<A;w++){let x=f[4*((a.y+u)*de+a.x+w)+3]/255,D=u*A+w;n[D]=x===1?0:x===0?Te:Math.max(0,.5-x)**2,i[D]=x===1?Te:x===0?0:Math.max(0,x-.5)**2}xt(n,A,C,g),xt(i,A,C,g);for(let u=0;u<C;u++)for(let w=0;w<A;w++){let x=u*A+w,D=Math.sqrt(n[x])-Math.sqrt(i[x]);S[(a.y+u)*de+a.x+w]=Math.round(255*Math.min(1,Math.max(0,.5-D/(2*vt))))}}}),{width:de,height:d,data:S,glyphs:m}}function Ft(e,l){let b=`${ee}${ue}${$t}`,t={uAtlas:5},h=new Set,m=null,y=null;function F(){m={world:ce(e,b,`${ee}${ue}${Vt}`,t),overlay:ce(e,b,`${ee}${ue}${jt}`,t)},e.pixelStorei(e.UNPACK_ALIGNMENT,1),y=pe(e,{width:l.width,height:l.height,internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,data:l.data}),e.pixelStorei(e.UNPACK_ALIGNMENT,4),h.forEach(p=>p())}function r(p){let d=new Float32Array(p*ge),c=ge*4,f=new Int8Array(24),S=null,R=null,n=0,i=-1;function g(){S=et(e,e.ARRAY_BUFFER,d.byteLength,e.DYNAMIC_DRAW),R=ot(e,[3,4,5,6].map((u,w)=>({buffer:S,location:u,size:4,stride:c,offset:w*16,divisor:1}))),i=-1}g(),h.add(g);function a(u,w,x,D,E,z,$,V,W){let N=l.glyphs.get(u)||l.glyphs.get("?");if(!N.blank&&n<p){let k=n*ge;d[k]=w,d[k+1]=x,d[k+2]=D,d[k+3]=E,d[k+4]=z+N.x0,d[k+5]=$+N.y0,d[k+6]=z+N.x1,d[k+7]=$+N.y1,d[k+8]=N.u0,d[k+9]=N.v0,d[k+10]=N.u1,d[k+11]=N.v1,d[k+12]=V[0],d[k+13]=V[1],d[k+14]=V[2],d[k+15]=W,n+=1}return N.advance}function A(u){let w=0;for(let x=0;x<u.length;x++){let D=l.glyphs.get(u[x])||l.glyphs.get("?");w+=D.advance}return w}return{get count(){return n},clear(){n=0,i=-1},text(u,w,x,D,E,z,$=.5,V=-.36,W=1){let N=A(u),k=-N*$;for(let L=0;L<u.length;L++)k+=a(u[L],w,x,D,E,k,V,z,W);return N},number(u,w,x,D,E,z,$,V=.5,W=-.36,N=1){let k=10**w,L=Math.round(Math.abs(u)*k);Math.abs(Math.abs(u)*k-Math.floor(Math.abs(u)*k)-.5)<1e-9&&(L=Math.round(Number(Math.abs(u).toFixed(w))*k));let Y=0;do f[Y]=L%10,L=Math.floor(L/10),Y+=1;while(L>0||Y<=w);let te=!1,Z=w?l.glyphs.get(".").advance:0;for(let s=0;s<Y;s++)te=te||f[s]!==0,Z+=l.glyphs.get(Et[f[s]]).advance;let ve=u<0&&te;ve&&(Z+=l.glyphs.get("\u2212").advance);let oe=-Z*V;ve&&(oe+=a("\u2212",x,D,E,z,oe,W,$,N));for(let s=Y-1;s>=0;s--)oe+=a(Et[f[s]],x,D,E,z,oe,W,$,N),s===w&&w&&(oe+=a(".",x,D,E,z,oe,W,$,N));return Z},panel(u,w,x,D,E,z,$,V,W,N,k=!1){if(n<p){let L=n*ge;d[L]=u,d[L+1]=w,d[L+2]=x,d[L+3]=1,d[L+4]=D,d[L+5]=E,d[L+6]=z,d[L+7]=$,d[L+8]=-1,d[L+9]=V,d[L+10]=k?1:0,d[L+11]=0,d[L+12]=W[0],d[L+13]=W[1],d[L+14]=W[2],d[L+15]=N,n+=1}},width:A,draw({world:u,right:w,up:x,screenWidth:D,screenHeight:E,halo:z,haloWidth:$=.12,pixels:V=!1}){if(!n)return;i!==n&&(tt(e,S,d,n*ge),i=n);let W=u?m.world:m.overlay,N=W.uniforms;e.useProgram(W.program),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,y),e.uniform1i(N.uMode,u?0:V?2:1),u?(e.uniform3f(N.uRight,w[0],w[1],w[2]),e.uniform3f(N.uUp,x[0],x[1],x[2])):e.uniform2f(N.uScreen,D,E),e.uniform4f(N.uHalo,z[0],z[1],z[2],z[3]),e.uniform1f(N.uHaloWidth,$),e.bindVertexArray(R),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,n)},touch(){i=-1},dispose(){h.delete(g),e.deleteBuffer(S),e.deleteVertexArray(R)}}}function O(){e.deleteTexture(y),Object.values(m).forEach(p=>e.deleteProgram(p.program))}return F(),{get programs(){return Object.values(m)},batch:r,restore:F,dispose:O}}var Et="0123456789";function Be(e){let l=String(e.getParameter(e.RENDERER)),b=l.startsWith("WebKit")&&e.getExtension("WEBGL_debug_renderer_info");return b?String(e.getParameter(b.UNMASKED_RENDERER_WEBGL)):l}var At=e=>/swiftshader|llvmpipe|softpipe|basic render|software/i.test(Be(e));var Le={uShadowMap:6,uShadowDepth:7},Ee=4096,qt=9.2,Kt=24e5,Yt=5e3,Qt=3e3,Zt=`
layout(location = 0) in vec3 aPosition;
uniform float uSize;
out vec3 vWorld;

void main() {
  vWorld = vec3(uFootprint.x + aPosition.x * uSize, uFloor.x, uFootprint.y + aPosition.z * uSize);
  gl_Position = uViewProj * vec4(vWorld, 1.0);
}
`,Jt=`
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
`;function Mt(e,l,b){let t=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!1,failIfMajorPerformanceCaveat:!l.software});if(!t)return null;if(!l.software&&At(t))return Ne(),null;let h={floatTargets:!1,maxSamples:0,timer:!1},m=null;function y(){m=t.getExtension("EXT_disjoint_timer_query_webgl2"),h.floatTargets=!!t.getExtension("EXT_color_buffer_float"),h.maxSamples=t.getParameter(t.MAX_SAMPLES)||0,h.timer=!!m,t.getExtension("KHR_parallel_shader_compile")}y();let F=l.id,r=new Float32Array(216),O=new Float32Array(3),p=l.debug?{intervals:new Float32Array(Ee),cpu:new Float32Array(Ee),gpu:new Float32Array(Ee),draws:new Float32Array(Ee),count:0,gpuCount:0,drawCalls:0}:null,d=[],c=[],f={exposure:1,bloom:0,vignette:0,seed:0},S=[],R=null,n=null,i=null,g=null,a=null,A=null,C=0,u=!1,w=!1,x=!1,D=!1,E=!1,z=0,$=0,V=!1,W=!0,N=!0,k=0,L=Math.max(1,l.width),Y=Math.max(1,l.height),te=l.ratio||1,Z=1,ve=0,oe=1,s=1,T=null,U=1e3/60,M=0,H=0,j=0,X=!1,J=0,re=0,q=null,Q=null,I={id:null,x:0,y:0,t:0,origin:new Float32Array(3),direction:new Float32Array(3)},ne=new Set,_={gl:t,caps:h,colors:l.colors,dark:l.dark,still:l.still,studio:null,camera:null,text:null,atlas:null,width:L,height:Y,ratio:te,renderWidth:1,renderHeight:1,floor:{height:0,footprint:[0,0,1,1],contact:.35,reach:.25,pool:3,shadowReach:2},bounds:{center:[0,0,0],radius:1},lightCount:0,fog:0,program:we,mesh:(o,v)=>ke(t,o,v),send:o=>b({type:"scene",id:F,message:o}),redraw(){W=!0,l.schedule()},shadowsMoved(){N=!0},drawFloor(){t.depthFunc(t.LESS),Xe(),t.depthFunc(t.LEQUAL)},light:he};function we({vertex:o,fragment:v,samplers:P={},shadow:B=!1}){let K={...P,...Le},G={color:ce(t,`${ee}${ue}${o}`,`${ee}${ue}${Ie}${be}${v}`,K),shadow:B?ce(t,`${ee}#define SHADOW
${ue}${o}`,ft,{}):null};return c.push(G.color),G.shadow&&c.push(G.shadow),G}function he(o,v,P,B,K,G,ie,se){let le=124+o*8;r[le]=v,r[le+1]=P,r[le+2]=B,r[le+3]=K,r[le+4]=G,r[le+5]=ie,r[le+6]=se,r[le+7]=0}function me(){for(d.length=0,J=0,re=0;m&&d.length<4;)d.push(t.createQuery())}function ze(){let o=ce(t,`${ee}${ue}${Zt}`,`${ee}${ue}${Ie}${be}${Jt}`,Le),v=t.createBuffer();return t.bindBuffer(t.UNIFORM_BUFFER,v),t.bufferData(t.UNIFORM_BUFFER,r.byteLength,t.DYNAMIC_DRAW),t.bindBufferBase(t.UNIFORM_BUFFER,0,v),c.push(o),{ubo:v,post:ht(t,h),shadows:mt(t,1024),floor:{program:o,mesh:ke(t,at())}}}function Oe(o,v){let P=C;D=!1,setTimeout(()=>{P===C&&!w&&!t.isContextLost()&&l.fail(o,v)},100)}async function St(){let o=t.getExtension("KHR_parallel_shader_compile"),v=({program:P})=>!t.getProgramParameter(P,o.COMPLETION_STATUS_KHR);for(;o&&!t.isContextLost()&&(c.some(v)||n.post.programs.some(v));)await new Promise(P=>{setTimeout(P,8)})}function He(){try{for(n.post.finish();c.length;)Re(t,c.shift());return!0}catch(o){return Oe("shader",o),!1}}function Ge(){let o=Math.min(1,Z,Math.sqrt(Kt/(L*Y*te*te)));oe=Math.max(1,Math.round(L*te*o)),s=Math.max(1,Math.round(Y*te*o)),_.renderWidth=oe,_.renderHeight=s}function $e(){e.width=Math.max(1,Math.round(L*te)),e.height=Math.max(1,Math.round(Y*te)),_.width=L,_.height=Y,_.ratio=te,g.resize(L,Y),Ge()}function Ve(){return n.shadows.make()&&(N=!0),n.post.resize(oe,s)?!0:(Oe("targets"),!1)}function je(){clearTimeout($),V||($=setTimeout(()=>{D&&(n.post.release(),n.shadows.release())},Qt))}function Pe(){clearTimeout(z),u&&V&&(z=setTimeout(()=>l.fail("lost"),Yt))}function Ue(){A=_.colors,T=Je(_.colors,_.dark),_.studio=T;let o=Math.max(...T.backdrop);for(let v=0;v<3;v++)O[v]=T.backdrop[v]/(1+o);We()}function We(){n&&T&&(n.shadows.fit(T.light.direction,_.bounds.center,_.bounds.radius),N=!0)}function Rt(o){let{light:v,env:P}=T,B=oe,K=s,{floor:G}=_;r.set(g.view,0),r.set(g.projection,16),r.set(g.viewProj,32),r.set(n.shadows.viewProj,48),r[64]=g.eye[0],r[65]=g.eye[1],r[66]=g.eye[2],r[67]=o,r[68]=v.direction[0],r[69]=v.direction[1],r[70]=v.direction[2],r[71]=v.intensity,r[72]=v.color[0],r[73]=v.color[1],r[74]=v.color[2],r[75]=n.shadows.penumbra,r[76]=B,r[77]=K,r[78]=1/B,r[79]=1/K,r[80]=1/n.shadows.size,r[81]=.001,r[82]=n.shadows.ok?1:0,r[83]=v.shadow,r.set(P,84),r[156]=T.backdrop[0],r[157]=T.backdrop[1],r[158]=T.backdrop[2],r[159]=_.dark?1:0,r[160]=T.fog[0],r[161]=T.fog[1],r[162]=T.fog[2],r[163]=_.fog,r[164]=G.height,r[165]=G.pool,r[166]=T.pool,r[167]=_.lightCount,r[168]=G.footprint[0],r[169]=G.footprint[1],r[170]=G.footprint[2],r[171]=G.footprint[3],r[172]=G.contact,r[173]=G.reach,r[174]=G.shadowReach,r[175]=0,r[176]=T.exposure,r[177]=_.still?1:0,r[178]=n.shadows.texel*2.5,r[179]=0,r.set(T.sh,180),t.bindBuffer(t.UNIFORM_BUFFER,n.ubo),t.bufferData(t.UNIFORM_BUFFER,r,t.DYNAMIC_DRAW)}function Xe(){let{floor:o}=n;t.useProgram(o.program.program),t.uniform1f(o.program.uniforms.uSize,_.bounds.radius*40),rt(t,o.mesh)}function _t(){return!m||J-re>=d.length?!1:(t.beginQuery(m.TIME_ELAPSED_EXT,d[J%d.length]),J+=1,!0)}function Lt(){for(;re<J&&t.getQueryParameter(d[re%d.length],t.QUERY_RESULT_AVAILABLE);){let o=d[re%d.length],v=t.getParameter(m.GPU_DISJOINT_EXT),P=t.getQueryParameter(o,t.QUERY_RESULT)/1e6;re+=1,v||(M=M*.9+P/U*.1,p&&(p.gpu[p.gpuCount%Ee]=P,p.gpuCount+=1))}}function Pt(o){let v=m?M>.85:o,P=m?M<.45:!o;H=v?H+1:0,j=P?j+1:0;let B=Z;H>24&&Z>.5?B=Math.max(.5,Z*.85):j>240&&Z<1&&(B=Math.min(1,Z/.85)),B!==Z&&(Z=B,H=0,j=0,Ge())}function Ut(o){let v=p?performance.now():0,P=k?Math.min(.1,(o-k)/1e3):1/60,B=k?o-k:0;B>4&&(U=B<U?B:U+(Math.min(B,34)-U)*.002),k=o;let K=g.update(P);q&&i.hover&&(g.ray(q.x,q.y,q.origin,q.direction),i.hover(q.origin,q.direction));let G=i.update?i.update(P,o/1e3):!1;if(c.length&&!He()||!Ve())return;m&&Lt();let ie=_t();if(Rt(o/1e3),N&&n.shadows.ok&&i.draw&&(n.shadows.begin(),t.enable(t.CULL_FACE),t.cullFace(t.BACK),i.draw("shadow"),t.disable(t.POLYGON_OFFSET_FILL),N=!1),n.shadows.bind(Le.uShadowMap,Le.uShadowDepth),n.post.begin(O),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.enable(t.CULL_FACE),t.cullFace(t.BACK),t.disable(t.BLEND),i.drawsFloor||Xe(),i.draw("color"),t.disable(t.BLEND),t.depthMask(!0),f.exposure=T.exposure,f.bloom=_.dark?.085:.035,f.vignette=_.dark?.32:.04,f.seed=o%997/997*61,n.post.end(e.width,e.height,f),i.overlay&&(t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),i.overlay(e.width,e.height),t.disable(t.BLEND)),ie&&t.endQuery(m.TIME_ELAPSED_EXT),Pt(X&&B>U*1.6),W=K||G,X=W,p){let se=p.count%Ee;p.intervals[se]=B,p.cpu[se]=performance.now()-v,p.draws[se]=p.drawCalls,p.drawCalls=0,p.count+=1}E||(E=!0,b({type:"ready",id:F}))}if(p){let{drawArrays:o,drawElements:v,drawArraysInstanced:P,drawElementsInstanced:B}=t;t.drawArrays=(K,G,ie)=>{p.drawCalls+=1,o.call(t,K,G,ie)},t.drawElements=(K,G,ie,se)=>{p.drawCalls+=1,v.call(t,K,G,ie,se)},t.drawArraysInstanced=(K,G,ie,se)=>{p.drawCalls+=1,P.call(t,K,G,ie,se)},t.drawElementsInstanced=(K,G,ie,se,le)=>{p.drawCalls+=1,B.call(t,K,G,ie,se,le)}}function De(o,v){return o.length?o[Math.min(o.length-1,Math.floor(v*o.length))]:0}function Fe(o,v){let P=Array.from(o.subarray(0,Math.min(v,Ee))).filter(B=>B>0).sort((B,K)=>B-K);return{frames:P.length,median:De(P,.5),p95:De(P,.95),p99:De(P,.99),max:P.length?P[P.length-1]:0,over16:P.filter(B=>B>17.5).length,over33:P.filter(B=>B>34).length}}function Dt(){return{id:F,renderer:Be(t),canvas:[e.width,e.height],render:[oe,s],scale:Z,interval:Fe(p.intervals,p.count),cpu:Fe(p.cpu,p.count),gpu:Fe(p.gpu,p.gpuCount),draws:Fe(p.draws,p.count).median,caps:h,state:{started:x,visible:V,dirty:W,lost:u,ready:E}}}function Nt(){$e(),!(!He()||!Ve())&&(A!==_.colors&&(Ue(),i.theme()),i.resize&&i.resize(L,Y),g.setStill(_.still),We(),x=!0,D=!0,je(),_.redraw())}async function qe(){let o=C+=1;try{if(n=n||ze(),i)a.restore(),c.push(...a.programs),i.gpu();else{let{module:v,glyphs:P,init:B}=R;a=Ft(t,P),c.push(...a.programs),g=ut(typeof v.camera=="function"?v.camera(L):v.camera),g.setStill(_.still),Object.assign(_,{camera:g,text:a,atlas:P}),Ue();let K=v.default(_,B);K.gpu(),i=K}S.splice(0).forEach(v=>i.message(v)),await St(),o===C&&!w&&!t.isContextLost()&&Nt()}catch(v){if(!t.isContextLost())throw v}}e.addEventListener("webglcontextlost",o=>{w||(o.preventDefault(),u=!0,D=!1,E=!1,c.length=0,b({type:"lost",id:F}),Pe())}),e.addEventListener("webglcontextrestored",()=>{if(w){Ne();return}u=!1,Pe(),y(),me(),n=null,R&&qe().catch(o=>l.fail("error",o))});function Ne(){let o=t.getExtension("WEBGL_lose_context");o&&o.loseContext()}return t.isContextLost()||(me(),n=ze()),{async start(o,v,P){R={module:o,glyphs:v,init:P},t.isContextLost()||await qe()},wants(){return D&&V&&W&&L>0},due(o){return o-ve>=qt},frame(o){ve=o;try{Ut(o)}catch(v){if(!t.isContextLost())throw v}},state(){return i&&i.state?i.state():null},receive(o){switch(o.type){case"resize":L=Math.max(1,o.width),Y=Math.max(1,o.height),te=o.ratio||1,x&&($e(),i.resize&&i.resize(L,Y),_.redraw());break;case"visible":V=o.visible,k=0,je(),Pe(),V&&_.redraw();break;case"theme":_.colors=o.colors,_.dark=o.dark,x&&(Ue(),i.theme(),_.redraw());break;case"motion":_.still=o.still,x&&(g.setStill(o.still),i.motion&&i.motion(),_.redraw());break;case"input":x&&Ct(o);break;case"scene":i?(i.message(o.message),_.redraw()):S.push(o.message);break;case"debug":if(o.action==="report"&&p)b({type:"debug",id:F,report:Dt()});else if(o.action==="reset"&&p)p.count=0,p.gpuCount=0;else if(o.action==="lose"){let v=t.getExtension("WEBGL_lose_context");v&&(v.loseContext(),setTimeout(()=>v.restoreContext(),o.after||500))}break;default:}},dispose(){w=!0,D=!1,clearTimeout(z),clearTimeout($),i&&i.dispose&&i.dispose(),Ne()}};function kt(o){return o.kind==="down"?I.id!==null?(i.release(!0),g.input({kind:"down",pointerId:I.id,x:I.x,y:I.y,t:I.t}),ne.add(I.id),I.id=null,!1):ne.size||(g.ray(o.x,o.y,I.origin,I.direction),!i.press(I.origin,I.direction,o.pointer))?!1:(I.id=o.pointerId,I.x=o.x,I.y=o.y,I.t=o.t,!0):I.id===null||o.pointerId!==I.id?!1:(o.kind==="move"?(I.x=o.x,I.y=o.y,I.t=o.t,g.ray(o.x,o.y,I.origin,I.direction),i.drag(I.origin,I.direction)):(o.kind==="up"||o.kind==="cancel")&&(I.id=null,i.release(o.kind==="cancel")),!0)}function Ct(o){if(i.press){if(kt(o)){_.redraw();return}o.kind==="down"?ne.add(o.pointerId):(o.kind==="up"||o.kind==="cancel")&&ne.delete(o.pointerId)}if(o.kind==="down"?Q={x:o.x,y:o.y,t:o.t,moved:!1}:o.kind==="move"&&Q&&(Q.moved=Q.moved||Math.hypot(o.x-Q.x,o.y-Q.y)>6),o.kind==="move"&&!o.buttons&&o.pointer!=="touch"?(q=q||{x:0,y:0,origin:new Float32Array(3),direction:new Float32Array(3)},q.x=o.x,q.y=o.y):o.kind==="leave"&&(q=null,i.hover&&i.hover(null,null)),o.kind==="up"&&Q&&!Q.moved&&o.t-Q.t<500&&i.tap){let v=new Float32Array(3),P=new Float32Array(3);g.ray(o.x,o.y,v,P),i.tap(v,P)}(o.kind==="up"||o.kind==="cancel")&&(Q=null),g.input(o.kind==="cancel"?{...o,kind:"up"}:o),_.redraw()}}var eo={qlearning:()=>import("./chunks/qlearning-BYE2S753.js"),boids:()=>import("./chunks/boids-P56LXLCY.js"),mlp:()=>import("./chunks/mlp-N3ICEBME.js"),search:()=>import("./chunks/search-PL7BDKD2.js"),specgaming:()=>import("./chunks/specgaming-HNRX52CR.js"),logreg:()=>import("./chunks/logreg-EGAGZVYE.js"),collapse:()=>import("./chunks/collapse-C6P46AKD.js")};function to(e){let l=new Map,b=[],t=null,h=0,m=typeof requestAnimationFrame=="function"?c=>requestAnimationFrame(c):c=>setTimeout(()=>c(performance.now()),1e3/60);function y(){if(!h){for(let c=0;c<b.length;c++)if(b[c].wants()){h=m(F);return}}}function F(c){h=0;for(let f=0;f<b.length;f++){let S=b[f];if(S.wants()&&S.due(c))try{S.frame(c)}catch(R){O(S.id,"error",R)}}y()}function r(c){let f=l.get(c);return f&&(l.delete(c),b.splice(b.indexOf(f),1)),f}function O(c,f,S){let R=r(c),n=null;if(R){S&&console.warn(`3D figure: ${S.message}`);try{n=R.state()}catch{}try{R.dispose()}catch{}e({type:"fail",id:c,reason:f,state:n})}}function p({scene:c,font:f}){return t=t||Tt(f),Promise.all([eo[c](),t])}async function d(c){let{id:f}=c,S=null;try{S=Mt(c.canvas,{...c,schedule:y,fail:(R,n)=>O(f,R,n)},e)}catch{S=null}if(!S){e({type:"fail",id:f,reason:"context"});return}S.id=f,l.set(f,S),b.push(S);try{let[R,n]=await p(c);l.get(f)===S&&await S.start(R,n,c.init)}catch(R){O(f,"error",R)}}return function(f){if(f.type==="prepare"){p(f).catch(()=>{});return}if(f.type==="create"){d(f);return}if(f.type==="dispose"){let R=r(f.id);R&&R.dispose();return}let S=l.get(f.id);if(S){try{S.receive(f)}catch(R){O(f.id,"error",R)}y()}}}if(typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope){let e=to(l=>self.postMessage(l));self.onmessage=l=>e(l.data)}export{to as createRuntime};
