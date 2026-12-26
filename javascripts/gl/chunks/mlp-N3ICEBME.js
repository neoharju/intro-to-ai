import{a as _}from"./chunk-MQ6QIYLF.js";import{a as N}from"./chunk-LXYMF7LE.js";import{a as j}from"./chunk-OMBG3Y43.js";import{C as Z,i as M,j as L,t as V,u as X,y as I,z as Y}from"./chunk-ORAVNI2I.js";var J={relu:{f:e=>e>0?e:0,df:e=>e>0?1:0},tanh:{f:Math.tanh,df:e=>1-Math.tanh(e)**2},sigmoid:{f:e=>1/(1+Math.exp(-e)),df:e=>{let c=1/(1+Math.exp(-e));return c*(1-c)}},step:{f:e=>e>0?1:0,df:()=>0}},st=.03,C=4e3,it=240,lt=e=>1/(1+Math.exp(-e));function K(e,c){let t=_(c),r=[];if(e==="xor")[[-.5,-.5,0],[.5,.5,0],[-.5,.5,1],[.5,-.5,1]].forEach(([a,n,s])=>{for(let f=0;f<25;f++)r.push({x:a+.18*t.normal(),y:n+.18*t.normal(),label:s})});else if(e==="circle")for(let a=0;a<100;a++){let n=a%2===0,s=n?.35*Math.sqrt(t()):.62+.3*t(),f=2*Math.PI*t();r.push({x:s*Math.cos(f),y:s*Math.sin(f),label:n?1:0})}else for(let a=0;a<100;a++){let n=a%2===0,s=Math.PI*t(),f=n?Math.cos(s)-.5:.5-Math.cos(s),m=n?Math.sin(s)-.25:.25-Math.sin(s);r.push({x:.8*f+.06*t.normal(),y:.8*m+.06*t.normal(),label:n?1:0})}return r}function ct(e,c,t){let r=e*4+1,a=new Float64Array(r),n=Math.sqrt(c==="relu"?6/2:6/(2+e)),s=Math.sqrt(6/(e+1));for(let f=0;f<e;f++)a[2*f]=(2*t()-1)*n,a[2*f+1]=(2*t()-1)*n,a[3*e+f]=(2*t()-1)*s;return{hidden:e,activation:c,params:a,m:new Float64Array(r),v:new Float64Array(r),t:0}}function tt(e,c,t,r){let{hidden:a,params:n}=e,s=J[e.activation].f,f=n[4*a];for(let m=0;m<a;m++){let y=n[2*m]*c+n[2*m+1]*t+n[2*a+m],d=s(y);r&&(r[m]=y),f+=n[3*a+m]*d}return lt(f)}function Q(e,c,t,r){let{hidden:a,params:n}=e,{f:s,df:f}=J[e.activation],m=0;t.fill(0);for(let d=0;d<c.length;d++){let v=c[d],b=tt(e,v.x,v.y,r),g=1e-12;m-=v.label?Math.log(b+g):Math.log(1-b+g);let E=b-v.label;t[4*a]+=E;for(let w=0;w<a;w++){let z=s(r[w]),F=E*n[3*a+w]*f(r[w]);t[3*a+w]+=E*z,t[2*w]+=F*v.x,t[2*w+1]+=F*v.y,t[2*a+w]+=F}}let y=c.length||1;for(let d=0;d<t.length;d++)t[d]/=y;return m/y}function ut(e,c,t,r=.9,a=.999,n=1e-8){e.t+=1;for(let s=0;s<e.params.length;s++){e.m[s]=r*e.m[s]+(1-r)*c[s],e.v[s]=a*e.v[s]+(1-a)*c[s]*c[s];let f=e.m[s]/(1-r**e.t),m=e.v[s]/(1-a**e.t);e.params[s]-=t*f/(Math.sqrt(m)+n)}}function et(e,c){let t=0;for(let r=0;r<c.length;r++)(tt(e,c[r].x,c[r].y)>=.5?1:0)===c[r].label&&(t+=1);return t/(c.length||1)}function ot(){let e=null,c=null,t={kind:"xor",hidden:4,activation:"tanh",seed:1,points:K("xor",3),net:null,epoch:0,history:{xs:[],ys:[]},owed:0,reset:f,train:m,advance:y,snapshot:r,resume:a,setData(d){t.kind=d,t.points=K(d,3),f()}};function r(){let{kind:d,hidden:v,activation:b,seed:g,points:E,net:w,epoch:z,history:F}=t;return{kind:d,hidden:v,activation:b,seed:g,points:E,net:w,epoch:z,history:F}}function a(d){return!d||["kind","hidden","activation","seed"].some(v=>d[v]!==t[v])?!1:(Object.assign(t,d,{owed:0}),n(),!0)}function n(){e=new Float64Array(t.net.params.length),c=new Float64Array(t.hidden)}function s(){return Q(t.net,t.points,e,c)}function f(){t.net=ct(t.hidden,t.activation,_(1e3+t.seed*31+t.hidden)),n(),t.epoch=0,t.owed=0,t.history.xs.length=0,t.history.ys.length=0,t.history.xs.push(0),t.history.ys.push(s())}function m(){Q(t.net,t.points,e,c),ut(t.net,e,st),t.epoch+=1,t.epoch%10===0&&(t.history.xs.push(t.epoch),t.history.ys.push(s()))}function y(d){for(t.owed=Math.min(30,t.owed+d/1e3*it);t.owed>=1&&t.epoch<C;)t.owed-=1,m();return t.epoch<C}return f(),t}var h=1.35,x=1.15,A=.02,ft={relu:0,tanh:1,sigmoid:2},R=.05,Ft={target:[0,.4,0],points:[[-h,-.06,-h],[h,-.06,-h],[-h,-.06,h],[h,-.06,h],[-h,x+.1,-h],[h,x+.1,-h],[-h,x+.1,h],[h,x+.1,h]],margin:.92,azimuth:-.62,elevation:.52,minElevation:-.1,sway:.16,period:30},nt=`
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

// The network's output at a point of the input plane, and its gradient there.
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
  vec2 x = vec2(aPosition.x, -aPosition.z) * ${h};
  vec2 gradient;
  float p = network(x, gradient);
  vec3 world = vec3(x.x, ${A} + p * ${x}, -x.y);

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

// How the input changes from one pixel to the next, across and down the screen (the input is interpolated
// linearly, so this is smooth).
vec2 alongX;
vec2 alongY;

// The rate of change of a function on the screen, per pixel, from its exact gradient in the input plane.
float onScreen(vec2 gradient) {
  return max(length(vec2(dot(gradient, alongX), dot(gradient, alongY))), 1e-6);
}

// A line about width pixels wide where f crosses 0: |f| over its rate of change on the screen is the distance to
// the line in pixels, the same all along it (fwidth(f) varies from one block of pixels to the next), and right on
// steep, foreshortened slopes too.
float line(float f, vec2 gradient, float width) {
  return 1.0 - smoothstep(width * 0.5 - 0.5, width * 0.5 + 0.5, abs(f) / onScreen(gradient));
}

// The same for a function interpolated across each triangle (its rate of change on the screen is exact there).
float flatLine(float f, float width) {
  float rate = max(length(vec2(dFdx(f), dFdy(f))), 1e-6);
  return 1.0 - smoothstep(width * 0.5 - 0.5, width * 0.5 + 0.5, abs(f) / rate);
}

void main() {
  vec2 gradient;
  float p = network(vInput, gradient);
  // The normal of the surface y = LIFT + H p(x, -z), from the exact gradient.
  vec3 n = normalize(vec3(-${x} * gradient.x, 1.0, ${x} * gradient.y));
  vec3 v = normalize(uCamera.xyz - vWorld);
  bool under = !gl_FrontFacing;

  if (under) {
    n = -n;
  }

  float t = abs(2.0 * p - 1.0);
  vec3 tint = toLinear(mix(uNeutral, p < 0.5 ? uZero : uOne, t * 0.85));

  alongX = dFdx(vInput);
  alongY = dFdy(vInput);

  // The height of the surface as it is drawn, as a value of p: the contours and the boundary are where this crosses
  // their heights, so they lie on the drawn surface even where its triangles cut corners of the true one.
  float drawn = (vWorld.y - ${A}) / ${x};

  // Contour lines every 0.1 of p, faint, and fading out where they would crowd (closer than 7 pixels).
  float tenth = drawn * 10.0;
  float spacing = 0.1 / max(length(vec2(dFdx(drawn), dFdy(drawn))), 1e-6);
  float contour = flatLine((fract(tenth + 0.5) - 0.5) * 0.1, 1.0) * 0.2 * smoothstep(7.0, 14.0, spacing);
  Material m;

  m.albedo = under ? uUnder : tint * (1.0 - contour);
  // Specular antialiasing: where the normal turns a lot within a pixel (the creases of a saturated unit), the
  // highlight is widened, so that it does not sparkle.
  vec3 dx = dFdx(n);
  vec3 dy = dFdy(n);
  float spread = min(0.5 * (dot(dx, dx) + dot(dy, dy)), 0.3);
  m.roughness = sqrt((under ? 0.49 : 0.18) + spread);
  m.metalness = 0.0;
  m.emissive = vec3(0.0);
  m.ao = 1.0;

  // The line of each hidden unit, where it changes sign.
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

  // The decision boundary: where the surface crosses one half.
  float boundary = flatLine(drawn - 0.5, 2.6);

  m.albedo = mix(m.albedo, uBoundary, boundary);
  m.emissive = uBoundary * boundary * uGlow;

  writeColor(shade(m, vWorld, n, v, shadowAt(vWorld, n)), 1.0);
}
`;function pt(e,c){let{gl:t}=e,r=ot(),a=new Float32Array(32),n={neutral:new Float32Array(3),zero:new Float32Array(3),one:new Float32Array(3),under:new Float32Array(3),line:new Float32Array(3),boundary:new Float32Array(3),classes:[new Float32Array(3),new Float32Array(3)],stem:new Float32Array(3),plate:new Float32Array(3),muted:new Float32Array(3),label:new Float32Array(3)},s=j(e,Y(1,20,12),100),f=j(e,I(1,1,1,.22,2),100),m=N(e,100),y=j(e,I(1,1,1,.02,3),1),d=N(e,16),v=e.text.batch(32),b={world:!1,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:.16},g=!1,E=c.units,w=!0,z=R,F=!0,U=-1,T=null;e.floor.height=-.06,e.floor.footprint=[0,0,h+.08,h+.08],e.floor.contact=.45,e.floor.reach=.3,e.floor.pool=3.4,e.floor.shadowReach=1.6,e.bounds.center=[0,.5,0],e.bounds.radius=2.4,O(c.config),r.resume(c.state),W(c.running);function O({kind:o,hidden:i,activation:u,seed:l}){r.hidden=i,r.activation=u,r.seed=l,r.setData(o),g=!1,F=!0,U=-1,z=R,D(),w=!0}function W(o){g=o&&r.epoch<C,r.owed=0,o&&!g&&e.send({type:"running",running:!1})}function B(){let{hidden:o,params:i}=r.net;a.fill(0);for(let u=0;u<o;u++)a[4*u]=i[2*u],a[4*u+1]=i[2*u+1],a[4*u+2]=i[2*o+u],a[4*u+3]=i[3*o+u]}function D(){let[o,i]=n.classes,u=0,l=0;r.points.forEach(p=>{p.label?(f.set(l,p.x,A+x,-p.y,.5,.042,.042,.042,0,i[0],i[1],i[2],.35),m.set(l,p.x,0,-p.y,p.x,A+x-.04,-p.y,1,n.stem[0],n.stem[1],n.stem[2],.55),l+=1):(s.set(u,p.x,.045,-p.y,0,.045,.045,.045,0,o[0],o[1],o[2],.3),u+=1)}),s.count=u,f.count=l,m.count=l,y.set(0,0,-.03,0,0,h+.08,.03,h+.08,0,n.plate[0],n.plate[1],n.plate[2],.62),y.count=1}function rt(){let[o,i,u]=n.muted,l=A+x/2,p=h+.02,P=-h-.1,S=-h-.1,k=0;d.set(k++,-p,l,-p,p,l,-p,1.2,o,i,u,.5),d.set(k++,p,l,-p,p,l,p,1.2,o,i,u,.5),d.set(k++,p,l,p,-p,l,p,1.2,o,i,u,.5),d.set(k++,-p,l,p,-p,l,-p,1.2,o,i,u,.5),d.set(k++,P,0,S,P,A+x,S,1.5,o,i,u,.8);for(let H=0;H<=2;H++){let q=A+x*H/2;d.set(k++,P-.05,q,S,P+.05,q,S,1.5,o,i,u,.8)}d.count=k}function $(){let o=e.colors,i=e.dark;L(o.neutral,n.neutral),L(o.blue,n.zero),L(o.orange,n.one),M(o.surface3,n.under),M(o.ink,n.line),M(i?"#f8fafc":o.ink,n.boundary),M(o.blue,n.classes[0]),M(o.orange,n.classes[1]),M(o.muted,n.stem),M(o.surface3,n.plate),M(o.muted,n.muted),L(o.muted,n.label),L(o.surface2,b.halo),b.halo[3]=.9,s.rim.fill(0),f.rim.fill(0),D(),rt(),w=!0}function G(){let{history:o}=r,i=o.xs.length;for(;i>0&&o.xs[i-1]>U;)i-=1;e.send({type:"progress",epoch:r.epoch,loss:o.ys[o.ys.length-1],accuracy:et(r.net,r.points),xs:o.xs.slice(i),ys:o.ys.slice(i),cleared:F}),U=o.xs[o.xs.length-1],F=!1,z=0}function at(o){let i=11*e.ratio,u=-h-.1,l=n.label;v.clear(),v.text("p",u,A+x+.26,-h-.1,i*1.1,l,.5,-.36,1),v.text("1",u,A+x,-h-.1,i,l,1,-.36,1),v.text("0.5",u,A+x/2,-h-.1,i,l,1,-.36,1),v.text("0",u,A,-h-.1,i,l,1,-.36,1),b.screenWidth=o}return B(),$(),{drawsFloor:!0,state:r.snapshot,gpu(){T={sheet:V(t,Z(96)),program:e.program({vertex:dt,fragment:ht,shadow:!0})},[s,f,y].forEach(o=>o.gpu()),d.gpu(),m.gpu(),w=!0},theme:$,message(o){switch(o.type){case"config":O(o);break;case"units":E=o.on;break;case"run":W(o.running);break;default:}w=!0},update(o){g&&(g=r.advance(o*1e3),w=!0,g||(e.send({type:"running",running:!1}),G())),z+=o,w&&(B(),e.shadowsMoved(),(z>=R||F)&&G());let i=w;return w=!1,g||i},draw(o){if(!T)return;let i=o==="shadow",u=i?T.program.shadow:T.program.color,l=u.uniforms;t.useProgram(u.program),t.uniform4fv(l.uUnits,a),t.uniform1f(l.uBias,r.net.params[4*r.net.hidden]),t.uniform1i(l.uCount,r.net.hidden),t.uniform1i(l.uActivation,ft[r.activation]),i||(t.uniform3fv(l.uNeutral,n.neutral),t.uniform3fv(l.uZero,n.zero),t.uniform3fv(l.uOne,n.one),t.uniform3fv(l.uUnder,n.under),t.uniform3fv(l.uLine,n.line),t.uniform3fv(l.uBoundary,n.boundary),t.uniform1f(l.uGlow,e.dark?2.2:0),t.uniform1i(l.uShowUnits,E?1:0)),t.disable(t.CULL_FACE),X(t,T.sheet),t.enable(t.CULL_FACE),y.draw(o),s.draw(o),f.draw(o),!i&&(e.drawFloor(),d.draw(),m.draw(),t.depthFunc(t.GREATER),t.depthMask(!1),t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),s.draw(o,.28),t.disable(t.BLEND),t.depthMask(!0),t.depthFunc(t.LEQUAL))},overlay(o,i){at(o),b.screenHeight=i,v.draw(b)},resize(){w=!0}}}export{Ft as camera,pt as default};
