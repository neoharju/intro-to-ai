import{a as Wo}from"./chunk-4525ISZB.js";import{a as qo}from"./chunk-MQ6QIYLF.js";import{D as Po,j as io,r as ko,s as Io,u as _o,v as Co}from"./chunk-6WURGTSP.js";var Do=32,q=60,Oo=.08,lo=[];for(let o=-1;o<=1;o++)for(let l=-1;l<=1;l++)for(let r=-1;r<=1;r++)lo.push(r,l,o);function zo(o,l,r,f,S,z,x,u){let p=Math.sqrt(l*l+r*r+f*f);if(!p||!u)return;let y=l/p*2.2-S,v=r/p*2.2-z,g=f/p*2.2-x,d=Math.sqrt(y*y+v*v+g*g);d>.06&&(y*=.06/d,v*=.06/d,g*=.06/d),o[0]+=u*y,o[1]+=u*v,o[2]+=u*g}function Bo(o,l,r=4){let f=qo(r),[S,z,x]=l,u=()=>new Float32Array(o),p={count:o,size:l,weights:{separation:1,alignment:1,cohesion:1},radius:50,px:u(),py:u(),pz:u(),vx:u(),vy:u(),vz:u(),qx:u(),qy:u(),qz:u(),bank:u(),polarization:0,steps:0,scatter:E,step:_},{px:y,py:v,pz:g,vx:d,vy:N,vz:b,qx:P,qy:T,qz:X,bank:I}=p,W=u(),D=u(),to=u(),Y=u(),Z=u(),j=u(),s=u(),c=u(),k=u(),M=new Float64Array(3),A=new Int32Array(o),w={cell:0,nx:0,ny:0,nz:0,start:null};function R(n){let t=Math.max(n,8),m=Math.max(1,Math.ceil((2*S+2*q)/t)),a=Math.max(1,Math.ceil((2*z+2*q)/t)),e=Math.max(1,Math.ceil((2*x+2*q)/t));return{cell:t,nx:m,ny:a,nz:e,start:new Int32Array(m*a*e+1)}}function E(){for(let n=0;n<o;n++){let t=2*f()-1,m=2*Math.PI*f(),a=Math.sqrt(1-t*t),e=.9+(2.2-.9)*f();y[n]=P[n]=(2*f()-1)*S,v[n]=T[n]=(2*f()-1)*z,g[n]=X[n]=(2*f()-1)*x,d[n]=a*Math.cos(m)*e,N[n]=t*e*.5,b[n]=a*Math.sin(m)*e,I[n]=0}p.polarization=no()}function no(){let n=0,t=0,m=0;for(let a=0;a<o;a++){let e=Math.sqrt(d[a]*d[a]+N[a]*N[a]+b[a]*b[a])||1;n+=d[a]/e,t+=N[a]/e,m+=b[a]/e}return Math.sqrt(n*n+t*t+m*m)/o}function fo(){let{cell:n,nx:t,ny:m,nz:a,start:e}=w,O=S+q,C=z+q,L=x+q;e.fill(0);for(let i=0;i<o;i++){let B=Math.min(t-1,Math.max(0,Math.floor((y[i]+O)/n))),F=Math.min(m-1,Math.max(0,Math.floor((v[i]+C)/n))),ro=Math.min(a-1,Math.max(0,Math.floor((g[i]+L)/n))),H=B+t*(F+m*ro);A[i]=H,e[H+1]+=1}for(let i=1;i<e.length;i++)e[i]+=e[i-1];for(let i=o-1;i>=0;i--){let B=A[i],F=e[B+1]-1;e[B+1]=F,W[F]=y[i],D[F]=v[i],to[F]=g[i],Y[F]=d[i],Z[F]=N[i],j[F]=b[i]}for(let i=0;i<e.length-1;i++)e[i]=e[i+1];e[e.length-1]=o}function uo(n,t){let{cell:m,nx:a,ny:e,nz:O,start:C}=w,L=p.radius,i=L*L,B=Math.min(L,18)**2,F=y[n],ro=v[n],H=g[n],mo=d[n],ho=N[n],po=b[n],vo=A[n],Yo=vo%a,jo=Math.floor(vo/a)%e,Vo=Math.floor(vo/(a*e)),go=0,wo=0,bo=0,Ao=0,Ro=0,Eo=0,Fo=0,So=0,No=0,so=0;for(let J=0;J<27&&so<Do;J++){let K=3*((t+J)%27),Q=Yo+lo[K],xo=jo+lo[K+1],yo=Vo+lo[K+2];if(Q<0||xo<0||yo<0||Q>=a||xo>=e||yo>=O)continue;let To=Q+a*(xo+e*yo);for(let U=C[To],Go=C[To+1];U<Go&&so<Do;U++){let eo=W[U]-F,ao=D[U]-ro,co=to[U]-H,V=eo*eo+ao*ao+co*co;V<i&&V>0&&(so+=1,Ao+=Y[U],Ro+=Z[U],Eo+=j[U],Fo+=eo,So+=ao,No+=co,V<B&&(go-=eo/V,wo-=ao/V,bo-=co/V))}}if(M[0]=0,M[1]=0,M[2]=0,so){let{separation:J,alignment:K,cohesion:Q}=p.weights;zo(M,go,wo,bo,mo,ho,po,J*1.5),zo(M,Ao,Ro,Eo,mo,ho,po,K),zo(M,Fo,So,No,mo,ho,po,Q)}s[n]=M[0]+h(F,S),c[n]=M[1]+h(ro,z),k[n]=M[2]+h(H,x)}function h(n,t){let m=t-q;return n>m?-Oo*Math.min(2,(n-m)/q):n<-m?Oo*Math.min(2,(-m-n)/q):0}function _(){w.cell!==Math.max(p.radius,8)&&(w=R(p.radius)),fo();let n=p.steps%27;for(let t=0;t<o;t++)uo(t,(n+t)%27);for(let t=0;t<o;t++){let m=d[t]+s[t],a=N[t]+c[t],e=b[t]+k[t],O=Math.sqrt(m*m+a*a+e*e)||1,C=Math.min(2.2,Math.max(.9,O));m=m/O*C,a=a/O*C,e=e/O*C;let L=-e/C,i=m/C,B=(s[t]*L+k[t]*i)/.06;I[t]+=(Math.max(-1.1,Math.min(1.1,B*.9))-I[t])*.12,P[t]=y[t],T[t]=v[t],X[t]=g[t],d[t]=m,N[t]=a,b[t]=e,y[t]+=m,v[t]+=a,g[t]+=e}p.polarization=no(),p.steps+=1}return E(),p}var G=.01,Ho=1/60,Jo=15,Ko=20,Uo=.15;function Xo(o){let l=Math.cbrt(o*43600/22.4);return[2*l,l,1.4*l]}function Lo(o){return o>=600?3e3:1400}function ft(o){let[l,r,f]=Xo(Lo(o)).map(S=>S*G);return{target:[0,-.15*r,0],points:[[-l,-r,-f],[l,-r,-f],[-l,r,-f],[l,r,-f],[-l,-r,f],[l,-r,f],[-l,r,f],[l,r,f]],margin:.92,azimuth:.55,elevation:.3,minElevation:-.2,sway:.3,period:34}}var Qo=`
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

float cb = cos(aMotion.w);
float sb = sin(aMotion.w);
vec3 r = right * cb - up * sb;
vec3 u = up * cb + right * sb;

float seed = aBody.w;
float burst = smoothstep(-0.2, 0.7, sin(uTime * (0.55 + 0.3 * fract(seed * 13.7)) + seed * 40.0));
float angle = sin(uTime * (11.0 + 5.0 * fract(seed * 7.3)) + seed * 6.2831853) * mix(0.12, 0.85, burst) + 0.08;
float c = cos(angle);
float s = sin(angle);
vec3 p = aPosition;
vec3 n = aNormal;
if (aWing.x > 0.0) {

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
`,$o=`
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

if (!gl_FrontFacing) {
n = -n;
}
float facing = max(dot(n, v), 0.0);
Material m;

m.albedo = mix(uColor * (0.82 + 0.36 * vShade), uTipColor, smoothstep(0.55, 1.0, vTip) * 0.7);
m.roughness = uRoughness;
m.metalness = 0.0;
m.emissive = vec3(0.0);
m.ao = mix(0.75, 1.0, vTip);

vec3 film = 0.5 + 0.5 * cos(6.2831853 * (facing * 1.3 + vec3(0.0, 0.33, 0.67)));
m.albedo = mix(m.albedo, m.albedo * film * 1.6, uSheen);
writeColor(shade(m, vWorld, n, v, shadowAt(vWorld, n)), 1.0);
}
`;function ot(o,l){let{gl:r}=o,f=Lo(o.width),S=Xo(f),z=Bo(f,S),x=new Float32Array(f*8),u=new Float32Array(f),p=new Float32Array(3),y=new Float32Array(3),v=Wo(o,24),g=l.running,d=0,N=0,b=Uo,P=null,T=!0,X=!1;for(let s=0;s<f;s++)u[s]=s*.618034%1;Object.assign(z.weights,l.weights),z.radius=l.radius;let[I,W,D]=S.map(s=>s*G);o.floor.height=-W-.9,o.floor.footprint=[0,0,I,D],o.floor.contact=0,o.floor.reach=1,o.floor.pool=I*1.2,o.floor.shadowReach=3,o.bounds.center=[0,-.5,0],o.bounds.radius=Math.hypot(I,W+.9,D)*1.05;function to(){let s=o.colors.muted,c=io(s,[0,0,0]),k=.18,M=0;for(let A=0;A<8;A++){let w=A&1?I:-I,R=A&2?W:-W,E=A&4?D:-D;v.set(M++,w,R,E,w-Math.sign(w)*I*k,R,E,1.25,c[0],c[1],c[2],.55),v.set(M++,w,R,E,w,R-Math.sign(R)*W*k*2,E,1.25,c[0],c[1],c[2],.55),v.set(M++,w,R,E,w,R,E-Math.sign(E)*D*k*1.4,1.25,c[0],c[1],c[2],.55)}v.count=M}function Y(s){let{px:c,py:k,pz:M,qx:A,qy:w,qz:R,vx:E,vy:no,vz:fo,bank:uo}=z;for(let h=0;h<f;h++){let _=h*8;x[_]=(A[h]+(c[h]-A[h])*s)*G,x[_+1]=(w[h]+(k[h]-w[h])*s)*G,x[_+2]=(R[h]+(M[h]-R[h])*s)*G,x[_+3]=u[h],x[_+4]=E[h],x[_+5]=no[h],x[_+6]=fo[h],x[_+7]=uo[h]}X=!1}function Z(){let s=o.dark;if(io(o.colors.blue,p),io(s?o.colors.violet:o.colors.ink,y),!s)for(let c=0;c<3;c++)p[c]*=.7,y[c]=p[c]*.4+y[c]*.4;o.fog=s?.03:0,to(),T=!0}function j(){o.send({type:"order",value:z.polarization}),b=0}return Z(),Y(1),j(),{drawsFloor:!0,gpu(){let s=ko(r,r.ARRAY_BUFFER,x.byteLength,r.DYNAMIC_DRAW);P={buffer:s,mesh:_o(r,Po(),{buffer:s,stride:32,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16}]}),program:o.program({vertex:Qo,fragment:$o,shadow:!0})},v.gpu(),T=!0,X=!1},theme:Z,message(s){switch(s.type){case"params":Object.assign(z.weights,s.weights),s.radius&&(z.radius=s.radius);break;case"run":g=s.running,d=0;break;case"scatter":z.scatter(),Y(1),j(),T=!0;break;default:}},update(s){if(g){let k=performance.now();d=Math.min(15,d+s/Ho),N+=s;do d>=1&&(d-=1,z.step());while(d>=1&&performance.now()-k<8);d-=Math.floor(d),Y(d),b+=s,b>=Uo&&j(),T=!0}T&&o.shadowsMoved();let c=T;return T=!1,g||c},draw(s){if(!P)return;let c=s==="shadow"?P.program.shadow:P.program.color;X||(Io(r,P.buffer,x),X=!0),r.useProgram(c.program),r.uniform1f(c.uniforms.uScale,(o.width>=600?Jo:Ko)*G),r.uniform1f(c.uniforms.uTime,N),s!=="shadow"&&(r.uniform3fv(c.uniforms.uColor,p),r.uniform3fv(c.uniforms.uTipColor,y),r.uniform1f(c.uniforms.uSheen,o.dark?.35:0),r.uniform1f(c.uniforms.uRoughness,o.dark?.5:.88)),r.disable(r.CULL_FACE),Co(r,P.mesh,f),r.enable(r.CULL_FACE),s!=="shadow"&&(o.drawFloor(),v.draw())},resize(){T=!0}}}export{ft as camera,ot as default};
