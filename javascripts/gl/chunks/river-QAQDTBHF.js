import{a as u0,b as m0,c as r0,d as R,e as z0,f as p0}from"./chunk-YA2SHJOK.js";import{a as Ft,e as Et}from"./chunk-5VTKY4RW.js";import{A as yt,B as Mt,i as a0,n as gt,o as wt,p as B0,r as f0,s as i0,t as Y0,v as xt,w as bt,x as F0}from"./chunk-UVTULBTX.js";var H=["f","w","g","c"];var K0={f:8,w:4,g:2,c:1};var Z0=15,U=(a,s)=>a&K0[s]?1:0;function jt(a){let s=U(a,"f"),t=U(a,"g"),n=[];return t!==s&&U(a,"w")===t&&n.push("the wolf eats the goat"),t!==s&&U(a,"c")===t&&n.push("the goat eats the cabbage"),n.length?n.join(" and "):null}function Q0(a){let s=U(a,"f");return[null,"w","g","c"].filter(t=>t===null||U(a,t)===s).map(t=>{let n=a^K0.f^(t?K0[t]:0);return{cargo:t,next:n,problem:jt(n)}})}var g=F0(1,22,14),J0=(a,s)=>m0([[0,0],[a,0],[0,s]],16,1),s0=(a,s)=>a.map(([t,n,d])=>[t*s,n,d]),L0={joints:{head:[0,.31,.12,1,0,0],tail:[0,.3,-.2,0,1,0]},mesh(){let a=[[g,{at:[0,.28,-.03],scale:[.105,.112,.2]},[0,0]],[g,{at:[0,.25,.07],scale:[.086,.092,.12]},[0,1]],[g,{at:[0,.29,-.15],scale:[.1,.11,.1]},[0,0]],[R([[0,.3,.09],[0,.36,.17],[0,.4,.21]],[.075,.066,.058]),{},[1,0]],[g,{at:[0,.38,.19],scale:[.08,.06,.055]},[1,1]],[g,{at:[0,.435,.245],scale:[.074,.07,.08]},[1,0]],[R([[0,.425,.27],[0,.415,.33],[0,.405,.37]],[.046,.034,.024]),{},[1,1]],[g,{at:[0,.414,.378],scale:[.019,.015,.016]},[1,2]],[g,{at:[0,.389,.34],scale:[.03,.012,.03]},[1,1]]];return[1,-1].forEach(s=>{a.push([g,{at:[.036*s,.458,.305],scale:.017},[1,3]],[g,{at:[.039*s,.459,.319],scale:.0085},[1,2]],[J0(.032,.085),{at:[.042*s,.48,.225],turn:[-.2,0,-.28*s]},[1,0]],[J0(.019,.055),{at:[.042*s,.484,.236],turn:[-.2,0,-.28*s]},[1,1]],[R(s0([[.055,.25,.1],[.058,.13,.112],[.058,.035,.118]],s),[.032,.025,.021]),{},[0,0]],[g,{at:[.058*s,.018,.128],scale:[.027,.018,.035]},[0,1]],[R(s0([[.06,.27,-.16],[.068,.16,-.18],[.062,.035,-.145]],s),[.042,.027,.021]),{},[0,0]],[g,{at:[.062*s,.018,-.135],scale:[.027,.018,.035]},[0,1]])}),a.push([R([[0,.3,-.2],[0,.315,-.27],[0,.29,-.34],[0,.23,-.385],[0,.18,-.395]],[.03,.05,.052,.04,.02]),{},[2,0]],[g,{at:[0,.18,-.396],scale:[.03,.03,.026]},[2,2]]),r0(a)}},_0={joints:{head:[0,.32,.12,1,0,0],tail:[0,.32,-.17,0,1,0]},mesh(){let a=[[g,{at:[0,.28,-.01],scale:[.1,.105,.18]},[0,0]],[R([[0,.3,.1],[0,.36,.16],[0,.4,.19]],[.062,.05,.044]),{},[1,0]],[g,{at:[0,.425,.21],scale:[.055,.06,.08]},[1,0]],[g,{at:[0,.392,.275],scale:[.043,.04,.052]},[1,0]],[g,{at:[0,.393,.323],scale:[.021,.013,.014]},[1,7]],[J0(.022,.075),{at:[0,.37,.29],turn:[Math.PI-.2,0,0]},[1,1]],[z0(.05,.011,28,10),{at:[0,.345,.135],turn:[-.85,0,0]},[1,5]],[g,{at:[0,.3,.165],scale:.019},[1,6]],[R([[0,.32,-.17],[0,.355,-.195],[0,.38,-.205]],[.02,.022,.008]),{},[2,0]]];return[1,-1].forEach(s=>{a.push([g,{at:[.046*s,.442,.232],scale:.017},[1,3]],[g,{at:[.061*s,.442,.236],scale:[.0035,.0045,.011]},[1,2]],[g,{at:[.072*s,.446,.19],scale:[.05,.012,.022],turn:[0,0,.32*s]},[1,0]],[g,{at:[.074*s,.452,.19],scale:[.036,.006,.014],turn:[0,0,.32*s]},[1,7]],[R(s0([[.024,.465,.205],[.034,.515,.17],[.045,.53,.115],[.052,.505,.07]],s),[.016,.013,.009,.004]),{},[1,4]],[R(s0([[.05,.25,.1],[.052,.13,.11],[.052,.045,.112]],s),[.028,.02,.018]),{},[0,0]],[R(s0([[.052,.045,.112],[.052,.004,.114]],s),[.02,.022]),{},[0,2]],[R(s0([[.056,.26,-.13],[.06,.15,-.15],[.055,.045,-.13]],s),[.034,.021,.018]),{},[0,0]],[R(s0([[.055,.045,-.13],[.055,.004,-.128]],s),[.02,.022]),{},[0,2]])}),r0(a)}},tt={joints:{leaves:[0,.03,0,0,1,0]},mesh(){let a=[[g,{at:[0,.13,0],scale:[.075,.072,.075]},[0,0]],[R([[0,.03,0],[0,0,0]],[.034,.03]),{},[0,3]]],s=p0(.15,.09,-.9,-.35,.05),t=p0(.2,.125,1.25,-.42,.09);for(let n=0;n<5;n++){let d=n/5*2*Math.PI+.35;a.push([s.sheet,{at:[Math.sin(d)*.055,.04,Math.cos(d)*.055],turn:[0,d,0]},[0,1]])}for(let n=0;n<8;n++){let d=n/8*2*Math.PI,W=[Math.sin(d)*.075,.02,Math.cos(d)*.075];a.push([t.sheet,{at:W,turn:[0,d,0]},[1,2]],[R(t.spine.slice(0,10).map(([w,E,b])=>[w,E,b+.004]),t.spine.slice(0,10).map((w,E)=>.006*(1-E/11)),6),{at:W,turn:[0,d,0]},[1,3]])}return r0(a)}},E0={joints:{head:[0,.4,0,0,1,0],left:[.078,.36,0,1,0,0],right:[-.078,.36,0,1,0,0]},mesh(){let a=[[R([[0,.215,0],[0,.3,0],[0,.385,0]],[.07,.08,.066]),{},[0,1]],[z0(.071,.012,28,8),{at:[0,.232,0]},[0,7]],[R([[0,.385,0],[0,.415,0]],[.028,.026]),{},[1,0]],[g,{at:[0,.462,.004],scale:[.066,.07,.063]},[1,0]],[g,{at:[0,.456,.066],scale:.015},[1,0]],[g,{at:[0,.437,.06],scale:[.036,.01,.013]},[1,6]],[m0([[0,0],[.125,0],[.13,.004],[.12,.008],[0,.008]],32,.5),{at:[0,.505,0]},[1,4]],[m0([[0,0],[.058,0],[.056,.048],[.045,.062],[0,.064]],28,.6),{at:[0,.51,0]},[1,4]],[z0(.057,.008,28,8),{at:[0,.518,0]},[1,5]]];return[[1,2],[-1,3]].forEach(([s,t])=>{a.push([g,{at:[.024*s,.476,.056],scale:.0085},[1,6]],[g,{at:[.065*s,.462,0],scale:[.012,.018,.01]},[1,0]],[R(s0([[.04,.235,0],[.043,.13,.004],[.041,.05,0]],s),[.041,.035,.032]),{},[0,2]],[g,{at:[.041*s,.03,.016],scale:[.037,.031,.056]},[0,3]],[R(s0([[.078,.365,0],[.096,.295,.012],[.101,.225,.022]],s),[.027,.024,.021]),{},[t,1]],[g,{at:[.101*s,.205,.026],scale:.022},[t,0]])}),r0(a)}},I0={joints:{left:[.02,.035,.16,0,1,0],right:[.02,.035,-.16,0,1,0]},mesh(){let a={at:[0,-.07,0],scale:[.42,.3,.175]},s=[[m0([[0,0],[.62,.04],[.88,.2],[1,.46],[.97,.5]],40,.55,!1),a,[0,0]],[m0([[.97,.5],[.9,.47],[.8,.26],[.55,.12],[0,.1]],40,.55,!1),a,[0,1]],[R([[-.13,.025,-.15],[-.13,.025,.15]],[.014,.014],8),{},[0,1]],[R([[.13,.025,-.15],[.13,.025,.15]],[.014,.014],8),{},[0,1]]];return[[1,1],[-1,2]].forEach(([t,n])=>{s.push([R([[.02,.035,.16*t],[.02,0,.32*t],[.02,-.06,.45*t]],[.008,.008,.007],8),{},[n,2]],[g,{at:[.02,-.07,.47*t],scale:[.035,.006,.026],turn:[.45*t,0,0]},[n,2]])}),r0(s)}},ot={joints:{tail:[0,0,-.07,0,1,0]},mesh(){let s=[[m0([[0,-.085],[.012,-.075],[.026,-.045],[.032,-.005],[.028,.035],[.017,.065],[0,.085]],18,1.2),{scale:[.72,1,1],turn:[Math.PI/2,0,0]},[0,0]],[g,{at:[0,-.011,.004],scale:[.02,.02,.064]},[0,1]],[g,{at:[0,.017,-.098],scale:[.004,.028,.017],turn:[.65,0,0]},[1,2]],[g,{at:[0,-.017,-.098],scale:[.004,.028,.017],turn:[-.65,0,0]},[1,2]],[g,{at:[0,.031,-.004],scale:[.003,.016,.03],turn:[-.35,0,0]},[0,2]]];return[1,-1].forEach(t=>{s.push([g,{at:[.021*t,-.012,.028],scale:[.013,.003,.016],turn:[0,0,.5*t]},[0,2]],[g,{at:[.0175*t,.007,.052],scale:.0058},[0,3]])}),r0(s)}};function Tt({stones:a=[],cattails:s=[],bushes:t=[],flowers:n=[]}){let d=F0(1,12,8),W=F0(1,16,10),w=F0(1,6,4),E=[];return a.forEach(([b,y,h,M,T,k,D,G])=>{E.push([d,{at:[b,y,h],scale:[M,T,k],turn:[0,D,0]},[0,G?1:0]])}),s.forEach(([b,y,h,M,T])=>{let k=Math.sin(T)*M,D=Math.cos(T)*M,G=z=>[b+k*z*z,h*z,y+D*z*z];E.push([R([G(0),G(.45),G(.8),G(1.08)],[.0045,.004,.0035,.0012],6),{},[0,2]],[R([G(.76),G(.95)],[.0105,.0105],8),{},[0,3]]);for(let z=0;z<2;z++){let Y=T+(z?2.2:-1.9),H0=p0(h*(.75+.15*z),.012,.75,-.3,0,7,2).sheet;E.push([H0,{at:[b,0,y],turn:[0,Y,0]},[0,2]])}}),t.forEach(([b,y,h])=>{[[0,.55,0,.62],[.45,.4,.15,.48],[-.42,.42,.1,.5],[.1,.36,.45,.46],[-.15,.4,-.4,.5],[.25,.86,-.05,.42],[-.22,.8,.15,.4]].forEach(([M,T,k,D],G)=>{E.push([W,{at:[b+M*h,T*h,y+k*h],scale:D*h},[0,G%3===1?5:4]])})}),n.forEach(([b,y,h,M])=>{E.push([R([[b,0,y],[b,h,y]],[.0026,.002],4),{},[0,2]]);for(let T=0;T<5;T++){let k=T/5*2*Math.PI;E.push([w,{at:[b+Math.sin(k)*.012,h+.002,y+Math.cos(k)*.012],scale:[.0095,.0025,.0058],turn:[0,k-Math.PI/2,0]},[0,M?7:6]])}E.push([w,{at:[b,h+.004,y],scale:[.0062,.004,.0062]},[0,M?3:7]])}),r0(E)}function At(){let t=[0,.012,0],n=[0,1,0],d=[];for(let h=0;h<=30;h++){let M=.275+h/30*(2*Math.PI-.55),T=Math.sin(M),k=Math.cos(M);t.push(T*.86,.008,k*.86,T,.05,k),n.push(0,1,0,-T*.35,.94,-k*.35)}for(let h=0;h<30;h++){let M=1+h*2,T=M+2;d.push(0,M,T,M,M+1,T,T,M+1,T+1)}let W={positions:new Float32Array(t),normals:new Float32Array(n),indices:new Uint16Array(d)},w=p0(.42,.13,-.45,-.25,0,4,3).sheet,E=p0(.34,.11,-.5,-.25,0,4,3).sheet,b=[.12,.03,-.16],y=[[W,{},[0,0]],[g,{at:[b[0],.09,b[2]],scale:[.08,.06,.08]},[2,0]]];for(let h=0;h<8;h++)y.push([w,{at:b,turn:[1.05,h/8*2*Math.PI,0]},[1,0]]);for(let h=0;h<6;h++)y.push([E,{at:b,turn:[.5,h/6*2*Math.PI+.4,0]},[1,0]]);return r0(y)}var N=.95,I=1.45,X=-.1,N0=0,K=-.42,J=.88,V=N+J,n0=.42,q=.78,P0={f:1.4,w:1.4,g:1.4,c:1.5},C0=1.25,Dt=.04,Gt=-.04*C0,$t=-.19,Vt=.19,j={f:[2.27,-.48],w:[1.42,-.52],g:[2.25,.47],c:[1.42,.42]},h0=.22,g0=.78,Xt=1.1,qt=.56,w0=1,x0=1.4,Pt=.22,W0={f:.6*P0.f,w:.52*P0.w,g:.56*P0.g,c:.3*P0.c},Yt={f:"farmer",w:"wolf",g:"goat",c:"cabbage"},T0=64,A0=96,Kt=1/60,U0=6,O0=.35,et=2300,at=240,Zt=.8,Wt=[[-.55,-1.05,.14,.4,0],[-.27,-.83,.11,2.1,1],[-.68,-.7,.09,4,0],[.47,-.45,.13,1.2,0],[.64,-.2,.095,5.1,1],[.27,-.13,.08,3.3,0],[.12,-1.2,.1,.9,1]];function Rt(a){let s=a;return()=>(s=s*16807%2147483647,(s-1)/2147483646)}function Qt(a,s,t,n,d,W){let w=d-t,E=W-n,b=Math.max(0,Math.min(1,((a-t)*w+(s-n)*E)/(w*w+E*E)));return Math.hypot(a-t-b*w,s-n-b*E)}function rt(a,s,t){let n=Math.sign(a)||1;return H.every(d=>Math.hypot(a-n*j[d][0],s-j[d][1])>t&&Qt(a,s,n*j[d][0],j[d][1],n*.5,q)>t*.75)&&!(Math.abs(a)<N+.2&&s>-.02&&s<1.16)}var Jt=(function(){let s=Rt(7),t=[[-.25,X-.01,-1.25,.085,.055,.065,1,1],[.74,X-.005,-.66,.065,.045,.055,2,1]],n=[],d=[],W=[];for(let w of[-1,1]){d.push([w*2.42,-1.12,.3],[w*1.62,-1.27,.2]);for(let E=0,b=0;E<4&&b<400;b++){let y=-1.32+s()*2.64;if(rt(w*N,y,.24)){let h=.045+s()*.03;t.push([w*(N-.01),X+.01,y,h*1.3,h*.9,h,s()*6.3,1]);for(let M=0;M<2;M++){let T=.018+s()*.022,k=s()<.35;t.push([w*(k?N+.04+s()*.05:N-.05-s()*.06),k?-.004:X+.004,y+(s()-.5)*.22,T*1.3,T*.75,T,s()*6.3,k?0:1])}E+=1}}for(let E=0,b=0;E<4&&b<400;b++){let y=w*(N+.3+s()*(2*J-.45)),h=-1.3+s()*2.5,M=.03+s()*.03;rt(y,h,.32)&&!(Math.abs(y-w*(V+.05))<.55&&h>I-.45)&&(t.push([y,-.008,h,M*1.3,M*.6,M,s()*6.3,0]),E+=1)}[-1.18,-.42,1.3].forEach(E=>{for(let b=0;b<3;b++)n.push([w*(N+.05+s()*.08),E+(s()-.5)*.2,.24+s()*.12,.02+s()*.04,(w<0?1:-1)*Math.PI/2+(s()-.5)*.8])});for(let E=0,b=0;E<16&&b<600;b++){let y=w*(N+.18+s()*(2*J-.28)),h=-1.32+s()*2.64,M=d.some(([T,k,D])=>Math.hypot(y-T,h-k)<D*1.6);rt(y,h,.28)&&!M&&!(Math.abs(y-w*(V+.05))<.55&&h>I-.45)&&(W.push([y,h,.09+s()*.045,s()<.4?1:0]),E+=1)}}return{stones:t,cattails:n,bushes:d,flowers:W}})();function Eo(a){let s=a<520;return{target:[0,-.04,.12],points:[[-V-J,K,-I],[V+J,K,-I],[-V-J,K,I],[V+J,K,I],[-j.f[0],W0.f+.32,j.f[1]],[j.f[0],W0.f+.32,j.f[1]]],margin:s?.98:.95,azimuth:0,elevation:s?.8:.58,minElevation:.18,sway:.14,period:30}}var to=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
uniform vec3 uOffset;
out vec3 vWorld;
out vec3 vNormal;

