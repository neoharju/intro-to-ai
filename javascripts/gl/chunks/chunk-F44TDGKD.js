import{a as H,b as ee,c as O,d as re,f as te,g as oe,o as $,p as ae}from"./chunk-VUQCYYFU.js";var I=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DShadow;
`;var ie=`
layout(std140) uniform Frame {
mat4 uView;
mat4 uProj;
mat4 uViewProj;
mat4 uLightViewProj;
vec4 uCamera;
vec4 uLightDir;
vec4 uLightColor;
vec4 uViewport;
vec4 uShadow;
vec4 uEnv[10];
vec4 uPoint[8];
vec4 uBackdrop;
vec4 uFog;
vec4 uFloor;

vec4 uFootprint;
vec4 uFootprint2;
vec4 uMisc;

vec4 uSH[9];
vec4 uMist;

};
`,ve=`
vec3 irradiance(vec3 n) {
return max(uSH[0].rgb + uSH[1].rgb * n.y + uSH[2].rgb * n.z + uSH[3].rgb * n.x + uSH[4].rgb * (n.x * n.y)
+ uSH[5].rgb * (n.y * n.z) + uSH[6].rgb * (3.0 * n.z * n.z - 1.0) + uSH[7].rgb * (n.x * n.z)
+ uSH[8].rgb * (n.x * n.x - n.y * n.y), vec3(0.0));
}
`,Re=`
const float PI = 3.14159265359;
struct Material {
vec3 albedo;
float roughness;
float metalness;
vec3 emissive;
float ao;
};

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

vec2 envBRDF(float roughness, float NoV) {
const vec4 c0 = vec4(-1.0, -0.0275, -0.572, 0.022);
const vec4 c1 = vec4(1.0, 0.0425, 1.04, -0.04);
vec4 r = roughness * c0 + c1;
float a004 = min(r.x * r.x, exp2(-9.28 * NoV)) * r.x + r.y;
return vec2(-1.04, 1.04) * a004 + r.zw;
}

float mirrored = 1.0;
${ve}

vec3 sgFiltered(vec4 lobe, vec3 amplitude, vec3 r, float s2) {
float m = length(lobe.w * lobe.xyz + s2 * r);
float inner = exp(m - lobe.w - s2) * (1.0 - exp(-2.0 * m)) / m;
float normal = s2 / (1.0 - exp(-2.0 * s2));
return amplitude * inner * normal;
}


uniform sampler2DShadow uShadowMap;
uniform sampler2D uShadowDepth;


const vec2 SEEK[6] = vec2[6](
vec2(-0.0252, -0.0155), vec2(0.7248, -0.0442), vec2(-0.5478, 0.4805), vec2(0.1965, -0.7036), vec2(0.2782, 0.6777), vec2(-0.6234, -0.3945));
const vec2 TAPS[12] = vec2[12](
vec2(-0.1052, -0.2533), vec2(0.2919, 0.0769), vec2(-0.1983, 0.2527), vec2(-0.7189, -0.1712), vec2(0.4815, -0.5627), vec2(0.2485, 0.7057),
vec2(0.0382, -0.7828), vec2(0.7691, -0.1549), vec2(-0.4847, -0.6211), vec2(-0.7183, 0.3448), vec2(0.6826, 0.4120), vec2(-0.2808, 0.7482));



vec2 shared(vec2 x) {
vec2 at = mod(floor(gl_FragCoord.xy), 2.0);
vec2 way = vec2(dFdx(at.x), dFdy(at.y));


vec3 first = -way.x * dFdx(vec3(x, at.y) * (1.0 - at.x));
vec2 second = way.x * dFdx(x * at.x);
vec3 row = abs(first.z - at.y) < 0.5 ? vec3(first.xy + second, 2.0) : vec3(x, 1.0);
vec3 all = way.y * (dFdy(row * at.y) - dFdy(row * (1.0 - at.y)));
return all.xy / all.z;
}


