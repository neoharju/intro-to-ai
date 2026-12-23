import{a as Hn,b as U0,c as Yt,d as wt,e as at,f as Nn,g as Xt}from"./chunk-3IIG4VG5.js";import{a as tt,b as _n,c as Un,f as $t}from"./chunk-QT3SOE25.js";import{a as mo}from"./chunk-MQ6QIYLF.js";import{B as qn,i as At,j as Jo,n as xt,o as Ct,p as ut,q as Rn,r as j0,s as Z0,t as nt,v as Rt,w as Pn,x as uo}from"./chunk-NKX5VZJ7.js";var On="models/cabbage-8014aeaf.bin";var Gn="models/farmer-bf281d20.bin";var Wn="models/goat-e5b5f330.bin";var Kn="models/wolf-fe5b26d2.bin";var S0=["f","w","g","c"],Jn={f:"farmer",w:"wolf",g:"goat",c:"cabbage"},Se={f:8,w:4,g:2,c:1};var Re=15,P0=(t,e)=>t&Se[e]?1:0;function Pe(t){let e=P0(t,"f");return[["w","g"],["g","c"]].filter(([n,o])=>P0(t,n)!==e&&P0(t,o)!==e)}function jn(t){return Pe(t).map(([e,n])=>`the ${Jn[e]} eats the ${Jn[n]}`).join(" and ")||null}function Vn(t){if(jn(t))return[];let e=P0(t,"f");return[null,"w","g","c"].filter(n=>n===null||P0(t,n)===e).map(n=>{let o=t^Se.f^(n?Se[n]:0);return{cargo:n,next:o,problem:jn(o)}})}var Vo=2*Math.PI,$o=t=>Math.min(1,Math.max(0,t)),Xn=t=>t*t*(3-2*t),M0=(t,e,n)=>Xn($o((n-t)/(e-t))),Qt=(t,e,n,o)=>o<e?M0(t,e,o):1-M0(e,n,o),$n=t=>t-Vo*Math.round(t/Vo),Ft=7,Do=.72,jo=3,Ns={w:.6,g:.5},Os={w:.54,g:.45},Gs=[[1.83,1.05],[1.68,.79],[1.665,.56],[1.785,.425]],Ws=[[1.77,-.03],[1.68,.38],[1.69,.77]],Ks=[[1.86,-.2],[1.915,.005]],qe=.55,Yn=.09,Js=.16;function js(t){let e=[],n=c=>t[Math.min(t.length-1,Math.max(0,c))];for(let c=0;c<t.length-1;c++){let[l,a,i,h]=[n(c-1),n(c),n(c+1),n(c+2)];for(let u=0;u<16;u++){let d=u/16;e.push([0,1].map(v=>.5*(2*a[v]+(i[v]-l[v])*d+(2*l[v]-5*a[v]+4*i[v]-h[v])*d*d+(3*a[v]-l[v]-3*i[v]+h[v])*d*d*d)))}}e.push(n(t.length-1));let o=[0];for(let c=1;c<e.length;c++)o.push(o[c-1]+Math.hypot(e[c][0]-e[c-1][0],e[c][1]-e[c-1][1]));let s=c=>{let l=1;for(;l<o.length-1&&o[l]<c;)l+=1;let a=$o((c-o[l-1])/Math.max(1e-6,o[l]-o[l-1]));return[0,1].map(i=>e[l-1][i]+(e[l][i]-e[l-1][i])*a)},r=o[o.length-1];return[r,c=>{let[l,a]=s(c),[i,h]=s(Math.max(0,c-.04)),[u,d]=s(Math.min(r,c+.04));return[l,a,Math.atan2(u-i,d-h)]}]}function _e(t,[e,n],o,s,r,c){let[l,a]=js([[e,n],...s]),i=c+1.25*l/Ns[t],h=a(l),u=Math.atan2(r[0]-h[0],r[1]-h[1]);return{end:i,yaw:u,at:[h[0],h[1]],walk(d,v){let M=$o((d-c)/(i-c)),k=l*(.75*M+.25*Xn(M)+.12*Math.sin(Vo*M)*-.5),[T,I,B]=a(k),b=M0(c-.25,c+.45,d),y=M0(i-.45,i+.05,d),S=o+$n(B-o)*b;v.x=T,v.z=I,v.yaw=S+$n(u-S)*y,v.walk=Math.min(M0(c-.2,c+.15,d),1-M0(i-.2,i+.1,d)),v.phase=k/Os[t]*Vo}}}function Qn(t,e,n,o){let s=b=>b.map(([y,S])=>[t*y,S]),r=!!e.w,l=!!e.c?_e("g",e.g,n,s(Gs),e.c,.45):null,a=l?l.end+.4:0,i=l?Math.hypot(e.c[0]-l.at[0],e.c[1]-l.at[1]):0,h=l?[l.at[0]+Math.sin(l.yaw)*.14,l.at[1]+Math.cos(l.yaw)*.14]:[e.g[0]+Math.sin(n)*.17,e.g[1]+Math.cos(n)*.17],u=null,d=1/0;if(r){let b=s(l?Ks:Ws),y=_e("w",e.w,n,b,h,0);u=_e("w",e.w,n,b,h,Math.max(.55,a+jo*Do-y.end-.2)),d=u.end+.12}let v=l?{yaw:l.yaw,at:l.at}:{yaw:n,at:e.g},M=d+.3,k=M+.72,T=r&&(u.at[0]-v.at[0])*Math.cos(v.yaw)-(u.at[1]-v.at[1])*Math.sin(v.yaw)>0?1:-1,I=a+(r?jo:Ft)*Do,B={w(b,y){u.walk(b,y);let S=Qt(d-.16,d+.12,d+.85,b);y.prowl=M0(u.end-2.2,u.end-1.2,b)*(1-M0(d+.5,d+1.2,b)),y.lunge=S,y.jaws=Qt(d-.22,d-.02,d+.1,b)*.6-M0(d,d+.1,b)*(1-M0(d+.5,d+.8,b))*.12,y.shake=M0(d+.1,d+.2,b)*(1-M0(d+.45,d+.6,b)),y.sniff=Qt(k+.35,k+.9,k+2.4,b),y.x+=Math.sin(y.yaw)*(.09*S-.05*M0(d+.5,d+1.1,b)),y.z+=Math.cos(y.yaw)*(.09*S-.05*M0(d+.5,d+1.1,b)),y.notice=M0(0,.4,b)*(1-M0(u.end-2.4,u.end-1.6,b))},g(b,y){if(l){l.walk(b,y);let D=Math.min((r?jo:Ft)-1e-6,Math.max(0,(b-a)/Do)),w=D%1,F=b>a&&b<I?1:0,[E,U]=[o[Math.max(0,Math.floor(D)-1)],o[Math.floor(D)]],H=M0(0,.18,w),C=1-F*H*(1-M0(.3,.5,w));y.graze=M0(l.end-.15,a,b)*(1-M0(I,I+.6,b)),y.low=(D/Ft)**.8,y.aim=-(E[0]+(U[0]-E[0])*H),y.reach=i-(E[2]+(U[2]-E[2])*H)-.022*C,y.height=E[1]+(U[1]-E[1])*H+.02*C,y.gape=F*Qt(0,.17,.3,w),y.tug=F*Qt(.26,.42,.66,w),y.chew=Math.max(F*M0(.5,.62,w),M0(I,I+.4,b))*(1-M0(d-.1,d,b)),y.x+=Math.sin(y.yaw)*.035*y.low*y.graze,y.z+=Math.cos(y.yaw)*.035*y.low*y.graze}if(!r)return;let S=$o((b-M)/(k-M)),q=Math.max(0,b-k),N=b>k?.09*Math.exp(-7*q)*Math.abs(Math.sin(14*q)):0,K=Math.min(1.53,Math.PI/2*S**2.3)-N;y.startle=Qt(d-.55,d-.2,M+.3,b),y.away=T,y.graze*=1-M0(d-.5,d-.15,b),y.buckle=Qt(d,d+.25,k,b),y.fall=T*Math.max(0,K),y.slump=M0(k-.1,k+.45,b);let z=Yn*(1-Math.cos(K))+qe*Math.sin(K)*(1-.12*S);y.aside=-T*z,y.sunk=Math.max(qe*Math.cos(K)+Yn*Math.sin(K),Js)-qe},c(){}};return{end:r?k+2.6:I+.8,told:r?k+.25:a+2.2*Do,pose:(b,y,S)=>B[b](y,S),eaten(b){if(!l||b<=a)return 0;let y=Math.min(r?jo:Ft,(b-a)/Do),S=Math.floor(y);return S+(y>S?M0(.2,.32,y-S):0)},from:l?Math.atan2(l.at[0]-e.c[0],l.at[1]-e.c[1]):0}}var Ue=(t,e)=>e.map(n=>Math.max(t,((t*(2.0404*n-.3324)-4.7951*n+.6417)*t+2.7552*n+.6903)*t));function Yo(t,e,n){let o=Math.imul(t,374761393)+Math.imul(e,668265263)+Math.imul(n,1274126177);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296}function v0(t,e,n){let o=Math.floor(t),s=Math.floor(e),r=Math.floor(n),c=t-o,l=e-s,a=n-r,i=c*c*(3-2*c),h=l*l*(3-2*l),u=a*a*(3-2*a),d=(M,k,T)=>M+(k-M)*T,v=M=>d(d(Yo(o,s,M),Yo(o+1,s,M),i),d(Yo(o,s+1,M),Yo(o+1,s+1,M),i),h);return d(v(r),v(r+1),u)*2-1}function He(t){let e=t.reduce((c,l)=>c+l.positions.length/3,0),n=new(e>65535?Uint32Array:Uint16Array)(t.reduce((c,l)=>c+l.indices.length,0)),o=(c,l,a)=>{if(!t.some(u=>u[c]))return null;let i=new Float32Array(e*l).fill(a),h=0;return t.forEach(u=>{u[c]&&i.set(u[c],h*l),h+=u.positions.length/3}),i},s=0,r=0;return t.forEach(c=>{for(let l=0;l<c.indices.length;l++)n[r+l]=c.indices[l]+s;s+=c.positions.length/3,r+=c.indices.length}),{positions:o("positions",3,0),normals:o("normals",3,0),indices:n,extra:o("extra",t[0].extra.length/(t[0].positions.length/3),0),skin:o("skin",4,1),flow:o("flow",3,0),open:o("open",1,1),dense:o("dense",1,0)}}var Oe=.4,Io=.02,H0=1024,Vs=[[-.01,1,1.5,.14,.0034],[-.002,.6,1.2,.19,.0046],[.008,.32,.98,.23,.0056],[.034,.18,.8,.255,.0056],[.084,.26,.7,.225,.0048],[.142,.36,.64,.17,.0039],[.2,.42,.6,.115,.0031],[.252,.44,.56,.07,.0024]],Zn=.0025,Ne=160;function $s(t){let e=mo(t),n=[],o=.004,s=new Uint16Array(Ne*Ne),r=[[],[],[],[]],c=0;function l([u,d,v,M,k,T,I,B]){let b=Math.max(3,Math.round(k/o)),y=[99,13,6.5,99][I],S=++c,q=I?D=>1-.97*D:D=>(.55+.45*Math.exp(-D*6))*(1-.72*D),N=y*(.7+.6*e()),K=e()<.5?1:-1,z=v;for(let D=0;D<b;D++){let w=D/b;z+=(T(w)-z)*.14+e.normal()*(I?.04:.006);let F=u+Math.sin(z)*o,E=d+Math.cos(z)*o,U=M*q(w),H=Math.floor((E+Io)/Zn)*Ne+Math.floor((F+Oe/2)/Zn),C=s[H];if(n.push(u,d,F,E,U,M*q((D+1)/b)),I>1&&C&&C!==S&&(C!==B||D>5))return;if(s[H]=s[H]||S,u=F,d=E,I&&I<3&&D>N){let _=K*(.75+.35*e()),r0=z;r[I+1].push([u,d,z+_,U*(I===1?.46:.6),(I===1?.13:.06)*(.6+.8*e())*(1-.4*w),X=>r0+_*(1-.35*X),I+1,S]),z-=K*.13,K=-K,N=D+y*(.7+.6*e())}}}l([0,-Io,0,.0125,.37,u=>.05*Math.sin(u*5),0,0]);let a=n.slice(),i=u=>a[Math.min(a.length-6,6*Math.max(0,Math.round((u+Io)/o)))];[1,-1].forEach(u=>{Vs.forEach(([d,v,M,k,T])=>{let I=d+(u<0?.015:0)+.006*e(),B=.92+.16*e();r[1].push([i(I)+u*.002,I,u*v,T,k*(.92+.16*e()),b=>u*(v+(M*B-v)*b),1,1])})});let h=0;return r.forEach((u,d)=>{h=d===3?n.length/6:h;for(let v=0;v<u.length;v++)l(u[v])}),{strokes:new Float32Array(n),coarse:h}}var Ge=`
const float PIECE = ${Oe.toFixed(3)};
const float BELOW = ${Io.toFixed(3)};
`,Ys=`${tt}
in vec2 vUv;
layout(location = 0) out vec4 outColor;
uniform float uHead;
${Ge}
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
`,Xs=`${tt}
layout(location = 0) in vec4 aEnds;
layout(location = 1) in vec2 aWidths;
out vec2 vPoint;
flat out vec4 vEnds;
flat out vec2 vWidths;
${Ge}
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
`,Qs=`${tt}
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
`,Zs=`${tt}
in vec2 vUv;
layout(location = 0) out vec4 outColor;
uniform sampler2D uHeights;
${Ge}
float height(vec2 uv) {
  vec3 h = textureLod(uHeights, uv, 0.0).rgb;
  return (mix((h.r - 0.5), 0.0, 0.6 * h.b) + h.g) * 12.0;
}

void main() {
  vec2 e = 1.0 / vec2(${2*H0}.0, ${H0}.0);
  float texel = PIECE * 1000.0 / ${H0}.0;
  vec2 slope = vec2(height(vUv + vec2(e.x, 0.0)) - height(vUv - vec2(e.x, 0.0)), height(vUv + vec2(0.0, e.y)) - height(vUv - vec2(0.0, e.y))) / (2.0 * texel);
  vec3 h = textureLod(uHeights, vUv, 0.0).rgb;

  outColor = vec4(clamp(slope * 0.5 + 0.5, 0.0, 1.0), h.b, h.r);
}
`;function ta(t,e=3){let{gl:n,caps:o}=t,{strokes:s,coarse:r}=$s(e),c=nt(n,o.floatTargets?{width:2*H0,height:H0,internalFormat:n.RGBA16F,format:n.RGBA,type:n.HALF_FLOAT,filter:n.NEAREST}:{width:2*H0,height:H0,internalFormat:n.RGBA8,format:n.RGBA,type:n.UNSIGNED_BYTE,filter:n.NEAREST}),l=nt(n,{width:2*H0,height:H0,internalFormat:n.RGBA8,format:n.RGBA,type:n.UNSIGNED_BYTE,filter:n.LINEAR_MIPMAP_LINEAR}),a=[Rt(n,c),Rt(n,l)],i=ut(n,n.ARRAY_BUFFER,s),h=Rn(n,[{buffer:i,location:0,size:4,stride:24,offset:0,divisor:1},{buffer:i,location:1,size:2,stride:24,offset:16,divisor:1}]),u=n.createVertexArray(),d=[xt(n,$t,Ys),xt(n,Xs,Qs),xt(n,$t,Zs,{uHeights:15})].map(M=>Ct(n,M)),v=n.getExtension("EXT_texture_filter_anisotropic");return n.disable(n.DEPTH_TEST),n.disable(n.CULL_FACE),n.disable(n.BLEND),n.bindFramebuffer(n.FRAMEBUFFER,a[0]),[1,0].forEach((M,k)=>{n.viewport(k*H0,0,H0,H0),n.useProgram(d[0].program),n.uniform1f(d[0].uniforms.uHead,M),n.bindVertexArray(u),n.drawArrays(n.TRIANGLES,0,3)}),n.enable(n.BLEND),n.blendEquation(n.MAX),n.useProgram(d[1].program),n.bindVertexArray(h),[r,s.length/6].forEach((M,k)=>{n.viewport(k*H0,0,H0,H0),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,M)}),n.blendEquation(n.FUNC_ADD),n.disable(n.BLEND),n.viewport(0,0,2*H0,H0),n.bindFramebuffer(n.FRAMEBUFFER,a[1]),n.useProgram(d[2].program),n.activeTexture(n.TEXTURE15),n.bindTexture(n.TEXTURE_2D,c),n.bindVertexArray(u),n.drawArrays(n.TRIANGLES,0,3),n.bindTexture(n.TEXTURE_2D,l),n.generateMipmap(n.TEXTURE_2D),v&&n.texParameterf(n.TEXTURE_2D,v.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),n.bindTexture(n.TEXTURE_2D,null),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindVertexArray(null),a.forEach(M=>n.deleteFramebuffer(M)),d.forEach(M=>n.deleteProgram(M.program)),n.deleteVertexArray(h),n.deleteVertexArray(u),n.deleteBuffer(i),n.deleteTexture(c),n.enable(n.DEPTH_TEST),n.enable(n.CULL_FACE),l}var tr=[0,.131,0],or=.117,er=1.07,Xo=.2,oa=[[.02,.245,.085,.066],[-.07,.19,.095,.062],[.075,.175,.09,.066],[0,.16,.085,.074],[-.05,.255,0,.092],[.075,.235,-.02,.098],[-.01,.215,-.075,.118]];var nr=`
uniform sampler2D uLeaf;

const vec4 BITE[${Ft}] = vec4[](${oa.map(t=>`vec4(${t.map(e=>e.toFixed(4)).join(", ")})`).join(", ")});
const vec3 HEAD = vec3(${tr.map(t=>t.toFixed(4)).join(", ")});

float torn(vec3 d) {
  return 0.075 * (sin(d.x * 7.0 + 1.3) * sin(d.y * 6.0 + 0.4) + 0.6 * sin(d.z * 11.0 + d.y * 9.0));
}

// How far a point is outside the bites taken so far (negative within one), but for bite 'but'; the bites cut a leaf that
// stands off the head as if they were larger.
float bitten(vec3 p, float grown, int but) {
  float taken = uColor[15].r;
  float d = 1.0;

  for (int k = 0; k < ${Ft}; k++) {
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
    vec3 q = (vLocal - HEAD) / vec3(1.0, ${er.toFixed(3)}, 1.0);
    float r = length(q);

    if (vSkin.x >= taken || r > ${(or-.006).toFixed(4)} || bitten(vLocal, 1.0, int(vSkin.x + 0.5)) < 0.0) {
      discard;
    }

    // Layer on layer of leaves, pale green outside and cream within, wavy, with a gap here and there, round the stalk,
    // which is white and sends out a rib into the leaves.
    vec3 up = vec3(0.0, ${Math.cos(Xo).toFixed(4)}, ${(-Math.sin(Xo)).toFixed(4)});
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
    float cut = 1.0 - smoothstep(0.012, 0.016, dot(vLocal - HEAD, vec3(0.0, ${Math.cos(Xo).toFixed(4)}, ${(-Math.sin(Xo)).toFixed(4)})) + HEAD.y);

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
`;var Qo={bites:oa.map(([t,e,n])=>[t,e,n]),create(t,e){let{gl:n}=t,o=null,s=U0(t,e,{twoSided:!0,skin:nr,coat:!0,samplers:{uLeaf:10},bind(){n.activeTexture(n.TEXTURE10),n.bindTexture(n.TEXTURE_2D,o)}}),{draw:r,gpu:c,scale:l}=s,a=[1,1,1],i=0;return s.skeleton([[1,0,[0,0,0]],[2,1,[0,0,0]]]),s.scale=(h,u,d)=>{a.splice(0,3,h,u,d),l(h,u,d)},s.gpu=()=>{c(),o=ta(t)},s.bite=(h,u=0)=>{i=h,s.material(15,{color:[h,Math.cos(u),Math.sin(u)]}),s.pose(2,0,u,0)},s.draw=h=>{if(h==="shadow"&&i>0){let u=i/Ft;l(a[0]*(1-.3*u),a[1]*(1-.66*u),a[2]*(1-.3*u)),r(h),l(...a)}else r(h)},s.bite(0),s},dress(t,e){let n=e?.9:1;t.material(0,{color:[n,n,n],roughness:.36}),t.material(1,{color:[n,n,n],roughness:.45}),t.material(2,{color:[n,n,n],roughness:.42}),t.material(3,{color:[.62*n,.72*n,.36*n],roughness:.6})}};var gt=uo(1,22,14);var s0=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],o0=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],V0=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],$0=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],A0=t=>o0(t,1/(Math.hypot(...t)||1)),V=(t,e,n)=>[t[0]+(e[0]-t[0])*n,t[1]+(e[1]-t[1])*n,t[2]+(e[2]-t[2])*n],Zo=t=>[-t[0],t[1],t[2]],dt=t=>Math.min(1,Math.max(0,t)),A=(t,e,n)=>{let o=dt((n-t)/(e-t));return o*o*(3-2*o)};var te=1.8;function oe([t,e,n],o,s){let r=[o-t*t*o,-e*t*o,-n*t*o],c=Math.hypot(...r),[l,a,i]=r.map(v=>v/c),h=[(e*i-n*a)*o,(n*l-t*i)*o,(t*a-e*l)*o],u=Math.cos(s),d=Math.sin(s);return[[t,e,n],[l*u+h[0]*d,a*u+h[1]*d,i*u+h[2]*d],[h[0]*u-l*d,h[1]*u-a*d,h[2]*u-i*d]]}var g0={length:1.7,beam:.55,sheer:.17,rise:.12,keel:-.24,rocker:.25,thickness:.025,floor:-.143},y0={seat:.5,oarlocks:.8,near:1.25,cabbage:.12,cargo:1,lift:.1};function po(t){return g0.beam*Math.max(0,1-Math.abs(t)**2.4)**.62}function Zt(t,e,n){let{length:o,sheer:s,rise:r,keel:c,rocker:l}=g0,a=Math.max(0,po(t)-n),i=s+r*t*t,h=c*(1-l*t*t)+n;return[o*t,i-(i-h)*Math.sin(e)**1.5,a*Math.cos(e)]}function ar(t){return Math.max(0,po(t/g0.length)-g0.thickness)}function ee(t,e){let n=y0.oarlocks/g0.length;return[e*y0.oarlocks,g0.sheer+g0.rise*n*n+y0.lift,t*po(n)]}function sr(t,e){let{sheer:n,rise:o,keel:s,rocker:r,thickness:c}=g0,l=n+o*t*t,a=(l-e)/(l-s*(1-r*t*t)-c);return a>=1?0:Math.max(0,po(t)-c)*Math.cos(Math.asin(Math.max(0,a)**(1/1.5)))}function rr(){let t=ne(),e=40,n=[];for(let o=0;o<=e;o++){let s=-1.4+2.8*o/e,r=sr(s/g0.length,g0.floor)*.97,c=g0.floor,l=g0.floor-.012;n.push([t.vertex([s,c,r],[0,1,0]),t.vertex([s,c,-r],[0,1,0]),t.vertex([s,c,r],[0,0,1]),t.vertex([s,l,r],[0,0,1]),t.vertex([s,c,-r],[0,0,-1]),t.vertex([s,l,-r],[0,0,-1])])}for(let o=0;o<e;o++){let[s,r]=[n[o],n[o+1]];t.quad(s[0],r[0],r[1],s[1],[0,1,0]),t.quad(s[2],r[2],r[3],s[3],[0,0,1]),t.quad(s[4],r[4],r[5],s[5],[0,0,-1])}return t.geometry()}function ne(){let t=[],e=[],n=[];return{vertex(o,s){return t.push(o[0],o[1],o[2]),e.push(s[0],s[1],s[2]),t.length/3-1},quad(o,s,r,c,l){let a=k=>[t[k*3],t[k*3+1],t[k*3+2]],[i,h,u]=[a(o),a(s),a(r)],d=[h[0]-i[0],h[1]-i[1],h[2]-i[2]],v=[u[0]-i[0],u[1]-i[1],u[2]-i[2]],M=[d[1]*v[2]-d[2]*v[1],d[2]*v[0]-d[0]*v[2],d[0]*v[1]-d[1]*v[0]];M[0]*l[0]+M[1]*l[1]+M[2]*l[2]>=0?n.push(o,s,r,o,r,c):n.push(o,r,s,o,c,r)},geometry(){return{positions:new Float32Array(t),normals:new Float32Array(e),indices:t.length/3>65535?new Uint32Array(n):new Uint16Array(n),extra:null}}}}function ea(t,e){let s=ne(),r=[],c=.001;for(let l=0;l<=56;l++){let a=-1+2*l/56,i=[];for(let h=0;h<=18;h++){let u=Math.PI*h/18,d=Zt(a,u,t),v=Zt(Math.min(1,a+c),u,t).map((b,y)=>b-Zt(Math.max(-1,a-c),u,t)[y]),M=Zt(a,u+c,t).map((b,y)=>b-Zt(a,u-c,t)[y]),k=[M[1]*v[2]-M[2]*v[1],M[2]*v[0]-M[0]*v[2],M[0]*v[1]-M[1]*v[0]],T=(g0.sheer+g0.keel)/2,I=[0,d[1]-T,d[2]],B=Math.hypot(...k)||1;k=k.map(b=>b/B),k[1]*I[1]+k[2]*I[2]<0===e&&(k=k.map(b=>-b)),i.push({index:s.vertex(d,k),n:k})}r.push(i)}for(let l=0;l<56;l++)for(let a=0;a<18;a++){let i=r[l][a],h=i.n;s.quad(i.index,r[l+1][a].index,r[l+1][a+1].index,r[l][a+1].index,h)}return s.geometry()}function cr(){let e=ne();return[0,Math.PI].forEach(n=>{let o=null;for(let s=0;s<=56;s++){let r=-1+2*s/56,c=e.vertex(Zt(r,n,0),[0,1,0]),l=e.vertex(Zt(r,n,g0.thickness),[0,1,0]);o&&e.quad(o[0],c,l,o[1],[0,1,0]),o=[c,l]}}),e.geometry()}var Je={mesh(){let{length:t,sheer:e,rise:n,keel:o,rocker:s}=g0,r=i=>{let h=[];for(let u=0;u<=24;u++){let d=-.96+1.92*u/24;h.push([t*d,e+n*d*d+.012,i*(po(d)+.008)])}return at(h,h.map(()=>.016),8)},c=i=>{let h=ar(i)*.92;return[Pn(.11,.016,h,.012,2),{at:[i,g0.floor+.285,0]},[0,1]]},l=[[ea(0,!0),{},[0,0]],[ea(g0.thickness,!1),{},[0,1]],[cr(),{},[0,3]],[r(1),{},[0,3]],[r(-1),{},[0,3]],[rr(),{},[0,2]],c(y0.seat),c(-y0.seat)];[-1,1].forEach(i=>{l.push([at([[i*t,o*(1-s),0],[i*(t+.025),e+n+.035,0]],[.024,.02],8),{},[0,3]])});let a=[];for(let i=0;i<=16;i++){let h=-.97+1.94*i/16;a.push([t*h,o*(1-s*h*h)-.01,0])}return l.push([at(a,a.map(()=>.02),6),{},[0,3]]),[-1,1].forEach(i=>[-1,1].forEach(h=>{let[u,d,v]=ee(h,i);l.push([at([[u,d-y0.lift,v],[u,d-.008,v]],[.012,.012],6),{},[0,4]],[Nn(.024,.006,16,6),{at:[u,d,v],turn:[0,0,Math.PI/2]},[0,4]])})),wt(l)},lid(){let e=ne(),n=null;for(let o=0;o<=56;o++){let s=-1+2*o/56,r=g0.sheer+g0.rise*s*s-.012,c=Math.max(0,po(s)-g0.thickness),l=e.vertex([g0.length*s,r,c],[0,1,0]),a=e.vertex([g0.length*s,r,-c],[0,1,0]);n&&e.quad(n[0],l,a,n[1],[0,1,0]),n=[l,a]}return wt([[e.geometry(),{},[0,0]]])}},na={mesh(){return wt([[at([[0,0,-.74],[0,0,-.6]],[.02,.02],10),{},[0,1]],[at([[0,0,-.6],[0,0,.3],[0,0,1.22]],[.022,.024,.019],10),{},[0,0]],[at([[0,0,-.06],[0,0,.09]],[.028,.028],10),{},[0,1]],[gt,{at:[0,0,1.43],scale:[.01,.078,.25]},[0,0]]])}},je={joints:{tail:[0,0,-.07,0,1,0]},mesh(){let e=[[Yt([[0,-.085],[.012,-.075],[.026,-.045],[.032,-.005],[.028,.035],[.017,.065],[0,.085]],18,1.2),{scale:[.72,1,1],turn:[Math.PI/2,0,0]},[0,0]],[gt,{at:[0,-.011,.004],scale:[.02,.02,.064]},[0,1]],[gt,{at:[0,.017,-.098],scale:[.004,.028,.017],turn:[.65,0,0]},[1,2]],[gt,{at:[0,-.017,-.098],scale:[.004,.028,.017],turn:[-.65,0,0]},[1,2]],[gt,{at:[0,.031,-.004],scale:[.003,.016,.03],turn:[-.35,0,0]},[0,2]]];return[1,-1].forEach(n=>{e.push([gt,{at:[.021*n,-.012,.028],scale:[.013,.003,.016],turn:[0,0,.5*n]},[0,2]],[gt,{at:[.0175*n,.007,.052],scale:.0058},[0,3]])}),wt(e)}};function aa(){let n=[0,.012,0],o=[0,1,0],s=[];for(let h=0;h<=30;h++){let u=.275+h/30*(2*Math.PI-.55),d=Math.sin(u),v=Math.cos(u);n.push(d*.86,.008,v*.86,d,.05,v),o.push(0,1,0,-d*.35,.94,-v*.35)}for(let h=0;h<30;h++){let u=1+h*2,d=u+2;s.push(0,u,d,u,u+1,d,d,u+1,d+1)}let r={positions:new Float32Array(n),normals:new Float32Array(o),indices:new Uint16Array(s)},c=Xt(.42,.13,-.45,-.25,0,4,3).sheet,l=Xt(.34,.11,-.5,-.25,0,4,3).sheet,a=[.12,.03,-.16],i=[[r,{},[0,0]],[gt,{at:[a[0],.09,a[2]],scale:[.08,.06,.08]},[2,0]]];for(let h=0;h<8;h++)i.push([c,{at:a,turn:[1.05,h/8*2*Math.PI,0]},[1,0]]);for(let h=0;h<6;h++)i.push([l,{at:a,turn:[.5,h/6*2*Math.PI+.4,0]},[1,0]]);return wt(i)}var ir=[0,.25,.5,.75,1],lr=[0,.3,1],vo=24,fr=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aRoot;
layout(location = 4) in vec4 aSkin;
layout(location = 5) in vec4 aFlow;
layout(location = 6) in vec4 aLight;
layout(location = 7) in vec4 aDark;
layout(location = 8) in vec4 aHang;
${Hn}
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
`,hr=`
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
`;function sa(t){let e=t.flatMap(o=>[-1,o,0,1,o,0]),n=t.slice(1).flatMap((o,s)=>[0,1,2,1,3,2].map(r=>s*2+r));return{positions:new Float32Array(e),normals:new Float32Array(e.length),indices:new Uint16Array(n),extra:null}}function ur(t){let e=t;return()=>{e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}var dr=(t,e)=>{let n=Math.round(t.extra[e*4]);return{bones:n,bone:t.extra[e*4+2]>.5?n>>4:n&15,weight:t.extra[e*4+2],material:Math.round(t.extra[e*4+1])&15}},ra=(t,e)=>{let n=Ue(e,t.map(o=>Math.min(.94,o/2.6)));return t.map((o,s)=>o*n[s])};function mr(t,e,n){let[o,s,r]=[e[n]*3,e[n+1]*3,e[n+2]*3],c=[t[s]-t[o],t[s+1]-t[o+1],t[s+2]-t[o+2]],l=[t[r]-t[o],t[r+1]-t[o+1],t[r+2]-t[o+2]];return Math.hypot(c[1]*l[2]-c[2]*l[1],c[2]*l[0]-c[0]*l[2],c[0]*l[1]-c[1]*l[0])/2}function*xo(t,e,n,o=1,s=0){let r=ur(o),{positions:c,normals:l,indices:a,dense:i,open:h}=t,u=a.length/3,d=new Float64Array(u+1);for(let w=0;w<u;w++){let F=i[a[w*3]]+i[a[w*3+1]]+i[a[w*3+2]];d[w+1]=d[w]+(F>0?mr(c,a,w*3)*F:0)}let v=new Uint32Array(n);for(let w=0,F=0;w<n;w++){let E=(w+r())/n*d[u];for(;F<u-1&&d[F+1]<E;)F+=1;v[w]=F}for(let w=n-1;w>0;w--){let F=Math.floor(r()*(w+1)),E=v[w];v[w]=v[F],v[F]=E}let M=w=>{let F=v[w]*3;for(let E=0;E<8;E++){let U=Ve(w,o+101*(E+1)),H=Math.sqrt(U(1)),C=[1-H,H*(1-U(2)),H*U(2)],_=Q=>[0,1,2].map(l0=>Q[a[F]*3+l0]*C[0]+Q[a[F+1]*3+l0]*C[1]+Q[a[F+2]*3+l0]*C[2]),r0=_(c),X=_(l),u0=Math.hypot(...X)||1,t0=X.map(Q=>Q/u0),{bones:h0,bone:w0,weight:F0,material:T0}=dr(t,a[F+(C[0]>C[1]&&C[0]>C[2]?0:C[1]>C[2]?1:2)]),L0=e(r0,t0,w0,T0);if(L0){if(h){let Q=C[0]*h[a[F]]+C[1]*h[a[F+1]]+C[2]*h[a[F+2]];L0.light=ra(L0.light,Q),L0.dark=ra(L0.dark,Q)}return{place:r0,out:t0,s:L0,bones:h0,weight:F0,under:U(3)<L0.under}}}return null},k=[];for(let w=0;w<n;w+=12)k.push(M(w)),w%768===0&&(yield);let T=k.filter(w=>w).map(({place:w,out:F,s:E})=>({place:w,out:F,length:E.length*(.85+.35*r()),flow:pr(E.flow,F,(r()-.5)*2*E.stray),tone:r(),rise:.6+.8*r(),curl:r()-.5,plain:E.plain})),I=T.filter((w,F)=>F%5===0&&!w.plain).map(({...w})=>w);for(let w=0;w<T.length;w++){let F=T[w];if(!F.plain&&Ve(w,o+1)(0)<.7){let E=1/0;for(let U of I){let H=ca(U.place,F.place,F.flow);H<E&&(E=H,F.tone=U.tone)}}w%64===0&&(yield)}let B=.04,b=[0,1,2].map(w=>T.reduce((F,E)=>Math.min(F,E.place[w]),1/0)-B),y=[0,1,2].map(w=>Math.floor((T.reduce((F,E)=>Math.max(F,E.place[w]),-1/0)-b[w])/B)+2),S=w=>w.map((F,E)=>Math.min(y[E]-2,Math.max(1,Math.floor((F-b[E])/B)))),q=new Int32Array(y[0]*y[1]*y[2]).fill(-1),N=new Int32Array(T.length);T.forEach(({place:w},F)=>{let[E,U,H]=S(w),C=E+y[0]*(U+y[1]*H);N[F]=q[C],q[C]=F});let K=new Float32Array(n*vo);function z(w){let F=w%12?M(w):k[w/12];if(!F)return;let{place:E,out:U,s:H,bones:C,weight:_,under:r0}=F,[X,u0,t0]=S(E),{flow:h0}=H,w0=null,F0=1/0,T0=1/0;for(let N0=0;N0<27;N0++){let i0=X+N0%3-1+y[0]*(u0+Math.floor(N0/3)%3-1+y[1]*(t0+Math.floor(N0/9)-1));for(let ft=q[i0];ft>=0;ft=N[ft]){let ht=T[ft],et=ca(ht.place,E,h0);et<T0&&ht.out[0]*U[0]+ht.out[1]*U[1]+ht.out[2]*U[2]>.5&&(T0=Math.max(et,F0),et<F0&&(T0=F0,F0=et,w0=ht))}}let L0=Math.min(.92,Math.max(.08,H.mean)),Q=Ve(w,o),l0=H.length*(.8+.4*Q(1)),bt=h0,{light:C0,dark:c0,lift:m0}=H,_0=H.width*(.75+.5*Q(2)),Y0=Q(3),Wo=.3*(Q(4)-.5);if(w0){let N0=H.clump*Math.min(1,Math.max(0,1.8-F0/l0)),i0=Math.min(1,Math.max(0,(F0/Math.max(T0,1e-6)-.45)/.55));bt=mt(h0.map((et,B0)=>et+((w0.place[B0]+w0.flow[B0]*w0.length-E[B0])/l0-et)*N0),U);let ft=H.plain?.45:.8;Y0=Y0<ft?w0.tone:(Y0-ft)/(1-ft),m0*=w0.rise*(1-.35*i0),Wo+=.35*w0.curl;let ht=1-H.clump*.95*i0*i0;C0=C0.map(et=>et*ht),c0=c0.map(et=>et*ht)}let Et=Y0**(1/L0-1);if(r0){let N0=C0.map((i0,ft)=>(H.plain?.93:.62)*c0[ft]**(1-L0)*i0**L0);C0=N0,c0=N0,l0*=.72,m0*=.5,_0*=1.35,Et=1}else H.plain&&(C0=C0.map((N0,i0)=>c0[i0]**(1-Et)*N0**Et),c0=C0),Q(5)<.07&&(l0*=1.3,m0*=1.7,_0*=.55);K.set([...E,l0,...U,_0,...bt,Q(6),...C0,C,...c0,_,m0*(.8+.4*Q(7)),H.hang,Wo,Math.round(Et*63)*64+Math.round(L0*63)+Math.min(.98,H.deep)],w*vo)}let D={data:K,count:n,grown:0,grow(w){for(;D.grown<w;D.grown++)z(D.grown)}};for(;D.grown<Math.min(n,s);)D.grow(Math.min(n,s,D.grown+64)),yield;return D}function ca(t,e,n){let[o,s,r]=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],c=o*n[0]+s*n[1]+r*n[2];return Math.sqrt(Math.max(0,o*o+s*s+r*r-.86*c*c))}function Ve(t,e){return n=>{let o=Math.imul(t*8+n+e*65537,2654435761);return o=Math.imul(o^o>>>15,2246822519),o=Math.imul(o^o>>>13,3266489917),((o^o>>>16)>>>0)/4294967296}}function pr(t,e,n){let o=Math.cos(n),s=Math.sin(n),r=[t[0]*o+(e[1]*t[2]-e[2]*t[1])*s,t[1]*o+(e[2]*t[0]-e[0]*t[2])*s,t[2]*o+(e[0]*t[1]-e[1]*t[0])*s];return mt(r,e)}function mt(t,e){let n=t[0]*e[0]+t[1]*e[1]+t[2]*e[2],o=[t[0]-n*e[0],t[1]-n*e[1],t[2]-n*e[2]],s=Math.hypot(...o);return s>1e-4?o.map(r=>r/s):[0,-1,0]}var to=.16;function wo(t,e,n=e.count){let{gl:o}=t,s=null,r=1,c=!1;function l(a){let i=e.grown;i<a&&(e.grow(c?Math.min(a,i+800):a),o.bindBuffer(o.ARRAY_BUFFER,s.buffer),o.bufferSubData(o.ARRAY_BUFFER,i*vo*4,e.data,i*vo,(e.grown-i)*vo),e.grown<a&&t.redraw())}return{dim(a){r=a},gpu(){let a=ut(o,o.ARRAY_BUFFER,e.data),i={buffer:a,stride:vo*4,attributes:[3,4,5,6,7,8].map((h,u)=>({location:h,size:4,offset:u*16}))};s={buffer:a,near:j0(o,sa(ir),i),far:j0(o,sa(lr),i),program:t.program({vertex:fr,fragment:hr})}},draw(a,{place:i,scale:h,tilt:u,matrices:d,tint:v,flash:M,glow:k,rim:T}){let{program:I,uniforms:B}=s.program.color,{eye:b,projection:y}=t.camera,S=t.renderHeight*.5*y[5]*h[0]/Math.max(.1,Math.hypot(b[0]-i[0],b[1]-i[1],b[2]-i[2])),q=Math.min(1,Math.max(to,S/850))*(a==="reflection"?.34:1),N=Math.min(e.count,Math.ceil(n*q));l(N),c=c||a==="color";let K=Math.min(N,e.grown),z=S<150||a==="reflection";o.useProgram(I),o.uniform4fv(B.uPlace,i),o.uniform4fv(B.uScale,h),o.uniform2fv(B.uTilt,u),o.uniform4fv(B.uBones,d),o.uniform3fv(B.uTint,v),o.uniform1f(B.uFlash,M),o.uniform1f(B.uGlow,k),o.uniform3fv(B.uRim,T),o.uniform1f(B.uDim,r),o.uniform1f(B.uWide,Math.sqrt(n/K)*(z?1.08:1)),o.disable(o.CULL_FACE),o.enable(o.SAMPLE_ALPHA_TO_COVERAGE),Z0(o,z?s.far:s.near,K),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.enable(o.CULL_FACE)}}}var oo=.38,st=[Math.sin(oo),-Math.cos(oo),0],Mt=[Math.cos(oo),Math.sin(oo),0],Dt=[.185,1.415,-.01],Pt=s0(Dt,o0(st,.29)),go=s0(Pt,o0(st,.255)),Mo=[0,1.657,0],yo=[[1,0,[0,.95,0]],[2,1,[0,1.06,-.01],.06],[3,2,[0,1.5,-.005],.035],[4,2,Dt,.05],[5,4,Pt,.03],[6,2,Zo(Dt),.05],[7,6,Zo(Pt),.03],[8,1,[.092,.92,0],.05],[9,8,[.098,.49,.012],.035],[10,1,[-.092,.92,0],.05],[11,10,[-.098,.49,.012],.035],[12,9,[.1,.09,-.005],.02],[13,11,[-.1,.09,-.005],.02],[14,5,go,.015],[15,7,Zo(go),.015]],ae=(t,e)=>{let n=$0(e,t);return[Math.atan2(n[2],e[2]),-Math.asin(Math.max(-1,Math.min(1,t[2]))),Math.atan2(t[1],t[0])]};var la=t=>(e,n,o)=>s0(t,s0(o0(st,e),[Mt[0]*o,Mt[1]*o,n])),ai=la(Pt),si=la(go),vr=[0,0,1],ri=ae(Mt,vr);var Fi=2*Math.PI;var ki=Yt([[0,0],[.0088,0],[.0092,.0012],[.0082,.0026],[.0062,.002],[.0045,.0024],[0,.0029]],20,.5);var Ii=2*Math.PI;var $e={at:t=>s0(Mo,[.0318*t,0,.0655]),radius:.0121,axis:t=>A0([.03*t,-.03,1]),slant:.04},le={outer:.0142,inner:.0152,upper:.0036,lower:.0043,rows:[[-4e-4,1e-4,10],[3e-4,9e-4,10],[.0011,.0014,10],[.0011,.0014,11],[.0026,.0016,11],[.0043,.0014,11],[.0062,.0012,11],[.0082,.001,11]],laid:[[0],[0],[0],[0],[.3,2e-4],[.75,1e-4],[1,1e-4],[1,-.0012]]};var ma=([t,e,n])=>{let o=t/.0245;if(n<.074||o>=1)return 0;let s=-.0645+(.0082-.002*Math.exp(-((t/.0035)**2)))*(1-o*o),r=-.0648-.0092*(1-o*o);return A(9e-4,-9e-4,Math.max(e-s,r-e))},wr=([t,e,n],o)=>{let s=-.034-.03*A(.018,.074,n)+.05*A(.022,.012,n),r=-.08-.046*A(-.02,.04,n),c=n>.074?A(.017,.0215,t)+A(-.0755,-.0795,e)+.8*A(.0065,.003,t)*A(-.0735,-.076,e):1;return A(.004,-.004,e-s+o*.006)*A(-.006,.006,e-r+o*.007)*A(-.008,.002,n+o*.004)*Math.min(1,c)*(1-ma([t,e,n]))},gr=([t,e,n],o)=>n<.072?0:A(.0015,-.0015,e+.0462+.34*t+o*.002)*A(-.067,-.0635,e+.1*t)*A(.034,.029,t)*(1-.9*ma([t,e,n])),Mr=([t,e,n],o)=>A(-.074,-.066,e+.35*Math.max(0,t-.03)+o*.004)*A(.03,.022,n-.28*Math.max(0,e-.012)+o*.004)*Math.max(A(-.012,-.022,n),A(-.008,.002,e+o*.003))*A(.085,.07,e),yr=([t,e,n])=>{let o=(t-.011)/.037,s=.0172+.0056*Math.sin(Math.PI*Math.min(1,Math.max(0,o)*.78))-.0035*A(.62,1,o);return n<.04?0:A(-.04,.05,o)*A(1.03,.9,o)*Math.exp(-(((e-s)/(.0038-.0018*dt(o)))**4))},br=t=>[Math.abs(t[0]),t[1]-Mo[1],t[2]-Mo[2]],Er=t=>v0(t[0]*150,t[1]*150,t[2]*150);var Ar=[[.26,.15,.09],[.075,.045,.03],.45],Fr=[[.5,.42,.35],[.22,.18,.145],.5];function pa(t,e,n,o){if(n===5||n===7){let B=[n===5?st[0]:-st[0],st[1],0],b=[n===5?Mt[0]:-Mt[0],Mt[1],0],y=A(-.5,.35,V0(e,b));return y>.1&&t[1]<1.12&&t[1]>.915?{density:.05*y,under:0,length:.013,width:3e-4,lift:.22,hang:.05,stray:.6,clump:.1,flow:mt(s0(B,o0([0,0,-1],.5)),e),light:[.42,.25,.13],dark:[.16,.085,.045],mean:.5,plain:!0,deep:.9,skin:[1,1,1,0]}:null}if(n!==3||o!==0&&o!==11)return null;let s=t[0]<0?-1:1,r=br(t),[c,l,a]=r,i=Er(t),h=v0(t[0]*45,t[1]*45+9,t[2]*45),u=(B,b)=>{let[y,S,q]=v0(t[0]*1300+11,t[1]*1300,t[2]*1300)+.25*h>.42-b?Fr:Ar;return{under:.25,hang:.12,stray:.35,clump:.3,deep:.55,plain:!0,light:y,dark:S,mean:q,skin:[1,1,1,0],...B,flow:mt(B.flow,e)}};if(o===11){let[B,b,y]=oe($e.axis(s),s,$e.slant),S=s0(t,o0($e.at(s),-1)),[q,N,K]=[b,y,B].map(w=>V0(S,w)),z=N>0,D=(z?le.upper:le.lower)*(1-Math.min(1,Math.abs(q)/(q<0?le.inner:le.outer))**1.8);return K>0&&Math.abs(N)-D<.0017&&q>-.0115&&q<.0138?u({density:z?7:2.5,length:z?.0048+.0016*A(0,.01,q):.003,width:2e-4,lift:z?.55:.4,hang:0,clump:0,stray:.12,under:0,deep:1,flow:s0(o0(y,z?1:-1),o0(b,q*45)),light:[.05,.03,.022],dark:[.02,.013,.01]},-1):null}let[d,v,M,k]=[wr(r,i),gr(r,i),Mr(r,i),yr(r)],T=Math.max(d,v,M,k);if(T<.12)return null;if(k===T){let B=(c-.011)/.037;return u({density:2.6*k,length:.0105-.002*dt(B),width:55e-5,lift:.2,hang:.03,clump:.15,stray:.3,under:.1,deep:.85,flow:V([.75*s,.65,0],[s,.35-.9*dt(B),-.3],A(0,.4,B))},.06)}if(v===T)return u({density:2*v,length:.0115+.003*A(.01,.025,c),width:8e-4,lift:.22,flow:[s*(.25+32*c),-1,0]},.14);if(d>=M){let B=A(.035,.012,c)*A(-.07,-.09,l),b=A(-.045,-.02,l);return u({density:1.5*d,length:(.0125+.006*B)*(1-.45*b)*(.65+.35*A(.3,.9,d)),width:9e-4,lift:.36-.1*b,hang:.16,clump:.3,stray:.6,flow:V([.12*s+.35*h,-1,.28+.25*B],[.08*s+.3*h,-.35,.95],A(-.25,-.85,e[1]))},.12+.24*B+.16*b)}let I=A(-.03,-.06,l);return u({density:M,length:.021-.008*I-.008*A(-.005,.02,a),width:.001,lift:.16,hang:.06,clump:.35,stray:.3,flow:V([0,-1,-.42],[0,-.75,-.85],A(-.02,.02,a))},.08+.2*A(-.02,.01,a))}var fe=`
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
`,bo=`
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
`;var he=t=>`vec3(${t.map(e=>e.toFixed(4)).join(", ")})`,va=`${bo}
const vec3 EYES = ${he(Mo)};
const vec3 ARM = ${he(st)};
const vec3 OUT = ${he(Mt)};
const vec3 SHOULDER = ${he(Dt)};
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
`;var xa=24e3;var eo={skeleton:yo,hips:.93,arm:{shoulder:Dt,elbow:Pt,wrist:go,along:st,out:oo,grip:.075},coat:t=>xo(t,pa,xa,5,xa*to),create(t,e,n){let o=wo(t,n),s=U0(t,e,{skin:va,coat:!0,hair:o});return s.skeleton(yo),s.hair=o,s},dress(t,e,n=[.44,.09,.02]){let o=e?.88:1,s=l=>l.map(a=>a*o),r=s([1,.46,.262]),c=(l,a,i,h={})=>t.material(l,{color:s(a),roughness:i,...h});t.hair.dim(o),[0,11,12].forEach(l=>t.material(l,{color:r,roughness:.52})),t.material(10,{color:r,roughness:.4}),t.material(13,{color:[r[0]*1.05,r[1]*1.15,r[2]*1.2],roughness:.3}),c(1,n,.95,{sheen:.35}),c(2,[1,1,1],.9,{sheen:.12}),c(3,[1,1,1],.4,{glow:e?.06:0}),c(4,[1.35,.8,.29],.62,{sheen:.1}),c(5,[.075,.035,.025],.75,{sheen:.2}),c(6,[.15,.072,.036],.5),c(7,[.03,.027,.025],.8),c(8,[.75,.52,.25],.35,{metalness:1}),c(9,[1,.86,.66],.9,{sheen:.2}),c(14,[.42,.27,.13],.8),c(15,[.3,.2,.12],.35)}};var vl=2*Math.PI,Ye=9e4,Qe=[0,.795,.555],qt=1.36,_t=[Math.cos(.22),Math.sin(.22)],Ze=([t,e,n])=>[t,e*_t[0]-n*_t[1],e*_t[1]+n*_t[0]],ga=([t,e,n])=>[t,e*_t[0]+n*_t[1],n*_t[0]-e*_t[1]],tn=(t,e,n)=>s0(Qe,o0(Ze([t,e,n]),qt)),Tr=([t,e,n])=>o0(ga([t,e-Qe[1],n-Qe[2]]),1/qt),Xe={at:t=>tn(.0425*t,.0015,0),radius:.0141*qt,axis:t=>A0([.86*t,.05,.5]),slant:.34},ue={outer:.0088*qt,inner:.0112*qt,upper:.0043*qt,lower:.0041*qt,rows:[[-2e-4,1e-4,10],[6e-4,.0012,10],[.0022,.002,10],[.0022,.002,11],[.0042,.0022,11],[.0072,.0016,11],[.0098,8e-4,11],[.0122,4e-4,11],[.0146,4e-4,11],[.0172,-.003,11]]},Cr=[[1,[.93,.33,-.13],[.3,-.12,.94]],[-1,[.78,.07,.5],[-.35,-.02,.92]]].map(([t,e,n])=>{let o=A0(e),s=mt(A0(n),o);return{side:t,at:[.045,.012,-.044],out:o,open:s,wide:$0(s,o)}}),Dr=[[.0058,-.0292,.1412],[.0098,-.0246,.1405],[.0146,-.0222,.1366],[.0172,-.0196,.13]],Ir=[[-.0425,.043],[-.0482,.053],[-.0512,.068],[-.0524,.086],[-.0522,.104],[-.0508,.12],[-.0498,.142]],Lo=[[1,0,[0,.55,0]],[2,1,[0,.6,.31],.08],[3,2,[0,.775,.415],.05],[4,3,tn(0,-.046,-.04),.012],[5,1,[.078,.46,.255],.06],[6,5,[.07,.212,.24],.025],[7,1,[-.078,.46,.255],.06],[8,7,[-.07,.212,.24],.025],[9,1,[.085,.63,-.265],.045],[10,9,[.093,.425,-.205],.05],[13,10,[.078,.262,-.34],.025],[11,1,[-.085,.63,-.265],.045],[12,11,[-.093,.425,-.205],.05],[14,12,[-.078,.262,-.34],.025],[15,1,[0,.69,-.385],.03]];var Lr=(t,e,n)=>[0,1,2].map(o=>t[o]**(1-n)*e[o]**n),Bo=[[3.1,2.3,1.45],[2.35,1.68,1.03],.6],So=[[2.2,1.3,.66],[.8,.45,.2],.5],Br=[[.62,.34,.17],[.2,.105,.05],.45],Sr=[.98,.55,.42],Eo=(t,e,n)=>[V(t[0],e[0],n*n),V(t[1],e[1],Math.min(1,1.5*n)),t[2]+(e[2]-t[2])*n],Rr=[[.285,.675,.03,.03,.55],[.36,.7,.09,.1,.42],[-.06,.755,.17,.06,.62],[.12,.69,.13,.04,.4],[.04,.64,.17,.05,.22],[-.27,.735,.1,.045,.42],[-.41,.625,.045,.075,.5],[-.375,.5,.03,.12,.4],[.2,.345,.022,.045,.5],[.02,.385,.075,.022,.28],[.06,.29,.06,.02,.3]];function Pr(t,e){return dt(Rr.reduce((n,[o,s,r,c,l])=>n+l*Math.exp(-(((e-o)/r)**2)-((t-s)/c)**2),0)*(.9+.3*v0(e*34+5,t*20,2)+.4*v0(e*150,t*60,4)))}var wa=(t,e)=>e.slice(1).reduce((n,o,s)=>{let r=e[s],c=o.map((a,i)=>a-r[i]),l=dt(c.reduce((a,i,h)=>a+i*(t[h]-r[h]),0)/c.reduce((a,i)=>a+i*i,0));return Math.min(n,Math.hypot(...c.map((a,i)=>t[i]-r[i]-a*l)))},1/0);function qr(t,e,n,o,s,r){if(s===15){let z=A(-.39,-.47,n);return{density:o[2]<-.75?0:19,under:.2,width:.0012,lift:.17,hang:.22+.14*z,clump:.55,length:.066+.045*z,flow:[.2*r,-.05-.5*A(.1,-.6,o[1]),-1],paint:Eo(Bo,Eo(So,Br,.7*A(-.2,-.8,o[1])*(1-z)),.62-.2*z),pink:0,deep:.9,stray:.1,plain:!0}}let c=s>=5&&s<=14,l=s<=8,a=c?A(l?.24:.28,.42,e):1,i=c?A(0,-.6,o[0]*r):0,h=A(-.2,-.75,o[2]),u=!c&&(s===2||n>.3)?1:0,d=dt((e-.32)/.4),v=A(.7,.98,o[1])*(u?.4:1),M=c?0:A(-.35,-.85,o[1]),k=c?0:A(-.12,-.3,n),T=A(.25,.8,o[2]),I=c?0:A(.425,.385,e+.02*v0(n*30,1,8))*A(.14,.05,n)*A(-.24,-.18,n),B=V(V([0,-1,-.28],[0,-.74,-.68],A(.1,.6,d)),[.2*r,-.25,-.97],A(.55,.95,o[1]));u&&(B=V(V([0,-.88,-.46],[0,-.7,-.72],A(.3,.9,o[1])),[.1*r,-1,0],T)),B=V(V(B,[.1*r,-.5,-.87],M),[0,-1,-.22],I*A(-.95,-.7,o[1])),c&&(B=V([0,-1,l?-.06:.04],l?[0,-1,-.25]:B,a));let b=c?0:Math.exp(-(((n-.285)/.02)**2)-((e-.668)/.022)**2),y=c&&l?.85*A(.25,.8,o[2])*A(.165,.185,e)*A(.255,.235,e):0,S=c&&!l?.6*h*A(.2,.24,e)*A(.32,.28,e):0,q=c?A(.062,.05,e):0,N=.06+.08*v0(t*r*21,e*21,n*21),K=Math.max(c&&!a?0:Pr(e,n)*a,y,S,.35*q)+N*(c?1-.4*a:.6);return{density:5.4+3.4*(1-a)+.8*u+.6*I+9*q,under:.22,width:.001-2e-4*(1-a)+3e-4*I,lift:.07+.03*v+.05*h*(c?a:0)+.08*q+.05*I,hang:.02+.12*M+.12*I,clump:.36-.2*(1-a)+.1*I+.3*b,length:.0085+(.0195+.006*v+.006*k)*a+.013*h*a*(c&&!l?1:0)+.026*I+.006*M+.009*q,flow:B,paint:Eo(Bo,So,dt(K)),pink:.35*i+.25*M+.2*I,deep:.93-.4*b,stray:.09+.08*I+.3*b,plain:!0}}function _r(t,e,n,o,s,r,c,l){let{at:a,out:i,wide:h}=Cr[c>0?0:1],u=s0([e,n,o],o0(a,-1)),d=V0(u,i),v=V0(u,h),M=e>.047&&d>.004?A(.004,.018,d):0,k=A(.45,1,Math.hypot((d-.042)/.041,v/.0148));if(l===12)return{density:2.4+8*k,under:0,length:.017,width:6e-4,lift:.16,hang:.02,clump:.45,paint:Eo(So,Bo,.4+.6*k),pink:0,deep:.85,stray:.2,lobe:k,flow:Ze(i.map((C0,c0)=>(c0?1:c)*(C0-(v>0?.3:-.3)*h[c0]))),plain:!0};if(l===5)return{density:s[1]<-.7?0:26,under:.15,length:.042,width:.0012,lift:.02,hang:.05,clump:.75,flow:[0,-1,.16],paint:Eo(Bo,So,.08+.2*A(.62,.57,t[1])),pink:0,deep:.88,stray:.03,plain:!0};let T=l===11,[I,B,b]=oe(Xe.axis(c),c,Xe.slant),y=s0(t,o0(Xe.at(c),-1)),[S,q,N]=[B,b,I].map(C0=>V0(y,C0)),K=S<0?ue.inner:ue.outer,z=(q>0?ue.upper:ue.lower)*(1-Math.min(1,Math.abs(S)/K)**te),D=N>0?Math.hypot(Math.max(0,Math.abs(q)-z),Math.max(0,Math.abs(S)-K)):1,w=A(.03,-.05,o),F=A(.02,.035,e)*A(-.01,-.04,n),E=A(.022,.038,n)*A(-.012,-.035,o)*A(.036,.022,e),U=V([.35*c,.12,-1],[.15*c,-.5,-.86],F);U=V(U,q>0?[.4*c,.8,-.6]:[.3*c,-.8,-.5],A(.014,.002,D));let H=wa([n,o],Ir);U=V(U,[.12*c,o>.09?0:.2,-1],o>.04?A(.012,.004,H):0);let C=.0072+.0055*w+.004*F+.012*E,_=7e-4+2e-4*w,r0=13-3*w,X=.1+.1*E;C*=(.45+.55*A(0,.014,D))*(1-.35*A(.08,.12,o))*(.4+.6*Math.max(A(.002,.013,H),A(.07,.055,o))),M&&(U=V(U,i.map((C0,c0)=>c0?C0:C0*c),M),C=.0085,_=7e-4,r0=12,X=.12);let u0=o>.03&&(r===4?s[1]>.45:s[1]<-.8),t0=D*(1-.35*A(0,-.012,S)-.15*A(0,.006,q)),h0=o>.12?wa([e,n,o],Dr):1,w0=o>.12&&n<-.027&&n>-.0512&&r===3?Math.max(0,e-.0012-.1*(n+.05)):1,F0=Math.min(h0,w0+.002),T0=t0<(T?.0046:.009)||u0||F0<.0042||o>.045&&H<.0024,L0=o>.042?A(.0026,9e-4,H):0,Q=Math.max(A(.004,.001,t0),A(.0058,.0034,F0),L0),l0=Math.max(A(.0036,.002,h0),.75*L0),bt=Math.max(A(.015,.003,t0),.4*A(.095,.125,o),.9*A(.011,.005,F0));return{density:T0?0:r0*(1-.45*bt),under:.26,length:C,width:_,lift:X,hang:0,clump:.3+.1*w,flow:Ze(U),paint:Eo(Bo,So,.2+.14*v0(t[0]*40,t[1]*40,t[2]*40)+.12*w),pink:.2+.75*bt,deep:.94,stray:.1,plain:!0,moist:Q,dim:l0}}function Ur(t,e,n,o){if(o!==0&&o!==5&&o!==11&&o!==12)return null;let s=t[0]<0?-1:1,r=n===3||n===4,[,c,l]=r?Tr(t):t,a=r?_r(t,Math.abs(t[0])/qt,c,l,ga(e),n,s,o):qr(Math.abs(t[0]),t[1],t[2],e,n,s),i=v0(t[0]*15+3,t[1]*15,t[2]*11),h=(.45*v0(t[0]*12+7,t[1]*12,t[2]*12)+.35*v0(t[0]*32,t[1]*32+5,t[2]*32))*A(.01,.028,a.length);a.flow=mt(a.flow,e),a.flow=mt(a.flow.map((T,I)=>T+h*(e[(I+1)%3]*a.flow[(I+2)%3]-e[(I+2)%3]*a.flow[(I+1)%3])),e);let u=(3.05/(2.8+2.05*e[1]+.55*e[1]*e[1]))**.6,[d,v,M]=a.paint;a.light=d.map(T=>T*u*(1+.05*i)),a.dark=v.map(T=>T*u*(1+.05*i)),a.mean=M+.05*i,a.lift*=1+.35*i;let k=V(Lr(a.dark,a.light,a.mean).map(T=>T*(.72+.2*A(.03,.012,a.length))),Sr,a.pink);if(a.skin=[...k,Math.log(a.light[1]/a.dark[1])],a.moist>0){let T=V([.78,.4,.27],[.1,.04,.028],a.dim);a.skin=[...V(k,T,a.moist),a.skin[3]*(1-a.moist)-a.moist]}return o===12&&(a.skin=[...V([.11,.055,.038],[.95,.56,.42],a.lobe),.4]),a}var Hr=`${fe}${bo}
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
`;var rt={neck:2,head:3,jaw:4,tail:15,root:Lo[1][2].slice(1),poll:s0(Lo[2][2],o0(Lo[1][2],-1)).slice(1),mouth:s0(tn(0,-.047,.135),o0(Lo[2][2],-1)).slice(1),coat:(t,e=Ye)=>xo(t,Ur,e,9,Ye*to),create(t,e,n){let o=wo(t,n,Ye),s=U0(t,e,{skin:Hr,coat:!0,hair:o});return s.skeleton(Lo),s.hair=o,s},dress(t,e,n=!1){let o=e?.85:1,s=[o,o,o];t.hair.dim(o),[0,5,11,12].forEach(r=>t.material(r,{color:s,roughness:1})),t.material(2,{color:[.62,.36,.15],roughness:.6}),t.material(3,n?{color:[1.5*o,.95*o,.66*o],roughness:1}:{color:s,roughness:.5,glow:e?.12:0}),t.material(4,{color:[1.02*o,.63*o,.35*o],roughness:.42}),t.material(7,{color:[.2,.05,.06],roughness:.6}),t.material(9,{color:[.7,.62,.42],roughness:.4}),t.material(10,{color:[.3*o,.13*o,.1*o],roughness:.5})}};var Nr=2*Math.PI,pt=(t,e,n)=>Math.min(n,Math.max(e,t)),ba=t=>t*t*(3-2*t),Ro=(t,e,n)=>{let o=t-e;return o-=Math.round(o),Math.exp(-(o/n)*(o/n))},me=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],Ma=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],Ut=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],de=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],no=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],Ao=t=>Ut(t,1/(Math.hypot(t[0],t[1],t[2])||1));function ya([t,e,n],o){let s=Math.cos(o),r=Math.sin(o),c=1-s;return[s+t*t*c,t*e*c-n*r,t*n*c+e*r,e*t*c+n*r,s+e*e*c,e*n*c-t*r,n*t*c-e*r,n*e*c+t*r,s+n*n*c]}function Or(t,e){let n=new Array(9);for(let o=0;o<3;o++)for(let s=0;s<3;s++)n[o*3+s]=t[o*3]*e[s]+t[o*3+1]*e[3+s]+t[o*3+2]*e[6+s];return n}function Gr(t,e,n,o){let s=me(t,e),r=me(n,o),c=new Array(9);for(let l=0;l<3;l++)for(let a=0;a<3;a++)c[l*3+a]=n[l]*t[a]+o[l]*e[a]+r[l]*s[a];return c}var Wr=(t,e)=>{let n=[e[0]-t[3],e[1]-t[7],e[2]-t[11]];return[t[0]*n[0]+t[4]*n[1]+t[8]*n[2],t[1]*n[0]+t[5]*n[1]+t[9]*n[2],t[2]*n[0]+t[6]*n[1]+t[10]*n[2]]},Kr=(t,e)=>[t[0]*e[0]+t[4]*e[1]+t[8]*e[2],t[1]*e[0]+t[5]*e[1]+t[9]*e[2],t[2]*e[0]+t[6]*e[1]+t[10]*e[2]];function pe(t,{parent:e,upper:n,lower:o},s,r,c,l,a=0){let i=E=>[E[0]*r,E[1],E[2]],h=i(s.shoulder),u=i(s.elbow),d=de(i(s.wrist),Ut(i(s.along),s.grip)),v=Math.hypot(...no(u,h)),M=Math.hypot(...no(d,u)),k=Ao(no(u,h)),T=Ao(me(k,[0,0,1])),I=t.bone(e),B=Wr(I,c),b=Kr(I,l),y=no(B,h),S=pt(Math.hypot(...y),Math.abs(v-M)+.001,v+M-1e-4),q=Ao(y),N=no(b,Ut(q,Ma(b,q)));Math.hypot(...N)<1e-6&&(N=no([0,-1,0],Ut(q,-q[1]))),N=Ao(N);let K=Math.acos(pt((v*v+S*S-M*M)/(2*v*S),-1,1)),z=de(Ut(q,Math.cos(K)),Ut(N,Math.sin(K))),D=Ao(no(de(h,Ut(q,S)),de(h,Ut(z,v)))),w=Ao(me(N,q)),F=Math.acos(pt(Ma(z,D),-1,1));t.orient(n,Gr(k,T,z,w)),t.orient(o,Or(ya(T,F),ya(k,a)))}function Ea(t,e,n,o){let[s,r]=[Math.hypot(...n),Math.hypot(...o)],c=pt(Math.hypot(t,e),Math.abs(s-r)+.001,s+r-1e-4),l=Math.atan2(e,t),a=l-Math.acos(pt((s*s+c*c-r*r)/(2*s*c),-1,1)),i=Math.atan2(c*Math.sin(l)-s*Math.sin(a),c*Math.cos(l)-s*Math.cos(a)),h=a-Math.atan2(n[1],n[0]);return[h,i-Math.atan2(o[1],o[0])-h]}function Aa(t,e,n,o,s=0){let r=pt(Math.hypot(t,e),.05,n+o-1e-4),c=Math.atan2(-e,-t),l=Math.acos(pt((n*n+r*r-o*o)/(2*n*r),-1,1)),a=c-l,i=Math.PI-Math.acos(pt((n*n+o*o-r*r)/(2*n*o),-1,1));return[a,i,-(a+i)+s]}function Fa(t,e,n,o){return[-n*Math.cos(t)-o*Math.cos(t+e),-n*Math.sin(t)-o*Math.sin(t+e)]}function ka(t,e,n=0){let o=[t,t+Math.PI].map(s=>{let r=(s/Nr%1+1)%1,c=Ro(r,.72,.13),l=-(.38*Math.cos(s)+.02+.55*n*c)*e,a=(.1+.25*Ro(r,.12,.06)+(1.05+.9*n)*c)*e,i=(-.28*Ro(r,0,.045)+.45*Ro(r,.62,.06)-.12*Ro(r,.82,.08))*e;return{hip:l,knee:a,foot:i,swing:.3*Math.cos(s)*e}});return{legs:o,arms:o.map(s=>s.swing),elbows:o.map(s=>.25+.3*Math.max(0,-s.swing)),twist:.08*Math.sin(t)*e}}function on(t,e=.62){let n=(t%1+1)%1;if(n<e)return[1-2*n/e,0];let o=(n-e)/(1-e);return[-1+2*ba(o),Math.sin(Math.PI*o)]}function ve(t){let e=t<.22?Math.sin(Math.PI/2*(t/.22)):t<.3?1-(t-.22)/.08:t>.86?Math.sin(Math.PI*((t-.86)/.14))*.6:0,n=pt((t-.22)/.64,0,1);return{crouch:e,flight:ba(n),height:Math.sin(Math.PI*n),tuck:Math.sin(Math.PI*pt((t-.25)/.45,0,1)),push:Math.sin(Math.PI*pt((t-.18)/.3,0,1)),land:Math.sin(Math.PI*pt((t-.6)/.35,0,1))}}var Po=1024,en=11,za=16,xe=(t,e)=>(t[0]-e[0])**2+(t[1]-e[1])**2+(t[2]-e[2])**2,Jr=`${tt}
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
`,Da=`
uniform vec4 uPlace;
uniform vec4 uTurn;
`,Ia=`${Da}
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
`,La=`${Da}
void writeMisty(vec3 color, float alpha, vec3 world) {
  writeColor(mix(uFog.rgb, color, exp(-uFog.w * length(uCamera.xyz - world))), alpha);
  outColor.rgb = mix(outColor.rgb, uFog.rgb / (1.0 + max(max(uFog.r, uFog.g), uFog.b)),
    min(0.8, uTurn.w * (0.4 + 2.5 * exp(-6.0 * max(world.y - uPlace.y, 0.0)))));
}
`,Ta=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aPlace;
layout(location = 4) in vec4 aFace;
layout(location = 5) in vec4 aOpen;
layout(location = 6) in vec4 aKind;
${Ia}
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
`,Ba=`
uniform sampler2D uSprays;

float cut(float a, vec2 uv) {
  float level = max(0.0, log2(length(fwidth(uv)) * ${(Po/Math.SQRT2).toFixed(1)}));

  return clamp((a * (1.0 + 0.04 * level) - 0.5) / max(fwidth(a), 0.12) + 0.5, 0.0, 1.0);
}
`,jr=`
in vec2 vUv;
${Ba}
void main() {
  if (cut(texture(uSprays, vUv).a, vUv) < 0.5) {
    discard;
  }
}
`,Vr=`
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
${Ba}${La}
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
`,$r=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec4 aBark;
${Ia}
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
`,Yr=`
in vec3 vWorld;
in vec3 vNormal;
in vec4 vBark;
uniform vec3 uBark;
uniform vec3 uRim;
${La}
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
`,an={middle:.34,up:.535,down:.05,wide:.44,hollow:.02,masses:100,mass:.09,clumps:5,clump:.042,sprays:18,spray:.05,core:1500,dense:6.2,step:.028,twig:92e-5,taper:1.95,kinds:0},nn={middle:.17,up:.63,down:.11,wide:.64,hollow:0,masses:44,mass:.16,clumps:5,clump:.085,sprays:12,spray:.115,core:420,dense:4.5,step:.05,twig:.0028,taper:2.5,kinds:4};function Ca(t,e,n){let o=[];for(let s=0;s<t;s++){let r=-1;for(let c=0;c<e;c++){let l=n(s),a=o.reduce((i,h,u)=>u<s?Math.min(i,xe(l.at,h.at)):i,9);a>r&&(r=a,o[s]=l)}}return o}function*Xr(t,e){let{middle:n,up:o,down:s,wide:r,clump:c,step:l}=t,a=mo(e),i=()=>{let z=a()*2-1,D=a()*2*Math.PI,w=Math.sqrt(1-z*z);return[Math.cos(D)*w,z,Math.sin(D)*w]},h=(...z)=>A0(z.reduce((D,[w,F])=>s0(D,o0(w,F)),[0,0,0])),u=[0,1,0],d=([z,D,w])=>{let F=D>0?2.25:5;return(1+.13*(1-D*D)*v0(z*1.7+e,D*1.7,w*1.7))*((Math.hypot(z,w)/r)**F+(Math.abs(D)/(D>0?o:s))**F)**(-1/F)},v=Ca(t.masses,20,z=>{let D=z?i():u,w=t.mass*(.75+.5*a()),[F,E,U]=o0(D,d(D)*(z%4?1:.5));return{at:[F,n+E+(E<0?t.hollow*(1-(F*F+U*U)/r**2):0),U],out:D,size:w}}),M=Ca(t.masses*t.clumps,6,z=>{let{at:D,out:w,size:F}=v[z%v.length],E=h([i(),1],[w,.7],[u,.35]);return{at:s0(D,o0([E[0],E[1]*.8,E[2]],F)),out:E,size:c*(.75+.5*a())}}).filter(({at:z})=>z[1]>c*.35),k=Array.from({length:12},(z,D)=>{let w=1-(2*D+1)/12,F=Math.sqrt(1-w*w);return[Math.cos(D*2.39996)*F,w,Math.sin(D*2.39996)*F]}),T=k.reduce((z,[,D])=>z+.62+.38*D,0),I=new Float64Array(v.length*4),B=([z,D,w])=>{let F=0,[E,U,H]=[0,.001,0];v.forEach(({at:C,size:_},r0)=>{let[X,u0,t0]=[C[0]-z,C[1]-D,C[2]-w];I[r0*4]=X,I[r0*4+1]=u0,I[r0*4+2]=t0,I[r0*4+3]=X*X+u0*u0+t0*t0-(_*1.15)**2});for(let C=0;C<12;C++){let[_,r0,X]=k[C],u0=0;for(let h0=0;h0<I.length;h0+=4){let w0=I[h0]*_+I[h0+1]*r0+I[h0+2]*X,F0=w0*w0-I[h0+3];if(F0>0){let T0=Math.sqrt(F0);u0+=Math.max(0,w0+T0)-Math.max(0,w0-T0)}}let t0=Math.exp(-t.dense*u0)*(.62+.38*r0);F+=t0,E+=_*t0,U+=r0*t0,H+=X*t0}return{seen:F/T,way:A0([E,U,H])}},b=[],y=(z,D,w,F,E,U,H,C)=>{let _=A0($0(w,Math.abs(w[1])<.95?u:[1,0,0]));b.push([...z,t.spray*D,...w,Math.atan2(V0(F,_),V0(F,$0(_,w))),...E,Math.max(.03,U),t.kinds+a.int(4),H,C,a()])};yield;for(let{at:z,out:D,size:w}of M){for(let F=0;F<t.sprays;F++){let E=h([i(),1],[D,.45],[u,.4]),U=a(),[H,C,_]=s0(o0(E,2),o0(z,40)),r0=w*(.2+.85*Math.sqrt(U))*(1+.2*v0(H,C,_)),X=s0(z,o0([E[0],E[1]*.7,E[2]],r0)),{seen:u0,way:t0}=B(X),h0=u0*(.55+.45*Math.min(1,Math.max(0,.6+.7*E[1])))*(.5+.5*U);y(X,.75+.5*a(),h([E,.15+.85*U**2],[i(),1]),h([E,.7],[u,.45],[i(),.5]),h([t0,.7],[E,.8]),h0,1.25+.2*a(),a()**2)}yield}let S=[],q=(z,D)=>S.push({at:z,parent:D,load:0})-1;if(t===an){for(let z=0;z<13;z++)q([.004*Math.sin(z*.8+e),z*.0165-.02,.004*Math.cos(z*.7+e)],z-1);for(let z=0;z<6;z++)for(let D=1,w=12-z%3;D<=8;D++){let F=z?1.05+.4*(z*.37%1)-.115*D:1.45,E=[Math.cos(z*2.4+e)*Math.cos(F),Math.sin(F),Math.sin(z*2.4+e)*Math.cos(F)];w=q(s0(S[w].at,o0(h([E,1],[i(),.25]),l)),w)}}else for(let z=0;z<7;z++){let[D,w]=[Math.cos(z*2.4+e),Math.sin(z*2.4+e)];q([D*.12,.06,w*.12],q([D*.05,-.05,w*.05],-1))}let N=M.flatMap(({at:z,size:D})=>[0,.9].map(w=>({at:s0(z,o0(i(),w*D)),node:0,d:9})));for(let z=0,D=0;z<80&&N.length;z++){let w=new Map;N.forEach(F=>{for(let E=D;E<S.length;E++){let U=xe(F.at,S[E].at);U<F.d&&(F.d=U,F.node=E)}w.set(F.node,s0(w.get(F.node)||[0,0,0],A0(s0(F.at,o0(S[F.node].at,-1)))))}),D=S.length,w.forEach((F,E)=>q(s0(S[E].at,o0(h([A0(F),1],[i(),.35]),l)),E)),N=N.filter(F=>F.d>(l*1.4)**2||q(F.at,F.node)<0),yield}for(let z=S.length-1;z>=0;z--){let{load:D,parent:w}=S[z],F=S[w];S[z].r=Math.max(t.twig,D**(1/t.taper)),F&&(F.load+=S[z].r**t.taper,F.next=F.next&&F.next.r>=S[z].r?F.next:S[z])}let K=S.filter(({at:z,r:D})=>D<t.twig*6&&z[1]>c*2);for(let z=0;z<t.core;z++){let{at:D}=K[a.int(K.length)],w=z%2,F=s0(D,[0,-n,0]),E=h([A0(F),.3],[i(),1]),U=w?s0([0,n,0],o0(F,.55+.35*a())):s0(D,o0(E,t.spray*.5)),{seen:H,way:C}=B(U);y(U,w?1.8:1.2,E,h([A0(F),.8],[i(),1]),C,H*(w?.6:.8),1.15,0),z%32===0&&(yield)}for(let z=b.length-1;z>0;z--){let D=a.int(z+1);[b[z],b[D]]=[b[D],b[z]]}return{sprays:new Float32Array(b.flat()),wood:yield*Qr(S,B)}}function*Qr(t,e){let n=[],o=[],s=[],r=new Map;for(let a of t){let i=t[a.parent];if(i&&i.next===a)continue;let h=i?[{at:i.at,r:a.r}]:[],u=a.r>.016?26:a.r>.005?8:a.r>.0025?5:3,d=Math.max(4,Math.round(a.r*805)),v=0,M=null;for(let k=a,T=0;k;k=k.next)T=Math.max(k.r,T*(i||k.at[1]>.18?.86:.99)),h.push({at:k.at,r:T});h.forEach(({at:k,r:T},I)=>{let B=h[Math.max(0,I-1)].at,b=h[Math.min(h.length-1,I+1)].at,y=s0(o0(k,.5),o0(s0(B,b),.25)),S=A0(s0(b,o0(B,-1)));M=M||(Math.abs(S[1])<.9?[0,1,0]:[1,0,0]),M=A0(s0(M,o0(S,-V0(M,S))));let q=$0(S,M),N=i?0:Math.exp(-Math.max(0,y[1])/.042),K=i?0:Math.exp(-(((y[1]-.18)/.05)**2)),z=i?Math.min(i.r,T*(1+.7*Math.exp(-Math.sqrt(xe(y,i.at))/(.9*i.r)))):T,{seen:D}=e(y),w=Math.round(Math.log(T)/Math.log(1.5));v+=Math.sqrt(xe(k,B)),r.has(w)||r.set(w,[]);for(let F=0;F<=u;F++){let E=F/u*2*Math.PI,U=s0(o0(M,Math.cos(E)),o0(q,Math.sin(E))),H=N*(.85+(.35*Math.cos(3*E+1)+.3*Math.cos(5*E+2))*N);if(n.push(...s0(y,o0(U,z*(1+H+.2*K+.12*v0(U[0]*1.6,y[1]*14,U[2]*1.6+a.r*900))))),o.push(...A0(s0(U,[0,N*.6,0]))),s.push(F/u*d,v,d,D*(1-.6*N)),I&&F){let C=n.length/3-1,_=C-u-1;r.get(w).push(_-1,_,C-1,_,C,C-1)}}}),yield}let c=[...r].sort((a,i)=>i[0]-a[0]),l=0;return{positions:new Float32Array(n),normals:new Float32Array(o),extra:new Float32Array(s),indices:new Uint32Array(c.flatMap(([,a])=>a)),upTo:c.map(([a,i])=>[1.5**a,l+=i.length])}}var Zr={positions:new Float32Array([-1,0,0,1,0,0,-1,.5,1,1,.5,1,-1,1,0,1,1,0]),normals:new Float32Array(18),indices:new Uint16Array([0,1,3,0,3,2,2,3,5,2,5,4]),extra:null};function*Sa(){let t=[];for(let e of[an,nn])for(let n=0;n<2;n++)t.push({shape:e,...yield*Xr(e,e.kinds*2+3+n)});return t}function Ra(t,{trees:e,bushes:n},o){let{gl:s}=t,r=(u,d,v,M,k,T,I=0)=>({model:o.filter(B=>B.shape===u)[d%2],place:v,turn:[Math.cos(M)*k,Math.sin(M)*k,T,I],bushy:u===nn}),c=[...e.map(([u,d,v,M,k,T,I],B)=>r(an,B,[u,d,v,M],T,.93+.1*(B*.37%1),k,I)),...n.map(([u,d,v,M,k],T)=>r(nn,T,[u,d,v,M*1.3],T*2.4,.85+.35*(T*.41%1),0,k))],l={},a=new Float32Array(3),i=null;function h(){s.activeTexture(s.TEXTURE0+en);let u=nt(s,{width:Po,height:Po,internalFormat:s.RGBA8,format:s.RGBA,type:s.UNSIGNED_BYTE,filter:s.LINEAR_MIPMAP_LINEAR}),d=Rt(s,u),{program:v}=Ct(s,xt(s,$t,Jr));s.bindFramebuffer(s.FRAMEBUFFER,d),s.viewport(0,0,Po,Po),[s.DEPTH_TEST,s.CULL_FACE,s.BLEND].forEach(k=>s.disable(k)),s.useProgram(v),s.bindVertexArray(null),s.drawArrays(s.TRIANGLES,0,3),s.bindFramebuffer(s.FRAMEBUFFER,null),s.deleteFramebuffer(d),s.deleteProgram(v),s.generateMipmap(s.TEXTURE_2D);let M=s.getExtension("EXT_texture_filter_anisotropic");return M&&s.texParameterf(s.TEXTURE_2D,M.TEXTURE_MAX_ANISOTROPY_EXT,4),u}return{rim:a,shelter:(u,d)=>c.reduce((v,{place:M,bushy:k})=>{let T=((u-M[0])**2+(d-M[2])**2)/M[3]**2;return v*(1-(k?.75*Math.exp(-T/.55):.5*Math.exp(-T/.16)+.42*Math.exp(-T/.012)))},1),dress(u){Object.entries({leaf:"#778d4e",young:"#b4c262",shrub:"#64893f",shoot:"#a3bf5c",bark:"#857b6e"}).forEach(([d,v])=>{l[d]=At(v,[]).map((M,k)=>M*(u?[.36,.52,.62][k]:1))})},gpu(){let u={uSprays:en};i={atlas:h(),leaf:t.program({vertex:Ta,fragment:Vr,samplers:u}).color,shade:t.program({vertex:`#define SHADOW
${Ta}`,fragment:jr,samplers:u}).color,bark:t.program({vertex:$r,fragment:Yr,shadow:!0})},o.forEach(d=>{d.limbs=j0(s,d.wood),d.leaves=j0(s,Zr,{buffer:ut(s,s.ARRAY_BUFFER,d.sprays),stride:za*4,attributes:[3,4,5,6].map((v,M)=>({location:v,size:4,offset:M*16}))})})},draw(u){let d=u==="shadow",v=u==="reflection",{eye:M,projection:k}=t.camera,T=({program:b,uniforms:y})=>(s.useProgram(b),s.uniform3fv(y.uBark||null,l.bark),s.uniform3fv(y.uRim||null,a),y),I=b=>t.renderHeight*.5*k[5]*b[3]/Math.max(.1,Math.hypot(M[0]-b[0],M[1]-b[1],M[2]-b[2])),B=T(d?i.bark.shadow:i.bark.color);c.forEach(({model:b,place:y,turn:S})=>{let q=(u==="color"?.25:1)/I(y),N=0;for(let[K,z]of b.wood.upTo)N=K>=q||!N?z:N;s.uniform4fv(B.uPlace,y),s.uniform4fv(B.uTurn,S),Z0(s,b.limbs,0,N)}),B=T(d?i.shade:i.leaf),s.activeTexture(s.TEXTURE0+en),s.bindTexture(s.TEXTURE_2D,i.atlas),s.uniform1f(B.uHard||null,v?1:0),s.disable(s.CULL_FACE),u==="color"&&s.enable(s.SAMPLE_ALPHA_TO_COVERAGE),c.forEach(({model:b,place:y,turn:S,bushy:q})=>{let N=b.sprays.length/za,K=d?.65:Math.min(1.1,Math.max(.33,I(y)/400))*(v?.4:1);s.uniform4fv(B.uPlace,y),s.uniform4fv(B.uTurn,S),s.uniform3fv(B.uLeaf||null,q?l.shrub:l.leaf),s.uniform3fv(B.uYoung||null,q?l.shoot:l.young),s.uniform2f(B.uWide,1/Math.sqrt(Math.min(1,.93*K)),1/(N*K)),Z0(s,b.leaves,Math.ceil(N*Math.min(1,K)))}),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.enable(s.CULL_FACE)}}}var kt=1024,Pa=.62,sn=12,_a=15e3,we=81,tc=9,qa=8,Ua=`
float next(inout uint seed) {
  seed = seed * 747796405u + 2891336453u;

  uint word = ((seed >> ((seed >> 28u) + 4u)) ^ seed) * 277803737u;

  return float((word >> 22u) ^ word) / 4294967296.0;
}

