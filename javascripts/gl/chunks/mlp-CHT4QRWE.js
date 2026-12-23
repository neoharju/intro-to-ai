import{a as _}from"./chunk-MQ6QIYLF.js";import{a as N}from"./chunk-5WB5TGEG.js";import{a as C}from"./chunk-AHCYNBSM.js";import{A as Z,i as F,j as k,r as V,s as X,w as I,x as Y}from"./chunk-76NCFRHC.js";var J={relu:{f:e=>e>0?e:0,df:e=>e>0?1:0},tanh:{f:Math.tanh,df:e=>1-Math.tanh(e)**2},sigmoid:{f:e=>1/(1+Math.exp(-e)),df:e=>{let l=1/(1+Math.exp(-e));return l*(1-l)}},step:{f:e=>e>0?1:0,df:()=>0}},st=.03,j=4e3,it=240,lt=e=>1/(1+Math.exp(-e));function K(e,l){let t=_(l),r=[];if(e==="xor")[[-.5,-.5,0],[.5,.5,0],[-.5,.5,1],[.5,-.5,1]].forEach(([a,n,i])=>{for(let u=0;u<25;u++)r.push({x:a+.18*t.normal(),y:n+.18*t.normal(),label:i})});else if(e==="circle")for(let a=0;a<100;a++){let n=a%2===0,i=n?.35*Math.sqrt(t()):.62+.3*t(),u=2*Math.PI*t();r.push({x:i*Math.cos(u),y:i*Math.sin(u),label:n?1:0})}else for(let a=0;a<100;a++){let n=a%2===0,i=Math.PI*t(),u=n?Math.cos(i)-.5:.5-Math.cos(i),p=n?Math.sin(i)-.25:.25-Math.sin(i);r.push({x:.8*u+.06*t.normal(),y:.8*p+.06*t.normal(),label:n?1:0})}return r}function ct(e,l,t){let r=e*4+1,a=new Float64Array(r),n=Math.sqrt(l==="relu"?6/2:6/(2+e)),i=Math.sqrt(6/(e+1));for(let u=0;u<e;u++)a[2*u]=(2*t()-1)*n,a[2*u+1]=(2*t()-1)*n,a[3*e+u]=(2*t()-1)*i;return{hidden:e,activation:l,params:a,m:new Float64Array(r),v:new Float64Array(r),t:0}}function tt(e,l,t,r){let{hidden:a,params:n}=e,i=J[e.activation].f,u=n[4*a];for(let p=0;p<a;p++){let g=n[2*p]*l+n[2*p+1]*t+n[2*a+p],m=i(g);r&&(r[p]=g),u+=n[3*a+p]*m}return lt(u)}function Q(e,l,t,r){let{hidden:a,params:n}=e,{f:i,df:u}=J[e.activation],p=0;t.fill(0);for(let m=0;m<l.length;m++){let v=l[m],b=tt(e,v.x,v.y,r),A=1e-12;p-=v.label?Math.log(b+A):Math.log(1-b+A);let z=b-v.label;t[4*a]+=z;for(let w=0;w<a;w++){let L=i(r[w]),M=z*n[3*a+w]*u(r[w]);t[3*a+w]+=z*L,t[2*w]+=M*v.x,t[2*w+1]+=M*v.y,t[2*a+w]+=M}}let g=l.length||1;for(let m=0;m<t.length;m++)t[m]/=g;return p/g}function ut(e,l,t,r=.9,a=.999,n=1e-8){e.t+=1;for(let i=0;i<e.params.length;i++){e.m[i]=r*e.m[i]+(1-r)*l[i],e.v[i]=a*e.v[i]+(1-a)*l[i]*l[i];let u=e.m[i]/(1-r**e.t),p=e.v[i]/(1-a**e.t);e.params[i]-=t*u/(Math.sqrt(p)+n)}}function et(e,l){let t=0;for(let r=0;r<l.length;r++)(tt(e,l[r].x,l[r].y)>=.5?1:0)===l[r].label&&(t+=1);return t/(l.length||1)}function ot(){let e=null,l=null,t={kind:"xor",hidden:4,activation:"tanh",seed:1,points:K("xor",3),net:null,epoch:0,history:{xs:[],ys:[]},owed:0,reset:a,train:n,advance:i,setData(u){t.kind=u,t.points=K(u,3),a()}};function r(){return Q(t.net,t.points,e,l)}function a(){t.net=ct(t.hidden,t.activation,_(1e3+t.seed*31+t.hidden)),e=new Float64Array(t.net.params.length),l=new Float64Array(t.hidden),t.epoch=0,t.owed=0,t.history.xs.length=0,t.history.ys.length=0,t.history.xs.push(0),t.history.ys.push(r())}function n(){Q(t.net,t.points,e,l),ut(t.net,e,st),t.epoch+=1,t.epoch%10===0&&(t.history.xs.push(t.epoch),t.history.ys.push(r()))}function i(u){for(t.owed=Math.min(30,t.owed+u/1e3*it);t.owed>=1&&t.epoch<j;)t.owed-=1,n();return t.epoch<j}return a(),t}var d=1.35,x=1.15,y=.02,ft={relu:0,tanh:1,sigmoid:2},R=.05,Ft={target:[0,.4,0],points:[[-d,-.06,-d],[d,-.06,-d],[-d,-.06,d],[d,-.06,d],[-d,x+.1,-d],[d,x+.1,-d],[-d,x+.1,d],[d,x+.1,d]],margin:.92,azimuth:-.62,elevation:.52,minElevation:-.1,sway:.16,period:30},nt=`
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
  vec2 x = vec2(aPosition.x, -aPosition.z) * ${d};
  vec2 gradient;
  float p = network(x, gradient);
  vec3 world = vec3(x.x, ${y} + p * ${x}, -x.y);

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
  float drawn = (vWorld.y - ${y}) / ${x};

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
`;function pt(e,l){let{gl:t}=e,r=ot(),a=new Float32Array(32),n={neutral:new Float32Array(3),zero:new Float32Array(3),one:new Float32Array(3),under:new Float32Array(3),line:new Float32Array(3),boundary:new Float32Array(3),classes:[new Float32Array(3),new Float32Array(3)],stem:new Float32Array(3),plate:new Float32Array(3),muted:new Float32Array(3),label:new Float32Array(3)},i=C(e,Y(1,20,12),100),u=C(e,I(1,1,1,.22,2),100),p=N(e,100),g=C(e,I(1,1,1,.02,3),1),m=N(e,16),v=e.text.batch(32),b={world:!1,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:.16},A=!!(l&&l.running),z=!1,w=!0,L=R,M=!0,U=0,T=null;e.floor.height=-.06,e.floor.footprint=[0,0,d+.08,d+.08],e.floor.contact=.45,e.floor.reach=.3,e.floor.pool=3.4,e.floor.shadowReach=1.6,e.bounds.center=[0,.5,0],e.bounds.radius=2.4,l&&l.config&&O(l.config);function O({kind:o,hidden:s,activation:f}){r.hidden=s,r.activation=f,o!==r.kind?r.setData(o):r.reset(),W()}function W(){A=!1,M=!0,U=0,L=R,D(),w=!0}function B(){let{hidden:o,params:s}=r.net;a.fill(0);for(let f=0;f<o;f++)a[4*f]=s[2*f],a[4*f+1]=s[2*f+1],a[4*f+2]=s[2*o+f],a[4*f+3]=s[3*o+f]}function D(){let[o,s]=n.classes,f=0,c=0;r.points.forEach(h=>{h.label?(u.set(c,h.x,y+x,-h.y,.5,.042,.042,.042,0,s[0],s[1],s[2],.35),p.set(c,h.x,0,-h.y,h.x,y+x-.04,-h.y,1,n.stem[0],n.stem[1],n.stem[2],.55),c+=1):(i.set(f,h.x,.045,-h.y,0,.045,.045,.045,0,o[0],o[1],o[2],.3),f+=1)}),i.count=f,u.count=c,p.count=c,g.set(0,0,-.03,0,0,d+.08,.03,d+.08,0,n.plate[0],n.plate[1],n.plate[2],.62),g.count=1}function rt(){let[o,s,f]=n.muted,c=y+x/2,h=d+.02,P=-d-.1,S=-d-.1,E=0;m.set(E++,-h,c,-h,h,c,-h,1.2,o,s,f,.5),m.set(E++,h,c,-h,h,c,h,1.2,o,s,f,.5),m.set(E++,h,c,h,-h,c,h,1.2,o,s,f,.5),m.set(E++,-h,c,h,-h,c,-h,1.2,o,s,f,.5),m.set(E++,P,0,S,P,y+x,S,1.5,o,s,f,.8);for(let H=0;H<=2;H++){let q=y+x*H/2;m.set(E++,P-.05,q,S,P+.05,q,S,1.5,o,s,f,.8)}m.count=E}function $(){let o=e.colors,s=e.dark;k(o.neutral,n.neutral),k(o.blue,n.zero),k(o.orange,n.one),F(o.surface3,n.under),F(o.ink,n.line),F(s?"#f8fafc":o.ink,n.boundary),F(o.blue,n.classes[0]),F(o.orange,n.classes[1]),F(o.muted,n.stem),F(o.surface3,n.plate),F(o.muted,n.muted),k(o.muted,n.label),k(o.surface2,b.halo),b.halo[3]=.9,i.rim.fill(0),u.rim.fill(0),D(),rt(),w=!0}function G(){let{history:o}=r,s=o.xs.length;for(;s>0&&o.xs[s-1]>U;)s-=1;e.send({type:"progress",epoch:r.epoch,loss:o.ys[o.ys.length-1],accuracy:et(r.net,r.points),xs:o.xs.slice(s),ys:o.ys.slice(s),cleared:M}),U=o.xs.length?o.xs[o.xs.length-1]:0,M=!1,L=0}function at(o){let s=11*e.ratio,f=-d-.1,c=n.label;v.clear(),v.text("p",f,y+x+.26,-d-.1,s*1.1,c,.5,-.36,1),v.text("1",f,y+x,-d-.1,s,c,1,-.36,1),v.text("0.5",f,y+x/2,-d-.1,s,c,1,-.36,1),v.text("0",f,y,-d-.1,s,c,1,-.36,1),b.screenWidth=o}return B(),$(),{gpu(){T={sheet:V(t,Z(96)),program:e.program({vertex:dt,fragment:ht,shadow:!0})},[i,u,g].forEach(o=>o.gpu()),m.gpu(),p.gpu(),w=!0},theme:$,message(o){switch(o.type){case"config":O(o);break;case"reseed":r.seed+=1,r.reset(),W();break;case"units":z=o.on;break;case"run":A=o.running&&r.epoch<j,r.owed=0;break;default:}w=!0},update(o){A&&(A=r.advance(o*1e3),w=!0,A||(e.send({type:"running",running:!1}),G())),L+=o,w&&(B(),e.shadowsMoved(),(L>=R||M)&&G());let s=w;return w=!1,A||s},draw(o){if(!T)return;let s=o==="shadow",f=s?T.program.shadow:T.program.color,c=f.uniforms;t.useProgram(f.program),t.uniform4fv(c.uUnits,a),t.uniform1f(c.uBias,r.net.params[4*r.net.hidden]),t.uniform1i(c.uCount,r.net.hidden),t.uniform1i(c.uActivation,ft[r.activation]),s||(t.uniform3fv(c.uNeutral,n.neutral),t.uniform3fv(c.uZero,n.zero),t.uniform3fv(c.uOne,n.one),t.uniform3fv(c.uUnder,n.under),t.uniform3fv(c.uLine,n.line),t.uniform3fv(c.uBoundary,n.boundary),t.uniform1f(c.uGlow,e.dark?2.2:0),t.uniform1i(c.uShowUnits,z?1:0)),t.disable(t.CULL_FACE),X(t,T.sheet),t.enable(t.CULL_FACE),g.draw(o),i.draw(o),u.draw(o),!s&&(m.draw(),p.draw(),t.depthFunc(t.GREATER),t.depthMask(!1),t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),i.draw(o,.28),t.disable(t.BLEND),t.depthMask(!0),t.depthFunc(t.LEQUAL))},overlay(o,s){at(o),b.screenHeight=s,v.draw(b)},resize(){w=!0}}}export{Ft as camera,pt as default};
