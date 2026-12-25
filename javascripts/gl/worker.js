import{a as ae,b as xe,d as We,e as Be,f as He,g as ot}from"./chunks/chunk-QT3SOE25.js";import{a as Ke,c as Ze}from"./chunks/chunk-24B3NQFU.js";import{B as rt,a as ne,c as Se,d as Ve,e as Ye,f as Ne,g as Qe,l as Pe,m as de,n as he,o as ze,p as Je,q as et,r as je,s as tt,t as we,u as Le,v as Ee}from"./chunks/chunk-NKX5VZJ7.js";var nt=3.5,at=.2,it=.1,ct=1.18;function st(e,f,A,t,h){let m=e[3]*f+e[7]*A+e[11]*t+e[15];h[0]=(e[0]*f+e[4]*A+e[8]*t+e[12])/m,h[1]=(e[1]*f+e[5]*A+e[9]*t+e[13])/m,h[2]=(e[2]*f+e[6]*A+e[10]*t+e[14])/m}function ut({target:e=[0,0,0],points:f=[[-1,-1,-1],[1,1,1]],margin:A=.9,azimuth:t=0,elevation:h=.6,minElevation:m=.1,maxElevation:y=1.45,fov:M=.62,sway:n=.14,period:X=24,nearest:v=.42,farthest:c=1.7,roam:w=null}={}){let R=Math.max(...f.map(a=>Math.hypot(a[0]-e[0],a[1]-e[1],a[2]-e[2]))),P={azimuth:t,elevation:h,distance:1},i={azimuth:t,elevation:h,distance:1},o={azimuth:t,elevation:h,distance:1},l=new Map,I=new Float32Array(3),s=Float32Array.from(e),F=Float32Array.from(e),L=Float32Array.from(e),d=Float32Array.of(0,1,0),x=new Float32Array(3),b=new Float32Array(3),B=new Float32Array(3),g=!1,z=nt,O=0,q=0,H=0,_=0,C={width:1,height:1},D={min:.5,max:1.8},G={view:ne(),projection:ne(),viewProj:ne(),inverse:ne(),eye:I,center:s,fov:M,near:.1,far:100,subject:null,look:null,first:new Float32Array(3),get azimuth(){return o.azimuth+V()},get elevation(){return o.elevation},get distance(){return o.distance},setStill(a){g=a},resize:ie,update:te,input:Me,ray:se,home:ce};function V(){return n*O*Math.sin(2*Math.PI*q/X)}function ee(){let a=Math.cos(P.elevation),S=-a*Math.sin(P.azimuth),u=-Math.sin(P.elevation),E=-a*Math.cos(P.azimuth),k=Math.hypot(E,S)||1,$=-E/k,j=S/k;return{fx:S,fy:u,fz:E,rx:$,rz:j,ux:-u*j,uy:j*S-$*E,uz:u*$}}function me(a,S,u,E){let k=Math.tan(M/2),$=1/0,j=-1/0,Z=1/0,re=-1/0;for(let Y=0;Y<f.length;Y++){let le=f[Y][0]-u[0]+E.fx*a,Fe=f[Y][1]-u[1]+E.fy*a,fe=f[Y][2]-u[2]+E.fz*a,ve=le*E.fx+Fe*E.fy+fe*E.fz;if(ve<=.01)return null;let Re=(le*E.rx+fe*E.rz)/(ve*k*S),Te=(le*E.ux+Fe*E.uy+fe*E.uz)/(ve*k);$=Math.min($,Re),j=Math.max(j,Re),Z=Math.min(Z,Te),re=Math.max(re,Te)}return[$,j,Z,re]}function ie(a,S){let u=a/S,E=ee(),k=Float32Array.from(e),$=.01,j=R*40;for(let Y=0;Y<3;Y++){$=.01,j=R*40;for(let Re=0;Re<40;Re++){let Te=($+j)/2,_e=me(Te,u,k,E);_e&&Math.max(-_e[0],_e[1],-_e[2],_e[3])<=A?j=Te:$=Te}let le=me(j,u,k,E),Fe=Math.tan(M/2)*j,fe=(le[0]+le[1])/2*Fe*u,ve=(le[2]+le[3])/2*Fe;k[0]+=E.rx*fe+E.ux*ve,k[1]+=E.uy*ve,k[2]+=E.rz*fe+E.uz*ve}for(let Y=0;Y<3;Y++)s[Y]+=k[Y]-F[Y],L[Y]+=k[Y]-F[Y],F[Y]=k[Y];let Z=j,re=Z/P.distance;C={width:a,height:S},P.distance=Z,i.distance*=re,o.distance*=re,D={min:Z*v,max:Z*c},G.first[0]=F[0]-E.fx*Z,G.first[1]=F[1]-E.fy*Z,G.first[2]=F[2]-E.fz*Z,G.near=Math.max(.01,Z-R*3),G.far=Z+R*60}function K(){let a=V();o.azimuth+=a,i.azimuth+=a,O=0,z=0}function ce(){K(),i.azimuth=P.azimuth,i.elevation=P.elevation,i.distance=P.distance,L.set(F),H=0}function ge(a,S){i.azimuth-=a/C.width*Math.PI*1.15,i.elevation=de(i.elevation+S/C.height*Math.PI*.6,m,y)}function Ae(a,S=null,u=null){let E=i.distance;if(i.distance=de(E*a,D.min,D.max),!!w)if(i.distance<E){let k=S===null?G.subject:Ie(S,u),$=i.distance/E;k&&[w.x,w.y,w.z].forEach(([j,Z],re)=>{L[re]=de(k[re]+(L[re]-k[re])*$,j,Z)})}else{let k=Math.max(0,P.distance-i.distance)/Math.max(1e-6,P.distance-E);for(let $=0;$<3;$++)L[$]=F[$]+(L[$]-F[$])*de(k,0,1)}}function Ie(a,S){if(se(a,S,x,b),G.look&&G.look(x,b,B))return B;if(b[1]>-.02)return null;let u=(w.y[0]-x[1])/b[1];return B[0]=de(x[0]+b[0]*u,...w.x),B[1]=w.y[0],B[2]=de(x[2]+b[2]*u,...w.z),B}function Me(a){switch(a.kind){case"down":return K(),H=0,l.set(a.pointerId,{x:a.x,y:a.y,vx:0,t:a.t}),l.size===2&&(_=ye()),!0;case"move":{let S=l.get(a.pointerId);if(!S)return!1;if(z=0,l.size===1){let u=Math.max(1,a.t-S.t);ge(a.x-S.x,a.y-S.y),S.vx=(a.x-S.x)/u}if(S.x=a.x,S.y=a.y,S.t=a.t,l.size===2){let u=ye();if(_>0&&u>0){let[E,k]=l.values();Ae(_/u,(E.x+k.x)/2,(E.y+k.y)/2)}_=u}return!0}case"up":{let S=l.get(a.pointerId);return S&&l.size===1&&!g&&a.t-S.t<60&&(H=de(-S.vx*1e3/C.width*Math.PI*1.15,-4,4)),l.delete(a.pointerId),_=0,z=0,!0}case"wheel":return K(),Ae(Math.exp(de(a.delta,-400,400)*.0016),a.x,a.y),!0;case"key":return K(),a.key==="ArrowLeft"?i.azimuth+=at:a.key==="ArrowRight"?i.azimuth-=at:a.key==="ArrowUp"?i.elevation=de(i.elevation+it,m,y):a.key==="ArrowDown"?i.elevation=de(i.elevation-it,m,y):a.key==="+"||a.key==="="?Ae(1/ct):a.key==="-"||a.key==="_"?Ae(ct):(a.key==="0"||a.key==="Home")&&ce(),!0;default:return!1}}function ye(){let a=0,S=0,u=!0,E=0;return l.forEach(k=>{u?(a=k.x,S=k.y,u=!1):E=Math.hypot(k.x-a,k.y-S)}),E}function te(a){let S=l.size>0,u=!1;if(H&&!S&&(i.azimuth+=H*a,H*=Math.exp(-3.2*a),Math.abs(H)<.01&&(H=0),u=!0),g)o.azimuth=i.azimuth,o.elevation=i.elevation,o.distance=i.distance,s.set(L),O=0;else{let $=S?16:7;o.azimuth=Pe(o.azimuth,i.azimuth,$,a),o.elevation=Pe(o.elevation,i.elevation,$,a),o.distance=Pe(o.distance,i.distance,$,a),u=u||Math.abs(o.azimuth-i.azimuth)>1e-4||Math.abs(o.elevation-i.elevation)>1e-4||Math.abs(o.distance-i.distance)>1e-4*i.distance;for(let j=0;j<3;j++)s[j]=Pe(s[j],L[j],$,a),u=u||Math.abs(s[j]-L[j])>1e-4;z+=a,!S&&z>nt&&n>0&&(O=Math.min(1,O+a/2.5),q+=a,u=!0)}let E=o.azimuth+V(),k=Math.cos(o.elevation);return I[0]=s[0]+o.distance*k*Math.sin(E),I[1]=s[1]+o.distance*Math.sin(o.elevation),I[2]=s[2]+o.distance*k*Math.cos(E),Ne(G.view,I,s,d),Ve(G.projection,M,C.width/C.height,G.near,G.far),Se(G.viewProj,G.projection,G.view),Qe(G.inverse,G.viewProj),u}function se(a,S,u,E){let k=2*a/C.width-1,$=1-2*S/C.height;st(G.inverse,k,$,-1,u),st(G.inverse,k,$,1,E),E[0]-=u[0],E[1]-=u[1],E[2]-=u[2];let j=Math.hypot(E[0],E[1],E[2])||1;E[0]/=j,E[1]/=j,E[2]/=j}return G}var lt=`
vec3 decode(vec3 c) {
  return c / max(1.0 - max(max(c.r, c.g), c.b), 1e-3);
}
`,Nt=`${ae}${lt}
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
`,zt=`${ae}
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
`,Ht=`${ae}${lt}${Ke}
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

// The scene scaled up: a cubic through its pixels, not a line. (The middle two of each four are read at once, between them.)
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

  // Triangular dither of one step of 8 bits, so that gradients do not band.
  vec2 p = gl_FragCoord.xy + uSeed;
  float n = fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453) + fract(sin(dot(p, vec2(39.3468, 11.135))) * 24634.6345) - 1.0;
  outColor = vec4(color + n / 255.0, 1.0);
}
`,Gt=6;function ft(e,f){let A={down:he(e,He,Nt,{uSource:0}),up:he(e,He,zt,{uSource:0}),composite:he(e,He,Ht,{uScene:0,uBloom:1})},t=e.createVertexArray(),h=f.floatTargets,m={width:0,height:0},y=null;function M(){Object.values(A).forEach(o=>ze(e,o))}function n(){y&&(e.deleteFramebuffer(y.msaa),e.deleteFramebuffer(y.resolve),e.deleteRenderbuffer(y.color),e.deleteRenderbuffer(y.depth),e.deleteTexture(y.scene),y.levels.forEach(o=>{e.deleteFramebuffer(o.framebuffer),e.deleteTexture(o.texture)}),y=null)}function X(o,l){let I=[],s=o,F=l;for(let L=0;L<Gt&&Math.min(s,F)>24;L++){s=Math.max(1,s>>1),F=Math.max(1,F>>1);let d=we(e,{width:s,height:F,internalFormat:e.R11F_G11F_B10F,format:e.RGB,type:e.HALF_FLOAT}),x=Ee(e,d);if(x||(e.deleteTexture(d),d=we(e,{width:s,height:F,internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}),x=Ee(e,d)),!x){e.deleteTexture(d);break}I.push({texture:d,framebuffer:x,width:s,height:F})}return I}function v(o,l){if(o===m.width&&l===m.height&&y)return!0;n(),m={width:o,height:l};let I=h?e.RGBA16F:e.RGBA8,s=Math.min(4,f.maxSamples),F=Le(e,I,o,l,s),L=Le(e,e.DEPTH_COMPONENT24,o,l,s),d=Ee(e,F,L),x=we(e,{width:o,height:l,internalFormat:I,format:e.RGBA,type:h?e.HALF_FLOAT:e.UNSIGNED_BYTE}),b=Ee(e,x);return y={color:F,depth:L,msaa:d,scene:x,resolve:b,levels:h?X(o,l):[]},!!(d&&b)}function c(o){e.bindFramebuffer(e.FRAMEBUFFER,y.msaa),e.viewport(0,0,m.width,m.height),e.clearColor(o[0],o[1],o[2],0),e.clearDepth(1),e.depthMask(!0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT)}function w(o,l,I,s,F,L){e.bindFramebuffer(e.FRAMEBUFFER,s),e.viewport(0,0,F,L),e.useProgram(o.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,l),e.uniform2f(o.uniforms.uTexel,I[0],I[1]),e.drawArrays(e.TRIANGLES,0,3)}let R=new Float32Array(2);function P(o,l,{exposure:I,bloom:s,vignette:F,seed:L}){let{levels:d}=y;e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.bindFramebuffer(e.READ_FRAMEBUFFER,y.msaa),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,y.resolve),e.blitFramebuffer(0,0,m.width,m.height,0,0,m.width,m.height,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.bindVertexArray(t);let x=s>0&&d.length>1;if(x){let B=A.down;e.useProgram(B.program);for(let g=0;g<d.length;g++){let z=g===0?y.scene:d[g-1].texture,O=g===0?m:d[g-1];e.useProgram(B.program),e.uniform1i(B.uniforms.uFirst,g===0?1:0),R[0]=1/O.width,R[1]=1/O.height,w(B,z,R,d[g].framebuffer,d[g].width,d[g].height)}e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE);for(let g=d.length-1;g>0;g--)R[0]=1/d[g].width,R[1]=1/d[g].height,w(A.up,d[g].texture,R,d[g-1].framebuffer,d[g-1].width,d[g-1].height);e.disable(e.BLEND)}let b=A.composite;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,o,l),e.useProgram(b.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,y.scene),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,x?d[0].texture:y.scene),e.uniform1f(b.uniforms.uExposure,I),e.uniform1f(b.uniforms.uBloomStrength,x?s/d.length:0),e.uniform1f(b.uniforms.uVignette,F),e.uniform1f(b.uniforms.uSeed,L),e.uniform1i(b.uniforms.uScaled,m.width<o?1:0),e.drawArrays(e.TRIANGLES,0,3)}function i(){n(),Object.values(A).forEach(o=>e.deleteProgram(o.program)),e.deleteVertexArray(t)}return{programs:Object.values(A),finish:M,resize:v,begin:c,end:P,dispose:i,get size(){return m}}}var $t=.075;function dt(e,f){let A=we(e,{width:f,height:f,internalFormat:e.DEPTH_COMPONENT24,format:e.DEPTH_COMPONENT,type:e.UNSIGNED_INT,filter:e.NEAREST}),t=Ee(e,null,A),h=e.createSampler(),m=e.createSampler(),y=ne(),M=ne(),n=new Float32Array(3),X=new Float32Array(3),v={size:f,viewProj:ne(),penumbra:0,texel:0,ok:!!t,fit:c,begin:w,bind:R,dispose:P};[[h,e.LINEAR],[m,e.NEAREST]].forEach(([i,o])=>{e.samplerParameteri(i,e.TEXTURE_MIN_FILTER,o),e.samplerParameteri(i,e.TEXTURE_MAG_FILTER,o),e.samplerParameteri(i,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.samplerParameteri(i,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}),e.samplerParameteri(h,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.samplerParameteri(h,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);function c(i,o,l){let I=l*.25,s=l*4;n[0]=o[0]+i[0]*l*2,n[1]=o[1]+i[1]*l*2,n[2]=o[2]+i[2]*l*2,X[0]=0,X[1]=Math.abs(i[1])>.99?0:1,X[2]=Math.abs(i[1])>.99?1:0,Ne(y,n,o,X),Ye(M,-l,l,-l,l,I,s),Se(v.viewProj,M,y),v.texel=2*l/f,v.penumbra=(s-I)*$t/v.texel}function w(){e.bindFramebuffer(e.FRAMEBUFFER,t),e.viewport(0,0,f,f),e.depthMask(!0),e.clearDepth(1),e.clear(e.DEPTH_BUFFER_BIT),e.enable(e.DEPTH_TEST),e.depthFunc(e.LESS),e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(1.6,2.5)}function R(i,o){e.activeTexture(e.TEXTURE0+i),e.bindTexture(e.TEXTURE_2D,A),e.bindSampler(i,h),e.activeTexture(e.TEXTURE0+o),e.bindTexture(e.TEXTURE_2D,A),e.bindSampler(o,m)}function P(){e.deleteFramebuffer(t),e.deleteTexture(A),e.deleteSampler(h),e.deleteSampler(m)}return v}var ht="IntroAI 3D Inter",ue=44,mt=7,be=512,vt="\u2190\u2191\u2192\u2193",jt=`${Array.from({length:95},(e,f)=>String.fromCharCode(32+f)).join("")}\u2212\xD7\xB7\u2013${vt}`,Ce=16,Wt=`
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
    // Anchored at a pixel of the canvas (from its bottom left corner), for read-outs laid out by the scene.
    gl_Position = vec4((floor(aAnchor.xy + 0.5) + em * aAnchor.w) / uScreen * 2.0 - 1.0, 0.0, 1.0);
  } else {
    vec4 clip = uViewProj * vec4(aAnchor.xyz, 1.0);
    // Snapped to whole pixels, so that screen text is as sharp as the atlas allows.
    vec2 pixel = floor((clip.xy / clip.w * 0.5 + 0.5) * uScreen + 0.5);
    gl_Position = vec4(((pixel + em * aAnchor.w) / uScreen * 2.0 - 1.0) * clip.w, clip.z, clip.w);
  }
}
`,Et=`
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
  // A panel behind a label: uv.x < 0, a rounded rectangle of radius uv.y, with a border if uv.z is 1.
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
`,Xt=`${Et}${Be}
void main() {
  vec4 c = glyph();

  if (c.a < 0.004) {
    discard;
  }

  writeColor(c.rgb, c.a);
}
`,qt=`${Et}
layout(location = 0) out vec4 outColor;

void main() {
  vec4 c = glyph();

  if (c.a < 0.004) {
    discard;
  }

  outColor = c;
}
`,De=1e20;function pt(e,f,A,t,h,m,y){for(let n=0;n<t;n++)h[n]=e[f+n*A];m[0]=0,y[0]=-De,y[1]=De;let M=0;for(let n=1;n<t;n++){let X=(h[n]+n*n-(h[m[M]]+m[M]*m[M]))/(2*n-2*m[M]);for(;X<=y[M];)M-=1,X=(h[n]+n*n-(h[m[M]]+m[M]*m[M]))/(2*n-2*m[M]);M+=1,m[M]=n,y[M]=X,y[M+1]=De}M=0;for(let n=0;n<t;n++){for(;y[M+1]<n;)M+=1;e[f+n*A]=(n-m[M])*(n-m[M])+h[m[M]]}}function wt(e,f,A,t){for(let h=0;h<f;h++)pt(e,h,f,A,t.f,t.v,t.z);for(let h=0;h<A;h++)pt(e,h*f,1,f,t.f,t.v,t.z)}function xt(e,f){return(typeof OffscreenCanvas=="function"?new OffscreenCanvas(e,f):Object.assign(document.createElement("canvas"),{width:e,height:f})).getContext("2d",{willReadFrequently:!0})}function Vt(e,f,A,t,h){let m={"\u2191":0,"\u2192":Math.PI/2,"\u2193":Math.PI,"\u2190":-Math.PI/2}[f];e.save(),e.translate(A,t),e.rotate(m),e.beginPath(),e.moveTo(0,-.36*h),e.lineTo(.27*h,-.07*h),e.lineTo(.085*h,-.07*h),e.lineTo(.085*h,.34*h),e.lineTo(-.085*h,.34*h),e.lineTo(-.085*h,-.07*h),e.lineTo(-.27*h,-.07*h),e.closePath(),e.fill(),e.restore()}async function bt(e,f=1500){let A="sans-serif";if(e&&typeof FontFace=="function"&&self.fonts)try{let s=new FontFace(ht,`url(${e})`,{weight:"100 900"});await Promise.race([s.load(),new Promise((F,L)=>setTimeout(L,f))]),self.fonts.add(s),A=`"${ht}", sans-serif`}catch{}let t=`500 ${ue}px ${A}`,h=xt(8,8),m=new Map,y=mt+1,M=0,n=0,X=0;h.font=t;let v=[...jt].map(s=>{let F=vt.includes(s),L=h.measureText(s===" "?"n":s),d=Math.ceil(F?.3*ue:L.actualBoundingBoxLeft),x=Math.ceil(F?.3*ue:L.actualBoundingBoxRight),b=Math.ceil(F?.62*ue:L.actualBoundingBoxAscent),B=Math.ceil(F?.1*ue:L.actualBoundingBoxDescent),g=F?.72*ue:h.measureText(s).width,z=s===" "?0:d+x+2*y,O=s===" "?0:b+B+2*y;M+z>be&&(M=0,n+=X,X=0);let q={char:s,arrow:F,left:d,right:x,ascent:b,descent:B,advance:g,width:z,height:O,x:M,y:n};return M+=z,X=Math.max(X,O),q}),c=n+X,w=xt(be,c);w.font=t,w.fillStyle="#fff",w.textBaseline="alphabetic",v.forEach(s=>{s.width&&(s.arrow?Vt(w,s.char,s.x+y+s.left,s.y+y+s.ascent-.26*ue,ue):w.fillText(s.char,s.x+y+s.left,s.y+y+s.ascent))});let R=w.getImageData(0,0,be,c).data,P=new Uint8Array(be*c),i=Math.max(...v.map(s=>Math.max(s.width,s.height))),o=new Float64Array(i*i),l=new Float64Array(i*i),I={f:new Float64Array(i),v:new Uint16Array(i),z:new Float64Array(i+1)};return v.forEach(s=>{let{width:F,height:L}=s;if(m.set(s.char,{advance:s.advance/ue,x0:-(s.left+y)/ue,x1:(s.right+y)/ue,y0:-(s.descent+y)/ue,y1:(s.ascent+y)/ue,u0:s.x/be,v0:s.y/c,u1:(s.x+F)/be,v1:(s.y+L)/c,blank:!F}),!!F){for(let d=0;d<L;d++)for(let x=0;x<F;x++){let b=R[4*((s.y+d)*be+s.x+x)+3]/255,B=d*F+x;o[B]=b===1?0:b===0?De:Math.max(0,.5-b)**2,l[B]=b===1?De:b===0?0:Math.max(0,b-.5)**2}wt(o,F,L,I),wt(l,F,L,I);for(let d=0;d<L;d++)for(let x=0;x<F;x++){let b=d*F+x,B=Math.sqrt(o[b])-Math.sqrt(l[b]);P[(s.y+d)*be+s.x+x]=Math.round(255*Math.min(1,Math.max(0,.5-B/(2*mt))))}}}),{width:be,height:c,data:P,glyphs:m}}function Ft(e,f){let A=`${ae}${xe}${Wt}`,t={uAtlas:5},h=new Set,m=null,y=null;function M(){m={world:he(e,A,`${ae}${xe}${Xt}`,t),overlay:he(e,A,`${ae}${xe}${qt}`,t)},e.pixelStorei(e.UNPACK_ALIGNMENT,1),y=we(e,{width:f.width,height:f.height,internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,data:f.data}),e.pixelStorei(e.UNPACK_ALIGNMENT,4),h.forEach(v=>v())}function n(v){let c=new Float32Array(v*Ce),w=Ce*4,R=new Int8Array(24),P=null,i=null,o=0,l=-1;function I(){P=Je(e,e.ARRAY_BUFFER,c.byteLength,e.DYNAMIC_DRAW),i=et(e,[3,4,5,6].map((d,x)=>({buffer:P,location:d,size:4,stride:w,offset:x*16,divisor:1}))),l=-1}I(),h.add(I);function s(d,x,b,B,g,z,O,q,H){let _=f.glyphs.get(d)||f.glyphs.get("?");if(!_.blank&&o<v){let C=o*Ce;c[C]=x,c[C+1]=b,c[C+2]=B,c[C+3]=g,c[C+4]=z+_.x0,c[C+5]=O+_.y0,c[C+6]=z+_.x1,c[C+7]=O+_.y1,c[C+8]=_.u0,c[C+9]=_.v0,c[C+10]=_.u1,c[C+11]=_.v1,c[C+12]=q[0],c[C+13]=q[1],c[C+14]=q[2],c[C+15]=H,o+=1}return _.advance}function F(d){let x=0;for(let b=0;b<d.length;b++){let B=f.glyphs.get(d[b])||f.glyphs.get("?");x+=B.advance}return x}return{get count(){return o},clear(){o=0,l=-1},text(d,x,b,B,g,z,O=.5,q=-.36,H=1){let _=F(d),C=-_*O;for(let D=0;D<d.length;D++)C+=s(d[D],x,b,B,g,C,q,z,H);return _},number(d,x,b,B,g,z,O,q=.5,H=-.36,_=1){let C=10**x,D=Math.round(Math.abs(d)*C);Math.abs(Math.abs(d)*C-Math.floor(Math.abs(d)*C)-.5)<1e-9&&(D=Math.round(Number(Math.abs(d).toFixed(x))*C));let G=0;do R[G]=D%10,D=Math.floor(D/10),G+=1;while(D>0||G<=x);let V=!1,ee=x?f.glyphs.get(".").advance:0;for(let K=0;K<G;K++)V=V||R[K]!==0,ee+=f.glyphs.get(yt[R[K]]).advance;let me=d<0&&V;me&&(ee+=f.glyphs.get("\u2212").advance);let ie=-ee*q;me&&(ie+=s("\u2212",b,B,g,z,ie,H,O,_));for(let K=G-1;K>=0;K--)ie+=s(yt[R[K]],b,B,g,z,ie,H,O,_),K===x&&x&&(ie+=s(".",b,B,g,z,ie,H,O,_));return ee},panel(d,x,b,B,g,z,O,q,H,_,C=!1){if(o<v){let D=o*Ce;c[D]=d,c[D+1]=x,c[D+2]=b,c[D+3]=1,c[D+4]=B,c[D+5]=g,c[D+6]=z,c[D+7]=O,c[D+8]=-1,c[D+9]=q,c[D+10]=C?1:0,c[D+11]=0,c[D+12]=H[0],c[D+13]=H[1],c[D+14]=H[2],c[D+15]=_,o+=1}},width:F,draw({world:d,right:x,up:b,screenWidth:B,screenHeight:g,halo:z,haloWidth:O=.12,pixels:q=!1}){if(!o)return;l!==o&&(e.bindBuffer(e.ARRAY_BUFFER,P),e.bufferSubData(e.ARRAY_BUFFER,0,c,0,o*Ce),l=o);let H=d?m.world:m.overlay,_=H.uniforms;e.useProgram(H.program),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,y),e.uniform1i(_.uMode,d?0:q?2:1),d?(e.uniform3f(_.uRight,x[0],x[1],x[2]),e.uniform3f(_.uUp,b[0],b[1],b[2])):e.uniform2f(_.uScreen,B,g),e.uniform4f(_.uHalo,z[0],z[1],z[2],z[3]),e.uniform1f(_.uHaloWidth,O),e.bindVertexArray(i),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,o)},touch(){l=-1},dispose(){h.delete(I),e.deleteBuffer(P),e.deleteVertexArray(i)}}}function X(){e.deleteTexture(y),Object.values(m).forEach(v=>e.deleteProgram(v.program))}return M(),{get programs(){return Object.values(m)},batch:n,restore:M,dispose:X}}var yt="0123456789";var Ge={uShadowMap:6,uShadowDepth:7},Ue=4096,Qt=9.2,Kt=24e5,Zt=`
layout(location = 0) in vec3 aPosition;
uniform float uSize;
out vec3 vWorld;

void main() {
  vWorld = vec3(uFootprint.x + aPosition.x * uSize, uFloor.x, uFootprint.y + aPosition.z * uSize);
  gl_Position = uViewProj * vec4(vWorld, 1.0);
}
`,Jt=`
in vec3 vWorld;

void main() {
  vec2 q = abs(vWorld.xz - uFootprint.xy) - uFootprint.zw;
  float outside = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
  // Shadows reach only so far from what stands on the floor: beyond, the floor is lit without asking.
  float shadow = outside > uFootprint2.z ? 1.0 : mix(1.0, shadowAt(vWorld, vec3(0.0, 1.0, 0.0)), uShadow.w);
  float contact = 1.0 - uFootprint2.x * exp(-max(outside, 0.0) / uFootprint2.y);
  vec2 d = vWorld.xz - uFootprint.xy;
  float pool = 1.0 + uFloor.z * exp(-dot(d, d) / (uFloor.y * uFloor.y));

  writeColor(uBackdrop.rgb * shadow * contact * pool, 1.0);
}
`;function Tt(e,f,A){let t=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!1});if(!t)return null;let h={floatTargets:!1,maxSamples:0,timer:!1},m=null;function y(){m=t.getExtension("EXT_disjoint_timer_query_webgl2"),h.floatTargets=!!t.getExtension("EXT_color_buffer_float"),h.maxSamples=t.getParameter(t.MAX_SAMPLES)||0,h.timer=!!m,t.getExtension("KHR_parallel_shader_compile")}y();let M=f.id,n=new Float32Array(216),X=new Float32Array(3),v=f.debug?{intervals:new Float32Array(Ue),cpu:new Float32Array(Ue),gpu:new Float32Array(Ue),draws:new Float32Array(Ue),count:0,gpuCount:0,drawCalls:0}:null,c=m?[t.createQuery(),t.createQuery(),t.createQuery(),t.createQuery()]:[],w=[],R={exposure:1,bloom:0,vignette:0,seed:0},P=[],i=null,o=null,l=null,I=null,s=null,F=!1,L=!1,d=null,x=!1,b=!1,B=!0,g=!0,z=0,O=Math.max(1,f.width),q=Math.max(1,f.height),H=f.ratio||1,_=1,C=0,D=1,G=1,V=null,ee=1e3/60,me=0,ie=0,K=0,ce=1,ge=240,Ae=!1,Ie=!1,Me=0,ye=0,te=null,se=null,a={id:null,x:0,y:0,t:0,origin:new Float32Array(3),direction:new Float32Array(3)},S=new Set,u={gl:t,caps:h,colors:f.colors,dark:f.dark,still:f.still,studio:null,camera:null,text:null,atlas:null,width:O,height:q,ratio:H,renderWidth:1,renderHeight:1,floor:{height:0,footprint:[0,0,1,1],contact:.35,reach:.25,pool:3,shadowReach:2},bounds:{center:[0,0,0],radius:1},lightCount:0,fog:0,reflection:null,reflected:!1,program:E,mesh:(r,p)=>je(t,r,p),send:r=>A({type:"scene",id:M,message:r}),redraw(){B=!0,f.schedule()},shadowsMoved(){g=!0},light:k};function E({vertex:r,fragment:p,samplers:T={},shadow:N=!1}){let W={...T,...Ge},U={color:he(t,`${ae}${xe}${r}`,`${ae}${xe}${We}${Be}${p}`,W),shadow:N?he(t,`${ae}#define SHADOW
${xe}${r}`,ot,{}):null};return w.push(U.color),U.shadow&&w.push(U.shadow),U}function k(r,p,T,N,W,U,J,Q){let oe=124+r*8;n[oe]=p,n[oe+1]=T,n[oe+2]=N,n[oe+3]=W,n[oe+4]=U,n[oe+5]=J,n[oe+6]=Q,n[oe+7]=0}function $(){let r=he(t,`${ae}${xe}${Zt}`,`${ae}${xe}${We}${Be}${Jt}`,Ge),p=t.createBuffer();return t.bindBuffer(t.UNIFORM_BUFFER,p),t.bufferData(t.UNIFORM_BUFFER,n.byteLength,t.DYNAMIC_DRAW),t.bindBufferBase(t.UNIFORM_BUFFER,0,p),w.push(r),{ubo:p,post:ft(t,h),shadows:dt(t,1024),floor:{program:r,mesh:je(t,rt())}}}function j(){try{for(i.post.finish();w.length;)ze(t,w.shift());return!0}catch(r){return t.isContextLost()||(console.warn(r.message),A({type:"fail",id:M,reason:"shader"})),!1}}let Z=()=>Math.max(.5,Math.min(1,1/H));function re(){_=Math.max(_,Z());let r=Math.min(1,_,Math.sqrt(Kt/(O*q*H*H)));D=Math.max(1,Math.round(O*H*r)),G=Math.max(1,Math.round(q*H*r)),u.renderWidth=D,u.renderHeight=G}function Y(){return e.width=Math.max(1,Math.round(O*H)),e.height=Math.max(1,Math.round(q*H)),u.width=O,u.height=q,u.ratio=H,l&&l.resize(O,q),re(),i.post.resize(D,G)?!0:(A({type:"fail",id:M,reason:"targets"}),!1)}function le(){d=u.colors,V=Ze(u.colors,u.dark),u.studio=V;let r=Math.max(...V.backdrop);for(let p=0;p<3;p++)X[p]=V.backdrop[p]/(1+r);Fe()}function Fe(){i&&V&&(i.shadows.fit(V.light.direction,u.bounds.center,u.bounds.radius),g=!0)}let fe={mirror:ne(),view:ne(),projection:ne(),viewProj:ne()};function ve(r){let{mirror:p,view:T,projection:N,viewProj:W}=fe,U=l.view;p[5]=-1,p[13]=2*r,Se(T,U,p),N.set(l.projection);let J=-U[4],Q=-U[5],oe=-U[6],Bt=U[4]*r+U[12],Ct=U[5]*r+U[13],Dt=U[6]*r+U[14],qe=-(J*Bt+Q*Ct+oe*Dt),pe=N,It=(Math.sign(J)+pe[8])/pe[0],kt=(Math.sign(Q)+pe[9])/pe[5],Ot=(1+pe[10])/pe[14],Oe=2/(J*It+Q*kt-oe+qe*Ot);pe[2]=J*Oe,pe[6]=Q*Oe,pe[10]=oe*Oe+1,pe[14]=qe*Oe,Se(W,N,T)}function Re(){let r=Math.max(1,Math.round(D/2)),p=Math.max(1,Math.round(G/2)),T=i.reflection;if(T&&T.width===r&&T.height===p)return T.ok?T:null;T&&(t.deleteFramebuffer(T.framebuffer),t.deleteTexture(T.texture),t.deleteRenderbuffer(T.depth)),t.activeTexture(t.TEXTURE2);let N=we(t,{width:r,height:p,internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE}),W=Le(t,t.DEPTH_COMPONENT24,r,p),U=Ee(t,N,W);return T={texture:N,depth:W,framebuffer:U,width:r,height:p,ok:!!U},i.reflection=T,t.bindFramebuffer(t.FRAMEBUFFER,null),T.ok?T:null}function Te(){let r=Re();if(u.reflected=!!r,!r)return;let p=u.reflection.height;ve(p),n.set(fe.view,0),n.set(fe.projection,16),n.set(fe.viewProj,32),n[65]=2*p-l.eye[1],t.bindBuffer(t.UNIFORM_BUFFER,i.ubo),t.bufferSubData(t.UNIFORM_BUFFER,0,n),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,r.framebuffer),t.viewport(0,0,r.width,r.height),t.clearColor(0,0,0,0),t.clearDepth(1),t.depthMask(!0),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.enable(t.CULL_FACE),t.cullFace(t.BACK),t.frontFace(t.CW),t.disable(t.BLEND),o.draw("reflection"),t.frontFace(t.CCW),t.disable(t.BLEND),t.depthMask(!0),n.set(l.view,0),n.set(l.projection,16),n.set(l.viewProj,32),n[65]=l.eye[1],t.bindBuffer(t.UNIFORM_BUFFER,i.ubo),t.bufferSubData(t.UNIFORM_BUFFER,0,n),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,r.texture)}function _e(r){let{light:p,env:T}=V,N=D,W=G,{floor:U}=u;n.set(l.view,0),n.set(l.projection,16),n.set(l.viewProj,32),n.set(i.shadows.viewProj,48),n[64]=l.eye[0],n[65]=l.eye[1],n[66]=l.eye[2],n[67]=r,n[68]=p.direction[0],n[69]=p.direction[1],n[70]=p.direction[2],n[71]=p.intensity,n[72]=p.color[0],n[73]=p.color[1],n[74]=p.color[2],n[75]=i.shadows.penumbra,n[76]=N,n[77]=W,n[78]=1/N,n[79]=1/W,n[80]=1/i.shadows.size,n[81]=.001,n[82]=i.shadows.ok?1:0,n[83]=p.shadow,n.set(T,84),n[156]=V.backdrop[0],n[157]=V.backdrop[1],n[158]=V.backdrop[2],n[159]=u.dark?1:0,n[160]=V.fog[0],n[161]=V.fog[1],n[162]=V.fog[2],n[163]=u.fog,n[164]=U.height,n[165]=U.pool,n[166]=V.pool,n[167]=u.lightCount,n[168]=U.footprint[0],n[169]=U.footprint[1],n[170]=U.footprint[2],n[171]=U.footprint[3],n[172]=U.contact,n[173]=U.reach,n[174]=U.shadowReach,n[175]=0,n[176]=V.exposure,n[177]=u.still?1:0,n[178]=i.shadows.texel*2.5,n[179]=0,n.set(V.sh,180),t.bindBuffer(t.UNIFORM_BUFFER,i.ubo),t.bufferSubData(t.UNIFORM_BUFFER,0,n)}function At(){let{floor:r}=i;t.useProgram(r.program.program),t.uniform1f(r.program.uniforms.uSize,u.bounds.radius*40),tt(t,r.mesh)}function Mt(){return!m||Me-ye>=c.length?!1:(t.beginQuery(m.TIME_ELAPSED_EXT,c[Me%c.length]),Me+=1,!0)}function Rt(){for(;ye<Me&&t.getQueryParameter(c[ye%c.length],t.QUERY_RESULT_AVAILABLE);){let r=c[ye%c.length],p=t.getParameter(m.GPU_DISJOINT_EXT),T=t.getQueryParameter(r,t.QUERY_RESULT)/1e6;ye+=1,p||(me=me*.9+T/ee*.1,v&&(v.gpu[v.gpuCount%Ue]=T,v.gpuCount+=1))}}function _t(r){let p=m?me>.85*ce:r,T=m?me<(ce>1?.7:.45):!r;ie=p?ie+1:0,K=T?K+1:0;let N=ie>24&&(_>Z()||ce<2),W=K>ge&&(_<1||ce>1);if(!N&&!W)return;let U=ce>1?_:N?Math.max(Z(),_*.85):Math.min(1,_/.85);N&&Ae&&(ge=Math.min(4e3,ge*2)),U===_?ce=N?2:1:(_=U,re(),i.post.resize(D,G)),Ae=W,ie=0,K=0}function St(r){let p=v?performance.now():0,T=z?Math.min(.1,(r-z)/1e3):1/60,N=z?r-z:0;if(N>4){let Q=N/ce;ee=Q<ee?Q:ee+(Math.min(Q,34)-ee)*.002}z=r;let W=l.update(T);te&&o.hover&&(l.ray(te.x,te.y,te.origin,te.direction),o.hover(te.origin,te.direction));let U=o.update?o.update(T,r/1e3):!1;if(w.length&&!j())return;m&&Rt();let J=Mt();if(_e(r/1e3),g&&i.shadows.ok&&o.draw&&(i.shadows.begin(),t.enable(t.CULL_FACE),t.cullFace(t.BACK),o.draw("shadow"),t.disable(t.POLYGON_OFFSET_FILL),g=!1),i.shadows.bind(Ge.uShadowMap,Ge.uShadowDepth),u.reflection&&o.draw&&Te(),i.post.begin(X),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.enable(t.CULL_FACE),t.cullFace(t.BACK),t.disable(t.BLEND),At(),o.draw("color"),t.disable(t.BLEND),t.depthMask(!0),R.exposure=V.exposure,R.bloom=u.dark?.085:.035,R.vignette=u.dark?.32:.04,R.seed=r%997/997*61,i.post.end(e.width,e.height,R),o.overlay&&(t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),o.overlay(e.width,e.height),t.disable(t.BLEND)),J&&t.endQuery(m.TIME_ELAPSED_EXT),_t(Ie&&N>ee*(ce+.6)),B=W||U,Ie=B,v){let Q=v.count%Ue;v.intervals[Q]=N,v.cpu[Q]=performance.now()-p,v.draws[Q]=v.drawCalls,v.drawCalls=0,v.count+=1}x||(x=!0,A({type:"ready",id:M}))}if(v){let{drawArrays:r,drawElements:p,drawArraysInstanced:T,drawElementsInstanced:N}=t;t.drawArrays=(W,U,J)=>{v.drawCalls+=1,r.call(t,W,U,J)},t.drawElements=(W,U,J,Q)=>{v.drawCalls+=1,p.call(t,W,U,J,Q)},t.drawArraysInstanced=(W,U,J,Q)=>{v.drawCalls+=1,T.call(t,W,U,J,Q)},t.drawElementsInstanced=(W,U,J,Q,oe)=>{v.drawCalls+=1,N.call(t,W,U,J,Q,oe)}}function $e(r,p){return r.length?r[Math.min(r.length-1,Math.floor(p*r.length))]:0}function ke(r,p){let T=Array.from(r.subarray(0,Math.min(p,Ue))).filter(N=>N>0).sort((N,W)=>N-W);return{frames:T.length,median:$e(T,.5),p95:$e(T,.95),p99:$e(T,.99),max:T.length?T[T.length-1]:0,over16:T.filter(N=>N>17.5).length,over33:T.filter(N=>N>34).length}}function Ut(){let r=t.getExtension("WEBGL_debug_renderer_info");return{id:M,renderer:r?t.getParameter(r.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER),canvas:[e.width,e.height],render:[D,G],scale:_,rest:ce,interval:ke(v.intervals,v.count),cpu:ke(v.cpu,v.count),gpu:ke(v.gpu,v.gpuCount),draws:ke(v.draws,v.count).median,caps:h,state:{started:L,visible:b,dirty:B,lost:F,ready:x}}}async function gt(){let r=t.getExtension("KHR_parallel_shader_compile"),p=({program:T})=>!t.getProgramParameter(T,r.COMPLETION_STATUS_KHR);for(;r&&!t.isContextLost()&&(w.some(p)||i.post.programs.some(p));)await new Promise(T=>{setTimeout(T,8)})}function Xe(){!j()||!Y()||(d!==u.colors&&(le(),o.theme()),l.setStill(u.still),Fe(),L=!0,u.redraw())}return e.addEventListener("webglcontextlost",r=>{r.preventDefault(),F=!0,w.length=0}),e.addEventListener("webglcontextrestored",()=>{F=!1,y();for(let r=0;r<c.length;r++)c[r]=t.createQuery();Me=0,ye=0,i=$(),I&&(I.restore(),w.push(...I.programs)),o&&(o.gpu(),Xe())}),i=$(),{async start(r,p,T,N){if(F){A({type:"fail",id:M,reason:"context"});return}s=p,I=Ft(t,s),w.push(...I.programs),l=ut(typeof r.camera=="function"?r.camera(O):r.camera),l.setStill(u.still),Object.assign(u,{camera:l,text:I,atlas:s}),le(),o=r.default(u,T,N),o.gpu(),P.splice(0).forEach(W=>o.message(W)),await gt(),t.isContextLost()||Xe()},wants(){return L&&!F&&b&&B&&O>0},due(r){return r-C>=Qt+(ce-1)*ee},frame(r){F||(C=r,St(r))},receive(r){switch(r.type){case"resize":O=Math.max(1,r.width),q=Math.max(1,r.height),H=r.ratio||1,L&&Y()&&(o.resize&&o.resize(O,q),u.redraw());break;case"visible":b=r.visible,z=0,b&&u.redraw();break;case"theme":u.colors=r.colors,u.dark=r.dark,L&&(le(),o.theme(),u.redraw());break;case"motion":u.still=r.still,L&&(l.setStill(r.still),o.motion&&o.motion(),u.redraw());break;case"input":L&&Lt(r);break;case"scene":o?(o.message(r.message),u.redraw()):P.push(r.message);break;case"debug":if(r.action==="report"&&v)A({type:"debug",id:M,report:Ut()});else if(r.action==="reset"&&v)v.count=0,v.gpuCount=0;else if(r.action==="lose"){let p=t.getExtension("WEBGL_lose_context");p&&(p.loseContext(),setTimeout(()=>p.restoreContext(),r.after||500))}break;default:}},dispose(){o&&o.dispose&&o.dispose();let r=t.getExtension("WEBGL_lose_context");r&&r.loseContext()}};function Pt(r){return r.kind==="down"?a.id!==null?(o.release(!0),l.input({kind:"down",pointerId:a.id,x:a.x,y:a.y,t:a.t}),S.add(a.id),a.id=null,!1):S.size||(l.ray(r.x,r.y,a.origin,a.direction),!o.press(a.origin,a.direction,r.pointer))?!1:(a.id=r.pointerId,a.x=r.x,a.y=r.y,a.t=r.t,!0):a.id===null||r.pointerId!==a.id?!1:(r.kind==="move"?(a.x=r.x,a.y=r.y,a.t=r.t,l.ray(r.x,r.y,a.origin,a.direction),o.drag(a.origin,a.direction)):(r.kind==="up"||r.kind==="cancel")&&(a.id=null,o.release(r.kind==="cancel")),!0)}function Lt(r){if(o.press){if(Pt(r)){u.redraw();return}r.kind==="down"?S.add(r.pointerId):(r.kind==="up"||r.kind==="cancel")&&S.delete(r.pointerId)}if(r.kind==="down"?se={x:r.x,y:r.y,t:r.t,moved:!1}:r.kind==="move"&&se&&(se.moved=se.moved||Math.hypot(r.x-se.x,r.y-se.y)>6),r.kind==="move"&&!r.buttons&&r.pointer!=="touch"?(te=te||{x:0,y:0,origin:new Float32Array(3),direction:new Float32Array(3)},te.x=r.x,te.y=r.y):r.kind==="leave"&&(te=null,o.hover&&o.hover(null,null)),r.kind==="up"&&se&&!se.moved&&r.t-se.t<500&&o.tap){let p=new Float32Array(3),T=new Float32Array(3);l.ray(r.x,r.y,p,T),o.tap(p,T)}(r.kind==="up"||r.kind==="cancel")&&(se=null),l.input(r.kind==="cancel"?{...r,kind:"up"}:r),u.redraw()}}var er={qlearning:()=>import("./chunks/qlearning-NQLT6NUW.js"),boids:()=>import("./chunks/boids-LQ4XGVIP.js"),mlp:()=>import("./chunks/mlp-45JGSAWQ.js"),search:()=>import("./chunks/search-XCIHAJBM.js"),specgaming:()=>import("./chunks/specgaming-3DBFV2EK.js"),logreg:()=>import("./chunks/logreg-WUUWFDKO.js"),collapse:()=>import("./chunks/collapse-JLDXL43E.js"),drift:()=>import("./chunks/drift-HPHXHBRT.js"),river:()=>import("./chunks/river-WJWY2O7U.js")};function tr(e){let f=new Map,A=[],t=null,h=0,m=typeof requestAnimationFrame=="function"?c=>requestAnimationFrame(c):c=>setTimeout(()=>c(performance.now()),1e3/60);function y(){if(!h){for(let c=0;c<A.length;c++)if(A[c].wants()){h=m(M);return}}}function M(c){h=0;for(let w=0;w<A.length;w++){let R=A[w];if(R.wants()&&R.due(c))try{R.frame(c)}catch(P){X(R.id,"error",P)}}y()}function n(c){let w=f.get(c);return w&&(f.delete(c),A.splice(A.indexOf(w),1)),w}function X(c,w,R){let P=n(c);if(R&&console.warn(`3D figure: ${R.message}`),P)try{P.dispose()}catch{}e({type:"fail",id:c,reason:w})}async function v(c){let{id:w}=c,R=null;try{R=Tt(c.canvas,{...c,schedule:y},e)}catch{R=null}if(!R){e({type:"fail",id:w,reason:"context"});return}R.id=w,f.set(w,R),A.push(R),t=t||bt(c.font);try{let P=er[c.scene]().then(async I=>[I,I.load?await I.load():null]),[[i,o],l]=await Promise.all([P,t]);f.get(w)===R&&(await R.start(i,l,c.init,o),y())}catch(P){X(w,"error",P)}}return function(w){if(w.type==="create"){v(w);return}if(w.type==="dispose"){let P=n(w.id);P&&P.dispose();return}let R=f.get(w.id);if(R){try{R.receive(w)}catch(P){X(w.id,"error",P)}y()}}}if(typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope){let e=tr(f=>self.postMessage(f));self.onmessage=f=>e(f.data)}export{tr as createRuntime};
