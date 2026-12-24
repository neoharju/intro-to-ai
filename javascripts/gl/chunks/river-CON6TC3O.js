import{a as ma,b as Z0,c as ao,d as kt,e as yt,f as pa,g as so}from"./chunk-D2PGXUZC.js";import{a as ct,b as ua,c as da,f as no}from"./chunk-QT3SOE25.js";import{a as Mo}from"./chunk-MQ6QIYLF.js";import{B as ha,i as Bt,j as se,n as Ft,o as _t,p as Mt,q as fa,r as nt,s as rt,t as ht,v as Kt,w as Qe,x as wo}from"./chunk-NKX5VZJ7.js";var va="models/cabbage-8014aeaf.bin";var xa="models/farmer-bf281d20.bin";var ga="models/goat-e5b5f330.bin";var wa="models/wolf-fe5b26d2.bin";var R0=["f","w","g","c"],Ma={f:"farmer",w:"wolf",g:"goat",c:"cabbage"},Ze={f:8,w:4,g:2,c:1};var tn=15,Y0=(t,e)=>t&Ze[e]?1:0;function on(t){let e=Y0(t,"f");return[["w","g"],["g","c"]].filter(([n,o])=>Y0(t,n)!==e&&Y0(t,o)!==e)}function ya(t){return on(t).map(([e,n])=>`the ${Ma[e]} eats the ${Ma[n]}`).join(" and ")||null}function ba(t){if(ya(t))return[];let e=Y0(t,"f");return[null,"w","g","c"].filter(n=>n===null||Y0(t,n)===e).map(n=>{let o=t^Ze.f^(n?Ze[n]:0);return{cargo:n,next:o,problem:ya(o)}})}var ce=2*Math.PI,ie=t=>Math.min(1,Math.max(0,t)),Fa=t=>t*t*(3-2*t),k0=(t,e,n)=>Fa(ie((n-t)/(e-t))),ro=(t,e,n,o)=>o<e?k0(t,e,o):1-k0(e,n,o),Ea=t=>t-ce*Math.round(t/ce),Jt=7,Oo=.72,re=3,gr={w:.6,g:.5},wr={w:.54,g:.45},Mr=[[1.83,1.05],[1.68,.79],[1.665,.56],[1.785,.425]],yr=[[1.77,-.03],[1.68,.38],[1.69,.77]],br=[[1.86,-.2],[1.915,.005]],en=.55,Aa=.09,Er=.16;function Ar(t){let e=[],n=r=>t[Math.min(t.length-1,Math.max(0,r))];for(let r=0;r<t.length-1;r++){let[f,a,l,h]=[n(r-1),n(r),n(r+1),n(r+2)];for(let u=0;u<16;u++){let m=u/16;e.push([0,1].map(x=>.5*(2*a[x]+(l[x]-f[x])*m+(2*f[x]-5*a[x]+4*l[x]-h[x])*m*m+(3*a[x]-f[x]-3*l[x]+h[x])*m*m*m)))}}e.push(n(t.length-1));let o=[0];for(let r=1;r<e.length;r++)o.push(o[r-1]+Math.hypot(e[r][0]-e[r-1][0],e[r][1]-e[r-1][1]));let s=r=>{let f=1;for(;f<o.length-1&&o[f]<r;)f+=1;let a=ie((r-o[f-1])/Math.max(1e-6,o[f]-o[f-1]));return[0,1].map(l=>e[f-1][l]+(e[f][l]-e[f-1][l])*a)},i=o[o.length-1];return[i,r=>{let[f,a]=s(r),[l,h]=s(Math.max(0,r-.04)),[u,m]=s(Math.min(i,r+.04));return[f,a,Math.atan2(u-l,m-h)]}]}function nn(t,[e,n],o,s,i,r){let[f,a]=Ar([[e,n],...s]),l=r+1.25*f/gr[t],h=a(f),u=Math.atan2(i[0]-h[0],i[1]-h[1]);return{end:l,yaw:u,at:[h[0],h[1]],walk(m,x){let M=ie((m-r)/(l-r)),A=f*(.75*M+.25*Fa(M)+.12*Math.sin(ce*M)*-.5),[I,D,L]=a(A),E=k0(r-.25,r+.45,m),y=k0(l-.45,l+.05,m),R=o+Ea(L-o)*E;x.x=I,x.z=D,x.yaw=R+Ea(u-R)*y,x.walk=Math.min(k0(r-.2,r+.15,m),1-k0(l-.2,l+.1,m)),x.phase=A/wr[t]*ce}}}function ka(t,e,n,o){let s=E=>E.map(([y,R])=>[t*y,R]),i=!!e.w,f=!!e.c?nn("g",e.g,n,s(Mr),e.c,.45):null,a=f?f.end+.4:0,l=f?Math.hypot(e.c[0]-f.at[0],e.c[1]-f.at[1]):0,h=f?[f.at[0]+Math.sin(f.yaw)*.14,f.at[1]+Math.cos(f.yaw)*.14]:[e.g[0]+Math.sin(n)*.17,e.g[1]+Math.cos(n)*.17],u=null,m=1/0;if(i){let E=s(f?br:yr),y=nn("w",e.w,n,E,h,0);u=nn("w",e.w,n,E,h,Math.max(.55,a+re*Oo-y.end-.2)),m=u.end+.12}let x=f?{yaw:f.yaw,at:f.at}:{yaw:n,at:e.g},M=m+.3,A=M+.72,I=i&&(u.at[0]-x.at[0])*Math.cos(x.yaw)-(u.at[1]-x.at[1])*Math.sin(x.yaw)>0?1:-1,D=a+(i?re:Jt)*Oo,L={w(E,y){u.walk(E,y);let R=ro(m-.16,m+.12,m+.85,E);y.prowl=k0(u.end-2.2,u.end-1.2,E)*(1-k0(m+.5,m+1.2,E)),y.lunge=R,y.jaws=ro(m-.22,m-.02,m+.1,E)*.6-k0(m,m+.1,E)*(1-k0(m+.5,m+.8,E))*.12,y.shake=k0(m+.1,m+.2,E)*(1-k0(m+.45,m+.6,E)),y.sniff=ro(A+.35,A+.9,A+2.4,E),y.x+=Math.sin(y.yaw)*(.09*R-.05*k0(m+.5,m+1.1,E)),y.z+=Math.cos(y.yaw)*(.09*R-.05*k0(m+.5,m+1.1,E)),y.notice=k0(0,.4,E)*(1-k0(u.end-2.4,u.end-1.6,E))},g(E,y){if(f){f.walk(E,y);let B=Math.min((i?re:Jt)-1e-6,Math.max(0,(E-a)/Oo)),w=B%1,C=E>a&&E<D?1:0,[k,O]=[o[Math.max(0,Math.floor(B)-1)],o[Math.floor(B)]],N=k0(0,.18,w),z=1-C*N*(1-k0(.3,.5,w));y.graze=k0(f.end-.15,a,E)*(1-k0(D,D+.6,E)),y.low=(B/Jt)**.8,y.aim=-(k[0]+(O[0]-k[0])*N),y.reach=l-(k[2]+(O[2]-k[2])*N)-.022*z,y.height=k[1]+(O[1]-k[1])*N+.02*z,y.gape=C*ro(0,.17,.3,w),y.tug=C*ro(.26,.42,.66,w),y.chew=Math.max(C*k0(.5,.62,w),k0(D,D+.4,E))*(1-k0(m-.1,m,E)),y.x+=Math.sin(y.yaw)*.035*y.low*y.graze,y.z+=Math.cos(y.yaw)*.035*y.low*y.graze}if(!i)return;let R=ie((E-M)/(A-M)),P=Math.max(0,E-A),U=E>A?.09*Math.exp(-7*P)*Math.abs(Math.sin(14*P)):0,J=Math.min(1.53,Math.PI/2*R**2.3)-U;y.startle=ro(m-.55,m-.2,M+.3,E),y.away=I,y.graze*=1-k0(m-.5,m-.15,E),y.buckle=ro(m,m+.25,A,E),y.fall=I*Math.max(0,J),y.slump=k0(A-.1,A+.45,E);let F=Aa*(1-Math.cos(J))+en*Math.sin(J)*(1-.12*R);y.aside=-I*F,y.sunk=Math.max(en*Math.cos(J)+Aa*Math.sin(J),Er)-en},c(){}};return{end:i?A+2.6:D+.8,told:i?A+.25:a+2.2*Oo,pose:(E,y,R)=>L[E](y,R),eaten(E){if(!f||E<=a)return 0;let y=Math.min(i?re:Jt,(E-a)/Oo),R=Math.floor(y);return R+(y>R?k0(.2,.32,y-R):0)},from:f?Math.atan2(f.at[0]-e.c[0],f.at[1]-e.c[1]):0}}var an=(t,e)=>e.map(n=>Math.max(t,((t*(2.0404*n-.3324)-4.7951*n+.6417)*t+2.7552*n+.6903)*t));function le(t,e,n){let o=Math.imul(t,374761393)+Math.imul(e,668265263)+Math.imul(n,1274126177);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296}function y0(t,e,n){let o=Math.floor(t),s=Math.floor(e),i=Math.floor(n),r=t-o,f=e-s,a=n-i,l=r*r*(3-2*r),h=f*f*(3-2*f),u=a*a*(3-2*a),m=(M,A,I)=>M+(A-M)*I,x=M=>m(m(le(o,s,M),le(o+1,s,M),l),m(le(o,s+1,M),le(o+1,s+1,M),l),h);return m(x(i),x(i+1),u)*2-1}function sn(t){let e=t.reduce((r,f)=>r+f.positions.length/3,0),n=new(e>65535?Uint32Array:Uint16Array)(t.reduce((r,f)=>r+f.indices.length,0)),o=(r,f,a)=>{if(!t.some(u=>u[r]))return null;let l=new Float32Array(e*f).fill(a),h=0;return t.forEach(u=>{u[r]&&l.set(u[r],h*f),h+=u.positions.length/3}),l},s=0,i=0;return t.forEach(r=>{for(let f=0;f<r.indices.length;f++)n[i+f]=r.indices[f]+s;s+=r.positions.length/3,i+=r.indices.length}),{positions:o("positions",3,0),normals:o("normals",3,0),indices:n,extra:o("extra",t[0].extra.length/(t[0].positions.length/3),0),skin:o("skin",4,1),flow:o("flow",3,0),open:o("open",1,1),dense:o("dense",1,0)}}var cn=.4,Uo=.02,X0=1024,Fr=[[-.01,1,1.5,.14,.0034],[-.002,.6,1.2,.19,.0046],[.008,.32,.98,.23,.0056],[.034,.18,.8,.255,.0056],[.084,.26,.7,.225,.0048],[.142,.36,.64,.17,.0039],[.2,.42,.6,.115,.0031],[.252,.44,.56,.07,.0024]],za=.0025,rn=160;function kr(t){let e=Mo(t),n=[],o=.004,s=new Uint16Array(rn*rn),i=[[],[],[],[]],r=0;function f([u,m,x,M,A,I,D,L]){let E=Math.max(3,Math.round(A/o)),y=[99,13,6.5,99][D],R=++r,P=D?B=>1-.97*B:B=>(.55+.45*Math.exp(-B*6))*(1-.72*B),U=y*(.7+.6*e()),J=e()<.5?1:-1,F=x;for(let B=0;B<E;B++){let w=B/E;F+=(I(w)-F)*.14+e.normal()*(D?.04:.006);let C=u+Math.sin(F)*o,k=m+Math.cos(F)*o,O=M*P(w),N=Math.floor((k+Uo)/za)*rn+Math.floor((C+cn/2)/za),z=s[N];if(n.push(u,m,C,k,O,M*P((B+1)/E)),D>1&&z&&z!==R&&(z!==L||B>5))return;if(s[N]=s[N]||R,u=C,m=k,D&&D<3&&B>U){let Y=J*(.75+.35*e()),H=F;i[D+1].push([u,m,F+Y,O*(D===1?.46:.6),(D===1?.13:.06)*(.6+.8*e())*(1-.4*w),v0=>H+Y*(1-.35*v0),D+1,R]),F-=J*.13,J=-J,U=B+y*(.7+.6*e())}}}f([0,-Uo,0,.0125,.37,u=>.05*Math.sin(u*5),0,0]);let a=n.slice(),l=u=>a[Math.min(a.length-6,6*Math.max(0,Math.round((u+Uo)/o)))];[1,-1].forEach(u=>{Fr.forEach(([m,x,M,A,I])=>{let D=m+(u<0?.015:0)+.006*e(),L=.92+.16*e();i[1].push([l(D)+u*.002,D,u*x,I,A*(.92+.16*e()),E=>u*(x+(M*L-x)*E),1,1])})});let h=0;return i.forEach((u,m)=>{h=m===3?n.length/6:h;for(let x=0;x<u.length;x++)f(u[x])}),{strokes:new Float32Array(n),coarse:h}}var ln=`
const float PIECE = ${cn.toFixed(3)};
const float BELOW = ${Uo.toFixed(3)};
`,zr=`${ct}
in vec2 vUv;
layout(location = 0) out vec4 outColor;
uniform float uHead;
${ln}
vec2 hash22(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.xx + q.yz) * q.zy);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash22(i).x, hash22(i + vec2(1.0, 0.0)).x, u.x), mix(hash22(i + vec2(0.0, 1.0)).x, hash22(i + 1.0).x, u.x), u.y) * 2.0 - 1.0;
}

// How far a point is from the border of its cell, in a mosaic of irregular cells (Quilez's second pass finds the
// distance to the borders themselves).
float border(vec2 p) {
  vec2 n = floor(p);
  vec2 f = fract(p);
  vec2 mg = vec2(0.0);
  vec2 mr = vec2(0.0);
  float md = 8.0;

  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 r = g + hash22(n + g) - f;
      float d = dot(r, r);

      if (d < md) {
        md = d;
        mr = r;
        mg = g;
      }
    }
  }

  md = 8.0;

  for (int j = -2; j <= 2; j++) {
    for (int i = -2; i <= 2; i++) {
      vec2 g = mg + vec2(float(i), float(j));
      vec2 r = g + hash22(n + g) - f;

      if (dot(mr - r, mr - r) > 1e-5) {
        md = min(md, dot(0.5 * (mr + r), normalize(r - mr)));
      }
    }
  }

  return md;
}

void main() {
  vec2 p = vec2((vUv.x - 0.5) * PIECE, vUv.y * PIECE - BELOW);
  // Folds that fan out from the stalk: long along the veins, short across them.
  float r = length(p + vec2(0.0, 0.07));
  float a = atan(p.x, p.y + 0.07);
  float bend = noise(p * 11.0) * 0.12;
  float broad = noise(vec2(a * 8.0 + bend * 6.0, r * 10.0));
  float narrow = noise(vec2(a * 19.0 + bend * 9.0 + 5.0, r * 15.0));
  float creases = noise(vec2(a * 40.0 + bend * 24.0 + 9.0, r * 24.0));
  float wrinkles = 1.0 - 2.0 * abs(noise(vec2(a * 62.0 + bend * 40.0 + 2.0, r * 38.0)));
  // The net, its cells of a centimetre and a half and, fainter, of a third of that; the leaf bulges between.
  vec2 q = p + 0.004 * vec2(noise(p * 60.0), noise(p * 60.0 + 7.0));
  float d = border(q / 0.0155) * 15.5;
  float e = border(q / 0.0056 + 3.0) * 5.6;
  float net = exp(-d * d / mix(0.42, 0.16, uHead));
  float fine = exp(-e * e / 0.05);
  float quilt = 1.0 - exp(-d / 2.2);
  float grain = noise(p * 420.0) * 0.5 + noise(p * 900.0) * 0.5;
  float open = smoothstep(0.02, 0.12, r);
  float leaf = uHead > 0.5
    ? (1.9 * broad + 1.7 * narrow + (0.95 * creases + 0.36 * wrinkles) * smoothstep(-0.45, 0.35, noise(p * 15.0 + 3.0))) * open + 0.1 * quilt
      + 0.03 * grain + 0.9 * noise(p * 21.0)
    : (1.1 * broad + 0.6 * narrow) * open + 0.8 * quilt + 0.16 * (1.0 - fine) + 0.05 * grain + 1.1 * noise(p * 24.0);

  net *= mix(1.0, 0.3, uHead);
  fine *= mix(1.0, 0.15, uHead);
  outColor = vec4(0.5 + leaf / 12.0, (0.32 * net + 0.08 * fine) / 12.0, mix(0.86, 0.72, uHead) * net + 0.3 * fine * (1.0 - net), 1.0);
}
`,Tr=`${ct}
layout(location = 0) in vec4 aEnds;
layout(location = 1) in vec2 aWidths;
out vec2 vPoint;
flat out vec4 vEnds;
flat out vec2 vWidths;
${ln}
void main() {
  vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2.0 - 1.0;
  vec2 along = normalize(aEnds.zw - aEnds.xy);
  float reach = max(aWidths.x, aWidths.y) * 2.6 + 0.0004;
  vec2 p = mix(aEnds.xy, aEnds.zw, corner.x * 0.5 + 0.5) + along * corner.x * reach + vec2(-along.y, along.x) * corner.y * reach;

  vPoint = p;
  vEnds = aEnds;
  vWidths = aWidths;
  gl_Position = vec4(p.x / PIECE * 2.0, (p.y + BELOW) / PIECE * 2.0 - 1.0, 0.0, 1.0);
}
`,Cr=`${ct}
in vec2 vPoint;
flat in vec4 vEnds;
flat in vec2 vWidths;
layout(location = 0) out vec4 outColor;

void main() {
  vec2 axis = vEnds.zw - vEnds.xy;
  float t = clamp(dot(vPoint - vEnds.xy, axis) / dot(axis, axis), 0.0, 1.0);
  float radius = 0.5 * mix(vWidths.x, vWidths.y, t);
  float d = length(vPoint - vEnds.xy - axis * t) / radius;
  // A round ridge, standing on a broad low one.
  float ridge = exp(-d * d * 1.1) * 0.8 + exp(-d * d * 0.12) * 0.34;

  outColor = vec4(0.0, min(1.0, ridge * radius * 1000.0 * 0.62 / 12.0), smoothstep(1.35, 0.7, d) * smoothstep(0.0, 0.0005, radius) * 0.96, 1.0);
}
`,Ir=`${ct}
in vec2 vUv;
layout(location = 0) out vec4 outColor;
uniform sampler2D uHeights;
${ln}
float height(vec2 uv) {
  vec3 h = textureLod(uHeights, uv, 0.0).rgb;
  return (mix((h.r - 0.5), 0.0, 0.6 * h.b) + h.g) * 12.0;
}

void main() {
  vec2 e = 1.0 / vec2(${2*X0}.0, ${X0}.0);
  float texel = PIECE * 1000.0 / ${X0}.0;
  vec2 slope = vec2(height(vUv + vec2(e.x, 0.0)) - height(vUv - vec2(e.x, 0.0)), height(vUv + vec2(0.0, e.y)) - height(vUv - vec2(0.0, e.y))) / (2.0 * texel);
  vec3 h = textureLod(uHeights, vUv, 0.0).rgb;

  outColor = vec4(clamp(slope * 0.5 + 0.5, 0.0, 1.0), h.b, h.r);
}
`;function Ta(t,e=3){let{gl:n,caps:o}=t,{strokes:s,coarse:i}=kr(e),r=ht(n,o.floatTargets?{width:2*X0,height:X0,internalFormat:n.RGBA16F,format:n.RGBA,type:n.HALF_FLOAT,filter:n.NEAREST}:{width:2*X0,height:X0,internalFormat:n.RGBA8,format:n.RGBA,type:n.UNSIGNED_BYTE,filter:n.NEAREST}),f=ht(n,{width:2*X0,height:X0,internalFormat:n.RGBA8,format:n.RGBA,type:n.UNSIGNED_BYTE,filter:n.LINEAR_MIPMAP_LINEAR}),a=[Kt(n,r),Kt(n,f)],l=Mt(n,n.ARRAY_BUFFER,s),h=fa(n,[{buffer:l,location:0,size:4,stride:24,offset:0,divisor:1},{buffer:l,location:1,size:2,stride:24,offset:16,divisor:1}]),u=n.createVertexArray(),m=[Ft(n,no,zr),Ft(n,Tr,Cr),Ft(n,no,Ir,{uHeights:15})].map(M=>_t(n,M)),x=n.getExtension("EXT_texture_filter_anisotropic");return n.disable(n.DEPTH_TEST),n.disable(n.CULL_FACE),n.disable(n.BLEND),n.bindFramebuffer(n.FRAMEBUFFER,a[0]),[1,0].forEach((M,A)=>{n.viewport(A*X0,0,X0,X0),n.useProgram(m[0].program),n.uniform1f(m[0].uniforms.uHead,M),n.bindVertexArray(u),n.drawArrays(n.TRIANGLES,0,3)}),n.enable(n.BLEND),n.blendEquation(n.MAX),n.useProgram(m[1].program),n.bindVertexArray(h),[i,s.length/6].forEach((M,A)=>{n.viewport(A*X0,0,X0,X0),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,M)}),n.blendEquation(n.FUNC_ADD),n.disable(n.BLEND),n.viewport(0,0,2*X0,X0),n.bindFramebuffer(n.FRAMEBUFFER,a[1]),n.useProgram(m[2].program),n.activeTexture(n.TEXTURE15),n.bindTexture(n.TEXTURE_2D,r),n.bindVertexArray(u),n.drawArrays(n.TRIANGLES,0,3),n.bindTexture(n.TEXTURE_2D,f),n.generateMipmap(n.TEXTURE_2D),x&&n.texParameterf(n.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),n.bindTexture(n.TEXTURE_2D,null),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindVertexArray(null),a.forEach(M=>n.deleteFramebuffer(M)),m.forEach(M=>n.deleteProgram(M.program)),n.deleteVertexArray(h),n.deleteVertexArray(u),n.deleteBuffer(l),n.deleteTexture(r),n.enable(n.DEPTH_TEST),n.enable(n.CULL_FACE),f}var Dr=[0,.131,0],Lr=.117,Br=1.07,fe=.2,Ca=[[.02,.245,.085,.066],[-.07,.19,.095,.062],[.075,.175,.09,.066],[0,.16,.085,.074],[-.05,.255,0,.092],[.075,.235,-.02,.098],[-.01,.215,-.075,.118]];var Sr=`
uniform sampler2D uLeaf;

const vec4 BITE[${Jt}] = vec4[](${Ca.map(t=>`vec4(${t.map(e=>e.toFixed(4)).join(", ")})`).join(", ")});
const vec3 HEAD = vec3(${Dr.map(t=>t.toFixed(4)).join(", ")});

float torn(vec3 d) {
  return 0.075 * (sin(d.x * 7.0 + 1.3) * sin(d.y * 6.0 + 0.4) + 0.6 * sin(d.z * 11.0 + d.y * 9.0));
}

// How far a point is outside the bites taken so far (negative within one), but for bite 'but'; the bites cut a leaf that
// stands off the head as if they were larger.
float bitten(vec3 p, float grown, int but) {
  float taken = uColor[15].r;
  float d = 1.0;

  for (int k = 0; k < ${Jt}; k++) {
    if (float(k) >= taken) {
      break;
    }

    if (k != but) {
      vec3 from = p - BITE[k].xyz;
      float l = length(from);

      d = min(d, l - (BITE[k].w * grown) * (1.0 + torn(from / max(l, 1e-4))) * min(1.0, taken - float(k)));
    }
  }

  return d;
}

float through;

void dress(inout vec3 n, inout vec4 colour, inout vec4 surface, inout vec2 detailed, inout float relief, inout float ao) {
  float taken = uColor[15].r;

  through = 0.0;

  if (vMaterial == 2) {
    // What a bite lays bare: only where there is a head to bite, and no other bite.
    vec3 q = (vLocal - HEAD) / vec3(1.0, ${Br.toFixed(3)}, 1.0);
    float r = length(q);

    if (vSkin.x >= taken || r > ${(Lr-.006).toFixed(4)} || bitten(vLocal, 1.0, int(vSkin.x + 0.5)) < 0.0) {
      discard;
    }

    // Layer on layer of leaves, pale green outside and cream within, wavy, with a gap here and there, round the stalk,
    // which is white and sends out a rib into the leaves.
    vec3 up = vec3(0.0, ${Math.cos(fe).toFixed(4)}, ${(-Math.sin(fe)).toFixed(4)});
    float high = dot(vLocal - HEAD, up) + HEAD.y;
    float stalk = length(vLocal - HEAD - up * (high - HEAD.y)) - mix(0.021, 0.004, smoothstep(0.02, 0.17, high));
    float wave = noise3(vLocal * 42.0) * 0.011 + noise3(vLocal * 95.0) * 0.004;
    float layers = (r + wave) / 0.0068;
    float leaf = abs(fract(layers) - 0.5) * 2.0;
    float wide = fwidth(layers);
    float gap = smoothstep(0.72, 0.95, leaf) * (1.0 - smoothstep(0.35, 0.8, wide)) * step(0.0, stalk);
    float skinned = smoothstep(0.35, 0.72, leaf) * (1.0 - smoothstep(0.35, 0.8, wide));
    vec3 flesh = mix(vec3(0.86, 0.9, 0.56), vec3(0.62, 0.78, 0.26), smoothstep(0.045, 0.115, r));

    flesh = mix(flesh, flesh * vec3(0.62, 0.82, 0.36), skinned);
    colour.rgb = mix(flesh * mix(1.0, 0.3, gap), vec3(0.92, 0.94, 0.7), smoothstep(0.0025, -0.001, stalk));
    colour.a = 0.42;
    detailed.x = (1.0 - gap) * step(0.0, stalk);
    relief = 0.0012 * (1.0 - smoothstep(0.35, 0.8, wide));
    ao = mix(0.55, 1.0, smoothstep(0.05, 0.115, r));
    return;
  }

  if (vMaterial == 3) {
    float cut = 1.0 - smoothstep(0.012, 0.016, dot(vLocal - HEAD, vec3(0.0, ${Math.cos(fe).toFixed(4)}, ${(-Math.sin(fe)).toFixed(4)})) + HEAD.y);

    colour.rgb *= mix(vec3(1.0), vec3(0.5, 0.36, 0.2), cut);
    return;
  }

  vec3 p = vec3(uColor[15].g * vLocal.x - uColor[15].b * vLocal.z, vLocal.y, uColor[15].b * vLocal.x + uColor[15].g * vLocal.z);
  bool head = vMaterial == 0;
  float edge = taken > 0.0 ? bitten(p, head ? 1.0 : 1.32, -1) : 1.0;

  if (edge < 0.0) {
    discard;
  }

  // The leaf: its veins and its slopes in the texture, the outside raised where the inside is sunken.
  vec4 leaf = texture(uLeaf, vec2(clamp(vSkin.x, 0.004, 0.996) * 0.5 + (head ? 0.0 : 0.5), vSkin.y));
  vec2 slope = (leaf.xy - 0.5) * 2.0;
  bool inside = !gl_FrontFacing;
  vec3 dpdx = dFdx(vWorld);
  vec3 dpdy = dFdy(vWorld);
  vec3 r1 = cross(dpdy, n);
  vec3 r2 = cross(n, dpdx);
  float side = sign(dot(dpdx, r1));
  vec2 dx = dFdx(vSkin.xy);
  vec2 dy = dFdy(vSkin.xy);
  vec3 across = side * (dx.x * r1 + dy.x * r2);
  vec3 along = side * (dx.y * r1 + dy.y * r2);

  n = normalize(n - (inside ? -0.6 : head ? 1.25 : 1.1) * (slope.x * across / max(length(across), 1e-9) + slope.y * along / max(length(along), 1e-9)));

  float vein = leaf.z;
  float quilt = leaf.w - 0.5;
  // Every fold has a light and a dark side, however even the light on the leaf.
  float lit = clamp(1.0 + (inside ? -0.5 : 1.15) * dot(slope, vec2(0.5, -0.8)), 0.4, 1.8);
  float stalk = length(vec2((vSkin.x - 0.5) * 1.25, vSkin.y));
  float layer = fract(vSkin.w * 0.37);
  // Its own shade of green from leaf to leaf and from place to place.
  float mottled = noise3(vLocal * 45.0 + vSkin.w) * 0.4 + noise3(vLocal * 130.0) * 0.35 + noise3(vLocal * 330.0) * 0.25 - 0.5;
  float patches = noise3(vLocal * 17.0 + vSkin.w * 3.1);
  vec3 lamina;
  vec3 ribs;

  if (head) {
    lamina = mix(vec3(0.14, 0.36, 0.014), vec3(0.62, 1.12, 0.045), clamp(0.36 + (patches - 0.5) * 1.6 + quilt * 2.4 + 0.5 * smoothstep(0.85, 0.35, stalk), 0.0, 1.0));
    lamina = mix(lamina, vec3(0.95, 1.3, 0.16), smoothstep(0.34, 0.04, stalk));
    ribs = mix(vec3(0.78, 1.15, 0.12), vec3(1.1, 1.45, 0.3), smoothstep(0.7, 0.1, stalk));
    lamina *= exp(mottled * 0.9 + (layer - 0.5) * 0.12);
    vein *= mix(0.3, 1.0, smoothstep(0.6, 0.95, vein));
  } else if (inside) {
    lamina = mix(vec3(0.075, 0.225, 0.005), vec3(0.17, 0.43, 0.011), clamp(smoothstep(0.85, 0.3, stalk) * 0.6 + patches * 0.4 + quilt * 1.2, 0.0, 1.0));
    ribs = mix(vec3(0.58, 1.05, 0.06), vec3(0.85, 1.2, 0.18), smoothstep(0.6, 0.1, stalk));
    lamina *= exp(mottled * 1.2);
  } else {
    // (The outside of an old leaf: duller, its wax greyer.)
    lamina = mix(vec3(0.085, 0.16, 0.038), vec3(0.2, 0.34, 0.07), clamp(smoothstep(0.6, 0.1, stalk) + patches * 0.35 + quilt * 1.0, 0.0, 1.0));
    ribs = mix(vec3(0.32, 0.5, 0.14), vec3(0.7, 0.9, 0.28), smoothstep(0.6, 0.1, stalk));
    lamina *= exp(mottled * 1.0);
  }

  colour.rgb = mix(lamina * lit, ribs * mix(1.0, lit, 0.5), vein * 0.92);
  // Its cut edge is pale, and so is a torn one.
  colour.rgb = mix(colour.rgb, vec3(0.66, 0.84, 0.28), 0.8 * smoothstep(0.0016 + fwidth(vSkin.z), 0.0004, vSkin.z) * smoothstep(0.1, 0.3, vSkin.y));
  colour.rgb = mix(colour.rgb, vec3(0.78, 0.9, 0.42), smoothstep(0.0045, 0.0012, edge));
  colour.a = head ? 0.36 : inside ? 0.44 : 0.5;
  // Between the leaves it is dark, and what a leaf mirrors there is the next one, no sky.
  ao = inside ? vFlow.y : vFlow.x;
  colour.rgb *= head ? vec3(mix(0.45, 1.0, smoothstep(0.0, 0.55, ao))) : mix(vec3(0.2, 0.3, 0.16), vec3(1.0), smoothstep(0.08, 0.72, ao));
  mirrored = smoothstep(0.1, 1.0, ao) * (head ? 1.0 : inside ? 0.35 : 0.6);
  ao = max(ao, head ? 0.22 : 0.2);
  through = (head ? 0.0 : 0.85) * (1.0 - 0.45 * vein);
}

// Its wax mirrors the bright sky, broken up by its folds and veins; and the sun shines through a thin leaf that it
// reaches from behind, yellower than the light a leaf sends back.
vec3 finish(vec3 n, vec3 v, float shadow) {
  if (vMaterial > 1) {
    return vec3(0.0);
  }

  vec3 r = reflect(-v, n);
  float f = 0.04 + 0.96 * pow(1.0 - max(dot(n, v), 0.0), 5.0);
  vec3 above = vec3(uView[0][1], uView[1][1], uView[2][1]);
  vec3 right = vec3(uView[0][0], uView[1][0], uView[2][0]);
  float lamp = smoothstep(0.76, 1.0, dot(r, normalize(v * 0.72 + above * 0.55 - right * 0.1)));
  vec3 sky = irradiance(vec3(0.0, 1.0, 0.0)) / PI;
  vec3 light = sky * (smoothstep(-0.1, 0.9, r.y) * f * (vMaterial == 0 ? 0.7 : 0.25) + lamp * lamp * lamp * (vMaterial == 0 ? 0.55 : 0.16) * vFlow.x);

  return light + vec3(0.2, 0.36, 0.012) * through * max(dot(-n, uLightDir.xyz), 0.0) * uLightColor.rgb * uLightDir.w * 0.28;
}
`;var he={bites:Ca.map(([t,e,n])=>[t,e,n]),create(t,e){let{gl:n}=t,o=null,s=Z0(t,e,{twoSided:!0,skin:Sr,coat:!0,samplers:{uLeaf:10},bind(){n.activeTexture(n.TEXTURE10),n.bindTexture(n.TEXTURE_2D,o)}}),{draw:i,gpu:r,scale:f}=s,a=[1,1,1],l=0;return s.skeleton([[1,0,[0,0,0]],[2,1,[0,0,0]]]),s.scale=(h,u,m)=>{a.splice(0,3,h,u,m),f(h,u,m)},s.gpu=()=>{r(),o=Ta(t)},s.bite=(h,u=0)=>{l=h,s.material(15,{color:[h,Math.cos(u),Math.sin(u)]}),s.pose(2,0,u,0)},s.draw=h=>{if(h==="shadow"&&l>0){let u=l/Jt;f(a[0]*(1-.3*u),a[1]*(1-.66*u),a[2]*(1-.3*u)),i(h),f(...a)}else i(h)},s.bite(0),s},dress(t,e){let n=e?.9:1;t.material(0,{color:[n,n,n],roughness:.36}),t.material(1,{color:[n,n,n],roughness:.45}),t.material(2,{color:[n,n,n],roughness:.42}),t.material(3,{color:[.62*n,.72*n,.36*n],roughness:.6})}};var zt=wo(1,22,14);var i0=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],s0=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],at=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],st=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],I0=t=>s0(t,1/(Math.hypot(...t)||1)),j=(t,e,n)=>[t[0]+(e[0]-t[0])*n,t[1]+(e[1]-t[1])*n,t[2]+(e[2]-t[2])*n],ue=t=>[-t[0],t[1],t[2]],bt=t=>Math.min(1,Math.max(0,t)),T=(t,e,n)=>{let o=bt((n-t)/(e-t));return o*o*(3-2*o)};var de=1.8;function me([t,e,n],o,s){let i=[o-t*t*o,-e*t*o,-n*t*o],r=Math.hypot(...i),[f,a,l]=i.map(x=>x/r),h=[(e*l-n*a)*o,(n*f-t*l)*o,(t*a-e*f)*o],u=Math.cos(s),m=Math.sin(s);return[[t,e,n],[f*u+h[0]*m,a*u+h[1]*m,l*u+h[2]*m],[h[0]*u-f*m,h[1]*u-a*m,h[2]*u-l*m]]}var p0={length:1.7,beam:.55,sheer:.22,rise:.11,keel:-.24,rocker:.25,thickness:.025,floor:-.143},M0={seat:.5,oarlocks:.8,near:1.25,cabbage:.12,cargo:1,high:.2,lift:.09};function yo(t){return p0.beam*Math.max(0,1-Math.abs(t)**2.4)**.62}var pe=(t,e)=>Math.sin((t/e-.5)*Math.PI);function co(t,e,n){let{length:o,sheer:s,rise:i,keel:r,rocker:f}=p0,a=Math.max(0,yo(t)-n),l=s+i*t*t,h=r*(1-f*t*t)+n;return[o*t,l-(l-h)*Math.sin(e)**1.5,a*Math.cos(e)]}function Rr(t){return Math.max(0,yo(t/p0.length)-p0.thickness)}function ve(t,e){let n=M0.oarlocks/p0.length;return[e*M0.oarlocks,p0.sheer+p0.rise*n*n+M0.lift,t*(yo(n)-p0.thickness/2)]}function Da(t,e){let{sheer:n,rise:o,keel:s,rocker:i,thickness:r}=p0,f=n+o*t*t,a=(f-e)/(f-s*(1-i*t*t)-r);return a>=1?0:Math.max(0,yo(t)-r)*Math.cos(Math.asin(Math.max(0,a)**(1/1.5)))}function Pr(){let t=No(),e=40,n=[];for(let o=0;o<=e;o++){let s=-1.45+2.9*o/e,i=Da(s/p0.length,p0.floor)*.97,r=p0.floor,f=p0.floor-.012;n.push([t.vertex([s,r,i],[0,1,0]),t.vertex([s,r,-i],[0,1,0]),t.vertex([s,r,i],[0,0,1]),t.vertex([s,f,i],[0,0,1]),t.vertex([s,r,-i],[0,0,-1]),t.vertex([s,f,-i],[0,0,-1])])}for(let o=0;o<e;o++){let[s,i]=[n[o],n[o+1]];t.quad(s[0],i[0],i[1],s[1],[0,1,0]),t.quad(s[2],i[2],i[3],s[3],[0,0,1]),t.quad(s[4],i[4],i[5],s[5],[0,0,-1])}return t.geometry()}function No(){let t=[],e=[],n=[];return{vertex(o,s){return t.push(o[0],o[1],o[2]),e.push(s[0],s[1],s[2]),t.length/3-1},quad(o,s,i,r,f){let a=A=>[t[A*3],t[A*3+1],t[A*3+2]],[l,h,u]=[a(o),a(s),a(i)],m=[h[0]-l[0],h[1]-l[1],h[2]-l[2]],x=[u[0]-l[0],u[1]-l[1],u[2]-l[2]],M=[m[1]*x[2]-m[2]*x[1],m[2]*x[0]-m[0]*x[2],m[0]*x[1]-m[1]*x[0]];M[0]*f[0]+M[1]*f[1]+M[2]*f[2]>=0?n.push(o,s,i,o,i,r):n.push(o,i,s,o,r,i)},geometry(){return{positions:new Float32Array(t),normals:new Float32Array(e),indices:t.length/3>65535?new Uint32Array(n):new Uint16Array(n),extra:null}}}}function Ia(t,e){let s=No(),i=[],r=.001;for(let f=0;f<=56;f++){let a=pe(f,56),l=[];for(let h=0;h<=18;h++){let u=Math.PI*h/18,m=co(a,u,t),x=co(Math.min(1,a+r),u,t).map((E,y)=>E-co(Math.max(-1,a-r),u,t)[y]),M=co(a,Math.min(Math.PI,u+r),t).map((E,y)=>E-co(a,Math.max(0,u-r),t)[y]),A=[M[1]*x[2]-M[2]*x[1],M[2]*x[0]-M[0]*x[2],M[0]*x[1]-M[1]*x[0]],I=(p0.sheer+p0.keel)/2,D=[0,m[1]-I,m[2]],L=Math.hypot(...A)||1;A=A.map(E=>E/L),A[1]*D[1]+A[2]*D[2]<0===e&&(A=A.map(E=>-E)),l.push({index:s.vertex(m,A),n:A})}i.push(l)}for(let f=0;f<56;f++)for(let a=0;a<18;a++){let l=i[f][a],h=l.n;s.quad(l.index,i[f+1][a].index,i[f+1][a+1].index,i[f][a+1].index,h)}return s.geometry()}function qr(){let e=No();return[0,Math.PI].forEach(n=>{let o=null;for(let s=0;s<=56;s++){let i=pe(s,56),r=e.vertex(co(i,n,0),[0,1,0]),f=e.vertex(co(i,n,p0.thickness),[0,1,0]);o&&e.quad(o[0],r,f,o[1],[0,1,0]),o=[r,f]}}),e.geometry()}function _r(t){let{length:e,beam:n,sheer:o,rise:s,thickness:i}=p0,r=No(),f=24,a=Rr(1.5),l=m=>e*(1-((Math.abs(m)+i)/n)**(1/.62))**(1/2.4),h=m=>o+s*(m/e)**2-.003,u=null;for(let m=0;m<=f;m++){let x=-1+2*m/f,M=l(x*a),A=Math.min(M,1.6-.1*x*x),I=[-t,0,0],D=[r.vertex([t*M,h(M),x*a],[0,1,0]),r.vertex([t*A,h(A),x*a],[0,1,0]),r.vertex([t*A,h(A),x*a],I),r.vertex([t*A,h(A)-.024,x*a],I)];u&&(r.quad(u[0],D[0],D[1],u[1],[0,1,0]),r.quad(u[2],D[2],D[3],u[3],I)),u=D}return r.geometry()}var un={mesh(){let{length:t,sheer:e,rise:n,keel:o,rocker:s}=p0,i=l=>{let h=[];for(let u=0;u<=48;u++){let m=pe(u,48);h.push([t*m,e+n*m*m+.012,l*(yo(m)+.008)])}return yt(h,h.map(()=>.016),8)},r=l=>{let h=Da((Math.abs(l)+.11)/t,p0.floor+M0.high-.032);return[Qe(.11,.016,h,.008,2),{at:[l,p0.floor+M0.high-.016,0]},[0,6]]},f=[[Ia(0,!0),{},[0,0]],[Ia(p0.thickness,!1),{},[0,1]],[qr(),{},[0,3]],[i(1),{},[0,3]],[i(-1),{},[0,3]],[Pr(),{},[0,2]],r(M0.seat),r(-M0.seat)];[-1,1].forEach(l=>{let h=o*(1-s)-.03,u=e+n+.055;f.push([_r(l),{},[0,3]],[Qe(.03,(u-h)/2,.02,.009,2),{at:[l*(t+.012),(u+h)/2,0]},[0,5]])});let a=[];for(let l=0;l<=16;l++){let h=-1+2*l/16;a.push([t*h,o*(1-s*h*h)-.01,0])}return f.push([yt(a,a.map(()=>.02),6),{},[0,3]]),[-1,1].forEach(l=>[-1,1].forEach(h=>{let[u,m,x]=ve(h,l);f.push([yt([[u,m-M0.lift,x],[u,m-.036,x]],[.012,.01],6),{},[0,4]],[pa(.036,.006,20,6),{at:[u,m,x],turn:[Math.PI/2,0,0]},[0,4]])})),kt(f)},lid(){let e=No(),n=null;for(let o=0;o<=56;o++){let s=pe(o,56),i=p0.sheer+p0.rise*s*s-.012,r=Math.max(0,yo(s)-p0.thickness),f=e.vertex([p0.length*s,i,r],[0,1,0]),a=e.vertex([p0.length*s,i,-r],[0,1,0]);n&&e.quad(n[0],f,a,n[1],[0,1,0]),n=[f,a]}return kt([[e.geometry(),{},[0,0]]])}},Ot={grip:-.4,blade:1.45,middle:.615,mesh(){return kt([[yt([[0,0,-.47],[0,0,-.33]],[.019,.019],12),{},[0,1]],[yt([[0,0,-.33],[0,0,.45],[0,0,1.24]],[.022,.024,.019],12),{},[0,0]],[yt([[0,0,-.06],[0,0,.09]],[.028,.028],12),{},[0,1]],[zt,{at:[0,0,Ot.blade],scale:[.01,.078,.25]},[0,0]]])}},dn={joints:{tail:[0,0,-.07,0,1,0]},mesh(){let e=[[ao([[0,-.085],[.012,-.075],[.026,-.045],[.032,-.005],[.028,.035],[.017,.065],[0,.085]],18,1.2),{scale:[.72,1,1],turn:[Math.PI/2,0,0]},[0,0]],[zt,{at:[0,-.011,.004],scale:[.02,.02,.064]},[0,1]],[zt,{at:[0,.017,-.098],scale:[.004,.028,.017],turn:[.65,0,0]},[1,2]],[zt,{at:[0,-.017,-.098],scale:[.004,.028,.017],turn:[-.65,0,0]},[1,2]],[zt,{at:[0,.031,-.004],scale:[.003,.016,.03],turn:[-.35,0,0]},[0,2]]];return[1,-1].forEach(n=>{e.push([zt,{at:[.021*n,-.012,.028],scale:[.013,.003,.016],turn:[0,0,.5*n]},[0,2]],[zt,{at:[.0175*n,.007,.052],scale:.0058},[0,3]])}),kt(e)}};function La(){let n=[0,.012,0],o=[0,1,0],s=[];for(let h=0;h<=30;h++){let u=.275+h/30*(2*Math.PI-.55),m=Math.sin(u),x=Math.cos(u);n.push(m*.86,.008,x*.86,m,.05,x),o.push(0,1,0,-m*.35,.94,-x*.35)}for(let h=0;h<30;h++){let u=1+h*2,m=u+2;s.push(0,u,m,u,u+1,m,m,u+1,m+1)}let i={positions:new Float32Array(n),normals:new Float32Array(o),indices:new Uint16Array(s)},r=so(.42,.13,-.45,-.25,0,4,3).sheet,f=so(.34,.11,-.5,-.25,0,4,3).sheet,a=[.12,.03,-.16],l=[[i,{},[0,0]],[zt,{at:[a[0],.09,a[2]],scale:[.08,.06,.08]},[2,0]]];for(let h=0;h<8;h++)l.push([r,{at:a,turn:[1.05,h/8*2*Math.PI,0]},[1,0]]);for(let h=0;h<6;h++)l.push([f,{at:a,turn:[.5,h/6*2*Math.PI+.4,0]},[1,0]]);return kt(l)}var Or=[0,.25,.5,.75,1],Ur=[0,.3,1],bo=24,Nr=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aRoot;
layout(location = 4) in vec4 aSkin;
layout(location = 5) in vec4 aFlow;
layout(location = 6) in vec4 aLight;
layout(location = 7) in vec4 aDark;
layout(location = 8) in vec4 aHang;
${ma}
out vec3 vWorld;
out vec3 vNormal;
out vec3 vRun;
out vec3 vAcross;
out vec2 vAt;
flat out vec3 vLight;
flat out vec3 vDark;
flat out vec4 vSeed;
flat out float vWidth;
uniform float uWide;

