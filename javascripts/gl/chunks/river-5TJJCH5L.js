import{a as la,b as Z0,c as ao,d as kt,e as yt,f as fa,g as so}from"./chunk-D2PGXUZC.js";import{a as ct,b as ca,c as ia,f as no}from"./chunk-QT3SOE25.js";import{a as Mo}from"./chunk-MQ6QIYLF.js";import{B as ra,i as Bt,j as ne,n as Ft,o as Ut,p as Mt,q as sa,r as nt,s as rt,t as ht,v as Jt,w as $e,x as wo}from"./chunk-NKX5VZJ7.js";var ha="models/cabbage-8014aeaf.bin";var ua="models/farmer-bf281d20.bin";var da="models/goat-e5b5f330.bin";var ma="models/wolf-fe5b26d2.bin";var N0=["f","w","g","c"],pa={f:"farmer",w:"wolf",g:"goat",c:"cabbage"},Ye={f:8,w:4,g:2,c:1};var Xe=15,Y0=(t,e)=>t&Ye[e]?1:0;function Qe(t){let e=Y0(t,"f");return[["w","g"],["g","c"]].filter(([n,o])=>Y0(t,n)!==e&&Y0(t,o)!==e)}function va(t){return Qe(t).map(([e,n])=>`the ${pa[e]} eats the ${pa[n]}`).join(" and ")||null}function xa(t){if(va(t))return[];let e=Y0(t,"f");return[null,"w","g","c"].filter(n=>n===null||Y0(t,n)===e).map(n=>{let o=t^Ye.f^(n?Ye[n]:0);return{cargo:n,next:o,problem:va(o)}})}var se=2*Math.PI,re=t=>Math.min(1,Math.max(0,t)),Ma=t=>t*t*(3-2*t),k0=(t,e,n)=>Ma(re((n-t)/(e-t))),ro=(t,e,n,o)=>o<e?k0(t,e,o):1-k0(e,n,o),ga=t=>t-se*Math.round(t/se),St=7,Uo=.72,ae=3,dr={w:.6,g:.5},mr={w:.54,g:.45},pr=[[1.83,1.05],[1.68,.79],[1.665,.56],[1.785,.425]],vr=[[1.77,-.03],[1.68,.38],[1.69,.77]],xr=[[1.86,-.2],[1.915,.005]],Ze=.55,wa=.09,gr=.16;function wr(t){let e=[],n=r=>t[Math.min(t.length-1,Math.max(0,r))];for(let r=0;r<t.length-1;r++){let[f,a,l,h]=[n(r-1),n(r),n(r+1),n(r+2)];for(let u=0;u<16;u++){let d=u/16;e.push([0,1].map(x=>.5*(2*a[x]+(l[x]-f[x])*d+(2*f[x]-5*a[x]+4*l[x]-h[x])*d*d+(3*a[x]-f[x]-3*l[x]+h[x])*d*d*d)))}}e.push(n(t.length-1));let o=[0];for(let r=1;r<e.length;r++)o.push(o[r-1]+Math.hypot(e[r][0]-e[r-1][0],e[r][1]-e[r-1][1]));let s=r=>{let f=1;for(;f<o.length-1&&o[f]<r;)f+=1;let a=re((r-o[f-1])/Math.max(1e-6,o[f]-o[f-1]));return[0,1].map(l=>e[f-1][l]+(e[f][l]-e[f-1][l])*a)},i=o[o.length-1];return[i,r=>{let[f,a]=s(r),[l,h]=s(Math.max(0,r-.04)),[u,d]=s(Math.min(i,r+.04));return[f,a,Math.atan2(u-l,d-h)]}]}function tn(t,[e,n],o,s,i,r){let[f,a]=wr([[e,n],...s]),l=r+1.25*f/dr[t],h=a(f),u=Math.atan2(i[0]-h[0],i[1]-h[1]);return{end:l,yaw:u,at:[h[0],h[1]],walk(d,x){let M=re((d-r)/(l-r)),A=f*(.75*M+.25*Ma(M)+.12*Math.sin(se*M)*-.5),[I,D,L]=a(A),b=k0(r-.25,r+.45,d),y=k0(l-.45,l+.05,d),S=o+ga(L-o)*b;x.x=I,x.z=D,x.yaw=S+ga(u-S)*y,x.walk=Math.min(k0(r-.2,r+.15,d),1-k0(l-.2,l+.1,d)),x.phase=A/mr[t]*se}}}function ya(t,e,n,o){let s=b=>b.map(([y,S])=>[t*y,S]),i=!!e.w,f=!!e.c?tn("g",e.g,n,s(pr),e.c,.45):null,a=f?f.end+.4:0,l=f?Math.hypot(e.c[0]-f.at[0],e.c[1]-f.at[1]):0,h=f?[f.at[0]+Math.sin(f.yaw)*.14,f.at[1]+Math.cos(f.yaw)*.14]:[e.g[0]+Math.sin(n)*.17,e.g[1]+Math.cos(n)*.17],u=null,d=1/0;if(i){let b=s(f?xr:vr),y=tn("w",e.w,n,b,h,0);u=tn("w",e.w,n,b,h,Math.max(.55,a+ae*Uo-y.end-.2)),d=u.end+.12}let x=f?{yaw:f.yaw,at:f.at}:{yaw:n,at:e.g},M=d+.3,A=M+.72,I=i&&(u.at[0]-x.at[0])*Math.cos(x.yaw)-(u.at[1]-x.at[1])*Math.sin(x.yaw)>0?1:-1,D=a+(i?ae:St)*Uo,L={w(b,y){u.walk(b,y);let S=ro(d-.16,d+.12,d+.85,b);y.prowl=k0(u.end-2.2,u.end-1.2,b)*(1-k0(d+.5,d+1.2,b)),y.lunge=S,y.jaws=ro(d-.22,d-.02,d+.1,b)*.6-k0(d,d+.1,b)*(1-k0(d+.5,d+.8,b))*.12,y.shake=k0(d+.1,d+.2,b)*(1-k0(d+.45,d+.6,b)),y.sniff=ro(A+.35,A+.9,A+2.4,b),y.x+=Math.sin(y.yaw)*(.09*S-.05*k0(d+.5,d+1.1,b)),y.z+=Math.cos(y.yaw)*(.09*S-.05*k0(d+.5,d+1.1,b)),y.notice=k0(0,.4,b)*(1-k0(u.end-2.4,u.end-1.6,b))},g(b,y){if(f){f.walk(b,y);let B=Math.min((i?ae:St)-1e-6,Math.max(0,(b-a)/Uo)),w=B%1,C=b>a&&b<D?1:0,[F,_]=[o[Math.max(0,Math.floor(B)-1)],o[Math.floor(B)]],O=k0(0,.18,w),k=1-C*O*(1-k0(.3,.5,w));y.graze=k0(f.end-.15,a,b)*(1-k0(D,D+.6,b)),y.low=(B/St)**.8,y.aim=-(F[0]+(_[0]-F[0])*O),y.reach=l-(F[2]+(_[2]-F[2])*O)-.022*k,y.height=F[1]+(_[1]-F[1])*O+.02*k,y.gape=C*ro(0,.17,.3,w),y.tug=C*ro(.26,.42,.66,w),y.chew=Math.max(C*k0(.5,.62,w),k0(D,D+.4,b))*(1-k0(d-.1,d,b)),y.x+=Math.sin(y.yaw)*.035*y.low*y.graze,y.z+=Math.cos(y.yaw)*.035*y.low*y.graze}if(!i)return;let S=re((b-M)/(A-M)),P=Math.max(0,b-A),U=b>A?.09*Math.exp(-7*P)*Math.abs(Math.sin(14*P)):0,K=Math.min(1.53,Math.PI/2*S**2.3)-U;y.startle=ro(d-.55,d-.2,M+.3,b),y.away=I,y.graze*=1-k0(d-.5,d-.15,b),y.buckle=ro(d,d+.25,A,b),y.fall=I*Math.max(0,K),y.slump=k0(A-.1,A+.45,b);let z=wa*(1-Math.cos(K))+Ze*Math.sin(K)*(1-.12*S);y.aside=-I*z,y.sunk=Math.max(Ze*Math.cos(K)+wa*Math.sin(K),gr)-Ze},c(){}};return{end:i?A+2.6:D+.8,told:i?A+.25:a+2.2*Uo,pose:(b,y,S)=>L[b](y,S),eaten(b){if(!f||b<=a)return 0;let y=Math.min(i?ae:St,(b-a)/Uo),S=Math.floor(y);return S+(y>S?k0(.2,.32,y-S):0)},from:f?Math.atan2(f.at[0]-e.c[0],f.at[1]-e.c[1]):0}}var on=(t,e)=>e.map(n=>Math.max(t,((t*(2.0404*n-.3324)-4.7951*n+.6417)*t+2.7552*n+.6903)*t));function ce(t,e,n){let o=Math.imul(t,374761393)+Math.imul(e,668265263)+Math.imul(n,1274126177);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296}function M0(t,e,n){let o=Math.floor(t),s=Math.floor(e),i=Math.floor(n),r=t-o,f=e-s,a=n-i,l=r*r*(3-2*r),h=f*f*(3-2*f),u=a*a*(3-2*a),d=(M,A,I)=>M+(A-M)*I,x=M=>d(d(ce(o,s,M),ce(o+1,s,M),l),d(ce(o,s+1,M),ce(o+1,s+1,M),l),h);return d(x(i),x(i+1),u)*2-1}function en(t){let e=t.reduce((r,f)=>r+f.positions.length/3,0),n=new(e>65535?Uint32Array:Uint16Array)(t.reduce((r,f)=>r+f.indices.length,0)),o=(r,f,a)=>{if(!t.some(u=>u[r]))return null;let l=new Float32Array(e*f).fill(a),h=0;return t.forEach(u=>{u[r]&&l.set(u[r],h*f),h+=u.positions.length/3}),l},s=0,i=0;return t.forEach(r=>{for(let f=0;f<r.indices.length;f++)n[i+f]=r.indices[f]+s;s+=r.positions.length/3,i+=r.indices.length}),{positions:o("positions",3,0),normals:o("normals",3,0),indices:n,extra:o("extra",t[0].extra.length/(t[0].positions.length/3),0),skin:o("skin",4,1),flow:o("flow",3,0),open:o("open",1,1),dense:o("dense",1,0)}}var an=.4,Oo=.02,X0=1024,Mr=[[-.01,1,1.5,.14,.0034],[-.002,.6,1.2,.19,.0046],[.008,.32,.98,.23,.0056],[.034,.18,.8,.255,.0056],[.084,.26,.7,.225,.0048],[.142,.36,.64,.17,.0039],[.2,.42,.6,.115,.0031],[.252,.44,.56,.07,.0024]],ba=.0025,nn=160;function yr(t){let e=Mo(t),n=[],o=.004,s=new Uint16Array(nn*nn),i=[[],[],[],[]],r=0;function f([u,d,x,M,A,I,D,L]){let b=Math.max(3,Math.round(A/o)),y=[99,13,6.5,99][D],S=++r,P=D?B=>1-.97*B:B=>(.55+.45*Math.exp(-B*6))*(1-.72*B),U=y*(.7+.6*e()),K=e()<.5?1:-1,z=x;for(let B=0;B<b;B++){let w=B/b;z+=(I(w)-z)*.14+e.normal()*(D?.04:.006);let C=u+Math.sin(z)*o,F=d+Math.cos(z)*o,_=M*P(w),O=Math.floor((F+Oo)/ba)*nn+Math.floor((C+an/2)/ba),k=s[O];if(n.push(u,d,C,F,_,M*P((B+1)/b)),D>1&&k&&k!==S&&(k!==L||B>5))return;if(s[O]=s[O]||S,u=C,d=F,D&&D<3&&B>U){let V=K*(.75+.35*e()),N=z;i[D+1].push([u,d,z+V,_*(D===1?.46:.6),(D===1?.13:.06)*(.6+.8*e())*(1-.4*w),m0=>N+V*(1-.35*m0),D+1,S]),z-=K*.13,K=-K,U=B+y*(.7+.6*e())}}}f([0,-Oo,0,.0125,.37,u=>.05*Math.sin(u*5),0,0]);let a=n.slice(),l=u=>a[Math.min(a.length-6,6*Math.max(0,Math.round((u+Oo)/o)))];[1,-1].forEach(u=>{Mr.forEach(([d,x,M,A,I])=>{let D=d+(u<0?.015:0)+.006*e(),L=.92+.16*e();i[1].push([l(D)+u*.002,D,u*x,I,A*(.92+.16*e()),b=>u*(x+(M*L-x)*b),1,1])})});let h=0;return i.forEach((u,d)=>{h=d===3?n.length/6:h;for(let x=0;x<u.length;x++)f(u[x])}),{strokes:new Float32Array(n),coarse:h}}var sn=`
const float PIECE = ${an.toFixed(3)};
const float BELOW = ${Oo.toFixed(3)};
`,br=`${ct}
in vec2 vUv;
layout(location = 0) out vec4 outColor;
uniform float uHead;
${sn}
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
`,Er=`${ct}
layout(location = 0) in vec4 aEnds;
layout(location = 1) in vec2 aWidths;
out vec2 vPoint;
flat out vec4 vEnds;
flat out vec2 vWidths;
${sn}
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
`,Ar=`${ct}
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
`,Fr=`${ct}
in vec2 vUv;
layout(location = 0) out vec4 outColor;
uniform sampler2D uHeights;
${sn}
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
`;function Ea(t,e=3){let{gl:n,caps:o}=t,{strokes:s,coarse:i}=yr(e),r=ht(n,o.floatTargets?{width:2*X0,height:X0,internalFormat:n.RGBA16F,format:n.RGBA,type:n.HALF_FLOAT,filter:n.NEAREST}:{width:2*X0,height:X0,internalFormat:n.RGBA8,format:n.RGBA,type:n.UNSIGNED_BYTE,filter:n.NEAREST}),f=ht(n,{width:2*X0,height:X0,internalFormat:n.RGBA8,format:n.RGBA,type:n.UNSIGNED_BYTE,filter:n.LINEAR_MIPMAP_LINEAR}),a=[Jt(n,r),Jt(n,f)],l=Mt(n,n.ARRAY_BUFFER,s),h=sa(n,[{buffer:l,location:0,size:4,stride:24,offset:0,divisor:1},{buffer:l,location:1,size:2,stride:24,offset:16,divisor:1}]),u=n.createVertexArray(),d=[Ft(n,no,br),Ft(n,Er,Ar),Ft(n,no,Fr,{uHeights:15})].map(M=>Ut(n,M)),x=n.getExtension("EXT_texture_filter_anisotropic");return n.disable(n.DEPTH_TEST),n.disable(n.CULL_FACE),n.disable(n.BLEND),n.bindFramebuffer(n.FRAMEBUFFER,a[0]),[1,0].forEach((M,A)=>{n.viewport(A*X0,0,X0,X0),n.useProgram(d[0].program),n.uniform1f(d[0].uniforms.uHead,M),n.bindVertexArray(u),n.drawArrays(n.TRIANGLES,0,3)}),n.enable(n.BLEND),n.blendEquation(n.MAX),n.useProgram(d[1].program),n.bindVertexArray(h),[i,s.length/6].forEach((M,A)=>{n.viewport(A*X0,0,X0,X0),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,M)}),n.blendEquation(n.FUNC_ADD),n.disable(n.BLEND),n.viewport(0,0,2*X0,X0),n.bindFramebuffer(n.FRAMEBUFFER,a[1]),n.useProgram(d[2].program),n.activeTexture(n.TEXTURE15),n.bindTexture(n.TEXTURE_2D,r),n.bindVertexArray(u),n.drawArrays(n.TRIANGLES,0,3),n.bindTexture(n.TEXTURE_2D,f),n.generateMipmap(n.TEXTURE_2D),x&&n.texParameterf(n.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),n.bindTexture(n.TEXTURE_2D,null),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindVertexArray(null),a.forEach(M=>n.deleteFramebuffer(M)),d.forEach(M=>n.deleteProgram(M.program)),n.deleteVertexArray(h),n.deleteVertexArray(u),n.deleteBuffer(l),n.deleteTexture(r),n.enable(n.DEPTH_TEST),n.enable(n.CULL_FACE),f}var kr=[0,.131,0],zr=.117,Tr=1.07,ie=.2,Aa=[[.02,.245,.085,.066],[-.07,.19,.095,.062],[.075,.175,.09,.066],[0,.16,.085,.074],[-.05,.255,0,.092],[.075,.235,-.02,.098],[-.01,.215,-.075,.118]];var Cr=`
uniform sampler2D uLeaf;

const vec4 BITE[${St}] = vec4[](${Aa.map(t=>`vec4(${t.map(e=>e.toFixed(4)).join(", ")})`).join(", ")});
const vec3 HEAD = vec3(${kr.map(t=>t.toFixed(4)).join(", ")});

float torn(vec3 d) {
  return 0.075 * (sin(d.x * 7.0 + 1.3) * sin(d.y * 6.0 + 0.4) + 0.6 * sin(d.z * 11.0 + d.y * 9.0));
}

// How far a point is outside the bites taken so far (negative within one), but for bite 'but'; the bites cut a leaf that
// stands off the head as if they were larger.
float bitten(vec3 p, float grown, int but) {
  float taken = uColor[15].r;
  float d = 1.0;

  for (int k = 0; k < ${St}; k++) {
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
    vec3 q = (vLocal - HEAD) / vec3(1.0, ${Tr.toFixed(3)}, 1.0);
    float r = length(q);

    if (vSkin.x >= taken || r > ${(zr-.006).toFixed(4)} || bitten(vLocal, 1.0, int(vSkin.x + 0.5)) < 0.0) {
      discard;
    }

    // Layer on layer of leaves, pale green outside and cream within, wavy, with a gap here and there, round the stalk,
    // which is white and sends out a rib into the leaves.
    vec3 up = vec3(0.0, ${Math.cos(ie).toFixed(4)}, ${(-Math.sin(ie)).toFixed(4)});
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
    float cut = 1.0 - smoothstep(0.012, 0.016, dot(vLocal - HEAD, vec3(0.0, ${Math.cos(ie).toFixed(4)}, ${(-Math.sin(ie)).toFixed(4)})) + HEAD.y);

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
`;var le={bites:Aa.map(([t,e,n])=>[t,e,n]),create(t,e){let{gl:n}=t,o=null,s=Z0(t,e,{twoSided:!0,skin:Cr,coat:!0,samplers:{uLeaf:10},bind(){n.activeTexture(n.TEXTURE10),n.bindTexture(n.TEXTURE_2D,o)}}),{draw:i,gpu:r,scale:f}=s,a=[1,1,1],l=0;return s.skeleton([[1,0,[0,0,0]],[2,1,[0,0,0]]]),s.scale=(h,u,d)=>{a.splice(0,3,h,u,d),f(h,u,d)},s.gpu=()=>{r(),o=Ea(t)},s.bite=(h,u=0)=>{l=h,s.material(15,{color:[h,Math.cos(u),Math.sin(u)]}),s.pose(2,0,u,0)},s.draw=h=>{if(h==="shadow"&&l>0){let u=l/St;f(a[0]*(1-.3*u),a[1]*(1-.66*u),a[2]*(1-.3*u)),i(h),f(...a)}else i(h)},s.bite(0),s},dress(t,e){let n=e?.9:1;t.material(0,{color:[n,n,n],roughness:.36}),t.material(1,{color:[n,n,n],roughness:.45}),t.material(2,{color:[n,n,n],roughness:.42}),t.material(3,{color:[.62*n,.72*n,.36*n],roughness:.6})}};var zt=wo(1,22,14);var r0=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],s0=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],at=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],st=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],I0=t=>s0(t,1/(Math.hypot(...t)||1)),j=(t,e,n)=>[t[0]+(e[0]-t[0])*n,t[1]+(e[1]-t[1])*n,t[2]+(e[2]-t[2])*n],fe=t=>[-t[0],t[1],t[2]],bt=t=>Math.min(1,Math.max(0,t)),T=(t,e,n)=>{let o=bt((n-t)/(e-t));return o*o*(3-2*o)};var he=1.8;function ue([t,e,n],o,s){let i=[o-t*t*o,-e*t*o,-n*t*o],r=Math.hypot(...i),[f,a,l]=i.map(x=>x/r),h=[(e*l-n*a)*o,(n*f-t*l)*o,(t*a-e*f)*o],u=Math.cos(s),d=Math.sin(s);return[[t,e,n],[f*u+h[0]*d,a*u+h[1]*d,l*u+h[2]*d],[h[0]*u-f*d,h[1]*u-a*d,h[2]*u-l*d]]}var d0={length:1.7,beam:.55,sheer:.22,rise:.11,keel:-.24,rocker:.25,thickness:.025,floor:-.143},g0={seat:.5,oarlocks:.8,near:1.25,cabbage:.12,cargo:1,high:.2,lift:.09};function yo(t){return d0.beam*Math.max(0,1-Math.abs(t)**2.4)**.62}var de=(t,e)=>Math.sin((t/e-.5)*Math.PI);function co(t,e,n){let{length:o,sheer:s,rise:i,keel:r,rocker:f}=d0,a=Math.max(0,yo(t)-n),l=s+i*t*t,h=r*(1-f*t*t)+n;return[o*t,l-(l-h)*Math.sin(e)**1.5,a*Math.cos(e)]}function Ir(t){return Math.max(0,yo(t/d0.length)-d0.thickness)}function me(t,e){let n=g0.oarlocks/d0.length;return[e*g0.oarlocks,d0.sheer+d0.rise*n*n+g0.lift,t*(yo(n)-d0.thickness/2)]}function ka(t,e){let{sheer:n,rise:o,keel:s,rocker:i,thickness:r}=d0,f=n+o*t*t,a=(f-e)/(f-s*(1-i*t*t)-r);return a>=1?0:Math.max(0,yo(t)-r)*Math.cos(Math.asin(Math.max(0,a)**(1/1.5)))}function Dr(){let t=No(),e=40,n=[];for(let o=0;o<=e;o++){let s=-1.45+2.9*o/e,i=ka(s/d0.length,d0.floor)*.97,r=d0.floor,f=d0.floor-.012;n.push([t.vertex([s,r,i],[0,1,0]),t.vertex([s,r,-i],[0,1,0]),t.vertex([s,r,i],[0,0,1]),t.vertex([s,f,i],[0,0,1]),t.vertex([s,r,-i],[0,0,-1]),t.vertex([s,f,-i],[0,0,-1])])}for(let o=0;o<e;o++){let[s,i]=[n[o],n[o+1]];t.quad(s[0],i[0],i[1],s[1],[0,1,0]),t.quad(s[2],i[2],i[3],s[3],[0,0,1]),t.quad(s[4],i[4],i[5],s[5],[0,0,-1])}return t.geometry()}function No(){let t=[],e=[],n=[];return{vertex(o,s){return t.push(o[0],o[1],o[2]),e.push(s[0],s[1],s[2]),t.length/3-1},quad(o,s,i,r,f){let a=A=>[t[A*3],t[A*3+1],t[A*3+2]],[l,h,u]=[a(o),a(s),a(i)],d=[h[0]-l[0],h[1]-l[1],h[2]-l[2]],x=[u[0]-l[0],u[1]-l[1],u[2]-l[2]],M=[d[1]*x[2]-d[2]*x[1],d[2]*x[0]-d[0]*x[2],d[0]*x[1]-d[1]*x[0]];M[0]*f[0]+M[1]*f[1]+M[2]*f[2]>=0?n.push(o,s,i,o,i,r):n.push(o,i,s,o,r,i)},geometry(){return{positions:new Float32Array(t),normals:new Float32Array(e),indices:t.length/3>65535?new Uint32Array(n):new Uint16Array(n),extra:null}}}}function Fa(t,e){let s=No(),i=[],r=.001;for(let f=0;f<=56;f++){let a=de(f,56),l=[];for(let h=0;h<=18;h++){let u=Math.PI*h/18,d=co(a,u,t),x=co(Math.min(1,a+r),u,t).map((b,y)=>b-co(Math.max(-1,a-r),u,t)[y]),M=co(a,Math.min(Math.PI,u+r),t).map((b,y)=>b-co(a,Math.max(0,u-r),t)[y]),A=[M[1]*x[2]-M[2]*x[1],M[2]*x[0]-M[0]*x[2],M[0]*x[1]-M[1]*x[0]],I=(d0.sheer+d0.keel)/2,D=[0,d[1]-I,d[2]],L=Math.hypot(...A)||1;A=A.map(b=>b/L),A[1]*D[1]+A[2]*D[2]<0===e&&(A=A.map(b=>-b)),l.push({index:s.vertex(d,A),n:A})}i.push(l)}for(let f=0;f<56;f++)for(let a=0;a<18;a++){let l=i[f][a],h=l.n;s.quad(l.index,i[f+1][a].index,i[f+1][a+1].index,i[f][a+1].index,h)}return s.geometry()}function Lr(){let e=No();return[0,Math.PI].forEach(n=>{let o=null;for(let s=0;s<=56;s++){let i=de(s,56),r=e.vertex(co(i,n,0),[0,1,0]),f=e.vertex(co(i,n,d0.thickness),[0,1,0]);o&&e.quad(o[0],r,f,o[1],[0,1,0]),o=[r,f]}}),e.geometry()}function Br(t){let{length:e,beam:n,sheer:o,rise:s,thickness:i}=d0,r=No(),f=24,a=Ir(1.5),l=d=>e*(1-((Math.abs(d)+i)/n)**(1/.62))**(1/2.4),h=d=>o+s*(d/e)**2-.003,u=null;for(let d=0;d<=f;d++){let x=-1+2*d/f,M=l(x*a),A=Math.min(M,1.6-.1*x*x),I=[-t,0,0],D=[r.vertex([t*M,h(M),x*a],[0,1,0]),r.vertex([t*A,h(A),x*a],[0,1,0]),r.vertex([t*A,h(A),x*a],I),r.vertex([t*A,h(A)-.024,x*a],I)];u&&(r.quad(u[0],D[0],D[1],u[1],[0,1,0]),r.quad(u[2],D[2],D[3],u[3],I)),u=D}return r.geometry()}var ln={mesh(){let{length:t,sheer:e,rise:n,keel:o,rocker:s}=d0,i=l=>{let h=[];for(let u=0;u<=48;u++){let d=de(u,48);h.push([t*d,e+n*d*d+.012,l*(yo(d)+.008)])}return yt(h,h.map(()=>.016),8)},r=l=>{let h=ka((Math.abs(l)+.11)/t,d0.floor+g0.high-.032);return[$e(.11,.016,h,.008,2),{at:[l,d0.floor+g0.high-.016,0]},[0,6]]},f=[[Fa(0,!0),{},[0,0]],[Fa(d0.thickness,!1),{},[0,1]],[Lr(),{},[0,3]],[i(1),{},[0,3]],[i(-1),{},[0,3]],[Dr(),{},[0,2]],r(g0.seat),r(-g0.seat)];[-1,1].forEach(l=>{let h=o*(1-s)-.03,u=e+n+.055;f.push([Br(l),{},[0,3]],[$e(.03,(u-h)/2,.02,.009,2),{at:[l*(t+.012),(u+h)/2,0]},[0,5]])});let a=[];for(let l=0;l<=16;l++){let h=-1+2*l/16;a.push([t*h,o*(1-s*h*h)-.01,0])}return f.push([yt(a,a.map(()=>.02),6),{},[0,3]]),[-1,1].forEach(l=>[-1,1].forEach(h=>{let[u,d,x]=me(h,l);f.push([yt([[u,d-g0.lift,x],[u,d-.036,x]],[.012,.01],6),{},[0,4]],[fa(.036,.006,20,6),{at:[u,d,x],turn:[Math.PI/2,0,0]},[0,4]])})),kt(f)},lid(){let e=No(),n=null;for(let o=0;o<=56;o++){let s=de(o,56),i=d0.sheer+d0.rise*s*s-.012,r=Math.max(0,yo(s)-d0.thickness),f=e.vertex([d0.length*s,i,r],[0,1,0]),a=e.vertex([d0.length*s,i,-r],[0,1,0]);n&&e.quad(n[0],f,a,n[1],[0,1,0]),n=[f,a]}return kt([[e.geometry(),{},[0,0]]])}},Ot={grip:-.4,blade:1.45,middle:.615,mesh(){return kt([[yt([[0,0,-.47],[0,0,-.33]],[.019,.019],12),{},[0,1]],[yt([[0,0,-.33],[0,0,.45],[0,0,1.24]],[.022,.024,.019],12),{},[0,0]],[yt([[0,0,-.06],[0,0,.09]],[.028,.028],12),{},[0,1]],[zt,{at:[0,0,Ot.blade],scale:[.01,.078,.25]},[0,0]]])}},fn={joints:{tail:[0,0,-.07,0,1,0]},mesh(){let e=[[ao([[0,-.085],[.012,-.075],[.026,-.045],[.032,-.005],[.028,.035],[.017,.065],[0,.085]],18,1.2),{scale:[.72,1,1],turn:[Math.PI/2,0,0]},[0,0]],[zt,{at:[0,-.011,.004],scale:[.02,.02,.064]},[0,1]],[zt,{at:[0,.017,-.098],scale:[.004,.028,.017],turn:[.65,0,0]},[1,2]],[zt,{at:[0,-.017,-.098],scale:[.004,.028,.017],turn:[-.65,0,0]},[1,2]],[zt,{at:[0,.031,-.004],scale:[.003,.016,.03],turn:[-.35,0,0]},[0,2]]];return[1,-1].forEach(n=>{e.push([zt,{at:[.021*n,-.012,.028],scale:[.013,.003,.016],turn:[0,0,.5*n]},[0,2]],[zt,{at:[.0175*n,.007,.052],scale:.0058},[0,3]])}),kt(e)}};function za(){let n=[0,.012,0],o=[0,1,0],s=[];for(let h=0;h<=30;h++){let u=.275+h/30*(2*Math.PI-.55),d=Math.sin(u),x=Math.cos(u);n.push(d*.86,.008,x*.86,d,.05,x),o.push(0,1,0,-d*.35,.94,-x*.35)}for(let h=0;h<30;h++){let u=1+h*2,d=u+2;s.push(0,u,d,u,u+1,d,d,u+1,d+1)}let i={positions:new Float32Array(n),normals:new Float32Array(o),indices:new Uint16Array(s)},r=so(.42,.13,-.45,-.25,0,4,3).sheet,f=so(.34,.11,-.5,-.25,0,4,3).sheet,a=[.12,.03,-.16],l=[[i,{},[0,0]],[zt,{at:[a[0],.09,a[2]],scale:[.08,.06,.08]},[2,0]]];for(let h=0;h<8;h++)l.push([r,{at:a,turn:[1.05,h/8*2*Math.PI,0]},[1,0]]);for(let h=0;h<6;h++)l.push([f,{at:a,turn:[.5,h/6*2*Math.PI+.4,0]},[1,0]]);return kt(l)}var Sr=[0,.25,.5,.75,1],Rr=[0,.3,1],bo=24,Pr=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aRoot;
layout(location = 4) in vec4 aSkin;
layout(location = 5) in vec4 aFlow;
layout(location = 6) in vec4 aLight;
layout(location = 7) in vec4 aDark;
layout(location = 8) in vec4 aHang;
${la}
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
`,qr=`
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
`;function Ta(t){let e=t.flatMap(o=>[-1,o,0,1,o,0]),n=t.slice(1).flatMap((o,s)=>[0,1,2,1,3,2].map(i=>s*2+i));return{positions:new Float32Array(e),normals:new Float32Array(e.length),indices:new Uint16Array(n),extra:null}}function _r(t){let e=t;return()=>{e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}var Ur=(t,e)=>{let n=Math.round(t.extra[e*4]);return{bones:n,bone:t.extra[e*4+2]>.5?n>>4:n&15,weight:t.extra[e*4+2],material:Math.round(t.extra[e*4+1])&15}},Ca=(t,e)=>{let n=on(e,t.map(o=>Math.min(.94,o/2.6)));return t.map((o,s)=>o*n[s])};function Or(t,e,n){let[o,s,i]=[e[n]*3,e[n+1]*3,e[n+2]*3],r=[t[s]-t[o],t[s+1]-t[o+1],t[s+2]-t[o+2]],f=[t[i]-t[o],t[i+1]-t[o+1],t[i+2]-t[o+2]];return Math.hypot(r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0])/2}function*Eo(t,e,n,o=1,s=0){let i=_r(o),{positions:r,normals:f,indices:a,dense:l,open:h}=t,u=a.length/3,d=new Float64Array(u+1);for(let w=0;w<u;w++){let C=l[a[w*3]]+l[a[w*3+1]]+l[a[w*3+2]];d[w+1]=d[w]+(C>0?Or(r,a,w*3)*C:0)}let x=new Uint32Array(n);for(let w=0,C=0;w<n;w++){let F=(w+i())/n*d[u];for(;C<u-1&&d[C+1]<F;)C+=1;x[w]=C}for(let w=n-1;w>0;w--){let C=Math.floor(i()*(w+1)),F=x[w];x[w]=x[C],x[C]=F}let M=w=>{let C=x[w]*3;for(let F=0;F<8;F++){let _=hn(w,o+101*(F+1)),O=Math.sqrt(_(1)),k=[1-O,O*(1-_(2)),O*_(2)],V=T0=>[0,1,2].map($=>T0[a[C]*3+$]*k[0]+T0[a[C+1]*3+$]*k[1]+T0[a[C+2]*3+$]*k[2]),N=V(r),m0=V(f),e0=Math.hypot(...m0)||1,i0=m0.map(T0=>T0/e0),{bones:l0,bone:v0,weight:D0,material:P0}=Ur(t,a[C+(k[0]>k[1]&&k[0]>k[2]?0:k[1]>k[2]?1:2)]),A0=e(N,i0,v0,P0);if(A0){if(h){let T0=k[0]*h[a[C]]+k[1]*h[a[C+1]]+k[2]*h[a[C+2]];A0.light=Ca(A0.light,T0),A0.dark=Ca(A0.dark,T0)}return{place:N,out:i0,s:A0,bones:l0,weight:D0,under:_(3)<A0.under}}}return null},A=[];for(let w=0;w<n;w+=12)A.push(M(w)),w%768===0&&(yield);let I=A.filter(w=>w).map(({place:w,out:C,s:F})=>({place:w,out:C,length:F.length*(.85+.35*i()),flow:Nr(F.flow,C,(i()-.5)*2*F.stray),tone:i(),rise:.6+.8*i(),curl:i()-.5,plain:F.plain})),D=I.filter((w,C)=>C%5===0&&!w.plain).map(({...w})=>w);for(let w=0;w<I.length;w++){let C=I[w];if(!C.plain&&hn(w,o+1)(0)<.7){let F=1/0;for(let _ of D){let O=Ia(_.place,C.place,C.flow);O<F&&(F=O,C.tone=_.tone)}}w%64===0&&(yield)}let L=.04,b=[0,1,2].map(w=>I.reduce((C,F)=>Math.min(C,F.place[w]),1/0)-L),y=[0,1,2].map(w=>Math.floor((I.reduce((C,F)=>Math.max(C,F.place[w]),-1/0)-b[w])/L)+2),S=w=>w.map((C,F)=>Math.min(y[F]-2,Math.max(1,Math.floor((C-b[F])/L)))),P=new Int32Array(y[0]*y[1]*y[2]).fill(-1),U=new Int32Array(I.length);I.forEach(({place:w},C)=>{let[F,_,O]=S(w),k=F+y[0]*(_+y[1]*O);U[C]=P[k],P[k]=C});let K=new Float32Array(n*bo);function z(w){let C=w%12?M(w):A[w/12];if(!C)return;let{place:F,out:_,s:O,bones:k,weight:V,under:N}=C,[m0,e0,i0]=S(F),{flow:l0}=O,v0=null,D0=1/0,P0=1/0;for(let K0=0;K0<27;K0++){let ft=m0+K0%3-1+y[0]*(e0+Math.floor(K0/3)%3-1+y[1]*(i0+Math.floor(K0/9)-1));for(let c0=P[ft];c0>=0;c0=U[c0]){let Dt=I[c0],ot=Ia(Dt.place,F,l0);ot<P0&&Dt.out[0]*_[0]+Dt.out[1]*_[1]+Dt.out[2]*_[2]>.5&&(P0=Math.max(ot,D0),ot<D0&&(P0=D0,D0=ot,v0=Dt))}}let A0=Math.min(.92,Math.max(.08,O.mean)),T0=hn(w,o),$=O.length*(.8+.4*T0(1)),vt=l0,{light:U0,dark:O0,lift:C0}=O,b0=O.width*(.75+.5*T0(2)),W0=T0(3),xt=.3*(T0(4)-.5);if(v0){let K0=O.clump*Math.min(1,Math.max(0,1.8-D0/$)),ft=Math.min(1,Math.max(0,(D0/Math.max(P0,1e-6)-.45)/.55));vt=Et(l0.map((ot,Po)=>ot+((v0.place[Po]+v0.flow[Po]*v0.length-F[Po])/$-ot)*K0),_);let c0=O.plain?.45:.8;W0=W0<c0?v0.tone:(W0-c0)/(1-c0),C0*=v0.rise*(1-.35*ft),xt+=.35*v0.curl;let Dt=1-O.clump*.95*ft*ft;U0=U0.map(ot=>ot*Dt),O0=O0.map(ot=>ot*Dt)}let vo=W0**(1/A0-1);if(N){let K0=U0.map((ft,c0)=>(O.plain?.93:.62)*O0[c0]**(1-A0)*ft**A0);U0=K0,O0=K0,$*=.72,C0*=.5,b0*=1.35,vo=1}else O.plain&&(U0=U0.map((K0,ft)=>O0[ft]**(1-vo)*K0**vo),O0=U0),T0(5)<.07&&($*=1.3,C0*=1.7,b0*=.55);K.set([...F,$,..._,b0,...vt,T0(6),...U0,k,...O0,V,C0*(.8+.4*T0(7)),O.hang,xt,Math.round(vo*63)*64+Math.round(A0*63)+Math.min(.98,O.deep)],w*bo)}let B={data:K,count:n,grown:0,grow(w){for(;B.grown<w;B.grown++)z(B.grown)}};for(;B.grown<Math.min(n,s);)B.grow(Math.min(n,s,B.grown+64)),yield;return B}function Ia(t,e,n){let[o,s,i]=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],r=o*n[0]+s*n[1]+i*n[2];return Math.sqrt(Math.max(0,o*o+s*s+i*i-.86*r*r))}function hn(t,e){return n=>{let o=Math.imul(t*8+n+e*65537,2654435761);return o=Math.imul(o^o>>>15,2246822519),o=Math.imul(o^o>>>13,3266489917),((o^o>>>16)>>>0)/4294967296}}function Nr(t,e,n){let o=Math.cos(n),s=Math.sin(n),i=[t[0]*o+(e[1]*t[2]-e[2]*t[1])*s,t[1]*o+(e[2]*t[0]-e[0]*t[2])*s,t[2]*o+(e[0]*t[1]-e[1]*t[0])*s];return Et(i,e)}function Et(t,e){let n=t[0]*e[0]+t[1]*e[1]+t[2]*e[2],o=[t[0]-n*e[0],t[1]-n*e[1],t[2]-n*e[2]],s=Math.hypot(...o);return s>1e-4?o.map(i=>i/s):[0,-1,0]}var io=.16;function Ao(t,e,n=e.count){let{gl:o}=t,s=null,i=1,r=!1;function f(a){let l=e.grown;l<a&&(e.grow(r?Math.min(a,l+800):a),o.bindBuffer(o.ARRAY_BUFFER,s.buffer),o.bufferSubData(o.ARRAY_BUFFER,l*bo*4,e.data,l*bo,(e.grown-l)*bo),e.grown<a&&t.redraw())}return{dim(a){i=a},gpu(){let a=Mt(o,o.ARRAY_BUFFER,e.data),l={buffer:a,stride:bo*4,attributes:[3,4,5,6,7,8].map((h,u)=>({location:h,size:4,offset:u*16}))};s={buffer:a,near:nt(o,Ta(Sr),l),far:nt(o,Ta(Rr),l),program:t.program({vertex:Pr,fragment:qr})}},draw(a,{place:l,scale:h,tilt:u,matrices:d,tint:x,flash:M,glow:A,rim:I}){let{program:D,uniforms:L}=s.program.color,{eye:b,projection:y}=t.camera,S=t.renderHeight*.5*y[5]*h[0]/Math.max(.1,Math.hypot(b[0]-l[0],b[1]-l[1],b[2]-l[2])),P=Math.min(1,Math.max(io,S/850))*(a==="reflection"?.34:1),U=Math.min(e.count,Math.ceil(n*P));f(U),r=r||a==="color";let K=Math.min(U,e.grown),z=S<150||a==="reflection";o.useProgram(D),o.uniform4fv(L.uPlace,l),o.uniform4fv(L.uScale,h),o.uniform2fv(L.uTilt,u),o.uniform4fv(L.uBones,d),o.uniform3fv(L.uTint,x),o.uniform1f(L.uFlash,M),o.uniform1f(L.uGlow,A),o.uniform3fv(L.uRim,I),o.uniform1f(L.uDim,i),o.uniform1f(L.uWide,Math.sqrt(n/K)*(z?1.08:1)),o.disable(o.CULL_FACE),o.enable(o.SAMPLE_ALPHA_TO_COVERAGE),rt(o,z?s.far:s.near,K),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.enable(o.CULL_FACE)}}}var lo=.38,ut=[Math.sin(lo),-Math.cos(lo),0],Tt=[Math.cos(lo),Math.sin(lo),0],Nt=[.185,1.415,-.01],jt=r0(Nt,s0(ut,.29)),Fo=r0(jt,s0(ut,.255)),ko=[0,1.657,0],zo=[[1,0,[0,.95,0]],[2,1,[0,1.06,-.01],.06],[3,2,[0,1.5,-.005],.035],[4,2,Nt,.05],[5,4,jt,.03],[6,2,fe(Nt),.05],[7,6,fe(jt),.03],[8,1,[.092,.92,0],.05],[9,8,[.098,.49,.012],.035],[10,1,[-.092,.92,0],.05],[11,10,[-.098,.49,.012],.035],[12,9,[.1,.09,-.005],.02],[13,11,[-.1,.09,-.005],.02],[14,5,Fo,.015],[15,7,fe(Fo),.015]],pe=(t,e)=>{let n=st(e,t);return[Math.atan2(n[2],e[2]),-Math.asin(Math.max(-1,Math.min(1,t[2]))),Math.atan2(t[1],t[0])]};var La=t=>(e,n,o)=>r0(t,r0(s0(ut,e),[Tt[0]*o,Tt[1]*o,n])),Ii=La(jt),Di=La(Fo),Hr=[0,0,1],Li=pe(Tt,Hr);var Xi=2*Math.PI;var Qi=ao([[0,0],[.0088,0],[.0092,.0012],[.0082,.0026],[.0062,.002],[.0045,.0024],[0,.0029]],20,.5);var nl=2*Math.PI;var un={at:t=>r0(ko,[.0318*t,0,.0655]),radius:.0121,axis:t=>I0([.03*t,-.03,1]),slant:.04},Me={outer:.0142,inner:.0152,upper:.0036,lower:.0043,rows:[[-4e-4,1e-4,10],[3e-4,9e-4,10],[.0011,.0014,10],[.0011,.0014,11],[.0026,.0016,11],[.0043,.0014,11],[.0062,.0012,11],[.0082,.001,11]],laid:[[0],[0],[0],[0],[.3,2e-4],[.75,1e-4],[1,1e-4],[1,-.0012]]};var qa=([t,e,n])=>{let o=t/.0245;if(n<.074||o>=1)return 0;let s=-.0645+(.0082-.002*Math.exp(-((t/.0035)**2)))*(1-o*o),i=-.0648-.0092*(1-o*o);return T(9e-4,-9e-4,Math.max(e-s,i-e))},Wr=([t,e,n],o)=>{let s=-.034-.03*T(.018,.074,n)+.05*T(.022,.012,n),i=-.08-.046*T(-.02,.04,n),r=n>.074?T(.017,.0215,t)+T(-.0755,-.0795,e)+.8*T(.0065,.003,t)*T(-.0735,-.076,e):1;return T(.004,-.004,e-s+o*.006)*T(-.006,.006,e-i+o*.007)*T(-.008,.002,n+o*.004)*Math.min(1,r)*(1-qa([t,e,n]))},Kr=([t,e,n],o)=>n<.072?0:T(.0015,-.0015,e+.0462+.34*t+o*.002)*T(-.067,-.0635,e+.1*t)*T(.034,.029,t)*(1-.9*qa([t,e,n])),Jr=([t,e,n],o)=>T(-.074,-.066,e+.35*Math.max(0,t-.03)+o*.004)*T(.03,.022,n-.28*Math.max(0,e-.012)+o*.004)*Math.max(T(-.012,-.022,n),T(-.008,.002,e+o*.003))*T(.085,.07,e),jr=([t,e,n])=>{let o=(t-.011)/.037,s=.0172+.0056*Math.sin(Math.PI*Math.min(1,Math.max(0,o)*.78))-.0035*T(.62,1,o);return n<.04?0:T(-.04,.05,o)*T(1.03,.9,o)*Math.exp(-(((e-s)/(.0038-.0018*bt(o)))**4))},Vr=t=>[Math.abs(t[0]),t[1]-ko[1],t[2]-ko[2]],$r=t=>M0(t[0]*150,t[1]*150,t[2]*150);var Yr=[[.26,.15,.09],[.075,.045,.03],.45],Xr=[[.5,.42,.35],[.22,.18,.145],.5];function _a(t,e,n,o){if(n===5||n===7){let L=[n===5?ut[0]:-ut[0],ut[1],0],b=[n===5?Tt[0]:-Tt[0],Tt[1],0],y=T(-.5,.35,at(e,b));return y>.1&&t[1]<1.12&&t[1]>.915?{density:.05*y,under:0,length:.013,width:3e-4,lift:.22,hang:.05,stray:.6,clump:.1,flow:Et(r0(L,s0([0,0,-1],.5)),e),light:[.42,.25,.13],dark:[.16,.085,.045],mean:.5,plain:!0,deep:.9,skin:[1,1,1,0]}:null}if(n!==3||o!==0&&o!==11)return null;let s=t[0]<0?-1:1,i=Vr(t),[r,f,a]=i,l=$r(t),h=M0(t[0]*45,t[1]*45+9,t[2]*45),u=(L,b)=>{let[y,S,P]=M0(t[0]*1300+11,t[1]*1300,t[2]*1300)+.25*h>.42-b?Xr:Yr;return{under:.25,hang:.12,stray:.35,clump:.3,deep:.55,plain:!0,light:y,dark:S,mean:P,skin:[1,1,1,0],...L,flow:Et(L.flow,e)}};if(o===11){let[L,b,y]=ue(un.axis(s),s,un.slant),S=r0(t,s0(un.at(s),-1)),[P,U,K]=[b,y,L].map(w=>at(S,w)),z=U>0,B=(z?Me.upper:Me.lower)*(1-Math.min(1,Math.abs(P)/(P<0?Me.inner:Me.outer))**1.8);return K>0&&Math.abs(U)-B<.0017&&P>-.0115&&P<.0138?u({density:z?7:2.5,length:z?.0048+.0016*T(0,.01,P):.003,width:2e-4,lift:z?.55:.4,hang:0,clump:0,stray:.12,under:0,deep:1,flow:r0(s0(y,z?1:-1),s0(b,P*45)),light:[.05,.03,.022],dark:[.02,.013,.01]},-1):null}let[d,x,M,A]=[Wr(i,l),Kr(i,l),Jr(i,l),jr(i)],I=Math.max(d,x,M,A);if(I<.12)return null;if(A===I){let L=(r-.011)/.037;return u({density:2.6*A,length:.0105-.002*bt(L),width:55e-5,lift:.2,hang:.03,clump:.15,stray:.3,under:.1,deep:.85,flow:j([.75*s,.65,0],[s,.35-.9*bt(L),-.3],T(0,.4,L))},.06)}if(x===I)return u({density:2*x,length:.0115+.003*T(.01,.025,r),width:8e-4,lift:.22,flow:[s*(.25+32*r),-1,0]},.14);if(d>=M){let L=T(.035,.012,r)*T(-.07,-.09,f),b=T(-.045,-.02,f);return u({density:1.5*d,length:(.0125+.006*L)*(1-.45*b)*(.65+.35*T(.3,.9,d)),width:9e-4,lift:.36-.1*b,hang:.16,clump:.3,stray:.6,flow:j([.12*s+.35*h,-1,.28+.25*L],[.08*s+.3*h,-.35,.95],T(-.25,-.85,e[1]))},.12+.24*L+.16*b)}let D=T(-.03,-.06,f);return u({density:M,length:.021-.008*D-.008*T(-.005,.02,a),width:.001,lift:.16,hang:.06,clump:.35,stray:.3,flow:j([0,-1,-.42],[0,-.75,-.85],T(-.02,.02,a))},.08+.2*T(-.02,.01,a))}var ye=`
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
`;var be=t=>`vec3(${t.map(e=>e.toFixed(4)).join(", ")})`,Ua=`${To}
const vec3 EYES = ${be(ko)};
const vec3 ARM = ${be(ut)};
const vec3 OUT = ${be(Tt)};
const vec3 SHOULDER = ${be(Nt)};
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
`;var Oa=24e3;var Co={skeleton:zo,hips:.93,arm:{shoulder:Nt,elbow:jt,wrist:Fo,along:ut,out:lo,grip:.075},coat:t=>Eo(t,_a,Oa,5,Oa*io),create(t,e,n){let o=Ao(t,n),s=Z0(t,e,{skin:Ua,coat:!0,hair:o});return s.skeleton(zo),s.hair=o,s},dress(t,e,n=[.44,.09,.02]){let o=e?.88:1,s=f=>f.map(a=>a*o),i=s([1,.46,.262]),r=(f,a,l,h={})=>t.material(f,{color:s(a),roughness:l,...h});t.hair.dim(o),[0,11,12].forEach(f=>t.material(f,{color:i,roughness:.52})),t.material(10,{color:i,roughness:.4}),t.material(13,{color:[i[0]*1.05,i[1]*1.15,i[2]*1.2],roughness:.3}),r(1,n,.95,{sheen:.35}),r(2,[1,1,1],.9,{sheen:.12}),r(3,[1,1,1],.4,{glow:e?.06:0}),r(4,[1.35,.8,.29],.62,{sheen:.1}),r(5,[.075,.035,.025],.75,{sheen:.2}),r(6,[.15,.072,.036],.5),r(7,[.03,.027,.025],.8),r(8,[.75,.52,.25],.35,{metalness:1}),r(9,[1,.86,.66],.9,{sheen:.2}),r(14,[.42,.27,.13],.8),r(15,[.3,.2,.12],.35)}};var Hl=2*Math.PI,dn=9e4,pn=[0,.795,.555],Vt=1.36,$t=[Math.cos(.22),Math.sin(.22)],vn=([t,e,n])=>[t,e*$t[0]-n*$t[1],e*$t[1]+n*$t[0]],Ha=([t,e,n])=>[t,e*$t[0]+n*$t[1],n*$t[0]-e*$t[1]],xn=(t,e,n)=>r0(pn,s0(vn([t,e,n]),Vt)),tc=([t,e,n])=>s0(Ha([t,e-pn[1],n-pn[2]]),1/Vt),mn={at:t=>xn(.0425*t,.0015,0),radius:.0141*Vt,axis:t=>I0([.86*t,.05,.5]),slant:.34},Ee={outer:.0088*Vt,inner:.0112*Vt,upper:.0043*Vt,lower:.0041*Vt,rows:[[-2e-4,1e-4,10],[6e-4,.0012,10],[.0022,.002,10],[.0022,.002,11],[.0042,.0022,11],[.0072,.0016,11],[.0098,8e-4,11],[.0122,4e-4,11],[.0146,4e-4,11],[.0172,-.003,11]]},oc=[[1,[.93,.33,-.13],[.3,-.12,.94]],[-1,[.78,.07,.5],[-.35,-.02,.92]]].map(([t,e,n])=>{let o=I0(e),s=Et(I0(n),o);return{side:t,at:[.045,.012,-.044],out:o,open:s,wide:st(s,o)}}),ec=[[.0058,-.0292,.1412],[.0098,-.0246,.1405],[.0146,-.0222,.1366],[.0172,-.0196,.13]],nc=[[-.0425,.043],[-.0482,.053],[-.0512,.068],[-.0524,.086],[-.0522,.104],[-.0508,.12],[-.0498,.142]],Ho=[[1,0,[0,.55,0]],[2,1,[0,.6,.31],.08],[3,2,[0,.775,.415],.05],[4,3,xn(0,-.046,-.04),.012],[5,1,[.078,.46,.255],.06],[6,5,[.07,.212,.24],.025],[7,1,[-.078,.46,.255],.06],[8,7,[-.07,.212,.24],.025],[9,1,[.085,.63,-.265],.045],[10,9,[.093,.425,-.205],.05],[13,10,[.078,.262,-.34],.025],[11,1,[-.085,.63,-.265],.045],[12,11,[-.093,.425,-.205],.05],[14,12,[-.078,.262,-.34],.025],[15,1,[0,.69,-.385],.03]];var ac=(t,e,n)=>[0,1,2].map(o=>t[o]**(1-n)*e[o]**n),Go=[[3.1,2.3,1.45],[2.35,1.68,1.03],.6],Wo=[[2.2,1.3,.66],[.8,.45,.2],.5],sc=[[.62,.34,.17],[.2,.105,.05],.45],rc=[.98,.55,.42],Io=(t,e,n)=>[j(t[0],e[0],n*n),j(t[1],e[1],Math.min(1,1.5*n)),t[2]+(e[2]-t[2])*n],cc=[[.285,.675,.03,.03,.55],[.36,.7,.09,.1,.42],[-.06,.755,.17,.06,.62],[.12,.69,.13,.04,.4],[.04,.64,.17,.05,.22],[-.27,.735,.1,.045,.42],[-.41,.625,.045,.075,.5],[-.375,.5,.03,.12,.4],[.2,.345,.022,.045,.5],[.02,.385,.075,.022,.28],[.06,.29,.06,.02,.3]];function ic(t,e){return bt(cc.reduce((n,[o,s,i,r,f])=>n+f*Math.exp(-(((e-o)/i)**2)-((t-s)/r)**2),0)*(.9+.3*M0(e*34+5,t*20,2)+.4*M0(e*150,t*60,4)))}var Na=(t,e)=>e.slice(1).reduce((n,o,s)=>{let i=e[s],r=o.map((a,l)=>a-i[l]),f=bt(r.reduce((a,l,h)=>a+l*(t[h]-i[h]),0)/r.reduce((a,l)=>a+l*l,0));return Math.min(n,Math.hypot(...r.map((a,l)=>t[l]-i[l]-a*f)))},1/0);function lc(t,e,n,o,s,i){if(s===15){let z=T(-.39,-.47,n);return{density:o[2]<-.75?0:19,under:.2,width:.0012,lift:.17,hang:.22+.14*z,clump:.55,length:.066+.045*z,flow:[.2*i,-.05-.5*T(.1,-.6,o[1]),-1],paint:Io(Go,Io(Wo,sc,.7*T(-.2,-.8,o[1])*(1-z)),.62-.2*z),pink:0,deep:.9,stray:.1,plain:!0}}let r=s>=5&&s<=14,f=s<=8,a=r?T(f?.24:.28,.42,e):1,l=r?T(0,-.6,o[0]*i):0,h=T(-.2,-.75,o[2]),u=!r&&(s===2||n>.3)?1:0,d=bt((e-.32)/.4),x=T(.7,.98,o[1])*(u?.4:1),M=r?0:T(-.35,-.85,o[1]),A=r?0:T(-.12,-.3,n),I=T(.25,.8,o[2]),D=r?0:T(.425,.385,e+.02*M0(n*30,1,8))*T(.14,.05,n)*T(-.24,-.18,n),L=j(j([0,-1,-.28],[0,-.74,-.68],T(.1,.6,d)),[.2*i,-.25,-.97],T(.55,.95,o[1]));u&&(L=j(j([0,-.88,-.46],[0,-.7,-.72],T(.3,.9,o[1])),[.1*i,-1,0],I)),L=j(j(L,[.1*i,-.5,-.87],M),[0,-1,-.22],D*T(-.95,-.7,o[1])),r&&(L=j([0,-1,f?-.06:.04],f?[0,-1,-.25]:L,a));let b=r?0:Math.exp(-(((n-.285)/.02)**2)-((e-.668)/.022)**2),y=r&&f?.85*T(.25,.8,o[2])*T(.165,.185,e)*T(.255,.235,e):0,S=r&&!f?.6*h*T(.2,.24,e)*T(.32,.28,e):0,P=r?T(.062,.05,e):0,U=.06+.08*M0(t*i*21,e*21,n*21),K=Math.max(r&&!a?0:ic(e,n)*a,y,S,.35*P)+U*(r?1-.4*a:.6);return{density:5.4+3.4*(1-a)+.8*u+.6*D+9*P,under:.22,width:.001-2e-4*(1-a)+3e-4*D,lift:.07+.03*x+.05*h*(r?a:0)+.08*P+.05*D,hang:.02+.12*M+.12*D,clump:.36-.2*(1-a)+.1*D+.3*b,length:.0085+(.0195+.006*x+.006*A)*a+.013*h*a*(r&&!f?1:0)+.026*D+.006*M+.009*P,flow:L,paint:Io(Go,Wo,bt(K)),pink:.35*l+.25*M+.2*D,deep:.93-.4*b,stray:.09+.08*D+.3*b,plain:!0}}function fc(t,e,n,o,s,i,r,f){let{at:a,out:l,wide:h}=oc[r>0?0:1],u=r0([e,n,o],s0(a,-1)),d=at(u,l),x=at(u,h),M=e>.047&&d>.004?T(.004,.018,d):0,A=T(.45,1,Math.hypot((d-.042)/.041,x/.0148));if(f===12)return{density:2.4+8*A,under:0,length:.017,width:6e-4,lift:.16,hang:.02,clump:.45,paint:Io(Wo,Go,.4+.6*A),pink:0,deep:.85,stray:.2,lobe:A,flow:vn(l.map((U0,O0)=>(O0?1:r)*(U0-(x>0?.3:-.3)*h[O0]))),plain:!0};if(f===5)return{density:s[1]<-.7?0:26,under:.15,length:.042,width:.0012,lift:.02,hang:.05,clump:.75,flow:[0,-1,.16],paint:Io(Go,Wo,.08+.2*T(.62,.57,t[1])),pink:0,deep:.88,stray:.03,plain:!0};let I=f===11,[D,L,b]=ue(mn.axis(r),r,mn.slant),y=r0(t,s0(mn.at(r),-1)),[S,P,U]=[L,b,D].map(U0=>at(y,U0)),K=S<0?Ee.inner:Ee.outer,z=(P>0?Ee.upper:Ee.lower)*(1-Math.min(1,Math.abs(S)/K)**he),B=U>0?Math.hypot(Math.max(0,Math.abs(P)-z),Math.max(0,Math.abs(S)-K)):1,w=T(.03,-.05,o),C=T(.02,.035,e)*T(-.01,-.04,n),F=T(.022,.038,n)*T(-.012,-.035,o)*T(.036,.022,e),_=j([.35*r,.12,-1],[.15*r,-.5,-.86],C);_=j(_,P>0?[.4*r,.8,-.6]:[.3*r,-.8,-.5],T(.014,.002,B));let O=Na([n,o],nc);_=j(_,[.12*r,o>.09?0:.2,-1],o>.04?T(.012,.004,O):0);let k=.0072+.0055*w+.004*C+.012*F,V=7e-4+2e-4*w,N=13-3*w,m0=.1+.1*F;k*=(.45+.55*T(0,.014,B))*(1-.35*T(.08,.12,o))*(.4+.6*Math.max(T(.002,.013,O),T(.07,.055,o))),M&&(_=j(_,l.map((U0,O0)=>O0?U0:U0*r),M),k=.0085,V=7e-4,N=12,m0=.12);let e0=o>.03&&(i===4?s[1]>.45:s[1]<-.8),i0=B*(1-.35*T(0,-.012,S)-.15*T(0,.006,P)),l0=o>.12?Na([e,n,o],ec):1,v0=o>.12&&n<-.027&&n>-.0512&&i===3?Math.max(0,e-.0012-.1*(n+.05)):1,D0=Math.min(l0,v0+.002),P0=i0<(I?.0046:.009)||e0||D0<.0042||o>.045&&O<.0024,A0=o>.042?T(.0026,9e-4,O):0,T0=Math.max(T(.004,.001,i0),T(.0058,.0034,D0),A0),$=Math.max(T(.0036,.002,l0),.75*A0),vt=Math.max(T(.015,.003,i0),.4*T(.095,.125,o),.9*T(.011,.005,D0));return{density:P0?0:N*(1-.45*vt),under:.26,length:k,width:V,lift:m0,hang:0,clump:.3+.1*w,flow:vn(_),paint:Io(Go,Wo,.2+.14*M0(t[0]*40,t[1]*40,t[2]*40)+.12*w),pink:.2+.75*vt,deep:.94,stray:.1,plain:!0,moist:T0,dim:$}}function hc(t,e,n,o){if(o!==0&&o!==5&&o!==11&&o!==12)return null;let s=t[0]<0?-1:1,i=n===3||n===4,[,r,f]=i?tc(t):t,a=i?fc(t,Math.abs(t[0])/Vt,r,f,Ha(e),n,s,o):lc(Math.abs(t[0]),t[1],t[2],e,n,s),l=M0(t[0]*15+3,t[1]*15,t[2]*11),h=(.45*M0(t[0]*12+7,t[1]*12,t[2]*12)+.35*M0(t[0]*32,t[1]*32+5,t[2]*32))*T(.01,.028,a.length);a.flow=Et(a.flow,e),a.flow=Et(a.flow.map((I,D)=>I+h*(e[(D+1)%3]*a.flow[(D+2)%3]-e[(D+2)%3]*a.flow[(D+1)%3])),e);let u=(3.05/(2.8+2.05*e[1]+.55*e[1]*e[1]))**.6,[d,x,M]=a.paint;a.light=d.map(I=>I*u*(1+.05*l)),a.dark=x.map(I=>I*u*(1+.05*l)),a.mean=M+.05*l,a.lift*=1+.35*l;let A=j(ac(a.dark,a.light,a.mean).map(I=>I*(.72+.2*T(.03,.012,a.length))),rc,a.pink);if(a.skin=[...A,Math.log(a.light[1]/a.dark[1])],a.moist>0){let I=j([.78,.4,.27],[.1,.04,.028],a.dim);a.skin=[...j(A,I,a.moist),a.skin[3]*(1-a.moist)-a.moist]}return o===12&&(a.skin=[...j([.11,.055,.038],[.95,.56,.42],a.lobe),.4]),a}var uc=`${ye}${To}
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
`;var dt={neck:2,head:3,jaw:4,tail:15,root:Ho[1][2].slice(1),poll:r0(Ho[2][2],s0(Ho[1][2],-1)).slice(1),mouth:r0(xn(0,-.047,.135),s0(Ho[2][2],-1)).slice(1),coat:(t,e=dn)=>Eo(t,hc,e,9,dn*io),create(t,e,n){let o=Ao(t,n,dn),s=Z0(t,e,{skin:uc,coat:!0,hair:o});return s.skeleton(Ho),s.hair=o,s},dress(t,e,n=!1){let o=e?.85:1,s=[o,o,o];t.hair.dim(o),[0,5,11,12].forEach(i=>t.material(i,{color:s,roughness:1})),t.material(2,{color:[.62,.36,.15],roughness:.6}),t.material(3,n?{color:[1.5*o,.95*o,.66*o],roughness:1}:{color:s,roughness:.5,glow:e?.12:0}),t.material(4,{color:[1.02*o,.63*o,.35*o],roughness:.42}),t.material(7,{color:[.2,.05,.06],roughness:.6}),t.material(9,{color:[.7,.62,.42],roughness:.4}),t.material(10,{color:[.3*o,.13*o,.1*o],roughness:.5})}};var dc=2*Math.PI,Q0=(t,e,n)=>Math.min(n,Math.max(e,t)),Lo=t=>t*t*(3-2*t),Ko=(t,e,n)=>{let o=t-e;return o-=Math.round(o),Math.exp(-(o/n)*(o/n))},Fe=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],Ga=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],Yt=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],Ae=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],fo=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],Do=t=>Yt(t,1/(Math.hypot(t[0],t[1],t[2])||1));function Wa([t,e,n],o){let s=Math.cos(o),i=Math.sin(o),r=1-s;return[s+t*t*r,t*e*r-n*i,t*n*r+e*i,e*t*r+n*i,s+e*e*r,e*n*r-t*i,n*t*r-e*i,n*e*r+t*i,s+n*n*r]}function mc(t,e){let n=new Array(9);for(let o=0;o<3;o++)for(let s=0;s<3;s++)n[o*3+s]=t[o*3]*e[s]+t[o*3+1]*e[3+s]+t[o*3+2]*e[6+s];return n}function pc(t,e,n,o){let s=Fe(t,e),i=Fe(n,o),r=new Array(9);for(let f=0;f<3;f++)for(let a=0;a<3;a++)r[f*3+a]=n[f]*t[a]+o[f]*e[a]+i[f]*s[a];return r}var vc=(t,e)=>{let n=[e[0]-t[3],e[1]-t[7],e[2]-t[11]];return[t[0]*n[0]+t[4]*n[1]+t[8]*n[2],t[1]*n[0]+t[5]*n[1]+t[9]*n[2],t[2]*n[0]+t[6]*n[1]+t[10]*n[2]]},xc=(t,e)=>[t[0]*e[0]+t[4]*e[1]+t[8]*e[2],t[1]*e[0]+t[5]*e[1]+t[9]*e[2],t[2]*e[0]+t[6]*e[1]+t[10]*e[2]];function Ja(t,{parent:e,upper:n,lower:o},s,i,r,f,a=0){let l=F=>[F[0]*i,F[1],F[2]],h=l(s.shoulder),u=l(s.elbow),d=Ae(l(s.wrist),Yt(l(s.along),s.grip)),x=Math.hypot(...fo(u,h)),M=Math.hypot(...fo(d,u)),A=Do(fo(u,h)),I=Do(Fe(A,[0,0,1])),D=t.bone(e),L=vc(D,r),b=xc(D,f),y=fo(L,h),S=Q0(Math.hypot(...y),Math.abs(x-M)+.001,x+M-1e-4),P=Do(y),U=fo(b,Yt(P,Ga(b,P)));Math.hypot(...U)<1e-6&&(U=fo([0,-1,0],Yt(P,-P[1]))),U=Do(U);let K=Math.acos(Q0((x*x+S*S-M*M)/(2*x*S),-1,1)),z=Ae(Yt(P,Math.cos(K)),Yt(U,Math.sin(K))),B=Do(fo(Ae(h,Yt(P,S)),Ae(h,Yt(z,x)))),w=Do(Fe(U,P)),C=Math.acos(Q0(Ga(z,B),-1,1));t.orient(n,pc(A,I,z,w)),t.orient(o,mc(Wa(I,C),Wa(A,a)))}function ja(t,e,n,o){let[s,i]=[Math.hypot(...n),Math.hypot(...o)],r=Q0(Math.hypot(t,e),Math.abs(s-i)+.001,s+i-1e-4),f=Math.atan2(e,t),a=f-Math.acos(Q0((s*s+r*r-i*i)/(2*s*r),-1,1)),l=Math.atan2(r*Math.sin(f)-s*Math.sin(a),r*Math.cos(f)-s*Math.cos(a)),h=a-Math.atan2(n[1],n[0]);return[h,l-Math.atan2(o[1],o[0])-h]}function gn(t,e,n,o,s=0){let i=Q0(Math.hypot(t,e),.05,n+o-1e-4),r=Math.atan2(-e,-t),f=Math.acos(Q0((n*n+i*i-o*o)/(2*n*i),-1,1)),a=r-f,l=Math.PI-Math.acos(Q0((n*n+o*o-i*i)/(2*n*o),-1,1));return[a,l,-(a+l)+s]}function Va(t,e,n,o){return[-n*Math.cos(t)-o*Math.cos(t+e),-n*Math.sin(t)-o*Math.sin(t+e)]}function $a(t,e,n=0){let o=[t,t+Math.PI].map(s=>{let i=(s/dc%1+1)%1,r=Ko(i,.72,.13),f=-(.38*Math.cos(s)+.02+.55*n*r)*e,a=(.1+.25*Ko(i,.12,.06)+(1.05+.9*n)*r)*e,l=(-.28*Ko(i,0,.045)+.45*Ko(i,.62,.06)-.12*Ko(i,.82,.08))*e;return{hip:f,knee:a,foot:l,swing:.3*Math.cos(s)*e}});return{legs:o,arms:o.map(s=>s.swing),elbows:o.map(s=>.25+.3*Math.max(0,-s.swing)),twist:.08*Math.sin(t)*e}}var Ka={up:[[.03,.5],[.54,.98],[.2,.86],[.12,.86]],down:[[.03,.62],[.38,.94],[.14,.8],[.24,.94]]};function Ya(t,{far:e,rise:n,rail:o,leg:s}){let[i,r,f,a]=s,l=(L,b)=>Lo(Q0((t-L)/(b-L),0,1)),[h,u,d,x]=n<0?Ka.down:Ka.up,M=e*l(d[0],d[1]),A=[[h,0,.07],[u,.6,.17]].map(([[L,b],y,S])=>{let P=Q0((t-L)/(b-L),0,1),U=Lo(Q0(P/.36,0,1)),K=Lo(Q0((P-.6)/.4,0,1)),z=y*l(L-.22,L)*(1-U),B=Math.max(o.high,n)+S;return{z:e*Lo(Q0((P-x[0])/(x[1]-x[0]),0,1))+.17*(1-Math.cos(z)),y:r+.17*Math.sin(z)+B*U*(1-K)+n*K,pitch:z+(y+.12)*U*(1-K)-.1*Math.sin(Math.PI*K)}}),I=.985*(f+a),D=A.reduce((L,b)=>{let y=b.y+Math.sqrt(Math.max(0,I**2-(b.z-M)**2)),S=Math.max(0,.05-Math.abs(L-y))/.05;return Math.min(L,y)-.0125*S*S},i+n*l(.2,.9));return{hips:M,height:D,legs:A.map(L=>gn(L.y-D,L.z-M,f,a,L.pitch))}}function wn(t,e=.62){let n=(t%1+1)%1;if(n<e)return[1-2*n/e,0];let o=(n-e)/(1-e);return[-1+2*Lo(o),Math.sin(Math.PI*o)]}function ke(t){let e=t<.22?Math.sin(Math.PI/2*(t/.22)):t<.3?1-(t-.22)/.08:t>.86?Math.sin(Math.PI*((t-.86)/.14))*.6:0,n=Q0((t-.22)/.64,0,1);return{crouch:e,flight:Lo(n),height:Math.sin(Math.PI*n),tuck:Math.sin(Math.PI*Q0((t-.25)/.45,0,1)),push:Math.sin(Math.PI*Q0((t-.18)/.3,0,1)),land:Math.sin(Math.PI*Q0((t-.6)/.35,0,1))}}var Jo=1024,Mn=11,Xa=16,ze=(t,e)=>(t[0]-e[0])**2+(t[1]-e[1])**2+(t[2]-e[2])**2,gc=`${ct}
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
`,ts=`
uniform vec4 uPlace;
uniform vec4 uTurn;
`,os=`${ts}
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
`,es=`${ts}
void writeMisty(vec3 color, float alpha, vec3 world) {
  writeColor(mix(uFog.rgb, color, exp(-uFog.w * length(uCamera.xyz - world))), alpha);
  outColor.rgb = mix(outColor.rgb, uFog.rgb / (1.0 + max(max(uFog.r, uFog.g), uFog.b)),
    min(0.8, uTurn.w * (0.4 + 2.5 * exp(-6.0 * max(world.y - uPlace.y, 0.0)))));
}
`,Qa=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aPlace;
layout(location = 4) in vec4 aFace;
layout(location = 5) in vec4 aOpen;
layout(location = 6) in vec4 aKind;
${os}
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
`,ns=`
uniform sampler2D uSprays;

float cut(float a, vec2 uv) {
  float level = max(0.0, log2(length(fwidth(uv)) * ${(Jo/Math.SQRT2).toFixed(1)}));

  return clamp((a * (1.0 + 0.04 * level) - 0.5) / max(fwidth(a), 0.12) + 0.5, 0.0, 1.0);
}
`,wc=`
in vec2 vUv;
${ns}
void main() {
  if (cut(texture(uSprays, vUv).a, vUv) < 0.5) {
    discard;
  }
}
`,Mc=`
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
${ns}${es}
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
`,yc=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec4 aBark;
${os}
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
`,bc=`
in vec3 vWorld;
in vec3 vNormal;
in vec4 vBark;
uniform vec3 uBark;
uniform vec3 uRim;
${es}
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
`,bn={middle:.34,up:.535,down:.05,wide:.44,hollow:.02,masses:100,mass:.09,clumps:5,clump:.042,sprays:18,spray:.05,core:1500,dense:6.2,step:.028,twig:92e-5,taper:1.95,kinds:0},yn={middle:.17,up:.63,down:.11,wide:.64,hollow:0,masses:44,mass:.16,clumps:5,clump:.085,sprays:12,spray:.115,core:420,dense:4.5,step:.05,twig:.0028,taper:2.5,kinds:4};function Za(t,e,n){let o=[];for(let s=0;s<t;s++){let i=-1;for(let r=0;r<e;r++){let f=n(s),a=o.reduce((l,h,u)=>u<s?Math.min(l,ze(f.at,h.at)):l,9);a>i&&(i=a,o[s]=f)}}return o}function*Ec(t,e){let{middle:n,up:o,down:s,wide:i,clump:r,step:f}=t,a=Mo(e),l=()=>{let z=a()*2-1,B=a()*2*Math.PI,w=Math.sqrt(1-z*z);return[Math.cos(B)*w,z,Math.sin(B)*w]},h=(...z)=>I0(z.reduce((B,[w,C])=>r0(B,s0(w,C)),[0,0,0])),u=[0,1,0],d=([z,B,w])=>{let C=B>0?2.25:5;return(1+.13*(1-B*B)*M0(z*1.7+e,B*1.7,w*1.7))*((Math.hypot(z,w)/i)**C+(Math.abs(B)/(B>0?o:s))**C)**(-1/C)},x=Za(t.masses,20,z=>{let B=z?l():u,w=t.mass*(.75+.5*a()),[C,F,_]=s0(B,d(B)*(z%4?1:.5));return{at:[C,n+F+(F<0?t.hollow*(1-(C*C+_*_)/i**2):0),_],out:B,size:w}}),M=Za(t.masses*t.clumps,6,z=>{let{at:B,out:w,size:C}=x[z%x.length],F=h([l(),1],[w,.7],[u,.35]);return{at:r0(B,s0([F[0],F[1]*.8,F[2]],C)),out:F,size:r*(.75+.5*a())}}).filter(({at:z})=>z[1]>r*.35),A=Array.from({length:12},(z,B)=>{let w=1-(2*B+1)/12,C=Math.sqrt(1-w*w);return[Math.cos(B*2.39996)*C,w,Math.sin(B*2.39996)*C]}),I=A.reduce((z,[,B])=>z+.62+.38*B,0),D=new Float64Array(x.length*4),L=([z,B,w])=>{let C=0,[F,_,O]=[0,.001,0];x.forEach(({at:k,size:V},N)=>{let[m0,e0,i0]=[k[0]-z,k[1]-B,k[2]-w];D[N*4]=m0,D[N*4+1]=e0,D[N*4+2]=i0,D[N*4+3]=m0*m0+e0*e0+i0*i0-(V*1.15)**2});for(let k=0;k<12;k++){let[V,N,m0]=A[k],e0=0;for(let l0=0;l0<D.length;l0+=4){let v0=D[l0]*V+D[l0+1]*N+D[l0+2]*m0,D0=v0*v0-D[l0+3];if(D0>0){let P0=Math.sqrt(D0);e0+=Math.max(0,v0+P0)-Math.max(0,v0-P0)}}let i0=Math.exp(-t.dense*e0)*(.62+.38*N);C+=i0,F+=V*i0,_+=N*i0,O+=m0*i0}return{seen:C/I,way:I0([F,_,O])}},b=[],y=(z,B,w,C,F,_,O,k)=>{let V=I0(st(w,Math.abs(w[1])<.95?u:[1,0,0]));b.push([...z,t.spray*B,...w,Math.atan2(at(C,V),at(C,st(V,w))),...F,Math.max(.03,_),t.kinds+a.int(4),O,k,a()])};yield;for(let{at:z,out:B,size:w}of M){for(let C=0;C<t.sprays;C++){let F=h([l(),1],[B,.45],[u,.4]),_=a(),[O,k,V]=r0(s0(F,2),s0(z,40)),N=w*(.2+.85*Math.sqrt(_))*(1+.2*M0(O,k,V)),m0=r0(z,s0([F[0],F[1]*.7,F[2]],N)),{seen:e0,way:i0}=L(m0),l0=e0*(.55+.45*Math.min(1,Math.max(0,.6+.7*F[1])))*(.5+.5*_);y(m0,.75+.5*a(),h([F,.15+.85*_**2],[l(),1]),h([F,.7],[u,.45],[l(),.5]),h([i0,.7],[F,.8]),l0,1.25+.2*a(),a()**2)}yield}let S=[],P=(z,B)=>S.push({at:z,parent:B,load:0})-1;if(t===bn){for(let z=0;z<13;z++)P([.004*Math.sin(z*.8+e),z*.0165-.02,.004*Math.cos(z*.7+e)],z-1);for(let z=0;z<6;z++)for(let B=1,w=12-z%3;B<=8;B++){let C=z?1.05+.4*(z*.37%1)-.115*B:1.45,F=[Math.cos(z*2.4+e)*Math.cos(C),Math.sin(C),Math.sin(z*2.4+e)*Math.cos(C)];w=P(r0(S[w].at,s0(h([F,1],[l(),.25]),f)),w)}}else for(let z=0;z<7;z++){let[B,w]=[Math.cos(z*2.4+e),Math.sin(z*2.4+e)];P([B*.12,.06,w*.12],P([B*.05,-.05,w*.05],-1))}let U=M.flatMap(({at:z,size:B})=>[0,.9].map(w=>({at:r0(z,s0(l(),w*B)),node:0,d:9})));for(let z=0,B=0;z<80&&U.length;z++){let w=new Map;U.forEach(C=>{for(let F=B;F<S.length;F++){let _=ze(C.at,S[F].at);_<C.d&&(C.d=_,C.node=F)}w.set(C.node,r0(w.get(C.node)||[0,0,0],I0(r0(C.at,s0(S[C.node].at,-1)))))}),B=S.length,w.forEach((C,F)=>P(r0(S[F].at,s0(h([I0(C),1],[l(),.35]),f)),F)),U=U.filter(C=>C.d>(f*1.4)**2||P(C.at,C.node)<0),yield}for(let z=S.length-1;z>=0;z--){let{load:B,parent:w}=S[z],C=S[w];S[z].r=Math.max(t.twig,B**(1/t.taper)),C&&(C.load+=S[z].r**t.taper,C.next=C.next&&C.next.r>=S[z].r?C.next:S[z])}let K=S.filter(({at:z,r:B})=>B<t.twig*6&&z[1]>r*2);for(let z=0;z<t.core;z++){let{at:B}=K[a.int(K.length)],w=z%2,C=r0(B,[0,-n,0]),F=h([I0(C),.3],[l(),1]),_=w?r0([0,n,0],s0(C,.55+.35*a())):r0(B,s0(F,t.spray*.5)),{seen:O,way:k}=L(_);y(_,w?1.8:1.2,F,h([I0(C),.8],[l(),1]),k,O*(w?.6:.8),1.15,0),z%32===0&&(yield)}for(let z=b.length-1;z>0;z--){let B=a.int(z+1);[b[z],b[B]]=[b[B],b[z]]}return{sprays:new Float32Array(b.flat()),wood:yield*Ac(S,L)}}function*Ac(t,e){let n=[],o=[],s=[],i=new Map;for(let a of t){let l=t[a.parent];if(l&&l.next===a)continue;let h=l?[{at:l.at,r:a.r}]:[],u=a.r>.016?26:a.r>.005?8:a.r>.0025?5:3,d=Math.max(4,Math.round(a.r*805)),x=0,M=null;for(let A=a,I=0;A;A=A.next)I=Math.max(A.r,I*(l||A.at[1]>.18?.86:.99)),h.push({at:A.at,r:I});h.forEach(({at:A,r:I},D)=>{let L=h[Math.max(0,D-1)].at,b=h[Math.min(h.length-1,D+1)].at,y=r0(s0(A,.5),s0(r0(L,b),.25)),S=I0(r0(b,s0(L,-1)));M=M||(Math.abs(S[1])<.9?[0,1,0]:[1,0,0]),M=I0(r0(M,s0(S,-at(M,S))));let P=st(S,M),U=l?0:Math.exp(-Math.max(0,y[1])/.042),K=l?0:Math.exp(-(((y[1]-.18)/.05)**2)),z=l?Math.min(l.r,I*(1+.7*Math.exp(-Math.sqrt(ze(y,l.at))/(.9*l.r)))):I,{seen:B}=e(y),w=Math.round(Math.log(I)/Math.log(1.5));x+=Math.sqrt(ze(A,L)),i.has(w)||i.set(w,[]);for(let C=0;C<=u;C++){let F=C/u*2*Math.PI,_=r0(s0(M,Math.cos(F)),s0(P,Math.sin(F))),O=U*(.85+(.35*Math.cos(3*F+1)+.3*Math.cos(5*F+2))*U);if(n.push(...r0(y,s0(_,z*(1+O+.2*K+.12*M0(_[0]*1.6,y[1]*14,_[2]*1.6+a.r*900))))),o.push(...I0(r0(_,[0,U*.6,0]))),s.push(C/u*d,x,d,B*(1-.6*U)),D&&C){let k=n.length/3-1,V=k-u-1;i.get(w).push(V-1,V,k-1,V,k,k-1)}}}),yield}let r=[...i].sort((a,l)=>l[0]-a[0]),f=0;return{positions:new Float32Array(n),normals:new Float32Array(o),extra:new Float32Array(s),indices:new Uint32Array(r.flatMap(([,a])=>a)),upTo:r.map(([a,l])=>[1.5**a,f+=l.length])}}var Fc={positions:new Float32Array([-1,0,0,1,0,0,-1,.5,1,1,.5,1,-1,1,0,1,1,0]),normals:new Float32Array(18),indices:new Uint16Array([0,1,3,0,3,2,2,3,5,2,5,4]),extra:null};function*as(){let t=[];for(let e of[bn,yn])for(let n=0;n<2;n++)t.push({shape:e,...yield*Ec(e,e.kinds*2+3+n)});return t}function ss(t,{trees:e,bushes:n},o){let{gl:s}=t,i=(u,d,x,M,A,I,D=0)=>({model:o.filter(L=>L.shape===u)[d%2],place:x,turn:[Math.cos(M)*A,Math.sin(M)*A,I,D],bushy:u===yn}),r=[...e.map(([u,d,x,M,A,I,D],L)=>i(bn,L,[u,d,x,M],I,.93+.1*(L*.37%1),A,D)),...n.map(([u,d,x,M,A],I)=>i(yn,I,[u,d,x,M*1.3],I*2.4,.85+.35*(I*.41%1),0,A))],f={},a=new Float32Array(3),l=null;function h(){s.activeTexture(s.TEXTURE0+Mn);let u=ht(s,{width:Jo,height:Jo,internalFormat:s.RGBA8,format:s.RGBA,type:s.UNSIGNED_BYTE,filter:s.LINEAR_MIPMAP_LINEAR}),d=Jt(s,u),{program:x}=Ut(s,Ft(s,no,gc));s.bindFramebuffer(s.FRAMEBUFFER,d),s.viewport(0,0,Jo,Jo),[s.DEPTH_TEST,s.CULL_FACE,s.BLEND].forEach(A=>s.disable(A)),s.useProgram(x),s.bindVertexArray(null),s.drawArrays(s.TRIANGLES,0,3),s.bindFramebuffer(s.FRAMEBUFFER,null),s.deleteFramebuffer(d),s.deleteProgram(x),s.generateMipmap(s.TEXTURE_2D);let M=s.getExtension("EXT_texture_filter_anisotropic");return M&&s.texParameterf(s.TEXTURE_2D,M.TEXTURE_MAX_ANISOTROPY_EXT,4),u}return{rim:a,shelter:(u,d)=>r.reduce((x,{place:M,bushy:A})=>{let I=((u-M[0])**2+(d-M[2])**2)/M[3]**2;return x*(1-(A?.75*Math.exp(-I/.55):.5*Math.exp(-I/.16)+.42*Math.exp(-I/.012)))},1),dress(u){Object.entries({leaf:"#778d4e",young:"#b4c262",shrub:"#64893f",shoot:"#a3bf5c",bark:"#857b6e"}).forEach(([d,x])=>{f[d]=Bt(x,[]).map((M,A)=>M*(u?[.36,.52,.62][A]:1))})},gpu(){let u={uSprays:Mn};l={atlas:h(),leaf:t.program({vertex:Qa,fragment:Mc,samplers:u}).color,shade:t.program({vertex:`#define SHADOW
${Qa}`,fragment:wc,samplers:u}).color,bark:t.program({vertex:yc,fragment:bc,shadow:!0})},o.forEach(d=>{d.limbs=nt(s,d.wood),d.leaves=nt(s,Fc,{buffer:Mt(s,s.ARRAY_BUFFER,d.sprays),stride:Xa*4,attributes:[3,4,5,6].map((x,M)=>({location:x,size:4,offset:M*16}))})})},draw(u){let d=u==="shadow",x=u==="reflection",{eye:M,projection:A}=t.camera,I=({program:b,uniforms:y})=>(s.useProgram(b),s.uniform3fv(y.uBark||null,f.bark),s.uniform3fv(y.uRim||null,a),y),D=b=>t.renderHeight*.5*A[5]*b[3]/Math.max(.1,Math.hypot(M[0]-b[0],M[1]-b[1],M[2]-b[2])),L=I(d?l.bark.shadow:l.bark.color);r.forEach(({model:b,place:y,turn:S})=>{let P=(u==="color"?.25:1)/D(y),U=0;for(let[K,z]of b.wood.upTo)U=K>=P||!U?z:U;s.uniform4fv(L.uPlace,y),s.uniform4fv(L.uTurn,S),rt(s,b.limbs,0,U)}),L=I(d?l.shade:l.leaf),s.activeTexture(s.TEXTURE0+Mn),s.bindTexture(s.TEXTURE_2D,l.atlas),s.uniform1f(L.uHard||null,x?1:0),s.disable(s.CULL_FACE),u==="color"&&s.enable(s.SAMPLE_ALPHA_TO_COVERAGE),r.forEach(({model:b,place:y,turn:S,bushy:P})=>{let U=b.sprays.length/Xa,K=d?.65:Math.min(1.1,Math.max(.33,D(y)/400))*(x?.4:1);s.uniform4fv(L.uPlace,y),s.uniform4fv(L.uTurn,S),s.uniform3fv(L.uLeaf||null,P?f.shrub:f.leaf),s.uniform3fv(L.uYoung||null,P?f.shoot:f.young),s.uniform2f(L.uWide,1/Math.sqrt(Math.min(1,.93*K)),1/(U*K)),rt(s,b.leaves,Math.ceil(U*Math.min(1,K)))}),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.enable(s.CULL_FACE)}}}var Rt=1024,rs=.62,En=12,is=15e3,Te=81,kc=9,cs=8,ls=`
float next(inout uint seed) {
  seed = seed * 747796405u + 2891336453u;

  uint word = ((seed >> ((seed >> 28u) + 4u)) ^ seed) * 277803737u;

  return float((word >> 22u) ^ word) / 4294967296.0;
}

