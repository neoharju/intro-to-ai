import{v as at,w as rt}from"./chunk-EFCOK3TV.js";var R=16,X=16,it=.02,lt=.2,ft=`
uniform vec4 uPlace;
uniform vec4 uScale;
uniform vec2 uTilt;
uniform vec4 uBones[${R*3}];
uniform vec4 uTurns[${R}];
uniform vec4 uJoints[${R}];

vec3 bone(int b, vec4 v) {
return vec3(dot(uBones[b * 3], v), dot(uBones[b * 3 + 1], v), dot(uBones[b * 3 + 2], v));
}




vec3 carried(int first, int second, float share, vec4 v) {
if (share == 0.0) {
return bone(first, v);
}
vec3 straight = mix(bone(first, v), bone(second, v), share);
vec4 joint = uJoints[max(first, second)];
if (joint.w == 0.0) {
return straight;
}
vec4 a = uTurns[first];
vec4 b = uTurns[second];
vec4 turn = normalize(mix(a, dot(a, b) < 0.0 ? -b : b, share));
vec4 pivot = vec4(joint.xyz, 1.0) * v.w;
vec3 arm = v.xyz - pivot.xyz;
arm += 2.0 * cross(turn.xyz, cross(turn.xyz, arm) + turn.w * arm);
return mix(straight, mix(bone(first, pivot), bone(second, pivot), share) + arm, joint.w);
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
`,ut=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec4 aTag;
#ifdef SKIN
layout(location = 3) in vec4 aSkin;
out vec4 vSkin;
out vec3 vFacing;
#endif
#ifdef COAT
layout(location = 4) in vec3 aFlow;
out vec3 vFlow;
#endif
${ft}
#ifdef SHAPED
uniform vec2 uShape;
@SHAPE@
#endif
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
vFacing = aNormal;
#endif
#ifdef COAT
vFlow = aFlow;
#endif
vec3 rest = aPosition;
vec3 facing = aNormal;
#ifdef SHAPED
reshape(rest, facing);
#endif

vec3 p = carried(first, second, weight, vec4(rest, 1.0));
vec3 n = carried(first, second, weight, vec4(facing, 0.0));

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
`,ht=`
in vec3 vWorld;
in vec3 vNormal;
in vec3 vLocal;
in float vPaint;
#ifdef SKIN
in vec4 vSkin;
in vec3 vFacing;
#endif
#ifdef COAT
in vec3 vFlow;
#endif
flat in int vMaterial;
flat in int vMaterialB;
uniform vec4 uColor[${X}];
uniform vec4 uSurface[${X}];
uniform vec4 uDetail[${X}];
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
vec3 a = fract(i * 0.1031);
vec3 b = fract((i + 1.0) * 0.1031);

vec4 x = vec4(a.x, b.x, a.x, b.x);
vec4 z = vec4(a.z, a.z, b.z, b.z);
vec4 across = x * (z + 31.32);
vec4 back = z * (x + 31.32);
vec4 low = across + a.y * (a.y + 31.32) + back;
vec4 high = across + b.y * (b.y + 31.32) + back;
low = fract((x + low + (a.y + low)) * (z + low));
high = fract((x + high + (b.y + high)) * (z + high));
vec4 sides = mix(vec4(low.xz, high.xz), vec4(low.yw, high.yw), u.x);
vec2 ends = mix(sides.xy, sides.zw, u.y);
return mix(ends.x, ends.y, u.z);
}


float resolved(vec3 p, float cells) {
if (cells >= 1.1) {
return 0.5;
}
return mix(noise3(p), 0.5, smoothstep(0.4, 1.1, cells));
}


float fading(vec3 p, float cells, float least, float most) {
if (cells >= most) {
return 0.0;
}
return noise3(p) * (1.0 - smoothstep(least, most, cells));
}




