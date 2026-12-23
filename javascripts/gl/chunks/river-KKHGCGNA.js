import{a as J0,b as St,c as ct,d as C0,e as se,f as Ht}from"./chunk-H6UXZYL5.js";import{a as co,b as ae,e as re}from"./chunk-5VTKY4RW.js";import{B as ne,i as ee,j as so,n as To,o as zo,p as Jt,r as wt,s as bt,t as Ot,v as Po,w as So,x as Gt}from"./chunk-UVTULBTX.js";var R0=["f","w","g","c"];var Ro={f:8,w:4,g:2,c:1};var Uo=15,S0=(o,n)=>o&Ro[n]?1:0;function Ie(o){let n=S0(o,"f"),t=S0(o,"g"),e=[];return t!==n&&S0(o,"w")===t&&e.push("the wolf eats the goat"),t!==n&&S0(o,"c")===t&&e.push("the goat eats the cabbage"),e.length?e.join(" and "):null}function Wo(o){let n=S0(o,"f");return[null,"w","g","c"].filter(t=>t===null||S0(o,t)===n).map(t=>{let e=o^Ro.f^(t?Ro[t]:0);return{cargo:t,next:e,problem:Ie(e)}})}var Lo=(o,n,t)=>{if(t<=0)return Math.min(o,n);let e=Math.max(t-Math.abs(o-n),0)/t;return Math.min(o,n)-e*e*t*.25},ie=(o,n,t)=>{let e=Math.min(1,Math.max(0,(t-o)/(n-o)));return e*e*(3-2*e)};function Ce([o,n,t]){let[e,r,f,d,h,u]=[Math.cos(o),Math.sin(o),Math.cos(n),Math.sin(n),Math.cos(t),Math.sin(t)];return[h*f,h*d*r-u*e,h*d*e+u*r,u*f,u*d*r+h*e,u*d*e-h*r,-d,f*r,f*e]}function lo(o,n,t){let e=Math.imul(o,374761393)+Math.imul(n,668265263)+Math.imul(t,1274126177);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function ce(o,n,t){let e=Math.floor(o),r=Math.floor(n),f=Math.floor(t),d=o-e,h=n-r,u=t-f,l=d*d*(3-2*d),c=h*h*(3-2*h),m=u*u*(3-2*u),x=(P,S,I)=>P+(S-P)*I,k=P=>x(x(lo(e,r,P),lo(e+1,r,P),l),x(lo(e,r+1,P),lo(e+1,r+1,P),l),c);return x(k(f),k(f+1),m)*2-1}function le(o){let n={...o,k:o.k??.03,bone:o.bone??0,material:o.material??0,own:o.material!==void 0};if(o.kind==="ellipsoid"||o.kind==="box"){let[t,e,r]=o.r,f=o.turn?Ce(o.turn):null,d=o.kind==="box"?Math.hypot(t,e,r):Math.max(t,e,r),h=o.kind==="box"?Math.min(o.round??.004,t,e,r):0;Object.assign(n,{cx:o.at[0],cy:o.at[1],cz:o.at[2],rx:t-h,ry:e-h,rz:r-h,round:h,m:f?[f[0],f[3],f[6],f[1],f[4],f[7],f[2],f[5],f[8]]:null,box:[o.at[0]-d,o.at[1]-d,o.at[2]-d,o.at[0]+d,o.at[1]+d,o.at[2]+d]}),o.kind==="ellipsoid"&&Object.assign(n,{rx:t,ry:e,rz:r})}else{let[t,e,r]=o.a,[f,d,h]=o.b,[u,l]=o.r,c=f-t,m=d-e,x=h-r,k=c*c+m*m+x*x,P=u-l;Object.assign(n,{ax:t,ay:e,az:r,bax:c,bay:m,baz:x,l2:k,rr:P,a2:k-P*P,il2:1/k,r1:u,r2:l,box:[Math.min(t-u,f-l),Math.min(e-u,d-l),Math.min(r-u,h-l),Math.max(t+u,f+l),Math.max(e+u,d+l),Math.max(r+u,h+l)]})}return n}function jt(o,n,t,e){if(o.kind==="ellipsoid"||o.kind==="box"){let I=n-o.cx,U=t-o.cy,D=e-o.cz;if(o.m){let v0=o.m,T=v0[0]*I+v0[1]*U+v0[2]*D,F0=v0[3]*I+v0[4]*U+v0[5]*D,g0=v0[6]*I+v0[7]*U+v0[8]*D;I=T,U=F0,D=g0}if(o.kind==="box"){let v0=Math.abs(I)-o.rx,T=Math.abs(U)-o.ry,F0=Math.abs(D)-o.rz,g0=Math.max(v0,0),C=Math.max(T,0),Z=Math.max(F0,0);return Math.sqrt(g0*g0+C*C+Z*Z)+Math.min(Math.max(v0,T,F0),0)-o.round}let $=I/o.rx,X=U/o.ry,G0=D/o.rz,A0=Math.sqrt($*$+X*X+G0*G0),H0=$/o.rx,i0=X/o.ry,K0=G0/o.rz,K=Math.sqrt(H0*H0+i0*i0+K0*K0);return K>1e-12?A0*(A0-1)/K:-Math.min(o.rx,o.ry,o.rz)}let r=n-o.ax,f=t-o.ay,d=e-o.az,h=r*o.bax+f*o.bay+d*o.baz,u=h-o.l2,l=r*o.l2-o.bax*h,c=f*o.l2-o.bay*h,m=d*o.l2-o.baz*h,x=l*l+c*c+m*m,k=h*h*o.l2,P=u*u*o.l2,S=Math.sign(o.rr)*o.rr*o.rr*x;return Math.sign(u)*o.a2*P>S?Math.sqrt(x+P)*o.il2-o.r2:Math.sign(h)*o.a2*k<S?Math.sqrt(x+k)*o.il2-o.r1:(Math.sqrt(x*o.a2*o.il2)+h*o.rr)*o.il2-o.r1}function ue(o,n,t,e,r=0){let f=o.grain??70;return jt(o,n,t,e)-r+(o.ragged?o.ragged*(ce(n*f,t*f,e*f)+.5*ce(n*f*2.3+7.1,t*f*2.3+1.3,e*f*2.3+4.7)):0)}function Be(o,n,t,e,r=0){let f=o.soft??.003;return 1-ie(-f,f,ue(o,n,t,e,r))}function Mt({shapes:o,paints:n=[],step:t=.012,skeleton:e=null}){let r=v=>v.layer??(v.cut?1:0),f=o.map(le).sort((v,i)=>r(v)-r(i)),d=n.map(le),h=d.filter(v=>v.raise).map(v=>{let i=(v.soft??.003)+1.5*(v.ragged??0)+v.raise+2*t;return{p:v,box:v.box.map((b,W)=>b+(W<3?-i:i))}}),u=new Int8Array(16).fill(-1),l=new Float64Array(16).fill(.03),c=t,m=3*c,x=[1/0,1/0,1/0],k=[-1/0,-1/0,-1/0];e&&e.forEach(([v,i,,b])=>{u[v]=i,l[v]=b??.03});let P=v=>e?v.bone:0,S=(v,i)=>e?u[v]===i||u[i]===v:v!==i,I=v=>Math.max(v.k,e?l[v.bone]:0);f.forEach(v=>{v.group=P(v);for(let i=0;i<3;i++)x[i]=Math.min(x[i],v.box[i]-I(v)),k[i]=Math.max(k[i],v.box[i+3]+I(v))});let U=x.map(v=>v-m),D=Math.ceil((k[0]-x[0]+2*m)/c)+1,$=Math.ceil((k[1]-x[1]+2*m)/c)+1,X=Math.ceil((k[2]-x[2]+2*m)/c)+1,G0=6,A0=Math.ceil(D/G0),H0=Math.ceil($/G0),i0=Math.ceil(X/G0),K0=new Array(A0*H0*i0),K=G0*c;for(let v=0;v<i0;v++)for(let i=0;i<H0;i++)for(let b=0;b<A0;b++){let W=U[0]+b*K-c,t0=U[1]+i*K-c,L=U[2]+v*K-c,I0=W+K+2*c,O=t0+K+2*c,_=L+K+2*c,H=[];f.forEach((s0,$0)=>{let x0=I(s0)+2*c;s0.box[0]-x0<I0&&s0.box[3]+x0>W&&s0.box[1]-x0<O&&s0.box[4]+x0>t0&&s0.box[2]-x0<_&&s0.box[5]+x0>L&&H.push($0)}),K0[b+A0*(i+H0*v)]=H}let v0=(v,i,b)=>{let W=Math.min(A0-1,Math.max(0,Math.floor((v-U[0])/K))),t0=Math.min(H0-1,Math.max(0,Math.floor((i-U[1])/K))),L=Math.min(i0-1,Math.max(0,Math.floor((b-U[2])/K)));return K0[W+A0*(t0+H0*L)]},T=new Float64Array(16),F0=(v,i,b,W)=>{let t0=0;for(let O=0;O<W.length;O++){let _=f[W[O]],H=_.group,s0=1<<H;t0&s0?_.cut?T[H]=-Lo(-T[H],jt(_,v,i,b),_.k):T[H]=Lo(T[H],jt(_,v,i,b),_.k):_.cut||(T[H]=jt(_,v,i,b),t0|=s0)}let L=1e9,I0=0;for(let O=0;O<16;O++)t0&1<<O&&T[O]<L&&(L=T[O],I0=O);if(e)for(let O=1;O<16;O++){let _=u[O];_>0&&t0&1<<O&&t0&1<<_&&(L=Math.min(L,Lo(T[O],T[_],l[O])))}for(let O=0;O<h.length;O++){let{p:_,box:H}=h[O];v>H[0]&&v<H[3]&&i>H[1]&&i<H[4]&&b>H[2]&&b<H[5]&&(!_.bones||_.bones.includes(I0))&&(L-=_.raise*Be(_,v,i,b))}return L},g0=(v,i,b)=>F0(v,i,b,v0(v,i,b)),C=new Float32Array(D*$*X),Z=(v,i,b)=>v+D*(i+$*b);for(let v=0;v<X;v++)for(let i=0;i<$;i++)for(let b=0;b<D;b++){let W=K0[Math.min(A0-1,Math.floor(b/G0))+A0*(Math.min(H0-1,Math.floor(i/G0))+H0*Math.min(i0-1,Math.floor(v/G0)))];C[Z(b,i,v)]=W.length?F0(U[0]+b*c,U[1]+i*c,U[2]+v*c,W):K}let J=new Int32Array((D-1)*($-1)*(X-1)).fill(-1),T0=(v,i,b)=>v+(D-1)*(i+($-1)*b),m0=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],Tt=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],V0=new Float64Array(8),_0=[];for(let v=0;v<X-1;v++)for(let i=0;i<$-1;i++)for(let b=0;b<D-1;b++){let W=0;for(let _=0;_<8;_++)V0[_]=C[Z(b+m0[_][0],i+m0[_][1],v+m0[_][2])],W+=V0[_]<0?1:0;if(W===0||W===8)continue;let t0=0,L=0,I0=0,O=0;for(let _=0;_<12;_++){let[H,s0]=Tt[_];if(V0[H]<0!=V0[s0]<0){let $0=V0[H]/(V0[H]-V0[s0]);t0+=m0[H][0]+(m0[s0][0]-m0[H][0])*$0,L+=m0[H][1]+(m0[s0][1]-m0[H][1])*$0,I0+=m0[H][2]+(m0[s0][2]-m0[H][2])*$0,O+=1}}J[T0(b,i,v)]=_0.length/3,_0.push(U[0]+(b+t0/O)*c,U[1]+(i+L/O)*c,U[2]+(v+I0/O)*c)}let q0=[],_t=(v,i,b,W,t0,L,I0)=>{if(v<0||i<0||b<0||W<0)return;let O=ht=>[_0[ht*3],_0[ht*3+1],_0[ht*3+2]],[_,H,s0,$0]=[O(v),O(i),O(b),O(W)],x0=[s0[0]-_[0],s0[1]-_[1],s0[2]-_[2]],u0=[$0[0]-H[0],$0[1]-H[1],$0[2]-H[2]],o0=[x0[1]*u0[2]-x0[2]*u0[1],x0[2]*u0[0]-x0[0]*u0[2],x0[0]*u0[1]-x0[1]*u0[0]];o0[0]*t0+o0[1]*L+o0[2]*I0>=0?q0.push(v,i,b,v,b,W):q0.push(v,b,i,v,W,b)};for(let v=0;v<X;v++)for(let i=0;i<$;i++)for(let b=0;b<D;b++){let W=C[Z(b,i,v)];if(b<D-1&&i>0&&v>0&&i<$-1&&v<X-1&&W<0!=C[Z(b+1,i,v)]<0){let t0=W<0?1:-1;_t(J[T0(b,i-1,v-1)],J[T0(b,i,v-1)],J[T0(b,i,v)],J[T0(b,i-1,v)],t0,0,0)}if(i<$-1&&b>0&&v>0&&b<D-1&&v<X-1&&W<0!=C[Z(b,i+1,v)]<0){let t0=W<0?1:-1;_t(J[T0(b-1,i,v-1)],J[T0(b,i,v-1)],J[T0(b,i,v)],J[T0(b-1,i,v)],0,t0,0)}if(v<X-1&&b>0&&i>0&&b<D-1&&i<$-1&&W<0!=C[Z(b,i,v+1)]<0){let t0=W<0?1:-1;_t(J[T0(b-1,i-1,v)],J[T0(b,i-1,v)],J[T0(b,i,v)],J[T0(b-1,i,v)],0,0,t0)}}let B=_0.length/3,ft=new Float32Array(B*3),zt=new Float32Array(B*3),st=new Float32Array(B*4),h0=new Uint8Array(B),r0=new Uint8Array(B),L0=new Float32Array(B),c0=c*.5;for(let v=0;v<B;v++){let i=_0[v*3],b=_0[v*3+1],W=_0[v*3+2];for(let w0=0;w0<2;w0++){let a0=v0(i,b,W),b0=F0(i,b,W,a0),mt=(F0(i+c0,b,W,a0)-F0(i-c0,b,W,a0))/(2*c0),Q0=(F0(i,b+c0,W,a0)-F0(i,b-c0,W,a0))/(2*c0),Nt=(F0(i,b,W+c0,a0)-F0(i,b,W-c0,a0))/(2*c0),Dt=mt*mt+Q0*Q0+Nt*Nt;Dt>1e-12&&Math.abs(b0)<2*c&&(i-=b0*mt/Dt,b-=b0*Q0/Dt,W-=b0*Nt/Dt)}let t0=v0(i,b,W),L=g0(i+c0,b,W)-g0(i-c0,b,W),I0=g0(i,b+c0,W)-g0(i,b-c0,W),O=g0(i,b,W+c0)-g0(i,b,W-c0),_=Math.sqrt(L*L+I0*I0+O*O)||1;ft[v*3]=i,ft[v*3+1]=b,ft[v*3+2]=W,zt[v*3]=L/_,zt[v*3+1]=I0/_,zt[v*3+2]=O/_;let H=-1,s0=1/0,$0=-1,x0=1/0;for(let w0=0;w0<t0.length;w0++){let a0=f[t0[w0]],b0=jt(a0,i,b,W);a0.cut?a0.own&&Math.abs(b0)<x0&&(x0=Math.abs(b0),$0=t0[w0]):b0<s0&&(s0=b0,H=t0[w0])}let u0=H>=0?f[H]:f[0],o0=-1,ht=1/0;for(let w0=0;w0<t0.length;w0++){let a0=f[t0[w0]];if(!a0.cut&&a0.bone!==u0.bone&&S(a0.bone,u0.bone)){let b0=jt(a0,i,b,W);b0<ht&&(ht=b0,o0=t0[w0])}}let N0=$0>=0&&x0<Math.abs(s0)?f[$0].material:u0.material,at=N0,Z0=0;for(let w0=0;w0<d.length;w0++){let a0=d[w0];if(a0.bones&&!a0.bones.includes(u0.bone))continue;let b0=a0.soft??.003,mt=ue(a0,i,b,W,a0.raise?2*b0:0),Q0=1-ie(-b0,b0,mt);if(Q0<=0){N0===at&&mt<b0+2.5*c&&(at=a0.material);continue}N0===at&&(Z0=0),a0.material===at&&N0!==at?Z0+=(1-Z0)*Q0:a0.material===N0?Z0*=1-Q0:Q0>=Z0&&(Z0>.5&&(N0=at),at=a0.material,Z0=Q0)}Z0<=.002&&(Z0=0);let $t=u0.bone,Zt=o0>=0?f[o0].bone:$t,Mo=u[Zt]===$t?Zt:$t,yo=Math.max(e?l[Mo]*1.5:u0.k,.03),Qt=o0>=0?Math.min(1,Math.max(0,(ht-s0)/yo)):1;st[v*4]=$t+16*Zt,st[v*4+2]=.5*(1-Qt*Qt*(3-2*Qt)),h0[v]=N0,r0[v]=at,L0[v]=Z0}_e(q0,h0,r0,L0);for(let v=0;v<B;v++)st[v*4+1]=h0[v]+16*r0[v],st[v*4+3]=1-L0[v];return{positions:ft,normals:zt,indices:B>65535?new Uint32Array(q0):new Uint16Array(q0),extra:st}}function _e(o,n,t,e){let r=(l,c)=>n[l]===c&&e[l]<.999||t[l]===c&&e[l]>.001,f=new Map,d=(l,c)=>{let m=l*256+c;f.set(m,(f.get(m)||0)+1)};for(let l=0;l<o.length;l+=3){let c=[];for(let m=0;m<3;m++){let x=o[l+m];[n[x],t[x]].forEach(k=>{r(x,k)&&!c.includes(k)&&c.push(k)})}if(c.length===2){let m=Math.min(c[0],c[1])*16+Math.max(c[0],c[1]);for(let x=0;x<3;x++)d(o[l+x],m)}}let h=new Map;f.forEach((l,c)=>{let m=Math.floor(c/256),x=c%256,k=x>>4,P=x&15;[n[m],t[m]].every(I=>!r(m,I)||I===k||I===P)&&l>(h.get(m)||[0])[0]&&h.set(m,[l,k,P])}),h.forEach(([,l,c],m)=>{let x=(t[m]===c?e[m]:0)+(n[m]===c?1-e[m]:0);n[m]=l,t[m]=c,e[m]=Math.min(1,x)});let u=(l,c)=>(e[c]>=.999||n[c]===n[l])&&(e[c]<=.001||t[c]===t[l]);for(let l=0;l<o.length;l+=3){let[c,m,x]=[o[l],o[l+1],o[l+2]];u(x,c)&&u(x,m)||(u(c,m)&&u(c,x)?(o[l]=m,o[l+1]=x,o[l+2]=c):u(m,c)&&u(m,x)&&(o[l]=x,o[l+1]=c,o[l+2]=m))}}function Io(o,[n,t,e],[r,f,d],h=.01){let u=o.positions,l=null,c=-1/0;for(let m=0;m<u.length;m+=3){let x=u[m]-n,k=u[m+1]-t,P=u[m+2]-e,S=x*r+k*f+P*d,I=x-S*r,U=k-S*f,D=P-S*d;I*I+U*U+D*D<h*h&&S>c&&(c=S,l=[n+S*r,t+S*f,e+S*d])}return l}function io(o){let n=o.reduce((c,m)=>c+m.positions.length/3,0),t=o.reduce((c,m)=>c+m.indices.length,0),e=o[0].extra.length/(o[0].positions.length/3),r=new Float32Array(n*3),f=new Float32Array(n*3),d=new Float32Array(n*e),h=n>65535?new Uint32Array(t):new Uint16Array(t),u=0,l=0;return o.forEach(c=>{let m=c.positions.length/3;r.set(c.positions,u*3),f.set(c.normals,u*3),d.set(c.extra,u*e);for(let x=0;x<c.indices.length;x++)h[l+x]=c.indices[x]+u;u+=m,l+=c.indices.length}),{positions:r,normals:f,indices:h,extra:d}}var O0=Gt(1,22,14),Co=(o,n)=>St([[0,0],[o,0],[0,n]],16,1),$e=(o,n)=>o.map(([t,e,r])=>[t*n,e,r]),A=(o,n,t)=>[uo(o,1,n),uo(o,-1,t)];function uo(o,n,t){let e=f=>[f[0]*n,f[1],f[2]],r={...o,bone:t??o.bone};return o.at&&(r.at=e(o.at),r.turn=o.turn?[o.turn[0],o.turn[1]*n,o.turn[2]*n]:void 0),o.a&&(r.a=e(o.a),r.b=e(o.b)),r}var M=(o,n,t,e,r,f)=>({kind:"ellipsoid",at:o,r:n,k:t,bone:e,material:r,turn:f}),N=(o,n,t,e,r,f)=>({kind:"cone",a:o,b:n,r:t,k:e,bone:r,material:f}),y0=(o,n,t,e,r,f,d)=>({kind:"box",at:o,r:n,round:t,k:e,bone:r,material:f,turn:d}),rt=o=>({...o,cut:!0}),qt=o=>({...o,layer:2}),Q=(o,n)=>({...o,...n}),Vt=(o,n,t)=>[{...uo(o,1),bones:n},{...uo(o,-1),bones:t}],U0=(o,n)=>[o[0]+n[0],o[1]+n[1],o[2]+n[2]],tt=(o,n)=>[o[0]*n,o[1]*n,o[2]*n],fe=(o,n,t)=>[o[0]+(n[0]-o[0])*t,o[1]+(n[1]-o[1])*t,o[2]+(n[2]-o[2])*t],Bo=o=>[-o[0],o[1],o[2]],_o=o=>ct(o.map(([n,t,[e,r]])=>[n,t,[e,r,0,1]]));function $o(o,n,t,e,{white:r=-1,iris:f,pupil:d,irisSize:h=.5,bar:u=!1}){let l=Math.atan2(t[0],t[2]),m=[-Math.asin(t[1]),l,0],x=P=>U0(o,tt(t,n*P)),k=[[O0,{at:o,scale:n},[e,r>=0?r:f]]];return r>=0&&k.push([O0,{at:x(.93),scale:[n*h,n*h,n*.14],turn:m},[e,f]]),k.push([O0,{at:x(r>=0?1:.94),scale:u?[n*.62,n*.2,n*.1]:[n*h*.45,n*h*.45,n*.07],turn:m},[e,d]]),k}var to={skeleton:[[1,0,[0,.62,0]],[2,1,[0,.72,.36],.06],[3,2,[0,.81,.69],.02],[4,1,[0,.7,-.47],.05],[5,1,[.08,.6,.25],.06],[6,5,[.076,.135,.28],.03],[7,1,[-.08,.6,.25],.06],[8,7,[-.076,.135,.28],.03],[9,1,[.085,.68,-.36],.06],[10,9,[.095,.48,-.27],.04],[13,10,[.085,.24,-.45],.03],[11,1,[-.085,.68,-.36],.06],[12,11,[-.095,.48,-.27],.04],[14,12,[-.085,.24,-.45],.03]],mesh(){let o=[M([0,.6,.18],[.13,.19,.2],.06,1,0),M([0,.635,0],[.12,.155,.19],.07,1,0),M([0,.66,-.2],[.095,.115,.16],.07,1,0),M([0,.68,-.36],[.105,.115,.13],.06,1,0),M([0,.47,.25],[.075,.06,.07],.05,1,0),M([0,.75,.19],[.09,.06,.13],.06,1,0),...A(M([.075,.67,.24],[.05,.1,.075],.04,1,0,[.35,0,0])),N([0,.7,-.47],[0,.62,-.59],[.035,.058],.04,4,0),N([0,.62,-.59],[0,.49,-.66],[.058,.062],.03,4,0),N([0,.49,-.66],[0,.34,-.69],[.062,.03],.03,4,0),...A(N([.08,.6,.25],[.076,.36,.27],[.058,.036],.04,5,0),5,7),...A(N([.076,.36,.27],[.076,.135,.28],[.03,.022],.02,5,0),5,7),...A(M([.076,.135,.282],[.024,.026,.026],.015,6,0),6,8),...A(N([.076,.13,.282],[.075,.05,.3],[.022,.023],.015,6,0),6,8),...A(M([.075,.028,.318],[.033,.026,.045],.018,6,9),6,8),...A(N([.085,.68,-.36],[.095,.48,-.27],[.085,.05],.05,9,0),9,11),...A(M([.085,.6,-.33],[.06,.11,.09],.05,9,0,[-.35,0,0]),9,11),...A(N([.095,.48,-.27],[.085,.24,-.45],[.048,.024],.03,10,0),10,12),...A(M([.085,.24,-.455],[.022,.026,.026],.015,13,0),13,14),...A(N([.085,.24,-.45],[.08,.055,-.41],[.022,.021],.015,13,0),13,14),...A(M([.08,.027,-.386],[.031,.025,.043],.018,13,9),13,14)];[[6,8,.318],[13,14,-.386]].forEach(([r,f,d])=>[1,-1].forEach(h=>[-.012,0,.012].forEach(u=>{o.push(rt(y0([.077*h+u,.03,d+.03],[.0012,.02,.022],.001,.002,h>0?r:f)))})));let n=[M([0,.72,.42],[.12,.15,.12],.06,2,0),N([0,.7,.34],[0,.8,.5],[.1,.072],.05,2,0),M([0,.866,.6],[.078,.074,.088],.04,2,8),...A(M([.058,.82,.6],[.045,.052,.055],.035,2,8)),...A(M([.04,.888,.684],[.02,.01,.02],.015,2,8)),N([0,.856,.665],[0,.832,.848],[.047,.027],.035,2,8),...A(M([.022,.813,.77],[.018,.016,.07],.02,2,9)),M([0,.83,.856],[.02,.0165,.015],.008,2,2),M([0,.806,.76],[.024,.01,.07],.01,2,7),...A(rt(M([.041,.874,.698],[.013,.0085,.012],.006,2))),...A(qt(M([.041,.8835,.692],[.0138,.0058,.0098],.004,2,11,[0,0,-.25]))),...A(qt(M([.041,.864,.692],[.0122,.0045,.0085],.004,2,11,[0,0,-.25]))),...A(rt(M([.0085,.8265,.869],[.0042,.003,.004],.003,2,2))),N([0,.806,.68],[0,.8,.83],[.028,.015],.02,3,9),M([0,.808,.77],[.016,.006,.05],.008,3,7)],t=[Q(M([0,.42,.02],[.14,.12,.36]),{material:1,soft:.04,ragged:.02,grain:20}),Q(M([0,.62,.43],[.08,.15,.1]),{material:1,soft:.035,ragged:.015,grain:20}),Q(M([0,.83,-.08],[.115,.1,.42]),{material:4,soft:.05,ragged:.02,grain:15}),...Vt(Q(N([.076,.42,.27],[.076,0,.3],[.07,.07]),{material:10,soft:.05,ragged:.015}),[5,6],[7,8]),...Vt(Q(N([.09,.42,-.3],[.08,0,-.4],[.07,.07]),{material:10,soft:.05,ragged:.015}),[9,10,13],[11,12,14]),...Vt(Q(N([.076,.36,.305],[.076,.15,.31],[.014,.012]),{material:11,soft:.006,ragged:.004}),[5],[7]),...Vt(Q(M([.075,.03,.318],[.04,.035,.05]),{material:9,soft:.015}),[6],[8]),...Vt(Q(M([.08,.03,-.386],[.04,.035,.05]),{material:9,soft:.015}),[13],[14]),Q(M([0,.855,.67],[.1,.1,.13]),{material:8,soft:.03,ragged:.01,grain:40,bones:[2]}),...A(Q(M([.03,.81,.76],[.026,.026,.09]),{material:9,soft:.008,ragged:.004,grain:60,bones:[2,3]})),...A(Q(M([.062,.815,.62],[.04,.045,.055]),{material:9,soft:.02,ragged:.006,grain:50,bones:[2]})),Q(M([0,.874,.74],[.022,.012,.1]),{material:11,soft:.01,ragged:.003,grain:60,bones:[2]}),...A(Q(N([.031,.806,.7],[.015,.808,.842],[.006,.005]),{material:2,soft:.003,bones:[2]})),Q(M([0,.33,-.69],[.08,.08,.08]),{material:4,soft:.04,ragged:.01,grain:30,bones:[4]}),Q(M([0,.71,-.55],[.04,.04,.05]),{material:4,soft:.015,ragged:.008,grain:40,bones:[4]})],e=[];return[1,-1].forEach(r=>{e.push(...$o([.0405*r,.873,.6905],.0108,[.34*r,.05,.94],2,{iris:3,pupil:2,irisSize:.55}),[Co(.034,.092),{at:[.048*r,.928,.595],scale:[1,1,.5],turn:[-.18,0,-.28*r]},[2,10]],[Co(.024,.07),{at:[.048*r,.931,.604],scale:[1,1,.35],turn:[-.18,0,-.28*r]},[2,5]])}),[[6,8,.318],[13,14,-.386]].forEach(([r,f,d])=>[1,-1].forEach(h=>[-.018,-.006,.006,.018].forEach(u=>{e.push([Co(.0045,.016),{at:[.077*h+u,.012,d+.046],turn:[1.75,0,0]},[h>0?r:f,6]])}))),io([Mt({shapes:o,paints:t,step:.011,skeleton:to.skeleton}),Mt({shapes:n,paints:t,step:.0055,skeleton:to.skeleton}),_o(e)])}},oo={skeleton:[[1,0,[0,.55,0]],[2,1,[0,.61,.26],.06],[3,2,[0,.8,.53],.02],[4,1,[0,.655,-.45],.03],[5,1,[.072,.5,.235],.05],[6,5,[.07,.255,.252],.025],[7,1,[-.072,.5,.235],.05],[8,7,[-.07,.255,.252],.025],[9,1,[.085,.6,-.3],.08],[10,9,[.09,.44,-.2],.04],[13,10,[.076,.26,-.36],.025],[11,1,[-.085,.6,-.3],.08],[12,11,[-.09,.44,-.2],.04],[14,12,[-.076,.26,-.36],.025]],mesh(){let o=[M([0,.535,-.04],[.15,.165,.3],.06,1,0),M([0,.55,.19],[.12,.16,.13],.06,1,0),M([0,.43,.24],[.07,.06,.07],.05,1,0),M([0,.665,.17],[.055,.05,.13],.05,1,0),...A(M([.08,.6,.2],[.04,.09,.06],.04,1,0,[.3,0,0])),N([0,.67,.15],[0,.668,-.3],[.055,.058],.05,1,0),...A(M([.08,.668,-.25],[.024,.024,.03],.035,1,0)),...A(M([.045,.64,-.42],[.024,.024,.024],.025,1,0)),M([0,.6,-.34],[.115,.11,.12],.05,1,0),N([0,.6,.26],[0,.81,.45],[.085,.05],.05,2,0),M([0,.66,.335],[.055,.075,.055],.04,2,0),M([0,.75,.33],[.035,.08,.05],.04,2,0,[.7,0,0]),...A(N([.022,.63,.365],[.022,.575,.382],[.009,.011],.012,2,0)),N([0,.655,-.45],[0,.74,-.49],[.025,.012],.02,4,0),...A(N([.072,.5,.235],[.07,.255,.252],[.04,.024],.025,5,0),5,7),...A(M([.072,.43,.236],[.038,.07,.043],.03,5,0),5,7),...A(M([.07,.25,.258],[.024,.026,.025],.015,6,1),6,8),...A(N([.07,.25,.256],[.069,.06,.262],[.019,.016],.012,6,1),6,8),...A(M([.069,.058,.263],[.019,.02,.021],.012,6,1),6,8),...A(N([.069,.055,.264],[.069,.03,.276],[.017,.016],.008,6,1),6,8),...A(y0([.069,.017,.284],[.02,.017,.025],.008,.004,6,2,[.25,0,0]),6,8),...A(rt(y0([.069,.017,.302],[.0018,.022,.02],.001,.001,6,2)),6,8),...A(N([.085,.6,-.3],[.09,.44,-.2],[.062,.045],.04,9,0),9,11),...A(M([.07,.53,-.3],[.05,.105,.08],.05,9,0,[-.4,0,0]),9,11),...A(N([.09,.44,-.2],[.076,.26,-.36],[.042,.022],.025,10,0),10,12),...A(M([.087,.41,-.24],[.037,.065,.045],.03,10,0,[.7,0,0]),10,12),...A(M([.076,.258,-.365],[.02,.024,.026],.012,13,1),13,14),...A(M([.076,.272,-.386],[.012,.016,.014],.01,13,1),13,14),...A(N([.076,.255,-.36],[.072,.06,-.335],[.018,.015],.012,13,1),13,14),...A(M([.072,.058,-.333],[.019,.02,.021],.012,13,1),13,14),...A(N([.072,.055,-.332],[.072,.03,-.32],[.017,.016],.008,13,1),13,14),...A(y0([.072,.017,-.312],[.02,.017,.025],.008,.004,13,2,[.25,0,0]),13,14),...A(rt(y0([.072,.017,-.294],[.0018,.022,.02],.001,.001,13,2)),13,14)],n=Math.atan2(.86,.5),t=[M([0,.86,.47],[.044,.048,.05],.035,2,0),N([0,.872,.5],[0,.8,.645],[.046,.022],.03,2,0),...A(M([.03,.83,.525],[.019,.03,.036],.025,2,0)),M([0,.786,.656],[.022,.02,.021],.015,2,0),M([0,.775,.664],[.019,.008,.016],.01,2,0),...A(M([.04,.892,.508],[.017,.01,.02],.015,2,0)),...A(rt(M([.0465,.876,.515],[.012,.012,.013],.006,2))),...A(qt(M([.0478,.8835,.5165],[.0135,.0058,.0105],.004,2,0,[0,n,0]))),...A(qt(M([.0478,.8685,.5165],[.012,.0045,.0095],.004,2,0,[0,n,0]))),...A(rt(M([.0105,.789,.68],[.0038,.0062,.0045],.003,2,2,[0,0,.4]))),rt(M([0,.767,.655],[.021,.0015,.024],.002,2,2)),N([0,.8,.52],[0,.773,.642],[.024,.012],.02,3,0),M([0,.756,.598],[.009,.026,.027],.012,3,7),M([0,.722,.603],[.0075,.034,.019],.012,3,7),N([0,.7,.606],[0,.668,.612],[.0065,.0015],.008,3,7)],e=[0,.68,.332],r=[0,-.669,.743],f=[...A(Q(M([.027,.848,.572],[.011,.013,.085],0,0,0,[.55,0,0]),{material:1,soft:.002,ragged:.002,grain:120,bones:[2]})),Q(M([0,.786,.655],[.038,.032,.034]),{material:1,soft:.004,ragged:.003,grain:90,bones:[2,3]}),...A(Q(M([.03,.62,-.44],[.034,.05,.04]),{material:1,soft:.004,ragged:.003,grain:80,bones:[1,4]})),Q(y0(e,[.12,.012,.12],.004,0,0,0,[.733,0,0]),{material:5,raise:.009,soft:.0015,bones:[2]})],d=Mt({shapes:o,paints:f,step:.01,skeleton:oo.skeleton}),h=Io(d,e,r,.012)||U0(e,tt(r,.05)),u=[[O0,{at:U0(h,[0,-.005,.004]),scale:.0075},[2,5]],[St([[0,.012],[.008,.01],[.014,-.012],[.016,-.024],[0,-.024]],18,.6),{at:U0(h,[0,-.008,.006])},[2,6]]];return[1,-1].forEach(l=>{u.push(...$o([.0468*l,.876,.514],.0125,[.86*l,.1,.5],2,{iris:3,pupil:8,bar:!0}),[O0,{at:[.076*l,.925,.474],scale:[.052,.0055,.023],turn:[.4,-.5*l,.75*l]},[2,1]],[O0,{at:[.078*l,.9265,.4755],scale:[.025,.0045,.01],turn:[.4,-.5*l,.75*l]},[2,0]],[C0($e([[.027,.893,.462],[.032,.94,.44],[.041,.975,.4],[.05,.99,.35],[.058,.982,.3],[.062,.962,.262]],l),[.017,.015,.012,.0085,.005,.002],12),{},[2,4]])}),io([d,Mt({shapes:t,paints:f,step:.0055,skeleton:oo.skeleton}),_o(u)])}},it=.38,Ut=[Math.sin(it),-Math.cos(it),0],Rt=[.185,1.415,-.01],lt=U0(Rt,tt(Ut,.29)),yt=U0(lt,tt(Ut,.255)),Lt={skeleton:[[1,0,[0,.95,0]],[2,1,[0,1.06,-.01],.06],[3,2,[0,1.5,-.005],.035],[4,2,Rt,.05],[5,4,lt,.03],[6,2,Bo(Rt),.05],[7,6,Bo(lt),.03],[8,1,[.092,.92,0],.05],[9,8,[.098,.49,.012],.035],[10,1,[-.092,.92,0],.05],[11,10,[-.098,.49,.012],.035],[12,9,[.1,.09,-.005],.02],[13,11,[-.1,.09,-.005],.02],[14,5,yt,.015],[15,7,Bo(yt),.015]],hips:.93,arm:{shoulder:Rt,elbow:lt,wrist:yt,along:Ut,out:it,grip:.075},mesh(){let o=[M([0,.955,-.005],[.158,.105,.112],.05,1,2),...A(M([.072,.9,-.05],[.082,.09,.075],.04,1,2)),M([0,.865,0],[.09,.05,.075],.04,1,2),M([0,1.1,0],[.148,.13,.108],.06,2,1),M([0,1.27,0],[.168,.15,.112],.06,2,1),...A(M([.068,1.285,.048],[.07,.065,.055],.04,2,1)),...A(M([.085,1.33,-.05],[.075,.1,.055],.04,2,1)),...A(N([.045,1.455,-.015],[.16,1.43,-.01],[.055,.048],.04,2,1)),...A(M(U0(Rt,[.012,-.015,0]),[.055,.08,.06],.03,4,1,[0,0,it]),4,6),...A(N(Rt,lt,[.046,.039],.02,4,1),4,6),...A(M(U0(fe(Rt,lt,.5),[0,0,.012]),[.039,.07,.04],.03,4,1,[0,0,it]),4,6),...A(N(lt,yt,[.037,.026],.015,5,0),5,7),...A(M(U0(fe(lt,yt,.3),[0,0,.006]),[.04,.07,.036],.025,5,0,[0,0,it]),5,7),...A(N([.092,.93,0],[.098,.5,.012],[.088,.066],.025,8,2),8,10),...A(M([.098,.49,.024],[.06,.063,.058],.03,9,2),9,11),...A(N([.098,.49,.012],[.1,.15,0],[.062,.06],.02,9,2),9,11),...A(M([.1,.14,0],[.065,.028,.068],.015,9,2),9,11),...A(N([.1,.17,-.01],[.1,.08,-.004],[.05,.052],.015,12,3),12,13),...A(y0([.1,.053,.036],[.047,.041,.106],.016,.02,12,3),12,13),...A(M([.1,.044,.136],[.046,.032,.05],.018,12,3),12,13),...A(y0([.1,.01,.045],[.049,.01,.138],.006,.006,12,6),12,13),...A(y0([.1,.026,-.055],[.046,.02,.036],.008,.006,12,6),12,13)],n=[N([0,1.43,-.015],[0,1.57,.005],[.057,.05],.03,3,0),M([0,1.665,-.012],[.074,.088,.094],.03,3,0),M([0,1.622,.028],[.064,.08,.072],.035,3,0),M([0,1.58,.035],[.057,.04,.062],.03,3,0),M([0,1.556,.074],[.027,.022,.022],.02,3,0),...A(M([.046,1.636,.058],[.022,.016,.02],.02,3,0)),M([0,1.688,.073],[.05,.012,.017],.02,3,0),...A(rt(M([.032,1.666,.084],[.018,.012,.014],.01,3))),...A(qt(M([.032,1.676,.0745],[.0155,.0068,.0105],.004,3,0,[-.1,0,0]))),...A(qt(M([.032,1.6555,.0745],[.0145,.0048,.0095],.004,3,0))),N([0,1.673,.088],[0,1.633,.111],[.0075,.0125],.012,3,0),M([0,1.629,.11],[.0115,.0105,.0115],.008,3,0),...A(M([.0125,1.623,.1],[.0085,.0068,.0085],.006,3,0)),...A(rt(M([.0066,1.618,.1062],[.0032,.002,.0036],.002,3,11))),M([0,1.5975,.091],[.022,.0058,.01],.006,3,11),M([0,1.5865,.0885],[.0195,.0065,.0105],.006,3,11),...A(M([.075,1.646,-.008],[.011,.03,.019],.01,3,0,[0,-.3,0])),...A(rt(M([.082,1.645,-.004],[.005,.017,.01],.004,3)))],t=[];[[1,14],[-1,15]].forEach(([l,c])=>{let m=[l*Math.cos(it),Math.sin(it),0],x=[l*Ut[0],Ut[1],0],k=[l*yt[0],yt[1],yt[2]],P=(I,U,D)=>U0(k,U0(tt(x,I),U0([0,0,U],tt(m,D)))),S=(I,U)=>U0(tt(x,Math.cos(U)*I),tt(m,-Math.sin(U)*I));t.push(N(P(-.03,0,0),P(.012,0,0),[.026,.026],.01,c,0),y0(P(.05,0,0),[.014,.046,.041],.012,.01,c,0,[0,0,l*it]),M(P(.035,.022,-.008),[.016,.026,.018],.01,c,0,[0,0,l*it])),[[.03,.075],[.01,.082],[-.01,.077],[-.03,.063]].forEach(([I,U])=>{let D=P(.095,I,0),$=U0(D,tt(S(1,.12),U*.55)),X=U0($,tt(S(1,.7),U*.45));t.push(N(D,$,[.0088,.0078],.003,c,0),N($,X,[.0078,.0066],.003,c,0))}),t.push(N(P(.02,.026,-.004),P(.055,.048,-.012),[.012,.0098],.006,c,0),N(P(.055,.048,-.012),P(.085,.058,-.022),[.0098,.0082],.004,c,0))});let e={material:2,raise:.0065,soft:.0015,bones:[2]},r={material:7,raise:.004,soft:.003,ragged:.004,grain:90,bones:[3]},f=[Q(y0([0,1.035,0],[.25,.04,.25],.012),{...e,bones:[1,2]}),Q(y0([0,.94,0],[.25,.065,.25],.01),{material:2,soft:.002,bones:[2]}),Q(y0([0,1.21,.2],[.098,.155,.2],.025),e),Q(y0([0,1.265,.2],[.048,.042,.2],.008),{...e,raise:.0035,soft:.0012}),Q(y0([0,1.1,-.2],[.11,.07,.2],.03),e),...A(Q(y0([.092,1.41,.1],[.02,.065,.1],.004,0,0,0,[0,0,-.34]),e)),...A(Q(y0([.09,1.3,-.1],[.02,.17,.1],.004,0,0,0,[0,0,-.14]),e)),Q(M([0,1.452,-.006],[.072,.028,.07]),{material:1,raise:.006,soft:.002,bones:[2]}),...Vt(Q(N(U0(lt,tt(Ut,-.06)),U0(lt,tt(Ut,-.012)),[.066,.066]),{material:1,raise:.008,soft:.002}),[4],[6]),Q(y0([0,1.72,-.03],[.095,.048,.08],.03),r),Q(y0([0,1.66,-.085],[.09,.07,.05],.035),r),...A(Q(y0([.07,1.645,.008],[.008,.024,.007],.006),{...r,raise:.0015,soft:.004,ragged:.003,grain:140})),...A(Q(M([.033,1.6925,.084],[.018,.0048,.012],0,0,0,[0,0,-.12]),{...r,raise:.0025,soft:.0015,ragged:.0015,grain:160})),Q(M([0,1.567,.048],[.07,.056,.072]),{...r,raise:.008,soft:.004,ragged:.005}),Q(M([0,1.6025,.096],[.031,.0085,.02]),{...r,raise:.0035,soft:.002,ragged:.002,grain:140}),Q(M([0,1.5865,.095],[.016,.0055,.012]),{material:11,soft:.0015,bones:[3]})],d=Mt({shapes:o,paints:f,step:.0095,skeleton:Lt.skeleton}),h=[0,1.712,-.012],u=[[St([[.09,.002],[.17,-.002],[.212,-.014],[.216,-.02],[.206,-.02],[.168,-.01],[.09,-.008]],56,.5,!1),{at:h},[3,4]],[St([[.095,-.01],[.093,.04],[.086,.078],[.072,.1],[.05,.11],[.022,.106],[0,.101]],48,.6),{at:h},[3,4]],[St([[.0955,0],[.0958,.026],[.0945,.028]],48,.6,!1),{at:U0(h,[0,.002,0])},[3,5]]];return[1,-1].forEach(l=>{u.push(...$o([.032*l,1.6655,.069],.0118,[0,0,1],3,{white:8,iris:9,pupil:6,irisSize:.5}));let c=Io(d,[.078*l,1.352,0],[0,0,1],.008);c&&u.push([O0,{at:c,scale:[.009,.009,.004]},[2,10]])}),io([d,Mt({shapes:n,paints:f,step:.0045,skeleton:Lt.skeleton}),Mt({shapes:t,step:.004,skeleton:Lt.skeleton}),_o(u)])}},No={joints:{leaves:[0,.03,0,0,1,0]},mesh(){let o=[[O0,{at:[0,.112,0],scale:[.084,.08,.084]},[0,0]],[C0([[0,.03,0],[0,0,0]],[.034,.03]),{},[0,3]]],n=Ht(.15,.1,-.75,-.3,.04),t=Ht(.17,.13,.55,-.45,.08);for(let e=0;e<6;e++){let r=e/6*2*Math.PI+.3;o.push([n.sheet,{at:[Math.sin(r)*.07,.035,Math.cos(r)*.07],turn:[0,r,0]},[0,1]])}for(let e=0;e<8;e++){let r=e/8*2*Math.PI,f=[Math.sin(r)*.088,.012,Math.cos(r)*.088],d=t.spine.slice(0,10);o.push([t.sheet,{at:f,turn:[.12,r,0]},[1,2]],[C0(d.map(([h,u,l])=>[h,u,l+.004]),d.map((h,u)=>.006*(1-u/11)),6),{at:f,turn:[.12,r,0]},[1,3]])}return ct(o)}},d0={length:1.7,beam:.55,sheer:.17,rise:.12,keel:-.24,rocker:.25,thickness:.025,floor:-.143},Et={seat:-.55,oarlocks:-.85,cargo:.6,lift:.1};function eo(o){return d0.beam*Math.max(0,1-Math.abs(o)**2.4)**.62}function Wt(o,n,t){let{length:e,sheer:r,rise:f,keel:d,rocker:h}=d0,u=Math.max(0,eo(o)-t),l=r+f*o*o,c=d*(1-h*o*o)+t;return[e*o,l-(l-c)*Math.sin(n)**1.5,u*Math.cos(n)]}function Ne(o){return Math.max(0,eo(o/d0.length)-d0.thickness)}function fo(o){let n=Et.oarlocks/d0.length;return[Et.oarlocks,d0.sheer+d0.rise*n*n+Et.lift,o*eo(n)]}function Do(){let o=[],n=[],t=[];return{vertex(e,r){return o.push(e[0],e[1],e[2]),n.push(r[0],r[1],r[2]),o.length/3-1},quad(e,r,f,d,h){let u=S=>[o[S*3],o[S*3+1],o[S*3+2]],[l,c,m]=[u(e),u(r),u(f)],x=[c[0]-l[0],c[1]-l[1],c[2]-l[2]],k=[m[0]-l[0],m[1]-l[1],m[2]-l[2]],P=[x[1]*k[2]-x[2]*k[1],x[2]*k[0]-x[0]*k[2],x[0]*k[1]-x[1]*k[0]];P[0]*h[0]+P[1]*h[1]+P[2]*h[2]>=0?t.push(e,r,f,e,f,d):t.push(e,f,r,e,d,f)},geometry(){return{positions:new Float32Array(o),normals:new Float32Array(n),indices:o.length/3>65535?new Uint32Array(t):new Uint16Array(t),extra:null}}}}function he(o,n){let r=Do(),f=[],d=.001;for(let h=0;h<=56;h++){let u=-1+2*h/56,l=[];for(let c=0;c<=18;c++){let m=Math.PI*c/18,x=Wt(u,m,o),k=Wt(Math.min(1,u+d),m,o).map(($,X)=>$-Wt(Math.max(-1,u-d),m,o)[X]),P=Wt(u,m+d,o).map(($,X)=>$-Wt(u,m-d,o)[X]),S=[P[1]*k[2]-P[2]*k[1],P[2]*k[0]-P[0]*k[2],P[0]*k[1]-P[1]*k[0]],I=(d0.sheer+d0.keel)/2,U=[0,x[1]-I,x[2]],D=Math.hypot(...S)||1;S=S.map($=>$/D),S[1]*U[1]+S[2]*U[2]<0===n&&(S=S.map($=>-$)),l.push({index:r.vertex(x,S),n:S})}f.push(l)}for(let h=0;h<56;h++)for(let u=0;u<18;u++){let l=f[h][u],c=l.n;r.quad(l.index,f[h+1][u].index,f[h+1][u+1].index,f[h][u+1].index,c)}return r.geometry()}function De(){let n=Do();return[0,Math.PI].forEach(t=>{let e=null;for(let r=0;r<=56;r++){let f=-1+2*r/56,d=n.vertex(Wt(f,t,0),[0,1,0]),h=n.vertex(Wt(f,t,d0.thickness),[0,1,0]);e&&n.quad(e[0],d,h,e[1],[0,1,0]),e=[d,h]}}),n.geometry()}var Oo={mesh(){let{length:o,sheer:n,rise:t,keel:e,rocker:r}=d0,f=l=>{let c=[];for(let m=0;m<=24;m++){let x=-.96+1.92*m/24;c.push([o*x,n+t*x*x+.012,l*(eo(x)+.008)])}return C0(c,c.map(()=>.016),8)},d=l=>{let c=Ne(l)*.92;return[So(.11,.016,c,.012,2),{at:[l,d0.floor+.285,0]},[0,1]]},h=[[he(0,!0),{},[0,0]],[he(d0.thickness,!1),{},[0,1]],[De(),{},[0,3]],[f(1),{},[0,3]],[f(-1),{},[0,3]],[So(.95,.012,.2,.01,2),{at:[0,d0.floor-.012,0]},[0,1]],d(Et.seat),d(1.25)];[-1,1].forEach(l=>{h.push([C0([[l*o,e*(1-r),0],[l*(o+.025),n+t+.035,0]],[.024,.02],8),{},[0,3]])});let u=[];for(let l=0;l<=16;l++){let c=-.97+1.94*l/16;u.push([o*c,e*(1-r*c*c)-.01,0])}return h.push([C0(u,u.map(()=>.02),6),{},[0,3]]),[-1,1].forEach(l=>{let[c,m,x]=fo(l);h.push([C0([[c,m-Et.lift,x],[c,m-.008,x]],[.012,.012],6),{},[0,4]],[se(.024,.006,16,6),{at:[c,m,x],turn:[0,0,Math.PI/2]},[0,4]])}),ct(h)},lid(){let n=Do(),t=null;for(let e=0;e<=56;e++){let r=-1+2*e/56,f=d0.sheer+d0.rise*r*r-.012,d=Math.max(0,eo(r)-d0.thickness),h=n.vertex([d0.length*r,f,d],[0,1,0]),u=n.vertex([d0.length*r,f,-d],[0,1,0]);t&&n.quad(t[0],h,u,t[1],[0,1,0]),t=[h,u]}return ct([[n.geometry(),{},[0,0]]])}},me={mesh(){return ct([[C0([[0,0,-.74],[0,0,-.6]],[.02,.02],10),{},[0,1]],[C0([[0,0,-.6],[0,0,.3],[0,0,1.22]],[.022,.024,.019],10),{},[0,0]],[C0([[0,0,-.06],[0,0,.09]],[.028,.028],10),{},[0,1]],[O0,{at:[0,0,1.43],scale:[.01,.078,.25]},[0,0]]])}},Go={joints:{tail:[0,0,-.07,0,1,0]},mesh(){let n=[[St([[0,-.085],[.012,-.075],[.026,-.045],[.032,-.005],[.028,.035],[.017,.065],[0,.085]],18,1.2),{scale:[.72,1,1],turn:[Math.PI/2,0,0]},[0,0]],[O0,{at:[0,-.011,.004],scale:[.02,.02,.064]},[0,1]],[O0,{at:[0,.017,-.098],scale:[.004,.028,.017],turn:[.65,0,0]},[1,2]],[O0,{at:[0,-.017,-.098],scale:[.004,.028,.017],turn:[-.65,0,0]},[1,2]],[O0,{at:[0,.031,-.004],scale:[.003,.016,.03],turn:[-.35,0,0]},[0,2]]];return[1,-1].forEach(t=>{n.push([O0,{at:[.021*t,-.012,.028],scale:[.013,.003,.016],turn:[0,0,.5*t]},[0,2]],[O0,{at:[.0175*t,.007,.052],scale:.0058},[0,3]])}),ct(n)}};function de({stones:o=[],cattails:n=[],bushes:t=[],flowers:e=[]}){let r=Gt(1,14,9),f=Gt(1,16,10),d=Gt(1,6,4),h=[];return o.forEach(([u,l,c,m,x,k,P,S])=>{h.push([r,{at:[u,l,c],scale:[m,x,k],turn:[.25*Math.sin(P*3),P,.2*Math.cos(P*5)]},[0,S?1:0]])}),n.forEach(([u,l,c,m,x,k])=>{let P=Math.sin(k)*x,S=Math.cos(k)*x,I=U=>[u+P*U*U,l+m*U,c+S*U*U];h.push([C0([I(0),I(.45),I(.8),I(1.08)],[.004,.0035,.003,.001],6),{},[0,2]],[C0([I(.76),I(.95)],[.0095,.0095],8),{},[0,3]]);for(let U=0;U<2;U++){let D=k+(U?2.2:-1.9),$=Ht(m*(.75+.15*U),.011,.75,-.3,0,7,2).sheet;h.push([$,{at:[u,l,c],turn:[0,D,0]},[0,2]])}}),t.forEach(([u,l,c,m])=>{[[0,.55,0,.62],[.45,.4,.15,.48],[-.42,.42,.1,.5],[.1,.36,.45,.46],[-.15,.4,-.4,.5],[.25,.86,-.05,.42],[-.22,.8,.15,.4]].forEach(([x,k,P,S],I)=>{h.push([f,{at:[u+x*m,l+k*m,c+P*m],scale:S*m},[0,I%3===1?5:4]])})}),e.forEach(([u,l,c,m,x])=>{h.push([C0([[u,l,c],[u,l+m,c]],[.0022,.0018],4),{},[0,2]]);for(let k=0;k<5;k++){let P=k/5*2*Math.PI;h.push([d,{at:[u+Math.sin(P)*.009,l+m+.002,c+Math.cos(P)*.009],scale:[.0072,.002,.0044],turn:[0,P-Math.PI/2,0]},[0,x?7:6]])}h.push([d,{at:[u,l+m+.003,c],scale:[.0048,.003,.0048]},[0,x?3:7]])}),ct(h)}function pe(o){let n=Gt(1,18,12),t=[];return o.forEach(([e,r,f,d,h,u],l)=>{let c=Math.sin(u)*h,m=Math.cos(u)*h,x=S=>[e+c*S*S,r+d*.6*S,f+m*S*S],k=x(1);t.push([C0([x(0),x(.35),x(.7),x(1)],[d*.045,d*.034,d*.026,d*.018],10),{},[0,0]],[C0([[e,r-.03,f],[e,r+d*.07,f]],[d*.075,d*.046],10),{},[0,0]]);for(let S=0;S<4;S++){let I=u+S*1.7+l*.9,U=x(.5+.13*S),D=d*(.2+.04*(S%2)),$=[U[0]+Math.sin(I)*D,U[1]+d*.16,U[2]+Math.cos(I)*D],X=[(U[0]+$[0])/2,(U[1]+$[1])/2+d*.02,(U[2]+$[2])/2];t.push([C0([U,X,$],[d*.016,d*.012,d*.007],6),{},[0,0]])}[[0,.16,0,.3],[.22,.1,.06,.24],[-.2,.12,.1,.25],[.05,.12,.22,.24],[-.06,.1,-.22,.25],[.16,.28,-.1,.2],[-.14,.3,-.04,.2],[.02,.36,.08,.18],[.3,-.04,-.14,.17],[-.3,-.02,.18,.17],[.12,-.05,.3,.16]].forEach(([S,I,U,D],$)=>{let X=u+l,G0=S*Math.cos(X)+U*Math.sin(X),A0=-S*Math.sin(X)+U*Math.cos(X);t.push([n,{at:[k[0]+G0*d,k[1]+I*d,k[2]+A0*d],scale:[D*d,D*d*.82,D*d]},[0,$%3===1?2:1]])})}),ct(t)}function ve(){let t=[0,.012,0],e=[0,1,0],r=[];for(let c=0;c<=30;c++){let m=.275+c/30*(2*Math.PI-.55),x=Math.sin(m),k=Math.cos(m);t.push(x*.86,.008,k*.86,x,.05,k),e.push(0,1,0,-x*.35,.94,-k*.35)}for(let c=0;c<30;c++){let m=1+c*2,x=m+2;r.push(0,m,x,m,m+1,x,x,m+1,x+1)}let f={positions:new Float32Array(t),normals:new Float32Array(e),indices:new Uint16Array(r)},d=Ht(.42,.13,-.45,-.25,0,4,3).sheet,h=Ht(.34,.11,-.5,-.25,0,4,3).sheet,u=[.12,.03,-.16],l=[[f,{},[0,0]],[O0,{at:[u[0],.09,u[2]],scale:[.08,.06,.08]},[2,0]]];for(let c=0;c<8;c++)l.push([d,{at:u,turn:[1.05,c/8*2*Math.PI,0]},[1,0]]);for(let c=0;c<6;c++)l.push([h,{at:u,turn:[.5,c/6*2*Math.PI+.4,0]},[1,0]]);return ct(l)}var n0=1/2.24,p0=-.1,ot=1.45,Te=.42,Oe=0,ge=.24,vt=-5.4,ro=5.4,W0=-5.2,et=4.4,f0=240,j0=230,Ge=1.3,He=3.4,nt=ot+.22,kt=128,At=384,xe=256,we=768,je=1/60,xo=8,Kt=.3,B0=.78,vo=d0.length*n0,no=ot-vo-.02,ao=Et.seat*n0,Ho=Et.cargo*n0,Ve=d0.floor*n0,k0={f:[2.05,.05],w:[1.86,-.42],g:[1.86,1.06],c:[2.12,.42]},Yt=ot+.1,qe={f:n0,w:n0,g:n0,c:.42/.34*n0},wo={f:1.87*n0,w:.98*n0,g:1.02*n0,c:.25*n0},Xe={f:"farmer",w:"wolf",g:"goat",c:"cabbage"},Ye=1.9,E0=.3,Ke=1.5,Ze={hop:.17,row:.26},It=1,Xt=1.4,jo=.2,be=Lt.hips-.39,Vo={f:.32,w:.3,g:.27},qo=11e3,Xo=900,Yo=30,Qe=.8,Me=[[-.95,-1.15,.13,.4,0],[-.62,-.92,.1,2.1,1],[-1.05,-.62,.085,4,0],[.82,-1.62,.12,1.2,0],[1.02,-1.3,.09,5.1,1],[.6,-1.95,.08,3.3,0],[-.4,-2.2,.1,.9,1],[-.85,-2.5,.08,2.6,0]];function Ko(o){let n=o;return()=>(n=n*16807%2147483647,(n-1)/2147483646)}var ye=(o,n,t)=>{let e=Math.min(1,Math.max(0,(t-o)/(n-o)));return e*e*(3-2*e)};function ho(o,n){let t=Math.imul(o,374761393)+Math.imul(n,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function mo(o,n){let t=Math.floor(o),e=Math.floor(n),r=o-t,f=n-e,d=r*r*(3-2*r),h=f*f*(3-2*f),u=ho(t,e),l=ho(t+1,e),c=ho(t,e+1),m=ho(t+1,e+1);return u+(l-u)*d+(c-u)*h+(u-l-c+m)*d*h}var bo=o=>.09*Math.sin(.62*o-.48)+.035*Math.sin(1.7*o+1.1);function ut(o,n){let t=Math.abs(o-bo(n)),e=Math.max(0,1-(t/ot)**2),r=ye(ot,ot+ge,t),f=.026*(mo(o*3.1,n*3.1)-.5)+.012*(mo(o*9.3+4,n*9.3)-.5),d=.04*(mo(o*.9+7,n*.9)-.5)+.014*(mo(o*3.7,n*3.7+3)-.5),h=.07*ye(ot+ge,ot+2.6,t);return p0-Te*e**1.15+f*e+(Oe-p0)*r+(d+h)*r}var Ft=new Float32Array((f0+1)*(j0+1));for(let o=0;o<=j0;o++)for(let n=0;n<=f0;n++)Ft[o*(f0+1)+n]=ut(vt+(ro-vt)*n/f0,W0+(et-W0)*o/j0);function pt(o,n){let t=Math.min(f0-1e-4,Math.max(0,(o-vt)/(ro-vt)*f0)),e=Math.min(j0-1e-4,Math.max(0,(n-W0)/(et-W0)*j0)),r=Math.floor(t),f=Math.floor(e),d=t-r,h=e-f,u=f*(f0+1)+r;return(Ft[u]*(1-d)+Ft[u+1]*d)*(1-h)+(Ft[u+f0+1]*(1-d)+Ft[u+f0+2]*d)*h}function Je(){let o=new Float32Array((f0+1)*(j0+1)*3),n=new Float32Array((f0+1)*(j0+1)*3),t=new Uint16Array(f0*j0*6),e=(ro-vt)/f0,r=(et-W0)/j0,f=(h,u)=>Ft[Math.min(j0,Math.max(0,u))*(f0+1)+Math.min(f0,Math.max(0,h))];for(let h=0;h<=j0;h++)for(let u=0;u<=f0;u++){let l=h*(f0+1)+u,c=-(f(u+1,h)-f(u-1,h))/(2*e),m=-(f(u,h+1)-f(u,h-1))/(2*r),x=Math.hypot(c,1,m);o[l*3]=vt+e*u,o[l*3+1]=Ft[l],o[l*3+2]=W0+r*h,n[l*3]=c/x,n[l*3+1]=1/x,n[l*3+2]=m/x}let d=0;for(let h=0;h<j0;h++)for(let u=0;u<f0;u++){let l=h*(f0+1)+u;t.set([l,l+f0+1,l+1,l+1,l+f0+1,l+f0+2],d),d+=6}return{positions:o,normals:n,indices:t,extra:null}}function Ee(o,n){let t=[],e=[],r=[];for(let f=0;f<=n;f++)for(let d=0;d<=o;d++)t.push(2*d/o-1,0,2*f/n-1),e.push(0,1,0);for(let f=0;f<n;f++)for(let d=0;d<o;d++){let h=f*(o+1)+d;r.push(h,h+o+1,h+1,h+1,h+o+1,h+o+2)}return{positions:new Float32Array(t),normals:new Float32Array(e),indices:t.length/3>65535?new Uint32Array(r):new Uint16Array(r),extra:null}}function ke(o,n,t,e,r,f){let d=r-t,h=f-e,u=Math.max(0,Math.min(1,((o-t)*d+(n-e)*h)/(d*d+h*h)));return Math.hypot(o-t-u*d,n-e-u*h)}function go(o,n,t){let e=Math.sign(o)||1,r=e*Yt;return R0.every(f=>Math.hypot(o-e*k0[f][0],n-k0[f][1])>t&&ke(o,n,e*k0[f][0],k0[f][1],r,B0)>t*.8)&&ke(o,n,e*k0.f[0],k0.f[1],e*k0.c[0],k0.c[1])>t*.8&&!(Math.abs(n-B0)<.6&&Math.abs(o)<Yt+.25)}var Ae=(function(){let n=Ko(7),t=[],e=[],r=[],f=[],d=(u,l,c)=>bo(l)+u*(ot+c);for(let u of[-1,1]){for(let l=0,c=0;l<9&&c<600;c++){let m=-2.6+n()*4.6,x=d(u,m,-.06+n()*.14);if(go(x,m,.24)){let k=.025+n()*.045;t.push([x,pt(x,m)+k*.25,m,k*1.3,k*.8,k,n()*6.3,1]);for(let P=0;P<2;P++){let S=.012+n()*.02,I=x+u*(n()-.4)*.12,U=m+(n()-.5)*.2;t.push([I,pt(I,U)+S*.3,U,S*1.3,S*.75,S,n()*6.3,1])}l+=1}}for(let l=0,c=0;l<6&&c<600;c++){let m=u*(ot+.45+n()*1.6),x=-2.2+n()*3.9;if(go(m,x,.32)){let k=.025+n()*.03;t.push([m,pt(m,x)-k*.25,x,k*1.3,k*.6,k,n()*6.3,0]),l+=1}}[-2.1,-1.35,-.45,1.75,2.2].forEach(l=>{for(let c=0;c<4;c++){let m=l+(n()-.5)*.22,x=d(u,m,-.02+n()*.09);e.push([x,pt(x,m),m,.2+n()*.12,.02+n()*.035,(u<0?1:-1)*Math.PI/2+(n()-.5)*.9])}}),r.push([u*2.85,pt(u*2.85,-1.05),-1.05,.2],[u*1.9,pt(u*1.9,-1.55),-1.55,.15],[u*3.1,pt(u*3.1,1.4),1.4,.18]);for(let l=0,c=0;l<26&&c<900;c++){let m=u*(ot+.35+n()*1.9),x=-2.2+n()*4.1,k=r.some(([P,,S,I])=>Math.hypot(m-P,x-S)<I*1.7);go(m,x,.2)&&!k&&(f.push([m,pt(m,x),x,.05+n()*.03,n()<.4?1:0]),l+=1)}}let h=[[-2.95,-1.75,2.1,.08,.5],[-1.85,-2.55,1.75,.06,2.1],[-3.75,-.35,1.95,.1,4.4],[2.8,-1.95,2.3,.07,3.2],[3.55,-.55,1.85,.09,1.3],[1.95,-2.85,1.6,.05,5.2]].map(([u,l,c,m,x])=>[u,pt(u,l),l,c,m,x]);return{stones:t,cattails:e,bushes:r,flowers:f,grove:h}})();function zn(o){let n=o<520;return{target:[0,.08,.3],points:[[-2.24,p0,-.7],[2.24,p0,-.7],[-2.24,p0,1.42],[2.24,p0,1.42],[-k0.f[0],wo.f+.3,k0.f[1]],[k0.f[0],wo.f+.3,k0.f[1]]],margin:n?.86:.95,azimuth:0,elevation:n?.72:.56,minElevation:.2,sway:n?.05:.1,period:34}}var G=o=>o.toFixed(5),Qo=`vec2(${G(2*nt/kt)}, ${G((et-W0)/At)})`,Zo=8,ze=`
vec2 fineWaves(vec2 p, float t, float scale) {
  vec2 g = vec2(0.0);
  vec2 d0 = normalize(vec2(0.15, 1.0));
  vec2 d1 = normalize(vec2(-0.35, 1.0));
  vec2 d2 = normalize(vec2(0.6, 1.0));
  vec2 d3 = normalize(vec2(-0.8, 0.6));

  g += 0.004 * 13.0 * d0 * cos(13.0 * dot(d0, p) - 2.4 * t);
  g += 0.003 * 21.0 * d1 * cos(21.0 * dot(d1, p) - 3.1 * t);
  g += 0.002 * 34.0 * d2 * cos(34.0 * dot(d2, p) - 4.0 * t);
  g += 0.0012 * 55.0 * d3 * cos(55.0 * dot(d3, p) - 5.2 * t);

  return g * scale;
}
`,Pe=`
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);

  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
`,Bt=`
uniform sampler2D uGround;

float ground(vec2 p) {
  vec2 uv = (p - vec2(${G(vt)}, ${G(W0)})) / vec2(${G(ro-vt)}, ${G(et-W0)});

  uv = (uv * vec2(${f0}.0, ${j0}.0) + 0.5) / vec2(${f0+1}.0, ${j0+1}.0);

  return texture(uGround, uv).r;
}

vec2 waterUv(vec2 p) {
  return vec2((p.x + ${G(nt)}) / ${G(2*nt)}, (p.y - ${G(W0)}) / ${G(et-W0)});
}

float edgeFade(vec2 p) {
  float d = min(min(p.x - ${G(vt)}, ${G(ro)} - p.x), ${G(et)} - p.y);

  return smoothstep(0.0, ${G(Ge)}, d) * smoothstep(0.0, ${G(He)}, p.y - ${G(W0)});
}
`,tn=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
out vec3 vWorld;
out vec3 vNormal;

void main() {
  vWorld = aPosition;
  vNormal = aNormal;
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(aPosition, 1.0);
#else
  gl_Position = uViewProj * vec4(aPosition, 1.0);
#endif
}
`,on=`
in vec3 vWorld;
in vec3 vNormal;
uniform vec3 uGrass;
uniform vec3 uSoil;
uniform vec3 uMud;
uniform vec3 uSand;
uniform vec3 uStone;
uniform vec4 uWorn[12];
${Pe}
${Bt}
void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);
  vec2 p = vWorld.xz;
  float above = vWorld.y - ${G(p0)};
  float tuft = noise(p * 9.0) * 0.6 + noise(p * 31.0) * 0.4;
  float patchy = smoothstep(0.58, 0.82, noise(p * 2.2 + 3.0));
  float worn = 0.0;

  for (int i = 0; i < 12; i++) {
    vec4 w = uWorn[i];

    worn = max(worn, w.w * (1.0 - smoothstep(w.z * 0.35, w.z, length(p - w.xy))));
  }

  float slope = 1.0 - n.y;
  vec3 meadow = uGrass * (0.55 + 0.35 * tuft);
  vec3 soil = uSoil * (0.78 + 0.32 * tuft);
  vec3 albedo = mix(meadow, soil, clamp(worn * 0.75 + patchy * 0.3 + smoothstep(0.18, 0.5, slope) * 0.7, 0.0, 1.0));
  float pebbles = smoothstep(0.62, 0.8, noise(p * 41.0)) * (0.5 + 0.5 * noise(p * 6.0));
  vec3 shore = mix(uMud * (0.85 + 0.3 * tuft), uStone * (0.8 + 0.4 * noise(p * 77.0)), pebbles);

  albedo = mix(albedo, shore, 1.0 - smoothstep(0.015, 0.075, above));
  albedo = mix(albedo, uSand * (0.85 + 0.25 * tuft), 1.0 - smoothstep(-0.03, 0.0, above));

  float wet = 1.0 - smoothstep(0.0, 0.035, above);
  Material m;

  m.albedo = albedo * mix(1.0, 0.6, wet);
  m.roughness = mix(0.93, 0.32, wet);
  m.metalness = 0.0;
  m.emissive = vec3(0.0);
  m.ao = 1.0;
  writeColor(mix(uFog.rgb, shade(m, vWorld, n, v, shadowAt(vWorld, n)), edgeFade(p)), 1.0);
}
`,en=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aBlade;
layout(location = 4) in vec4 aVary;
uniform float uTime;
uniform float uWind;
uniform float uLean;
${Bt}
out vec3 vWorld;
out vec3 vNormal;
out float vHeight;
flat out float vShade;

void main() {
  float h = aPosition.y;
  float c = cos(aBlade.w);
  float s = sin(aBlade.w);
  float gust = sin(uTime * 1.4 - aBlade.y * 2.1 + aBlade.x * 0.5) * 0.6 + sin(uTime * 3.1 + aVary.x * 6.2831853) * 0.25;
  float bend = h * h * aBlade.z;
  vec3 tangent = vec3(c, 0.0, -s);
  vec3 lean = vec3(sin(aVary.z), 0.0, cos(aVary.z)) * uLean + vec3(0.0, 0.0, gust * uWind);
  vec3 base = vec3(aBlade.x, ground(aBlade.xy) - 0.004, aBlade.y);
  vec3 world = base + tangent * (aPosition.x * aVary.w * (1.0 - 0.88 * h)) + vec3(0.0, h * aBlade.z, 0.0) + lean * bend;

  world.y -= dot(lean, lean) * bend * 0.3;
  vWorld = world;
  vNormal = normalize(vec3(s, 0.9, c));
  vHeight = h;
  vShade = aVary.y;
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,nn=`
in vec3 vWorld;
in vec3 vNormal;
in float vHeight;
flat in float vShade;
uniform vec3 uBase;
uniform vec3 uTip;
uniform vec3 uDry;
${Bt}
void main() {
  vec3 n = normalize(vNormal);

  if (!gl_FrontFacing) {
    n = vec3(-n.x, n.y, -n.z);
  }

  vec3 v = normalize(uCamera.xyz - vWorld);
  vec3 tip = mix(uTip, uDry, smoothstep(0.72, 1.0, vShade) * 0.7);
  Material m;

  m.albedo = mix(uBase, tip, vHeight) * (0.82 + 0.36 * vShade);
  m.roughness = 0.6;
  m.metalness = 0.0;
  m.emissive = vec3(0.0);
  m.ao = mix(0.5, 1.0, vHeight);

  float shadow = shadowAt(vWorld, n);
  vec3 color = shade(m, vWorld, n, v, shadow);

  // Light through the blade towards its tip.
  color += m.albedo * max(dot(-v, uLightDir.xyz), 0.0) * vHeight * 0.35 * uLightColor.rgb * uLightDir.w * shadow;
  writeColor(mix(uFog.rgb, color, edgeFade(vWorld.xz)), 1.0);
}
`,an=`${co}
uniform sampler2D uState;
uniform vec2 uTexel;
uniform float uFlow;
uniform vec4 uSource[${xo}];
${Bt}
in vec2 vUv;
out vec4 outColor;

