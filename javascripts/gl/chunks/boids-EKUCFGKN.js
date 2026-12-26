import{a as Wo}from"./chunk-6D2F7T4W.js";import{a as Io}from"./chunk-MQ6QIYLF.js";import{A as _o,j as io,q as No,s as qo,t as Co}from"./chunk-SMGDX6LF.js";var oo=2.2,Mo=.9,$=.06,Go=18,Bo=32,W=60,Po=.08,lo=[];for(let o=-1;o<=1;o++)for(let i=-1;i<=1;i++)for(let n=-1;n<=1;n++)lo.push(n,i,o);function zo(o,i,n,f,S,y,x,u){let h=Math.sqrt(i*i+n*n+f*f);if(!h||!u)return;let M=i/h*oo-S,p=n/h*oo-y,g=f/h*oo-x,v=Math.sqrt(M*M+p*p+g*g);v>$&&(M*=$/v,p*=$/v,g*=$/v),o[0]+=u*M,o[1]+=u*p,o[2]+=u*g}function Do(o,i,n=4){let f=Io(n),[S,y,x]=i,u=()=>new Float32Array(o),h={count:o,size:i,weights:{separation:1,alignment:1,cohesion:1},radius:50,px:u(),py:u(),pz:u(),vx:u(),vy:u(),vz:u(),qx:u(),qy:u(),qz:u(),bank:u(),polarization:0,steps:0,scatter:F,step:q},{px:M,py:p,pz:g,vx:v,vy:k,vz:w,qx:_,qy:T,qz:Y,bank:N}=h,B=u(),P=u(),to=u(),X=u(),Z=u(),j=u(),s=u(),c=u(),I=u(),z=new Float64Array(3),R=new Int32Array(o),b={cell:0,nx:0,ny:0,nz:0,start:null};function A(r){let t=Math.max(r,8),m=Math.max(1,Math.ceil((2*S+2*W)/t)),a=Math.max(1,Math.ceil((2*y+2*W)/t)),e=Math.max(1,Math.ceil((2*x+2*W)/t));return{cell:t,nx:m,ny:a,nz:e,start:new Int32Array(m*a*e+1)}}function F(){for(let r=0;r<o;r++){let t=2*f()-1,m=2*Math.PI*f(),a=Math.sqrt(1-t*t),e=Mo+(oo-Mo)*f();M[r]=_[r]=(2*f()-1)*S,p[r]=T[r]=(2*f()-1)*y,g[r]=Y[r]=(2*f()-1)*x,v[r]=a*Math.cos(m)*e,k[r]=t*e*.5,w[r]=a*Math.sin(m)*e,N[r]=0}h.polarization=no()}function no(){let r=0,t=0,m=0;for(let a=0;a<o;a++){let e=Math.sqrt(v[a]*v[a]+k[a]*k[a]+w[a]*w[a])||1;r+=v[a]/e,t+=k[a]/e,m+=w[a]/e}return Math.sqrt(r*r+t*t+m*m)/o}function fo(){let{cell:r,nx:t,ny:m,nz:a,start:e}=b,D=S+W,C=y+W,L=x+W;e.fill(0);for(let l=0;l<o;l++){let O=Math.min(t-1,Math.max(0,Math.floor((M[l]+D)/r))),E=Math.min(m-1,Math.max(0,Math.floor((p[l]+C)/r))),ro=Math.min(a-1,Math.max(0,Math.floor((g[l]+L)/r))),H=O+t*(E+m*ro);R[l]=H,e[H+1]+=1}for(let l=1;l<e.length;l++)e[l]+=e[l-1];for(let l=o-1;l>=0;l--){let O=R[l],E=e[O+1]-1;e[O+1]=E,B[E]=M[l],P[E]=p[l],to[E]=g[l],X[E]=v[l],Z[E]=k[l],j[E]=w[l]}for(let l=0;l<e.length-1;l++)e[l]=e[l+1];e[e.length-1]=o}function uo(r,t){let{cell:m,nx:a,ny:e,nz:D,start:C}=b,L=h.radius,l=L*L,O=Math.min(L,Go)**2,E=M[r],ro=p[r],H=g[r],mo=v[r],ho=k[r],vo=w[r],po=R[r],Lo=po%a,Xo=Math.floor(po/a)%e,jo=Math.floor(po/(a*e)),go=0,bo=0,wo=0,Ro=0,Ao=0,Fo=0,Eo=0,So=0,ko=0,so=0;for(let J=0;J<27&&so<Bo;J++){let K=3*((t+J)%27),Q=Lo+lo[K],xo=Xo+lo[K+1],yo=jo+lo[K+2];if(Q<0||xo<0||yo<0||Q>=a||xo>=e||yo>=D)continue;let To=Q+a*(xo+e*yo);for(let U=C[To],Vo=C[To+1];U<Vo&&so<Bo;U++){let eo=B[U]-E,ao=P[U]-ro,co=to[U]-H,V=eo*eo+ao*ao+co*co;V<l&&V>0&&(so+=1,Ro+=X[U],Ao+=Z[U],Fo+=j[U],Eo+=eo,So+=ao,ko+=co,V<O&&(go-=eo/V,bo-=ao/V,wo-=co/V))}}if(z[0]=0,z[1]=0,z[2]=0,so){let{separation:J,alignment:K,cohesion:Q}=h.weights;zo(z,go,bo,wo,mo,ho,vo,J*1.5),zo(z,Ro,Ao,Fo,mo,ho,vo,K),zo(z,Eo,So,ko,mo,ho,vo,Q)}s[r]=z[0]+d(E,S),c[r]=z[1]+d(ro,y),I[r]=z[2]+d(H,x)}function d(r,t){let m=t-W;return r>m?-Po*Math.min(2,(r-m)/W):r<-m?Po*Math.min(2,(-m-r)/W):0}function q(){b.cell!==Math.max(h.radius,8)&&(b=A(h.radius)),fo();let r=h.steps%27;for(let t=0;t<o;t++)uo(t,(r+t)%27);for(let t=0;t<o;t++){let m=v[t]+s[t],a=k[t]+c[t],e=w[t]+I[t],D=Math.sqrt(m*m+a*a+e*e)||1,C=Math.min(oo,Math.max(Mo,D));m=m/D*C,a=a/D*C,e=e/D*C;let L=-e/C,l=m/C,O=(s[t]*L+I[t]*l)/$;N[t]+=(Math.max(-1.1,Math.min(1.1,O*.9))-N[t])*.12,_[t]=M[t],T[t]=p[t],Y[t]=g[t],v[t]=m,k[t]=a,w[t]=e,M[t]+=m,p[t]+=a,g[t]+=e}h.polarization=no(),h.steps+=1}return F(),h}var G=.01,Zo=1/60,Ho=15,Jo=20,Oo=.15;function Uo(o){let i=Math.cbrt(o*43600/22.4);return[2*i,i,1.4*i]}function Yo(o){return o>=600?3e3:1400}function ct(o){let[i,n,f]=Uo(Yo(o)).map(S=>S*G);return{target:[0,-.15*n,0],points:[[-i,-n,-f],[i,-n,-f],[-i,n,-f],[i,n,-f],[-i,-n,f],[i,-n,f],[-i,n,f],[i,n,f]],margin:.92,azimuth:.55,elevation:.3,minElevation:-.2,sway:.3,period:34}}var Ko=`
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
`;function $o(o,i){let{gl:n}=o,f=Yo(o.width),S=Uo(f),y=Do(f,S),x=new Float32Array(f*8),u=new Float32Array(f),h=new Float32Array(3),M=new Float32Array(3),p=Wo(o,24),g=!!(i&&i.running),v=0,k=0,w=Oo,_=null,T=!0,Y=!1;for(let s=0;s<f;s++)u[s]=s*.618034%1;Object.assign(y.weights,i&&i.weights),y.radius=i&&i.radius||y.radius;let[N,B,P]=S.map(s=>s*G);o.floor.height=-B-.9,o.floor.footprint=[0,0,N,P],o.floor.contact=0,o.floor.reach=1,o.floor.pool=N*1.2,o.floor.shadowReach=3,o.bounds.center=[0,-.5,0],o.bounds.radius=Math.hypot(N,B+.9,P)*1.05;function to(){let s=o.colors.muted,c=io(s,[0,0,0]),I=.18,z=0;for(let R=0;R<8;R++){let b=R&1?N:-N,A=R&2?B:-B,F=R&4?P:-P;p.set(z++,b,A,F,b-Math.sign(b)*N*I,A,F,1.25,c[0],c[1],c[2],.55),p.set(z++,b,A,F,b,A-Math.sign(A)*B*I*2,F,1.25,c[0],c[1],c[2],.55),p.set(z++,b,A,F,b,A,F-Math.sign(F)*P*I*1.4,1.25,c[0],c[1],c[2],.55)}p.count=z}function X(s){let{px:c,py:I,pz:z,qx:R,qy:b,qz:A,vx:F,vy:no,vz:fo,bank:uo}=y;for(let d=0;d<f;d++){let q=d*8;x[q]=(R[d]+(c[d]-R[d])*s)*G,x[q+1]=(b[d]+(I[d]-b[d])*s)*G,x[q+2]=(A[d]+(z[d]-A[d])*s)*G,x[q+3]=u[d],x[q+4]=F[d],x[q+5]=no[d],x[q+6]=fo[d],x[q+7]=uo[d]}Y=!1}function Z(){let s=o.dark;if(io(o.colors.blue,h),io(s?o.colors.violet:o.colors.ink,M),!s)for(let c=0;c<3;c++)h[c]*=.7,M[c]=h[c]*.4+M[c]*.4;o.fog=s?.03:0,to(),T=!0}function j(){o.send({type:"order",value:y.polarization}),w=0}return Z(),X(1),j(),{gpu(){let s=No(n,n.ARRAY_BUFFER,x.byteLength,n.DYNAMIC_DRAW);_={buffer:s,mesh:qo(n,_o(),{buffer:s,stride:32,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16}]}),program:o.program({vertex:Ko,fragment:Qo,shadow:!0})},p.gpu(),T=!0,Y=!1},theme:Z,message(s){switch(s.type){case"params":Object.assign(y.weights,s.weights),s.radius&&(y.radius=s.radius);break;case"run":g=s.running,v=0;break;case"scatter":y.scatter(),X(1),j(),T=!0;break;default:}},update(s){if(g){for(v=Math.min(2,v+s/Zo),k+=s;v>=1;)v-=1,y.step();X(v),w+=s,w>=Oo&&j(),T=!0}T&&o.shadowsMoved();let c=T;return T=!1,g||c},draw(s){if(!_)return;let c=s==="shadow"?_.program.shadow:_.program.color;Y||(n.bindBuffer(n.ARRAY_BUFFER,_.buffer),n.bufferSubData(n.ARRAY_BUFFER,0,x),Y=!0),n.useProgram(c.program),n.uniform1f(c.uniforms.uScale,(o.width>=600?Ho:Jo)*G),n.uniform1f(c.uniforms.uTime,k),s!=="shadow"&&(n.uniform3fv(c.uniforms.uColor,h),n.uniform3fv(c.uniforms.uTipColor,M),n.uniform1f(c.uniforms.uSheen,o.dark?.35:0),n.uniform1f(c.uniforms.uRoughness,o.dark?.5:.88)),n.disable(n.CULL_FACE),Co(n,_.mesh,f),n.enable(n.CULL_FACE),s!=="shadow"&&p.draw()},resize(){T=!0}}}export{ct as camera,$o as default};