void main() {
  vec3 world = aPosition + uOffset;

  vWorld = world;
  vNormal = aNormal;
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(world, 1.0);
#else
  gl_Position = uViewProj * vec4(world, 1.0);
#endif
}
`,nt=`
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
in vec3 vWorld;
in vec3 vNormal;
uniform vec3 uGrass;
uniform vec3 uSoil;
uniform vec4 uPatches[8];
${nt}
void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);
  float top = smoothstep(0.5, 0.85, n.y);
  float tuft = noise(vWorld.xz * 9.0) * 0.6 + noise(vWorld.xz * 31.0) * 0.4;
  float layers = noise(vec2(vWorld.x * 3.0 + vWorld.z * 3.0, vWorld.y * 22.0));
  // Bare earth where the characters stand, worn into the turf.
  float bare = 0.0;

  for (int i = 0; i < 8; i++) {
    bare = max(bare, 1.0 - smoothstep(uPatches[i].z * 0.55, uPatches[i].z, length(vWorld.xz - uPatches[i].xy)));
  }

  vec3 worn = mix(uGrass, uSoil, 0.5) * (0.85 + 0.3 * tuft);
  vec3 turf = mix(uGrass * (0.55 + 0.3 * tuft), worn, bare * 0.4);
  Material m;

  m.albedo = mix(uSoil * (0.8 + 0.35 * layers), turf, top);
  m.roughness = mix(0.95, 0.88, top);
  m.metalness = 0.0;
  m.emissive = vec3(0.0);
  m.ao = mix(0.85, 1.0, top);
  writeColor(shade(m, vWorld, n, v, shadowAt(vWorld, n)), 1.0);
}
`,eo=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aBlade;
layout(location = 4) in vec4 aVary;
uniform float uTime;
uniform float uTop;
uniform float uWind;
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
  vec3 lean = vec3(sin(aVary.z), 0.0, cos(aVary.z)) * 0.35 + vec3(0.0, 0.0, gust * uWind);
  vec3 world = vec3(aBlade.x, uTop, aBlade.y) + tangent * (aPosition.x * aVary.w * (1.0 - 0.88 * h))
    + vec3(0.0, h * aBlade.z, 0.0) + lean * bend;

  world.y -= dot(lean, lean) * bend * 0.3;
  vWorld = world;
  vNormal = normalize(vec3(s, 0.9, c));
  vHeight = h;
  vShade = aVary.y;
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,ao=`
in vec3 vWorld;
in vec3 vNormal;
in float vHeight;
flat in float vShade;
uniform vec3 uBase;
uniform vec3 uTip;

