import{a as ce,b as Ae,d as ge,e as et,f as We,g as Ke,h as ut,i as Wt}from"./chunks/chunk-O5JKG3QV.js";import{a as Ot,c as kt}from"./chunks/chunk-KDK4LOVE.js";import{A as je,B as ye,H as Xt,a as me,d as De,e as Bt,f as It,g as ct,h as Nt,n as Je,o as Le,p as fe,q as Gt,r as st,s as Ht,t as jt,u as zt,v as Et,w as $t,z as Me}from"./chunks/chunk-EFCOK3TV.js";function Vt(e,i=new Set){return ArrayBuffer.isView(e)?i.add(e.buffer):e&&typeof e=="object"&&Object.values(e).forEach(b=>Vt(b,i)),i}async function qt(e,i,b){let t=[...i.keys()],f=new Map,d=[],p=Math.max(0,Math.min(4,t.length-1,(navigator.hardwareConcurrency||1)-2)),R=A=>i.get(A)();async function o(A){for(;t.length;){let c=t.shift();f.set(c,await A(c))}}async function I(){let A=b();d.push(A),await o(c=>new Promise((l,S)=>{A.onmessage=({data:M})=>M.error?S(new Error(M.error)):l(M.made),A.onerror=M=>{M.preventDefault(),S(new Error(M.message))},A.postMessage({type:"part",scene:e,name:c})}))}try{let A=Array.from({length:p},()=>I().catch(()=>{}));await o(R),await Promise.race([Promise.all(A),new Promise(c=>{setTimeout(c,6e3)})]);for(let c of i.keys())f.has(c)||f.set(c,await R(c))}finally{d.forEach(A=>A.terminate())}return Object.fromEntries(f)}function Yt(e,i,b,t){let f=[...i.keys()],d=null;function p(){d&&(d.terminate(),d=null)}function R(){f.length?d.postMessage({type:"part",scene:e,name:f.shift(),later:!0}):p()}if((navigator.hardwareConcurrency||1)>2)try{d=b(),d.onmessage=({data:o})=>{o.error?p():(t(o.name,o.made),R())},d.onerror=o=>{o.preventDefault(),p()},R()}catch{p()}return p}async function Qt(e,i,b){try{let t=e.get(i);if(typeof t!="function")throw new Error(`no part ${i}`);let f=await t();b({name:i,made:f},[...Vt(f)])}catch(t){b({name:i,error:t.message||"failed"})}}var Kt=3.5,Zt=.2,Jt=.1,gt=1.18,er=3.2;function tr(e,i,b,t,f){let d=e[3]*i+e[7]*b+e[11]*t+e[15];f[0]=(e[0]*i+e[4]*b+e[8]*t+e[12])/d,f[1]=(e[1]*i+e[5]*b+e[9]*t+e[13])/d,f[2]=(e[2]*i+e[6]*b+e[10]*t+e[14])/d}function rr({target:e=[0,0,0],points:i=[[-1,-1,-1],[1,1,1]],margin:b=.9,azimuth:t=0,elevation:f=.6,minElevation:d=.1,maxElevation:p=1.45,fov:R=.62,sway:o=.14,period:I=24,nearest:A=.42,farthest:c=1.7,roam:l=null}={}){let S=Math.max(...i.map(x=>Math.hypot(x[0]-e[0],x[1]-e[1],x[2]-e[2]))),M={azimuth:t,elevation:f,distance:1},F={azimuth:t,elevation:f,distance:1},U={azimuth:t,elevation:f,distance:1},h=new Map,u=new Float32Array(3),a=Float32Array.from(e),v=Float32Array.from(e),T=Float32Array.from(e),y=Float32Array.of(0,1,0),E=new Float32Array(3),s=new Float32Array(3),w=new Float32Array(3),k=!1,O=Kt,P=0,oe=0,K=0,X=0,z={width:1,height:1},G={min:.5,max:1.8},q={view:me(),projection:me(),viewProj:me(),inverse:me(),eye:u,center:a,fov:R,near:.1,far:100,subject:null,look:null,first:new Float32Array(3),get azimuth(){return U.azimuth+Z()},get elevation(){return U.elevation},get distance(){return U.distance},setStill(x){k=x},resize:g,update:le,input:Fe,ray:ve,home:Ce};function Z(){return o*P*Math.sin(2*Math.PI*oe/I)}function J(){let x=Math.cos(M.elevation),V=-x*Math.sin(M.azimuth),$=-Math.sin(M.elevation),L=-x*Math.cos(M.azimuth),j=Math.hypot(L,V)||1,Y=-L/j,N=V/j;return{fx:V,fy:$,fz:L,rx:Y,rz:N,ux:-$*N,uy:N*V-Y*L,uz:$*Y}}function ae(x,V,$,L){let j=Math.tan(R/2),Y=1/0,N=-1/0,ue=1/0,n=-1/0;for(let _=0;_<i.length;_++){let C=i[_][0]-$[0]+L.fx*x,D=i[_][1]-$[1]+L.fy*x,H=i[_][2]-$[2]+L.fz*x,Q=C*L.fx+D*L.fy+H*L.fz;if(Q<=.01)return null;let te=(C*L.rx+H*L.rz)/(Q*j*V),de=(C*L.ux+D*L.uy+H*L.uz)/(Q*j);Y=Math.min(Y,te),N=Math.max(N,te),ue=Math.min(ue,de),n=Math.max(n,de)}return[Y,N,ue,n]}function g(x,V){let $=x/V,L=J(),j=Float32Array.from(e),Y=.01,N=S*40;for(let _=0;_<3;_++){Y=.01,N=S*40;for(let te=0;te<40;te++){let de=(Y+N)/2,re=ae(de,$,j,L);re&&Math.max(-re[0],re[1],-re[2],re[3])<=b?N=de:Y=de}let C=ae(N,$,j,L),D=Math.tan(R/2)*N,H=(C[0]+C[1])/2*D*$,Q=(C[2]+C[3])/2*D;j[0]+=L.rx*H+L.ux*Q,j[1]+=L.uy*Q,j[2]+=L.rz*H+L.uz*Q}for(let _=0;_<3;_++)a[_]+=j[_]-v[_],T[_]+=j[_]-v[_],v[_]=j[_];let ue=N,n=ue/M.distance;z={width:x,height:V},M.distance=ue,F.distance*=n,U.distance*=n,G={min:ue*A,max:ue*c},q.first[0]=v[0]-L.fx*ue,q.first[1]=v[1]-L.fy*ue,q.first[2]=v[2]-L.fz*ue,q.near=Math.max(.01,ue-S*3),q.far=ue+S*60}function ee(){let x=Z();U.azimuth+=x,F.azimuth+=x,P=0,O=0}function Ce(){ee(),F.azimuth=M.azimuth,F.elevation=M.elevation,F.distance=M.distance,T.set(v),K=0}function Pe(x,V){F.azimuth-=x/z.width*Math.PI*1.15,F.elevation=Le(F.elevation+V/z.height*Math.PI*.6,d,p)}function pe(x,V=null,$=null){let L=F.distance;if(F.distance=Le(L*x,G.min,G.max),!!l)if(F.distance<L){let j=V===null?q.subject:be(V,$),Y=V===null?(F.distance-G.min)/(L-G.min):F.distance/L;j&&[l.x,l.y,l.z].forEach(([N,ue],n)=>{T[n]=Le(j[n]+(T[n]-j[n])*Y,N,ue)})}else{let j=Math.max(0,M.distance-F.distance)/Math.max(1e-6,M.distance-L);for(let Y=0;Y<3;Y++)T[Y]=v[Y]+(T[Y]-v[Y])*Le(j,0,1)}}function be(x,V){if(ve(x,V,E,s),q.look&&q.look(E,s,w))return w;if(s[1]>-.02)return null;let $=(l.y[0]-E[1])/s[1];return w[0]=Le(E[0]+s[0]*$,...l.x),w[1]=l.y[0],w[2]=Le(E[2]+s[2]*$,...l.z),w}function Fe(x){switch(x.kind){case"down":return ee(),K=0,h.set(x.pointerId,{x:x.x,y:x.y,vx:0,t:x.t}),h.size===2&&(X=Ge()),!0;case"move":{let V=h.get(x.pointerId);if(!V)return!1;if(O=0,h.size===1){let $=Math.max(1,x.t-V.t);Pe(x.x-V.x,x.y-V.y),V.vx=(x.x-V.x)/$}if(V.x=x.x,V.y=x.y,V.t=x.t,h.size===2){let $=Ge();if(X>0&&$>0){let[L,j]=h.values();pe(X/$,(L.x+j.x)/2,(L.y+j.y)/2)}X=$}return!0}case"up":{let V=h.get(x.pointerId);return V&&h.size===1&&!k&&x.t-V.t<60&&(K=Le(-V.vx*1e3/z.width*Math.PI*1.15,-4,4)),h.delete(x.pointerId),X=0,O=0,!0}case"wheel":return ee(),pe(Math.exp(Le(x.delta,-400,400)*.0016),x.x,x.y),!0;case"key":return ee(),x.key==="ArrowLeft"?F.azimuth+=Zt:x.key==="ArrowRight"?F.azimuth-=Zt:x.key==="ArrowUp"?F.elevation=Le(F.elevation+Jt,d,p):x.key==="ArrowDown"?F.elevation=Le(F.elevation-Jt,d,p):x.key==="+"||x.key==="="?pe(1/gt):x.key==="-"||x.key==="_"?pe(gt):(x.key==="0"||x.key==="Home")&&Ce(),!0;default:return!1}}function Ge(){let x=0,V=0,$=!0,L=0;return h.forEach(j=>{$?(x=j.x,V=j.y,$=!1):L=Math.hypot(j.x-x,j.y-V)}),L}function le(x){let V=h.size>0,$=!1;if(K&&!V){let Y=Math.exp(-er*x);F.azimuth+=K*(1-Y)/er,K*=Y,Math.abs(K)<.01&&(K=0),$=!0}if(k)U.azimuth=F.azimuth,U.elevation=F.elevation,U.distance=F.distance,a.set(T),P=0;else{let Y=V?16:7;U.azimuth=Je(U.azimuth,F.azimuth,Y,x),U.elevation=Je(U.elevation,F.elevation,Y,x),U.distance=Je(U.distance,F.distance,Y,x),$=$||Math.abs(U.azimuth-F.azimuth)>1e-4||Math.abs(U.elevation-F.elevation)>1e-4||Math.abs(U.distance-F.distance)>1e-4*F.distance;for(let N=0;N<3;N++)a[N]=Je(a[N],T[N],Y,x),$=$||Math.abs(a[N]-T[N])>1e-4;$||(Object.assign(U,F),a.set(T)),O+=x,!V&&O>Kt&&o>0&&(P=Math.min(1,P+x/2.5),oe+=x,$=!0)}let L=U.azimuth+Z(),j=Math.cos(U.elevation);return u[0]=a[0]+U.distance*j*Math.sin(L),u[1]=a[1]+U.distance*Math.sin(U.elevation),u[2]=a[2]+U.distance*j*Math.cos(L),ct(q.view,u,a,y),Bt(q.projection,R,z.width/z.height,q.near,q.far),De(q.viewProj,q.projection,q.view),Nt(q.inverse,q.viewProj),$}function ve(x,V,$,L){let j=2*x/z.width-1,Y=1-2*V/z.height;tr(q.inverse,j,Y,-1,$),tr(q.inverse,j,Y,1,L),L[0]-=$[0],L[1]-=$[1],L[2]-=$[2];let N=Math.hypot(L[0],L[1],L[2])||1;L[0]/=N,L[1]/=N,L[2]/=N}return q}function Ve(e,i){return e.map(([b,t],f)=>{let[d,p]=e[(f+1)%e.length],[R,o]=[t-p,d-b],I=-(R*b+o*t),A=[0,4,8,12].map(l=>R*i[l]+o*i[l+1]+I*i[l+3]),c=Math.hypot(A[0],A[1],A[2])||1;return A.map(l=>l/c)})}function ft(e,i,b,t,f){for(let d=0;d<e.length;d++){let p=e[d];if(p[0]*i+p[1]*b+p[2]*t+p[3]<-f)return!1}return!0}function tt(e,i,b,t,f,d,p,R){let o=i[3]*f+i[7]*d+i[11]*p+i[15];if(!(o<-R)){if(o-R<=.02){e[0]=0,e[1]=0,e[2]=b,e[3]=t;return}for(let I=0;I<2;I++){let A=i[I]*f+i[I+4]*d+i[I+8]*p+i[I+12],c=R*Math.hypot(i[I],i[I+4],i[I+8]),[l,S]=[A-c,A+c],M=I?t:b;e[I]=Math.min(e[I],(l/(l>0?o+R:o-R)*.5+.5)*M-1),e[I+2]=Math.max(e[I+2],(S/(S>0?o-R:o+R)*.5+.5)*M+1)}}}function or(e){let i=[...e].sort((t,f)=>t[0]-f[0]||t[1]-f[1]),b=t=>{let f=[];return t.forEach(d=>{for(;f.length>1;){let[p,R]=f.slice(-2);if((R[0]-p[0])*(d[1]-p[1])-(R[1]-p[1])*(d[0]-p[0])>0)break;f.pop()}f.push(d)}),f.pop(),f};return[...b(i),...b(i.reverse())]}var vt=2,dt=24,lt=.05,kr=`${ce}
uniform vec2 uCorners[${dt}];
void main() {
gl_Position = vec4(uCorners[gl_VertexID], 1.0, 1.0);
}
`;function nr(e){let i=fe(e,kr,Ke),b=e.createVertexArray(),t=new Float32Array(dt*2),f=me(),d=0,p=null,R=null,o=null,I={program:i,view:me(),projection:me(),viewProj:me(),eye:0,planes:[],make:F,aim:l,begin:u,end:a,release:U};function A(v,T){let{view:y,projection:E,viewProj:s}=I,w=v.view;f[5]=-1,f[13]=2*T,De(y,w,f),E.set(v.projection);let k=-w[4],O=-w[5],P=-w[6],oe=w[4]*T+w[12],K=w[5]*T+w[13],X=w[6]*T+w[14],z=-(k*oe+O*K+P*X),G=E,q=(Math.sign(k)+G[8])/G[0],Z=(Math.sign(O)+G[9])/G[5],J=(1+G[10])/G[14],ae=2/(k*q+O*Z-P+z*J);G[2]=k*ae,G[6]=O*ae,G[10]=P*ae+1,G[14]=z*ae,De(s,E,y),I.eye=2*T-v.eye[1]}function c(v,{height:T,area:[y,E,s,w],swell:k,bend:O},P,oe){let K=[],[X,z]=[2*O+8/P,2*O+8/oe],G=([q,Z,J])=>[-1,1].forEach(ae=>[-1,1].forEach(g=>K.push([q/J+ae*X,Z/J+g*z])));return[T-k,T+k].forEach(q=>{let Z=[[y,E],[s,E],[s,w],[y,w]].map(([J,ae])=>[0,1,3].map(g=>v[g]*J+v[g+4]*q+v[g+8]*ae+v[g+12]));Z.forEach((J,ae)=>{let g=Z[(ae+1)%4];J[2]>=lt&&G(J),J[2]>=lt!=g[2]>=lt&&G(J.map((ee,Ce)=>ee+(g[Ce]-ee)*(lt-J[2])/(g[2]-J[2])))})}),or(K)}function l(v,T,y,E){let s=c(v.viewProj,T,y,E);return d=Math.min(dt,s.length),d<3||[0,1].some(w=>s.every(k=>k[w]<-1)||s.every(k=>k[w]>1))?!1:(A(v,T.height),t.set(s.slice(0,dt).flat()),I.planes=[[0,1,0,-T.height],...Ve(s,I.viewProj),...Ve([[-1,-1],[1,-1],[1,1],[-1,1]],I.viewProj)],!0)}function S(v,T){e.activeTexture(e.TEXTURE0+vt);let y=Me(e,{width:v,height:T,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE}),E=je(e,e.DEPTH_COMPONENT24,v,T),s=ye(e,y,E);return{texture:y,depth:E,framebuffer:s,width:v,height:T}}function M(v,T,y){let E=Math.max(1,Math.round(v/2)),s=Math.max(1,Math.round(T/2));p&&(p.width!==E||p.height!==s)&&U(),p=p||S(E,s),y&&(R=R||S(E,s));let w=y?R:p;return w.framebuffer?w:null}function F(v,T,y){M(v,T,!1),y&&M(v,T,!0)}function U(){[p,R].forEach(v=>{v&&(e.deleteFramebuffer(v.framebuffer),e.deleteTexture(v.texture),e.deleteRenderbuffer(v.depth))}),p=null,R=null}function h(v){let{width:T,height:y}=p,E=[T,y,0,0];return v((s,w,k,O,P)=>{P&&ft(I.planes,s,w,k,O)&&tt(E,I.viewProj,T,y,s,w,k,O)},()=>{}),[Math.max(0,Math.floor(E[0])),Math.max(0,Math.floor(E[1])),Math.min(T,Math.ceil(E[2])),Math.min(y,Math.ceil(E[3]))]}function u(v,T,y=!1,E=null){let s=M(v,T,y);if(!s)return!1;if(e.activeTexture(e.TEXTURE0+vt),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,s.framebuffer),e.viewport(0,0,s.width,s.height),E){let[w,k,O,P]=o||[0,0,s.width,s.height];return w<O&&k<P&&(e.depthMask(!0),e.bindFramebuffer(e.READ_FRAMEBUFFER,R.framebuffer),e.blitFramebuffer(w,k,O,P,w,k,O,P,e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)),o=h(E),e.disable(e.BLEND),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.enable(e.CULL_FACE),e.cullFace(e.BACK),e.frontFace(e.CW),!0}return o=null,e.clearColor(0,0,0,0),e.depthMask(!0),e.clearDepth(0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.clearDepth(1),e.disable(e.BLEND),e.enable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.depthFunc(e.ALWAYS),e.colorMask(!1,!1,!1,!1),e.useProgram(i.program),e.uniform2fv(i.uniforms.uCorners,t),e.bindVertexArray(b),e.drawArrays(e.TRIANGLE_FAN,0,d),e.colorMask(!0,!0,!0,!0),e.depthFunc(e.LEQUAL),e.enable(e.CULL_FACE),e.cullFace(e.BACK),e.frontFace(e.CW),!0}function a(){e.frontFace(e.CCW),e.disable(e.BLEND),e.depthMask(!0),e.activeTexture(e.TEXTURE0+vt),e.bindTexture(e.TEXTURE_2D,p.texture)}return I}var xt={uPlate:17,uPlateDepth:18,uMean:19,uLeft:20,uNearest:21,uThen:Wt,uPicture:26},rt={...xt,uDim:22,uSettledMap:23,uSettledDepth:24},ir=[rt.uSettledMap,rt.uSettledDepth],Oe=4,Se=16,Gr=40,Hr=3,ar=16,wt=[.012,.1,.15],Tt=`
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
`,cr=`${Tt}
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
`,Ft=`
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
`,jr=e=>`${ce}${e?`#define MIST
uniform highp sampler3D uAir;
`:""}${Ae}${Tt}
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
`,zr=`${ce}
out vec4 outColor;
${Ft}`,$r=`${ce}${Ae}${ge}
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
`,Xr=`${ce}${Ae}${Tt}
out vec4 outColor;
void main() {
ivec2 p = ivec2(gl_FragCoord.xy);
outColor = vec4(clamp(decoded(texelFetch(uMean, p, 0).rgb) / max(decoded(texelFetch(uPlate, ivec3(p, 0), 0).rgb), vec3(1e-5)), 0.0, 1.0), 1.0);
}
`,Wr=`${ce}${Ae}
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
`,Vr=`${ce}
void main() {
float k = float(gl_InstanceID % 16);
vec2 c = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));
float part = (k + 0.5) / 16.0;
gl_Position = vec4((gl_InstanceID < 16 ? vec2(k + c.x * part, c.y) : vec2(k + c.x, 1.0 + c.y * part)) / vec2(16.0, 2.0) * 2.0 - 1.0, 0.0, 1.0);
}
`,qr=`${ce}
out vec4 outColor;
void main() {
outColor = vec4(1.0);
}
`;function sr(e,i){let b={...rt,uShadowMap:6,uShadowDepth:7,uAir:ut},t={areas:fe(e,ht,Ke),picture:fe(e,ht,jr(i),b),copy:fe(e,ht,zr,b),cast:fe(e,ht,$r,b),dim:fe(e,We,Xr,b),gather:fe(e,We,Wr,b),edges:fe(e,Vr,qr)},f=e.createVertexArray(),d=e.createBuffer(),p=e.createVertexArray(),R=me(),o=me(),I=me(),A=[0,0],c={width:0,height:0,columns:0,rows:0},l=null,S=null,M=0,F=null,U=null,h=null,u=null,a=null,v=null,T=!1,y=0,E=new Uint16Array(0),s=[0,0,0],w={programs:Object.values(t),ok:!1,measured:!1,samples:new Float32Array(Oe*2),step:0,ready:!1,fresh:!0,areas:[],measure:k,shows:O,restart:P,rests:oe,resize:G,release:q,begin:ae,dim:Ce,gather:Pe,cast:ve,mark:x,renew:$,restore:L,read:N,open:j,behind:Y,dispose:ue};e.bindVertexArray(p),e.bindBuffer(e.ARRAY_BUFFER,d),e.enableVertexAttribArray(0),e.vertexAttribDivisor(0,1),e.bindVertexArray(null);function k(){w.measured=!0;let[n,_]=[e.createFramebuffer(),e.createFramebuffer()],C=je(e,e.RGBA8,16,2,Oe);e.activeTexture(e.TEXTURE15);let D=Me(e,{width:16,height:2,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE}),H=new Uint8Array(128);e.bindFramebuffer(e.FRAMEBUFFER,_),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,D,0),e.bindFramebuffer(e.FRAMEBUFFER,n),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,C);let Q=e.getParameter(e.SAMPLES)===Oe,te=(ie,he)=>(e.bindFramebuffer(e.FRAMEBUFFER,n),e.viewport(0,0,16,2),[e.DEPTH_TEST,e.CULL_FACE,e.BLEND].forEach(Re=>e.disable(Re)),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.useProgram(t.edges.program),e.bindVertexArray(f),e.enable(e.SAMPLE_COVERAGE),e.sampleCoverage(ie,he),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,32),e.disable(e.SAMPLE_COVERAGE),e.sampleCoverage(1,!1),e.bindFramebuffer(e.READ_FRAMEBUFFER,n),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,_),e.blitFramebuffer(0,0,16,2,0,0,16,2,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.FRAMEBUFFER,_),e.readPixels(0,0,16,2,e.RGBA,e.UNSIGNED_BYTE,H),Array.from({length:32},(Re,Ue)=>Math.round(H[Ue*4]*Oe/255))),de=(ie,he)=>{let Re=[0,16].map(Ue=>{let He=he.slice(Ue,Ue+16).map((ze,Ye)=>ze-ie[Ue+Ye]),Be=He.indexOf(1);return Be>=0&&He.every((ze,Ye)=>ze===(Ye>=Be?1:0))?Be/16-.5:null});return Re.includes(null)?null:Re},re=(ie,he)=>{if(he===Oe)return[];for(let Re of[[(he+1)/Oe,!1],[1-(he+1)/Oe,!0]]){let Ue=te(...Re),He=de(ie,Ue),Be=He&&re(Ue,he+1);if(Be)return[He,...Be]}return null},xe=Q?re(new Array(32).fill(0),0):null,we=xe&&[0,1].every(ie=>new Set(xe.map(he=>he[ie])).size===Oe);w.ok=!!we,we&&xe.forEach((ie,he)=>w.samples.set(ie,he*2)),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,null),[n,_].forEach(ie=>e.deleteFramebuffer(ie)),e.deleteRenderbuffer(C),e.deleteTexture(D),J()}function O(n,_,C){if(A[0]!==_||A[1]!==C)return!1;for(let D=0;D<16;D++)if(R[D]!==n.viewProj[D])return!1;return!0}function P(n,_,C){A=[_,C],R.set(n.viewProj),o.set(n.inverse),w.step=0,w.ready=!1,w.fresh=!0,M=0}function oe(){return M+=1,M>Hr}function K(n,_=c.width,C=c.height,D=Oe){let H=e.createTexture();return e.bindTexture(e.TEXTURE_2D_ARRAY,H),[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER].forEach(Q=>e.texParameteri(e.TEXTURE_2D_ARRAY,Q,e.NEAREST)),[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T].forEach(Q=>e.texParameteri(e.TEXTURE_2D_ARRAY,Q,e.CLAMP_TO_EDGE)),e.texStorage3D(e.TEXTURE_2D_ARRAY,1,n,_,C,D),H}function X(n,_,C,D=c.width,H=c.height){return Me(e,{width:D,height:H,internalFormat:n,format:_,type:C,filter:e.NEAREST})}let z=()=>[...l.pictures,l.whole,l.mean,l.dark,l.shade];function G(n,_){if(l&&c.width===n&&c.height===_)return!0;q(),c={width:n,height:_,columns:Math.ceil(n/Se),rows:Math.ceil(_/Se)},[F,U,h,u,a,v]=Array.from({length:6},()=>new Uint8Array(c.columns*c.rows)),E=new Uint16Array(c.columns*c.rows*3*4),e.activeTexture(e.TEXTURE15);let C=K(e.RGBA16F),D=K(e.DEPTH_COMPONENT24),H=X(e.RGBA16F,e.RGBA,e.HALF_FLOAT),Q=X(e.DEPTH_COMPONENT24,e.DEPTH_COMPONENT,e.UNSIGNED_INT),te=X(e.RGBA8,e.RGBA,e.UNSIGNED_BYTE),de=X(e.SRGB8_ALPHA8,e.RGBA,e.UNSIGNED_BYTE),re=xe=>{let we=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,we),xe<0?e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,H,0):e.framebufferTextureLayer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,C,0,xe),e.framebufferTextureLayer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,D,0,Math.max(0,xe)),e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE?we:(e.deleteFramebuffer(we),null)};return l={textures:[C,D,H,de,Q,te],pictures:[-1,0,1,2,3].map(re),whole:ye(e,H,Q),mean:ye(e,H),dark:ye(e,te),shade:ye(e,de)},e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D_ARRAY,null),e.bindTexture(e.TEXTURE_2D,null),z().every(Boolean)?!0:(q(),w.ok=!1,!1)}function q(){l&&(J(),z().forEach(n=>e.deleteFramebuffer(n)),l.textures.forEach(n=>e.deleteTexture(n)),l=null),w.step=0,w.ready=!1,w.fresh=!0}function Z(n){n.forEach((_,C)=>{e.activeTexture(e.TEXTURE0+rt.uPlate+C),e.bindTexture(C<2?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D,_)})}function J(){if(!S){e.activeTexture(e.TEXTURE15),S=[K(e.RGBA8,1,1,1),K(e.DEPTH_COMPONENT24,1,1,1)];let n=X(e.RGBA8,e.RGBA,e.UNSIGNED_BYTE,1,1);S.push(n,n,n,n)}Z(S)}function ae(n,_){J(),e.bindFramebuffer(e.FRAMEBUFFER,l.pictures[n]),e.viewport(0,0,c.width,c.height),e.clearColor(_[0],_[1],_[2],0),e.clearDepth(1),e.depthMask(!0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT)}function g({program:n},_){[e.CULL_FACE,e.BLEND].forEach(C=>e.disable(C)),e.enable(e.DEPTH_TEST),e.depthFunc(e.ALWAYS),e.depthMask(!0),e.bindFramebuffer(e.FRAMEBUFFER,_),e.viewport(0,0,c.width,c.height),e.bindVertexArray(f),e.useProgram(n)}let ee=n=>l.textures.map((_,C)=>C===n?S[C]:_);function Ce(){Z(ee(5)),g(t.dim,l.dark),e.drawArrays(e.TRIANGLES,0,3),e.depthFunc(e.LEQUAL),e.bindFramebuffer(e.FRAMEBUFFER,null)}function Pe(n){let _=t.gather.uniforms;Z(ee(2).map((C,D)=>D===4?S[4]:C)),g(t.gather,l.whole),e.uniform4f(_.uHigh,o[1],o[5],o[9],o[13]),e.uniform4f(_.uDeep,o[3],o[7],o[11],o[15]),e.uniform1f(_.uTop,n?n.height+n.swell:1e9),e.drawArrays(e.TRIANGLES,0,3),e.depthFunc(e.LEQUAL),e.bindFramebuffer(e.FRAMEBUFFER,null),Z(l.textures),w.ready=!0,w.fresh=!0}function pe([n,_,C,D]){let H=[Math.max(0,Math.floor(n/Se)),Math.max(0,Math.floor(_/Se)),Math.min(c.columns,Math.ceil(C/Se)),Math.min(c.rows,Math.ceil(D/Se))];return H[0]<H[2]&&H[1]<H[3]?H:null}function be(n,[_,C,D,H]){for(let Q=C;Q<H;Q++)n.fill(1,Q*c.columns+_,Q*c.columns+D)}function Fe(n,_){let{columns:C,rows:D}=c,H=[],Q=0;for(let te=0;te<D;te++){let de=[];for(let re=0;re<C;re++)if(n[te*C+re]){let xe=re;for(;re<C&&n[te*C+re];)re+=1;let we=H.find(he=>E[he]===xe&&E[he+2]===re),ie=we===void 0?(_+Q)*4:we;we===void 0&&(E[ie]=xe,E[ie+1]=te,E[ie+2]=re,Q+=1),E[ie+3]=te+1,de.push(ie)}H=de}return Q}function Ge(n){e.bindBuffer(e.ARRAY_BUFFER,d),e.bufferData(e.ARRAY_BUFFER,E,e.DYNAMIC_DRAW,0,Math.max(1,n)*4)}function le({program:n,uniforms:_},C,D,H=0){e.useProgram(n),e.uniform2f(_.uStep,2*Se/c.width,2*Se/c.height),e.uniform1f(_.uFar,H),e.bindVertexArray(p),e.bindBuffer(e.ARRAY_BUFFER,d),e.vertexAttribPointer(0,4,e.UNSIGNED_SHORT,!1,8,C*8),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,D)}function ve(n,_,C,D){[u,h]=[h,u],h.fill(0),n((Q,te,de,re,xe)=>{let we=xe?Math.max(0,te+re-C)/Math.max(.1,_[1])+re:-1;for(let ie=0;ie<=we;ie+=Math.max(.05,re)){let he=[1/0,1/0,-1/0,-1/0];tt(he,R,c.width,c.height,Q-_[0]*ie,te-_[1]*ie,de-_[2]*ie,1.12*re+Math.min(wt[2],wt[0]+wt[1]*(ie+re)));let Re=pe(he);Re&&be(h,Re)}},()=>{});let H=Fe(h,0);Ge(H),De(I,D,o),Z(ee(3)),e.bindFramebuffer(e.FRAMEBUFFER,l.shade),e.viewport(0,0,c.width,c.height),e.clearColor(1,1,1,1),e.clear(e.COLOR_BUFFER_BIT),[e.DEPTH_TEST,e.CULL_FACE,e.BLEND].forEach(Q=>e.disable(Q)),e.useProgram(t.cast.program),e.uniformMatrix4fv(t.cast.uniforms.uToLight,!1,I),le(t.cast,0,H),T=!0}function x(n){let _=[],C=[1/0,1/0,-1/0,-1/0];n((D,H,Q,te)=>tt(C,R,c.width,c.height,D,H,Q,te),()=>{let D=pe(C);D&&_.push(D),C=[1/0,1/0,-1/0,-1/0]}),V(_),[U,F]=[F,U],F.fill(0),_.forEach(D=>be(F,D)),y=(y+1)%ar;for(let D=0;D<v.length;D++)a[D]=T&&u[D]||(T||w.fresh)&&h[D]||i&&Math.floor(D/c.columns)%ar===y?1:0,v[D]=w.fresh||a[D]||U[D]||F[D]?1:0;_.forEach((D,H)=>E.set(D,H*4)),s[0]=_.length,s[1]=Fe(a,s[0]),s[2]=Fe(v,s[0]+s[1]),Ge(s[0]+s[1]+s[2]),w.areas=_.map(([D,H,Q,te])=>[D*Se,H*Se,Math.min(c.width,Q*Se),Math.min(c.height,te*Se)]),w.fresh=!1,T=!1}function V(n){let _=([C,D,H,Q])=>(H-C)*(Q-D);for(let C=0;C<n.length;C++)for(let D=C+1;D<n.length;D++){let[H,Q]=[n[C],n[D]],te=[Math.min(H[0],Q[0]),Math.min(H[1],Q[1]),Math.max(H[2],Q[2]),Math.max(H[3],Q[3])];_(te)<=_(H)+_(Q)+Gr&&(n[C]=te,n.splice(D,1),D=C)}}function $(){s[1]&&(Z(ee(2)),[e.DEPTH_TEST,e.CULL_FACE,e.BLEND].forEach(n=>e.disable(n)),e.bindFramebuffer(e.FRAMEBUFFER,l.mean),e.viewport(0,0,c.width,c.height),e.colorMask(!0,!0,!0,!1),le(t.picture,s[0],s[1]),e.colorMask(!0,!0,!0,!0))}function L(){Z(l.textures),N(l.textures[2]),[e.DEPTH_TEST,e.CULL_FACE,e.BLEND].forEach(n=>e.disable(n)),le(t.copy,s[0]+s[1],s[2]),N(null)}function j(){e.enable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.depthFunc(e.ALWAYS),e.depthMask(!0),e.colorMask(!1,!1,!1,!1),le(t.areas,0,s[0],1),e.colorMask(!0,!0,!0,!0),e.depthFunc(e.LEQUAL)}function Y(){e.disable(e.CULL_FACE),e.depthMask(!1),le(t.copy,0,s[0],1),e.depthMask(!0)}function N(n){e.activeTexture(e.TEXTURE0+rt.uPicture),e.bindTexture(e.TEXTURE_2D,n)}function ue(){q(),e.deleteBuffer(d),[p,f].forEach(n=>e.deleteVertexArray(n)),(S||[]).forEach(n=>e.deleteTexture(n)),S=null,w.programs.forEach(n=>e.deleteProgram(n.program))}return w}var ur=`
vec3 decode(vec3 c) {
return c / max(1.0 - max(max(c.r, c.g), c.b), 1e-3);
}
`,Yr=`${ce}${ur}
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
`,Qr=`${ce}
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
`,Kr=`${ce}${ur}${Ot}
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
`,Zr=6;function fr(e,i){let b={down:fe(e,We,Yr,{uSource:0}),up:fe(e,We,Qr,{uSource:0}),composite:fe(e,We,Kr,{uScene:0,uBloom:1})},t=e.createVertexArray(),f=i.floatTargets,d={width:0,height:0},p=null;function R(){Object.values(b).forEach(u=>st(e,u))}function o(){p&&(e.deleteFramebuffer(p.msaa),e.deleteFramebuffer(p.resolve),e.deleteRenderbuffer(p.color),e.deleteRenderbuffer(p.depth),e.deleteRenderbuffer(p.single),e.deleteTexture(p.scene),p.levels.forEach(u=>{e.deleteFramebuffer(u.framebuffer),e.deleteTexture(u.texture)}),p=null)}function I(u,a){let v=[],T=u,y=a;for(let E=0;E<Zr&&Math.min(T,y)>24;E++){T=Math.max(1,T>>1),y=Math.max(1,y>>1);let s=Me(e,{width:T,height:y,internalFormat:e.R11F_G11F_B10F,format:e.RGB,type:e.HALF_FLOAT}),w=ye(e,s);if(w||(e.deleteTexture(s),s=Me(e,{width:T,height:y,internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}),w=ye(e,s)),!w){e.deleteTexture(s);break}v.push({texture:s,framebuffer:w,width:T,height:y})}return v}function A(u,a,v){if(u===d.width&&a===d.height&&p)return!0;o(),d={width:u,height:a},e.activeTexture(e.TEXTURE15);let T=f?e.RGBA16F:e.RGBA8,y=Math.min(4,i.maxSamples),E=je(e,T,u,a,y),s=je(e,e.DEPTH_COMPONENT24,u,a,y),w=ye(e,E,s),k=Me(e,{width:u,height:a,internalFormat:T,format:e.RGBA,type:f?e.HALF_FLOAT:e.UNSIGNED_BYTE}),O=v?je(e,e.DEPTH_COMPONENT24,u,a):null,P=ye(e,k,O);return p={color:E,depth:s,msaa:w,scene:k,single:O,resolve:P,levels:f?I(u,a):[]},!w||!P?(o(),!1):!0}function c(u,a=!1){e.bindFramebuffer(e.FRAMEBUFFER,p.msaa),e.viewport(0,0,d.width,d.height),e.clearColor(u[0],u[1],u[2],0),e.clearDepth(a?0:1),e.depthMask(!0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.clearDepth(1)}function l(){e.bindFramebuffer(e.FRAMEBUFFER,p.resolve),e.viewport(0,0,d.width,d.height),e.clearDepth(1),e.depthMask(!0),e.clear(e.DEPTH_BUFFER_BIT)}function S(u=null){e.bindFramebuffer(e.READ_FRAMEBUFFER,p.msaa),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,p.resolve),(u||[[0,0,d.width,d.height]]).forEach(([a,v,T,y])=>{e.blitFramebuffer(a,v,T,y,a,v,T,y,e.COLOR_BUFFER_BIT,e.NEAREST)}),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)}function M(u,a,v,T,y,E){e.bindFramebuffer(e.FRAMEBUFFER,T),e.viewport(0,0,y,E),e.useProgram(u.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,a),e.uniform2f(u.uniforms.uTexel,v[0],v[1]),e.drawArrays(e.TRIANGLES,0,3)}let F=new Float32Array(2);function U(u,a,{exposure:v,bloom:T,vignette:y,seed:E}){let{levels:s}=p;e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.bindVertexArray(t);let w=T>0&&s.length>1;if(w){let O=b.down;e.useProgram(O.program);for(let P=0;P<s.length;P++){let oe=P===0?p.scene:s[P-1].texture,K=P===0?d:s[P-1];e.useProgram(O.program),e.uniform1i(O.uniforms.uFirst,P===0?1:0),F[0]=1/K.width,F[1]=1/K.height,M(O,oe,F,s[P].framebuffer,s[P].width,s[P].height)}e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE);for(let P=s.length-1;P>0;P--)F[0]=1/s[P].width,F[1]=1/s[P].height,M(b.up,s[P].texture,F,s[P-1].framebuffer,s[P-1].width,s[P-1].height);e.disable(e.BLEND)}let k=b.composite;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,u,a),e.useProgram(k.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,p.scene),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,w?s[0].texture:p.scene),e.uniform1f(k.uniforms.uExposure,v),e.uniform1f(k.uniforms.uBloomStrength,w?T/s.length:0),e.uniform1f(k.uniforms.uVignette,y),e.uniform1f(k.uniforms.uSeed,E),e.uniform1i(k.uniforms.uScaled,d.width<u?1:0),e.drawArrays(e.TRIANGLES,0,3)}function h(){o(),Object.values(b).forEach(u=>e.deleteProgram(u.program)),e.deleteVertexArray(t)}return{programs:Object.values(b),finish:R,resize:A,release:o,begin:c,picture:l,resolve:S,end:U,dispose:h,get size(){return d},get scene(){return p.scene}}}var Jr=.075;function lr(e,i){let b=()=>Me(e,{width:i,height:i,internalFormat:e.DEPTH_COMPONENT24,format:e.DEPTH_COMPONENT,type:e.UNSIGNED_INT,filter:e.NEAREST}),t=null,f=null,d=null,p=e.createSampler(),R=e.createSampler(),o=me(),I=me(),A=new Float32Array(3),c=new Float32Array(3),l={size:i,viewProj:me(),penumbra:0,texel:0,ok:!1,make:S,release:M,fit:F,begin:U,bind:h,dispose:u};[[p,e.LINEAR],[R,e.NEAREST]].forEach(([a,v])=>{e.samplerParameteri(a,e.TEXTURE_MIN_FILTER,v),e.samplerParameteri(a,e.TEXTURE_MAG_FILTER,v),e.samplerParameteri(a,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.samplerParameteri(a,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}),e.samplerParameteri(p,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.samplerParameteri(p,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);function S(){return t?!1:(e.activeTexture(e.TEXTURE15),t=b(),f=ye(e,null,t),e.bindTexture(e.TEXTURE_2D,null),l.ok=!!f,!0)}function M(){[{texture:t,framebuffer:f},d||{}].forEach(a=>{e.deleteFramebuffer(a.framebuffer||null),e.deleteTexture(a.texture||null)}),t=null,f=null,d=null,l.ok=!1}function F(a,v,T){let y=T*.25,E=T*4;A[0]=v[0]+a[0]*T*2,A[1]=v[1]+a[1]*T*2,A[2]=v[2]+a[2]*T*2,c[0]=0,c[1]=Math.abs(a[1])>.99?0:1,c[2]=Math.abs(a[1])>.99?1:0,ct(o,A,v,c),It(I,-T,T,-T,T,y,E),De(l.viewProj,I,o),l.texel=2*T/i,l.penumbra=(E-y)*Jr/l.texel}function U(a=!1,v=!1){a&&!d&&(e.activeTexture(e.TEXTURE15),d={texture:b()},d.framebuffer=ye(e,null,d.texture),e.bindTexture(e.TEXTURE_2D,null)),e.bindFramebuffer(e.FRAMEBUFFER,a?d.framebuffer:f),e.viewport(0,0,i,i),e.depthMask(!0),v?(e.bindFramebuffer(e.READ_FRAMEBUFFER,d.framebuffer),e.blitFramebuffer(0,0,i,i,0,0,i,i,e.DEPTH_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)):(e.clearDepth(1),e.clear(e.DEPTH_BUFFER_BIT)),e.enable(e.DEPTH_TEST),e.depthFunc(e.LESS),e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(1.6,2.5)}function h(a,v,T=!1){[[a,p],[v,R]].forEach(([y,E])=>{e.activeTexture(e.TEXTURE0+y),e.bindTexture(e.TEXTURE_2D,T?d.texture:t),e.bindSampler(y,E)})}function u(){M(),e.deleteSampler(p),e.deleteSampler(R)}return l}var dr="IntroAI 3D Inter",_e=44,hr=7,ke=512,wr="\u2190\u2191\u2192\u2193",gr=`${Array.from({length:95},(e,i)=>String.fromCharCode(32+i)).join("")}\u2212\xD7\xB7\u2013${wr}`,ot=16,eo=`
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
`,xr=`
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
`,to=`${xr}${et}
void main() {
vec4 c = glyph();
if (c.a < 0.004) {
discard;
}
writeColor(c.rgb, c.a);
}
`,ro=`${xr}
layout(location = 0) out vec4 outColor;
void main() {
vec4 c = glyph();
if (c.a < 0.004) {
discard;
}
outColor = c;
}
`,nt=1e20;function mr(e,i,b,t,f,d,p){for(let o=0;o<t;o++)f[o]=e[i+o*b];d[0]=0,p[0]=-nt,p[1]=nt;let R=0;for(let o=1;o<t;o++){let I=(f[o]+o*o-(f[d[R]]+d[R]*d[R]))/(2*o-2*d[R]);for(;I<=p[R];)R-=1,I=(f[o]+o*o-(f[d[R]]+d[R]*d[R]))/(2*o-2*d[R]);R+=1,d[R]=o,p[R]=I,p[R+1]=nt}R=0;for(let o=0;o<t;o++){for(;p[R+1]<o;)R+=1;e[i+o*b]=(o-d[R])*(o-d[R])+f[d[R]]}}function pr(e,i,b,t){for(let f=0;f<i;f++)mr(e,f,i,b,t.f,t.v,t.z);for(let f=0;f<b;f++)mr(e,f*i,1,i,t.f,t.v,t.z)}function Er(e,i){return(typeof OffscreenCanvas=="function"?new OffscreenCanvas(e,i):Object.assign(document.createElement("canvas"),{width:e,height:i})).getContext("2d",{willReadFrequently:!0})}function oo(e,i,b,t,f){let d={"\u2191":0,"\u2192":Math.PI/2,"\u2193":Math.PI,"\u2190":-Math.PI/2}[i];e.save(),e.translate(b,t),e.rotate(d),e.beginPath(),e.moveTo(0,-.36*f),e.lineTo(.27*f,-.07*f),e.lineTo(.085*f,-.07*f),e.lineTo(.085*f,.34*f),e.lineTo(-.085*f,.34*f),e.lineTo(-.085*f,-.07*f),e.lineTo(-.27*f,-.07*f),e.closePath(),e.fill(),e.restore()}async function Tr(e,i=1500){let b="sans-serif";if(e&&typeof FontFace=="function"&&self.fonts)try{let a=new FontFace(dr,`url(${e})`,{weight:"100 900"});await Promise.race([a.load(),new Promise((v,T)=>setTimeout(T,i))]),self.fonts.add(a),b=`"${dr}", sans-serif`}catch{}let t=`500 ${_e}px ${b}`,f=Er(8,8),d=new Map,p=hr+1,R=0,o=0,I=0;f.font=t;let A=[...gr].map(a=>{let v=wr.includes(a),T=f.measureText(a===" "?"n":a),y=Math.ceil(v?.3*_e:T.actualBoundingBoxLeft),E=Math.ceil(v?.3*_e:T.actualBoundingBoxRight),s=Math.ceil(v?.62*_e:T.actualBoundingBoxAscent),w=Math.ceil(v?.1*_e:T.actualBoundingBoxDescent),k=v?.72*_e:f.measureText(a).width,O=a===" "?0:y+E+2*p,P=a===" "?0:s+w+2*p;R+O>ke&&(R=0,o+=I,I=0);let oe={char:a,arrow:v,left:y,right:E,ascent:s,descent:w,advance:k,width:O,height:P,x:R,y:o};return R+=O,I=Math.max(I,P),oe}),c=o+I,l=Er(ke,c);l.font=t,l.fillStyle="#fff",l.textBaseline="alphabetic",A.forEach(a=>{a.width&&(a.arrow?oo(l,a.char,a.x+p+a.left,a.y+p+a.ascent-.26*_e,_e):l.fillText(a.char,a.x+p+a.left,a.y+p+a.ascent))});let S=l.getImageData(0,0,ke,c).data,M=new Uint8Array(ke*c),F=Math.max(...A.map(a=>Math.max(a.width,a.height))),U=new Float64Array(F*F),h=new Float64Array(F*F),u={f:new Float64Array(F),v:new Uint16Array(F),z:new Float64Array(F+1)};return A.forEach(a=>{let{width:v,height:T}=a;if(d.set(a.char,{advance:a.advance/_e,x0:-(a.left+p)/_e,x1:(a.right+p)/_e,y0:-(a.descent+p)/_e,y1:(a.ascent+p)/_e,u0:a.x/ke,v0:a.y/c,u1:(a.x+v)/ke,v1:(a.y+T)/c,blank:!v}),!!v){for(let y=0;y<T;y++)for(let E=0;E<v;E++){let s=S[4*((a.y+y)*ke+a.x+E)+3]/255,w=y*v+E;U[w]=s===1?0:s===0?nt:Math.max(0,.5-s)**2,h[w]=s===1?nt:s===0?0:Math.max(0,s-.5)**2}pr(U,v,T,u),pr(h,v,T,u);for(let y=0;y<T;y++)for(let E=0;E<v;E++){let s=y*v+E,w=Math.sqrt(U[s])-Math.sqrt(h[s]);M[(a.y+y)*ke+a.x+E]=Math.round(255*Math.min(1,Math.max(0,.5-w/(2*hr))))}}}),{width:ke,height:c,data:M,glyphs:d}}function Fr(e,i){let b=`${ce}${Ae}${eo}`,t={uAtlas:5},f=new Set,d=null,p=null;function R(){d={world:fe(e,b,`${ce}${Ae}${to}`,t),overlay:fe(e,b,`${ce}${Ae}${ro}`,t)},e.pixelStorei(e.UNPACK_ALIGNMENT,1),p=Me(e,{width:i.width,height:i.height,internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,data:i.data}),e.pixelStorei(e.UNPACK_ALIGNMENT,4),f.forEach(A=>A())}function o(A){let c=new Float32Array(A*ot),l=ot*4,S=new Int8Array(24),M=null,F=null,U=0,h=-1;function u(){M=Ht(e,e.ARRAY_BUFFER,c.byteLength,e.DYNAMIC_DRAW),F=zt(e,[3,4,5,6].map((y,E)=>({buffer:M,location:y,size:4,stride:l,offset:E*16,divisor:1}))),h=-1}u(),f.add(u);function a(y,E,s,w,k,O,P,oe,K){let X=i.glyphs.get(y)||i.glyphs.get("?");if(!X.blank&&U<A){let z=U*ot;c[z]=E,c[z+1]=s,c[z+2]=w,c[z+3]=k,c[z+4]=O+X.x0,c[z+5]=P+X.y0,c[z+6]=O+X.x1,c[z+7]=P+X.y1,c[z+8]=X.u0,c[z+9]=X.v0,c[z+10]=X.u1,c[z+11]=X.v1,c[z+12]=oe[0],c[z+13]=oe[1],c[z+14]=oe[2],c[z+15]=K,U+=1}return X.advance}function v(y){let E=0;for(let s=0;s<y.length;s++){let w=i.glyphs.get(y[s])||i.glyphs.get("?");E+=w.advance}return E}return{get count(){return U},clear(){U=0,h=-1},text(y,E,s,w,k,O,P=.5,oe=-.36,K=1){let X=v(y),z=-X*P;for(let G=0;G<y.length;G++)z+=a(y[G],E,s,w,k,z,oe,O,K);return X},number(y,E,s,w,k,O,P,oe=.5,K=-.36,X=1){let z=10**E,G=Math.round(Math.abs(y)*z);Math.abs(Math.abs(y)*z-Math.floor(Math.abs(y)*z)-.5)<1e-9&&(G=Math.round(Number(Math.abs(y).toFixed(E))*z));let q=0;do S[q]=G%10,G=Math.floor(G/10),q+=1;while(G>0||q<=E);let Z=!1,J=E?i.glyphs.get(".").advance:0;for(let ee=0;ee<q;ee++)Z=Z||S[ee]!==0,J+=i.glyphs.get(vr[S[ee]]).advance;let ae=y<0&&Z;ae&&(J+=i.glyphs.get("\u2212").advance);let g=-J*oe;ae&&(g+=a("\u2212",s,w,k,O,g,K,P,X));for(let ee=q-1;ee>=0;ee--)g+=a(vr[S[ee]],s,w,k,O,g,K,P,X),ee===E&&E&&(g+=a(".",s,w,k,O,g,K,P,X));return J},panel(y,E,s,w,k,O,P,oe,K,X,z=!1){if(U<A){let G=U*ot;c[G]=y,c[G+1]=E,c[G+2]=s,c[G+3]=1,c[G+4]=w,c[G+5]=k,c[G+6]=O,c[G+7]=P,c[G+8]=-1,c[G+9]=oe,c[G+10]=z?1:0,c[G+11]=0,c[G+12]=K[0],c[G+13]=K[1],c[G+14]=K[2],c[G+15]=X,U+=1}},width:v,draw({world:y,right:E,up:s,screenWidth:w,screenHeight:k,halo:O,haloWidth:P=.12,pixels:oe=!1}){if(!U)return;h!==U&&(jt(e,M,c,U*ot),h=U);let K=y?d.world:d.overlay,X=K.uniforms;e.useProgram(K.program),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,p),e.uniform1i(X.uMode,y?0:oe?2:1),y?(e.uniform3f(X.uRight,E[0],E[1],E[2]),e.uniform3f(X.uUp,s[0],s[1],s[2])):e.uniform2f(X.uScreen,w,k),e.uniform4f(X.uHalo,O[0],O[1],O[2],O[3]),e.uniform1f(X.uHaloWidth,P),e.bindVertexArray(F),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,U)},touch(){h=-1},dispose(){f.delete(u),e.deleteBuffer(M),e.deleteVertexArray(F)}}}function I(){e.deleteTexture(p),Object.values(d).forEach(A=>e.deleteProgram(A.program))}return R(),{get programs(){return Object.values(d)},batch:o,restore:R,dispose:I}}var vr="0123456789";function yt(e){let i=String(e.getParameter(e.RENDERER)),b=i.startsWith("WebKit")&&e.getExtension("WEBGL_debug_renderer_info");return b?String(e.getParameter(b.UNMASKED_RENDERER_WEBGL)):i}var yr=e=>/swiftshader|llvmpipe|softpipe|basic render|software/i.test(yt(e));var Ie={uShadowMap:6,uShadowDepth:7},qe=4096,ao=9.2,io=24e5,co=1e3,At=[[-1,-1],[1,-1],[1,1],[-1,1]],bt=4,so=12e3,uo=5e3,fo=3e3,lo=`
layout(location = 0) in vec3 aPosition;
uniform float uSize;
out vec3 vWorld;
void main() {
vWorld = vec3(uFootprint.x + aPosition.x * uSize, uFloor.x, uFootprint.y + aPosition.z * uSize);
gl_Position = uViewProj * vec4(vWorld, 1.0);
}
`,ho=`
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
`;function Ar(e,i,b){let t=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!1,failIfMajorPerformanceCaveat:!i.software,powerPreference:"high-performance"});if(!t)return null;if(!i.software&&yr(t))return pt(),null;let f={floatTargets:!1,maxSamples:0,timer:!1},d=null;function p(){d=t.getExtension("EXT_disjoint_timer_query_webgl2"),f.floatTargets=!!t.getExtension("EXT_color_buffer_float"),f.maxSamples=t.getParameter(t.MAX_SAMPLES)||0,f.timer=!!d,t.getExtension("KHR_parallel_shader_compile")}p();let R=i.id,o=new Float32Array(232),I=new Float32Array(3),A=i.debug?{intervals:new Float32Array(qe),cpu:new Float32Array(qe),gpu:new Float32Array(qe),draws:new Float32Array(qe),count:0,gpuCount:0,drawCalls:0}:null,c=[],l=[],S=[],M={exposure:1,bloom:0,vignette:0,seed:0},F=[],U=null,h=null,u=null,a=null,v=null,T=null,y=!1,E=0,s=!1,w=!1,k=!1,O=!1,P=!1,oe=0,K=!1,X=Promise.resolve(),z=0,G=0,q=!1,Z=!0,J=!0,ae=!0,g=[],ee={projection:me(),viewProj:me()},Ce=!1,Pe=0,pe=Math.max(1,i.width),be=Math.max(1,i.height),Fe=i.ratio||1,Ge=0,le=1,ve=1,x=null,V=!1,$=0,L=0,j=null,Y=null,N={id:null,x:0,y:0,t:0,origin:new Float32Array(3),direction:new Float32Array(3)},ue=new Set,n={gl:t,caps:f,context:null,colors:i.colors,dark:i.dark,still:i.still,studio:null,camera:null,text:null,atlas:null,width:pe,height:be,ratio:Fe,renderWidth:1,renderHeight:1,floor:{height:0,footprint:[0,0,1,1],contact:.35,reach:.25,pool:3,shadowReach:2},bounds:{center:[0,0,0],radius:1},lightCount:0,fog:0,reflection:null,reflected:!1,mist:null,smooth:!0,plated:!1,seen:Ft,program:_,link:C,once:r=>S.push(r),mesh:(r,m)=>Et(t,r,m),send:r=>b({type:"scene",id:R,message:r}),redraw(){Z=!0,i.schedule()},shadowsMoved(r=!1){J=!0,ae=ae||r},sees:(r,m,B,W)=>ft(g,r,m,B,W),drawFloor(){t.depthFunc(t.LESS),St(),t.depthFunc(t.LEQUAL)},light:D};function _({vertex:r,fragment:m,samplers:B={},shadow:W=!1}){let se={...B,...Ie,...xt,uAir:ut},ne=n.plated?cr:`void among() {}
`,Te={color:fe(t,`${ce}${Ae}${r}`,`${ce}${n.mist?`#define MIST
`:""}${Ae}${ge}${et}${ne}${m}`,se),shadow:W?fe(t,`${ce}#define SHADOW
${Ae}${r}`,Ke,{}):null};return l.push(Te.color),Te.shadow&&l.push(Te.shadow),Te}function C(r,m,B={}){let W=fe(t,r,m,B);return l.push(W),W}function D(r,m,B,W,se,ne,Te,Ne){let Ee=124+r*8;o[Ee]=m,o[Ee+1]=B,o[Ee+2]=W,o[Ee+3]=se,o[Ee+4]=ne,o[Ee+5]=Te,o[Ee+6]=Ne,o[Ee+7]=0}function H(){for(c.length=0,$=0,L=0;A&&d&&c.length<4;)c.push(t.createQuery())}function Q(){let r=fe(t,`${ce}${Ae}${lo}`,`${ce}${Ae}${ge}${et}${ho}`,Ie),m=t.createBuffer();return t.bindBuffer(t.UNIFORM_BUFFER,m),t.bufferData(t.UNIFORM_BUFFER,o.byteLength,t.DYNAMIC_DRAW),t.bindBufferBase(t.UNIFORM_BUFFER,0,m),n.context={},Ce=!1,l.push(r),{ubo:m,post:fr(t,f),shadows:lr(t,1024),floor:{program:r,mesh:Et(t,Xt())}}}function te(r){n.plated=!!r.movers,r.gpu(),n.plated&&(h.plate=sr(t,!!n.mist),l.push(...h.plate.programs)),n.reflection&&(h.mirror=nr(t),l.push(h.mirror.program))}function de(r,m){let B=E;O=!1,setTimeout(()=>{B===E&&!w&&!t.isContextLost()&&i.fail(r,m)},100)}let re=r=>n.context===r&&!w&&!t.isContextLost();function xe(){let{context:r}=n,m=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);return t.flush(),new Promise(B=>{let W=()=>{if(re(r)&&t.getSyncParameter(m,t.SYNC_STATUS)!==t.SIGNALED){setTimeout(W,4);return}t.deleteSync(m),B()};setTimeout(W)})}function we(){return X=X.then(async()=>{let{context:r}=n,m=()=>h&&re(r)?[...h.post.programs,...l].find(W=>W.sources):null,B=0;for(let W=m();W;W=m())B+=W.sources[1].length,Gt(t,W),B>so&&(await xe(),B=0);await xe()}),X}async function ie(){let{context:r}=n,m=t.getExtension("KHR_parallel_shader_compile"),B=({program:W})=>!t.getProgramParameter(W,m.COMPLETION_STATUS_KHR);for(await we();m&&re(r)&&(l.some(B)||h.post.programs.some(B));)await new Promise(W=>{setTimeout(W,8)})}function he(){try{for(h.post.finish();l.length;)st(t,l.shift())}catch(r){return de("shader",r),!1}return S.splice(0).forEach(r=>r()),h.plate&&!h.plate.measured&&h.plate.measure(),!0}function Re(){e.width=Math.max(1,Math.round(pe*Fe)),e.height=Math.max(1,Math.round(be*Fe)),n.width=pe,n.height=be,n.ratio=Fe,a.resize(pe,be);let r=Math.min(1,Math.sqrt(io/(pe*be*Fe*Fe)));le=Math.max(1,Math.round(pe*Fe*r)),ve=Math.max(1,Math.round(be*Fe*r)),n.renderWidth=le,n.renderHeight=ve}function Ue(){h.shadows.make()&&(J=!0,ae=!0),n.mist&&n.mist.make();let r=!!(h.plate&&h.plate.ok);return!P&&h.mirror&&h.mirror.make(le,ve,r&&!n.still),!P&&r&&!n.still&&h.plate.resize(le,ve),h.post.resize(le,ve,r)?!0:(de("targets"),!1)}function He(){clearTimeout(G),q||(G=setTimeout(()=>{O&&[h.post,h.shadows,h.mirror,n.mist,h.plate].forEach(r=>r&&r.release())},fo))}function Be(){clearTimeout(z),s&&q&&(z=setTimeout(()=>i.fail("lost"),uo))}function ze(){T=n.colors,x=kt(n.colors,n.dark),n.studio=x;let r=Math.max(...x.backdrop);for(let m=0;m<3;m++)I[m]=x.backdrop[m]/(1+r);Ye()}function Ye(){h&&x&&(h.shadows.fit(x.light.direction,n.bounds.center,n.bounds.radius),J=!0,ae=!0)}function $e(){t.bindBuffer(t.UNIFORM_BUFFER,h.ubo),t.bufferData(t.UNIFORM_BUFFER,o,t.DYNAMIC_DRAW)}function Rt(r){let{mirror:m}=h;n.reflected=m.aim(a,n.reflection,le,ve)&&m.begin(le,ve,r==="still",r==="moving"?u.movers:null),n.reflected&&(o.set(m.view,0),o.set(m.projection,16),o.set(m.viewProj,32),o[65]=m.eye,o[219]=0,o[228]=0,$e(),g=m.planes,n.smooth=!1,u.draw("reflection",r),n.smooth=!0,m.end(),o.set(a.view,0),o.set(a.projection,16),o.set(a.viewProj,32),o[65]=a.eye[1],o[219]=Ze()?1:0,o[228]=r==="moving"?1:0,$e())}function Mr(){let{shadows:r}=h;g=[],t.enable(t.CULL_FACE),t.cullFace(t.BACK),u.settled&&ae&&(r.begin(!0),u.settled(),ae=!1,u.shaded&&(t.disable(t.POLYGON_OFFSET_FILL),r.bind(Ie.uShadowMap,Ie.uShadowDepth,!0),u.shaded())),r.begin(!1,!!u.settled),u.draw("shadow"),t.disable(t.POLYGON_OFFSET_FILL),J=!1}function Mt(r){let{light:m,env:B}=x,W=le,se=ve,{floor:ne}=n;o.set(a.view,0),o.set(a.projection,16),o.set(a.viewProj,32),o.set(h.shadows.viewProj,48),o[64]=a.eye[0],o[65]=a.eye[1],o[66]=a.eye[2],o[67]=r,o[68]=m.direction[0],o[69]=m.direction[1],o[70]=m.direction[2],o[71]=m.intensity,o[72]=m.color[0],o[73]=m.color[1],o[74]=m.color[2],o[75]=h.shadows.penumbra,o[76]=W,o[77]=se,o[78]=1/W,o[79]=1/se,o[80]=1/h.shadows.size,o[81]=.001,o[82]=h.shadows.ok?1:0,o[83]=m.shadow,o.set(B,84),o[156]=x.backdrop[0],o[157]=x.backdrop[1],o[158]=x.backdrop[2],o[159]=n.dark?1:0,o[160]=x.fog[0],o[161]=x.fog[1],o[162]=x.fog[2],o[163]=n.fog,o[164]=ne.height,o[165]=ne.pool,o[166]=x.pool,o[167]=n.lightCount,o[168]=ne.footprint[0],o[169]=ne.footprint[1],o[170]=ne.footprint[2],o[171]=ne.footprint[3],o[172]=ne.contact,o[173]=ne.reach,o[174]=ne.shadowReach,o[175]=0,o[176]=x.exposure,o[177]=n.still?1:0,o[178]=h.shadows.texel*2.5,o[179]=0,o.set(x.sh,180),o[219]=0,Ze()&&n.mist.aim(o,216),h.plate&&o.set(h.plate.samples,220),$e()}let Ze=()=>!!(n.mist&&n.mist.ok);function at(){t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.enable(t.CULL_FACE),t.cullFace(t.BACK),t.disable(t.BLEND)}function _r(){h.post.begin(I),at(),!Ze()&&!u.drawsFloor&&St(),g=Ve(At,a.viewProj),u.draw("color"),h.post.resolve()}function Sr(r){let{plate:m,post:B,shadows:W}=h;(r||m.fresh)&&(W.bind(...ir,!0),m.cast(u.movers,x.light.direction,n.reflection?n.reflection.height:n.floor.height,W.viewProj)),m.mark(u.movers),g=Ve(At,a.viewProj),m.renew(),B.picture(),m.restore(),at(),n.smooth=!1,u.draw("color","water"),n.smooth=!0,B.begin(I,!0),m.read(B.scene),m.open(),at(),u.draw("color","moving"),u.draw("color","surface"),m.behind(),m.read(null),B.resolve(m.areas)}function _t(){let{plate:r,shadows:m}=h,B=r.step;if(B>bt||!r.resize(le,ve))return;m.bind(Ie.uShadowMap,Ie.uShadowDepth,!0);let[W,se]=[0,1].map(ne=>r.samples[Math.max(0,B-1)*2+ne]);ee.projection.set(a.projection),ee.projection[8]+=2*W/le,ee.projection[9]+=2*se/ve,De(ee.viewProj,ee.projection,a.view),o.set(ee.projection,16),o.set(ee.viewProj,32),o[71]=B?x.light.intensity:0,o[179]=5.588238*Math.max(0,B-1),$e(),r.begin(B,I),at(),g=Ve(At,a.viewProj),n.smooth=!1,u.draw("color","still"),n.smooth=!0,o.set(a.projection,16),o.set(a.viewProj,32),o[71]=x.light.intensity,o[179]=0,$e(),B===1&&r.dim(),B===bt&&(n.reflection&&Rt("still"),r.gather(n.reflection),Ze()&&n.mist.keep()),m.bind(Ie.uShadowMap,Ie.uShadowDepth),r.step+=1}function Pr(r,m){o.set(r,48),$e(),m(),o.set(h.shadows.viewProj,48),$e()}function St(){let{floor:r}=h;t.useProgram(r.program.program),t.uniform1f(r.program.uniforms.uSize,n.bounds.radius*40),$t(t,r.mesh)}function Ur(){return!d||$-L>=c.length?!1:(t.beginQuery(d.TIME_ELAPSED_EXT,c[$%c.length]),$+=1,!0)}function Dr(){for(;L<$&&t.getQueryParameter(c[L%c.length],t.QUERY_RESULT_AVAILABLE);){let r=c[L%c.length],m=t.getParameter(d.GPU_DISJOINT_EXT),B=t.getQueryParameter(r,t.QUERY_RESULT)/1e6;L+=1,m||(A.gpu[A.gpuCount%qe]=B,A.gpuCount+=1)}}function Lr(r){let m=A?performance.now():0,B=Pe?r-Pe:0,W=Pe&&V?Math.min(B,co)/1e3:1/60,se=P||!oe?W:0;Dr(),Pe=r,Z=!1;let ne=a.update(se);j&&u.hover&&(a.ray(j.x,j.y,j.origin,j.direction),u.hover(j.origin,j.direction)),Ce||(Mt(r/1e3),Ce=!0);let Te=u.update?u.update(se,r/1e3):!1;if(l.length&&!he()||!Ue()){Z=!0;return}let Ne=Ur(),Ee=h.plate&&h.plate.ok&&h.shadows.ok&&!n.still?h.plate:null;(Ee?ae||!u.stands()||!Ee.shows(a,le,ve):h.plate)&&h.plate.restart(a,le,ve);let Xe=!!(Ee&&Ee.ready);o[228]=Xe?1:0,Mt(r/1e3);let Ct=J&&h.shadows.ok&&u.draw;if(Ct&&Mr(),h.shadows.bind(Ie.uShadowMap,Ie.uShadowDepth),g=[],Ze()&&(n.mist.prepare(x.light.direction,Pr),n.mist[Xe?"creep":"draw"]()),n.reflection&&u.draw&&Rt(Xe?"moving":"all"),Xe?Sr(Ct):_r(),t.disable(t.BLEND),t.depthMask(!0),M.exposure=x.exposure,M.bloom=n.dark?.085:.035,M.vignette=n.dark?.32:.04,M.seed=r%997/997*61,h.post.end(e.width,e.height,M),u.overlay&&(t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),u.overlay(e.width,e.height),t.disable(t.BLEND)),Ee&&!Xe&&!P){for(let Qe=0;Qe<=bt;Qe++)_t();Z=!0}else Ee&&!Xe&&!ne&&Ee.rests()&&_t();if(Ne&&t.endQuery(d.TIME_ELAPSED_EXT),Z=Z||ne||Te,V=Z,A){let Qe=A.count%qe;A.intervals[Qe]=B,A.cpu[Qe]=performance.now()-m,A.draws[Qe]=A.drawCalls,A.drawCalls=0,A.count+=1}P||(oe+=1,Cr(Xe||!Ee||oe>1))}async function Cr(r){let m=E;K=!0,await xe(),!(m!==E||w||s)&&(K=!1,Pe=0,r&&(Ut(!1),P=!0,b({type:"ready",id:R})),i.schedule())}if(A){let{drawArrays:r,drawElements:m,drawArraysInstanced:B,drawElementsInstanced:W}=t;t.drawArrays=(se,ne,Te)=>{A.drawCalls+=1,r.call(t,se,ne,Te)},t.drawElements=(se,ne,Te,Ne)=>{A.drawCalls+=1,m.call(t,se,ne,Te,Ne)},t.drawArraysInstanced=(se,ne,Te,Ne)=>{A.drawCalls+=1,B.call(t,se,ne,Te,Ne)},t.drawElementsInstanced=(se,ne,Te,Ne,Ee)=>{A.drawCalls+=1,W.call(t,se,ne,Te,Ne,Ee)}}function mt(r,m){return r.length?r[Math.min(r.length-1,Math.floor(m*r.length))]:0}function it(r,m){let B=Array.from(r.subarray(0,Math.min(m,qe))).filter(W=>W>0).sort((W,se)=>W-se);return{frames:B.length,median:mt(B,.5),p95:mt(B,.95),p99:mt(B,.99),max:B.length?B[B.length-1]:0,over16:B.filter(W=>W>17.5).length,over33:B.filter(W=>W>34).length}}function Br(){return{id:R,renderer:yt(t),canvas:[e.width,e.height],render:[le,ve],interval:it(A.intervals,A.count),cpu:it(A.cpu,A.count),gpu:it(A.gpu,A.gpuCount),draws:it(A.draws,A.count).median,caps:f,state:{started:k,visible:q,dirty:Z,lost:s,ready:P}}}function Pt(){a.setStill(n.still),u.motion&&y!==n.still&&u.motion(),y=n.still}function Ut(r){if(r){let{useProgram:m}=WebGL2RenderingContext.prototype;t.useProgram=B=>{t.flush(),m.call(t,B)}}else delete t.useProgram}function Ir(){Re(),Ut(!0),!(!he()||!Ue())&&(T!==n.colors&&(ze(),u.theme()),u.resize&&u.resize(pe,be),Pt(),Ye(),Pe=0,k=!0,O=!0,He(),n.redraw())}let Dt=r=>r===E&&!w&&!t.isContextLost();async function Lt(){let r=E+=1;try{if(h=h||Q(),u)v.restore(),l.push(...v.programs),te(u);else{let{module:m,glyphs:B,init:W,loaded:se}=U;v=Fr(t,B),l.push(...v.programs),a=rr(typeof m.camera=="function"?m.camera(pe):m.camera),a.setStill(n.still),Object.assign(n,{camera:a,text:v,atlas:B}),ze(),y=n.still;let ne=m.default(n,W,se);if(await we(),!Dt(r))return;te(ne),u=ne}F.splice(0).forEach(m=>u.message(m)),await ie(),Dt(r)&&Ir()}catch(m){t.isContextLost()||de("error",m)}}e.addEventListener("webglcontextlost",r=>{w||(r.preventDefault(),s=!0,O=!1,P=!1,oe=0,K=!1,l.length=0,S.length=0,b({type:"lost",id:R}),Be())}),e.addEventListener("webglcontextrestored",()=>{if(w){pt();return}s=!1,Be(),p(),H(),h=null,U&&Lt()});function pt(){let r=t.getExtension("WEBGL_lose_context");r&&r.loseContext()}try{t.isContextLost()||(H(),h=Q(),we())}catch(r){if(!t.isContextLost())throw r}return{ahead(r){r.ahead&&h&&!t.isContextLost()&&(r.ahead(n),we())},async start(r,m,B,W){U={module:r,glyphs:m,init:B,loaded:W},t.isContextLost()||await Lt()},wants(){return O&&(q||!P)&&Z&&!K&&pe>0},due(r){return r-Ge>=ao},frame(r){Ge=r;try{Lr(r)}catch(m){t.isContextLost()||de("error",m)}},later(r,m){u&&u.later(r,m)},state(){return u&&u.state?u.state():null},receive(r){switch(r.type){case"resize":pe=Math.max(1,r.width),be=Math.max(1,r.height),Fe=r.ratio||1,k&&(Re(),u.resize&&u.resize(pe,be),n.redraw());break;case"visible":q=r.visible,Pe=0,He(),Be(),q&&n.redraw();break;case"theme":n.colors=r.colors,n.dark=r.dark,k&&(ze(),u.theme(),n.redraw());break;case"motion":n.still=r.still,k&&(Pt(),n.redraw());break;case"input":k&&Or(r);break;case"scene":u?(u.message(r.message),n.redraw()):F.push(r.message);break;case"debug":if(r.action==="report"&&A)b({type:"debug",id:R,report:Br()});else if(r.action==="reset"&&A)A.count=0,A.gpuCount=0;else if(r.action==="lose"){let m=t.getExtension("WEBGL_lose_context");m&&(m.loseContext(),setTimeout(()=>m.restoreContext(),r.after||500))}break;default:}},dispose(){w=!0,O=!1,clearTimeout(z),clearTimeout(G),u&&u.dispose&&u.dispose(),pt()}};function Nr(r){return r.kind==="down"?N.id!==null?(u.release(!0),a.input({kind:"down",pointerId:N.id,x:N.x,y:N.y,t:N.t}),ue.add(N.id),N.id=null,!1):ue.size||(a.ray(r.x,r.y,N.origin,N.direction),!u.press(N.origin,N.direction,r.pointer))?!1:(N.id=r.pointerId,N.x=r.x,N.y=r.y,N.t=r.t,!0):N.id===null||r.pointerId!==N.id?!1:(r.kind==="move"?(N.x=r.x,N.y=r.y,N.t=r.t,a.ray(r.x,r.y,N.origin,N.direction),u.drag(N.origin,N.direction)):(r.kind==="up"||r.kind==="cancel")&&(N.id=null,u.release(r.kind==="cancel")),!0)}function Or(r){if(u.press){if(Nr(r)){n.redraw();return}r.kind==="down"?ue.add(r.pointerId):(r.kind==="up"||r.kind==="cancel")&&ue.delete(r.pointerId)}if(r.kind==="down"?Y={x:r.x,y:r.y,t:r.t,moved:!1}:r.kind==="move"&&Y&&(Y.moved=Y.moved||Math.hypot(r.x-Y.x,r.y-Y.y)>6),r.kind==="move"&&!r.buttons&&r.pointer!=="touch"?(j=j||{x:0,y:0,origin:new Float32Array(3),direction:new Float32Array(3)},j.x=r.x,j.y=r.y):r.kind==="leave"&&(j=null,u.hover&&u.hover(null,null)),r.kind==="up"&&Y&&!Y.moved&&r.t-Y.t<500&&u.tap){let m=new Float32Array(3),B=new Float32Array(3);a.ray(r.x,r.y,m,B),u.tap(m,B)}(r.kind==="up"||r.kind==="cancel")&&(Y=null),a.input(r.kind==="cancel"?{...r,kind:"up"}:r),n.redraw()}}var Rr=new Map(Object.entries({qlearning:()=>import("./chunks/qlearning-XFUR3362.js"),boids:()=>import("./chunks/boids-6EGETLTH.js"),mlp:()=>import("./chunks/mlp-3ZJZQHCH.js"),search:()=>import("./chunks/search-BB2RUSGW.js"),specgaming:()=>import("./chunks/specgaming-R4HAFUR6.js"),logreg:()=>import("./chunks/logreg-VMP5RUZK.js"),collapse:()=>import("./chunks/collapse-HBD5H5NF.js"),drift:()=>import("./chunks/drift-CTKRYM3C.js"),river:()=>import("./chunks/river-UHATF4MS.js")})),br=()=>new Worker(import.meta.url,{type:"module"});async function mo({scene:e,name:i,later:b},t){let f=Rr.get(e);if(typeof f=="function"){let d=await f();await Qt(b?d.later:d.parts,i,t)}}function po(e){let i=new Map,b=[],t=null,f=0,d=typeof requestAnimationFrame=="function"?l=>requestAnimationFrame(l):l=>setTimeout(()=>l(performance.now()),1e3/60);function p(){if(!f){for(let l=0;l<b.length;l++)if(b[l].wants()){f=d(R);return}}}function R(l){f=0;for(let S=0;S<b.length;S++){let M=b[S];if(M.wants()&&M.due(l))try{M.frame(l)}catch(F){I(M.id,"error",F)}}p()}function o(l){let S=i.get(l);return S&&(i.delete(l),b.splice(b.indexOf(S),1),S.stop&&S.stop()),S}function I(l,S,M){let F=o(l),U=null;if(F){M&&console.warn(`3D figure: ${M.message}`);try{U=F.state()}catch{}try{F.dispose()}catch{}e({type:"fail",id:l,reason:S,state:U})}}async function A({scene:l,font:S},M=null){let F=Rr.get(l);if(typeof F!="function")throw new Error(`there is no scene \u201C${l}\u201D`);t=t||Tr(S);let U=async h=>(M&&M.ahead(h),[h,M&&h.parts?await qt(l,h.parts,br):null]);return Promise.all([F().then(U),t])}async function c(l){let{id:S}=l,M=null;try{M=Ar(l.canvas,{...l,schedule:p,fail:(F,U)=>I(S,F,U)},e)}catch{M=null}if(!M){e({type:"fail",id:S,reason:"context"});return}M.id=S,i.set(S,M),b.push(M);try{let[[F,U],h]=await A(l,M);i.get(S)===M&&await M.start(F,h,l.init,U),i.get(S)===M&&F.later&&(M.stop=Yt(l.scene,F.later,br,M.later))}catch(F){I(S,"error",F)}}return function(S){if(S.type==="part"){mo(S,e).catch(F=>e({name:S.name,error:F.message||"failed"}));return}if(S.type==="prepare"){A(S).catch(()=>{});return}if(S.type==="create"){c(S);return}if(S.type==="dispose"){let F=o(S.id);F&&F.dispose();return}let M=i.get(S.id);if(M){try{M.receive(S)}catch(F){I(S.id,"error",F)}p()}}}if(typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope){let e=po((i,b=[])=>self.postMessage(i,b));self.onmessage=i=>e(i.data)}export{po as createRuntime};