vec2 heading(float a) {
  return vec2(sin(a), cos(a));
}
`,oc=`${tt}
out vec3 vAt;
flat out vec4 vKind;
flat out vec2 vWay;
${Ua}
void main() {
  int id = gl_InstanceID / 4;
  uint seed = uint(id) * 7919u + 17u;
  float level = float(id) / ${_a}.0;
  float side = float(gl_VertexID % 2) * 2.0 - 1.0;
  float t = float(gl_VertexID / 2) / 5.0;
  // Its tuft (one of a jittered grid), or, for one in four, no tuft at all.
  uint tuft = uint(next(seed) * ${we}.0);
  uint grown = tuft * 104729u + 5u;
  vec2 heart = (vec2(float(tuft % ${Math.sqrt(we)}u), float(tuft / ${Math.sqrt(we)}u)) + vec2(next(grown), next(grown))) / ${Math.sqrt(we)}.0;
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
`,ec=`${tt}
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
`,Ha=`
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
`,Na=`${Ha}
uniform sampler2D uTurf;

struct Turf {
  vec3 albedo;
  float light;
  vec3 n;
};

Turf turf(vec2 p, vec3 s) {
  vec2 q = vec2(0.8 * p.x - 0.6 * p.y, 0.6 * p.x + 0.8 * p.y);
  vec4 a = texture(uTurf, p / ${Pa.toFixed(3)});
  vec4 b = texture(uTurf, q / ${(Pa*1.27).toFixed(3)} + 0.37);
  float which = smoothstep(-0.12, 0.12, noise(p * 6.5 + 2.0) - 0.5 + 0.35 * (b.a - a.a));
  vec2 tilt = mix(a.rg * 2.0 - 1.0, mat2(0.8, -0.6, 0.6, 0.8) * (b.rg * 2.0 - 1.0), which);
  float light = mix(a.a, b.a, which) / 0.75;

  return Turf(blade(light, mix(a.b, b.b, which), s), light, normalize(vec3(tilt.x, 0.85, tilt.y)));
}
`,nc=t=>`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aTuft;
layout(location = 4) in vec4 aKind;
uniform float uWind;
uniform float uWide;
out vec3 vColor;
out float vAcross;
${Un}${t}${Ha}${Ua}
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
`,ac=`
in vec3 vColor;
in float vAcross;

void main() {
  writeColor(vColor * (1.0 + 0.14 * (smoothstep(0.35, 0.0, abs(vAcross)) - 0.4) * (1.0 - smoothstep(0.3, 1.0, fwidth(vAcross)))), 1.0);
}
`;function sc(){let t=[],e=[];for(let n=0;n<tc;n++){let o=n*5;t.push(-1,0,n,1,0,n,-1,.5,n,1,.5,n,0,1,n),e.push(o,o+1,o+2,o+2,o+1,o+3,o+2,o+3,o+4)}return{positions:new Float32Array(t),normals:new Float32Array(t.length),indices:new Uint16Array(e),extra:null}}function Oa(t,{land:e,tufts:n}){let{gl:o}=t,s={},r=null;function c(){o.activeTexture(o.TEXTURE0+sn);let a=nt(o,{width:kt,height:kt,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,filter:o.LINEAR_MIPMAP_LINEAR,wrap:o.REPEAT}),[i,h]=[o.createFramebuffer(),o.createFramebuffer()],u=o.createRenderbuffer(),{program:d}=Ct(o,xt(o,oc,ec));o.bindRenderbuffer(o.RENDERBUFFER,u),o.renderbufferStorageMultisample(o.RENDERBUFFER,Math.min(4,o.getParameter(o.MAX_SAMPLES)),o.RGBA8,kt,kt),o.bindFramebuffer(o.FRAMEBUFFER,h),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,a,0),o.bindFramebuffer(o.FRAMEBUFFER,i),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,u),o.viewport(0,0,kt,kt),[o.DEPTH_TEST,o.CULL_FACE,o.BLEND].forEach(M=>o.disable(M)),o.clearColor(.5,.5,.9,.07),o.clear(o.COLOR_BUFFER_BIT),o.useProgram(d),o.bindVertexArray(null),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,12,_a*4),o.bindFramebuffer(o.READ_FRAMEBUFFER,i),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,h),o.blitFramebuffer(0,0,kt,kt,0,0,kt,kt,o.COLOR_BUFFER_BIT,o.NEAREST),o.bindFramebuffer(o.FRAMEBUFFER,null),o.deleteFramebuffer(i),o.deleteFramebuffer(h),o.deleteRenderbuffer(u),o.deleteProgram(d),o.generateMipmap(o.TEXTURE_2D);let v=o.getExtension("EXT_texture_filter_anisotropic");return v&&o.texParameterf(o.TEXTURE_2D,v.TEXTURE_MAX_ANISOTROPY_EXT,4),a}let l=a=>{o.uniform3fv(a.uLeaf,s.leaf),o.uniform3fv(a.uYoung,s.young),o.uniform3fv(a.uStraw,s.straw)};return{samplers:{uTurf:sn},dress(a){Object.entries({leaf:"#7d8f35",young:"#afbd52",straw:"#c8b47c"}).forEach(([i,h])=>{s[i]=At(h,[]).map((u,d)=>u*(a?[.36,.52,.62][d]:1))})},gpu(){let a=sc();r={tile:c(),program:t.program({vertex:nc(e),fragment:ac,samplers:{uGround:8}}).color,tufts:n.map(i=>({count:i.length/qa,mesh:j0(o,a,{buffer:ut(o,o.ARRAY_BUFFER,i),stride:qa*4,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16}]})}))}},bind(a){o.activeTexture(o.TEXTURE0+sn),o.bindTexture(o.TEXTURE_2D,r.tile),l(a)},draw(a){let{program:i,uniforms:h}=r.program,u=Math.min(1,Math.max(.3,t.renderHeight/700));o.useProgram(i),l(h),o.uniform1f(h.uWind,t.still?0:.5),o.uniform1f(h.uWide,1/Math.sqrt(u)),o.disable(o.CULL_FACE),r.tufts.slice(0,a==="reflection"?1:2).forEach(({mesh:d,count:v})=>Z0(o,d,Math.ceil(v*u))),o.enable(o.CULL_FACE)}}}function rc(t){let e=new Uint16Array(16384).fill(32768),n=new Uint16Array(16384).fill(32768),o=5,s=4294967295,r=(t[1]<<24|t[2]<<16|t[3]<<8|t[4])>>>0;function c(a){let i=e[a]+n[a]>>>5||1,h=(s>>>12)*i,u=0;for(r<h?(s=h,e[a]+=65535-e[a]>>4,n[a]+=65535-n[a]>>7):(r-=h,s-=h,e[a]-=e[a]>>4,n[a]-=n[a]>>7,u=1);s<16777216;)s=s<<8>>>0,r=(r<<8|t[o++])>>>0;return u}function l(a){let i=0;for(let h=0;h<a;h++){s>>>=1;let u=r>=s?1:0;for(r-=u*s,i=i*2+u;s<16777216;)s=s<<8>>>0,r=(r<<8|t[o++])>>>0}return i}return{bit:c,raw:l,...cc(c,l)}}function cc(t,e){let n=(r,c,l=0)=>{let a=1;for(let i=c-1;i>=0;i--)a=a*2+t(r+a,l>>i&1);return a-(1<<c)};return{tree:n,number:(r,c=0)=>{let l=Math.abs(c),a=n(r,4,32-Math.clz32(l));if(a===0)return 0;let i=t(r+16,c<0?1:0),h=1;return a>1&&(h=2+t(r+16+a,l>>a-2&1),a>2&&(h=h*2**(a-2)+e(a-2,l&2**(a-2)-1))),i?-h:h},step:(r=0)=>{let c=new Float32Array([r]),l=new Uint32Array(c.buffer);return l[0]=e(32,l[0]),c[0]}}}var ic=0,lc=1,fc=2,hc=3;var Wa=0,cn=Wa+400*8,Ka=cn+32,Ja=Ka+4,ja=Ja+2*258,Ga=ja+2;function uc(t,e,n,o,s){let r=new(n>65535?Uint32Array:Uint16Array)(o*3),c=new Int32Array(n*3),l=new Uint8Array(n),[a,i,h,u]=[0,1,2,3].map(()=>new Int32Array(s)),d=new Int32Array(n).fill(-1),v=0,M=0,k=0,T=0,I=(y,S,q,N)=>(a[M]=y,h[M]=S,i[M]=q,u[M]=N,d[y]=M,M++),B=(y,S,q)=>{r[k*3]=y,r[k*3+1]=S,r[k*3+2]=q,l[y]+=1,l[S]+=1,l[q]+=1,k+=1},b=(y,S,q)=>(c[v*3]=y,c[v*3+1]=S,c[v*3+2]=q,v++);for(let y=0;k<o;){let S=e&&e.begin(v),q=[];for(let D=0;D<3;D++){let w=D?q[D-1]:Math.max(0,v-1);q.push(t.bit(Ka+D,e&&(S[D]===-1?1:0))?b(D?q[0]:w,w,D?q[0]:w):v-1-t.number(cn,e&&v-1-S[D]))}let[N,K,z]=q;for(B(N,K,z),I(N,M+2,M+1,z),I(K,M-1,M+1,N),I(z,M-1,M-2,K);y<M;y++)for(;a[y]>=0;){let D=i[y],w=h[y],[F,E]=[a[y],a[D]],U=D>y?a[i[D]]:-1,H=w>y?a[w]:-1,C=t.tree(Wa+8*(T+5*(Math.min(9,l[F])+10*Math.min(7,l[E]))),3,e&&e.step(F,E,U,H,v));if(T=C,C===ic)break;if(C===lc){let _=b(F,E,u[y]);B(E,F,_),i[y]=h[D]=I(_,y,D,F),u[y]=E}else if(C===fc){let _=i[D];B(E,F,a[_]),a[D]=-1,i[y]=_,h[_]=y,u[y]=E,_===w&&(a[y]=a[_]=-1)}else if(C===hc)B(E,F,a[w]),a[y]=-1,i[w]=D,h[D]=w,u[w]=F;else{let _=v-1-t.number(cn,e&&v-1-e.old),r0=d[_];if(B(E,F,_),r0>=0&&a[r0]===_){let X=I(_,h[r0],D,F);i[h[X]]=X,h[D]=X,i[y]=r0,h[r0]=y}else i[y]=h[D]=I(_,y,D,F);u[y]=E}}}return{indices:r,from:c,count:M}}function dc(t,e){let n=new Float64Array(t.length);for(let o=0;o<e.length;o+=3){let s=e[o]*3,r=e[o+1]*3,c=e[o+2]*3,l=t[r]-t[s],a=t[r+1]-t[s+1],i=t[r+2]-t[s+2],h=t[c]-t[s],u=t[c+1]-t[s+1],d=t[c+2]-t[s+2],v=a*d-i*u,M=i*h-l*d,k=l*u-a*h;n[s]+=v,n[s+1]+=M,n[s+2]+=k,n[r]+=v,n[r+1]+=M,n[r+2]+=k,n[c]+=v,n[c+1]+=M,n[c+2]+=k}return n}var rn=255;var mc=1,pc=2;function*vc(t,e=null){let n=t.raw(20,e&&e.vertices),o=t.raw(20,e&&e.triangles),s=t.raw(21,e&&e.nodes),{indices:r,from:c,count:l}=uc(t,e,n,o,s),a={indices:r},i=0;e&&e.wound(l),yield;let h=[],u=(T,I,B,b)=>{let y=t.step(e&&e.steps[T][B]),S=t.raw(1,e&&(e.roots.includes(T+B)?1:0)),q=t.raw(2,e&&e.way(T,B,c,y,h)),N=q===pc?h[B]:null,K=new Int32Array(n),z=Ga+512*i,D=0;for(let w=0;w<n;w++){let F=c[w*3],E=c[w*3+1],U=c[w*3+2],H=q===mc?K[F]+K[E]>>1:K[F]+K[E]-K[U]+(N?N[w]-N[F]-N[E]+N[U]:0),C=t.number(z+32*Math.min(15,D),e&&Math.round(e.value(T,w*I+B)/y)-H);K[w]=H+C,D=D+32-Math.clz32(Math.abs(C))+1>>1}for(let w=0;w<n;w++){let F=K[w]*y;b[w*I+B]=S?F*Math.abs(F):F}return i+=1,K};function*d(T,I,B=[]){let b=new Float32Array(n*I);for(let y=0;y<I;y++)B[y]=u(T,I,y,b),yield;return b}a.positions=yield*d("positions",3,h);let v=dc(a.positions,r),M=Ga+512*i;a.normals=new Float32Array(n*3),i+=2;let k=0;for(let T=0;T<n;T++){let[I,B,b]=[v[T*3],v[T*3+1],v[T*3+2]],y=Math.sqrt(I*I+B*B+b*b);y>0?(I/=y,B/=y,b/=y):B=1;let S=b>=0?1:-1,q=-1/(S+b),N=I*B*q,K=[1+S*I*I*q,S*N,-S*I],z=[N,S+B*B*q,-B],D=e&&e.lean(T,[I,B,b],K,z,rn),w=t.bit(ja,e&&(D[2]<0?1:0))?-1:1,F=t.number(M+32*Math.min(15,k),e&&D[0]),E=t.number(M+32*(16+Math.min(15,k)),e&&D[1]),[U,H]=[F/rn,E/rn],C=w*Math.sqrt(Math.max(0,1-U*U-H*H));k=k+32-Math.clz32(Math.abs(F)+Math.abs(E))>>1,a.normals[T*3]=U*K[0]+H*z[0]+C*I,a.normals[T*3+1]=U*K[1]+H*z[1]+C*B,a.normals[T*3+2]=U*K[2]+H*z[2]+C*b}yield,a.extra=new Float32Array(n*4);for(let T=0;T<2;T++)for(let I=0;I<n;I++){let B=[0,1].map(S=>a.extra[c[I*3+S]*4+T]),b=e&&e.value("extra",I*4+T),y=Ja+T*258;a.extra[I*4+T]=t.bit(y,e&&(b===B[0]?0:1))===0?B[0]:B[1]!==B[0]&&t.bit(y+1,e&&(b===B[1]?0:1))===0?B[1]:t.tree(y+2,8,b||0)}u("extra",4,2,a.extra),u("extra",4,3,a.extra),yield;for(let[T,I]of[["skin",4],["flow",3],["open",1],["dense",1]])a[T]=t.raw(1,e&&(e.steps[T]?1:0))?yield*d(T,I):null;return a}var xc=8;function*Va(t){let e=rc(t.subarray(xc)),n=[];for(let o=e.raw(4);o>0;o--)n.push(yield*vc(e));return n}var wc=import.meta.url.replace(/gl\/(?:chunks\/)?[^/]*$/,"");async function $a(t){let e=await fetch(new URL(t,wc));if(!e.ok)throw new Error(`${t}: ${e.status}`);return new Uint8Array(await e.arrayBuffer())}function*qo(t){return He(yield*Va(t))}var gc=()=>new Promise(t=>{let{port1:e,port2:n}=new MessageChannel;e.onmessage=()=>{e.close(),t()},n.postMessage(null)});async function Ya(t){let e=performance.now(),n=t.next();for(;!n.done;)performance.now()-e>6&&(await gc(),e=performance.now()),n=t.next();return n.value}function Mc(t,e){let n=mo(t),o=Array.from({length:6},()=>{let a=n()*1.6-.8,i=n()*2*Math.PI,h=Math.sqrt(1-a*a);return{way:[Math.cos(i)*h,a,Math.sin(i)*h],at:.7+.28*n()}}),s=a=>{let[i,h,u]=a,d=1+.2*v0(i*1.1+t,h*1.1,u*1.1)+.1*v0(i*2.7,h*2.7+t,u*2.7)+.035*v0(i*6.5,h*6.5,u*6.5+t);return o.forEach(({way:v,at:M})=>{let k=V0(a,v);if(k>.1){let T=M/k,I=Math.max(0,.14-Math.abs(d-T))/.14;d=Math.min(d,T)-I*I*.035}}),o0(a,d)},r=uo(1,e,Math.round(e/1.5)),{positions:c,normals:l}=r;for(let a=0;a<c.length;a+=3){let i=A0([c[a],c[a+1],c[a+2]]),h=A0($0(i,Math.abs(i[1])<.9?[0,1,0]:[1,0,0])),u=$0(i,h),d=(M,k)=>s(A0(i.map((T,I)=>T+M[I]*k))),v=M=>{let[k,T]=[d(M,.03),d(M,-.03)];return k.map((I,B)=>I-T[B])};c.set(s(i),a),l.set(A0($0(v(h),v(u))),a)}return r}function*yc({stones:t,cattails:e}){let n=[3,8,14,21,27,35],o=[];for(let[s,[r,c,l,a,i,h,u]]of t.entries())o.push([Mc(n[s%n.length],Math.max(12,Math.round(112*Math.sqrt(h)))),{at:[r,c,l],scale:[a,i,h],turn:[.25*Math.sin(u*3),u,.2*Math.cos(u*5)]},[0,0]]),yield;return e.forEach(([s,r,c,l,a,i])=>{let h=Math.sin(i)*a,u=Math.cos(i)*a,d=v=>[s+h*v*v,r+l*v,c+u*v*v];o.push([at([d(0),d(.45),d(.8),d(1.12)],[.0034,.003,.0024,8e-4],6),{},[0,1]],[at([d(.755),d(.765),d(.85),d(.94),d(.95)],[.004,.0082,.0088,.0082,.003],9),{},[0,2]]);for(let v=0;v<4;v++){let M=Xt(l*(.72+.13*((v*.37+a*40)%1)+.12*(v%2)),.0062,.3+.55*((v*.61+i)%1),-.3,0,8,2).sheet;o.push([M,{at:[s,r,c],turn:[0,i+1.7*v+.6,0]},[0,1]])}}),wt(o)}function bc({flowers:t}){let e=Xt(.0098,.0021,.25,.1,0,3,1).sheet,n=Xt(.0085,.0052,.5,.6,0,3,2).sheet,o=uo(1,6,4),s=[];return t.forEach(([r,c,l,a,i],h)=>{let[u,d]=[Math.sin(h*2.1)*.012,Math.cos(h*2.1)*.012],v=[r+u,c+a,l+d],M=i?5:13;s.push([at([[r,c,l],[r+u*.4,c+a*.6,l+d*.4],v],[.0013,.0011,9e-4],4),{},[0,1]]);for(let k=0;k<M;k++)s.push([i?n:e,{at:v,turn:[i?.75:1.32,k/M*2*Math.PI,0]},[0,i?4:3]]);s.push([o,{at:[v[0],v[1]+(i?.0015:6e-4),v[2]],scale:i?.0018:[.0034,.0019,.0034]},[0,4]])}),wt(s)}var Ec=t=>`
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
`,ge={*meshes(t){let e=yield*yc(t);return yield,[e,bc(t)]},create:(t,[e,n],o)=>[U0(t,e,{twoSided:!0,skin:Ec(o)}),U0(t,n,{twoSided:!0,reflected:!1})],dress(t,e){let n=o=>At(o,[]).map((s,r)=>s*(e?[.36,.52,.62][r]:1));t.material(0,{color:e?[.42,.52,.66]:[1,1,1],roughness:.88}),t.material(1,{color:n("#6f8038"),roughness:.55,translucency:.5}),t.material(2,{color:n("#49331f"),roughness:.95,sheen:.4,detail:[3,260,6e-4,0]}),t.material(3,{color:n("#f4f3ec"),roughness:.6,translucency:.5}),t.material(4,{color:n("#ffd400"),roughness:.4,translucency:.3})}};var ln=96e3,Uo=[0,.855,.68],Ac=(t,e,n)=>[Uo[0]+t,Uo[1]+e,Uo[2]+n],Me={outer:.0125,inner:.0165,upper:.0062,lower:.0068,rows:[[-2e-4,1e-4,10],[3e-4,6e-4,10],[.0016,9e-4,10],[.0016,9e-4,11],[.0028,8e-4,11],[.0046,3e-4,11],[.0075,-.0055,11]]};var Xa=[[1,0,[0,.59,0]],[2,1,[0,.64,.22],.1],[3,2,[0,.82,.515],.05],[4,3,Ac(0,-.05,-.045),.01],[5,1,[.085,.54,.2],.07],[6,5,[.08,.15,.235],.03],[7,1,[-.085,.54,.2],.07],[8,7,[-.08,.15,.235],.03],[9,1,[.08,.59,-.2],.08],[10,9,[.093,.415,-.135],.05],[13,10,[.085,.235,-.32],.03],[11,1,[-.08,.59,-.2],.08],[12,11,[-.093,.415,-.135],.05],[14,12,[-.085,.235,-.32],.03],[15,1,[0,.67,-.29],.04]];var yt=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],Qa=(t,e,n)=>[0,1,2].map(o=>t[o]**(1-n)*e[o]**n),_o=t=>At(t,[]),Fc="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_",kc=["BxrfecBEAvgfdDEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DSROonnBSROonnBLKHmmlBPNLfeeFxwvffeExwvffeEKIFggeDAyvgfeAvutddcBvutddcBzzxeeeBzzxeeeB","BxrfecBBxrfecBEAvgfdDEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DSROonnBSROonnBLKHmmlBPNLfeeFuts888Clkk555BGEBbaaGsrp998Eoooa99CzzxeeeBzzxeeeBzzxeeeB","rmiecaBBxrfecBBxrfecBEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DNLI666ISQMkkjEEDBddcEFEDggfCtts887Eqqp665DAyxaa9Dusr988Ctsr777EzzxeeeBzzxeeeBzzxeeeB","rmiecaBrmiecaBBxrfecBBxrfecBEAvgfdDEAvgfdDDAwdcbCywtbaaBxvt998Cyxv998CFEAcbaDJIEfedDFECccbBEDB888EDCB999BIHF888CEDB888Auts555DPNL777DHGEddcEHGEfeeDrrr888Donn888Bxwu999FGDAhgfDyxvddcByxvddcByxvddcBzzxeeeB","zvqigeGrmiecaBrmiecaBBxrfecBBxrfecBICvigdzHCvigdCyuqdbaBvtqa98AyvsdcbBHEAfedCGFCcbbDzywaaaCCBzaaaDFECbbbEFECbbbFDCBaaaCAzyaaaCuutaaaCCAxcbbDIGDffeEvvu888Cxxw999Czyw887FJFAigfDvspcbazvspcbazAxsfdbCAxsfdbC","zvqigeGzvqigeGrmiecaBrmiecaBExrkheCxsmhebBAvqgebyEztgecCBxrhfcDEzugecBJEzdcaEGCxedbDEAwddbEHDzgfeDJFBgfdDIFAdcbEDAwaa9FDCAbbaCEDBkkjDJGCihgBIFAfedDywuaa9CCyvaa9EFAxcbaFBxucbaEBxtgfcCAxsfdbCAxsfdbCAxsfdbC","zvqigeGzvqigeGzvqigeGsnifc9CExpmidBAunjgdAwrmhebBEyrgdbBDxqlheBLEwqnjBGCwljgDFAuedbEKFAljgDRLEnliDTNGigeCMHBfdbEGCydcbEHFAfecGMKFmljFMIEhgeCIEzljhCJFCdcbEHBugecEMExhfcEJCvgebDKGAfdcGPJDljhCPJDljhCHAtolhD","CysolhBCysolhBCysolhBysmheaxwqjjfbzBunkgcCwsmfc9Dwsndb8zDwogeaGIBtplgyNHArnkDLExnkgDOIApmjBQKCjheCQKDkigEPIBhfdENHzjheDKGzkifFQMFnljHMHBljhCOJDpnlCNHBmkhCMDuokgCQEvnjfCPGwifcFKFzecaDTMEmkhEIDwmjgBHAtolhD","HCwlkiCHCwlkiCHCwlkiCGzqokfyBumjfbBCumifbCysleb8Dwrlec9BCwofdaDKDusoiCRNFxuqDRMFqnkDVNEpnjDUMDqokDYPFpmjGUMDsolBUMDnliGWOFomjETNEqokFMGzmkhDNHzqnkCMFxkhdENBrlhcFUGtsngDTIvlieEEysdb9DSJBqnkEUMCsokBMExmjgE","CBAponyNJDpnkGNJDpnkGJBrtohCIyookezDvneb8Fwqjeb8Btpkca7Dxsma86EPHzuqkzSOGvtoGTOHyvrDVOGspmCYOEwsnCTKBxtnCULBuqlCWNDpmjEYQGurmDWPGwtoFSKAtqlCSJzuqlDRHytoiDTFstngBXItpkeDZKxkhcINDsifcESLDsokGWOEwsnDXPFurmE","CBAponyCBAponyOKDwvsELDuyriBJzoqlfzEwngd8EDvmieaCztnca7Evqlca7CTLCmjfIUPHzwqEXQIEAvBWPGBxtEWNExtoDULAvrmCVLBvrmEUKAtpkC-RHvrmIYRIBwrDRIzwsmATIyxsmDQDrxqiARFsnjeEVHtmidD_NvlhcE_LwqlfFXPGCxrGXOEsplGZQHCytE","xvrrpnxxvrrpnxLHBqolEMFwAvnBMCrtohCIzplhcCBulfc8EFxpeb8Exqjfc8ETLClhcEUOGzwrBTMFyuqCVOHyuoBWPGAxrHVMDCxsCTJztpkEWOFCysEXQHDzuGUNEDysBNGyzupDSKAAtlAOCopkdGNDshfbFWKzeb9F_PAfdaG_SDtpiF_UHJDwBZQHzvqEZSKAxsG","AxstqmBAxstqmBCztljgyMGzzvpDNFvwrkzKBqpkfCBtlieaCxqhhe9CzsijfaCPJzmicFTNFyvrGLEwsoiAQJByunAWPIJFzAUOFFBvAVMDzunCWQHGAuzTOGFCxFRLDGBvCZTMCytAXPFxrkCQDpnicELExmjgEVLAkheD_PDqmiE_VIEAuC_TJIDxDZSKLHACZSKAxsG","CzunlhFCzunlhFvrmmjfAMHArojEQJAyunCKBrnkeCAtkc97ICulgc8FGyomicBPIxlieGXRJCytEJDxwsmCQJCDysATOGJFzBUOGHDxBTMEGBuATNFIEyCUQJJFyGUPINJCCZUNNICA-PGztlCRFsplfELDuplgE_UIrojD_WJwsnFUNEwrmE_TJIDxDZSKLHACZSKLHAC","DAuomiCDAuomiCytnlieAIExnkfwSMDxupEQJykgbEDvnb86HHzojfaGMFulieHRKzmjfJVRKvsoGHButpkAPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHETQLOLFvZWPSPJAZSJDyrCOFtpkfDRFtojeD_WKFzrGYQGkgdvKzorlfAKzorlfAZSKLHACZSKLHAC","GEAyvrECzumkgzxrlmjeDytmnjfxTMCxtoGNEulhdGFyofd9GOIzkhdGSLCkieISOGAytFOKFxupEHButpkAPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHETQLOLFvZWOUNEJ_RFFAtyUKzrmgG_OytngD_UHsniBNCspkfyKzorlfAKzorlfAKzorlfAZSKLHAC","HFBuspDEztkifBAuolieCCxqokfqPJAurlFIBslieHEyrdb8DOJBkieJSQMzxsFPNIAyvCOKFxupEOKFxupEPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHE_UKSJAF_UKSJAF-QFFzsAVKzztmF_TEtoiFTKynjdwRHxtmgxRHxtmgxRHxtmgxKzorlfAKzorlfA","DzvspmDEysljfAAunnjfAKFyqniwNIBsqlDLGznkhENLEmkgHQPKwvsGSQMzxsFPNIAyvCPNIAyvCOKFxupEOKFxupESQKLIECRPKMJEDSQKLICzVTMSNHD-ULUOHD-ULUOHD-ULUOHD-RIFztCYNAxsnE_UIzunDXLxnjdxULDrleDULDrleDULDrleDULDrleDULDrleD","HBvurmABwpnkfBxtnpkfuNJDrnkENIAqojGRPKywsBRPLqpnIQPKwvsGQPKwvsGPNIAyvCPNIAyvCPNIAyvCOKFxupESQKLIECRPKMJEDSQKLICz-UMOKED-UMOKED-UMOKED-UMOKED_TIBxrB_THyupC-ULEAuE_QDqlfxYSJsngCYSJsngCYSJsngCYSJsngCYSJsngC","HBvurmAwrmhfeBPNLnkgANHznlhCUPGpnjFTRNvuqGRPLqpnIRPLqpnIQPKwvsGQPKwvsGPNIAyvCPNIAyvCPNIAyvCSQKLIECRPKMJEDYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFHZTJJDwv_UIMGyw_WNEAvEXSJplhF_WMCwpF_WMCwpF_WMCwpF_WMCwpF_WMCwpF","wrmhfeBwrmhfeBPNLnkgAHBstpjBPNGwupETRNvuqGTRNvuqGRPLqpnIRPLqpnIQPKwvsGPNIAyvCPNIAyvCPNIAyvCPNIAyvCYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFH-QFNGzs_SHNGyt-WOvutD_UKAxty_WLMHBD_WLMHBD_WLMHBD_WLMHBD_WLMHBD"],zc=["tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeusomigewsomigew","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCCBAba9wJIGeeeuJIGeeeuJIGeeeuJIGeeeusomigewsomigewsomigewsomigew","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCCBAba9wCBAba9wVTQpppFVTQpppFsomigewsomigewsomigewsomigewsomigew","uutaaaDwvucbbCCBzbbaEEDChgfCEDBhhgDMKIjjiExwvca9AKJHa87zIHFjhgAYVRgecwsomigewsomigewsomigewsomigewsomigewsomigew","pppbbbDuut888GGFEdddCAAzdddDAzyggfAJIGjiiCDCB987FIHEba9ADByfeeBNMJdbaBpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbz","srr999FvutaaaFBAz888EEDCgggBJIGeeeEKJHjjjBIHFccbDIHF988CCAycbbDIGEfdcCpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbz","ttscccAAzyeeeCFECdddBONKeeeDFEDhhhAONLlllyOMKjjiCHGEfedCAzycccEwutihgAwutihgAwutihgApnkfdbzpnkfdbzeee655Eeee655E","qqqdddCBAzcccCHGFcccDMLJcccDNLJgggCLJHgggCKJHiiiDPOMlllDQOMgggBtsrfeeAtsrfeeAqpocbbzqpocbbzeee655Eeee655Eeee655E","rqqbbbDCBAcccDKJHgggCTRPeeeDNMKgggCKJHiihBEDCjjjEJIGjjjCPOLlllCGFDjiiFqpocbbzqpocbbzeee655Eeee655Eeee655Eeee655E","tssccczCCAfffCRQNiiiDVTQiiiETRPeeeEONKfffADCBhhhzJIGjjjCONKlllBIHFlllABAzbaaBeee655Eeee655Eeee655Eeee655Eeee655E","rrqccbCHGEffeCUSPpppEZWSoooDTROiiiDFFDdddCDCBcccDDCBgggAEECjjjDHGFhhhBGFDllkCxwv888Dxwv888Dxwv888DBAzlllzBAzlllz","zyxeeexSQOhhgGVTPxwvyVTQssrDRQNoonBFEDhhhFwwvdddAFEDgggyEDCfffCxwvdddCzzygggCCBAiiiGCBAiiiGBAzlllzBAzlllzBAzlllz","FECddcCTPLjigFWTPtsrGWUQvvuCQNKponDLJFponDHGEjjiBBAzggfACBAfffyyyxfffByxwdddEDCAiiixBAzlllzBAzlllzBAzlllzBAzlllz","FECfeeBPLHhgfFPKGrqoBWUQvvuCQNKponDLJFponDJGEjihAAzyhggzxwvdddByxweeeBwwveeeABAzcccCBBzeeeEBBzeeeEBBzeeeEAAyiiiJ","uts777EGCzjhgCLFCljhELFCljhENLJtrrAVTOponMVTOponMJHEiihxuutcccDyxweeeAssr888ArrqbbbAvvueeeyvvueeeyAAyiiiJAAyiiiJ","wtsaa9GKDzmjiyBwtigeyDAyihgGNLJtrrAWUQEDBDXUQxwuDVSMqpoFNKFcbbCxwvaa9EqqobbbDppoaaaBqppeeezxwveeeCAAyiiiJAAyiiiJ","GCyljiCTKEspmDXLDqnjDNGBtplCSQMzxvARQMqpoESQMnnlEYVOFEABWTMpooLMJCeeeDFBxbbbDywudddCuttcccDyyxdddEzzxdddIzzxdddI","HByoljCTKDzurAYLExrnFOFxvplBVQLwurBVTQrqpEVTOvusF-XQSQMB-XQSQNJVTPqqpFJIGddcACCAhhhvuttcccDyyxdddEzzxdddIzzxdddI","FAwuqoBUKEytqB_NGHzuDWJzDvpB_XQHCyE_ZTTROF-ZTNLIK_XRWTOD-XPUSLCWUNFFBzUSMyyvDMKHttrIDCAhhhxDCAhhhxzzxdddIzzxdddI","TROzusBVTQGCzD-VRMGDy-RILEyz_YTKFAC-ZVUSPzZZW-XTB_ZTUQMF-XOQOHyYVMFEzFZWOCByDQPJkkjHzzxcccFzzxcccFzzxcccFzzxcccF","TROzusBVTQGCzD_ZTRPNE-XTMJDBZWSECzB_YTFECzZWSJHFFYUQDAvD_VLLGzEZWLPNGAZWNLKFFXVOnnlKSRNoomFSRNoomFSRNoomFSRNoomF","TROzusB_YTVTQw_YTVTQw_YTIHFEXURtssHXVRjjjJVSNzxwEYQGJExy_TIJExC_VMWQJv_XMOLFAXVOponGNLJrqqwNLJrqqwNLJrqqwNLJrqqw","_YTNMKz_YTNMKz_YTNMKz--UHGEDWUQkjjDJHEhhhEMFxnlizYPEyupC_SHNHBG_TKWPHD_VMKIDDXVPAzxFNLJrqqwNLJrqqwNLJrqqwNLJrqqw","ZZYEDCDZZYEDCDZZYEDCD_ZTGFECWUQkjjDXNDyvqE_PDDxrDTLAFzsDXOFCxtFYRKKGCxWTMtsqETRNyxvHTRNyxvHTRNyxvHNLJrqqwNLJrqqw","ZZYEDCDZZYEDCDZZYEDCD_ZTGFEC_QCOGxD_QCOGxD_QDJDvBZPDICuz_RGJExz-UMMIDEWTMwwtFPOKBAyBPOKBAyBPOKBAyBPOKBAyBPOKBAyB","ZZYEDCDZZYEDCDZZYEDCDUKywsmCUKywsmC_QDqpoM_QDNHxA_RFHCxD_UJQKDyZTKLHCyWTLBAxGPOKBAyBPOKBAyBPOKBAyBPOKBAyBPOKBAyB","_WMFAxt_WMFAxtYMzOFvBYMzOFvBYMzOFvBYQHvsqG_QELEwz_SHEBvE_VJIEzAZWMROHD-XNzywE-XNzywE-XNzywEPOKBAyBPOKBAyBPOKBAyB","_YTpppI_WMFAxt_WMFAxtVKzCxrCVKzCxrC-PEvsoB_SFKDwA_UJAxtH_VLAxtHZWOQOJz_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFyPOKBAyB","_YTpppI_WMFAxt_WMFAxtXOFtroBTKAqolJ-PDpnkH_SGIDvF_VKQMFAZVMAyvGXVOzywD_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFy","_YTpppIYVStrpG_VQtqoEYOEpmkI-ODvroD-PEtqnD_TJMGAz_WMByvGZUNutrKQOMjiiDQOMjiiDQOMjiiD_YOKJFy_YOKJFy_YOKJFy_YOKJFy","XOHxuqE_RHzvqB-QGpljH_RGvsoF_PEwsoz-QFAxrC_RIEzuC_WLjihFSPLqqoAMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz_YOKJFy_YOKJFy","ZQFytnF_SIytoFXOFuqmC_SGBwrD_QGAvqy_RIAwsCZSIBxtzUQIihfDCAynnmCMLIfffzMLIfffzMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz","-THDztA-SIxsnFYPGxtpD_ULspmI-SICytCZRIusoFWRJutqCKIEjjiAIHFllkJIHFllkJIHFllkJMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz","_UIEAvA_TIFAwz_SIEAvC_VMyuqI_ULIEACXQJqnlCKHDrqoyIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJMLIfffzMLIfffzMLIfffz","_UKFBwA_SJFBxA_VLEBwB_XOJFAC_VOCywETLFolhwKHDrqoyIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJMLIfffz","_WKIEzA_VLEBxF_VLEBwB_XOJFAC_VOCywETLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJ","_WKIEzA_VLEBxF_VLEBxF_XOJFAC_VOCywETLFolhwTLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJ","_WKIEzA_VLEBxF_VLEBxF_VLEBxF_VOCywETLFolhwTLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJ"];function ts(t){let e=t.length,n=t[0].length/7,o=t.flatMap(s=>Array.from({length:n},(r,c)=>Array.from({length:7},(l,a)=>{let i=Fc.indexOf(s[c*7+a])/63;return a<6?2.4*i**2.2:i})));return(s,r)=>{let c=Math.min(n-1.001,Math.max(0,s-.5)),l=Math.min(e-1.001,Math.max(0,r-.5)),a=Math.floor(c),i=Math.floor(l),h=u=>{let d=(v,M)=>o[(i+M)*n+a+v][u];return(d(0,0)*(a+1-c)+d(1,0)*(c-a))*(i+1-l)+(d(0,1)*(a+1-c)+d(1,1)*(c-a))*(l-i)};return[[h(0),h(1),h(2)],[h(3),h(4),h(5)],h(6)]}}var Tc=ts(kc),Cc=ts(zc),be=.00115,Za=[Math.sin(.4),Math.cos(.4)],Ee=[Math.cos(.36),Math.sin(.36)],Dc=(t,e,n)=>Tc((640+(n*Za[1]-t*Za[0]-.1566)/be-150)/24,(262+(.775-e)/be-240)/24),Ic=(t,e,n)=>Cc(t/be/8,(248.5-(e*Ee[0]-n*Ee[1])/be-112)/8),Ae=[1.2,.95,.6],Lc=[.31,.205,.14],ye=[1.9,1.82,1.7];function Bc(t,e,n,o,s,r){let c=s>=5&&s<=14,l=s===15,a=c?A(0,-.7,o[0]*r):0,i=dt((e-.43)/.3),h=.054-.01*A(.55,.9,i),u=.0016,d=.15,v=.04,M=2.4,k=.62,T=V(V([0,-1,-.15],[0,-.85,-.52],A(.05,.35,i)),[0,-.5,-.86],A(.6,.95,i));if(l)T=[0,-1,-.08],h=.064,d=.26,M=2.4;else if(c){let S=s<=8,q=A(S?.28:.26,.48,e);T=[0,-1,S?-.15-.25*q:-.1-.75*q],h=.018+.03*q,u=.0014+7e-4*q,d=.13+.03*q,v=0,M=3.2-.6*q,k=.3+.32*q;let N=A(-.2,-.75,o[2])*A(.1,.2,e);h+=.014*N,d+=.09*N}else{let S=A(-.3,-.8,o[1]);if(T=V(T,[.1*r,-.6,-.7],S),v+=.35*S,h+=.012*S,M+=.9*A(.55,.9,i),s===2||n>.27){let q=A(.2,.75,o[2]);T=V(V([0,-.72,-.7],[0,-.1,-1],A(.3,.9,o[1])),[.12*r,-1,0],q),h=.052+.02*q,u=.0017,d=.17,v=.06,M=2.5}}let[I,B,b]=Dc(t,e+T[1]*h*.6,n+T[2]*h*.6);if(c){let S=A(.2,.06,e),q=A(.055,.03,e)*A(.0045,.001,Math.min(...[-.021,0,.021].map(N=>Math.abs(t-(s<=8?.08:.083)-N))))*A(-.1,.5,o[2]);I=V(I,[.98,.76,.5],.45*S),B=V(V(B,[.42,.3,.18],.45*S),[.05,.035,.025],q),I=V(I,[.16,.12,.08],q),b-=.12}let y=Math.max(a,l||c?0:A(-.4,-.9,o[1]));return{density:M,under:c?.2:.38,length:h,width:u,lift:d,hang:v,clump:k,flow:T,light:V(I,Ae,y*.75),dark:V(B,yt(Ae,.5),y*.7),mean:b,deep:c?.68:.46,stray:.3}}function Sc(t,e,n,o,s,r,c,l){let a=A(.005,-.08,n),i=A(.035,.06,t)*A(.035,.005,e)*A(.035,-.01,n),h=Math.max(a*A(.05,.085,t)*A(.05,-.005,e),A(-.082,-.12,e)*A(.045,-.03,n)),u=A(.04,.06,e)*A(-.03,-.07,n),[d,v]=[t-.0855,e-.047],M=d*.314+v*.95,k=(d*.95-v*.314)/(.004+.026*Math.max(0,1-M/.075)),T=t>.052&&e>.03&&n<-.05?A(-.008,.006,M)*A(-1.25,-.95,k):0,I=[t*r,e+.035,(n-.07)*1.15],B=Math.hypot(...I)||1,b=V(V(I.map(l0=>l0/B),[.8*r,-.55,-.35],i),[.5*r,-.9,-.25],h),[y,S]=[t-.0387,e-.0012],[q,N]=[y*.878+S*.479,S*.878-y*.479],K=q<0?Me.inner:Me.outer,z=(N>0?Me.upper:Me.lower)*(1-Math.min(1,Math.abs(q)/K)**te),D=n>-.03&&t>.015?Math.hypot(Math.max(0,Math.abs(N)-z),Math.max(0,Math.abs(q)-K)):1;b=V(b,N>0?[.45*r,1,-.4]:[.75*r,-.7,-.3],A(.011,.002,D)*A(-.017,-.006,q));let w=Math.hypot(t/.0245,(e+.0345)/.0215,(n-.114)/.021),F=s===4?e>-.085&&o[1]>-.5:o[1]<-.8&&e<-.07&&n>-.02&&t<.036||Math.abs(e+.0725)<.0045&&t>.03&&t<.0465&&n<.03&&n>-.01,E=D<(c?.0013:.0042)||w<1||(l?o[0]*r<.35-.9*Math.max(0,-o[1])||n>.05&&o[1]>-.25:F),U=.0095+.007*a+.006*i+.028*h+.009*u,H=7e-4+2e-4*a+4e-4*h,C=.12+.03*h+.1*u,_=15-3*a-5.5*h,r0=.3+.2*a+.12*h,X=.7-.12*a;n>.03&&(U=.0065,H=7e-4,C=.09,_=17,r0=.15,X=.85),U*=.45+.55*A(0,.014,D);let[u0,t0,h0]=Ic(t+b[0]*r*U*.6,e+b[1]*U*.6,n),w0=A(-.12,-.15,e*Ee[0]-n*Ee[1]),F0=s===4?A(.03,.055,n):0;u0=V(V(u0,Ae,w0),ye,F0),t0=V(V(t0,yt(Ae,.42),w0),yt(ye,.5),F0),h0+=(.62-h0)*w0-.07*A(.03,.06,e);let T0=A(.008,.02,e)*A(.066,.05,e)*A(.07,.05,t),L0=Math.exp(-(((t-.021)/.0095)**2)-((e+.028)/.016)**2)*A(-.02,.01,n);if(u0=V(yt(u0,1-.3*T0),[.72,.47,.24],.5*L0),t0=V(yt(t0,1-.25*T0),[.3,.16,.07],.5*L0),T){let l0=A(.3,.7,k)*A(.052,.034,M),bt=A(.02,.06,M),C0=A(-.45,-.95,k)*A(.04,.01,M),c0=V(V(Lc,[.17,.135,.112],bt),[.03,.02,.014],.8*C0);b=V(b,V([.3*r,1,-.1],[.95*r,.4,.2],l0),T),U=.0115+.0155*l0,H=8e-4+2e-4*l0,C=.12+.14*l0,_=13,r0=.35,u0=V(u0,V(c0,ye,l0),T),t0=V(t0,V(yt(c0,.34),yt(ye,.4),l0),T),h0+=(.55+.15*l0-h0)*T}let Q=c?Math.max(A(.0036,.002,D),.9*A(.005,.002,D)*A(-.009,-.013,q)):A(.0012,4e-4,D);if(l){let l0=s===4?A(-.083,-.092,e):0;U=.0075,H=7e-4,C=.16,_=9,r0=.35,b=n>.055?[.35*r,-1,.1]:[.55*r,-.75,-.6],u0=V([.075,.088,.115],[.5,.5,.5],l0),t0=V([.02,.02,.022],[.09,.095,.11],l0),h0=.45}else if(s===4&&n>.02){let l0=A(-.094,-.086,e)*F0;u0=V(u0,[.26,.28,.32],.8*l0),t0=V(t0,[.05,.055,.065],.8*l0)}return{density:E?0:_,under:.3,length:U,width:H,lift:C,hang:.06*h,clump:r0,flow:b,light:V(u0,[.03,.028,.027],Q),dark:V(t0,[.012,.012,.012],Q),mean:h0,deep:X,stray:.12+.14*h}}function Rc([t,e,n],o,s,r){if(r!==0&&r!==11&&!(r===10&&s===4))return null;let c=t<0?-1:1,l=s===3||s===4,a=l?Sc(Math.abs(t),e-Uo[1],n-Uo[2],o,s,c,r===11,r===10):Bc(Math.abs(t),e,n,o,s,c),i=v0(t*16+3,e*16,n*10),h=(.5*v0(t*13+7,e*13,n*13)+.35*v0(t*34,e*34+5,n*34))*A(.012,.045,a.length);a.flow=mt(a.flow,o),a.flow=mt(a.flow.map((M,k)=>M+h*(o[(k+1)%3]*a.flow[(k+2)%3]-o[(k+2)%3]*a.flow[(k+1)%3])),o),a.lift*=1+.4*i,a.light=a.light.map(M=>Math.max(M,.001)),a.dark=a.dark.map(M=>Math.max(M,.001));let u=(3.05/(2.8+2.05*o[1]+.55*o[1]*o[1]))**.75;a.light=yt(a.light,1.08*u*(1+.08*i));let d=A(.7,2.2,Math.log(a.light[1]/a.dark[1]));a.dark=Qa(yt(a.dark,(.92-.42*d-.2*A(.3,.9,o[1]))*u),yt(a.light,.75),.6*A(.03,.016,a.length)*(l?.15+.7*A(.5,1.3,a.light[1]):.35));let v=yt(Qa(a.dark,a.light,a.mean),.6+.35*A(.03,.016,a.length));return a.skin=[...v,Math.log(a.light[1]/a.dark[1])],a}var Pc=`${fe}${bo}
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
`;var Ht={skeleton:Xa,neck:2,head:3,jaw:4,tail:15,coat:(t,e=ln)=>xo(t,Rc,e,5,ln*to),create(t,e,n){let o=wo(t,n,ln),s=U0(t,e,{skin:Pc,coat:!0,hair:o});return s.skeleton(Xa),s.hair=o,s},dress(t,e){let n=e?.85:1;t.hair.dim(n),t.material(0,{color:[n,n,n],roughness:1}),t.material(2,{color:[.011,.015,.021],roughness:.7,metalness:.75}),t.material(10,{color:_o("#0f0c0c"),roughness:.75,metalness:.5}),t.material(11,{color:[n,n,n],roughness:1}),t.material(3,{color:_o("#b8ac99"),roughness:.6,glow:e?.15:0}),t.material(6,{color:_o("#1c1a18"),roughness:.35}),t.material(7,{color:_o("#2a1013"),roughness:.9}),t.material(8,{color:_o("#c06a80"),roughness:.9}),t.material(9,{color:[1.6*n,1.52*n,1.36*n],roughness:.5})}};var Y=1/2.24,I0=-.1,it=1.45,vs=.42,qc=0,os=.24,lt=-5.4,co=5.4,z0=-5.2,ot=4.4,x0=240,W0=230,_c=1.3,xs=3.4,vt=it+.22,Nt=128,Ot=384,es=256,ns=768,Uc=1/60,Te=8,ko=.3,q0=.78,ze=g0.length*Y,Ho=it-ze-.02,Hc=g0.floor*Y,k0={f:[2.05,.05],w:[1.86,-.42],g:[1.9,1.16],c:[2.12,.42]},io=it+.1,ao={f:Y,w:Y,g:Y,c:.42/.36*Y},dn={f:1.87*Y,w:.98*Y,g:.98*Y,c:.4*Y},Nc={f:"farmer",w:"wolf",g:"goat",c:"cabbage"},ct={f:.62,boat:.46,w:.62,g:.52},No={f:.56,w:.54,g:.45},as=.65,Oo=.5,Oc=.65,Gc=.5,Fe=.95,ss=.62,Wc=.48,Kc=2.8,rs=5,Jc={hop:.17,row:.26},Fo=1.4,jc=.5,Vc=1.5,cs=.55,$c=.92,is=.09,ls=.43,fs=.4,Yc=.4,Xc=.45,hs=.36*Y,us=g0.floor+.315,zt=2*Math.PI,Qc=9500,Zc=480,fn=900,hn=30,t1=.8,ds=[[-.95,-1.15,.13,.4,0],[-.62,-.92,.1,2.1,1],[-1.05,-.62,.085,4,0],[.82,-1.62,.12,1.2,0],[1.02,-1.3,.09,5.1,1],[.6,-1.95,.08,3.3,0],[-.4,-2.2,.1,.9,1],[-.85,-2.5,.08,2.6,0]];function mn(t){let e=t;return()=>(e=e*16807%2147483647,(e-1)/2147483646)}var Ce=(t,e,n)=>{let o=Math.min(1,Math.max(0,(n-t)/(e-t)));return o*o*(3-2*o)};function ke(t,e){let n=Math.imul(t,374761393)+Math.imul(e,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function ro(t,e){let n=Math.floor(t),o=Math.floor(e),s=t-n,r=e-o,c=s*s*(3-2*s),l=r*r*(3-2*r),a=ke(n,o),i=ke(n+1,o),h=ke(n,o+1),u=ke(n+1,o+1);return a+(i-a)*c+(h-a)*l+(a-i-h+u)*c*l}var Go=t=>.09*Math.sin(.62*t-.48)+.035*Math.sin(1.7*t+1.1);function Tt(t,e){let n=Math.abs(t-Go(e)),o=Math.max(0,1-(n/it)**2),s=Ce(it,it+os,n),r=.026*(ro(t*3.1,e*3.1)-.5)+.012*(ro(t*9.3+4,e*9.3)-.5),c=.04*(ro(t*.9+7,e*.9)-.5)+.014*(ro(t*3.7,e*3.7+3)-.5),l=.07*Ce(it+os,it+2.6,n);return I0-vs*o**1.15+r*o+(qc-I0)*s+(c+l)*s}var Bt=new Float32Array((x0+1)*(W0+1));for(let t=0;t<=W0;t++)for(let e=0;e<=x0;e++)Bt[t*(x0+1)+e]=Tt(lt+(co-lt)*e/x0,z0+(ot-z0)*t/W0);function It(t,e){let n=Math.min(x0-1e-4,Math.max(0,(t-lt)/(co-lt)*x0)),o=Math.min(W0-1e-4,Math.max(0,(e-z0)/(ot-z0)*W0)),s=Math.floor(n),r=Math.floor(o),c=n-s,l=o-r,a=r*(x0+1)+s;return(Bt[a]*(1-c)+Bt[a+1]*c)*(1-l)+(Bt[a+x0+1]*(1-c)+Bt[a+x0+2]*c)*l}function o1(){let t=new Float32Array((x0+1)*(W0+1)*3),e=new Float32Array((x0+1)*(W0+1)*3),n=new Uint16Array(x0*W0*6),o=(co-lt)/x0,s=(ot-z0)/W0,r=(l,a)=>Bt[Math.min(W0,Math.max(0,a))*(x0+1)+Math.min(x0,Math.max(0,l))];for(let l=0;l<=W0;l++)for(let a=0;a<=x0;a++){let i=l*(x0+1)+a,h=-(r(a+1,l)-r(a-1,l))/(2*o),u=-(r(a,l+1)-r(a,l-1))/(2*s),d=Math.hypot(h,1,u);t[i*3]=lt+o*a,t[i*3+1]=Bt[i],t[i*3+2]=z0+s*l,e[i*3]=h/d,e[i*3+1]=1/d,e[i*3+2]=u/d}let c=0;for(let l=0;l<W0;l++)for(let a=0;a<x0;a++){let i=l*(x0+1)+a;n.set([i,i+x0+1,i+1,i+1,i+x0+1,i+x0+2],c),c+=6}return{positions:t,normals:e,indices:n,extra:null}}function ms(t,e){let n=[],o=[],s=[];for(let r=0;r<=e;r++)for(let c=0;c<=t;c++)n.push(2*c/t-1,0,2*r/e-1),o.push(0,1,0);for(let r=0;r<e;r++)for(let c=0;c<t;c++){let l=r*(t+1)+c;s.push(l,l+t+1,l+1,l+1,l+t+1,l+t+2)}return{positions:new Float32Array(n),normals:new Float32Array(o),indices:n.length/3>65535?new Uint32Array(s):new Uint16Array(s),extra:null}}function pn(t,e,n,o,s,r){let c=s-n,l=r-o,a=Math.max(0,Math.min(1,((t-n)*c+(e-o)*l)/(c*c+l*l)));return Math.hypot(t-n-a*c,e-o-a*l)}function un(t,e,n){let o=Math.sign(t)||1,s=o*io;return S0.every(r=>Math.hypot(t-o*k0[r][0],e-k0[r][1])>n&&pn(t,e,o*k0[r][0],k0[r][1],s,q0)>n*.8)&&pn(t,e,o*k0.f[0],k0.f[1],o*k0.c[0],k0.c[1])>n*.8&&!(Math.abs(e-q0)<.6&&Math.abs(t)<io+.25)}function e1(t,e){let n=Math.sign(t)||1,o=S0.reduce((s,r)=>Math.min(s,Math.hypot(t-n*k0[r][0],e-k0[r][1]),.08+1.3*pn(t,e,n*k0[r][0],k0[r][1],n*io,q0)),Math.hypot(t-n*io,e-q0));return Math.max(0,Math.min(1,1.25-o/.2))}var Gt=(function(){let e=mn(7),n=[],o=[],s=[],r=[],c=(a,i,h)=>Go(i)+a*(it+h);for(let a of[-1,1]){for(let i=0,h=0;i<9&&h<600;h++){let u=-2.6+e()*4.6,d=c(a,u,-.06+e()*.14);if(un(d,u,.24)){let v=.025+e()*.045;n.push([d,It(d,u)+v*.25,u,v*1.3,v*.8,v,e()*6.3,1]);for(let M=0;M<2;M++){let k=.012+e()*.02,T=d+a*(e()-.4)*.12,I=u+(e()-.5)*.2;n.push([T,It(T,I)+k*.3,I,k*1.3,k*.75,k,e()*6.3,1])}i+=1}}for(let i=0,h=0;i<6&&h<600;h++){let u=a*(it+.45+e()*1.6),d=-2.2+e()*3.9;if(un(u,d,.32)){let v=.025+e()*.03;n.push([u,It(u,d)-v*.25,d,v*1.3,v*.6,v,e()*6.3,0]),i+=1}}[-2.1,-1.35,-.45,1.75,2.2].forEach(i=>{for(let h=0;h<4;h++){let u=i+(e()-.5)*.22,d=c(a,u,-.02+e()*.09);o.push([d,It(d,u),u,.2+e()*.12,.02+e()*.035,(a<0?1:-1)*Math.PI/2+(e()-.5)*.9])}}),s.push([a*3.2,It(a*3.2,-1.2),-1.2,.3],[a*2.15,It(a*2.15,-2.05),-2.05,.24],[a*3.15,It(a*3.15,1.35),1.35,.27]);for(let i=0,h=0;i<12&&h<900;h++){let[u,d]=[a*(it+.45+e()*1.9),-2.4+e()*4.4],v=e()<.45?1:0;if(un(u,d,.16)&&!s.some(([M,,k,T])=>Math.hypot(u-M,d-k)<T*1.7)){for(let M=0,k=4+Math.floor(e()*8);M<k;M++){let[T,I]=[e()*zt,.2*e()**.7],[B,b]=[u+Math.sin(T)*I,d+Math.cos(T)*I];r.push([B,It(B,b),b,.045+e()*.03,v])}i+=1}}}let l=[[-3.4,-2.1,2.9,.08,.5],[-1.95,-3.1,2,.06,2.1],[-4.2,-.3,2.5,.1,4.4],[3.05,-2.2,3.1,.07,3.2],[4.1,-.6,2.5,.09,1.3],[2,-3.3,1.9,.05,5.2]].map(([a,i,h,u,d])=>[a,It(a,i),i,h,u,d,1-Ce(0,xs,i-z0)]);return{stones:n,cattails:o,bushes:s,flowers:r,grove:l}})();function M2(t){let e=t<520;return{target:[0,.08,.3],points:[[-2.24,I0,-.7],[2.24,I0,-.7],[-2.24,I0,1.42],[2.24,I0,1.42],[-k0.f[0],dn.f+.3,k0.f[1]],[k0.f[0],dn.f+.3,k0.f[1]]],margin:e?.86:.95,azimuth:0,elevation:e?.72:.56,minElevation:.2,sway:e?.05:.1,period:34,nearest:.3,farthest:1.12,roam:{x:[-2.35,2.35],y:[.08,.72],z:[-1.4,1.5]}}}var Z=t=>t.toFixed(5),xn=`vec2(${Z(2*vt/Nt)}, ${Z((ot-z0)/Ot)})`,vn=8,ws=`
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
`,wn=`
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);

  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
