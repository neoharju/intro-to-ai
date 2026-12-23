import{r as Q,s as V}from"./chunk-76NCFRHC.js";var G=16,W=16,nt=`
uniform vec4 uPlace;
uniform vec4 uScale;
uniform vec2 uTilt;
uniform vec4 uBones[${G*3}];

// A point (w = 1) or a direction (w = 0) carried by bone b (a 3 x 4 matrix, row by row).
vec3 bone(int b, vec4 v) {
  return vec3(dot(uBones[b * 3], v), dot(uBones[b * 3 + 1], v), dot(uBones[b * 3 + 2], v));
}

// A direction of the figure's space turned as the figure is: its tilt (a pitch about x, then a roll about z), then
// its heading.
vec3 orient(vec3 v) {
  if (uTilt.x != 0.0 || uTilt.y != 0.0) {
    float cp = cos(uTilt.x);
    float sp = sin(uTilt.x);
    float cr = cos(uTilt.y);
    float sr = sin(uTilt.y);

    v = vec3(v.x, v.y * cp - v.z * sp, v.y * sp + v.z * cp);
    v = vec3(v.x * cr - v.y * sr, v.x * sr + v.y * cr, v.z);
  }

  float c = cos(uPlace.w);
  float s = sin(uPlace.w);

  return vec3(c * v.x + s * v.z, v.y, -s * v.x + c * v.z);
}
`,at=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec4 aTag;
#ifdef SKIN
layout(location = 3) in vec4 aSkin;
out vec4 vSkin;
#endif
#ifdef COAT
layout(location = 4) in vec3 aFlow;
out vec3 vFlow;
#endif
${nt}
uniform vec3 uComb[${G}];
uniform float uShell;
uniform vec4 uFur[${W}];
out vec3 vWorld;
out vec3 vNormal;
out vec3 vTangent;
out vec3 vLocal;
out vec3 vLocalNormal;
out float vPaint;
out float vFur;
flat out int vMaterial;
flat out int vMaterialB;

