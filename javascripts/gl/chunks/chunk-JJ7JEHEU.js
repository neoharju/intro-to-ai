import{u as st,v as at}from"./chunk-6WURGTSP.js";var R=16,U=16,it=.02,lt=.2,ft=`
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
uniform vec4 uColor[${U}];
uniform vec4 uSurface[${U}];
uniform vec4 uDetail[${U}];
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
if (kind == 1) {
int lie = int(d.w + 0.5);

vec3 g = lie == 1 ? q.xzy : lie == 3 ? q.yxz : lie == 4 ? q.zyx : q;
bool planks = lie < 2;
float cells = max(fwidth(g.y), planks ? 0.0 : fwidth(g.z)) * s;
float grain = resolved(vec3(g.x * 4.0, g.y * s * 9.0, g.z * (planks ? 4.0 : s * 9.0)), cells * 9.0) * 0.6
+ resolved(vec3(g.x * 2.0, g.y * s * 30.0, g.z * (planks ? 2.0 : s * 30.0)), cells * 30.0) * 0.4;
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
}
`,rt=new WeakMap;function vt(n,a,y,w,p){let h=rt.get(n)||new Map,f=`${y?"coat":""}${w}${a}`,M=h.get(f);if(rt.set(n,h),!M||!n.gl.isProgram(M.color.program)){let m=`${a?`#define SKIN
`:""}${y?`#define COAT
`:""}${w?`#define SHAPED
`:""}`;M=n.program({vertex:m+ut.replace("@SHAPE@",()=>w),fragment:m+ht.replace("@SURFACE@",()=>a),samplers:p,shadow:!0}),h.set(f,M)}return M}function dt(n,a,y,w){let[p,h,f]=[n[a],n[a+5],n[a+10]],[M,m,g]=[n[a+9]-n[a+6],n[a+2]-n[a+8],n[a+4]-n[a+1]],[v,t,u]=[n[a+1]+n[a+4],n[a+6]+n[a+9],n[a+8]+n[a+2]],o=p+h+f>0?[M,m,g,1+p+h+f]:p>h&&p>f?[1+p-h-f,v,u,M]:h>f?[v,1-p+h-f,t,m]:[u,t,1-p-h+f,g],r=Math.hypot(...o);o.forEach((c,s)=>{y[w+s]=c/r})}function pt({positions:n,extra:a}){let y=n.length/3,w=a.length/y,p=new Float64Array(R*3).fill(1/0),h=new Float64Array(R*3).fill(-1/0),f=new Float64Array(R),M=g=>{for(let v=0;v<y;v++){let t=Math.round(a[v*w]),u=w>2?a[v*w+2]:0;u<1&&g(t&15,v*3),u>0&&g(t>>4,v*3)}};M((g,v)=>{for(let t=0;t<3;t++)p[g*3+t]=Math.min(p[g*3+t],n[v+t]),h[g*3+t]=Math.max(h[g*3+t],n[v+t])});let m=p.map((g,v)=>(g+h[v])/2);return M((g,v)=>{let t=g*3;f[g]=Math.max(f[g],Math.hypot(n[v]-m[t],n[v+1]-m[t+1],n[v+2]-m[t+2]))}),Array.from(f,(g,v)=>[v,m[v*3],m[v*3+1],m[v*3+2],g]).filter(g=>Number.isFinite(g[1]))}function mt(n,a,{place:y,scale:w,tilt:p,matrices:h,turns:f,joints:M}){n.uniform4fv(a.uPlace,y),n.uniform4fv(a.uScale,w),n.uniform2fv(a.uTilt,p),n.uniform4fv(a.uBones,h),n.uniform4fv(a.uTurns,f),n.uniform4fv(a.uJoints,M)}function gt(n,a,{twoSided:y=!1,mask:w=!1,reflected:p=!0,skin:h="",coat:f=!1,shape:M="",samplers:m={},bind:g=null,hair:v=null}={}){let{gl:t}=n,u=pt(a),o=new Float32Array([0,0,0,0]),r=new Float32Array([1,1,1,0]),c=new Float32Array(2),s=new Float32Array(2),i=Array.from({length:R},()=>({parent:0,pivot:[0,0,0],shift:null,euler:null,axis:[0,1,0],angle:0,matrix:null})),l=new Float32Array(R*12),S=new Float32Array(R*4),z=new Float32Array(R*4),A=new Float64Array(R*12),P={place:o,scale:r,tilt:c,matrices:l,turns:S,joints:z},T=!0,L=new Float32Array(U*4),D=new Float32Array(U*4),W=new Float32Array(U*4),j=new Float32Array(3),Q=new Float32Array(3),Z=0,V=0,nt=!1,X=null;function et(){let e=new Float64Array(9);A.fill(0),A[0]=1,A[5]=1,A[10]=1;for(let x=1;x<R;x++){let d=i[x];if(d.matrix)e.set(d.matrix);else if(d.euler){let[F,N,C]=d.euler,[$,b,I,G,J,Y]=[Math.cos(F),Math.sin(F),Math.cos(N),Math.sin(N),Math.cos(C),Math.sin(C)];e.set([J*I,J*G*b-Y*$,J*G*$+Y*b,Y*I,Y*G*b+J*$,Y*G*$-J*b,-G,I*b,I*$])}else{let[F,N,C]=d.axis,$=Math.cos(d.angle),b=Math.sin(d.angle),I=1-$;e.set([$+F*F*I,F*N*I-C*b,F*C*I+N*b,N*F*I+C*b,$+N*N*I,N*C*I-F*b,C*F*I-N*b,C*N*I+F*b,$+C*C*I])}let[k,E,q]=d.pivot,[K,O,B]=d.shift||[0,0,0],_=[e[0],e[1],e[2],k+K-(e[0]*k+e[1]*E+e[2]*q),e[3],e[4],e[5],E+O-(e[3]*k+e[4]*E+e[5]*q),e[6],e[7],e[8],q+B-(e[6]*k+e[7]*E+e[8]*q)],H=d.parent*12,tt=x*12;for(let F=0;F<3;F++){let N=A[H+F*4],C=A[H+F*4+1],$=A[H+F*4+2];for(let b=0;b<4;b++)A[tt+F*4+b]=N*_[b]+C*_[4+b]+$*_[8+b]+(b===3?A[H+F*4+3]:0)}}l.set(A),i.forEach(({pivot:x,arc:d=0},k)=>{dt(A,k*12,S,k*4),z.set(x,k*4),z[k*4+3]=d}),T=!1}function ct(){let[e,x,d,k,E,q]=[c[0],c[1],o[3]].flatMap(O=>[Math.cos(O),Math.sin(O)]),K=Math.max(r[0],r[1],r[2]);return u.some(([O,B,_,H,tt])=>{let F=O*12,N=r[0]*(l[F]*B+l[F+1]*_+l[F+2]*H+l[F+3]),C=r[1]*(l[F+4]*B+l[F+5]*_+l[F+6]*H+l[F+7]),$=r[2]*(l[F+8]*B+l[F+9]*_+l[F+10]*H+l[F+11]),[b,I]=[C*e-$*x,C*x+$*e],[G,J]=[N*d-b*k,N*k+b*d];return n.sees(o[0]+E*G+q*I,o[1]+J,o[2]-q*G+E*I,(tt+(v?lt:it))*K)})}return{place(e,x,d,k){o[0]=e,o[1]=x,o[2]=d,o[3]=k},scale(e,x,d){r[0]=e,r[1]=x,r[2]=d},tilt(e,x){c[0]=e,c[1]=x},shape(e,x){s[0]=e,s[1]=x},joint(e,x,d,k,E,q,K,O){i[e]={parent:0,pivot:[x,d,k],euler:null,axis:[E,q,K],angle:O,matrix:null},T=!0},angle(e,x){i[e].angle=x,T=!0},skeleton(e){e.forEach(([x,d,k,,E])=>{i[x]={parent:d,pivot:k,arc:E,euler:[0,0,0],axis:[0,1,0],angle:0,matrix:null}}),T=!0},pose(e,x,d=0,k=0){let E=i[e].euler;E[0]=x,E[1]=d,E[2]=k,i[e].matrix=null,T=!0},shift(e,x,d,k){let E=i[e];E.shift=E.shift||[0,0,0],E.shift[0]=x,E.shift[1]=d,E.shift[2]=k,T=!0},orient(e,x){let d=i[e];d.matrix=d.matrix||new Float64Array(9),d.matrix.set(x),T=!0},bone(e){return T&&et(),A.subarray(e*12,e*12+12)},material(e,{color:x,roughness:d=.6,sheen:k=0,glow:E=0,metalness:q=0,translucency:K=0,detail:O=null}){let B=e*4;L[B]=x[0],L[B+1]=x[1],L[B+2]=x[2],L[B+3]=d,D[B]=k,D[B+1]=E,D[B+2]=q,D[B+3]=K,W.fill(0,B,B+4),O&&W.set(O,B)},setGlow(e,x){D[e*4+1]=x},flash(e,x=1,d=0,k=0){Z=e,j[0]=x,j[1]=d,j[2]=k},glow(e){V=e},show(e){nt=!e},rim:Q,gpu(){X={mesh:st(t,a),program:vt(n,h,f,M,m)},v&&v.gpu()},draw(e){if(!X||nt||e==="reflection"&&!p||w&&e!=="color")return;let x=e==="shadow"?X.program.shadow:X.program.color,d=x.uniforms;T&&et(),v&&e!=="shadow"&&v.grow(e,P),!(!w&&!ct())&&(t.useProgram(x.program),mt(t,d,P),t.uniform2fv(d.uShape,s),e!=="shadow"&&(t.uniform4fv(d.uColor,L),t.uniform4fv(d.uSurface,D),t.uniform4fv(d.uDetail,W),t.uniform3fv(d.uTint,j),t.uniform1f(d.uFlash,Z),t.uniform1f(d.uGlow,V),t.uniform3fv(d.uRim,Q),g&&g()),y&&t.disable(t.CULL_FACE),w&&t.colorMask(!1,!1,!1,!1),at(t,X.mesh),w&&t.colorMask(!0,!0,!0,!0),y&&t.enable(t.CULL_FACE),v&&e!=="shadow"&&v.draw(e,{rig:P,tint:j,flash:Z,glow:V,rim:Q}))}}}function xt(n,a=32,y=.6,w=!0){let p=[],h=[],f=[],M=n.length,m=[];for(let t=0;t<M-1;t++){let u=n[t+1][0]-n[t][0],o=n[t+1][1]-n[t][1],r=Math.hypot(u,o)||1;m.push([o/r,-u/r])}let g=(t,u,o,r)=>{let c=p.length/3;for(let s=0;s<=a;s++){let i=s/a*2*Math.PI,l=Math.cos(i),S=Math.sin(i);p.push(t*l,u,t*S),h.push(o*l,r,o*S)}return c},v=(t,u)=>{for(let o=0;o<a;o++)f.push(t+o,u+o,t+o+1,t+o+1,u+o,u+o+1)};for(let t=0;t<M-1;t++){let u=m[t],o=[t,t+1].map((s,i)=>{let l=m[i?t+1:t-1];if(!l)return u;let S=u[0]*l[0]+u[1]*l[1];if(Math.acos(Math.max(-1,Math.min(1,S)))>y)return u;let z=u[0]+l[0],A=u[1]+l[1],P=Math.hypot(z,A)||1;return[z/P,A/P]}),r=g(n[t][0],n[t][1],o[0][0],o[0][1]),c=g(n[t+1][0],n[t+1][1],o[1][0],o[1][1]);v(r,c)}return[[0,-1],[M-1,1]].forEach(([t,u])=>{let[o,r]=n[t];if(!w||o<=1e-6)return;let c=p.length/3;p.push(0,r,0),h.push(0,u,0);let s=g(o,r,0,u);for(let i=0;i<a;i++)u>0?f.push(c,s+i+1,s+i):f.push(c,s+i,s+i+1)}),ot(p,h,f)}function zt(n){let a=[],y=[],w=[],p=[];n.forEach(([f,{at:M=[0,0,0],scale:m=1,turn:g=[0,0,0]}={},v=null])=>{let t=typeof m=="number"?[m,m,m]:m,u=yt(g),o=a.length/3,r=f.positions,c=f.normals;for(let s=0;s<r.length;s+=3){let i=r[s]*t[0],l=r[s+1]*t[1],S=r[s+2]*t[2];a.push(M[0]+u[0]*i+u[1]*l+u[2]*S,M[1]+u[3]*i+u[4]*l+u[5]*S,M[2]+u[6]*i+u[7]*l+u[8]*S);let z=c[s]/t[0],A=c[s+1]/t[1],P=c[s+2]/t[2],T=u[0]*z+u[1]*A+u[2]*P,L=u[3]*z+u[4]*A+u[5]*P,D=u[6]*z+u[7]*A+u[8]*P,W=Math.hypot(T,L,D)||1;y.push(T/W,L/W,D/W),v&&p.push(...v)}f.indices.forEach(s=>w.push(o+s))});let h=ot(a,y,w);return h.extra=p.length?new Float32Array(p):null,h}function Ft(n,a,y=16){let w=[],p=[],h=[],f=n.length,M=o=>{let r=n[Math.max(0,o-1)],c=n[Math.min(f-1,o+1)],s=[c[0]-r[0],c[1]-r[1],c[2]-r[2]],i=Math.hypot(...s)||1;return s.map(l=>l/i)},m=(o,r)=>[o[1]*r[2]-o[2]*r[1],o[2]*r[0]-o[0]*r[2],o[0]*r[1]-o[1]*r[0]],g=o=>{let r=Math.hypot(...o)||1;return o.map(c=>c/r)},v=M(0),t=g(m(v,Math.abs(v[1])<.9?[0,1,0]:[1,0,0]));for(let o=0;o<f;o++){let r=M(o),c=m(v,r);if(Math.hypot(...c)>1e-6){let i=g(m(r,t));t=g(m(i,r))}v=r;let s=m(v,t);for(let i=0;i<=y;i++){let l=i/y*2*Math.PI,S=t[0]*Math.cos(l)+s[0]*Math.sin(l),z=t[1]*Math.cos(l)+s[1]*Math.sin(l),A=t[2]*Math.cos(l)+s[2]*Math.sin(l);w.push(n[o][0]+a[o]*S,n[o][1]+a[o]*z,n[o][2]+a[o]*A),p.push(S,z,A)}}for(let o=0;o<f-1;o++)for(let r=0;r<y;r++){let c=o*(y+1)+r,s=c+y+1;h.push(c,c+1,s,c+1,s+1,s)}return[[0,-1],[f-1,1]].forEach(([o,r])=>{let c=w.length/3,s=M(o).map(z=>z*r),i=g(m(s,Math.abs(s[1])<.9?[0,1,0]:[1,0,0])),l=m(s,i),S=5;for(let z=0;z<=S;z++){let A=z/S*(Math.PI/2);for(let P=0;P<=y;P++){let T=P/y*2*Math.PI,L=Math.cos(A),D=(i[0]*Math.cos(T)+l[0]*Math.sin(T))*L+s[0]*Math.sin(A),W=(i[1]*Math.cos(T)+l[1]*Math.sin(T))*L+s[1]*Math.sin(A),j=(i[2]*Math.cos(T)+l[2]*Math.sin(T))*L+s[2]*Math.sin(A);w.push(n[o][0]+a[o]*D,n[o][1]+a[o]*W,n[o][2]+a[o]*j),p.push(D,W,j)}}for(let z=0;z<S;z++)for(let A=0;A<y;A++){let P=c+z*(y+1)+A,T=P+y+1;h.push(P,P+1,T,P+1,T+1,T)}}),ot(w,p,h)}function St(n,a,y=32,w=12){let p=[];for(let h=0;h<=w;h++){let f=-Math.PI/2+h/w*2*Math.PI;p.push([n+a*Math.cos(f),a*Math.sin(f)])}return xt(p,y,3.2,!1)}function Pt(n,a,y,w,p,h=12,f=10){let M=[[0,0,0]],m=[[0,1,0]],g=0,v=0;for(let c=1;c<=h;c++){let s=y*(c/h);g+=Math.cos(s)*n/h,v+=Math.sin(s)*n/h,M.push([0,g,v]),m.push([0,Math.cos(s),Math.sin(s)])}let t=(c,s)=>{let i=c/h,l=s/f*2-1,S=a*Math.sin(Math.PI*(.1+.9*i))*(1-.15*i),[,z,A]=m[c],P=-A,T=z,L=w*l*l*S+p*S*Math.sin(9*l+7*i)*i;return[l*S,M[c][1]+P*L,M[c][2]+T*L]},u=[],o=[],r=[];for(let c=0;c<=h;c++)for(let s=0;s<=f;s++){let i=t(c,s),l=t(Math.min(h,c+1),s).map((P,T)=>P-t(Math.max(0,c-1),s)[T]),S=t(c,Math.min(f,s+1)).map((P,T)=>P-t(c,Math.max(0,s-1))[T]),z=[l[1]*S[2]-l[2]*S[1],l[2]*S[0]-l[0]*S[2],l[0]*S[1]-l[1]*S[0]],A=Math.hypot(...z)||1;z=z.map(P=>P/A),z[2]<0&&(z=z.map(P=>-P)),u.push(...i),o.push(...z)}for(let c=0;c<h;c++)for(let s=0;s<f;s++){let i=c*(f+1)+s;r.push(i,i+f+1,i+1,i+1,i+f+1,i+f+2)}return{sheet:{positions:new Float32Array(u),normals:new Float32Array(o),indices:new Uint16Array(r),extra:null},spine:M}}function yt([n,a,y]){let[w,p,h,f,M,m]=[Math.cos(n),Math.sin(n),Math.cos(a),Math.sin(a),Math.cos(y),Math.sin(y)];return[M*h,M*f*p-m*w,M*f*w+m*p,m*h,m*f*p+M*w,m*f*w-M*p,-f,h*p,h*w]}function ot(n,a,y){return{positions:new Float32Array(n),normals:new Float32Array(a),indices:n.length/3>65535?new Uint32Array(y):new Uint16Array(y),extra:null}}export{ft as a,mt as b,gt as c,xt as d,zt as e,Ft as f,St as g,Pt as h};
