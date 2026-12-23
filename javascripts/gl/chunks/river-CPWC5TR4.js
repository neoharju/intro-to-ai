import{a as jn,b as ut,c as It,d as Pt,e as xt,f as Vn,g as we}from"./chunk-HOBLKXQ6.js";import{a as Kt,b as qn,e as Vo}from"./chunk-X2PUN4B3.js";import{a as Kn}from"./chunk-MQ6QIYLF.js";import{B as Wn,i as xe,j as ge,n as vo,o as jo,p as Wt,q as Un,r as Lt,s as St,t as qt,v as Bo,w as Jn,x as Dt}from"./chunk-76NCFRHC.js";var et=["f","w","g","c"],Qn={f:"farmer",w:"wolf",g:"goat",c:"cabbage"},sn={f:8,w:4,g:2,c:1};var rn=15,Z0=(t,e)=>t&sn[e]?1:0;function cn(t){let e=Z0(t,"f");return[["w","g"],["g","c"]].filter(([o,n])=>Z0(t,o)!==e&&Z0(t,n)!==e)}function Yn(t){return cn(t).map(([e,o])=>`the ${Qn[e]} eats the ${Qn[o]}`).join(" and ")||null}function $n(t){if(Yn(t))return[];let e=Z0(t,"f");return[null,"w","g","c"].filter(o=>o===null||Z0(t,o)===e).map(o=>{let n=t^sn.f^(o?sn[o]:0);return{cargo:o,next:n,problem:Yn(n)}})}var ye=2*Math.PI,be=t=>Math.min(1,Math.max(0,t)),ta=t=>t*t*(3-2*t),P0=(t,e,o)=>ta(be((o-t)/(e-t))),xo=(t,e,o,n)=>n<e?P0(t,e,n):1-P0(e,o,n),Xn=t=>t-ye*Math.round(t/ye),Ht=7,Qo=.72,Me=3,Es={w:.6,g:.5},As={w:.54,g:.45},Fs=[[1.83,1.05],[1.68,.79],[1.665,.56],[1.785,.425]],ks=[[1.79,-.02],[1.76,.4],[1.81,.79]],Cs=[[1.86,-.2],[1.915,.005]],ln=.55,Zn=.09,Ds=.16;function Is(t){let e=[],o=s=>t[Math.min(t.length-1,Math.max(0,s))];for(let s=0;s<t.length-1;s++){let[l,a,i,h]=[o(s-1),o(s),o(s+1),o(s+2)];for(let u=0;u<16;u++){let f=u/16;e.push([0,1].map(d=>.5*(2*a[d]+(i[d]-l[d])*f+(2*l[d]-5*a[d]+4*i[d]-h[d])*f*f+(3*a[d]-l[d]-3*i[d]+h[d])*f*f*f)))}}e.push(o(t.length-1));let n=[0];for(let s=1;s<e.length;s++)n.push(n[s-1]+Math.hypot(e[s][0]-e[s-1][0],e[s][1]-e[s-1][1]));let r=s=>{let l=1;for(;l<n.length-1&&n[l]<s;)l+=1;let a=be((s-n[l-1])/Math.max(1e-6,n[l]-n[l-1]));return[0,1].map(i=>e[l-1][i]+(e[l][i]-e[l-1][i])*a)},c=n[n.length-1];return[c,s=>{let[l,a]=r(s),[i,h]=r(Math.max(0,s-.04)),[u,f]=r(Math.min(c,s+.04));return[l,a,Math.atan2(u-i,f-h)]}]}function fn(t,[e,o],n,r,c,s){let[l,a]=Is([[e,o],...r]),i=s+1.25*l/Es[t],h=a(l),u=Math.atan2(c[0]-h[0],c[1]-h[1]);return{end:i,yaw:u,at:[h[0],h[1]],walk(f,d){let x=be((f-s)/(i-s)),y=l*(.75*x+.25*ta(x)+.12*Math.sin(ye*x)*-.5),[A,w,I]=a(y),E=P0(s-.25,s+.45,f),v=P0(i-.45,i+.05,f),D=n+Xn(I-n)*E;d.x=A,d.z=w,d.yaw=D+Xn(u-D)*v,d.walk=Math.min(P0(s-.2,s+.15,f),1-P0(i-.2,i+.1,f)),d.phase=y/As[t]*ye}}}function oa(t,e,o,n){let r=E=>E.map(([v,D])=>[t*v,D]),c=!!e.w,l=!!e.c?fn("g",e.g,o,r(Fs),e.c,.45):null,a=l?l.end+.4:0,i=l?Math.hypot(e.c[0]-l.at[0],e.c[1]-l.at[1]):0,h=l?[l.at[0]+Math.sin(l.yaw)*.14,l.at[1]+Math.cos(l.yaw)*.14]:[e.g[0]+Math.sin(o)*.17,e.g[1]+Math.cos(o)*.17],u=null,f=1/0;if(c){let E=r(l?Cs:ks),v=fn("w",e.w,o,E,h,0);u=fn("w",e.w,o,E,h,Math.max(.55,a+Me*Qo-v.end-.2)),f=u.end+.12}let d=l?{yaw:l.yaw,at:l.at}:{yaw:o,at:e.g},x=f+.3,y=x+.72,A=c&&(u.at[0]-d.at[0])*Math.cos(d.yaw)-(u.at[1]-d.at[1])*Math.sin(d.yaw)>0?1:-1,w=a+(c?Me:Ht)*Qo,I={w(E,v){u.walk(E,v);let D=xo(f-.16,f+.12,f+.85,E);v.prowl=P0(u.end-2.2,u.end-1.2,E)*(1-P0(f+.5,f+1.2,E)),v.lunge=D,v.jaws=xo(f-.22,f-.02,f+.1,E)*.6-P0(f,f+.1,E)*(1-P0(f+.5,f+.8,E))*.12,v.shake=P0(f+.1,f+.2,E)*(1-P0(f+.45,f+.6,E)),v.sniff=xo(y+.35,y+.9,y+2.4,E),v.x+=Math.sin(v.yaw)*(.09*D-.05*P0(f+.5,f+1.1,E)),v.z+=Math.cos(v.yaw)*(.09*D-.05*P0(f+.5,f+1.1,E)),v.notice=P0(0,.4,E)*(1-P0(u.end-2.4,u.end-1.6,E))},g(E,v){if(l){l.walk(E,v);let P=Math.min((c?Me:Ht)-1e-6,Math.max(0,(E-a)/Qo)),N=P%1,_=E>a&&E<w?1:0,[Y,W]=[n[Math.max(0,Math.floor(P)-1)],n[Math.floor(P)]],T=P0(0,.18,N),U=1-_*T*(1-P0(.3,.5,N));v.graze=P0(l.end-.15,a,E)*(1-P0(w,w+.6,E)),v.low=(P/Ht)**.8,v.aim=-(Y[0]+(W[0]-Y[0])*T),v.reach=i-(Y[2]+(W[2]-Y[2])*T)-.022*U,v.height=Y[1]+(W[1]-Y[1])*T+.02*U,v.gape=_*xo(0,.17,.3,N),v.tug=_*xo(.26,.42,.66,N),v.chew=Math.max(_*P0(.5,.62,N),P0(w,w+.4,E))*(1-P0(f-.1,f,E)),v.x+=Math.sin(v.yaw)*.035*v.low*v.graze,v.z+=Math.cos(v.yaw)*.035*v.low*v.graze}if(!c)return;let D=be((E-x)/(y-x)),F=Math.max(0,E-y),S=E>y?.09*Math.exp(-7*F)*Math.abs(Math.sin(14*F)):0,H=Math.min(1.53,Math.PI/2*D**2.3)-S;v.startle=xo(f-.55,f-.2,x+.3,E),v.away=A,v.graze*=1-P0(f-.5,f-.15,E),v.buckle=xo(f,f+.25,y,E),v.fall=A*Math.max(0,H),v.slump=P0(y-.1,y+.45,E);let J=Zn*(1-Math.cos(H))+ln*Math.sin(H)*(1-.12*D);v.aside=-A*J,v.sunk=Math.max(ln*Math.cos(H)+Zn*Math.sin(H),Ds)-ln},c(){}};return{end:c?y+2.6:w+.8,told:c?y+.25:a+2.2*Qo,pose:(E,v,D)=>I[E](v,D),eaten(E){if(!l||E<=a)return 0;let v=Math.min(c?Me:Ht,(E-a)/Qo),D=Math.floor(v);return D+(v>D?P0(.2,.32,v-D):0)},from:l?Math.atan2(l.at[0]-e.c[0],l.at[1]-e.c[1]):0}}function Yo(t,e){let o=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0];t.forEach(({positions:a})=>{for(let i=0;i<a.length;i++)o[i%3]=Math.min(o[i%3],a[i]),n[i%3]=Math.max(n[i%3],a[i])});let r=o.map(a=>Math.floor(a/e)),c=n.map((a,i)=>Math.floor(a/e)-r[i]+1),s=new Uint8Array(c[0]*c[1]*c[2]),l=(a,i,h)=>{let u=Math.floor(a/e)-r[0],f=Math.floor(i/e)-r[1],d=Math.floor(h/e)-r[2];return u<0||f<0||d<0||u>=c[0]||f>=c[1]||d>=c[2]?-1:(d*c[1]+f)*c[0]+u};return t.forEach(({positions:a,indices:i})=>{for(let h=0;h<i.length;h+=3){let[u,f,d]=[i[h]*3,i[h+1]*3,i[h+2]*3];s[l(a[u],a[u+1],a[u+2])]=1,s[l((a[u]+a[f]+a[d])/3,(a[u+1]+a[f+1]+a[d+1])/3,(a[u+2]+a[f+2]+a[d+2])/3)]=1}}),{size:e,isFull:(a,i,h)=>s[l(a,i,h)]===1}}function Ee({positions:t,normals:e},{size:o,isFull:n},{face:r=1,rays:c=40,reach:s=14,ground:l=-1/0}={}){let a=new Float32Array(t.length/3),i=Array.from({length:c},(h,u)=>{let f=1-2*(u+.5)/c,d=u*2.39996;return[Math.cos(d)*Math.sqrt(1-f*f),f,Math.sin(d)*Math.sqrt(1-f*f)]});for(let h=0;h<a.length;h++){let[u,f,d]=[e[h*3]*r,e[h*3+1]*r,e[h*3+2]*r],[x,y,A]=[t[h*3]+u*o*1.9,t[h*3+1]+f*o*1.9,t[h*3+2]+d*o*1.9],w=0,I=0;for(let E=0;E<c;E++){let[v,D,F]=i[E],S=v*u+D*f+F*d;if(S>.05){let H=1;for(let J=0;J<s;J++){let P=J*o*.8;if(y+D*P<l||n(x+v*P,y+D*P,A+F*P)){H=Math.pow(J/s,1.5);break}}I+=S,w+=S*H}}a[h]=I?w/I:1}return a}var ea=(t,e)=>e.map(o=>Math.max(t,((t*(2.0404*o-.3324)-4.7951*o+.6417)*t+2.7552*o+.6903)*t));var hn=(t,e,o)=>{if(o<=0)return Math.min(t,e);let n=Math.max(o-Math.abs(t-e),0)/o;return Math.min(t,e)-n*n*o*.25},aa=(t,e,o)=>{let n=Math.min(1,Math.max(0,(o-t)/(e-t)));return n*n*(3-2*n)};function Bs([t,e,o]){let[n,r,c,s,l,a]=[Math.cos(t),Math.sin(t),Math.cos(e),Math.sin(e),Math.cos(o),Math.sin(o)];return[l*c,l*s*r-a*n,l*s*n+a*r,a*c,a*s*r+l*n,a*s*n-l*r,-s,c*r,c*n]}function Ae(t,e,o){let n=Math.imul(t,374761393)+Math.imul(e,668265263)+Math.imul(o,1274126177);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function N0(t,e,o){let n=Math.floor(t),r=Math.floor(e),c=Math.floor(o),s=t-n,l=e-r,a=o-c,i=s*s*(3-2*s),h=l*l*(3-2*l),u=a*a*(3-2*a),f=(x,y,A)=>x+(y-x)*A,d=x=>f(f(Ae(n,r,x),Ae(n+1,r,x),i),f(Ae(n,r+1,x),Ae(n+1,r+1,x),i),h);return f(d(c),d(c+1),u)*2-1}function na(t){let e={...t,k:t.k??.03,bone:t.bone??0,material:t.material??0,own:t.material!==void 0};if(t.kind==="ellipsoid"||t.kind==="box"){let[o,n,r]=t.r,c=t.turn?Bs(t.turn):null,s=t.kind==="box"?Math.hypot(o,n,r):Math.max(o,n,r),l=t.kind==="box"?Math.min(t.round??.004,o,n,r):0;Object.assign(e,{cx:t.at[0],cy:t.at[1],cz:t.at[2],rx:o-l,ry:n-l,rz:r-l,round:l,m:c?[c[0],c[3],c[6],c[1],c[4],c[7],c[2],c[5],c[8]]:null,box:[t.at[0]-s,t.at[1]-s,t.at[2]-s,t.at[0]+s,t.at[1]+s,t.at[2]+s]}),t.kind==="ellipsoid"&&Object.assign(e,{rx:o,ry:n,rz:r})}else{let[o,n,r]=t.a,[c,s,l]=t.b,[a,i]=t.r,h=c-o,u=s-n,f=l-r,d=h*h+u*u+f*f,x=a-i;Object.assign(e,{ax:o,ay:n,az:r,bax:h,bay:u,baz:f,l2:d,rr:x,a2:d-x*x,il2:1/d,r1:a,r2:i,box:[Math.min(o-a,c-i),Math.min(n-a,s-i),Math.min(r-a,l-i),Math.max(o+a,c+i),Math.max(n+a,s+i),Math.max(r+a,l+i)]})}return e}function To(t,e,o,n){if(t.kind==="ellipsoid"||t.kind==="box"){let A=e-t.cx,w=o-t.cy,I=n-t.cz;if(t.m){let N=t.m,_=N[0]*A+N[1]*w+N[2]*I,Y=N[3]*A+N[4]*w+N[5]*I,W=N[6]*A+N[7]*w+N[8]*I;A=_,w=Y,I=W}if(t.kind==="box"){let N=Math.abs(A)-t.rx,_=Math.abs(w)-t.ry,Y=Math.abs(I)-t.rz,W=Math.max(N,0),T=Math.max(_,0),U=Math.max(Y,0);return Math.sqrt(W*W+T*T+U*U)+Math.min(Math.max(N,_,Y),0)-t.round}let E=A/t.rx,v=w/t.ry,D=I/t.rz,F=Math.sqrt(E*E+v*v+D*D),S=E/t.rx,H=v/t.ry,J=D/t.rz,P=Math.sqrt(S*S+H*H+J*J);return P>1e-12?F*(F-1)/P:-Math.min(t.rx,t.ry,t.rz)}let r=e-t.ax,c=o-t.ay,s=n-t.az,l=r*t.bax+c*t.bay+s*t.baz,a=l-t.l2,i=r*t.l2-t.bax*l,h=c*t.l2-t.bay*l,u=s*t.l2-t.baz*l,f=i*i+h*h+u*u,d=l*l*t.l2,x=a*a*t.l2,y=Math.sign(t.rr)*t.rr*t.rr*f;return Math.sign(a)*t.a2*x>y?Math.sqrt(f+x)*t.il2-t.r2:Math.sign(l)*t.a2*d<y?Math.sqrt(f+d)*t.il2-t.r1:(Math.sqrt(f*t.a2*t.il2)+l*t.rr)*t.il2-t.r1}function sa(t,e,o,n,r=0){let c=t.grain??70;return To(t,e,o,n)-r+(t.ragged?t.ragged*(N0(e*c,o*c,n*c)+.5*N0(e*c*2.3+7.1,o*c*2.3+1.3,n*c*2.3+4.7)):0)}function Ts(t,e,o,n,r=0){let c=t.soft??.003;return 1-aa(-c,c,sa(t,e,o,n,r))}function ft({shapes:t,paints:e=[],step:o=.012,skeleton:n=null}){let r=C=>C.layer??(C.cut?1:0),c=t.map(na).sort((C,L)=>r(C)-r(L)),s=e.map(na),l=s.filter(C=>C.raise).map(C=>{let L=(C.soft??.003)+1.5*(C.ragged??0)+C.raise+2*o;return{p:C,box:C.box.map((k,q)=>k+(q<3?-L:L))}}),a=new Int8Array(16).fill(-1),i=new Float64Array(16).fill(.03),h=o,u=3*h,f=[1/0,1/0,1/0],d=[-1/0,-1/0,-1/0];n&&n.forEach(([C,L,,k])=>{a[C]=L,i[C]=k??.03});let x=C=>n?C.bone:0,y=(C,L)=>n?a[C]===L||a[L]===C:C!==L,A=C=>Math.max(C.k,n?i[C.bone]:0);c.forEach(C=>{C.group=x(C);for(let L=0;L<3;L++)f[L]=Math.min(f[L],C.box[L]-A(C)),d[L]=Math.max(d[L],C.box[L+3]+A(C))});let w=f.map(C=>C-u),I=Math.ceil((d[0]-f[0]+2*u)/h)+1,E=Math.ceil((d[1]-f[1]+2*u)/h)+1,v=Math.ceil((d[2]-f[2]+2*u)/h)+1,D=6,F=Math.ceil(I/D),S=Math.ceil(E/D),H=Math.ceil(v/D),J=new Array(F*S*H),P=D*h;for(let C=0;C<H;C++)for(let L=0;L<S;L++)for(let k=0;k<F;k++){let q=w[0]+k*P-h,y0=w[1]+L*P-h,H0=w[2]+C*P-h,b0=q+P+2*h,i0=y0+P+2*h,u0=H0+P+2*h,o0=[];c.forEach((B0,it)=>{let K0=A(B0)+2*h;B0.box[0]-K0<b0&&B0.box[3]+K0>q&&B0.box[1]-K0<i0&&B0.box[4]+K0>y0&&B0.box[2]-K0<u0&&B0.box[5]+K0>H0&&o0.push(it)}),J[k+F*(L+S*C)]=o0}let N=(C,L,k)=>{let q=Math.min(F-1,Math.max(0,Math.floor((C-w[0])/P))),y0=Math.min(S-1,Math.max(0,Math.floor((L-w[1])/P))),H0=Math.min(H-1,Math.max(0,Math.floor((k-w[2])/P)));return J[q+F*(y0+S*H0)]},_=new Float64Array(16),Y=(C,L,k,q)=>{let y0=0;for(let i0=0;i0<q.length;i0++){let u0=c[q[i0]],o0=u0.group,B0=1<<o0;y0&B0?u0.cut?_[o0]=-hn(-_[o0],To(u0,C,L,k),u0.k):_[o0]=hn(_[o0],To(u0,C,L,k),u0.k):u0.cut||(_[o0]=To(u0,C,L,k),y0|=B0)}let H0=1e9,b0=0;for(let i0=0;i0<16;i0++)y0&1<<i0&&_[i0]<H0&&(H0=_[i0],b0=i0);if(n)for(let i0=1;i0<16;i0++){let u0=a[i0];u0>0&&y0&1<<i0&&y0&1<<u0&&(H0=Math.min(H0,hn(_[i0],_[u0],i[i0])))}for(let i0=0;i0<l.length;i0++){let{p:u0,box:o0}=l[i0];C>o0[0]&&C<o0[3]&&L>o0[1]&&L<o0[4]&&k>o0[2]&&k<o0[5]&&(!u0.bones||u0.bones.includes(b0))&&(H0-=u0.raise*Ts(u0,C,L,k))}return H0},W=(C,L,k)=>Y(C,L,k,N(C,L,k)),T=new Float32Array(I*E*v),U=(C,L,k)=>C+I*(L+E*k);for(let C=0;C<v;C++)for(let L=0;L<E;L++)for(let k=0;k<I;k++){let q=J[Math.min(F-1,Math.floor(k/D))+F*(Math.min(S-1,Math.floor(L/D))+S*Math.min(H-1,Math.floor(C/D)))];T[U(k,L,C)]=q.length?Y(w[0]+k*h,w[1]+L*h,w[2]+C*h,q):P}let a0=new Int32Array((I-1)*(E-1)*(v-1)).fill(-1),Q=(C,L,k)=>C+(I-1)*(L+(E-1)*k),l0=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],M0=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],m0=new Float64Array(8),E0=[];for(let C=0;C<v-1;C++)for(let L=0;L<E-1;L++)for(let k=0;k<I-1;k++){let q=0;for(let u0=0;u0<8;u0++)m0[u0]=T[U(k+l0[u0][0],L+l0[u0][1],C+l0[u0][2])],q+=m0[u0]<0?1:0;if(q===0||q===8)continue;let y0=0,H0=0,b0=0,i0=0;for(let u0=0;u0<12;u0++){let[o0,B0]=M0[u0];if(m0[o0]<0!=m0[B0]<0){let it=m0[o0]/(m0[o0]-m0[B0]);y0+=l0[o0][0]+(l0[B0][0]-l0[o0][0])*it,H0+=l0[o0][1]+(l0[B0][1]-l0[o0][1])*it,b0+=l0[o0][2]+(l0[B0][2]-l0[o0][2])*it,i0+=1}}a0[Q(k,L,C)]=E0.length/3,E0.push(w[0]+(k+y0/i0)*h,w[1]+(L+H0/i0)*h,w[2]+(C+b0/i0)*h)}let W0=[],A0=(C,L,k,q,y0,H0,b0)=>{if(C<0||L<0||k<0||q<0)return;let i0=mt=>[E0[mt*3],E0[mt*3+1],E0[mt*3+2]],[u0,o0,B0,it]=[i0(C),i0(L),i0(k),i0(q)],K0=[B0[0]-u0[0],B0[1]-u0[1],B0[2]-u0[2]],d0=[it[0]-o0[0],it[1]-o0[1],it[2]-o0[2]],k0=[K0[1]*d0[2]-K0[2]*d0[1],K0[2]*d0[0]-K0[0]*d0[2],K0[0]*d0[1]-K0[1]*d0[0]];k0[0]*y0+k0[1]*H0+k0[2]*b0>=0?W0.push(C,L,k,C,k,q):W0.push(C,k,L,C,q,k)};for(let C=0;C<v;C++)for(let L=0;L<E;L++)for(let k=0;k<I;k++){let q=T[U(k,L,C)];if(k<I-1&&L>0&&C>0&&L<E-1&&C<v-1&&q<0!=T[U(k+1,L,C)]<0){let y0=q<0?1:-1;A0(a0[Q(k,L-1,C-1)],a0[Q(k,L,C-1)],a0[Q(k,L,C)],a0[Q(k,L-1,C)],y0,0,0)}if(L<E-1&&k>0&&C>0&&k<I-1&&C<v-1&&q<0!=T[U(k,L+1,C)]<0){let y0=q<0?1:-1;A0(a0[Q(k-1,L,C-1)],a0[Q(k,L,C-1)],a0[Q(k,L,C)],a0[Q(k-1,L,C)],0,y0,0)}if(C<v-1&&k>0&&L>0&&k<I-1&&L<E-1&&q<0!=T[U(k,L,C+1)]<0){let y0=q<0?1:-1;A0(a0[Q(k-1,L-1,C)],a0[Q(k,L-1,C)],a0[Q(k,L,C)],a0[Q(k-1,L,C)],0,0,y0)}}let D0=E0.length/3,s0=new Float32Array(D0*3),q0=new Float32Array(D0*3),g0=new Float32Array(D0*4),ct=new Uint8Array(D0),w0=new Uint8Array(D0),r0=new Float32Array(D0),v0=h*.5;for(let C=0;C<D0;C++){let L=E0[C*3],k=E0[C*3+1],q=E0[C*3+2];for(let j0=0;j0<2;j0++){let z0=N(L,k,q),V0=Y(L,k,q,z0),Xt=(Y(L+v0,k,q,z0)-Y(L-v0,k,q,z0))/(2*v0),Ct=(Y(L,k+v0,q,z0)-Y(L,k-v0,q,z0))/(2*v0),ho=(Y(L,k,q+v0,z0)-Y(L,k,q-v0,z0))/(2*v0),Do=Xt*Xt+Ct*Ct+ho*ho;if(Do>1e-12&&Math.abs(V0)<2*h){let Wo=V0/Math.max(Do,Math.abs(V0)*Math.sqrt(Do)/h);L-=Wo*Xt,k-=Wo*Ct,q-=Wo*ho}}let y0=N(L,k,q),H0=W(L+v0,k,q)-W(L-v0,k,q),b0=W(L,k+v0,q)-W(L,k-v0,q),i0=W(L,k,q+v0)-W(L,k,q-v0),u0=Math.sqrt(H0*H0+b0*b0+i0*i0)||1;s0[C*3]=L,s0[C*3+1]=k,s0[C*3+2]=q,q0[C*3]=H0/u0,q0[C*3+1]=b0/u0,q0[C*3+2]=i0/u0;let o0=-1,B0=1/0,it=-1,K0=1/0;for(let j0=0;j0<y0.length;j0++){let z0=c[y0[j0]],V0=To(z0,L,k,q);z0.cut?z0.own&&Math.abs(V0)<K0&&(K0=Math.abs(V0),it=y0[j0]):V0<B0&&(B0=V0,o0=y0[j0])}let d0=o0>=0?c[o0]:c[0],k0=-1,mt=1/0;for(let j0=0;j0<y0.length;j0++){let z0=c[y0[j0]];if(!z0.cut&&z0.bone!==d0.bone&&y(z0.bone,d0.bone)){let V0=To(z0,L,k,q);V0<mt&&(mt=V0,k0=y0[j0])}}let Jt=it>=0&&K0<Math.abs(B0)?c[it].material:d0.material,zt=Jt,gt=0;for(let j0=0;j0<s.length;j0++){let z0=s[j0];if(z0.bones&&!z0.bones.includes(d0.bone))continue;let V0=z0.soft??.003,Xt=sa(z0,L,k,q,z0.raise?2*V0:0),Ct=1-aa(-V0,V0,Xt);if(Ct<=0){Jt===zt&&Xt<V0+2.5*h&&(zt=z0.material);continue}Jt===zt&&(gt=0),z0.material===zt&&Jt!==zt?gt+=(1-gt)*Ct:z0.material===Jt?gt*=1-Ct:Ct>=gt&&(gt>.5&&(Jt=zt),zt=z0.material,gt=Ct)}gt<=.002&&(gt=0);let wt=d0.bone,ko=k0>=0?c[k0].bone:wt,$t=a[ko]===wt?ko:wt,fo=Math.max(n?i[$t]*1.5:d0.k,.03),Co=k0>=0?Math.min(1,Math.max(0,(mt-B0)/fo)):1;g0[C*4]=wt+16*ko,g0[C*4+2]=.5*(1-Co*Co*(3-2*Co)),ct[C]=Jt,w0[C]=zt,r0[C]=gt}zs(W0,ct,w0,r0);for(let C=0;C<D0;C++)g0[C*4+1]=ct[C]+16*w0[C],g0[C*4+3]=1-r0[C];return{positions:s0,normals:q0,indices:D0>65535?new Uint32Array(W0):new Uint16Array(W0),extra:g0}}function zs(t,e,o,n){let r=(i,h)=>e[i]===h&&n[i]<.999||o[i]===h&&n[i]>.001,c=new Map,s=(i,h)=>{let u=i*256+h;c.set(u,(c.get(u)||0)+1)};for(let i=0;i<t.length;i+=3){let h=[];for(let u=0;u<3;u++){let f=t[i+u];[e[f],o[f]].forEach(d=>{r(f,d)&&!h.includes(d)&&h.push(d)})}if(h.length===2){let u=Math.min(h[0],h[1])*16+Math.max(h[0],h[1]);for(let f=0;f<3;f++)s(t[i+f],u)}}let l=new Map;c.forEach((i,h)=>{let u=Math.floor(h/256),f=h%256,d=f>>4,x=f&15;[e[u],o[u]].every(A=>!r(u,A)||A===d||A===x)&&i>(l.get(u)||[0])[0]&&l.set(u,[i,d,x])}),l.forEach(([,i,h],u)=>{let f=(o[u]===h?n[u]:0)+(e[u]===h?1-n[u]:0);e[u]=i,o[u]=h,n[u]=Math.min(1,f)});let a=(i,h)=>(n[h]>=.999||e[h]===e[i])&&(n[h]<=.001||o[h]===o[i]);for(let i=0;i<t.length;i+=3){let[h,u,f]=[t[i],t[i+1],t[i+2]];a(f,h)&&a(f,u)||(a(h,u)&&a(h,f)?(t[i]=u,t[i+1]=f,t[i+2]=h):a(u,h)&&a(u,f)&&(t[i]=f,t[i+1]=h,t[i+2]=u))}}function ra(t,[e,o,n],[r,c,s],l=.01){let a=t.positions,i=null,h=-1/0;for(let u=0;u<a.length;u+=3){let f=a[u]-e,d=a[u+1]-o,x=a[u+2]-n,y=f*r+d*c+x*s,A=f-y*r,w=d-y*c,I=x-y*s;A*A+w*w+I*I<l*l&&y>h&&(h=y,i=[e+y*r,o+y*c,n+y*s])}return i}function Gt(t){let e=t.reduce((s,l)=>s+l.positions.length/3,0),o=new(e>65535?Uint32Array:Uint16Array)(t.reduce((s,l)=>s+l.indices.length,0)),n=(s,l,a)=>{if(!t.some(u=>u[s]))return null;let i=new Float32Array(e*l).fill(a),h=0;return t.forEach(u=>{u[s]&&i.set(u[s],h*l),h+=u.positions.length/3}),i},r=0,c=0;return t.forEach(s=>{for(let l=0;l<s.indices.length;l++)o[c+l]=s.indices[l]+r;r+=s.positions.length/3,c+=s.indices.length}),{positions:n("positions",3,0),normals:n("normals",3,0),indices:o,extra:n("extra",t[0].extra.length/(t[0].positions.length/3),0),skin:n("skin",4,1),flow:n("flow",3,0),open:n("open",1,1)}}var $o=.4,zo=.02,nt=1024,Ls=[[-.01,1,1.5,.14,.0034],[-.002,.6,1.2,.19,.0046],[.008,.32,.98,.23,.0056],[.034,.18,.8,.255,.0056],[.084,.26,.7,.225,.0048],[.142,.36,.64,.17,.0039],[.2,.42,.6,.115,.0031],[.252,.44,.56,.07,.0024]],ca=.0025,un=160;function Ss(t){let e=Kn(t),o=[],n=.004,r=new Uint16Array(un*un),c=[[],[],[],[]],s=0;function l([u,f,d,x,y,A,w,I]){let E=Math.max(3,Math.round(y/n)),v=[99,13,6.5,99][w],D=++s,F=w?P=>1-.97*P:P=>(.55+.45*Math.exp(-P*6))*(1-.72*P),S=v*(.7+.6*e()),H=e()<.5?1:-1,J=d;for(let P=0;P<E;P++){let N=P/E;J+=(A(N)-J)*.14+e.normal()*(w?.04:.006);let _=u+Math.sin(J)*n,Y=f+Math.cos(J)*n,W=x*F(N),T=Math.floor((Y+zo)/ca)*un+Math.floor((_+$o/2)/ca),U=r[T];if(o.push(u,f,_,Y,W,x*F((P+1)/E)),w>1&&U&&U!==D&&(U!==I||P>5))return;if(r[T]=r[T]||D,u=_,f=Y,w&&w<3&&P>S){let a0=H*(.75+.35*e()),Q=J;c[w+1].push([u,f,J+a0,W*(w===1?.46:.6),(w===1?.13:.06)*(.6+.8*e())*(1-.4*N),l0=>Q+a0*(1-.35*l0),w+1,D]),J-=H*.13,H=-H,S=P+v*(.7+.6*e())}}}l([0,-zo,0,.0125,.37,u=>.05*Math.sin(u*5),0,0]);let a=o.slice(),i=u=>a[Math.min(a.length-6,6*Math.max(0,Math.round((u+zo)/n)))];[1,-1].forEach(u=>{Ls.forEach(([f,d,x,y,A])=>{let w=f+(u<0?.015:0)+.006*e(),I=.92+.16*e();c[1].push([i(w)+u*.002,w,u*d,A,y*(.92+.16*e()),E=>u*(d+(x*I-d)*E),1,1])})});let h=0;return c.forEach((u,f)=>{h=f===3?o.length/6:h;for(let d=0;d<u.length;d++)l(u[d])}),{strokes:new Float32Array(o),coarse:h}}var dn=`
const float PIECE = ${$o.toFixed(3)};
const float BELOW = ${zo.toFixed(3)};
`,Ps=`${Kt}
in vec2 vUv;
layout(location = 0) out vec4 outColor;
uniform float uHead;
${dn}
vec2 hash22(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.xx + q.yz) * q.zy);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash22(i).x, hash22(i + vec2(1.0, 0.0)).x, u.x), mix(hash22(i + vec2(0.0, 1.0)).x, hash22(i + 1.0).x, u.x), u.y) * 2.0 - 1.0;
}

// How far a point is from the border of its cell, in a mosaic of irregular cells (Quilez's second pass finds the
// distance to the borders themselves).
float border(vec2 p) {
  vec2 n = floor(p);
  vec2 f = fract(p);
  vec2 mg = vec2(0.0);
  vec2 mr = vec2(0.0);
  float md = 8.0;

  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 r = g + hash22(n + g) - f;
      float d = dot(r, r);

      if (d < md) {
        md = d;
        mr = r;
        mg = g;
      }
    }
  }

  md = 8.0;

  for (int j = -2; j <= 2; j++) {
    for (int i = -2; i <= 2; i++) {
      vec2 g = mg + vec2(float(i), float(j));
      vec2 r = g + hash22(n + g) - f;

      if (dot(mr - r, mr - r) > 1e-5) {
        md = min(md, dot(0.5 * (mr + r), normalize(r - mr)));
      }
    }
  }

  return md;
}

void main() {
  vec2 p = vec2((vUv.x - 0.5) * PIECE, vUv.y * PIECE - BELOW);
  // Folds that fan out from the stalk: long along the veins, short across them.
  float r = length(p + vec2(0.0, 0.07));
  float a = atan(p.x, p.y + 0.07);
  float bend = noise(p * 11.0) * 0.12;
  float broad = noise(vec2(a * 8.0 + bend * 6.0, r * 10.0));
  float narrow = noise(vec2(a * 19.0 + bend * 9.0 + 5.0, r * 15.0));
  float creases = noise(vec2(a * 40.0 + bend * 24.0 + 9.0, r * 24.0));
  float wrinkles = 1.0 - 2.0 * abs(noise(vec2(a * 62.0 + bend * 40.0 + 2.0, r * 38.0)));
  // The net, its cells of a centimetre and a half and, fainter, of a third of that; the leaf bulges between.
  vec2 q = p + 0.004 * vec2(noise(p * 60.0), noise(p * 60.0 + 7.0));
  float d = border(q / 0.0155) * 15.5;
  float e = border(q / 0.0056 + 3.0) * 5.6;
  float net = exp(-d * d / mix(0.42, 0.16, uHead));
  float fine = exp(-e * e / 0.05);
  float quilt = 1.0 - exp(-d / 2.2);
  float grain = noise(p * 420.0) * 0.5 + noise(p * 900.0) * 0.5;
  float open = smoothstep(0.02, 0.12, r);
  float leaf = uHead > 0.5
    ? (1.9 * broad + 1.7 * narrow + (0.95 * creases + 0.36 * wrinkles) * smoothstep(-0.45, 0.35, noise(p * 15.0 + 3.0))) * open + 0.1 * quilt
      + 0.03 * grain + 0.9 * noise(p * 21.0)
    : (1.1 * broad + 0.6 * narrow) * open + 0.8 * quilt + 0.16 * (1.0 - fine) + 0.05 * grain + 1.1 * noise(p * 24.0);

  net *= mix(1.0, 0.3, uHead);
  fine *= mix(1.0, 0.15, uHead);
  outColor = vec4(0.5 + leaf / 12.0, (0.32 * net + 0.08 * fine) / 12.0, mix(0.86, 0.72, uHead) * net + 0.3 * fine * (1.0 - net), 1.0);
}
`,Hs=`${Kt}
layout(location = 0) in vec4 aEnds;
layout(location = 1) in vec2 aWidths;
out vec2 vPoint;
flat out vec4 vEnds;
flat out vec2 vWidths;
${dn}
void main() {
  vec2 corner = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1)) * 2.0 - 1.0;
  vec2 along = normalize(aEnds.zw - aEnds.xy);
  float reach = max(aWidths.x, aWidths.y) * 2.6 + 0.0004;
  vec2 p = mix(aEnds.xy, aEnds.zw, corner.x * 0.5 + 0.5) + along * corner.x * reach + vec2(-along.y, along.x) * corner.y * reach;

  vPoint = p;
  vEnds = aEnds;
  vWidths = aWidths;
  gl_Position = vec4(p.x / PIECE * 2.0, (p.y + BELOW) / PIECE * 2.0 - 1.0, 0.0, 1.0);
}
`,Gs=`${Kt}
in vec2 vPoint;
flat in vec4 vEnds;
flat in vec2 vWidths;
layout(location = 0) out vec4 outColor;

void main() {
  vec2 axis = vEnds.zw - vEnds.xy;
  float t = clamp(dot(vPoint - vEnds.xy, axis) / dot(axis, axis), 0.0, 1.0);
  float radius = 0.5 * mix(vWidths.x, vWidths.y, t);
  float d = length(vPoint - vEnds.xy - axis * t) / radius;
  // A round ridge, standing on a broad low one.
  float ridge = exp(-d * d * 1.1) * 0.8 + exp(-d * d * 0.12) * 0.34;

  outColor = vec4(0.0, min(1.0, ridge * radius * 1000.0 * 0.62 / 12.0), smoothstep(1.35, 0.7, d) * smoothstep(0.0, 0.0005, radius) * 0.96, 1.0);
}
`,Rs=`${Kt}
in vec2 vUv;
layout(location = 0) out vec4 outColor;
uniform sampler2D uHeights;
${dn}
float height(vec2 uv) {
  vec3 h = textureLod(uHeights, uv, 0.0).rgb;
  return (mix((h.r - 0.5), 0.0, 0.6 * h.b) + h.g) * 12.0;
}

void main() {
  vec2 e = 1.0 / vec2(${2*nt}.0, ${nt}.0);
  float texel = PIECE * 1000.0 / ${nt}.0;
  vec2 slope = vec2(height(vUv + vec2(e.x, 0.0)) - height(vUv - vec2(e.x, 0.0)), height(vUv + vec2(0.0, e.y)) - height(vUv - vec2(0.0, e.y))) / (2.0 * texel);
  vec3 h = textureLod(uHeights, vUv, 0.0).rgb;

  outColor = vec4(clamp(slope * 0.5 + 0.5, 0.0, 1.0), h.b, h.r);
}
`;function ia(t,e=3){let{gl:o,caps:n}=t,{strokes:r,coarse:c}=Ss(e),s=qt(o,n.floatTargets?{width:2*nt,height:nt,internalFormat:o.RGBA16F,format:o.RGBA,type:o.HALF_FLOAT,filter:o.NEAREST}:{width:2*nt,height:nt,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,filter:o.NEAREST}),l=qt(o,{width:2*nt,height:nt,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,filter:o.LINEAR_MIPMAP_LINEAR}),a=[Bo(o,s),Bo(o,l)],i=Wt(o,o.ARRAY_BUFFER,r),h=Un(o,[{buffer:i,location:0,size:4,stride:24,offset:0,divisor:1},{buffer:i,location:1,size:2,stride:24,offset:16,divisor:1}]),u=o.createVertexArray(),f=[vo(o,Vo,Ps),vo(o,Hs,Gs),vo(o,Vo,Rs,{uHeights:15})].map(x=>jo(o,x)),d=o.getExtension("EXT_texture_filter_anisotropic");return o.disable(o.DEPTH_TEST),o.disable(o.CULL_FACE),o.disable(o.BLEND),o.bindFramebuffer(o.FRAMEBUFFER,a[0]),[1,0].forEach((x,y)=>{o.viewport(y*nt,0,nt,nt),o.useProgram(f[0].program),o.uniform1f(f[0].uniforms.uHead,x),o.bindVertexArray(u),o.drawArrays(o.TRIANGLES,0,3)}),o.enable(o.BLEND),o.blendEquation(o.MAX),o.useProgram(f[1].program),o.bindVertexArray(h),[c,r.length/6].forEach((x,y)=>{o.viewport(y*nt,0,nt,nt),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,x)}),o.blendEquation(o.FUNC_ADD),o.disable(o.BLEND),o.viewport(0,0,2*nt,nt),o.bindFramebuffer(o.FRAMEBUFFER,a[1]),o.useProgram(f[2].program),o.activeTexture(o.TEXTURE15),o.bindTexture(o.TEXTURE_2D,s),o.bindVertexArray(u),o.drawArrays(o.TRIANGLES,0,3),o.bindTexture(o.TEXTURE_2D,l),o.generateMipmap(o.TEXTURE_2D),d&&o.texParameterf(o.TEXTURE_2D,d.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,o.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),o.bindTexture(o.TEXTURE_2D,null),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindVertexArray(null),a.forEach(x=>o.deleteFramebuffer(x)),f.forEach(x=>o.deleteProgram(x.program)),o.deleteVertexArray(h),o.deleteVertexArray(u),o.deleteBuffer(i),o.deleteTexture(s),o.enable(o.DEPTH_TEST),o.enable(o.CULL_FACE),l}var b1=2*Math.PI,Zt=[0,.131,0],Po=.117,pn=1.07,So=.2,vn=[[.02,.245,.085,.066],[-.07,.19,.095,.062],[.075,.175,.09,.066],[0,.16,.085,.074],[-.05,.255,0,.092],[.075,.235,-.02,.098],[-.01,.215,-.075,.118]],to=(t,e,o)=>{let n=Math.min(1,Math.max(0,(o-t)/(e-t)));return n*n*(3-2*n)},Lo=(t,e,o=1)=>[t[0]+e[0]*o,t[1]+e[1]*o,t[2]+e[2]*o],Xo=t=>{let e=Math.hypot(t[0],t[1],t[2])||1;return[t[0]/e,t[1]/e,t[2]/e]},la=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],_s=([t,e,o])=>.075*(Math.sin(t*7+1.3)*Math.sin(e*6+.4)+.6*Math.sin(o*11+e*9));function ua({long:t,wide:e,at:o,roll:n=null,frill:r=[.05,.006],material:c,code:s,seed:l,mirrored:a=!1,cells:i=34}){let h=.55*t,u=Math.min(1,.36/t,.19/e),f=(v,D,F)=>{let S=Math.max(0,-D),H=1+.03*N0(F*2.6+l,l,0)+.018*N0(F*8+l,l,4);return[e*v*(1-.3*S*S)*H,(D>0?t-h:h)*D*(D>0?H:1)]},d=(v,D,F,S)=>{let J=Xo(Lo(o(v+.001,D),o(v-.001,D),-1)),P=Xo(Lo(o(v,D+.001),o(v,D-.001),-1));return[o(v,D),Xo(la(J,P)),Xo([0,1,2].map(N=>J[N]*F+P[N]*S))]},x=[],y=[];for(let v=0;v<=i;v++)for(let D=0;D<=i;D++){let[F,S]=[2*D/i-1,2*v/i-1],H=F*Math.sqrt(1-S*S/2),J=S*Math.sqrt(1-F*F/2),P=Math.hypot(H,J),N=P*(1+.32*(1-P)),[_,Y]=P>1e-6?[H/P,J/P]:[0,1],W=Math.atan2(_,Y),[T,U]=f(_,Y,W),a0=Math.hypot(T,U)||1,[Q,l0]=[T/a0,U/a0],M0=(1-N)*a0,m0=T*N,E0=h+U*N,W0=to(.12,.45,E0/t),A0=0;n&&(A0=Math.max(0,n[0]*(1+n[2]*N0(W*1.9+l,l*1.7,3))*W0*(n[3]?to(-.2,.5,n[3]*_):1)-M0));let[D0,s0,q0]=d(m0-Q*A0,E0-l0*A0,Q,l0);if(A0>0){let g0=A0/n[1];D0=Lo(Lo(D0,q0,Math.sin(g0)*n[1]),s0,(1-Math.cos(g0))*n[1]),s0=Lo([s0[0]*Math.cos(g0),s0[1]*Math.cos(g0),s0[2]*Math.cos(g0)],q0,-Math.sin(g0))}D0=Lo(D0,s0,Math.pow(1-to(0,r[0],M0),1.5)*r[1]*W0*(Math.sin(W*11+l*2.1)+.8*N0(W*5.5,l,9)+.45*Math.sin(W*27+l))),x.push(...D0),y.push((a?-m0:m0)*u/$o+.5,(E0*u+zo)/$o,M0,s)}let A=[],w=i+1;for(let v=0;v<i;v++)for(let D=0;D<i;D++){let F=v*w+D;A.push(F,F+1,F+w+1,F,F+w+1,F+w)}let I=new Float32Array(x.length);for(let v=0;v<x.length;v+=3)I.set(mn(x[v],x[v+1],x[v+2]),v),I[v+1]=I[v+1]>.01?I[v+1]:.01*Math.exp((I[v+1]-.01)/.01);let E=new Float32Array(I.length);for(let v=0;v<A.length;v+=3){let[D,F,S]=[A[v]*3,A[v+1]*3,A[v+2]*3],H=la([0,1,2].map(J=>I[F+J]-I[D+J]),[0,1,2].map(J=>I[S+J]-I[D+J]));[D,F,S].forEach(J=>H.forEach((P,N)=>{E[J+N]+=P}))}for(let v=0;v<E.length;v+=3)E.set(Xo(E.subarray(v,v+3)),v);return Fe({positions:I,normals:E,indices:A,skin:new Float32Array(y)},1,c)}function mn(t,e,o){let[n,r]=[Math.sin(So),Math.cos(So)];return[t,Zt[1]+(e-Zt[1])*r+o*n,o*r-(e-Zt[1])*n]}function Fe(t,e,o){let n=t.positions.length/3,r=new Float32Array(n*4);for(let c=0;c<n;c++)r.set([e*17,o*17,0,1],c*4);return{...t,extra:r}}var da=t=>Math.pow(t.reduce((e,o)=>e+Math.pow(Math.abs(o),2.35),0),-1/2.35);function fa(t,e,o,n,r){let[c,s]=[Math.sin(t),Math.cos(t)];return ua({long:o,wide:n,at:(a,i)=>{let h=.18+i/Po,u=a/Po,f=[Math.sin(h)*c,-Math.cos(h),Math.sin(h)*s],d=[Math.cos(u)*f[0]+Math.sin(u)*s,Math.cos(u)*f[1],Math.cos(u)*f[2]-Math.sin(u)*c],x=.0036*e+.0045*to(.02,.16,a)-.002*to(.04,.16,-a)+.003*to(.2,.31,i)+.0045*N0(d[0]*2.3+r,d[1]*2.3,d[2]*2.3),y=(Po-.012)*da(d)+x;return[Zt[0]+d[0]*y,Zt[1]+d[1]*y*pn,Zt[2]+d[2]*y]},roll:[.009,.007,.8],frill:[.02,.0015],material:0,code:e,seed:r,mirrored:e%2>0})}function Zo(t,e,{long:o=.34,wide:n=.17,hug:r=.1,...c}){let s=[],l=0;for(let i=0;i<=80;i++){let h=i/80*(e.length-1),u=Math.min(e.length-2,Math.floor(h)),f=h-u,d=[e[Math.max(0,u-1)],e[u],e[u+1],e[Math.min(e.length-1,u+2)]],x=[0,1].map(y=>.5*(2*d[1][y]+(d[2][y]-d[0][y])*f+(2*d[0][y]-5*d[1][y]+4*d[2][y]-d[3][y])*f*f+(3*d[1][y]-d[0][y]-3*d[2][y]+d[3][y])*f*f*f));l+=i?Math.hypot(x[0]-s[i-1][1],x[1]-s[i-1][2]):0,s.push([l,...x])}return ua({long:o,wide:n,at:(i,h)=>{let u=Math.max(0,h/o*l),f=1;for(;f<80&&s[f][0]<u;)f+=1;let[d,x]=[s[f-1],s[f]],y=(u-d[0])/(x[0]-d[0]),A=d[1]+(x[1]-d[1])*y,w=d[2]+(x[2]-d[2])*y,I=t+i/Math.max(.085,A),E=A*(1-r*(i/n)*(i/n))+.011*N0(i*13+c.seed,h*13,c.seed*3)+.0055*N0(i*31,h*24+c.seed,5);return[Math.sin(I)*E,w-.03*to(0,1,Math.abs(i)/n)*to(.05,.2,w)+.004,Math.cos(I)*E]},material:1,...c})}var Ns=.009;function ha(t,e){let o=Yo(e,Ns),[n,r]=[1,-1].map(c=>Ee(t,o,{face:c,ground:0}));return new Float32Array(n.length*3).map((c,s)=>{var l;return((l=[n,r,null][s%3])==null?void 0:l[Math.floor(s/3)])??0})}function Os(){let t=Dt(Po-.0125,40,24);for(let s=0;s<t.positions.length;s+=3){let l=da([0,1,2].map(a=>t.positions[s+a]/(Po-.0125)));t.positions.set(mn(t.positions[s]*l,Zt[1]+t.positions[s+1]*l*pn,t.positions[s+2]*l),s)}let e=Gt([Fe({...t,skin:new Float32Array(t.positions.length/3*4).map((s,l)=>[.62,.55,1,0][l%4])},1,0),...[2.75,-1.35,1.1,-2.7].map((s,l)=>fa(s,l,.35,.165,l*3.7+1)),fa(-.5,4,.31,.142,7.7)]),o=Gt([Zo(-2.65,[[.018,.02],[.088,.022],[.14,.062],[.165,.125],[.169,.192],[.156,.256],[.124,.31],[.084,.34]],{long:.45,wide:.185,hug:0,frill:[.045,.0052],code:5,seed:1.3,cells:50}),Zo(1.95,[[.018,.02],[.084,.026],[.128,.07],[.142,.13],[.14,.2],[.128,.265],[.108,.31]],{long:.38,wide:.205,roll:[.08,.017,.35,-1],frill:[.04,.004],code:6,seed:4.1,mirrored:!0,cells:50}),Zo(2.95,[[.018,.02],[.085,.004],[.15,.048],[.178,.12],[.187,.19],[.205,.24]],{long:.33,wide:.18,roll:[.022,.012,1],frill:[.045,.007],code:7,seed:8.6,cells:42}),Zo(-1.6,[[.018,.02],[.08,.004],[.121,.034],[.136,.08],[.141,.125]],{long:.21,wide:.125,hug:.04,roll:[.013,.008,1],frill:[.03,.004],code:8,seed:2.2,mirrored:!0}),Zo(1.62,[[.018,.02],[.08,0],[.12,.018],[.136,.045],[.144,.065]],{long:.185,wide:.14,hug:.02,roll:[.012,.008,1],frill:[.03,.005],code:9,seed:5.9})]);e.flow=ha(e,[o]),o.flow=ha(o,[o,e]);let n=vn.map(([s,l,a,i],h)=>{let u=Dt(1,26,16),f=u.positions.length/3,d=new Float32Array(f*4);for(let x=0;x<f;x++){let y=u.positions.subarray(x*3,x*3+3),A=i*(1+_s(y));d.set([h,0,0,20],x*4),u.normals.set([-y[0],-y[1],-y[2]],x*3),u.positions.set([s+y[0]*A,l+y[1]*A,a+y[2]*A],x*3)}for(let x=0;x<u.indices.length;x+=3)[u.indices[x],u.indices[x+1]]=[u.indices[x+1],u.indices[x]];return Fe({...u,skin:d,flow:new Float32Array(f*3).fill(1)},2,2)}),r=It([[0,.004],[.018,.003],[.022,.008],[.026,.03],[.03,.05],[0,.06]],20,.8),c=r.positions.length/3;for(let s=0;s<c*3;s+=3)r.positions.set(mn(...r.positions.subarray(s,s+3)),s);return Gt([e,o,...n,Fe({...r,skin:new Float32Array(c*4),flow:new Float32Array(c*3).fill(1)},1,3)])}var Us=`
uniform sampler2D uLeaf;

const vec4 BITE[${Ht}] = vec4[](${vn.map(t=>`vec4(${t.map(e=>e.toFixed(4)).join(", ")})`).join(", ")});
const vec3 HEAD = vec3(${Zt.map(t=>t.toFixed(4)).join(", ")});

float torn(vec3 d) {
  return 0.075 * (sin(d.x * 7.0 + 1.3) * sin(d.y * 6.0 + 0.4) + 0.6 * sin(d.z * 11.0 + d.y * 9.0));
}

// How far a point is outside the bites taken so far (negative within one), but for bite 'but'; the bites cut a leaf that
// stands off the head as if they were larger.
float bitten(vec3 p, float grown, int but) {
  float taken = uColor[15].r;
  float d = 1.0;

  for (int k = 0; k < ${Ht}; k++) {
    if (float(k) >= taken) {
      break;
    }

    if (k != but) {
      vec3 from = p - BITE[k].xyz;
      float l = length(from);

      d = min(d, l - (BITE[k].w * grown) * (1.0 + torn(from / max(l, 1e-4))) * min(1.0, taken - float(k)));
    }
  }

  return d;
}

float through;

void dress(inout vec3 n, inout vec4 colour, inout vec4 surface, inout vec2 detailed, inout float relief, inout float ao) {
  float taken = uColor[15].r;

  through = 0.0;

  if (vMaterial == 2) {
    // What a bite lays bare: only where there is a head to bite, and no other bite.
    vec3 q = (vLocal - HEAD) / vec3(1.0, ${pn.toFixed(3)}, 1.0);
    float r = length(q);

    if (vSkin.x >= taken || r > ${(Po-.006).toFixed(4)} || bitten(vLocal, 1.0, int(vSkin.x + 0.5)) < 0.0) {
      discard;
    }

    // Layer on layer of leaves, pale green outside and cream within, wavy, with a gap here and there, round the stalk,
    // which is white and sends out a rib into the leaves.
    vec3 up = vec3(0.0, ${Math.cos(So).toFixed(4)}, ${(-Math.sin(So)).toFixed(4)});
    float high = dot(vLocal - HEAD, up) + HEAD.y;
    float stalk = length(vLocal - HEAD - up * (high - HEAD.y)) - mix(0.021, 0.004, smoothstep(0.02, 0.17, high));
    float wave = noise3(vLocal * 42.0) * 0.011 + noise3(vLocal * 95.0) * 0.004;
    float layers = (r + wave) / 0.0068;
    float leaf = abs(fract(layers) - 0.5) * 2.0;
    float wide = fwidth(layers);
    float gap = smoothstep(0.72, 0.95, leaf) * (1.0 - smoothstep(0.35, 0.8, wide)) * step(0.0, stalk);
    float skinned = smoothstep(0.35, 0.72, leaf) * (1.0 - smoothstep(0.35, 0.8, wide));
    vec3 flesh = mix(vec3(0.86, 0.9, 0.56), vec3(0.62, 0.78, 0.26), smoothstep(0.045, 0.115, r));

    flesh = mix(flesh, flesh * vec3(0.62, 0.82, 0.36), skinned);
    colour.rgb = mix(flesh * mix(1.0, 0.3, gap), vec3(0.92, 0.94, 0.7), smoothstep(0.0025, -0.001, stalk));
    colour.a = 0.42;
    detailed.x = (1.0 - gap) * step(0.0, stalk);
    relief = 0.0012 * (1.0 - smoothstep(0.35, 0.8, wide));
    ao = mix(0.55, 1.0, smoothstep(0.05, 0.115, r));
    return;
  }

  if (vMaterial == 3) {
    float cut = 1.0 - smoothstep(0.012, 0.016, dot(vLocal - HEAD, vec3(0.0, ${Math.cos(So).toFixed(4)}, ${(-Math.sin(So)).toFixed(4)})) + HEAD.y);

    colour.rgb *= mix(vec3(1.0), vec3(0.5, 0.36, 0.2), cut);
    return;
  }

  vec3 p = vec3(uColor[15].g * vLocal.x - uColor[15].b * vLocal.z, vLocal.y, uColor[15].b * vLocal.x + uColor[15].g * vLocal.z);
  bool head = vMaterial == 0;
  float edge = taken > 0.0 ? bitten(p, head ? 1.0 : 1.32, -1) : 1.0;

  if (edge < 0.0) {
    discard;
  }

  // The leaf: its veins and its slopes in the texture, the outside raised where the inside is sunken.
  vec4 leaf = texture(uLeaf, vec2(clamp(vSkin.x, 0.004, 0.996) * 0.5 + (head ? 0.0 : 0.5), vSkin.y));
  vec2 slope = (leaf.xy - 0.5) * 2.0;
  bool inside = !gl_FrontFacing;
  vec3 dpdx = dFdx(vWorld);
  vec3 dpdy = dFdy(vWorld);
  vec3 r1 = cross(dpdy, n);
  vec3 r2 = cross(n, dpdx);
  float side = sign(dot(dpdx, r1));
  vec2 dx = dFdx(vSkin.xy);
  vec2 dy = dFdy(vSkin.xy);
  vec3 across = side * (dx.x * r1 + dy.x * r2);
  vec3 along = side * (dx.y * r1 + dy.y * r2);

  n = normalize(n - (inside ? -0.6 : head ? 1.25 : 1.1) * (slope.x * across / max(length(across), 1e-9) + slope.y * along / max(length(along), 1e-9)));

  float vein = leaf.z;
  float quilt = leaf.w - 0.5;
  // Every fold has a light and a dark side, however even the light on the leaf.
  float lit = clamp(1.0 + (inside ? -0.5 : 1.15) * dot(slope, vec2(0.5, -0.8)), 0.4, 1.8);
  float stalk = length(vec2((vSkin.x - 0.5) * 1.25, vSkin.y));
  float layer = fract(vSkin.w * 0.37);
  // Its own shade of green from leaf to leaf and from place to place.
  float mottled = noise3(vLocal * 45.0 + vSkin.w) * 0.4 + noise3(vLocal * 130.0) * 0.35 + noise3(vLocal * 330.0) * 0.25 - 0.5;
  float patches = noise3(vLocal * 17.0 + vSkin.w * 3.1);
  vec3 lamina;
  vec3 ribs;

  if (head) {
    lamina = mix(vec3(0.14, 0.36, 0.014), vec3(0.62, 1.12, 0.045), clamp(0.36 + (patches - 0.5) * 1.6 + quilt * 2.4 + 0.5 * smoothstep(0.85, 0.35, stalk), 0.0, 1.0));
    lamina = mix(lamina, vec3(0.95, 1.3, 0.16), smoothstep(0.34, 0.04, stalk));
    ribs = mix(vec3(0.78, 1.15, 0.12), vec3(1.1, 1.45, 0.3), smoothstep(0.7, 0.1, stalk));
    lamina *= exp(mottled * 0.9 + (layer - 0.5) * 0.12);
    vein *= mix(0.3, 1.0, smoothstep(0.6, 0.95, vein));
  } else if (inside) {
    lamina = mix(vec3(0.075, 0.225, 0.005), vec3(0.17, 0.43, 0.011), clamp(smoothstep(0.85, 0.3, stalk) * 0.6 + patches * 0.4 + quilt * 1.2, 0.0, 1.0));
    ribs = mix(vec3(0.58, 1.05, 0.06), vec3(0.85, 1.2, 0.18), smoothstep(0.6, 0.1, stalk));
    lamina *= exp(mottled * 1.2);
  } else {
    // (The outside of an old leaf: duller, its wax greyer.)
    lamina = mix(vec3(0.085, 0.16, 0.038), vec3(0.2, 0.34, 0.07), clamp(smoothstep(0.6, 0.1, stalk) + patches * 0.35 + quilt * 1.0, 0.0, 1.0));
    ribs = mix(vec3(0.32, 0.5, 0.14), vec3(0.7, 0.9, 0.28), smoothstep(0.6, 0.1, stalk));
    lamina *= exp(mottled * 1.0);
  }

  colour.rgb = mix(lamina * lit, ribs * mix(1.0, lit, 0.5), vein * 0.92);
  // Its cut edge is pale, and so is a torn one.
  colour.rgb = mix(colour.rgb, vec3(0.66, 0.84, 0.28), 0.8 * smoothstep(0.0016 + fwidth(vSkin.z), 0.0004, vSkin.z) * smoothstep(0.1, 0.3, vSkin.y));
  colour.rgb = mix(colour.rgb, vec3(0.78, 0.9, 0.42), smoothstep(0.0045, 0.0012, edge));
  colour.a = head ? 0.36 : inside ? 0.44 : 0.5;
  // Between the leaves it is dark, and what a leaf mirrors there is the next one, no sky.
  ao = inside ? vFlow.y : vFlow.x;
  colour.rgb *= head ? vec3(mix(0.45, 1.0, smoothstep(0.0, 0.55, ao))) : mix(vec3(0.2, 0.3, 0.16), vec3(1.0), smoothstep(0.08, 0.72, ao));
  mirrored = smoothstep(0.1, 1.0, ao) * (head ? 1.0 : inside ? 0.35 : 0.6);
  ao = max(ao, head ? 0.22 : 0.2);
  through = (head ? 0.0 : 0.85) * (1.0 - 0.45 * vein);
}

// Its wax mirrors the bright sky, broken up by its folds and veins; and the sun shines through a thin leaf that it
// reaches from behind, yellower than the light a leaf sends back.
vec3 finish(vec3 n, vec3 v, float shadow) {
  if (vMaterial > 1) {
    return vec3(0.0);
  }

  vec3 r = reflect(-v, n);
  float f = 0.04 + 0.96 * pow(1.0 - max(dot(n, v), 0.0), 5.0);
  vec3 above = vec3(uView[0][1], uView[1][1], uView[2][1]);
  vec3 right = vec3(uView[0][0], uView[1][0], uView[2][0]);
  float lamp = smoothstep(0.76, 1.0, dot(r, normalize(v * 0.72 + above * 0.55 - right * 0.1)));
  vec3 sky = irradiance(vec3(0.0, 1.0, 0.0)) / PI;
  vec3 light = sky * (smoothstep(-0.1, 0.9, r.y) * f * (vMaterial == 0 ? 0.7 : 0.25) + lamp * lamp * lamp * (vMaterial == 0 ? 0.55 : 0.16) * vFlow.x);

  return light + vec3(0.2, 0.36, 0.012) * through * max(dot(-n, uLightDir.xyz), 0.0) * uLightColor.rgb * uLightDir.w * 0.28;
}
`,ke={bites:vn.map(([t,e,o])=>[t,e,o]),create(t){let{gl:e}=t,o=null,n=ut(t,Os(),{twoSided:!0,skin:Us,coat:!0,samplers:{uLeaf:10},bind(){e.activeTexture(e.TEXTURE10),e.bindTexture(e.TEXTURE_2D,o)}}),{draw:r,gpu:c,scale:s}=n,l=[1,1,1],a=0;return n.skeleton([[1,0,[0,0,0]],[2,1,[0,0,0]]]),n.scale=(i,h,u)=>{l.splice(0,3,i,h,u),s(i,h,u)},n.gpu=()=>{c(),o=ia(t)},n.bite=(i,h=0)=>{a=i,n.material(15,{color:[i,Math.cos(h),Math.sin(h)]}),n.pose(2,0,h,0)},n.draw=i=>{if(i==="shadow"&&a>0){let h=a/Ht;s(l[0]*(1-.3*h),l[1]*(1-.66*h),l[2]*(1-.3*h)),r(i),s(...l)}else r(i)},n.bite(0),n},dress(t,e){let o=e?.9:1;t.material(0,{color:[o,o,o],roughness:.36}),t.material(1,{color:[o,o,o],roughness:.45}),t.material(2,{color:[o,o,o],roughness:.42}),t.material(3,{color:[.62*o,.72*o,.36*o],roughness:.6})}};var tt=Dt(1,22,14),ma=(t,e)=>It([[0,0],[t,0],[0,e]],16,1);var R=(t,e,o)=>[Ce(t,1,e),Ce(t,-1,o)];function Ce(t,e,o){let n=c=>[c[0]*e,c[1],c[2]],r={...t,bone:o??t.bone};return t.at&&(r.at=n(t.at),r.turn=t.turn?[t.turn[0],t.turn[1]*e,t.turn[2]*e]:void 0),t.a&&(r.a=n(t.a),r.b=n(t.b)),r}var B=(t,e,o,n,r,c)=>({kind:"ellipsoid",at:t,r:e,k:o,bone:n,material:r,turn:c}),$=(t,e,o,n,r,c)=>({kind:"cone",a:t,b:e,r:o,k:n,bone:r,material:c}),Y0=(t,e,o,n,r,c,s)=>({kind:"box",at:t,r:e,round:o,k:n,bone:r,material:c,turn:s}),O0=t=>({...t,cut:!0}),xn=t=>({...t,layer:2}),at=(t,e)=>({...t,...e}),pa=(t,e,o)=>[{...Ce(t,1),bones:e},{...Ce(t,-1),bones:o}],C0=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],T0=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],gn=(t,e,o)=>[t[0]+(e[0]-t[0])*o,t[1]+(e[1]-t[1])*o,t[2]+(e[2]-t[2])*o],De=t=>[-t[0],t[1],t[2]],Ho=t=>Pt(t.map(([e,o,[n,r]])=>[e,o,[n,r,0,1]]));function va(t,e,o,n,{white:r=-1,iris:c,pupil:s,irisSize:l=.5,bar:a=!1}){let i=Math.atan2(o[0],o[2]),u=[-Math.asin(o[1]),i,0],f=x=>C0(t,T0(o,e*x)),d=[[tt,{at:t,scale:e},[n,r>=0?r:c]]];return r>=0&&d.push([tt,{at:f(.93),scale:[e*l,e*l,e*.14],turn:u},[n,c]]),d.push([tt,{at:f(r>=0?1:.94),scale:a?[e*.62,e*.2,e*.1]:[e*l*.45,e*l*.45,e*.07],turn:u},[n,s]]),d}var te=1.8;function Ie([t,e,o],n,r){let c=[n-t*t*n,-e*t*n,-o*t*n],s=Math.hypot(...c),[l,a,i]=c.map(d=>d/s),h=[(e*i-o*a)*n,(o*l-t*i)*n,(t*a-e*l)*n],u=Math.cos(r),f=Math.sin(r);return[[t,e,o],[l*u+h[0]*f,a*u+h[1]*f,i*u+h[2]*f],[h[0]*u-l*f,h[1]*u-a*f,h[2]*u-i*f]]}function Be(t,e,o,n,r,c,s){let l=Dt(1,36,24),a=l.positions.length/3,[i,h,u]=Ie(o,n,r),f=new Float32Array(a*3),d=new Float32Array(a*3),x=new Float32Array(a*4),y=new Float32Array(a*4);for(let A=0;A<a;A++){let w=l.positions.subarray(A*3,A*3+3),I=P=>w[0]*P[0]+w[1]*P[1]+w[2]*P[2],[E,v,D]=[I(h),I(u),I(i)],F=Math.max(0,1-(E*E+v*v)/.5)*(D>0?1:0),S=1+.09*F,H=[0,1,2].map(P=>w[P]+(w[P]-i[P]*D)*.45*Math.min(1,F*3)),J=Math.hypot(...H);x.set([E,v,D,0],A*4),y.set([c,s,0,1],A*4),d.set(H.map(P=>P/J),A*3),f.set([t[0]+w[0]*e*S,t[1]+w[1]*e*S,t[2]+w[2]*e*S],A*3)}return{positions:f,normals:d,indices:l.indices,extra:y,skin:x}}function Te(t,e,o,n,r,{outer:c,inner:s,upper:l,lower:a,rows:i},h){let[f,d,x]=Ie(o,n,r),y=[],A=new Float32Array(49*i.length*3),w=[];for(let v=0;v<=48;v++){let D=Math.cos(v/48*2*Math.PI),F=Math.sin(v/48*2*Math.PI),S=D>0?c*D:s*D,H=(F>0?l:-a)*(1-Math.abs(D)**te),J=[S/(c*s),H/(l*a)+F*.001],P=Math.hypot(...J)||1;i.forEach(([N,_])=>{let Y=S+J[0]/P*N,W=H+J[1]/P*N,T=Math.sqrt(Math.max(e*e-Y*Y-W*W,e*e*(Y<0?.3:.02)))+_;y.push(t[0]+d[0]*Y+x[0]*W+f[0]*T,t[1]+d[1]*Y+x[1]*W+f[1]*T,t[2]+d[2]*Y+x[2]*W+f[2]*T)})}let I=i.length,E=v=>[y[v*3],y[v*3+1],y[v*3+2]];for(let v=0;v<48;v++)for(let D=0;D<I-1;D++){let[F,S,H,J]=[v*I+D,v*I+D+1,(v+1)*I+D+1,(v+1)*I+D];[n>0?[F,S,H]:[F,H,S],n>0?[F,H,J]:[F,J,H]].forEach(P=>{let[N,_,Y]=P.map(E),W=[_[0]-N[0],_[1]-N[1],_[2]-N[2]],T=[Y[0]-N[0],Y[1]-N[1],Y[2]-N[2]],U=[W[1]*T[2]-W[2]*T[1],W[2]*T[0]-W[0]*T[2],W[0]*T[1]-W[1]*T[0]];w.push(...P),P.forEach(a0=>U.forEach((Q,l0)=>{A[a0*3+l0]+=Q}))})}for(let v=0;v<I;v++)for(let D=0;D<3;D++){let F=A[v*3+D]+A[(48*I+v)*3+D];A[v*3+D]=F,A[(48*I+v)*3+D]=F}for(let v=0;v<A.length;v+=3){let D=Math.hypot(A[v],A[v+1],A[v+2])||1;A[v]/=D,A[v+1]/=D,A[v+2]/=D}return{positions:new Float32Array(y),normals:A,indices:new Uint16Array(w),extra:new Float32Array(y.length/3*4).map((v,D)=>[h,i[(D>>2)%I][2],0,1][D%4]),skin:null}}var _t=.38,wo=[Math.sin(_t),-Math.cos(_t),0],go=[.185,1.415,-.01],Rt=C0(go,T0(wo,.29)),oo=C0(Rt,T0(wo,.255)),jt={skeleton:[[1,0,[0,.95,0]],[2,1,[0,1.06,-.01],.06],[3,2,[0,1.5,-.005],.035],[4,2,go,.05],[5,4,Rt,.03],[6,2,De(go),.05],[7,6,De(Rt),.03],[8,1,[.092,.92,0],.05],[9,8,[.098,.49,.012],.035],[10,1,[-.092,.92,0],.05],[11,10,[-.098,.49,.012],.035],[12,9,[.1,.09,-.005],.02],[13,11,[-.1,.09,-.005],.02],[14,5,oo,.015],[15,7,De(oo),.015]],hips:.93,arm:{shoulder:go,elbow:Rt,wrist:oo,along:wo,out:_t,grip:.075},mesh(){let t=[B([0,.955,-.005],[.158,.105,.112],.05,1,2),...R(B([.072,.9,-.05],[.082,.09,.075],.04,1,2)),B([0,.865,0],[.09,.05,.075],.04,1,2),B([0,1.1,0],[.148,.13,.108],.06,2,1),B([0,1.27,0],[.168,.15,.112],.06,2,1),...R(B([.068,1.285,.048],[.07,.065,.055],.04,2,1)),...R(B([.085,1.33,-.05],[.075,.1,.055],.04,2,1)),...R($([.045,1.455,-.015],[.16,1.43,-.01],[.055,.048],.04,2,1)),...R(B(C0(go,[.012,-.015,0]),[.055,.08,.06],.03,4,1,[0,0,_t]),4,6),...R($(go,Rt,[.046,.039],.02,4,1),4,6),...R(B(C0(gn(go,Rt,.5),[0,0,.012]),[.039,.07,.04],.03,4,1,[0,0,_t]),4,6),...R($(Rt,oo,[.037,.026],.015,5,0),5,7),...R(B(C0(gn(Rt,oo,.3),[0,0,.006]),[.04,.07,.036],.025,5,0,[0,0,_t]),5,7),...R($([.092,.93,0],[.098,.5,.012],[.088,.066],.025,8,2),8,10),...R(B([.098,.49,.024],[.06,.063,.058],.03,9,2),9,11),...R($([.098,.49,.012],[.1,.15,0],[.062,.06],.02,9,2),9,11),...R(B([.1,.14,0],[.065,.028,.068],.015,9,2),9,11),...R($([.1,.17,-.01],[.1,.08,-.004],[.05,.052],.015,12,3),12,13),...R(Y0([.1,.053,.036],[.047,.041,.106],.016,.02,12,3),12,13),...R(B([.1,.044,.136],[.046,.032,.05],.018,12,3),12,13),...R(Y0([.1,.01,.045],[.049,.01,.138],.006,.006,12,6),12,13),...R(Y0([.1,.026,-.055],[.046,.02,.036],.008,.006,12,6),12,13)],e=[$([0,1.43,-.015],[0,1.57,.005],[.057,.05],.03,3,0),B([0,1.665,-.012],[.074,.088,.094],.03,3,0),B([0,1.622,.028],[.064,.08,.072],.035,3,0),B([0,1.58,.035],[.057,.04,.062],.03,3,0),B([0,1.556,.074],[.027,.022,.022],.02,3,0),...R(B([.046,1.636,.058],[.022,.016,.02],.02,3,0)),B([0,1.688,.073],[.05,.012,.017],.02,3,0),...R(O0(B([.032,1.666,.084],[.018,.012,.014],.01,3))),...R(xn(B([.032,1.676,.0745],[.0155,.0068,.0105],.004,3,0,[-.1,0,0]))),...R(xn(B([.032,1.6555,.0745],[.0145,.0048,.0095],.004,3,0))),$([0,1.673,.088],[0,1.633,.111],[.0075,.0125],.012,3,0),B([0,1.629,.11],[.0115,.0105,.0115],.008,3,0),...R(B([.0125,1.623,.1],[.0085,.0068,.0085],.006,3,0)),...R(O0(B([.0066,1.618,.1062],[.0032,.002,.0036],.002,3,11))),B([0,1.5975,.091],[.022,.0058,.01],.006,3,11),B([0,1.5865,.0885],[.0195,.0065,.0105],.006,3,11),...R(B([.075,1.646,-.008],[.011,.03,.019],.01,3,0,[0,-.3,0])),...R(O0(B([.082,1.645,-.004],[.005,.017,.01],.004,3)))],o=[];[[1,14],[-1,15]].forEach(([i,h])=>{let u=[i*Math.cos(_t),Math.sin(_t),0],f=[i*wo[0],wo[1],0],d=[i*oo[0],oo[1],oo[2]],x=(A,w,I)=>C0(d,C0(T0(f,A),C0([0,0,w],T0(u,I)))),y=(A,w)=>C0(T0(f,Math.cos(w)*A),T0(u,-Math.sin(w)*A));o.push($(x(-.03,0,0),x(.012,0,0),[.026,.026],.01,h,0),Y0(x(.05,0,0),[.014,.046,.041],.012,.01,h,0,[0,0,i*_t]),B(x(.035,.022,-.008),[.016,.026,.018],.01,h,0,[0,0,i*_t])),[[.03,.075],[.01,.082],[-.01,.077],[-.03,.063]].forEach(([A,w])=>{let I=x(.095,A,0),E=C0(I,T0(y(1,.12),w*.55)),v=C0(E,T0(y(1,.7),w*.45));o.push($(I,E,[.0088,.0078],.003,h,0),$(E,v,[.0078,.0066],.003,h,0))}),o.push($(x(.02,.026,-.004),x(.055,.048,-.012),[.012,.0098],.006,h,0),$(x(.055,.048,-.012),x(.085,.058,-.022),[.0098,.0082],.004,h,0))});let n={material:2,raise:.0065,soft:.0015,bones:[2]},r={material:7,raise:.004,soft:.003,ragged:.004,grain:90,bones:[3]},c=[at(Y0([0,1.035,0],[.25,.04,.25],.012),{...n,bones:[1,2]}),at(Y0([0,.94,0],[.25,.065,.25],.01),{material:2,soft:.002,bones:[2]}),at(Y0([0,1.21,.2],[.098,.155,.2],.025),n),at(Y0([0,1.265,.2],[.048,.042,.2],.008),{...n,raise:.0035,soft:.0012}),at(Y0([0,1.1,-.2],[.11,.07,.2],.03),n),...R(at(Y0([.092,1.41,.1],[.02,.065,.1],.004,0,0,0,[0,0,-.34]),n)),...R(at(Y0([.09,1.3,-.1],[.02,.17,.1],.004,0,0,0,[0,0,-.14]),n)),at(B([0,1.452,-.006],[.072,.028,.07]),{material:1,raise:.006,soft:.002,bones:[2]}),...pa(at($(C0(Rt,T0(wo,-.06)),C0(Rt,T0(wo,-.012)),[.066,.066]),{material:1,raise:.008,soft:.002}),[4],[6]),at(Y0([0,1.72,-.03],[.095,.048,.08],.03),r),at(Y0([0,1.66,-.085],[.09,.07,.05],.035),r),...R(at(Y0([.07,1.645,.008],[.008,.024,.007],.006),{...r,raise:.0015,soft:.004,ragged:.003,grain:140})),...R(at(B([.033,1.6925,.084],[.018,.0048,.012],0,0,0,[0,0,-.12]),{...r,raise:.0025,soft:.0015,ragged:.0015,grain:160})),at(B([0,1.567,.048],[.07,.056,.072]),{...r,raise:.008,soft:.004,ragged:.005}),at(B([0,1.6025,.096],[.031,.0085,.02]),{...r,raise:.0035,soft:.002,ragged:.002,grain:140}),at(B([0,1.5865,.095],[.016,.0055,.012]),{material:11,soft:.0015,bones:[3]})],s=ft({shapes:t,paints:c,step:.0095,skeleton:jt.skeleton}),l=[0,1.712,-.012],a=[[It([[.09,.002],[.17,-.002],[.212,-.014],[.216,-.02],[.206,-.02],[.168,-.01],[.09,-.008]],56,.5,!1),{at:l},[3,4]],[It([[.095,-.01],[.093,.04],[.086,.078],[.072,.1],[.05,.11],[.022,.106],[0,.101]],48,.6),{at:l},[3,4]],[It([[.0955,0],[.0958,.026],[.0945,.028]],48,.6,!1),{at:C0(l,[0,.002,0])},[3,5]]];return[1,-1].forEach(i=>{a.push(...va([.032*i,1.6655,.069],.0118,[0,0,1],3,{white:8,iris:9,pupil:6,irisSize:.5}));let h=ra(s,[.078*i,1.352,0],[0,0,1],.008);h&&a.push([tt,{at:h,scale:[.009,.009,.004]},[2,10]])}),Gt([s,ft({shapes:e,paints:c,step:.0045,skeleton:jt.skeleton}),ft({shapes:o,step:.004,skeleton:jt.skeleton}),Ho(a)])}},L0={length:1.7,beam:.55,sheer:.17,rise:.12,keel:-.24,rocker:.25,thickness:.025,floor:-.143},R0={seat:.5,oarlocks:.8,near:1.25,cabbage:.12,cargo:1,lift:.1};function Go(t){return L0.beam*Math.max(0,1-Math.abs(t)**2.4)**.62}function Mo(t,e,o){let{length:n,sheer:r,rise:c,keel:s,rocker:l}=L0,a=Math.max(0,Go(t)-o),i=r+c*t*t,h=s*(1-l*t*t)+o;return[n*t,i-(i-h)*Math.sin(e)**1.5,a*Math.cos(e)]}function Js(t){return Math.max(0,Go(t/L0.length)-L0.thickness)}function ze(t,e){let o=R0.oarlocks/L0.length;return[e*R0.oarlocks,L0.sheer+L0.rise*o*o+R0.lift,t*Go(o)]}function Ws(t,e){let{sheer:o,rise:n,keel:r,rocker:c,thickness:s}=L0,l=o+n*t*t,a=(l-e)/(l-r*(1-c*t*t)-s);return a>=1?0:Math.max(0,Go(t)-s)*Math.cos(Math.asin(Math.max(0,a)**(1/1.5)))}function qs(){let t=Le(),e=40,o=[];for(let n=0;n<=e;n++){let r=-1.4+2.8*n/e,c=Ws(r/L0.length,L0.floor)*.97,s=L0.floor,l=L0.floor-.012;o.push([t.vertex([r,s,c],[0,1,0]),t.vertex([r,s,-c],[0,1,0]),t.vertex([r,s,c],[0,0,1]),t.vertex([r,l,c],[0,0,1]),t.vertex([r,s,-c],[0,0,-1]),t.vertex([r,l,-c],[0,0,-1])])}for(let n=0;n<e;n++){let[r,c]=[o[n],o[n+1]];t.quad(r[0],c[0],c[1],r[1],[0,1,0]),t.quad(r[2],c[2],c[3],r[3],[0,0,1]),t.quad(r[4],c[4],c[5],r[5],[0,0,-1])}return t.geometry()}function Le(){let t=[],e=[],o=[];return{vertex(n,r){return t.push(n[0],n[1],n[2]),e.push(r[0],r[1],r[2]),t.length/3-1},quad(n,r,c,s,l){let a=y=>[t[y*3],t[y*3+1],t[y*3+2]],[i,h,u]=[a(n),a(r),a(c)],f=[h[0]-i[0],h[1]-i[1],h[2]-i[2]],d=[u[0]-i[0],u[1]-i[1],u[2]-i[2]],x=[f[1]*d[2]-f[2]*d[1],f[2]*d[0]-f[0]*d[2],f[0]*d[1]-f[1]*d[0]];x[0]*l[0]+x[1]*l[1]+x[2]*l[2]>=0?o.push(n,r,c,n,c,s):o.push(n,c,r,n,s,c)},geometry(){return{positions:new Float32Array(t),normals:new Float32Array(e),indices:t.length/3>65535?new Uint32Array(o):new Uint16Array(o),extra:null}}}}function xa(t,e){let r=Le(),c=[],s=.001;for(let l=0;l<=56;l++){let a=-1+2*l/56,i=[];for(let h=0;h<=18;h++){let u=Math.PI*h/18,f=Mo(a,u,t),d=Mo(Math.min(1,a+s),u,t).map((E,v)=>E-Mo(Math.max(-1,a-s),u,t)[v]),x=Mo(a,u+s,t).map((E,v)=>E-Mo(a,u-s,t)[v]),y=[x[1]*d[2]-x[2]*d[1],x[2]*d[0]-x[0]*d[2],x[0]*d[1]-x[1]*d[0]],A=(L0.sheer+L0.keel)/2,w=[0,f[1]-A,f[2]],I=Math.hypot(...y)||1;y=y.map(E=>E/I),y[1]*w[1]+y[2]*w[2]<0===e&&(y=y.map(E=>-E)),i.push({index:r.vertex(f,y),n:y})}c.push(i)}for(let l=0;l<56;l++)for(let a=0;a<18;a++){let i=c[l][a],h=i.n;r.quad(i.index,c[l+1][a].index,c[l+1][a+1].index,c[l][a+1].index,h)}return r.geometry()}function Ks(){let e=Le();return[0,Math.PI].forEach(o=>{let n=null;for(let r=0;r<=56;r++){let c=-1+2*r/56,s=e.vertex(Mo(c,o,0),[0,1,0]),l=e.vertex(Mo(c,o,L0.thickness),[0,1,0]);n&&e.quad(n[0],s,l,n[1],[0,1,0]),n=[s,l]}}),e.geometry()}var wn={mesh(){let{length:t,sheer:e,rise:o,keel:n,rocker:r}=L0,c=i=>{let h=[];for(let u=0;u<=24;u++){let f=-.96+1.92*u/24;h.push([t*f,e+o*f*f+.012,i*(Go(f)+.008)])}return xt(h,h.map(()=>.016),8)},s=i=>{let h=Js(i)*.92;return[Jn(.11,.016,h,.012,2),{at:[i,L0.floor+.285,0]},[0,1]]},l=[[xa(0,!0),{},[0,0]],[xa(L0.thickness,!1),{},[0,1]],[Ks(),{},[0,3]],[c(1),{},[0,3]],[c(-1),{},[0,3]],[qs(),{},[0,2]],s(R0.seat),s(-R0.seat)];[-1,1].forEach(i=>{l.push([xt([[i*t,n*(1-r),0],[i*(t+.025),e+o+.035,0]],[.024,.02],8),{},[0,3]])});let a=[];for(let i=0;i<=16;i++){let h=-.97+1.94*i/16;a.push([t*h,n*(1-r*h*h)-.01,0])}return l.push([xt(a,a.map(()=>.02),6),{},[0,3]]),[-1,1].forEach(i=>[-1,1].forEach(h=>{let[u,f,d]=ze(h,i);l.push([xt([[u,f-R0.lift,d],[u,f-.008,d]],[.012,.012],6),{},[0,4]],[Vn(.024,.006,16,6),{at:[u,f,d],turn:[0,0,Math.PI/2]},[0,4]])})),Pt(l)},lid(){let e=Le(),o=null;for(let n=0;n<=56;n++){let r=-1+2*n/56,c=L0.sheer+L0.rise*r*r-.012,s=Math.max(0,Go(r)-L0.thickness),l=e.vertex([L0.length*r,c,s],[0,1,0]),a=e.vertex([L0.length*r,c,-s],[0,1,0]);o&&e.quad(o[0],l,a,o[1],[0,1,0]),o=[l,a]}return Pt([[e.geometry(),{},[0,0]]])}},ga={mesh(){return Pt([[xt([[0,0,-.74],[0,0,-.6]],[.02,.02],10),{},[0,1]],[xt([[0,0,-.6],[0,0,.3],[0,0,1.22]],[.022,.024,.019],10),{},[0,0]],[xt([[0,0,-.06],[0,0,.09]],[.028,.028],10),{},[0,1]],[tt,{at:[0,0,1.43],scale:[.01,.078,.25]},[0,0]]])}},Mn={joints:{tail:[0,0,-.07,0,1,0]},mesh(){let e=[[It([[0,-.085],[.012,-.075],[.026,-.045],[.032,-.005],[.028,.035],[.017,.065],[0,.085]],18,1.2),{scale:[.72,1,1],turn:[Math.PI/2,0,0]},[0,0]],[tt,{at:[0,-.011,.004],scale:[.02,.02,.064]},[0,1]],[tt,{at:[0,.017,-.098],scale:[.004,.028,.017],turn:[.65,0,0]},[1,2]],[tt,{at:[0,-.017,-.098],scale:[.004,.028,.017],turn:[-.65,0,0]},[1,2]],[tt,{at:[0,.031,-.004],scale:[.003,.016,.03],turn:[-.35,0,0]},[0,2]]];return[1,-1].forEach(o=>{e.push([tt,{at:[.021*o,-.012,.028],scale:[.013,.003,.016],turn:[0,0,.5*o]},[0,2]],[tt,{at:[.0175*o,.007,.052],scale:.0058},[0,3]])}),Pt(e)}};function wa({stones:t=[],cattails:e=[],bushes:o=[],flowers:n=[]}){let r=Dt(1,14,9),c=Dt(1,16,10),s=Dt(1,6,4),l=[];return t.forEach(([a,i,h,u,f,d,x,y])=>{l.push([r,{at:[a,i,h],scale:[u,f,d],turn:[.25*Math.sin(x*3),x,.2*Math.cos(x*5)]},[0,y?1:0]])}),e.forEach(([a,i,h,u,f,d])=>{let x=Math.sin(d)*f,y=Math.cos(d)*f,A=w=>[a+x*w*w,i+u*w,h+y*w*w];l.push([xt([A(0),A(.45),A(.8),A(1.08)],[.004,.0035,.003,.001],6),{},[0,2]],[xt([A(.76),A(.95)],[.0095,.0095],8),{},[0,3]]);for(let w=0;w<2;w++){let I=d+(w?2.2:-1.9),E=we(u*(.75+.15*w),.011,.75,-.3,0,7,2).sheet;l.push([E,{at:[a,i,h],turn:[0,I,0]},[0,2]])}}),o.forEach(([a,i,h,u])=>{[[0,.55,0,.62],[.45,.4,.15,.48],[-.42,.42,.1,.5],[.1,.36,.45,.46],[-.15,.4,-.4,.5],[.25,.86,-.05,.42],[-.22,.8,.15,.4]].forEach(([f,d,x,y],A)=>{l.push([c,{at:[a+f*u,i+d*u,h+x*u],scale:y*u},[0,A%3===1?5:4]])})}),n.forEach(([a,i,h,u,f])=>{l.push([xt([[a,i,h],[a,i+u,h]],[.0022,.0018],4),{},[0,2]]);for(let d=0;d<5;d++){let x=d/5*2*Math.PI;l.push([s,{at:[a+Math.sin(x)*.009,i+u+.002,h+Math.cos(x)*.009],scale:[.0072,.002,.0044],turn:[0,x-Math.PI/2,0]},[0,f?7:6]])}l.push([s,{at:[a,i+u+.003,h],scale:[.0048,.003,.0048]},[0,f?3:7]])}),Pt(l)}function Ma(t){let e=Dt(1,18,12),o=[];return t.forEach(([n,r,c,s,l,a],i)=>{let h=Math.sin(a)*l,u=Math.cos(a)*l,f=y=>[n+h*y*y,r+s*.6*y,c+u*y*y],d=f(1);o.push([xt([f(0),f(.35),f(.7),f(1)],[s*.045,s*.034,s*.026,s*.018],10),{},[0,0]],[xt([[n,r-.03,c],[n,r+s*.07,c]],[s*.075,s*.046],10),{},[0,0]]);for(let y=0;y<4;y++){let A=a+y*1.7+i*.9,w=f(.5+.13*y),I=s*(.2+.04*(y%2)),E=[w[0]+Math.sin(A)*I,w[1]+s*.16,w[2]+Math.cos(A)*I],v=[(w[0]+E[0])/2,(w[1]+E[1])/2+s*.02,(w[2]+E[2])/2];o.push([xt([w,v,E],[s*.016,s*.012,s*.007],6),{},[0,0]])}[[0,.16,0,.3],[.22,.1,.06,.24],[-.2,.12,.1,.25],[.05,.12,.22,.24],[-.06,.1,-.22,.25],[.16,.28,-.1,.2],[-.14,.3,-.04,.2],[.02,.36,.08,.18],[.3,-.04,-.14,.17],[-.3,-.02,.18,.17],[.12,-.05,.3,.16]].forEach(([y,A,w,I],E)=>{let v=a+i,D=y*Math.cos(v)+w*Math.sin(v),F=-y*Math.sin(v)+w*Math.cos(v);o.push([e,{at:[d[0]+D*s,d[1]+A*s,d[2]+F*s],scale:[I*s,I*s*.82,I*s]},[0,E%3===1?2:1]])})}),Pt(o)}function ya(){let o=[0,.012,0],n=[0,1,0],r=[];for(let h=0;h<=30;h++){let u=.275+h/30*(2*Math.PI-.55),f=Math.sin(u),d=Math.cos(u);o.push(f*.86,.008,d*.86,f,.05,d),n.push(0,1,0,-f*.35,.94,-d*.35)}for(let h=0;h<30;h++){let u=1+h*2,f=u+2;r.push(0,u,f,u,u+1,f,f,u+1,f+1)}let c={positions:new Float32Array(o),normals:new Float32Array(n),indices:new Uint16Array(r)},s=we(.42,.13,-.45,-.25,0,4,3).sheet,l=we(.34,.11,-.5,-.25,0,4,3).sheet,a=[.12,.03,-.16],i=[[c,{},[0,0]],[tt,{at:[a[0],.09,a[2]],scale:[.08,.06,.08]},[2,0]]];for(let h=0;h<8;h++)i.push([s,{at:a,turn:[1.05,h/8*2*Math.PI,0]},[1,0]]);for(let h=0;h<6;h++)i.push([l,{at:a,turn:[.5,h/6*2*Math.PI+.4,0]},[1,0]]);return Pt(i)}var Se=4,oe=24,js=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aRoot;
layout(location = 4) in vec4 aSkin;
layout(location = 5) in vec4 aFlow;
layout(location = 6) in vec4 aLight;
layout(location = 7) in vec4 aDark;
layout(location = 8) in vec4 aHang;
${jn}
out vec3 vWorld;
out vec3 vNormal;
out vec3 vRun;
out vec3 vAcross;
out vec2 vAt;
flat out vec3 vLight;
flat out vec3 vDark;
flat out vec4 vSeed;
uniform float uWide;

