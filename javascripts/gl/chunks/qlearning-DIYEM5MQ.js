import{b as yt}from"./chunk-LK2S6S4J.js";import{h as Dt,i as wt,j as z,k as H,l as q,p as it,q as Vt,r as ct,s as ut,w as Qt,x as Ut,y as Yt}from"./chunk-ILQZQFNM.js";var Ft=new Set([7,13]),so=10,io=-10,co=100,St=[2,5,15,60,250,1e3],uo=400,K=[[0,-1],[1,0],[0,1],[-1,0]];function fo(r){return r===5||r===9}function mo(r,h,t={}){let c=r%6,m=Math.floor(r/6),v=c+K[h][0],d=m+K[h][1],f=r;return v>=0&&d>=0&&v<6&&d<4&&!Ft.has(d*6+v)&&(f=d*6+v),t.next=f,t.reward=f===5?so:f===9?io:0,t.done=fo(f),t}function ho(){return Array.from({length:24},()=>[0,0,0,0])}function tt(r){return Math.max(r[0],r[1],r[2],r[3])}function vo(r,h,t=Math.random){let c=r[h],m=tt(c),v=0;for(let f=0;f<4;f++)c[f]===m&&(v+=1);let d=Math.floor(t()*v);for(let f=0;f<4;f++)if(c[f]===m){if(d===0)return f;d-=1}return 0}function po(r,h,t,c=Math.random){return c()<t?Math.floor(c()*K.length):vo(r,h,c)}function go(r,h,t,c,m,v,d,f,g={}){let y=r[h][t],A=v?0:tt(r[m]),T=c+f*A,E=T-y;return r[h][t]=y+d*E,g.old=y,g.future=A,g.target=T,g.error=E,g.value=r[h][t],g}function jt(r){let h=tt(r),t=-1;for(let c=0;c<4;c++)if(r[c]===h){if(t>=0)return-1;t=c}return h===0?-1:t}function Ht(r=Math.random){let h={next:0,reward:0,done:!1},t={q:ho(),state:18,from:18,ended:!1,episode:1,moves:0,trail:[18],last:null,outcomes:{goal:0,pit:0,timeout:0},history:{xs:[],ys:[]},params:{alpha:.5,gamma:.9,epsilon:.2,speed:2},budget:0,move:c,reset:m,advance:v};function c(){let{q:d,params:f}=t,g=t.state,y=po(d,g,f.epsilon,r),{next:A,reward:T,done:E}=mo(g,y,h),M=t.last||(t.last={});if(go(d,g,y,T,A,E,f.alpha,f.gamma,M),M.state=g,M.action=y,M.reward=T,M.next=A,M.done=E,M.alpha=f.alpha,M.gamma=f.gamma,t.from=g,t.moves+=1,t.trail.push(A),t.state=A,t.ended=!1,E||t.moves>=co){let{history:N}=t;t.outcomes[A===5?"goal":A===9?"pit":"timeout"]+=1,N.xs.push(t.episode),N.ys.push(t.moves),N.xs.length>uo&&(N.xs.shift(),N.ys.shift()),t.episode+=1,t.moves=0,t.state=18,t.trail.length=0,t.trail.push(18),t.ended=!0}}function m(){t.q.forEach(d=>d.fill(0)),t.state=18,t.from=18,t.ended=!1,t.episode=1,t.moves=0,t.trail.length=0,t.trail.push(18),t.last=null,t.outcomes.goal=0,t.outcomes.pit=0,t.outcomes.timeout=0,t.history.xs.length=0,t.history.ys.length=0,t.budget=0}function v(d){let f=0;for(t.budget+=d/1e3*St[t.params.speed-1];t.budget>=1&&f<400;)t.budget-=1,f+=1,c();return f}return t}var At=12,wo=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 3) in vec4 aPlace;
layout(location = 4) in vec4 aScale;
layout(location = 5) in vec4 aColor;
out vec3 vWorld;
out vec3 vNormal;
flat out vec4 vColor;
flat out float vGlow;

void main() {
  float c = cos(aPlace.w);
  float s = sin(aPlace.w);
  vec3 p = aPosition * aScale.xyz;
  vec3 world = aPlace.xyz + vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  vec3 n = aNormal / aScale.xyz;

  vWorld = world;
  vNormal = vec3(c * n.x + s * n.z, n.y, -s * n.x + c * n.z);
  vColor = aColor;
  vGlow = aScale.w;
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(world, 1.0);
#else
  gl_Position = uViewProj * vec4(world, 1.0);
#endif
}
`,yo=`
in vec3 vWorld;
in vec3 vNormal;
flat in vec4 vColor;
flat in float vGlow;
uniform float uGhost;
uniform vec3 uRim;