void main() {
  float t = aPosition.y;
  float along = aRoot.w;
  vec3 n = aSkin.xyz;
  vec3 aside = cross(n, aFlow.xyz);
  // The line it follows, and the way it runs.
  vec3 p = aRoot.xyz + along * (aFlow.xyz * t + n * aHang.x * t * (1.0 - 0.4 * t) + aside * aHang.z * t * t);
  vec3 run = aFlow.xyz + n * aHang.x * (1.0 - 0.8 * t) + aside * aHang.z * 2.0 * t;

  p.y -= along * aHang.y * t * t;
  run.y -= aHang.y * 2.0 * t;

  int bones = int(aLight.w + 0.5);
  int first = bones & 15;
  int second = bones >> 4;

  p = mix(bone(first, vec4(p, 1.0)), bone(second, vec4(p, 1.0)), aDark.w) * uScale.xyz;
  run = mix(bone(first, vec4(run, 0.0)), bone(second, vec4(run, 0.0)), aDark.w);
  n = mix(bone(first, vec4(n, 0.0)), bone(second, vec4(n, 0.0)), aDark.w);

  vec3 world = uPlace.xyz + orient(p);

  vRun = normalize(orient(run));
  vNormal = normalize(orient(n));

  // Its face turned to the reader, drawn together towards its tip (and narrow at its root, which does not show).
  vec3 across = cross(vRun, uCamera.xyz - world);

  across /= max(length(across), 1e-5);
  world += across * aPosition.x * aSkin.w * uWide * uScale.x * (0.35 + 0.65 * smoothstep(0.0, 0.25, t)) * (1.0 - 0.86 * pow(t, 1.7));
  vAcross = across;
  vWorld = world;
  vAt = aPosition.xy;
  vLight = aLight.rgb;
  vDark = aDark.rgb;
  // (The last number holds three: how dark the depth of the coat is, how late the wisp turns dark, and the coat's mean.)
  float tones = floor(aHang.w);

  vSeed = vec4(aFlow.w, fract(aHang.w), floor(tones / 64.0) / 63.0, mod(tones, 64.0) / 63.0);
  gl_Position = uViewProj * vec4(world, 1.0);
  // How wide it is on the screen where it is widest, in pixels.
  vWidth = aSkin.w * uWide * uScale.x * uProj[1][1] * uViewport.y / gl_Position.w;
}
`,Hr=`
in vec3 vWorld;
in vec3 vNormal;
in vec3 vRun;
in vec3 vAcross;
in vec2 vAt;
flat in vec3 vLight;
flat in vec3 vDark;
flat in vec4 vSeed;
flat in float vWidth;
uniform vec3 uTint;
uniform float uFlash;
uniform float uGlow;
uniform vec3 uRim;
uniform float uDim;

float hash12(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);

  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

void main() {
  float t = vAt.y;
  // The hairs across the wisp (nine; or four, or two, when they would be finer than the pixels): each wanders a
  // little, has a length of its own (those at its sides are shorter) and thins to its tip.
  float x = (vAt.x * 0.5 + 0.5) * 9.0 + 0.6 * t * sin(t * 4.0 + vSeed.x * 40.0);
  float soft = fwidth(x);
  float thick = exp2(clamp(floor(log2(max(soft * 2.2, 1.0)) + vSeed.x), 0.0, 2.0));

  x /= thick;
  soft /= thick;

  float cell = floor(x);
  float one = hash12(vec2(cell, vSeed.x * 91.7));
  float two = hash12(vec2(cell + 17.0, vSeed.x * 53.1));
  float along = t / ((0.5 + 0.5 * one) * (1.0 - 0.3 * vAt.x * vAt.x));
  float wide = 0.6 * (1.0 - along * along);
  float aside = abs(fract(x) - 0.5 + (two - 0.5) * 0.3);
  float fine = along < 1.0 ? 1.0 - smoothstep(wide - soft * 0.6, wide + soft * 0.6, aside) : 0.0;
  // (Where even those would be finer than two pixels the wisp is one stroke, soft at its sides.)
  float far = smoothstep(0.35, 0.8, soft);
  float alpha = mix(fine, (1.0 - vAt.x * vAt.x * vAt.x * vAt.x) * (1.0 - t * t * t), far);

  if (alpha < 0.12) {
    discard;
  }

  // Its bands: at the root what the coat is on the whole, then pale, then dark to its tip, from where the wisp turns
  // (each hair a little sooner or later).
  float band = smoothstep(0.05, 0.3, t + (one - 0.5) * 0.2 * (1.0 - far));
  float turn = 0.08 + 0.95 * vSeed.z + (two - 0.5) * 0.26 * (1.0 - far);
  float tone = mix(vSeed.w, 1.0 - smoothstep(turn - 0.09, turn + 0.09, t), band);
  vec3 v = normalize(uCamera.xyz - vWorld);
  vec3 n = normalize(vNormal + vAcross * mix((two - 0.5) * 0.7, vAt.x * 0.45, far) + v * 0.1);
  // It is darker in the depth of the coat, and between one hair and the next.
  float deep = mix(vSeed.y, 1.0, smoothstep(0.0, 0.55, t)) * (1.0 - 0.45 * smoothstep(0.2, 0.5, aside) * (1.0 - far));
  vec3 albedo = exp(mix(log(vDark), log(vLight), tone));

  // From afar a pixel sees many hairs, and a wisp no wider than a pixel cannot show its own bands: it would be a speck.
  // The finer it is, the nearer it comes to what it is on the whole.
  float whole = clamp(0.95 * vSeed.z, 0.0, 1.0);

  albedo = mix(mix(vDark, vLight, whole), albedo, clamp(vWidth * 0.4 - 0.2, 0.0, 1.0)) * uDim;
  float shadow = shadowAt(vWorld, n);
  vec3 sun = uLightColor.rgb * uLightDir.w;

  albedo = mix(albedo, uTint, uFlash);

  // Hair is lit as hair: by the sky and the sun, softly round it and dimly in the depth of the coat, without the veil
  // that a smooth surface mirrors (which would turn black hair grey). The light goes from hair to hair before it comes
  // out, so that the blue of the sky is evened out and white hair in the shade stays white.
  vec3 sky = irradiance(n);

  sky = mix(sky, vec3(dot(sky, vec3(0.2126, 0.7152, 0.0722))), 0.7);

  vec3 color = albedo / PI * deep * (sky * mix(0.75, 1.0, deep) + sun * shadow * max(0.0, (dot(n, uLightDir.xyz) + 0.3) / 1.3));

  for (int i = 0; i < int(uFloor.w); i++) {
    vec3 to = uPoint[2 * i].xyz - vWorld;
    float d = dot(to, to);

    color += albedo / PI * uPoint[2 * i + 1].rgb * max(0.0, 1.0 - d / (uPoint[2 * i].w * uPoint[2 * i].w)) * (0.5 + 0.5 * dot(n, to) * inversesqrt(d)) / (d + 1.0);
  }

  // It shines along its length (Kajiya and Kay): narrow and white, and broader in its own colour.
  vec3 strand = normalize(vRun + vNormal * (one - 0.5) * 0.35 * (1.0 - far));
  float th = dot(strand, normalize(uLightDir.xyz + v));
  float primary = pow(max(0.0, 1.0 - (th + 0.08) * (th + 0.08)), 70.0);
  float secondary = pow(max(0.0, 1.0 - (th - 0.14) * (th - 0.14)), 16.0);

  color += sun * shadow * smoothstep(-0.2, 0.5, dot(n, uLightDir.xyz)) * deep * (0.012 * primary * (0.15 + 0.85 * tone) + 0.12 * secondary * albedo);

  // At the outline the light comes through the tips.
  float rim = pow(1.0 - max(dot(normalize(vNormal), v), 0.0), 3.0);

  color += (albedo * 0.5 * (0.45 + 0.55 * shadow) + uRim) * rim * t;
  color += albedo * uGlow + uTint * uFlash * 0.6;
  writeColor(mix(uFog.rgb, color, exp(-uFog.w * length(uCamera.xyz - vWorld))), alpha);
}
`;function Ba(t){let e=t.flatMap(o=>[-1,o,0,1,o,0]),n=t.slice(1).flatMap((o,s)=>[0,1,2,1,3,2].map(i=>s*2+i));return{positions:new Float32Array(e),normals:new Float32Array(e.length),indices:new Uint16Array(n),extra:null}}function Gr(t){let e=t;return()=>{e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}var Wr=(t,e)=>{let n=Math.round(t.extra[e*4]);return{bones:n,bone:t.extra[e*4+2]>.5?n>>4:n&15,weight:t.extra[e*4+2],material:Math.round(t.extra[e*4+1])&15}},Sa=(t,e)=>{let n=an(e,t.map(o=>Math.min(.94,o/2.6)));return t.map((o,s)=>o*n[s])};function Kr(t,e,n){let[o,s,i]=[e[n]*3,e[n+1]*3,e[n+2]*3],r=[t[s]-t[o],t[s+1]-t[o+1],t[s+2]-t[o+2]],f=[t[i]-t[o],t[i+1]-t[o+1],t[i+2]-t[o+2]];return Math.hypot(r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0])/2}function*Eo(t,e,n,o=1,s=0){let i=Gr(o),{positions:r,normals:f,indices:a,dense:l,open:h}=t,u=a.length/3,m=new Float64Array(u+1);for(let w=0;w<u;w++){let C=l[a[w*3]]+l[a[w*3+1]]+l[a[w*3+2]];m[w+1]=m[w]+(C>0?Kr(r,a,w*3)*C:0)}let x=new Uint32Array(n);for(let w=0,C=0;w<n;w++){let k=(w+i())/n*m[u];for(;C<u-1&&m[C+1]<k;)C+=1;x[w]=C}for(let w=n-1;w>0;w--){let C=Math.floor(i()*(w+1)),k=x[w];x[w]=x[C],x[C]=k}let M=w=>{let C=x[w]*3;for(let k=0;k<8;k++){let O=mn(w,o+101*(k+1)),N=Math.sqrt(O(1)),z=[1-N,N*(1-O(2)),N*O(2)],Y=T0=>[0,1,2].map(V=>T0[a[C]*3+V]*z[0]+T0[a[C+1]*3+V]*z[1]+T0[a[C+2]*3+V]*z[2]),H=Y(r),v0=Y(f),e0=Math.hypot(...v0)||1,h0=v0.map(T0=>T0/e0),{bones:u0,bone:w0,weight:D0,material:q0}=Wr(t,a[C+(z[0]>z[1]&&z[0]>z[2]?0:z[1]>z[2]?1:2)]),F0=e(H,h0,w0,q0);if(F0){if(h){let T0=z[0]*h[a[C]]+z[1]*h[a[C+1]]+z[2]*h[a[C+2]];F0.light=Sa(F0.light,T0),F0.dark=Sa(F0.dark,T0)}return{place:H,out:h0,s:F0,bones:u0,weight:D0,under:O(3)<F0.under}}}return null},A=[];for(let w=0;w<n;w+=12)A.push(M(w)),w%768===0&&(yield);let I=A.filter(w=>w).map(({place:w,out:C,s:k})=>({place:w,out:C,length:k.length*(.85+.35*i()),flow:Jr(k.flow,C,(i()-.5)*2*k.stray),tone:i(),rise:.6+.8*i(),curl:i()-.5,plain:k.plain})),D=I.filter((w,C)=>C%5===0&&!w.plain).map(({...w})=>w);for(let w=0;w<I.length;w++){let C=I[w];if(!C.plain&&mn(w,o+1)(0)<.7){let k=1/0;for(let O of D){let N=Ra(O.place,C.place,C.flow);N<k&&(k=N,C.tone=O.tone)}}w%64===0&&(yield)}let L=.04,E=[0,1,2].map(w=>I.reduce((C,k)=>Math.min(C,k.place[w]),1/0)-L),y=[0,1,2].map(w=>Math.floor((I.reduce((C,k)=>Math.max(C,k.place[w]),-1/0)-E[w])/L)+2),R=w=>w.map((C,k)=>Math.min(y[k]-2,Math.max(1,Math.floor((C-E[k])/L)))),P=new Int32Array(y[0]*y[1]*y[2]).fill(-1),U=new Int32Array(I.length);I.forEach(({place:w},C)=>{let[k,O,N]=R(w),z=k+y[0]*(O+y[1]*N);U[C]=P[z],P[z]=C});let J=new Float32Array(n*bo);function F(w){let C=w%12?M(w):A[w/12];if(!C)return;let{place:k,out:O,s:N,bones:z,weight:Y,under:H}=C,[v0,e0,h0]=R(k),{flow:u0}=N,w0=null,D0=1/0,q0=1/0;for(let K0=0;K0<27;K0++){let ft=v0+K0%3-1+y[0]*(e0+Math.floor(K0/3)%3-1+y[1]*(h0+Math.floor(K0/9)-1));for(let l0=P[ft];l0>=0;l0=U[l0]){let Dt=I[l0],ot=Ra(Dt.place,k,u0);ot<q0&&Dt.out[0]*O[0]+Dt.out[1]*O[1]+Dt.out[2]*O[2]>.5&&(q0=Math.max(ot,D0),ot<D0&&(q0=D0,D0=ot,w0=Dt))}}let F0=Math.min(.92,Math.max(.08,N.mean)),T0=mn(w,o),V=N.length*(.8+.4*T0(1)),vt=u0,{light:U0,dark:N0,lift:C0}=N,E0=N.width*(.75+.5*T0(2)),W0=T0(3),xt=.3*(T0(4)-.5);if(w0){let K0=N.clump*Math.min(1,Math.max(0,1.8-D0/V)),ft=Math.min(1,Math.max(0,(D0/Math.max(q0,1e-6)-.45)/.55));vt=Et(u0.map((ot,Po)=>ot+((w0.place[Po]+w0.flow[Po]*w0.length-k[Po])/V-ot)*K0),O);let l0=N.plain?.45:.8;W0=W0<l0?w0.tone:(W0-l0)/(1-l0),C0*=w0.rise*(1-.35*ft),xt+=.35*w0.curl;let Dt=1-N.clump*.95*ft*ft;U0=U0.map(ot=>ot*Dt),N0=N0.map(ot=>ot*Dt)}let vo=W0**(1/F0-1);if(H){let K0=U0.map((ft,l0)=>(N.plain?.93:.62)*N0[l0]**(1-F0)*ft**F0);U0=K0,N0=K0,V*=.72,C0*=.5,E0*=1.35,vo=1}else N.plain&&(U0=U0.map((K0,ft)=>N0[ft]**(1-vo)*K0**vo),N0=U0),T0(5)<.07&&(V*=1.3,C0*=1.7,E0*=.55);J.set([...k,V,...O,E0,...vt,T0(6),...U0,z,...N0,Y,C0*(.8+.4*T0(7)),N.hang,xt,Math.round(vo*63)*64+Math.round(F0*63)+Math.min(.98,N.deep)],w*bo)}let B={data:J,count:n,grown:0,grow(w){for(;B.grown<w;B.grown++)F(B.grown)}};for(;B.grown<Math.min(n,s);)B.grow(Math.min(n,s,B.grown+64)),yield;return B}function Ra(t,e,n){let[o,s,i]=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],r=o*n[0]+s*n[1]+i*n[2];return Math.sqrt(Math.max(0,o*o+s*s+i*i-.86*r*r))}function mn(t,e){return n=>{let o=Math.imul(t*8+n+e*65537,2654435761);return o=Math.imul(o^o>>>15,2246822519),o=Math.imul(o^o>>>13,3266489917),((o^o>>>16)>>>0)/4294967296}}function Jr(t,e,n){let o=Math.cos(n),s=Math.sin(n),i=[t[0]*o+(e[1]*t[2]-e[2]*t[1])*s,t[1]*o+(e[2]*t[0]-e[0]*t[2])*s,t[2]*o+(e[0]*t[1]-e[1]*t[0])*s];return Et(i,e)}function Et(t,e){let n=t[0]*e[0]+t[1]*e[1]+t[2]*e[2],o=[t[0]-n*e[0],t[1]-n*e[1],t[2]-n*e[2]],s=Math.hypot(...o);return s>1e-4?o.map(i=>i/s):[0,-1,0]}var io=.16;function Ao(t,e,n=e.count){let{gl:o}=t,s=null,i=1,r=!1;function f(a){let l=e.grown;l<a&&(e.grow(r?Math.min(a,l+800):a),o.bindBuffer(o.ARRAY_BUFFER,s.buffer),o.bufferSubData(o.ARRAY_BUFFER,l*bo*4,e.data,l*bo,(e.grown-l)*bo),e.grown<a&&t.redraw())}return{dim(a){i=a},gpu(){let a=Mt(o,o.ARRAY_BUFFER,e.data),l={buffer:a,stride:bo*4,attributes:[3,4,5,6,7,8].map((h,u)=>({location:h,size:4,offset:u*16}))};s={buffer:a,near:nt(o,Ba(Or),l),far:nt(o,Ba(Ur),l),program:t.program({vertex:Nr,fragment:Hr})}},draw(a,{place:l,scale:h,tilt:u,matrices:m,tint:x,flash:M,glow:A,rim:I}){let{program:D,uniforms:L}=s.program.color,{eye:E,projection:y}=t.camera,R=t.renderHeight*.5*y[5]*h[0]/Math.max(.1,Math.hypot(E[0]-l[0],E[1]-l[1],E[2]-l[2])),P=Math.min(1,Math.max(io,R/850))*(a==="reflection"?.34:1),U=Math.min(e.count,Math.ceil(n*P));f(U),r=r||a==="color";let J=Math.min(U,e.grown),F=R<150||a==="reflection";o.useProgram(D),o.uniform4fv(L.uPlace,l),o.uniform4fv(L.uScale,h),o.uniform2fv(L.uTilt,u),o.uniform4fv(L.uBones,m),o.uniform3fv(L.uTint,x),o.uniform1f(L.uFlash,M),o.uniform1f(L.uGlow,A),o.uniform3fv(L.uRim,I),o.uniform1f(L.uDim,i),o.uniform1f(L.uWide,Math.sqrt(n/J)*(F?1.08:1)),o.disable(o.CULL_FACE),o.enable(o.SAMPLE_ALPHA_TO_COVERAGE),rt(o,F?s.far:s.near,J),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.enable(o.CULL_FACE)}}}var lo=.38,ut=[Math.sin(lo),-Math.cos(lo),0],Tt=[Math.cos(lo),Math.sin(lo),0],Ut=[.185,1.415,-.01],jt=i0(Ut,s0(ut,.29)),Fo=i0(jt,s0(ut,.255)),ko=[0,1.657,0],zo=[[1,0,[0,.95,0]],[2,1,[0,1.06,-.01],.06],[3,2,[0,1.5,-.005],.035],[4,2,Ut,.05],[5,4,jt,.03],[6,2,ue(Ut),.05],[7,6,ue(jt),.03],[8,1,[.092,.92,0],.05],[9,8,[.098,.49,.012],.035],[10,1,[-.092,.92,0],.05],[11,10,[-.098,.49,.012],.035],[12,9,[.1,.09,-.005],.02],[13,11,[-.1,.09,-.005],.02],[14,5,Fo,.015],[15,7,ue(Fo),.015]],xe=(t,e)=>{let n=st(e,t);return[Math.atan2(n[2],e[2]),-Math.asin(Math.max(-1,Math.min(1,t[2]))),Math.atan2(t[1],t[0])]};var qa=t=>(e,n,o)=>i0(t,i0(s0(ut,e),[Tt[0]*o,Tt[1]*o,n])),Ri=qa(jt),Pi=qa(Fo),jr=[0,0,1],qi=xe(Tt,jr);var el=2*Math.PI;var nl=ao([[0,0],[.0088,0],[.0092,.0012],[.0082,.0026],[.0062,.002],[.0045,.0024],[0,.0029]],20,.5);var il=2*Math.PI;var pn={at:t=>i0(ko,[.0318*t,0,.0655]),radius:.0121,axis:t=>I0([.03*t,-.03,1]),slant:.04},be={outer:.0142,inner:.0152,upper:.0036,lower:.0043,rows:[[-4e-4,1e-4,10],[3e-4,9e-4,10],[.0011,.0014,10],[.0011,.0014,11],[.0026,.0016,11],[.0043,.0014,11],[.0062,.0012,11],[.0082,.001,11]],laid:[[0],[0],[0],[0],[.3,2e-4],[.75,1e-4],[1,1e-4],[1,-.0012]]};var Ha=([t,e,n])=>{let o=t/.0245;if(n<.074||o>=1)return 0;let s=-.0645+(.0082-.002*Math.exp(-((t/.0035)**2)))*(1-o*o),i=-.0648-.0092*(1-o*o);return T(9e-4,-9e-4,Math.max(e-s,i-e))},$r=([t,e,n],o)=>{let s=-.034-.03*T(.018,.074,n)+.05*T(.022,.012,n),i=-.08-.046*T(-.02,.04,n),r=n>.074?T(.017,.0215,t)+T(-.0755,-.0795,e)+.8*T(.0065,.003,t)*T(-.0735,-.076,e):1;return T(.004,-.004,e-s+o*.006)*T(-.006,.006,e-i+o*.007)*T(-.008,.002,n+o*.004)*Math.min(1,r)*(1-Ha([t,e,n]))},Yr=([t,e,n],o)=>n<.072?0:T(.0015,-.0015,e+.0462+.34*t+o*.002)*T(-.067,-.0635,e+.1*t)*T(.034,.029,t)*(1-.9*Ha([t,e,n])),Xr=([t,e,n],o)=>T(-.074,-.066,e+.35*Math.max(0,t-.03)+o*.004)*T(.03,.022,n-.28*Math.max(0,e-.012)+o*.004)*Math.max(T(-.012,-.022,n),T(-.008,.002,e+o*.003))*T(.085,.07,e),Qr=([t,e,n])=>{let o=(t-.011)/.037,s=.0172+.0056*Math.sin(Math.PI*Math.min(1,Math.max(0,o)*.78))-.0035*T(.62,1,o);return n<.04?0:T(-.04,.05,o)*T(1.03,.9,o)*Math.exp(-(((e-s)/(.0038-.0018*bt(o)))**4))},Zr=t=>[Math.abs(t[0]),t[1]-ko[1],t[2]-ko[2]],tc=t=>y0(t[0]*150,t[1]*150,t[2]*150);var oc=[[.26,.15,.09],[.075,.045,.03],.45],ec=[[.5,.42,.35],[.22,.18,.145],.5];function Ga(t,e,n,o){if(n===5||n===7){let L=[n===5?ut[0]:-ut[0],ut[1],0],E=[n===5?Tt[0]:-Tt[0],Tt[1],0],y=T(-.5,.35,at(e,E));return y>.1&&t[1]<1.12&&t[1]>.915?{density:.05*y,under:0,length:.013,width:3e-4,lift:.22,hang:.05,stray:.6,clump:.1,flow:Et(i0(L,s0([0,0,-1],.5)),e),light:[.42,.25,.13],dark:[.16,.085,.045],mean:.5,plain:!0,deep:.9,skin:[1,1,1,0]}:null}if(n!==3||o!==0&&o!==11)return null;let s=t[0]<0?-1:1,i=Zr(t),[r,f,a]=i,l=tc(t),h=y0(t[0]*45,t[1]*45+9,t[2]*45),u=(L,E)=>{let[y,R,P]=y0(t[0]*1300+11,t[1]*1300,t[2]*1300)+.25*h>.42-E?ec:oc;return{under:.25,hang:.12,stray:.35,clump:.3,deep:.55,plain:!0,light:y,dark:R,mean:P,skin:[1,1,1,0],...L,flow:Et(L.flow,e)}};if(o===11){let[L,E,y]=me(pn.axis(s),s,pn.slant),R=i0(t,s0(pn.at(s),-1)),[P,U,J]=[E,y,L].map(w=>at(R,w)),F=U>0,B=(F?be.upper:be.lower)*(1-Math.min(1,Math.abs(P)/(P<0?be.inner:be.outer))**1.8);return J>0&&Math.abs(U)-B<.0017&&P>-.0115&&P<.0138?u({density:F?7:2.5,length:F?.0048+.0016*T(0,.01,P):.003,width:2e-4,lift:F?.55:.4,hang:0,clump:0,stray:.12,under:0,deep:1,flow:i0(s0(y,F?1:-1),s0(E,P*45)),light:[.05,.03,.022],dark:[.02,.013,.01]},-1):null}let[m,x,M,A]=[$r(i,l),Yr(i,l),Xr(i,l),Qr(i)],I=Math.max(m,x,M,A);if(I<.12)return null;if(A===I){let L=(r-.011)/.037;return u({density:2.6*A,length:.0105-.002*bt(L),width:55e-5,lift:.2,hang:.03,clump:.15,stray:.3,under:.1,deep:.85,flow:j([.75*s,.65,0],[s,.35-.9*bt(L),-.3],T(0,.4,L))},.06)}if(x===I)return u({density:2*x,length:.0115+.003*T(.01,.025,r),width:8e-4,lift:.22,flow:[s*(.25+32*r),-1,0]},.14);if(m>=M){let L=T(.035,.012,r)*T(-.07,-.09,f),E=T(-.045,-.02,f);return u({density:1.5*m,length:(.0125+.006*L)*(1-.45*E)*(.65+.35*T(.3,.9,m)),width:9e-4,lift:.36-.1*E,hang:.16,clump:.3,stray:.6,flow:j([.12*s+.35*h,-1,.28+.25*L],[.08*s+.3*h,-.35,.95],T(-.25,-.85,e[1]))},.12+.24*L+.16*E)}let D=T(-.03,-.06,f);return u({density:M,length:.021-.008*D-.008*T(-.005,.02,a),width:.001,lift:.16,hang:.06,clump:.35,stray:.3,flow:j([0,-1,-.42],[0,-.75,-.85],T(-.02,.02,a))},.08+.2*T(-.02,.01,a))}var Ee=`
void undercoat(inout vec4 colour, inout vec2 detailed, inout float relief) {
  float pixel = length(fwidth(vLocal));
  float broad = 1.0 - smoothstep(0.3, 0.9, pixel * 260.0);
  float fine = 1.0 - smoothstep(0.3, 0.9, pixel * 800.0);
  float h = 0.0;

  if (broad > 0.0) {
    float sum = 0.0;

    for (int i = -3; i <= 3; i++) {
      sum += noise3((vLocal + vFlow * float(i) * 0.0032) * 260.0);
    }

    h += (sum / 7.0 - 0.5) * 3.4 * broad;
  }

  if (fine > 0.0) {
    float sum = 0.0;

    for (int i = -2; i <= 2; i++) {
      sum += noise3((vLocal + vFlow * float(i) * 0.0014) * 800.0);
    }

    h += (sum / 5.0 - 0.5) * 2.0 * fine;
  }

  colour.rgb *= vSkin.rgb * exp(h * vSkin.w * 0.6);
  detailed.x = h;
  relief = 0.0008;
}
`,To=`
vec4 mirrors(vec3 n, vec3 v, float eye) {
  vec3 r = reflect(-v, n);
  vec3 right = vec3(uView[0][0], uView[1][0], uView[2][0]);
  vec3 above = vec3(uView[0][1], uView[1][1], uView[2][1]);

  return vec4(
    smoothstep(mix(-0.5, 0.0, eye), mix(0.9, 0.5, eye), r.y),
    smoothstep(mix(0.9, 0.972, eye), mix(1.0, 0.985, eye), dot(r, uLightDir.xyz)),
    smoothstep(mix(0.8, 0.955, eye), mix(1.0, 0.975, eye), dot(r, normalize(v * 0.62 + above * 0.62 - right * 0.48))),
    pow(1.0 - max(dot(n, v), 0.0), 5.0));
}
`;var Ae=t=>`vec3(${t.map(e=>e.toFixed(4)).join(", ")})`,Wa=`${To}
const vec3 EYES = ${Ae(ko)};
const vec3 ARM = ${Ae(ut)};
const vec3 OUT = ${Ae(Tt)};
const vec3 SHOULDER = ${Ae(Ut)};
const vec3 STITCH = vec3(0.62, 0.27, 0.075);
vec3 flesh = vec3(0.0);

// A line of a wrinkle, drawn as a groove: how deep it is at a distance d from it, w wide.
float groove(float d, float w) {
  return exp(-(d * d) / (w * w));
}

// The fine creases of cloth and leather that has been worn for years: the ridges of a noise, in two sizes.
float creases(vec3 q, float scale) {
  float a = 1.0 - abs(2.0 * noise3(q * scale + 0.7 * noise3(q * scale * 0.45)) - 1.0);
  float b = 1.0 - abs(2.0 * noise3(q * scale * 2.7 + 3.0) - 1.0);

  return pow(a, 5.0) + 0.45 * pow(b, 4.0);
}

// A stripe of half-width w about c in a pattern that repeats from 0 to 1.
float stripe(float x, float c, float w, float soft) {
  return smoothstep(w + soft, w - soft, abs(x - c));
}

// One set of threads of the tartan, across the cloth at at metres: broad dark bands, fine dark and pale lines.
vec3 threads(float at, vec3 ground, float soft) {
  float s = fract(at / 0.066);
  vec3 dark = vec3(0.028, 0.024, 0.03);
  vec3 c = mix(ground, dark, 0.94 * stripe(s, 0.24, 0.17, soft));

  c = mix(c, vec3(0.62, 0.4, 0.2), 0.8 * stripe(s, 0.24, 0.016, soft));
  c = mix(c, dark, 0.8 * stripe(s, 0.6, 0.02, soft));
  return mix(c, dark, 0.8 * stripe(s, 0.86, 0.02, soft));
}

// A row of stitches along a line: d how far from the line, along how far down it (metres), w the row's distance from it.
float stitches(float d, float along, float w, float pixel) {
  float near = 1.0 - smoothstep(0.0006, 0.0016, pixel);

  return near * smoothstep(0.0009, 0.0003, abs(d - w)) * smoothstep(0.42, 0.3, abs(fract(along / 0.0042) - 0.5));
}

