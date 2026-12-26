import{a as wt,b as xt}from"./chunk-LCQR3I3W.js";import{a as Tt}from"./chunk-YRRM3SPI.js";import{a as _t}from"./chunk-MQ6QIYLF.js";import{b as Mt}from"./chunk-SUOMC5EF.js";import{a as Z}from"./chunk-DMPXFHIU.js";import{D as Pt,j as G,k as Y,m as Rt,q as Et,r as Lt,s as ht,t as pt,y as it,z as vt}from"./chunk-VUQCYYFU.js";var K=[-1,1],J=[-.6,.6],ct=5e3,z=512,Wt=120,Q=o=>1/(1+Math.exp(-o));function kt(o){let f=_t(o),t=[],s=[[-.32,-.18],[.3,.22]];for(let n=0;n<2;n++)for(let u=0;u<36;u++)t.push({x:Math.max(-.97,Math.min(.97,s[n][0]+.3*f.normal())),y:Math.max(-.57,Math.min(.57,s[n][1]+.22*f.normal())),label:n});return t}function yt(o,f,t=null){let s=0;t&&(t[0]=0,t[1]=0,t[2]=0);for(let u=0;u<o.length;u++){let{x:v,y:F,label:m}=o[u],b=f[0]*v+f[1]*F+f[2];if(s+=Math.log1p(Math.exp(m?-b:b)),t){let P=Q(b)-m;t[0]+=P*v,t[1]+=P*F,t[2]+=P}}let n=o.length||1;return t&&(t[0]/=n,t[1]/=n,t[2]/=n),s/n}function It(o,f,t,s){s.correct=0,s.positives=0;for(let n=0;n<o.length;n++){let u=o[n],v=Q(f[0]*u.x+f[1]*u.y+f[2])>=t?1:0;s.positives+=v,s.correct+=v===u.label?1:0}return s}function Nt(o=3){let f=new Float64Array(3),t={seed:o,points:kt(o),w:new Float64Array(3),rate:1,iterations:0,history:{xs:[],ys:[]},owed:0,step:s,advance:n,resetWeights:u,newData:v,add:F,loss:()=>yt(t.points,t.w)};function s(){let m=yt(t.points,t.w,f);t.iterations===0&&(t.history.xs.push(0),t.history.ys.push(m));for(let b=0;b<3;b++)t.w[b]-=t.rate*f[b];t.iterations+=1,t.history.xs.push(t.iterations),t.history.ys.push(yt(t.points,t.w))}function n(m){for(t.owed=Math.min(Wt,t.owed+m/1e3*Wt);t.owed>=1&&t.iterations<ct;)t.owed-=1,s();return t.iterations<ct}function u(){t.w.fill(0),t.iterations=0,t.owed=0,t.history.xs.length=0,t.history.ys.length=0}function v(m){t.seed=m,t.points=kt(m),u()}function F(m,b,P){return t.points.length>=z?!1:(t.points.push({x:m,y:b,label:P}),!0)}return t}var R=1.3,x=K[1]*R,y=J[1]*R,w=.95,A=.02,tt=.032,M=.08,C=-x-.12,O=-y-.12,St=.05,Ht=18,Bt=16,Ut=20,Xt=.008,E=o=>Number.isInteger(o)?o.toFixed(1):String(o);function fe(o){let f=Math.min(.7,165/(.92*Math.max(o,1)));return{target:[0,.4,0],points:[[-x-M,-.06,-y-M],[x+M,-.06,-y-M],[-x-M,-.06,y+M],[x+M,-.06,y+M],[-x,A+w,-y],[x,A+w,-y],[-x,A+w,y],[x,A+w,y],[C,A+w+.2,O],[x+.1+f,A+w/2,y+.1]],margin:.92,azimuth:-.55,elevation:.56,minElevation:.04,sway:.16,period:30}}var Gt=`
uniform vec3 uW;

float model(vec2 x, out vec2 gradient) {
float p = 1.0 / (1.0 + exp(-(dot(uW.xy, x) + uW.z)));
gradient = p * (1.0 - p) * uW.xy;
return p;
}
`,jt=`${Gt}
layout(location = 0) in vec3 aPosition;
out vec2 vInput;
out vec3 vWorld;
void main() {
vec2 x = vec2(aPosition.x * ${E(K[1])}, -aPosition.z * ${E(J[1])});
vec2 gradient;
float p = model(x, gradient);
vec3 world = vec3(x.x * ${E(R)}, ${E(A)} + p * ${E(w)}, -x.y * ${E(R)});
vInput = x;
vWorld = world;
#ifdef SHADOW
gl_Position = uLightViewProj * vec4(world, 1.0);
#else
gl_Position = uViewProj * vec4(world, 1.0);
#endif
}
`,Yt=`${Gt}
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


float flatLine(float f, float width) {
float rate = max(length(vec2(dFdx(f), dFdy(f))), 1e-6);
return 1.0 - smoothstep(width * 0.5 - 0.5, width * 0.5 + 0.5, abs(f) / rate);
}
void main() {
vec2 gradient;
float p = model(vInput, gradient);

vec3 n = normalize(vec3(-${E(w/R)} * gradient.x, 1.0, ${E(w/R)} * gradient.y));
vec3 v = normalize(uCamera.xyz - vWorld);
bool under = !gl_FrontFacing;
if (under) {
n = -n;
}
float t = abs(2.0 * p - 1.0);
vec3 tint = toLinear(mix(uNeutral, p < 0.5 ? uZero : uOne, t * 0.85));


float drawn = (vWorld.y - ${E(A)}) / ${E(w)};


float spacing = 0.1 / max(length(vec2(dFdx(drawn), dFdy(drawn))), 1e-6);
float contour = flatLine((fract(drawn * 10.0 + 0.5) - 0.5) * 0.1, 1.0) * 0.2 * smoothstep(7.0, 14.0, spacing) * uLines;
Material m;
m.albedo = under ? uUnder : tint * (1.0 - contour);


vec3 dx = dFdx(n);
vec3 dy = dFdy(n);
float spread = min(0.5 * (dot(dx, dx) + dot(dy, dy)), 0.3);
m.roughness = sqrt((under ? 0.49 : 0.16) + spread);
m.metalness = 0.0;
m.ao = 1.0;

float boundary = flatLine(drawn - uThreshold, 2.6) * uLines;
m.albedo = mix(m.albedo, uLine, boundary);
m.emissive = uLine * boundary * uGlow;
writeColor(shade(m, vWorld, n, v, shadowAt(vWorld, n)), 1.0);
}
`,Zt=`
layout(location = 0) in vec3 aPosition;
uniform float uHeight;
out vec3 vWorld;
void main() {
vWorld = vec3(aPosition.x * ${E(x)}, uHeight, aPosition.z * ${E(y)});
gl_Position = uViewProj * vec4(vWorld, 1.0);
}
`,qt=`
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
vec2 cell = vWorld.xz / ${E(.2*R)};
vec2 g = abs(fract(cell + 0.5) - 0.5) / max(fwidth(cell), vec2(1e-4));
float grid = 1.0 - min(min(g.x, g.y), 1.0);
writeColor(mix(color, uGrid, grid * 0.6), clamp(uTint.a + 0.35 * fresnel + grid * 0.12, 0.0, 0.9));
}
`,Kt=`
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
`,Jt=`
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
`;function Qt(o,f){let t=new Float32Array((o+1)*(f+1)*3),s=new Float32Array(t.length),n=new Uint16Array(o*f*6),u=0;for(let v=0;v<=f;v++)for(let F=0;F<=o;F++)t[u]=2*F/o-1,t[u+2]=2*v/f-1,s[u+1]=1,u+=3;u=0;for(let v=0;v<f;v++)for(let F=0;F<o;F++){let m=v*(o+1)+F;n[u]=m,n[u+1]=m+o+1,n[u+2]=m+1,n[u+3]=m+1,n[u+4]=m+o+1,n[u+5]=m+o+2,u+=6}return{positions:t,normals:s,indices:n,extra:null}}function te(o,f){let{gl:t}=o,s=Nt(f.seed),n=new Float64Array(4),u=new Float64Array(4),v=new Float32Array(z),F=new Float32Array(z),m=new Float32Array(z),b=new Float32Array(z),P=new Float32Array(z*4),V={x:0,y:0},_={on:!1,x:0,y:0},ut={correct:0,positives:0},i={neutral:new Float32Array(3),zero:new Float32Array(3),one:new Float32Array(3),under:new Float32Array(3),line:new Float32Array(3),classes:[new Float32Array(3),new Float32Array(3)],plate:new Float32Array(3),muted:new Float32Array(3),label:new Float32Array(3),ink:new Float32Array(3),glass:new Float32Array(4),grid:new Float32Array(3),ring:new Float32Array(3)},et=Z(o,vt(1,24,14),z),ot=Z(o,it(1,1,1,.22,2),z),rt=Z(o,it(1,1,1,.02,3),1),nt=[Z(o,vt(1,24,14),1),Z(o,it(1,1,1,.22,2),1)],k=Tt(o,12),T=o.text.batch(64),q={world:!1,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:.16},at=f.threshold,H=f.label,I=!!f.running,st=0,$=!0,B=!0,ft=!0,lt=0,dt=St,N=null;s.rate=f.rate,v.fill(1),n[3]=at,o.floor.height=-.06,o.floor.footprint=[0,0,x+M,y+M],o.floor.contact=.45,o.floor.reach=.3,o.floor.pool=3,o.floor.shadowReach=1.6,o.bounds.center=[0,.45,0],o.bounds.radius=1.95;function gt(e,r){return A+w*Q((n[0]*e-n[1]*r)/R+n[2])}function At(e,r,a){let l=0,c=100;for(let d=0;d<=2;d+=2){let p=d===0?x:y;if(Math.abs(r[d])<1e-9){if(Math.abs(e[d])>p)return!1}else{let W=(-p-e[d])/r[d],D=(p-e[d])/r[d];l=Math.max(l,Math.min(W,D)),c=Math.min(c,Math.max(W,D))}}if(l>c)return!1;let h=d=>e[1]+d*r[1]-gt(e[0]+d*r[0],e[2]+d*r[2]),g=l,L=h(g);for(let d=1;d<=64;d++){let p=l+(c-l)*d/64,W=h(p);if(L>0!=W>0){let D=g,U=p;for(let j=0;j<24;j++){let S=(D+U)/2;h(S)>0==L>0?D=S:U=S}let X=(D+U)/2;return a.x=Math.max(K[0],Math.min(K[1],(e[0]+X*r[0])/R)),a.y=Math.max(J[0],Math.min(J[1],-(e[2]+X*r[2])/R)),!0}g=p,L=W}return!1}function zt(e){let r=o.still,{points:a}=s,[l,c]=i.classes,h=0,g=0,L=0,d=!1;for(let p=0;p<a.length;p++){let W=a[p],D=Q(n[0]*W.x+n[1]*W.y+n[2]),U=W.x*R,X=A+w*D,j=-W.y*R;r?(m[p]=0,xt(v,F,p,1)):m[p]>0?(m[p]=Math.max(0,m[p]-e),d=!0):wt(v,F,p,1,Ut,e)&&(d=!0);let S=tt*Math.max(0,v[p]);W.label?(ot.set(g,U,X,j,.5,S*.9,S*.9,S*.9,0,c[0],c[1],c[2],.32),g+=1):(et.set(h,U,X,j,0,S,S,S,0,l[0],l[1],l[2],.28),h+=1);let mt=(D>=n[3]?1:0)!==W.label?1:0;b[p]=r?mt:Rt(b[p],mt,14,e),d=d||Math.abs(b[p]-mt)>.001,b[p]>.01&&v[p]>.6&&(P[4*L]=U,P[4*L+1]=X,P[4*L+2]=j,P[4*L+3]=b[p],L+=1)}return et.count=h,ot.count=g,st=L,d}function Ct(){let e=nt[H],r=i.classes[H];if(nt[1-H].count=0,e.count=_.on?1:0,_.on){let a=H?tt*.9:tt;e.set(0,_.x*R,gt(_.x*R,-_.y*R),-_.y*R,H?.5:0,a,a,a,0,r[0],r[1],r[2],.3)}}function Ot(){let[e,r,a]=i.muted,l=A+w*n[3],c=x+.004,h=y+.004,g=0;k.set(g++,-c,l,-h,c,l,-h,1.2,e,r,a,.55),k.set(g++,c,l,-h,c,l,h,1.2,e,r,a,.55),k.set(g++,c,l,h,-c,l,h,1.2,e,r,a,.55),k.set(g++,-c,l,h,-c,l,-h,1.2,e,r,a,.55),k.set(g++,C,0,O,C,A+w,O,1.5,e,r,a,.8);for(let L=0;L<=2;L++){let d=A+w*L/2;k.set(g++,C-.05,d,O,C+.05,d,O,1.5,e,r,a,.8)}k.set(g++,C,l,O,-x-.004,l,-y-.004,1.2,i.ink[0],i.ink[1],i.ink[2],.55),k.count=g}function bt(){let e=o.colors,r=o.dark;Y(e.neutral,i.neutral),Y(e.blue,i.zero),Y(e.orange,i.one),G(e.surface3,i.under),G(r?"#f8fafc":e.ink,i.line),G(e.blue,i.classes[0]),G(e.orange,i.classes[1]),G(e.surface3,i.plate),G(e.muted,i.muted),G(e.ink,i.ink),G(e.faint,i.grid),G(r?"#9fb7d9":"#ffffff",i.glass),i.glass[3]=r?.1:.18,Mt(r?"#e2e8f0":e.ink,o.studio.exposure).forEach((a,l)=>{i.ring[l]=a}),Y(e.muted,i.label),Y(e.surface2,q.halo),q.halo[3]=.9,rt.set(0,0,-.03,0,0,x+M,.03,y+M,0,i.plate[0],i.plate[1],i.plate[2],.62),rt.count=1,$=!0}function $t(){let{history:e}=s;It(s.points,s.w,at,ut),o.send({type:"state",iterations:s.iterations,loss:s.loss(),w:[s.w[0],s.w[1],s.w[2]],correct:ut.correct,positives:ut.positives,count:s.points.length,xs:e.xs.slice(lt),ys:e.ys.slice(lt),cleared:ft}),lt=e.xs.length,ft=!1,B=!1,dt=0}function Dt(e){let r=11*o.ratio,a=i.label,l=A+w*n[3];T.clear(),T.text("p",C,A+w+.2,O,r*1.1,a,.5,-.36,1),T.text("1",C-.09,A+w,O,r,a,1,-.36,1),T.text("0.5",C-.09,A+w/2,O,r,a,1,-.36,1),T.text("0",C-.09,A,O,r,a,1,-.36,1),T.text("t = ",x+.1,l,y+.1,r,a,1,-.36,1),T.number(n[3],2,x+.1,l,y+.1,r,a,0,-.36,1),T.text("x",0,-.06,y+M+.16,r*1.1,a,1,-.36,1),T.text("1",0,-.06,y+M+.16,r*.8,a,0,-.75,1),T.text("x",-x-M-.2,-.06,0,r*1.1,a,1,-.36,1),T.text("2",-x-M-.2,-.06,0,r*.8,a,0,-.75,1),q.screenWidth=e}function Vt(){for(let e=0;e<s.points.length;e++)v[e]=o.still?1:0,F[e]=0,m[e]=o.still?0:e*Xt,b[e]=0}function Ft(){I=!1,ft=!0,lt=0}return bt(),{gpu(){let e=Et(t,t.ARRAY_BUFFER,P.byteLength,t.DYNAMIC_DRAW);N={sheet:ht(t,Qt(200,120)),sheetProgram:o.program({vertex:jt,fragment:Yt,shadow:!0}),glass:ht(t,Pt()),glassProgram:o.program({vertex:Zt,fragment:qt}),ringBuffer:e,rings:Lt(t,[{buffer:e,location:3,size:4,stride:16,divisor:1}]),ringProgram:o.program({vertex:Kt,fragment:Jt})},[et,ot,rt,...nt].forEach(r=>r.gpu()),k.gpu(),$=!0},theme:bt,motion(){$=!0},message(e){switch(e.type){case"run":I=e.running&&s.iterations<ct,s.owed=0,e.running&&!I&&o.send({type:"running",running:!1});break;case"step":I=!1,s.step();break;case"reset":s.resetWeights(),Ft();break;case"data":s.newData(e.seed),Ft(),Vt();break;case"rate":s.rate=e.rate;break;case"threshold":at=e.value;break;case"label":H=e.value;break;default:}B=!0,$=!0},hover(e,r){let a=!!e&&s.points.length<z&&At(e,r,V);(a!==_.on||a&&(V.x!==_.x||V.y!==_.y))&&(_.on=a,_.x=V.x,_.y=V.y,$=!0)},tap(e,r){if(At(e,r,V)&&s.add(V.x,V.y,H)){let a=s.points.length-1;v[a]=o.still?1:0,F[a]=0,m[a]=0,b[a]=0,B=!0,$=!0}},update(e){let r=I;I&&(I=s.advance(e*1e3),B=!0);let a=!1;for(let c=0;c<4;c++){let h=c<3?s.w[c]:at;o.still?xt(n,u,c,h):wt(n,u,c,h,c<3?Ht:Bt,e)&&(a=!0)}let l=!1;return(a||$||B)&&(l=zt(e),Ct(),Ot(),o.shadowsMoved()),dt+=e,B&&(!I||dt>=St)&&$t(),r&&!I&&o.send({type:"running",running:!1}),$=l,I||a||l||B},draw(e){if(!N)return;let r=e==="shadow",a=r?N.sheetProgram.shadow:N.sheetProgram.color,l=a.uniforms;if(t.useProgram(a.program),t.uniform3f(l.uW,n[0],n[1],n[2]),r||(t.uniform3fv(l.uNeutral,i.neutral),t.uniform3fv(l.uZero,i.zero),t.uniform3fv(l.uOne,i.one),t.uniform3fv(l.uUnder,i.under),t.uniform3fv(l.uLine,i.line),t.uniform1f(l.uThreshold,n[3]),t.uniform1f(l.uGlow,o.dark?2.2:0),t.uniform1f(l.uLines,Math.min(1,Math.max(0,(Math.hypot(n[0],n[1])-.005)/.025)))),t.disable(t.CULL_FACE),pt(t,N.sheet),t.enable(t.CULL_FACE),rt.draw(e),et.draw(e),ot.draw(e),r)return;k.draw(),t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),t.depthMask(!1),t.disable(t.CULL_FACE);let c=N.glassProgram.color;if(t.useProgram(c.program),t.uniform1f(c.uniforms.uHeight,A+w*n[3]),t.uniform4fv(c.uniforms.uTint,i.glass),t.uniform3fv(c.uniforms.uGrid,i.grid),t.enable(t.POLYGON_OFFSET_FILL),t.polygonOffset(-1,-2),pt(t,N.glass),t.disable(t.POLYGON_OFFSET_FILL),st){let h=N.ringProgram.color,g=o.renderWidth/o.width;t.bindBuffer(t.ARRAY_BUFFER,N.ringBuffer),t.bufferSubData(t.ARRAY_BUFFER,0,P,0,st*4),t.useProgram(h.program),t.uniform1f(h.uniforms.uPixel,g),t.uniform1f(h.uniforms.uWidth,1.6*g),t.uniform3fv(h.uniforms.uColor,i.ring),t.bindVertexArray(N.rings),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,st)}nt[H].draw(e,.5),t.depthMask(!0),t.enable(t.CULL_FACE),t.disable(t.BLEND)},overlay(e,r){Dt(e),q.screenHeight=r,T.draw(q)},resize(){$=!0}}}export{fe as camera,te as default};