void main() {
  vec2 uv = vUv - vec2(0.0, uFlow);
  vec4 now = texture(uState, uv);
  vec4 l = texture(uState, uv - vec2(uTexel.x, 0.0));
  vec4 r = texture(uState, uv + vec2(uTexel.x, 0.0));
  vec4 d = texture(uState, uv - vec2(0.0, uTexel.y));
  vec4 u = texture(uState, uv + vec2(0.0, uTexel.y));
  float next = (2.0 * now.r - now.g + 0.42 * (l.r + r.r + d.r + u.r - 4.0 * now.r)) * 0.992;
  float foam = mix(now.b, (l.b + r.b + d.b + u.b) * 0.25, 0.12) * 0.992;

  next *= smoothstep(0.0, 0.04, vUv.y) * smoothstep(1.0, 0.96, vUv.y);

  for (int i = 0; i < ${xo}; i++) {
    vec4 s = uSource[i];

    if (s.w != 0.0) {
      vec2 delta = (vUv - s.xy) / uTexel;
      float spot = exp(-dot(delta, delta) / (s.z * s.z));

      next += s.w * spot;
      foam += abs(s.w) * 55.0 * spot;
    }
  }

  vec2 world = vec2(mix(${G(-nt)}, ${G(nt)}, vUv.x), mix(${G(W0)}, ${G(et)}, vUv.y));
  float wet = 1.0 - step(${G(p0-.003)}, ground(world));

  outColor = vec4(next * wet, now.r * wet, min(foam, 1.0) * wet, 1.0);
}
`,rn=`
layout(location = 0) in vec3 aPosition;
uniform sampler2D uWaves;
uniform vec2 uTexel;
uniform float uTime;
${Bt}
${ze}
out vec3 vBefore;
out vec3 vAfter;

