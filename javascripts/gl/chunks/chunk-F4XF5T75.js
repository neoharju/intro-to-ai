import{r as J,s as Q}from"./chunk-76NCFRHC.js";var G=16,W=16,et=`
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
`,ot=`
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
${et}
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
`,nt=`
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
  dress(colour, surface, detailed, relief);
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
#ifdef SKIN
  color += finish(n, v, shadow);
#endif
  writeColor(color, alpha);
}
`,Z=new WeakMap;function at(u,m,y){let F=Z.get(u)||new Map,M=`${y?"coat":""}${m}`,d=F.get(M);if(Z.set(u,F),!d||!u.gl.isProgram(d.color.program)){let v=`${m?`#define SKIN
`:""}${y?`#define COAT
`:""}`;d=u.program({vertex:v+ot,fragment:v+nt.replace("//SURFACE",()=>m),shadow:!0}),F.set(M,d)}return d}function ct(u,m,{twoSided:y=!1,shells:F=0,mask:M=!1,reflected:d=!0,skin:v="",coat:S=!1,hair:b=null}={}){let{gl:i}=u,P=new Float32Array([0,0,0,0]),a=new Float32Array([1,1,1,0]),l=new Float32Array(2),t=Array.from({length:G},()=>({parent:0,pivot:[0,0,0],euler:null,axis:[0,1,0],angle:0,matrix:null})),c=new Float32Array(G*12),n=new Float64Array(G*12),o=new Float32Array(G*3),r=!0,h=new Float32Array(W*4),g=new Float32Array(W*4),w=new Float32Array(W*4),A=new Float32Array(W*4),p=new Float32Array(3),k=new Float32Array(3),N=0,R=0,_=!1,B=null,X="";function Y(){let e=new Float64Array(9);n.fill(0),n[0]=1,n[5]=1,n[10]=1;for(let f=1;f<G;f++){let s=t[f];if(s.matrix)e.set(s.matrix);else if(s.euler){let[x,E,I]=s.euler,[$,L,C,K,j,H]=[Math.cos(x),Math.sin(x),Math.cos(E),Math.sin(E),Math.cos(I),Math.sin(I)];e.set([j*C,j*K*L-H*$,j*K*$+H*L,H*C,H*K*L+j*$,H*K*$-j*L,-K,C*L,C*$])}else{let[x,E,I]=s.axis,$=Math.cos(s.angle),L=Math.sin(s.angle),C=1-$;e.set([$+x*x*C,x*E*C-I*L,x*I*C+E*L,E*x*C+I*L,$+E*E*C,E*I*C-x*L,I*x*C-E*L,I*E*C+x*L,$+I*I*C])}let[z,T,q]=s.pivot,D=[e[0],e[1],e[2],z-(e[0]*z+e[1]*T+e[2]*q),e[3],e[4],e[5],T-(e[3]*z+e[4]*T+e[5]*q),e[6],e[7],e[8],q-(e[6]*z+e[7]*T+e[8]*q)],O=s.parent*12,U=f*12;for(let x=0;x<3;x++){let E=n[O+x*4],I=n[O+x*4+1],$=n[O+x*4+2];for(let L=0;L<4;L++)n[U+x*4+L]=E*D[L]+I*D[4+L]+$*D[8+L]+(L===3?n[O+x*4+3]:0)}}c.set(n),r=!1}function tt(){let{extra:e,indices:f}=m,s=e.length/(m.positions.length/3),z=q=>{let D=s>1?Math.round(e[q*s+1]):0,O=s>3?1-e[q*s+3]:0;return A[(D&15)*4]*(1-O)+A[(D>>4)*4]*O>0},T=[];i.bindVertexArray(null);for(let q=0;q<f.length;q+=3)(z(f[q])||z(f[q+1])||z(f[q+2]))&&T.push(f[q],f[q+1],f[q+2]);return B.shells&&(B.shells.buffers.forEach(q=>i.deleteBuffer(q)),i.deleteVertexArray(B.shells.vao)),T.length?J(i,{...m,indices:f instanceof Uint32Array?new Uint32Array(T):new Uint16Array(T)}):null}return{place(e,f,s,z){P[0]=e,P[1]=f,P[2]=s,P[3]=z},scale(e,f,s){a[0]=e,a[1]=f,a[2]=s},tilt(e,f){l[0]=e,l[1]=f},joint(e,f,s,z,T,q,D,O){t[e]={parent:0,pivot:[f,s,z],euler:null,axis:[T,q,D],angle:O,matrix:null},r=!0},angle(e,f){t[e].angle=f,r=!0},comb(e,f,s,z){o[e*3]=f,o[e*3+1]=s,o[e*3+2]=z},skeleton(e){e.forEach(([f,s,z])=>{t[f]={parent:s,pivot:z,euler:[0,0,0],axis:[0,1,0],angle:0,matrix:null}}),r=!0},pose(e,f,s=0,z=0){let T=t[e].euler;T[0]=f,T[1]=s,T[2]=z,t[e].matrix=null,r=!0},orient(e,f){let s=t[e];s.matrix=s.matrix||new Float64Array(9),s.matrix.set(f),r=!0},bone(e){return r&&Y(),n.subarray(e*12,e*12+12)},material(e,{color:f,roughness:s=.6,sheen:z=0,glow:T=0,metalness:q=0,translucency:D=0,detail:O=null,fur:U=null}){let x=e*4;h[x]=f[0],h[x+1]=f[1],h[x+2]=f[2],h[x+3]=s,g[x]=z,g[x+1]=T,g[x+2]=q,g[x+3]=D,w.fill(0,x,x+4),A.fill(0,x,x+4),O&&w.set(O,x),U&&A.set(U,x)},setGlow(e,f){g[e*4+1]=f},flash(e,f=1,s=0,z=0){N=e,p[0]=f,p[1]=s,p[2]=z},glow(e){R=e},show(e){_=!e},rim:k,gpu(){B={mesh:J(i,m),program:at(u,v,S),shells:null},X="",b&&b.gpu()},draw(e){if(!B||_||e==="reflection"&&!d||M&&e!=="color")return;let f=e==="shadow"?B.program.shadow:B.program.color,s=f.uniforms;if(r&&Y(),i.useProgram(f.program),i.uniform4fv(s.uPlace,P),i.uniform4fv(s.uScale,a),i.uniform2fv(s.uTilt,l),i.uniform4fv(s.uBones,c),i.uniform1f(s.uShell,0),e!=="shadow"&&(i.uniform4fv(s.uColor,h),i.uniform4fv(s.uSurface,g),i.uniform4fv(s.uDetail,w),i.uniform4fv(s.uFur,A),i.uniform3fv(s.uComb,o),i.uniform3fv(s.uTint,p),i.uniform1f(s.uFlash,N),i.uniform1f(s.uGlow,R),i.uniform3fv(s.uRim,k)),y&&i.disable(i.CULL_FACE),M&&i.colorMask(!1,!1,!1,!1),Q(i,B.mesh),M&&i.colorMask(!0,!0,!0,!0),F>0&&e==="color"){let z=A.join();if(z!==X&&(X=z,B.shells=tt()),B.shells){i.enable(i.SAMPLE_ALPHA_TO_COVERAGE);for(let T=1;T<=F;T++)i.uniform1f(s.uShell,T/F),Q(i,B.shells);i.disable(i.SAMPLE_ALPHA_TO_COVERAGE)}}y&&i.enable(i.CULL_FACE),b&&e!=="shadow"&&b.draw(e,{place:P,scale:a,tilt:l,matrices:c,tint:p,flash:N,glow:R,rim:k})}}}function rt(u,m=32,y=.6,F=!0){let M=[],d=[],v=[],S=u.length,b=[];for(let a=0;a<S-1;a++){let l=u[a+1][0]-u[a][0],t=u[a+1][1]-u[a][1],c=Math.hypot(l,t)||1;b.push([t/c,-l/c])}let i=(a,l,t,c)=>{let n=M.length/3;for(let o=0;o<=m;o++){let r=o/m*2*Math.PI,h=Math.cos(r),g=Math.sin(r);M.push(a*h,l,a*g),d.push(t*h,c,t*g)}return n},P=(a,l)=>{for(let t=0;t<m;t++)v.push(a+t,l+t,a+t+1,a+t+1,l+t,l+t+1)};for(let a=0;a<S-1;a++){let l=b[a],t=[a,a+1].map((o,r)=>{let h=b[r?a+1:a-1];if(!h)return l;let g=l[0]*h[0]+l[1]*h[1];if(Math.acos(Math.max(-1,Math.min(1,g)))>y)return l;let w=l[0]+h[0],A=l[1]+h[1],p=Math.hypot(w,A)||1;return[w/p,A/p]}),c=i(u[a][0],u[a][1],t[0][0],t[0][1]),n=i(u[a+1][0],u[a+1][1],t[1][0],t[1][1]);P(c,n)}return[[0,-1],[S-1,1]].forEach(([a,l])=>{let[t,c]=u[a];if(!F||t<=1e-6)return;let n=M.length/3;M.push(0,c,0),d.push(0,l,0);let o=i(t,c,0,l);for(let r=0;r<m;r++)l>0?v.push(n,o+r+1,o+r):v.push(n,o+r,o+r+1)}),V(M,d,v)}function ft(u){let m=[],y=[],F=[],M=[];u.forEach(([v,{at:S=[0,0,0],scale:b=1,turn:i=[0,0,0]}={},P=null])=>{let a=typeof b=="number"?[b,b,b]:b,l=st(i),t=m.length/3,c=v.positions,n=v.normals;for(let o=0;o<c.length;o+=3){let r=c[o]*a[0],h=c[o+1]*a[1],g=c[o+2]*a[2];m.push(S[0]+l[0]*r+l[1]*h+l[2]*g,S[1]+l[3]*r+l[4]*h+l[5]*g,S[2]+l[6]*r+l[7]*h+l[8]*g);let w=n[o]/a[0],A=n[o+1]/a[1],p=n[o+2]/a[2],k=l[0]*w+l[1]*A+l[2]*p,N=l[3]*w+l[4]*A+l[5]*p,R=l[6]*w+l[7]*A+l[8]*p,_=Math.hypot(k,N,R)||1;y.push(k/_,N/_,R/_),P&&M.push(...P)}v.indices.forEach(o=>F.push(t+o))});let d=V(m,y,F);return d.extra=M.length?new Float32Array(M):null,d}function ut(u,m,y=16){let F=[],M=[],d=[],v=u.length,S=t=>{let c=u[Math.max(0,t-1)],n=u[Math.min(v-1,t+1)],o=[n[0]-c[0],n[1]-c[1],n[2]-c[2]],r=Math.hypot(...o)||1;return o.map(h=>h/r)},b=(t,c)=>[t[1]*c[2]-t[2]*c[1],t[2]*c[0]-t[0]*c[2],t[0]*c[1]-t[1]*c[0]],i=t=>{let c=Math.hypot(...t)||1;return t.map(n=>n/c)},P=S(0),a=i(b(P,Math.abs(P[1])<.9?[0,1,0]:[1,0,0]));for(let t=0;t<v;t++){let c=S(t),n=b(P,c);if(Math.hypot(...n)>1e-6){let r=i(b(c,a));a=i(b(r,c))}P=c;let o=b(P,a);for(let r=0;r<=y;r++){let h=r/y*2*Math.PI,g=a[0]*Math.cos(h)+o[0]*Math.sin(h),w=a[1]*Math.cos(h)+o[1]*Math.sin(h),A=a[2]*Math.cos(h)+o[2]*Math.sin(h);F.push(u[t][0]+m[t]*g,u[t][1]+m[t]*w,u[t][2]+m[t]*A),M.push(g,w,A)}}for(let t=0;t<v-1;t++)for(let c=0;c<y;c++){let n=t*(y+1)+c,o=n+y+1;d.push(n,n+1,o,n+1,o+1,o)}return[[0,-1],[v-1,1]].forEach(([t,c])=>{let n=F.length/3,o=S(t).map(w=>w*c),r=i(b(o,Math.abs(o[1])<.9?[0,1,0]:[1,0,0])),h=b(o,r),g=5;for(let w=0;w<=g;w++){let A=w/g*(Math.PI/2);for(let p=0;p<=y;p++){let k=p/y*2*Math.PI,N=Math.cos(A),R=(r[0]*Math.cos(k)+h[0]*Math.sin(k))*N+o[0]*Math.sin(A),_=(r[1]*Math.cos(k)+h[1]*Math.sin(k))*N+o[1]*Math.sin(A),B=(r[2]*Math.cos(k)+h[2]*Math.sin(k))*N+o[2]*Math.sin(A);F.push(u[t][0]+m[t]*R,u[t][1]+m[t]*_,u[t][2]+m[t]*B),M.push(R,_,B)}}for(let w=0;w<g;w++)for(let A=0;A<y;A++){let p=n+w*(y+1)+A,k=p+y+1;c>0?d.push(p,p+1,k,p+1,k+1,k):d.push(p,k,p+1,p+1,k,k+1)}}),V(F,M,d)}function dt(u,m,y=32,F=12){let M=[];for(let d=0;d<=F;d++){let v=-Math.PI/2+d/F*2*Math.PI;M.push([u+m*Math.cos(v),m*Math.sin(v)])}return rt(M,y,3.2,!1)}function vt(u,m,y,F,M,d=12,v=10){let S=[[0,0,0]],b=[[0,1,0]],i=0,P=0;for(let n=1;n<=d;n++){let o=y*(n/d);i+=Math.cos(o)*u/d,P+=Math.sin(o)*u/d,S.push([0,i,P]),b.push([0,Math.cos(o),Math.sin(o)])}let a=(n,o)=>{let r=n/d,h=o/v*2-1,g=m*Math.sin(Math.PI*(.1+.9*r))*(1-.15*r),[,w,A]=b[n],p=-A,k=w,N=F*h*h*g+M*g*Math.sin(9*h+7*r)*r;return[h*g,S[n][1]+p*N,S[n][2]+k*N]},l=[],t=[],c=[];for(let n=0;n<=d;n++)for(let o=0;o<=v;o++){let r=a(n,o),h=a(Math.min(d,n+1),o).map((p,k)=>p-a(Math.max(0,n-1),o)[k]),g=a(n,Math.min(v,o+1)).map((p,k)=>p-a(n,Math.max(0,o-1))[k]),w=[h[1]*g[2]-h[2]*g[1],h[2]*g[0]-h[0]*g[2],h[0]*g[1]-h[1]*g[0]],A=Math.hypot(...w)||1;w=w.map(p=>p/A),w[2]<0&&(w=w.map(p=>-p)),l.push(...r),t.push(...w)}for(let n=0;n<d;n++)for(let o=0;o<v;o++){let r=n*(v+1)+o;c.push(r,r+v+1,r+1,r+1,r+v+1,r+v+2)}return{sheet:{positions:new Float32Array(l),normals:new Float32Array(t),indices:new Uint16Array(c),extra:null},spine:S}}function st([u,m,y]){let[F,M,d,v,S,b]=[Math.cos(u),Math.sin(u),Math.cos(m),Math.sin(m),Math.cos(y),Math.sin(y)];return[S*d,S*v*M-b*F,S*v*F+b*M,b*d,b*v*M+S*F,b*v*F-S*M,-v,d*M,d*F]}function V(u,m,y){return{positions:new Float32Array(u),normals:new Float32Array(m),indices:u.length/3>65535?new Uint32Array(y):new Uint16Array(y),extra:null}}export{et as a,ct as b,rt as c,ft as d,ut as e,dt as f,vt as g};
