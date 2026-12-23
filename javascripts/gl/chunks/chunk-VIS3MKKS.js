import{r as j,s as _}from"./chunk-UVTULBTX.js";var T=8,S=8,R=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aTag;
uniform vec4 uPlace;
uniform vec4 uScale;
uniform vec2 uTilt;
uniform vec4 uPivot[${T}];
uniform vec4 uAxis[${T}];
uniform float uShell;
uniform vec4 uFur[${S}];
out vec3 vWorld;
out vec3 vNormal;
out vec3 vLocal;
out vec3 vLocalNormal;
flat out int vMaterial;

// Rodrigues' rotation of v about a unit axis.
vec3 turn(vec3 v, vec3 axis, float angle) {
  float c = cos(angle);
  float s = sin(angle);

  return v * c + cross(axis, v) * s + axis * dot(axis, v) * (1.0 - c);
}

void main() {
  int joint = int(aTag.x + 0.5);
  int material = int(aTag.y + 0.5);
  vec3 p = aPosition;
  vec3 n = aNormal;

  vLocal = aPosition;
  vLocalNormal = aNormal;
  vMaterial = material;

  // A shell of fur: pushed out along the normal by its share of the fur's length, drooping as it goes; the parts
  // without fur are sent outside the view.
  if (uShell > 0.0) {
    vec4 fur = uFur[material];

    if (fur.x <= 0.0) {
      vWorld = vec3(0.0);
      vNormal = vec3(0.0, 1.0, 0.0);
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }

    p += n * fur.x * uShell;
    p.y -= fur.z * fur.x * uShell * uShell;
  }

  if (joint > 0) {
    vec4 pivot = uPivot[joint - 1];
    vec3 axis = uAxis[joint - 1].xyz;

    p = pivot.xyz + turn(p - pivot.xyz, axis, pivot.w);
    n = turn(n, axis, pivot.w);
  }

  // Squash and stretch about the feet (the figure's origin is on the ground).
  p *= uScale.xyz;
  n /= uScale.xyz;

  // A tilt about the origin: a pitch about x (a fish's leap, a rower leaning), then a roll about z.
  if (uTilt.x != 0.0 || uTilt.y != 0.0) {
    float cp = cos(uTilt.x);
    float sp = sin(uTilt.x);
    float cr = cos(uTilt.y);
    float sr = sin(uTilt.y);

    p = vec3(p.x, p.y * cp - p.z * sp, p.y * sp + p.z * cp);
    n = vec3(n.x, n.y * cp - n.z * sp, n.y * sp + n.z * cp);
    p = vec3(p.x * cr - p.y * sr, p.x * sr + p.y * cr, p.z);
    n = vec3(n.x * cr - n.y * sr, n.x * sr + n.y * cr, n.z);
  }

  float c = cos(uPlace.w);
  float s = sin(uPlace.w);
  vec3 world = uPlace.xyz + vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);

  vWorld = world;
  vNormal = vec3(c * n.x + s * n.z, n.y, -s * n.x + c * n.z);
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(world, 1.0);
#else
  gl_Position = uViewProj * vec4(world, 1.0);
#endif
}
`,G=`
in vec3 vWorld;
in vec3 vNormal;
in vec3 vLocal;
in vec3 vLocalNormal;
flat in int vMaterial;
uniform vec4 uColor[${S}];
uniform vec4 uSurface[${S}];
uniform vec4 uDetail[${S}];
uniform vec4 uFur[${S}];
uniform vec3 uTint;
uniform float uFlash;
uniform float uGlow;
uniform vec3 uRim;
uniform float uShell;

float hash13(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}

float noise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);

  return mix(mix(mix(hash13(i), hash13(i + vec3(1.0, 0.0, 0.0)), u.x),
      mix(hash13(i + vec3(0.0, 1.0, 0.0)), hash13(i + vec3(1.0, 1.0, 0.0)), u.x), u.y),
    mix(mix(hash13(i + vec3(0.0, 0.0, 1.0)), hash13(i + vec3(1.0, 0.0, 1.0)), u.x),
      mix(hash13(i + vec3(0.0, 1.0, 1.0)), hash13(i + vec3(1.0, 1.0, 1.0)), u.x), u.y), u.z);
}

