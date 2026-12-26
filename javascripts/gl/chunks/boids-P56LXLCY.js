import{a as Pt}from"./chunk-MQ6QIYLF.js";import{a as qt}from"./chunk-LXYMF7LE.js";import{B as Ct,i as it,q as Tt,r as Nt,t as It,u as _t}from"./chunk-ORAVNI2I.js";var Wt=32,q=60,Dt=.08,lt=[];for(let t=-1;t<=1;t++)for(let l=-1;l<=1;l++)for(let r=-1;r<=1;r++)lt.push(r,l,t);function Mt(t,l,r,f,k,g,x,u){let d=Math.sqrt(l*l+r*r+f*f);if(!d||!u)return;let y=l/d*2.2-k,v=r/d*2.2-g,w=f/d*2.2-x,p=Math.sqrt(y*y+v*v+w*w);p>.06&&(y*=.06/p,v*=.06/p,w*=.06/p),t[0]+=u*y,t[1]+=u*v,t[2]+=u*w}function Ot(t,l,r=4){let f=Pt(r),[k,g,x]=l,u=()=>new Float32Array(t),d={count:t,size:l,weights:{separation:1,alignment:1,cohesion:1},radius:50,px:u(),py:u(),pz:u(),vx:u(),vy:u(),vz:u(),qx:u(),qy:u(),qz:u(),bank:u(),polarization:0,steps:0,scatter:E,step:I},{px:y,py:v,pz:w,vx:p,vy:S,vz:b,qx:C,qy:T,qz:X,bank:N}=d,W=u(),D=u(),ot=u(),Y=u(),Z=u(),j=u(),s=u(),c=u(),P=u(),M=new Float64Array(3),A=new Int32Array(t),z={cell:0,nx:0,ny:0,nz:0,start:null};function R(n){let o=Math.max(n,8),h=Math.max(1,Math.ceil((2*k+2*q)/o)),a=Math.max(1,Math.ceil((2*g+2*q)/o)),e=Math.max(1,Math.ceil((2*x+2*q)/o));return{cell:o,nx:h,ny:a,nz:e,start:new Int32Array(h*a*e+1)}}function E(){for(let n=0;n<t;n++){let o=2*f()-1,h=2*Math.PI*f(),a=Math.sqrt(1-o*o),e=.9+(2.2-.9)*f();y[n]=C[n]=(2*f()-1)*k,v[n]=T[n]=(2*f()-1)*g,w[n]=X[n]=(2*f()-1)*x,p[n]=a*Math.cos(h)*e,S[n]=o*e*.5,b[n]=a*Math.sin(h)*e,N[n]=0}d.polarization=nt()}function nt(){let n=0,o=0,h=0;for(let a=0;a<t;a++){let e=Math.sqrt(p[a]*p[a]+S[a]*S[a]+b[a]*b[a])||1;n+=p[a]/e,o+=S[a]/e,h+=b[a]/e}return Math.sqrt(n*n+o*o+h*h)/t}function ft(){let{cell:n,nx:o,ny:h,nz:a,start:e}=z,O=k+q,_=g+q,L=x+q;e.fill(0);for(let i=0;i<t;i++){let B=Math.min(o-1,Math.max(0,Math.floor((y[i]+O)/n))),F=Math.min(h-1,Math.max(0,Math.floor((v[i]+_)/n))),rt=Math.min(a-1,Math.max(0,Math.floor((w[i]+L)/n))),H=B+o*(F+h*rt);A[i]=H,e[H+1]+=1}for(let i=1;i<e.length;i++)e[i]+=e[i-1];for(let i=t-1;i>=0;i--){let B=A[i],F=e[B+1]-1;e[B+1]=F,W[F]=y[i],D[F]=v[i],ot[F]=w[i],Y[F]=p[i],Z[F]=S[i],j[F]=b[i]}for(let i=0;i<e.length-1;i++)e[i]=e[i+1];e[e.length-1]=t}function ut(n,o){let{cell:h,nx:a,ny:e,nz:O,start:_}=z,L=d.radius,i=L*L,B=Math.min(L,18)**2,F=y[n],rt=v[n],H=w[n],ht=p[n],mt=S[n],dt=b[n],pt=A[n],Lt=pt%a,Yt=Math.floor(pt/a)%e,jt=Math.floor(pt/(a*e)),gt=0,wt=0,zt=0,bt=0,At=0,Rt=0,Et=0,Ft=0,kt=0,st=0;for(let J=0;J<27&&st<Wt;J++){let K=3*((o+J)%27),Q=Lt+lt[K],vt=Yt+lt[K+1],xt=jt+lt[K+2];if(Q<0||vt<0||xt<0||Q>=a||vt>=e||xt>=O)continue;let St=Q+a*(vt+e*xt);for(let U=_[St],Vt=_[St+1];U<Vt&&st<Wt;U++){let et=W[U]-F,at=D[U]-rt,ct=ot[U]-H,V=et*et+at*at+ct*ct;V<i&&V>0&&(st+=1,bt+=Y[U],At+=Z[U],Rt+=j[U],Et+=et,Ft+=at,kt+=ct,V<B&&(gt-=et/V,wt-=at/V,zt-=ct/V))}}if(M[0]=0,M[1]=0,M[2]=0,st){let{separation:J,alignment:K,cohesion:Q}=d.weights;Mt(M,gt,wt,zt,ht,mt,dt,J*1.5),Mt(M,bt,At,Rt,ht,mt,dt,K),Mt(M,Et,Ft,kt,ht,mt,dt,Q)}s[n]=M[0]+m(F,k),c[n]=M[1]+m(rt,g),P[n]=M[2]+m(H,x)}function m(n,o){let h=o-q;return n>h?-Dt*Math.min(2,(n-h)/q):n<-h?Dt*Math.min(2,(-h-n)/q):0}function I(){z.cell!==Math.max(d.radius,8)&&(z=R(d.radius)),ft();let n=d.steps%27;for(let o=0;o<t;o++)ut(o,(n+o)%27);for(let o=0;o<t;o++){let h=p[o]+s[o],a=S[o]+c[o],e=b[o]+P[o],O=Math.sqrt(h*h+a*a+e*e)||1,_=Math.min(2.2,Math.max(.9,O));h=h/O*_,a=a/O*_,e=e/O*_;let L=-e/_,i=h/_,B=(s[o]*L+P[o]*i)/.06;N[o]+=(Math.max(-1.1,Math.min(1.1,B*.9))-N[o])*.12,C[o]=y[o],T[o]=v[o],X[o]=w[o],p[o]=h,S[o]=a,b[o]=e,y[o]+=h,v[o]+=a,w[o]+=e}d.polarization=nt(),d.steps+=1}return E(),d}var G=.01,Zt=1/60,Ht=15,Jt=20,Bt=.15;function Ut(t){let l=Math.cbrt(t*43600/22.4);return[2*l,l,1.4*l]}function Xt(t){return t>=600?3e3:1400}function lo(t){let[l,r,f]=Ut(Xt(t)).map(k=>k*G);return{target:[0,-.15*r,0],points:[[-l,-r,-f],[l,-r,-f],[-l,r,-f],[l,r,-f],[-l,-r,f],[l,-r,f],[-l,r,f],[l,r,f]],margin:.92,azimuth:.55,elevation:.3,minElevation:-.2,sway:.3,period:34}}var Kt=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aWing;
layout(location = 3) in vec4 aBody;
layout(location = 4) in vec4 aMotion;
uniform float uScale;
uniform float uTime;
out vec3 vWorld;
out vec3 vNormal;
out float vTip;
flat out float vShade;

