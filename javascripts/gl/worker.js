import{a as J,b as de,c as Ce,d as Ae,e as Be,f as qe}from"./chunks/chunk-5VTKY4RW.js";import{a as Ge,c as He}from"./chunks/chunk-J4Q5TKEW.js";import{B as Xe,a as Z,c as xe,d as Ne,e as Oe,f as Ue,g as ze,l as Pe,m as Fe,n as ie,o as ge,p as $e,q as je,r as Ie,s as We,t as fe,u as be,v as we}from"./chunks/chunk-UVTULBTX.js";var Ve=3.5,Ye=.2,Qe=.1,Ke=1.18;function Ze(e,l,_,t,f){let m=e[3]*l+e[7]*_+e[11]*t+e[15];f[0]=(e[0]*l+e[4]*_+e[8]*t+e[12])/m,f[1]=(e[1]*l+e[5]*_+e[9]*t+e[13])/m,f[2]=(e[2]*l+e[6]*_+e[10]*t+e[14])/m}function Je({target:e=[0,0,0],points:l=[[-1,-1,-1],[1,1,1]],margin:_=.9,azimuth:t=0,elevation:f=.6,minElevation:m=.1,maxElevation:x=1.45,fov:b=.62,sway:o=.14,period:j=24}={}){let w=Math.max(...l.map(i=>Math.hypot(i[0]-e[0],i[1]-e[1],i[2]-e[2]))),a={azimuth:t,elevation:f,distance:1},s={azimuth:t,elevation:f,distance:1},d={azimuth:t,elevation:f,distance:1},U=new Map,p=new Float32Array(3),n=Float32Array.from(e),h=Float32Array.of(0,1,0),G=!1,c=Ve,A=0,N=0,u=0,v=0,F={width:1,height:1},k={min:.5,max:1.8},y={view:Z(),projection:Z(),viewProj:Z(),inverse:Z(),eye:p,center:n,fov:b,near:.1,far:100,get azimuth(){return d.azimuth+I()},get elevation(){return d.elevation},get distance(){return d.distance},setStill(i){G=i},resize:X,update:he,input:re,ray:ee,home:L};function I(){return o*A*Math.sin(2*Math.PI*N/j)}function H(){let i=Math.cos(a.elevation),P=-i*Math.sin(a.azimuth),B=-Math.sin(a.elevation),T=-i*Math.cos(a.azimuth),z=Math.hypot(T,P)||1,S=-T/z,q=P/z;return{fx:P,fy:B,fz:T,rx:S,rz:q,ux:-B*q,uy:q*P-S*T,uz:B*S}}function W(i,P,B,T){let z=Math.tan(b/2),S=1/0,q=-1/0,R=1/0,Ee=-1/0;for(let ce=0;ce<l.length;ce++){let ne=l[ce][0]-B[0]+T.fx*i,me=l[ce][1]-B[1]+T.fy*i,pe=l[ce][2]-B[2]+T.fz*i,ae=ne*T.fx+me*T.fy+pe*T.fz;if(ae<=.01)return null;let ye=(ne*T.rx+pe*T.rz)/(ae*z*P),se=(ne*T.ux+me*T.uy+pe*T.uz)/(ae*z);S=Math.min(S,ye),q=Math.max(q,ye),R=Math.min(R,se),Ee=Math.max(Ee,se)}return[S,q,R,Ee]}function X(i,P){let B=i/P,T=H(),z=Float32Array.from(e),S=.01,q=w*40;for(let ce=0;ce<3;ce++){S=.01,q=w*40;for(let ye=0;ye<40;ye++){let se=(S+q)/2,ue=W(se,B,z,T);ue&&Math.max(-ue[0],ue[1],-ue[2],ue[3])<=_?q=se:S=se}let ne=W(q,B,z,T),me=Math.tan(b/2)*q,pe=(ne[0]+ne[1])/2*me*B,ae=(ne[2]+ne[3])/2*me;z[0]+=T.rx*pe+T.ux*ae,z[1]+=T.uy*ae,z[2]+=T.rz*pe+T.uz*ae}n.set(z);let R=q,Ee=R/a.distance;F={width:i,height:P},a.distance=R,s.distance*=Ee,d.distance*=Ee,k={min:R*.42,max:R*1.7},y.near=Math.max(.01,R-w*3),y.far=R+w*4}function O(){let i=I();d.azimuth+=i,s.azimuth+=i,A=0,c=0}function L(){O(),s.azimuth=a.azimuth,s.elevation=a.elevation,s.distance=a.distance,u=0}function C(i,P){s.azimuth-=i/F.width*Math.PI*1.15,s.elevation=Fe(s.elevation+P/F.height*Math.PI*.6,m,x)}function $(i){s.distance=Fe(s.distance*i,k.min,k.max)}function re(i){switch(i.kind){case"down":return O(),u=0,U.set(i.pointerId,{x:i.x,y:i.y,vx:0,t:i.t}),U.size===2&&(v=oe()),!0;case"move":{let P=U.get(i.pointerId);if(!P)return!1;if(c=0,U.size===1){let B=Math.max(1,i.t-P.t);C(i.x-P.x,i.y-P.y),P.vx=(i.x-P.x)/B}if(P.x=i.x,P.y=i.y,P.t=i.t,U.size===2){let B=oe();v>0&&B>0&&$(v/B),v=B}return!0}case"up":{let P=U.get(i.pointerId);return P&&U.size===1&&!G&&i.t-P.t<60&&(u=Fe(-P.vx*1e3/F.width*Math.PI*1.15,-4,4)),U.delete(i.pointerId),v=0,c=0,!0}case"wheel":return O(),$(Math.exp(Fe(i.delta,-400,400)*.0016)),!0;case"key":return O(),i.key==="ArrowLeft"?s.azimuth+=Ye:i.key==="ArrowRight"?s.azimuth-=Ye:i.key==="ArrowUp"?s.elevation=Fe(s.elevation+Qe,m,x):i.key==="ArrowDown"?s.elevation=Fe(s.elevation-Qe,m,x):i.key==="+"||i.key==="="?$(1/Ke):i.key==="-"||i.key==="_"?$(Ke):(i.key==="0"||i.key==="Home")&&L(),!0;default:return!1}}function oe(){let i=0,P=0,B=!0,T=0;return U.forEach(z=>{B?(i=z.x,P=z.y,B=!1):T=Math.hypot(z.x-i,z.y-P)}),T}function he(i){let P=U.size>0,B=!1;if(u&&!P&&(s.azimuth+=u*i,u*=Math.exp(-3.2*i),Math.abs(u)<.01&&(u=0),B=!0),G)d.azimuth=s.azimuth,d.elevation=s.elevation,d.distance=s.distance,A=0;else{let S=P?16:7;d.azimuth=Pe(d.azimuth,s.azimuth,S,i),d.elevation=Pe(d.elevation,s.elevation,S,i),d.distance=Pe(d.distance,s.distance,S,i),B=B||Math.abs(d.azimuth-s.azimuth)>1e-4||Math.abs(d.elevation-s.elevation)>1e-4||Math.abs(d.distance-s.distance)>1e-4*s.distance,c+=i,!P&&c>Ve&&o>0&&(A=Math.min(1,A+i/2.5),N+=i,B=!0)}let T=d.azimuth+I(),z=Math.cos(d.elevation);return p[0]=n[0]+d.distance*z*Math.sin(T),p[1]=n[1]+d.distance*Math.sin(d.elevation),p[2]=n[2]+d.distance*z*Math.cos(T),Ue(y.view,p,n,h),Ne(y.projection,b,F.width/F.height,y.near,y.far),xe(y.viewProj,y.projection,y.view),ze(y.inverse,y.viewProj),B}function ee(i,P,B,T){let z=2*i/F.width-1,S=1-2*P/F.height;Ze(y.inverse,z,S,-1,B),Ze(y.inverse,z,S,1,T),T[0]-=B[0],T[1]-=B[1],T[2]-=B[2];let q=Math.hypot(T[0],T[1],T[2])||1;T[0]/=q,T[1]/=q,T[2]/=q}return y}var et=`
vec3 decode(vec3 c) {
  return c / max(1.0 - max(max(c.r, c.g), c.b), 1e-3);
}
`,Bt=`${J}${et}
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
`,Lt=`${J}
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
`,Dt=`${J}${et}${Ge}
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform float uExposure;
uniform float uBloomStrength;
uniform float uVignette;
uniform float uSeed;
in vec2 vUv;
out vec4 outColor;

vec3 toSrgb(vec3 c) {
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

void main() {
  vec3 color = decode(texture(uScene, vUv).rgb);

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
`,It=6;function tt(e,l){let _={down:ie(e,Be,Bt,{uSource:0}),up:ie(e,Be,Lt,{uSource:0}),composite:ie(e,Be,Dt,{uScene:0,uBloom:1})},t=e.createVertexArray(),f=l.floatTargets,m={width:0,height:0},x=null;function b(){Object.values(_).forEach(n=>ge(e,n))}function o(){x&&(e.deleteFramebuffer(x.msaa),e.deleteFramebuffer(x.resolve),e.deleteRenderbuffer(x.color),e.deleteRenderbuffer(x.depth),e.deleteTexture(x.scene),x.levels.forEach(n=>{e.deleteFramebuffer(n.framebuffer),e.deleteTexture(n.texture)}),x=null)}function j(n,h){let G=[],c=n,A=h;for(let N=0;N<It&&Math.min(c,A)>24;N++){c=Math.max(1,c>>1),A=Math.max(1,A>>1);let u=fe(e,{width:c,height:A,internalFormat:e.R11F_G11F_B10F,format:e.RGB,type:e.HALF_FLOAT}),v=we(e,u);if(v||(e.deleteTexture(u),u=fe(e,{width:c,height:A,internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}),v=we(e,u)),!v){e.deleteTexture(u);break}G.push({texture:u,framebuffer:v,width:c,height:A})}return G}function w(n,h){if(n===m.width&&h===m.height&&x)return!0;o(),m={width:n,height:h};let G=f?e.RGBA16F:e.RGBA8,c=Math.min(4,l.maxSamples),A=be(e,G,n,h,c),N=be(e,e.DEPTH_COMPONENT24,n,h,c),u=we(e,A,N),v=fe(e,{width:n,height:h,internalFormat:G,format:e.RGBA,type:f?e.HALF_FLOAT:e.UNSIGNED_BYTE}),F=we(e,v);return x={color:A,depth:N,msaa:u,scene:v,resolve:F,levels:f?j(n,h):[]},!!(u&&F)}function a(n){e.bindFramebuffer(e.FRAMEBUFFER,x.msaa),e.viewport(0,0,m.width,m.height),e.clearColor(n[0],n[1],n[2],0),e.clearDepth(1),e.depthMask(!0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT)}function s(n,h,G,c,A,N){e.bindFramebuffer(e.FRAMEBUFFER,c),e.viewport(0,0,A,N),e.useProgram(n.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,h),e.uniform2f(n.uniforms.uTexel,G[0],G[1]),e.drawArrays(e.TRIANGLES,0,3)}let d=new Float32Array(2);function U(n,h,{exposure:G,bloom:c,vignette:A,seed:N}){let{levels:u}=x;e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.bindFramebuffer(e.READ_FRAMEBUFFER,x.msaa),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,x.resolve),e.blitFramebuffer(0,0,m.width,m.height,0,0,m.width,m.height,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.bindVertexArray(t);let v=c>0&&u.length>1;if(v){let k=_.down;e.useProgram(k.program);for(let y=0;y<u.length;y++){let I=y===0?x.scene:u[y-1].texture,H=y===0?m:u[y-1];e.useProgram(k.program),e.uniform1i(k.uniforms.uFirst,y===0?1:0),d[0]=1/H.width,d[1]=1/H.height,s(k,I,d,u[y].framebuffer,u[y].width,u[y].height)}e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE);for(let y=u.length-1;y>0;y--)d[0]=1/u[y].width,d[1]=1/u[y].height,s(_.up,u[y].texture,d,u[y-1].framebuffer,u[y-1].width,u[y-1].height);e.disable(e.BLEND)}let F=_.composite;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,n,h),e.useProgram(F.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,x.scene),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,v?u[0].texture:x.scene),e.uniform1f(F.uniforms.uExposure,G),e.uniform1f(F.uniforms.uBloomStrength,v?c/u.length:0),e.uniform1f(F.uniforms.uVignette,A),e.uniform1f(F.uniforms.uSeed,N),e.drawArrays(e.TRIANGLES,0,3)}function p(){o(),Object.values(_).forEach(n=>e.deleteProgram(n.program)),e.deleteVertexArray(t)}return{finish:b,resize:w,begin:a,end:U,dispose:p,get size(){return m}}}var Ct=.075;function rt(e,l){let _=fe(e,{width:l,height:l,internalFormat:e.DEPTH_COMPONENT24,format:e.DEPTH_COMPONENT,type:e.UNSIGNED_INT,filter:e.NEAREST}),t=we(e,null,_),f=e.createSampler(),m=e.createSampler(),x=Z(),b=Z(),o=new Float32Array(3),j=new Float32Array(3),w={size:l,viewProj:Z(),penumbra:0,texel:0,ok:!!t,fit:a,begin:s,bind:d,dispose:U};[[f,e.LINEAR],[m,e.NEAREST]].forEach(([p,n])=>{e.samplerParameteri(p,e.TEXTURE_MIN_FILTER,n),e.samplerParameteri(p,e.TEXTURE_MAG_FILTER,n),e.samplerParameteri(p,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.samplerParameteri(p,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}),e.samplerParameteri(f,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.samplerParameteri(f,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);function a(p,n,h){let G=h*.25,c=h*4;o[0]=n[0]+p[0]*h*2,o[1]=n[1]+p[1]*h*2,o[2]=n[2]+p[2]*h*2,j[0]=0,j[1]=Math.abs(p[1])>.99?0:1,j[2]=Math.abs(p[1])>.99?1:0,Ue(x,o,n,j),Oe(b,-h,h,-h,h,G,c),xe(w.viewProj,b,x),w.texel=2*h/l,w.penumbra=(c-G)*Ct/w.texel}function s(){e.bindFramebuffer(e.FRAMEBUFFER,t),e.viewport(0,0,l,l),e.depthMask(!0),e.clearDepth(1),e.clear(e.DEPTH_BUFFER_BIT),e.enable(e.DEPTH_TEST),e.depthFunc(e.LESS),e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(1.6,2.5)}function d(p,n){e.activeTexture(e.TEXTURE0+p),e.bindTexture(e.TEXTURE_2D,_),e.bindSampler(p,f),e.activeTexture(e.TEXTURE0+n),e.bindTexture(e.TEXTURE_2D,_),e.bindSampler(n,m)}function U(){e.deleteFramebuffer(t),e.deleteTexture(_),e.deleteSampler(f),e.deleteSampler(m)}return w}var ot="IntroAI 3D Inter",te=44,nt=7,ve=512,ut="\u2190\u2191\u2192\u2193",kt=`${Array.from({length:95},(e,l)=>String.fromCharCode(32+l)).join("")}\u2212\xD7\xB7\u2013${ut}`,Re=16,Nt=`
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
`,lt=`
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
`,Ot=`${lt}${Ae}
void main() {
  vec4 c = glyph();

  if (c.a < 0.004) {
    discard;
  }

  writeColor(c.rgb, c.a);
}
`,zt=`${lt}
layout(location = 0) out vec4 outColor;

void main() {
  vec4 c = glyph();

  if (c.a < 0.004) {
    discard;
  }

  outColor = c;
}
`,Me=1e20;function at(e,l,_,t,f,m,x){for(let o=0;o<t;o++)f[o]=e[l+o*_];m[0]=0,x[0]=-Me,x[1]=Me;let b=0;for(let o=1;o<t;o++){let j=(f[o]+o*o-(f[m[b]]+m[b]*m[b]))/(2*o-2*m[b]);for(;j<=x[b];)b-=1,j=(f[o]+o*o-(f[m[b]]+m[b]*m[b]))/(2*o-2*m[b]);b+=1,m[b]=o,x[b]=j,x[b+1]=Me}b=0;for(let o=0;o<t;o++){for(;x[b+1]<o;)b+=1;e[l+o*_]=(o-m[b])*(o-m[b])+f[m[b]]}}function it(e,l,_,t){for(let f=0;f<l;f++)at(e,f,l,_,t.f,t.v,t.z);for(let f=0;f<_;f++)at(e,f*l,1,l,t.f,t.v,t.z)}function ct(e,l){return(typeof OffscreenCanvas=="function"?new OffscreenCanvas(e,l):Object.assign(document.createElement("canvas"),{width:e,height:l})).getContext("2d",{willReadFrequently:!0})}function Gt(e,l,_,t,f){let m={"\u2191":0,"\u2192":Math.PI/2,"\u2193":Math.PI,"\u2190":-Math.PI/2}[l];e.save(),e.translate(_,t),e.rotate(m),e.beginPath(),e.moveTo(0,-.36*f),e.lineTo(.27*f,-.07*f),e.lineTo(.085*f,-.07*f),e.lineTo(.085*f,.34*f),e.lineTo(-.085*f,.34*f),e.lineTo(-.085*f,-.07*f),e.lineTo(-.27*f,-.07*f),e.closePath(),e.fill(),e.restore()}async function ft(e,l=1500){let _="sans-serif";if(e&&typeof FontFace=="function"&&self.fonts)try{let c=new FontFace(ot,`url(${e})`,{weight:"100 900"});await Promise.race([c.load(),new Promise((A,N)=>setTimeout(N,l))]),self.fonts.add(c),_=`"${ot}", sans-serif`}catch{}let t=`500 ${te}px ${_}`,f=ct(8,8),m=new Map,x=nt+1,b=0,o=0,j=0;f.font=t;let w=[...kt].map(c=>{let A=ut.includes(c),N=f.measureText(c===" "?"n":c),u=Math.ceil(A?.3*te:N.actualBoundingBoxLeft),v=Math.ceil(A?.3*te:N.actualBoundingBoxRight),F=Math.ceil(A?.62*te:N.actualBoundingBoxAscent),k=Math.ceil(A?.1*te:N.actualBoundingBoxDescent),y=A?.72*te:f.measureText(c).width,I=c===" "?0:u+v+2*x,H=c===" "?0:F+k+2*x;b+I>ve&&(b=0,o+=j,j=0);let W={char:c,arrow:A,left:u,right:v,ascent:F,descent:k,advance:y,width:I,height:H,x:b,y:o};return b+=I,j=Math.max(j,H),W}),a=o+j,s=ct(ve,a);s.font=t,s.fillStyle="#fff",s.textBaseline="alphabetic",w.forEach(c=>{c.width&&(c.arrow?Gt(s,c.char,c.x+x+c.left,c.y+x+c.ascent-.26*te,te):s.fillText(c.char,c.x+x+c.left,c.y+x+c.ascent))});let d=s.getImageData(0,0,ve,a).data,U=new Uint8Array(ve*a),p=Math.max(...w.map(c=>Math.max(c.width,c.height))),n=new Float64Array(p*p),h=new Float64Array(p*p),G={f:new Float64Array(p),v:new Uint16Array(p),z:new Float64Array(p+1)};return w.forEach(c=>{let{width:A,height:N}=c;if(m.set(c.char,{advance:c.advance/te,x0:-(c.left+x)/te,x1:(c.right+x)/te,y0:-(c.descent+x)/te,y1:(c.ascent+x)/te,u0:c.x/ve,v0:c.y/a,u1:(c.x+A)/ve,v1:(c.y+N)/a,blank:!A}),!!A){for(let u=0;u<N;u++)for(let v=0;v<A;v++){let F=d[4*((c.y+u)*ve+c.x+v)+3]/255,k=u*A+v;n[k]=F===1?0:F===0?Me:Math.max(0,.5-F)**2,h[k]=F===1?Me:F===0?0:Math.max(0,F-.5)**2}it(n,A,N,G),it(h,A,N,G);for(let u=0;u<N;u++)for(let v=0;v<A;v++){let F=u*A+v,k=Math.sqrt(n[F])-Math.sqrt(h[F]);U[(c.y+u)*ve+c.x+v]=Math.round(255*Math.min(1,Math.max(0,.5-k/(2*nt))))}}}),{width:ve,height:a,data:U,glyphs:m}}function dt(e,l){let _=`${J}${de}${Nt}`,t={uAtlas:5},f=new Set,m=null,x=null;function b(){m={world:ie(e,_,`${J}${de}${Ot}`,t),overlay:ie(e,_,`${J}${de}${zt}`,t)},e.pixelStorei(e.UNPACK_ALIGNMENT,1),x=fe(e,{width:l.width,height:l.height,internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,data:l.data}),e.pixelStorei(e.UNPACK_ALIGNMENT,4),f.forEach(w=>w())}function o(w){let a=new Float32Array(w*Re),s=Re*4,d=new Int8Array(24),U=null,p=null,n=0,h=-1;function G(){U=$e(e,e.ARRAY_BUFFER,a.byteLength,e.DYNAMIC_DRAW),p=je(e,[3,4,5,6].map((u,v)=>({buffer:U,location:u,size:4,stride:s,offset:v*16,divisor:1}))),h=-1}G(),f.add(G);function c(u,v,F,k,y,I,H,W,X){let O=l.glyphs.get(u)||l.glyphs.get("?");if(!O.blank&&n<w){let L=n*Re;a[L]=v,a[L+1]=F,a[L+2]=k,a[L+3]=y,a[L+4]=I+O.x0,a[L+5]=H+O.y0,a[L+6]=I+O.x1,a[L+7]=H+O.y1,a[L+8]=O.u0,a[L+9]=O.v0,a[L+10]=O.u1,a[L+11]=O.v1,a[L+12]=W[0],a[L+13]=W[1],a[L+14]=W[2],a[L+15]=X,n+=1}return O.advance}function A(u){let v=0;for(let F=0;F<u.length;F++){let k=l.glyphs.get(u[F])||l.glyphs.get("?");v+=k.advance}return v}return{get count(){return n},clear(){n=0,h=-1},text(u,v,F,k,y,I,H=.5,W=-.36,X=1){let O=A(u),L=-O*H;for(let C=0;C<u.length;C++)L+=c(u[C],v,F,k,y,L,W,I,X);return O},number(u,v,F,k,y,I,H,W=.5,X=-.36,O=1){let L=10**v,C=Math.round(Math.abs(u)*L);Math.abs(Math.abs(u)*L-Math.floor(Math.abs(u)*L)-.5)<1e-9&&(C=Math.round(Number(Math.abs(u).toFixed(v))*L));let $=0;do d[$]=C%10,C=Math.floor(C/10),$+=1;while(C>0||$<=v);let re=!1,oe=v?l.glyphs.get(".").advance:0;for(let i=0;i<$;i++)re=re||d[i]!==0,oe+=l.glyphs.get(st[d[i]]).advance;let he=u<0&&re;he&&(oe+=l.glyphs.get("\u2212").advance);let ee=-oe*W;he&&(ee+=c("\u2212",F,k,y,I,ee,X,H,O));for(let i=$-1;i>=0;i--)ee+=c(st[d[i]],F,k,y,I,ee,X,H,O),i===v&&v&&(ee+=c(".",F,k,y,I,ee,X,H,O));return oe},panel(u,v,F,k,y,I,H,W,X,O,L=!1){if(n<w){let C=n*Re;a[C]=u,a[C+1]=v,a[C+2]=F,a[C+3]=1,a[C+4]=k,a[C+5]=y,a[C+6]=I,a[C+7]=H,a[C+8]=-1,a[C+9]=W,a[C+10]=L?1:0,a[C+11]=0,a[C+12]=X[0],a[C+13]=X[1],a[C+14]=X[2],a[C+15]=O,n+=1}},width:A,draw({world:u,right:v,up:F,screenWidth:k,screenHeight:y,halo:I,haloWidth:H=.12,pixels:W=!1}){if(!n)return;h!==n&&(e.bindBuffer(e.ARRAY_BUFFER,U),e.bufferSubData(e.ARRAY_BUFFER,0,a,0,n*Re),h=n);let X=u?m.world:m.overlay,O=X.uniforms;e.useProgram(X.program),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,x),e.uniform1i(O.uMode,u?0:W?2:1),u?(e.uniform3f(O.uRight,v[0],v[1],v[2]),e.uniform3f(O.uUp,F[0],F[1],F[2])):e.uniform2f(O.uScreen,k,y),e.uniform4f(O.uHalo,I[0],I[1],I[2],I[3]),e.uniform1f(O.uHaloWidth,H),e.bindVertexArray(p),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,n)},touch(){h=-1},dispose(){f.delete(G),e.deleteBuffer(U),e.deleteVertexArray(p)}}}function j(){e.deleteTexture(x),Object.values(m).forEach(w=>e.deleteProgram(w.program))}return b(),{get programs(){return Object.values(m)},batch:o,restore:b,dispose:j}}var st="0123456789";var Le={uShadowMap:6,uShadowDepth:7},Te=4096,$t=9.2,jt=24e5,Wt=`
layout(location = 0) in vec3 aPosition;
uniform float uSize;
out vec3 vWorld;

void main() {
  vWorld = vec3(uFootprint.x + aPosition.x * uSize, uFloor.x, uFootprint.y + aPosition.z * uSize);
  gl_Position = uViewProj * vec4(vWorld, 1.0);
}
`,Xt=`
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
`;function ht(e,l,_){let t=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!1});if(!t)return null;let f={floatTargets:!1,maxSamples:0,timer:!1},m=null;function x(){m=t.getExtension("EXT_disjoint_timer_query_webgl2"),f.floatTargets=!!t.getExtension("EXT_color_buffer_float"),f.maxSamples=t.getParameter(t.MAX_SAMPLES)||0,f.timer=!!m,t.getExtension("KHR_parallel_shader_compile")}x();let b=l.id,o=new Float32Array(216),j=new Float32Array(3),w=l.debug?{intervals:new Float32Array(Te),cpu:new Float32Array(Te),gpu:new Float32Array(Te),draws:new Float32Array(Te),count:0,gpuCount:0,drawCalls:0}:null,a=m?[t.createQuery(),t.createQuery(),t.createQuery(),t.createQuery()]:[],s=[],d={exposure:1,bloom:0,vignette:0,seed:0},U=[],p=null,n=null,h=null,G=null,c=null,A=!1,N=!1,u=!1,v=!1,F=!0,k=!0,y=0,I=Math.max(1,l.width),H=Math.max(1,l.height),W=l.ratio||1,X=1,O=0,L=1,C=1,$=null,re=1e3/60,oe=0,he=0,ee=0,i=!1,P=0,B=0,T=null,z=null,S={id:null,x:0,y:0,t:0,origin:new Float32Array(3),direction:new Float32Array(3)},q=new Set,R={gl:t,caps:f,colors:l.colors,dark:l.dark,still:l.still,studio:null,camera:null,text:null,atlas:null,width:I,height:H,ratio:W,renderWidth:1,renderHeight:1,floor:{height:0,footprint:[0,0,1,1],contact:.35,reach:.25,pool:3,shadowReach:2},bounds:{center:[0,0,0],radius:1},lightCount:0,fog:0,reflection:null,reflected:!1,program:Ee,mesh:(r,E)=>Ie(t,r,E),send:r=>_({type:"scene",id:b,message:r}),redraw(){F=!0,l.schedule()},shadowsMoved(){k=!0},light:ce};function Ee({vertex:r,fragment:E,samplers:M={},shadow:D=!1}){let V={...M,...Le},g={color:ie(t,`${J}${de}${r}`,`${J}${de}${Ce}${Ae}${E}`,V),shadow:D?ie(t,`${J}#define SHADOW
${de}${r}`,qe,{}):null};return s.push(g.color),g.shadow&&s.push(g.shadow),g}function ce(r,E,M,D,V,g,Y,Q){let K=124+r*8;o[K]=E,o[K+1]=M,o[K+2]=D,o[K+3]=V,o[K+4]=g,o[K+5]=Y,o[K+6]=Q,o[K+7]=0}function ne(){let r=ie(t,`${J}${de}${Wt}`,`${J}${de}${Ce}${Ae}${Xt}`,Le),E=t.createBuffer();return t.bindBuffer(t.UNIFORM_BUFFER,E),t.bufferData(t.UNIFORM_BUFFER,o.byteLength,t.DYNAMIC_DRAW),t.bindBufferBase(t.UNIFORM_BUFFER,0,E),s.push(r),{ubo:E,post:tt(t,f),shadows:rt(t,1024),floor:{program:r,mesh:Ie(t,Xe())}}}function me(){try{for(p.post.finish();s.length;)ge(t,s.shift());return!0}catch(r){return t.isContextLost()||(console.warn(r.message),_({type:"fail",id:b,reason:"shader"})),!1}}function pe(){let r=Math.min(1,X,Math.sqrt(jt/(I*H*W*W)));L=Math.max(1,Math.round(I*W*r)),C=Math.max(1,Math.round(H*W*r)),R.renderWidth=L,R.renderHeight=C}function ae(){return e.width=Math.max(1,Math.round(I*W)),e.height=Math.max(1,Math.round(H*W)),R.width=I,R.height=H,R.ratio=W,h&&h.resize(I,H),pe(),p.post.resize(L,C)?!0:(_({type:"fail",id:b,reason:"targets"}),!1)}function ye(){$=He(R.colors,R.dark),R.studio=$;let r=Math.max(...$.backdrop);for(let E=0;E<3;E++)j[E]=$.backdrop[E]/(1+r);se()}function se(){p&&$&&(p.shadows.fit($.light.direction,R.bounds.center,R.bounds.radius),k=!0)}let ue={mirror:Z(),view:Z(),projection:Z(),viewProj:Z()};function mt(r){let{mirror:E,view:M,projection:D,viewProj:V}=ue,g=h.view;E[5]=-1,E[13]=2*r,xe(M,g,E),D.set(h.projection);let Y=-g[4],Q=-g[5],K=-g[6],Mt=g[4]*r+g[12],_t=g[5]*r+g[13],St=g[6]*r+g[14],ke=-(Y*Mt+Q*_t+K*St),le=D,Ut=(Math.sign(Y)+le[8])/le[0],Pt=(Math.sign(Q)+le[9])/le[5],gt=(1+le[10])/le[14],Se=2/(Y*Ut+Q*Pt-K+ke*gt);le[2]=Y*Se,le[6]=Q*Se,le[10]=K*Se+1,le[14]=ke*Se,xe(V,D,M)}function pt(){let r=Math.max(1,Math.round(L/2)),E=Math.max(1,Math.round(C/2)),M=p.reflection;if(M&&M.width===r&&M.height===E)return M.ok?M:null;M&&(t.deleteFramebuffer(M.framebuffer),t.deleteTexture(M.texture),t.deleteRenderbuffer(M.depth)),t.activeTexture(t.TEXTURE2);let D=fe(t,{width:r,height:E,internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE}),V=be(t,t.DEPTH_COMPONENT24,r,E),g=we(t,D,V);return M={texture:D,depth:V,framebuffer:g,width:r,height:E,ok:!!g},p.reflection=M,t.bindFramebuffer(t.FRAMEBUFFER,null),M.ok?M:null}function wt(){let r=pt();if(R.reflected=!!r,!r)return;let E=R.reflection.height;mt(E),o.set(ue.view,0),o.set(ue.projection,16),o.set(ue.viewProj,32),o[65]=2*E-h.eye[1],t.bindBuffer(t.UNIFORM_BUFFER,p.ubo),t.bufferSubData(t.UNIFORM_BUFFER,0,o),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,r.framebuffer),t.viewport(0,0,r.width,r.height),t.clearColor(0,0,0,0),t.clearDepth(1),t.depthMask(!0),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.enable(t.CULL_FACE),t.cullFace(t.BACK),t.frontFace(t.CW),t.disable(t.BLEND),n.draw("reflection"),t.frontFace(t.CCW),t.disable(t.BLEND),t.depthMask(!0),o.set(h.view,0),o.set(h.projection,16),o.set(h.viewProj,32),o[65]=h.eye[1],t.bindBuffer(t.UNIFORM_BUFFER,p.ubo),t.bufferSubData(t.UNIFORM_BUFFER,0,o),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,r.texture)}function vt(r){let{light:E,env:M}=$,D=L,V=C,{floor:g}=R;o.set(h.view,0),o.set(h.projection,16),o.set(h.viewProj,32),o.set(p.shadows.viewProj,48),o[64]=h.eye[0],o[65]=h.eye[1],o[66]=h.eye[2],o[67]=r,o[68]=E.direction[0],o[69]=E.direction[1],o[70]=E.direction[2],o[71]=E.intensity,o[72]=E.color[0],o[73]=E.color[1],o[74]=E.color[2],o[75]=p.shadows.penumbra,o[76]=D,o[77]=V,o[78]=1/D,o[79]=1/V,o[80]=1/p.shadows.size,o[81]=.001,o[82]=p.shadows.ok?1:0,o[83]=E.shadow,o.set(M,84),o[156]=$.backdrop[0],o[157]=$.backdrop[1],o[158]=$.backdrop[2],o[159]=R.dark?1:0,o[160]=$.fog[0],o[161]=$.fog[1],o[162]=$.fog[2],o[163]=R.fog,o[164]=g.height,o[165]=g.pool,o[166]=$.pool,o[167]=R.lightCount,o[168]=g.footprint[0],o[169]=g.footprint[1],o[170]=g.footprint[2],o[171]=g.footprint[3],o[172]=g.contact,o[173]=g.reach,o[174]=g.shadowReach,o[175]=0,o[176]=$.exposure,o[177]=R.still?1:0,o[178]=p.shadows.texel*2.5,o[179]=0,o.set($.sh,180),t.bindBuffer(t.UNIFORM_BUFFER,p.ubo),t.bufferSubData(t.UNIFORM_BUFFER,0,o)}function Et(){let{floor:r}=p;t.useProgram(r.program.program),t.uniform1f(r.program.uniforms.uSize,R.bounds.radius*40),We(t,r.mesh)}function yt(){return!m||P-B>=a.length?!1:(t.beginQuery(m.TIME_ELAPSED_EXT,a[P%a.length]),P+=1,!0)}function xt(){for(;B<P&&t.getQueryParameter(a[B%a.length],t.QUERY_RESULT_AVAILABLE);){let r=a[B%a.length],E=t.getParameter(m.GPU_DISJOINT_EXT),M=t.getQueryParameter(r,t.QUERY_RESULT)/1e6;B+=1,E||(oe=oe*.9+M/re*.1,w&&(w.gpu[w.gpuCount%Te]=M,w.gpuCount+=1))}}function Ft(r){let E=m?oe>.85:r,M=m?oe<.45:!r;he=E?he+1:0,ee=M?ee+1:0;let D=X;he>24&&X>.5?D=Math.max(.5,X*.85):ee>240&&X<1&&(D=Math.min(1,X/.85)),D!==X&&(X=D,he=0,ee=0,pe(),p.post.resize(L,C))}function Tt(r){let E=w?performance.now():0,M=y?Math.min(.1,(r-y)/1e3):1/60,D=y?r-y:0;D>4&&(re=D<re?D:re+(Math.min(D,34)-re)*.002),y=r;let V=h.update(M);T&&n.hover&&(h.ray(T.x,T.y,T.origin,T.direction),n.hover(T.origin,T.direction));let g=n.update?n.update(M,r/1e3):!1;if(s.length&&!me())return;m&&xt();let Y=yt();if(vt(r/1e3),k&&p.shadows.ok&&n.draw&&(p.shadows.begin(),t.enable(t.CULL_FACE),t.cullFace(t.BACK),n.draw("shadow"),t.disable(t.POLYGON_OFFSET_FILL),k=!1),p.shadows.bind(Le.uShadowMap,Le.uShadowDepth),R.reflection&&n.draw&&wt(),p.post.begin(j),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.enable(t.CULL_FACE),t.cullFace(t.BACK),t.disable(t.BLEND),Et(),n.draw("color"),t.disable(t.BLEND),t.depthMask(!0),d.exposure=$.exposure,d.bloom=R.dark?.085:.035,d.vignette=R.dark?.32:.04,d.seed=r%997/997*61,p.post.end(e.width,e.height,d),n.overlay&&(t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),n.overlay(e.width,e.height),t.disable(t.BLEND)),Y&&t.endQuery(m.TIME_ELAPSED_EXT),Ft(i&&D>re*1.6),F=V||g,i=F,w){let Q=w.count%Te;w.intervals[Q]=D,w.cpu[Q]=performance.now()-E,w.draws[Q]=w.drawCalls,w.drawCalls=0,w.count+=1}u||(u=!0,_({type:"ready",id:b}))}if(w){let{drawArrays:r,drawElements:E,drawArraysInstanced:M,drawElementsInstanced:D}=t;t.drawArrays=(V,g,Y)=>{w.drawCalls+=1,r.call(t,V,g,Y)},t.drawElements=(V,g,Y,Q)=>{w.drawCalls+=1,E.call(t,V,g,Y,Q)},t.drawArraysInstanced=(V,g,Y,Q)=>{w.drawCalls+=1,M.call(t,V,g,Y,Q)},t.drawElementsInstanced=(V,g,Y,Q,K)=>{w.drawCalls+=1,D.call(t,V,g,Y,Q,K)}}function De(r,E){return r.length?r[Math.min(r.length-1,Math.floor(E*r.length))]:0}function _e(r,E){let M=Array.from(r.subarray(0,Math.min(E,Te))).filter(D=>D>0).sort((D,V)=>D-V);return{frames:M.length,median:De(M,.5),p95:De(M,.95),p99:De(M,.99),max:M.length?M[M.length-1]:0,over16:M.filter(D=>D>17.5).length,over33:M.filter(D=>D>34).length}}function bt(){let r=t.getExtension("WEBGL_debug_renderer_info");return{id:b,renderer:r?t.getParameter(r.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER),canvas:[e.width,e.height],render:[L,C],scale:X,interval:_e(w.intervals,w.count),cpu:_e(w.cpu,w.count),gpu:_e(w.gpu,w.gpuCount),draws:_e(w.draws,w.count).median,caps:f,state:{started:N,visible:v,dirty:F,lost:A,ready:u}}}return e.addEventListener("webglcontextlost",r=>{r.preventDefault(),A=!0,s.length=0}),e.addEventListener("webglcontextrestored",()=>{A=!1,x();for(let r=0;r<a.length;r++)a[r]=t.createQuery();P=0,B=0,p=ne(),G&&(G.restore(),s.push(...G.programs)),n&&n.gpu(),me()&&ae()&&(se(),R.redraw())}),p=ne(),{start(r,E,M){A||(c=E,G=dt(t,c),s.push(...G.programs),h=Je(typeof r.camera=="function"?r.camera(I):r.camera),h.setStill(R.still),Object.assign(R,{camera:h,text:G,atlas:c}),ye(),n=r.default(R,M),n.gpu(),U.splice(0).forEach(D=>n.message(D)),!(!me()||!ae())&&(se(),N=!0,R.redraw()))},wants(){return N&&!A&&v&&F&&I>0},due(r){return r-O>=$t},frame(r){A||(O=r,Tt(r))},receive(r){switch(r.type){case"resize":I=Math.max(1,r.width),H=Math.max(1,r.height),W=r.ratio||1,N&&ae()&&(n.resize&&n.resize(I,H),R.redraw());break;case"visible":v=r.visible,y=0,v&&R.redraw();break;case"theme":R.colors=r.colors,R.dark=r.dark,N&&(ye(),n.theme(),R.redraw());break;case"motion":R.still=r.still,N&&(h.setStill(r.still),n.motion&&n.motion(),R.redraw());break;case"input":N&&Rt(r);break;case"scene":n?(n.message(r.message),R.redraw()):U.push(r.message);break;case"debug":if(r.action==="report"&&w)_({type:"debug",id:b,report:bt()});else if(r.action==="reset"&&w)w.count=0,w.gpuCount=0;else if(r.action==="lose"){let E=t.getExtension("WEBGL_lose_context");E&&(E.loseContext(),setTimeout(()=>E.restoreContext(),r.after||500))}break;default:}},dispose(){n&&n.dispose&&n.dispose();let r=t.getExtension("WEBGL_lose_context");r&&r.loseContext()}};function At(r){return r.kind==="down"?S.id!==null?(n.release(!0),h.input({kind:"down",pointerId:S.id,x:S.x,y:S.y,t:S.t}),q.add(S.id),S.id=null,!1):q.size||(h.ray(r.x,r.y,S.origin,S.direction),!n.press(S.origin,S.direction,r.pointer))?!1:(S.id=r.pointerId,S.x=r.x,S.y=r.y,S.t=r.t,!0):S.id===null||r.pointerId!==S.id?!1:(r.kind==="move"?(S.x=r.x,S.y=r.y,S.t=r.t,h.ray(r.x,r.y,S.origin,S.direction),n.drag(S.origin,S.direction)):(r.kind==="up"||r.kind==="cancel")&&(S.id=null,n.release(r.kind==="cancel")),!0)}function Rt(r){if(n.press){if(At(r)){R.redraw();return}r.kind==="down"?q.add(r.pointerId):(r.kind==="up"||r.kind==="cancel")&&q.delete(r.pointerId)}if(r.kind==="down"?z={x:r.x,y:r.y,t:r.t,moved:!1}:r.kind==="move"&&z&&(z.moved=z.moved||Math.hypot(r.x-z.x,r.y-z.y)>6),r.kind==="move"&&!r.buttons&&r.pointer!=="touch"?(T=T||{x:0,y:0,origin:new Float32Array(3),direction:new Float32Array(3)},T.x=r.x,T.y=r.y):r.kind==="leave"&&(T=null,n.hover&&n.hover(null,null)),r.kind==="up"&&z&&!z.moved&&r.t-z.t<500&&n.tap){let E=new Float32Array(3),M=new Float32Array(3);h.ray(r.x,r.y,E,M),n.tap(E,M)}(r.kind==="up"||r.kind==="cancel")&&(z=null),h.input(r.kind==="cancel"?{...r,kind:"up"}:r),R.redraw()}}var qt={qlearning:()=>import("./chunks/qlearning-Z4AHJHON.js"),boids:()=>import("./chunks/boids-LA3BYAOM.js"),mlp:()=>import("./chunks/mlp-6NHPPMA5.js"),search:()=>import("./chunks/search-RY4PVUZQ.js"),specgaming:()=>import("./chunks/specgaming-DWKSQWX5.js"),logreg:()=>import("./chunks/logreg-WTETAWLT.js"),collapse:()=>import("./chunks/collapse-E2ST3HEL.js"),drift:()=>import("./chunks/drift-3WZHRZEF.js"),river:()=>import("./chunks/river-KKHGCGNA.js")};function Vt(e){let l=new Map,_=[],t=null,f=0,m=typeof requestAnimationFrame=="function"?a=>requestAnimationFrame(a):a=>setTimeout(()=>a(performance.now()),1e3/60);function x(){if(!f){for(let a=0;a<_.length;a++)if(_[a].wants()){f=m(b);return}}}function b(a){f=0;for(let s=0;s<_.length;s++){let d=_[s];if(d.wants()&&d.due(a))try{d.frame(a)}catch(U){j(d.id,"error",U)}}x()}function o(a){let s=l.get(a);return s&&(l.delete(a),_.splice(_.indexOf(s),1)),s}function j(a,s,d){let U=o(a);if(d&&console.warn(`3D figure: ${d.message}`),U)try{U.dispose()}catch{}e({type:"fail",id:a,reason:s})}async function w(a){let{id:s}=a,d=null;try{d=ht(a.canvas,{...a,schedule:x},e)}catch{d=null}if(!d){e({type:"fail",id:s,reason:"context"});return}d.id=s,l.set(s,d),_.push(d),t=t||ft(a.font);try{let[U,p]=await Promise.all([qt[a.scene](),t]);l.get(s)===d&&(d.start(U,p,a.init),x())}catch(U){j(s,"error",U)}}return function(s){if(s.type==="create"){w(s);return}if(s.type==="dispose"){let U=o(s.id);U&&U.dispose();return}let d=l.get(s.id);if(d){try{d.receive(s)}catch(U){j(s.id,"error",U)}x()}}}if(typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope){let e=Vt(l=>self.postMessage(l));self.onmessage=l=>e(l.data)}export{Vt as createRuntime};