void main() {
  int bones = int(aTag.x + 0.5);
  int materials = int(aTag.y + 0.5);
  int first = bones & 15;
  int second = bones >> 4;
  int material = materials & 15;
  int materialB = materials >> 4;
  float weight = aTag.z;
  float paint = 1.0 - aTag.w;
  vec3 p = aPosition;
  vec3 n = aNormal;
  vec3 t = aNormal;

  vLocal = aPosition;
  vLocalNormal = aNormal;
  vMaterial = material;
  vMaterialB = materialB;
  vPaint = paint;
  vFur = 0.0;

  // A shell of fur: pushed out along the normal by its share of the fur's length, combed the way the hair of its
  // bone lies and drooping as it goes. (A vertex without fur stays on the skin, where its triangle's fur ends.)
#ifdef SKIN
  vSkin = aSkin;
#endif
#ifdef COAT
  vFlow = aFlow;
#endif

  if (uShell > 0.0) {
    vec4 fur = mix(uFur[material], uFur[materialB], paint);
#ifdef COAT
    vec3 comb = aFlow - vec3(0.0, fur.z, 0.0);

    fur.x *= aSkin.w;
#else
    vec3 comb = mix(uComb[first], uComb[second], weight) - vec3(0.0, fur.z, 0.0);
#endif

    vFur = max(fur.x, 0.0);
    p += (n * uShell + comb * uShell * uShell) * vFur;
    t = n + 2.0 * uShell * comb;
  }

  // Skinned by its two bones.
  p = mix(bone(first, vec4(p, 1.0)), bone(second, vec4(p, 1.0)), weight);
  n = mix(bone(first, vec4(n, 0.0)), bone(second, vec4(n, 0.0)), weight);
  t = mix(bone(first, vec4(t, 0.0)), bone(second, vec4(t, 0.0)), weight);

  // Squash and stretch about the feet (the figure's origin is on the ground).
  p *= uScale.xyz;
  n /= uScale.xyz;
  t *= uScale.xyz;

  vec3 world = uPlace.xyz + orient(p);

  vWorld = world;
  vNormal = orient(n);
  vTangent = orient(t);
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(world, 1.0);
#else
  gl_Position = uViewProj * vec4(world, 1.0);
#endif
}
`,rt=`
in vec3 vWorld;
in vec3 vNormal;
in vec3 vTangent;
in vec3 vLocal;
in vec3 vLocalNormal;
in float vPaint;
in float vFur;
#ifdef SKIN
in vec4 vSkin;
#endif
#ifdef COAT
in vec3 vFlow;
#endif
flat in int vMaterial;
flat in int vMaterialB;
uniform vec4 uColor[${W}];
uniform vec4 uSurface[${W}];
uniform vec4 uDetail[${W}];
uniform vec4 uFur[${W}];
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
// colour. kind: 1 fur (streaks along z, the length of a body), 2 wood planks, 3 checked cloth, 4 denim, 5 woven
// straw, 6 leather, 7 horn, 8 stone, 9 skin, 10 hair (streaks along y: a beard, a goat's long hair).
vec2 detail(vec4 d, vec3 q) {
  int kind = int(d.x + 0.5);
  float s = d.y;

  if (kind == 1 || kind == 10) {
    vec3 stretch = kind == 1 ? vec3(s, s, s * 0.3) : vec3(s, s * 0.25, s);
    float streak = noise3(q * stretch) * 0.6 + noise3(q * s * 2.7) * 0.4;

    return vec2(streak, 0.88 + 0.24 * streak);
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
    // Plaited straw, wound round the crown and out along the brim: rings along the surface (in its distance from
    // the axis and its height together), crossed by the plait.
    float r = length(q.xz) + q.y;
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

//SURFACE

void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);
  // Between two materials (the soft edge of a marking): their colours and surfaces mixed. A strand of fur has the
  // colour of the material that grows it (at a collar's edge, the coat's).
  float paint = vPaint;

  if (uShell > 0.0) {
    float a = uFur[vMaterial].x * (1.0 - paint);
    float b = uFur[vMaterialB].x * paint;

    paint = b / max(a + b, 1e-6);
  }

  vec4 colour = mix(uColor[vMaterial], uColor[vMaterialB], paint);
  vec4 surface = mix(uSurface[vMaterial], uSurface[vMaterialB], paint);
  vec4 fur = mix(uFur[vMaterial], uFur[vMaterialB], paint);
  vec4 dA = uDetail[vMaterial];
  vec4 dB = uDetail[vMaterialB];
  float alpha = 1.0;
  float tone = fur.x > 0.0 ? 0.88 : 1.0;

  // Thin parts (leaves, the brim of a hat) are seen from both sides.
  if (!gl_FrontFacing) {
    n = -n;
  }

  // A strand of fur, in a shell: round, thinning towards its tip, so that fewer strands reach the outer shells; each
  // strand placed at random in its cell of the lattice and of its own thickness, so that no grid shows.
  if (uShell > 0.0) {
    // No fur here (the edge of a furry part): nothing in the shell.
    if (vFur < 0.0005) {
      discard;
    }

    vec3 q = vLocal * fur.y;
    vec3 cell = floor(q);
    vec3 jitter = vec3(hash13(cell + 3.1), hash13(cell + 5.7), hash13(cell + 9.3)) - 0.5;
    vec3 f = fract(q) - 0.5 - jitter * 0.6;
    vec3 ln = normalize(vLocalNormal);
    float r = length(f - dot(f, ln) * ln);
    float height = 0.45 + 0.55 * hash13(cell);
    float thick = (0.4 + 0.22 * hash13(cell + 1.7)) * (1.0 - uShell / height);

    alpha = 1.0 - smoothstep(thick - 0.12, thick, r);

    if (uShell > height || alpha < 0.02) {
      discard;
    }

    // Darker near the skin, where less light reaches, the tips lighter; each strand a little different.
    tone = mix(0.8, 1.05, uShell) * (0.93 + 0.14 * hash13(cell + 7.0));
  }

  vec2 detailed = vec2(0.0, 1.0);
  float relief = 0.0;
  float ao = 1.0;

  if (dA.x > 0.5 || dB.x > 0.5) {
    if (abs(dA.x - dB.x) < 0.5 || paint < 0.002 || paint > 0.998) {
      vec4 d = paint < 0.002 ? dA : paint > 0.998 ? dB : mix(dA, dB, paint);

      detailed = detail(d, vLocal);
      relief = d.z;
    } else {
      detailed = mix(dA.x > 0.5 ? detail(dA, vLocal) : vec2(0.0, 1.0), dB.x > 0.5 ? detail(dB, vLocal) : vec2(0.0, 1.0), paint);
      relief = mix(dA.z, dB.z, paint);
    }
  }

#ifdef SKIN
  dress(n, colour, surface, detailed, relief, ao);
#endif

  if (relief > 0.0) {
    // The relief: the gradient of the pattern's height on the surface bends the normal.
    vec3 dpdx = dFdx(vWorld);
    vec3 dpdy = dFdy(vWorld);
    vec3 r1 = cross(dpdy, n);
    vec3 r2 = cross(n, dpdx);
    float det = dot(dpdx, r1);

    if (abs(det) > 1e-12) {
      vec3 gradient = (dFdx(detailed.x) * r1 + dFdy(detailed.x) * r2) / det;

      n = normalize(n - relief * gradient);
    }
  }

  Material m;

  m.albedo = mix(colour.rgb * detailed.y * tone, uTint, uFlash);
  m.roughness = colour.a;
  m.metalness = surface.z;
  m.emissive = m.albedo * (surface.y + uGlow) + uTint * uFlash * 0.6;
  m.ao = uShell > 0.0 ? mix(0.6, 1.0, uShell) : ao;

  float shadow = shadowAt(vWorld, n);
  vec3 color = shade(m, vWorld, n, v, shadow);
  float rim = pow(1.0 - max(dot(n, v), 0.0), 3.0);

  // Strands of fur shine along their length: a narrow white highlight and a broader one in their own colour, about
  // the tangent of the strand (Kajiya and Kay, with Marschner's two lobes shifted apart).
  if (uShell > 0.0) {
    vec3 strand = normalize(vTangent);
    vec3 halfway = normalize(uLightDir.xyz + v);
    float th = dot(strand, halfway);
    float primary = pow(sqrt(max(0.0, 1.0 - (th + 0.08) * (th + 0.08))), 90.0);
    float secondary = pow(sqrt(max(0.0, 1.0 - (th - 0.12) * (th - 0.12))), 24.0);
    float facing = smoothstep(-0.2, 0.4, dot(n, uLightDir.xyz));

    color += uLightColor.rgb * uLightDir.w * shadow * facing * (0.06 * primary + 0.14 * secondary * m.albedo) * uShell;
  }

  // Fur and felt: a soft sheen of light at grazing angles (the retroreflection of fibres), brighter in the light.
  color += m.albedo * surface.x * rim * (0.45 + 0.55 * shadow) * 1.6;
  // Light through thin leaves: their back, seen against the key light, glows a little.
  color += m.albedo * surface.w * max(dot(-n, uLightDir.xyz), 0.0) * uLightColor.rgb * uLightDir.w * 0.35;
  color += uRim * rim;
#ifdef SKIN
  color += finish(n, v, shadow);
#endif
  writeColor(color, alpha);
}
`,et=new WeakMap;function st(f,m,y,k){let g=et.get(f)||new Map,p=`${y?"coat":""}${m}`,u=g.get(p);if(et.set(f,g),!u||!f.gl.isProgram(u.color.program)){let F=`${m?`#define SKIN
`:""}${y?`#define COAT
`:""}`;u=f.program({vertex:F+at,fragment:F+rt.replace("//SURFACE",()=>m),samplers:k,shadow:!0}),g.set(p,u)}return u}function ft(f,m,{twoSided:y=!1,shells:k=0,mask:g=!1,reflected:p=!0,skin:u="",coat:F=!1,samplers:A={},bind:L=null,hair:P=null}={}){let{gl:t}=f,i=new Float32Array([0,0,0,0]),e=new Float32Array([1,1,1,0]),l=new Float32Array(2),a=Array.from({length:G},()=>({parent:0,pivot:[0,0,0],euler:null,axis:[0,1,0],angle:0,matrix:null})),n=new Float32Array(G*12),r=new Float64Array(G*12),c=new Float32Array(G*3),d=!0,v=new Float32Array(W*4),M=new Float32Array(W*4),w=new Float32Array(W*4),b=new Float32Array(W*4),B=new Float32Array(3),_=new Float32Array(3),D=0,K=0,Z=!1,$=null,J="";function tt(){let o=new Float64Array(9);r.fill(0),r[0]=1,r[5]=1,r[10]=1;for(let h=1;h<G;h++){let s=a[h];if(s.matrix)o.set(s.matrix);else if(s.euler){let[x,N,E]=s.euler,[O,T,C,j,H,U]=[Math.cos(x),Math.sin(x),Math.cos(N),Math.sin(N),Math.cos(E),Math.sin(E)];o.set([H*C,H*j*T-U*O,H*j*O+U*T,U*C,U*j*T+H*O,U*j*O-H*T,-j,C*T,C*O])}else{let[x,N,E]=s.axis,O=Math.cos(s.angle),T=Math.sin(s.angle),C=1-O;o.set([O+x*x*C,x*N*C-E*T,x*E*C+N*T,N*x*C+E*T,O+N*N*C,N*E*C-x*T,E*x*C-N*T,E*N*C+x*T,O+E*E*C])}let[z,q,S]=s.pivot,R=[o[0],o[1],o[2],z-(o[0]*z+o[1]*q+o[2]*S),o[3],o[4],o[5],q-(o[3]*z+o[4]*q+o[5]*S),o[6],o[7],o[8],S-(o[6]*z+o[7]*q+o[8]*S)],I=s.parent*12,X=h*12;for(let x=0;x<3;x++){let N=r[I+x*4],E=r[I+x*4+1],O=r[I+x*4+2];for(let T=0;T<4;T++)r[X+x*4+T]=N*R[T]+E*R[4+T]+O*R[8+T]+(T===3?r[I+x*4+3]:0)}}n.set(r),d=!1}function ot(){let{extra:o,indices:h}=m,s=o.length/(m.positions.length/3),z=S=>{let R=s>1?Math.round(o[S*s+1]):0,I=s>3?1-o[S*s+3]:0;return b[(R&15)*4]*(1-I)+b[(R>>4)*4]*I>0},q=[];t.bindVertexArray(null);for(let S=0;S<h.length;S+=3)(z(h[S])||z(h[S+1])||z(h[S+2]))&&q.push(h[S],h[S+1],h[S+2]);return $.shells&&($.shells.buffers.forEach(S=>t.deleteBuffer(S)),t.deleteVertexArray($.shells.vao)),q.length?Q(t,{...m,indices:h instanceof Uint32Array?new Uint32Array(q):new Uint16Array(q)}):null}return{place(o,h,s,z){i[0]=o,i[1]=h,i[2]=s,i[3]=z},scale(o,h,s){e[0]=o,e[1]=h,e[2]=s},tilt(o,h){l[0]=o,l[1]=h},joint(o,h,s,z,q,S,R,I){a[o]={parent:0,pivot:[h,s,z],euler:null,axis:[q,S,R],angle:I,matrix:null},d=!0},angle(o,h){a[o].angle=h,d=!0},comb(o,h,s,z){c[o*3]=h,c[o*3+1]=s,c[o*3+2]=z},skeleton(o){o.forEach(([h,s,z])=>{a[h]={parent:s,pivot:z,euler:[0,0,0],axis:[0,1,0],angle:0,matrix:null}}),d=!0},pose(o,h,s=0,z=0){let q=a[o].euler;q[0]=h,q[1]=s,q[2]=z,a[o].matrix=null,d=!0},orient(o,h){let s=a[o];s.matrix=s.matrix||new Float64Array(9),s.matrix.set(h),d=!0},bone(o){return d&&tt(),r.subarray(o*12,o*12+12)},material(o,{color:h,roughness:s=.6,sheen:z=0,glow:q=0,metalness:S=0,translucency:R=0,detail:I=null,fur:X=null}){let x=o*4;v[x]=h[0],v[x+1]=h[1],v[x+2]=h[2],v[x+3]=s,M[x]=z,M[x+1]=q,M[x+2]=S,M[x+3]=R,w.fill(0,x,x+4),b.fill(0,x,x+4),I&&w.set(I,x),X&&b.set(X,x)},setGlow(o,h){M[o*4+1]=h},flash(o,h=1,s=0,z=0){D=o,B[0]=h,B[1]=s,B[2]=z},glow(o){K=o},show(o){Z=!o},rim:_,gpu(){$={mesh:Q(t,m),program:st(f,u,F,A),shells:null},J="",P&&P.gpu()},draw(o){if(!$||Z||o==="reflection"&&!p||g&&o!=="color")return;let h=o==="shadow"?$.program.shadow:$.program.color,s=h.uniforms;if(d&&tt(),t.useProgram(h.program),t.uniform4fv(s.uPlace,i),t.uniform4fv(s.uScale,e),t.uniform2fv(s.uTilt,l),t.uniform4fv(s.uBones,n),t.uniform1f(s.uShell,0),o!=="shadow"&&(t.uniform4fv(s.uColor,v),t.uniform4fv(s.uSurface,M),t.uniform4fv(s.uDetail,w),t.uniform4fv(s.uFur,b),t.uniform3fv(s.uComb,c),t.uniform3fv(s.uTint,B),t.uniform1f(s.uFlash,D),t.uniform1f(s.uGlow,K),t.uniform3fv(s.uRim,_),L&&L()),y&&t.disable(t.CULL_FACE),g&&t.colorMask(!1,!1,!1,!1),V(t,$.mesh),g&&t.colorMask(!0,!0,!0,!0),k>0&&o==="color"){let z=b.join();if(z!==J&&(J=z,$.shells=ot()),$.shells){t.enable(t.SAMPLE_ALPHA_TO_COVERAGE);for(let q=1;q<=k;q++)t.uniform1f(s.uShell,q/k),V(t,$.shells);t.disable(t.SAMPLE_ALPHA_TO_COVERAGE)}}y&&t.enable(t.CULL_FACE),P&&o!=="shadow"&&P.draw(o,{place:i,scale:e,tilt:l,matrices:n,tint:B,flash:D,glow:K,rim:_})}}}function it(f,m=32,y=.6,k=!0){let g=[],p=[],u=[],F=f.length,A=[];for(let t=0;t<F-1;t++){let i=f[t+1][0]-f[t][0],e=f[t+1][1]-f[t][1],l=Math.hypot(i,e)||1;A.push([e/l,-i/l])}let L=(t,i,e,l)=>{let a=g.length/3;for(let n=0;n<=m;n++){let r=n/m*2*Math.PI,c=Math.cos(r),d=Math.sin(r);g.push(t*c,i,t*d),p.push(e*c,l,e*d)}return a},P=(t,i)=>{for(let e=0;e<m;e++)u.push(t+e,i+e,t+e+1,t+e+1,i+e,i+e+1)};for(let t=0;t<F-1;t++){let i=A[t],e=[t,t+1].map((n,r)=>{let c=A[r?t+1:t-1];if(!c)return i;let d=i[0]*c[0]+i[1]*c[1];if(Math.acos(Math.max(-1,Math.min(1,d)))>y)return i;let v=i[0]+c[0],M=i[1]+c[1],w=Math.hypot(v,M)||1;return[v/w,M/w]}),l=L(f[t][0],f[t][1],e[0][0],e[0][1]),a=L(f[t+1][0],f[t+1][1],e[1][0],e[1][1]);P(l,a)}return[[0,-1],[F-1,1]].forEach(([t,i])=>{let[e,l]=f[t];if(!k||e<=1e-6)return;let a=g.length/3;g.push(0,l,0),p.push(0,i,0);let n=L(e,l,0,i);for(let r=0;r<m;r++)i>0?u.push(a,n+r+1,n+r):u.push(a,n+r,n+r+1)}),Y(g,p,u)}function dt(f){let m=[],y=[],k=[],g=[];f.forEach(([u,{at:F=[0,0,0],scale:A=1,turn:L=[0,0,0]}={},P=null])=>{let t=typeof A=="number"?[A,A,A]:A,i=lt(L),e=m.length/3,l=u.positions,a=u.normals;for(let n=0;n<l.length;n+=3){let r=l[n]*t[0],c=l[n+1]*t[1],d=l[n+2]*t[2];m.push(F[0]+i[0]*r+i[1]*c+i[2]*d,F[1]+i[3]*r+i[4]*c+i[5]*d,F[2]+i[6]*r+i[7]*c+i[8]*d);let v=a[n]/t[0],M=a[n+1]/t[1],w=a[n+2]/t[2],b=i[0]*v+i[1]*M+i[2]*w,B=i[3]*v+i[4]*M+i[5]*w,_=i[6]*v+i[7]*M+i[8]*w,D=Math.hypot(b,B,_)||1;y.push(b/D,B/D,_/D),P&&g.push(...P)}u.indices.forEach(n=>k.push(e+n))});let p=Y(m,y,k);return p.extra=g.length?new Float32Array(g):null,p}function vt(f,m,y=16){let k=[],g=[],p=[],u=f.length,F=e=>{let l=f[Math.max(0,e-1)],a=f[Math.min(u-1,e+1)],n=[a[0]-l[0],a[1]-l[1],a[2]-l[2]],r=Math.hypot(...n)||1;return n.map(c=>c/r)},A=(e,l)=>[e[1]*l[2]-e[2]*l[1],e[2]*l[0]-e[0]*l[2],e[0]*l[1]-e[1]*l[0]],L=e=>{let l=Math.hypot(...e)||1;return e.map(a=>a/l)},P=F(0),t=L(A(P,Math.abs(P[1])<.9?[0,1,0]:[1,0,0]));for(let e=0;e<u;e++){let l=F(e),a=A(P,l);if(Math.hypot(...a)>1e-6){let r=L(A(l,t));t=L(A(r,l))}P=l;let n=A(P,t);for(let r=0;r<=y;r++){let c=r/y*2*Math.PI,d=t[0]*Math.cos(c)+n[0]*Math.sin(c),v=t[1]*Math.cos(c)+n[1]*Math.sin(c),M=t[2]*Math.cos(c)+n[2]*Math.sin(c);k.push(f[e][0]+m[e]*d,f[e][1]+m[e]*v,f[e][2]+m[e]*M),g.push(d,v,M)}}for(let e=0;e<u-1;e++)for(let l=0;l<y;l++){let a=e*(y+1)+l,n=a+y+1;p.push(a,a+1,n,a+1,n+1,n)}return[[0,-1],[u-1,1]].forEach(([e,l])=>{let a=k.length/3,n=F(e).map(v=>v*l),r=L(A(n,Math.abs(n[1])<.9?[0,1,0]:[1,0,0])),c=A(n,r),d=5;for(let v=0;v<=d;v++){let M=v/d*(Math.PI/2);for(let w=0;w<=y;w++){let b=w/y*2*Math.PI,B=Math.cos(M),_=(r[0]*Math.cos(b)+c[0]*Math.sin(b))*B+n[0]*Math.sin(M),D=(r[1]*Math.cos(b)+c[1]*Math.sin(b))*B+n[1]*Math.sin(M),K=(r[2]*Math.cos(b)+c[2]*Math.sin(b))*B+n[2]*Math.sin(M);k.push(f[e][0]+m[e]*_,f[e][1]+m[e]*D,f[e][2]+m[e]*K),g.push(_,D,K)}}for(let v=0;v<d;v++)for(let M=0;M<y;M++){let w=a+v*(y+1)+M,b=w+y+1;l>0?p.push(w,w+1,b,w+1,b+1,b):p.push(w,b,w+1,w+1,b,b+1)}}),Y(k,g,p)}function mt(f,m,y=32,k=12){let g=[];for(let p=0;p<=k;p++){let u=-Math.PI/2+p/k*2*Math.PI;g.push([f+m*Math.cos(u),m*Math.sin(u)])}return it(g,y,3.2,!1)}function pt(f,m,y,k,g,p=12,u=10){let F=[[0,0,0]],A=[[0,1,0]],L=0,P=0;for(let a=1;a<=p;a++){let n=y*(a/p);L+=Math.cos(n)*f/p,P+=Math.sin(n)*f/p,F.push([0,L,P]),A.push([0,Math.cos(n),Math.sin(n)])}let t=(a,n)=>{let r=a/p,c=n/u*2-1,d=m*Math.sin(Math.PI*(.1+.9*r))*(1-.15*r),[,v,M]=A[a],w=-M,b=v,B=k*c*c*d+g*d*Math.sin(9*c+7*r)*r;return[c*d,F[a][1]+w*B,F[a][2]+b*B]},i=[],e=[],l=[];for(let a=0;a<=p;a++)for(let n=0;n<=u;n++){let r=t(a,n),c=t(Math.min(p,a+1),n).map((w,b)=>w-t(Math.max(0,a-1),n)[b]),d=t(a,Math.min(u,n+1)).map((w,b)=>w-t(a,Math.max(0,n-1))[b]),v=[c[1]*d[2]-c[2]*d[1],c[2]*d[0]-c[0]*d[2],c[0]*d[1]-c[1]*d[0]],M=Math.hypot(...v)||1;v=v.map(w=>w/M),v[2]<0&&(v=v.map(w=>-w)),i.push(...r),e.push(...v)}for(let a=0;a<p;a++)for(let n=0;n<u;n++){let r=a*(u+1)+n;l.push(r,r+u+1,r+1,r+1,r+u+1,r+u+2)}return{sheet:{positions:new Float32Array(i),normals:new Float32Array(e),indices:new Uint16Array(l),extra:null},spine:F}}function lt([f,m,y]){let[k,g,p,u,F,A]=[Math.cos(f),Math.sin(f),Math.cos(m),Math.sin(m),Math.cos(y),Math.sin(y)];return[F*p,F*u*g-A*k,F*u*k+A*g,A*p,A*u*g+F*k,A*u*k-F*g,-u,p*g,p*k]}function Y(f,m,y){return{positions:new Float32Array(f),normals:new Float32Array(m),indices:f.length/3>65535?new Uint32Array(y):new Uint16Array(y),extra:null}}export{nt as a,ft as b,it as c,dt as d,vt as e,mt as f,pt as g};