void main() {
  vec3 forward = normalize(aMotion.xyz);
  vec3 right = normalize(cross(forward, vec3(0.0, 1.0, 0.0)) + vec3(1e-4, 0.0, 0.0));
  vec3 up = cross(right, forward);
  // The roll into the turn (towards the boid's right when the bank is positive).
  float cb = cos(aMotion.w);
  float sb = sin(aMotion.w);
  vec3 r = right * cb - up * sb;
  vec3 u = up * cb + right * sb;
  // Bursts of flapping between glides, each bird at its own rhythm.
  float seed = aBody.w;
  float burst = smoothstep(-0.2, 0.7, sin(uTime * (0.55 + 0.3 * fract(seed * 13.7)) + seed * 40.0));
  float angle = sin(uTime * (11.0 + 5.0 * fract(seed * 7.3)) + seed * 6.2831853) * mix(0.12, 0.85, burst) + 0.08;
  float c = cos(angle);
  float s = sin(angle);
  vec3 p = aPosition;
  vec3 n = aNormal;

  if (aWing.x > 0.0) {
    // A wing turns about the body's axis, up and down: x stays on its side, the tip rises.
    float x = abs(p.x);
    p = vec3(sign(p.x) * x * c, p.y + x * s, p.z);
    n = vec3(n.x * c - sign(aWing.y) * n.y * s, n.y * c + sign(aWing.y) * n.x * s, n.z);
  }

  vec3 world = aBody.xyz + (r * p.x + u * p.y + forward * p.z) * uScale;

  vWorld = world;
  vNormal = r * n.x + u * n.y + forward * n.z;
  vTip = aWing.x;
  vShade = fract(seed * 91.7);
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(world, 1.0);
#else
  gl_Position = uViewProj * vec4(world, 1.0);
#endif
}
`,Qt=`
in vec3 vWorld;
in vec3 vNormal;
in float vTip;
flat in float vShade;
uniform vec3 uColor;
uniform vec3 uTipColor;
uniform float uSheen;
uniform float uRoughness;

