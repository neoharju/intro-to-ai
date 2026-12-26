import{a as Wo}from"./chunk-YRRM3SPI.js";import{a as Io}from"./chunk-MQ6QIYLF.js";import{B as _o,j as io,q as No,s as qo,t as Co}from"./chunk-VUQCYYFU.js";var oo=2.2,Mo=.9,$=.06,Go=18,Bo=32,W=60,Po=.08,lo=[];for(let o=-1;o<=1;o++)for(let i=-1;i<=1;i++)for(let n=-1;n<=1;n++)lo.push(n,i,o);function zo(o,i,n,f,S,y,x,u){let p=Math.sqrt(i*i+n*n+f*f);if(!p||!u)return;let M=i/p*oo-S,v=n/p*oo-y,g=f/p*oo-x,d=Math.sqrt(M*M+v*v+g*g);d>$&&(M*=$/d,v*=$/d,g*=$/d),o[0]+=u*M,o[1]+=u*v,o[2]+=u*g}function Do(o,i,n=4){let f=Io(n),[S,y,x]=i,u=()=>new Float32Array(o),p={count:o,size:i,weights:{separation:1,alignment:1,cohesion:1},radius:50,px:u(),py:u(),pz:u(),vx:u(),vy:u(),vz:u(),qx:u(),qy:u(),qz:u(),bank:u(),polarization:0,steps:0,scatter:F,step:C},{px:M,py:v,pz:g,vx:d,vy:k,vz:w,qx:I,qy:T,qz:Y,bank:q}=p,B=u(),P=u(),to=u(),X=u(),Z=u(),j=u(),s=u(),c=u(),N=u(),z=new Float64Array(3),R=new Int32Array(o),b={cell:0,nx:0,ny:0,nz:0,start:null};function A(r){let t=Math.max(r,8),m=Math.max(1,Math.ceil((2*S+2*W)/t)),a=Math.max(1,Math.ceil((2*y+2*W)/t)),e=Math.max(1,Math.ceil((2*x+2*W)/t));return{cell:t,nx:m,ny:a,nz:e,start:new Int32Array(m*a*e+1)}}function F(){for(let r=0;r<o;r++){let t=2*f()-1,m=2*Math.PI*f(),a=Math.sqrt(1-t*t),e=Mo+(oo-Mo)*f();M[r]=I[r]=(2*f()-1)*S,v[r]=T[r]=(2*f()-1)*y,g[r]=Y[r]=(2*f()-1)*x,d[r]=a*Math.cos(m)*e,k[r]=t*e*.5,w[r]=a*Math.sin(m)*e,q[r]=0}p.polarization=no()}function no(){let r=0,t=0,m=0;for(let a=0;a<o;a++){let e=Math.sqrt(d[a]*d[a]+k[a]*k[a]+w[a]*w[a])||1;r+=d[a]/e,t+=k[a]/e,m+=w[a]/e}return Math.sqrt(r*r+t*t+m*m)/o}function fo(){let{cell:r,nx:t,ny:m,nz:a,start:e}=b,D=S+W,_=y+W,L=x+W;e.fill(0);for(let l=0;l<o;l++){let O=Math.min(t-1,Math.max(0,Math.floor((M[l]+D)/r))),E=Math.min(m-1,Math.max(0,Math.floor((v[l]+_)/r))),ro=Math.min(a-1,Math.max(0,Math.floor((g[l]+L)/r))),H=O+t*(E+m*ro);R[l]=H,e[H+1]+=1}for(let l=1;l<e.length;l++)e[l]+=e[l-1];for(let l=o-1;l>=0;l--){let O=R[l],E=e[O+1]-1;e[O+1]=E,B[E]=M[l],P[E]=v[l],to[E]=g[l],X[E]=d[l],Z[E]=k[l],j[E]=w[l]}for(let l=0;l<e.length-1;l++)e[l]=e[l+1];e[e.length-1]=o}function uo(r,t){let{cell:m,nx:a,ny:e,nz:D,start:_}=b,L=p.radius,l=L*L,O=Math.min(L,Go)**2,E=M[r],ro=v[r],H=g[r],mo=d[r],ho=k[r],po=w[r],vo=R[r],Lo=vo%a,Xo=Math.floor(vo/a)%e,jo=Math.floor(vo/(a*e)),go=0,bo=0,wo=0,Ro=0,Ao=0,Fo=0,Eo=0,So=0,ko=0,so=0;for(let J=0;J<27&&so<Bo;J++){let K=3*((t+J)%27),Q=Lo+lo[K],xo=Xo+lo[K+1],yo=jo+lo[K+2];if(Q<0||xo<0||yo<0||Q>=a||xo>=e||yo>=D)continue;let To=Q+a*(xo+e*yo);for(let U=_[To],Vo=_[To+1];U<Vo&&so<Bo;U++){let eo=B[U]-E,ao=P[U]-ro,co=to[U]-H,V=eo*eo+ao*ao+co*co;V<l&&V>0&&(so+=1,Ro+=X[U],Ao+=Z[U],Fo+=j[U],Eo+=eo,So+=ao,ko+=co,V<O&&(go-=eo/V,bo-=ao/V,wo-=co/V))}}if(z[0]=0,z[1]=0,z[2]=0,so){let{separation:J,alignment:K,cohesion:Q}=p.weights;zo(z,go,bo,wo,mo,ho,po,J*1.5),zo(z,Ro,Ao,Fo,mo,ho,po,K),zo(z,Eo,So,ko,mo,ho,po,Q)}s[r]=z[0]+h(E,S),c[r]=z[1]+h(ro,y),N[r]=z[2]+h(H,x)}function h(r,t){let m=t-W;return r>m?-Po*Math.min(2,(r-m)/W):r<-m?Po*Math.min(2,(-m-r)/W):0}function C(){b.cell!==Math.max(p.radius,8)&&(b=A(p.radius)),fo();let r=p.steps%27;for(let t=0;t<o;t++)uo(t,(r+t)%27);for(let t=0;t<o;t++){let m=d[t]+s[t],a=k[t]+c[t],e=w[t]+N[t],D=Math.sqrt(m*m+a*a+e*e)||1,_=Math.min(oo,Math.max(Mo,D));m=m/D*_,a=a/D*_,e=e/D*_;let L=-e/_,l=m/_,O=(s[t]*L+N[t]*l)/$;q[t]+=(Math.max(-1.1,Math.min(1.1,O*.9))-q[t])*.12,I[t]=M[t],T[t]=v[t],Y[t]=g[t],d[t]=m,k[t]=a,w[t]=e,M[t]+=m,v[t]+=a,g[t]+=e}p.polarization=no(),p.steps+=1}return F(),p}var G=.01,Zo=1/60,Ho=15,Jo=20,Oo=.15;function Uo(o){let i=Math.cbrt(o*43600/22.4);return[2*i,i,1.4*i]}function Yo(o){return o>=600?3e3:1400}function ct(o){let[i,n,f]=Uo(Yo(o)).map(S=>S*G);return{target:[0,-.15*n,0],points:[[-i,-n,-f],[i,-n,-f],[-i,n,-f],[i,n,-f],[-i,-n,f],[i,-n,f],[-i,n,f],[i,n,f]],margin:.92,azimuth:.55,elevation:.3,minElevation:-.2,sway:.3,period:34}}var Ko=`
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
`,Qo=`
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
`;function $o(o,i){let{gl:n}=o,f=Yo(o.width),S=Uo(f),y=Do(f,S),x=new Float32Array(f*8),u=new Float32Array(f),p=new Float32Array(3),M=new Float32Array(3),v=Wo(o,24),g=!!(i&&i.running),d=0,k=0,w=Oo,I=null,T=!0,Y=!1;for(let s=0;s<f;s++)u[s]=s*.618034%1;Object.assign(y.weights,i&&i.weights),y.radius=i&&i.radius||y.radius;let[q,B,P]=S.map(s=>s*G);o.floor.height=-B-.9,o.floor.footprint=[0,0,q,P],o.floor.contact=0,o.floor.reach=1,o.floor.pool=q*1.2,o.floor.shadowReach=3,o.bounds.center=[0,-.5,0],o.bounds.radius=Math.hypot(q,B+.9,P)*1.05;function to(){let s=o.colors.muted,c=io(s,[0,0,0]),N=.18,z=0;for(let R=0;R<8;R++){let b=R&1?q:-q,A=R&2?B:-B,F=R&4?P:-P;v.set(z++,b,A,F,b-Math.sign(b)*q*N,A,F,1.25,c[0],c[1],c[2],.55),v.set(z++,b,A,F,b,A-Math.sign(A)*B*N*2,F,1.25,c[0],c[1],c[2],.55),v.set(z++,b,A,F,b,A,F-Math.sign(F)*P*N*1.4,1.25,c[0],c[1],c[2],.55)}v.count=z}function X(s){let{px:c,py:N,pz:z,qx:R,qy:b,qz:A,vx:F,vy:no,vz:fo,bank:uo}=y;for(let h=0;h<f;h++){let C=h*8;x[C]=(R[h]+(c[h]-R[h])*s)*G,x[C+1]=(b[h]+(N[h]-b[h])*s)*G,x[C+2]=(A[h]+(z[h]-A[h])*s)*G,x[C+3]=u[h],x[C+4]=F[h],x[C+5]=no[h],x[C+6]=fo[h],x[C+7]=uo[h]}Y=!1}function Z(){let s=o.dark;if(io(o.colors.blue,p),io(s?o.colors.violet:o.colors.ink,M),!s)for(let c=0;c<3;c++)p[c]*=.7,M[c]=p[c]*.4+M[c]*.4;o.fog=s?.03:0,to(),T=!0}function j(){o.send({type:"order",value:y.polarization}),w=0}return Z(),X(1),j(),{gpu(){let s=No(n,n.ARRAY_BUFFER,x.byteLength,n.DYNAMIC_DRAW);I={buffer:s,mesh:qo(n,_o(),{buffer:s,stride:32,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16}]}),program:o.program({vertex:Ko,fragment:Qo,shadow:!0})},v.gpu(),T=!0,Y=!1},theme:Z,message(s){switch(s.type){case"params":Object.assign(y.weights,s.weights),s.radius&&(y.radius=s.radius);break;case"run":g=s.running,d=0;break;case"scatter":y.scatter(),X(1),j(),T=!0;break;default:}},update(s){if(g){let N=performance.now();d=Math.min(15,d+s/Zo),k+=s;do d>=1&&(d-=1,y.step());while(d>=1&&performance.now()-N<8);d-=Math.floor(d),X(d),w+=s,w>=Oo&&j(),T=!0}T&&o.shadowsMoved();let c=T;return T=!1,g||c},draw(s){if(!I)return;let c=s==="shadow"?I.program.shadow:I.program.color;Y||(n.bindBuffer(n.ARRAY_BUFFER,I.buffer),n.bufferSubData(n.ARRAY_BUFFER,0,x),Y=!0),n.useProgram(c.program),n.uniform1f(c.uniforms.uScale,(o.width>=600?Ho:Jo)*G),n.uniform1f(c.uniforms.uTime,k),s!=="shadow"&&(n.uniform3fv(c.uniforms.uColor,p),n.uniform3fv(c.uniforms.uTipColor,M),n.uniform1f(c.uniforms.uSheen,o.dark?.35:0),n.uniform1f(c.uniforms.uRoughness,o.dark?.5:.88)),n.disable(n.CULL_FACE),Co(n,I.mesh,f),n.enable(n.CULL_FACE),s!=="shadow"&&v.draw()},resize(){T=!0}}}export{ct as camera,$o as default};
