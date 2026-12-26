import{b as Dt}from"./chunk-6U4RK2AS.js";import{a as Ot}from"./chunk-OMBG3Y43.js";import{h as he,i as B,j as N,k as Yt,l as Ft,m as kt,q as de,r as me,t as pe,u as we,y as Zt,z as ve}from"./chunk-ORAVNI2I.js";var Jt=[4,8,16,32,64,128,256,512],ze=[[0,-1],[1,0],[0,1],[-1,0]];function ye(s){let c=s%100;return c>=11&&c<=13?"th":["th","st","nd","rd","th","th","th","th","th","th"][s%10]}var Kt=class{constructor(){this.items=[]}get size(){return this.items.length}less(c,f){return c.key<f.key||c.key===f.key&&c.seq<f.seq}push(c){let f=this.items;f.push(c);let m=f.length-1;for(;m>0;){let h=m-1>>1;if(!this.less(f[m],f[h]))break;[f[m],f[h]]=[f[h],f[m]],m=h}}pop(){let c=this.items,f=c[0],m=c.pop();if(c.length){c[0]=m;let h=0;for(;;){let p=2*h+1,R=p+1,F=h;if(p<c.length&&this.less(c[p],c[F])&&(F=p),R<c.length&&this.less(c[R],c[F])&&(F=R),F===h)break;[c[h],c[F]]=[c[F],c[h]],h=F}}return f}};function Re(s){if(s==="bfs"){let c=[],f=0;return{get size(){return c.length-f},push:m=>c.push(m),pop:()=>c[f++]}}if(s==="dfs"){let c=[];return{get size(){return c.length},push:f=>c.push(f),pop:()=>c.pop()}}return new Kt}function Et(s,c,f,m){let{cols:h,cells:p}=s,R=f%h,F=Math.floor(f/h),q=d=>Math.abs(d%h-R)+Math.abs(Math.floor(d/h)-F),ft=(d,M)=>m==="dijkstra"?M:m==="greedy"?q(d):M+q(d),$=Re(m),tt=new Int32Array(p.length).fill(-1),ht=new Float64Array(p.length).fill(1/0),et=new Float64Array(p.length).fill(1/0),Y=new Int32Array(p.length).fill(-1),I=new Uint16Array(p.length),Ut=0,ot=0,O=null,a=(d,M,w)=>{$.push({node:d,cost:M,from:w,key:ft(d,M),seq:Ut++}),I[d]+=1,et[d]=Math.min(et[d],M)};a(c,0,-1);function dt(d){let M=d%h,w=Math.floor(d/h),k=[];return ze.forEach(([b,C])=>{let mt=M+b,rt=w+C;if(mt>=0&&rt>=0&&mt<h&&rt<s.rows){let bt=rt*h+mt;p[bt]!==1&&k.push(bt)}}),k}function Z(){if(O)return-1;if($.size===0)return O={found:!1},-1;let d=$.pop();return I[d.node]-=1,Y[d.node]>=0?d.node:(Y[d.node]=ot++,tt[d.node]=d.from,ht[d.node]=d.cost,d.node===f?(O={found:!0,path:xt(f),cost:d.cost},d.node):(dt(d.node).forEach(M=>{Y[M]<0&&a(M,d.cost+(p[M]===2?5:1),d.node)}),d.node))}function xt(d){let M=[];for(let w=d;w>=0;w=tt[w])M.push(w);return M.reverse()}function gt(){for(;!O;){let d=Z();if(d>=0&&Y[d]===ot-1)return d}return-1}return{step:Z,advance:gt,run(){for(;!O;)Z();return O},get result(){return O},get expanded(){return ot},get listSize(){return $.size},order:Y,inList:I,cost:ht,seen:et,h:q}}var L=351,W=.455,Qt=.06,Q=0,yt=.28,be=.36,te=.12,De=.06,Oe=.05,Me=.22,ee=.72,Nt=.56,J=.105,Gt=te+Me+J+.012,Ge=.7,Ne=14,Ue=1.2,He=9,$e=320,Be=18,ge=110,Ve=50,je=26,U=s=>s%27-26/2,H=s=>Math.floor(s/27)-12/2,ut=s=>Number.isInteger(s)?s.toFixed(1):String(s),V=27/2+be,j=13/2+be;function no(s){let c=s<560;return{target:[0,.2,0],points:[[-V,Q-yt,-j],[V,Q-yt,-j],[-V,Q-yt,j],[V,Q-yt,j],[-V,ee,-j],[V,ee,-j],[-V,Nt,j],[V,Nt,j]],margin:c?.99:.97,azimuth:c?0:-.12,elevation:c?1.16:1,minElevation:.3,sway:.05,period:32}}var qe=`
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
  float y = aPosition.y > 0.0 ? aCell.z - ${ut(Qt)} + (aPosition.y - 1e-4) : ${ut(Q-.04+Qt)} + (aPosition.y + 1e-4);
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
`,Xe=`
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
  float lift = clamp((vWorld.y - ${ut(Q)}) / 0.25, 0.0, 1.0);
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
  float border = (band(edge, ${ut(W-.13)}, 1.0) * onTop + (1.0 - onTop) * 0.4) * vSearch.y;

  m.albedo = mix(m.albedo, uFrontier, border);
  m.emissive += uFrontier * uGlow.x * border;

  if (endpoint > 0) {
    vec3 c = endpoint == 1 ? uStart : uGoal;

    m.albedo = c;
    m.roughness = 0.34;
    m.emissive = c * uGlow.y * mix(0.35, 1.0, onTop);
  }

  // The node taken from node_list last: an ink frame on its top, the 2D figure's.
  m.albedo = mix(m.albedo, uInk, vState.z * band(edge, ${ut(W-.12)}, ${ut(W-.055)}) * onTop);
  // The cell under the pointer or with the keyboard's focus: a glowing rim round its top.
  m.emissive += uHighlight * vState.x * (smoothstep(${ut(W-.12)}, ${ut(W-.01)}, edge) * onTop + (1.0 - onTop) * 0.18);

  writeColor(shade(m, vWorld, n, v, shadowAt(vWorld, n)), 1.0);
}
`;function Ye(s){let c=[],f=[],m=[];for(let h=0;h<=s;h++){let p=h/s*2*Math.PI,R=Math.cos(p),F=Math.sin(p);c.push(R,F,-.5,R,F,.5),f.push(R,F,0,R,F,0)}for(let h=0;h<s;h++){let p=2*h;m.push(p,p+2,p+1,p+1,p+2,p+3)}return{positions:new Float32Array(c),normals:new Float32Array(f),indices:new Uint16Array(m),extra:null}}function Ze(s,c){let{gl:f}=s,m={cols:27,rows:13,cells:Uint8Array.from(c.cells)},h=new Float32Array(L*12),p=new Float32Array(L),R=new Float32Array(L),F=new Float32Array(L),q=new Float32Array(L),ft=new Float32Array(L),$=new Float32Array(L),tt=new Float32Array(L),ht=new Float32Array(L),et=new Float32Array(L),Y=new Float64Array(L).fill(-1e9),I=new Float32Array(48),Ut=new Float32Array(4),ot=new Float32Array(3),O=new Float32Array(3),a={free:new Float32Array(3),plinth:new Float32Array(3),wall:new Float32Array(3),mud:new Float32Array(3),hatch:new Float32Array(3),frontier:new Float32Array(3),start:new Float32Array(3),goal:new Float32Array(3),ink:new Float32Array(3),path:new Float32Array(3),highlight:new Float32Array(3),flash:new Float32Array(3),glow:new Float32Array(3),lights:new Float32Array(9),inkText:new Float32Array(3),white:new Float32Array(3),onStart:new Float32Array(3),onGoal:new Float32Array(3),surface:new Float32Array(3),line:new Float32Array(3),cardInk:new Float32Array(3),muted:new Float32Array(3),accent:new Float32Array(3)},dt={world:!0,right:new Float32Array(3),up:new Float32Array(3),halo:new Float32Array(4),haloWidth:0},Z={world:!1,pixels:!0,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:0},xt=Ot(s,Zt(V,yt/2,j,.16,4),1),gt=Ot(s,Ye(18),L),d=Ot(s,ve(1,22,12),L),M=s.text.batch(1200),w=s.text.batch(140),k=c.start,b=c.goal,C=c.algorithm,mt=c.speed,rt=c.tool,bt=c.epoch,i=null,G=-1,z=0,Mt=0,X=c.running,pt=0,Ht=-1e9,P=!0,It=!0,wt=!0,Pt=!1,oe=-1/0,nt=0,$t=-1,_t=-1,Wt=c.focused,re="",at=null,lt=-1,Bt=0,zt=0,ne=-1,ae=-1,Vt="",K=null,At=null;s.floor.height=Q-yt,s.floor.footprint=[0,0,V,j],s.floor.contact=.42,s.floor.reach=.35,s.floor.pool=9,s.floor.shadowReach=1.5,s.bounds.center=[0,.15,0],s.bounds.radius=Math.hypot(V,j)+.2,s.lightCount=3;function Tt(){let t=i?i.order:null,o=i?i.inList:null;for(let e=0;e<L;e++){let r=m.cells[e],n=t!==null&&t[e]>=0,u=o!==null&&o[e]>0&&!n;ft[e]=n?1:0,tt[e]=u?1:0,e===k||e===b?F[e]=Nt:r===1?F[e]=ee:F[e]=(r===2?De:te)+(n?Me:u?Oe:0)}P=!0}function Ae(t){let o=s.still,e=Math.min(8,Math.ceil(t*120)),r=t/Math.max(1,e),n=i&&!i.result,u=!1;for(let l=0;l<L;l++){let x=l===_t||l===Wt?1:0,T=n&&l===G?1:0,E=p[l],g=R[l],A=F[l];if(o||Math.abs(E-A)<1e-4&&Math.abs(g)<.001)E=A,g=0;else{for(let S=0;S<e;S++)g+=($e*(A-E)-Be*g)*r,E+=g*r;u=!0}p[l]=E,R[l]=g,q[l]=o?ft[l]:kt(q[l],ft[l],12,t),$[l]=o?tt[l]:kt($[l],tt[l],14,t),ht[l]=o?x:kt(ht[l],x,14,t),et[l]=o?T:kt(et[l],T,18,t),u=u||Math.abs(q[l]-ft[l])>.001||Math.abs($[l]-tt[l])>.001||Math.abs(ht[l]-x)>.001||Math.abs(et[l]-T)>.001}return u}function le(){return Math.min(He,Math.max(Ue,Jt[mt-1]/Ne))}function Fe(){let t=s.still,o=i?i.order:null,e=le();for(let r=0;r<L;r++){let n=12*r,u=t?0:Math.exp(-(pt-Y[r])*e);h[n]=U(r),h[n+1]=H(r),h[n+2]=p[r],h[n+3]=m.cells[r],h[n+4]=o!==null?o[r]:-1,h[n+5]=$[r],h[n+6]=u>.004?u:0,h[n+7]=q[r],h[n+8]=ht[r],h[n+9]=r===k?1:r===b?2:0,h[n+10]=et[r]}It=!0}function ke(){let t=i&&i.result,o=0,e=0;if(K=null,t&&t.found&&z>0){let{path:r}=t,n=r.length-1,u=n*z,l=s.dark?2.4:.28,[x,T,E]=a.path;for(let g=0;g<n&&g<u;g++){let A=Math.min(1,u-g),S=U(r[g]),D=H(r[g]),y=U(r[g+1]),st=H(r[g+1]),it=Math.sign(y-S),v=Math.sign(st-D);g===0&&(S+=it*W,D+=v*W),g===n-1&&(y-=it*W,st-=v*W);let ct=S+(y-S)*A,vt=D+(st-D)*A,Ct=Math.abs(ct-S)+Math.abs(vt-D);gt.set(o,(S+ct)/2,Gt,(D+vt)/2,it?Math.PI/2:0,J,J,Ct,l,x,T,E,.3),o+=1,A>=1&&g<n-1?(d.set(e,y,Gt,st,0,J,J,J,l,x,T,E,.3),e+=1):A<1&&(K=[ct,vt],d.set(e,ct,Gt,vt,0,J*1.35,J*1.35,J*1.35,l*1.8,x,T,E,.25),e+=1)}}gt.count=o,d.count=e}function Se(t,o){let e=Math.min(1,t/Math.max(1,o-1))*15,r=Math.min(14,Math.floor(e)),n=e-r,u=3*r;return Yt(I[u]+(I[u+3]-I[u])*n,I[u+1]+(I[u+4]-I[u+1])*n,I[u+2]+(I[u+5]-I[u+2])*n)>.25?a.inkText:a.white}function Le(t){return C==="dijkstra"?i.seen[t]:C==="greedy"?i.h(t):C==="astar"?i.seen[t]+i.h(t):-1}function Te(){if(M.clear(),M.text("S",U(k),p[k]+.004,H(k),.62,a.onStart,.5,-.36,1),M.text("G",U(b),p[b]+.004,H(b),.62,a.onGoal,.5,-.36,1),!i||nt<.01)return;let{order:t,inList:o}=i,e=i.expanded,r=s.dark?a.white:a.inkText;for(let n=0;n<L;n++)if(!(n===k||n===b||m.cells[n]===1)){if(t[n]>=0){let u=t[n]+1;M.number(u,0,U(n),p[n]+.004,H(n),u>=100?.25:.3,Se(t[n],e),.5,-.36,nt*q[n])}else if(o[n]>0){let u=Le(n);u>=0&&M.number(u,0,U(n),p[n]+.004,H(n),u>=100?.25:.3,r,.5,-.36,nt*$[n])}}}function Ee(t){let o=`Row ${Math.floor(t/27)+1}, column ${t%27+1}`,e=m.cells[t];return e===1?`${o} \xB7 wall`:`${o}${t===k?" \xB7 start":t===b?" \xB7 goal":""}${e===2?` \xB7 mud, a move into it costs ${5}`:""}`}function Ie(t,o){let e=Wt>=0?Wt:_t;if(w.clear(),e<0||at)return;(e!==ne||zt!==ae)&&(ne=e,ae=zt,Vt=Ee(e));let r=he(Ut,s.camera.viewProj,U(e),p[e]+.12,H(e));if(r[3]<=0)return;let n=s.ratio,u=11*n,l=12.5*n,x=9*n,T=18*n,E=m.cells[e]===1?0:2,g=Math.max(w.width(Vt)*u,E?196*n:0)+2*x,A=u+E*T+2*x,S=Math.max(6*n,Math.min(t-g-6*n,(r[0]*.5+.5)*t-g/2)),D=Math.max(6*n,Math.min(o-A-6*n,(r[1]*.5+.5)*o+16*n)),y=D+A-x-u*.8;if(w.panel(S,D,0,0,0,g,A,8*n,a.surface,.95,!0),w.text(Vt,S+x,y,0,u,a.muted,0,-.1,1),!E)return;let st=i&&i.order[e]>=0,it=i&&!st?i.inList[e]:0,v=S+x;if(y-=T,st){let fe=i.order[e]+1;v+=w.text("Visited ",v,y,0,l,a.cardInk,0,-.1,1)*l,v+=w.number(fe,0,v,y,0,l,a.cardInk,0,-.1,1)*l,w.text(ye(fe),v,y,0,l,a.cardInk,0,-.1,1)}else it?(v+=w.text("In node_list",v,y,0,l,a.cardInk,0,-.1,1)*l,it>1&&(v+=w.text(" \xD7",v,y,0,l,a.muted,0,-.1,1)*l,w.number(it,0,v,y,0,l,a.muted,0,-.1,1))):w.text("Not visited",v,y,0,l,a.cardInk,0,-.1,1);let ct=st?i.cost[e]:it?i.seen[e]:1/0,vt=Math.abs(e%27-b%27)+Math.abs(Math.floor(e/27)-Math.floor(b/27)),Ct=Number.isFinite(ct);y-=T,v=S+x,Ct&&(v+=w.text("cost ",v,y,0,l,a.muted,0,-.1,1)*l,v+=w.number(ct,0,v,y,0,l,C==="dijkstra"?a.accent:a.cardInk,0,-.1,1)*l,v+=w.text("   ",v,y,0,l,a.muted,0,-.1,1)*l),v+=w.text("h ",v,y,0,l,a.muted,0,-.1,1)*l,v+=w.number(vt,0,v,y,0,l,C==="greedy"?a.accent:a.cardInk,0,-.1,1)*l,Ct&&C==="astar"&&(v+=w.text("   cost + h ",v,y,0,l,a.muted,0,-.1,1)*l,w.number(ct+vt,0,v,y,0,l,a.accent,0,-.1,1))}function se(){let t=s.colors,o=s.dark,e=s.studio.exposure,r=new Float32Array(3);B(o?t.surface3:t.surface,a.free),B(o?t.surface:t.grid,a.plinth),B(t.wall,a.wall),B(t.mud,a.mud),B(t.mudHatch,a.hatch),B(t.yellow,a.frontier),B(t.blue,a.start),B(t.violet,a.goal),B(t.ink,a.ink),B(t.orange,a.path),Ft(a.highlight,N(t.violet,r),o?3:1.4),Ft(a.flash,N(o?"#fff1cc":t.yellow,r),o?3.2:.08),a.glow[0]=o?1.5:0,a.glow[1]=o?.7:.1,a.glow[2]=o?.12:.85,Ft(a.lights.subarray(0,3),N("#fff4d6",r),o?1.4:0),Ft(a.lights.subarray(3,6),N(t.violet,r),o?1.6:0),Ft(a.lights.subarray(6,9),N(t.orange,r),o?2.2:0),Dt(t.ink,e).forEach((n,u)=>{a.inkText[u]=n}),Dt(o?"#e2e8f0":"#ffffff",e).forEach((n,u)=>{a.white[u]=n}),[[t.blue,a.onStart],[t.violet,a.onGoal]].forEach(([n,u])=>{N(n,r),Dt(Yt(r[0],r[1],r[2])>.25?t.surface:"#ffffff",e).forEach((l,x)=>{u[x]=l})}),xt.set(0,0,Q-yt/2,0,0,1,1,1,0,a.plinth[0],a.plinth[1],a.plinth[2],.62),xt.count=1,N(t.surface,a.surface),N(t.axis,a.line),N(t.ink,a.cardInk),N(t.muted,a.muted),N(o?t.yellow:t.violet,a.accent),Z.halo.set(a.line),Z.halo[3]=1,P=!0}function ie(t){I.set(t),P=!0}function jt(t,o){let e=-1,r=1/0;for(let n=0;n<L;n++){ot[0]=U(n)-W,ot[1]=Q,ot[2]=H(n)-W,O[0]=U(n)+W,O[1]=p[n],O[2]=H(n)+W;let u=0,l=1/0;for(let x=0;x<3;x++){let T=(ot[x]-t[x])/o[x],E=(O[x]-t[x])/o[x];u=Math.max(u,Math.min(T,E)),l=Math.min(l,Math.max(T,E))}u<=l&&u<r&&(r=u,e=n)}return e>=0?e:ce(t,o)}function ce(t,o){if(o[1]>-1e-6)return-1;let e=(te-t[1])/o[1],r=Math.round(t[0]+e*o[0]+26/2),n=Math.round(t[2]+e*o[2]+12/2);return r>=0&&n>=0&&r<27&&n<13?n*27+r:-1}function ue(t){X&&(X=!1,s.send({type:"running",running:!1})),Mt=0,G=-1,z=0,i=null,t&&(i=Et(m,k,b,C),i.run(),z=1),Tt(),wt=!0}function qt(t){return t<0||t===k||t===b||m.cells[t]===rt?!1:(m.cells[t]=rt,!0)}function Rt(){zt+=1,ue(!!(i&&i.result)),Pt=!0,s.send({type:"grid",cells:m.cells.slice(),start:k,goal:b,epoch:bt})}function Xt(){if(lt>=0){let t=lt;lt=-1,qt(t)&&Rt()}}function Pe(t,o){let e=jt(t,o);return e>=0&&(at==="paint"?m.cells[e]===rt:m.cells[e]===1)?ce(t,o):e}function _e(t){let o=i&&i.result;s.send({type:"state",expanded:i?i.expanded:0,list:i?i.listSize:1,ended:!!o,found:!!(o&&o.found),moves:o&&o.found?o.path.length-1:0,cost:o&&o.found?o.cost:0,cleared:Pt,epoch:bt}),Pt=!1,wt=!1,oe=t}function We(t){if(i||(i=Et(m,k,b,C)),i.result)z<1&&(z=Math.min(1,z+t/Ge),P=!0);else{let o=Jt[mt-1];for(Mt+=t*o;Mt>=1&&!i.result;)Mt-=1,G=i.advance(),G>=0&&(Y[G]=pt-Mt/o,Ht=pt);i.result&&(z=s.still?1:0),Tt(),wt=!0}i.result&&z>=1&&(X=!1,s.send({type:"running",running:!1}))}if(c.ended||c.visits>0){for(i=Et(m,k,b,C);!i.result&&(c.ended||i.expanded<c.visits);)G=i.advance();i.result&&(z=1,X=!1,s.send({type:"running",running:!1}))}return ie(c.ramp),Tt(),p.set(F),q.set(ft),$.set(tt),se(),{drawsFloor:!0,gpu(){let t=de(f,f.ARRAY_BUFFER,h.byteLength,f.DYNAMIC_DRAW);At={buffer:t,tiles:pe(f,Zt(W,0,W,Qt,3,!0),{buffer:t,stride:48,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16},{location:5,size:4,offset:32}]}),program:s.program({vertex:qe,fragment:Xe,shadow:!0})},[xt,gt,d].forEach(o=>o.gpu()),It=!0,P=!0,$t=-1},theme:se,motion(){P=!0},message(t){switch(t.type){case"restart":zt+=1,m.cells.set(t.cells),k=t.start,b=t.goal,C=t.algorithm,bt=t.epoch,ue(t.edit&&!!(i&&i.result));break;case"speed":mt=t.value;break;case"tool":rt=t.value;break;case"run":X=t.running,Mt=0,X&&i&&i.result&&(i=null,G=-1,z=0,Pt=!0,Tt(),wt=!0);break;case"step":X=!1,i||(i=Et(m,k,b,C)),G=i.advance(),G>=0&&(Y[G]=pt,Ht=pt),i.result&&(z=1),Tt(),wt=!0;break;case"focus":Wt=t.cell;break;case"ramp":ie(t.colors);break;default:}P=!0},hover(t,o){let e=t?jt(t,o):-1,r=e<0?"":e===k||e===b?"marker":"cell";e!==_t&&(_t=e,P=!0),r!==re&&(re=r,s.send({type:"over",what:r}))},press(t,o,e){let r=jt(t,o);return r<0?!1:(at=r===k?"start":r===b?"goal":"paint",at==="paint"&&(e==="touch"?(lt=r,Bt=performance.now()):qt(r)&&Rt()),P=!0,!0)},drag(t,o){let e=Pe(t,o);if(!(e<0))if(at==="paint"){if(e===lt&&performance.now()-Bt<ge)return;Xt(),qt(e)&&Rt()}else at&&m.cells[e]!==1&&e!==k&&e!==b&&(at==="start"?k=e:b=e,Rt())},release(t){t||Xt(),lt=-1,at=null,P=!0},update(t,o){let e=o*1e3;pt=o,lt>=0&&performance.now()-Bt>=ge&&Xt(),X&&We(t);let r=Ae(t),n=!s.still&&(pt-Ht)*le()<5.5,u=z>0&&z<1,l=s.camera,T=s.height/2/Math.tan(l.fov/2)/l.distance>=je?1:0,E=nt;nt=s.still?T:kt(nt,T,10,t);let g=(Math.round(l.azimuth/(Math.PI/2))%4+4)%4;if(g!==$t){let y=g*(Math.PI/2);$t=g,dt.right[0]=Math.cos(y),dt.right[2]=-Math.sin(y),dt.up[0]=-Math.sin(y),dt.up[2]=-Math.cos(y),P=!0}(P||r||n||Math.abs(E-nt)>1e-4)&&(Fe(),Te()),(P||r)&&(ke(),s.shadowsMoved());let A=a.lights,S=i&&!i.result&&G>=0,D=S?G:b;return s.light(0,U(D),p[D]+.9,H(D),2.6,S?A[0]:0,S?A[1]:0,S?A[2]:0),s.light(1,U(b),Nt+.55,H(b),2.4,A[3],A[4],A[5]),s.light(2,K?K[0]:0,Gt+.5,K?K[1]:0,2.4,K?A[6]:0,K?A[7]:0,K?A[8]:0),wt&&(!X||e-oe>=Ve)&&_e(e),P=!1,X||r||n||u||lt>=0||Math.abs(nt-T)>1e-4||wt},draw(t){if(!At)return;let o=t==="shadow",e=o?At.program.shadow:At.program.color;if(It&&(me(f,At.buffer,h),It=!1),f.useProgram(e.program),!o){let r=e.uniforms;f.uniform3fv(r.uRamp,I),f.uniform3fv(r.uFree,a.free),f.uniform3fv(r.uWall,a.wall),f.uniform3fv(r.uMud,a.mud),f.uniform3fv(r.uHatch,a.hatch),f.uniform3fv(r.uFrontier,a.frontier),f.uniform3fv(r.uStart,a.start),f.uniform3fv(r.uGoal,a.goal),f.uniform3fv(r.uInk,a.ink),f.uniform3fv(r.uHighlight,a.highlight),f.uniform3fv(r.uFlash,a.flash),f.uniform3fv(r.uGlow,a.glow),f.uniform1f(r.uExpanded,i?i.expanded:0)}we(f,At.tiles,L),xt.draw(t),gt.draw(t),d.draw(t),o||(s.drawFloor(),M.draw(dt))},overlay(t,o){Ie(t,o),Z.screenWidth=t,Z.screenHeight=o,w.draw(Z)},resize(){P=!0}}}export{no as camera,Ze as default};
