import{r as X,s as J}from"./chunk-UVTULBTX.js";var $=16,G=16,Y=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec4 aTag;
uniform vec4 uPlace;
uniform vec4 uScale;
uniform vec2 uTilt;
uniform vec4 uBones[${$*3}];
uniform vec3 uComb[${$}];
uniform float uShell;
uniform vec4 uFur[${G}];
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
uniform vec4 uColor[${G}];
uniform vec4 uSurface[${G}];
uniform vec4 uDetail[${G}];
uniform vec4 uFur[${G}];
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
`,V=new WeakMap;function tt(f){let v=V.get(f);return(!v||!f.gl.isProgram(v.color.program))&&(v=f.program({vertex:Y,fragment:Z,shadow:!0}),V.set(f,v)),v}function rt(f,v,{twoSided:w=!1,shells:k=0,mask:M=!1,reflected:p=!0}={}){let{gl:e}=f,b=new Float32Array([0,0,0,0]),x=new Float32Array([1,1,1,0]),B=new Float32Array(2),S=Array.from({length:$},()=>({parent:0,pivot:[0,0,0],euler:null,axis:[0,1,0],angle:0,matrix:null})),i=new Float32Array($*12),n=new Float64Array($*12),t=new Float32Array($*3),s=!0,r=new Float32Array(G*4),a=new Float32Array(G*4),c=new Float32Array(G*4),h=new Float32Array(G*4),g=new Float32Array(3),m=new Float32Array(3),A=0,y=0,z=!1,P=null,I="";function R(){let o=new Float64Array(9);n.fill(0),n[0]=1,n[5]=1,n[10]=1;for(let u=1;u<$;u++){let l=S[u];if(l.matrix)o.set(l.matrix);else if(l.euler){let[d,C,N]=l.euler,[_,T,E,j,O,H]=[Math.cos(d),Math.sin(d),Math.cos(C),Math.sin(C),Math.cos(N),Math.sin(N)];o.set([O*E,O*j*T-H*_,O*j*_+H*T,H*E,H*j*T+O*_,H*j*_-O*T,-j,E*T,E*_])}else{let[d,C,N]=l.axis,_=Math.cos(l.angle),T=Math.sin(l.angle),E=1-_;o.set([_+d*d*E,d*C*E-N*T,d*N*E+C*T,C*d*E+N*T,_+C*C*E,C*N*E-d*T,N*d*E-C*T,N*C*E+d*T,_+N*N*E])}let[F,L,q]=l.pivot,W=[o[0],o[1],o[2],F-(o[0]*F+o[1]*L+o[2]*q),o[3],o[4],o[5],L-(o[3]*F+o[4]*L+o[5]*q),o[6],o[7],o[8],q-(o[6]*F+o[7]*L+o[8]*q)],D=l.parent*12,U=u*12;for(let d=0;d<3;d++){let C=n[D+d*4],N=n[D+d*4+1],_=n[D+d*4+2];for(let T=0;T<4;T++)n[U+d*4+T]=C*W[T]+N*W[4+T]+_*W[8+T]+(T===3?n[D+d*4+3]:0)}}i.set(n),s=!1}function K(){let{extra:o,indices:u}=v,l=o.length/(v.positions.length/3),F=q=>{let W=l>1?Math.round(o[q*l+1]):0,D=l>3?1-o[q*l+3]:0;return h[(W&15)*4]*(1-D)+h[(W>>4)*4]*D>0},L=[];e.bindVertexArray(null);for(let q=0;q<u.length;q+=3)(F(u[q])||F(u[q+1])||F(u[q+2]))&&L.push(u[q],u[q+1],u[q+2]);return P.shells&&(P.shells.buffers.forEach(q=>e.deleteBuffer(q)),e.deleteVertexArray(P.shells.vao)),L.length?X(e,{...v,indices:u instanceof Uint32Array?new Uint32Array(L):new Uint16Array(L)}):null}return{place(o,u,l,F){b[0]=o,b[1]=u,b[2]=l,b[3]=F},scale(o,u,l){x[0]=o,x[1]=u,x[2]=l},tilt(o,u){B[0]=o,B[1]=u},joint(o,u,l,F,L,q,W,D){S[o]={parent:0,pivot:[u,l,F],euler:null,axis:[L,q,W],angle:D,matrix:null},s=!0},angle(o,u){S[o].angle=u,s=!0},comb(o,u,l,F){t[o*3]=u,t[o*3+1]=l,t[o*3+2]=F},skeleton(o){o.forEach(([u,l,F])=>{S[u]={parent:l,pivot:F,euler:[0,0,0],axis:[0,1,0],angle:0,matrix:null}}),s=!0},pose(o,u,l=0,F=0){let L=S[o].euler;L[0]=u,L[1]=l,L[2]=F,S[o].matrix=null,s=!0},orient(o,u){let l=S[o];l.matrix=l.matrix||new Float64Array(9),l.matrix.set(u),s=!0},bone(o){return s&&R(),n.subarray(o*12,o*12+12)},material(o,{color:u,roughness:l=.6,sheen:F=0,glow:L=0,metalness:q=0,translucency:W=0,detail:D=null,fur:U=null}){let d=o*4;r[d]=u[0],r[d+1]=u[1],r[d+2]=u[2],r[d+3]=l,a[d]=F,a[d+1]=L,a[d+2]=q,a[d+3]=W,c.fill(0,d,d+4),h.fill(0,d,d+4),D&&c.set(D,d),U&&h.set(U,d)},setGlow(o,u){a[o*4+1]=u},flash(o,u=1,l=0,F=0){A=o,g[0]=u,g[1]=l,g[2]=F},glow(o){y=o},show(o){z=!o},rim:m,gpu(){P={mesh:X(e,v),program:tt(f),shells:null},I=""},draw(o){if(!P||z||o==="reflection"&&!p||M&&o!=="color")return;let u=o==="shadow"?P.program.shadow:P.program.color,l=u.uniforms;if(s&&R(),e.useProgram(u.program),e.uniform4fv(l.uPlace,b),e.uniform4fv(l.uScale,x),e.uniform2fv(l.uTilt,B),e.uniform4fv(l.uBones,i),e.uniform1f(l.uShell,0),o!=="shadow"&&(e.uniform4fv(l.uColor,r),e.uniform4fv(l.uSurface,a),e.uniform4fv(l.uDetail,c),e.uniform4fv(l.uFur,h),e.uniform3fv(l.uComb,t),e.uniform3fv(l.uTint,g),e.uniform1f(l.uFlash,A),e.uniform1f(l.uGlow,y),e.uniform3fv(l.uRim,m)),w&&e.disable(e.CULL_FACE),M&&e.colorMask(!1,!1,!1,!1),J(e,P.mesh),M&&e.colorMask(!0,!0,!0,!0),k>0&&o==="color"){let F=h.join();if(F!==I&&(I=F,P.shells=K()),P.shells){e.enable(e.SAMPLE_ALPHA_TO_COVERAGE);for(let L=1;L<=k;L++)e.uniform1f(l.uShell,L/k),J(e,P.shells);e.disable(e.SAMPLE_ALPHA_TO_COVERAGE)}}w&&e.enable(e.CULL_FACE)}}}function et(f,v=32,w=.6,k=!0){let M=[],p=[],e=[],b=f.length,x=[];for(let i=0;i<b-1;i++){let n=f[i+1][0]-f[i][0],t=f[i+1][1]-f[i][1],s=Math.hypot(n,t)||1;x.push([t/s,-n/s])}let B=(i,n,t,s)=>{let r=M.length/3;for(let a=0;a<=v;a++){let c=a/v*2*Math.PI,h=Math.cos(c),g=Math.sin(c);M.push(i*h,n,i*g),p.push(t*h,s,t*g)}return r},S=(i,n)=>{for(let t=0;t<v;t++)e.push(i+t,n+t,i+t+1,i+t+1,n+t,n+t+1)};for(let i=0;i<b-1;i++){let n=x[i],t=[i,i+1].map((a,c)=>{let h=x[c?i+1:i-1];if(!h)return n;let g=n[0]*h[0]+n[1]*h[1];if(Math.acos(Math.max(-1,Math.min(1,g)))>w)return n;let m=n[0]+h[0],A=n[1]+h[1],y=Math.hypot(m,A)||1;return[m/y,A/y]}),s=B(f[i][0],f[i][1],t[0][0],t[0][1]),r=B(f[i+1][0],f[i+1][1],t[1][0],t[1][1]);S(s,r)}return[[0,-1],[b-1,1]].forEach(([i,n])=>{let[t,s]=f[i];if(!k||t<=1e-6)return;let r=M.length/3;M.push(0,s,0),p.push(0,n,0);let a=B(t,s,0,n);for(let c=0;c<v;c++)n>0?e.push(r,a+c+1,a+c):e.push(r,a+c,a+c+1)}),Q(M,p,e)}function it(f){let v=[],w=[],k=[],M=[];f.forEach(([e,{at:b=[0,0,0],scale:x=1,turn:B=[0,0,0]}={},S=null])=>{let i=typeof x=="number"?[x,x,x]:x,n=ot(B),t=v.length/3,s=e.positions,r=e.normals;for(let a=0;a<s.length;a+=3){let c=s[a]*i[0],h=s[a+1]*i[1],g=s[a+2]*i[2];v.push(b[0]+n[0]*c+n[1]*h+n[2]*g,b[1]+n[3]*c+n[4]*h+n[5]*g,b[2]+n[6]*c+n[7]*h+n[8]*g);let m=r[a]/i[0],A=r[a+1]/i[1],y=r[a+2]/i[2],z=n[0]*m+n[1]*A+n[2]*y,P=n[3]*m+n[4]*A+n[5]*y,I=n[6]*m+n[7]*A+n[8]*y,R=Math.hypot(z,P,I)||1;w.push(z/R,P/R,I/R),S&&M.push(...S)}e.indices.forEach(a=>k.push(t+a))});let p=Q(v,w,k);return p.extra=M.length?new Float32Array(M):null,p}function lt(f,v,w=16){let k=[],M=[],p=[],e=f.length,b=t=>{let s=f[Math.max(0,t-1)],r=f[Math.min(e-1,t+1)],a=[r[0]-s[0],r[1]-s[1],r[2]-s[2]],c=Math.hypot(...a)||1;return a.map(h=>h/c)},x=(t,s)=>[t[1]*s[2]-t[2]*s[1],t[2]*s[0]-t[0]*s[2],t[0]*s[1]-t[1]*s[0]],B=t=>{let s=Math.hypot(...t)||1;return t.map(r=>r/s)},S=b(0),i=B(x(S,Math.abs(S[1])<.9?[0,1,0]:[1,0,0]));for(let t=0;t<e;t++){let s=b(t),r=x(S,s);if(Math.hypot(...r)>1e-6){let c=B(x(s,i));i=B(x(c,s))}S=s;let a=x(S,i);for(let c=0;c<=w;c++){let h=c/w*2*Math.PI,g=i[0]*Math.cos(h)+a[0]*Math.sin(h),m=i[1]*Math.cos(h)+a[1]*Math.sin(h),A=i[2]*Math.cos(h)+a[2]*Math.sin(h);k.push(f[t][0]+v[t]*g,f[t][1]+v[t]*m,f[t][2]+v[t]*A),M.push(g,m,A)}}for(let t=0;t<e-1;t++)for(let s=0;s<w;s++){let r=t*(w+1)+s,a=r+w+1;p.push(r,r+1,a,r+1,a+1,a)}return[[0,-1],[e-1,1]].forEach(([t,s])=>{let r=k.length/3,a=b(t).map(m=>m*s),c=B(x(a,Math.abs(a[1])<.9?[0,1,0]:[1,0,0])),h=x(a,c),g=5;for(let m=0;m<=g;m++){let A=m/g*(Math.PI/2);for(let y=0;y<=w;y++){let z=y/w*2*Math.PI,P=Math.cos(A),I=(c[0]*Math.cos(z)+h[0]*Math.sin(z))*P+a[0]*Math.sin(A),R=(c[1]*Math.cos(z)+h[1]*Math.sin(z))*P+a[1]*Math.sin(A),K=(c[2]*Math.cos(z)+h[2]*Math.sin(z))*P+a[2]*Math.sin(A);k.push(f[t][0]+v[t]*I,f[t][1]+v[t]*R,f[t][2]+v[t]*K),M.push(I,R,K)}}for(let m=0;m<g;m++)for(let A=0;A<w;A++){let y=r+m*(w+1)+A,z=y+w+1;s>0?p.push(y,y+1,z,y+1,z+1,z):p.push(y,z,y+1,y+1,z,z+1)}}),Q(k,M,p)}function ct(f,v,w=32,k=12){let M=[];for(let p=0;p<=k;p++){let e=-Math.PI/2+p/k*2*Math.PI;M.push([f+v*Math.cos(e),v*Math.sin(e)])}return et(M,w,3.2,!1)}function ht(f,v,w,k,M,p=12,e=10){let b=[[0,0,0]],x=[[0,1,0]],B=0,S=0;for(let r=1;r<=p;r++){let a=w*(r/p);B+=Math.cos(a)*f/p,S+=Math.sin(a)*f/p,b.push([0,B,S]),x.push([0,Math.cos(a),Math.sin(a)])}let i=(r,a)=>{let c=r/p,h=a/e*2-1,g=v*Math.sin(Math.PI*(.1+.9*c))*(1-.15*c),[,m,A]=x[r],y=-A,z=m,P=k*h*h*g+M*g*Math.sin(9*h+7*c)*c;return[h*g,b[r][1]+y*P,b[r][2]+z*P]},n=[],t=[],s=[];for(let r=0;r<=p;r++)for(let a=0;a<=e;a++){let c=i(r,a),h=i(Math.min(p,r+1),a).map((y,z)=>y-i(Math.max(0,r-1),a)[z]),g=i(r,Math.min(e,a+1)).map((y,z)=>y-i(r,Math.max(0,a-1))[z]),m=[h[1]*g[2]-h[2]*g[1],h[2]*g[0]-h[0]*g[2],h[0]*g[1]-h[1]*g[0]],A=Math.hypot(...m)||1;m=m.map(y=>y/A),m[2]<0&&(m=m.map(y=>-y)),n.push(...c),t.push(...m)}for(let r=0;r<p;r++)for(let a=0;a<e;a++){let c=r*(e+1)+a;s.push(c,c+e+1,c+1,c+1,c+e+1,c+e+2)}return{sheet:{positions:new Float32Array(n),normals:new Float32Array(t),indices:new Uint16Array(s),extra:null},spine:b}}function ot([f,v,w]){let[k,M,p,e,b,x]=[Math.cos(f),Math.sin(f),Math.cos(v),Math.sin(v),Math.cos(w),Math.sin(w)];return[b*p,b*e*M-x*k,b*e*k+x*M,x*p,x*e*M+b*k,x*e*k-b*M,-e,p*M,p*k]}function Q(f,v,w){return{positions:new Float32Array(f),normals:new Float32Array(v),indices:f.length/3>65535?new Uint32Array(w):new Uint16Array(w),extra:null}}export{rt as a,et as b,it as c,lt as d,ct as e,ht as f};
