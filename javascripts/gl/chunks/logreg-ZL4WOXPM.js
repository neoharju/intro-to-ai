import{a as wt,b as xt}from"./chunk-LCQR3I3W.js";import{a as kt}from"./chunk-4525ISZB.js";import{a as Wt}from"./chunk-MQ6QIYLF.js";import{b as Lt}from"./chunk-4L22DROO.js";import{a as Z}from"./chunk-U3QZWMOF.js";import{A as it,B as vt,F as Tt,j as z,k as Y,n as Rt,r as Et,s as Pt,t as _t,u as ht,v as pt}from"./chunk-6WURGTSP.js";var K=[-1,1],J=[-.6,.6],ct=5e3,C=512,It=120,Q=o=>1/(1+Math.exp(-o));function Nt(o){let f=Wt(o),t=[],s=[[-.32,-.18],[.3,.22]];for(let n=0;n<2;n++)for(let u=0;u<36;u++)t.push({x:Math.max(-.97,Math.min(.97,s[n][0]+.3*f.normal())),y:Math.max(-.57,Math.min(.57,s[n][1]+.22*f.normal())),label:n});return t}function yt(o,f,t=null){let s=0;t&&(t[0]=0,t[1]=0,t[2]=0);for(let u=0;u<o.length;u++){let{x:p,y:b,label:F}=o[u],T=f[0]*p+f[1]*b+f[2];if(s+=Math.log1p(Math.exp(F?-T:T)),t){let v=Q(T)-F;t[0]+=v*p,t[1]+=v*b,t[2]+=v}}let n=o.length||1;return t&&(t[0]/=n,t[1]/=n,t[2]/=n),s/n}function St(o,f,t,s){s.correct=0,s.positives=0;for(let n=0;n<o.length;n++){let u=o[n],p=Q(f[0]*u.x+f[1]*u.y+f[2])>=t?1:0;s.positives+=p,s.correct+=p===u.label?1:0}return s}function Gt(o=3){let f=new Float64Array(3),t={seed:o,points:Nt(o),w:new Float64Array(3),rate:1,iterations:0,history:{xs:[],ys:[]},owed:0,step:u,advance:p,resetWeights:b,newData:F,add:T,snapshot:s,resume:n,loss:()=>yt(t.points,t.w)};function s(){return{seed:t.seed,points:t.points,w:t.w,iterations:t.iterations,history:t.history}}function n(v){return!v||v.seed!==t.seed?!1:(Object.assign(t,v,{owed:0}),!0)}function u(){let v=yt(t.points,t.w,f);t.iterations===0&&(t.history.xs.push(0),t.history.ys.push(v));for(let L=0;L<3;L++)t.w[L]-=t.rate*f[L];t.iterations+=1,t.history.xs.push(t.iterations),t.history.ys.push(yt(t.points,t.w))}function p(v){for(t.owed=Math.min(It,t.owed+v/1e3*It);t.owed>=1&&t.iterations<ct;)t.owed-=1,u();return t.iterations<ct}function b(){t.w.fill(0),t.iterations=0,t.owed=0,t.history.xs.length=0,t.history.ys.length=0}function F(v){t.seed=v,t.points=Nt(v),b()}function T(v,L,P){return t.points.length>=C?!1:(t.points.push({x:v,y:L,label:P}),!0)}return t}var M=1.3,x=K[1]*M,y=J[1]*M,w=.95,A=.02,tt=.032,R=.08,O=-x-.12,$=-y-.12,zt=.05,jt=18,Ut=16,Bt=20,Yt=.008,E=o=>Number.isInteger(o)?o.toFixed(1):String(o);function me(o){let f=Math.min(.7,165/(.92*Math.max(o,1)));return{target:[0,.4,0],points:[[-x-R,-.06,-y-R],[x+R,-.06,-y-R],[-x-R,-.06,y+R],[x+R,-.06,y+R],[-x,A+w,-y],[x,A+w,-y],[-x,A+w,y],[x,A+w,y],[O,A+w+.2,$],[x+.1+f,A+w/2,y+.1]],margin:.92,azimuth:-.55,elevation:.56,minElevation:.04,sway:.16,period:30}}var Ct=`
uniform vec3 uW;

float model(vec2 x, out vec2 gradient) {
float p = 1.0 / (1.0 + exp(-(dot(uW.xy, x) + uW.z)));
gradient = p * (1.0 - p) * uW.xy;
return p;
}
`,Zt=`${Ct}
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
`,qt=`${Ct}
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

vec3 n = normalize(vec3(-${E(w/M)} * gradient.x, 1.0, ${E(w/M)} * gradient.y));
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
`;function ee(o,f){let t=new Float32Array((o+1)*(f+1)*3),s=new Float32Array(t.length),n=new Uint16Array(o*f*6),u=0;for(let p=0;p<=f;p++)for(let b=0;b<=o;b++)t[u]=2*b/o-1,t[u+2]=2*p/f-1,s[u+1]=1,u+=3;u=0;for(let p=0;p<f;p++)for(let b=0;b<o;b++){let F=p*(o+1)+b;n[u]=F,n[u+1]=F+o+1,n[u+2]=F+1,n[u+3]=F+1,n[u+4]=F+o+1,n[u+5]=F+o+2,u+=6}return{positions:t,normals:s,indices:n,extra:null}}function oe(o,f){let{gl:t}=o,s=Gt(f.seed),n=new Float64Array(4),u=new Float64Array(4),p=new Float32Array(C),b=new Float32Array(C),F=new Float32Array(C),T=new Float32Array(C),v=new Float32Array(C*4),L={x:0,y:0},P={on:!1,x:0,y:0},ut={correct:0,positives:0},i={neutral:new Float32Array(3),zero:new Float32Array(3),one:new Float32Array(3),under:new Float32Array(3),line:new Float32Array(3),classes:[new Float32Array(3),new Float32Array(3)],plate:new Float32Array(3),muted:new Float32Array(3),label:new Float32Array(3),ink:new Float32Array(3),glass:new Float32Array(4),grid:new Float32Array(3),ring:new Float32Array(3)},et=Z(o,vt(1,24,14),C),ot=Z(o,it(1,1,1,.22,2),C),rt=Z(o,it(1,1,1,.02,3),1),nt=[Z(o,vt(1,24,14),1),Z(o,it(1,1,1,.22,2),1)],I=kt(o,12),W=o.text.batch(64),q={world:!1,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:.16},at=f.threshold,H=f.label,N=!1,st=0,D=!0,X=!0,ft=!0,lt=0,dt=zt,S=null;s.rate=f.rate,s.resume(f.state),Mt(f.running),p.fill(1),n.set(s.w),n[3]=at,o.floor.height=-.06,o.floor.footprint=[0,0,x+R,y+R],o.floor.contact=.45,o.floor.reach=.3,o.floor.pool=3,o.floor.shadowReach=1.6,o.bounds.center=[0,.45,0],o.bounds.radius=1.95;function gt(e,r){return A+w*Q((n[0]*e-n[1]*r)/M+n[2])}function At(e,r,a){let l=0,c=100;for(let d=0;d<=2;d+=2){let h=d===0?x:y;if(Math.abs(r[d])<1e-9){if(Math.abs(e[d])>h)return!1}else{let k=(-h-e[d])/r[d],V=(h-e[d])/r[d];l=Math.max(l,Math.min(k,V)),c=Math.min(c,Math.max(k,V))}}if(l>c)return!1;let m=d=>e[1]+d*r[1]-gt(e[0]+d*r[0],e[2]+d*r[2]),g=l,_=m(g);for(let d=1;d<=64;d++){let h=l+(c-l)*d/64,k=m(h);if(_>0!=k>0){let V=g,j=h;for(let B=0;B<24;B++){let G=(V+j)/2;m(G)>0==_>0?V=G:j=G}let U=(V+j)/2;return a.x=Math.max(K[0],Math.min(K[1],(e[0]+U*r[0])/M)),a.y=Math.max(J[0],Math.min(J[1],-(e[2]+U*r[2])/M)),!0}g=h,_=k}return!1}function Ot(e){let r=o.still,{points:a}=s,[l,c]=i.classes,m=0,g=0,_=0,d=!1;for(let h=0;h<a.length;h++){let k=a[h],V=Q(n[0]*k.x+n[1]*k.y+n[2]),j=k.x*M,U=A+w*V,B=-k.y*M;r?(F[h]=0,xt(p,b,h,1)):F[h]>0?(F[h]=Math.max(0,F[h]-e),d=!0):wt(p,b,h,1,Bt,e)&&(d=!0);let G=tt*Math.max(0,p[h]);k.label?(ot.set(g,j,U,B,.5,G*.9,G*.9,G*.9,0,c[0],c[1],c[2],.32),g+=1):(et.set(m,j,U,B,0,G,G,G,0,l[0],l[1],l[2],.28),m+=1);let mt=(V>=n[3]?1:0)!==k.label?1:0;T[h]=r?mt:Rt(T[h],mt,14,e),d=d||Math.abs(T[h]-mt)>.001,T[h]>.01&&p[h]>.6&&(v[4*_]=j,v[4*_+1]=U,v[4*_+2]=B,v[4*_+3]=T[h],_+=1)}return et.count=m,ot.count=g,st=_,d}function $t(){let e=nt[H],r=i.classes[H];if(nt[1-H].count=0,e.count=P.on?1:0,P.on){let a=H?tt*.9:tt;e.set(0,P.x*M,gt(P.x*M,-P.y*M),-P.y*M,H?.5:0,a,a,a,0,r[0],r[1],r[2],.3)}}function Dt(){let[e,r,a]=i.muted,l=A+w*n[3],c=x+.004,m=y+.004,g=0;I.set(g++,-c,l,-m,c,l,-m,1.2,e,r,a,.55),I.set(g++,c,l,-m,c,l,m,1.2,e,r,a,.55),I.set(g++,c,l,m,-c,l,m,1.2,e,r,a,.55),I.set(g++,-c,l,m,-c,l,-m,1.2,e,r,a,.55),I.set(g++,O,0,$,O,A+w,$,1.5,e,r,a,.8);for(let _=0;_<=2;_++){let d=A+w*_/2;I.set(g++,O-.05,d,$,O+.05,d,$,1.5,e,r,a,.8)}I.set(g++,O,l,$,-x-.004,l,-y-.004,1.2,i.ink[0],i.ink[1],i.ink[2],.55),I.count=g}function bt(){let e=o.colors,r=o.dark;Y(e.neutral,i.neutral),Y(e.blue,i.zero),Y(e.orange,i.one),z(e.surface3,i.under),z(r?"#f8fafc":e.ink,i.line),z(e.blue,i.classes[0]),z(e.orange,i.classes[1]),z(e.surface3,i.plate),z(e.muted,i.muted),z(e.ink,i.ink),z(e.faint,i.grid),z(r?"#9fb7d9":"#ffffff",i.glass),i.glass[3]=r?.1:.18,Lt(r?"#e2e8f0":e.ink,o.studio.exposure).forEach((a,l)=>{i.ring[l]=a}),Y(e.muted,i.label),Y(e.surface2,q.halo),q.halo[3]=.9,rt.set(0,0,-.03,0,0,x+R,.03,y+R,0,i.plate[0],i.plate[1],i.plate[2],.62),rt.count=1,D=!0}function Vt(){let{history:e}=s;St(s.points,s.w,at,ut),o.send({type:"state",iterations:s.iterations,loss:s.loss(),w:[s.w[0],s.w[1],s.w[2]],correct:ut.correct,positives:ut.positives,count:s.points.length,xs:e.xs.slice(lt),ys:e.ys.slice(lt),cleared:ft}),lt=e.xs.length,ft=!1,X=!1,dt=0}function Ht(e){let r=11*o.ratio,a=i.label,l=A+w*n[3];W.clear(),W.text("p",O,A+w+.2,$,r*1.1,a,.5,-.36,1),W.text("1",O-.09,A+w,$,r,a,1,-.36,1),W.text("0.5",O-.09,A+w/2,$,r,a,1,-.36,1),W.text("0",O-.09,A,$,r,a,1,-.36,1),W.text("t = ",x+.1,l,y+.1,r,a,1,-.36,1),W.number(n[3],2,x+.1,l,y+.1,r,a,0,-.36,1),W.text("x",0,-.06,y+R+.16,r*1.1,a,1,-.36,1),W.text("1",0,-.06,y+R+.16,r*.8,a,0,-.75,1),W.text("x",-x-R-.2,-.06,0,r*1.1,a,1,-.36,1),W.text("2",-x-R-.2,-.06,0,r*.8,a,0,-.75,1),q.screenWidth=e}function Xt(){for(let e=0;e<s.points.length;e++)p[e]=o.still?1:0,b[e]=0,F[e]=o.still?0:e*Yt,T[e]=0}function Ft(){N=!1,ft=!0,lt=0}function Mt(e){N=e&&s.iterations<ct,s.owed=0,e&&!N&&o.send({type:"running",running:!1})}return bt(),{drawsFloor:!0,state:s.snapshot,gpu(){let e=Et(t,t.ARRAY_BUFFER,v.byteLength,t.DYNAMIC_DRAW);S={sheet:ht(t,ee(200,120)),sheetProgram:o.program({vertex:Zt,fragment:qt,shadow:!0}),glass:ht(t,Tt()),glassProgram:o.program({vertex:Kt,fragment:Jt}),ringBuffer:e,rings:_t(t,[{buffer:e,location:3,size:4,stride:16,divisor:1}]),ringProgram:o.program({vertex:Qt,fragment:te})},[et,ot,rt,...nt].forEach(r=>r.gpu()),I.gpu(),D=!0},theme:bt,motion(){D=!0},message(e){switch(e.type){case"run":Mt(e.running);break;case"step":N=!1,s.step();break;case"reset":s.resetWeights(),Ft();break;case"data":s.newData(e.seed),Ft(),Xt();break;case"rate":s.rate=e.rate;break;case"threshold":at=e.value;break;case"label":H=e.value;break;default:}X=!0,D=!0},hover(e,r){let a=!!e&&s.points.length<C&&At(e,r,L);(a!==P.on||a&&(L.x!==P.x||L.y!==P.y))&&(P.on=a,P.x=L.x,P.y=L.y,D=!0)},tap(e,r){if(At(e,r,L)&&s.add(L.x,L.y,H)){let a=s.points.length-1;p[a]=o.still?1:0,b[a]=0,F[a]=0,T[a]=0,X=!0,D=!0}},update(e){let r=N;N&&(N=s.advance(e*1e3),X=!0);let a=!1;for(let c=0;c<4;c++){let m=c<3?s.w[c]:at;o.still?xt(n,u,c,m):wt(n,u,c,m,c<3?jt:Ut,e)&&(a=!0)}let l=!1;return(a||D||X)&&(l=Ot(e),$t(),Dt(),o.shadowsMoved()),dt+=e,X&&(!N||dt>=zt)&&Vt(),r&&!N&&o.send({type:"running",running:!1}),D=l,N||a||l||X},draw(e){if(!S)return;let r=e==="shadow",a=r?S.sheetProgram.shadow:S.sheetProgram.color,l=a.uniforms;if(t.useProgram(a.program),t.uniform3f(l.uW,n[0],n[1],n[2]),r||(t.uniform3fv(l.uNeutral,i.neutral),t.uniform3fv(l.uZero,i.zero),t.uniform3fv(l.uOne,i.one),t.uniform3fv(l.uUnder,i.under),t.uniform3fv(l.uLine,i.line),t.uniform1f(l.uThreshold,n[3]),t.uniform1f(l.uGlow,o.dark?2.2:0),t.uniform1f(l.uLines,Math.min(1,Math.max(0,(Math.hypot(n[0],n[1])-.005)/.025)))),t.disable(t.CULL_FACE),pt(t,S.sheet),t.enable(t.CULL_FACE),rt.draw(e),et.draw(e),ot.draw(e),r)return;o.drawFloor(),I.draw(),t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),t.depthMask(!1),t.disable(t.CULL_FACE);let c=S.glassProgram.color;if(t.useProgram(c.program),t.uniform1f(c.uniforms.uHeight,A+w*n[3]),t.uniform4fv(c.uniforms.uTint,i.glass),t.uniform3fv(c.uniforms.uGrid,i.grid),t.enable(t.POLYGON_OFFSET_FILL),t.polygonOffset(-1,-2),pt(t,S.glass),t.disable(t.POLYGON_OFFSET_FILL),st){let m=S.ringProgram.color,g=o.renderWidth/o.width;Pt(t,S.ringBuffer,v,st*4),t.useProgram(m.program),t.uniform1f(m.uniforms.uPixel,g),t.uniform1f(m.uniforms.uWidth,1.6*g),t.uniform3fv(m.uniforms.uColor,i.ring),t.bindVertexArray(S.rings),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,st)}nt[H].draw(e,.5),t.depthMask(!0),t.enable(t.CULL_FACE),t.disable(t.BLEND)},overlay(e,r){Ht(e),q.screenHeight=r,W.draw(q)},resize(){D=!0}}}export{me as camera,oe as default};
