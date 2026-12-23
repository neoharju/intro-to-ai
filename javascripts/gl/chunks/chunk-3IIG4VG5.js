import{r as J,s as Q}from"./chunk-NKX5VZJ7.js";var H=16,G=16,Z=`
uniform vec4 uPlace;
uniform vec4 uScale;
uniform vec2 uTilt;
uniform vec4 uBones[${H*3}];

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

// A material's detail at a point of the figure: the height of its relief (for the bump) and a factor of its
// colour. kind: 1 wood planks, 2 leather, 3 stone.
vec2 detail(vec4 d, vec3 q) {
  int kind = int(d.x + 0.5);
  float s = d.y;

  if (kind == 1) {
    float plank = fract(q.y * s);
    float seam = 1.0 - smoothstep(0.0, 0.07, min(plank, 1.0 - plank));
    float grain = noise3(vec3(q.x * 4.0, q.y * s * 9.0, q.z * 4.0)) * 0.6 + noise3(q * vec3(2.0, s * 30.0, 2.0)) * 0.4;
    float board = hash13(vec3(floor(q.y * s), 1.0, 1.0));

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
`,Y=new WeakMap;function ot(l,x,y,F){let w=Y.get(l)||new Map,h=`${y?"coat":""}${x}`,f=w.get(h);if(Y.set(l,w),!f||!l.gl.isProgram(f.color.program)){let b=`${x?`#define SKIN
`:""}${y?`#define COAT
`:""}`;f=l.program({vertex:b+V,fragment:b+tt.replace("//SURFACE",()=>x),samplers:F,shadow:!0}),w.set(h,f)}return f}function rt(l,x,{twoSided:y=!1,mask:F=!1,reflected:w=!0,skin:h="",coat:f=!1,samplers:b={},bind:g=null,hair:S=null}={}){let{gl:v}=l,n=new Float32Array([0,0,0,0]),i=new Float32Array([1,1,1,0]),o=new Float32Array(2),s=Array.from({length:H},()=>({parent:0,pivot:[0,0,0],euler:null,axis:[0,1,0],angle:0,matrix:null})),r=new Float32Array(H*12),t=new Float64Array(H*12),a=!0,c=new Float32Array(G*4),d=new Float32Array(G*4),p=new Float32Array(G*4),A=new Float32Array(3),m=new Float32Array(3),z=0,C=0,$=!1,I=null;function K(){let e=new Float64Array(9);t.fill(0),t[0]=1,t[5]=1,t[10]=1;for(let M=1;M<H;M++){let u=s[M];if(u.matrix)e.set(u.matrix);else if(u.euler){let[P,L,N]=u.euler,[W,k,B,j,_,U]=[Math.cos(P),Math.sin(P),Math.cos(L),Math.sin(L),Math.cos(N),Math.sin(N)];e.set([_*B,_*j*k-U*W,_*j*W+U*k,U*B,U*j*k+_*W,U*j*W-_*k,-j,B*k,B*W])}else{let[P,L,N]=u.axis,W=Math.cos(u.angle),k=Math.sin(u.angle),B=1-W;e.set([W+P*P*B,P*L*B-N*k,P*N*B+L*k,L*P*B+N*k,W+L*L*B,L*N*B-P*k,N*P*B-L*k,N*L*B+P*k,W+N*N*B])}let[T,q,D]=u.pivot,O=[e[0],e[1],e[2],T-(e[0]*T+e[1]*q+e[2]*D),e[3],e[4],e[5],q-(e[3]*T+e[4]*q+e[5]*D),e[6],e[7],e[8],D-(e[6]*T+e[7]*q+e[8]*D)],R=u.parent*12,E=M*12;for(let P=0;P<3;P++){let L=t[R+P*4],N=t[R+P*4+1],W=t[R+P*4+2];for(let k=0;k<4;k++)t[E+P*4+k]=L*O[k]+N*O[4+k]+W*O[8+k]+(k===3?t[R+P*4+3]:0)}}r.set(t),a=!1}return{place(e,M,u,T){n[0]=e,n[1]=M,n[2]=u,n[3]=T},scale(e,M,u){i[0]=e,i[1]=M,i[2]=u},tilt(e,M){o[0]=e,o[1]=M},joint(e,M,u,T,q,D,O,R){s[e]={parent:0,pivot:[M,u,T],euler:null,axis:[q,D,O],angle:R,matrix:null},a=!0},angle(e,M){s[e].angle=M,a=!0},skeleton(e){e.forEach(([M,u,T])=>{s[M]={parent:u,pivot:T,euler:[0,0,0],axis:[0,1,0],angle:0,matrix:null}}),a=!0},pose(e,M,u=0,T=0){let q=s[e].euler;q[0]=M,q[1]=u,q[2]=T,s[e].matrix=null,a=!0},orient(e,M){let u=s[e];u.matrix=u.matrix||new Float64Array(9),u.matrix.set(M),a=!0},bone(e){return a&&K(),t.subarray(e*12,e*12+12)},material(e,{color:M,roughness:u=.6,sheen:T=0,glow:q=0,metalness:D=0,translucency:O=0,detail:R=null}){let E=e*4;c[E]=M[0],c[E+1]=M[1],c[E+2]=M[2],c[E+3]=u,d[E]=T,d[E+1]=q,d[E+2]=D,d[E+3]=O,p.fill(0,E,E+4),R&&p.set(R,E)},setGlow(e,M){d[e*4+1]=M},flash(e,M=1,u=0,T=0){z=e,A[0]=M,A[1]=u,A[2]=T},glow(e){C=e},show(e){$=!e},rim:m,gpu(){I={mesh:J(v,x),program:ot(l,h,f,b)},S&&S.gpu()},draw(e){if(!I||$||e==="reflection"&&!w||F&&e!=="color")return;let M=e==="shadow"?I.program.shadow:I.program.color,u=M.uniforms;a&&K(),v.useProgram(M.program),v.uniform4fv(u.uPlace,n),v.uniform4fv(u.uScale,i),v.uniform2fv(u.uTilt,o),v.uniform4fv(u.uBones,r),e!=="shadow"&&(v.uniform4fv(u.uColor,c),v.uniform4fv(u.uSurface,d),v.uniform4fv(u.uDetail,p),v.uniform3fv(u.uTint,A),v.uniform1f(u.uFlash,z),v.uniform1f(u.uGlow,C),v.uniform3fv(u.uRim,m),g&&g()),y&&v.disable(v.CULL_FACE),F&&v.colorMask(!1,!1,!1,!1),Q(v,I.mesh),F&&v.colorMask(!0,!0,!0,!0),y&&v.enable(v.CULL_FACE),S&&e!=="shadow"&&S.draw(e,{place:n,scale:i,tilt:o,matrices:r,tint:A,flash:z,glow:C,rim:m})}}}function et(l,x=32,y=.6,F=!0){let w=[],h=[],f=[],b=l.length,g=[];for(let n=0;n<b-1;n++){let i=l[n+1][0]-l[n][0],o=l[n+1][1]-l[n][1],s=Math.hypot(i,o)||1;g.push([o/s,-i/s])}let S=(n,i,o,s)=>{let r=w.length/3;for(let t=0;t<=x;t++){let a=t/x*2*Math.PI,c=Math.cos(a),d=Math.sin(a);w.push(n*c,i,n*d),h.push(o*c,s,o*d)}return r},v=(n,i)=>{for(let o=0;o<x;o++)f.push(n+o,i+o,n+o+1,n+o+1,i+o,i+o+1)};for(let n=0;n<b-1;n++){let i=g[n],o=[n,n+1].map((t,a)=>{let c=g[a?n+1:n-1];if(!c)return i;let d=i[0]*c[0]+i[1]*c[1];if(Math.acos(Math.max(-1,Math.min(1,d)))>y)return i;let p=i[0]+c[0],A=i[1]+c[1],m=Math.hypot(p,A)||1;return[p/m,A/m]}),s=S(l[n][0],l[n][1],o[0][0],o[0][1]),r=S(l[n+1][0],l[n+1][1],o[1][0],o[1][1]);v(s,r)}return[[0,-1],[b-1,1]].forEach(([n,i])=>{let[o,s]=l[n];if(!F||o<=1e-6)return;let r=w.length/3;w.push(0,s,0),h.push(0,i,0);let t=S(o,s,0,i);for(let a=0;a<x;a++)i>0?f.push(r,t+a+1,t+a):f.push(r,t+a,t+a+1)}),X(w,h,f)}function ct(l){let x=[],y=[],F=[],w=[];l.forEach(([f,{at:b=[0,0,0],scale:g=1,turn:S=[0,0,0]}={},v=null])=>{let n=typeof g=="number"?[g,g,g]:g,i=nt(S),o=x.length/3,s=f.positions,r=f.normals;for(let t=0;t<s.length;t+=3){let a=s[t]*n[0],c=s[t+1]*n[1],d=s[t+2]*n[2];x.push(b[0]+i[0]*a+i[1]*c+i[2]*d,b[1]+i[3]*a+i[4]*c+i[5]*d,b[2]+i[6]*a+i[7]*c+i[8]*d);let p=r[t]/n[0],A=r[t+1]/n[1],m=r[t+2]/n[2],z=i[0]*p+i[1]*A+i[2]*m,C=i[3]*p+i[4]*A+i[5]*m,$=i[6]*p+i[7]*A+i[8]*m,I=Math.hypot(z,C,$)||1;y.push(z/I,C/I,$/I),v&&w.push(...v)}f.indices.forEach(t=>F.push(o+t))});let h=X(x,y,F);return h.extra=w.length?new Float32Array(w):null,h}function lt(l,x,y=16){let F=[],w=[],h=[],f=l.length,b=o=>{let s=l[Math.max(0,o-1)],r=l[Math.min(f-1,o+1)],t=[r[0]-s[0],r[1]-s[1],r[2]-s[2]],a=Math.hypot(...t)||1;return t.map(c=>c/a)},g=(o,s)=>[o[1]*s[2]-o[2]*s[1],o[2]*s[0]-o[0]*s[2],o[0]*s[1]-o[1]*s[0]],S=o=>{let s=Math.hypot(...o)||1;return o.map(r=>r/s)},v=b(0),n=S(g(v,Math.abs(v[1])<.9?[0,1,0]:[1,0,0]));for(let o=0;o<f;o++){let s=b(o),r=g(v,s);if(Math.hypot(...r)>1e-6){let a=S(g(s,n));n=S(g(a,s))}v=s;let t=g(v,n);for(let a=0;a<=y;a++){let c=a/y*2*Math.PI,d=n[0]*Math.cos(c)+t[0]*Math.sin(c),p=n[1]*Math.cos(c)+t[1]*Math.sin(c),A=n[2]*Math.cos(c)+t[2]*Math.sin(c);F.push(l[o][0]+x[o]*d,l[o][1]+x[o]*p,l[o][2]+x[o]*A),w.push(d,p,A)}}for(let o=0;o<f-1;o++)for(let s=0;s<y;s++){let r=o*(y+1)+s,t=r+y+1;h.push(r,r+1,t,r+1,t+1,t)}return[[0,-1],[f-1,1]].forEach(([o,s])=>{let r=F.length/3,t=b(o).map(p=>p*s),a=S(g(t,Math.abs(t[1])<.9?[0,1,0]:[1,0,0])),c=g(t,a),d=5;for(let p=0;p<=d;p++){let A=p/d*(Math.PI/2);for(let m=0;m<=y;m++){let z=m/y*2*Math.PI,C=Math.cos(A),$=(a[0]*Math.cos(z)+c[0]*Math.sin(z))*C+t[0]*Math.sin(A),I=(a[1]*Math.cos(z)+c[1]*Math.sin(z))*C+t[1]*Math.sin(A),K=(a[2]*Math.cos(z)+c[2]*Math.sin(z))*C+t[2]*Math.sin(A);F.push(l[o][0]+x[o]*$,l[o][1]+x[o]*I,l[o][2]+x[o]*K),w.push($,I,K)}}for(let p=0;p<d;p++)for(let A=0;A<y;A++){let m=r+p*(y+1)+A,z=m+y+1;s>0?h.push(m,m+1,z,m+1,z+1,z):h.push(m,z,m+1,m+1,z,z+1)}}),X(F,w,h)}function ft(l,x,y=32,F=12){let w=[];for(let h=0;h<=F;h++){let f=-Math.PI/2+h/F*2*Math.PI;w.push([l+x*Math.cos(f),x*Math.sin(f)])}return et(w,y,3.2,!1)}function ut(l,x,y,F,w,h=12,f=10){let b=[[0,0,0]],g=[[0,1,0]],S=0,v=0;for(let r=1;r<=h;r++){let t=y*(r/h);S+=Math.cos(t)*l/h,v+=Math.sin(t)*l/h,b.push([0,S,v]),g.push([0,Math.cos(t),Math.sin(t)])}let n=(r,t)=>{let a=r/h,c=t/f*2-1,d=x*Math.sin(Math.PI*(.1+.9*a))*(1-.15*a),[,p,A]=g[r],m=-A,z=p,C=F*c*c*d+w*d*Math.sin(9*c+7*a)*a;return[c*d,b[r][1]+m*C,b[r][2]+z*C]},i=[],o=[],s=[];for(let r=0;r<=h;r++)for(let t=0;t<=f;t++){let a=n(r,t),c=n(Math.min(h,r+1),t).map((m,z)=>m-n(Math.max(0,r-1),t)[z]),d=n(r,Math.min(f,t+1)).map((m,z)=>m-n(r,Math.max(0,t-1))[z]),p=[c[1]*d[2]-c[2]*d[1],c[2]*d[0]-c[0]*d[2],c[0]*d[1]-c[1]*d[0]],A=Math.hypot(...p)||1;p=p.map(m=>m/A),p[2]<0&&(p=p.map(m=>-m)),i.push(...a),o.push(...p)}for(let r=0;r<h;r++)for(let t=0;t<f;t++){let a=r*(f+1)+t;s.push(a,a+f+1,a+1,a+1,a+f+1,a+f+2)}return{sheet:{positions:new Float32Array(i),normals:new Float32Array(o),indices:new Uint16Array(s),extra:null},spine:b}}function nt([l,x,y]){let[F,w,h,f,b,g]=[Math.cos(l),Math.sin(l),Math.cos(x),Math.sin(x),Math.cos(y),Math.sin(y)];return[b*h,b*f*w-g*F,b*f*F+g*w,g*h,g*f*w+b*F,g*f*F-b*w,-f,h*w,h*F]}function X(l,x,y){return{positions:new Float32Array(l),normals:new Float32Array(x),indices:l.length/3>65535?new Uint32Array(y):new Uint16Array(y),extra:null}}export{Z as a,rt as b,et as c,ct as d,lt as e,ft as f,ut as g};
