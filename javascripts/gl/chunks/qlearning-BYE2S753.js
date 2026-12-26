import{b as dt}from"./chunk-6U4RK2AS.js";import{a as Ct}from"./chunk-OMBG3Y43.js";import{A as jt,h as Gt,i as pt,j as _,k as Dt,l as J,m as U,q as Mt,r as Lt,s as Vt,t as Tt,u as Pt,y as Qt,z as Bt}from"./chunk-ORAVNI2I.js";var St=new Set([7,13]),so=10,io=-10,co=100,Ft=[2,5,15,60,250,1e3],uo=400,K=[[0,-1],[1,0],[0,1],[-1,0]];function fo(n){return n===5||n===9}function ho(n,d,t={}){let u=n%6,g=Math.floor(n/6),h=u+K[d][0],b=g+K[d][1],m=n;return h>=0&&b>=0&&h<6&&b<4&&!St.has(b*6+h)&&(m=b*6+h),t.next=m,t.reward=m===5?so:m===9?io:0,t.done=fo(m),t}function mo(){return Array.from({length:24},()=>[0,0,0,0])}function tt(n){return Math.max(n[0],n[1],n[2],n[3])}function po(n,d,t=Math.random){let u=n[d],g=tt(u),h=0;for(let m=0;m<4;m++)u[m]===g&&(h+=1);let b=Math.floor(t()*h);for(let m=0;m<4;m++)if(u[m]===g){if(b===0)return m;b-=1}return 0}function vo(n,d,t,u=Math.random){return u()<t?Math.floor(u()*K.length):po(n,d,u)}function go(n,d,t,u,g,h,b,m,p={}){let w=n[d][t],T=h?0:tt(n[g]),k=u+m*T,P=k-w;return n[d][t]=w+b*P,p.old=w,p.future=T,p.target=k,p.error=P,p.value=n[d][t],p}function qt(n){let d=tt(n),t=-1;for(let u=0;u<4;u++)if(n[u]===d){if(t>=0)return-1;t=u}return d===0?-1:t}function Ht(n=Math.random){let d={next:0,reward:0,done:!1},t={q:mo(),state:18,from:18,ended:!1,episode:1,moves:0,trail:[18],last:null,outcomes:{goal:0,pit:0,timeout:0},history:{xs:[],ys:[]},params:{alpha:.5,gamma:.9,epsilon:.2,speed:2},budget:0,move:h,reset:b,advance:m,snapshot:u,resume:g};function u(){let{q:p,state:w,from:T,ended:k,episode:P,moves:I,trail:z,last:O,outcomes:E,history:$}=t;return{q:p,state:w,from:T,ended:k,episode:P,moves:I,trail:z,last:O,outcomes:E,history:$}}function g(p){p&&Object.assign(t,p,{budget:0})}function h(){let{q:p,params:w}=t,T=t.state,k=vo(p,T,w.epsilon,n),{next:P,reward:I,done:z}=ho(T,k,d),O=t.last||(t.last={});if(go(p,T,k,I,P,z,w.alpha,w.gamma,O),O.state=T,O.action=k,O.reward=I,O.next=P,O.done=z,O.alpha=w.alpha,O.gamma=w.gamma,t.from=T,t.moves+=1,t.trail.push(P),t.state=P,t.ended=!1,z||t.moves>=co){let{history:E}=t;t.outcomes[P===5?"goal":P===9?"pit":"timeout"]+=1,E.xs.push(t.episode),E.ys.push(t.moves),E.xs.length>uo&&(E.xs.shift(),E.ys.shift()),t.episode+=1,t.moves=0,t.state=18,t.trail.length=0,t.trail.push(18),t.ended=!0}}function b(){t.q.forEach(p=>p.fill(0)),t.state=18,t.from=18,t.ended=!1,t.episode=1,t.moves=0,t.trail.length=0,t.trail.push(18),t.last=null,t.outcomes.goal=0,t.outcomes.pit=0,t.outcomes.timeout=0,t.history.xs.length=0,t.history.ys.length=0,t.budget=0}function m(p){let w=0;for(t.budget+=p/1e3*Ft[t.params.speed-1];t.budget>=1&&w<400;)t.budget-=1,w+=1,h();return w}return t}var x=24,Y=.45,kt=.07,j=-.9,Rt=1.32,wo=66,yo=50,xo=[0,-Math.PI/2,Math.PI,Math.PI/2],Ut=[0,21,44,0,0,-21,-44,0],W=n=>.12+n*.085,M=n=>n%6-5/2,L=n=>Math.floor(n/6)-3/2,ot=n=>St.has(n)?1:n===5?2:n===9?3:0,Yt=Array.from({length:x},(n,d)=>{let t=ot(d);return t?["","Wall","Goal: +10, the episode ends","Pit: \u221210, the episode ends"][t]:`Row ${Math.floor(d/6)+1}, column ${d%6+1}${d===18?" (start)":""}`}),Q=6/2-.05,B=4/2-.05,No={target:[0,0,0],points:[[-Q,j,B],[Q,j,B],[-Q,j,-B],[Q,j,-B],[-Q,W(10),-B],[Q,W(10),-B],[-Q,W(6),B],[Q,W(6),B],[-1.95,Rt,-.95],[-1.05,Rt,.95]],margin:.95,azimuth:-.34,elevation:.84,minElevation:.25,sway:.1,period:28},Ao=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 3) in vec4 aCell;
layout(location = 4) in vec4 aQ;
layout(location = 5) in vec4 aState;
out vec3 vWorld;
out vec3 vNormal;
out vec2 vLocal;
flat out vec4 vQ;
flat out vec4 vCell;
flat out vec4 vState;