void main() {
  vec3 n = normalize(vNormal);

  if (!gl_FrontFacing) {
    n = vec3(-n.x, n.y, -n.z);
  }

  vec3 v = normalize(uCamera.xyz - vWorld);
  Material m;

  m.albedo = mix(uBase, uTip, vHeight) * (0.82 + 0.36 * vShade);
  m.roughness = 0.62;
  m.metalness = 0.0;
  m.emissive = vec3(0.0);
  m.ao = mix(0.55, 1.0, vHeight);

  float shadow = shadowAt(vWorld, n);
  vec3 color = shade(m, vWorld, n, v, shadow);
  // Light through the blade towards its tip.
  color += m.albedo * max(dot(-v, uLightDir.xyz), 0.0) * vHeight * 0.35 * uLightColor.rgb * uLightDir.w * shadow;
  writeColor(color, 1.0);
}
`,ro=`${Ft}
uniform sampler2D uState;
uniform vec2 uTexel;
uniform float uFlow;
uniform vec4 uSource[${U0}];
in vec2 vUv;
out vec4 outColor;

void main() {
  vec2 uv = vUv - vec2(0.0, uFlow);
  vec4 now = texture(uState, uv);
  vec4 l = texture(uState, uv - vec2(uTexel.x, 0.0));
  vec4 r = texture(uState, uv + vec2(uTexel.x, 0.0));
  vec4 d = texture(uState, uv - vec2(0.0, uTexel.y));
  vec4 u = texture(uState, uv + vec2(0.0, uTexel.y));
  float next = (2.0 * now.r - now.g + 0.42 * (l.r + r.r + d.r + u.r - 4.0 * now.r)) * 0.988;
  float foam = mix(now.b, (l.b + r.b + d.b + u.b) * 0.25, 0.12) * 0.992;

  next *= smoothstep(0.0, 0.08, vUv.y) * smoothstep(1.0, 0.92, vUv.y);

  for (int i = 0; i < ${U0}; i++) {
    vec4 s = uSource[i];

    if (s.w != 0.0) {
      vec2 delta = (vUv - s.xy) / uTexel;
      float spot = exp(-dot(delta, delta) / (s.z * s.z));

      next += s.w * spot;
      foam += abs(s.w) * 55.0 * spot;
    }
  }

  outColor = vec4(next, now.r, min(foam, 1.0), 1.0);
}
`,so=`
layout(location = 0) in vec3 aPosition;
uniform vec4 uRiver;
uniform sampler2D uWaves;
uniform float uHasWaves;
out vec3 vWorld;
out vec2 vUv;

