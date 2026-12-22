import{i as io,p as lo,q as ko,r as Po,s as Bo,z as Io}from"./chunk-ILQZQFNM.js";function Lo(r=1){let s=r>>>0,o=()=>{s=s+1831565813>>>0;let t=s;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296};return o.normal=()=>{let t=1-o(),M=o();return Math.sqrt(-2*Math.log(t))*Math.cos(2*Math.PI*M)},o.int=t=>Math.floor(o()*t),o}var oo=2.2,Mo=.9,$=.06,Zo=18,Do=32,D=60,qo=.08,fo=[];for(let r=-1;r<=1;r++)for(let s=-1;s<=1;s++)for(let o=-1;o<=1;o++)fo.push(o,s,r);function wo(r,s,o,t,M,p,h,i){let m=Math.sqrt(s*s+o*o+t*t);if(!m||!i)return;let b=s/m*oo-M,g=o/m*oo-p,w=t/m*oo-h,v=Math.sqrt(b*b+g*g+w*w);v>$&&(b*=$/v,g*=$/v,w*=$/v),r[0]+=i*b,r[1]+=i*g,r[2]+=i*w}function Wo(r,s,o=4){let t=Lo(o),[M,p,h]=s,i=()=>new Float32Array(r),m={count:r,size:s,weights:{separation:1,alignment:1,cohesion:1},radius:50,px:i(),py:i(),pz:i(),vx:i(),vy:i(),vz:i(),qx:i(),qy:i(),qz:i(),bank:i(),polarization:0,steps:0,scatter:N,step:P},{px:b,py:g,pz:w,vx:v,vy:F,vz:R,qx:k,qy:E,qz:I,bank:C}=m,x=i(),q=i(),to=i(),Y=i(),H=i(),X=i(),a=i(),f=i(),L=i(),z=new Float64Array(3),_=new Int32Array(r),A={cell:0,nx:0,ny:0,nz:0,start:null};function T(n){let e=Math.max(n,8),d=Math.max(1,Math.ceil((2*M+2*D)/e)),l=Math.max(1,Math.ceil((2*p+2*D)/e)),c=Math.max(1,Math.ceil((2*h+2*D)/e));return{cell:e,nx:d,ny:l,nz:c,start:new Int32Array(d*l*c+1)}}function N(){for(let n=0;n<r;n++){let e=2*t()-1,d=2*Math.PI*t(),l=Math.sqrt(1-e*e),c=Mo+(oo-Mo)*t();b[n]=k[n]=(2*t()-1)*M,g[n]=E[n]=(2*t()-1)*p,w[n]=I[n]=(2*t()-1)*h,v[n]=l*Math.cos(d)*c,F[n]=e*c*.5,R[n]=l*Math.sin(d)*c,C[n]=0}m.polarization=ro()}function ro(){let n=0,e=0,d=0;for(let l=0;l<r;l++){let c=Math.sqrt(v[l]*v[l]+F[l]*F[l]+R[l]*R[l])||1;n+=v[l]/c,e+=F[l]/c,d+=R[l]/c}return Math.sqrt(n*n+e*e+d*d)/r}function mo(){let{cell:n,nx:e,ny:d,nz:l,start:c}=A,W=M+D,B=p+D,V=h+D;c.fill(0);for(let u=0;u<r;u++){let U=Math.min(e-1,Math.max(0,Math.floor((b[u]+W)/n))),S=Math.min(d-1,Math.max(0,Math.floor((g[u]+B)/n))),eo=Math.min(l-1,Math.max(0,Math.floor((w[u]+V)/n))),Z=U+e*(S+d*eo);_[u]=Z,c[Z+1]+=1}for(let u=1;u<c.length;u++)c[u]+=c[u-1];for(let u=r-1;u>=0;u--){let U=_[u],S=c[U+1]-1;c[U+1]=S,x[S]=b[u],q[S]=g[u],to[S]=w[u],Y[S]=v[u],H[S]=F[u],X[S]=R[u]}for(let u=0;u<c.length-1;u++)c[u]=c[u+1];c[c.length-1]=r}function ho(n,e){let{cell:d,nx:l,ny:c,nz:W,start:B}=A,V=m.radius,u=V*V,U=Math.min(V,Zo)**2,S=b[n],eo=g[n],Z=w[n],vo=v[n],po=F[n],xo=R[n],yo=_[n],Xo=yo%l,jo=Math.floor(yo/l)%c,Go=Math.floor(yo/(l*c)),zo=0,Ao=0,Ro=0,Fo=0,Eo=0,Co=0,_o=0,To=0,No=0,no=0;for(let J=0;J<27&&no<Do;J++){let K=3*((e+J)%27),Q=Xo+fo[K],bo=jo+fo[K+1],go=Go+fo[K+2];if(Q<0||bo<0||go<0||Q>=l||bo>=c||go>=W)continue;let So=Q+l*(bo+c*go);for(let O=B[So],Ho=B[So+1];O<Ho&&no<Do;O++){let ao=x[O]-S,so=q[O]-eo,co=to[O]-Z,j=ao*ao+so*so+co*co;j<u&&j>0&&(no+=1,Fo+=Y[O],Eo+=H[O],Co+=X[O],_o+=ao,To+=so,No+=co,j<U&&(zo-=ao/j,Ao-=so/j,Ro-=co/j))}}if(z[0]=0,z[1]=0,z[2]=0,no){let{separation:J,alignment:K,cohesion:Q}=m.weights;wo(z,zo,Ao,Ro,vo,po,xo,J*1.5),wo(z,Fo,Eo,Co,vo,po,xo,K),wo(z,_o,To,No,vo,po,xo,Q)}a[n]=z[0]+y(S,M),f[n]=z[1]+y(eo,p),L[n]=z[2]+y(Z,h)}function y(n,e){let d=e-D;return n>d?-qo*Math.min(2,(n-d)/D):n<-d?qo*Math.min(2,(-d-n)/D):0}function P(){A.cell!==Math.max(m.radius,8)&&(A=T(m.radius)),mo();let n=m.steps%27;for(let e=0;e<r;e++)ho(e,(n+e)%27);for(let e=0;e<r;e++){let d=v[e]+a[e],l=F[e]+f[e],c=R[e]+L[e],W=Math.sqrt(d*d+l*l+c*c)||1,B=Math.min(oo,Math.max(Mo,W));d=d/W*B,l=l/W*B,c=c/W*B;let V=-c/B,u=d/B,U=(a[e]*V+L[e]*u)/$;C[e]+=(Math.max(-1.1,Math.min(1.1,U*.9))-C[e])*.12,k[e]=b[e],E[e]=g[e],I[e]=w[e],v[e]=d,F[e]=l,R[e]=c,b[e]+=d,g[e]+=l,w[e]+=c}m.polarization=ro(),m.steps+=1}return N(),m}var uo=12,Jo=`
layout(location = 3) in vec4 aFrom;
layout(location = 4) in vec4 aTo;
layout(location = 5) in vec4 aColor;
uniform float uPixel;
out vec4 vColor;

void main() {
  float end = float(gl_VertexID & 1);
  float side = float(gl_VertexID >> 1) * 2.0 - 1.0;
  vec4 a = uViewProj * vec4(aFrom.xyz, 1.0);
  vec4 b = uViewProj * vec4(aTo.xyz, 1.0);
  vec2 direction = normalize((b.xy / b.w - a.xy / a.w) * uViewport.xy + 1e-6);
  vec2 normal = vec2(-direction.y, direction.x);
  vec4 clip = mix(a, b, end);

  clip.xy += normal * side * aFrom.w * uPixel * 2.0 * uViewport.zw * clip.w;
  vColor = aColor;
  gl_Position = clip;
}
`,Ko=`
in vec4 vColor;

void main() {
  writeColor(vColor.rgb, vColor.a);
}
`;function Uo(r,s){let{gl:o}=r,t=new Float32Array(s*uo),M=null,p=!1,h={data:t,count:0,set(i,m,b,g,w,v,F,R,k,E,I,C){let x=i*uo;t[x]=m,t[x+1]=b,t[x+2]=g,t[x+3]=R/2,t[x+4]=w,t[x+5]=v,t[x+6]=F,t[x+7]=0,t[x+8]=k,t[x+9]=E,t[x+10]=I,t[x+11]=C,p=!1},gpu(){let i=lo(o,o.ARRAY_BUFFER,t.byteLength,o.DYNAMIC_DRAW);M={buffer:i,vao:ko(o,[3,4,5].map((m,b)=>({buffer:i,location:m,size:4,stride:uo*4,offset:b*16,divisor:1}))),program:r.program({vertex:Jo,fragment:Ko})},p=!1},draw(){if(!h.count)return;p||(o.bindBuffer(o.ARRAY_BUFFER,M.buffer),o.bufferSubData(o.ARRAY_BUFFER,0,t,0,h.count*uo),p=!0);let i=M.program.color;o.useProgram(i.program),o.uniform1f(i.uniforms.uPixel,r.renderWidth/r.width),o.enable(o.BLEND),o.blendFunc(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA),o.depthMask(!1),o.disable(o.CULL_FACE),o.bindVertexArray(M.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,h.count),o.depthMask(!0),o.enable(o.CULL_FACE),o.disable(o.BLEND)}};return h}var G=.01,Qo=1/60,$o=15,ot=20,Oo=.15;function Vo(r){let s=Math.cbrt(r*43600/22.4);return[2*s,s,1.4*s]}function Yo(r){return r>=600?3e3:1400}function ht(r){let[s,o,t]=Vo(Yo(r)).map(M=>M*G);return{target:[0,-.15*o,0],points:[[-s,-o,-t],[s,-o,-t],[-s,o,-t],[s,o,-t],[-s,-o,t],[s,-o,t],[-s,o,t],[s,o,t]],margin:.92,azimuth:.55,elevation:.3,minElevation:-.2,sway:.3,period:34}}var tt=`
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
`,rt=`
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
`;function et(r,s){let{gl:o}=r,t=Yo(r.width),M=Vo(t),p=Wo(t,M),h=new Float32Array(t*8),i=new Float32Array(t),m=new Float32Array(3),b=new Float32Array(3),g=Uo(r,24),w=!!(s&&s.running),v=0,F=0,R=Oo,k=null,E=!0,I=!1;for(let a=0;a<t;a++)i[a]=a*.618034%1;Object.assign(p.weights,s&&s.weights),p.radius=s&&s.radius||p.radius;let[C,x,q]=M.map(a=>a*G);r.floor.height=-x-.9,r.floor.footprint=[0,0,C,q],r.floor.contact=0,r.floor.reach=1,r.floor.pool=C*1.2,r.floor.shadowReach=3,r.bounds.center=[0,-.5,0],r.bounds.radius=Math.hypot(C,x+.9,q)*1.05;function to(){let a=r.colors.muted,f=io(a,[0,0,0]),L=.18,z=0;for(let _=0;_<8;_++){let A=_&1?C:-C,T=_&2?x:-x,N=_&4?q:-q;g.set(z++,A,T,N,A-Math.sign(A)*C*L,T,N,1.25,f[0],f[1],f[2],.55),g.set(z++,A,T,N,A,T-Math.sign(T)*x*L*2,N,1.25,f[0],f[1],f[2],.55),g.set(z++,A,T,N,A,T,N-Math.sign(N)*q*L*1.4,1.25,f[0],f[1],f[2],.55)}g.count=z}function Y(a){let{px:f,py:L,pz:z,qx:_,qy:A,qz:T,vx:N,vy:ro,vz:mo,bank:ho}=p;for(let y=0;y<t;y++){let P=y*8;h[P]=(_[y]+(f[y]-_[y])*a)*G,h[P+1]=(A[y]+(L[y]-A[y])*a)*G,h[P+2]=(T[y]+(z[y]-T[y])*a)*G,h[P+3]=i[y],h[P+4]=N[y],h[P+5]=ro[y],h[P+6]=mo[y],h[P+7]=ho[y]}I=!1}function H(){let a=r.dark;if(io(r.colors.blue,m),io(a?r.colors.violet:r.colors.ink,b),!a)for(let f=0;f<3;f++)m[f]*=.7,b[f]=m[f]*.4+b[f]*.4;r.fog=a?.03:0,to(),E=!0}function X(){r.send({type:"order",value:p.polarization}),R=0}return H(),Y(1),X(),{gpu(){let a=lo(o,o.ARRAY_BUFFER,h.byteLength,o.DYNAMIC_DRAW);k={buffer:a,mesh:Po(o,Io(),{buffer:a,stride:32,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16}]}),program:r.program({vertex:tt,fragment:rt,shadow:!0})},g.gpu(),E=!0,I=!1},theme:H,message(a){switch(a.type){case"params":Object.assign(p.weights,a.weights),a.radius&&(p.radius=a.radius);break;case"run":w=a.running,v=0;break;case"scatter":p.scatter(),Y(1),X(),E=!0;break;default:}},update(a){if(w){for(v=Math.min(2,v+a/Qo),F+=a;v>=1;)v-=1,p.step();Y(v),R+=a,R>=Oo&&X(),E=!0}E&&r.shadowsMoved();let f=E;return E=!1,w||f},draw(a){if(!k)return;let f=a==="shadow"?k.program.shadow:k.program.color;I||(o.bindBuffer(o.ARRAY_BUFFER,k.buffer),o.bufferSubData(o.ARRAY_BUFFER,0,h),I=!0),o.useProgram(f.program),o.uniform1f(f.uniforms.uScale,(r.width>=600?$o:ot)*G),o.uniform1f(f.uniforms.uTime,F),a!=="shadow"&&(o.uniform3fv(f.uniforms.uColor,m),o.uniform3fv(f.uniforms.uTipColor,b),o.uniform1f(f.uniforms.uSheen,r.dark?.35:0),o.uniform1f(f.uniforms.uRoughness,r.dark?.5:.88)),o.disable(o.CULL_FACE),Bo(o,k.mesh,t),o.enable(o.CULL_FACE),a!=="shadow"&&g.draw()},resize(){E=!0}}}export{ht as camera,et as default};
