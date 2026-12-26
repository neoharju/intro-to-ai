import{a as ee,b as ye,d as We,e as Le,f as ke,g as ge,h as ot}from"./chunks/chunk-F44TDGKD.js";import{a as Ke,c as Ze}from"./chunks/chunk-SUOMC5EF.js";import{D as rt,a as ie,d as Me,e as Ve,f as Ye,g as Ne,h as Qe,m as Ue,n as de,o as ce,p as Oe,q as Je,r as et,s as $e,t as tt,v as Ee,w as Pe,x as ve}from"./chunks/chunk-VUQCYYFU.js";var nt=3.5,at=.2,it=.1,ct=1.18,st=3.2;function ut(e,f,T,t,l){let d=e[3]*f+e[7]*T+e[11]*t+e[15];l[0]=(e[0]*f+e[4]*T+e[8]*t+e[12])/d,l[1]=(e[1]*f+e[5]*T+e[9]*t+e[13])/d,l[2]=(e[2]*f+e[6]*T+e[10]*t+e[14])/d}function ft({target:e=[0,0,0],points:f=[[-1,-1,-1],[1,1,1]],margin:T=.9,azimuth:t=0,elevation:l=.6,minElevation:d=.1,maxElevation:u=1.45,fov:E=.62,sway:o=.14,period:$=24,nearest:y=.42,farthest:s=1.7,roam:p=null}={}){let P=Math.max(...f.map(m=>Math.hypot(m[0]-e[0],m[1]-e[1],m[2]-e[2]))),F={azimuth:t,elevation:l,distance:1},c={azimuth:t,elevation:l,distance:1},n={azimuth:t,elevation:l,distance:1},i=new Map,v=new Float32Array(3),a=Float32Array.from(e),w=Float32Array.from(e),_=Float32Array.from(e),h=Float32Array.of(0,1,0),x=new Float32Array(3),b=new Float32Array(3),D=new Float32Array(3),L=!1,B=nt,g=0,W=0,C=0,M=0,R={width:1,height:1},I={min:.5,max:1.8},z={view:ie(),projection:ie(),viewProj:ie(),inverse:ie(),eye:v,center:a,fov:E,near:.1,far:100,subject:null,look:null,first:new Float32Array(3),get azimuth(){return n.azimuth+te()},get elevation(){return n.elevation},get distance(){return n.distance},setStill(m){L=m},resize:ue,update:je,input:Se,ray:Ce,home:xe};function te(){return o*g*Math.sin(2*Math.PI*W/$)}function oe(){let m=Math.cos(F.elevation),N=-m*Math.sin(F.azimuth),O=-Math.sin(F.elevation),A=-m*Math.cos(F.azimuth),k=Math.hypot(A,N)||1,H=-A/k,j=N/k;return{fx:N,fy:O,fz:A,rx:H,rz:j,ux:-O*j,uy:j*N-H*A,uz:O*H}}function V(m,N,O,A){let k=Math.tan(E/2),H=1/0,j=-1/0,J=1/0,ae=-1/0;for(let Y=0;Y<f.length;Y++){let he=f[Y][0]-O[0]+A.fx*m,Ae=f[Y][1]-O[1]+A.fy*m,Te=f[Y][2]-O[2]+A.fz*m,Fe=he*A.fx+Ae*A.fy+Te*A.fz;if(Fe<=.01)return null;let Re=(he*A.rx+Te*A.rz)/(Fe*k*N),me=(he*A.ux+Ae*A.uy+Te*A.uz)/(Fe*k);H=Math.min(H,Re),j=Math.max(j,Re),J=Math.min(J,me),ae=Math.max(ae,me)}return[H,j,J,ae]}function ue(m,N){let O=m/N,A=oe(),k=Float32Array.from(e),H=.01,j=P*40;for(let Y=0;Y<3;Y++){H=.01,j=P*40;for(let Re=0;Re<40;Re++){let me=(H+j)/2,pe=V(me,O,k,A);pe&&Math.max(-pe[0],pe[1],-pe[2],pe[3])<=T?j=me:H=me}let he=V(j,O,k,A),Ae=Math.tan(E/2)*j,Te=(he[0]+he[1])/2*Ae*O,Fe=(he[2]+he[3])/2*Ae;k[0]+=A.rx*Te+A.ux*Fe,k[1]+=A.uy*Fe,k[2]+=A.rz*Te+A.uz*Fe}for(let Y=0;Y<3;Y++)a[Y]+=k[Y]-w[Y],_[Y]+=k[Y]-w[Y],w[Y]=k[Y];let J=j,ae=J/F.distance;R={width:m,height:N},F.distance=J,c.distance*=ae,n.distance*=ae,I={min:J*y,max:J*s},z.first[0]=w[0]-A.fx*J,z.first[1]=w[1]-A.fy*J,z.first[2]=w[2]-A.fz*J,z.near=Math.max(.01,J-P*3),z.far=J+P*60}function K(){let m=te();n.azimuth+=m,c.azimuth+=m,g=0,B=0}function xe(){K(),c.azimuth=F.azimuth,c.elevation=F.elevation,c.distance=F.distance,_.set(w),C=0}function ne(m,N){c.azimuth-=m/R.width*Math.PI*1.15,c.elevation=de(c.elevation+N/R.height*Math.PI*.6,d,u)}function re(m,N=null,O=null){let A=c.distance;if(c.distance=de(A*m,I.min,I.max),!!p)if(c.distance<A){let k=N===null?z.subject:X(N,O),H=N===null?(c.distance-I.min)/(A-I.min):c.distance/A;k&&[p.x,p.y,p.z].forEach(([j,J],ae)=>{_[ae]=de(k[ae]+(_[ae]-k[ae])*H,j,J)})}else{let k=Math.max(0,F.distance-c.distance)/Math.max(1e-6,F.distance-A);for(let H=0;H<3;H++)_[H]=w[H]+(_[H]-w[H])*de(k,0,1)}}function X(m,N){if(Ce(m,N,x,b),z.look&&z.look(x,b,D))return D;if(b[1]>-.02)return null;let O=(p.y[0]-x[1])/b[1];return D[0]=de(x[0]+b[0]*O,...p.x),D[1]=p.y[0],D[2]=de(x[2]+b[2]*O,...p.z),D}function Se(m){switch(m.kind){case"down":return K(),C=0,i.set(m.pointerId,{x:m.x,y:m.y,vx:0,t:m.t}),i.size===2&&(M=S()),!0;case"move":{let N=i.get(m.pointerId);if(!N)return!1;if(B=0,i.size===1){let O=Math.max(1,m.t-N.t);ne(m.x-N.x,m.y-N.y),N.vx=(m.x-N.x)/O}if(N.x=m.x,N.y=m.y,N.t=m.t,i.size===2){let O=S();if(M>0&&O>0){let[A,k]=i.values();re(M/O,(A.x+k.x)/2,(A.y+k.y)/2)}M=O}return!0}case"up":{let N=i.get(m.pointerId);return N&&i.size===1&&!L&&m.t-N.t<60&&(C=de(-N.vx*1e3/R.width*Math.PI*1.15,-4,4)),i.delete(m.pointerId),M=0,B=0,!0}case"wheel":return K(),re(Math.exp(de(m.delta,-400,400)*.0016),m.x,m.y),!0;case"key":return K(),m.key==="ArrowLeft"?c.azimuth+=at:m.key==="ArrowRight"?c.azimuth-=at:m.key==="ArrowUp"?c.elevation=de(c.elevation+it,d,u):m.key==="ArrowDown"?c.elevation=de(c.elevation-it,d,u):m.key==="+"||m.key==="="?re(1/ct):m.key==="-"||m.key==="_"?re(ct):(m.key==="0"||m.key==="Home")&&xe(),!0;default:return!1}}function S(){let m=0,N=0,O=!0,A=0;return i.forEach(k=>{O?(m=k.x,N=k.y,O=!1):A=Math.hypot(k.x-m,k.y-N)}),A}function je(m){let N=i.size>0,O=!1;if(C&&!N){let H=Math.exp(-st*m);c.azimuth+=C*(1-H)/st,C*=H,Math.abs(C)<.01&&(C=0),O=!0}if(L)n.azimuth=c.azimuth,n.elevation=c.elevation,n.distance=c.distance,a.set(_),g=0;else{let H=N?16:7;n.azimuth=Ue(n.azimuth,c.azimuth,H,m),n.elevation=Ue(n.elevation,c.elevation,H,m),n.distance=Ue(n.distance,c.distance,H,m),O=O||Math.abs(n.azimuth-c.azimuth)>1e-4||Math.abs(n.elevation-c.elevation)>1e-4||Math.abs(n.distance-c.distance)>1e-4*c.distance;for(let j=0;j<3;j++)a[j]=Ue(a[j],_[j],H,m),O=O||Math.abs(a[j]-_[j])>1e-4;B+=m,!N&&B>nt&&o>0&&(g=Math.min(1,g+m/2.5),W+=m,O=!0)}let A=n.azimuth+te(),k=Math.cos(n.elevation);return v[0]=a[0]+n.distance*k*Math.sin(A),v[1]=a[1]+n.distance*Math.sin(n.elevation),v[2]=a[2]+n.distance*k*Math.cos(A),Ne(z.view,v,a,h),Ve(z.projection,E,R.width/R.height,z.near,z.far),Me(z.viewProj,z.projection,z.view),Qe(z.inverse,z.viewProj),O}function Ce(m,N,O,A){let k=2*m/R.width-1,H=1-2*N/R.height;ut(z.inverse,k,H,-1,O),ut(z.inverse,k,H,1,A),A[0]-=O[0],A[1]-=O[1],A[2]-=O[2];let j=Math.hypot(A[0],A[1],A[2])||1;A[0]/=j,A[1]/=j,A[2]/=j}return z}function Be(e,f){return e.map(([T,t],l)=>{let[d,u]=e[(l+1)%e.length],[E,o]=[t-u,d-T],$=-(E*T+o*t),y=[0,4,8,12].map(p=>E*f[p]+o*f[p+1]+$*f[p+3]),s=Math.hypot(y[0],y[1],y[2])||1;return y.map(p=>p/s)})}function lt(e,f,T,t,l){for(let d=0;d<e.length;d++){let u=e[d];if(u[0]*f+u[1]*T+u[2]*t+u[3]<-l)return!1}return!0}function dt(e){let f=[...e].sort((t,l)=>t[0]-l[0]||t[1]-l[1]),T=t=>{let l=[];return t.forEach(d=>{for(;l.length>1;){let[u,E]=l.slice(-2);if((E[0]-u[0])*(d[1]-u[1])-(E[1]-u[1])*(d[0]-u[0])>0)break;l.pop()}l.push(d)}),l.pop(),l};return[...T(f),...T(f.reverse())]}var Xe=2,Ge=24,He=.05,Bt=`${ee}
uniform vec2 uCorners[${Ge}];
void main() {
gl_Position = vec4(uCorners[gl_VertexID], 1.0, 1.0);
}
`;function ht(e){let f=ce(e,Bt,ge),T=e.createVertexArray(),t=new Float32Array(Ge*2),l=ie(),d=0,u=null,E={program:f,view:ie(),projection:ie(),viewProj:ie(),eye:0,planes:[],aim:y,begin:p,end:P};function o(F,c){let{view:n,projection:i,viewProj:v}=E,a=F.view;l[5]=-1,l[13]=2*c,Me(n,a,l),i.set(F.projection);let w=-a[4],_=-a[5],h=-a[6],x=a[4]*c+a[12],b=a[5]*c+a[13],D=a[6]*c+a[14],L=-(w*x+_*b+h*D),B=i,g=(Math.sign(w)+B[8])/B[0],W=(Math.sign(_)+B[9])/B[5],C=(1+B[10])/B[14],M=2/(w*g+_*W-h+L*C);B[2]=w*M,B[6]=_*M,B[10]=h*M+1,B[14]=L*M,Me(v,i,n),E.eye=2*c-F.eye[1]}function $(F,{height:c,area:[n,i,v,a],swell:w,bend:_},h,x){let b=[],[D,L]=[2*_+8/h,2*_+8/x],B=([g,W,C])=>[-1,1].forEach(M=>[-1,1].forEach(R=>b.push([g/C+M*D,W/C+R*L])));return[c-w,c+w].forEach(g=>{let W=[[n,i],[v,i],[v,a],[n,a]].map(([C,M])=>[0,1,3].map(R=>F[R]*C+F[R+4]*g+F[R+8]*M+F[R+12]));W.forEach((C,M)=>{let R=W[(M+1)%4];C[2]>=He&&B(C),C[2]>=He!=R[2]>=He&&B(C.map((I,z)=>I+(R[z]-I)*(He-C[2])/(R[2]-C[2])))})}),dt(b)}function y(F,c,n,i){let v=$(F.viewProj,c,n,i);return d=Math.min(Ge,v.length),d<3||[0,1].some(a=>v.every(w=>w[a]<-1)||v.every(w=>w[a]>1))?!1:(o(F,c.height),t.set(v.slice(0,Ge).flat()),E.planes=[[0,1,0,-c.height],...Be(v,E.viewProj),...Be([[-1,-1],[1,-1],[1,1],[-1,1]],E.viewProj)],!0)}function s(F,c){let n=Math.max(1,Math.round(F/2)),i=Math.max(1,Math.round(c/2));if(u&&u.width===n&&u.height===i)return u.framebuffer?u:null;u&&(e.deleteFramebuffer(u.framebuffer),e.deleteTexture(u.texture),e.deleteRenderbuffer(u.depth)),e.activeTexture(e.TEXTURE0+Xe);let v=Ee(e,{width:n,height:i,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE}),a=Pe(e,e.DEPTH_COMPONENT24,n,i);return u={texture:v,depth:a,framebuffer:ve(e,v,a),width:n,height:i},e.bindFramebuffer(e.FRAMEBUFFER,null),u.framebuffer?u:null}function p(F,c){return s(F,c)?(e.activeTexture(e.TEXTURE0+Xe),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,u.framebuffer),e.viewport(0,0,u.width,u.height),e.clearColor(0,0,0,0),e.depthMask(!0),e.clearDepth(0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.clearDepth(1),e.disable(e.BLEND),e.enable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.depthFunc(e.ALWAYS),e.colorMask(!1,!1,!1,!1),e.useProgram(f.program),e.uniform2fv(f.uniforms.uCorners,t),e.bindVertexArray(T),e.drawArrays(e.TRIANGLE_FAN,0,d),e.colorMask(!0,!0,!0,!0),e.depthFunc(e.LEQUAL),e.enable(e.CULL_FACE),e.cullFace(e.BACK),e.frontFace(e.CW),!0):!1}function P(){e.frontFace(e.CCW),e.disable(e.BLEND),e.depthMask(!0),e.activeTexture(e.TEXTURE0+Xe),e.bindTexture(e.TEXTURE_2D,u.texture)}return E}var mt=`
vec3 decode(vec3 c) {
return c / max(1.0 - max(max(c.r, c.g), c.b), 1e-3);
}
`,Dt=`${ee}${mt}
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
`,It=`${ee}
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
`,Ct=`${ee}${mt}${Ke}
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
`,Nt=6;function pt(e,f){let T={down:ce(e,ke,Dt,{uSource:0}),up:ce(e,ke,It,{uSource:0}),composite:ce(e,ke,Ct,{uScene:0,uBloom:1})},t=e.createVertexArray(),l=f.floatTargets,d={width:0,height:0},u=null;function E(){Object.values(T).forEach(n=>Oe(e,n))}function o(){u&&(e.deleteFramebuffer(u.msaa),e.deleteFramebuffer(u.resolve),e.deleteRenderbuffer(u.color),e.deleteRenderbuffer(u.depth),e.deleteTexture(u.scene),u.levels.forEach(n=>{e.deleteFramebuffer(n.framebuffer),e.deleteTexture(n.texture)}),u=null)}function $(n,i){let v=[],a=n,w=i;for(let _=0;_<Nt&&Math.min(a,w)>24;_++){a=Math.max(1,a>>1),w=Math.max(1,w>>1);let h=Ee(e,{width:a,height:w,internalFormat:e.R11F_G11F_B10F,format:e.RGB,type:e.HALF_FLOAT}),x=ve(e,h);if(x||(e.deleteTexture(h),h=Ee(e,{width:a,height:w,internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}),x=ve(e,h)),!x){e.deleteTexture(h);break}v.push({texture:h,framebuffer:x,width:a,height:w})}return v}function y(n,i){if(n===d.width&&i===d.height&&u)return!0;o(),d={width:n,height:i};let v=l?e.RGBA16F:e.RGBA8,a=Math.min(4,f.maxSamples),w=Pe(e,v,n,i,a),_=Pe(e,e.DEPTH_COMPONENT24,n,i,a),h=ve(e,w,_),x=Ee(e,{width:n,height:i,internalFormat:v,format:e.RGBA,type:l?e.HALF_FLOAT:e.UNSIGNED_BYTE}),b=ve(e,x);return u={color:w,depth:_,msaa:h,scene:x,resolve:b,levels:l?$(n,i):[]},!!(h&&b)}function s(n){e.bindFramebuffer(e.FRAMEBUFFER,u.msaa),e.viewport(0,0,d.width,d.height),e.clearColor(n[0],n[1],n[2],0),e.clearDepth(1),e.depthMask(!0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT)}function p(n,i,v,a,w,_){e.bindFramebuffer(e.FRAMEBUFFER,a),e.viewport(0,0,w,_),e.useProgram(n.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,i),e.uniform2f(n.uniforms.uTexel,v[0],v[1]),e.drawArrays(e.TRIANGLES,0,3)}let P=new Float32Array(2);function F(n,i,{exposure:v,bloom:a,vignette:w,seed:_}){let{levels:h}=u;e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.bindFramebuffer(e.READ_FRAMEBUFFER,u.msaa),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.resolve),e.blitFramebuffer(0,0,d.width,d.height,0,0,d.width,d.height,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.bindVertexArray(t);let x=a>0&&h.length>1;if(x){let D=T.down;e.useProgram(D.program);for(let L=0;L<h.length;L++){let B=L===0?u.scene:h[L-1].texture,g=L===0?d:h[L-1];e.useProgram(D.program),e.uniform1i(D.uniforms.uFirst,L===0?1:0),P[0]=1/g.width,P[1]=1/g.height,p(D,B,P,h[L].framebuffer,h[L].width,h[L].height)}e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE);for(let L=h.length-1;L>0;L--)P[0]=1/h[L].width,P[1]=1/h[L].height,p(T.up,h[L].texture,P,h[L-1].framebuffer,h[L-1].width,h[L-1].height);e.disable(e.BLEND)}let b=T.composite;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,n,i),e.useProgram(b.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,u.scene),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,x?h[0].texture:u.scene),e.uniform1f(b.uniforms.uExposure,v),e.uniform1f(b.uniforms.uBloomStrength,x?a/h.length:0),e.uniform1f(b.uniforms.uVignette,w),e.uniform1f(b.uniforms.uSeed,_),e.uniform1i(b.uniforms.uScaled,d.width<n?1:0),e.drawArrays(e.TRIANGLES,0,3)}function c(){o(),Object.values(T).forEach(n=>e.deleteProgram(n.program)),e.deleteVertexArray(t)}return{programs:Object.values(T),finish:E,resize:y,begin:s,end:F,dispose:c,get size(){return d}}}var Ot=.075;function wt(e,f){let T=()=>Ee(e,{width:f,height:f,internalFormat:e.DEPTH_COMPONENT24,format:e.DEPTH_COMPONENT,type:e.UNSIGNED_INT,filter:e.NEAREST}),t=T(),l=ve(e,null,t),d=null,u=e.createSampler(),E=e.createSampler(),o=ie(),$=ie(),y=new Float32Array(3),s=new Float32Array(3),p={size:f,viewProj:ie(),penumbra:0,texel:0,ok:!!l,fit:P,begin:F,bind:c,dispose:n};[[u,e.LINEAR],[E,e.NEAREST]].forEach(([i,v])=>{e.samplerParameteri(i,e.TEXTURE_MIN_FILTER,v),e.samplerParameteri(i,e.TEXTURE_MAG_FILTER,v),e.samplerParameteri(i,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.samplerParameteri(i,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}),e.samplerParameteri(u,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.samplerParameteri(u,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);function P(i,v,a){let w=a*.25,_=a*4;y[0]=v[0]+i[0]*a*2,y[1]=v[1]+i[1]*a*2,y[2]=v[2]+i[2]*a*2,s[0]=0,s[1]=Math.abs(i[1])>.99?0:1,s[2]=Math.abs(i[1])>.99?1:0,Ne(o,y,v,s),Ye($,-a,a,-a,a,w,_),Me(p.viewProj,$,o),p.texel=2*a/f,p.penumbra=(_-w)*Ot/p.texel}function F(i=!1,v=!1){i&&!d&&(e.activeTexture(e.TEXTURE15),d={texture:T()},d.framebuffer=ve(e,null,d.texture),e.bindTexture(e.TEXTURE_2D,null)),e.bindFramebuffer(e.FRAMEBUFFER,i?d.framebuffer:l),e.viewport(0,0,f,f),e.depthMask(!0),v?(e.bindFramebuffer(e.READ_FRAMEBUFFER,d.framebuffer),e.blitFramebuffer(0,0,f,f,0,0,f,f,e.DEPTH_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)):(e.clearDepth(1),e.clear(e.DEPTH_BUFFER_BIT)),e.enable(e.DEPTH_TEST),e.depthFunc(e.LESS),e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(1.6,2.5)}function c(i,v){e.activeTexture(e.TEXTURE0+i),e.bindTexture(e.TEXTURE_2D,t),e.bindSampler(i,u),e.activeTexture(e.TEXTURE0+v),e.bindTexture(e.TEXTURE_2D,t),e.bindSampler(v,E)}function n(){[{texture:t,framebuffer:l},d||{}].forEach(i=>{e.deleteFramebuffer(i.framebuffer||null),e.deleteTexture(i.texture||null)}),e.deleteSampler(u),e.deleteSampler(E)}return p}var Et="IntroAI 3D Inter",se=44,vt=7,be=512,Tt="\u2190\u2191\u2192\u2193",kt=`${Array.from({length:95},(e,f)=>String.fromCharCode(32+f)).join("")}\u2212\xD7\xB7\u2013${Tt}`,De=16,gt=`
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
`,At=`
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
`,Ht=`${At}${Le}
void main() {
vec4 c = glyph();
if (c.a < 0.004) {
discard;
}
writeColor(c.rgb, c.a);
}
`,Gt=`${At}
layout(location = 0) out vec4 outColor;
void main() {
vec4 c = glyph();
if (c.a < 0.004) {
discard;
}
outColor = c;
}
`,Ie=1e20;function yt(e,f,T,t,l,d,u){for(let o=0;o<t;o++)l[o]=e[f+o*T];d[0]=0,u[0]=-Ie,u[1]=Ie;let E=0;for(let o=1;o<t;o++){let $=(l[o]+o*o-(l[d[E]]+d[E]*d[E]))/(2*o-2*d[E]);for(;$<=u[E];)E-=1,$=(l[o]+o*o-(l[d[E]]+d[E]*d[E]))/(2*o-2*d[E]);E+=1,d[E]=o,u[E]=$,u[E+1]=Ie}E=0;for(let o=0;o<t;o++){for(;u[E+1]<o;)E+=1;e[f+o*T]=(o-d[E])*(o-d[E])+l[d[E]]}}function xt(e,f,T,t){for(let l=0;l<f;l++)yt(e,l,f,T,t.f,t.v,t.z);for(let l=0;l<T;l++)yt(e,l*f,1,f,t.f,t.v,t.z)}function Ft(e,f){return(typeof OffscreenCanvas=="function"?new OffscreenCanvas(e,f):Object.assign(document.createElement("canvas"),{width:e,height:f})).getContext("2d",{willReadFrequently:!0})}function zt(e,f,T,t,l){let d={"\u2191":0,"\u2192":Math.PI/2,"\u2193":Math.PI,"\u2190":-Math.PI/2}[f];e.save(),e.translate(T,t),e.rotate(d),e.beginPath(),e.moveTo(0,-.36*l),e.lineTo(.27*l,-.07*l),e.lineTo(.085*l,-.07*l),e.lineTo(.085*l,.34*l),e.lineTo(-.085*l,.34*l),e.lineTo(-.085*l,-.07*l),e.lineTo(-.27*l,-.07*l),e.closePath(),e.fill(),e.restore()}async function Rt(e,f=1500){let T="sans-serif";if(e&&typeof FontFace=="function"&&self.fonts)try{let a=new FontFace(Et,`url(${e})`,{weight:"100 900"});await Promise.race([a.load(),new Promise((w,_)=>setTimeout(_,f))]),self.fonts.add(a),T=`"${Et}", sans-serif`}catch{}let t=`500 ${se}px ${T}`,l=Ft(8,8),d=new Map,u=vt+1,E=0,o=0,$=0;l.font=t;let y=[...kt].map(a=>{let w=Tt.includes(a),_=l.measureText(a===" "?"n":a),h=Math.ceil(w?.3*se:_.actualBoundingBoxLeft),x=Math.ceil(w?.3*se:_.actualBoundingBoxRight),b=Math.ceil(w?.62*se:_.actualBoundingBoxAscent),D=Math.ceil(w?.1*se:_.actualBoundingBoxDescent),L=w?.72*se:l.measureText(a).width,B=a===" "?0:h+x+2*u,g=a===" "?0:b+D+2*u;E+B>be&&(E=0,o+=$,$=0);let W={char:a,arrow:w,left:h,right:x,ascent:b,descent:D,advance:L,width:B,height:g,x:E,y:o};return E+=B,$=Math.max($,g),W}),s=o+$,p=Ft(be,s);p.font=t,p.fillStyle="#fff",p.textBaseline="alphabetic",y.forEach(a=>{a.width&&(a.arrow?zt(p,a.char,a.x+u+a.left,a.y+u+a.ascent-.26*se,se):p.fillText(a.char,a.x+u+a.left,a.y+u+a.ascent))});let P=p.getImageData(0,0,be,s).data,F=new Uint8Array(be*s),c=Math.max(...y.map(a=>Math.max(a.width,a.height))),n=new Float64Array(c*c),i=new Float64Array(c*c),v={f:new Float64Array(c),v:new Uint16Array(c),z:new Float64Array(c+1)};return y.forEach(a=>{let{width:w,height:_}=a;if(d.set(a.char,{advance:a.advance/se,x0:-(a.left+u)/se,x1:(a.right+u)/se,y0:-(a.descent+u)/se,y1:(a.ascent+u)/se,u0:a.x/be,v0:a.y/s,u1:(a.x+w)/be,v1:(a.y+_)/s,blank:!w}),!!w){for(let h=0;h<_;h++)for(let x=0;x<w;x++){let b=P[4*((a.y+h)*be+a.x+x)+3]/255,D=h*w+x;n[D]=b===1?0:b===0?Ie:Math.max(0,.5-b)**2,i[D]=b===1?Ie:b===0?0:Math.max(0,b-.5)**2}xt(n,w,_,v),xt(i,w,_,v);for(let h=0;h<_;h++)for(let x=0;x<w;x++){let b=h*w+x,D=Math.sqrt(n[b])-Math.sqrt(i[b]);F[(a.y+h)*be+a.x+x]=Math.round(255*Math.min(1,Math.max(0,.5-D/(2*vt))))}}}),{width:be,height:s,data:F,glyphs:d}}function Mt(e,f){let T=`${ee}${ye}${gt}`,t={uAtlas:5},l=new Set,d=null,u=null;function E(){d={world:ce(e,T,`${ee}${ye}${Ht}`,t),overlay:ce(e,T,`${ee}${ye}${Gt}`,t)},e.pixelStorei(e.UNPACK_ALIGNMENT,1),u=Ee(e,{width:f.width,height:f.height,internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,data:f.data}),e.pixelStorei(e.UNPACK_ALIGNMENT,4),l.forEach(y=>y())}function o(y){let s=new Float32Array(y*De),p=De*4,P=new Int8Array(24),F=null,c=null,n=0,i=-1;function v(){F=Je(e,e.ARRAY_BUFFER,s.byteLength,e.DYNAMIC_DRAW),c=et(e,[3,4,5,6].map((h,x)=>({buffer:F,location:h,size:4,stride:p,offset:x*16,divisor:1}))),i=-1}v(),l.add(v);function a(h,x,b,D,L,B,g,W,C){let M=f.glyphs.get(h)||f.glyphs.get("?");if(!M.blank&&n<y){let R=n*De;s[R]=x,s[R+1]=b,s[R+2]=D,s[R+3]=L,s[R+4]=B+M.x0,s[R+5]=g+M.y0,s[R+6]=B+M.x1,s[R+7]=g+M.y1,s[R+8]=M.u0,s[R+9]=M.v0,s[R+10]=M.u1,s[R+11]=M.v1,s[R+12]=W[0],s[R+13]=W[1],s[R+14]=W[2],s[R+15]=C,n+=1}return M.advance}function w(h){let x=0;for(let b=0;b<h.length;b++){let D=f.glyphs.get(h[b])||f.glyphs.get("?");x+=D.advance}return x}return{get count(){return n},clear(){n=0,i=-1},text(h,x,b,D,L,B,g=.5,W=-.36,C=1){let M=w(h),R=-M*g;for(let I=0;I<h.length;I++)R+=a(h[I],x,b,D,L,R,W,B,C);return M},number(h,x,b,D,L,B,g,W=.5,C=-.36,M=1){let R=10**x,I=Math.round(Math.abs(h)*R);Math.abs(Math.abs(h)*R-Math.floor(Math.abs(h)*R)-.5)<1e-9&&(I=Math.round(Number(Math.abs(h).toFixed(x))*R));let z=0;do P[z]=I%10,I=Math.floor(I/10),z+=1;while(I>0||z<=x);let te=!1,oe=x?f.glyphs.get(".").advance:0;for(let K=0;K<z;K++)te=te||P[K]!==0,oe+=f.glyphs.get(bt[P[K]]).advance;let V=h<0&&te;V&&(oe+=f.glyphs.get("\u2212").advance);let ue=-oe*W;V&&(ue+=a("\u2212",b,D,L,B,ue,C,g,M));for(let K=z-1;K>=0;K--)ue+=a(bt[P[K]],b,D,L,B,ue,C,g,M),K===x&&x&&(ue+=a(".",b,D,L,B,ue,C,g,M));return oe},panel(h,x,b,D,L,B,g,W,C,M,R=!1){if(n<y){let I=n*De;s[I]=h,s[I+1]=x,s[I+2]=b,s[I+3]=1,s[I+4]=D,s[I+5]=L,s[I+6]=B,s[I+7]=g,s[I+8]=-1,s[I+9]=W,s[I+10]=R?1:0,s[I+11]=0,s[I+12]=C[0],s[I+13]=C[1],s[I+14]=C[2],s[I+15]=M,n+=1}},width:w,draw({world:h,right:x,up:b,screenWidth:D,screenHeight:L,halo:B,haloWidth:g=.12,pixels:W=!1}){if(!n)return;i!==n&&(e.bindBuffer(e.ARRAY_BUFFER,F),e.bufferSubData(e.ARRAY_BUFFER,0,s,0,n*De),i=n);let C=h?d.world:d.overlay,M=C.uniforms;e.useProgram(C.program),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,u),e.uniform1i(M.uMode,h?0:W?2:1),h?(e.uniform3f(M.uRight,x[0],x[1],x[2]),e.uniform3f(M.uUp,b[0],b[1],b[2])):e.uniform2f(M.uScreen,D,L),e.uniform4f(M.uHalo,B[0],B[1],B[2],B[3]),e.uniform1f(M.uHaloWidth,g),e.bindVertexArray(c),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,n)},touch(){i=-1},dispose(){l.delete(v),e.deleteBuffer(F),e.deleteVertexArray(c)}}}function $(){e.deleteTexture(u),Object.values(d).forEach(y=>e.deleteProgram(y.program))}return E(),{get programs(){return Object.values(d)},batch:o,restore:E,dispose:$}}var bt="0123456789";var ze={uShadowMap:6,uShadowDepth:7},_e=4096,$t=9.2,Wt=24e5,Xt=1e3,qt=[[-1,-1],[1,-1],[1,1],[-1,1]],Vt=`
layout(location = 0) in vec3 aPosition;
uniform float uSize;
out vec3 vWorld;
void main() {
vWorld = vec3(uFootprint.x + aPosition.x * uSize, uFloor.x, uFootprint.y + aPosition.z * uSize);
gl_Position = uViewProj * vec4(vWorld, 1.0);
}
`,Yt=`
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
`;function _t(e,f,T){let t=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!1});if(!t)return null;let l={floatTargets:!1,maxSamples:0,timer:!1},d=null;function u(){d=t.getExtension("EXT_disjoint_timer_query_webgl2"),l.floatTargets=!!t.getExtension("EXT_color_buffer_float"),l.maxSamples=t.getParameter(t.MAX_SAMPLES)||0,l.timer=!!d,t.getExtension("KHR_parallel_shader_compile")}u();let E=f.id,o=new Float32Array(220),$=new Float32Array(3),y=f.debug?{intervals:new Float32Array(_e),cpu:new Float32Array(_e),gpu:new Float32Array(_e),draws:new Float32Array(_e),count:0,gpuCount:0,drawCalls:0}:null,s=y&&d?[t.createQuery(),t.createQuery(),t.createQuery(),t.createQuery()]:[],p=[],P={exposure:1,bloom:0,vignette:0,seed:0},F=[],c=null,n=null,i=null,v=null,a=null,w=!1,_=!1,h=null,x=!1,b=!1,D=!0,L=!0,B=!0,g=[],W=!1,C=0,M=Math.max(1,f.width),R=Math.max(1,f.height),I=f.ratio||1,z=0,te=1,oe=1,V=null,ue=!1,K=0,xe=0,ne=null,re=null,X={id:null,x:0,y:0,t:0,origin:new Float32Array(3),direction:new Float32Array(3)},Se=new Set,S={gl:t,caps:l,colors:f.colors,dark:f.dark,still:f.still,studio:null,camera:null,text:null,atlas:null,width:M,height:R,ratio:I,renderWidth:1,renderHeight:1,floor:{height:0,footprint:[0,0,1,1],contact:.35,reach:.25,pool:3,shadowReach:2},bounds:{center:[0,0,0],radius:1},lightCount:0,fog:0,reflection:null,reflected:!1,passed:0,mist:null,program:je,mesh:(r,U)=>$e(t,r,U),send:r=>T({type:"scene",id:E,message:r}),redraw(){D=!0,f.schedule()},shadowsMoved(r=!1){L=!0,B=B||r},sees:(r,U,G,Q)=>lt(g,r,U,G,Q),light:Ce};function je({vertex:r,fragment:U,samplers:G={},shadow:Q=!1}){let Z={...G,...ze,uAir:ot},q={color:ce(t,`${ee}${ye}${r}`,`${ee}${S.mist?`#define MIST
`:""}${ye}${We}${Le}${U}`,Z),shadow:Q?ce(t,`${ee}#define SHADOW
${ye}${r}`,ge,{}):null};return p.push(q.color),q.shadow&&p.push(q.shadow),q}function Ce(r,U,G,Q,Z,q,fe,le){let we=124+r*8;o[we]=U,o[we+1]=G,o[we+2]=Q,o[we+3]=Z,o[we+4]=q,o[we+5]=fe,o[we+6]=le,o[we+7]=0}function m(){let r=ce(t,`${ee}${ye}${Vt}`,`${ee}${ye}${We}${Le}${Yt}`,ze),U=t.createBuffer();return t.bindBuffer(t.UNIFORM_BUFFER,U),t.bufferData(t.UNIFORM_BUFFER,o.byteLength,t.DYNAMIC_DRAW),t.bindBufferBase(t.UNIFORM_BUFFER,0,U),W=!1,p.push(r),{ubo:U,post:pt(t,l),shadows:wt(t,1024),floor:{program:r,mesh:$e(t,rt())}}}function N(){n.gpu(),S.reflection&&(c.mirror=ht(t),p.push(c.mirror.program))}function O(){try{for(c.post.finish();p.length;)Oe(t,p.shift());return!0}catch(r){return t.isContextLost()||(console.warn(r.message),T({type:"fail",id:E,reason:"shader"})),!1}}function A(){e.width=Math.max(1,Math.round(M*I)),e.height=Math.max(1,Math.round(R*I)),S.width=M,S.height=R,S.ratio=I,i&&i.resize(M,R);let r=Math.min(1,Math.sqrt(Wt/(M*R*I*I)));return te=Math.max(1,Math.round(M*I*r)),oe=Math.max(1,Math.round(R*I*r)),S.renderWidth=te,S.renderHeight=oe,c.post.resize(te,oe)?!0:(t.isContextLost()||T({type:"fail",id:E,reason:"targets"}),!1)}function k(){h=S.colors,V=Ze(S.colors,S.dark),S.studio=V;let r=Math.max(...V.backdrop);for(let U=0;U<3;U++)$[U]=V.backdrop[U]/(1+r);H()}function H(){c&&V&&(c.shadows.fit(V.light.direction,S.bounds.center,S.bounds.radius),L=!0,B=!0)}function j(){let{mirror:r}=c;S.reflected=r.aim(i,S.reflection,te,oe)&&r.begin(te,oe),S.reflected&&(o.set(r.view,0),o.set(r.projection,16),o.set(r.viewProj,32),o[65]=r.eye,o[219]=0,t.bindBuffer(t.UNIFORM_BUFFER,c.ubo),t.bufferSubData(t.UNIFORM_BUFFER,0,o),g=r.planes,n.draw("reflection"),r.end(),o.set(i.view,0),o.set(i.projection,16),o.set(i.viewProj,32),o[65]=i.eye[1],o[219]=Y()?1:0,t.bindBuffer(t.UNIFORM_BUFFER,c.ubo),t.bufferSubData(t.UNIFORM_BUFFER,0,o))}function J(){let{shadows:r}=c;g=[],t.enable(t.CULL_FACE),t.cullFace(t.BACK),n.settled&&B&&(r.begin(!0),n.settled(),B=!1),r.begin(!1,!!n.settled),n.draw("shadow"),t.disable(t.POLYGON_OFFSET_FILL),L=!1}function ae(r){let{light:U,env:G}=V,Q=te,Z=oe,{floor:q}=S;o.set(i.view,0),o.set(i.projection,16),o.set(i.viewProj,32),o.set(c.shadows.viewProj,48),o[64]=i.eye[0],o[65]=i.eye[1],o[66]=i.eye[2],o[67]=r,o[68]=U.direction[0],o[69]=U.direction[1],o[70]=U.direction[2],o[71]=U.intensity,o[72]=U.color[0],o[73]=U.color[1],o[74]=U.color[2],o[75]=c.shadows.penumbra,o[76]=Q,o[77]=Z,o[78]=1/Q,o[79]=1/Z,o[80]=1/c.shadows.size,o[81]=.001,o[82]=c.shadows.ok?1:0,o[83]=U.shadow,o.set(G,84),o[156]=V.backdrop[0],o[157]=V.backdrop[1],o[158]=V.backdrop[2],o[159]=S.dark?1:0,o[160]=V.fog[0],o[161]=V.fog[1],o[162]=V.fog[2],o[163]=S.fog,o[164]=q.height,o[165]=q.pool,o[166]=V.pool,o[167]=S.lightCount,o[168]=q.footprint[0],o[169]=q.footprint[1],o[170]=q.footprint[2],o[171]=q.footprint[3],o[172]=q.contact,o[173]=q.reach,o[174]=q.shadowReach,o[175]=0,o[176]=V.exposure,o[177]=S.still?1:0,o[178]=c.shadows.texel*2.5,o[179]=0,o.set(V.sh,180),o[219]=0,Y()&&S.mist.aim(o,216),t.bindBuffer(t.UNIFORM_BUFFER,c.ubo),t.bufferSubData(t.UNIFORM_BUFFER,0,o)}let Y=()=>!!(S.mist&&S.mist.ok);function he(r,U){o.set(r,48),t.bindBuffer(t.UNIFORM_BUFFER,c.ubo),t.bufferSubData(t.UNIFORM_BUFFER,0,o),U(),o.set(c.shadows.viewProj,48),t.bufferSubData(t.UNIFORM_BUFFER,0,o)}function Ae(){let{floor:r}=c;t.useProgram(r.program.program),t.uniform1f(r.program.uniforms.uSize,S.bounds.radius*40),tt(t,r.mesh)}function Te(){return!d||K-xe>=s.length?!1:(t.beginQuery(d.TIME_ELAPSED_EXT,s[K%s.length]),K+=1,!0)}function Fe(){for(;xe<K&&t.getQueryParameter(s[xe%s.length],t.QUERY_RESULT_AVAILABLE);){let r=s[xe%s.length],U=t.getParameter(d.GPU_DISJOINT_EXT),G=t.getQueryParameter(r,t.QUERY_RESULT)/1e6;xe+=1,U||(y.gpu[y.gpuCount%_e]=G,y.gpuCount+=1)}}function Re(r){let U=y?performance.now():0,G=C?r-C:0,Q=C&&ue?Math.min(G,Xt)/1e3:1/60;Fe(),C=r,S.passed=Q,D=!1;let Z=i.update(Q);ne&&n.hover&&(i.ray(ne.x,ne.y,ne.origin,ne.direction),n.hover(ne.origin,ne.direction)),W||(ae(r/1e3),W=!0);let q=n.update?n.update(Q,r/1e3):!1;if(p.length&&!O()){D=!0;return}let fe=Te();if(ae(r/1e3),L&&c.shadows.ok&&n.draw&&J(),c.shadows.bind(ze.uShadowMap,ze.uShadowDepth),g=[],Y()&&(S.mist.prepare(V.light.direction,he),S.mist.draw()),S.reflection&&n.draw&&j(),c.post.begin($),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.enable(t.CULL_FACE),t.cullFace(t.BACK),t.disable(t.BLEND),Y()||Ae(),g=Be(qt,i.viewProj),n.draw("color"),t.disable(t.BLEND),t.depthMask(!0),P.exposure=V.exposure,P.bloom=S.dark?.085:.035,P.vignette=S.dark?.32:.04,P.seed=r%997/997*61,c.post.end(e.width,e.height,P),n.overlay&&(t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),n.overlay(e.width,e.height),t.disable(t.BLEND)),fe&&t.endQuery(d.TIME_ELAPSED_EXT),D=D||Z||q,ue=D,y){let le=y.count%_e;y.intervals[le]=G,y.cpu[le]=performance.now()-U,y.draws[le]=y.drawCalls,y.drawCalls=0,y.count+=1}x||(x=!0,T({type:"ready",id:E}))}if(y){let{drawArrays:r,drawElements:U,drawArraysInstanced:G,drawElementsInstanced:Q}=t;t.drawArrays=(Z,q,fe)=>{y.drawCalls+=1,r.call(t,Z,q,fe)},t.drawElements=(Z,q,fe,le)=>{y.drawCalls+=1,U.call(t,Z,q,fe,le)},t.drawArraysInstanced=(Z,q,fe,le)=>{y.drawCalls+=1,G.call(t,Z,q,fe,le)},t.drawElementsInstanced=(Z,q,fe,le,we)=>{y.drawCalls+=1,Q.call(t,Z,q,fe,le,we)}}function me(r,U){return r.length?r[Math.min(r.length-1,Math.floor(U*r.length))]:0}function pe(r,U){let G=Array.from(r.subarray(0,Math.min(U,_e))).filter(Q=>Q>0).sort((Q,Z)=>Q-Z);return{frames:G.length,median:me(G,.5),p95:me(G,.95),p99:me(G,.99),max:G.length?G[G.length-1]:0,over16:G.filter(Q=>Q>17.5).length,over33:G.filter(Q=>Q>34).length}}function St(){let r=t.getExtension("WEBGL_debug_renderer_info");return{id:E,renderer:r?t.getParameter(r.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER),canvas:[e.width,e.height],render:[te,oe],interval:pe(y.intervals,y.count),cpu:pe(y.cpu,y.count),gpu:pe(y.gpu,y.gpuCount),draws:pe(y.draws,y.count).median,caps:l,state:{started:_,visible:b,dirty:D,lost:w,ready:x}}}async function Ut(){let r=t.getExtension("KHR_parallel_shader_compile"),U=({program:G})=>!t.getProgramParameter(G,r.COMPLETION_STATUS_KHR);for(;r&&!t.isContextLost()&&(p.some(U)||c.post.programs.some(U));)await new Promise(G=>{setTimeout(G,8)})}function qe(){!O()||!A()||(h!==S.colors&&(k(),n.theme()),i.setStill(S.still),H(),_=!0,S.redraw())}return e.addEventListener("webglcontextlost",r=>{r.preventDefault(),w=!0,p.length=0}),e.addEventListener("webglcontextrestored",()=>{w=!1,u();for(let r=0;r<s.length;r++)s[r]=t.createQuery();K=0,xe=0,C=0,c=m(),v&&(v.restore(),p.push(...v.programs)),n&&(N(),qe())}),c=m(),{async start(r,U,G,Q){if(w){T({type:"fail",id:E,reason:"context"});return}a=U,v=Mt(t,a),p.push(...v.programs),i=ft(typeof r.camera=="function"?r.camera(M):r.camera),i.setStill(S.still),Object.assign(S,{camera:i,text:v,atlas:a}),k(),n=r.default(S,G,Q),N(),F.splice(0).forEach(Z=>n.message(Z)),await Ut(),t.isContextLost()||qe()},wants(){return _&&!w&&b&&D&&M>0},due(r){return r-z>=$t},frame(r){w||(z=r,Re(r))},receive(r){switch(r.type){case"resize":M=Math.max(1,r.width),R=Math.max(1,r.height),I=r.ratio||1,_&&A()&&(n.resize&&n.resize(M,R),S.redraw());break;case"visible":b=r.visible,C=0,b&&S.redraw();break;case"theme":S.colors=r.colors,S.dark=r.dark,_&&(k(),n.theme(),S.redraw());break;case"motion":S.still=r.still,_&&(i.setStill(r.still),n.motion&&n.motion(),S.redraw());break;case"input":_&&Lt(r);break;case"scene":n?(n.message(r.message),S.redraw()):F.push(r.message);break;case"debug":if(r.action==="report"&&y)T({type:"debug",id:E,report:St()});else if(r.action==="reset"&&y)y.count=0,y.gpuCount=0;else if(r.action==="lose"){let U=t.getExtension("WEBGL_lose_context");U&&(U.loseContext(),setTimeout(()=>U.restoreContext(),r.after||500))}break;default:}},dispose(){n&&n.dispose&&n.dispose();let r=t.getExtension("WEBGL_lose_context");r&&r.loseContext()}};function Pt(r){return r.kind==="down"?X.id!==null?(n.release(!0),i.input({kind:"down",pointerId:X.id,x:X.x,y:X.y,t:X.t}),Se.add(X.id),X.id=null,!1):Se.size||(i.ray(r.x,r.y,X.origin,X.direction),!n.press(X.origin,X.direction,r.pointer))?!1:(X.id=r.pointerId,X.x=r.x,X.y=r.y,X.t=r.t,!0):X.id===null||r.pointerId!==X.id?!1:(r.kind==="move"?(X.x=r.x,X.y=r.y,X.t=r.t,i.ray(r.x,r.y,X.origin,X.direction),n.drag(X.origin,X.direction)):(r.kind==="up"||r.kind==="cancel")&&(X.id=null,n.release(r.kind==="cancel")),!0)}function Lt(r){if(n.press){if(Pt(r)){S.redraw();return}r.kind==="down"?Se.add(r.pointerId):(r.kind==="up"||r.kind==="cancel")&&Se.delete(r.pointerId)}if(r.kind==="down"?re={x:r.x,y:r.y,t:r.t,moved:!1}:r.kind==="move"&&re&&(re.moved=re.moved||Math.hypot(r.x-re.x,r.y-re.y)>6),r.kind==="move"&&!r.buttons&&r.pointer!=="touch"?(ne=ne||{x:0,y:0,origin:new Float32Array(3),direction:new Float32Array(3)},ne.x=r.x,ne.y=r.y):r.kind==="leave"&&(ne=null,n.hover&&n.hover(null,null)),r.kind==="up"&&re&&!re.moved&&r.t-re.t<500&&n.tap){let U=new Float32Array(3),G=new Float32Array(3);i.ray(r.x,r.y,U,G),n.tap(U,G)}(r.kind==="up"||r.kind==="cancel")&&(re=null),i.input(r.kind==="cancel"?{...r,kind:"up"}:r),S.redraw()}}var Qt={qlearning:()=>import("./chunks/qlearning-RD2UFBGY.js"),boids:()=>import("./chunks/boids-TGKWBNBG.js"),mlp:()=>import("./chunks/mlp-5U5TGUG3.js"),search:()=>import("./chunks/search-SQUKBUOB.js"),specgaming:()=>import("./chunks/specgaming-MUNO3REC.js"),logreg:()=>import("./chunks/logreg-GWYWIWGJ.js"),collapse:()=>import("./chunks/collapse-RPFONRVD.js"),drift:()=>import("./chunks/drift-SAAGPTNF.js"),river:()=>import("./chunks/river-3BZYZ5XE.js")};function Kt(e){let f=new Map,T=[],t=null,l=0,d=typeof requestAnimationFrame=="function"?s=>requestAnimationFrame(s):s=>setTimeout(()=>s(performance.now()),1e3/60);function u(){if(!l){for(let s=0;s<T.length;s++)if(T[s].wants()){l=d(E);return}}}function E(s){l=0;for(let p=0;p<T.length;p++){let P=T[p];if(P.wants()&&P.due(s))try{P.frame(s)}catch(F){$(P.id,"error",F)}}u()}function o(s){let p=f.get(s);return p&&(f.delete(s),T.splice(T.indexOf(p),1)),p}function $(s,p,P){let F=o(s);if(P&&console.warn(`3D figure: ${P.message}`),F)try{F.dispose()}catch{}e({type:"fail",id:s,reason:p})}async function y(s){let{id:p}=s,P=null;try{P=_t(s.canvas,{...s,schedule:u},e)}catch{P=null}if(!P){e({type:"fail",id:p,reason:"context"});return}P.id=p,f.set(p,P),T.push(P),t=t||Rt(s.font);try{let F=Qt[s.scene]().then(async v=>[v,v.load?await v.load():null]),[[c,n],i]=await Promise.all([F,t]);f.get(p)===P&&(await P.start(c,i,s.init,n),u())}catch(F){$(p,"error",F)}}return function(p){if(p.type==="create"){y(p);return}if(p.type==="dispose"){let F=o(p.id);F&&F.dispose();return}let P=f.get(p.id);if(P){try{P.receive(p)}catch(F){$(p.id,"error",F)}u()}}}if(typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope){let e=Kt(f=>self.postMessage(f));self.onmessage=f=>e(f.data)}export{Kt as createRuntime};