vec2 heading(float a) {
  return vec2(sin(a), cos(a));
}
`,zc=`${ct}
out vec3 vAt;
flat out vec4 vKind;
flat out vec2 vWay;
${ls}
void main() {
  int id = gl_InstanceID / 4;
  uint seed = uint(id) * 7919u + 17u;
  float level = float(id) / ${is}.0;
  float side = float(gl_VertexID % 2) * 2.0 - 1.0;
  float t = float(gl_VertexID / 2) / 5.0;
  // Its tuft (one of a jittered grid), or, for one in four, no tuft at all.
  uint tuft = uint(next(seed) * ${Te}.0);
  uint grown = tuft * 104729u + 5u;
  vec2 heart = (vec2(float(tuft % ${Math.sqrt(Te)}u), float(tuft / ${Math.sqrt(Te)}u)) + vec2(next(grown), next(grown))) / ${Math.sqrt(Te)}.0;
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
`,Tc=`${ct}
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
`,fs=`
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
`,hs=`${fs}
uniform sampler2D uTurf;

struct Turf {
  vec3 albedo;
  float light;
  vec3 n;
};

Turf turf(vec2 p, vec3 s) {
  vec2 q = vec2(0.8 * p.x - 0.6 * p.y, 0.6 * p.x + 0.8 * p.y);
  vec4 a = texture(uTurf, p / ${rs.toFixed(3)});
  vec4 b = texture(uTurf, q / ${(rs*1.27).toFixed(3)} + 0.37);
  float which = smoothstep(-0.12, 0.12, noise(p * 6.5 + 2.0) - 0.5 + 0.35 * (b.a - a.a));
  vec2 tilt = mix(a.rg * 2.0 - 1.0, mat2(0.8, -0.6, 0.6, 0.8) * (b.rg * 2.0 - 1.0), which);
  float light = mix(a.a, b.a, which) / 0.75;

  return Turf(blade(light, mix(a.b, b.b, which), s), light, normalize(vec3(tilt.x, 0.85, tilt.y)));
}
`,Cc=t=>`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aTuft;
layout(location = 4) in vec4 aKind;
uniform float uWind;
uniform float uWide;
out vec3 vColor;
out float vAcross;
${ia}${t}${fs}${ls}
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
`,Ic=`
in vec3 vColor;
in float vAcross;

void main() {
  writeColor(vColor * (1.0 + 0.14 * (smoothstep(0.35, 0.0, abs(vAcross)) - 0.4) * (1.0 - smoothstep(0.3, 1.0, fwidth(vAcross)))), 1.0);
}
`;function Dc(){let t=[],e=[];for(let n=0;n<kc;n++){let o=n*5;t.push(-1,0,n,1,0,n,-1,.5,n,1,.5,n,0,1,n),e.push(o,o+1,o+2,o+2,o+1,o+3,o+2,o+3,o+4)}return{positions:new Float32Array(t),normals:new Float32Array(t.length),indices:new Uint16Array(e),extra:null}}function us(t,{land:e,tufts:n}){let{gl:o}=t,s={},i=null;function r(){o.activeTexture(o.TEXTURE0+En);let a=ht(o,{width:Rt,height:Rt,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,filter:o.LINEAR_MIPMAP_LINEAR,wrap:o.REPEAT}),[l,h]=[o.createFramebuffer(),o.createFramebuffer()],u=o.createRenderbuffer(),{program:d}=Ut(o,Ft(o,zc,Tc));o.bindRenderbuffer(o.RENDERBUFFER,u),o.renderbufferStorageMultisample(o.RENDERBUFFER,Math.min(4,o.getParameter(o.MAX_SAMPLES)),o.RGBA8,Rt,Rt),o.bindFramebuffer(o.FRAMEBUFFER,h),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,a,0),o.bindFramebuffer(o.FRAMEBUFFER,l),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,u),o.viewport(0,0,Rt,Rt),[o.DEPTH_TEST,o.CULL_FACE,o.BLEND].forEach(M=>o.disable(M)),o.clearColor(.5,.5,.9,.07),o.clear(o.COLOR_BUFFER_BIT),o.useProgram(d),o.bindVertexArray(null),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,12,is*4),o.bindFramebuffer(o.READ_FRAMEBUFFER,l),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,h),o.blitFramebuffer(0,0,Rt,Rt,0,0,Rt,Rt,o.COLOR_BUFFER_BIT,o.NEAREST),o.bindFramebuffer(o.FRAMEBUFFER,null),o.deleteFramebuffer(l),o.deleteFramebuffer(h),o.deleteRenderbuffer(u),o.deleteProgram(d),o.generateMipmap(o.TEXTURE_2D);let x=o.getExtension("EXT_texture_filter_anisotropic");return x&&o.texParameterf(o.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,4),a}let f=a=>{o.uniform3fv(a.uLeaf,s.leaf),o.uniform3fv(a.uYoung,s.young),o.uniform3fv(a.uStraw,s.straw)};return{samplers:{uTurf:En},dress(a){Object.entries({leaf:"#7d8f35",young:"#afbd52",straw:"#c8b47c"}).forEach(([l,h])=>{s[l]=Bt(h,[]).map((u,d)=>u*(a?[.36,.52,.62][d]:1))})},gpu(){let a=Dc();i={tile:r(),program:t.program({vertex:Cc(e),fragment:Ic,samplers:{uGround:8}}).color,tufts:n.map(l=>({count:l.length/cs,mesh:nt(o,a,{buffer:Mt(o,o.ARRAY_BUFFER,l),stride:cs*4,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16}]})}))}},bind(a){o.activeTexture(o.TEXTURE0+En),o.bindTexture(o.TEXTURE_2D,i.tile),f(a)},draw(a){let{program:l,uniforms:h}=i.program,u=Math.min(1,Math.max(.3,t.renderHeight/700));o.useProgram(l),f(h),o.uniform1f(h.uWind,t.still?0:.5),o.uniform1f(h.uWide,1/Math.sqrt(u)),o.disable(o.CULL_FACE),i.tufts.slice(0,a==="reflection"?1:2).forEach(({mesh:d,count:x})=>rt(o,d,Math.ceil(x*u))),o.enable(o.CULL_FACE)}}}function Lc(t){let e=new Uint16Array(16384).fill(32768),n=new Uint16Array(16384).fill(32768),o=5,s=4294967295,i=(t[1]<<24|t[2]<<16|t[3]<<8|t[4])>>>0;function r(a){let l=e[a]+n[a]>>>5||1,h=(s>>>12)*l,u=0;for(i<h?(s=h,e[a]+=65535-e[a]>>4,n[a]+=65535-n[a]>>7):(i-=h,s-=h,e[a]-=e[a]>>4,n[a]-=n[a]>>7,u=1);s<16777216;)s=s<<8>>>0,i=(i<<8|t[o++])>>>0;return u}function f(a){let l=0;for(let h=0;h<a;h++){s>>>=1;let u=i>=s?1:0;for(i-=u*s,l=l*2+u;s<16777216;)s=s<<8>>>0,i=(i<<8|t[o++])>>>0}return l}return{bit:r,raw:f,...Bc(r,f)}}function Bc(t,e){let n=(i,r,f=0)=>{let a=1;for(let l=r-1;l>=0;l--)a=a*2+t(i+a,f>>l&1);return a-(1<<r)};return{tree:n,number:(i,r=0)=>{let f=Math.abs(r),a=n(i,4,32-Math.clz32(f));if(a===0)return 0;let l=t(i+16,r<0?1:0),h=1;return a>1&&(h=2+t(i+16+a,f>>a-2&1),a>2&&(h=h*2**(a-2)+e(a-2,f&2**(a-2)-1))),l?-h:h},step:(i=0)=>{let r=new Float32Array([i]),f=new Uint32Array(r.buffer);return f[0]=e(32,f[0]),r[0]}}}var Sc=0,Rc=1,Pc=2,qc=3;var ms=0,Fn=ms+400*8,ps=Fn+32,vs=ps+4,xs=vs+2*258,ds=xs+2;function _c(t,e,n,o,s){let i=new(n>65535?Uint32Array:Uint16Array)(o*3),r=new Int32Array(n*3),f=new Uint8Array(n),[a,l,h,u]=[0,1,2,3].map(()=>new Int32Array(s)),d=new Int32Array(n).fill(-1),x=0,M=0,A=0,I=0,D=(y,S,P,U)=>(a[M]=y,h[M]=S,l[M]=P,u[M]=U,d[y]=M,M++),L=(y,S,P)=>{i[A*3]=y,i[A*3+1]=S,i[A*3+2]=P,f[y]+=1,f[S]+=1,f[P]+=1,A+=1},b=(y,S,P)=>(r[x*3]=y,r[x*3+1]=S,r[x*3+2]=P,x++);for(let y=0;A<o;){let S=e&&e.begin(x),P=[];for(let B=0;B<3;B++){let w=B?P[B-1]:Math.max(0,x-1);P.push(t.bit(ps+B,e&&(S[B]===-1?1:0))?b(B?P[0]:w,w,B?P[0]:w):x-1-t.number(Fn,e&&x-1-S[B]))}let[U,K,z]=P;for(L(U,K,z),D(U,M+2,M+1,z),D(K,M-1,M+1,U),D(z,M-1,M-2,K);y<M;y++)for(;a[y]>=0;){let B=l[y],w=h[y],[C,F]=[a[y],a[B]],_=B>y?a[l[B]]:-1,O=w>y?a[w]:-1,k=t.tree(ms+8*(I+5*(Math.min(9,f[C])+10*Math.min(7,f[F]))),3,e&&e.step(C,F,_,O,x));if(I=k,k===Sc)break;if(k===Rc){let V=b(C,F,u[y]);L(F,C,V),l[y]=h[B]=D(V,y,B,C),u[y]=F}else if(k===Pc){let V=l[B];L(F,C,a[V]),a[B]=-1,l[y]=V,h[V]=y,u[y]=F,V===w&&(a[y]=a[V]=-1)}else if(k===qc)L(F,C,a[w]),a[y]=-1,l[w]=B,h[B]=w,u[w]=C;else{let V=x-1-t.number(Fn,e&&x-1-e.old),N=d[V];if(L(F,C,V),N>=0&&a[N]===V){let m0=D(V,h[N],B,C);l[h[m0]]=m0,h[B]=m0,l[y]=N,h[N]=y}else l[y]=h[B]=D(V,y,B,C);u[y]=F}}}return{indices:i,from:r,count:M}}function Uc(t,e){let n=new Float64Array(t.length);for(let o=0;o<e.length;o+=3){let s=e[o]*3,i=e[o+1]*3,r=e[o+2]*3,f=t[i]-t[s],a=t[i+1]-t[s+1],l=t[i+2]-t[s+2],h=t[r]-t[s],u=t[r+1]-t[s+1],d=t[r+2]-t[s+2],x=a*d-l*u,M=l*h-f*d,A=f*u-a*h;n[s]+=x,n[s+1]+=M,n[s+2]+=A,n[i]+=x,n[i+1]+=M,n[i+2]+=A,n[r]+=x,n[r+1]+=M,n[r+2]+=A}return n}var An=255;var Oc=1,Nc=2;function*Hc(t,e=null){let n=t.raw(20,e&&e.vertices),o=t.raw(20,e&&e.triangles),s=t.raw(21,e&&e.nodes),{indices:i,from:r,count:f}=_c(t,e,n,o,s),a={indices:i},l=0;e&&e.wound(f),yield;let h=[],u=(I,D,L,b)=>{let y=t.step(e&&e.steps[I][L]),S=t.raw(1,e&&(e.roots.includes(I+L)?1:0)),P=t.raw(2,e&&e.way(I,L,r,y,h)),U=P===Nc?h[L]:null,K=new Int32Array(n),z=ds+512*l,B=0;for(let w=0;w<n;w++){let C=r[w*3],F=r[w*3+1],_=r[w*3+2],O=P===Oc?K[C]+K[F]>>1:K[C]+K[F]-K[_]+(U?U[w]-U[C]-U[F]+U[_]:0),k=t.number(z+32*Math.min(15,B),e&&Math.round(e.value(I,w*D+L)/y)-O);K[w]=O+k,B=B+32-Math.clz32(Math.abs(k))+1>>1}for(let w=0;w<n;w++){let C=K[w]*y;b[w*D+L]=S?C*Math.abs(C):C}return l+=1,K};function*d(I,D,L=[]){let b=new Float32Array(n*D);for(let y=0;y<D;y++)L[y]=u(I,D,y,b),yield;return b}a.positions=yield*d("positions",3,h);let x=Uc(a.positions,i),M=ds+512*l;a.normals=new Float32Array(n*3),l+=2;let A=0;for(let I=0;I<n;I++){let[D,L,b]=[x[I*3],x[I*3+1],x[I*3+2]],y=Math.sqrt(D*D+L*L+b*b);y>0?(D/=y,L/=y,b/=y):L=1;let S=b>=0?1:-1,P=-1/(S+b),U=D*L*P,K=[1+S*D*D*P,S*U,-S*D],z=[U,S+L*L*P,-L],B=e&&e.lean(I,[D,L,b],K,z,An),w=t.bit(xs,e&&(B[2]<0?1:0))?-1:1,C=t.number(M+32*Math.min(15,A),e&&B[0]),F=t.number(M+32*(16+Math.min(15,A)),e&&B[1]),[_,O]=[C/An,F/An],k=w*Math.sqrt(Math.max(0,1-_*_-O*O));A=A+32-Math.clz32(Math.abs(C)+Math.abs(F))>>1,a.normals[I*3]=_*K[0]+O*z[0]+k*D,a.normals[I*3+1]=_*K[1]+O*z[1]+k*L,a.normals[I*3+2]=_*K[2]+O*z[2]+k*b}yield,a.extra=new Float32Array(n*4);for(let I=0;I<2;I++)for(let D=0;D<n;D++){let L=[0,1].map(S=>a.extra[r[D*3+S]*4+I]),b=e&&e.value("extra",D*4+I),y=vs+I*258;a.extra[D*4+I]=t.bit(y,e&&(b===L[0]?0:1))===0?L[0]:L[1]!==L[0]&&t.bit(y+1,e&&(b===L[1]?0:1))===0?L[1]:t.tree(y+2,8,b||0)}u("extra",4,2,a.extra),u("extra",4,3,a.extra),yield;for(let[I,D]of[["skin",4],["flow",3],["open",1],["dense",1]])a[I]=t.raw(1,e&&(e.steps[I]?1:0))?yield*d(I,D):null;return a}var Gc=8;function*gs(t){let e=Lc(t.subarray(Gc)),n=[];for(let o=e.raw(4);o>0;o--)n.push(yield*Hc(e));return n}var Wc=import.meta.url.replace(/gl\/(?:chunks\/)?[^/]*$/,"");async function ws(t){let e=await fetch(new URL(t,Wc));if(!e.ok)throw new Error(`${t}: ${e.status}`);return new Uint8Array(await e.arrayBuffer())}function*jo(t){return en(yield*gs(t))}var Kc=()=>new Promise(t=>{let{port1:e,port2:n}=new MessageChannel;e.onmessage=()=>{e.close(),t()},n.postMessage(null)});async function Ms(t){let e=performance.now(),n=t.next();for(;!n.done;)performance.now()-e>6&&(await Kc(),e=performance.now()),n=t.next();return n.value}function Jc(t,e){let n=Mo(t),o=Array.from({length:6},()=>{let a=n()*1.6-.8,l=n()*2*Math.PI,h=Math.sqrt(1-a*a);return{way:[Math.cos(l)*h,a,Math.sin(l)*h],at:.7+.28*n()}}),s=a=>{let[l,h,u]=a,d=1+.2*M0(l*1.1+t,h*1.1,u*1.1)+.1*M0(l*2.7,h*2.7+t,u*2.7)+.035*M0(l*6.5,h*6.5,u*6.5+t);return o.forEach(({way:x,at:M})=>{let A=at(a,x);if(A>.1){let I=M/A,D=Math.max(0,.14-Math.abs(d-I))/.14;d=Math.min(d,I)-D*D*.035}}),s0(a,d)},i=wo(1,e,Math.round(e/1.5)),{positions:r,normals:f}=i;for(let a=0;a<r.length;a+=3){let l=I0([r[a],r[a+1],r[a+2]]),h=I0(st(l,Math.abs(l[1])<.9?[0,1,0]:[1,0,0])),u=st(l,h),d=(M,A)=>s(I0(l.map((I,D)=>I+M[D]*A))),x=M=>{let[A,I]=[d(M,.03),d(M,-.03)];return A.map((D,L)=>D-I[L])};r.set(s(l),a),f.set(I0(st(x(h),x(u))),a)}return i}function*jc({stones:t,cattails:e}){let n=[3,8,14,21,27,35],o=[];for(let[s,[i,r,f,a,l,h,u]]of t.entries())o.push([Jc(n[s%n.length],Math.max(12,Math.round(112*Math.sqrt(h)))),{at:[i,r,f],scale:[a,l,h],turn:[.25*Math.sin(u*3),u,.2*Math.cos(u*5)]},[0,0]]),yield;return e.forEach(([s,i,r,f,a,l])=>{let h=Math.sin(l)*a,u=Math.cos(l)*a,d=x=>[s+h*x*x,i+f*x,r+u*x*x];o.push([yt([d(0),d(.45),d(.8),d(1.12)],[.0034,.003,.0024,8e-4],6),{},[0,1]],[yt([d(.755),d(.765),d(.85),d(.94),d(.95)],[.004,.0082,.0088,.0082,.003],9),{},[0,2]]);for(let x=0;x<4;x++){let M=so(f*(.72+.13*((x*.37+a*40)%1)+.12*(x%2)),.0062,.3+.55*((x*.61+l)%1),-.3,0,8,2).sheet;o.push([M,{at:[s,i,r],turn:[0,l+1.7*x+.6,0]},[0,1]])}}),kt(o)}function Vc({flowers:t}){let e=so(.0098,.0021,.25,.1,0,3,1).sheet,n=so(.0085,.0052,.5,.6,0,3,2).sheet,o=wo(1,6,4),s=[];return t.forEach(([i,r,f,a,l],h)=>{let[u,d]=[Math.sin(h*2.1)*.012,Math.cos(h*2.1)*.012],x=[i+u,r+a,f+d],M=l?5:13;s.push([yt([[i,r,f],[i+u*.4,r+a*.6,f+d*.4],x],[.0013,.0011,9e-4],4),{},[0,1]]);for(let A=0;A<M;A++)s.push([l?n:e,{at:x,turn:[l?.75:1.32,A/M*2*Math.PI,0]},[0,l?4:3]]);s.push([o,{at:[x[0],x[1]+(l?.0015:6e-4),x[2]],scale:l?.0018:[.0034,.0019,.0034]},[0,4]])}),kt(s)}var $c=t=>`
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
`,Ce={*meshes(t){let e=yield*jc(t);return yield,[e,Vc(t)]},create:(t,[e,n],o)=>[Z0(t,e,{twoSided:!0,skin:$c(o)}),Z0(t,n,{twoSided:!0,reflected:!1})],dress(t,e){let n=o=>Bt(o,[]).map((s,i)=>s*(e?[.36,.52,.62][i]:1));t.material(0,{color:e?[.42,.52,.66]:[1,1,1],roughness:.88}),t.material(1,{color:n("#6f8038"),roughness:.55,translucency:.5}),t.material(2,{color:n("#49331f"),roughness:.95,sheen:.4,detail:[3,260,6e-4,0]}),t.material(3,{color:n("#f4f3ec"),roughness:.6,translucency:.5}),t.material(4,{color:n("#ffd400"),roughness:.4,translucency:.3})}};var kn=96e3,$o=[0,.855,.68],Yc=(t,e,n)=>[$o[0]+t,$o[1]+e,$o[2]+n],Ie={outer:.0125,inner:.0165,upper:.0062,lower:.0068,rows:[[-2e-4,1e-4,10],[3e-4,6e-4,10],[.0016,9e-4,10],[.0016,9e-4,11],[.0028,8e-4,11],[.0046,3e-4,11],[.0075,-.0055,11]]};var ys=[[1,0,[0,.59,0]],[2,1,[0,.64,.22],.1],[3,2,[0,.82,.515],.05],[4,3,Yc(0,-.05,-.045),.01],[5,1,[.085,.54,.2],.07],[6,5,[.08,.15,.235],.03],[7,1,[-.085,.54,.2],.07],[8,7,[-.08,.15,.235],.03],[9,1,[.08,.59,-.2],.08],[10,9,[.093,.415,-.135],.05],[13,10,[.085,.235,-.32],.03],[11,1,[-.08,.59,-.2],.08],[12,11,[-.093,.415,-.135],.05],[14,12,[-.085,.235,-.32],.03],[15,1,[0,.67,-.29],.04]];var Ct=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],bs=(t,e,n)=>[0,1,2].map(o=>t[o]**(1-n)*e[o]**n),Vo=t=>Bt(t,[]),Xc="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_",Qc=["BxrfecBEAvgfdDEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DSROonnBSROonnBLKHmmlBPNLfeeFxwvffeExwvffeEKIFggeDAyvgfeAvutddcBvutddcBzzxeeeBzzxeeeB","BxrfecBBxrfecBEAvgfdDEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DSROonnBSROonnBLKHmmlBPNLfeeFuts888Clkk555BGEBbaaGsrp998Eoooa99CzzxeeeBzzxeeeBzzxeeeB","rmiecaBBxrfecBBxrfecBEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DNLI666ISQMkkjEEDBddcEFEDggfCtts887Eqqp665DAyxaa9Dusr988Ctsr777EzzxeeeBzzxeeeBzzxeeeB","rmiecaBrmiecaBBxrfecBBxrfecBEAvgfdDEAvgfdDDAwdcbCywtbaaBxvt998Cyxv998CFEAcbaDJIEfedDFECccbBEDB888EDCB999BIHF888CEDB888Auts555DPNL777DHGEddcEHGEfeeDrrr888Donn888Bxwu999FGDAhgfDyxvddcByxvddcByxvddcBzzxeeeB","zvqigeGrmiecaBrmiecaBBxrfecBBxrfecBICvigdzHCvigdCyuqdbaBvtqa98AyvsdcbBHEAfedCGFCcbbDzywaaaCCBzaaaDFECbbbEFECbbbFDCBaaaCAzyaaaCuutaaaCCAxcbbDIGDffeEvvu888Cxxw999Czyw887FJFAigfDvspcbazvspcbazAxsfdbCAxsfdbC","zvqigeGzvqigeGrmiecaBrmiecaBExrkheCxsmhebBAvqgebyEztgecCBxrhfcDEzugecBJEzdcaEGCxedbDEAwddbEHDzgfeDJFBgfdDIFAdcbEDAwaa9FDCAbbaCEDBkkjDJGCihgBIFAfedDywuaa9CCyvaa9EFAxcbaFBxucbaEBxtgfcCAxsfdbCAxsfdbCAxsfdbC","zvqigeGzvqigeGzvqigeGsnifc9CExpmidBAunjgdAwrmhebBEyrgdbBDxqlheBLEwqnjBGCwljgDFAuedbEKFAljgDRLEnliDTNGigeCMHBfdbEGCydcbEHFAfecGMKFmljFMIEhgeCIEzljhCJFCdcbEHBugecEMExhfcEJCvgebDKGAfdcGPJDljhCPJDljhCHAtolhD","CysolhBCysolhBCysolhBysmheaxwqjjfbzBunkgcCwsmfc9Dwsndb8zDwogeaGIBtplgyNHArnkDLExnkgDOIApmjBQKCjheCQKDkigEPIBhfdENHzjheDKGzkifFQMFnljHMHBljhCOJDpnlCNHBmkhCMDuokgCQEvnjfCPGwifcFKFzecaDTMEmkhEIDwmjgBHAtolhD","HCwlkiCHCwlkiCHCwlkiCGzqokfyBumjfbBCumifbCysleb8Dwrlec9BCwofdaDKDusoiCRNFxuqDRMFqnkDVNEpnjDUMDqokDYPFpmjGUMDsolBUMDnliGWOFomjETNEqokFMGzmkhDNHzqnkCMFxkhdENBrlhcFUGtsngDTIvlieEEysdb9DSJBqnkEUMCsokBMExmjgE","CBAponyNJDpnkGNJDpnkGJBrtohCIyookezDvneb8Fwqjeb8Btpkca7Dxsma86EPHzuqkzSOGvtoGTOHyvrDVOGspmCYOEwsnCTKBxtnCULBuqlCWNDpmjEYQGurmDWPGwtoFSKAtqlCSJzuqlDRHytoiDTFstngBXItpkeDZKxkhcINDsifcESLDsokGWOEwsnDXPFurmE","CBAponyCBAponyOKDwvsELDuyriBJzoqlfzEwngd8EDvmieaCztnca7Evqlca7CTLCmjfIUPHzwqEXQIEAvBWPGBxtEWNExtoDULAvrmCVLBvrmEUKAtpkC-RHvrmIYRIBwrDRIzwsmATIyxsmDQDrxqiARFsnjeEVHtmidD_NvlhcE_LwqlfFXPGCxrGXOEsplGZQHCytE","xvrrpnxxvrrpnxLHBqolEMFwAvnBMCrtohCIzplhcCBulfc8EFxpeb8Exqjfc8ETLClhcEUOGzwrBTMFyuqCVOHyuoBWPGAxrHVMDCxsCTJztpkEWOFCysEXQHDzuGUNEDysBNGyzupDSKAAtlAOCopkdGNDshfbFWKzeb9F_PAfdaG_SDtpiF_UHJDwBZQHzvqEZSKAxsG","AxstqmBAxstqmBCztljgyMGzzvpDNFvwrkzKBqpkfCBtlieaCxqhhe9CzsijfaCPJzmicFTNFyvrGLEwsoiAQJByunAWPIJFzAUOFFBvAVMDzunCWQHGAuzTOGFCxFRLDGBvCZTMCytAXPFxrkCQDpnicELExmjgEVLAkheD_PDqmiE_VIEAuC_TJIDxDZSKLHACZSKAxsG","CzunlhFCzunlhFvrmmjfAMHArojEQJAyunCKBrnkeCAtkc97ICulgc8FGyomicBPIxlieGXRJCytEJDxwsmCQJCDysATOGJFzBUOGHDxBTMEGBuATNFIEyCUQJJFyGUPINJCCZUNNICA-PGztlCRFsplfELDuplgE_UIrojD_WJwsnFUNEwrmE_TJIDxDZSKLHACZSKLHAC","DAuomiCDAuomiCytnlieAIExnkfwSMDxupEQJykgbEDvnb86HHzojfaGMFulieHRKzmjfJVRKvsoGHButpkAPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHETQLOLFvZWPSPJAZSJDyrCOFtpkfDRFtojeD_WKFzrGYQGkgdvKzorlfAKzorlfAZSKLHACZSKLHAC","GEAyvrECzumkgzxrlmjeDytmnjfxTMCxtoGNEulhdGFyofd9GOIzkhdGSLCkieISOGAytFOKFxupEHButpkAPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHETQLOLFvZWOUNEJ_RFFAtyUKzrmgG_OytngD_UHsniBNCspkfyKzorlfAKzorlfAKzorlfAZSKLHAC","HFBuspDEztkifBAuolieCCxqokfqPJAurlFIBslieHEyrdb8DOJBkieJSQMzxsFPNIAyvCOKFxupEOKFxupEPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHE_UKSJAF_UKSJAF-QFFzsAVKzztmF_TEtoiFTKynjdwRHxtmgxRHxtmgxRHxtmgxKzorlfAKzorlfA","DzvspmDEysljfAAunnjfAKFyqniwNIBsqlDLGznkhENLEmkgHQPKwvsGSQMzxsFPNIAyvCPNIAyvCOKFxupEOKFxupESQKLIECRPKMJEDSQKLICzVTMSNHD-ULUOHD-ULUOHD-ULUOHD-RIFztCYNAxsnE_UIzunDXLxnjdxULDrleDULDrleDULDrleDULDrleDULDrleD","HBvurmABwpnkfBxtnpkfuNJDrnkENIAqojGRPKywsBRPLqpnIQPKwvsGQPKwvsGPNIAyvCPNIAyvCPNIAyvCOKFxupESQKLIECRPKMJEDSQKLICz-UMOKED-UMOKED-UMOKED-UMOKED_TIBxrB_THyupC-ULEAuE_QDqlfxYSJsngCYSJsngCYSJsngCYSJsngCYSJsngC","HBvurmAwrmhfeBPNLnkgANHznlhCUPGpnjFTRNvuqGRPLqpnIRPLqpnIQPKwvsGQPKwvsGPNIAyvCPNIAyvCPNIAyvCSQKLIECRPKMJEDYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFHZTJJDwv_UIMGyw_WNEAvEXSJplhF_WMCwpF_WMCwpF_WMCwpF_WMCwpF_WMCwpF","wrmhfeBwrmhfeBPNLnkgAHBstpjBPNGwupETRNvuqGTRNvuqGRPLqpnIRPLqpnIQPKwvsGPNIAyvCPNIAyvCPNIAyvCPNIAyvCYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFH-QFNGzs_SHNGyt-WOvutD_UKAxty_WLMHBD_WLMHBD_WLMHBD_WLMHBD_WLMHBD"],Zc=["tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeusomigewsomigew","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCCBAba9wJIGeeeuJIGeeeuJIGeeeuJIGeeeusomigewsomigewsomigewsomigew","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCCBAba9wCBAba9wVTQpppFVTQpppFsomigewsomigewsomigewsomigewsomigew","uutaaaDwvucbbCCBzbbaEEDChgfCEDBhhgDMKIjjiExwvca9AKJHa87zIHFjhgAYVRgecwsomigewsomigewsomigewsomigewsomigewsomigew","pppbbbDuut888GGFEdddCAAzdddDAzyggfAJIGjiiCDCB987FIHEba9ADByfeeBNMJdbaBpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbz","srr999FvutaaaFBAz888EEDCgggBJIGeeeEKJHjjjBIHFccbDIHF988CCAycbbDIGEfdcCpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbz","ttscccAAzyeeeCFECdddBONKeeeDFEDhhhAONLlllyOMKjjiCHGEfedCAzycccEwutihgAwutihgAwutihgApnkfdbzpnkfdbzeee655Eeee655E","qqqdddCBAzcccCHGFcccDMLJcccDNLJgggCLJHgggCKJHiiiDPOMlllDQOMgggBtsrfeeAtsrfeeAqpocbbzqpocbbzeee655Eeee655Eeee655E","rqqbbbDCBAcccDKJHgggCTRPeeeDNMKgggCKJHiihBEDCjjjEJIGjjjCPOLlllCGFDjiiFqpocbbzqpocbbzeee655Eeee655Eeee655Eeee655E","tssccczCCAfffCRQNiiiDVTQiiiETRPeeeEONKfffADCBhhhzJIGjjjCONKlllBIHFlllABAzbaaBeee655Eeee655Eeee655Eeee655Eeee655E","rrqccbCHGEffeCUSPpppEZWSoooDTROiiiDFFDdddCDCBcccDDCBgggAEECjjjDHGFhhhBGFDllkCxwv888Dxwv888Dxwv888DBAzlllzBAzlllz","zyxeeexSQOhhgGVTPxwvyVTQssrDRQNoonBFEDhhhFwwvdddAFEDgggyEDCfffCxwvdddCzzygggCCBAiiiGCBAiiiGBAzlllzBAzlllzBAzlllz","FECddcCTPLjigFWTPtsrGWUQvvuCQNKponDLJFponDHGEjjiBBAzggfACBAfffyyyxfffByxwdddEDCAiiixBAzlllzBAzlllzBAzlllzBAzlllz","FECfeeBPLHhgfFPKGrqoBWUQvvuCQNKponDLJFponDJGEjihAAzyhggzxwvdddByxweeeBwwveeeABAzcccCBBzeeeEBBzeeeEBBzeeeEAAyiiiJ","uts777EGCzjhgCLFCljhELFCljhENLJtrrAVTOponMVTOponMJHEiihxuutcccDyxweeeAssr888ArrqbbbAvvueeeyvvueeeyAAyiiiJAAyiiiJ","wtsaa9GKDzmjiyBwtigeyDAyihgGNLJtrrAWUQEDBDXUQxwuDVSMqpoFNKFcbbCxwvaa9EqqobbbDppoaaaBqppeeezxwveeeCAAyiiiJAAyiiiJ","GCyljiCTKEspmDXLDqnjDNGBtplCSQMzxvARQMqpoESQMnnlEYVOFEABWTMpooLMJCeeeDFBxbbbDywudddCuttcccDyyxdddEzzxdddIzzxdddI","HByoljCTKDzurAYLExrnFOFxvplBVQLwurBVTQrqpEVTOvusF-XQSQMB-XQSQNJVTPqqpFJIGddcACCAhhhvuttcccDyyxdddEzzxdddIzzxdddI","FAwuqoBUKEytqB_NGHzuDWJzDvpB_XQHCyE_ZTTROF-ZTNLIK_XRWTOD-XPUSLCWUNFFBzUSMyyvDMKHttrIDCAhhhxDCAhhhxzzxdddIzzxdddI","TROzusBVTQGCzD-VRMGDy-RILEyz_YTKFAC-ZVUSPzZZW-XTB_ZTUQMF-XOQOHyYVMFEzFZWOCByDQPJkkjHzzxcccFzzxcccFzzxcccFzzxcccF","TROzusBVTQGCzD_ZTRPNE-XTMJDBZWSECzB_YTFECzZWSJHFFYUQDAvD_VLLGzEZWLPNGAZWNLKFFXVOnnlKSRNoomFSRNoomFSRNoomFSRNoomF","TROzusB_YTVTQw_YTVTQw_YTIHFEXURtssHXVRjjjJVSNzxwEYQGJExy_TIJExC_VMWQJv_XMOLFAXVOponGNLJrqqwNLJrqqwNLJrqqwNLJrqqw","_YTNMKz_YTNMKz_YTNMKz--UHGEDWUQkjjDJHEhhhEMFxnlizYPEyupC_SHNHBG_TKWPHD_VMKIDDXVPAzxFNLJrqqwNLJrqqwNLJrqqwNLJrqqw","ZZYEDCDZZYEDCDZZYEDCD_ZTGFECWUQkjjDXNDyvqE_PDDxrDTLAFzsDXOFCxtFYRKKGCxWTMtsqETRNyxvHTRNyxvHTRNyxvHNLJrqqwNLJrqqw","ZZYEDCDZZYEDCDZZYEDCD_ZTGFEC_QCOGxD_QCOGxD_QDJDvBZPDICuz_RGJExz-UMMIDEWTMwwtFPOKBAyBPOKBAyBPOKBAyBPOKBAyBPOKBAyB","ZZYEDCDZZYEDCDZZYEDCDUKywsmCUKywsmC_QDqpoM_QDNHxA_RFHCxD_UJQKDyZTKLHCyWTLBAxGPOKBAyBPOKBAyBPOKBAyBPOKBAyBPOKBAyB","_WMFAxt_WMFAxtYMzOFvBYMzOFvBYMzOFvBYQHvsqG_QELEwz_SHEBvE_VJIEzAZWMROHD-XNzywE-XNzywE-XNzywEPOKBAyBPOKBAyBPOKBAyB","_YTpppI_WMFAxt_WMFAxtVKzCxrCVKzCxrC-PEvsoB_SFKDwA_UJAxtH_VLAxtHZWOQOJz_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFyPOKBAyB","_YTpppI_WMFAxt_WMFAxtXOFtroBTKAqolJ-PDpnkH_SGIDvF_VKQMFAZVMAyvGXVOzywD_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFy","_YTpppIYVStrpG_VQtqoEYOEpmkI-ODvroD-PEtqnD_TJMGAz_WMByvGZUNutrKQOMjiiDQOMjiiDQOMjiiD_YOKJFy_YOKJFy_YOKJFy_YOKJFy","XOHxuqE_RHzvqB-QGpljH_RGvsoF_PEwsoz-QFAxrC_RIEzuC_WLjihFSPLqqoAMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz_YOKJFy_YOKJFy","ZQFytnF_SIytoFXOFuqmC_SGBwrD_QGAvqy_RIAwsCZSIBxtzUQIihfDCAynnmCMLIfffzMLIfffzMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz","-THDztA-SIxsnFYPGxtpD_ULspmI-SICytCZRIusoFWRJutqCKIEjjiAIHFllkJIHFllkJIHFllkJMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz","_UIEAvA_TIFAwz_SIEAvC_VMyuqI_ULIEACXQJqnlCKHDrqoyIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJMLIfffzMLIfffzMLIfffz","_UKFBwA_SJFBxA_VLEBwB_XOJFAC_VOCywETLFolhwKHDrqoyIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJMLIfffz","_WKIEzA_VLEBxF_VLEBwB_XOJFAC_VOCywETLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJ","_WKIEzA_VLEBxF_VLEBxF_XOJFAC_VOCywETLFolhwTLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJ","_WKIEzA_VLEBxF_VLEBxF_VLEBxF_VOCywETLFolhwTLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJ"];function As(t){let e=t.length,n=t[0].length/7,o=t.flatMap(s=>Array.from({length:n},(i,r)=>Array.from({length:7},(f,a)=>{let l=Xc.indexOf(s[r*7+a])/63;return a<6?2.4*l**2.2:l})));return(s,i)=>{let r=Math.min(n-1.001,Math.max(0,s-.5)),f=Math.min(e-1.001,Math.max(0,i-.5)),a=Math.floor(r),l=Math.floor(f),h=u=>{let d=(x,M)=>o[(l+M)*n+a+x][u];return(d(0,0)*(a+1-r)+d(1,0)*(r-a))*(l+1-f)+(d(0,1)*(a+1-r)+d(1,1)*(r-a))*(f-l)};return[[h(0),h(1),h(2)],[h(3),h(4),h(5)],h(6)]}}var t1=As(Qc),o1=As(Zc),Le=.00115,Es=[Math.sin(.4),Math.cos(.4)],Be=[Math.cos(.36),Math.sin(.36)],e1=(t,e,n)=>t1((640+(n*Es[1]-t*Es[0]-.1566)/Le-150)/24,(262+(.775-e)/Le-240)/24),n1=(t,e,n)=>o1(t/Le/8,(248.5-(e*Be[0]-n*Be[1])/Le-112)/8),Se=[1.2,.95,.6],a1=[.31,.205,.14],De=[1.9,1.82,1.7];function s1(t,e,n,o,s,i){let r=s>=5&&s<=14,f=s===15,a=r?T(0,-.7,o[0]*i):0,l=bt((e-.43)/.3),h=.054-.01*T(.55,.9,l),u=.0016,d=.15,x=.04,M=2.4,A=.62,I=j(j([0,-1,-.15],[0,-.85,-.52],T(.05,.35,l)),[0,-.5,-.86],T(.6,.95,l));if(f)I=[0,-1,-.08],h=.064,d=.26,M=2.4;else if(r){let S=s<=8,P=T(S?.28:.26,.48,e);I=[0,-1,S?-.15-.25*P:-.1-.75*P],h=.018+.03*P,u=.0014+7e-4*P,d=.13+.03*P,x=0,M=3.2-.6*P,A=.3+.32*P;let U=T(-.2,-.75,o[2])*T(.1,.2,e);h+=.014*U,d+=.09*U}else{let S=T(-.3,-.8,o[1]);if(I=j(I,[.1*i,-.6,-.7],S),x+=.35*S,h+=.012*S,M+=.9*T(.55,.9,l),s===2||n>.27){let P=T(.2,.75,o[2]);I=j(j([0,-.72,-.7],[0,-.1,-1],T(.3,.9,o[1])),[.12*i,-1,0],P),h=.052+.02*P,u=.0017,d=.17,x=.06,M=2.5}}let[D,L,b]=e1(t,e+I[1]*h*.6,n+I[2]*h*.6);if(r){let S=T(.2,.06,e),P=T(.055,.03,e)*T(.0045,.001,Math.min(...[-.021,0,.021].map(U=>Math.abs(t-(s<=8?.08:.083)-U))))*T(-.1,.5,o[2]);D=j(D,[.98,.76,.5],.45*S),L=j(j(L,[.42,.3,.18],.45*S),[.05,.035,.025],P),D=j(D,[.16,.12,.08],P),b-=.12}let y=Math.max(a,f||r?0:T(-.4,-.9,o[1]));return{density:M,under:r?.2:.38,length:h,width:u,lift:d,hang:x,clump:A,flow:I,light:j(D,Se,y*.75),dark:j(L,Ct(Se,.5),y*.7),mean:b,deep:r?.68:.46,stray:.3}}function r1(t,e,n,o,s,i,r,f){let a=T(.005,-.08,n),l=T(.035,.06,t)*T(.035,.005,e)*T(.035,-.01,n),h=Math.max(a*T(.05,.085,t)*T(.05,-.005,e),T(-.082,-.12,e)*T(.045,-.03,n)),u=T(.04,.06,e)*T(-.03,-.07,n),[d,x]=[t-.0855,e-.047],M=d*.314+x*.95,A=(d*.95-x*.314)/(.004+.026*Math.max(0,1-M/.075)),I=t>.052&&e>.03&&n<-.05?T(-.008,.006,M)*T(-1.25,-.95,A):0,D=[t*i,e+.035,(n-.07)*1.15],L=Math.hypot(...D)||1,b=j(j(D.map($=>$/L),[.8*i,-.55,-.35],l),[.5*i,-.9,-.25],h),[y,S]=[t-.0387,e-.0012],[P,U]=[y*.878+S*.479,S*.878-y*.479],K=P<0?Ie.inner:Ie.outer,z=(U>0?Ie.upper:Ie.lower)*(1-Math.min(1,Math.abs(P)/K)**he),B=n>-.03&&t>.015?Math.hypot(Math.max(0,Math.abs(U)-z),Math.max(0,Math.abs(P)-K)):1;b=j(b,U>0?[.45*i,1,-.4]:[.75*i,-.7,-.3],T(.011,.002,B)*T(-.017,-.006,P));let w=Math.hypot(t/.0245,(e+.0345)/.0215,(n-.114)/.021),C=s===4?e>-.085&&o[1]>-.5:o[1]<-.8&&e<-.07&&n>-.02&&t<.036||Math.abs(e+.0725)<.0045&&t>.03&&t<.0465&&n<.03&&n>-.01,F=B<(r?.0013:.0042)||w<1||(f?o[0]*i<.35-.9*Math.max(0,-o[1])||n>.05&&o[1]>-.25:C),_=.0095+.007*a+.006*l+.028*h+.009*u,O=7e-4+2e-4*a+4e-4*h,k=.12+.03*h+.1*u,V=15-3*a-5.5*h,N=.3+.2*a+.12*h,m0=.7-.12*a;n>.03&&(_=.0065,O=7e-4,k=.09,V=17,N=.15,m0=.85),_*=.45+.55*T(0,.014,B);let[e0,i0,l0]=n1(t+b[0]*i*_*.6,e+b[1]*_*.6,n),v0=T(-.12,-.15,e*Be[0]-n*Be[1]),D0=s===4?T(.03,.055,n):0;e0=j(j(e0,Se,v0),De,D0),i0=j(j(i0,Ct(Se,.42),v0),Ct(De,.5),D0),l0+=(.62-l0)*v0-.07*T(.03,.06,e);let P0=T(.008,.02,e)*T(.066,.05,e)*T(.07,.05,t),A0=Math.exp(-(((t-.021)/.0095)**2)-((e+.028)/.016)**2)*T(-.02,.01,n);if(e0=j(Ct(e0,1-.3*P0),[.72,.47,.24],.5*A0),i0=j(Ct(i0,1-.25*P0),[.3,.16,.07],.5*A0),I){let $=T(.3,.7,A)*T(.052,.034,M),vt=T(.02,.06,M),U0=T(-.45,-.95,A)*T(.04,.01,M),O0=j(j(a1,[.17,.135,.112],vt),[.03,.02,.014],.8*U0);b=j(b,j([.3*i,1,-.1],[.95*i,.4,.2],$),I),_=.0115+.0155*$,O=8e-4+2e-4*$,k=.12+.14*$,V=13,N=.35,e0=j(e0,j(O0,De,$),I),i0=j(i0,j(Ct(O0,.34),Ct(De,.4),$),I),l0+=(.55+.15*$-l0)*I}let T0=r?Math.max(T(.0036,.002,B),.9*T(.005,.002,B)*T(-.009,-.013,P)):T(.0012,4e-4,B);if(f){let $=s===4?T(-.083,-.092,e):0;_=.0075,O=7e-4,k=.16,V=9,N=.35,b=n>.055?[.35*i,-1,.1]:[.55*i,-.75,-.6],e0=j([.075,.088,.115],[.5,.5,.5],$),i0=j([.02,.02,.022],[.09,.095,.11],$),l0=.45}else if(s===4&&n>.02){let $=T(-.094,-.086,e)*D0;e0=j(e0,[.26,.28,.32],.8*$),i0=j(i0,[.05,.055,.065],.8*$)}return{density:F?0:V,under:.3,length:_,width:O,lift:k,hang:.06*h,clump:N,flow:b,light:j(e0,[.03,.028,.027],T0),dark:j(i0,[.012,.012,.012],T0),mean:l0,deep:m0,stray:.12+.14*h}}function c1([t,e,n],o,s,i){if(i!==0&&i!==11&&!(i===10&&s===4))return null;let r=t<0?-1:1,f=s===3||s===4,a=f?r1(Math.abs(t),e-$o[1],n-$o[2],o,s,r,i===11,i===10):s1(Math.abs(t),e,n,o,s,r),l=M0(t*16+3,e*16,n*10),h=(.5*M0(t*13+7,e*13,n*13)+.35*M0(t*34,e*34+5,n*34))*T(.012,.045,a.length);a.flow=Et(a.flow,o),a.flow=Et(a.flow.map((M,A)=>M+h*(o[(A+1)%3]*a.flow[(A+2)%3]-o[(A+2)%3]*a.flow[(A+1)%3])),o),a.lift*=1+.4*l,a.light=a.light.map(M=>Math.max(M,.001)),a.dark=a.dark.map(M=>Math.max(M,.001));let u=(3.05/(2.8+2.05*o[1]+.55*o[1]*o[1]))**.75;a.light=Ct(a.light,1.08*u*(1+.08*l));let d=T(.7,2.2,Math.log(a.light[1]/a.dark[1]));a.dark=bs(Ct(a.dark,(.92-.42*d-.2*T(.3,.9,o[1]))*u),Ct(a.light,.75),.6*T(.03,.016,a.length)*(f?.15+.7*T(.5,1.3,a.light[1]):.35));let x=Ct(bs(a.dark,a.light,a.mean),.6+.35*T(.03,.016,a.length));return a.skin=[...x,Math.log(a.light[1]/a.dark[1])],a}var i1=`${ye}${To}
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
`;var Xt={skeleton:ys,neck:2,head:3,jaw:4,tail:15,coat:(t,e=kn)=>Eo(t,c1,e,5,kn*io),create(t,e,n){let o=Ao(t,n,kn),s=Z0(t,e,{skin:i1,coat:!0,hair:o});return s.skeleton(ys),s.hair=o,s},dress(t,e){let n=e?.85:1;t.hair.dim(n),t.material(0,{color:[n,n,n],roughness:1}),t.material(2,{color:[.011,.015,.021],roughness:.7,metalness:.75}),t.material(10,{color:Vo("#0f0c0c"),roughness:.75,metalness:.5}),t.material(11,{color:[n,n,n],roughness:1}),t.material(3,{color:Vo("#b8ac99"),roughness:.6,glow:e?.15:0}),t.material(6,{color:Vo("#1c1a18"),roughness:.35}),t.material(7,{color:Vo("#2a1013"),roughness:.9}),t.material(8,{color:Vo("#c06a80"),roughness:.9}),t.material(9,{color:[1.6*n,1.52*n,1.36*n],roughness:.5})}};var Y=1/2.24,R0=-.1,it=1.45,Us=.42,l1=0,Fs=.24,pt=-5.4,mo=5.4,S0=-5.2,lt=4.4,y0=240,tt=230,f1=1.3,Os=3.4,At=it+.22,Qt=128,Zt=384,ks=256,zs=768,h1=1/60,He=8,Ro=.3,H0=.78,Ne=d0.length*Y,Yo=it-Ne-.02,u1=d0.floor*Y,B0={f:[2.05,.05],w:[1.86,-.42],g:[1.9,1.16],c:[2.12,.42]},po=it+.1,d1=it+.2,ho={f:Y,w:Y,g:Y,c:.42/.36*Y},Sn={f:1.87*Y,w:.98*Y,g:.98*Y,c:.4*Y},m1={f:"farmer",w:"wolf",g:"goat",c:"cabbage"},mt={f:.62,boat:.46,w:.62,g:.52},zn={f:.56,w:.54,g:.45},It=.24,p1={f:.4,w:.55,g:.55},Re=1,Xo=.5,v1=.65,x1=.5,Pe=.95,Ts=.62,g1=.48,Ns=2.8,Cs=3*Math.PI/Ns,Is=.95,Ds=.85,w1={hop:.17,row:.26},Bo=1.4,M1=.5,y1=1.5,b1=2,Ls=.55,Qo=.92,Tn=.09,Cn=.43,In=.4,E1=g0.high+.1,qe=[.32,.66],Bs=.41*Y,Ss={at:d0.length*.973,high:d0.sheer+d0.rise+.022},_e={y:d0.floor+g0.high+.028,z:[.25,.306]},So=.26,Ue={middle:.13,wide:.49},Rs={clear:.13,dip:.145},Pt=2*Math.PI,A1=9500,F1=480,Dn=900,Ln=30,k1=.8,Ps=[[-.95,-1.15,.13,.4,0],[-.62,-.92,.1,2.1,1],[-1.05,-.62,.085,4,0],[.82,-1.62,.12,1.2,0],[1.02,-1.3,.09,5.1,1],[.6,-1.95,.08,3.3,0],[-.4,-2.2,.1,.9,1],[-.85,-2.5,.08,2.6,0]];function Rn(t){let e=t;return()=>(e=e*16807%2147483647,(e-1)/2147483646)}var Pn=(t,e,n)=>{let o=Math.min(1,Math.max(0,(n-t)/(e-t)));return o*o*(3-2*o)};function Oe(t,e){let n=Math.imul(t,374761393)+Math.imul(e,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function uo(t,e){let n=Math.floor(t),o=Math.floor(e),s=t-n,i=e-o,r=s*s*(3-2*s),f=i*i*(3-2*i),a=Oe(n,o),l=Oe(n+1,o),h=Oe(n,o+1),u=Oe(n+1,o+1);return a+(l-a)*r+(h-a)*f+(a-l-h+u)*r*f}var Zo=t=>.09*Math.sin(.62*t-.48)+.035*Math.sin(1.7*t+1.1);function qt(t,e){let n=Math.abs(t-Zo(e)),o=Math.max(0,1-(n/it)**2),s=Pn(it,it+Fs,n),i=.026*(uo(t*3.1,e*3.1)-.5)+.012*(uo(t*9.3+4,e*9.3)-.5),r=.04*(uo(t*.9+7,e*.9)-.5)+.014*(uo(t*3.7,e*3.7+3)-.5),f=.07*Pn(it+Fs,it+2.6,n);return R0-Us*o**1.15+i*o+(l1-R0)*s+(r+f)*s}var Gt=new Float32Array((y0+1)*(tt+1));for(let t=0;t<=tt;t++)for(let e=0;e<=y0;e++)Gt[t*(y0+1)+e]=qt(pt+(mo-pt)*e/y0,S0+(lt-S0)*t/tt);function Ht(t,e){let n=Math.min(y0-1e-4,Math.max(0,(t-pt)/(mo-pt)*y0)),o=Math.min(tt-1e-4,Math.max(0,(e-S0)/(lt-S0)*tt)),s=Math.floor(n),i=Math.floor(o),r=n-s,f=o-i,a=i*(y0+1)+s;return(Gt[a]*(1-r)+Gt[a+1]*r)*(1-f)+(Gt[a+y0+1]*(1-r)+Gt[a+y0+2]*r)*f}function z1(){let t=new Float32Array((y0+1)*(tt+1)*3),e=new Float32Array((y0+1)*(tt+1)*3),n=new Uint16Array(y0*tt*6),o=(mo-pt)/y0,s=(lt-S0)/tt,i=(f,a)=>Gt[Math.min(tt,Math.max(0,a))*(y0+1)+Math.min(y0,Math.max(0,f))];for(let f=0;f<=tt;f++)for(let a=0;a<=y0;a++){let l=f*(y0+1)+a,h=-(i(a+1,f)-i(a-1,f))/(2*o),u=-(i(a,f+1)-i(a,f-1))/(2*s),d=Math.hypot(h,1,u);t[l*3]=pt+o*a,t[l*3+1]=Gt[l],t[l*3+2]=S0+s*f,e[l*3]=h/d,e[l*3+1]=1/d,e[l*3+2]=u/d}let r=0;for(let f=0;f<tt;f++)for(let a=0;a<y0;a++){let l=f*(y0+1)+a;n.set([l,l+y0+1,l+1,l+1,l+y0+1,l+y0+2],r),r+=6}return{positions:t,normals:e,indices:n,extra:null}}function qs(t,e){let n=[],o=[],s=[];for(let i=0;i<=e;i++)for(let r=0;r<=t;r++)n.push(2*r/t-1,0,2*i/e-1),o.push(0,1,0);for(let i=0;i<e;i++)for(let r=0;r<t;r++){let f=i*(t+1)+r;s.push(f,f+t+1,f+1,f+1,f+t+1,f+t+2)}return{positions:new Float32Array(n),normals:new Float32Array(o),indices:n.length/3>65535?new Uint32Array(s):new Uint16Array(s),extra:null}}function qn(t,e,n,o,s,i){let r=s-n,f=i-o,a=Math.max(0,Math.min(1,((t-n)*r+(e-o)*f)/(r*r+f*f)));return Math.hypot(t-n-a*r,e-o-a*f)}function Bn(t,e,n){let o=Math.sign(t)||1,s=o*po;return N0.every(i=>Math.hypot(t-o*B0[i][0],e-B0[i][1])>n&&qn(t,e,o*B0[i][0],B0[i][1],s,H0)>n*.8)&&qn(t,e,o*B0.f[0],B0.f[1],o*B0.c[0],B0.c[1])>n*.8&&!(Math.abs(e-H0)<.6&&Math.abs(t)<po+.25)}function T1(t,e){let n=Math.sign(t)||1,o=N0.reduce((s,i)=>Math.min(s,Math.hypot(t-n*B0[i][0],e-B0[i][1]),.08+1.3*qn(t,e,n*B0[i][0],B0[i][1],n*po,H0)),Math.hypot(t-n*po,e-H0));return Math.max(0,Math.min(1,1.25-o/.2))}var to=(function(){let e=Rn(7),n=[],o=[],s=[],i=[],r=(a,l,h)=>Zo(l)+a*(it+h);for(let a of[-1,1]){for(let l=0,h=0;l<9&&h<600;h++){let u=-2.6+e()*4.6,d=r(a,u,-.06+e()*.14);if(Bn(d,u,.24)){let x=.025+e()*.045;n.push([d,Ht(d,u)+x*.25,u,x*1.3,x*.8,x,e()*6.3,1]);for(let M=0;M<2;M++){let A=.012+e()*.02,I=d+a*(e()-.4)*.12,D=u+(e()-.5)*.2;n.push([I,Ht(I,D)+A*.3,D,A*1.3,A*.75,A,e()*6.3,1])}l+=1}}for(let l=0,h=0;l<6&&h<600;h++){let u=a*(it+.45+e()*1.6),d=-2.2+e()*3.9;if(Bn(u,d,.32)){let x=.025+e()*.03;n.push([u,Ht(u,d)-x*.25,d,x*1.3,x*.6,x,e()*6.3,0]),l+=1}}[-2.1,-1.35,-.45,1.75,2.2].forEach(l=>{for(let h=0;h<4;h++){let u=l+(e()-.5)*.22,d=r(a,u,-.02+e()*.09);o.push([d,Ht(d,u),u,.2+e()*.12,.02+e()*.035,(a<0?1:-1)*Math.PI/2+(e()-.5)*.9])}}),s.push([a*3.2,Ht(a*3.2,-1.2),-1.2,.3],[a*2.15,Ht(a*2.15,-2.05),-2.05,.24],[a*3.15,Ht(a*3.15,1.35),1.35,.27]);for(let l=0,h=0;l<12&&h<900;h++){let[u,d]=[a*(it+.45+e()*1.9),-2.4+e()*4.4],x=e()<.45?1:0;if(Bn(u,d,.16)&&!s.some(([M,,A,I])=>Math.hypot(u-M,d-A)<I*1.7)){for(let M=0,A=4+Math.floor(e()*8);M<A;M++){let[I,D]=[e()*Pt,.2*e()**.7],[L,b]=[u+Math.sin(I)*D,d+Math.cos(I)*D];i.push([L,Ht(L,b),b,.045+e()*.03,x])}l+=1}}}let f=[[-3.4,-2.1,2.9,.08,.5],[-1.95,-3.1,2,.06,2.1],[-4.2,-.3,2.5,.1,4.4],[3.05,-2.2,3.1,.07,3.2],[4.1,-.6,2.5,.09,1.3],[2,-3.3,1.9,.05,5.2]].map(([a,l,h,u,d])=>[a,Ht(a,l),l,h,u,d,1-Pn(0,Os,l-S0)]);return{stones:n,cattails:o,bushes:s,flowers:i,grove:f}})();function J2(t){let e=t<520;return{target:[0,.08,.3],points:[[-2.24,R0,-.7],[2.24,R0,-.7],[-2.24,R0,1.42],[2.24,R0,1.42],[-B0.f[0],Sn.f+.3,B0.f[1]],[B0.f[0],Sn.f+.3,B0.f[1]]],margin:e?.86:.95,azimuth:0,elevation:e?.72:.56,minElevation:.2,sway:e?.05:.1,period:34,nearest:.3,farthest:1.12,roam:{x:[-2.35,2.35],y:[.08,.72],z:[-1.4,1.5]}}}var a0=t=>t.toFixed(5),Un=`vec2(${a0(2*At/Qt)}, ${a0((lt-S0)/Zt)})`,_n=8,Hs=`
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
`,On=`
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

  uv = (uv * vec2(${y0}.0, ${tt}.0) + 0.5) / vec2(${y0+1}.0, ${tt+1}.0);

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

  return smoothstep(0.0, ${a0(f1)}, d) * smoothstep(0.0, ${a0(Os)}, p.y - ${a0(S0)});
}
`,Gs=`
float meadowSun(vec3 world, vec3 n) {
  vec2 c = abs((uLightViewProj * vec4(world, 1.0)).xy);
  float shade = smoothstep(0.62, 0.95, sheltered(world.xz + uLightDir.xz * 1.5));

  return mix(shadowAt(world, n), shade, smoothstep(0.8, 0.98, max(c.x, c.y)));
}
`,C1=`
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
`,I1=`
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
`,D1=`
in vec3 vWorld;
in vec3 vNormal;
uniform vec3 uSoil;
uniform vec3 uMud;
uniform vec3 uSand;
uniform vec3 uStone;
uniform vec4 uWorn[12];
${On}${hs}
${oo}${Gs}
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
  float above = vWorld.y - ${a0(R0)};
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
`,L1=`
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
`,B1=`
in vec3 vWorld;
in vec3 vNormal;
in float vHeight;
flat in float vShade;
uniform vec3 uBase;
uniform vec3 uTip;
uniform vec3 uDry;
${oo}${Gs}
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
`,S1=`${ct}
uniform sampler2D uState;
uniform vec2 uTexel;
uniform float uFlow;
uniform vec4 uSource[${He}];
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

  for (int i = 0; i < ${He}; i++) {
    vec4 s = uSource[i];

    if (s.w != 0.0) {
      vec2 delta = (vUv - s.xy) / uTexel;
      float spot = exp(-dot(delta, delta) / (s.z * s.z));

      next += s.w * spot;
      foam += abs(s.w) * 55.0 * spot;
    }
  }

  vec2 world = vec2(mix(${a0(-At)}, ${a0(At)}, vUv.x), mix(${a0(S0)}, ${a0(lt)}, vUv.y));
  float wet = 1.0 - step(${a0(R0-.003)}, ground(world));

  outColor = vec4(next * wet, now.r * wet, min(foam, 1.0) * wet, 1.0);
}
`,R1=`
layout(location = 0) in vec3 aPosition;
uniform sampler2D uWaves;
uniform vec2 uTexel;
uniform float uTime;
${oo}
${Hs}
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
  vec3 p = vec3(mix(${a0(-At)}, ${a0(At)}, uv.x), ${a0(R0)}, mix(${a0(S0)}, ${a0(lt)}, uv.y));
  float h = texture(uWaves, uv).r * ${a0(Ro)};
  vec2 slope = vec2(texture(uWaves, uv + vec2(uTexel.x, 0.0)).r - texture(uWaves, uv - vec2(uTexel.x, 0.0)).r,
    texture(uWaves, uv + vec2(0.0, uTexel.y)).r - texture(uWaves, uv - vec2(0.0, uTexel.y)).r) * ${a0(Ro)} / (2.0 * ${Un});

  slope += fineWaves(p.xz, uTime, 1.0);

  vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y));
  vec3 light = -uLightDir.xyz;

  vBefore = bed(p, refract(light, vec3(0.0, 1.0, 0.0), 0.75));
  vAfter = bed(p + vec3(0.0, h, 0.0), refract(light, n, 0.75));
  gl_Position = vec4(waterUv(vAfter.xz) * 2.0 - 1.0, 0.0, 1.0);
}
`,P1=`
in vec3 vBefore;
in vec3 vAfter;
out vec4 outColor;