void dress(inout vec3 n, inout vec4 colour, inout vec4 surface, inout vec2 detailed, inout float relief, inout float ao) {
  float pixel = length(fwidth(vLocal));
  float edge = 1.0 - max(dot(n, normalize(uCamera.xyz - vWorld)), 0.0);

  if (vMaterial == 0 || vMaterial == 10 || vMaterial == 11 || vMaterial == 12 || vMaterial == 13) {
    colour = uColor[vMaterial];
    surface = uSurface[vMaterial];

    // Pores and fine creases, blotches where the blood shows through, and freckles.
    vec3 q = vLocal;
    float pores = noise3(q * 1700.0) * (1.0 - smoothstep(0.15, 0.5, pixel * 1700.0));
    float grain = noise3(q * 700.0) * (1.0 - smoothstep(0.15, 0.5, pixel * 700.0));
    float blotch = noise3(q * 55.0) * 0.55 + noise3(q * 150.0 + 7.0) * 0.45;
    float spots = smoothstep(0.7, 0.95, noise3(q * 330.0 + 3.0)) * smoothstep(0.4, 0.7, noise3(q * 40.0 + 1.0));
    float lines = 0.0;

    if (vMaterial == 13) {
      pores = noise3(q * vec3(500.0, 60.0, 500.0));
    } else if (q.y < 1.25) {
      // His hands: the skin folded over each joint (see folds in body.js), and dry, in small lozenges, all over.
      float past = vFlow.x + 0.0026 * (noise3(q * 260.0) - 0.5);

      for (int i = -1; i < 2; i++) {
        lines += (0.75 - 0.3 * abs(float(i))) * groove(past - 0.0026 * float(i), 0.0006) * (0.4 + 0.9 * noise3(q * 300.0 + float(i) * 5.0));
      }

      lines *= vFlow.y;
      lines += 0.22 * creases(q, 210.0);
      lines *= 1.0 - smoothstep(0.0006, 0.0018, pixel);
      spots = max(spots, 0.8 * smoothstep(0.62, 0.85, noise3(q * 210.0 + 9.0)) * smoothstep(0.35, 0.6, noise3(q * 30.0)));
    }

    if (vMaterial != 12 && q.y > 1.5) {
      // The lines of his age: across the forehead, between the brows, from the corners of the eyes, beneath them.
      vec3 f = vec3(abs(q.x), q.yz - EYES.yz);
      float side = f.x - 0.0475;
      float r = length(vec2(side, f.y + 0.001));
      float a = atan(f.y + 0.001, side);
      float wave = 0.0022 * sin(q.x * 70.0) + 0.0012 * sin(q.x * 160.0 + 1.0);

      for (int i = 0; i < 3; i++) {
        lines += 0.8 * groove(f.y - 0.034 - 0.0095 * float(i) - wave * (1.0 + 0.4 * float(i)), 0.0011) * smoothstep(0.052, 0.03, f.x) * step(0.04, f.z);
      }

      for (int i = 0; i < 4; i++) {
        lines += 0.45 * groove((a + 0.7 - 0.45 * float(i) - 22.0 * r * (noise3(vec3(float(i) * 7.0, r * 90.0, 1.0)) - 0.5)) * r, 0.0005) * smoothstep(0.003, 0.007, r) * smoothstep(0.017, 0.008, r) * step(0.0, side + 0.002) * step(0.03, f.z);
      }

      lines += 0.9 * groove(f.x - 0.0068 - 0.08 * (f.y - 0.02), 0.0009) * smoothstep(0.009, 0.014, f.y) * smoothstep(0.032, 0.024, f.y) * step(0.06, f.z);
      lines += 0.55 * groove(f.y + 0.0105 + 6.0 * (f.x - 0.033) * (f.x - 0.033), 0.0006) * smoothstep(0.015, 0.02, f.x) * smoothstep(0.05, 0.044, f.x) * step(0.05, f.z);
      lines += 0.4 * groove(f.y + 0.0145 + 7.0 * (f.x - 0.032) * (f.x - 0.032), 0.0006) * smoothstep(0.018, 0.024, f.x) * smoothstep(0.048, 0.04, f.x) * step(0.05, f.z);
      lines *= 1.0 - smoothstep(0.0006, 0.0018, pixel);
    }

    colour.rgb *= vSkin.rgb * mix(vec3(0.93, 0.8, 0.78), vec3(1.07, 1.16, 1.16), blotch) * (0.9 + 0.12 * grain + 0.06 * pores) * (1.0 - vec3(0.1, 0.18, 0.22) * spots) * (1.0 - vec3(0.22, 0.32, 0.34) * min(1.0, lines));
    colour.a = mix(colour.a, 0.3, vSkin.w) * (0.86 + 0.3 * grain);
    detailed.x = pores * 0.6 + grain - 1.7 * lines;
    relief = 0.0003;
    flesh = colour.rgb;
    // (Skin is covered with down: seen at a slant it does not mirror what lies behind it, as glass would.)
    mirrored = 1.0 - 0.85 * smoothstep(0.35, 0.95, edge);
  } else if (vMaterial == 1) {
    // Flannel: a tartan, whose colour lies in its threads, half of them running round him and half down; the sleeves are cut
    // on their own. Its nap, brushed up, blurs it, and it is a little worn on its folds.
    vec3 q = vSkin.xyz;
    vec3 a = vec3(abs(q.x), q.yz) - SHOULDER;
    float down = dot(a, ARM);
    float sleeve = abs(q.x) - 0.172 + 0.14 * (q.y - 1.36);
    // (Over the shoulder the sleeve is flatter: its threads run on, and do not meet in a point.)
    vec2 t = sleeve > 0.0 ? vec2(atan(a.z, dot(a, OUT) + 0.07 * smoothstep(0.07, -0.05, down)) * 0.058 + 0.013, down) : vec2(atan(q.x, q.z + 0.012) * 0.165 + 0.0165, q.y);
    // (The collar is cut across, and the cuffs show the other side of the sleeve.)
    float collar = step(vFlow.z, 0.9);
    float cuff = (1.0 - collar) * step(0.216, down) * step(0.0, sleeve);
    float edge = min(vFlow.y, vFlow.z);
    float fuzz = noise3(q * 900.0);
    float soft = max(pixel * 9.0, 0.02);

    t = mix(t, vec2(atan(q.x, q.z + 0.04) * 0.09 + 0.02, vFlow.z + 0.012), collar);
    t.y = mix(t.y, 0.0085 - t.y, cuff);

    t += 0.0012 * (vec2(fuzz, noise3(q * 900.0 + 5.0)) - 0.5);

    vec3 warp = threads(t.x, uColor[1].rgb, soft);
    vec3 weft = threads(t.y, uColor[1].rgb, soft);
    // (Each thread over two and under two: from close by one sees them one by one.)
    float twill = smoothstep(0.35, 0.65, abs(fract((t.x + t.y) / 0.0016) - 0.5) * 2.0);
    float near = 1.0 - smoothstep(0.00025, 0.0007, pixel);

    colour.rgb = mix(warp, weft, mix(0.5, twill, near * 0.8));

    // (Its seams: at the shoulder, along the collar's edge, and the band down the front that has the buttons.)
    float seam = groove(sleeve, 0.0016) * (1.0 - collar) + groove(edge - 0.006, 0.0008) + 0.8 * groove(q.x - 0.0165, 0.001) * step(0.0, q.z) * step(q.y, 1.41) * (1.0 - collar);
    float lint = noise3(q * 60.0) * 0.6 + noise3(q * 190.0) * 0.4;

    colour.rgb *= (0.72 + 0.5 * lint) * (1.0 + 30.0 * clamp(vFlow.x, -0.006, 0.008)) * (1.0 - 0.45 * min(seam, 1.0));
    colour.rgb = mix(colour.rgb, vec3(dot(colour.rgb, vec3(0.3, 0.55, 0.15))) + 0.02, 0.12 + 0.1 * fuzz);
    ao = vSkin.w;
    colour.rgb *= mix(0.5, 1.0, vSkin.w);
    mirrored = 0.35;
    detailed.x = fuzz * 0.6 + twill * near * 0.5 + 0.5 * creases(q, 24.0) - 1.4 * seam;
    relief = 0.0011;
  } else if (vMaterial == 2) {
    // Denim: a twill, its blue warp worn off to the white within wherever it stands out: on folds, on the knees and the
    // thighs, along the edges and the seams; dark where it lies deep. It is dusty at the knees and at the hems.
    vec3 q = vSkin.xyz;
    float edge = min(vFlow.y, vFlow.z);
    // (The trousers; the rest is what is sewn on: the bib, the straps, the pockets.)
    float cut = step(0.9, vFlow.z);
    float leg = cut * step(q.y, 0.86);
    float side = abs(q.x) - 0.104;
    float round = atan(q.x, q.z) * 0.16;
    // The seams, and the rows of stitches beside them: down the outside and the inside of the legs, up the middle, round the
    // waist and the hems; along the edges of what is sewn on.
    float outer = q.z - 0.004 * (1.0 - leg);
    float middle = step(0.84, q.y) * step(q.y, 1.05);
    float low = step(q.y, 0.5);
    float seams = cut * (groove(outer, 0.0024) * step(q.y, 1.05) + groove(q.x, 0.0024) * middle) + (1.0 - cut) * 0.5 * groove(edge - 0.0065, 0.0035)
      + cut * mix(groove(q.y - 1.055, 0.004), groove(edge - 0.0145, 0.003), low);
    float rows = cut * step(q.y, 1.04) * (stitches(outer * sign(side), q.y, 0.0045, pixel) + stitches(outer * sign(side), q.y, 0.0105, pixel))
      + cut * middle * stitches(abs(q.x), q.y, 0.004, pixel)
      + cut * (1.0 - low) * (stitches(q.y, round, 1.052, pixel) + stitches(q.y, round, 1.058, pixel)) + cut * low * stitches(edge, atan(q.z, side) * 0.08, 0.0125, pixel);

    if (cut < 0.5) {
      float run = vFlow.y < vFlow.z ? vFlow.z : vFlow.y;

      rows += stitches(edge, run, 0.0035, pixel) + stitches(edge, run, 0.0095, pixel);
    }

    float cloudy = noise3(q * 11.0) * 0.6 + noise3(q * 37.0) * 0.4;
    float slub = noise3(vec3(q.x * 700.0, q.y * 60.0, q.z * 700.0)) * (1.0 - smoothstep(0.0006, 0.002, pixel));
    float knee = exp(-pow((q.y - 0.51) / 0.1, 2.0)) * smoothstep(0.0, 0.07, q.z);
    float thigh = exp(-pow((q.y - 0.75) / 0.14, 2.0)) * smoothstep(0.02, 0.09, q.z) * smoothstep(0.95, 0.85, q.y);
    float seat = exp(-pow((q.y - 0.9) / 0.09, 2.0)) * smoothstep(-0.06, -0.12, q.z);
    float worn = 0.3 + 0.28 * knee + 0.22 * thigh + 0.16 * seat + 0.34 * (cloudy - 0.5) + 60.0 * clamp(vFlow.x, -0.005, 0.007) + 0.26 * smoothstep(0.0045, 0.0, edge) * cloudy + 0.12 * (slub - 0.5)
      + 0.2 * cut * groove(outer - 0.0075, 0.004) * noise3(vec3(1.0, q.y * 160.0, 1.0));

    colour.rgb = exp(mix(log(vec3(0.034, 0.046, 0.08)), log(vec3(0.33, 0.42, 0.55)), clamp(worn, 0.0, 1.0))) * uColor[2].rgb;

    float twill = abs(fract((q.x + q.z + q.y * 1.7) / 0.0011) - 0.5) * 2.0;
    float near = 1.0 - smoothstep(0.0001, 0.00028, pixel);

    colour.rgb *= mix(1.0, 0.7 + 0.6 * twill, near) * (1.0 - 0.4 * min(seams, 1.0));
    colour.rgb = mix(colour.rgb, STITCH * (0.7 + 0.5 * cloudy), min(rows, 1.0) * 0.85);

    float dust = (0.55 * knee + 0.6 * smoothstep(0.17, 0.04, q.y) * cut) * smoothstep(0.35, 0.75, noise3(q * 23.0) * 0.6 + noise3(q * 90.0) * 0.4);

    colour.rgb = mix(colour.rgb, vec3(0.2, 0.145, 0.095), dust * 0.6);
    ao = vSkin.w;
    colour.rgb *= mix(0.55, 1.0, vSkin.w);
    mirrored = 0.4;
    detailed.x = twill * near * 0.4 + slub * 0.5 + 0.35 * creases(q, 13.0) - 2.0 * seams + 0.8 * rows;
    relief = 0.0011;
  } else if (vMaterial == 6 || vMaterial == 7) {
    // Boots: oiled leather, scuffed pale on the toes and the heels, creased across where the foot bends, muddy at the welt;
    // the sole of black rubber, ribbed along its side.
    vec3 q = vSkin.xyz;
    float grain = noise3(q * 420.0) * 0.6 + noise3(q * 1100.0) * 0.4;
    float mud = smoothstep(0.045, 0.012, q.y + 0.02 * (noise3(q * 70.0) - 0.5)) * (0.25 + 0.55 * smoothstep(0.3, 0.7, noise3(q * 45.0) * 0.5 + noise3(q * 210.0) * 0.5));

    if (vMaterial == 6) {
      // (Creased across, where the foot bends.)
      float wave = q.z * 88.0 + 0.8 * noise3(q * 48.0) + 2.4 * noise3(q * 17.0);
      float bend = pow(1.0 - abs(2.0 * fract(wave) - 1.0), 5.0) * smoothstep(0.035, 0.06, q.z) * smoothstep(0.105, 0.085, q.z) * noise3(q * 60.0 + 4.0) * 1.4;
      float scuff = smoothstep(0.45, 0.8, noise3(q * 60.0) * 0.5 + noise3(q * vec3(210.0, 330.0, 210.0)) * 0.5) * (smoothstep(0.1, 0.16, q.z) + 0.8 * smoothstep(-0.04, -0.075, q.z) + 0.25);
      float cap = groove(q.z - 0.105 + 2.2 * (abs(q.x) - 0.115) * (abs(q.x) - 0.115), 0.0012);

      colour.rgb *= (0.7 + 0.5 * noise3(q * 26.0)) * (0.85 + 0.3 * grain) * (1.0 - 0.4 * bend) * (1.0 - 0.55 * cap);
      colour.rgb = mix(colour.rgb, vec3(0.33, 0.19, 0.1), 0.6 * scuff);
      colour.a = mix(colour.a, 0.75, scuff);
      detailed.x = grain * 0.5 - 2.4 * bend - 2.0 * cap;
      relief = 0.0009;
    } else {
      float ribs = step(0.004, q.y) * step(q.y, 0.015) * sin((q.x + q.z) * 900.0) * (1.0 - smoothstep(0.0008, 0.0025, pixel));

      colour.rgb *= 0.8 + 0.4 * grain + 0.3 * ribs;
      detailed.x = ribs + grain * 0.4;
      relief = 0.0006;
    }

    colour.rgb = mix(colour.rgb, vec3(0.24, 0.165, 0.1), 0.75 * mud);
    colour.a = mix(colour.a, 0.9, mud);
    ao = vSkin.w;
    colour.rgb *= mix(0.5, 1.0, vSkin.w);
  } else if (vMaterial == 8 || vMaterial == 15) {
    colour.rgb *= 0.75 + 0.4 * noise3(vSkin.xyz * 380.0);
    colour.a *= 0.8 + 0.5 * noise3(vSkin.xyz * 700.0);
    ao = vSkin.w;
  } else if (vMaterial == 9 || vMaterial == 14) {
    vec3 q = vSkin.xyz;
    float knit = vMaterial == 9 ? sin(q.x * 4200.0) : sin((q.x + q.y + q.z) * 2600.0);
    float near = 1.0 - smoothstep(0.0003, 0.0009, pixel);

    colour.rgb *= (0.92 + 0.1 * knit * near) * (0.86 + 0.26 * noise3(q * 90.0)) * mix(0.5, 1.0, vSkin.w);
    detailed.x = knit * near;
    relief = 0.0003;
    ao = vSkin.w;
  } else if (vMaterial == 3) {
    // The eye: the white, with its veins and in the shade of the lids; the iris, its fibres running to the pupil, dark at
    // its rim, and brighter where the light comes through the cornea to its lower half.
    vec2 e = vSkin.xy;
    float r = length(e);
    float a = atan(e.y, e.x);
    float fibres = noise3(vec3(cos(a) * 9.0, sin(a) * 9.0, r * 5.0)) * 0.55 + noise3(vec3(cos(a) * 24.0, sin(a) * 24.0, r * 9.0)) * 0.45;
    vec3 iris = mix(vec3(0.045, 0.085, 0.095), vec3(0.19, 0.25, 0.24), fibres) * mix(vec3(1.0), vec3(1.5, 1.0, 0.55), smoothstep(0.32, 0.17, r));

    iris *= mix(1.5, 0.35, smoothstep(-0.3, 0.33, e.y)) * (1.0 - 0.85 * smoothstep(0.38, 0.48, r)) * smoothstep(0.14, 0.175, r);

    float veins = smoothstep(0.7, 0.85, noise3(vec3(e * 7.0, 3.0) + noise3(vec3(e * 16.0, 1.0)))) * smoothstep(0.55, 0.95, abs(e.x));
    vec3 white = mix(vec3(0.52, 0.45, 0.4), vec3(0.5, 0.25, 0.2), 0.6 * smoothstep(0.7, 1.15, abs(e.x)) + 0.3 * veins);

    white *= 1.0 - 0.7 * smoothstep(-0.05, 0.4, e.y);
    colour.rgb *= mix(iris, white, smoothstep(0.475, 0.52, r));
  } else if (vMaterial == 4) {
    // Straw, plaited into a braid and sewn round and round: each round lies over the next, its straws crossing at a slant.
    float row = vSkin.x / 0.0075;
    float across = fract(row);
    float at = vSkin.y * 6.2832 * vSkin.z / 0.0042 + floor(row) * 0.37;
    float plait = at + abs(across - 0.5) * 2.2;
    float near = 1.0 - smoothstep(0.0006, 0.0022, pixel);
    float straw = 0.5 + 0.5 * cos(6.2832 * plait);
    vec2 cell = vec2(floor(plait), floor(row) * 2.0 + step(0.5, across));
    float own = hash13(vec3(cell, 1.0));
    float edge = smoothstep(0.0, 0.16, across) * (1.0 - 0.6 * smoothstep(0.86, 1.0, across));
    float old = noise3(vLocal * 24.0) * 0.6 + noise3(vLocal * 90.0) * 0.4;

    colour.rgb *= mix(1.0, (0.62 + 0.38 * straw) * (0.72 + 0.56 * own) * (0.45 + 0.55 * edge) * 1.22, near) * mix(vec3(0.72, 0.62, 0.5), vec3(1.12, 1.1, 1.06), old);
    // (Dark from sweat above the ribbon, and within in his shade.)
    colour.rgb *= mix(vec3(1.0), vec3(0.6, 0.5, 0.4), smoothstep(0.05, 0.03, abs(vSkin.z - 0.085)) * 0.0 + 0.45 * vSkin.w);
    detailed.x = (straw * 0.5 + edge * 1.6) * near;
    relief = 0.0007;
  } else if (vMaterial == 5) {
    float ribs = sin(vSkin.y * 6.2832 * 0.086 / 0.0011);
    float near = 1.0 - smoothstep(0.0002, 0.0006, pixel);

    colour.rgb *= (0.9 + 0.12 * ribs * near) * (0.8 + 0.4 * noise3(vLocal * vec3(60.0, 160.0, 60.0))) * (vSkin.x < 0.1 || vSkin.x > 0.9 ? 0.75 : 1.0);
    detailed.x = ribs * near;
    relief = 0.0002;
  }
}

vec3 finish(vec3 n, vec3 v, float shadow) {
  if (vMaterial == 0 || vMaterial == 10 || vMaterial == 11 || vMaterial == 12 || vMaterial == 13) {
    // Light that goes into the skin comes out again beside where it went in, the red the furthest: past the edge of the
    // shade the skin glows red.
    float l = dot(n, uLightDir.xyz);
    vec3 wrap = vec3(0.6, 0.32, 0.25);
    vec3 round = max((l + wrap) / (1.0 + wrap), 0.0) / (1.0 + wrap) - max((l + 0.25) / 1.25, 0.0) / 1.25;
    vec3 light = flesh / PI * uLightColor.rgb * uLightDir.w * mix(0.25, 1.0, shadow) * max(round, vec3(0.0)) * vec3(1.0, 0.7, 0.6);

    if (vMaterial == 12) {
      // (An ear lets the light through.)
      light += flesh * vec3(1.0, 0.25, 0.14) / PI * uLightColor.rgb * uLightDir.w * max(-l, 0.0) * 0.5;
    }

    if (vSkin.w > 0.01) {
      vec4 m = mirrors(n, v, 0.0);

      light += vSkin.w * (irradiance(vec3(0.0, 1.0, 0.0)) / PI * m.x * (0.004 + 0.05 * m.w) + vec3(0.03 * m.y + 0.02 * m.z));
    }

    return light;
  }

  if (vMaterial == 3) {
    vec4 m = mirrors(n, v, 1.0);
    vec3 sky = irradiance(vec3(0.0, 1.0, 0.0)) / PI * vec3(0.75, 0.95, 1.3);

    m.x *= 1.0 - 0.85 * smoothstep(0.05, 0.35, vSkin.y);
    return sky * m.x * (0.02 + 0.6 * m.w) + vec3(1.0, 0.98, 0.95) * (m.y * 1.6 + m.z * 1.3);
  }

  return vec3(0.0);
}
`;var Ka=24e3;var Co={skeleton:zo,hips:.93,arm:{shoulder:Ut,elbow:jt,wrist:Fo,along:ut,out:lo,grip:.075},coat:t=>Eo(t,Ga,Ka,5,Ka*io),create(t,e,n){let o=Ao(t,n),s=Z0(t,e,{skin:Wa,coat:!0,hair:o});return s.skeleton(zo),s.hair=o,s},dress(t,e,n=[.44,.09,.02]){let o=e?.88:1,s=f=>f.map(a=>a*o),i=s([1,.46,.262]),r=(f,a,l,h={})=>t.material(f,{color:s(a),roughness:l,...h});t.hair.dim(o),[0,11,12].forEach(f=>t.material(f,{color:i,roughness:.52})),t.material(10,{color:i,roughness:.4}),t.material(13,{color:[i[0]*1.05,i[1]*1.15,i[2]*1.2],roughness:.3}),r(1,n,.95,{sheen:.35}),r(2,[1,1,1],.9,{sheen:.12}),r(3,[1,1,1],.4,{glow:e?.06:0}),r(4,[1.35,.8,.29],.62,{sheen:.1}),r(5,[.075,.035,.025],.75,{sheen:.2}),r(6,[.15,.072,.036],.5),r(7,[.03,.027,.025],.8),r(8,[.75,.52,.25],.35,{metalness:1}),r(9,[1,.86,.66],.9,{sheen:.2}),r(14,[.42,.27,.13],.8),r(15,[.3,.2,.12],.35)}};var jl=2*Math.PI,vn=9e4,gn=[0,.795,.555],Vt=1.36,$t=[Math.cos(.22),Math.sin(.22)],wn=([t,e,n])=>[t,e*$t[0]-n*$t[1],e*$t[1]+n*$t[0]],ja=([t,e,n])=>[t,e*$t[0]+n*$t[1],n*$t[0]-e*$t[1]],Mn=(t,e,n)=>i0(gn,s0(wn([t,e,n]),Vt)),sc=([t,e,n])=>s0(ja([t,e-gn[1],n-gn[2]]),1/Vt),xn={at:t=>Mn(.0425*t,.0015,0),radius:.0141*Vt,axis:t=>I0([.86*t,.05,.5]),slant:.34},Fe={outer:.0088*Vt,inner:.0112*Vt,upper:.0043*Vt,lower:.0041*Vt,rows:[[-2e-4,1e-4,10],[6e-4,.0012,10],[.0022,.002,10],[.0022,.002,11],[.0042,.0022,11],[.0072,.0016,11],[.0098,8e-4,11],[.0122,4e-4,11],[.0146,4e-4,11],[.0172,-.003,11]]},rc=[[1,[.93,.33,-.13],[.3,-.12,.94]],[-1,[.78,.07,.5],[-.35,-.02,.92]]].map(([t,e,n])=>{let o=I0(e),s=Et(I0(n),o);return{side:t,at:[.045,.012,-.044],out:o,open:s,wide:st(s,o)}}),cc=[[.0058,-.0292,.1412],[.0098,-.0246,.1405],[.0146,-.0222,.1366],[.0172,-.0196,.13]],ic=[[-.0425,.043],[-.0482,.053],[-.0512,.068],[-.0524,.086],[-.0522,.104],[-.0508,.12],[-.0498,.142]],Ho=[[1,0,[0,.55,0]],[2,1,[0,.6,.31],.08],[3,2,[0,.775,.415],.05],[4,3,Mn(0,-.046,-.04),.012],[5,1,[.078,.46,.255],.06],[6,5,[.07,.212,.24],.025],[7,1,[-.078,.46,.255],.06],[8,7,[-.07,.212,.24],.025],[9,1,[.085,.63,-.265],.045],[10,9,[.093,.425,-.205],.05],[13,10,[.078,.262,-.34],.025],[11,1,[-.085,.63,-.265],.045],[12,11,[-.093,.425,-.205],.05],[14,12,[-.078,.262,-.34],.025],[15,1,[0,.69,-.385],.03]];var lc=(t,e,n)=>[0,1,2].map(o=>t[o]**(1-n)*e[o]**n),Go=[[3.1,2.3,1.45],[2.35,1.68,1.03],.6],Wo=[[2.2,1.3,.66],[.8,.45,.2],.5],fc=[[.62,.34,.17],[.2,.105,.05],.45],hc=[.98,.55,.42],Io=(t,e,n)=>[j(t[0],e[0],n*n),j(t[1],e[1],Math.min(1,1.5*n)),t[2]+(e[2]-t[2])*n],uc=[[.285,.675,.03,.03,.55],[.36,.7,.09,.1,.42],[-.06,.755,.17,.06,.62],[.12,.69,.13,.04,.4],[.04,.64,.17,.05,.22],[-.27,.735,.1,.045,.42],[-.41,.625,.045,.075,.5],[-.375,.5,.03,.12,.4],[.2,.345,.022,.045,.5],[.02,.385,.075,.022,.28],[.06,.29,.06,.02,.3]];function dc(t,e){return bt(uc.reduce((n,[o,s,i,r,f])=>n+f*Math.exp(-(((e-o)/i)**2)-((t-s)/r)**2),0)*(.9+.3*y0(e*34+5,t*20,2)+.4*y0(e*150,t*60,4)))}var Ja=(t,e)=>e.slice(1).reduce((n,o,s)=>{let i=e[s],r=o.map((a,l)=>a-i[l]),f=bt(r.reduce((a,l,h)=>a+l*(t[h]-i[h]),0)/r.reduce((a,l)=>a+l*l,0));return Math.min(n,Math.hypot(...r.map((a,l)=>t[l]-i[l]-a*f)))},1/0);function mc(t,e,n,o,s,i){if(s===15){let F=T(-.39,-.47,n);return{density:o[2]<-.75?0:19,under:.2,width:.0012,lift:.17,hang:.22+.14*F,clump:.55,length:.066+.045*F,flow:[.2*i,-.05-.5*T(.1,-.6,o[1]),-1],paint:Io(Go,Io(Wo,fc,.7*T(-.2,-.8,o[1])*(1-F)),.62-.2*F),pink:0,deep:.9,stray:.1,plain:!0}}let r=s>=5&&s<=14,f=s<=8,a=r?T(f?.24:.28,.42,e):1,l=r?T(0,-.6,o[0]*i):0,h=T(-.2,-.75,o[2]),u=!r&&(s===2||n>.3)?1:0,m=bt((e-.32)/.4),x=T(.7,.98,o[1])*(u?.4:1),M=r?0:T(-.35,-.85,o[1]),A=r?0:T(-.12,-.3,n),I=T(.25,.8,o[2]),D=r?0:T(.425,.385,e+.02*y0(n*30,1,8))*T(.14,.05,n)*T(-.24,-.18,n),L=j(j([0,-1,-.28],[0,-.74,-.68],T(.1,.6,m)),[.2*i,-.25,-.97],T(.55,.95,o[1]));u&&(L=j(j([0,-.88,-.46],[0,-.7,-.72],T(.3,.9,o[1])),[.1*i,-1,0],I)),L=j(j(L,[.1*i,-.5,-.87],M),[0,-1,-.22],D*T(-.95,-.7,o[1])),r&&(L=j([0,-1,f?-.06:.04],f?[0,-1,-.25]:L,a));let E=r?0:Math.exp(-(((n-.285)/.02)**2)-((e-.668)/.022)**2),y=r&&f?.85*T(.25,.8,o[2])*T(.165,.185,e)*T(.255,.235,e):0,R=r&&!f?.6*h*T(.2,.24,e)*T(.32,.28,e):0,P=r?T(.062,.05,e):0,U=.06+.08*y0(t*i*21,e*21,n*21),J=Math.max(r&&!a?0:dc(e,n)*a,y,R,.35*P)+U*(r?1-.4*a:.6);return{density:5.4+3.4*(1-a)+.8*u+.6*D+9*P,under:.22,width:.001-2e-4*(1-a)+3e-4*D,lift:.07+.03*x+.05*h*(r?a:0)+.08*P+.05*D,hang:.02+.12*M+.12*D,clump:.36-.2*(1-a)+.1*D+.3*E,length:.0085+(.0195+.006*x+.006*A)*a+.013*h*a*(r&&!f?1:0)+.026*D+.006*M+.009*P,flow:L,paint:Io(Go,Wo,bt(J)),pink:.35*l+.25*M+.2*D,deep:.93-.4*E,stray:.09+.08*D+.3*E,plain:!0}}function pc(t,e,n,o,s,i,r,f){let{at:a,out:l,wide:h}=rc[r>0?0:1],u=i0([e,n,o],s0(a,-1)),m=at(u,l),x=at(u,h),M=e>.047&&m>.004?T(.004,.018,m):0,A=T(.45,1,Math.hypot((m-.042)/.041,x/.0148));if(f===12)return{density:2.4+8*A,under:0,length:.017,width:6e-4,lift:.16,hang:.02,clump:.45,paint:Io(Wo,Go,.4+.6*A),pink:0,deep:.85,stray:.2,lobe:A,flow:wn(l.map((U0,N0)=>(N0?1:r)*(U0-(x>0?.3:-.3)*h[N0]))),plain:!0};if(f===5)return{density:s[1]<-.7?0:26,under:.15,length:.042,width:.0012,lift:.02,hang:.05,clump:.75,flow:[0,-1,.16],paint:Io(Go,Wo,.08+.2*T(.62,.57,t[1])),pink:0,deep:.88,stray:.03,plain:!0};let I=f===11,[D,L,E]=me(xn.axis(r),r,xn.slant),y=i0(t,s0(xn.at(r),-1)),[R,P,U]=[L,E,D].map(U0=>at(y,U0)),J=R<0?Fe.inner:Fe.outer,F=(P>0?Fe.upper:Fe.lower)*(1-Math.min(1,Math.abs(R)/J)**de),B=U>0?Math.hypot(Math.max(0,Math.abs(P)-F),Math.max(0,Math.abs(R)-J)):1,w=T(.03,-.05,o),C=T(.02,.035,e)*T(-.01,-.04,n),k=T(.022,.038,n)*T(-.012,-.035,o)*T(.036,.022,e),O=j([.35*r,.12,-1],[.15*r,-.5,-.86],C);O=j(O,P>0?[.4*r,.8,-.6]:[.3*r,-.8,-.5],T(.014,.002,B));let N=Ja([n,o],ic);O=j(O,[.12*r,o>.09?0:.2,-1],o>.04?T(.012,.004,N):0);let z=.0072+.0055*w+.004*C+.012*k,Y=7e-4+2e-4*w,H=13-3*w,v0=.1+.1*k;z*=(.45+.55*T(0,.014,B))*(1-.35*T(.08,.12,o))*(.4+.6*Math.max(T(.002,.013,N),T(.07,.055,o))),M&&(O=j(O,l.map((U0,N0)=>N0?U0:U0*r),M),z=.0085,Y=7e-4,H=12,v0=.12);let e0=o>.03&&(i===4?s[1]>.45:s[1]<-.8),h0=B*(1-.35*T(0,-.012,R)-.15*T(0,.006,P)),u0=o>.12?Ja([e,n,o],cc):1,w0=o>.12&&n<-.027&&n>-.0512&&i===3?Math.max(0,e-.0012-.1*(n+.05)):1,D0=Math.min(u0,w0+.002),q0=h0<(I?.0046:.009)||e0||D0<.0042||o>.045&&N<.0024,F0=o>.042?T(.0026,9e-4,N):0,T0=Math.max(T(.004,.001,h0),T(.0058,.0034,D0),F0),V=Math.max(T(.0036,.002,u0),.75*F0),vt=Math.max(T(.015,.003,h0),.4*T(.095,.125,o),.9*T(.011,.005,D0));return{density:q0?0:H*(1-.45*vt),under:.26,length:z,width:Y,lift:v0,hang:0,clump:.3+.1*w,flow:wn(O),paint:Io(Go,Wo,.2+.14*y0(t[0]*40,t[1]*40,t[2]*40)+.12*w),pink:.2+.75*vt,deep:.94,stray:.1,plain:!0,moist:T0,dim:V}}function vc(t,e,n,o){if(o!==0&&o!==5&&o!==11&&o!==12)return null;let s=t[0]<0?-1:1,i=n===3||n===4,[,r,f]=i?sc(t):t,a=i?pc(t,Math.abs(t[0])/Vt,r,f,ja(e),n,s,o):mc(Math.abs(t[0]),t[1],t[2],e,n,s),l=y0(t[0]*15+3,t[1]*15,t[2]*11),h=(.45*y0(t[0]*12+7,t[1]*12,t[2]*12)+.35*y0(t[0]*32,t[1]*32+5,t[2]*32))*T(.01,.028,a.length);a.flow=Et(a.flow,e),a.flow=Et(a.flow.map((I,D)=>I+h*(e[(D+1)%3]*a.flow[(D+2)%3]-e[(D+2)%3]*a.flow[(D+1)%3])),e);let u=(3.05/(2.8+2.05*e[1]+.55*e[1]*e[1]))**.6,[m,x,M]=a.paint;a.light=m.map(I=>I*u*(1+.05*l)),a.dark=x.map(I=>I*u*(1+.05*l)),a.mean=M+.05*l,a.lift*=1+.35*l;let A=j(lc(a.dark,a.light,a.mean).map(I=>I*(.72+.2*T(.03,.012,a.length))),hc,a.pink);if(a.skin=[...A,Math.log(a.light[1]/a.dark[1])],a.moist>0){let I=j([.78,.4,.27],[.1,.04,.028],a.dim);a.skin=[...j(A,I,a.moist),a.skin[3]*(1-a.moist)-a.moist]}return o===12&&(a.skin=[...j([.11,.055,.038],[.95,.56,.42],a.lobe),.4]),a}var xc=`${Ee}${To}
// How bare the skin is here, and moist: the nose, the lips, the lids (the style's fourth number, below nought).
float bareness() {
  return vMaterial == 0 || vMaterial == 11 ? smoothstep(0.0, 1.0, -vSkin.w) : 0.0;
}

void dress(inout vec3 n, inout vec4 colour, inout vec4 surface, inout vec2 detailed, inout float relief, inout float ao) {
  if (vMaterial == 0 || vMaterial == 5 || vMaterial == 11 || vMaterial == 12) {
    float bare = bareness();

    // (At its edges none of the colour of what it borders on.)
    colour = uColor[vMaterial];
    surface = uSurface[vMaterial];

    vec3 under = colour.rgb * vSkin.rgb;

    undercoat(colour, detailed, relief);

    // The bare skin of the nose, the lips and the lids: pink, in pebbles, blotched with grey.
    if (bare > 0.0) {
      float pebbles = noise3(vLocal * 800.0) * (1.0 - smoothstep(0.12, 0.4, length(fwidth(vLocal)) * 800.0));
      float blotch = noise3(vLocal * 95.0 + 3.0);

      under *= mix(vec3(1.0), vec3(0.55, 0.52, 0.52), smoothstep(0.55, 0.8, blotch)) * mix(0.75, 1.2, noise3(vLocal * 190.0)) * (0.8 + 0.4 * pebbles);
      colour.rgb = mix(colour.rgb, under, bare);
      surface.x = mix(surface.x, 0.5, bare);
      detailed.x = mix(detailed.x, pebbles, bare);
      relief = mix(relief, 0.0004, bare);
    }
  } else if (vMaterial == 3 && uColor[3].a > 0.9) {
    // The eye, shut: the skin of the lids over the ball, and the line of the lashes where they meet.
    float line = abs(vSkin.y + 0.34 - 0.3 * vSkin.x * vSkin.x);

    colour.rgb *= mix(vec3(0.12, 0.07, 0.05), vec3(1.0), smoothstep(0.05, 0.17, line)) * (0.8 + 0.4 * noise3(vLocal * vec3(300.0, 900.0, 300.0)));
  } else if (vMaterial == 3) {
    // The eye: amber, its fibres running to the bar of the pupil, darker towards its edge; round it the ball is brown. Lit
    // from above through the cornea, so brightest in its lower half, and in the shade of the lid at its top.
    vec2 e = vSkin.xy;
    float r = length(e / vec2(1.0, 0.9));
    vec2 q = max(abs(e) - vec2(0.31, 0.06), 0.0);
    float bar = length(q) - 0.105;
    float a = atan(e.y, e.x);
    float fibres = noise3(vec3(cos(a) * 8.0, sin(a) * 8.0, r * 3.0)) * 0.6 + noise3(vec3(cos(a) * 21.0, sin(a) * 21.0, r * 6.0)) * 0.4;
    vec3 iris = mix(vec3(0.05, 0.024, 0.01), vec3(0.25, 0.125, 0.045), smoothstep(0.0, 0.3, bar) * (0.5 + 0.85 * fibres));

    iris *= (1.0 - 0.85 * smoothstep(0.6, 0.76, r)) * mix(1.5, 0.22, smoothstep(-0.25, 0.46, e.y));
    iris *= smoothstep(-0.012, 0.03, bar);
    colour.rgb *= mix(iris, vec3(0.05, 0.026, 0.018), smoothstep(0.72, 0.8, r)) + vec3(0.003, 0.004, 0.007);
  } else if (vMaterial == 4) {
    // The horns: pale tan and mottled with brown, in fine worn ridges across them, broken here and there and brown in their
    // grooves, with a dark ring for each winter; smooth and the colour of honey towards the tip.
    vec2 round = vec2(cos(vSkin.y * 6.2832), sin(vSkin.y * 6.2832));
    float worn = noise3(vec3(vSkin.x * 90.0, round * 3.5));
    float speck = noise3(vec3(vSkin.x * 520.0, round * 10.0)) * 0.6 + noise3(vec3(vSkin.x * 900.0, round * 26.0)) * 0.4;
    float patches = noise3(vec3(vSkin.x * 38.0, round * 2.2 + 7.0));
    float tip = smoothstep(0.07, 0.17, vSkin.x + 0.03 * (patches - 0.5));
    float far = smoothstep(0.0005, 0.0018, length(fwidth(vLocal)));
    float ring = 0.5 + 0.5 * cos(vSkin.x * 1963.5 + 2.2 * sin(vSkin.x * 107.0));
    float groove = mix((1.0 - ring) * smoothstep(0.2, 0.55, worn), 0.35, far) * (1.0 - tip);
    float stain = smoothstep(0.46, 0.66, speck * 0.62 + patches * 0.38) * (1.0 - tip);

    colour.rgb *= mix(vec3(1.2, 1.16, 1.08), vec3(1.2, 0.93, 0.58), tip) * (0.72 + 0.5 * patches) * mix(vec3(1.0), vec3(0.45, 0.35, 0.27), groove * 0.75)
      * mix(vec3(1.0), vec3(0.55, 0.42, 0.32), smoothstep(0.45, 1.0, abs(round.y) + 0.35 * (speck - 0.5)) * (0.8 - 0.45 * tip))
      * mix(vec3(1.0), vec3(0.4, 0.29, 0.21), stain * 0.75) * mix(vec3(1.0), vec3(0.36, 0.27, 0.21), min(1.0, vSkin.w) * 0.85) * min(1.0, 0.5 + 16.0 * vSkin.x);
    detailed.x = (ring * (1.2 - 2.3 * vSkin.x) * (1.0 - far) + stain * -0.4) * (1.0 - tip) + speck * 0.3;
    relief = 0.0008;
  } else if (vMaterial == 2) {
    // The hooves: horn in rings of growth, golden above and dark and stained where they stand; the dewclaws brown.
    float rings = noise3(vec3(vLocal.x * 30.0, vLocal.y * 420.0, vLocal.z * 30.0));
    float stain = noise3(vLocal * vec3(260.0, 90.0, 260.0));
    float clean = smoothstep(0.007, 0.021, vLocal.y + 0.016 * (stain - 0.5)) * (vLocal.y > 0.05 ? 0.35 + 0.4 * stain : 1.0);

    colour.rgb *= min(1.0, vSkin.b) * (0.75 + 0.5 * rings) * mix(vec3(0.3, 0.26, 0.22), vec3(1.25, 1.2, 1.08), clean);
    detailed.x = rings;
    relief = 0.0004;
  } else if (vMaterial == 7) {
    colour.rgb *= 0.35;
  } else if (vMaterial == 10) {
    // The rims of the lids (which are not seen when it is shut).
    colour.rgb = uColor[3].a > 0.9 ? uColor[3].rgb : colour.rgb * min(1.0, vSkin.b);
  }
}