// A material's detail at a point of the figure: the height of its relief (for the bump) and a factor of its
// colour. kind: 1 fur, 2 wood planks, 3 checked cloth, 4 denim, 5 woven straw, 6 leather, 7 horn, 8 stone, 9 skin.
vec2 detail(vec4 d, vec3 q) {
  int kind = int(d.x + 0.5);
  float s = d.y;

  if (kind == 1) {
    float streak = noise3(q * vec3(s, s * 0.35, s)) * 0.6 + noise3(q * s * 2.7) * 0.4;

    return vec2(streak, 0.82 + 0.36 * streak);
  }

  if (kind == 2) {
    float plank = fract(q.y * s);
    float seam = 1.0 - smoothstep(0.0, 0.07, min(plank, 1.0 - plank));
    float grain = noise3(vec3(q.x * 4.0, q.y * s * 9.0, q.z * 4.0)) * 0.6 + noise3(q * vec3(2.0, s * 30.0, 2.0)) * 0.4;
    float board = hash13(vec3(floor(q.y * s), 1.0, 1.0));

    return vec2(grain * 0.5 - seam, (0.84 + 0.22 * board + 0.16 * grain) * (1.0 - 0.45 * seam));
  }

  if (kind == 3) {
    vec2 cell = fract(q.xy * s + vec2(q.z * s * 0.5, 0.0));
    float a = step(0.5, cell.x);
    float b = step(0.5, cell.y);
    float thread = sin(q.x * s * 40.0) * sin(q.y * s * 40.0);

    return vec2(thread * 0.5 + 0.5, mix(1.0, d.w, (a + b) * 0.5) * (0.94 + 0.06 * thread));
  }

  if (kind == 4) {
    float twill = sin((q.x + q.y + q.z) * s * 6.2831853);
    float fade = noise3(q * 7.0);

    return vec2(twill * 0.5 + 0.5, (0.86 + 0.1 * twill) * (0.9 + 0.25 * fade));
  }

  if (kind == 5) {
    float r = length(q.xz);
    float a = atan(q.z, q.x);
    float weave = sin(r * s * 6.2831853) * sin(a * 48.0 + sin(r * s * 3.14159) * 1.5);

    return vec2(weave * 0.5 + 0.5, 0.86 + 0.16 * weave);
  }

  if (kind == 6) {
    float creases = noise3(q * s) * 0.7 + noise3(q * s * 3.1) * 0.3;

    return vec2(creases, 0.8 + 0.35 * creases);
  }

  if (kind == 7) {
    float rings = sin(length(q - vec3(0.0, d.w, 0.0)) * s * 6.2831853);

    return vec2(rings * 0.5 + 0.5, 0.88 + 0.14 * rings);
  }

  if (kind == 8) {
    float speckle = noise3(q * s) * 0.5 + noise3(q * s * 3.7) * 0.3 + noise3(q * s * 11.0) * 0.2;

    return vec2(speckle, 0.72 + 0.5 * speckle);
  }

  if (kind == 9) {
    float mottle = noise3(q * s) * 0.6 + noise3(q * s * 4.0) * 0.4;

    return vec2(mottle, 0.93 + 0.12 * mottle);
  }

  return vec2(0.0, 1.0);
}

