import{p as d,q as m}from"./chunk-UVTULBTX.js";var u=12,_=`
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
`;function L(a,l){let{gl:o}=a,e=new Float32Array(l*u),n=null,i=!1,c={data:e,count:0,set(t,s,f,v,A,p,x,b,R,y,F,C){let r=t*u;e[r]=s,e[r+1]=f,e[r+2]=v,e[r+3]=b/2,e[r+4]=A,e[r+5]=p,e[r+6]=x,e[r+7]=0,e[r+8]=R,e[r+9]=y,e[r+10]=F,e[r+11]=C,i=!1},gpu(){let t=d(o,o.ARRAY_BUFFER,e.byteLength,o.DYNAMIC_DRAW);n={buffer:t,vao:m(o,[3,4,5].map((s,f)=>({buffer:t,location:s,size:4,stride:u*4,offset:f*16,divisor:1}))),program:a.program({vertex:_,fragment:w})},i=!1},draw(){if(!c.count)return;i||(o.bindBuffer(o.ARRAY_BUFFER,n.buffer),o.bufferSubData(o.ARRAY_BUFFER,0,e,0,c.count*u),i=!0);let t=n.program.color;o.useProgram(t.program),o.uniform1f(t.uniforms.uPixel,a.renderWidth/a.width),o.enable(o.BLEND),o.blendFunc(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA),o.depthMask(!1),o.disable(o.CULL_FACE),o.bindVertexArray(n.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,c.count),o.depthMask(!0),o.enable(o.CULL_FACE),o.disable(o.BLEND)}};return c}function h(a=1){let l=a>>>0,o=()=>{l=l+1831565813>>>0;let e=l;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296};return o.normal=()=>{let e=1-o(),n=o();return Math.sqrt(-2*Math.log(e))*Math.cos(2*Math.PI*n)},o.int=e=>Math.floor(o()*e),o}export{h as a,L as b};
