import{b as vt}from"./chunk-ZF5KWJOX.js";import{a as Tt}from"./chunk-XIOW4H6Y.js";import{i as zt,j as pt,k as _,l as H,m as Y,q as Mt,r as Gt,s as Lt,t as Rt,x as Dt,y as Bt,z as Vt}from"./chunk-SMGDX6LF.js";var Ft=new Set([7,13]),lo=10,so=-10,io=100,Pt=[2,5,15,60,250,1e3],co=400,X=[[0,-1],[1,0],[0,1],[-1,0]];function uo(r){return r===5||r===9}function fo(r,m,t={}){let u=r%6,g=Math.floor(r/6),p=u+X[m][0],d=g+X[m][1],f=r;return p>=0&&d>=0&&p<6&&d<4&&!Ft.has(d*6+p)&&(f=d*6+p),t.next=f,t.reward=f===5?lo:f===9?so:0,t.done=uo(f),t}function ho(){return Array.from({length:24},()=>[0,0,0,0])}function Z(r){return Math.max(r[0],r[1],r[2],r[3])}function mo(r,m,t=Math.random){let u=r[m],g=Z(u),p=0;for(let f=0;f<4;f++)u[f]===g&&(p+=1);let d=Math.floor(t()*p);for(let f=0;f<4;f++)if(u[f]===g){if(d===0)return f;d-=1}return 0}function po(r,m,t,u=Math.random){return u()<t?Math.floor(u()*X.length):mo(r,m,u)}function vo(r,m,t,u,g,p,d,f,w={}){let C=r[m][t],R=p?0:Z(r[g]),O=u+f*R,k=O-C;return r[m][t]=C+d*k,w.old=C,w.future=R,w.target=O,w.error=k,w.value=r[m][t],w}function Qt(r){let m=Z(r),t=-1;for(let u=0;u<4;u++)if(r[u]===m){if(t>=0)return-1;t=u}return m===0?-1:t}function Ut(r=Math.random){let m={next:0,reward:0,done:!1},t={q:ho(),state:18,from:18,ended:!1,episode:1,moves:0,trail:[18],last:null,outcomes:{goal:0,pit:0,timeout:0},history:{xs:[],ys:[]},params:{alpha:.5,gamma:.9,epsilon:.2,speed:2},budget:0,move:u,reset:g,advance:p};function u(){let{q:d,params:f}=t,w=t.state,C=po(d,w,f.epsilon,r),{next:R,reward:O,done:k}=fo(w,C,m),T=t.last||(t.last={});if(vo(d,w,C,O,R,k,f.alpha,f.gamma,T),T.state=w,T.action=C,T.reward=O,T.next=R,T.done=k,T.alpha=f.alpha,T.gamma=f.gamma,t.from=w,t.moves+=1,t.trail.push(R),t.state=R,t.ended=!1,k||t.moves>=io){let{history:N}=t;t.outcomes[R===5?"goal":R===9?"pit":"timeout"]+=1,N.xs.push(t.episode),N.ys.push(t.moves),N.xs.length>co&&(N.xs.shift(),N.ys.shift()),t.episode+=1,t.moves=0,t.state=18,t.trail.length=0,t.trail.push(18),t.ended=!0}}function g(){t.q.forEach(d=>d.fill(0)),t.state=18,t.from=18,t.ended=!1,t.episode=1,t.moves=0,t.trail.length=0,t.trail.push(18),t.last=null,t.outcomes.goal=0,t.outcomes.pit=0,t.outcomes.timeout=0,t.history.xs.length=0,t.history.ys.length=0,t.budget=0}function p(d){let f=0;for(t.budget+=d/1e3*Pt[t.params.speed-1];t.budget>=1&&f<400;)t.budget-=1,f+=1,u();return f}return t}var A=24,q=.45,St=.07,V=-.9,Ct=1.32,go=66,wo=50,yo=[0,-Math.PI/2,Math.PI,Math.PI/2],Ht=[0,21,44,0,0,-21,-44,0],I=r=>.12+r*.085,b=r=>r%6-5/2,M=r=>Math.floor(r/6)-3/2,J=r=>Ft.has(r)?1:r===5?2:r===9?3:0,Yt=Array.from({length:A},(r,m)=>{let t=J(m);return t?["","Wall","Goal: +10, the episode ends","Pit: \u221210, the episode ends"][t]:`Row ${Math.floor(m/6)+1}, column ${m%6+1}${m===18?" (start)":""}`}),D=6/2-.05,B=4/2-.05,Io={target:[0,0,0],points:[[-D,V,B],[D,V,B],[-D,V,-B],[D,V,-B],[-D,I(10),-B],[D,I(10),-B],[-D,I(6),B],[D,I(6),B],[-1.95,Ct,-.95],[-1.05,Ct,.95]],margin:.95,azimuth:-.34,elevation:.84,minElevation:.25,sway:.1,period:28},Ao=`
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

float y = aPosition.y > 0.0 ? aCell.z - ${St} + (aPosition.y - 1e-4) : ${V} + ${St} + (aPosition.y + 1e-4);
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
`,xo=`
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

float q = abs(l.x) > abs(l.y) ? (l.x > 0.0 ? vQ.y : vQ.w) : (l.y < 0.0 ? vQ.x : vQ.z);
float diagonal = abs(abs(l.x) - abs(l.y));
float groove = smoothstep(0.0, max(fwidth(diagonal) * 1.2, 0.002), diagonal - 0.003);
float lift = clamp((vWorld.y - ${V}) / 0.9, 0.0, 1.0);
Material m;
m.albedo = mix(diverging(best) * 0.78, diverging(q) * mix(0.9, 1.0, groove), onTop);
m.roughness = 0.44;
m.metalness = 0.0;
m.emissive = vec3(0.0);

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

float rim = smoothstep(0.33, 0.45, max(abs(l.x), abs(l.y)));
m.emissive += uHighlight * vState.x * (rim * onTop + (1.0 - onTop) * 0.18);
writeColor(shade(m, vWorld, n, v, shadowAt(vWorld, n)), 1.0);
}
`,bo=`
layout(location = 0) in vec4 aPoint;
out float vAlpha;
void main() {
vAlpha = aPoint.w;
gl_Position = uViewProj * vec4(aPoint.xyz, 1.0);
}
`,Mo=`
in float vAlpha;
uniform vec4 uColor;
void main() {
writeColor(uColor.rgb, uColor.a * vAlpha);
}
`,Lo=`
layout(location = 0) in vec3 aPosition;
uniform vec4 uCenter;
out vec2 vLocal;
void main() {
vLocal = aPosition.xz;
gl_Position = uViewProj * vec4(uCenter.xyz + vec3(aPosition.x, 0.0, aPosition.z) * uCenter.w, 1.0);
}
`,Ro=`
in vec2 vLocal;
uniform vec4 uColor;
void main() {
float r = length(vLocal);
float ring = smoothstep(0.72, 0.86, r) * (1.0 - smoothstep(0.96, 1.0, r));
writeColor(uColor.rgb, uColor.a * ring);
}
`;function nt(r,m,t){return r[0]=H(m[0])*t,r[1]=H(m[1])*t,r[2]=H(m[2])*t,r}function To(r,m,t){return .2126*H(r)+.7152*H(m)+.0722*H(t)}function Fo(r,m){let{gl:t}=r,u=Ut(),g=new Float32Array(A*12),p=new Float32Array(A),d=new Float32Array(A),f=new Float32Array(A*4),w=new Float32Array(A),C=new Float32Array(A),R=new Float32Array(A),O=new Float32Array(A),k=new Float32Array(A),T=new Float32Array(808),N=new Float32Array(A*4),qt=new Float32Array(4),st=new Float32Array(3),it=new Float32Array(3),l={neutral:new Float32Array(3),negative:new Float32Array(3),positive:new Float32Array(3),wall:new Float32Array(3),ink:new Float32Array(3),agent:new Float32Array(3),inkText:new Float32Array(3),white:new Float32Array(3),onGoal:new Float32Array(3),highlight:new Float32Array(3),trail:new Float32Array(4),glow:new Float32Array(2),goalLight:new Float32Array(3),pitLight:new Float32Array(3),goalRing:new Float32Array(3),pitRing:new Float32Array(3),surface:new Float32Array(3),line:new Float32Array(3),cardInk:new Float32Array(3),muted:new Float32Array(3),accent:new Float32Array(3)},s={from:18,to:18,t:1,duration:.3,respawn:!1,vanish:0,appear:1,x:b(18),y:.3,z:M(18)},F={cell:-1,t:1},j={world:!0,right:new Float32Array(3),up:new Float32Array(3),halo:new Float32Array(4),haloWidth:0},jt={world:!0,right:Float32Array.of(1,0,0),up:Float32Array.of(0,1,0),halo:new Float32Array(4),haloWidth:0},K={world:!1,pixels:!0,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:0},ct=Tt(r,Vt(),A),ut=Tt(r,Bt(1,40,24),1),tt=r.text.batch(640),wt=r.text.batch(16),U=r.text.batch(96),$=!!(m&&m.running),E=!0,ft=!0,yt=-1,ot=-1,ht=-1,mt=-1,kt=-1/0,et=!0,At=!0,xt=0,z=0,L=null;Object.assign(u.params,m&&m.params),r.floor.height=V,r.floor.footprint=[0,0,6/2-.05,4/2-.05],r.floor.contact=.4,r.floor.reach=.32,r.floor.pool=4.5,r.bounds.center=[0,0,0],r.bounds.radius=4.2,r.lightCount=3;function bt(o){for(let e=0;e<A;e++){let n=J(e),a=u.q[e];d[e]=n===1?Ct:I(n===2?10:n===3?-10:Z(a));for(let i=0;i<4;i++)N[4*e+i]=a[i];let c=n?-1:Qt(a);if(O[e]=c>=0?1:0,c>=0){let i=yo[c];for(;i-w[e]>Math.PI;)i-=2*Math.PI;for(;i-w[e]<-Math.PI;)i+=2*Math.PI;C[e]=i,(o||R[e]<.01)&&(w[e]=i)}o&&(p[e]=d[e])}E=!0}function $t(o){let e=r.still,n=!1;for(let a=0;a<A;a++){let c=J(a),i=u.q[a],v=a===ot||a===ht||a===mt?1:0;p[a]=e?d[a]:Y(p[a],d[a],9,o),R[a]=e?O[a]:Y(R[a],O[a],10,o),w[a]=e?C[a]:Y(w[a],C[a],12,o),k[a]=e?v:Y(k[a],v,14,o),n=n||Math.abs(p[a]-d[a])>.001||Math.abs(R[a]-O[a])>.001||Math.abs(w[a]-C[a])>.001||Math.abs(k[a]-v)>.001;for(let h=0;h<4;h++){let x=c===2?1:c===3?-1:c===1?0:i[h]/10,y=4*a+h;f[y]=e?x:Y(f[y],x,9,o),n=n||Math.abs(f[y]-x)>.001}}return n}function Xt(){for(let o=0;o<A;o++){let e=12*o;g[e]=b(o),g[e+1]=M(o),g[e+2]=p[o],g[e+3]=J(o),g[e+4]=f[4*o],g[e+5]=f[4*o+1],g[e+6]=f[4*o+2],g[e+7]=f[4*o+3],g[e+8]=k[o]}ft=!0}function Zt(){let o=.34-.15*z,e=0;for(let n=0;n<A;n++){let a=R[n];a>.01&&(ct.set(e,b(n),p[n]-.004,M(n),w[n],o*a,.55*a,o*a,r.dark?.6:0,l.ink[0],l.ink[1],l.ink[2],.32),e+=1)}ct.count=e}function Jt(o){let e=r.still;s.t<1&&(s.t=e?1:Math.min(1,s.t+o/s.duration));let n=s.t,a=n*n*(3-2*n),c=p[s.from],i=p[s.to],v=e?0:4*(.32+Math.abs(i-c)*.6)*a*(1-a),h=1;return s.respawn&&n>=1&&(s.vanish=e?1:Math.min(1,s.vanish+o/.22),s.vanish>=1&&(s.respawn=!1,s.vanish=0,s.from=18,s.to=18,s.appear=e?1:0)),s.respawn?h=1-s.vanish:s.appear<1&&(s.appear=e?1:Math.min(1,s.appear+o/.22),h=s.appear),s.x=b(s.from)+(b(s.to)-b(s.from))*a,s.z=M(s.from)+(M(s.to)-M(s.from))*a,s.y=c+(i-c)*a+.17+v,ut.set(0,s.x,s.y,s.z,0,.15*h,.15*h,.15*h,r.dark?5:.3,l.agent[0],l.agent[1],l.agent[2],.3),ut.count=h>.01?1:0,s.t<1||s.respawn||s.appear<1}function Kt(){let o=u.trail,e=Math.min(o.length,101),n=o.length-e,a=0;for(let c=0;c<e;c++){let i=o[n+c],v=o[Math.max(0,n+c-1)],h=o[Math.min(o.length-1,n+c+1)],x=b(h)-b(v),y=M(h)-M(v),P=Math.hypot(x,y)||1,at=.2+.8*(c+1)/e,rt=p[i]+.17;x/=P,y/=P;for(let G=-1;G<=1;G+=2)T[a]=b(i)-y*.045*G,T[a+1]=rt,T[a+2]=M(i)+x*.045*G,T[a+3]=at,a+=4}return e}function to(o){let e=Math.max(-1,Math.min(1,o/10)),n=e<0?l.negative:l.positive,a=Math.abs(e);return To(l.neutral[0]+(n[0]-l.neutral[0])*a,l.neutral[1]+(n[1]-l.neutral[1])*a,l.neutral[2]+(n[2]-l.neutral[2])*a)<=.25}function oo(){let o=j.up;tt.clear(),wt.clear();for(let e=0;e<A;e++){let n=J(e),a=b(e),c=M(e);if(n===2||n===3){let i=n===2?p[e]+.004:I(0)+.02,v=n===2?l.onGoal:r.dark?l.white:l.inkText;tt.text(n===2?"+10":"\u221210",a+o[0]*.07,i,c+o[2]*.07,.32,v,.5,-.12,1),tt.text(n===2?"goal":"pit",a-o[0]*.2,i,c-o[2]*.2,.17,v,.5,-.36,1)}else if(!n&&z>.01)for(let i=0;i<4;i++){let v=N[4*e+i],h=Math.abs(v)>6&&to(v)?l.white:l.inkText;tt.number(v,1,a+X[i][0]*.3,p[e]+.004,c+X[i][1]*.3,.14,h,.5,-.36,z)}}wt.text("start",b(18),p[18]-.19,M(18)+q+.004,.17,r.dark?l.white:l.inkText,.5,-.36,.9)}function Et(){let o=r.colors,e=r.studio.exposure,n=r.dark;_(o.neutral,l.neutral),_(o.red,l.negative),_(o.blue,l.positive),pt(o.wall,l.wall),pt(o.ink,l.ink),pt(n?o.ink:o.violet,l.agent),vt(o.ink,e).forEach((a,c)=>{l.inkText[c]=a}),vt(n?"#e2e8f0":"#ffffff",e).forEach((a,c)=>{l.white[c]=a}),vt(n?o.surface:"#ffffff",e).forEach((a,c)=>{l.onGoal[c]=a}),l.glow[0]=n?3.2:.55,l.glow[1]=n?3.6:.6,nt(l.highlight,_(n?o.yellow:o.violet,l.highlight),n?3.5:1.6),nt(l.goalLight,l.positive,n?2.2:.35),nt(l.pitLight,l.negative,n?2.4:.35),nt(l.goalRing,l.positive,n?6:1.2),nt(l.pitRing,l.negative,n?6:1.2),l.trail[0]=l.ink[0]*(n?1.4:1),l.trail[1]=l.ink[1]*(n?1.4:1),l.trail[2]=l.ink[2]*(n?1.4:1),l.trail[3]=n?.5:.34,_(o.surface,l.surface),_(o.axis,l.line),_(o.ink,l.cardInk),_(o.muted,l.muted),_(o.blue,l.accent),K.halo.set(l.line),K.halo[3]=1,E=!0}function eo(o,e){let n=ht>=0?ht:ot>=0?ot:mt;if(U.clear(),n<0)return;let a=J(n),c=zt(qt,r.camera.viewProj,b(n),p[n]+(a===1?.05:.3),M(n));if(c[3]<=0)return;let i=r.ratio,v=11*i,h=13*i,x=9*i,y=Math.max(U.width(Yt[n])*v,a?0:150*i)+2*x,P=(a?16:78)*i+2*x,at=Math.max(6*i,Math.min(o-y-6*i,(c[0]*.5+.5)*o-y/2)),rt=Math.max(6*i,Math.min(e-P-6*i,(c[1]*.5+.5)*e+14*i));if(U.panel(at,rt,0,0,0,y,P,8*i,l.surface,.95,!0),U.text(Yt[n],at+x,rt+P-x-v*.8,0,v,l.muted,0,-.1,1),a)return;let G=u.q[n],It=Z(G),ro=at+y/2,no=rt+x+30*i;for(let W=0;W<4;W++){let Nt=ro+Ht[2*W]*i,Wt=no+Ht[2*W+1]*i;U.text(W===0?"\u2191":W===1?"\u2192":W===2?"\u2193":"\u2190",Nt-8*i,Wt,0,h,l.muted,1,-.36,1),U.number(G[W],2,Nt-5*i,Wt,0,h,G[W]===It&&It!==0?l.accent:l.cardInk,0,-.36,1)}}function Ot(o,e){let n=-1,a=1/0;for(let c=0;c<A;c++){st[0]=b(c)-q,st[1]=V,st[2]=M(c)-q,it[0]=b(c)+q,it[1]=p[c],it[2]=M(c)+q;let i=0,v=1/0;for(let h=0;h<3;h++){let x=(st[h]-o[h])/e[h],y=(it[h]-o[h])/e[h];i=Math.max(i,Math.min(x,y)),v=Math.min(v,Math.max(x,y))}i<=v&&i<a&&(a=i,n=c)}return n}function ao(o){let{history:e,outcomes:n,last:a}=u,c=e.xs.length;for(;c>0&&e.xs[c-1]>xt;)c-=1;r.send({type:"state",episode:u.episode,moves:u.moves,goal:n.goal,pit:n.pit,timeout:n.timeout,last:a?{...a}:null,xs:e.xs.slice(c),ys:e.ys.slice(c),cleared:At,q:N.slice()}),xt=e.xs.length?e.xs[e.xs.length-1]:0,At=!1,et=!1,kt=o}function _t(o){let e=Pt[u.params.speed-1];o===1&&e<=15&&!r.still?(s.from=s.respawn?18:s.to,s.to=u.last.next,s.t=0,s.duration=Math.min(.3,.8/e),s.respawn=u.ended,s.vanish=0,s.appear=1,u.ended&&(u.last.next===5||u.last.next===9)&&(F.cell=u.last.next,F.t=-s.duration/.75)):o>0&&(s.from=u.state,s.to=u.state,s.t=1,s.respawn=!1,s.vanish=0,s.appear=1),bt(!1),et=!0}return bt(!0),Et(),{gpu(){let o=Mt(t,t.ARRAY_BUFFER,g.byteLength,t.DYNAMIC_DRAW),e=Mt(t,t.ARRAY_BUFFER,T.byteLength,t.DYNAMIC_DRAW),n={positions:new Float32Array([-1,0,-1,1,0,-1,-1,0,1,1,0,1]),normals:new Float32Array([0,1,0,0,1,0,0,1,0,0,1,0]),indices:new Uint16Array([0,2,1,1,2,3])};L={columnBuffer:o,columns:Lt(t,Dt(q,0,q,St,4,!0),{buffer:o,stride:48,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16},{location:5,size:4,offset:32}]}),column:r.program({vertex:Ao,fragment:xo,shadow:!0}),trailBuffer:e,trail:Gt(t,[{buffer:e,location:0,size:4}]),trailProgram:r.program({vertex:bo,fragment:Mo}),trailCount:0,ring:Lt(t,n),ringProgram:r.program({vertex:Lo,fragment:Ro})},ct.gpu(),ut.gpu(),ft=!0,E=!0,yt=-1},theme(){Et()},motion(){E=!0},message(o){switch(o.type){case"params":Object.assign(u.params,o.params);break;case"run":$=o.running,u.budget=0;break;case"step":$=!1,u.move(),_t(1);break;case"reset":$=!1,u.reset(),s.from=18,s.to=18,s.t=1,s.respawn=!1,s.vanish=0,s.appear=1,At=!0,xt=0,bt(!1),et=!0;break;case"focus":ht=o.cell;break;default:}E=!0},hover(o,e){let n=o?Ot(o,e):-1;n!==ot&&(ot=n,E=!0)},tap(o,e){let n=Ot(o,e);mt=n===mt?-1:n,E=!0},update(o,e){let n=e*1e3;if($){let P=u.advance(o*1e3);P&&_t(P)}let a=$t(o),c=Jt(o);F.t<1&&(F.t=r.still?1:F.t+o/.75);let i=r.camera,h=r.height/2/Math.tan(i.fov/2)/i.distance>=go?1:0,x=z;z=r.still?h:Y(z,h,10,o);let y=(Math.round(i.azimuth/(Math.PI/2))%4+4)%4;if(y!==yt){let P=y*(Math.PI/2);yt=y,j.right[0]=Math.cos(P),j.right[2]=-Math.sin(P),j.up[0]=-Math.sin(P),j.up[2]=-Math.cos(P),E=!0}return(E||a||c||Math.abs(x-z)>1e-4)&&(Xt(),Zt(),oo(),L&&(L.trailCount=Kt()),r.shadowsMoved()),r.light(0,b(5),I(10)+.45,M(5),3.2,l.goalLight[0],l.goalLight[1],l.goalLight[2]),r.light(1,b(9),I(-10)+.3,M(9),2.4,l.pitLight[0],l.pitLight[1],l.pitLight[2]),r.light(2,s.x,s.y,s.z,2.2,r.dark?1.6:0,r.dark?1.5:0,r.dark?1.4:0),et&&(!$||n-kt>=wo)&&ao(n),E=!1,$||a||c||F.t<1||Math.abs(z-h)>1e-4||et},draw(o){if(!L)return;let e=o==="shadow",n=e?L.column.shadow:L.column.color;if(ft&&(t.bindBuffer(t.ARRAY_BUFFER,L.columnBuffer),t.bufferSubData(t.ARRAY_BUFFER,0,g),ft=!1),t.useProgram(n.program),!e){let a=n.uniforms;t.uniform3fv(a.uNeutral,l.neutral),t.uniform3fv(a.uNegative,l.negative),t.uniform3fv(a.uPositive,l.positive),t.uniform3fv(a.uWall,l.wall),t.uniform3fv(a.uHighlight,l.highlight),t.uniform2fv(a.uGlow,l.glow)}if(Rt(t,L.columns,A),ct.draw(o),ut.draw(o),!e){if(tt.draw(j),wt.draw(jt),t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),t.depthMask(!1),L.trailCount>1){let a=L.trailProgram.color;t.bindBuffer(t.ARRAY_BUFFER,L.trailBuffer),t.bufferSubData(t.ARRAY_BUFFER,0,T,0,L.trailCount*8),t.useProgram(a.program),t.uniform4fv(a.uniforms.uColor,l.trail),t.bindVertexArray(L.trail),t.drawArrays(t.TRIANGLE_STRIP,0,L.trailCount*2)}if(F.t>0&&F.t<1&&F.cell>=0){let a=L.ringProgram.color,c=F.cell===5?l.goalRing:l.pitRing;t.useProgram(a.program),t.uniform4f(a.uniforms.uCenter,b(F.cell),p[F.cell]+.012,M(F.cell),.12+F.t*.85),t.uniform4f(a.uniforms.uColor,c[0],c[1],c[2],1-F.t),Rt(t,L.ring)}t.depthMask(!0),t.disable(t.BLEND)}},overlay(o,e){eo(o,e),K.screenWidth=o,K.screenHeight=e,U.draw(K)},resize(){E=!0}}}export{Io as camera,Fo as default};
