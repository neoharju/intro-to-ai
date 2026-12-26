import{s as Y,t as Z}from"./chunk-SMGDX6LF.js";var H=16,O=16,ot=`
uniform vec4 uPlace;
uniform vec4 uScale;
uniform vec2 uTilt;
uniform vec4 uBones[${H*3}];

vec3 bone(int b, vec4 v) {
return vec3(dot(uBones[b * 3], v), dot(uBones[b * 3 + 1], v), dot(uBones[b * 3 + 2], v));
}


vec3 orient(vec3 v) {
if (uTilt.x != 0.0 || uTilt.y != 0.0) {
float cp = cos(uTilt.x);
float sp = sin(uTilt.x);
float cr = cos(uTilt.y);
float sr = sin(uTilt.y);
v = vec3(v.x, v.y * cp - v.z * sp, v.y * sp + v.z * cp);
v = vec3(v.x * cr - v.y * sr, v.x * sr + v.y * cr, v.z);
}
float c = cos(uPlace.w);
float s = sin(uPlace.w);
return vec3(c * v.x + s * v.z, v.y, -s * v.x + c * v.z);
}
`,nt=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec4 aTag;
#ifdef SKIN
layout(location = 3) in vec4 aSkin;
out vec4 vSkin;
#endif
#ifdef COAT
layout(location = 4) in vec3 aFlow;
out vec3 vFlow;
#endif
${ot}
out vec3 vWorld;
out vec3 vNormal;
out vec3 vLocal;
out float vPaint;
flat out int vMaterial;
flat out int vMaterialB;
void main() {
int bones = int(aTag.x + 0.5);
int materials = int(aTag.y + 0.5);
int first = bones & 15;
int second = bones >> 4;
float weight = aTag.z;
vLocal = aPosition;
vMaterial = materials & 15;
vMaterialB = materials >> 4;
vPaint = 1.0 - aTag.w;
#ifdef SKIN
vSkin = aSkin;
#endif
#ifdef COAT
vFlow = aFlow;
#endif

vec3 p = mix(bone(first, vec4(aPosition, 1.0)), bone(second, vec4(aPosition, 1.0)), weight);
vec3 n = mix(bone(first, vec4(aNormal, 0.0)), bone(second, vec4(aNormal, 0.0)), weight);

p *= uScale.xyz;
n /= uScale.xyz;
vec3 world = uPlace.xyz + orient(p);
vWorld = world;
vNormal = orient(n);
#ifdef SHADOW
gl_Position = uLightViewProj * vec4(world, 1.0);
#else
gl_Position = uViewProj * vec4(world, 1.0);
#endif
}
`,et=`
in vec3 vWorld;
in vec3 vNormal;
in vec3 vLocal;
in float vPaint;
#ifdef SKIN
in vec4 vSkin;
#endif
#ifdef COAT
in vec3 vFlow;
#endif
flat in int vMaterial;
flat in int vMaterialB;
uniform vec4 uColor[${O}];
uniform vec4 uSurface[${O}];
uniform vec4 uDetail[${O}];
uniform vec3 uTint;
uniform float uFlash;
uniform float uGlow;
uniform vec3 uRim;
float hash13(vec3 p) {
p = fract(p * 0.1031);
p += dot(p, p.zyx + 31.32);
return fract((p.x + p.y) * p.z);
}
float noise3(vec3 p) {
vec3 i = floor(p);
vec3 f = fract(p);
vec3 u = f * f * (3.0 - 2.0 * f);
return mix(mix(mix(hash13(i), hash13(i + vec3(1.0, 0.0, 0.0)), u.x),
mix(hash13(i + vec3(0.0, 1.0, 0.0)), hash13(i + vec3(1.0, 1.0, 0.0)), u.x), u.y),
mix(mix(hash13(i + vec3(0.0, 0.0, 1.0)), hash13(i + vec3(1.0, 0.0, 1.0)), u.x),
mix(hash13(i + vec3(0.0, 1.0, 1.0)), hash13(i + vec3(1.0, 1.0, 1.0)), u.x), u.y), u.z);
}

float resolved(float noise, float cells) {
return mix(noise, 0.5, smoothstep(0.4, 1.1, cells));
}



