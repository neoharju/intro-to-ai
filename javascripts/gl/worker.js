import{a as ee,b as xe,d as Ke,e as De,f as He,g as je,h as mt}from"./chunks/chunk-JLNHCMHF.js";import{a as ct,c as st}from"./chunks/chunk-4L22DROO.js";import{F as ht,a as oe,d as _e,e as nt,f as at,g as ze,h as it,n as Le,o as le,p as ie,q as Ge,r as ut,s as ft,t as lt,u as Ye,v as dt,x as we,y as Ce,z as Ee}from"./chunks/chunk-6WURGTSP.js";var pt=3.5,wt=.2,Et=.1,xt=1.18,vt=3.2;function yt(e,s,R,t,l){let p=e[3]*s+e[7]*R+e[11]*t+e[15];l[0]=(e[0]*s+e[4]*R+e[8]*t+e[12])/p,l[1]=(e[1]*s+e[5]*R+e[9]*t+e[13])/p,l[2]=(e[2]*s+e[6]*R+e[10]*t+e[14])/p}function Tt({target:e=[0,0,0],points:s=[[-1,-1,-1],[1,1,1]],margin:R=.9,azimuth:t=0,elevation:l=.6,minElevation:p=.1,maxElevation:f=1.45,fov:F=.62,sway:o=.14,period:j=24,nearest:b=.42,farthest:E=1.7,roam:w=null}={}){let M=Math.max(...s.map(m=>Math.hypot(m[0]-e[0],m[1]-e[1],m[2]-e[2]))),U={azimuth:t,elevation:l,distance:1},u={azimuth:t,elevation:l,distance:1},n={azimuth:t,elevation:l,distance:1},c=new Map,y=new Float32Array(3),a=Float32Array.from(e),d=Float32Array.from(e),A=Float32Array.from(e),h=Float32Array.of(0,1,0),x=new Float32Array(3),_=new Float32Array(3),D=new Float32Array(3),C=!1,N=pt,B=0,W=0,O=0,S=0,P={width:1,height:1},L={min:.5,max:1.8},z={view:oe(),projection:oe(),viewProj:oe(),inverse:oe(),eye:y,center:a,fov:F,near:.1,far:100,subject:null,look:null,first:new Float32Array(3),get azimuth(){return n.azimuth+ne()},get elevation(){return n.elevation},get distance(){return n.distance},setStill(m){C=m},resize:Q,update:Ae,input:Ne,ray:te,home:Pe};function ne(){return o*B*Math.sin(2*Math.PI*W/j)}function ae(){let m=Math.cos(U.elevation),v=-m*Math.sin(U.azimuth),I=-Math.sin(U.elevation),i=-m*Math.cos(U.azimuth),g=Math.hypot(i,v)||1,G=-i/g,H=v/g;return{fx:v,fy:I,fz:i,rx:G,rz:H,ux:-I*H,uy:H*v-G*i,uz:I*G}}function J(m,v,I,i){let g=Math.tan(F/2),G=1/0,H=-1/0,Z=1/0,re=-1/0;for(let V=0;V<s.length;V++){let de=s[V][0]-I[0]+i.fx*m,Re=s[V][1]-I[1]+i.fy*m,ye=s[V][2]-I[2]+i.fz*m,he=de*i.fx+Re*i.fy+ye*i.fz;if(he<=.01)return null;let Me=(de*i.rx+ye*i.rz)/(he*g*v),me=(de*i.ux+Re*i.uy+ye*i.uz)/(he*g);G=Math.min(G,Me),H=Math.max(H,Me),Z=Math.min(Z,me),re=Math.max(re,me)}return[G,H,Z,re]}function Q(m,v){let I=m/v,i=ae(),g=Float32Array.from(e),G=.01,H=M*40;for(let V=0;V<3;V++){G=.01,H=M*40;for(let Me=0;Me<40;Me++){let me=(G+H)/2,Te=J(me,I,g,i);Te&&Math.max(-Te[0],Te[1],-Te[2],Te[3])<=R?H=me:G=me}let de=J(H,I,g,i),Re=Math.tan(F/2)*H,ye=(de[0]+de[1])/2*Re*I,he=(de[2]+de[3])/2*Re;g[0]+=i.rx*ye+i.ux*he,g[1]+=i.uy*he,g[2]+=i.rz*ye+i.uz*he}for(let V=0;V<3;V++)a[V]+=g[V]-d[V],A[V]+=g[V]-d[V],d[V]=g[V];let Z=H,re=Z/U.distance;P={width:m,height:v},U.distance=Z,u.distance*=re,n.distance*=re,L={min:Z*b,max:Z*E},z.first[0]=d[0]-i.fx*Z,z.first[1]=d[1]-i.fy*Z,z.first[2]=d[2]-i.fz*Z,z.near=Math.max(.01,Z-M*3),z.far=Z+M*60}function q(){let m=ne();n.azimuth+=m,u.azimuth+=m,B=0,N=0}function Pe(){q(),u.azimuth=U.azimuth,u.elevation=U.elevation,u.distance=U.distance,A.set(d),O=0}function ve(m,v){u.azimuth-=m/P.width*Math.PI*1.15,u.elevation=le(u.elevation+v/P.height*Math.PI*.6,p,f)}function se(m,v=null,I=null){let i=u.distance;if(u.distance=le(i*m,L.min,L.max),!!w)if(u.distance<i){let g=v===null?z.subject:Y(v,I),G=v===null?(u.distance-L.min)/(i-L.min):u.distance/i;g&&[w.x,w.y,w.z].forEach(([H,Z],re)=>{A[re]=le(g[re]+(A[re]-g[re])*G,H,Z)})}else{let g=Math.max(0,U.distance-u.distance)/Math.max(1e-6,U.distance-i);for(let G=0;G<3;G++)A[G]=d[G]+(A[G]-d[G])*le(g,0,1)}}function Y(m,v){if(te(m,v,x,_),z.look&&z.look(x,_,D))return D;if(_[1]>-.02)return null;let I=(w.y[0]-x[1])/_[1];return D[0]=le(x[0]+_[0]*I,...w.x),D[1]=w.y[0],D[2]=le(x[2]+_[2]*I,...w.z),D}function Ne(m){switch(m.kind){case"down":return q(),O=0,c.set(m.pointerId,{x:m.x,y:m.y,vx:0,t:m.t}),c.size===2&&(S=Fe()),!0;case"move":{let v=c.get(m.pointerId);if(!v)return!1;if(N=0,c.size===1){let I=Math.max(1,m.t-v.t);ve(m.x-v.x,m.y-v.y),v.vx=(m.x-v.x)/I}if(v.x=m.x,v.y=m.y,v.t=m.t,c.size===2){let I=Fe();if(S>0&&I>0){let[i,g]=c.values();se(S/I,(i.x+g.x)/2,(i.y+g.y)/2)}S=I}return!0}case"up":{let v=c.get(m.pointerId);return v&&c.size===1&&!C&&m.t-v.t<60&&(O=le(-v.vx*1e3/P.width*Math.PI*1.15,-4,4)),c.delete(m.pointerId),S=0,N=0,!0}case"wheel":return q(),se(Math.exp(le(m.delta,-400,400)*.0016),m.x,m.y),!0;case"key":return q(),m.key==="ArrowLeft"?u.azimuth+=wt:m.key==="ArrowRight"?u.azimuth-=wt:m.key==="ArrowUp"?u.elevation=le(u.elevation+Et,p,f):m.key==="ArrowDown"?u.elevation=le(u.elevation-Et,p,f):m.key==="+"||m.key==="="?se(1/xt):m.key==="-"||m.key==="_"?se(xt):(m.key==="0"||m.key==="Home")&&Pe(),!0;default:return!1}}function Fe(){let m=0,v=0,I=!0,i=0;return c.forEach(g=>{I?(m=g.x,v=g.y,I=!1):i=Math.hypot(g.x-m,g.y-v)}),i}function Ae(m){let v=c.size>0,I=!1;if(O&&!v){let G=Math.exp(-vt*m);u.azimuth+=O*(1-G)/vt,O*=G,Math.abs(O)<.01&&(O=0),I=!0}if(C)n.azimuth=u.azimuth,n.elevation=u.elevation,n.distance=u.distance,a.set(A),B=0;else{let G=v?16:7;n.azimuth=Le(n.azimuth,u.azimuth,G,m),n.elevation=Le(n.elevation,u.elevation,G,m),n.distance=Le(n.distance,u.distance,G,m),I=I||Math.abs(n.azimuth-u.azimuth)>1e-4||Math.abs(n.elevation-u.elevation)>1e-4||Math.abs(n.distance-u.distance)>1e-4*u.distance;for(let H=0;H<3;H++)a[H]=Le(a[H],A[H],G,m),I=I||Math.abs(a[H]-A[H])>1e-4;N+=m,!v&&N>pt&&o>0&&(B=Math.min(1,B+m/2.5),W+=m,I=!0)}let i=n.azimuth+ne(),g=Math.cos(n.elevation);return y[0]=a[0]+n.distance*g*Math.sin(i),y[1]=a[1]+n.distance*Math.sin(n.elevation),y[2]=a[2]+n.distance*g*Math.cos(i),ze(z.view,y,a,h),nt(z.projection,F,P.width/P.height,z.near,z.far),_e(z.viewProj,z.projection,z.view),it(z.inverse,z.viewProj),I}function te(m,v,I,i){let g=2*m/P.width-1,G=1-2*v/P.height;yt(z.inverse,g,G,-1,I),yt(z.inverse,g,G,1,i),i[0]-=I[0],i[1]-=I[1],i[2]-=I[2];let H=Math.hypot(i[0],i[1],i[2])||1;i[0]/=H,i[1]/=H,i[2]/=H}return z}function Ie(e,s){return e.map(([R,t],l)=>{let[p,f]=e[(l+1)%e.length],[F,o]=[t-f,p-R],j=-(F*R+o*t),b=[0,4,8,12].map(w=>F*s[w]+o*s[w+1]+j*s[w+3]),E=Math.hypot(b[0],b[1],b[2])||1;return b.map(w=>w/E)})}function bt(e,s,R,t,l){for(let p=0;p<e.length;p++){let f=e[p];if(f[0]*s+f[1]*R+f[2]*t+f[3]<-l)return!1}return!0}function Ft(e){let s=[...e].sort((t,l)=>t[0]-l[0]||t[1]-l[1]),R=t=>{let l=[];return t.forEach(p=>{for(;l.length>1;){let[f,F]=l.slice(-2);if((F[0]-f[0])*(p[1]-f[1])-(F[1]-f[1])*(p[0]-f[0])>0)break;l.pop()}l.push(p)}),l.pop(),l};return[...R(s),...R(s.reverse())]}var Qe=2,We=24,$e=.05,Kt=`${ee}
uniform vec2 uCorners[${We}];
void main() {
gl_Position = vec4(uCorners[gl_VertexID], 1.0, 1.0);
}
`;function At(e){let s=ie(e,Kt,je),R=e.createVertexArray(),t=new Float32Array(We*2),l=oe(),p=0,f=null,F={program:s,view:oe(),projection:oe(),viewProj:oe(),eye:0,planes:[],aim:b,begin:M,end:U,release:w};function o(u,n){let{view:c,projection:y,viewProj:a}=F,d=u.view;l[5]=-1,l[13]=2*n,_e(c,d,l),y.set(u.projection);let A=-d[4],h=-d[5],x=-d[6],_=d[4]*n+d[12],D=d[5]*n+d[13],C=d[6]*n+d[14],N=-(A*_+h*D+x*C),B=y,W=(Math.sign(A)+B[8])/B[0],O=(Math.sign(h)+B[9])/B[5],S=(1+B[10])/B[14],P=2/(A*W+h*O-x+N*S);B[2]=A*P,B[6]=h*P,B[10]=x*P+1,B[14]=N*P,_e(a,y,c),F.eye=2*n-u.eye[1]}function j(u,{height:n,area:[c,y,a,d],swell:A,bend:h},x,_){let D=[],[C,N]=[2*h+8/x,2*h+8/_],B=([W,O,S])=>[-1,1].forEach(P=>[-1,1].forEach(L=>D.push([W/S+P*C,O/S+L*N])));return[n-A,n+A].forEach(W=>{let O=[[c,y],[a,y],[a,d],[c,d]].map(([S,P])=>[0,1,3].map(L=>u[L]*S+u[L+4]*W+u[L+8]*P+u[L+12]));O.forEach((S,P)=>{let L=O[(P+1)%4];S[2]>=$e&&B(S),S[2]>=$e!=L[2]>=$e&&B(S.map((z,ne)=>z+(L[ne]-z)*($e-S[2])/(L[2]-S[2])))})}),Ft(D)}function b(u,n,c,y){let a=j(u.viewProj,n,c,y);return p=Math.min(We,a.length),p<3||[0,1].some(d=>a.every(A=>A[d]<-1)||a.every(A=>A[d]>1))?!1:(o(u,n.height),t.set(a.slice(0,We).flat()),F.planes=[[0,1,0,-n.height],...Ie(a,F.viewProj),...Ie([[-1,-1],[1,-1],[1,1],[-1,1]],F.viewProj)],!0)}function E(u,n){let c=Math.max(1,Math.round(u/2)),y=Math.max(1,Math.round(n/2));if(f&&f.width===c&&f.height===y)return f.framebuffer?f:null;w(),e.activeTexture(e.TEXTURE0+Qe);let a=we(e,{width:c,height:y,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE}),d=Ce(e,e.DEPTH_COMPONENT24,c,y);return f={texture:a,depth:d,framebuffer:Ee(e,a,d),width:c,height:y},e.bindFramebuffer(e.FRAMEBUFFER,null),f.framebuffer?f:null}function w(){f&&(e.deleteFramebuffer(f.framebuffer),e.deleteTexture(f.texture),e.deleteRenderbuffer(f.depth),f=null)}function M(u,n){return E(u,n)?(e.activeTexture(e.TEXTURE0+Qe),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,f.framebuffer),e.viewport(0,0,f.width,f.height),e.clearColor(0,0,0,0),e.depthMask(!0),e.clearDepth(0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.clearDepth(1),e.disable(e.BLEND),e.enable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.depthFunc(e.ALWAYS),e.colorMask(!1,!1,!1,!1),e.useProgram(s.program),e.uniform2fv(s.uniforms.uCorners,t),e.bindVertexArray(R),e.drawArrays(e.TRIANGLE_FAN,0,p),e.colorMask(!0,!0,!0,!0),e.depthFunc(e.LEQUAL),e.enable(e.CULL_FACE),e.cullFace(e.BACK),e.frontFace(e.CW),!0):!1}function U(){e.frontFace(e.CCW),e.disable(e.BLEND),e.depthMask(!0),e.activeTexture(e.TEXTURE0+Qe),e.bindTexture(e.TEXTURE_2D,f.texture)}return F}var Rt=`
vec3 decode(vec3 c) {
return c / max(1.0 - max(max(c.r, c.g), c.b), 1e-3);
}
`,Qt=`${ee}${Rt}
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
`,Zt=`${ee}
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
`,Jt=`${ee}${Rt}${ct}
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
`,er=6;function Mt(e,s){let R={down:ie(e,He,Qt,{uSource:0}),up:ie(e,He,Zt,{uSource:0}),composite:ie(e,He,Jt,{uScene:0,uBloom:1})},t=e.createVertexArray(),l=s.floatTargets,p={width:0,height:0},f=null;function F(){Object.values(R).forEach(n=>Ge(e,n))}function o(){f&&(e.deleteFramebuffer(f.msaa),e.deleteFramebuffer(f.resolve),e.deleteRenderbuffer(f.color),e.deleteRenderbuffer(f.depth),e.deleteTexture(f.scene),f.levels.forEach(n=>{e.deleteFramebuffer(n.framebuffer),e.deleteTexture(n.texture)}),f=null)}function j(n,c){let y=[],a=n,d=c;for(let A=0;A<er&&Math.min(a,d)>24;A++){a=Math.max(1,a>>1),d=Math.max(1,d>>1);let h=we(e,{width:a,height:d,internalFormat:e.R11F_G11F_B10F,format:e.RGB,type:e.HALF_FLOAT}),x=Ee(e,h);if(x||(e.deleteTexture(h),h=we(e,{width:a,height:d,internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}),x=Ee(e,h)),!x){e.deleteTexture(h);break}y.push({texture:h,framebuffer:x,width:a,height:d})}return y}function b(n,c){if(n===p.width&&c===p.height&&f)return!0;o(),p={width:n,height:c},e.activeTexture(e.TEXTURE15);let y=l?e.RGBA16F:e.RGBA8,a=Math.min(4,s.maxSamples),d=Ce(e,y,n,c,a),A=Ce(e,e.DEPTH_COMPONENT24,n,c,a),h=Ee(e,d,A),x=we(e,{width:n,height:c,internalFormat:y,format:e.RGBA,type:l?e.HALF_FLOAT:e.UNSIGNED_BYTE}),_=Ee(e,x);return f={color:d,depth:A,msaa:h,scene:x,resolve:_,levels:l?j(n,c):[]},!h||!_?(o(),!1):!0}function E(n){e.bindFramebuffer(e.FRAMEBUFFER,f.msaa),e.viewport(0,0,p.width,p.height),e.clearColor(n[0],n[1],n[2],0),e.clearDepth(1),e.depthMask(!0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT)}function w(n,c,y,a,d,A){e.bindFramebuffer(e.FRAMEBUFFER,a),e.viewport(0,0,d,A),e.useProgram(n.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,c),e.uniform2f(n.uniforms.uTexel,y[0],y[1]),e.drawArrays(e.TRIANGLES,0,3)}let M=new Float32Array(2);function U(n,c,{exposure:y,bloom:a,vignette:d,seed:A}){let{levels:h}=f;e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.bindFramebuffer(e.READ_FRAMEBUFFER,f.msaa),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,f.resolve),e.blitFramebuffer(0,0,p.width,p.height,0,0,p.width,p.height,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.bindVertexArray(t);let x=a>0&&h.length>1;if(x){let D=R.down;e.useProgram(D.program);for(let C=0;C<h.length;C++){let N=C===0?f.scene:h[C-1].texture,B=C===0?p:h[C-1];e.useProgram(D.program),e.uniform1i(D.uniforms.uFirst,C===0?1:0),M[0]=1/B.width,M[1]=1/B.height,w(D,N,M,h[C].framebuffer,h[C].width,h[C].height)}e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE);for(let C=h.length-1;C>0;C--)M[0]=1/h[C].width,M[1]=1/h[C].height,w(R.up,h[C].texture,M,h[C-1].framebuffer,h[C-1].width,h[C-1].height);e.disable(e.BLEND)}let _=R.composite;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,n,c),e.useProgram(_.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,f.scene),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,x?h[0].texture:f.scene),e.uniform1f(_.uniforms.uExposure,y),e.uniform1f(_.uniforms.uBloomStrength,x?a/h.length:0),e.uniform1f(_.uniforms.uVignette,d),e.uniform1f(_.uniforms.uSeed,A),e.uniform1i(_.uniforms.uScaled,p.width<n?1:0),e.drawArrays(e.TRIANGLES,0,3)}function u(){o(),Object.values(R).forEach(n=>e.deleteProgram(n.program)),e.deleteVertexArray(t)}return{programs:Object.values(R),finish:F,resize:b,release:o,begin:E,end:U,dispose:u,get size(){return p}}}var tr=.075;function _t(e,s){let R=()=>we(e,{width:s,height:s,internalFormat:e.DEPTH_COMPONENT24,format:e.DEPTH_COMPONENT,type:e.UNSIGNED_INT,filter:e.NEAREST}),t=null,l=null,p=null,f=e.createSampler(),F=e.createSampler(),o=oe(),j=oe(),b=new Float32Array(3),E=new Float32Array(3),w={size:s,viewProj:oe(),penumbra:0,texel:0,ok:!1,make:M,release:U,fit:u,begin:n,bind:c,dispose:y};[[f,e.LINEAR],[F,e.NEAREST]].forEach(([a,d])=>{e.samplerParameteri(a,e.TEXTURE_MIN_FILTER,d),e.samplerParameteri(a,e.TEXTURE_MAG_FILTER,d),e.samplerParameteri(a,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.samplerParameteri(a,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}),e.samplerParameteri(f,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.samplerParameteri(f,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);function M(){return t?!1:(e.activeTexture(e.TEXTURE15),t=R(),l=Ee(e,null,t),e.bindTexture(e.TEXTURE_2D,null),w.ok=!!l,!0)}function U(){[{texture:t,framebuffer:l},p||{}].forEach(a=>{e.deleteFramebuffer(a.framebuffer||null),e.deleteTexture(a.texture||null)}),t=null,l=null,p=null,w.ok=!1}function u(a,d,A){let h=A*.25,x=A*4;b[0]=d[0]+a[0]*A*2,b[1]=d[1]+a[1]*A*2,b[2]=d[2]+a[2]*A*2,E[0]=0,E[1]=Math.abs(a[1])>.99?0:1,E[2]=Math.abs(a[1])>.99?1:0,ze(o,b,d,E),at(j,-A,A,-A,A,h,x),_e(w.viewProj,j,o),w.texel=2*A/s,w.penumbra=(x-h)*tr/w.texel}function n(a=!1,d=!1){a&&!p&&(e.activeTexture(e.TEXTURE15),p={texture:R()},p.framebuffer=Ee(e,null,p.texture),e.bindTexture(e.TEXTURE_2D,null)),e.bindFramebuffer(e.FRAMEBUFFER,a?p.framebuffer:l),e.viewport(0,0,s,s),e.depthMask(!0),d?(e.bindFramebuffer(e.READ_FRAMEBUFFER,p.framebuffer),e.blitFramebuffer(0,0,s,s,0,0,s,s,e.DEPTH_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)):(e.clearDepth(1),e.clear(e.DEPTH_BUFFER_BIT)),e.enable(e.DEPTH_TEST),e.depthFunc(e.LESS),e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(1.6,2.5)}function c(a,d){e.activeTexture(e.TEXTURE0+a),e.bindTexture(e.TEXTURE_2D,t),e.bindSampler(a,f),e.activeTexture(e.TEXTURE0+d),e.bindTexture(e.TEXTURE_2D,t),e.bindSampler(d,F)}function y(){U(),e.deleteSampler(f),e.deleteSampler(F)}return w}var St="IntroAI 3D Inter",ce=44,Pt=7,be=512,It="\u2190\u2191\u2192\u2193",rr=`${Array.from({length:95},(e,s)=>String.fromCharCode(32+s)).join("")}\u2212\xD7\xB7\u2013${It}`,Be=16,or=`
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
`,Bt=`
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
`,nr=`${Bt}${De}
void main() {
vec4 c = glyph();
if (c.a < 0.004) {
discard;
}
writeColor(c.rgb, c.a);
}
`,ar=`${Bt}
layout(location = 0) out vec4 outColor;
void main() {
vec4 c = glyph();
if (c.a < 0.004) {
discard;
}
outColor = c;
}
`,ke=1e20;function Ut(e,s,R,t,l,p,f){for(let o=0;o<t;o++)l[o]=e[s+o*R];p[0]=0,f[0]=-ke,f[1]=ke;let F=0;for(let o=1;o<t;o++){let j=(l[o]+o*o-(l[p[F]]+p[F]*p[F]))/(2*o-2*p[F]);for(;j<=f[F];)F-=1,j=(l[o]+o*o-(l[p[F]]+p[F]*p[F]))/(2*o-2*p[F]);F+=1,p[F]=o,f[F]=j,f[F+1]=ke}F=0;for(let o=0;o<t;o++){for(;f[F+1]<o;)F+=1;e[s+o*R]=(o-p[F])*(o-p[F])+l[p[F]]}}function Lt(e,s,R,t){for(let l=0;l<s;l++)Ut(e,l,s,R,t.f,t.v,t.z);for(let l=0;l<R;l++)Ut(e,l*s,1,s,t.f,t.v,t.z)}function Ct(e,s){return(typeof OffscreenCanvas=="function"?new OffscreenCanvas(e,s):Object.assign(document.createElement("canvas"),{width:e,height:s})).getContext("2d",{willReadFrequently:!0})}function ir(e,s,R,t,l){let p={"\u2191":0,"\u2192":Math.PI/2,"\u2193":Math.PI,"\u2190":-Math.PI/2}[s];e.save(),e.translate(R,t),e.rotate(p),e.beginPath(),e.moveTo(0,-.36*l),e.lineTo(.27*l,-.07*l),e.lineTo(.085*l,-.07*l),e.lineTo(.085*l,.34*l),e.lineTo(-.085*l,.34*l),e.lineTo(-.085*l,-.07*l),e.lineTo(-.27*l,-.07*l),e.closePath(),e.fill(),e.restore()}async function kt(e,s=1500){let R="sans-serif";if(e&&typeof FontFace=="function"&&self.fonts)try{let a=new FontFace(St,`url(${e})`,{weight:"100 900"});await Promise.race([a.load(),new Promise((d,A)=>setTimeout(A,s))]),self.fonts.add(a),R=`"${St}", sans-serif`}catch{}let t=`500 ${ce}px ${R}`,l=Ct(8,8),p=new Map,f=Pt+1,F=0,o=0,j=0;l.font=t;let b=[...rr].map(a=>{let d=It.includes(a),A=l.measureText(a===" "?"n":a),h=Math.ceil(d?.3*ce:A.actualBoundingBoxLeft),x=Math.ceil(d?.3*ce:A.actualBoundingBoxRight),_=Math.ceil(d?.62*ce:A.actualBoundingBoxAscent),D=Math.ceil(d?.1*ce:A.actualBoundingBoxDescent),C=d?.72*ce:l.measureText(a).width,N=a===" "?0:h+x+2*f,B=a===" "?0:_+D+2*f;F+N>be&&(F=0,o+=j,j=0);let W={char:a,arrow:d,left:h,right:x,ascent:_,descent:D,advance:C,width:N,height:B,x:F,y:o};return F+=N,j=Math.max(j,B),W}),E=o+j,w=Ct(be,E);w.font=t,w.fillStyle="#fff",w.textBaseline="alphabetic",b.forEach(a=>{a.width&&(a.arrow?ir(w,a.char,a.x+f+a.left,a.y+f+a.ascent-.26*ce,ce):w.fillText(a.char,a.x+f+a.left,a.y+f+a.ascent))});let M=w.getImageData(0,0,be,E).data,U=new Uint8Array(be*E),u=Math.max(...b.map(a=>Math.max(a.width,a.height))),n=new Float64Array(u*u),c=new Float64Array(u*u),y={f:new Float64Array(u),v:new Uint16Array(u),z:new Float64Array(u+1)};return b.forEach(a=>{let{width:d,height:A}=a;if(p.set(a.char,{advance:a.advance/ce,x0:-(a.left+f)/ce,x1:(a.right+f)/ce,y0:-(a.descent+f)/ce,y1:(a.ascent+f)/ce,u0:a.x/be,v0:a.y/E,u1:(a.x+d)/be,v1:(a.y+A)/E,blank:!d}),!!d){for(let h=0;h<A;h++)for(let x=0;x<d;x++){let _=M[4*((a.y+h)*be+a.x+x)+3]/255,D=h*d+x;n[D]=_===1?0:_===0?ke:Math.max(0,.5-_)**2,c[D]=_===1?ke:_===0?0:Math.max(0,_-.5)**2}Lt(n,d,A,y),Lt(c,d,A,y);for(let h=0;h<A;h++)for(let x=0;x<d;x++){let _=h*d+x,D=Math.sqrt(n[_])-Math.sqrt(c[_]);U[(a.y+h)*be+a.x+x]=Math.round(255*Math.min(1,Math.max(0,.5-D/(2*Pt))))}}}),{width:be,height:E,data:U,glyphs:p}}function Nt(e,s){let R=`${ee}${xe}${or}`,t={uAtlas:5},l=new Set,p=null,f=null;function F(){p={world:ie(e,R,`${ee}${xe}${nr}`,t),overlay:ie(e,R,`${ee}${xe}${ar}`,t)},e.pixelStorei(e.UNPACK_ALIGNMENT,1),f=we(e,{width:s.width,height:s.height,internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,data:s.data}),e.pixelStorei(e.UNPACK_ALIGNMENT,4),l.forEach(b=>b())}function o(b){let E=new Float32Array(b*Be),w=Be*4,M=new Int8Array(24),U=null,u=null,n=0,c=-1;function y(){U=ut(e,e.ARRAY_BUFFER,E.byteLength,e.DYNAMIC_DRAW),u=lt(e,[3,4,5,6].map((h,x)=>({buffer:U,location:h,size:4,stride:w,offset:x*16,divisor:1}))),c=-1}y(),l.add(y);function a(h,x,_,D,C,N,B,W,O){let S=s.glyphs.get(h)||s.glyphs.get("?");if(!S.blank&&n<b){let P=n*Be;E[P]=x,E[P+1]=_,E[P+2]=D,E[P+3]=C,E[P+4]=N+S.x0,E[P+5]=B+S.y0,E[P+6]=N+S.x1,E[P+7]=B+S.y1,E[P+8]=S.u0,E[P+9]=S.v0,E[P+10]=S.u1,E[P+11]=S.v1,E[P+12]=W[0],E[P+13]=W[1],E[P+14]=W[2],E[P+15]=O,n+=1}return S.advance}function d(h){let x=0;for(let _=0;_<h.length;_++){let D=s.glyphs.get(h[_])||s.glyphs.get("?");x+=D.advance}return x}return{get count(){return n},clear(){n=0,c=-1},text(h,x,_,D,C,N,B=.5,W=-.36,O=1){let S=d(h),P=-S*B;for(let L=0;L<h.length;L++)P+=a(h[L],x,_,D,C,P,W,N,O);return S},number(h,x,_,D,C,N,B,W=.5,O=-.36,S=1){let P=10**x,L=Math.round(Math.abs(h)*P);Math.abs(Math.abs(h)*P-Math.floor(Math.abs(h)*P)-.5)<1e-9&&(L=Math.round(Number(Math.abs(h).toFixed(x))*P));let z=0;do M[z]=L%10,L=Math.floor(L/10),z+=1;while(L>0||z<=x);let ne=!1,ae=x?s.glyphs.get(".").advance:0;for(let q=0;q<z;q++)ne=ne||M[q]!==0,ae+=s.glyphs.get(Dt[M[q]]).advance;let J=h<0&&ne;J&&(ae+=s.glyphs.get("\u2212").advance);let Q=-ae*W;J&&(Q+=a("\u2212",_,D,C,N,Q,O,B,S));for(let q=z-1;q>=0;q--)Q+=a(Dt[M[q]],_,D,C,N,Q,O,B,S),q===x&&x&&(Q+=a(".",_,D,C,N,Q,O,B,S));return ae},panel(h,x,_,D,C,N,B,W,O,S,P=!1){if(n<b){let L=n*Be;E[L]=h,E[L+1]=x,E[L+2]=_,E[L+3]=1,E[L+4]=D,E[L+5]=C,E[L+6]=N,E[L+7]=B,E[L+8]=-1,E[L+9]=W,E[L+10]=P?1:0,E[L+11]=0,E[L+12]=O[0],E[L+13]=O[1],E[L+14]=O[2],E[L+15]=S,n+=1}},width:d,draw({world:h,right:x,up:_,screenWidth:D,screenHeight:C,halo:N,haloWidth:B=.12,pixels:W=!1}){if(!n)return;c!==n&&(ft(e,U,E,n*Be),c=n);let O=h?p.world:p.overlay,S=O.uniforms;e.useProgram(O.program),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,f),e.uniform1i(S.uMode,h?0:W?2:1),h?(e.uniform3f(S.uRight,x[0],x[1],x[2]),e.uniform3f(S.uUp,_[0],_[1],_[2])):e.uniform2f(S.uScreen,D,C),e.uniform4f(S.uHalo,N[0],N[1],N[2],N[3]),e.uniform1f(S.uHaloWidth,B),e.bindVertexArray(u),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,n)},touch(){c=-1},dispose(){l.delete(y),e.deleteBuffer(U),e.deleteVertexArray(u)}}}function j(){e.deleteTexture(f),Object.values(p).forEach(b=>e.deleteProgram(b.program))}return F(),{get programs(){return Object.values(p)},batch:o,restore:F,dispose:j}}var Dt="0123456789";function Ze(e){let s=String(e.getParameter(e.RENDERER)),R=s.startsWith("WebKit")&&e.getExtension("WEBGL_debug_renderer_info");return R?String(e.getParameter(R.UNMASKED_RENDERER_WEBGL)):s}var Ot=e=>/swiftshader|llvmpipe|softpipe|basic render|software/i.test(Ze(e));var Xe={uShadowMap:6,uShadowDepth:7},Se=4096,sr=9.2,ur=24e5,fr=1e3,lr=[[-1,-1],[1,-1],[1,1],[-1,1]],dr=5e3,hr=3e3,mr=`
layout(location = 0) in vec3 aPosition;
uniform float uSize;
out vec3 vWorld;
void main() {
vWorld = vec3(uFootprint.x + aPosition.x * uSize, uFloor.x, uFootprint.y + aPosition.z * uSize);
gl_Position = uViewProj * vec4(vWorld, 1.0);
}
`,pr=`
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
`;function gt(e,s,R){let t=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!1,failIfMajorPerformanceCaveat:!s.software});if(!t)return null;if(!s.software&&Ot(t))return Ve(),null;let l={floatTargets:!1,maxSamples:0,timer:!1},p=null;function f(){p=t.getExtension("EXT_disjoint_timer_query_webgl2"),l.floatTargets=!!t.getExtension("EXT_color_buffer_float"),l.maxSamples=t.getParameter(t.MAX_SAMPLES)||0,l.timer=!!p,t.getExtension("KHR_parallel_shader_compile")}f();let F=s.id,o=new Float32Array(220),j=new Float32Array(3),b=s.debug?{intervals:new Float32Array(Se),cpu:new Float32Array(Se),gpu:new Float32Array(Se),draws:new Float32Array(Se),count:0,gpuCount:0,drawCalls:0}:null,E=[],w=[],M={exposure:1,bloom:0,vignette:0,seed:0},U=[],u=null,n=null,c=null,y=null,a=null,d=null,A=!1,h=0,x=!1,_=!1,D=!1,C=!1,N=!1,B=0,W=0,O=!1,S=!0,P=!0,L=!0,z=[],ne=!1,ae=0,J=Math.max(1,s.width),Q=Math.max(1,s.height),q=s.ratio||1,Pe=0,ve=1,se=1,Y=null,Ne=!1,Fe=0,Ae=0,te=null,m=null,v={id:null,x:0,y:0,t:0,origin:new Float32Array(3),direction:new Float32Array(3)},I=new Set,i={gl:t,caps:l,colors:s.colors,dark:s.dark,still:s.still,studio:null,camera:null,text:null,atlas:null,width:J,height:Q,ratio:q,renderWidth:1,renderHeight:1,floor:{height:0,footprint:[0,0,1,1],contact:.35,reach:.25,pool:3,shadowReach:2},bounds:{center:[0,0,0],radius:1},lightCount:0,fog:0,reflection:null,reflected:!1,passed:0,mist:null,program:g,mesh:(r,T)=>Ye(t,r,T),send:r=>R({type:"scene",id:F,message:r}),redraw(){S=!0,s.schedule()},shadowsMoved(r=!1){P=!0,L=L||r},sees:(r,T,k,X)=>bt(z,r,T,k,X),drawFloor(){t.depthFunc(t.LESS),tt(),t.depthFunc(t.LEQUAL)},light:G};function g({vertex:r,fragment:T,samplers:k={},shadow:X=!1}){let K={...k,...Xe,uAir:mt},$={color:ie(t,`${ee}${xe}${r}`,`${ee}${i.mist?`#define MIST
`:""}${xe}${Ke}${De}${T}`,K),shadow:X?ie(t,`${ee}#define SHADOW
${xe}${r}`,je,{}):null};return w.push($.color),$.shadow&&w.push($.shadow),$}function G(r,T,k,X,K,$,ue,fe){let pe=124+r*8;o[pe]=T,o[pe+1]=k,o[pe+2]=X,o[pe+3]=K,o[pe+4]=$,o[pe+5]=ue,o[pe+6]=fe,o[pe+7]=0}function H(){for(E.length=0,Fe=0,Ae=0;b&&p&&E.length<4;)E.push(t.createQuery())}function Z(){let r=ie(t,`${ee}${xe}${mr}`,`${ee}${xe}${Ke}${De}${pr}`,Xe),T=t.createBuffer();return t.bindBuffer(t.UNIFORM_BUFFER,T),t.bufferData(t.UNIFORM_BUFFER,o.byteLength,t.DYNAMIC_DRAW),t.bindBufferBase(t.UNIFORM_BUFFER,0,T),ne=!1,w.push(r),{ubo:T,post:Mt(t,l),shadows:_t(t,1024),floor:{program:r,mesh:Ye(t,ht())}}}function re(r){r.gpu(),i.reflection&&(n.mirror=At(t),w.push(n.mirror.program))}function V(r,T){let k=h;C=!1,setTimeout(()=>{k===h&&!_&&!t.isContextLost()&&s.fail(r,T)},100)}async function de(){let r=t.getExtension("KHR_parallel_shader_compile"),T=({program:k})=>!t.getProgramParameter(k,r.COMPLETION_STATUS_KHR);for(;r&&!t.isContextLost()&&(w.some(T)||n.post.programs.some(T));)await new Promise(k=>{setTimeout(k,8)})}function Re(){try{for(n.post.finish();w.length;)Ge(t,w.shift());return!0}catch(r){return V("shader",r),!1}}function ye(){e.width=Math.max(1,Math.round(J*q)),e.height=Math.max(1,Math.round(Q*q)),i.width=J,i.height=Q,i.ratio=q,y.resize(J,Q);let r=Math.min(1,Math.sqrt(ur/(J*Q*q*q)));ve=Math.max(1,Math.round(J*q*r)),se=Math.max(1,Math.round(Q*q*r)),i.renderWidth=ve,i.renderHeight=se}function he(){return n.shadows.make()&&(P=!0,L=!0),i.mist&&i.mist.make(),n.post.resize(ve,se)?!0:(V("targets"),!1)}function Me(){clearTimeout(W),O||(W=setTimeout(()=>{C&&[n.post,n.shadows,n.mirror,i.mist].forEach(r=>r&&r.release())},hr))}function me(){clearTimeout(B),x&&O&&(B=setTimeout(()=>s.fail("lost"),dr))}function Te(){d=i.colors,Y=st(i.colors,i.dark),i.studio=Y;let r=Math.max(...Y.backdrop);for(let T=0;T<3;T++)j[T]=Y.backdrop[T]/(1+r);Je()}function Je(){n&&Y&&(n.shadows.fit(Y.light.direction,i.bounds.center,i.bounds.radius),P=!0,L=!0)}function Ue(){t.bindBuffer(t.UNIFORM_BUFFER,n.ubo),t.bufferData(t.UNIFORM_BUFFER,o,t.DYNAMIC_DRAW)}function zt(){let{mirror:r}=n;i.reflected=r.aim(y,i.reflection,ve,se)&&r.begin(ve,se),i.reflected&&(o.set(r.view,0),o.set(r.projection,16),o.set(r.viewProj,32),o[65]=r.eye,o[219]=0,Ue(),z=r.planes,c.draw("reflection"),r.end(),o.set(y.view,0),o.set(y.projection,16),o.set(y.viewProj,32),o[65]=y.eye[1],o[219]=Oe()?1:0,Ue())}function Gt(){let{shadows:r}=n;z=[],t.enable(t.CULL_FACE),t.cullFace(t.BACK),c.settled&&L&&(r.begin(!0),c.settled(),L=!1),r.begin(!1,!!c.settled),c.draw("shadow"),t.disable(t.POLYGON_OFFSET_FILL),P=!1}function et(r){let{light:T,env:k}=Y,X=ve,K=se,{floor:$}=i;o.set(y.view,0),o.set(y.projection,16),o.set(y.viewProj,32),o.set(n.shadows.viewProj,48),o[64]=y.eye[0],o[65]=y.eye[1],o[66]=y.eye[2],o[67]=r,o[68]=T.direction[0],o[69]=T.direction[1],o[70]=T.direction[2],o[71]=T.intensity,o[72]=T.color[0],o[73]=T.color[1],o[74]=T.color[2],o[75]=n.shadows.penumbra,o[76]=X,o[77]=K,o[78]=1/X,o[79]=1/K,o[80]=1/n.shadows.size,o[81]=.001,o[82]=n.shadows.ok?1:0,o[83]=T.shadow,o.set(k,84),o[156]=Y.backdrop[0],o[157]=Y.backdrop[1],o[158]=Y.backdrop[2],o[159]=i.dark?1:0,o[160]=Y.fog[0],o[161]=Y.fog[1],o[162]=Y.fog[2],o[163]=i.fog,o[164]=$.height,o[165]=$.pool,o[166]=Y.pool,o[167]=i.lightCount,o[168]=$.footprint[0],o[169]=$.footprint[1],o[170]=$.footprint[2],o[171]=$.footprint[3],o[172]=$.contact,o[173]=$.reach,o[174]=$.shadowReach,o[175]=0,o[176]=Y.exposure,o[177]=i.still?1:0,o[178]=n.shadows.texel*2.5,o[179]=0,o.set(Y.sh,180),o[219]=0,Oe()&&i.mist.aim(o,216),Ue()}let Oe=()=>!!(i.mist&&i.mist.ok);function Ht(r,T){o.set(r,48),Ue(),T(),o.set(n.shadows.viewProj,48),Ue()}function tt(){let{floor:r}=n;t.useProgram(r.program.program),t.uniform1f(r.program.uniforms.uSize,i.bounds.radius*40),dt(t,r.mesh)}function jt(){return!p||Fe-Ae>=E.length?!1:(t.beginQuery(p.TIME_ELAPSED_EXT,E[Fe%E.length]),Fe+=1,!0)}function $t(){for(;Ae<Fe&&t.getQueryParameter(E[Ae%E.length],t.QUERY_RESULT_AVAILABLE);){let r=E[Ae%E.length],T=t.getParameter(p.GPU_DISJOINT_EXT),k=t.getQueryParameter(r,t.QUERY_RESULT)/1e6;Ae+=1,T||(b.gpu[b.gpuCount%Se]=k,b.gpuCount+=1)}}function Wt(r){let T=b?performance.now():0,k=ae?r-ae:0,X=ae&&Ne?Math.min(k,fr)/1e3:1/60;$t(),ae=r,i.passed=X,S=!1;let K=y.update(X);te&&c.hover&&(y.ray(te.x,te.y,te.origin,te.direction),c.hover(te.origin,te.direction)),ne||(et(r/1e3),ne=!0);let $=c.update?c.update(X,r/1e3):!1;if(w.length&&!Re()||!he()){S=!0;return}let ue=jt();if(et(r/1e3),P&&n.shadows.ok&&c.draw&&Gt(),n.shadows.bind(Xe.uShadowMap,Xe.uShadowDepth),z=[],Oe()&&(i.mist.prepare(Y.light.direction,Ht),i.mist.draw()),i.reflection&&c.draw&&zt(),n.post.begin(j),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.enable(t.CULL_FACE),t.cullFace(t.BACK),t.disable(t.BLEND),!Oe()&&!c.drawsFloor&&tt(),z=Ie(lr,y.viewProj),c.draw("color"),t.disable(t.BLEND),t.depthMask(!0),M.exposure=Y.exposure,M.bloom=i.dark?.085:.035,M.vignette=i.dark?.32:.04,M.seed=r%997/997*61,n.post.end(e.width,e.height,M),c.overlay&&(t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),c.overlay(e.width,e.height),t.disable(t.BLEND)),ue&&t.endQuery(p.TIME_ELAPSED_EXT),S=S||K||$,Ne=S,b){let fe=b.count%Se;b.intervals[fe]=k,b.cpu[fe]=performance.now()-T,b.draws[fe]=b.drawCalls,b.drawCalls=0,b.count+=1}N||(N=!0,R({type:"ready",id:F}))}if(b){let{drawArrays:r,drawElements:T,drawArraysInstanced:k,drawElementsInstanced:X}=t;t.drawArrays=(K,$,ue)=>{b.drawCalls+=1,r.call(t,K,$,ue)},t.drawElements=(K,$,ue,fe)=>{b.drawCalls+=1,T.call(t,K,$,ue,fe)},t.drawArraysInstanced=(K,$,ue,fe)=>{b.drawCalls+=1,k.call(t,K,$,ue,fe)},t.drawElementsInstanced=(K,$,ue,fe,pe)=>{b.drawCalls+=1,X.call(t,K,$,ue,fe,pe)}}function qe(r,T){return r.length?r[Math.min(r.length-1,Math.floor(T*r.length))]:0}function ge(r,T){let k=Array.from(r.subarray(0,Math.min(T,Se))).filter(X=>X>0).sort((X,K)=>X-K);return{frames:k.length,median:qe(k,.5),p95:qe(k,.95),p99:qe(k,.99),max:k.length?k[k.length-1]:0,over16:k.filter(X=>X>17.5).length,over33:k.filter(X=>X>34).length}}function Xt(){return{id:F,renderer:Ze(t),canvas:[e.width,e.height],render:[ve,se],interval:ge(b.intervals,b.count),cpu:ge(b.cpu,b.count),gpu:ge(b.gpu,b.gpuCount),draws:ge(b.draws,b.count).median,caps:l,state:{started:D,visible:O,dirty:S,lost:x,ready:N}}}function rt(){y.setStill(i.still),c.motion&&A!==i.still&&c.motion(),A=i.still}function qt(){ye(),!(!Re()||!he())&&(d!==i.colors&&(Te(),c.theme()),c.resize&&c.resize(J,Q),rt(),Je(),ae=0,D=!0,C=!0,Me(),i.redraw())}async function ot(){let r=h+=1;try{if(n=n||Z(),c)a.restore(),w.push(...a.programs),re(c);else{let{module:T,glyphs:k,init:X,loaded:K}=u;a=Nt(t,k),w.push(...a.programs),y=Tt(typeof T.camera=="function"?T.camera(J):T.camera),y.setStill(i.still),Object.assign(i,{camera:y,text:a,atlas:k}),Te(),A=i.still;let $=T.default(i,X,K);re($),c=$}U.splice(0).forEach(T=>c.message(T)),await de(),r===h&&!_&&!t.isContextLost()&&qt()}catch(T){t.isContextLost()||V("error",T)}}e.addEventListener("webglcontextlost",r=>{_||(r.preventDefault(),x=!0,C=!1,N=!1,w.length=0,R({type:"lost",id:F}),me())}),e.addEventListener("webglcontextrestored",()=>{if(_){Ve();return}x=!1,me(),f(),H(),n=null,u&&ot()});function Ve(){let r=t.getExtension("WEBGL_lose_context");r&&r.loseContext()}try{t.isContextLost()||(H(),n=Z())}catch(r){if(!t.isContextLost())throw r}return{async start(r,T,k,X){u={module:r,glyphs:T,init:k,loaded:X},t.isContextLost()||await ot()},wants(){return C&&O&&S&&J>0},due(r){return r-Pe>=sr},frame(r){Pe=r;try{Wt(r)}catch(T){t.isContextLost()||V("error",T)}},state(){return c&&c.state?c.state():null},receive(r){switch(r.type){case"resize":J=Math.max(1,r.width),Q=Math.max(1,r.height),q=r.ratio||1,D&&(ye(),c.resize&&c.resize(J,Q),i.redraw());break;case"visible":O=r.visible,ae=0,Me(),me(),O&&i.redraw();break;case"theme":i.colors=r.colors,i.dark=r.dark,D&&(Te(),c.theme(),i.redraw());break;case"motion":i.still=r.still,D&&(rt(),i.redraw());break;case"input":D&&Yt(r);break;case"scene":c?(c.message(r.message),i.redraw()):U.push(r.message);break;case"debug":if(r.action==="report"&&b)R({type:"debug",id:F,report:Xt()});else if(r.action==="reset"&&b)b.count=0,b.gpuCount=0;else if(r.action==="lose"){let T=t.getExtension("WEBGL_lose_context");T&&(T.loseContext(),setTimeout(()=>T.restoreContext(),r.after||500))}break;default:}},dispose(){_=!0,C=!1,clearTimeout(B),clearTimeout(W),c&&c.dispose&&c.dispose(),Ve()}};function Vt(r){return r.kind==="down"?v.id!==null?(c.release(!0),y.input({kind:"down",pointerId:v.id,x:v.x,y:v.y,t:v.t}),I.add(v.id),v.id=null,!1):I.size||(y.ray(r.x,r.y,v.origin,v.direction),!c.press(v.origin,v.direction,r.pointer))?!1:(v.id=r.pointerId,v.x=r.x,v.y=r.y,v.t=r.t,!0):v.id===null||r.pointerId!==v.id?!1:(r.kind==="move"?(v.x=r.x,v.y=r.y,v.t=r.t,y.ray(r.x,r.y,v.origin,v.direction),c.drag(v.origin,v.direction)):(r.kind==="up"||r.kind==="cancel")&&(v.id=null,c.release(r.kind==="cancel")),!0)}function Yt(r){if(c.press){if(Vt(r)){i.redraw();return}r.kind==="down"?I.add(r.pointerId):(r.kind==="up"||r.kind==="cancel")&&I.delete(r.pointerId)}if(r.kind==="down"?m={x:r.x,y:r.y,t:r.t,moved:!1}:r.kind==="move"&&m&&(m.moved=m.moved||Math.hypot(r.x-m.x,r.y-m.y)>6),r.kind==="move"&&!r.buttons&&r.pointer!=="touch"?(te=te||{x:0,y:0,origin:new Float32Array(3),direction:new Float32Array(3)},te.x=r.x,te.y=r.y):r.kind==="leave"&&(te=null,c.hover&&c.hover(null,null)),r.kind==="up"&&m&&!m.moved&&r.t-m.t<500&&c.tap){let T=new Float32Array(3),k=new Float32Array(3);y.ray(r.x,r.y,T,k),c.tap(T,k)}(r.kind==="up"||r.kind==="cancel")&&(m=null),y.input(r.kind==="cancel"?{...r,kind:"up"}:r),i.redraw()}}var wr={qlearning:()=>import("./chunks/qlearning-DGBTWNQ3.js"),boids:()=>import("./chunks/boids-5NMKQTM2.js"),mlp:()=>import("./chunks/mlp-3RQS7SFP.js"),search:()=>import("./chunks/search-OWHI6W5F.js"),specgaming:()=>import("./chunks/specgaming-JYJ45EXM.js"),logreg:()=>import("./chunks/logreg-ZL4WOXPM.js"),collapse:()=>import("./chunks/collapse-SGNQIEUG.js"),drift:()=>import("./chunks/drift-CX7CY4CV.js"),river:()=>import("./chunks/river-BADHQCOG.js")};function Er(e){let s=new Map,R=[],t=null,l=0,p=typeof requestAnimationFrame=="function"?w=>requestAnimationFrame(w):w=>setTimeout(()=>w(performance.now()),1e3/60);function f(){if(!l){for(let w=0;w<R.length;w++)if(R[w].wants()){l=p(F);return}}}function F(w){l=0;for(let M=0;M<R.length;M++){let U=R[M];if(U.wants()&&U.due(w))try{U.frame(w)}catch(u){j(U.id,"error",u)}}f()}function o(w){let M=s.get(w);return M&&(s.delete(w),R.splice(R.indexOf(M),1)),M}function j(w,M,U){let u=o(w),n=null;if(u){U&&console.warn(`3D figure: ${U.message}`);try{n=u.state()}catch{}try{u.dispose()}catch{}e({type:"fail",id:w,reason:M,state:n})}}function b({scene:w,font:M},U=!1){return t=t||kt(M),Promise.all([wr[w]().then(async u=>[u,U&&u.load?await u.load():null]),t])}async function E(w){let{id:M}=w,U=null;try{U=gt(w.canvas,{...w,schedule:f,fail:(u,n)=>j(M,u,n)},e)}catch{U=null}if(!U){e({type:"fail",id:M,reason:"context"});return}U.id=M,s.set(M,U),R.push(U);try{let[[u,n],c]=await b(w,!0);s.get(M)===U&&await U.start(u,c,w.init,n)}catch(u){j(M,"error",u)}}return function(M){if(M.type==="prepare"){b(M).catch(()=>{});return}if(M.type==="create"){E(M);return}if(M.type==="dispose"){let u=o(M.id);u&&u.dispose();return}let U=s.get(M.id);if(U){try{U.receive(M)}catch(u){j(M.id,"error",u)}f()}}}if(typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope){let e=Er(s=>self.postMessage(s));self.onmessage=s=>e(s.data)}export{Er as createRuntime};