// What its wet eyes mirror, and its nose, its lips and the rims of the lids a little.
vec3 finish(vec3 n, vec3 v, float shadow) {
  float wet = vMaterial == 3 || vMaterial == 10 ? 1.0 : bareness() * min(1.0, vSkin.b * 1.6);

  if (wet < 0.01 || (vMaterial == 3 && uColor[3].a > 0.9)) {
    return vec3(0.0);
  }

  float eye = vMaterial == 3 ? 1.0 : 0.0;
  vec4 m = mirrors(n, v, eye);
  vec3 sky = irradiance(vec3(0.0, 1.0, 0.0)) / PI * vec3(0.75, 0.95, 1.3);

  m.x *= 1.0 - 0.85 * eye * smoothstep(0.15, 0.45, vSkin.y);
  return wet * (sky * m.x * mix(0.003 + 0.04 * m.w, 0.018 + 0.8 * m.w, eye) + vec3(1.0, 0.98, 0.95) * (m.y * mix(0.02, 2.0, eye) + m.z * mix(0.012, 1.7, eye)));
}
`;var dt={neck:2,head:3,jaw:4,tail:15,root:Ho[1][2].slice(1),poll:i0(Ho[2][2],s0(Ho[1][2],-1)).slice(1),mouth:i0(Mn(0,-.047,.135),s0(Ho[2][2],-1)).slice(1),coat:(t,e=vn)=>Eo(t,vc,e,9,vn*io),create(t,e,n){let o=Ao(t,n,vn),s=Z0(t,e,{skin:xc,coat:!0,hair:o});return s.skeleton(Ho),s.hair=o,s},dress(t,e,n=!1){let o=e?.85:1,s=[o,o,o];t.hair.dim(o),[0,5,11,12].forEach(i=>t.material(i,{color:s,roughness:1})),t.material(2,{color:[.62,.36,.15],roughness:.6}),t.material(3,n?{color:[1.5*o,.95*o,.66*o],roughness:1}:{color:s,roughness:.5,glow:e?.12:0}),t.material(4,{color:[1.02*o,.63*o,.35*o],roughness:.42}),t.material(7,{color:[.2,.05,.06],roughness:.6}),t.material(9,{color:[.7,.62,.42],roughness:.4}),t.material(10,{color:[.3*o,.13*o,.1*o],roughness:.5})}};var gc=2*Math.PI,Q0=(t,e,n)=>Math.min(n,Math.max(e,t)),Lo=t=>t*t*(3-2*t),Ko=(t,e,n)=>{let o=t-e;return o-=Math.round(o),Math.exp(-(o/n)*(o/n))},ze=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],Va=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],Yt=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],ke=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],fo=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],Do=t=>Yt(t,1/(Math.hypot(t[0],t[1],t[2])||1));function $a([t,e,n],o){let s=Math.cos(o),i=Math.sin(o),r=1-s;return[s+t*t*r,t*e*r-n*i,t*n*r+e*i,e*t*r+n*i,s+e*e*r,e*n*r-t*i,n*t*r-e*i,n*e*r+t*i,s+n*n*r]}function wc(t,e){let n=new Array(9);for(let o=0;o<3;o++)for(let s=0;s<3;s++)n[o*3+s]=t[o*3]*e[s]+t[o*3+1]*e[3+s]+t[o*3+2]*e[6+s];return n}function Mc(t,e,n,o){let s=ze(t,e),i=ze(n,o),r=new Array(9);for(let f=0;f<3;f++)for(let a=0;a<3;a++)r[f*3+a]=n[f]*t[a]+o[f]*e[a]+i[f]*s[a];return r}var yc=(t,e)=>{let n=[e[0]-t[3],e[1]-t[7],e[2]-t[11]];return[t[0]*n[0]+t[4]*n[1]+t[8]*n[2],t[1]*n[0]+t[5]*n[1]+t[9]*n[2],t[2]*n[0]+t[6]*n[1]+t[10]*n[2]]},bc=(t,e)=>[t[0]*e[0]+t[4]*e[1]+t[8]*e[2],t[1]*e[0]+t[5]*e[1]+t[9]*e[2],t[2]*e[0]+t[6]*e[1]+t[10]*e[2]];function Xa(t,{parent:e,upper:n,lower:o},s,i,r,f,a=0){let l=k=>[k[0]*i,k[1],k[2]],h=l(s.shoulder),u=l(s.elbow),m=ke(l(s.wrist),Yt(l(s.along),s.grip)),x=Math.hypot(...fo(u,h)),M=Math.hypot(...fo(m,u)),A=Do(fo(u,h)),I=Do(ze(A,[0,0,1])),D=t.bone(e),L=yc(D,r),E=bc(D,f),y=fo(L,h),R=Q0(Math.hypot(...y),Math.abs(x-M)+.001,x+M-1e-4),P=Do(y),U=fo(E,Yt(P,Va(E,P)));Math.hypot(...U)<1e-6&&(U=fo([0,-1,0],Yt(P,-P[1]))),U=Do(U);let J=Math.acos(Q0((x*x+R*R-M*M)/(2*x*R),-1,1)),F=ke(Yt(P,Math.cos(J)),Yt(U,Math.sin(J))),B=Do(fo(ke(h,Yt(P,R)),ke(h,Yt(F,x)))),w=Do(ze(U,P)),C=Math.acos(Q0(Va(F,B),-1,1));t.orient(n,Mc(A,I,F,w)),t.orient(o,wc($a(I,C),$a(A,a)))}function Qa(t,e,n,o){let[s,i]=[Math.hypot(...n),Math.hypot(...o)],r=Q0(Math.hypot(t,e),Math.abs(s-i)+.001,s+i-1e-4),f=Math.atan2(e,t),a=f-Math.acos(Q0((s*s+r*r-i*i)/(2*s*r),-1,1)),l=Math.atan2(r*Math.sin(f)-s*Math.sin(a),r*Math.cos(f)-s*Math.cos(a)),h=a-Math.atan2(n[1],n[0]);return[h,l-Math.atan2(o[1],o[0])-h]}function yn(t,e,n,o,s=0){let i=Q0(Math.hypot(t,e),.05,n+o-1e-4),r=Math.atan2(-e,-t),f=Math.acos(Q0((n*n+i*i-o*o)/(2*n*i),-1,1)),a=r-f,l=Math.PI-Math.acos(Q0((n*n+o*o-i*i)/(2*n*o),-1,1));return[a,l,-(a+l)+s]}function Za(t,e,n,o){return[-n*Math.cos(t)-o*Math.cos(t+e),-n*Math.sin(t)-o*Math.sin(t+e)]}function ts(t,e,n=0){let o=[t,t+Math.PI].map(s=>{let i=(s/gc%1+1)%1,r=Ko(i,.72,.13),f=-(.38*Math.cos(s)+.02+.55*n*r)*e,a=(.1+.25*Ko(i,.12,.06)+(1.05+.9*n)*r)*e,l=(-.28*Ko(i,0,.045)+.45*Ko(i,.62,.06)-.12*Ko(i,.82,.08))*e;return{hip:f,knee:a,foot:l,swing:.3*Math.cos(s)*e}});return{legs:o,arms:o.map(s=>s.swing),elbows:o.map(s=>.25+.3*Math.max(0,-s.swing)),twist:.08*Math.sin(t)*e}}var Ya={up:[[.03,.5],[.54,.98],[.2,.86],[.12,.86]],down:[[.03,.62],[.38,.94],[.14,.8],[.24,.94]]};function os(t,{far:e,rise:n,rail:o,leg:s}){let[i,r,f,a]=s,l=(L,E)=>Lo(Q0((t-L)/(E-L),0,1)),[h,u,m,x]=n<0?Ya.down:Ya.up,M=e*l(m[0],m[1]),A=[[h,0,.07],[u,.6,.17]].map(([[L,E],y,R])=>{let P=Q0((t-L)/(E-L),0,1),U=Lo(Q0(P/.36,0,1)),J=Lo(Q0((P-.6)/.4,0,1)),F=y*l(L-.22,L)*(1-U),B=Math.max(o.high,n)+R;return{z:e*Lo(Q0((P-x[0])/(x[1]-x[0]),0,1))+.17*(1-Math.cos(F)),y:r+.17*Math.sin(F)+B*U*(1-J)+n*J,pitch:F+(y+.12)*U*(1-J)-.1*Math.sin(Math.PI*J)}}),I=.985*(f+a),D=A.reduce((L,E)=>{let y=E.y+Math.sqrt(Math.max(0,I**2-(E.z-M)**2)),R=Math.max(0,.05-Math.abs(L-y))/.05;return Math.min(L,y)-.0125*R*R},i+n*l(.2,.9));return{hips:M,height:D,legs:A.map(L=>yn(L.y-D,L.z-M,f,a,L.pitch))}}function bn(t,e=.62){let n=(t%1+1)%1;if(n<e)return[1-2*n/e,0];let o=(n-e)/(1-e);return[-1+2*Lo(o),Math.sin(Math.PI*o)]}function Te(t){let e=t<.22?Math.sin(Math.PI/2*(t/.22)):t<.3?1-(t-.22)/.08:t>.86?Math.sin(Math.PI*((t-.86)/.14))*.6:0,n=Q0((t-.22)/.64,0,1);return{crouch:e,flight:Lo(n),height:Math.sin(Math.PI*n),tuck:Math.sin(Math.PI*Q0((t-.25)/.45,0,1)),push:Math.sin(Math.PI*Q0((t-.18)/.3,0,1)),land:Math.sin(Math.PI*Q0((t-.6)/.35,0,1))}}var Jo=1024,En=11,es=16,Ce=(t,e)=>(t[0]-e[0])**2+(t[1]-e[1])**2+(t[2]-e[2])**2,Ec=`${ct}
in vec2 vUv;
out vec4 outColor;

float hash(float n) {
  return fract(sin(n * 12.9898 + 4.1) * 43758.5453);
}

vec2 heading(float a) {
  return vec2(sin(a), cos(a));
}

// How far p is from a stalk from a to b.
float stalk(vec2 p, vec2 a, vec2 b) {
  return length(p - a - (b - a) * clamp(dot(p - a, b - a) / dot(b - a, b - a), 0.0, 1.0));
}

void main() {
  vec2 cell = floor(vUv * vec2(4.0, 2.0));
  vec2 p = (fract(vUv * vec2(4.0, 2.0)) - vec2(0.5, 0.0)) * vec2(1.1, 2.0);
  bool oak = cell.y < 0.5;
  float id = cell.x * 137.0 + cell.y * 571.0;

  outColor = vec4(0.5, 0.5, 0.5, 0.0);

  for (int i = 0; i < 132; i++) {
    float j = float(i % 11);
    float layer = float(i / 11);
    float side = mod(j, 2.0) * 2.0 - 1.0;
    float h = id + j * 7.0;
    // The shoot: it leaves the stem at its root; the last one goes on where the stem ends.
    float at = 0.12 + 0.126 * j;
    vec2 root = vec2(0.07 * sin(at * 2.3 + id), at);
    float a = j > 9.5 ? 0.3 * (hash(h) - 0.5) : side * (1.0 - 0.045 * j + 0.4 * (hash(h) - 0.5));
    float reach = 0.35 - 0.15 * hash(h + 1.3);
    float t = (layer + 1.0) / 12.0;

    if (layer == 6.0) {
      // Its wood, over half of the leaves and under the others.
      float d = min(stalk(p, root, root + heading(a) * reach) - 0.007, stalk(p, root, vec2(0.07 * sin((at - 0.126) * 2.3 + id), at - 0.126)) - 0.013 + 0.0008 * j);
      float cover = clamp(0.5 - d * 60.0, 0.0, 1.0);

      outColor = mix(outColor, vec4(0.5, 0.5, 0.0, max(outColor.a, cover)), step(0.5, cover));
    }

    float k = id + float(i) * 3.1;
    float size = (oak ? 0.2 : 0.18) * (0.75 + 0.45 * hash(k));
    vec2 q = p - root - heading(a) * reach * pow(t, 0.8);

    if (dot(q, q) > size * size * 1.3) {
      continue;
    }

    a += (mod(layer, 2.0) * 2.0 - 1.0) * (0.95 - 0.6 * t) + (hash(k + 0.53) - 0.5) * 1.1;

    vec2 along = heading(a);
    vec2 aside = vec2(along.y, -along.x);
    float y = dot(q, along) / size;
    float x = dot(q, aside) / size;
    float across = abs(x);
    float s = clamp(y - (oak ? 0.35 : 0.1) * across, 0.0, 1.0);
    float wide = 0.3 * pow(max(sin(3.14159 * pow(s, oak ? 1.35 : 0.85)), 0.0), 0.8);

    wide *= oak ? 1.0 - 0.4 * (0.5 + 0.5 * cos(27.0 * s + 0.75)) * smoothstep(1.0, 0.8, s) : 0.95;

    float inside = min(max(wide, y < 0.3 ? 0.02 : -1.0) - across, min(y + 0.12, 1.0 - y)) * size;
    float cover = clamp(0.5 + inside * 45.0, 0.0, 1.0);

    outColor.b = mix(outColor.b, min(outColor.b, 0.2), 0.65 * smoothstep(-0.05, 0.0, inside));

    if (cover > 0.0) {
      vec2 own = vec2(hash(k + 0.41), hash(k + 0.67)) - 0.5;
      vec2 shoot = vec2(hash(h + 0.2), hash(h + 0.8)) - 0.5;
      vec2 tilt = along * (0.6 * y - 0.01) + aside * sign(x) * 0.25 + own * 1.8 + shoot * 0.9;
      float vein = abs(fract((y - 0.55 * across) * 5.0) - 0.5);
      float tone = (0.34 + 0.86 * hash(k + 0.87)) * (0.58 + 0.42 * t) + 0.14 * smoothstep(0.03, 0.006, across) + 0.05 * smoothstep(0.42, 0.5, vein);

      outColor.rgb = mix(outColor.rgb, vec3(clamp(tilt, -1.0, 1.0) * 0.5 + 0.5, tone), smoothstep(0.35, 0.6, cover));
      outColor.a = cover < 0.5 ? max(outColor.a, cover) : cover;
    }
  }
}
`,ss=`
uniform vec4 uPlace;
uniform vec4 uTurn;
`,rs=`${ss}
vec3 turned(vec3 p) {
  return vec3(p.x * uTurn.x + p.z * uTurn.y, p.y, p.z * uTurn.x - p.x * uTurn.y);
}

vec3 placed(vec3 p) {
  return uPlace.xyz + turned(p + vec3(uTurn.z * p.y * p.y, 0.0, 0.0)) * uPlace.w;
}

float wind() {
  return uCamera.w * (1.0 - uMisc.y);
}

vec3 swayed(vec3 p) {
  float t = wind();

  return (p.y * p.y + 2.0 * dot(p.xz, p.xz)) * uPlace.w * 0.006 * vec3(sin(t * 0.9 + uPlace.x) + 0.5 * sin(t * 2.3 + 5.0 * p.z),
    0.4 * sin(t * 1.7 + 6.0 * p.x), 0.7 * sin(t * 1.1 + uPlace.z + 4.0 * p.x));
}
`,cs=`${ss}
void writeMisty(vec3 color, float alpha, vec3 world) {
  writeColor(mix(uFog.rgb, color, exp(-uFog.w * length(uCamera.xyz - world))), alpha);
  outColor.rgb = mix(outColor.rgb, uFog.rgb / (1.0 + max(max(uFog.r, uFog.g), uFog.b)),
    min(0.8, uTurn.w * (0.4 + 2.5 * exp(-6.0 * max(world.y - uPlace.y, 0.0)))));
}
`,ns=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aPlace;
layout(location = 4) in vec4 aFace;
layout(location = 5) in vec4 aOpen;
layout(location = 6) in vec4 aKind;
${rs}
uniform vec2 uWide;
out vec3 vWorld;
out vec3 vRest;
out vec2 vUv;
out vec2 vAt;
out vec3 vAcross;
out vec3 vAlong;
out vec3 vFace;
flat out vec4 vOpen;
flat out vec4 vKind;

void main() {
  float y = aPosition.y;
  float whole = aPlace.w * uPlace.w * uWide.x;
  float size = whole * clamp(10.0 - 10.0 * float(gl_InstanceID) * uWide.y, 0.0, 1.0);
  vec3 rest = placed(aPlace.xyz);
  vec3 along = normalize(turned(aFace.xyz));
  vec3 across = normalize(cross(along, abs(along.y) < 0.95 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
  vec3 aside = cross(across, along);
  float roll = aFace.w + (y - 0.5) * (aKind.w - 0.5) * 1.6;
  vec3 face = aside * cos(roll) + across * sin(roll);
#ifdef SHADOW
  vec3 eye = uLightDir.xyz;
#else
  vec3 eye = normalize(uCamera.xyz - rest);
#endif

  eye = normalize(eye - along * dot(eye, along));
  // (One that shows its edge all the same would be a line: it shrinks to nothing, towards the foot of its stem.)
  size *= smoothstep(0.04, 0.2, abs(dot(aside * cos(aFace.w) + across * sin(aFace.w), eye)));
  face = normalize(face + eye * dot(face, eye));
  across = cross(along, face);
  vFace = face;
  vAcross = across;
  vAlong = along;
  vOpen = vec4(normalize(turned(aOpen.xyz)), aOpen.w);
  vKind = aKind;
  vAt = vec2(aPosition.x, y * 2.0 - 1.0);
  vUv = (vec2(mod(aKind.x, 4.0), floor(aKind.x * 0.25)) + vec2(aPosition.x * 0.5 + 0.5, 0.02 + 0.96 * y)) * vec2(0.25, 0.5);
  vRest = rest - along * whole * 0.5 + size * (along * y + across * aPosition.x * 0.25 + face * aPosition.z * 0.14 - vec3(0.0, 0.12 * y * y, 0.0));
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(vRest, 1.0);
#else
  vWorld = vRest + swayed(aPlace.xyz) + face * size * 0.05 * sin(wind() * (2.2 + aKind.w) + aKind.w * 40.0) * (y + aPosition.x * 0.5);
  gl_Position = uViewProj * vec4(vWorld, 1.0);
#endif
}
`,is=`
uniform sampler2D uSprays;

float cut(float a, vec2 uv) {
  float level = max(0.0, log2(length(fwidth(uv)) * ${(Jo/Math.SQRT2).toFixed(1)}));

  return clamp((a * (1.0 + 0.04 * level) - 0.5) / max(fwidth(a), 0.12) + 0.5, 0.0, 1.0);
}
`,Ac=`
in vec2 vUv;
${is}
void main() {
  if (cut(texture(uSprays, vUv).a, vUv) < 0.5) {
    discard;
  }
}
`,Fc=`
in vec3 vWorld;
in vec3 vRest;
in vec2 vUv;
in vec2 vAt;
in vec3 vAcross;
in vec3 vAlong;
in vec3 vFace;
flat in vec4 vOpen;
flat in vec4 vKind;
uniform vec3 uLeaf;
uniform vec3 uYoung;
uniform vec3 uBark;
uniform vec3 uRim;
uniform float uHard;
${is}${cs}
float sunAt(vec3 p, float seen) {
  vec3 c = (uLightViewProj * vec4(p + uLightDir.xyz * 0.016, 1.0)).xyz * 0.5 + 0.5;

  if (uShadow.z < 0.5 || min(min(c.x, c.y), 1.0 - max(max(c.x, c.y), c.z)) <= 0.0) {
    return smoothstep(0.2, 0.6, seen);
  }

  float a = ign(gl_FragCoord.xy) * 6.2831853;
  vec2 r = vec2(cos(a), sin(a)) * uShadow.x * 1.4;
  vec2 q = vec2(-r.y, r.x) * 0.6;

  return 0.25 * (texture(uShadowMap, vec3(c.xy + r, c.z)) + texture(uShadowMap, vec3(c.xy - r, c.z))
    + texture(uShadowMap, vec3(c.xy + q, c.z)) + texture(uShadowMap, vec3(c.xy - q, c.z)));
}

void main() {
  vec4 spray = texture(uSprays, vUv, -0.9);
  float alpha = cut(spray.a, vUv);

  if (alpha < mix(0.1, 0.5, uHard)) {
    discard;
  }

  vec3 v = normalize(uCamera.xyz - vWorld);
  vec3 l = uLightDir.xyz;
  vec3 open = vOpen.xyz;
  float seen = vOpen.w;
  // The side of the leaf that is seen; the spray bends back towards its sides and its end.
  vec2 tilt = (spray.rg * 2.0 - 1.0) * 1.3 + vec2(0.2, 0.45) * vAt;
  vec3 n = normalize(vAcross * tilt.x + vAlong * tilt.y + vFace * 0.8);

  n *= dot(n, v) < 0.0 ? -1.0 : 1.0;

  vec3 albedo = mix(uBark * 0.6, mix(uLeaf, uYoung, vKind.z) * spray.b * vKind.y, smoothstep(0.02, 0.15, spray.b));
  float facing = dot(n, l);
  float form = smoothstep(-0.7, 0.5, dot(open, l));
  vec3 sun = uLightColor.rgb * uLightDir.w * sunAt(vRest, seen);
  vec3 color = sun * mix(0.22, 0.7, form) * albedo * (facing > 0.0 ? vec3(facing) : vec3(1.0, 0.94, 0.23) * -facing);

  color += irradiance(normalize(open + n * 0.7)) * albedo * 0.235 * pow(vec3(0.21 + 0.79 * seen), vec3(0.76, 0.9, 0.6));
  color += sun * form * max(facing, 0.0) * D_GGX(max(dot(n, normalize(l + v)), 0.0), 0.24) * 0.03;
  color += irradiance(reflect(-v, n)) * seen * (0.002 + 0.03 * pow(1.0 - max(dot(n, v), 0.0), 5.0));
  // The point lights, as the shared shader has them.
  for (int i = 0; i < int(uFloor.w); i++) {
    vec4 lamp = uPoint[2 * i];
    vec3 to = lamp.xyz - vWorld;
    float d2 = dot(to, to);
    float window = max(1.0 - (d2 * d2) / (lamp.w * lamp.w * lamp.w * lamp.w), 0.0);

    color += albedo / PI * uPoint[2 * i + 1].rgb * (0.5 + 0.5 * dot(n, to) / sqrt(d2)) * window * window / (d2 + 1.0);
  }

  color += uRim * pow(1.0 - max(dot(open, v), 0.0), 2.0) * seen * 0.5 * max(n.y + 0.4, 0.0);
  writeMisty(color, mix(alpha, 1.0, uHard), vWorld);
}
`,kc=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec4 aBark;
${rs}
out vec3 vWorld;
out vec3 vNormal;
out vec4 vBark;

void main() {
  vNormal = turned(aNormal);
  vBark = aBark;
  vWorld = placed(aPosition);
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(vWorld, 1.0);
#else
  vWorld += swayed(aPosition);
  gl_Position = uViewProj * vec4(vWorld, 1.0);
#endif
}
`,zc=`
in vec3 vWorld;
in vec3 vNormal;
in vec4 vBark;
uniform vec3 uBark;
uniform vec3 uRim;
${cs}
vec2 hash22(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.103, 0.0973));

  q += dot(q, q.yzx + 33.33);
  return fract((q.xx + q.yz) * q.zy);
}

float furrow(vec2 p, float around) {
  float one = 9.0;
  float two = 9.0;

  for (int k = 0; k < 9; k++) {
    vec2 c = floor(p) + vec2(k % 3 - 1, k / 3 - 1);
    float l = length(c + 0.1 + 0.8 * hash22(vec2(mod(c.x, around), c.y)) - p);

    two = min(two, max(one, l));
    one = min(one, l);
  }

  return 1.0 - smoothstep(0.0, 0.26, two - one);
}

void main() {
  vec3 smoothly = normalize(vNormal);
  vec3 n = smoothly;
  vec3 v = normalize(uCamera.xyz - vWorld);
  float around = floor(vBark.z + 0.5);
  float angle = vBark.x * 6.2831853 / around;
  vec2 q = vec2(vBark.x, vBark.y * 19.0);
  float fine = 1.0 - smoothstep(0.3, 0.8, max(fwidth(q.x), fwidth(q.y)));
  vec2 wild = (hash22(floor(q * vec2(5.0, 24.0))) - 0.5) * fine;

  q.x += 0.35 * sin(q.y * 2.6 + 1.7 * sin(q.y * 0.9 + angle)) + 0.12 * sin(q.y * 11.0 + 9.0 * angle);

  float ridge = mix(0.7, 1.0 - (0.6 + 0.4 * sin(4.0 * angle + 2.0 * sin(q.y * 1.7))) * furrow(q, around) - 0.22 * furrow(q * vec2(3.0, 5.0), around * 3.0), fine);
  float high = ridge + 0.08 * wild.y;
  vec3 dx = dFdx(vWorld);
  vec3 dy = dFdy(vWorld);
  vec3 r1 = cross(dy, n);
  vec3 r2 = cross(n, dx);
  float det = dot(dx, r1);

  if (abs(det) > 1e-12) {
    n = normalize(n - 0.003 * uPlace.w * clamp((dFdx(high) * r1 + dFdy(high) * r2) / det, -300.0, 300.0));
  }

  Material m;

  m.albedo = uBark * mix(0.22, 1.05, ridge) * (1.0 + 0.45 * wild.x) * mix(vec3(1.0), vec3(0.5, 0.75, 0.2), 0.25 * smoothstep(0.1, 0.8, n.y + 0.4 * sin(2.0 * angle + q.y * 0.6)));
  m.roughness = 0.9;
  m.metalness = 0.0;
  m.emissive = vec3(0.0);
  m.ao = vBark.w * mix(0.55, 1.0, ridge);

  vec3 color = shade(m, vWorld, n, v, shadowAt(vWorld, smoothly) * mix(0.6, 1.0, ridge));

  writeMisty(color + uRim * pow(1.0 - max(dot(smoothly, v), 0.0), 3.0) * vBark.w, 1.0, vWorld);
}
`,Fn={middle:.34,up:.535,down:.05,wide:.44,hollow:.02,masses:100,mass:.09,clumps:5,clump:.042,sprays:18,spray:.05,core:1500,dense:6.2,step:.028,twig:92e-5,taper:1.95,kinds:0},An={middle:.17,up:.63,down:.11,wide:.64,hollow:0,masses:44,mass:.16,clumps:5,clump:.085,sprays:12,spray:.115,core:420,dense:4.5,step:.05,twig:.0028,taper:2.5,kinds:4};function as(t,e,n){let o=[];for(let s=0;s<t;s++){let i=-1;for(let r=0;r<e;r++){let f=n(s),a=o.reduce((l,h,u)=>u<s?Math.min(l,Ce(f.at,h.at)):l,9);a>i&&(i=a,o[s]=f)}}return o}function*Tc(t,e){let{middle:n,up:o,down:s,wide:i,clump:r,step:f}=t,a=Mo(e),l=()=>{let F=a()*2-1,B=a()*2*Math.PI,w=Math.sqrt(1-F*F);return[Math.cos(B)*w,F,Math.sin(B)*w]},h=(...F)=>I0(F.reduce((B,[w,C])=>i0(B,s0(w,C)),[0,0,0])),u=[0,1,0],m=([F,B,w])=>{let C=B>0?2.25:5;return(1+.13*(1-B*B)*y0(F*1.7+e,B*1.7,w*1.7))*((Math.hypot(F,w)/i)**C+(Math.abs(B)/(B>0?o:s))**C)**(-1/C)},x=as(t.masses,20,F=>{let B=F?l():u,w=t.mass*(.75+.5*a()),[C,k,O]=s0(B,m(B)*(F%4?1:.5));return{at:[C,n+k+(k<0?t.hollow*(1-(C*C+O*O)/i**2):0),O],out:B,size:w}}),M=as(t.masses*t.clumps,6,F=>{let{at:B,out:w,size:C}=x[F%x.length],k=h([l(),1],[w,.7],[u,.35]);return{at:i0(B,s0([k[0],k[1]*.8,k[2]],C)),out:k,size:r*(.75+.5*a())}}).filter(({at:F})=>F[1]>r*.35),A=Array.from({length:12},(F,B)=>{let w=1-(2*B+1)/12,C=Math.sqrt(1-w*w);return[Math.cos(B*2.39996)*C,w,Math.sin(B*2.39996)*C]}),I=A.reduce((F,[,B])=>F+.62+.38*B,0),D=new Float64Array(x.length*4),L=([F,B,w])=>{let C=0,[k,O,N]=[0,.001,0];x.forEach(({at:z,size:Y},H)=>{let[v0,e0,h0]=[z[0]-F,z[1]-B,z[2]-w];D[H*4]=v0,D[H*4+1]=e0,D[H*4+2]=h0,D[H*4+3]=v0*v0+e0*e0+h0*h0-(Y*1.15)**2});for(let z=0;z<12;z++){let[Y,H,v0]=A[z],e0=0;for(let u0=0;u0<D.length;u0+=4){let w0=D[u0]*Y+D[u0+1]*H+D[u0+2]*v0,D0=w0*w0-D[u0+3];if(D0>0){let q0=Math.sqrt(D0);e0+=Math.max(0,w0+q0)-Math.max(0,w0-q0)}}let h0=Math.exp(-t.dense*e0)*(.62+.38*H);C+=h0,k+=Y*h0,O+=H*h0,N+=v0*h0}return{seen:C/I,way:I0([k,O,N])}},E=[],y=(F,B,w,C,k,O,N,z)=>{let Y=I0(st(w,Math.abs(w[1])<.95?u:[1,0,0]));E.push([...F,t.spray*B,...w,Math.atan2(at(C,Y),at(C,st(Y,w))),...k,Math.max(.03,O),t.kinds+a.int(4),N,z,a()])};yield;for(let{at:F,out:B,size:w}of M){for(let C=0;C<t.sprays;C++){let k=h([l(),1],[B,.45],[u,.4]),O=a(),[N,z,Y]=i0(s0(k,2),s0(F,40)),H=w*(.2+.85*Math.sqrt(O))*(1+.2*y0(N,z,Y)),v0=i0(F,s0([k[0],k[1]*.7,k[2]],H)),{seen:e0,way:h0}=L(v0),u0=e0*(.55+.45*Math.min(1,Math.max(0,.6+.7*k[1])))*(.5+.5*O);y(v0,.75+.5*a(),h([k,.15+.85*O**2],[l(),1]),h([k,.7],[u,.45],[l(),.5]),h([h0,.7],[k,.8]),u0,1.25+.2*a(),a()**2)}yield}let R=[],P=(F,B)=>R.push({at:F,parent:B,load:0})-1;if(t===Fn){for(let F=0;F<13;F++)P([.004*Math.sin(F*.8+e),F*.0165-.02,.004*Math.cos(F*.7+e)],F-1);for(let F=0;F<6;F++)for(let B=1,w=12-F%3;B<=8;B++){let C=F?1.05+.4*(F*.37%1)-.115*B:1.45,k=[Math.cos(F*2.4+e)*Math.cos(C),Math.sin(C),Math.sin(F*2.4+e)*Math.cos(C)];w=P(i0(R[w].at,s0(h([k,1],[l(),.25]),f)),w)}}else for(let F=0;F<7;F++){let[B,w]=[Math.cos(F*2.4+e),Math.sin(F*2.4+e)];P([B*.12,.06,w*.12],P([B*.05,-.05,w*.05],-1))}let U=M.flatMap(({at:F,size:B})=>[0,.9].map(w=>({at:i0(F,s0(l(),w*B)),node:0,d:9})));for(let F=0,B=0;F<80&&U.length;F++){let w=new Map;U.forEach(C=>{for(let k=B;k<R.length;k++){let O=Ce(C.at,R[k].at);O<C.d&&(C.d=O,C.node=k)}w.set(C.node,i0(w.get(C.node)||[0,0,0],I0(i0(C.at,s0(R[C.node].at,-1)))))}),B=R.length,w.forEach((C,k)=>P(i0(R[k].at,s0(h([I0(C),1],[l(),.35]),f)),k)),U=U.filter(C=>C.d>(f*1.4)**2||P(C.at,C.node)<0),yield}for(let F=R.length-1;F>=0;F--){let{load:B,parent:w}=R[F],C=R[w];R[F].r=Math.max(t.twig,B**(1/t.taper)),C&&(C.load+=R[F].r**t.taper,C.next=C.next&&C.next.r>=R[F].r?C.next:R[F])}let J=R.filter(({at:F,r:B})=>B<t.twig*6&&F[1]>r*2);for(let F=0;F<t.core;F++){let{at:B}=J[a.int(J.length)],w=F%2,C=i0(B,[0,-n,0]),k=h([I0(C),.3],[l(),1]),O=w?i0([0,n,0],s0(C,.55+.35*a())):i0(B,s0(k,t.spray*.5)),{seen:N,way:z}=L(O);y(O,w?1.8:1.2,k,h([I0(C),.8],[l(),1]),z,N*(w?.6:.8),1.15,0),F%32===0&&(yield)}for(let F=E.length-1;F>0;F--){let B=a.int(F+1);[E[F],E[B]]=[E[B],E[F]]}return{sprays:new Float32Array(E.flat()),wood:yield*Cc(R,L)}}function*Cc(t,e){let n=[],o=[],s=[],i=new Map;for(let a of t){let l=t[a.parent];if(l&&l.next===a)continue;let h=l?[{at:l.at,r:a.r}]:[],u=a.r>.016?26:a.r>.005?8:a.r>.0025?5:3,m=Math.max(4,Math.round(a.r*805)),x=0,M=null;for(let A=a,I=0;A;A=A.next)I=Math.max(A.r,I*(l||A.at[1]>.18?.86:.99)),h.push({at:A.at,r:I});h.forEach(({at:A,r:I},D)=>{let L=h[Math.max(0,D-1)].at,E=h[Math.min(h.length-1,D+1)].at,y=i0(s0(A,.5),s0(i0(L,E),.25)),R=I0(i0(E,s0(L,-1)));M=M||(Math.abs(R[1])<.9?[0,1,0]:[1,0,0]),M=I0(i0(M,s0(R,-at(M,R))));let P=st(R,M),U=l?0:Math.exp(-Math.max(0,y[1])/.042),J=l?0:Math.exp(-(((y[1]-.18)/.05)**2)),F=l?Math.min(l.r,I*(1+.7*Math.exp(-Math.sqrt(Ce(y,l.at))/(.9*l.r)))):I,{seen:B}=e(y),w=Math.round(Math.log(I)/Math.log(1.5));x+=Math.sqrt(Ce(A,L)),i.has(w)||i.set(w,[]);for(let C=0;C<=u;C++){let k=C/u*2*Math.PI,O=i0(s0(M,Math.cos(k)),s0(P,Math.sin(k))),N=U*(.85+(.35*Math.cos(3*k+1)+.3*Math.cos(5*k+2))*U);if(n.push(...i0(y,s0(O,F*(1+N+.2*J+.12*y0(O[0]*1.6,y[1]*14,O[2]*1.6+a.r*900))))),o.push(...I0(i0(O,[0,U*.6,0]))),s.push(C/u*m,x,m,B*(1-.6*U)),D&&C){let z=n.length/3-1,Y=z-u-1;i.get(w).push(Y-1,Y,z-1,Y,z,z-1)}}}),yield}let r=[...i].sort((a,l)=>l[0]-a[0]),f=0;return{positions:new Float32Array(n),normals:new Float32Array(o),extra:new Float32Array(s),indices:new Uint32Array(r.flatMap(([,a])=>a)),upTo:r.map(([a,l])=>[1.5**a,f+=l.length])}}var Ic={positions:new Float32Array([-1,0,0,1,0,0,-1,.5,1,1,.5,1,-1,1,0,1,1,0]),normals:new Float32Array(18),indices:new Uint16Array([0,1,3,0,3,2,2,3,5,2,5,4]),extra:null};function*ls(){let t=[];for(let e of[Fn,An])for(let n=0;n<2;n++)t.push({shape:e,...yield*Tc(e,e.kinds*2+3+n)});return t}function fs(t,{trees:e,bushes:n},o){let{gl:s}=t,i=(u,m,x,M,A,I,D=0)=>({model:o.filter(L=>L.shape===u)[m%2],place:x,turn:[Math.cos(M)*A,Math.sin(M)*A,I,D],bushy:u===An}),r=[...e.map(([u,m,x,M,A,I,D],L)=>i(Fn,L,[u,m,x,M],I,.93+.1*(L*.37%1),A,D)),...n.map(([u,m,x,M,A],I)=>i(An,I,[u,m,x,M*1.3],I*2.4,.85+.35*(I*.41%1),0,A))],f={},a=new Float32Array(3),l=null;function h(){s.activeTexture(s.TEXTURE0+En);let u=ht(s,{width:Jo,height:Jo,internalFormat:s.RGBA8,format:s.RGBA,type:s.UNSIGNED_BYTE,filter:s.LINEAR_MIPMAP_LINEAR}),m=Kt(s,u),{program:x}=_t(s,Ft(s,no,Ec));s.bindFramebuffer(s.FRAMEBUFFER,m),s.viewport(0,0,Jo,Jo),[s.DEPTH_TEST,s.CULL_FACE,s.BLEND].forEach(A=>s.disable(A)),s.useProgram(x),s.bindVertexArray(null),s.drawArrays(s.TRIANGLES,0,3),s.bindFramebuffer(s.FRAMEBUFFER,null),s.deleteFramebuffer(m),s.deleteProgram(x),s.generateMipmap(s.TEXTURE_2D);let M=s.getExtension("EXT_texture_filter_anisotropic");return M&&s.texParameterf(s.TEXTURE_2D,M.TEXTURE_MAX_ANISOTROPY_EXT,4),u}return{rim:a,shelter:(u,m)=>r.reduce((x,{place:M,bushy:A})=>{let I=((u-M[0])**2+(m-M[2])**2)/M[3]**2;return x*(1-(A?.75*Math.exp(-I/.55):.5*Math.exp(-I/.16)+.42*Math.exp(-I/.012)))},1),dress(u){Object.entries({leaf:"#778d4e",young:"#b4c262",shrub:"#64893f",shoot:"#a3bf5c",bark:"#857b6e"}).forEach(([m,x])=>{f[m]=Bt(x,[]).map((M,A)=>M*(u?[.36,.52,.62][A]:1))})},gpu(){let u={uSprays:En};l={atlas:h(),leaf:t.program({vertex:ns,fragment:Fc,samplers:u}).color,shade:t.program({vertex:`#define SHADOW
${ns}`,fragment:Ac,samplers:u}).color,bark:t.program({vertex:kc,fragment:zc,shadow:!0})},o.forEach(m=>{m.limbs=nt(s,m.wood),m.leaves=nt(s,Ic,{buffer:Mt(s,s.ARRAY_BUFFER,m.sprays),stride:es*4,attributes:[3,4,5,6].map((x,M)=>({location:x,size:4,offset:M*16}))})})},draw(u){let m=u==="shadow",x=u==="reflection",{eye:M,projection:A}=t.camera,I=({program:E,uniforms:y})=>(s.useProgram(E),s.uniform3fv(y.uBark||null,f.bark),s.uniform3fv(y.uRim||null,a),y),D=E=>t.renderHeight*.5*A[5]*E[3]/Math.max(.1,Math.hypot(M[0]-E[0],M[1]-E[1],M[2]-E[2])),L=I(m?l.bark.shadow:l.bark.color);r.forEach(({model:E,place:y,turn:R})=>{let P=(u==="color"?.25:1)/D(y),U=0;for(let[J,F]of E.wood.upTo)U=J>=P||!U?F:U;s.uniform4fv(L.uPlace,y),s.uniform4fv(L.uTurn,R),rt(s,E.limbs,0,U)}),L=I(m?l.shade:l.leaf),s.activeTexture(s.TEXTURE0+En),s.bindTexture(s.TEXTURE_2D,l.atlas),s.uniform1f(L.uHard||null,x?1:0),s.disable(s.CULL_FACE),u==="color"&&s.enable(s.SAMPLE_ALPHA_TO_COVERAGE),r.forEach(({model:E,place:y,turn:R,bushy:P})=>{let U=E.sprays.length/es,J=m?.65:Math.min(1.1,Math.max(.33,D(y)/400))*(x?.4:1);s.uniform4fv(L.uPlace,y),s.uniform4fv(L.uTurn,R),s.uniform3fv(L.uLeaf||null,P?f.shrub:f.leaf),s.uniform3fv(L.uYoung||null,P?f.shoot:f.young),s.uniform2f(L.uWide,1/Math.sqrt(Math.min(1,.93*J)),1/(U*J)),rt(s,E.leaves,Math.ceil(U*Math.min(1,J)))}),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.enable(s.CULL_FACE)}}}var St=1024,hs=.62,kn=12,ds=15e3,Ie=81,Dc=9,us=8,ms=`
float next(inout uint seed) {
  seed = seed * 747796405u + 2891336453u;

  uint word = ((seed >> ((seed >> 28u) + 4u)) ^ seed) * 277803737u;

  return float((word >> 22u) ^ word) / 4294967296.0;
}