void main() {
  // The template's top half goes to the column's top and its bottom half to the floor (geometry.js, stretch).
  float y = aPosition.y > 0.0 ? aCell.z - ${kt} + (aPosition.y - 1e-4) : ${j} + ${kt} + (aPosition.y + 1e-4);
  vec3 world = vec3(aCell.x + aPosition.x, y, aCell.y + aPosition.z);

  vWorld = world;
  vNormal = aNormal;
  vLocal = aPosition.xz;
  vQ = aQ;
  vCell = aCell;
  vState = aState;
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(world, 1.0);
#else
  gl_Position = uViewProj * vec4(world, 1.0);
#endif
}
`,bo=`
in vec3 vWorld;
in vec3 vNormal;
in vec2 vLocal;
flat in vec4 vQ;
flat in vec4 vCell;
flat in vec4 vState;
uniform vec3 uNeutral;
uniform vec3 uNegative;
uniform vec3 uPositive;
uniform vec3 uWall;
uniform vec3 uHighlight;
uniform vec2 uGlow;

// The diverging colours of the 2D figure (diverging() of viz/lib.js, mixed in sRGB), as linear albedo.
vec3 diverging(float t) {
  t = clamp(t, -1.0, 1.0);
  return toLinear(t < 0.0 ? mix(uNeutral, uNegative, -t) : mix(uNeutral, uPositive, t));
}

