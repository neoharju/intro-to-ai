import{b as Ot}from"./chunk-ZF5KWJOX.js";import{a as Dt}from"./chunk-XIOW4H6Y.js";import{i as he,j as H,k as U,l as vt,m as St,q as de,s as me,t as pe,x as Zt,y as we}from"./chunk-SMGDX6LF.js";var Jt=[4,8,16,32,64,128,256,512],_e=[[0,-1],[1,0],[0,1],[-1,0]];function ve(l){let u=l%100;return u>=11&&u<=13?"th":["th","st","nd","rd","th","th","th","th","th","th"][l%10]}var Kt=class{constructor(){this.items=[]}get size(){return this.items.length}less(u,i){return u.key<i.key||u.key===i.key&&u.seq<i.seq}push(u){let i=this.items;i.push(u);let p=i.length-1;for(;p>0;){let h=p-1>>1;if(!this.less(i[p],i[h]))break;[i[p],i[h]]=[i[h],i[p]],p=h}}pop(){let u=this.items,i=u[0],p=u.pop();if(u.length){u[0]=p;let h=0;for(;;){let m=2*h+1,_=m+1,F=h;if(m<u.length&&this.less(u[m],u[F])&&(F=m),_<u.length&&this.less(u[_],u[F])&&(F=_),F===h)break;[u[h],u[F]]=[u[F],u[h]],h=F}}return i}};function ze(l){if(l==="bfs"){let u=[],i=0;return{get size(){return u.length-i},push:p=>u.push(p),pop:()=>u[i++]}}if(l==="dfs"){let u=[];return{get size(){return u.length},push:i=>u.push(i),pop:()=>u.pop()}}return new Kt}function Ut(l,u,i,p){let{cols:h,cells:m}=l,_=i%h,F=Math.floor(i/h),Y=d=>Math.abs(d%h-_)+Math.abs(Math.floor(d/h)-F),xt=(d,M)=>p==="dijkstra"?M:p==="greedy"?Y(d):M+Y(d),j=ze(p),ut=new Int32Array(m.length).fill(-1),ft=new Float64Array(m.length).fill(1/0),tt=new Float64Array(m.length).fill(1/0),q=new Int32Array(m.length).fill(-1),I=new Uint16Array(m.length),Bt=0,et=0,O=null,a=(d,M,w)=>{j.push({node:d,cost:M,from:w,key:xt(d,M),seq:Bt++}),I[d]+=1,tt[d]=Math.min(tt[d],M)};a(u,0,-1);function ht(d){let M=d%h,w=Math.floor(d/h),S=[];return _e.forEach(([A,D])=>{let dt=M+A,ot=w+D;if(dt>=0&&ot>=0&&dt<h&&ot<l.rows){let Mt=ot*h+dt;m[Mt]!==1&&S.push(Mt)}}),S}function X(){if(O)return-1;if(j.size===0)return O={found:!1},-1;let d=j.pop();return I[d.node]-=1,q[d.node]>=0?d.node:(q[d.node]=et++,ut[d.node]=d.from,ft[d.node]=d.cost,d.node===i?(O={found:!0,path:bt(i),cost:d.cost},d.node):(ht(d.node).forEach(M=>{q[M]<0&&a(M,d.cost+(m[M]===2?5:1),d.node)}),d.node))}function bt(d){let M=[];for(let w=d;w>=0;w=ut[w])M.push(w);return M.reverse()}function At(){for(;!O;){let d=X();if(d>=0&&q[d]===et-1)return d}return-1}return{step:X,advance:At,run(){for(;!O;)X();return O},get result(){return O},get expanded(){return et},get listSize(){return j.size},order:q,inList:I,cost:ft,seen:tt,h:Y}}var L=351,W=.455,Qt=.06,Q=0,yt=.28,Ae=.36,te=.12,Oe=.06,De=.05,Me=.22,ee=.72,Nt=.56,J=.105,Gt=te+Me+J+.012,Ue=.7,Ge=14,Ne=1.2,Be=9,He=320,$e=18,xe=110,Ve=50,je=26,G=l=>l%27-26/2,N=l=>Math.floor(l/27)-12/2,ct=l=>Number.isInteger(l)?l.toFixed(1):String(l),$=27/2+Ae,V=13/2+Ae;function no(l){let u=l<560;return{target:[0,.2,0],points:[[-$,Q-yt,-V],[$,Q-yt,-V],[-$,Q-yt,V],[$,Q-yt,V],[-$,ee,-V],[$,ee,-V],[-$,Nt,V],[$,Nt,V]],margin:u?.99:.97,azimuth:u?0:-.12,elevation:u?1.16:1,minElevation:.3,sway:.05,period:32}}var Ye=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 3) in vec4 aCell;
layout(location = 4) in vec4 aSearch;
layout(location = 5) in vec4 aState;
out vec3 vWorld;
out vec3 vNormal;
out vec2 vLocal;
flat out vec4 vCell;
flat out vec4 vSearch;
flat out vec4 vState;
void main() {

float y = aPosition.y > 0.0 ? aCell.z - ${ct(Qt)} + (aPosition.y - 1e-4) : ${ct(Q-.04+Qt)} + (aPosition.y + 1e-4);
vec3 world = vec3(aCell.x + aPosition.x, y, aCell.y + aPosition.z);
vWorld = world;
vNormal = aNormal;
vLocal = aPosition.xz;
vCell = aCell;
vSearch = aSearch;
vState = aState;
#ifdef SHADOW
gl_Position = uLightViewProj * vec4(world, 1.0);
#else
gl_Position = uViewProj * vec4(world, 1.0);
#endif
}
`,qe=`
in vec3 vWorld;
in vec3 vNormal;
in vec2 vLocal;
flat in vec4 vCell;
flat in vec4 vSearch;
flat in vec4 vState;
uniform vec3 uRamp[16];
uniform vec3 uFree;
uniform vec3 uWall;
uniform vec3 uMud;
uniform vec3 uHatch;
uniform vec3 uFrontier;
uniform vec3 uStart;
uniform vec3 uGoal;
uniform vec3 uInk;
uniform vec3 uHighlight;
uniform vec3 uFlash;


