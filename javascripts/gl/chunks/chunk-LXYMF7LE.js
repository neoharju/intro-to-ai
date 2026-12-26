import{q as d,r as v,s as f}from"./chunk-ORAVNI2I.js";var c=12,g=`
layout(location = 3) in vec4 aFrom;
layout(location = 4) in vec4 aTo;
layout(location = 5) in vec4 aColor;
uniform float uPixel;
out vec4 vColor;

void main() {
  float end = float(gl_VertexID & 1);
  float side = float(gl_VertexID >> 1) * 2.0 - 1.0;
  vec4 a = uViewProj * vec4(aFrom.xyz, 1.0);
  vec4 b = uViewProj * vec4(aTo.xyz, 1.0);
  vec2 direction = normalize((b.xy / b.w - a.xy / a.w) * uViewport.xy + 1e-6);
  vec2 normal = vec2(-direction.y, direction.x);
  vec4 clip = mix(a, b, end);

  clip.xy += normal * side * aFrom.w * uPixel * 2.0 * uViewport.zw * clip.w;
  vColor = aColor;
  gl_Position = clip;
}
`,E=`
in vec4 vColor;

void main() {
  writeColor(vColor.rgb, vColor.a);
}
`;function P(i,m){let{gl:o}=i,e=new Float32Array(m*c),n=null,l=0,a={data:e,count:0,set(t,u,s,p,x,A,y,C,b,w,L,_){let r=t*c;e[r]=u,e[r+1]=s,e[r+2]=p,e[r+3]=C/2,e[r+4]=x,e[r+5]=A,e[r+6]=y,e[r+7]=0,e[r+8]=b,e[r+9]=w,e[r+10]=L,e[r+11]=_,l=0},gpu(){let t=d(o,o.ARRAY_BUFFER,e.byteLength,o.DYNAMIC_DRAW);n={buffer:t,vao:f(o,[3,4,5].map((u,s)=>({buffer:t,location:u,size:4,stride:c*4,offset:s*16,divisor:1}))),program:i.program({vertex:g,fragment:E})},l=0},draw(){if(!a.count)return;l<a.count&&(v(o,n.buffer,e,a.count*c),l=a.count);let t=n.program.color;o.useProgram(t.program),o.uniform1f(t.uniforms.uPixel,i.renderWidth/i.width),o.enable(o.BLEND),o.blendFunc(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA),o.depthMask(!1),o.disable(o.CULL_FACE),o.bindVertexArray(n.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,a.count),o.depthMask(!0),o.enable(o.CULL_FACE),o.disable(o.BLEND)}};return a}export{P as a};