vec2 detail(vec4 d, vec3 q) {
int kind = int(d.x + 0.5);
float s = d.y;
if (kind == 1) {
int lie = int(d.w + 0.5);

vec3 g = lie == 1 ? q.xzy : lie == 3 ? q.yxz : lie == 4 ? q.zyx : q;
bool planks = lie < 2;
float cells = max(fwidth(g.y), planks ? 0.0 : fwidth(g.z)) * s;
float grain = resolved(noise3(vec3(g.x * 4.0, g.y * s * 9.0, g.z * (planks ? 4.0 : s * 9.0))), cells * 9.0) * 0.6
+ resolved(noise3(vec3(g.x * 2.0, g.y * s * 30.0, g.z * (planks ? 2.0 : s * 30.0))), cells * 30.0) * 0.4;
if (!planks) {
return vec2(grain * 0.5, 0.86 + 0.22 * grain);
}
float plank = fract(g.y * s);
float seam = 1.0 - smoothstep(0.0, 0.07, min(plank, 1.0 - plank));
float board = hash13(vec3(floor(g.y * s), 1.0, 1.0));
return vec2(grain * 0.5 - seam, (0.84 + 0.22 * board + 0.16 * grain) * (1.0 - 0.45 * seam));
}
if (kind == 2) {
float creases = noise3(q * s) * 0.7 + noise3(q * s * 3.1) * 0.3;
return vec2(creases, 0.8 + 0.35 * creases);
}
if (kind == 3) {
float speckle = noise3(q * s) * 0.5 + noise3(q * s * 3.7) * 0.3 + noise3(q * s * 11.0) * 0.2;
return vec2(speckle, 0.72 + 0.5 * speckle);
}
return vec2(0.0, 1.0);
}

