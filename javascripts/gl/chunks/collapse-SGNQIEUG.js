import{a as Xt,b as jt}from"./chunk-LCQR3I3W.js";import{a as Gt}from"./chunk-4525ISZB.js";import{a as ie}from"./chunk-U3QZWMOF.js";import{A as le,i as xt,j as K,k as Z,n as Wt,r as oe,s as ne,u as re,v as ae,x as se}from"./chunk-6WURGTSP.js";var Ie=[25,50,100,200,500,1e3],ce=[0,.05,.1,.25,.5],ke=200,Re=6;function Se(){let r=Array.from({length:20},(o,u)=>1/(u+1)**1.2),f=r.reduce((o,u)=>o+u,0);return r.map(o=>o/f)}function ue(r,f,o,u){let p=[],A=0;r.forEach(h=>{A+=h,p.push(A)});for(let h=0;h<f;h++){let v=u()*A,d=p.findIndex(x=>v<x);d<0&&(d=r.length-1),o[d]+=1}}function Te(r,f,o=Math.random,u=null,p=0){let A=u?Math.round(f*p):0,h=new Array(r.length).fill(0);return ue(r,f-A,h,o),ue(u||r,A,h,o),h.map(v=>v/f)}function Pe(r,f){let o=0;for(let u=0;u<r.length;u++)o+=Math.abs(r[u]-f[u]);return o/2}function fe(r){let f=0;for(let o=0;o<r.length;o++)f+=r[o]>0?1:0;return f}function he(r=()=>{}){let f=Se(),o={truth:f,model:f.slice(),generation:0,sizeIndex:2,shareIndex:0,history:{xs:[0],ys:[20]},budget:0,step:u,reset:p,advance:v,snapshot:A,resume:h,finished:()=>o.generation>=ke||ce[o.shareIndex]===0&&o.model.includes(1),alive:()=>fe(o.model),distance:()=>Pe(o.model,f)};function u(){o.model=Te(o.model,Ie[o.sizeIndex],Math.random,f,ce[o.shareIndex]),o.generation+=1,o.history.xs.push(o.generation),o.history.ys.push(fe(o.model)),r(o.model)}function p(){o.model=f.slice(),o.generation=0,o.history.xs.length=0,o.history.ys.length=0,o.history.xs.push(0),o.history.ys.push(20)}function A(){let{sizeIndex:d,shareIndex:x,model:S,generation:F,history:O}=o;return{sizeIndex:d,shareIndex:x,model:S,generation:F,history:O}}function h(d){return!d||d.sizeIndex!==o.sizeIndex||d.shareIndex!==o.shareIndex?!1:(o.model=d.model,o.generation=d.generation,o.history=d.history,o.budget=0,!0)}function v(d){for(o.budget+=d/1e3*Re;o.budget>=1&&!o.finished();)o.budget-=1,u();return!o.finished()}return o}var gt=512,N=512,ze=400,rt=2.8,Y=rt/20,z=-rt/2,Et=2.3,I=Et/2,At=I-Et,q=1.05,me=12,Ft=.075,de=.018,Mt=.004,bt=.16,Oe=.42,De=.3,Ne=16,Le=8,pe=.05,B=z-.15,lt=I+.06,P=z+rt+.15,ft=[1,2,5,10,20,25,50,100,200,500],$=r=>Number.isInteger(r)?r.toFixed(1):String(r);function Ze(r){let f=Math.min(1.3,340/(.94*Math.max(r,1)));return{target:[0,.3,0],points:[[B-.1,-.05,I+.5],[P+.1,-.05,I+.5],[B-.1,-.03,At-.1],[P+.1+f,-.03,At-.3],[P+.1+f*.6,-.03,I],[B,q+.18,I],[P,q,I],[B,q,At],[P,q,At]],margin:.94,azimuth:.32,elevation:.58,minElevation:.06,sway:.14,period:30}}var _e=`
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
float u = (x - ${$(z)}) / ${$(Y)};
float k = clamp(floor(u), 0.0, ${$(19)});
float into = u - k;
bool left = into < 0.5;
float d = left ? into : 1.0 - into;
float pa = texelFetch(uHistory, ivec2(int(k), row), 0).r;
float pb = texelFetch(uHistory, ivec2(int(clamp(k + (left ? -1.0 : 1.0), 0.0, ${$(19)})), row), 0).r;
float t = clamp((${$(bt)} - d) / ${$(2*bt)}, 0.0, 1.0);
float w = t * t * (3.0 - 2.0 * t);
float dw = 6.0 * t * (1.0 - t) / ${$(2*bt*Y)} * (left ? -1.0 : 1.0);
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
float h = max(tall, ${$(Mt)}) * aFin.y;
float slope = tall > ${$(Mt)} ? p.y * uScale * aFin.y : 0.0;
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
`,Ce=`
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
`;function He(){let r=[z],f=[[1,0,1],[1,0,0],[1,Math.PI/4,0],[1,Math.PI/2,0],[-1,Math.PI/2,0],[-1,Math.PI/4,0],[-1,0,0],[-1,0,1]],o=f.length,u=[],p=[],A=[];for(let h=1;h<20;h++)[-1,-.5,0,.5,1].forEach(v=>r.push(z+(h+v*bt)*Y));r.push(z+rt),r.forEach(h=>f.forEach(([v,d,x])=>{u.push(h,0,0),p.push(v,d,x,0)}));for(let h=0;h<r.length-1;h++)for(let v=0;v<o-1;v++){let d=h*o+v,x=d+o;A.push(d,x,x+1,d,x+1,d+1)}return[[z,-1],[z+rt,1]].forEach(([h,v])=>{let d=u.length/3;u.push(h,0,0),p.push(0,0,1,v),f.forEach(([x,S,F])=>{u.push(h,0,0),p.push(x,S,F,v)});for(let x=0;x<o-1;x++){let S=d+1+x;v<0?A.push(d,S,S+1):A.push(d,S+1,S)}}),{positions:new Float32Array(u),normals:new Float32Array(u.length),indices:new Uint16Array(A),extra:new Float32Array(p)}}function ve(r,f,o,u){for(let p=0;p<3;p++)r[p]=f[p]+(o[p]-f[p])*u;return r}var Bt=(r,f,o)=>{let u=Math.max(0,Math.min(1,(o-r)/(f-r)));return u*u*(3-2*u)};function We(r,f){let{gl:o}=r,u=new Float32Array(gt*20),p=new Int32Array(N),A=new Int32Array(N),h=new Float32Array(N),v=new Float32Array(N),d=new Float32Array(N),x=new Float32Array(N),S=new Float32Array(N),F=new Uint8Array(N),O=new Float32Array(N),k=new Float32Array(N),ht=new Float32Array(N),It=[p,A,h,v,d,x,S,F,O,k,ht],L=new Float32Array(N*8),T=new Float32Array(1),Ut=new Float32Array(1),J=new Float32Array(4),H={fin:-1,category:0},mt=new Int32Array(32),i={old:new Float32Array(3),recent:new Float32Array(3),front:new Float32Array(3),hover:new Float32Array(3),plate:new Float32Array(3),outline:new Float32Array(3),muted:new Float32Array(3),mark:new Float32Array(3),label:new Float32Array(3),surface:new Float32Array(3),line:new Float32Array(3),cardInk:new Float32Array(3),cardMuted:new Float32Array(3),accent:new Float32Array(3),stage:new Float32Array(3)},dt=ie(r,le(1,1,1,.02,3),1),Q=Gt(r,61),tt=Gt(r,64),_=r.text.batch(160),W=r.text.batch(80),it={world:!1,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:.16},ct={world:!1,pixels:!0,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:0},w=0,pt=0,et=0,vt=!1,yt=!0,at=0,ut=Et/me,st=Ft,Vt=de,kt=0,Rt=1,C=-1,St=0,G=-1,Tt=0,j=f.running,D=!0,ot=!0,Pt=!0,wt=0,zt=pe,nt=null,b=he(t=>Yt(t));b.sizeIndex=f.config.size,b.shareIndex=f.config.share,r.floor.height=-.05,r.floor.footprint=[0,I,rt/2+.1,.16],r.floor.contact=.4,r.floor.reach=.3,r.floor.pool=3.2,r.floor.shadowReach=1.4,r.bounds.center=[0,.4,0],r.bounds.radius=2.25;function $t(t,e){for(let n=0;n<20;n++)u[t*20+n]=e[n];et<mt.length?(mt[et]=t,et+=1):vt=!0}function Ot(t){for(let e=t;e<w-1;e++)for(let n=0;n<It.length;n++)It[n][e]=It[n][e+1];w-=1,C=C===t?-1:C>t?C-1:C,G=G===t?-1:G>t?G-1:G}function Ge(){for(let t=0;t<w;t++)if(!F[t])return t;return 0}function Dt(){for(let t=w-1;t>=0;t--)if(!F[t])return t;return 0}function Yt(t,e=b.generation){let n=0;for(let l=0;l<w;l++)n+=F[l]?0:1;if(n>=ze){let l=1;for(;F[l];)l+=1;Ot(l)}else if(w>=N){let l=1;for(;!F[l];)l+=1;Ot(l)}pt=pt%(gt-1)+1,$t(pt,t);let s=w,m=r.still?1:0;p[s]=pt,A[s]=e,h[s]=m,v[s]=0,d[s]=0,x[s]=m,S[s]=0,F[s]=0,O[s]=m,k[s]=I,ht[s]=0,w+=1;for(let l=0;l<20;l++)at=Math.max(at,t[l]);ot=!0,D=!0}function ye(t){t.forEach(e=>Yt(e.model,e.generation));for(let e=0;e<w;e++)h[e]=1,v[e]=w-1-e,x[e]=e===w-1?1:0}function Nt(){b.reset();for(let t=1;t<w;t++)F[t]=1,S[t]=0;r.still&&(w=Math.min(w,1)),C=-1,G=-1,at=Math.max(...b.truth),Pt=!0,wt=0,ot=!0,D=!0}function we(t){let e=r.still,n=!1,s=!1;for(let a=w-1;a>=1;a--)F[a]&&(O[a]=e?0:Math.max(0,O[a]-t/De),n=!0,O[a]<=0&&Ot(a));let m=Dt(),l=0;for(let a=w-1;a>=0;a--)F[a]||(e?(jt(v,d,a,l),h[a]=1):(n=Xt(v,d,a,l,Ne,t)||n,h[a]<1&&(h[a]=Math.min(1,h[a]+t/Oe),n=!0)),l+=1);let c=q/Math.max(at,.2);e?jt(T,Ut,0,c):n=Xt(T,Ut,0,c,Le,t,.001)||n;let M=v[0];ut=Et/Math.max(M,me),st=Math.min(Ft,ut),Vt=de*Bt(Ft,Ft*2.2,ut);let y=I-M*ut-.16,g=(I+.16-y)/2;Math.abs(g-kt)>1e-4&&(kt=g,dt.set(0,0,-.025,y+g,0,rt/2+.1,.025,g,0,i.plate[0],i.plate[1],i.plate[2],.62),r.floor.footprint[1]=y+g,r.floor.footprint[3]=g,n=!0);for(let a=0;a<w;a++){let R=a===m?1:0,X=a===C||a===G?1:0;x[a]=e?R:Wt(x[a],R,10,t),S[a]=e?X:Wt(S[a],X,14,t),s=s||Math.abs(x[a]-R)>.001||Math.abs(S[a]-X)>.001,F[a]||(O[a]=Bt(0,.35,h[a]),k[a]=I-v[a]*ut,ht[a]=v[a]/Math.max(M,1))}let U=A[m]-A[0];Rt=ft[ft.length-1];for(let a=0;a<ft.length;a++)if(U/ft[a]<=6){Rt=ft[a];break}return n?2:s?1:0}function xe(){let t=0;for(let e=0;e<w;e++){let n=e*8;L[n]=k[e],L[n+1]=O[e],L[n+2]=F[e]?1:Bt(.18,.9,h[e]),L[n+3]=ht[e],L[n+4]=p[e],L[n+5]=F[e]?p[e]:t,L[n+6]=S[e],L[n+7]=x[e],F[e]||(t=p[e])}yt=!0}function Lt(t,e){let n=t*8,s=u[L[n+5]*20+e],m=u[p[t]*20+e];return Math.max((s+(m-s)*L[n+2])*T[0],Mt)*O[t]}function Kt(t,e){let n=1/0;if(H.fin=-1,Math.abs(e[2])<1e-6)return!1;for(let s=0;s<w;s++){if(F[s]||O[s]<.5)continue;let m=(k[s]+st/2-t[2])/e[2],l=(k[s]-st/2-t[2])/e[2],c=Math.max(0,Math.min(m,l)),M=Math.max(m,l);if(!(M<0||c>=n))for(let y=0;y<=2;y++){let g=c+(M-c)*y/2,U=t[0]+g*e[0],a=t[1]+g*e[1],R=Math.floor((U-z)/Y);if(R>=0&&R<20&&a>=0&&a<=Lt(s,R)){n=g,H.fin=s,H.category=R;break}}}return H.fin>=0}let Zt=()=>C>=0?C:G,qt=()=>C>=0?St:Tt;function ge(){let[t,e,n]=i.outline,s=I+st/2+.004,m=0;for(let c=0;c<20;c++){let M=z+(c+.08)*Y,y=z+(c+.92)*Y,g=Math.max(b.truth[c]*T[0],Mt);Q.set(m++,M,0,s,M,g,s,1.5,t,e,n,.8),Q.set(m++,M,g,s,y,g,s,1.5,t,e,n,.8),Q.set(m++,y,g,s,y,0,s,1.5,t,e,n,.8)}let l=Zt();if(l>=0){let c=qt(),M=Lt(l,c),y=k[l]+st/2+.003;Q.set(m++,z+(c+.04)*Y,M,y,z+(c+.96)*Y,M,y,2.5,i.mark[0],i.mark[1],i.mark[2],1)}Q.count=m}let _t=.1;function Ae(){let t=r.camera,e=r.height/2/Math.tan(t.fov/2)/t.distance,n=q/T[0]>.5?.2:.1;n*T[0]*e<16&&(n*=2),n!==_t&&(_t=n,D=!0)}function Ct(){return _t}function Jt(){let t=Ct();return Math.floor(q/T[0]/t+1e-6)*t}function Qt(t){return!F[t]&&O[t]>=.5&&(t===0||t===Dt()||A[t]%Rt===0)}function Fe(){let[t,e,n]=i.muted,s=Ct(),m=Jt(),l=0;tt.set(l++,B,0,lt,B,m*T[0],lt,1.5,t,e,n,.8);for(let c=0;c<=m+1e-6;c+=s)tt.set(l++,B-.04,c*T[0],lt,B+.04,c*T[0],lt,1.5,t,e,n,.8);tt.set(l++,P,0,I,P,0,k[0],1.5,t,e,n,.8);for(let c=0;c<w&&l<64;c++)Qt(c)&&tt.set(l++,P-.04,0,k[c],P+.04,0,k[c],1.5,t,e,n,.8);tt.count=l}function be(t,e){let n=11*r.ratio,s=i.label,m=Ct(),l=Jt(),c=26*r.ratio,M=-1e9,y=-1e9;_.clear(),_.text("p",B,l*T[0]+.14,lt,n*1.1,s,.5,-.36,1);for(let a=0;a<=l+1e-6;a+=m)_.number(a,1,B-.07,a*T[0],lt,n,s,1,-.36,1);_.text("most common",0,-.05,I+.4,n,s,1+.6/_.width("most common"),-.36,1),_.text("\u2192",0,-.05,I+.4,n,s,0,-.36,1),_.text("rarest category",0,-.05,I+.4,n,s,-.6/_.width("rarest category"),-.36,1),xt(J,r.camera.viewProj,P+.1,0,k[0]);let g=(J[0]*.5+.5)*t,U=(J[1]*.5+.5)*e;for(let a=w-1;a>=1;a--){if(!Qt(a))continue;xt(J,r.camera.viewProj,P+.1,0,k[a]);let R=(J[0]*.5+.5)*t,X=(J[1]*.5+.5)*e;Math.hypot(R-M,X-y)>=c&&Math.hypot(R-g,X-U)>=c&&(_.number(A[a],0,P+.1,0,k[a],n,s,0,-.36,1),M=R,y=X)}_.number(0,0,P+.1,0,k[0],n,s,0,-.36,1),_.text("generation",P+.1,0,k[0]-.3,n,s,0,-.36,1),it.screenWidth=t,it.screenHeight=e}function Ee(t,e){let n=Zt();if(W.clear(),n<0)return;let s=qt(),m=xt(J,r.camera.viewProj,z+(s+.5)*Y,Lt(n,s),k[n]);if(m[3]<=0)return;let l=r.ratio,c=11*l,M=13*l,y=9*l,g=178*l,U=66*l,a=Math.max(6*l,Math.min(t-g-6*l,(m[0]*.5+.5)*t-g/2)),R=Math.max(6*l,Math.min(e-U-6*l,(m[1]*.5+.5)*e+14*l)),X=R+U-y-c*.8,Ht=R+y+27*l,ee=R+y+8*l,V=a+y;W.panel(a,R,0,0,0,g,U,8*l,i.surface,.95,!0),V+=W.text("Generation ",V,X,0,c,i.cardMuted,0,-.1,1)*c,V+=W.number(A[n],0,V,X,0,c,i.cardMuted,0,-.1,1)*c,(n===Dt()||n===0)&&W.text(n===0?", the original":", the newest",V,X,0,c,i.cardMuted,0,-.1,1),V=a+y,V+=W.text("Category ",V,Ht,0,c,i.cardInk,0,-.36,1)*c,W.number(s+1,0,V,Ht,0,c,i.cardInk,0,-.36,1),W.number(u[p[n]*20+s],3,a+g-y,Ht,0,M,i.accent,1,-.36,1),W.text("Original",a+y,ee,0,c,i.cardMuted,0,-.36,1),W.number(b.truth[s],3,a+g-y,ee,0,c,i.cardMuted,1,-.36,1)}function te(){let t=r.colors,e=r.dark;K(t.blue,i.front),K(e?t.surface3:"#ffffff",i.stage),ve(i.recent,i.front,i.stage,e?.45:.3),ve(i.old,i.front,i.stage,e?.8:.82),K(e?t.yellow:t.violet,i.hover),i.hover[0]*=e?.9:.35,i.hover[1]*=e?.9:.35,i.hover[2]*=e?.9:.35,K(t.surface3,i.plate),K(e?"#cbd5e1":t.ink,i.outline),K(t.muted,i.muted),K(e?t.yellow:t.violet,i.mark),Z(t.muted,i.label),Z(t.surface2,it.halo),it.halo[3]=.9,Z(t.surface,i.surface),Z(t.axis,i.line),Z(t.ink,i.cardInk),Z(t.muted,i.cardMuted),Z(t.blue,i.accent),ct.halo.set(i.line),ct.halo[3]=1,kt=0,dt.count=1,D=!0}function Me(){let{history:t}=b;r.send({type:"state",generation:b.generation,alive:b.alive(),distance:b.distance(),xs:t.xs.slice(wt),ys:t.ys.slice(wt),cleared:Pt}),wt=t.xs.length,Pt=!1,ot=!1,zt=0}return $t(0,b.truth),et=0,h[0]=1,O[0]=1,x[0]=1,k[0]=I,w=1,at=Math.max(...b.truth),b.resume(f.state)&&ye(f.state.ridges),T[0]=q/at,te(),{drawsFloor:!0,state(){let t=[];for(let e=1;e<w;e++)F[e]||t.push({generation:A[e],model:u.slice(p[e]*20,(p[e]+1)*20)});return{...b.snapshot(),ridges:t}},gpu(){let t=oe(o,o.ARRAY_BUFFER,L.byteLength,o.DYNAMIC_DRAW);nt={buffer:t,ridges:re(o,He(),{buffer:t,stride:32,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16}]}),program:r.program({vertex:_e,fragment:Ce,samplers:{uHistory:2},shadow:!0}),history:se(o,{width:20,height:gt,internalFormat:o.R32F,format:o.RED,type:o.FLOAT,filter:o.NEAREST,data:u})},dt.gpu(),Q.gpu(),tt.gpu(),et=0,vt=!1,yt=!0,D=!0},theme:te,motion(){D=!0},message(t){switch(t.type){case"config":b.sizeIndex=t.size,b.shareIndex=t.share,Nt();break;case"step":j=!1,b.step();break;case"reset":j=!1,Nt();break;case"run":j=t.running,j&&b.finished()&&Nt();break;default:}ot=!0,D=!0},hover(t,e){let n=t&&Kt(t,e)?H.fin:-1;(n!==C||n>=0&&H.category!==St)&&(C=n,St=H.category,D=!0)},tap(t,e){Kt(t,e)&&(H.fin!==G||H.category!==Tt)?(G=H.fin,Tt=H.category):G=-1,D=!0},update(t){let e=j;j&&(j=b.advance(t*1e3),ot=!0);let n=we(t);return Ae(),(n||D)&&(xe(),ge(),Fe()),(n===2||D)&&r.shadowsMoved(),zt+=t,ot&&(!j||zt>=pe)&&Me(),e&&!j&&r.send({type:"running",running:!1}),D=!1,j||n>0||ot},draw(t){if(!nt)return;let e=t==="shadow",n=e?nt.program.shadow:nt.program.color,s=n.uniforms;if(dt.draw(t),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,nt.history),vt)o.texSubImage2D(o.TEXTURE_2D,0,0,0,20,gt,o.RED,o.FLOAT,u);else for(let m=0;m<et;m++)o.texSubImage2D(o.TEXTURE_2D,0,0,mt[m],20,1,o.RED,o.FLOAT,u,mt[m]*20);vt=!1,et=0,yt&&(ne(o,nt.buffer,L,w*8),yt=!1),o.useProgram(n.program),o.uniform1i(s.uHistory,2),o.uniform1f(s.uScale,T[0]),o.uniform1f(s.uThick,st),o.uniform1f(s.uBevel,Vt),e||(o.uniform3fv(s.uOld,i.old),o.uniform3fv(s.uNew,i.recent),o.uniform3fv(s.uFront,i.front),o.uniform3fv(s.uHover,i.hover),o.uniform3fv(s.uPlate,i.plate),o.uniform1f(s.uGlow,r.dark?1.6:0)),ae(o,nt.ridges,w),!e&&(r.drawFloor(),Q.draw(),tt.draw())},overlay(t,e){be(t,e),_.draw(it),Ee(t,e),ct.screenWidth=t,ct.screenHeight=e,W.draw(ct)},resize(){D=!0}}}export{Ze as camera,We as default};