`,Wt=`
uniform sampler2D uGround;

float ground(vec2 p) {
  vec2 uv = (p - vec2(${Z(lt)}, ${Z(z0)})) / vec2(${Z(co-lt)}, ${Z(ot-z0)});

  uv = (uv * vec2(${x0}.0, ${W0}.0) + 0.5) / vec2(${x0+1}.0, ${W0+1}.0);

  return texture(uGround, uv).r;
}

float sheltered(vec2 p) {
  return texture(uGround, (p - vec2(${Z(lt)}, ${Z(z0)})) / vec2(${Z(co-lt)}, ${Z(ot-z0)})).g;
}

vec2 waterUv(vec2 p) {
  return vec2((p.x + ${Z(vt)}) / ${Z(2*vt)}, (p.y - ${Z(z0)}) / ${Z(ot-z0)});
}

float edgeFade(vec2 p) {
  float d = min(min(p.x - ${Z(lt)}, ${Z(co)} - p.x), ${Z(ot)} - p.y);

  return smoothstep(0.0, ${Z(_c)}, d) * smoothstep(0.0, ${Z(xs)}, p.y - ${Z(z0)});
}
`,gs=`
float meadowSun(vec3 world, vec3 n) {
  vec2 c = abs((uLightViewProj * vec4(world, 1.0)).xy);
  float shade = smoothstep(0.62, 0.95, sheltered(world.xz + uLightDir.xz * 1.5));

  return mix(shadowAt(world, n), shade, smoothstep(0.8, 0.98, max(c.x, c.y)));
}
`,n1=`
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
`,a1=`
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
`,s1=`
in vec3 vWorld;
in vec3 vNormal;
uniform vec3 uSoil;
uniform vec3 uMud;
uniform vec3 uSand;
uniform vec3 uStone;
uniform vec4 uWorn[12];
${wn}${Na}
${Wt}${gs}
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
  float above = vWorld.y - ${Z(I0)};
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
`,r1=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aBlade;
layout(location = 4) in vec4 aVary;
uniform float uTime;
uniform float uWind;
uniform float uLean;
${Wt}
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
`,c1=`
in vec3 vWorld;
in vec3 vNormal;
in float vHeight;
flat in float vShade;
uniform vec3 uBase;
uniform vec3 uTip;
uniform vec3 uDry;
${Wt}${gs}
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
`,i1=`${tt}
uniform sampler2D uState;
uniform vec2 uTexel;
uniform float uFlow;
uniform vec4 uSource[${Te}];
${Wt}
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

  for (int i = 0; i < ${Te}; i++) {
    vec4 s = uSource[i];

    if (s.w != 0.0) {
      vec2 delta = (vUv - s.xy) / uTexel;
      float spot = exp(-dot(delta, delta) / (s.z * s.z));

      next += s.w * spot;
      foam += abs(s.w) * 55.0 * spot;
    }
  }

  vec2 world = vec2(mix(${Z(-vt)}, ${Z(vt)}, vUv.x), mix(${Z(z0)}, ${Z(ot)}, vUv.y));
  float wet = 1.0 - step(${Z(I0-.003)}, ground(world));

  outColor = vec4(next * wet, now.r * wet, min(foam, 1.0) * wet, 1.0);
}
`,l1=`
layout(location = 0) in vec3 aPosition;
uniform sampler2D uWaves;
uniform vec2 uTexel;
uniform float uTime;
${Wt}
${ws}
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
  vec3 p = vec3(mix(${Z(-vt)}, ${Z(vt)}, uv.x), ${Z(I0)}, mix(${Z(z0)}, ${Z(ot)}, uv.y));
  float h = texture(uWaves, uv).r * ${Z(ko)};
  vec2 slope = vec2(texture(uWaves, uv + vec2(uTexel.x, 0.0)).r - texture(uWaves, uv - vec2(uTexel.x, 0.0)).r,
    texture(uWaves, uv + vec2(0.0, uTexel.y)).r - texture(uWaves, uv - vec2(0.0, uTexel.y)).r) * ${Z(ko)} / (2.0 * ${xn});

  slope += fineWaves(p.xz, uTime, 1.0);

  vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y));
  vec3 light = -uLightDir.xyz;

  vBefore = bed(p, refract(light, vec3(0.0, 1.0, 0.0), 0.75));
  vAfter = bed(p + vec3(0.0, h, 0.0), refract(light, n, 0.75));
  gl_Position = vec4(waterUv(vAfter.xz) * 2.0 - 1.0, 0.0, 1.0);
}
`,f1=`
in vec3 vBefore;
in vec3 vAfter;
out vec4 outColor;

void main() {
  float before = length(dFdx(vBefore)) * length(dFdy(vBefore));
  float after = length(dFdx(vAfter)) * length(dFdy(vAfter));

  outColor = vec4(clamp(before / max(after, 1e-12), 0.0, ${vn.toFixed(1)}) / ${vn.toFixed(1)}, 0.0, 0.0, 1.0);
}
`,h1=`
layout(location = 0) in vec3 aPosition;
uniform sampler2D uWaves;
uniform float uHasWaves;
out vec3 vWorld;
out vec2 vUv;

void main() {
  vec2 uv = aPosition.xz * 0.5 + 0.5;
  vec3 world = vec3(mix(${Z(-vt)}, ${Z(vt)}, uv.x), ${Z(I0)}, mix(${Z(z0)}, ${Z(ot)}, uv.y));

  world.y += texture(uWaves, uv).r * ${Z(ko)} * uHasWaves;
  vWorld = world;
  vUv = uv;
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,u1=`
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
${wn}
${Wt}
${ws}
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
    vec2 slope = vec2(r - l, u - d) * ${Z(ko)} / (2.0 * ${xn});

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
  float depth = max(${Z(I0)} - bedPoint.y, 0.0);
  float caustic = uWater.z > 0.5 ? texture(uCaustics, waterUv(bedPoint.xz)).r * ${vn.toFixed(1)} : 1.0;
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
`,d1=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aTag;
layout(location = 3) in vec4 aPad;
layout(location = 4) in float aFlower;
uniform sampler2D uWaves;
uniform float uHasWaves;
uniform vec2 uTexel;
uniform float uTime;
${Wt}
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
    * ${Z(ko)} / (2.0 * ${xn}) * uHasWaves;
  vec3 n = vec3(c * aNormal.x + s * aNormal.z, aNormal.y, -s * aNormal.x + c * aNormal.z);

  p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  p.y += dot(slope, p.xz);
  n = normalize(n - vec3(slope.x, 0.0, slope.y) * n.y);

  vec3 world = vec3(aPad.x, ${Z(I0)} + h * ${Z(ko)} + 0.006, aPad.y) + p;

  vWorld = world;
  vNormal = n;
  vLocal = aPosition.xz;
  vPart = int(aTag.x + 0.5);
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,m1=`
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
`,p1=`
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
`,v1=`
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
`,ps={prowl:0,lunge:0,jaws:0,shake:0,sniff:0,notice:0,graze:0,low:0,gape:0,tug:0,chew:0,startle:0,away:1,buckle:0,fall:0,slump:0,aside:0,sunk:0,grief:0,aim:0,reach:0,height:0};function x1(){let t=[-1,0,0,1,0,0,-.8,.34,0,.8,.34,0,-.52,.68,0,.52,.68,0,0,1,0],e=t.map((o,s)=>s%3===2?1:0),n=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6];return{positions:new Float32Array(t),normals:new Float32Array(e),indices:new Uint16Array(n),extra:null}}var so=t=>t*t*(3-2*t),Lt=t=>Math.min(1,Math.max(0,t));async function y2(){let t=await Promise.all([Kn,Wn,On,Gn].map($a));return Ya((function*(){let n=yield*qo(t[0]),o=yield*qo(t[1]),s=yield*qo(t[2]),r=yield*qo(t[3]);return{w:[n,yield*Ht.coat(n,36e3)],g:[o,yield*rt.coat(o,36e3)],c:[s],farmer:[r,yield*eo.coat(r)],plants:yield*Sa(),banks:yield*ge.meshes(Gt)}})())}function w1(t,e,n){let{gl:o}=t,s={w:Ht.create(t,...n.w),g:rt.create(t,...n.g),c:Qo.create(t,...n.c)},r=eo.create(t,...n.farmer),c=U0(t,Je.mesh()),l=U0(t,Je.lid(),{mask:!0}),a=na.mesh(),i=[U0(t,a),U0(t,a)],h=U0(t,je.mesh()),u=ge.create(t,n.banks,I0),d=Ra(t,{trees:Gt.grove,bushes:Gt.bushes},n.plants),v=new Float32Array(Bt.length*2);Bt.forEach((m,p)=>{v[p*2]=m,v[p*2+1]=d.shelter(lt+(co-lt)*(p%(x0+1))/x0,z0+(ot-z0)*Math.floor(p/(x0+1))/W0)});let M=[...Object.values(s),r,c,l,...i,h,...u,d],k=t.text.batch(56),T={world:!1,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:.2},I=Object.fromEntries([...S0,"ink"].map(m=>[m,new Float32Array(3)])),B=new Float32Array(4),b=new Float32Array(Te*4),y=new Float32Array(48),S=new Float32Array(fn*8),q=new Float32Array(ds.flat()),N=new Float32Array(hn*4),K=mn(23),z=Object.fromEntries(S0.map(m=>[m,{x:0,y:0,z:0,yaw:0,phase:0,walk:0,sit:0,bend:0,high:0,jump:-1,holding:!1,carried:!1,stoop:null,lift:0,...ps}])),D={f:!1,w:!1,g:!1,c:!1,boat:!1},w={start:-10,x:0,z:0,heading:0,splashed:!0},F={x:1e9,z:1e9},E={},U=e&&e.palette||{},H=e&&e.state||0,C=null,_=null,r0=!1,X=null,u0=null,t0=P0(H,"f")?Ho:-Ho,h0=I0,w0=0,F0=0,T0=0,L0=-10,Q=0,l0=0,bt=3,C0=0,c0=null,m0=null,_0=null,Y0=!0;t.floor.height=I0-vs-.6,t.floor.footprint=[0,0,.01,.01],t.floor.contact=0,t.floor.reach=.01,t.floor.pool=.01,t.floor.shadowReach=.01,t.bounds.center=[0,.2,-.3],t.bounds.radius=3.7,t.reflection={height:I0};let Wo=(function(){let p=mn(11),f=[[],[]],g=(L,P,J,G,$,E0=p()*zt,a0=0)=>{f[Math.abs(L-Go(P))<it+.36?0:1].push(L,P,J,E0,p(),G,$,a0)},x=0;for(;x<Qc;){let L=(p()-.5)*8.6,P=-4.4+p()*7,J=Tt(L,P)-I0,G=e1(L,P),$=Lt(1.4*ro(L*1.3+4,P*1.3)+.7*ro(L*4.2,P*4.2)-.55);J<.01+.08*ro(L*7,P*7)||p()<.45*G+(J<.09?.35:0)+(P<-2.6?.4:0)||(g(L,P,(.03+.034*$+.008*p())*(1-.68*G),.012+.022*p(),.45+.6*p()),x+=1)}S0.forEach(L=>[-1,1].forEach(P=>{for(let J=0;J<90;J++){let[G,$]=[p()*zt,.21*Math.sqrt(p())];g(P*k0[L][0]+Math.sin(G)*$,k0[L][1]+Math.cos(G)*$,.015+.011*p()+.04*$,.014,.35+.5*p())}}));let R=[...Gt.grove,...Gt.grove,...Gt.grove,...Gt.bushes];for(let L=0;L<Zc;L++){let[P,,J,G]=R[L%R.length],$=p()*zt,E0=p()**2,a0=G*(L%R.length<3*Gt.grove.length?.064+.06*E0:.75+.5*E0);g(P+Math.sin($)*a0,J+Math.cos($)*a0,.06+(.08-.05*E0)*p(),.012,.5)}for(x=0;x<fn;){let L=p()<.5?-1:1,P=-2.8+p()*5.4,J=Go(P)+L*(it-.05+p()**1.5*.17);if(Math.abs(P-q0)<.62)continue;let G=x*8;S[G]=J,S[G+1]=P,S[G+2]=.1+p()*.15,S[G+3]=p()*Math.PI,S[G+4]=p(),S[G+5]=p(),S[G+6]=(L<0?1:-1)*Math.PI/2+(p()-.5)*1.3,S[G+7]=.0028+p()*.0025,x+=1}for(let L=0;L<hn;L++)N[L*4]=(p()-.5)*5.6,N[L*4+1]=-2+p()*3.6,N[L*4+2]=.12+p()*.45,N[L*4+3]=p();return f.map(L=>new Float32Array(L))})(),Et=Oa(t,{land:`${wn}${Wt}${n1}`,tufts:Wo});[...S0.flatMap(m=>[-1,1].map(p=>[p*k0[m][0],k0[m][1],.17,.25])),[-io-.05,q0,.26,.6],[io+.05,q0,.26,.6]].forEach((m,p)=>y.set(m,p*4));let N0=(m,p)=>U[m]||p,i0=m=>At(m,[]),ft=(m,p,f)=>m.map((g,x)=>g+(p[x]-g)*f);function ht(){let{colors:m,dark:p}=t,f=x=>i0(x).map((R,L)=>R*(p?[.36,.52,.62][L]:1));E.soil=i0(p?"#3a2b20":"#7a5c3e"),E.mud=i0(p?"#251c15":"#4d3b2b"),E.sand=i0(p?"#5f513d":"#c2a87c"),E.stone=i0(p?"#55524e":"#8e8a84"),E.weed=i0(p?"#16261a":"#3e5a2e"),E.reedBase=f("#3f5426"),E.reedTip=f("#97a35c"),E.reedDry=f("#c9b46a"),E.scatter=i0(p?"#0d2b2c":"#2f6058"),E.absorb=[1.55,.62,.72],E.foam=p?[.5,.56,.62]:[.95,.97,1],E.pad=p?[.0351,.1584,.0414]:[.0671,.239,.0328],E.petal=i0(p?"#f1dbe6":"#fff0f5").map(x=>x*(p?.8:1)),E.heart=i0("#f3c63c"),E.red=i0(m.red),E.warm=i0(m.yellow),E.ink=i0(p?m.text:m.ink),E.item=Object.fromEntries(S0.map(x=>[x,i0(N0(x,"#888888"))])),Ht.dress(s.w,p),rt.dress(s.g,p,r0),Qo.dress(s.c,p),eo.dress(r,p,ft([.42,.08,.02],E.item.f,.35)),c.material(0,{color:i0(N0("boat",p?"#d98a12":"#9a4a12")),roughness:.42,detail:[1,14,5e-4,0]}),c.material(1,{color:i0(p?"#8a613d":"#b58552"),roughness:.75,detail:[1,14,5e-4,0]}),c.material(2,{color:i0(p?"#7a5636":"#a87a4b"),roughness:.8,detail:[1,9,6e-4,1]}),c.material(3,{color:i0("#4a3222"),roughness:.55,detail:[1,30,4e-4,2]}),c.material(4,{color:i0("#3a3a3c"),roughness:.35,metalness:1}),i.forEach(x=>{x.material(0,{color:i0(p?"#a98458":"#cfa877"),roughness:.6,detail:[1,10,4e-4,2]}),x.material(1,{color:i0("#3b2a1d"),roughness:.5,detail:[2,40,8e-4,0]})}),h.material(0,{color:i0("#4b6a5c"),roughness:.3,metalness:.3}),h.material(1,{color:i0("#e3e8e6"),roughness:.22,metalness:.6}),h.material(2,{color:i0("#d27a40"),roughness:.5,translucency:.5}),h.material(3,{color:i0("#101012"),roughness:.1}),u.forEach(x=>ge.dress(x,p)),d.dress(p),Et.dress(p);let g=p?[.05,.08,.16]:[0,0,0];M.forEach(x=>x.rim.set(g)),s.c.rim.fill(0),Jo(p?m.surface:m.surface2,T.halo),T.halo[3]=.92,S0.forEach(x=>Jo(N0(x,"#888888"),I[x])),Jo(p?m.text:m.ink,I.ink),t.fog=p?.02:0,Y0=!0}function et(){((p,f,g)=>g.forEach((x,R)=>{let[L,P,J,G,$,E0]=f[x];p.joint(R+1,L,P,J,G,$,E0,0)}))(h,je.joints,["tail"])}let B0=(m,p)=>[p*k0[m][0],k0[m][1]],Kt=m=>m<0?1.2:-1.2,gn=()=>h0+Hc,X0=m=>m*Math.PI/2,De=m=>m-zt*Math.round(m/zt);function Mn(m){if(!C)return(P0(H,"f")?1:-1)*Ho;let p=Lt((m-C.rowStart)/(C.rowEnd-C.rowStart)),f=.016*Math.sin(Math.PI*p)*Math.sin(rs*(m-C.rowStart));return C.from*Ho+(C.to-C.from)*Ho*Lt(so(p)+f)}function yn(m,p,f){let g=m,x=-m,R=p.find(W=>W!=="f")||null,L=R&&R!=="c"?R:null,P=R==="c",J={},G={},$={},E0=[],a0=W=>({ground:W}),O=W=>({boat:W}),e0=W=>a0([W*io,q0]),j=(W,n0,D0,Jt={})=>{let jt=G[W]||0,Vt={t0:jt,t1:jt+D0,kind:n0,phase:$[W]||0,...Jt};return(J[W]=J[W]||[]).push(Vt),G[W]=Vt.t1,Vt},d0=(W,n0)=>W.ground?Math.hypot(n0.ground[0]-W.ground[0],n0.ground[1]-W.ground[1]):Math.abs(n0.boat-W.boat)*Y,f0=(W,n0,D0,Jt,jt)=>{let Vt=d0(n0,D0),Hs=j(W,"walk",Math.max(.3,Vt/Jt),{from:n0,to:D0,distance:Vt,...jt});return $[W]=($[W]||0)+Vt,Hs},K0=(W,n0)=>Math.atan2(n0[0]-W[0],n0[1]-W[1]),O0=(W,n0)=>{let D0=Math.hypot(n0[0]-W[0],n0[1]-W[1])||1;return[W[0]+(n0[0]-W[0])/D0*hs,W[1]+(n0[1]-W[1])/D0*hs]},R0=g*y0.seat,J0=g*(y0.seat+.12),G0=g*.12;if(f){let{hop:W,row:n0}=Jc;return p.forEach(D0=>{let Jt=D0==="f"?R0:D0==="c"?-g*y0.cabbage:-g*y0.cargo,jt=X0(D0==="f"?g:-g);j(D0,"hop",W,{from:a0(B0(D0,g)),to:O(Jt),yaw:jt}),j(D0,"ride",n0,{at:O(Jt),yaw:jt,seated:D0==="f"}),j(D0,"hop",W,{from:O(Jt),to:a0(B0(D0,x)),yaw:Kt(x)})}),{plan:J,rowStart:W,rowEnd:W+n0,arrives:2*W+n0,end:2*W+n0,landings:[W,W+n0],from:m}}let Q0=B0("f",g);if(L){f0(L,a0(B0(L,g)),e0(g),ct[L]);let W=j(L,"jump",ss,{from:e0(g),to:O(g*.22)});j(L,"jump",Wc,{from:O(g*.22),to:O(-g*y0.cargo)}),E0.push(W.t1,G[L]);let n0=W.t1-d0(a0(Q0),e0(g))/ct.f;n0>0&&j("f","wait",n0,{at:a0(Q0),yaw:Kt(g)})}else if(P){let W=B0("c",g),n0=O0(W,Q0);f0("f",a0(Q0),a0(n0),ct.f),j("f","bend",Fe,{at:a0(n0),yaw:K0(n0,W),act:"lift",spot:a0(W)}),Q0=n0}f0("f",a0(Q0),e0(g),ct.f,{holding:P});let ho=j("f","step",as,{from:e0(g),to:O(g*y0.near),holding:P,distance:No.f/2});$.f+=No.f/2,E0.push(ho.t1),P?(f0("f",O(g*y0.near),O(G0),ct.boat,{holding:P}),j("f","bend",Fe,{at:O(G0),yaw:X0(-g),act:"set",spot:O(-g*y0.cabbage)}),j("f","turn",Oo,{at:O(G0),from:X0(-g),to:X0(g)}),f0("f",O(G0),O(J0),ct.boat)):(f0("f",O(g*y0.near),O(J0),ct.boat),j("f","turn",Oo,{at:O(J0),from:X0(-g),to:X0(g)})),j("f","sit",Oc,{from:O(J0),to:O(R0),yaw:X0(g)});let To=G.f+.45,Sn=To+Kc,Be=Sn+.05;if(j("f","ride",Be-G.f,{at:O(R0),yaw:X0(g),seated:!0}),L){j(L,"ride",Be-G[L],{at:O(-g*y0.cargo),yaw:X0(-g)});let W=j(L,"jump",ss,{from:O(-g*y0.cargo),to:e0(x)});E0.push(W.t0),f0(L,e0(x),a0(B0(L,x)),ct[L]),j(L,"turn",Oo*.6,{at:a0(B0(L,x)),from:K0(e0(x).ground,B0(L,x)),to:Kt(x)})}j("f","stand",Gc,{from:O(R0),to:O(J0),yaw:X0(g)}),j("f","turn",Oo,{at:O(J0),from:X0(g),to:X0(-g)}),P?(f0("f",O(J0),O(G0),ct.boat),j("f","bend",Fe,{at:O(G0),yaw:X0(-g),act:"lift",spot:O(-g*y0.cabbage)}),f0("f",O(G0),O(-g*y0.near),ct.boat,{holding:P})):f0("f",O(J0),O(-g*y0.near),ct.boat);let Us=j("f","step",as,{from:O(-g*y0.near),to:e0(x),holding:P,distance:No.f/2}),Co=e0(x).ground;if($.f+=No.f/2,E0.push(Us.t0),P){let W=B0("c",x),n0=O0(W,Co);f0("f",a0(Co),a0(n0),ct.f,{holding:P}),j("f","bend",Fe,{at:a0(n0),yaw:K0(n0,W),act:"set",spot:a0(W)}),Co=n0}if(f0("f",a0(Co),a0(B0("f",x)),ct.f),j("f","turn",Oo*.6,{at:a0(B0("f",x)),from:K0(Co,B0("f",x)),to:Kt(x)}),P){let W=J.f.filter(D0=>D0.kind==="bend").map(D0=>(D0.t0+D0.t1)/2),n0=[a0(B0("c",g)),O(-g*y0.cabbage),a0(B0("c",x))];J.c=[{t0:0,t1:W[0],kind:"rest",at:n0[0]},{t0:W[0],t1:W[1],kind:"carried"},{t0:W[1],t1:W[2],kind:"rest",at:n0[1]},{t0:W[2],t1:W[3],kind:"carried"},{t0:W[3],t1:W[3]+.01,kind:"rest",at:n0[2]}]}return{plan:J,rowStart:To,rowEnd:Sn,arrives:G.f,end:Math.max(...Object.values(G),Be+1),landings:E0,from:m}}let p0=new Float32Array(3),b0=new Float32Array(3);function lo(m,p,f){return m.ground?(f[0]=m.ground[0],f[2]=m.ground[1],f[1]=Tt(f[0],f[2])):(f[0]=Mn(p)+m.boat*Y,f[1]=gn(),f[2]=q0),f}let Ms=m=>Math.max(0,1-Math.min(Math.abs(m-y0.seat),Math.abs(m+y0.seat))/.3);function ys(m,p){let f=z[m],g=C.plan[m],x=g[g.length-1];for(let P=0;P<g.length;P++)if(p<g[P].t1){x=g[P];break}let R=Lt((p-x.t0)/Math.max(1e-6,x.t1-x.t0)),L=(P,J)=>(x.phase+P)/No[m]*zt+(J||0);if(bn(f),p>=x.t1&&x===g[g.length-1]&&x.kind!=="ride"){let[P,J]=B0(m,C.to);f.x=P,f.z=J,f.y=Tt(P,J),f.yaw=m==="c"?f.yaw:Kt(C.to);return}switch(x.kind){case"wait":case"rest":case"ride":case"turn":case"bend":{lo(x.at,p,p0),f.x=p0[0],f.y=p0[1],f.z=p0[2],x.kind==="turn"?(f.yaw=x.from+De(x.to-x.from)*so(R),f.walk=.35*Math.sin(Math.PI*R),f.phase=L(0,Math.PI*R)):x.yaw!==void 0&&(f.yaw=x.yaw),x.kind==="ride"&&(f.sit=x.seated?1:0),x.kind==="bend"&&(f.bend=Math.sin(Math.PI*R),f.stoop=x,f.holding=x.act==="lift"?R>=.5:R<.5);break}case"walk":case"step":{lo(x.from,p,p0),lo(x.to,p,b0),f.x=p0[0]+(b0[0]-p0[0])*R,f.z=p0[2]+(b0[2]-p0[2])*R,f.y=x.kind==="step"?p0[1]+(b0[1]-p0[1])*Ce(.25,.85,R):x.from.ground?Tt(f.x,f.z):gn(),f.yaw=Math.atan2(b0[0]-p0[0],b0[2]-p0[2]),f.walk=x.kind==="step"?1:Math.min(1,(p-x.t0)/.25,(x.t1-p)/.25,1),f.phase=L(x.distance*R),f.holding=!!x.holding,x.from.boat!==void 0&&x.to.boat!==void 0&&(f.high=Ms(x.from.boat+(x.to.boat-x.from.boat)*R));break}case"jump":case"hop":{lo(x.from,p,p0),lo(x.to,p,b0);let P=ve(R),J=Math.hypot(b0[0]-p0[0],b0[2]-p0[2]),G=x.kind==="hop"?so(R):P.flight;f.x=p0[0]+(b0[0]-p0[0])*G,f.z=p0[2]+(b0[2]-p0[2])*G,f.y=p0[1]+(b0[1]-p0[1])*G+(.06+.12*J)*(x.kind==="hop"?Math.sin(Math.PI*R):P.height),f.yaw=J>.01&&x.kind==="jump"?Math.atan2(b0[0]-p0[0],b0[2]-p0[2]):x.yaw??f.yaw,f.jump=x.kind==="jump"?R:-1,m==="f"&&(f.sit=x.to.boat!==void 0?R:1-R);break}default:f.carried=!0}}function bn(m){m.walk=0,m.sit=0,m.bend=0,m.high=0,m.jump=-1,m.holding=!1,m.carried=!1,m.stoop=null,Object.assign(m,ps)}function St(m,p,f,g){for(let x=0;x<Te;x++)if(b[x*4+3]===0){b[x*4]=(m+vt)/(2*vt),b[x*4+1]=(p-z0)/(ot-z0),b[x*4+2]=f,b[x*4+3]=g,C0=1;return}}function En(){let m=t.still,p=C?C.u:0;h0=I0+(m?0:.004*Math.sin(Q*1.7)+.002*Math.sin(Q*3.1+1)),t0=Mn(p),w0=C&&p>C.rowStart&&p<C.rowEnd?1:0,F0=C?so(Lt(Math.min((p-C.rowStart+.45)/.45,(C.rowEnd+.4-p)/.4))):0,T0=C?rs*Math.max(0,Math.min(p,C.rowEnd)-C.rowStart)+Math.PI/2:Math.PI/2;for(let f=0;f<S0.length;f++){let g=S0[f],x=z[g];if(C&&C.plan[g])ys(g,p);else{let R=P0(H,g)?1:-1,[L,P]=B0(g,R);bn(x),x.x=L,x.z=P,x.y=Tt(L,P),x.yaw=Kt(R)}if(_&&_.there.includes(g)&&(_.plan.pose(g,Math.max(0,_.u),x),x.x+=x.aside*Math.cos(x.yaw)*Y,x.z-=x.aside*Math.sin(x.yaw)*Y,x.y=Tt(x.x,x.z)),X&&g!=="c"){let R=Lt(((Q-X.start)/Fo-f*.1)/.5);R>0&&R<1&&(x.y+=(g==="f"?.05:.1)*ve(R).height,x.jump=R)}}if(C&&!m)for(let f=0;f<C.landings.length;f++)p>=C.landings[f]&&!C.splashed[f]&&(C.splashed[f]=!0,L0=Q,St(t0,q0,3.4,-.012));_&&(_.eaten=_.plan.eaten(_.u),!_.seen&&!m&&(!C||C.u>=C.arrives)&&(_.seen=_.u),z.f.grief=C&&C.u<C.arrives?0:so(Lt((_.u-Math.max(_.plan.told,_.seen))/.6))),C&&(C.rate>0?p>=C.end:p<=0)&&(C=null,H===Re&&!m&&(X={start:Q})),Ko[0]=z.f.x,Ko[1]=z.f.y+.4,Ko[2]=z.f.z,bs(),Ts(),Ds()}let fo=new Float32Array(6),zo=new Float32Array(3);function An(m,p,f,g,x=0){let R=z.f,L=Math.cos(R.yaw),P=Math.sin(R.yaw);return g[x]=R.x+(L*m+P*f)*Y,g[x+1]=R.y+R.lift+p*Y,g[x+2]=R.z+(-P*m+L*f)*Y,g}function Fn(m,p,f){let g=z.f,x=Math.cos(g.yaw),R=Math.sin(g.yaw),L=(m-g.x)/Y,P=(f-g.z)/Y;return[x*L-R*P,(p-g.y-g.lift)/Y,R*L+x*P]}function bs(){let m=t.still?0:Q,p=X?Math.min(1,(Q-X.start)/.3)*(1-Math.max(0,(Q-X.start-Fo+.4)/.4)):0;ks(),["w","g"].forEach(f=>Es(f,m)),As(m,p),Fs(),zs(m),S0.forEach(f=>{(f==="f"?r:s[f]).glow(u0===f?t.dark?.2:.08:0)})}let kn=(m,p)=>Math.max(-1.2,Math.min(1.2,De(Math.atan2(p.x-m.x,p.z-m.z)-m.yaw)));function Es(m,p){let f=z[m],g=s[m],x=f.walk,R=f.phase/zt,L=f.jump>=0?ve(f.jump):null,P=m==="w",J=(L?L.crouch:0)+.45*f.prowl+.35*f.lunge+.8*f.buckle,G=f.slump,$=1-G,E0=d0=>-f.away*G*(d0===f.away?.3:.1);[[0,9,10,13,1],[.5,11,12,14,-1]].forEach(([d0,f0,K0,O0,R0])=>{let[J0,G0]=on(R+d0),Q0=-.3*J0*x-.35*J+.34*f.lunge,ho=.5*G0*x+.6*J-.12*f.lunge,To=-.8*G0*x-.6*J;L&&(Q0+=.6*L.push-.4*L.tuck*(1-L.push),ho+=-.35*L.push+.45*L.tuck,To+=.45*L.push-.55*L.tuck),g.pose(f0,Q0*$+(R0>0?.05:.2)*G,0,E0(R0)),g.pose(K0,ho*$+.12*G,0,0),g.pose(O0,To*$-.1*G,0,0)}),[[.25,5,6,1],[.75,7,8,-1]].forEach(([d0,f0,K0,O0])=>{let[R0,J0]=on(R+d0),G0=-.32*R0*x-.15*J+(O0>0?-.35:.34)*f.lunge-.22*f.graze*f.low,Q0=.95*J0*x+.5*J+(O0>0?.2:0)*f.lunge+.34*f.graze*f.low;L&&(G0+=-.55*L.tuck*(1-L.land)-.35*L.land,Q0+=1.5*L.tuck*(1-L.land)),g.pose(f0,G0*$+(O0>0?-.12:-.3)*G,0,E0(O0)),g.pose(K0,Q0*$+(O0>0?.3:.12)*G,0,0)});let a0=(L?-.28*L.push+.22*L.land:0)+.06*f.lunge+.12*f.graze*f.low,O=-.09*J*$-.006*x*Math.abs(Math.cos(2*zt*R))-.03*f.graze*f.low;g.pose(1,a0,0,f.fall),f.lift=(O+f.sunk)*Y,g.place(f.x,f.y+f.lift,f.z,f.yaw),g.scale(ao[m],ao[m],ao[m]);let e0=.05*x*Math.sin(2*zt*R)*(1-.6*f.prowl),j=(1-x)*(1-f.lunge)*(1-f.notice)*(1-f.prowl)*(L?0:1);if(P){let d0=(.3*Math.sin(p*.31)+.85*-Math.sign(Math.sin(f.yaw))*so(Lt(2.2*Math.sin(p*.19+.9)-.9)))*j*(1-f.sniff),f0=kn(f,z.g)*Math.max(f.notice,.8*f.prowl*(1-f.lunge)),K0=(.24+.05*Math.sin(p*9)*(1-.6*x))*(1-.85*Math.max(f.prowl,f.notice))*(1-.6*f.sniff);g.pose(Ht.neck,.05*Math.sin(p*.7)*j+.34*f.prowl+.12*f.lunge+.85*f.sniff+e0-(L?.2*L.push:0),.4*d0+.45*f0+.16*f.shake*Math.sin(f.phase+(_?_.u:0)*30),.1*f.shake*Math.sin((_?_.u:0)*30)),g.pose(Ht.head,.16-.26*f.prowl-.1*f.lunge+.2*f.sniff+.02*Math.sin(p*.9),.6*d0+.5*f0,.04*Math.sin(p*.43)*j),g.pose(Ht.jaw,Math.max(.02,K0+f.jaws),0,0),g.pose(Ht.tail,.12+.15*x+.1*f.prowl+(L?.5*L.push:0),Math.sin(p*(X?15:3))*(X?.5:.16)*(1-.5*x)*(1-f.prowl),0)}else{let d0=Math.max(f.chew,(1-x)*(1-f.graze)*(1-f.startle)*$),f0=.36*Math.sin(p*.23+1)*j*(1-f.graze)+.42*f.startle*kn(f,z.w),K0=Math.max(0,Math.sin(p*.83+2))**6*Math.sin(p*24),O0=.05*Math.sin(p*.5)*j+e0-(L?.25*L.push:0)-.22*f.startle+.3*f.buckle,R0=.03*Math.sin(p*.37+2)*j+.12*f.startle;if(f.graze>0){let J0=f.height/Y-O-cs,G0=f.reach/Y,[Q0,ho]=Ea(J0*Math.cos(a0)+G0*Math.sin(a0)+cs-rt.root[0],G0*Math.cos(a0)-J0*Math.sin(a0)-rt.root[1],rt.poll,rt.mouth);O0+=(Q0-.06*f.tug-O0)*f.graze,R0+=(ho-.12*f.tug-R0)*f.graze}g.pose(rt.neck,O0*$+.1*G,(.45*f0+.4*f.aim*f.graze)*$-f.away*.22*G,0),g.pose(rt.head,R0*$+.12*G,(.55*f0+.6*f.aim*f.graze+.1*f.tug*Math.sin(f.low*40))*$-f.away*.16*G,.05*Math.sin(p*.41)*j),g.pose(rt.jaw,(.01+.07*Math.max(0,Math.sin(p*(f.chew?11:5.2)))*d0+.34*f.gape+.2*f.startle)*$+.05*G,.05*Math.sin(p*(f.chew?5.5:2.6))*d0,0),g.pose(rt.tail,(.12+.2*Math.abs(K0)+(X?.6:0)+.3*f.startle)*$-.5*G,.45*K0*$,0),r0!==f.slump>.5&&(r0=!r0,rt.dress(g,t.dark,r0))}}function As(m,p){let f=z.f,g=ka(f.phase,f.walk,f.high),x=Aa(-(Yc-is),Xc,ls,fs),R=(1-f.walk)*(1-f.sit)*(1-f.bend)*(1-p),L=.045*R,P=g.legs.map((O,e0)=>{let j=O.hip-1.25*f.bend-.13*e0*R,d0=O.knee+2*f.bend+.24*e0*R;return j+=(x[0]-j)*f.sit,d0+=(x[1]-d0)*f.sit,[j,d0,-(j+d0)+O.foot*(1-f.sit)*(1-f.bend)]}),J=Math.min(...P.map(([O,e0])=>Fa(O,e0,ls,fs)[0])),G=p?.05*Math.max(0,Math.sin(m*9)):0,$=f.sit*F0,E0=w0?(1-Math.sin(T0))/2:.4;f.lift=(-($c-is)-J)*Y+G,r.place(f.x,f.y+f.lift,f.z,f.yaw),r.scale(Y,Y,Y),r.pose(1,0,g.twist,L),r.pose(2,.04*f.walk+(f.holding?.07:0)+.62*f.bend+.2*Math.sin(Math.PI*f.sit)*(1-$)+(.28-.55*E0)*$,-.8*g.twist,-1.5*L),r.pose(3,.3*f.bend-.1*$+.16*f.grief,.22*Math.sin(m*.45)*(1-f.walk)*(1-$)*(1-f.bend)*(1-f.grief)+.2*Math.sin(m*2.6)*f.grief,.8*L),[[8,9,12,1],[10,11,13,-1]].forEach(([O,e0,j,d0],f0)=>{r.pose(O,P[f0][0],0,.05*d0*f.sit-L-.05*f0*R),r.pose(e0,P[f0][1],0,0),r.pose(j,P[f0][2],0,0)});let a0=.04*Math.sin(m*1.3);if([[4,5,14,1],[6,7,15,-1]].forEach(([O,e0,j,d0],f0)=>{let K0=g.arms[f0]+a0*d0,O0=-.3*d0,R0=f.sit*(1-$);r.pose(O,p?-2.6*p:K0*(1-R0)-.5*R0,0,p?0:O0+.08*d0*R0),r.pose(e0,p?-.2:-(.2+g.elbows[f0]*f.walk)*(1-R0)-.95*R0,0,0),r.pose(j,0,0,0)}),$>0)for(let O=0;O<2;O++){let e0=O===0?1:-1,j=An(.3*e0,.9,.3,zo),d0=Fn(j[0]+(fo[O*3]-j[0])*$,j[1]+(fo[O*3+1]-j[1])*$,j[2]+(fo[O*3+2]-j[2])*$);pe(r,Ie[O],eo.arm,e0,d0,[e0,-.5,-.6],1.2*e0)}else if(f.grief>0)for(let O=0;O<2;O++){let e0=O===0?1:-1,j=[.3+(.115-.3)*f.grief,.92+(1.6-.92)*f.grief,.12+.24*Math.sin(Math.PI*f.grief)-.03*f.grief];pe(r,Ie[O],eo.arm,e0,[j[0]*e0,j[1],j[2]],[e0,-.6,.35],0)}else if(f.holding||f.stoop){let O=zn();for(let e0=0;e0<2;e0++){let j=e0===0?1:-1;pe(r,Ie[e0],eo.arm,j,[O[0]+.2*j,O[1]+.12,O[2]],[j,-1,-.4],0)}}}let Ie=[{parent:2,upper:4,lower:5},{parent:2,upper:6,lower:7}];function zn(){let m=z.f,p=[0,.86,.33];if(!m.stoop)return p;lo(m.stoop.spot,C?C.u:0,p0);let f=Fn(p0[0],p0[1],p0[2]);return p.map((g,x)=>g+(f[x]-g)*m.bend)}function Fs(){let m=z.c,p=z.f;if(m.carried||p.stoop&&p.holding){let x=zn();An(x[0],x[1],x[2],zo),m.x=zo[0],m.y=zo[1],m.z=zo[2],m.yaw=p.yaw}m.lift=0,s.c.place(m.x,m.y,m.z,m.yaw),s.c.scale(ao.c,ao.c,ao.c);let f=_?_.plan.from-m.yaw:0,g=_&&_.eaten?.09*z.g.tug:0;s.c.bite(_?_.eaten:0,f),s.c.pose(1,g*Math.cos(f),0,-g*Math.sin(f))}function ks(){let m=C?C.from:P0(H,"f")?1:-1,p=w0?so(Lt((-Math.cos(T0)+.25)/.7)):0,f=.38*Math.sin(T0),g=F0;i.forEach((x,R)=>{let L=R===0?1:-1,[P,J,G]=ee(L,m),$=P*g,E0=us+(J-us)*g,a0=L*.12+(G-L*.12)*g,O=L>0?Math.PI/2:-Math.PI/2,e0=O+De((L>0?-m*f:Math.PI+m*f)-O)*g,j=(.08+.17*p)*g,d0=Math.cos(e0),f0=Math.sin(e0);x.place(t0+$*Y,h0+E0*Y,q0+a0*Y,e0),x.scale(Y,Y,Y),x.tilt(j,0),fo[R*3]=t0+$*Y+f0*-.66*Math.cos(j)*Y,fo[R*3+1]=h0+E0*Y+.66*Math.sin(j)*Y,fo[R*3+2]=q0+a0*Y+d0*-.66*Math.cos(j)*Y})}function zs(m){let p=Q-L0,f=p<1.6?.07*Math.exp(-2.8*p)*Math.sin(p*9):0,g=t.still?0:1,x=g*(.015*Math.sin(m*1.3)+f*.4),R=g*(.006*Math.sin(m*.9+1)+.01*Math.cos(T0)*w0+f*.6);c.place(t0,h0,q0,0),c.scale(Y,Y,Y),c.tilt(x,R),c.glow(u0==="boat"?t.dark?.16:.07:0),l.place(t0,h0,q0,0),l.scale(Y,Y,Y),l.tilt(x,R)}function Ts(){let m=(Q-w.start)/t1;if(m>=0&&m<1){let p=.34*m;h.show(!0),h.place(w.x+Math.sin(w.heading)*p,I0-.035+1.08*m*(1-m),w.z+Math.cos(w.heading)*p,w.heading),h.tilt(-1.05+2.1*m,0),h.scale(1.3,1.3,1.3),h.angle(1,.45*Math.sin(Q*28));return}h.show(!1),w.splashed||(w.splashed=!0,St(w.x+Math.sin(w.heading)*.34,w.z+Math.cos(w.heading)*.34,2.4,-.016))}function Cs(){w.start=Q,w.x=Go(-1.4)+(K()-.5)*1.6,w.z=-2.3+K()*1.6,w.heading=K()*2*Math.PI,w.splashed=!1,St(w.x,w.z,1.6,-.01),bt=Q+5+5*K()}function Ds(){if(X&&Q-X.start<Fo){let m=Math.sin(Math.PI*((Q-X.start)/Fo));t.light(0,k0.f[0],1,.4,3,E.warm[0]*2.5*m,E.warm[1]*2.5*m,E.warm[2]*2.5*m),t.lightCount=1}else t.lightCount=0}function Is(){let m=t.ratio,p=t.width>=520;k.clear();for(let f=0;f<S0.length;f++){let g=S0[f],x=z[g],R=x.y+(x.fall?0:x.lift)+dn[g]*(1-.62*x.slump)*(1-.6*(g==="c"&&_?_.eaten/Ft:0))+.05,L=g==="g"?.11:0,P=x.x-Math.sin(x.yaw)*L,J=x.z-Math.cos(x.yaw)*L;k.text(g,P,R,J,17*m,I[g],.5,p?.95:.2,1),p&&k.text(Nc[g],P,R,J,11*m,I.ink,.5,.15,.9)}k.text("left bank",-1.8,Tt(-1.8,1.7),1.7,12*m,I.ink,.5,-.36,.7),k.text("right bank",1.8,Tt(1.8,1.7),1.7,12*m,I.ink,.5,-.36,.7)}function Ls(m,p,f,g,x,R){let L=m[0]-f,P=m[1]-g,J=m[2]-x,G=L*p[0]+P*p[1]+J*p[2],$=G*G-(L*L+P*P+J*J-R*R),E0=$>=0?-G-Math.sqrt($):-1;return E0>0?E0:1/0}let Bs={f:[[.25,.26],[.6,.26]],w:[[.22,.3]],g:[[.22,.32]],c:[[.07,.14]]},Tn=0;function Le(m,p){let f=1/0,g=null,x=(R,L,P,J,G)=>{let $=Ls(m,p,L,P,J,G);$<f&&(f=$,g=R,Tn=(L-m[0])*p[0]+(P-m[1])*p[1]+(J-m[2])*p[2])};for(let R=-1;R<=1;R++)x("boat",t0+R*ze*.6,I0+.03,q0,.3);for(let R=0;R<S0.length;R++){let L=z[S0[R]];Bs[S0[R]].forEach(([P,J])=>x(S0[R],L.x,L.y+L.lift+P,L.z,J))}return g}let Ko=new Float32Array(3);t.camera.subject=Ko,t.camera.look=(m,p,f)=>{if(!Le(m,p))return!1;for(let g=0;g<3;g++)f[g]=m[g]+p[g]*Tn;return!0};function Cn(m,p,f){if(p[1]>=-1e-4)return!1;let g=(I0-m[1])/p[1],x=m[0]+p[0]*g,R=m[2]+p[2]*g;return Math.abs(x)>vt||R<z0+.3||R>ot-.3||Tt(x,R)>I0-.01?!1:(f[0]=x,f[1]=R,!0)}function Dn(){S0.forEach(m=>{D[m]=!1}),Vn(H).forEach(m=>{D[m.cargo||"f"]=!0}),D.boat=D.f}let In=m=>!!m&&!C&&D[m];function Ss(m){let p=P0(H,"f")?-1:1,f=["w","g","c"].filter(x=>P0(H,x)!==P0(H,"f"));_={plan:Qn(p,Object.fromEntries(f.map(x=>[x,B0(x,p)])),Kt(p),Qo.bites.map(x=>x.map(R=>R*ao.c))),there:f,u:-m,told:!1,eaten:0,seen:0,state:H}}function Rs(m,p,f,g){if(m===H)return;let x=H,R=S0.filter(G=>P0(x,G)!==P0(m,G)),L=P0(f?m:x,"f")?1:-1,P=!g&&R.includes("f")&&R.length<=2&&R.every(G=>P0(x,G)===P0(x,"f")),J=f&&C&&C.rate>0?C:null;if(X=null,H=m,Dn(),P&&!t.still&&f)C=J||{from:L,to:-L,...yn(L,R,!1)},C.u=J?C.u:C.end,C.rate=-Math.max(3,C.u/Vc),C.splashed=C.landings.map(()=>!0),_=null;else{let G=P&&!t.still?yn(L,R,p):null;C=G&&{from:L,to:-L,...G,u:0,rate:1,splashed:G.landings.map(()=>!1)},_=null,Pe(H).length?(Ss(C?C.rowStart+jc:0),t.still&&(_.u=_.plan.end)):!C&&!g&&m===Re&&!t.still&&(X={start:Q})}Y0=!0}function Ps(){if(!t.caps.floatTargets)return null;let m=()=>nt(o,{width:Nt,height:Ot,internalFormat:o.RGBA16F,format:o.RGBA,type:o.HALF_FLOAT}),p=[m(),m()],f=p.map(g=>Rt(o,g));return f.some(g=>!g)?(o.bindFramebuffer(o.FRAMEBUFFER,null),null):(f.forEach(g=>{o.bindFramebuffer(o.FRAMEBUFFER,g),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT)}),o.bindFramebuffer(o.FRAMEBUFFER,null),{textures:p,framebuffers:f,current:0,program:xt(o,$t,i1,{uState:9,uGround:8}),ready:!1,vao:o.createVertexArray()})}function qs(){let m=nt(o,{width:es,height:ns,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE}),p=Rt(o,m);return o.bindFramebuffer(o.FRAMEBUFFER,null),p?{texture:m,framebuffer:p,program:xt(o,`${tt}${_n}${l1}`,`${tt}${f1}`,{uWaves:4,uGround:8}),mesh:j0(o,ms(Nt-1,Ot-1)),ready:!1}:null}function Ln(m){m0.ready||(Ct(o,m0.program),m0.ready=!0);let p=m0.program.uniforms;o.useProgram(m0.program.program),o.viewport(0,0,Nt,Ot),o.disable(o.DEPTH_TEST),o.disable(o.CULL_FACE),o.disable(o.BLEND),o.bindVertexArray(m0.vao),o.uniform2f(p.uTexel,1/Nt,1/Ot),o.uniform1f(p.uFlow,9e-4),o.activeTexture(o.TEXTURE8),o.bindTexture(o.TEXTURE_2D,c0.groundMap);for(let f=0;f<m;f++)o.uniform4fv(p.uSource,b),o.activeTexture(o.TEXTURE9),o.bindTexture(o.TEXTURE_2D,m0.textures[m0.current]),o.bindFramebuffer(o.FRAMEBUFFER,m0.framebuffers[1-m0.current]),o.drawArrays(o.TRIANGLES,0,3),m0.current=1-m0.current,b.fill(0);o.activeTexture(o.TEXTURE9),o.bindTexture(o.TEXTURE_2D,null),_0&&Bn(),o.bindFramebuffer(o.FRAMEBUFFER,null),o.enable(o.DEPTH_TEST),o.enable(o.CULL_FACE)}function Bn(){_0.ready||(Ct(o,_0.program),_0.ready=!0);let m=_0.program.uniforms;o.bindFramebuffer(o.FRAMEBUFFER,_0.framebuffer),o.viewport(0,0,es,ns),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT),o.useProgram(_0.program.program),o.uniform2f(m.uTexel,1/Nt,1/Ot),o.uniform1f(m.uTime,t.still?0:Q),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,m0?m0.textures[m0.current]:c0.flat),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE),Z0(o,_0.mesh),o.disable(o.BLEND)}function _s(){if(w0&&C&&C.rate>0){let m=Math.sign(C.to-C.from);St(t0+m*ze*.85,q0,3.2,-.006),St(t0-m*ze*.95,q0,2.2,.0022),Math.abs(Math.cos(T0)+.6)<.08&&[1,-1].forEach(p=>{let[f,,g]=ee(p,C.from);St(t0+f*Y-C.from*.64*Math.sin(.38*Math.sin(T0)),q0+g*Y+p*.64,1.5,-.005)})}}return ht(),et(),Dn(),En(),{gpu(){o.activeTexture(o.TEXTURE15);let m=nt(o,{width:x0+1,height:W0+1,internalFormat:o.RG16F,format:o.RG,type:o.FLOAT,data:v}),p=(f,g,x)=>({buffer:f,stride:g,attributes:x});c0={groundMap:m,ground:{mesh:j0(o,o1()),program:t.program({vertex:a1,fragment:s1,samplers:{uGround:8,...Et.samplers}})},reeds:{mesh:j0(o,x1(),p(ut(o,o.ARRAY_BUFFER,S),32,[{location:3,size:4,offset:0},{location:4,size:4,offset:16}])),program:t.program({vertex:r1,fragment:c1,samplers:{uGround:8}})},water:{mesh:j0(o,ms(80,200)),program:t.program({vertex:h1,fragment:u1,samplers:{uReflection:2,uCaustics:3,uWaves:4,uGround:8}})},lily:{mesh:j0(o,aa(),p(ut(o,o.ARRAY_BUFFER,q),20,[{location:3,size:4,offset:0},{location:4,size:1,offset:16}])),program:t.program({vertex:d1,fragment:m1,samplers:{uWaves:4,uGround:8}})},flies:{mesh:j0(o,qn(),p(ut(o,o.ARRAY_BUFFER,N),16,[{location:3,size:4,offset:0}])),program:t.program({vertex:p1,fragment:v1})},flat:nt(o,{width:1,height:1,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,data:new Uint8Array(4)}),even:nt(o,{width:1,height:1,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,data:new Uint8Array([32,0,0,255])})},m0=Ps(),_0=qs(),M.forEach(f=>f.gpu()),Et.gpu(),C0=1,Y0=!0},theme:ht,message(m){switch(m.type){case"state":Rs(m.state,m.quick,m.back,m.fresh);break;case"palette":U=m.palette||U,ht();break;default:}},hover(m,p){let f=m?Le(m,p):null,g=In(f)?f:null;g!==u0&&(u0=g,Y0=!0),m&&!f&&Cn(m,p,b0)&&Math.hypot(b0[0]-F.x,b0[1]-F.z)>.035&&(St(b0[0],b0[1],1.6,-.0032),F.x=b0[0],F.z=b0[1])},tap(m,p){let f=Le(m,p);In(f)?t.send({type:"take",cargo:f==="f"||f==="boat"?null:f}):!f&&Cn(m,p,b0)&&St(b0[0],b0[1],2.6,-.02)},motion(){t.still&&(C=null,X=null,w.start=-10,_&&(_.u=_.plan.end),w.splashed=!0),Y0=!0},update(m){let p=!!(C||_||X&&Q-X.start<Fo);if(t.still||(Q+=m,C&&(C.u+=m*C.rate),_&&(_.u+=m)),_&&!_.told&&_.u>=_.plan.told&&(_.told=!0,t.send({type:"lost",state:_.state})),X&&Q-X.start>=Fo&&(X=null),!t.still&&Q>bt&&Cs(),En(),B[0]=Q,c0&&m0&&!t.still){l0=Math.min(3,l0+m/Uc);let g=0;for(;l0>=1;)l0-=1,g+=1;g&&(_s(),Ln(g))}else c0&&C0&&(m0?Ln(1):_0&&(Bn(),o.bindFramebuffer(o.FRAMEBUFFER,null),o.enable(o.DEPTH_TEST),o.enable(o.CULL_FACE)));C0=0,(p||Y0)&&t.shadowsMoved();let f=Y0;return Y0=!1,!t.still||p||f},draw(m){if(!c0)return;let p=m!=="shadow",f=m==="reflection";if(o.activeTexture(o.TEXTURE8),o.bindTexture(o.TEXTURE_2D,c0.groundMap),p){let L=c0.ground.program.color,P=L.uniforms;o.useProgram(L.program),Et.bind(P),o.uniform3fv(P.uSoil,E.soil),o.uniform3fv(P.uMud,E.mud),o.uniform3fv(P.uSand,E.sand),o.uniform3fv(P.uStone,E.stone),o.uniform4fv(P.uWorn,y),Z0(o,c0.ground.mesh)}if(s.w.draw(m),s.g.draw(m),s.c.draw(m),r.draw(m),c.draw(m),i[0].draw(m),i[1].draw(m),h.draw(m),u.forEach(L=>L.draw(m)),d.draw(m),!p)return;Et.draw(m);let g=c0.reeds.program.color;if(o.useProgram(g.program),o.uniform1f(g.uniforms.uTime,t.still?0:Q),o.uniform1f(g.uniforms.uWind,t.still?0:.25),o.uniform1f(g.uniforms.uLean,.2),o.uniform3fv(g.uniforms.uBase,E.reedBase),o.uniform3fv(g.uniforms.uTip,E.reedTip),o.uniform3fv(g.uniforms.uDry,E.reedDry),o.disable(o.CULL_FACE),Z0(o,c0.reeds.mesh,fn),o.enable(o.CULL_FACE),!f){l.draw(m);let L=c0.water.program.color,P=L.uniforms;o.useProgram(L.program),o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,_0?_0.texture:c0.even),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,m0?m0.textures[m0.current]:c0.flat),B[1]=t.reflected?1:0,B[2]=_0?1:0,o.uniform4fv(P.uWater,B),o.uniform1f(P.uHasWaves,m0?1:0),o.uniform2f(P.uTexel,1/Nt,1/Ot),o.uniform3fv(P.uScatter,E.scatter),o.uniform3fv(P.uAbsorb,E.absorb),o.uniform3fv(P.uFoam,E.foam),o.uniform3fv(P.uSand,E.sand),o.uniform3fv(P.uMud,E.mud),o.uniform3fv(P.uStone,E.stone),o.uniform3fv(P.uWeed,E.weed),o.uniform3fv(P.uFirst,t.camera.first),Z0(o,c0.water.mesh);let J=c0.lily.program.color;o.useProgram(J.program),o.uniform1f(J.uniforms.uHasWaves,m0?1:0),o.uniform2f(J.uniforms.uTexel,1/Nt,1/Ot),o.uniform1f(J.uniforms.uTime,t.still?0:Q),o.uniform3fv(J.uniforms.uPad,E.pad),o.uniform3fv(J.uniforms.uPetal,E.petal),o.uniform3fv(J.uniforms.uHeart,E.heart),o.disable(o.CULL_FACE),Z0(o,c0.lily.mesh,ds.length),o.enable(o.CULL_FACE)}let x=c0.flies.program.color,R=t.dark;o.useProgram(x.program),o.uniform1f(x.uniforms.uTime,t.still?0:Q),o.uniform1f(x.uniforms.uSize,R?.035:.014),o.uniform1f(x.uniforms.uBlink,R&&!t.still?1:0),o.uniform4f(x.uniforms.uColor,R?2.2:1,R?2.6:.98,R?.7:.9,R?0:.7),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o.depthMask(!1),o.disable(o.CULL_FACE),Z0(o,c0.flies.mesh,hn),o.enable(o.CULL_FACE),o.depthMask(!0),o.disable(o.BLEND)},overlay(m,p){Is(),T.screenWidth=m,T.screenHeight=p,k.draw(T)},resize(){Y0=!0}}}export{M2 as camera,w1 as default,y2 as load};