float open = 1.0;
@SURFACE@
void main() {
vec3 n = normalize(vNormal);
vec3 v = normalize(uCamera.xyz - vWorld);

float paint = vPaint;
vec4 colour = mix(uColor[vMaterial], uColor[vMaterialB], paint);
vec4 surface = mix(uSurface[vMaterial], uSurface[vMaterialB], paint);
vec4 dA = uDetail[vMaterial];
vec4 dB = uDetail[vMaterialB];

if (!gl_FrontFacing) {
n = -n;
}
vec2 detailed = vec2(0.0, 1.0);
float relief = 0.0;
float ao = 1.0;
if (dA.x > 0.5 || dB.x > 0.5) {
if (abs(dA.x - dB.x) < 0.5 || paint < 0.002 || paint > 0.998) {
vec4 d = paint < 0.002 ? dA : paint > 0.998 ? dB : mix(dA, dB, paint);
detailed = detail(d, vLocal);
relief = d.z;
} else {
detailed = mix(dA.x > 0.5 ? detail(dA, vLocal) : vec2(0.0, 1.0), dB.x > 0.5 ? detail(dB, vLocal) : vec2(0.0, 1.0), paint);
relief = mix(dA.z, dB.z, paint);
}
}
#ifdef SKIN
dress(n, colour, surface, detailed, relief, ao);
#endif
if (relief > 0.0) {

vec3 dpdx = dFdx(vWorld);
vec3 dpdy = dFdy(vWorld);
vec3 r1 = cross(dpdy, n);
vec3 r2 = cross(n, dpdx);
float det = dot(dpdx, r1);
if (abs(det) > 1e-12) {
vec3 gradient = (dFdx(detailed.x) * r1 + dFdy(detailed.x) * r2) / det;
n = normalize(n - relief * gradient);
}
}
Material m;
m.albedo = mix(colour.rgb * detailed.y, uTint, uFlash);
m.roughness = colour.a;
m.metalness = surface.z;
m.emissive = m.albedo * (surface.y + uGlow) + uTint * uFlash * 0.6;
m.ao = ao;
float shadow = shadowAt(vWorld, n);
vec3 color = shade(m, vWorld, n, v, shadow);
float rim = pow(1.0 - max(dot(n, v), 0.0), 3.0);

color += m.albedo * surface.x * rim * (0.45 + 0.55 * shadow) * 1.6;

color += m.albedo * surface.w * max(dot(-n, uLightDir.xyz), 0.0) * uLightColor.rgb * uLightDir.w * 0.35;
color += uRim * rim * open;
#ifdef SKIN
color += finish(n, v, shadow);
#endif
writeColor(color, 1.0);
}
`,V=new WeakMap;function st(f,y,M,F){let w=V.get(f)||new Map,h=`${M?"coat":""}${y}`,u=w.get(h);if(V.set(f,w),!u||!f.gl.isProgram(u.color.program)){let z=`${y?`#define SKIN
`:""}${M?`#define COAT
`:""}`;u=f.program({vertex:z+nt,fragment:z+et.replace("@SURFACE@",()=>y),samplers:F,shadow:!0}),w.set(h,u)}return u}function lt(f,y,{twoSided:M=!1,mask:F=!1,reflected:w=!0,skin:h="",coat:u=!1,samplers:z={},bind:g=null,hair:S=null}={}){let{gl:v}=f,e=new Float32Array([0,0,0,0]),c=new Float32Array([1,1,1,0]),o=new Float32Array(2),a=Array.from({length:H},()=>({parent:0,pivot:[0,0,0],shift:null,euler:null,axis:[0,1,0],angle:0,matrix:null})),r=new Float32Array(H*12),t=new Float64Array(H*12),s=!0,i=new Float32Array(O*4),d=new Float32Array(O*4),p=new Float32Array(O*4),A=new Float32Array(3),x=new Float32Array(3),b=0,E=0,R=!1,q=null;function G(){let n=new Float64Array(9);t.fill(0),t[0]=1,t[5]=1,t[10]=1;for(let m=1;m<H;m++){let l=a[m];if(l.matrix)n.set(l.matrix);else if(l.euler){let[k,I,L]=l.euler,[W,P,C,j,_,U]=[Math.cos(k),Math.sin(k),Math.cos(I),Math.sin(I),Math.cos(L),Math.sin(L)];n.set([_*C,_*j*P-U*W,_*j*W+U*P,U*C,U*j*P+_*W,U*j*W-_*P,-j,C*P,C*W])}else{let[k,I,L]=l.axis,W=Math.cos(l.angle),P=Math.sin(l.angle),C=1-W;n.set([W+k*k*C,k*I*C-L*P,k*L*C+I*P,I*k*C+L*P,W+I*I*C,I*L*C-k*P,L*k*C-I*P,L*I*C+k*P,W+L*L*C])}let[T,B,$]=l.pivot,[K,D,N]=l.shift||[0,0,0],J=[n[0],n[1],n[2],T+K-(n[0]*T+n[1]*B+n[2]*$),n[3],n[4],n[5],B+D-(n[3]*T+n[4]*B+n[5]*$),n[6],n[7],n[8],$+N-(n[6]*T+n[7]*B+n[8]*$)],X=l.parent*12,tt=m*12;for(let k=0;k<3;k++){let I=t[X+k*4],L=t[X+k*4+1],W=t[X+k*4+2];for(let P=0;P<4;P++)t[tt+k*4+P]=I*J[P]+L*J[4+P]+W*J[8+P]+(P===3?t[X+k*4+3]:0)}}r.set(t),s=!1}return{place(n,m,l,T){e[0]=n,e[1]=m,e[2]=l,e[3]=T},scale(n,m,l){c[0]=n,c[1]=m,c[2]=l},tilt(n,m){o[0]=n,o[1]=m},joint(n,m,l,T,B,$,K,D){a[n]={parent:0,pivot:[m,l,T],euler:null,axis:[B,$,K],angle:D,matrix:null},s=!0},angle(n,m){a[n].angle=m,s=!0},skeleton(n){n.forEach(([m,l,T])=>{a[m]={parent:l,pivot:T,euler:[0,0,0],axis:[0,1,0],angle:0,matrix:null}}),s=!0},pose(n,m,l=0,T=0){let B=a[n].euler;B[0]=m,B[1]=l,B[2]=T,a[n].matrix=null,s=!0},shift(n,m,l,T){let B=a[n];B.shift=B.shift||[0,0,0],B.shift[0]=m,B.shift[1]=l,B.shift[2]=T,s=!0},orient(n,m){let l=a[n];l.matrix=l.matrix||new Float64Array(9),l.matrix.set(m),s=!0},bone(n){return s&&G(),t.subarray(n*12,n*12+12)},material(n,{color:m,roughness:l=.6,sheen:T=0,glow:B=0,metalness:$=0,translucency:K=0,detail:D=null}){let N=n*4;i[N]=m[0],i[N+1]=m[1],i[N+2]=m[2],i[N+3]=l,d[N]=T,d[N+1]=B,d[N+2]=$,d[N+3]=K,p.fill(0,N,N+4),D&&p.set(D,N)},setGlow(n,m){d[n*4+1]=m},flash(n,m=1,l=0,T=0){b=n,A[0]=m,A[1]=l,A[2]=T},glow(n){E=n},show(n){R=!n},rim:x,gpu(){q={mesh:Y(v,y),program:st(f,h,u,z)},S&&S.gpu()},draw(n){if(!q||R||n==="reflection"&&!w||F&&n!=="color")return;let m=n==="shadow"?q.program.shadow:q.program.color,l=m.uniforms;s&&G(),v.useProgram(m.program),v.uniform4fv(l.uPlace,e),v.uniform4fv(l.uScale,c),v.uniform2fv(l.uTilt,o),v.uniform4fv(l.uBones,r),n!=="shadow"&&(v.uniform4fv(l.uColor,i),v.uniform4fv(l.uSurface,d),v.uniform4fv(l.uDetail,p),v.uniform3fv(l.uTint,A),v.uniform1f(l.uFlash,b),v.uniform1f(l.uGlow,E),v.uniform3fv(l.uRim,x),g&&g()),M&&v.disable(v.CULL_FACE),F&&v.colorMask(!1,!1,!1,!1),Z(v,q.mesh),F&&v.colorMask(!0,!0,!0,!0),M&&v.enable(v.CULL_FACE),S&&n!=="shadow"&&S.draw(n,{place:e,scale:c,tilt:o,matrices:r,tint:A,flash:b,glow:E,rim:x})}}}function at(f,y=32,M=.6,F=!0){let w=[],h=[],u=[],z=f.length,g=[];for(let e=0;e<z-1;e++){let c=f[e+1][0]-f[e][0],o=f[e+1][1]-f[e][1],a=Math.hypot(c,o)||1;g.push([o/a,-c/a])}let S=(e,c,o,a)=>{let r=w.length/3;for(let t=0;t<=y;t++){let s=t/y*2*Math.PI,i=Math.cos(s),d=Math.sin(s);w.push(e*i,c,e*d),h.push(o*i,a,o*d)}return r},v=(e,c)=>{for(let o=0;o<y;o++)u.push(e+o,c+o,e+o+1,e+o+1,c+o,c+o+1)};for(let e=0;e<z-1;e++){let c=g[e],o=[e,e+1].map((t,s)=>{let i=g[s?e+1:e-1];if(!i)return c;let d=c[0]*i[0]+c[1]*i[1];if(Math.acos(Math.max(-1,Math.min(1,d)))>M)return c;let p=c[0]+i[0],A=c[1]+i[1],x=Math.hypot(p,A)||1;return[p/x,A/x]}),a=S(f[e][0],f[e][1],o[0][0],o[0][1]),r=S(f[e+1][0],f[e+1][1],o[1][0],o[1][1]);v(a,r)}return[[0,-1],[z-1,1]].forEach(([e,c])=>{let[o,a]=f[e];if(!F||o<=1e-6)return;let r=w.length/3;w.push(0,a,0),h.push(0,c,0);let t=S(o,a,0,c);for(let s=0;s<y;s++)c>0?u.push(r,t+s+1,t+s):u.push(r,t+s,t+s+1)}),Q(w,h,u)}function ut(f){let y=[],M=[],F=[],w=[];f.forEach(([u,{at:z=[0,0,0],scale:g=1,turn:S=[0,0,0]}={},v=null])=>{let e=typeof g=="number"?[g,g,g]:g,c=rt(S),o=y.length/3,a=u.positions,r=u.normals;for(let t=0;t<a.length;t+=3){let s=a[t]*e[0],i=a[t+1]*e[1],d=a[t+2]*e[2];y.push(z[0]+c[0]*s+c[1]*i+c[2]*d,z[1]+c[3]*s+c[4]*i+c[5]*d,z[2]+c[6]*s+c[7]*i+c[8]*d);let p=r[t]/e[0],A=r[t+1]/e[1],x=r[t+2]/e[2],b=c[0]*p+c[1]*A+c[2]*x,E=c[3]*p+c[4]*A+c[5]*x,R=c[6]*p+c[7]*A+c[8]*x,q=Math.hypot(b,E,R)||1;M.push(b/q,E/q,R/q),v&&w.push(...v)}u.indices.forEach(t=>F.push(o+t))});let h=Q(y,M,F);return h.extra=w.length?new Float32Array(w):null,h}function ht(f,y,M=16){let F=[],w=[],h=[],u=f.length,z=o=>{let a=f[Math.max(0,o-1)],r=f[Math.min(u-1,o+1)],t=[r[0]-a[0],r[1]-a[1],r[2]-a[2]],s=Math.hypot(...t)||1;return t.map(i=>i/s)},g=(o,a)=>[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]],S=o=>{let a=Math.hypot(...o)||1;return o.map(r=>r/a)},v=z(0),e=S(g(v,Math.abs(v[1])<.9?[0,1,0]:[1,0,0]));for(let o=0;o<u;o++){let a=z(o),r=g(v,a);if(Math.hypot(...r)>1e-6){let s=S(g(a,e));e=S(g(s,a))}v=a;let t=g(v,e);for(let s=0;s<=M;s++){let i=s/M*2*Math.PI,d=e[0]*Math.cos(i)+t[0]*Math.sin(i),p=e[1]*Math.cos(i)+t[1]*Math.sin(i),A=e[2]*Math.cos(i)+t[2]*Math.sin(i);F.push(f[o][0]+y[o]*d,f[o][1]+y[o]*p,f[o][2]+y[o]*A),w.push(d,p,A)}}for(let o=0;o<u-1;o++)for(let a=0;a<M;a++){let r=o*(M+1)+a,t=r+M+1;h.push(r,r+1,t,r+1,t+1,t)}return[[0,-1],[u-1,1]].forEach(([o,a])=>{let r=F.length/3,t=z(o).map(p=>p*a),s=S(g(t,Math.abs(t[1])<.9?[0,1,0]:[1,0,0])),i=g(t,s),d=5;for(let p=0;p<=d;p++){let A=p/d*(Math.PI/2);for(let x=0;x<=M;x++){let b=x/M*2*Math.PI,E=Math.cos(A),R=(s[0]*Math.cos(b)+i[0]*Math.sin(b))*E+t[0]*Math.sin(A),q=(s[1]*Math.cos(b)+i[1]*Math.sin(b))*E+t[1]*Math.sin(A),G=(s[2]*Math.cos(b)+i[2]*Math.sin(b))*E+t[2]*Math.sin(A);F.push(f[o][0]+y[o]*R,f[o][1]+y[o]*q,f[o][2]+y[o]*G),w.push(R,q,G)}}for(let p=0;p<d;p++)for(let A=0;A<M;A++){let x=r+p*(M+1)+A,b=x+M+1;a>0?h.push(x,x+1,b,x+1,b+1,b):h.push(x,b,x+1,x+1,b,b+1)}}),Q(F,w,h)}function vt(f,y,M=32,F=12){let w=[];for(let h=0;h<=F;h++){let u=-Math.PI/2+h/F*2*Math.PI;w.push([f+y*Math.cos(u),y*Math.sin(u)])}return at(w,M,3.2,!1)}function dt(f,y,M,F,w,h=12,u=10){let z=[[0,0,0]],g=[[0,1,0]],S=0,v=0;for(let r=1;r<=h;r++){let t=M*(r/h);S+=Math.cos(t)*f/h,v+=Math.sin(t)*f/h,z.push([0,S,v]),g.push([0,Math.cos(t),Math.sin(t)])}let e=(r,t)=>{let s=r/h,i=t/u*2-1,d=y*Math.sin(Math.PI*(.1+.9*s))*(1-.15*s),[,p,A]=g[r],x=-A,b=p,E=F*i*i*d+w*d*Math.sin(9*i+7*s)*s;return[i*d,z[r][1]+x*E,z[r][2]+b*E]},c=[],o=[],a=[];for(let r=0;r<=h;r++)for(let t=0;t<=u;t++){let s=e(r,t),i=e(Math.min(h,r+1),t).map((x,b)=>x-e(Math.max(0,r-1),t)[b]),d=e(r,Math.min(u,t+1)).map((x,b)=>x-e(r,Math.max(0,t-1))[b]),p=[i[1]*d[2]-i[2]*d[1],i[2]*d[0]-i[0]*d[2],i[0]*d[1]-i[1]*d[0]],A=Math.hypot(...p)||1;p=p.map(x=>x/A),p[2]<0&&(p=p.map(x=>-x)),c.push(...s),o.push(...p)}for(let r=0;r<h;r++)for(let t=0;t<u;t++){let s=r*(u+1)+t;a.push(s,s+u+1,s+1,s+1,s+u+1,s+u+2)}return{sheet:{positions:new Float32Array(c),normals:new Float32Array(o),indices:new Uint16Array(a),extra:null},spine:z}}function rt([f,y,M]){let[F,w,h,u,z,g]=[Math.cos(f),Math.sin(f),Math.cos(y),Math.sin(y),Math.cos(M),Math.sin(M)];return[z*h,z*u*w-g*F,z*u*F+g*w,g*h,g*u*w+z*F,g*u*F-z*w,-u,h*w,h*F]}function Q(f,y,M){return{positions:new Float32Array(f),normals:new Float32Array(y),indices:f.length/3>65535?new Uint32Array(M):new Uint16Array(M),extra:null}}export{ot as a,lt as b,at as c,ut as d,ht as e,vt as f,dt as g};
