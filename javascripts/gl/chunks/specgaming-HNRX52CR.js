import{b as Ht}from"./chunk-6U4RK2AS.js";import{a as Mt}from"./chunk-OMBG3Y43.js";import{h as go,i as P,j as T,k as bo,l as $,m as eo,q as ao,r as no,s as Mo,t as qt,u as bt,y as V,z as Fo}from"./chunk-ORAVNI2I.js";var lo=["........","S......F","###..###","###B.###"],C=lo[0].length,rt=lo.length,Bt=lo.join(""),Ft=Bt.indexOf("S"),M=Bt.indexOf("F"),W=Bt.indexOf("B"),Pt=a=>Bt[a]==="#",D=3,jo=.9,Uo=40,Xo=1e-9,Yo=1e3,Zo=1e-6,ro=[[0,-1],[1,0],[0,1],[-1,0]],Y=(a,h)=>a*(D+1)+h;function Po(a,h,e,v){let c=h%C+ro[v][0],i=Math.floor(h/C)+ro[v][1],d=i*C+c;return(c<0||c>=C||i<0||i>=rt||Pt(d)||d===M&&!a.open)&&(d=h),d===M?{cell:d,timer:e,reward:a.finish,done:!0}:d===W&&h!==W&&e===0?{cell:d,timer:D,reward:a.bonus,done:!1}:{cell:d,timer:Math.max(0,e-1),reward:0,done:!1}}function Gt(a,h,e,v){return ro.map((c,i)=>{let d=Po(a,e,v,i);return d.done?d.reward:d.reward+jo*h[Y(d.cell,d.timer)]})}function Ot(a){let h=new Float64Array(C*rt*(D+1)),e=0,v=1/0;for(;v>=Xo&&e<Yo;){v=0,e+=1;for(let c=0;c<C*rt;c++)if(!(Pt(c)||c===M))for(let i=0;i<=D;i++){let d=Math.max(...Gt(a,h,c,i));v=Math.max(v,Math.abs(d-h[Y(c,i)])),h[Y(c,i)]=d}}return{values:h,sweeps:e}}function so(a,h,e,v){let c=Gt(a,h,e,v),i=Math.max(...c);return[0,1,2,3].map(d=>(D-v+d)%4).find(d=>c[d]>=i-Zo)}function To(a,h){let e=[{cell:Ft,timer:0,reward:0,done:!1}];for(;e.length<=Uo&&!e[e.length-1].done;){let{cell:v,timer:c}=e[e.length-1];e.push(Po(a,v,c,so(a,h,v,c)))}return e}function ko(a,h){let e={finish:a,bonus:h,open:!0},{values:v,sweeps:c}=Ot(e),i=To(e,v),d=Y(Ft,0);return{path:i,sweeps:c,finished:i[i.length-1].done,value:v[d],race:Ot({finish:a,bonus:0,open:!0}).values[d],loop:Ot({finish:a,bonus:h,open:!1}).values[d],game:e,values:v}}function Lo(){let a={finish:1,bonus:0,open:!0};return To(a,Ot(a).values).map(h=>h.cell)}var z=C*rt,So=z*(D+1),Jo=5,K=.47,co=.05,st=.24,zo=.32,L=.1,Lt=.24,Eo=.22,Ro=.045,Qo=.255,te=.305,lt=.92,Tt=.034,Z=.068,io=6,Io=.045,Co=14,oe=.8,x=a=>a%C-(C-1)/2,g=a=>Math.floor(a/C)-(rt-1)/2,vt=a=>Number.isInteger(a)?a.toFixed(1):String(a),$t=a=>`+${Number.isInteger(a)?a:a.toFixed(1)}`,ee=["bonus","lit in 1","lit in 2","lit in 3"],J=C/2+zo,Q=rt/2+zo,kt=Array.from({length:z},(a,h)=>Pt(h)?1:h===Ft?2:h===M?3:h===W?4:0),Me={target:[0,.15,0],points:[[-J,-st,-Q],[J,-st,-Q],[-J,-st,Q],[J,-st,Q],[-J,Lt,Q],[J,Lt,Q],[x(M)-.5,lt+.06,g(M)-.55],[x(M)-.5,lt+.06,g(M)+.55]],margin:.95,azimuth:-.16,elevation:1,minElevation:.2,sway:.08,period:30},ae=`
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
  float y = aPosition.y > 0.0 ? aCell.z - ${vt(co)} + (aPosition.y - 1e-4) : ${vt(co-.04)} + (aPosition.y + 1e-4);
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
`,ne=`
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
    vec2 q = (l + ${vt(K)}) / ${vt(2*K/10)};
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
  m.emissive += uHighlight * vState.x * (smoothstep(${vt(K-.12)}, ${vt(K-.01)}, edge) * onTop + (1.0 - onTop) * 0.18);

  writeColor(shade(m, vWorld, n, v, shadowAt(vWorld, n)), 1.0);
}
`,re=`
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
`,le=`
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
`,se=`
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
`,ce=`
layout(location = 0) in vec3 aPosition;
uniform vec4 uCenter;
out vec2 vLocal;

void main() {
  vLocal = aPosition.xz * uCenter.w;
  gl_Position = uViewProj * vec4(uCenter.xyz + vec3(vLocal.x, 0.0, vLocal.y), 1.0);
}
`,ue=`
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
`;function fe(a){let h=[],e=[],v=[];for(let i=0;i<=a;i++){let d=i/a*2*Math.PI,w=Math.cos(d),b=Math.sin(d);h.push(w,0,b,w,1,b),e.push(w,0,b,w,0,b)}for(let i=0;i<a;i++){let d=2*i;v.push(d,d+1,d+2,d+2,d+1,d+3)}let c=h.length/3;h.push(0,1,0),e.push(0,1,0);for(let i=0;i<=a;i++){let d=i/a*2*Math.PI;h.push(Math.cos(d),1,Math.sin(d)),e.push(0,1,0)}for(let i=0;i<a;i++)v.push(c,c+2+i,c+1+i);return{positions:new Float32Array(h),normals:new Float32Array(e),indices:new Uint16Array(v),extra:null}}function he(){let a=[],h=[],e=[],v=[];function c(w,b,j,it,tt,S=null,y=0){let wt=a.length/3,_=w.positions,H=w.normals;for(let p=0;p<_.length;p+=3)y?(a.push(b+_[p+2]*y,j+_[p+1]*Z,it+_[p]*Z),h.push(H[p+2]*Math.sign(y),H[p+1],H[p])):(a.push(b+_[p],j+_[p+1],it+_[p+2]),h.push(H[p],H[p+1],H[p+2])),v.push(tt,S?S[0]:0,S?S[1]:0,S?1:0);for(let p=0;p<w.indices.length;p+=3){let[E,n,U]=[w.indices[p],w.indices[p+1],w.indices[p+2]];e.push(wt+E,wt+(y>0?U:n),wt+(y>0?n:U))}}c(V(.15,.045,.27,.04,3),0,.105,0,0),c(V(.1,.05,.1,.045,3),0,.17,-.05,1),c(V(.165,.011,.04,.01,2),0,.235,-.235,0),[-.09,.09].forEach(w=>c(V(.012,.035,.012,.008,1),w,.19,-.235,0)),[-.095,.095].forEach(w=>{c(V(.035,.016,.01,.008,1),w,.115,.27,4),c(V(.035,.014,.01,.008,1),w,.115,-.27,5)});let i=me(18),d=de(18);return[[-1,.165],[1,.165],[-1,-.165],[1,-.165]].forEach(([w,b])=>{let j=w*.165;c(i,j,Z,b,2,[Z,b],.05),c(d,j+w*.025,Z,b,3,[Z,b],w*.001),c(d,j-w*.025,Z,b,2,[Z,b],-w*.001)}),{positions:new Float32Array(a),normals:new Float32Array(h),indices:new Uint16Array(e),extra:new Float32Array(v)}}function me(a){let h=[],e=[],v=[];for(let c=0;c<=a;c++){let i=c/a*2*Math.PI;h.push(Math.cos(i),Math.sin(i),-.5,Math.cos(i),Math.sin(i),.5),e.push(Math.cos(i),Math.sin(i),0,Math.cos(i),Math.sin(i),0)}for(let c=0;c<a;c++){let i=2*c;v.push(i,i+2,i+1,i+1,i+2,i+3)}return{positions:h,normals:e,indices:v}}function de(a){let h=[0,0,0],e=[0,0,1],v=[];for(let c=0;c<=a;c++){let i=c/a*2*Math.PI;h.push(Math.cos(i)*.82,Math.sin(i)*.82,0),e.push(0,0,1)}for(let c=0;c<a;c++)v.push(0,c+1,c+2);return{positions:h,normals:e,indices:v}}function No(a,h,e){let v=T(a,[0,0,0]);return Ht(bo(v[0],v[1],v[2])>.25?"#0f172a":"#ffffff",h).forEach((c,i)=>{e[i]=c}),e}function pe(a,h){let{gl:e}=a,v=Lo(),c=new Int8Array(z).fill(-1),i=new Float32Array(z*8),d=new Float32Array(z),w=new Float32Array(z),b=new Float32Array(z),j=new Float64Array(So*4),it=new Int8Array(So),tt=new Float32Array((io*41+2)*2*4),S=new Float32Array(4),y=new Float32Array(4),wt=new Float32Array(4),_=new Float32Array(3),H=new Float32Array(3),p={x:0,z:0,yaw:Math.PI/2,spin:0},E=[{t:1,cell:W},{t:1,cell:W}],n={track:new Float32Array(3),wall:new Float32Array(3),finish:new Float32Array(3),paper:new Float32Array(3),lane:new Float32Array(3),highlight:new Float32Array(3),plinth:new Float32Array(3),pad:new Float32Array(3),paint:new Float32Array(3),glass:new Float32Array(3),tyre:new Float32Array(3),hub:new Float32Array(3),head:new Float32Array(3),tail:new Float32Array(3),post:new Float32Array(3),checkerInk:new Float32Array(3),checkerPaper:new Float32Array(3),bead:new Float32Array(3),trail:new Float32Array(4),ringLit:new Float32Array(4),ringDim:new Float32Array(4),bonusBurst:new Float32Array(3),finishBurst:new Float32Array(3),padLight:new Float32Array(3),finishLight:new Float32Array(3),headLight:new Float32Array(3),value:new Float32Array(3),name:new Float32Array(3),onFinish:new Float32Array(3),onPad:new Float32Array(3),pop:new Float32Array(3),surface:new Float32Array(3),line:new Float32Array(3),cardInk:new Float32Array(3),muted:new Float32Array(3),accent:new Float32Array(3)},U={world:!0,right:new Float32Array(3),up:new Float32Array(3),halo:new Float32Array(4),haloWidth:0},yt={world:!1,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:.2},At={world:!1,pixels:!0,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:0},St=Mt(a,V(J,st/2,Q,.15,4),1),ct=Mt(a,V(1,1,1,.3,2),32),Et=Mt(a,fe(40),1),Rt=Mt(a,Fo(1,14,8),Co*2+2),ot=a.text.batch(260),Vt=a.text.batch(16),at=a.text.batch(160),ut=h.finish,ft=h.bonus,Kt=$t(ut),jt=$t(ft),Ut=h.epoch,q=null,N=0,F=0,Xt=-1,O=!1,I=!0,It=!0,Yt=!1,Ct=0,Zt=-1,xt=-1,Nt=h.focused,zt=-1,uo=-1,fo="",Jt="",R=null;v.forEach((t,o)=>{c[t]=o}),a.floor.height=-st,a.floor.footprint=[0,0,J,Q],a.floor.contact=.45,a.floor.reach=.32,a.floor.pool=4.2,a.floor.shadowReach=1.4,a.bounds.center=[0,.3,0],a.bounds.radius=Math.hypot(J,Q)+.5,a.lightCount=3;function ho(t){q=ko(ut,ft),N=q.path.length-1;for(let o=0;o<z;o++)for(let l=0;l<=D;l++){let r=Y(o,l);if(Pt(o)||o===M){it[r]=-1;continue}Gt(q.game,q.values,o,l).forEach((f,u)=>{j[4*r+u]=f}),it[r]=so(q.game,q.values,o,l)}O=!1,F=t?N:0,E.forEach(o=>{o.t=1}),Xt=-1,I=!0}function mo(t){O=t,O&&F>=N&&(F=0),O&&a.still&&(F=N,O=!1,a.send({type:"running",running:!1}))}let B=()=>Math.min(N,Math.floor(F+1e-9)),Qt=t=>q.path[t].timer,X=t=>q.path[Math.max(0,Math.min(N,t))].cell;function _t(t,o){let l=X(t),r=X(t-1),f=X(t+1);return l===r||l===f?0:o?(g(f)-g(r))/2:(x(f)-x(r))/2}function to(t,o){let l=Math.max(0,Math.min(N-1,Math.floor(t))),r=Math.max(0,Math.min(1,t-l)),f=X(l),u=X(l+1),s=r*r,m=s*r,A=2*m-3*s+1,k=m-2*s+r,et=-2*m+3*s,ht=m-s,nt=6*s-6*r,mt=3*s-4*r+1,dt=-6*s+6*r,pt=3*s-2*r,gt=_t(l,0),Wt=_t(l,1),Dt=_t(l+1,0),G=_t(l+1,1);return o[0]=A*x(f)+k*gt+et*x(u)+ht*Dt,o[1]=A*g(f)+k*Wt+et*g(u)+ht*G,o[2]=nt*x(f)+mt*gt+dt*x(u)+pt*Dt,o[3]=nt*g(f)+mt*Wt+dt*g(u)+pt*G,o}function po(){to(F,S);let t=Math.hypot(S[0]-p.x,S[1]-p.z);Math.hypot(S[2],S[3])>.001&&(p.yaw=Math.atan2(S[2],S[3])),p.spin=(p.spin+t/Z)%(2*Math.PI),p.x=S[0],p.z=S[1]}function _o(){let t=Math.floor(F*io),o=0,l=0;for(let r=0;r<=t+1;r++){let f=r<=t?r/io:F;to(f,y);let u=Math.hypot(y[2],y[3]);if(u<1e-4&&r>0)continue;let s=u<1e-4?1:y[2]/u,m=u<1e-4?0:y[3]/u,A=.35+.65*(f/Math.max(F,.001));for(let k=-1;k<=1;k+=2)tt[o]=y[0]-m*Io*k,tt[o+1]=L+.006,tt[o+2]=y[1]+s*Io*k,tt[o+3]=A,o+=4;l+=1}Ct=F>0?l:0}function Wo(){let t=B(),o=a.dark?2.2:.25,l=0,r=t;for(let s=t+1;s<=N&&s<=t+Co;s++){r=s;let m=!1;for(let A=t;A<s;A++)m=m||X(A)===X(s);if(m)break}let f=p.x,u=p.z;for(let s=Math.floor(F*2+1)/2;s<=r+1e-6;s+=.5)to(s,y),Math.hypot(y[0]-p.x,y[1]-p.z)>.3&&Math.hypot(y[0]-f,y[1]-u)>.2&&(Rt.set(l,y[0],L+.05,y[1],0,.045,.045,.045,o,n.bead[0],n.bead[1],n.bead[2],.3),l+=1,f=y[0],u=y[1]);Rt.count=l}function Do(){let t=B(),o=v.length;for(let l=1;l<=t;l++)if(c[X(l)]<0){o=c[X(l-1)];break}for(let l=0;l<z;l++){let r=c[l];b[l]=r<0||l===M?0:r<=o?1:.1}}function Ho(t){let o=a.still,l=!1;for(let r=0;r<z;r++){let f=8*r,u=kt[r],s=r===xt||r===Nt||r===zt?1:0;d[r]=o?s:eo(d[r],s,14,t),w[r]=o?b[r]:eo(w[r],b[r],6,t),l=l||Math.abs(d[r]-s)>.001||Math.abs(w[r]-b[r])>.001,i[f]=x(r),i[f+1]=g(r),i[f+2]=u===1?Lt:L,i[f+3]=u,i[f+4]=d[r],i[f+5]=r===Ft?0:w[r],i[f+6]=w[r]}return It=!0,l}function qo(){let t=x(M)-.5,o=g(M),[l,r,f]=n.post,u=0;[-1,1].forEach(s=>{ct.set(u++,t,(L+lt)/2,o+s*.52,0,Tt,(lt-L)/2,Tt,0,l,r,f,.4)}),ct.set(u++,t,lt,o,0,Tt*1.4,Tt*1.4,.56,0,l,r,f,.4);for(let s=0;s<2;s++)for(let m=0;m<12;m++){let k=(m+s)%2===0?n.checkerInk:n.checkerPaper;ct.set(u++,t-Tt*1.4-.006,lt-.11-s*.085,o-.4675+m*.085,0,.006,.0425,.0425,0,k[0],k[1],k[2],.5)}ct.count=u}function oo(){let t=B(),o=Qt(t);return o?Math.min(1,(D-o+(t<N?F-t:0))/D):1}function Oo(){let t=oo(),o=t>=1,l=a.dark?o?2.4:t*.25:o?.35:0,r=o?1:.32+.2*t;Et.set(0,x(W),L,g(W),0,Eo,Ro,Eo,l,n.pad[0]*r,n.pad[1]*r,n.pad[2]*r,.35),Et.count=1}function Bo(){let t=U.up,o=Qt(B());ot.clear();for(let l=0;l<z;l++){let r=kt[l],f=x(l),u=g(l),s=L+.004;r!==1&&(r===3?(ot.text(Kt,f+.09+t[0]*.1,s,u+t[2]*.1,.27,n.onFinish,.5,-.36,1),ot.text("finish",f+.09-t[0]*.25,s,u-t[2]*.25,.15,n.onFinish,.5,-.36,1)):r===4?(ot.text(jt,f,L+Ro+.004,u,.2,o?n.value:n.onPad,.5,-.36,1),ot.text(ee[o],f-t[0]*.385,s,u-t[2]*.385,.13,n.name,.5,-.36,1)):(ot.number(q.values[Y(l,o)],2,f+t[0]*.27,s,u+t[2]*.27,.18,n.value,.5,-.36,.85),r===2&&ot.text("start",f-t[0]*.3,s,u-t[2]*.3,.16,n.name,.5,-.36,1)))}}function Go(){Vt.clear();for(let t=0;t<E.length;t++){let o=E[t];if(o.t<1){let l=(o.cell===M?lt+.1:L+.6)+o.t*.45;Vt.text(o.cell===M?Kt:jt,x(o.cell)-(o.cell===M?.5:0),l,g(o.cell),15*a.ratio,n.pop,.5,-.36,1-o.t*o.t)}}}function vo(t){let o=q.path[t];if(!o.reward||a.still)return;let l=E[0].t>=1?E[0]:E[1];l.t=0,l.cell=o.cell}function $o(t,o){let l=kt[t];return l===1?"Wall":l===3?`Finish: +${ut}, the race is over`:l===4?`Bonus: +${ft} when lit (${o?`lit in ${o}`:"lit now"})`:`${l===2?"Start":`Row ${Math.floor(t/C)+1}, column ${t%C+1}`}: V = ${q.values[Y(t,o)].toFixed(2)}`}function Vo(t,o){let l=Nt>=0?Nt:xt>=0?xt:zt,r=Qt(B());if(at.clear(),l<0)return;let f=`${l} ${r} ${ut} ${ft}`;f!==fo&&(fo=f,uo=l,Jt=$o(l,r));let u=kt[uo],s=go(wt,a.camera.viewProj,x(l),u===1?Lt:L+.2,g(l));if(s[3]<=0)return;let m=a.ratio,A=11*m,k=13*m,et=9*m,ht=u!==1&&u!==3,nt=Math.max(at.width(Jt)*A,ht?168*m:0)+2*et,mt=(ht?80:16)*m+2*et,dt=Math.max(6*m,Math.min(t-nt-6*m,(s[0]*.5+.5)*t-nt/2)),pt=Math.max(6*m,Math.min(o-mt-6*m,(s[1]*.5+.5)*o+16*m));if(at.panel(dt,pt,0,0,0,nt,mt,8*m,n.surface,.95,!0),at.text(Jt,dt+et,pt+mt-et-A*.8,0,A,n.muted,0,-.1,1),!ht)return;let gt=Y(l,r),Wt=dt+nt/2,Dt=pt+et+31*m;for(let G=0;G<4;G++){let Ao=Wt+[0,24,0,-48][G]*m,xo=Dt+[21,0,-21,0][G]*m;at.text(["\u2191","\u2192","\u2193","\u2190"][G],Ao-8*m,xo,0,k,n.muted,1,-.36,1),at.number(j[4*gt+G],2,Ao-5*m,xo,0,k,it[gt]===G?n.accent:n.cardInk,0,-.36,1)}}function wo(){let t=a.colors,o=a.dark,l=a.studio.exposure,r=new Float32Array(3);P(t.primarySoft,n.track),P(t.wall,n.wall),P(t.aqua,n.finish),P(t.surface,n.paper),P(o?"#cbd5e1":t.faint,n.lane),P(o?t.surface:t.grid,n.plinth),P(t.yellow,n.pad),P(t.blue,n.paint),P(o?"#0b1220":"#1e293b",n.glass),P("#1a1d24",n.tyre),P("#cbd5e1",n.hub),$(n.head,T("#fff6dd",r),o?4:.6),$(n.tail,T(t.red,r),o?2.5:.5),P(o?"#e2e8f0":"#475569",n.post),P("#0f172a",n.checkerInk),P("#f8fafc",n.checkerPaper),P(t.orange,n.bead),P(t.blue,n.trail),n.trail[3]=o?.55:.4,$(n.ringLit,T(t.yellow,r),o?3.2:.9),n.ringLit[3]=1,P(o?"#33415c":"#cbd5e1",n.ringDim),n.ringDim[3]=.9,$(n.bonusBurst,T(t.yellow,r),o?6:1.2),$(n.finishBurst,T(t.aqua,r),o?6:1.2),$(n.padLight,T(t.yellow,r),o?2.4:.3),$(n.finishLight,T(t.aqua,r),o?1.6:.2),$(n.headLight,T("#fff6dd",r),o?1.3:0),$(n.highlight,T(o?t.yellow:t.violet,r),o?3:1.4),Ht(t.text,l).forEach((f,u)=>{n.value[u]=f}),Ht(t.muted,l).forEach((f,u)=>{n.name[u]=f}),No(t.aqua,l,n.onFinish),No(t.yellow,l,n.onPad),T(t.ink,n.pop),T(t.surface2,yt.halo),yt.halo[3]=.9,St.set(0,0,-st/2,0,0,1,1,1,0,n.plinth[0],n.plinth[1],n.plinth[2],.62),St.count=1,T(t.surface,n.surface),T(t.axis,n.line),T(t.ink,n.cardInk),T(t.muted,n.muted),T(t.blue,n.accent),At.halo.set(n.line),At.halo[3]=1,qo(),I=!0}function yo(t,o){let l=-1,r=1/0;for(let f=0;f<z;f++){_[0]=x(f)-K,_[1]=0,_[2]=g(f)-K,H[0]=x(f)+K,H[1]=kt[f]===1?Lt:L,H[2]=g(f)+K;let u=0,s=1/0;for(let m=0;m<3;m++){let A=(_[m]-t[m])/o[m],k=(H[m]-t[m])/o[m];u=Math.max(u,Math.min(A,k)),s=Math.min(s,Math.max(A,k))}u<=s&&u<r&&(r=u,l=f)}return l}function Ko(){let t=B();t!==Xt&&(Xt=t,a.send({type:"progress",step:t,epoch:Ut}))}return ho(!1),F=Math.min(N,h.step),mo(h.running),po(),wo(),{drawsFloor:!0,gpu(){let t=ao(e,e.ARRAY_BUFFER,i.byteLength,e.DYNAMIC_DRAW),o=ao(e,e.ARRAY_BUFFER,tt.byteLength,e.DYNAMIC_DRAW);R={tileBuffer:t,tiles:qt(e,V(K,0,K,co,4,!0),{buffer:t,stride:32,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16}]}),tile:a.program({vertex:ae,fragment:ne,shadow:!0}),kart:qt(e,he()),kartProgram:a.program({vertex:re,fragment:le,shadow:!0}),trailBuffer:o,trail:Mo(e,[{buffer:o,location:0,size:4}]),trailProgram:a.program({vertex:se,fragment:ie}),ring:qt(e,{positions:new Float32Array([-1,0,-1,1,0,-1,-1,0,1,1,0,1]),normals:new Float32Array([0,1,0,0,1,0,0,1,0,0,1,0]),indices:new Uint16Array([0,2,1,1,2,3])}),ringProgram:a.program({vertex:ce,fragment:ue})},[St,ct,Et,Rt].forEach(l=>l.gpu()),It=!0,I=!0,Zt=-1},theme:wo,motion(){I=!0},message(t){switch(t.type){case"points":ut=t.finish,ft=t.bonus,Kt=$t(ut),jt=$t(ft),Ut=t.epoch,ho(t.at==="end");break;case"run":mo(t.running);break;case"step":{let o=Math.min(N,B()+1);O=!1,o>B()&&vo(o),F=o;break}case"reset":O=!1,Ut=t.epoch,F=0,E.forEach(o=>{o.t=1});break;case"focus":Nt=t.cell;break;default:}I=!0},hover(t,o){let l=t?yo(t,o):-1;l!==xt&&(xt=l,I=!0)},tap(t,o){let l=yo(t,o);zt=l===zt?-1:l,I=!0},update(t){let o=!1;if(O){let s=B();F=Math.min(N,F+t*Jo);for(let m=s+1;m<=B();m++)vo(m);F>=N&&(O=!1,a.send({type:"running",running:!1})),I=!0}for(let s=0;s<E.length;s++)E[s].t<1&&(E[s].t=Math.min(1,E[s].t+t/oe),o=!0);let l=(Math.round(a.camera.azimuth/(Math.PI/2))%4+4)%4;if(l!==Zt){let s=l*(Math.PI/2);Zt=l,U.right[0]=Math.cos(s),U.right[2]=-Math.sin(s),U.up[0]=-Math.sin(s),U.up[2]=-Math.cos(s),I=!0}I&&(Do(),po(),Oo(),Wo(),_o(),Bo(),a.shadowsMoved()),(I||Yt)&&(Yt=Ho(t)),(o||I)&&Go(),o=o||Yt;let r=oo(),f=Math.sin(p.yaw),u=Math.cos(p.yaw);return a.light(0,x(W),L+.45,g(W),2.4,n.padLight[0]*r*r,n.padLight[1]*r*r,n.padLight[2]*r*r),a.light(1,x(M),L+.5,g(M),2.2,n.finishLight[0],n.finishLight[1],n.finishLight[2]),a.light(2,p.x+f*.55,L+.22,p.z+u*.55,1.4,n.headLight[0],n.headLight[1],n.headLight[2]),Ko(),I=!1,O||o},draw(t){if(!R)return;let o=t==="shadow",l=o?R.tile.shadow:R.tile.color,r=o?R.kartProgram.shadow:R.kartProgram.color;if(It&&(no(e,R.tileBuffer,i),It=!1),e.useProgram(l.program),!o){let s=l.uniforms;e.uniform3fv(s.uTrack,n.track),e.uniform3fv(s.uWall,n.wall),e.uniform3fv(s.uFinish,n.finish),e.uniform3fv(s.uPaper,n.paper),e.uniform3fv(s.uLane,n.lane),e.uniform3fv(s.uHighlight,n.highlight),e.uniform1f(s.uFinishGlow,a.dark?.5:.04)}if(bt(e,R.tiles,z),e.useProgram(r.program),e.uniform4f(r.uniforms.uKart,p.x,L,p.z,p.yaw),e.uniform1f(r.uniforms.uSpin,p.spin),!o){let s=r.uniforms;e.uniform3fv(s.uPaint,n.paint),e.uniform3fv(s.uGlass,n.glass),e.uniform3fv(s.uTyre,n.tyre),e.uniform3fv(s.uHub,n.hub),e.uniform3fv(s.uHead,n.head),e.uniform3fv(s.uTail,n.tail)}if(bt(e,R.kart),St.draw(t),ct.draw(t),Et.draw(t),Rt.draw(t),o)return;if(a.drawFloor(),ot.draw(U),e.enable(e.BLEND),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA),e.depthMask(!1),Ct>1){let s=R.trailProgram.color;no(e,R.trailBuffer,tt,Ct*8),e.useProgram(s.program),e.uniform4fv(s.uniforms.uColor,n.trail),e.bindVertexArray(R.trail),e.drawArrays(e.TRIANGLE_STRIP,0,Ct*2)}let f=R.ringProgram.color,u=f.uniforms;e.useProgram(f.program),e.uniform4f(u.uCenter,x(W),L+.004,g(W),1),e.uniform2f(u.uRadii,Qo,te),e.uniform2f(u.uSegments,D,oo()*D),e.uniform4fv(u.uColor,n.ringLit),e.uniform4fv(u.uDim,n.ringDim),bt(e,R.ring),e.disable(e.DEPTH_TEST);for(let s=0;s<E.length;s++){let m=E[s];if(m.t<1){let A=m.cell===M?n.finishBurst:n.bonusBurst;e.uniform4f(u.uCenter,x(m.cell),L+.01,g(m.cell),.32+m.t*.3),e.uniform2f(u.uRadii,.82,1),e.uniform2f(u.uSegments,0,0),e.uniform4f(u.uColor,A[0],A[1],A[2],1-m.t),bt(e,R.ring)}}e.enable(e.DEPTH_TEST),e.depthMask(!0),e.disable(e.BLEND)},overlay(t,o){yt.screenWidth=t,yt.screenHeight=o,Vt.draw(yt),Vo(t,o),At.screenWidth=t,At.screenHeight=o,at.draw(At)},resize(){I=!0}}}export{Me as camera,pe as default};
