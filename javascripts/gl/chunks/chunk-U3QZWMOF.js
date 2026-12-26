import{r as m,s as f,u as d,v as w}from"./chunk-6WURGTSP.js";var s=12,N=`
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

color += uRim * pow(1.0 - max(dot(n, v), 0.0), 3.0);
writeColor(color, 1.0);
}
`;function S(u,p,g){let{gl:a}=u,o=new Float32Array(g*s),c=new Float32Array(3),l=null,i=0,t={data:o,count:0,rim:c,set(e,v,n,h,y,P,z,C,x,A,R,G,b){let r=e*s;o[r]=v,o[r+1]=n,o[r+2]=h,o[r+3]=y,o[r+4]=P,o[r+5]=z,o[r+6]=C,o[r+7]=x,o[r+8]=A,o[r+9]=R,o[r+10]=G,o[r+11]=b,i=0},gpu(){let e=m(a,a.ARRAY_BUFFER,o.byteLength,a.DYNAMIC_DRAW);l={buffer:e,mesh:d(a,p,{buffer:e,stride:s*4,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16},{location:5,size:4,offset:32}]}),program:u.program({vertex:N,fragment:W,shadow:!0})},i=0},draw(e,v=0){if(!t.count)return;i<t.count&&(f(a,l.buffer,o,t.count*s),i=t.count);let n=e==="shadow"?l.program.shadow:l.program.color;a.useProgram(n.program),e!=="shadow"&&(a.uniform1f(n.uniforms.uGhost,v),a.uniform3f(n.uniforms.uRim,c[0],c[1],c[2])),w(a,l.mesh,t.count)}};return t}export{S as a};
