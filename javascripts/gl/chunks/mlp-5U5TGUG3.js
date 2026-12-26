import{a as H}from"./chunk-YRRM3SPI.js";import{a as T}from"./chunk-MQ6QIYLF.js";import{a as C}from"./chunk-DMPXFHIU.js";import{C as Z,j as F,k,s as V,t as X,y as N,z as Y}from"./chunk-VUQCYYFU.js";var tt={relu:{f:e=>e>0?e:0,df:e=>e>0?1:0},tanh:{f:Math.tanh,df:e=>1-Math.tanh(e)**2},sigmoid:{f:e=>1/(1+Math.exp(-e)),df:e=>{let l=1/(1+Math.exp(-e));return l*(1-l)}},step:{f:e=>e>0?1:0,df:()=>0}},it=.03,U=4e3,K=240,lt=e=>1/(1+Math.exp(-e));function Q(e,l){let t=T(l),n=[];if(e==="xor")[[-.5,-.5,0],[.5,.5,0],[-.5,.5,1],[.5,-.5,1]].forEach(([a,r,i])=>{for(let u=0;u<25;u++)n.push({x:a+.18*t.normal(),y:r+.18*t.normal(),label:i})});else if(e==="circle")for(let a=0;a<100;a++){let r=a%2===0,i=r?.35*Math.sqrt(t()):.62+.3*t(),u=2*Math.PI*t();n.push({x:i*Math.cos(u),y:i*Math.sin(u),label:r?1:0})}else for(let a=0;a<100;a++){let r=a%2===0,i=Math.PI*t(),u=r?Math.cos(i)-.5:.5-Math.cos(i),m=r?Math.sin(i)-.25:.25-Math.sin(i);n.push({x:.8*u+.06*t.normal(),y:.8*m+.06*t.normal(),label:r?1:0})}return n}function ct(e,l,t){let n=e*4+1,a=new Float64Array(n),r=Math.sqrt(l==="relu"?6/2:6/(2+e)),i=Math.sqrt(6/(e+1));for(let u=0;u<e;u++)a[2*u]=(2*t()-1)*r,a[2*u+1]=(2*t()-1)*r,a[3*e+u]=(2*t()-1)*i;return{hidden:e,activation:l,params:a,m:new Float64Array(n),v:new Float64Array(n),t:0}}function et(e,l,t,n){let{hidden:a,params:r}=e,i=tt[e.activation].f,u=r[4*a];for(let m=0;m<a;m++){let g=r[2*m]*l+r[2*m+1]*t+r[2*a+m],p=i(g);n&&(n[m]=g),u+=r[3*a+m]*p}return lt(u)}function J(e,l,t,n){let{hidden:a,params:r}=e,{f:i,df:u}=tt[e.activation],m=0;t.fill(0);for(let p=0;p<l.length;p++){let y=l[p],A=et(e,y.x,y.y,n),b=1e-12;m-=y.label?Math.log(A+b):Math.log(1-A+b);let z=A-y.label;t[4*a]+=z;for(let v=0;v<a;v++){let L=i(n[v]),M=z*r[3*a+v]*u(n[v]);t[3*a+v]+=z*L,t[2*v]+=M*y.x,t[2*v+1]+=M*y.y,t[2*a+v]+=M}}let g=l.length||1;for(let p=0;p<t.length;p++)t[p]/=g;return m/g}function ut(e,l,t,n=.9,a=.999,r=1e-8){e.t+=1;for(let i=0;i<e.params.length;i++){e.m[i]=n*e.m[i]+(1-n)*l[i],e.v[i]=a*e.v[i]+(1-a)*l[i]*l[i];let u=e.m[i]/(1-n**e.t),m=e.v[i]/(1-a**e.t);e.params[i]-=t*u/(Math.sqrt(m)+r)}}function ot(e,l){let t=0;for(let n=0;n<l.length;n++)(et(e,l[n].x,l[n].y)>=.5?1:0)===l[n].label&&(t+=1);return t/(l.length||1)}function rt(){let e=null,l=null,t={kind:"xor",hidden:4,activation:"tanh",seed:1,points:Q("xor",3),net:null,epoch:0,history:{xs:[],ys:[]},owed:0,reset:a,train:r,advance:i,setData(u){t.kind=u,t.points=Q(u,3),a()}};function n(){return J(t.net,t.points,e,l)}function a(){t.net=ct(t.hidden,t.activation,T(1e3+t.seed*31+t.hidden)),e=new Float64Array(t.net.params.length),l=new Float64Array(t.hidden),t.epoch=0,t.owed=0,t.history.xs.length=0,t.history.ys.length=0,t.history.xs.push(0),t.history.ys.push(n())}function r(){J(t.net,t.points,e,l),ut(t.net,e,it),t.epoch+=1,t.epoch%10===0&&(t.history.xs.push(t.epoch),t.history.ys.push(n()))}function i(u){for(t.owed=Math.min(K,t.owed+u/1e3*K);t.owed>=1&&t.epoch<U;)t.owed-=1,r();return t.epoch<U}return a(),t}var d=1.35,w=1.15,x=.02,ft={relu:0,tanh:1,sigmoid:2},R=.05,Ft={target:[0,.4,0],points:[[-d,-.06,-d],[d,-.06,-d],[-d,-.06,d],[d,-.06,d],[-d,w+.1,-d],[d,w+.1,-d],[-d,w+.1,d],[d,w+.1,d]],margin:.92,azimuth:-.62,elevation:.52,minElevation:-.1,sway:.16,period:30},nt=`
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
`,dt=`${nt}
layout(location = 0) in vec3 aPosition;
out vec2 vInput;
out vec3 vWorld;
void main() {
vec2 x = vec2(aPosition.x, -aPosition.z) * ${d};
vec2 gradient;
float p = network(x, gradient);
vec3 world = vec3(x.x, ${x} + p * ${w}, -x.y);
vInput = x;
vWorld = world;
#ifdef SHADOW
gl_Position = uLightViewProj * vec4(world, 1.0);
#else
gl_Position = uViewProj * vec4(world, 1.0);
#endif
}
`,ht=`${nt}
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

vec3 n = normalize(vec3(-${w} * gradient.x, 1.0, ${w} * gradient.y));
vec3 v = normalize(uCamera.xyz - vWorld);
bool under = !gl_FrontFacing;
if (under) {
n = -n;
}
float t = abs(2.0 * p - 1.0);
vec3 tint = toLinear(mix(uNeutral, p < 0.5 ? uZero : uOne, t * 0.85));
alongX = dFdx(vInput);
alongY = dFdy(vInput);


float drawn = (vWorld.y - ${x}) / ${w};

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
`;function mt(e,l){let{gl:t}=e,n=rt(),a=new Float32Array(32),r={neutral:new Float32Array(3),zero:new Float32Array(3),one:new Float32Array(3),under:new Float32Array(3),line:new Float32Array(3),boundary:new Float32Array(3),classes:[new Float32Array(3),new Float32Array(3)],stem:new Float32Array(3),plate:new Float32Array(3),muted:new Float32Array(3),label:new Float32Array(3)},i=C(e,Y(1,20,12),100),u=C(e,N(1,1,1,.22,2),100),m=H(e,100),g=C(e,N(1,1,1,.02,3),1),p=H(e,16),y=e.text.batch(32),A={world:!1,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:.16},b=!!(l&&l.running),z=!1,v=!0,L=R,M=!0,_=0,P=null;e.floor.height=-.06,e.floor.footprint=[0,0,d+.08,d+.08],e.floor.contact=.45,e.floor.reach=.3,e.floor.pool=3.4,e.floor.shadowReach=1.6,e.bounds.center=[0,.5,0],e.bounds.radius=2.4,l&&l.config&&O(l.config);function O({kind:o,hidden:s,activation:f}){n.hidden=s,n.activation=f,o!==n.kind?n.setData(o):n.reset(),W()}function W(){b=!1,M=!0,_=0,L=R,D(),v=!0}function B(){let{hidden:o,params:s}=n.net;a.fill(0);for(let f=0;f<o;f++)a[4*f]=s[2*f],a[4*f+1]=s[2*f+1],a[4*f+2]=s[2*o+f],a[4*f+3]=s[3*o+f]}function D(){let[o,s]=r.classes,f=0,c=0;n.points.forEach(h=>{h.label?(u.set(c,h.x,x+w,-h.y,.5,.042,.042,.042,0,s[0],s[1],s[2],.35),m.set(c,h.x,0,-h.y,h.x,x+w-.04,-h.y,1,r.stem[0],r.stem[1],r.stem[2],.55),c+=1):(i.set(f,h.x,.045,-h.y,0,.045,.045,.045,0,o[0],o[1],o[2],.3),f+=1)}),i.count=f,u.count=c,m.count=c,g.set(0,0,-.03,0,0,d+.08,.03,d+.08,0,r.plate[0],r.plate[1],r.plate[2],.62),g.count=1}function at(){let[o,s,f]=r.muted,c=x+w/2,h=d+.02,S=-d-.1,j=-d-.1,E=0;p.set(E++,-h,c,-h,h,c,-h,1.2,o,s,f,.5),p.set(E++,h,c,-h,h,c,h,1.2,o,s,f,.5),p.set(E++,h,c,h,-h,c,h,1.2,o,s,f,.5),p.set(E++,-h,c,h,-h,c,-h,1.2,o,s,f,.5),p.set(E++,S,0,j,S,x+w,j,1.5,o,s,f,.8);for(let I=0;I<=2;I++){let q=x+w*I/2;p.set(E++,S-.05,q,j,S+.05,q,j,1.5,o,s,f,.8)}p.count=E}function $(){let o=e.colors,s=e.dark;k(o.neutral,r.neutral),k(o.blue,r.zero),k(o.orange,r.one),F(o.surface3,r.under),F(o.ink,r.line),F(s?"#f8fafc":o.ink,r.boundary),F(o.blue,r.classes[0]),F(o.orange,r.classes[1]),F(o.muted,r.stem),F(o.surface3,r.plate),F(o.muted,r.muted),k(o.muted,r.label),k(o.surface2,A.halo),A.halo[3]=.9,i.rim.fill(0),u.rim.fill(0),D(),at(),v=!0}function G(){let{history:o}=n,s=o.xs.length;for(;s>0&&o.xs[s-1]>_;)s-=1;e.send({type:"progress",epoch:n.epoch,loss:o.ys[o.ys.length-1],accuracy:ot(n.net,n.points),xs:o.xs.slice(s),ys:o.ys.slice(s),cleared:M}),_=o.xs.length?o.xs[o.xs.length-1]:0,M=!1,L=0}function st(o){let s=11*e.ratio,f=-d-.1,c=r.label;y.clear(),y.text("p",f,x+w+.26,-d-.1,s*1.1,c,.5,-.36,1),y.text("1",f,x+w,-d-.1,s,c,1,-.36,1),y.text("0.5",f,x+w/2,-d-.1,s,c,1,-.36,1),y.text("0",f,x,-d-.1,s,c,1,-.36,1),A.screenWidth=o}return B(),$(),{gpu(){P={sheet:V(t,Z(96)),program:e.program({vertex:dt,fragment:ht,shadow:!0})},[i,u,g].forEach(o=>o.gpu()),p.gpu(),m.gpu(),v=!0},theme:$,message(o){switch(o.type){case"config":O(o);break;case"reseed":n.seed+=1,n.reset(),W();break;case"units":z=o.on;break;case"run":b=o.running&&n.epoch<U,n.owed=0;break;default:}v=!0},update(o){b&&(b=n.advance(o*1e3),v=!0,b||(e.send({type:"running",running:!1}),G())),L+=o,v&&(B(),e.shadowsMoved(),(L>=R||M)&&G());let s=v;return v=!1,b||s},draw(o){if(!P)return;let s=o==="shadow",f=s?P.program.shadow:P.program.color,c=f.uniforms;t.useProgram(f.program),t.uniform4fv(c.uUnits,a),t.uniform1f(c.uBias,n.net.params[4*n.net.hidden]),t.uniform1i(c.uCount,n.net.hidden),t.uniform1i(c.uActivation,ft[n.activation]),s||(t.uniform3fv(c.uNeutral,r.neutral),t.uniform3fv(c.uZero,r.zero),t.uniform3fv(c.uOne,r.one),t.uniform3fv(c.uUnder,r.under),t.uniform3fv(c.uLine,r.line),t.uniform3fv(c.uBoundary,r.boundary),t.uniform1f(c.uGlow,e.dark?2.2:0),t.uniform1i(c.uShowUnits,z?1:0)),t.disable(t.CULL_FACE),X(t,P.sheet),t.enable(t.CULL_FACE),g.draw(o),i.draw(o),u.draw(o),!s&&(p.draw(),m.draw(),t.depthFunc(t.GREATER),t.depthMask(!1),t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),i.draw(o,.28),t.disable(t.BLEND),t.depthMask(!0),t.depthFunc(t.LEQUAL))},overlay(o,s){st(o),A.screenHeight=s,y.draw(A)},resize(){v=!0}}}export{Ft as camera,mt as default};
