import{a as H,b as te,c as O,d as oe,f as ae,g as ie,p as $,q as ce}from"./chunk-6WURGTSP.js";var I=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler2DShadow;
`;var ne=`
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
`,de=`
vec3 irradiance(vec3 n) {
return max(uSH[0].rgb + uSH[1].rgb * n.y + uSH[2].rgb * n.z + uSH[3].rgb * n.x + uSH[4].rgb * (n.x * n.y)
+ uSH[5].rgb * (n.y * n.z) + uSH[6].rgb * (3.0 * n.z * n.z - 1.0) + uSH[7].rgb * (n.x * n.z)
+ uSH[8].rgb * (n.x * n.x - n.y * n.y), vec3(0.0));
}
`,_e=`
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
${de}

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
`,Ae=`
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
`,we=`${I}
void main() {
}
`;var W=14,N={uLit:13,uPuffs:12,uCarry:15,uShadowMap:15},y=32,he=.042,q=32;function pe(){let x=new Uint8Array(y**3),w=(u,C)=>{let e=new Float32Array(u**3),g=C;for(let c=0;c<e.length;c++)g=g*16807%2147483647,e[c]=g/2147483647;let E=(c,d,R)=>e[(R%u*u+d%u)*u+c%u],b=c=>c*c*c*(c*(c*6-15)+10),T=(c,d,R)=>c+(d-c)*R;return(c,d,R)=>{let[a,l,n]=[c,d,R].map(L=>Math.floor(L*u)),[F,M,t]=[c*u-a,d*u-l,R*u-n].map(b);return T(T(T(E(a,l,n),E(a+1,l,n),F),T(E(a,l+1,n),E(a+1,l+1,n),F),M),T(T(E(a,l,n+1),E(a+1,l,n+1),F),T(E(a,l+1,n+1),E(a+1,l+1,n+1),F),M),t)}},P=w(4,7),p=w(8,23);for(let u=0,C=0;u<y;u++)for(let e=0;e<y;e++)for(let g=0;g<y;g++){let E=[g,e,u].map(b=>(b+.5)/y);x[C++]=Math.round(255*(.64*P(...E)+.36*p(...E)))}return x}var ge=`${I}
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
`,xe=(x,w)=>`${I}
precision highp sampler3D;
${ne}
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
${Array.from({length:w},(P,p)=>`layout(location = ${p}) out vec4 outCell${p};`).join(`
`)}
layout(location = ${w}) out vec4 outCarry;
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
${Array.from({length:w},(P,p)=>`  cell(uSpan.z + ${p}.0);
  outCell${p} = vec4(light, through);`).join(`
`)}
outCarry = vec4(light, through);
}
`,Re=`
void main() {
gl_Position = vec4(vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)) * 2.0 - 1.0, 1.0, 1.0);
}
`,Fe=`
void main() {
writeBare(nothing(), 1.0);
}
`;function Le(x,{within:w,from:P,beyond:p,cast:u,air:C}){let{gl:e}=x,[g,E]=[160,96],[b,T]=w,c=[0,1,2,3,4,5,6,7].map(r=>[r&1?T[0]:b[0],r&2?T[1]:b[1],r&4?T[2]:b[2]]),d=H(),R=H(),a={sun:new Float32Array(3),sky:new Float32Array(3),thick:1,drift:new Float32Array(3),ok:!1,gpu:le,make:Q,release:Y,prepare:ue,aim:fe,draw:se,behind:Ee},l=new Float32Array(2),n=0,F=0,M=0,t=null,L=null,B=0;function G(r,i,f,s,v,_,m,h=e.CLAMP_TO_EDGE){let A=e.createTexture();return e.bindTexture(e.TEXTURE_3D,A),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_3D,e.TEXTURE_MAG_FILTER,e.LINEAR),[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T,e.TEXTURE_WRAP_R].forEach(D=>e.texParameteri(e.TEXTURE_3D,D,h)),m?(e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.texImage3D(e.TEXTURE_3D,0,s,r,i,f,0,v,_,m),e.pixelStorei(e.UNPACK_ALIGNMENT,4)):e.texStorage3D(e.TEXTURE_3D,1,s,r,i,f),A}function K(r,i,f){let s=e.createTexture();return e.bindTexture(e.TEXTURE_2D,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texStorage2D(e.TEXTURE_2D,1,r,i,f),s}function le(){a.ok=!1,L=null,t=null,x.caps.floatTargets&&(n=Math.min(e.getParameter(e.MAX_DRAW_BUFFERS),e.getParameter(e.MAX_COLOR_ATTACHMENTS),8)-1,F=Math.ceil(56/n),M=F*n,e.activeTexture(e.TEXTURE15),t={air:null,carries:[],targets:[],puffs:G(y,y,y,e.R8,e.RED,e.UNSIGNED_BYTE,pe(),e.REPEAT),fill:$(e,j,xe(C,n),N),lit:$(e,j,ge,N),behind:x.program({vertex:Re,fragment:Fe}).color,empty:e.createVertexArray()},Q())}function Q(){if(!t||a.ok)return;e.activeTexture(e.TEXTURE15);let r=G(g,E,M,e.RGBA16F),i=[0,1].map(()=>K(e.RGBA16F,g,E)),f=Array.from({length:F},(s,v)=>{let _=e.createFramebuffer(),m=Array.from({length:n+1},(h,A)=>e.COLOR_ATTACHMENT0+A);e.bindFramebuffer(e.FRAMEBUFFER,_);for(let h=0;h<n;h++)e.framebufferTextureLayer(e.FRAMEBUFFER,m[h],r,0,v*n+h);return e.framebufferTexture2D(e.FRAMEBUFFER,m[n],e.TEXTURE_2D,i[(v+1)%2],0),e.drawBuffers(m),e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE?_:null});if(e.bindFramebuffer(e.FRAMEBUFFER,null),Object.assign(t,{air:r,carries:i,targets:f}),f.some(s=>!s)){Y(),t=null;return}e.activeTexture(e.TEXTURE0+W),e.bindTexture(e.TEXTURE_3D,t.air),a.ok=!0}function Y(){t&&(t.targets.splice(0).forEach(r=>e.deleteFramebuffer(r)),[t.air,...t.carries.splice(0)].forEach(r=>e.deleteTexture(r)),t.air=null),a.ok=!1}function ue(r,i){if(!a.ok||L)return;[t.fill,t.lit].forEach(o=>ce(e,o));let f=te([0,0,0],O([0,0,0],[0,1,0],r)),s=O([0,0,0],r,f),v=[0,1,2].map(o=>(b[o]+T[o])/2),_=o=>Math.max(...c.map(S=>Math.abs(S.reduce((V,U,k)=>V+(U-v[k])*o[k],0)))),[m,h,A]=[f,s,r].map(_),[D,X]=[m,h].map(o=>Math.ceil(2*o/he)),me=ie(H(),v.map((o,S)=>o+r[S]*(A+p)),v,s),Z=2*A+p,ve=Math.min(6,e.getParameter(e.MAX_TEXTURE_SIZE)/Math.max(D,X)),[J,ee]=[D,X].map(o=>Math.floor(o*ve));oe(R,ae(H(),-m,m,-h,h,0,Z),me),e.activeTexture(e.TEXTURE15);let z=K(e.DEPTH_COMPONENT24,J,ee);[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER].forEach(o=>e.texParameteri(e.TEXTURE_2D,o,e.LINEAR)),[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T].forEach(o=>e.texParameteri(e.TEXTURE_2D,o,e.CLAMP_TO_EDGE)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);let re=e.createFramebuffer();e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,re),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,z,0),e.drawBuffers([e.NONE]),e.viewport(0,0,J,ee),e.depthMask(!0),e.clearDepth(1),e.clear(e.DEPTH_BUFFER_BIT),e.enable(e.DEPTH_TEST),e.depthFunc(e.LESS),e.enable(e.CULL_FACE),e.disable(e.BLEND),i(R,u),e.activeTexture(e.TEXTURE0+N.uLit),L=G(D,X,q,e.R8),e.activeTexture(e.TEXTURE15),e.bindTexture(e.TEXTURE_2D,z),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,null,0),e.drawBuffers([e.COLOR_ATTACHMENT0]),e.viewport(0,0,D,X),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.useProgram(t.lit.program),e.uniform2f(t.lit.uniforms.uCell,1/D,1/X),e.bindVertexArray(t.empty);for(let o=0;o<q;o++)e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,L,0,o),e.uniform1f(t.lit.uniforms.uDepth,(p+(o+.5)/q*2*A)/Z),e.drawArrays(e.TRIANGLES,0,3);e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(re),e.deleteTexture(z),d.fill(0),[[f,m],[s,h],[r.map(o=>-o),A]].forEach(([o,S],V)=>{for(let U=0;U<3;U++)d[U*4+V]=o[U]/(2*S);d[12+V]=.5-o.reduce((U,k,Te)=>U+k*v[Te],0)/(2*S)}),d[15]=1}function fe(r,i){let{view:f,eye:s,center:v}=x.camera,_=c.map(m=>-(f[2]*m[0]+f[6]*m[1]+f[10]*m[2]+f[14]));B=Math.hypot(v[0]-s[0],v[1]-s[1],v[2]-s[2]),l[0]=Math.max(.05,B+P,Math.min(..._)),l[1]=Math.max(.1,Math.max(..._)-l[0]),r[i]=l[0],r[i+1]=1/l[1],r[i+2]=M,r[i+3]=1}function se(){let r=t.fill.uniforms;e.activeTexture(e.TEXTURE0+W),e.bindTexture(e.TEXTURE_3D,null),e.viewport(0,0,g,E),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.useProgram(t.fill.program),e.bindVertexArray(t.empty),e.uniformMatrix4fv(r.uToLight,!1,d),e.uniform3fv(r.uSun,a.sun),e.uniform3fv(r.uSky,a.sky),e.uniform3fv(r.uDrift||null,a.drift),e.uniform1f(r.uThick,a.thick),e.uniform1f(r.uFocus||null,B),e.activeTexture(e.TEXTURE0+N.uLit),e.bindTexture(e.TEXTURE_3D,L),e.activeTexture(e.TEXTURE0+N.uPuffs),e.bindTexture(e.TEXTURE_3D,t.puffs),e.activeTexture(e.TEXTURE0+N.uCarry);for(let i=0;i<F;i++)e.bindTexture(e.TEXTURE_2D,t.carries[i%2]),e.bindFramebuffer(e.FRAMEBUFFER,t.targets[i]),e.uniform4f(r.uSpan,l[0],l[1]/M,i*n,i?0:1),e.drawArrays(e.TRIANGLES,0,3);e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.activeTexture(e.TEXTURE0+W),e.bindTexture(e.TEXTURE_3D,t.air),e.enable(e.DEPTH_TEST),e.enable(e.CULL_FACE)}function Ee(){a.ok&&(e.depthFunc(e.LEQUAL),e.disable(e.CULL_FACE),e.depthMask(!1),e.useProgram(t.behind.program),e.bindVertexArray(t.empty),e.drawArrays(e.TRIANGLES,0,3),e.depthMask(!0),e.enable(e.CULL_FACE))}return a}export{I as a,ne as b,de as c,_e as d,Ae as e,j as f,we as g,W as h,Le as i};
