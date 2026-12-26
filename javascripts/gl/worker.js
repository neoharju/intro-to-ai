import{a as ae,b as ve,d as Xe,e as Le,f as Ge,g as nt,h as at}from"./chunks/chunk-XE5QT5G3.js";import{a as Ze,c as Je}from"./chunks/chunk-ZF5KWJOX.js";import{C as ot,a as ne,d as Se,e as Ye,f as Qe,g as ze,h as Ke,m as Pe,n as de,o as he,p as He,q as et,r as tt,s as We,t as rt,u as we,v as Be,w as Ee}from"./chunks/chunk-SMGDX6LF.js";var it=3.5,ct=.2,st=.1,ut=1.18;function lt(e,f,A,t,h){let m=e[3]*f+e[7]*A+e[11]*t+e[15];h[0]=(e[0]*f+e[4]*A+e[8]*t+e[12])/m,h[1]=(e[1]*f+e[5]*A+e[9]*t+e[13])/m,h[2]=(e[2]*f+e[6]*A+e[10]*t+e[14])/m}function ft({target:e=[0,0,0],points:f=[[-1,-1,-1],[1,1,1]],margin:A=.9,azimuth:t=0,elevation:h=.6,minElevation:m=.1,maxElevation:y=1.45,fov:M=.62,sway:o=.14,period:X=24,nearest:E=.42,farthest:s=1.7,roam:w=null}={}){let R=Math.max(...f.map(a=>Math.hypot(a[0]-e[0],a[1]-e[1],a[2]-e[2]))),P={azimuth:t,elevation:h,distance:1},i={azimuth:t,elevation:h,distance:1},n={azimuth:t,elevation:h,distance:1},l=new Map,C=new Float32Array(3),u=Float32Array.from(e),b=Float32Array.from(e),B=Float32Array.from(e),d=Float32Array.of(0,1,0),v=new Float32Array(3),F=new Float32Array(3),I=new Float32Array(3),g=!1,z=it,N=0,V=0,H=0,S=0,D={width:1,height:1},L={min:.5,max:1.8},G={view:ne(),projection:ne(),viewProj:ne(),inverse:ne(),eye:C,center:u,fov:M,near:.1,far:100,subject:null,look:null,first:new Float32Array(3),get azimuth(){return n.azimuth+q()},get elevation(){return n.elevation},get distance(){return n.distance},setStill(a){g=a},resize:ie,update:te,input:Me,ray:se,home:ce};function q(){return o*N*Math.sin(2*Math.PI*V/X)}function ee(){let a=Math.cos(P.elevation),_=-a*Math.sin(P.azimuth),c=-Math.sin(P.elevation),x=-a*Math.cos(P.azimuth),k=Math.hypot(x,_)||1,$=-x/k,j=_/k;return{fx:_,fy:c,fz:x,rx:$,rz:j,ux:-c*j,uy:j*_-$*x,uz:c*$}}function me(a,_,c,x){let k=Math.tan(M/2),$=1/0,j=-1/0,Z=1/0,re=-1/0;for(let Y=0;Y<f.length;Y++){let le=f[Y][0]-c[0]+x.fx*a,be=f[Y][1]-c[1]+x.fy*a,fe=f[Y][2]-c[2]+x.fz*a,ye=le*x.fx+be*x.fy+fe*x.fz;if(ye<=.01)return null;let Re=(le*x.rx+fe*x.rz)/(ye*k*_),Te=(le*x.ux+be*x.uy+fe*x.uz)/(ye*k);$=Math.min($,Re),j=Math.max(j,Re),Z=Math.min(Z,Te),re=Math.max(re,Te)}return[$,j,Z,re]}function ie(a,_){let c=a/_,x=ee(),k=Float32Array.from(e),$=.01,j=R*40;for(let Y=0;Y<3;Y++){$=.01,j=R*40;for(let Re=0;Re<40;Re++){let Te=($+j)/2,_e=me(Te,c,k,x);_e&&Math.max(-_e[0],_e[1],-_e[2],_e[3])<=A?j=Te:$=Te}let le=me(j,c,k,x),be=Math.tan(M/2)*j,fe=(le[0]+le[1])/2*be*c,ye=(le[2]+le[3])/2*be;k[0]+=x.rx*fe+x.ux*ye,k[1]+=x.uy*ye,k[2]+=x.rz*fe+x.uz*ye}for(let Y=0;Y<3;Y++)u[Y]+=k[Y]-b[Y],B[Y]+=k[Y]-b[Y],b[Y]=k[Y];let Z=j,re=Z/P.distance;D={width:a,height:_},P.distance=Z,i.distance*=re,n.distance*=re,L={min:Z*E,max:Z*s},G.first[0]=b[0]-x.fx*Z,G.first[1]=b[1]-x.fy*Z,G.first[2]=b[2]-x.fz*Z,G.near=Math.max(.01,Z-R*3),G.far=Z+R*60}function K(){let a=q();n.azimuth+=a,i.azimuth+=a,N=0,z=0}function ce(){K(),i.azimuth=P.azimuth,i.elevation=P.elevation,i.distance=P.distance,B.set(b),H=0}function ge(a,_){i.azimuth-=a/D.width*Math.PI*1.15,i.elevation=de(i.elevation+_/D.height*Math.PI*.6,m,y)}function Ae(a,_=null,c=null){let x=i.distance;if(i.distance=de(x*a,L.min,L.max),!!w)if(i.distance<x){let k=_===null?G.subject:Ce(_,c),$=_===null?(i.distance-L.min)/(x-L.min):i.distance/x;k&&[w.x,w.y,w.z].forEach(([j,Z],re)=>{B[re]=de(k[re]+(B[re]-k[re])*$,j,Z)})}else{let k=Math.max(0,P.distance-i.distance)/Math.max(1e-6,P.distance-x);for(let $=0;$<3;$++)B[$]=b[$]+(B[$]-b[$])*de(k,0,1)}}function Ce(a,_){if(se(a,_,v,F),G.look&&G.look(v,F,I))return I;if(F[1]>-.02)return null;let c=(w.y[0]-v[1])/F[1];return I[0]=de(v[0]+F[0]*c,...w.x),I[1]=w.y[0],I[2]=de(v[2]+F[2]*c,...w.z),I}function Me(a){switch(a.kind){case"down":return K(),H=0,l.set(a.pointerId,{x:a.x,y:a.y,vx:0,t:a.t}),l.size===2&&(S=xe()),!0;case"move":{let _=l.get(a.pointerId);if(!_)return!1;if(z=0,l.size===1){let c=Math.max(1,a.t-_.t);ge(a.x-_.x,a.y-_.y),_.vx=(a.x-_.x)/c}if(_.x=a.x,_.y=a.y,_.t=a.t,l.size===2){let c=xe();if(S>0&&c>0){let[x,k]=l.values();Ae(S/c,(x.x+k.x)/2,(x.y+k.y)/2)}S=c}return!0}case"up":{let _=l.get(a.pointerId);return _&&l.size===1&&!g&&a.t-_.t<60&&(H=de(-_.vx*1e3/D.width*Math.PI*1.15,-4,4)),l.delete(a.pointerId),S=0,z=0,!0}case"wheel":return K(),Ae(Math.exp(de(a.delta,-400,400)*.0016),a.x,a.y),!0;case"key":return K(),a.key==="ArrowLeft"?i.azimuth+=ct:a.key==="ArrowRight"?i.azimuth-=ct:a.key==="ArrowUp"?i.elevation=de(i.elevation+st,m,y):a.key==="ArrowDown"?i.elevation=de(i.elevation-st,m,y):a.key==="+"||a.key==="="?Ae(1/ut):a.key==="-"||a.key==="_"?Ae(ut):(a.key==="0"||a.key==="Home")&&ce(),!0;default:return!1}}function xe(){let a=0,_=0,c=!0,x=0;return l.forEach(k=>{c?(a=k.x,_=k.y,c=!1):x=Math.hypot(k.x-a,k.y-_)}),x}function te(a){let _=l.size>0,c=!1;if(H&&!_&&(i.azimuth+=H*a,H*=Math.exp(-3.2*a),Math.abs(H)<.01&&(H=0),c=!0),g)n.azimuth=i.azimuth,n.elevation=i.elevation,n.distance=i.distance,u.set(B),N=0;else{let $=_?16:7;n.azimuth=Pe(n.azimuth,i.azimuth,$,a),n.elevation=Pe(n.elevation,i.elevation,$,a),n.distance=Pe(n.distance,i.distance,$,a),c=c||Math.abs(n.azimuth-i.azimuth)>1e-4||Math.abs(n.elevation-i.elevation)>1e-4||Math.abs(n.distance-i.distance)>1e-4*i.distance;for(let j=0;j<3;j++)u[j]=Pe(u[j],B[j],$,a),c=c||Math.abs(u[j]-B[j])>1e-4;z+=a,!_&&z>it&&o>0&&(N=Math.min(1,N+a/2.5),V+=a,c=!0)}let x=n.azimuth+q(),k=Math.cos(n.elevation);return C[0]=u[0]+n.distance*k*Math.sin(x),C[1]=u[1]+n.distance*Math.sin(n.elevation),C[2]=u[2]+n.distance*k*Math.cos(x),ze(G.view,C,u,d),Ye(G.projection,M,D.width/D.height,G.near,G.far),Se(G.viewProj,G.projection,G.view),Ke(G.inverse,G.viewProj),c}function se(a,_,c,x){let k=2*a/D.width-1,$=1-2*_/D.height;lt(G.inverse,k,$,-1,c),lt(G.inverse,k,$,1,x),x[0]-=c[0],x[1]-=c[1],x[2]-=c[2];let j=Math.hypot(x[0],x[1],x[2])||1;x[0]/=j,x[1]/=j,x[2]/=j}return G}var dt=`
vec3 decode(vec3 c) {
return c / max(1.0 - max(max(c.r, c.g), c.b), 1e-3);
}
`,Gt=`${ae}${dt}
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
`,$t=`${ae}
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
`,jt=`${ae}${dt}${Ze}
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
`,Wt=6;function ht(e,f){let A={down:he(e,Ge,Gt,{uSource:0}),up:he(e,Ge,$t,{uSource:0}),composite:he(e,Ge,jt,{uScene:0,uBloom:1})},t=e.createVertexArray(),h=f.floatTargets,m={width:0,height:0},y=null;function M(){Object.values(A).forEach(n=>He(e,n))}function o(){y&&(e.deleteFramebuffer(y.msaa),e.deleteFramebuffer(y.resolve),e.deleteRenderbuffer(y.color),e.deleteRenderbuffer(y.depth),e.deleteTexture(y.scene),y.levels.forEach(n=>{e.deleteFramebuffer(n.framebuffer),e.deleteTexture(n.texture)}),y=null)}function X(n,l){let C=[],u=n,b=l;for(let B=0;B<Wt&&Math.min(u,b)>24;B++){u=Math.max(1,u>>1),b=Math.max(1,b>>1);let d=we(e,{width:u,height:b,internalFormat:e.R11F_G11F_B10F,format:e.RGB,type:e.HALF_FLOAT}),v=Ee(e,d);if(v||(e.deleteTexture(d),d=we(e,{width:u,height:b,internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}),v=Ee(e,d)),!v){e.deleteTexture(d);break}C.push({texture:d,framebuffer:v,width:u,height:b})}return C}function E(n,l){if(n===m.width&&l===m.height&&y)return!0;o(),m={width:n,height:l};let C=h?e.RGBA16F:e.RGBA8,u=Math.min(4,f.maxSamples),b=Be(e,C,n,l,u),B=Be(e,e.DEPTH_COMPONENT24,n,l,u),d=Ee(e,b,B),v=we(e,{width:n,height:l,internalFormat:C,format:e.RGBA,type:h?e.HALF_FLOAT:e.UNSIGNED_BYTE}),F=Ee(e,v);return y={color:b,depth:B,msaa:d,scene:v,resolve:F,levels:h?X(n,l):[]},!!(d&&F)}function s(n){e.bindFramebuffer(e.FRAMEBUFFER,y.msaa),e.viewport(0,0,m.width,m.height),e.clearColor(n[0],n[1],n[2],0),e.clearDepth(1),e.depthMask(!0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT)}function w(n,l,C,u,b,B){e.bindFramebuffer(e.FRAMEBUFFER,u),e.viewport(0,0,b,B),e.useProgram(n.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,l),e.uniform2f(n.uniforms.uTexel,C[0],C[1]),e.drawArrays(e.TRIANGLES,0,3)}let R=new Float32Array(2);function P(n,l,{exposure:C,bloom:u,vignette:b,seed:B}){let{levels:d}=y;e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.bindFramebuffer(e.READ_FRAMEBUFFER,y.msaa),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,y.resolve),e.blitFramebuffer(0,0,m.width,m.height,0,0,m.width,m.height,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.bindVertexArray(t);let v=u>0&&d.length>1;if(v){let I=A.down;e.useProgram(I.program);for(let g=0;g<d.length;g++){let z=g===0?y.scene:d[g-1].texture,N=g===0?m:d[g-1];e.useProgram(I.program),e.uniform1i(I.uniforms.uFirst,g===0?1:0),R[0]=1/N.width,R[1]=1/N.height,w(I,z,R,d[g].framebuffer,d[g].width,d[g].height)}e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE);for(let g=d.length-1;g>0;g--)R[0]=1/d[g].width,R[1]=1/d[g].height,w(A.up,d[g].texture,R,d[g-1].framebuffer,d[g-1].width,d[g-1].height);e.disable(e.BLEND)}let F=A.composite;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,n,l),e.useProgram(F.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,y.scene),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,v?d[0].texture:y.scene),e.uniform1f(F.uniforms.uExposure,C),e.uniform1f(F.uniforms.uBloomStrength,v?u/d.length:0),e.uniform1f(F.uniforms.uVignette,b),e.uniform1f(F.uniforms.uSeed,B),e.uniform1i(F.uniforms.uScaled,m.width<n?1:0),e.drawArrays(e.TRIANGLES,0,3)}function i(){o(),Object.values(A).forEach(n=>e.deleteProgram(n.program)),e.deleteVertexArray(t)}return{programs:Object.values(A),finish:M,resize:E,begin:s,end:P,dispose:i,get size(){return m}}}var Xt=.075;function mt(e,f){let A=we(e,{width:f,height:f,internalFormat:e.DEPTH_COMPONENT24,format:e.DEPTH_COMPONENT,type:e.UNSIGNED_INT,filter:e.NEAREST}),t=Ee(e,null,A),h=e.createSampler(),m=e.createSampler(),y=ne(),M=ne(),o=new Float32Array(3),X=new Float32Array(3),E={size:f,viewProj:ne(),penumbra:0,texel:0,ok:!!t,fit:s,begin:w,bind:R,dispose:P};[[h,e.LINEAR],[m,e.NEAREST]].forEach(([i,n])=>{e.samplerParameteri(i,e.TEXTURE_MIN_FILTER,n),e.samplerParameteri(i,e.TEXTURE_MAG_FILTER,n),e.samplerParameteri(i,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.samplerParameteri(i,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}),e.samplerParameteri(h,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.samplerParameteri(h,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);function s(i,n,l){let C=l*.25,u=l*4;o[0]=n[0]+i[0]*l*2,o[1]=n[1]+i[1]*l*2,o[2]=n[2]+i[2]*l*2,X[0]=0,X[1]=Math.abs(i[1])>.99?0:1,X[2]=Math.abs(i[1])>.99?1:0,ze(y,o,n,X),Qe(M,-l,l,-l,l,C,u),Se(E.viewProj,M,y),E.texel=2*l/f,E.penumbra=(u-C)*Xt/E.texel}function w(){e.bindFramebuffer(e.FRAMEBUFFER,t),e.viewport(0,0,f,f),e.depthMask(!0),e.clearDepth(1),e.clear(e.DEPTH_BUFFER_BIT),e.enable(e.DEPTH_TEST),e.depthFunc(e.LESS),e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(1.6,2.5)}function R(i,n){e.activeTexture(e.TEXTURE0+i),e.bindTexture(e.TEXTURE_2D,A),e.bindSampler(i,h),e.activeTexture(e.TEXTURE0+n),e.bindTexture(e.TEXTURE_2D,A),e.bindSampler(n,m)}function P(){e.deleteFramebuffer(t),e.deleteTexture(A),e.deleteSampler(h),e.deleteSampler(m)}return E}var pt="IntroAI 3D Inter",ue=44,wt=7,Fe=512,Ft="\u2190\u2191\u2192\u2193",qt=`${Array.from({length:95},(e,f)=>String.fromCharCode(32+f)).join("")}\u2212\xD7\xB7\u2013${Ft}`,Ie=16,Vt=`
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
`,bt=`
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
`,Yt=`${bt}${Le}
void main() {
vec4 c = glyph();
if (c.a < 0.004) {
discard;
}
writeColor(c.rgb, c.a);
}
`,Qt=`${bt}
layout(location = 0) out vec4 outColor;
void main() {
vec4 c = glyph();
if (c.a < 0.004) {
discard;
}
outColor = c;
}
`,De=1e20;function vt(e,f,A,t,h,m,y){for(let o=0;o<t;o++)h[o]=e[f+o*A];m[0]=0,y[0]=-De,y[1]=De;let M=0;for(let o=1;o<t;o++){let X=(h[o]+o*o-(h[m[M]]+m[M]*m[M]))/(2*o-2*m[M]);for(;X<=y[M];)M-=1,X=(h[o]+o*o-(h[m[M]]+m[M]*m[M]))/(2*o-2*m[M]);M+=1,m[M]=o,y[M]=X,y[M+1]=De}M=0;for(let o=0;o<t;o++){for(;y[M+1]<o;)M+=1;e[f+o*A]=(o-m[M])*(o-m[M])+h[m[M]]}}function xt(e,f,A,t){for(let h=0;h<f;h++)vt(e,h,f,A,t.f,t.v,t.z);for(let h=0;h<A;h++)vt(e,h*f,1,f,t.f,t.v,t.z)}function yt(e,f){return(typeof OffscreenCanvas=="function"?new OffscreenCanvas(e,f):Object.assign(document.createElement("canvas"),{width:e,height:f})).getContext("2d",{willReadFrequently:!0})}function Kt(e,f,A,t,h){let m={"\u2191":0,"\u2192":Math.PI/2,"\u2193":Math.PI,"\u2190":-Math.PI/2}[f];e.save(),e.translate(A,t),e.rotate(m),e.beginPath(),e.moveTo(0,-.36*h),e.lineTo(.27*h,-.07*h),e.lineTo(.085*h,-.07*h),e.lineTo(.085*h,.34*h),e.lineTo(-.085*h,.34*h),e.lineTo(-.085*h,-.07*h),e.lineTo(-.27*h,-.07*h),e.closePath(),e.fill(),e.restore()}async function Tt(e,f=1500){let A="sans-serif";if(e&&typeof FontFace=="function"&&self.fonts)try{let u=new FontFace(pt,`url(${e})`,{weight:"100 900"});await Promise.race([u.load(),new Promise((b,B)=>setTimeout(B,f))]),self.fonts.add(u),A=`"${pt}", sans-serif`}catch{}let t=`500 ${ue}px ${A}`,h=yt(8,8),m=new Map,y=wt+1,M=0,o=0,X=0;h.font=t;let E=[...qt].map(u=>{let b=Ft.includes(u),B=h.measureText(u===" "?"n":u),d=Math.ceil(b?.3*ue:B.actualBoundingBoxLeft),v=Math.ceil(b?.3*ue:B.actualBoundingBoxRight),F=Math.ceil(b?.62*ue:B.actualBoundingBoxAscent),I=Math.ceil(b?.1*ue:B.actualBoundingBoxDescent),g=b?.72*ue:h.measureText(u).width,z=u===" "?0:d+v+2*y,N=u===" "?0:F+I+2*y;M+z>Fe&&(M=0,o+=X,X=0);let V={char:u,arrow:b,left:d,right:v,ascent:F,descent:I,advance:g,width:z,height:N,x:M,y:o};return M+=z,X=Math.max(X,N),V}),s=o+X,w=yt(Fe,s);w.font=t,w.fillStyle="#fff",w.textBaseline="alphabetic",E.forEach(u=>{u.width&&(u.arrow?Kt(w,u.char,u.x+y+u.left,u.y+y+u.ascent-.26*ue,ue):w.fillText(u.char,u.x+y+u.left,u.y+y+u.ascent))});let R=w.getImageData(0,0,Fe,s).data,P=new Uint8Array(Fe*s),i=Math.max(...E.map(u=>Math.max(u.width,u.height))),n=new Float64Array(i*i),l=new Float64Array(i*i),C={f:new Float64Array(i),v:new Uint16Array(i),z:new Float64Array(i+1)};return E.forEach(u=>{let{width:b,height:B}=u;if(m.set(u.char,{advance:u.advance/ue,x0:-(u.left+y)/ue,x1:(u.right+y)/ue,y0:-(u.descent+y)/ue,y1:(u.ascent+y)/ue,u0:u.x/Fe,v0:u.y/s,u1:(u.x+b)/Fe,v1:(u.y+B)/s,blank:!b}),!!b){for(let d=0;d<B;d++)for(let v=0;v<b;v++){let F=R[4*((u.y+d)*Fe+u.x+v)+3]/255,I=d*b+v;n[I]=F===1?0:F===0?De:Math.max(0,.5-F)**2,l[I]=F===1?De:F===0?0:Math.max(0,F-.5)**2}xt(n,b,B,C),xt(l,b,B,C);for(let d=0;d<B;d++)for(let v=0;v<b;v++){let F=d*b+v,I=Math.sqrt(n[F])-Math.sqrt(l[F]);P[(u.y+d)*Fe+u.x+v]=Math.round(255*Math.min(1,Math.max(0,.5-I/(2*wt))))}}}),{width:Fe,height:s,data:P,glyphs:m}}function At(e,f){let A=`${ae}${ve}${Vt}`,t={uAtlas:5},h=new Set,m=null,y=null;function M(){m={world:he(e,A,`${ae}${ve}${Yt}`,t),overlay:he(e,A,`${ae}${ve}${Qt}`,t)},e.pixelStorei(e.UNPACK_ALIGNMENT,1),y=we(e,{width:f.width,height:f.height,internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,data:f.data}),e.pixelStorei(e.UNPACK_ALIGNMENT,4),h.forEach(E=>E())}function o(E){let s=new Float32Array(E*Ie),w=Ie*4,R=new Int8Array(24),P=null,i=null,n=0,l=-1;function C(){P=et(e,e.ARRAY_BUFFER,s.byteLength,e.DYNAMIC_DRAW),i=tt(e,[3,4,5,6].map((d,v)=>({buffer:P,location:d,size:4,stride:w,offset:v*16,divisor:1}))),l=-1}C(),h.add(C);function u(d,v,F,I,g,z,N,V,H){let S=f.glyphs.get(d)||f.glyphs.get("?");if(!S.blank&&n<E){let D=n*Ie;s[D]=v,s[D+1]=F,s[D+2]=I,s[D+3]=g,s[D+4]=z+S.x0,s[D+5]=N+S.y0,s[D+6]=z+S.x1,s[D+7]=N+S.y1,s[D+8]=S.u0,s[D+9]=S.v0,s[D+10]=S.u1,s[D+11]=S.v1,s[D+12]=V[0],s[D+13]=V[1],s[D+14]=V[2],s[D+15]=H,n+=1}return S.advance}function b(d){let v=0;for(let F=0;F<d.length;F++){let I=f.glyphs.get(d[F])||f.glyphs.get("?");v+=I.advance}return v}return{get count(){return n},clear(){n=0,l=-1},text(d,v,F,I,g,z,N=.5,V=-.36,H=1){let S=b(d),D=-S*N;for(let L=0;L<d.length;L++)D+=u(d[L],v,F,I,g,D,V,z,H);return S},number(d,v,F,I,g,z,N,V=.5,H=-.36,S=1){let D=10**v,L=Math.round(Math.abs(d)*D);Math.abs(Math.abs(d)*D-Math.floor(Math.abs(d)*D)-.5)<1e-9&&(L=Math.round(Number(Math.abs(d).toFixed(v))*D));let G=0;do R[G]=L%10,L=Math.floor(L/10),G+=1;while(L>0||G<=v);let q=!1,ee=v?f.glyphs.get(".").advance:0;for(let K=0;K<G;K++)q=q||R[K]!==0,ee+=f.glyphs.get(Et[R[K]]).advance;let me=d<0&&q;me&&(ee+=f.glyphs.get("\u2212").advance);let ie=-ee*V;me&&(ie+=u("\u2212",F,I,g,z,ie,H,N,S));for(let K=G-1;K>=0;K--)ie+=u(Et[R[K]],F,I,g,z,ie,H,N,S),K===v&&v&&(ie+=u(".",F,I,g,z,ie,H,N,S));return ee},panel(d,v,F,I,g,z,N,V,H,S,D=!1){if(n<E){let L=n*Ie;s[L]=d,s[L+1]=v,s[L+2]=F,s[L+3]=1,s[L+4]=I,s[L+5]=g,s[L+6]=z,s[L+7]=N,s[L+8]=-1,s[L+9]=V,s[L+10]=D?1:0,s[L+11]=0,s[L+12]=H[0],s[L+13]=H[1],s[L+14]=H[2],s[L+15]=S,n+=1}},width:b,draw({world:d,right:v,up:F,screenWidth:I,screenHeight:g,halo:z,haloWidth:N=.12,pixels:V=!1}){if(!n)return;l!==n&&(e.bindBuffer(e.ARRAY_BUFFER,P),e.bufferSubData(e.ARRAY_BUFFER,0,s,0,n*Ie),l=n);let H=d?m.world:m.overlay,S=H.uniforms;e.useProgram(H.program),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,y),e.uniform1i(S.uMode,d?0:V?2:1),d?(e.uniform3f(S.uRight,v[0],v[1],v[2]),e.uniform3f(S.uUp,F[0],F[1],F[2])):e.uniform2f(S.uScreen,I,g),e.uniform4f(S.uHalo,z[0],z[1],z[2],z[3]),e.uniform1f(S.uHaloWidth,N),e.bindVertexArray(i),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,n)},touch(){l=-1},dispose(){h.delete(C),e.deleteBuffer(P),e.deleteVertexArray(i)}}}function X(){e.deleteTexture(y),Object.values(m).forEach(E=>e.deleteProgram(E.program))}return M(),{get programs(){return Object.values(m)},batch:o,restore:M,dispose:X}}var Et="0123456789";var $e={uShadowMap:6,uShadowDepth:7},Ue=4096,Jt=9.2,er=24e5,tr=`
layout(location = 0) in vec3 aPosition;
uniform float uSize;
out vec3 vWorld;
void main() {
vWorld = vec3(uFootprint.x + aPosition.x * uSize, uFloor.x, uFootprint.y + aPosition.z * uSize);
gl_Position = uViewProj * vec4(vWorld, 1.0);
}
`,rr=`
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
`;function Mt(e,f,A){let t=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!1});if(!t)return null;let h={floatTargets:!1,maxSamples:0,timer:!1},m=null;function y(){m=t.getExtension("EXT_disjoint_timer_query_webgl2"),h.floatTargets=!!t.getExtension("EXT_color_buffer_float"),h.maxSamples=t.getParameter(t.MAX_SAMPLES)||0,h.timer=!!m,t.getExtension("KHR_parallel_shader_compile")}y();let M=f.id,o=new Float32Array(220),X=new Float32Array(3),E=f.debug?{intervals:new Float32Array(Ue),cpu:new Float32Array(Ue),gpu:new Float32Array(Ue),draws:new Float32Array(Ue),count:0,gpuCount:0,drawCalls:0}:null,s=m?[t.createQuery(),t.createQuery(),t.createQuery(),t.createQuery()]:[],w=[],R={exposure:1,bloom:0,vignette:0,seed:0},P=[],i=null,n=null,l=null,C=null,u=null,b=!1,B=!1,d=null,v=!1,F=!1,I=!0,g=!0,z=0,N=Math.max(1,f.width),V=Math.max(1,f.height),H=f.ratio||1,S=1,D=0,L=1,G=1,q=null,ee=1e3/60,me=0,ie=0,K=0,ce=1,ge=240,Ae=!1,Ce=!1,Me=0,xe=0,te=null,se=null,a={id:null,x:0,y:0,t:0,origin:new Float32Array(3),direction:new Float32Array(3)},_=new Set,c={gl:t,caps:h,colors:f.colors,dark:f.dark,still:f.still,studio:null,camera:null,text:null,atlas:null,width:N,height:V,ratio:H,renderWidth:1,renderHeight:1,floor:{height:0,footprint:[0,0,1,1],contact:.35,reach:.25,pool:3,shadowReach:2},bounds:{center:[0,0,0],radius:1},lightCount:0,fog:0,reflection:null,reflected:!1,mist:null,program:x,mesh:(r,p)=>We(t,r,p),send:r=>A({type:"scene",id:M,message:r}),redraw(){I=!0,f.schedule()},shadowsMoved(){g=!0},light:k};function x({vertex:r,fragment:p,samplers:T={},shadow:O=!1}){let W={...T,...$e,uAir:at},U={color:he(t,`${ae}${ve}${r}`,`${ae}${c.mist?`#define MIST
`:""}${ve}${Xe}${Le}${p}`,W),shadow:O?he(t,`${ae}#define SHADOW
${ve}${r}`,nt,{}):null};return w.push(U.color),U.shadow&&w.push(U.shadow),U}function k(r,p,T,O,W,U,J,Q){let oe=124+r*8;o[oe]=p,o[oe+1]=T,o[oe+2]=O,o[oe+3]=W,o[oe+4]=U,o[oe+5]=J,o[oe+6]=Q,o[oe+7]=0}function $(){let r=he(t,`${ae}${ve}${tr}`,`${ae}${ve}${Xe}${Le}${rr}`,$e),p=t.createBuffer();return t.bindBuffer(t.UNIFORM_BUFFER,p),t.bufferData(t.UNIFORM_BUFFER,o.byteLength,t.DYNAMIC_DRAW),t.bindBufferBase(t.UNIFORM_BUFFER,0,p),w.push(r),{ubo:p,post:ht(t,h),shadows:mt(t,1024),floor:{program:r,mesh:We(t,ot())}}}function j(){try{for(i.post.finish();w.length;)He(t,w.shift());return!0}catch(r){return t.isContextLost()||(console.warn(r.message),A({type:"fail",id:M,reason:"shader"})),!1}}let Z=()=>Math.max(.5,Math.min(1,1/H));function re(){S=Math.max(S,Z());let r=Math.min(1,S,Math.sqrt(er/(N*V*H*H)));L=Math.max(1,Math.round(N*H*r)),G=Math.max(1,Math.round(V*H*r)),c.renderWidth=L,c.renderHeight=G}function Y(){return e.width=Math.max(1,Math.round(N*H)),e.height=Math.max(1,Math.round(V*H)),c.width=N,c.height=V,c.ratio=H,l&&l.resize(N,V),re(),i.post.resize(L,G)?!0:(A({type:"fail",id:M,reason:"targets"}),!1)}function le(){d=c.colors,q=Je(c.colors,c.dark),c.studio=q;let r=Math.max(...q.backdrop);for(let p=0;p<3;p++)X[p]=q.backdrop[p]/(1+r);be()}function be(){i&&q&&(i.shadows.fit(q.light.direction,c.bounds.center,c.bounds.radius),g=!0)}let fe={mirror:ne(),view:ne(),projection:ne(),viewProj:ne()};function ye(r){let{mirror:p,view:T,projection:O,viewProj:W}=fe,U=l.view;p[5]=-1,p[13]=2*r,Se(T,U,p),O.set(l.projection);let J=-U[4],Q=-U[5],oe=-U[6],Ct=U[4]*r+U[12],kt=U[5]*r+U[13],Nt=U[6]*r+U[14],Ve=-(J*Ct+Q*kt+oe*Nt),pe=O,Ot=(Math.sign(J)+pe[8])/pe[0],zt=(Math.sign(Q)+pe[9])/pe[5],Ht=(1+pe[10])/pe[14],Oe=2/(J*Ot+Q*zt-oe+Ve*Ht);pe[2]=J*Oe,pe[6]=Q*Oe,pe[10]=oe*Oe+1,pe[14]=Ve*Oe,Se(W,O,T)}function Re(){let r=Math.max(1,Math.round(L/2)),p=Math.max(1,Math.round(G/2)),T=i.reflection;if(T&&T.width===r&&T.height===p)return T.ok?T:null;T&&(t.deleteFramebuffer(T.framebuffer),t.deleteTexture(T.texture),t.deleteRenderbuffer(T.depth)),t.activeTexture(t.TEXTURE2);let O=we(t,{width:r,height:p,internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE}),W=Be(t,t.DEPTH_COMPONENT24,r,p),U=Ee(t,O,W);return T={texture:O,depth:W,framebuffer:U,width:r,height:p,ok:!!U},i.reflection=T,t.bindFramebuffer(t.FRAMEBUFFER,null),T.ok?T:null}function Te(){let r=Re();if(c.reflected=!!r,!r)return;let p=c.reflection.height;ye(p),o.set(fe.view,0),o.set(fe.projection,16),o.set(fe.viewProj,32),o[65]=2*p-l.eye[1],o[219]=0,t.bindBuffer(t.UNIFORM_BUFFER,i.ubo),t.bufferSubData(t.UNIFORM_BUFFER,0,o),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,r.framebuffer),t.viewport(0,0,r.width,r.height),t.clearColor(0,0,0,0),t.clearDepth(1),t.depthMask(!0),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.enable(t.CULL_FACE),t.cullFace(t.BACK),t.frontFace(t.CW),t.disable(t.BLEND),n.draw("reflection"),t.frontFace(t.CCW),t.disable(t.BLEND),t.depthMask(!0),o.set(l.view,0),o.set(l.projection,16),o.set(l.viewProj,32),o[65]=l.eye[1],o[219]=ke()?1:0,t.bindBuffer(t.UNIFORM_BUFFER,i.ubo),t.bufferSubData(t.UNIFORM_BUFFER,0,o),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,r.texture)}function _e(r){let{light:p,env:T}=q,O=L,W=G,{floor:U}=c;o.set(l.view,0),o.set(l.projection,16),o.set(l.viewProj,32),o.set(i.shadows.viewProj,48),o[64]=l.eye[0],o[65]=l.eye[1],o[66]=l.eye[2],o[67]=r,o[68]=p.direction[0],o[69]=p.direction[1],o[70]=p.direction[2],o[71]=p.intensity,o[72]=p.color[0],o[73]=p.color[1],o[74]=p.color[2],o[75]=i.shadows.penumbra,o[76]=O,o[77]=W,o[78]=1/O,o[79]=1/W,o[80]=1/i.shadows.size,o[81]=.001,o[82]=i.shadows.ok?1:0,o[83]=p.shadow,o.set(T,84),o[156]=q.backdrop[0],o[157]=q.backdrop[1],o[158]=q.backdrop[2],o[159]=c.dark?1:0,o[160]=q.fog[0],o[161]=q.fog[1],o[162]=q.fog[2],o[163]=c.fog,o[164]=U.height,o[165]=U.pool,o[166]=q.pool,o[167]=c.lightCount,o[168]=U.footprint[0],o[169]=U.footprint[1],o[170]=U.footprint[2],o[171]=U.footprint[3],o[172]=U.contact,o[173]=U.reach,o[174]=U.shadowReach,o[175]=0,o[176]=q.exposure,o[177]=c.still?1:0,o[178]=i.shadows.texel*2.5,o[179]=0,o.set(q.sh,180),o[219]=0,ke()&&c.mist.aim(o,216),t.bindBuffer(t.UNIFORM_BUFFER,i.ubo),t.bufferSubData(t.UNIFORM_BUFFER,0,o)}let ke=()=>!!(c.mist&&c.mist.ok);function Rt(r,p){o.set(r,48),t.bindBuffer(t.UNIFORM_BUFFER,i.ubo),t.bufferSubData(t.UNIFORM_BUFFER,0,o),p(),o.set(i.shadows.viewProj,48),t.bufferSubData(t.UNIFORM_BUFFER,0,o)}function _t(){let{floor:r}=i;t.useProgram(r.program.program),t.uniform1f(r.program.uniforms.uSize,c.bounds.radius*40),rt(t,r.mesh)}function St(){return!m||Me-xe>=s.length?!1:(t.beginQuery(m.TIME_ELAPSED_EXT,s[Me%s.length]),Me+=1,!0)}function Ut(){for(;xe<Me&&t.getQueryParameter(s[xe%s.length],t.QUERY_RESULT_AVAILABLE);){let r=s[xe%s.length],p=t.getParameter(m.GPU_DISJOINT_EXT),T=t.getQueryParameter(r,t.QUERY_RESULT)/1e6;xe+=1,p||(me=me*.9+T/ee*.1,E&&(E.gpu[E.gpuCount%Ue]=T,E.gpuCount+=1))}}function gt(r){let p=m?me>.85*ce:r,T=m?me<(ce>1?.7:.45):!r;ie=p?ie+1:0,K=T?K+1:0;let O=ie>24&&(S>Z()||ce<2),W=K>ge&&(S<1||ce>1);if(!O&&!W)return;let U=ce>1?S:O?Math.max(Z(),S*.85):Math.min(1,S/.85);O&&Ae&&(ge=Math.min(4e3,ge*2)),U===S?ce=O?2:1:(S=U,re(),i.post.resize(L,G)),Ae=W,ie=0,K=0}function Pt(r){let p=E?performance.now():0,T=z?Math.min(.1,(r-z)/1e3):1/60,O=z?r-z:0;if(O>4){let Q=O/ce;ee=Q<ee?Q:ee+(Math.min(Q,34)-ee)*.002}z=r;let W=l.update(T);te&&n.hover&&(l.ray(te.x,te.y,te.origin,te.direction),n.hover(te.origin,te.direction));let U=n.update?n.update(T,r/1e3):!1;if(w.length&&!j())return;m&&Ut();let J=St();if(_e(r/1e3),g&&i.shadows.ok&&n.draw&&(i.shadows.begin(),t.enable(t.CULL_FACE),t.cullFace(t.BACK),n.draw("shadow"),t.disable(t.POLYGON_OFFSET_FILL),g=!1),i.shadows.bind($e.uShadowMap,$e.uShadowDepth),ke()&&(c.mist.prepare(q.light.direction,Rt),c.mist.draw()),c.reflection&&n.draw&&Te(),i.post.begin(X),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.enable(t.CULL_FACE),t.cullFace(t.BACK),t.disable(t.BLEND),ke()?c.mist.behind():_t(),n.draw("color"),t.disable(t.BLEND),t.depthMask(!0),R.exposure=q.exposure,R.bloom=c.dark?.085:.035,R.vignette=c.dark?.32:.04,R.seed=r%997/997*61,i.post.end(e.width,e.height,R),n.overlay&&(t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),n.overlay(e.width,e.height),t.disable(t.BLEND)),J&&t.endQuery(m.TIME_ELAPSED_EXT),gt(Ce&&O>ee*(ce+.6)),I=W||U,Ce=I,E){let Q=E.count%Ue;E.intervals[Q]=O,E.cpu[Q]=performance.now()-p,E.draws[Q]=E.drawCalls,E.drawCalls=0,E.count+=1}v||(v=!0,A({type:"ready",id:M}))}if(E){let{drawArrays:r,drawElements:p,drawArraysInstanced:T,drawElementsInstanced:O}=t;t.drawArrays=(W,U,J)=>{E.drawCalls+=1,r.call(t,W,U,J)},t.drawElements=(W,U,J,Q)=>{E.drawCalls+=1,p.call(t,W,U,J,Q)},t.drawArraysInstanced=(W,U,J,Q)=>{E.drawCalls+=1,T.call(t,W,U,J,Q)},t.drawElementsInstanced=(W,U,J,Q,oe)=>{E.drawCalls+=1,O.call(t,W,U,J,Q,oe)}}function je(r,p){return r.length?r[Math.min(r.length-1,Math.floor(p*r.length))]:0}function Ne(r,p){let T=Array.from(r.subarray(0,Math.min(p,Ue))).filter(O=>O>0).sort((O,W)=>O-W);return{frames:T.length,median:je(T,.5),p95:je(T,.95),p99:je(T,.99),max:T.length?T[T.length-1]:0,over16:T.filter(O=>O>17.5).length,over33:T.filter(O=>O>34).length}}function Bt(){let r=t.getExtension("WEBGL_debug_renderer_info");return{id:M,renderer:r?t.getParameter(r.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER),canvas:[e.width,e.height],render:[L,G],scale:S,rest:ce,interval:Ne(E.intervals,E.count),cpu:Ne(E.cpu,E.count),gpu:Ne(E.gpu,E.gpuCount),draws:Ne(E.draws,E.count).median,caps:h,state:{started:B,visible:F,dirty:I,lost:b,ready:v}}}async function Lt(){let r=t.getExtension("KHR_parallel_shader_compile"),p=({program:T})=>!t.getProgramParameter(T,r.COMPLETION_STATUS_KHR);for(;r&&!t.isContextLost()&&(w.some(p)||i.post.programs.some(p));)await new Promise(T=>{setTimeout(T,8)})}function qe(){!j()||!Y()||(d!==c.colors&&(le(),n.theme()),l.setStill(c.still),be(),B=!0,c.redraw())}return e.addEventListener("webglcontextlost",r=>{r.preventDefault(),b=!0,w.length=0}),e.addEventListener("webglcontextrestored",()=>{b=!1,y();for(let r=0;r<s.length;r++)s[r]=t.createQuery();Me=0,xe=0,i=$(),C&&(C.restore(),w.push(...C.programs)),n&&(n.gpu(),qe())}),i=$(),{async start(r,p,T,O){if(b){A({type:"fail",id:M,reason:"context"});return}u=p,C=At(t,u),w.push(...C.programs),l=ft(typeof r.camera=="function"?r.camera(N):r.camera),l.setStill(c.still),Object.assign(c,{camera:l,text:C,atlas:u}),le(),n=r.default(c,T,O),n.gpu(),P.splice(0).forEach(W=>n.message(W)),await Lt(),t.isContextLost()||qe()},wants(){return B&&!b&&F&&I&&N>0},due(r){return r-D>=Jt+(ce-1)*ee},frame(r){b||(D=r,Pt(r))},receive(r){switch(r.type){case"resize":N=Math.max(1,r.width),V=Math.max(1,r.height),H=r.ratio||1,B&&Y()&&(n.resize&&n.resize(N,V),c.redraw());break;case"visible":F=r.visible,z=0,F&&c.redraw();break;case"theme":c.colors=r.colors,c.dark=r.dark,B&&(le(),n.theme(),c.redraw());break;case"motion":c.still=r.still,B&&(l.setStill(r.still),n.motion&&n.motion(),c.redraw());break;case"input":B&&Dt(r);break;case"scene":n?(n.message(r.message),c.redraw()):P.push(r.message);break;case"debug":if(r.action==="report"&&E)A({type:"debug",id:M,report:Bt()});else if(r.action==="reset"&&E)E.count=0,E.gpuCount=0;else if(r.action==="lose"){let p=t.getExtension("WEBGL_lose_context");p&&(p.loseContext(),setTimeout(()=>p.restoreContext(),r.after||500))}break;default:}},dispose(){n&&n.dispose&&n.dispose();let r=t.getExtension("WEBGL_lose_context");r&&r.loseContext()}};function It(r){return r.kind==="down"?a.id!==null?(n.release(!0),l.input({kind:"down",pointerId:a.id,x:a.x,y:a.y,t:a.t}),_.add(a.id),a.id=null,!1):_.size||(l.ray(r.x,r.y,a.origin,a.direction),!n.press(a.origin,a.direction,r.pointer))?!1:(a.id=r.pointerId,a.x=r.x,a.y=r.y,a.t=r.t,!0):a.id===null||r.pointerId!==a.id?!1:(r.kind==="move"?(a.x=r.x,a.y=r.y,a.t=r.t,l.ray(r.x,r.y,a.origin,a.direction),n.drag(a.origin,a.direction)):(r.kind==="up"||r.kind==="cancel")&&(a.id=null,n.release(r.kind==="cancel")),!0)}function Dt(r){if(n.press){if(It(r)){c.redraw();return}r.kind==="down"?_.add(r.pointerId):(r.kind==="up"||r.kind==="cancel")&&_.delete(r.pointerId)}if(r.kind==="down"?se={x:r.x,y:r.y,t:r.t,moved:!1}:r.kind==="move"&&se&&(se.moved=se.moved||Math.hypot(r.x-se.x,r.y-se.y)>6),r.kind==="move"&&!r.buttons&&r.pointer!=="touch"?(te=te||{x:0,y:0,origin:new Float32Array(3),direction:new Float32Array(3)},te.x=r.x,te.y=r.y):r.kind==="leave"&&(te=null,n.hover&&n.hover(null,null)),r.kind==="up"&&se&&!se.moved&&r.t-se.t<500&&n.tap){let p=new Float32Array(3),T=new Float32Array(3);l.ray(r.x,r.y,p,T),n.tap(p,T)}(r.kind==="up"||r.kind==="cancel")&&(se=null),l.input(r.kind==="cancel"?{...r,kind:"up"}:r),c.redraw()}}var or={qlearning:()=>import("./chunks/qlearning-U7EZ35JG.js"),boids:()=>import("./chunks/boids-EKUCFGKN.js"),mlp:()=>import("./chunks/mlp-SZYKVWMM.js"),search:()=>import("./chunks/search-H7FXR33C.js"),specgaming:()=>import("./chunks/specgaming-FQ46MPHF.js"),logreg:()=>import("./chunks/logreg-G6XL2UK3.js"),collapse:()=>import("./chunks/collapse-GFU6PBE7.js"),drift:()=>import("./chunks/drift-26RTAH3L.js"),river:()=>import("./chunks/river-XTBN5PMR.js")};function nr(e){let f=new Map,A=[],t=null,h=0,m=typeof requestAnimationFrame=="function"?s=>requestAnimationFrame(s):s=>setTimeout(()=>s(performance.now()),1e3/60);function y(){if(!h){for(let s=0;s<A.length;s++)if(A[s].wants()){h=m(M);return}}}function M(s){h=0;for(let w=0;w<A.length;w++){let R=A[w];if(R.wants()&&R.due(s))try{R.frame(s)}catch(P){X(R.id,"error",P)}}y()}function o(s){let w=f.get(s);return w&&(f.delete(s),A.splice(A.indexOf(w),1)),w}function X(s,w,R){let P=o(s);if(R&&console.warn(`3D figure: ${R.message}`),P)try{P.dispose()}catch{}e({type:"fail",id:s,reason:w})}async function E(s){let{id:w}=s,R=null;try{R=Mt(s.canvas,{...s,schedule:y},e)}catch{R=null}if(!R){e({type:"fail",id:w,reason:"context"});return}R.id=w,f.set(w,R),A.push(R),t=t||Tt(s.font);try{let P=or[s.scene]().then(async C=>[C,C.load?await C.load():null]),[[i,n],l]=await Promise.all([P,t]);f.get(w)===R&&(await R.start(i,l,s.init,n),y())}catch(P){X(w,"error",P)}}return function(w){if(w.type==="create"){E(w);return}if(w.type==="dispose"){let P=o(w.id);P&&P.dispose();return}let R=f.get(w.id);if(R){try{R.receive(w)}catch(P){X(w.id,"error",P)}y()}}}if(typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope){let e=nr(f=>self.postMessage(f));self.onmessage=f=>e(f.data)}export{nr as createRuntime};
