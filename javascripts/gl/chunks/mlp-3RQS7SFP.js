import{a as H}from"./chunk-4525ISZB.js";import{a as T}from"./chunk-MQ6QIYLF.js";import{a as C}from"./chunk-U3QZWMOF.js";import{A as N,B as Y,E as Z,j as M,k,u as V,v as X}from"./chunk-6WURGTSP.js";var tt={relu:{f:e=>e>0?e:0,df:e=>e>0?1:0},tanh:{f:Math.tanh,df:e=>1-Math.tanh(e)**2},sigmoid:{f:e=>1/(1+Math.exp(-e)),df:e=>{let u=1/(1+Math.exp(-e));return u*(1-u)}},step:{f:e=>e>0?1:0,df:()=>0}},it=.03,U=4e3,K=240,lt=e=>1/(1+Math.exp(-e));function Q(e,u){let t=T(u),r=[];if(e==="xor")[[-.5,-.5,0],[.5,.5,0],[-.5,.5,1],[.5,-.5,1]].forEach(([a,n,s])=>{for(let d=0;d<25;d++)r.push({x:a+.18*t.normal(),y:n+.18*t.normal(),label:s})});else if(e==="circle")for(let a=0;a<100;a++){let n=a%2===0,s=n?.35*Math.sqrt(t()):.62+.3*t(),d=2*Math.PI*t();r.push({x:s*Math.cos(d),y:s*Math.sin(d),label:n?1:0})}else for(let a=0;a<100;a++){let n=a%2===0,s=Math.PI*t(),d=n?Math.cos(s)-.5:.5-Math.cos(s),p=n?Math.sin(s)-.25:.25-Math.sin(s);r.push({x:.8*d+.06*t.normal(),y:.8*p+.06*t.normal(),label:n?1:0})}return r}function ut(e,u,t){let r=e*4+1,a=new Float64Array(r),n=Math.sqrt(u==="relu"?6/2:6/(2+e)),s=Math.sqrt(6/(e+1));for(let d=0;d<e;d++)a[2*d]=(2*t()-1)*n,a[2*d+1]=(2*t()-1)*n,a[3*e+d]=(2*t()-1)*s;return{hidden:e,activation:u,params:a,m:new Float64Array(r),v:new Float64Array(r),t:0}}function et(e,u,t,r){let{hidden:a,params:n}=e,s=tt[e.activation].f,d=n[4*a];for(let p=0;p<a;p++){let x=n[2*p]*u+n[2*p+1]*t+n[2*a+p],f=s(x);r&&(r[p]=x),d+=n[3*a+p]*f}return lt(d)}function J(e,u,t,r){let{hidden:a,params:n}=e,{f:s,df:d}=tt[e.activation],p=0;t.fill(0);for(let f=0;f<u.length;f++){let w=u[f],A=et(e,w.x,w.y,r),g=1e-12;p-=w.label?Math.log(A+g):Math.log(1-A+g);let E=A-w.label;t[4*a]+=E;for(let v=0;v<a;v++){let z=s(r[v]),F=E*n[3*a+v]*d(r[v]);t[3*a+v]+=E*z,t[2*v]+=F*w.x,t[2*v+1]+=F*w.y,t[2*a+v]+=F}}let x=u.length||1;for(let f=0;f<t.length;f++)t[f]/=x;return p/x}function ct(e,u,t,r=.9,a=.999,n=1e-8){e.t+=1;for(let s=0;s<e.params.length;s++){e.m[s]=r*e.m[s]+(1-r)*u[s],e.v[s]=a*e.v[s]+(1-a)*u[s]*u[s];let d=e.m[s]/(1-r**e.t),p=e.v[s]/(1-a**e.t);e.params[s]-=t*d/(Math.sqrt(p)+n)}}function ot(e,u){let t=0;for(let r=0;r<u.length;r++)(et(e,u[r].x,u[r].y)>=.5?1:0)===u[r].label&&(t+=1);return t/(u.length||1)}function nt(){let e=null,u=null,t={kind:"xor",hidden:4,activation:"tanh",seed:1,points:Q("xor",3),net:null,epoch:0,history:{xs:[],ys:[]},owed:0,reset:d,train:p,advance:x,snapshot:r,resume:a,setData(f){t.kind=f,t.points=Q(f,3),d()}};function r(){let{kind:f,hidden:w,activation:A,seed:g,points:E,net:v,epoch:z,history:F}=t;return{kind:f,hidden:w,activation:A,seed:g,points:E,net:v,epoch:z,history:F}}function a(f){return!f||["kind","hidden","activation","seed"].some(w=>f[w]!==t[w])?!1:(Object.assign(t,f,{owed:0}),n(),!0)}function n(){e=new Float64Array(t.net.params.length),u=new Float64Array(t.hidden)}function s(){return J(t.net,t.points,e,u)}function d(){t.net=ut(t.hidden,t.activation,T(1e3+t.seed*31+t.hidden)),n(),t.epoch=0,t.owed=0,t.history.xs.length=0,t.history.ys.length=0,t.history.xs.push(0),t.history.ys.push(s())}function p(){J(t.net,t.points,e,u),ct(t.net,e,it),t.epoch+=1,t.epoch%10===0&&(t.history.xs.push(t.epoch),t.history.ys.push(s()))}function x(f){for(t.owed=Math.min(K,t.owed+f/1e3*K);t.owed>=1&&t.epoch<U;)t.owed-=1,p();return t.epoch<U}return d(),t}var h=1.35,y=1.15,b=.02,dt={relu:0,tanh:1,sigmoid:2},R=.05,Ft={target:[0,.4,0],points:[[-h,-.06,-h],[h,-.06,-h],[-h,-.06,h],[h,-.06,h],[-h,y+.1,-h],[h,y+.1,-h],[-h,y+.1,h],[h,y+.1,h]],margin:.92,azimuth:-.62,elevation:.52,minElevation:-.1,sway:.16,period:30},rt=`
uniform vec4 uUnits[8];
uniform float uBias;
uniform int uCount;
uniform int uActivation;
float act(float z) {
return uActivation == 0 ? max(z, 0.0) : uActivation == 1 ? tanh(z) : 1.0 / (1.0 + exp(-z));
}
float slope(float z) {
if (uActivation == 0) {
return z > 0.0 ? 1.0 : 0.0;
}
if (uActivation == 1) {
float t = tanh(z);
return 1.0 - t * t;
}
float s = 1.0 / (1.0 + exp(-z));
return s * (1.0 - s);
}

float network(vec2 x, out vec2 gradient) {
float z = uBias;
vec2 g = vec2(0.0);
for (int j = 0; j < 8; j++) {
if (j >= uCount) {
break;
}
vec4 unit = uUnits[j];
float pre = dot(unit.xy, x) + unit.z;
z += unit.w * act(pre);
g += unit.w * slope(pre) * unit.xy;
}
float p = 1.0 / (1.0 + exp(-z));
gradient = p * (1.0 - p) * g;
return p;
}
`,ft=`${rt}
layout(location = 0) in vec3 aPosition;
out vec2 vInput;
out vec3 vWorld;
void main() {
vec2 x = vec2(aPosition.x, -aPosition.z) * ${h};
vec2 gradient;
float p = network(x, gradient);
vec3 world = vec3(x.x, ${b} + p * ${y}, -x.y);
vInput = x;
vWorld = world;
#ifdef SHADOW
gl_Position = uLightViewProj * vec4(world, 1.0);
#else
gl_Position = uViewProj * vec4(world, 1.0);
#endif
}
`,ht=`${rt}
in vec2 vInput;
in vec3 vWorld;
uniform vec3 uNeutral;
uniform vec3 uZero;
uniform vec3 uOne;
uniform vec3 uUnder;
uniform vec3 uLine;
uniform vec3 uBoundary;
uniform float uGlow;
uniform int uShowUnits;


vec2 alongX;
vec2 alongY;

float onScreen(vec2 gradient) {
return max(length(vec2(dot(gradient, alongX), dot(gradient, alongY))), 1e-6);
}



float line(float f, vec2 gradient, float width) {
return 1.0 - smoothstep(width * 0.5 - 0.5, width * 0.5 + 0.5, abs(f) / onScreen(gradient));
}

float flatLine(float f, float width) {
float rate = max(length(vec2(dFdx(f), dFdy(f))), 1e-6);
return 1.0 - smoothstep(width * 0.5 - 0.5, width * 0.5 + 0.5, abs(f) / rate);
}
void main() {
vec2 gradient;
float p = network(vInput, gradient);

vec3 n = normalize(vec3(-${y} * gradient.x, 1.0, ${y} * gradient.y));
vec3 v = normalize(uCamera.xyz - vWorld);
bool under = !gl_FrontFacing;
if (under) {
n = -n;
}
float t = abs(2.0 * p - 1.0);
vec3 tint = toLinear(mix(uNeutral, p < 0.5 ? uZero : uOne, t * 0.85));
alongX = dFdx(vInput);
alongY = dFdy(vInput);


float drawn = (vWorld.y - ${b}) / ${y};

float tenth = drawn * 10.0;
float spacing = 0.1 / max(length(vec2(dFdx(drawn), dFdy(drawn))), 1e-6);
float contour = flatLine((fract(tenth + 0.5) - 0.5) * 0.1, 1.0) * 0.2 * smoothstep(7.0, 14.0, spacing);
Material m;
m.albedo = under ? uUnder : tint * (1.0 - contour);


vec3 dx = dFdx(n);
vec3 dy = dFdy(n);
float spread = min(0.5 * (dot(dx, dx) + dot(dy, dy)), 0.3);
m.roughness = sqrt((under ? 0.49 : 0.18) + spread);
m.metalness = 0.0;
m.emissive = vec3(0.0);
m.ao = 1.0;

if (uShowUnits == 1 && !under) {
float unitLine = 0.0;
for (int j = 0; j < 8; j++) {
if (j >= uCount) {
break;
}
unitLine = max(unitLine, line(dot(uUnits[j].xy, vInput) + uUnits[j].z, uUnits[j].xy, 1.3));
}
m.albedo = mix(m.albedo, uLine, unitLine * 0.75);
}

float boundary = flatLine(drawn - 0.5, 2.6);
m.albedo = mix(m.albedo, uBoundary, boundary);
m.emissive = uBoundary * boundary * uGlow;
writeColor(shade(m, vWorld, n, v, shadowAt(vWorld, n)), 1.0);
}
`;function mt(e,u){let{gl:t}=e,r=nt(),a=new Float32Array(32),n={neutral:new Float32Array(3),zero:new Float32Array(3),one:new Float32Array(3),under:new Float32Array(3),line:new Float32Array(3),boundary:new Float32Array(3),classes:[new Float32Array(3),new Float32Array(3)],stem:new Float32Array(3),plate:new Float32Array(3),muted:new Float32Array(3),label:new Float32Array(3)},s=C(e,Y(1,20,12),100),d=C(e,N(1,1,1,.22,2),100),p=H(e,100),x=C(e,N(1,1,1,.02,3),1),f=H(e,16),w=e.text.batch(32),A={world:!1,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:.16},g=!1,E=u.units,v=!0,z=R,F=!0,_=-1,P=null;e.floor.height=-.06,e.floor.footprint=[0,0,h+.08,h+.08],e.floor.contact=.45,e.floor.reach=.3,e.floor.pool=3.4,e.floor.shadowReach=1.6,e.bounds.center=[0,.5,0],e.bounds.radius=2.4,O(u.config),r.resume(u.state),W(u.running);function O({kind:o,hidden:i,activation:c,seed:l}){r.hidden=i,r.activation=c,r.seed=l,r.setData(o),g=!1,F=!0,_=-1,z=R,D(),v=!0}function W(o){g=o&&r.epoch<U,r.owed=0,o&&!g&&e.send({type:"running",running:!1})}function B(){let{hidden:o,params:i}=r.net;a.fill(0);for(let c=0;c<o;c++)a[4*c]=i[2*c],a[4*c+1]=i[2*c+1],a[4*c+2]=i[2*o+c],a[4*c+3]=i[3*o+c]}function D(){let[o,i]=n.classes,c=0,l=0;r.points.forEach(m=>{m.label?(d.set(l,m.x,b+y,-m.y,.5,.042,.042,.042,0,i[0],i[1],i[2],.35),p.set(l,m.x,0,-m.y,m.x,b+y-.04,-m.y,1,n.stem[0],n.stem[1],n.stem[2],.55),l+=1):(s.set(c,m.x,.045,-m.y,0,.045,.045,.045,0,o[0],o[1],o[2],.3),c+=1)}),s.count=c,d.count=l,p.count=l,x.set(0,0,-.03,0,0,h+.08,.03,h+.08,0,n.plate[0],n.plate[1],n.plate[2],.62),x.count=1}function at(){let[o,i,c]=n.muted,l=b+y/2,m=h+.02,j=-h-.1,S=-h-.1,L=0;f.set(L++,-m,l,-m,m,l,-m,1.2,o,i,c,.5),f.set(L++,m,l,-m,m,l,m,1.2,o,i,c,.5),f.set(L++,m,l,m,-m,l,m,1.2,o,i,c,.5),f.set(L++,-m,l,m,-m,l,-m,1.2,o,i,c,.5),f.set(L++,j,0,S,j,b+y,S,1.5,o,i,c,.8);for(let I=0;I<=2;I++){let q=b+y*I/2;f.set(L++,j-.05,q,S,j+.05,q,S,1.5,o,i,c,.8)}f.count=L}function $(){let o=e.colors,i=e.dark;k(o.neutral,n.neutral),k(o.blue,n.zero),k(o.orange,n.one),M(o.surface3,n.under),M(o.ink,n.line),M(i?"#f8fafc":o.ink,n.boundary),M(o.blue,n.classes[0]),M(o.orange,n.classes[1]),M(o.muted,n.stem),M(o.surface3,n.plate),M(o.muted,n.muted),k(o.muted,n.label),k(o.surface2,A.halo),A.halo[3]=.9,s.rim.fill(0),d.rim.fill(0),D(),at(),v=!0}function G(){let{history:o}=r,i=o.xs.length;for(;i>0&&o.xs[i-1]>_;)i-=1;e.send({type:"progress",epoch:r.epoch,loss:o.ys[o.ys.length-1],accuracy:ot(r.net,r.points),xs:o.xs.slice(i),ys:o.ys.slice(i),cleared:F}),_=o.xs[o.xs.length-1],F=!1,z=0}function st(o){let i=11*e.ratio,c=-h-.1,l=n.label;w.clear(),w.text("p",c,b+y+.26,-h-.1,i*1.1,l,.5,-.36,1),w.text("1",c,b+y,-h-.1,i,l,1,-.36,1),w.text("0.5",c,b+y/2,-h-.1,i,l,1,-.36,1),w.text("0",c,b,-h-.1,i,l,1,-.36,1),A.screenWidth=o}return B(),$(),{drawsFloor:!0,state:r.snapshot,gpu(){P={sheet:V(t,Z(96)),program:e.program({vertex:ft,fragment:ht,shadow:!0})},[s,d,x].forEach(o=>o.gpu()),f.gpu(),p.gpu(),v=!0},theme:$,message(o){switch(o.type){case"config":O(o);break;case"units":E=o.on;break;case"run":W(o.running);break;default:}v=!0},update(o){g&&(g=r.advance(o*1e3),v=!0,g||(e.send({type:"running",running:!1}),G())),z+=o,v&&(B(),e.shadowsMoved(),(z>=R||F)&&G());let i=v;return v=!1,g||i},draw(o){if(!P)return;let i=o==="shadow",c=i?P.program.shadow:P.program.color,l=c.uniforms;t.useProgram(c.program),t.uniform4fv(l.uUnits,a),t.uniform1f(l.uBias,r.net.params[4*r.net.hidden]),t.uniform1i(l.uCount,r.net.hidden),t.uniform1i(l.uActivation,dt[r.activation]),i||(t.uniform3fv(l.uNeutral,n.neutral),t.uniform3fv(l.uZero,n.zero),t.uniform3fv(l.uOne,n.one),t.uniform3fv(l.uUnder,n.under),t.uniform3fv(l.uLine,n.line),t.uniform3fv(l.uBoundary,n.boundary),t.uniform1f(l.uGlow,e.dark?2.2:0),t.uniform1i(l.uShowUnits,E?1:0)),t.disable(t.CULL_FACE),X(t,P.sheet),t.enable(t.CULL_FACE),x.draw(o),s.draw(o),d.draw(o),!i&&(e.drawFloor(),f.draw(),p.draw(),t.depthFunc(t.GREATER),t.depthMask(!1),t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),s.draw(o,.28),t.disable(t.BLEND),t.depthMask(!0),t.depthFunc(t.LEQUAL))},overlay(o,i){st(o),A.screenHeight=i,w.draw(A)},resize(){v=!0}}}export{Ft as camera,mt as default};
