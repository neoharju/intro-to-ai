import{r as J,s as Q}from"./chunk-NKX5VZJ7.js";var U=16,G=16,Z=`
uniform vec4 uPlace;
uniform vec4 uScale;
uniform vec2 uTilt;
uniform vec4 uBones[${U*3}];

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
`,V=`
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
${Z}
out vec3 vWorld;
out vec3 vNormal;
out vec3 vLocal;
out float vPaint;
flat out int vMaterial;
flat out int vMaterialB;

void main() {
  int bones = int(aTag.x + 0.5);
  int materials = int(aTag.y + 0.5);
  int first = bones & 15;
  int second = bones >> 4;
  float weight = aTag.z;

  vLocal = aPosition;
  vMaterial = materials & 15;
  vMaterialB = materials >> 4;
  vPaint = 1.0 - aTag.w;
#ifdef SKIN
  vSkin = aSkin;
#endif
#ifdef COAT
  vFlow = aFlow;
#endif

  // Skinned by its two bones.
  vec3 p = mix(bone(first, vec4(aPosition, 1.0)), bone(second, vec4(aPosition, 1.0)), weight);
  vec3 n = mix(bone(first, vec4(aNormal, 0.0)), bone(second, vec4(aNormal, 0.0)), weight);

  // Squash and stretch about the feet (the figure's origin is on the ground).
  p *= uScale.xyz;
  n /= uScale.xyz;

  vec3 world = uPlace.xyz + orient(p);

  vWorld = world;
  vNormal = orient(n);
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(world, 1.0);
#else
  gl_Position = uViewProj * vec4(world, 1.0);
#endif
}
`,tt=`
in vec3 vWorld;
in vec3 vNormal;
in vec3 vLocal;
in float vPaint;
#ifdef SKIN
in vec4 vSkin;
#endif
#ifdef COAT
in vec3 vFlow;
#endif
flat in int vMaterial;
flat in int vMaterialB;
uniform vec4 uColor[${G}];
uniform vec4 uSurface[${G}];
uniform vec4 uDetail[${G}];
uniform vec3 uTint;
uniform float uFlash;
uniform float uGlow;
uniform vec3 uRim;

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

// Noise, with so many of its cells to a pixel: where they are too small to be drawn, its mean.
float resolved(float noise, float cells) {
  return mix(noise, 0.5, smoothstep(0.4, 1.1, cells));
}

// A material's detail at a point of the figure: the height of its relief (for the bump) and a factor of its
// colour. kind: 1 wood, 2 leather, 3 stone. How wood lies (d.w): planks along x, one above the other (0) or side by side on
// the flat (1); or one piece, with its grain along x (2), y (3) or z (4).
vec2 detail(vec4 d, vec3 q) {
  int kind = int(d.x + 0.5);
  float s = d.y;

  if (kind == 1) {
    int lie = int(d.w + 0.5);
    // Along the grain, across it, and through the wood.
    vec3 g = lie == 1 ? q.xzy : lie == 3 ? q.yxz : lie == 4 ? q.zyx : q;
    bool planks = lie < 2;
    float cells = max(fwidth(g.y), planks ? 0.0 : fwidth(g.z)) * s;
    float grain = resolved(noise3(vec3(g.x * 4.0, g.y * s * 9.0, g.z * (planks ? 4.0 : s * 9.0))), cells * 9.0) * 0.6
      + resolved(noise3(vec3(g.x * 2.0, g.y * s * 30.0, g.z * (planks ? 2.0 : s * 30.0))), cells * 30.0) * 0.4;

    if (!planks) {
      return vec2(grain * 0.5, 0.86 + 0.22 * grain);
    }

    float plank = fract(g.y * s);
    float seam = 1.0 - smoothstep(0.0, 0.07, min(plank, 1.0 - plank));
    float board = hash13(vec3(floor(g.y * s), 1.0, 1.0));

    return vec2(grain * 0.5 - seam, (0.84 + 0.22 * board + 0.16 * grain) * (1.0 - 0.45 * seam));
  }

  if (kind == 2) {
    float creases = noise3(q * s) * 0.7 + noise3(q * s * 3.1) * 0.3;

    return vec2(creases, 0.8 + 0.35 * creases);
  }

  if (kind == 3) {
    float speckle = noise3(q * s) * 0.5 + noise3(q * s * 3.7) * 0.3 + noise3(q * s * 11.0) * 0.2;

    return vec2(speckle, 0.72 + 0.5 * speckle);
  }

  return vec2(0.0, 1.0);
}

//SURFACE

void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);
  // Between two materials (the soft edge of a marking): their colours and surfaces mixed.
  float paint = vPaint;
  vec4 colour = mix(uColor[vMaterial], uColor[vMaterialB], paint);
  vec4 surface = mix(uSurface[vMaterial], uSurface[vMaterialB], paint);
  vec4 dA = uDetail[vMaterial];
  vec4 dB = uDetail[vMaterialB];

  // Thin parts (leaves, the brim of a hat) are seen from both sides.
  if (!gl_FrontFacing) {
    n = -n;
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

  m.albedo = mix(colour.rgb * detailed.y, uTint, uFlash);
  m.roughness = colour.a;
  m.metalness = surface.z;
  m.emissive = m.albedo * (surface.y + uGlow) + uTint * uFlash * 0.6;
  m.ao = ao;

  float shadow = shadowAt(vWorld, n);
  vec3 color = shade(m, vWorld, n, v, shadow);
  float rim = pow(1.0 - max(dot(n, v), 0.0), 3.0);

  // Cloth and felt: a soft sheen of light at grazing angles (the retroreflection of fibres), brighter in the light.
  color += m.albedo * surface.x * rim * (0.45 + 0.55 * shadow) * 1.6;
  // Light through thin leaves: their back, seen against the key light, glows a little.
  color += m.albedo * surface.w * max(dot(-n, uLightDir.xyz), 0.0) * uLightColor.rgb * uLightDir.w * 0.35;
  color += uRim * rim;
#ifdef SKIN
  color += finish(n, v, shadow);
#endif
  writeColor(color, 1.0);
}
`,Y=new WeakMap;function ot(l,x,y,z){let w=Y.get(l)||new Map,h=`${y?"coat":""}${x}`,f=w.get(h);if(Y.set(l,w),!f||!l.gl.isProgram(f.color.program)){let b=`${x?`#define SKIN
`:""}${y?`#define COAT
`:""}`;f=l.program({vertex:b+V,fragment:b+tt.replace("//SURFACE",()=>x),samplers:z,shadow:!0}),w.set(h,f)}return f}function rt(l,x,{twoSided:y=!1,mask:z=!1,reflected:w=!0,skin:h="",coat:f=!1,samplers:b={},bind:M=null,hair:S=null}={}){let{gl:d}=l,n=new Float32Array([0,0,0,0]),i=new Float32Array([1,1,1,0]),o=new Float32Array(2),a=Array.from({length:U},()=>({parent:0,pivot:[0,0,0],euler:null,axis:[0,1,0],angle:0,matrix:null})),r=new Float32Array(U*12),t=new Float64Array(U*12),s=!0,c=new Float32Array(G*4),v=new Float32Array(G*4),p=new Float32Array(G*4),A=new Float32Array(3),m=new Float32Array(3),F=0,C=0,$=!1,I=null;function K(){let e=new Float64Array(9);t.fill(0),t[0]=1,t[5]=1,t[10]=1;for(let g=1;g<U;g++){let u=a[g];if(u.matrix)e.set(u.matrix);else if(u.euler){let[P,N,L]=u.euler,[W,k,B,j,_,H]=[Math.cos(P),Math.sin(P),Math.cos(N),Math.sin(N),Math.cos(L),Math.sin(L)];e.set([_*B,_*j*k-H*W,_*j*W+H*k,H*B,H*j*k+_*W,H*j*W-_*k,-j,B*k,B*W])}else{let[P,N,L]=u.axis,W=Math.cos(u.angle),k=Math.sin(u.angle),B=1-W;e.set([W+P*P*B,P*N*B-L*k,P*L*B+N*k,N*P*B+L*k,W+N*N*B,N*L*B-P*k,L*P*B-N*k,L*N*B+P*k,W+L*L*B])}let[T,q,D]=u.pivot,O=[e[0],e[1],e[2],T-(e[0]*T+e[1]*q+e[2]*D),e[3],e[4],e[5],q-(e[3]*T+e[4]*q+e[5]*D),e[6],e[7],e[8],D-(e[6]*T+e[7]*q+e[8]*D)],R=u.parent*12,E=g*12;for(let P=0;P<3;P++){let N=t[R+P*4],L=t[R+P*4+1],W=t[R+P*4+2];for(let k=0;k<4;k++)t[E+P*4+k]=N*O[k]+L*O[4+k]+W*O[8+k]+(k===3?t[R+P*4+3]:0)}}r.set(t),s=!1}return{place(e,g,u,T){n[0]=e,n[1]=g,n[2]=u,n[3]=T},scale(e,g,u){i[0]=e,i[1]=g,i[2]=u},tilt(e,g){o[0]=e,o[1]=g},joint(e,g,u,T,q,D,O,R){a[e]={parent:0,pivot:[g,u,T],euler:null,axis:[q,D,O],angle:R,matrix:null},s=!0},angle(e,g){a[e].angle=g,s=!0},skeleton(e){e.forEach(([g,u,T])=>{a[g]={parent:u,pivot:T,euler:[0,0,0],axis:[0,1,0],angle:0,matrix:null}}),s=!0},pose(e,g,u=0,T=0){let q=a[e].euler;q[0]=g,q[1]=u,q[2]=T,a[e].matrix=null,s=!0},orient(e,g){let u=a[e];u.matrix=u.matrix||new Float64Array(9),u.matrix.set(g),s=!0},bone(e){return s&&K(),t.subarray(e*12,e*12+12)},material(e,{color:g,roughness:u=.6,sheen:T=0,glow:q=0,metalness:D=0,translucency:O=0,detail:R=null}){let E=e*4;c[E]=g[0],c[E+1]=g[1],c[E+2]=g[2],c[E+3]=u,v[E]=T,v[E+1]=q,v[E+2]=D,v[E+3]=O,p.fill(0,E,E+4),R&&p.set(R,E)},setGlow(e,g){v[e*4+1]=g},flash(e,g=1,u=0,T=0){F=e,A[0]=g,A[1]=u,A[2]=T},glow(e){C=e},show(e){$=!e},rim:m,gpu(){I={mesh:J(d,x),program:ot(l,h,f,b)},S&&S.gpu()},draw(e){if(!I||$||e==="reflection"&&!w||z&&e!=="color")return;let g=e==="shadow"?I.program.shadow:I.program.color,u=g.uniforms;s&&K(),d.useProgram(g.program),d.uniform4fv(u.uPlace,n),d.uniform4fv(u.uScale,i),d.uniform2fv(u.uTilt,o),d.uniform4fv(u.uBones,r),e!=="shadow"&&(d.uniform4fv(u.uColor,c),d.uniform4fv(u.uSurface,v),d.uniform4fv(u.uDetail,p),d.uniform3fv(u.uTint,A),d.uniform1f(u.uFlash,F),d.uniform1f(u.uGlow,C),d.uniform3fv(u.uRim,m),M&&M()),y&&d.disable(d.CULL_FACE),z&&d.colorMask(!1,!1,!1,!1),Q(d,I.mesh),z&&d.colorMask(!0,!0,!0,!0),y&&d.enable(d.CULL_FACE),S&&e!=="shadow"&&S.draw(e,{place:n,scale:i,tilt:o,matrices:r,tint:A,flash:F,glow:C,rim:m})}}}function et(l,x=32,y=.6,z=!0){let w=[],h=[],f=[],b=l.length,M=[];for(let n=0;n<b-1;n++){let i=l[n+1][0]-l[n][0],o=l[n+1][1]-l[n][1],a=Math.hypot(i,o)||1;M.push([o/a,-i/a])}let S=(n,i,o,a)=>{let r=w.length/3;for(let t=0;t<=x;t++){let s=t/x*2*Math.PI,c=Math.cos(s),v=Math.sin(s);w.push(n*c,i,n*v),h.push(o*c,a,o*v)}return r},d=(n,i)=>{for(let o=0;o<x;o++)f.push(n+o,i+o,n+o+1,n+o+1,i+o,i+o+1)};for(let n=0;n<b-1;n++){let i=M[n],o=[n,n+1].map((t,s)=>{let c=M[s?n+1:n-1];if(!c)return i;let v=i[0]*c[0]+i[1]*c[1];if(Math.acos(Math.max(-1,Math.min(1,v)))>y)return i;let p=i[0]+c[0],A=i[1]+c[1],m=Math.hypot(p,A)||1;return[p/m,A/m]}),a=S(l[n][0],l[n][1],o[0][0],o[0][1]),r=S(l[n+1][0],l[n+1][1],o[1][0],o[1][1]);d(a,r)}return[[0,-1],[b-1,1]].forEach(([n,i])=>{let[o,a]=l[n];if(!z||o<=1e-6)return;let r=w.length/3;w.push(0,a,0),h.push(0,i,0);let t=S(o,a,0,i);for(let s=0;s<x;s++)i>0?f.push(r,t+s+1,t+s):f.push(r,t+s,t+s+1)}),X(w,h,f)}function ct(l){let x=[],y=[],z=[],w=[];l.forEach(([f,{at:b=[0,0,0],scale:M=1,turn:S=[0,0,0]}={},d=null])=>{let n=typeof M=="number"?[M,M,M]:M,i=nt(S),o=x.length/3,a=f.positions,r=f.normals;for(let t=0;t<a.length;t+=3){let s=a[t]*n[0],c=a[t+1]*n[1],v=a[t+2]*n[2];x.push(b[0]+i[0]*s+i[1]*c+i[2]*v,b[1]+i[3]*s+i[4]*c+i[5]*v,b[2]+i[6]*s+i[7]*c+i[8]*v);let p=r[t]/n[0],A=r[t+1]/n[1],m=r[t+2]/n[2],F=i[0]*p+i[1]*A+i[2]*m,C=i[3]*p+i[4]*A+i[5]*m,$=i[6]*p+i[7]*A+i[8]*m,I=Math.hypot(F,C,$)||1;y.push(F/I,C/I,$/I),d&&w.push(...d)}f.indices.forEach(t=>z.push(o+t))});let h=X(x,y,z);return h.extra=w.length?new Float32Array(w):null,h}function lt(l,x,y=16){let z=[],w=[],h=[],f=l.length,b=o=>{let a=l[Math.max(0,o-1)],r=l[Math.min(f-1,o+1)],t=[r[0]-a[0],r[1]-a[1],r[2]-a[2]],s=Math.hypot(...t)||1;return t.map(c=>c/s)},M=(o,a)=>[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]],S=o=>{let a=Math.hypot(...o)||1;return o.map(r=>r/a)},d=b(0),n=S(M(d,Math.abs(d[1])<.9?[0,1,0]:[1,0,0]));for(let o=0;o<f;o++){let a=b(o),r=M(d,a);if(Math.hypot(...r)>1e-6){let s=S(M(a,n));n=S(M(s,a))}d=a;let t=M(d,n);for(let s=0;s<=y;s++){let c=s/y*2*Math.PI,v=n[0]*Math.cos(c)+t[0]*Math.sin(c),p=n[1]*Math.cos(c)+t[1]*Math.sin(c),A=n[2]*Math.cos(c)+t[2]*Math.sin(c);z.push(l[o][0]+x[o]*v,l[o][1]+x[o]*p,l[o][2]+x[o]*A),w.push(v,p,A)}}for(let o=0;o<f-1;o++)for(let a=0;a<y;a++){let r=o*(y+1)+a,t=r+y+1;h.push(r,r+1,t,r+1,t+1,t)}return[[0,-1],[f-1,1]].forEach(([o,a])=>{let r=z.length/3,t=b(o).map(p=>p*a),s=S(M(t,Math.abs(t[1])<.9?[0,1,0]:[1,0,0])),c=M(t,s),v=5;for(let p=0;p<=v;p++){let A=p/v*(Math.PI/2);for(let m=0;m<=y;m++){let F=m/y*2*Math.PI,C=Math.cos(A),$=(s[0]*Math.cos(F)+c[0]*Math.sin(F))*C+t[0]*Math.sin(A),I=(s[1]*Math.cos(F)+c[1]*Math.sin(F))*C+t[1]*Math.sin(A),K=(s[2]*Math.cos(F)+c[2]*Math.sin(F))*C+t[2]*Math.sin(A);z.push(l[o][0]+x[o]*$,l[o][1]+x[o]*I,l[o][2]+x[o]*K),w.push($,I,K)}}for(let p=0;p<v;p++)for(let A=0;A<y;A++){let m=r+p*(y+1)+A,F=m+y+1;a>0?h.push(m,m+1,F,m+1,F+1,F):h.push(m,F,m+1,m+1,F,F+1)}}),X(z,w,h)}function ft(l,x,y=32,z=12){let w=[];for(let h=0;h<=z;h++){let f=-Math.PI/2+h/z*2*Math.PI;w.push([l+x*Math.cos(f),x*Math.sin(f)])}return et(w,y,3.2,!1)}function ut(l,x,y,z,w,h=12,f=10){let b=[[0,0,0]],M=[[0,1,0]],S=0,d=0;for(let r=1;r<=h;r++){let t=y*(r/h);S+=Math.cos(t)*l/h,d+=Math.sin(t)*l/h,b.push([0,S,d]),M.push([0,Math.cos(t),Math.sin(t)])}let n=(r,t)=>{let s=r/h,c=t/f*2-1,v=x*Math.sin(Math.PI*(.1+.9*s))*(1-.15*s),[,p,A]=M[r],m=-A,F=p,C=z*c*c*v+w*v*Math.sin(9*c+7*s)*s;return[c*v,b[r][1]+m*C,b[r][2]+F*C]},i=[],o=[],a=[];for(let r=0;r<=h;r++)for(let t=0;t<=f;t++){let s=n(r,t),c=n(Math.min(h,r+1),t).map((m,F)=>m-n(Math.max(0,r-1),t)[F]),v=n(r,Math.min(f,t+1)).map((m,F)=>m-n(r,Math.max(0,t-1))[F]),p=[c[1]*v[2]-c[2]*v[1],c[2]*v[0]-c[0]*v[2],c[0]*v[1]-c[1]*v[0]],A=Math.hypot(...p)||1;p=p.map(m=>m/A),p[2]<0&&(p=p.map(m=>-m)),i.push(...s),o.push(...p)}for(let r=0;r<h;r++)for(let t=0;t<f;t++){let s=r*(f+1)+t;a.push(s,s+f+1,s+1,s+1,s+f+1,s+f+2)}return{sheet:{positions:new Float32Array(i),normals:new Float32Array(o),indices:new Uint16Array(a),extra:null},spine:b}}function nt([l,x,y]){let[z,w,h,f,b,M]=[Math.cos(l),Math.sin(l),Math.cos(x),Math.sin(x),Math.cos(y),Math.sin(y)];return[b*h,b*f*w-M*z,b*f*z+M*w,M*h,M*f*w+b*z,M*f*z-b*w,-f,h*w,h*z]}function X(l,x,y){return{positions:new Float32Array(l),normals:new Float32Array(x),indices:l.length/3>65535?new Uint32Array(y):new Uint16Array(y),extra:null}}export{Z as a,rt as b,et as c,ct as d,lt as e,ft as f,ut as g};
