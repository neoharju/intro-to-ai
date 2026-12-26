import{a as J,b as xe,d as Ze,e as De,f as He,g as je,h as wt}from"./chunks/chunk-N3WXSPNY.js";import{a as ut,c as ft}from"./chunks/chunk-4L22DROO.js";import{F as pt,a as re,d as _e,e as it,f as ct,g as ze,h as st,n as Le,o as le,p as oe,q as Ge,r as lt,s as dt,t as ht,u as Qe,v as mt,x as we,y as Ce,z as Ee}from"./chunks/chunk-6WURGTSP.js";var Et=3.5,xt=.2,vt=.1,yt=1.18,Tt=3.2;function bt(e,i,M,r,l){let w=e[3]*i+e[7]*M+e[11]*r+e[15];l[0]=(e[0]*i+e[4]*M+e[8]*r+e[12])/w,l[1]=(e[1]*i+e[5]*M+e[9]*r+e[13])/w,l[2]=(e[2]*i+e[6]*M+e[10]*r+e[14])/w}function Ft({target:e=[0,0,0],points:i=[[-1,-1,-1],[1,1,1]],margin:M=.9,azimuth:r=0,elevation:l=.6,minElevation:w=.1,maxElevation:u=1.45,fov:F=.62,sway:n=.14,period:H=24,nearest:b=.42,farthest:x=1.7,roam:E=null}={}){let S=Math.max(...i.map(m=>Math.hypot(m[0]-e[0],m[1]-e[1],m[2]-e[2]))),U={azimuth:r,elevation:l,distance:1},s={azimuth:r,elevation:l,distance:1},a={azimuth:r,elevation:l,distance:1},d=new Map,f=new Float32Array(3),o=Float32Array.from(e),h=Float32Array.from(e),A=Float32Array.from(e),p=Float32Array.of(0,1,0),v=new Float32Array(3),_=new Float32Array(3),B=new Float32Array(3),I=!1,O=Et,k=0,X=0,z=0,L=0,P={width:1,height:1},D={min:.5,max:1.8},g={view:re(),projection:re(),viewProj:re(),inverse:re(),eye:f,center:o,fov:F,near:.1,far:100,subject:null,look:null,first:new Float32Array(3),get azimuth(){return a.azimuth+ee()},get elevation(){return a.elevation},get distance(){return a.distance},setStill(m){I=m},resize:Y,update:Me,input:K,ray:ye,home:ie};function ee(){return n*k*Math.sin(2*Math.PI*X/H)}function de(){let m=Math.cos(U.elevation),C=-m*Math.sin(U.azimuth),y=-Math.sin(U.elevation),R=-m*Math.cos(U.azimuth),c=Math.hypot(R,C)||1,G=-R/c,j=C/c;return{fx:C,fy:y,fz:R,rx:G,rz:j,ux:-y*j,uy:j*C-G*R,uz:y*G}}function ae(m,C,y,R){let c=Math.tan(F/2),G=1/0,j=-1/0,Z=1/0,te=-1/0;for(let V=0;V<i.length;V++){let se=i[V][0]-y[0]+R.fx*m,he=i[V][1]-y[1]+R.fy*m,Fe=i[V][2]-y[2]+R.fz*m,me=se*R.fx+he*R.fy+Fe*R.fz;if(me<=.01)return null;let Ae=(se*R.rx+Fe*R.rz)/(me*c*C),Te=(se*R.ux+he*R.uy+Fe*R.uz)/(me*c);G=Math.min(G,Ae),j=Math.max(j,Ae),Z=Math.min(Z,Te),te=Math.max(te,Te)}return[G,j,Z,te]}function Y(m,C){let y=m/C,R=de(),c=Float32Array.from(e),G=.01,j=S*40;for(let V=0;V<3;V++){G=.01,j=S*40;for(let Ae=0;Ae<40;Ae++){let Te=(G+j)/2,Re=ae(Te,y,c,R);Re&&Math.max(-Re[0],Re[1],-Re[2],Re[3])<=M?j=Te:G=Te}let se=ae(j,y,c,R),he=Math.tan(F/2)*j,Fe=(se[0]+se[1])/2*he*y,me=(se[2]+se[3])/2*he;c[0]+=R.rx*Fe+R.ux*me,c[1]+=R.uy*me,c[2]+=R.rz*Fe+R.uz*me}for(let V=0;V<3;V++)o[V]+=c[V]-h[V],A[V]+=c[V]-h[V],h[V]=c[V];let Z=j,te=Z/U.distance;P={width:m,height:C},U.distance=Z,s.distance*=te,a.distance*=te,D={min:Z*b,max:Z*x},g.first[0]=h[0]-R.fx*Z,g.first[1]=h[1]-R.fy*Z,g.first[2]=h[2]-R.fz*Z,g.near=Math.max(.01,Z-S*3),g.far=Z+S*60}function q(){let m=ee();a.azimuth+=m,s.azimuth+=m,k=0,O=0}function ie(){q(),s.azimuth=U.azimuth,s.elevation=U.elevation,s.distance=U.distance,A.set(h),z=0}function Ne(m,C){s.azimuth-=m/P.width*Math.PI*1.15,s.elevation=le(s.elevation+C/P.height*Math.PI*.6,w,u)}function ce(m,C=null,y=null){let R=s.distance;if(s.distance=le(R*m,D.min,D.max),!!E)if(s.distance<R){let c=C===null?g.subject:ve(C,y),G=C===null?(s.distance-D.min)/(R-D.min):s.distance/R;c&&[E.x,E.y,E.z].forEach(([j,Z],te)=>{A[te]=le(c[te]+(A[te]-c[te])*G,j,Z)})}else{let c=Math.max(0,U.distance-s.distance)/Math.max(1e-6,U.distance-R);for(let G=0;G<3;G++)A[G]=h[G]+(A[G]-h[G])*le(c,0,1)}}function ve(m,C){if(ye(m,C,v,_),g.look&&g.look(v,_,B))return B;if(_[1]>-.02)return null;let y=(E.y[0]-v[1])/_[1];return B[0]=le(v[0]+_[0]*y,...E.x),B[1]=E.y[0],B[2]=le(v[2]+_[2]*y,...E.z),B}function K(m){switch(m.kind){case"down":return q(),z=0,d.set(m.pointerId,{x:m.x,y:m.y,vx:0,t:m.t}),d.size===2&&(L=Pe()),!0;case"move":{let C=d.get(m.pointerId);if(!C)return!1;if(O=0,d.size===1){let y=Math.max(1,m.t-C.t);Ne(m.x-C.x,m.y-C.y),C.vx=(m.x-C.x)/y}if(C.x=m.x,C.y=m.y,C.t=m.t,d.size===2){let y=Pe();if(L>0&&y>0){let[R,c]=d.values();ce(L/y,(R.x+c.x)/2,(R.y+c.y)/2)}L=y}return!0}case"up":{let C=d.get(m.pointerId);return C&&d.size===1&&!I&&m.t-C.t<60&&(z=le(-C.vx*1e3/P.width*Math.PI*1.15,-4,4)),d.delete(m.pointerId),L=0,O=0,!0}case"wheel":return q(),ce(Math.exp(le(m.delta,-400,400)*.0016),m.x,m.y),!0;case"key":return q(),m.key==="ArrowLeft"?s.azimuth+=xt:m.key==="ArrowRight"?s.azimuth-=xt:m.key==="ArrowUp"?s.elevation=le(s.elevation+vt,w,u):m.key==="ArrowDown"?s.elevation=le(s.elevation-vt,w,u):m.key==="+"||m.key==="="?ce(1/yt):m.key==="-"||m.key==="_"?ce(yt):(m.key==="0"||m.key==="Home")&&ie(),!0;default:return!1}}function Pe(){let m=0,C=0,y=!0,R=0;return d.forEach(c=>{y?(m=c.x,C=c.y,y=!1):R=Math.hypot(c.x-m,c.y-C)}),R}function Me(m){let C=d.size>0,y=!1;if(z&&!C){let G=Math.exp(-Tt*m);s.azimuth+=z*(1-G)/Tt,z*=G,Math.abs(z)<.01&&(z=0),y=!0}if(I)a.azimuth=s.azimuth,a.elevation=s.elevation,a.distance=s.distance,o.set(A),k=0;else{let G=C?16:7;a.azimuth=Le(a.azimuth,s.azimuth,G,m),a.elevation=Le(a.elevation,s.elevation,G,m),a.distance=Le(a.distance,s.distance,G,m),y=y||Math.abs(a.azimuth-s.azimuth)>1e-4||Math.abs(a.elevation-s.elevation)>1e-4||Math.abs(a.distance-s.distance)>1e-4*s.distance;for(let j=0;j<3;j++)o[j]=Le(o[j],A[j],G,m),y=y||Math.abs(o[j]-A[j])>1e-4;O+=m,!C&&O>Et&&n>0&&(k=Math.min(1,k+m/2.5),X+=m,y=!0)}let R=a.azimuth+ee(),c=Math.cos(a.elevation);return f[0]=o[0]+a.distance*c*Math.sin(R),f[1]=o[1]+a.distance*Math.sin(a.elevation),f[2]=o[2]+a.distance*c*Math.cos(R),ze(g.view,f,o,p),it(g.projection,F,P.width/P.height,g.near,g.far),_e(g.viewProj,g.projection,g.view),st(g.inverse,g.viewProj),y}function ye(m,C,y,R){let c=2*m/P.width-1,G=1-2*C/P.height;bt(g.inverse,c,G,-1,y),bt(g.inverse,c,G,1,R),R[0]-=y[0],R[1]-=y[1],R[2]-=y[2];let j=Math.hypot(R[0],R[1],R[2])||1;R[0]/=j,R[1]/=j,R[2]/=j}return g}function Ie(e,i){return e.map(([M,r],l)=>{let[w,u]=e[(l+1)%e.length],[F,n]=[r-u,w-M],H=-(F*M+n*r),b=[0,4,8,12].map(E=>F*i[E]+n*i[E+1]+H*i[E+3]),x=Math.hypot(b[0],b[1],b[2])||1;return b.map(E=>E/x)})}function At(e,i,M,r,l){for(let w=0;w<e.length;w++){let u=e[w];if(u[0]*i+u[1]*M+u[2]*r+u[3]<-l)return!1}return!0}function Rt(e){let i=[...e].sort((r,l)=>r[0]-l[0]||r[1]-l[1]),M=r=>{let l=[];return r.forEach(w=>{for(;l.length>1;){let[u,F]=l.slice(-2);if((F[0]-u[0])*(w[1]-u[1])-(F[1]-u[1])*(w[0]-u[0])>0)break;l.pop()}l.push(w)}),l.pop(),l};return[...M(i),...M(i.reverse())]}var Je=2,We=24,$e=.05,Zt=`${J}
uniform vec2 uCorners[${We}];
void main() {
gl_Position = vec4(uCorners[gl_VertexID], 1.0, 1.0);
}
`;function Mt(e){let i=oe(e,Zt,je),M=e.createVertexArray(),r=new Float32Array(We*2),l=re(),w=0,u=null,F={program:i,view:re(),projection:re(),viewProj:re(),eye:0,planes:[],aim:b,begin:S,end:U,release:E};function n(s,a){let{view:d,projection:f,viewProj:o}=F,h=s.view;l[5]=-1,l[13]=2*a,_e(d,h,l),f.set(s.projection);let A=-h[4],p=-h[5],v=-h[6],_=h[4]*a+h[12],B=h[5]*a+h[13],I=h[6]*a+h[14],O=-(A*_+p*B+v*I),k=f,X=(Math.sign(A)+k[8])/k[0],z=(Math.sign(p)+k[9])/k[5],L=(1+k[10])/k[14],P=2/(A*X+p*z-v+O*L);k[2]=A*P,k[6]=p*P,k[10]=v*P+1,k[14]=O*P,_e(o,f,d),F.eye=2*a-s.eye[1]}function H(s,{height:a,area:[d,f,o,h],swell:A,bend:p},v,_){let B=[],[I,O]=[2*p+8/v,2*p+8/_],k=([X,z,L])=>[-1,1].forEach(P=>[-1,1].forEach(D=>B.push([X/L+P*I,z/L+D*O])));return[a-A,a+A].forEach(X=>{let z=[[d,f],[o,f],[o,h],[d,h]].map(([L,P])=>[0,1,3].map(D=>s[D]*L+s[D+4]*X+s[D+8]*P+s[D+12]));z.forEach((L,P)=>{let D=z[(P+1)%4];L[2]>=$e&&k(L),L[2]>=$e!=D[2]>=$e&&k(L.map((g,ee)=>g+(D[ee]-g)*($e-L[2])/(D[2]-L[2])))})}),Rt(B)}function b(s,a,d,f){let o=H(s.viewProj,a,d,f);return w=Math.min(We,o.length),w<3||[0,1].some(h=>o.every(A=>A[h]<-1)||o.every(A=>A[h]>1))?!1:(n(s,a.height),r.set(o.slice(0,We).flat()),F.planes=[[0,1,0,-a.height],...Ie(o,F.viewProj),...Ie([[-1,-1],[1,-1],[1,1],[-1,1]],F.viewProj)],!0)}function x(s,a){let d=Math.max(1,Math.round(s/2)),f=Math.max(1,Math.round(a/2));if(u&&u.width===d&&u.height===f)return u.framebuffer?u:null;E(),e.activeTexture(e.TEXTURE0+Je);let o=we(e,{width:d,height:f,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE}),h=Ce(e,e.DEPTH_COMPONENT24,d,f);return u={texture:o,depth:h,framebuffer:Ee(e,o,h),width:d,height:f},e.bindFramebuffer(e.FRAMEBUFFER,null),u.framebuffer?u:null}function E(){u&&(e.deleteFramebuffer(u.framebuffer),e.deleteTexture(u.texture),e.deleteRenderbuffer(u.depth),u=null)}function S(s,a){return x(s,a)?(e.activeTexture(e.TEXTURE0+Je),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,u.framebuffer),e.viewport(0,0,u.width,u.height),e.clearColor(0,0,0,0),e.depthMask(!0),e.clearDepth(0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.clearDepth(1),e.disable(e.BLEND),e.enable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.depthFunc(e.ALWAYS),e.colorMask(!1,!1,!1,!1),e.useProgram(i.program),e.uniform2fv(i.uniforms.uCorners,r),e.bindVertexArray(M),e.drawArrays(e.TRIANGLE_FAN,0,w),e.colorMask(!0,!0,!0,!0),e.depthFunc(e.LEQUAL),e.enable(e.CULL_FACE),e.cullFace(e.BACK),e.frontFace(e.CW),!0):!1}function U(){e.frontFace(e.CCW),e.disable(e.BLEND),e.depthMask(!0),e.activeTexture(e.TEXTURE0+Je),e.bindTexture(e.TEXTURE_2D,u.texture)}return F}var _t=`
vec3 decode(vec3 c) {
return c / max(1.0 - max(max(c.r, c.g), c.b), 1e-3);
}
`,Jt=`${J}${_t}
uniform sampler2D uSource;
uniform vec2 uTexel;
uniform int uFirst;
in vec2 vUv;
out vec4 outColor;
vec3 tap(vec2 offset) {
vec3 c = texture(uSource, vUv + uTexel * offset).rgb;
return uFirst == 1 ? min(decode(c), vec3(64.0)) : c;
}
float weight(vec3 c) {
return 1.0 / (1.0 + dot(c, vec3(0.2126, 0.7152, 0.0722)));
}
void main() {
vec3 a = tap(vec2(-2.0, 2.0));
vec3 b = tap(vec2(0.0, 2.0));
vec3 c = tap(vec2(2.0, 2.0));
vec3 d = tap(vec2(-2.0, 0.0));
vec3 e = tap(vec2(0.0, 0.0));
vec3 f = tap(vec2(2.0, 0.0));
vec3 g = tap(vec2(-2.0, -2.0));
vec3 h = tap(vec2(0.0, -2.0));
vec3 i = tap(vec2(2.0, -2.0));
vec3 j = tap(vec2(-1.0, 1.0));
vec3 k = tap(vec2(1.0, 1.0));
vec3 l = tap(vec2(-1.0, -1.0));
vec3 m = tap(vec2(1.0, -1.0));
vec3 color;
if (uFirst == 1) {
vec3 g0 = (j + k + l + m) * 0.25;
vec3 g1 = (a + b + d + e) * 0.25;
vec3 g2 = (b + c + e + f) * 0.25;
vec3 g3 = (d + e + g + h) * 0.25;
vec3 g4 = (e + f + h + i) * 0.25;
float w0 = weight(g0) * 0.5;
float w1 = weight(g1) * 0.125;
float w2 = weight(g2) * 0.125;
float w3 = weight(g3) * 0.125;
float w4 = weight(g4) * 0.125;
color = (g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3 + g4 * w4) / (w0 + w1 + w2 + w3 + w4);
} else {
color = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
}
outColor = vec4(color, 1.0);
}
`,er=`${J}
uniform sampler2D uSource;
uniform vec2 uTexel;
in vec2 vUv;
out vec4 outColor;
void main() {
vec2 d = uTexel;
vec3 c = texture(uSource, vUv).rgb * 4.0;
c += (texture(uSource, vUv + vec2(-d.x, 0.0)).rgb + texture(uSource, vUv + vec2(d.x, 0.0)).rgb
+ texture(uSource, vUv + vec2(0.0, -d.y)).rgb + texture(uSource, vUv + vec2(0.0, d.y)).rgb) * 2.0;
c += texture(uSource, vUv + vec2(-d.x, -d.y)).rgb + texture(uSource, vUv + vec2(d.x, -d.y)).rgb
+ texture(uSource, vUv + vec2(-d.x, d.y)).rgb + texture(uSource, vUv + vec2(d.x, d.y)).rgb;
outColor = vec4(c / 16.0, 1.0);
}
`,tr=`${J}${_t}${ut}
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform float uExposure;
uniform float uBloomStrength;
uniform float uVignette;
uniform float uSeed;
uniform bool uScaled;
in vec2 vUv;
out vec4 outColor;
vec3 toSrgb(vec3 c) {
return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

vec3 enlarged() {
vec2 size = vec2(textureSize(uScene, 0));
vec2 p = vUv * size;
vec2 c = floor(p - 0.5) + 0.5;
vec2 f = p - c;
vec2 w0 = f * (f * (1.0 - 0.5 * f) - 0.5);
vec2 w2 = f * (0.5 + f * (2.0 - 1.5 * f));
vec2 w3 = f * f * (0.5 * f - 0.5);
vec2 w1 = 1.0 - w0 - w3;
vec2 a = (c - 1.0) / size;
vec2 b = (c + w2 / w1) / size;
vec2 d = (c + 2.0) / size;
vec3 sum = (texture(uScene, vec2(a.x, a.y)).rgb * w0.x + texture(uScene, vec2(b.x, a.y)).rgb * w1.x + texture(uScene, vec2(d.x, a.y)).rgb * w3.x) * w0.y
+ (texture(uScene, vec2(a.x, b.y)).rgb * w0.x + texture(uScene, b).rgb * w1.x + texture(uScene, vec2(d.x, b.y)).rgb * w3.x) * w1.y
+ (texture(uScene, vec2(a.x, d.y)).rgb * w0.x + texture(uScene, vec2(b.x, d.y)).rgb * w1.x + texture(uScene, d).rgb * w3.x) * w3.y;
return clamp(sum, 0.0, 0.999);
}
void main() {
vec3 color = decode(uScaled ? enlarged() : texture(uScene, vUv).rgb);
if (uBloomStrength > 0.0) {
color = mix(color, texture(uBloom, vUv).rgb, uBloomStrength);
}
vec2 centred = vUv - 0.5;
color *= 1.0 - uVignette * dot(centred, centred) * 2.0;
color = toSrgb(clamp(agx(color * uExposure), 0.0, 1.0));

vec2 p = gl_FragCoord.xy + uSeed;
float n = fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453) + fract(sin(dot(p, vec2(39.3468, 11.135))) * 24634.6345) - 1.0;
outColor = vec4(color + n / 255.0, 1.0);
}
`,rr=6;function St(e,i){let M={down:oe(e,He,Jt,{uSource:0}),up:oe(e,He,er,{uSource:0}),composite:oe(e,He,tr,{uScene:0,uBloom:1})},r=e.createVertexArray(),l=i.floatTargets,w={width:0,height:0},u=null;function F(){Object.values(M).forEach(a=>Ge(e,a))}function n(){u&&(e.deleteFramebuffer(u.msaa),e.deleteFramebuffer(u.resolve),e.deleteRenderbuffer(u.color),e.deleteRenderbuffer(u.depth),e.deleteTexture(u.scene),u.levels.forEach(a=>{e.deleteFramebuffer(a.framebuffer),e.deleteTexture(a.texture)}),u=null)}function H(a,d){let f=[],o=a,h=d;for(let A=0;A<rr&&Math.min(o,h)>24;A++){o=Math.max(1,o>>1),h=Math.max(1,h>>1);let p=we(e,{width:o,height:h,internalFormat:e.R11F_G11F_B10F,format:e.RGB,type:e.HALF_FLOAT}),v=Ee(e,p);if(v||(e.deleteTexture(p),p=we(e,{width:o,height:h,internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}),v=Ee(e,p)),!v){e.deleteTexture(p);break}f.push({texture:p,framebuffer:v,width:o,height:h})}return f}function b(a,d){if(a===w.width&&d===w.height&&u)return!0;n(),w={width:a,height:d},e.activeTexture(e.TEXTURE15);let f=l?e.RGBA16F:e.RGBA8,o=Math.min(4,i.maxSamples),h=Ce(e,f,a,d,o),A=Ce(e,e.DEPTH_COMPONENT24,a,d,o),p=Ee(e,h,A),v=we(e,{width:a,height:d,internalFormat:f,format:e.RGBA,type:l?e.HALF_FLOAT:e.UNSIGNED_BYTE}),_=Ee(e,v);return u={color:h,depth:A,msaa:p,scene:v,resolve:_,levels:l?H(a,d):[]},!p||!_?(n(),!1):!0}function x(a){e.bindFramebuffer(e.FRAMEBUFFER,u.msaa),e.viewport(0,0,w.width,w.height),e.clearColor(a[0],a[1],a[2],0),e.clearDepth(1),e.depthMask(!0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT)}function E(a,d,f,o,h,A){e.bindFramebuffer(e.FRAMEBUFFER,o),e.viewport(0,0,h,A),e.useProgram(a.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,d),e.uniform2f(a.uniforms.uTexel,f[0],f[1]),e.drawArrays(e.TRIANGLES,0,3)}let S=new Float32Array(2);function U(a,d,{exposure:f,bloom:o,vignette:h,seed:A}){let{levels:p}=u;e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.bindFramebuffer(e.READ_FRAMEBUFFER,u.msaa),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.resolve),e.blitFramebuffer(0,0,w.width,w.height,0,0,w.width,w.height,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.bindVertexArray(r);let v=o>0&&p.length>1;if(v){let B=M.down;e.useProgram(B.program);for(let I=0;I<p.length;I++){let O=I===0?u.scene:p[I-1].texture,k=I===0?w:p[I-1];e.useProgram(B.program),e.uniform1i(B.uniforms.uFirst,I===0?1:0),S[0]=1/k.width,S[1]=1/k.height,E(B,O,S,p[I].framebuffer,p[I].width,p[I].height)}e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE);for(let I=p.length-1;I>0;I--)S[0]=1/p[I].width,S[1]=1/p[I].height,E(M.up,p[I].texture,S,p[I-1].framebuffer,p[I-1].width,p[I-1].height);e.disable(e.BLEND)}let _=M.composite;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,a,d),e.useProgram(_.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,u.scene),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,v?p[0].texture:u.scene),e.uniform1f(_.uniforms.uExposure,f),e.uniform1f(_.uniforms.uBloomStrength,v?o/p.length:0),e.uniform1f(_.uniforms.uVignette,h),e.uniform1f(_.uniforms.uSeed,A),e.uniform1i(_.uniforms.uScaled,w.width<a?1:0),e.drawArrays(e.TRIANGLES,0,3)}function s(){n(),Object.values(M).forEach(a=>e.deleteProgram(a.program)),e.deleteVertexArray(r)}return{programs:Object.values(M),finish:F,resize:b,release:n,begin:x,end:U,dispose:s,get size(){return w}}}var or=.075;function Pt(e,i){let M=()=>we(e,{width:i,height:i,internalFormat:e.DEPTH_COMPONENT24,format:e.DEPTH_COMPONENT,type:e.UNSIGNED_INT,filter:e.NEAREST}),r=null,l=null,w=null,u=e.createSampler(),F=e.createSampler(),n=re(),H=re(),b=new Float32Array(3),x=new Float32Array(3),E={size:i,viewProj:re(),penumbra:0,texel:0,ok:!1,make:S,release:U,fit:s,begin:a,bind:d,dispose:f};[[u,e.LINEAR],[F,e.NEAREST]].forEach(([o,h])=>{e.samplerParameteri(o,e.TEXTURE_MIN_FILTER,h),e.samplerParameteri(o,e.TEXTURE_MAG_FILTER,h),e.samplerParameteri(o,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.samplerParameteri(o,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}),e.samplerParameteri(u,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.samplerParameteri(u,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);function S(){return r?!1:(e.activeTexture(e.TEXTURE15),r=M(),l=Ee(e,null,r),e.bindTexture(e.TEXTURE_2D,null),E.ok=!!l,!0)}function U(){[{texture:r,framebuffer:l},w||{}].forEach(o=>{e.deleteFramebuffer(o.framebuffer||null),e.deleteTexture(o.texture||null)}),r=null,l=null,w=null,E.ok=!1}function s(o,h,A){let p=A*.25,v=A*4;b[0]=h[0]+o[0]*A*2,b[1]=h[1]+o[1]*A*2,b[2]=h[2]+o[2]*A*2,x[0]=0,x[1]=Math.abs(o[1])>.99?0:1,x[2]=Math.abs(o[1])>.99?1:0,ze(n,b,h,x),ct(H,-A,A,-A,A,p,v),_e(E.viewProj,H,n),E.texel=2*A/i,E.penumbra=(v-p)*or/E.texel}function a(o=!1,h=!1){o&&!w&&(e.activeTexture(e.TEXTURE15),w={texture:M()},w.framebuffer=Ee(e,null,w.texture),e.bindTexture(e.TEXTURE_2D,null)),e.bindFramebuffer(e.FRAMEBUFFER,o?w.framebuffer:l),e.viewport(0,0,i,i),e.depthMask(!0),h?(e.bindFramebuffer(e.READ_FRAMEBUFFER,w.framebuffer),e.blitFramebuffer(0,0,i,i,0,0,i,i,e.DEPTH_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)):(e.clearDepth(1),e.clear(e.DEPTH_BUFFER_BIT)),e.enable(e.DEPTH_TEST),e.depthFunc(e.LESS),e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(1.6,2.5)}function d(o,h){e.activeTexture(e.TEXTURE0+o),e.bindTexture(e.TEXTURE_2D,r),e.bindSampler(o,u),e.activeTexture(e.TEXTURE0+h),e.bindTexture(e.TEXTURE_2D,r),e.bindSampler(h,F)}function f(){U(),e.deleteSampler(u),e.deleteSampler(F)}return E}var Ut="IntroAI 3D Inter",ne=44,Lt=7,be=512,kt="\u2190\u2191\u2192\u2193",nr=`${Array.from({length:95},(e,i)=>String.fromCharCode(32+i)).join("")}\u2212\xD7\xB7\u2013${kt}`,Be=16,ar=`
layout(location = 3) in vec4 aAnchor;
layout(location = 4) in vec4 aRect;
layout(location = 5) in vec4 aUv;
layout(location = 6) in vec4 aColor;
uniform int uMode;
uniform vec3 uRight;
uniform vec3 uUp;
uniform vec2 uScreen;
out vec2 vUv;
out vec4 vColor;
out vec2 vLocal;
out vec4 vRect;
flat out vec4 vPanel;
void main() {
vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));
vec2 em = mix(aRect.xy, aRect.zw, corner);
vUv = vec2(mix(aUv.x, aUv.z, corner.x), mix(aUv.w, aUv.y, corner.y));
vPanel = aUv;
vColor = aColor;
vLocal = em * aAnchor.w;
vRect = aRect * aAnchor.w;
if (uMode == 0) {
gl_Position = uViewProj * vec4(aAnchor.xyz + (uRight * em.x + uUp * em.y) * aAnchor.w, 1.0);
} else if (uMode == 2) {

gl_Position = vec4((floor(aAnchor.xy + 0.5) + em * aAnchor.w) / uScreen * 2.0 - 1.0, 0.0, 1.0);
} else {
vec4 clip = uViewProj * vec4(aAnchor.xyz, 1.0);

vec2 pixel = floor((clip.xy / clip.w * 0.5 + 0.5) * uScreen + 0.5);
gl_Position = vec4(((pixel + em * aAnchor.w) / uScreen * 2.0 - 1.0) * clip.w, clip.z, clip.w);
}
}
`,Nt=`
uniform sampler2D uAtlas;
uniform vec4 uHalo;
uniform float uHaloWidth;
uniform int uLinear;
in vec2 vUv;
in vec4 vColor;
in vec2 vLocal;
in vec4 vRect;
flat in vec4 vPanel;
vec4 glyph() {

if (vPanel.x < -0.5) {
vec2 extent = (vRect.zw - vRect.xy) * 0.5;
vec2 q = abs(vLocal - (vRect.xy + extent)) - extent + vPanel.y;
float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - vPanel.y;
float fill = clamp(0.5 - d, 0.0, 1.0);
float border = clamp(1.0 - abs(d + 0.75), 0.0, 1.0) * step(0.5, vPanel.z);
return vec4(mix(vColor.rgb, uHalo.rgb, border * 0.85), fill * vColor.a);
}
float v = texture(uAtlas, vUv).r;
float w = max(fwidth(v), 1e-4) * 0.6;
float ink = smoothstep(0.5 - w, 0.5 + w, v);
float halo = smoothstep(0.5 - uHaloWidth - w, 0.5 - uHaloWidth + w, v) * uHalo.a;
return vec4(mix(uHalo.rgb, vColor.rgb, ink), max(ink, halo) * vColor.a);
}
`,ir=`${Nt}${De}
void main() {
vec4 c = glyph();
if (c.a < 0.004) {
discard;
}
writeColor(c.rgb, c.a);
}
`,cr=`${Nt}
layout(location = 0) out vec4 outColor;
void main() {
vec4 c = glyph();
if (c.a < 0.004) {
discard;
}
outColor = c;
}
`,ke=1e20;function Ct(e,i,M,r,l,w,u){for(let n=0;n<r;n++)l[n]=e[i+n*M];w[0]=0,u[0]=-ke,u[1]=ke;let F=0;for(let n=1;n<r;n++){let H=(l[n]+n*n-(l[w[F]]+w[F]*w[F]))/(2*n-2*w[F]);for(;H<=u[F];)F-=1,H=(l[n]+n*n-(l[w[F]]+w[F]*w[F]))/(2*n-2*w[F]);F+=1,w[F]=n,u[F]=H,u[F+1]=ke}F=0;for(let n=0;n<r;n++){for(;u[F+1]<n;)F+=1;e[i+n*M]=(n-w[F])*(n-w[F])+l[w[F]]}}function Dt(e,i,M,r){for(let l=0;l<i;l++)Ct(e,l,i,M,r.f,r.v,r.z);for(let l=0;l<M;l++)Ct(e,l*i,1,i,r.f,r.v,r.z)}function It(e,i){return(typeof OffscreenCanvas=="function"?new OffscreenCanvas(e,i):Object.assign(document.createElement("canvas"),{width:e,height:i})).getContext("2d",{willReadFrequently:!0})}function sr(e,i,M,r,l){let w={"\u2191":0,"\u2192":Math.PI/2,"\u2193":Math.PI,"\u2190":-Math.PI/2}[i];e.save(),e.translate(M,r),e.rotate(w),e.beginPath(),e.moveTo(0,-.36*l),e.lineTo(.27*l,-.07*l),e.lineTo(.085*l,-.07*l),e.lineTo(.085*l,.34*l),e.lineTo(-.085*l,.34*l),e.lineTo(-.085*l,-.07*l),e.lineTo(-.27*l,-.07*l),e.closePath(),e.fill(),e.restore()}async function Ot(e,i=1500){let M="sans-serif";if(e&&typeof FontFace=="function"&&self.fonts)try{let o=new FontFace(Ut,`url(${e})`,{weight:"100 900"});await Promise.race([o.load(),new Promise((h,A)=>setTimeout(A,i))]),self.fonts.add(o),M=`"${Ut}", sans-serif`}catch{}let r=`500 ${ne}px ${M}`,l=It(8,8),w=new Map,u=Lt+1,F=0,n=0,H=0;l.font=r;let b=[...nr].map(o=>{let h=kt.includes(o),A=l.measureText(o===" "?"n":o),p=Math.ceil(h?.3*ne:A.actualBoundingBoxLeft),v=Math.ceil(h?.3*ne:A.actualBoundingBoxRight),_=Math.ceil(h?.62*ne:A.actualBoundingBoxAscent),B=Math.ceil(h?.1*ne:A.actualBoundingBoxDescent),I=h?.72*ne:l.measureText(o).width,O=o===" "?0:p+v+2*u,k=o===" "?0:_+B+2*u;F+O>be&&(F=0,n+=H,H=0);let X={char:o,arrow:h,left:p,right:v,ascent:_,descent:B,advance:I,width:O,height:k,x:F,y:n};return F+=O,H=Math.max(H,k),X}),x=n+H,E=It(be,x);E.font=r,E.fillStyle="#fff",E.textBaseline="alphabetic",b.forEach(o=>{o.width&&(o.arrow?sr(E,o.char,o.x+u+o.left,o.y+u+o.ascent-.26*ne,ne):E.fillText(o.char,o.x+u+o.left,o.y+u+o.ascent))});let S=E.getImageData(0,0,be,x).data,U=new Uint8Array(be*x),s=Math.max(...b.map(o=>Math.max(o.width,o.height))),a=new Float64Array(s*s),d=new Float64Array(s*s),f={f:new Float64Array(s),v:new Uint16Array(s),z:new Float64Array(s+1)};return b.forEach(o=>{let{width:h,height:A}=o;if(w.set(o.char,{advance:o.advance/ne,x0:-(o.left+u)/ne,x1:(o.right+u)/ne,y0:-(o.descent+u)/ne,y1:(o.ascent+u)/ne,u0:o.x/be,v0:o.y/x,u1:(o.x+h)/be,v1:(o.y+A)/x,blank:!h}),!!h){for(let p=0;p<A;p++)for(let v=0;v<h;v++){let _=S[4*((o.y+p)*be+o.x+v)+3]/255,B=p*h+v;a[B]=_===1?0:_===0?ke:Math.max(0,.5-_)**2,d[B]=_===1?ke:_===0?0:Math.max(0,_-.5)**2}Dt(a,h,A,f),Dt(d,h,A,f);for(let p=0;p<A;p++)for(let v=0;v<h;v++){let _=p*h+v,B=Math.sqrt(a[_])-Math.sqrt(d[_]);U[(o.y+p)*be+o.x+v]=Math.round(255*Math.min(1,Math.max(0,.5-B/(2*Lt))))}}}),{width:be,height:x,data:U,glyphs:w}}function gt(e,i){let M=`${J}${xe}${ar}`,r={uAtlas:5},l=new Set,w=null,u=null;function F(){w={world:oe(e,M,`${J}${xe}${ir}`,r),overlay:oe(e,M,`${J}${xe}${cr}`,r)},e.pixelStorei(e.UNPACK_ALIGNMENT,1),u=we(e,{width:i.width,height:i.height,internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,data:i.data}),e.pixelStorei(e.UNPACK_ALIGNMENT,4),l.forEach(b=>b())}function n(b){let x=new Float32Array(b*Be),E=Be*4,S=new Int8Array(24),U=null,s=null,a=0,d=-1;function f(){U=lt(e,e.ARRAY_BUFFER,x.byteLength,e.DYNAMIC_DRAW),s=ht(e,[3,4,5,6].map((p,v)=>({buffer:U,location:p,size:4,stride:E,offset:v*16,divisor:1}))),d=-1}f(),l.add(f);function o(p,v,_,B,I,O,k,X,z){let L=i.glyphs.get(p)||i.glyphs.get("?");if(!L.blank&&a<b){let P=a*Be;x[P]=v,x[P+1]=_,x[P+2]=B,x[P+3]=I,x[P+4]=O+L.x0,x[P+5]=k+L.y0,x[P+6]=O+L.x1,x[P+7]=k+L.y1,x[P+8]=L.u0,x[P+9]=L.v0,x[P+10]=L.u1,x[P+11]=L.v1,x[P+12]=X[0],x[P+13]=X[1],x[P+14]=X[2],x[P+15]=z,a+=1}return L.advance}function h(p){let v=0;for(let _=0;_<p.length;_++){let B=i.glyphs.get(p[_])||i.glyphs.get("?");v+=B.advance}return v}return{get count(){return a},clear(){a=0,d=-1},text(p,v,_,B,I,O,k=.5,X=-.36,z=1){let L=h(p),P=-L*k;for(let D=0;D<p.length;D++)P+=o(p[D],v,_,B,I,P,X,O,z);return L},number(p,v,_,B,I,O,k,X=.5,z=-.36,L=1){let P=10**v,D=Math.round(Math.abs(p)*P);Math.abs(Math.abs(p)*P-Math.floor(Math.abs(p)*P)-.5)<1e-9&&(D=Math.round(Number(Math.abs(p).toFixed(v))*P));let g=0;do S[g]=D%10,D=Math.floor(D/10),g+=1;while(D>0||g<=v);let ee=!1,de=v?i.glyphs.get(".").advance:0;for(let q=0;q<g;q++)ee=ee||S[q]!==0,de+=i.glyphs.get(Bt[S[q]]).advance;let ae=p<0&&ee;ae&&(de+=i.glyphs.get("\u2212").advance);let Y=-de*X;ae&&(Y+=o("\u2212",_,B,I,O,Y,z,k,L));for(let q=g-1;q>=0;q--)Y+=o(Bt[S[q]],_,B,I,O,Y,z,k,L),q===v&&v&&(Y+=o(".",_,B,I,O,Y,z,k,L));return de},panel(p,v,_,B,I,O,k,X,z,L,P=!1){if(a<b){let D=a*Be;x[D]=p,x[D+1]=v,x[D+2]=_,x[D+3]=1,x[D+4]=B,x[D+5]=I,x[D+6]=O,x[D+7]=k,x[D+8]=-1,x[D+9]=X,x[D+10]=P?1:0,x[D+11]=0,x[D+12]=z[0],x[D+13]=z[1],x[D+14]=z[2],x[D+15]=L,a+=1}},width:h,draw({world:p,right:v,up:_,screenWidth:B,screenHeight:I,halo:O,haloWidth:k=.12,pixels:X=!1}){if(!a)return;d!==a&&(dt(e,U,x,a*Be),d=a);let z=p?w.world:w.overlay,L=z.uniforms;e.useProgram(z.program),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,u),e.uniform1i(L.uMode,p?0:X?2:1),p?(e.uniform3f(L.uRight,v[0],v[1],v[2]),e.uniform3f(L.uUp,_[0],_[1],_[2])):e.uniform2f(L.uScreen,B,I),e.uniform4f(L.uHalo,O[0],O[1],O[2],O[3]),e.uniform1f(L.uHaloWidth,k),e.bindVertexArray(s),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,a)},touch(){d=-1},dispose(){l.delete(f),e.deleteBuffer(U),e.deleteVertexArray(s)}}}function H(){e.deleteTexture(u),Object.values(w).forEach(b=>e.deleteProgram(b.program))}return F(),{get programs(){return Object.values(w)},batch:n,restore:F,dispose:H}}var Bt="0123456789";function et(e){let i=String(e.getParameter(e.RENDERER)),M=i.startsWith("WebKit")&&e.getExtension("WEBGL_debug_renderer_info");return M?String(e.getParameter(M.UNMASKED_RENDERER_WEBGL)):i}var zt=e=>/swiftshader|llvmpipe|softpipe|basic render|software/i.test(et(e));var Xe={uShadowMap:6,uShadowDepth:7},Se=4096,fr=9.2,lr=24e5,dr=1e3,hr=[[-1,-1],[1,-1],[1,1],[-1,1]],mr=5e3,pr=3e3,wr=`
layout(location = 0) in vec3 aPosition;
uniform float uSize;
out vec3 vWorld;
void main() {
vWorld = vec3(uFootprint.x + aPosition.x * uSize, uFloor.x, uFootprint.y + aPosition.z * uSize);
gl_Position = uViewProj * vec4(vWorld, 1.0);
}
`,Er=`
in vec3 vWorld;
void main() {
vec2 q = abs(vWorld.xz - uFootprint.xy) - uFootprint.zw;
float outside = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);


float shadow = shared(vec2(outside)).x > uFootprint2.z ? 1.0 : mix(1.0, shadowAt(vWorld, vec3(0.0, 1.0, 0.0)), uShadow.w);
float contact = 1.0 - uFootprint2.x * exp(-max(outside, 0.0) / uFootprint2.y);
vec2 d = vWorld.xz - uFootprint.xy;
float pool = 1.0 + uFloor.z * exp(-dot(d, d) / (uFloor.y * uFloor.y));
writeColor(uBackdrop.rgb * shadow * contact * pool, 1.0);
}
`;function Gt(e,i,M){let r=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!1,failIfMajorPerformanceCaveat:!i.software});if(!r)return null;if(!i.software&&zt(r))return Ke(),null;let l={floatTargets:!1,maxSamples:0,timer:!1},w=null;function u(){w=r.getExtension("EXT_disjoint_timer_query_webgl2"),l.floatTargets=!!r.getExtension("EXT_color_buffer_float"),l.maxSamples=r.getParameter(r.MAX_SAMPLES)||0,l.timer=!!w,r.getExtension("KHR_parallel_shader_compile")}u();let F=i.id,n=new Float32Array(220),H=new Float32Array(3),b=i.debug?{intervals:new Float32Array(Se),cpu:new Float32Array(Se),gpu:new Float32Array(Se),draws:new Float32Array(Se),count:0,gpuCount:0,drawCalls:0}:null,x=[],E=[],S=[],U={exposure:1,bloom:0,vignette:0,seed:0},s=[],a=null,d=null,f=null,o=null,h=null,A=null,p=!1,v=0,_=!1,B=!1,I=!1,O=!1,k=!1,X=0,z=0,L=!1,P=!0,D=!0,g=!0,ee=[],de=!1,ae=0,Y=Math.max(1,i.width),q=Math.max(1,i.height),ie=i.ratio||1,Ne=0,ce=1,ve=1,K=null,Pe=!1,Me=0,ye=0,m=null,C=null,y={id:null,x:0,y:0,t:0,origin:new Float32Array(3),direction:new Float32Array(3)},R=new Set,c={gl:r,caps:l,colors:i.colors,dark:i.dark,still:i.still,studio:null,camera:null,text:null,atlas:null,width:Y,height:q,ratio:ie,renderWidth:1,renderHeight:1,floor:{height:0,footprint:[0,0,1,1],contact:.35,reach:.25,pool:3,shadowReach:2},bounds:{center:[0,0,0],radius:1},lightCount:0,fog:0,reflection:null,reflected:!1,passed:0,mist:null,program:G,link:j,once:t=>S.push(t),mesh:(t,T)=>Qe(r,t,T),send:t=>M({type:"scene",id:F,message:t}),redraw(){P=!0,i.schedule()},shadowsMoved(t=!1){D=!0,g=g||t},sees:(t,T,N,$)=>At(ee,t,T,N,$),drawFloor(){r.depthFunc(r.LESS),ot(),r.depthFunc(r.LEQUAL)},light:Z};function G({vertex:t,fragment:T,samplers:N={},shadow:$=!1}){let Q={...N,...Xe,uAir:wt},W={color:oe(r,`${J}${xe}${t}`,`${J}${c.mist?`#define MIST
`:""}${xe}${Ze}${De}${T}`,Q),shadow:$?oe(r,`${J}#define SHADOW
${xe}${t}`,je,{}):null};return E.push(W.color),W.shadow&&E.push(W.shadow),W}function j(t,T,N={}){let $=oe(r,t,T,N);return E.push($),$}function Z(t,T,N,$,Q,W,ue,fe){let pe=124+t*8;n[pe]=T,n[pe+1]=N,n[pe+2]=$,n[pe+3]=Q,n[pe+4]=W,n[pe+5]=ue,n[pe+6]=fe,n[pe+7]=0}function te(){for(x.length=0,Me=0,ye=0;b&&w&&x.length<4;)x.push(r.createQuery())}function V(){let t=oe(r,`${J}${xe}${wr}`,`${J}${xe}${Ze}${De}${Er}`,Xe),T=r.createBuffer();return r.bindBuffer(r.UNIFORM_BUFFER,T),r.bufferData(r.UNIFORM_BUFFER,n.byteLength,r.DYNAMIC_DRAW),r.bindBufferBase(r.UNIFORM_BUFFER,0,T),de=!1,E.push(t),{ubo:T,post:St(r,l),shadows:Pt(r,1024),floor:{program:t,mesh:Qe(r,pt())}}}function se(t){t.gpu(),c.reflection&&(d.mirror=Mt(r),E.push(d.mirror.program))}function he(t,T){let N=v;O=!1,setTimeout(()=>{N===v&&!B&&!r.isContextLost()&&i.fail(t,T)},100)}async function Fe(){let t=r.getExtension("KHR_parallel_shader_compile"),T=({program:N})=>!r.getProgramParameter(N,t.COMPLETION_STATUS_KHR);for(;t&&!r.isContextLost()&&(E.some(T)||d.post.programs.some(T));)await new Promise(N=>{setTimeout(N,8)})}function me(){try{for(d.post.finish();E.length;)Ge(r,E.shift())}catch(t){return he("shader",t),!1}return S.splice(0).forEach(t=>t()),!0}function Ae(){e.width=Math.max(1,Math.round(Y*ie)),e.height=Math.max(1,Math.round(q*ie)),c.width=Y,c.height=q,c.ratio=ie,o.resize(Y,q);let t=Math.min(1,Math.sqrt(lr/(Y*q*ie*ie)));ce=Math.max(1,Math.round(Y*ie*t)),ve=Math.max(1,Math.round(q*ie*t)),c.renderWidth=ce,c.renderHeight=ve}function Te(){return d.shadows.make()&&(D=!0,g=!0),c.mist&&c.mist.make(),d.post.resize(ce,ve)?!0:(he("targets"),!1)}function Re(){clearTimeout(z),L||(z=setTimeout(()=>{O&&[d.post,d.shadows,d.mirror,c.mist].forEach(t=>t&&t.release())},pr))}function qe(){clearTimeout(X),_&&L&&(X=setTimeout(()=>i.fail("lost"),mr))}function Ve(){A=c.colors,K=ft(c.colors,c.dark),c.studio=K;let t=Math.max(...K.backdrop);for(let T=0;T<3;T++)H[T]=K.backdrop[T]/(1+t);tt()}function tt(){d&&K&&(d.shadows.fit(K.light.direction,c.bounds.center,c.bounds.radius),D=!0,g=!0)}function Ue(){r.bindBuffer(r.UNIFORM_BUFFER,d.ubo),r.bufferData(r.UNIFORM_BUFFER,n,r.DYNAMIC_DRAW)}function Ht(){let{mirror:t}=d;c.reflected=t.aim(o,c.reflection,ce,ve)&&t.begin(ce,ve),c.reflected&&(n.set(t.view,0),n.set(t.projection,16),n.set(t.viewProj,32),n[65]=t.eye,n[219]=0,Ue(),ee=t.planes,f.draw("reflection"),t.end(),n.set(o.view,0),n.set(o.projection,16),n.set(o.viewProj,32),n[65]=o.eye[1],n[219]=Oe()?1:0,Ue())}function jt(){let{shadows:t}=d;ee=[],r.enable(r.CULL_FACE),r.cullFace(r.BACK),f.settled&&g&&(t.begin(!0),f.settled(),g=!1),t.begin(!1,!!f.settled),f.draw("shadow"),r.disable(r.POLYGON_OFFSET_FILL),D=!1}function rt(t){let{light:T,env:N}=K,$=ce,Q=ve,{floor:W}=c;n.set(o.view,0),n.set(o.projection,16),n.set(o.viewProj,32),n.set(d.shadows.viewProj,48),n[64]=o.eye[0],n[65]=o.eye[1],n[66]=o.eye[2],n[67]=t,n[68]=T.direction[0],n[69]=T.direction[1],n[70]=T.direction[2],n[71]=T.intensity,n[72]=T.color[0],n[73]=T.color[1],n[74]=T.color[2],n[75]=d.shadows.penumbra,n[76]=$,n[77]=Q,n[78]=1/$,n[79]=1/Q,n[80]=1/d.shadows.size,n[81]=.001,n[82]=d.shadows.ok?1:0,n[83]=T.shadow,n.set(N,84),n[156]=K.backdrop[0],n[157]=K.backdrop[1],n[158]=K.backdrop[2],n[159]=c.dark?1:0,n[160]=K.fog[0],n[161]=K.fog[1],n[162]=K.fog[2],n[163]=c.fog,n[164]=W.height,n[165]=W.pool,n[166]=K.pool,n[167]=c.lightCount,n[168]=W.footprint[0],n[169]=W.footprint[1],n[170]=W.footprint[2],n[171]=W.footprint[3],n[172]=W.contact,n[173]=W.reach,n[174]=W.shadowReach,n[175]=0,n[176]=K.exposure,n[177]=c.still?1:0,n[178]=d.shadows.texel*2.5,n[179]=0,n.set(K.sh,180),n[219]=0,Oe()&&c.mist.aim(n,216),Ue()}let Oe=()=>!!(c.mist&&c.mist.ok);function $t(t,T){n.set(t,48),Ue(),T(),n.set(d.shadows.viewProj,48),Ue()}function ot(){let{floor:t}=d;r.useProgram(t.program.program),r.uniform1f(t.program.uniforms.uSize,c.bounds.radius*40),mt(r,t.mesh)}function Wt(){return!w||Me-ye>=x.length?!1:(r.beginQuery(w.TIME_ELAPSED_EXT,x[Me%x.length]),Me+=1,!0)}function Xt(){for(;ye<Me&&r.getQueryParameter(x[ye%x.length],r.QUERY_RESULT_AVAILABLE);){let t=x[ye%x.length],T=r.getParameter(w.GPU_DISJOINT_EXT),N=r.getQueryParameter(t,r.QUERY_RESULT)/1e6;ye+=1,T||(b.gpu[b.gpuCount%Se]=N,b.gpuCount+=1)}}function qt(t){let T=b?performance.now():0,N=ae?t-ae:0,$=ae&&Pe?Math.min(N,dr)/1e3:1/60;Xt(),ae=t,c.passed=$,P=!1;let Q=o.update($);m&&f.hover&&(o.ray(m.x,m.y,m.origin,m.direction),f.hover(m.origin,m.direction)),de||(rt(t/1e3),de=!0);let W=f.update?f.update($,t/1e3):!1;if(E.length&&!me()||!Te()){P=!0;return}let ue=Wt();if(rt(t/1e3),D&&d.shadows.ok&&f.draw&&jt(),d.shadows.bind(Xe.uShadowMap,Xe.uShadowDepth),ee=[],Oe()&&(c.mist.prepare(K.light.direction,$t),c.mist.draw()),c.reflection&&f.draw&&Ht(),d.post.begin(H),r.enable(r.DEPTH_TEST),r.depthFunc(r.LEQUAL),r.enable(r.CULL_FACE),r.cullFace(r.BACK),r.disable(r.BLEND),!Oe()&&!f.drawsFloor&&ot(),ee=Ie(hr,o.viewProj),f.draw("color"),r.disable(r.BLEND),r.depthMask(!0),U.exposure=K.exposure,U.bloom=c.dark?.085:.035,U.vignette=c.dark?.32:.04,U.seed=t%997/997*61,d.post.end(e.width,e.height,U),f.overlay&&(r.enable(r.BLEND),r.blendFunc(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA),f.overlay(e.width,e.height),r.disable(r.BLEND)),ue&&r.endQuery(w.TIME_ELAPSED_EXT),P=P||Q||W,Pe=P,b){let fe=b.count%Se;b.intervals[fe]=N,b.cpu[fe]=performance.now()-T,b.draws[fe]=b.drawCalls,b.drawCalls=0,b.count+=1}k||(k=!0,M({type:"ready",id:F}))}if(b){let{drawArrays:t,drawElements:T,drawArraysInstanced:N,drawElementsInstanced:$}=r;r.drawArrays=(Q,W,ue)=>{b.drawCalls+=1,t.call(r,Q,W,ue)},r.drawElements=(Q,W,ue,fe)=>{b.drawCalls+=1,T.call(r,Q,W,ue,fe)},r.drawArraysInstanced=(Q,W,ue,fe)=>{b.drawCalls+=1,N.call(r,Q,W,ue,fe)},r.drawElementsInstanced=(Q,W,ue,fe,pe)=>{b.drawCalls+=1,$.call(r,Q,W,ue,fe,pe)}}function Ye(t,T){return t.length?t[Math.min(t.length-1,Math.floor(T*t.length))]:0}function ge(t,T){let N=Array.from(t.subarray(0,Math.min(T,Se))).filter($=>$>0).sort(($,Q)=>$-Q);return{frames:N.length,median:Ye(N,.5),p95:Ye(N,.95),p99:Ye(N,.99),max:N.length?N[N.length-1]:0,over16:N.filter($=>$>17.5).length,over33:N.filter($=>$>34).length}}function Vt(){return{id:F,renderer:et(r),canvas:[e.width,e.height],render:[ce,ve],interval:ge(b.intervals,b.count),cpu:ge(b.cpu,b.count),gpu:ge(b.gpu,b.gpuCount),draws:ge(b.draws,b.count).median,caps:l,state:{started:I,visible:L,dirty:P,lost:_,ready:k}}}function nt(){o.setStill(c.still),f.motion&&p!==c.still&&f.motion(),p=c.still}function Yt(){Ae(),!(!me()||!Te())&&(A!==c.colors&&(Ve(),f.theme()),f.resize&&f.resize(Y,q),nt(),tt(),ae=0,I=!0,O=!0,Re(),c.redraw())}async function at(){let t=v+=1;try{if(d=d||V(),f)h.restore(),E.push(...h.programs),se(f);else{let{module:T,glyphs:N,init:$,loaded:Q}=a;h=gt(r,N),E.push(...h.programs),o=Ft(typeof T.camera=="function"?T.camera(Y):T.camera),o.setStill(c.still),Object.assign(c,{camera:o,text:h,atlas:N}),Ve(),p=c.still;let W=T.default(c,$,Q);se(W),f=W}s.splice(0).forEach(T=>f.message(T)),await Fe(),t===v&&!B&&!r.isContextLost()&&Yt()}catch(T){r.isContextLost()||he("error",T)}}e.addEventListener("webglcontextlost",t=>{B||(t.preventDefault(),_=!0,O=!1,k=!1,E.length=0,S.length=0,M({type:"lost",id:F}),qe())}),e.addEventListener("webglcontextrestored",()=>{if(B){Ke();return}_=!1,qe(),u(),te(),d=null,a&&at()});function Ke(){let t=r.getExtension("WEBGL_lose_context");t&&t.loseContext()}try{r.isContextLost()||(te(),d=V())}catch(t){if(!r.isContextLost())throw t}return{async start(t,T,N,$){a={module:t,glyphs:T,init:N,loaded:$},r.isContextLost()||await at()},wants(){return O&&L&&P&&Y>0},due(t){return t-Ne>=fr},frame(t){Ne=t;try{qt(t)}catch(T){r.isContextLost()||he("error",T)}},state(){return f&&f.state?f.state():null},receive(t){switch(t.type){case"resize":Y=Math.max(1,t.width),q=Math.max(1,t.height),ie=t.ratio||1,I&&(Ae(),f.resize&&f.resize(Y,q),c.redraw());break;case"visible":L=t.visible,ae=0,Re(),qe(),L&&c.redraw();break;case"theme":c.colors=t.colors,c.dark=t.dark,I&&(Ve(),f.theme(),c.redraw());break;case"motion":c.still=t.still,I&&(nt(),c.redraw());break;case"input":I&&Qt(t);break;case"scene":f?(f.message(t.message),c.redraw()):s.push(t.message);break;case"debug":if(t.action==="report"&&b)M({type:"debug",id:F,report:Vt()});else if(t.action==="reset"&&b)b.count=0,b.gpuCount=0;else if(t.action==="lose"){let T=r.getExtension("WEBGL_lose_context");T&&(T.loseContext(),setTimeout(()=>T.restoreContext(),t.after||500))}break;default:}},dispose(){B=!0,O=!1,clearTimeout(X),clearTimeout(z),f&&f.dispose&&f.dispose(),Ke()}};function Kt(t){return t.kind==="down"?y.id!==null?(f.release(!0),o.input({kind:"down",pointerId:y.id,x:y.x,y:y.y,t:y.t}),R.add(y.id),y.id=null,!1):R.size||(o.ray(t.x,t.y,y.origin,y.direction),!f.press(y.origin,y.direction,t.pointer))?!1:(y.id=t.pointerId,y.x=t.x,y.y=t.y,y.t=t.t,!0):y.id===null||t.pointerId!==y.id?!1:(t.kind==="move"?(y.x=t.x,y.y=t.y,y.t=t.t,o.ray(t.x,t.y,y.origin,y.direction),f.drag(y.origin,y.direction)):(t.kind==="up"||t.kind==="cancel")&&(y.id=null,f.release(t.kind==="cancel")),!0)}function Qt(t){if(f.press){if(Kt(t)){c.redraw();return}t.kind==="down"?R.add(t.pointerId):(t.kind==="up"||t.kind==="cancel")&&R.delete(t.pointerId)}if(t.kind==="down"?C={x:t.x,y:t.y,t:t.t,moved:!1}:t.kind==="move"&&C&&(C.moved=C.moved||Math.hypot(t.x-C.x,t.y-C.y)>6),t.kind==="move"&&!t.buttons&&t.pointer!=="touch"?(m=m||{x:0,y:0,origin:new Float32Array(3),direction:new Float32Array(3)},m.x=t.x,m.y=t.y):t.kind==="leave"&&(m=null,f.hover&&f.hover(null,null)),t.kind==="up"&&C&&!C.moved&&t.t-C.t<500&&f.tap){let T=new Float32Array(3),N=new Float32Array(3);o.ray(t.x,t.y,T,N),f.tap(T,N)}(t.kind==="up"||t.kind==="cancel")&&(C=null),o.input(t.kind==="cancel"?{...t,kind:"up"}:t),c.redraw()}}var xr=new Map(Object.entries({qlearning:()=>import("./chunks/qlearning-DGBTWNQ3.js"),boids:()=>import("./chunks/boids-5NMKQTM2.js"),mlp:()=>import("./chunks/mlp-3RQS7SFP.js"),search:()=>import("./chunks/search-OWHI6W5F.js"),specgaming:()=>import("./chunks/specgaming-JYJ45EXM.js"),logreg:()=>import("./chunks/logreg-ZL4WOXPM.js"),collapse:()=>import("./chunks/collapse-SGNQIEUG.js"),drift:()=>import("./chunks/drift-6GVNCQDC.js"),river:()=>import("./chunks/river-ZQFLDPEG.js")}));function vr(e){let i=new Map,M=[],r=null,l=0,w=typeof requestAnimationFrame=="function"?E=>requestAnimationFrame(E):E=>setTimeout(()=>E(performance.now()),1e3/60);function u(){if(!l){for(let E=0;E<M.length;E++)if(M[E].wants()){l=w(F);return}}}function F(E){l=0;for(let S=0;S<M.length;S++){let U=M[S];if(U.wants()&&U.due(E))try{U.frame(E)}catch(s){H(U.id,"error",s)}}u()}function n(E){let S=i.get(E);return S&&(i.delete(E),M.splice(M.indexOf(S),1)),S}function H(E,S,U){let s=n(E),a=null;if(s){U&&console.warn(`3D figure: ${U.message}`);try{a=s.state()}catch{}try{s.dispose()}catch{}e({type:"fail",id:E,reason:S,state:a})}}async function b({scene:E,font:S},U=!1){let s=xr.get(E);if(typeof s!="function")throw new Error(`there is no scene \u201C${E}\u201D`);return r=r||Ot(S),Promise.all([s().then(async a=>[a,U&&a.load?await a.load():null]),r])}async function x(E){let{id:S}=E,U=null;try{U=Gt(E.canvas,{...E,schedule:u,fail:(s,a)=>H(S,s,a)},e)}catch{U=null}if(!U){e({type:"fail",id:S,reason:"context"});return}U.id=S,i.set(S,U),M.push(U);try{let[[s,a],d]=await b(E,!0);i.get(S)===U&&await U.start(s,d,E.init,a)}catch(s){H(S,"error",s)}}return function(S){if(S.type==="prepare"){b(S).catch(()=>{});return}if(S.type==="create"){x(S);return}if(S.type==="dispose"){let s=n(S.id);s&&s.dispose();return}let U=i.get(S.id);if(U){try{U.receive(S)}catch(s){H(S.id,"error",s)}u()}}}if(typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope){let e=vr(i=>self.postMessage(i));self.onmessage=i=>e(i.data)}export{vr as createRuntime};
