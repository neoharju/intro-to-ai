import{r as L,s as S}from"./chunk-UVTULBTX.js";var T=4,j=8,N=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aTag;
uniform vec4 uPlace;
uniform vec4 uScale;
uniform vec2 uTilt;
uniform vec4 uPivot[${T}];
uniform vec4 uAxis[${T}];
out vec3 vWorld;
out vec3 vNormal;
flat out int vMaterial;

// Rodrigues' rotation of v about a unit axis.
vec3 turn(vec3 v, vec3 axis, float angle) {
  float c = cos(angle);
  float s = sin(angle);

  return v * c + cross(axis, v) * s + axis * dot(axis, v) * (1.0 - c);
}

void main() {
  int joint = int(aTag.x + 0.5);
  vec3 p = aPosition;
  vec3 n = aNormal;

  if (joint > 0) {
    vec4 pivot = uPivot[joint - 1];
    vec3 axis = uAxis[joint - 1].xyz;

    p = pivot.xyz + turn(p - pivot.xyz, axis, pivot.w);
    n = turn(n, axis, pivot.w);
  }

  // Squash and stretch about the feet (the figure's origin is on the ground).
  p *= uScale.xyz;
  n /= uScale.xyz;

  // A tilt about the origin: a pitch about x (a fish's leap, a boat that rocks), then a roll about z.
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
  vMaterial = int(aTag.y + 0.5);
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(world, 1.0);
#else
  gl_Position = uViewProj * vec4(world, 1.0);
#endif
}
`,W=`
in vec3 vWorld;
in vec3 vNormal;
flat in int vMaterial;
uniform vec4 uColor[${j}];
uniform vec4 uSurface[${j}];
uniform vec3 uTint;
uniform float uFlash;
uniform float uGlow;
uniform vec3 uRim;