void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);

  if (uGhost > 0.0) {
    writeColor(vColor.rgb * 0.9, uGhost);
    return;
  }

  Material m;
  m.albedo = vColor.rgb;
  m.roughness = vColor.a;
  m.metalness = 0.0;
  m.emissive = vColor.rgb * vGlow;
  m.ao = 1.0;

  vec3 color = shade(m, vWorld, n, v, shadowAt(vWorld, n));
  // A rim of light along the silhouette (the dark theme's accent).
  color += uRim * pow(1.0 - max(dot(n, v), 0.0), 3.0);
  writeColor(color, 1.0);
}
`;function kt(r,h,t){let{gl:c}=r,m=new Float32Array(t*At),v=new Float32Array(3),d=null,f=!1,g={data:m,count:0,rim:v,set(y,A,T,E,M,N,Rt,$,Z,l,s,P,G){let S=y*At;m[S]=A,m[S+1]=T,m[S+2]=E,m[S+3]=M,m[S+4]=N,m[S+5]=Rt,m[S+6]=$,m[S+7]=Z,m[S+8]=l,m[S+9]=s,m[S+10]=P,m[S+11]=G,f=!1},gpu(){let y=it(c,c.ARRAY_BUFFER,m.byteLength,c.DYNAMIC_DRAW);d={buffer:y,mesh:ct(c,h,{buffer:y,stride:At*4,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16},{location:5,size:4,offset:32}]}),program:r.program({vertex:wo,fragment:yo,shadow:!0})},f=!1},draw(y,A=0){if(!g.count)return;f||(c.bindBuffer(c.ARRAY_BUFFER,d.buffer),c.bufferSubData(c.ARRAY_BUFFER,0,m,0,g.count*At),f=!0);let T=y==="shadow"?d.program.shadow:d.program.color;c.useProgram(T.program),y!=="shadow"&&(c.uniform1f(T.uniforms.uGhost,A),c.uniform3f(T.uniforms.uRim,v[0],v[1],v[2])),ut(c,d.mesh,g.count)}};return g}var b=24,X=.45,Et=.07,U=-.9,Ot=1.32,Ao=66,xo=50,bo=[0,-Math.PI/2,Math.PI,Math.PI/2],qt=[0,21,44,0,0,-21,-44,0],I=r=>.12+r*.085,L=r=>r%6-5/2,C=r=>Math.floor(r/6)-3/2,ot=r=>Ft.has(r)?1:r===5?2:r===9?3:0,Xt=Array.from({length:b},(r,h)=>{let t=ot(h);return t?["","Wall","Goal: +10, the episode ends","Pit: \u221210, the episode ends"][t]:`Row ${Math.floor(h/6)+1}, column ${h%6+1}${h===18?" (start)":""}`}),V=6/2-.05,Q=4/2-.05,Bo={target:[0,0,0],points:[[-V,U,Q],[V,U,Q],[-V,U,-Q],[V,U,-Q],[-V,I(10),-Q],[V,I(10),-Q],[-V,I(6),Q],[V,I(6),Q],[-1.95,Ot,-.95],[-1.05,Ot,.95]],margin:.95,azimuth:-.34,elevation:.84,minElevation:.25,sway:.1,period:28},Ro=`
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
  float y = aPosition.y > 0.0 ? aCell.z - ${Et} + (aPosition.y - 1e-4) : ${U} + ${Et} + (aPosition.y + 1e-4);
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
`,Mo=`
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
  float lift = clamp((vWorld.y - ${U}) / 0.9, 0.0, 1.0);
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
`,Po=`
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
`,Co=`
layout(location = 0) in vec3 aPosition;
uniform vec4 uCenter;
out vec2 vLocal;

void main() {
  vLocal = aPosition.xz;
  gl_Position = uViewProj * vec4(uCenter.xyz + vec3(aPosition.x, 0.0, aPosition.z) * uCenter.w, 1.0);
}
`,To=`
in vec2 vLocal;
uniform vec4 uColor;