float shadowAt(vec3 position, vec3 normal) {
vec4 clip = uLightViewProj * vec4(position + normal * uMisc.z, 1.0);
vec3 coord = clip.xyz / clip.w * 0.5 + 0.5;
bool within = uShadow.z > 0.5 && all(greaterThan(coord.xy, vec2(0.0))) && all(lessThan(coord, vec3(1.0)));
float depth = coord.z - uShadow.y;
float angle = ign(gl_FragCoord.xy) * 6.2831853;
mat2 spin = mat2(cos(angle), sin(angle), -sin(angle), cos(angle));

vec2 found = vec2(0.0);
float light = 1.0;

if (within) {
for (int i = 0; i < 6; i++) {
float d = texture(uShadowDepth, coord.xy + spin * SEEK[i] * 18.0 * uShadow.x).r;
found += d < depth ? vec2(1.0, d) : vec2(0.0);
}
}
found = shared(found);

if (within && found.x > 0.1) {
float penumbra = clamp((depth - found.y / found.x) * uLightColor.w * 1.25, 1.4, 20.0) * uShadow.x;
light = 0.0;
for (int i = 0; i < 12; i++) {
light += texture(uShadowMap, vec3(coord.xy + spin * TAPS[i] * penumbra, depth)) / 12.0;
}
}
return clamp(shared(vec2(light)).x, 0.0, 1.0);
}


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

float sharpness = min(2.0 / (a * a) / (4.0 * NoV), 6000.0);
vec3 radiance = vec3(0.0);
for (int i = 0; i < 5; i++) {
radiance += sgFiltered(uEnv[2 * i], uEnv[2 * i + 1].rgb, r, sharpness);
}
vec3 f0 = mix(vec3(0.04), m.albedo, m.metalness);
vec2 ab = envBRDF(m.roughness, NoV);

float specularAo = clamp(pow(NoV + m.ao, exp2(-16.0 * a - 1.0)) - 1.0 + m.ao, 0.0, 1.0);
color += irradiance(n) * m.albedo * (1.0 - m.metalness) / PI * m.ao;
color += radiance * (f0 * ab.x + ab.y) * specularAo * mirrored;
float distance = length(uCamera.xyz - position);
return mix(uFog.rgb, color, exp(-uFog.w * distance));
}

vec3 toLinear(vec3 c) {
return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c));
}
`,Fe=`
layout(location = 0) out vec4 outColor;
#ifdef MIST
uniform highp sampler3D uAir;
vec3 throughMist(vec3 color) {
if (uMist.w < 0.5) {
return color;
}
float deep = (1.0 / gl_FragCoord.w - uMist.x) * uMist.y;

if (deep <= 0.0) {
return color;
}
vec4 mist = textureLod(uAir, vec3(gl_FragCoord.xy * uViewport.zw, deep - 0.5 / uMist.z), 0.0);
mist = mix(vec4(0.0, 0.0, 0.0, 1.0), mist, clamp(deep * uMist.z, 0.0, 1.0));
return color * mist.a + mist.rgb;
}
#endif
void writeBare(vec3 color, float alpha) {
color = max(color, vec3(0.0));
outColor = vec4(color / (1.0 + max(max(color.r, color.g), color.b)), alpha);
}
void writeColor(vec3 color, float alpha) {
#ifdef MIST
color = throughMist(color);
#endif
writeBare(color, alpha);
}

vec3 nothing() {
#ifdef MIST
if (uMist.w > 0.5) {
vec4 mist = textureLod(uAir, vec3(gl_FragCoord.xy * uViewport.zw, 1.0), 0.0);
return uBackdrop.rgb * mist.a + mist.rgb;
}
#endif
return uFog.rgb;
}