void main() {
  float before = length(dFdx(vBefore)) * length(dFdy(vBefore));
  float after = length(dFdx(vAfter)) * length(dFdy(vAfter));

  outColor = vec4(clamp(before / max(after, 1e-12), 0.0, ${_n.toFixed(1)}) / ${_n.toFixed(1)}, 0.0, 0.0, 1.0);
}
`,q1=`
layout(location = 0) in vec3 aPosition;
uniform sampler2D uWaves;
uniform float uHasWaves;
out vec3 vWorld;
out vec2 vUv;

void main() {
  vec2 uv = aPosition.xz * 0.5 + 0.5;
  vec3 world = vec3(mix(${a0(-At)}, ${a0(At)}, uv.x), ${a0(R0)}, mix(${a0(S0)}, ${a0(lt)}, uv.y));

  world.y += texture(uWaves, uv).r * ${a0(Ro)} * uHasWaves;
  vWorld = world;
  vUv = uv;
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,_1=`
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
${On}
${oo}
${Hs}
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
    vec2 slope = vec2(r - l, u - d) * ${a0(Ro)} / (2.0 * ${Un});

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
  float depth = max(${a0(R0)} - bedPoint.y, 0.0);
  float caustic = uWater.z > 0.5 ? texture(uCaustics, waterUv(bedPoint.xz)).r * ${_n.toFixed(1)} : 1.0;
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
`,U1=`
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
    * ${a0(Ro)} / (2.0 * ${Un}) * uHasWaves;
  vec3 n = vec3(c * aNormal.x + s * aNormal.z, aNormal.y, -s * aNormal.x + c * aNormal.z);

  p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  p.y += dot(slope, p.xz);
  n = normalize(n - vec3(slope.x, 0.0, slope.y) * n.y);

  vec3 world = vec3(aPad.x, ${a0(R0)} + h * ${a0(Ro)} + 0.006, aPad.y) + p;

  vWorld = world;
  vNormal = n;
  vLocal = aPosition.xz;
  vPart = int(aTag.x + 0.5);
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,O1=`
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
`,N1=`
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
`,H1=`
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
`,_s={prowl:0,lunge:0,jaws:0,shake:0,sniff:0,notice:0,graze:0,low:0,gape:0,tug:0,chew:0,startle:0,away:1,buckle:0,fall:0,slump:0,aside:0,sunk:0,grief:0,aim:0,reach:0,height:0};function G1(){let t=[-1,0,0,1,0,0,-.8,.34,0,.8,.34,0,-.52,.68,0,.52,.68,0,0,1,0],e=t.map((o,s)=>s%3===2?1:0),n=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6];return{positions:new Float32Array(t),normals:new Float32Array(e),indices:new Uint16Array(n),extra:null}}var G0=t=>t*t*(3-2*t),_0=t=>Math.min(1,Math.max(0,t));async function j2(){let t=await Promise.all([ma,da,ha,ua].map(ws));return Ms((function*(){let n=yield*jo(t[0]),o=yield*jo(t[1]),s=yield*jo(t[2]),i=yield*jo(t[3]);return{w:[n,yield*Xt.coat(n,36e3)],g:[o,yield*dt.coat(o,36e3)],c:[s],farmer:[i,yield*Co.coat(i)],plants:yield*as(),banks:yield*Ce.meshes(to)}})())}function W1(t,e,n){let{gl:o}=t,s={w:Xt.create(t,...n.w),g:dt.create(t,...n.g),c:le.create(t,...n.c)},i=Co.create(t,...n.farmer),r=Z0(t,ln.mesh()),f=Z0(t,ln.lid(),{mask:!0}),a=Ot.mesh(),l=[0,1,2,3].map(()=>Z0(t,a)),h=Z0(t,fn.mesh()),u=Ce.create(t,n.banks,R0),d=ss(t,{trees:to.grove,bushes:to.bushes},n.plants),x=new Float32Array(Gt.length*2);Gt.forEach((m,v)=>{x[v*2]=m,x[v*2+1]=d.shelter(pt+(mo-pt)*(v%(y0+1))/y0,S0+(lt-S0)*Math.floor(v/(y0+1))/tt)});let M=[...Object.values(s),i,r,f,...l,h,...u,d],A=t.text.batch(56),I={world:!1,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:.2},D=Object.fromEntries([...N0,"ink"].map(m=>[m,new Float32Array(3)])),L=new Float32Array(4),b=new Float32Array(He*4),y=new Float32Array(48),S=new Float32Array(Dn*8),P=new Float32Array(Ps.flat()),U=new Float32Array(Ln*4),K=Rn(23),z=Object.fromEntries(N0.map(m=>[m,{x:0,y:0,z:0,yaw:0,phase:0,walk:0,sit:0,bend:0,high:0,jump:-1,holding:!1,carried:!1,stoop:null,lift:0,..._s}])),B={f:!1,w:!1,g:!1,c:!1,boat:!1},w={start:-10,x:0,z:0,heading:0,splashed:!0},C={x:1e9,z:1e9},F={},_=e&&e.palette||{},O=e&&e.state||0,k=null,V=[],N=null,m0=!1,e0=null,i0=null,l0=Y0(O,"f")?Yo:-Yo,v0=R0,D0=0,P0=0,A0=0,T0=-10,$=0,vt=0,U0=3,O0=0,C0=null,b0=null,W0=null,xt=!0;t.floor.height=R0-Us-.6,t.floor.footprint=[0,0,.01,.01],t.floor.contact=0,t.floor.reach=.01,t.floor.pool=.01,t.floor.shadowReach=.01,t.bounds.center=[0,.2,-.3],t.bounds.radius=3.7,t.reflection={height:R0};let vo=(function(){let v=Rn(11),c=[[],[]],g=(E,R,H,G,X,u0=v()*Pt,w0=0)=>{c[Math.abs(E-Zo(R))<it+.36?0:1].push(E,R,H,u0,v(),G,X,w0)},p=0;for(;p<A1;){let E=(v()-.5)*8.6,R=-4.4+v()*7,H=qt(E,R)-R0,G=T1(E,R),X=_0(1.4*uo(E*1.3+4,R*1.3)+.7*uo(E*4.2,R*4.2)-.55);H<.01+.08*uo(E*7,R*7)||v()<.45*G+(H<.09?.35:0)+(R<-2.6?.4:0)||(g(E,R,(.03+.034*X+.008*v())*(1-.68*G),.012+.022*v(),.45+.6*v()),p+=1)}N0.forEach(E=>[-1,1].forEach(R=>{for(let H=0;H<90;H++){let[G,X]=[v()*Pt,.21*Math.sqrt(v())];g(R*B0[E][0]+Math.sin(G)*X,B0[E][1]+Math.cos(G)*X,.015+.011*v()+.04*X,.014,.35+.5*v())}}));let q=[...to.grove,...to.grove,...to.grove,...to.bushes];for(let E=0;E<F1;E++){let[R,,H,G]=q[E%q.length],X=v()*Pt,u0=v()**2,w0=G*(E%q.length<3*to.grove.length?.064+.06*u0:.75+.5*u0);g(R+Math.sin(X)*w0,H+Math.cos(X)*w0,.06+(.08-.05*u0)*v(),.012,.5)}for(p=0;p<Dn;){let E=v()<.5?-1:1,R=-2.8+v()*5.4,H=Zo(R)+E*(it-.05+v()**1.5*.17);if(Math.abs(R-H0)<.62)continue;let G=p*8;S[G]=H,S[G+1]=R,S[G+2]=.1+v()*.15,S[G+3]=v()*Math.PI,S[G+4]=v(),S[G+5]=v(),S[G+6]=(E<0?1:-1)*Math.PI/2+(v()-.5)*1.3,S[G+7]=.0028+v()*.0025,p+=1}for(let E=0;E<Ln;E++)U[E*4]=(v()-.5)*5.6,U[E*4+1]=-2+v()*3.6,U[E*4+2]=.12+v()*.45,U[E*4+3]=v();return c.map(E=>new Float32Array(E))})(),K0=us(t,{land:`${On}${oo}${C1}`,tufts:vo});[...N0.flatMap(m=>[-1,1].map(v=>[v*B0[m][0],B0[m][1],.17,.25])),[-po-.05,H0,.26,.6],[po+.05,H0,.26,.6]].forEach((m,v)=>y.set(m,v*4));let ft=(m,v)=>_[m]||v,c0=m=>Bt(m,[]),Dt=(m,v,c)=>m.map((g,p)=>g+(v[p]-g)*c);function ot(){let{colors:m,dark:v}=t,c=p=>c0(p).map((q,E)=>q*(v?[.36,.52,.62][E]:1));F.soil=c0(v?"#3a2b20":"#7a5c3e"),F.mud=c0(v?"#251c15":"#4d3b2b"),F.sand=c0(v?"#5f513d":"#c2a87c"),F.stone=c0(v?"#55524e":"#8e8a84"),F.weed=c0(v?"#16261a":"#3e5a2e"),F.reedBase=c("#3f5426"),F.reedTip=c("#97a35c"),F.reedDry=c("#c9b46a"),F.scatter=c0(v?"#0d2b2c":"#2f6058"),F.absorb=[1.55,.62,.72],F.foam=v?[.5,.56,.62]:[.95,.97,1],F.pad=v?[.0351,.1584,.0414]:[.0671,.239,.0328],F.petal=c0(v?"#f1dbe6":"#fff0f5").map(p=>p*(v?.8:1)),F.heart=c0("#f3c63c"),F.red=c0(m.red),F.warm=c0(m.yellow),F.ink=c0(v?m.text:m.ink),F.item=Object.fromEntries(N0.map(p=>[p,c0(ft(p,"#888888"))])),Xt.dress(s.w,v),dt.dress(s.g,v,m0),le.dress(s.c,v),Co.dress(i,v,Dt([.42,.08,.02],F.item.f,.35)),r.material(0,{color:c0(ft("boat",v?"#d98a12":"#9a4a12")),roughness:.42,detail:[1,14,5e-4,0]}),r.material(1,{color:c0(v?"#8a613d":"#b58552"),roughness:.75,detail:[1,14,5e-4,0]}),r.material(2,{color:c0(v?"#7a5636":"#a87a4b"),roughness:.8,detail:[1,9,6e-4,1]}),r.material(3,{color:c0("#4a3222"),roughness:.55,detail:[1,30,4e-4,2]}),r.material(4,{color:c0("#3a3a3c"),roughness:.35,metalness:1}),r.material(5,{color:c0("#4a3222"),roughness:.55,detail:[1,30,4e-4,3]}),r.material(6,{color:c0(v?"#8a613d":"#b58552"),roughness:.7,detail:[1,14,5e-4,4]}),l.forEach(p=>{p.material(0,{color:c0(v?"#a98458":"#cfa877"),roughness:.6,detail:[1,24,4e-4,4]}),p.material(1,{color:c0("#3b2a1d"),roughness:.5,detail:[2,40,8e-4,0]})}),h.material(0,{color:c0("#4b6a5c"),roughness:.3,metalness:.3}),h.material(1,{color:c0("#e3e8e6"),roughness:.22,metalness:.6}),h.material(2,{color:c0("#d27a40"),roughness:.5,translucency:.5}),h.material(3,{color:c0("#101012"),roughness:.1}),u.forEach(p=>Ce.dress(p,v)),d.dress(v),K0.dress(v);let g=v?[.05,.08,.16]:[0,0,0];M.forEach(p=>p.rim.set(g)),s.c.rim.fill(0),ne(v?m.surface:m.surface2,I.halo),I.halo[3]=.92,N0.forEach(p=>ne(ft(p,"#888888"),D[p])),ne(v?m.text:m.ink,D.ink),t.fog=v?.02:0,xt=!0}function Po(){((v,c,g)=>g.forEach((p,q)=>{let[E,R,H,G,X,u0]=c[p];v.joint(q+1,E,R,H,G,X,u0,0)}))(h,fn.joints,["tail"])}let j0=(m,v)=>[v*B0[m][0],B0[m][1]],gt=m=>m<0?1.2:-1.2,Nn=()=>v0+u1,q0=m=>m*Math.PI/2,eo=m=>m-Pt*Math.round(m/Pt);function Ge(m){if(!k)return(Y0(O,"f")?1:-1)*Yo;let v=_0((m-k.rowStart)/(k.rowEnd-k.rowStart)),c=.016*Math.sin(Math.PI*v)*Math.sin(Cs*(m-k.rowStart));return k.from*Yo+(k.to-k.from)*Yo*_0(G0(v)+c)}function Hn(m,v,c){let g=m,p=-m,q=v.find(W=>W!=="f")||null,E=q&&q!=="c"?q:null,R=q==="c",H={},G={},X={},u0={},w0=[],p0=W=>({ground:W}),o0=W=>({boat:W}),F0=W=>p0([W*po,H0]),x0=W=>p0([W*d1,H0]),Z=(W,Q)=>Math.atan2(Q[0]-W[0],Q[1]-W[1]),J=(W,Q,L0,wt={})=>{let _t=G[W]||0,et={t0:_t,t1:_t+L0,kind:Q,phase:X[W]||0,faced:u0[W]??gt(g),...wt};return(H[W]=H[W]||[]).push(et),G[W]=et.t1,u0[W]=et.yaw??(Q==="turn"?et.to:q0(-g)),et},h0=(W,Q)=>W.ground?Math.hypot(Q.ground[0]-W.ground[0],Q.ground[1]-W.ground[1]):Math.abs(Q.boat-W.boat)*Y,n0=(W,Q)=>Math.max(2*It,W/Q+It),t0=(W,Q,L0,wt,_t)=>{let et=h0(Q,L0),_o=W==="f"?Math.max(1,Math.ceil(et/(zn.f/2)-.12)):0,na=_o?_o*Math.PI:et/zn[W]*Pt,aa=Q.ground?Z(Q.ground,L0.ground):q0(Math.sign(L0.boat-Q.boat)),Ve=J(W,"walk",n0(et,wt),{from:Q,to:L0,way:aa,round:na,wide:_o?Math.min(1,et/(_o*zn.f/2)):1,phase:X[W]??(_o?Math.PI/2:0),..._t});return u0[W]=Ve.face??aa,X[W]=Ve.phase+na,Ve},V0=(W,Q)=>{let L0=Math.hypot(Q[0]-W[0],Q[1]-W[1])||1;return[W[0]+(Q[0]-W[0])/L0*Bs,W[1]+(Q[1]-W[1])/L0*Bs]},J0=g*g0.seat,E0=g*(g0.seat+qe[0]),$0=g*.12;if(c){let{hop:W,row:Q}=w1;return v.forEach(L0=>{let wt=L0==="f"?J0:L0==="c"?-g*g0.cabbage:-g*g0.cargo,_t=q0(L0==="f"?g:-g);J(L0,"hop",W,{from:p0(j0(L0,g)),to:o0(wt),yaw:_t}),J(L0,"ride",Q,{at:o0(wt),yaw:_t,seated:L0==="f"}),J(L0,"hop",W,{from:o0(wt),to:p0(j0(L0,p)),yaw:gt(p)})}),{plan:H,rowStart:W,rowEnd:W+Q,putOut:W,ship:W,arrives:2*W+Q,end:2*W+Q,landings:[W,W+Q],from:m}}let go=j0("f",g);if(E){t0(E,p0(j0(E,g)),x0(g),mt[E],{face:q0(-g)});let W=J(E,"jump",Ts,{from:x0(g),to:o0(g*.22)});J(E,"jump",g1,{from:o0(g*.22),to:o0(-g*g0.cargo)}),w0.push(W.t1,G[E]);let Q=W.t1+.65-n0(h0(p0(go),F0(g)),mt.f);Q>0&&J("f","wait",Q,{at:p0(go),yaw:gt(g)})}else if(R){let W=j0("c",g),Q=V0(W,go);t0("f",p0(go),p0(Q),mt.f),J("f","bend",Pe,{at:p0(Q),yaw:Z(Q,W),act:"lift",spot:p0(W)}),go=Q}t0("f",p0(go),F0(g),mt.f,{holding:R,face:q0(-g)});let hr=J("f","step",Re,{from:F0(g),to:o0(g*g0.near),holding:R});w0.push(hr.t0+.5*Re),R?(t0("f",o0(g*g0.near),o0($0),mt.boat,{holding:R}),J("f","bend",Pe,{at:o0($0),yaw:q0(-g),act:"set",spot:o0(-g*g0.cabbage)}),J("f","turn",Xo,{at:o0($0),from:q0(-g),to:q0(g)}),t0("f",o0($0),o0(E0),mt.boat)):(t0("f",o0(g*g0.near),o0(E0),mt.boat),J("f","turn",Xo,{at:o0(E0),from:q0(-g),to:q0(g)})),J("f","sit",v1,{from:o0(E0),to:o0(J0),yaw:q0(g)});let oa=G.f+Is,je=oa+Ns,ea=je+.05;if(J("f","ride",je+Ds*.85-G.f,{at:o0(J0),yaw:q0(g),seated:!0}),E){J(E,"ride",ea-G[E],{at:o0(-g*g0.cargo),yaw:q0(-g)});let W=J(E,"jump",Ts,{from:o0(-g*g0.cargo),to:x0(p)});w0.push(W.t0),t0(E,x0(p),p0(j0(E,p)),mt[E]),J(E,"turn",Xo*.6,{at:p0(j0(E,p)),from:Z(x0(p).ground,j0(E,p)),to:gt(p)})}J("f","stand",x1,{from:o0(J0),to:o0(E0),yaw:q0(g)}),J("f","turn",Xo,{at:o0(E0),from:q0(g),to:q0(-g)}),R?(t0("f",o0(E0),o0($0),mt.boat),J("f","bend",Pe,{at:o0($0),yaw:q0(-g),act:"lift",spot:o0(-g*g0.cabbage)}),t0("f",o0($0),o0(-g*g0.near),mt.boat,{holding:R})):t0("f",o0(E0),o0(-g*g0.near),mt.boat);let ur=J("f","step",Re,{from:o0(-g*g0.near),to:F0(p),holding:R}),qo=F0(p).ground;if(w0.push(ur.t0+.5*Re),R){let W=j0("c",p),Q=V0(W,qo);t0("f",p0(qo),p0(Q),mt.f,{holding:R}),J("f","bend",Pe,{at:p0(Q),yaw:Z(Q,W),act:"set",spot:p0(W)}),qo=Q}if(t0("f",p0(qo),p0(j0("f",p)),mt.f),J("f","turn",Xo*.6,{at:p0(j0("f",p)),from:Z(qo,j0("f",p)),to:gt(p)}),R){let W=H.f.filter(et=>et.kind==="bend"),Q=W.map(et=>(et.t0+et.t1)/2),L0=[p0(j0("c",g)),o0(-g*g0.cabbage),p0(j0("c",p))],[wt,_t]=[gt(g)-W[0].yaw,gt(p)-W[3].yaw];H.c=[{t0:0,t1:Q[0],kind:"rest",at:L0[0],yaw:gt(g)},{t0:Q[0],t1:Q[1],kind:"carried",from:wt,to:wt},{t0:Q[1],t1:Q[2],kind:"rest",at:L0[1],yaw:q0(-g)+wt},{t0:Q[2],t1:Q[3],kind:"carried",from:wt,to:_t},{t0:Q[3],t1:Q[3]+.01,kind:"rest",at:L0[2],yaw:gt(p)}]}return{plan:H,rowStart:oa,rowEnd:je,putOut:Is,ship:Ds,arrives:G.f,end:Math.max(...Object.values(G),ea+1),landings:w0,from:m}}let f0=new Float32Array(3),z0=new Float32Array(3);function Lt(m,v,c){return m.ground?(c[0]=m.ground[0],c[2]=m.ground[1],c[1]=qt(c[0],c[2])):(c[0]=Ge(v)+m.boat*Y,c[1]=Nn(),c[2]=H0),c}let Ws=m=>Math.max(0,1-Math.min(Math.abs(m-g0.seat),Math.abs(m+g0.seat))/.3);function Ks(m,v){let c=z[m],g=k.plan[m],p=g[g.length-1];for(let R=0;R<g.length;R++)if(v<g[R].t1){p=g[R];break}let q=p.t1-p.t0,E=_0((v-p.t0)/Math.max(1e-6,q));if(Gn(c),v>=p.t1&&p===g[g.length-1]&&p.kind!=="ride"){let[R,H]=j0(m,k.to);c.x=R,c.z=H,c.y=qt(R,H),c.yaw=gt(k.to);return}switch(p.kind){case"wait":case"rest":case"ride":case"turn":case"bend":{Lt(p.at,v,f0),c.x=f0[0],c.y=f0[1],c.z=f0[2],p.kind==="turn"?(c.yaw=p.from+eo(p.to-p.from)*G0(E),c.walk=.35*Math.sin(Math.PI*E),c.phase=p.phase+Math.PI*E):p.yaw!==void 0&&(c.yaw=p.yaw),p.kind==="ride"&&(c.sit=p.seated?1:0),p.kind==="bend"&&(c.bend=Math.sin(Math.PI*E),c.stoop=p,c.holding=p.act==="lift"?E>=.5:E<.5,c.grasp=c.holding?1:G0(G0(_0((p.act==="lift"?E:1-E)/.46))));break}case"step":{Lt(p.from,v,f0),Lt(p.to,v,z0);let R=Ge(v)+Math.sign(p.from.boat||p.to.boat)*Ss.at*Y,H=(z0[1]-f0[1])/Y;c.step=Ya(E,{far:Math.abs(z0[0]-f0[0])/Y,rise:H,rail:{at:Math.abs(R-f0[0])/Y,high:(v0-f0[1])/Y+Ss.high},leg:[Qo,Tn,Cn,In]}),c.step.stands=E<.5?0:H,c.poise=Math.sin(Math.PI*E),c.x=f0[0]+Math.sign(z0[0]-f0[0])*c.step.hips*Y,c.y=f0[1],c.z=H0,c.yaw=q0(k.to),c.holding=!!p.holding,c.grasp=c.holding?1:0;break}case"walk":{Lt(p.from,v,f0),Lt(p.to,v,z0);let R=E*q,H=q-R,X=(Math.min(R,It)**2/(2*It)+Math.max(0,Math.min(R,q-It)-It)+(It**2-Math.min(H,It)**2)/(2*It))/(q-It),u0=Math.min(p1[m],q/2),w0=p.faced+eo(p.way-p.faced)*G0(_0(R/u0));c.x=f0[0]+(z0[0]-f0[0])*X,c.z=f0[2]+(z0[2]-f0[2])*X,c.y=p.from.ground?qt(c.x,c.z):Nn(),c.yaw=p.face===void 0?w0:w0+eo(p.face-w0)*G0(_0(1-H/u0)),c.walk=p.wide*G0(_0(Math.min(R,H)/It)),c.phase=p.phase+p.round*X,c.holding=!!p.holding,c.grasp=c.holding?1:0,p.from.boat!==void 0&&p.to.boat!==void 0&&(c.high=Ws(p.from.boat+(p.to.boat-p.from.boat)*X));break}case"sit":case"stand":{let R=G0(E);Lt(p.from,v,f0),Lt(p.to,v,z0),c.x=f0[0]+(z0[0]-f0[0])*R,c.y=f0[1],c.z=f0[2],c.yaw=p.yaw,c.sit=p.kind==="sit"?R:1-R;break}case"jump":case"hop":{Lt(p.from,v,f0),Lt(p.to,v,z0);let R=ke(E),H=Math.hypot(z0[0]-f0[0],z0[2]-f0[2]),G=p.kind==="hop"?G0(E):R.flight;c.x=f0[0]+(z0[0]-f0[0])*G,c.z=f0[2]+(z0[2]-f0[2])*G,c.y=f0[1]+(z0[1]-f0[1])*G+(.06+.12*H)*(p.kind==="hop"?Math.sin(Math.PI*E):R.height),c.yaw=p.kind==="jump"?q0(k.to):p.faced+eo(p.yaw-p.faced)*G,c.jump=p.kind==="jump"?E:-1,m==="f"&&(c.sit=p.to.boat!==void 0?E:1-E);break}default:c.carried=!0,c.turned=p.from+eo(p.to-p.from)*G0(E)}}function Gn(m){m.walk=0,m.sit=0,m.bend=0,m.high=0,m.step=null,m.poise=0,m.jump=-1,m.holding=!1,m.grasp=0,m.carried=!1,m.stoop=null,Object.assign(m,_s)}function Wt(m,v,c,g){for(let p=0;p<He;p++)if(b[p*4+3]===0){b[p*4]=(m+At)/(2*At),b[p*4+1]=(v-S0)/(lt-S0),b[p*4+2]=c,b[p*4+3]=g,O0=1;return}}function Wn(){let m=t.still,v=k?k.u:0;v0=R0+(m?0:.004*Math.sin($*1.7)+.002*Math.sin($*3.1+1)),l0=Ge(v),D0=k&&v>k.rowStart&&v<k.rowEnd?1:0,P0=k?_0(1+Math.min((v-k.rowStart)/k.putOut,(k.rowEnd-v)/k.ship)):0,A0=k?Cs*Math.max(0,Math.min(v,k.rowEnd)-k.rowStart)+Math.PI/2:Math.PI/2;for(let c=0;c<N0.length;c++){let g=N0[c],p=z[g];if(k&&k.plan[g])Ks(g,v);else{let q=Y0(O,g)?1:-1,[E,R]=j0(g,q);Gn(p),p.x=E,p.z=R,p.y=qt(E,R),p.yaw=gt(q)}if(N&&N.there.includes(g)&&(N.plan.pose(g,Math.max(0,N.u),p),p.x+=p.aside*Math.cos(p.yaw)*Y,p.z-=p.aside*Math.sin(p.yaw)*Y,p.y=qt(p.x,p.z)),e0&&g!=="c"){let q=_0((($-e0.start)/Bo-c*.1)/.5);q>0&&q<1&&(p.y+=(g==="f"?.05:.1)*ke(q).height,p.jump=q)}}if(k&&!m)for(let c=0;c<k.landings.length;c++)v>=k.landings[c]&&!k.splashed[c]&&(k.splashed[c]=!0,T0=$,Wt(l0,H0,3.4,-.012));if(N&&(N.eaten=N.plan.eaten(N.u),!N.seen&&!m&&(!k||k.u>=k.arrives)&&(N.seen=N.u),z.f.grief=k&&k.u<k.arrives?0:G0(_0((N.u-Math.max(N.plan.told,N.seen))/.6))),k&&(k.rate>0?v>=k.end:v<=0))if(k=null,V.length){let{next:c,back:g}=V.shift();Je(c,!1,g,!1),Qn()}else O===Xe&&!m&&(e0={start:$});ee[0]=z.f.x,ee[1]=z.f.y+.4,ee[2]=z.f.z,js(),tr(),er()}let xo=new Float32Array(6),te=new Float32Array(3);function Js(m,v,c,g,p=0){let q=z.f,E=Math.cos(q.yaw),R=Math.sin(q.yaw);return g[p]=q.x+(E*m+R*c)*Y,g[p+1]=q.y+q.lift+v*Y,g[p+2]=q.z+(-R*m+E*c)*Y,g}function Kn(m,v,c){let g=z.f,p=Math.cos(g.yaw),q=Math.sin(g.yaw),E=(m-g.x)/Y,R=(c-g.z)/Y;return[p*E-q*R,(v-g.y-g.lift)/Y,q*E+p*R]}function js(){let m=t.still?0:$,v=e0?Math.min(1,($-e0.start)/.3)*(1-Math.max(0,($-e0.start-Bo+.4)/.4)):0;Kt.dt=Math.max(0,$-Kt.at),Kt.at=$,Qs(),["w","g"].forEach(c=>$s(c,m)),Ys(m,v),Xs(),Zs(m),N0.forEach(c=>{(c==="f"?i:s[c]).glow(i0===c?t.dark?.2:.08:0)})}let Kt={w:1,g:1,at:0,dt:0};function Vs(m,v){return Kt[m]=t.still?v:Kt[m]+(v-Kt[m])*(1-Math.exp(-6*Kt.dt)),Kt[m]}let Jn=(m,v)=>Math.max(-1.2,Math.min(1.2,eo(Math.atan2(v.x-m.x,v.z-m.z)-m.yaw)));function $s(m,v){let c=z[m],g=s[m],p=c.walk,q=c.phase/Pt,E=c.jump>=0?ke(c.jump):null,R=m==="w",H=(E?E.crouch:0)+.45*c.prowl+.35*c.lunge+.8*c.buckle,G=c.slump,X=1-G,u0=x0=>-c.away*G*(x0===c.away?.3:.1);[[0,9,10,13,1],[.5,11,12,14,-1]].forEach(([x0,Z,J,h0,n0])=>{let[t0,V0]=wn(q+x0),J0=-.3*t0*p-.35*H+.34*c.lunge,E0=.5*V0*p+.6*H-.12*c.lunge,$0=-.8*V0*p-.6*H;E&&(J0+=.6*E.push-.4*E.tuck*(1-E.push),E0+=-.35*E.push+.45*E.tuck,$0+=.45*E.push-.55*E.tuck),g.pose(Z,J0*X+(n0>0?.05:.2)*G,0,u0(n0)),g.pose(J,E0*X+.12*G,0,0),g.pose(h0,$0*X-.1*G,0,0)}),[[.25,5,6,1],[.75,7,8,-1]].forEach(([x0,Z,J,h0])=>{let[n0,t0]=wn(q+x0),V0=-.32*n0*p-.15*H+(h0>0?-.35:.34)*c.lunge-.22*c.graze*c.low,J0=.95*t0*p+.5*H+(h0>0?.2:0)*c.lunge+.34*c.graze*c.low;E&&(V0+=-.55*E.tuck*(1-E.land)-.35*E.land,J0+=1.5*E.tuck*(1-E.land)),g.pose(Z,V0*X+(h0>0?-.12:-.3)*G,0,u0(h0)),g.pose(J,J0*X+(h0>0?.3:.12)*G,0,0)});let w0=(E?-.28*E.push+.22*E.land:0)+.06*c.lunge+.12*c.graze*c.low,p0=-.09*H*X-.006*p*Math.abs(Math.cos(2*Pt*q))-.03*c.graze*c.low;g.pose(1,w0,0,c.fall),c.lift=(p0+c.sunk)*Y,g.place(c.x,c.y+c.lift,c.z,c.yaw),g.scale(ho[m],ho[m],ho[m]);let o0=.05*p*Math.sin(2*Pt*q)*(1-.6*c.prowl),F0=Vs(m,(1-p)*(1-c.lunge)*(1-c.notice)*(1-c.prowl)*(E?0:1));if(R){let x0=(.3*Math.sin(v*.31)+.85*Math.max(-1,Math.min(1,-2*Math.sin(c.yaw)))*G0(_0(2.2*Math.sin(v*.19+.9)-.9)))*F0*(1-c.sniff),Z=Jn(c,z.g)*Math.max(c.notice,.8*c.prowl*(1-c.lunge)),J=(.24+.05*Math.sin(v*9)*(1-.6*p))*(1-.85*Math.max(c.prowl,c.notice))*(1-.6*c.sniff);g.pose(Xt.neck,.05*Math.sin(v*.7)*F0+.34*c.prowl+.12*c.lunge+.85*c.sniff+o0-(E?.2*E.push:0),.4*x0+.45*Z+.16*c.shake*Math.sin(c.phase+(N?N.u:0)*30),.1*c.shake*Math.sin((N?N.u:0)*30)),g.pose(Xt.head,.16-.26*c.prowl-.1*c.lunge+.2*c.sniff+.02*Math.sin(v*.9),.6*x0+.5*Z,.04*Math.sin(v*.43)*F0),g.pose(Xt.jaw,Math.max(.02,J+c.jaws),0,0),g.pose(Xt.tail,.12+.15*p+.1*c.prowl+(E?.5*E.push:0),Math.sin(v*(e0?15:3))*(e0?.5:.16)*(1-.5*p)*(1-c.prowl),0)}else{let x0=Math.max(c.chew,(1-p)*(1-c.graze)*(1-c.startle)*X),Z=.36*Math.sin(v*.23+1)*F0*(1-c.graze)+.42*c.startle*Jn(c,z.w),J=Math.max(0,Math.sin(v*.83+2))**6*Math.sin(v*24),h0=.05*Math.sin(v*.5)*F0+o0-(E?.25*E.push:0)-.22*c.startle+.3*c.buckle,n0=.03*Math.sin(v*.37+2)*F0+.12*c.startle;if(c.graze>0){let t0=c.height/Y-p0-Ls,V0=c.reach/Y,[J0,E0]=ja(t0*Math.cos(w0)+V0*Math.sin(w0)+Ls-dt.root[0],V0*Math.cos(w0)-t0*Math.sin(w0)-dt.root[1],dt.poll,dt.mouth);h0+=(J0-.06*c.tug-h0)*c.graze,n0+=(E0-.12*c.tug-n0)*c.graze}g.pose(dt.neck,h0*X+.1*G,(.45*Z+.4*c.aim*c.graze)*X-c.away*.22*G,0),g.pose(dt.head,n0*X+.12*G,(.55*Z+.6*c.aim*c.graze+.1*c.tug*Math.sin(c.low*40))*X-c.away*.16*G,.05*Math.sin(v*.41)*F0),g.pose(dt.jaw,(.01+.07*Math.max(0,Math.sin(v*(c.chew?11:5.2)))*x0+.34*c.gape+.2*c.startle)*X+.05*G,.05*Math.sin(v*(c.chew?5.5:2.6))*x0,0),g.pose(dt.tail,(.12+.2*Math.abs(J)+(e0?.6:0)+.3*c.startle)*X-.5*G,.45*J*X,0),m0!==c.slump>.5&&(m0=!m0,dt.dress(g,t.dark,m0))}}function Ys(m,v){let c=z.f,g=$a(c.phase,c.walk,c.high),p=c.sit>0&&[0,.3].map(Z=>{let J=c.sit*G0(_0((P0-Z)/.65));return gn(Tn-Qo+(Qo-E1)*c.sit+.018*J,qe[0]*c.sit+(qe[1]-qe[0])*J,Cn,In,-.26*J)}),q=_0(3*c.poise),E=(1-c.walk)*(1-c.sit)*(1-c.bend)*(1-v)*(1-q),R=.045*E,H=g.legs.map((Z,J)=>{let h0=Z.hip-1.25*c.bend-.13*J*E,n0=Z.knee+2*c.bend+.24*J*E,t0=[h0,n0,-(h0+n0)+Z.foot*(1-c.bend)],[V0,J0]=p?[p[J],_0(8*c.sit)]:c.step?[c.step.legs[J],q]:[t0,0];return t0.map((E0,$0)=>E0+(V0[$0]-E0)*J0)}),G=Math.min(...H.map(([Z,J])=>Va(Z,J,Cn,In)[0])),X=.05*v*Math.max(0,Math.sin(m*9)),u0=c.sit*G0(P0),w0=(1-Math.sin(A0))/2,o0=.4*(c.sit*Math.sin(Math.PI*_0(P0/.8)))+(.34-.58*w0)*u0;if(c.lift=(-(Qo-Tn)-G)*Y+X,c.step){let Z=c.lift+c.step.stands*Y;c.lift=Z+((c.step.height-Qo)*Y-Z)*q}i.place(c.x,c.y+c.lift,c.z,c.yaw),i.scale(Y,Y,Y),i.pose(1,.4*o0,g.twist,R),i.pose(2,.04*c.walk+.2*c.poise+.07*c.grasp+.62*c.bend+.55*Math.sin(Math.PI*c.sit)*(1-u0)+.6*o0,-.8*g.twist,-1.5*R),i.pose(3,.3*c.bend-.1*u0+.16*c.grief,.22*Math.sin(m*.45)*(1-c.walk)*(1-u0)*(1-c.bend)*(1-c.grief)+.2*Math.sin(m*2.6)*c.grief,.8*R),[[8,9,12,1],[10,11,13,-1]].forEach(([Z,J,h0,n0],t0)=>{i.pose(Z,H[t0][0]-.4*o0,0,.05*n0*c.sit-R-.05*t0*E),i.pose(J,H[t0][1],0,0),i.pose(h0,H[t0][2],0,0)});let F0=.04*Math.sin(m*1.3),x0=(Z,J)=>Z+(J-Z)*v;if([[4,5,14,1],[6,7,15,-1]].forEach(([Z,J,h0,n0],t0)=>{let V0=g.arms[t0]+F0*n0,J0=-.3*n0,E0=c.sit*(1-u0);i.pose(Z,x0((V0-.16*c.poise)*(1-E0)-.5*E0,-2.6),0,x0(J0+.08*n0*E0+.26*n0*c.poise,0)),i.pose(J,x0(-(.2+g.elbows[t0]*c.walk+.4*c.poise)*(1-E0)-.95*E0,-.2),0,0),i.pose(h0,0,0,0)}),u0>0){let Z=c.sit*G0(G0(_0(P0/So)));for(let J=0;J<2;J++){let h0=J===0?1:-1,n0=-Math.sin(c.yaw)*h0>0?0:3;We(J,Kn(xo[n0],xo[n0+1],xo[n0+2]),[h0,-.5,-.6],1.2*h0,Z)}}else if(c.grief>0)for(let Z=0;Z<2;Z++){let J=Z===0?1:-1;We(Z,[.115*J,1.6,.09],[J,-.6,.35],0,c.grief,.24*Math.sin(Math.PI*c.grief))}else if(c.grasp>0){let Z=jn();for(let J=0;J<2;J++){let h0=J===0?1:-1;We(J,[Z[0]+.2*h0,Z[1]+.12,Z[2]],[h0,-1,-.4],0,c.grasp)}}}let oe=[{parent:2,upper:4,lower:5},{parent:2,upper:6,lower:7}];function We(m,v,c,g,p,q=0){let E=m===0?1:-1,{shoulder:R,elbow:H,wrist:G,along:X,grip:u0}=Co.arm,w0=(n0,t0,V0,J0)=>{let E0=i.bone(n0);return[0,4,8].map($0=>E0[$0]*t0*E+E0[$0+1]*V0+E0[$0+2]*J0+E0[$0+3])},p0=w0(oe[m].upper,...R),o0=w0(oe[m].lower,...G.map((n0,t0)=>n0+X[t0]*u0)),F0=o0.map((n0,t0)=>n0-p0[t0]),x0=w0(oe[m].upper,...H).map((n0,t0)=>n0-p0[t0]),Z=(x0[0]*F0[0]+x0[1]*F0[1]+x0[2]*F0[2])/(F0[0]**2+F0[1]**2+F0[2]**2),J=x0.map((n0,t0)=>n0-F0[t0]*Z),h0=Math.hypot(...J)||1;Ja(i,oe[m],Co.arm,E,o0.map((n0,t0)=>n0+(v[t0]-n0)*p+(t0===2?q:0)),J.map((n0,t0)=>n0/h0+(c[t0]-n0/h0)*p),g*p)}function jn(){let m=z.f,v=[0,.86+.17*m.poise,.33];if(!m.stoop)return v;Lt(m.stoop.spot,k?k.u:0,f0);let c=Kn(f0[0],f0[1],f0[2]);return v.map((g,p)=>g+(c[p]-g)*m.bend)}function Xs(){let m=z.c,v=z.f;if(m.carried||v.stoop&&v.holding){let p=jn();Js(p[0],p[1],p[2],te),m.x=te[0],m.y=te[1],m.z=te[2],m.yaw=v.yaw+(m.turned||0)}m.lift=0,s.c.place(m.x,m.y,m.z,m.yaw),s.c.scale(ho.c,ho.c,ho.c);let c=N?N.plan.from-m.yaw:0,g=N&&N.eaten?.09*z.g.tug:0;s.c.bite(N?N.eaten:0,c),s.c.pose(1,g*Math.cos(c),0,-g*Math.sin(c))}function Qs(){let m=Ue.middle+Ue.wide*Math.sin(A0),v=G0(_0(-Math.cos(A0)/.55));l.forEach((c,g)=>{let p=g%2,q=g<2?0:1,E=q?1:-1,R=!!k&&k.from===E,H=R?P0:0,G=G0(_0((H-So)/.4)),X=G0(_0((H-So-.14)/(.86-So))),u0=p===0?1:-1,[w0,p0,o0]=me(u0,E),F0=E*Ot.middle+(w0-E*Ot.middle)*X,x0=_e.y+(p0-_e.y)*G+.08*Math.sin(Math.PI*_0((H-So)/(1-So))),Z=u0*(_e.z[q]+(Math.abs(o0)-_e.z[q])*X),J=-E*Math.PI/2,h0=J+eo((u0>0?-E*m:Math.PI+E*m)-J)*X,n0=(Rs.clear+Rs.dip*v)*X,t0=Ot.grip*Math.cos(n0);c.place(l0+F0*Y,v0+x0*Y,H0+Z*Y,h0),c.scale(Y,Y,Y),c.tilt(n0,0),R&&(xo[p*3]=l0+(F0+Math.sin(h0)*t0)*Y,xo[p*3+1]=v0+(x0-Ot.grip*Math.sin(n0))*Y,xo[p*3+2]=H0+(Z+Math.cos(h0)*t0)*Y)})}function Zs(m){let v=$-T0,c=v<1.6?.07*Math.exp(-2.8*v)*Math.sin(v*9):0,g=t.still?0:1,p=g*(.015*Math.sin(m*1.3)+c*.4),q=g*(.006*Math.sin(m*.9+1)+.01*Math.cos(A0)*D0+c*.6);r.place(l0,v0,H0,0),r.scale(Y,Y,Y),r.tilt(p,q),r.glow(i0==="boat"?t.dark?.16:.07:0),f.place(l0,v0,H0,0),f.scale(Y,Y,Y),f.tilt(p,q)}function tr(){let m=($-w.start)/k1;if(m>=0&&m<1){let v=.34*m;h.show(!0),h.place(w.x+Math.sin(w.heading)*v,R0-.035+1.08*m*(1-m),w.z+Math.cos(w.heading)*v,w.heading),h.tilt(-1.05+2.1*m,0),h.scale(1.3,1.3,1.3),h.angle(1,.45*Math.sin($*28));return}h.show(!1),w.splashed||(w.splashed=!0,Wt(w.x+Math.sin(w.heading)*.34,w.z+Math.cos(w.heading)*.34,2.4,-.016))}function or(){w.start=$,w.x=Zo(-1.4)+(K()-.5)*1.6,w.z=-2.3+K()*1.6,w.heading=K()*2*Math.PI,w.splashed=!1,Wt(w.x,w.z,1.6,-.01),U0=$+5+5*K()}function er(){if(e0&&$-e0.start<Bo){let m=Math.sin(Math.PI*(($-e0.start)/Bo));t.light(0,B0.f[0],1,.4,3,F.warm[0]*2.5*m,F.warm[1]*2.5*m,F.warm[2]*2.5*m),t.lightCount=1}else t.lightCount=0}function nr(){let m=t.ratio,v=t.width>=520;A.clear();for(let c=0;c<N0.length;c++){let g=N0[c],p=z[g],q=p.y+(p.fall?0:p.lift)+Sn[g]*(1-.62*p.slump)*(1-.6*(g==="c"&&N?N.eaten/St:0))+.05,E=g==="g"?.11:0,R=p.x-Math.sin(p.yaw)*E,H=p.z-Math.cos(p.yaw)*E;A.text(g,R,q,H,17*m,D[g],.5,v?.95:.2,1),v&&A.text(m1[g],R,q,H,11*m,D.ink,.5,.15,.9)}A.text("left bank",-1.8,qt(-1.8,1.7),1.7,12*m,D.ink,.5,-.36,.7),A.text("right bank",1.8,qt(1.8,1.7),1.7,12*m,D.ink,.5,-.36,.7)}function ar(m,v,c,g,p,q){let E=m[0]-c,R=m[1]-g,H=m[2]-p,G=E*v[0]+R*v[1]+H*v[2],X=G*G-(E*E+R*R+H*H-q*q),u0=X>=0?-G-Math.sqrt(X):-1;return u0>0?u0:1/0}let sr={f:[[.25,.26],[.6,.26]],w:[[.22,.3]],g:[[.22,.32]],c:[[.07,.14]]},Vn=0;function Ke(m,v){let c=1/0,g=null,p=(q,E,R,H,G)=>{let X=ar(m,v,E,R,H,G);X<c&&(c=X,g=q,Vn=(E-m[0])*v[0]+(R-m[1])*v[1]+(H-m[2])*v[2])};for(let q=-1;q<=1;q++)p("boat",l0+q*Ne*.6,R0+.03,H0,.3);for(let q=0;q<N0.length;q++){let E=z[N0[q]];sr[N0[q]].forEach(([R,H])=>p(N0[q],E.x,E.y+E.lift+R,E.z,H))}return g}let ee=new Float32Array(3);t.camera.subject=ee,t.camera.look=(m,v,c)=>{if(!Ke(m,v))return!1;for(let g=0;g<3;g++)c[g]=m[g]+v[g]*Vn;return!0};function $n(m,v,c){if(v[1]>=-1e-4)return!1;let g=(R0-m[1])/v[1],p=m[0]+v[0]*g,q=m[2]+v[2]*g;return Math.abs(p)>At||q<S0+.3||q>lt-.3||qt(p,q)>R0-.01?!1:(c[0]=p,c[1]=q,!0)}function Yn(){N0.forEach(m=>{B[m]=!1}),xa(O).forEach(m=>{B[m.cargo||"f"]=!0}),B.boat=B.f}let Xn=m=>!!m&&!k&&B[m];function rr(m){let v=Y0(O,"f")?-1:1,c=["w","g","c"].filter(p=>Y0(O,p)!==Y0(O,"f"));N={plan:ya(v,Object.fromEntries(c.map(p=>[p,j0(p,v)])),gt(v),le.bites.map(p=>p.map(q=>q*ho.c))),there:c,u:-m,told:!1,eaten:0,seen:0,state:O}}function Qn(){k&&k.rate>0&&(k.rate=V.length?Math.max(3,(k.end-k.u)/b1):1)}function cr(m,v,c,g){let p=V[V.length-1];if(m!==(p?p.next:O)){if(!k||v||g||c&&!p&&k.rate>0){V.length=0,Je(m,v,c,g);return}c&&p&&!p.back?V.pop():V.push({next:m,back:c}),Qn()}}function Je(m,v,c,g){let p=O,q=N0.filter(G=>Y0(p,G)!==Y0(m,G)),E=Y0(c?m:p,"f")?1:-1,R=!g&&q.includes("f")&&q.length<=2&&q.every(G=>Y0(p,G)===Y0(p,"f")),H=c&&k&&k.rate>0?k:null;if(e0=null,O=m,Yn(),R&&!t.still&&c)k=H||{from:E,to:-E,...Hn(E,q,!1)},k.u=H?k.u:k.end,k.rate=-Math.max(3,k.u/y1),k.splashed=k.landings.map(()=>!0),N=null;else{let G=R&&!t.still?Hn(E,q,v):null;k=G&&{from:E,to:-E,...G,u:0,rate:1,splashed:G.landings.map(()=>!1)},N=null,Qe(O).length?(rr(k?k.rowStart+M1:0),t.still&&(N.u=N.plan.end)):!k&&!g&&m===Xe&&!t.still&&(e0={start:$})}xt=!0}function ir(){if(!t.caps.floatTargets)return null;let m=()=>ht(o,{width:Qt,height:Zt,internalFormat:o.RGBA16F,format:o.RGBA,type:o.HALF_FLOAT}),v=[m(),m()],c=v.map(g=>Jt(o,g));return c.some(g=>!g)?(o.bindFramebuffer(o.FRAMEBUFFER,null),null):(c.forEach(g=>{o.bindFramebuffer(o.FRAMEBUFFER,g),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT)}),o.bindFramebuffer(o.FRAMEBUFFER,null),{textures:v,framebuffers:c,current:0,program:Ft(o,no,S1,{uState:9,uGround:8}),ready:!1,vao:o.createVertexArray()})}function lr(){let m=ht(o,{width:ks,height:zs,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE}),v=Jt(o,m);return o.bindFramebuffer(o.FRAMEBUFFER,null),v?{texture:m,framebuffer:v,program:Ft(o,`${ct}${ca}${R1}`,`${ct}${P1}`,{uWaves:4,uGround:8}),mesh:nt(o,qs(Qt-1,Zt-1)),ready:!1}:null}function Zn(m){b0.ready||(Ut(o,b0.program),b0.ready=!0);let v=b0.program.uniforms;o.useProgram(b0.program.program),o.viewport(0,0,Qt,Zt),o.disable(o.DEPTH_TEST),o.disable(o.CULL_FACE),o.disable(o.BLEND),o.bindVertexArray(b0.vao),o.uniform2f(v.uTexel,1/Qt,1/Zt),o.uniform1f(v.uFlow,9e-4),o.activeTexture(o.TEXTURE8),o.bindTexture(o.TEXTURE_2D,C0.groundMap);for(let c=0;c<m;c++)o.uniform4fv(v.uSource,b),o.activeTexture(o.TEXTURE9),o.bindTexture(o.TEXTURE_2D,b0.textures[b0.current]),o.bindFramebuffer(o.FRAMEBUFFER,b0.framebuffers[1-b0.current]),o.drawArrays(o.TRIANGLES,0,3),b0.current=1-b0.current,b.fill(0);o.activeTexture(o.TEXTURE9),o.bindTexture(o.TEXTURE_2D,null),W0&&ta(),o.bindFramebuffer(o.FRAMEBUFFER,null),o.enable(o.DEPTH_TEST),o.enable(o.CULL_FACE)}function ta(){W0.ready||(Ut(o,W0.program),W0.ready=!0);let m=W0.program.uniforms;o.bindFramebuffer(o.FRAMEBUFFER,W0.framebuffer),o.viewport(0,0,ks,zs),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT),o.useProgram(W0.program.program),o.uniform2f(m.uTexel,1/Qt,1/Zt),o.uniform1f(m.uTime,t.still?0:$),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,b0?b0.textures[b0.current]:C0.flat),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE),rt(o,W0.mesh),o.disable(o.BLEND)}function fr(){if(D0&&k&&k.rate>0){let m=Math.sign(k.to-k.from);if(Wt(l0+m*Ne*.85,H0,3.2,-.006),Wt(l0-m*Ne*.95,H0,2.2,.0022),Math.abs(Math.cos(A0)+.6)<.055){let v=Ue.middle+Ue.wide*Math.sin(A0);[1,-1].forEach(c=>{let[g,,p]=me(c,k.from);Wt(l0+(g-k.from*Ot.blade*Math.sin(v))*Y,H0+(p+c*Ot.blade*Math.cos(v))*Y,1.5,-.005)})}}}return ot(),Po(),Yn(),Wn(),{gpu(){o.activeTexture(o.TEXTURE15);let m=ht(o,{width:y0+1,height:tt+1,internalFormat:o.RG16F,format:o.RG,type:o.FLOAT,data:x}),v=(c,g,p)=>({buffer:c,stride:g,attributes:p});C0={groundMap:m,ground:{mesh:nt(o,z1()),program:t.program({vertex:I1,fragment:D1,samplers:{uGround:8,...K0.samplers}})},reeds:{mesh:nt(o,G1(),v(Mt(o,o.ARRAY_BUFFER,S),32,[{location:3,size:4,offset:0},{location:4,size:4,offset:16}])),program:t.program({vertex:L1,fragment:B1,samplers:{uGround:8}})},water:{mesh:nt(o,qs(80,200)),program:t.program({vertex:q1,fragment:_1,samplers:{uReflection:2,uCaustics:3,uWaves:4,uGround:8}})},lily:{mesh:nt(o,za(),v(Mt(o,o.ARRAY_BUFFER,P),20,[{location:3,size:4,offset:0},{location:4,size:1,offset:16}])),program:t.program({vertex:U1,fragment:O1,samplers:{uWaves:4,uGround:8}})},flies:{mesh:nt(o,ra(),v(Mt(o,o.ARRAY_BUFFER,U),16,[{location:3,size:4,offset:0}])),program:t.program({vertex:N1,fragment:H1})},flat:ht(o,{width:1,height:1,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,data:new Uint8Array(4)}),even:ht(o,{width:1,height:1,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,data:new Uint8Array([32,0,0,255])})},b0=ir(),W0=lr(),M.forEach(c=>c.gpu()),K0.gpu(),O0=1,xt=!0},theme:ot,message(m){switch(m.type){case"state":cr(m.state,m.quick,m.back,m.fresh);break;case"palette":_=m.palette||_,ot();break;default:}},hover(m,v){let c=m?Ke(m,v):null,g=Xn(c)?c:null;g!==i0&&(i0=g,xt=!0),m&&!c&&$n(m,v,z0)&&Math.hypot(z0[0]-C.x,z0[1]-C.z)>.035&&(Wt(z0[0],z0[1],1.6,-.0032),C.x=z0[0],C.z=z0[1])},tap(m,v){let c=Ke(m,v);Xn(c)?t.send({type:"take",cargo:c==="f"||c==="boat"?null:c}):!c&&$n(m,v,z0)&&Wt(z0[0],z0[1],2.6,-.02)},motion(){if(t.still){if(k=null,e0=null,w.start=-10,V.length){let{next:m}=V.pop();V.length=0,Je(m,!1,!1,!0)}N&&(N.u=N.plan.end),w.splashed=!0}xt=!0},update(m){let v=!!(k||N||e0&&$-e0.start<Bo);if(t.still||($+=m,k&&(k.u+=m*k.rate),N&&(N.u+=m)),N&&!N.told&&N.u>=N.plan.told&&(N.told=!0,t.send({type:"lost",state:N.state})),e0&&$-e0.start>=Bo&&(e0=null),!t.still&&$>U0&&or(),Wn(),L[0]=$,C0&&b0&&!t.still){vt=Math.min(3,vt+m/h1);let g=0;for(;vt>=1;)vt-=1,g+=1;g&&(fr(),Zn(g))}else C0&&O0&&(b0?Zn(1):W0&&(ta(),o.bindFramebuffer(o.FRAMEBUFFER,null),o.enable(o.DEPTH_TEST),o.enable(o.CULL_FACE)));O0=0,(v||xt)&&t.shadowsMoved();let c=xt;return xt=!1,!t.still||v||c},draw(m){if(!C0)return;let v=m!=="shadow",c=m==="reflection";if(o.activeTexture(o.TEXTURE8),o.bindTexture(o.TEXTURE_2D,C0.groundMap),s.w.draw(m),s.g.draw(m),s.c.draw(m),i.draw(m),r.draw(m),l.forEach(E=>E.draw(m)),v){c||f.draw(m);let E=C0.ground.program.color,R=E.uniforms;o.useProgram(E.program),K0.bind(R),o.uniform3fv(R.uSoil,F.soil),o.uniform3fv(R.uMud,F.mud),o.uniform3fv(R.uSand,F.sand),o.uniform3fv(R.uStone,F.stone),o.uniform4fv(R.uWorn,y),rt(o,C0.ground.mesh)}if(h.draw(m),u.forEach(E=>E.draw(m)),d.draw(m),!v)return;K0.draw(m);let g=C0.reeds.program.color;if(o.useProgram(g.program),o.uniform1f(g.uniforms.uTime,t.still?0:$),o.uniform1f(g.uniforms.uWind,t.still?0:.25),o.uniform1f(g.uniforms.uLean,.2),o.uniform3fv(g.uniforms.uBase,F.reedBase),o.uniform3fv(g.uniforms.uTip,F.reedTip),o.uniform3fv(g.uniforms.uDry,F.reedDry),o.disable(o.CULL_FACE),rt(o,C0.reeds.mesh,Dn),o.enable(o.CULL_FACE),!c){let E=C0.water.program.color,R=E.uniforms;o.useProgram(E.program),o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,W0?W0.texture:C0.even),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,b0?b0.textures[b0.current]:C0.flat),L[1]=t.reflected?1:0,L[2]=W0?1:0,o.uniform4fv(R.uWater,L),o.uniform1f(R.uHasWaves,b0?1:0),o.uniform2f(R.uTexel,1/Qt,1/Zt),o.uniform3fv(R.uScatter,F.scatter),o.uniform3fv(R.uAbsorb,F.absorb),o.uniform3fv(R.uFoam,F.foam),o.uniform3fv(R.uSand,F.sand),o.uniform3fv(R.uMud,F.mud),o.uniform3fv(R.uStone,F.stone),o.uniform3fv(R.uWeed,F.weed),o.uniform3fv(R.uFirst,t.camera.first),rt(o,C0.water.mesh);let H=C0.lily.program.color;o.useProgram(H.program),o.uniform1f(H.uniforms.uHasWaves,b0?1:0),o.uniform2f(H.uniforms.uTexel,1/Qt,1/Zt),o.uniform1f(H.uniforms.uTime,t.still?0:$),o.uniform3fv(H.uniforms.uPad,F.pad),o.uniform3fv(H.uniforms.uPetal,F.petal),o.uniform3fv(H.uniforms.uHeart,F.heart),o.disable(o.CULL_FACE),rt(o,C0.lily.mesh,Ps.length),o.enable(o.CULL_FACE)}let p=C0.flies.program.color,q=t.dark;o.useProgram(p.program),o.uniform1f(p.uniforms.uTime,t.still?0:$),o.uniform1f(p.uniforms.uSize,q?.035:.014),o.uniform1f(p.uniforms.uBlink,q&&!t.still?1:0),o.uniform4f(p.uniforms.uColor,q?2.2:1,q?2.6:.98,q?.7:.9,q?0:.7),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o.depthMask(!1),o.disable(o.CULL_FACE),rt(o,C0.flies.mesh,Ln),o.enable(o.CULL_FACE),o.depthMask(!0),o.disable(o.BLEND)},overlay(m,v){nr(),I.screenWidth=m,I.screenHeight=v,A.draw(I)},resize(){xt=!0}}}export{J2 as camera,W1 as default,j2 as load};