vec2 detail(vec4 d, vec3 q) {
int kind = int(d.x + 0.5);
float s = d.y;
if (kind < 1) {
return vec2(0.0, 1.0);
}
int lie = int(d.w + 0.5);
bool planks = lie < 2;

vec3 g = lie == 1 ? q.xzy : lie == 3 ? q.yxz : lie == 4 ? q.zyx : q;
vec3 cells = vec3(0.0);
vec3 share = kind == 1 ? vec3(0.6, 0.4, 0.0) : kind == 2 ? vec3(0.7, 0.3, 0.0) : vec3(0.5, 0.3, 0.2);
float grain = 0.0;
if (kind == 1) {
cells = max(fwidth(g.y), planks ? 0.0 : fwidth(g.z)) * s * vec3(9.0, 30.0, 0.0);
}
for (int i = 0; i < (kind == 3 ? 3 : 2); i++) {
vec3 at = q * s * (i == 0 ? 1.0 : kind == 2 ? 3.1 : i == 1 ? 3.7 : 11.0);
if (kind == 1) {
float along = i == 0 ? 4.0 : 2.0;
float across = s * (i == 0 ? 9.0 : 30.0);
at = vec3(g.x * along, g.y * across, g.z * (planks ? along : across));
}
grain += resolved(at, cells[i]) * share[i];
}
if (kind == 1 && planks) {
float plank = fract(g.y * s);
float seam = 1.0 - smoothstep(0.0, 0.07, min(plank, 1.0 - plank));
float board = hash13(vec3(floor(g.y * s), 1.0, 1.0));
return vec2(grain * 0.5 - seam, (0.84 + 0.22 * board + 0.16 * grain) * (1.0 - 0.45 * seam));
}
return kind == 1 ? vec2(grain * 0.5, 0.86 + 0.22 * grain) : vec2(grain, kind == 2 ? 0.8 + 0.35 * grain : 0.72 + 0.5 * grain);
}

float open = 1.0;


float sheltered = 1.0;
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

bool both = abs(dA.x - dB.x) >= 0.5 && paint >= 0.002 && paint <= 0.998;
vec4 d = both || paint < 0.002 ? dA : paint > 0.998 ? dB : mix(dA, dB, paint);
detailed = detail(d, vLocal);
relief = d.z;
if (both) {
detailed = mix(detailed, detail(dB, vLocal), paint);
relief = mix(dA.z, dB.z, paint);
}
}
#ifdef SKIN
dress(n, colour, surface, detailed, relief, ao);
#endif


vec3 dpdx = dFdx(vWorld);
vec3 dpdy = dFdy(vWorld);
vec2 rise = vec2(dFdx(detailed.x), dFdy(detailed.x));
if (relief > 0.0) {
vec3 r1 = cross(dpdy, n);
vec3 r2 = cross(n, dpdx);
float det = dot(dpdx, r1);
if (abs(det) > 1e-12) {
n = normalize(n - relief * (rise.x * r1 + rise.y * r2) / det);
}
}
Material m;
m.albedo = mix(colour.rgb * detailed.y, uTint, uFlash);
m.roughness = colour.a;
m.metalness = surface.z;
m.emissive = m.albedo * (surface.y + uGlow) + uTint * uFlash * 0.6;
m.ao = ao;
float shadow = shadowAt(vWorld, n) * sheltered;
vec3 color = shade(m, vWorld, n, v, shadow);
float rim = pow(1.0 - max(dot(n, v), 0.0), 3.0);

color += m.albedo * surface.x * rim * (0.45 + 0.55 * shadow) * 1.6;