void main() {
  float r = length(vLocal);
  float ring = smoothstep(0.72, 0.86, r) * (1.0 - smoothstep(0.96, 1.0, r));
  writeColor(uColor.rgb, uColor.a * ring);
}
`;function ft(r,h,t){return r[0]=H(h[0])*t,r[1]=H(h[1])*t,r[2]=H(h[2])*t,r}function Fo(r,h,t){return .2126*H(r)+.7152*H(h)+.0722*H(t)}function So(r,h){let{gl:t}=r,c=Ht(),m=new Float32Array(b*12),v=new Float32Array(b),d=new Float32Array(b),f=new Float32Array(b*4),g=new Float32Array(b),y=new Float32Array(b),A=new Float32Array(b),T=new Float32Array(b),E=new Float32Array(b),M=new Float32Array(808),N=new Float32Array(b*4),Rt=new Float32Array(4),$=new Float32Array(3),Z=new Float32Array(3),l={neutral:new Float32Array(3),negative:new Float32Array(3),positive:new Float32Array(3),wall:new Float32Array(3),ink:new Float32Array(3),agent:new Float32Array(3),inkText:new Float32Array(3),white:new Float32Array(3),onGoal:new Float32Array(3),highlight:new Float32Array(3),trail:new Float32Array(4),glow:new Float32Array(2),goalLight:new Float32Array(3),pitLight:new Float32Array(3),goalRing:new Float32Array(3),pitRing:new Float32Array(3),surface:new Float32Array(3),line:new Float32Array(3),cardInk:new Float32Array(3),muted:new Float32Array(3),accent:new Float32Array(3)},s={from:18,to:18,t:1,duration:.3,respawn:!1,vanish:0,appear:1,x:L(18),y:.3,z:C(18)},P={cell:-1,t:1},G={world:!0,right:new Float32Array(3),up:new Float32Array(3),halo:new Float32Array(4),haloWidth:0},S={world:!0,right:Float32Array.of(1,0,0),up:Float32Array.of(0,1,0),halo:new Float32Array(4),haloWidth:0},et={world:!1,pixels:!0,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:0},ht=kt(r,Yt(),b),vt=kt(r,Ut(1,40,24),1),at=r.text.batch(640),Mt=r.text.batch(16),j=r.text.batch(96),J=!!(h&&h.running),_=!0,pt=!0,Pt=-1,rt=-1,dt=-1,gt=-1,Nt=-1/0,nt=!0,Lt=!0,Ct=0,B=0,F=null;Object.assign(c.params,h&&h.params),r.floor.height=U,r.floor.footprint=[0,0,6/2-.05,4/2-.05],r.floor.contact=.4,r.floor.reach=.32,r.floor.pool=4.5,r.bounds.center=[0,0,0],r.bounds.radius=4.2,r.lightCount=3;function Tt(o){for(let e=0;e<b;e++){let n=ot(e),a=c.q[e];d[e]=n===1?Ot:I(n===2?10:n===3?-10:tt(a));for(let i=0;i<4;i++)N[4*e+i]=a[i];let u=n?-1:jt(a);if(T[e]=u>=0?1:0,u>=0){let i=bo[u];for(;i-g[e]>Math.PI;)i-=2*Math.PI;for(;i-g[e]<-Math.PI;)i+=2*Math.PI;y[e]=i,(o||A[e]<.01)&&(g[e]=i)}o&&(v[e]=d[e])}_=!0}function $t(o){let e=r.still,n=!1;for(let a=0;a<b;a++){let u=ot(a),i=c.q[a],w=a===rt||a===dt||a===gt?1:0;v[a]=e?d[a]:q(v[a],d[a],9,o),A[a]=e?T[a]:q(A[a],T[a],10,o),g[a]=e?y[a]:q(g[a],y[a],12,o),E[a]=e?w:q(E[a],w,14,o),n=n||Math.abs(v[a]-d[a])>.001||Math.abs(A[a]-T[a])>.001||Math.abs(g[a]-y[a])>.001||Math.abs(E[a]-w)>.001;for(let p=0;p<4;p++){let R=u===2?1:u===3?-1:u===1?0:i[p]/10,x=4*a+p;f[x]=e?R:q(f[x],R,9,o),n=n||Math.abs(f[x]-R)>.001}}return n}function Zt(){for(let o=0;o<b;o++){let e=12*o;m[e]=L(o),m[e+1]=C(o),m[e+2]=v[o],m[e+3]=ot(o),m[e+4]=f[4*o],m[e+5]=f[4*o+1],m[e+6]=f[4*o+2],m[e+7]=f[4*o+3],m[e+8]=E[o]}pt=!0}function Jt(){let o=.34-.15*B,e=0;for(let n=0;n<b;n++){let a=A[n];a>.01&&(ht.set(e,L(n),v[n]-.004,C(n),g[n],o*a,.55*a,o*a,r.dark?.6:0,l.ink[0],l.ink[1],l.ink[2],.32),e+=1)}ht.count=e}function Kt(o){let e=r.still;s.t<1&&(s.t=e?1:Math.min(1,s.t+o/s.duration));let n=s.t,a=n*n*(3-2*n),u=v[s.from],i=v[s.to],w=e?0:4*(.32+Math.abs(i-u)*.6)*a*(1-a),p=1;return s.respawn&&n>=1&&(s.vanish=e?1:Math.min(1,s.vanish+o/.22),s.vanish>=1&&(s.respawn=!1,s.vanish=0,s.from=18,s.to=18,s.appear=e?1:0)),s.respawn?p=1-s.vanish:s.appear<1&&(s.appear=e?1:Math.min(1,s.appear+o/.22),p=s.appear),s.x=L(s.from)+(L(s.to)-L(s.from))*a,s.z=C(s.from)+(C(s.to)-C(s.from))*a,s.y=u+(i-u)*a+.17+w,vt.set(0,s.x,s.y,s.z,0,.15*p,.15*p,.15*p,r.dark?5:.3,l.agent[0],l.agent[1],l.agent[2],.3),vt.count=p>.01?1:0,s.t<1||s.respawn||s.appear<1}function to(){let o=c.trail,e=Math.min(o.length,101),n=o.length-e,a=0;for(let u=0;u<e;u++){let i=o[n+u],w=o[Math.max(0,n+u-1)],p=o[Math.min(o.length-1,n+u+1)],R=L(p)-L(w),x=C(p)-C(w),k=Math.hypot(R,x)||1,lt=.2+.8*(u+1)/e,st=v[i]+.17;R/=k,x/=k;for(let D=-1;D<=1;D+=2)M[a]=L(i)-x*.045*D,M[a+1]=st,M[a+2]=C(i)+R*.045*D,M[a+3]=lt,a+=4}return e}function oo(o){let e=Math.max(-1,Math.min(1,o/10)),n=e<0?l.negative:l.positive,a=Math.abs(e);return Fo(l.neutral[0]+(n[0]-l.neutral[0])*a,l.neutral[1]+(n[1]-l.neutral[1])*a,l.neutral[2]+(n[2]-l.neutral[2])*a)<=.25}function eo(){let o=G.up;at.clear(),Mt.clear();for(let e=0;e<b;e++){let n=ot(e),a=L(e),u=C(e);if(n===2||n===3){let i=n===2?v[e]+.004:I(0)+.02,w=n===2?l.onGoal:r.dark?l.white:l.inkText;at.text(n===2?"+10":"\u221210",a+o[0]*.07,i,u+o[2]*.07,.32,w,.5,-.12,1),at.text(n===2?"goal":"pit",a-o[0]*.2,i,u-o[2]*.2,.17,w,.5,-.36,1)}else if(!n&&B>.01)for(let i=0;i<4;i++){let w=N[4*e+i],p=Math.abs(w)>6&&oo(w)?l.white:l.inkText;at.number(w,1,a+K[i][0]*.3,v[e]+.004,u+K[i][1]*.3,.14,p,.5,-.36,B)}}Mt.text("start",L(18),v[18]-.19,C(18)+X+.004,.17,r.dark?l.white:l.inkText,.5,-.36,.9)}function _t(){let o=r.colors,e=r.studio.exposure,n=r.dark;z(o.neutral,l.neutral),z(o.red,l.negative),z(o.blue,l.positive),wt(o.wall,l.wall),wt(o.ink,l.ink),wt(n?o.ink:o.violet,l.agent),yt(o.ink,e).forEach((a,u)=>{l.inkText[u]=a}),yt(n?"#e2e8f0":"#ffffff",e).forEach((a,u)=>{l.white[u]=a}),yt(n?o.surface:"#ffffff",e).forEach((a,u)=>{l.onGoal[u]=a}),l.glow[0]=n?3.2:.55,l.glow[1]=n?3.6:.6,ft(l.highlight,z(n?o.yellow:o.violet,l.highlight),n?3.5:1.6),ft(l.goalLight,l.positive,n?2.2:.35),ft(l.pitLight,l.negative,n?2.4:.35),ft(l.goalRing,l.positive,n?6:1.2),ft(l.pitRing,l.negative,n?6:1.2),l.trail[0]=l.ink[0]*(n?1.4:1),l.trail[1]=l.ink[1]*(n?1.4:1),l.trail[2]=l.ink[2]*(n?1.4:1),l.trail[3]=n?.5:.34,z(o.surface,l.surface),z(o.axis,l.line),z(o.ink,l.cardInk),z(o.muted,l.muted),z(o.blue,l.accent),et.halo.set(l.line),et.halo[3]=1,_=!0}function ao(o,e){let n=dt>=0?dt:rt>=0?rt:gt;if(j.clear(),n<0)return;let a=ot(n),u=Dt(Rt,r.camera.viewProj,L(n),v[n]+(a===1?.05:.3),C(n));if(u[3]<=0)return;let i=r.ratio,w=11*i,p=13*i,R=9*i,x=Math.max(j.width(Xt[n])*w,a?0:150*i)+2*R,k=(a?16:78)*i+2*R,lt=Math.max(6*i,Math.min(o-x-6*i,(u[0]*.5+.5)*o-x/2)),st=Math.max(6*i,Math.min(e-k-6*i,(u[1]*.5+.5)*e+14*i));if(j.panel(lt,st,0,0,0,x,k,8*i,l.surface,.95,!0),j.text(Xt[n],lt+R,st+k-R-w*.8,0,w,l.muted,0,-.1,1),a)return;let D=c.q[n],Wt=tt(D),no=lt+x/2,lo=st+R+30*i;for(let W=0;W<4;W++){let Gt=no+qt[2*W]*i,Bt=lo+qt[2*W+1]*i;j.text(W===0?"\u2191":W===1?"\u2192":W===2?"\u2193":"\u2190",Gt-8*i,Bt,0,p,l.muted,1,-.36,1),j.number(D[W],2,Gt-5*i,Bt,0,p,D[W]===Wt&&Wt!==0?l.accent:l.cardInk,0,-.36,1)}}function zt(o,e){let n=-1,a=1/0;for(let u=0;u<b;u++){$[0]=L(u)-X,$[1]=U,$[2]=C(u)-X,Z[0]=L(u)+X,Z[1]=v[u],Z[2]=C(u)+X;let i=0,w=1/0;for(let p=0;p<3;p++){let R=($[p]-o[p])/e[p],x=(Z[p]-o[p])/e[p];i=Math.max(i,Math.min(R,x)),w=Math.min(w,Math.max(R,x))}i<=w&&i<a&&(a=i,n=u)}return n}function ro(o){let{history:e,outcomes:n,last:a}=c,u=e.xs.length;for(;u>0&&e.xs[u-1]>Ct;)u-=1;r.send({type:"state",episode:c.episode,moves:c.moves,goal:n.goal,pit:n.pit,timeout:n.timeout,last:a?{...a}:null,xs:e.xs.slice(u),ys:e.ys.slice(u),cleared:Lt,q:N.slice()}),Ct=e.xs.length?e.xs[e.xs.length-1]:0,Lt=!1,nt=!1,Nt=o}function It(o){let e=St[c.params.speed-1];o===1&&e<=15&&!r.still?(s.from=s.respawn?18:s.to,s.to=c.last.next,s.t=0,s.duration=Math.min(.3,.8/e),s.respawn=c.ended,s.vanish=0,s.appear=1,c.ended&&(c.last.next===5||c.last.next===9)&&(P.cell=c.last.next,P.t=-s.duration/.75)):o>0&&(s.from=c.state,s.to=c.state,s.t=1,s.respawn=!1,s.vanish=0,s.appear=1),Tt(!1),nt=!0}return Tt(!0),_t(),{gpu(){let o=it(t,t.ARRAY_BUFFER,m.byteLength,t.DYNAMIC_DRAW),e=it(t,t.ARRAY_BUFFER,M.byteLength,t.DYNAMIC_DRAW),n={positions:new Float32Array([-1,0,-1,1,0,-1,-1,0,1,1,0,1]),normals:new Float32Array([0,1,0,0,1,0,0,1,0,0,1,0]),indices:new Uint16Array([0,2,1,1,2,3])};F={columnBuffer:o,columns:ct(t,Qt(X,0,X,Et,4,!0),{buffer:o,stride:48,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16},{location:5,size:4,offset:32}]}),column:r.program({vertex:Ro,fragment:Mo,shadow:!0}),trailBuffer:e,trail:Vt(t,[{buffer:e,location:0,size:4}]),trailProgram:r.program({vertex:Po,fragment:Lo}),trailCount:0,ring:ct(t,n),ringProgram:r.program({vertex:Co,fragment:To})},ht.gpu(),vt.gpu(),pt=!0,_=!0,Pt=-1},theme(){_t()},motion(){_=!0},message(o){switch(o.type){case"params":Object.assign(c.params,o.params);break;case"run":J=o.running,c.budget=0;break;case"step":J=!1,c.move(),It(1);break;case"reset":J=!1,c.reset(),s.from=18,s.to=18,s.t=1,s.respawn=!1,s.vanish=0,s.appear=1,Lt=!0,Ct=0,Tt(!1),nt=!0;break;case"focus":dt=o.cell;break;default:}_=!0},hover(o,e){let n=o?zt(o,e):-1;n!==rt&&(rt=n,_=!0)},tap(o,e){let n=zt(o,e);gt=n===gt?-1:n,_=!0},update(o,e){let n=e*1e3;if(J){let k=c.advance(o*1e3);k&&It(k)}let a=$t(o),u=Kt(o);P.t<1&&(P.t=r.still?1:P.t+o/.75);let i=r.camera,p=r.height/2/Math.tan(i.fov/2)/i.distance>=Ao?1:0,R=B;B=r.still?p:q(B,p,10,o);let x=(Math.round(i.azimuth/(Math.PI/2))%4+4)%4;if(x!==Pt){let k=x*(Math.PI/2);Pt=x,G.right[0]=Math.cos(k),G.right[2]=-Math.sin(k),G.up[0]=-Math.sin(k),G.up[2]=-Math.cos(k),_=!0}return(_||a||u||Math.abs(R-B)>1e-4)&&(Zt(),Jt(),eo(),F&&(F.trailCount=to()),r.shadowsMoved()),r.light(0,L(5),I(10)+.45,C(5),3.2,l.goalLight[0],l.goalLight[1],l.goalLight[2]),r.light(1,L(9),I(-10)+.3,C(9),2.4,l.pitLight[0],l.pitLight[1],l.pitLight[2]),r.light(2,s.x,s.y,s.z,2.2,r.dark?1.6:0,r.dark?1.5:0,r.dark?1.4:0),nt&&(!J||n-Nt>=xo)&&ro(n),_=!1,J||a||u||P.t<1||Math.abs(B-p)>1e-4||nt},draw(o){if(!F)return;let e=o==="shadow",n=e?F.column.shadow:F.column.color;if(pt&&(t.bindBuffer(t.ARRAY_BUFFER,F.columnBuffer),t.bufferSubData(t.ARRAY_BUFFER,0,m),pt=!1),t.useProgram(n.program),!e){let a=n.uniforms;t.uniform3fv(a.uNeutral,l.neutral),t.uniform3fv(a.uNegative,l.negative),t.uniform3fv(a.uPositive,l.positive),t.uniform3fv(a.uWall,l.wall),t.uniform3fv(a.uHighlight,l.highlight),t.uniform2fv(a.uGlow,l.glow)}if(ut(t,F.columns,b),ht.draw(o),vt.draw(o),!e){if(at.draw(G),Mt.draw(S),t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),t.depthMask(!1),F.trailCount>1){let a=F.trailProgram.color;t.bindBuffer(t.ARRAY_BUFFER,F.trailBuffer),t.bufferSubData(t.ARRAY_BUFFER,0,M,0,F.trailCount*8),t.useProgram(a.program),t.uniform4fv(a.uniforms.uColor,l.trail),t.bindVertexArray(F.trail),t.drawArrays(t.TRIANGLE_STRIP,0,F.trailCount*2)}if(P.t>0&&P.t<1&&P.cell>=0){let a=F.ringProgram.color,u=P.cell===5?l.goalRing:l.pitRing;t.useProgram(a.program),t.uniform4f(a.uniforms.uCenter,L(P.cell),v[P.cell]+.012,C(P.cell),.12+P.t*.85),t.uniform4f(a.uniforms.uColor,u[0],u[1],u[2],1-P.t),ut(t,F.ring)}t.depthMask(!0),t.disable(t.BLEND)}},overlay(o,e){ao(o,e),et.screenWidth=o,et.screenHeight=e,j.draw(et)},resize(){_=!0}}}export{Bo as camera,So as default};
