import{a as Bt,b as Ut}from"./chunk-LCQR3I3W.js";import{a as Gt}from"./chunk-YRRM3SPI.js";import{a as se}from"./chunk-DMPXFHIU.js";import{i as xt,j as K,k as Z,m as Wt,q as ee,s as oe,t as ne,v as re,y as ae}from"./chunk-VUQCYYFU.js";var Ee=[25,50,100,200,500,1e3],le=[0,.05,.1,.25,.5],Me=200,Re=6;function ke(){let r=Array.from({length:20},(e,u)=>1/(u+1)**1.2),f=r.reduce((e,u)=>e+u,0);return r.map(e=>e/f)}function ce(r,f,e,u){let d=[],w=0;r.forEach(m=>{w+=m,d.push(w)});for(let m=0;m<f;m++){let v=u()*w,A=d.findIndex(x=>v<x);A<0&&(A=r.length-1),e[A]+=1}}function Ie(r,f,e=Math.random,u=null,d=0){let w=u?Math.round(f*d):0,m=new Array(r.length).fill(0);return ce(r,f-w,m,e),ce(u||r,w,m,e),m.map(v=>v/f)}function Se(r,f){let e=0;for(let u=0;u<r.length;u++)e+=Math.abs(r[u]-f[u]);return e/2}function ie(r){let f=0;for(let e=0;e<r.length;e++)f+=r[e]>0?1:0;return f}function fe(r=()=>{}){let f=ke(),e={truth:f,model:f.slice(),generation:0,sizeIndex:2,shareIndex:0,history:{xs:[0],ys:[20]},budget:0,step:u,reset:d,advance:w,finished:()=>e.generation>=Me||le[e.shareIndex]===0&&e.model.includes(1),alive:()=>ie(e.model),distance:()=>Se(e.model,f)};function u(){e.model=Ie(e.model,Ee[e.sizeIndex],Math.random,f,le[e.shareIndex]),e.generation+=1,e.history.xs.push(e.generation),e.history.ys.push(ie(e.model)),r(e.model)}function d(){e.model=f.slice(),e.generation=0,e.history.xs.length=0,e.history.ys.length=0,e.history.xs.push(0),e.history.ys.push(20)}function w(m){for(e.budget+=m/1e3*Re;e.budget>=1&&!e.finished();)e.budget-=1,u();return!e.finished()}return e}var gt=512,z=512,Te=400,rt=2.8,$=rt/20,O=-rt/2,Et=2.3,R=Et/2,At=R-Et,q=1.05,ue=12,Ft=.075,he=.018,Mt=.004,bt=.16,Pe=.42,Oe=.3,De=16,ze=8,me=.05,X=O-.15,lt=R+.06,P=O+rt+.15,ut=[1,2,5,10,20,25,50,100,200,500],Y=r=>Number.isInteger(r)?r.toFixed(1):String(r);function $e(r){let f=Math.min(1.3,340/(.94*Math.max(r,1)));return{target:[0,.3,0],points:[[X-.1,-.05,R+.5],[P+.1,-.05,R+.5],[X-.1,-.03,At-.1],[P+.1+f,-.03,At-.3],[P+.1+f*.6,-.03,R],[X,q+.18,R],[P,q,R],[X,q,At],[P,q,At]],margin:.94,azimuth:.32,elevation:.58,minElevation:.06,sway:.14,period:30}}var _e=`
layout(location = 0) in vec3 aPosition;
layout(location = 2) in vec4 aSection;
layout(location = 3) in vec4 aFin;
layout(location = 4) in vec4 aFin2;
uniform sampler2D uHistory;
uniform float uScale;
uniform float uThick;
uniform float uBevel;
out vec3 vWorld;
out vec3 vNormal;
out float vAlive;
flat out vec4 vFin;
flat out vec4 vFin2;


vec2 profile(float x, int row) {
float u = (x - ${Y(O)}) / ${Y($)};
float k = clamp(floor(u), 0.0, ${Y(19)});
float into = u - k;
bool left = into < 0.5;
float d = left ? into : 1.0 - into;
float pa = texelFetch(uHistory, ivec2(int(k), row), 0).r;
float pb = texelFetch(uHistory, ivec2(int(clamp(k + (left ? -1.0 : 1.0), 0.0, ${Y(19)})), row), 0).r;
float t = clamp((${Y(bt)} - d) / ${Y(2*bt)}, 0.0, 1.0);
float w = t * t * (3.0 - 2.0 * t);
float dw = 6.0 * t * (1.0 - t) / ${Y(2*bt*$)} * (left ? -1.0 : 1.0);
return vec2(mix(pa, pb, w), (pb - pa) * dw);
}
void main() {
vFin = aFin;
vFin2 = aFin2;

if (aFin.y < 0.01) {
gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
return;
}
float x = aPosition.x;
vec2 p = mix(profile(x, int(aFin2.y)), profile(x, int(aFin2.x)), aFin.z);
float tall = p.x * uScale;
float h = max(tall, ${Y(Mt)}) * aFin.y;
float slope = tall > ${Y(Mt)} ? p.y * uScale * aFin.y : 0.0;
float side = aSection.x;
vAlive = smoothstep(0.0, 0.02, tall);
float angle = aSection.y;
float r = min(uBevel, min(0.45 * h, 0.4 * uThick));
vec3 local;
vec3 n;
if (aSection.z > 0.5) {
local = vec3(x, 0.0, side * uThick * 0.5);
n = vec3(0.0, 0.0, side);
} else {
local = vec3(x, h - r + r * sin(angle), side * (uThick * 0.5 - r + r * cos(angle)));
n = normalize(vec3(-slope * sin(angle), sin(angle), side * cos(angle)));
}
if (aSection.w != 0.0) {
n = vec3(aSection.w, 0.0, 0.0);
}
vec3 world = vec3(local.x, local.y, aFin.x + local.z);
vWorld = world;
vNormal = n;
#ifdef SHADOW
gl_Position = uLightViewProj * vec4(world, 1.0);
#else
gl_Position = uViewProj * vec4(world, 1.0);
#endif
}
`,Ne=`
in vec3 vWorld;
in vec3 vNormal;
in float vAlive;
flat in vec4 vFin;
flat in vec4 vFin2;
uniform vec3 uOld;
uniform vec3 uNew;
uniform vec3 uFront;
uniform vec3 uHover;
uniform vec3 uPlate;
uniform float uGlow;
void main() {
vec3 n = normalize(vNormal);
vec3 v = normalize(uCamera.xyz - vWorld);
float age = vFin.w;
float front = vFin2.w;
float top = smoothstep(0.55, 0.95, n.y);


float alive = max(vAlive, front);
Material m;
m.albedo = mix(uPlate, mix(mix(uNew, uOld, smoothstep(0.0, 1.0, age)), uFront, front), alive);
m.roughness = mix(0.52, 0.34, front);
m.metalness = 0.0;


m.emissive = m.albedo * uGlow * top * alive * mix(0.35 * (1.0 - age) * (1.0 - age), 1.0, front)
+ uHover * vFin2.z * (0.3 + 0.7 * top);

m.ao = mix(0.6, 1.0, smoothstep(0.0, 0.3, vWorld.y));
writeColor(shade(m, vWorld, n, v, shadowAt(vWorld, n)), 1.0);
}
`;function Le(){let r=[O],f=[[1,0,1],[1,0,0],[1,Math.PI/4,0],[1,Math.PI/2,0],[-1,Math.PI/2,0],[-1,Math.PI/4,0],[-1,0,0],[-1,0,1]],e=f.length,u=[],d=[],w=[];for(let m=1;m<20;m++)[-1,-.5,0,.5,1].forEach(v=>r.push(O+(m+v*bt)*$));r.push(O+rt),r.forEach(m=>f.forEach(([v,A,x])=>{u.push(m,0,0),d.push(v,A,x,0)}));for(let m=0;m<r.length-1;m++)for(let v=0;v<e-1;v++){let A=m*e+v,x=A+e;w.push(A,x,x+1,A,x+1,A+1)}return[[O,-1],[O+rt,1]].forEach(([m,v])=>{let A=u.length/3;u.push(m,0,0),d.push(0,0,1,v),f.forEach(([x,S,F])=>{u.push(m,0,0),d.push(x,S,F,v)});for(let x=0;x<e-1;x++){let S=A+1+x;v<0?w.push(A,S,S+1):w.push(A,S+1,S)}}),{positions:new Float32Array(u),normals:new Float32Array(u.length),indices:new Uint16Array(w),extra:new Float32Array(d)}}function de(r,f,e,u){for(let d=0;d<3;d++)r[d]=f[d]+(e[d]-f[d])*u;return r}var Xt=(r,f,e)=>{let u=Math.max(0,Math.min(1,(e-r)/(f-r)));return u*u*(3-2*u)};function Ce(r,f){let{gl:e}=r,u=new Float32Array(gt*20),d=new Int32Array(z),w=new Int32Array(z),m=new Float32Array(z),v=new Float32Array(z),A=new Float32Array(z),x=new Float32Array(z),S=new Float32Array(z),F=new Uint8Array(z),C=new Float32Array(z),k=new Float32Array(z),ht=new Float32Array(z),Rt=[d,w,m,v,A,x,S,F,C,k,ht],_=new Float32Array(z*8),T=new Float32Array(1),jt=new Float32Array(1),J=new Float32Array(4),H={fin:-1,category:0},mt=new Int32Array(32),l={old:new Float32Array(3),recent:new Float32Array(3),front:new Float32Array(3),hover:new Float32Array(3),plate:new Float32Array(3),outline:new Float32Array(3),muted:new Float32Array(3),mark:new Float32Array(3),label:new Float32Array(3),surface:new Float32Array(3),line:new Float32Array(3),cardInk:new Float32Array(3),cardMuted:new Float32Array(3),accent:new Float32Array(3),stage:new Float32Array(3)},dt=se(r,ae(1,1,1,.02,3),1),Q=Gt(r,61),tt=Gt(r,64),N=r.text.batch(160),W=r.text.batch(80),ct={world:!1,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:.16},it={world:!1,pixels:!0,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:0},g=0,pt=0,et=0,vt=!1,yt=!0,at=0,ft=Et/ue,st=Ft,Vt=he,kt=0,It=1,L=-1,St=0,G=-1,Tt=0,U=!!(f&&f.running),D=!0,ot=!0,Pt=!0,wt=0,Ot=me,nt=null,b=fe(t=>pe(t));f&&f.config&&(b.sizeIndex=f.config.size,b.shareIndex=f.config.share),r.floor.height=-.05,r.floor.footprint=[0,R,rt/2+.1,.16],r.floor.contact=.4,r.floor.reach=.3,r.floor.pool=3.2,r.floor.shadowReach=1.4,r.bounds.center=[0,.4,0],r.bounds.radius=2.25;function Yt(t,n){for(let o=0;o<20;o++)u[t*20+o]=n[o];et<mt.length?(mt[et]=t,et+=1):vt=!0}function Dt(t){for(let n=t;n<g-1;n++)for(let o=0;o<Rt.length;o++)Rt[o][n]=Rt[o][n+1];g-=1,L=L===t?-1:L>t?L-1:L,G=G===t?-1:G>t?G-1:G}function He(){for(let t=0;t<g;t++)if(!F[t])return t;return 0}function zt(){for(let t=g-1;t>=0;t--)if(!F[t])return t;return 0}function pe(t){let n=0;for(let c=0;c<g;c++)n+=F[c]?0:1;if(n>=Te){let c=1;for(;F[c];)c+=1;Dt(c)}else if(g>=z){let c=1;for(;!F[c];)c+=1;Dt(c)}pt=pt%(gt-1)+1,Yt(pt,t);let o=g,s=r.still?1:0;d[o]=pt,w[o]=b.generation,m[o]=s,v[o]=0,A[o]=0,x[o]=s,S[o]=0,F[o]=0,C[o]=s,k[o]=R,ht[o]=0,g+=1;for(let c=0;c<20;c++)at=Math.max(at,t[c]);ot=!0,D=!0}function _t(){b.reset();for(let t=1;t<g;t++)F[t]=1,S[t]=0;r.still&&(g=Math.min(g,1)),L=-1,G=-1,at=Math.max(...b.truth),Pt=!0,wt=0,ot=!0,D=!0}function ve(t){let n=r.still,o=!1,s=!1;for(let a=g-1;a>=1;a--)F[a]&&(C[a]=n?0:Math.max(0,C[a]-t/Oe),o=!0,C[a]<=0&&Dt(a));let c=zt(),h=0;for(let a=g-1;a>=0;a--)F[a]||(n?(Ut(v,A,a,h),m[a]=1):(o=Bt(v,A,a,h,De,t)||o,m[a]<1&&(m[a]=Math.min(1,m[a]+t/Pe),o=!0)),h+=1);let i=q/Math.max(at,.2);n?Ut(T,jt,0,i):o=Bt(T,jt,0,i,ze,t,.001)||o;let E=v[0];ft=Et/Math.max(E,ue),st=Math.min(Ft,ft),Vt=he*Xt(Ft,Ft*2.2,ft);let p=R-E*ft-.16,y=(R+.16-p)/2;Math.abs(y-kt)>1e-4&&(kt=y,dt.set(0,0,-.025,p+y,0,rt/2+.1,.025,y,0,l.plate[0],l.plate[1],l.plate[2],.62),r.floor.footprint[1]=p+y,r.floor.footprint[3]=y,o=!0);for(let a=0;a<g;a++){let I=a===c?1:0,B=a===L||a===G?1:0;x[a]=n?I:Wt(x[a],I,10,t),S[a]=n?B:Wt(S[a],B,14,t),s=s||Math.abs(x[a]-I)>.001||Math.abs(S[a]-B)>.001,F[a]||(C[a]=Xt(0,.35,m[a]),k[a]=R-v[a]*ft,ht[a]=v[a]/Math.max(E,1))}let j=w[c]-w[0];It=ut[ut.length-1];for(let a=0;a<ut.length;a++)if(j/ut[a]<=6){It=ut[a];break}return o?2:s?1:0}function ye(){let t=0;for(let n=0;n<g;n++){let o=n*8;_[o]=k[n],_[o+1]=C[n],_[o+2]=F[n]?1:Xt(.18,.9,m[n]),_[o+3]=ht[n],_[o+4]=d[n],_[o+5]=F[n]?d[n]:t,_[o+6]=S[n],_[o+7]=x[n],F[n]||(t=d[n])}yt=!0}function Nt(t,n){let o=t*8,s=u[_[o+5]*20+n],c=u[d[t]*20+n];return Math.max((s+(c-s)*_[o+2])*T[0],Mt)*C[t]}function $t(t,n){let o=1/0;if(H.fin=-1,Math.abs(n[2])<1e-6)return!1;for(let s=0;s<g;s++){if(F[s]||C[s]<.5)continue;let c=(k[s]+st/2-t[2])/n[2],h=(k[s]-st/2-t[2])/n[2],i=Math.max(0,Math.min(c,h)),E=Math.max(c,h);if(!(E<0||i>=o))for(let p=0;p<=2;p++){let y=i+(E-i)*p/2,j=t[0]+y*n[0],a=t[1]+y*n[1],I=Math.floor((j-O)/$);if(I>=0&&I<20&&a>=0&&a<=Nt(s,I)){o=y,H.fin=s,H.category=I;break}}}return H.fin>=0}let Kt=()=>L>=0?L:G,Zt=()=>L>=0?St:Tt;function we(){let[t,n,o]=l.outline,s=R+st/2+.004,c=0;for(let i=0;i<20;i++){let E=O+(i+.08)*$,p=O+(i+.92)*$,y=Math.max(b.truth[i]*T[0],Mt);Q.set(c++,E,0,s,E,y,s,1.5,t,n,o,.8),Q.set(c++,E,y,s,p,y,s,1.5,t,n,o,.8),Q.set(c++,p,y,s,p,0,s,1.5,t,n,o,.8)}let h=Kt();if(h>=0){let i=Zt(),E=Nt(h,i),p=k[h]+st/2+.003;Q.set(c++,O+(i+.04)*$,E,p,O+(i+.96)*$,E,p,2.5,l.mark[0],l.mark[1],l.mark[2],1)}Q.count=c}let Lt=.1;function xe(){let t=r.camera,n=r.height/2/Math.tan(t.fov/2)/t.distance,o=q/T[0]>.5?.2:.1;o*T[0]*n<16&&(o*=2),o!==Lt&&(Lt=o,D=!0)}function Ct(){return Lt}function qt(){let t=Ct();return Math.floor(q/T[0]/t+1e-6)*t}function Jt(t){return!F[t]&&C[t]>=.5&&(t===0||t===zt()||w[t]%It===0)}function ge(){let[t,n,o]=l.muted,s=Ct(),c=qt(),h=0;tt.set(h++,X,0,lt,X,c*T[0],lt,1.5,t,n,o,.8);for(let i=0;i<=c+1e-6;i+=s)tt.set(h++,X-.04,i*T[0],lt,X+.04,i*T[0],lt,1.5,t,n,o,.8);tt.set(h++,P,0,R,P,0,k[0],1.5,t,n,o,.8);for(let i=0;i<g&&h<64;i++)Jt(i)&&tt.set(h++,P-.04,0,k[i],P+.04,0,k[i],1.5,t,n,o,.8);tt.count=h}function Ae(t,n){let o=11*r.ratio,s=l.label,c=Ct(),h=qt(),i=26*r.ratio,E=-1e9,p=-1e9;N.clear(),N.text("p",X,h*T[0]+.14,lt,o*1.1,s,.5,-.36,1);for(let a=0;a<=h+1e-6;a+=c)N.number(a,1,X-.07,a*T[0],lt,o,s,1,-.36,1);N.text("most common",0,-.05,R+.4,o,s,1+.6/N.width("most common"),-.36,1),N.text("\u2192",0,-.05,R+.4,o,s,0,-.36,1),N.text("rarest category",0,-.05,R+.4,o,s,-.6/N.width("rarest category"),-.36,1),xt(J,r.camera.viewProj,P+.1,0,k[0]);let y=(J[0]*.5+.5)*t,j=(J[1]*.5+.5)*n;for(let a=g-1;a>=1;a--){if(!Jt(a))continue;xt(J,r.camera.viewProj,P+.1,0,k[a]);let I=(J[0]*.5+.5)*t,B=(J[1]*.5+.5)*n;Math.hypot(I-E,B-p)>=i&&Math.hypot(I-y,B-j)>=i&&(N.number(w[a],0,P+.1,0,k[a],o,s,0,-.36,1),E=I,p=B)}N.number(0,0,P+.1,0,k[0],o,s,0,-.36,1),N.text("generation",P+.1,0,k[0]-.3,o,s,0,-.36,1),ct.screenWidth=t,ct.screenHeight=n}function Fe(t,n){let o=Kt();if(W.clear(),o<0)return;let s=Zt(),c=xt(J,r.camera.viewProj,O+(s+.5)*$,Nt(o,s),k[o]);if(c[3]<=0)return;let h=r.ratio,i=11*h,E=13*h,p=9*h,y=178*h,j=66*h,a=Math.max(6*h,Math.min(t-y-6*h,(c[0]*.5+.5)*t-y/2)),I=Math.max(6*h,Math.min(n-j-6*h,(c[1]*.5+.5)*n+14*h)),B=I+j-p-i*.8,Ht=I+p+27*h,te=I+p+8*h,V=a+p;W.panel(a,I,0,0,0,y,j,8*h,l.surface,.95,!0),V+=W.text("Generation ",V,B,0,i,l.cardMuted,0,-.1,1)*i,V+=W.number(w[o],0,V,B,0,i,l.cardMuted,0,-.1,1)*i,(o===zt()||o===0)&&W.text(o===0?", the original":", the newest",V,B,0,i,l.cardMuted,0,-.1,1),V=a+p,V+=W.text("Category ",V,Ht,0,i,l.cardInk,0,-.36,1)*i,W.number(s+1,0,V,Ht,0,i,l.cardInk,0,-.36,1),W.number(u[d[o]*20+s],3,a+y-p,Ht,0,E,l.accent,1,-.36,1),W.text("Original",a+p,te,0,i,l.cardMuted,0,-.36,1),W.number(b.truth[s],3,a+y-p,te,0,i,l.cardMuted,1,-.36,1)}function Qt(){let t=r.colors,n=r.dark;K(t.blue,l.front),K(n?t.surface3:"#ffffff",l.stage),de(l.recent,l.front,l.stage,n?.45:.3),de(l.old,l.front,l.stage,n?.8:.82),K(n?t.yellow:t.violet,l.hover),l.hover[0]*=n?.9:.35,l.hover[1]*=n?.9:.35,l.hover[2]*=n?.9:.35,K(t.surface3,l.plate),K(n?"#cbd5e1":t.ink,l.outline),K(t.muted,l.muted),K(n?t.yellow:t.violet,l.mark),Z(t.muted,l.label),Z(t.surface2,ct.halo),ct.halo[3]=.9,Z(t.surface,l.surface),Z(t.axis,l.line),Z(t.ink,l.cardInk),Z(t.muted,l.cardMuted),Z(t.blue,l.accent),it.halo.set(l.line),it.halo[3]=1,kt=0,dt.count=1,D=!0}function be(){let{history:t}=b;r.send({type:"state",generation:b.generation,alive:b.alive(),distance:b.distance(),xs:t.xs.slice(wt),ys:t.ys.slice(wt),cleared:Pt}),wt=t.xs.length,Pt=!1,ot=!1,Ot=0}return Yt(0,b.truth),et=0,m[0]=1,C[0]=1,x[0]=1,k[0]=R,g=1,at=Math.max(...b.truth),T[0]=q/at,Qt(),{gpu(){let t=ee(e,e.ARRAY_BUFFER,_.byteLength,e.DYNAMIC_DRAW);nt={buffer:t,ridges:oe(e,Le(),{buffer:t,stride:32,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16}]}),program:r.program({vertex:_e,fragment:Ne,samplers:{uHistory:2},shadow:!0}),history:re(e,{width:20,height:gt,internalFormat:e.R32F,format:e.RED,type:e.FLOAT,filter:e.NEAREST,data:u})},dt.gpu(),Q.gpu(),tt.gpu(),et=0,vt=!1,yt=!0,D=!0},theme:Qt,motion(){D=!0},message(t){switch(t.type){case"config":b.sizeIndex=t.size,b.shareIndex=t.share,_t();break;case"step":U=!1,b.step();break;case"reset":U=!1,_t();break;case"run":U=t.running,U&&b.finished()&&_t();break;default:}ot=!0,D=!0},hover(t,n){let o=t&&$t(t,n)?H.fin:-1;(o!==L||o>=0&&H.category!==St)&&(L=o,St=H.category,D=!0)},tap(t,n){$t(t,n)&&(H.fin!==G||H.category!==Tt)?(G=H.fin,Tt=H.category):G=-1,D=!0},update(t){let n=U;U&&(U=b.advance(t*1e3),ot=!0);let o=ve(t);return xe(),(o||D)&&(ye(),we(),ge()),(o===2||D)&&r.shadowsMoved(),Ot+=t,ot&&(!U||Ot>=me)&&be(),n&&!U&&r.send({type:"running",running:!1}),D=!1,U||o>0||ot},draw(t){if(!nt)return;let n=t==="shadow",o=n?nt.program.shadow:nt.program.color,s=o.uniforms;if(dt.draw(t),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,nt.history),vt)e.texSubImage2D(e.TEXTURE_2D,0,0,0,20,gt,e.RED,e.FLOAT,u);else for(let c=0;c<et;c++)e.texSubImage2D(e.TEXTURE_2D,0,0,mt[c],20,1,e.RED,e.FLOAT,u,mt[c]*20);vt=!1,et=0,yt&&(e.bindBuffer(e.ARRAY_BUFFER,nt.buffer),e.bufferSubData(e.ARRAY_BUFFER,0,_,0,g*8),yt=!1),e.useProgram(o.program),e.uniform1i(s.uHistory,2),e.uniform1f(s.uScale,T[0]),e.uniform1f(s.uThick,st),e.uniform1f(s.uBevel,Vt),n||(e.uniform3fv(s.uOld,l.old),e.uniform3fv(s.uNew,l.recent),e.uniform3fv(s.uFront,l.front),e.uniform3fv(s.uHover,l.hover),e.uniform3fv(s.uPlate,l.plate),e.uniform1f(s.uGlow,r.dark?1.6:0)),ne(e,nt.ridges,g),!n&&(Q.draw(),tt.draw())},overlay(t,n){Ae(t,n),N.draw(ct),Fe(t,n),it.screenWidth=t,it.screenHeight=n,W.draw(it)},resize(){D=!0}}}export{$e as camera,Ce as default};