vec2 heading(float a) {
  return vec2(sin(a), cos(a));
}
`,Lc=`${ct}
out vec3 vAt;
flat out vec4 vKind;
flat out vec2 vWay;
${ms}
void main() {
  int id = gl_InstanceID / 4;
  uint seed = uint(id) * 7919u + 17u;
  float level = float(id) / ${ds}.0;
  float side = float(gl_VertexID % 2) * 2.0 - 1.0;
  float t = float(gl_VertexID / 2) / 5.0;
  // Its tuft (one of a jittered grid), or, for one in four, no tuft at all.
  uint tuft = uint(next(seed) * ${Ie}.0);
  uint grown = tuft * 104729u + 5u;
  vec2 heart = (vec2(float(tuft % ${Math.sqrt(Ie)}u), float(tuft / ${Math.sqrt(Ie)}u)) + vec2(next(grown), next(grown))) / ${Math.sqrt(Ie)}.0;
  float a = next(seed) * 6.2831853;
  float out1 = next(seed);
  float wide = mix(0.035, 0.075, next(grown));
  bool loose = next(seed) < 0.28;
  vec2 root = loose ? vec2(next(seed), next(seed)) : heart + heading(a) * wide * sqrt(out1) * 0.75;

  a += loose ? 0.0 : (next(seed) - 0.5) * 1.7;

  float reach = mix(0.035, 0.1, next(seed)) * (loose ? 0.8 : 0.55 + 0.6 * out1);
  float curve = (next(seed) - 0.5) * 1.9;
  float thick = mix(0.0016, 0.0034, next(seed)) * (1.0 - pow(t, 2.6)) * (0.7 + 0.6 * t);
  vec2 way = heading(a + curve * t);
  vec2 p = fract(root) + heading(a + curve * t * 0.5) * reach * t;
  int copy = gl_InstanceID % 4;

  p.x += (copy & 1) == 0 ? 0.0 : (fract(root.x) < 0.5 ? 1.0 : -1.0);
  p.y += (copy & 2) == 0 ? 0.0 : (fract(root.y) < 0.5 ? 1.0 : -1.0);
  p += vec2(way.y, -way.x) * side * thick;
  vAt = vec3(side, t, level);
  // How dry it is, how light, how steeply it rises.
  vKind = vec4(next(seed), next(seed), next(seed), next(seed));
  vWay = heading(a + curve * 0.5);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`,Bc=`${ct}
in vec3 vAt;
flat in vec4 vKind;
flat in vec2 vWay;
out vec4 outColor;

void main() {
  float rise = mix(0.9, 0.35, vKind.z) - 0.9 * vAt.y;
  vec2 tilt = -vWay * rise + vec2(vWay.y, -vWay.x) * (vAt.x * 0.4 + (vKind.w - 0.5) * 0.9);
  float rib = 1.0 + 0.16 * smoothstep(0.3, 0.0, abs(vAt.x)) - 0.1 * smoothstep(0.6, 1.0, abs(vAt.x));
  float light = mix(0.13, 1.0, pow(vAt.z, 1.5)) * mix(0.5, 1.0, smoothstep(0.0, 0.7, vAt.y)) * (0.7 + 0.6 * vKind.y) * rib;

  outColor = vec4(clamp(tilt, -1.0, 1.0) * 0.5 + 0.5, vKind.x, clamp(light * 0.75, 0.0, 1.0));
}
`,ps=`
uniform vec3 uLeaf;
uniform vec3 uYoung;
uniform vec3 uStraw;

vec3 sward(vec2 p) {
  return vec3(noise(p * 0.8 + 7.0) * 0.55 + noise(p * 2.9) * 0.45, smoothstep(0.5, 0.78, noise(p * 1.5 + 3.0) * 0.65 + noise(p * 5.3 + 1.0) * 0.35),
    noise(p * 1.9 + 11.0) * 0.6 + noise(p * 7.7 + 5.0) * 0.4);
}

vec3 blade(float light, float own, vec3 s) {
  vec3 green = mix(uLeaf, uYoung, clamp(own * 0.75 + 1.3 * s.x - 0.55, 0.0, 1.0)) * mix(0.72, 1.2, s.z);

  return mix(green, uStraw, 0.85 * smoothstep(0.95 - 0.3 * s.y, 1.0 - 0.12 * s.y, own)) * light;
}
`,vs=`${ps}
uniform sampler2D uTurf;

struct Turf {
  vec3 albedo;
  float light;
  vec3 n;
};

Turf turf(vec2 p, vec3 s) {
  vec2 q = vec2(0.8 * p.x - 0.6 * p.y, 0.6 * p.x + 0.8 * p.y);
  vec4 a = texture(uTurf, p / ${hs.toFixed(3)});
  vec4 b = texture(uTurf, q / ${(hs*1.27).toFixed(3)} + 0.37);
  float which = smoothstep(-0.12, 0.12, noise(p * 6.5 + 2.0) - 0.5 + 0.35 * (b.a - a.a));
  vec2 tilt = mix(a.rg * 2.0 - 1.0, mat2(0.8, -0.6, 0.6, 0.8) * (b.rg * 2.0 - 1.0), which);
  float light = mix(a.a, b.a, which) / 0.75;

  return Turf(blade(light, mix(a.b, b.b, which), s), light, normalize(vec3(tilt.x, 0.85, tilt.y)));
}
`,Sc=t=>`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aTuft;
layout(location = 4) in vec4 aKind;
uniform float uWind;
uniform float uWide;
out vec3 vColor;
out float vAcross;
${da}${t}${ps}${ms}
void main() {
  float t = aPosition.y;
  uint seed = uint(aKind.x * 65535.0) * 31u + uint(aPosition.z) * 977u;
  float a = aTuft.w + aPosition.z * 2.399963 + next(seed) * 0.9;
  float own = next(seed);
  float tall = aTuft.z * mix(0.5, 1.15, next(seed));
  float lean = aKind.z * mix(0.15, 1.1, next(seed));
  float droop = mix(0.1, 0.75, next(seed));
  float thick = mix(0.0011, 0.0019, next(seed));
  // (One in a dozen is a stalk: taller, thinner, straighter and dry.)
  float stalk = step(0.92, own) * step(0.035, aTuft.z);
  vec2 out2 = heading(a);
  vec2 foot = aTuft.xy + out2 * aKind.y * next(seed);
  float moment = uCamera.w * (1.0 - uMisc.y);
  float gust = uWind * (noise(foot * 1.1 - vec2(0.12, 0.75) * moment) - 0.35 + 0.16 * sin(moment * 4.3 + aKind.x * 40.0 + foot.y * 9.0));

  tall *= 1.0 + 0.55 * stalk;
  thick *= 1.0 - 0.35 * stalk;
  lean *= 1.0 - 0.6 * stalk;
  droop *= 1.0 - 0.7 * stalk;

  vec2 bend = out2 * (lean * t + droop * t * t) + vec2(0.25, 1.0) * gust * t * t;
  float up = t / sqrt(1.0 + dot(bend, bend) * 0.8);
  vec3 p = vec3(foot.x, ground(foot) - 0.003, foot.y) + tall * vec3(bend.x, up, bend.y) * vec3(up / max(t, 1e-3), 1.0, up / max(t, 1e-3));
  vec3 along = normalize(vec3(out2.x * (lean + 2.0 * droop * t), 1.0 - 0.8 * droop * t, out2.y * (lean + 2.0 * droop * t)));
  vec3 v = normalize(uCamera.xyz - p);
  vec3 across = normalize(cross(along, vec3(out2.x, 0.15, out2.y)));

  // (It turns its broad side a little to whoever looks.)
  across = normalize(across + 0.8 * normalize(cross(along, v)) * sign(dot(across, cross(along, v))));

  float pixel = 2.0 * uViewport.w * length(uCamera.xyz - p) / uProj[1][1];
  float half1 = max(thick * uWide, 0.42 * pixel) * (1.0 - pow(t, 2.2));

  p += across * aPosition.x * half1;

  vec3 n = cross(across, along);

  n *= dot(n, v) < 0.0 ? -1.0 : 1.0;

  // Dark at its foot, where the others stand round it. The sun shines on it or through it.
  vec3 s = sward(foot);
  vec3 albedo = blade(mix(0.4, 1.12, t), max(own, aKind.w), s);
  vec3 l = uLightDir.xyz;
  vec3 soft = normalize(n + vec3(0.0, 0.9, 0.0));
  vec3 sun = uLightColor.rgb * uLightDir.w * sunlit(vec3(foot.x, p.y, foot.y)) * mix(0.35, 1.0, t);
  float open = sheltered(foot) * mix(0.35, 1.0, t);
  float facing = dot(n, l);
  vec3 light = sun * (0.55 * max(dot(soft, l), 0.0) + (facing > 0.0 ? vec3(0.45 * facing) : vec3(0.5, 0.52, 0.14) * -facing));

  light += irradiance(soft) * open;

  vec3 color = albedo * light / 3.14159 + sun * pow(max(dot(n, normalize(l + v)), 0.0), 24.0) * 0.03 * t;

  for (int i = 0; i < int(uFloor.w); i++) {
    vec4 lamp = uPoint[2 * i];
    vec3 to = lamp.xyz - p;
    float d2 = dot(to, to);
    float window = max(1.0 - (d2 * d2) / (lamp.w * lamp.w * lamp.w * lamp.w), 0.0);

    color += albedo / 3.14159 * uPoint[2 * i + 1].rgb * (0.5 + 0.5 * dot(soft, to) / sqrt(d2)) * window * window / (d2 + 1.0);
  }

  vColor = mix(uFog.rgb, mix(uFog.rgb, color, exp(-uFog.w * length(uCamera.xyz - p))), edgeFade(foot));
  vAcross = aPosition.x;
  gl_Position = uViewProj * vec4(p, 1.0);
}
`,Rc=`
in vec3 vColor;
in float vAcross;

void main() {
  writeColor(vColor * (1.0 + 0.14 * (smoothstep(0.35, 0.0, abs(vAcross)) - 0.4) * (1.0 - smoothstep(0.3, 1.0, fwidth(vAcross)))), 1.0);
}
`;function Pc(){let t=[],e=[];for(let n=0;n<Dc;n++){let o=n*5;t.push(-1,0,n,1,0,n,-1,.5,n,1,.5,n,0,1,n),e.push(o,o+1,o+2,o+2,o+1,o+3,o+2,o+3,o+4)}return{positions:new Float32Array(t),normals:new Float32Array(t.length),indices:new Uint16Array(e),extra:null}}function xs(t,{land:e,tufts:n}){let{gl:o}=t,s={},i=null;function r(){o.activeTexture(o.TEXTURE0+kn);let a=ht(o,{width:St,height:St,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,filter:o.LINEAR_MIPMAP_LINEAR,wrap:o.REPEAT}),[l,h]=[o.createFramebuffer(),o.createFramebuffer()],u=o.createRenderbuffer(),{program:m}=_t(o,Ft(o,Lc,Bc));o.bindRenderbuffer(o.RENDERBUFFER,u),o.renderbufferStorageMultisample(o.RENDERBUFFER,Math.min(4,o.getParameter(o.MAX_SAMPLES)),o.RGBA8,St,St),o.bindFramebuffer(o.FRAMEBUFFER,h),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,a,0),o.bindFramebuffer(o.FRAMEBUFFER,l),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,u),o.viewport(0,0,St,St),[o.DEPTH_TEST,o.CULL_FACE,o.BLEND].forEach(M=>o.disable(M)),o.clearColor(.5,.5,.9,.07),o.clear(o.COLOR_BUFFER_BIT),o.useProgram(m),o.bindVertexArray(null),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,12,ds*4),o.bindFramebuffer(o.READ_FRAMEBUFFER,l),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,h),o.blitFramebuffer(0,0,St,St,0,0,St,St,o.COLOR_BUFFER_BIT,o.NEAREST),o.bindFramebuffer(o.FRAMEBUFFER,null),o.deleteFramebuffer(l),o.deleteFramebuffer(h),o.deleteRenderbuffer(u),o.deleteProgram(m),o.generateMipmap(o.TEXTURE_2D);let x=o.getExtension("EXT_texture_filter_anisotropic");return x&&o.texParameterf(o.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,4),a}let f=a=>{o.uniform3fv(a.uLeaf,s.leaf),o.uniform3fv(a.uYoung,s.young),o.uniform3fv(a.uStraw,s.straw)};return{samplers:{uTurf:kn},dress(a){Object.entries({leaf:"#7d8f35",young:"#afbd52",straw:"#c8b47c"}).forEach(([l,h])=>{s[l]=Bt(h,[]).map((u,m)=>u*(a?[.36,.52,.62][m]:1))})},gpu(){let a=Pc();i={tile:r(),program:t.program({vertex:Sc(e),fragment:Rc,samplers:{uGround:8}}).color,tufts:n.map(l=>({count:l.length/us,mesh:nt(o,a,{buffer:Mt(o,o.ARRAY_BUFFER,l),stride:us*4,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16}]})}))}},bind(a){o.activeTexture(o.TEXTURE0+kn),o.bindTexture(o.TEXTURE_2D,i.tile),f(a)},draw(a){let{program:l,uniforms:h}=i.program,u=Math.min(1,Math.max(.3,t.renderHeight/700));o.useProgram(l),f(h),o.uniform1f(h.uWind,t.still?0:.5),o.uniform1f(h.uWide,1/Math.sqrt(u)),o.disable(o.CULL_FACE),i.tufts.slice(0,a==="reflection"?1:2).forEach(({mesh:m,count:x})=>rt(o,m,Math.ceil(x*u))),o.enable(o.CULL_FACE)}}}function qc(t){let e=new Uint16Array(16384).fill(32768),n=new Uint16Array(16384).fill(32768),o=5,s=4294967295,i=(t[1]<<24|t[2]<<16|t[3]<<8|t[4])>>>0;function r(a){let l=e[a]+n[a]>>>5||1,h=(s>>>12)*l,u=0;for(i<h?(s=h,e[a]+=65535-e[a]>>4,n[a]+=65535-n[a]>>7):(i-=h,s-=h,e[a]-=e[a]>>4,n[a]-=n[a]>>7,u=1);s<16777216;)s=s<<8>>>0,i=(i<<8|t[o++])>>>0;return u}function f(a){let l=0;for(let h=0;h<a;h++){s>>>=1;let u=i>=s?1:0;for(i-=u*s,l=l*2+u;s<16777216;)s=s<<8>>>0,i=(i<<8|t[o++])>>>0}return l}return{bit:r,raw:f,..._c(r,f)}}function _c(t,e){let n=(i,r,f=0)=>{let a=1;for(let l=r-1;l>=0;l--)a=a*2+t(i+a,f>>l&1);return a-(1<<r)};return{tree:n,number:(i,r=0)=>{let f=Math.abs(r),a=n(i,4,32-Math.clz32(f));if(a===0)return 0;let l=t(i+16,r<0?1:0),h=1;return a>1&&(h=2+t(i+16+a,f>>a-2&1),a>2&&(h=h*2**(a-2)+e(a-2,f&2**(a-2)-1))),l?-h:h},step:(i=0)=>{let r=new Float32Array([i]),f=new Uint32Array(r.buffer);return f[0]=e(32,f[0]),r[0]}}}var Oc=0,Uc=1,Nc=2,Hc=3;var ws=0,Tn=ws+400*8,Ms=Tn+32,ys=Ms+4,bs=ys+2*258,gs=bs+2;function Gc(t,e,n,o,s){let i=new(n>65535?Uint32Array:Uint16Array)(o*3),r=new Int32Array(n*3),f=new Uint8Array(n),[a,l,h,u]=[0,1,2,3].map(()=>new Int32Array(s)),m=new Int32Array(n).fill(-1),x=0,M=0,A=0,I=0,D=(y,R,P,U)=>(a[M]=y,h[M]=R,l[M]=P,u[M]=U,m[y]=M,M++),L=(y,R,P)=>{i[A*3]=y,i[A*3+1]=R,i[A*3+2]=P,f[y]+=1,f[R]+=1,f[P]+=1,A+=1},E=(y,R,P)=>(r[x*3]=y,r[x*3+1]=R,r[x*3+2]=P,x++);for(let y=0;A<o;){let R=e&&e.begin(x),P=[];for(let B=0;B<3;B++){let w=B?P[B-1]:Math.max(0,x-1);P.push(t.bit(Ms+B,e&&(R[B]===-1?1:0))?E(B?P[0]:w,w,B?P[0]:w):x-1-t.number(Tn,e&&x-1-R[B]))}let[U,J,F]=P;for(L(U,J,F),D(U,M+2,M+1,F),D(J,M-1,M+1,U),D(F,M-1,M-2,J);y<M;y++)for(;a[y]>=0;){let B=l[y],w=h[y],[C,k]=[a[y],a[B]],O=B>y?a[l[B]]:-1,N=w>y?a[w]:-1,z=t.tree(ws+8*(I+5*(Math.min(9,f[C])+10*Math.min(7,f[k]))),3,e&&e.step(C,k,O,N,x));if(I=z,z===Oc)break;if(z===Uc){let Y=E(C,k,u[y]);L(k,C,Y),l[y]=h[B]=D(Y,y,B,C),u[y]=k}else if(z===Nc){let Y=l[B];L(k,C,a[Y]),a[B]=-1,l[y]=Y,h[Y]=y,u[y]=k,Y===w&&(a[y]=a[Y]=-1)}else if(z===Hc)L(k,C,a[w]),a[y]=-1,l[w]=B,h[B]=w,u[w]=C;else{let Y=x-1-t.number(Tn,e&&x-1-e.old),H=m[Y];if(L(k,C,Y),H>=0&&a[H]===Y){let v0=D(Y,h[H],B,C);l[h[v0]]=v0,h[B]=v0,l[y]=H,h[H]=y}else l[y]=h[B]=D(Y,y,B,C);u[y]=k}}}return{indices:i,from:r,count:M}}function Wc(t,e){let n=new Float64Array(t.length);for(let o=0;o<e.length;o+=3){let s=e[o]*3,i=e[o+1]*3,r=e[o+2]*3,f=t[i]-t[s],a=t[i+1]-t[s+1],l=t[i+2]-t[s+2],h=t[r]-t[s],u=t[r+1]-t[s+1],m=t[r+2]-t[s+2],x=a*m-l*u,M=l*h-f*m,A=f*u-a*h;n[s]+=x,n[s+1]+=M,n[s+2]+=A,n[i]+=x,n[i+1]+=M,n[i+2]+=A,n[r]+=x,n[r+1]+=M,n[r+2]+=A}return n}var zn=255;var Kc=1,Jc=2;function*jc(t,e=null){let n=t.raw(20,e&&e.vertices),o=t.raw(20,e&&e.triangles),s=t.raw(21,e&&e.nodes),{indices:i,from:r,count:f}=Gc(t,e,n,o,s),a={indices:i},l=0;e&&e.wound(f),yield;let h=[],u=(I,D,L,E)=>{let y=t.step(e&&e.steps[I][L]),R=t.raw(1,e&&(e.roots.includes(I+L)?1:0)),P=t.raw(2,e&&e.way(I,L,r,y,h)),U=P===Jc?h[L]:null,J=new Int32Array(n),F=gs+512*l,B=0;for(let w=0;w<n;w++){let C=r[w*3],k=r[w*3+1],O=r[w*3+2],N=P===Kc?J[C]+J[k]>>1:J[C]+J[k]-J[O]+(U?U[w]-U[C]-U[k]+U[O]:0),z=t.number(F+32*Math.min(15,B),e&&Math.round(e.value(I,w*D+L)/y)-N);J[w]=N+z,B=B+32-Math.clz32(Math.abs(z))+1>>1}for(let w=0;w<n;w++){let C=J[w]*y;E[w*D+L]=R?C*Math.abs(C):C}return l+=1,J};function*m(I,D,L=[]){let E=new Float32Array(n*D);for(let y=0;y<D;y++)L[y]=u(I,D,y,E),yield;return E}a.positions=yield*m("positions",3,h);let x=Wc(a.positions,i),M=gs+512*l;a.normals=new Float32Array(n*3),l+=2;let A=0;for(let I=0;I<n;I++){let[D,L,E]=[x[I*3],x[I*3+1],x[I*3+2]],y=Math.sqrt(D*D+L*L+E*E);y>0?(D/=y,L/=y,E/=y):L=1;let R=E>=0?1:-1,P=-1/(R+E),U=D*L*P,J=[1+R*D*D*P,R*U,-R*D],F=[U,R+L*L*P,-L],B=e&&e.lean(I,[D,L,E],J,F,zn),w=t.bit(bs,e&&(B[2]<0?1:0))?-1:1,C=t.number(M+32*Math.min(15,A),e&&B[0]),k=t.number(M+32*(16+Math.min(15,A)),e&&B[1]),[O,N]=[C/zn,k/zn],z=w*Math.sqrt(Math.max(0,1-O*O-N*N));A=A+32-Math.clz32(Math.abs(C)+Math.abs(k))>>1,a.normals[I*3]=O*J[0]+N*F[0]+z*D,a.normals[I*3+1]=O*J[1]+N*F[1]+z*L,a.normals[I*3+2]=O*J[2]+N*F[2]+z*E}yield,a.extra=new Float32Array(n*4);for(let I=0;I<2;I++)for(let D=0;D<n;D++){let L=[0,1].map(R=>a.extra[r[D*3+R]*4+I]),E=e&&e.value("extra",D*4+I),y=ys+I*258;a.extra[D*4+I]=t.bit(y,e&&(E===L[0]?0:1))===0?L[0]:L[1]!==L[0]&&t.bit(y+1,e&&(E===L[1]?0:1))===0?L[1]:t.tree(y+2,8,E||0)}u("extra",4,2,a.extra),u("extra",4,3,a.extra),yield;for(let[I,D]of[["skin",4],["flow",3],["open",1],["dense",1]])a[I]=t.raw(1,e&&(e.steps[I]?1:0))?yield*m(I,D):null;return a}var Vc=8;function*Es(t){let e=qc(t.subarray(Vc)),n=[];for(let o=e.raw(4);o>0;o--)n.push(yield*jc(e));return n}var $c=import.meta.url.replace(/gl\/(?:chunks\/)?[^/]*$/,"");async function As(t){let e=await fetch(new URL(t,$c));if(!e.ok)throw new Error(`${t}: ${e.status}`);return new Uint8Array(await e.arrayBuffer())}function*jo(t){return sn(yield*Es(t))}var Yc=()=>new Promise(t=>{let{port1:e,port2:n}=new MessageChannel;e.onmessage=()=>{e.close(),t()},n.postMessage(null)});async function Fs(t){let e=performance.now(),n=t.next();for(;!n.done;)performance.now()-e>6&&(await Yc(),e=performance.now()),n=t.next();return n.value}function Xc(t,e){let n=Mo(t),o=Array.from({length:6},()=>{let a=n()*1.6-.8,l=n()*2*Math.PI,h=Math.sqrt(1-a*a);return{way:[Math.cos(l)*h,a,Math.sin(l)*h],at:.7+.28*n()}}),s=a=>{let[l,h,u]=a,m=1+.2*y0(l*1.1+t,h*1.1,u*1.1)+.1*y0(l*2.7,h*2.7+t,u*2.7)+.035*y0(l*6.5,h*6.5,u*6.5+t);return o.forEach(({way:x,at:M})=>{let A=at(a,x);if(A>.1){let I=M/A,D=Math.max(0,.14-Math.abs(m-I))/.14;m=Math.min(m,I)-D*D*.035}}),s0(a,m)},i=wo(1,e,Math.round(e/1.5)),{positions:r,normals:f}=i;for(let a=0;a<r.length;a+=3){let l=I0([r[a],r[a+1],r[a+2]]),h=I0(st(l,Math.abs(l[1])<.9?[0,1,0]:[1,0,0])),u=st(l,h),m=(M,A)=>s(I0(l.map((I,D)=>I+M[D]*A))),x=M=>{let[A,I]=[m(M,.03),m(M,-.03)];return A.map((D,L)=>D-I[L])};r.set(s(l),a),f.set(I0(st(x(h),x(u))),a)}return i}function*Qc({stones:t,cattails:e}){let n=[3,8,14,21,27,35],o=[];for(let[s,[i,r,f,a,l,h,u]]of t.entries())o.push([Xc(n[s%n.length],Math.max(12,Math.round(112*Math.sqrt(h)))),{at:[i,r,f],scale:[a,l,h],turn:[.25*Math.sin(u*3),u,.2*Math.cos(u*5)]},[0,0]]),yield;return e.forEach(([s,i,r,f,a,l])=>{let h=Math.sin(l)*a,u=Math.cos(l)*a,m=x=>[s+h*x*x,i+f*x,r+u*x*x];o.push([yt([m(0),m(.45),m(.8),m(1.12)],[.0034,.003,.0024,8e-4],6),{},[0,1]],[yt([m(.755),m(.765),m(.85),m(.94),m(.95)],[.004,.0082,.0088,.0082,.003],9),{},[0,2]]);for(let x=0;x<4;x++){let M=so(f*(.72+.13*((x*.37+a*40)%1)+.12*(x%2)),.0062,.3+.55*((x*.61+l)%1),-.3,0,8,2).sheet;o.push([M,{at:[s,i,r],turn:[0,l+1.7*x+.6,0]},[0,1]])}}),kt(o)}function Zc({flowers:t}){let e=so(.0098,.0021,.25,.1,0,3,1).sheet,n=so(.0085,.0052,.5,.6,0,3,2).sheet,o=wo(1,6,4),s=[];return t.forEach(([i,r,f,a,l],h)=>{let[u,m]=[Math.sin(h*2.1)*.012,Math.cos(h*2.1)*.012],x=[i+u,r+a,f+m],M=l?5:13;s.push([yt([[i,r,f],[i+u*.4,r+a*.6,f+m*.4],x],[.0013,.0011,9e-4],4),{},[0,1]]);for(let A=0;A<M;A++)s.push([l?n:e,{at:x,turn:[l?.75:1.32,A/M*2*Math.PI,0]},[0,l?4:3]]);s.push([o,{at:[x[0],x[1]+(l?.0015:6e-4),x[2]],scale:l?.0018:[.0034,.0019,.0034]},[0,4]])}),kt(s)}var t1=t=>`
void dress(inout vec3 n, inout vec4 colour, inout vec4 surface, inout vec2 detailed, inout float relief, inout float ao) {
  if (vMaterial != 0) {
    return;
  }

  vec3 p = vLocal;
  float far = length(fwidth(p));
  // Which rock it is: grey granite, brown sandstone or dark slate; then its clouds, its grains and its cracks.
  float kind = noise3(vec3(p.x * 4.3, 1.0, p.z * 4.3) + 3.0);
  float cloud = noise3(p * 26.0);
  float mottle = noise3(p * 88.0 + 5.0);
  float grain = mix(noise3(p * 390.0) * 0.6 + noise3(p * 830.0) * 0.4, 0.5, smoothstep(0.0008, 0.0024, far));
  float crack = smoothstep(0.035, 0.0, abs(noise3(p * vec3(31.0, 47.0, 31.0) + 11.0) - 0.5)) * smoothstep(0.45, 0.7, noise3(p * 17.0 + 2.0));
  vec3 rock = mix(mix(vec3(0.33, 0.325, 0.31), vec3(0.42, 0.33, 0.23), smoothstep(0.5, 0.68, kind)), vec3(0.16, 0.17, 0.185), smoothstep(0.42, 0.28, kind));

  rock *= (0.55 + 0.45 * cloud + 0.45 * mottle) * (0.62 + 0.76 * grain) * (1.0 - 0.6 * crack);

  // Lichen where it is dry and open to the sky: pale crusts, here and there an orange one; and moss low in the grass.
  float dry = smoothstep(${(t+.03).toFixed(3)}, ${(t+.06).toFixed(3)}, p.y);
  float crust = smoothstep(0.57, 0.64, noise3(p * 61.0 + 21.0) * 0.75 + mottle * 0.25) * smoothstep(0.0, 0.5, n.y) * dry;

  rock = mix(rock, mix(vec3(0.42, 0.43, 0.34), vec3(0.42, 0.27, 0.07), smoothstep(0.62, 0.7, noise3(p * 23.0 + 40.0))), 0.75 * crust);
  rock = mix(rock, vec3(0.055, 0.075, 0.018) * (0.6 + 0.8 * grain), 0.8 * dry * smoothstep(0.5, 0.7, cloud * 0.6 + 0.4 * mottle + 0.12 * n.y));

  float wet = 1.0 - smoothstep(${(t+.008).toFixed(3)}, ${(t+.024).toFixed(3)}, p.y + 0.012 * (mottle - 0.5));

  colour = vec4(colour.rgb * rock * mix(1.0, 0.55, wet), mix(0.88, 0.25, wet));
  surface.x = 0.0;
  detailed = vec2(mottle * 0.6 + 0.35 * grain - 0.8 * crack, 1.0);
  relief = 0.0016;
  ao = mix(0.3, 1.0, smoothstep(-0.5, 0.6, n.y));
  mirrored = mix(0.35, 1.0, wet);
}

vec3 finish(vec3 n, vec3 v, float shadow) {
  return vec3(0.0);
}
`,De={*meshes(t){let e=yield*Qc(t);return yield,[e,Zc(t)]},create:(t,[e,n],o)=>[Z0(t,e,{twoSided:!0,skin:t1(o)}),Z0(t,n,{twoSided:!0,reflected:!1})],dress(t,e){let n=o=>Bt(o,[]).map((s,i)=>s*(e?[.36,.52,.62][i]:1));t.material(0,{color:e?[.42,.52,.66]:[1,1,1],roughness:.88}),t.material(1,{color:n("#6f8038"),roughness:.55,translucency:.5}),t.material(2,{color:n("#49331f"),roughness:.95,sheen:.4,detail:[3,260,6e-4,0]}),t.material(3,{color:n("#f4f3ec"),roughness:.6,translucency:.5}),t.material(4,{color:n("#ffd400"),roughness:.4,translucency:.3})}};var Cn=96e3,$o=[0,.855,.68],o1=(t,e,n)=>[$o[0]+t,$o[1]+e,$o[2]+n],Le={outer:.0125,inner:.0165,upper:.0062,lower:.0068,rows:[[-2e-4,1e-4,10],[3e-4,6e-4,10],[.0016,9e-4,10],[.0016,9e-4,11],[.0028,8e-4,11],[.0046,3e-4,11],[.0075,-.0055,11]]};var ks=[[1,0,[0,.59,0]],[2,1,[0,.64,.22],.1],[3,2,[0,.82,.515],.05],[4,3,o1(0,-.05,-.045),.01],[5,1,[.085,.54,.2],.07],[6,5,[.08,.15,.235],.03],[7,1,[-.085,.54,.2],.07],[8,7,[-.08,.15,.235],.03],[9,1,[.08,.59,-.2],.08],[10,9,[.093,.415,-.135],.05],[13,10,[.085,.235,-.32],.03],[11,1,[-.08,.59,-.2],.08],[12,11,[-.093,.415,-.135],.05],[14,12,[-.085,.235,-.32],.03],[15,1,[0,.67,-.29],.04]];var Ct=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],zs=(t,e,n)=>[0,1,2].map(o=>t[o]**(1-n)*e[o]**n),Vo=t=>Bt(t,[]),e1="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_",n1=["BxrfecBEAvgfdDEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DSROonnBSROonnBLKHmmlBPNLfeeFxwvffeExwvffeEKIFggeDAyvgfeAvutddcBvutddcBzzxeeeBzzxeeeB","BxrfecBBxrfecBEAvgfdDEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DSROonnBSROonnBLKHmmlBPNLfeeFuts888Clkk555BGEBbaaGsrp998Eoooa99CzzxeeeBzzxeeeBzzxeeeB","rmiecaBBxrfecBBxrfecBEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DNLI666ISQMkkjEEDBddcEFEDggfCtts887Eqqp665DAyxaa9Dusr988Ctsr777EzzxeeeBzzxeeeBzzxeeeB","rmiecaBrmiecaBBxrfecBBxrfecBEAvgfdDEAvgfdDDAwdcbCywtbaaBxvt998Cyxv998CFEAcbaDJIEfedDFECccbBEDB888EDCB999BIHF888CEDB888Auts555DPNL777DHGEddcEHGEfeeDrrr888Donn888Bxwu999FGDAhgfDyxvddcByxvddcByxvddcBzzxeeeB","zvqigeGrmiecaBrmiecaBBxrfecBBxrfecBICvigdzHCvigdCyuqdbaBvtqa98AyvsdcbBHEAfedCGFCcbbDzywaaaCCBzaaaDFECbbbEFECbbbFDCBaaaCAzyaaaCuutaaaCCAxcbbDIGDffeEvvu888Cxxw999Czyw887FJFAigfDvspcbazvspcbazAxsfdbCAxsfdbC","zvqigeGzvqigeGrmiecaBrmiecaBExrkheCxsmhebBAvqgebyEztgecCBxrhfcDEzugecBJEzdcaEGCxedbDEAwddbEHDzgfeDJFBgfdDIFAdcbEDAwaa9FDCAbbaCEDBkkjDJGCihgBIFAfedDywuaa9CCyvaa9EFAxcbaFBxucbaEBxtgfcCAxsfdbCAxsfdbCAxsfdbC","zvqigeGzvqigeGzvqigeGsnifc9CExpmidBAunjgdAwrmhebBEyrgdbBDxqlheBLEwqnjBGCwljgDFAuedbEKFAljgDRLEnliDTNGigeCMHBfdbEGCydcbEHFAfecGMKFmljFMIEhgeCIEzljhCJFCdcbEHBugecEMExhfcEJCvgebDKGAfdcGPJDljhCPJDljhCHAtolhD","CysolhBCysolhBCysolhBysmheaxwqjjfbzBunkgcCwsmfc9Dwsndb8zDwogeaGIBtplgyNHArnkDLExnkgDOIApmjBQKCjheCQKDkigEPIBhfdENHzjheDKGzkifFQMFnljHMHBljhCOJDpnlCNHBmkhCMDuokgCQEvnjfCPGwifcFKFzecaDTMEmkhEIDwmjgBHAtolhD","HCwlkiCHCwlkiCHCwlkiCGzqokfyBumjfbBCumifbCysleb8Dwrlec9BCwofdaDKDusoiCRNFxuqDRMFqnkDVNEpnjDUMDqokDYPFpmjGUMDsolBUMDnliGWOFomjETNEqokFMGzmkhDNHzqnkCMFxkhdENBrlhcFUGtsngDTIvlieEEysdb9DSJBqnkEUMCsokBMExmjgE","CBAponyNJDpnkGNJDpnkGJBrtohCIyookezDvneb8Fwqjeb8Btpkca7Dxsma86EPHzuqkzSOGvtoGTOHyvrDVOGspmCYOEwsnCTKBxtnCULBuqlCWNDpmjEYQGurmDWPGwtoFSKAtqlCSJzuqlDRHytoiDTFstngBXItpkeDZKxkhcINDsifcESLDsokGWOEwsnDXPFurmE","CBAponyCBAponyOKDwvsELDuyriBJzoqlfzEwngd8EDvmieaCztnca7Evqlca7CTLCmjfIUPHzwqEXQIEAvBWPGBxtEWNExtoDULAvrmCVLBvrmEUKAtpkC-RHvrmIYRIBwrDRIzwsmATIyxsmDQDrxqiARFsnjeEVHtmidD_NvlhcE_LwqlfFXPGCxrGXOEsplGZQHCytE","xvrrpnxxvrrpnxLHBqolEMFwAvnBMCrtohCIzplhcCBulfc8EFxpeb8Exqjfc8ETLClhcEUOGzwrBTMFyuqCVOHyuoBWPGAxrHVMDCxsCTJztpkEWOFCysEXQHDzuGUNEDysBNGyzupDSKAAtlAOCopkdGNDshfbFWKzeb9F_PAfdaG_SDtpiF_UHJDwBZQHzvqEZSKAxsG","AxstqmBAxstqmBCztljgyMGzzvpDNFvwrkzKBqpkfCBtlieaCxqhhe9CzsijfaCPJzmicFTNFyvrGLEwsoiAQJByunAWPIJFzAUOFFBvAVMDzunCWQHGAuzTOGFCxFRLDGBvCZTMCytAXPFxrkCQDpnicELExmjgEVLAkheD_PDqmiE_VIEAuC_TJIDxDZSKLHACZSKAxsG","CzunlhFCzunlhFvrmmjfAMHArojEQJAyunCKBrnkeCAtkc97ICulgc8FGyomicBPIxlieGXRJCytEJDxwsmCQJCDysATOGJFzBUOGHDxBTMEGBuATNFIEyCUQJJFyGUPINJCCZUNNICA-PGztlCRFsplfELDuplgE_UIrojD_WJwsnFUNEwrmE_TJIDxDZSKLHACZSKLHAC","DAuomiCDAuomiCytnlieAIExnkfwSMDxupEQJykgbEDvnb86HHzojfaGMFulieHRKzmjfJVRKvsoGHButpkAPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHETQLOLFvZWPSPJAZSJDyrCOFtpkfDRFtojeD_WKFzrGYQGkgdvKzorlfAKzorlfAZSKLHACZSKLHAC","GEAyvrECzumkgzxrlmjeDytmnjfxTMCxtoGNEulhdGFyofd9GOIzkhdGSLCkieISOGAytFOKFxupEHButpkAPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHETQLOLFvZWOUNEJ_RFFAtyUKzrmgG_OytngD_UHsniBNCspkfyKzorlfAKzorlfAKzorlfAZSKLHAC","HFBuspDEztkifBAuolieCCxqokfqPJAurlFIBslieHEyrdb8DOJBkieJSQMzxsFPNIAyvCOKFxupEOKFxupEPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHE_UKSJAF_UKSJAF-QFFzsAVKzztmF_TEtoiFTKynjdwRHxtmgxRHxtmgxRHxtmgxKzorlfAKzorlfA","DzvspmDEysljfAAunnjfAKFyqniwNIBsqlDLGznkhENLEmkgHQPKwvsGSQMzxsFPNIAyvCPNIAyvCOKFxupEOKFxupESQKLIECRPKMJEDSQKLICzVTMSNHD-ULUOHD-ULUOHD-ULUOHD-RIFztCYNAxsnE_UIzunDXLxnjdxULDrleDULDrleDULDrleDULDrleDULDrleD","HBvurmABwpnkfBxtnpkfuNJDrnkENIAqojGRPKywsBRPLqpnIQPKwvsGQPKwvsGPNIAyvCPNIAyvCPNIAyvCOKFxupESQKLIECRPKMJEDSQKLICz-UMOKED-UMOKED-UMOKED-UMOKED_TIBxrB_THyupC-ULEAuE_QDqlfxYSJsngCYSJsngCYSJsngCYSJsngCYSJsngC","HBvurmAwrmhfeBPNLnkgANHznlhCUPGpnjFTRNvuqGRPLqpnIRPLqpnIQPKwvsGQPKwvsGPNIAyvCPNIAyvCPNIAyvCSQKLIECRPKMJEDYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFHZTJJDwv_UIMGyw_WNEAvEXSJplhF_WMCwpF_WMCwpF_WMCwpF_WMCwpF_WMCwpF","wrmhfeBwrmhfeBPNLnkgAHBstpjBPNGwupETRNvuqGTRNvuqGRPLqpnIRPLqpnIQPKwvsGPNIAyvCPNIAyvCPNIAyvCPNIAyvCYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFH-QFNGzs_SHNGyt-WOvutD_UKAxty_WLMHBD_WLMHBD_WLMHBD_WLMHBD_WLMHBD"],a1=["tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeusomigewsomigew","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCCBAba9wJIGeeeuJIGeeeuJIGeeeuJIGeeeusomigewsomigewsomigewsomigew","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCCBAba9wCBAba9wVTQpppFVTQpppFsomigewsomigewsomigewsomigewsomigew","uutaaaDwvucbbCCBzbbaEEDChgfCEDBhhgDMKIjjiExwvca9AKJHa87zIHFjhgAYVRgecwsomigewsomigewsomigewsomigewsomigewsomigew","pppbbbDuut888GGFEdddCAAzdddDAzyggfAJIGjiiCDCB987FIHEba9ADByfeeBNMJdbaBpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbz","srr999FvutaaaFBAz888EEDCgggBJIGeeeEKJHjjjBIHFccbDIHF988CCAycbbDIGEfdcCpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbz","ttscccAAzyeeeCFECdddBONKeeeDFEDhhhAONLlllyOMKjjiCHGEfedCAzycccEwutihgAwutihgAwutihgApnkfdbzpnkfdbzeee655Eeee655E","qqqdddCBAzcccCHGFcccDMLJcccDNLJgggCLJHgggCKJHiiiDPOMlllDQOMgggBtsrfeeAtsrfeeAqpocbbzqpocbbzeee655Eeee655Eeee655E","rqqbbbDCBAcccDKJHgggCTRPeeeDNMKgggCKJHiihBEDCjjjEJIGjjjCPOLlllCGFDjiiFqpocbbzqpocbbzeee655Eeee655Eeee655Eeee655E","tssccczCCAfffCRQNiiiDVTQiiiETRPeeeEONKfffADCBhhhzJIGjjjCONKlllBIHFlllABAzbaaBeee655Eeee655Eeee655Eeee655Eeee655E","rrqccbCHGEffeCUSPpppEZWSoooDTROiiiDFFDdddCDCBcccDDCBgggAEECjjjDHGFhhhBGFDllkCxwv888Dxwv888Dxwv888DBAzlllzBAzlllz","zyxeeexSQOhhgGVTPxwvyVTQssrDRQNoonBFEDhhhFwwvdddAFEDgggyEDCfffCxwvdddCzzygggCCBAiiiGCBAiiiGBAzlllzBAzlllzBAzlllz","FECddcCTPLjigFWTPtsrGWUQvvuCQNKponDLJFponDHGEjjiBBAzggfACBAfffyyyxfffByxwdddEDCAiiixBAzlllzBAzlllzBAzlllzBAzlllz","FECfeeBPLHhgfFPKGrqoBWUQvvuCQNKponDLJFponDJGEjihAAzyhggzxwvdddByxweeeBwwveeeABAzcccCBBzeeeEBBzeeeEBBzeeeEAAyiiiJ","uts777EGCzjhgCLFCljhELFCljhENLJtrrAVTOponMVTOponMJHEiihxuutcccDyxweeeAssr888ArrqbbbAvvueeeyvvueeeyAAyiiiJAAyiiiJ","wtsaa9GKDzmjiyBwtigeyDAyihgGNLJtrrAWUQEDBDXUQxwuDVSMqpoFNKFcbbCxwvaa9EqqobbbDppoaaaBqppeeezxwveeeCAAyiiiJAAyiiiJ","GCyljiCTKEspmDXLDqnjDNGBtplCSQMzxvARQMqpoESQMnnlEYVOFEABWTMpooLMJCeeeDFBxbbbDywudddCuttcccDyyxdddEzzxdddIzzxdddI","HByoljCTKDzurAYLExrnFOFxvplBVQLwurBVTQrqpEVTOvusF-XQSQMB-XQSQNJVTPqqpFJIGddcACCAhhhvuttcccDyyxdddEzzxdddIzzxdddI","FAwuqoBUKEytqB_NGHzuDWJzDvpB_XQHCyE_ZTTROF-ZTNLIK_XRWTOD-XPUSLCWUNFFBzUSMyyvDMKHttrIDCAhhhxDCAhhhxzzxdddIzzxdddI","TROzusBVTQGCzD-VRMGDy-RILEyz_YTKFAC-ZVUSPzZZW-XTB_ZTUQMF-XOQOHyYVMFEzFZWOCByDQPJkkjHzzxcccFzzxcccFzzxcccFzzxcccF","TROzusBVTQGCzD_ZTRPNE-XTMJDBZWSECzB_YTFECzZWSJHFFYUQDAvD_VLLGzEZWLPNGAZWNLKFFXVOnnlKSRNoomFSRNoomFSRNoomFSRNoomF","TROzusB_YTVTQw_YTVTQw_YTIHFEXURtssHXVRjjjJVSNzxwEYQGJExy_TIJExC_VMWQJv_XMOLFAXVOponGNLJrqqwNLJrqqwNLJrqqwNLJrqqw","_YTNMKz_YTNMKz_YTNMKz--UHGEDWUQkjjDJHEhhhEMFxnlizYPEyupC_SHNHBG_TKWPHD_VMKIDDXVPAzxFNLJrqqwNLJrqqwNLJrqqwNLJrqqw","ZZYEDCDZZYEDCDZZYEDCD_ZTGFECWUQkjjDXNDyvqE_PDDxrDTLAFzsDXOFCxtFYRKKGCxWTMtsqETRNyxvHTRNyxvHTRNyxvHNLJrqqwNLJrqqw","ZZYEDCDZZYEDCDZZYEDCD_ZTGFEC_QCOGxD_QCOGxD_QDJDvBZPDICuz_RGJExz-UMMIDEWTMwwtFPOKBAyBPOKBAyBPOKBAyBPOKBAyBPOKBAyB","ZZYEDCDZZYEDCDZZYEDCDUKywsmCUKywsmC_QDqpoM_QDNHxA_RFHCxD_UJQKDyZTKLHCyWTLBAxGPOKBAyBPOKBAyBPOKBAyBPOKBAyBPOKBAyB","_WMFAxt_WMFAxtYMzOFvBYMzOFvBYMzOFvBYQHvsqG_QELEwz_SHEBvE_VJIEzAZWMROHD-XNzywE-XNzywE-XNzywEPOKBAyBPOKBAyBPOKBAyB","_YTpppI_WMFAxt_WMFAxtVKzCxrCVKzCxrC-PEvsoB_SFKDwA_UJAxtH_VLAxtHZWOQOJz_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFyPOKBAyB","_YTpppI_WMFAxt_WMFAxtXOFtroBTKAqolJ-PDpnkH_SGIDvF_VKQMFAZVMAyvGXVOzywD_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFy","_YTpppIYVStrpG_VQtqoEYOEpmkI-ODvroD-PEtqnD_TJMGAz_WMByvGZUNutrKQOMjiiDQOMjiiDQOMjiiD_YOKJFy_YOKJFy_YOKJFy_YOKJFy","XOHxuqE_RHzvqB-QGpljH_RGvsoF_PEwsoz-QFAxrC_RIEzuC_WLjihFSPLqqoAMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz_YOKJFy_YOKJFy","ZQFytnF_SIytoFXOFuqmC_SGBwrD_QGAvqy_RIAwsCZSIBxtzUQIihfDCAynnmCMLIfffzMLIfffzMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz","-THDztA-SIxsnFYPGxtpD_ULspmI-SICytCZRIusoFWRJutqCKIEjjiAIHFllkJIHFllkJIHFllkJMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz","_UIEAvA_TIFAwz_SIEAvC_VMyuqI_ULIEACXQJqnlCKHDrqoyIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJMLIfffzMLIfffzMLIfffz","_UKFBwA_SJFBxA_VLEBwB_XOJFAC_VOCywETLFolhwKHDrqoyIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJMLIfffz","_WKIEzA_VLEBxF_VLEBwB_XOJFAC_VOCywETLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJ","_WKIEzA_VLEBxF_VLEBxF_XOJFAC_VOCywETLFolhwTLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJ","_WKIEzA_VLEBxF_VLEBxF_VLEBxF_VOCywETLFolhwTLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJ"];function Cs(t){let e=t.length,n=t[0].length/7,o=t.flatMap(s=>Array.from({length:n},(i,r)=>Array.from({length:7},(f,a)=>{let l=e1.indexOf(s[r*7+a])/63;return a<6?2.4*l**2.2:l})));return(s,i)=>{let r=Math.min(n-1.001,Math.max(0,s-.5)),f=Math.min(e-1.001,Math.max(0,i-.5)),a=Math.floor(r),l=Math.floor(f),h=u=>{let m=(x,M)=>o[(l+M)*n+a+x][u];return(m(0,0)*(a+1-r)+m(1,0)*(r-a))*(l+1-f)+(m(0,1)*(a+1-r)+m(1,1)*(r-a))*(f-l)};return[[h(0),h(1),h(2)],[h(3),h(4),h(5)],h(6)]}}var s1=Cs(n1),r1=Cs(a1),Se=.00115,Ts=[Math.sin(.4),Math.cos(.4)],Re=[Math.cos(.36),Math.sin(.36)],c1=(t,e,n)=>s1((640+(n*Ts[1]-t*Ts[0]-.1566)/Se-150)/24,(262+(.775-e)/Se-240)/24),i1=(t,e,n)=>r1(t/Se/8,(248.5-(e*Re[0]-n*Re[1])/Se-112)/8),Pe=[1.2,.95,.6],l1=[.31,.205,.14],Be=[1.9,1.82,1.7];function f1(t,e,n,o,s,i){let r=s>=5&&s<=14,f=s===15,a=r?T(0,-.7,o[0]*i):0,l=bt((e-.43)/.3),h=.054-.01*T(.55,.9,l),u=.0016,m=.15,x=.04,M=2.4,A=.62,I=j(j([0,-1,-.15],[0,-.85,-.52],T(.05,.35,l)),[0,-.5,-.86],T(.6,.95,l));if(f)I=[0,-1,-.08],h=.064,m=.26,M=2.4;else if(r){let R=s<=8,P=T(R?.28:.26,.48,e);I=[0,-1,R?-.15-.25*P:-.1-.75*P],h=.018+.03*P,u=.0014+7e-4*P,m=.13+.03*P,x=0,M=3.2-.6*P,A=.3+.32*P;let U=T(-.2,-.75,o[2])*T(.1,.2,e);h+=.014*U,m+=.09*U}else{let R=T(-.3,-.8,o[1]);if(I=j(I,[.1*i,-.6,-.7],R),x+=.35*R,h+=.012*R,M+=.9*T(.55,.9,l),s===2||n>.27){let P=T(.2,.75,o[2]);I=j(j([0,-.72,-.7],[0,-.1,-1],T(.3,.9,o[1])),[.12*i,-1,0],P),h=.052+.02*P,u=.0017,m=.17,x=.06,M=2.5}}let[D,L,E]=c1(t,e+I[1]*h*.6,n+I[2]*h*.6);if(r){let R=T(.2,.06,e),P=T(.055,.03,e)*T(.0045,.001,Math.min(...[-.021,0,.021].map(U=>Math.abs(t-(s<=8?.08:.083)-U))))*T(-.1,.5,o[2]);D=j(D,[.98,.76,.5],.45*R),L=j(j(L,[.42,.3,.18],.45*R),[.05,.035,.025],P),D=j(D,[.16,.12,.08],P),E-=.12}let y=Math.max(a,f||r?0:T(-.4,-.9,o[1]));return{density:M,under:r?.2:.38,length:h,width:u,lift:m,hang:x,clump:A,flow:I,light:j(D,Pe,y*.75),dark:j(L,Ct(Pe,.5),y*.7),mean:E,deep:r?.68:.46,stray:.3}}function h1(t,e,n,o,s,i,r,f){let a=T(.005,-.08,n),l=T(.035,.06,t)*T(.035,.005,e)*T(.035,-.01,n),h=Math.max(a*T(.05,.085,t)*T(.05,-.005,e),T(-.082,-.12,e)*T(.045,-.03,n)),u=T(.04,.06,e)*T(-.03,-.07,n),[m,x]=[t-.0855,e-.047],M=m*.314+x*.95,A=(m*.95-x*.314)/(.004+.026*Math.max(0,1-M/.075)),I=t>.052&&e>.03&&n<-.05?T(-.008,.006,M)*T(-1.25,-.95,A):0,D=[t*i,e+.035,(n-.07)*1.15],L=Math.hypot(...D)||1,E=j(j(D.map(V=>V/L),[.8*i,-.55,-.35],l),[.5*i,-.9,-.25],h),[y,R]=[t-.0387,e-.0012],[P,U]=[y*.878+R*.479,R*.878-y*.479],J=P<0?Le.inner:Le.outer,F=(U>0?Le.upper:Le.lower)*(1-Math.min(1,Math.abs(P)/J)**de),B=n>-.03&&t>.015?Math.hypot(Math.max(0,Math.abs(U)-F),Math.max(0,Math.abs(P)-J)):1;E=j(E,U>0?[.45*i,1,-.4]:[.75*i,-.7,-.3],T(.011,.002,B)*T(-.017,-.006,P));let w=Math.hypot(t/.0245,(e+.0345)/.0215,(n-.114)/.021),C=s===4?e>-.085&&o[1]>-.5:o[1]<-.8&&e<-.07&&n>-.02&&t<.036||Math.abs(e+.0725)<.0045&&t>.03&&t<.0465&&n<.03&&n>-.01,k=B<(r?.0013:.0042)||w<1||(f?o[0]*i<.35-.9*Math.max(0,-o[1])||n>.05&&o[1]>-.25:C),O=.0095+.007*a+.006*l+.028*h+.009*u,N=7e-4+2e-4*a+4e-4*h,z=.12+.03*h+.1*u,Y=15-3*a-5.5*h,H=.3+.2*a+.12*h,v0=.7-.12*a;n>.03&&(O=.0065,N=7e-4,z=.09,Y=17,H=.15,v0=.85),O*=.45+.55*T(0,.014,B);let[e0,h0,u0]=i1(t+E[0]*i*O*.6,e+E[1]*O*.6,n),w0=T(-.12,-.15,e*Re[0]-n*Re[1]),D0=s===4?T(.03,.055,n):0;e0=j(j(e0,Pe,w0),Be,D0),h0=j(j(h0,Ct(Pe,.42),w0),Ct(Be,.5),D0),u0+=(.62-u0)*w0-.07*T(.03,.06,e);let q0=T(.008,.02,e)*T(.066,.05,e)*T(.07,.05,t),F0=Math.exp(-(((t-.021)/.0095)**2)-((e+.028)/.016)**2)*T(-.02,.01,n);if(e0=j(Ct(e0,1-.3*q0),[.72,.47,.24],.5*F0),h0=j(Ct(h0,1-.25*q0),[.3,.16,.07],.5*F0),I){let V=T(.3,.7,A)*T(.052,.034,M),vt=T(.02,.06,M),U0=T(-.45,-.95,A)*T(.04,.01,M),N0=j(j(l1,[.17,.135,.112],vt),[.03,.02,.014],.8*U0);E=j(E,j([.3*i,1,-.1],[.95*i,.4,.2],V),I),O=.0115+.0155*V,N=8e-4+2e-4*V,z=.12+.14*V,Y=13,H=.35,e0=j(e0,j(N0,Be,V),I),h0=j(h0,j(Ct(N0,.34),Ct(Be,.4),V),I),u0+=(.55+.15*V-u0)*I}let T0=r?Math.max(T(.0036,.002,B),.9*T(.005,.002,B)*T(-.009,-.013,P)):T(.0012,4e-4,B);if(f){let V=s===4?T(-.083,-.092,e):0;O=.0075,N=7e-4,z=.16,Y=9,H=.35,E=n>.055?[.35*i,-1,.1]:[.55*i,-.75,-.6],e0=j([.075,.088,.115],[.5,.5,.5],V),h0=j([.02,.02,.022],[.09,.095,.11],V),u0=.45}else if(s===4&&n>.02){let V=T(-.094,-.086,e)*D0;e0=j(e0,[.26,.28,.32],.8*V),h0=j(h0,[.05,.055,.065],.8*V)}return{density:k?0:Y,under:.3,length:O,width:N,lift:z,hang:.06*h,clump:H,flow:E,light:j(e0,[.03,.028,.027],T0),dark:j(h0,[.012,.012,.012],T0),mean:u0,deep:v0,stray:.12+.14*h}}function u1([t,e,n],o,s,i){if(i!==0&&i!==11&&!(i===10&&s===4))return null;let r=t<0?-1:1,f=s===3||s===4,a=f?h1(Math.abs(t),e-$o[1],n-$o[2],o,s,r,i===11,i===10):f1(Math.abs(t),e,n,o,s,r),l=y0(t*16+3,e*16,n*10),h=(.5*y0(t*13+7,e*13,n*13)+.35*y0(t*34,e*34+5,n*34))*T(.012,.045,a.length);a.flow=Et(a.flow,o),a.flow=Et(a.flow.map((M,A)=>M+h*(o[(A+1)%3]*a.flow[(A+2)%3]-o[(A+2)%3]*a.flow[(A+1)%3])),o),a.lift*=1+.4*l,a.light=a.light.map(M=>Math.max(M,.001)),a.dark=a.dark.map(M=>Math.max(M,.001));let u=(3.05/(2.8+2.05*o[1]+.55*o[1]*o[1]))**.75;a.light=Ct(a.light,1.08*u*(1+.08*l));let m=T(.7,2.2,Math.log(a.light[1]/a.dark[1]));a.dark=zs(Ct(a.dark,(.92-.42*m-.2*T(.3,.9,o[1]))*u),Ct(a.light,.75),.6*T(.03,.016,a.length)*(f?.15+.7*T(.5,1.3,a.light[1]):.35));let x=Ct(zs(a.dark,a.light,a.mean),.6+.35*T(.03,.016,a.length));return a.skin=[...x,Math.log(a.light[1]/a.dark[1])],a}var d1=`${Ee}${To}
// How far a point of the nose is from the black of a nostril: under 0 within it. The nostril is round, with a slit that
// curls out and up to the edge of the nose.
float nostril(vec3 at) {
  vec2 q = vec2(abs(at.x), at.y) - vec2(0.0112, 0.8158);
  float hole = length(q / vec2(1.12, 1.0)) - 0.0043;
  vec2 along = vec2(0.0088, 0.0030);
  float t = clamp(dot(q - vec2(0.002, -0.0012), along) / dot(along, along), 0.0, 1.0);
  float slit = length(q - vec2(0.002, -0.0012) - along * t + vec2(0.0, 0.0016 * t * (1.0 - t) * 4.0)) - mix(0.0021, 0.0004, t);

  return at.z > 0.785 ? min(hole, slit) : 1.0;
}

void dress(inout vec3 n, inout vec4 colour, inout vec4 surface, inout vec2 detailed, inout float relief, inout float ao) {
  if (vMaterial == 0 || vMaterial == 11) {
    undercoat(colour, detailed, relief);
  } else if (vMaterial == 3) {
    vec2 e = vSkin.xy;
    float r = length(e);
    vec2 ray = e / max(r, 1e-4);
    float fibres = noise3(vec3(ray * 9.0, r * 2.0)) * 0.6 + noise3(vec3(ray * 23.0, r * 5.0)) * 0.4;
    // The iris: fibres round the pupil, paler towards the middle, the dark ring of the limbus, lit from above through
    // the cornea (so brightest below the pupil, and in the shade of the lid at its top); round it the ball is dark, as
    // an animal's is.
    vec3 iris = colour.rgb * (0.62 + 0.7 * fibres) * (1.0 - 0.8 * smoothstep(0.48, 0.64, r)) * mix(1.6, 0.16, smoothstep(-0.25, 0.5, e.y));

    iris *= smoothstep(0.18, 0.235, r);
    colour.rgb = mix(iris, vec3(0.018, 0.013, 0.011), smoothstep(0.61, 0.67, r));
  } else if (vMaterial == 2) {
    // The pebbled leather of the nose.
    detailed.x = noise3(vLocal * 750.0) * (1.0 - smoothstep(0.12, 0.4, length(fwidth(vLocal)) * 750.0));
    relief = 0.0005;

    // The nostrils, black, and the groove that runs down from between them.
    float black = smoothstep(0.0011, -0.0004, nostril(vLocal));
    float groove = exp(-vLocal.x * vLocal.x * 2.2e6) * smoothstep(0.8225, 0.8165, vLocal.y) * step(0.78, vLocal.z);

    colour.rgb *= (1.0 - 0.97 * black) * (1.0 - 0.75 * groove);
    surface.z = max(surface.z, black);
    colour.a = mix(colour.a, 1.0, black);
  } else if (vMaterial >= 7) {
    // Inside the mouth it is darker the deeper it is; the tongue is in the shade of the roof of the mouth but for its
    // end, and has its groove.
    colour.rgb *= mix(0.03, 1.0, smoothstep(0.685, 0.764, vLocal.z));

    if (vMaterial == 8) {
      colour.rgb *= mix(vec3(0.1, 0.06, 0.1), vec3(1.0), smoothstep(0.004, 0.0185, (vLocal.z - 0.736) * 0.62 - (vLocal.y - 0.797) * 0.8));
      colour.rgb *= 1.0 - 0.4 * exp(-vLocal.x * vLocal.x * 3.0e5);
      detailed.x = noise3(vLocal * 1400.0) * (1.0 - smoothstep(0.15, 0.5, length(fwidth(vLocal)) * 1400.0));
      relief = 0.0002;
    }
  }
}

// What its wet eyes, nose, tongue and lips mirror.
vec3 finish(vec3 n, vec3 v, float shadow) {
  if (vMaterial != 3 && vMaterial != 2 && vMaterial != 8 && vMaterial != 10) {
    return vec3(0.0);
  }

  float eye = vMaterial == 3 ? 1.0 : 0.0;
  vec4 m = mirrors(n, v, eye);
  vec3 sky = irradiance(vec3(0.0, 1.0, 0.0)) / PI * vec3(0.75, 0.95, 1.3);
  float up = m.x;
  float sun = m.y;
  float lamp = m.z;
  float f = m.w;

  // (The upper lid keeps the sky from the top of the eye.)
  up *= 1.0 - 0.85 * eye * smoothstep(0.15, 0.45, vSkin.y);

  // (The nose is blue with it, and black in its nostrils.)
  if (vMaterial == 2) {
    return irradiance(vec3(0.0, 1.0, 0.0)) / PI * (vec3(0.012, 0.0215, 0.041) * up + vec3(0.05, 0.07, 0.1) * up * f)
      * smoothstep(-0.0002, 0.0014, nostril(vLocal)) + vec3(1.0, 0.98, 0.95) * (sun * 0.02 + lamp * 0.012);
  }

  return sky * up * mix(0.012 + 0.1 * f, 0.03 + 0.9 * f, eye) + vec3(1.0, 0.98, 0.95) * (sun * mix(0.03, 2.2, eye) + lamp * mix(0.02, 1.8, eye));
}
`;var Xt={skeleton:ks,neck:2,head:3,jaw:4,tail:15,coat:(t,e=Cn)=>Eo(t,u1,e,5,Cn*io),create(t,e,n){let o=Ao(t,n,Cn),s=Z0(t,e,{skin:d1,coat:!0,hair:o});return s.skeleton(ks),s.hair=o,s},dress(t,e){let n=e?.85:1;t.hair.dim(n),t.material(0,{color:[n,n,n],roughness:1}),t.material(2,{color:[.011,.015,.021],roughness:.7,metalness:.75}),t.material(10,{color:Vo("#0f0c0c"),roughness:.75,metalness:.5}),t.material(11,{color:[n,n,n],roughness:1}),t.material(3,{color:Vo("#b8ac99"),roughness:.6,glow:e?.15:0}),t.material(6,{color:Vo("#1c1a18"),roughness:.35}),t.material(7,{color:Vo("#2a1013"),roughness:.9}),t.material(8,{color:Vo("#c06a80"),roughness:.9}),t.material(9,{color:[1.6*n,1.52*n,1.36*n],roughness:.5})}};var Q=1/2.24,P0=-.1,it=1.45,Ws=.42,m1=0,Is=.24,pt=-5.4,mo=5.4,S0=-5.2,lt=4.4,b0=240,tt=230,p1=1.3,Ks=3.4,At=it+.22,Qt=128,Zt=384,Ds=256,Ls=768,v1=1/60,We=8,Ro=.3,H0=.78,Ge=p0.length*Q,Yo=it-Ge-.02,x1=p0.floor*Q,B0={f:[2.05,.05],w:[1.86,-.42],g:[1.9,1.16],c:[2.12,.42]},po=it+.1,g1=it+.2,ho={f:Q,w:Q,g:Q,c:.42/.36*Q},qn={f:1.87*Q,w:.98*Q,g:.98*Q,c:.4*Q},w1={f:"farmer",w:"wolf",g:"goat",c:"cabbage"},mt={f:.62,boat:.46,w:.62,g:.52},In={f:.56,w:.54,g:.45},It=.24,M1={f:.4,w:.55,g:.55},qe=1,Xo=.5,y1=.65,b1=.5,_e=.95,Bs=.62,E1=.48,Js=2.8,Ss=3*Math.PI/Js,Rs=.95,Ps=.85,A1={hop:.17,row:.26},Bo=1.4,F1=.5,k1=1.5,z1=2,qs=.55,Qo=.92,Dn=.09,Ln=.43,Bn=.4,T1=M0.high+.1,Oe=[.32,.66],_s=.41*Q,Os={at:p0.length*.973,high:p0.sheer+p0.rise+.022},Ue={y:p0.floor+M0.high+.028,z:[.25,.306]},So=.26,Ne={middle:.13,wide:.49},Us={clear:.13,dip:.145},Rt=2*Math.PI,C1=9500,I1=480,Sn=900,Rn=30,D1=.8,Ns=[[-.95,-1.15,.13,.4,0],[-.62,-.92,.1,2.1,1],[-1.05,-.62,.085,4,0],[.82,-1.62,.12,1.2,0],[1.02,-1.3,.09,5.1,1],[.6,-1.95,.08,3.3,0],[-.4,-2.2,.1,.9,1],[-.85,-2.5,.08,2.6,0]];function _n(t){let e=t;return()=>(e=e*16807%2147483647,(e-1)/2147483646)}var On=(t,e,n)=>{let o=Math.min(1,Math.max(0,(n-t)/(e-t)));return o*o*(3-2*o)};function He(t,e){let n=Math.imul(t,374761393)+Math.imul(e,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function uo(t,e){let n=Math.floor(t),o=Math.floor(e),s=t-n,i=e-o,r=s*s*(3-2*s),f=i*i*(3-2*i),a=He(n,o),l=He(n+1,o),h=He(n,o+1),u=He(n+1,o+1);return a+(l-a)*r+(h-a)*f+(a-l-h+u)*r*f}var Zo=t=>.09*Math.sin(.62*t-.48)+.035*Math.sin(1.7*t+1.1);function Pt(t,e){let n=Math.abs(t-Zo(e)),o=Math.max(0,1-(n/it)**2),s=On(it,it+Is,n),i=.026*(uo(t*3.1,e*3.1)-.5)+.012*(uo(t*9.3+4,e*9.3)-.5),r=.04*(uo(t*.9+7,e*.9)-.5)+.014*(uo(t*3.7,e*3.7+3)-.5),f=.07*On(it+Is,it+2.6,n);return P0-Ws*o**1.15+i*o+(m1-P0)*s+(r+f)*s}var Ht=new Float32Array((b0+1)*(tt+1));for(let t=0;t<=tt;t++)for(let e=0;e<=b0;e++)Ht[t*(b0+1)+e]=Pt(pt+(mo-pt)*e/b0,S0+(lt-S0)*t/tt);function Nt(t,e){let n=Math.min(b0-1e-4,Math.max(0,(t-pt)/(mo-pt)*b0)),o=Math.min(tt-1e-4,Math.max(0,(e-S0)/(lt-S0)*tt)),s=Math.floor(n),i=Math.floor(o),r=n-s,f=o-i,a=i*(b0+1)+s;return(Ht[a]*(1-r)+Ht[a+1]*r)*(1-f)+(Ht[a+b0+1]*(1-r)+Ht[a+b0+2]*r)*f}function L1(){let t=new Float32Array((b0+1)*(tt+1)*3),e=new Float32Array((b0+1)*(tt+1)*3),n=new Uint16Array(b0*tt*6),o=(mo-pt)/b0,s=(lt-S0)/tt,i=(f,a)=>Ht[Math.min(tt,Math.max(0,a))*(b0+1)+Math.min(b0,Math.max(0,f))];for(let f=0;f<=tt;f++)for(let a=0;a<=b0;a++){let l=f*(b0+1)+a,h=-(i(a+1,f)-i(a-1,f))/(2*o),u=-(i(a,f+1)-i(a,f-1))/(2*s),m=Math.hypot(h,1,u);t[l*3]=pt+o*a,t[l*3+1]=Ht[l],t[l*3+2]=S0+s*f,e[l*3]=h/m,e[l*3+1]=1/m,e[l*3+2]=u/m}let r=0;for(let f=0;f<tt;f++)for(let a=0;a<b0;a++){let l=f*(b0+1)+a;n.set([l,l+b0+1,l+1,l+1,l+b0+1,l+b0+2],r),r+=6}return{positions:t,normals:e,indices:n,extra:null}}function Hs(t,e){let n=[],o=[],s=[];for(let i=0;i<=e;i++)for(let r=0;r<=t;r++)n.push(2*r/t-1,0,2*i/e-1),o.push(0,1,0);for(let i=0;i<e;i++)for(let r=0;r<t;r++){let f=i*(t+1)+r;s.push(f,f+t+1,f+1,f+1,f+t+1,f+t+2)}return{positions:new Float32Array(n),normals:new Float32Array(o),indices:n.length/3>65535?new Uint32Array(s):new Uint16Array(s),extra:null}}function Un(t,e,n,o,s,i){let r=s-n,f=i-o,a=Math.max(0,Math.min(1,((t-n)*r+(e-o)*f)/(r*r+f*f)));return Math.hypot(t-n-a*r,e-o-a*f)}function Pn(t,e,n){let o=Math.sign(t)||1,s=o*po;return R0.every(i=>Math.hypot(t-o*B0[i][0],e-B0[i][1])>n&&Un(t,e,o*B0[i][0],B0[i][1],s,H0)>n*.8)&&Un(t,e,o*B0.f[0],B0.f[1],o*B0.c[0],B0.c[1])>n*.8&&!(Math.abs(e-H0)<.6&&Math.abs(t)<po+.25)}function B1(t,e){let n=Math.sign(t)||1,o=R0.reduce((s,i)=>Math.min(s,Math.hypot(t-n*B0[i][0],e-B0[i][1]),.08+1.3*Un(t,e,n*B0[i][0],B0[i][1],n*po,H0)),Math.hypot(t-n*po,e-H0));return Math.max(0,Math.min(1,1.25-o/.2))}var to=(function(){let e=_n(7),n=[],o=[],s=[],i=[],r=(a,l,h)=>Zo(l)+a*(it+h);for(let a of[-1,1]){for(let l=0,h=0;l<9&&h<600;h++){let u=-2.6+e()*4.6,m=r(a,u,-.06+e()*.14);if(Pn(m,u,.24)){let x=.025+e()*.045;n.push([m,Nt(m,u)+x*.25,u,x*1.3,x*.8,x,e()*6.3,1]);for(let M=0;M<2;M++){let A=.012+e()*.02,I=m+a*(e()-.4)*.12,D=u+(e()-.5)*.2;n.push([I,Nt(I,D)+A*.3,D,A*1.3,A*.75,A,e()*6.3,1])}l+=1}}for(let l=0,h=0;l<6&&h<600;h++){let u=a*(it+.45+e()*1.6),m=-2.2+e()*3.9;if(Pn(u,m,.32)){let x=.025+e()*.03;n.push([u,Nt(u,m)-x*.25,m,x*1.3,x*.6,x,e()*6.3,0]),l+=1}}[-2.1,-1.35,-.45,1.75,2.2].forEach(l=>{for(let h=0;h<4;h++){let u=l+(e()-.5)*.22,m=r(a,u,-.02+e()*.09);o.push([m,Nt(m,u),u,.2+e()*.12,.02+e()*.035,(a<0?1:-1)*Math.PI/2+(e()-.5)*.9])}}),s.push([a*3.2,Nt(a*3.2,-1.2),-1.2,.3],[a*2.15,Nt(a*2.15,-2.05),-2.05,.24],[a*3.15,Nt(a*3.15,1.35),1.35,.27]);for(let l=0,h=0;l<12&&h<900;h++){let[u,m]=[a*(it+.45+e()*1.9),-2.4+e()*4.4],x=e()<.45?1:0;if(Pn(u,m,.16)&&!s.some(([M,,A,I])=>Math.hypot(u-M,m-A)<I*1.7)){for(let M=0,A=4+Math.floor(e()*8);M<A;M++){let[I,D]=[e()*Rt,.2*e()**.7],[L,E]=[u+Math.sin(I)*D,m+Math.cos(I)*D];i.push([L,Nt(L,E),E,.045+e()*.03,x])}l+=1}}}let f=[[-3.4,-2.1,2.9,.08,.5],[-1.95,-3.1,2,.06,2.1],[-4.2,-.3,2.5,.1,4.4],[3.05,-2.2,3.1,.07,3.2],[4.1,-.6,2.5,.09,1.3],[2,-3.3,1.9,.05,5.2]].map(([a,l,h,u,m])=>[a,Nt(a,l),l,h,u,m,1-On(0,Ks,l-S0)]);return{stones:n,cattails:o,bushes:s,flowers:i,grove:f}})();function X2(t){let e=t<520;return{target:[0,.08,.3],points:[[-2.24,P0,-.7],[2.24,P0,-.7],[-2.24,P0,1.42],[2.24,P0,1.42],[-B0.f[0],qn.f+.3,B0.f[1]],[B0.f[0],qn.f+.3,B0.f[1]]],margin:e?.86:.95,azimuth:0,elevation:e?.72:.56,minElevation:.2,sway:e?.05:.1,period:34,nearest:.3,farthest:1.12,roam:{x:[-2.35,2.35],y:[.08,.72],z:[-1.4,1.5]}}}var a0=t=>t.toFixed(5),Hn=`vec2(${a0(2*At/Qt)}, ${a0((lt-S0)/Zt)})`,Nn=8,js=`
vec2 fineWaves(vec2 p, float t, float scale) {
  vec2 g = vec2(0.0);
  vec2 d0 = normalize(vec2(0.15, 1.0));
  vec2 d1 = normalize(vec2(-0.35, 1.0));
  vec2 d2 = normalize(vec2(0.6, 1.0));
  vec2 d3 = normalize(vec2(-0.8, 0.6));

  g += 0.004 * 13.0 * d0 * cos(13.0 * dot(d0, p) - 2.4 * t);
  g += 0.003 * 21.0 * d1 * cos(21.0 * dot(d1, p) - 3.1 * t);
  g += 0.002 * 34.0 * d2 * cos(34.0 * dot(d2, p) - 4.0 * t);
  g += 0.0012 * 55.0 * d3 * cos(55.0 * dot(d3, p) - 5.2 * t);

  return g * scale;
}
`,Gn=`
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);

  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
