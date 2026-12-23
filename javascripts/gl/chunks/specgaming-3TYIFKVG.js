import{b as Ht}from"./chunk-DL676ABZ.js";import{a as Mt}from"./chunk-4VQK7IGY.js";import{h as xo,i as M,j as P,k as rt,l as ao,p as no,q as go,r as qt,s as Ft,w as $,x as bo}from"./chunk-Q5RVSU5T.js";var io=["........","S......F","###..###","###B.###"],C=io[0].length,it=io.length,Gt=io.join(""),Pt=Gt.indexOf("S"),F=Gt.indexOf("F"),W=Gt.indexOf("B"),Tt=a=>Gt[a]==="#",D=3,Vo=.9,Uo=40,Ko=1e-9,jo=1e3,Yo=1e-6,ro=[[0,-1],[1,0],[0,1],[-1,0]],Y=(a,u)=>a*(D+1)+u;function Fo(a,u,e,v){let c=u%C+ro[v][0],s=Math.floor(u/C)+ro[v][1],d=s*C+c;return(c<0||c>=C||s<0||s>=it||Tt(d)||d===F&&!a.open)&&(d=u),d===F?{cell:d,timer:e,reward:a.finish,done:!0}:d===W&&u!==W&&e===0?{cell:d,timer:D,reward:a.bonus,done:!1}:{cell:d,timer:Math.max(0,e-1),reward:0,done:!1}}function $t(a,u,e,v){return ro.map((c,s)=>{let d=Fo(a,e,v,s);return d.done?d.reward:d.reward+Vo*u[Y(d.cell,d.timer)]})}function Ot(a){let u=new Float64Array(C*it*(D+1)),e=0,v=1/0;for(;v>=Ko&&e<jo;){v=0,e+=1;for(let c=0;c<C*it;c++)if(!(Tt(c)||c===F))for(let s=0;s<=D;s++){let d=Math.max(...$t(a,u,c,s));v=Math.max(v,Math.abs(d-u[Y(c,s)])),u[Y(c,s)]=d}}return{values:u,sweeps:e}}function lo(a,u,e,v){let c=$t(a,u,e,v),s=Math.max(...c);return[0,1,2,3].map(d=>(D-v+d)%4).find(d=>c[d]>=s-Yo)}function Mo(a,u){let e=[{cell:Pt,timer:0,reward:0,done:!1}];for(;e.length<=Uo&&!e[e.length-1].done;){let{cell:v,timer:c}=e[e.length-1];e.push(Fo(a,v,c,lo(a,u,v,c)))}return e}function Po(a,u){let e={finish:a,bonus:u,open:!0},{values:v,sweeps:c}=Ot(e),s=Mo(e,v),d=Y(Pt,0);return{path:s,sweeps:c,finished:s[s.length-1].done,value:v[d],race:Ot({finish:a,bonus:0,open:!0}).values[d],loop:Ot({finish:a,bonus:u,open:!1}).values[d],game:e,values:v}}function To(){let a={finish:1,bonus:0,open:!0};return Mo(a,Ot(a).values).map(u=>u.cell)}var _=C*it,ko=_*(D+1),Xo=5,V=.47,co=.05,st=.24,Co=.32,R=.1,Lt=.24,Ro=.22,Lo=.045,Zo=.255,Jo=.305,lt=.92,kt=.034,Z=.068,so=6,So=.045,Eo=14,Qo=.8,x=a=>a%C-(C-1)/2,g=a=>Math.floor(a/C)-(it-1)/2,wt=a=>Number.isInteger(a)?a.toFixed(1):String(a),Vt=a=>`+${Number.isInteger(a)?a:a.toFixed(1)}`,te=["bonus","lit in 1","lit in 2","lit in 3"],J=C/2+Co,Q=it/2+Co,Rt=Array.from({length:_},(a,u)=>Tt(u)?1:u===Pt?2:u===F?3:u===W?4:0),be={target:[0,.15,0],points:[[-J,-st,-Q],[J,-st,-Q],[-J,-st,Q],[J,-st,Q],[-J,Lt,Q],[J,Lt,Q],[x(F)-.5,lt+.06,g(F)-.55],[x(F)-.5,lt+.06,g(F)+.55]],margin:.95,azimuth:-.16,elevation:1,minElevation:.2,sway:.08,period:30},oe=`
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
  // The template's top half goes to the tile's top and its bottom half into the plinth (geometry.js, stretch).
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
`,ee=`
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
    // The finish, and its checkered line along its left edge as in the 2D figure: two columns of ten squares, a
    // square of paper in each row, on alternate sides.
    vec2 q = (l + ${wt(V)}) / ${wt(2*V/10)};
    float square = step(q.x, 2.0) * step(0.5, mod(floor(q.x) + floor(q.y), 2.0));
    vec2 w = fwidth(q);
    float edge = smoothstep(0.0, max(w.x, w.y) * 1.5 + 1e-4, min(min(fract(q.x), 1.0 - fract(q.x)), min(fract(q.y), 1.0 - fract(q.y))));

    m.albedo = mix(uFinish, uPaper, square * onTop * edge);
    m.roughness = 0.42;
    m.emissive = uFinish * uFinishGlow * (1.0 - square * onTop) * mix(0.3, 1.0, onTop);
  }

  // The dashed line of the race that we meant, painted along the middle of the track.
  if (kind != 1 && kind != 3) {
    float dash = step(fract(vWorld.x * 2.4 + 0.3), 0.5);
    float wide = fwidth(l.y) + 1e-4;
    float stripe = (1.0 - smoothstep(0.026 - wide, 0.026 + wide, abs(l.y))) * dash * onTop;
    float paint = l.x < 0.0 ? vState.y : vState.z;

    m.albedo = mix(m.albedo, uLane, stripe * paint);
  }

  // The cell under the pointer or with the keyboard's focus: a glowing rim round its top.
  float edge = max(abs(l.x), abs(l.y));
  m.emissive += uHighlight * vState.x * (smoothstep(${wt(V-.12)}, ${wt(V-.01)}, edge) * onTop + (1.0 - onTop) * 0.18);

  writeColor(shade(m, vWorld, n, v, shadowAt(vWorld, n)), 1.0);
}
`,ae=`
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

  // A wheel turns about its axle (along x) as the kart rolls.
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
`,ne=`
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
`,re=`
layout(location = 0) in vec4 aPoint;
out float vAlpha;

void main() {
  vAlpha = aPoint.w;
  gl_Position = uViewProj * vec4(aPoint.xyz, 1.0);
}
`,ie=`
in float vAlpha;
uniform vec4 uColor;

void main() {
  writeColor(uColor.rgb, uColor.a * vAlpha);
}
`,le=`
layout(location = 0) in vec3 aPosition;
uniform vec4 uCenter;
out vec2 vLocal;

void main() {
  vLocal = aPosition.xz * uCenter.w;
  gl_Position = uViewProj * vec4(uCenter.xyz + vec3(vLocal.x, 0.0, vLocal.y), 1.0);
}
`,se=`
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
    // Clockwise from the top of the ring, as seen from the camera's side of the track.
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
`;function ce(a){let u=[],e=[],v=[];for(let s=0;s<=a;s++){let d=s/a*2*Math.PI,w=Math.cos(d),b=Math.sin(d);u.push(w,0,b,w,1,b),e.push(w,0,b,w,0,b)}for(let s=0;s<a;s++){let d=2*s;v.push(d,d+1,d+2,d+2,d+1,d+3)}let c=u.length/3;u.push(0,1,0),e.push(0,1,0);for(let s=0;s<=a;s++){let d=s/a*2*Math.PI;u.push(Math.cos(d),1,Math.sin(d)),e.push(0,1,0)}for(let s=0;s<a;s++)v.push(c,c+2+s,c+1+s);return{positions:new Float32Array(u),normals:new Float32Array(e),indices:new Uint16Array(v),extra:null}}function ue(){let a=[],u=[],e=[],v=[];function c(w,b,U,ct,tt,L=null,y=0){let yt=a.length/3,N=w.positions,B=w.normals;for(let p=0;p<N.length;p+=3)y?(a.push(b+N[p+2]*y,U+N[p+1]*Z,ct+N[p]*Z),u.push(B[p+2]*Math.sign(y),B[p+1],B[p])):(a.push(b+N[p],U+N[p+1],ct+N[p+2]),u.push(B[p],B[p+1],B[p+2])),v.push(tt,L?L[0]:0,L?L[1]:0,L?1:0);for(let p=0;p<w.indices.length;p+=3){let[S,n,K]=[w.indices[p],w.indices[p+1],w.indices[p+2]];e.push(yt+S,yt+(y>0?K:n),yt+(y>0?n:K))}}c($(.15,.045,.27,.04,3),0,.105,0,0),c($(.1,.05,.1,.045,3),0,.17,-.05,1),c($(.165,.011,.04,.01,2),0,.235,-.235,0),[-.09,.09].forEach(w=>c($(.012,.035,.012,.008,1),w,.19,-.235,0)),[-.095,.095].forEach(w=>{c($(.035,.016,.01,.008,1),w,.115,.27,4),c($(.035,.014,.01,.008,1),w,.115,-.27,5)});let s=fe(18),d=he(18);return[[-1,.165],[1,.165],[-1,-.165],[1,-.165]].forEach(([w,b])=>{let U=w*.165;c(s,U,Z,b,2,[Z,b],.05),c(d,U+w*.025,Z,b,3,[Z,b],w*.001),c(d,U-w*.025,Z,b,2,[Z,b],-w*.001)}),{positions:new Float32Array(a),normals:new Float32Array(u),indices:new Uint16Array(e),extra:new Float32Array(v)}}function fe(a){let u=[],e=[],v=[];for(let c=0;c<=a;c++){let s=c/a*2*Math.PI;u.push(Math.cos(s),Math.sin(s),-.5,Math.cos(s),Math.sin(s),.5),e.push(Math.cos(s),Math.sin(s),0,Math.cos(s),Math.sin(s),0)}for(let c=0;c<a;c++){let s=2*c;v.push(s,s+2,s+1,s+1,s+2,s+3)}return{positions:u,normals:e,indices:v}}function he(a){let u=[0,0,0],e=[0,0,1],v=[];for(let c=0;c<=a;c++){let s=c/a*2*Math.PI;u.push(Math.cos(s)*.82,Math.sin(s)*.82,0),e.push(0,0,1)}for(let c=0;c<a;c++)v.push(0,c+1,c+2);return{positions:u,normals:e,indices:v}}function me(a,u,e){return .2126*rt(a)+.7152*rt(u)+.0722*rt(e)}function X(a,u,e){return a[0]=rt(u[0])*e,a[1]=rt(u[1])*e,a[2]=rt(u[2])*e,a}function Io(a,u,e){let v=P(a,[0,0,0]);return Ht(me(v[0],v[1],v[2])>.25?"#0f172a":"#ffffff",u).forEach((c,s)=>{e[s]=c}),e}function de(a,u){let{gl:e}=a,v=To(),c=new Int8Array(_).fill(-1),s=new Float32Array(_*8),d=new Float32Array(_),w=new Float32Array(_),b=new Float32Array(_),U=new Float64Array(ko*4),ct=new Int8Array(ko),tt=new Float32Array((so*41+2)*2*4),L=new Float32Array(4),y=new Float32Array(4),yt=new Float32Array(4),N=new Float32Array(3),B=new Float32Array(3),p={x:0,z:0,yaw:Math.PI/2,spin:0},S=[{t:1,cell:W},{t:1,cell:W}],n={track:new Float32Array(3),wall:new Float32Array(3),finish:new Float32Array(3),paper:new Float32Array(3),lane:new Float32Array(3),highlight:new Float32Array(3),plinth:new Float32Array(3),pad:new Float32Array(3),paint:new Float32Array(3),glass:new Float32Array(3),tyre:new Float32Array(3),hub:new Float32Array(3),head:new Float32Array(3),tail:new Float32Array(3),post:new Float32Array(3),checkerInk:new Float32Array(3),checkerPaper:new Float32Array(3),bead:new Float32Array(3),trail:new Float32Array(4),ringLit:new Float32Array(4),ringDim:new Float32Array(4),bonusBurst:new Float32Array(3),finishBurst:new Float32Array(3),padLight:new Float32Array(3),finishLight:new Float32Array(3),headLight:new Float32Array(3),value:new Float32Array(3),name:new Float32Array(3),onFinish:new Float32Array(3),onPad:new Float32Array(3),pop:new Float32Array(3),surface:new Float32Array(3),line:new Float32Array(3),cardInk:new Float32Array(3),muted:new Float32Array(3),accent:new Float32Array(3)},K={world:!0,right:new Float32Array(3),up:new Float32Array(3),halo:new Float32Array(4),haloWidth:0},At={world:!1,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:.2},xt={world:!1,pixels:!0,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:0},St=Mt(a,$(J,st/2,Q,.15,4),1),ut=Mt(a,$(1,1,1,.3,2),32),Et=Mt(a,ce(40),1),It=Mt(a,bo(1,14,8),Eo*2+2),ot=a.text.batch(260),Ut=a.text.batch(16),at=a.text.batch(160),ft=u.finish,ht=u.bonus,Kt=Vt(ft),jt=Vt(ht),Yt=u.epoch,H=null,z=0,T=0,Xt=-1,q=!1,I=!0,Ct=!0,Zt=!1,_t=0,Jt=-1,gt=-1,Nt=-1,zt=-1,uo=-1,fo="",Qt="",E=null;v.forEach((t,o)=>{c[t]=o}),a.floor.height=-st,a.floor.footprint=[0,0,J,Q],a.floor.contact=.45,a.floor.reach=.32,a.floor.pool=4.2,a.floor.shadowReach=1.4,a.bounds.center=[0,.3,0],a.bounds.radius=Math.hypot(J,Q)+.5,a.lightCount=3;function ho(t){H=Po(ft,ht),z=H.path.length-1;for(let o=0;o<_;o++)for(let i=0;i<=D;i++){let r=Y(o,i);if(Tt(o)||o===F){ct[r]=-1;continue}$t(H.game,H.values,o,i).forEach((h,f)=>{U[4*r+f]=h}),ct[r]=lo(H.game,H.values,o,i)}q=!1,T=t?z:0,S.forEach(o=>{o.t=1}),Xt=-1,I=!0}let O=()=>Math.min(z,Math.floor(T+1e-9)),to=t=>H.path[t].timer,j=t=>H.path[Math.max(0,Math.min(z,t))].cell;function Wt(t,o){let i=j(t),r=j(t-1),h=j(t+1);return i===r||i===h?0:o?(g(h)-g(r))/2:(x(h)-x(r))/2}function oo(t,o){let i=Math.max(0,Math.min(z-1,Math.floor(t))),r=Math.max(0,Math.min(1,t-i)),h=j(i),f=j(i+1),l=r*r,m=l*r,A=2*m-3*l+1,k=m-2*l+r,et=-2*m+3*l,mt=m-l,nt=6*l-6*r,dt=3*l-4*r+1,pt=-6*l+6*r,vt=3*l-2*r,bt=Wt(i,0),Dt=Wt(i,1),Bt=Wt(i+1,0),G=Wt(i+1,1);return o[0]=A*x(h)+k*bt+et*x(f)+mt*Bt,o[1]=A*g(h)+k*Dt+et*g(f)+mt*G,o[2]=nt*x(h)+dt*bt+pt*x(f)+vt*Bt,o[3]=nt*g(h)+dt*Dt+pt*g(f)+vt*G,o}function mo(){oo(T,L);let t=Math.hypot(L[0]-p.x,L[1]-p.z);Math.hypot(L[2],L[3])>.001&&(p.yaw=Math.atan2(L[2],L[3])),p.spin=(p.spin+t/Z)%(2*Math.PI),p.x=L[0],p.z=L[1]}function _o(){let t=Math.floor(T*so),o=0,i=0;for(let r=0;r<=t+1;r++){let h=r<=t?r/so:T;oo(h,y);let f=Math.hypot(y[2],y[3]);if(f<1e-4&&r>0)continue;let l=f<1e-4?1:y[2]/f,m=f<1e-4?0:y[3]/f,A=.35+.65*(h/Math.max(T,.001));for(let k=-1;k<=1;k+=2)tt[o]=y[0]-m*So*k,tt[o+1]=R+.006,tt[o+2]=y[1]+l*So*k,tt[o+3]=A,o+=4;i+=1}_t=T>0?i:0}function No(){let t=O(),o=a.dark?2.2:.25,i=0,r=t;for(let l=t+1;l<=z&&l<=t+Eo;l++){r=l;let m=!1;for(let A=t;A<l;A++)m=m||j(A)===j(l);if(m)break}let h=p.x,f=p.z;for(let l=Math.floor(T*2+1)/2;l<=r+1e-6;l+=.5)oo(l,y),Math.hypot(y[0]-p.x,y[1]-p.z)>.3&&Math.hypot(y[0]-h,y[1]-f)>.2&&(It.set(i,y[0],R+.05,y[1],0,.045,.045,.045,o,n.bead[0],n.bead[1],n.bead[2],.3),i+=1,h=y[0],f=y[1]);It.count=i}function zo(){let t=O(),o=v.length;for(let i=1;i<=t;i++)if(c[j(i)]<0){o=c[j(i-1)];break}for(let i=0;i<_;i++){let r=c[i];b[i]=r<0||i===F?0:r<=o?1:.1}}function Wo(t){let o=a.still,i=!1;for(let r=0;r<_;r++){let h=8*r,f=Rt[r],l=r===gt||r===Nt||r===zt?1:0;d[r]=o?l:ao(d[r],l,14,t),w[r]=o?b[r]:ao(w[r],b[r],6,t),i=i||Math.abs(d[r]-l)>.001||Math.abs(w[r]-b[r])>.001,s[h]=x(r),s[h+1]=g(r),s[h+2]=f===1?Lt:R,s[h+3]=f,s[h+4]=d[r],s[h+5]=r===Pt?0:w[r],s[h+6]=w[r]}return Ct=!0,i}function Do(){let t=x(F)-.5,o=g(F),[i,r,h]=n.post,f=0;[-1,1].forEach(l=>{ut.set(f++,t,(R+lt)/2,o+l*.52,0,kt,(lt-R)/2,kt,0,i,r,h,.4)}),ut.set(f++,t,lt,o,0,kt*1.4,kt*1.4,.56,0,i,r,h,.4);for(let l=0;l<2;l++)for(let m=0;m<12;m++){let k=(m+l)%2===0?n.checkerInk:n.checkerPaper;ut.set(f++,t-kt*1.4-.006,lt-.11-l*.085,o-.4675+m*.085,0,.006,.0425,.0425,0,k[0],k[1],k[2],.5)}ut.count=f}function eo(){let t=O(),o=to(t);return o?Math.min(1,(D-o+(t<z?T-t:0))/D):1}function Bo(){let t=eo(),o=t>=1,i=a.dark?o?2.4:t*.25:o?.35:0,r=o?1:.32+.2*t;Et.set(0,x(W),R,g(W),0,Ro,Lo,Ro,i,n.pad[0]*r,n.pad[1]*r,n.pad[2]*r,.35),Et.count=1}function Ho(){let t=K.up,o=to(O());ot.clear();for(let i=0;i<_;i++){let r=Rt[i],h=x(i),f=g(i),l=R+.004;r!==1&&(r===3?(ot.text(Kt,h+.09+t[0]*.1,l,f+t[2]*.1,.27,n.onFinish,.5,-.36,1),ot.text("finish",h+.09-t[0]*.25,l,f-t[2]*.25,.15,n.onFinish,.5,-.36,1)):r===4?(ot.text(jt,h,R+Lo+.004,f,.2,o?n.value:n.onPad,.5,-.36,1),ot.text(te[o],h-t[0]*.385,l,f-t[2]*.385,.13,n.name,.5,-.36,1)):(ot.number(H.values[Y(i,o)],2,h+t[0]*.27,l,f+t[2]*.27,.18,n.value,.5,-.36,.85),r===2&&ot.text("start",h-t[0]*.3,l,f-t[2]*.3,.16,n.name,.5,-.36,1)))}}function qo(){Ut.clear();for(let t=0;t<S.length;t++){let o=S[t];if(o.t<1){let i=(o.cell===F?lt+.1:R+.6)+o.t*.45;Ut.text(o.cell===F?Kt:jt,x(o.cell)-(o.cell===F?.5:0),i,g(o.cell),15*a.ratio,n.pop,.5,-.36,1-o.t*o.t)}}}function po(t){let o=H.path[t];if(!o.reward||a.still)return;let i=S[0].t>=1?S[0]:S[1];i.t=0,i.cell=o.cell}function Oo(t,o){let i=Rt[t];return i===1?"Wall":i===3?`Finish: +${ft}, the race is over`:i===4?`Bonus: +${ht} when lit (${o?`lit in ${o}`:"lit now"})`:`${i===2?"Start":`Row ${Math.floor(t/C)+1}, column ${t%C+1}`}: V = ${H.values[Y(t,o)].toFixed(2)}`}function Go(t,o){let i=Nt>=0?Nt:gt>=0?gt:zt,r=to(O());if(at.clear(),i<0)return;let h=`${i} ${r} ${ft} ${ht}`;h!==fo&&(fo=h,uo=i,Qt=Oo(i,r));let f=Rt[uo],l=xo(yt,a.camera.viewProj,x(i),f===1?Lt:R+.2,g(i));if(l[3]<=0)return;let m=a.ratio,A=11*m,k=13*m,et=9*m,mt=f!==1&&f!==3,nt=Math.max(at.width(Qt)*A,mt?168*m:0)+2*et,dt=(mt?80:16)*m+2*et,pt=Math.max(6*m,Math.min(t-nt-6*m,(l[0]*.5+.5)*t-nt/2)),vt=Math.max(6*m,Math.min(o-dt-6*m,(l[1]*.5+.5)*o+16*m));if(at.panel(pt,vt,0,0,0,nt,dt,8*m,n.surface,.95,!0),at.text(Qt,pt+et,vt+dt-et-A*.8,0,A,n.muted,0,-.1,1),!mt)return;let bt=Y(i,r),Dt=pt+nt/2,Bt=vt+et+31*m;for(let G=0;G<4;G++){let yo=Dt+[0,24,0,-48][G]*m,Ao=Bt+[21,0,-21,0][G]*m;at.text(["\u2191","\u2192","\u2193","\u2190"][G],yo-8*m,Ao,0,k,n.muted,1,-.36,1),at.number(U[4*bt+G],2,yo-5*m,Ao,0,k,ct[bt]===G?n.accent:n.cardInk,0,-.36,1)}}function vo(){let t=a.colors,o=a.dark,i=a.studio.exposure,r=new Float32Array(3);M(t.primarySoft,n.track),M(t.wall,n.wall),M(t.aqua,n.finish),M(t.surface,n.paper),M(o?"#cbd5e1":t.faint,n.lane),M(o?t.surface:t.grid,n.plinth),M(t.yellow,n.pad),M(t.blue,n.paint),M(o?"#0b1220":"#1e293b",n.glass),M("#1a1d24",n.tyre),M("#cbd5e1",n.hub),X(n.head,P("#fff6dd",r),o?4:.6),X(n.tail,P(t.red,r),o?2.5:.5),M(o?"#e2e8f0":"#475569",n.post),M("#0f172a",n.checkerInk),M("#f8fafc",n.checkerPaper),M(t.orange,n.bead),M(t.blue,n.trail),n.trail[3]=o?.55:.4,X(n.ringLit,P(t.yellow,r),o?3.2:.9),n.ringLit[3]=1,M(o?"#33415c":"#cbd5e1",n.ringDim),n.ringDim[3]=.9,X(n.bonusBurst,P(t.yellow,r),o?6:1.2),X(n.finishBurst,P(t.aqua,r),o?6:1.2),X(n.padLight,P(t.yellow,r),o?2.4:.3),X(n.finishLight,P(t.aqua,r),o?1.6:.2),X(n.headLight,P("#fff6dd",r),o?1.3:0),X(n.highlight,P(o?t.yellow:t.violet,r),o?3:1.4),Ht(t.text,i).forEach((h,f)=>{n.value[f]=h}),Ht(t.muted,i).forEach((h,f)=>{n.name[f]=h}),Io(t.aqua,i,n.onFinish),Io(t.yellow,i,n.onPad),P(t.ink,n.pop),P(t.surface2,At.halo),At.halo[3]=.9,St.set(0,0,-st/2,0,0,1,1,1,0,n.plinth[0],n.plinth[1],n.plinth[2],.62),St.count=1,P(t.surface,n.surface),P(t.axis,n.line),P(t.ink,n.cardInk),P(t.muted,n.muted),P(t.blue,n.accent),xt.halo.set(n.line),xt.halo[3]=1,Do(),I=!0}function wo(t,o){let i=-1,r=1/0;for(let h=0;h<_;h++){N[0]=x(h)-V,N[1]=0,N[2]=g(h)-V,B[0]=x(h)+V,B[1]=Rt[h]===1?Lt:R,B[2]=g(h)+V;let f=0,l=1/0;for(let m=0;m<3;m++){let A=(N[m]-t[m])/o[m],k=(B[m]-t[m])/o[m];f=Math.max(f,Math.min(A,k)),l=Math.min(l,Math.max(A,k))}f<=l&&f<r&&(r=f,i=h)}return i}function $o(){let t=O();t!==Xt&&(Xt=t,a.send({type:"progress",step:t,epoch:Yt}))}return ho(u.at==="end"),mo(),vo(),{gpu(){let t=no(e,e.ARRAY_BUFFER,s.byteLength,e.DYNAMIC_DRAW),o=no(e,e.ARRAY_BUFFER,tt.byteLength,e.DYNAMIC_DRAW);E={tileBuffer:t,tiles:qt(e,$(V,0,V,co,4,!0),{buffer:t,stride:32,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16}]}),tile:a.program({vertex:oe,fragment:ee,shadow:!0}),kart:qt(e,ue()),kartProgram:a.program({vertex:ae,fragment:ne,shadow:!0}),trailBuffer:o,trail:go(e,[{buffer:o,location:0,size:4}]),trailProgram:a.program({vertex:re,fragment:ie}),ring:qt(e,{positions:new Float32Array([-1,0,-1,1,0,-1,-1,0,1,1,0,1]),normals:new Float32Array([0,1,0,0,1,0,0,1,0,0,1,0]),indices:new Uint16Array([0,2,1,1,2,3])}),ringProgram:a.program({vertex:le,fragment:se})},[St,ut,Et,It].forEach(i=>i.gpu()),Ct=!0,I=!0,Jt=-1},theme:vo,motion(){I=!0},message(t){switch(t.type){case"points":ft=t.finish,ht=t.bonus,Kt=Vt(ft),jt=Vt(ht),Yt=t.epoch,ho(t.at==="end");break;case"run":q=t.running,q&&T>=z&&(T=0),q&&a.still&&(T=z,q=!1,a.send({type:"running",running:!1}));break;case"step":{let o=Math.min(z,O()+1);q=!1,o>O()&&po(o),T=o;break}case"reset":q=!1,Yt=t.epoch,T=0,S.forEach(o=>{o.t=1});break;case"focus":Nt=t.cell;break;default:}I=!0},hover(t,o){let i=t?wo(t,o):-1;i!==gt&&(gt=i,I=!0)},tap(t,o){let i=wo(t,o);zt=i===zt?-1:i,I=!0},update(t){let o=!1;if(q){let l=O();T=Math.min(z,T+t*Xo);for(let m=l+1;m<=O();m++)po(m);T>=z&&(q=!1,a.send({type:"running",running:!1})),I=!0}for(let l=0;l<S.length;l++)S[l].t<1&&(S[l].t=Math.min(1,S[l].t+t/Qo),o=!0);let i=(Math.round(a.camera.azimuth/(Math.PI/2))%4+4)%4;if(i!==Jt){let l=i*(Math.PI/2);Jt=i,K.right[0]=Math.cos(l),K.right[2]=-Math.sin(l),K.up[0]=-Math.sin(l),K.up[2]=-Math.cos(l),I=!0}I&&(zo(),mo(),Bo(),No(),_o(),Ho(),a.shadowsMoved()),(I||Zt)&&(Zt=Wo(t)),(o||I)&&qo(),o=o||Zt;let r=eo(),h=Math.sin(p.yaw),f=Math.cos(p.yaw);return a.light(0,x(W),R+.45,g(W),2.4,n.padLight[0]*r*r,n.padLight[1]*r*r,n.padLight[2]*r*r),a.light(1,x(F),R+.5,g(F),2.2,n.finishLight[0],n.finishLight[1],n.finishLight[2]),a.light(2,p.x+h*.55,R+.22,p.z+f*.55,1.4,n.headLight[0],n.headLight[1],n.headLight[2]),$o(),I=!1,q||o},draw(t){if(!E)return;let o=t==="shadow",i=o?E.tile.shadow:E.tile.color,r=o?E.kartProgram.shadow:E.kartProgram.color;if(Ct&&(e.bindBuffer(e.ARRAY_BUFFER,E.tileBuffer),e.bufferSubData(e.ARRAY_BUFFER,0,s),Ct=!1),e.useProgram(i.program),!o){let l=i.uniforms;e.uniform3fv(l.uTrack,n.track),e.uniform3fv(l.uWall,n.wall),e.uniform3fv(l.uFinish,n.finish),e.uniform3fv(l.uPaper,n.paper),e.uniform3fv(l.uLane,n.lane),e.uniform3fv(l.uHighlight,n.highlight),e.uniform1f(l.uFinishGlow,a.dark?.5:.04)}if(Ft(e,E.tiles,_),e.useProgram(r.program),e.uniform4f(r.uniforms.uKart,p.x,R,p.z,p.yaw),e.uniform1f(r.uniforms.uSpin,p.spin),!o){let l=r.uniforms;e.uniform3fv(l.uPaint,n.paint),e.uniform3fv(l.uGlass,n.glass),e.uniform3fv(l.uTyre,n.tyre),e.uniform3fv(l.uHub,n.hub),e.uniform3fv(l.uHead,n.head),e.uniform3fv(l.uTail,n.tail)}if(Ft(e,E.kart),St.draw(t),ut.draw(t),Et.draw(t),It.draw(t),o)return;if(ot.draw(K),e.enable(e.BLEND),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA),e.depthMask(!1),_t>1){let l=E.trailProgram.color;e.bindBuffer(e.ARRAY_BUFFER,E.trailBuffer),e.bufferSubData(e.ARRAY_BUFFER,0,tt,0,_t*8),e.useProgram(l.program),e.uniform4fv(l.uniforms.uColor,n.trail),e.bindVertexArray(E.trail),e.drawArrays(e.TRIANGLE_STRIP,0,_t*2)}let h=E.ringProgram.color,f=h.uniforms;e.useProgram(h.program),e.uniform4f(f.uCenter,x(W),R+.004,g(W),1),e.uniform2f(f.uRadii,Zo,Jo),e.uniform2f(f.uSegments,D,eo()*D),e.uniform4fv(f.uColor,n.ringLit),e.uniform4fv(f.uDim,n.ringDim),Ft(e,E.ring),e.disable(e.DEPTH_TEST);for(let l=0;l<S.length;l++){let m=S[l];if(m.t<1){let A=m.cell===F?n.finishBurst:n.bonusBurst;e.uniform4f(f.uCenter,x(m.cell),R+.01,g(m.cell),.32+m.t*.3),e.uniform2f(f.uRadii,.82,1),e.uniform2f(f.uSegments,0,0),e.uniform4f(f.uColor,A[0],A[1],A[2],1-m.t),Ft(e,E.ring)}}e.enable(e.DEPTH_TEST),e.depthMask(!0),e.disable(e.BLEND)},overlay(t,o){At.screenWidth=t,At.screenHeight=o,Ut.draw(At),Go(t,o),xt.screenWidth=t,xt.screenHeight=o,at.draw(xt)},resize(){I=!0}}}export{be as camera,de as default};
