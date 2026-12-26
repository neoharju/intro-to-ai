import{b as Ht}from"./chunk-4L22DROO.js";import{a as Mt}from"./chunk-U3QZWMOF.js";import{A as V,B as Fo,i as go,j as P,k as T,l as bo,m as $,n as ao,r as eo,s as no,t as Mo,u as Ot,v as bt}from"./chunk-6WURGTSP.js";var lo=["........","S......F","###..###","###B.###"],C=lo[0].length,rt=lo.length,Bt=lo.join(""),Ft=Bt.indexOf("S"),M=Bt.indexOf("F"),W=Bt.indexOf("B"),Pt=e=>Bt[e]==="#",D=3,Uo=.9,jo=40,Xo=1e-9,Yo=1e3,Zo=1e-6,ro=[[0,-1],[1,0],[0,1],[-1,0]],Y=(e,h)=>e*(D+1)+h;function Po(e,h,a,v){let c=h%C+ro[v][0],i=Math.floor(h/C)+ro[v][1],p=i*C+c;return(c<0||c>=C||i<0||i>=rt||Pt(p)||p===M&&!e.open)&&(p=h),p===M?{cell:p,timer:a,reward:e.finish,done:!0}:p===W&&h!==W&&a===0?{cell:p,timer:D,reward:e.bonus,done:!1}:{cell:p,timer:Math.max(0,a-1),reward:0,done:!1}}function Gt(e,h,a,v){return ro.map((c,i)=>{let p=Po(e,a,v,i);return p.done?p.reward:p.reward+Uo*h[Y(p.cell,p.timer)]})}function qt(e){let h=new Float64Array(C*rt*(D+1)),a=0,v=1/0;for(;v>=Xo&&a<Yo;){v=0,a+=1;for(let c=0;c<C*rt;c++)if(!(Pt(c)||c===M))for(let i=0;i<=D;i++){let p=Math.max(...Gt(e,h,c,i));v=Math.max(v,Math.abs(p-h[Y(c,i)])),h[Y(c,i)]=p}}return{values:h,sweeps:a}}function so(e,h,a,v){let c=Gt(e,h,a,v),i=Math.max(...c);return[0,1,2,3].map(p=>(D-v+p)%4).find(p=>c[p]>=i-Zo)}function To(e,h){let a=[{cell:Ft,timer:0,reward:0,done:!1}];for(;a.length<=jo&&!a[a.length-1].done;){let{cell:v,timer:c}=a[a.length-1];a.push(Po(e,v,c,so(e,h,v,c)))}return a}function Lo(e,h){let a={finish:e,bonus:h,open:!0},{values:v,sweeps:c}=qt(a),i=To(a,v),p=Y(Ft,0);return{path:i,sweeps:c,finished:i[i.length-1].done,value:v[p],race:qt({finish:e,bonus:0,open:!0}).values[p],loop:qt({finish:e,bonus:h,open:!1}).values[p],game:a,values:v}}function So(){let e={finish:1,bonus:0,open:!0};return To(e,qt(e).values).map(h=>h.cell)}var z=C*rt,ko=z*(D+1),Jo=5,K=.47,co=.05,st=.24,zo=.32,S=.1,St=.24,Eo=.22,Ro=.045,Qo=.255,ta=.305,lt=.92,Tt=.034,Z=.068,io=6,Io=.045,Co=14,oa=.8,x=e=>e%C-(C-1)/2,g=e=>Math.floor(e/C)-(rt-1)/2,vt=e=>Number.isInteger(e)?e.toFixed(1):String(e),$t=e=>`+${Number.isInteger(e)?e:e.toFixed(1)}`,aa=["bonus","lit in 1","lit in 2","lit in 3"],J=C/2+zo,Q=rt/2+zo,Lt=Array.from({length:z},(e,h)=>Pt(h)?1:h===Ft?2:h===M?3:h===W?4:0),Ma={target:[0,.15,0],points:[[-J,-st,-Q],[J,-st,-Q],[-J,-st,Q],[J,-st,Q],[-J,St,Q],[J,St,Q],[x(M)-.5,lt+.06,g(M)-.55],[x(M)-.5,lt+.06,g(M)+.55]],margin:.95,azimuth:-.16,elevation:1,minElevation:.2,sway:.08,period:30},ea=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 3) in vec4 aCell;
layout(location = 4) in vec4 aState;
out vec3 vWorld;
out vec3 vNormal;
out vec2 vLocal;
flat out vec4 vCell;
flat out vec4 vState;
void main() {

float y = aPosition.y > 0.0 ? aCell.z - ${vt(co)} + (aPosition.y - 1e-4) : ${vt(co-.04)} + (aPosition.y + 1e-4);
vec3 world = vec3(aCell.x + aPosition.x, y, aCell.y + aPosition.z);
vWorld = world;
vNormal = aNormal;
vLocal = aPosition.xz;
vCell = aCell;
vState = aState;
#ifdef SHADOW
gl_Position = uLightViewProj * vec4(world, 1.0);
#else
gl_Position = uViewProj * vec4(world, 1.0);
#endif
}
`,na=`
in vec3 vWorld;
in vec3 vNormal;
in vec2 vLocal;
flat in vec4 vCell;
flat in vec4 vState;
uniform vec3 uTrack;
uniform vec3 uWall;
uniform vec3 uFinish;
uniform vec3 uPaper;
uniform vec3 uLane;
uniform vec3 uHighlight;
uniform float uFinishGlow;
void main() {
vec3 n = normalize(vNormal);
vec3 v = normalize(uCamera.xyz - vWorld);
float onTop = smoothstep(0.55, 0.92, n.y);
int kind = int(vCell.w + 0.5);
vec2 l = vLocal;
float lift = clamp(vWorld.y / 0.2, 0.0, 1.0);
Material m;
m.albedo = uTrack;
m.roughness = 0.58;
m.metalness = 0.0;
m.emissive = vec3(0.0);
m.ao = mix(mix(0.5, 1.0, sqrt(lift)), 1.0, onTop);
if (kind == 1) {
m.albedo = uWall;
m.roughness = 0.8;
} else if (kind == 3) {


vec2 q = (l + ${vt(K)}) / ${vt(2*K/10)};
float square = step(q.x, 2.0) * step(0.5, mod(floor(q.x) + floor(q.y), 2.0));
vec2 w = fwidth(q);
float edge = smoothstep(0.0, max(w.x, w.y) * 1.5 + 1e-4, min(min(fract(q.x), 1.0 - fract(q.x)), min(fract(q.y), 1.0 - fract(q.y))));
m.albedo = mix(uFinish, uPaper, square * onTop * edge);
m.roughness = 0.42;
m.emissive = uFinish * uFinishGlow * (1.0 - square * onTop) * mix(0.3, 1.0, onTop);
}

if (kind != 1 && kind != 3) {
float dash = step(fract(vWorld.x * 2.4 + 0.3), 0.5);
float wide = fwidth(l.y) + 1e-4;
float stripe = (1.0 - smoothstep(0.026 - wide, 0.026 + wide, abs(l.y))) * dash * onTop;
float paint = l.x < 0.0 ? vState.y : vState.z;
m.albedo = mix(m.albedo, uLane, stripe * paint);
}

float edge = max(abs(l.x), abs(l.y));
m.emissive += uHighlight * vState.x * (smoothstep(${vt(K-.12)}, ${vt(K-.01)}, edge) * onTop + (1.0 - onTop) * 0.18);
writeColor(shade(m, vWorld, n, v, shadowAt(vWorld, n)), 1.0);
}
`,ra=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec4 aPart;
uniform vec4 uKart;
uniform float uSpin;
out vec3 vWorld;
out vec3 vNormal;
flat out float vPart;
void main() {
vec3 p = aPosition;
vec3 n = aNormal;

if (aPart.w > 0.5) {
float c = cos(uSpin);
float s = sin(uSpin);
vec2 q = p.yz - aPart.yz;
p.yz = aPart.yz + vec2(c * q.x - s * q.y, s * q.x + c * q.y);
n.yz = vec2(c * n.y - s * n.z, s * n.y + c * n.z);
}
float c = cos(uKart.w);
float s = sin(uKart.w);
vec3 world = uKart.xyz + vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
vWorld = world;
vNormal = vec3(c * n.x + s * n.z, n.y, -s * n.x + c * n.z);
vPart = aPart.x;
#ifdef SHADOW
gl_Position = uLightViewProj * vec4(world, 1.0);
#else
gl_Position = uViewProj * vec4(world, 1.0);
#endif
}
`,la=`
in vec3 vWorld;
in vec3 vNormal;
flat in float vPart;
uniform vec3 uPaint;
uniform vec3 uGlass;
uniform vec3 uTyre;
uniform vec3 uHub;
uniform vec3 uHead;
uniform vec3 uTail;
void main() {
vec3 n = normalize(vNormal);
vec3 v = normalize(uCamera.xyz - vWorld);
int part = int(vPart + 0.5);
Material m;
m.albedo = uPaint;
m.roughness = 0.28;
m.metalness = 0.0;
m.emissive = vec3(0.0);
m.ao = 1.0;
if (part == 1) {
m.albedo = uGlass;
m.roughness = 0.12;
} else if (part == 2) {
m.albedo = uTyre;
m.roughness = 0.9;
} else if (part == 3) {
m.albedo = uHub;
m.roughness = 0.3;
m.metalness = 0.8;
} else if (part == 4) {
m.albedo = vec3(1.0);
m.emissive = uHead;
} else if (part == 5) {
m.albedo = vec3(0.5, 0.05, 0.05);
m.emissive = uTail;
}
writeColor(shade(m, vWorld, n, v, shadowAt(vWorld, n)), 1.0);
}
`,sa=`
layout(location = 0) in vec4 aPoint;
out float vAlpha;
void main() {
vAlpha = aPoint.w;
gl_Position = uViewProj * vec4(aPoint.xyz, 1.0);
}
`,ia=`
in float vAlpha;
uniform vec4 uColor;
void main() {
writeColor(uColor.rgb, uColor.a * vAlpha);
}
`,ca=`
layout(location = 0) in vec3 aPosition;
uniform vec4 uCenter;
out vec2 vLocal;
void main() {
vLocal = aPosition.xz * uCenter.w;
gl_Position = uViewProj * vec4(uCenter.xyz + vec3(vLocal.x, 0.0, vLocal.y), 1.0);
}
`,ua=`
in vec2 vLocal;
uniform vec2 uRadii;
uniform vec2 uSegments;
uniform vec4 uColor;
uniform vec4 uDim;
void main() {
float r = length(vLocal);
float w = fwidth(r) + 1e-4;
float band = smoothstep(uRadii.x - w, uRadii.x + w, r) * (1.0 - smoothstep(uRadii.y - w, uRadii.y + w, r));
vec4 color = uColor;
if (uSegments.x > 0.5) {

float a = fract(0.25 - atan(-vLocal.y, vLocal.x) / 6.2831853) * uSegments.x;
float segment = floor(a);
float gap = 0.11 * uSegments.x / 3.0;
float within = fract(a);
float aa = fwidth(a) + 1e-4;
band *= smoothstep(gap - aa, gap + aa, within) * (1.0 - smoothstep(1.0 - gap - aa, 1.0 - gap + aa, within));
color = mix(uDim, uColor, clamp(uSegments.y - segment, 0.0, 1.0));
}
writeColor(color.rgb, color.a * band);
}
`;function fa(e){let h=[],a=[],v=[];for(let i=0;i<=e;i++){let p=i/e*2*Math.PI,w=Math.cos(p),b=Math.sin(p);h.push(w,0,b,w,1,b),a.push(w,0,b,w,0,b)}for(let i=0;i<e;i++){let p=2*i;v.push(p,p+1,p+2,p+2,p+1,p+3)}let c=h.length/3;h.push(0,1,0),a.push(0,1,0);for(let i=0;i<=e;i++){let p=i/e*2*Math.PI;h.push(Math.cos(p),1,Math.sin(p)),a.push(0,1,0)}for(let i=0;i<e;i++)v.push(c,c+2+i,c+1+i);return{positions:new Float32Array(h),normals:new Float32Array(a),indices:new Uint16Array(v),extra:null}}function ha(){let e=[],h=[],a=[],v=[];function c(w,b,U,it,tt,k=null,y=0){let wt=e.length/3,_=w.positions,H=w.normals;for(let d=0;d<_.length;d+=3)y?(e.push(b+_[d+2]*y,U+_[d+1]*Z,it+_[d]*Z),h.push(H[d+2]*Math.sign(y),H[d+1],H[d])):(e.push(b+_[d],U+_[d+1],it+_[d+2]),h.push(H[d],H[d+1],H[d+2])),v.push(tt,k?k[0]:0,k?k[1]:0,k?1:0);for(let d=0;d<w.indices.length;d+=3){let[E,n,j]=[w.indices[d],w.indices[d+1],w.indices[d+2]];a.push(wt+E,wt+(y>0?j:n),wt+(y>0?n:j))}}c(V(.15,.045,.27,.04,3),0,.105,0,0),c(V(.1,.05,.1,.045,3),0,.17,-.05,1),c(V(.165,.011,.04,.01,2),0,.235,-.235,0),[-.09,.09].forEach(w=>c(V(.012,.035,.012,.008,1),w,.19,-.235,0)),[-.095,.095].forEach(w=>{c(V(.035,.016,.01,.008,1),w,.115,.27,4),c(V(.035,.014,.01,.008,1),w,.115,-.27,5)});let i=ma(18),p=pa(18);return[[-1,.165],[1,.165],[-1,-.165],[1,-.165]].forEach(([w,b])=>{let U=w*.165;c(i,U,Z,b,2,[Z,b],.05),c(p,U+w*.025,Z,b,3,[Z,b],w*.001),c(p,U-w*.025,Z,b,2,[Z,b],-w*.001)}),{positions:new Float32Array(e),normals:new Float32Array(h),indices:new Uint16Array(a),extra:new Float32Array(v)}}function ma(e){let h=[],a=[],v=[];for(let c=0;c<=e;c++){let i=c/e*2*Math.PI;h.push(Math.cos(i),Math.sin(i),-.5,Math.cos(i),Math.sin(i),.5),a.push(Math.cos(i),Math.sin(i),0,Math.cos(i),Math.sin(i),0)}for(let c=0;c<e;c++){let i=2*c;v.push(i,i+2,i+1,i+1,i+2,i+3)}return{positions:h,normals:a,indices:v}}function pa(e){let h=[0,0,0],a=[0,0,1],v=[];for(let c=0;c<=e;c++){let i=c/e*2*Math.PI;h.push(Math.cos(i)*.82,Math.sin(i)*.82,0),a.push(0,0,1)}for(let c=0;c<e;c++)v.push(0,c+1,c+2);return{positions:h,normals:a,indices:v}}function No(e,h,a){let v=T(e,[0,0,0]);return Ht(bo(v[0],v[1],v[2])>.25?"#0f172a":"#ffffff",h).forEach((c,i)=>{a[i]=c}),a}function da(e,h){let{gl:a}=e,v=So(),c=new Int8Array(z).fill(-1),i=new Float32Array(z*8),p=new Float32Array(z),w=new Float32Array(z),b=new Float32Array(z),U=new Float64Array(ko*4),it=new Int8Array(ko),tt=new Float32Array((io*41+2)*2*4),k=new Float32Array(4),y=new Float32Array(4),wt=new Float32Array(4),_=new Float32Array(3),H=new Float32Array(3),d={x:0,z:0,yaw:Math.PI/2,spin:0},E=[{t:1,cell:W},{t:1,cell:W}],n={track:new Float32Array(3),wall:new Float32Array(3),finish:new Float32Array(3),paper:new Float32Array(3),lane:new Float32Array(3),highlight:new Float32Array(3),plinth:new Float32Array(3),pad:new Float32Array(3),paint:new Float32Array(3),glass:new Float32Array(3),tyre:new Float32Array(3),hub:new Float32Array(3),head:new Float32Array(3),tail:new Float32Array(3),post:new Float32Array(3),checkerInk:new Float32Array(3),checkerPaper:new Float32Array(3),bead:new Float32Array(3),trail:new Float32Array(4),ringLit:new Float32Array(4),ringDim:new Float32Array(4),bonusBurst:new Float32Array(3),finishBurst:new Float32Array(3),padLight:new Float32Array(3),finishLight:new Float32Array(3),headLight:new Float32Array(3),value:new Float32Array(3),name:new Float32Array(3),onFinish:new Float32Array(3),onPad:new Float32Array(3),pop:new Float32Array(3),surface:new Float32Array(3),line:new Float32Array(3),cardInk:new Float32Array(3),muted:new Float32Array(3),accent:new Float32Array(3)},j={world:!0,right:new Float32Array(3),up:new Float32Array(3),halo:new Float32Array(4),haloWidth:0},yt={world:!1,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:.2},At={world:!1,pixels:!0,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:0},kt=Mt(e,V(J,st/2,Q,.15,4),1),ct=Mt(e,V(1,1,1,.3,2),32),Et=Mt(e,fa(40),1),Rt=Mt(e,Fo(1,14,8),Co*2+2),ot=e.text.batch(260),Vt=e.text.batch(16),et=e.text.batch(160),ut=h.finish,ft=h.bonus,Kt=$t(ut),Ut=$t(ft),jt=h.epoch,O=null,N=0,F=0,Xt=-1,q=!1,I=!0,It=!0,Yt=!1,Ct=0,Zt=-1,xt=-1,Nt=h.focused,zt=-1,uo=-1,fo="",Jt="",R=null;v.forEach((t,o)=>{c[t]=o}),e.floor.height=-st,e.floor.footprint=[0,0,J,Q],e.floor.contact=.45,e.floor.reach=.32,e.floor.pool=4.2,e.floor.shadowReach=1.4,e.bounds.center=[0,.3,0],e.bounds.radius=Math.hypot(J,Q)+.5,e.lightCount=3;function ho(t){O=Lo(ut,ft),N=O.path.length-1;for(let o=0;o<z;o++)for(let l=0;l<=D;l++){let r=Y(o,l);if(Pt(o)||o===M){it[r]=-1;continue}Gt(O.game,O.values,o,l).forEach((f,u)=>{U[4*r+u]=f}),it[r]=so(O.game,O.values,o,l)}q=!1,F=t?N:0,E.forEach(o=>{o.t=1}),Xt=-1,I=!0}function mo(t){q=t,q&&F>=N&&(F=0),q&&e.still&&(F=N,q=!1,e.send({type:"running",running:!1}))}let B=()=>Math.min(N,Math.floor(F+1e-9)),Qt=t=>O.path[t].timer,X=t=>O.path[Math.max(0,Math.min(N,t))].cell;function _t(t,o){let l=X(t),r=X(t-1),f=X(t+1);return l===r||l===f?0:o?(g(f)-g(r))/2:(x(f)-x(r))/2}function to(t,o){let l=Math.max(0,Math.min(N-1,Math.floor(t))),r=Math.max(0,Math.min(1,t-l)),f=X(l),u=X(l+1),s=r*r,m=s*r,A=2*m-3*s+1,L=m-2*s+r,at=-2*m+3*s,ht=m-s,nt=6*s-6*r,mt=3*s-4*r+1,pt=-6*s+6*r,dt=3*s-2*r,gt=_t(l,0),Wt=_t(l,1),Dt=_t(l+1,0),G=_t(l+1,1);return o[0]=A*x(f)+L*gt+at*x(u)+ht*Dt,o[1]=A*g(f)+L*Wt+at*g(u)+ht*G,o[2]=nt*x(f)+mt*gt+pt*x(u)+dt*Dt,o[3]=nt*g(f)+mt*Wt+pt*g(u)+dt*G,o}function po(){to(F,k);let t=Math.hypot(k[0]-d.x,k[1]-d.z);Math.hypot(k[2],k[3])>.001&&(d.yaw=Math.atan2(k[2],k[3])),d.spin=(d.spin+t/Z)%(2*Math.PI),d.x=k[0],d.z=k[1]}function _o(){let t=Math.floor(F*io),o=0,l=0;for(let r=0;r<=t+1;r++){let f=r<=t?r/io:F;to(f,y);let u=Math.hypot(y[2],y[3]);if(u<1e-4&&r>0)continue;let s=u<1e-4?1:y[2]/u,m=u<1e-4?0:y[3]/u,A=.35+.65*(f/Math.max(F,.001));for(let L=-1;L<=1;L+=2)tt[o]=y[0]-m*Io*L,tt[o+1]=S+.006,tt[o+2]=y[1]+s*Io*L,tt[o+3]=A,o+=4;l+=1}Ct=F>0?l:0}function Wo(){let t=B(),o=e.dark?2.2:.25,l=0,r=t;for(let s=t+1;s<=N&&s<=t+Co;s++){r=s;let m=!1;for(let A=t;A<s;A++)m=m||X(A)===X(s);if(m)break}let f=d.x,u=d.z;for(let s=Math.floor(F*2+1)/2;s<=r+1e-6;s+=.5)to(s,y),Math.hypot(y[0]-d.x,y[1]-d.z)>.3&&Math.hypot(y[0]-f,y[1]-u)>.2&&(Rt.set(l,y[0],S+.05,y[1],0,.045,.045,.045,o,n.bead[0],n.bead[1],n.bead[2],.3),l+=1,f=y[0],u=y[1]);Rt.count=l}function Do(){let t=B(),o=v.length;for(let l=1;l<=t;l++)if(c[X(l)]<0){o=c[X(l-1)];break}for(let l=0;l<z;l++){let r=c[l];b[l]=r<0||l===M?0:r<=o?1:.1}}function Ho(t){let o=e.still,l=!1;for(let r=0;r<z;r++){let f=8*r,u=Lt[r],s=r===xt||r===Nt||r===zt?1:0;p[r]=o?s:ao(p[r],s,14,t),w[r]=o?b[r]:ao(w[r],b[r],6,t),l=l||Math.abs(p[r]-s)>.001||Math.abs(w[r]-b[r])>.001,i[f]=x(r),i[f+1]=g(r),i[f+2]=u===1?St:S,i[f+3]=u,i[f+4]=p[r],i[f+5]=r===Ft?0:w[r],i[f+6]=w[r]}return It=!0,l}function Oo(){let t=x(M)-.5,o=g(M),[l,r,f]=n.post,u=0;[-1,1].forEach(s=>{ct.set(u++,t,(S+lt)/2,o+s*.52,0,Tt,(lt-S)/2,Tt,0,l,r,f,.4)}),ct.set(u++,t,lt,o,0,Tt*1.4,Tt*1.4,.56,0,l,r,f,.4);for(let s=0;s<2;s++)for(let m=0;m<12;m++){let L=(m+s)%2===0?n.checkerInk:n.checkerPaper;ct.set(u++,t-Tt*1.4-.006,lt-.11-s*.085,o-.4675+m*.085,0,.006,.0425,.0425,0,L[0],L[1],L[2],.5)}ct.count=u}function oo(){let t=B(),o=Qt(t);return o?Math.min(1,(D-o+(t<N?F-t:0))/D):1}function qo(){let t=oo(),o=t>=1,l=e.dark?o?2.4:t*.25:o?.35:0,r=o?1:.32+.2*t;Et.set(0,x(W),S,g(W),0,Eo,Ro,Eo,l,n.pad[0]*r,n.pad[1]*r,n.pad[2]*r,.35),Et.count=1}function Bo(){let t=j.up,o=Qt(B());ot.clear();for(let l=0;l<z;l++){let r=Lt[l],f=x(l),u=g(l),s=S+.004;r!==1&&(r===3?(ot.text(Kt,f+.09+t[0]*.1,s,u+t[2]*.1,.27,n.onFinish,.5,-.36,1),ot.text("finish",f+.09-t[0]*.25,s,u-t[2]*.25,.15,n.onFinish,.5,-.36,1)):r===4?(ot.text(Ut,f,S+Ro+.004,u,.2,o?n.value:n.onPad,.5,-.36,1),ot.text(aa[o],f-t[0]*.385,s,u-t[2]*.385,.13,n.name,.5,-.36,1)):(ot.number(O.values[Y(l,o)],2,f+t[0]*.27,s,u+t[2]*.27,.18,n.value,.5,-.36,.85),r===2&&ot.text("start",f-t[0]*.3,s,u-t[2]*.3,.16,n.name,.5,-.36,1)))}}function Go(){Vt.clear();for(let t=0;t<E.length;t++){let o=E[t];if(o.t<1){let l=(o.cell===M?lt+.1:S+.6)+o.t*.45;Vt.text(o.cell===M?Kt:Ut,x(o.cell)-(o.cell===M?.5:0),l,g(o.cell),15*e.ratio,n.pop,.5,-.36,1-o.t*o.t)}}}function vo(t){let o=O.path[t];if(!o.reward||e.still)return;let l=E[0].t>=1?E[0]:E[1];l.t=0,l.cell=o.cell}function $o(t,o){let l=Lt[t];return l===1?"Wall":l===3?`Finish: +${ut}, the race is over`:l===4?`Bonus: +${ft} when lit (${o?`lit in ${o}`:"lit now"})`:`${l===2?"Start":`Row ${Math.floor(t/C)+1}, column ${t%C+1}`}: V = ${O.values[Y(t,o)].toFixed(2)}`}function Vo(t,o){let l=Nt>=0?Nt:xt>=0?xt:zt,r=Qt(B());if(et.clear(),l<0)return;let f=`${l} ${r} ${ut} ${ft}`;f!==fo&&(fo=f,uo=l,Jt=$o(l,r));let u=Lt[uo],s=go(wt,e.camera.viewProj,x(l),u===1?St:S+.2,g(l));if(s[3]<=0)return;let m=e.ratio,A=11*m,L=13*m,at=9*m,ht=u!==1&&u!==3,nt=Math.max(et.width(Jt)*A,ht?168*m:0)+2*at,mt=(ht?80:16)*m+2*at,pt=Math.max(6*m,Math.min(t-nt-6*m,(s[0]*.5+.5)*t-nt/2)),dt=Math.max(6*m,Math.min(o-mt-6*m,(s[1]*.5+.5)*o+16*m));if(et.panel(pt,dt,0,0,0,nt,mt,8*m,n.surface,.95,!0),et.text(Jt,pt+at,dt+mt-at-A*.8,0,A,n.muted,0,-.1,1),!ht)return;let gt=Y(l,r),Wt=pt+nt/2,Dt=dt+at+31*m;for(let G=0;G<4;G++){let Ao=Wt+[0,24,0,-48][G]*m,xo=Dt+[21,0,-21,0][G]*m;et.text(["\u2191","\u2192","\u2193","\u2190"][G],Ao-8*m,xo,0,L,n.muted,1,-.36,1),et.number(U[4*gt+G],2,Ao-5*m,xo,0,L,it[gt]===G?n.accent:n.cardInk,0,-.36,1)}}function wo(){let t=e.colors,o=e.dark,l=e.studio.exposure,r=new Float32Array(3);P(t.primarySoft,n.track),P(t.wall,n.wall),P(t.aqua,n.finish),P(t.surface,n.paper),P(o?"#cbd5e1":t.faint,n.lane),P(o?t.surface:t.grid,n.plinth),P(t.yellow,n.pad),P(t.blue,n.paint),P(o?"#0b1220":"#1e293b",n.glass),P("#1a1d24",n.tyre),P("#cbd5e1",n.hub),$(n.head,T("#fff6dd",r),o?4:.6),$(n.tail,T(t.red,r),o?2.5:.5),P(o?"#e2e8f0":"#475569",n.post),P("#0f172a",n.checkerInk),P("#f8fafc",n.checkerPaper),P(t.orange,n.bead),P(t.blue,n.trail),n.trail[3]=o?.55:.4,$(n.ringLit,T(t.yellow,r),o?3.2:.9),n.ringLit[3]=1,P(o?"#33415c":"#cbd5e1",n.ringDim),n.ringDim[3]=.9,$(n.bonusBurst,T(t.yellow,r),o?6:1.2),$(n.finishBurst,T(t.aqua,r),o?6:1.2),$(n.padLight,T(t.yellow,r),o?2.4:.3),$(n.finishLight,T(t.aqua,r),o?1.6:.2),$(n.headLight,T("#fff6dd",r),o?1.3:0),$(n.highlight,T(o?t.yellow:t.violet,r),o?3:1.4),Ht(t.text,l).forEach((f,u)=>{n.value[u]=f}),Ht(t.muted,l).forEach((f,u)=>{n.name[u]=f}),No(t.aqua,l,n.onFinish),No(t.yellow,l,n.onPad),T(t.ink,n.pop),T(t.surface2,yt.halo),yt.halo[3]=.9,kt.set(0,0,-st/2,0,0,1,1,1,0,n.plinth[0],n.plinth[1],n.plinth[2],.62),kt.count=1,T(t.surface,n.surface),T(t.axis,n.line),T(t.ink,n.cardInk),T(t.muted,n.muted),T(t.blue,n.accent),At.halo.set(n.line),At.halo[3]=1,Oo(),I=!0}function yo(t,o){let l=-1,r=1/0;for(let f=0;f<z;f++){_[0]=x(f)-K,_[1]=0,_[2]=g(f)-K,H[0]=x(f)+K,H[1]=Lt[f]===1?St:S,H[2]=g(f)+K;let u=0,s=1/0;for(let m=0;m<3;m++){let A=(_[m]-t[m])/o[m],L=(H[m]-t[m])/o[m];u=Math.max(u,Math.min(A,L)),s=Math.min(s,Math.max(A,L))}u<=s&&u<r&&(r=u,l=f)}return l}function Ko(){let t=B();t!==Xt&&(Xt=t,e.send({type:"progress",step:t,epoch:jt}))}return ho(!1),F=Math.min(N,h.step),mo(h.running),po(),wo(),{drawsFloor:!0,gpu(){let t=eo(a,a.ARRAY_BUFFER,i.byteLength,a.DYNAMIC_DRAW),o=eo(a,a.ARRAY_BUFFER,tt.byteLength,a.DYNAMIC_DRAW);R={tileBuffer:t,tiles:Ot(a,V(K,0,K,co,4,!0),{buffer:t,stride:32,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16}]}),tile:e.program({vertex:ea,fragment:na,shadow:!0}),kart:Ot(a,ha()),kartProgram:e.program({vertex:ra,fragment:la,shadow:!0}),trailBuffer:o,trail:Mo(a,[{buffer:o,location:0,size:4}]),trailProgram:e.program({vertex:sa,fragment:ia}),ring:Ot(a,{positions:new Float32Array([-1,0,-1,1,0,-1,-1,0,1,1,0,1]),normals:new Float32Array([0,1,0,0,1,0,0,1,0,0,1,0]),indices:new Uint16Array([0,2,1,1,2,3])}),ringProgram:e.program({vertex:ca,fragment:ua})},[kt,ct,Et,Rt].forEach(l=>l.gpu()),It=!0,I=!0,Zt=-1},theme:wo,motion(){I=!0},message(t){switch(t.type){case"points":ut=t.finish,ft=t.bonus,Kt=$t(ut),Ut=$t(ft),jt=t.epoch,ho(t.at==="end");break;case"run":mo(t.running);break;case"step":{let o=Math.min(N,B()+1);q=!1,o>B()&&vo(o),F=o;break}case"reset":q=!1,jt=t.epoch,F=0,E.forEach(o=>{o.t=1});break;case"focus":Nt=t.cell;break;default:}I=!0},hover(t,o){let l=t?yo(t,o):-1;l!==xt&&(xt=l,I=!0)},tap(t,o){let l=yo(t,o);zt=l===zt?-1:l,I=!0},update(t){let o=!1;if(q){let s=B();F=Math.min(N,F+t*Jo);for(let m=s+1;m<=B();m++)vo(m);F>=N&&(q=!1,e.send({type:"running",running:!1})),I=!0}for(let s=0;s<E.length;s++)E[s].t<1&&(E[s].t=Math.min(1,E[s].t+t/oa),o=!0);let l=(Math.round(e.camera.azimuth/(Math.PI/2))%4+4)%4;if(l!==Zt){let s=l*(Math.PI/2);Zt=l,j.right[0]=Math.cos(s),j.right[2]=-Math.sin(s),j.up[0]=-Math.sin(s),j.up[2]=-Math.cos(s),I=!0}I&&(Do(),po(),qo(),Wo(),_o(),Bo(),e.shadowsMoved()),(I||Yt)&&(Yt=Ho(t)),(o||I)&&Go(),o=o||Yt;let r=oo(),f=Math.sin(d.yaw),u=Math.cos(d.yaw);return e.light(0,x(W),S+.45,g(W),2.4,n.padLight[0]*r*r,n.padLight[1]*r*r,n.padLight[2]*r*r),e.light(1,x(M),S+.5,g(M),2.2,n.finishLight[0],n.finishLight[1],n.finishLight[2]),e.light(2,d.x+f*.55,S+.22,d.z+u*.55,1.4,n.headLight[0],n.headLight[1],n.headLight[2]),Ko(),I=!1,q||o},draw(t){if(!R)return;let o=t==="shadow",l=o?R.tile.shadow:R.tile.color,r=o?R.kartProgram.shadow:R.kartProgram.color;if(It&&(no(a,R.tileBuffer,i),It=!1),a.useProgram(l.program),!o){let s=l.uniforms;a.uniform3fv(s.uTrack,n.track),a.uniform3fv(s.uWall,n.wall),a.uniform3fv(s.uFinish,n.finish),a.uniform3fv(s.uPaper,n.paper),a.uniform3fv(s.uLane,n.lane),a.uniform3fv(s.uHighlight,n.highlight),a.uniform1f(s.uFinishGlow,e.dark?.5:.04)}if(bt(a,R.tiles,z),a.useProgram(r.program),a.uniform4f(r.uniforms.uKart,d.x,S,d.z,d.yaw),a.uniform1f(r.uniforms.uSpin,d.spin),!o){let s=r.uniforms;a.uniform3fv(s.uPaint,n.paint),a.uniform3fv(s.uGlass,n.glass),a.uniform3fv(s.uTyre,n.tyre),a.uniform3fv(s.uHub,n.hub),a.uniform3fv(s.uHead,n.head),a.uniform3fv(s.uTail,n.tail)}if(bt(a,R.kart),kt.draw(t),ct.draw(t),Et.draw(t),Rt.draw(t),o)return;if(e.drawFloor(),ot.draw(j),a.enable(a.BLEND),a.blendFunc(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA),a.depthMask(!1),Ct>1){let s=R.trailProgram.color;no(a,R.trailBuffer,tt,Ct*8),a.useProgram(s.program),a.uniform4fv(s.uniforms.uColor,n.trail),a.bindVertexArray(R.trail),a.drawArrays(a.TRIANGLE_STRIP,0,Ct*2)}let f=R.ringProgram.color,u=f.uniforms;a.useProgram(f.program),a.uniform4f(u.uCenter,x(W),S+.004,g(W),1),a.uniform2f(u.uRadii,Qo,ta),a.uniform2f(u.uSegments,D,oo()*D),a.uniform4fv(u.uColor,n.ringLit),a.uniform4fv(u.uDim,n.ringDim),bt(a,R.ring),a.disable(a.DEPTH_TEST);for(let s=0;s<E.length;s++){let m=E[s];if(m.t<1){let A=m.cell===M?n.finishBurst:n.bonusBurst;a.uniform4f(u.uCenter,x(m.cell),S+.01,g(m.cell),.32+m.t*.3),a.uniform2f(u.uRadii,.82,1),a.uniform2f(u.uSegments,0,0),a.uniform4f(u.uColor,A[0],A[1],A[2],1-m.t),bt(a,R.ring)}}a.enable(a.DEPTH_TEST),a.depthMask(!0),a.disable(a.BLEND)},overlay(t,o){yt.screenWidth=t,yt.screenHeight=o,Vt.draw(yt),Vo(t,o),At.screenWidth=t,At.screenHeight=o,et.draw(At)},resize(){I=!0}}}export{Ma as camera,da as default};