`,oo=`
uniform sampler2D uGround;

float ground(vec2 p) {
  vec2 uv = (p - vec2(${a0(pt)}, ${a0(S0)})) / vec2(${a0(mo-pt)}, ${a0(lt-S0)});

  uv = (uv * vec2(${b0}.0, ${tt}.0) + 0.5) / vec2(${b0+1}.0, ${tt+1}.0);

  return texture(uGround, uv).r;
}

float sheltered(vec2 p) {
  return texture(uGround, (p - vec2(${a0(pt)}, ${a0(S0)})) / vec2(${a0(mo-pt)}, ${a0(lt-S0)})).g;
}

vec2 waterUv(vec2 p) {
  return vec2((p.x + ${a0(At)}) / ${a0(2*At)}, (p.y - ${a0(S0)}) / ${a0(lt-S0)});
}

float edgeFade(vec2 p) {
  float d = min(min(p.x - ${a0(pt)}, ${a0(mo)} - p.x), ${a0(lt)} - p.y);

  return smoothstep(0.0, ${a0(p1)}, d) * smoothstep(0.0, ${a0(Ks)}, p.y - ${a0(S0)});
}
`,Vs=`
float meadowSun(vec3 world, vec3 n) {
  vec2 c = abs((uLightViewProj * vec4(world, 1.0)).xy);
  float shade = smoothstep(0.62, 0.95, sheltered(world.xz + uLightDir.xz * 1.5));

  return mix(shadowAt(world, n), shade, smoothstep(0.8, 0.98, max(c.x, c.y)));
}
`,S1=`
uniform sampler2DShadow uShadowMap;

