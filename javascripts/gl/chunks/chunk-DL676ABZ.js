import{b as _,i as A}from"./chunk-Q5RVSU5T.js";var X=[.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104],v=[1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116],p=-12.47393,P=4.026069,y=1.18,T=1.22,I=[.2126,.7152,.0722],$=t=>t.map(o=>o.toPrecision(15)).join(", "),F=`
const mat3 AGX_IN = mat3(${$(X)});
const mat3 AGX_OUT = mat3(${$(v)});

vec3 agxCurve(vec3 x) {
  vec3 x2 = x * x;
  vec3 x4 = x2 * x2;
  return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
}

// Scene-linear light -> display-linear colour.
vec3 agx(vec3 color) {
  color = AGX_IN * max(color, vec3(1e-10));
  color = clamp(log2(color), ${p}, ${P});
  color = agxCurve((color - (${p})) / (${P-p}));
  float luma = dot(color, vec3(${I.join(", ")}));
  color = pow(max(color, vec3(0.0)), vec3(${y}));
  color = luma + ${T} * (color - luma);
  return pow(max(AGX_OUT * color, vec3(0.0)), vec3(2.2));
}
`;function G(t,o,c){let s=o[0],e=o[1],a=o[2];return c[0]=t[0]*s+t[3]*e+t[6]*a,c[1]=t[1]*s+t[4]*e+t[7]*a,c[2]=t[2]*s+t[5]*e+t[8]*a,c}function N(t){let o=t*t,c=o*o;return 15.5*c*o-40.14*c*t+31.96*c-6.868*o*t+.4298*o+.1191*t-.00232}function O(t,o=[0,0,0]){let c=G(X,t.map(a=>Math.max(a,1e-10)),[0,0,0]).map(a=>N((Math.min(P,Math.max(p,Math.log2(a)))-p)/(P-p))),s=c[0]*I[0]+c[1]*I[1]+c[2]*I[2],e=c.map(a=>s+T*(Math.max(a,0)**y-s));G(v,e,o);for(let a=0;a<3;a++)o[a]=Math.max(o[a],0)**2.2;return o}function U(t){let o=t.map(a=>Math.log2(Math.max(a,1e-6))),c=t.map(a=>Math.log2(Math.max(a,1e-4))+1),s=[0,0,0],e=a=>O(a.map(n=>2**n),s).map(n=>Math.log2(Math.max(n,1e-9)));for(let a=0;a<24;a++){let n=e(c),r=n.map((m,M)=>o[M]-m);if(Math.max(...r.map(Math.abs))<1e-7)break;let l=[0,1,2].map(m=>{let M=c.slice();return M[m]+=1e-4,e(M).map((f,x)=>(f-n[x])/1e-4)}),i=E(l,r);for(let m=0;m<3;m++)c[m]+=Math.max(-2,Math.min(2,i[m]))}return c.map(a=>2**a)}function E([t,o,c],s){let e=t[0]*(o[1]*c[2]-o[2]*c[1])-o[0]*(t[1]*c[2]-t[2]*c[1])+c[0]*(t[1]*o[2]-t[2]*o[1]);if(Math.abs(e)<1e-12)return[0,0,0];let a=(n,r,l)=>n[0]*(r[1]*l[2]-r[2]*l[1])-r[0]*(n[1]*l[2]-n[2]*l[1])+l[0]*(n[1]*r[2]-n[2]*r[1]);return[a(s,o,c)/e,a(t,s,c)/e,a(t,o,s)/e]}function j(t,o){let c=A(t,[0,0,0]);return U(c).map(s=>s/o)}function h(t,o,c,s,e,a){let n=_([0,0,0],c);t[o*8]=n[0],t[o*8+1]=n[1],t[o*8+2]=n[2],t[o*8+3]=s,t[o*8+4]=e[0]*a,t[o*8+5]=e[1]*a,t[o*8+6]=e[2]*a,t[o*8+7]=0}var w=[1,1,1];function z(t){let o=new Float64Array(27),c=4096,s=Math.PI*(3-Math.sqrt(5));for(let n=0;n<c;n++){let r=1-2*(n+.5)/c,l=Math.sqrt(1-r*r),i=Math.cos(s*n)*l,m=Math.sin(s*n)*l,M=[1,r,m,i,i*r,r*m,3*m*m-1,i*m,i*i-r*r];for(let f=0;f<5;f++){let x=f*8,b=Math.exp(t[x+3]*(t[x]*i+t[x+1]*r+t[x+2]*m-1));for(let u=0;u<9;u++)for(let g=0;g<3;g++)o[u*3+g]+=t[x+4+g]*b*M[u]}}let e=[.282095**2*Math.PI,...Array(3).fill(.488603**2*(2*Math.PI)/3),1.092548**2*Math.PI/4,1.092548**2*Math.PI/4,.315392**2*Math.PI/4,1.092548**2*Math.PI/4,.546274**2*Math.PI/4],a=new Float32Array(36);for(let n=0;n<9;n++)for(let r=0;r<3;r++)a[n*4+r]=o[n*3+r]*4*Math.PI/c*e[n];return a}function L(t,o){let c=new Float32Array(40),s=A(t.blue,[0,0,0]),e=A(t.orange,[0,0,0]),a=o?.9:1.05,n=j(t.surface2,a),r=n.map(l=>l/Math.max(...n));return o?(h(c,0,[-.55,.8,.4],5.5,[.86,.92,1],.85),h(c,1,[.85,.25,.45],2.2,e.map(l=>.35+l*.65),.22),h(c,2,[.15,.3,-.95],3.5,s.map(l=>.25+l),1.25),h(c,3,[0,1,0],.9,[.38,.47,.72],.2),h(c,4,[0,-1,0],1.2,r,.1)):(h(c,0,[-.55,.78,.42],4.5,[1,.985,.96],1.5),h(c,1,[.85,.3,.5],2.2,[.94,.97,1],.45),h(c,2,[.1,.35,-.95],3.5,w,.8),h(c,3,[0,1,0],.8,[.93,.96,1],.42),h(c,4,[0,-1,0],1.2,r,.35)),{env:c,sh:z(c),exposure:a,backdrop:n,dark:o,light:{direction:_([0,0,0],[-.42,.84,.36]),color:o?[.92,.96,1]:[1,.97,.93],intensity:o?2.2:2.6,shadow:o?.72:.5},fog:n,pool:o?.55:0}}export{F as a,j as b,L as c};