void writeFading(vec3 color, float there, float alpha) {
#ifdef MIST
color = throughMist(color);
#endif
writeBare(there < 1.0 ? mix(nothing(), color, there) : color, alpha);
}
`,j=`${I}
out vec2 vUv;
void main() {
vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
vUv = p;
gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`,_e=`${I}
void main() {
}
`;var W=14,N={uLit:13,uPuffs:12,uCarry:15,uShadowMap:15},y=32,Te=.042,q=32;function de(){let _=new Uint8Array(y**3),b=(c,C)=>{let e=new Float32Array(c**3),n=C;for(let o=0;o<e.length;o++)n=n*16807%2147483647,e[o]=n/2147483647;let f=(o,x,R)=>e[(R%c*c+x%c)*c+o%c],M=o=>o*o*o*(o*(o*6-15)+10),g=(o,x,R)=>o+(x-o)*R;return(o,x,R)=>{let[T,s,d]=[o,x,R].map(L=>Math.floor(L*c)),[m,F,i]=[o*c-T,x*c-s,R*c-d].map(M);return g(g(g(f(T,s,d),f(T+1,s,d),m),g(f(T,s+1,d),f(T+1,s+1,d),m),F),g(g(f(T,s,d+1),f(T+1,s,d+1),m),g(f(T,s+1,d+1),f(T+1,s+1,d+1),m),F),i)}},P=b(4,7),p=b(8,23);for(let c=0,C=0;c<y;c++)for(let e=0;e<y;e++)for(let n=0;n<y;n++){let f=[n,e,c].map(M=>(M+.5)/y);_[C++]=Math.round(255*(.64*P(...f)+.36*p(...f)))}return _}var he=`${I}
uniform highp sampler2DShadow uShadowMap;
uniform vec2 uCell;
uniform float uDepth;
in vec2 vUv;
out vec4 outColor;
void main() {
float light = 0.0;
for (int i = 0; i < 16; i++) {
light += texture(uShadowMap, vec3(vUv + (vec2(i % 4, i / 4) - 1.5) * 0.36 * uCell, uDepth));
}
outColor = vec4(light / 16.0);
}
`,pe=(_,b)=>`${I}
precision highp sampler3D;
${ie}
uniform sampler3D uLit;
uniform sampler3D uPuffs;
uniform sampler2D uCarry;
uniform mat4 uToLight;
uniform vec4 uSpan;
uniform vec3 uSun;
uniform vec3 uSky;
uniform vec3 uDrift;
uniform float uThick;
uniform float uFocus;
in vec2 vUv;
${Array.from({length:b},(P,p)=>`layout(location = ${p}) out vec4 outCell${p};`).join(`
`)}
layout(location = ${b}) out vec4 outCarry;
float puffs(vec3 p) {
return texture(uPuffs, p).r;
}
${_}
vec3 light = vec3(0.0);
float through = 1.0;
vec3 ray;
vec3 sun;
void cell(float k) {
for (int i = 0; i < 2; i++) {
float deep = uSpan.x + uSpan.y * (k + 0.25 + 0.5 * float(i));
vec3 p = uCamera.xyz + ray * deep;
float gone = exp(-uThick * density(p, deep - uFocus) * uSpan.y * 0.5 * length(ray));
vec3 q = (uToLight * vec4(p, 1.0)).xyz;
light += through * (1.0 - gone) * (uSky + sun * texture(uLit, q).r);
through *= gone;
}
}
void main() {
vec2 at = (vUv * 2.0 - 1.0 + vec2(uProj[2][0], uProj[2][1])) / vec2(uProj[0][0], uProj[1][1]);
float g = 0.62;
ray = at.x * vec3(uView[0][0], uView[1][0], uView[2][0]) + at.y * vec3(uView[0][1], uView[1][1], uView[2][1])
- vec3(uView[0][2], uView[1][2], uView[2][2]);

sun = uSun * (0.55 + 0.45 * pow((1.0 + g * g) / (1.0 + g * g - 2.0 * g * dot(normalize(ray), uLightDir.xyz)), 1.5));
if (uSpan.w < 0.5) {
vec4 before = texelFetch(uCarry, ivec2(gl_FragCoord.xy), 0);
light = before.rgb;
through = before.a;
}
${Array.from({length:b},(P,p)=>`  cell(uSpan.z + ${p}.0);
  outCell${p} = vec4(light, through);`).join(`
`)}
outCarry = vec4(light, through);
}
`,ge=`
void main() {
gl_Position = vec4(vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)) * 2.0 - 1.0, 1.0, 1.0);
}
`,xe=`
void main() {
writeBare(nothing(), 1.0);
}
`;function ye(_,{within:b,from:P,beyond:p,cast:c,air:C}){let{gl:e}=_,n=Math.min(e.getParameter(e.MAX_DRAW_BUFFERS),e.getParameter(e.MAX_COLOR_ATTACHMENTS),8)-1,[f,M]=[160,96],g=Math.ceil(56/n),o=g*n,[x,R]=b,T=[0,1,2,3,4,5,6,7].map(r=>[r&1?R[0]:x[0],r&2?R[1]:x[1],r&4?R[2]:x[2]]),s=H(),d=H(),m={sun:new Float32Array(3),sky:new Float32Array(3),thick:1,drift:new Float32Array(3),ok:!1,gpu:ce,prepare:ne,aim:ue,draw:le,behind:fe},F=new Float32Array(2),i=null,L=null,k=0;function G(r,a,u,l,v,A,E,h=e.CLAMP_TO_EDGE){let w=e.createTexture();return e.bindTexture(e.TEXTURE_3D,w),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_MAG_FILTER,e.LINEAR),[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T,e.TEXTURE_WRAP_R].forEach(D=>e.texParameteri(e.TEXTURE_3D,D,h)),E?(e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.texImage3D(e.TEXTURE_3D,0,l,r,a,u,0,v,A,E),e.pixelStorei(e.UNPACK_ALIGNMENT,4)):e.texStorage3D(e.TEXTURE_3D,1,l,r,a,u),w}function K(r,a,u){let l=e.createTexture();return e.bindTexture(e.TEXTURE_2D,l),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texStorage2D(e.TEXTURE_2D,1,r,a,u),l}function ce(){if(m.ok=!1,L=null,!_.caps.floatTargets)return;e.activeTexture(e.TEXTURE15);let r=G(f,M,o,e.RGBA16F),a=[0,1].map(()=>K(e.RGBA16F,f,M)),u=Array.from({length:g},(l,v)=>{let A=e.createFramebuffer(),E=Array.from({length:n+1},(h,w)=>e.COLOR_ATTACHMENT0+w);e.bindFramebuffer(e.FRAMEBUFFER,A);for(let h=0;h<n;h++)e.framebufferTextureLayer(e.FRAMEBUFFER,E[h],r,0,v*n+h);return e.framebufferTexture2D(e.FRAMEBUFFER,E[n],e.TEXTURE_2D,a[(v+1)%2],0),e.drawBuffers(E),e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE?A:null});e.bindFramebuffer(e.FRAMEBUFFER,null),!u.some(l=>!l)&&(i={air:r,carries:a,targets:u,puffs:G(y,y,y,e.R8,e.RED,e.UNSIGNED_BYTE,de(),e.REPEAT),fill:$(e,j,pe(C,n),N),lit:$(e,j,he,N),behind:_.program({vertex:ge,fragment:xe}).color,empty:e.createVertexArray()},e.activeTexture(e.TEXTURE0+W),e.bindTexture(e.TEXTURE_3D,i.air),m.ok=!0)}function ne(r,a){if(!m.ok||L)return;[i.fill,i.lit].forEach(t=>ae(e,t));let u=ee([0,0,0],O([0,0,0],[0,1,0],r)),l=O([0,0,0],r,u),v=[0,1,2].map(t=>(x[t]+R[t])/2),A=t=>Math.max(...T.map(S=>Math.abs(S.reduce((V,U,B)=>V+(U-v[B])*t[B],0)))),[E,h,w]=[u,l,r].map(A),[D,X]=[E,h].map(t=>Math.ceil(2*t/Te)),se=oe(H(),v.map((t,S)=>t+r[S]*(w+p)),v,l),Q=2*w+p,Ee=Math.min(6,e.getParameter(e.MAX_TEXTURE_SIZE)/Math.max(D,X)),[Y,Z]=[D,X].map(t=>Math.floor(t*Ee));re(d,te(H(),-E,E,-h,h,0,Q),se),e.activeTexture(e.TEXTURE15);let z=K(e.DEPTH_COMPONENT24,Y,Z);[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER].forEach(t=>e.texParameteri(e.TEXTURE_2D,t,e.LINEAR)),[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T].forEach(t=>e.texParameteri(e.TEXTURE_2D,t,e.CLAMP_TO_EDGE)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);let J=e.createFramebuffer();e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,J),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,z,0),e.drawBuffers([e.NONE]),e.viewport(0,0,Y,Z),e.depthMask(!0),e.clearDepth(1),e.clear(e.DEPTH_BUFFER_BIT),e.enable(e.DEPTH_TEST),e.depthFunc(e.LESS),e.enable(e.CULL_FACE),e.disable(e.BLEND),a(d,c),e.activeTexture(e.TEXTURE0+N.uLit),L=G(D,X,q,e.R8),e.activeTexture(e.TEXTURE15),e.bindTexture(e.TEXTURE_2D,z),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,null,0),e.drawBuffers([e.COLOR_ATTACHMENT0]),e.viewport(0,0,D,X),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.useProgram(i.lit.program),e.uniform2f(i.lit.uniforms.uCell,1/D,1/X),e.bindVertexArray(i.empty);for(let t=0;t<q;t++)e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,L,0,t),e.uniform1f(i.lit.uniforms.uDepth,(p+(t+.5)/q*2*w)/Q),e.drawArrays(e.TRIANGLES,0,3);e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(J),e.deleteTexture(z),s.fill(0),[[u,E],[l,h],[r.map(t=>-t),w]].forEach(([t,S],V)=>{for(let U=0;U<3;U++)s[U*4+V]=t[U]/(2*S);s[12+V]=.5-t.reduce((U,B,me)=>U+B*v[me],0)/(2*S)}),s[15]=1}function ue(r,a){let{view:u,eye:l,center:v}=_.camera,A=T.map(E=>-(u[2]*E[0]+u[6]*E[1]+u[10]*E[2]+u[14]));k=Math.hypot(v[0]-l[0],v[1]-l[1],v[2]-l[2]),F[0]=Math.max(.05,k+P,Math.min(...A)),F[1]=Math.max(.1,Math.max(...A)-F[0]),r[a]=F[0],r[a+1]=1/F[1],r[a+2]=o,r[a+3]=1}function le(){let r=i.fill.uniforms;e.activeTexture(e.TEXTURE0+W),e.bindTexture(e.TEXTURE_3D,null),e.viewport(0,0,f,M),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.useProgram(i.fill.program),e.bindVertexArray(i.empty),e.uniformMatrix4fv(r.uToLight,!1,s),e.uniform3fv(r.uSun,m.sun),e.uniform3fv(r.uSky,m.sky),e.uniform3fv(r.uDrift||null,m.drift),e.uniform1f(r.uThick,m.thick),e.uniform1f(r.uFocus||null,k),e.activeTexture(e.TEXTURE0+N.uLit),e.bindTexture(e.TEXTURE_3D,L),e.activeTexture(e.TEXTURE0+N.uPuffs),e.bindTexture(e.TEXTURE_3D,i.puffs),e.activeTexture(e.TEXTURE0+N.uCarry);for(let a=0;a<g;a++)e.bindTexture(e.TEXTURE_2D,i.carries[a%2]),e.bindFramebuffer(e.FRAMEBUFFER,i.targets[a]),e.uniform4f(r.uSpan,F[0],F[1]/o,a*n,a?0:1),e.drawArrays(e.TRIANGLES,0,3);e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.activeTexture(e.TEXTURE0+W),e.bindTexture(e.TEXTURE_3D,i.air),e.enable(e.DEPTH_TEST),e.enable(e.CULL_FACE)}function fe(){m.ok&&(e.depthFunc(e.LEQUAL),e.disable(e.CULL_FACE),e.depthMask(!1),e.useProgram(i.behind.program),e.bindVertexArray(i.empty),e.drawArrays(e.TRIANGLES,0,3),e.depthMask(!0),e.enable(e.CULL_FACE))}return m}export{I as a,ie as b,ve as c,Re as d,Fe as e,j as f,_e as g,W as h,ye as i};
