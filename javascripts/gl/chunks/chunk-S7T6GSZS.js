import{p as f,r as m,s as d}from"./chunk-NKX5VZJ7.js";var s=12,F=`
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
`,G=`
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
`;function W(u,w,h){let{gl:e}=u,o=new Float32Array(h*s),n=new Float32Array(3),t=null,c=!1,i={data:o,count:0,rim:n,set(r,v,l,g,p,R,y,A,P,z,C,b,x){let a=r*s;o[a]=v,o[a+1]=l,o[a+2]=g,o[a+3]=p,o[a+4]=R,o[a+5]=y,o[a+6]=A,o[a+7]=P,o[a+8]=z,o[a+9]=C,o[a+10]=b,o[a+11]=x,c=!1},gpu(){let r=f(e,e.ARRAY_BUFFER,o.byteLength,e.DYNAMIC_DRAW);t={buffer:r,mesh:m(e,w,{buffer:r,stride:s*4,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16},{location:5,size:4,offset:32}]}),program:u.program({vertex:F,fragment:G,shadow:!0})},c=!1},draw(r,v=0){if(!i.count)return;c||(e.bindBuffer(e.ARRAY_BUFFER,t.buffer),e.bufferSubData(e.ARRAY_BUFFER,0,o,0,i.count*s),c=!0);let l=r==="shadow"?t.program.shadow:t.program.color;e.useProgram(l.program),r!=="shadow"&&(e.uniform1f(l.uniforms.uGhost,v),e.uniform3f(l.uniforms.uRim,n[0],n[1],n[2])),d(e,t.mesh,i.count)}};return i}export{W as a};
