import{b as Ht}from"./chunk-ZF5KWJOX.js";import{a as Mt}from"./chunk-XIOW4H6Y.js";import{i as xo,j as M,k as P,l as rt,m as eo,q as no,r as bo,s as Ot,t as Ft,x as $,y as go}from"./chunk-SMGDX6LF.js";var lo=["........","S......F","###..###","###B.###"],C=lo[0].length,lt=lo.length,Gt=lo.join(""),Pt=Gt.indexOf("S"),F=Gt.indexOf("F"),W=Gt.indexOf("B"),Rt=e=>Gt[e]==="#",D=3,Vo=.9,Uo=40,Ko=1e-9,jo=1e3,Yo=1e-6,ro=[[0,-1],[1,0],[0,1],[-1,0]],Y=(e,u)=>e*(D+1)+u;function Fo(e,u,a,v){let c=u%C+ro[v][0],s=Math.floor(u/C)+ro[v][1],d=s*C+c;return(c<0||c>=C||s<0||s>=lt||Rt(d)||d===F&&!e.open)&&(d=u),d===F?{cell:d,timer:a,reward:e.finish,done:!0}:d===W&&u!==W&&a===0?{cell:d,timer:D,reward:e.bonus,done:!1}:{cell:d,timer:Math.max(0,a-1),reward:0,done:!1}}function $t(e,u,a,v){return ro.map((c,s)=>{let d=Fo(e,a,v,s);return d.done?d.reward:d.reward+Vo*u[Y(d.cell,d.timer)]})}function qt(e){let u=new Float64Array(C*lt*(D+1)),a=0,v=1/0;for(;v>=Ko&&a<jo;){v=0,a+=1;for(let c=0;c<C*lt;c++)if(!(Rt(c)||c===F))for(let s=0;s<=D;s++){let d=Math.max(...$t(e,u,c,s));v=Math.max(v,Math.abs(d-u[Y(c,s)])),u[Y(c,s)]=d}}return{values:u,sweeps:a}}function io(e,u,a,v){let c=$t(e,u,a,v),s=Math.max(...c);return[0,1,2,3].map(d=>(D-v+d)%4).find(d=>c[d]>=s-Yo)}function Mo(e,u){let a=[{cell:Pt,timer:0,reward:0,done:!1}];for(;a.length<=Uo&&!a[a.length-1].done;){let{cell:v,timer:c}=a[a.length-1];a.push(Fo(e,v,c,io(e,u,v,c)))}return a}function Po(e,u){let a={finish:e,bonus:u,open:!0},{values:v,sweeps:c}=qt(a),s=Mo(a,v),d=Y(Pt,0);return{path:s,sweeps:c,finished:s[s.length-1].done,value:v[d],race:qt({finish:e,bonus:0,open:!0}).values[d],loop:qt({finish:e,bonus:u,open:!1}).values[d],game:a,values:v}}function Ro(){let e={finish:1,bonus:0,open:!0};return Mo(e,qt(e).values).map(u=>u.cell)}var _=C*lt,To=_*(D+1),Xo=5,V=.47,co=.05,st=.24,Co=.32,L=.1,St=.24,Lo=.22,So=.045,Zo=.255,Jo=.305,it=.92,Tt=.034,Z=.068,so=6,ko=.045,Eo=14,Qo=.8,x=e=>e%C-(C-1)/2,b=e=>Math.floor(e/C)-(lt-1)/2,wt=e=>Number.isInteger(e)?e.toFixed(1):String(e),Vt=e=>`+${Number.isInteger(e)?e:e.toFixed(1)}`,ta=["bonus","lit in 1","lit in 2","lit in 3"],J=C/2+Co,Q=lt/2+Co,Lt=Array.from({length:_},(e,u)=>Rt(u)?1:u===Pt?2:u===F?3:u===W?4:0),ga={target:[0,.15,0],points:[[-J,-st,-Q],[J,-st,-Q],[-J,-st,Q],[J,-st,Q],[-J,St,Q],[J,St,Q],[x(F)-.5,it+.06,b(F)-.55],[x(F)-.5,it+.06,b(F)+.55]],margin:.95,azimuth:-.16,elevation:1,minElevation:.2,sway:.08,period:30},oa=`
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

float y = aPosition.y > 0.0 ? aCell.z - ${wt(co)} + (aPosition.y - 1e-4) : ${wt(co-.04)} + (aPosition.y + 1e-4);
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
`,aa=`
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


vec2 q = (l + ${wt(V)}) / ${wt(2*V/10)};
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
m.emissive += uHighlight * vState.x * (smoothstep(${wt(V-.12)}, ${wt(V-.01)}, edge) * onTop + (1.0 - onTop) * 0.18);
writeColor(shade(m, vWorld, n, v, shadowAt(vWorld, n)), 1.0);
}
`,ea=`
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
`,na=`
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
`,ra=`
layout(location = 0) in vec4 aPoint;
out float vAlpha;
void main() {
vAlpha = aPoint.w;
gl_Position = uViewProj * vec4(aPoint.xyz, 1.0);
}
`,la=`
in float vAlpha;
uniform vec4 uColor;
void main() {
writeColor(uColor.rgb, uColor.a * vAlpha);
}
`,ia=`
layout(location = 0) in vec3 aPosition;
uniform vec4 uCenter;
out vec2 vLocal;
void main() {
vLocal = aPosition.xz * uCenter.w;
gl_Position = uViewProj * vec4(uCenter.xyz + vec3(vLocal.x, 0.0, vLocal.y), 1.0);
}
`,sa=`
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
`;function ca(e){let u=[],a=[],v=[];for(let s=0;s<=e;s++){let d=s/e*2*Math.PI,w=Math.cos(d),g=Math.sin(d);u.push(w,0,g,w,1,g),a.push(w,0,g,w,0,g)}for(let s=0;s<e;s++){let d=2*s;v.push(d,d+1,d+2,d+2,d+1,d+3)}let c=u.length/3;u.push(0,1,0),a.push(0,1,0);for(let s=0;s<=e;s++){let d=s/e*2*Math.PI;u.push(Math.cos(d),1,Math.sin(d)),a.push(0,1,0)}for(let s=0;s<e;s++)v.push(c,c+2+s,c+1+s);return{positions:new Float32Array(u),normals:new Float32Array(a),indices:new Uint16Array(v),extra:null}}function ua(){let e=[],u=[],a=[],v=[];function c(w,g,U,ct,tt,S=null,y=0){let yt=e.length/3,N=w.positions,B=w.normals;for(let p=0;p<N.length;p+=3)y?(e.push(g+N[p+2]*y,U+N[p+1]*Z,ct+N[p]*Z),u.push(B[p+2]*Math.sign(y),B[p+1],B[p])):(e.push(g+N[p],U+N[p+1],ct+N[p+2]),u.push(B[p],B[p+1],B[p+2])),v.push(tt,S?S[0]:0,S?S[1]:0,S?1:0);for(let p=0;p<w.indices.length;p+=3){let[k,n,K]=[w.indices[p],w.indices[p+1],w.indices[p+2]];a.push(yt+k,yt+(y>0?K:n),yt+(y>0?n:K))}}c($(.15,.045,.27,.04,3),0,.105,0,0),c($(.1,.05,.1,.045,3),0,.17,-.05,1),c($(.165,.011,.04,.01,2),0,.235,-.235,0),[-.09,.09].forEach(w=>c($(.012,.035,.012,.008,1),w,.19,-.235,0)),[-.095,.095].forEach(w=>{c($(.035,.016,.01,.008,1),w,.115,.27,4),c($(.035,.014,.01,.008,1),w,.115,-.27,5)});let s=fa(18),d=ha(18);return[[-1,.165],[1,.165],[-1,-.165],[1,-.165]].forEach(([w,g])=>{let U=w*.165;c(s,U,Z,g,2,[Z,g],.05),c(d,U+w*.025,Z,g,3,[Z,g],w*.001),c(d,U-w*.025,Z,g,2,[Z,g],-w*.001)}),{positions:new Float32Array(e),normals:new Float32Array(u),indices:new Uint16Array(a),extra:new Float32Array(v)}}function fa(e){let u=[],a=[],v=[];for(let c=0;c<=e;c++){let s=c/e*2*Math.PI;u.push(Math.cos(s),Math.sin(s),-.5,Math.cos(s),Math.sin(s),.5),a.push(Math.cos(s),Math.sin(s),0,Math.cos(s),Math.sin(s),0)}for(let c=0;c<e;c++){let s=2*c;v.push(s,s+2,s+1,s+1,s+2,s+3)}return{positions:u,normals:a,indices:v}}function ha(e){let u=[0,0,0],a=[0,0,1],v=[];for(let c=0;c<=e;c++){let s=c/e*2*Math.PI;u.push(Math.cos(s)*.82,Math.sin(s)*.82,0),a.push(0,0,1)}for(let c=0;c<e;c++)v.push(0,c+1,c+2);return{positions:u,normals:a,indices:v}}function ma(e,u,a){return .2126*rt(e)+.7152*rt(u)+.0722*rt(a)}function X(e,u,a){return e[0]=rt(u[0])*a,e[1]=rt(u[1])*a,e[2]=rt(u[2])*a,e}function Io(e,u,a){let v=P(e,[0,0,0]);return Ht(ma(v[0],v[1],v[2])>.25?"#0f172a":"#ffffff",u).forEach((c,s)=>{a[s]=c}),a}function da(e,u){let{gl:a}=e,v=Ro(),c=new Int8Array(_).fill(-1),s=new Float32Array(_*8),d=new Float32Array(_),w=new Float32Array(_),g=new Float32Array(_),U=new Float64Array(To*4),ct=new Int8Array(To),tt=new Float32Array((so*41+2)*2*4),S=new Float32Array(4),y=new Float32Array(4),yt=new Float32Array(4),N=new Float32Array(3),B=new Float32Array(3),p={x:0,z:0,yaw:Math.PI/2,spin:0},k=[{t:1,cell:W},{t:1,cell:W}],n={track:new Float32Array(3),wall:new Float32Array(3),finish:new Float32Array(3),paper:new Float32Array(3),lane:new Float32Array(3),highlight:new Float32Array(3),plinth:new Float32Array(3),pad:new Float32Array(3),paint:new Float32Array(3),glass:new Float32Array(3),tyre:new Float32Array(3),hub:new Float32Array(3),head:new Float32Array(3),tail:new Float32Array(3),post:new Float32Array(3),checkerInk:new Float32Array(3),checkerPaper:new Float32Array(3),bead:new Float32Array(3),trail:new Float32Array(4),ringLit:new Float32Array(4),ringDim:new Float32Array(4),bonusBurst:new Float32Array(3),finishBurst:new Float32Array(3),padLight:new Float32Array(3),finishLight:new Float32Array(3),headLight:new Float32Array(3),value:new Float32Array(3),name:new Float32Array(3),onFinish:new Float32Array(3),onPad:new Float32Array(3),pop:new Float32Array(3),surface:new Float32Array(3),line:new Float32Array(3),cardInk:new Float32Array(3),muted:new Float32Array(3),accent:new Float32Array(3)},K={world:!0,right:new Float32Array(3),up:new Float32Array(3),halo:new Float32Array(4),haloWidth:0},At={world:!1,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:.2},xt={world:!1,pixels:!0,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:0},kt=Mt(e,$(J,st/2,Q,.15,4),1),ut=Mt(e,$(1,1,1,.3,2),32),Et=Mt(e,ca(40),1),It=Mt(e,go(1,14,8),Eo*2+2),ot=e.text.batch(260),Ut=e.text.batch(16),et=e.text.batch(160),ft=u.finish,ht=u.bonus,Kt=Vt(ft),jt=Vt(ht),Yt=u.epoch,H=null,z=0,R=0,Xt=-1,O=!1,I=!0,Ct=!0,Zt=!1,_t=0,Jt=-1,bt=-1,Nt=-1,zt=-1,uo=-1,fo="",Qt="",E=null;v.forEach((t,o)=>{c[t]=o}),e.floor.height=-st,e.floor.footprint=[0,0,J,Q],e.floor.contact=.45,e.floor.reach=.32,e.floor.pool=4.2,e.floor.shadowReach=1.4,e.bounds.center=[0,.3,0],e.bounds.radius=Math.hypot(J,Q)+.5,e.lightCount=3;function ho(t){H=Po(ft,ht),z=H.path.length-1;for(let o=0;o<_;o++)for(let l=0;l<=D;l++){let r=Y(o,l);if(Rt(o)||o===F){ct[r]=-1;continue}$t(H.game,H.values,o,l).forEach((h,f)=>{U[4*r+f]=h}),ct[r]=io(H.game,H.values,o,l)}O=!1,R=t?z:0,k.forEach(o=>{o.t=1}),Xt=-1,I=!0}let q=()=>Math.min(z,Math.floor(R+1e-9)),to=t=>H.path[t].timer,j=t=>H.path[Math.max(0,Math.min(z,t))].cell;function Wt(t,o){let l=j(t),r=j(t-1),h=j(t+1);return l===r||l===h?0:o?(b(h)-b(r))/2:(x(h)-x(r))/2}function oo(t,o){let l=Math.max(0,Math.min(z-1,Math.floor(t))),r=Math.max(0,Math.min(1,t-l)),h=j(l),f=j(l+1),i=r*r,m=i*r,A=2*m-3*i+1,T=m-2*i+r,at=-2*m+3*i,mt=m-i,nt=6*i-6*r,dt=3*i-4*r+1,pt=-6*i+6*r,vt=3*i-2*r,gt=Wt(l,0),Dt=Wt(l,1),Bt=Wt(l+1,0),G=Wt(l+1,1);return o[0]=A*x(h)+T*gt+at*x(f)+mt*Bt,o[1]=A*b(h)+T*Dt+at*b(f)+mt*G,o[2]=nt*x(h)+dt*gt+pt*x(f)+vt*Bt,o[3]=nt*b(h)+dt*Dt+pt*b(f)+vt*G,o}function mo(){oo(R,S);let t=Math.hypot(S[0]-p.x,S[1]-p.z);Math.hypot(S[2],S[3])>.001&&(p.yaw=Math.atan2(S[2],S[3])),p.spin=(p.spin+t/Z)%(2*Math.PI),p.x=S[0],p.z=S[1]}function _o(){let t=Math.floor(R*so),o=0,l=0;for(let r=0;r<=t+1;r++){let h=r<=t?r/so:R;oo(h,y);let f=Math.hypot(y[2],y[3]);if(f<1e-4&&r>0)continue;let i=f<1e-4?1:y[2]/f,m=f<1e-4?0:y[3]/f,A=.35+.65*(h/Math.max(R,.001));for(let T=-1;T<=1;T+=2)tt[o]=y[0]-m*ko*T,tt[o+1]=L+.006,tt[o+2]=y[1]+i*ko*T,tt[o+3]=A,o+=4;l+=1}_t=R>0?l:0}function No(){let t=q(),o=e.dark?2.2:.25,l=0,r=t;for(let i=t+1;i<=z&&i<=t+Eo;i++){r=i;let m=!1;for(let A=t;A<i;A++)m=m||j(A)===j(i);if(m)break}let h=p.x,f=p.z;for(let i=Math.floor(R*2+1)/2;i<=r+1e-6;i+=.5)oo(i,y),Math.hypot(y[0]-p.x,y[1]-p.z)>.3&&Math.hypot(y[0]-h,y[1]-f)>.2&&(It.set(l,y[0],L+.05,y[1],0,.045,.045,.045,o,n.bead[0],n.bead[1],n.bead[2],.3),l+=1,h=y[0],f=y[1]);It.count=l}function zo(){let t=q(),o=v.length;for(let l=1;l<=t;l++)if(c[j(l)]<0){o=c[j(l-1)];break}for(let l=0;l<_;l++){let r=c[l];g[l]=r<0||l===F?0:r<=o?1:.1}}function Wo(t){let o=e.still,l=!1;for(let r=0;r<_;r++){let h=8*r,f=Lt[r],i=r===bt||r===Nt||r===zt?1:0;d[r]=o?i:eo(d[r],i,14,t),w[r]=o?g[r]:eo(w[r],g[r],6,t),l=l||Math.abs(d[r]-i)>.001||Math.abs(w[r]-g[r])>.001,s[h]=x(r),s[h+1]=b(r),s[h+2]=f===1?St:L,s[h+3]=f,s[h+4]=d[r],s[h+5]=r===Pt?0:w[r],s[h+6]=w[r]}return Ct=!0,l}function Do(){let t=x(F)-.5,o=b(F),[l,r,h]=n.post,f=0;[-1,1].forEach(i=>{ut.set(f++,t,(L+it)/2,o+i*.52,0,Tt,(it-L)/2,Tt,0,l,r,h,.4)}),ut.set(f++,t,it,o,0,Tt*1.4,Tt*1.4,.56,0,l,r,h,.4);for(let i=0;i<2;i++)for(let m=0;m<12;m++){let T=(m+i)%2===0?n.checkerInk:n.checkerPaper;ut.set(f++,t-Tt*1.4-.006,it-.11-i*.085,o-.4675+m*.085,0,.006,.0425,.0425,0,T[0],T[1],T[2],.5)}ut.count=f}function ao(){let t=q(),o=to(t);return o?Math.min(1,(D-o+(t<z?R-t:0))/D):1}function Bo(){let t=ao(),o=t>=1,l=e.dark?o?2.4:t*.25:o?.35:0,r=o?1:.32+.2*t;Et.set(0,x(W),L,b(W),0,Lo,So,Lo,l,n.pad[0]*r,n.pad[1]*r,n.pad[2]*r,.35),Et.count=1}function Ho(){let t=K.up,o=to(q());ot.clear();for(let l=0;l<_;l++){let r=Lt[l],h=x(l),f=b(l),i=L+.004;r!==1&&(r===3?(ot.text(Kt,h+.09+t[0]*.1,i,f+t[2]*.1,.27,n.onFinish,.5,-.36,1),ot.text("finish",h+.09-t[0]*.25,i,f-t[2]*.25,.15,n.onFinish,.5,-.36,1)):r===4?(ot.text(jt,h,L+So+.004,f,.2,o?n.value:n.onPad,.5,-.36,1),ot.text(ta[o],h-t[0]*.385,i,f-t[2]*.385,.13,n.name,.5,-.36,1)):(ot.number(H.values[Y(l,o)],2,h+t[0]*.27,i,f+t[2]*.27,.18,n.value,.5,-.36,.85),r===2&&ot.text("start",h-t[0]*.3,i,f-t[2]*.3,.16,n.name,.5,-.36,1)))}}function Oo(){Ut.clear();for(let t=0;t<k.length;t++){let o=k[t];if(o.t<1){let l=(o.cell===F?it+.1:L+.6)+o.t*.45;Ut.text(o.cell===F?Kt:jt,x(o.cell)-(o.cell===F?.5:0),l,b(o.cell),15*e.ratio,n.pop,.5,-.36,1-o.t*o.t)}}}function po(t){let o=H.path[t];if(!o.reward||e.still)return;let l=k[0].t>=1?k[0]:k[1];l.t=0,l.cell=o.cell}function qo(t,o){let l=Lt[t];return l===1?"Wall":l===3?`Finish: +${ft}, the race is over`:l===4?`Bonus: +${ht} when lit (${o?`lit in ${o}`:"lit now"})`:`${l===2?"Start":`Row ${Math.floor(t/C)+1}, column ${t%C+1}`}: V = ${H.values[Y(t,o)].toFixed(2)}`}function Go(t,o){let l=Nt>=0?Nt:bt>=0?bt:zt,r=to(q());if(et.clear(),l<0)return;let h=`${l} ${r} ${ft} ${ht}`;h!==fo&&(fo=h,uo=l,Qt=qo(l,r));let f=Lt[uo],i=xo(yt,e.camera.viewProj,x(l),f===1?St:L+.2,b(l));if(i[3]<=0)return;let m=e.ratio,A=11*m,T=13*m,at=9*m,mt=f!==1&&f!==3,nt=Math.max(et.width(Qt)*A,mt?168*m:0)+2*at,dt=(mt?80:16)*m+2*at,pt=Math.max(6*m,Math.min(t-nt-6*m,(i[0]*.5+.5)*t-nt/2)),vt=Math.max(6*m,Math.min(o-dt-6*m,(i[1]*.5+.5)*o+16*m));if(et.panel(pt,vt,0,0,0,nt,dt,8*m,n.surface,.95,!0),et.text(Qt,pt+at,vt+dt-at-A*.8,0,A,n.muted,0,-.1,1),!mt)return;let gt=Y(l,r),Dt=pt+nt/2,Bt=vt+at+31*m;for(let G=0;G<4;G++){let yo=Dt+[0,24,0,-48][G]*m,Ao=Bt+[21,0,-21,0][G]*m;et.text(["\u2191","\u2192","\u2193","\u2190"][G],yo-8*m,Ao,0,T,n.muted,1,-.36,1),et.number(U[4*gt+G],2,yo-5*m,Ao,0,T,ct[gt]===G?n.accent:n.cardInk,0,-.36,1)}}function vo(){let t=e.colors,o=e.dark,l=e.studio.exposure,r=new Float32Array(3);M(t.primarySoft,n.track),M(t.wall,n.wall),M(t.aqua,n.finish),M(t.surface,n.paper),M(o?"#cbd5e1":t.faint,n.lane),M(o?t.surface:t.grid,n.plinth),M(t.yellow,n.pad),M(t.blue,n.paint),M(o?"#0b1220":"#1e293b",n.glass),M("#1a1d24",n.tyre),M("#cbd5e1",n.hub),X(n.head,P("#fff6dd",r),o?4:.6),X(n.tail,P(t.red,r),o?2.5:.5),M(o?"#e2e8f0":"#475569",n.post),M("#0f172a",n.checkerInk),M("#f8fafc",n.checkerPaper),M(t.orange,n.bead),M(t.blue,n.trail),n.trail[3]=o?.55:.4,X(n.ringLit,P(t.yellow,r),o?3.2:.9),n.ringLit[3]=1,M(o?"#33415c":"#cbd5e1",n.ringDim),n.ringDim[3]=.9,X(n.bonusBurst,P(t.yellow,r),o?6:1.2),X(n.finishBurst,P(t.aqua,r),o?6:1.2),X(n.padLight,P(t.yellow,r),o?2.4:.3),X(n.finishLight,P(t.aqua,r),o?1.6:.2),X(n.headLight,P("#fff6dd",r),o?1.3:0),X(n.highlight,P(o?t.yellow:t.violet,r),o?3:1.4),Ht(t.text,l).forEach((h,f)=>{n.value[f]=h}),Ht(t.muted,l).forEach((h,f)=>{n.name[f]=h}),Io(t.aqua,l,n.onFinish),Io(t.yellow,l,n.onPad),P(t.ink,n.pop),P(t.surface2,At.halo),At.halo[3]=.9,kt.set(0,0,-st/2,0,0,1,1,1,0,n.plinth[0],n.plinth[1],n.plinth[2],.62),kt.count=1,P(t.surface,n.surface),P(t.axis,n.line),P(t.ink,n.cardInk),P(t.muted,n.muted),P(t.blue,n.accent),xt.halo.set(n.line),xt.halo[3]=1,Do(),I=!0}function wo(t,o){let l=-1,r=1/0;for(let h=0;h<_;h++){N[0]=x(h)-V,N[1]=0,N[2]=b(h)-V,B[0]=x(h)+V,B[1]=Lt[h]===1?St:L,B[2]=b(h)+V;let f=0,i=1/0;for(let m=0;m<3;m++){let A=(N[m]-t[m])/o[m],T=(B[m]-t[m])/o[m];f=Math.max(f,Math.min(A,T)),i=Math.min(i,Math.max(A,T))}f<=i&&f<r&&(r=f,l=h)}return l}function $o(){let t=q();t!==Xt&&(Xt=t,e.send({type:"progress",step:t,epoch:Yt}))}return ho(u.at==="end"),mo(),vo(),{gpu(){let t=no(a,a.ARRAY_BUFFER,s.byteLength,a.DYNAMIC_DRAW),o=no(a,a.ARRAY_BUFFER,tt.byteLength,a.DYNAMIC_DRAW);E={tileBuffer:t,tiles:Ot(a,$(V,0,V,co,4,!0),{buffer:t,stride:32,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16}]}),tile:e.program({vertex:oa,fragment:aa,shadow:!0}),kart:Ot(a,ua()),kartProgram:e.program({vertex:ea,fragment:na,shadow:!0}),trailBuffer:o,trail:bo(a,[{buffer:o,location:0,size:4}]),trailProgram:e.program({vertex:ra,fragment:la}),ring:Ot(a,{positions:new Float32Array([-1,0,-1,1,0,-1,-1,0,1,1,0,1]),normals:new Float32Array([0,1,0,0,1,0,0,1,0,0,1,0]),indices:new Uint16Array([0,2,1,1,2,3])}),ringProgram:e.program({vertex:ia,fragment:sa})},[kt,ut,Et,It].forEach(l=>l.gpu()),Ct=!0,I=!0,Jt=-1},theme:vo,motion(){I=!0},message(t){switch(t.type){case"points":ft=t.finish,ht=t.bonus,Kt=Vt(ft),jt=Vt(ht),Yt=t.epoch,ho(t.at==="end");break;case"run":O=t.running,O&&R>=z&&(R=0),O&&e.still&&(R=z,O=!1,e.send({type:"running",running:!1}));break;case"step":{let o=Math.min(z,q()+1);O=!1,o>q()&&po(o),R=o;break}case"reset":O=!1,Yt=t.epoch,R=0,k.forEach(o=>{o.t=1});break;case"focus":Nt=t.cell;break;default:}I=!0},hover(t,o){let l=t?wo(t,o):-1;l!==bt&&(bt=l,I=!0)},tap(t,o){let l=wo(t,o);zt=l===zt?-1:l,I=!0},update(t){let o=!1;if(O){let i=q();R=Math.min(z,R+t*Xo);for(let m=i+1;m<=q();m++)po(m);R>=z&&(O=!1,e.send({type:"running",running:!1})),I=!0}for(let i=0;i<k.length;i++)k[i].t<1&&(k[i].t=Math.min(1,k[i].t+t/Qo),o=!0);let l=(Math.round(e.camera.azimuth/(Math.PI/2))%4+4)%4;if(l!==Jt){let i=l*(Math.PI/2);Jt=l,K.right[0]=Math.cos(i),K.right[2]=-Math.sin(i),K.up[0]=-Math.sin(i),K.up[2]=-Math.cos(i),I=!0}I&&(zo(),mo(),Bo(),No(),_o(),Ho(),e.shadowsMoved()),(I||Zt)&&(Zt=Wo(t)),(o||I)&&Oo(),o=o||Zt;let r=ao(),h=Math.sin(p.yaw),f=Math.cos(p.yaw);return e.light(0,x(W),L+.45,b(W),2.4,n.padLight[0]*r*r,n.padLight[1]*r*r,n.padLight[2]*r*r),e.light(1,x(F),L+.5,b(F),2.2,n.finishLight[0],n.finishLight[1],n.finishLight[2]),e.light(2,p.x+h*.55,L+.22,p.z+f*.55,1.4,n.headLight[0],n.headLight[1],n.headLight[2]),$o(),I=!1,O||o},draw(t){if(!E)return;let o=t==="shadow",l=o?E.tile.shadow:E.tile.color,r=o?E.kartProgram.shadow:E.kartProgram.color;if(Ct&&(a.bindBuffer(a.ARRAY_BUFFER,E.tileBuffer),a.bufferSubData(a.ARRAY_BUFFER,0,s),Ct=!1),a.useProgram(l.program),!o){let i=l.uniforms;a.uniform3fv(i.uTrack,n.track),a.uniform3fv(i.uWall,n.wall),a.uniform3fv(i.uFinish,n.finish),a.uniform3fv(i.uPaper,n.paper),a.uniform3fv(i.uLane,n.lane),a.uniform3fv(i.uHighlight,n.highlight),a.uniform1f(i.uFinishGlow,e.dark?.5:.04)}if(Ft(a,E.tiles,_),a.useProgram(r.program),a.uniform4f(r.uniforms.uKart,p.x,L,p.z,p.yaw),a.uniform1f(r.uniforms.uSpin,p.spin),!o){let i=r.uniforms;a.uniform3fv(i.uPaint,n.paint),a.uniform3fv(i.uGlass,n.glass),a.uniform3fv(i.uTyre,n.tyre),a.uniform3fv(i.uHub,n.hub),a.uniform3fv(i.uHead,n.head),a.uniform3fv(i.uTail,n.tail)}if(Ft(a,E.kart),kt.draw(t),ut.draw(t),Et.draw(t),It.draw(t),o)return;if(ot.draw(K),a.enable(a.BLEND),a.blendFunc(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA),a.depthMask(!1),_t>1){let i=E.trailProgram.color;a.bindBuffer(a.ARRAY_BUFFER,E.trailBuffer),a.bufferSubData(a.ARRAY_BUFFER,0,tt,0,_t*8),a.useProgram(i.program),a.uniform4fv(i.uniforms.uColor,n.trail),a.bindVertexArray(E.trail),a.drawArrays(a.TRIANGLE_STRIP,0,_t*2)}let h=E.ringProgram.color,f=h.uniforms;a.useProgram(h.program),a.uniform4f(f.uCenter,x(W),L+.004,b(W),1),a.uniform2f(f.uRadii,Zo,Jo),a.uniform2f(f.uSegments,D,ao()*D),a.uniform4fv(f.uColor,n.ringLit),a.uniform4fv(f.uDim,n.ringDim),Ft(a,E.ring),a.disable(a.DEPTH_TEST);for(let i=0;i<k.length;i++){let m=k[i];if(m.t<1){let A=m.cell===F?n.finishBurst:n.bonusBurst;a.uniform4f(f.uCenter,x(m.cell),L+.01,b(m.cell),.32+m.t*.3),a.uniform2f(f.uRadii,.82,1),a.uniform2f(f.uSegments,0,0),a.uniform4f(f.uColor,A[0],A[1],A[2],1-m.t),Ft(a,E.ring)}}a.enable(a.DEPTH_TEST),a.depthMask(!0),a.disable(a.BLEND)},overlay(t,o){At.screenWidth=t,At.screenHeight=o,Ut.draw(At),Go(t,o),xt.screenWidth=t,xt.screenHeight=o,et.draw(xt)},resize(){I=!0}}}export{ga as camera,da as default};
