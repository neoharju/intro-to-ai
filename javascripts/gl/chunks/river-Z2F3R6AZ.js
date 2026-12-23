import{a as J0,b as Nt,c as it,d as $0,e as Fe,f as to}from"./chunk-3EPFCQ3L.js";import{a as Ao,b as Ae,e as Te}from"./chunk-5VTKY4RW.js";import{B as Ee,i as be,j as Eo,n as Oo,o as Do,p as mo,r as Et,s as At,t as Jt,v as Ho,w as ye,x as Qt}from"./chunk-UVTULBTX.js";var N0=["f","w","g","c"];var jo={f:8,w:4,g:2,c:1};var Go=15,U0=(t,e)=>t&jo[e]?1:0;function Tn(t){let e=U0(t,"f"),o=U0(t,"g"),n=[];return o!==e&&U0(t,"w")===o&&n.push("the wolf eats the goat"),o!==e&&U0(t,"c")===o&&n.push("the goat eats the cabbage"),n.length?n.join(" and "):null}function qo(t){let e=U0(t,"f");return[null,"w","g","c"].filter(o=>o===null||U0(t,o)===e).map(o=>{let n=t^jo.f^(o?jo[o]:0);return{cargo:o,next:n,problem:Tn(n)}})}var Vo=(t,e,o)=>{if(o<=0)return Math.min(t,e);let n=Math.max(o-Math.abs(t-e),0)/o;return Math.min(t,e)-n*n*o*.25},Se=(t,e,o)=>{let n=Math.min(1,Math.max(0,(o-t)/(e-t)));return n*n*(3-2*n)};function Fn([t,e,o]){let[n,a,c,v,p,h]=[Math.cos(t),Math.sin(t),Math.cos(e),Math.sin(e),Math.cos(o),Math.sin(o)];return[p*c,p*v*a-h*n,p*v*n+h*a,h*c,h*v*a+p*n,h*v*n-p*a,-v,c*a,c*n]}function To(t,e,o){let n=Math.imul(t,374761393)+Math.imul(e,668265263)+Math.imul(o,1274126177);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function ke(t,e,o){let n=Math.floor(t),a=Math.floor(e),c=Math.floor(o),v=t-n,p=e-a,h=o-c,i=v*v*(3-2*v),f=p*p*(3-2*p),g=h*h*(3-2*h),x=(P,S,C)=>P+(S-P)*C,T=P=>x(x(To(n,a,P),To(n+1,a,P),i),x(To(n,a+1,P),To(n+1,a+1,P),i),f);return x(T(c),T(c+1),g)*2-1}function Pe(t){let e={...t,k:t.k??.03,bone:t.bone??0,material:t.material??0,own:t.material!==void 0};if(t.kind==="ellipsoid"||t.kind==="box"){let[o,n,a]=t.r,c=t.turn?Fn(t.turn):null,v=t.kind==="box"?Math.hypot(o,n,a):Math.max(o,n,a),p=t.kind==="box"?Math.min(t.round??.004,o,n,a):0;Object.assign(e,{cx:t.at[0],cy:t.at[1],cz:t.at[2],rx:o-p,ry:n-p,rz:a-p,round:p,m:c?[c[0],c[3],c[6],c[1],c[4],c[7],c[2],c[5],c[8]]:null,box:[t.at[0]-v,t.at[1]-v,t.at[2]-v,t.at[0]+v,t.at[1]+v,t.at[2]+v]}),t.kind==="ellipsoid"&&Object.assign(e,{rx:o,ry:n,rz:a})}else{let[o,n,a]=t.a,[c,v,p]=t.b,[h,i]=t.r,f=c-o,g=v-n,x=p-a,T=f*f+g*g+x*x,P=h-i;Object.assign(e,{ax:o,ay:n,az:a,bax:f,bay:g,baz:x,l2:T,rr:P,a2:T-P*P,il2:1/T,r1:h,r2:i,box:[Math.min(o-h,c-i),Math.min(n-h,v-i),Math.min(a-h,p-i),Math.max(o+h,c+i),Math.max(n+h,v+i),Math.max(a+h,p+i)]})}return e}function oo(t,e,o,n){if(t.kind==="ellipsoid"||t.kind==="box"){let C=e-t.cx,z=o-t.cy,V=n-t.cz;if(t.m){let g0=t.m,k=g0[0]*C+g0[1]*z+g0[2]*V,w0=g0[3]*C+g0[4]*z+g0[5]*V,b0=g0[6]*C+g0[7]*z+g0[8]*V;C=k,z=w0,V=b0}if(t.kind==="box"){let g0=Math.abs(C)-t.rx,k=Math.abs(z)-t.ry,w0=Math.abs(V)-t.rz,b0=Math.max(g0,0),L=Math.max(k,0),n0=Math.max(w0,0);return Math.sqrt(b0*b0+L*L+n0*n0)+Math.min(Math.max(g0,k,w0),0)-t.round}let N=C/t.rx,K=z/t.ry,T0=V/t.rz,h0=Math.sqrt(N*N+K*K+T0*T0),M0=N/t.rx,i0=K/t.ry,D0=T0/t.rz,Q=Math.sqrt(M0*M0+i0*i0+D0*D0);return Q>1e-12?h0*(h0-1)/Q:-Math.min(t.rx,t.ry,t.rz)}let a=e-t.ax,c=o-t.ay,v=n-t.az,p=a*t.bax+c*t.bay+v*t.baz,h=p-t.l2,i=a*t.l2-t.bax*p,f=c*t.l2-t.bay*p,g=v*t.l2-t.baz*p,x=i*i+f*f+g*g,T=p*p*t.l2,P=h*h*t.l2,S=Math.sign(t.rr)*t.rr*t.rr*x;return Math.sign(h)*t.a2*P>S?Math.sqrt(x+P)*t.il2-t.r2:Math.sign(p)*t.a2*T<S?Math.sqrt(x+T)*t.il2-t.r1:(Math.sqrt(x*t.a2*t.il2)+p*t.rr)*t.il2-t.r1}function ze(t,e,o,n,a=0){let c=t.grain??70;return oo(t,e,o,n)-a+(t.ragged?t.ragged*(ke(e*c,o*c,n*c)+.5*ke(e*c*2.3+7.1,o*c*2.3+1.3,n*c*2.3+4.7)):0)}function kn(t,e,o,n,a=0){let c=t.soft??.003;return 1-Se(-c,c,ze(t,e,o,n,a))}function Tt({shapes:t,paints:e=[],step:o=.012,skeleton:n=null}){let a=M=>M.layer??(M.cut?1:0),c=t.map(Pe).sort((M,d)=>a(M)-a(d)),v=e.map(Pe),p=v.filter(M=>M.raise).map(M=>{let d=(M.soft??.003)+1.5*(M.ragged??0)+M.raise+2*o;return{p:M,box:M.box.map((y,_)=>y+(_<3?-d:d))}}),h=new Int8Array(16).fill(-1),i=new Float64Array(16).fill(.03),f=o,g=3*f,x=[1/0,1/0,1/0],T=[-1/0,-1/0,-1/0];n&&n.forEach(([M,d,,y])=>{h[M]=d,i[M]=y??.03});let P=M=>n?M.bone:0,S=(M,d)=>n?h[M]===d||h[d]===M:M!==d,C=M=>Math.max(M.k,n?i[M.bone]:0);c.forEach(M=>{M.group=P(M);for(let d=0;d<3;d++)x[d]=Math.min(x[d],M.box[d]-C(M)),T[d]=Math.max(T[d],M.box[d+3]+C(M))});let z=x.map(M=>M-g),V=Math.ceil((T[0]-x[0]+2*g)/f)+1,N=Math.ceil((T[1]-x[1]+2*g)/f)+1,K=Math.ceil((T[2]-x[2]+2*g)/f)+1,T0=6,h0=Math.ceil(V/T0),M0=Math.ceil(N/T0),i0=Math.ceil(K/T0),D0=new Array(h0*M0*i0),Q=T0*f;for(let M=0;M<i0;M++)for(let d=0;d<M0;d++)for(let y=0;y<h0;y++){let _=z[0]+y*Q-f,r0=z[1]+d*Q-f,t0=z[2]+M*Q-f,F0=_+Q+2*f,X=r0+Q+2*f,B=t0+Q+2*f,o0=[];c.forEach((c0,j0)=>{let D=C(c0)+2*f;c0.box[0]-D<F0&&c0.box[3]+D>_&&c0.box[1]-D<X&&c0.box[4]+D>r0&&c0.box[2]-D<B&&c0.box[5]+D>t0&&o0.push(j0)}),D0[y+h0*(d+M0*M)]=o0}let g0=(M,d,y)=>{let _=Math.min(h0-1,Math.max(0,Math.floor((M-z[0])/Q))),r0=Math.min(M0-1,Math.max(0,Math.floor((d-z[1])/Q))),t0=Math.min(i0-1,Math.max(0,Math.floor((y-z[2])/Q)));return D0[_+h0*(r0+M0*t0)]},k=new Float64Array(16),w0=(M,d,y,_)=>{let r0=0;for(let X=0;X<_.length;X++){let B=c[_[X]],o0=B.group,c0=1<<o0;r0&c0?B.cut?k[o0]=-Vo(-k[o0],oo(B,M,d,y),B.k):k[o0]=Vo(k[o0],oo(B,M,d,y),B.k):B.cut||(k[o0]=oo(B,M,d,y),r0|=c0)}let t0=1e9,F0=0;for(let X=0;X<16;X++)r0&1<<X&&k[X]<t0&&(t0=k[X],F0=X);if(n)for(let X=1;X<16;X++){let B=h[X];B>0&&r0&1<<X&&r0&1<<B&&(t0=Math.min(t0,Vo(k[X],k[B],i[X])))}for(let X=0;X<p.length;X++){let{p:B,box:o0}=p[X];M>o0[0]&&M<o0[3]&&d>o0[1]&&d<o0[4]&&y>o0[2]&&y<o0[5]&&(!B.bones||B.bones.includes(F0))&&(t0-=B.raise*kn(B,M,d,y))}return t0},b0=(M,d,y)=>w0(M,d,y,g0(M,d,y)),L=new Float32Array(V*N*K),n0=(M,d,y)=>M+V*(d+N*y);for(let M=0;M<K;M++)for(let d=0;d<N;d++)for(let y=0;y<V;y++){let _=D0[Math.min(h0-1,Math.floor(y/T0))+h0*(Math.min(M0-1,Math.floor(d/T0))+M0*Math.min(i0-1,Math.floor(M/T0)))];L[n0(y,d,M)]=_.length?w0(z[0]+y*f,z[1]+d*f,z[2]+M*f,_):Q}let s0=new Int32Array((V-1)*(N-1)*(K-1)).fill(-1),W0=(M,d,y)=>M+(V-1)*(d+(N-1)*y),x0=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],Mt=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],V0=new Float64Array(8),X0=[];for(let M=0;M<K-1;M++)for(let d=0;d<N-1;d++)for(let y=0;y<V-1;y++){let _=0;for(let B=0;B<8;B++)V0[B]=L[n0(y+x0[B][0],d+x0[B][1],M+x0[B][2])],_+=V0[B]<0?1:0;if(_===0||_===8)continue;let r0=0,t0=0,F0=0,X=0;for(let B=0;B<12;B++){let[o0,c0]=Mt[B];if(V0[o0]<0!=V0[c0]<0){let j0=V0[o0]/(V0[o0]-V0[c0]);r0+=x0[o0][0]+(x0[c0][0]-x0[o0][0])*j0,t0+=x0[o0][1]+(x0[c0][1]-x0[o0][1])*j0,F0+=x0[o0][2]+(x0[c0][2]-x0[o0][2])*j0,X+=1}}s0[W0(y,d,M)]=X0.length/3,X0.push(z[0]+(y+r0/X)*f,z[1]+(d+t0/X)*f,z[2]+(M+F0/X)*f)}let Y0=[],Xt=(M,d,y,_,r0,t0,F0)=>{if(M<0||d<0||y<0||_<0)return;let X=dt=>[X0[dt*3],X0[dt*3+1],X0[dt*3+2]],[B,o0,c0,j0]=[X(M),X(d),X(y),X(_)],D=[c0[0]-B[0],c0[1]-B[1],c0[2]-B[2]],Z=[j0[0]-o0[0],j0[1]-o0[1],j0[2]-o0[2]],G0=[D[1]*Z[2]-D[2]*Z[1],D[2]*Z[0]-D[0]*Z[2],D[0]*Z[1]-D[1]*Z[0]];G0[0]*r0+G0[1]*t0+G0[2]*F0>=0?Y0.push(M,d,y,M,y,_):Y0.push(M,y,d,M,_,y)};for(let M=0;M<K;M++)for(let d=0;d<N;d++)for(let y=0;y<V;y++){let _=L[n0(y,d,M)];if(y<V-1&&d>0&&M>0&&d<N-1&&M<K-1&&_<0!=L[n0(y+1,d,M)]<0){let r0=_<0?1:-1;Xt(s0[W0(y,d-1,M-1)],s0[W0(y,d,M-1)],s0[W0(y,d,M)],s0[W0(y,d-1,M)],r0,0,0)}if(d<N-1&&y>0&&M>0&&y<V-1&&M<K-1&&_<0!=L[n0(y,d+1,M)]<0){let r0=_<0?1:-1;Xt(s0[W0(y-1,d,M-1)],s0[W0(y,d,M-1)],s0[W0(y,d,M)],s0[W0(y-1,d,M)],0,r0,0)}if(M<K-1&&y>0&&d>0&&y<V-1&&d<N-1&&_<0!=L[n0(y,d,M+1)]<0){let r0=_<0?1:-1;Xt(s0[W0(y-1,d-1,M)],s0[W0(y,d-1,M)],s0[W0(y,d,M)],s0[W0(y-1,d,M)],0,0,r0)}}let O=X0.length/3,mt=new Float32Array(O*3),Ut=new Float32Array(O*3),rt=new Float32Array(O*4),v0=new Uint8Array(O),u0=new Uint8Array(O),B0=new Float32Array(O),m0=f*.5;for(let M=0;M<O;M++){let d=X0[M*3],y=X0[M*3+1],_=X0[M*3+2];for(let k0=0;k0<2;k0++){let l0=g0(d,y,_),R0=w0(d,y,_,l0),bt=(w0(d+m0,y,_,l0)-w0(d-m0,y,_,l0))/(2*m0),at=(w0(d,y+m0,_,l0)-w0(d,y-m0,_,l0))/(2*m0),Kt=(w0(d,y,_+m0,l0)-w0(d,y,_-m0,l0))/(2*m0),Lt=bt*bt+at*at+Kt*Kt;Lt>1e-12&&Math.abs(R0)<2*f&&(d-=R0*bt/Lt,y-=R0*at/Lt,_-=R0*Kt/Lt)}let r0=g0(d,y,_),t0=b0(d+m0,y,_)-b0(d-m0,y,_),F0=b0(d,y+m0,_)-b0(d,y-m0,_),X=b0(d,y,_+m0)-b0(d,y,_-m0),B=Math.sqrt(t0*t0+F0*F0+X*X)||1;mt[M*3]=d,mt[M*3+1]=y,mt[M*3+2]=_,Ut[M*3]=t0/B,Ut[M*3+1]=F0/B,Ut[M*3+2]=X/B;let o0=-1,c0=1/0,j0=-1,D=1/0;for(let k0=0;k0<r0.length;k0++){let l0=c[r0[k0]],R0=oo(l0,d,y,_);l0.cut?l0.own&&Math.abs(R0)<D&&(D=Math.abs(R0),j0=r0[k0]):R0<c0&&(c0=R0,o0=r0[k0])}let Z=o0>=0?c[o0]:c[0],G0=-1,dt=1/0;for(let k0=0;k0<r0.length;k0++){let l0=c[r0[k0]];if(!l0.cut&&l0.bone!==Z.bone&&S(l0.bone,Z.bone)){let R0=oo(l0,d,y,_);R0<dt&&(dt=R0,G0=r0[k0])}}let pt=j0>=0&&D<Math.abs(c0)?c[j0].material:Z.material,nt=pt,z0=0;for(let k0=0;k0<v.length;k0++){let l0=v[k0];if(l0.bones&&!l0.bones.includes(Z.bone))continue;let R0=l0.soft??.003,bt=ze(l0,d,y,_,l0.raise?2*R0:0),at=1-Se(-R0,R0,bt);if(at<=0){pt===nt&&bt<R0+2.5*f&&(nt=l0.material);continue}pt===nt&&(z0=0),l0.material===nt&&pt!==nt?z0+=(1-z0)*at:l0.material===pt?z0*=1-at:at>=z0&&(z0>.5&&(pt=nt),nt=l0.material,z0=at)}z0<=.002&&(z0=0);let It=Z.bone,fo=G0>=0?c[G0].bone:It,wt=h[fo]===It?fo:It,Wt=Math.max(n?i[wt]*1.5:Z.k,.03),Yt=G0>=0?Math.min(1,Math.max(0,(dt-c0)/Wt)):1;rt[M*4]=It+16*fo,rt[M*4+2]=.5*(1-Yt*Yt*(3-2*Yt)),v0[M]=pt,u0[M]=nt,B0[M]=z0}Pn(Y0,v0,u0,B0);for(let M=0;M<O;M++)rt[M*4+1]=v0[M]+16*u0[M],rt[M*4+3]=1-B0[M];return{positions:mt,normals:Ut,indices:O>65535?new Uint32Array(Y0):new Uint16Array(Y0),extra:rt}}function Pn(t,e,o,n){let a=(i,f)=>e[i]===f&&n[i]<.999||o[i]===f&&n[i]>.001,c=new Map,v=(i,f)=>{let g=i*256+f;c.set(g,(c.get(g)||0)+1)};for(let i=0;i<t.length;i+=3){let f=[];for(let g=0;g<3;g++){let x=t[i+g];[e[x],o[x]].forEach(T=>{a(x,T)&&!f.includes(T)&&f.push(T)})}if(f.length===2){let g=Math.min(f[0],f[1])*16+Math.max(f[0],f[1]);for(let x=0;x<3;x++)v(t[i+x],g)}}let p=new Map;c.forEach((i,f)=>{let g=Math.floor(f/256),x=f%256,T=x>>4,P=x&15;[e[g],o[g]].every(C=>!a(g,C)||C===T||C===P)&&i>(p.get(g)||[0])[0]&&p.set(g,[i,T,P])}),p.forEach(([,i,f],g)=>{let x=(o[g]===f?n[g]:0)+(e[g]===f?1-n[g]:0);e[g]=i,o[g]=f,n[g]=Math.min(1,x)});let h=(i,f)=>(n[f]>=.999||e[f]===e[i])&&(n[f]<=.001||o[f]===o[i]);for(let i=0;i<t.length;i+=3){let[f,g,x]=[t[i],t[i+1],t[i+2]];h(x,f)&&h(x,g)||(h(f,g)&&h(f,x)?(t[i]=g,t[i+1]=x,t[i+2]=f):h(g,f)&&h(g,x)&&(t[i]=x,t[i+1]=f,t[i+2]=g))}}function Xo(t,[e,o,n],[a,c,v],p=.01){let h=t.positions,i=null,f=-1/0;for(let g=0;g<h.length;g+=3){let x=h[g]-e,T=h[g+1]-o,P=h[g+2]-n,S=x*a+T*c+P*v,C=x-S*a,z=T-S*c,V=P-S*v;C*C+z*z+V*V<p*p&&S>f&&(f=S,i=[e+S*a,o+S*c,n+S*v])}return i}function Fo(t){let e=t.reduce((f,g)=>f+g.positions.length/3,0),o=t.reduce((f,g)=>f+g.indices.length,0),n=t[0].extra.length/(t[0].positions.length/3),a=new Float32Array(e*3),c=new Float32Array(e*3),v=new Float32Array(e*n),p=e>65535?new Uint32Array(o):new Uint16Array(o),h=0,i=0;return t.forEach(f=>{let g=f.positions.length/3;a.set(f.positions,h*3),c.set(f.normals,h*3),v.set(f.extra,h*n);for(let x=0;x<f.indices.length;x++)p[i+x]=f.indices[x]+h;h+=g,i+=f.indices.length}),{positions:a,normals:c,indices:p,extra:v}}var H0=Qt(1,22,14),Yo=(t,e)=>Nt([[0,0],[t,0],[0,e]],16,1),Sn=(t,e)=>t.map(([o,n,a])=>[o*e,n,a]),F=(t,e,o)=>[ko(t,1,e),ko(t,-1,o)];function ko(t,e,o){let n=c=>[c[0]*e,c[1],c[2]],a={...t,bone:o??t.bone};return t.at&&(a.at=n(t.at),a.turn=t.turn?[t.turn[0],t.turn[1]*e,t.turn[2]*e]:void 0),t.a&&(a.a=n(t.a),a.b=n(t.b)),a}var E=(t,e,o,n,a,c)=>({kind:"ellipsoid",at:t,r:e,k:o,bone:n,material:a,turn:c}),H=(t,e,o,n,a,c)=>({kind:"cone",a:t,b:e,r:o,k:n,bone:a,material:c}),S0=(t,e,o,n,a,c,v)=>({kind:"box",at:t,r:e,round:o,k:n,bone:a,material:c,turn:v}),st=t=>({...t,cut:!0}),no=t=>({...t,layer:2}),a0=(t,e)=>({...t,...e}),eo=(t,e,o)=>[{...ko(t,1),bones:e},{...ko(t,-1),bones:o}],L0=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],Q0=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],Re=(t,e,o)=>[t[0]+(e[0]-t[0])*o,t[1]+(e[1]-t[1])*o,t[2]+(e[2]-t[2])*o],Ko=t=>[-t[0],t[1],t[2]],Zo=t=>it(t.map(([e,o,[n,a]])=>[e,o,[n,a,0,1]]));function Jo(t,e,o,n,{white:a=-1,iris:c,pupil:v,irisSize:p=.5,bar:h=!1}){let i=Math.atan2(o[0],o[2]),g=[-Math.asin(o[1]),i,0],x=P=>L0(t,Q0(o,e*P)),T=[[H0,{at:t,scale:e},[n,a>=0?a:c]]];return a>=0&&T.push([H0,{at:x(.93),scale:[e*p,e*p,e*.14],turn:g},[n,c]]),T.push([H0,{at:x(a>=0?1:.94),scale:h?[e*.62,e*.2,e*.1]:[e*p*.45,e*p*.45,e*.07],turn:g},[n,v]]),T}var po={skeleton:[[1,0,[0,.62,0]],[2,1,[0,.72,.36],.06],[3,2,[0,.81,.69],.02],[4,1,[0,.7,-.47],.05],[5,1,[.08,.6,.25],.06],[6,5,[.076,.135,.28],.03],[7,1,[-.08,.6,.25],.06],[8,7,[-.076,.135,.28],.03],[9,1,[.085,.68,-.36],.06],[10,9,[.095,.48,-.27],.04],[13,10,[.085,.24,-.45],.03],[11,1,[-.085,.68,-.36],.06],[12,11,[-.095,.48,-.27],.04],[14,12,[-.085,.24,-.45],.03]],mesh(){let t=[E([0,.6,.18],[.13,.19,.2],.06,1,0),E([0,.635,0],[.12,.155,.19],.07,1,0),E([0,.66,-.2],[.095,.115,.16],.07,1,0),E([0,.68,-.36],[.105,.115,.13],.06,1,0),E([0,.47,.25],[.075,.06,.07],.05,1,0),E([0,.75,.19],[.09,.06,.13],.06,1,0),...F(E([.075,.67,.24],[.05,.1,.075],.04,1,0,[.35,0,0])),H([0,.7,-.47],[0,.62,-.59],[.035,.058],.04,4,0),H([0,.62,-.59],[0,.49,-.66],[.058,.062],.03,4,0),H([0,.49,-.66],[0,.34,-.69],[.062,.03],.03,4,0),...F(H([.08,.6,.25],[.076,.36,.27],[.058,.036],.04,5,0),5,7),...F(H([.076,.36,.27],[.076,.135,.28],[.03,.022],.02,5,0),5,7),...F(E([.076,.135,.282],[.024,.026,.026],.015,6,0),6,8),...F(H([.076,.13,.282],[.075,.05,.3],[.022,.023],.015,6,0),6,8),...F(E([.075,.028,.318],[.033,.026,.045],.018,6,9),6,8),...F(H([.085,.68,-.36],[.095,.48,-.27],[.085,.05],.05,9,0),9,11),...F(E([.085,.6,-.33],[.06,.11,.09],.05,9,0,[-.35,0,0]),9,11),...F(H([.095,.48,-.27],[.085,.24,-.45],[.048,.024],.03,10,0),10,12),...F(E([.085,.24,-.455],[.022,.026,.026],.015,13,0),13,14),...F(H([.085,.24,-.45],[.08,.055,-.41],[.022,.021],.015,13,0),13,14),...F(E([.08,.027,-.386],[.031,.025,.043],.018,13,9),13,14)];[[6,8,.318],[13,14,-.386]].forEach(([a,c,v])=>[1,-1].forEach(p=>[-.012,0,.012].forEach(h=>{t.push(st(S0([.077*p+h,.03,v+.03],[.0012,.02,.022],.001,.002,p>0?a:c)))})));let e=[E([0,.72,.42],[.12,.15,.12],.06,2,0),H([0,.7,.34],[0,.8,.5],[.1,.072],.05,2,0),E([0,.866,.6],[.078,.074,.088],.04,2,8),...F(E([.058,.82,.6],[.045,.052,.055],.035,2,8)),...F(E([.04,.888,.684],[.02,.01,.02],.015,2,8)),H([0,.856,.665],[0,.832,.848],[.047,.027],.035,2,8),...F(E([.022,.813,.77],[.018,.016,.07],.02,2,9)),E([0,.83,.856],[.02,.0165,.015],.008,2,2),E([0,.806,.76],[.024,.01,.07],.01,2,7),...F(st(E([.041,.874,.698],[.013,.0085,.012],.006,2))),...F(no(E([.041,.8835,.692],[.0138,.0058,.0098],.004,2,11,[0,0,-.25]))),...F(no(E([.041,.864,.692],[.0122,.0045,.0085],.004,2,11,[0,0,-.25]))),...F(st(E([.0085,.8265,.869],[.0042,.003,.004],.003,2,2))),H([0,.806,.68],[0,.8,.83],[.028,.015],.02,3,9),E([0,.808,.77],[.016,.006,.05],.008,3,7)],o=[a0(E([0,.42,.02],[.14,.12,.36]),{material:1,soft:.04,ragged:.02,grain:20}),a0(E([0,.62,.43],[.08,.15,.1]),{material:1,soft:.035,ragged:.015,grain:20}),a0(E([0,.83,-.08],[.115,.1,.42]),{material:4,soft:.05,ragged:.02,grain:15}),...eo(a0(H([.076,.42,.27],[.076,0,.3],[.07,.07]),{material:10,soft:.05,ragged:.015}),[5,6],[7,8]),...eo(a0(H([.09,.42,-.3],[.08,0,-.4],[.07,.07]),{material:10,soft:.05,ragged:.015}),[9,10,13],[11,12,14]),...eo(a0(H([.076,.36,.305],[.076,.15,.31],[.014,.012]),{material:11,soft:.006,ragged:.004}),[5],[7]),...eo(a0(E([.075,.03,.318],[.04,.035,.05]),{material:9,soft:.015}),[6],[8]),...eo(a0(E([.08,.03,-.386],[.04,.035,.05]),{material:9,soft:.015}),[13],[14]),a0(E([0,.855,.67],[.1,.1,.13]),{material:8,soft:.03,ragged:.01,grain:40,bones:[2]}),...F(a0(E([.03,.81,.76],[.026,.026,.09]),{material:9,soft:.008,ragged:.004,grain:60,bones:[2,3]})),...F(a0(E([.062,.815,.62],[.04,.045,.055]),{material:9,soft:.02,ragged:.006,grain:50,bones:[2]})),a0(E([0,.874,.74],[.022,.012,.1]),{material:11,soft:.01,ragged:.003,grain:60,bones:[2]}),...F(a0(H([.031,.806,.7],[.015,.808,.842],[.006,.005]),{material:2,soft:.003,bones:[2]})),a0(E([0,.33,-.69],[.08,.08,.08]),{material:4,soft:.04,ragged:.01,grain:30,bones:[4]}),a0(E([0,.71,-.55],[.04,.04,.05]),{material:4,soft:.015,ragged:.008,grain:40,bones:[4]})],n=[];return[1,-1].forEach(a=>{n.push(...Jo([.0405*a,.873,.6905],.0108,[.34*a,.05,.94],2,{iris:3,pupil:2,irisSize:.55}),[Yo(.034,.092),{at:[.048*a,.928,.595],scale:[1,1,.5],turn:[-.18,0,-.28*a]},[2,10]],[Yo(.024,.07),{at:[.048*a,.931,.604],scale:[1,1,.35],turn:[-.18,0,-.28*a]},[2,5]])}),[[6,8,.318],[13,14,-.386]].forEach(([a,c,v])=>[1,-1].forEach(p=>[-.018,-.006,.006,.018].forEach(h=>{n.push([Yo(.0045,.016),{at:[.077*p+h,.012,v+.046],turn:[1.75,0,0]},[p>0?a:c,6]])}))),Fo([Tt({shapes:t,paints:o,step:.011,skeleton:po.skeleton}),Tt({shapes:e,paints:o,step:.0055,skeleton:po.skeleton}),Zo(n)])}},vo={skeleton:[[1,0,[0,.55,0]],[2,1,[0,.61,.26],.06],[3,2,[0,.8,.53],.02],[4,1,[0,.655,-.45],.03],[5,1,[.072,.5,.235],.05],[6,5,[.07,.255,.252],.025],[7,1,[-.072,.5,.235],.05],[8,7,[-.07,.255,.252],.025],[9,1,[.085,.6,-.3],.08],[10,9,[.09,.44,-.2],.04],[13,10,[.076,.26,-.36],.025],[11,1,[-.085,.6,-.3],.08],[12,11,[-.09,.44,-.2],.04],[14,12,[-.076,.26,-.36],.025]],mesh(){let t=[E([0,.535,-.04],[.15,.165,.3],.06,1,0),E([0,.55,.19],[.12,.16,.13],.06,1,0),E([0,.43,.24],[.07,.06,.07],.05,1,0),E([0,.665,.17],[.055,.05,.13],.05,1,0),...F(E([.08,.6,.2],[.04,.09,.06],.04,1,0,[.3,0,0])),H([0,.67,.15],[0,.668,-.3],[.055,.058],.05,1,0),...F(E([.08,.668,-.25],[.024,.024,.03],.035,1,0)),...F(E([.045,.64,-.42],[.024,.024,.024],.025,1,0)),E([0,.6,-.34],[.115,.11,.12],.05,1,0),H([0,.6,.26],[0,.81,.45],[.085,.05],.05,2,0),E([0,.66,.335],[.055,.075,.055],.04,2,0),E([0,.75,.33],[.035,.08,.05],.04,2,0,[.7,0,0]),...F(H([.022,.63,.365],[.022,.575,.382],[.009,.011],.012,2,0)),H([0,.655,-.45],[0,.74,-.49],[.025,.012],.02,4,0),...F(H([.072,.5,.235],[.07,.255,.252],[.04,.024],.025,5,0),5,7),...F(E([.072,.43,.236],[.038,.07,.043],.03,5,0),5,7),...F(E([.07,.25,.258],[.024,.026,.025],.015,6,1),6,8),...F(H([.07,.25,.256],[.069,.06,.262],[.019,.016],.012,6,1),6,8),...F(E([.069,.058,.263],[.019,.02,.021],.012,6,1),6,8),...F(H([.069,.055,.264],[.069,.03,.276],[.017,.016],.008,6,1),6,8),...F(S0([.069,.017,.284],[.02,.017,.025],.008,.004,6,2,[.25,0,0]),6,8),...F(st(S0([.069,.017,.302],[.0018,.022,.02],.001,.001,6,2)),6,8),...F(H([.085,.6,-.3],[.09,.44,-.2],[.062,.045],.04,9,0),9,11),...F(E([.07,.53,-.3],[.05,.105,.08],.05,9,0,[-.4,0,0]),9,11),...F(H([.09,.44,-.2],[.076,.26,-.36],[.042,.022],.025,10,0),10,12),...F(E([.087,.41,-.24],[.037,.065,.045],.03,10,0,[.7,0,0]),10,12),...F(E([.076,.258,-.365],[.02,.024,.026],.012,13,1),13,14),...F(E([.076,.272,-.386],[.012,.016,.014],.01,13,1),13,14),...F(H([.076,.255,-.36],[.072,.06,-.335],[.018,.015],.012,13,1),13,14),...F(E([.072,.058,-.333],[.019,.02,.021],.012,13,1),13,14),...F(H([.072,.055,-.332],[.072,.03,-.32],[.017,.016],.008,13,1),13,14),...F(S0([.072,.017,-.312],[.02,.017,.025],.008,.004,13,2,[.25,0,0]),13,14),...F(st(S0([.072,.017,-.294],[.0018,.022,.02],.001,.001,13,2)),13,14)],e=Math.atan2(.86,.5),o=[E([0,.86,.47],[.044,.048,.05],.035,2,0),H([0,.872,.5],[0,.8,.645],[.046,.022],.03,2,0),...F(E([.03,.83,.525],[.019,.03,.036],.025,2,0)),E([0,.786,.656],[.022,.02,.021],.015,2,0),E([0,.775,.664],[.019,.008,.016],.01,2,0),...F(E([.04,.892,.508],[.017,.01,.02],.015,2,0)),...F(st(E([.0465,.876,.515],[.012,.012,.013],.006,2))),...F(no(E([.0478,.8835,.5165],[.0135,.0058,.0105],.004,2,0,[0,e,0]))),...F(no(E([.0478,.8685,.5165],[.012,.0045,.0095],.004,2,0,[0,e,0]))),...F(st(E([.0105,.789,.68],[.0038,.0062,.0045],.003,2,2,[0,0,.4]))),st(E([0,.767,.655],[.021,.0015,.024],.002,2,2)),H([0,.8,.52],[0,.773,.642],[.024,.012],.02,3,0),E([0,.756,.598],[.009,.026,.027],.012,3,7),E([0,.722,.603],[.0075,.034,.019],.012,3,7),H([0,.7,.606],[0,.668,.612],[.0065,.0015],.008,3,7)],n=[0,.68,.332],a=[0,-.669,.743],c=[...F(a0(E([.027,.848,.572],[.011,.013,.085],0,0,0,[.55,0,0]),{material:1,soft:.002,ragged:.002,grain:120,bones:[2]})),a0(E([0,.786,.655],[.038,.032,.034]),{material:1,soft:.004,ragged:.003,grain:90,bones:[2,3]}),...F(a0(E([.03,.62,-.44],[.034,.05,.04]),{material:1,soft:.004,ragged:.003,grain:80,bones:[1,4]})),a0(S0(n,[.12,.012,.12],.004,0,0,0,[.733,0,0]),{material:5,raise:.009,soft:.0015,bones:[2]})],v=Tt({shapes:t,paints:c,step:.01,skeleton:vo.skeleton}),p=Xo(v,n,a,.012)||L0(n,Q0(a,.05)),h=[[H0,{at:L0(p,[0,-.005,.004]),scale:.0075},[2,5]],[Nt([[0,.012],[.008,.01],[.014,-.012],[.016,-.024],[0,-.024]],18,.6),{at:L0(p,[0,-.008,.006])},[2,6]]];return[1,-1].forEach(i=>{h.push(...Jo([.0468*i,.876,.514],.0125,[.86*i,.1,.5],2,{iris:3,pupil:8,bar:!0}),[H0,{at:[.076*i,.925,.474],scale:[.052,.0055,.023],turn:[.4,-.5*i,.75*i]},[2,1]],[H0,{at:[.078*i,.9265,.4755],scale:[.025,.0045,.01],turn:[.4,-.5*i,.75*i]},[2,0]],[$0(Sn([[.027,.893,.462],[.032,.94,.44],[.041,.975,.4],[.05,.99,.35],[.058,.982,.3],[.062,.962,.262]],i),[.017,.015,.012,.0085,.005,.002],12),{},[2,4]])}),Fo([v,Tt({shapes:o,paints:c,step:.0055,skeleton:vo.skeleton}),Zo(h)])}},ft=.38,Dt=[Math.sin(ft),-Math.cos(ft),0],Ot=[.185,1.415,-.01],ut=L0(Ot,Q0(Dt,.29)),Ft=L0(ut,Q0(Dt,.255)),kt={skeleton:[[1,0,[0,.95,0]],[2,1,[0,1.06,-.01],.06],[3,2,[0,1.5,-.005],.035],[4,2,Ot,.05],[5,4,ut,.03],[6,2,Ko(Ot),.05],[7,6,Ko(ut),.03],[8,1,[.092,.92,0],.05],[9,8,[.098,.49,.012],.035],[10,1,[-.092,.92,0],.05],[11,10,[-.098,.49,.012],.035],[12,9,[.1,.09,-.005],.02],[13,11,[-.1,.09,-.005],.02],[14,5,Ft,.015],[15,7,Ko(Ft),.015]],hips:.93,arm:{shoulder:Ot,elbow:ut,wrist:Ft,along:Dt,out:ft,grip:.075},mesh(){let t=[E([0,.955,-.005],[.158,.105,.112],.05,1,2),...F(E([.072,.9,-.05],[.082,.09,.075],.04,1,2)),E([0,.865,0],[.09,.05,.075],.04,1,2),E([0,1.1,0],[.148,.13,.108],.06,2,1),E([0,1.27,0],[.168,.15,.112],.06,2,1),...F(E([.068,1.285,.048],[.07,.065,.055],.04,2,1)),...F(E([.085,1.33,-.05],[.075,.1,.055],.04,2,1)),...F(H([.045,1.455,-.015],[.16,1.43,-.01],[.055,.048],.04,2,1)),...F(E(L0(Ot,[.012,-.015,0]),[.055,.08,.06],.03,4,1,[0,0,ft]),4,6),...F(H(Ot,ut,[.046,.039],.02,4,1),4,6),...F(E(L0(Re(Ot,ut,.5),[0,0,.012]),[.039,.07,.04],.03,4,1,[0,0,ft]),4,6),...F(H(ut,Ft,[.037,.026],.015,5,0),5,7),...F(E(L0(Re(ut,Ft,.3),[0,0,.006]),[.04,.07,.036],.025,5,0,[0,0,ft]),5,7),...F(H([.092,.93,0],[.098,.5,.012],[.088,.066],.025,8,2),8,10),...F(E([.098,.49,.024],[.06,.063,.058],.03,9,2),9,11),...F(H([.098,.49,.012],[.1,.15,0],[.062,.06],.02,9,2),9,11),...F(E([.1,.14,0],[.065,.028,.068],.015,9,2),9,11),...F(H([.1,.17,-.01],[.1,.08,-.004],[.05,.052],.015,12,3),12,13),...F(S0([.1,.053,.036],[.047,.041,.106],.016,.02,12,3),12,13),...F(E([.1,.044,.136],[.046,.032,.05],.018,12,3),12,13),...F(S0([.1,.01,.045],[.049,.01,.138],.006,.006,12,6),12,13),...F(S0([.1,.026,-.055],[.046,.02,.036],.008,.006,12,6),12,13)],e=[H([0,1.43,-.015],[0,1.57,.005],[.057,.05],.03,3,0),E([0,1.665,-.012],[.074,.088,.094],.03,3,0),E([0,1.622,.028],[.064,.08,.072],.035,3,0),E([0,1.58,.035],[.057,.04,.062],.03,3,0),E([0,1.556,.074],[.027,.022,.022],.02,3,0),...F(E([.046,1.636,.058],[.022,.016,.02],.02,3,0)),E([0,1.688,.073],[.05,.012,.017],.02,3,0),...F(st(E([.032,1.666,.084],[.018,.012,.014],.01,3))),...F(no(E([.032,1.676,.0745],[.0155,.0068,.0105],.004,3,0,[-.1,0,0]))),...F(no(E([.032,1.6555,.0745],[.0145,.0048,.0095],.004,3,0))),H([0,1.673,.088],[0,1.633,.111],[.0075,.0125],.012,3,0),E([0,1.629,.11],[.0115,.0105,.0115],.008,3,0),...F(E([.0125,1.623,.1],[.0085,.0068,.0085],.006,3,0)),...F(st(E([.0066,1.618,.1062],[.0032,.002,.0036],.002,3,11))),E([0,1.5975,.091],[.022,.0058,.01],.006,3,11),E([0,1.5865,.0885],[.0195,.0065,.0105],.006,3,11),...F(E([.075,1.646,-.008],[.011,.03,.019],.01,3,0,[0,-.3,0])),...F(st(E([.082,1.645,-.004],[.005,.017,.01],.004,3)))],o=[];[[1,14],[-1,15]].forEach(([i,f])=>{let g=[i*Math.cos(ft),Math.sin(ft),0],x=[i*Dt[0],Dt[1],0],T=[i*Ft[0],Ft[1],Ft[2]],P=(C,z,V)=>L0(T,L0(Q0(x,C),L0([0,0,z],Q0(g,V)))),S=(C,z)=>L0(Q0(x,Math.cos(z)*C),Q0(g,-Math.sin(z)*C));o.push(H(P(-.03,0,0),P(.012,0,0),[.026,.026],.01,f,0),S0(P(.05,0,0),[.014,.046,.041],.012,.01,f,0,[0,0,i*ft]),E(P(.035,.022,-.008),[.016,.026,.018],.01,f,0,[0,0,i*ft])),[[.03,.075],[.01,.082],[-.01,.077],[-.03,.063]].forEach(([C,z])=>{let V=P(.095,C,0),N=L0(V,Q0(S(1,.12),z*.55)),K=L0(N,Q0(S(1,.7),z*.45));o.push(H(V,N,[.0088,.0078],.003,f,0),H(N,K,[.0078,.0066],.003,f,0))}),o.push(H(P(.02,.026,-.004),P(.055,.048,-.012),[.012,.0098],.006,f,0),H(P(.055,.048,-.012),P(.085,.058,-.022),[.0098,.0082],.004,f,0))});let n={material:2,raise:.0065,soft:.0015,bones:[2]},a={material:7,raise:.004,soft:.003,ragged:.004,grain:90,bones:[3]},c=[a0(S0([0,1.035,0],[.25,.04,.25],.012),{...n,bones:[1,2]}),a0(S0([0,.94,0],[.25,.065,.25],.01),{material:2,soft:.002,bones:[2]}),a0(S0([0,1.21,.2],[.098,.155,.2],.025),n),a0(S0([0,1.265,.2],[.048,.042,.2],.008),{...n,raise:.0035,soft:.0012}),a0(S0([0,1.1,-.2],[.11,.07,.2],.03),n),...F(a0(S0([.092,1.41,.1],[.02,.065,.1],.004,0,0,0,[0,0,-.34]),n)),...F(a0(S0([.09,1.3,-.1],[.02,.17,.1],.004,0,0,0,[0,0,-.14]),n)),a0(E([0,1.452,-.006],[.072,.028,.07]),{material:1,raise:.006,soft:.002,bones:[2]}),...eo(a0(H(L0(ut,Q0(Dt,-.06)),L0(ut,Q0(Dt,-.012)),[.066,.066]),{material:1,raise:.008,soft:.002}),[4],[6]),a0(S0([0,1.72,-.03],[.095,.048,.08],.03),a),a0(S0([0,1.66,-.085],[.09,.07,.05],.035),a),...F(a0(S0([.07,1.645,.008],[.008,.024,.007],.006),{...a,raise:.0015,soft:.004,ragged:.003,grain:140})),...F(a0(E([.033,1.6925,.084],[.018,.0048,.012],0,0,0,[0,0,-.12]),{...a,raise:.0025,soft:.0015,ragged:.0015,grain:160})),a0(E([0,1.567,.048],[.07,.056,.072]),{...a,raise:.008,soft:.004,ragged:.005}),a0(E([0,1.6025,.096],[.031,.0085,.02]),{...a,raise:.0035,soft:.002,ragged:.002,grain:140}),a0(E([0,1.5865,.095],[.016,.0055,.012]),{material:11,soft:.0015,bones:[3]})],v=Tt({shapes:t,paints:c,step:.0095,skeleton:kt.skeleton}),p=[0,1.712,-.012],h=[[Nt([[.09,.002],[.17,-.002],[.212,-.014],[.216,-.02],[.206,-.02],[.168,-.01],[.09,-.008]],56,.5,!1),{at:p},[3,4]],[Nt([[.095,-.01],[.093,.04],[.086,.078],[.072,.1],[.05,.11],[.022,.106],[0,.101]],48,.6),{at:p},[3,4]],[Nt([[.0955,0],[.0958,.026],[.0945,.028]],48,.6,!1),{at:L0(p,[0,.002,0])},[3,5]]];return[1,-1].forEach(i=>{h.push(...Jo([.032*i,1.6655,.069],.0118,[0,0,1],3,{white:8,iris:9,pupil:6,irisSize:.5}));let f=Xo(v,[.078*i,1.352,0],[0,0,1],.008);f&&h.push([H0,{at:f,scale:[.009,.009,.004]},[2,10]])}),Fo([v,Tt({shapes:e,paints:c,step:.0045,skeleton:kt.skeleton}),Tt({shapes:o,step:.004,skeleton:kt.skeleton}),Zo(h)])}},Qo={joints:{leaves:[0,.03,0,0,1,0]},mesh(){let t=[[H0,{at:[0,.112,0],scale:[.084,.08,.084]},[0,0]],[$0([[0,.03,0],[0,0,0]],[.034,.03]),{},[0,3]]],e=to(.15,.1,-.75,-.3,.04),o=to(.17,.13,.55,-.45,.08);for(let n=0;n<6;n++){let a=n/6*2*Math.PI+.3;t.push([e.sheet,{at:[Math.sin(a)*.07,.035,Math.cos(a)*.07],turn:[0,a,0]},[0,1]])}for(let n=0;n<8;n++){let a=n/8*2*Math.PI,c=[Math.sin(a)*.088,.012,Math.cos(a)*.088],v=o.spine.slice(0,10);t.push([o.sheet,{at:c,turn:[.12,a,0]},[1,2]],[$0(v.map(([p,h,i])=>[p,h,i+.004]),v.map((p,h)=>.006*(1-h/11)),6),{at:c,turn:[.12,a,0]},[1,3]])}return it(t)}},f0={length:1.7,beam:.55,sheer:.17,rise:.12,keel:-.24,rocker:.25,thickness:.025,floor:-.143},d0={seat:.5,oarlocks:.8,near:1.25,cabbage:.12,cargo:1,lift:.1};function ao(t){return f0.beam*Math.max(0,1-Math.abs(t)**2.4)**.62}function Ht(t,e,o){let{length:n,sheer:a,rise:c,keel:v,rocker:p}=f0,h=Math.max(0,ao(t)-o),i=a+c*t*t,f=v*(1-p*t*t)+o;return[n*t,i-(i-f)*Math.sin(e)**1.5,h*Math.cos(e)]}function zn(t){return Math.max(0,ao(t/f0.length)-f0.thickness)}function Po(t,e){let o=d0.oarlocks/f0.length;return[e*d0.oarlocks,f0.sheer+f0.rise*o*o+d0.lift,t*ao(o)]}function Rn(t,e){let{sheer:o,rise:n,keel:a,rocker:c,thickness:v}=f0,p=o+n*t*t,h=(p-e)/(p-a*(1-c*t*t)-v);return h>=1?0:Math.max(0,ao(t)-v)*Math.cos(Math.asin(Math.max(0,h)**(1/1.5)))}function Un(){let t=So(),e=40,o=[];for(let n=0;n<=e;n++){let a=-1.4+2.8*n/e,c=Rn(a/f0.length,f0.floor)*.97,v=f0.floor,p=f0.floor-.012;o.push([t.vertex([a,v,c],[0,1,0]),t.vertex([a,v,-c],[0,1,0]),t.vertex([a,v,c],[0,0,1]),t.vertex([a,p,c],[0,0,1]),t.vertex([a,v,-c],[0,0,-1]),t.vertex([a,p,-c],[0,0,-1])])}for(let n=0;n<e;n++){let[a,c]=[o[n],o[n+1]];t.quad(a[0],c[0],c[1],a[1],[0,1,0]),t.quad(a[2],c[2],c[3],a[3],[0,0,1]),t.quad(a[4],c[4],c[5],a[5],[0,0,-1])}return t.geometry()}function So(){let t=[],e=[],o=[];return{vertex(n,a){return t.push(n[0],n[1],n[2]),e.push(a[0],a[1],a[2]),t.length/3-1},quad(n,a,c,v,p){let h=S=>[t[S*3],t[S*3+1],t[S*3+2]],[i,f,g]=[h(n),h(a),h(c)],x=[f[0]-i[0],f[1]-i[1],f[2]-i[2]],T=[g[0]-i[0],g[1]-i[1],g[2]-i[2]],P=[x[1]*T[2]-x[2]*T[1],x[2]*T[0]-x[0]*T[2],x[0]*T[1]-x[1]*T[0]];P[0]*p[0]+P[1]*p[1]+P[2]*p[2]>=0?o.push(n,a,c,n,c,v):o.push(n,c,a,n,v,c)},geometry(){return{positions:new Float32Array(t),normals:new Float32Array(e),indices:t.length/3>65535?new Uint32Array(o):new Uint16Array(o),extra:null}}}}function Ue(t,e){let a=So(),c=[],v=.001;for(let p=0;p<=56;p++){let h=-1+2*p/56,i=[];for(let f=0;f<=18;f++){let g=Math.PI*f/18,x=Ht(h,g,t),T=Ht(Math.min(1,h+v),g,t).map((N,K)=>N-Ht(Math.max(-1,h-v),g,t)[K]),P=Ht(h,g+v,t).map((N,K)=>N-Ht(h,g-v,t)[K]),S=[P[1]*T[2]-P[2]*T[1],P[2]*T[0]-P[0]*T[2],P[0]*T[1]-P[1]*T[0]],C=(f0.sheer+f0.keel)/2,z=[0,x[1]-C,x[2]],V=Math.hypot(...S)||1;S=S.map(N=>N/V),S[1]*z[1]+S[2]*z[2]<0===e&&(S=S.map(N=>-N)),i.push({index:a.vertex(x,S),n:S})}c.push(i)}for(let p=0;p<56;p++)for(let h=0;h<18;h++){let i=c[p][h],f=i.n;a.quad(i.index,c[p+1][h].index,c[p+1][h+1].index,c[p][h+1].index,f)}return a.geometry()}function In(){let e=So();return[0,Math.PI].forEach(o=>{let n=null;for(let a=0;a<=56;a++){let c=-1+2*a/56,v=e.vertex(Ht(c,o,0),[0,1,0]),p=e.vertex(Ht(c,o,f0.thickness),[0,1,0]);n&&e.quad(n[0],v,p,n[1],[0,1,0]),n=[v,p]}}),e.geometry()}var te={mesh(){let{length:t,sheer:e,rise:o,keel:n,rocker:a}=f0,c=i=>{let f=[];for(let g=0;g<=24;g++){let x=-.96+1.92*g/24;f.push([t*x,e+o*x*x+.012,i*(ao(x)+.008)])}return $0(f,f.map(()=>.016),8)},v=i=>{let f=zn(i)*.92;return[ye(.11,.016,f,.012,2),{at:[i,f0.floor+.285,0]},[0,1]]},p=[[Ue(0,!0),{},[0,0]],[Ue(f0.thickness,!1),{},[0,1]],[In(),{},[0,3]],[c(1),{},[0,3]],[c(-1),{},[0,3]],[Un(),{},[0,2]],v(d0.seat),v(-d0.seat)];[-1,1].forEach(i=>{p.push([$0([[i*t,n*(1-a),0],[i*(t+.025),e+o+.035,0]],[.024,.02],8),{},[0,3]])});let h=[];for(let i=0;i<=16;i++){let f=-.97+1.94*i/16;h.push([t*f,n*(1-a*f*f)-.01,0])}return p.push([$0(h,h.map(()=>.02),6),{},[0,3]]),[-1,1].forEach(i=>[-1,1].forEach(f=>{let[g,x,T]=Po(f,i);p.push([$0([[g,x-d0.lift,T],[g,x-.008,T]],[.012,.012],6),{},[0,4]],[Fe(.024,.006,16,6),{at:[g,x,T],turn:[0,0,Math.PI/2]},[0,4]])})),it(p)},lid(){let e=So(),o=null;for(let n=0;n<=56;n++){let a=-1+2*n/56,c=f0.sheer+f0.rise*a*a-.012,v=Math.max(0,ao(a)-f0.thickness),p=e.vertex([f0.length*a,c,v],[0,1,0]),h=e.vertex([f0.length*a,c,-v],[0,1,0]);o&&e.quad(o[0],p,h,o[1],[0,1,0]),o=[p,h]}return it([[e.geometry(),{},[0,0]]])}},Ie={mesh(){return it([[$0([[0,0,-.74],[0,0,-.6]],[.02,.02],10),{},[0,1]],[$0([[0,0,-.6],[0,0,.3],[0,0,1.22]],[.022,.024,.019],10),{},[0,0]],[$0([[0,0,-.06],[0,0,.09]],[.028,.028],10),{},[0,1]],[H0,{at:[0,0,1.43],scale:[.01,.078,.25]},[0,0]]])}},oe={joints:{tail:[0,0,-.07,0,1,0]},mesh(){let e=[[Nt([[0,-.085],[.012,-.075],[.026,-.045],[.032,-.005],[.028,.035],[.017,.065],[0,.085]],18,1.2),{scale:[.72,1,1],turn:[Math.PI/2,0,0]},[0,0]],[H0,{at:[0,-.011,.004],scale:[.02,.02,.064]},[0,1]],[H0,{at:[0,.017,-.098],scale:[.004,.028,.017],turn:[.65,0,0]},[1,2]],[H0,{at:[0,-.017,-.098],scale:[.004,.028,.017],turn:[-.65,0,0]},[1,2]],[H0,{at:[0,.031,-.004],scale:[.003,.016,.03],turn:[-.35,0,0]},[0,2]]];return[1,-1].forEach(o=>{e.push([H0,{at:[.021*o,-.012,.028],scale:[.013,.003,.016],turn:[0,0,.5*o]},[0,2]],[H0,{at:[.0175*o,.007,.052],scale:.0058},[0,3]])}),it(e)}};function We({stones:t=[],cattails:e=[],bushes:o=[],flowers:n=[]}){let a=Qt(1,14,9),c=Qt(1,16,10),v=Qt(1,6,4),p=[];return t.forEach(([h,i,f,g,x,T,P,S])=>{p.push([a,{at:[h,i,f],scale:[g,x,T],turn:[.25*Math.sin(P*3),P,.2*Math.cos(P*5)]},[0,S?1:0]])}),e.forEach(([h,i,f,g,x,T])=>{let P=Math.sin(T)*x,S=Math.cos(T)*x,C=z=>[h+P*z*z,i+g*z,f+S*z*z];p.push([$0([C(0),C(.45),C(.8),C(1.08)],[.004,.0035,.003,.001],6),{},[0,2]],[$0([C(.76),C(.95)],[.0095,.0095],8),{},[0,3]]);for(let z=0;z<2;z++){let V=T+(z?2.2:-1.9),N=to(g*(.75+.15*z),.011,.75,-.3,0,7,2).sheet;p.push([N,{at:[h,i,f],turn:[0,V,0]},[0,2]])}}),o.forEach(([h,i,f,g])=>{[[0,.55,0,.62],[.45,.4,.15,.48],[-.42,.42,.1,.5],[.1,.36,.45,.46],[-.15,.4,-.4,.5],[.25,.86,-.05,.42],[-.22,.8,.15,.4]].forEach(([x,T,P,S],C)=>{p.push([c,{at:[h+x*g,i+T*g,f+P*g],scale:S*g},[0,C%3===1?5:4]])})}),n.forEach(([h,i,f,g,x])=>{p.push([$0([[h,i,f],[h,i+g,f]],[.0022,.0018],4),{},[0,2]]);for(let T=0;T<5;T++){let P=T/5*2*Math.PI;p.push([v,{at:[h+Math.sin(P)*.009,i+g+.002,f+Math.cos(P)*.009],scale:[.0072,.002,.0044],turn:[0,P-Math.PI/2,0]},[0,x?7:6]])}p.push([v,{at:[h,i+g+.003,f],scale:[.0048,.003,.0048]},[0,x?3:7]])}),it(p)}function Le(t){let e=Qt(1,18,12),o=[];return t.forEach(([n,a,c,v,p,h],i)=>{let f=Math.sin(h)*p,g=Math.cos(h)*p,x=S=>[n+f*S*S,a+v*.6*S,c+g*S*S],T=x(1);o.push([$0([x(0),x(.35),x(.7),x(1)],[v*.045,v*.034,v*.026,v*.018],10),{},[0,0]],[$0([[n,a-.03,c],[n,a+v*.07,c]],[v*.075,v*.046],10),{},[0,0]]);for(let S=0;S<4;S++){let C=h+S*1.7+i*.9,z=x(.5+.13*S),V=v*(.2+.04*(S%2)),N=[z[0]+Math.sin(C)*V,z[1]+v*.16,z[2]+Math.cos(C)*V],K=[(z[0]+N[0])/2,(z[1]+N[1])/2+v*.02,(z[2]+N[2])/2];o.push([$0([z,K,N],[v*.016,v*.012,v*.007],6),{},[0,0]])}[[0,.16,0,.3],[.22,.1,.06,.24],[-.2,.12,.1,.25],[.05,.12,.22,.24],[-.06,.1,-.22,.25],[.16,.28,-.1,.2],[-.14,.3,-.04,.2],[.02,.36,.08,.18],[.3,-.04,-.14,.17],[-.3,-.02,.18,.17],[.12,-.05,.3,.16]].forEach(([S,C,z,V],N)=>{let K=h+i,T0=S*Math.cos(K)+z*Math.sin(K),h0=-S*Math.sin(K)+z*Math.cos(K);o.push([e,{at:[T[0]+T0*v,T[1]+C*v,T[2]+h0*v],scale:[V*v,V*v*.82,V*v]},[0,N%3===1?2:1]])})}),it(o)}function Ce(){let o=[0,.012,0],n=[0,1,0],a=[];for(let f=0;f<=30;f++){let g=.275+f/30*(2*Math.PI-.55),x=Math.sin(g),T=Math.cos(g);o.push(x*.86,.008,T*.86,x,.05,T),n.push(0,1,0,-x*.35,.94,-T*.35)}for(let f=0;f<30;f++){let g=1+f*2,x=g+2;a.push(0,g,x,g,g+1,x,x,g+1,x+1)}let c={positions:new Float32Array(o),normals:new Float32Array(n),indices:new Uint16Array(a)},v=to(.42,.13,-.45,-.25,0,4,3).sheet,p=to(.34,.11,-.5,-.25,0,4,3).sheet,h=[.12,.03,-.16],i=[[c,{},[0,0]],[H0,{at:[h[0],.09,h[2]],scale:[.08,.06,.08]},[2,0]]];for(let f=0;f<8;f++)i.push([v,{at:h,turn:[1.05,f/8*2*Math.PI,0]},[1,0]]);for(let f=0;f<6;f++)i.push([p,{at:h,turn:[.5,f/6*2*Math.PI+.4,0]},[1,0]]);return it(i)}var Wn=2*Math.PI,ht=(t,e,o)=>Math.min(o,Math.max(e,t)),$e=t=>t*t*(3-2*t),go=(t,e,o)=>{let n=t-e;return n-=Math.round(n),Math.exp(-(n/o)*(n/o))},Ro=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],Be=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],Pt=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],zo=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],jt=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],so=t=>Pt(t,1/(Math.hypot(t[0],t[1],t[2])||1));function _e([t,e,o],n){let a=Math.cos(n),c=Math.sin(n),v=1-a;return[a+t*t*v,t*e*v-o*c,t*o*v+e*c,e*t*v+o*c,a+e*e*v,e*o*v-t*c,o*t*v-e*c,o*e*v+t*c,a+o*o*v]}function Ln(t,e){let o=new Array(9);for(let n=0;n<3;n++)for(let a=0;a<3;a++)o[n*3+a]=t[n*3]*e[a]+t[n*3+1]*e[3+a]+t[n*3+2]*e[6+a];return o}function Cn(t,e,o,n){let a=Ro(t,e),c=Ro(o,n),v=new Array(9);for(let p=0;p<3;p++)for(let h=0;h<3;h++)v[p*3+h]=o[p]*t[h]+n[p]*e[h]+c[p]*a[h];return v}var Bn=(t,e)=>{let o=[e[0]-t[3],e[1]-t[7],e[2]-t[11]];return[t[0]*o[0]+t[4]*o[1]+t[8]*o[2],t[1]*o[0]+t[5]*o[1]+t[9]*o[2],t[2]*o[0]+t[6]*o[1]+t[10]*o[2]]},_n=(t,e)=>[t[0]*e[0]+t[4]*e[1]+t[8]*e[2],t[1]*e[0]+t[5]*e[1]+t[9]*e[2],t[2]*e[0]+t[6]*e[1]+t[10]*e[2]];function ee(t,{parent:e,upper:o,lower:n},a,c,v,p,h=0){let i=w0=>[w0[0]*c,w0[1],w0[2]],f=i(a.shoulder),g=i(a.elbow),x=zo(i(a.wrist),Pt(i(a.along),a.grip)),T=Math.hypot(...jt(g,f)),P=Math.hypot(...jt(x,g)),S=so(jt(g,f)),C=so(Ro(S,[0,0,1])),z=t.bone(e),V=Bn(z,v),N=_n(z,p),K=jt(V,f),T0=ht(Math.hypot(...K),Math.abs(T-P)+.001,T+P-1e-4),h0=so(K),M0=jt(N,Pt(h0,Be(N,h0)));Math.hypot(...M0)<1e-6&&(M0=jt([0,-1,0],Pt(h0,-h0[1]))),M0=so(M0);let i0=Math.acos(ht((T*T+T0*T0-P*P)/(2*T*T0),-1,1)),D0=zo(Pt(h0,Math.cos(i0)),Pt(M0,Math.sin(i0))),Q=so(jt(zo(f,Pt(h0,T0)),zo(f,Pt(D0,T)))),g0=so(Ro(M0,h0)),k=Math.acos(ht(Be(D0,Q),-1,1));t.orient(o,Cn(S,C,D0,g0)),t.orient(n,Ln(_e(C,k),_e(S,h)))}function Ne(t,e,o,n,a=0){let c=ht(Math.hypot(t,e),.05,o+n-1e-4),v=Math.atan2(-e,-t),p=Math.acos(ht((o*o+c*c-n*n)/(2*o*c),-1,1)),h=v-p,i=Math.PI-Math.acos(ht((o*o+n*n-c*c)/(2*o*n),-1,1));return[h,i,-(h+i)+a]}function Oe(t,e,o,n){return[-o*Math.cos(t)-n*Math.cos(t+e),-o*Math.sin(t)-n*Math.sin(t+e)]}function De(t,e,o=0){let n=[t,t+Math.PI].map(a=>{let c=(a/Wn%1+1)%1,v=go(c,.72,.13),p=-(.38*Math.cos(a)+.02+.55*o*v)*e,h=(.1+.25*go(c,.12,.06)+(1.05+.9*o)*v)*e,i=(-.28*go(c,0,.045)+.45*go(c,.62,.06)-.12*go(c,.82,.08))*e;return{hip:p,knee:h,foot:i,swing:.3*Math.cos(a)*e}});return{legs:n,arms:n.map(a=>a.swing),elbows:n.map(a=>.25+.3*Math.max(0,-a.swing)),twist:.08*Math.sin(t)*e}}function ne(t,e=.62){let o=(t%1+1)%1;if(o<e)return[1-2*o/e,0];let n=(o-e)/(1-e);return[-1+2*$e(n),Math.sin(Math.PI*n)]}function Uo(t){let e=t<.22?Math.sin(Math.PI/2*(t/.22)):t<.3?1-(t-.22)/.08:t>.86?Math.sin(Math.PI*((t-.86)/.14))*.6:0,o=ht((t-.22)/.64,0,1);return{crouch:e,flight:$e(o),height:Math.sin(Math.PI*o),tuck:Math.sin(Math.PI*ht((t-.25)/.45,0,1)),push:Math.sin(Math.PI*ht((t-.18)/.3,0,1)),land:Math.sin(Math.PI*ht((t-.6)/.35,0,1))}}var j=1/2.24,A0=-.1,tt=1.45,sn=.42,$n=0,He=.24,xt=-5.4,yo=5.4,C0=-5.2,ot=4.4,p0=240,q0=230,Nn=1.3,On=3.4,et=tt+.22,St=128,zt=384,je=256,Ge=768,Dn=1/60,_o=8,uo=.3,O0=.78,Co=f0.length*j,xo=tt-Co-.02,Hn=f0.floor*j,I0={f:[2.05,.05],w:[1.86,-.42],g:[2.02,1.18],c:[2.12,.42]},io=tt+.1,ro={f:j,w:j,g:j,c:.42/.34*j},ce={f:1.87*j,w:.98*j,g:1.02*j,c:.25*j},jn={f:"farmer",w:"wolf",g:"goat",c:"cabbage"},K0={f:.62,boat:.46,w:.62,g:.52},Mo={f:.56,w:.54,g:.45},qe=.65,wo=.5,Gn=.65,qn=.5,Io=.95,Ve=.62,Vn=.48,Xn=2.8,Xe=5,Yn={hop:.17,row:.26},Gt=1,co=1.4,Kn=.92,Ye=.09,Ke=.43,Ze=.4,Zn=.4,Jn=.45,Je=.36*j,Qe=f0.floor+.315,lo=2*Math.PI,ae=11e3,se=900,re=30,Qn=.8,tn=[[-.95,-1.15,.13,.4,0],[-.62,-.92,.1,2.1,1],[-1.05,-.62,.085,4,0],[.82,-1.62,.12,1.2,0],[1.02,-1.3,.09,5.1,1],[.6,-1.95,.08,3.3,0],[-.4,-2.2,.1,.9,1],[-.85,-2.5,.08,2.6,0]];function le(t){let e=t;return()=>(e=e*16807%2147483647,(e-1)/2147483646)}var ie=(t,e,o)=>{let n=Math.min(1,Math.max(0,(o-t)/(e-t)));return n*n*(3-2*n)};function Wo(t,e){let o=Math.imul(t,374761393)+Math.imul(e,668265263);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296}function Lo(t,e){let o=Math.floor(t),n=Math.floor(e),a=t-o,c=e-n,v=a*a*(3-2*a),p=c*c*(3-2*c),h=Wo(o,n),i=Wo(o+1,n),f=Wo(o,n+1),g=Wo(o+1,n+1);return h+(i-h)*v+(f-h)*p+(h-i-f+g)*v*p}var $o=t=>.09*Math.sin(.62*t-.48)+.035*Math.sin(1.7*t+1.1);function gt(t,e){let o=Math.abs(t-$o(e)),n=Math.max(0,1-(o/tt)**2),a=ie(tt,tt+He,o),c=.026*(Lo(t*3.1,e*3.1)-.5)+.012*(Lo(t*9.3+4,e*9.3)-.5),v=.04*(Lo(t*.9+7,e*.9)-.5)+.014*(Lo(t*3.7,e*3.7+3)-.5),p=.07*ie(tt+He,tt+2.6,o);return A0-sn*n**1.15+c*n+($n-A0)*a+(v+p)*a}var Rt=new Float32Array((p0+1)*(q0+1));for(let t=0;t<=q0;t++)for(let e=0;e<=p0;e++)Rt[t*(p0+1)+e]=gt(xt+(yo-xt)*e/p0,C0+(ot-C0)*t/q0);function vt(t,e){let o=Math.min(p0-1e-4,Math.max(0,(t-xt)/(yo-xt)*p0)),n=Math.min(q0-1e-4,Math.max(0,(e-C0)/(ot-C0)*q0)),a=Math.floor(o),c=Math.floor(n),v=o-a,p=n-c,h=c*(p0+1)+a;return(Rt[h]*(1-v)+Rt[h+1]*v)*(1-p)+(Rt[h+p0+1]*(1-v)+Rt[h+p0+2]*v)*p}function ta(){let t=new Float32Array((p0+1)*(q0+1)*3),e=new Float32Array((p0+1)*(q0+1)*3),o=new Uint16Array(p0*q0*6),n=(yo-xt)/p0,a=(ot-C0)/q0,c=(p,h)=>Rt[Math.min(q0,Math.max(0,h))*(p0+1)+Math.min(p0,Math.max(0,p))];for(let p=0;p<=q0;p++)for(let h=0;h<=p0;h++){let i=p*(p0+1)+h,f=-(c(h+1,p)-c(h-1,p))/(2*n),g=-(c(h,p+1)-c(h,p-1))/(2*a),x=Math.hypot(f,1,g);t[i*3]=xt+n*h,t[i*3+1]=Rt[i],t[i*3+2]=C0+a*p,e[i*3]=f/x,e[i*3+1]=1/x,e[i*3+2]=g/x}let v=0;for(let p=0;p<q0;p++)for(let h=0;h<p0;h++){let i=p*(p0+1)+h;o.set([i,i+p0+1,i+1,i+1,i+p0+1,i+p0+2],v),v+=6}return{positions:t,normals:e,indices:o,extra:null}}function on(t,e){let o=[],n=[],a=[];for(let c=0;c<=e;c++)for(let v=0;v<=t;v++)o.push(2*v/t-1,0,2*c/e-1),n.push(0,1,0);for(let c=0;c<e;c++)for(let v=0;v<t;v++){let p=c*(t+1)+v;a.push(p,p+t+1,p+1,p+1,p+t+1,p+t+2)}return{positions:new Float32Array(o),normals:new Float32Array(n),indices:o.length/3>65535?new Uint32Array(a):new Uint16Array(a),extra:null}}function en(t,e,o,n,a,c){let v=a-o,p=c-n,h=Math.max(0,Math.min(1,((t-o)*v+(e-n)*p)/(v*v+p*p)));return Math.hypot(t-o-h*v,e-n-h*p)}function Bo(t,e,o){let n=Math.sign(t)||1,a=n*io;return N0.every(c=>Math.hypot(t-n*I0[c][0],e-I0[c][1])>o&&en(t,e,n*I0[c][0],I0[c][1],a,O0)>o*.8)&&en(t,e,n*I0.f[0],I0.f[1],n*I0.c[0],I0.c[1])>o*.8&&!(Math.abs(e-O0)<.6&&Math.abs(t)<io+.25)}var nn=(function(){let e=le(7),o=[],n=[],a=[],c=[],v=(h,i,f)=>$o(i)+h*(tt+f);for(let h of[-1,1]){for(let i=0,f=0;i<9&&f<600;f++){let g=-2.6+e()*4.6,x=v(h,g,-.06+e()*.14);if(Bo(x,g,.24)){let T=.025+e()*.045;o.push([x,vt(x,g)+T*.25,g,T*1.3,T*.8,T,e()*6.3,1]);for(let P=0;P<2;P++){let S=.012+e()*.02,C=x+h*(e()-.4)*.12,z=g+(e()-.5)*.2;o.push([C,vt(C,z)+S*.3,z,S*1.3,S*.75,S,e()*6.3,1])}i+=1}}for(let i=0,f=0;i<6&&f<600;f++){let g=h*(tt+.45+e()*1.6),x=-2.2+e()*3.9;if(Bo(g,x,.32)){let T=.025+e()*.03;o.push([g,vt(g,x)-T*.25,x,T*1.3,T*.6,T,e()*6.3,0]),i+=1}}[-2.1,-1.35,-.45,1.75,2.2].forEach(i=>{for(let f=0;f<4;f++){let g=i+(e()-.5)*.22,x=v(h,g,-.02+e()*.09);n.push([x,vt(x,g),g,.2+e()*.12,.02+e()*.035,(h<0?1:-1)*Math.PI/2+(e()-.5)*.9])}}),a.push([h*2.85,vt(h*2.85,-1.05),-1.05,.2],[h*1.9,vt(h*1.9,-1.55),-1.55,.15],[h*3.1,vt(h*3.1,1.4),1.4,.18]);for(let i=0,f=0;i<26&&f<900;f++){let g=h*(tt+.35+e()*1.9),x=-2.2+e()*4.1,T=a.some(([P,,S,C])=>Math.hypot(g-P,x-S)<C*1.7);Bo(g,x,.2)&&!T&&(c.push([g,vt(g,x),x,.05+e()*.03,e()<.4?1:0]),i+=1)}}let p=[[-2.95,-1.75,2.1,.08,.5],[-1.85,-2.55,1.75,.06,2.1],[-3.75,-.35,1.95,.1,4.4],[2.8,-1.95,2.3,.07,3.2],[3.55,-.55,1.85,.09,1.3],[1.95,-2.85,1.6,.05,5.2]].map(([h,i,f,g,x])=>[h,vt(h,i),i,f,g,x]);return{stones:o,cattails:n,bushes:a,flowers:c,grove:p}})();function za(t){let e=t<520;return{target:[0,.08,.3],points:[[-2.24,A0,-.7],[2.24,A0,-.7],[-2.24,A0,1.42],[2.24,A0,1.42],[-I0.f[0],ce.f+.3,I0.f[1]],[I0.f[0],ce.f+.3,I0.f[1]]],margin:e?.86:.95,azimuth:0,elevation:e?.72:.56,minElevation:.2,sway:e?.05:.1,period:34}}var Y=t=>t.toFixed(5),fe=`vec2(${Y(2*et/St)}, ${Y((ot-C0)/zt)})`,ue=8,rn=`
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
`,cn=`
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);

  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
`,Vt=`
uniform sampler2D uGround;

float ground(vec2 p) {
  vec2 uv = (p - vec2(${Y(xt)}, ${Y(C0)})) / vec2(${Y(yo-xt)}, ${Y(ot-C0)});

  uv = (uv * vec2(${p0}.0, ${q0}.0) + 0.5) / vec2(${p0+1}.0, ${q0+1}.0);

  return texture(uGround, uv).r;
}

vec2 waterUv(vec2 p) {
  return vec2((p.x + ${Y(et)}) / ${Y(2*et)}, (p.y - ${Y(C0)}) / ${Y(ot-C0)});
}

float edgeFade(vec2 p) {
  float d = min(min(p.x - ${Y(xt)}, ${Y(yo)} - p.x), ${Y(ot)} - p.y);

  return smoothstep(0.0, ${Y(Nn)}, d) * smoothstep(0.0, ${Y(On)}, p.y - ${Y(C0)});
}
`,oa=`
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
`,ea=`
in vec3 vWorld;
in vec3 vNormal;
uniform vec3 uGrass;
uniform vec3 uSoil;
uniform vec3 uMud;
uniform vec3 uSand;
uniform vec3 uStone;
uniform vec4 uWorn[12];
${cn}
${Vt}
void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);
  vec2 p = vWorld.xz;
  float above = vWorld.y - ${Y(A0)};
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
`,na=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aBlade;
layout(location = 4) in vec4 aVary;
uniform float uTime;
uniform float uWind;
uniform float uLean;
${Vt}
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
`,aa=`
in vec3 vWorld;
in vec3 vNormal;
in float vHeight;
flat in float vShade;
uniform vec3 uBase;
uniform vec3 uTip;
uniform vec3 uDry;
${Vt}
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
`,sa=`${Ao}
uniform sampler2D uState;
uniform vec2 uTexel;
uniform float uFlow;
uniform vec4 uSource[${_o}];
${Vt}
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

  for (int i = 0; i < ${_o}; i++) {
    vec4 s = uSource[i];

    if (s.w != 0.0) {
      vec2 delta = (vUv - s.xy) / uTexel;
      float spot = exp(-dot(delta, delta) / (s.z * s.z));

      next += s.w * spot;
      foam += abs(s.w) * 55.0 * spot;
    }
  }

  vec2 world = vec2(mix(${Y(-et)}, ${Y(et)}, vUv.x), mix(${Y(C0)}, ${Y(ot)}, vUv.y));
  float wet = 1.0 - step(${Y(A0-.003)}, ground(world));

  outColor = vec4(next * wet, now.r * wet, min(foam, 1.0) * wet, 1.0);
}
`,ra=`
layout(location = 0) in vec3 aPosition;
uniform sampler2D uWaves;
uniform vec2 uTexel;
uniform float uTime;
${Vt}
${rn}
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
  vec3 p = vec3(mix(${Y(-et)}, ${Y(et)}, uv.x), ${Y(A0)}, mix(${Y(C0)}, ${Y(ot)}, uv.y));
  float h = texture(uWaves, uv).r * ${Y(uo)};
  vec2 slope = vec2(texture(uWaves, uv + vec2(uTexel.x, 0.0)).r - texture(uWaves, uv - vec2(uTexel.x, 0.0)).r,
    texture(uWaves, uv + vec2(0.0, uTexel.y)).r - texture(uWaves, uv - vec2(0.0, uTexel.y)).r) * ${Y(uo)} / (2.0 * ${fe});

  slope += fineWaves(p.xz, uTime, 1.0);

  vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y));
  vec3 light = -uLightDir.xyz;

  vBefore = bed(p, refract(light, vec3(0.0, 1.0, 0.0), 0.75));
  vAfter = bed(p + vec3(0.0, h, 0.0), refract(light, n, 0.75));
  gl_Position = vec4(waterUv(vAfter.xz) * 2.0 - 1.0, 0.0, 1.0);
}
`,ca=`
in vec3 vBefore;
in vec3 vAfter;
out vec4 outColor;