void main() {
  vec2 uv = vec2(aPosition.x * uRiver.x / ${N.toFixed(2)}, aPosition.z) * 0.5 + 0.5;
  vec3 world = vec3(aPosition.x * uRiver.x, uRiver.z, aPosition.z * uRiver.y);

  world.y += texture(uWaves, uv).r * ${O0.toFixed(2)} * uHasWaves;
  vWorld = world;
  vUv = uv;
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,no=`
in vec3 vWorld;
in vec2 vUv;
uniform vec4 uRiver;
uniform sampler2D uWaves;
uniform float uHasWaves;
uniform vec2 uTexel;
uniform vec3 uDeep;
uniform vec3 uShallow;
uniform vec3 uFoam;
uniform float uBank;
${nt}
void wave(vec2 p, vec2 d, float k, float speed, float amplitude, float t, inout vec2 g) {
  g += amplitude * k * d * cos(k * dot(d, p) - speed * t);
}

void main() {
  vec2 p = vWorld.xz;
  float t = uRiver.w;
  vec2 g = vec2(0.0);

  wave(p, normalize(vec2(0.15, 1.0)), 9.0, 2.1, 0.003, t, g);
  wave(p, normalize(vec2(-0.35, 1.0)), 14.0, 2.9, 0.002, t, g);
  wave(p, normalize(vec2(0.6, 1.0)), 23.0, 3.7, 0.0012, t, g);
  wave(p, normalize(vec2(-0.8, 0.6)), 37.0, 4.9, 0.0007, t, g);

  float steep = 0.0;
  float trail = 0.0;

  if (uHasWaves > 0.0) {
    trail = texture(uWaves, vUv).b;
    float l = texture(uWaves, vUv - vec2(uTexel.x, 0.0)).r;
    float r = texture(uWaves, vUv + vec2(uTexel.x, 0.0)).r;
    float d = texture(uWaves, vUv - vec2(0.0, uTexel.y)).r;
    float u = texture(uWaves, vUv + vec2(0.0, uTexel.y)).r;
    vec2 slope = vec2(r - l, u - d) * ${O0.toFixed(2)} / (2.0 * vec2(${(2*N/64).toFixed(4)}, ${(2*I/96).toFixed(4)}));

    g += slope;
    steep = length(slope);
  }

  vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
  vec3 v = normalize(uCamera.xyz - vWorld);
  float edge = 1.0 - smoothstep(0.0, 0.34, uBank - abs(p.x));
  Material m;

  m.albedo = mix(uDeep, uShallow, edge * 0.85);
  m.roughness = 0.06;
  m.metalness = 0.0;
  m.emissive = vec3(0.0);
  m.ao = 1.0;

  vec3 color = shade(m, vWorld, n, v, shadowAt(vWorld, n));
  float churn = noise(vec2(p.x * 16.0, p.y * 9.0 - t * 0.9)) * 0.6 + noise(vec2(p.x * 37.0, p.y * 23.0 - t * 1.7)) * 0.4;
  float foam = max(smoothstep(0.84, 1.0, edge + (churn - 0.5) * 0.4), smoothstep(0.35, 0.8, steep) * 0.7);

  // The trail of foam that the boat, the oars, the landings and the fish leave, broken into bubbles.
  foam = max(foam, smoothstep(0.05, 0.55, trail * (0.55 + 0.9 * churn)) * 0.85);

  writeColor(mix(color, uFoam, foam * 0.6), 1.0);
}
`,lo=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aTag;
layout(location = 3) in vec4 aPad;
layout(location = 4) in float aFlower;
uniform sampler2D uWaves;
uniform float uHasWaves;
uniform vec2 uTexel;
uniform float uTime;
out vec3 vWorld;
out vec3 vNormal;
out vec2 vLocal;
flat out int vPart;

void main() {
  vec3 p = aPosition * aPad.z * (aTag.x > 0.5 ? aFlower : 1.0);
  float yaw = aPad.w + 0.12 * sin(uTime * 0.45 + aPad.x * 7.0);
  float c = cos(yaw);
  float s = sin(yaw);
  vec2 uv = vec2(aPad.x / ${N.toFixed(2)}, aPad.y / ${I.toFixed(2)}) * 0.5 + 0.5;
  float h = texture(uWaves, uv).r * uHasWaves;
  vec2 slope = vec2(texture(uWaves, uv + vec2(uTexel.x, 0.0)).r - texture(uWaves, uv - vec2(uTexel.x, 0.0)).r,
    texture(uWaves, uv + vec2(0.0, uTexel.y)).r - texture(uWaves, uv - vec2(0.0, uTexel.y)).r)
    * ${O0.toFixed(2)} / (2.0 * vec2(${(2*N/64).toFixed(4)}, ${(2*I/96).toFixed(4)})) * uHasWaves;
  vec3 n = vec3(c * aNormal.x + s * aNormal.z, aNormal.y, -s * aNormal.x + c * aNormal.z);

  p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  p.y += dot(slope, p.xz);
  n = normalize(n - vec3(slope.x, 0.0, slope.y) * n.y);

  vec3 world = vec3(aPad.x, ${X.toFixed(2)} + h * ${O0.toFixed(2)} + 0.007, aPad.y) + p;

  vWorld = world;
  vNormal = n;
  vLocal = aPosition.xz;
  vPart = int(aTag.x + 0.5);
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,co=`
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
    // The pad: veins running out from its middle, a waxy shine, and a rim that turns red.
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
`,io=`
layout(location = 0) in vec3 aPosition;
out vec3 vWorld;

void main() {
  vec3 world = vec3(aPosition.x * ${(N+.07).toFixed(2)}, mix(${K.toFixed(2)}, ${X.toFixed(2)}, aPosition.z * 0.5 + 0.5),
    ${(I-.003).toFixed(3)});

  vWorld = world;
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,uo=`
in vec3 vWorld;
uniform vec3 uDeep;
uniform vec3 uShallow;
uniform vec3 uSand;
uniform float uTime;
${nt}
void main() {
  float depth = clamp((${X.toFixed(2)} - vWorld.y) / ${(X-K).toFixed(2)}, 0.0, 1.0);
  vec3 water = mix(uShallow * 1.15, uDeep * 0.45, sqrt(depth));
  float caustic = noise(vec2(vWorld.x * 11.0 + uTime * 0.25, vWorld.y * 30.0 + uTime * 0.6))
    * noise(vec2(vWorld.x * 23.0 - uTime * 0.4, vWorld.y * 12.0 - uTime * 0.3));

  water += uShallow * caustic * (1.0 - depth) * 0.9;

  float bedTop = ${(K+.07).toFixed(2)} + 0.025 * noise(vec2(vWorld.x * 7.0, 1.0));
  float bed = smoothstep(bedTop + 0.006, bedTop - 0.006, vWorld.y);
  float pebbles = smoothstep(0.55, 0.75, noise(vWorld.xy * 60.0));
  vec3 sand = uSand * (0.75 + 0.35 * noise(vWorld.xy * 90.0)) * (1.0 - 0.35 * pebbles);
  vec3 color = mix(water, sand, bed);

  // The surface, seen from below: a bright line.
  color += uShallow * (1.0 - smoothstep(0.0, 0.012, ${X.toFixed(2)} - vWorld.y)) * 1.2;

  Material m;

  m.albedo = color;
  m.roughness = 0.22;
  m.metalness = 0.0;
  m.emissive = color * 0.3;
  m.ao = 1.0;
  writeColor(shade(m, vWorld, vec3(0.0, 0.0, 1.0), normalize(uCamera.xyz - vWorld), 1.0), 1.0);
}
`,st=a=>a*a*(3-2*a);function St(){let a=[-1,0,0,1,0,0,-.8,.34,0,.8,.34,0,-.52,.68,0,.52,.68,0,0,1,0],s=a.map((n,d)=>d%3===2?1:0),t=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6];return{positions:new Float32Array(a),normals:new Float32Array(s),indices:new Uint16Array(t),extra:null}}function fo(a,s){let{gl:t}=a,n={f:u0(a,E0.mesh()),w:u0(a,L0.mesh()),g:u0(a,_0.mesh()),c:u0(a,tt.mesh(),{twoSided:!0})},d=u0(a,I0.mesh()),W=u0(a,ot.mesh()),w=u0(a,Tt(Jt),{twoSided:!0}),E=bt(J,(N0-K)/2,I,.11,5),b=yt(64),y=a.text.batch(32),h=a.text.batch(24),M={world:!0,right:new Float32Array([1,0,0]),up:new Float32Array([0,1,0]),halo:new Float32Array(4),haloWidth:.16},T={world:!0,right:new Float32Array([1,0,0]),up:new Float32Array([0,0,-1]),halo:new Float32Array(4),haloWidth:0},k=new Float32Array([N+.07,I,X,0]),D=new Float32Array(U0*4),G=new Float32Array(32),z=new Float32Array(et*2*8),Y=new Float32Array(at*2*8),H0=new Float32Array(Wt.flat()),S0=Rt(23),B={start:-10,x:0,z:0,heading:0,splashed:!0},Z=Object.fromEntries(H.map(e=>[e,new Float32Array(3)])),lt={f:0,w:0,g:0,c:0},j0={f:-10,w:-10,g:-10,c:-10},b0={f:!1,w:!1,g:!1,c:!1,boat:!1},i={grass:new Float32Array(3),soil:new Float32Array(3),deep:new Float32Array(3),shallow:new Float32Array(3),foam:new Float32Array(3),base:new Float32Array(3),tip:new Float32Array(3),red:new Float32Array(3),reedBase:new Float32Array(3),reedTip:new Float32Array(3),sand:new Float32Array(3),pad:new Float32Array(3),petal:new Float32Array(3),heart:new Float32Array(3)},D0=s&&s.palette||{},t0=s&&s.state||0,F=null,S=null,O=null,R0=null,o0=U(t0,"f")?n0:-n0,v0=0,y0=0,G0=-10,p=0,k0=0,ct=2,$0=0,C=null,L=null,Q=!0;a.floor.height=K,a.floor.footprint=[0,0,V+J,I],a.floor.contact=.35,a.floor.reach=.3,a.floor.pool=5,a.floor.shadowReach=.8,a.bounds.center=[0,-.1,0],a.bounds.radius=3.6,(function(){let o=11,r=()=>(o=o*16807%2147483647,(o-1)/2147483646),c=0;for(let l=-1;l<=1;l+=2){let u=0;for(;u<et;){let f=l*(N+.14+r()*(2*J-.24)),A=-I+.08+r()*(2*I-.16);if(H.every(x=>Math.hypot(f-l*j[x][0],A-j[x][1])>.22)&&!(Math.abs(f-l*(V+.05))<.5&&A>I-.42)){let x=c*8;z[x]=f,z[x+1]=A,z[x+2]=.045+r()*.07,z[x+3]=r()*Math.PI,z[x+4]=r(),z[x+5]=r(),z[x+6]=r()*2*Math.PI,z[x+7]=.006+r()*.006,c+=1,u+=1}}}c=0;for(let l=-1;l<=1;l+=2){let u=0;for(;u<at;){let f=l*(N+.03+r()**2*.2),A=-1.38+r()*2.76;if(A<-.02||A>1.16){let P=c*8;Y[P]=f,Y[P+1]=A,Y[P+2]=.13+r()*.17,Y[P+3]=r()*Math.PI,Y[P+4]=r(),Y[P+5]=r(),Y[P+6]=(l<0?1:-1)*Math.PI/2+(r()-.5)*1.2,Y[P+7]=.0035+r()*.003,c+=1,u+=1}}}})(),H.forEach((e,o)=>{[-1,1].forEach((r,c)=>{let l=(o*2+c)*4;G[l]=r*j[e][0],G[l+1]=j[e][1],G[l+2]=e==="c"?.2:.24})});let M0=(e,o)=>D0[e]||o,v=e=>a0(e,[]),e0=(e,o,r)=>e.map((c,l)=>c+(o[l]-c)*r);function V0(){let{colors:e,dark:o}=a,r=v(M0("bank",o?"#132a1c":"#eef7ee")),c=v(M0("c",o?"#4ade80":"#15803d")),l=v(e.blue),u=v(e.aqua),f=[1,1,1],A=v("#5f9f3c");for(let m=0;m<3;m++)i.grass[m]=o?r[m]+(c[m]-r[m])*.3:A[m]+(c[m]-A[m])*.15,i.deep[m]=l[m]*(o?.26:.6),i.shallow[m]=(l[m]+u[m])*(o?.2:.46),i.base[m]=i.grass[m]*(o?.5:.42),i.tip[m]=i.grass[m]*(o?1.1:1.15)+(o?.02:.05)*(m===2?0:1);a0(o?"#3b2d22":"#9c7a55",i.soil),a0(o?"#a8c8f0":"#ffffff",i.foam),o&&(i.foam[0]*=.55,i.foam[1]*=.55,i.foam[2]*=.55),a0(e.red,i.red),a0(o?e.surface:e.surface2,M.halo),M.halo[3]=.92,i.ink=v(o?e.text:e.ink),i.item=Object.fromEntries(H.map(m=>[m,v(M0(m,"#888888"))])),i.warm=v(e.yellow);let P=e0(v(M0("w",o?"#cbd5e1":"#475569")),v("#8a8f98"),o?.55:.35),x=o?.85:1;n.w.material(0,{color:P,roughness:.8,sheen:.7}),n.w.material(1,{color:e0(P,f,.62),roughness:.8,sheen:.6}),n.w.material(2,{color:v("#17171b"),roughness:.25}),n.w.material(3,{color:v("#e3a21a"),roughness:.15,glow:o?.25:.05});let $=v(o?"#d6d0c2":"#f3efe6").map(m=>m*x);n.g.material(0,{color:$,roughness:.85,sheen:.55}),n.g.material(1,{color:e0($,v("#9a8f7a"),.45),roughness:.9,sheen:.4}),n.g.material(2,{color:v("#2a2420"),roughness:.35}),n.g.material(3,{color:v("#dcb03a"),roughness:.15,glow:o?.2:.04}),n.g.material(4,{color:v("#b5a487"),roughness:.45}),n.g.material(5,{color:i.item.g,roughness:.5,sheen:.2}),n.g.material(6,{color:v("#e0b24a"),roughness:.28,metalness:1}),n.g.material(7,{color:v("#e3a19a"),roughness:.6}),n.c.material(0,{color:e0(v("#cfe3a2"),i.item.c,.15),roughness:.55,translucency:.15}),n.c.material(1,{color:e0(v("#7fb069"),i.item.c,.2),roughness:.5,translucency:.3}),n.c.material(2,{color:e0(v("#3f7d3a"),i.item.c,.2),roughness:.55,translucency:.3}),n.c.material(3,{color:v("#dcebbd"),roughness:.55}),n.f.material(0,{color:v(o?"#d9a17c":"#eab18a"),roughness:.6,sheen:.15}),n.f.material(1,{color:i.item.f,roughness:.75,sheen:.3}),n.f.material(2,{color:v(o?"#4c6ca8":"#3b5a8e"),roughness:.8,sheen:.25}),n.f.material(3,{color:v("#4a3424"),roughness:.55}),n.f.material(4,{color:v("#e8c878"),roughness:.8,sheen:.3}),n.f.material(5,{color:v("#8e2f1e"),roughness:.6}),n.f.material(6,{color:v("#2b221d"),roughness:.5}),n.f.material(7,{color:v("#5a3a22"),roughness:.5});let _=e0(Array.from(i.grass),v("#557a2a"),.5);w.material(0,{color:v(o?"#85878c":"#b4b5b8"),roughness:.85}),w.material(1,{color:v(o?"#646a73":"#868b92"),roughness:.32}),w.material(2,{color:_,roughness:.6,translucency:.4}),w.material(3,{color:v(o?"#5b3a22":"#6e4426"),roughness:.9,sheen:.4}),w.material(4,{color:e0(Array.from(i.grass),v("#2f5a24"),.55).map(m=>m*.8),roughness:.75,sheen:.35,translucency:.5}),w.material(5,{color:e0(Array.from(i.grass),v("#6f9a35"),.5),roughness:.75,sheen:.35,translucency:.5}),w.material(6,{color:v(o?"#d9d6e6":"#ffffff"),roughness:.5,translucency:.5}),w.material(7,{color:v("#f2c230"),roughness:.45,glow:o?.08:0});for(let m=0;m<3;m++)i.reedBase[m]=_[m]*.5,i.reedTip[m]=_[m]*.7+v("#c9b46a")[m]*.3*(o?.6:1);a0(o?"#8a7350":"#d8c08c",i.sand),a0(o?"#f1dbe6":"#fff0f5",i.petal),a0("#f3c63c",i.heart);for(let m=0;m<3;m++)i.pad[m]=_[m]*.85,i.petal[m]*=o?.8:1;W.material(0,{color:v("#4b6a5c"),roughness:.3,metalness:.3}),W.material(1,{color:v("#e3e8e6"),roughness:.22,metalness:.6}),W.material(2,{color:v("#d27a40"),roughness:.5,translucency:.5}),W.material(3,{color:v("#101012"),roughness:.1}),d.material(0,{color:v(M0("boat",o?"#f59e0b":"#92400e")),roughness:.45}),d.material(1,{color:v(o?"#9a6a42":"#b98552"),roughness:.75}),d.material(2,{color:v("#c79a64"),roughness:.6});let c0=o?[.05,.08,.16]:[0,0,0];[...Object.values(n),d,W,w].forEach(m=>m.rim.set(c0)),a.fog=o?.02:0,Q=!0}function kt(){let e=(o,r,[c,l,u,f,A,P])=>o.joint(r,c,l,u,f,A,P,0);e(n.w,1,L0.joints.head),e(n.w,2,L0.joints.tail),e(n.g,1,_0.joints.head),e(n.g,2,_0.joints.tail),e(n.c,1,tt.joints.leaves),e(n.f,1,E0.joints.head),e(n.f,2,E0.joints.left),e(n.f,3,E0.joints.right),e(d,1,I0.joints.left),e(d,2,I0.joints.right),e(W,1,ot.joints.tail)}let X0=(e,o)=>o*j[e][0],q0=(e,o)=>o+(e==="f"?$t:Vt);function it(e,o,r,c,l,u,f,A,P){let x=st(A);e[0]=o+(l-o)*x,e[1]=r+(u-r)*x+P*Math.sin(Math.PI*A),e[2]=c+(f-c)*x}function l0(e,o,r,c){for(let l=0;l<U0;l++)if(D[l*4+3]===0){D[l*4]=e/N*.5+.5,D[l*4+1]=o/I*.5+.5,D[l*4+2]=r,D[l*4+3]=c,$0=1;return}}function ut(){let e=a.still,o=e?0:.006*Math.sin(p*1.7)+.003*Math.sin(p*3.1+1),r=1;if(o0=(U(t0,"f")?1:-1)*n0,v0=0,F){r=Math.min(1,(p-F.start)/F.duration);let l=Math.min(1,Math.max(0,(r-h0)/(g0-h0)));o0=F.from*n0+(F.to-F.from)*n0*st(l),v0=l>0&&l<1?1:0}y0=F?st(Math.min(1,Math.max(0,Math.min((r-h0+.1)/.12,(g0+.1-r)/.12)))):0;let c=X+Dt+o;for(let l=0;l<H.length;l++){let u=H[l],f=Z[u],A=U(t0,u)?1:-1,P=A<0?1:-1;if(F&&F.movers.includes(u)){let x=F.from*n0,$=F.to*n0,_=c+Gt;r<h0?it(f,X0(u,F.from),0,j[u][1],q0(u,x),_,q,r/h0,.26):r<g0?(f[0]=q0(u,o0),f[1]=_,f[2]=q):it(f,q0(u,$),_,q,X0(u,F.to),0,j[u][1],(r-g0)/(1-g0),.26),r>=h0&&r<g0&&(P=F.to>0?Math.PI/2:-Math.PI/2)}else f[0]=X0(u,A),f[1]=0,f[2]=j[u][1];if(S&&S.items.includes(u)){let x=(p-S.start)/w0,$=S.items[S.items[0]===u?1:0],_=Z[$][0]-f[0],c0=Z[$][2]-f[2],m=Math.hypot(_,c0)||1,d0=x<1?Math.sin(Math.PI*Math.min(1,x*1.8)):0,pt=u===S.items[0]?.16*d0:-.06*d0;f[0]+=_/m*pt,f[2]+=c0/m*pt,P=Math.atan2(_,c0)}if(O){let x=Math.min(1,Math.max(0,((p-O.start)/x0-l*.1)/.38));f[1]+=.2*Math.sin(Math.PI*x)}lt[u]=P}F&&!e&&(!F.inside&&r>=h0&&(F.inside=!0,G0=p,F.movers.forEach(l=>{j0[l]=p}),l0(F.from*n0,q,3.2,-.012)),!F.out&&r>=1&&(F.out=!0,G0=p,F.movers.forEach(l=>{j0[l]=p}),l0(F.to*n0,q,3,-.008))),F&&r>=1&&(F=null,t0===Z0&&!e&&(O={start:p})),_t(c),Bt(),Nt(),It()}function Bt(){let e=(p-B.start)/Zt;if(e>=0&&e<1){let o=.34*e;W.show(!0),W.place(B.x+Math.sin(B.heading)*o,X-.035+1.08*e*(1-e),B.z+Math.cos(B.heading)*o,B.heading),W.tilt(-1.05+2.1*e,0),W.scale(1.3,1.3,1.3),W.angle(1,.45*Math.sin(p*28));return}W.show(!1),B.splashed||(B.splashed=!0,l0(B.x+Math.sin(B.heading)*.34,B.z+Math.cos(B.heading)*.34,2.2,-.016))}function zt(){B.start=p,B.x=(S0()-.5)*1,B.z=-1.05+S0()*.9,B.heading=S0()*2*Math.PI,B.splashed=!1,l0(B.x,B.z,1.5,-.01),ct=p+4.5+4*S0()}function Lt(e){if(!S||!S.items.includes(e))return 0;let o=(p-S.start)/w0;return o<1?(1-o)*(.5+.5*Math.cos(o*20))*.7:0}function _t(e){let o=p,r=O?Math.min(1,(p-O.start)/.3)*(1-Math.max(0,(p-O.start-x0+.4)/.4)):0;for(let P=0;P<H.length;P++){let x=H[P],$=Z[x],_=n[x],c0=p-j0[x],m=c0<Pt?Math.sin(Math.PI*c0/Pt)*.16:0,d0=P0[x];_.place($[0],$[1],$[2],lt[x]),_.scale(d0*(1+m*.5),d0*(1-m),d0*(1+m*.5)),_.glow(R0===x?a.dark?.22:.1:0),_.flash(Lt(x),i.red[0],i.red[1],i.red[2])}n.w.angle(2,Math.sin(o*(r?16:5.5))*(r?.55:.32)),n.w.angle(1,.06*Math.sin(o*.7)-(S&&S.items[0]==="w"?.25:0)),n.g.angle(1,.12*Math.max(0,Math.sin(o*2.4))+.04*Math.sin(o*.5)+(S&&S.items[0]==="g"?.35:0)),n.g.angle(2,Math.sin(o*7)*.25),n.c.angle(1,.03*Math.sin(o*2.2)+(S&&S.items.includes("c")?.12*Math.sin(o*40):0)),n.f.angle(1,.25*Math.sin(o*.45));let c=Math.sin(o*7.5),l=v0?-.9+.45*c:r?-2.6*r:.07*Math.sin(o*1.3);n.f.angle(2,l),n.f.angle(3,v0?l:r?-2.6*r:-.07*Math.sin(o*1.3));let u=p-G0,f=u<1.4?.09*Math.exp(-3.2*u)*Math.sin(u*11):0,A=a.still?0:1;d.place(o0,e,q,0),d.scale(C0,C0,C0),d.tilt(A*(.02*Math.sin(o*1.3)+f),A*(.008*Math.sin(o*.9+1)+.012*c*v0)),d.angle(1,-1.2*(1-y0)+.55*c*y0),d.angle(2,1.2*(1-y0)-.55*c*y0),d.glow(R0==="boat"?a.dark?.2:.1:0)}function It(){if(S&&p-S.start<w0){let e=1-(p-S.start)/w0,[o,r]=S.items;a.light(0,(Z[o][0]+Z[r][0])/2,.7,(Z[o][2]+Z[r][2])/2,2.2,i.red[0]*3*e,i.red[1]*3*e,i.red[2]*3*e),a.lightCount=1}else if(O&&p-O.start<x0){let e=Math.sin(Math.PI*((p-O.start)/x0));a.light(0,V,1,0,3.2,i.warm[0]*2.5*e,i.warm[1]*2.5*e,i.warm[2]*2.5*e),a.lightCount=1}else a.lightCount=0}function Nt(){y.clear(),h.clear();for(let e=0;e<H.length;e++){let o=H[e],r=Z[o];y.text(o,r[0],r[1]+W0[o]+.21,r[2],.19,i.item[o],.5,-.36,1),y.text(Yt[o],r[0],r[1]+W0[o]+.075,r[2],.095,i.ink,.5,-.36,.85)}h.text("left bank",-V-.05,.004,I-.24,.16,i.ink,.5,-.36,a.dark?.65:.5),h.text("right bank",V+.05,.004,I-.24,.16,i.ink,.5,-.36,a.dark?.65:.5)}function ft(e,o,r,c,l,u){let f=e[0]-r,A=e[1]-c,P=e[2]-l,x=f*o[0]+A*o[1]+P*o[2],$=x*x-(f*f+A*A+P*P-u*u),_=$>=0?-x-Math.sqrt($):-1;return _>0?_:1/0}function mt(e,o){let r=ft(e,o,o0,X,q,.42),c=r<1/0?"boat":null;for(let l=0;l<H.length;l++){let u=H[l],f=Z[u],A=ft(e,o,f[0],f[1]+W0[u]/2,f[2],u==="c"?.24:.34);A<r&&(r=A,c=u)}return c}function ht(){H.forEach(e=>{b0[e]=!1}),Q0(t0).forEach(e=>{b0[e.cargo||"f"]=!0}),b0.boat=b0.f}let vt=e=>!!e&&!F&&b0[e];function Ct(e,o){if(e===t0)return;let r=t0,c=H.filter(f=>U(r,f)!==U(e,f)),l=U(r,"f")?1:-1,u=c.includes("f")&&c.length<=2&&c.every(f=>U(r,f)===U(r,"f"));F=null,O=null,t0=e,ht(),u&&!a.still?F={start:p,duration:o?qt:Xt,from:l,to:-l,movers:c,inside:!1,out:!1}:e===Z0&&!a.still&&(O={start:p}),Q=!0}function Ut(e){let o=Q0(t0).find(l=>l.cargo===e);if(!o||!o.problem||a.still)return;let r=U(o.next,"g"),c=U(o.next,"w")===r&&U(o.next,"f")!==r?["w","g"]:["g","c"];S={start:p,items:c},Q=!0}function Ot(){if(!a.caps.floatTargets)return null;let e=()=>Y0(t,{width:T0,height:A0,internalFormat:t.RGBA16F,format:t.RGBA,type:t.HALF_FLOAT}),o=[e(),e()],r=o.map(c=>xt(t,c));return r.some(c=>!c)?(t.bindFramebuffer(t.FRAMEBUFFER,null),null):(r.forEach(c=>{t.bindFramebuffer(t.FRAMEBUFFER,c),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT)}),t.bindFramebuffer(t.FRAMEBUFFER,null),{textures:o,framebuffers:r,current:0,program:gt(t,Et,ro,{uState:3}),ready:!1,vao:t.createVertexArray()})}function dt(e){L.ready||(wt(t,L.program),L.ready=!0);let o=L.program.uniforms;t.useProgram(L.program.program),t.viewport(0,0,T0,A0),t.disable(t.DEPTH_TEST),t.disable(t.CULL_FACE),t.disable(t.BLEND),t.bindVertexArray(L.vao),t.uniform2f(o.uTexel,1/T0,1/A0),t.uniform1f(o.uFlow,9e-4);for(let r=0;r<e;r++)t.uniform4fv(o.uSource,D),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,L.textures[L.current]),t.bindFramebuffer(t.FRAMEBUFFER,L.framebuffers[1-L.current]),t.drawArrays(t.TRIANGLES,0,3),L.current=1-L.current,D.fill(0);t.bindFramebuffer(t.FRAMEBUFFER,null),t.enable(t.DEPTH_TEST),t.enable(t.CULL_FACE)}function Ht(){if(v0&&F){let e=Math.sign(F.to-F.from);l0(o0+e*.24,q,3.4,-.0065),l0(o0-e*.5,q,2.4,.0025),Math.sin(p*7.5)>.96&&(l0(o0,q+.42,1.6,-.006),l0(o0,q-.42,1.6,-.006))}}return V0(),kt(),ht(),ut(),{gpu(){let e=a.program({vertex:to,fragment:oo,shadow:!0}),o=a.program({vertex:so,fragment:no,samplers:{uWaves:4}}),r=a.program({vertex:eo,fragment:ao}),c=B0(t,t.ARRAY_BUFFER,z),l=B0(t,t.ARRAY_BUFFER,Y),u=B0(t,t.ARRAY_BUFFER,H0),f=A=>({buffer:A,stride:32,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16}]});C={bank:{mesh:f0(t,E),program:e},water:{mesh:f0(t,b),program:o},grass:{mesh:f0(t,St(),f(c)),program:r},reeds:f0(t,St(),f(l)),lily:{mesh:f0(t,At(),{buffer:u,stride:20,attributes:[{location:3,size:4,offset:0},{location:4,size:1,offset:16}]}),program:a.program({vertex:lo,fragment:co,samplers:{uWaves:4}})},side:{mesh:f0(t,Mt()),program:a.program({vertex:io,fragment:uo})},flat:Y0(t,{width:1,height:1,internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE,data:new Uint8Array(4)})},L=Ot(),[...Object.values(n),d,W,w].forEach(A=>A.gpu()),Q=!0},theme:V0,message(e){switch(e.type){case"state":Ct(e.state,e.quick);break;case"refuse":Ut(e.cargo);break;case"palette":D0=e.palette||D0,V0();break;default:}},hover(e,o){let r=mt(e,o),c=vt(r)?r:null;c!==R0&&(R0=c,Q=!0)},tap(e,o){let r=mt(e,o);vt(r)&&a.send({type:"take",cargo:r==="f"||r==="boat"?null:r})},motion(){a.still&&(F=null,O=null,S=null,B.start=-10,B.splashed=!0),Q=!0},update(e){let o=!!(F||S&&p-S.start<w0||O&&p-O.start<x0);if(a.still||(p+=e),S&&p-S.start>=w0&&(S=null),O&&p-O.start>=x0&&(O=null),!a.still&&p>ct&&zt(),ut(),k[3]=p,L&&C&&!a.still){k0=Math.min(3,k0+e/Kt);let c=0;for(;k0>=1;)k0-=1,c+=1;c&&(Ht(),dt(c))}else L&&C&&$0&&dt(1);$0=0,(o||Q)&&a.shadowsMoved();let r=Q;return Q=!1,!a.still||o||r},draw(e){if(!C)return;let o=e==="shadow"?C.bank.program.shadow:C.bank.program.color;if(t.useProgram(o.program),e!=="shadow"&&(t.uniform3fv(o.uniforms.uGrass,i.grass),t.uniform3fv(o.uniforms.uSoil,i.soil),t.uniform4fv(o.uniforms.uPatches,G)),t.uniform3f(o.uniforms.uOffset,-V,(N0+K)/2,0),i0(t,C.bank.mesh),t.uniform3f(o.uniforms.uOffset,V,(N0+K)/2,0),i0(t,C.bank.mesh),n.f.draw(e),n.w.draw(e),n.g.draw(e),n.c.draw(e),d.draw(e),W.draw(e),w.draw(e),e==="shadow")return;let r=C.grass.program.color;t.useProgram(r.program),t.uniform1f(r.uniforms.uTime,a.still?0:p),t.uniform1f(r.uniforms.uTop,N0),t.uniform1f(r.uniforms.uWind,a.still?0:.4),t.uniform3fv(r.uniforms.uBase,i.base),t.uniform3fv(r.uniforms.uTip,i.tip),t.disable(t.CULL_FACE),i0(t,C.grass.mesh,et*2),t.uniform3fv(r.uniforms.uBase,i.reedBase),t.uniform3fv(r.uniforms.uTip,i.reedTip),t.uniform1f(r.uniforms.uWind,a.still?0:.25),i0(t,C.reeds,at*2),t.enable(t.CULL_FACE);let c=C.water.program.color;t.useProgram(c.program),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,L?L.textures[L.current]:C.flat),t.uniform1f(c.uniforms.uHasWaves,L?1:0),t.uniform2f(c.uniforms.uTexel,1/T0,1/A0),t.uniform4fv(c.uniforms.uRiver,k),t.uniform3fv(c.uniforms.uDeep,i.deep),t.uniform3fv(c.uniforms.uShallow,i.shallow),t.uniform3fv(c.uniforms.uFoam,i.foam),t.uniform1f(c.uniforms.uBank,N),i0(t,C.water.mesh);let l=C.lily.program.color;t.useProgram(l.program),t.uniform1f(l.uniforms.uHasWaves,L?1:0),t.uniform2f(l.uniforms.uTexel,1/T0,1/A0),t.uniform1f(l.uniforms.uTime,a.still?0:p),t.uniform3fv(l.uniforms.uPad,i.pad),t.uniform3fv(l.uniforms.uPetal,i.petal),t.uniform3fv(l.uniforms.uHeart,i.heart),t.disable(t.CULL_FACE),i0(t,C.lily.mesh,Wt.length);let u=C.side.program.color;t.useProgram(u.program),t.uniform3fv(u.uniforms.uDeep,i.deep),t.uniform3fv(u.uniforms.uShallow,i.shallow),t.uniform3fv(u.uniforms.uSand,i.sand),t.uniform1f(u.uniforms.uTime,a.still?0:p),i0(t,C.side.mesh),t.enable(t.CULL_FACE);let f=a.camera.azimuth;M.right[0]=Math.cos(f),M.right[2]=-Math.sin(f),T.right[0]=Math.cos(f),T.right[2]=-Math.sin(f),T.up[0]=-Math.sin(f),T.up[2]=-Math.cos(f),h.draw(T),y.draw(M)},resize(){Q=!0}}}export{Eo as camera,fo as default};
