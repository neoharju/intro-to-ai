import{a as _t}from"./chunk-5WB5TGEG.js";import{a as Ct}from"./chunk-MQ6QIYLF.js";import{i as it,p as Tt,r as Nt,s as qt,z as Bt}from"./chunk-76NCFRHC.js";var tt=2.2,yt=.9,$=.06,Vt=18,It=32,I=60,Wt=.08,lt=[];for(let t=-1;t<=1;t++)for(let i=-1;i<=1;i++)for(let n=-1;n<=1;n++)lt.push(n,i,t);function gt(t,i,n,f,E,y,x,u){let m=Math.sqrt(i*i+n*n+f*f);if(!m||!u)return;let g=i/m*tt-E,v=n/m*tt-y,b=f/m*tt-x,p=Math.sqrt(g*g+v*v+b*b);p>$&&(g*=$/p,v*=$/p,b*=$/p),t[0]+=u*g,t[1]+=u*v,t[2]+=u*b}function Pt(t,i,n=4){let f=Ct(n),[E,y,x]=i,u=()=>new Float32Array(t),m={count:t,size:i,weights:{separation:1,alignment:1,cohesion:1},radius:50,px:u(),py:u(),pz:u(),vx:u(),vy:u(),vz:u(),qx:u(),qy:u(),qz:u(),bank:u(),polarization:0,steps:0,scatter:F,step:q},{px:g,py:v,pz:b,vx:p,vy:S,vz:w,qx:C,qy:T,qz:Y,bank:N}=m,W=u(),P=u(),ot=u(),X=u(),Z=u(),j=u(),r=u(),c=u(),_=u(),M=new Float64Array(3),A=new Int32Array(t),z={cell:0,nx:0,ny:0,nz:0,start:null};function R(s){let o=Math.max(s,8),h=Math.max(1,Math.ceil((2*E+2*I)/o)),a=Math.max(1,Math.ceil((2*y+2*I)/o)),e=Math.max(1,Math.ceil((2*x+2*I)/o));return{cell:o,nx:h,ny:a,nz:e,start:new Int32Array(h*a*e+1)}}function F(){for(let s=0;s<t;s++){let o=2*f()-1,h=2*Math.PI*f(),a=Math.sqrt(1-o*o),e=yt+(tt-yt)*f();g[s]=C[s]=(2*f()-1)*E,v[s]=T[s]=(2*f()-1)*y,b[s]=Y[s]=(2*f()-1)*x,p[s]=a*Math.cos(h)*e,S[s]=o*e*.5,w[s]=a*Math.sin(h)*e,N[s]=0}m.polarization=nt()}function nt(){let s=0,o=0,h=0;for(let a=0;a<t;a++){let e=Math.sqrt(p[a]*p[a]+S[a]*S[a]+w[a]*w[a])||1;s+=p[a]/e,o+=S[a]/e,h+=w[a]/e}return Math.sqrt(s*s+o*o+h*h)/t}function ft(){let{cell:s,nx:o,ny:h,nz:a,start:e}=z,D=E+I,B=y+I,L=x+I;e.fill(0);for(let l=0;l<t;l++){let O=Math.min(o-1,Math.max(0,Math.floor((g[l]+D)/s))),k=Math.min(h-1,Math.max(0,Math.floor((v[l]+B)/s))),st=Math.min(a-1,Math.max(0,Math.floor((b[l]+L)/s))),H=O+o*(k+h*st);A[l]=H,e[H+1]+=1}for(let l=1;l<e.length;l++)e[l]+=e[l-1];for(let l=t-1;l>=0;l--){let O=A[l],k=e[O+1]-1;e[O+1]=k,W[k]=g[l],P[k]=v[l],ot[k]=b[l],X[k]=p[l],Z[k]=S[l],j[k]=w[l]}for(let l=0;l<e.length-1;l++)e[l]=e[l+1];e[e.length-1]=t}function ut(s,o){let{cell:h,nx:a,ny:e,nz:D,start:B}=z,L=m.radius,l=L*L,O=Math.min(L,Vt)**2,k=g[s],st=v[s],H=b[s],ht=p[s],dt=S[s],mt=w[s],pt=A[s],Yt=pt%a,Lt=Math.floor(pt/a)%e,Xt=Math.floor(pt/(a*e)),Mt=0,bt=0,zt=0,wt=0,At=0,Rt=0,Ft=0,kt=0,Et=0,rt=0;for(let J=0;J<27&&rt<It;J++){let K=3*((o+J)%27),Q=Yt+lt[K],vt=Lt+lt[K+1],xt=Xt+lt[K+2];if(Q<0||vt<0||xt<0||Q>=a||vt>=e||xt>=D)continue;let St=Q+a*(vt+e*xt);for(let U=B[St],jt=B[St+1];U<jt&&rt<It;U++){let et=W[U]-k,at=P[U]-st,ct=ot[U]-H,V=et*et+at*at+ct*ct;V<l&&V>0&&(rt+=1,wt+=X[U],At+=Z[U],Rt+=j[U],Ft+=et,kt+=at,Et+=ct,V<O&&(Mt-=et/V,bt-=at/V,zt-=ct/V))}}if(M[0]=0,M[1]=0,M[2]=0,rt){let{separation:J,alignment:K,cohesion:Q}=m.weights;gt(M,Mt,bt,zt,ht,dt,mt,J*1.5),gt(M,wt,At,Rt,ht,dt,mt,K),gt(M,Ft,kt,Et,ht,dt,mt,Q)}r[s]=M[0]+d(k,E),c[s]=M[1]+d(st,y),_[s]=M[2]+d(H,x)}function d(s,o){let h=o-I;return s>h?-Wt*Math.min(2,(s-h)/I):s<-h?Wt*Math.min(2,(-h-s)/I):0}function q(){z.cell!==Math.max(m.radius,8)&&(z=R(m.radius)),ft();let s=m.steps%27;for(let o=0;o<t;o++)ut(o,(s+o)%27);for(let o=0;o<t;o++){let h=p[o]+r[o],a=S[o]+c[o],e=w[o]+_[o],D=Math.sqrt(h*h+a*a+e*e)||1,B=Math.min(tt,Math.max(yt,D));h=h/D*B,a=a/D*B,e=e/D*B;let L=-e/B,l=h/B,O=(r[o]*L+_[o]*l)/$;N[o]+=(Math.max(-1.1,Math.min(1.1,O*.9))-N[o])*.12,C[o]=g[o],T[o]=v[o],Y[o]=b[o],p[o]=h,S[o]=a,w[o]=e,g[o]+=h,v[o]+=a,b[o]+=e}m.polarization=nt(),m.steps+=1}return F(),m}var G=.01,Gt=1/60,Zt=15,Ht=20,Dt=.15;function Ot(t){let i=Math.cbrt(t*43600/22.4);return[2*i,i,1.4*i]}function Ut(t){return t>=600?3e3:1400}function ao(t){let[i,n,f]=Ot(Ut(t)).map(E=>E*G);return{target:[0,-.15*n,0],points:[[-i,-n,-f],[i,-n,-f],[-i,n,-f],[i,n,-f],[-i,-n,f],[i,-n,f],[-i,n,f],[i,n,f]],margin:.92,azimuth:.55,elevation:.3,minElevation:-.2,sway:.3,period:34}}var Jt=`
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
`,Kt=`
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
`;function Qt(t,i){let{gl:n}=t,f=Ut(t.width),E=Ot(f),y=Pt(f,E),x=new Float32Array(f*8),u=new Float32Array(f),m=new Float32Array(3),g=new Float32Array(3),v=_t(t,24),b=!!(i&&i.running),p=0,S=0,w=Dt,C=null,T=!0,Y=!1;for(let r=0;r<f;r++)u[r]=r*.618034%1;Object.assign(y.weights,i&&i.weights),y.radius=i&&i.radius||y.radius;let[N,W,P]=E.map(r=>r*G);t.floor.height=-W-.9,t.floor.footprint=[0,0,N,P],t.floor.contact=0,t.floor.reach=1,t.floor.pool=N*1.2,t.floor.shadowReach=3,t.bounds.center=[0,-.5,0],t.bounds.radius=Math.hypot(N,W+.9,P)*1.05;function ot(){let r=t.colors.muted,c=it(r,[0,0,0]),_=.18,M=0;for(let A=0;A<8;A++){let z=A&1?N:-N,R=A&2?W:-W,F=A&4?P:-P;v.set(M++,z,R,F,z-Math.sign(z)*N*_,R,F,1.25,c[0],c[1],c[2],.55),v.set(M++,z,R,F,z,R-Math.sign(R)*W*_*2,F,1.25,c[0],c[1],c[2],.55),v.set(M++,z,R,F,z,R,F-Math.sign(F)*P*_*1.4,1.25,c[0],c[1],c[2],.55)}v.count=M}function X(r){let{px:c,py:_,pz:M,qx:A,qy:z,qz:R,vx:F,vy:nt,vz:ft,bank:ut}=y;for(let d=0;d<f;d++){let q=d*8;x[q]=(A[d]+(c[d]-A[d])*r)*G,x[q+1]=(z[d]+(_[d]-z[d])*r)*G,x[q+2]=(R[d]+(M[d]-R[d])*r)*G,x[q+3]=u[d],x[q+4]=F[d],x[q+5]=nt[d],x[q+6]=ft[d],x[q+7]=ut[d]}Y=!1}function Z(){let r=t.dark;if(it(t.colors.blue,m),it(r?t.colors.violet:t.colors.ink,g),!r)for(let c=0;c<3;c++)m[c]*=.7,g[c]=m[c]*.4+g[c]*.4;t.fog=r?.03:0,ot(),T=!0}function j(){t.send({type:"order",value:y.polarization}),w=0}return Z(),X(1),j(),{gpu(){let r=Tt(n,n.ARRAY_BUFFER,x.byteLength,n.DYNAMIC_DRAW);C={buffer:r,mesh:Nt(n,Bt(),{buffer:r,stride:32,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16}]}),program:t.program({vertex:Jt,fragment:Kt,shadow:!0})},v.gpu(),T=!0,Y=!1},theme:Z,message(r){switch(r.type){case"params":Object.assign(y.weights,r.weights),r.radius&&(y.radius=r.radius);break;case"run":b=r.running,p=0;break;case"scatter":y.scatter(),X(1),j(),T=!0;break;default:}},update(r){if(b){for(p=Math.min(2,p+r/Gt),S+=r;p>=1;)p-=1,y.step();X(p),w+=r,w>=Dt&&j(),T=!0}T&&t.shadowsMoved();let c=T;return T=!1,b||c},draw(r){if(!C)return;let c=r==="shadow"?C.program.shadow:C.program.color;Y||(n.bindBuffer(n.ARRAY_BUFFER,C.buffer),n.bufferSubData(n.ARRAY_BUFFER,0,x),Y=!0),n.useProgram(c.program),n.uniform1f(c.uniforms.uScale,(t.width>=600?Zt:Ht)*G),n.uniform1f(c.uniforms.uTime,S),r!=="shadow"&&(n.uniform3fv(c.uniforms.uColor,m),n.uniform3fv(c.uniforms.uTipColor,g),n.uniform1f(c.uniforms.uSheen,t.dark?.35:0),n.uniform1f(c.uniforms.uRoughness,t.dark?.5:.88)),n.disable(n.CULL_FACE),qt(n,C.mesh,f),n.enable(n.CULL_FACE),r!=="shadow"&&v.draw()},resize(){T=!0}}}export{ao as camera,Qt as default};