void main() {
  float t = aPosition.y;
  float along = aRoot.w;
  vec3 n = aSkin.xyz;
  vec3 aside = cross(n, aFlow.xyz);
  // The line it follows, and the way it runs.
  vec3 p = aRoot.xyz + along * (aFlow.xyz * t + n * aHang.x * t * (1.0 - 0.4 * t) + aside * aHang.z * t * t);
  vec3 run = aFlow.xyz + n * aHang.x * (1.0 - 0.8 * t) + aside * aHang.z * 2.0 * t;

  p.y -= along * aHang.y * t * t;
  run.y -= aHang.y * 2.0 * t;

  int bones = int(aLight.w + 0.5);
  int first = bones & 15;
  int second = bones >> 4;

  p = mix(bone(first, vec4(p, 1.0)), bone(second, vec4(p, 1.0)), aDark.w) * uScale.xyz;
  run = mix(bone(first, vec4(run, 0.0)), bone(second, vec4(run, 0.0)), aDark.w);
  n = mix(bone(first, vec4(n, 0.0)), bone(second, vec4(n, 0.0)), aDark.w);

  vec3 world = uPlace.xyz + orient(p);

  vRun = normalize(orient(run));
  vNormal = normalize(orient(n));

  // Its face turned to the reader, drawn together towards its tip (and narrow at its root, which does not show).
  vec3 across = cross(vRun, uCamera.xyz - world);

  across /= max(length(across), 1e-5);
  world += across * aPosition.x * aSkin.w * uWide * uScale.x * (0.35 + 0.65 * smoothstep(0.0, 0.25, t)) * (1.0 - 0.86 * pow(t, 1.7));
  vAcross = across;
  vWorld = world;
  vAt = aPosition.xy;
  vLight = aLight.rgb;
  vDark = aDark.rgb;
  // (The last number holds three: how dark the depth of the coat is, how late the wisp turns dark, and the coat's mean.)
  float tones = floor(aHang.w);

  vSeed = vec4(aFlow.w, fract(aHang.w), floor(tones / 64.0) / 63.0, mod(tones, 64.0) / 63.0);
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,Vs=`
in vec3 vWorld;
in vec3 vNormal;
in vec3 vRun;
in vec3 vAcross;
in vec2 vAt;
flat in vec3 vLight;
flat in vec3 vDark;
flat in vec4 vSeed;
uniform vec3 uTint;
uniform float uFlash;
uniform float uGlow;
uniform vec3 uRim;
uniform float uDim;

float hash12(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);

  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

void main() {
  float t = vAt.y;
  // The hairs across the wisp (nine; or four, or two, when they would be finer than the pixels): each wanders a
  // little, has a length of its own (those at its sides are shorter) and thins to its tip.
  float x = (vAt.x * 0.5 + 0.5) * 9.0 + 0.6 * t * sin(t * 4.0 + vSeed.x * 40.0);
  float soft = fwidth(x);
  float thick = exp2(clamp(floor(log2(max(soft * 2.2, 1.0)) + vSeed.x), 0.0, 2.0));

  x /= thick;
  soft /= thick;

  float cell = floor(x);
  float one = hash12(vec2(cell, vSeed.x * 91.7));
  float two = hash12(vec2(cell + 17.0, vSeed.x * 53.1));
  float along = t / ((0.5 + 0.5 * one) * (1.0 - 0.3 * vAt.x * vAt.x));
  float wide = 0.6 * (1.0 - along * along);
  float aside = abs(fract(x) - 0.5 + (two - 0.5) * 0.3);
  float fine = along < 1.0 ? 1.0 - smoothstep(wide - soft * 0.6, wide + soft * 0.6, aside) : 0.0;
  // (Where even those would be finer than two pixels the wisp is one stroke, soft at its sides.)
  float far = smoothstep(0.35, 0.8, soft);
  float alpha = mix(fine, (1.0 - vAt.x * vAt.x * vAt.x * vAt.x) * (1.0 - t * t * t), far);

  if (alpha < 0.12) {
    discard;
  }

  // Its bands: at the root what the coat is on the whole, then pale, then dark to its tip, from where the wisp turns
  // (each hair a little sooner or later).
  float band = smoothstep(0.05, 0.3, t + (one - 0.5) * 0.2 * (1.0 - far));
  float turn = 0.08 + 0.95 * vSeed.z + (two - 0.5) * 0.26 * (1.0 - far);
  float tone = mix(vSeed.w, 1.0 - smoothstep(turn - 0.09, turn + 0.09, t), band);
  vec3 v = normalize(uCamera.xyz - vWorld);
  vec3 n = normalize(vNormal + vAcross * mix((two - 0.5) * 0.7, vAt.x * 0.45, far) + v * 0.1);
  // It is darker in the depth of the coat, and between one hair and the next.
  float deep = mix(vSeed.y, 1.0, smoothstep(0.0, 0.55, t)) * (1.0 - 0.45 * smoothstep(0.2, 0.5, aside) * (1.0 - far));
  vec3 albedo = exp(mix(log(vDark), log(vLight), tone)) * uDim;
  float shadow = shadowAt(vWorld, n);
  vec3 sun = uLightColor.rgb * uLightDir.w;

  albedo = mix(albedo, uTint, uFlash);

  // Hair is lit as hair: by the sky and the sun, softly round it and dimly in the depth of the coat, without the veil
  // that a smooth surface mirrors (which would turn black hair grey). The light goes from hair to hair before it comes
  // out, so that the blue of the sky is evened out and white hair in the shade stays white.
  vec3 sky = irradiance(n);

  sky = mix(sky, vec3(dot(sky, vec3(0.2126, 0.7152, 0.0722))), 0.7);

  vec3 color = albedo / PI * deep * (sky * mix(0.75, 1.0, deep) + sun * shadow * max(0.0, (dot(n, uLightDir.xyz) + 0.3) / 1.3));

  for (int i = 0; i < int(uFloor.w); i++) {
    vec3 to = uPoint[2 * i].xyz - vWorld;
    float d = dot(to, to);

    color += albedo / PI * uPoint[2 * i + 1].rgb * max(0.0, 1.0 - d / (uPoint[2 * i].w * uPoint[2 * i].w)) * (0.5 + 0.5 * dot(n, to) * inversesqrt(d)) / (d + 1.0);
  }

  // It shines along its length (Kajiya and Kay): narrow and white, and broader in its own colour.
  vec3 strand = normalize(vRun + vNormal * (one - 0.5) * 0.35 * (1.0 - far));
  float th = dot(strand, normalize(uLightDir.xyz + v));
  float primary = pow(max(0.0, 1.0 - (th + 0.08) * (th + 0.08)), 70.0);
  float secondary = pow(max(0.0, 1.0 - (th - 0.14) * (th - 0.14)), 16.0);

  color += sun * shadow * smoothstep(-0.2, 0.5, dot(n, uLightDir.xyz)) * deep * (0.012 * primary * (0.15 + 0.85 * tone) + 0.12 * secondary * albedo);

  // At the outline the light comes through the tips.
  float rim = pow(1.0 - max(dot(normalize(vNormal), v), 0.0), 3.0);

  color += (albedo * 0.5 * (0.45 + 0.55 * shadow) + uRim) * rim * t;
  color += albedo * uGlow + uTint * uFlash * 0.6;
  writeColor(mix(uFog.rgb, color, exp(-uFog.w * length(uCamera.xyz - vWorld))), alpha);
}
`;function Qs(){let t=[],e=[];for(let o=0;o<=Se;o++)if(t.push(-1,o/Se,0,1,o/Se,0),o<Se){let n=o*2;e.push(n,n+1,n+2,n+1,n+3,n+2)}return{positions:new Float32Array(t),normals:new Float32Array(t.length),indices:new Uint16Array(e),extra:null}}function Ys(t){let e=t;return()=>{e=e+1831565813|0;let o=Math.imul(e^e>>>15,1|e);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}var yn=(t,e)=>{let o=Math.round(t.extra[e*4]);return{bones:o,bone:t.extra[e*4+2]>.5?o>>4:o&15,weight:t.extra[e*4+2],material:Math.round(t.extra[e*4+1])&15}},bn=(t,e)=>{let o=ea(e,t.map(n=>Math.min(.94,n/2.6)));return t.map((n,r)=>n*o[r])};function Pe(t,e){let o=t.positions.length/3,{positions:n,normals:r}=t,c=t.skin;t.skin=new Float32Array(o*4),t.flow=new Float32Array(o*3);for(let s=0;s<o;s++){let{bone:l,material:a}=yn(t,s),i=e([n[s*3],n[s*3+1],n[s*3+2]],[r[s*3],r[s*3+1],r[s*3+2]],l,a);t.skin.set(i?i.skin:c?c.subarray(s*4,s*4+4):[1,1,1,0],s*4),t.open&&i&&t.skin.set(bn(i.skin.slice(0,3),t.open[s]),s*4),t.flow.set(i?i.flow:[0,0,0],s*3)}return t}function He(t,e,o,n=1){let r=Ys(n),{positions:c,normals:s,indices:l}=t,a=l.length/3,i=new Float64Array(a+1),h=(F,S,H)=>[0,1,2].map(J=>F[l[S*3]*3+J]*H[0]+F[l[S*3+1]*3+J]*H[1]+F[l[S*3+2]*3+J]*H[2]),u=(F,S)=>{let H=h(s,F,S),J=Math.hypot(...H)||1;return H.map(P=>P/J)},f=[1/3,1/3,1/3];for(let F=0;F<a;F++){let[S,H,J]=[l[F*3]*3,l[F*3+1]*3,l[F*3+2]*3],P=[c[H]-c[S],c[H+1]-c[S+1],c[H+2]-c[S+2]],N=[c[J]-c[S],c[J+1]-c[S+1],c[J+2]-c[S+2]],_=Math.hypot(P[1]*N[2]-P[2]*N[1],P[2]*N[0]-P[0]*N[2],P[0]*N[1]-P[1]*N[0])/2,{bone:Y,material:W}=yn(t,l[F*3]),T=_>0?e(h(c,F,f),u(F,f),Y,W):null;i[F+1]=i[F]+(T?_*T.density:0)}let d=[];for(let F=0,S=0;F<o;F++){let H=(F+r())/o*i[a];for(;S<a-1&&i[S+1]<H;)S+=1;let J=Math.sqrt(r()),P=r(),N=[1-J,J*(1-P),J*P],_=l[S*3+(N[0]>N[1]&&N[0]>N[2]?0:N[1]>N[2]?1:2)],{bones:Y,bone:W,weight:T,material:U}=yn(t,_),a0=h(c,S,N),Q=u(S,N),l0=e(a0,Q,W,U);if(l0&&t.open){let M0=N[0]*t.open[l[S*3]]+N[1]*t.open[l[S*3+1]]+N[2]*t.open[l[S*3+2]];l0.light=bn(l0.light,M0),l0.dark=bn(l0.dark,M0)}l0&&d.push({place:a0,out:Q,s:l0,bones:Y,weight:T,under:r()<l0.under})}for(let F=d.length-1;F>0;F--){let S=Math.floor(r()*(F+1));[d[F],d[S]]=[d[S],d[F]]}let x=d.filter((F,S)=>S%12===0).map(({place:F,out:S,s:H})=>({place:F,out:S,length:H.length*(.85+.35*r()),flow:Xs(H.flow,S,(r()-.5)*2*H.stray),tone:r(),rise:.6+.8*r(),curl:r()-.5})),y=.04,A=[0,1,2].map(F=>x.reduce((S,H)=>Math.min(S,H.place[F]),1/0)-y),w=[0,1,2].map(F=>Math.floor((x.reduce((S,H)=>Math.max(S,H.place[F]),-1/0)-A[F])/y)+2),I=F=>F.map((S,H)=>Math.min(w[H]-2,Math.max(1,Math.floor((S-A[H])/y)))),E=new Int32Array(w[0]*w[1]*w[2]).fill(-1),v=new Int32Array(x.length);x.forEach(({place:F},S)=>{let[H,J,P]=I(F),N=H+w[0]*(J+w[1]*P);v[S]=E[N],E[N]=S});let D=new Float32Array(d.length*oe);return d.forEach(({place:F,out:S,s:H,bones:J,weight:P,under:N},_)=>{let[Y,W,T]=I(F),{flow:U}=H,a0=null,Q=1/0,l0=1/0;for(let r0=0;r0<27;r0++){let v0=Y+r0%3-1+w[0]*(W+Math.floor(r0/3)%3-1+w[1]*(T+Math.floor(r0/9)-1));for(let C=E[v0];C>=0;C=v[C]){let L=x[C],[k,q,y0]=[L.place[0]-F[0],L.place[1]-F[1],L.place[2]-F[2]],H0=k*U[0]+q*U[1]+y0*U[2],b0=Math.sqrt(Math.max(0,k*k+q*q+y0*y0-.86*H0*H0));b0<l0&&L.out[0]*S[0]+L.out[1]*S[1]+L.out[2]*S[2]>.5&&(l0=Math.max(b0,Q),b0<Q&&(l0=Q,Q=b0,a0=L))}}let M0=Math.min(.92,Math.max(.08,H.mean)),m0=$s(_,n),E0=H.length*(.8+.4*m0(1)),W0=U,{light:A0,dark:D0,lift:s0}=H,q0=H.width*(.75+.5*m0(2)),g0=m0(3),ct=.3*(m0(4)-.5);if(a0){let r0=H.clump*Math.min(1,Math.max(0,1.8-Q/E0)),v0=Math.min(1,Math.max(0,(Q/Math.max(l0,1e-6)-.45)/.55));W0=Nt(U.map((k,q)=>k+((a0.place[q]+a0.flow[q]*a0.length-F[q])/E0-k)*r0),S);let C=H.plain?.45:.8;g0=g0<C?a0.tone:(g0-C)/(1-C),s0*=a0.rise*(1-.35*v0),ct+=.35*a0.curl;let L=1-H.clump*.95*v0*v0;A0=A0.map(k=>k*L),D0=D0.map(k=>k*L)}let w0=g0**(1/M0-1);if(N){let r0=A0.map((v0,C)=>(H.plain?.93:.62)*D0[C]**(1-M0)*v0**M0);A0=r0,D0=r0,E0*=.72,s0*=.5,q0*=1.35,w0=1}else H.plain&&(A0=A0.map((r0,v0)=>D0[v0]**(1-w0)*r0**w0),D0=A0),m0(5)<.07&&(E0*=1.3,s0*=1.7,q0*=.55);D.set([...F,E0,...S,q0,...W0,m0(6),...A0,J,...D0,P,s0*(.8+.4*m0(7)),H.hang,ct,Math.round(w0*63)*64+Math.round(M0*63)+Math.min(.98,H.deep)],_*oe)}),D}function $s(t,e){return o=>{let n=Math.imul(t*8+o+e*65537,2654435761);return n=Math.imul(n^n>>>15,2246822519),n=Math.imul(n^n>>>13,3266489917),((n^n>>>16)>>>0)/4294967296}}function Xs(t,e,o){let n=Math.cos(o),r=Math.sin(o),c=[t[0]*n+(e[1]*t[2]-e[2]*t[1])*r,t[1]*n+(e[2]*t[0]-e[0]*t[2])*r,t[2]*n+(e[0]*t[1]-e[1]*t[0])*r];return Nt(c,e)}function Nt(t,e){let o=t[0]*e[0]+t[1]*e[1]+t[2]*e[2],n=[t[0]-o*e[0],t[1]-o*e[1],t[2]-o*e[2]],r=Math.hypot(...n);return r>1e-4?n.map(c=>c/r):[0,-1,0]}function Ge(t,e,o=e.length/oe){let{gl:n}=t,r=e.length/oe,c=null,s=1;return{dim(l){s=l},gpu(){let l=Wt(n,n.ARRAY_BUFFER,e);c={mesh:Lt(n,Qs(),{buffer:l,stride:oe*4,attributes:[3,4,5,6,7,8].map((a,i)=>({location:a,size:4,offset:i*16}))}),program:t.program({vertex:js,fragment:Vs})}},draw(l,{place:a,scale:i,tilt:h,matrices:u,tint:f,flash:d,glow:x,rim:y}){let{program:A,uniforms:w}=c.program.color,{eye:I,projection:E}=t.camera,v=t.renderHeight*.5*E[5]*i[0]/Math.max(.1,Math.hypot(I[0]-a[0],I[1]-a[1],I[2]-a[2])),D=Math.min(1,Math.max(.16,v/850))*(l==="reflection"?.34:1),F=Math.min(r,Math.ceil(o*D));n.useProgram(A),n.uniform4fv(w.uPlace,a),n.uniform4fv(w.uScale,i),n.uniform2fv(w.uTilt,h),n.uniform4fv(w.uBones,u),n.uniform3fv(w.uTint,f),n.uniform1f(w.uFlash,d),n.uniform1f(w.uGlow,x),n.uniform3fv(w.uRim,y),n.uniform1f(w.uDim,s),n.uniform1f(w.uWide,Math.sqrt(o/F)),n.disable(n.CULL_FACE),n.enable(n.SAMPLE_ALPHA_TO_COVERAGE),St(n,c.mesh,F),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.enable(n.CULL_FACE)}}}var Re=`
void undercoat(inout vec4 colour, inout vec2 detailed, inout float relief) {
  float pixel = length(fwidth(vLocal));
  float broad = 1.0 - smoothstep(0.3, 0.9, pixel * 260.0);
  float fine = 1.0 - smoothstep(0.3, 0.9, pixel * 800.0);
  float h = 0.0;

  if (broad > 0.0) {
    float sum = 0.0;

    for (int i = -3; i <= 3; i++) {
      sum += noise3((vLocal + vFlow * float(i) * 0.0032) * 260.0);
    }

    h += (sum / 7.0 - 0.5) * 3.4 * broad;
  }

  if (fine > 0.0) {
    float sum = 0.0;

    for (int i = -2; i <= 2; i++) {
      sum += noise3((vLocal + vFlow * float(i) * 0.0014) * 800.0);
    }

    h += (sum / 5.0 - 0.5) * 2.0 * fine;
  }

  colour.rgb *= vSkin.rgb * exp(h * vSkin.w * 0.6);
  detailed.x = h;
  relief = 0.0008;
}
`,_e=`
vec4 mirrors(vec3 n, vec3 v, float eye) {
  vec3 r = reflect(-v, n);
  vec3 right = vec3(uView[0][0], uView[1][0], uView[2][0]);
  vec3 above = vec3(uView[0][1], uView[1][1], uView[2][1]);

  return vec4(
    smoothstep(mix(-0.5, 0.0, eye), mix(0.9, 0.5, eye), r.y),
    smoothstep(mix(0.9, 0.972, eye), mix(1.0, 0.985, eye), dot(r, uLightDir.xyz)),
    smoothstep(mix(0.8, 0.955, eye), mix(1.0, 0.975, eye), dot(r, normalize(v * 0.62 + above * 0.62 - right * 0.48))),
    pow(1.0 - max(dot(n, v), 0.0), 5.0));
}
`;var ba=2*Math.PI,Ea=9e4,Oe=[0,.795,.555],Ot=1.36,no=[Math.cos(.22),Math.sin(.22)],Ue=([t,e,o])=>[t,e*no[0]-o*no[1],e*no[1]+o*no[0]],An=([t,e,o])=>[t,e*no[0]+o*no[1],o*no[0]-e*no[1]],se=(t,e,o)=>C0(Oe,T0(Ue([t,e,o]),Ot)),Ca=([t,e,o])=>T0(An([t,e-Oe[1],o-Oe[2]]),1/Ot),re=t=>T0(t,1/Math.hypot(...t)),Ne=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],ce=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],Bt={at:t=>se(.0425*t,.0015,0),radius:.0141*Ot,axis:t=>re([.86*t,.05,.5]),slant:.34},ee={outer:.0088*Ot,inner:.0112*Ot,upper:.0043*Ot,lower:.0041*Ot,rows:[[-2e-4,1e-4,10],[6e-4,.0012,10],[.0022,.002,10],[.0022,.002,11],[.0042,.0022,11],[.0072,.0016,11],[.0098,8e-4,11],[.0122,4e-4,11],[.0146,4e-4,11],[.0172,-.003,11]]},Da=[[1,[.93,.33,-.13],[.3,-.12,.94]],[-1,[.78,.07,.5],[-.35,-.02,.92]]].map(([t,e,o])=>{let n=re(e),r=Nt(re(o),n);return{side:t,at:[.045,.012,-.044],out:n,open:r,wide:ce(r,n)}}),En=[[.0058,-.0292,.1412],[.0098,-.0246,.1405],[.0146,-.0222,.1366],[.0172,-.0196,.13]],Zs=[[-.0425,.043],[-.0482,.053],[-.0512,.068],[-.0524,.086],[-.0522,.104],[-.0508,.12],[-.0498,.142]],eo=[[1,0,[0,.55,0]],[2,1,[0,.6,.31],.08],[3,2,[0,.775,.415],.05],[4,3,se(0,-.046,-.04),.012],[5,1,[.078,.46,.255],.06],[6,5,[.07,.212,.24],.025],[7,1,[-.078,.46,.255],.06],[8,7,[-.07,.212,.24],.025],[9,1,[.085,.63,-.265],.045],[10,9,[.093,.425,-.205],.05],[13,10,[.078,.262,-.34],.025],[11,1,[-.085,.63,-.265],.045],[12,11,[-.093,.425,-.205],.05],[14,12,[-.078,.262,-.34],.025],[15,1,[0,.69,-.385],.03]],tr=(t,e)=>{let o=ce(e,t);return[Math.atan2(o[2],e[2]),-Math.asin(t[2]),Math.atan2(t[1],t[0])]};function Aa([t,e,o],[n,r],c,s,l){let a=(d,x=0)=>[t+(n-t)*d,e+(.082-e)*d,o+(r-o)*d-x],[i,h,u,f]=l?[.0198,.0122,.0148,.031]:[.0195,.0112,.0138,.022];return[...R(B([t,e,o+(l?-.002:.004)],l?[.0205,.034,.029]:[.0245,.034,.0285],.016,c,0),c,s),...l?R(B([t,e+.015,o-.031],[.012,.021,.014],.014,c,0),c,s):[],...R($(a(.02),a(1),[i,i*.88],.014,c,0),c,s),...R($(a(.08,u),a(.94,u),[h,h*.92],.011,c,0),c,s),...R(B([n,.081,r],[.0205,.0215,.0215],.012,c,0),c,s),...[-.0125,.0125].flatMap(d=>[...R(B([n+d*.95,.069,r-.0235],[.0074,.0125,.0078],.003,c,2,[.75,0,0]),c,s),...R($([n+d*.7,.07,r+.002],[n+d,.038,r+f],[.0175,.0165],.008,c,0),c,s),...R(B([n+d*1.02,.0135,r+f+.002],[.0128,.0195,.0285],.002,c,2,[.62,0,0]),c,s),...R(B([n+d*1.02,.008,r+f-.008],[.0125,.0135,.02],.004,c,2),c,s)]),...R(O0(Y0([n,.0545,r+f+.0605],[.06,.05,.03],.001,.003,c,2,[-.66,0,0])),c,s),...R(O0(Y0([n,-.03,r+f],[.06,.03,.09],.001,.0015,c)),c,s)]}function or(){let t=[B([0,.5,-.06],[.156,.206,.26],.08,1,0),B([0,.645,-.2],[.11,.126,.165],.07,1,0),B([0,.49,.2],[.116,.184,.165],.08,1,0),$([0,.638,.24],[0,.704,-.15],[.045,.06],.05,1,0),$([0,.7,-.2],[0,.652,-.36],[.064,.048],.05,1,0),B([0,.66,.255],[.03,.03,.065],.035,1,0),...R(B([.09,.53,.235],[.04,.145,.082],.05,1,0,[.3,0,0])),B([0,.425,.275],[.077,.105,.082],.06,1,0),...R(B([.082,.728,-.15],[.026,.02,.036],.035,1,0)),...R(B([.05,.648,-.385],[.021,.024,.018],.025,1,0)),...R(O0(B([.162,.655,-.075],[.036,.05,.06],.05,1))),...R(O0(B([.182,.54,-.112],[.042,.11,.024],.03,1,0,[-.2,0,0]))),...R(O0(Y0([.178,.318,-.088],[.052,.082,.112],.03,.006,1,0,[.36,.1,.16]))),...R(O0(B([.17,.52,.135],[.036,.13,.024],.035,1,0,[.28,0,0]))),B([0,.55,.35],[.066,.1,.088],.06,2,0),$([0,.6,.35],[0,.8,.436],[.056,.042],.04,2,0),$([0,.565,.365],[0,.725,.448],[.08,.046],.05,2,0),...R($([.078,.46,.25],[.07,.218,.24],[.052,.027],.04,5,0),5,7),...R(B([.081,.368,.24],[.034,.075,.046],.035,5,0),5,7),...R(B([.08,.36,.198],[.02,.034,.024],.03,5,0),5,7),...R($([.085,.63,-.265],[.093,.43,-.2],[.084,.058],.05,9,0),9,11),...R(B([.072,.53,-.305],[.052,.15,.076],.05,9,0,[-.1,0,0]),9,11),...R($([.093,.425,-.205],[.078,.27,-.338],[.053,.0235],.035,10,0),10,12),...R(B([.087,.385,-.258],[.036,.078,.05],.035,10,0,[.7,0,0]),10,12),...R($([.081,.385,-.342],[.078,.283,-.37],[.016,.0118],.025,10,0),10,12),$([0,.69,-.385],[0,.692,-.485],[.022,.011],.025,15,0)],e=[...Aa([.07,.212,.24],[.069,.242],6,8,!1),...Aa([.078,.262,-.34],[.074,-.336],13,14,!0)],o=[B([0,-.006,-.05],[.045,.05,.054],.03,3,0),B([0,.015,-.018],[.041,.0285,.046],.025,3,0),...R(B([.0375,.011,-.001],[.018,.0165,.024],.018,3,0)),$([0,-.021,.012],[0,-.033,.108],[.037,.0235],.03,3,0),B([0,-.001,.05],[.018,.0145,.07],.018,3,0),...R(B([.03,-.024,.032],[.012,.017,.036],.02,3,0)),...R(B([.028,-.06,-.004],[.0175,.044,.05],.028,3,0)),$([0,-.024,-.05],[0,-.026,-.084],[.05,.043],.04,3,0),...R(O0(B([.044,-.022,.05],[.0145,.0125,.034],.016,3))),...R(O0(B([.052,-.013,-.036],[.011,.016,.022],.014,3))),...R(O0(B([.0485,5e-4,.001],[.0165,.0095,.0145],.004,3)))],n=[$([0,-.0305,.085],[0,-.0325,.113],[.0238,.0212],.01,3,0),...R(B([.0108,-.0295,.1195],[.0142,.0195,.0205],.012,3,0)),...R(B([.0088,-.0405,.1215],[.0132,.0102,.0172],.008,3,0)),...R(B([.0088,-.0195,.1295],[.0088,.0066,.0092],.007,3,0)),...R($([.0222,-.0405,.046],[.0206,-.0442,.068],[.006,.0068],.008,3,0)),...R($([.0206,-.0442,.068],[.0165,-.0446,.1],[.0068,.0076],.008,3,0)),...R(B([.0102,-.0278,.1332],[.0058,.0058,.0058],.004,3,0)),B([0,-.0292,.1348],[.0052,.0094,.0052],.005,3,0),...En.slice(1).flatMap((w,I)=>R(O0($(En[I],w,[[.0026,.0034,.0027][I],[.0034,.0027,.0012][I]],.0016,3)))),O0($([0,-.032,.1432],[0,-.0475,.1402],[5e-4,8e-4],.002,3)),B([0,-.0482,.07],[.0165,.0045,.052],.002,3,7)],r=[$([0,-.078,-.018],[0,-.0605,.094],[.0265,.0136],.02,4,0),B([0,-.0572,.1105],[.0142,.01,.0165],.01,4,0),...R($([.0205,-.0515,.05],[.0192,-.0562,.07],[.0052,.0062],.01,4,0)),...R($([.0192,-.0562,.07],[.0138,-.0568,.102],[.0062,.0064],.01,4,0)),O0(B([0,-.0465,.07],[.0125,.0055,.042],.002,4,7))],c=Da.flatMap(({side:w,at:I,out:E,open:v})=>{let D=tr(E,v),F=(S,H=0)=>C0(I,C0(T0(E,S),T0(v,H)));return[B(F(.005),[.0165,.0155,.0145],.012,3,0,D),B(F(.041),[.041,.0178,.0096],.01,3,0,D),B(F(.069,-.0015),[.0245,.0106,.0054],.014,3,0,D),O0(B(F(.042,.0076),[.043,.015,.0104],.003,3,12,D))].map(S=>R(S)[w>0?0:1])}),s=[0,-.062,.084],l=(w,I,E)=>C0(s,T0(An([w,-I,E]),1/Ot)),a=[[.001,.058,.02,0],[.011,.036,.006,-.002],[-.01,.042,.004,.012],[.002,.03,-.012,-.012]].map(([w,I,E,v])=>$(l(w*.8,-.012,v),l(w*1.1,I,v*.4+E),[.0082,.0024],.002,4,5)),i=eo.map(([w,I,E,v])=>[w,I,Ca(E),v&&v/Ot]),h=(w,I)=>{let E=ft({shapes:w,step:I,skeleton:i});for(let v=0;v<E.positions.length;v+=3)E.positions.set(se(...E.positions.subarray(v,v+3)),v),E.normals.set(Ue(E.normals.subarray(v,v+3)),v);return E},u=[];[-.0085,-.0051,-.0017,.0017,.0051,.0085].forEach(w=>{u.push([tt,{at:se(w,-.0485,.1155-w*w*90),scale:[.0021,.0048,.0019]},[4,9]])});let f=[ft({shapes:t,step:.0115,skeleton:eo}),ft({shapes:e,step:.0052,skeleton:eo})],d=[h(o,.0042),h(n,.0021),h(r,.003),h(c,.0028),h(a,.003),Ho(u),...[1,-1].flatMap(w=>[er(w),Be(Bt.at(w),Bt.radius,Bt.axis(w),w,Bt.slant,3,3),Te(Bt.at(w),Bt.radius,Bt.axis(w),w,Bt.slant,ee,3)])],[x,y]=[Yo([...f,...d],.0125),Yo([f[0],...d.filter((w,I)=>I!==4)],.0055)],A=(w,I)=>{let E=Ee(w,I,{reach:16}).map(v=>Math.max(.42,v));return{...w,open:E,skin:w.skin??Float32Array.from({length:E.length*4},(v,D)=>D%4<3?E[D>>2]:1)}};return Gt([...f.map(w=>A(w,x)),...d.map((w,I)=>I===4?w:A(w,y))])}function er(t){let e=[[.027,.046,-.048],[.0305,.074,-.058],[.038,.104,-.078],[.049,.128,-.106],[.063,.142,-.14],[.08,.146,-.176],[.098,.139,-.212]].map(s=>C0(Oe,s)),o=s=>{let l=Math.min(e.length-2,Math.floor(s*(e.length-1))),a=s*(e.length-1)-l,[i,h,u,f]=[-1,0,1,2].map(d=>e[Math.min(e.length-1,Math.max(0,l+d))]);return[0,1,2].map(d=>.5*(2*h[d]+(u[d]-i[d])*a+(2*i[d]-5*h[d]+4*u[d]-f[d])*a*a+(3*h[d]-i[d]-3*u[d]+f[d])*a*a*a))},n=.215,r=s=>.5+.5*Math.cos(ba*s*n/.0032+2.2*Math.sin(s*23)),c=s=>Math.exp(-(((s-.34)/.012)**2))+.35*Math.exp(-(((s-.58)/.014)**2));return nr(260,20,(s,l)=>{let a=o(s),i=re(C0(o(Math.min(1,s+.01)),T0(o(Math.max(0,s-.01)),-1))),h=re(Nt([.93,0,.37],i)),u=ce(i,h),f=ba*l,x=((.0182-.0086*s)*Math.sqrt(1-s**7)+4e-4)*(1+.025*(r(s)-.5)*(1-s)-.05*c(s)),y=1.14+.1*Math.max(0,Math.sin(f))**6,A=C0(a,C0(T0(h,Math.cos(f)*x*.84),T0(u,Math.sin(f)*x*y)));return[A[0]*t,A[1],A[2]]},[3,4],(s,l)=>[s*n,l,r(s),c(s)])}function nr(t,e,o,n,r){let c=[],s=[],l=[],a=new Float32Array((t+1)*(e+1)*3),i=f=>c.slice(f*3,f*3+3);for(let f=0;f<=t;f++)for(let d=0;d<=e;d++)if(c.push(...o(f/t,d%e/e)),s.push(...r(f/t,d/e)),f<t&&d<e){let x=f*(e+1)+d;l.push(x,x+1,x+e+2,x,x+e+2,x+e+1)}let h=i(0),u=0;for(let f=0;f<l.length;f+=3){let[d,x,y]=[0,1,2].map(A=>C0(i(l[f+A]),T0(h,-1)));u+=Ne(d,ce(x,y))}u<0&&l.reverse();for(let f=0;f<l.length;f+=3){let[d,x,y]=[0,1,2].map(w=>i(l[f+w])),A=ce(C0(x,T0(d,-1)),C0(y,T0(d,-1)));[0,1,2].forEach(w=>{let I=l[f+w],E=I%(e+1)===e?I-e:I%(e+1)===0?I+e:I;new Set([I,E]).forEach(v=>A.forEach((D,F)=>{a[v*3+F]+=D}))})}for(let f=0;f<a.length;f+=3){let[d,x,y]=a.subarray(f,f+3),A=Math.hypot(d,x,y);a.set(A>0?[d/A,x/A,y/A]:[0,1,0],f)}return{positions:new Float32Array(c),normals:a,indices:new Uint16Array(l),skin:new Float32Array(s),extra:new Float32Array(c.length/3*4).map((f,d)=>[...n,0,1][d%4])}}var ie=t=>Math.min(1,Math.max(0,t)),e0=(t,e,o)=>{let n=ie((o-t)/(e-t));return n*n*(3-2*n)},st=(t,e,o)=>[t[0]+(e[0]-t[0])*o,t[1]+(e[1]-t[1])*o,t[2]+(e[2]-t[2])*o],ar=(t,e,o)=>[0,1,2].map(n=>t[n]**(1-o)*e[n]**o),ne=[[3.1,2.3,1.45],[2.35,1.68,1.03],.6],ae=[[2.2,1.3,.66],[.8,.45,.2],.5],sr=[[.62,.34,.17],[.2,.105,.05],.45],rr=[.98,.55,.42],Ro=(t,e,o)=>[st(t[0],e[0],o*o),st(t[1],e[1],Math.min(1,1.5*o)),t[2]+(e[2]-t[2])*o],cr=[[.285,.675,.03,.03,.55],[.36,.7,.09,.1,.42],[-.06,.755,.17,.06,.62],[.12,.69,.13,.04,.4],[.04,.64,.17,.05,.22],[-.27,.735,.1,.045,.42],[-.41,.625,.045,.075,.5],[-.375,.5,.03,.12,.4],[.2,.345,.022,.045,.5],[.02,.385,.075,.022,.28],[.06,.29,.06,.02,.3]];function ir(t,e){return ie(cr.reduce((o,[n,r,c,s,l])=>o+l*Math.exp(-(((e-n)/c)**2)-((t-r)/s)**2),0)*(.9+.3*N0(e*34+5,t*20,2)+.4*N0(e*150,t*60,4)))}var Fa=(t,e)=>e.slice(1).reduce((o,n,r)=>{let c=e[r],s=n.map((a,i)=>a-c[i]),l=ie(s.reduce((a,i,h)=>a+i*(t[h]-c[h]),0)/s.reduce((a,i)=>a+i*i,0));return Math.min(o,Math.hypot(...s.map((a,i)=>t[i]-c[i]-a*l)))},1/0);function lr(t,e,o,n,r,c){if(r===15){let J=e0(-.39,-.47,o);return{density:n[2]<-.75?0:19,under:.2,width:.0012,lift:.17,hang:.22+.14*J,clump:.55,length:.066+.045*J,flow:[.2*c,-.05-.5*e0(.1,-.6,n[1]),-1],paint:Ro(ne,Ro(ae,sr,.7*e0(-.2,-.8,n[1])*(1-J)),.62-.2*J),pink:0,deep:.9,stray:.1,plain:!0}}let s=r>=5&&r<=14,l=r<=8,a=s?e0(l?.24:.28,.42,e):1,i=s?e0(0,-.6,n[0]*c):0,h=e0(-.2,-.75,n[2]),u=!s&&(r===2||o>.3)?1:0,f=ie((e-.32)/.4),d=e0(.7,.98,n[1])*(u?.4:1),x=s?0:e0(-.35,-.85,n[1]),y=s?0:e0(-.12,-.3,o),A=e0(.25,.8,n[2]),w=s?0:e0(.425,.385,e+.02*N0(o*30,1,8))*e0(.14,.05,o)*e0(-.24,-.18,o),I=st(st([0,-1,-.28],[0,-.74,-.68],e0(.1,.6,f)),[.2*c,-.25,-.97],e0(.55,.95,n[1]));u&&(I=st(st([0,-.88,-.46],[0,-.7,-.72],e0(.3,.9,n[1])),[.1*c,-1,0],A)),I=st(st(I,[.1*c,-.5,-.87],x),[0,-1,-.22],w*e0(-.95,-.7,n[1])),s&&(I=st([0,-1,l?-.06:.04],l?[0,-1,-.25]:I,a));let E=s?0:Math.exp(-(((o-.285)/.02)**2)-((e-.668)/.022)**2),v=s&&l?.85*e0(.25,.8,n[2])*e0(.165,.185,e)*e0(.255,.235,e):0,D=s&&!l?.6*h*e0(.2,.24,e)*e0(.32,.28,e):0,F=s?e0(.062,.05,e):0,S=.06+.08*N0(t*c*21,e*21,o*21),H=Math.max(s&&!a?0:ir(e,o)*a,v,D,.35*F)+S*(s?1-.4*a:.6);return{density:5.4+3.4*(1-a)+.8*u+.6*w+9*F,under:.22,width:.001-2e-4*(1-a)+3e-4*w,lift:.07+.03*d+.05*h*(s?a:0)+.08*F+.05*w,hang:.02+.12*x+.12*w,clump:.36-.2*(1-a)+.1*w+.3*E,length:.0085+(.0195+.006*d+.006*y)*a+.013*h*a*(s&&!l?1:0)+.026*w+.006*x+.009*F,flow:I,paint:Ro(ne,ae,ie(H)),pink:.35*i+.25*x+.2*w,deep:.93-.4*E,stray:.09+.08*w+.3*E,plain:!0}}function fr(t,e,o,n,r,c,s,l){let{at:a,out:i,wide:h}=Da[s>0?0:1],u=C0([e,o,n],T0(a,-1)),f=Ne(u,i),d=Ne(u,h),x=e>.047&&f>.004?e0(.004,.018,f):0,y=e0(.45,1,Math.hypot((f-.042)/.041,d/.0148));if(l===12)return{density:2.4+8*y,under:0,length:.017,width:6e-4,lift:.16,hang:.02,clump:.45,paint:Ro(ae,ne,.4+.6*y),pink:0,deep:.85,stray:.2,lobe:y,flow:Ue(i.map((w0,r0)=>(r0?1:s)*(w0-(d>0?.3:-.3)*h[r0]))),plain:!0};if(l===5)return{density:r[1]<-.7?0:26,under:.15,length:.042,width:.0012,lift:.02,hang:.05,clump:.75,flow:[0,-1,.16],paint:Ro(ne,ae,.08+.2*e0(.62,.57,t[1])),pink:0,deep:.88,stray:.03,plain:!0};let A=l===11,[w,I,E]=Ie(Bt.axis(s),s,Bt.slant),v=C0(t,T0(Bt.at(s),-1)),[D,F,S]=[I,E,w].map(w0=>Ne(v,w0)),H=D<0?ee.inner:ee.outer,J=(F>0?ee.upper:ee.lower)*(1-Math.min(1,Math.abs(D)/H)**te),P=S>0?Math.hypot(Math.max(0,Math.abs(F)-J),Math.max(0,Math.abs(D)-H)):1,N=e0(.03,-.05,n),_=e0(.02,.035,e)*e0(-.01,-.04,o),Y=e0(.022,.038,o)*e0(-.012,-.035,n)*e0(.036,.022,e),W=st([.35*s,.12,-1],[.15*s,-.5,-.86],_);W=st(W,F>0?[.4*s,.8,-.6]:[.3*s,-.8,-.5],e0(.014,.002,P));let T=Fa([o,n],Zs);W=st(W,[.12*s,n>.09?0:.2,-1],n>.04?e0(.012,.004,T):0);let U=.0072+.0055*N+.004*_+.012*Y,a0=7e-4+2e-4*N,Q=13-3*N,l0=.1+.1*Y;U*=(.45+.55*e0(0,.014,P))*(1-.35*e0(.08,.12,n))*(.4+.6*Math.max(e0(.002,.013,T),e0(.07,.055,n))),x&&(W=st(W,i.map((w0,r0)=>r0?w0:w0*s),x),U=.0085,a0=7e-4,Q=12,l0=.12);let M0=n>.03&&(c===4?r[1]>.45:r[1]<-.8),m0=P*(1-.35*e0(0,-.012,D)-.15*e0(0,.006,F)),E0=n>.12?Fa([e,o,n],En):1,W0=n>.12&&o<-.027&&o>-.0512&&c===3?Math.max(0,e-.0012-.1*(o+.05)):1,A0=Math.min(E0,W0+.002),D0=m0<(A?.0046:.009)||M0||A0<.0042||n>.045&&T<.0024,s0=n>.042?e0(.0026,9e-4,T):0,q0=Math.max(e0(.004,.001,m0),e0(.0058,.0034,A0),s0),g0=Math.max(e0(.0036,.002,E0),.75*s0),ct=Math.max(e0(.015,.003,m0),.4*e0(.095,.125,n),.9*e0(.011,.005,A0));return{density:D0?0:Q*(1-.45*ct),under:.26,length:U,width:a0,lift:l0,hang:0,clump:.3+.1*N,flow:Ue(W),paint:Ro(ne,ae,.2+.14*N0(t[0]*40,t[1]*40,t[2]*40)+.12*N),pink:.2+.75*ct,deep:.94,stray:.1,plain:!0,moist:q0,dim:g0}}function ka(t,e,o,n){if(n!==0&&n!==5&&n!==11&&n!==12)return null;let r=t[0]<0?-1:1,c=o===3||o===4,[,s,l]=c?Ca(t):t,a=c?fr(t,Math.abs(t[0])/Ot,s,l,An(e),o,r,n):lr(Math.abs(t[0]),t[1],t[2],e,o,r),i=N0(t[0]*15+3,t[1]*15,t[2]*11),h=(.45*N0(t[0]*12+7,t[1]*12,t[2]*12)+.35*N0(t[0]*32,t[1]*32+5,t[2]*32))*e0(.01,.028,a.length);a.flow=Nt(a.flow,e),a.flow=Nt(a.flow.map((A,w)=>A+h*(e[(w+1)%3]*a.flow[(w+2)%3]-e[(w+2)%3]*a.flow[(w+1)%3])),e);let u=(3.05/(2.8+2.05*e[1]+.55*e[1]*e[1]))**.6,[f,d,x]=a.paint;a.light=f.map(A=>A*u*(1+.05*i)),a.dark=d.map(A=>A*u*(1+.05*i)),a.mean=x+.05*i,a.lift*=1+.35*i;let y=st(ar(a.dark,a.light,a.mean).map(A=>A*(.72+.2*e0(.03,.012,a.length))),rr,a.pink);if(a.skin=[...y,Math.log(a.light[1]/a.dark[1])],a.moist>0){let A=st([.78,.4,.27],[.1,.04,.028],a.dim);a.skin=[...st(y,A,a.moist),a.skin[3]*(1-a.moist)-a.moist]}return n===12&&(a.skin=[...st([.11,.055,.038],[.95,.56,.42],a.lobe),.4]),a}var hr=`${Re}${_e}
// How bare the skin is here, and moist: the nose, the lips, the lids (the style's fourth number, below nought).
float bareness() {
  return vMaterial == 0 || vMaterial == 11 ? smoothstep(0.0, 1.0, -vSkin.w) : 0.0;
}

void dress(inout vec3 n, inout vec4 colour, inout vec4 surface, inout vec2 detailed, inout float relief, inout float ao) {
  if (vMaterial == 0 || vMaterial == 5 || vMaterial == 11 || vMaterial == 12) {
    float bare = bareness();

    // (At its edges none of the colour of what it borders on.)
    colour = uColor[vMaterial];
    surface = uSurface[vMaterial];

    vec3 under = colour.rgb * vSkin.rgb;

    undercoat(colour, detailed, relief);

    // The bare skin of the nose, the lips and the lids: pink, in pebbles, blotched with grey.
    if (bare > 0.0) {
      float pebbles = noise3(vLocal * 800.0) * (1.0 - smoothstep(0.12, 0.4, length(fwidth(vLocal)) * 800.0));
      float blotch = noise3(vLocal * 95.0 + 3.0);

      under *= mix(vec3(1.0), vec3(0.55, 0.52, 0.52), smoothstep(0.55, 0.8, blotch)) * mix(0.75, 1.2, noise3(vLocal * 190.0)) * (0.8 + 0.4 * pebbles);
      colour.rgb = mix(colour.rgb, under, bare);
      surface.x = mix(surface.x, 0.5, bare);
      detailed.x = mix(detailed.x, pebbles, bare);
      relief = mix(relief, 0.0004, bare);
    }
  } else if (vMaterial == 3 && uSurface[3].x > 0.9) {
    // The eye, shut: the skin of the lids over the ball, and the line of the lashes where they meet.
    float line = abs(vSkin.y + 0.34 - 0.3 * vSkin.x * vSkin.x);

    colour.rgb *= mix(vec3(0.12, 0.07, 0.05), vec3(1.0), smoothstep(0.03, 0.1, line)) * (0.8 + 0.4 * noise3(vLocal * vec3(300.0, 900.0, 300.0)));
  } else if (vMaterial == 3) {
    // The eye: amber, its fibres running to the bar of the pupil, darker towards its edge; round it the ball is brown. Lit
    // from above through the cornea, so brightest in its lower half, and in the shade of the lid at its top.
    vec2 e = vSkin.xy;
    float r = length(e / vec2(1.0, 0.9));
    vec2 q = max(abs(e) - vec2(0.31, 0.06), 0.0);
    float bar = length(q) - 0.105;
    float a = atan(e.y, e.x);
    float fibres = noise3(vec3(cos(a) * 8.0, sin(a) * 8.0, r * 3.0)) * 0.6 + noise3(vec3(cos(a) * 21.0, sin(a) * 21.0, r * 6.0)) * 0.4;
    vec3 iris = mix(vec3(0.05, 0.024, 0.01), vec3(0.25, 0.125, 0.045), smoothstep(0.0, 0.3, bar) * (0.5 + 0.85 * fibres));

    iris *= (1.0 - 0.85 * smoothstep(0.6, 0.76, r)) * mix(1.5, 0.22, smoothstep(-0.25, 0.46, e.y));
    iris *= smoothstep(-0.012, 0.03, bar);
    colour.rgb *= mix(iris, vec3(0.05, 0.026, 0.018), smoothstep(0.72, 0.8, r)) + vec3(0.003, 0.004, 0.007);
  } else if (vMaterial == 4) {
    // The horns: pale tan and mottled with brown, in fine worn ridges across them, broken here and there and brown in their
    // grooves, with a dark ring for each winter; smooth and the colour of honey towards the tip.
    vec2 round = vec2(cos(vSkin.y * 6.2832), sin(vSkin.y * 6.2832));
    float worn = noise3(vec3(vSkin.x * 90.0, round * 3.5));
    float speck = noise3(vec3(vSkin.x * 520.0, round * 10.0)) * 0.6 + noise3(vec3(vSkin.x * 900.0, round * 26.0)) * 0.4;
    float patches = noise3(vec3(vSkin.x * 38.0, round * 2.2 + 7.0));
    float tip = smoothstep(0.07, 0.17, vSkin.x + 0.03 * (patches - 0.5));
    float far = smoothstep(0.0005, 0.0018, length(fwidth(vLocal)));
    float groove = mix((1.0 - vSkin.z) * smoothstep(0.2, 0.55, worn), 0.35, far) * (1.0 - tip);
    float stain = smoothstep(0.46, 0.66, speck * 0.62 + patches * 0.38) * (1.0 - tip);

    colour.rgb *= mix(vec3(1.2, 1.16, 1.08), vec3(1.2, 0.93, 0.58), tip) * (0.72 + 0.5 * patches) * mix(vec3(1.0), vec3(0.45, 0.35, 0.27), groove * 0.75)
      * mix(vec3(1.0), vec3(0.55, 0.42, 0.32), smoothstep(0.45, 1.0, abs(round.y) + 0.35 * (speck - 0.5)) * (0.8 - 0.45 * tip))
      * mix(vec3(1.0), vec3(0.4, 0.29, 0.21), stain * 0.75) * mix(vec3(1.0), vec3(0.36, 0.27, 0.21), min(1.0, vSkin.w) * 0.85) * min(1.0, 0.5 + 16.0 * vSkin.x);
    detailed.x = (vSkin.z * 0.7 * (1.0 - far) + stain * -0.4) * (1.0 - tip) + speck * 0.3;
    relief = 0.0008;
  } else if (vMaterial == 2) {
    // The hooves: horn in rings of growth, golden above and dark and stained where they stand; the dewclaws brown.
    float rings = noise3(vec3(vLocal.x * 30.0, vLocal.y * 420.0, vLocal.z * 30.0));
    float stain = noise3(vLocal * vec3(260.0, 90.0, 260.0));
    float clean = smoothstep(0.007, 0.021, vLocal.y + 0.016 * (stain - 0.5)) * (vLocal.y > 0.05 ? 0.35 + 0.4 * stain : 1.0);

    colour.rgb *= min(1.0, vSkin.b) * (0.75 + 0.5 * rings) * mix(vec3(0.3, 0.26, 0.22), vec3(1.25, 1.2, 1.08), clean);
    detailed.x = rings;
    relief = 0.0004;
  } else if (vMaterial == 7) {
    colour.rgb *= 0.35;
  } else if (vMaterial == 10) {
    // The rims of the lids.
    colour.rgb *= min(1.0, vSkin.b);
  }
}

// What its wet eyes mirror, and its nose, its lips and the rims of the lids a little.
vec3 finish(vec3 n, vec3 v, float shadow) {
  float wet = vMaterial == 3 || vMaterial == 10 ? 1.0 : bareness() * min(1.0, vSkin.b * 1.6);

  if (wet < 0.01 || (vMaterial == 3 && uSurface[3].x > 0.9)) {
    return vec3(0.0);
  }

  float eye = vMaterial == 3 ? 1.0 : 0.0;
  vec4 m = mirrors(n, v, eye);
  vec3 sky = irradiance(vec3(0.0, 1.0, 0.0)) / PI * vec3(0.75, 0.95, 1.3);

  m.x *= 1.0 - 0.85 * eye * smoothstep(0.15, 0.45, vSkin.y);
  return wet * (sky * m.x * mix(0.003 + 0.04 * m.w, 0.018 + 0.8 * m.w, eye) + vec3(1.0, 0.98, 0.95) * (m.y * mix(0.02, 2.0, eye) + m.z * mix(0.012, 1.7, eye)));
}
`,bt={neck:2,head:3,jaw:4,tail:15,root:eo[1][2].slice(1),poll:C0(eo[2][2],T0(eo[1][2],-1)).slice(1),mouth:C0(se(0,-.047,.135),T0(eo[2][2],-1)).slice(1),create(t,e=Ea){let o=Pe(or(),ka),n=Ge(t,He(o,ka,e,9),Ea),r=ut(t,o,{skin:hr,coat:!0,hair:n});return r.skeleton(eo),r.hair=n,r},dress(t,e,o=!1){let n=e?.85:1,r=[n,n,n];t.hair.dim(n),[0,5,11,12].forEach(c=>t.material(c,{color:r,roughness:1})),t.material(2,{color:[.62,.36,.15],roughness:.6}),t.material(3,o?{color:[1.5*n,.95*n,.66*n],roughness:1}:{color:r,roughness:.5,glow:e?.12:0}),t.material(4,{color:[1.02*n,.63*n,.35*n],roughness:.42}),t.material(7,{color:[.2,.05,.06],roughness:.6}),t.material(9,{color:[.7,.62,.42],roughness:.4}),t.material(10,{color:[.3*n,.13*n,.1*n],roughness:.5})}};var ur=2*Math.PI,Et=(t,e,o)=>Math.min(o,Math.max(e,t)),Ta=t=>t*t*(3-2*t),le=(t,e,o)=>{let n=t-e;return n-=Math.round(n),Math.exp(-(n/o)*(n/o))},We=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],Ia=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],ao=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],Je=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],yo=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],_o=t=>ao(t,1/(Math.hypot(t[0],t[1],t[2])||1));function Ba([t,e,o],n){let r=Math.cos(n),c=Math.sin(n),s=1-r;return[r+t*t*s,t*e*s-o*c,t*o*s+e*c,e*t*s+o*c,r+e*e*s,e*o*s-t*c,o*t*s-e*c,o*e*s+t*c,r+o*o*s]}function dr(t,e){let o=new Array(9);for(let n=0;n<3;n++)for(let r=0;r<3;r++)o[n*3+r]=t[n*3]*e[r]+t[n*3+1]*e[3+r]+t[n*3+2]*e[6+r];return o}function mr(t,e,o,n){let r=We(t,e),c=We(o,n),s=new Array(9);for(let l=0;l<3;l++)for(let a=0;a<3;a++)s[l*3+a]=o[l]*t[a]+n[l]*e[a]+c[l]*r[a];return s}var pr=(t,e)=>{let o=[e[0]-t[3],e[1]-t[7],e[2]-t[11]];return[t[0]*o[0]+t[4]*o[1]+t[8]*o[2],t[1]*o[0]+t[5]*o[1]+t[9]*o[2],t[2]*o[0]+t[6]*o[1]+t[10]*o[2]]},vr=(t,e)=>[t[0]*e[0]+t[4]*e[1]+t[8]*e[2],t[1]*e[0]+t[5]*e[1]+t[9]*e[2],t[2]*e[0]+t[6]*e[1]+t[10]*e[2]];function qe(t,{parent:e,upper:o,lower:n},r,c,s,l,a=0){let i=Y=>[Y[0]*c,Y[1],Y[2]],h=i(r.shoulder),u=i(r.elbow),f=Je(i(r.wrist),ao(i(r.along),r.grip)),d=Math.hypot(...yo(u,h)),x=Math.hypot(...yo(f,u)),y=_o(yo(u,h)),A=_o(We(y,[0,0,1])),w=t.bone(e),I=pr(w,s),E=vr(w,l),v=yo(I,h),D=Et(Math.hypot(...v),Math.abs(d-x)+.001,d+x-1e-4),F=_o(v),S=yo(E,ao(F,Ia(E,F)));Math.hypot(...S)<1e-6&&(S=yo([0,-1,0],ao(F,-F[1]))),S=_o(S);let H=Math.acos(Et((d*d+D*D-x*x)/(2*d*D),-1,1)),J=Je(ao(F,Math.cos(H)),ao(S,Math.sin(H))),P=_o(yo(Je(h,ao(F,D)),Je(h,ao(J,d)))),N=_o(We(S,F)),_=Math.acos(Et(Ia(J,P),-1,1));t.orient(o,mr(y,A,J,N)),t.orient(n,dr(Ba(A,_),Ba(y,a)))}function za(t,e,o,n){let[r,c]=[Math.hypot(...o),Math.hypot(...n)],s=Et(Math.hypot(t,e),Math.abs(r-c)+.001,r+c-1e-4),l=Math.atan2(e,t),a=l-Math.acos(Et((r*r+s*s-c*c)/(2*r*s),-1,1)),i=Math.atan2(s*Math.sin(l)-r*Math.sin(a),s*Math.cos(l)-r*Math.cos(a)),h=a-Math.atan2(o[1],o[0]);return[h,i-Math.atan2(n[1],n[0])-h]}function La(t,e,o,n,r=0){let c=Et(Math.hypot(t,e),.05,o+n-1e-4),s=Math.atan2(-e,-t),l=Math.acos(Et((o*o+c*c-n*n)/(2*o*c),-1,1)),a=s-l,i=Math.PI-Math.acos(Et((o*o+n*n-c*c)/(2*o*n),-1,1));return[a,i,-(a+i)+r]}function Sa(t,e,o,n){return[-o*Math.cos(t)-n*Math.cos(t+e),-o*Math.sin(t)-n*Math.sin(t+e)]}function Pa(t,e,o=0){let n=[t,t+Math.PI].map(r=>{let c=(r/ur%1+1)%1,s=le(c,.72,.13),l=-(.38*Math.cos(r)+.02+.55*o*s)*e,a=(.1+.25*le(c,.12,.06)+(1.05+.9*o)*s)*e,i=(-.28*le(c,0,.045)+.45*le(c,.62,.06)-.12*le(c,.82,.08))*e;return{hip:l,knee:a,foot:i,swing:.3*Math.cos(r)*e}});return{legs:n,arms:n.map(r=>r.swing),elbows:n.map(r=>.25+.3*Math.max(0,-r.swing)),twist:.08*Math.sin(t)*e}}function Fn(t,e=.62){let o=(t%1+1)%1;if(o<e)return[1-2*o/e,0];let n=(o-e)/(1-e);return[-1+2*Ta(n),Math.sin(Math.PI*n)]}function Ke(t){let e=t<.22?Math.sin(Math.PI/2*(t/.22)):t<.3?1-(t-.22)/.08:t>.86?Math.sin(Math.PI*((t-.86)/.14))*.6:0,o=Et((t-.22)/.64,0,1);return{crouch:e,flight:Ta(o),height:Math.sin(Math.PI*o),tuck:Math.sin(Math.PI*Et((t-.25)/.45,0,1)),push:Math.sin(Math.PI*Et((t-.18)/.3,0,1)),land:Math.sin(Math.PI*Et((t-.6)/.35,0,1))}}var Ha=96e3,ue=[0,.855,.68],n0=(t,e,o)=>[ue[0]+t,ue[1]+e,ue[2]+o],he={outer:.0125,inner:.0165,upper:.0062,lower:.0068,rows:[[-2e-4,1e-4,10],[3e-4,6e-4,10],[.0016,9e-4,10],[.0016,9e-4,11],[.0028,8e-4,11],[.0046,3e-4,11],[.0075,-.0055,11]]},so={at:t=>n0(.0387*t,.0012,-.0032),radius:.0115,axis:t=>[.2*t,.2,.9592],slant:.5},Vt=[[1,0,[0,.59,0]],[2,1,[0,.64,.22],.1],[3,2,[0,.82,.515],.05],[4,3,n0(0,-.05,-.045),.01],[5,1,[.085,.54,.2],.07],[6,5,[.08,.15,.235],.03],[7,1,[-.085,.54,.2],.07],[8,7,[-.08,.15,.235],.03],[9,1,[.08,.59,-.2],.08],[10,9,[.093,.415,-.135],.05],[13,10,[.085,.235,-.32],.03],[11,1,[-.08,.59,-.2],.08],[12,11,[-.093,.415,-.135],.05],[14,12,[-.085,.235,-.32],.03],[15,1,[0,.67,-.29],.04]];function xr(){let t=(u,f,d,x)=>[...R(B([u,.036,f],[.046,.035,.058],.02,d,0),d,x),...[-.0325,-.011,.011,.0325].flatMap((y,A)=>R(B([u+y,.022,f+(A%3?.05:.036)],[.0138,.0205,.028],.006,d,0),d,x))],e=[B([0,.585,.16],[.125,.16,.165],.07,1,0),B([0,.57,.02],[.126,.168,.17],.07,1,0),B([0,.575,-.12],[.116,.165,.15],.07,1,0),B([0,.588,-.215],[.115,.12,.1],.06,1,0),B([0,.7,.17],[.075,.055,.11],.06,1,0),...R(B([.082,.59,.2],[.052,.125,.08],.05,1,0,[.25,0,0])),B([0,.465,.24],[.072,.06,.07],.05,1,0),$([0,.645,.25],[0,.79,.49],[.13,.105],.06,2,0),B([0,.605,.41],[.118,.152,.115],.06,2,0),B([0,.755,.35],[.085,.06,.12],.05,2,0),...R($([.085,.54,.2],[.086,.4,.21],[.068,.05],.04,5,0),5,7),...R(B([.088,.415,.185],[.032,.038,.034],.03,5,0),5,7),...R($([.086,.4,.21],[.08,.15,.235],[.048,.034],.03,5,0),5,7),...R(B([.08,.15,.24],[.035,.034,.036],.02,6,0),6,8),...R($([.08,.145,.24],[.08,.06,.26],[.033,.034],.015,6,0),6,8),...t(.08,.28,6,8),...R($([.08,.59,-.2],[.093,.415,-.135],[.098,.06],.05,9,0),9,11),...R(B([.085,.51,-.225],[.066,.145,.105],.05,9,0,[-.25,0,0]),9,11),...R($([.093,.415,-.135],[.085,.235,-.32],[.058,.034],.035,10,0),10,12),...R(B([.09,.375,-.195],[.044,.08,.058],.03,10,0,[.7,0,0]),10,12),...R(B([.085,.235,-.327],[.03,.035,.035],.02,13,0),13,14),...R($([.085,.23,-.322],[.083,.06,-.29],[.03,.031],.015,13,0),13,14),...t(.083,-.262,13,14),$([0,.67,-.29],[0,.58,-.345],[.036,.042],.04,15,0),$([0,.58,-.345],[0,.4,-.37],[.042,.042],.03,15,0),$([0,.4,-.37],[0,.27,-.365],[.042,.02],.03,15,0)],o=[B(n0(0,-.004,-.083),[.061,.054,.082],.04,3,0),...R(B(n0(.036,.02,-.105),[.034,.036,.05],.03,3,0)),...R(B(n0(.05,.036,-.112),[.026,.031,.04],.03,3,0)),B(n0(0,.01,-.026),[.049,.027,.05],.03,3,0),...R(B(n0(.033,.0165,-.004),[.023,.0105,.019],.015,3,0,[0,.25,.1])),...R(B(n0(.047,-.023,-.036),[.023,.022,.048],.03,3,0)),...R(B(n0(.045,-.052,-.055),[.028,.034,.042],.035,3,0)),$(n0(0,-.0255,-.005),n0(0,-.037,.09),[.035,.0255],.03,3,0),B(n0(0,-.009,.045),[.017,.011,.06],.015,3,0),...R(B(n0(.019,-.0495,.082),[.0214,.0252,.031],.012,3,0)),...R(B(n0(.029,-.055,.038),[.0125,.018,.052],.014,3,0)),B(n0(0,-.056,.081),[.0135,.0192,.0225],.008,3,0),...R(O0(B(n0(.0395,.001,.0125),[.0215,.0145,.0155],.006,3))),...R(B(n0(.082,.047,-.1),[.0265,.036,.0125],.016,3,0,[-.05,.4,-.3])),...R(B(n0(.0945,.075,-.103),[.0175,.0285,.0085],.012,3,0,[-.05,.4,-.35])),...R(O0(B(n0(.092,.053,-.0895),[.0165,.036,.0095],.004,3,0,[-.05,.4,-.32]))),...R(B(n0(.102,.097,-.104),[.0085,.0145,.006],.01,3,0,[-.05,.4,-.35])),...R(B(n0(.068,-.058,-.095),[.052,.075,.045],.04,3,0)),$(n0(0,-.098,-.06),n0(0,-.2,-.16),[.068,.092],.05,3,0),$(n0(0,-.032,-.17),n0(0,-.01,-.1),[.082,.062],.05,3,0)],n=[B(n0(0,-.058,.032),[.0255,.0085,.066],.002,3,7),...R($(n0(.0365,-.0705,0),n0(.028,-.0735,.078),[.0035,.0025],.002,3,10)),$(n0(-.026,-.0735,.086),n0(.026,-.0735,.086),[.002,.002],.002,3,10)],r=[[.0405,-.0715,-.006,.0045],[.0355,-.0745,.02,.0052],[.0262,-.0772,.045,.0054],[.0152,-.0787,.068,.0056],[.0058,-.079,.079,.0058]],c=[$(n0(0,-.074,-.04),n0(0,-.0865,.06),[.029,.0185],.02,4,0),B(n0(0,-.089,.068),[.018,.0135,.016],.01,4,0),O0(B(n0(0,-.0655,.026),[.0185,.0115,.052],.003,4,7))],s=[...r.slice(1).flatMap(([u,f,d,x],y)=>R($(n0(...r[y].slice(0,3)),n0(u,f,d),[r[y][3],x],.004,4,10))),$(n0(-.0058,-.079,.079),n0(.0058,-.079,.079),[.0058,.0058],.004,4,10),...R(B(n0(.0365,-.066,.004),[.0038,.0125,.0175],.004,4,10))],l=[B(n0(0,-.0635,.028),[.0195,.0105,.044],.002,4,8),B(n0(0,-.0682,.0618),[.0186,.0098,.021],.01,4,8)],a=[B(n0(0,-.029,.111),[.0232,.0152,.015],.005,3,2),...R(B(n0(.0102,-.0398,.1125),[.0116,.0124,.013],.006,3,2)),B(n0(0,-.0435,.1118),[.012,.0098,.011],.006,3,2),...R(O0(B(n0(.0112,-.0392,.1262),[.0056,.0052,.0085],.004,3,2)))],i=[],h=(u,f)=>It([[0,0],[u,0],[u*.97,f*.3],[u*.78,f*.6],[u*.45,f*.85],[u*.16,f*.98],[0,f]],14,1);return[1,-1].forEach(u=>{i.push([h(.0033,.0175),{at:n0(.0193*u,-.0765,.0742),turn:[.05,0,-.06*u]},[4,9]],[h(.0036,.017),{at:n0(.0205*u,-.057,.083),turn:[Math.PI,0,.08*u]},[3,9]]),[.0023,.0068,.0112].forEach(f=>i.push([tt,{at:n0(f*u,-.0748,.0812-f*.42),scale:[.0019,.0028,.0014]},[4,9]],[tt,{at:n0(f*u,-.0635,.0935-f*.3),scale:[.0027,.004,.002]},[3,9]]))}),[[.08,.28,6,8],[.083,-.262,13,14]].forEach(([u,f,d,x])=>[1,-1].forEach(y=>{[-.0325,-.011,.011,.0325].forEach((A,w)=>{i.push([ma(.0048,.022),{at:[(u+A)*y,.017,f+(w%3?.073:.059)],turn:[1.85,0,0]},[y>0?d:x,6]])})})),Gt([ft({shapes:e,step:.012,skeleton:Vt}),ft({shapes:o,step:.0045,skeleton:Vt}),ft({shapes:n,step:.0026,skeleton:Vt}),ft({shapes:c,step:.0026,skeleton:Vt}),ft({shapes:s,step:.0024,skeleton:Vt}),ft({shapes:l,step:.003,skeleton:Vt}),ft({shapes:a,step:.0013,skeleton:Vt}),Ho(i),...[1,-1].flatMap(u=>[Be(so.at(u),so.radius,so.axis(u),u,so.slant,3,3),Te(so.at(u),so.radius,so.axis(u),u,so.slant,he,3)])])}var Na=t=>Math.min(1,Math.max(0,t)),Z=(t,e,o)=>{let n=Na((o-t)/(e-t));return n*n*(3-2*n)},F0=(t,e,o)=>[t[0]+(e[0]-t[0])*o,t[1]+(e[1]-t[1])*o,t[2]+(e[2]-t[2])*o],Tt=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],Ga=(t,e,o)=>[0,1,2].map(n=>t[n]**(1-o)*e[n]**o),fe=t=>xe(t,[]),gr="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_",wr=["BxrfecBEAvgfdDEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DSROonnBSROonnBLKHmmlBPNLfeeFxwvffeExwvffeEKIFggeDAyvgfeAvutddcBvutddcBzzxeeeBzzxeeeB","BxrfecBBxrfecBEAvgfdDEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DSROonnBSROonnBLKHmmlBPNLfeeFuts888Clkk555BGEBbaaGsrp998Eoooa99CzzxeeeBzzxeeeBzzxeeeB","rmiecaBBxrfecBBxrfecBEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DNLI666ISQMkkjEEDBddcEFEDggfCtts887Eqqp665DAyxaa9Dusr988Ctsr777EzzxeeeBzzxeeeBzzxeeeB","rmiecaBrmiecaBBxrfecBBxrfecBEAvgfdDEAvgfdDDAwdcbCywtbaaBxvt998Cyxv998CFEAcbaDJIEfedDFECccbBEDB888EDCB999BIHF888CEDB888Auts555DPNL777DHGEddcEHGEfeeDrrr888Donn888Bxwu999FGDAhgfDyxvddcByxvddcByxvddcBzzxeeeB","zvqigeGrmiecaBrmiecaBBxrfecBBxrfecBICvigdzHCvigdCyuqdbaBvtqa98AyvsdcbBHEAfedCGFCcbbDzywaaaCCBzaaaDFECbbbEFECbbbFDCBaaaCAzyaaaCuutaaaCCAxcbbDIGDffeEvvu888Cxxw999Czyw887FJFAigfDvspcbazvspcbazAxsfdbCAxsfdbC","zvqigeGzvqigeGrmiecaBrmiecaBExrkheCxsmhebBAvqgebyEztgecCBxrhfcDEzugecBJEzdcaEGCxedbDEAwddbEHDzgfeDJFBgfdDIFAdcbEDAwaa9FDCAbbaCEDBkkjDJGCihgBIFAfedDywuaa9CCyvaa9EFAxcbaFBxucbaEBxtgfcCAxsfdbCAxsfdbCAxsfdbC","zvqigeGzvqigeGzvqigeGsnifc9CExpmidBAunjgdAwrmhebBEyrgdbBDxqlheBLEwqnjBGCwljgDFAuedbEKFAljgDRLEnliDTNGigeCMHBfdbEGCydcbEHFAfecGMKFmljFMIEhgeCIEzljhCJFCdcbEHBugecEMExhfcEJCvgebDKGAfdcGPJDljhCPJDljhCHAtolhD","CysolhBCysolhBCysolhBysmheaxwqjjfbzBunkgcCwsmfc9Dwsndb8zDwogeaGIBtplgyNHArnkDLExnkgDOIApmjBQKCjheCQKDkigEPIBhfdENHzjheDKGzkifFQMFnljHMHBljhCOJDpnlCNHBmkhCMDuokgCQEvnjfCPGwifcFKFzecaDTMEmkhEIDwmjgBHAtolhD","HCwlkiCHCwlkiCHCwlkiCGzqokfyBumjfbBCumifbCysleb8Dwrlec9BCwofdaDKDusoiCRNFxuqDRMFqnkDVNEpnjDUMDqokDYPFpmjGUMDsolBUMDnliGWOFomjETNEqokFMGzmkhDNHzqnkCMFxkhdENBrlhcFUGtsngDTIvlieEEysdb9DSJBqnkEUMCsokBMExmjgE","CBAponyNJDpnkGNJDpnkGJBrtohCIyookezDvneb8Fwqjeb8Btpkca7Dxsma86EPHzuqkzSOGvtoGTOHyvrDVOGspmCYOEwsnCTKBxtnCULBuqlCWNDpmjEYQGurmDWPGwtoFSKAtqlCSJzuqlDRHytoiDTFstngBXItpkeDZKxkhcINDsifcESLDsokGWOEwsnDXPFurmE","CBAponyCBAponyOKDwvsELDuyriBJzoqlfzEwngd8EDvmieaCztnca7Evqlca7CTLCmjfIUPHzwqEXQIEAvBWPGBxtEWNExtoDULAvrmCVLBvrmEUKAtpkC-RHvrmIYRIBwrDRIzwsmATIyxsmDQDrxqiARFsnjeEVHtmidD_NvlhcE_LwqlfFXPGCxrGXOEsplGZQHCytE","xvrrpnxxvrrpnxLHBqolEMFwAvnBMCrtohCIzplhcCBulfc8EFxpeb8Exqjfc8ETLClhcEUOGzwrBTMFyuqCVOHyuoBWPGAxrHVMDCxsCTJztpkEWOFCysEXQHDzuGUNEDysBNGyzupDSKAAtlAOCopkdGNDshfbFWKzeb9F_PAfdaG_SDtpiF_UHJDwBZQHzvqEZSKAxsG","AxstqmBAxstqmBCztljgyMGzzvpDNFvwrkzKBqpkfCBtlieaCxqhhe9CzsijfaCPJzmicFTNFyvrGLEwsoiAQJByunAWPIJFzAUOFFBvAVMDzunCWQHGAuzTOGFCxFRLDGBvCZTMCytAXPFxrkCQDpnicELExmjgEVLAkheD_PDqmiE_VIEAuC_TJIDxDZSKLHACZSKAxsG","CzunlhFCzunlhFvrmmjfAMHArojEQJAyunCKBrnkeCAtkc97ICulgc8FGyomicBPIxlieGXRJCytEJDxwsmCQJCDysATOGJFzBUOGHDxBTMEGBuATNFIEyCUQJJFyGUPINJCCZUNNICA-PGztlCRFsplfELDuplgE_UIrojD_WJwsnFUNEwrmE_TJIDxDZSKLHACZSKLHAC","DAuomiCDAuomiCytnlieAIExnkfwSMDxupEQJykgbEDvnb86HHzojfaGMFulieHRKzmjfJVRKvsoGHButpkAPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHETQLOLFvZWPSPJAZSJDyrCOFtpkfDRFtojeD_WKFzrGYQGkgdvKzorlfAKzorlfAZSKLHACZSKLHAC","GEAyvrECzumkgzxrlmjeDytmnjfxTMCxtoGNEulhdGFyofd9GOIzkhdGSLCkieISOGAytFOKFxupEHButpkAPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHETQLOLFvZWOUNEJ_RFFAtyUKzrmgG_OytngD_UHsniBNCspkfyKzorlfAKzorlfAKzorlfAZSKLHAC","HFBuspDEztkifBAuolieCCxqokfqPJAurlFIBslieHEyrdb8DOJBkieJSQMzxsFPNIAyvCOKFxupEOKFxupEPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHE_UKSJAF_UKSJAF-QFFzsAVKzztmF_TEtoiFTKynjdwRHxtmgxRHxtmgxRHxtmgxKzorlfAKzorlfA","DzvspmDEysljfAAunnjfAKFyqniwNIBsqlDLGznkhENLEmkgHQPKwvsGSQMzxsFPNIAyvCPNIAyvCOKFxupEOKFxupESQKLIECRPKMJEDSQKLICzVTMSNHD-ULUOHD-ULUOHD-ULUOHD-RIFztCYNAxsnE_UIzunDXLxnjdxULDrleDULDrleDULDrleDULDrleDULDrleD","HBvurmABwpnkfBxtnpkfuNJDrnkENIAqojGRPKywsBRPLqpnIQPKwvsGQPKwvsGPNIAyvCPNIAyvCPNIAyvCOKFxupESQKLIECRPKMJEDSQKLICz-UMOKED-UMOKED-UMOKED-UMOKED_TIBxrB_THyupC-ULEAuE_QDqlfxYSJsngCYSJsngCYSJsngCYSJsngCYSJsngC","HBvurmAwrmhfeBPNLnkgANHznlhCUPGpnjFTRNvuqGRPLqpnIRPLqpnIQPKwvsGQPKwvsGPNIAyvCPNIAyvCPNIAyvCSQKLIECRPKMJEDYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFHZTJJDwv_UIMGyw_WNEAvEXSJplhF_WMCwpF_WMCwpF_WMCwpF_WMCwpF_WMCwpF","wrmhfeBwrmhfeBPNLnkgAHBstpjBPNGwupETRNvuqGTRNvuqGRPLqpnIRPLqpnIQPKwvsGPNIAyvCPNIAyvCPNIAyvCPNIAyvCYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFH-QFNGzs_SHNGyt-WOvutD_UKAxty_WLMHBD_WLMHBD_WLMHBD_WLMHBD_WLMHBD"],Mr=["tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeusomigewsomigew","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCCBAba9wJIGeeeuJIGeeeuJIGeeeuJIGeeeusomigewsomigewsomigewsomigew","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCCBAba9wCBAba9wVTQpppFVTQpppFsomigewsomigewsomigewsomigewsomigew","uutaaaDwvucbbCCBzbbaEEDChgfCEDBhhgDMKIjjiExwvca9AKJHa87zIHFjhgAYVRgecwsomigewsomigewsomigewsomigewsomigewsomigew","pppbbbDuut888GGFEdddCAAzdddDAzyggfAJIGjiiCDCB987FIHEba9ADByfeeBNMJdbaBpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbz","srr999FvutaaaFBAz888EEDCgggBJIGeeeEKJHjjjBIHFccbDIHF988CCAycbbDIGEfdcCpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbz","ttscccAAzyeeeCFECdddBONKeeeDFEDhhhAONLlllyOMKjjiCHGEfedCAzycccEwutihgAwutihgAwutihgApnkfdbzpnkfdbzeee655Eeee655E","qqqdddCBAzcccCHGFcccDMLJcccDNLJgggCLJHgggCKJHiiiDPOMlllDQOMgggBtsrfeeAtsrfeeAqpocbbzqpocbbzeee655Eeee655Eeee655E","rqqbbbDCBAcccDKJHgggCTRPeeeDNMKgggCKJHiihBEDCjjjEJIGjjjCPOLlllCGFDjiiFqpocbbzqpocbbzeee655Eeee655Eeee655Eeee655E","tssccczCCAfffCRQNiiiDVTQiiiETRPeeeEONKfffADCBhhhzJIGjjjCONKlllBIHFlllABAzbaaBeee655Eeee655Eeee655Eeee655Eeee655E","rrqccbCHGEffeCUSPpppEZWSoooDTROiiiDFFDdddCDCBcccDDCBgggAEECjjjDHGFhhhBGFDllkCxwv888Dxwv888Dxwv888DBAzlllzBAzlllz","zyxeeexSQOhhgGVTPxwvyVTQssrDRQNoonBFEDhhhFwwvdddAFEDgggyEDCfffCxwvdddCzzygggCCBAiiiGCBAiiiGBAzlllzBAzlllzBAzlllz","FECddcCTPLjigFWTPtsrGWUQvvuCQNKponDLJFponDHGEjjiBBAzggfACBAfffyyyxfffByxwdddEDCAiiixBAzlllzBAzlllzBAzlllzBAzlllz","FECfeeBPLHhgfFPKGrqoBWUQvvuCQNKponDLJFponDJGEjihAAzyhggzxwvdddByxweeeBwwveeeABAzcccCBBzeeeEBBzeeeEBBzeeeEAAyiiiJ","uts777EGCzjhgCLFCljhELFCljhENLJtrrAVTOponMVTOponMJHEiihxuutcccDyxweeeAssr888ArrqbbbAvvueeeyvvueeeyAAyiiiJAAyiiiJ","wtsaa9GKDzmjiyBwtigeyDAyihgGNLJtrrAWUQEDBDXUQxwuDVSMqpoFNKFcbbCxwvaa9EqqobbbDppoaaaBqppeeezxwveeeCAAyiiiJAAyiiiJ","GCyljiCTKEspmDXLDqnjDNGBtplCSQMzxvARQMqpoESQMnnlEYVOFEABWTMpooLMJCeeeDFBxbbbDywudddCuttcccDyyxdddEzzxdddIzzxdddI","HByoljCTKDzurAYLExrnFOFxvplBVQLwurBVTQrqpEVTOvusF-XQSQMB-XQSQNJVTPqqpFJIGddcACCAhhhvuttcccDyyxdddEzzxdddIzzxdddI","FAwuqoBUKEytqB_NGHzuDWJzDvpB_XQHCyE_ZTTROF-ZTNLIK_XRWTOD-XPUSLCWUNFFBzUSMyyvDMKHttrIDCAhhhxDCAhhhxzzxdddIzzxdddI","TROzusBVTQGCzD-VRMGDy-RILEyz_YTKFAC-ZVUSPzZZW-XTB_ZTUQMF-XOQOHyYVMFEzFZWOCByDQPJkkjHzzxcccFzzxcccFzzxcccFzzxcccF","TROzusBVTQGCzD_ZTRPNE-XTMJDBZWSECzB_YTFECzZWSJHFFYUQDAvD_VLLGzEZWLPNGAZWNLKFFXVOnnlKSRNoomFSRNoomFSRNoomFSRNoomF","TROzusB_YTVTQw_YTVTQw_YTIHFEXURtssHXVRjjjJVSNzxwEYQGJExy_TIJExC_VMWQJv_XMOLFAXVOponGNLJrqqwNLJrqqwNLJrqqwNLJrqqw","_YTNMKz_YTNMKz_YTNMKz--UHGEDWUQkjjDJHEhhhEMFxnlizYPEyupC_SHNHBG_TKWPHD_VMKIDDXVPAzxFNLJrqqwNLJrqqwNLJrqqwNLJrqqw","ZZYEDCDZZYEDCDZZYEDCD_ZTGFECWUQkjjDXNDyvqE_PDDxrDTLAFzsDXOFCxtFYRKKGCxWTMtsqETRNyxvHTRNyxvHTRNyxvHNLJrqqwNLJrqqw","ZZYEDCDZZYEDCDZZYEDCD_ZTGFEC_QCOGxD_QCOGxD_QDJDvBZPDICuz_RGJExz-UMMIDEWTMwwtFPOKBAyBPOKBAyBPOKBAyBPOKBAyBPOKBAyB","ZZYEDCDZZYEDCDZZYEDCDUKywsmCUKywsmC_QDqpoM_QDNHxA_RFHCxD_UJQKDyZTKLHCyWTLBAxGPOKBAyBPOKBAyBPOKBAyBPOKBAyBPOKBAyB","_WMFAxt_WMFAxtYMzOFvBYMzOFvBYMzOFvBYQHvsqG_QELEwz_SHEBvE_VJIEzAZWMROHD-XNzywE-XNzywE-XNzywEPOKBAyBPOKBAyBPOKBAyB","_YTpppI_WMFAxt_WMFAxtVKzCxrCVKzCxrC-PEvsoB_SFKDwA_UJAxtH_VLAxtHZWOQOJz_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFyPOKBAyB","_YTpppI_WMFAxt_WMFAxtXOFtroBTKAqolJ-PDpnkH_SGIDvF_VKQMFAZVMAyvGXVOzywD_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFy","_YTpppIYVStrpG_VQtqoEYOEpmkI-ODvroD-PEtqnD_TJMGAz_WMByvGZUNutrKQOMjiiDQOMjiiDQOMjiiD_YOKJFy_YOKJFy_YOKJFy_YOKJFy","XOHxuqE_RHzvqB-QGpljH_RGvsoF_PEwsoz-QFAxrC_RIEzuC_WLjihFSPLqqoAMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz_YOKJFy_YOKJFy","ZQFytnF_SIytoFXOFuqmC_SGBwrD_QGAvqy_RIAwsCZSIBxtzUQIihfDCAynnmCMLIfffzMLIfffzMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz","-THDztA-SIxsnFYPGxtpD_ULspmI-SICytCZRIusoFWRJutqCKIEjjiAIHFllkJIHFllkJIHFllkJMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz","_UIEAvA_TIFAwz_SIEAvC_VMyuqI_ULIEACXQJqnlCKHDrqoyIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJMLIfffzMLIfffzMLIfffz","_UKFBwA_SJFBxA_VLEBwB_XOJFAC_VOCywETLFolhwKHDrqoyIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJMLIfffz","_WKIEzA_VLEBxF_VLEBwB_XOJFAC_VOCywETLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJ","_WKIEzA_VLEBxF_VLEBxF_XOJFAC_VOCywETLFolhwTLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJ","_WKIEzA_VLEBxF_VLEBxF_VLEBxF_VOCywETLFolhwTLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJ"];function Oa(t){let e=t.length,o=t[0].length/7,n=t.flatMap(r=>Array.from({length:o},(c,s)=>Array.from({length:7},(l,a)=>{let i=gr.indexOf(r[s*7+a])/63;return a<6?2.4*i**2.2:i})));return(r,c)=>{let s=Math.min(o-1.001,Math.max(0,r-.5)),l=Math.min(e-1.001,Math.max(0,c-.5)),a=Math.floor(s),i=Math.floor(l),h=u=>{let f=(d,x)=>n[(i+x)*o+a+d][u];return(f(0,0)*(a+1-s)+f(1,0)*(s-a))*(i+1-l)+(f(0,1)*(a+1-s)+f(1,1)*(s-a))*(l-i)};return[[h(0),h(1),h(2)],[h(3),h(4),h(5)],h(6)]}}var yr=Oa(wr),br=Oa(Mr),Ve=.00115,Ra=[Math.sin(.4),Math.cos(.4)],Qe=[Math.cos(.36),Math.sin(.36)],Er=(t,e,o)=>yr((640+(o*Ra[1]-t*Ra[0]-.1566)/Ve-150)/24,(262+(.775-e)/Ve-240)/24),Ar=(t,e,o)=>br(t/Ve/8,(248.5-(e*Qe[0]-o*Qe[1])/Ve-112)/8),Ye=[1.2,.95,.6],Fr=[.31,.205,.14],je=[1.9,1.82,1.7];function kr(t,e,o,n,r,c){let s=r>=5&&r<=14,l=r===15,a=s?Z(0,-.7,n[0]*c):0,i=Na((e-.43)/.3),h=.054-.01*Z(.55,.9,i),u=.0016,f=.15,d=.04,x=2.4,y=.62,A=F0(F0([0,-1,-.15],[0,-.85,-.52],Z(.05,.35,i)),[0,-.5,-.86],Z(.6,.95,i));if(l)A=[0,-1,-.08],h=.064,f=.26,x=2.4;else if(s){let D=r<=8,F=Z(D?.28:.26,.48,e);A=[0,-1,D?-.15-.25*F:-.1-.75*F],h=.018+.03*F,u=.0014+7e-4*F,f=.13+.03*F,d=0,x=3.2-.6*F,y=.3+.32*F;let S=Z(-.2,-.75,n[2])*Z(.1,.2,e);h+=.014*S,f+=.09*S}else{let D=Z(-.3,-.8,n[1]);if(A=F0(A,[.1*c,-.6,-.7],D),d+=.35*D,h+=.012*D,x+=.9*Z(.55,.9,i),r===2||o>.27){let F=Z(.2,.75,n[2]);A=F0(F0([0,-.72,-.7],[0,-.1,-1],Z(.3,.9,n[1])),[.12*c,-1,0],F),h=.052+.02*F,u=.0017,f=.17,d=.06,x=2.5}}let[w,I,E]=Er(t,e+A[1]*h*.6,o+A[2]*h*.6);if(s){let D=Z(.2,.06,e),F=Z(.055,.03,e)*Z(.0045,.001,Math.min(...[-.021,0,.021].map(S=>Math.abs(t-(r<=8?.08:.083)-S))))*Z(-.1,.5,n[2]);w=F0(w,[.98,.76,.5],.45*D),I=F0(F0(I,[.42,.3,.18],.45*D),[.05,.035,.025],F),w=F0(w,[.16,.12,.08],F),E-=.12}let v=Math.max(a,l||s?0:Z(-.4,-.9,n[1]));return{density:x,under:s?.2:.38,length:h,width:u,lift:f,hang:d,clump:y,flow:A,light:F0(w,Ye,v*.75),dark:F0(I,Tt(Ye,.5),v*.7),mean:E,deep:s?.68:.46,stray:.3}}function Cr(t,e,o,n,r,c,s,l){let a=Z(.005,-.08,o),i=Z(.035,.06,t)*Z(.035,.005,e)*Z(.035,-.01,o),h=Math.max(a*Z(.05,.085,t)*Z(.05,-.005,e),Z(-.082,-.12,e)*Z(.045,-.03,o)),u=Z(.04,.06,e)*Z(-.03,-.07,o),[f,d]=[t-.0855,e-.047],x=f*.314+d*.95,y=(f*.95-d*.314)/(.004+.026*Math.max(0,1-x/.075)),A=t>.052&&e>.03&&o<-.05?Z(-.008,.006,x)*Z(-1.25,-.95,y):0,w=[t*c,e+.035,(o-.07)*1.15],I=Math.hypot(...w)||1,E=F0(F0(w.map(g0=>g0/I),[.8*c,-.55,-.35],i),[.5*c,-.9,-.25],h),[v,D]=[t-.0387,e-.0012],[F,S]=[v*.878+D*.479,D*.878-v*.479],H=F<0?he.inner:he.outer,J=(S>0?he.upper:he.lower)*(1-Math.min(1,Math.abs(F)/H)**te),P=o>-.03&&t>.015?Math.hypot(Math.max(0,Math.abs(S)-J),Math.max(0,Math.abs(F)-H)):1;E=F0(E,S>0?[.45*c,1,-.4]:[.75*c,-.7,-.3],Z(.011,.002,P)*Z(-.017,-.006,F));let N=Math.hypot(t/.0245,(e+.0345)/.0215,(o-.114)/.021),_=r===4?e>-.085&&n[1]>-.5:n[1]<-.8&&e<-.07&&o>-.02&&t<.036||Math.abs(e+.0725)<.0045&&t>.03&&t<.0465&&o<.03&&o>-.01,Y=P<(s?.0013:.0042)||N<1||(l?n[0]*c<.35-.9*Math.max(0,-n[1])||o>.05&&n[1]>-.25:_),W=.0095+.007*a+.006*i+.028*h+.009*u,T=7e-4+2e-4*a+4e-4*h,U=.12+.03*h+.1*u,a0=15-3*a-5.5*h,Q=.3+.2*a+.12*h,l0=.7-.12*a;o>.03&&(W=.0065,T=7e-4,U=.09,a0=17,Q=.15,l0=.85),W*=.45+.55*Z(0,.014,P);let[M0,m0,E0]=Ar(t+E[0]*c*W*.6,e+E[1]*W*.6,o),W0=Z(-.12,-.15,e*Qe[0]-o*Qe[1]),A0=r===4?Z(.03,.055,o):0;M0=F0(F0(M0,Ye,W0),je,A0),m0=F0(F0(m0,Tt(Ye,.42),W0),Tt(je,.5),A0),E0+=(.62-E0)*W0-.07*Z(.03,.06,e);let D0=Z(.008,.02,e)*Z(.066,.05,e)*Z(.07,.05,t),s0=Math.exp(-(((t-.021)/.0095)**2)-((e+.028)/.016)**2)*Z(-.02,.01,o);if(M0=F0(Tt(M0,1-.3*D0),[.72,.47,.24],.5*s0),m0=F0(Tt(m0,1-.25*D0),[.3,.16,.07],.5*s0),A){let g0=Z(.3,.7,y)*Z(.052,.034,x),ct=Z(.02,.06,x),w0=Z(-.45,-.95,y)*Z(.04,.01,x),r0=F0(F0(Fr,[.17,.135,.112],ct),[.03,.02,.014],.8*w0);E=F0(E,F0([.3*c,1,-.1],[.95*c,.4,.2],g0),A),W=.0115+.0155*g0,T=8e-4+2e-4*g0,U=.12+.14*g0,a0=13,Q=.35,M0=F0(M0,F0(r0,je,g0),A),m0=F0(m0,F0(Tt(r0,.34),Tt(je,.4),g0),A),E0+=(.55+.15*g0-E0)*A}let q0=s?Math.max(Z(.0036,.002,P),.9*Z(.005,.002,P)*Z(-.009,-.013,F)):Z(.0012,4e-4,P);if(l){let g0=r===4?Z(-.083,-.092,e):0;W=.0075,T=7e-4,U=.16,a0=9,Q=.35,E=o>.055?[.35*c,-1,.1]:[.55*c,-.75,-.6],M0=F0([.075,.088,.115],[.5,.5,.5],g0),m0=F0([.02,.02,.022],[.09,.095,.11],g0),E0=.45}else if(r===4&&o>.02){let g0=Z(-.094,-.086,e)*A0;M0=F0(M0,[.26,.28,.32],.8*g0),m0=F0(m0,[.05,.055,.065],.8*g0)}return{density:Y?0:a0,under:.3,length:W,width:T,lift:U,hang:.06*h,clump:Q,flow:E,light:F0(M0,[.03,.028,.027],q0),dark:F0(m0,[.012,.012,.012],q0),mean:E0,deep:l0,stray:.12+.14*h}}function _a([t,e,o],n,r,c){if(c!==0&&c!==11&&!(c===10&&r===4))return null;let s=t<0?-1:1,l=r===3||r===4,a=l?Cr(Math.abs(t),e-ue[1],o-ue[2],n,r,s,c===11,c===10):kr(Math.abs(t),e,o,n,r,s),i=N0(t*16+3,e*16,o*10),h=(.5*N0(t*13+7,e*13,o*13)+.35*N0(t*34,e*34+5,o*34))*Z(.012,.045,a.length);a.flow=Nt(a.flow,n),a.flow=Nt(a.flow.map((x,y)=>x+h*(n[(y+1)%3]*a.flow[(y+2)%3]-n[(y+2)%3]*a.flow[(y+1)%3])),n),a.lift*=1+.4*i,a.light=a.light.map(x=>Math.max(x,.001)),a.dark=a.dark.map(x=>Math.max(x,.001));let u=(3.05/(2.8+2.05*n[1]+.55*n[1]*n[1]))**.75;a.light=Tt(a.light,1.08*u*(1+.08*i));let f=Z(.7,2.2,Math.log(a.light[1]/a.dark[1]));a.dark=Ga(Tt(a.dark,(.92-.42*f-.2*Z(.3,.9,n[1]))*u),Tt(a.light,.75),.6*Z(.03,.016,a.length)*(l?.15+.7*Z(.5,1.3,a.light[1]):.35));let d=Tt(Ga(a.dark,a.light,a.mean),.6+.35*Z(.03,.016,a.length));return a.skin=[...d,Math.log(a.light[1]/a.dark[1])],a}var Dr=`${Re}${_e}
// How far a point of the nose is from the black of a nostril: under 0 within it. The nostril is round, with a slit that
// curls out and up to the edge of the nose.
float nostril(vec3 at) {
  vec2 q = vec2(abs(at.x), at.y) - vec2(0.0112, 0.8158);
  float hole = length(q / vec2(1.12, 1.0)) - 0.0043;
  vec2 along = vec2(0.0088, 0.0030);
  float t = clamp(dot(q - vec2(0.002, -0.0012), along) / dot(along, along), 0.0, 1.0);
  float slit = length(q - vec2(0.002, -0.0012) - along * t + vec2(0.0, 0.0016 * t * (1.0 - t) * 4.0)) - mix(0.0021, 0.0004, t);

  return at.z > 0.785 ? min(hole, slit) : 1.0;
}

void dress(inout vec3 n, inout vec4 colour, inout vec4 surface, inout vec2 detailed, inout float relief, inout float ao) {
  if (vMaterial == 0 || vMaterial == 11) {
    undercoat(colour, detailed, relief);
  } else if (vMaterial == 3) {
    vec2 e = vSkin.xy;
    float r = length(e);
    vec2 ray = e / max(r, 1e-4);
    float fibres = noise3(vec3(ray * 9.0, r * 2.0)) * 0.6 + noise3(vec3(ray * 23.0, r * 5.0)) * 0.4;
    // The iris: fibres round the pupil, paler towards the middle, the dark ring of the limbus, lit from above through
    // the cornea (so brightest below the pupil, and in the shade of the lid at its top); round it the ball is dark, as
    // an animal's is.
    vec3 iris = colour.rgb * (0.62 + 0.7 * fibres) * (1.0 - 0.8 * smoothstep(0.48, 0.64, r)) * mix(1.6, 0.16, smoothstep(-0.25, 0.5, e.y));

    iris *= smoothstep(0.18, 0.235, r);
    colour.rgb = mix(iris, vec3(0.018, 0.013, 0.011), smoothstep(0.61, 0.67, r));
  } else if (vMaterial == 2) {
    // The pebbled leather of the nose.
    detailed.x = noise3(vLocal * 750.0) * (1.0 - smoothstep(0.12, 0.4, length(fwidth(vLocal)) * 750.0));
    relief = 0.0005;

    // The nostrils, black, and the groove that runs down from between them.
    float black = smoothstep(0.0011, -0.0004, nostril(vLocal));
    float groove = exp(-vLocal.x * vLocal.x * 2.2e6) * smoothstep(0.8225, 0.8165, vLocal.y) * step(0.78, vLocal.z);

    colour.rgb *= (1.0 - 0.97 * black) * (1.0 - 0.75 * groove);
    surface.z = max(surface.z, black);
    colour.a = mix(colour.a, 1.0, black);
  } else if (vMaterial >= 7) {
    // Inside the mouth it is darker the deeper it is; the tongue is in the shade of the roof of the mouth but for its
    // end, and has its groove.
    colour.rgb *= mix(0.03, 1.0, smoothstep(0.685, 0.764, vLocal.z));

    if (vMaterial == 8) {
      colour.rgb *= mix(vec3(0.1, 0.06, 0.1), vec3(1.0), smoothstep(0.004, 0.0185, (vLocal.z - 0.736) * 0.62 - (vLocal.y - 0.797) * 0.8));
      colour.rgb *= 1.0 - 0.4 * exp(-vLocal.x * vLocal.x * 3.0e5);
      detailed.x = noise3(vLocal * 1400.0) * (1.0 - smoothstep(0.15, 0.5, length(fwidth(vLocal)) * 1400.0));
      relief = 0.0002;
    }
  }
}

// What its wet eyes, nose, tongue and lips mirror.
vec3 finish(vec3 n, vec3 v, float shadow) {
  if (vMaterial != 3 && vMaterial != 2 && vMaterial != 8 && vMaterial != 10) {
    return vec3(0.0);
  }

  float eye = vMaterial == 3 ? 1.0 : 0.0;
  vec4 m = mirrors(n, v, eye);
  vec3 sky = irradiance(vec3(0.0, 1.0, 0.0)) / PI * vec3(0.75, 0.95, 1.3);
  float up = m.x;
  float sun = m.y;
  float lamp = m.z;
  float f = m.w;

  // (The upper lid keeps the sky from the top of the eye.)
  up *= 1.0 - 0.85 * eye * smoothstep(0.15, 0.45, vSkin.y);

  // (The nose is blue with it, and black in its nostrils.)
  if (vMaterial == 2) {
    return irradiance(vec3(0.0, 1.0, 0.0)) / PI * (vec3(0.012, 0.0215, 0.041) * up + vec3(0.05, 0.07, 0.1) * up * f)
      * smoothstep(-0.0002, 0.0014, nostril(vLocal)) + vec3(1.0, 0.98, 0.95) * (sun * 0.02 + lamp * 0.012);
  }

  return sky * up * mix(0.012 + 0.1 * f, 0.03 + 0.9 * f, eye) + vec3(1.0, 0.98, 0.95) * (sun * mix(0.03, 2.2, eye) + lamp * mix(0.02, 1.8, eye));
}
`,bo={skeleton:Vt,neck:2,head:3,jaw:4,tail:15,create(t,e=Ha){let o=Pe(xr(),_a),n=Ge(t,He(o,_a,e,5),Ha),r=ut(t,o,{skin:Dr,coat:!0,hair:n});return r.skeleton(Vt),r.hair=n,r},dress(t,e){let o=e?.85:1;t.hair.dim(o),t.material(0,{color:[o,o,o],roughness:1}),t.material(2,{color:[.011,.015,.021],roughness:.7,metalness:.75}),t.material(10,{color:fe("#0f0c0c"),roughness:.75,metalness:.5}),t.material(11,{color:[o,o,o],roughness:1}),t.material(3,{color:fe("#b8ac99"),roughness:.6,glow:e?.15:0}),t.material(6,{color:fe("#1c1a18"),roughness:.35}),t.material(7,{color:fe("#2a1013"),roughness:.9}),t.material(8,{color:fe("#c06a80"),roughness:.9}),t.material(9,{color:[1.6*o,1.52*o,1.36*o],roughness:.5})}};var c0=1/2.24,J0=-.1,At=1.45,rs=.42,Ir=0,Ua=.24,Yt=-5.4,ve=5.4,ot=-5.2,Ft=4.4,_0=240,dt=230,Br=1.3,Tr=3.4,kt=At+.22,co=128,io=384,Ja=256,Wa=768,zr=1/60,en=8,Jo=.3,rt=.78,tn=L0.length*c0,de=At-tn-.02,Lr=L0.floor*c0,$0={f:[2.05,.05],w:[1.86,-.42],g:[2.02,1.18],c:[2.12,.42]},Uo=At+.1,Eo={f:c0,w:c0,g:c0,c:.42/.36*c0},In={f:1.87*c0,w:.98*c0,g:.98*c0,c:.4*c0},Sr={f:"farmer",w:"wolf",g:"goat",c:"cabbage"},yt={f:.62,boat:.46,w:.62,g:.52},me={f:.56,w:.54,g:.45},qa=.65,pe=.5,Pr=.65,Hr=.5,$e=.95,Ka=.62,Gr=.48,Rr=2.8,ja=5,_r={hop:.17,row:.26},No=1.4,Nr=.5,Or=1.5,Va=.55,Ur=.92,Qa=.09,Ya=.43,$a=.4,Jr=.4,Wr=.45,Xa=.36*c0,Za=L0.floor+.315,Oo=2*Math.PI,kn=11e3,Cn=900,Dn=30,qr=.8,ts=[[-.95,-1.15,.13,.4,0],[-.62,-.92,.1,2.1,1],[-1.05,-.62,.085,4,0],[.82,-1.62,.12,1.2,0],[1.02,-1.3,.09,5.1,1],[.6,-1.95,.08,3.3,0],[-.4,-2.2,.1,.9,1],[-.85,-2.5,.08,2.6,0]];function Bn(t){let e=t;return()=>(e=e*16807%2147483647,(e-1)/2147483646)}var Tn=(t,e,o)=>{let n=Math.min(1,Math.max(0,(o-t)/(e-t)));return n*n*(3-2*n)};function Xe(t,e){let o=Math.imul(t,374761393)+Math.imul(e,668265263);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296}function Ze(t,e){let o=Math.floor(t),n=Math.floor(e),r=t-o,c=e-n,s=r*r*(3-2*r),l=c*c*(3-2*c),a=Xe(o,n),i=Xe(o+1,n),h=Xe(o,n+1),u=Xe(o+1,n+1);return a+(i-a)*s+(h-a)*l+(a-i-h+u)*s*l}var nn=t=>.09*Math.sin(.62*t-.48)+.035*Math.sin(1.7*t+1.1);function Ut(t,e){let o=Math.abs(t-nn(e)),n=Math.max(0,1-(o/At)**2),r=Tn(At,At+Ua,o),c=.026*(Ze(t*3.1,e*3.1)-.5)+.012*(Ze(t*9.3+4,e*9.3)-.5),s=.04*(Ze(t*.9+7,e*.9)-.5)+.014*(Ze(t*3.7,e*3.7+3)-.5),l=.07*Tn(At+Ua,At+2.6,o);return J0-rs*n**1.15+c*n+(Ir-J0)*r+(s+l)*r}var lo=new Float32Array((_0+1)*(dt+1));for(let t=0;t<=dt;t++)for(let e=0;e<=_0;e++)lo[t*(_0+1)+e]=Ut(Yt+(ve-Yt)*e/_0,ot+(Ft-ot)*t/dt);function Qt(t,e){let o=Math.min(_0-1e-4,Math.max(0,(t-Yt)/(ve-Yt)*_0)),n=Math.min(dt-1e-4,Math.max(0,(e-ot)/(Ft-ot)*dt)),r=Math.floor(o),c=Math.floor(n),s=o-r,l=n-c,a=c*(_0+1)+r;return(lo[a]*(1-s)+lo[a+1]*s)*(1-l)+(lo[a+_0+1]*(1-s)+lo[a+_0+2]*s)*l}function Kr(){let t=new Float32Array((_0+1)*(dt+1)*3),e=new Float32Array((_0+1)*(dt+1)*3),o=new Uint16Array(_0*dt*6),n=(ve-Yt)/_0,r=(Ft-ot)/dt,c=(l,a)=>lo[Math.min(dt,Math.max(0,a))*(_0+1)+Math.min(_0,Math.max(0,l))];for(let l=0;l<=dt;l++)for(let a=0;a<=_0;a++){let i=l*(_0+1)+a,h=-(c(a+1,l)-c(a-1,l))/(2*n),u=-(c(a,l+1)-c(a,l-1))/(2*r),f=Math.hypot(h,1,u);t[i*3]=Yt+n*a,t[i*3+1]=lo[i],t[i*3+2]=ot+r*l,e[i*3]=h/f,e[i*3+1]=1/f,e[i*3+2]=u/f}let s=0;for(let l=0;l<dt;l++)for(let a=0;a<_0;a++){let i=l*(_0+1)+a;o.set([i,i+_0+1,i+1,i+1,i+_0+1,i+_0+2],s),s+=6}return{positions:t,normals:e,indices:o,extra:null}}function os(t,e){let o=[],n=[],r=[];for(let c=0;c<=e;c++)for(let s=0;s<=t;s++)o.push(2*s/t-1,0,2*c/e-1),n.push(0,1,0);for(let c=0;c<e;c++)for(let s=0;s<t;s++){let l=c*(t+1)+s;r.push(l,l+t+1,l+1,l+1,l+t+1,l+t+2)}return{positions:new Float32Array(o),normals:new Float32Array(n),indices:o.length/3>65535?new Uint32Array(r):new Uint16Array(r),extra:null}}function es(t,e,o,n,r,c){let s=r-o,l=c-n,a=Math.max(0,Math.min(1,((t-o)*s+(e-n)*l)/(s*s+l*l)));return Math.hypot(t-o-a*s,e-n-a*l)}function on(t,e,o){let n=Math.sign(t)||1,r=n*Uo;return et.every(c=>Math.hypot(t-n*$0[c][0],e-$0[c][1])>o&&es(t,e,n*$0[c][0],$0[c][1],r,rt)>o*.8)&&es(t,e,n*$0.f[0],$0.f[1],n*$0.c[0],$0.c[1])>o*.8&&!(Math.abs(e-rt)<.6&&Math.abs(t)<Uo+.25)}var ns=(function(){let e=Bn(7),o=[],n=[],r=[],c=[],s=(a,i,h)=>nn(i)+a*(At+h);for(let a of[-1,1]){for(let i=0,h=0;i<9&&h<600;h++){let u=-2.6+e()*4.6,f=s(a,u,-.06+e()*.14);if(on(f,u,.24)){let d=.025+e()*.045;o.push([f,Qt(f,u)+d*.25,u,d*1.3,d*.8,d,e()*6.3,1]);for(let x=0;x<2;x++){let y=.012+e()*.02,A=f+a*(e()-.4)*.12,w=u+(e()-.5)*.2;o.push([A,Qt(A,w)+y*.3,w,y*1.3,y*.75,y,e()*6.3,1])}i+=1}}for(let i=0,h=0;i<6&&h<600;h++){let u=a*(At+.45+e()*1.6),f=-2.2+e()*3.9;if(on(u,f,.32)){let d=.025+e()*.03;o.push([u,Qt(u,f)-d*.25,f,d*1.3,d*.6,d,e()*6.3,0]),i+=1}}[-2.1,-1.35,-.45,1.75,2.2].forEach(i=>{for(let h=0;h<4;h++){let u=i+(e()-.5)*.22,f=s(a,u,-.02+e()*.09);n.push([f,Qt(f,u),u,.2+e()*.12,.02+e()*.035,(a<0?1:-1)*Math.PI/2+(e()-.5)*.9])}}),r.push([a*2.85,Qt(a*2.85,-1.05),-1.05,.2],[a*1.9,Qt(a*1.9,-1.55),-1.55,.15],[a*3.1,Qt(a*3.1,1.4),1.4,.18]);for(let i=0,h=0;i<26&&h<900;h++){let u=a*(At+.35+e()*1.9),f=-2.2+e()*4.1,d=r.some(([x,,y,A])=>Math.hypot(u-x,f-y)<A*1.7);on(u,f,.2)&&!d&&(c.push([u,Qt(u,f),f,.05+e()*.03,e()<.4?1:0]),i+=1)}}let l=[[-2.95,-1.75,2.1,.08,.5],[-1.85,-2.55,1.75,.06,2.1],[-3.75,-.35,1.95,.1,4.4],[2.8,-1.95,2.3,.07,3.2],[3.55,-.55,1.85,.09,1.3],[1.95,-2.85,1.6,.05,5.2]].map(([a,i,h,u,f])=>[a,Qt(a,i),i,h,u,f]);return{stones:o,cattails:n,bushes:r,flowers:c,grove:l}})();function uc(t){let e=t<520;return{target:[0,.08,.3],points:[[-2.24,J0,-.7],[2.24,J0,-.7],[-2.24,J0,1.42],[2.24,J0,1.42],[-$0.f[0],In.f+.3,$0.f[1]],[$0.f[0],In.f+.3,$0.f[1]]],margin:e?.86:.95,azimuth:0,elevation:e?.72:.56,minElevation:.2,sway:e?.05:.1,period:34}}var p0=t=>t.toFixed(5),Ln=`vec2(${p0(2*kt/co)}, ${p0((Ft-ot)/io)})`,zn=8,cs=`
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
`,is=`
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);

  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
`,Fo=`
uniform sampler2D uGround;

float ground(vec2 p) {
  vec2 uv = (p - vec2(${p0(Yt)}, ${p0(ot)})) / vec2(${p0(ve-Yt)}, ${p0(Ft-ot)});

  uv = (uv * vec2(${_0}.0, ${dt}.0) + 0.5) / vec2(${_0+1}.0, ${dt+1}.0);

  return texture(uGround, uv).r;
}

vec2 waterUv(vec2 p) {
  return vec2((p.x + ${p0(kt)}) / ${p0(2*kt)}, (p.y - ${p0(ot)}) / ${p0(Ft-ot)});
}

float edgeFade(vec2 p) {
  float d = min(min(p.x - ${p0(Yt)}, ${p0(ve)} - p.x), ${p0(Ft)} - p.y);

  return smoothstep(0.0, ${p0(Br)}, d) * smoothstep(0.0, ${p0(Tr)}, p.y - ${p0(ot)});
}
`,jr=`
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
`,Vr=`
in vec3 vWorld;
in vec3 vNormal;
uniform vec3 uGrass;
uniform vec3 uSoil;
uniform vec3 uMud;
uniform vec3 uSand;
uniform vec3 uStone;
uniform vec4 uWorn[12];
${is}
${Fo}
void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);
  vec2 p = vWorld.xz;
  float above = vWorld.y - ${p0(J0)};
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
`,Qr=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aBlade;
layout(location = 4) in vec4 aVary;
uniform float uTime;
uniform float uWind;
uniform float uLean;
${Fo}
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
`,Yr=`
in vec3 vWorld;
in vec3 vNormal;
in float vHeight;
flat in float vShade;
uniform vec3 uBase;
uniform vec3 uTip;
uniform vec3 uDry;
${Fo}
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
`,$r=`${Kt}
uniform sampler2D uState;
uniform vec2 uTexel;
uniform float uFlow;
uniform vec4 uSource[${en}];
${Fo}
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

  for (int i = 0; i < ${en}; i++) {
    vec4 s = uSource[i];

    if (s.w != 0.0) {
      vec2 delta = (vUv - s.xy) / uTexel;
      float spot = exp(-dot(delta, delta) / (s.z * s.z));

      next += s.w * spot;
      foam += abs(s.w) * 55.0 * spot;
    }
  }

  vec2 world = vec2(mix(${p0(-kt)}, ${p0(kt)}, vUv.x), mix(${p0(ot)}, ${p0(Ft)}, vUv.y));
  float wet = 1.0 - step(${p0(J0-.003)}, ground(world));

  outColor = vec4(next * wet, now.r * wet, min(foam, 1.0) * wet, 1.0);
}
`,Xr=`
layout(location = 0) in vec3 aPosition;
uniform sampler2D uWaves;
uniform vec2 uTexel;
uniform float uTime;
${Fo}
${cs}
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
  vec3 p = vec3(mix(${p0(-kt)}, ${p0(kt)}, uv.x), ${p0(J0)}, mix(${p0(ot)}, ${p0(Ft)}, uv.y));
  float h = texture(uWaves, uv).r * ${p0(Jo)};
  vec2 slope = vec2(texture(uWaves, uv + vec2(uTexel.x, 0.0)).r - texture(uWaves, uv - vec2(uTexel.x, 0.0)).r,
    texture(uWaves, uv + vec2(0.0, uTexel.y)).r - texture(uWaves, uv - vec2(0.0, uTexel.y)).r) * ${p0(Jo)} / (2.0 * ${Ln});

  slope += fineWaves(p.xz, uTime, 1.0);

  vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y));
  vec3 light = -uLightDir.xyz;

  vBefore = bed(p, refract(light, vec3(0.0, 1.0, 0.0), 0.75));
  vAfter = bed(p + vec3(0.0, h, 0.0), refract(light, n, 0.75));
  gl_Position = vec4(waterUv(vAfter.xz) * 2.0 - 1.0, 0.0, 1.0);
}
`,Zr=`
in vec3 vBefore;
in vec3 vAfter;
out vec4 outColor;