vec3 bed(vec3 p, vec3 r) {
  float t = max(p.y - ground(p.xz), 0.0) / max(-r.y, 0.2);

  for (int i = 0; i < 3; i++) {
    vec3 q = p + r * t;

    t = max(t - (q.y - ground(q.xz)) / max(-r.y, 0.2), 0.0);
  }

  return p + r * t;
}

void main() {
  vec2 uv = aPosition.xz * 0.5 + 0.5;
  vec3 p = vec3(mix(${G(-nt)}, ${G(nt)}, uv.x), ${G(p0)}, mix(${G(W0)}, ${G(et)}, uv.y));
  float h = texture(uWaves, uv).r * ${G(Kt)};
  vec2 slope = vec2(texture(uWaves, uv + vec2(uTexel.x, 0.0)).r - texture(uWaves, uv - vec2(uTexel.x, 0.0)).r,
    texture(uWaves, uv + vec2(0.0, uTexel.y)).r - texture(uWaves, uv - vec2(0.0, uTexel.y)).r) * ${G(Kt)} / (2.0 * ${Qo});

  slope += fineWaves(p.xz, uTime, 1.0);

  vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y));
  vec3 light = -uLightDir.xyz;

  vBefore = bed(p, refract(light, vec3(0.0, 1.0, 0.0), 0.75));
  vAfter = bed(p + vec3(0.0, h, 0.0), refract(light, n, 0.75));
  gl_Position = vec4(waterUv(vAfter.xz) * 2.0 - 1.0, 0.0, 1.0);
}
`,sn=`
in vec3 vBefore;
in vec3 vAfter;
out vec4 outColor;