void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);

  // Thin parts (leaves, the brim of a hat) are seen from both sides.
  if (!gl_FrontFacing) {
    n = -n;
  }

  vec4 colour = uColor[vMaterial];
  vec4 surface = uSurface[vMaterial];
  Material m;

  m.albedo = mix(colour.rgb, uTint, uFlash);
  m.roughness = colour.a;
  m.metalness = surface.z;
  m.emissive = m.albedo * (surface.y + uGlow) + uTint * uFlash * 0.6;
  m.ao = 1.0;

  float shadow = shadowAt(vWorld, n);
  vec3 color = shade(m, vWorld, n, v, shadow);
  float rim = pow(1.0 - max(dot(n, v), 0.0), 3.0);

  // Fur and felt: a soft sheen of light at grazing angles (the retroreflection of fibres), brighter in the light.
  color += m.albedo * surface.x * rim * (0.45 + 0.55 * shadow) * 1.6;
  // Light through thin leaves: their back, seen against the key light, glows a little.
  color += m.albedo * surface.w * max(dot(-n, uLightDir.xyz), 0.0) * uLightColor.rgb * uLightDir.w * 0.35;
  color += uRim * rim;
  writeColor(color, 1.0);
}
`,I=new WeakMap;function k(u){let m=I.get(u);return(!m||!u.gl.isProgram(m.color.program))&&(m=u.program({vertex:N,fragment:W,shadow:!0}),I.set(u,m)),m}function $(u,m,{twoSided:w=!1}={}){let{gl:h}=u,y=new Float32Array([0,0,0,0]),p=new Float32Array([1,1,1,0]),f=new Float32Array(2),g=new Float32Array(T*4),v=new Float32Array(T*4),A=new Float32Array(j*4),z=new Float32Array(j*4),s=new Float32Array(3),e=new Float32Array(3),o=0,i=0,r=!1,n=null;for(let t=0;t<T;t++)v[t*4+1]=1;return{place(t,c,a,x){y[0]=t,y[1]=c,y[2]=a,y[3]=x},scale(t,c,a){p[0]=t,p[1]=c,p[2]=a},tilt(t,c){f[0]=t,f[1]=c},joint(t,c,a,x,M,d,b,P){let F=(t-1)*4;g[F]=c,g[F+1]=a,g[F+2]=x,g[F+3]=P,v[F]=M,v[F+1]=d,v[F+2]=b},angle(t,c){g[(t-1)*4+3]=c},material(t,{color:c,roughness:a=.6,sheen:x=0,glow:M=0,metalness:d=0,translucency:b=0}){A[t*4]=c[0],A[t*4+1]=c[1],A[t*4+2]=c[2],A[t*4+3]=a,z[t*4]=x,z[t*4+1]=M,z[t*4+2]=d,z[t*4+3]=b},setGlow(t,c){z[t*4+1]=c},flash(t,c=1,a=0,x=0){o=t,s[0]=c,s[1]=a,s[2]=x},glow(t){i=t},show(t){r=!t},rim:e,gpu(){n={mesh:L(h,m),program:k(u)}},draw(t){if(!n||r)return;let c=t==="shadow"?n.program.shadow:n.program.color,a=c.uniforms;h.useProgram(c.program),h.uniform4fv(a.uPlace,y),h.uniform4fv(a.uScale,p),h.uniform2fv(a.uTilt,f),h.uniform4fv(a.uPivot,g),h.uniform4fv(a.uAxis,v),t!=="shadow"&&(h.uniform4fv(a.uColor,A),h.uniform4fv(a.uSurface,z),h.uniform3fv(a.uTint,s),h.uniform1f(a.uFlash,o),h.uniform1f(a.uGlow,i),h.uniform3fv(a.uRim,e)),w&&h.disable(h.CULL_FACE),S(h,n.mesh),w&&h.enable(h.CULL_FACE)}}}function R(u,m=32,w=.6,h=!0){let y=[],p=[],f=[],g=u.length,v=[];for(let s=0;s<g-1;s++){let e=u[s+1][0]-u[s][0],o=u[s+1][1]-u[s][1],i=Math.hypot(e,o)||1;v.push([o/i,-e/i])}let A=(s,e,o,i)=>{let r=y.length/3;for(let n=0;n<=m;n++){let l=n/m*2*Math.PI,t=Math.cos(l),c=Math.sin(l);y.push(s*t,e,s*c),p.push(o*t,i,o*c)}return r},z=(s,e)=>{for(let o=0;o<m;o++)f.push(s+o,e+o,s+o+1,s+o+1,e+o,e+o+1)};for(let s=0;s<g-1;s++){let e=v[s],o=[s,s+1].map((n,l)=>{let t=v[l?s+1:s-1];if(!t)return e;let c=e[0]*t[0]+e[1]*t[1];if(Math.acos(Math.max(-1,Math.min(1,c)))>w)return e;let a=e[0]+t[0],x=e[1]+t[1],M=Math.hypot(a,x)||1;return[a/M,x/M]}),i=A(u[s][0],u[s][1],o[0][0],o[0][1]),r=A(u[s+1][0],u[s+1][1],o[1][0],o[1][1]);z(i,r)}return[[0,-1],[g-1,1]].forEach(([s,e])=>{let[o,i]=u[s];if(!h||o<=1e-6)return;let r=y.length/3;y.push(0,i,0),p.push(0,e,0);let n=A(o,i,0,e);for(let l=0;l<m;l++)e>0?f.push(r,n+l+1,n+l):f.push(r,n+l,n+l+1)}),C(y,p,f)}function O(u){let m=[],w=[],h=[],y=[];u.forEach(([f,{at:g=[0,0,0],scale:v=1,turn:A=[0,0,0]}={},z=null])=>{let s=typeof v=="number"?[v,v,v]:v,e=G(A),o=m.length/3,i=f.positions,r=f.normals;for(let n=0;n<i.length;n+=3){let l=i[n]*s[0],t=i[n+1]*s[1],c=i[n+2]*s[2];m.push(g[0]+e[0]*l+e[1]*t+e[2]*c,g[1]+e[3]*l+e[4]*t+e[5]*c,g[2]+e[6]*l+e[7]*t+e[8]*c);let a=r[n]/s[0],x=r[n+1]/s[1],M=r[n+2]/s[2],d=e[0]*a+e[1]*x+e[2]*M,b=e[3]*a+e[4]*x+e[5]*M,P=e[6]*a+e[7]*x+e[8]*M,F=Math.hypot(d,b,P)||1;w.push(d/F,b/F,P/F),z&&y.push(...z)}f.indices.forEach(n=>h.push(o+n))});let p=C(m,w,h);return p.extra=y.length?new Float32Array(y):null,p}function q(u,m,w=16){let h=[],y=[],p=[],f=u.length,g=o=>{let i=u[Math.max(0,o-1)],r=u[Math.min(f-1,o+1)],n=[r[0]-i[0],r[1]-i[1],r[2]-i[2]],l=Math.hypot(...n)||1;return n.map(t=>t/l)},v=(o,i)=>[o[1]*i[2]-o[2]*i[1],o[2]*i[0]-o[0]*i[2],o[0]*i[1]-o[1]*i[0]],A=o=>{let i=Math.hypot(...o)||1;return o.map(r=>r/i)},z=g(0),s=A(v(z,Math.abs(z[1])<.9?[0,1,0]:[1,0,0]));for(let o=0;o<f;o++){let i=g(o),r=v(z,i);if(Math.hypot(...r)>1e-6){let l=A(v(i,s));s=A(v(l,i))}z=i;let n=v(z,s);for(let l=0;l<=w;l++){let t=l/w*2*Math.PI,c=s[0]*Math.cos(t)+n[0]*Math.sin(t),a=s[1]*Math.cos(t)+n[1]*Math.sin(t),x=s[2]*Math.cos(t)+n[2]*Math.sin(t);h.push(u[o][0]+m[o]*c,u[o][1]+m[o]*a,u[o][2]+m[o]*x),y.push(c,a,x)}}for(let o=0;o<f-1;o++)for(let i=0;i<w;i++){let r=o*(w+1)+i,n=r+w+1;p.push(r,r+1,n,r+1,n+1,n)}return[[0,-1],[f-1,1]].forEach(([o,i])=>{let r=h.length/3,n=g(o).map(a=>a*i),l=A(v(n,Math.abs(n[1])<.9?[0,1,0]:[1,0,0])),t=v(n,l),c=5;for(let a=0;a<=c;a++){let x=a/c*(Math.PI/2);for(let M=0;M<=w;M++){let d=M/w*2*Math.PI,b=Math.cos(x),P=(l[0]*Math.cos(d)+t[0]*Math.sin(d))*b+n[0]*Math.sin(x),F=(l[1]*Math.cos(d)+t[1]*Math.sin(d))*b+n[1]*Math.sin(x),E=(l[2]*Math.cos(d)+t[2]*Math.sin(d))*b+n[2]*Math.sin(x);h.push(u[o][0]+m[o]*P,u[o][1]+m[o]*F,u[o][2]+m[o]*E),y.push(P,F,E)}}for(let a=0;a<c;a++)for(let x=0;x<w;x++){let M=r+a*(w+1)+x,d=M+w+1;i>0?p.push(M,M+1,d,M+1,d+1,d):p.push(M,d,M+1,M+1,d,d+1)}}),C(h,y,p)}function H(u,m,w=32,h=12){let y=[];for(let p=0;p<=h;p++){let f=-Math.PI/2+p/h*2*Math.PI;y.push([u+m*Math.cos(f),m*Math.sin(f)])}return R(y,w,3.2,!1)}function J(u,m,w,h,y,p=12,f=10){let g=[[0,0,0]],v=[[0,1,0]],A=0,z=0;for(let r=1;r<=p;r++){let n=w*(r/p);A+=Math.cos(n)*u/p,z+=Math.sin(n)*u/p,g.push([0,A,z]),v.push([0,Math.cos(n),Math.sin(n)])}let s=(r,n)=>{let l=r/p,t=n/f*2-1,c=m*Math.sin(Math.PI*(.1+.9*l))*(1-.15*l),[,a,x]=v[r],M=-x,d=a,b=h*t*t*c+y*c*Math.sin(9*t+7*l)*l;return[t*c,g[r][1]+M*b,g[r][2]+d*b]},e=[],o=[],i=[];for(let r=0;r<=p;r++)for(let n=0;n<=f;n++){let l=s(r,n),t=s(Math.min(p,r+1),n).map((M,d)=>M-s(Math.max(0,r-1),n)[d]),c=s(r,Math.min(f,n+1)).map((M,d)=>M-s(r,Math.max(0,n-1))[d]),a=[t[1]*c[2]-t[2]*c[1],t[2]*c[0]-t[0]*c[2],t[0]*c[1]-t[1]*c[0]],x=Math.hypot(...a)||1;a=a.map(M=>M/x),a[2]<0&&(a=a.map(M=>-M)),e.push(...l),o.push(...a)}for(let r=0;r<p;r++)for(let n=0;n<f;n++){let l=r*(f+1)+n;i.push(l,l+f+1,l+1,l+1,l+f+1,l+f+2)}return{sheet:{positions:new Float32Array(e),normals:new Float32Array(o),indices:new Uint16Array(i),extra:null},spine:g}}function G([u,m,w]){let[h,y,p,f,g,v]=[Math.cos(u),Math.sin(u),Math.cos(m),Math.sin(m),Math.cos(w),Math.sin(w)];return[g*p,g*f*y-v*h,g*f*h+v*y,v*p,v*f*y+g*h,v*f*h-g*y,-f,p*y,p*h]}function C(u,m,w){return{positions:new Float32Array(u),normals:new Float32Array(m),indices:u.length/3>65535?new Uint32Array(w):new Uint16Array(w),extra:null}}export{$ as a,R as b,O as c,q as d,H as e,J as f};
