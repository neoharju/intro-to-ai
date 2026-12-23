import{r as K,s as X}from"./chunk-UVTULBTX.js";var $=16,j=8,Y=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec4 aTag;
uniform vec4 uPlace;
uniform vec4 uScale;
uniform vec2 uTilt;
uniform vec4 uBones[${$*3}];
uniform float uShell;
uniform vec4 uFur[${j}];
out vec3 vWorld;
out vec3 vNormal;
out vec3 vLocal;
out vec3 vLocalNormal;
flat out int vMaterial;

// A point (w = 1) or a direction (w = 0) carried by bone b (a 3 x 4 matrix, row by row).
vec3 bone(int b, vec4 v) {
  return vec3(dot(uBones[b * 3], v), dot(uBones[b * 3 + 1], v), dot(uBones[b * 3 + 2], v));
}

void main() {
  int first = int(aTag.x + 0.5);
  int material = int(aTag.y + 0.5);
  int second = int(aTag.w + 0.5);
  float weight = aTag.z;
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

  // Skinned by its two bones.
  p = mix(bone(first, vec4(p, 1.0)), bone(second, vec4(p, 1.0)), weight);
  n = mix(bone(first, vec4(n, 0.0)), bone(second, vec4(n, 0.0)), weight);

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
`,Z=`
in vec3 vWorld;
in vec3 vNormal;
in vec3 vLocal;
in vec3 vLocalNormal;
flat in int vMaterial;
uniform vec4 uColor[${j}];
uniform vec4 uSurface[${j}];
uniform vec4 uDetail[${j}];
uniform vec4 uFur[${j}];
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
    float weave = noise3(q * s) * 0.6 + noise3(q * s * 2.3) * 0.4;
    float fade = noise3(q * 7.0);

    return vec2(weave, (0.9 + 0.12 * weave) * (0.88 + 0.26 * fade));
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

  // A strand of fur, in a shell: round, thinning towards its tip, so that fewer strands reach the outer shells; each
  // strand placed at random in its cell of the lattice and of its own thickness, so that no grid shows.
  if (uShell > 0.0) {
    vec4 fur = uFur[vMaterial];
    vec3 q = vLocal * fur.y;
    vec3 cell = floor(q);
    vec3 jitter = vec3(hash13(cell + 3.1), hash13(cell + 5.7), hash13(cell + 9.3)) - 0.5;
    vec3 f = fract(q) - 0.5 - jitter * 0.6;
    vec3 ln = normalize(vLocalNormal);
    float r = length(f - dot(f, ln) * ln);
    float height = 0.35 + 0.65 * hash13(cell);
    float thick = (0.32 + 0.3 * hash13(cell + 1.7)) * (1.0 - uShell / height);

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
`,Q=new WeakMap;function U(h){let v=Q.get(h);return(!v||!h.gl.isProgram(v.color.program))&&(v=h.program({vertex:Y,fragment:Z,shadow:!0}),Q.set(h,v)),v}function et(h,v,{twoSided:M=!1,shells:F=0,mask:b=!1,reflected:m=!0}={}){let{gl:e}=h,z=new Float32Array([0,0,0,0]),x=new Float32Array([1,1,1,0]),S=new Float32Array(2),P=Array.from({length:$},()=>({parent:0,pivot:[0,0,0],euler:null,axis:[0,1,0],angle:0})),r=new Float32Array($*12),a=new Float64Array($*12),t=!0,c=new Float32Array(j*4),s=new Float32Array(j*4),o=new Float32Array(j*4),l=new Float32Array(j*4),i=new Float32Array(3),g=new Float32Array(3),p=0,A=0,y=!1,w=null;function _(){let n=new Float64Array(9);a.fill(0),a[0]=1,a[5]=1,a[10]=1;for(let d=1;d<$;d++){let u=P[d];if(u.euler){let[f,L,E]=u.euler,[C,q,T,B,D,O]=[Math.cos(f),Math.sin(f),Math.cos(L),Math.sin(L),Math.cos(E),Math.sin(E)];n.set([D*T,D*B*q-O*C,D*B*C+O*q,O*T,O*B*q+D*C,O*B*C-D*q,-B,T*q,T*C])}else{let[f,L,E]=u.axis,C=Math.cos(u.angle),q=Math.sin(u.angle),T=1-C;n.set([C+f*f*T,f*L*T-E*q,f*E*T+L*q,L*f*T+E*q,C+L*L*T,L*E*T-f*q,E*f*T-L*q,E*L*T+f*q,C+E*E*T])}let[k,N,I]=u.pivot,R=[n[0],n[1],n[2],k-(n[0]*k+n[1]*N+n[2]*I),n[3],n[4],n[5],N-(n[3]*k+n[4]*N+n[5]*I),n[6],n[7],n[8],I-(n[6]*k+n[7]*N+n[8]*I)],W=u.parent*12,H=d*12;for(let f=0;f<3;f++){let L=a[W+f*4],E=a[W+f*4+1],C=a[W+f*4+2];for(let q=0;q<4;q++)a[H+f*4+q]=L*R[q]+E*R[4+q]+C*R[8+q]+(q===3?a[W+f*4+3]:0)}}r.set(a),t=!1}return{place(n,d,u,k){z[0]=n,z[1]=d,z[2]=u,z[3]=k},scale(n,d,u){x[0]=n,x[1]=d,x[2]=u},tilt(n,d){S[0]=n,S[1]=d},joint(n,d,u,k,N,I,R,W){P[n]={parent:0,pivot:[d,u,k],euler:null,axis:[N,I,R],angle:W},t=!0},angle(n,d){P[n].angle=d,t=!0},skeleton(n){n.forEach(([d,u,k])=>{P[d]={parent:u,pivot:k,euler:[0,0,0],axis:[0,1,0],angle:0}}),t=!0},pose(n,d,u=0,k=0){let N=P[n].euler;N[0]=d,N[1]=u,N[2]=k,t=!0},material(n,{color:d,roughness:u=.6,sheen:k=0,glow:N=0,metalness:I=0,translucency:R=0,detail:W=null,fur:H=null}){let f=n*4;c[f]=d[0],c[f+1]=d[1],c[f+2]=d[2],c[f+3]=u,s[f]=k,s[f+1]=N,s[f+2]=I,s[f+3]=R,o.fill(0,f,f+4),l.fill(0,f,f+4),W&&o.set(W,f),H&&l.set(H,f)},setGlow(n,d){s[n*4+1]=d},flash(n,d=1,u=0,k=0){p=n,i[0]=d,i[1]=u,i[2]=k},glow(n){A=n},show(n){y=!n},rim:g,gpu(){w={mesh:K(e,v),program:U(h)}},draw(n){if(!w||y||n==="reflection"&&!m||b&&n!=="color")return;let d=n==="shadow"?w.program.shadow:w.program.color,u=d.uniforms;if(t&&_(),e.useProgram(d.program),e.uniform4fv(u.uPlace,z),e.uniform4fv(u.uScale,x),e.uniform2fv(u.uTilt,S),e.uniform4fv(u.uBones,r),e.uniform1f(u.uShell,0),n!=="shadow"&&(e.uniform4fv(u.uColor,c),e.uniform4fv(u.uSurface,s),e.uniform4fv(u.uDetail,o),e.uniform4fv(u.uFur,l),e.uniform3fv(u.uTint,i),e.uniform1f(u.uFlash,p),e.uniform1f(u.uGlow,A),e.uniform3fv(u.uRim,g)),M&&e.disable(e.CULL_FACE),b&&e.colorMask(!1,!1,!1,!1),X(e,w.mesh),b&&e.colorMask(!0,!0,!0,!0),F>0&&n==="color"){e.enable(e.SAMPLE_ALPHA_TO_COVERAGE);for(let k=1;k<=F;k++)e.uniform1f(u.uShell,k/F),X(e,w.mesh);e.disable(e.SAMPLE_ALPHA_TO_COVERAGE)}M&&e.enable(e.CULL_FACE)}}}function V(h,v=32,M=.6,F=!0){let b=[],m=[],e=[],z=h.length,x=[];for(let r=0;r<z-1;r++){let a=h[r+1][0]-h[r][0],t=h[r+1][1]-h[r][1],c=Math.hypot(a,t)||1;x.push([t/c,-a/c])}let S=(r,a,t,c)=>{let s=b.length/3;for(let o=0;o<=v;o++){let l=o/v*2*Math.PI,i=Math.cos(l),g=Math.sin(l);b.push(r*i,a,r*g),m.push(t*i,c,t*g)}return s},P=(r,a)=>{for(let t=0;t<v;t++)e.push(r+t,a+t,r+t+1,r+t+1,a+t,a+t+1)};for(let r=0;r<z-1;r++){let a=x[r],t=[r,r+1].map((o,l)=>{let i=x[l?r+1:r-1];if(!i)return a;let g=a[0]*i[0]+a[1]*i[1];if(Math.acos(Math.max(-1,Math.min(1,g)))>M)return a;let p=a[0]+i[0],A=a[1]+i[1],y=Math.hypot(p,A)||1;return[p/y,A/y]}),c=S(h[r][0],h[r][1],t[0][0],t[0][1]),s=S(h[r+1][0],h[r+1][1],t[1][0],t[1][1]);P(c,s)}return[[0,-1],[z-1,1]].forEach(([r,a])=>{let[t,c]=h[r];if(!F||t<=1e-6)return;let s=b.length/3;b.push(0,c,0),m.push(0,a,0);let o=S(t,c,0,a);for(let l=0;l<v;l++)a>0?e.push(s,o+l+1,o+l):e.push(s,o+l,o+l+1)}),J(b,m,e)}function at(h){let v=[],M=[],F=[],b=[];h.forEach(([e,{at:z=[0,0,0],scale:x=1,turn:S=[0,0,0]}={},P=null])=>{let r=typeof x=="number"?[x,x,x]:x,a=tt(S),t=v.length/3,c=e.positions,s=e.normals;for(let o=0;o<c.length;o+=3){let l=c[o]*r[0],i=c[o+1]*r[1],g=c[o+2]*r[2];v.push(z[0]+a[0]*l+a[1]*i+a[2]*g,z[1]+a[3]*l+a[4]*i+a[5]*g,z[2]+a[6]*l+a[7]*i+a[8]*g);let p=s[o]/r[0],A=s[o+1]/r[1],y=s[o+2]/r[2],w=a[0]*p+a[1]*A+a[2]*y,_=a[3]*p+a[4]*A+a[5]*y,G=a[6]*p+a[7]*A+a[8]*y,n=Math.hypot(w,_,G)||1;M.push(w/n,_/n,G/n),P&&b.push(...P)}e.indices.forEach(o=>F.push(t+o))});let m=J(v,M,F);return m.extra=b.length?new Float32Array(b):null,m}function st(h,v,M=16){let F=[],b=[],m=[],e=h.length,z=t=>{let c=h[Math.max(0,t-1)],s=h[Math.min(e-1,t+1)],o=[s[0]-c[0],s[1]-c[1],s[2]-c[2]],l=Math.hypot(...o)||1;return o.map(i=>i/l)},x=(t,c)=>[t[1]*c[2]-t[2]*c[1],t[2]*c[0]-t[0]*c[2],t[0]*c[1]-t[1]*c[0]],S=t=>{let c=Math.hypot(...t)||1;return t.map(s=>s/c)},P=z(0),r=S(x(P,Math.abs(P[1])<.9?[0,1,0]:[1,0,0]));for(let t=0;t<e;t++){let c=z(t),s=x(P,c);if(Math.hypot(...s)>1e-6){let l=S(x(c,r));r=S(x(l,c))}P=c;let o=x(P,r);for(let l=0;l<=M;l++){let i=l/M*2*Math.PI,g=r[0]*Math.cos(i)+o[0]*Math.sin(i),p=r[1]*Math.cos(i)+o[1]*Math.sin(i),A=r[2]*Math.cos(i)+o[2]*Math.sin(i);F.push(h[t][0]+v[t]*g,h[t][1]+v[t]*p,h[t][2]+v[t]*A),b.push(g,p,A)}}for(let t=0;t<e-1;t++)for(let c=0;c<M;c++){let s=t*(M+1)+c,o=s+M+1;m.push(s,s+1,o,s+1,o+1,o)}return[[0,-1],[e-1,1]].forEach(([t,c])=>{let s=F.length/3,o=z(t).map(p=>p*c),l=S(x(o,Math.abs(o[1])<.9?[0,1,0]:[1,0,0])),i=x(o,l),g=5;for(let p=0;p<=g;p++){let A=p/g*(Math.PI/2);for(let y=0;y<=M;y++){let w=y/M*2*Math.PI,_=Math.cos(A),G=(l[0]*Math.cos(w)+i[0]*Math.sin(w))*_+o[0]*Math.sin(A),n=(l[1]*Math.cos(w)+i[1]*Math.sin(w))*_+o[1]*Math.sin(A),d=(l[2]*Math.cos(w)+i[2]*Math.sin(w))*_+o[2]*Math.sin(A);F.push(h[t][0]+v[t]*G,h[t][1]+v[t]*n,h[t][2]+v[t]*d),b.push(G,n,d)}}for(let p=0;p<g;p++)for(let A=0;A<M;A++){let y=s+p*(M+1)+A,w=y+M+1;c>0?m.push(y,y+1,w,y+1,w+1,w):m.push(y,w,y+1,y+1,w,w+1)}}),J(F,b,m)}function rt(h,v,M=32,F=12){let b=[];for(let m=0;m<=F;m++){let e=-Math.PI/2+m/F*2*Math.PI;b.push([h+v*Math.cos(e),v*Math.sin(e)])}return V(b,M,3.2,!1)}function ct(h,v,M,F,b,m=12,e=10){let z=[[0,0,0]],x=[[0,1,0]],S=0,P=0;for(let s=1;s<=m;s++){let o=M*(s/m);S+=Math.cos(o)*h/m,P+=Math.sin(o)*h/m,z.push([0,S,P]),x.push([0,Math.cos(o),Math.sin(o)])}let r=(s,o)=>{let l=s/m,i=o/e*2-1,g=v*Math.sin(Math.PI*(.1+.9*l))*(1-.15*l),[,p,A]=x[s],y=-A,w=p,_=F*i*i*g+b*g*Math.sin(9*i+7*l)*l;return[i*g,z[s][1]+y*_,z[s][2]+w*_]},a=[],t=[],c=[];for(let s=0;s<=m;s++)for(let o=0;o<=e;o++){let l=r(s,o),i=r(Math.min(m,s+1),o).map((y,w)=>y-r(Math.max(0,s-1),o)[w]),g=r(s,Math.min(e,o+1)).map((y,w)=>y-r(s,Math.max(0,o-1))[w]),p=[i[1]*g[2]-i[2]*g[1],i[2]*g[0]-i[0]*g[2],i[0]*g[1]-i[1]*g[0]],A=Math.hypot(...p)||1;p=p.map(y=>y/A),p[2]<0&&(p=p.map(y=>-y)),a.push(...l),t.push(...p)}for(let s=0;s<m;s++)for(let o=0;o<e;o++){let l=s*(e+1)+o;c.push(l,l+e+1,l+1,l+1,l+e+1,l+e+2)}return{sheet:{positions:new Float32Array(a),normals:new Float32Array(t),indices:new Uint16Array(c),extra:null},spine:z}}function tt([h,v,M]){let[F,b,m,e,z,x]=[Math.cos(h),Math.sin(h),Math.cos(v),Math.sin(v),Math.cos(M),Math.sin(M)];return[z*m,z*e*b-x*F,z*e*F+x*b,x*m,x*e*b+z*F,x*e*F-z*b,-e,m*b,m*F]}function J(h,v,M){return{positions:new Float32Array(h),normals:new Float32Array(v),indices:h.length/3>65535?new Uint32Array(M):new Uint16Array(M),extra:null}}export{et as a,V as b,at as c,st as d,rt as e,ct as f};
