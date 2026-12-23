import{r as X,s as J}from"./chunk-UVTULBTX.js";var G=16,I=16,Y=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec4 aTag;
uniform vec4 uPlace;
uniform vec4 uScale;
uniform vec2 uTilt;
uniform vec4 uBones[${G*3}];
uniform vec3 uComb[${G}];
uniform float uShell;
uniform vec4 uFur[${I}];
out vec3 vWorld;
out vec3 vNormal;
out vec3 vTangent;
out vec3 vLocal;
out vec3 vLocalNormal;
out float vPaint;
out float vFur;
flat out int vMaterial;
flat out int vMaterialB;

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
  if (uShell > 0.0) {
    vec4 fur = mix(uFur[material], uFur[materialB], paint);
    vec3 comb = mix(uComb[first], uComb[second], weight) - vec3(0.0, fur.z, 0.0);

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
`,Z=`
in vec3 vWorld;
in vec3 vNormal;
in vec3 vTangent;
in vec3 vLocal;
in vec3 vLocalNormal;
in float vPaint;
in float vFur;
flat in int vMaterial;
flat in int vMaterialB;
uniform vec4 uColor[${I}];
uniform vec4 uSurface[${I}];
uniform vec4 uDetail[${I}];
uniform vec4 uFur[${I}];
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

  if (dA.x > 0.5 || dB.x > 0.5) {
    if (abs(dA.x - dB.x) < 0.5 || paint < 0.002 || paint > 0.998) {
      vec4 d = paint < 0.002 ? dA : paint > 0.998 ? dB : mix(dA, dB, paint);

      detailed = detail(d, vLocal);
      relief = d.z;
    } else {
      detailed = mix(dA.x > 0.5 ? detail(dA, vLocal) : vec2(0.0, 1.0), dB.x > 0.5 ? detail(dB, vLocal) : vec2(0.0, 1.0), paint);
      relief = mix(dA.z, dB.z, paint);
    }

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
  m.ao = uShell > 0.0 ? mix(0.6, 1.0, uShell) : 1.0;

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
  writeColor(color, alpha);
}
`,V=new WeakMap;function tt(u){let v=V.get(u);return(!v||!u.gl.isProgram(v.color.program))&&(v=u.program({vertex:Y,fragment:Z,shadow:!0}),V.set(u,v)),v}function rt(u,v,{twoSided:y=!1,shells:k=0,mask:M=!1,reflected:p=!0}={}){let{gl:e}=u,b=new Float32Array([0,0,0,0]),g=new Float32Array([1,1,1,0]),B=new Float32Array(2),T=Array.from({length:G},()=>({parent:0,pivot:[0,0,0],euler:null,axis:[0,1,0],angle:0})),s=new Float32Array(G*12),n=new Float64Array(G*12),t=new Float32Array(G*3),i=!0,r=new Float32Array(I*4),o=new Float32Array(I*4),l=new Float32Array(I*4),c=new Float32Array(I*4),x=new Float32Array(3),m=new Float32Array(3),A=0,w=0,z=!1,S=null,j="";function R(){let a=new Float64Array(9);n.fill(0),n[0]=1,n[5]=1,n[10]=1;for(let f=1;f<G;f++){let h=T[f];if(h.euler){let[d,C,N]=h.euler,[_,L,E,$,O,H]=[Math.cos(d),Math.sin(d),Math.cos(C),Math.sin(C),Math.cos(N),Math.sin(N)];a.set([O*E,O*$*L-H*_,O*$*_+H*L,H*E,H*$*L+O*_,H*$*_-O*L,-$,E*L,E*_])}else{let[d,C,N]=h.axis,_=Math.cos(h.angle),L=Math.sin(h.angle),E=1-_;a.set([_+d*d*E,d*C*E-N*L,d*N*E+C*L,C*d*E+N*L,_+C*C*E,C*N*E-d*L,N*d*E-C*L,N*C*E+d*L,_+N*N*E])}let[F,P,q]=h.pivot,W=[a[0],a[1],a[2],F-(a[0]*F+a[1]*P+a[2]*q),a[3],a[4],a[5],P-(a[3]*F+a[4]*P+a[5]*q),a[6],a[7],a[8],q-(a[6]*F+a[7]*P+a[8]*q)],D=h.parent*12,U=f*12;for(let d=0;d<3;d++){let C=n[D+d*4],N=n[D+d*4+1],_=n[D+d*4+2];for(let L=0;L<4;L++)n[U+d*4+L]=C*W[L]+N*W[4+L]+_*W[8+L]+(L===3?n[D+d*4+3]:0)}}s.set(n),i=!1}function K(){let{extra:a,indices:f}=v,h=a.length/(v.positions.length/3),F=q=>{let W=h>1?Math.round(a[q*h+1]):0,D=h>3?1-a[q*h+3]:0;return c[(W&15)*4]*(1-D)+c[(W>>4)*4]*D>0},P=[];e.bindVertexArray(null);for(let q=0;q<f.length;q+=3)(F(f[q])||F(f[q+1])||F(f[q+2]))&&P.push(f[q],f[q+1],f[q+2]);return S.shells&&(S.shells.buffers.forEach(q=>e.deleteBuffer(q)),e.deleteVertexArray(S.shells.vao)),P.length?X(e,{...v,indices:f instanceof Uint32Array?new Uint32Array(P):new Uint16Array(P)}):null}return{place(a,f,h,F){b[0]=a,b[1]=f,b[2]=h,b[3]=F},scale(a,f,h){g[0]=a,g[1]=f,g[2]=h},tilt(a,f){B[0]=a,B[1]=f},joint(a,f,h,F,P,q,W,D){T[a]={parent:0,pivot:[f,h,F],euler:null,axis:[P,q,W],angle:D},i=!0},angle(a,f){T[a].angle=f,i=!0},comb(a,f,h,F){t[a*3]=f,t[a*3+1]=h,t[a*3+2]=F},skeleton(a){a.forEach(([f,h,F])=>{T[f]={parent:h,pivot:F,euler:[0,0,0],axis:[0,1,0],angle:0}}),i=!0},pose(a,f,h=0,F=0){let P=T[a].euler;P[0]=f,P[1]=h,P[2]=F,i=!0},material(a,{color:f,roughness:h=.6,sheen:F=0,glow:P=0,metalness:q=0,translucency:W=0,detail:D=null,fur:U=null}){let d=a*4;r[d]=f[0],r[d+1]=f[1],r[d+2]=f[2],r[d+3]=h,o[d]=F,o[d+1]=P,o[d+2]=q,o[d+3]=W,l.fill(0,d,d+4),c.fill(0,d,d+4),D&&l.set(D,d),U&&c.set(U,d)},setGlow(a,f){o[a*4+1]=f},flash(a,f=1,h=0,F=0){A=a,x[0]=f,x[1]=h,x[2]=F},glow(a){w=a},show(a){z=!a},rim:m,gpu(){S={mesh:X(e,v),program:tt(u),shells:null},j=""},draw(a){if(!S||z||a==="reflection"&&!p||M&&a!=="color")return;let f=a==="shadow"?S.program.shadow:S.program.color,h=f.uniforms;if(i&&R(),e.useProgram(f.program),e.uniform4fv(h.uPlace,b),e.uniform4fv(h.uScale,g),e.uniform2fv(h.uTilt,B),e.uniform4fv(h.uBones,s),e.uniform1f(h.uShell,0),a!=="shadow"&&(e.uniform4fv(h.uColor,r),e.uniform4fv(h.uSurface,o),e.uniform4fv(h.uDetail,l),e.uniform4fv(h.uFur,c),e.uniform3fv(h.uComb,t),e.uniform3fv(h.uTint,x),e.uniform1f(h.uFlash,A),e.uniform1f(h.uGlow,w),e.uniform3fv(h.uRim,m)),y&&e.disable(e.CULL_FACE),M&&e.colorMask(!1,!1,!1,!1),J(e,S.mesh),M&&e.colorMask(!0,!0,!0,!0),k>0&&a==="color"){let F=c.join();if(F!==j&&(j=F,S.shells=K()),S.shells){e.enable(e.SAMPLE_ALPHA_TO_COVERAGE);for(let P=1;P<=k;P++)e.uniform1f(h.uShell,P/k),J(e,S.shells);e.disable(e.SAMPLE_ALPHA_TO_COVERAGE)}}y&&e.enable(e.CULL_FACE)}}}function et(u,v=32,y=.6,k=!0){let M=[],p=[],e=[],b=u.length,g=[];for(let s=0;s<b-1;s++){let n=u[s+1][0]-u[s][0],t=u[s+1][1]-u[s][1],i=Math.hypot(n,t)||1;g.push([t/i,-n/i])}let B=(s,n,t,i)=>{let r=M.length/3;for(let o=0;o<=v;o++){let l=o/v*2*Math.PI,c=Math.cos(l),x=Math.sin(l);M.push(s*c,n,s*x),p.push(t*c,i,t*x)}return r},T=(s,n)=>{for(let t=0;t<v;t++)e.push(s+t,n+t,s+t+1,s+t+1,n+t,n+t+1)};for(let s=0;s<b-1;s++){let n=g[s],t=[s,s+1].map((o,l)=>{let c=g[l?s+1:s-1];if(!c)return n;let x=n[0]*c[0]+n[1]*c[1];if(Math.acos(Math.max(-1,Math.min(1,x)))>y)return n;let m=n[0]+c[0],A=n[1]+c[1],w=Math.hypot(m,A)||1;return[m/w,A/w]}),i=B(u[s][0],u[s][1],t[0][0],t[0][1]),r=B(u[s+1][0],u[s+1][1],t[1][0],t[1][1]);T(i,r)}return[[0,-1],[b-1,1]].forEach(([s,n])=>{let[t,i]=u[s];if(!k||t<=1e-6)return;let r=M.length/3;M.push(0,i,0),p.push(0,n,0);let o=B(t,i,0,n);for(let l=0;l<v;l++)n>0?e.push(r,o+l+1,o+l):e.push(r,o+l,o+l+1)}),Q(M,p,e)}function it(u){let v=[],y=[],k=[],M=[];u.forEach(([e,{at:b=[0,0,0],scale:g=1,turn:B=[0,0,0]}={},T=null])=>{let s=typeof g=="number"?[g,g,g]:g,n=ot(B),t=v.length/3,i=e.positions,r=e.normals;for(let o=0;o<i.length;o+=3){let l=i[o]*s[0],c=i[o+1]*s[1],x=i[o+2]*s[2];v.push(b[0]+n[0]*l+n[1]*c+n[2]*x,b[1]+n[3]*l+n[4]*c+n[5]*x,b[2]+n[6]*l+n[7]*c+n[8]*x);let m=r[o]/s[0],A=r[o+1]/s[1],w=r[o+2]/s[2],z=n[0]*m+n[1]*A+n[2]*w,S=n[3]*m+n[4]*A+n[5]*w,j=n[6]*m+n[7]*A+n[8]*w,R=Math.hypot(z,S,j)||1;y.push(z/R,S/R,j/R),T&&M.push(...T)}e.indices.forEach(o=>k.push(t+o))});let p=Q(v,y,k);return p.extra=M.length?new Float32Array(M):null,p}function lt(u,v,y=16){let k=[],M=[],p=[],e=u.length,b=t=>{let i=u[Math.max(0,t-1)],r=u[Math.min(e-1,t+1)],o=[r[0]-i[0],r[1]-i[1],r[2]-i[2]],l=Math.hypot(...o)||1;return o.map(c=>c/l)},g=(t,i)=>[t[1]*i[2]-t[2]*i[1],t[2]*i[0]-t[0]*i[2],t[0]*i[1]-t[1]*i[0]],B=t=>{let i=Math.hypot(...t)||1;return t.map(r=>r/i)},T=b(0),s=B(g(T,Math.abs(T[1])<.9?[0,1,0]:[1,0,0]));for(let t=0;t<e;t++){let i=b(t),r=g(T,i);if(Math.hypot(...r)>1e-6){let l=B(g(i,s));s=B(g(l,i))}T=i;let o=g(T,s);for(let l=0;l<=y;l++){let c=l/y*2*Math.PI,x=s[0]*Math.cos(c)+o[0]*Math.sin(c),m=s[1]*Math.cos(c)+o[1]*Math.sin(c),A=s[2]*Math.cos(c)+o[2]*Math.sin(c);k.push(u[t][0]+v[t]*x,u[t][1]+v[t]*m,u[t][2]+v[t]*A),M.push(x,m,A)}}for(let t=0;t<e-1;t++)for(let i=0;i<y;i++){let r=t*(y+1)+i,o=r+y+1;p.push(r,r+1,o,r+1,o+1,o)}return[[0,-1],[e-1,1]].forEach(([t,i])=>{let r=k.length/3,o=b(t).map(m=>m*i),l=B(g(o,Math.abs(o[1])<.9?[0,1,0]:[1,0,0])),c=g(o,l),x=5;for(let m=0;m<=x;m++){let A=m/x*(Math.PI/2);for(let w=0;w<=y;w++){let z=w/y*2*Math.PI,S=Math.cos(A),j=(l[0]*Math.cos(z)+c[0]*Math.sin(z))*S+o[0]*Math.sin(A),R=(l[1]*Math.cos(z)+c[1]*Math.sin(z))*S+o[1]*Math.sin(A),K=(l[2]*Math.cos(z)+c[2]*Math.sin(z))*S+o[2]*Math.sin(A);k.push(u[t][0]+v[t]*j,u[t][1]+v[t]*R,u[t][2]+v[t]*K),M.push(j,R,K)}}for(let m=0;m<x;m++)for(let A=0;A<y;A++){let w=r+m*(y+1)+A,z=w+y+1;i>0?p.push(w,w+1,z,w+1,z+1,z):p.push(w,z,w+1,w+1,z,z+1)}}),Q(k,M,p)}function ct(u,v,y=32,k=12){let M=[];for(let p=0;p<=k;p++){let e=-Math.PI/2+p/k*2*Math.PI;M.push([u+v*Math.cos(e),v*Math.sin(e)])}return et(M,y,3.2,!1)}function ht(u,v,y,k,M,p=12,e=10){let b=[[0,0,0]],g=[[0,1,0]],B=0,T=0;for(let r=1;r<=p;r++){let o=y*(r/p);B+=Math.cos(o)*u/p,T+=Math.sin(o)*u/p,b.push([0,B,T]),g.push([0,Math.cos(o),Math.sin(o)])}let s=(r,o)=>{let l=r/p,c=o/e*2-1,x=v*Math.sin(Math.PI*(.1+.9*l))*(1-.15*l),[,m,A]=g[r],w=-A,z=m,S=k*c*c*x+M*x*Math.sin(9*c+7*l)*l;return[c*x,b[r][1]+w*S,b[r][2]+z*S]},n=[],t=[],i=[];for(let r=0;r<=p;r++)for(let o=0;o<=e;o++){let l=s(r,o),c=s(Math.min(p,r+1),o).map((w,z)=>w-s(Math.max(0,r-1),o)[z]),x=s(r,Math.min(e,o+1)).map((w,z)=>w-s(r,Math.max(0,o-1))[z]),m=[c[1]*x[2]-c[2]*x[1],c[2]*x[0]-c[0]*x[2],c[0]*x[1]-c[1]*x[0]],A=Math.hypot(...m)||1;m=m.map(w=>w/A),m[2]<0&&(m=m.map(w=>-w)),n.push(...l),t.push(...m)}for(let r=0;r<p;r++)for(let o=0;o<e;o++){let l=r*(e+1)+o;i.push(l,l+e+1,l+1,l+1,l+e+1,l+e+2)}return{sheet:{positions:new Float32Array(n),normals:new Float32Array(t),indices:new Uint16Array(i),extra:null},spine:b}}function ot([u,v,y]){let[k,M,p,e,b,g]=[Math.cos(u),Math.sin(u),Math.cos(v),Math.sin(v),Math.cos(y),Math.sin(y)];return[b*p,b*e*M-g*k,b*e*k+g*M,g*p,g*e*M+b*k,g*e*k-b*M,-e,p*M,p*k]}function Q(u,v,y){return{positions:new Float32Array(u),normals:new Float32Array(v),indices:u.length/3>65535?new Uint32Array(y):new Uint16Array(y),extra:null}}export{rt as a,et as b,it as c,lt as d,ct as e,ht as f};