color += m.albedo * surface.w * max(dot(-n, uLightDir.xyz), 0.0) * uLightColor.rgb * uLightDir.w * 0.35;
color += uRim * rim * open;
#ifdef SKIN
color += finish(n, v, shadow);
#endif
writeColor(color, 1.0);
among();
}
`,ct=new WeakMap;function vt(n,{skin:a="",coat:y=!1,shape:w="",samplers:p={}}){let h=ct.get(n.context)||new Map,f=`${y?"coat":""}${w}${a}`,M=h.get(f);if(ct.set(n.context,h),!M){let x=`${a?`#define SKIN
`:""}${y?`#define COAT
`:""}${w?`#define SHAPED
`:""}`;M=n.program({vertex:x+ut.replace("@SHAPE@",()=>w),fragment:x+ht.replace("@SURFACE@",()=>a),samplers:p,shadow:!0}),h.set(f,M)}return M}function dt(n,a,y,w){let[p,h,f]=[n[a],n[a+5],n[a+10]],[M,x,g]=[n[a+9]-n[a+6],n[a+2]-n[a+8],n[a+4]-n[a+1]],[d,t,u]=[n[a+1]+n[a+4],n[a+6]+n[a+9],n[a+8]+n[a+2]],o=p+h+f>0?[M,x,g,1+p+h+f]:p>h&&p>f?[1+p-h-f,d,u,M]:h>f?[d,1-p+h-f,t,x]:[u,t,1-p-h+f,g],r=Math.hypot(...o);o.forEach((c,s)=>{y[w+s]=c/r})}function pt({positions:n,extra:a}){let y=n.length/3,w=a.length/y,p=new Float64Array(R*3).fill(1/0),h=new Float64Array(R*3).fill(-1/0),f=new Float64Array(R),M=g=>{for(let d=0;d<y;d++){let t=Math.round(a[d*w]),u=w>2?a[d*w+2]:0;u<1&&g(t&15,d*3),u>0&&g(t>>4,d*3)}};M((g,d)=>{for(let t=0;t<3;t++)p[g*3+t]=Math.min(p[g*3+t],n[d+t]),h[g*3+t]=Math.max(h[g*3+t],n[d+t])});let x=p.map((g,d)=>(g+h[d])/2);return M((g,d)=>{let t=g*3;f[g]=Math.max(f[g],Math.hypot(n[d]-x[t],n[d+1]-x[t+1],n[d+2]-x[t+2]))}),Array.from(f,(g,d)=>[d,x[d*3],x[d*3+1],x[d*3+2],g]).filter(g=>Number.isFinite(g[1]))}function mt(n,a,{place:y,scale:w,tilt:p,matrices:h,turns:f,joints:M}){n.uniform4fv(a.uPlace,y),n.uniform4fv(a.uScale,w),n.uniform2fv(a.uTilt,p),n.uniform4fv(a.uBones,h),n.uniform4fv(a.uTurns,f),n.uniform4fv(a.uJoints,M)}function gt(n,a,{twoSided:y=!1,mask:w=!1,reflected:p=!0,skin:h="",coat:f=!1,shape:M="",samplers:x={},bind:g=null,hair:d=null}={}){let{gl:t}=n,u=pt(a),o=new Float32Array([0,0,0,0]),r=new Float32Array([1,1,1,0]),c=new Float32Array(2),s=new Float32Array(2),i=Array.from({length:R},()=>({parent:0,pivot:[0,0,0],shift:null,euler:null,axis:[0,1,0],angle:0,matrix:null})),l=new Float32Array(R*12),b=new Float32Array(R*4),A=new Float32Array(R*4),z=new Float64Array(R*12),k={place:o,scale:r,tilt:c,matrices:l,turns:b,joints:A},F=!0,L=new Float32Array(X*4),D=new Float32Array(X*4),W=new Float32Array(X*4),j=new Float32Array(3),Z=new Float32Array(3),V=0,tt=0,ot=!1,Y=null;function nt(){let e=new Float64Array(9);z.fill(0),z[0]=1,z[5]=1,z[10]=1;for(let m=1;m<R;m++){let v=i[m];if(v.matrix)e.set(v.matrix);else if(v.euler){let[B,P,C]=v.euler,[$,E,N,K,_,U]=[Math.cos(B),Math.sin(B),Math.cos(P),Math.sin(P),Math.cos(C),Math.sin(C)];e.set([_*N,_*K*E-U*$,_*K*$+U*E,U*N,U*K*E+_*$,U*K*$-_*E,-K,N*E,N*$])}else{let[B,P,C]=v.axis,$=Math.cos(v.angle),E=Math.sin(v.angle),N=1-$;e.set([$+B*B*N,B*P*N-C*E,B*C*N+P*E,P*B*N+C*E,$+P*P*N,P*C*N-B*E,C*B*N-P*E,C*P*N+B*E,$+C*C*N])}let[S,T,O]=v.pivot,[H,q,I]=v.shift||[0,0,0],J=[e[0],e[1],e[2],S+H-(e[0]*S+e[1]*T+e[2]*O),e[3],e[4],e[5],T+q-(e[3]*S+e[4]*T+e[5]*O),e[6],e[7],e[8],O+I-(e[6]*S+e[7]*T+e[8]*O)],G=v.parent*12,Q=m*12;for(let B=0;B<3;B++){let P=z[G+B*4],C=z[G+B*4+1],$=z[G+B*4+2];for(let E=0;E<4;E++)z[Q+B*4+E]=P*J[E]+C*J[4+E]+$*J[8+E]+(E===3?z[G+B*4+3]:0)}}l.set(z),i.forEach(({pivot:m,arc:v=0},S)=>{dt(z,S*12,b,S*4),A.set(m,S*4),A[S*4+3]=v}),F=!1}function st(e){let[m,v,S,T,O,H]=[c[0],c[1],o[3]].flatMap(I=>[Math.cos(I),Math.sin(I)]),q=Math.max(r[0],r[1],r[2]);return u.some(([I,J,G,Q,B])=>{let P=I*12,C=r[0]*(l[P]*J+l[P+1]*G+l[P+2]*Q+l[P+3]),$=r[1]*(l[P+4]*J+l[P+5]*G+l[P+6]*Q+l[P+7]),E=r[2]*(l[P+8]*J+l[P+9]*G+l[P+10]*Q+l[P+11]),[N,K]=[$*m-E*v,$*v+E*m],[_,U]=[C*S-N*T,C*T+N*S];return e(o[0]+O*_+H*K,o[1]+U,o[2]-H*_+O*K,(B+(d?lt:it))*q)})}return{place(e,m,v,S){o[0]=e,o[1]=m,o[2]=v,o[3]=S},scale(e,m,v){r[0]=e,r[1]=m,r[2]=v},tilt(e,m){c[0]=e,c[1]=m},shape(e,m){s[0]=e,s[1]=m},joint(e,m,v,S,T,O,H,q){i[e]={parent:0,pivot:[m,v,S],euler:null,axis:[T,O,H],angle:q,matrix:null},F=!0},angle(e,m){i[e].angle=m,F=!0},skeleton(e){e.forEach(([m,v,S,,T])=>{i[m]={parent:v,pivot:S,arc:T,euler:[0,0,0],axis:[0,1,0],angle:0,matrix:null}}),F=!0},pose(e,m,v=0,S=0){let T=i[e].euler;T[0]=m,T[1]=v,T[2]=S,i[e].matrix=null,F=!0},shift(e,m,v,S){let T=i[e];T.shift=T.shift||[0,0,0],T.shift[0]=m,T.shift[1]=v,T.shift[2]=S,F=!0},orient(e,m){let v=i[e];v.matrix=v.matrix||new Float64Array(9),v.matrix.set(m),F=!0},bone(e){return F&&nt(),z.subarray(e*12,e*12+12)},material(e,{color:m,roughness:v=.6,sheen:S=0,glow:T=0,metalness:O=0,translucency:H=0,detail:q=null}){let I=e*4;L[I]=m[0],L[I+1]=m[1],L[I+2]=m[2],L[I+3]=v,D[I]=S,D[I+1]=T,D[I+2]=O,D[I+3]=H,W.fill(0,I,I+4),q&&W.set(q,I)},setGlow(e,m){D[e*4+1]=m},flash(e,m=1,v=0,S=0){V=e,j[0]=m,j[1]=v,j[2]=S},glow(e){tt=e},show(e){ot=!e},rim:Z,balls(e){ot||(F&&nt(),st((m,v,S,T)=>(e(m,v,S,T),!1)))},gpu(){Y={mesh:at(t,a),program:vt(n,{skin:h,coat:f,shape:M,samplers:x})},d&&d.gpu()},draw(e){if(!Y||ot||e==="reflection"&&!p||w&&e!=="color")return;let m=e==="shadow"?Y.program.shadow:Y.program.color,v=m.uniforms;F&&nt(),d&&e!=="shadow"&&d.grow(e,k),!(!w&&!st(n.sees))&&(t.useProgram(m.program),mt(t,v,k),t.uniform2fv(v.uShape,s),e!=="shadow"&&(t.uniform4fv(v.uColor,L),t.uniform4fv(v.uSurface,D),t.uniform4fv(v.uDetail,W),t.uniform3fv(v.uTint,j),t.uniform1f(v.uFlash,V),t.uniform1f(v.uGlow,tt),t.uniform3fv(v.uRim,Z),g&&g()),y&&t.disable(t.CULL_FACE),w&&t.colorMask(!1,!1,!1,!1),rt(t,Y.mesh),w&&t.colorMask(!0,!0,!0,!0),y&&t.enable(t.CULL_FACE),d&&e!=="shadow"&&d.draw(e,{rig:k,tint:j,flash:V,glow:tt,rim:Z}))}}}function xt(n,a=32,y=.6,w=!0){let p=[],h=[],f=[],M=n.length,x=[];for(let t=0;t<M-1;t++){let u=n[t+1][0]-n[t][0],o=n[t+1][1]-n[t][1],r=Math.hypot(u,o)||1;x.push([o/r,-u/r])}let g=(t,u,o,r)=>{let c=p.length/3;for(let s=0;s<=a;s++){let i=s/a*2*Math.PI,l=Math.cos(i),b=Math.sin(i);p.push(t*l,u,t*b),h.push(o*l,r,o*b)}return c},d=(t,u)=>{for(let o=0;o<a;o++)f.push(t+o,u+o,t+o+1,t+o+1,u+o,u+o+1)};for(let t=0;t<M-1;t++){let u=x[t],o=[t,t+1].map((s,i)=>{let l=x[i?t+1:t-1];if(!l)return u;let b=u[0]*l[0]+u[1]*l[1];if(Math.acos(Math.max(-1,Math.min(1,b)))>y)return u;let A=u[0]+l[0],z=u[1]+l[1],k=Math.hypot(A,z)||1;return[A/k,z/k]}),r=g(n[t][0],n[t][1],o[0][0],o[0][1]),c=g(n[t+1][0],n[t+1][1],o[1][0],o[1][1]);d(r,c)}return[[0,-1],[M-1,1]].forEach(([t,u])=>{let[o,r]=n[t];if(!w||o<=1e-6)return;let c=p.length/3;p.push(0,r,0),h.push(0,u,0);let s=g(o,r,0,u);for(let i=0;i<a;i++)u>0?f.push(c,s+i+1,s+i):f.push(c,s+i,s+i+1)}),et(p,h,f)}function At(n){let a=[],y=[],w=[],p=[];n.forEach(([f,{at:M=[0,0,0],scale:x=1,turn:g=[0,0,0]}={},d=null])=>{let t=typeof x=="number"?[x,x,x]:x,u=yt(g),o=a.length/3,r=f.positions,c=f.normals;for(let s=0;s<r.length;s+=3){let i=r[s]*t[0],l=r[s+1]*t[1],b=r[s+2]*t[2];a.push(M[0]+u[0]*i+u[1]*l+u[2]*b,M[1]+u[3]*i+u[4]*l+u[5]*b,M[2]+u[6]*i+u[7]*l+u[8]*b);let A=c[s]/t[0],z=c[s+1]/t[1],k=c[s+2]/t[2],F=u[0]*A+u[1]*z+u[2]*k,L=u[3]*A+u[4]*z+u[5]*k,D=u[6]*A+u[7]*z+u[8]*k,W=Math.hypot(F,L,D)||1;y.push(F/W,L/W,D/W),d&&p.push(...d)}f.indices.forEach(s=>w.push(o+s))});let h=et(a,y,w);return h.extra=p.length?new Float32Array(p):null,h}function Ft(n,a,y=16){let w=[],p=[],h=[],f=n.length,M=o=>{let r=n[Math.max(0,o-1)],c=n[Math.min(f-1,o+1)],s=[c[0]-r[0],c[1]-r[1],c[2]-r[2]],i=Math.hypot(...s)||1;return s.map(l=>l/i)},x=(o,r)=>[o[1]*r[2]-o[2]*r[1],o[2]*r[0]-o[0]*r[2],o[0]*r[1]-o[1]*r[0]],g=o=>{let r=Math.hypot(...o)||1;return o.map(c=>c/r)},d=M(0),t=g(x(d,Math.abs(d[1])<.9?[0,1,0]:[1,0,0]));for(let o=0;o<f;o++){let r=M(o),c=x(d,r);if(Math.hypot(...c)>1e-6){let i=g(x(r,t));t=g(x(i,r))}d=r;let s=x(d,t);for(let i=0;i<=y;i++){let l=i/y*2*Math.PI,b=t[0]*Math.cos(l)+s[0]*Math.sin(l),A=t[1]*Math.cos(l)+s[1]*Math.sin(l),z=t[2]*Math.cos(l)+s[2]*Math.sin(l);w.push(n[o][0]+a[o]*b,n[o][1]+a[o]*A,n[o][2]+a[o]*z),p.push(b,A,z)}}for(let o=0;o<f-1;o++)for(let r=0;r<y;r++){let c=o*(y+1)+r,s=c+y+1;h.push(c,c+1,s,c+1,s+1,s)}return[[0,-1],[f-1,1]].forEach(([o,r])=>{let c=w.length/3,s=M(o).map(A=>A*r),i=g(x(s,Math.abs(s[1])<.9?[0,1,0]:[1,0,0])),l=x(s,i),b=5;for(let A=0;A<=b;A++){let z=A/b*(Math.PI/2);for(let k=0;k<=y;k++){let F=k/y*2*Math.PI,L=Math.cos(z),D=(i[0]*Math.cos(F)+l[0]*Math.sin(F))*L+s[0]*Math.sin(z),W=(i[1]*Math.cos(F)+l[1]*Math.sin(F))*L+s[1]*Math.sin(z),j=(i[2]*Math.cos(F)+l[2]*Math.sin(F))*L+s[2]*Math.sin(z);w.push(n[o][0]+a[o]*D,n[o][1]+a[o]*W,n[o][2]+a[o]*j),p.push(D,W,j)}}for(let A=0;A<b;A++)for(let z=0;z<y;z++){let k=c+A*(y+1)+z,F=k+y+1;h.push(k,k+1,F,k+1,F+1,F)}}),et(w,p,h)}function bt(n,a,y=32,w=12){let p=[];for(let h=0;h<=w;h++){let f=-Math.PI/2+h/w*2*Math.PI;p.push([n+a*Math.cos(f),a*Math.sin(f)])}return xt(p,y,3.2,!1)}function kt(n,a,y,w,p,h=12,f=10){let M=[[0,0,0]],x=[[0,1,0]],g=0,d=0;for(let c=1;c<=h;c++){let s=y*(c/h);g+=Math.cos(s)*n/h,d+=Math.sin(s)*n/h,M.push([0,g,d]),x.push([0,Math.cos(s),Math.sin(s)])}let t=(c,s)=>{let i=c/h,l=s/f*2-1,b=a*Math.sin(Math.PI*(.1+.9*i))*(1-.15*i),[,A,z]=x[c],k=-z,F=A,L=w*l*l*b+p*b*Math.sin(9*l+7*i)*i;return[l*b,M[c][1]+k*L,M[c][2]+F*L]},u=[],o=[],r=[];for(let c=0;c<=h;c++)for(let s=0;s<=f;s++){let i=t(c,s),l=t(Math.min(h,c+1),s).map((k,F)=>k-t(Math.max(0,c-1),s)[F]),b=t(c,Math.min(f,s+1)).map((k,F)=>k-t(c,Math.max(0,s-1))[F]),A=[l[1]*b[2]-l[2]*b[1],l[2]*b[0]-l[0]*b[2],l[0]*b[1]-l[1]*b[0]],z=Math.hypot(...A)||1;A=A.map(k=>k/z),A[2]<0&&(A=A.map(k=>-k)),u.push(...i),o.push(...A)}for(let c=0;c<h;c++)for(let s=0;s<f;s++){let i=c*(f+1)+s;r.push(i,i+f+1,i+1,i+1,i+f+1,i+f+2)}return{sheet:{positions:new Float32Array(u),normals:new Float32Array(o),indices:new Uint16Array(r),extra:null},spine:M}}function yt([n,a,y]){let[w,p,h,f,M,x]=[Math.cos(n),Math.sin(n),Math.cos(a),Math.sin(a),Math.cos(y),Math.sin(y)];return[M*h,M*f*p-x*w,M*f*w+x*p,x*h,x*f*p+M*w,x*f*w-M*p,-f,h*p,h*w]}function et(n,a,y){return{positions:new Float32Array(n),normals:new Float32Array(a),indices:n.length/3>65535?new Uint32Array(y):new Uint16Array(y),extra:null}}export{ft as a,vt as b,mt as c,gt as d,xt as e,At as f,Ft as g,bt as h,kt as i};