void main() {
  float before = length(dFdx(vBefore)) * length(dFdy(vBefore));
  float after = length(dFdx(vAfter)) * length(dFdy(vAfter));

  outColor = vec4(clamp(before / max(after, 1e-12), 0.0, ${Zo.toFixed(1)}) / ${Zo.toFixed(1)}, 0.0, 0.0, 1.0);
}
`,cn=`
layout(location = 0) in vec3 aPosition;
uniform sampler2D uWaves;
uniform float uHasWaves;
out vec3 vWorld;
out vec2 vUv;

void main() {
  vec2 uv = aPosition.xz * 0.5 + 0.5;
  vec3 world = vec3(mix(${G(-nt)}, ${G(nt)}, uv.x), ${G(p0)}, mix(${G(W0)}, ${G(et)}, uv.y));

  world.y += texture(uWaves, uv).r * ${G(Kt)} * uHasWaves;
  vWorld = world;
  vUv = uv;
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,ln=`
in vec3 vWorld;
in vec2 vUv;
uniform sampler2D uReflection;
uniform sampler2D uCaustics;
uniform sampler2D uWaves;
uniform float uHasWaves;
uniform vec2 uTexel;
uniform vec4 uWater;
uniform vec3 uScatter;
uniform vec3 uAbsorb;
uniform vec3 uFoam;
uniform vec3 uSand;
uniform vec3 uMud;
uniform vec3 uStone;
uniform vec3 uWeed;
${Pe}
${Bt}
${ze}
vec3 sky(vec3 r) {
  vec3 radiance = vec3(0.0);

  for (int i = 0; i < 5; i++) {
    radiance += sgFiltered(uEnv[2 * i], uEnv[2 * i + 1].rgb, r, 400.0);
  }

  return radiance;
}

// How far the ray from p along r goes before it meets the bed.
float march(vec3 p, vec3 r) {
  float t = max(p.y - ground(p.xz), 0.0) / max(-r.y, 0.15);

  for (int i = 0; i < 4; i++) {
    vec3 q = p + r * t;

    t = max(t - (q.y - ground(q.xz)) / max(-r.y, 0.15), 0.0);
  }

  return t;
}

// The riverbed: sand rippled across the current, mud at the edge, pebbles towards the banks, weed in the deep.
vec3 bedColor(vec2 p, float depth) {
  float ripples = sin(p.y * 46.0 + noise(p * 5.0) * 5.0) * 0.5 + 0.5;
  vec3 sand = uSand * (0.82 + 0.12 * ripples + 0.12 * noise(p * 90.0));
  float stones = smoothstep(0.55, 0.75, noise(p * 26.0)) * (1.0 - smoothstep(0.08, 0.25, depth));
  vec3 color = mix(sand, uStone * (0.7 + 0.5 * noise(p * 60.0)), stones);
  float weed = smoothstep(0.55, 0.8, noise(p * 3.0 + 11.0)) * smoothstep(0.12, 0.3, depth);

  color = mix(color, uWeed * (0.7 + 0.5 * noise(p * 40.0)), weed * 0.8);

  return mix(uMud * 0.6, color, smoothstep(0.0, 0.035, depth));
}

void main() {
  vec2 p = vWorld.xz;
  float t = uWater.x;
  vec2 g = fineWaves(p, t, 0.5);

  vec4 state = texture(uWaves, vUv);
  float steep = 0.0;

  if (uHasWaves > 0.0) {
    float l = texture(uWaves, vUv - vec2(uTexel.x, 0.0)).r;
    float r = texture(uWaves, vUv + vec2(uTexel.x, 0.0)).r;
    float d = texture(uWaves, vUv - vec2(0.0, uTexel.y)).r;
    float u = texture(uWaves, vUv + vec2(0.0, uTexel.y)).r;
    vec2 slope = vec2(r - l, u - d) * ${G(Kt)} / (2.0 * ${Qo});

    g += slope;
    steep = length(slope);
  }

  vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
  vec3 v = normalize(uCamera.xyz - vWorld);
  float fresnel = 0.02 + 0.98 * pow(1.0 - max(dot(n, v), 0.0), 5.0);
  vec3 reflected = sky(reflect(-v, n));

  if (uWater.y > 0.5) {
    vec4 mirrored = texture(uReflection, gl_FragCoord.xy * uViewport.zw + n.xz * 0.045);
    vec3 decoded = mirrored.rgb / max(1.0 - max(max(mirrored.r, mirrored.g), mirrored.b), 0.02);

    reflected = mix(reflected, decoded, mirrored.a);
  }

  vec3 ray = refract(-v, n, 0.75);
  float depthHere = vWorld.y - ground(p);
  float travel = march(vWorld, ray);
  vec3 bedPoint = vWorld + ray * travel;
  float depth = max(${G(p0)} - bedPoint.y, 0.0);
  float caustic = uWater.z > 0.5 ? texture(uCaustics, waterUv(bedPoint.xz)).r * ${Zo.toFixed(1)} : 1.0;
  vec3 L = uLightDir.xyz;
  vec3 sunlight = uLightColor.rgb * uLightDir.w * max(L.y, 0.0) * caustic * exp(-uAbsorb * depth / max(L.y, 0.3))
    * shadowAt(bedPoint, vec3(0.0, 1.0, 0.0));
  vec3 skylight = irradiance(vec3(0.0, 1.0, 0.0)) * exp(-uAbsorb * depth * 1.4);
  vec3 bed = bedColor(bedPoint.xz, depth) * (sunlight + skylight) / PI;
  vec3 scattered = uScatter * irradiance(vec3(0.0, 1.0, 0.0)) / PI * (1.0 - exp(-2.6 * travel));
  vec3 color = mix(bed * exp(-uAbsorb * travel) + scattered, reflected, fresnel);

  Material glint;

  glint.albedo = vec3(0.0);
  glint.roughness = 0.07;
  glint.metalness = 0.0;
  glint.emissive = vec3(0.0);
  glint.ao = 1.0;

  float shadow = shadowAt(vWorld, n);

  color += brdf(glint, n, v, L, uLightColor.rgb * uLightDir.w) * shadow;

  float churn = noise(vec2(p.x * 16.0, p.y * 9.0 - t * 0.9)) * 0.6 + noise(vec2(p.x * 37.0, p.y * 23.0 - t * 1.7)) * 0.4;
  float bubbles = noise(p * vec2(58.0, 42.0) + vec2(0.0, -t * 0.4)) * 0.6 + noise(p * 131.0) * 0.4;
  float foam = (1.0 - smoothstep(0.0, 0.006, depthHere + (churn - 0.5) * 0.006)) * 0.75;

  foam = max(foam, smoothstep(0.3, 0.75, state.b * 1.3 + (bubbles - 0.5) * 0.9) * 0.8 * smoothstep(0.02, 0.12, state.b));
  foam = max(foam, smoothstep(0.5, 1.0, steep) * 0.5);

  vec3 lit = (irradiance(vec3(0.0, 1.0, 0.0)) + uLightColor.rgb * uLightDir.w * max(L.y, 0.0) * shadow) / PI;

  writeColor(mix(uFog.rgb, mix(color, uFoam * lit, foam), edgeFade(p)), 1.0);
}
`,un=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aTag;
layout(location = 3) in vec4 aPad;
layout(location = 4) in float aFlower;
uniform sampler2D uWaves;
uniform float uHasWaves;
uniform vec2 uTexel;
uniform float uTime;
${Bt}
out vec3 vWorld;
out vec3 vNormal;
out vec2 vLocal;
flat out int vPart;

void main() {
  vec3 p = aPosition * aPad.z * (aTag.x > 0.5 ? aFlower : 1.0);
  float yaw = aPad.w + 0.12 * sin(uTime * 0.45 + aPad.x * 7.0);
  float c = cos(yaw);
  float s = sin(yaw);
  vec2 uv = waterUv(aPad.xy);
  float h = texture(uWaves, uv).r * uHasWaves;
  vec2 slope = vec2(texture(uWaves, uv + vec2(uTexel.x, 0.0)).r - texture(uWaves, uv - vec2(uTexel.x, 0.0)).r,
    texture(uWaves, uv + vec2(0.0, uTexel.y)).r - texture(uWaves, uv - vec2(0.0, uTexel.y)).r)
    * ${G(Kt)} / (2.0 * ${Qo}) * uHasWaves;
  vec3 n = vec3(c * aNormal.x + s * aNormal.z, aNormal.y, -s * aNormal.x + c * aNormal.z);

  p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  p.y += dot(slope, p.xz);
  n = normalize(n - vec3(slope.x, 0.0, slope.y) * n.y);

  vec3 world = vec3(aPad.x, ${G(p0)} + h * ${G(Kt)} + 0.006, aPad.y) + p;

  vWorld = world;
  vNormal = n;
  vLocal = aPosition.xz;
  vPart = int(aTag.x + 0.5);
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,fn=`
in vec3 vWorld;
in vec3 vNormal;
in vec2 vLocal;
flat in int vPart;
uniform vec3 uPad;
uniform vec3 uPetal;
uniform vec3 uHeart;

void main() {
  vec3 n = normalize(vNormal);

  if (!gl_FrontFacing) {
    n = -n;
  }

  vec3 v = normalize(uCamera.xyz - vWorld);
  float translucency = 0.0;
  Material m;

  m.metalness = 0.0;
  m.emissive = vec3(0.0);
  m.ao = 1.0;

  if (vPart == 0) {
    float r = length(vLocal);
    float veins = pow(abs(cos(atan(vLocal.x, vLocal.y) * 9.0)), 24.0) * smoothstep(0.08, 0.3, r) * (1.0 - smoothstep(0.78, 0.92, r));
    float rim = smoothstep(0.86, 0.99, r);

    m.albedo = mix(uPad * (0.82 + 0.3 * r) * (1.0 - 0.22 * veins), uPad * vec3(1.5, 0.7, 0.55), rim * 0.55);
    m.roughness = 0.3;
  } else if (vPart == 1) {
    m.albedo = uPetal;
    m.roughness = 0.5;
    translucency = 0.7;
  } else {
    m.albedo = uHeart;
    m.roughness = 0.55;
    m.emissive = uHeart * 0.12;
  }

  float shadow = shadowAt(vWorld, n);
  vec3 color = shade(m, vWorld, n, v, shadow);

  color += m.albedo * translucency * max(dot(-n, uLightDir.xyz), 0.0) * uLightColor.rgb * uLightDir.w * 0.35;
  writeColor(color, 1.0);
}
`,hn=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aFly;
uniform float uTime;
uniform float uSize;
uniform float uBlink;
out vec2 vCorner;
out float vGlow;

void main() {
  float t = uTime * 0.3 + aFly.w * 6.2831853;
  vec3 centre = vec3(aFly.x + 0.22 * sin(t * 1.3) + 0.08 * sin(t * 3.1 + 1.0), aFly.z + 0.05 * sin(t * 2.3),
    aFly.y + 0.22 * cos(t * 1.1) + 0.08 * cos(t * 2.7));
  vec3 right = vec3(uView[0][0], uView[1][0], uView[2][0]);
  vec3 up = vec3(uView[0][1], uView[1][1], uView[2][1]);

  vGlow = mix(0.8, 0.15 + 0.85 * pow(max(0.0, sin(uTime * (1.1 + aFly.w * 0.8) + aFly.w * 40.0)), 4.0), uBlink);
  vCorner = aPosition.xz;
  gl_Position = uViewProj * vec4(centre + (right * aPosition.x + up * aPosition.z) * uSize, 1.0);
}
`,mn=`
in vec2 vCorner;
in float vGlow;
uniform vec4 uColor;

void main() {
  float a = exp(-dot(vCorner, vCorner) * 5.0) * vGlow;

  if (a < 0.01) {
    discard;
  }

  writeColor(uColor.rgb * a, a * uColor.a);
}
`;function Fe(){let o=[-1,0,0,1,0,0,-.8,.34,0,.8,.34,0,-.52,.68,0,.52,.68,0,0,1,0],n=o.map((e,r)=>r%3===2?1:0),t=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6];return{positions:new Float32Array(o),normals:new Float32Array(n),indices:new Uint16Array(t),extra:null}}var po=o=>o*o*(3-2*o),Ct=o=>Math.min(1,Math.max(0,o));function dn(o,n){let{gl:t}=o,e={w:J0(o,to.mesh(),{shells:7}),g:J0(o,oo.mesh(),{shells:3}),c:J0(o,No.mesh(),{twoSided:!0})},r=J0(o,Lt.mesh()),f=J0(o,Oo.mesh()),d=J0(o,Oo.lid(),{mask:!0}),h=me.mesh(),u=[J0(o,h),J0(o,h)],l=J0(o,Go.mesh()),c=J0(o,de(Ae),{twoSided:!0}),m=J0(o,pe(Ae.grove),{shells:5}),x=[...Object.values(e),r,f,d,...u,l,c,m],k=o.text.batch(56),P={world:!1,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:.2},S=Object.fromEntries([...R0,"ink"].map(a=>[a,new Float32Array(3)])),I=new Float32Array(4),U=new Float32Array(xo*4),D=new Float32Array(48),$=new Float32Array(qo*8),X=new Float32Array(Xo*8),G0=new Float32Array(Me.flat()),A0=new Float32Array(Yo*4),H0=Ko(23),i0=Object.fromEntries(R0.map(a=>[a,{x:0,y:0,z:0,yaw:0,stride:0,walking:0,seated:!1,carrying:0,landed:-10,leap:0}])),K0={f:!1,w:!1,g:!1,c:!1,boat:!1},K={start:-10,x:0,z:0,heading:0,splashed:!0},v0={x:1e9,z:1e9},T={},F0=n&&n.palette||{},g0=n&&n.state||0,C=null,Z=null,J=null,T0=null,m0=S0(g0,"f")?no:-no,Tt=p0,V0=0,_0=0,q0=0,_t=-10,B=0,ft=0,zt=3,st=0,h0=null,r0=null,L0=null,c0=!0;o.floor.height=p0-Te-.6,o.floor.footprint=[0,0,.01,.01],o.floor.contact=0,o.floor.reach=.01,o.floor.pool=.01,o.floor.shadowReach=.01,o.bounds.center=[0,.2,-.3],o.bounds.radius=3.7,o.reflection={height:p0},(function(){let s=Ko(11),p=(w,F,y,E)=>Math.hypot(Math.abs(w)-k0[y][0],F-k0[y][1])<E,g=0;for(;g<qo;){let w=(s()-.5)*7.4,F=-2.9+s()*5.2,y=ut(w,F);if(y<p0+.012||R0.some(Y=>p(w,F,Y,.13))||Math.hypot(Math.abs(w)-Yt,F-B0)<.16)continue;let E=y<p0+.07;if(E&&s()<.6||!go(w,F,.12)&&s()<.55)continue;let z=g*8;$[z]=w,$[z+1]=F,$[z+2]=(E?.025:.034)+s()*.045,$[z+3]=s()*Math.PI,$[z+4]=s(),$[z+5]=s(),$[z+6]=s()*2*Math.PI,$[z+7]=.0035+s()*.0035,g+=1}for(g=0;g<Xo;){let w=s()<.5?-1:1,F=-2.8+s()*5.4,y=bo(F)+w*(ot-.05+s()**1.5*.17);if(Math.abs(F-B0)<.62)continue;let E=g*8;X[E]=y,X[E+1]=F,X[E+2]=.1+s()*.15,X[E+3]=s()*Math.PI,X[E+4]=s(),X[E+5]=s(),X[E+6]=(w<0?1:-1)*Math.PI/2+(s()-.5)*1.3,X[E+7]=.0028+s()*.0025,g+=1}for(let w=0;w<Yo;w++)A0[w*4]=(s()-.5)*5.6,A0[w*4+1]=-2+s()*3.6,A0[w*4+2]=.12+s()*.45,A0[w*4+3]=s()})(),[...R0.flatMap(a=>[-1,1].map(s=>[s*k0[a][0],k0[a][1],.17,.25])),[-Yt-.05,B0,.26,.6],[Yt+.05,B0,.26,.6]].forEach((a,s)=>D.set(a,s*4));let v=(a,s)=>F0[a]||s,i=a=>ee(a,[]),b=(a,s,p)=>a.map((g,w)=>g+(s[w]-g)*p);function W(){let{colors:a,dark:s}=o,p=i(v("c",s?"#4ade80":"#15803d")),g=s?[.03,.07,.035]:i("#5f9f3c");T.grass=b(g,p,.15),T.soil=i(s?"#3a2b20":"#7a5c3e"),T.mud=i(s?"#251c15":"#4d3b2b"),T.sand=i(s?"#5f513d":"#c2a87c"),T.stone=i(s?"#55524e":"#8e8a84"),T.weed=i(s?"#16261a":"#3e5a2e"),T.base=T.grass.map(j=>j*(s?.5:.42)),T.tip=T.grass.map((j,R)=>j*1.15+(s?.01:.05)*(R===2?0:1)),T.dry=i(s?"#5c5a2c":"#c9b46a"),T.reedBase=b(T.grass,i("#557a2a"),.5).map(j=>j*.5),T.reedTip=b(T.grass,i("#c9b46a"),s?.2:.35),T.scatter=i(s?"#0d2b2c":"#2f6058"),T.absorb=[1.55,.62,.72],T.foam=s?[.5,.56,.62]:[.95,.97,1],T.pad=b(T.grass,i("#3f7f2f"),.4).map(j=>j*.85),T.petal=i(s?"#f1dbe6":"#fff0f5").map(j=>j*(s?.8:1)),T.heart=i("#f3c63c"),T.red=i(a.red),T.warm=i(a.yellow),T.ink=i(s?a.text:a.ink),T.item=Object.fromEntries(R0.map(j=>[j,i(v(j,"#888888"))]));let w=b(i("#7a766f"),i(v("w","#64748b")),.12).map(j=>j*(s?.9:1)),F=b(w,i("#ece3d2"),.62),y=b(w,i("#b08a5c"),.45),E=b(w,i("#2f2b27"),.6),z=(j,R)=>({color:j,roughness:.85,sheen:.35,detail:[1,60,.001,0],fur:[R,125,.25]}),Y=j=>({color:j,roughness:.8,sheen:.3,detail:[1,110,6e-4,0],fur:[.008,170,.05]});e.w.material(0,z(w,.034)),e.w.material(1,z(F,.036)),e.w.material(2,{color:i("#141416"),roughness:.28}),e.w.material(3,{color:i("#d9961a"),roughness:.08,glow:s?.25:.04}),e.w.material(4,z(E,.036)),e.w.material(5,{...Y(i("#cdb9a5")),fur:[.006,170,0]}),e.w.material(6,{color:i("#2a2725"),roughness:.4}),e.w.material(8,Y(w)),e.w.material(9,Y(F)),e.w.material(10,Y(y)),e.w.material(11,Y(E));let z0=i("#8c5d3c").map(j=>j*(s?.85:1)),D0=i(s?"#d8d2c6":"#f1ebe0");e.g.material(0,{color:z0,roughness:.7,sheen:.35,detail:[1,110,6e-4,0],fur:[.0065,170,.15]}),e.g.material(1,{color:D0,roughness:.75,sheen:.3,detail:[1,110,6e-4,0],fur:[.0065,170,.15]}),e.g.material(2,{color:i("#26201b"),roughness:.35}),e.g.material(3,{color:i("#c99a32"),roughness:.08,glow:s?.2:.03}),e.g.material(4,{color:i("#9b8b70"),roughness:.45,detail:[7,45,.0012,.93]}),e.g.material(5,{color:T.item.g,roughness:.55,sheen:.15,detail:[6,40,8e-4,0]}),e.g.material(6,{color:i("#d9a944"),roughness:.25,metalness:1}),e.g.material(7,{color:i("#3e2c20"),roughness:.85,sheen:.3,detail:[10,120,8e-4,0],fur:[.012,140,.6]}),e.g.material(8,{color:i("#0c0c0e"),roughness:.1}),e.c.material(0,{color:b(i("#c9df98"),T.item.c,.1),roughness:.7,translucency:.15}),e.c.material(1,{color:b(i("#78a95c"),T.item.c,.1),roughness:.8,translucency:.3}),e.c.material(2,{color:b(i("#3d7434"),T.item.c,.1),roughness:.8,translucency:.3}),e.c.material(3,{color:i("#d6e6b4"),roughness:.7}),r.material(0,{color:i(s?"#c99272":"#d9a07d"),roughness:.5,sheen:.12,detail:[9,60,3e-4,0]}),r.material(1,{color:T.item.f,roughness:.8,sheen:.25,detail:[3,16,5e-4,.6]}),r.material(2,{color:i(s?"#3c5482":"#34507e"),roughness:.85,sheen:.2,detail:[4,110,4e-4,0]}),r.material(3,{color:i("#5a3d27"),roughness:.45,detail:[6,30,.001,0]}),r.material(4,{color:i("#dcbc72"),roughness:.8,sheen:.25,detail:[5,70,8e-4,0]}),r.material(5,{color:i("#7e2a1c"),roughness:.6}),r.material(6,{color:i("#1e1814"),roughness:.5}),r.material(7,{color:i("#5a3e2a"),roughness:.85,sheen:.3,detail:[10,150,9e-4,0]}),r.material(8,{color:i("#ebe6dc"),roughness:.12}),r.material(9,{color:i("#4e6b7b"),roughness:.1}),r.material(10,{color:i("#b9b1a3"),roughness:.3,metalness:1}),r.material(11,{color:i(s?"#a86452":"#b56f5e"),roughness:.45,sheen:.1}),f.material(0,{color:i(v("boat",s?"#d98a12":"#9a4a12")),roughness:.42,detail:[2,14,5e-4,0]}),f.material(1,{color:i(s?"#8a613d":"#b58552"),roughness:.75,detail:[2,14,5e-4,0]}),f.material(3,{color:i("#4a3222"),roughness:.55,detail:[2,30,4e-4,2]}),f.material(4,{color:i("#3a3a3c"),roughness:.35,metalness:1}),u.forEach(j=>{j.material(0,{color:i(s?"#a98458":"#cfa877"),roughness:.6,detail:[2,10,4e-4,2]}),j.material(1,{color:i("#3b2a1d"),roughness:.5,detail:[6,40,8e-4,0]})}),l.material(0,{color:i("#4b6a5c"),roughness:.3,metalness:.3}),l.material(1,{color:i("#e3e8e6"),roughness:.22,metalness:.6}),l.material(2,{color:i("#d27a40"),roughness:.5,translucency:.5}),l.material(3,{color:i("#101012"),roughness:.1});let gt=b(T.grass,i("#557a2a"),.5);c.material(0,{color:i(s?"#77777a":"#a4a29d"),roughness:.85,detail:[8,30,.002,0]}),c.material(1,{color:i(s?"#565b62":"#7c7f84"),roughness:.3,detail:[8,30,.0015,0]}),c.material(2,{color:gt,roughness:.6,translucency:.4}),c.material(3,{color:i(s?"#5b3a22":"#6e4426"),roughness:.9,sheen:.4}),c.material(4,{color:b(T.grass,i("#2f5a24"),.55).map(j=>j*.8),roughness:.75,sheen:.35,translucency:.5}),c.material(5,{color:b(T.grass,i("#6f9a35"),.5),roughness:.75,sheen:.35,translucency:.5}),c.material(6,{color:i(s?"#d9d6e6":"#ffffff"),roughness:.5,translucency:.5}),c.material(7,{color:i("#f2c230"),roughness:.45,glow:s?.08:0}),m.material(0,{color:i(s?"#3a3029":"#5b4a3c"),roughness:.9,detail:[6,14,.002,0]}),m.material(1,{color:b(T.grass,i("#2c5222"),.6).map(j=>j*.85),roughness:.8,sheen:.3,translucency:.6,detail:[1,9,.0015,0],fur:[.07,10,.1]}),m.material(2,{color:b(T.grass,i("#5d8a30"),.5),roughness:.8,sheen:.3,translucency:.6,detail:[1,9,.0015,0],fur:[.07,10,.1]});let M0=s?[.05,.08,.16]:[0,0,0];x.forEach(j=>j.rim.set(M0)),e.c.rim.fill(0),so(s?a.surface:a.surface2,P.halo),P.halo[3]=.92,R0.forEach(j=>so(v(j,"#888888"),S[j])),so(s?a.text:a.ink,S.ink),o.fog=s?.02:0,c0=!0}function t0(){let a=(p,g,w)=>w.forEach((F,y)=>{let[E,z,Y,z0,D0,gt]=g[F];p.joint(y+1,E,z,Y,z0,D0,gt,0)});e.w.skeleton(to.skeleton),e.g.skeleton(oo.skeleton),r.skeleton(Lt.skeleton);let s=(p,g)=>g.forEach(([w,F,y,E])=>w.forEach(z=>p.comb(z,F,y,E)));s(e.w,[[[1],0,-.3,-1.1],[[2],0,-.35,-.9],[[3],0,-.5,-.6],[[4],0,-.7,-.6],[[5,6,7,8,9,10,11,12,13,14],0,-.9,0]]),s(e.g,[[[1],0,-.2,-.8],[[2],0,-.4,-.7],[[3],0,-1,.1],[[4],0,.3,-.6],[[5,6,7,8,9,10,11,12,13,14],0,-.8,0]]),a(e.c,No.joints,["leaves"]),a(l,Go.joints,["tail"])}let L=(a,s)=>[s*k0[a][0],k0[a][1]],I0=a=>a<0?1.2:-1.2,O=()=>Tt+Ve,_=a=>a==="f"?ao:Ho;function H(a){if(!C)return(S0(g0,"f")?1:-1)*no;let s=Ct((a-C.rowStart)/(C.rowEnd-C.rowStart));return C.from*no+(C.to-C.from)*no*po(s)}function s0(a,s,p){let g=-a,w=s.find(R=>R!=="f")||null,F={},y=R=>[R*Yt,B0],E=(R,V)=>Math.max(.18,Math.hypot(V[0]-R[0],V[1]-R[1])/Ye),z=(R,V)=>((F[R]=F[R]||[]).push(V),V.t1);if(p){let{hop:R,row:V}=Ze;return s.forEach(q=>{z(q,{t0:0,t1:R,kind:"hop",from:{ground:L(q,a)},to:{boat:_(q)}}),z(q,{t0:R,t1:R+V,kind:"ride"}),z(q,{t0:R+V,t1:2*R+V,kind:"hop",from:{boat:_(q)},to:{ground:L(q,g)}})}),{plan:F,rowStart:R,rowEnd:R+V,end:2*R+V,landings:[R,R+V]}}let Y=0,z0=0;if(w==="c"){let R=E(L("f",a),L("c",a)),V=E(L("c",a),y(a)),q=R+.28+V;z("f",{t0:0,t1:R,kind:"walk",from:L("f",a),to:L("c",a)}),z("f",{t0:R,t1:R+.28,kind:"wait",at:L("c",a),carrying:"lift"}),z("f",{t0:R+.28,t1:q,kind:"walk",from:L("c",a),to:y(a),carrying:1}),Y=z("f",{t0:q,t1:q+E0,kind:"hop",from:{ground:y(a)},to:{boat:ao}}),z("c",{t0:0,t1:R+.14,kind:"wait",at:L("c",a)}),z("c",{t0:R+.14,t1:q,kind:"carried"}),z("c",{t0:q,t1:q+E0,kind:"hop",from:{hands:!0},to:{boat:Ho}})}else if(w){let R=a<0?w:"f",V=R==="f"?w:"f",q=E(L(R,a),y(a)),Pt=E(L(V,a),y(a)),e0=Math.max(Pt,q+E0*.8);z(R,{t0:0,t1:q,kind:"walk",from:L(R,a),to:y(a)}),z(R,{t0:q,t1:q+E0,kind:"hop",from:{ground:y(a)},to:{boat:_(R)}}),z(V,{t0:0,t1:e0-Pt,kind:"wait",at:L(V,a)}),z(V,{t0:e0-Pt,t1:e0,kind:"walk",from:L(V,a),to:y(a)}),Y=z(V,{t0:e0,t1:e0+E0,kind:"hop",from:{ground:y(a)},to:{boat:_(V)}}),z(R,{t0:q+E0,t1:Y,kind:"ride"})}else{let R=E(L("f",a),y(a));z("f",{t0:0,t1:R,kind:"walk",from:L("f",a),to:y(a)}),Y=z("f",{t0:R,t1:R+E0,kind:"hop",from:{ground:y(a)},to:{boat:ao}})}let D0=Y+.15,gt=D0+Ke,M0=gt+.1;if(s.forEach(R=>z(R,{t0:Y,t1:M0,kind:"ride"})),w==="c"){let R=E(y(g),L("c",g)),V=E(L("c",g),L("f",g)),q=M0+E0;z("f",{t0:M0,t1:q,kind:"hop",from:{boat:ao},to:{ground:y(g)},carrying:1}),z("c",{t0:M0,t1:q,kind:"hop",from:{boat:Ho},to:{hands:!0}}),z("f",{t0:q,t1:q+R,kind:"walk",from:y(g),to:L("c",g),carrying:1}),z("f",{t0:q+R,t1:q+R+.28,kind:"wait",at:L("c",g),carrying:"set"}),z0=z("f",{t0:q+R+.28,t1:q+R+.28+V,kind:"walk",from:L("c",g),to:L("f",g)}),z("c",{t0:q,t1:q+R+.14,kind:"carried"})}else if(w){let R=g>0?w:"f",V=R==="f"?w:"f",q=E(y(g),L(R,g)),Pt=E(y(g),L(V,g)),e0=M0+E0+Math.min(.3,q*.5);z(R,{t0:M0,t1:M0+E0,kind:"hop",from:{boat:_(R)},to:{ground:y(g)}}),z(R,{t0:M0+E0,t1:M0+E0+q,kind:"walk",from:y(g),to:L(R,g)}),z(V,{t0:M0,t1:e0,kind:"ride"}),z(V,{t0:e0,t1:e0+E0,kind:"hop",from:{boat:_(V)},to:{ground:y(g)}}),z0=Math.max(M0+E0+q,z(V,{t0:e0+E0,t1:e0+E0+Pt,kind:"walk",from:y(g),to:L(V,g)}))}else{let R=E(y(g),L("f",g));z("f",{t0:M0,t1:M0+E0,kind:"hop",from:{boat:ao},to:{ground:y(g)}}),z0=z("f",{t0:M0+E0,t1:M0+E0+R,kind:"walk",from:y(g),to:L("f",g)})}let j=[];return s.forEach(R=>F[R].forEach(V=>{V.kind==="hop"&&j.push(V.to.boat!==void 0?V.t1:V.t0)})),{plan:F,rowStart:D0,rowEnd:gt,end:z0,landings:j}}function $0(a,s,p){return a.ground?(p[0]=a.ground[0],p[2]=a.ground[1],p[1]=ut(p[0],p[2])):a.boat!==void 0?(p[0]=H(s)+a.boat,p[1]=O(),p[2]=B0):x0(p),p}function x0(a){let s=i0.f,p=Math.sin(s.yaw),g=Math.cos(s.yaw);return a[0]=s.x+p*.3*n0,a[1]=s.y+.92*n0,a[2]=s.z+g*.3*n0,a}let u0=new Float32Array(3),o0=new Float32Array(3);function ht(a,s){let p=i0[a],g=C.plan[a],w=g[g.length-1];for(let y=0;y<g.length;y++)if(s<g[y].t1){w=g[y];break}let F=Ct((s-w.t0)/Math.max(1e-6,w.t1-w.t0));if(p.walking=0,p.seated=!1,p.carrying=0,p.leap=0,s>=w.t1&&w===g[g.length-1]&&w.kind!=="ride"){let[y,E]=L(a,C.to);p.x=y,p.z=E,p.y=ut(y,E),p.yaw=I0(C.to);return}switch(w.kind){case"wait":{p.x=w.at[0],p.z=w.at[1],p.y=ut(p.x,p.z),w.carrying?p.carrying=w.carrying==="lift"?F:1-F:p.yaw=I0(C.from);break}case"walk":{let[y,E]=w.from,[z,Y]=w.to,z0=Math.hypot(z-y,Y-E);p.x=y+(z-y)*F,p.z=E+(Y-E)*F,p.y=ut(p.x,p.z),p.yaw=Math.atan2(z-y,Y-E),p.stride=z0*F,p.walking=Math.min(1,F*6,(1-F)*6),p.carrying=w.carrying?1:0;break}case"hop":{$0(w.from,s,u0),$0(w.to,s,o0);let y=po(F),E=Math.hypot(o0[0]-u0[0],o0[2]-u0[2]);p.x=u0[0]+(o0[0]-u0[0])*y,p.y=u0[1]+(o0[1]-u0[1])*y+(.06+.12*E)*Math.sin(Math.PI*F),p.z=u0[2]+(o0[2]-u0[2])*y,E>.01&&a!=="c"&&(p.yaw=Math.atan2(o0[0]-u0[0],o0[2]-u0[2])),p.leap=Math.sin(Math.PI*F),p.carrying=w.carrying?1:0;break}case"ride":{p.x=H(s)+_(a),p.y=O(),p.z=B0,p.yaw=a==="f"?-Math.PI/2:Math.PI/2,p.seated=a==="f";break}default:x0(o0),p.x=o0[0],p.y=o0[1],p.z=o0[2],p.yaw=i0.f.yaw}for(let y=0;y<g.length;y++){let E=g[y];E.kind==="hop"&&s>=E.t1&&s-E.t1<jo&&(p.landed=C.start+E.t1)}}function N0(a,s,p,g){for(let w=0;w<xo;w++)if(U[w*4+3]===0){U[w*4]=(a+nt)/(2*nt),U[w*4+1]=(s-W0)/(et-W0),U[w*4+2]=p,U[w*4+3]=g,st=1;return}}function at(){let a=o.still,s=C?B-C.start:0;Tt=p0+(a?0:.004*Math.sin(B*1.7)+.002*Math.sin(B*3.1+1)),m0=H(s),V0=C&&s>C.rowStart&&s<C.rowEnd?1:0,_0=C?po(Ct(Math.min((s-C.rowStart+.25)/.25,(C.rowEnd+.25-s)/.25))):0,q0=B*5.2;for(let p=0;p<R0.length;p++){let g=R0[p],w=i0[g];if(C&&C.plan[g])ht(g,s);else{let F=S0(g0,g)?1:-1,[y,E]=L(g,F);w.x=y,w.z=E,w.y=ut(y,E),w.yaw=I0(F),w.walking=0,w.seated=!1,w.carrying=0,w.leap=0}if(Z&&Z.items.includes(g)){let F=(B-Z.start)/It,y=i0[Z.items[Z.items[0]===g?1:0]],E=y.x-w.x,z=y.z-w.z,Y=Math.hypot(E,z)||1,z0=F<1?Math.sin(Math.PI*Math.min(1,F*1.8)):0,D0=g===Z.items[0]?.14*z0:-.05*z0;w.x+=E/Y*D0,w.z+=z/Y*D0,g!=="c"&&(w.yaw=Math.atan2(E,z))}if(J){let F=Ct(((B-J.start)/Xt-p*.1)/.38);w.y+=.14*Math.sin(Math.PI*F),w.leap=Math.max(w.leap,Math.sin(Math.PI*F))}}if(C&&!a)for(let p=0;p<C.landings.length;p++){let g=C.start+C.landings[p];B>=g&&!C.splashed[p]&&(C.splashed[p]=!0,_t=B,N0(m0,B0,3.4,-.012))}C&&s>=C.end&&(C=null,g0===Uo&&!a&&(J={start:B})),$t(),Zt(),yo()}function Z0(a){if(!Z||!Z.items.includes(a))return 0;let s=(B-Z.start)/It;return s<1?(1-s)*(.5+.5*Math.cos(s*20))*.6:0}function $t(){let a=o.still?0:B,s=J?Math.min(1,(B-J.start)/.3)*(1-Math.max(0,(B-J.start-Xt+.4)/.4)):0,p=e0=>Z&&Z.items[0]===e0?Math.sin(Math.PI*Ct((B-Z.start)/It*1.8)):0;for(let e0=0;e0<R0.length;e0++){let l0=R0[e0],P0=i0[l0],X0=B-P0.landed,Y0=X0<jo&&X0>=0?Math.sin(Math.PI*X0/jo)*.1:0,xt=qe[l0],dt=l0==="f"?r:e[l0],Eo=P0.stride/(Vo[l0]||.3)*2*Math.PI,ko=P0.walking*(l0==="f"?.011:.006)*(1-Math.abs(Math.sin(Eo))),Ao=l0==="f"&&P0.seated?-be*n0:0;dt.place(P0.x,P0.y+ko+Ao,P0.z,P0.yaw),dt.scale(xt*(1+Y0*.5),xt*(1-Y0),xt*(1+Y0*.5)),dt.glow(T0===l0?o.dark?.2:.08:0),dt.flash(Z0(l0),T.red[0],T.red[1],T.red[2])}["w","g"].forEach(e0=>{let l0=i0[e0],P0=e[e0],X0=l0.stride/Vo[e0]*2*Math.PI,Y0=l0.walking,xt=l0.leap+s,dt=(Eo,ko,Ao,Fo)=>{let oe=X0+Ao*2*Math.PI,Le=Math.max(0,Math.cos(oe))*Y0;P0.pose(Eo,-.34*Math.sin(oe)*Y0+(Fo?-.65:.45)*xt,0,0),P0.pose(ko,(Fo?.95:.6)*Le+(Fo?1.25:.45)*xt,0,0)};dt(9,10,0,!1),dt(5,6,.25,!0),dt(11,12,.5,!1),dt(7,8,.75,!0)});let g=p("w");e.w.pose(2,.05*Math.sin(a*.7)+.32*g+.04*i0.w.walking*Math.sin(a*9),.35*Math.sin(a*.31)*(1-g)*(1-i0.w.walking),0),e.w.pose(3,.1+.05*Math.sin(a*7)+.55*g,0,0),e.w.pose(4,.15,Math.sin(a*(s?15:4))*(s?.5:.2),0);let w=p("g");e.g.pose(2,.05*Math.sin(a*.5)+.5*w,.3*Math.sin(a*.23+1)*(1-w)*(1-i0.g.walking),0),e.g.pose(3,.05+.07*Math.max(0,Math.sin(a*5.2))+.25*w,.04*Math.sin(a*2.6),0),e.g.pose(4,-.2+.2*Math.sin(a*9),0,0),e.c.angle(1,.03*Math.sin(a*2.2)+(Z&&Z.items.includes("c")?.12*Math.sin(a*40):0));let F=i0.f,y=F.stride/Vo.f*2*Math.PI,E=Math.sin(y)*F.walking,z=Math.cos(y)*F.walking,Y=Ct(F.carrying);if(F.seated){let e0=V0?(1-Math.sin(q0))/2:.55,l0=_0;r.pose(1,0,0,0),r.pose(2,(.3-.55*e0)*l0+.05*(1-l0),0,0),r.pose(3,-.1*l0,.25*Math.sin(a*.4)*(1-l0),0),[[4,5,1],[6,7,-1]].forEach(([P0,X0,Y0])=>{r.pose(P0,(-1+.65*e0)*l0-.35*(1-l0),0,-.3*Y0),r.pose(X0,(-.15-1.35*e0)*l0-1*(1-l0),0,0)}),r.pose(8,-1.4,0,.07),r.pose(10,-1.4,0,-.07),r.pose(9,.75,0,0),r.pose(11,.75,0,0)}else{r.pose(1,0,.06*E,0),r.pose(2,.05*F.walking+.06*Y,-.05*E,0),r.pose(3,0,.22*Math.sin(a*.45)*(1-F.walking),0),r.pose(8,-.45*E,0,0),r.pose(9,.08+.8*Math.max(0,z),0,0),r.pose(10,.45*E,0,0),r.pose(11,.08+.8*Math.max(0,-z),0,0);let e0=.04*Math.sin(a*1.3);[[4,5,1],[6,7,-1]].forEach(([l0,P0,X0])=>{let Y0=.32*E*X0+e0*X0;r.pose(l0,s?-2.7*s:Y0*(1-Y)-.55*Y,0,(s?0:-.3)*X0),r.pose(P0,s?-.2:(-.18-.12*Math.max(0,-Y0))*(1-Y)-1.25*Y,0,0)})}let z0=Math.sin(q0),D0=B-_t,gt=D0<1.6?.07*Math.exp(-2.8*D0)*Math.sin(D0*9):0,M0=o.still?0:1,j=M0*(.015*Math.sin(a*1.3)+gt),R=M0*(.006*Math.sin(a*.9+1)+.01*Math.cos(q0)*V0);f.place(m0,Tt,B0,0),f.scale(n0,n0,n0),f.tilt(j,R),f.glow(T0==="boat"?o.dark?.16:.07:0),d.place(m0,Tt,B0,0),d.scale(n0,n0,n0),d.tilt(j,R);let V=V0?po(Ct((-Math.cos(q0)+.25)/.7)):0,q=.38*z0*_0+1.2*(1-_0),Pt=(.08+.17*V)*_0+.2*(1-_0);u.forEach((e0,l0)=>{let P0=l0===0?1:-1,[X0,Y0,xt]=fo(P0);e0.place(m0+X0*n0,Tt+Y0*n0,B0+xt*n0,P0>0?q:Math.PI-q),e0.scale(n0,n0,n0),e0.tilt(Pt,0)})}function Zt(){let a=(B-K.start)/Qe;if(a>=0&&a<1){let s=.34*a;l.show(!0),l.place(K.x+Math.sin(K.heading)*s,p0-.035+1.08*a*(1-a),K.z+Math.cos(K.heading)*s,K.heading),l.tilt(-1.05+2.1*a,0),l.scale(1.3,1.3,1.3),l.angle(1,.45*Math.sin(B*28));return}l.show(!1),K.splashed||(K.splashed=!0,N0(K.x+Math.sin(K.heading)*.34,K.z+Math.cos(K.heading)*.34,2.4,-.016))}function Mo(){K.start=B,K.x=bo(-1.4)+(H0()-.5)*1.6,K.z=-2.3+H0()*1.6,K.heading=H0()*2*Math.PI,K.splashed=!1,N0(K.x,K.z,1.6,-.01),zt=B+5+5*H0()}function yo(){if(Z&&B-Z.start<It){let a=1-(B-Z.start)/It,[s,p]=Z.items;o.light(0,(i0[s].x+i0[p].x)/2,.6,(i0[s].z+i0[p].z)/2,2,T.red[0]*3*a,T.red[1]*3*a,T.red[2]*3*a),o.lightCount=1}else if(J&&B-J.start<Xt){let a=Math.sin(Math.PI*((B-J.start)/Xt));o.light(0,k0.f[0],1,.4,3,T.warm[0]*2.5*a,T.warm[1]*2.5*a,T.warm[2]*2.5*a),o.lightCount=1}else o.lightCount=0}function Qt(){let a=o.ratio,s=o.width>=520;k.clear();for(let p=0;p<R0.length;p++){let g=R0[p],w=i0[g],F=g==="f"&&w.seated?wo.f-be*n0:wo[g],y=w.y+F+.05;k.text(g,w.x,y,w.z,17*a,S[g],.5,s?.95:.2,1),s&&k.text(Xe[g],w.x,y,w.z,11*a,S.ink,.5,.15,.9)}k.text("left bank",-1.8,ut(-1.8,1.45),1.45,12*a,S.ink,.5,-.36,.7),k.text("right bank",1.8,ut(1.8,1.45),1.45,12*a,S.ink,.5,-.36,.7)}function w0(a,s,p,g,w,F){let y=a[0]-p,E=a[1]-g,z=a[2]-w,Y=y*s[0]+E*s[1]+z*s[2],z0=Y*Y-(y*y+E*E+z*z-F*F),D0=z0>=0?-Y-Math.sqrt(z0):-1;return D0>0?D0:1/0}let a0={f:[.42,.3],w:[.22,.3],g:[.22,.28],c:[.07,.14]};function b0(a,s){let p=1/0,g=null;for(let w=-1;w<=1;w++){let F=w0(a,s,m0+w*vo*.6,p0+.03,B0,.3);F<p&&(p=F,g="boat")}for(let w=0;w<R0.length;w++){let F=R0[w],y=i0[F],[E,z]=a0[F],Y=w0(a,s,y.x,y.y+(F==="f"&&y.seated?E*.6:E),y.z,z);Y<p&&(p=Y,g=F)}return g}function mt(a,s,p){if(s[1]>=-1e-4)return!1;let g=(p0-a[1])/s[1],w=a[0]+s[0]*g,F=a[2]+s[2]*g;return Math.abs(w)>nt||F<W0+.3||F>et-.3||ut(w,F)>p0-.01?!1:(p[0]=w,p[1]=F,!0)}function Q0(){R0.forEach(a=>{K0[a]=!1}),Wo(g0).forEach(a=>{K0[a.cargo||"f"]=!0}),K0.boat=K0.f}let Nt=a=>!!a&&!C&&K0[a];function Dt(a,s){if(a===g0)return;let p=g0,g=R0.filter(y=>S0(p,y)!==S0(a,y)),w=S0(p,"f")?1:-1,F=g.includes("f")&&g.length<=2&&g.every(y=>S0(p,y)===S0(p,"f"));if(C=null,J=null,g0=a,Q0(),F&&!o.still){let y=s0(w,g,s);C={start:B,from:w,to:-w,...y,splashed:y.landings.map(()=>!1)}}else a===Uo&&!o.still&&(J={start:B});c0=!0}function Se(a){let s=Wo(g0).find(w=>w.cargo===a);if(!s||!s.problem||o.still)return;let p=S0(s.next,"g"),g=S0(s.next,"w")===p&&S0(s.next,"f")!==p?["w","g"]:["g","c"];Z={start:B,items:g},c0=!0}function Re(){if(!o.caps.floatTargets)return null;let a=()=>Ot(t,{width:kt,height:At,internalFormat:t.RGBA16F,format:t.RGBA,type:t.HALF_FLOAT}),s=[a(),a()],p=s.map(g=>Po(t,g));return p.some(g=>!g)?(t.bindFramebuffer(t.FRAMEBUFFER,null),null):(p.forEach(g=>{t.bindFramebuffer(t.FRAMEBUFFER,g),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT)}),t.bindFramebuffer(t.FRAMEBUFFER,null),{textures:s,framebuffers:p,current:0,program:To(t,re,an,{uState:9,uGround:8}),ready:!1,vao:t.createVertexArray()})}function Ue(){let a=Ot(t,{width:xe,height:we,internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE}),s=Po(t,a);return t.bindFramebuffer(t.FRAMEBUFFER,null),s?{texture:a,framebuffer:s,program:To(t,`${co}${ae}${rn}`,`${co}${sn}`,{uWaves:4,uGround:8}),mesh:wt(t,Ee(kt-1,At-1)),ready:!1}:null}function Jo(a){r0.ready||(zo(t,r0.program),r0.ready=!0);let s=r0.program.uniforms;t.useProgram(r0.program.program),t.viewport(0,0,kt,At),t.disable(t.DEPTH_TEST),t.disable(t.CULL_FACE),t.disable(t.BLEND),t.bindVertexArray(r0.vao),t.uniform2f(s.uTexel,1/kt,1/At),t.uniform1f(s.uFlow,9e-4),t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,h0.groundMap);for(let p=0;p<a;p++)t.uniform4fv(s.uSource,U),t.activeTexture(t.TEXTURE9),t.bindTexture(t.TEXTURE_2D,r0.textures[r0.current]),t.bindFramebuffer(t.FRAMEBUFFER,r0.framebuffers[1-r0.current]),t.drawArrays(t.TRIANGLES,0,3),r0.current=1-r0.current,U.fill(0);t.activeTexture(t.TEXTURE9),t.bindTexture(t.TEXTURE_2D,null),L0&&te(),t.bindFramebuffer(t.FRAMEBUFFER,null),t.enable(t.DEPTH_TEST),t.enable(t.CULL_FACE)}function te(){L0.ready||(zo(t,L0.program),L0.ready=!0);let a=L0.program.uniforms;t.bindFramebuffer(t.FRAMEBUFFER,L0.framebuffer),t.viewport(0,0,xe,we),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT),t.useProgram(L0.program.program),t.uniform2f(a.uTexel,1/kt,1/At),t.uniform1f(a.uTime,o.still?0:B),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,r0?r0.textures[r0.current]:h0.flat),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),bt(t,L0.mesh),t.disable(t.BLEND)}function We(){if(V0&&C){let a=Math.sign(C.to-C.from);N0(m0+a*vo*.85,B0,3.2,-.006),N0(m0-a*vo*.95,B0,2.2,.0022),Math.abs(Math.cos(q0)+.6)<.08&&[1,-1].forEach(s=>{let[p,,g]=fo(s);N0(m0+p*n0+.64*Math.sin(.38*Math.sin(q0)),B0+g*n0+s*.64,1.5,-.005)})}}return W(),t0(),Q0(),at(),{gpu(){t.activeTexture(t.TEXTURE15);let a=Ot(t,{width:f0+1,height:j0+1,internalFormat:t.R16F,format:t.RED,type:t.FLOAT,data:Ft}),s=(g,w,F)=>({buffer:g,stride:w,attributes:F}),p=[{location:3,size:4,offset:0},{location:4,size:4,offset:16}];h0={groundMap:a,ground:{mesh:wt(t,Je()),program:o.program({vertex:tn,fragment:on,samplers:{uGround:8}})},grass:{mesh:wt(t,Fe(),s(Jt(t,t.ARRAY_BUFFER,$),32,p)),program:o.program({vertex:en,fragment:nn,samplers:{uGround:8}})},reeds:wt(t,Fe(),s(Jt(t,t.ARRAY_BUFFER,X),32,p)),water:{mesh:wt(t,Ee(80,200)),program:o.program({vertex:cn,fragment:ln,samplers:{uReflection:2,uCaustics:3,uWaves:4,uGround:8}})},lily:{mesh:wt(t,ve(),s(Jt(t,t.ARRAY_BUFFER,G0),20,[{location:3,size:4,offset:0},{location:4,size:1,offset:16}])),program:o.program({vertex:un,fragment:fn,samplers:{uWaves:4,uGround:8}})},flies:{mesh:wt(t,ne(),s(Jt(t,t.ARRAY_BUFFER,A0),16,[{location:3,size:4,offset:0}])),program:o.program({vertex:hn,fragment:mn})},flat:Ot(t,{width:1,height:1,internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE,data:new Uint8Array(4)}),even:Ot(t,{width:1,height:1,internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE,data:new Uint8Array([32,0,0,255])})},r0=Re(),L0=Ue(),x.forEach(g=>g.gpu()),st=1,c0=!0},theme:W,message(a){switch(a.type){case"state":Dt(a.state,a.quick);break;case"refuse":Se(a.cargo);break;case"palette":F0=a.palette||F0,W();break;default:}},hover(a,s){let p=b0(a,s),g=Nt(p)?p:null;g!==T0&&(T0=g,c0=!0),!p&&mt(a,s,o0)&&Math.hypot(o0[0]-v0.x,o0[1]-v0.z)>.035&&(N0(o0[0],o0[1],1.6,-.0032),v0.x=o0[0],v0.z=o0[1])},tap(a,s){let p=b0(a,s);Nt(p)?o.send({type:"take",cargo:p==="f"||p==="boat"?null:p}):!p&&mt(a,s,o0)&&N0(o0[0],o0[1],2.6,-.02)},motion(){o.still&&(C=null,J=null,Z=null,K.start=-10,K.splashed=!0),c0=!0},update(a){let s=!!(C||Z&&B-Z.start<It||J&&B-J.start<Xt);if(o.still||(B+=a),Z&&B-Z.start>=It&&(Z=null),J&&B-J.start>=Xt&&(J=null),!o.still&&B>zt&&Mo(),at(),I[0]=B,h0&&r0&&!o.still){ft=Math.min(3,ft+a/je);let g=0;for(;ft>=1;)ft-=1,g+=1;g&&(We(),Jo(g))}else h0&&st&&(r0?Jo(1):L0&&(te(),t.bindFramebuffer(t.FRAMEBUFFER,null),t.enable(t.DEPTH_TEST),t.enable(t.CULL_FACE)));st=0,(s||c0)&&o.shadowsMoved();let p=c0;return c0=!1,!o.still||s||p},draw(a){if(!h0)return;let s=a!=="shadow",p=a==="reflection";if(t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,h0.groundMap),s){let y=h0.ground.program.color,E=y.uniforms;t.useProgram(y.program),t.uniform3fv(E.uGrass,T.grass),t.uniform3fv(E.uSoil,T.soil),t.uniform3fv(E.uMud,T.mud),t.uniform3fv(E.uSand,T.sand),t.uniform3fv(E.uStone,T.stone),t.uniform4fv(E.uWorn,D),bt(t,h0.ground.mesh)}if(e.w.draw(a),e.g.draw(a),e.c.draw(a),r.draw(a),f.draw(a),u[0].draw(a),u[1].draw(a),l.draw(a),c.draw(a),m.draw(a),!s)return;let g=h0.grass.program.color;if(t.useProgram(g.program),t.uniform1f(g.uniforms.uTime,o.still?0:B),t.uniform1f(g.uniforms.uWind,o.still?0:.4),t.uniform1f(g.uniforms.uLean,.35),t.uniform3fv(g.uniforms.uBase,T.base),t.uniform3fv(g.uniforms.uTip,T.tip),t.uniform3fv(g.uniforms.uDry,T.dry),t.disable(t.CULL_FACE),bt(t,h0.grass.mesh,qo),t.uniform3fv(g.uniforms.uBase,T.reedBase),t.uniform3fv(g.uniforms.uTip,T.reedTip),t.uniform1f(g.uniforms.uWind,o.still?0:.25),t.uniform1f(g.uniforms.uLean,.2),bt(t,h0.reeds,Xo),t.enable(t.CULL_FACE),!p){d.draw(a);let y=h0.water.program.color,E=y.uniforms;t.useProgram(y.program),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,L0?L0.texture:h0.even),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,r0?r0.textures[r0.current]:h0.flat),I[1]=o.reflected?1:0,I[2]=L0?1:0,t.uniform4fv(E.uWater,I),t.uniform1f(E.uHasWaves,r0?1:0),t.uniform2f(E.uTexel,1/kt,1/At),t.uniform3fv(E.uScatter,T.scatter),t.uniform3fv(E.uAbsorb,T.absorb),t.uniform3fv(E.uFoam,T.foam),t.uniform3fv(E.uSand,T.sand),t.uniform3fv(E.uMud,T.mud),t.uniform3fv(E.uStone,T.stone),t.uniform3fv(E.uWeed,T.weed),bt(t,h0.water.mesh);let z=h0.lily.program.color;t.useProgram(z.program),t.uniform1f(z.uniforms.uHasWaves,r0?1:0),t.uniform2f(z.uniforms.uTexel,1/kt,1/At),t.uniform1f(z.uniforms.uTime,o.still?0:B),t.uniform3fv(z.uniforms.uPad,T.pad),t.uniform3fv(z.uniforms.uPetal,T.petal),t.uniform3fv(z.uniforms.uHeart,T.heart),t.disable(t.CULL_FACE),bt(t,h0.lily.mesh,Me.length),t.enable(t.CULL_FACE)}let w=h0.flies.program.color,F=o.dark;t.useProgram(w.program),t.uniform1f(w.uniforms.uTime,o.still?0:B),t.uniform1f(w.uniforms.uSize,F?.035:.014),t.uniform1f(w.uniforms.uBlink,F&&!o.still?1:0),t.uniform4f(w.uniforms.uColor,F?2.2:1,F?2.6:.98,F?.7:.9,F?0:.7),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.depthMask(!1),t.disable(t.CULL_FACE),bt(t,h0.flies.mesh,Yo),t.enable(t.CULL_FACE),t.depthMask(!0),t.disable(t.BLEND)},overlay(a,s){Qt(),P.screenWidth=a,P.screenHeight=s,k.draw(P)},resize(){c0=!0}}}export{zn as camera,dn as default};
