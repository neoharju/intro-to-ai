import{p as f,q as d}from"./chunk-UVTULBTX.js";var c=12,_=`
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
`,w=`
in vec4 vColor;

void main() {
  writeColor(vColor.rgb, vColor.a);
}
`;function L(a,v){let{gl:o}=a,e=new Float32Array(v*c),i=null,l=!1,n={data:e,count:0,set(t,u,s,m,A,p,b,x,y,R,C,F){let r=t*c;e[r]=u,e[r+1]=s,e[r+2]=m,e[r+3]=x/2,e[r+4]=A,e[r+5]=p,e[r+6]=b,e[r+7]=0,e[r+8]=y,e[r+9]=R,e[r+10]=C,e[r+11]=F,l=!1},gpu(){let t=f(o,o.ARRAY_BUFFER,e.byteLength,o.DYNAMIC_DRAW);i={buffer:t,vao:d(o,[3,4,5].map((u,s)=>({buffer:t,location:u,size:4,stride:c*4,offset:s*16,divisor:1}))),program:a.program({vertex:_,fragment:w})},l=!1},draw(){if(!n.count)return;l||(o.bindBuffer(o.ARRAY_BUFFER,i.buffer),o.bufferSubData(o.ARRAY_BUFFER,0,e,0,n.count*c),l=!0);let t=i.program.color;o.useProgram(t.program),o.uniform1f(t.uniforms.uPixel,a.renderWidth/a.width),o.enable(o.BLEND),o.blendFunc(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA),o.depthMask(!1),o.disable(o.CULL_FACE),o.bindVertexArray(i.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,n.count),o.depthMask(!0),o.enable(o.CULL_FACE),o.disable(o.BLEND)}};return n}export{L as a};