float sunlit(vec3 world) {
  vec3 c = (uLightViewProj * vec4(world, 1.0)).xyz;
  vec3 q = c * 0.5 + vec3(0.5, 0.5, 0.5 - uShadow.y);
  vec2 r = vec2(2.6, 1.1) * uShadow.x;
  float side = max(abs(c.x), abs(c.y));
  float shade = smoothstep(0.62, 0.95, sheltered(world.xz + uLightDir.xz * 1.5));

  if (uShadow.z < 0.5 || side > 0.98) {
    return shade;
  }

  return mix(0.25 * (texture(uShadowMap, vec3(q.xy + r, q.z)) + texture(uShadowMap, vec3(q.xy - r, q.z))
    + texture(uShadowMap, vec3(q.xy + r.yx * vec2(1.0, -1.0), q.z)) + texture(uShadowMap, vec3(q.xy - r.yx * vec2(1.0, -1.0), q.z))),
    shade, smoothstep(0.8, 0.98, side));
}
`,R1=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
out vec3 vWorld;
out vec3 vNormal;

void main() {
  vWorld = aPosition;
  vNormal = aNormal;
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(aPosition, 1.0);
#else
  gl_Position = uViewProj * vec4(aPosition, 1.0);
#endif
}
`,P1=`
in vec3 vWorld;
in vec3 vNormal;
uniform vec3 uSoil;
uniform vec3 uMud;
uniform vec3 uSand;
uniform vec3 uStone;
uniform vec4 uWorn[12];
${Gn}${vs}
${oo}${Vs}
// Pebbles strewn on the ground, a grid of them: how far p is inside the nearest (1 its middle, 0 its edge, less than 0 outside
// it), its number, its slope.
vec4 pebbles(vec2 p) {
  vec4 best = vec4(-9.0, 0.0, 0.0, 0.0);

  for (int k = 0; k < 9; k++) {
    vec2 c = floor(p) + vec2(k % 3 - 1, k / 3 - 1);
    vec3 own = vec3(hash(c), hash(c + 17.3), hash(c + 41.7));
    vec2 d = p - c - 0.2 - 0.6 * own.xy;
    vec2 way = vec2(cos(own.z * 6.283), sin(own.z * 6.283));
    float size = 0.2 + 0.4 * own.x * own.z + 0.12 * own.y;
    vec2 q = vec2(dot(d, way), 1.4 * dot(d, vec2(-way.y, way.x))) / size;
    float inside = 1.0 - dot(q, q);

    best = inside > best.x ? vec4(inside, own.y, d / size) : best;
  }

  return best;
}

void main() {
  vec3 smoothly = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);
  vec2 p = vWorld.xz;
  float above = vWorld.y - ${a0(P0)};
  float pixel = max(length(dFdx(p)), length(dFdy(p)));
  float crumbs = noise(p * 24.0) * 0.3 + noise(p * 67.0) * 0.4 + mix(noise(p * 151.0), 0.5, smoothstep(0.2, 0.6, pixel * 151.0)) * 0.3;
  float ragged = 0.03 * (noise(p * 7.0) - 0.5) + 0.03 * (noise(p * 23.0) - 0.5);
  Turf grass = turf(p, sward(p));
  // How bare the ground is.
  float bare = smoothstep(0.2, 0.6, 1.0 - smoothly.y);

  for (int i = 0; i < 12; i++) {
    vec4 w = uWorn[i];

    bare = max(bare, w.w * (1.0 - smoothstep(w.z * 0.35, w.z, length(p - w.xy))));
  }

  bare = max(bare, 1.0 - smoothstep(0.02, 0.085, above + ragged));

  float grown = smoothstep(-0.14, 0.14, grass.light * 0.75 + 0.12 - 1.1 * bare + 0.25 * (crumbs - 0.5));
  // The earth, and the sand and the gravel at the water.
  float beach = 1.0 - smoothstep(0.015, 0.05, above + 0.7 * ragged);
  vec3 earth = mix(mix(uSoil, uMud, 0.35 + 0.4 * noise(p * 5.0)), uSand * vec3(0.8, 0.77, 0.72), beach) * (0.5 + 0.85 * crumbs);
  vec3 n = smoothly;

  if (above < 0.14 && grown < 0.99) {
    // (Gravel finer than the pixels is only its mean.)
    vec4 fine = pebbles(p * 83.0 + 7.0);
    vec4 coarse = pebbles(p * 34.0);
    float strewn = noise(p * 4.3 + 9.0);

    earth *= 1.0 - 0.35 * strewn;

    for (int k = 0; k < 2; k++) {
      vec4 one = k == 0 ? fine : coarse;
      float sharp = pixel * (k == 0 ? 83.0 : 34.0);
      float strong = step(one.y, k == 0 ? 0.45 + 0.5 * strewn : 0.2 + 0.6 * strewn) * (1.0 - 0.75 * smoothstep(0.25, 0.6, sharp));
      float there = strong * smoothstep(-2.0 * sharp, max(0.1, 2.0 * sharp), one.x);
      vec3 rock = mix(uStone, uSand, 0.6 * fract(one.y * 7.3)) * mix(0.4, 1.15, fract(one.y * 13.7));

      // (In the shade at its foot; on it the light changes from side to side.)
      earth *= 1.0 - 0.5 * strong * smoothstep(-1.1, 0.0, one.x);
      earth = mix(earth, rock * (0.8 + 0.4 * crumbs) * mix(0.55, 1.0, smoothstep(0.0, 0.5, one.x)), there);
      n = normalize(n + vec3(one.z, 0.0, one.w) * 1.5 * there);
    }
  }

  float wet = 1.0 - smoothstep(0.004, 0.03, above + 0.3 * ragged);
  Material m;

  m.albedo = mix(earth * mix(1.0, 0.55, wet), grass.albedo, grown);
  m.roughness = mix(mix(0.92, 0.3, wet), 0.8, grown);
  m.metalness = 0.0;
  m.emissive = vec3(0.0);
  m.ao = sheltered(p) * mix(1.0, 0.45 + 0.5 * min(grass.light, 1.0), grown);
  mirrored = mix(0.7, 0.3, grown);
  n = normalize(mix(n, vec3(smoothly.x, 0.0, smoothly.z) + grass.n, grown));
  writeColor(mix(uFog.rgb, shade(m, vWorld, n, v, meadowSun(vWorld, smoothly)), edgeFade(p)), 1.0);
}
`,q1=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aBlade;
layout(location = 4) in vec4 aVary;
uniform float uTime;
uniform float uWind;
uniform float uLean;
${oo}
out vec3 vWorld;
out vec3 vNormal;
out float vHeight;
flat out float vShade;

