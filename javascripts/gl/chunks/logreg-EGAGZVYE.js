import{a as wt,b as xt}from"./chunk-LCQR3I3W.js";import{a as Wt}from"./chunk-MQ6QIYLF.js";import{a as kt}from"./chunk-LXYMF7LE.js";import{b as Rt}from"./chunk-6U4RK2AS.js";import{a as Z}from"./chunk-OMBG3Y43.js";import{D as Tt,i as G,j as Y,m as Lt,q as Et,r as Pt,s as _t,t as mt,u as pt,y as lt,z as vt}from"./chunk-ORAVNI2I.js";var K=[-1,1],J=[-.6,.6],ct=5e3,C=512,Xt=120,Q=o=>1/(1+Math.exp(-o));function St(o){let f=Wt(o),t=[],s=[[-.32,-.18],[.3,.22]];for(let n=0;n<2;n++)for(let u=0;u<36;u++)t.push({x:Math.max(-.97,Math.min(.97,s[n][0]+.3*f.normal())),y:Math.max(-.57,Math.min(.57,s[n][1]+.22*f.normal())),label:n});return t}function yt(o,f,t=null){let s=0;t&&(t[0]=0,t[1]=0,t[2]=0);for(let u=0;u<o.length;u++){let{x:p,y:b,label:F}=o[u],T=f[0]*p+f[1]*b+f[2];if(s+=Math.log1p(Math.exp(F?-T:T)),t){let v=Q(T)-F;t[0]+=v*p,t[1]+=v*b,t[2]+=v}}let n=o.length||1;return t&&(t[0]/=n,t[1]/=n,t[2]/=n),s/n}function It(o,f,t,s){s.correct=0,s.positives=0;for(let n=0;n<o.length;n++){let u=o[n],p=Q(f[0]*u.x+f[1]*u.y+f[2])>=t?1:0;s.positives+=p,s.correct+=p===u.label?1:0}return s}function Nt(o=3){let f=new Float64Array(3),t={seed:o,points:St(o),w:new Float64Array(3),rate:1,iterations:0,history:{xs:[],ys:[]},owed:0,step:u,advance:p,resetWeights:b,newData:F,add:T,snapshot:s,resume:n,loss:()=>yt(t.points,t.w)};function s(){return{seed:t.seed,points:t.points,w:t.w,iterations:t.iterations,history:t.history}}function n(v){return!v||v.seed!==t.seed?!1:(Object.assign(t,v,{owed:0}),!0)}function u(){let v=yt(t.points,t.w,f);t.iterations===0&&(t.history.xs.push(0),t.history.ys.push(v));for(let R=0;R<3;R++)t.w[R]-=t.rate*f[R];t.iterations+=1,t.history.xs.push(t.iterations),t.history.ys.push(yt(t.points,t.w))}function p(v){for(t.owed=Math.min(8,t.owed+v/1e3*Xt);t.owed>=1&&t.iterations<ct;)t.owed-=1,u();return t.iterations<ct}function b(){t.w.fill(0),t.iterations=0,t.owed=0,t.history.xs.length=0,t.history.ys.length=0}function F(v){t.seed=v,t.points=St(v),b()}function T(v,R,P){return t.points.length>=C?!1:(t.points.push({x:v,y:R,label:P}),!0)}return t}var M=1.3,x=K[1]*M,y=J[1]*M,w=.95,A=.02,tt=.032,L=.08,O=-x-.12,$=-y-.12,zt=.05,jt=18,Ut=16,Bt=20,Yt=.008,E=o=>Number.isInteger(o)?o.toFixed(1):String(o);function he(o){let f=Math.min(.7,165/(.92*Math.max(o,1)));return{target:[0,.4,0],points:[[-x-L,-.06,-y-L],[x+L,-.06,-y-L],[-x-L,-.06,y+L],[x+L,-.06,y+L],[-x,A+w,-y],[x,A+w,-y],[-x,A+w,y],[x,A+w,y],[O,A+w+.2,$],[x+.1+f,A+w/2,y+.1]],margin:.92,azimuth:-.55,elevation:.56,minElevation:.04,sway:.16,period:30}}var Gt=`
uniform vec3 uW;

// The model's probability of class 1 at a point of the plane of the features, and its gradient there.
float model(vec2 x, out vec2 gradient) {
  float p = 1.0 / (1.0 + exp(-(dot(uW.xy, x) + uW.z)));

  gradient = p * (1.0 - p) * uW.xy;
  return p;
}
`,Zt=`${Gt}
layout(location = 0) in vec3 aPosition;
out vec2 vInput;
out vec3 vWorld;

void main() {
  vec2 x = vec2(aPosition.x * ${E(K[1])}, -aPosition.z * ${E(J[1])});
  vec2 gradient;
  float p = model(x, gradient);
  vec3 world = vec3(x.x * ${E(M)}, ${E(A)} + p * ${E(w)}, -x.y * ${E(M)});

  vInput = x;
  vWorld = world;
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(world, 1.0);
#else
  gl_Position = uViewProj * vec4(world, 1.0);
#endif
}
`,qt=`${Gt}
in vec2 vInput;
in vec3 vWorld;
uniform vec3 uNeutral;
uniform vec3 uZero;
uniform vec3 uOne;
uniform vec3 uUnder;
uniform vec3 uLine;
uniform float uThreshold;
uniform float uGlow;
uniform float uLines;

// A line about width pixels wide where f crosses 0, for a function interpolated across each triangle (its rate of
// change on the screen is exact there).
float flatLine(float f, float width) {
  float rate = max(length(vec2(dFdx(f), dFdy(f))), 1e-6);
  return 1.0 - smoothstep(width * 0.5 - 0.5, width * 0.5 + 0.5, abs(f) / rate);
}

void main() {
  vec2 gradient;
  float p = model(vInput, gradient);
  // The normal of the surface y = LIFT + H p(x / S, -z / S), from the exact gradient.
  vec3 n = normalize(vec3(-${E(w/M)} * gradient.x, 1.0, ${E(w/M)} * gradient.y));
  vec3 v = normalize(uCamera.xyz - vWorld);
  bool under = !gl_FrontFacing;

  if (under) {
    n = -n;
  }

  float t = abs(2.0 * p - 1.0);
  vec3 tint = toLinear(mix(uNeutral, p < 0.5 ? uZero : uOne, t * 0.85));

  // The height of the surface as it is drawn, as a value of p: the contours and the decision line are where this
  // crosses their heights, so they lie on the drawn surface even where its triangles cut corners of the true one.
  float drawn = (vWorld.y - ${E(A)}) / ${E(w)};

  // Contour lines every 0.1 of p, faint, and fading out where they would crowd (closer than 7 pixels). On a flat
  // surface (all weights zero) there are no lines: every point would be on one.
  float spacing = 0.1 / max(length(vec2(dFdx(drawn), dFdy(drawn))), 1e-6);
  float contour = flatLine((fract(drawn * 10.0 + 0.5) - 0.5) * 0.1, 1.0) * 0.2 * smoothstep(7.0, 14.0, spacing) * uLines;
  Material m;

  m.albedo = under ? uUnder : tint * (1.0 - contour);
  // Specular antialiasing: where the normal turns a lot within a pixel (the knee of a steep ramp), the highlight is
  // widened, so that it does not sparkle.
  vec3 dx = dFdx(n);
  vec3 dy = dFdy(n);
  float spread = min(0.5 * (dot(dx, dx) + dot(dy, dy)), 0.3);
  m.roughness = sqrt((under ? 0.49 : 0.16) + spread);
  m.metalness = 0.0;
  m.ao = 1.0;

  // The decision line: where the surface crosses the glass at height t.
  float boundary = flatLine(drawn - uThreshold, 2.6) * uLines;

  m.albedo = mix(m.albedo, uLine, boundary);
  m.emissive = uLine * boundary * uGlow;

  writeColor(shade(m, vWorld, n, v, shadowAt(vWorld, n)), 1.0);
}
`,Kt=`
layout(location = 0) in vec3 aPosition;
uniform float uHeight;
out vec3 vWorld;

void main() {
  vWorld = vec3(aPosition.x * ${E(x)}, uHeight, aPosition.z * ${E(y)});
  gl_Position = uViewProj * vec4(vWorld, 1.0);
}
`,Jt=`
in vec3 vWorld;
uniform vec4 uTint;
uniform vec3 uGrid;

void main() {
  vec3 v = normalize(uCamera.xyz - vWorld);
  vec3 n = vec3(0.0, v.y < 0.0 ? -1.0 : 1.0, 0.0);
  float fresnel = pow(1.0 - abs(v.y), 5.0);
  Material m;

  m.albedo = uTint.rgb;
  m.roughness = 0.18;
  m.metalness = 0.0;
  m.emissive = vec3(0.0);
  m.ao = 1.0;

  vec3 color = shade(m, vWorld, n, v, 1.0);
  vec2 cell = vWorld.xz / ${E(.2*M)};
  vec2 g = abs(fract(cell + 0.5) - 0.5) / max(fwidth(cell), vec2(1e-4));
  float grid = 1.0 - min(min(g.x, g.y), 1.0);

  writeColor(mix(color, uGrid, grid * 0.6), clamp(uTint.a + 0.35 * fresnel + grid * 0.12, 0.0, 0.9));
}
`,Qt=`
layout(location = 3) in vec4 aRing;
uniform float uPixel;
out vec2 vLocal;
out float vAlpha;
flat out float vRadius;

void main() {
  vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2.0 - 1.0;
  vec4 centre = uViewProj * vec4(aRing.xyz, 1.0);
  vec4 clip = uViewProj * vec4(aRing.xyz + normalize(uCamera.xyz - aRing.xyz) * ${E(tt*1.8)}, 1.0);
  float point = ${E(tt)} * uProj[1][1] / centre.w * uViewport.y * 0.5;
  float radius = point * 1.45 + 2.5 * uPixel;
  float extent = radius + 2.0 * uPixel;

  vLocal = corner * extent;
  vRadius = radius;
  vAlpha = aRing.w;
  clip.xy = centre.xy / centre.w * clip.w + corner * extent * 2.0 * uViewport.zw * clip.w;
  gl_Position = clip;
}
`,te=`
in vec2 vLocal;
in float vAlpha;
flat in float vRadius;
uniform vec3 uColor;
uniform float uWidth;

void main() {
  float d = abs(length(vLocal) - vRadius);
  float a = (1.0 - smoothstep(uWidth * 0.5 - 0.5, uWidth * 0.5 + 0.5, d)) * vAlpha;

  if (a < 0.004) {
    discard;
  }

  writeColor(uColor, a);
}
`;function ee(o,f){let t=new Float32Array((o+1)*(f+1)*3),s=new Float32Array(t.length),n=new Uint16Array(o*f*6),u=0;for(let p=0;p<=f;p++)for(let b=0;b<=o;b++)t[u]=2*b/o-1,t[u+2]=2*p/f-1,s[u+1]=1,u+=3;u=0;for(let p=0;p<f;p++)for(let b=0;b<o;b++){let F=p*(o+1)+b;n[u]=F,n[u+1]=F+o+1,n[u+2]=F+1,n[u+3]=F+1,n[u+4]=F+o+1,n[u+5]=F+o+2,u+=6}return{positions:t,normals:s,indices:n,extra:null}}function oe(o,f){let{gl:t}=o,s=Nt(f.seed),n=new Float64Array(4),u=new Float64Array(4),p=new Float32Array(C),b=new Float32Array(C),F=new Float32Array(C),T=new Float32Array(C),v=new Float32Array(C*4),R={x:0,y:0},P={on:!1,x:0,y:0},ut={correct:0,positives:0},l={neutral:new Float32Array(3),zero:new Float32Array(3),one:new Float32Array(3),under:new Float32Array(3),line:new Float32Array(3),classes:[new Float32Array(3),new Float32Array(3)],plate:new Float32Array(3),muted:new Float32Array(3),label:new Float32Array(3),ink:new Float32Array(3),glass:new Float32Array(4),grid:new Float32Array(3),ring:new Float32Array(3)},et=Z(o,vt(1,24,14),C),ot=Z(o,lt(1,1,1,.22,2),C),rt=Z(o,lt(1,1,1,.02,3),1),nt=[Z(o,vt(1,24,14),1),Z(o,lt(1,1,1,.22,2),1)],S=kt(o,12),W=o.text.batch(64),q={world:!1,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:.16},at=f.threshold,V=f.label,I=!1,st=0,D=!0,X=!0,ft=!0,it=0,dt=zt,N=null;s.rate=f.rate,s.resume(f.state),Mt(f.running),p.fill(1),n.set(s.w),n[3]=at,o.floor.height=-.06,o.floor.footprint=[0,0,x+L,y+L],o.floor.contact=.45,o.floor.reach=.3,o.floor.pool=3,o.floor.shadowReach=1.6,o.bounds.center=[0,.45,0],o.bounds.radius=1.95;function gt(e,r){return A+w*Q((n[0]*e-n[1]*r)/M+n[2])}function At(e,r,a){let i=0,c=100;for(let d=0;d<=2;d+=2){let m=d===0?x:y;if(Math.abs(r[d])<1e-9){if(Math.abs(e[d])>m)return!1}else{let k=(-m-e[d])/r[d],H=(m-e[d])/r[d];i=Math.max(i,Math.min(k,H)),c=Math.min(c,Math.max(k,H))}}if(i>c)return!1;let h=d=>e[1]+d*r[1]-gt(e[0]+d*r[0],e[2]+d*r[2]),g=i,_=h(g);for(let d=1;d<=64;d++){let m=i+(c-i)*d/64,k=h(m);if(_>0!=k>0){let H=g,j=m;for(let B=0;B<24;B++){let z=(H+j)/2;h(z)>0==_>0?H=z:j=z}let U=(H+j)/2;return a.x=Math.max(K[0],Math.min(K[1],(e[0]+U*r[0])/M)),a.y=Math.max(J[0],Math.min(J[1],-(e[2]+U*r[2])/M)),!0}g=m,_=k}return!1}function Ct(e){let r=o.still,{points:a}=s,[i,c]=l.classes,h=0,g=0,_=0,d=!1;for(let m=0;m<a.length;m++){let k=a[m],H=Q(n[0]*k.x+n[1]*k.y+n[2]),j=k.x*M,U=A+w*H,B=-k.y*M;r?(F[m]=0,xt(p,b,m,1)):F[m]>0?(F[m]=Math.max(0,F[m]-e),d=!0):wt(p,b,m,1,Bt,e)&&(d=!0);let z=tt*Math.max(0,p[m]);k.label?(ot.set(g,j,U,B,.5,z*.9,z*.9,z*.9,0,c[0],c[1],c[2],.32),g+=1):(et.set(h,j,U,B,0,z,z,z,0,i[0],i[1],i[2],.28),h+=1);let ht=(H>=n[3]?1:0)!==k.label?1:0;T[m]=r?ht:Lt(T[m],ht,14,e),d=d||Math.abs(T[m]-ht)>.001,T[m]>.01&&p[m]>.6&&(v[4*_]=j,v[4*_+1]=U,v[4*_+2]=B,v[4*_+3]=T[m],_+=1)}return et.count=h,ot.count=g,st=_,d}function Ot(){let e=nt[V],r=l.classes[V];if(nt[1-V].count=0,e.count=P.on?1:0,P.on){let a=V?tt*.9:tt;e.set(0,P.x*M,gt(P.x*M,-P.y*M),-P.y*M,V?.5:0,a,a,a,0,r[0],r[1],r[2],.3)}}function $t(){let[e,r,a]=l.muted,i=A+w*n[3],c=x+.004,h=y+.004,g=0;S.set(g++,-c,i,-h,c,i,-h,1.2,e,r,a,.55),S.set(g++,c,i,-h,c,i,h,1.2,e,r,a,.55),S.set(g++,c,i,h,-c,i,h,1.2,e,r,a,.55),S.set(g++,-c,i,h,-c,i,-h,1.2,e,r,a,.55),S.set(g++,O,0,$,O,A+w,$,1.5,e,r,a,.8);for(let _=0;_<=2;_++){let d=A+w*_/2;S.set(g++,O-.05,d,$,O+.05,d,$,1.5,e,r,a,.8)}S.set(g++,O,i,$,-x-.004,i,-y-.004,1.2,l.ink[0],l.ink[1],l.ink[2],.55),S.count=g}function bt(){let e=o.colors,r=o.dark;Y(e.neutral,l.neutral),Y(e.blue,l.zero),Y(e.orange,l.one),G(e.surface3,l.under),G(r?"#f8fafc":e.ink,l.line),G(e.blue,l.classes[0]),G(e.orange,l.classes[1]),G(e.surface3,l.plate),G(e.muted,l.muted),G(e.ink,l.ink),G(e.faint,l.grid),G(r?"#9fb7d9":"#ffffff",l.glass),l.glass[3]=r?.1:.18,Rt(r?"#e2e8f0":e.ink,o.studio.exposure).forEach((a,i)=>{l.ring[i]=a}),Y(e.muted,l.label),Y(e.surface2,q.halo),q.halo[3]=.9,rt.set(0,0,-.03,0,0,x+L,.03,y+L,0,l.plate[0],l.plate[1],l.plate[2],.62),rt.count=1,D=!0}function Dt(){let{history:e}=s;It(s.points,s.w,at,ut),o.send({type:"state",iterations:s.iterations,loss:s.loss(),w:[s.w[0],s.w[1],s.w[2]],correct:ut.correct,positives:ut.positives,count:s.points.length,xs:e.xs.slice(it),ys:e.ys.slice(it),cleared:ft}),it=e.xs.length,ft=!1,X=!1,dt=0}function Ht(e){let r=11*o.ratio,a=l.label,i=A+w*n[3];W.clear(),W.text("p",O,A+w+.2,$,r*1.1,a,.5,-.36,1),W.text("1",O-.09,A+w,$,r,a,1,-.36,1),W.text("0.5",O-.09,A+w/2,$,r,a,1,-.36,1),W.text("0",O-.09,A,$,r,a,1,-.36,1),W.text("t = ",x+.1,i,y+.1,r,a,1,-.36,1),W.number(n[3],2,x+.1,i,y+.1,r,a,0,-.36,1),W.text("x",0,-.06,y+L+.16,r*1.1,a,1,-.36,1),W.text("1",0,-.06,y+L+.16,r*.8,a,0,-.75,1),W.text("x",-x-L-.2,-.06,0,r*1.1,a,1,-.36,1),W.text("2",-x-L-.2,-.06,0,r*.8,a,0,-.75,1),q.screenWidth=e}function Vt(){for(let e=0;e<s.points.length;e++)p[e]=o.still?1:0,b[e]=0,F[e]=o.still?0:e*Yt,T[e]=0}function Ft(){I=!1,ft=!0,it=0}function Mt(e){I=e&&s.iterations<ct,s.owed=0,e&&!I&&o.send({type:"running",running:!1})}return bt(),{drawsFloor:!0,state:s.snapshot,gpu(){let e=Et(t,t.ARRAY_BUFFER,v.byteLength,t.DYNAMIC_DRAW);N={sheet:mt(t,ee(200,120)),sheetProgram:o.program({vertex:Zt,fragment:qt,shadow:!0}),glass:mt(t,Tt()),glassProgram:o.program({vertex:Kt,fragment:Jt}),ringBuffer:e,rings:_t(t,[{buffer:e,location:3,size:4,stride:16,divisor:1}]),ringProgram:o.program({vertex:Qt,fragment:te})},[et,ot,rt,...nt].forEach(r=>r.gpu()),S.gpu(),D=!0},theme:bt,motion(){D=!0},message(e){switch(e.type){case"run":Mt(e.running);break;case"step":I=!1,s.step();break;case"reset":s.resetWeights(),Ft();break;case"data":s.newData(e.seed),Ft(),Vt();break;case"rate":s.rate=e.rate;break;case"threshold":at=e.value;break;case"label":V=e.value;break;default:}X=!0,D=!0},hover(e,r){let a=!!e&&s.points.length<C&&At(e,r,R);(a!==P.on||a&&(R.x!==P.x||R.y!==P.y))&&(P.on=a,P.x=R.x,P.y=R.y,D=!0)},tap(e,r){if(At(e,r,R)&&s.add(R.x,R.y,V)){let a=s.points.length-1;p[a]=o.still?1:0,b[a]=0,F[a]=0,T[a]=0,X=!0,D=!0}},update(e){let r=I;I&&(I=s.advance(e*1e3),X=!0);let a=!1;for(let c=0;c<4;c++){let h=c<3?s.w[c]:at;o.still?xt(n,u,c,h):wt(n,u,c,h,c<3?jt:Ut,e)&&(a=!0)}let i=!1;return(a||D||X)&&(i=Ct(e),Ot(),$t(),o.shadowsMoved()),dt+=e,X&&(!I||dt>=zt)&&Dt(),r&&!I&&o.send({type:"running",running:!1}),D=i,I||a||i||X},draw(e){if(!N)return;let r=e==="shadow",a=r?N.sheetProgram.shadow:N.sheetProgram.color,i=a.uniforms;if(t.useProgram(a.program),t.uniform3f(i.uW,n[0],n[1],n[2]),r||(t.uniform3fv(i.uNeutral,l.neutral),t.uniform3fv(i.uZero,l.zero),t.uniform3fv(i.uOne,l.one),t.uniform3fv(i.uUnder,l.under),t.uniform3fv(i.uLine,l.line),t.uniform1f(i.uThreshold,n[3]),t.uniform1f(i.uGlow,o.dark?2.2:0),t.uniform1f(i.uLines,Math.min(1,Math.max(0,(Math.hypot(n[0],n[1])-.005)/.025)))),t.disable(t.CULL_FACE),pt(t,N.sheet),t.enable(t.CULL_FACE),rt.draw(e),et.draw(e),ot.draw(e),r)return;o.drawFloor(),S.draw(),t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),t.depthMask(!1),t.disable(t.CULL_FACE);let c=N.glassProgram.color;if(t.useProgram(c.program),t.uniform1f(c.uniforms.uHeight,A+w*n[3]),t.uniform4fv(c.uniforms.uTint,l.glass),t.uniform3fv(c.uniforms.uGrid,l.grid),t.enable(t.POLYGON_OFFSET_FILL),t.polygonOffset(-1,-2),pt(t,N.glass),t.disable(t.POLYGON_OFFSET_FILL),st){let h=N.ringProgram.color,g=o.renderWidth/o.width;Pt(t,N.ringBuffer,v,st*4),t.useProgram(h.program),t.uniform1f(h.uniforms.uPixel,g),t.uniform1f(h.uniforms.uWidth,1.6*g),t.uniform3fv(h.uniforms.uColor,l.ring),t.bindVertexArray(N.rings),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,st)}nt[V].draw(e,.5),t.depthMask(!0),t.enable(t.CULL_FACE),t.disable(t.BLEND)},overlay(e,r){Ht(e),q.screenHeight=r,W.draw(q)},resize(){D=!0}}}export{he as camera,oe as default};