void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);

  // Both sides of a wing are seen.
  if (!gl_FrontFacing) {
    n = -n;
  }

  float facing = max(dot(n, v), 0.0);
  Material m;

  // Each bird a shade lighter or darker, the wing tips darker.
  m.albedo = mix(uColor * (0.82 + 0.36 * vShade), uTipColor, smoothstep(0.55, 1.0, vTip) * 0.7);
  m.roughness = uRoughness;
  m.metalness = 0.0;
  m.emissive = vec3(0.0);
  m.ao = mix(0.75, 1.0, vTip);

  // A thin film's colours shifting with the angle, like the gloss of a starling.
  vec3 film = 0.5 + 0.5 * cos(6.2831853 * (facing * 1.3 + vec3(0.0, 0.33, 0.67)));
  m.albedo = mix(m.albedo, m.albedo * film * 1.6, uSheen);

  writeColor(shade(m, vWorld, n, v, shadowAt(vWorld, n)), 1.0);
}
`;function $t(t,l){let{gl:r}=t,f=Xt(t.width),k=Ut(f),g=Ot(f,k),x=new Float32Array(f*8),u=new Float32Array(f),d=new Float32Array(3),y=new Float32Array(3),v=qt(t,24),w=l.running,p=0,S=0,b=Bt,C=null,T=!0,X=!1;for(let s=0;s<f;s++)u[s]=s*.618034%1;Object.assign(g.weights,l.weights),g.radius=l.radius;let[N,W,D]=k.map(s=>s*G);t.floor.height=-W-.9,t.floor.footprint=[0,0,N,D],t.floor.contact=0,t.floor.reach=1,t.floor.pool=N*1.2,t.floor.shadowReach=3,t.bounds.center=[0,-.5,0],t.bounds.radius=Math.hypot(N,W+.9,D)*1.05;function ot(){let s=t.colors.muted,c=it(s,[0,0,0]),P=.18,M=0;for(let A=0;A<8;A++){let z=A&1?N:-N,R=A&2?W:-W,E=A&4?D:-D;v.set(M++,z,R,E,z-Math.sign(z)*N*P,R,E,1.25,c[0],c[1],c[2],.55),v.set(M++,z,R,E,z,R-Math.sign(R)*W*P*2,E,1.25,c[0],c[1],c[2],.55),v.set(M++,z,R,E,z,R,E-Math.sign(E)*D*P*1.4,1.25,c[0],c[1],c[2],.55)}v.count=M}function Y(s){let{px:c,py:P,pz:M,qx:A,qy:z,qz:R,vx:E,vy:nt,vz:ft,bank:ut}=g;for(let m=0;m<f;m++){let I=m*8;x[I]=(A[m]+(c[m]-A[m])*s)*G,x[I+1]=(z[m]+(P[m]-z[m])*s)*G,x[I+2]=(R[m]+(M[m]-R[m])*s)*G,x[I+3]=u[m],x[I+4]=E[m],x[I+5]=nt[m],x[I+6]=ft[m],x[I+7]=ut[m]}X=!1}function Z(){let s=t.dark;if(it(t.colors.blue,d),it(s?t.colors.violet:t.colors.ink,y),!s)for(let c=0;c<3;c++)d[c]*=.7,y[c]=d[c]*.4+y[c]*.4;t.fog=s?.03:0,ot(),T=!0}function j(){t.send({type:"order",value:g.polarization}),b=0}return Z(),Y(1),j(),{drawsFloor:!0,gpu(){let s=Tt(r,r.ARRAY_BUFFER,x.byteLength,r.DYNAMIC_DRAW);C={buffer:s,mesh:It(r,Ct(),{buffer:s,stride:32,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16}]}),program:t.program({vertex:Kt,fragment:Qt,shadow:!0})},v.gpu(),T=!0,X=!1},theme:Z,message(s){switch(s.type){case"params":Object.assign(g.weights,s.weights),s.radius&&(g.radius=s.radius);break;case"run":w=s.running,p=0;break;case"scatter":g.scatter(),Y(1),j(),T=!0;break;default:}},update(s){if(w){for(p=Math.min(2,p+s/Zt),S+=s;p>=1;)p-=1,g.step();Y(p),b+=s,b>=Bt&&j(),T=!0}T&&t.shadowsMoved();let c=T;return T=!1,w||c},draw(s){if(!C)return;let c=s==="shadow"?C.program.shadow:C.program.color;X||(Nt(r,C.buffer,x),X=!0),r.useProgram(c.program),r.uniform1f(c.uniforms.uScale,(t.width>=600?Ht:Jt)*G),r.uniform1f(c.uniforms.uTime,S),s!=="shadow"&&(r.uniform3fv(c.uniforms.uColor,d),r.uniform3fv(c.uniforms.uTipColor,y),r.uniform1f(c.uniforms.uSheen,t.dark?.35:0),r.uniform1f(c.uniforms.uRoughness,t.dark?.5:.88)),r.disable(r.CULL_FACE),_t(r,C.mesh,f),r.enable(r.CULL_FACE),s!=="shadow"&&(t.drawFloor(),v.draw())},resize(){T=!0}}}export{lo as camera,$t as default};