void main() {
  float h = aPosition.y;
  float c = cos(aBlade.w);
  float s = sin(aBlade.w);
  float gust = sin(uTime * 1.4 - aBlade.y * 2.1 + aBlade.x * 0.5) * 0.6 + sin(uTime * 3.1 + aVary.x * 6.2831853) * 0.25;
  float bend = h * h * aBlade.z;
  vec3 tangent = vec3(c, 0.0, -s);
  vec3 lean = vec3(sin(aVary.z), 0.0, cos(aVary.z)) * uLean + vec3(0.0, 0.0, gust * uWind);
  vec3 base = vec3(aBlade.x, ground(aBlade.xy) - 0.004, aBlade.y);
  vec3 world = base + tangent * (aPosition.x * aVary.w * (1.0 - 0.88 * h)) + vec3(0.0, h * aBlade.z, 0.0) + lean * bend;

  world.y -= dot(lean, lean) * bend * 0.3;
  vWorld = world;
  vNormal = normalize(vec3(s, 0.9, c));
  vHeight = h;
  vShade = aVary.y;
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,_1=`
in vec3 vWorld;
in vec3 vNormal;
in float vHeight;
flat in float vShade;
uniform vec3 uBase;
uniform vec3 uTip;
uniform vec3 uDry;
${oo}${Vs}
void main() {
  vec3 n = normalize(vNormal);

  if (!gl_FrontFacing) {
    n = vec3(-n.x, n.y, -n.z);
  }

  vec3 v = normalize(uCamera.xyz - vWorld);
  vec3 tip = mix(uTip, uDry, smoothstep(0.72, 1.0, vShade) * 0.7);
  Material m;

  m.albedo = mix(uBase, tip, vHeight) * (0.82 + 0.36 * vShade);
  m.roughness = 0.6;
  m.metalness = 0.0;
  m.emissive = vec3(0.0);
  m.ao = mix(0.5, 1.0, vHeight) * sheltered(vWorld.xz);

  float shadow = meadowSun(vWorld, n);
  vec3 color = shade(m, vWorld, n, v, shadow);

  // Light through the blade towards its tip.
  color += m.albedo * max(dot(-v, uLightDir.xyz), 0.0) * vHeight * 0.35 * uLightColor.rgb * uLightDir.w * shadow;
  writeColor(mix(uFog.rgb, color, edgeFade(vWorld.xz)), 1.0);
}
`,O1=`${ct}
uniform sampler2D uState;
uniform vec2 uTexel;
uniform float uFlow;
uniform vec4 uSource[${We}];
${oo}
in vec2 vUv;
out vec4 outColor;

void main() {
  vec2 uv = vUv - vec2(0.0, uFlow);
  vec4 now = texture(uState, uv);
  vec4 l = texture(uState, uv - vec2(uTexel.x, 0.0));
  vec4 r = texture(uState, uv + vec2(uTexel.x, 0.0));
  vec4 d = texture(uState, uv - vec2(0.0, uTexel.y));
  vec4 u = texture(uState, uv + vec2(0.0, uTexel.y));
  float next = (2.0 * now.r - now.g + 0.42 * (l.r + r.r + d.r + u.r - 4.0 * now.r)) * 0.992;
  float foam = mix(now.b, (l.b + r.b + d.b + u.b) * 0.25, 0.12) * 0.992;

  next *= smoothstep(0.0, 0.04, vUv.y) * smoothstep(1.0, 0.96, vUv.y);

  for (int i = 0; i < ${We}; i++) {
    vec4 s = uSource[i];

    if (s.w != 0.0) {
      vec2 delta = (vUv - s.xy) / uTexel;
      float spot = exp(-dot(delta, delta) / (s.z * s.z));

      next += s.w * spot;
      foam += abs(s.w) * 55.0 * spot;
    }
  }

  vec2 world = vec2(mix(${a0(-At)}, ${a0(At)}, vUv.x), mix(${a0(S0)}, ${a0(lt)}, vUv.y));
  float wet = 1.0 - step(${a0(P0-.003)}, ground(world));

  outColor = vec4(next * wet, now.r * wet, min(foam, 1.0) * wet, 1.0);
}
`,U1=`
layout(location = 0) in vec3 aPosition;
uniform sampler2D uWaves;
uniform vec2 uTexel;
uniform float uTime;
${oo}
${js}
out vec3 vBefore;
out vec3 vAfter;

vec3 bed(vec3 p, vec3 r) {
  float t = max(p.y - ground(p.xz), 0.0) / max(-r.y, 0.2);

  for (int i = 0; i < 3; i++) {
    vec3 q = p + r * t;

    t = max(t - (q.y - ground(q.xz)) / max(-r.y, 0.2), 0.0);
  }

  return p + r * t;
}

void main() {
  vec2 uv = aPosition.xz * 0.5 + 0.5;
  vec3 p = vec3(mix(${a0(-At)}, ${a0(At)}, uv.x), ${a0(P0)}, mix(${a0(S0)}, ${a0(lt)}, uv.y));
  float h = texture(uWaves, uv).r * ${a0(Ro)};
  vec2 slope = vec2(texture(uWaves, uv + vec2(uTexel.x, 0.0)).r - texture(uWaves, uv - vec2(uTexel.x, 0.0)).r,
    texture(uWaves, uv + vec2(0.0, uTexel.y)).r - texture(uWaves, uv - vec2(0.0, uTexel.y)).r) * ${a0(Ro)} / (2.0 * ${Hn});

  slope += fineWaves(p.xz, uTime, 1.0);

  vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y));
  vec3 light = -uLightDir.xyz;

  vBefore = bed(p, refract(light, vec3(0.0, 1.0, 0.0), 0.75));
  vAfter = bed(p + vec3(0.0, h, 0.0), refract(light, n, 0.75));
  gl_Position = vec4(waterUv(vAfter.xz) * 2.0 - 1.0, 0.0, 1.0);
}
`,N1=`
in vec3 vBefore;
in vec3 vAfter;
out vec4 outColor;

void main() {
  float before = length(dFdx(vBefore)) * length(dFdy(vBefore));
  float after = length(dFdx(vAfter)) * length(dFdy(vAfter));

  outColor = vec4(clamp(before / max(after, 1e-12), 0.0, ${Nn.toFixed(1)}) / ${Nn.toFixed(1)}, 0.0, 0.0, 1.0);
}
`,H1=`
layout(location = 0) in vec3 aPosition;
uniform sampler2D uWaves;
uniform float uHasWaves;
out vec3 vWorld;
out vec2 vUv;

void main() {
  vec2 uv = aPosition.xz * 0.5 + 0.5;
  vec3 world = vec3(mix(${a0(-At)}, ${a0(At)}, uv.x), ${a0(P0)}, mix(${a0(S0)}, ${a0(lt)}, uv.y));

  world.y += texture(uWaves, uv).r * ${a0(Ro)} * uHasWaves;
  vWorld = world;
  vUv = uv;
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,G1=`
in vec3 vWorld;
in vec2 vUv;
uniform sampler2D uReflection;
uniform sampler2D uCaustics;
uniform sampler2D uWaves;
uniform float uHasWaves;
uniform vec2 uTexel;
uniform vec4 uWater;
uniform vec3 uScatter;
uniform vec3 uAbsorb;
uniform vec3 uFoam;
uniform vec3 uSand;
uniform vec3 uMud;
uniform vec3 uStone;
uniform vec3 uWeed;
uniform vec3 uFirst;
${Gn}
${oo}
${js}
vec3 sky(vec3 r) {
  vec3 radiance = vec3(0.0);

  for (int i = 0; i < 5; i++) {
    radiance += sgFiltered(uEnv[2 * i], uEnv[2 * i + 1].rgb, r, 400.0);
  }

  return radiance;
}

// How far the ray from p along r goes in the water. (It makes more of the bed's slope than there is: towards a bank the
// water is deeper than the bed alone would have it, and away from one shallower.)
float march(vec3 p, vec3 r) {
  float t = max(p.y - ground(p.xz), 0.0) / max(-r.y, 0.15);

  for (int i = 0; i < 4; i++) {
    vec3 q = p + r * t;

    t = max(t - (q.y - ground(q.xz)) / max(-r.y, 0.15), 0.0);
  }

  return t;
}

// The riverbed: sand rippled across the current, mud at the edge, pebbles towards the banks, weed in the deep.
vec3 bedColor(vec2 p, float depth) {
  float ripples = sin(p.y * 46.0 + noise(p * 5.0) * 5.0) * 0.5 + 0.5;
  vec3 sand = uSand * (0.82 + 0.12 * ripples + 0.12 * noise(p * 90.0));
  float stones = smoothstep(0.55, 0.75, noise(p * 26.0)) * (1.0 - smoothstep(0.08, 0.25, depth));
  vec3 color = mix(sand, uStone * (0.7 + 0.5 * noise(p * 60.0)), stones);
  float weed = smoothstep(0.55, 0.8, noise(p * 3.0 + 11.0)) * smoothstep(0.12, 0.3, depth);

  color = mix(color, uWeed * (0.7 + 0.5 * noise(p * 40.0)), weed * 0.8);

  return mix(uMud * 0.6, color, smoothstep(0.0, 0.035, depth));
}

void main() {
  vec2 p = vWorld.xz;
  float t = uWater.x;
  vec2 g = fineWaves(p, t, 0.5);

  vec4 state = texture(uWaves, vUv);
  float steep = 0.0;

  if (uHasWaves > 0.0) {
    float l = texture(uWaves, vUv - vec2(uTexel.x, 0.0)).r;
    float r = texture(uWaves, vUv + vec2(uTexel.x, 0.0)).r;
    float d = texture(uWaves, vUv - vec2(0.0, uTexel.y)).r;
    float u = texture(uWaves, vUv + vec2(0.0, uTexel.y)).r;
    vec2 slope = vec2(r - l, u - d) * ${a0(Ro)} / (2.0 * ${Hn});

    g += slope;
    steep = length(slope);
  }

  vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
  vec3 v = normalize(uCamera.xyz - vWorld);
  float fresnel = 0.02 + 0.98 * pow(1.0 - max(dot(n, v), 0.0), 5.0);
  vec3 reflected = sky(reflect(-v, n));

  if (uWater.y > 0.5) {
    vec4 mirrored = texture(uReflection, gl_FragCoord.xy * uViewport.zw + n.xz * 0.045);
    vec3 decoded = mirrored.rgb / max(1.0 - max(max(mirrored.r, mirrored.g), mirrored.b), 0.02);

    reflected = mix(reflected, decoded, mirrored.a);
  }

  vec3 ray = refract(-v, n, 0.75);
  float depthHere = vWorld.y - ground(p);
  // How deep it is under this point is worked out for an eye at the scene's home, wherever the reader has gone: the water
  // keeps its colours when they come nearer or walk round it.
  vec3 first = refract(-normalize(uFirst - vWorld), n, 0.75);
  float travel = march(vWorld, first) * max(-first.y, 0.15) / max(-ray.y, 0.15);
  vec3 bedPoint = vWorld + ray * travel;
  float depth = max(${a0(P0)} - bedPoint.y, 0.0);
  float caustic = uWater.z > 0.5 ? texture(uCaustics, waterUv(bedPoint.xz)).r * ${Nn.toFixed(1)} : 1.0;
  vec3 L = uLightDir.xyz;
  vec3 sunlight = uLightColor.rgb * uLightDir.w * max(L.y, 0.0) * caustic * exp(-uAbsorb * depth / max(L.y, 0.3))
    * shadowAt(bedPoint, vec3(0.0, 1.0, 0.0));
  vec3 skylight = irradiance(vec3(0.0, 1.0, 0.0)) * exp(-uAbsorb * depth * 1.4);
  vec3 bed = bedColor(bedPoint.xz, depth) * (sunlight + skylight) / PI;
  vec3 scattered = uScatter * irradiance(vec3(0.0, 1.0, 0.0)) / PI * (1.0 - exp(-2.6 * travel));
  vec3 color = mix(bed * exp(-uAbsorb * travel) + scattered, reflected, fresnel);

  Material glint;

  glint.albedo = vec3(0.0);
  glint.roughness = 0.07;
  glint.metalness = 0.0;
  glint.emissive = vec3(0.0);
  glint.ao = 1.0;

  float shadow = shadowAt(vWorld, n);

  color += brdf(glint, n, v, L, uLightColor.rgb * uLightDir.w) * shadow;

  float churn = noise(vec2(p.x * 16.0, p.y * 9.0 - t * 0.9)) * 0.6 + noise(vec2(p.x * 37.0, p.y * 23.0 - t * 1.7)) * 0.4;
  float bubbles = noise(p * vec2(58.0, 42.0) + vec2(0.0, -t * 0.4)) * 0.6 + noise(p * 131.0) * 0.4;
  float foam = (1.0 - smoothstep(0.0, 0.006, depthHere + (churn - 0.5) * 0.006)) * 0.75;

  foam = max(foam, smoothstep(0.3, 0.75, state.b * 1.3 + (bubbles - 0.5) * 0.9) * 0.8 * smoothstep(0.02, 0.12, state.b));
  foam = max(foam, smoothstep(0.5, 1.0, steep) * 0.5);

  vec3 lit = (irradiance(vec3(0.0, 1.0, 0.0)) + uLightColor.rgb * uLightDir.w * max(L.y, 0.0) * shadow) / PI;

  writeColor(mix(uFog.rgb, mix(color, uFoam * lit, foam), edgeFade(p)), 1.0);
}
`,W1=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aTag;
layout(location = 3) in vec4 aPad;
layout(location = 4) in float aFlower;
uniform sampler2D uWaves;
uniform float uHasWaves;
uniform vec2 uTexel;
uniform float uTime;
${oo}
out vec3 vWorld;
out vec3 vNormal;
out vec2 vLocal;
flat out int vPart;

void main() {
  vec3 p = aPosition * aPad.z * (aTag.x > 0.5 ? aFlower : 1.0);
  float yaw = aPad.w + 0.12 * sin(uTime * 0.45 + aPad.x * 7.0);
  float c = cos(yaw);
  float s = sin(yaw);
  vec2 uv = waterUv(aPad.xy);
  float h = texture(uWaves, uv).r * uHasWaves;
  vec2 slope = vec2(texture(uWaves, uv + vec2(uTexel.x, 0.0)).r - texture(uWaves, uv - vec2(uTexel.x, 0.0)).r,
    texture(uWaves, uv + vec2(0.0, uTexel.y)).r - texture(uWaves, uv - vec2(0.0, uTexel.y)).r)
    * ${a0(Ro)} / (2.0 * ${Hn}) * uHasWaves;
  vec3 n = vec3(c * aNormal.x + s * aNormal.z, aNormal.y, -s * aNormal.x + c * aNormal.z);

  p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  p.y += dot(slope, p.xz);
  n = normalize(n - vec3(slope.x, 0.0, slope.y) * n.y);

  vec3 world = vec3(aPad.x, ${a0(P0)} + h * ${a0(Ro)} + 0.006, aPad.y) + p;

  vWorld = world;
  vNormal = n;
  vLocal = aPosition.xz;
  vPart = int(aTag.x + 0.5);
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,K1=`
in vec3 vWorld;
in vec3 vNormal;
in vec2 vLocal;
flat in int vPart;
uniform vec3 uPad;
uniform vec3 uPetal;
uniform vec3 uHeart;

void main() {
  vec3 n = normalize(vNormal);

  if (!gl_FrontFacing) {
    n = -n;
  }

  vec3 v = normalize(uCamera.xyz - vWorld);
  float translucency = 0.0;
  Material m;

  m.metalness = 0.0;
  m.emissive = vec3(0.0);
  m.ao = 1.0;

  if (vPart == 0) {
    float r = length(vLocal);
    float veins = pow(abs(cos(atan(vLocal.x, vLocal.y) * 9.0)), 24.0) * smoothstep(0.08, 0.3, r) * (1.0 - smoothstep(0.78, 0.92, r));
    float rim = smoothstep(0.86, 0.99, r);

    m.albedo = mix(uPad * (0.82 + 0.3 * r) * (1.0 - 0.22 * veins), uPad * vec3(1.5, 0.7, 0.55), rim * 0.55);
    m.roughness = 0.3;
  } else if (vPart == 1) {
    m.albedo = uPetal;
    m.roughness = 0.5;
    translucency = 0.7;
  } else {
    m.albedo = uHeart;
    m.roughness = 0.55;
    m.emissive = uHeart * 0.12;
  }

  float shadow = shadowAt(vWorld, n);
  vec3 color = shade(m, vWorld, n, v, shadow);

  color += m.albedo * translucency * max(dot(-n, uLightDir.xyz), 0.0) * uLightColor.rgb * uLightDir.w * 0.35;
  writeColor(color, 1.0);
}
`,J1=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aFly;
uniform float uTime;
uniform float uSize;
uniform float uBlink;
out vec2 vCorner;
out float vGlow;

void main() {
  float t = uTime * 0.3 + aFly.w * 6.2831853;
  vec3 centre = vec3(aFly.x + 0.22 * sin(t * 1.3) + 0.08 * sin(t * 3.1 + 1.0), aFly.z + 0.05 * sin(t * 2.3),
    aFly.y + 0.22 * cos(t * 1.1) + 0.08 * cos(t * 2.7));
  vec3 right = vec3(uView[0][0], uView[1][0], uView[2][0]);
  vec3 up = vec3(uView[0][1], uView[1][1], uView[2][1]);

  vGlow = mix(0.8, 0.15 + 0.85 * pow(max(0.0, sin(uTime * (1.1 + aFly.w * 0.8) + aFly.w * 40.0)), 4.0), uBlink);
  vCorner = aPosition.xz;
  gl_Position = uViewProj * vec4(centre + (right * aPosition.x + up * aPosition.z) * uSize, 1.0);
}
`,j1=`
in vec2 vCorner;
in float vGlow;
uniform vec4 uColor;

void main() {
  float a = exp(-dot(vCorner, vCorner) * 5.0) * vGlow;

  if (a < 0.01) {
    discard;
  }

  writeColor(uColor.rgb * a, a * uColor.a);
}
`,Gs={prowl:0,lunge:0,jaws:0,shake:0,sniff:0,notice:0,graze:0,low:0,gape:0,tug:0,chew:0,startle:0,away:1,buckle:0,fall:0,slump:0,aside:0,sunk:0,grief:0,aim:0,reach:0,height:0};function V1(){let t=[-1,0,0,1,0,0,-.8,.34,0,.8,.34,0,-.52,.68,0,.52,.68,0,0,1,0],e=t.map((o,s)=>s%3===2?1:0),n=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6];return{positions:new Float32Array(t),normals:new Float32Array(e),indices:new Uint16Array(n),extra:null}}var G0=t=>t*t*(3-2*t),O0=t=>Math.min(1,Math.max(0,t));async function Q2(){let t=await Promise.all([wa,ga,va,xa].map(As));return Fs((function*(){let n=yield*jo(t[0]),o=yield*jo(t[1]),s=yield*jo(t[2]),i=yield*jo(t[3]);return{w:[n,yield*Xt.coat(n,36e3)],g:[o,yield*dt.coat(o,36e3)],c:[s],farmer:[i,yield*Co.coat(i)],plants:yield*ls(),banks:yield*De.meshes(to)}})())}function $1(t,e,n){let{gl:o}=t,s={w:Xt.create(t,...n.w),g:dt.create(t,...n.g),c:he.create(t,...n.c)},i=Co.create(t,...n.farmer),r=Z0(t,un.mesh()),f=Z0(t,un.lid(),{mask:!0}),a=Ot.mesh(),l=[0,1,2,3].map(()=>Z0(t,a)),h=Z0(t,dn.mesh()),u=De.create(t,n.banks,P0),m=fs(t,{trees:to.grove,bushes:to.bushes},n.plants),x=new Float32Array(Ht.length*2);Ht.forEach((d,p)=>{x[p*2]=d,x[p*2+1]=m.shelter(pt+(mo-pt)*(p%(b0+1))/b0,S0+(lt-S0)*Math.floor(p/(b0+1))/tt)});let M=[...Object.values(s),i,r,f,...l,h,...u,m],A=t.text.batch(56),I={world:!1,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:.2},D=Object.fromEntries([...R0,"ink"].map(d=>[d,new Float32Array(3)])),L=new Float32Array(4),E=new Float32Array(We*4),y=new Float32Array(48),R=new Float32Array(Sn*8),P=new Float32Array(Ns.flat()),U=new Float32Array(Rn*4),J=_n(23),F=Object.fromEntries(R0.map(d=>[d,{x:0,y:0,z:0,yaw:0,phase:0,walk:0,sit:0,bend:0,high:0,jump:-1,holding:!1,carried:!1,stoop:null,lift:0,...Gs}])),B={f:!1,w:!1,g:!1,c:!1,boat:!1},w={start:-10,x:0,z:0,heading:0,splashed:!0},C={x:1e9,z:1e9},k={},O=e&&e.palette||{},N=e&&e.state||0,z=null,Y=[],H=null,v0=!1,e0=null,h0=null,u0=Y0(N,"f")?Yo:-Yo,w0=P0,D0=0,q0=0,F0=0,T0=-10,V=0,vt=0,U0=3,N0=0,C0=null,E0=null,W0=null,xt=!0;t.floor.height=P0-Ws-.6,t.floor.footprint=[0,0,.01,.01],t.floor.contact=0,t.floor.reach=.01,t.floor.pool=.01,t.floor.shadowReach=.01,t.bounds.center=[0,.2,-.3],t.bounds.radius=3.7,t.reflection={height:P0};let vo=(function(){let p=_n(11),c=[[],[]],g=(b,S,_,W,$,r0=p()*Rt,m0=0)=>{c[Math.abs(b-Zo(S))<it+.36?0:1].push(b,S,_,r0,p(),W,$,m0)},v=0;for(;v<C1;){let b=(p()-.5)*8.6,S=-4.4+p()*7,_=Pt(b,S)-P0,W=B1(b,S),$=O0(1.4*uo(b*1.3+4,S*1.3)+.7*uo(b*4.2,S*4.2)-.55);_<.01+.08*uo(b*7,S*7)||p()<.45*W+(_<.09?.35:0)+(S<-2.6?.4:0)||(g(b,S,(.03+.034*$+.008*p())*(1-.68*W),.012+.022*p(),.45+.6*p()),v+=1)}R0.forEach(b=>[-1,1].forEach(S=>{for(let _=0;_<90;_++){let[W,$]=[p()*Rt,.21*Math.sqrt(p())];g(S*B0[b][0]+Math.sin(W)*$,B0[b][1]+Math.cos(W)*$,.015+.011*p()+.04*$,.014,.35+.5*p())}}));let q=[...to.grove,...to.grove,...to.grove,...to.bushes];for(let b=0;b<I1;b++){let[S,,_,W]=q[b%q.length],$=p()*Rt,r0=p()**2,m0=W*(b%q.length<3*to.grove.length?.064+.06*r0:.75+.5*r0);g(S+Math.sin($)*m0,_+Math.cos($)*m0,.06+(.08-.05*r0)*p(),.012,.5)}for(v=0;v<Sn;){let b=p()<.5?-1:1,S=-2.8+p()*5.4,_=Zo(S)+b*(it-.05+p()**1.5*.17);if(Math.abs(S-H0)<.62)continue;let W=v*8;R[W]=_,R[W+1]=S,R[W+2]=.1+p()*.15,R[W+3]=p()*Math.PI,R[W+4]=p(),R[W+5]=p(),R[W+6]=(b<0?1:-1)*Math.PI/2+(p()-.5)*1.3,R[W+7]=.0028+p()*.0025,v+=1}for(let b=0;b<Rn;b++)U[b*4]=(p()-.5)*5.6,U[b*4+1]=-2+p()*3.6,U[b*4+2]=.12+p()*.45,U[b*4+3]=p();return c.map(b=>new Float32Array(b))})(),K0=xs(t,{land:`${Gn}${oo}${S1}`,tufts:vo});[...R0.flatMap(d=>[-1,1].map(p=>[p*B0[d][0],B0[d][1],.17,.25])),[-po-.05,H0,.26,.6],[po+.05,H0,.26,.6]].forEach((d,p)=>y.set(d,p*4));let ft=(d,p)=>O[d]||p,l0=d=>Bt(d,[]),Dt=(d,p,c)=>d.map((g,v)=>g+(p[v]-g)*c);function ot(){let{colors:d,dark:p}=t,c=v=>l0(v).map((q,b)=>q*(p?[.36,.52,.62][b]:1));k.soil=l0(p?"#3a2b20":"#7a5c3e"),k.mud=l0(p?"#251c15":"#4d3b2b"),k.sand=l0(p?"#5f513d":"#c2a87c"),k.stone=l0(p?"#55524e":"#8e8a84"),k.weed=l0(p?"#16261a":"#3e5a2e"),k.reedBase=c("#3f5426"),k.reedTip=c("#97a35c"),k.reedDry=c("#c9b46a"),k.scatter=l0(p?"#0d2b2c":"#2f6058"),k.absorb=[1.55,.62,.72],k.foam=p?[.5,.56,.62]:[.95,.97,1],k.pad=p?[.0351,.1584,.0414]:[.0671,.239,.0328],k.petal=l0(p?"#f1dbe6":"#fff0f5").map(v=>v*(p?.8:1)),k.heart=l0("#f3c63c"),k.red=l0(d.red),k.warm=l0(d.yellow),k.ink=l0(p?d.text:d.ink),k.item=Object.fromEntries(R0.map(v=>[v,l0(ft(v,"#888888"))])),Xt.dress(s.w,p),dt.dress(s.g,p,v0),he.dress(s.c,p),Co.dress(i,p,Dt([.42,.08,.02],k.item.f,.35)),r.material(0,{color:l0(ft("boat",p?"#d98a12":"#9a4a12")),roughness:.42,detail:[1,14,5e-4,0]}),r.material(1,{color:l0(p?"#8a613d":"#b58552"),roughness:.75,detail:[1,14,5e-4,0]}),r.material(2,{color:l0(p?"#7a5636":"#a87a4b"),roughness:.8,detail:[1,9,6e-4,1]}),r.material(3,{color:l0("#4a3222"),roughness:.55,detail:[1,30,4e-4,2]}),r.material(4,{color:l0("#3a3a3c"),roughness:.35,metalness:1}),r.material(5,{color:l0("#4a3222"),roughness:.55,detail:[1,30,4e-4,3]}),r.material(6,{color:l0(p?"#8a613d":"#b58552"),roughness:.7,detail:[1,14,5e-4,4]}),l.forEach(v=>{v.material(0,{color:l0(p?"#a98458":"#cfa877"),roughness:.6,detail:[1,24,4e-4,4]}),v.material(1,{color:l0("#3b2a1d"),roughness:.5,detail:[2,40,8e-4,0]})}),h.material(0,{color:l0("#4b6a5c"),roughness:.3,metalness:.3}),h.material(1,{color:l0("#e3e8e6"),roughness:.22,metalness:.6}),h.material(2,{color:l0("#d27a40"),roughness:.5,translucency:.5}),h.material(3,{color:l0("#101012"),roughness:.1}),u.forEach(v=>De.dress(v,p)),m.dress(p),K0.dress(p);let g=p?[.05,.08,.16]:[0,0,0];M.forEach(v=>v.rim.set(g)),s.c.rim.fill(0),se(p?d.surface:d.surface2,I.halo),I.halo[3]=.92,R0.forEach(v=>se(ft(v,"#888888"),D[v])),se(p?d.text:d.ink,D.ink),t.fog=p?.02:0,xt=!0}function Po(){((p,c,g)=>g.forEach((v,q)=>{let[b,S,_,W,$,r0]=c[v];p.joint(q+1,b,S,_,W,$,r0,0)}))(h,dn.joints,["tail"])}let j0=(d,p)=>[p*B0[d][0],B0[d][1]],gt=d=>d<0?1.2:-1.2,Wn=()=>w0+x1,_0=d=>d*Math.PI/2,eo=d=>d-Rt*Math.round(d/Rt);function Ke(d){if(!z)return(Y0(N,"f")?1:-1)*Yo;let p=O0((d-z.rowStart)/(z.rowEnd-z.rowStart)),c=.016*Math.sin(Math.PI*p)*Math.sin(Ss*(d-z.rowStart));return z.from*Yo+(z.to-z.from)*Yo*O0(G0(p)+c)}function Kn(d,p,c){let g=d,v=-d,q=p.find(K=>K!=="f")||null,b=q&&q!=="c"?q:null,S=q==="c",_={},W={},$={},r0={},m0=[],f0=K=>({ground:K}),Z=K=>({boat:K}),x0=K=>f0([K*po,H0]),g0=K=>f0([K*g1,H0]),X=(K,t0)=>Math.atan2(t0[0]-K[0],t0[1]-K[1]),G=(K,t0,L0,wt={})=>{let qt=W[K]||0,et={t0:qt,t1:qt+L0,kind:t0,phase:$[K]||0,faced:r0[K]??gt(g),...wt};return(_[K]=_[K]||[]).push(et),W[K]=et.t1,r0[K]=et.yaw??(t0==="turn"?et.to:_0(-g)),et},c0=(K,t0)=>K.ground?Math.hypot(t0.ground[0]-K.ground[0],t0.ground[1]-K.ground[1]):Math.abs(t0.boat-K.boat)*Q,n0=(K,t0)=>Math.max(2*It,K/t0+It),o0=(K,t0,L0,wt,qt)=>{let et=c0(t0,L0),_o=K==="f"?Math.max(1,Math.ceil(et/(In.f/2)-.12)):0,ia=_o?_o*Math.PI:et/In[K]*Rt,la=t0.ground?X(t0.ground,L0.ground):_0(Math.sign(L0.boat-t0.boat)),Xe=G(K,"walk",n0(et,wt),{from:t0,to:L0,way:la,round:ia,wide:_o?Math.min(1,et/(_o*In.f/2)):1,phase:$[K]??(_o?Math.PI/2:0),...qt});return r0[K]=Xe.face??la,$[K]=Xe.phase+ia,Xe},V0=(K,t0)=>{let L0=Math.hypot(t0[0]-K[0],t0[1]-K[1])||1;return[K[0]+(t0[0]-K[0])/L0*_s,K[1]+(t0[1]-K[1])/L0*_s]},J0=g*M0.seat,A0=g*(M0.seat+Oe[0]),$0=g*.12;if(c){let{hop:K,row:t0}=A1;return p.forEach(L0=>{let wt=L0==="f"?J0:L0==="c"?-g*M0.cabbage:-g*M0.cargo,qt=_0(L0==="f"?g:-g);G(L0,"hop",K,{from:f0(j0(L0,g)),to:Z(wt),yaw:qt}),G(L0,"ride",t0,{at:Z(wt),yaw:qt,seated:L0==="f"}),G(L0,"hop",K,{from:Z(wt),to:f0(j0(L0,v)),yaw:gt(v)})}),{plan:_,rowStart:K,rowEnd:K+t0,putOut:K,ship:K,arrives:2*K+t0,end:2*K+t0,landings:[K,K+t0],from:d}}let go=j0("f",g);if(b){o0(b,f0(j0(b,g)),g0(g),mt[b],{face:_0(-g)});let K=G(b,"jump",Bs,{from:g0(g),to:Z(g*.22)});G(b,"jump",E1,{from:Z(g*.22),to:Z(-g*M0.cargo)}),m0.push(K.t1,W[b]);let t0=K.t1+.65-n0(c0(f0(go),x0(g)),mt.f);t0>0&&G("f","wait",t0,{at:f0(go),yaw:gt(g)})}else if(S){let K=j0("c",g),t0=V0(K,go);o0("f",f0(go),f0(t0),mt.f),G("f","bend",_e,{at:f0(t0),yaw:X(t0,K),act:"lift",spot:f0(K)}),go=t0}o0("f",f0(go),x0(g),mt.f,{holding:S,face:_0(-g)});let vr=G("f","step",qe,{from:x0(g),to:Z(g*M0.near),holding:S});m0.push(vr.t0+.5*qe),S?(o0("f",Z(g*M0.near),Z($0),mt.boat,{holding:S}),G("f","bend",_e,{at:Z($0),yaw:_0(-g),act:"set",spot:Z(-g*M0.cabbage)}),G("f","turn",Xo,{at:Z($0),from:_0(-g),to:_0(g)}),o0("f",Z($0),Z(A0),mt.boat)):(o0("f",Z(g*M0.near),Z(A0),mt.boat),G("f","turn",Xo,{at:Z(A0),from:_0(-g),to:_0(g)})),G("f","sit",y1,{from:Z(A0),to:Z(J0),yaw:_0(g)});let ra=W.f+Rs,Ye=ra+Js,ca=Ye+.05;if(G("f","ride",Ye+Ps*.85-W.f,{at:Z(J0),yaw:_0(g),seated:!0}),b){G(b,"ride",ca-W[b],{at:Z(-g*M0.cargo),yaw:_0(-g)});let K=G(b,"jump",Bs,{from:Z(-g*M0.cargo),to:g0(v)});m0.push(K.t0),o0(b,g0(v),f0(j0(b,v)),mt[b]),G(b,"turn",Xo*.6,{at:f0(j0(b,v)),from:X(g0(v).ground,j0(b,v)),to:gt(v)})}G("f","stand",b1,{from:Z(J0),to:Z(A0),yaw:_0(g)}),G("f","turn",Xo,{at:Z(A0),from:_0(g),to:_0(-g)}),S?(o0("f",Z(A0),Z($0),mt.boat),G("f","bend",_e,{at:Z($0),yaw:_0(-g),act:"lift",spot:Z(-g*M0.cabbage)}),o0("f",Z($0),Z(-g*M0.near),mt.boat,{holding:S})):o0("f",Z(A0),Z(-g*M0.near),mt.boat);let xr=G("f","step",qe,{from:Z(-g*M0.near),to:x0(v),holding:S}),qo=x0(v).ground;if(m0.push(xr.t0+.5*qe),S){let K=j0("c",v),t0=V0(K,qo);o0("f",f0(qo),f0(t0),mt.f,{holding:S}),G("f","bend",_e,{at:f0(t0),yaw:X(t0,K),act:"set",spot:f0(K)}),qo=t0}if(o0("f",f0(qo),f0(j0("f",v)),mt.f),G("f","turn",Xo*.6,{at:f0(j0("f",v)),from:X(qo,j0("f",v)),to:gt(v)}),S){let K=_.f.filter(et=>et.kind==="bend"),t0=K.map(et=>(et.t0+et.t1)/2),L0=[f0(j0("c",g)),Z(-g*M0.cabbage),f0(j0("c",v))],[wt,qt]=[gt(g)-K[0].yaw,gt(v)-K[3].yaw];_.c=[{t0:0,t1:t0[0],kind:"rest",at:L0[0],yaw:gt(g)},{t0:t0[0],t1:t0[1],kind:"carried",from:wt,to:wt},{t0:t0[1],t1:t0[2],kind:"rest",at:L0[1],yaw:_0(-g)+wt},{t0:t0[2],t1:t0[3],kind:"carried",from:wt,to:qt},{t0:t0[3],t1:t0[3]+.01,kind:"rest",at:L0[2],yaw:gt(v)}]}return{plan:_,rowStart:ra,rowEnd:Ye,putOut:Rs,ship:Ps,arrives:W.f,end:Math.max(...Object.values(W),ca+1),landings:m0,from:d}}let d0=new Float32Array(3),z0=new Float32Array(3);function Lt(d,p,c){return d.ground?(c[0]=d.ground[0],c[2]=d.ground[1],c[1]=Pt(c[0],c[2])):(c[0]=Ke(p)+d.boat*Q,c[1]=Wn(),c[2]=H0),c}let $s=d=>Math.max(0,1-Math.min(Math.abs(d-M0.seat),Math.abs(d+M0.seat))/.3);function Ys(d,p){let c=F[d],g=z.plan[d],v=g[g.length-1];for(let S=0;S<g.length;S++)if(p<g[S].t1){v=g[S];break}let q=v.t1-v.t0,b=O0((p-v.t0)/Math.max(1e-6,q));if(Jn(c),p>=v.t1&&v===g[g.length-1]&&v.kind!=="ride"){let[S,_]=j0(d,z.to);c.x=S,c.z=_,c.y=Pt(S,_),c.yaw=gt(z.to);return}switch(v.kind){case"wait":case"rest":case"ride":case"turn":case"bend":{Lt(v.at,p,d0),c.x=d0[0],c.y=d0[1],c.z=d0[2],v.kind==="turn"?(c.yaw=v.from+eo(v.to-v.from)*G0(b),c.walk=.35*Math.sin(Math.PI*b),c.phase=v.phase+Math.PI*b):v.yaw!==void 0&&(c.yaw=v.yaw),v.kind==="ride"&&(c.sit=v.seated?1:0),v.kind==="bend"&&(c.bend=Math.sin(Math.PI*b),c.stoop=v,c.holding=v.act==="lift"?b>=.5:b<.5,c.grasp=c.holding?1:G0(G0(O0((v.act==="lift"?b:1-b)/.46))));break}case"step":{Lt(v.from,p,d0),Lt(v.to,p,z0);let S=Ke(p)+Math.sign(v.from.boat||v.to.boat)*Os.at*Q,_=(z0[1]-d0[1])/Q;c.step=os(b,{far:Math.abs(z0[0]-d0[0])/Q,rise:_,rail:{at:Math.abs(S-d0[0])/Q,high:(w0-d0[1])/Q+Os.high},leg:[Qo,Dn,Ln,Bn]}),c.step.stands=b<.5?0:_,c.poise=Math.sin(Math.PI*b),c.x=d0[0]+Math.sign(z0[0]-d0[0])*c.step.hips*Q,c.y=d0[1],c.z=H0,c.yaw=_0(z.to),c.holding=!!v.holding,c.grasp=c.holding?1:0;break}case"walk":{Lt(v.from,p,d0),Lt(v.to,p,z0);let S=b*q,_=q-S,$=(Math.min(S,It)**2/(2*It)+Math.max(0,Math.min(S,q-It)-It)+(It**2-Math.min(_,It)**2)/(2*It))/(q-It),r0=Math.min(M1[d],q/2),m0=v.faced+eo(v.way-v.faced)*G0(O0(S/r0));c.x=d0[0]+(z0[0]-d0[0])*$,c.z=d0[2]+(z0[2]-d0[2])*$,c.y=v.from.ground?Pt(c.x,c.z):Wn(),c.yaw=v.face===void 0?m0:m0+eo(v.face-m0)*G0(O0(1-_/r0)),c.walk=v.wide*G0(O0(Math.min(S,_)/It)),c.phase=v.phase+v.round*$,c.holding=!!v.holding,c.grasp=c.holding?1:0,v.from.boat!==void 0&&v.to.boat!==void 0&&(c.high=$s(v.from.boat+(v.to.boat-v.from.boat)*$));break}case"sit":case"stand":{let S=G0(b);Lt(v.from,p,d0),Lt(v.to,p,z0),c.x=d0[0]+(z0[0]-d0[0])*S,c.y=d0[1],c.z=d0[2],c.yaw=v.yaw,c.sit=v.kind==="sit"?S:1-S;break}case"jump":case"hop":{Lt(v.from,p,d0),Lt(v.to,p,z0);let S=Te(b),_=Math.hypot(z0[0]-d0[0],z0[2]-d0[2]),W=v.kind==="hop"?G0(b):S.flight;c.x=d0[0]+(z0[0]-d0[0])*W,c.z=d0[2]+(z0[2]-d0[2])*W,c.y=d0[1]+(z0[1]-d0[1])*W+(.06+.12*_)*(v.kind==="hop"?Math.sin(Math.PI*b):S.height),c.yaw=v.kind==="jump"?_0(z.to):v.faced+eo(v.yaw-v.faced)*W,c.jump=v.kind==="jump"?b:-1,d==="f"&&(c.sit=v.to.boat!==void 0?b:1-b);break}default:c.carried=!0,c.turned=v.from+eo(v.to-v.from)*G0(b)}}function Jn(d){d.walk=0,d.sit=0,d.bend=0,d.high=0,d.step=null,d.poise=0,d.jump=-1,d.holding=!1,d.grasp=0,d.carried=!1,d.stoop=null,Object.assign(d,Gs)}function Gt(d,p,c,g){for(let v=0;v<We;v++)if(E[v*4+3]===0){E[v*4]=(d+At)/(2*At),E[v*4+1]=(p-S0)/(lt-S0),E[v*4+2]=c,E[v*4+3]=g,N0=1;return}}function jn(){let d=t.still,p=z?z.u:0;w0=P0+(d?0:.004*Math.sin(V*1.7)+.002*Math.sin(V*3.1+1)),u0=Ke(p),D0=z&&p>z.rowStart&&p<z.rowEnd?1:0,q0=z?O0(1+Math.min((p-z.rowStart)/z.putOut,(z.rowEnd-p)/z.ship)):0,F0=z?Ss*Math.max(0,Math.min(p,z.rowEnd)-z.rowStart)+Math.PI/2:Math.PI/2;for(let c=0;c<R0.length;c++){let g=R0[c],v=F[g];if(z&&z.plan[g])Ys(g,p);else{let q=Y0(N,g)?1:-1,[b,S]=j0(g,q);Jn(v),v.x=b,v.z=S,v.y=Pt(b,S),v.yaw=gt(q)}if(H&&H.there.includes(g)&&(H.plan.pose(g,Math.max(0,H.u),v),v.x+=v.aside*Math.cos(v.yaw)*Q,v.z-=v.aside*Math.sin(v.yaw)*Q,v.y=Pt(v.x,v.z)),e0&&g!=="c"){let q=O0(((V-e0.start)/Bo-c*.1)/.5);q>0&&q<1&&(v.y+=(g==="f"?.05:.1)*Te(q).height,v.jump=q)}}if(z&&!d)for(let c=0;c<z.landings.length;c++)p>=z.landings[c]&&!z.splashed[c]&&(z.splashed[c]=!0,T0=V,Gt(u0,H0,3.4,-.012));if(H&&(H.eaten=H.plan.eaten(H.u),!H.seen&&!d&&(!z||z.u>=z.arrives)&&(H.seen=H.u),F.f.grief=z&&z.u<z.arrives?0:G0(O0((H.u-Math.max(H.plan.told,H.seen))/.6))),z&&(z.rate>0?p>=z.end:p<=0))if(z=null,Y.length){let{next:c,back:g}=Y.shift();$e(c,!1,g,!1),na()}else N===tn&&!d&&(e0={start:V});ae[0]=F.f.x,ae[1]=F.f.y+.4,ae[2]=F.f.z,Qs(),sr(),cr()}let xo=new Float32Array(6),te=new Float32Array(3);function Xs(d,p,c,g,v=0){let q=F.f,b=Math.cos(q.yaw),S=Math.sin(q.yaw);return g[v]=q.x+(b*d+S*c)*Q,g[v+1]=q.y+q.lift+p*Q,g[v+2]=q.z+(-S*d+b*c)*Q,g}function Vn(d,p,c){let g=F.f,v=Math.cos(g.yaw),q=Math.sin(g.yaw),b=(d-g.x)/Q,S=(c-g.z)/Q;return[v*b-q*S,(p-g.y-g.lift)/Q,q*b+v*S]}function Qs(){let d=t.still?0:V,p=e0?Math.min(1,(V-e0.start)/.3)*(1-Math.max(0,(V-e0.start-Bo+.4)/.4)):0;Wt.dt=Math.max(0,V-Wt.at),Wt.at=V,nr(),["w","g"].forEach(c=>tr(c,d)),or(d,p),er(),ar(d),R0.forEach(c=>{(c==="f"?i:s[c]).glow(h0===c?t.dark?.2:.08:0)})}let Wt={w:1,g:1,at:0,dt:0};function Zs(d,p){return Wt[d]=t.still?p:Wt[d]+(p-Wt[d])*(1-Math.exp(-6*Wt.dt)),Wt[d]}let $n=(d,p)=>Math.max(-1.2,Math.min(1.2,eo(Math.atan2(p.x-d.x,p.z-d.z)-d.yaw)));function tr(d,p){let c=F[d],g=s[d],v=c.walk,q=c.phase/Rt,b=c.jump>=0?Te(c.jump):null,S=d==="w",_=(b?b.crouch:0)+.45*c.prowl+.35*c.lunge+.8*c.buckle,W=c.slump,$=1-W,r0=g0=>-c.away*W*(g0===c.away?.3:.1);[[0,9,10,13,1],[.5,11,12,14,-1]].forEach(([g0,X,G,c0,n0])=>{let[o0,V0]=bn(q+g0),J0=-.3*o0*v-.35*_+.34*c.lunge,A0=.5*V0*v+.6*_-.12*c.lunge,$0=-.8*V0*v-.6*_;b&&(J0+=.6*b.push-.4*b.tuck*(1-b.push),A0+=-.35*b.push+.45*b.tuck,$0+=.45*b.push-.55*b.tuck),g.pose(X,J0*$+(n0>0?.05:.2)*W,0,r0(n0)),g.pose(G,A0*$+.12*W,0,0),g.pose(c0,$0*$-.1*W,0,0)}),[[.25,5,6,1],[.75,7,8,-1]].forEach(([g0,X,G,c0])=>{let[n0,o0]=bn(q+g0),V0=-.32*n0*v-.15*_+(c0>0?-.35:.34)*c.lunge-.22*c.graze*c.low,J0=.95*o0*v+.5*_+(c0>0?.2:0)*c.lunge+.34*c.graze*c.low;b&&(V0+=-.55*b.tuck*(1-b.land)-.35*b.land,J0+=1.5*b.tuck*(1-b.land)),g.pose(X,V0*$+(c0>0?-.12:-.3)*W,0,r0(c0)),g.pose(G,J0*$+(c0>0?.3:.12)*W,0,0)});let m0=(b?-.28*b.push+.22*b.land:0)+.06*c.lunge+.12*c.graze*c.low,f0=-.09*_*$-.006*v*Math.abs(Math.cos(2*Rt*q))-.03*c.graze*c.low;g.pose(1,m0,0,c.fall),c.lift=(f0+c.sunk)*Q,g.place(c.x,c.y+c.lift,c.z,c.yaw),g.scale(ho[d],ho[d],ho[d]);let Z=.05*v*Math.sin(2*Rt*q)*(1-.6*c.prowl),x0=Zs(d,(1-v)*(1-c.lunge)*(1-c.notice)*(1-c.prowl)*(b?0:1));if(S){let g0=(.3*Math.sin(p*.31)+.85*Math.max(-1,Math.min(1,-2*Math.sin(c.yaw)))*G0(O0(2.2*Math.sin(p*.19+.9)-.9)))*x0*(1-c.sniff),X=$n(c,F.g)*Math.max(c.notice,.8*c.prowl*(1-c.lunge)),G=(.24+.05*Math.sin(p*9)*(1-.6*v))*(1-.85*Math.max(c.prowl,c.notice))*(1-.6*c.sniff);g.pose(Xt.neck,.05*Math.sin(p*.7)*x0+.34*c.prowl+.12*c.lunge+.85*c.sniff+Z-(b?.2*b.push:0),.4*g0+.45*X+.16*c.shake*Math.sin(c.phase+(H?H.u:0)*30),.1*c.shake*Math.sin((H?H.u:0)*30)),g.pose(Xt.head,.16-.26*c.prowl-.1*c.lunge+.2*c.sniff+.02*Math.sin(p*.9),.6*g0+.5*X,.04*Math.sin(p*.43)*x0),g.pose(Xt.jaw,Math.max(.02,G+c.jaws),0,0),g.pose(Xt.tail,.12+.15*v+.1*c.prowl+(b?.5*b.push:0),Math.sin(p*(e0?15:3))*(e0?.5:.16)*(1-.5*v)*(1-c.prowl),0)}else{let g0=Math.max(c.chew,(1-v)*(1-c.graze)*(1-c.startle)*$),X=.36*Math.sin(p*.23+1)*x0*(1-c.graze)+.42*c.startle*$n(c,F.w),G=Math.max(0,Math.sin(p*.83+2))**6*Math.sin(p*24),c0=.05*Math.sin(p*.5)*x0+Z-(b?.25*b.push:0)-.22*c.startle+.3*c.buckle,n0=.03*Math.sin(p*.37+2)*x0+.12*c.startle;if(c.graze>0){let o0=c.height/Q-f0-qs,V0=c.reach/Q,[J0,A0]=Qa(o0*Math.cos(m0)+V0*Math.sin(m0)+qs-dt.root[0],V0*Math.cos(m0)-o0*Math.sin(m0)-dt.root[1],dt.poll,dt.mouth);c0+=(J0-.06*c.tug-c0)*c.graze,n0+=(A0-.12*c.tug-n0)*c.graze}g.pose(dt.neck,c0*$+.1*W,(.45*X+.4*c.aim*c.graze)*$-c.away*.22*W,0),g.pose(dt.head,n0*$+.12*W,(.55*X+.6*c.aim*c.graze+.1*c.tug*Math.sin(c.low*40))*$-c.away*.16*W,.05*Math.sin(p*.41)*x0),g.pose(dt.jaw,(.01+.07*Math.max(0,Math.sin(p*(c.chew?11:5.2)))*g0+.34*c.gape+.2*c.startle)*$+.05*W,.05*Math.sin(p*(c.chew?5.5:2.6))*g0,0),g.pose(dt.tail,(.12+.2*Math.abs(G)+(e0?.6:0)+.3*c.startle)*$-.5*W,.45*G*$,0),v0!==c.slump>.5&&(v0=!v0,dt.dress(g,t.dark,v0))}}function or(d,p){let c=F.f,g=ts(c.phase,c.walk,c.high),v=c.sit>0&&[0,.3].map(X=>{let G=c.sit*G0(O0((q0-X)/.65));return yn(Dn-Qo+(Qo-T1)*c.sit+.018*G,Oe[0]*c.sit+(Oe[1]-Oe[0])*G,Ln,Bn,-.26*G)}),q=O0(3*c.poise),b=(1-c.walk)*(1-c.sit)*(1-c.bend)*(1-p)*(1-q),S=.045*b,_=g.legs.map((X,G)=>{let c0=X.hip-1.25*c.bend-.13*G*b,n0=X.knee+2*c.bend+.24*G*b,o0=[c0,n0,-(c0+n0)+X.foot*(1-c.bend)],[V0,J0]=v?[v[G],O0(8*c.sit)]:c.step?[c.step.legs[G],q]:[o0,0];return o0.map((A0,$0)=>A0+(V0[$0]-A0)*J0)}),W=Math.min(..._.map(([X,G])=>Za(X,G,Ln,Bn)[0])),$=.05*p*Math.max(0,Math.sin(d*9)),r0=c.sit*G0(q0),m0=(1-Math.sin(F0))/2,Z=.4*(c.sit*Math.sin(Math.PI*O0(q0/.8)))+(.34-.58*m0)*r0;if(c.lift=(-(Qo-Dn)-W)*Q+$,c.step){let X=c.lift+c.step.stands*Q;c.lift=X+((c.step.height-Qo)*Q-X)*q}i.place(c.x,c.y+c.lift,c.z,c.yaw),i.scale(Q,Q,Q),i.pose(1,.4*Z,g.twist,S),i.pose(2,.04*c.walk+.2*c.poise+.07*c.grasp+.62*c.bend+.55*Math.sin(Math.PI*c.sit)*(1-r0)+.6*Z,-.8*g.twist,-1.5*S),i.pose(3,.3*c.bend-.1*r0+.16*c.grief,.22*Math.sin(d*.45)*(1-c.walk)*(1-r0)*(1-c.bend)*(1-c.grief)+.2*Math.sin(d*2.6)*c.grief,.8*S),[[8,9,12,1],[10,11,13,-1]].forEach(([X,G,c0,n0],o0)=>{i.pose(X,_[o0][0]-.4*Z,0,.05*n0*c.sit-S-.05*o0*b),i.pose(G,_[o0][1],0,0),i.pose(c0,_[o0][2],0,0)});let x0=.04*Math.sin(d*1.3),g0=(X,G)=>X+(G-X)*p;if([[4,5,14,1],[6,7,15,-1]].forEach(([X,G,c0,n0],o0)=>{let V0=g.arms[o0]+x0*n0,J0=-.3*n0,A0=c.sit*(1-r0);i.pose(X,g0((V0-.16*c.poise)*(1-A0)-.5*A0,-2.6),0,g0(J0+.08*n0*A0+.26*n0*c.poise,0)),i.pose(G,g0(-(.2+g.elbows[o0]*c.walk+.4*c.poise)*(1-A0)-.95*A0,-.2),0,0),i.pose(c0,0,0,0)}),r0>0){let X=c.sit*G0(G0(O0(q0/So)));for(let G=0;G<2;G++){let c0=G===0?1:-1,n0=-Math.sin(c.yaw)*c0>0?0:3;Je(G,Vn(xo[n0],xo[n0+1],xo[n0+2]),[c0,-.5,-.6],1.2*c0,X)}}else if(c.grief>0)for(let X=0;X<2;X++){let G=X===0?1:-1;Je(X,[.115*G,1.6,.09],[G,-.6,.35],0,c.grief,.24*Math.sin(Math.PI*c.grief))}else if(c.grasp>0){let X=Yn();for(let G=0;G<2;G++){let c0=G===0?1:-1;Je(G,[X[0]+.2*c0,X[1]+.12,X[2]],[c0,-1,-.4],0,c.grasp)}}}let oe=[{parent:2,upper:4,lower:5},{parent:2,upper:6,lower:7}];function Je(d,p,c,g,v,q=0){let b=d===0?1:-1,{shoulder:S,elbow:_,wrist:W,along:$,grip:r0}=Co.arm,m0=(n0,o0,V0,J0)=>{let A0=i.bone(n0);return[0,4,8].map($0=>A0[$0]*o0*b+A0[$0+1]*V0+A0[$0+2]*J0+A0[$0+3])},f0=m0(oe[d].upper,...S),Z=m0(oe[d].lower,...W.map((n0,o0)=>n0+$[o0]*r0)),x0=Z.map((n0,o0)=>n0-f0[o0]),g0=m0(oe[d].upper,..._).map((n0,o0)=>n0-f0[o0]),X=(g0[0]*x0[0]+g0[1]*x0[1]+g0[2]*x0[2])/(x0[0]**2+x0[1]**2+x0[2]**2),G=g0.map((n0,o0)=>n0-x0[o0]*X),c0=Math.hypot(...G)||1;Xa(i,oe[d],Co.arm,b,Z.map((n0,o0)=>n0+(p[o0]-n0)*v+(o0===2?q:0)),G.map((n0,o0)=>n0/c0+(c[o0]-n0/c0)*v),g*v)}function Yn(){let d=F.f,p=[0,.86+.17*d.poise,.33];if(!d.stoop)return p;Lt(d.stoop.spot,z?z.u:0,d0);let c=Vn(d0[0],d0[1],d0[2]);return p.map((g,v)=>g+(c[v]-g)*d.bend)}function er(){let d=F.c,p=F.f;if(d.carried||p.stoop&&p.holding){let v=Yn();Xs(v[0],v[1],v[2],te),d.x=te[0],d.y=te[1],d.z=te[2],d.yaw=p.yaw+(d.turned||0)}d.lift=0,s.c.place(d.x,d.y,d.z,d.yaw),s.c.scale(ho.c,ho.c,ho.c);let c=H?H.plan.from-d.yaw:0,g=H&&H.eaten?.09*F.g.tug:0;s.c.bite(H?H.eaten:0,c),s.c.pose(1,g*Math.cos(c),0,-g*Math.sin(c))}function nr(){let d=Ne.middle+Ne.wide*Math.sin(F0),p=G0(O0(-Math.cos(F0)/.55));l.forEach((c,g)=>{let v=g%2,q=g<2?0:1,b=q?1:-1,S=!!z&&z.from===b,_=S?q0:0,W=G0(O0((_-So)/.4)),$=G0(O0((_-So-.14)/(.86-So))),r0=v===0?1:-1,[m0,f0,Z]=ve(r0,b),x0=b*Ot.middle+(m0-b*Ot.middle)*$,g0=Ue.y+(f0-Ue.y)*W+.08*Math.sin(Math.PI*O0((_-So)/(1-So))),X=r0*(Ue.z[q]+(Math.abs(Z)-Ue.z[q])*$),G=-b*Math.PI/2,c0=G+eo((r0>0?-b*d:Math.PI+b*d)-G)*$,n0=(Us.clear+Us.dip*p)*$,o0=Ot.grip*Math.cos(n0);c.place(u0+x0*Q,w0+g0*Q,H0+X*Q,c0),c.scale(Q,Q,Q),c.tilt(n0,0),S&&(xo[v*3]=u0+(x0+Math.sin(c0)*o0)*Q,xo[v*3+1]=w0+(g0-Ot.grip*Math.sin(n0))*Q,xo[v*3+2]=H0+(X+Math.cos(c0)*o0)*Q)})}function ar(d){let p=V-T0,c=p<1.6?.07*Math.exp(-2.8*p)*Math.sin(p*9):0,g=t.still?0:1,v=g*(.015*Math.sin(d*1.3)+c*.4),q=g*(.006*Math.sin(d*.9+1)+.01*Math.cos(F0)*D0+c*.6);r.place(u0,w0,H0,0),r.scale(Q,Q,Q),r.tilt(v,q),r.glow(h0==="boat"?t.dark?.16:.07:0),f.place(u0,w0,H0,0),f.scale(Q,Q,Q),f.tilt(v,q)}function sr(){let d=(V-w.start)/D1;if(d>=0&&d<1){let p=.34*d;h.show(!0),h.place(w.x+Math.sin(w.heading)*p,P0-.035+1.08*d*(1-d),w.z+Math.cos(w.heading)*p,w.heading),h.tilt(-1.05+2.1*d,0),h.scale(1.3,1.3,1.3),h.angle(1,.45*Math.sin(V*28));return}h.show(!1),w.splashed||(w.splashed=!0,Gt(w.x+Math.sin(w.heading)*.34,w.z+Math.cos(w.heading)*.34,2.4,-.016))}function rr(){w.start=V,w.x=Zo(-1.4)+(J()-.5)*1.6,w.z=-2.3+J()*1.6,w.heading=J()*2*Math.PI,w.splashed=!1,Gt(w.x,w.z,1.6,-.01),U0=V+5+5*J()}function cr(){if(e0&&V-e0.start<Bo){let d=Math.sin(Math.PI*((V-e0.start)/Bo));t.light(0,B0.f[0],1,.4,3,k.warm[0]*2.5*d,k.warm[1]*2.5*d,k.warm[2]*2.5*d),t.lightCount=1}else t.lightCount=0}let Xn=Object.fromEntries(R0.map(d=>[d,{across:0,up:0,half:22,aside:0,letter:1,name:1}])),ee=[-1,10],je=14,Qn=0;function ne(d,p,c,g,v,q){let b=d.across-g.across,S=p+v+2-Math.abs(b);return S>0&&d.up+c[0]<g.up+q[1]&&g.up+q[0]<d.up+c[1]?b<0?-S:S:0}function ir(){let d=t.ratio,p=t.width>=520,c=p?[16,26]:[3,13],g=t.camera.viewProj,v=t.still?1:1-Math.exp(-9*Math.max(0,V-Qn));A.clear(),Qn=V;for(let q=0;q<R0.length;q++){let b=R0[q],S=F[b],_=Xn[b],W=b==="g"?.11:0,$=S.x-Math.sin(S.yaw)*W,r0=S.z-Math.cos(S.yaw)*W,m0=S.y+(S.fall?0:S.lift)+qn[b]*(1-.62*S.slump)+.05,f0=g[3]*$+g[7]*m0+g[11]*r0+g[15],Z=b==="c"&&(S.carried||F.f.holding||F.g.graze>.3||H&&H.eaten)?0:1,x0=0;_.across=f0>0?((g[0]*$+g[4]*m0+g[8]*r0+g[12])/f0+1)*t.width/2:1e9,_.up=((g[1]*$+g[5]*m0+g[9]*r0+g[13])/f0+1)*t.height/2;for(let X=0;X<q;X++){let G=Xn[R0[X]];(ne(_,6,c,G,6,c)||p&&ne(_,6,c,G,G.half,ee))&&(Z=0),[ne(_,_.half,ee,G,6,c),ne(_,_.half,ee,G,G.half,ee)].forEach(c0=>{x0=Math.abs(c0)>Math.abs(x0)?c0:x0})}let g0=Math.abs(x0)>je?0:Z;_.letter+=(Z-_.letter)*v,_.name+=(g0-_.name)*v,_.aside+=(Math.max(-je,Math.min(je,x0))-_.aside)*v,_.letter>.02&&A.text(b,$,m0,r0,17*d,D[b],.5,p?.95:.2,_.letter),p&&_.name>.02&&(_.half=5.5*A.text(w1[b],$,m0,r0,11*d,D.ink,.5-_.aside/(2*_.half),.15,.9*_.name))}A.text("left bank",-1.8,Pt(-1.8,1.7),1.7,12*d,D.ink,.5,-.36,.7),A.text("right bank",1.8,Pt(1.8,1.7),1.7,12*d,D.ink,.5,-.36,.7)}function lr(d,p,c,g,v,q){let b=d[0]-c,S=d[1]-g,_=d[2]-v,W=b*p[0]+S*p[1]+_*p[2],$=W*W-(b*b+S*S+_*_-q*q),r0=$>=0?-W-Math.sqrt($):-1;return r0>0?r0:1/0}let fr={f:[[.25,.26],[.6,.26]],w:[[.22,.3]],g:[[.22,.32]],c:[[.07,.14]]},Zn=0;function Ve(d,p){let c=1/0,g=null,v=(q,b,S,_,W)=>{let $=lr(d,p,b,S,_,W);$<c&&(c=$,g=q,Zn=(b-d[0])*p[0]+(S-d[1])*p[1]+(_-d[2])*p[2])};for(let q=-1;q<=1;q++)v("boat",u0+q*Ge*.6,P0+.03,H0,.3);for(let q=0;q<R0.length;q++){let b=F[R0[q]];fr[R0[q]].forEach(([S,_])=>v(R0[q],b.x,b.y+b.lift+S,b.z,_))}return g}let ae=new Float32Array(3);t.camera.subject=ae,t.camera.look=(d,p,c)=>{if(!Ve(d,p))return!1;for(let g=0;g<3;g++)c[g]=d[g]+p[g]*Zn;return!0};function ta(d,p,c){if(p[1]>=-1e-4)return!1;let g=(P0-d[1])/p[1],v=d[0]+p[0]*g,q=d[2]+p[2]*g;return Math.abs(v)>At||q<S0+.3||q>lt-.3||Pt(v,q)>P0-.01?!1:(c[0]=v,c[1]=q,!0)}function oa(){R0.forEach(d=>{B[d]=!1}),ba(N).forEach(d=>{B[d.cargo||"f"]=!0}),B.boat=B.f}let ea=d=>!!d&&!z&&B[d];function hr(d){let p=Y0(N,"f")?-1:1,c=["w","g","c"].filter(v=>Y0(N,v)!==Y0(N,"f"));H={plan:ka(p,Object.fromEntries(c.map(v=>[v,j0(v,p)])),gt(p),he.bites.map(v=>v.map(q=>q*ho.c))),there:c,u:-d,told:!1,eaten:0,seen:0,state:N}}function na(){z&&z.rate>0&&(z.rate=Y.length?Math.max(3,(z.end-z.u)/z1):1)}function ur(d,p,c,g){let v=Y[Y.length-1];if(d!==(v?v.next:N)){if(!z||p||g||c&&!v&&z.rate>0){Y.length=0,$e(d,p,c,g);return}c&&v&&!v.back?Y.pop():Y.push({next:d,back:c}),na()}}function $e(d,p,c,g){let v=N,q=R0.filter(W=>Y0(v,W)!==Y0(d,W)),b=Y0(c?d:v,"f")?1:-1,S=!g&&q.includes("f")&&q.length<=2&&q.every(W=>Y0(v,W)===Y0(v,"f")),_=c&&z&&z.rate>0?z:null;if(e0=null,N=d,oa(),S&&!t.still&&c)z=_||{from:b,to:-b,...Kn(b,q,!1)},z.u=_?z.u:z.end,z.rate=-Math.max(3,z.u/k1),z.splashed=z.landings.map(()=>!0),H=null;else{let W=S&&!t.still?Kn(b,q,p):null;z=W&&{from:b,to:-b,...W,u:0,rate:1,splashed:W.landings.map(()=>!1)},H=null,on(N).length?(hr(z?z.rowStart+F1:0),t.still&&(H.u=H.plan.end)):!z&&!g&&d===tn&&!t.still&&(e0={start:V})}xt=!0}function dr(){if(!t.caps.floatTargets)return null;let d=()=>ht(o,{width:Qt,height:Zt,internalFormat:o.RGBA16F,format:o.RGBA,type:o.HALF_FLOAT}),p=[d(),d()],c=p.map(g=>Kt(o,g));return c.some(g=>!g)?(o.bindFramebuffer(o.FRAMEBUFFER,null),null):(c.forEach(g=>{o.bindFramebuffer(o.FRAMEBUFFER,g),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT)}),o.bindFramebuffer(o.FRAMEBUFFER,null),{textures:p,framebuffers:c,current:0,program:Ft(o,no,O1,{uState:9,uGround:8}),ready:!1,vao:o.createVertexArray()})}function mr(){let d=ht(o,{width:Ds,height:Ls,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE}),p=Kt(o,d);return o.bindFramebuffer(o.FRAMEBUFFER,null),p?{texture:d,framebuffer:p,program:Ft(o,`${ct}${ua}${U1}`,`${ct}${N1}`,{uWaves:4,uGround:8}),mesh:nt(o,Hs(Qt-1,Zt-1)),ready:!1}:null}function aa(d){E0.ready||(_t(o,E0.program),E0.ready=!0);let p=E0.program.uniforms;o.useProgram(E0.program.program),o.viewport(0,0,Qt,Zt),o.disable(o.DEPTH_TEST),o.disable(o.CULL_FACE),o.disable(o.BLEND),o.bindVertexArray(E0.vao),o.uniform2f(p.uTexel,1/Qt,1/Zt),o.uniform1f(p.uFlow,9e-4),o.activeTexture(o.TEXTURE8),o.bindTexture(o.TEXTURE_2D,C0.groundMap);for(let c=0;c<d;c++)o.uniform4fv(p.uSource,E),o.activeTexture(o.TEXTURE9),o.bindTexture(o.TEXTURE_2D,E0.textures[E0.current]),o.bindFramebuffer(o.FRAMEBUFFER,E0.framebuffers[1-E0.current]),o.drawArrays(o.TRIANGLES,0,3),E0.current=1-E0.current,E.fill(0);o.activeTexture(o.TEXTURE9),o.bindTexture(o.TEXTURE_2D,null),W0&&sa(),o.bindFramebuffer(o.FRAMEBUFFER,null),o.enable(o.DEPTH_TEST),o.enable(o.CULL_FACE)}function sa(){W0.ready||(_t(o,W0.program),W0.ready=!0);let d=W0.program.uniforms;o.bindFramebuffer(o.FRAMEBUFFER,W0.framebuffer),o.viewport(0,0,Ds,Ls),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT),o.useProgram(W0.program.program),o.uniform2f(d.uTexel,1/Qt,1/Zt),o.uniform1f(d.uTime,t.still?0:V),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,E0?E0.textures[E0.current]:C0.flat),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE),rt(o,W0.mesh),o.disable(o.BLEND)}function pr(){if(D0&&z&&z.rate>0){let d=Math.sign(z.to-z.from);if(Gt(u0+d*Ge*.85,H0,3.2,-.006),Gt(u0-d*Ge*.95,H0,2.2,.0022),Math.abs(Math.cos(F0)+.6)<.055){let p=Ne.middle+Ne.wide*Math.sin(F0);[1,-1].forEach(c=>{let[g,,v]=ve(c,z.from);Gt(u0+(g-z.from*Ot.blade*Math.sin(p))*Q,H0+(v+c*Ot.blade*Math.cos(p))*Q,1.5,-.005)})}}}return ot(),Po(),oa(),jn(),{gpu(){o.activeTexture(o.TEXTURE15);let d=ht(o,{width:b0+1,height:tt+1,internalFormat:o.RG16F,format:o.RG,type:o.FLOAT,data:x}),p=(c,g,v)=>({buffer:c,stride:g,attributes:v});C0={groundMap:d,ground:{mesh:nt(o,L1()),program:t.program({vertex:R1,fragment:P1,samplers:{uGround:8,...K0.samplers}})},reeds:{mesh:nt(o,V1(),p(Mt(o,o.ARRAY_BUFFER,R),32,[{location:3,size:4,offset:0},{location:4,size:4,offset:16}])),program:t.program({vertex:q1,fragment:_1,samplers:{uGround:8}})},water:{mesh:nt(o,Hs(80,200)),program:t.program({vertex:H1,fragment:G1,samplers:{uReflection:2,uCaustics:3,uWaves:4,uGround:8}})},lily:{mesh:nt(o,La(),p(Mt(o,o.ARRAY_BUFFER,P),20,[{location:3,size:4,offset:0},{location:4,size:1,offset:16}])),program:t.program({vertex:W1,fragment:K1,samplers:{uWaves:4,uGround:8}})},flies:{mesh:nt(o,ha(),p(Mt(o,o.ARRAY_BUFFER,U),16,[{location:3,size:4,offset:0}])),program:t.program({vertex:J1,fragment:j1})},flat:ht(o,{width:1,height:1,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,data:new Uint8Array(4)}),even:ht(o,{width:1,height:1,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,data:new Uint8Array([32,0,0,255])})},E0=dr(),W0=mr(),M.forEach(c=>c.gpu()),K0.gpu(),N0=1,xt=!0},theme:ot,message(d){switch(d.type){case"state":ur(d.state,d.quick,d.back,d.fresh);break;case"palette":O=d.palette||O,ot();break;default:}},hover(d,p){let c=d?Ve(d,p):null,g=ea(c)?c:null;g!==h0&&(h0=g,xt=!0),d&&!c&&ta(d,p,z0)&&Math.hypot(z0[0]-C.x,z0[1]-C.z)>.035&&(Gt(z0[0],z0[1],1.6,-.0032),C.x=z0[0],C.z=z0[1])},tap(d,p){let c=Ve(d,p);ea(c)?t.send({type:"take",cargo:c==="f"||c==="boat"?null:c}):!c&&ta(d,p,z0)&&Gt(z0[0],z0[1],2.6,-.02)},motion(){if(t.still){if(z=null,e0=null,w.start=-10,Y.length){let{next:d}=Y.pop();Y.length=0,$e(d,!1,!1,!0)}H&&(H.u=H.plan.end),w.splashed=!0}xt=!0},update(d){let p=!!(z||H||e0&&V-e0.start<Bo);if(t.still||(V+=d,z&&(z.u+=d*z.rate),H&&(H.u+=d)),H&&!H.told&&H.u>=H.plan.told&&(H.told=!0,t.send({type:"lost",state:H.state})),e0&&V-e0.start>=Bo&&(e0=null),!t.still&&V>U0&&rr(),jn(),L[0]=V,C0&&E0&&!t.still){vt=Math.min(3,vt+d/v1);let g=0;for(;vt>=1;)vt-=1,g+=1;g&&(pr(),aa(g))}else C0&&N0&&(E0?aa(1):W0&&(sa(),o.bindFramebuffer(o.FRAMEBUFFER,null),o.enable(o.DEPTH_TEST),o.enable(o.CULL_FACE)));N0=0,(p||xt)&&t.shadowsMoved();let c=xt;return xt=!1,!t.still||p||c},draw(d){if(!C0)return;let p=d!=="shadow",c=d==="reflection";if(o.activeTexture(o.TEXTURE8),o.bindTexture(o.TEXTURE_2D,C0.groundMap),s.w.draw(d),s.g.draw(d),s.c.draw(d),i.draw(d),r.draw(d),l.forEach(b=>b.draw(d)),p){c||f.draw(d);let b=C0.ground.program.color,S=b.uniforms;o.useProgram(b.program),K0.bind(S),o.uniform3fv(S.uSoil,k.soil),o.uniform3fv(S.uMud,k.mud),o.uniform3fv(S.uSand,k.sand),o.uniform3fv(S.uStone,k.stone),o.uniform4fv(S.uWorn,y),rt(o,C0.ground.mesh)}if(h.draw(d),u.forEach(b=>b.draw(d)),m.draw(d),!p)return;K0.draw(d);let g=C0.reeds.program.color;if(o.useProgram(g.program),o.uniform1f(g.uniforms.uTime,t.still?0:V),o.uniform1f(g.uniforms.uWind,t.still?0:.25),o.uniform1f(g.uniforms.uLean,.2),o.uniform3fv(g.uniforms.uBase,k.reedBase),o.uniform3fv(g.uniforms.uTip,k.reedTip),o.uniform3fv(g.uniforms.uDry,k.reedDry),o.disable(o.CULL_FACE),rt(o,C0.reeds.mesh,Sn),o.enable(o.CULL_FACE),!c){let b=C0.water.program.color,S=b.uniforms;o.useProgram(b.program),o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,W0?W0.texture:C0.even),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,E0?E0.textures[E0.current]:C0.flat),L[1]=t.reflected?1:0,L[2]=W0?1:0,o.uniform4fv(S.uWater,L),o.uniform1f(S.uHasWaves,E0?1:0),o.uniform2f(S.uTexel,1/Qt,1/Zt),o.uniform3fv(S.uScatter,k.scatter),o.uniform3fv(S.uAbsorb,k.absorb),o.uniform3fv(S.uFoam,k.foam),o.uniform3fv(S.uSand,k.sand),o.uniform3fv(S.uMud,k.mud),o.uniform3fv(S.uStone,k.stone),o.uniform3fv(S.uWeed,k.weed),o.uniform3fv(S.uFirst,t.camera.first),rt(o,C0.water.mesh);let _=C0.lily.program.color;o.useProgram(_.program),o.uniform1f(_.uniforms.uHasWaves,E0?1:0),o.uniform2f(_.uniforms.uTexel,1/Qt,1/Zt),o.uniform1f(_.uniforms.uTime,t.still?0:V),o.uniform3fv(_.uniforms.uPad,k.pad),o.uniform3fv(_.uniforms.uPetal,k.petal),o.uniform3fv(_.uniforms.uHeart,k.heart),o.disable(o.CULL_FACE),rt(o,C0.lily.mesh,Ns.length),o.enable(o.CULL_FACE)}let v=C0.flies.program.color,q=t.dark;o.useProgram(v.program),o.uniform1f(v.uniforms.uTime,t.still?0:V),o.uniform1f(v.uniforms.uSize,q?.035:.014),o.uniform1f(v.uniforms.uBlink,q&&!t.still?1:0),o.uniform4f(v.uniforms.uColor,q?2.2:1,q?2.6:.98,q?.7:.9,q?0:.7),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o.depthMask(!1),o.disable(o.CULL_FACE),rt(o,C0.flies.mesh,Rn),o.enable(o.CULL_FACE),o.depthMask(!0),o.disable(o.BLEND)},overlay(d,p){ir(),I.screenWidth=d,I.screenHeight=p,A.draw(I)},resize(){xt=!0}}}export{X2 as camera,$1 as default,Q2 as load};
