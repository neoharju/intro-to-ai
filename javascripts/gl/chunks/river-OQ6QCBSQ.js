import{a as m0,b as h0,c as s0,d as k,e as z0,f as g0}from"./chunk-YA2SHJOK.js";import{a as At,e as Pt}from"./chunk-5VTKY4RW.js";import{A as Tt,B as Q0,i as u0,j as _0,n as yt,o as Ft,p as T0,r as f0,s as r0,t as Z0,v as Mt,w as Et,x as A0}from"./chunk-UVTULBTX.js";var O=["f","w","g","c"];var J0={f:8,w:4,g:2,c:1};var tt=15,U=(a,s)=>a&J0[s]?1:0;function Xt(a){let s=U(a,"f"),t=U(a,"g"),n=[];return t!==s&&U(a,"w")===t&&n.push("the wolf eats the goat"),t!==s&&U(a,"c")===t&&n.push("the goat eats the cabbage"),n.length?n.join(" and "):null}function ot(a){let s=U(a,"f");return[null,"w","g","c"].filter(t=>t===null||U(a,t)===s).map(t=>{let n=a^J0.f^(t?J0[t]:0);return{cargo:t,next:n,problem:Xt(n)}})}var x=A0(1,22,14),et=(a,s)=>h0([[0,0],[a,0],[0,s]],16,1),n0=(a,s)=>a.map(([t,n,d])=>[t*s,n,d]),C0={joints:{head:[0,.31,.12,1,0,0],tail:[0,.3,-.2,0,1,0]},mesh(){let a=[[x,{at:[0,.28,-.03],scale:[.105,.112,.2]},[0,0]],[x,{at:[0,.25,.07],scale:[.086,.092,.12]},[0,1]],[x,{at:[0,.29,-.15],scale:[.1,.11,.1]},[0,0]],[k([[0,.3,.09],[0,.36,.17],[0,.4,.21]],[.075,.066,.058]),{},[1,0]],[x,{at:[0,.38,.19],scale:[.08,.06,.055]},[1,1]],[x,{at:[0,.435,.245],scale:[.074,.07,.08]},[1,0]],[k([[0,.425,.27],[0,.415,.33],[0,.405,.37]],[.046,.034,.024]),{},[1,1]],[x,{at:[0,.414,.378],scale:[.019,.015,.016]},[1,2]],[x,{at:[0,.389,.34],scale:[.03,.012,.03]},[1,1]]];return[1,-1].forEach(s=>{a.push([x,{at:[.036*s,.458,.305],scale:.017},[1,3]],[x,{at:[.039*s,.459,.319],scale:.0085},[1,2]],[et(.032,.085),{at:[.042*s,.48,.225],turn:[-.2,0,-.28*s]},[1,0]],[et(.019,.055),{at:[.042*s,.484,.236],turn:[-.2,0,-.28*s]},[1,1]],[k(n0([[.055,.25,.1],[.058,.13,.112],[.058,.035,.118]],s),[.032,.025,.021]),{},[0,0]],[x,{at:[.058*s,.018,.128],scale:[.027,.018,.035]},[0,1]],[k(n0([[.06,.27,-.16],[.068,.16,-.18],[.062,.035,-.145]],s),[.042,.027,.021]),{},[0,0]],[x,{at:[.062*s,.018,-.135],scale:[.027,.018,.035]},[0,1]])}),a.push([k([[0,.3,-.2],[0,.315,-.27],[0,.29,-.34],[0,.23,-.385],[0,.18,-.395]],[.03,.05,.052,.04,.02]),{},[2,0]],[x,{at:[0,.18,-.396],scale:[.03,.03,.026]},[2,2]]),s0(a)}},N0={joints:{head:[0,.32,.12,1,0,0],tail:[0,.32,-.17,0,1,0]},mesh(){let a=[[x,{at:[0,.28,-.01],scale:[.1,.105,.18]},[0,0]],[k([[0,.3,.1],[0,.36,.16],[0,.4,.19]],[.062,.05,.044]),{},[1,0]],[x,{at:[0,.425,.21],scale:[.055,.06,.08]},[1,0]],[x,{at:[0,.392,.275],scale:[.043,.04,.052]},[1,0]],[x,{at:[0,.393,.323],scale:[.021,.013,.014]},[1,7]],[et(.022,.075),{at:[0,.37,.29],turn:[Math.PI-.2,0,0]},[1,1]],[z0(.05,.011,28,10),{at:[0,.345,.135],turn:[-.85,0,0]},[1,5]],[x,{at:[0,.3,.165],scale:.019},[1,6]],[k([[0,.32,-.17],[0,.355,-.195],[0,.38,-.205]],[.02,.022,.008]),{},[2,0]]];return[1,-1].forEach(s=>{a.push([x,{at:[.046*s,.442,.232],scale:.017},[1,3]],[x,{at:[.061*s,.442,.236],scale:[.0035,.0045,.011]},[1,2]],[x,{at:[.072*s,.446,.19],scale:[.05,.012,.022],turn:[0,0,.32*s]},[1,0]],[x,{at:[.074*s,.452,.19],scale:[.036,.006,.014],turn:[0,0,.32*s]},[1,7]],[k(n0([[.024,.465,.205],[.034,.515,.17],[.045,.53,.115],[.052,.505,.07]],s),[.016,.013,.009,.004]),{},[1,4]],[k(n0([[.05,.25,.1],[.052,.13,.11],[.052,.045,.112]],s),[.028,.02,.018]),{},[0,0]],[k(n0([[.052,.045,.112],[.052,.004,.114]],s),[.02,.022]),{},[0,2]],[k(n0([[.056,.26,-.13],[.06,.15,-.15],[.055,.045,-.13]],s),[.034,.021,.018]),{},[0,0]],[k(n0([[.055,.045,-.13],[.055,.004,-.128]],s),[.02,.022]),{},[0,2]])}),s0(a)}},at={joints:{leaves:[0,.03,0,0,1,0]},mesh(){let a=[[x,{at:[0,.112,0],scale:[.084,.08,.084]},[0,0]],[k([[0,.03,0],[0,0,0]],[.034,.03]),{},[0,3]]],s=g0(.15,.1,-.75,-.3,.04),t=g0(.17,.13,.55,-.45,.08);for(let n=0;n<6;n++){let d=n/6*2*Math.PI+.3;a.push([s.sheet,{at:[Math.sin(d)*.07,.035,Math.cos(d)*.07],turn:[0,d,0]},[0,1]])}for(let n=0;n<8;n++){let d=n/8*2*Math.PI,S=[Math.sin(d)*.088,.012,Math.cos(d)*.088],b=t.spine.slice(0,10);a.push([t.sheet,{at:S,turn:[.12,d,0]},[1,2]],[k(b.map(([A,g,F])=>[A,g,F+.004]),b.map((A,g)=>.006*(1-g/11)),6),{at:S,turn:[.12,d,0]},[1,3]])}return s0(a)}},P0={joints:{head:[0,.4,0,0,1,0],left:[.078,.36,0,1,0,0],right:[-.078,.36,0,1,0,0]},mesh(){let a=[[k([[0,.215,0],[0,.3,0],[0,.385,0]],[.07,.08,.066]),{},[0,1]],[z0(.071,.012,28,8),{at:[0,.232,0]},[0,7]],[k([[0,.385,0],[0,.415,0]],[.028,.026]),{},[1,0]],[x,{at:[0,.462,.004],scale:[.066,.07,.063]},[1,0]],[x,{at:[0,.456,.066],scale:.015},[1,0]],[x,{at:[0,.437,.06],scale:[.036,.01,.013]},[1,6]],[h0([[0,0],[.125,0],[.13,.004],[.12,.008],[0,.008]],32,.5),{at:[0,.505,0]},[1,4]],[h0([[0,0],[.058,0],[.056,.048],[.045,.062],[0,.064]],28,.6),{at:[0,.51,0]},[1,4]],[z0(.057,.008,28,8),{at:[0,.518,0]},[1,5]]];return[[1,2],[-1,3]].forEach(([s,t])=>{a.push([x,{at:[.024*s,.476,.056],scale:.0085},[1,6]],[x,{at:[.065*s,.462,0],scale:[.012,.018,.01]},[1,0]],[k(n0([[.04,.235,0],[.043,.13,.004],[.041,.05,0]],s),[.041,.035,.032]),{},[0,2]],[x,{at:[.041*s,.03,.016],scale:[.037,.031,.056]},[0,3]],[k(n0([[.078,.365,0],[.096,.295,.012],[.101,.225,.022]],s),[.027,.024,.021]),{},[t,1]],[x,{at:[.101*s,.205,.026],scale:.022},[t,0]])}),s0(a)}},I0={joints:{left:[.02,.035,.16,0,1,0],right:[.02,.035,-.16,0,1,0]},mesh(){let a={at:[0,-.07,0],scale:[.42,.3,.175]},s=[[h0([[0,0],[.62,.04],[.88,.2],[1,.46],[.97,.5]],40,.55,!1),a,[0,0]],[h0([[.97,.5],[.9,.47],[.8,.26],[.55,.12],[0,.1]],40,.55,!1),a,[0,1]],[k([[-.13,.025,-.15],[-.13,.025,.15]],[.014,.014],8),{},[0,1]],[k([[.13,.025,-.15],[.13,.025,.15]],[.014,.014],8),{},[0,1]]];return[[1,1],[-1,2]].forEach(([t,n])=>{s.push([k([[.02,.035,.16*t],[.02,0,.32*t],[.02,-.06,.45*t]],[.008,.008,.007],8),{},[n,2]],[x,{at:[.02,-.07,.47*t],scale:[.035,.006,.026],turn:[.45*t,0,0]},[n,2]])}),s0(s)}},rt={joints:{tail:[0,0,-.07,0,1,0]},mesh(){let s=[[h0([[0,-.085],[.012,-.075],[.026,-.045],[.032,-.005],[.028,.035],[.017,.065],[0,.085]],18,1.2),{scale:[.72,1,1],turn:[Math.PI/2,0,0]},[0,0]],[x,{at:[0,-.011,.004],scale:[.02,.02,.064]},[0,1]],[x,{at:[0,.017,-.098],scale:[.004,.028,.017],turn:[.65,0,0]},[1,2]],[x,{at:[0,-.017,-.098],scale:[.004,.028,.017],turn:[-.65,0,0]},[1,2]],[x,{at:[0,.031,-.004],scale:[.003,.016,.03],turn:[-.35,0,0]},[0,2]]];return[1,-1].forEach(t=>{s.push([x,{at:[.021*t,-.012,.028],scale:[.013,.003,.016],turn:[0,0,.5*t]},[0,2]],[x,{at:[.0175*t,.007,.052],scale:.0058},[0,3]])}),s0(s)}};function St({stones:a=[],cattails:s=[],bushes:t=[],flowers:n=[]}){let d=A0(1,12,8),S=A0(1,16,10),b=A0(1,6,4),A=[];return a.forEach(([g,F,h,M,P,R,Q,I])=>{A.push([d,{at:[g,F,h],scale:[M,P,R],turn:[0,Q,0]},[0,I?1:0]])}),s.forEach(([g,F,h,M,P])=>{let R=Math.sin(P)*M,Q=Math.cos(P)*M,I=j=>[g+R*j*j,h*j,F+Q*j*j];A.push([k([I(0),I(.45),I(.8),I(1.08)],[.0045,.004,.0035,.0012],6),{},[0,2]],[k([I(.76),I(.95)],[.0105,.0105],8),{},[0,3]]);for(let j=0;j<2;j++){let Y=P+(j?2.2:-1.9),q=g0(h*(.75+.15*j),.012,.75,-.3,0,7,2).sheet;A.push([q,{at:[g,0,F],turn:[0,Y,0]},[0,2]])}}),t.forEach(([g,F,h])=>{[[0,.55,0,.62],[.45,.4,.15,.48],[-.42,.42,.1,.5],[.1,.36,.45,.46],[-.15,.4,-.4,.5],[.25,.86,-.05,.42],[-.22,.8,.15,.4]].forEach(([M,P,R,Q],I)=>{A.push([S,{at:[g+M*h,P*h,F+R*h],scale:Q*h},[0,I%3===1?5:4]])})}),n.forEach(([g,F,h,M])=>{A.push([k([[g,0,F],[g,h,F]],[.0026,.002],4),{},[0,2]]);for(let P=0;P<5;P++){let R=P/5*2*Math.PI;A.push([b,{at:[g+Math.sin(R)*.012,h+.002,F+Math.cos(R)*.012],scale:[.0095,.0025,.0058],turn:[0,R-Math.PI/2,0]},[0,M?7:6]])}A.push([b,{at:[g,h+.004,F],scale:[.0062,.004,.0062]},[0,M?3:7]])}),s0(A)}function Wt(){let t=[0,.012,0],n=[0,1,0],d=[];for(let h=0;h<=30;h++){let M=.275+h/30*(2*Math.PI-.55),P=Math.sin(M),R=Math.cos(M);t.push(P*.86,.008,R*.86,P,.05,R),n.push(0,1,0,-P*.35,.94,-R*.35)}for(let h=0;h<30;h++){let M=1+h*2,P=M+2;d.push(0,M,P,M,M+1,P,P,M+1,P+1)}let S={positions:new Float32Array(t),normals:new Float32Array(n),indices:new Uint16Array(d)},b=g0(.42,.13,-.45,-.25,0,4,3).sheet,A=g0(.34,.11,-.5,-.25,0,4,3).sheet,g=[.12,.03,-.16],F=[[S,{},[0,0]],[x,{at:[g[0],.09,g[2]],scale:[.08,.06,.08]},[2,0]]];for(let h=0;h<8;h++)F.push([b,{at:g,turn:[1.05,h/8*2*Math.PI,0]},[1,0]]);for(let h=0;h<6;h++)F.push([A,{at:g,turn:[.5,h/6*2*Math.PI+.4,0]},[1,0]]);return s0(F)}var N=.95,C=1.45,$=-.1,U0=0,K=-.42,Z=.88,V=N+Z,l0=.42,X=.78,R0={f:1.4,w:1.4,g:1.4,c:1.5},O0=1.25,Yt=.075,qt=-.04*O0,Kt=-.19,Zt=.19,G={f:[2.27,-.48],w:[1.42,-.52],g:[2.25,.47],c:[1.42,.42]},v0=.22,x0=.78,Qt=1.1,Jt=.56,b0=1,y0=1.4,Rt=.22,H0={f:.6*R0.f,w:.52*R0.w,g:.56*R0.g,c:.3*R0.c},to={f:"farmer",w:"wolf",g:"goat",c:"cabbage"},S0=64,W0=96,oo=1/60,G0=6,j0=.35,st=2300,nt=240,lt=28,eo=.8,kt=[[-.55,-1.05,.14,.4,0],[-.27,-.83,.11,2.1,1],[-.68,-.7,.09,4,0],[.47,-.45,.13,1.2,0],[.64,-.2,.095,5.1,1],[.27,-.13,.08,3.3,0],[.12,-1.2,.1,.9,1]];function Lt(a){let s=a;return()=>(s=s*16807%2147483647,(s-1)/2147483646)}function ao(a,s,t,n,d,S){let b=d-t,A=S-n,g=Math.max(0,Math.min(1,((a-t)*b+(s-n)*A)/(b*b+A*A)));return Math.hypot(a-t-g*b,s-n-g*A)}function it(a,s,t){let n=Math.sign(a)||1;return O.every(d=>Math.hypot(a-n*G[d][0],s-G[d][1])>t&&ao(a,s,n*G[d][0],G[d][1],n*.5,X)>t*.75)&&!(Math.abs(a)<N+.2&&s>-.02&&s<1.16)}var ro=(function(){let s=Lt(7),t=[[-.25,$-.01,-1.25,.085,.055,.065,1,1],[.74,$-.005,-.66,.065,.045,.055,2,1]],n=[],d=[],S=[];for(let b of[-1,1]){d.push([b*2.42,-1.12,.3],[b*1.62,-1.27,.2]);for(let A=0,g=0;A<4&&g<400;g++){let F=-1.32+s()*2.64;if(it(b*N,F,.24)){let h=.045+s()*.03;t.push([b*(N-.01),$+.01,F,h*1.3,h*.9,h,s()*6.3,1]);for(let M=0;M<2;M++){let P=.018+s()*.022,R=s()<.35;t.push([b*(R?N+.04+s()*.05:N-.05-s()*.06),R?-.004:$+.004,F+(s()-.5)*.22,P*1.3,P*.75,P,s()*6.3,R?0:1])}A+=1}}for(let A=0,g=0;A<4&&g<400;g++){let F=b*(N+.3+s()*(2*Z-.45)),h=-1.3+s()*2.5,M=.03+s()*.03;it(F,h,.32)&&!(Math.abs(F-b*(V+.05))<.55&&h>C-.45)&&(t.push([F,-.008,h,M*1.3,M*.6,M,s()*6.3,0]),A+=1)}[-1.18,-.42,1.3].forEach(A=>{for(let g=0;g<3;g++)n.push([b*(N+.05+s()*.08),A+(s()-.5)*.2,.24+s()*.12,.02+s()*.04,(b<0?1:-1)*Math.PI/2+(s()-.5)*.8])});for(let A=0,g=0;A<16&&g<600;g++){let F=b*(N+.18+s()*(2*Z-.28)),h=-1.32+s()*2.64,M=d.some(([P,R,Q])=>Math.hypot(F-P,h-R)<Q*1.6);it(F,h,.28)&&!M&&!(Math.abs(F-b*(V+.05))<.55&&h>C-.45)&&(S.push([F,h,.09+s()*.045,s()<.4?1:0]),A+=1)}}return{stones:t,cattails:n,bushes:d,flowers:S}})();function ko(a){let s=a<520;return{target:[0,-.04,.12],points:[[-V-Z,K,-C],[V+Z,K,-C],[-V-Z,K,C],[V+Z,K,C],[-G.f[0],H0.f+.32,G.f[1]],[G.f[0],H0.f+.32,G.f[1]]],margin:s?.98:.95,azimuth:0,elevation:s?.8:.58,minElevation:.18,sway:.14,period:30}}var so=`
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
`,ut=`
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);

  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
`,no=`
in vec3 vWorld;
in vec3 vNormal;
uniform vec3 uGrass;
uniform vec3 uSoil;
uniform vec4 uPatches[8];
${ut}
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
`,lo=`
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
`,io=`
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
`,co=`${At}
uniform sampler2D uState;
uniform vec2 uTexel;
uniform float uFlow;
uniform vec4 uSource[${G0}];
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

  for (int i = 0; i < ${G0}; i++) {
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
`,uo=`
layout(location = 0) in vec3 aPosition;
uniform vec4 uRiver;
uniform sampler2D uWaves;
uniform float uHasWaves;
out vec3 vWorld;
out vec2 vUv;

void main() {
  vec2 uv = vec2(aPosition.x * uRiver.x / ${N.toFixed(2)}, aPosition.z) * 0.5 + 0.5;
  vec3 world = vec3(aPosition.x * uRiver.x, uRiver.z, aPosition.z * uRiver.y);

  world.y += texture(uWaves, uv).r * ${j0.toFixed(2)} * uHasWaves;
  vWorld = world;
  vUv = uv;
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,fo=`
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
${ut}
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
    vec2 slope = vec2(r - l, u - d) * ${j0.toFixed(2)} / (2.0 * vec2(${(2*N/64).toFixed(4)}, ${(2*C/96).toFixed(4)}));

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

  // The trail of foam that the boat, the oars, the landings and the fish leave, broken into bubbles that thin out as
  // it fades.
  float bubbles = noise(p * vec2(58.0, 42.0) + vec2(0.0, -t * 0.4)) * 0.6 + noise(p * 131.0) * 0.4;

  foam = max(foam, smoothstep(0.3, 0.75, trail * 1.3 + (bubbles - 0.5) * 0.9) * 0.78 * smoothstep(0.02, 0.12, trail));

  writeColor(mix(color, uFoam, foam * 0.6), 1.0);
}
`,mo=`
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
  vec2 uv = vec2(aPad.x / ${N.toFixed(2)}, aPad.y / ${C.toFixed(2)}) * 0.5 + 0.5;
  float h = texture(uWaves, uv).r * uHasWaves;
  vec2 slope = vec2(texture(uWaves, uv + vec2(uTexel.x, 0.0)).r - texture(uWaves, uv - vec2(uTexel.x, 0.0)).r,
    texture(uWaves, uv + vec2(0.0, uTexel.y)).r - texture(uWaves, uv - vec2(0.0, uTexel.y)).r)
    * ${j0.toFixed(2)} / (2.0 * vec2(${(2*N/64).toFixed(4)}, ${(2*C/96).toFixed(4)})) * uHasWaves;
  vec3 n = vec3(c * aNormal.x + s * aNormal.z, aNormal.y, -s * aNormal.x + c * aNormal.z);

  p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  p.y += dot(slope, p.xz);
  n = normalize(n - vec3(slope.x, 0.0, slope.y) * n.y);

  vec3 world = vec3(aPad.x, ${$.toFixed(2)} + h * ${j0.toFixed(2)} + 0.007, aPad.y) + p;

  vWorld = world;
  vNormal = n;
  vLocal = aPosition.xz;
  vPart = int(aTag.x + 0.5);
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,ho=`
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
`,vo=`
layout(location = 0) in vec3 aPosition;
out vec3 vWorld;

void main() {
  vec3 world = vec3(aPosition.x * ${(N+.07).toFixed(2)}, mix(${K.toFixed(2)}, ${$.toFixed(2)}, aPosition.z * 0.5 + 0.5),
    ${(C-.003).toFixed(3)});

  vWorld = world;
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,po=`
in vec3 vWorld;
uniform vec3 uDeep;
uniform vec3 uShallow;
uniform vec3 uSand;
uniform float uTime;
${ut}
void main() {
  float depth = clamp((${$.toFixed(2)} - vWorld.y) / ${($-K).toFixed(2)}, 0.0, 1.0);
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
  color += uShallow * (1.0 - smoothstep(0.0, 0.012, ${$.toFixed(2)} - vWorld.y)) * 1.2;

  Material m;

  m.albedo = color;
  m.roughness = 0.22;
  m.metalness = 0.0;
  m.emissive = color * 0.3;
  m.ao = 1.0;
  writeColor(shade(m, vWorld, vec3(0.0, 0.0, 1.0), normalize(uCamera.xyz - vWorld), 1.0), 1.0);
}
`,wo=`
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
`,go=`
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
`,ct=a=>a*a*(3-2*a);function Bt(){let a=[-1,0,0,1,0,0,-.8,.34,0,.8,.34,0,-.52,.68,0,.52,.68,0,0,1,0],s=a.map((n,d)=>d%3===2?1:0),t=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6];return{positions:new Float32Array(a),normals:new Float32Array(s),indices:new Uint16Array(t),extra:null}}function xo(a,s){let{gl:t}=a,n={f:m0(a,P0.mesh()),w:m0(a,C0.mesh()),g:m0(a,N0.mesh()),c:m0(a,at.mesh(),{twoSided:!0})},d=m0(a,I0.mesh()),S=m0(a,rt.mesh()),b=m0(a,St(ro),{twoSided:!0}),A=Et(Z,(U0-K)/2,C,.11,5),g=Tt(64),F=a.text.batch(32),h=a.text.batch(24),M={world:!1,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:.2},P=Object.fromEntries([...O,"ink"].map(o=>[o,new Float32Array(3)])),R={world:!0,right:new Float32Array([1,0,0]),up:new Float32Array([0,0,-1]),halo:new Float32Array(4),haloWidth:0},Q=new Float32Array([N+.07,C,$,0]),I=new Float32Array(G0*4),j=new Float32Array(32),Y=new Float32Array(st*2*8),q=new Float32Array(nt*2*8),_t=new Float32Array(kt.flat()),F0=new Float32Array(lt*4),k0=Lt(23),B={start:-10,x:0,z:0,heading:0,splashed:!0},J=Object.fromEntries(O.map(o=>[o,new Float32Array(3)])),ft={f:0,w:0,g:0,c:0},D0={f:-10,w:-10,g:-10,c:-10},M0={f:!1,w:!1,g:!1,c:!1,boat:!1},c={grass:new Float32Array(3),soil:new Float32Array(3),deep:new Float32Array(3),shallow:new Float32Array(3),foam:new Float32Array(3),base:new Float32Array(3),tip:new Float32Array(3),red:new Float32Array(3),reedBase:new Float32Array(3),reedTip:new Float32Array(3),sand:new Float32Array(3),pad:new Float32Array(3),petal:new Float32Array(3),heart:new Float32Array(3)},V0=s&&s.palette||{},o0=s&&s.state||0,E=null,W=null,H=null,B0=null,e0=U(o0,"f")?l0:-l0,d0=0,E0=0,$0=-10,p=0,L0=0,mt=2,X0=0,L=null,_=null,t0=!0;a.floor.height=K,a.floor.footprint=[0,0,V+Z,C],a.floor.contact=.35,a.floor.reach=.3,a.floor.pool=5,a.floor.shadowReach=.8,a.bounds.center=[0,-.1,0],a.bounds.radius=3.6,(function(){let e=11,r=()=>(e=e*16807%2147483647,(e-1)/2147483646),i=0;for(let l=-1;l<=1;l+=2){let u=0;for(;u<st;){let m=l*(N+.14+r()*(2*Z-.24)),w=-C+.08+r()*(2*C-.16);if(O.every(y=>Math.hypot(m-l*G[y][0],w-G[y][1])>.22)&&!(Math.abs(m-l*(V+.05))<.5&&w>C-.42)){let y=i*8;Y[y]=m,Y[y+1]=w,Y[y+2]=.045+r()*.07,Y[y+3]=r()*Math.PI,Y[y+4]=r(),Y[y+5]=r(),Y[y+6]=r()*2*Math.PI,Y[y+7]=.006+r()*.006,i+=1,u+=1}}}i=0;for(let l=-1;l<=1;l+=2){let u=0;for(;u<nt;){let m=l*(N+.03+r()**2*.2),w=-1.38+r()*2.76;if(w<-.02||w>1.16){let T=i*8;q[T]=m,q[T+1]=w,q[T+2]=.13+r()*.17,q[T+3]=r()*Math.PI,q[T+4]=r(),q[T+5]=r(),q[T+6]=(l<0?1:-1)*Math.PI/2+(r()-.5)*1.2,q[T+7]=.0035+r()*.003,i+=1,u+=1}}}for(let l=0;l<lt;l++)F0[l*4]=(r()-.5)*2*(V+Z-.3),F0[l*4+1]=(r()-.5)*2*(C-.25),F0[l*4+2]=.14+r()*.42,F0[l*4+3]=r()})(),O.forEach((o,e)=>{[-1,1].forEach((r,i)=>{let l=(e*2+i)*4;j[l]=r*G[o][0],j[l+1]=G[o][1],j[l+2]=o==="c"?.2:.24})});let p0=(o,e)=>V0[o]||e,v=o=>u0(o,[]),a0=(o,e,r)=>o.map((i,l)=>i+(e[l]-i)*r);function Y0(){let{colors:o,dark:e}=a,r=v(p0("bank",e?"#132a1c":"#eef7ee")),i=v(p0("c",e?"#4ade80":"#15803d")),l=v(o.blue),u=v(o.aqua),m=[1,1,1],w=v("#5f9f3c");for(let f=0;f<3;f++)c.grass[f]=e?r[f]+(i[f]-r[f])*.3:w[f]+(i[f]-w[f])*.15,c.deep[f]=l[f]*(e?.26:.6),c.shallow[f]=(l[f]+u[f])*(e?.2:.46),c.base[f]=c.grass[f]*(e?.5:.42),c.tip[f]=c.grass[f]*(e?1.1:1.15)+(e?.02:.05)*(f===2?0:1);u0(e?"#3b2d22":"#9c7a55",c.soil),u0(e?"#a8c8f0":"#ffffff",c.foam),e&&(c.foam[0]*=.55,c.foam[1]*=.55,c.foam[2]*=.55),u0(o.red,c.red),_0(e?o.surface:o.surface2,M.halo),M.halo[3]=.92,O.forEach(f=>_0(p0(f,"#888888"),P[f])),_0(e?o.text:o.ink,P.ink),c.ink=v(e?o.text:o.ink),c.item=Object.fromEntries(O.map(f=>[f,v(p0(f,"#888888"))])),c.warm=v(o.yellow);let T=a0(v(p0("w",e?"#cbd5e1":"#475569")),v("#8a8f98"),e?.55:.35),y=e?.85:1;n.w.material(0,{color:T,roughness:.8,sheen:.7}),n.w.material(1,{color:a0(T,m,.62),roughness:.8,sheen:.6}),n.w.material(2,{color:v("#17171b"),roughness:.25}),n.w.material(3,{color:v("#e3a21a"),roughness:.15,glow:e?.25:.05});let D=v(e?"#d6d0c2":"#f3efe6").map(f=>f*y);n.g.material(0,{color:D,roughness:.85,sheen:.55}),n.g.material(1,{color:a0(D,v("#9a8f7a"),.45),roughness:.9,sheen:.4}),n.g.material(2,{color:v("#2a2420"),roughness:.35}),n.g.material(3,{color:v("#dcb03a"),roughness:.15,glow:e?.2:.04}),n.g.material(4,{color:v("#b5a487"),roughness:.45}),n.g.material(5,{color:c.item.g,roughness:.5,sheen:.2}),n.g.material(6,{color:v("#e0b24a"),roughness:.28,metalness:1}),n.g.material(7,{color:v("#e3a19a"),roughness:.6}),n.c.material(0,{color:a0(v("#c9df98"),c.item.c,.1),roughness:.7,translucency:.15}),n.c.material(1,{color:a0(v("#78a95c"),c.item.c,.1),roughness:.8,translucency:.3}),n.c.material(2,{color:a0(v("#3d7434"),c.item.c,.1),roughness:.8,translucency:.3}),n.c.material(3,{color:v("#d6e6b4"),roughness:.7}),n.f.material(0,{color:v(e?"#d9a17c":"#eab18a"),roughness:.6,sheen:.15}),n.f.material(1,{color:c.item.f,roughness:.75,sheen:.3}),n.f.material(2,{color:v(e?"#4c6ca8":"#3b5a8e"),roughness:.8,sheen:.25}),n.f.material(3,{color:v("#4a3424"),roughness:.55}),n.f.material(4,{color:v("#e8c878"),roughness:.8,sheen:.3}),n.f.material(5,{color:v("#8e2f1e"),roughness:.6}),n.f.material(6,{color:v("#2b221d"),roughness:.5}),n.f.material(7,{color:v("#5a3a22"),roughness:.5});let z=a0(Array.from(c.grass),v("#557a2a"),.5);b.material(0,{color:v(e?"#85878c":"#b4b5b8"),roughness:.85}),b.material(1,{color:v(e?"#646a73":"#868b92"),roughness:.32}),b.material(2,{color:z,roughness:.6,translucency:.4}),b.material(3,{color:v(e?"#5b3a22":"#6e4426"),roughness:.9,sheen:.4}),b.material(4,{color:a0(Array.from(c.grass),v("#2f5a24"),.55).map(f=>f*.8),roughness:.75,sheen:.35,translucency:.5}),b.material(5,{color:a0(Array.from(c.grass),v("#6f9a35"),.5),roughness:.75,sheen:.35,translucency:.5}),b.material(6,{color:v(e?"#d9d6e6":"#ffffff"),roughness:.5,translucency:.5}),b.material(7,{color:v("#f2c230"),roughness:.45,glow:e?.08:0});for(let f=0;f<3;f++)c.reedBase[f]=z[f]*.5,c.reedTip[f]=z[f]*.7+v("#c9b46a")[f]*.3*(e?.6:1);u0(e?"#8a7350":"#d8c08c",c.sand),u0(e?"#f1dbe6":"#fff0f5",c.petal),u0("#f3c63c",c.heart);for(let f=0;f<3;f++)c.pad[f]=z[f]*.85,c.petal[f]*=e?.8:1;S.material(0,{color:v("#4b6a5c"),roughness:.3,metalness:.3}),S.material(1,{color:v("#e3e8e6"),roughness:.22,metalness:.6}),S.material(2,{color:v("#d27a40"),roughness:.5,translucency:.5}),S.material(3,{color:v("#101012"),roughness:.1}),d.material(0,{color:v(p0("boat",e?"#f59e0b":"#92400e")),roughness:.45}),d.material(1,{color:v(e?"#9a6a42":"#b98552"),roughness:.75}),d.material(2,{color:v("#c79a64"),roughness:.6});let c0=e?[.05,.08,.16]:[0,0,0];[...Object.values(n),d,S,b].forEach(f=>f.rim.set(c0)),n.c.rim.fill(0),Gt(),a.fog=e?.02:0,t0=!0}function zt(){let o=(e,r,[i,l,u,m,w,T])=>e.joint(r,i,l,u,m,w,T,0);o(n.w,1,C0.joints.head),o(n.w,2,C0.joints.tail),o(n.g,1,N0.joints.head),o(n.g,2,N0.joints.tail),o(n.c,1,at.joints.leaves),o(n.f,1,P0.joints.head),o(n.f,2,P0.joints.left),o(n.f,3,P0.joints.right),o(d,1,I0.joints.left),o(d,2,I0.joints.right),o(S,1,rt.joints.tail)}let q0=(o,e)=>e*G[o][0],K0=(o,e)=>e+(o==="f"?Kt:Zt);function ht(o,e,r,i,l,u,m,w,T){let y=ct(w);o[0]=e+(l-e)*y,o[1]=r+(u-r)*y+T*Math.sin(Math.PI*w),o[2]=i+(m-i)*y}function i0(o,e,r,i){for(let l=0;l<G0;l++)if(I[l*4+3]===0){I[l*4]=o/N*.5+.5,I[l*4+1]=e/C*.5+.5,I[l*4+2]=r,I[l*4+3]=i,X0=1;return}}function vt(){let o=a.still,e=o?0:.006*Math.sin(p*1.7)+.003*Math.sin(p*3.1+1),r=1;if(e0=(U(o0,"f")?1:-1)*l0,d0=0,E){r=Math.min(1,(p-E.start)/E.duration);let l=Math.min(1,Math.max(0,(r-v0)/(x0-v0)));e0=E.from*l0+(E.to-E.from)*l0*ct(l),d0=l>0&&l<1?1:0}E0=E?ct(Math.min(1,Math.max(0,Math.min((r-v0+.1)/.12,(x0+.1-r)/.12)))):0;let i=$+Yt+e;for(let l=0;l<O.length;l++){let u=O[l],m=J[u],w=U(o0,u)?1:-1,T=w<0?1:-1;if(E&&E.movers.includes(u)){let y=E.from*l0,D=E.to*l0,z=i+qt;r<v0?ht(m,q0(u,E.from),0,G[u][1],K0(u,y),z,X,r/v0,.26):r<x0?(m[0]=K0(u,e0),m[1]=z,m[2]=X):ht(m,K0(u,D),z,X,q0(u,E.to),0,G[u][1],(r-x0)/(1-x0),.26),r>=v0&&r<x0&&(T=E.to>0?Math.PI/2:-Math.PI/2)}else m[0]=q0(u,w),m[1]=0,m[2]=G[u][1];if(W&&W.items.includes(u)){let y=(p-W.start)/b0,D=W.items[W.items[0]===u?1:0],z=J[D][0]-m[0],c0=J[D][2]-m[2],f=Math.hypot(z,c0)||1,w0=y<1?Math.sin(Math.PI*Math.min(1,y*1.8)):0,bt=u===W.items[0]?.16*w0:-.06*w0;m[0]+=z/f*bt,m[2]+=c0/f*bt,T=Math.atan2(z,c0)}if(H){let y=Math.min(1,Math.max(0,((p-H.start)/y0-l*.1)/.38));m[1]+=.2*Math.sin(Math.PI*y)}ft[u]=T}E&&!o&&(!E.inside&&r>=v0&&(E.inside=!0,$0=p,E.movers.forEach(l=>{D0[l]=p}),i0(E.from*l0,X,3.2,-.012)),!E.out&&r>=1&&(E.out=!0,$0=p,E.movers.forEach(l=>{D0[l]=p}),i0(E.to*l0,X,3,-.008))),E&&r>=1&&(E=null,o0===tt&&!o&&(H={start:p})),Ut(i),Ct(),Ot()}function Ct(){let o=(p-B.start)/eo;if(o>=0&&o<1){let e=.34*o;S.show(!0),S.place(B.x+Math.sin(B.heading)*e,$-.035+1.08*o*(1-o),B.z+Math.cos(B.heading)*e,B.heading),S.tilt(-1.05+2.1*o,0),S.scale(1.3,1.3,1.3),S.angle(1,.45*Math.sin(p*28));return}S.show(!1),B.splashed||(B.splashed=!0,i0(B.x+Math.sin(B.heading)*.34,B.z+Math.cos(B.heading)*.34,2.2,-.016))}function Nt(){B.start=p,B.x=(k0()-.5)*1,B.z=-1.05+k0()*.9,B.heading=k0()*2*Math.PI,B.splashed=!1,i0(B.x,B.z,1.5,-.01),mt=p+4.5+4*k0()}function It(o){if(!W||!W.items.includes(o))return 0;let e=(p-W.start)/b0;return e<1?(1-e)*(.5+.5*Math.cos(e*20))*.7:0}function Ut(o){let e=p,r=H?Math.min(1,(p-H.start)/.3)*(1-Math.max(0,(p-H.start-y0+.4)/.4)):0;for(let T=0;T<O.length;T++){let y=O[T],D=J[y],z=n[y],c0=p-D0[y],f=c0<Rt?Math.sin(Math.PI*c0/Rt)*.16:0,w0=R0[y];z.place(D[0],D[1],D[2],ft[y]),z.scale(w0*(1+f*.5),w0*(1-f),w0*(1+f*.5)),z.glow(B0===y?a.dark?.22:.1:0),z.flash(It(y),c.red[0],c.red[1],c.red[2])}n.w.angle(2,Math.sin(e*(r?16:5.5))*(r?.55:.32)),n.w.angle(1,.06*Math.sin(e*.7)-(W&&W.items[0]==="w"?.25:0)),n.g.angle(1,.12*Math.max(0,Math.sin(e*2.4))+.04*Math.sin(e*.5)+(W&&W.items[0]==="g"?.35:0)),n.g.angle(2,Math.sin(e*7)*.25),n.c.angle(1,.03*Math.sin(e*2.2)+(W&&W.items.includes("c")?.12*Math.sin(e*40):0)),n.f.angle(1,.25*Math.sin(e*.45));let i=Math.sin(e*7.5),l=d0?-.9+.45*i:r?-2.6*r:.07*Math.sin(e*1.3);n.f.angle(2,l),n.f.angle(3,d0?l:r?-2.6*r:-.07*Math.sin(e*1.3));let u=p-$0,m=u<1.4?.09*Math.exp(-3.2*u)*Math.sin(u*11):0,w=a.still?0:1;d.place(e0,o,X,0),d.scale(O0,O0,O0),d.tilt(w*(.02*Math.sin(e*1.3)+m),w*(.008*Math.sin(e*.9+1)+.012*i*d0)),d.angle(1,-1.2*(1-E0)+.55*i*E0),d.angle(2,1.2*(1-E0)-.55*i*E0),d.glow(B0==="boat"?a.dark?.2:.1:0)}function Ot(){if(W&&p-W.start<b0){let o=1-(p-W.start)/b0,[e,r]=W.items;a.light(0,(J[e][0]+J[r][0])/2,.7,(J[e][2]+J[r][2])/2,2.2,c.red[0]*3*o,c.red[1]*3*o,c.red[2]*3*o),a.lightCount=1}else if(H&&p-H.start<y0){let o=Math.sin(Math.PI*((p-H.start)/y0));a.light(0,V,1,0,3.2,c.warm[0]*2.5*o,c.warm[1]*2.5*o,c.warm[2]*2.5*o),a.lightCount=1}else a.lightCount=0}function Ht(){let o=a.ratio,e=a.width>=520;F.clear();for(let r=0;r<O.length;r++){let i=O[r],l=J[i],u=l[1]+H0[i]+.05;F.text(i,l[0],u,l[2],17*o,P[i],.5,e?.95:.2,1),e&&F.text(to[i],l[0],u,l[2],11*o,P.ink,.5,.15,.9)}}function Gt(){let o=a.dark?.65:.5;h.clear(),h.text("left bank",-V-.05,.004,C-.24,.16,c.ink,.5,-.36,o),h.text("right bank",V+.05,.004,C-.24,.16,c.ink,.5,-.36,o)}function dt(o,e,r,i,l,u){let m=o[0]-r,w=o[1]-i,T=o[2]-l,y=m*e[0]+w*e[1]+T*e[2],D=y*y-(m*m+w*w+T*T-u*u),z=D>=0?-y-Math.sqrt(D):-1;return z>0?z:1/0}function pt(o,e){let r=dt(o,e,e0,$,X,.42),i=r<1/0?"boat":null;for(let l=0;l<O.length;l++){let u=O[l],m=J[u],w=dt(o,e,m[0],m[1]+H0[u]/2,m[2],u==="c"?.24:.34);w<r&&(r=w,i=u)}return i}function wt(){O.forEach(o=>{M0[o]=!1}),ot(o0).forEach(o=>{M0[o.cargo||"f"]=!0}),M0.boat=M0.f}let gt=o=>!!o&&!E&&M0[o];function jt(o,e){if(o===o0)return;let r=o0,i=O.filter(m=>U(r,m)!==U(o,m)),l=U(r,"f")?1:-1,u=i.includes("f")&&i.length<=2&&i.every(m=>U(r,m)===U(r,"f"));E=null,H=null,o0=o,wt(),u&&!a.still?E={start:p,duration:e?Jt:Qt,from:l,to:-l,movers:i,inside:!1,out:!1}:o===tt&&!a.still&&(H={start:p}),t0=!0}function Dt(o){let e=ot(o0).find(l=>l.cargo===o);if(!e||!e.problem||a.still)return;let r=U(e.next,"g"),i=U(e.next,"w")===r&&U(e.next,"f")!==r?["w","g"]:["g","c"];W={start:p,items:i},t0=!0}function Vt(){if(!a.caps.floatTargets)return null;let o=()=>Z0(t,{width:S0,height:W0,internalFormat:t.RGBA16F,format:t.RGBA,type:t.HALF_FLOAT}),e=[o(),o()],r=e.map(i=>Mt(t,i));return r.some(i=>!i)?(t.bindFramebuffer(t.FRAMEBUFFER,null),null):(r.forEach(i=>{t.bindFramebuffer(t.FRAMEBUFFER,i),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT)}),t.bindFramebuffer(t.FRAMEBUFFER,null),{textures:e,framebuffers:r,current:0,program:yt(t,Pt,co,{uState:3}),ready:!1,vao:t.createVertexArray()})}function xt(o){_.ready||(Ft(t,_.program),_.ready=!0);let e=_.program.uniforms;t.useProgram(_.program.program),t.viewport(0,0,S0,W0),t.disable(t.DEPTH_TEST),t.disable(t.CULL_FACE),t.disable(t.BLEND),t.bindVertexArray(_.vao),t.uniform2f(e.uTexel,1/S0,1/W0),t.uniform1f(e.uFlow,9e-4);for(let r=0;r<o;r++)t.uniform4fv(e.uSource,I),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,_.textures[_.current]),t.bindFramebuffer(t.FRAMEBUFFER,_.framebuffers[1-_.current]),t.drawArrays(t.TRIANGLES,0,3),_.current=1-_.current,I.fill(0);t.bindFramebuffer(t.FRAMEBUFFER,null),t.enable(t.DEPTH_TEST),t.enable(t.CULL_FACE)}function $t(){if(d0&&E){let o=Math.sign(E.to-E.from);i0(e0+o*.24,X,3.4,-.0065),i0(e0-o*.5,X,2.4,.0025),Math.sin(p*7.5)>.96&&(i0(e0,X+.42,1.6,-.006),i0(e0,X-.42,1.6,-.006))}}return Y0(),zt(),wt(),vt(),{gpu(){let o=a.program({vertex:so,fragment:no,shadow:!0}),e=a.program({vertex:uo,fragment:fo,samplers:{uWaves:4}}),r=a.program({vertex:lo,fragment:io}),i=T0(t,t.ARRAY_BUFFER,Y),l=T0(t,t.ARRAY_BUFFER,q),u=T0(t,t.ARRAY_BUFFER,_t),m=w=>({buffer:w,stride:32,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16}]});L={bank:{mesh:f0(t,A),program:o},water:{mesh:f0(t,g),program:e},grass:{mesh:f0(t,Bt(),m(i)),program:r},reeds:f0(t,Bt(),m(l)),lily:{mesh:f0(t,Wt(),{buffer:u,stride:20,attributes:[{location:3,size:4,offset:0},{location:4,size:1,offset:16}]}),program:a.program({vertex:mo,fragment:ho,samplers:{uWaves:4}})},side:{mesh:f0(t,Q0()),program:a.program({vertex:vo,fragment:po})},flies:{mesh:f0(t,Q0(),{buffer:T0(t,t.ARRAY_BUFFER,F0),stride:16,attributes:[{location:3,size:4,offset:0}]}),program:a.program({vertex:wo,fragment:go})},flat:Z0(t,{width:1,height:1,internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE,data:new Uint8Array(4)})},_=Vt(),[...Object.values(n),d,S,b].forEach(w=>w.gpu()),t0=!0},theme:Y0,message(o){switch(o.type){case"state":jt(o.state,o.quick);break;case"refuse":Dt(o.cargo);break;case"palette":V0=o.palette||V0,Y0();break;default:}},hover(o,e){let r=pt(o,e),i=gt(r)?r:null;i!==B0&&(B0=i,t0=!0)},tap(o,e){let r=pt(o,e);gt(r)&&a.send({type:"take",cargo:r==="f"||r==="boat"?null:r})},motion(){a.still&&(E=null,H=null,W=null,B.start=-10,B.splashed=!0),t0=!0},update(o){let e=!!(E||W&&p-W.start<b0||H&&p-H.start<y0);if(a.still||(p+=o),W&&p-W.start>=b0&&(W=null),H&&p-H.start>=y0&&(H=null),!a.still&&p>mt&&Nt(),vt(),Q[3]=p,_&&L&&!a.still){L0=Math.min(3,L0+o/oo);let i=0;for(;L0>=1;)L0-=1,i+=1;i&&($t(),xt(i))}else _&&L&&X0&&xt(1);X0=0,(e||t0)&&a.shadowsMoved();let r=t0;return t0=!1,!a.still||e||r},draw(o){if(!L)return;let e=o==="shadow"?L.bank.program.shadow:L.bank.program.color;if(t.useProgram(e.program),o!=="shadow"&&(t.uniform3fv(e.uniforms.uGrass,c.grass),t.uniform3fv(e.uniforms.uSoil,c.soil),t.uniform4fv(e.uniforms.uPatches,j)),t.uniform3f(e.uniforms.uOffset,-V,(U0+K)/2,0),r0(t,L.bank.mesh),t.uniform3f(e.uniforms.uOffset,V,(U0+K)/2,0),r0(t,L.bank.mesh),n.f.draw(o),n.w.draw(o),n.g.draw(o),n.c.draw(o),d.draw(o),S.draw(o),b.draw(o),o==="shadow")return;let r=L.grass.program.color;t.useProgram(r.program),t.uniform1f(r.uniforms.uTime,a.still?0:p),t.uniform1f(r.uniforms.uTop,U0),t.uniform1f(r.uniforms.uWind,a.still?0:.4),t.uniform3fv(r.uniforms.uBase,c.base),t.uniform3fv(r.uniforms.uTip,c.tip),t.disable(t.CULL_FACE),r0(t,L.grass.mesh,st*2),t.uniform3fv(r.uniforms.uBase,c.reedBase),t.uniform3fv(r.uniforms.uTip,c.reedTip),t.uniform1f(r.uniforms.uWind,a.still?0:.25),r0(t,L.reeds,nt*2),t.enable(t.CULL_FACE);let i=L.water.program.color;t.useProgram(i.program),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,_?_.textures[_.current]:L.flat),t.uniform1f(i.uniforms.uHasWaves,_?1:0),t.uniform2f(i.uniforms.uTexel,1/S0,1/W0),t.uniform4fv(i.uniforms.uRiver,Q),t.uniform3fv(i.uniforms.uDeep,c.deep),t.uniform3fv(i.uniforms.uShallow,c.shallow),t.uniform3fv(i.uniforms.uFoam,c.foam),t.uniform1f(i.uniforms.uBank,N),r0(t,L.water.mesh);let l=L.lily.program.color;t.useProgram(l.program),t.uniform1f(l.uniforms.uHasWaves,_?1:0),t.uniform2f(l.uniforms.uTexel,1/S0,1/W0),t.uniform1f(l.uniforms.uTime,a.still?0:p),t.uniform3fv(l.uniforms.uPad,c.pad),t.uniform3fv(l.uniforms.uPetal,c.petal),t.uniform3fv(l.uniforms.uHeart,c.heart),t.disable(t.CULL_FACE),r0(t,L.lily.mesh,kt.length);let u=L.side.program.color;t.useProgram(u.program),t.uniform3fv(u.uniforms.uDeep,c.deep),t.uniform3fv(u.uniforms.uShallow,c.shallow),t.uniform3fv(u.uniforms.uSand,c.sand),t.uniform1f(u.uniforms.uTime,a.still?0:p),r0(t,L.side.mesh),t.enable(t.CULL_FACE);let m=L.flies.program.color,w=a.dark;t.useProgram(m.program),t.uniform1f(m.uniforms.uTime,a.still?0:p),t.uniform1f(m.uniforms.uSize,w?.04:.018),t.uniform1f(m.uniforms.uBlink,w&&!a.still?1:0),t.uniform4f(m.uniforms.uColor,w?2.2:1,w?2.6:.98,w?.7:.9,w?0:.75),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.depthMask(!1),t.disable(t.CULL_FACE),r0(t,L.flies.mesh,lt),t.enable(t.CULL_FACE),t.depthMask(!0),t.disable(t.BLEND);let T=a.camera.azimuth;R.right[0]=Math.cos(T),R.right[2]=-Math.sin(T),R.up[0]=-Math.sin(T),R.up[2]=-Math.cos(T),h.draw(R)},overlay(o,e){Ht(),M.screenWidth=o,M.screenHeight=e,F.draw(M)},resize(){t0=!0}}}export{ko as camera,xo as default};
