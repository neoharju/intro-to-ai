import{q as m,r as f,t as d,u as w}from"./chunk-ORAVNI2I.js";var s=12,N=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 3) in vec4 aPlace;
layout(location = 4) in vec4 aScale;
layout(location = 5) in vec4 aColor;
out vec3 vWorld;
out vec3 vNormal;
flat out vec4 vColor;
flat out float vGlow;

void main() {
  float c = cos(aPlace.w);
  float s = sin(aPlace.w);
  vec3 p = aPosition * aScale.xyz;
  vec3 world = aPlace.xyz + vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  vec3 n = aNormal / aScale.xyz;

  vWorld = world;
  vNormal = vec3(c * n.x + s * n.z, n.y, -s * n.x + c * n.z);
  vColor = aColor;
  vGlow = aScale.w;
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(world, 1.0);
#else
  gl_Position = uViewProj * vec4(world, 1.0);
#endif
}
`,W=`
in vec3 vWorld;
in vec3 vNormal;
flat in vec4 vColor;
flat in float vGlow;
uniform float uGhost;
uniform vec3 uRim;

void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);

  if (uGhost > 0.0) {
    writeColor(vColor.rgb * 0.9, uGhost);
    return;
  }

  Material m;
  m.albedo = vColor.rgb;
  m.roughness = vColor.a;
  m.metalness = 0.0;
  m.emissive = vColor.rgb * vGlow;
  m.ao = 1.0;

  vec3 color = shade(m, vWorld, n, v, shadowAt(vWorld, n));
  // A rim of light along the silhouette (the dark theme's accent).
  color += uRim * pow(1.0 - max(dot(n, v), 0.0), 3.0);
  writeColor(color, 1.0);
}
`;function S(u,h,p){let{gl:r}=u,o=new Float32Array(p*s),c=new Float32Array(3),l=null,i=0,t={data:o,count:0,rim:c,set(a,v,n,g,y,P,z,C,x,A,R,G,b){let e=a*s;o[e]=v,o[e+1]=n,o[e+2]=g,o[e+3]=y,o[e+4]=P,o[e+5]=z,o[e+6]=C,o[e+7]=x,o[e+8]=A,o[e+9]=R,o[e+10]=G,o[e+11]=b,i=0},gpu(){let a=m(r,r.ARRAY_BUFFER,o.byteLength,r.DYNAMIC_DRAW);l={buffer:a,mesh:d(r,h,{buffer:a,stride:s*4,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16},{location:5,size:4,offset:32}]}),program:u.program({vertex:N,fragment:W,shadow:!0})},i=0},draw(a,v=0){if(!t.count)return;i<t.count&&(f(r,l.buffer,o,t.count*s),i=t.count);let n=a==="shadow"?l.program.shadow:l.program.color;r.useProgram(n.program),a!=="shadow"&&(r.uniform1f(n.uniforms.uGhost,v),r.uniform3f(n.uniforms.uRim,c[0],c[1],c[2])),w(r,l.mesh,t.count)}};return t}export{S as a};
