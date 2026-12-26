import{s as nt,t as et}from"./chunk-SMGDX6LF.js";var R=16,G=16,rt=`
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
vec3 straight = mix(bone(first, v), bone(second, v), share);
vec4 joint = uJoints[max(first, second)];
if (joint.w == 0.0 || share == 0.0) {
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
`,ct=`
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
${rt}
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
`,it=`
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
uniform vec4 uColor[${G}];
uniform vec4 uSurface[${G}];
uniform vec4 uDetail[${G}];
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
`,st=new WeakMap;function lt(e,a,x,g,p){let u=st.get(e)||new Map,l=`${x?"coat":""}${g}${a}`,y=u.get(l);if(st.set(e,u),!y||!e.gl.isProgram(y.color.program)){let w=`${a?`#define SKIN
`:""}${x?`#define COAT
`:""}${g?`#define SHAPED
`:""}`;y=e.program({vertex:w+ct.replace("@SHAPE@",()=>g),fragment:w+it.replace("@SURFACE@",()=>a),samplers:p,shadow:!0}),u.set(l,y)}return y}function ft(e,a,x,g){let[p,u,l]=[e[a],e[a+5],e[a+10]],[y,w,k]=[e[a+9]-e[a+6],e[a+2]-e[a+8],e[a+4]-e[a+1]],[P,o,c]=[e[a+1]+e[a+4],e[a+6]+e[a+9],e[a+8]+e[a+2]],t=p+u+l>0?[y,w,k,1+p+u+l]:p>u&&p>l?[1+p-u-l,P,c,y]:u>l?[P,1-p+u-l,o,w]:[c,o,1-p-u+l,k],i=Math.hypot(...t);t.forEach((r,n)=>{x[g+n]=r/i})}function ut(e,a,{place:x,scale:g,tilt:p,matrices:u,turns:l,joints:y}){e.uniform4fv(a.uPlace,x),e.uniform4fv(a.uScale,g),e.uniform2fv(a.uTilt,p),e.uniform4fv(a.uBones,u),e.uniform4fv(a.uTurns,l),e.uniform4fv(a.uJoints,y)}function mt(e,a,{twoSided:x=!1,mask:g=!1,reflected:p=!0,skin:u="",coat:l=!1,shape:y="",samplers:w={},bind:k=null,hair:P=null}={}){let{gl:o}=e,c=new Float32Array([0,0,0,0]),t=new Float32Array([1,1,1,0]),i=new Float32Array(2),r=new Float32Array(2),n=Array.from({length:R},()=>({parent:0,pivot:[0,0,0],shift:null,euler:null,axis:[0,1,0],angle:0,matrix:null})),f=new Float32Array(R*12),d=new Float32Array(R*4),A=new Float32Array(R*4),h=new Float64Array(R*12),z={place:c,scale:t,tilt:i,matrices:f,turns:d,joints:A},M=!0,F=new Float32Array(G*4),B=new Float32Array(G*4),D=new Float32Array(G*4),$=new Float32Array(3),O=new Float32Array(3),Q=0,Y=0,tt=!1,H=null;function ot(){let s=new Float64Array(9);h.fill(0),h[0]=1,h[5]=1,h[10]=1;for(let m=1;m<R;m++){let v=n[m];if(v.matrix)s.set(v.matrix);else if(v.euler){let[E,I,L]=v.euler,[q,T,C,_,J,U]=[Math.cos(E),Math.sin(E),Math.cos(I),Math.sin(I),Math.cos(L),Math.sin(L)];s.set([J*C,J*_*T-U*q,J*_*q+U*T,U*C,U*_*T+J*q,U*_*q-J*T,-_,C*T,C*q])}else{let[E,I,L]=v.axis,q=Math.cos(v.angle),T=Math.sin(v.angle),C=1-q;s.set([q+E*E*C,E*I*C-L*T,E*L*C+I*T,I*E*C+L*T,q+I*I*C,I*L*C-E*T,L*E*C-I*T,L*I*C+E*T,q+L*L*C])}let[b,S,W]=v.pivot,[K,j,N]=v.shift||[0,0,0],Z=[s[0],s[1],s[2],b+K-(s[0]*b+s[1]*S+s[2]*W),s[3],s[4],s[5],S+j-(s[3]*b+s[4]*S+s[5]*W),s[6],s[7],s[8],W+N-(s[6]*b+s[7]*S+s[8]*W)],X=v.parent*12,at=m*12;for(let E=0;E<3;E++){let I=h[X+E*4],L=h[X+E*4+1],q=h[X+E*4+2];for(let T=0;T<4;T++)h[at+E*4+T]=I*Z[T]+L*Z[4+T]+q*Z[8+T]+(T===3?h[X+E*4+3]:0)}}f.set(h),n.forEach(({pivot:m,arc:v=0},b)=>{ft(h,b*12,d,b*4),A.set(m,b*4),A[b*4+3]=v}),M=!1}return{place(s,m,v,b){c[0]=s,c[1]=m,c[2]=v,c[3]=b},scale(s,m,v){t[0]=s,t[1]=m,t[2]=v},tilt(s,m){i[0]=s,i[1]=m},shape(s,m){r[0]=s,r[1]=m},joint(s,m,v,b,S,W,K,j){n[s]={parent:0,pivot:[m,v,b],euler:null,axis:[S,W,K],angle:j,matrix:null},M=!0},angle(s,m){n[s].angle=m,M=!0},skeleton(s){s.forEach(([m,v,b,,S])=>{n[m]={parent:v,pivot:b,arc:S,euler:[0,0,0],axis:[0,1,0],angle:0,matrix:null}}),M=!0},pose(s,m,v=0,b=0){let S=n[s].euler;S[0]=m,S[1]=v,S[2]=b,n[s].matrix=null,M=!0},shift(s,m,v,b){let S=n[s];S.shift=S.shift||[0,0,0],S.shift[0]=m,S.shift[1]=v,S.shift[2]=b,M=!0},orient(s,m){let v=n[s];v.matrix=v.matrix||new Float64Array(9),v.matrix.set(m),M=!0},bone(s){return M&&ot(),h.subarray(s*12,s*12+12)},material(s,{color:m,roughness:v=.6,sheen:b=0,glow:S=0,metalness:W=0,translucency:K=0,detail:j=null}){let N=s*4;F[N]=m[0],F[N+1]=m[1],F[N+2]=m[2],F[N+3]=v,B[N]=b,B[N+1]=S,B[N+2]=W,B[N+3]=K,D.fill(0,N,N+4),j&&D.set(j,N)},setGlow(s,m){B[s*4+1]=m},flash(s,m=1,v=0,b=0){Q=s,$[0]=m,$[1]=v,$[2]=b},glow(s){Y=s},show(s){tt=!s},rim:O,gpu(){H={mesh:nt(o,a),program:lt(e,u,l,y,w)},P&&P.gpu()},draw(s){if(!H||tt||s==="reflection"&&!p||g&&s!=="color")return;let m=s==="shadow"?H.program.shadow:H.program.color,v=m.uniforms;M&&ot(),o.useProgram(m.program),ut(o,v,z),o.uniform2fv(v.uShape,r),s!=="shadow"&&(o.uniform4fv(v.uColor,F),o.uniform4fv(v.uSurface,B),o.uniform4fv(v.uDetail,D),o.uniform3fv(v.uTint,$),o.uniform1f(v.uFlash,Q),o.uniform1f(v.uGlow,Y),o.uniform3fv(v.uRim,O),k&&k()),x&&o.disable(o.CULL_FACE),g&&o.colorMask(!1,!1,!1,!1),et(o,H.mesh),g&&o.colorMask(!0,!0,!0,!0),x&&o.enable(o.CULL_FACE),P&&s!=="shadow"&&P.draw(s,{rig:z,tint:$,flash:Q,glow:Y,rim:O})}}}function ht(e,a=32,x=.6,g=!0){let p=[],u=[],l=[],y=e.length,w=[];for(let o=0;o<y-1;o++){let c=e[o+1][0]-e[o][0],t=e[o+1][1]-e[o][1],i=Math.hypot(c,t)||1;w.push([t/i,-c/i])}let k=(o,c,t,i)=>{let r=p.length/3;for(let n=0;n<=a;n++){let f=n/a*2*Math.PI,d=Math.cos(f),A=Math.sin(f);p.push(o*d,c,o*A),u.push(t*d,i,t*A)}return r},P=(o,c)=>{for(let t=0;t<a;t++)l.push(o+t,c+t,o+t+1,o+t+1,c+t,c+t+1)};for(let o=0;o<y-1;o++){let c=w[o],t=[o,o+1].map((n,f)=>{let d=w[f?o+1:o-1];if(!d)return c;let A=c[0]*d[0]+c[1]*d[1];if(Math.acos(Math.max(-1,Math.min(1,A)))>x)return c;let h=c[0]+d[0],z=c[1]+d[1],M=Math.hypot(h,z)||1;return[h/M,z/M]}),i=k(e[o][0],e[o][1],t[0][0],t[0][1]),r=k(e[o+1][0],e[o+1][1],t[1][0],t[1][1]);P(i,r)}return[[0,-1],[y-1,1]].forEach(([o,c])=>{let[t,i]=e[o];if(!g||t<=1e-6)return;let r=p.length/3;p.push(0,i,0),u.push(0,c,0);let n=k(t,i,0,c);for(let f=0;f<a;f++)c>0?l.push(r,n+f+1,n+f):l.push(r,n+f,n+f+1)}),V(p,u,l)}function yt(e){let a=[],x=[],g=[],p=[];e.forEach(([l,{at:y=[0,0,0],scale:w=1,turn:k=[0,0,0]}={},P=null])=>{let o=typeof w=="number"?[w,w,w]:w,c=vt(k),t=a.length/3,i=l.positions,r=l.normals;for(let n=0;n<i.length;n+=3){let f=i[n]*o[0],d=i[n+1]*o[1],A=i[n+2]*o[2];a.push(y[0]+c[0]*f+c[1]*d+c[2]*A,y[1]+c[3]*f+c[4]*d+c[5]*A,y[2]+c[6]*f+c[7]*d+c[8]*A);let h=r[n]/o[0],z=r[n+1]/o[1],M=r[n+2]/o[2],F=c[0]*h+c[1]*z+c[2]*M,B=c[3]*h+c[4]*z+c[5]*M,D=c[6]*h+c[7]*z+c[8]*M,$=Math.hypot(F,B,D)||1;x.push(F/$,B/$,D/$),P&&p.push(...P)}l.indices.forEach(n=>g.push(t+n))});let u=V(a,x,g);return u.extra=p.length?new Float32Array(p):null,u}function Mt(e,a,x=16){let g=[],p=[],u=[],l=e.length,y=t=>{let i=e[Math.max(0,t-1)],r=e[Math.min(l-1,t+1)],n=[r[0]-i[0],r[1]-i[1],r[2]-i[2]],f=Math.hypot(...n)||1;return n.map(d=>d/f)},w=(t,i)=>[t[1]*i[2]-t[2]*i[1],t[2]*i[0]-t[0]*i[2],t[0]*i[1]-t[1]*i[0]],k=t=>{let i=Math.hypot(...t)||1;return t.map(r=>r/i)},P=y(0),o=k(w(P,Math.abs(P[1])<.9?[0,1,0]:[1,0,0]));for(let t=0;t<l;t++){let i=y(t),r=w(P,i);if(Math.hypot(...r)>1e-6){let f=k(w(i,o));o=k(w(f,i))}P=i;let n=w(P,o);for(let f=0;f<=x;f++){let d=f/x*2*Math.PI,A=o[0]*Math.cos(d)+n[0]*Math.sin(d),h=o[1]*Math.cos(d)+n[1]*Math.sin(d),z=o[2]*Math.cos(d)+n[2]*Math.sin(d);g.push(e[t][0]+a[t]*A,e[t][1]+a[t]*h,e[t][2]+a[t]*z),p.push(A,h,z)}}for(let t=0;t<l-1;t++)for(let i=0;i<x;i++){let r=t*(x+1)+i,n=r+x+1;u.push(r,r+1,n,r+1,n+1,n)}return[[0,-1],[l-1,1]].forEach(([t,i])=>{let r=g.length/3,n=y(t).map(h=>h*i),f=k(w(n,Math.abs(n[1])<.9?[0,1,0]:[1,0,0])),d=w(n,f),A=5;for(let h=0;h<=A;h++){let z=h/A*(Math.PI/2);for(let M=0;M<=x;M++){let F=M/x*2*Math.PI,B=Math.cos(z),D=(f[0]*Math.cos(F)+d[0]*Math.sin(F))*B+n[0]*Math.sin(z),$=(f[1]*Math.cos(F)+d[1]*Math.sin(F))*B+n[1]*Math.sin(z),O=(f[2]*Math.cos(F)+d[2]*Math.sin(F))*B+n[2]*Math.sin(z);g.push(e[t][0]+a[t]*D,e[t][1]+a[t]*$,e[t][2]+a[t]*O),p.push(D,$,O)}}for(let h=0;h<A;h++)for(let z=0;z<x;z++){let M=r+h*(x+1)+z,F=M+x+1;u.push(M,M+1,F,M+1,F+1,F)}}),V(g,p,u)}function wt(e,a,x=32,g=12){let p=[];for(let u=0;u<=g;u++){let l=-Math.PI/2+u/g*2*Math.PI;p.push([e+a*Math.cos(l),a*Math.sin(l)])}return ht(p,x,3.2,!1)}function gt(e,a,x,g,p,u=12,l=10){let y=[[0,0,0]],w=[[0,1,0]],k=0,P=0;for(let r=1;r<=u;r++){let n=x*(r/u);k+=Math.cos(n)*e/u,P+=Math.sin(n)*e/u,y.push([0,k,P]),w.push([0,Math.cos(n),Math.sin(n)])}let o=(r,n)=>{let f=r/u,d=n/l*2-1,A=a*Math.sin(Math.PI*(.1+.9*f))*(1-.15*f),[,h,z]=w[r],M=-z,F=h,B=g*d*d*A+p*A*Math.sin(9*d+7*f)*f;return[d*A,y[r][1]+M*B,y[r][2]+F*B]},c=[],t=[],i=[];for(let r=0;r<=u;r++)for(let n=0;n<=l;n++){let f=o(r,n),d=o(Math.min(u,r+1),n).map((M,F)=>M-o(Math.max(0,r-1),n)[F]),A=o(r,Math.min(l,n+1)).map((M,F)=>M-o(r,Math.max(0,n-1))[F]),h=[d[1]*A[2]-d[2]*A[1],d[2]*A[0]-d[0]*A[2],d[0]*A[1]-d[1]*A[0]],z=Math.hypot(...h)||1;h=h.map(M=>M/z),h[2]<0&&(h=h.map(M=>-M)),c.push(...f),t.push(...h)}for(let r=0;r<u;r++)for(let n=0;n<l;n++){let f=r*(l+1)+n;i.push(f,f+l+1,f+1,f+1,f+l+1,f+l+2)}return{sheet:{positions:new Float32Array(c),normals:new Float32Array(t),indices:new Uint16Array(i),extra:null},spine:y}}function vt([e,a,x]){let[g,p,u,l,y,w]=[Math.cos(e),Math.sin(e),Math.cos(a),Math.sin(a),Math.cos(x),Math.sin(x)];return[y*u,y*l*p-w*g,y*l*g+w*p,w*u,w*l*p+y*g,w*l*g-y*p,-l,u*p,u*g]}function V(e,a,x){return{positions:new Float32Array(e),normals:new Float32Array(a),indices:e.length/3>65535?new Uint32Array(x):new Uint16Array(x),extra:null}}export{rt as a,ut as b,mt as c,ht as d,yt as e,Mt as f,wt as g,gt as h};