void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);
  float onTop = smoothstep(0.55, 0.92, n.y);
  int kind = int(vCell.w + 0.5);
  float best = max(max(vQ.x, vQ.y), max(vQ.z, vQ.w));
  vec2 l = vLocal;
  // The triangle of the top that the point is in: up (-z), right (+x), down (+z) or left (-x).
  float q = abs(l.x) > abs(l.y) ? (l.x > 0.0 ? vQ.y : vQ.w) : (l.y < 0.0 ? vQ.x : vQ.z);
  float diagonal = abs(abs(l.x) - abs(l.y));
  float groove = smoothstep(0.0, max(fwidth(diagonal) * 1.2, 0.002), diagonal - 0.003);
  float lift = clamp((vWorld.y - ${j}) / 0.9, 0.0, 1.0);
  Material m;

  m.albedo = mix(diverging(best) * 0.78, diverging(q) * mix(0.9, 1.0, groove), onTop);
  m.roughness = 0.44;
  m.metalness = 0.0;
  m.emissive = vec3(0.0);
  // The columns shade each other towards the floor.
  m.ao = mix(mix(0.42, 1.0, sqrt(lift)), 1.0, onTop);

  if (kind == 1) {
    m.albedo = uWall;
    m.roughness = 0.82;
  } else if (kind == 2) {
    m.albedo = toLinear(uPositive);
    m.emissive = toLinear(uPositive) * uGlow.x * onTop;
  } else if (kind == 3) {
    m.albedo = toLinear(uNegative) * 0.55;
    m.emissive = toLinear(uNegative) * uGlow.y * onTop;
  }

  // The cell under the pointer or with the keyboard's focus: a glowing rim round its top.
  float rim = smoothstep(0.33, 0.45, max(abs(l.x), abs(l.y)));
  m.emissive += uHighlight * vState.x * (rim * onTop + (1.0 - onTop) * 0.18);

  writeColor(shade(m, vWorld, n, v, shadowAt(vWorld, n)), 1.0);
}
`,Mo=`
layout(location = 0) in vec4 aPoint;
out float vAlpha;

void main() {
  vAlpha = aPoint.w;
  gl_Position = uViewProj * vec4(aPoint.xyz, 1.0);
}
`,Lo=`
in float vAlpha;
uniform vec4 uColor;

void main() {
  writeColor(uColor.rgb, uColor.a * vAlpha);
}
`,To=`
layout(location = 0) in vec3 aPosition;
uniform vec4 uCenter;
out vec2 vLocal;

void main() {
  vLocal = aPosition.xz;
  gl_Position = uViewProj * vec4(uCenter.xyz + vec3(aPosition.x, 0.0, aPosition.z) * uCenter.w, 1.0);
}
`,Po=`
in vec2 vLocal;
uniform vec4 uColor;

