import{b as Dt}from"./chunk-DL676ABZ.js";import{a as Ot}from"./chunk-4VQK7IGY.js";import{h as he,i as H,j as U,k as vt,l as kt,p as de,r as me,s as pe,w as Zt,x as we}from"./chunk-Q5RVSU5T.js";var Jt=[4,8,16,32,64,128,256,512],We=[[0,-1],[1,0],[0,1],[-1,0]];function ve(l){let u=l%100;return u>=11&&u<=13?"th":["th","st","nd","rd","th","th","th","th","th","th"][l%10]}var Kt=class{constructor(){this.items=[]}get size(){return this.items.length}less(u,i){return u.key<i.key||u.key===i.key&&u.seq<i.seq}push(u){let i=this.items;i.push(u);let p=i.length-1;for(;p>0;){let h=p-1>>1;if(!this.less(i[p],i[h]))break;[i[p],i[h]]=[i[h],i[p]],p=h}}pop(){let u=this.items,i=u[0],p=u.pop();if(u.length){u[0]=p;let h=0;for(;;){let m=2*h+1,W=m+1,F=h;if(m<u.length&&this.less(u[m],u[F])&&(F=m),W<u.length&&this.less(u[W],u[F])&&(F=W),F===h)break;[u[h],u[F]]=[u[F],u[h]],h=F}}return i}};function ze(l){if(l==="bfs"){let u=[],i=0;return{get size(){return u.length-i},push:p=>u.push(p),pop:()=>u[i++]}}if(l==="dfs"){let u=[];return{get size(){return u.length},push:i=>u.push(i),pop:()=>u.pop()}}return new Kt}function Ut(l,u,i,p){let{cols:h,cells:m}=l,W=i%h,F=Math.floor(i/h),q=d=>Math.abs(d%h-W)+Math.abs(Math.floor(d/h)-F),xt=(d,A)=>p==="dijkstra"?A:p==="greedy"?q(d):A+q(d),j=ze(p),ut=new Int32Array(m.length).fill(-1),ft=new Float64Array(m.length).fill(1/0),tt=new Float64Array(m.length).fill(1/0),Y=new Int32Array(m.length).fill(-1),I=new Uint16Array(m.length),Bt=0,et=0,D=null,a=(d,A,w)=>{j.push({node:d,cost:A,from:w,key:xt(d,A),seq:Bt++}),I[d]+=1,tt[d]=Math.min(tt[d],A)};a(u,0,-1);function ht(d){let A=d%h,w=Math.floor(d/h),k=[];return We.forEach(([g,O])=>{let dt=A+g,ot=w+O;if(dt>=0&&ot>=0&&dt<h&&ot<l.rows){let At=ot*h+dt;m[At]!==1&&k.push(At)}}),k}function X(){if(D)return-1;if(j.size===0)return D={found:!1},-1;let d=j.pop();return I[d.node]-=1,Y[d.node]>=0?d.node:(Y[d.node]=et++,ut[d.node]=d.from,ft[d.node]=d.cost,d.node===i?(D={found:!0,path:bt(i),cost:d.cost},d.node):(ht(d.node).forEach(A=>{Y[A]<0&&a(A,d.cost+(m[A]===2?5:1),d.node)}),d.node))}function bt(d){let A=[];for(let w=d;w>=0;w=ut[w])A.push(w);return A.reverse()}function gt(){for(;!D;){let d=X();if(d>=0&&Y[d]===et-1)return d}return-1}return{step:X,advance:gt,run(){for(;!D;)X();return D},get result(){return D},get expanded(){return et},get listSize(){return j.size},order:Y,inList:I,cost:ft,seen:tt,h:q}}var L=351,_=.455,Qt=.06,Q=0,yt=.28,ge=.36,te=.12,De=.06,Oe=.05,Ae=.22,ee=.72,Nt=.56,J=.105,Gt=te+Ae+J+.012,Ue=.7,Ge=14,Ne=1.2,Be=9,He=320,$e=18,xe=110,Ve=50,je=26,G=l=>l%27-26/2,N=l=>Math.floor(l/27)-12/2,ct=l=>Number.isInteger(l)?l.toFixed(1):String(l),$=27/2+ge,V=13/2+ge;function no(l){let u=l<560;return{target:[0,.2,0],points:[[-$,Q-yt,-V],[$,Q-yt,-V],[-$,Q-yt,V],[$,Q-yt,V],[-$,ee,-V],[$,ee,-V],[-$,Nt,V],[$,Nt,V]],margin:u?.99:.97,azimuth:u?0:-.12,elevation:u?1.16:1,minElevation:.3,sway:.05,period:32}}var qe=`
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
  // The template's top half goes to the tile's top and its bottom half into the plinth (geometry.js, stretch).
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
`,Ye=`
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
// x: how much node_list glows, y: how much the start and the goal glow, z: how much of the frontier's yellow a fresh
// visit keeps.
uniform vec3 uGlow;
uniform float uExpanded;

// The 2D figure's ramp for the order of the visits (sRGB, from the page), as linear albedo.
vec3 ramp(float t) {
  float x = clamp(t, 0.0, 1.0) * 15.0;
  float i = min(floor(x), 14.0);
  int k = int(i);

  return toLinear(mix(uRamp[k], uRamp[k + 1], x - i));
}

// 1 between a and b of d (the distance from the centre of a top towards its border), antialiased.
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
  // The tiles shade each other towards the plinth.
  m.ao = mix(mix(0.45, 1.0, sqrt(lift)), 1.0, onTop);

  if (kind == 1) {
    m.albedo = uWall;
    m.roughness = 0.78;
  } else if (kind == 2) {
    // Mud: hatched like the 2D figure's, and wet on its top.
    float u = (vWorld.x - vWorld.z) * 3.4;
    float w = max(fwidth(u), 1e-4);
    float stripe = smoothstep(0.38 - w, 0.38 + w, fract(u)) * (1.0 - smoothstep(0.62 - w, 0.62 + w, fract(u)));

    m.albedo = mix(uMud, uHatch, stripe * mix(0.55, 1.0, onTop));
    m.roughness = mix(0.7, 0.3, onTop);
  }

  if (kind != 1 && vSearch.w > 0.0) {
    // Over mud at three quarters, so that its hatch shows through, as in the 2D figure.
    m.albedo = mix(m.albedo, ramp(vSearch.x / max(1.0, uExpanded - 1.0)), vSearch.w * (kind == 2 ? 0.75 : 1.0));
  }

  // A fresh visit leaves node_list in the frontier's colour and cools to the colour of its order.
  m.albedo = mix(m.albedo, uFrontier, vSearch.z * uGlow.z);
  m.emissive += uFlash * vSearch.z * mix(0.55, 1.0, onTop);

  // node_list: a yellow border round the top, as in the 2D figure, glowing on the dark board.
  float border = (band(edge, ${ct(_-.13)}, 1.0) * onTop + (1.0 - onTop) * 0.4) * vSearch.y;

  m.albedo = mix(m.albedo, uFrontier, border);
  m.emissive += uFrontier * uGlow.x * border;

  if (endpoint > 0) {
    vec3 c = endpoint == 1 ? uStart : uGoal;

    m.albedo = c;
    m.roughness = 0.34;
    m.emissive = c * uGlow.y * mix(0.35, 1.0, onTop);
  }

  // The node taken from node_list last: an ink frame on its top, the 2D figure's.
  m.albedo = mix(m.albedo, uInk, vState.z * band(edge, ${ct(_-.12)}, ${ct(_-.055)}) * onTop);
  // The cell under the pointer or with the keyboard's focus: a glowing rim round its top.
  m.emissive += uHighlight * vState.x * (smoothstep(${ct(_-.12)}, ${ct(_-.01)}, edge) * onTop + (1.0 - onTop) * 0.18);

  writeColor(shade(m, vWorld, n, v, shadowAt(vWorld, n)), 1.0);
}
`;function Xe(l){let u=[],i=[],p=[];for(let h=0;h<=l;h++){let m=h/l*2*Math.PI,W=Math.cos(m),F=Math.sin(m);u.push(W,F,-.5,W,F,.5),i.push(W,F,0,W,F,0)}for(let h=0;h<l;h++){let m=2*h;p.push(m,m+2,m+1,m+1,m+2,m+3)}return{positions:new Float32Array(u),normals:new Float32Array(i),indices:new Uint16Array(p),extra:null}}function be(l,u,i){return .2126*vt(l)+.7152*vt(u)+.0722*vt(i)}function Et(l,u,i){return l[0]=vt(u[0])*i,l[1]=vt(u[1])*i,l[2]=vt(u[2])*i,l}function Ze(l,u){let{gl:i}=l,p={cols:27,rows:13,cells:Uint8Array.from(u.cells)},h=new Float32Array(L*12),m=new Float32Array(L),W=new Float32Array(L),F=new Float32Array(L),q=new Float32Array(L),xt=new Float32Array(L),j=new Float32Array(L),ut=new Float32Array(L),ft=new Float32Array(L),tt=new Float32Array(L),Y=new Float64Array(L).fill(-1e9),I=new Float32Array(48),Bt=new Float32Array(4),et=new Float32Array(3),D=new Float32Array(3),a={free:new Float32Array(3),plinth:new Float32Array(3),wall:new Float32Array(3),mud:new Float32Array(3),hatch:new Float32Array(3),frontier:new Float32Array(3),start:new Float32Array(3),goal:new Float32Array(3),ink:new Float32Array(3),path:new Float32Array(3),highlight:new Float32Array(3),flash:new Float32Array(3),glow:new Float32Array(3),lights:new Float32Array(9),inkText:new Float32Array(3),white:new Float32Array(3),onStart:new Float32Array(3),onGoal:new Float32Array(3),surface:new Float32Array(3),line:new Float32Array(3),cardInk:new Float32Array(3),muted:new Float32Array(3),accent:new Float32Array(3)},ht={world:!0,right:new Float32Array(3),up:new Float32Array(3),halo:new Float32Array(4),haloWidth:0},X={world:!1,pixels:!0,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:0},bt=Ot(l,Zt($,yt/2,V,.16,4),1),gt=Ot(l,Xe(18),L),d=Ot(l,we(1,22,12),L),A=l.text.batch(1200),w=l.text.batch(140),k=u.start,g=u.goal,O=u.algorithm,dt=u.speed,ot=u.tool,At=0,c=null,B=-1,z=0,Mt=0,Z=!1,mt=0,Ht=-1e9,R=!0,It=!0,pt=!0,Rt=!1,oe=-1/0,rt=0,$t=-1,Pt=-1,_t=-1,re="",nt=null,at=-1,Vt=0,Wt=0,ne=-1,ae=-1,jt="",K=null,Ft=null;l.floor.height=Q-yt,l.floor.footprint=[0,0,$,V],l.floor.contact=.42,l.floor.reach=.35,l.floor.pool=9,l.floor.shadowReach=1.5,l.bounds.center=[0,.15,0],l.bounds.radius=Math.hypot($,V)+.2,l.lightCount=3;function Tt(){let t=c?c.order:null,o=c?c.inList:null;for(let e=0;e<L;e++){let r=p.cells[e],n=t!==null&&t[e]>=0,f=o!==null&&o[e]>0&&!n;xt[e]=n?1:0,ut[e]=f?1:0,e===k||e===g?F[e]=Nt:r===1?F[e]=ee:F[e]=(r===2?De:te)+(n?Ae:f?Oe:0)}R=!0}function Me(t){let o=l.still,e=Math.min(8,Math.ceil(t*120)),r=t/Math.max(1,e),n=c&&!c.result,f=!1;for(let s=0;s<L;s++){let x=s===Pt||s===_t?1:0,T=n&&s===B?1:0,E=m[s],b=W[s],M=F[s];if(o||Math.abs(E-M)<1e-4&&Math.abs(b)<.001)E=M,b=0;else{for(let S=0;S<e;S++)b+=(He*(M-E)-$e*b)*r,E+=b*r;f=!0}m[s]=E,W[s]=b,q[s]=o?xt[s]:kt(q[s],xt[s],12,t),j[s]=o?ut[s]:kt(j[s],ut[s],14,t),ft[s]=o?x:kt(ft[s],x,14,t),tt[s]=o?T:kt(tt[s],T,18,t),f=f||Math.abs(q[s]-xt[s])>.001||Math.abs(j[s]-ut[s])>.001||Math.abs(ft[s]-x)>.001||Math.abs(tt[s]-T)>.001}return f}function le(){return Math.min(Be,Math.max(Ne,Jt[dt-1]/Ge))}function Fe(){let t=l.still,o=c?c.order:null,e=le();for(let r=0;r<L;r++){let n=12*r,f=t?0:Math.exp(-(mt-Y[r])*e);h[n]=G(r),h[n+1]=N(r),h[n+2]=m[r],h[n+3]=p.cells[r],h[n+4]=o!==null?o[r]:-1,h[n+5]=j[r],h[n+6]=f>.004?f:0,h[n+7]=q[r],h[n+8]=ft[r],h[n+9]=r===k?1:r===g?2:0,h[n+10]=tt[r]}It=!0}function ke(){let t=c&&c.result,o=0,e=0;if(K=null,t&&t.found&&z>0){let{path:r}=t,n=r.length-1,f=n*z,s=l.dark?2.4:.28,[x,T,E]=a.path;for(let b=0;b<n&&b<f;b++){let M=Math.min(1,f-b),S=G(r[b]),C=N(r[b]),y=G(r[b+1]),lt=N(r[b+1]),st=Math.sign(y-S),v=Math.sign(lt-C);b===0&&(S+=st*_,C+=v*_),b===n-1&&(y-=st*_,lt-=v*_);let it=S+(y-S)*M,wt=C+(lt-C)*M,Ct=Math.abs(it-S)+Math.abs(wt-C);gt.set(o,(S+it)/2,Gt,(C+wt)/2,st?Math.PI/2:0,J,J,Ct,s,x,T,E,.3),o+=1,M>=1&&b<n-1?(d.set(e,y,Gt,lt,0,J,J,J,s,x,T,E,.3),e+=1):M<1&&(K=[it,wt],d.set(e,it,Gt,wt,0,J*1.35,J*1.35,J*1.35,s*1.8,x,T,E,.25),e+=1)}}gt.count=o,d.count=e}function Se(t,o){let e=Math.min(1,t/Math.max(1,o-1))*15,r=Math.min(14,Math.floor(e)),n=e-r,f=3*r;return be(I[f]+(I[f+3]-I[f])*n,I[f+1]+(I[f+4]-I[f+1])*n,I[f+2]+(I[f+5]-I[f+2])*n)>.25?a.inkText:a.white}function Le(t){return O==="dijkstra"?c.seen[t]:O==="greedy"?c.h(t):O==="astar"?c.seen[t]+c.h(t):-1}function Te(){if(A.clear(),A.text("S",G(k),m[k]+.004,N(k),.62,a.onStart,.5,-.36,1),A.text("G",G(g),m[g]+.004,N(g),.62,a.onGoal,.5,-.36,1),!c||rt<.01)return;let{order:t,inList:o}=c,e=c.expanded,r=l.dark?a.white:a.inkText;for(let n=0;n<L;n++)if(!(n===k||n===g||p.cells[n]===1)){if(t[n]>=0){let f=t[n]+1;A.number(f,0,G(n),m[n]+.004,N(n),f>=100?.25:.3,Se(t[n],e),.5,-.36,rt*q[n])}else if(o[n]>0){let f=Le(n);f>=0&&A.number(f,0,G(n),m[n]+.004,N(n),f>=100?.25:.3,r,.5,-.36,rt*j[n])}}}function Ee(t){let o=`Row ${Math.floor(t/27)+1}, column ${t%27+1}`,e=p.cells[t];return e===1?`${o} \xB7 wall`:`${o}${t===k?" \xB7 start":t===g?" \xB7 goal":""}${e===2?` \xB7 mud, a move into it costs ${5}`:""}`}function Ie(t,o){let e=_t>=0?_t:Pt;if(w.clear(),e<0||nt)return;(e!==ne||Wt!==ae)&&(ne=e,ae=Wt,jt=Ee(e));let r=he(Bt,l.camera.viewProj,G(e),m[e]+.12,N(e));if(r[3]<=0)return;let n=l.ratio,f=11*n,s=12.5*n,x=9*n,T=18*n,E=p.cells[e]===1?0:2,b=Math.max(w.width(jt)*f,E?196*n:0)+2*x,M=f+E*T+2*x,S=Math.max(6*n,Math.min(t-b-6*n,(r[0]*.5+.5)*t-b/2)),C=Math.max(6*n,Math.min(o-M-6*n,(r[1]*.5+.5)*o+16*n)),y=C+M-x-f*.8;if(w.panel(S,C,0,0,0,b,M,8*n,a.surface,.95,!0),w.text(jt,S+x,y,0,f,a.muted,0,-.1,1),!E)return;let lt=c&&c.order[e]>=0,st=c&&!lt?c.inList[e]:0,v=S+x;if(y-=T,lt){let fe=c.order[e]+1;v+=w.text("Visited ",v,y,0,s,a.cardInk,0,-.1,1)*s,v+=w.number(fe,0,v,y,0,s,a.cardInk,0,-.1,1)*s,w.text(ve(fe),v,y,0,s,a.cardInk,0,-.1,1)}else st?(v+=w.text("In node_list",v,y,0,s,a.cardInk,0,-.1,1)*s,st>1&&(v+=w.text(" \xD7",v,y,0,s,a.muted,0,-.1,1)*s,w.number(st,0,v,y,0,s,a.muted,0,-.1,1))):w.text("Not visited",v,y,0,s,a.cardInk,0,-.1,1);let it=lt?c.cost[e]:st?c.seen[e]:1/0,wt=Math.abs(e%27-g%27)+Math.abs(Math.floor(e/27)-Math.floor(g/27)),Ct=Number.isFinite(it);y-=T,v=S+x,Ct&&(v+=w.text("cost ",v,y,0,s,a.muted,0,-.1,1)*s,v+=w.number(it,0,v,y,0,s,O==="dijkstra"?a.accent:a.cardInk,0,-.1,1)*s,v+=w.text("   ",v,y,0,s,a.muted,0,-.1,1)*s),v+=w.text("h ",v,y,0,s,a.muted,0,-.1,1)*s,v+=w.number(wt,0,v,y,0,s,O==="greedy"?a.accent:a.cardInk,0,-.1,1)*s,Ct&&O==="astar"&&(v+=w.text("   cost + h ",v,y,0,s,a.muted,0,-.1,1)*s,w.number(it+wt,0,v,y,0,s,a.accent,0,-.1,1))}function se(){let t=l.colors,o=l.dark,e=l.studio.exposure,r=new Float32Array(3);H(o?t.surface3:t.surface,a.free),H(o?t.surface:t.grid,a.plinth),H(t.wall,a.wall),H(t.mud,a.mud),H(t.mudHatch,a.hatch),H(t.yellow,a.frontier),H(t.blue,a.start),H(t.violet,a.goal),H(t.ink,a.ink),H(t.orange,a.path),Et(a.highlight,U(t.violet,r),o?3:1.4),Et(a.flash,U(o?"#fff1cc":t.yellow,r),o?3.2:.08),a.glow[0]=o?1.5:0,a.glow[1]=o?.7:.1,a.glow[2]=o?.12:.85,Et(a.lights.subarray(0,3),U("#fff4d6",r),o?1.4:0),Et(a.lights.subarray(3,6),U(t.violet,r),o?1.6:0),Et(a.lights.subarray(6,9),U(t.orange,r),o?2.2:0),Dt(t.ink,e).forEach((n,f)=>{a.inkText[f]=n}),Dt(o?"#e2e8f0":"#ffffff",e).forEach((n,f)=>{a.white[f]=n}),[[t.blue,a.onStart],[t.violet,a.onGoal]].forEach(([n,f])=>{U(n,r),Dt(be(r[0],r[1],r[2])>.25?t.surface:"#ffffff",e).forEach((s,x)=>{f[x]=s})}),bt.set(0,0,Q-yt/2,0,0,1,1,1,0,a.plinth[0],a.plinth[1],a.plinth[2],.62),bt.count=1,U(t.surface,a.surface),U(t.axis,a.line),U(t.ink,a.cardInk),U(t.muted,a.muted),U(o?t.yellow:t.violet,a.accent),X.halo.set(a.line),X.halo[3]=1,R=!0}function ie(t){I.set(t),R=!0}function qt(t,o){let e=-1,r=1/0;for(let n=0;n<L;n++){et[0]=G(n)-_,et[1]=Q,et[2]=N(n)-_,D[0]=G(n)+_,D[1]=m[n],D[2]=N(n)+_;let f=0,s=1/0;for(let x=0;x<3;x++){let T=(et[x]-t[x])/o[x],E=(D[x]-t[x])/o[x];f=Math.max(f,Math.min(T,E)),s=Math.min(s,Math.max(T,E))}f<=s&&f<r&&(r=f,e=n)}return e>=0?e:ce(t,o)}function ce(t,o){if(o[1]>-1e-6)return-1;let e=(te-t[1])/o[1],r=Math.round(t[0]+e*o[0]+26/2),n=Math.round(t[2]+e*o[2]+12/2);return r>=0&&n>=0&&r<27&&n<13?n*27+r:-1}function ue(t){Z&&(Z=!1,l.send({type:"running",running:!1})),Mt=0,B=-1,z=0,c=null,t&&(c=Ut(p,k,g,O),c.run(),z=1),Tt(),pt=!0}function Yt(t){return t<0||t===k||t===g||p.cells[t]===ot?!1:(p.cells[t]=ot,!0)}function zt(){Wt+=1,ue(!!(c&&c.result)),Rt=!0,l.send({type:"grid",cells:p.cells.slice(),start:k,goal:g,epoch:At})}function Xt(){if(at>=0){let t=at;at=-1,Yt(t)&&zt()}}function Re(t,o){let e=qt(t,o);return e>=0&&(nt==="paint"?p.cells[e]===ot:p.cells[e]===1)?ce(t,o):e}function Pe(t){let o=c&&c.result;l.send({type:"state",expanded:c?c.expanded:0,list:c?c.listSize:1,ended:!!o,found:!!(o&&o.found),moves:o&&o.found?o.path.length-1:0,cost:o&&o.found?o.cost:0,cleared:Rt,epoch:At}),Rt=!1,pt=!1,oe=t}function _e(t){if(c||(c=Ut(p,k,g,O)),c.result)z<1&&(z=Math.min(1,z+t/Ue),R=!0);else{let o=Jt[dt-1];for(Mt+=t*o;Mt>=1&&!c.result;)Mt-=1,B=c.advance(),B>=0&&(Y[B]=mt-Mt/o,Ht=mt);c.result&&(z=l.still?1:0),Tt(),pt=!0}c.result&&z>=1&&(Z=!1,l.send({type:"running",running:!1}))}return ie(u.ramp),Tt(),m.set(F),se(),{gpu(){let t=de(i,i.ARRAY_BUFFER,h.byteLength,i.DYNAMIC_DRAW);Ft={buffer:t,tiles:me(i,Zt(_,0,_,Qt,3,!0),{buffer:t,stride:48,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16},{location:5,size:4,offset:32}]}),program:l.program({vertex:qe,fragment:Ye,shadow:!0})},[bt,gt,d].forEach(o=>o.gpu()),It=!0,R=!0,$t=-1},theme:se,motion(){R=!0},message(t){switch(t.type){case"restart":Wt+=1,p.cells.set(t.cells),k=t.start,g=t.goal,O=t.algorithm,At=t.epoch,ue(t.edit&&!!(c&&c.result));break;case"speed":dt=t.value;break;case"tool":ot=t.value;break;case"run":Z=t.running,Mt=0,Z&&c&&c.result&&(c=null,B=-1,z=0,Rt=!0,Tt(),pt=!0);break;case"step":Z=!1,c||(c=Ut(p,k,g,O)),B=c.advance(),B>=0&&(Y[B]=mt,Ht=mt),c.result&&(z=1),Tt(),pt=!0;break;case"focus":_t=t.cell;break;case"ramp":ie(t.colors);break;default:}R=!0},hover(t,o){let e=t?qt(t,o):-1,r=e<0?"":e===k||e===g?"marker":"cell";e!==Pt&&(Pt=e,R=!0),r!==re&&(re=r,l.send({type:"over",what:r}))},press(t,o,e){let r=qt(t,o);return r<0?!1:(nt=r===k?"start":r===g?"goal":"paint",nt==="paint"&&(e==="touch"?(at=r,Vt=performance.now()):Yt(r)&&zt()),R=!0,!0)},drag(t,o){let e=Re(t,o);if(!(e<0))if(nt==="paint"){if(e===at&&performance.now()-Vt<xe)return;Xt(),Yt(e)&&zt()}else nt&&p.cells[e]!==1&&e!==k&&e!==g&&(nt==="start"?k=e:g=e,zt())},release(t){t||Xt(),at=-1,nt=null,R=!0},update(t,o){let e=o*1e3;mt=o,at>=0&&performance.now()-Vt>=xe&&Xt(),Z&&_e(t);let r=Me(t),n=!l.still&&(mt-Ht)*le()<5.5,f=z>0&&z<1,s=l.camera,T=l.height/2/Math.tan(s.fov/2)/s.distance>=je?1:0,E=rt;rt=l.still?T:kt(rt,T,10,t);let b=(Math.round(s.azimuth/(Math.PI/2))%4+4)%4;if(b!==$t){let y=b*(Math.PI/2);$t=b,ht.right[0]=Math.cos(y),ht.right[2]=-Math.sin(y),ht.up[0]=-Math.sin(y),ht.up[2]=-Math.cos(y),R=!0}(R||r||n||Math.abs(E-rt)>1e-4)&&(Fe(),Te()),(R||r)&&(ke(),l.shadowsMoved());let M=a.lights,S=c&&!c.result&&B>=0,C=S?B:g;return l.light(0,G(C),m[C]+.9,N(C),2.6,S?M[0]:0,S?M[1]:0,S?M[2]:0),l.light(1,G(g),Nt+.55,N(g),2.4,M[3],M[4],M[5]),l.light(2,K?K[0]:0,Gt+.5,K?K[1]:0,2.4,K?M[6]:0,K?M[7]:0,K?M[8]:0),pt&&(!Z||e-oe>=Ve)&&Pe(e),R=!1,Z||r||n||f||at>=0||Math.abs(rt-T)>1e-4||pt},draw(t){if(!Ft)return;let o=t==="shadow",e=o?Ft.program.shadow:Ft.program.color;if(It&&(i.bindBuffer(i.ARRAY_BUFFER,Ft.buffer),i.bufferSubData(i.ARRAY_BUFFER,0,h),It=!1),i.useProgram(e.program),!o){let r=e.uniforms;i.uniform3fv(r.uRamp,I),i.uniform3fv(r.uFree,a.free),i.uniform3fv(r.uWall,a.wall),i.uniform3fv(r.uMud,a.mud),i.uniform3fv(r.uHatch,a.hatch),i.uniform3fv(r.uFrontier,a.frontier),i.uniform3fv(r.uStart,a.start),i.uniform3fv(r.uGoal,a.goal),i.uniform3fv(r.uInk,a.ink),i.uniform3fv(r.uHighlight,a.highlight),i.uniform3fv(r.uFlash,a.flash),i.uniform3fv(r.uGlow,a.glow),i.uniform1f(r.uExpanded,c?c.expanded:0)}pe(i,Ft.tiles,L),bt.draw(t),gt.draw(t),d.draw(t),o||A.draw(ht)},overlay(t,o){Ie(t,o),X.screenWidth=t,X.screenHeight=o,w.draw(X)},resize(){R=!0}}}export{no as camera,Ze as default};