uniform vec3 uGlow;
uniform float uExpanded;

vec3 ramp(float t) {
float x = clamp(t, 0.0, 1.0) * 15.0;
float i = min(floor(x), 14.0);
int k = int(i);
return toLinear(mix(uRamp[k], uRamp[k + 1], x - i));
}

float band(float d, float a, float b) {
float w = max(fwidth(d), 1e-4);
return smoothstep(a - w, a + w, d) * (1.0 - smoothstep(b - w, b + w, d));
}
void main() {
vec3 n = normalize(vNormal);
vec3 v = normalize(uCamera.xyz - vWorld);
float onTop = smoothstep(0.55, 0.92, n.y);
int kind = int(vCell.w + 0.5);
int endpoint = int(vState.y + 0.5);
float edge = max(abs(vLocal.x), abs(vLocal.y));
float lift = clamp((vWorld.y - ${ct(Q)}) / 0.25, 0.0, 1.0);
Material m;
m.albedo = uFree;
m.roughness = 0.46;
m.metalness = 0.0;
m.emissive = vec3(0.0);

m.ao = mix(mix(0.45, 1.0, sqrt(lift)), 1.0, onTop);
if (kind == 1) {
m.albedo = uWall;
m.roughness = 0.78;
} else if (kind == 2) {

float u = (vWorld.x - vWorld.z) * 3.4;
float w = max(fwidth(u), 1e-4);
float stripe = smoothstep(0.38 - w, 0.38 + w, fract(u)) * (1.0 - smoothstep(0.62 - w, 0.62 + w, fract(u)));
m.albedo = mix(uMud, uHatch, stripe * mix(0.55, 1.0, onTop));
m.roughness = mix(0.7, 0.3, onTop);
}
if (kind != 1 && vSearch.w > 0.0) {

m.albedo = mix(m.albedo, ramp(vSearch.x / max(1.0, uExpanded - 1.0)), vSearch.w * (kind == 2 ? 0.75 : 1.0));
}

m.albedo = mix(m.albedo, uFrontier, vSearch.z * uGlow.z);
m.emissive += uFlash * vSearch.z * mix(0.55, 1.0, onTop);

float border = (band(edge, ${ct(W-.13)}, 1.0) * onTop + (1.0 - onTop) * 0.4) * vSearch.y;
m.albedo = mix(m.albedo, uFrontier, border);
m.emissive += uFrontier * uGlow.x * border;
if (endpoint > 0) {
vec3 c = endpoint == 1 ? uStart : uGoal;
m.albedo = c;
m.roughness = 0.34;
m.emissive = c * uGlow.y * mix(0.35, 1.0, onTop);
}

m.albedo = mix(m.albedo, uInk, vState.z * band(edge, ${ct(W-.12)}, ${ct(W-.055)}) * onTop);

m.emissive += uHighlight * vState.x * (smoothstep(${ct(W-.12)}, ${ct(W-.01)}, edge) * onTop + (1.0 - onTop) * 0.18);
writeColor(shade(m, vWorld, n, v, shadowAt(vWorld, n)), 1.0);
}
`;function Xe(l){let u=[],i=[],p=[];for(let h=0;h<=l;h++){let m=h/l*2*Math.PI,_=Math.cos(m),F=Math.sin(m);u.push(_,F,-.5,_,F,.5),i.push(_,F,0,_,F,0)}for(let h=0;h<l;h++){let m=2*h;p.push(m,m+2,m+1,m+1,m+2,m+3)}return{positions:new Float32Array(u),normals:new Float32Array(i),indices:new Uint16Array(p),extra:null}}function be(l,u,i){return .2126*vt(l)+.7152*vt(u)+.0722*vt(i)}function Tt(l,u,i){return l[0]=vt(u[0])*i,l[1]=vt(u[1])*i,l[2]=vt(u[2])*i,l}function Ze(l,u){let{gl:i}=l,p={cols:27,rows:13,cells:Uint8Array.from(u.cells)},h=new Float32Array(L*12),m=new Float32Array(L),_=new Float32Array(L),F=new Float32Array(L),Y=new Float32Array(L),xt=new Float32Array(L),j=new Float32Array(L),ut=new Float32Array(L),ft=new Float32Array(L),tt=new Float32Array(L),q=new Float64Array(L).fill(-1e9),I=new Float32Array(48),Bt=new Float32Array(4),et=new Float32Array(3),O=new Float32Array(3),a={free:new Float32Array(3),plinth:new Float32Array(3),wall:new Float32Array(3),mud:new Float32Array(3),hatch:new Float32Array(3),frontier:new Float32Array(3),start:new Float32Array(3),goal:new Float32Array(3),ink:new Float32Array(3),path:new Float32Array(3),highlight:new Float32Array(3),flash:new Float32Array(3),glow:new Float32Array(3),lights:new Float32Array(9),inkText:new Float32Array(3),white:new Float32Array(3),onStart:new Float32Array(3),onGoal:new Float32Array(3),surface:new Float32Array(3),line:new Float32Array(3),cardInk:new Float32Array(3),muted:new Float32Array(3),accent:new Float32Array(3)},ht={world:!0,right:new Float32Array(3),up:new Float32Array(3),halo:new Float32Array(4),haloWidth:0},X={world:!1,pixels:!0,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:0},bt=Dt(l,Zt($,yt/2,V,.16,4),1),At=Dt(l,Xe(18),L),d=Dt(l,we(1,22,12),L),M=l.text.batch(1200),w=l.text.batch(140),S=u.start,A=u.goal,D=u.algorithm,dt=u.speed,ot=u.tool,Mt=0,c=null,B=-1,z=0,gt=0,Z=!1,mt=0,Ht=-1e9,R=!0,It=!0,pt=!0,Rt=!1,oe=-1/0,rt=0,$t=-1,Pt=-1,Wt=-1,re="",nt=null,at=-1,Vt=0,_t=0,ne=-1,ae=-1,jt="",K=null,Ft=null;l.floor.height=Q-yt,l.floor.footprint=[0,0,$,V],l.floor.contact=.42,l.floor.reach=.35,l.floor.pool=9,l.floor.shadowReach=1.5,l.bounds.center=[0,.15,0],l.bounds.radius=Math.hypot($,V)+.2,l.lightCount=3;function Et(){let t=c?c.order:null,o=c?c.inList:null;for(let e=0;e<L;e++){let r=p.cells[e],n=t!==null&&t[e]>=0,f=o!==null&&o[e]>0&&!n;xt[e]=n?1:0,ut[e]=f?1:0,e===S||e===A?F[e]=Nt:r===1?F[e]=ee:F[e]=(r===2?Oe:te)+(n?Me:f?De:0)}R=!0}function ge(t){let o=l.still,e=Math.min(8,Math.ceil(t*120)),r=t/Math.max(1,e),n=c&&!c.result,f=!1;for(let s=0;s<L;s++){let x=s===Pt||s===Wt?1:0,E=n&&s===B?1:0,T=m[s],b=_[s],g=F[s];if(o||Math.abs(T-g)<1e-4&&Math.abs(b)<.001)T=g,b=0;else{for(let k=0;k<e;k++)b+=(He*(g-T)-$e*b)*r,T+=b*r;f=!0}m[s]=T,_[s]=b,Y[s]=o?xt[s]:St(Y[s],xt[s],12,t),j[s]=o?ut[s]:St(j[s],ut[s],14,t),ft[s]=o?x:St(ft[s],x,14,t),tt[s]=o?E:St(tt[s],E,18,t),f=f||Math.abs(Y[s]-xt[s])>.001||Math.abs(j[s]-ut[s])>.001||Math.abs(ft[s]-x)>.001||Math.abs(tt[s]-E)>.001}return f}function le(){return Math.min(Be,Math.max(Ne,Jt[dt-1]/Ge))}function Fe(){let t=l.still,o=c?c.order:null,e=le();for(let r=0;r<L;r++){let n=12*r,f=t?0:Math.exp(-(mt-q[r])*e);h[n]=G(r),h[n+1]=N(r),h[n+2]=m[r],h[n+3]=p.cells[r],h[n+4]=o!==null?o[r]:-1,h[n+5]=j[r],h[n+6]=f>.004?f:0,h[n+7]=Y[r],h[n+8]=ft[r],h[n+9]=r===S?1:r===A?2:0,h[n+10]=tt[r]}It=!0}function Se(){let t=c&&c.result,o=0,e=0;if(K=null,t&&t.found&&z>0){let{path:r}=t,n=r.length-1,f=n*z,s=l.dark?2.4:.28,[x,E,T]=a.path;for(let b=0;b<n&&b<f;b++){let g=Math.min(1,f-b),k=G(r[b]),C=N(r[b]),y=G(r[b+1]),lt=N(r[b+1]),st=Math.sign(y-k),v=Math.sign(lt-C);b===0&&(k+=st*W,C+=v*W),b===n-1&&(y-=st*W,lt-=v*W);let it=k+(y-k)*g,wt=C+(lt-C)*g,Ct=Math.abs(it-k)+Math.abs(wt-C);At.set(o,(k+it)/2,Gt,(C+wt)/2,st?Math.PI/2:0,J,J,Ct,s,x,E,T,.3),o+=1,g>=1&&b<n-1?(d.set(e,y,Gt,lt,0,J,J,J,s,x,E,T,.3),e+=1):g<1&&(K=[it,wt],d.set(e,it,Gt,wt,0,J*1.35,J*1.35,J*1.35,s*1.8,x,E,T,.25),e+=1)}}At.count=o,d.count=e}function ke(t,o){let e=Math.min(1,t/Math.max(1,o-1))*15,r=Math.min(14,Math.floor(e)),n=e-r,f=3*r;return be(I[f]+(I[f+3]-I[f])*n,I[f+1]+(I[f+4]-I[f+1])*n,I[f+2]+(I[f+5]-I[f+2])*n)>.25?a.inkText:a.white}function Le(t){return D==="dijkstra"?c.seen[t]:D==="greedy"?c.h(t):D==="astar"?c.seen[t]+c.h(t):-1}function Ee(){if(M.clear(),M.text("S",G(S),m[S]+.004,N(S),.62,a.onStart,.5,-.36,1),M.text("G",G(A),m[A]+.004,N(A),.62,a.onGoal,.5,-.36,1),!c||rt<.01)return;let{order:t,inList:o}=c,e=c.expanded,r=l.dark?a.white:a.inkText;for(let n=0;n<L;n++)if(!(n===S||n===A||p.cells[n]===1)){if(t[n]>=0){let f=t[n]+1;M.number(f,0,G(n),m[n]+.004,N(n),f>=100?.25:.3,ke(t[n],e),.5,-.36,rt*Y[n])}else if(o[n]>0){let f=Le(n);f>=0&&M.number(f,0,G(n),m[n]+.004,N(n),f>=100?.25:.3,r,.5,-.36,rt*j[n])}}}function Te(t){let o=`Row ${Math.floor(t/27)+1}, column ${t%27+1}`,e=p.cells[t];return e===1?`${o} \xB7 wall`:`${o}${t===S?" \xB7 start":t===A?" \xB7 goal":""}${e===2?` \xB7 mud, a move into it costs ${5}`:""}`}function Ie(t,o){let e=Wt>=0?Wt:Pt;if(w.clear(),e<0||nt)return;(e!==ne||_t!==ae)&&(ne=e,ae=_t,jt=Te(e));let r=he(Bt,l.camera.viewProj,G(e),m[e]+.12,N(e));if(r[3]<=0)return;let n=l.ratio,f=11*n,s=12.5*n,x=9*n,E=18*n,T=p.cells[e]===1?0:2,b=Math.max(w.width(jt)*f,T?196*n:0)+2*x,g=f+T*E+2*x,k=Math.max(6*n,Math.min(t-b-6*n,(r[0]*.5+.5)*t-b/2)),C=Math.max(6*n,Math.min(o-g-6*n,(r[1]*.5+.5)*o+16*n)),y=C+g-x-f*.8;if(w.panel(k,C,0,0,0,b,g,8*n,a.surface,.95,!0),w.text(jt,k+x,y,0,f,a.muted,0,-.1,1),!T)return;let lt=c&&c.order[e]>=0,st=c&&!lt?c.inList[e]:0,v=k+x;if(y-=E,lt){let fe=c.order[e]+1;v+=w.text("Visited ",v,y,0,s,a.cardInk,0,-.1,1)*s,v+=w.number(fe,0,v,y,0,s,a.cardInk,0,-.1,1)*s,w.text(ve(fe),v,y,0,s,a.cardInk,0,-.1,1)}else st?(v+=w.text("In node_list",v,y,0,s,a.cardInk,0,-.1,1)*s,st>1&&(v+=w.text(" \xD7",v,y,0,s,a.muted,0,-.1,1)*s,w.number(st,0,v,y,0,s,a.muted,0,-.1,1))):w.text("Not visited",v,y,0,s,a.cardInk,0,-.1,1);let it=lt?c.cost[e]:st?c.seen[e]:1/0,wt=Math.abs(e%27-A%27)+Math.abs(Math.floor(e/27)-Math.floor(A/27)),Ct=Number.isFinite(it);y-=E,v=k+x,Ct&&(v+=w.text("cost ",v,y,0,s,a.muted,0,-.1,1)*s,v+=w.number(it,0,v,y,0,s,D==="dijkstra"?a.accent:a.cardInk,0,-.1,1)*s,v+=w.text("   ",v,y,0,s,a.muted,0,-.1,1)*s),v+=w.text("h ",v,y,0,s,a.muted,0,-.1,1)*s,v+=w.number(wt,0,v,y,0,s,D==="greedy"?a.accent:a.cardInk,0,-.1,1)*s,Ct&&D==="astar"&&(v+=w.text("   cost + h ",v,y,0,s,a.muted,0,-.1,1)*s,w.number(it+wt,0,v,y,0,s,a.accent,0,-.1,1))}function se(){let t=l.colors,o=l.dark,e=l.studio.exposure,r=new Float32Array(3);H(o?t.surface3:t.surface,a.free),H(o?t.surface:t.grid,a.plinth),H(t.wall,a.wall),H(t.mud,a.mud),H(t.mudHatch,a.hatch),H(t.yellow,a.frontier),H(t.blue,a.start),H(t.violet,a.goal),H(t.ink,a.ink),H(t.orange,a.path),Tt(a.highlight,U(t.violet,r),o?3:1.4),Tt(a.flash,U(o?"#fff1cc":t.yellow,r),o?3.2:.08),a.glow[0]=o?1.5:0,a.glow[1]=o?.7:.1,a.glow[2]=o?.12:.85,Tt(a.lights.subarray(0,3),U("#fff4d6",r),o?1.4:0),Tt(a.lights.subarray(3,6),U(t.violet,r),o?1.6:0),Tt(a.lights.subarray(6,9),U(t.orange,r),o?2.2:0),Ot(t.ink,e).forEach((n,f)=>{a.inkText[f]=n}),Ot(o?"#e2e8f0":"#ffffff",e).forEach((n,f)=>{a.white[f]=n}),[[t.blue,a.onStart],[t.violet,a.onGoal]].forEach(([n,f])=>{U(n,r),Ot(be(r[0],r[1],r[2])>.25?t.surface:"#ffffff",e).forEach((s,x)=>{f[x]=s})}),bt.set(0,0,Q-yt/2,0,0,1,1,1,0,a.plinth[0],a.plinth[1],a.plinth[2],.62),bt.count=1,U(t.surface,a.surface),U(t.axis,a.line),U(t.ink,a.cardInk),U(t.muted,a.muted),U(o?t.yellow:t.violet,a.accent),X.halo.set(a.line),X.halo[3]=1,R=!0}function ie(t){I.set(t),R=!0}function Yt(t,o){let e=-1,r=1/0;for(let n=0;n<L;n++){et[0]=G(n)-W,et[1]=Q,et[2]=N(n)-W,O[0]=G(n)+W,O[1]=m[n],O[2]=N(n)+W;let f=0,s=1/0;for(let x=0;x<3;x++){let E=(et[x]-t[x])/o[x],T=(O[x]-t[x])/o[x];f=Math.max(f,Math.min(E,T)),s=Math.min(s,Math.max(E,T))}f<=s&&f<r&&(r=f,e=n)}return e>=0?e:ce(t,o)}function ce(t,o){if(o[1]>-1e-6)return-1;let e=(te-t[1])/o[1],r=Math.round(t[0]+e*o[0]+26/2),n=Math.round(t[2]+e*o[2]+12/2);return r>=0&&n>=0&&r<27&&n<13?n*27+r:-1}function ue(t){Z&&(Z=!1,l.send({type:"running",running:!1})),gt=0,B=-1,z=0,c=null,t&&(c=Ut(p,S,A,D),c.run(),z=1),Et(),pt=!0}function qt(t){return t<0||t===S||t===A||p.cells[t]===ot?!1:(p.cells[t]=ot,!0)}function zt(){_t+=1,ue(!!(c&&c.result)),Rt=!0,l.send({type:"grid",cells:p.cells.slice(),start:S,goal:A,epoch:Mt})}function Xt(){if(at>=0){let t=at;at=-1,qt(t)&&zt()}}function Re(t,o){let e=Yt(t,o);return e>=0&&(nt==="paint"?p.cells[e]===ot:p.cells[e]===1)?ce(t,o):e}function Pe(t){let o=c&&c.result;l.send({type:"state",expanded:c?c.expanded:0,list:c?c.listSize:1,ended:!!o,found:!!(o&&o.found),moves:o&&o.found?o.path.length-1:0,cost:o&&o.found?o.cost:0,cleared:Rt,epoch:Mt}),Rt=!1,pt=!1,oe=t}function We(t){if(c||(c=Ut(p,S,A,D)),c.result)z<1&&(z=Math.min(1,z+t/Ue),R=!0);else{let o=Jt[dt-1];for(gt+=t*o;gt>=1&&!c.result;)gt-=1,B=c.advance(),B>=0&&(q[B]=mt-gt/o,Ht=mt);c.result&&(z=l.still?1:0),Et(),pt=!0}c.result&&z>=1&&(Z=!1,l.send({type:"running",running:!1}))}return ie(u.ramp),Et(),m.set(F),se(),{gpu(){let t=de(i,i.ARRAY_BUFFER,h.byteLength,i.DYNAMIC_DRAW);Ft={buffer:t,tiles:me(i,Zt(W,0,W,Qt,3,!0),{buffer:t,stride:48,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16},{location:5,size:4,offset:32}]}),program:l.program({vertex:Ye,fragment:qe,shadow:!0})},[bt,At,d].forEach(o=>o.gpu()),It=!0,R=!0,$t=-1},theme:se,motion(){R=!0},message(t){switch(t.type){case"restart":_t+=1,p.cells.set(t.cells),S=t.start,A=t.goal,D=t.algorithm,Mt=t.epoch,ue(t.edit&&!!(c&&c.result));break;case"speed":dt=t.value;break;case"tool":ot=t.value;break;case"run":Z=t.running,gt=0,Z&&c&&c.result&&(c=null,B=-1,z=0,Rt=!0,Et(),pt=!0);break;case"step":Z=!1,c||(c=Ut(p,S,A,D)),B=c.advance(),B>=0&&(q[B]=mt,Ht=mt),c.result&&(z=1),Et(),pt=!0;break;case"focus":Wt=t.cell;break;case"ramp":ie(t.colors);break;default:}R=!0},hover(t,o){let e=t?Yt(t,o):-1,r=e<0?"":e===S||e===A?"marker":"cell";e!==Pt&&(Pt=e,R=!0),r!==re&&(re=r,l.send({type:"over",what:r}))},press(t,o,e){let r=Yt(t,o);return r<0?!1:(nt=r===S?"start":r===A?"goal":"paint",nt==="paint"&&(e==="touch"?(at=r,Vt=performance.now()):qt(r)&&zt()),R=!0,!0)},drag(t,o){let e=Re(t,o);if(!(e<0))if(nt==="paint"){if(e===at&&performance.now()-Vt<xe)return;Xt(),qt(e)&&zt()}else nt&&p.cells[e]!==1&&e!==S&&e!==A&&(nt==="start"?S=e:A=e,zt())},release(t){t||Xt(),at=-1,nt=null,R=!0},update(t,o){let e=o*1e3;mt=o,at>=0&&performance.now()-Vt>=xe&&Xt(),Z&&We(t);let r=ge(t),n=!l.still&&(mt-Ht)*le()<5.5,f=z>0&&z<1,s=l.camera,E=l.height/2/Math.tan(s.fov/2)/s.distance>=je?1:0,T=rt;rt=l.still?E:St(rt,E,10,t);let b=(Math.round(s.azimuth/(Math.PI/2))%4+4)%4;if(b!==$t){let y=b*(Math.PI/2);$t=b,ht.right[0]=Math.cos(y),ht.right[2]=-Math.sin(y),ht.up[0]=-Math.sin(y),ht.up[2]=-Math.cos(y),R=!0}(R||r||n||Math.abs(T-rt)>1e-4)&&(Fe(),Ee()),(R||r)&&(Se(),l.shadowsMoved());let g=a.lights,k=c&&!c.result&&B>=0,C=k?B:A;return l.light(0,G(C),m[C]+.9,N(C),2.6,k?g[0]:0,k?g[1]:0,k?g[2]:0),l.light(1,G(A),Nt+.55,N(A),2.4,g[3],g[4],g[5]),l.light(2,K?K[0]:0,Gt+.5,K?K[1]:0,2.4,K?g[6]:0,K?g[7]:0,K?g[8]:0),pt&&(!Z||e-oe>=Ve)&&Pe(e),R=!1,Z||r||n||f||at>=0||Math.abs(rt-E)>1e-4||pt},draw(t){if(!Ft)return;let o=t==="shadow",e=o?Ft.program.shadow:Ft.program.color;if(It&&(i.bindBuffer(i.ARRAY_BUFFER,Ft.buffer),i.bufferSubData(i.ARRAY_BUFFER,0,h),It=!1),i.useProgram(e.program),!o){let r=e.uniforms;i.uniform3fv(r.uRamp,I),i.uniform3fv(r.uFree,a.free),i.uniform3fv(r.uWall,a.wall),i.uniform3fv(r.uMud,a.mud),i.uniform3fv(r.uHatch,a.hatch),i.uniform3fv(r.uFrontier,a.frontier),i.uniform3fv(r.uStart,a.start),i.uniform3fv(r.uGoal,a.goal),i.uniform3fv(r.uInk,a.ink),i.uniform3fv(r.uHighlight,a.highlight),i.uniform3fv(r.uFlash,a.flash),i.uniform3fv(r.uGlow,a.glow),i.uniform1f(r.uExpanded,c?c.expanded:0)}pe(i,Ft.tiles,L),bt.draw(t),At.draw(t),d.draw(t),o||M.draw(ht)},overlay(t,o){Ie(t,o),X.screenWidth=t,X.screenHeight=o,w.draw(X)},resize(){R=!0}}}export{no as camera,Ze as default};
