import{a as ce,b as be,d as ge,e as et,f as Ve,g as Ke,h as ut,i as qt}from"./chunks/chunk-O5JKG3QV.js";import{a as Gt,c as Ht}from"./chunks/chunk-KDK4LOVE.js";import{A as je,B as Ae,H as Vt,a as le,d as Ue,e as Nt,f as Ot,g as ct,h as kt,n as Je,o as De,p as fe,q as jt,r as st,s as zt,t as $t,u as Xt,v as vt,w as Wt,z as _e}from"./chunks/chunk-EFCOK3TV.js";function Yt(e,i=new Set){return ArrayBuffer.isView(e)?i.add(e.buffer):e&&typeof e=="object"&&Object.values(e).forEach(R=>Yt(R,i)),i}async function Qt(e,i,R){let t=[...i.keys()],f=new Map,h=[],p=Math.max(0,Math.min(4,t.length-1,(navigator.hardwareConcurrency||1)-2)),M=b=>i.get(b)();async function o(b){for(;t.length;){let c=t.shift();f.set(c,await b(c))}}async function N(){let b=R();h.push(b),await o(c=>new Promise((l,S)=>{b.onmessage=({data:_})=>_.error?S(new Error(_.error)):l(_.made),b.onerror=_=>{_.preventDefault(),S(new Error(_.message))},b.postMessage({type:"part",scene:e,name:c})}))}try{let b=Array.from({length:p},()=>N().catch(()=>{}));await o(M),await Promise.race([Promise.all(b),new Promise(c=>{setTimeout(c,6e3)})]);for(let c of i.keys())f.has(c)||f.set(c,await M(c))}finally{h.forEach(b=>b.terminate())}return Object.fromEntries(f)}function Kt(e,i,R,t){let f=[...i.keys()],h=null;function p(){h&&(h.terminate(),h=null)}function M(){f.length?h.postMessage({type:"part",scene:e,name:f.shift(),later:!0}):p()}if((navigator.hardwareConcurrency||1)>2)try{h=R(),h.onmessage=({data:o})=>{o.error?p():(t(o.name,o.made),M())},h.onerror=o=>{o.preventDefault(),p()},M()}catch{p()}return p}async function Zt(e,i,R){try{let t=e.get(i);if(typeof t!="function")throw new Error(`no part ${i}`);let f=await t();R({name:i,made:f},[...Yt(f)])}catch(t){R({name:i,error:t.message||"failed"})}}var Jt=3.5,gt=.2,er=.1,tr=1.18,rr=3.2;function or(e,i,R,t,f){let h=e[3]*i+e[7]*R+e[11]*t+e[15];f[0]=(e[0]*i+e[4]*R+e[8]*t+e[12])/h,f[1]=(e[1]*i+e[5]*R+e[9]*t+e[13])/h,f[2]=(e[2]*i+e[6]*R+e[10]*t+e[14])/h}function nr({target:e=[0,0,0],points:i=[[-1,-1,-1],[1,1,1]],margin:R=.9,azimuth:t=0,elevation:f=.6,minElevation:h=.1,maxElevation:p=1.45,fov:M=.62,sway:o=.14,period:N=24,nearest:b=.42,farthest:c=1.7,roam:l=null}={}){let S=Math.max(...i.map(A=>Math.hypot(A[0]-e[0],A[1]-e[1],A[2]-e[2]))),_={azimuth:t,elevation:f,distance:1},T={azimuth:t,elevation:f,distance:1},U={azimuth:t,elevation:f,distance:1},m=new Map,u=new Float32Array(3),a=Float32Array.from(e),v=Float32Array.from(e),x=Float32Array.from(e),F=Float32Array.of(0,1,0),E=new Float32Array(3),s=new Float32Array(3),w=new Float32Array(3),k=!1,O=Jt,P=0,ne=0,Z=0,z=0,j={width:1,height:1},G={min:.5,max:1.8},W={view:le(),projection:le(),viewProj:le(),inverse:le(),eye:u,center:a,fov:M,near:.1,far:100,subject:null,look:null,first:new Float32Array(3),get azimuth(){return U.azimuth+ee()},get elevation(){return U.elevation},get distance(){return U.distance},setStill(A){k=A},resize:te,update:Le,input:Fe,ray:pe,home:Re};function ee(){return o*P*Math.sin(2*Math.PI*ne/N)}function J(){let A=Math.cos(_.elevation),D=-A*Math.sin(_.azimuth),V=-Math.sin(_.elevation),C=-A*Math.cos(_.azimuth),Y=Math.hypot(C,D)||1,$=-C/Y,Q=D/Y;return{fx:D,fy:V,fz:C,rx:$,rz:Q,ux:-V*Q,uy:Q*D-$*C,uz:V*$}}function se(A,D,V,C){let Y=Math.tan(M/2),$=1/0,Q=-1/0,K=1/0,y=-1/0;for(let n=0;n<i.length;n++){let B=i[n][0]-V[0]+C.fx*A,L=i[n][1]-V[1]+C.fy*A,H=i[n][2]-V[2]+C.fz*A,q=B*C.fx+L*C.fy+H*C.fz;if(q<=.01)return null;let oe=(B*C.rx+H*C.rz)/(q*Y*D),he=(B*C.ux+L*C.uy+H*C.uz)/(q*Y);$=Math.min($,oe),Q=Math.max(Q,oe),K=Math.min(K,he),y=Math.max(y,he)}return[$,Q,K,y]}function te(A,D){let V=A/D,C=J(),Y=Float32Array.from(e),$=.01,Q=S*40;for(let n=0;n<3;n++){$=.01,Q=S*40;for(let oe=0;oe<40;oe++){let he=($+Q)/2,g=se(he,V,Y,C);g&&Math.max(-g[0],g[1],-g[2],g[3])<=R?Q=he:$=he}let B=se(Q,V,Y,C),L=Math.tan(M/2)*Q,H=(B[0]+B[1])/2*L*V,q=(B[2]+B[3])/2*L;Y[0]+=C.rx*H+C.ux*q,Y[1]+=C.uy*q,Y[2]+=C.rz*H+C.uz*q}for(let n=0;n<3;n++)a[n]+=Y[n]-v[n],x[n]+=Y[n]-v[n],v[n]=Y[n];let K=Q,y=K/_.distance;j={width:A,height:D},_.distance=K,T.distance*=y,U.distance*=y,G={min:K*b,max:K*c},W.first[0]=v[0]-C.fx*K,W.first[1]=v[1]-C.fy*K,W.first[2]=v[2]-C.fz*K,W.near=Math.max(.01,K-S*3),W.far=K+S*60}function re(){let A=ee();U.azimuth+=A,T.azimuth+=A,P=0,O=0}function Re(){re(),T.azimuth=_.azimuth,T.elevation=_.elevation,T.distance=_.distance,x.set(v),Z=0}function ze(A,D){T.azimuth-=A/j.width*Math.PI*1.15,T.elevation=De(T.elevation+D/j.height*Math.PI*.6,h,p)}function Ee(A,D=null,V=null){let C=T.distance;if(T.distance=De(C*A,G.min,G.max),!!l)if(T.distance<C){let Y=D===null?W.subject:ve(D,V),$=D===null?(T.distance-G.min)/(C-G.min):T.distance/C;Y&&[l.x,l.y,l.z].forEach(([Q,K],y)=>{x[y]=De(Y[y]+(x[y]-Y[y])*$,Q,K)})}else{let Y=Math.max(0,_.distance-T.distance)/Math.max(1e-6,_.distance-C);for(let $=0;$<3;$++)x[$]=v[$]+(x[$]-v[$])*De(Y,0,1)}}function ve(A,D){if(pe(A,D,E,s),W.look&&W.look(E,s,w))return w;if(s[1]>-.02)return null;let V=(l.y[0]-E[1])/s[1];return w[0]=De(E[0]+s[0]*V,...l.x),w[1]=l.y[0],w[2]=De(E[2]+s[2]*V,...l.z),w}function Fe(A){switch(A.kind){case"down":return re(),Z=0,m.set(A.pointerId,{x:A.x,y:A.y,vx:0,t:A.t}),m.size===2&&(z=ye()),!0;case"move":{let D=m.get(A.pointerId);if(!D)return!1;if(O=0,m.size===1){let V=Math.max(1,A.t-D.t);ze(A.x-D.x,A.y-D.y),D.vx=(A.x-D.x)/V}if(D.x=A.x,D.y=A.y,D.t=A.t,m.size===2){let V=ye();if(z>0&&V>0){let[C,Y]=m.values();Ee(z/V,(C.x+Y.x)/2,(C.y+Y.y)/2)}z=V}return!0}case"up":{let D=m.get(A.pointerId);return D&&m.size===1&&!k&&A.t-D.t<60&&(Z=De(-D.vx*1e3/j.width*Math.PI*1.15,-4,4)),m.delete(A.pointerId),z=0,O=0,!0}case"wheel":return re(),Ee(Math.exp(De(A.delta,-400,400)*.0016),A.x,A.y),!0;case"key":return re(),A.key==="ArrowLeft"?T.azimuth+=gt:A.key==="ArrowRight"?T.azimuth-=gt:A.key==="ArrowUp"?T.elevation=De(T.elevation+er,h,p):A.key==="ArrowDown"?T.elevation=De(T.elevation-er,h,p):A.key==="+"||A.key==="="?Ee(1/tr):A.key==="-"||A.key==="_"?Ee(tr):(A.key==="0"||A.key==="Home")&&Re(),!0;default:return!1}}function ye(){let A=0,D=0,V=!0,C=0;return m.forEach(Y=>{V?(A=Y.x,D=Y.y,V=!1):C=Math.hypot(Y.x-A,Y.y-D)}),C}function Le(A){let D=m.size>0,V=!1;if(Z&&!D){let $=Math.exp(-rr*A);T.azimuth+=Z*(1-$)/rr,Z*=$,Math.abs(Z)<.01&&(Z=0),V=!0}if(k)U.azimuth=T.azimuth,U.elevation=T.elevation,U.distance=T.distance,a.set(x),P=0;else{let $=D?16:7;U.azimuth=Je(U.azimuth,T.azimuth,$,A),U.elevation=Je(U.elevation,T.elevation,$,A),U.distance=Je(U.distance,T.distance,$,A),V=V||Math.abs(U.azimuth-T.azimuth)>1e-4||Math.abs(U.elevation-T.elevation)>1e-4||Math.abs(U.distance-T.distance)>1e-4*T.distance;for(let Q=0;Q<3;Q++)a[Q]=Je(a[Q],x[Q],$,A),V=V||Math.abs(a[Q]-x[Q])>1e-4;V||(Object.assign(U,T),a.set(x)),O+=A,!D&&O>Jt&&o>0&&(P=Math.min(1,P+A/2.5),ne+=A,V=!0)}let C=U.azimuth+ee(),Y=Math.cos(U.elevation);return u[0]=a[0]+U.distance*Y*Math.sin(C),u[1]=a[1]+U.distance*Math.sin(U.elevation),u[2]=a[2]+U.distance*Y*Math.cos(C),ct(W.view,u,a,F),Nt(W.projection,M,j.width/j.height,W.near,W.far),Ue(W.viewProj,W.projection,W.view),kt(W.inverse,W.viewProj),V}function pe(A,D,V,C){let Y=2*A/j.width-1,$=1-2*D/j.height;or(W.inverse,Y,$,-1,V),or(W.inverse,Y,$,1,C),C[0]-=V[0],C[1]-=V[1],C[2]-=V[2];let Q=Math.hypot(C[0],C[1],C[2])||1;C[0]/=Q,C[1]/=Q,C[2]/=Q}return W}function qe(e,i){return e.map(([R,t],f)=>{let[h,p]=e[(f+1)%e.length],[M,o]=[t-p,h-R],N=-(M*R+o*t),b=[0,4,8,12].map(l=>M*i[l]+o*i[l+1]+N*i[l+3]),c=Math.hypot(b[0],b[1],b[2])||1;return b.map(l=>l/c)})}function ft(e,i,R,t,f){for(let h=0;h<e.length;h++){let p=e[h];if(p[0]*i+p[1]*R+p[2]*t+p[3]<-f)return!1}return!0}function tt(e,i,R,t,f,h,p,M){let o=i[3]*f+i[7]*h+i[11]*p+i[15];if(!(o<-M)){if(o-M<=.02){e[0]=0,e[1]=0,e[2]=R,e[3]=t;return}for(let N=0;N<2;N++){let b=i[N]*f+i[N+4]*h+i[N+8]*p+i[N+12],c=M*Math.hypot(i[N],i[N+4],i[N+8]),[l,S]=[b-c,b+c],_=N?t:R;e[N]=Math.min(e[N],(l/(l>0?o+M:o-M)*.5+.5)*_-1),e[N+2]=Math.max(e[N+2],(S/(S>0?o-M:o+M)*.5+.5)*_+1)}}}function ar(e){let i=[...e].sort((t,f)=>t[0]-f[0]||t[1]-f[1]),R=t=>{let f=[];return t.forEach(h=>{for(;f.length>1;){let[p,M]=f.slice(-2);if((M[0]-p[0])*(h[1]-p[1])-(M[1]-p[1])*(h[0]-p[0])>0)break;f.pop()}f.push(h)}),f.pop(),f};return[...R(i),...R(i.reverse())]}var wt=2,dt=24,lt=.05,Hr=`${ce}
uniform vec2 uCorners[${dt}];
void main() {
gl_Position = vec4(uCorners[gl_VertexID], 1.0, 1.0);
}
`;function ir(e){let i=fe(e,Hr,Ke),R=e.createVertexArray(),t=new Float32Array(dt*2),f=le(),h=0,p=null,M=null,o=null,N={program:i,view:le(),projection:le(),viewProj:le(),eye:0,planes:[],make:T,aim:l,begin:u,end:a,release:U};function b(v,x){let{view:F,projection:E,viewProj:s}=N,w=v.view;f[5]=-1,f[13]=2*x,Ue(F,w,f),E.set(v.projection);let k=-w[4],O=-w[5],P=-w[6],ne=w[4]*x+w[12],Z=w[5]*x+w[13],z=w[6]*x+w[14],j=-(k*ne+O*Z+P*z),G=E,W=(Math.sign(k)+G[8])/G[0],ee=(Math.sign(O)+G[9])/G[5],J=(1+G[10])/G[14],se=2/(k*W+O*ee-P+j*J);G[2]=k*se,G[6]=O*se,G[10]=P*se+1,G[14]=j*se,Ue(s,E,F),N.eye=2*x-v.eye[1]}function c(v,{height:x,area:[F,E,s,w],swell:k,bend:O},P,ne){let Z=[],[z,j]=[2*O+8/P,2*O+8/ne],G=([W,ee,J])=>[-1,1].forEach(se=>[-1,1].forEach(te=>Z.push([W/J+se*z,ee/J+te*j])));return[x-k,x+k].forEach(W=>{let ee=[[F,E],[s,E],[s,w],[F,w]].map(([J,se])=>[0,1,3].map(te=>v[te]*J+v[te+4]*W+v[te+8]*se+v[te+12]));ee.forEach((J,se)=>{let te=ee[(se+1)%4];J[2]>=lt&&G(J),J[2]>=lt!=te[2]>=lt&&G(J.map((re,Re)=>re+(te[Re]-re)*(lt-J[2])/(te[2]-J[2])))})}),ar(Z)}function l(v,x,F,E){let s=c(v.viewProj,x,F,E);return h=Math.min(dt,s.length),h<3||[0,1].some(w=>s.every(k=>k[w]<-1)||s.every(k=>k[w]>1))?!1:(b(v,x.height),t.set(s.slice(0,dt).flat()),N.planes=[[0,1,0,-x.height],...qe(s,N.viewProj),...qe([[-1,-1],[1,-1],[1,1],[-1,1]],N.viewProj)],!0)}function S(v,x){e.activeTexture(e.TEXTURE0+wt);let F=_e(e,{width:v,height:x,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE}),E=je(e,e.DEPTH_COMPONENT24,v,x),s=Ae(e,F,E);return{texture:F,depth:E,framebuffer:s,width:v,height:x}}function _(v,x,F){let E=Math.max(1,Math.round(v/2)),s=Math.max(1,Math.round(x/2));p&&(p.width!==E||p.height!==s)&&U(),p=p||S(E,s),F&&(M=M||S(E,s));let w=F?M:p;return w.framebuffer?w:null}function T(v,x,F){_(v,x,!1),F&&_(v,x,!0)}function U(){[p,M].forEach(v=>{v&&(e.deleteFramebuffer(v.framebuffer),e.deleteTexture(v.texture),e.deleteRenderbuffer(v.depth))}),p=null,M=null}function m(v){let{width:x,height:F}=p,E=[x,F,0,0];return v((s,w,k,O,P)=>{P&&ft(N.planes,s,w,k,O)&&tt(E,N.viewProj,x,F,s,w,k,O)},()=>{}),[Math.max(0,Math.floor(E[0])),Math.max(0,Math.floor(E[1])),Math.min(x,Math.ceil(E[2])),Math.min(F,Math.ceil(E[3]))]}function u(v,x,F=!1,E=null){let s=_(v,x,F);if(!s)return!1;if(e.activeTexture(e.TEXTURE0+wt),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,s.framebuffer),e.viewport(0,0,s.width,s.height),E){let[w,k,O,P]=o||[0,0,s.width,s.height];return w<O&&k<P&&(e.depthMask(!0),e.bindFramebuffer(e.READ_FRAMEBUFFER,M.framebuffer),e.blitFramebuffer(w,k,O,P,w,k,O,P,e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)),o=m(E),e.disable(e.BLEND),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.enable(e.CULL_FACE),e.cullFace(e.BACK),e.frontFace(e.CW),!0}return o=null,e.clearColor(0,0,0,0),e.depthMask(!0),e.clearDepth(0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.clearDepth(1),e.disable(e.BLEND),e.enable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.depthFunc(e.ALWAYS),e.colorMask(!1,!1,!1,!1),e.useProgram(i.program),e.uniform2fv(i.uniforms.uCorners,t),e.bindVertexArray(R),e.drawArrays(e.TRIANGLE_FAN,0,h),e.colorMask(!0,!0,!0,!0),e.depthFunc(e.LEQUAL),e.enable(e.CULL_FACE),e.cullFace(e.BACK),e.frontFace(e.CW),!0}function a(){e.frontFace(e.CCW),e.disable(e.BLEND),e.depthMask(!0),e.activeTexture(e.TEXTURE0+wt),e.bindTexture(e.TEXTURE_2D,p.texture)}return N}var Tt={uPlate:17,uPlateDepth:18,uMean:19,uLeft:20,uNearest:21,uThen:qt,uPicture:26},rt={...Tt,uDim:22,uSettledMap:23,uSettledDepth:24},sr=[rt.uSettledMap,rt.uSettledDepth],Oe=4,Pe=16,jr=40,zr=3,cr=16,xt=[.012,.1,.15],Ft=`
uniform highp sampler2DArray uPlate;
uniform highp sampler2DArray uPlateDepth;
uniform highp sampler2D uMean;
uniform highp sampler2D uLeft;
uniform highp sampler2D uNearest;
float most(vec3 c) {
return max(max(c.r, c.g), c.b);
}
vec3 decoded(vec3 c) {
return c / max(1.0 - most(c), 1e-3);
}

float into(float depth) {
return (uProj[3][2] / (depth * 2.0 - 1.0 + uProj[2][2]) - uMist.x) * uMist.y;
}
#ifdef MIST
uniform highp sampler3D uThen;

vec3 drifted(vec3 c, float deep) {
vec3 q = vec3(gl_FragCoord.xy * uViewport.zw, deep - 0.5 / uMist.z);
vec4 clear = vec4(0.0, 0.0, 0.0, 1.0);
float there = clamp(deep * uMist.z, 0.0, 1.0);
vec4 then = mix(clear, textureLod(uThen, q, 0.0), there);
vec4 now = mix(clear, textureLod(uAir, q, 0.0), there);
return max(c - then.rgb, 0.0) * now.a / max(then.a, 0.01) + now.rgb;
}
#endif

vec3 plated(vec3 c, float depth, vec3 left) {
c = decoded(c) * left;
#ifdef MIST
float deep = into(depth);
if (deep > 0.0) {
c = drifted(c, deep);
}
#endif
return c / (1.0 + most(c));
}

vec2 aside(int i) {
return i % 2 == 0 ? uSamples[i / 2].xy : uSamples[i / 2].zw;
}
`,ur=`${Ft}
bool buried() {
vec4 plate = uOver.x > 0.5 ? texelFetch(uMean, ivec2(gl_FragCoord.xy), 0) : vec4(0.0);

if (plate.a < 0.5) {
return false;
}
outColor = vec4(plate.rgb, 1.0);
return true;
}
void among() {

vec2 slope = vec2(dFdx(gl_FragCoord.z), dFdy(gl_FragCoord.z));
if (uOver.x > 0.5) {
ivec2 p = ivec2(gl_FragCoord.xy);
float nearest = texelFetch(uNearest, p, 0).r;
if (gl_FragCoord.z + 0.5 * (abs(slope.x) + abs(slope.y)) > nearest) {
vec4 before = vec4(0.0);
for (int i = 0; i < 4; i++) {
if (gl_FragCoord.z + dot(slope, aside(i)) > texelFetch(uPlateDepth, ivec3(p, i), 0).r) {
before += vec4(texelFetch(uPlate, ivec3(p, i), 0).rgb, 1.0);
}
}

if (before.a > 0.0) {
outColor.rgb = mix(outColor.rgb, plated(before.rgb / before.a, nearest, texelFetch(uLeft, p, 0).rgb), 0.25 * before.a);
}
}
}
}
`,yt=`
uniform highp sampler2D uPicture;
void main() {
outColor = texelFetch(uPicture, ivec2(gl_FragCoord.xy), 0);
}
`,ht=`${ce}
layout(location = 0) in vec4 aArea;
uniform vec2 uStep;
uniform float uFar;
void main() {
gl_Position = vec4(mix(aArea.xy, aArea.zw, vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1))) * uStep - 1.0, uFar, 1.0);
}
`,$r=e=>`${ce}${e?`#define MIST
uniform highp sampler3D uAir;
`:""}${be}${Ft}
out vec4 outColor;
void main() {
ivec2 p = ivec2(gl_FragCoord.xy);
vec3 left = texelFetch(uLeft, p, 0).rgb;
vec3 sum = vec3(0.0);
for (int i = 0; i < 4; i++) {
sum += plated(texelFetch(uPlate, ivec3(p, i), 0).rgb, texelFetch(uPlateDepth, ivec3(p, i), 0).r, left);
}
outColor = vec4(sum * 0.25, 1.0);
}
`,Xr=`${ce}
out vec4 outColor;
${yt}`,Wr=`${ce}${be}${ge}
uniform highp sampler2DArray uPlateDepth;
uniform highp sampler2D uDim;
uniform sampler2DShadow uSettledMap;
uniform sampler2D uSettledDepth;
uniform mat4 uToLight;
out vec4 outColor;
void main() {
ivec2 pixel = ivec2(gl_FragCoord.xy);
vec3 lift = (uLightViewProj * vec4(0.0, uMisc.z, 0.0, 0.0)).xyz * 0.5 - vec3(0.0, 0.0, uShadow.y);
vec3 at[4];
float angle = ign(gl_FragCoord.xy) * 6.2831853;
mat2 spin = mat2(cos(angle), sin(angle), -sin(angle), cos(angle));
vec3 found = vec3(0.0);
float light = 1.0;
for (int i = 0; i < 4; i++) {
vec2 aside = i % 2 == 0 ? uSamples[i / 2].xy : uSamples[i / 2].zw;
vec4 q = uToLight * vec4(vec3((gl_FragCoord.xy + aside) * uViewport.zw, texelFetch(uPlateDepth, ivec3(pixel, i), 0).r) * 2.0 - 1.0, 1.0);
at[i] = q.xyz / q.w * 0.5 + 0.5 + lift;
}

for (int i = 0; i < 6; i++) {
vec3 q = at[i & 3];
vec2 p = q.xy + spin * SEEK[i] * 18.0 * uShadow.x;
float d = texture(uShadowDepth, p).r;
found += d < q.z && d < texture(uSettledDepth, p).r ? vec3(1.0, d, q.z) : vec3(0.0);
}
found = vec3(shared(found.xy), shared(found.zz).x);
if (found.x > 0.1) {
float penumbra = clamp((found.z - found.y) / found.x * uLightColor.w * 1.25, 1.4, 20.0) * uShadow.x;
vec2 sum = vec2(0.0);
for (int i = 0; i < 12; i++) {
vec3 p = vec3(at[i & 3].xy + spin * TAPS[i] * penumbra, at[i & 3].z);
sum += vec2(texture(uShadowMap, p), texture(uSettledMap, p));
}
light = sum.y > 0.01 ? min(sum.x / sum.y, 1.0) : 1.0;
}
outColor = vec4(mix(texelFetch(uDim, pixel, 0).rgb, vec3(1.0), clamp(shared(vec2(light)).x, 0.0, 1.0)), 1.0);
}
`,Vr=`${ce}${be}${Ft}
out vec4 outColor;
void main() {
ivec2 p = ivec2(gl_FragCoord.xy);
outColor = vec4(clamp(decoded(texelFetch(uMean, p, 0).rgb) / max(decoded(texelFetch(uPlate, ivec3(p, 0), 0).rgb), vec3(1e-5)), 0.0, 1.0), 1.0);
}
`,qr=`${ce}${be}
uniform highp sampler2DArray uPlate;
uniform highp sampler2DArray uPlateDepth;
uniform vec4 uHigh;
uniform vec4 uDeep;
uniform float uTop;
out vec4 outColor;
void main() {
ivec2 p = ivec2(gl_FragCoord.xy);
vec3 sum = vec3(0.0);
float nearest = 1.0;
float before = 1.0;
for (int i = 0; i < 4; i++) {
sum += texelFetch(uPlate, ivec3(p, i), 0).rgb;
nearest = min(nearest, texelFetch(uPlateDepth, ivec3(p, i), 0).r);
}
for (int i = 0; i < 16; i++) {
ivec2 q = min(p / 2 * 2 + ivec2(i & 1, (i >> 1) & 1), ivec2(uViewport.xy) - 1);
vec4 at = vec4(vec3((vec2(q) + 0.5) * uViewport.zw, texelFetch(uPlateDepth, ivec3(q, i >> 2), 0).r) * 2.0 - 1.0, 1.0);
before *= step(uTop, dot(uHigh, at) / dot(uDeep, at));
}
outColor = vec4(sum * 0.25, before);
gl_FragDepth = nearest;
}
`,Yr=`${ce}
void main() {
float k = float(gl_InstanceID % 16);
vec2 c = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));
float part = (k + 0.5) / 16.0;
gl_Position = vec4((gl_InstanceID < 16 ? vec2(k + c.x * part, c.y) : vec2(k + c.x, 1.0 + c.y * part)) / vec2(16.0, 2.0) * 2.0 - 1.0, 0.0, 1.0);
}
`,Qr=`${ce}
out vec4 outColor;
void main() {
outColor = vec4(1.0);
}
`;function fr(e,i){let R={...rt,uShadowMap:6,uShadowDepth:7,uAir:ut},t={areas:fe(e,ht,Ke),picture:fe(e,ht,$r(i),R),copy:fe(e,ht,Xr,R),cast:fe(e,ht,Wr,R),dim:fe(e,Ve,Vr,R),gather:fe(e,Ve,qr,R),edges:fe(e,Yr,Qr)},f=e.createVertexArray(),h=e.createBuffer(),p=e.createVertexArray(),M=le(),o=le(),N=le(),b=[0,0],c={width:0,height:0,columns:0,rows:0},l=null,S=null,_=0,T=null,U=null,m=null,u=null,a=null,v=null,x=!1,F=0,E=new Uint16Array(0),s=[0,0,0],w={programs:Object.values(t),ok:!1,measured:!1,samples:new Float32Array(Oe*2),step:0,ready:!1,fresh:!0,areas:[],measure:k,shows:O,restart:P,rests:ne,resize:G,release:W,begin:se,dim:Re,gather:ze,cast:pe,mark:A,renew:V,restore:C,read:Q,open:Y,behind:$,dispose:K};e.bindVertexArray(p),e.bindBuffer(e.ARRAY_BUFFER,h),e.enableVertexAttribArray(0),e.vertexAttribDivisor(0,1),e.bindVertexArray(null);function k(){w.measured=!0;let[y,n]=[e.createFramebuffer(),e.createFramebuffer()],B=je(e,e.RGBA8,16,2,Oe);e.activeTexture(e.TEXTURE15);let L=_e(e,{width:16,height:2,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE}),H=new Uint8Array(128);e.bindFramebuffer(e.FRAMEBUFFER,n),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,L,0),e.bindFramebuffer(e.FRAMEBUFFER,y),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,B);let q=e.getParameter(e.SAMPLES)===Oe,oe=(ae,de)=>(e.bindFramebuffer(e.FRAMEBUFFER,y),e.viewport(0,0,16,2),[e.DEPTH_TEST,e.CULL_FACE,e.BLEND].forEach(Me=>e.disable(Me)),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.useProgram(t.edges.program),e.bindVertexArray(f),e.enable(e.SAMPLE_COVERAGE),e.sampleCoverage(ae,de),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,32),e.disable(e.SAMPLE_COVERAGE),e.sampleCoverage(1,!1),e.bindFramebuffer(e.READ_FRAMEBUFFER,y),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,n),e.blitFramebuffer(0,0,16,2,0,0,16,2,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.FRAMEBUFFER,n),e.readPixels(0,0,16,2,e.RGBA,e.UNSIGNED_BYTE,H),Array.from({length:32},(Me,Ce)=>Math.round(H[Ce*4]*Oe/255))),he=(ae,de)=>{let Me=[0,16].map(Ce=>{let Ge=de.slice(Ce,Ce+16).map((He,$e)=>He-ae[Ce+$e]),Ie=Ge.indexOf(1);return Ie>=0&&Ge.every((He,$e)=>He===($e>=Ie?1:0))?Ie/16-.5:null});return Me.includes(null)?null:Me},g=(ae,de)=>{if(de===Oe)return[];for(let Me of[[(de+1)/Oe,!1],[1-(de+1)/Oe,!0]]){let Ce=oe(...Me),Ge=he(ae,Ce),Ie=Ge&&g(Ce,de+1);if(Ie)return[Ge,...Ie]}return null},we=q?g(new Array(32).fill(0),0):null,xe=we&&[0,1].every(ae=>new Set(we.map(de=>de[ae])).size===Oe);w.ok=!!xe,xe&&we.forEach((ae,de)=>w.samples.set(ae,de*2)),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,null),[y,n].forEach(ae=>e.deleteFramebuffer(ae)),e.deleteRenderbuffer(B),e.deleteTexture(L),J()}function O(y,n,B){if(b[0]!==n||b[1]!==B)return!1;for(let L=0;L<16;L++)if(M[L]!==y.viewProj[L])return!1;return!0}function P(y,n,B){b=[n,B],M.set(y.viewProj),o.set(y.inverse),w.step=0,w.ready=!1,w.fresh=!0,_=0}function ne(){return _+=1,_>zr}function Z(y,n=c.width,B=c.height,L=Oe){let H=e.createTexture();return e.bindTexture(e.TEXTURE_2D_ARRAY,H),[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER].forEach(q=>e.texParameteri(e.TEXTURE_2D_ARRAY,q,e.NEAREST)),[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T].forEach(q=>e.texParameteri(e.TEXTURE_2D_ARRAY,q,e.CLAMP_TO_EDGE)),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,y,n,B,L),H}function z(y,n,B,L=c.width,H=c.height){return _e(e,{width:L,height:H,internalFormat:y,format:n,type:B,filter:e.NEAREST})}let j=()=>[...l.pictures,l.whole,l.mean,l.dark,l.shade];function G(y,n){if(l&&c.width===y&&c.height===n)return!0;W(),c={width:y,height:n,columns:Math.ceil(y/Pe),rows:Math.ceil(n/Pe)},[T,U,m,u,a,v]=Array.from({length:6},()=>new Uint8Array(c.columns*c.rows)),E=new Uint16Array(c.columns*c.rows*3*4),e.activeTexture(e.TEXTURE15);let B=Z(e.RGBA16F),L=Z(e.DEPTH_COMPONENT24),H=z(e.RGBA16F,e.RGBA,e.HALF_FLOAT),q=z(e.DEPTH_COMPONENT24,e.DEPTH_COMPONENT,e.UNSIGNED_INT),oe=z(e.RGBA8,e.RGBA,e.UNSIGNED_BYTE),he=z(e.SRGB8_ALPHA8,e.RGBA,e.UNSIGNED_BYTE),g=we=>{let xe=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,xe),we<0?e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,H,0):e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,B,0,we),e.framebufferTextureLayer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,L,0,Math.max(0,we)),e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE?xe:(e.deleteFramebuffer(xe),null)};return l={textures:[B,L,H,he,q,oe],pictures:[-1,0,1,2,3].map(g),whole:Ae(e,H,q),mean:Ae(e,H),dark:Ae(e,oe),shade:Ae(e,he)},e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D_ARRAY,null),e.bindTexture(e.TEXTURE_2D,null),j().every(Boolean)?!0:(W(),w.ok=!1,!1)}function W(){l&&(J(),j().forEach(y=>e.deleteFramebuffer(y)),l.textures.forEach(y=>e.deleteTexture(y)),l=null),w.step=0,w.ready=!1,w.fresh=!0}function ee(y){y.forEach((n,B)=>{e.activeTexture(e.TEXTURE0+rt.uPlate+B),e.bindTexture(B<2?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D,n)})}function J(){if(!S){e.activeTexture(e.TEXTURE15),S=[Z(e.RGBA8,1,1,1),Z(e.DEPTH_COMPONENT24,1,1,1)];let y=z(e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,1,1);S.push(y,y,y,y)}ee(S)}function se(y,n){J(),e.bindFramebuffer(e.FRAMEBUFFER,l.pictures[y]),e.viewport(0,0,c.width,c.height),e.clearColor(n[0],n[1],n[2],0),e.clearDepth(1),e.depthMask(!0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT)}function te({program:y},n){[e.CULL_FACE,e.BLEND].forEach(B=>e.disable(B)),e.enable(e.DEPTH_TEST),e.depthFunc(e.ALWAYS),e.depthMask(!0),e.bindFramebuffer(e.FRAMEBUFFER,n),e.viewport(0,0,c.width,c.height),e.bindVertexArray(f),e.useProgram(y)}let re=y=>l.textures.map((n,B)=>B===y?S[B]:n);function Re(){ee(re(5)),te(t.dim,l.dark),e.drawArrays(e.TRIANGLES,0,3),e.depthFunc(e.LEQUAL),e.bindFramebuffer(e.FRAMEBUFFER,null)}function ze(y){let n=t.gather.uniforms;ee(re(2).map((B,L)=>L===4?S[4]:B)),te(t.gather,l.whole),e.uniform4f(n.uHigh,o[1],o[5],o[9],o[13]),e.uniform4f(n.uDeep,o[3],o[7],o[11],o[15]),e.uniform1f(n.uTop,y?y.height+y.swell:1e9),e.drawArrays(e.TRIANGLES,0,3),e.depthFunc(e.LEQUAL),e.bindFramebuffer(e.FRAMEBUFFER,null),ee(l.textures),w.ready=!0,w.fresh=!0}function Ee([y,n,B,L]){let H=[Math.max(0,Math.floor(y/Pe)),Math.max(0,Math.floor(n/Pe)),Math.min(c.columns,Math.ceil(B/Pe)),Math.min(c.rows,Math.ceil(L/Pe))];return H[0]<H[2]&&H[1]<H[3]?H:null}function ve(y,[n,B,L,H]){for(let q=B;q<H;q++)y.fill(1,q*c.columns+n,q*c.columns+L)}function Fe(y,n){let{columns:B,rows:L}=c,H=[],q=0;for(let oe=0;oe<L;oe++){let he=[];for(let g=0;g<B;g++)if(y[oe*B+g]){let we=g;for(;g<B&&y[oe*B+g];)g+=1;let xe=H.find(de=>E[de]===we&&E[de+2]===g),ae=xe===void 0?(n+q)*4:xe;xe===void 0&&(E[ae]=we,E[ae+1]=oe,E[ae+2]=g,q+=1),E[ae+3]=oe+1,he.push(ae)}H=he}return q}function ye(y){e.bindBuffer(e.ARRAY_BUFFER,h),e.bufferData(e.ARRAY_BUFFER,E,e.DYNAMIC_DRAW,0,Math.max(1,y)*4)}function Le({program:y,uniforms:n},B,L,H=0){e.useProgram(y),e.uniform2f(n.uStep,2*Pe/c.width,2*Pe/c.height),e.uniform1f(n.uFar,H),e.bindVertexArray(p),e.bindBuffer(e.ARRAY_BUFFER,h),e.vertexAttribPointer(0,4,e.UNSIGNED_SHORT,!1,8,B*8),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,L)}function pe(y,n,B,L){[u,m]=[m,u],m.fill(0),y((q,oe,he,g,we)=>{let xe=we?Math.max(0,oe+g-B)/Math.max(.1,n[1])+g:-1;for(let ae=0;ae<=xe;ae+=Math.max(.05,g)){let de=[1/0,1/0,-1/0,-1/0];tt(de,M,c.width,c.height,q-n[0]*ae,oe-n[1]*ae,he-n[2]*ae,1.12*g+Math.min(xt[2],xt[0]+xt[1]*(ae+g)));let Me=Ee(de);Me&&ve(m,Me)}},()=>{});let H=Fe(m,0);ye(H),Ue(N,L,o),ee(re(3)),e.bindFramebuffer(e.FRAMEBUFFER,l.shade),e.viewport(0,0,c.width,c.height),e.clearColor(1,1,1,1),e.clear(e.COLOR_BUFFER_BIT),[e.DEPTH_TEST,e.CULL_FACE,e.BLEND].forEach(q=>e.disable(q)),e.useProgram(t.cast.program),e.uniformMatrix4fv(t.cast.uniforms.uToLight,!1,N),Le(t.cast,0,H),x=!0}function A(y){let n=[],B=[1/0,1/0,-1/0,-1/0];y((L,H,q,oe)=>tt(B,M,c.width,c.height,L,H,q,oe),()=>{let L=Ee(B);L&&n.push(L),B=[1/0,1/0,-1/0,-1/0]}),D(n),[U,T]=[T,U],T.fill(0),n.forEach(L=>ve(T,L)),F=(F+1)%cr;for(let L=0;L<v.length;L++)a[L]=x&&u[L]||(x||w.fresh)&&m[L]||i&&Math.floor(L/c.columns)%cr===F?1:0,v[L]=w.fresh||a[L]||U[L]||T[L]?1:0;n.forEach((L,H)=>E.set(L,H*4)),s[0]=n.length,s[1]=Fe(a,s[0]),s[2]=Fe(v,s[0]+s[1]),ye(s[0]+s[1]+s[2]),w.areas=n.map(([L,H,q,oe])=>[L*Pe,H*Pe,Math.min(c.width,q*Pe),Math.min(c.height,oe*Pe)]),w.fresh=!1,x=!1}function D(y){let n=([B,L,H,q])=>(H-B)*(q-L);for(let B=0;B<y.length;B++)for(let L=B+1;L<y.length;L++){let[H,q]=[y[B],y[L]],oe=[Math.min(H[0],q[0]),Math.min(H[1],q[1]),Math.max(H[2],q[2]),Math.max(H[3],q[3])];n(oe)<=n(H)+n(q)+jr&&(y[B]=oe,y.splice(L,1),L=B)}}function V(){s[1]&&(ee(re(2)),[e.DEPTH_TEST,e.CULL_FACE,e.BLEND].forEach(y=>e.disable(y)),e.bindFramebuffer(e.FRAMEBUFFER,l.mean),e.viewport(0,0,c.width,c.height),e.colorMask(!0,!0,!0,!1),Le(t.picture,s[0],s[1]),e.colorMask(!0,!0,!0,!0))}function C(){ee(l.textures),Q(l.textures[2]),[e.DEPTH_TEST,e.CULL_FACE,e.BLEND].forEach(y=>e.disable(y)),Le(t.copy,s[0]+s[1],s[2]),Q(null)}function Y(){e.enable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.depthFunc(e.ALWAYS),e.depthMask(!0),e.colorMask(!1,!1,!1,!1),Le(t.areas,0,s[0],1),e.colorMask(!0,!0,!0,!0),e.depthFunc(e.LEQUAL)}function $(){e.disable(e.CULL_FACE),e.depthMask(!1),Le(t.copy,0,s[0],1),e.depthMask(!0)}function Q(y){e.activeTexture(e.TEXTURE0+rt.uPicture),e.bindTexture(e.TEXTURE_2D,y)}function K(){W(),e.deleteBuffer(h),[p,f].forEach(y=>e.deleteVertexArray(y)),(S||[]).forEach(y=>e.deleteTexture(y)),S=null,w.programs.forEach(y=>e.deleteProgram(y.program))}return w}var lr=`
vec3 decode(vec3 c) {
return c / max(1.0 - max(max(c.r, c.g), c.b), 1e-3);
}
`,Kr=`${ce}${lr}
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
`,Zr=`${ce}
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
`,Jr=`${ce}${lr}${Gt}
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
`,gr=6;function dr(e,i){let R={down:fe(e,Ve,Kr,{uSource:0}),up:fe(e,Ve,Zr,{uSource:0}),composite:fe(e,Ve,Jr,{uScene:0,uBloom:1})},t=e.createVertexArray(),f=i.floatTargets,h={width:0,height:0},p=null;function M(){Object.values(R).forEach(u=>st(e,u))}function o(){p&&(e.deleteFramebuffer(p.msaa),e.deleteFramebuffer(p.resolve),e.deleteRenderbuffer(p.color),e.deleteRenderbuffer(p.depth),e.deleteRenderbuffer(p.single),e.deleteTexture(p.scene),p.levels.forEach(u=>{e.deleteFramebuffer(u.framebuffer),e.deleteTexture(u.texture)}),p=null)}function N(u,a){let v=[],x=u,F=a;for(let E=0;E<gr&&Math.min(x,F)>24;E++){x=Math.max(1,x>>1),F=Math.max(1,F>>1);let s=_e(e,{width:x,height:F,internalFormat:e.R11F_G11F_B10F,format:e.RGB,type:e.HALF_FLOAT}),w=Ae(e,s);if(w||(e.deleteTexture(s),s=_e(e,{width:x,height:F,internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}),w=Ae(e,s)),!w){e.deleteTexture(s);break}v.push({texture:s,framebuffer:w,width:x,height:F})}return v}function b(u,a,v){if(u===h.width&&a===h.height&&p)return!0;o(),h={width:u,height:a},e.activeTexture(e.TEXTURE15);let x=f?e.RGBA16F:e.RGBA8,F=Math.min(4,i.maxSamples),E=je(e,x,u,a,F),s=je(e,e.DEPTH_COMPONENT24,u,a,F),w=Ae(e,E,s),k=_e(e,{width:u,height:a,internalFormat:x,format:e.RGBA,type:f?e.HALF_FLOAT:e.UNSIGNED_BYTE}),O=v?je(e,e.DEPTH_COMPONENT24,u,a):null,P=Ae(e,k,O);return p={color:E,depth:s,msaa:w,scene:k,single:O,resolve:P,levels:f?N(u,a):[]},!w||!P?(o(),!1):!0}function c(u,a=!1){e.bindFramebuffer(e.FRAMEBUFFER,p.msaa),e.viewport(0,0,h.width,h.height),e.clearColor(u[0],u[1],u[2],0),e.clearDepth(a?0:1),e.depthMask(!0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.clearDepth(1)}function l(){e.bindFramebuffer(e.FRAMEBUFFER,p.resolve),e.viewport(0,0,h.width,h.height),e.clearDepth(1),e.depthMask(!0),e.clear(e.DEPTH_BUFFER_BIT)}function S(u=null){e.bindFramebuffer(e.READ_FRAMEBUFFER,p.msaa),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,p.resolve),(u||[[0,0,h.width,h.height]]).forEach(([a,v,x,F])=>{e.blitFramebuffer(a,v,x,F,a,v,x,F,e.COLOR_BUFFER_BIT,e.NEAREST)}),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)}function _(u,a,v,x,F,E){e.bindFramebuffer(e.FRAMEBUFFER,x),e.viewport(0,0,F,E),e.useProgram(u.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,a),e.uniform2f(u.uniforms.uTexel,v[0],v[1]),e.drawArrays(e.TRIANGLES,0,3)}let T=new Float32Array(2);function U(u,a,{exposure:v,bloom:x,vignette:F,seed:E}){let{levels:s}=p;e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.bindVertexArray(t);let w=x>0&&s.length>1;if(w){let O=R.down;e.useProgram(O.program);for(let P=0;P<s.length;P++){let ne=P===0?p.scene:s[P-1].texture,Z=P===0?h:s[P-1];e.useProgram(O.program),e.uniform1i(O.uniforms.uFirst,P===0?1:0),T[0]=1/Z.width,T[1]=1/Z.height,_(O,ne,T,s[P].framebuffer,s[P].width,s[P].height)}e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE);for(let P=s.length-1;P>0;P--)T[0]=1/s[P].width,T[1]=1/s[P].height,_(R.up,s[P].texture,T,s[P-1].framebuffer,s[P-1].width,s[P-1].height);e.disable(e.BLEND)}let k=R.composite;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,u,a),e.useProgram(k.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,p.scene),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,w?s[0].texture:p.scene),e.uniform1f(k.uniforms.uExposure,v),e.uniform1f(k.uniforms.uBloomStrength,w?x/s.length:0),e.uniform1f(k.uniforms.uVignette,F),e.uniform1f(k.uniforms.uSeed,E),e.uniform1i(k.uniforms.uScaled,h.width<u?1:0),e.drawArrays(e.TRIANGLES,0,3)}function m(){o(),Object.values(R).forEach(u=>e.deleteProgram(u.program)),e.deleteVertexArray(t)}return{programs:Object.values(R),finish:M,resize:b,release:o,begin:c,picture:l,resolve:S,end:U,dispose:m,get size(){return h},get scene(){return p.scene}}}var eo=.075;function hr(e,i){let R=()=>_e(e,{width:i,height:i,internalFormat:e.DEPTH_COMPONENT24,format:e.DEPTH_COMPONENT,type:e.UNSIGNED_INT,filter:e.NEAREST}),t=null,f=null,h=null,p=e.createSampler(),M=e.createSampler(),o=le(),N=le(),b=new Float32Array(3),c=new Float32Array(3),l={size:i,viewProj:le(),penumbra:0,texel:0,ok:!1,make:S,release:_,fit:T,begin:U,bind:m,dispose:u};[[p,e.LINEAR],[M,e.NEAREST]].forEach(([a,v])=>{e.samplerParameteri(a,e.TEXTURE_MIN_FILTER,v),e.samplerParameteri(a,e.TEXTURE_MAG_FILTER,v),e.samplerParameteri(a,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.samplerParameteri(a,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}),e.samplerParameteri(p,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.samplerParameteri(p,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);function S(){return t?!1:(e.activeTexture(e.TEXTURE15),t=R(),f=Ae(e,null,t),e.bindTexture(e.TEXTURE_2D,null),l.ok=!!f,!0)}function _(){[{texture:t,framebuffer:f},h||{}].forEach(a=>{e.deleteFramebuffer(a.framebuffer||null),e.deleteTexture(a.texture||null)}),t=null,f=null,h=null,l.ok=!1}function T(a,v,x){let F=x*.25,E=x*4;b[0]=v[0]+a[0]*x*2,b[1]=v[1]+a[1]*x*2,b[2]=v[2]+a[2]*x*2,c[0]=0,c[1]=Math.abs(a[1])>.99?0:1,c[2]=Math.abs(a[1])>.99?1:0,ct(o,b,v,c),Ot(N,-x,x,-x,x,F,E),Ue(l.viewProj,N,o),l.texel=2*x/i,l.penumbra=(E-F)*eo/l.texel}function U(a=!1,v=!1){a&&!h&&(e.activeTexture(e.TEXTURE15),h={texture:R()},h.framebuffer=Ae(e,null,h.texture),e.bindTexture(e.TEXTURE_2D,null)),e.bindFramebuffer(e.FRAMEBUFFER,a?h.framebuffer:f),e.viewport(0,0,i,i),e.depthMask(!0),v?(e.bindFramebuffer(e.READ_FRAMEBUFFER,h.framebuffer),e.blitFramebuffer(0,0,i,i,0,0,i,i,e.DEPTH_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)):(e.clearDepth(1),e.clear(e.DEPTH_BUFFER_BIT)),e.enable(e.DEPTH_TEST),e.depthFunc(e.LESS),e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(1.6,2.5)}function m(a,v,x=!1){[[a,p],[v,M]].forEach(([F,E])=>{e.activeTexture(e.TEXTURE0+F),e.bindTexture(e.TEXTURE_2D,x?h.texture:t),e.bindSampler(F,E)})}function u(){_(),e.deleteSampler(p),e.deleteSampler(M)}return l}var mr="IntroAI 3D Inter",Se=44,pr=7,ke=512,Tr="\u2190\u2191\u2192\u2193",to=`${Array.from({length:95},(e,i)=>String.fromCharCode(32+i)).join("")}\u2212\xD7\xB7\u2013${Tr}`,ot=16,ro=`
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
`,Fr=`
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
`,oo=`${Fr}${et}
void main() {
vec4 c = glyph();
if (c.a < 0.004) {
discard;
}
writeColor(c.rgb, c.a);
}
`,no=`${Fr}
layout(location = 0) out vec4 outColor;
void main() {
vec4 c = glyph();
if (c.a < 0.004) {
discard;
}
outColor = c;
}
`,nt=1e20;function Er(e,i,R,t,f,h,p){for(let o=0;o<t;o++)f[o]=e[i+o*R];h[0]=0,p[0]=-nt,p[1]=nt;let M=0;for(let o=1;o<t;o++){let N=(f[o]+o*o-(f[h[M]]+h[M]*h[M]))/(2*o-2*h[M]);for(;N<=p[M];)M-=1,N=(f[o]+o*o-(f[h[M]]+h[M]*h[M]))/(2*o-2*h[M]);M+=1,h[M]=o,p[M]=N,p[M+1]=nt}M=0;for(let o=0;o<t;o++){for(;p[M+1]<o;)M+=1;e[i+o*R]=(o-h[M])*(o-h[M])+f[h[M]]}}function vr(e,i,R,t){for(let f=0;f<i;f++)Er(e,f,i,R,t.f,t.v,t.z);for(let f=0;f<R;f++)Er(e,f*i,1,i,t.f,t.v,t.z)}function wr(e,i){return(typeof OffscreenCanvas=="function"?new OffscreenCanvas(e,i):Object.assign(document.createElement("canvas"),{width:e,height:i})).getContext("2d",{willReadFrequently:!0})}function ao(e,i,R,t,f){let h={"\u2191":0,"\u2192":Math.PI/2,"\u2193":Math.PI,"\u2190":-Math.PI/2}[i];e.save(),e.translate(R,t),e.rotate(h),e.beginPath(),e.moveTo(0,-.36*f),e.lineTo(.27*f,-.07*f),e.lineTo(.085*f,-.07*f),e.lineTo(.085*f,.34*f),e.lineTo(-.085*f,.34*f),e.lineTo(-.085*f,-.07*f),e.lineTo(-.27*f,-.07*f),e.closePath(),e.fill(),e.restore()}async function yr(e,i=1500){let R="sans-serif";if(e&&typeof FontFace=="function"&&self.fonts)try{let a=new FontFace(mr,`url(${e})`,{weight:"100 900"});await Promise.race([a.load(),new Promise((v,x)=>setTimeout(x,i))]),self.fonts.add(a),R=`"${mr}", sans-serif`}catch{}let t=`500 ${Se}px ${R}`,f=wr(8,8),h=new Map,p=pr+1,M=0,o=0,N=0;f.font=t;let b=[...to].map(a=>{let v=Tr.includes(a),x=f.measureText(a===" "?"n":a),F=Math.ceil(v?.3*Se:x.actualBoundingBoxLeft),E=Math.ceil(v?.3*Se:x.actualBoundingBoxRight),s=Math.ceil(v?.62*Se:x.actualBoundingBoxAscent),w=Math.ceil(v?.1*Se:x.actualBoundingBoxDescent),k=v?.72*Se:f.measureText(a).width,O=a===" "?0:F+E+2*p,P=a===" "?0:s+w+2*p;M+O>ke&&(M=0,o+=N,N=0);let ne={char:a,arrow:v,left:F,right:E,ascent:s,descent:w,advance:k,width:O,height:P,x:M,y:o};return M+=O,N=Math.max(N,P),ne}),c=o+N,l=wr(ke,c);l.font=t,l.fillStyle="#fff",l.textBaseline="alphabetic",b.forEach(a=>{a.width&&(a.arrow?ao(l,a.char,a.x+p+a.left,a.y+p+a.ascent-.26*Se,Se):l.fillText(a.char,a.x+p+a.left,a.y+p+a.ascent))});let S=l.getImageData(0,0,ke,c).data,_=new Uint8Array(ke*c),T=Math.max(...b.map(a=>Math.max(a.width,a.height))),U=new Float64Array(T*T),m=new Float64Array(T*T),u={f:new Float64Array(T),v:new Uint16Array(T),z:new Float64Array(T+1)};return b.forEach(a=>{let{width:v,height:x}=a;if(h.set(a.char,{advance:a.advance/Se,x0:-(a.left+p)/Se,x1:(a.right+p)/Se,y0:-(a.descent+p)/Se,y1:(a.ascent+p)/Se,u0:a.x/ke,v0:a.y/c,u1:(a.x+v)/ke,v1:(a.y+x)/c,blank:!v}),!!v){for(let F=0;F<x;F++)for(let E=0;E<v;E++){let s=S[4*((a.y+F)*ke+a.x+E)+3]/255,w=F*v+E;U[w]=s===1?0:s===0?nt:Math.max(0,.5-s)**2,m[w]=s===1?nt:s===0?0:Math.max(0,s-.5)**2}vr(U,v,x,u),vr(m,v,x,u);for(let F=0;F<x;F++)for(let E=0;E<v;E++){let s=F*v+E,w=Math.sqrt(U[s])-Math.sqrt(m[s]);_[(a.y+F)*ke+a.x+E]=Math.round(255*Math.min(1,Math.max(0,.5-w/(2*pr))))}}}),{width:ke,height:c,data:_,glyphs:h}}function Ar(e,i){let R=`${ce}${be}${ro}`,t={uAtlas:5},f=new Set,h=null,p=null;function M(){h={world:fe(e,R,`${ce}${be}${oo}`,t),overlay:fe(e,R,`${ce}${be}${no}`,t)},e.pixelStorei(e.UNPACK_ALIGNMENT,1),p=_e(e,{width:i.width,height:i.height,internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,data:i.data}),e.pixelStorei(e.UNPACK_ALIGNMENT,4),f.forEach(b=>b())}function o(b){let c=new Float32Array(b*ot),l=ot*4,S=new Int8Array(24),_=null,T=null,U=0,m=-1;function u(){_=zt(e,e.ARRAY_BUFFER,c.byteLength,e.DYNAMIC_DRAW),T=Xt(e,[3,4,5,6].map((F,E)=>({buffer:_,location:F,size:4,stride:l,offset:E*16,divisor:1}))),m=-1}u(),f.add(u);function a(F,E,s,w,k,O,P,ne,Z){let z=i.glyphs.get(F)||i.glyphs.get("?");if(!z.blank&&U<b){let j=U*ot;c[j]=E,c[j+1]=s,c[j+2]=w,c[j+3]=k,c[j+4]=O+z.x0,c[j+5]=P+z.y0,c[j+6]=O+z.x1,c[j+7]=P+z.y1,c[j+8]=z.u0,c[j+9]=z.v0,c[j+10]=z.u1,c[j+11]=z.v1,c[j+12]=ne[0],c[j+13]=ne[1],c[j+14]=ne[2],c[j+15]=Z,U+=1}return z.advance}function v(F){let E=0;for(let s=0;s<F.length;s++){let w=i.glyphs.get(F[s])||i.glyphs.get("?");E+=w.advance}return E}return{get count(){return U},clear(){U=0,m=-1},text(F,E,s,w,k,O,P=.5,ne=-.36,Z=1){let z=v(F),j=-z*P;for(let G=0;G<F.length;G++)j+=a(F[G],E,s,w,k,j,ne,O,Z);return z},number(F,E,s,w,k,O,P,ne=.5,Z=-.36,z=1){let j=10**E,G=Math.round(Math.abs(F)*j);Math.abs(Math.abs(F)*j-Math.floor(Math.abs(F)*j)-.5)<1e-9&&(G=Math.round(Number(Math.abs(F).toFixed(E))*j));let W=0;do S[W]=G%10,G=Math.floor(G/10),W+=1;while(G>0||W<=E);let ee=!1,J=E?i.glyphs.get(".").advance:0;for(let re=0;re<W;re++)ee=ee||S[re]!==0,J+=i.glyphs.get(xr[S[re]]).advance;let se=F<0&&ee;se&&(J+=i.glyphs.get("\u2212").advance);let te=-J*ne;se&&(te+=a("\u2212",s,w,k,O,te,Z,P,z));for(let re=W-1;re>=0;re--)te+=a(xr[S[re]],s,w,k,O,te,Z,P,z),re===E&&E&&(te+=a(".",s,w,k,O,te,Z,P,z));return J},panel(F,E,s,w,k,O,P,ne,Z,z,j=!1){if(U<b){let G=U*ot;c[G]=F,c[G+1]=E,c[G+2]=s,c[G+3]=1,c[G+4]=w,c[G+5]=k,c[G+6]=O,c[G+7]=P,c[G+8]=-1,c[G+9]=ne,c[G+10]=j?1:0,c[G+11]=0,c[G+12]=Z[0],c[G+13]=Z[1],c[G+14]=Z[2],c[G+15]=z,U+=1}},width:v,draw({world:F,right:E,up:s,screenWidth:w,screenHeight:k,halo:O,haloWidth:P=.12,pixels:ne=!1}){if(!U)return;m!==U&&($t(e,_,c,U*ot),m=U);let Z=F?h.world:h.overlay,z=Z.uniforms;e.useProgram(Z.program),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,p),e.uniform1i(z.uMode,F?0:ne?2:1),F?(e.uniform3f(z.uRight,E[0],E[1],E[2]),e.uniform3f(z.uUp,s[0],s[1],s[2])):e.uniform2f(z.uScreen,w,k),e.uniform4f(z.uHalo,O[0],O[1],O[2],O[3]),e.uniform1f(z.uHaloWidth,P),e.bindVertexArray(T),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,U)},touch(){m=-1},dispose(){f.delete(u),e.deleteBuffer(_),e.deleteVertexArray(T)}}}function N(){e.deleteTexture(p),Object.values(h).forEach(b=>e.deleteProgram(b.program))}return M(),{get programs(){return Object.values(h)},batch:o,restore:M,dispose:N}}var xr="0123456789";function At(e){let i=String(e.getParameter(e.RENDERER)),R=i.startsWith("WebKit")&&e.getExtension("WEBGL_debug_renderer_info");return R?String(e.getParameter(R.UNMASKED_RENDERER_WEBGL)):i}var br=e=>/swiftshader|llvmpipe|softpipe|basic render|software/i.test(At(e));var Be={uShadowMap:6,uShadowDepth:7},Ye=4096,co=9.2,so=24e5,uo=1e3,bt=[[-1,-1],[1,-1],[1,1],[-1,1]],Rt=4,fo=12e3,lo=5e3,ho=3e3,mo=`
layout(location = 0) in vec3 aPosition;
uniform float uSize;
out vec3 vWorld;
void main() {
vWorld = vec3(uFootprint.x + aPosition.x * uSize, uFloor.x, uFootprint.y + aPosition.z * uSize);
gl_Position = uViewProj * vec4(vWorld, 1.0);
}
`,po=`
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
`;function Rr(e,i,R){let t=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!1,failIfMajorPerformanceCaveat:!i.software,powerPreference:"high-performance"});if(!t)return null;if(!i.software&&br(t))return Et(),null;let f={floatTargets:!1,maxSamples:0,timer:!1},h=null;function p(){h=t.getExtension("EXT_disjoint_timer_query_webgl2"),f.floatTargets=!!t.getExtension("EXT_color_buffer_float"),f.maxSamples=t.getParameter(t.MAX_SAMPLES)||0,f.timer=!!h,t.getExtension("KHR_parallel_shader_compile")}p();let M=i.id,o=new Float32Array(232),N=new Float32Array(3),b=i.debug?{intervals:new Float32Array(Ye),cpu:new Float32Array(Ye),gpu:new Float32Array(Ye),draws:new Float32Array(Ye),count:0,gpuCount:0,drawCalls:0}:null,c=[],l=[],S=[],_={exposure:1,bloom:0,vignette:0,seed:0},T=[],U=null,m=null,u=null,a=null,v=null,x=null,F=!1,E=0,s=!1,w=!1,k=!1,O=!1,P=!1,ne=0,Z=!1,z=Promise.resolve(),j=0,G=0,W=!1,ee=!!i.resting,J=!0,se=!0,te=!0,re=[],Re={projection:le(),viewProj:le()},ze=!1,Ee=0,ve=Math.max(1,i.width),Fe=Math.max(1,i.height),ye=i.ratio||1,Le=0,pe=1,A=1,D=null,V=!1,C=0,Y=0,$=null,Q=null,K={id:null,x:0,y:0,t:0,origin:new Float32Array(3),direction:new Float32Array(3)},y=new Set,n={gl:t,caps:f,context:null,colors:i.colors,dark:i.dark,still:i.still,studio:null,camera:null,text:null,atlas:null,width:ve,height:Fe,ratio:ye,renderWidth:1,renderHeight:1,floor:{height:0,footprint:[0,0,1,1],contact:.35,reach:.25,pool:3,shadowReach:2},bounds:{center:[0,0,0],radius:1},lightCount:0,fog:0,reflection:null,reflected:!1,mist:null,smooth:!0,plated:!1,seen:yt,program:B,link:L,once:r=>S.push(r),mesh:(r,d)=>vt(t,r,d),send:r=>R({type:"scene",id:M,message:r}),redraw(){J=!0,i.schedule()},shadowsMoved(r=!1){se=!0,te=te||r},sees:(r,d,I,X)=>ft(re,r,d,I,X),drawFloor(){t.depthFunc(t.LESS),Ut(),t.depthFunc(t.LEQUAL)},light:H};function B({vertex:r,fragment:d,samplers:I={},shadow:X=!1}){let ue={...I,...Be,...Tt,uAir:ut},ie=n.plated?ur:`void among() {}
`,Te={color:fe(t,`${ce}${be}${r}`,`${ce}${n.mist?`#define MIST
`:""}${be}${ge}${et}${ie}${d}`,ue),shadow:X?fe(t,`${ce}#define SHADOW
${be}${r}`,Ke,{}):null};return l.push(Te.color),Te.shadow&&l.push(Te.shadow),Te}function L(r,d,I={}){let X=fe(t,r,d,I);return l.push(X),X}function H(r,d,I,X,ue,ie,Te,Ne){let me=124+r*8;o[me]=d,o[me+1]=I,o[me+2]=X,o[me+3]=ue,o[me+4]=ie,o[me+5]=Te,o[me+6]=Ne,o[me+7]=0}function q(){for(c.length=0,C=0,Y=0;b&&h&&c.length<4;)c.push(t.createQuery())}function oe(){let r=fe(t,`${ce}${be}${mo}`,`${ce}${be}${ge}${et}${po}`,Be),d=t.createBuffer();return t.bindBuffer(t.UNIFORM_BUFFER,d),t.bufferData(t.UNIFORM_BUFFER,o.byteLength,t.DYNAMIC_DRAW),t.bindBufferBase(t.UNIFORM_BUFFER,0,d),n.context={},ze=!1,l.push(r),{ubo:d,post:dr(t,f),shadows:hr(t,1024),floor:{program:r,mesh:vt(t,Vt())}}}function he(r){n.plated=!!r.movers,r.gpu(),n.plated&&(m.plate=fr(t,!!n.mist),l.push(...m.plate.programs)),n.reflection&&(m.mirror=ir(t),l.push(m.mirror.program))}function g(r,d){let I=E;O=!1,setTimeout(()=>{I===E&&!w&&!t.isContextLost()&&i.fail(r,d)},100)}let we=r=>n.context===r&&!w&&!t.isContextLost();function xe(){let{context:r}=n,d=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);return t.flush(),new Promise(I=>{let X=()=>{if(we(r)&&t.getSyncParameter(d,t.SYNC_STATUS)!==t.SIGNALED){setTimeout(X,4);return}t.deleteSync(d),I()};setTimeout(X)})}function ae(){return z=z.then(async()=>{let{context:r}=n,d=()=>m&&we(r)?[...m.post.programs,...l].find(X=>X.sources):null,I=0;for(let X=d();X;X=d())I+=X.sources[1].length,jt(t,X),I>fo&&(await xe(),I=0);await xe()}),z}async function de(){let{context:r}=n,d=t.getExtension("KHR_parallel_shader_compile"),I=({program:X})=>!t.getProgramParameter(X,d.COMPLETION_STATUS_KHR);for(await ae();d&&we(r)&&(l.some(I)||m.post.programs.some(I));)await new Promise(X=>{setTimeout(X,8)})}function Me(){try{for(m.post.finish();l.length;)st(t,l.shift())}catch(r){return g("shader",r),!1}return S.splice(0).forEach(r=>r()),m.plate&&!m.plate.measured&&m.plate.measure(),!0}function Ce(){let r=Math.max(1,Math.round(ve*ye)),d=Math.max(1,Math.round(Fe*ye));(e.width!==r||e.height!==d)&&(e.width=r,e.height=d)}function Ge(){n.width=ve,n.height=Fe,n.ratio=ye,a.resize(ve,Fe);let r=Math.min(1,Math.sqrt(so/(ve*Fe*ye*ye)));pe=Math.max(1,Math.round(ve*ye*r)),A=Math.max(1,Math.round(Fe*ye*r)),n.renderWidth=pe,n.renderHeight=A}function Ie(){m.shadows.make()&&(se=!0,te=!0),n.mist&&n.mist.make();let r=!!(m.plate&&m.plate.ok);return!P&&m.mirror&&m.mirror.make(pe,A,r&&!n.still),!P&&r&&!n.still&&m.plate.resize(pe,A),m.post.resize(pe,A,r)?!0:(g("targets"),!1)}function He(){clearTimeout(G),(!W||ee)&&(G=setTimeout(()=>{O&&[m.post,m.shadows,m.mirror,n.mist,m.plate].forEach(r=>r&&r.release())},ho))}function $e(){clearTimeout(j),s&&W&&(j=setTimeout(()=>i.fail("lost"),lo))}function mt(){x=n.colors,D=Ht(n.colors,n.dark),n.studio=D;let r=Math.max(...D.backdrop);for(let d=0;d<3;d++)N[d]=D.backdrop[d]/(1+r);Mt()}function Mt(){m&&D&&(m.shadows.fit(D.light.direction,n.bounds.center,n.bounds.radius),se=!0,te=!0)}function Xe(){t.bindBuffer(t.UNIFORM_BUFFER,m.ubo),t.bufferData(t.UNIFORM_BUFFER,o,t.DYNAMIC_DRAW)}function _t(r){let{mirror:d}=m;n.reflected=d.aim(a,n.reflection,pe,A)&&d.begin(pe,A,r==="still",r==="moving"?u.movers:null),n.reflected&&(o.set(d.view,0),o.set(d.projection,16),o.set(d.viewProj,32),o[65]=d.eye,o[219]=0,o[228]=0,Xe(),re=d.planes,n.smooth=!1,u.draw("reflection",r),n.smooth=!0,d.end(),o.set(a.view,0),o.set(a.projection,16),o.set(a.viewProj,32),o[65]=a.eye[1],o[219]=Ze()?1:0,o[228]=r==="moving"?1:0,Xe())}function Sr(){let{shadows:r}=m;re=[],t.enable(t.CULL_FACE),t.cullFace(t.BACK),u.settled&&te&&(r.begin(!0),u.settled(),te=!1,u.shaded&&(t.disable(t.POLYGON_OFFSET_FILL),r.bind(Be.uShadowMap,Be.uShadowDepth,!0),u.shaded())),r.begin(!1,!!u.settled),u.draw("shadow"),t.disable(t.POLYGON_OFFSET_FILL),se=!1}function St(r){let{light:d,env:I}=D,X=pe,ue=A,{floor:ie}=n;o.set(a.view,0),o.set(a.projection,16),o.set(a.viewProj,32),o.set(m.shadows.viewProj,48),o[64]=a.eye[0],o[65]=a.eye[1],o[66]=a.eye[2],o[67]=r,o[68]=d.direction[0],o[69]=d.direction[1],o[70]=d.direction[2],o[71]=d.intensity,o[72]=d.color[0],o[73]=d.color[1],o[74]=d.color[2],o[75]=m.shadows.penumbra,o[76]=X,o[77]=ue,o[78]=1/X,o[79]=1/ue,o[80]=1/m.shadows.size,o[81]=.001,o[82]=m.shadows.ok?1:0,o[83]=d.shadow,o.set(I,84),o[156]=D.backdrop[0],o[157]=D.backdrop[1],o[158]=D.backdrop[2],o[159]=n.dark?1:0,o[160]=D.fog[0],o[161]=D.fog[1],o[162]=D.fog[2],o[163]=n.fog,o[164]=ie.height,o[165]=ie.pool,o[166]=D.pool,o[167]=n.lightCount,o[168]=ie.footprint[0],o[169]=ie.footprint[1],o[170]=ie.footprint[2],o[171]=ie.footprint[3],o[172]=ie.contact,o[173]=ie.reach,o[174]=ie.shadowReach,o[175]=0,o[176]=D.exposure,o[177]=n.still?1:0,o[178]=m.shadows.texel*2.5,o[179]=0,o.set(D.sh,180),o[219]=0,Ze()&&n.mist.aim(o,216),m.plate&&o.set(m.plate.samples,220),Xe()}let Ze=()=>!!(n.mist&&n.mist.ok);function at(){t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.enable(t.CULL_FACE),t.cullFace(t.BACK),t.disable(t.BLEND)}function Pr(){m.post.begin(N),at(),!Ze()&&!u.drawsFloor&&Ut(),re=qe(bt,a.viewProj),u.draw("color"),m.post.resolve()}function Ur(r){let{plate:d,post:I,shadows:X}=m;(r||d.fresh)&&(X.bind(...sr,!0),d.cast(u.movers,D.light.direction,n.reflection?n.reflection.height:n.floor.height,X.viewProj)),d.mark(u.movers),re=qe(bt,a.viewProj),d.renew(),I.picture(),d.restore(),at(),n.smooth=!1,u.draw("color","water"),n.smooth=!0,I.begin(N,!0),d.read(I.scene),d.open(),at(),u.draw("color","moving"),u.draw("color","surface"),d.behind(),d.read(null),I.resolve(d.areas)}function Pt(){let{plate:r,shadows:d}=m,I=r.step;if(I>Rt||!r.resize(pe,A))return;d.bind(Be.uShadowMap,Be.uShadowDepth,!0);let[X,ue]=[0,1].map(ie=>r.samples[Math.max(0,I-1)*2+ie]);Re.projection.set(a.projection),Re.projection[8]+=2*X/pe,Re.projection[9]+=2*ue/A,Ue(Re.viewProj,Re.projection,a.view),o.set(Re.projection,16),o.set(Re.viewProj,32),o[71]=I?D.light.intensity:0,o[179]=5.588238*Math.max(0,I-1),Xe(),r.begin(I,N),at(),re=qe(bt,a.viewProj),n.smooth=!1,u.draw("color","still"),n.smooth=!0,o.set(a.projection,16),o.set(a.viewProj,32),o[71]=D.light.intensity,o[179]=0,Xe(),I===1&&r.dim(),I===Rt&&(n.reflection&&_t("still"),r.gather(n.reflection),Ze()&&n.mist.keep()),d.bind(Be.uShadowMap,Be.uShadowDepth),r.step+=1}function Dr(r,d){o.set(r,48),Xe(),d(),o.set(m.shadows.viewProj,48),Xe()}function Ut(){let{floor:r}=m;t.useProgram(r.program.program),t.uniform1f(r.program.uniforms.uSize,n.bounds.radius*40),Wt(t,r.mesh)}function Lr(){return!h||C-Y>=c.length?!1:(t.beginQuery(h.TIME_ELAPSED_EXT,c[C%c.length]),C+=1,!0)}function Cr(){for(;Y<C&&t.getQueryParameter(c[Y%c.length],t.QUERY_RESULT_AVAILABLE);){let r=c[Y%c.length],d=t.getParameter(h.GPU_DISJOINT_EXT),I=t.getQueryParameter(r,t.QUERY_RESULT)/1e6;Y+=1,d||(b.gpu[b.gpuCount%Ye]=I,b.gpuCount+=1)}}function Br(r){let d=b?performance.now():0,I=Ee?r-Ee:0,X=Ee&&V?Math.min(I,uo)/1e3:1/60,ue=!ee&&(P||!ne)?X:0;Cr(),Ee=r,J=!1;let ie=a.update(ue);$&&u.hover&&(a.ray($.x,$.y,$.origin,$.direction),u.hover($.origin,$.direction)),ze||(St(r/1e3),ze=!0);let Te=u.update?u.update(ue,r/1e3):!1;if(l.length&&!Me()||!Ie()){J=!0;return}let Ne=Lr(),me=m.plate&&m.plate.ok&&m.shadows.ok&&!n.still?m.plate:null;(me?te||!u.stands()||!me.shows(a,pe,A):m.plate)&&m.plate.restart(a,pe,A);let We=!!(me&&me.ready);o[228]=We?1:0,St(r/1e3);let It=se&&m.shadows.ok&&u.draw;if(It&&Sr(),m.shadows.bind(Be.uShadowMap,Be.uShadowDepth),re=[],Ze()&&(n.mist.prepare(D.light.direction,Dr),n.mist[We?"creep":"draw"]()),n.reflection&&u.draw&&_t(We?"moving":"all"),We?Ur(It):Pr(),t.disable(t.BLEND),t.depthMask(!0),_.exposure=D.exposure,_.bloom=n.dark?.085:.035,_.vignette=n.dark?.32:.04,_.seed=r%997/997*61,Ce(),m.post.end(e.width,e.height,_),u.overlay&&(t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),u.overlay(e.width,e.height),t.disable(t.BLEND)),me&&!We&&!P){for(let Qe=0;Qe<=Rt;Qe++)Pt();J=!0}else me&&!We&&!ie&&me.rests()&&Pt();if(Ne&&t.endQuery(h.TIME_ELAPSED_EXT),J=J||!ee&&(ie||Te),V=J,ee&&He(),b){let Qe=b.count%Ye;b.intervals[Qe]=I,b.cpu[Qe]=performance.now()-d,b.draws[Qe]=b.drawCalls,b.drawCalls=0,b.count+=1}P||(ne+=1,Ir(We||!me||ne>1))}async function Ir(r){let d=E;Z=!0,await xe(),!(d!==E||w||s)&&(Z=!1,Ee=0,r&&(Lt(!1),P=!0,R({type:"ready",id:M})),i.schedule())}if(b){let{drawArrays:r,drawElements:d,drawArraysInstanced:I,drawElementsInstanced:X}=t;t.drawArrays=(ue,ie,Te)=>{b.drawCalls+=1,r.call(t,ue,ie,Te)},t.drawElements=(ue,ie,Te,Ne)=>{b.drawCalls+=1,d.call(t,ue,ie,Te,Ne)},t.drawArraysInstanced=(ue,ie,Te,Ne)=>{b.drawCalls+=1,I.call(t,ue,ie,Te,Ne)},t.drawElementsInstanced=(ue,ie,Te,Ne,me)=>{b.drawCalls+=1,X.call(t,ue,ie,Te,Ne,me)}}function pt(r,d){return r.length?r[Math.min(r.length-1,Math.floor(d*r.length))]:0}function it(r,d){let I=Array.from(r.subarray(0,Math.min(d,Ye))).filter(X=>X>0).sort((X,ue)=>X-ue);return{frames:I.length,median:pt(I,.5),p95:pt(I,.95),p99:pt(I,.99),max:I.length?I[I.length-1]:0,over16:I.filter(X=>X>17.5).length,over33:I.filter(X=>X>34).length}}function Nr(){return{id:M,renderer:At(t),canvas:[e.width,e.height],render:[pe,A],interval:it(b.intervals,b.count),cpu:it(b.cpu,b.count),gpu:it(b.gpu,b.gpuCount),draws:it(b.draws,b.count).median,caps:f,state:{started:k,visible:W,dirty:J,lost:s,ready:P}}}function Dt(){a.setStill(n.still),u.motion&&F!==n.still&&u.motion(),F=n.still}function Lt(r){if(r){let{useProgram:d}=WebGL2RenderingContext.prototype;t.useProgram=I=>{t.flush(),d.call(t,I)}}else delete t.useProgram}function Or(){Ge(),Lt(!0),!(!Me()||!Ie())&&(x!==n.colors&&(mt(),u.theme()),u.resize&&u.resize(ve,Fe),Dt(),Mt(),Ee=0,k=!0,O=!0,He(),n.redraw())}let Ct=r=>r===E&&!w&&!t.isContextLost();async function Bt(){let r=E+=1;try{if(m=m||oe(),u)v.restore(),l.push(...v.programs),he(u);else{let{module:d,glyphs:I,init:X,loaded:ue}=U;v=Ar(t,I),l.push(...v.programs),a=nr(typeof d.camera=="function"?d.camera(ve):d.camera),a.setStill(n.still),Object.assign(n,{camera:a,text:v,atlas:I}),mt(),F=n.still;let ie=d.default(n,X,ue);if(await ae(),!Ct(r))return;he(ie),u=ie}T.splice(0).forEach(d=>u.message(d)),await de(),Ct(r)&&Or()}catch(d){t.isContextLost()||g("error",d)}}e.addEventListener("webglcontextlost",r=>{w||(r.preventDefault(),s=!0,O=!1,P=!1,ne=0,Z=!1,l.length=0,S.length=0,R({type:"lost",id:M}),$e())}),e.addEventListener("webglcontextrestored",()=>{if(w){Et();return}s=!1,$e(),p(),q(),m=null,U&&Bt()});function Et(){let r=t.getExtension("WEBGL_lose_context");r&&r.loseContext()}try{t.isContextLost()||(q(),m=oe(),ae())}catch(r){if(!t.isContextLost())throw r}return{ahead(r){r.ahead&&m&&!t.isContextLost()&&(r.ahead(n),ae())},async start(r,d,I,X){U={module:r,glyphs:d,init:I,loaded:X},t.isContextLost()||await Bt()},wants(){return O&&(W||!P)&&J&&!Z&&ve>0},due(r){return r-Le>=co},frame(r){Le=r;try{Br(r)}catch(d){t.isContextLost()||g("error",d)}},later(r,d){u&&u.later(r,d)},state(){return u&&u.state?u.state():null},receive(r){switch(r.type){case"resize":ve=Math.max(1,r.width),Fe=Math.max(1,r.height),ye=r.ratio||1,k&&(Ge(),u.resize&&u.resize(ve,Fe),n.redraw());break;case"visible":W=r.visible,Ee=0,He(),$e(),W&&!ee&&n.redraw();break;case"rest":ee=r.resting,Ee=0,He(),ee||n.redraw();break;case"theme":n.colors=r.colors,n.dark=r.dark,k&&(mt(),u.theme(),n.redraw());break;case"motion":n.still=r.still,k&&(Dt(),n.redraw());break;case"input":k&&Gr(r),r.wakes&&R({type:"woken",id:M});break;case"scene":u?(u.message(r.message),n.redraw()):T.push(r.message);break;case"debug":if(r.action==="report"&&b)R({type:"debug",id:M,report:Nr()});else if(r.action==="reset"&&b)b.count=0,b.gpuCount=0;else if(r.action==="lose"){let d=t.getExtension("WEBGL_lose_context");d&&(d.loseContext(),setTimeout(()=>d.restoreContext(),r.after||500))}break;default:}},dispose(){w=!0,O=!1,clearTimeout(j),clearTimeout(G),u&&u.dispose&&u.dispose(),Et()}};function kr(r){return r.kind==="down"?K.id!==null?(u.release(!0),a.input({kind:"down",pointerId:K.id,x:K.x,y:K.y,t:K.t}),y.add(K.id),K.id=null,!1):y.size||(a.ray(r.x,r.y,K.origin,K.direction),!u.press(K.origin,K.direction,r.pointer))?!1:(K.id=r.pointerId,K.x=r.x,K.y=r.y,K.t=r.t,!0):K.id===null||r.pointerId!==K.id?!1:(r.kind==="move"?(K.x=r.x,K.y=r.y,K.t=r.t,a.ray(r.x,r.y,K.origin,K.direction),u.drag(K.origin,K.direction)):(r.kind==="up"||r.kind==="cancel")&&(K.id=null,u.release(r.kind==="cancel")),!0)}function Gr(r){if(u.press){if(kr(r)){n.redraw();return}r.kind==="down"?y.add(r.pointerId):(r.kind==="up"||r.kind==="cancel")&&y.delete(r.pointerId)}if(r.kind==="down"?Q={x:r.x,y:r.y,t:r.t,moved:!1}:r.kind==="move"&&Q&&(Q.moved=Q.moved||Math.hypot(r.x-Q.x,r.y-Q.y)>6),r.kind==="move"&&!r.buttons&&r.pointer!=="touch"?($=$||{x:0,y:0,origin:new Float32Array(3),direction:new Float32Array(3)},$.x=r.x,$.y=r.y):r.kind==="leave"&&($=null,u.hover&&u.hover(null,null)),r.kind==="up"&&Q&&!Q.moved&&r.t-Q.t<500&&u.tap){let d=new Float32Array(3),I=new Float32Array(3);a.ray(r.x,r.y,d,I),u.tap(d,I)}(r.kind==="up"||r.kind==="cancel")&&(Q=null),a.input(r.kind==="cancel"?{...r,kind:"up"}:r),n.redraw()}}var _r=new Map(Object.entries({qlearning:()=>import("./chunks/qlearning-XFUR3362.js"),boids:()=>import("./chunks/boids-6EGETLTH.js"),mlp:()=>import("./chunks/mlp-3ZJZQHCH.js"),search:()=>import("./chunks/search-BB2RUSGW.js"),specgaming:()=>import("./chunks/specgaming-R4HAFUR6.js"),logreg:()=>import("./chunks/logreg-VMP5RUZK.js"),collapse:()=>import("./chunks/collapse-HBD5H5NF.js"),drift:()=>import("./chunks/drift-CTKRYM3C.js"),river:()=>import("./chunks/river-MP4TWREM.js")})),Mr=()=>new Worker(import.meta.url,{type:"module"});async function Eo({scene:e,name:i,later:R},t){let f=_r.get(e);if(typeof f=="function"){let h=await f();await Zt(R?h.later:h.parts,i,t)}}function vo(e){let i=new Map,R=[],t=null,f=0,h=typeof requestAnimationFrame=="function"?l=>requestAnimationFrame(l):l=>setTimeout(()=>l(performance.now()),1e3/60);function p(){if(!f){for(let l=0;l<R.length;l++)if(R[l].wants()){f=h(M);return}}}function M(l){f=0;for(let S=0;S<R.length;S++){let _=R[S];if(_.wants()&&_.due(l))try{_.frame(l)}catch(T){N(_.id,"error",T)}}p()}function o(l){let S=i.get(l);return S&&(i.delete(l),R.splice(R.indexOf(S),1),S.stop&&S.stop()),S}function N(l,S,_){let T=o(l),U=null;if(T){_&&console.warn(`3D figure: ${_.message}`);try{U=T.state()}catch{}try{T.dispose()}catch{}e({type:"fail",id:l,reason:S,state:U})}}async function b({scene:l,font:S},_=null){let T=_r.get(l);if(typeof T!="function")throw new Error(`there is no scene \u201C${l}\u201D`);t=t||yr(S);let U=async m=>(_&&_.ahead(m),[m,_&&m.parts?await Qt(l,m.parts,Mr):null]);return Promise.all([T().then(U),t])}async function c(l){let{id:S}=l,_=null;try{_=Rr(l.canvas,{...l,schedule:p,fail:(T,U)=>N(S,T,U)},e)}catch{_=null}if(!_){e({type:"fail",id:S,reason:"context"});return}_.id=S,i.set(S,_),R.push(_);try{let[[T,U],m]=await b(l,_);i.get(S)===_&&await _.start(T,m,l.init,U),i.get(S)===_&&T.later&&(_.stop=Kt(l.scene,T.later,Mr,_.later))}catch(T){N(S,"error",T)}}return function(S){if(S.type==="part"){Eo(S,e).catch(T=>e({name:S.name,error:T.message||"failed"}));return}if(S.type==="prepare"){b(S).catch(()=>{});return}if(S.type==="create"){c(S);return}if(S.type==="dispose"){let T=o(S.id);T&&T.dispose();return}let _=i.get(S.id);if(_){try{_.receive(S)}catch(T){N(S.id,"error",T)}p()}}}if(typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope){let e=vo((i,R=[])=>self.postMessage(i,R));self.onmessage=i=>e(i.data)}export{vo as createRuntime};