void main() {
  float r = length(vLocal);
  float ring = smoothstep(0.72, 0.86, r) * (1.0 - smoothstep(0.96, 1.0, r));
  writeColor(uColor.rgb, uColor.a * ring);
}
`;function Co(n,d){let{gl:t}=n,u=Ht(),g=new Float32Array(x*12),h=new Float32Array(x),b=new Float32Array(x),m=new Float32Array(x*4),p=new Float32Array(x),w=new Float32Array(x),T=new Float32Array(x),k=new Float32Array(x),P=new Float32Array(x),I=new Float32Array(808),z=new Float32Array(x*4),O=new Float32Array(4),E=new Float32Array(3),$=new Float32Array(3),l={neutral:new Float32Array(3),negative:new Float32Array(3),positive:new Float32Array(3),wall:new Float32Array(3),ink:new Float32Array(3),agent:new Float32Array(3),inkText:new Float32Array(3),white:new Float32Array(3),onGoal:new Float32Array(3),highlight:new Float32Array(3),trail:new Float32Array(4),glow:new Float32Array(2),goalLight:new Float32Array(3),pitLight:new Float32Array(3),goalRing:new Float32Array(3),pitRing:new Float32Array(3),surface:new Float32Array(3),line:new Float32Array(3),cardInk:new Float32Array(3),muted:new Float32Array(3),accent:new Float32Array(3)},s={from:18,to:18,t:1,duration:.3,respawn:!1,vanish:0,appear:1,x:M(18),y:.3,z:L(18)},S={cell:-1,t:1},X={world:!0,right:new Float32Array(3),up:new Float32Array(3),halo:new Float32Array(4),haloWidth:0},$t={world:!0,right:Float32Array.of(1,0,0),up:Float32Array.of(0,1,0),halo:new Float32Array(4),haloWidth:0},et={world:!1,pixels:!0,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:0},ct=Ct(n,jt(),x),ut=Ct(n,Bt(1,40,24),1),at=n.text.batch(640),wt=n.text.batch(16),H=n.text.batch(96),Z=d.running,N=!0,ft=!0,yt=-1,rt=-1,ht=d.focused,mt=-1,Ot=-1/0,nt=!0,xt=!0,At=0,D=0,C=null;Object.assign(u.params,d.params),u.resume(d.state),s.from=u.state,s.to=u.state,n.floor.height=j,n.floor.footprint=[0,0,6/2-.05,4/2-.05],n.floor.contact=.4,n.floor.reach=.32,n.floor.pool=4.5,n.bounds.center=[0,0,0],n.bounds.radius=4.2,n.lightCount=3;function bt(o){for(let e=0;e<x;e++){let r=ot(e),a=u.q[e];b[e]=r===1?Rt:W(r===2?10:r===3?-10:tt(a));for(let i=0;i<4;i++)z[4*e+i]=a[i];let c=r?-1:qt(a);if(k[e]=c>=0?1:0,c>=0){let i=xo[c];for(;i-p[e]>Math.PI;)i-=2*Math.PI;for(;i-p[e]<-Math.PI;)i+=2*Math.PI;w[e]=i,(o||T[e]<.01)&&(p[e]=i)}o&&(h[e]=b[e])}N=!0}function Xt(o){let e=n.still,r=!1;for(let a=0;a<x;a++){let c=ot(a),i=u.q[a],v=a===rt||a===ht||a===mt?1:0;h[a]=e?b[a]:U(h[a],b[a],9,o),T[a]=e?k[a]:U(T[a],k[a],10,o),p[a]=e?w[a]:U(p[a],w[a],12,o),P[a]=e?v:U(P[a],v,14,o),r=r||Math.abs(h[a]-b[a])>.001||Math.abs(T[a]-k[a])>.001||Math.abs(p[a]-w[a])>.001||Math.abs(P[a]-v)>.001;for(let f=0;f<4;f++){let A=c===2?1:c===3?-1:c===1?0:i[f]/10,y=4*a+f;m[y]=e?A:U(m[y],A,9,o),r=r||Math.abs(m[y]-A)>.001}}return r}function Zt(){for(let o=0;o<x;o++){let e=12*o;g[e]=M(o),g[e+1]=L(o),g[e+2]=h[o],g[e+3]=ot(o),g[e+4]=m[4*o],g[e+5]=m[4*o+1],g[e+6]=m[4*o+2],g[e+7]=m[4*o+3],g[e+8]=P[o]}ft=!0}function Jt(){let o=.34-.15*D,e=0;for(let r=0;r<x;r++){let a=T[r];a>.01&&(ct.set(e,M(r),h[r]-.004,L(r),p[r],o*a,.55*a,o*a,n.dark?.6:0,l.ink[0],l.ink[1],l.ink[2],.32),e+=1)}ct.count=e}function Kt(o){let e=n.still;s.t<1&&(s.t=e?1:Math.min(1,s.t+o/s.duration));let r=s.t,a=r*r*(3-2*r),c=h[s.from],i=h[s.to],v=e?0:4*(.32+Math.abs(i-c)*.6)*a*(1-a),f=1;return s.respawn&&r>=1&&(s.vanish=e?1:Math.min(1,s.vanish+o/.22),s.vanish>=1&&(s.respawn=!1,s.vanish=0,s.from=18,s.to=18,s.appear=e?1:0)),s.respawn?f=1-s.vanish:s.appear<1&&(s.appear=e?1:Math.min(1,s.appear+o/.22),f=s.appear),s.x=M(s.from)+(M(s.to)-M(s.from))*a,s.z=L(s.from)+(L(s.to)-L(s.from))*a,s.y=c+(i-c)*a+.17+v,ut.set(0,s.x,s.y,s.z,0,.15*f,.15*f,.15*f,n.dark?5:.3,l.agent[0],l.agent[1],l.agent[2],.3),ut.count=f>.01?1:0,s.t<1||s.respawn||s.appear<1}function to(){let o=u.trail,e=Math.min(o.length,101),r=o.length-e,a=0;for(let c=0;c<e;c++){let i=o[r+c],v=o[Math.max(0,r+c-1)],f=o[Math.min(o.length-1,r+c+1)],A=M(f)-M(v),y=L(f)-L(v),F=Math.hypot(A,y)||1,lt=.2+.8*(c+1)/e,st=h[i]+.17;A/=F,y/=F;for(let V=-1;V<=1;V+=2)I[a]=M(i)-y*.045*V,I[a+1]=st,I[a+2]=L(i)+A*.045*V,I[a+3]=lt,a+=4}return e}function oo(o){let e=Math.max(-1,Math.min(1,o/10)),r=e<0?l.negative:l.positive,a=Math.abs(e);return Dt(l.neutral[0]+(r[0]-l.neutral[0])*a,l.neutral[1]+(r[1]-l.neutral[1])*a,l.neutral[2]+(r[2]-l.neutral[2])*a)<=.25}function eo(){let o=X.up;at.clear(),wt.clear();for(let e=0;e<x;e++){let r=ot(e),a=M(e),c=L(e);if(r===2||r===3){let i=r===2?h[e]+.004:W(0)+.02,v=r===2?l.onGoal:n.dark?l.white:l.inkText;at.text(r===2?"+10":"\u221210",a+o[0]*.07,i,c+o[2]*.07,.32,v,.5,-.12,1),at.text(r===2?"goal":"pit",a-o[0]*.2,i,c-o[2]*.2,.17,v,.5,-.36,1)}else if(!r&&D>.01)for(let i=0;i<4;i++){let v=z[4*e+i],f=Math.abs(v)>6&&oo(v)?l.white:l.inkText;at.number(v,1,a+K[i][0]*.3,h[e]+.004,c+K[i][1]*.3,.14,f,.5,-.36,D)}}wt.text("start",M(18),h[18]-.19,L(18)+Y+.004,.17,n.dark?l.white:l.inkText,.5,-.36,.9)}function Et(){let o=n.colors,e=n.studio.exposure,r=n.dark;_(o.neutral,l.neutral),_(o.red,l.negative),_(o.blue,l.positive),pt(o.wall,l.wall),pt(o.ink,l.ink),pt(r?o.ink:o.violet,l.agent),dt(o.ink,e).forEach((a,c)=>{l.inkText[c]=a}),dt(r?"#e2e8f0":"#ffffff",e).forEach((a,c)=>{l.white[c]=a}),dt(r?o.surface:"#ffffff",e).forEach((a,c)=>{l.onGoal[c]=a}),l.glow[0]=r?3.2:.55,l.glow[1]=r?3.6:.6,J(l.highlight,_(r?o.yellow:o.violet,l.highlight),r?3.5:1.6),J(l.goalLight,l.positive,r?2.2:.35),J(l.pitLight,l.negative,r?2.4:.35),J(l.goalRing,l.positive,r?6:1.2),J(l.pitRing,l.negative,r?6:1.2),l.trail[0]=l.ink[0]*(r?1.4:1),l.trail[1]=l.ink[1]*(r?1.4:1),l.trail[2]=l.ink[2]*(r?1.4:1),l.trail[3]=r?.5:.34,_(o.surface,l.surface),_(o.axis,l.line),_(o.ink,l.cardInk),_(o.muted,l.muted),_(o.blue,l.accent),et.halo.set(l.line),et.halo[3]=1,N=!0}function ao(o,e){let r=ht>=0?ht:rt>=0?rt:mt;if(H.clear(),r<0)return;let a=ot(r),c=Gt(O,n.camera.viewProj,M(r),h[r]+(a===1?.05:.3),L(r));if(c[3]<=0)return;let i=n.ratio,v=11*i,f=13*i,A=9*i,y=Math.max(H.width(Yt[r])*v,a?0:150*i)+2*A,F=(a?16:78)*i+2*A,lt=Math.max(6*i,Math.min(o-y-6*i,(c[0]*.5+.5)*o-y/2)),st=Math.max(6*i,Math.min(e-F-6*i,(c[1]*.5+.5)*e+14*i));if(H.panel(lt,st,0,0,0,y,F,8*i,l.surface,.95,!0),H.text(Yt[r],lt+A,st+F-A-v*.8,0,v,l.muted,0,-.1,1),a)return;let V=u.q[r],_t=tt(V),no=lt+y/2,lo=st+A+30*i;for(let G=0;G<4;G++){let Wt=no+Ut[2*G]*i,zt=lo+Ut[2*G+1]*i;H.text(G===0?"\u2191":G===1?"\u2192":G===2?"\u2193":"\u2190",Wt-8*i,zt,0,f,l.muted,1,-.36,1),H.number(V[G],2,Wt-5*i,zt,0,f,V[G]===_t&&_t!==0?l.accent:l.cardInk,0,-.36,1)}}function It(o,e){let r=-1,a=1/0;for(let c=0;c<x;c++){E[0]=M(c)-Y,E[1]=j,E[2]=L(c)-Y,$[0]=M(c)+Y,$[1]=h[c],$[2]=L(c)+Y;let i=0,v=1/0;for(let f=0;f<3;f++){let A=(E[f]-o[f])/e[f],y=($[f]-o[f])/e[f];i=Math.max(i,Math.min(A,y)),v=Math.min(v,Math.max(A,y))}i<=v&&i<a&&(a=i,r=c)}return r}function ro(o){let{history:e,outcomes:r,last:a}=u,c=e.xs.length;for(;c>0&&e.xs[c-1]>At;)c-=1;n.send({type:"state",episode:u.episode,moves:u.moves,goal:r.goal,pit:r.pit,timeout:r.timeout,last:a?{...a}:null,xs:e.xs.slice(c),ys:e.ys.slice(c),cleared:xt,q:z.slice()}),At=e.xs.length?e.xs[e.xs.length-1]:0,xt=!1,nt=!1,Ot=o}function Nt(o){let e=Ft[u.params.speed-1];o===1&&e<=15&&!n.still?(s.from=s.respawn?18:s.to,s.to=u.last.next,s.t=0,s.duration=Math.min(.3,.8/e),s.respawn=u.ended,s.vanish=0,s.appear=1,u.ended&&(u.last.next===5||u.last.next===9)&&(S.cell=u.last.next,S.t=-s.duration/.75)):o>0&&(s.from=u.state,s.to=u.state,s.t=1,s.respawn=!1,s.vanish=0,s.appear=1),bt(!1),nt=!0}return bt(!0),Et(),{drawsFloor:!0,state:u.snapshot,gpu(){let o=Mt(t,t.ARRAY_BUFFER,g.byteLength,t.DYNAMIC_DRAW),e=Mt(t,t.ARRAY_BUFFER,I.byteLength,t.DYNAMIC_DRAW),r={positions:new Float32Array([-1,0,-1,1,0,-1,-1,0,1,1,0,1]),normals:new Float32Array([0,1,0,0,1,0,0,1,0,0,1,0]),indices:new Uint16Array([0,2,1,1,2,3])};C={columnBuffer:o,columns:Tt(t,Qt(Y,0,Y,kt,4,!0),{buffer:o,stride:48,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16},{location:5,size:4,offset:32}]}),column:n.program({vertex:Ao,fragment:bo,shadow:!0}),trailBuffer:e,trail:Vt(t,[{buffer:e,location:0,size:4}]),trailProgram:n.program({vertex:Mo,fragment:Lo}),trailCount:0,ring:Tt(t,r),ringProgram:n.program({vertex:To,fragment:Po})},ct.gpu(),ut.gpu(),ft=!0,N=!0,yt=-1},theme(){Et()},motion(){N=!0},message(o){switch(o.type){case"params":Object.assign(u.params,o.params);break;case"run":Z=o.running,u.budget=0;break;case"step":Z=!1,u.move(),Nt(1);break;case"reset":Z=!1,u.reset(),s.from=18,s.to=18,s.t=1,s.respawn=!1,s.vanish=0,s.appear=1,xt=!0,At=0,bt(!1),nt=!0;break;case"focus":ht=o.cell;break;default:}N=!0},hover(o,e){let r=o?It(o,e):-1;r!==rt&&(rt=r,N=!0)},tap(o,e){let r=It(o,e);mt=r===mt?-1:r,N=!0},update(o,e){let r=e*1e3;if(Z){let F=u.advance(o*1e3);F&&Nt(F)}let a=Xt(o),c=Kt(o);S.t<1&&(S.t=n.still?1:S.t+o/.75);let i=n.camera,f=n.height/2/Math.tan(i.fov/2)/i.distance>=wo?1:0,A=D;D=n.still?f:U(D,f,10,o);let y=(Math.round(i.azimuth/(Math.PI/2))%4+4)%4;if(y!==yt){let F=y*(Math.PI/2);yt=y,X.right[0]=Math.cos(F),X.right[2]=-Math.sin(F),X.up[0]=-Math.sin(F),X.up[2]=-Math.cos(F),N=!0}return(N||a||c||Math.abs(A-D)>1e-4)&&(Zt(),Jt(),eo(),C&&(C.trailCount=to()),n.shadowsMoved()),n.light(0,M(5),W(10)+.45,L(5),3.2,l.goalLight[0],l.goalLight[1],l.goalLight[2]),n.light(1,M(9),W(-10)+.3,L(9),2.4,l.pitLight[0],l.pitLight[1],l.pitLight[2]),n.light(2,s.x,s.y,s.z,2.2,n.dark?1.6:0,n.dark?1.5:0,n.dark?1.4:0),nt&&(!Z||r-Ot>=yo)&&ro(r),N=!1,Z||a||c||S.t<1||Math.abs(D-f)>1e-4||nt},draw(o){if(!C)return;let e=o==="shadow",r=e?C.column.shadow:C.column.color;if(ft&&(Lt(t,C.columnBuffer,g),ft=!1),t.useProgram(r.program),!e){let a=r.uniforms;t.uniform3fv(a.uNeutral,l.neutral),t.uniform3fv(a.uNegative,l.negative),t.uniform3fv(a.uPositive,l.positive),t.uniform3fv(a.uWall,l.wall),t.uniform3fv(a.uHighlight,l.highlight),t.uniform2fv(a.uGlow,l.glow)}if(Pt(t,C.columns,x),ct.draw(o),ut.draw(o),!e){if(n.drawFloor(),at.draw(X),wt.draw($t),t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),t.depthMask(!1),C.trailCount>1){let a=C.trailProgram.color;Lt(t,C.trailBuffer,I,C.trailCount*8),t.useProgram(a.program),t.uniform4fv(a.uniforms.uColor,l.trail),t.bindVertexArray(C.trail),t.drawArrays(t.TRIANGLE_STRIP,0,C.trailCount*2)}if(S.t>0&&S.t<1&&S.cell>=0){let a=C.ringProgram.color,c=S.cell===5?l.goalRing:l.pitRing;t.useProgram(a.program),t.uniform4f(a.uniforms.uCenter,M(S.cell),h[S.cell]+.012,L(S.cell),.12+S.t*.85),t.uniform4f(a.uniforms.uColor,c[0],c[1],c[2],1-S.t),Pt(t,C.ring)}t.depthMask(!0),t.disable(t.BLEND)}},overlay(o,e){ao(o,e),et.screenWidth=o,et.screenHeight=e,H.draw(et)},resize(){N=!0}}}export{No as camera,Co as default};
