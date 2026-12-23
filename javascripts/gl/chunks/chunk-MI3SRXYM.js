import{r as V,s as Y}from"./chunk-76NCFRHC.js";var K=16,W=16,nt=`
uniform vec4 uPlace;
uniform vec4 uScale;
uniform vec2 uTilt;
uniform vec4 uBones[${K*3}];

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
uniform vec3 uComb[${K}];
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
`,et=new WeakMap;function st(l,c,y,b){let m=et.get(l)||new Map,p=`${y?"coat":""}${c}`,v=m.get(p);if(et.set(l,m),!v||!l.gl.isProgram(v.color.program)){let F=`${c?`#define SKIN
`:""}${y?`#define COAT
`:""}`;v=l.program({vertex:F+at,fragment:F+rt.replace("//SURFACE",()=>c),samplers:b,shadow:!0}),m.set(p,v)}return v}function ht(l,c,{twoSided:y=!1,shells:b=0,mask:m=!1,reflected:p=!0,skin:v="",coat:F=!1,samplers:k={},bind:B=null,hair:z=null}={}){let{gl:t}=l,f=new Float32Array([0,0,0,0]),o=new Float32Array([1,1,1,0]),h=new Float32Array(2),s=Array.from({length:K},()=>({parent:0,pivot:[0,0,0],euler:null,axis:[0,1,0],angle:0,matrix:null})),r=new Float32Array(K*12),i=new Float64Array(K*12),e=new Float32Array(K*3),n=!0,u=new Float32Array(W*4),w=new Float32Array(W*4),g=new Float32Array(W*4),A=new Float32Array(W*4),q=new Float32Array(3),D=new Float32Array(3),I=0,G=0,X=!1,R=null,Q="";function tt(){let a=new Float64Array(9);i.fill(0),i[0]=1,i[5]=1,i[10]=1;for(let x=1;x<K;x++){let d=s[x];if(d.matrix)a.set(d.matrix);else if(d.euler){let[M,E,N]=d.euler,[$,L,C,j,U,H]=[Math.cos(M),Math.sin(M),Math.cos(E),Math.sin(E),Math.cos(N),Math.sin(N)];a.set([U*C,U*j*L-H*$,U*j*$+H*L,H*C,H*j*L+U*$,H*j*$-U*L,-j,C*L,C*$])}else{let[M,E,N]=d.axis,$=Math.cos(d.angle),L=Math.sin(d.angle),C=1-$;a.set([$+M*M*C,M*E*C-N*L,M*N*C+E*L,E*M*C+N*L,$+E*E*C,E*N*C-M*L,N*M*C-E*L,N*E*C+M*L,$+N*N*C])}let[S,P,T]=d.pivot,_=[a[0],a[1],a[2],S-(a[0]*S+a[1]*P+a[2]*T),a[3],a[4],a[5],P-(a[3]*S+a[4]*P+a[5]*T),a[6],a[7],a[8],T-(a[6]*S+a[7]*P+a[8]*T)],O=d.parent*12,J=x*12;for(let M=0;M<3;M++){let E=i[O+M*4],N=i[O+M*4+1],$=i[O+M*4+2];for(let L=0;L<4;L++)i[J+M*4+L]=E*_[L]+N*_[4+L]+$*_[8+L]+(L===3?i[O+M*4+3]:0)}}r.set(i),n=!1}function ot(){let{extra:a,indices:x}=c,d=a.length/(c.positions.length/3),S=T=>{let _=d>1?Math.round(a[T*d+1]):0,O=d>3?1-a[T*d+3]:0;return A[(_&15)*4]*(1-O)+A[(_>>4)*4]*O>0},P=[];t.bindVertexArray(null);for(let T=0;T<x.length;T+=3)(S(x[T])||S(x[T+1])||S(x[T+2]))&&P.push(x[T],x[T+1],x[T+2]);return R.shells&&(R.shells.buffers.forEach(T=>t.deleteBuffer(T)),t.deleteVertexArray(R.shells.vao)),P.length?V(t,{...c,indices:x instanceof Uint32Array?new Uint32Array(P):new Uint16Array(P)}):null}return{place(a,x,d,S){f[0]=a,f[1]=x,f[2]=d,f[3]=S},scale(a,x,d){o[0]=a,o[1]=x,o[2]=d},tilt(a,x){h[0]=a,h[1]=x},joint(a,x,d,S,P,T,_,O){s[a]={parent:0,pivot:[x,d,S],euler:null,axis:[P,T,_],angle:O,matrix:null},n=!0},angle(a,x){s[a].angle=x,n=!0},comb(a,x,d,S){e[a*3]=x,e[a*3+1]=d,e[a*3+2]=S},skeleton(a){a.forEach(([x,d,S])=>{s[x]={parent:d,pivot:S,euler:[0,0,0],axis:[0,1,0],angle:0,matrix:null}}),n=!0},pose(a,x,d=0,S=0){let P=s[a].euler;P[0]=x,P[1]=d,P[2]=S,s[a].matrix=null,n=!0},orient(a,x){let d=s[a];d.matrix=d.matrix||new Float64Array(9),d.matrix.set(x),n=!0},bone(a){return n&&tt(),i.subarray(a*12,a*12+12)},material(a,{color:x,roughness:d=.6,sheen:S=0,glow:P=0,metalness:T=0,translucency:_=0,detail:O=null,fur:J=null}){let M=a*4;u[M]=x[0],u[M+1]=x[1],u[M+2]=x[2],u[M+3]=d,w[M]=S,w[M+1]=P,w[M+2]=T,w[M+3]=_,g.fill(0,M,M+4),A.fill(0,M,M+4),O&&g.set(O,M),J&&A.set(J,M)},setGlow(a,x){w[a*4+1]=x},flash(a,x=1,d=0,S=0){I=a,q[0]=x,q[1]=d,q[2]=S},glow(a){G=a},show(a){X=!a},rim:D,gpu(){R={mesh:V(t,c),program:st(l,v,F,k),shells:null},Q="",z&&z.gpu()},draw(a){if(!R||X||a==="reflection"&&!p||m&&a!=="color")return;let x=a==="shadow"?R.program.shadow:R.program.color,d=x.uniforms;if(n&&tt(),t.useProgram(x.program),t.uniform4fv(d.uPlace,f),t.uniform4fv(d.uScale,o),t.uniform2fv(d.uTilt,h),t.uniform4fv(d.uBones,r),t.uniform1f(d.uShell,0),a!=="shadow"&&(t.uniform4fv(d.uColor,u),t.uniform4fv(d.uSurface,w),t.uniform4fv(d.uDetail,g),t.uniform4fv(d.uFur,A),t.uniform3fv(d.uComb,e),t.uniform3fv(d.uTint,q),t.uniform1f(d.uFlash,I),t.uniform1f(d.uGlow,G),t.uniform3fv(d.uRim,D),B&&B()),y&&t.disable(t.CULL_FACE),m&&t.colorMask(!1,!1,!1,!1),Y(t,R.mesh),m&&t.colorMask(!0,!0,!0,!0),b>0&&a==="color"){let S=A.join();if(S!==Q&&(Q=S,R.shells=ot()),R.shells){t.enable(t.SAMPLE_ALPHA_TO_COVERAGE);for(let P=1;P<=b;P++)t.uniform1f(d.uShell,P/b),Y(t,R.shells);t.disable(t.SAMPLE_ALPHA_TO_COVERAGE)}}y&&t.enable(t.CULL_FACE),z&&a!=="shadow"&&z.draw(a,{place:f,scale:o,tilt:h,matrices:r,tint:q,flash:I,glow:G,rim:D})}}}function it(l,c=32,y=.6,b=!0){let m=[],p=[],v=[],F=l.length,k=[];for(let t=0;t<F-1;t++){let f=l[t+1][0]-l[t][0],o=l[t+1][1]-l[t][1],h=Math.hypot(f,o)||1;k.push([o/h,-f/h])}let B=(t,f,o,h)=>{let s=m.length/3;for(let r=0;r<=c;r++){let i=r/c*2*Math.PI,e=Math.cos(i),n=Math.sin(i);m.push(t*e,f,t*n),p.push(o*e,h,o*n)}return s},z=(t,f)=>{for(let o=0;o<c;o++)v.push(t+o,f+o,t+o+1,t+o+1,f+o,f+o+1)};for(let t=0;t<F-1;t++){let f=k[t],o=[t,t+1].map((r,i)=>{let e=k[i?t+1:t-1];if(!e)return f;let n=f[0]*e[0]+f[1]*e[1];if(Math.acos(Math.max(-1,Math.min(1,n)))>y)return f;let u=f[0]+e[0],w=f[1]+e[1],g=Math.hypot(u,w)||1;return[u/g,w/g]}),h=B(l[t][0],l[t][1],o[0][0],o[0][1]),s=B(l[t+1][0],l[t+1][1],o[1][0],o[1][1]);z(h,s)}return[[0,-1],[F-1,1]].forEach(([t,f])=>{let[o,h]=l[t];if(!b||o<=1e-6)return;let s=m.length/3;m.push(0,h,0),p.push(0,f,0);let r=B(o,h,0,f);for(let i=0;i<c;i++)f>0?v.push(s,r+i+1,r+i):v.push(s,r+i,r+i+1)}),Z(m,p,v)}function dt(l){let c=[],y=[],b=[],m=[];l.forEach(([v,{at:F=[0,0,0],scale:k=1,turn:B=[0,0,0]}={},z=null])=>{let t=typeof k=="number"?[k,k,k]:k,f=lt(B),o=c.length/3,h=v.positions,s=v.normals;for(let r=0;r<h.length;r+=3){let i=h[r]*t[0],e=h[r+1]*t[1],n=h[r+2]*t[2];c.push(F[0]+f[0]*i+f[1]*e+f[2]*n,F[1]+f[3]*i+f[4]*e+f[5]*n,F[2]+f[6]*i+f[7]*e+f[8]*n);let u=s[r]/t[0],w=s[r+1]/t[1],g=s[r+2]/t[2],A=f[0]*u+f[1]*w+f[2]*g,q=f[3]*u+f[4]*w+f[5]*g,D=f[6]*u+f[7]*w+f[8]*g,I=Math.hypot(A,q,D)||1;y.push(A/I,q/I,D/I),z&&m.push(...z)}v.indices.forEach(r=>b.push(o+r))});let p=Z(c,y,b);return p.extra=m.length?new Float32Array(m):null,p}function vt(l,c,y=16){let b=[],m=[],p=[],v=l.length,F=o=>{let h=l[Math.max(0,o-1)],s=l[Math.min(v-1,o+1)],r=[s[0]-h[0],s[1]-h[1],s[2]-h[2]],i=Math.hypot(...r)||1;return r.map(e=>e/i)},k=(o,h)=>[o[1]*h[2]-o[2]*h[1],o[2]*h[0]-o[0]*h[2],o[0]*h[1]-o[1]*h[0]],B=o=>{let h=Math.hypot(...o)||1;return o.map(s=>s/h)},z=F(0),t=B(k(z,Math.abs(z[1])<.9?[0,1,0]:[1,0,0]));for(let o=0;o<v;o++){let h=F(o),s=k(z,h);if(Math.hypot(...s)>1e-6){let i=B(k(h,t));t=B(k(i,h))}z=h;let r=k(z,t);for(let i=0;i<=y;i++){let e=i/y*2*Math.PI,n=t[0]*Math.cos(e)+r[0]*Math.sin(e),u=t[1]*Math.cos(e)+r[1]*Math.sin(e),w=t[2]*Math.cos(e)+r[2]*Math.sin(e);b.push(l[o][0]+c[o]*n,l[o][1]+c[o]*u,l[o][2]+c[o]*w),m.push(n,u,w)}}for(let o=0;o<v-1;o++)for(let h=0;h<y;h++){let s=o*(y+1)+h,r=s+y+1;p.push(s,s+1,r,s+1,r+1,r)}return[[0,-1],[v-1,1]].forEach(([o,h])=>{let s=b.length/3,r=F(o).map(u=>u*h),i=B(k(r,Math.abs(r[1])<.9?[0,1,0]:[1,0,0])),e=k(r,i),n=5;for(let u=0;u<=n;u++){let w=u/n*(Math.PI/2);for(let g=0;g<=y;g++){let A=g/y*2*Math.PI,q=Math.cos(w),D=(i[0]*Math.cos(A)+e[0]*Math.sin(A))*q+r[0]*Math.sin(w),I=(i[1]*Math.cos(A)+e[1]*Math.sin(A))*q+r[1]*Math.sin(w),G=(i[2]*Math.cos(A)+e[2]*Math.sin(A))*q+r[2]*Math.sin(w);b.push(l[o][0]+c[o]*D,l[o][1]+c[o]*I,l[o][2]+c[o]*G),m.push(D,I,G)}}for(let u=0;u<n;u++)for(let w=0;w<y;w++){let g=s+u*(y+1)+w,A=g+y+1;h>0?p.push(g,g+1,A,g+1,A+1,A):p.push(g,A,g+1,g+1,A,A+1)}}),Z(b,m,p)}function mt(l,c,y=32,b=12){let m=[];for(let p=0;p<=b;p++){let v=-Math.PI/2+p/b*2*Math.PI;m.push([l+c*Math.cos(v),c*Math.sin(v)])}return it(m,y,3.2,!1)}function pt(l,c,y,b,m,p=12,v=10){let F=[[0,0,0]],k=[[0,1,0]],B=0,z=0;for(let s=1;s<=p;s++){let r=y*(s/p);B+=Math.cos(r)*l/p,z+=Math.sin(r)*l/p,F.push([0,B,z]),k.push([0,Math.cos(r),Math.sin(r)])}let t=(s,r)=>{let i=s/p,e=r/v*2-1,n=c*Math.sin(Math.PI*(.1+.9*i))*(1-.15*i),[,u,w]=k[s],g=-w,A=u,q=b*e*e*n+m*n*Math.sin(9*e+7*i)*i;return[e*n,F[s][1]+g*q,F[s][2]+A*q]},f=[],o=[],h=[];for(let s=0;s<=p;s++)for(let r=0;r<=v;r++){let i=t(s,r),e=t(Math.min(p,s+1),r).map((g,A)=>g-t(Math.max(0,s-1),r)[A]),n=t(s,Math.min(v,r+1)).map((g,A)=>g-t(s,Math.max(0,r-1))[A]),u=[e[1]*n[2]-e[2]*n[1],e[2]*n[0]-e[0]*n[2],e[0]*n[1]-e[1]*n[0]],w=Math.hypot(...u)||1;u=u.map(g=>g/w),u[2]<0&&(u=u.map(g=>-g)),f.push(...i),o.push(...u)}for(let s=0;s<p;s++)for(let r=0;r<v;r++){let i=s*(v+1)+r;h.push(i,i+v+1,i+1,i+1,i+v+1,i+v+2)}return{sheet:{positions:new Float32Array(f),normals:new Float32Array(o),indices:new Uint16Array(h),extra:null},spine:F}}function lt([l,c,y]){let[b,m,p,v,F,k]=[Math.cos(l),Math.sin(l),Math.cos(c),Math.sin(c),Math.cos(y),Math.sin(y)];return[F*p,F*v*m-k*b,F*v*b+k*m,k*p,k*v*m+F*b,k*v*b-F*m,-v,p*m,p*b]}function Z(l,c,y){return{positions:new Float32Array(l),normals:new Float32Array(c),indices:l.length/3>65535?new Uint32Array(y):new Uint16Array(y),extra:null}}function xt(l,c,y,b,m,{closed:p=!0,up:v=null}={}){let F=[],k=[],B=[],z=[],t=new Float32Array((l+1)*(c+1)*3),f=e=>F.slice(e*3,e*3+3),o=(e,n)=>[e[0]-n[0],e[1]-n[1],e[2]-n[2]],h=(e,n)=>[e[1]*n[2]-e[2]*n[1],e[2]*n[0]-e[0]*n[2],e[0]*n[1]-e[1]*n[0]],s=(e,n)=>e[0]*n[0]+e[1]*n[1]+e[2]*n[2];for(let e=0;e<=l;e++)for(let n=0;n<=c;n++)if(F.push(...y(e/l,p?n%c/c:n/c)),k.push(...m(e/l,n/c)),B.push(...typeof b=="function"?b(e/l,n/c):b,0,1),e<l&&n<c){let u=e*(c+1)+n;z.push(u,u+1,u+c+2,u,u+c+2,u+c+1)}let r=f(0),i=0;for(let e=0;e<z.length;e+=3){let[n,u,w]=[0,1,2].map(g=>o(f(z[e+g]),r));i+=v?s(h(o(u,n),o(w,n)),typeof v=="function"?v(f(z[e])):v):s(n,h(u,w))}i<0&&z.reverse();for(let e=0;e<z.length;e+=3){let[n,u,w]=[0,1,2].map(A=>f(z[e+A])),g=h(o(u,n),o(w,n));[0,1,2].forEach(A=>{let q=z[e+A],D=p?q%(c+1)===c?q-c:q%(c+1)===0?q+c:q:q;new Set([q,D]).forEach(I=>g.forEach((G,X)=>{t[I*3+X]+=G}))})}for(let e=0;e<t.length;e+=3){let[n,u,w]=t.subarray(e,e+3),g=Math.hypot(n,u,w);t.set(g>0?[n/g,u/g,w/g]:[0,1,0],e)}return{positions:new Float32Array(F),normals:t,skin:new Float32Array(k),extra:new Float32Array(B),indices:F.length/3>65535?new Uint32Array(z):new Uint16Array(z)}}function gt(l,c={}){let y=m=>m.map((p,v)=>v%3?p:-p),b=m=>c[m]??m;return{...l,positions:y(l.positions),normals:y(l.normals),indices:l.indices.slice().reverse(),extra:l.extra.map((m,p)=>p%4?m:b(m&15)+16*b(m>>4))}}export{nt as a,ht as b,it as c,dt as d,vt as e,mt as f,pt as g,xt as h,gt as i};