void main() {
  float before = length(dFdx(vBefore)) * length(dFdy(vBefore));
  float after = length(dFdx(vAfter)) * length(dFdy(vAfter));

  outColor = vec4(clamp(before / max(after, 1e-12), 0.0, ${ue.toFixed(1)}) / ${ue.toFixed(1)}, 0.0, 0.0, 1.0);
}
`,la=`
layout(location = 0) in vec3 aPosition;
uniform sampler2D uWaves;
uniform float uHasWaves;
out vec3 vWorld;
out vec2 vUv;

void main() {
  vec2 uv = aPosition.xz * 0.5 + 0.5;
  vec3 world = vec3(mix(${Y(-et)}, ${Y(et)}, uv.x), ${Y(A0)}, mix(${Y(C0)}, ${Y(ot)}, uv.y));

  world.y += texture(uWaves, uv).r * ${Y(uo)} * uHasWaves;
  vWorld = world;
  vUv = uv;
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,ia=`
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
${cn}
${Vt}
${rn}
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
    vec2 slope = vec2(r - l, u - d) * ${Y(uo)} / (2.0 * ${fe});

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
  float depth = max(${Y(A0)} - bedPoint.y, 0.0);
  float caustic = uWater.z > 0.5 ? texture(uCaustics, waterUv(bedPoint.xz)).r * ${ue.toFixed(1)} : 1.0;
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
`,ua=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aTag;
layout(location = 3) in vec4 aPad;
layout(location = 4) in float aFlower;
uniform sampler2D uWaves;
uniform float uHasWaves;
uniform vec2 uTexel;
uniform float uTime;
${Vt}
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
    * ${Y(uo)} / (2.0 * ${fe}) * uHasWaves;
  vec3 n = vec3(c * aNormal.x + s * aNormal.z, aNormal.y, -s * aNormal.x + c * aNormal.z);

  p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  p.y += dot(slope, p.xz);
  n = normalize(n - vec3(slope.x, 0.0, slope.y) * n.y);

  vec3 world = vec3(aPad.x, ${Y(A0)} + h * ${Y(uo)} + 0.006, aPad.y) + p;

  vWorld = world;
  vNormal = n;
  vLocal = aPosition.xz;
  vPart = int(aTag.x + 0.5);
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,fa=`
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
`,ha=`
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
`,ma=`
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
`;function an(){let t=[-1,0,0,1,0,0,-.8,.34,0,.8,.34,0,-.52,.68,0,.52,.68,0,0,1,0],e=t.map((n,a)=>a%3===2?1:0),o=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6];return{positions:new Float32Array(t),normals:new Float32Array(e),indices:new Uint16Array(o),extra:null}}var bo=t=>t*t*(3-2*t),qt=t=>Math.min(1,Math.max(0,t));function da(t,e){let{gl:o}=t,n={w:J0(t,po.mesh(),{shells:7}),g:J0(t,vo.mesh(),{shells:3}),c:J0(t,Qo.mesh(),{twoSided:!0})},a=J0(t,kt.mesh()),c=J0(t,te.mesh()),v=J0(t,te.lid(),{mask:!0}),p=Ie.mesh(),h=[J0(t,p),J0(t,p)],i=J0(t,oe.mesh()),f=J0(t,We(nn),{twoSided:!0}),g=J0(t,Le(nn.grove),{shells:5}),x=[...Object.values(n),a,c,v,...h,i,f,g],T=t.text.batch(56),P={world:!1,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:.2},S=Object.fromEntries([...N0,"ink"].map(r=>[r,new Float32Array(3)])),C=new Float32Array(4),z=new Float32Array(_o*4),V=new Float32Array(48),N=new Float32Array(ae*8),K=new Float32Array(se*8),T0=new Float32Array(tn.flat()),h0=new Float32Array(re*4),M0=le(23),i0=Object.fromEntries(N0.map(r=>[r,{x:0,y:0,z:0,yaw:0,phase:0,walk:0,sit:0,bend:0,high:0,jump:-1,holding:!1,carried:!1,stoop:null,lift:0}])),D0={f:!1,w:!1,g:!1,c:!1,boat:!1},Q={start:-10,x:0,z:0,heading:0,splashed:!0},g0={x:1e9,z:1e9},k={},w0=e&&e.palette||{},b0=e&&e.state||0,L=null,n0=null,s0=null,W0=null,x0=U0(b0,"f")?xo:-xo,Mt=A0,V0=0,X0=0,Y0=0,Xt=-10,O=0,mt=0,Ut=3,rt=0,v0=null,u0=null,B0=null,m0=!0;t.floor.height=A0-sn-.6,t.floor.footprint=[0,0,.01,.01],t.floor.contact=0,t.floor.reach=.01,t.floor.pool=.01,t.floor.shadowReach=.01,t.bounds.center=[0,.2,-.3],t.bounds.radius=3.7,t.reflection={height:A0},(function(){let s=le(11),u=(m,w,b,A)=>Math.hypot(Math.abs(m)-I0[b][0],w-I0[b][1])<A,l=0;for(;l<ae;){let m=(s()-.5)*7.4,w=-2.9+s()*5.2,b=gt(m,w);if(b<A0+.012||N0.some(e0=>u(m,w,e0,.13))||Math.hypot(Math.abs(m)-io,w-O0)<.16)continue;let A=b<A0+.07;if(A&&s()<.6||!Bo(m,w,.12)&&s()<.55)continue;let R=l*8;N[R]=m,N[R+1]=w,N[R+2]=(A?.025:.034)+s()*.045,N[R+3]=s()*Math.PI,N[R+4]=s(),N[R+5]=s(),N[R+6]=s()*2*Math.PI,N[R+7]=.0035+s()*.0035,l+=1}for(l=0;l<se;){let m=s()<.5?-1:1,w=-2.8+s()*5.4,b=$o(w)+m*(tt-.05+s()**1.5*.17);if(Math.abs(w-O0)<.62)continue;let A=l*8;K[A]=b,K[A+1]=w,K[A+2]=.1+s()*.15,K[A+3]=s()*Math.PI,K[A+4]=s(),K[A+5]=s(),K[A+6]=(m<0?1:-1)*Math.PI/2+(s()-.5)*1.3,K[A+7]=.0028+s()*.0025,l+=1}for(let m=0;m<re;m++)h0[m*4]=(s()-.5)*5.6,h0[m*4+1]=-2+s()*3.6,h0[m*4+2]=.12+s()*.45,h0[m*4+3]=s()})(),[...N0.flatMap(r=>[-1,1].map(s=>[s*I0[r][0],I0[r][1],.17,.25])),[-io-.05,O0,.26,.6],[io+.05,O0,.26,.6]].forEach((r,s)=>V.set(r,s*4));let M=(r,s)=>w0[r]||s,d=r=>be(r,[]),y=(r,s,u)=>r.map((l,m)=>l+(s[m]-l)*u);function _(){let{colors:r,dark:s}=t,u=d(M("c",s?"#4ade80":"#15803d")),l=s?[.03,.07,.035]:d("#5f9f3c");k.grass=y(l,u,.15),k.soil=d(s?"#3a2b20":"#7a5c3e"),k.mud=d(s?"#251c15":"#4d3b2b"),k.sand=d(s?"#5f513d":"#c2a87c"),k.stone=d(s?"#55524e":"#8e8a84"),k.weed=d(s?"#16261a":"#3e5a2e"),k.base=k.grass.map(W=>W*(s?.5:.42)),k.tip=k.grass.map((W,q)=>W*1.15+(s?.01:.05)*(q===2?0:1)),k.dry=d(s?"#5c5a2c":"#c9b46a"),k.reedBase=y(k.grass,d("#557a2a"),.5).map(W=>W*.5),k.reedTip=y(k.grass,d("#c9b46a"),s?.2:.35),k.scatter=d(s?"#0d2b2c":"#2f6058"),k.absorb=[1.55,.62,.72],k.foam=s?[.5,.56,.62]:[.95,.97,1],k.pad=y(k.grass,d("#3f7f2f"),.4).map(W=>W*.85),k.petal=d(s?"#f1dbe6":"#fff0f5").map(W=>W*(s?.8:1)),k.heart=d("#f3c63c"),k.red=d(r.red),k.warm=d(r.yellow),k.ink=d(s?r.text:r.ink),k.item=Object.fromEntries(N0.map(W=>[W,d(M(W,"#888888"))]));let m=y(d("#7a766f"),d(M("w","#64748b")),.12).map(W=>W*(s?.9:1)),w=y(m,d("#ece3d2"),.62),b=y(m,d("#b08a5c"),.45),A=y(m,d("#2f2b27"),.6),R=(W,q)=>({color:W,roughness:.85,sheen:.35,detail:[1,60,.001,0],fur:[q,125,.25]}),e0=W=>({color:W,roughness:.8,sheen:.3,detail:[1,110,6e-4,0],fur:[.008,170,.05]});n.w.material(0,R(m,.034)),n.w.material(1,R(w,.036)),n.w.material(2,{color:d("#141416"),roughness:.28}),n.w.material(3,{color:d("#d9961a"),roughness:.08,glow:s?.25:.04}),n.w.material(4,R(A,.036)),n.w.material(5,{...e0(d("#cdb9a5")),fur:[.006,170,0]}),n.w.material(6,{color:d("#2a2725"),roughness:.4}),n.w.material(8,e0(m)),n.w.material(9,e0(w)),n.w.material(10,e0(b)),n.w.material(11,e0(A));let y0=d("#8c5d3c").map(W=>W*(s?.85:1)),G=d(s?"#d8d2c6":"#f1ebe0");n.g.material(0,{color:y0,roughness:.7,sheen:.35,detail:[1,110,6e-4,0],fur:[.0065,170,.15]}),n.g.material(1,{color:G,roughness:.75,sheen:.3,detail:[1,110,6e-4,0],fur:[.0065,170,.15]}),n.g.material(2,{color:d("#26201b"),roughness:.35}),n.g.material(3,{color:d("#c99a32"),roughness:.08,glow:s?.2:.03}),n.g.material(4,{color:d("#9b8b70"),roughness:.45,detail:[7,45,.0012,.93]}),n.g.material(5,{color:k.item.g,roughness:.55,sheen:.15,detail:[6,40,8e-4,0]}),n.g.material(6,{color:d("#d9a944"),roughness:.25,metalness:1}),n.g.material(7,{color:d("#3e2c20"),roughness:.85,sheen:.3,detail:[10,120,8e-4,0],fur:[.012,140,.6]}),n.g.material(8,{color:d("#0c0c0e"),roughness:.1}),n.c.material(0,{color:y(d("#c9df98"),k.item.c,.1),roughness:.7,translucency:.15}),n.c.material(1,{color:y(d("#78a95c"),k.item.c,.1),roughness:.8,translucency:.3}),n.c.material(2,{color:y(d("#3d7434"),k.item.c,.1),roughness:.8,translucency:.3}),n.c.material(3,{color:d("#d6e6b4"),roughness:.7}),a.material(0,{color:d(s?"#c99272":"#d9a07d"),roughness:.5,sheen:.12,detail:[9,60,3e-4,0]}),a.material(1,{color:k.item.f,roughness:.8,sheen:.25,detail:[3,16,5e-4,.6]}),a.material(2,{color:d(s?"#3c5482":"#34507e"),roughness:.85,sheen:.2,detail:[4,110,4e-4,0]}),a.material(3,{color:d("#5a3d27"),roughness:.45,detail:[6,30,.001,0]}),a.material(4,{color:d("#dcbc72"),roughness:.8,sheen:.25,detail:[5,70,8e-4,0]}),a.material(5,{color:d("#7e2a1c"),roughness:.6}),a.material(6,{color:d("#1e1814"),roughness:.5}),a.material(7,{color:d("#5a3e2a"),roughness:.85,sheen:.3,detail:[10,150,9e-4,0]}),a.material(8,{color:d("#ebe6dc"),roughness:.12}),a.material(9,{color:d("#4e6b7b"),roughness:.1}),a.material(10,{color:d("#b9b1a3"),roughness:.3,metalness:1}),a.material(11,{color:d(s?"#a86452":"#b56f5e"),roughness:.45,sheen:.1}),c.material(0,{color:d(M("boat",s?"#d98a12":"#9a4a12")),roughness:.42,detail:[2,14,5e-4,0]}),c.material(1,{color:d(s?"#8a613d":"#b58552"),roughness:.75,detail:[2,14,5e-4,0]}),c.material(2,{color:d(s?"#7a5636":"#a87a4b"),roughness:.8,detail:[2,9,6e-4,1]}),c.material(3,{color:d("#4a3222"),roughness:.55,detail:[2,30,4e-4,2]}),c.material(4,{color:d("#3a3a3c"),roughness:.35,metalness:1}),h.forEach(W=>{W.material(0,{color:d(s?"#a98458":"#cfa877"),roughness:.6,detail:[2,10,4e-4,2]}),W.material(1,{color:d("#3b2a1d"),roughness:.5,detail:[6,40,8e-4,0]})}),i.material(0,{color:d("#4b6a5c"),roughness:.3,metalness:.3}),i.material(1,{color:d("#e3e8e6"),roughness:.22,metalness:.6}),i.material(2,{color:d("#d27a40"),roughness:.5,translucency:.5}),i.material(3,{color:d("#101012"),roughness:.1});let $=y(k.grass,d("#557a2a"),.5);f.material(0,{color:d(s?"#77777a":"#a4a29d"),roughness:.85,detail:[8,30,.002,0]}),f.material(1,{color:d(s?"#565b62":"#7c7f84"),roughness:.3,detail:[8,30,.0015,0]}),f.material(2,{color:$,roughness:.6,translucency:.4}),f.material(3,{color:d(s?"#5b3a22":"#6e4426"),roughness:.9,sheen:.4}),f.material(4,{color:y(k.grass,d("#2f5a24"),.55).map(W=>W*.8),roughness:.75,sheen:.35,translucency:.5}),f.material(5,{color:y(k.grass,d("#6f9a35"),.5),roughness:.75,sheen:.35,translucency:.5}),f.material(6,{color:d(s?"#d9d6e6":"#ffffff"),roughness:.5,translucency:.5}),f.material(7,{color:d("#f2c230"),roughness:.45,glow:s?.08:0}),g.material(0,{color:d(s?"#3a3029":"#5b4a3c"),roughness:.9,detail:[6,14,.002,0]}),g.material(1,{color:y(k.grass,d("#2c5222"),.6).map(W=>W*.85),roughness:.8,sheen:.3,translucency:.6,detail:[1,9,.0015,0],fur:[.07,10,.1]}),g.material(2,{color:y(k.grass,d("#5d8a30"),.5),roughness:.8,sheen:.3,translucency:.6,detail:[1,9,.0015,0],fur:[.07,10,.1]});let U=s?[.05,.08,.16]:[0,0,0];x.forEach(W=>W.rim.set(U)),n.c.rim.fill(0),Eo(s?r.surface:r.surface2,P.halo),P.halo[3]=.92,N0.forEach(W=>Eo(M(W,"#888888"),S[W])),Eo(s?r.text:r.ink,S.ink),t.fog=s?.02:0,m0=!0}function r0(){let r=(u,l,m)=>m.forEach((w,b)=>{let[A,R,e0,y0,G,$]=l[w];u.joint(b+1,A,R,e0,y0,G,$,0)});n.w.skeleton(po.skeleton),n.g.skeleton(vo.skeleton),a.skeleton(kt.skeleton);let s=(u,l)=>l.forEach(([m,w,b,A])=>m.forEach(R=>u.comb(R,w,b,A)));s(n.w,[[[1],0,-.3,-1.1],[[2],0,-.35,-.9],[[3],0,-.5,-.6],[[4],0,-.7,-.6],[[5,6,7,8,9,10,11,12,13,14],0,-.9,0]]),s(n.g,[[[1],0,-.2,-.8],[[2],0,-.4,-.7],[[3],0,-1,.1],[[4],0,.3,-.6],[[5,6,7,8,9,10,11,12,13,14],0,-.8,0]]),r(n.c,Qo.joints,["leaves"]),r(i,oe.joints,["tail"])}let t0=(r,s)=>[s*I0[r][0],I0[r][1]],F0=r=>r<0?1.2:-1.2,X=()=>Mt+Hn,B=r=>r*Math.PI/2,o0=r=>r-lo*Math.round(r/lo);function c0(r){if(!L)return(U0(b0,"f")?1:-1)*xo;let s=qt((r-L.rowStart)/(L.rowEnd-L.rowStart)),u=.016*Math.sin(Math.PI*s)*Math.sin(Xe*(r-L.rowStart));return L.from*xo+(L.to-L.from)*xo*qt(bo(s)+u)}function j0(r,s,u){let l=r,m=-r,w=s.find(I=>I!=="f")||null,b=w&&w!=="c"?w:null,A=w==="c",R={},e0={},y0={},G=[],$=I=>({ground:I}),U=I=>({boat:I}),W=I=>$([I*io,O0]),q=(I,J,E0,Bt={})=>{let _t=e0[I]||0,$t={t0:_t,t1:_t+E0,kind:J,phase:y0[I]||0,...Bt};return(R[I]=R[I]||[]).push($t),e0[I]=$t.t1,$t},ct=(I,J)=>I.ground?Math.hypot(J.ground[0]-I.ground[0],J.ground[1]-I.ground[1]):Math.abs(J.boat-I.boat)*j,P0=(I,J,E0,Bt,_t)=>{let $t=ct(J,E0),An=q(I,"walk",Math.max(.3,$t/Bt),{from:J,to:E0,distance:$t,..._t});return y0[I]=(y0[I]||0)+$t,An},_0=(I,J)=>Math.atan2(J[0]-I[0],J[1]-I[1]),lt=(I,J)=>{let E0=Math.hypot(J[0]-I[0],J[1]-I[1])||1;return[I[0]+(J[0]-I[0])/E0*Je,I[1]+(J[1]-I[1])/E0*Je]},yt=l*d0.seat,Z0=l*(d0.seat+.12),Ct=l*.12;if(u){let{hop:I,row:J}=Yn;return s.forEach(E0=>{let Bt=E0==="f"?yt:E0==="c"?-l*d0.cabbage:-l*d0.cargo,_t=B(E0==="f"?l:-l);q(E0,"hop",I,{from:$(t0(E0,l)),to:U(Bt),yaw:_t}),q(E0,"ride",J,{at:U(Bt),yaw:_t,seated:E0==="f"}),q(E0,"hop",I,{from:U(Bt),to:$(t0(E0,m)),yaw:F0(m)})}),{plan:R,rowStart:I,rowEnd:I+J,end:2*I+J,landings:[I,I+J],from:r}}let Zt=t0("f",l);if(b){P0(b,$(t0(b,l)),W(l),K0[b]);let I=q(b,"jump",Ve,{from:W(l),to:U(l*.22)});q(b,"jump",Vn,{from:U(l*.22),to:U(-l*d0.cargo)}),G.push(I.t1,e0[b]);let J=I.t1-ct($(Zt),W(l))/K0.f;J>0&&q("f","wait",J,{at:$(Zt),yaw:F0(l)})}else if(A){let I=t0("c",l),J=lt(I,Zt);P0("f",$(Zt),$(J),K0.f),q("f","bend",Io,{at:$(J),yaw:_0(J,I),act:"lift",spot:$(I)}),Zt=J}P0("f",$(Zt),W(l),K0.f,{holding:A});let yn=q("f","step",qe,{from:W(l),to:U(l*d0.near),holding:A,distance:Mo.f/2});y0.f+=Mo.f/2,G.push(yn.t1),A?(P0("f",U(l*d0.near),U(Ct),K0.boat,{holding:A}),q("f","bend",Io,{at:U(Ct),yaw:B(-l),act:"set",spot:U(-l*d0.cabbage)}),q("f","turn",wo,{at:U(Ct),from:B(-l),to:B(l)}),P0("f",U(Ct),U(Z0),K0.boat)):(P0("f",U(l*d0.near),U(Z0),K0.boat),q("f","turn",wo,{at:U(Z0),from:B(-l),to:B(l)})),q("f","sit",Gn,{from:U(Z0),to:U(yt),yaw:B(l)});let Me=e0.f+.45,we=Me+Xn,No=we+.05;if(q("f","ride",No-e0.f,{at:U(yt),yaw:B(l),seated:!0}),b){q(b,"ride",No-e0[b],{at:U(-l*d0.cargo),yaw:B(-l)});let I=q(b,"jump",Ve,{from:U(-l*d0.cargo),to:W(m)});G.push(I.t0),P0(b,W(m),$(t0(b,m)),K0[b]),q(b,"turn",wo*.6,{at:$(t0(b,m)),from:_0(W(m).ground,t0(b,m)),to:F0(m)})}q("f","stand",qn,{from:U(yt),to:U(Z0),yaw:B(l)}),q("f","turn",wo,{at:U(Z0),from:B(l),to:B(-l)}),A?(P0("f",U(Z0),U(Ct),K0.boat),q("f","bend",Io,{at:U(Ct),yaw:B(-l),act:"lift",spot:U(-l*d0.cabbage)}),P0("f",U(Ct),U(-l*d0.near),K0.boat,{holding:A})):P0("f",U(Z0),U(-l*d0.near),K0.boat);let En=q("f","step",qe,{from:U(-l*d0.near),to:W(m),holding:A,distance:Mo.f/2}),ho=W(m).ground;if(y0.f+=Mo.f/2,G.push(En.t0),A){let I=t0("c",m),J=lt(I,ho);P0("f",$(ho),$(J),K0.f,{holding:A}),q("f","bend",Io,{at:$(J),yaw:_0(J,I),act:"set",spot:$(I)}),ho=J}if(P0("f",$(ho),$(t0("f",m)),K0.f),q("f","turn",wo*.6,{at:$(t0("f",m)),from:_0(ho,t0("f",m)),to:F0(m)}),A){let I=R.f.filter(E0=>E0.kind==="bend").map(E0=>(E0.t0+E0.t1)/2),J=[$(t0("c",l)),U(-l*d0.cabbage),$(t0("c",m))];R.c=[{t0:0,t1:I[0],kind:"rest",at:J[0]},{t0:I[0],t1:I[1],kind:"carried"},{t0:I[1],t1:I[2],kind:"rest",at:J[1]},{t0:I[2],t1:I[3],kind:"carried"},{t0:I[3],t1:I[3]+.01,kind:"rest",at:J[2]}]}return{plan:R,rowStart:Me,rowEnd:we,end:Math.max(...Object.values(e0),No+1),landings:G,from:r}}let D=new Float32Array(3),Z=new Float32Array(3);function G0(r,s,u){return r.ground?(u[0]=r.ground[0],u[2]=r.ground[1],u[1]=gt(u[0],u[2])):(u[0]=c0(s)+r.boat*j,u[1]=X(),u[2]=O0),u}let dt=r=>Math.max(0,1-Math.min(Math.abs(r-d0.seat),Math.abs(r+d0.seat))/.3);function pt(r,s){let u=i0[r],l=L.plan[r],m=l[l.length-1];for(let A=0;A<l.length;A++)if(s<l[A].t1){m=l[A];break}let w=qt((s-m.t0)/Math.max(1e-6,m.t1-m.t0)),b=(A,R)=>(m.phase+A)/Mo[r]*lo+(R||0);if(nt(u),s>=m.t1&&m===l[l.length-1]&&m.kind!=="ride"){let[A,R]=t0(r,L.to);u.x=A,u.z=R,u.y=gt(A,R),u.yaw=r==="c"?u.yaw:F0(L.to);return}switch(m.kind){case"wait":case"rest":case"ride":case"turn":case"bend":{G0(m.at,s,D),u.x=D[0],u.y=D[1],u.z=D[2],m.kind==="turn"?(u.yaw=m.from+o0(m.to-m.from)*bo(w),u.walk=.35*Math.sin(Math.PI*w),u.phase=b(0,Math.PI*w)):m.yaw!==void 0&&(u.yaw=m.yaw),m.kind==="ride"&&(u.sit=m.seated?1:0),m.kind==="bend"&&(u.bend=Math.sin(Math.PI*w),u.stoop=m,u.holding=m.act==="lift"?w>=.5:w<.5);break}case"walk":case"step":{G0(m.from,s,D),G0(m.to,s,Z),u.x=D[0]+(Z[0]-D[0])*w,u.z=D[2]+(Z[2]-D[2])*w,u.y=m.kind==="step"?D[1]+(Z[1]-D[1])*ie(.25,.85,w):m.from.ground?gt(u.x,u.z):X(),u.yaw=Math.atan2(Z[0]-D[0],Z[2]-D[2]),u.walk=m.kind==="step"?1:Math.min(1,(s-m.t0)/.25,(m.t1-s)/.25,1),u.phase=b(m.distance*w),u.holding=!!m.holding,m.from.boat!==void 0&&m.to.boat!==void 0&&(u.high=dt(m.from.boat+(m.to.boat-m.from.boat)*w));break}case"jump":case"hop":{G0(m.from,s,D),G0(m.to,s,Z);let A=Uo(w),R=Math.hypot(Z[0]-D[0],Z[2]-D[2]),e0=m.kind==="hop"?bo(w):A.flight;u.x=D[0]+(Z[0]-D[0])*e0,u.z=D[2]+(Z[2]-D[2])*e0,u.y=D[1]+(Z[1]-D[1])*e0+(.06+.12*R)*(m.kind==="hop"?Math.sin(Math.PI*w):A.height),u.yaw=R>.01&&m.kind==="jump"?Math.atan2(Z[0]-D[0],Z[2]-D[2]):m.yaw??u.yaw,u.jump=m.kind==="jump"?w:-1,r==="f"&&(u.sit=m.to.boat!==void 0?w:1-w);break}default:u.carried=!0}}function nt(r){r.walk=0,r.sit=0,r.bend=0,r.high=0,r.jump=-1,r.holding=!1,r.carried=!1,r.stoop=null}function z0(r,s,u,l){for(let m=0;m<_o;m++)if(z[m*4+3]===0){z[m*4]=(r+et)/(2*et),z[m*4+1]=(s-C0)/(ot-C0),z[m*4+2]=u,z[m*4+3]=l,rt=1;return}}function It(){let r=t.still,s=L?O-L.start:0;Mt=A0+(r?0:.004*Math.sin(O*1.7)+.002*Math.sin(O*3.1+1)),x0=c0(s),V0=L&&s>L.rowStart&&s<L.rowEnd?1:0,X0=L?bo(qt(Math.min((s-L.rowStart+.45)/.45,(L.rowEnd+.4-s)/.4))):0,Y0=L?Xe*Math.max(0,Math.min(s,L.rowEnd)-L.rowStart)+Math.PI/2:Math.PI/2;for(let u=0;u<N0.length;u++){let l=N0[u],m=i0[l];if(L&&L.plan[l])pt(l,s);else{let w=U0(b0,l)?1:-1,[b,A]=t0(l,w);nt(m),m.x=b,m.z=A,m.y=gt(b,A),m.yaw=F0(w)}if(n0&&n0.items.includes(l)){let w=(O-n0.start)/Gt,b=i0[n0.items[n0.items[0]===l?1:0]],A=b.x-m.x,R=b.z-m.z,e0=Math.hypot(A,R)||1,y0=w<1?Math.sin(Math.PI*Math.min(1,w*1.8)):0,G=l===n0.items[0]?.1*y0:-.04*y0;m.x+=A/e0*G,m.z+=R/e0*G,l!=="c"&&(m.yaw=Math.atan2(A,R))}if(s0&&l!=="c"){let w=qt(((O-s0.start)/co-u*.1)/.5);w>0&&w<1&&(m.y+=(l==="f"?.05:.1)*Uo(w).height,m.jump=w)}}if(L&&!r)for(let u=0;u<L.landings.length;u++){let l=L.start+L.landings[u];O>=l&&!L.splashed[u]&&(L.splashed[u]=!0,Xt=O,z0(x0,O0,3.4,-.012))}L&&s>=L.end&&(L=null,b0===Go&&!r&&(s0={start:O})),l0(),hn(),dn()}function fo(r){if(!n0||!n0.items.includes(r))return 0;let s=(O-n0.start)/Gt;return s<1?(1-s)*(.5+.5*Math.cos(s*20))*.6:0}let wt=new Float32Array(6),Wt=new Float32Array(3);function Yt(r,s,u,l,m=0){let w=i0.f,b=Math.cos(w.yaw),A=Math.sin(w.yaw);return l[m]=w.x+(b*r+A*u)*j,l[m+1]=w.y+w.lift+s*j,l[m+2]=w.z+(-A*r+b*u)*j,l}function k0(r,s,u){let l=i0.f,m=Math.cos(l.yaw),w=Math.sin(l.yaw),b=(r-l.x)/j,A=(u-l.z)/j;return[m*b-w*A,(s-l.y-l.lift)/j,w*b+m*A]}function l0(){let r=t.still?0:O,s=s0?Math.min(1,(O-s0.start)/.3)*(1-Math.max(0,(O-s0.start-co+.4)/.4)):0;un(),["w","g"].forEach(u=>bt(u,r)),at(r,s),ln(r),fn(r),N0.forEach(u=>{let l=u==="f"?a:n[u];l.glow(W0===u?t.dark?.2:.08:0),l.flash(fo(u),k.red[0],k.red[1],k.red[2])})}let R0=r=>n0&&n0.items[0]===r?Math.sin(Math.PI*qt((O-n0.start)/Gt*1.8)):0;function bt(r,s){let u=i0[r],l=n[r],m=u.walk,w=u.phase/lo,b=u.jump>=0?Uo(u.jump):null,A=R0(r),R=r==="w";[[0,9,10,13],[.5,11,12,14]].forEach(([U,W,q,ct])=>{let[P0,_0]=ne(w+U),lt=-.3*P0*m,yt=.5*_0*m,Z0=-.8*_0*m;b&&(lt+=-.35*b.crouch+.6*b.push-.4*b.tuck*(1-b.push),yt+=.6*b.crouch-.35*b.push+.45*b.tuck,Z0+=-.6*b.crouch+.45*b.push-.55*b.tuck),lt+=-.25*A*(R?1:.5),yt+=.35*A,Z0+=-.35*A,l.pose(W,lt,0,0),l.pose(q,yt,0,0),l.pose(ct,Z0,0,0)}),[[.25,5,6],[.75,7,8]].forEach(([U,W,q])=>{let[ct,P0]=ne(w+U),_0=-.32*ct*m,lt=.95*P0*m;b&&(_0+=-.15*b.crouch-.55*b.tuck*(1-b.land)-.35*b.land,lt+=.5*b.crouch+1.5*b.tuck*(1-b.land)),_0+=(R?-.4:-.15)*A,lt+=.25*A,l.pose(W,_0,0,0),l.pose(q,lt,0,0)});let e0=b?-.28*b.push+.22*b.land:0,y0=(b?-.09*b.crouch:0)-.06*A-.006*m*Math.abs(Math.cos(2*lo*w));l.pose(1,e0+.12*A,0,0),u.lift=y0*j,l.place(u.x,u.y+u.lift,u.z,u.yaw),l.scale(ro[r],ro[r],ro[r]);let G=.05*m*Math.sin(2*lo*w),$=(1-m)*(1-A)*(b?0:1);R?(l.pose(2,.05*Math.sin(s*.7)+.35*A+G-(b?.2*b.push:0),.35*Math.sin(s*.31)*$,0),l.pose(3,.04+.04*Math.sin(s*7)*(1-m)+.6*A*(.5+.5*Math.sin(O*30)),0,0),l.pose(4,.15+(b?-.4*b.push:0),Math.sin(s*(s0?15:4))*(s0?.5:.2)*(1-.5*m),0)):(l.pose(2,.05*Math.sin(s*.5)+.55*A+G-(b?.25*b.push:0),.3*Math.sin(s*.23+1)*$,0),l.pose(3,.04+.06*Math.max(0,Math.sin(s*5.2))*(1-m),.04*Math.sin(s*2.6)*(1-m),0),l.pose(4,-.2+.2*Math.sin(s*9),0,0))}function at(r,s){let u=i0.f,l=De(u.phase,u.walk,u.high),m=Ne(-(Zn-Ye),Jn,Ke,Ze),w=l.legs.map(G=>{let $=G.hip-1.25*u.bend,U=G.knee+2*u.bend;return $+=(m[0]-$)*u.sit,U+=(m[1]-U)*u.sit,[$,U,-($+U)+G.foot*(1-u.sit)*(1-u.bend)]}),b=Math.min(...w.map(([G,$])=>Oe(G,$,Ke,Ze)[0])),A=s?.05*Math.max(0,Math.sin(r*9)):0,R=u.sit*X0,e0=V0?(1-Math.sin(Y0))/2:.4;u.lift=(-(Kn-Ye)-b)*j+A,a.place(u.x,u.y+u.lift,u.z,u.yaw),a.scale(j,j,j),a.pose(1,0,l.twist,0),a.pose(2,.04*u.walk+(u.holding?.07:0)+.62*u.bend+.2*Math.sin(Math.PI*u.sit)*(1-R)+(.28-.55*e0)*R,-.8*l.twist,0),a.pose(3,.3*u.bend-.1*R,.22*Math.sin(r*.45)*(1-u.walk)*(1-R)*(1-u.bend),0),[[8,9,12,1],[10,11,13,-1]].forEach(([G,$,U,W],q)=>{a.pose(G,w[q][0],0,.05*W*u.sit),a.pose($,w[q][1],0,0),a.pose(U,w[q][2],0,0)});let y0=.04*Math.sin(r*1.3);if([[4,5,14,1],[6,7,15,-1]].forEach(([G,$,U,W],q)=>{let ct=l.arms[q]+y0*W,P0=-.3*W,_0=u.sit*(1-R);a.pose(G,s?-2.6*s:ct*(1-_0)-.5*_0,0,s?0:P0+.08*W*_0),a.pose($,s?-.2:-(.12+l.elbows[q]*u.walk)*(1-_0)-.95*_0,0,0),a.pose(U,0,0,0)}),R>0)for(let G=0;G<2;G++){let $=G===0?1:-1,U=Yt(.3*$,.9,.3,Wt),W=k0(U[0]+(wt[G*3]-U[0])*R,U[1]+(wt[G*3+1]-U[1])*R,U[2]+(wt[G*3+2]-U[2])*R);ee(a,Kt[G],kt.arm,$,W,[$,-.5,-.6],1.2*$)}else if(u.holding||u.stoop){let G=Lt();for(let $=0;$<2;$++){let U=$===0?1:-1;ee(a,Kt[$],kt.arm,U,[G[0]+.2*U,G[1]+.12,G[2]],[U,-1,-.4],0)}}}let Kt=[{parent:2,upper:4,lower:5},{parent:2,upper:6,lower:7}];function Lt(){let r=i0.f,s=[0,.86,.33];if(!r.stoop)return s;G0(r.stoop.spot,L?O-L.start:0,D);let u=k0(D[0],D[1],D[2]);return s.map((l,m)=>l+(u[m]-l)*r.bend)}function ln(r){let s=i0.c,u=i0.f;if(s.carried||u.stoop&&u.holding){let l=Lt();Yt(l[0],l[1],l[2],Wt),s.x=Wt[0],s.y=Wt[1],s.z=Wt[2],s.yaw=u.yaw}s.lift=0,n.c.place(s.x,s.y,s.z,s.yaw),n.c.scale(ro.c,ro.c,ro.c),n.c.angle(1,.03*Math.sin(r*2.2)+(n0&&n0.items.includes("c")?.12*Math.sin(r*40):0))}function un(){let r=L?L.from:U0(b0,"f")?1:-1,s=V0?bo(qt((-Math.cos(Y0)+.25)/.7)):0,u=.38*Math.sin(Y0),l=X0;h.forEach((m,w)=>{let b=w===0?1:-1,[A,R,e0]=Po(b,r),y0=A*l,G=Qe+(R-Qe)*l,$=b*.12+(e0-b*.12)*l,U=b>0?Math.PI/2:-Math.PI/2,W=U+o0((b>0?-r*u:Math.PI+r*u)-U)*l,q=(.08+.17*s)*l,ct=Math.cos(W),P0=Math.sin(W);m.place(x0+y0*j,Mt+G*j,O0+$*j,W),m.scale(j,j,j),m.tilt(q,0),wt[w*3]=x0+y0*j+P0*-.66*Math.cos(q)*j,wt[w*3+1]=Mt+G*j+.66*Math.sin(q)*j,wt[w*3+2]=O0+$*j+ct*-.66*Math.cos(q)*j})}function fn(r){let s=O-Xt,u=s<1.6?.07*Math.exp(-2.8*s)*Math.sin(s*9):0,l=t.still?0:1,m=l*(.015*Math.sin(r*1.3)+u*.4),w=l*(.006*Math.sin(r*.9+1)+.01*Math.cos(Y0)*V0+u*.6);c.place(x0,Mt,O0,0),c.scale(j,j,j),c.tilt(m,w),c.glow(W0==="boat"?t.dark?.16:.07:0),v.place(x0,Mt,O0,0),v.scale(j,j,j),v.tilt(m,w)}function hn(){let r=(O-Q.start)/Qn;if(r>=0&&r<1){let s=.34*r;i.show(!0),i.place(Q.x+Math.sin(Q.heading)*s,A0-.035+1.08*r*(1-r),Q.z+Math.cos(Q.heading)*s,Q.heading),i.tilt(-1.05+2.1*r,0),i.scale(1.3,1.3,1.3),i.angle(1,.45*Math.sin(O*28));return}i.show(!1),Q.splashed||(Q.splashed=!0,z0(Q.x+Math.sin(Q.heading)*.34,Q.z+Math.cos(Q.heading)*.34,2.4,-.016))}function mn(){Q.start=O,Q.x=$o(-1.4)+(M0()-.5)*1.6,Q.z=-2.3+M0()*1.6,Q.heading=M0()*2*Math.PI,Q.splashed=!1,z0(Q.x,Q.z,1.6,-.01),Ut=O+5+5*M0()}function dn(){if(n0&&O-n0.start<Gt){let r=1-(O-n0.start)/Gt,[s,u]=n0.items;t.light(0,(i0[s].x+i0[u].x)/2,.6,(i0[s].z+i0[u].z)/2,2,k.red[0]*3*r,k.red[1]*3*r,k.red[2]*3*r),t.lightCount=1}else if(s0&&O-s0.start<co){let r=Math.sin(Math.PI*((O-s0.start)/co));t.light(0,I0.f[0],1,.4,3,k.warm[0]*2.5*r,k.warm[1]*2.5*r,k.warm[2]*2.5*r),t.lightCount=1}else t.lightCount=0}function pn(){let r=t.ratio,s=t.width>=520;T.clear();for(let u=0;u<N0.length;u++){let l=N0[u],m=i0[l],w=m.y+m.lift+ce[l]+.05;T.text(l,m.x,w,m.z,17*r,S[l],.5,s?.95:.2,1),s&&T.text(jn[l],m.x,w,m.z,11*r,S.ink,.5,.15,.9)}T.text("left bank",-1.8,gt(-1.8,1.45),1.45,12*r,S.ink,.5,-.36,.7),T.text("right bank",1.8,gt(1.8,1.45),1.45,12*r,S.ink,.5,-.36,.7)}function he(r,s,u,l,m,w){let b=r[0]-u,A=r[1]-l,R=r[2]-m,e0=b*s[0]+A*s[1]+R*s[2],y0=e0*e0-(b*b+A*A+R*R-w*w),G=y0>=0?-e0-Math.sqrt(y0):-1;return G>0?G:1/0}let vn={f:[.42,.3],w:[.22,.3],g:[.22,.28],c:[.07,.14]};function me(r,s){let u=1/0,l=null;for(let m=-1;m<=1;m++){let w=he(r,s,x0+m*Co*.6,A0+.03,O0,.3);w<u&&(u=w,l="boat")}for(let m=0;m<N0.length;m++){let w=N0[m],b=i0[w],[A,R]=vn[w],e0=he(r,s,b.x,b.y+b.lift+A,b.z,R);e0<u&&(u=e0,l=w)}return l}function de(r,s,u){if(s[1]>=-1e-4)return!1;let l=(A0-r[1])/s[1],m=r[0]+s[0]*l,w=r[2]+s[2]*l;return Math.abs(m)>et||w<C0+.3||w>ot-.3||gt(m,w)>A0-.01?!1:(u[0]=m,u[1]=w,!0)}function pe(){N0.forEach(r=>{D0[r]=!1}),qo(b0).forEach(r=>{D0[r.cargo||"f"]=!0}),D0.boat=D0.f}let ve=r=>!!r&&!L&&D0[r];function gn(r,s){if(r===b0)return;let u=b0,l=N0.filter(b=>U0(u,b)!==U0(r,b)),m=U0(u,"f")?1:-1,w=l.includes("f")&&l.length<=2&&l.every(b=>U0(u,b)===U0(u,"f"));if(L=null,s0=null,b0=r,pe(),w&&!t.still){let b=j0(m,l,s);L={start:O,from:m,to:-m,...b,splashed:b.landings.map(()=>!1)}}else r===Go&&!t.still&&(s0={start:O});m0=!0}function xn(r){let s=qo(b0).find(m=>m.cargo===r);if(!s||!s.problem||t.still)return;let u=U0(s.next,"g"),l=U0(s.next,"w")===u&&U0(s.next,"f")!==u?["w","g"]:["g","c"];n0={start:O,items:l},m0=!0}function Mn(){if(!t.caps.floatTargets)return null;let r=()=>Jt(o,{width:St,height:zt,internalFormat:o.RGBA16F,format:o.RGBA,type:o.HALF_FLOAT}),s=[r(),r()],u=s.map(l=>Ho(o,l));return u.some(l=>!l)?(o.bindFramebuffer(o.FRAMEBUFFER,null),null):(u.forEach(l=>{o.bindFramebuffer(o.FRAMEBUFFER,l),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT)}),o.bindFramebuffer(o.FRAMEBUFFER,null),{textures:s,framebuffers:u,current:0,program:Oo(o,Te,sa,{uState:9,uGround:8}),ready:!1,vao:o.createVertexArray()})}function wn(){let r=Jt(o,{width:je,height:Ge,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE}),s=Ho(o,r);return o.bindFramebuffer(o.FRAMEBUFFER,null),s?{texture:r,framebuffer:s,program:Oo(o,`${Ao}${Ae}${ra}`,`${Ao}${ca}`,{uWaves:4,uGround:8}),mesh:Et(o,on(St-1,zt-1)),ready:!1}:null}function ge(r){u0.ready||(Do(o,u0.program),u0.ready=!0);let s=u0.program.uniforms;o.useProgram(u0.program.program),o.viewport(0,0,St,zt),o.disable(o.DEPTH_TEST),o.disable(o.CULL_FACE),o.disable(o.BLEND),o.bindVertexArray(u0.vao),o.uniform2f(s.uTexel,1/St,1/zt),o.uniform1f(s.uFlow,9e-4),o.activeTexture(o.TEXTURE8),o.bindTexture(o.TEXTURE_2D,v0.groundMap);for(let u=0;u<r;u++)o.uniform4fv(s.uSource,z),o.activeTexture(o.TEXTURE9),o.bindTexture(o.TEXTURE_2D,u0.textures[u0.current]),o.bindFramebuffer(o.FRAMEBUFFER,u0.framebuffers[1-u0.current]),o.drawArrays(o.TRIANGLES,0,3),u0.current=1-u0.current,z.fill(0);o.activeTexture(o.TEXTURE9),o.bindTexture(o.TEXTURE_2D,null),B0&&xe(),o.bindFramebuffer(o.FRAMEBUFFER,null),o.enable(o.DEPTH_TEST),o.enable(o.CULL_FACE)}function xe(){B0.ready||(Do(o,B0.program),B0.ready=!0);let r=B0.program.uniforms;o.bindFramebuffer(o.FRAMEBUFFER,B0.framebuffer),o.viewport(0,0,je,Ge),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT),o.useProgram(B0.program.program),o.uniform2f(r.uTexel,1/St,1/zt),o.uniform1f(r.uTime,t.still?0:O),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,u0?u0.textures[u0.current]:v0.flat),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE),At(o,B0.mesh),o.disable(o.BLEND)}function bn(){if(V0&&L){let r=Math.sign(L.to-L.from);z0(x0+r*Co*.85,O0,3.2,-.006),z0(x0-r*Co*.95,O0,2.2,.0022),Math.abs(Math.cos(Y0)+.6)<.08&&[1,-1].forEach(s=>{let[u,,l]=Po(s,L.from);z0(x0+u*j-L.from*.64*Math.sin(.38*Math.sin(Y0)),O0+l*j+s*.64,1.5,-.005)})}}return _(),r0(),pe(),It(),{gpu(){o.activeTexture(o.TEXTURE15);let r=Jt(o,{width:p0+1,height:q0+1,internalFormat:o.R16F,format:o.RED,type:o.FLOAT,data:Rt}),s=(l,m,w)=>({buffer:l,stride:m,attributes:w}),u=[{location:3,size:4,offset:0},{location:4,size:4,offset:16}];v0={groundMap:r,ground:{mesh:Et(o,ta()),program:t.program({vertex:oa,fragment:ea,samplers:{uGround:8}})},grass:{mesh:Et(o,an(),s(mo(o,o.ARRAY_BUFFER,N),32,u)),program:t.program({vertex:na,fragment:aa,samplers:{uGround:8}})},reeds:Et(o,an(),s(mo(o,o.ARRAY_BUFFER,K),32,u)),water:{mesh:Et(o,on(80,200)),program:t.program({vertex:la,fragment:ia,samplers:{uReflection:2,uCaustics:3,uWaves:4,uGround:8}})},lily:{mesh:Et(o,Ce(),s(mo(o,o.ARRAY_BUFFER,T0),20,[{location:3,size:4,offset:0},{location:4,size:1,offset:16}])),program:t.program({vertex:ua,fragment:fa,samplers:{uWaves:4,uGround:8}})},flies:{mesh:Et(o,Ee(),s(mo(o,o.ARRAY_BUFFER,h0),16,[{location:3,size:4,offset:0}])),program:t.program({vertex:ha,fragment:ma})},flat:Jt(o,{width:1,height:1,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,data:new Uint8Array(4)}),even:Jt(o,{width:1,height:1,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,data:new Uint8Array([32,0,0,255])})},u0=Mn(),B0=wn(),x.forEach(l=>l.gpu()),rt=1,m0=!0},theme:_,message(r){switch(r.type){case"state":gn(r.state,r.quick);break;case"refuse":xn(r.cargo);break;case"palette":w0=r.palette||w0,_();break;default:}},hover(r,s){let u=me(r,s),l=ve(u)?u:null;l!==W0&&(W0=l,m0=!0),!u&&de(r,s,Z)&&Math.hypot(Z[0]-g0.x,Z[1]-g0.z)>.035&&(z0(Z[0],Z[1],1.6,-.0032),g0.x=Z[0],g0.z=Z[1])},tap(r,s){let u=me(r,s);ve(u)?t.send({type:"take",cargo:u==="f"||u==="boat"?null:u}):!u&&de(r,s,Z)&&z0(Z[0],Z[1],2.6,-.02)},motion(){t.still&&(L=null,s0=null,n0=null,Q.start=-10,Q.splashed=!0),m0=!0},update(r){let s=!!(L||n0&&O-n0.start<Gt||s0&&O-s0.start<co);if(t.still||(O+=r),n0&&O-n0.start>=Gt&&(n0=null),s0&&O-s0.start>=co&&(s0=null),!t.still&&O>Ut&&mn(),It(),C[0]=O,v0&&u0&&!t.still){mt=Math.min(3,mt+r/Dn);let l=0;for(;mt>=1;)mt-=1,l+=1;l&&(bn(),ge(l))}else v0&&rt&&(u0?ge(1):B0&&(xe(),o.bindFramebuffer(o.FRAMEBUFFER,null),o.enable(o.DEPTH_TEST),o.enable(o.CULL_FACE)));rt=0,(s||m0)&&t.shadowsMoved();let u=m0;return m0=!1,!t.still||s||u},draw(r){if(!v0)return;let s=r!=="shadow",u=r==="reflection";if(o.activeTexture(o.TEXTURE8),o.bindTexture(o.TEXTURE_2D,v0.groundMap),s){let b=v0.ground.program.color,A=b.uniforms;o.useProgram(b.program),o.uniform3fv(A.uGrass,k.grass),o.uniform3fv(A.uSoil,k.soil),o.uniform3fv(A.uMud,k.mud),o.uniform3fv(A.uSand,k.sand),o.uniform3fv(A.uStone,k.stone),o.uniform4fv(A.uWorn,V),At(o,v0.ground.mesh)}if(n.w.draw(r),n.g.draw(r),n.c.draw(r),a.draw(r),c.draw(r),h[0].draw(r),h[1].draw(r),i.draw(r),f.draw(r),g.draw(r),!s)return;let l=v0.grass.program.color;if(o.useProgram(l.program),o.uniform1f(l.uniforms.uTime,t.still?0:O),o.uniform1f(l.uniforms.uWind,t.still?0:.4),o.uniform1f(l.uniforms.uLean,.35),o.uniform3fv(l.uniforms.uBase,k.base),o.uniform3fv(l.uniforms.uTip,k.tip),o.uniform3fv(l.uniforms.uDry,k.dry),o.disable(o.CULL_FACE),At(o,v0.grass.mesh,ae),o.uniform3fv(l.uniforms.uBase,k.reedBase),o.uniform3fv(l.uniforms.uTip,k.reedTip),o.uniform1f(l.uniforms.uWind,t.still?0:.25),o.uniform1f(l.uniforms.uLean,.2),At(o,v0.reeds,se),o.enable(o.CULL_FACE),!u){v.draw(r);let b=v0.water.program.color,A=b.uniforms;o.useProgram(b.program),o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,B0?B0.texture:v0.even),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,u0?u0.textures[u0.current]:v0.flat),C[1]=t.reflected?1:0,C[2]=B0?1:0,o.uniform4fv(A.uWater,C),o.uniform1f(A.uHasWaves,u0?1:0),o.uniform2f(A.uTexel,1/St,1/zt),o.uniform3fv(A.uScatter,k.scatter),o.uniform3fv(A.uAbsorb,k.absorb),o.uniform3fv(A.uFoam,k.foam),o.uniform3fv(A.uSand,k.sand),o.uniform3fv(A.uMud,k.mud),o.uniform3fv(A.uStone,k.stone),o.uniform3fv(A.uWeed,k.weed),At(o,v0.water.mesh);let R=v0.lily.program.color;o.useProgram(R.program),o.uniform1f(R.uniforms.uHasWaves,u0?1:0),o.uniform2f(R.uniforms.uTexel,1/St,1/zt),o.uniform1f(R.uniforms.uTime,t.still?0:O),o.uniform3fv(R.uniforms.uPad,k.pad),o.uniform3fv(R.uniforms.uPetal,k.petal),o.uniform3fv(R.uniforms.uHeart,k.heart),o.disable(o.CULL_FACE),At(o,v0.lily.mesh,tn.length),o.enable(o.CULL_FACE)}let m=v0.flies.program.color,w=t.dark;o.useProgram(m.program),o.uniform1f(m.uniforms.uTime,t.still?0:O),o.uniform1f(m.uniforms.uSize,w?.035:.014),o.uniform1f(m.uniforms.uBlink,w&&!t.still?1:0),o.uniform4f(m.uniforms.uColor,w?2.2:1,w?2.6:.98,w?.7:.9,w?0:.7),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o.depthMask(!1),o.disable(o.CULL_FACE),At(o,v0.flies.mesh,re),o.enable(o.CULL_FACE),o.depthMask(!0),o.disable(o.BLEND)},overlay(r,s){pn(),P.screenWidth=r,P.screenHeight=s,T.draw(P)},resize(){m0=!0}}}export{za as camera,da as default};