void main() {
  float before = length(dFdx(vBefore)) * length(dFdy(vBefore));
  float after = length(dFdx(vAfter)) * length(dFdy(vAfter));

  outColor = vec4(clamp(before / max(after, 1e-12), 0.0, ${zn.toFixed(1)}) / ${zn.toFixed(1)}, 0.0, 0.0, 1.0);
}
`,t1=`
layout(location = 0) in vec3 aPosition;
uniform sampler2D uWaves;
uniform float uHasWaves;
out vec3 vWorld;
out vec2 vUv;

void main() {
  vec2 uv = aPosition.xz * 0.5 + 0.5;
  vec3 world = vec3(mix(${p0(-kt)}, ${p0(kt)}, uv.x), ${p0(J0)}, mix(${p0(ot)}, ${p0(Ft)}, uv.y));

  world.y += texture(uWaves, uv).r * ${p0(Jo)} * uHasWaves;
  vWorld = world;
  vUv = uv;
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,o1=`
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
${is}
${Fo}
${cs}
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
    vec2 slope = vec2(r - l, u - d) * ${p0(Jo)} / (2.0 * ${Ln});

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
  float depth = max(${p0(J0)} - bedPoint.y, 0.0);
  float caustic = uWater.z > 0.5 ? texture(uCaustics, waterUv(bedPoint.xz)).r * ${zn.toFixed(1)} : 1.0;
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
`,e1=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aTag;
layout(location = 3) in vec4 aPad;
layout(location = 4) in float aFlower;
uniform sampler2D uWaves;
uniform float uHasWaves;
uniform vec2 uTexel;
uniform float uTime;
${Fo}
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
    * ${p0(Jo)} / (2.0 * ${Ln}) * uHasWaves;
  vec3 n = vec3(c * aNormal.x + s * aNormal.z, aNormal.y, -s * aNormal.x + c * aNormal.z);

  p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  p.y += dot(slope, p.xz);
  n = normalize(n - vec3(slope.x, 0.0, slope.y) * n.y);

  vec3 world = vec3(aPad.x, ${p0(J0)} + h * ${p0(Jo)} + 0.006, aPad.y) + p;

  vWorld = world;
  vNormal = n;
  vLocal = aPosition.xz;
  vPart = int(aTag.x + 0.5);
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,n1=`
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
`,a1=`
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
`,s1=`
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
`,as={prowl:0,lunge:0,jaws:0,shake:0,sniff:0,notice:0,graze:0,low:0,gape:0,tug:0,chew:0,startle:0,away:1,buckle:0,fall:0,slump:0,aside:0,sunk:0,grief:0,aim:0,reach:0,height:0};function ss(){let t=[-1,0,0,1,0,0,-.8,.34,0,.8,.34,0,-.52,.68,0,.52,.68,0,0,1,0],e=t.map((n,r)=>r%3===2?1:0),o=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6];return{positions:new Float32Array(t),normals:new Float32Array(e),indices:new Uint16Array(o),extra:null}}var Ao=t=>t*t*(3-2*t),ro=t=>Math.min(1,Math.max(0,t));function r1(t,e){let{gl:o}=t,n={w:bo.create(t,36e3),g:bt.create(t,36e3),c:ke.create(t)},r=ut(t,jt.mesh()),c=ut(t,wn.mesh()),s=ut(t,wn.lid(),{mask:!0}),l=ga.mesh(),a=[ut(t,l),ut(t,l)],i=ut(t,Mn.mesh()),h=ut(t,wa(ns),{twoSided:!0}),u=ut(t,Ma(ns.grove),{shells:5}),f=[...Object.values(n),r,c,s,...a,i,h,u],d=t.text.batch(56),x={world:!1,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:.2},y=Object.fromEntries([...et,"ink"].map(p=>[p,new Float32Array(3)])),A=new Float32Array(4),w=new Float32Array(en*4),I=new Float32Array(48),E=new Float32Array(kn*8),v=new Float32Array(Cn*8),D=new Float32Array(ts.flat()),F=new Float32Array(Dn*4),S=Bn(23),H=Object.fromEntries(et.map(p=>[p,{x:0,y:0,z:0,yaw:0,phase:0,walk:0,sit:0,bend:0,high:0,jump:-1,holding:!1,carried:!1,stoop:null,lift:0,...as}])),J={f:!1,w:!1,g:!1,c:!1,boat:!1},P={start:-10,x:0,z:0,heading:0,splashed:!0},N={x:1e9,z:1e9},_={},Y=e&&e.palette||{},W=e&&e.state||0,T=null,U=null,a0=!1,Q=null,l0=null,M0=Z0(W,"f")?de:-de,m0=J0,E0=0,W0=0,A0=0,D0=-10,s0=0,q0=0,g0=3,ct=0,w0=null,r0=null,v0=null,C=!0;t.floor.height=J0-rs-.6,t.floor.footprint=[0,0,.01,.01],t.floor.contact=0,t.floor.reach=.01,t.floor.pool=.01,t.floor.shadowReach=.01,t.bounds.center=[0,.2,-.3],t.bounds.radius=3.7,t.reflection={height:J0},(function(){let g=Bn(11),m=(M,G,z,O)=>Math.hypot(Math.abs(M)-$0[z][0],G-$0[z][1])<O,b=0;for(;b<kn;){let M=(g()-.5)*7.4,G=-2.9+g()*5.2,z=Ut(M,G);if(z<J0+.012||et.some(t0=>m(M,G,t0,.13))||Math.hypot(Math.abs(M)-Uo,G-rt)<.16)continue;let O=z<J0+.07;if(O&&g()<.6||!on(M,G,.12)&&g()<.55)continue;let V=b*8;E[V]=M,E[V+1]=G,E[V+2]=(O?.025:.034)+g()*.045,E[V+3]=g()*Math.PI,E[V+4]=g(),E[V+5]=g(),E[V+6]=g()*2*Math.PI,E[V+7]=.0035+g()*.0035,b+=1}for(b=0;b<Cn;){let M=g()<.5?-1:1,G=-2.8+g()*5.4,z=nn(G)+M*(At-.05+g()**1.5*.17);if(Math.abs(G-rt)<.62)continue;let O=b*8;v[O]=z,v[O+1]=G,v[O+2]=.1+g()*.15,v[O+3]=g()*Math.PI,v[O+4]=g(),v[O+5]=g(),v[O+6]=(M<0?1:-1)*Math.PI/2+(g()-.5)*1.3,v[O+7]=.0028+g()*.0025,b+=1}for(let M=0;M<Dn;M++)F[M*4]=(g()-.5)*5.6,F[M*4+1]=-2+g()*3.6,F[M*4+2]=.12+g()*.45,F[M*4+3]=g()})(),[...et.flatMap(p=>[-1,1].map(g=>[g*$0[p][0],$0[p][1],.17,.25])),[-Uo-.05,rt,.26,.6],[Uo+.05,rt,.26,.6]].forEach((p,g)=>I.set(p,g*4));let L=(p,g)=>Y[p]||g,k=p=>xe(p,[]),q=(p,g,m)=>p.map((b,M)=>b+(g[M]-b)*m);function y0(){let{colors:p,dark:g}=t,m=k(L("c",g?"#4ade80":"#15803d")),b=g?[.03,.07,.035]:k("#5f9f3c");_.grass=q(b,m,.15),_.soil=k(g?"#3a2b20":"#7a5c3e"),_.mud=k(g?"#251c15":"#4d3b2b"),_.sand=k(g?"#5f513d":"#c2a87c"),_.stone=k(g?"#55524e":"#8e8a84"),_.weed=k(g?"#16261a":"#3e5a2e"),_.base=_.grass.map(z=>z*(g?.5:.42)),_.tip=_.grass.map((z,O)=>z*1.15+(g?.01:.05)*(O===2?0:1)),_.dry=k(g?"#5c5a2c":"#c9b46a"),_.reedBase=q(_.grass,k("#557a2a"),.5).map(z=>z*.5),_.reedTip=q(_.grass,k("#c9b46a"),g?.2:.35),_.scatter=k(g?"#0d2b2c":"#2f6058"),_.absorb=[1.55,.62,.72],_.foam=g?[.5,.56,.62]:[.95,.97,1],_.pad=q(_.grass,k("#3f7f2f"),.4).map(z=>z*.85),_.petal=k(g?"#f1dbe6":"#fff0f5").map(z=>z*(g?.8:1)),_.heart=k("#f3c63c"),_.red=k(p.red),_.warm=k(p.yellow),_.ink=k(g?p.text:p.ink),_.item=Object.fromEntries(et.map(z=>[z,k(L(z,"#888888"))])),bo.dress(n.w,g),bt.dress(n.g,g,a0),ke.dress(n.c,g),r.material(0,{color:k(g?"#c99272":"#d9a07d"),roughness:.5,sheen:.12,detail:[9,60,3e-4,0]}),r.material(1,{color:_.item.f,roughness:.8,sheen:.25,detail:[3,16,5e-4,.6]}),r.material(2,{color:k(g?"#3c5482":"#34507e"),roughness:.85,sheen:.2,detail:[4,110,4e-4,0]}),r.material(3,{color:k("#5a3d27"),roughness:.45,detail:[6,30,.001,0]}),r.material(4,{color:k("#dcbc72"),roughness:.8,sheen:.25,detail:[5,70,8e-4,0]}),r.material(5,{color:k("#7e2a1c"),roughness:.6}),r.material(6,{color:k("#1e1814"),roughness:.5}),r.material(7,{color:k("#5a3e2a"),roughness:.85,sheen:.3,detail:[10,150,9e-4,0]}),r.material(8,{color:k("#ebe6dc"),roughness:.12}),r.material(9,{color:k("#4e6b7b"),roughness:.1}),r.material(10,{color:k("#b9b1a3"),roughness:.3,metalness:1}),r.material(11,{color:k(g?"#a86452":"#b56f5e"),roughness:.45,sheen:.1}),c.material(0,{color:k(L("boat",g?"#d98a12":"#9a4a12")),roughness:.42,detail:[2,14,5e-4,0]}),c.material(1,{color:k(g?"#8a613d":"#b58552"),roughness:.75,detail:[2,14,5e-4,0]}),c.material(2,{color:k(g?"#7a5636":"#a87a4b"),roughness:.8,detail:[2,9,6e-4,1]}),c.material(3,{color:k("#4a3222"),roughness:.55,detail:[2,30,4e-4,2]}),c.material(4,{color:k("#3a3a3c"),roughness:.35,metalness:1}),a.forEach(z=>{z.material(0,{color:k(g?"#a98458":"#cfa877"),roughness:.6,detail:[2,10,4e-4,2]}),z.material(1,{color:k("#3b2a1d"),roughness:.5,detail:[6,40,8e-4,0]})}),i.material(0,{color:k("#4b6a5c"),roughness:.3,metalness:.3}),i.material(1,{color:k("#e3e8e6"),roughness:.22,metalness:.6}),i.material(2,{color:k("#d27a40"),roughness:.5,translucency:.5}),i.material(3,{color:k("#101012"),roughness:.1});let M=q(_.grass,k("#557a2a"),.5);h.material(0,{color:k(g?"#77777a":"#a4a29d"),roughness:.85,detail:[8,30,.002,0]}),h.material(1,{color:k(g?"#565b62":"#7c7f84"),roughness:.3,detail:[8,30,.0015,0]}),h.material(2,{color:M,roughness:.6,translucency:.4}),h.material(3,{color:k(g?"#5b3a22":"#6e4426"),roughness:.9,sheen:.4}),h.material(4,{color:q(_.grass,k("#2f5a24"),.55).map(z=>z*.8),roughness:.75,sheen:.35,translucency:.5}),h.material(5,{color:q(_.grass,k("#6f9a35"),.5),roughness:.75,sheen:.35,translucency:.5}),h.material(6,{color:k(g?"#d9d6e6":"#ffffff"),roughness:.5,translucency:.5}),h.material(7,{color:k("#f2c230"),roughness:.45,glow:g?.08:0}),u.material(0,{color:k(g?"#3a3029":"#5b4a3c"),roughness:.9,detail:[6,14,.002,0]}),u.material(1,{color:q(_.grass,k("#2c5222"),.6).map(z=>z*.85),roughness:.8,sheen:.3,translucency:.6,detail:[1,9,.0015,0],fur:[.07,10,.1]}),u.material(2,{color:q(_.grass,k("#5d8a30"),.5),roughness:.8,sheen:.3,translucency:.6,detail:[1,9,.0015,0],fur:[.07,10,.1]});let G=g?[.05,.08,.16]:[0,0,0];f.forEach(z=>z.rim.set(G)),n.c.rim.fill(0),ge(g?p.surface:p.surface2,x.halo),x.halo[3]=.92,et.forEach(z=>ge(L(z,"#888888"),y[z])),ge(g?p.text:p.ink,y.ink),t.fog=g?.02:0,C=!0}function H0(){let p=(g,m,b)=>b.forEach((M,G)=>{let[z,O,V,t0,I0,f0]=m[M];g.joint(G+1,z,O,V,t0,I0,f0,0)});r.skeleton(jt.skeleton),p(i,Mn.joints,["tail"])}let b0=(p,g)=>[g*$0[p][0],$0[p][1]],i0=p=>p<0?1.2:-1.2,u0=()=>m0+Lr,o0=p=>p*Math.PI/2,B0=p=>p-Oo*Math.round(p/Oo);function it(p){if(!T)return(Z0(W,"f")?1:-1)*de;let g=ro((p-T.rowStart)/(T.rowEnd-T.rowStart)),m=.016*Math.sin(Math.PI*g)*Math.sin(ja*(p-T.rowStart));return T.from*de+(T.to-T.from)*de*ro(Ao(g)+m)}function K0(p,g,m){let b=p,M=-p,G=g.find(j=>j!=="f")||null,z=G&&G!=="c"?G:null,O=G==="c",V={},t0={},I0={},f0=[],X=j=>({ground:j}),K=j=>({boat:j}),G0=j=>X([j*Uo,rt]),h0=(j,x0,U0,uo={})=>{let mo=t0[j]||0,po={t0:mo,t1:mo+U0,kind:x0,phase:I0[j]||0,...uo};return(V[j]=V[j]||[]).push(po),t0[j]=po.t1,po},X0=(j,x0)=>j.ground?Math.hypot(x0.ground[0]-j.ground[0],x0.ground[1]-j.ground[1]):Math.abs(x0.boat-j.boat)*c0,S0=(j,x0,U0,uo,mo)=>{let po=X0(x0,U0),bs=h0(j,"walk",Math.max(.3,po/uo),{from:x0,to:U0,distance:po,...mo});return I0[j]=(I0[j]||0)+po,bs},Q0=(j,x0)=>Math.atan2(x0[0]-j[0],x0[1]-j[1]),pt=(j,x0)=>{let U0=Math.hypot(x0[0]-j[0],x0[1]-j[1])||1;return[j[0]+(x0[0]-j[0])/U0*Xa,j[1]+(x0[1]-j[1])/U0*Xa]},Mt=b*R0.seat,ht=b*(R0.seat+.12),lt=b*.12;if(m){let{hop:j,row:x0}=_r;return g.forEach(U0=>{let uo=U0==="f"?Mt:U0==="c"?-b*R0.cabbage:-b*R0.cargo,mo=o0(U0==="f"?b:-b);h0(U0,"hop",j,{from:X(b0(U0,b)),to:K(uo),yaw:mo}),h0(U0,"ride",x0,{at:K(uo),yaw:mo,seated:U0==="f"}),h0(U0,"hop",j,{from:K(uo),to:X(b0(U0,M)),yaw:i0(M)})}),{plan:V,rowStart:j,rowEnd:j+x0,arrives:2*j+x0,end:2*j+x0,landings:[j,j+x0],from:p}}let vt=b0("f",b);if(z){S0(z,X(b0(z,b)),G0(b),yt[z]);let j=h0(z,"jump",Ka,{from:G0(b),to:K(b*.22)});h0(z,"jump",Gr,{from:K(b*.22),to:K(-b*R0.cargo)}),f0.push(j.t1,t0[z]);let x0=j.t1-X0(X(vt),G0(b))/yt.f;x0>0&&h0("f","wait",x0,{at:X(vt),yaw:i0(b)})}else if(O){let j=b0("c",b),x0=pt(j,vt);S0("f",X(vt),X(x0),yt.f),h0("f","bend",$e,{at:X(x0),yaw:Q0(x0,j),act:"lift",spot:X(j)}),vt=x0}S0("f",X(vt),G0(b),yt.f,{holding:O});let Io=h0("f","step",qa,{from:G0(b),to:K(b*R0.near),holding:O,distance:me.f/2});I0.f+=me.f/2,f0.push(Io.t1),O?(S0("f",K(b*R0.near),K(lt),yt.boat,{holding:O}),h0("f","bend",$e,{at:K(lt),yaw:o0(-b),act:"set",spot:K(-b*R0.cabbage)}),h0("f","turn",pe,{at:K(lt),from:o0(-b),to:o0(b)}),S0("f",K(lt),K(ht),yt.boat)):(S0("f",K(b*R0.near),K(ht),yt.boat),h0("f","turn",pe,{at:K(ht),from:o0(-b),to:o0(b)})),h0("f","sit",Pr,{from:K(ht),to:K(Mt),yaw:o0(b)});let qo=t0.f+.45,On=qo+Rr,an=On+.05;if(h0("f","ride",an-t0.f,{at:K(Mt),yaw:o0(b),seated:!0}),z){h0(z,"ride",an-t0[z],{at:K(-b*R0.cargo),yaw:o0(-b)});let j=h0(z,"jump",Ka,{from:K(-b*R0.cargo),to:G0(M)});f0.push(j.t0),S0(z,G0(M),X(b0(z,M)),yt[z]),h0(z,"turn",pe*.6,{at:X(b0(z,M)),from:Q0(G0(M).ground,b0(z,M)),to:i0(M)})}h0("f","stand",Hr,{from:K(Mt),to:K(ht),yaw:o0(b)}),h0("f","turn",pe,{at:K(ht),from:o0(b),to:o0(-b)}),O?(S0("f",K(ht),K(lt),yt.boat),h0("f","bend",$e,{at:K(lt),yaw:o0(-b),act:"lift",spot:K(-b*R0.cabbage)}),S0("f",K(lt),K(-b*R0.near),yt.boat,{holding:O})):S0("f",K(ht),K(-b*R0.near),yt.boat);let ys=h0("f","step",qa,{from:K(-b*R0.near),to:G0(M),holding:O,distance:me.f/2}),Ko=G0(M).ground;if(I0.f+=me.f/2,f0.push(ys.t0),O){let j=b0("c",M),x0=pt(j,Ko);S0("f",X(Ko),X(x0),yt.f,{holding:O}),h0("f","bend",$e,{at:X(x0),yaw:Q0(x0,j),act:"set",spot:X(j)}),Ko=x0}if(S0("f",X(Ko),X(b0("f",M)),yt.f),h0("f","turn",pe*.6,{at:X(b0("f",M)),from:Q0(Ko,b0("f",M)),to:i0(M)}),O){let j=V.f.filter(U0=>U0.kind==="bend").map(U0=>(U0.t0+U0.t1)/2),x0=[X(b0("c",b)),K(-b*R0.cabbage),X(b0("c",M))];V.c=[{t0:0,t1:j[0],kind:"rest",at:x0[0]},{t0:j[0],t1:j[1],kind:"carried"},{t0:j[1],t1:j[2],kind:"rest",at:x0[1]},{t0:j[2],t1:j[3],kind:"carried"},{t0:j[3],t1:j[3]+.01,kind:"rest",at:x0[2]}]}return{plan:V,rowStart:qo,rowEnd:On,arrives:t0.f,end:Math.max(...Object.values(t0),an+1),landings:f0,from:p}}let d0=new Float32Array(3),k0=new Float32Array(3);function mt(p,g,m){return p.ground?(m[0]=p.ground[0],m[2]=p.ground[1],m[1]=Ut(m[0],m[2])):(m[0]=it(g)+p.boat*c0,m[1]=u0(),m[2]=rt),m}let Jt=p=>Math.max(0,1-Math.min(Math.abs(p-R0.seat),Math.abs(p+R0.seat))/.3);function zt(p,g){let m=H[p],b=T.plan[p],M=b[b.length-1];for(let O=0;O<b.length;O++)if(g<b[O].t1){M=b[O];break}let G=ro((g-M.t0)/Math.max(1e-6,M.t1-M.t0)),z=(O,V)=>(M.phase+O)/me[p]*Oo+(V||0);if(gt(m),g>=M.t1&&M===b[b.length-1]&&M.kind!=="ride"){let[O,V]=b0(p,T.to);m.x=O,m.z=V,m.y=Ut(O,V),m.yaw=p==="c"?m.yaw:i0(T.to);return}switch(M.kind){case"wait":case"rest":case"ride":case"turn":case"bend":{mt(M.at,g,d0),m.x=d0[0],m.y=d0[1],m.z=d0[2],M.kind==="turn"?(m.yaw=M.from+B0(M.to-M.from)*Ao(G),m.walk=.35*Math.sin(Math.PI*G),m.phase=z(0,Math.PI*G)):M.yaw!==void 0&&(m.yaw=M.yaw),M.kind==="ride"&&(m.sit=M.seated?1:0),M.kind==="bend"&&(m.bend=Math.sin(Math.PI*G),m.stoop=M,m.holding=M.act==="lift"?G>=.5:G<.5);break}case"walk":case"step":{mt(M.from,g,d0),mt(M.to,g,k0),m.x=d0[0]+(k0[0]-d0[0])*G,m.z=d0[2]+(k0[2]-d0[2])*G,m.y=M.kind==="step"?d0[1]+(k0[1]-d0[1])*Tn(.25,.85,G):M.from.ground?Ut(m.x,m.z):u0(),m.yaw=Math.atan2(k0[0]-d0[0],k0[2]-d0[2]),m.walk=M.kind==="step"?1:Math.min(1,(g-M.t0)/.25,(M.t1-g)/.25,1),m.phase=z(M.distance*G),m.holding=!!M.holding,M.from.boat!==void 0&&M.to.boat!==void 0&&(m.high=Jt(M.from.boat+(M.to.boat-M.from.boat)*G));break}case"jump":case"hop":{mt(M.from,g,d0),mt(M.to,g,k0);let O=Ke(G),V=Math.hypot(k0[0]-d0[0],k0[2]-d0[2]),t0=M.kind==="hop"?Ao(G):O.flight;m.x=d0[0]+(k0[0]-d0[0])*t0,m.z=d0[2]+(k0[2]-d0[2])*t0,m.y=d0[1]+(k0[1]-d0[1])*t0+(.06+.12*V)*(M.kind==="hop"?Math.sin(Math.PI*G):O.height),m.yaw=V>.01&&M.kind==="jump"?Math.atan2(k0[0]-d0[0],k0[2]-d0[2]):M.yaw??m.yaw,m.jump=M.kind==="jump"?G:-1,p==="f"&&(m.sit=M.to.boat!==void 0?G:1-G);break}default:m.carried=!0}}function gt(p){p.walk=0,p.sit=0,p.bend=0,p.high=0,p.jump=-1,p.holding=!1,p.carried=!1,p.stoop=null,Object.assign(p,as)}function wt(p,g,m,b){for(let M=0;M<en;M++)if(w[M*4+3]===0){w[M*4]=(p+kt)/(2*kt),w[M*4+1]=(g-ot)/(Ft-ot),w[M*4+2]=m,w[M*4+3]=b,ct=1;return}}function ko(){let p=t.still,g=T?T.u:0;m0=J0+(p?0:.004*Math.sin(s0*1.7)+.002*Math.sin(s0*3.1+1)),M0=it(g),E0=T&&g>T.rowStart&&g<T.rowEnd?1:0,W0=T?Ao(ro(Math.min((g-T.rowStart+.45)/.45,(T.rowEnd+.4-g)/.4))):0,A0=T?ja*Math.max(0,Math.min(g,T.rowEnd)-T.rowStart)+Math.PI/2:Math.PI/2;for(let m=0;m<et.length;m++){let b=et[m],M=H[b];if(T&&T.plan[b])zt(b,g);else{let G=Z0(W,b)?1:-1,[z,O]=b0(b,G);gt(M),M.x=z,M.z=O,M.y=Ut(z,O),M.yaw=i0(G)}if(U&&U.there.includes(b)&&(U.plan.pose(b,Math.max(0,U.u),M),M.x+=M.aside*Math.cos(M.yaw)*c0,M.z-=M.aside*Math.sin(M.yaw)*c0,M.y=Ut(M.x,M.z)),Q&&b!=="c"){let G=ro(((s0-Q.start)/No-m*.1)/.5);G>0&&G<1&&(M.y+=(b==="f"?.05:.1)*Ke(G).height,M.jump=G)}}if(T&&!p)for(let m=0;m<T.landings.length;m++)g>=T.landings[m]&&!T.splashed[m]&&(T.splashed[m]=!0,D0=s0,wt(M0,rt,3.4,-.012));U&&(U.eaten=U.plan.eaten(U.u),!U.seen&&!p&&(!T||T.u>=T.arrives)&&(U.seen=U.u),H.f.grief=T&&T.u<T.arrives?0:Ao(ro((U.u-Math.max(U.plan.told,U.seen))/.6))),T&&(T.rate>0?g>=T.end:g<=0)&&(T=null,W===rn&&!p&&(Q={start:s0})),z0(),hs(),ds()}let $t=new Float32Array(6),fo=new Float32Array(3);function Co(p,g,m,b,M=0){let G=H.f,z=Math.cos(G.yaw),O=Math.sin(G.yaw);return b[M]=G.x+(z*p+O*m)*c0,b[M+1]=G.y+G.lift+g*c0,b[M+2]=G.z+(-O*p+z*m)*c0,b}function j0(p,g,m){let b=H.f,M=Math.cos(b.yaw),G=Math.sin(b.yaw),z=(p-b.x)/c0,O=(m-b.z)/c0;return[M*z-G*O,(g-b.y-b.lift)/c0,G*z+M*O]}function z0(){let p=t.still?0:s0,g=Q?Math.min(1,(s0-Q.start)/.3)*(1-Math.max(0,(s0-Q.start-No+.4)/.4)):0;ls(),["w","g"].forEach(m=>Xt(m,p)),Ct(p,g),Wo(),fs(p),et.forEach(m=>{(m==="f"?r:n[m]).glow(l0===m?t.dark?.2:.08:0)})}let V0=(p,g)=>Math.max(-1.2,Math.min(1.2,B0(Math.atan2(g.x-p.x,g.z-p.z)-p.yaw)));function Xt(p,g){let m=H[p],b=n[p],M=m.walk,G=m.phase/Oo,z=m.jump>=0?Ke(m.jump):null,O=p==="w",V=(z?z.crouch:0)+.45*m.prowl+.35*m.lunge+.8*m.buckle,t0=m.slump,I0=1-t0,f0=X0=>-m.away*t0*(X0===m.away?.3:.1);[[0,9,10,13,1],[.5,11,12,14,-1]].forEach(([X0,S0,Q0,pt,Mt])=>{let[ht,lt]=Fn(G+X0),vt=-.3*ht*M-.35*V+.34*m.lunge,Io=.5*lt*M+.6*V-.12*m.lunge,qo=-.8*lt*M-.6*V;z&&(vt+=.6*z.push-.4*z.tuck*(1-z.push),Io+=-.35*z.push+.45*z.tuck,qo+=.45*z.push-.55*z.tuck),b.pose(S0,vt*I0+(Mt>0?.05:.2)*t0,0,f0(Mt)),b.pose(Q0,Io*I0+.12*t0,0,0),b.pose(pt,qo*I0-.1*t0,0,0)}),[[.25,5,6,1],[.75,7,8,-1]].forEach(([X0,S0,Q0,pt])=>{let[Mt,ht]=Fn(G+X0),lt=-.32*Mt*M-.15*V+(pt>0?-.35:.34)*m.lunge-.22*m.graze*m.low,vt=.95*ht*M+.5*V+(pt>0?.2:0)*m.lunge+.34*m.graze*m.low;z&&(lt+=-.55*z.tuck*(1-z.land)-.35*z.land,vt+=1.5*z.tuck*(1-z.land)),b.pose(S0,lt*I0+(pt>0?-.12:-.3)*t0,0,f0(pt)),b.pose(Q0,vt*I0+(pt>0?.3:.12)*t0,0,0)});let X=(z?-.28*z.push+.22*z.land:0)+.06*m.lunge+.12*m.graze*m.low,K=-.09*V*I0-.006*M*Math.abs(Math.cos(2*Oo*G))-.03*m.graze*m.low;b.pose(1,X,0,m.fall),m.lift=(K+m.sunk)*c0,b.place(m.x,m.y+m.lift,m.z,m.yaw),b.scale(Eo[p],Eo[p],Eo[p]);let G0=.05*M*Math.sin(2*Oo*G)*(1-.6*m.prowl),h0=(1-M)*(1-m.lunge)*(1-m.notice)*(1-m.prowl)*(z?0:1);if(O){let X0=(.3*Math.sin(g*.31)+.85*-Math.sign(Math.sin(m.yaw))*Ao(ro(2.2*Math.sin(g*.19+.9)-.9)))*h0*(1-m.sniff),S0=V0(m,H.g)*Math.max(m.notice,.8*m.prowl*(1-m.lunge)),Q0=(.24+.05*Math.sin(g*9)*(1-.6*M))*(1-.85*Math.max(m.prowl,m.notice))*(1-.6*m.sniff);b.pose(bo.neck,.05*Math.sin(g*.7)*h0+.34*m.prowl+.12*m.lunge+.85*m.sniff+G0-(z?.2*z.push:0),.4*X0+.45*S0+.16*m.shake*Math.sin(m.phase+(U?U.u:0)*30),.1*m.shake*Math.sin((U?U.u:0)*30)),b.pose(bo.head,.16-.26*m.prowl-.1*m.lunge+.2*m.sniff+.02*Math.sin(g*.9),.6*X0+.5*S0,.04*Math.sin(g*.43)*h0),b.pose(bo.jaw,Math.max(.02,Q0+m.jaws),0,0),b.pose(bo.tail,.12+.15*M+.1*m.prowl+(z?.5*z.push:0),Math.sin(g*(Q?15:3))*(Q?.5:.16)*(1-.5*M)*(1-m.prowl),0)}else{let X0=Math.max(m.chew,(1-M)*(1-m.graze)*(1-m.startle)*I0),S0=.36*Math.sin(g*.23+1)*h0*(1-m.graze)+.42*m.startle*V0(m,H.w),Q0=Math.max(0,Math.sin(g*.83+2))**6*Math.sin(g*24),pt=.05*Math.sin(g*.5)*h0+G0-(z?.25*z.push:0)-.22*m.startle+.3*m.buckle,Mt=.03*Math.sin(g*.37+2)*h0+.12*m.startle;if(m.graze>0){let ht=m.height/c0-K-Va,lt=m.reach/c0,[vt,Io]=za(ht*Math.cos(X)+lt*Math.sin(X)+Va-bt.root[0],lt*Math.cos(X)-ht*Math.sin(X)-bt.root[1],bt.poll,bt.mouth);pt+=(vt-.06*m.tug-pt)*m.graze,Mt+=(Io-.12*m.tug-Mt)*m.graze}b.pose(bt.neck,pt*I0+.1*t0,(.45*S0+.4*m.aim*m.graze)*I0-m.away*.22*t0,0),b.pose(bt.head,Mt*I0+.12*t0,(.55*S0+.6*m.aim*m.graze+.1*m.tug*Math.sin(m.low*40))*I0-m.away*.16*t0,.05*Math.sin(g*.41)*h0),b.pose(bt.jaw,(.01+.07*Math.max(0,Math.sin(g*(m.chew?11:5.2)))*X0+.34*m.gape+.2*m.startle)*I0+.05*t0,.05*Math.sin(g*(m.chew?5.5:2.6))*X0,0),b.pose(bt.tail,(.12+.2*Math.abs(Q0)+(Q?.6:0)+.3*m.startle)*I0-.5*t0,.45*Q0*I0,0),a0!==m.slump>.5&&(a0=!a0,bt.dress(b,t.dark,a0))}}function Ct(p,g){let m=H.f,b=Pa(m.phase,m.walk,m.high),M=La(-(Jr-Qa),Wr,Ya,$a),G=b.legs.map(f0=>{let X=f0.hip-1.25*m.bend,K=f0.knee+2*m.bend;return X+=(M[0]-X)*m.sit,K+=(M[1]-K)*m.sit,[X,K,-(X+K)+f0.foot*(1-m.sit)*(1-m.bend)]}),z=Math.min(...G.map(([f0,X])=>Sa(f0,X,Ya,$a)[0])),O=g?.05*Math.max(0,Math.sin(p*9)):0,V=m.sit*W0,t0=E0?(1-Math.sin(A0))/2:.4;m.lift=(-(Ur-Qa)-z)*c0+O,r.place(m.x,m.y+m.lift,m.z,m.yaw),r.scale(c0,c0,c0),r.pose(1,0,b.twist,0),r.pose(2,.04*m.walk+(m.holding?.07:0)+.62*m.bend+.2*Math.sin(Math.PI*m.sit)*(1-V)+(.28-.55*t0)*V,-.8*b.twist,0),r.pose(3,.3*m.bend-.1*V+.16*m.grief,.22*Math.sin(p*.45)*(1-m.walk)*(1-V)*(1-m.bend)*(1-m.grief)+.2*Math.sin(p*2.6)*m.grief,0),[[8,9,12,1],[10,11,13,-1]].forEach(([f0,X,K,G0],h0)=>{r.pose(f0,G[h0][0],0,.05*G0*m.sit),r.pose(X,G[h0][1],0,0),r.pose(K,G[h0][2],0,0)});let I0=.04*Math.sin(p*1.3);if([[4,5,14,1],[6,7,15,-1]].forEach(([f0,X,K,G0],h0)=>{let X0=b.arms[h0]+I0*G0,S0=-.3*G0,Q0=m.sit*(1-V);r.pose(f0,g?-2.6*g:X0*(1-Q0)-.5*Q0,0,g?0:S0+.08*G0*Q0),r.pose(X,g?-.2:-(.12+b.elbows[h0]*m.walk)*(1-Q0)-.95*Q0,0,0),r.pose(K,0,0,0)}),V>0)for(let f0=0;f0<2;f0++){let X=f0===0?1:-1,K=Co(.3*X,.9,.3,fo),G0=j0(K[0]+($t[f0*3]-K[0])*V,K[1]+($t[f0*3+1]-K[1])*V,K[2]+($t[f0*3+2]-K[2])*V);qe(r,ho[f0],jt.arm,X,G0,[X,-.5,-.6],1.2*X)}else if(m.grief>0)for(let f0=0;f0<2;f0++){let X=f0===0?1:-1,K=[.3+(.115-.3)*m.grief,.92+(1.6-.92)*m.grief,.12+.24*Math.sin(Math.PI*m.grief)-.03*m.grief];qe(r,ho[f0],jt.arm,X,[K[0]*X,K[1],K[2]],[X,-.6,.35],0)}else if(m.holding||m.stoop){let f0=Do();for(let X=0;X<2;X++){let K=X===0?1:-1;qe(r,ho[X],jt.arm,K,[f0[0]+.2*K,f0[1]+.12,f0[2]],[K,-1,-.4],0)}}}let ho=[{parent:2,upper:4,lower:5},{parent:2,upper:6,lower:7}];function Do(){let p=H.f,g=[0,.86,.33];if(!p.stoop)return g;mt(p.stoop.spot,T?T.u:0,d0);let m=j0(d0[0],d0[1],d0[2]);return g.map((b,M)=>b+(m[M]-b)*p.bend)}function Wo(){let p=H.c,g=H.f;if(p.carried||g.stoop&&g.holding){let M=Do();Co(M[0],M[1],M[2],fo),p.x=fo[0],p.y=fo[1],p.z=fo[2],p.yaw=g.yaw}p.lift=0,n.c.place(p.x,p.y,p.z,p.yaw),n.c.scale(Eo.c,Eo.c,Eo.c);let m=U?U.plan.from-p.yaw:0,b=U&&U.eaten?.09*H.g.tug:0;n.c.bite(U?U.eaten:0,m),n.c.pose(1,b*Math.cos(m),0,-b*Math.sin(m))}function ls(){let p=T?T.from:Z0(W,"f")?1:-1,g=E0?Ao(ro((-Math.cos(A0)+.25)/.7)):0,m=.38*Math.sin(A0),b=W0;a.forEach((M,G)=>{let z=G===0?1:-1,[O,V,t0]=ze(z,p),I0=O*b,f0=Za+(V-Za)*b,X=z*.12+(t0-z*.12)*b,K=z>0?Math.PI/2:-Math.PI/2,G0=K+B0((z>0?-p*m:Math.PI+p*m)-K)*b,h0=(.08+.17*g)*b,X0=Math.cos(G0),S0=Math.sin(G0);M.place(M0+I0*c0,m0+f0*c0,rt+X*c0,G0),M.scale(c0,c0,c0),M.tilt(h0,0),$t[G*3]=M0+I0*c0+S0*-.66*Math.cos(h0)*c0,$t[G*3+1]=m0+f0*c0+.66*Math.sin(h0)*c0,$t[G*3+2]=rt+X*c0+X0*-.66*Math.cos(h0)*c0})}function fs(p){let g=s0-D0,m=g<1.6?.07*Math.exp(-2.8*g)*Math.sin(g*9):0,b=t.still?0:1,M=b*(.015*Math.sin(p*1.3)+m*.4),G=b*(.006*Math.sin(p*.9+1)+.01*Math.cos(A0)*E0+m*.6);c.place(M0,m0,rt,0),c.scale(c0,c0,c0),c.tilt(M,G),c.glow(l0==="boat"?t.dark?.16:.07:0),s.place(M0,m0,rt,0),s.scale(c0,c0,c0),s.tilt(M,G)}function hs(){let p=(s0-P.start)/qr;if(p>=0&&p<1){let g=.34*p;i.show(!0),i.place(P.x+Math.sin(P.heading)*g,J0-.035+1.08*p*(1-p),P.z+Math.cos(P.heading)*g,P.heading),i.tilt(-1.05+2.1*p,0),i.scale(1.3,1.3,1.3),i.angle(1,.45*Math.sin(s0*28));return}i.show(!1),P.splashed||(P.splashed=!0,wt(P.x+Math.sin(P.heading)*.34,P.z+Math.cos(P.heading)*.34,2.4,-.016))}function us(){P.start=s0,P.x=nn(-1.4)+(S()-.5)*1.6,P.z=-2.3+S()*1.6,P.heading=S()*2*Math.PI,P.splashed=!1,wt(P.x,P.z,1.6,-.01),g0=s0+5+5*S()}function ds(){if(Q&&s0-Q.start<No){let p=Math.sin(Math.PI*((s0-Q.start)/No));t.light(0,$0.f[0],1,.4,3,_.warm[0]*2.5*p,_.warm[1]*2.5*p,_.warm[2]*2.5*p),t.lightCount=1}else t.lightCount=0}function ms(){let p=t.ratio,g=t.width>=520;d.clear();for(let m=0;m<et.length;m++){let b=et[m],M=H[b],G=M.y+(M.fall?0:M.lift)+In[b]*(1-.62*M.slump)*(1-.6*(b==="c"&&U?U.eaten/Ht:0))+.05;d.text(b,M.x,G,M.z,17*p,y[b],.5,g?.95:.2,1),g&&d.text(Sr[b],M.x,G,M.z,11*p,y.ink,.5,.15,.9)}d.text("left bank",-1.8,Ut(-1.8,1.45),1.45,12*p,y.ink,.5,-.36,.7),d.text("right bank",1.8,Ut(1.8,1.45),1.45,12*p,y.ink,.5,-.36,.7)}function Sn(p,g,m,b,M,G){let z=p[0]-m,O=p[1]-b,V=p[2]-M,t0=z*g[0]+O*g[1]+V*g[2],I0=t0*t0-(z*z+O*O+V*V-G*G),f0=I0>=0?-t0-Math.sqrt(I0):-1;return f0>0?f0:1/0}let ps={f:[.42,.3],w:[.22,.3],g:[.22,.32],c:[.07,.14]};function Pn(p,g){let m=1/0,b=null;for(let M=-1;M<=1;M++){let G=Sn(p,g,M0+M*tn*.6,J0+.03,rt,.3);G<m&&(m=G,b="boat")}for(let M=0;M<et.length;M++){let G=et[M],z=H[G],[O,V]=ps[G],t0=Sn(p,g,z.x,z.y+z.lift+O,z.z,V);t0<m&&(m=t0,b=G)}return b}function Hn(p,g,m){if(g[1]>=-1e-4)return!1;let b=(J0-p[1])/g[1],M=p[0]+g[0]*b,G=p[2]+g[2]*b;return Math.abs(M)>kt||G<ot+.3||G>Ft-.3||Ut(M,G)>J0-.01?!1:(m[0]=M,m[1]=G,!0)}function Gn(){et.forEach(p=>{J[p]=!1}),$n(W).forEach(p=>{J[p.cargo||"f"]=!0}),J.boat=J.f}let Rn=p=>!!p&&!T&&J[p];function vs(p){let g=Z0(W,"f")?-1:1,m=["w","g","c"].filter(M=>Z0(W,M)!==Z0(W,"f"));U={plan:oa(g,Object.fromEntries(m.map(M=>[M,b0(M,g)])),i0(g),ke.bites.map(M=>M.map(G=>G*Eo.c))),there:m,u:-p,told:!1,eaten:0,seen:0,state:W}}function xs(p,g,m,b){if(p===W)return;let M=W,G=et.filter(t0=>Z0(M,t0)!==Z0(p,t0)),z=Z0(m?p:M,"f")?1:-1,O=!b&&G.includes("f")&&G.length<=2&&G.every(t0=>Z0(M,t0)===Z0(M,"f")),V=m&&T&&T.rate>0?T:null;if(Q=null,W=p,Gn(),O&&!t.still&&m)T=V||{from:z,to:-z,...K0(z,G,!1)},T.u=V?T.u:T.end,T.rate=-Math.max(3,T.u/Or),T.splashed=T.landings.map(()=>!0),U=null;else{let t0=O&&!t.still?K0(z,G,g):null;T=t0&&{from:z,to:-z,...t0,u:0,rate:1,splashed:t0.landings.map(()=>!1)},U=null,cn(W).length?(vs(T?T.rowStart+Nr:0),t.still&&(U.u=U.plan.end)):!T&&!b&&p===rn&&!t.still&&(Q={start:s0})}C=!0}function gs(){if(!t.caps.floatTargets)return null;let p=()=>qt(o,{width:co,height:io,internalFormat:o.RGBA16F,format:o.RGBA,type:o.HALF_FLOAT}),g=[p(),p()],m=g.map(b=>Bo(o,b));return m.some(b=>!b)?(o.bindFramebuffer(o.FRAMEBUFFER,null),null):(m.forEach(b=>{o.bindFramebuffer(o.FRAMEBUFFER,b),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT)}),o.bindFramebuffer(o.FRAMEBUFFER,null),{textures:g,framebuffers:m,current:0,program:vo(o,Vo,$r,{uState:9,uGround:8}),ready:!1,vao:o.createVertexArray()})}function ws(){let p=qt(o,{width:Ja,height:Wa,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE}),g=Bo(o,p);return o.bindFramebuffer(o.FRAMEBUFFER,null),g?{texture:p,framebuffer:g,program:vo(o,`${Kt}${qn}${Xr}`,`${Kt}${Zr}`,{uWaves:4,uGround:8}),mesh:Lt(o,os(co-1,io-1)),ready:!1}:null}function _n(p){r0.ready||(jo(o,r0.program),r0.ready=!0);let g=r0.program.uniforms;o.useProgram(r0.program.program),o.viewport(0,0,co,io),o.disable(o.DEPTH_TEST),o.disable(o.CULL_FACE),o.disable(o.BLEND),o.bindVertexArray(r0.vao),o.uniform2f(g.uTexel,1/co,1/io),o.uniform1f(g.uFlow,9e-4),o.activeTexture(o.TEXTURE8),o.bindTexture(o.TEXTURE_2D,w0.groundMap);for(let m=0;m<p;m++)o.uniform4fv(g.uSource,w),o.activeTexture(o.TEXTURE9),o.bindTexture(o.TEXTURE_2D,r0.textures[r0.current]),o.bindFramebuffer(o.FRAMEBUFFER,r0.framebuffers[1-r0.current]),o.drawArrays(o.TRIANGLES,0,3),r0.current=1-r0.current,w.fill(0);o.activeTexture(o.TEXTURE9),o.bindTexture(o.TEXTURE_2D,null),v0&&Nn(),o.bindFramebuffer(o.FRAMEBUFFER,null),o.enable(o.DEPTH_TEST),o.enable(o.CULL_FACE)}function Nn(){v0.ready||(jo(o,v0.program),v0.ready=!0);let p=v0.program.uniforms;o.bindFramebuffer(o.FRAMEBUFFER,v0.framebuffer),o.viewport(0,0,Ja,Wa),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT),o.useProgram(v0.program.program),o.uniform2f(p.uTexel,1/co,1/io),o.uniform1f(p.uTime,t.still?0:s0),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,r0?r0.textures[r0.current]:w0.flat),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE),St(o,v0.mesh),o.disable(o.BLEND)}function Ms(){if(E0&&T&&T.rate>0){let p=Math.sign(T.to-T.from);wt(M0+p*tn*.85,rt,3.2,-.006),wt(M0-p*tn*.95,rt,2.2,.0022),Math.abs(Math.cos(A0)+.6)<.08&&[1,-1].forEach(g=>{let[m,,b]=ze(g,T.from);wt(M0+m*c0-T.from*.64*Math.sin(.38*Math.sin(A0)),rt+b*c0+g*.64,1.5,-.005)})}}return y0(),H0(),Gn(),ko(),{gpu(){o.activeTexture(o.TEXTURE15);let p=qt(o,{width:_0+1,height:dt+1,internalFormat:o.R16F,format:o.RED,type:o.FLOAT,data:lo}),g=(b,M,G)=>({buffer:b,stride:M,attributes:G}),m=[{location:3,size:4,offset:0},{location:4,size:4,offset:16}];w0={groundMap:p,ground:{mesh:Lt(o,Kr()),program:t.program({vertex:jr,fragment:Vr,samplers:{uGround:8}})},grass:{mesh:Lt(o,ss(),g(Wt(o,o.ARRAY_BUFFER,E),32,m)),program:t.program({vertex:Qr,fragment:Yr,samplers:{uGround:8}})},reeds:Lt(o,ss(),g(Wt(o,o.ARRAY_BUFFER,v),32,m)),water:{mesh:Lt(o,os(80,200)),program:t.program({vertex:t1,fragment:o1,samplers:{uReflection:2,uCaustics:3,uWaves:4,uGround:8}})},lily:{mesh:Lt(o,ya(),g(Wt(o,o.ARRAY_BUFFER,D),20,[{location:3,size:4,offset:0},{location:4,size:1,offset:16}])),program:t.program({vertex:e1,fragment:n1,samplers:{uWaves:4,uGround:8}})},flies:{mesh:Lt(o,Wn(),g(Wt(o,o.ARRAY_BUFFER,F),16,[{location:3,size:4,offset:0}])),program:t.program({vertex:a1,fragment:s1})},flat:qt(o,{width:1,height:1,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,data:new Uint8Array(4)}),even:qt(o,{width:1,height:1,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,data:new Uint8Array([32,0,0,255])})},r0=gs(),v0=ws(),f.forEach(b=>b.gpu()),ct=1,C=!0},theme:y0,message(p){switch(p.type){case"state":xs(p.state,p.quick,p.back,p.fresh);break;case"palette":Y=p.palette||Y,y0();break;default:}},hover(p,g){let m=p?Pn(p,g):null,b=Rn(m)?m:null;b!==l0&&(l0=b,C=!0),p&&!m&&Hn(p,g,k0)&&Math.hypot(k0[0]-N.x,k0[1]-N.z)>.035&&(wt(k0[0],k0[1],1.6,-.0032),N.x=k0[0],N.z=k0[1])},tap(p,g){let m=Pn(p,g);Rn(m)?t.send({type:"take",cargo:m==="f"||m==="boat"?null:m}):!m&&Hn(p,g,k0)&&wt(k0[0],k0[1],2.6,-.02)},motion(){t.still&&(T=null,Q=null,P.start=-10,U&&(U.u=U.plan.end),P.splashed=!0),C=!0},update(p){let g=!!(T||U||Q&&s0-Q.start<No);if(t.still||(s0+=p,T&&(T.u+=p*T.rate),U&&(U.u+=p)),U&&!U.told&&U.u>=U.plan.told&&(U.told=!0,t.send({type:"lost",state:U.state})),Q&&s0-Q.start>=No&&(Q=null),!t.still&&s0>g0&&us(),ko(),A[0]=s0,w0&&r0&&!t.still){q0=Math.min(3,q0+p/zr);let b=0;for(;q0>=1;)q0-=1,b+=1;b&&(Ms(),_n(b))}else w0&&ct&&(r0?_n(1):v0&&(Nn(),o.bindFramebuffer(o.FRAMEBUFFER,null),o.enable(o.DEPTH_TEST),o.enable(o.CULL_FACE)));ct=0,(g||C)&&t.shadowsMoved();let m=C;return C=!1,!t.still||g||m},draw(p){if(!w0)return;let g=p!=="shadow",m=p==="reflection";if(o.activeTexture(o.TEXTURE8),o.bindTexture(o.TEXTURE_2D,w0.groundMap),g){let z=w0.ground.program.color,O=z.uniforms;o.useProgram(z.program),o.uniform3fv(O.uGrass,_.grass),o.uniform3fv(O.uSoil,_.soil),o.uniform3fv(O.uMud,_.mud),o.uniform3fv(O.uSand,_.sand),o.uniform3fv(O.uStone,_.stone),o.uniform4fv(O.uWorn,I),St(o,w0.ground.mesh)}if(n.w.draw(p),n.g.draw(p),n.c.draw(p),r.draw(p),c.draw(p),a[0].draw(p),a[1].draw(p),i.draw(p),h.draw(p),u.draw(p),!g)return;let b=w0.grass.program.color;if(o.useProgram(b.program),o.uniform1f(b.uniforms.uTime,t.still?0:s0),o.uniform1f(b.uniforms.uWind,t.still?0:.4),o.uniform1f(b.uniforms.uLean,.35),o.uniform3fv(b.uniforms.uBase,_.base),o.uniform3fv(b.uniforms.uTip,_.tip),o.uniform3fv(b.uniforms.uDry,_.dry),o.disable(o.CULL_FACE),St(o,w0.grass.mesh,kn),o.uniform3fv(b.uniforms.uBase,_.reedBase),o.uniform3fv(b.uniforms.uTip,_.reedTip),o.uniform1f(b.uniforms.uWind,t.still?0:.25),o.uniform1f(b.uniforms.uLean,.2),St(o,w0.reeds,Cn),o.enable(o.CULL_FACE),!m){s.draw(p);let z=w0.water.program.color,O=z.uniforms;o.useProgram(z.program),o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,v0?v0.texture:w0.even),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,r0?r0.textures[r0.current]:w0.flat),A[1]=t.reflected?1:0,A[2]=v0?1:0,o.uniform4fv(O.uWater,A),o.uniform1f(O.uHasWaves,r0?1:0),o.uniform2f(O.uTexel,1/co,1/io),o.uniform3fv(O.uScatter,_.scatter),o.uniform3fv(O.uAbsorb,_.absorb),o.uniform3fv(O.uFoam,_.foam),o.uniform3fv(O.uSand,_.sand),o.uniform3fv(O.uMud,_.mud),o.uniform3fv(O.uStone,_.stone),o.uniform3fv(O.uWeed,_.weed),St(o,w0.water.mesh);let V=w0.lily.program.color;o.useProgram(V.program),o.uniform1f(V.uniforms.uHasWaves,r0?1:0),o.uniform2f(V.uniforms.uTexel,1/co,1/io),o.uniform1f(V.uniforms.uTime,t.still?0:s0),o.uniform3fv(V.uniforms.uPad,_.pad),o.uniform3fv(V.uniforms.uPetal,_.petal),o.uniform3fv(V.uniforms.uHeart,_.heart),o.disable(o.CULL_FACE),St(o,w0.lily.mesh,ts.length),o.enable(o.CULL_FACE)}let M=w0.flies.program.color,G=t.dark;o.useProgram(M.program),o.uniform1f(M.uniforms.uTime,t.still?0:s0),o.uniform1f(M.uniforms.uSize,G?.035:.014),o.uniform1f(M.uniforms.uBlink,G&&!t.still?1:0),o.uniform4f(M.uniforms.uColor,G?2.2:1,G?2.6:.98,G?.7:.9,G?0:.7),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o.depthMask(!1),o.disable(o.CULL_FACE),St(o,w0.flies.mesh,Dn),o.enable(o.CULL_FACE),o.depthMask(!0),o.disable(o.BLEND)},overlay(p,g){ms(),x.screenWidth=p,x.screenHeight=g,d.draw(x)},resize(){C=!0}}}export{uc as camera,r1 as default};
