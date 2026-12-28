import{a as I,b as ie,c as j,d as ne,f as ce,g as ue}from"./chunk-EFCOK3TV.js";var V=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DShadow;
`;var le=`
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

vec4 uSamples[2];
vec4 uOver;
};
`,Fe=`
vec3 irradiance(vec3 n) {
return max(uSH[0].rgb + uSH[1].rgb * n.y + uSH[2].rgb * n.z + uSH[3].rgb * n.x + uSH[4].rgb * (n.x * n.y)
+ uSH[5].rgb * (n.y * n.z) + uSH[6].rgb * (3.0 * n.z * n.z - 1.0) + uSH[7].rgb * (n.x * n.z)
+ uSH[8].rgb * (n.x * n.x - n.y * n.y), vec3(0.0));
}
`,Me=`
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
${Fe}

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
float angle = ign(gl_FragCoord.xy + uMisc.w) * 6.2831853;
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
for (int i = 0; i < int(uFloor.w); i++) {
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
`,Le=`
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
`,W=`${V}
out vec2 vUv;
void main() {
vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
vUv = p;
gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`,De=`${V}
void main() {
}
`;var fe=14,se=25,C={uLit:13,uPuffs:12,uCarry:15,uShadowMap:15},M=32,_e=.042,q=32;function we(){let x=new Uint8Array(M**3),b=(v,X)=>{let e=new Float32Array(v**3),R=X;for(let n=0;n<e.length;n++)R=R*16807%2147483647,e[n]=R/2147483647;let m=(n,d,_)=>e[(_%v*v+d%v)*v+n%v],U=n=>n*n*n*(n*(n*6-15)+10),h=(n,d,_)=>n+(d-n)*_;return(n,d,_)=>{let[a,s,c]=[n,d,_].map(D=>Math.floor(D*v)),[F,L,t]=[n*v-a,d*v-s,_*v-c].map(U);return h(h(h(m(a,s,c),m(a+1,s,c),F),h(m(a,s+1,c),m(a+1,s+1,c),F),L),h(h(m(a,s,c+1),m(a+1,s,c+1),F),h(m(a,s+1,c+1),m(a+1,s+1,c+1),F),L),t)}},P=b(4,7),g=b(8,23);for(let v=0,X=0;v<M;v++)for(let e=0;e<M;e++)for(let R=0;R<M;R++){let m=[R,e,v].map(U=>(U+.5)/M);x[X++]=Math.round(255*(.64*P(...m)+.36*g(...m)))}return x}var Ae=`${V}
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
`,be=(x,b)=>`${V}
precision highp sampler3D;
${le}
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
${Array.from({length:b},(P,g)=>`layout(location = ${g}) out vec4 outCell${g};`).join(`
`)}
layout(location = ${b}) out vec4 outCarry;
float puffs(vec3 p) {
return texture(uPuffs, p).r;
}
${x}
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
${Array.from({length:b},(P,g)=>`  cell(uSpan.z + ${g}.0);
  outCell${g} = vec4(light, through);`).join(`
`)}
outCarry = vec4(light, through);
}
`,Ue=`
void main() {
gl_Position = vec4(vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)) * 2.0 - 1.0, 1.0, 1.0);
}
`,ye=`
void main() {
writeBare(nothing(), 1.0);
}
`;function Pe(x,{within:b,from:P,beyond:g,cast:v,air:X}){let{gl:e}=x,[R,m]=[160,96],[U,h]=b,n=[0,1,2,3,4,5,6,7].map(r=>[r&1?h[0]:U[0],r&2?h[1]:U[1],r&4?h[2]:U[2]]),d=I(),_=I(),a={sun:new Float32Array(3),sky:new Float32Array(3),thick:1,drift:new Float32Array(3),ok:!1,gpu:ve,make:Y,release:J,prepare:Ee,aim:me,draw:Te,keep:he,creep:de,behind:pe},s=new Float32Array(2),c=0,F=0,L=0,t=null,D=null,w=0,K=new Float32Array(3),O=0;function z(r,u,l,E,i,f,T,p=e.CLAMP_TO_EDGE){let A=e.createTexture();return e.bindTexture(e.TEXTURE_3D,A),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_MAG_FILTER,e.LINEAR),[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T,e.TEXTURE_WRAP_R].forEach(S=>e.texParameteri(e.TEXTURE_3D,S,p)),T?(e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.texImage3D(e.TEXTURE_3D,0,E,r,u,l,0,i,f,T),e.pixelStorei(e.UNPACK_ALIGNMENT,4)):e.texStorage3D(e.TEXTURE_3D,1,E,r,u,l),A}function Q(r,u,l){let E=e.createTexture();return e.bindTexture(e.TEXTURE_2D,E),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texStorage2D(e.TEXTURE_2D,1,r,u,l),E}function ve(){a.ok=!1,D=null,t=null,x.caps.floatTargets&&(c=Math.min(e.getParameter(e.MAX_DRAW_BUFFERS),e.getParameter(e.MAX_COLOR_ATTACHMENTS),8)-1,F=Math.ceil(56/c),L=F*c,e.activeTexture(e.TEXTURE15),t={volumes:[],now:null,then:null,soon:null,carries:[],puffs:z(M,M,M,e.R8,e.RED,e.UNSIGNED_BYTE,we(),e.REPEAT),fill:x.link(W,be(X,c),C),lit:x.link(W,Ae,C),behind:x.program({vertex:Ue,fragment:ye}).color,empty:e.createVertexArray()},Y())}function Y(){if(!(!t||a.ok)){if(e.activeTexture(e.TEXTURE15),t.carries=[0,1].map(()=>Q(e.RGBA16F,R,m)),t.now=Z(),t.now.targets.some(r=>!r)){J(),t=null;return}a.ok=!0,k()}}function Z(){e.activeTexture(e.TEXTURE15);let r=z(R,m,L,e.RGBA16F),u=Array.from({length:F},(E,i)=>{let f=e.createFramebuffer(),T=Array.from({length:c+1},(p,A)=>e.COLOR_ATTACHMENT0+A);e.bindFramebuffer(e.FRAMEBUFFER,f);for(let p=0;p<c;p++)e.framebufferTextureLayer(e.FRAMEBUFFER,T[p],r,0,i*c+p);return e.framebufferTexture2D(e.FRAMEBUFFER,T[c],e.TEXTURE_2D,t.carries[(i+1)%2],0),e.drawBuffers(T),e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE?f:null});e.bindFramebuffer(e.FRAMEBUFFER,null);let l={texture:r,targets:u};return t.volumes.push(l),l}function k(){[[fe,t.now],[se,t.then||t.now]].forEach(([r,u])=>{e.activeTexture(e.TEXTURE0+r),e.bindTexture(e.TEXTURE_3D,u.texture)})}function J(){t&&(t.volumes.splice(0).forEach(r=>{r.targets.forEach(u=>e.deleteFramebuffer(u)),e.deleteTexture(r.texture)}),t.carries.splice(0).forEach(r=>e.deleteTexture(r)),Object.assign(t,{now:null,then:null,soon:null})),w=0,a.ok=!1}function Ee(r,u){if(!a.ok||D)return;let l=ie([0,0,0],j([0,0,0],[0,1,0],r)),E=j([0,0,0],r,l),i=[0,1,2].map(o=>(U[o]+h[o])/2),f=o=>Math.max(...n.map(N=>Math.abs(N.reduce((B,y,G)=>B+(y-i[G])*o[G],0)))),[T,p,A]=[l,E,r].map(f),[S,H]=[T,p].map(o=>Math.ceil(2*o/_e)),xe=ue(I(),i.map((o,N)=>o+r[N]*(A+g)),i,E),te=2*A+g,ge=Math.min(6,e.getParameter(e.MAX_TEXTURE_SIZE)/Math.max(S,H)),[re,oe]=[S,H].map(o=>Math.floor(o*ge));ne(_,ce(I(),-T,T,-p,p,0,te),xe),e.activeTexture(e.TEXTURE15);let $=Q(e.DEPTH_COMPONENT24,re,oe);[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER].forEach(o=>e.texParameteri(e.TEXTURE_2D,o,e.LINEAR)),[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T].forEach(o=>e.texParameteri(e.TEXTURE_2D,o,e.CLAMP_TO_EDGE)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);let ae=e.createFramebuffer();e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,ae),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,$,0),e.drawBuffers([e.NONE]),e.viewport(0,0,re,oe),e.depthMask(!0),e.clearDepth(1),e.clear(e.DEPTH_BUFFER_BIT),e.enable(e.DEPTH_TEST),e.depthFunc(e.LESS),e.enable(e.CULL_FACE),e.disable(e.BLEND),u(_,v),e.activeTexture(e.TEXTURE0+C.uLit),D=z(S,H,q,e.R8),e.activeTexture(e.TEXTURE15),e.bindTexture(e.TEXTURE_2D,$),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,null,0),e.drawBuffers([e.COLOR_ATTACHMENT0]),e.viewport(0,0,S,H),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.useProgram(t.lit.program),e.uniform2f(t.lit.uniforms.uCell,1/S,1/H),e.bindVertexArray(t.empty);for(let o=0;o<q;o++)e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,D,0,o),e.uniform1f(t.lit.uniforms.uDepth,(g+(o+.5)/q*2*A)/te),e.drawArrays(e.TRIANGLES,0,3);e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(ae),e.deleteTexture($),d.fill(0),[[l,T],[E,p],[r.map(o=>-o),A]].forEach(([o,N],B)=>{for(let y=0;y<3;y++)d[y*4+B]=o[y]/(2*N);d[12+B]=.5-o.reduce((y,G,Re)=>y+G*i[Re],0)/(2*N)}),d[15]=1}function me(r,u){let{view:l,eye:E,center:i}=x.camera,f=n.map(T=>-(l[2]*T[0]+l[6]*T[1]+l[10]*T[2]+l[14]));O=Math.hypot(i[0]-E[0],i[1]-E[1],i[2]-E[2]),s[0]=Math.max(.05,O+P,Math.min(...f)),s[1]=Math.max(.1,Math.max(...f)-s[0]),r[u]=s[0],r[u+1]=1/s[1],r[u+2]=L,r[u+3]=1}function Te(){t.then=null,w=0,ee(t.now,0,F,a.drift),k()}function he(){t.then=t.now,w=0,k()}function de(){w||(t.soon=t.volumes.find(r=>r!==t.now&&r!==t.then)||Z(),K.set(a.drift)),ee(t.soon,w,w+1,K),w=(w+1)%F,w||(t.now=t.soon),k()}function ee({targets:r},u,l,E){let i=t.fill.uniforms;[fe,se].forEach(f=>{e.activeTexture(e.TEXTURE0+f),e.bindTexture(e.TEXTURE_3D,null)}),e.viewport(0,0,R,m),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.useProgram(t.fill.program),e.bindVertexArray(t.empty),e.uniformMatrix4fv(i.uToLight,!1,d),e.uniform3fv(i.uSun,a.sun),e.uniform3fv(i.uSky,a.sky),e.uniform3fv(i.uDrift||null,E),e.uniform1f(i.uThick,a.thick),e.uniform1f(i.uFocus||null,O),e.activeTexture(e.TEXTURE0+C.uLit),e.bindTexture(e.TEXTURE_3D,D),e.activeTexture(e.TEXTURE0+C.uPuffs),e.bindTexture(e.TEXTURE_3D,t.puffs),e.activeTexture(e.TEXTURE0+C.uCarry);for(let f=u;f<l;f++)e.bindTexture(e.TEXTURE_2D,t.carries[f%2]),e.bindFramebuffer(e.FRAMEBUFFER,r[f]),e.uniform4f(i.uSpan,s[0],s[1]/L,f*c,f?0:1),e.drawArrays(e.TRIANGLES,0,3);e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.enable(e.DEPTH_TEST),e.enable(e.CULL_FACE)}function pe(){a.ok&&(e.depthFunc(e.LEQUAL),e.disable(e.CULL_FACE),e.depthMask(!1),e.useProgram(t.behind.program),e.bindVertexArray(t.empty),e.drawArrays(e.TRIANGLES,0,3),e.depthMask(!0),e.enable(e.CULL_FACE))}return a}export{V as a,le as b,Fe as c,Me as d,Le as e,W as f,De as g,fe as h,se as i,Pe as j};