void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);
  vec4 colour = uColor[vMaterial];
  vec4 surface = uSurface[vMaterial];
  vec4 d = uDetail[vMaterial];
  float alpha = 1.0;
  float tone = 1.0;

  // Thin parts (leaves, the brim of a hat) are seen from both sides.
  if (!gl_FrontFacing) {
    n = -n;
  }

  // A strand of fur, in a shell: round, thinning towards its tip, so that fewer strands reach the outer shells.
  if (uShell > 0.0) {
    vec4 fur = uFur[vMaterial];
    vec3 q = vLocal * fur.y;
    vec3 cell = floor(q);
    vec3 f = fract(q) - 0.5;
    vec3 ln = normalize(vLocalNormal);
    float r = length(f - dot(f, ln) * ln);
    float height = 0.35 + 0.65 * hash13(cell);
    float thick = 0.5 * (1.0 - uShell / height);

    alpha = 1.0 - smoothstep(thick - 0.14, thick, r);

    if (uShell > height || alpha < 0.02) {
      discard;
    }

    tone = mix(0.55, 1.12, uShell) * (0.85 + 0.3 * hash13(cell + 7.0));
  }

  vec2 detailed = vec2(0.0, 1.0);

  if (d.x > 0.5) {
    detailed = detail(d, vLocal);

    // The relief: the gradient of the pattern's height on the surface bends the normal.
    vec3 dpdx = dFdx(vWorld);
    vec3 dpdy = dFdy(vWorld);
    vec3 r1 = cross(dpdy, n);
    vec3 r2 = cross(n, dpdx);
    float det = dot(dpdx, r1);

    if (abs(det) > 1e-12) {
      vec3 gradient = (dFdx(detailed.x) * r1 + dFdy(detailed.x) * r2) / det;

      n = normalize(n - d.z * gradient);
    }
  }

  Material m;

  m.albedo = mix(colour.rgb * detailed.y * tone, uTint, uFlash);
  m.roughness = colour.a;
  m.metalness = surface.z;
  m.emissive = m.albedo * (surface.y + uGlow) + uTint * uFlash * 0.6;
  m.ao = uShell > 0.0 ? mix(0.6, 1.0, uShell) : 1.0;

  float shadow = shadowAt(vWorld, n);
  vec3 color = shade(m, vWorld, n, v, shadow);
  float rim = pow(1.0 - max(dot(n, v), 0.0), 3.0);

  // Fur and felt: a soft sheen of light at grazing angles (the retroreflection of fibres), brighter in the light.
  color += m.albedo * surface.x * rim * (0.45 + 0.55 * shadow) * 1.6;
  // Light through thin leaves: their back, seen against the key light, glows a little.
  color += m.albedo * surface.w * max(dot(-n, uLightDir.xyz), 0.0) * uLightColor.rgb * uLightDir.w * 0.35;
  color += uRim * rim;
  writeColor(color, alpha);
}
`,I=new WeakMap;function $(i){let h=I.get(i);return(!h||!i.gl.isProgram(h.color.program))&&(h=i.program({vertex:R,fragment:G,shadow:!0}),I.set(i,h)),h}function J(i,h,{twoSided:M=!1,shells:A=0,mask:w=!1,reflected:v=!0}={}){let{gl:n}=i,z=new Float32Array([0,0,0,0]),p=new Float32Array([1,1,1,0]),k=new Float32Array(2),F=new Float32Array(T*4),e=new Float32Array(T*4),r=new Float32Array(S*4),t=new Float32Array(S*4),l=new Float32Array(S*4),s=new Float32Array(S*4),o=new Float32Array(3),c=new Float32Array(3),u=0,x=0,f=!1,y=null;for(let a=0;a<T;a++)e[a*4+1]=1;return{place(a,m,d,b){z[0]=a,z[1]=m,z[2]=d,z[3]=b},scale(a,m,d){p[0]=a,p[1]=m,p[2]=d},tilt(a,m){k[0]=a,k[1]=m},joint(a,m,d,b,L,N,C,E){let P=(a-1)*4;F[P]=m,F[P+1]=d,F[P+2]=b,F[P+3]=E,e[P]=L,e[P+1]=N,e[P+2]=C},angle(a,m){F[(a-1)*4+3]=m},material(a,{color:m,roughness:d=.6,sheen:b=0,glow:L=0,metalness:N=0,translucency:C=0,detail:E=null,fur:P=null}){let q=a*4;r[q]=m[0],r[q+1]=m[1],r[q+2]=m[2],r[q+3]=d,t[q]=b,t[q+1]=L,t[q+2]=N,t[q+3]=C,l.fill(0,q,q+4),s.fill(0,q,q+4),E&&l.set(E,q),P&&s.set(P,q)},setGlow(a,m){t[a*4+1]=m},flash(a,m=1,d=0,b=0){u=a,o[0]=m,o[1]=d,o[2]=b},glow(a){x=a},show(a){f=!a},rim:c,gpu(){y={mesh:j(n,h),program:$(i)}},draw(a){if(!y||f||a==="reflection"&&!v||w&&a!=="color")return;let m=a==="shadow"?y.program.shadow:y.program.color,d=m.uniforms;if(n.useProgram(m.program),n.uniform4fv(d.uPlace,z),n.uniform4fv(d.uScale,p),n.uniform2fv(d.uTilt,k),n.uniform4fv(d.uPivot,F),n.uniform4fv(d.uAxis,e),n.uniform1f(d.uShell,0),a!=="shadow"&&(n.uniform4fv(d.uColor,r),n.uniform4fv(d.uSurface,t),n.uniform4fv(d.uDetail,l),n.uniform4fv(d.uFur,s),n.uniform3fv(d.uTint,o),n.uniform1f(d.uFlash,u),n.uniform1f(d.uGlow,x),n.uniform3fv(d.uRim,c)),M&&n.disable(n.CULL_FACE),w&&n.colorMask(!1,!1,!1,!1),_(n,y.mesh),w&&n.colorMask(!0,!0,!0,!0),A>0&&a==="color"){n.enable(n.SAMPLE_ALPHA_TO_COVERAGE);for(let b=1;b<=A;b++)n.uniform1f(d.uShell,b/A),_(n,y.mesh);n.disable(n.SAMPLE_ALPHA_TO_COVERAGE)}M&&n.enable(n.CULL_FACE)}}}function D(i,h=32,M=.6,A=!0){let w=[],v=[],n=[],z=i.length,p=[];for(let e=0;e<z-1;e++){let r=i[e+1][0]-i[e][0],t=i[e+1][1]-i[e][1],l=Math.hypot(r,t)||1;p.push([t/l,-r/l])}let k=(e,r,t,l)=>{let s=w.length/3;for(let o=0;o<=h;o++){let c=o/h*2*Math.PI,u=Math.cos(c),x=Math.sin(c);w.push(e*u,r,e*x),v.push(t*u,l,t*x)}return s},F=(e,r)=>{for(let t=0;t<h;t++)n.push(e+t,r+t,e+t+1,e+t+1,r+t,r+t+1)};for(let e=0;e<z-1;e++){let r=p[e],t=[e,e+1].map((o,c)=>{let u=p[c?e+1:e-1];if(!u)return r;let x=r[0]*u[0]+r[1]*u[1];if(Math.acos(Math.max(-1,Math.min(1,x)))>M)return r;let f=r[0]+u[0],y=r[1]+u[1],g=Math.hypot(f,y)||1;return[f/g,y/g]}),l=k(i[e][0],i[e][1],t[0][0],t[0][1]),s=k(i[e+1][0],i[e+1][1],t[1][0],t[1][1]);F(l,s)}return[[0,-1],[z-1,1]].forEach(([e,r])=>{let[t,l]=i[e];if(!A||t<=1e-6)return;let s=w.length/3;w.push(0,l,0),v.push(0,r,0);let o=k(t,l,0,r);for(let c=0;c<h;c++)r>0?n.push(s,o+c+1,o+c):n.push(s,o+c,o+c+1)}),W(w,v,n)}function B(i){let h=[],M=[],A=[],w=[];i.forEach(([n,{at:z=[0,0,0],scale:p=1,turn:k=[0,0,0]}={},F=null])=>{let e=typeof p=="number"?[p,p,p]:p,r=O(k),t=h.length/3,l=n.positions,s=n.normals;for(let o=0;o<l.length;o+=3){let c=l[o]*e[0],u=l[o+1]*e[1],x=l[o+2]*e[2];h.push(z[0]+r[0]*c+r[1]*u+r[2]*x,z[1]+r[3]*c+r[4]*u+r[5]*x,z[2]+r[6]*c+r[7]*u+r[8]*x);let f=s[o]/e[0],y=s[o+1]/e[1],g=s[o+2]/e[2],a=r[0]*f+r[1]*y+r[2]*g,m=r[3]*f+r[4]*y+r[5]*g,d=r[6]*f+r[7]*y+r[8]*g,b=Math.hypot(a,m,d)||1;M.push(a/b,m/b,d/b),F&&w.push(...F)}n.indices.forEach(o=>A.push(t+o))});let v=W(h,M,A);return v.extra=w.length?new Float32Array(w):null,v}function K(i,h,M=16){let A=[],w=[],v=[],n=i.length,z=t=>{let l=i[Math.max(0,t-1)],s=i[Math.min(n-1,t+1)],o=[s[0]-l[0],s[1]-l[1],s[2]-l[2]],c=Math.hypot(...o)||1;return o.map(u=>u/c)},p=(t,l)=>[t[1]*l[2]-t[2]*l[1],t[2]*l[0]-t[0]*l[2],t[0]*l[1]-t[1]*l[0]],k=t=>{let l=Math.hypot(...t)||1;return t.map(s=>s/l)},F=z(0),e=k(p(F,Math.abs(F[1])<.9?[0,1,0]:[1,0,0]));for(let t=0;t<n;t++){let l=z(t),s=p(F,l);if(Math.hypot(...s)>1e-6){let c=k(p(l,e));e=k(p(c,l))}F=l;let o=p(F,e);for(let c=0;c<=M;c++){let u=c/M*2*Math.PI,x=e[0]*Math.cos(u)+o[0]*Math.sin(u),f=e[1]*Math.cos(u)+o[1]*Math.sin(u),y=e[2]*Math.cos(u)+o[2]*Math.sin(u);A.push(i[t][0]+h[t]*x,i[t][1]+h[t]*f,i[t][2]+h[t]*y),w.push(x,f,y)}}for(let t=0;t<n-1;t++)for(let l=0;l<M;l++){let s=t*(M+1)+l,o=s+M+1;v.push(s,s+1,o,s+1,o+1,o)}return[[0,-1],[n-1,1]].forEach(([t,l])=>{let s=A.length/3,o=z(t).map(f=>f*l),c=k(p(o,Math.abs(o[1])<.9?[0,1,0]:[1,0,0])),u=p(o,c),x=5;for(let f=0;f<=x;f++){let y=f/x*(Math.PI/2);for(let g=0;g<=M;g++){let a=g/M*2*Math.PI,m=Math.cos(y),d=(c[0]*Math.cos(a)+u[0]*Math.sin(a))*m+o[0]*Math.sin(y),b=(c[1]*Math.cos(a)+u[1]*Math.sin(a))*m+o[1]*Math.sin(y),L=(c[2]*Math.cos(a)+u[2]*Math.sin(a))*m+o[2]*Math.sin(y);A.push(i[t][0]+h[t]*d,i[t][1]+h[t]*b,i[t][2]+h[t]*L),w.push(d,b,L)}}for(let f=0;f<x;f++)for(let y=0;y<M;y++){let g=s+f*(M+1)+y,a=g+M+1;l>0?v.push(g,g+1,a,g+1,a+1,a):v.push(g,a,g+1,g+1,a,a+1)}}),W(A,w,v)}function Q(i,h,M=32,A=12){let w=[];for(let v=0;v<=A;v++){let n=-Math.PI/2+v/A*2*Math.PI;w.push([i+h*Math.cos(n),h*Math.sin(n)])}return D(w,M,3.2,!1)}function Y(i,h,M,A,w,v=12,n=10){let z=[[0,0,0]],p=[[0,1,0]],k=0,F=0;for(let s=1;s<=v;s++){let o=M*(s/v);k+=Math.cos(o)*i/v,F+=Math.sin(o)*i/v,z.push([0,k,F]),p.push([0,Math.cos(o),Math.sin(o)])}let e=(s,o)=>{let c=s/v,u=o/n*2-1,x=h*Math.sin(Math.PI*(.1+.9*c))*(1-.15*c),[,f,y]=p[s],g=-y,a=f,m=A*u*u*x+w*x*Math.sin(9*u+7*c)*c;return[u*x,z[s][1]+g*m,z[s][2]+a*m]},r=[],t=[],l=[];for(let s=0;s<=v;s++)for(let o=0;o<=n;o++){let c=e(s,o),u=e(Math.min(v,s+1),o).map((g,a)=>g-e(Math.max(0,s-1),o)[a]),x=e(s,Math.min(n,o+1)).map((g,a)=>g-e(s,Math.max(0,o-1))[a]),f=[u[1]*x[2]-u[2]*x[1],u[2]*x[0]-u[0]*x[2],u[0]*x[1]-u[1]*x[0]],y=Math.hypot(...f)||1;f=f.map(g=>g/y),f[2]<0&&(f=f.map(g=>-g)),r.push(...c),t.push(...f)}for(let s=0;s<v;s++)for(let o=0;o<n;o++){let c=s*(n+1)+o;l.push(c,c+n+1,c+1,c+1,c+n+1,c+n+2)}return{sheet:{positions:new Float32Array(r),normals:new Float32Array(t),indices:new Uint16Array(l),extra:null},spine:z}}function O([i,h,M]){let[A,w,v,n,z,p]=[Math.cos(i),Math.sin(i),Math.cos(h),Math.sin(h),Math.cos(M),Math.sin(M)];return[z*v,z*n*w-p*A,z*n*A+p*w,p*v,p*n*w+z*A,p*n*A-z*w,-n,v*w,v*A]}function W(i,h,M){return{positions:new Float32Array(i),normals:new Float32Array(h),indices:i.length/3>65535?new Uint32Array(M):new Uint16Array(M),extra:null}}export{J as a,D as b,B as c,K as d,Q as e,Y as f};
