import{a as Y,b as se,c as Be,d as Ae,e as Pe,f as We}from"./chunks/chunk-5VTKY4RW.js";import{a as Oe,c as Ne}from"./chunks/chunk-J4Q5TKEW.js";import{B as He,a as de,c as Me,d as De,e as ke,f as Re,g as Ce,l as _e,m as ve,n as ne,o as Se,p as ze,q as $e,r as Le,s as Ge,t as we,u as Ie,v as xe}from"./chunks/chunk-UVTULBTX.js";var je=3.5,Xe=.2,qe=.1,Ve=1.18;function Ye(e,l,b,r,f){let h=e[3]*l+e[7]*b+e[11]*r+e[15];f[0]=(e[0]*l+e[4]*b+e[8]*r+e[12])/h,f[1]=(e[1]*l+e[5]*b+e[9]*r+e[13])/h,f[2]=(e[2]*l+e[6]*b+e[10]*r+e[14])/h}function Qe({target:e=[0,0,0],points:l=[[-1,-1,-1],[1,1,1]],margin:b=.9,azimuth:r=0,elevation:f=.6,minElevation:h=.1,maxElevation:x=1.45,fov:F=.62,sway:o=.14,period:H=24}={}){let m=Math.max(...l.map(i=>Math.hypot(i[0]-e[0],i[1]-e[1],i[2]-e[2]))),a={azimuth:r,elevation:f,distance:1},s={azimuth:r,elevation:f,distance:1},d={azimuth:r,elevation:f,distance:1},S=new Map,w=new Float32Array(3),n=Float32Array.from(e),y=Float32Array.of(0,1,0),O=!1,c=je,T=0,D=0,u=0,p=0,E={width:1,height:1},I={min:.5,max:1.8},v={view:de(),projection:de(),viewProj:de(),inverse:de(),eye:w,center:n,fov:F,near:.1,far:100,get azimuth(){return d.azimuth+g()},get elevation(){return d.elevation},get distance(){return d.distance},setStill(i){O=i},resize:j,update:ue,input:Z,ray:Q,home:L};function g(){return o*T*Math.sin(2*Math.PI*D/H)}function $(){let i=Math.cos(a.elevation),P=-i*Math.sin(a.azimuth),U=-Math.sin(a.elevation),A=-i*Math.cos(a.azimuth),C=Math.hypot(A,P)||1,M=-A/C,q=P/C;return{fx:P,fy:U,fz:A,rx:M,rz:q,ux:-U*q,uy:q*P-M*A,uz:U*M}}function W(i,P,U,A){let C=Math.tan(F/2),M=1/0,q=-1/0,R=1/0,me=-1/0;for(let ae=0;ae<l.length;ae++){let ee=l[ae][0]-U[0]+A.fx*i,le=l[ae][1]-U[1]+A.fy*i,fe=l[ae][2]-U[2]+A.fz*i,te=ee*A.fx+le*A.fy+fe*A.fz;if(te<=.01)return null;let pe=(ee*A.rx+fe*A.rz)/(te*C*P),ie=(ee*A.ux+le*A.uy+fe*A.uz)/(te*C);M=Math.min(M,pe),q=Math.max(q,pe),R=Math.min(R,ie),me=Math.max(me,ie)}return[M,q,R,me]}function j(i,P){let U=i/P,A=$(),C=Float32Array.from(e),M=.01,q=m*40;for(let ae=0;ae<3;ae++){M=.01,q=m*40;for(let pe=0;pe<40;pe++){let ie=(M+q)/2,ye=W(ie,U,C,A);ye&&Math.max(-ye[0],ye[1],-ye[2],ye[3])<=b?q=ie:M=ie}let ee=W(q,U,C,A),le=Math.tan(F/2)*q,fe=(ee[0]+ee[1])/2*le*U,te=(ee[2]+ee[3])/2*le;C[0]+=A.rx*fe+A.ux*te,C[1]+=A.uy*te,C[2]+=A.rz*fe+A.uz*te}n.set(C);let R=q,me=R/a.distance;E={width:i,height:P},a.distance=R,s.distance*=me,d.distance*=me,I={min:R*.42,max:R*1.7},v.near=Math.max(.01,R-m*3),v.far=R+m*4}function k(){let i=g();d.azimuth+=i,s.azimuth+=i,T=0,c=0}function L(){k(),s.azimuth=a.azimuth,s.elevation=a.elevation,s.distance=a.distance,u=0}function B(i,P){s.azimuth-=i/E.width*Math.PI*1.15,s.elevation=ve(s.elevation+P/E.height*Math.PI*.6,h,x)}function G(i){s.distance=ve(s.distance*i,I.min,I.max)}function Z(i){switch(i.kind){case"down":return k(),u=0,S.set(i.pointerId,{x:i.x,y:i.y,vx:0,t:i.t}),S.size===2&&(p=J()),!0;case"move":{let P=S.get(i.pointerId);if(!P)return!1;if(c=0,S.size===1){let U=Math.max(1,i.t-P.t);B(i.x-P.x,i.y-P.y),P.vx=(i.x-P.x)/U}if(P.x=i.x,P.y=i.y,P.t=i.t,S.size===2){let U=J();p>0&&U>0&&G(p/U),p=U}return!0}case"up":{let P=S.get(i.pointerId);return P&&S.size===1&&!O&&i.t-P.t<60&&(u=ve(-P.vx*1e3/E.width*Math.PI*1.15,-4,4)),S.delete(i.pointerId),p=0,c=0,!0}case"wheel":return k(),G(Math.exp(ve(i.delta,-400,400)*.0016)),!0;case"key":return k(),i.key==="ArrowLeft"?s.azimuth+=Xe:i.key==="ArrowRight"?s.azimuth-=Xe:i.key==="ArrowUp"?s.elevation=ve(s.elevation+qe,h,x):i.key==="ArrowDown"?s.elevation=ve(s.elevation-qe,h,x):i.key==="+"||i.key==="="?G(1/Ve):i.key==="-"||i.key==="_"?G(Ve):(i.key==="0"||i.key==="Home")&&L(),!0;default:return!1}}function J(){let i=0,P=0,U=!0,A=0;return S.forEach(C=>{U?(i=C.x,P=C.y,U=!1):A=Math.hypot(C.x-i,C.y-P)}),A}function ue(i){let P=S.size>0,U=!1;if(u&&!P&&(s.azimuth+=u*i,u*=Math.exp(-3.2*i),Math.abs(u)<.01&&(u=0),U=!0),O)d.azimuth=s.azimuth,d.elevation=s.elevation,d.distance=s.distance,T=0;else{let M=P?16:7;d.azimuth=_e(d.azimuth,s.azimuth,M,i),d.elevation=_e(d.elevation,s.elevation,M,i),d.distance=_e(d.distance,s.distance,M,i),U=U||Math.abs(d.azimuth-s.azimuth)>1e-4||Math.abs(d.elevation-s.elevation)>1e-4||Math.abs(d.distance-s.distance)>1e-4*s.distance,c+=i,!P&&c>je&&o>0&&(T=Math.min(1,T+i/2.5),D+=i,U=!0)}let A=d.azimuth+g(),C=Math.cos(d.elevation);return w[0]=n[0]+d.distance*C*Math.sin(A),w[1]=n[1]+d.distance*Math.sin(d.elevation),w[2]=n[2]+d.distance*C*Math.cos(A),Re(v.view,w,n,y),De(v.projection,F,E.width/E.height,v.near,v.far),Me(v.viewProj,v.projection,v.view),Ce(v.inverse,v.viewProj),U}function Q(i,P,U,A){let C=2*i/E.width-1,M=1-2*P/E.height;Ye(v.inverse,C,M,-1,U),Ye(v.inverse,C,M,1,A),A[0]-=U[0],A[1]-=U[1],A[2]-=U[2];let q=Math.hypot(A[0],A[1],A[2])||1;A[0]/=q,A[1]/=q,A[2]/=q}return v}var Ke=`
vec3 decode(vec3 c) {
  return c / max(1.0 - max(max(c.r, c.g), c.b), 1e-3);
}
`,xt=`${Y}${Ke}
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
`,Et=`${Y}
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
`,At=`${Y}${Ke}${Oe}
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
`,Ft=6;function Ze(e,l){let b={down:ne(e,Pe,xt,{uSource:0}),up:ne(e,Pe,Et,{uSource:0}),composite:ne(e,Pe,At,{uScene:0,uBloom:1})},r=e.createVertexArray(),f=l.floatTargets,h={width:0,height:0},x=null;function F(){Object.values(b).forEach(n=>Se(e,n))}function o(){x&&(e.deleteFramebuffer(x.msaa),e.deleteFramebuffer(x.resolve),e.deleteRenderbuffer(x.color),e.deleteRenderbuffer(x.depth),e.deleteTexture(x.scene),x.levels.forEach(n=>{e.deleteFramebuffer(n.framebuffer),e.deleteTexture(n.texture)}),x=null)}function H(n,y){let O=[],c=n,T=y;for(let D=0;D<Ft&&Math.min(c,T)>24;D++){c=Math.max(1,c>>1),T=Math.max(1,T>>1);let u=we(e,{width:c,height:T,internalFormat:e.R11F_G11F_B10F,format:e.RGB,type:e.HALF_FLOAT}),p=xe(e,u);if(p||(e.deleteTexture(u),u=we(e,{width:c,height:T,internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}),p=xe(e,u)),!p){e.deleteTexture(u);break}O.push({texture:u,framebuffer:p,width:c,height:T})}return O}function m(n,y){if(n===h.width&&y===h.height&&x)return!0;o(),h={width:n,height:y};let O=f?e.RGBA16F:e.RGBA8,c=Math.min(4,l.maxSamples),T=Ie(e,O,n,y,c),D=Ie(e,e.DEPTH_COMPONENT24,n,y,c),u=xe(e,T,D),p=we(e,{width:n,height:y,internalFormat:O,format:e.RGBA,type:f?e.HALF_FLOAT:e.UNSIGNED_BYTE}),E=xe(e,p);return x={color:T,depth:D,msaa:u,scene:p,resolve:E,levels:f?H(n,y):[]},!!(u&&E)}function a(n){e.bindFramebuffer(e.FRAMEBUFFER,x.msaa),e.viewport(0,0,h.width,h.height),e.clearColor(n[0],n[1],n[2],0),e.clearDepth(1),e.depthMask(!0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT)}function s(n,y,O,c,T,D){e.bindFramebuffer(e.FRAMEBUFFER,c),e.viewport(0,0,T,D),e.useProgram(n.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,y),e.uniform2f(n.uniforms.uTexel,O[0],O[1]),e.drawArrays(e.TRIANGLES,0,3)}let d=new Float32Array(2);function S(n,y,{exposure:O,bloom:c,vignette:T,seed:D}){let{levels:u}=x;e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.bindFramebuffer(e.READ_FRAMEBUFFER,x.msaa),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,x.resolve),e.blitFramebuffer(0,0,h.width,h.height,0,0,h.width,h.height,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.bindVertexArray(r);let p=c>0&&u.length>1;if(p){let I=b.down;e.useProgram(I.program);for(let v=0;v<u.length;v++){let g=v===0?x.scene:u[v-1].texture,$=v===0?h:u[v-1];e.useProgram(I.program),e.uniform1i(I.uniforms.uFirst,v===0?1:0),d[0]=1/$.width,d[1]=1/$.height,s(I,g,d,u[v].framebuffer,u[v].width,u[v].height)}e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE);for(let v=u.length-1;v>0;v--)d[0]=1/u[v].width,d[1]=1/u[v].height,s(b.up,u[v].texture,d,u[v-1].framebuffer,u[v-1].width,u[v-1].height);e.disable(e.BLEND)}let E=b.composite;e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,n,y),e.useProgram(E.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,x.scene),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,p?u[0].texture:x.scene),e.uniform1f(E.uniforms.uExposure,O),e.uniform1f(E.uniforms.uBloomStrength,p?c/u.length:0),e.uniform1f(E.uniforms.uVignette,T),e.uniform1f(E.uniforms.uSeed,D),e.drawArrays(e.TRIANGLES,0,3)}function w(){o(),Object.values(b).forEach(n=>e.deleteProgram(n.program)),e.deleteVertexArray(r)}return{finish:F,resize:m,begin:a,end:S,dispose:w,get size(){return h}}}var Tt=.075;function Je(e,l){let b=we(e,{width:l,height:l,internalFormat:e.DEPTH_COMPONENT24,format:e.DEPTH_COMPONENT,type:e.UNSIGNED_INT,filter:e.NEAREST}),r=xe(e,null,b),f=e.createSampler(),h=e.createSampler(),x=de(),F=de(),o=new Float32Array(3),H=new Float32Array(3),m={size:l,viewProj:de(),penumbra:0,texel:0,ok:!!r,fit:a,begin:s,bind:d,dispose:S};[[f,e.LINEAR],[h,e.NEAREST]].forEach(([w,n])=>{e.samplerParameteri(w,e.TEXTURE_MIN_FILTER,n),e.samplerParameteri(w,e.TEXTURE_MAG_FILTER,n),e.samplerParameteri(w,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.samplerParameteri(w,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}),e.samplerParameteri(f,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.samplerParameteri(f,e.TEXTURE_COMPARE_FUNC,e.LEQUAL);function a(w,n,y){let O=y*.25,c=y*4;o[0]=n[0]+w[0]*y*2,o[1]=n[1]+w[1]*y*2,o[2]=n[2]+w[2]*y*2,H[0]=0,H[1]=Math.abs(w[1])>.99?0:1,H[2]=Math.abs(w[1])>.99?1:0,Re(x,o,n,H),ke(F,-y,y,-y,y,O,c),Me(m.viewProj,F,x),m.texel=2*y/l,m.penumbra=(c-O)*Tt/m.texel}function s(){e.bindFramebuffer(e.FRAMEBUFFER,r),e.viewport(0,0,l,l),e.depthMask(!0),e.clearDepth(1),e.clear(e.DEPTH_BUFFER_BIT),e.enable(e.DEPTH_TEST),e.depthFunc(e.LESS),e.enable(e.POLYGON_OFFSET_FILL),e.polygonOffset(1.6,2.5)}function d(w,n){e.activeTexture(e.TEXTURE0+w),e.bindTexture(e.TEXTURE_2D,b),e.bindSampler(w,f),e.activeTexture(e.TEXTURE0+n),e.bindTexture(e.TEXTURE_2D,b),e.bindSampler(n,h)}function S(){e.deleteFramebuffer(r),e.deleteTexture(b),e.deleteSampler(f),e.deleteSampler(h)}return m}var et="IntroAI 3D Inter",K=44,tt=7,he=512,it="\u2190\u2191\u2192\u2193",bt=`${Array.from({length:95},(e,l)=>String.fromCharCode(32+l)).join("")}\u2212\xD7\xB7\u2013${it}`,Fe=16,Mt=`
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
`,ct=`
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
`,Rt=`${ct}${Ae}
void main() {
  vec4 c = glyph();

  if (c.a < 0.004) {
    discard;
  }

  writeColor(c.rgb, c.a);
}
`,_t=`${ct}
layout(location = 0) out vec4 outColor;

void main() {
  vec4 c = glyph();

  if (c.a < 0.004) {
    discard;
  }

  outColor = c;
}
`,Te=1e20;function rt(e,l,b,r,f,h,x){for(let o=0;o<r;o++)f[o]=e[l+o*b];h[0]=0,x[0]=-Te,x[1]=Te;let F=0;for(let o=1;o<r;o++){let H=(f[o]+o*o-(f[h[F]]+h[F]*h[F]))/(2*o-2*h[F]);for(;H<=x[F];)F-=1,H=(f[o]+o*o-(f[h[F]]+h[F]*h[F]))/(2*o-2*h[F]);F+=1,h[F]=o,x[F]=H,x[F+1]=Te}F=0;for(let o=0;o<r;o++){for(;x[F+1]<o;)F+=1;e[l+o*b]=(o-h[F])*(o-h[F])+f[h[F]]}}function ot(e,l,b,r){for(let f=0;f<l;f++)rt(e,f,l,b,r.f,r.v,r.z);for(let f=0;f<b;f++)rt(e,f*l,1,l,r.f,r.v,r.z)}function nt(e,l){return(typeof OffscreenCanvas=="function"?new OffscreenCanvas(e,l):Object.assign(document.createElement("canvas"),{width:e,height:l})).getContext("2d",{willReadFrequently:!0})}function St(e,l,b,r,f){let h={"\u2191":0,"\u2192":Math.PI/2,"\u2193":Math.PI,"\u2190":-Math.PI/2}[l];e.save(),e.translate(b,r),e.rotate(h),e.beginPath(),e.moveTo(0,-.36*f),e.lineTo(.27*f,-.07*f),e.lineTo(.085*f,-.07*f),e.lineTo(.085*f,.34*f),e.lineTo(-.085*f,.34*f),e.lineTo(-.085*f,-.07*f),e.lineTo(-.27*f,-.07*f),e.closePath(),e.fill(),e.restore()}async function st(e,l=1500){let b="sans-serif";if(e&&typeof FontFace=="function"&&self.fonts)try{let c=new FontFace(et,`url(${e})`,{weight:"100 900"});await Promise.race([c.load(),new Promise((T,D)=>setTimeout(D,l))]),self.fonts.add(c),b=`"${et}", sans-serif`}catch{}let r=`500 ${K}px ${b}`,f=nt(8,8),h=new Map,x=tt+1,F=0,o=0,H=0;f.font=r;let m=[...bt].map(c=>{let T=it.includes(c),D=f.measureText(c===" "?"n":c),u=Math.ceil(T?.3*K:D.actualBoundingBoxLeft),p=Math.ceil(T?.3*K:D.actualBoundingBoxRight),E=Math.ceil(T?.62*K:D.actualBoundingBoxAscent),I=Math.ceil(T?.1*K:D.actualBoundingBoxDescent),v=T?.72*K:f.measureText(c).width,g=c===" "?0:u+p+2*x,$=c===" "?0:E+I+2*x;F+g>he&&(F=0,o+=H,H=0);let W={char:c,arrow:T,left:u,right:p,ascent:E,descent:I,advance:v,width:g,height:$,x:F,y:o};return F+=g,H=Math.max(H,$),W}),a=o+H,s=nt(he,a);s.font=r,s.fillStyle="#fff",s.textBaseline="alphabetic",m.forEach(c=>{c.width&&(c.arrow?St(s,c.char,c.x+x+c.left,c.y+x+c.ascent-.26*K,K):s.fillText(c.char,c.x+x+c.left,c.y+x+c.ascent))});let d=s.getImageData(0,0,he,a).data,S=new Uint8Array(he*a),w=Math.max(...m.map(c=>Math.max(c.width,c.height))),n=new Float64Array(w*w),y=new Float64Array(w*w),O={f:new Float64Array(w),v:new Uint16Array(w),z:new Float64Array(w+1)};return m.forEach(c=>{let{width:T,height:D}=c;if(h.set(c.char,{advance:c.advance/K,x0:-(c.left+x)/K,x1:(c.right+x)/K,y0:-(c.descent+x)/K,y1:(c.ascent+x)/K,u0:c.x/he,v0:c.y/a,u1:(c.x+T)/he,v1:(c.y+D)/a,blank:!T}),!!T){for(let u=0;u<D;u++)for(let p=0;p<T;p++){let E=d[4*((c.y+u)*he+c.x+p)+3]/255,I=u*T+p;n[I]=E===1?0:E===0?Te:Math.max(0,.5-E)**2,y[I]=E===1?Te:E===0?0:Math.max(0,E-.5)**2}ot(n,T,D,O),ot(y,T,D,O);for(let u=0;u<D;u++)for(let p=0;p<T;p++){let E=u*T+p,I=Math.sqrt(n[E])-Math.sqrt(y[E]);S[(c.y+u)*he+c.x+p]=Math.round(255*Math.min(1,Math.max(0,.5-I/(2*tt))))}}}),{width:he,height:a,data:S,glyphs:h}}function ut(e,l){let b=`${Y}${se}${Mt}`,r={uAtlas:5},f=new Set,h=null,x=null;function F(){h={world:ne(e,b,`${Y}${se}${Rt}`,r),overlay:ne(e,b,`${Y}${se}${_t}`,r)},e.pixelStorei(e.UNPACK_ALIGNMENT,1),x=we(e,{width:l.width,height:l.height,internalFormat:e.R8,format:e.RED,type:e.UNSIGNED_BYTE,data:l.data}),e.pixelStorei(e.UNPACK_ALIGNMENT,4),f.forEach(m=>m())}function o(m){let a=new Float32Array(m*Fe),s=Fe*4,d=new Int8Array(24),S=null,w=null,n=0,y=-1;function O(){S=ze(e,e.ARRAY_BUFFER,a.byteLength,e.DYNAMIC_DRAW),w=$e(e,[3,4,5,6].map((u,p)=>({buffer:S,location:u,size:4,stride:s,offset:p*16,divisor:1}))),y=-1}O(),f.add(O);function c(u,p,E,I,v,g,$,W,j){let k=l.glyphs.get(u)||l.glyphs.get("?");if(!k.blank&&n<m){let L=n*Fe;a[L]=p,a[L+1]=E,a[L+2]=I,a[L+3]=v,a[L+4]=g+k.x0,a[L+5]=$+k.y0,a[L+6]=g+k.x1,a[L+7]=$+k.y1,a[L+8]=k.u0,a[L+9]=k.v0,a[L+10]=k.u1,a[L+11]=k.v1,a[L+12]=W[0],a[L+13]=W[1],a[L+14]=W[2],a[L+15]=j,n+=1}return k.advance}function T(u){let p=0;for(let E=0;E<u.length;E++){let I=l.glyphs.get(u[E])||l.glyphs.get("?");p+=I.advance}return p}return{get count(){return n},clear(){n=0,y=-1},text(u,p,E,I,v,g,$=.5,W=-.36,j=1){let k=T(u),L=-k*$;for(let B=0;B<u.length;B++)L+=c(u[B],p,E,I,v,L,W,g,j);return k},number(u,p,E,I,v,g,$,W=.5,j=-.36,k=1){let L=10**p,B=Math.round(Math.abs(u)*L);Math.abs(Math.abs(u)*L-Math.floor(Math.abs(u)*L)-.5)<1e-9&&(B=Math.round(Number(Math.abs(u).toFixed(p))*L));let G=0;do d[G]=B%10,B=Math.floor(B/10),G+=1;while(B>0||G<=p);let Z=!1,J=p?l.glyphs.get(".").advance:0;for(let i=0;i<G;i++)Z=Z||d[i]!==0,J+=l.glyphs.get(at[d[i]]).advance;let ue=u<0&&Z;ue&&(J+=l.glyphs.get("\u2212").advance);let Q=-J*W;ue&&(Q+=c("\u2212",E,I,v,g,Q,j,$,k));for(let i=G-1;i>=0;i--)Q+=c(at[d[i]],E,I,v,g,Q,j,$,k),i===p&&p&&(Q+=c(".",E,I,v,g,Q,j,$,k));return J},panel(u,p,E,I,v,g,$,W,j,k,L=!1){if(n<m){let B=n*Fe;a[B]=u,a[B+1]=p,a[B+2]=E,a[B+3]=1,a[B+4]=I,a[B+5]=v,a[B+6]=g,a[B+7]=$,a[B+8]=-1,a[B+9]=W,a[B+10]=L?1:0,a[B+11]=0,a[B+12]=j[0],a[B+13]=j[1],a[B+14]=j[2],a[B+15]=k,n+=1}},width:T,draw({world:u,right:p,up:E,screenWidth:I,screenHeight:v,halo:g,haloWidth:$=.12,pixels:W=!1}){if(!n)return;y!==n&&(e.bindBuffer(e.ARRAY_BUFFER,S),e.bufferSubData(e.ARRAY_BUFFER,0,a,0,n*Fe),y=n);let j=u?h.world:h.overlay,k=j.uniforms;e.useProgram(j.program),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,x),e.uniform1i(k.uMode,u?0:W?2:1),u?(e.uniform3f(k.uRight,p[0],p[1],p[2]),e.uniform3f(k.uUp,E[0],E[1],E[2])):e.uniform2f(k.uScreen,I,v),e.uniform4f(k.uHalo,g[0],g[1],g[2],g[3]),e.uniform1f(k.uHaloWidth,$),e.bindVertexArray(w),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,n)},touch(){y=-1},dispose(){f.delete(O),e.deleteBuffer(S),e.deleteVertexArray(w)}}}function H(){e.deleteTexture(x),Object.values(h).forEach(m=>e.deleteProgram(m.program))}return F(),{get programs(){return Object.values(h)},batch:o,restore:F,dispose:H}}var at="0123456789";var Ue={uShadowMap:6,uShadowDepth:7},Ee=4096,Ut=9.2,gt=24e5,Lt=`
layout(location = 0) in vec3 aPosition;
uniform float uSize;
out vec3 vWorld;

void main() {
  vWorld = vec3(uFootprint.x + aPosition.x * uSize, uFloor.x, uFootprint.y + aPosition.z * uSize);
  gl_Position = uViewProj * vec4(vWorld, 1.0);
}
`,It=`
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
`;function lt(e,l,b){let r=e.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!1});if(!r)return null;let f={floatTargets:!1,maxSamples:0,timer:!1},h=null;function x(){h=r.getExtension("EXT_disjoint_timer_query_webgl2"),f.floatTargets=!!r.getExtension("EXT_color_buffer_float"),f.maxSamples=r.getParameter(r.MAX_SAMPLES)||0,f.timer=!!h,r.getExtension("KHR_parallel_shader_compile")}x();let F=l.id,o=new Float32Array(216),H=new Float32Array(3),m=l.debug?{intervals:new Float32Array(Ee),cpu:new Float32Array(Ee),gpu:new Float32Array(Ee),draws:new Float32Array(Ee),count:0,gpuCount:0,drawCalls:0}:null,a=h?[r.createQuery(),r.createQuery(),r.createQuery(),r.createQuery()]:[],s=[],d={exposure:1,bloom:0,vignette:0,seed:0},S=[],w=null,n=null,y=null,O=null,c=null,T=!1,D=!1,u=!1,p=!1,E=!0,I=!0,v=0,g=Math.max(1,l.width),$=Math.max(1,l.height),W=l.ratio||1,j=1,k=0,L=1,B=1,G=null,Z=1e3/60,J=0,ue=0,Q=0,i=!1,P=0,U=0,A=null,C=null,M={id:null,x:0,y:0,t:0,origin:new Float32Array(3),direction:new Float32Array(3)},q=new Set,R={gl:r,caps:f,colors:l.colors,dark:l.dark,still:l.still,studio:null,camera:null,text:null,atlas:null,width:g,height:$,ratio:W,renderWidth:1,renderHeight:1,floor:{height:0,footprint:[0,0,1,1],contact:.35,reach:.25,pool:3,shadowReach:2},bounds:{center:[0,0,0],radius:1},lightCount:0,fog:0,program:me,mesh:(t,_)=>Le(r,t,_),send:t=>b({type:"scene",id:F,message:t}),redraw(){E=!0,l.schedule()},shadowsMoved(){I=!0},light:ae};function me({vertex:t,fragment:_,samplers:N={},shadow:z=!1}){let V={...N,...Ue},X={color:ne(r,`${Y}${se}${t}`,`${Y}${se}${Be}${Ae}${_}`,V),shadow:z?ne(r,`${Y}#define SHADOW
${se}${t}`,We,{}):null};return s.push(X.color),X.shadow&&s.push(X.shadow),X}function ae(t,_,N,z,V,X,re,oe){let ce=124+t*8;o[ce]=_,o[ce+1]=N,o[ce+2]=z,o[ce+3]=V,o[ce+4]=X,o[ce+5]=re,o[ce+6]=oe,o[ce+7]=0}function ee(){let t=ne(r,`${Y}${se}${Lt}`,`${Y}${se}${Be}${Ae}${It}`,Ue),_=r.createBuffer();return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,o.byteLength,r.DYNAMIC_DRAW),r.bindBufferBase(r.UNIFORM_BUFFER,0,_),s.push(t),{ubo:_,post:Ze(r,f),shadows:Je(r,1024),floor:{program:t,mesh:Le(r,He())}}}function le(){try{for(w.post.finish();s.length;)Se(r,s.shift());return!0}catch(t){return r.isContextLost()||(console.warn(t.message),b({type:"fail",id:F,reason:"shader"})),!1}}function fe(){let t=Math.min(1,j,Math.sqrt(gt/(g*$*W*W)));L=Math.max(1,Math.round(g*W*t)),B=Math.max(1,Math.round($*W*t)),R.renderWidth=L,R.renderHeight=B}function te(){return e.width=Math.max(1,Math.round(g*W)),e.height=Math.max(1,Math.round($*W)),R.width=g,R.height=$,R.ratio=W,y&&y.resize(g,$),fe(),w.post.resize(L,B)?!0:(b({type:"fail",id:F,reason:"targets"}),!1)}function pe(){G=Ne(R.colors,R.dark),R.studio=G;let t=Math.max(...G.backdrop);for(let _=0;_<3;_++)H[_]=G.backdrop[_]/(1+t);ie()}function ie(){w&&G&&(w.shadows.fit(G.light.direction,R.bounds.center,R.bounds.radius),I=!0)}function ye(t){let{light:_,env:N}=G,z=L,V=B,{floor:X}=R;o.set(y.view,0),o.set(y.projection,16),o.set(y.viewProj,32),o.set(w.shadows.viewProj,48),o[64]=y.eye[0],o[65]=y.eye[1],o[66]=y.eye[2],o[67]=t,o[68]=_.direction[0],o[69]=_.direction[1],o[70]=_.direction[2],o[71]=_.intensity,o[72]=_.color[0],o[73]=_.color[1],o[74]=_.color[2],o[75]=w.shadows.penumbra,o[76]=z,o[77]=V,o[78]=1/z,o[79]=1/V,o[80]=1/w.shadows.size,o[81]=.001,o[82]=w.shadows.ok?1:0,o[83]=_.shadow,o.set(N,84),o[156]=G.backdrop[0],o[157]=G.backdrop[1],o[158]=G.backdrop[2],o[159]=R.dark?1:0,o[160]=G.fog[0],o[161]=G.fog[1],o[162]=G.fog[2],o[163]=R.fog,o[164]=X.height,o[165]=X.pool,o[166]=G.pool,o[167]=R.lightCount,o[168]=X.footprint[0],o[169]=X.footprint[1],o[170]=X.footprint[2],o[171]=X.footprint[3],o[172]=X.contact,o[173]=X.reach,o[174]=X.shadowReach,o[175]=0,o[176]=G.exposure,o[177]=R.still?1:0,o[178]=w.shadows.texel*2.5,o[179]=0,o.set(G.sh,180),r.bindBuffer(r.UNIFORM_BUFFER,w.ubo),r.bufferSubData(r.UNIFORM_BUFFER,0,o)}function ft(){let{floor:t}=w;r.useProgram(t.program.program),r.uniform1f(t.program.uniforms.uSize,R.bounds.radius*40),Ge(r,t.mesh)}function dt(){return!h||P-U>=a.length?!1:(r.beginQuery(h.TIME_ELAPSED_EXT,a[P%a.length]),P+=1,!0)}function ht(){for(;U<P&&r.getQueryParameter(a[U%a.length],r.QUERY_RESULT_AVAILABLE);){let t=a[U%a.length],_=r.getParameter(h.GPU_DISJOINT_EXT),N=r.getQueryParameter(t,r.QUERY_RESULT)/1e6;U+=1,_||(J=J*.9+N/Z*.1,m&&(m.gpu[m.gpuCount%Ee]=N,m.gpuCount+=1))}}function mt(t){let _=h?J>.85:t,N=h?J<.45:!t;ue=_?ue+1:0,Q=N?Q+1:0;let z=j;ue>24&&j>.5?z=Math.max(.5,j*.85):Q>240&&j<1&&(z=Math.min(1,j/.85)),z!==j&&(j=z,ue=0,Q=0,fe(),w.post.resize(L,B))}function pt(t){let _=m?performance.now():0,N=v?Math.min(.1,(t-v)/1e3):1/60,z=v?t-v:0;z>4&&(Z=z<Z?z:Z+(Math.min(z,34)-Z)*.002),v=t;let V=y.update(N);A&&n.hover&&(y.ray(A.x,A.y,A.origin,A.direction),n.hover(A.origin,A.direction));let X=n.update?n.update(N,t/1e3):!1;if(s.length&&!le())return;h&&ht();let re=dt();if(ye(t/1e3),I&&w.shadows.ok&&n.draw&&(w.shadows.begin(),r.enable(r.CULL_FACE),r.cullFace(r.BACK),n.draw("shadow"),r.disable(r.POLYGON_OFFSET_FILL),I=!1),w.shadows.bind(Ue.uShadowMap,Ue.uShadowDepth),w.post.begin(H),r.enable(r.DEPTH_TEST),r.depthFunc(r.LEQUAL),r.enable(r.CULL_FACE),r.cullFace(r.BACK),r.disable(r.BLEND),ft(),n.draw("color"),r.disable(r.BLEND),r.depthMask(!0),d.exposure=G.exposure,d.bloom=R.dark?.085:.035,d.vignette=R.dark?.32:.04,d.seed=t%997/997*61,w.post.end(e.width,e.height,d),n.overlay&&(r.enable(r.BLEND),r.blendFunc(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA),n.overlay(e.width,e.height),r.disable(r.BLEND)),re&&r.endQuery(h.TIME_ELAPSED_EXT),mt(i&&z>Z*1.6),E=V||X,i=E,m){let oe=m.count%Ee;m.intervals[oe]=z,m.cpu[oe]=performance.now()-_,m.draws[oe]=m.drawCalls,m.drawCalls=0,m.count+=1}u||(u=!0,b({type:"ready",id:F}))}if(m){let{drawArrays:t,drawElements:_,drawArraysInstanced:N,drawElementsInstanced:z}=r;r.drawArrays=(V,X,re)=>{m.drawCalls+=1,t.call(r,V,X,re)},r.drawElements=(V,X,re,oe)=>{m.drawCalls+=1,_.call(r,V,X,re,oe)},r.drawArraysInstanced=(V,X,re,oe)=>{m.drawCalls+=1,N.call(r,V,X,re,oe)},r.drawElementsInstanced=(V,X,re,oe,ce)=>{m.drawCalls+=1,z.call(r,V,X,re,oe,ce)}}function ge(t,_){return t.length?t[Math.min(t.length-1,Math.floor(_*t.length))]:0}function be(t,_){let N=Array.from(t.subarray(0,Math.min(_,Ee))).filter(z=>z>0).sort((z,V)=>z-V);return{frames:N.length,median:ge(N,.5),p95:ge(N,.95),p99:ge(N,.99),max:N.length?N[N.length-1]:0,over16:N.filter(z=>z>17.5).length,over33:N.filter(z=>z>34).length}}function wt(){let t=r.getExtension("WEBGL_debug_renderer_info");return{id:F,renderer:t?r.getParameter(t.UNMASKED_RENDERER_WEBGL):r.getParameter(r.RENDERER),canvas:[e.width,e.height],render:[L,B],scale:j,interval:be(m.intervals,m.count),cpu:be(m.cpu,m.count),gpu:be(m.gpu,m.gpuCount),draws:be(m.draws,m.count).median,caps:f,state:{started:D,visible:p,dirty:E,lost:T,ready:u}}}return e.addEventListener("webglcontextlost",t=>{t.preventDefault(),T=!0,s.length=0}),e.addEventListener("webglcontextrestored",()=>{T=!1,x();for(let t=0;t<a.length;t++)a[t]=r.createQuery();P=0,U=0,w=ee(),O&&(O.restore(),s.push(...O.programs)),n&&n.gpu(),le()&&te()&&(ie(),R.redraw())}),w=ee(),{start(t,_,N){T||(c=_,O=ut(r,c),s.push(...O.programs),y=Qe(typeof t.camera=="function"?t.camera(g):t.camera),y.setStill(R.still),Object.assign(R,{camera:y,text:O,atlas:c}),pe(),n=t.default(R,N),n.gpu(),S.splice(0).forEach(z=>n.message(z)),!(!le()||!te())&&(ie(),D=!0,R.redraw()))},wants(){return D&&!T&&p&&E&&g>0},due(t){return t-k>=Ut},frame(t){T||(k=t,pt(t))},receive(t){switch(t.type){case"resize":g=Math.max(1,t.width),$=Math.max(1,t.height),W=t.ratio||1,D&&te()&&(n.resize&&n.resize(g,$),R.redraw());break;case"visible":p=t.visible,v=0,p&&R.redraw();break;case"theme":R.colors=t.colors,R.dark=t.dark,D&&(pe(),n.theme(),R.redraw());break;case"motion":R.still=t.still,D&&(y.setStill(t.still),n.motion&&n.motion(),R.redraw());break;case"input":D&&vt(t);break;case"scene":n?(n.message(t.message),R.redraw()):S.push(t.message);break;case"debug":if(t.action==="report"&&m)b({type:"debug",id:F,report:wt()});else if(t.action==="reset"&&m)m.count=0,m.gpuCount=0;else if(t.action==="lose"){let _=r.getExtension("WEBGL_lose_context");_&&(_.loseContext(),setTimeout(()=>_.restoreContext(),t.after||500))}break;default:}},dispose(){n&&n.dispose&&n.dispose();let t=r.getExtension("WEBGL_lose_context");t&&t.loseContext()}};function yt(t){return t.kind==="down"?M.id!==null?(n.release(!0),y.input({kind:"down",pointerId:M.id,x:M.x,y:M.y,t:M.t}),q.add(M.id),M.id=null,!1):q.size||(y.ray(t.x,t.y,M.origin,M.direction),!n.press(M.origin,M.direction,t.pointer))?!1:(M.id=t.pointerId,M.x=t.x,M.y=t.y,M.t=t.t,!0):M.id===null||t.pointerId!==M.id?!1:(t.kind==="move"?(M.x=t.x,M.y=t.y,M.t=t.t,y.ray(t.x,t.y,M.origin,M.direction),n.drag(M.origin,M.direction)):(t.kind==="up"||t.kind==="cancel")&&(M.id=null,n.release(t.kind==="cancel")),!0)}function vt(t){if(n.press){if(yt(t)){R.redraw();return}t.kind==="down"?q.add(t.pointerId):(t.kind==="up"||t.kind==="cancel")&&q.delete(t.pointerId)}if(t.kind==="down"?C={x:t.x,y:t.y,t:t.t,moved:!1}:t.kind==="move"&&C&&(C.moved=C.moved||Math.hypot(t.x-C.x,t.y-C.y)>6),t.kind==="move"&&!t.buttons&&t.pointer!=="touch"?(A=A||{x:0,y:0,origin:new Float32Array(3),direction:new Float32Array(3)},A.x=t.x,A.y=t.y):t.kind==="leave"&&(A=null,n.hover&&n.hover(null,null)),t.kind==="up"&&C&&!C.moved&&t.t-C.t<500&&n.tap){let _=new Float32Array(3),N=new Float32Array(3);y.ray(t.x,t.y,_,N),n.tap(_,N)}(t.kind==="up"||t.kind==="cancel")&&(C=null),y.input(t.kind==="cancel"?{...t,kind:"up"}:t),R.redraw()}}var Bt={qlearning:()=>import("./chunks/qlearning-Z4AHJHON.js"),boids:()=>import("./chunks/boids-LA3BYAOM.js"),mlp:()=>import("./chunks/mlp-6NHPPMA5.js"),search:()=>import("./chunks/search-RY4PVUZQ.js"),specgaming:()=>import("./chunks/specgaming-DWKSQWX5.js"),logreg:()=>import("./chunks/logreg-WTETAWLT.js"),collapse:()=>import("./chunks/collapse-E2ST3HEL.js"),drift:()=>import("./chunks/drift-4WSJLIO6.js"),river:()=>import("./chunks/river-OQ6QCBSQ.js")};function Dt(e){let l=new Map,b=[],r=null,f=0,h=typeof requestAnimationFrame=="function"?a=>requestAnimationFrame(a):a=>setTimeout(()=>a(performance.now()),1e3/60);function x(){if(!f){for(let a=0;a<b.length;a++)if(b[a].wants()){f=h(F);return}}}function F(a){f=0;for(let s=0;s<b.length;s++){let d=b[s];if(d.wants()&&d.due(a))try{d.frame(a)}catch(S){H(d.id,"error",S)}}x()}function o(a){let s=l.get(a);return s&&(l.delete(a),b.splice(b.indexOf(s),1)),s}function H(a,s,d){let S=o(a);if(d&&console.warn(`3D figure: ${d.message}`),S)try{S.dispose()}catch{}e({type:"fail",id:a,reason:s})}async function m(a){let{id:s}=a,d=null;try{d=lt(a.canvas,{...a,schedule:x},e)}catch{d=null}if(!d){e({type:"fail",id:s,reason:"context"});return}d.id=s,l.set(s,d),b.push(d),r=r||st(a.font);try{let[S,w]=await Promise.all([Bt[a.scene](),r]);l.get(s)===d&&(d.start(S,w,a.init),x())}catch(S){H(s,"error",S)}}return function(s){if(s.type==="create"){m(s);return}if(s.type==="dispose"){let S=o(s.id);S&&S.dispose();return}let d=l.get(s.id);if(d){try{d.receive(s)}catch(S){H(s.id,"error",S)}x()}}}if(typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope){let e=Dt(l=>self.postMessage(l));self.onmessage=l=>e(l.data)}export{Dt as createRuntime};
