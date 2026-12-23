import{a as La,b as dt,c as Vt,d as Ft,e as st,f as Sa,g as je,h as no,i as qn}from"./chunk-MI3SRXYM.js";import{a as eo,b as Ta,e as Ee}from"./chunk-X2PUN4B3.js";import{a as Ba}from"./chunk-MQ6QIYLF.js";import{B as Da,i as We,j as Ke,n as Po,o as be,p as to,q as Ia,r as Kt,s as jt,t as oo,v as Qo,w as za,x as Ot}from"./chunk-76NCFRHC.js";var rt=["f","w","g","c"],Pa={f:"farmer",w:"wolf",g:"goat",c:"cabbage"},Hn={f:8,w:4,g:2,c:1};var Rn=15,et=(t,e)=>t&Hn[e]?1:0;function On(t){let e=et(t,"f");return[["w","g"],["g","c"]].filter(([o,n])=>et(t,o)!==e&&et(t,n)!==e)}function qa(t){return On(t).map(([e,o])=>`the ${Pa[e]} eats the ${Pa[o]}`).join(" and ")||null}function Ha(t){if(qa(t))return[];let e=et(t,"f");return[null,"w","g","c"].filter(o=>o===null||et(t,o)===e).map(o=>{let n=t^Hn.f^(o?Hn[o]:0);return{cargo:o,next:n,problem:qa(n)}})}var Ye=2*Math.PI,Qe=t=>Math.min(1,Math.max(0,t)),Ga=t=>t*t*(3-2*t),H0=(t,e,o)=>Ga(Qe((o-t)/(e-t))),qo=(t,e,o,n)=>n<e?H0(t,e,n):1-H0(e,o,n),Ra=t=>t-Ye*Math.round(t/Ye),Yt=7,Ae=.72,Ve=3,Br={w:.6,g:.5},Lr={w:.54,g:.45},Sr=[[1.83,1.05],[1.68,.79],[1.665,.56],[1.785,.425]],Pr=[[1.79,-.02],[1.76,.4],[1.81,.79]],qr=[[1.86,-.2],[1.915,.005]],Gn=.55,Oa=.09,Hr=.16;function Rr(t){let e=[],o=s=>t[Math.min(t.length-1,Math.max(0,s))];for(let s=0;s<t.length-1;s++){let[r,a,l,f]=[o(s-1),o(s),o(s+1),o(s+2)];for(let h=0;h<16;h++){let u=h/16;e.push([0,1].map(d=>.5*(2*a[d]+(l[d]-r[d])*u+(2*r[d]-5*a[d]+4*l[d]-f[d])*u*u+(3*a[d]-r[d]-3*l[d]+f[d])*u*u*u)))}}e.push(o(t.length-1));let n=[0];for(let s=1;s<e.length;s++)n.push(n[s-1]+Math.hypot(e[s][0]-e[s-1][0],e[s][1]-e[s-1][1]));let c=s=>{let r=1;for(;r<n.length-1&&n[r]<s;)r+=1;let a=Qe((s-n[r-1])/Math.max(1e-6,n[r]-n[r-1]));return[0,1].map(l=>e[r-1][l]+(e[r][l]-e[r-1][l])*a)},i=n[n.length-1];return[i,s=>{let[r,a]=c(s),[l,f]=c(Math.max(0,s-.04)),[h,u]=c(Math.min(i,s+.04));return[r,a,Math.atan2(h-l,u-f)]}]}function Nn(t,[e,o],n,c,i,s){let[r,a]=Rr([[e,o],...c]),l=s+1.25*r/Br[t],f=a(r),h=Math.atan2(i[0]-f[0],i[1]-f[1]);return{end:l,yaw:h,at:[f[0],f[1]],walk(u,d){let m=Qe((u-s)/(l-s)),g=r*(.75*m+.25*Ga(m)+.12*Math.sin(Ye*m)*-.5),[M,v,b]=a(g),x=H0(s-.25,s+.45,u),w=H0(l-.45,l+.05,u),I=n+Ra(b-n)*x;d.x=M,d.z=v,d.yaw=I+Ra(h-I)*w,d.walk=Math.min(H0(s-.2,s+.15,u),1-H0(l-.2,l+.1,u)),d.phase=g/Lr[t]*Ye}}}function Na(t,e,o,n){let c=x=>x.map(([w,I])=>[t*w,I]),i=!!e.w,r=!!e.c?Nn("g",e.g,o,c(Sr),e.c,.45):null,a=r?r.end+.4:0,l=r?Math.hypot(e.c[0]-r.at[0],e.c[1]-r.at[1]):0,f=r?[r.at[0]+Math.sin(r.yaw)*.14,r.at[1]+Math.cos(r.yaw)*.14]:[e.g[0]+Math.sin(o)*.17,e.g[1]+Math.cos(o)*.17],h=null,u=1/0;if(i){let x=c(r?qr:Pr),w=Nn("w",e.w,o,x,f,0);h=Nn("w",e.w,o,x,f,Math.max(.55,a+Ve*Ae-w.end-.2)),u=h.end+.12}let d=r?{yaw:r.yaw,at:r.at}:{yaw:o,at:e.g},m=u+.3,g=m+.72,M=i&&(h.at[0]-d.at[0])*Math.cos(d.yaw)-(h.at[1]-d.at[1])*Math.sin(d.yaw)>0?1:-1,v=a+(i?Ve:Yt)*Ae,b={w(x,w){h.walk(x,w);let I=qo(u-.16,u+.12,u+.85,x);w.prowl=H0(h.end-2.2,h.end-1.2,x)*(1-H0(u+.5,u+1.2,x)),w.lunge=I,w.jaws=qo(u-.22,u-.02,u+.1,x)*.6-H0(u,u+.1,x)*(1-H0(u+.5,u+.8,x))*.12,w.shake=H0(u+.1,u+.2,x)*(1-H0(u+.45,u+.6,x)),w.sniff=qo(g+.35,g+.9,g+2.4,x),w.x+=Math.sin(w.yaw)*(.09*I-.05*H0(u+.5,u+1.1,x)),w.z+=Math.cos(w.yaw)*(.09*I-.05*H0(u+.5,u+1.1,x)),w.notice=H0(0,.4,x)*(1-H0(h.end-2.4,h.end-1.6,x))},g(x,w){if(r){r.walk(x,w);let B=Math.min((i?Ve:Yt)-1e-6,Math.max(0,(x-a)/Ae)),q=B%1,D=x>a&&x<v?1:0,[K,W]=[n[Math.max(0,Math.floor(B)-1)],n[Math.floor(B)]],P=H0(0,.18,q),U=1-D*P*(1-H0(.3,.5,q));w.graze=H0(r.end-.15,a,x)*(1-H0(v,v+.6,x)),w.low=(B/Yt)**.8,w.aim=-(K[0]+(W[0]-K[0])*P),w.reach=l-(K[2]+(W[2]-K[2])*P)-.022*U,w.height=K[1]+(W[1]-K[1])*P+.02*U,w.gape=D*qo(0,.17,.3,q),w.tug=D*qo(.26,.42,.66,q),w.chew=Math.max(D*H0(.5,.62,q),H0(v,v+.4,x))*(1-H0(u-.1,u,x)),w.x+=Math.sin(w.yaw)*.035*w.low*w.graze,w.z+=Math.cos(w.yaw)*.035*w.low*w.graze}if(!i)return;let I=Qe((x-m)/(g-m)),A=Math.max(0,x-g),T=x>g?.09*Math.exp(-7*A)*Math.abs(Math.sin(14*A)):0,H=Math.min(1.53,Math.PI/2*I**2.3)-T;w.startle=qo(u-.55,u-.2,m+.3,x),w.away=M,w.graze*=1-H0(u-.5,u-.15,x),w.buckle=qo(u,u+.25,g,x),w.fall=M*Math.max(0,H),w.slump=H0(g-.1,g+.45,x);let _=Oa*(1-Math.cos(H))+Gn*Math.sin(H)*(1-.12*I);w.aside=-M*_,w.sunk=Math.max(Gn*Math.cos(H)+Oa*Math.sin(H),Hr)-Gn},c(){}};return{end:i?g+2.6:v+.8,told:i?g+.25:a+2.2*Ae,pose:(x,w,I)=>b[x](w,I),eaten(x){if(!r||x<=a)return 0;let w=Math.min(i?Ve:Yt,(x-a)/Ae),I=Math.floor(w);return I+(w>I?H0(.2,.32,w-I):0)},from:r?Math.atan2(r.at[0]-e.c[0],r.at[1]-e.c[1]):0}}function Qt(t,e){let o=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0];t.forEach(({positions:a})=>{for(let l=0;l<a.length;l++)o[l%3]=Math.min(o[l%3],a[l]),n[l%3]=Math.max(n[l%3],a[l])});let c=o.map(a=>Math.floor(a/e)),i=n.map((a,l)=>Math.floor(a/e)-c[l]+1),s=new Uint8Array(i[0]*i[1]*i[2]),r=(a,l,f)=>{let h=Math.floor(a/e)-c[0],u=Math.floor(l/e)-c[1],d=Math.floor(f/e)-c[2];return h<0||u<0||d<0||h>=i[0]||u>=i[1]||d>=i[2]?-1:(d*i[1]+u)*i[0]+h};return t.forEach(({positions:a,indices:l})=>{for(let f=0;f<l.length;f+=3){let[h,u,d]=[l[f]*3,l[f+1]*3,l[f+2]*3];s[r(a[h],a[h+1],a[h+2])]=1,s[r((a[h]+a[u]+a[d])/3,(a[h+1]+a[u+1]+a[d+1])/3,(a[h+2]+a[u+2]+a[d+2])/3)]=1}}),{size:e,isFull:(a,l,f)=>s[r(a,l,f)]===1}}function ao({positions:t,normals:e},{size:o,isFull:n},{face:c=1,rays:i=40,reach:s=14,ground:r=-1/0}={}){let a=new Float32Array(t.length/3),l=Array.from({length:i},(f,h)=>{let u=1-2*(h+.5)/i,d=h*2.39996;return[Math.cos(d)*Math.sqrt(1-u*u),u,Math.sin(d)*Math.sqrt(1-u*u)]});for(let f=0;f<a.length;f++){let[h,u,d]=[e[f*3]*c,e[f*3+1]*c,e[f*3+2]*c],[m,g,M]=[t[f*3]+h*o*1.9,t[f*3+1]+u*o*1.9,t[f*3+2]+d*o*1.9],v=0,b=0;for(let x=0;x<i;x++){let[w,I,A]=l[x],T=w*h+I*u+A*d;if(T>.05){let H=1;for(let _=0;_<s;_++){let B=_*o*.8;if(g+I*B<r||n(m+w*B,g+I*B,M+A*B)){H=Math.pow(_/s,1.5);break}}b+=T,v+=T*H}}a[f]=b?v/b:1}return a}var $e=(t,e)=>e.map(o=>Math.max(t,((t*(2.0404*o-.3324)-4.7951*o+.6417)*t+2.7552*o+.6903)*t));var _n=(t,e,o)=>{if(o<=0)return Math.min(t,e);let n=Math.max(o-Math.abs(t-e),0)/o;return Math.min(t,e)-n*n*o*.25},Ua=(t,e,o)=>{let n=Math.min(1,Math.max(0,(o-t)/(e-t)));return n*n*(3-2*n)};function Or([t,e,o]){let[n,c,i,s,r,a]=[Math.cos(t),Math.sin(t),Math.cos(e),Math.sin(e),Math.cos(o),Math.sin(o)];return[r*i,r*s*c-a*n,r*s*n+a*c,a*i,a*s*c+r*n,a*s*n-r*c,-s,i*c,i*n]}function Xe(t,e,o){let n=Math.imul(t,374761393)+Math.imul(e,668265263)+Math.imul(o,1274126177);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function g0(t,e,o){let n=Math.floor(t),c=Math.floor(e),i=Math.floor(o),s=t-n,r=e-c,a=o-i,l=s*s*(3-2*s),f=r*r*(3-2*r),h=a*a*(3-2*a),u=(m,g,M)=>m+(g-m)*M,d=m=>u(u(Xe(n,c,m),Xe(n+1,c,m),l),u(Xe(n,c+1,m),Xe(n+1,c+1,m),l),f);return u(d(i),d(i+1),h)*2-1}function _a(t){let e={...t,k:t.k??.03,bone:t.bone??0,material:t.material??0,own:t.material!==void 0};if(t.kind==="ellipsoid"||t.kind==="box"){let[o,n,c]=t.r,i=t.turn?Or(t.turn):null,s=t.kind==="box"?Math.hypot(o,n,c):Math.max(o,n,c),r=t.kind==="box"?Math.min(t.round??.004,o,n,c):0;Object.assign(e,{cx:t.at[0],cy:t.at[1],cz:t.at[2],rx:o-r,ry:n-r,rz:c-r,round:r,m:i?[i[0],i[3],i[6],i[1],i[4],i[7],i[2],i[5],i[8]]:null,box:[t.at[0]-s,t.at[1]-s,t.at[2]-s,t.at[0]+s,t.at[1]+s,t.at[2]+s]}),t.kind==="ellipsoid"&&Object.assign(e,{rx:o,ry:n,rz:c})}else{let[o,n,c]=t.a,[i,s,r]=t.b,[a,l]=t.r,f=i-o,h=s-n,u=r-c,d=f*f+h*h+u*u,m=a-l;Object.assign(e,{ax:o,ay:n,az:c,bax:f,bay:h,baz:u,l2:d,rr:m,a2:d-m*m,il2:1/d,r1:a,r2:l,box:[Math.min(o-a,i-l),Math.min(n-a,s-l),Math.min(c-a,r-l),Math.max(o+a,i+l),Math.max(n+a,s+l),Math.max(c+a,r+l)]})}return e}function $o(t,e,o,n){if(t.kind==="ellipsoid"||t.kind==="box"){let M=e-t.cx,v=o-t.cy,b=n-t.cz;if(t.m){let q=t.m,D=q[0]*M+q[1]*v+q[2]*b,K=q[3]*M+q[4]*v+q[5]*b,W=q[6]*M+q[7]*v+q[8]*b;M=D,v=K,b=W}if(t.kind==="box"){let q=Math.abs(M)-t.rx,D=Math.abs(v)-t.ry,K=Math.abs(b)-t.rz,W=Math.max(q,0),P=Math.max(D,0),U=Math.max(K,0);return Math.sqrt(W*W+P*P+U*U)+Math.min(Math.max(q,D,K),0)-t.round}let x=M/t.rx,w=v/t.ry,I=b/t.rz,A=Math.sqrt(x*x+w*w+I*I),T=x/t.rx,H=w/t.ry,_=I/t.rz,B=Math.sqrt(T*T+H*H+_*_);return B>1e-12?A*(A-1)/B:-Math.min(t.rx,t.ry,t.rz)}let c=e-t.ax,i=o-t.ay,s=n-t.az,r=c*t.bax+i*t.bay+s*t.baz,a=r-t.l2,l=c*t.l2-t.bax*r,f=i*t.l2-t.bay*r,h=s*t.l2-t.baz*r,u=l*l+f*f+h*h,d=r*r*t.l2,m=a*a*t.l2,g=Math.sign(t.rr)*t.rr*t.rr*u;return Math.sign(a)*t.a2*m>g?Math.sqrt(u+m)*t.il2-t.r2:Math.sign(r)*t.a2*d<g?Math.sqrt(u+d)*t.il2-t.r1:(Math.sqrt(u*t.a2*t.il2)+r*t.rr)*t.il2-t.r1}function Ja(t,e,o,n,c=0){let i=t.grain??70;return $o(t,e,o,n)-c+(t.ragged?t.ragged*(g0(e*i,o*i,n*i)+.5*g0(e*i*2.3+7.1,o*i*2.3+1.3,n*i*2.3+4.7)):0)}function Gr(t,e,o,n,c=0){let i=t.soft??.003;return 1-Ua(-i,i,Ja(t,e,o,n,c))}function W0({shapes:t,paints:e=[],step:o=.012,skeleton:n=null}){let c=L=>L.layer??(L.cut?1:0),i=t.map(_a).sort((L,G)=>c(L)-c(G)),s=e.map(_a),r=s.filter(L=>L.raise).map(L=>{let G=(L.soft??.003)+1.5*(L.ragged??0)+L.raise+2*o;return{p:L,box:L.box.map((S,X)=>S+(X<3?-G:G))}}),a=new Int8Array(16).fill(-1),l=new Float64Array(16).fill(.03),f=o,h=3*f,u=[1/0,1/0,1/0],d=[-1/0,-1/0,-1/0];n&&n.forEach(([L,G,,S])=>{a[L]=G,l[L]=S??.03});let m=L=>n?L.bone:0,g=(L,G)=>n?a[L]===G||a[G]===L:L!==G,M=L=>Math.max(L.k,n?l[L.bone]:0);i.forEach(L=>{L.group=m(L);for(let G=0;G<3;G++)u[G]=Math.min(u[G],L.box[G]-M(L)),d[G]=Math.max(d[G],L.box[G+3]+M(L))});let v=u.map(L=>L-h),b=Math.ceil((d[0]-u[0]+2*h)/f)+1,x=Math.ceil((d[1]-u[1]+2*h)/f)+1,w=Math.ceil((d[2]-u[2]+2*h)/f)+1,I=6,A=Math.ceil(b/I),T=Math.ceil(x/I),H=Math.ceil(w/I),_=new Array(A*T*H),B=I*f;for(let L=0;L<H;L++)for(let G=0;G<T;G++)for(let S=0;S<A;S++){let X=v[0]+S*B-f,k0=v[1]+G*B-f,R0=v[2]+L*B-f,C0=X+B+2*f,d0=k0+B+2*f,m0=R0+B+2*f,r0=[];i.forEach((L0,ft)=>{let Y0=M(L0)+2*f;L0.box[0]-Y0<C0&&L0.box[3]+Y0>X&&L0.box[1]-Y0<d0&&L0.box[4]+Y0>k0&&L0.box[2]-Y0<m0&&L0.box[5]+Y0>R0&&r0.push(ft)}),_[S+A*(G+T*L)]=r0}let q=(L,G,S)=>{let X=Math.min(A-1,Math.max(0,Math.floor((L-v[0])/B))),k0=Math.min(T-1,Math.max(0,Math.floor((G-v[1])/B))),R0=Math.min(H-1,Math.max(0,Math.floor((S-v[2])/B)));return _[X+A*(k0+T*R0)]},D=new Float64Array(16),K=(L,G,S,X)=>{let k0=0;for(let d0=0;d0<X.length;d0++){let m0=i[X[d0]],r0=m0.group,L0=1<<r0;k0&L0?m0.cut?D[r0]=-_n(-D[r0],$o(m0,L,G,S),m0.k):D[r0]=_n(D[r0],$o(m0,L,G,S),m0.k):m0.cut||(D[r0]=$o(m0,L,G,S),k0|=L0)}let R0=1e9,C0=0;for(let d0=0;d0<16;d0++)k0&1<<d0&&D[d0]<R0&&(R0=D[d0],C0=d0);if(n)for(let d0=1;d0<16;d0++){let m0=a[d0];m0>0&&k0&1<<d0&&k0&1<<m0&&(R0=Math.min(R0,_n(D[d0],D[m0],l[d0])))}for(let d0=0;d0<r.length;d0++){let{p:m0,box:r0}=r[d0];L>r0[0]&&L<r0[3]&&G>r0[1]&&G<r0[4]&&S>r0[2]&&S<r0[5]&&(!m0.bones||m0.bones.includes(C0))&&(R0-=m0.raise*Gr(m0,L,G,S))}return R0},W=(L,G,S)=>Math.min(B,K(L,G,S,q(L,G,S))),P=new Float32Array(b*x*w),U=(L,G,S)=>L+b*(G+x*S);for(let L=0;L<w;L++)for(let G=0;G<x;G++)for(let S=0;S<b;S++){let X=_[Math.min(A-1,Math.floor(S/I))+A*(Math.min(T-1,Math.floor(G/I))+T*Math.min(H-1,Math.floor(L/I)))];P[U(S,G,L)]=X.length?K(v[0]+S*f,v[1]+G*f,v[2]+L*f,X):B}let $=new Int32Array((b-1)*(x-1)*(w-1)).fill(-1),j=(L,G,S)=>L+(b-1)*(G+(x-1)*S),n0=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],l0=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],u0=new Float64Array(8),w0=[];for(let L=0;L<w-1;L++)for(let G=0;G<x-1;G++)for(let S=0;S<b-1;S++){let X=0;for(let m0=0;m0<8;m0++)u0[m0]=P[U(S+n0[m0][0],G+n0[m0][1],L+n0[m0][2])],X+=u0[m0]<0?1:0;if(X===0||X===8)continue;let k0=0,R0=0,C0=0,d0=0;for(let m0=0;m0<12;m0++){let[r0,L0]=l0[m0];if(u0[r0]<0!=u0[L0]<0){let ft=u0[r0]/(u0[r0]-u0[L0]);k0+=n0[r0][0]+(n0[L0][0]-n0[r0][0])*ft,R0+=n0[r0][1]+(n0[L0][1]-n0[r0][1])*ft,C0+=n0[r0][2]+(n0[L0][2]-n0[r0][2])*ft,d0+=1}}$[j(S,G,L)]=w0.length/3,w0.push(v[0]+(S+k0/d0)*f,v[1]+(G+R0/d0)*f,v[2]+(L+C0/d0)*f)}let _0=[],b0=(L,G,S,X,k0,R0,C0)=>{if(L<0||G<0||S<0||X<0)return;let d0=xt=>[w0[xt*3],w0[xt*3+1],w0[xt*3+2]],[m0,r0,L0,ft]=[d0(L),d0(G),d0(S),d0(X)],Y0=[L0[0]-m0[0],L0[1]-m0[1],L0[2]-m0[2]],p0=[ft[0]-r0[0],ft[1]-r0[1],ft[2]-r0[2]],z0=[Y0[1]*p0[2]-Y0[2]*p0[1],Y0[2]*p0[0]-Y0[0]*p0[2],Y0[0]*p0[1]-Y0[1]*p0[0]];z0[0]*k0+z0[1]*R0+z0[2]*C0>=0?_0.push(L,G,S,L,S,X):_0.push(L,S,G,L,X,S)};for(let L=0;L<w;L++)for(let G=0;G<x;G++)for(let S=0;S<b;S++){let X=P[U(S,G,L)];if(S<b-1&&G>0&&L>0&&G<x-1&&L<w-1&&X<0!=P[U(S+1,G,L)]<0){let k0=X<0?1:-1;b0($[j(S,G-1,L-1)],$[j(S,G,L-1)],$[j(S,G,L)],$[j(S,G-1,L)],k0,0,0)}if(G<x-1&&S>0&&L>0&&S<b-1&&L<w-1&&X<0!=P[U(S,G+1,L)]<0){let k0=X<0?1:-1;b0($[j(S-1,G,L-1)],$[j(S,G,L-1)],$[j(S,G,L)],$[j(S-1,G,L)],0,k0,0)}if(L<w-1&&S>0&&G>0&&S<b-1&&G<x-1&&X<0!=P[U(S,G,L+1)]<0){let k0=X<0?1:-1;b0($[j(S-1,G-1,L)],$[j(S,G-1,L)],$[j(S,G,L)],$[j(S-1,G,L)],0,0,k0)}}let I0=w0.length/3,i0=new Float32Array(I0*3),V0=new Float32Array(I0*3),E0=new Float32Array(I0*4),it=new Uint8Array(I0),A0=new Uint8Array(I0),f0=new Float32Array(I0),M0=f*.5;for(let L=0;L<I0;L++){let G=w0[L*3],S=w0[L*3+1],X=w0[L*3+2];for(let Q0=0;Q0<2;Q0++){let P0=q(G,S,X),$0=K(G,S,X,P0),ho=(K(G+M0,S,X,P0)-K(G-M0,S,X,P0))/(2*M0),Rt=(K(G,S+M0,X,P0)-K(G,S-M0,X,P0))/(2*M0),To=(K(G,S,X+M0,P0)-K(G,S,X-M0,P0))/(2*M0),Vo=ho*ho+Rt*Rt+To*To;if(Vo>1e-12&&Math.abs($0)<2*f){let we=$0/Math.max(Vo,Math.abs($0)*Math.sqrt(Vo)/f);G-=we*ho,S-=we*Rt,X-=we*To}}let k0=q(G,S,X),R0=W(G+M0,S,X)-W(G-M0,S,X),C0=W(G,S+M0,X)-W(G,S-M0,X),d0=W(G,S,X+M0)-W(G,S,X-M0),m0=Math.sqrt(R0*R0+C0*C0+d0*d0)||1;i0[L*3]=G,i0[L*3+1]=S,i0[L*3+2]=X,V0[L*3]=R0/m0,V0[L*3+1]=C0/m0,V0[L*3+2]=d0/m0;let r0=-1,L0=1/0,ft=-1,Y0=1/0;for(let Q0=0;Q0<k0.length;Q0++){let P0=i[k0[Q0]],$0=$o(P0,G,S,X);P0.cut?P0.own&&Math.abs($0)<Y0&&(Y0=Math.abs($0),ft=k0[Q0]):$0<L0&&(L0=$0,r0=k0[Q0])}let p0=r0>=0?i[r0]:i[0],z0=-1,xt=1/0;for(let Q0=0;Q0<k0.length;Q0++){let P0=i[k0[Q0]];if(!P0.cut&&P0.bone!==p0.bone&&g(P0.bone,p0.bone)){let $0=$o(P0,G,S,X);$0<xt&&(xt=$0,z0=k0[Q0])}}let Zt=ft>=0&&Y0<Math.abs(L0)?i[ft].material:p0.material,Wt=Zt,Et=0;for(let Q0=0;Q0<s.length;Q0++){let P0=s[Q0];if(P0.bones&&!P0.bones.includes(p0.bone))continue;let $0=P0.soft??.003,ho=Ja(P0,G,S,X,P0.raise?2*$0:0),Rt=1-Ua(-$0,$0,ho);if(Rt<=0){Zt===Wt&&ho<$0+2.5*f&&(Wt=P0.material);continue}Zt===Wt&&(Et=0),P0.material===Wt&&Zt!==Wt?Et+=(1-Et)*Rt:P0.material===Zt?Et*=1-Rt:Rt>=Et&&(Et>.5&&(Zt=Wt),Wt=P0.material,Et=Rt)}Et<=.002&&(Et=0);let At=p0.bone,Ko=z0>=0?i[z0].bone:At,fo=a[Ko]===At?Ko:At,Do=Math.max(n?l[fo]*1.5:p0.k,.03),jo=z0>=0?Math.min(1,Math.max(0,(xt-L0)/Do)):1;E0[L*4]=At+16*Ko,E0[L*4+2]=.5*(1-jo*jo*(3-2*jo)),it[L]=Zt,A0[L]=Wt,f0[L]=Et}Nr(_0,it,A0,f0);for(let L=0;L<I0;L++)E0[L*4+1]=it[L]+16*A0[L],E0[L*4+3]=1-f0[L];return{positions:i0,normals:V0,indices:I0>65535?new Uint32Array(_0):new Uint16Array(_0),extra:E0,field:W}}function Nr(t,e,o,n){let c=(l,f)=>e[l]===f&&n[l]<.999||o[l]===f&&n[l]>.001,i=new Map,s=(l,f)=>{let h=l*256+f;i.set(h,(i.get(h)||0)+1)};for(let l=0;l<t.length;l+=3){let f=[];for(let h=0;h<3;h++){let u=t[l+h];[e[u],o[u]].forEach(d=>{c(u,d)&&!f.includes(d)&&f.push(d)})}if(f.length===2){let h=Math.min(f[0],f[1])*16+Math.max(f[0],f[1]);for(let u=0;u<3;u++)s(t[l+u],h)}}let r=new Map;i.forEach((l,f)=>{let h=Math.floor(f/256),u=f%256,d=u>>4,m=u&15;[e[h],o[h]].every(M=>!c(h,M)||M===d||M===m)&&l>(r.get(h)||[0])[0]&&r.set(h,[l,d,m])}),r.forEach(([,l,f],h)=>{let u=(o[h]===f?n[h]:0)+(e[h]===f?1-n[h]:0);e[h]=l,o[h]=f,n[h]=Math.min(1,u)});let a=(l,f)=>(n[f]>=.999||e[f]===e[l])&&(n[f]<=.001||o[f]===o[l]);for(let l=0;l<t.length;l+=3){let[f,h,u]=[t[l],t[l+1],t[l+2]];a(u,f)&&a(u,h)||(a(f,h)&&a(f,u)?(t[l]=h,t[l+1]=u,t[l+2]=f):a(h,f)&&a(h,u)&&(t[l]=u,t[l+1]=f,t[l+2]=h))}}function Gt(t){let e=t.reduce((s,r)=>s+r.positions.length/3,0),o=new(e>65535?Uint32Array:Uint16Array)(t.reduce((s,r)=>s+r.indices.length,0)),n=(s,r,a)=>{if(!t.some(h=>h[s]))return null;let l=new Float32Array(e*r).fill(a),f=0;return t.forEach(h=>{h[s]&&l.set(h[s],f*r),f+=h.positions.length/3}),l},c=0,i=0;return t.forEach(s=>{for(let r=0;r<s.indices.length;r++)o[i+r]=s.indices[r]+c;c+=s.positions.length/3,i+=s.indices.length}),{positions:n("positions",3,0),normals:n("normals",3,0),indices:o,extra:n("extra",t[0].extra.length/(t[0].positions.length/3),0),skin:n("skin",4,1),flow:n("flow",3,0),open:n("open",1,1)}}var Fe=.4,Xo=.02,ct=1024,_r=[[-.01,1,1.5,.14,.0034],[-.002,.6,1.2,.19,.0046],[.008,.32,.98,.23,.0056],[.034,.18,.8,.255,.0056],[.084,.26,.7,.225,.0048],[.142,.36,.64,.17,.0039],[.2,.42,.6,.115,.0031],[.252,.44,.56,.07,.0024]],Wa=.0025,Un=160;function Ur(t){let e=Ba(t),o=[],n=.004,c=new Uint16Array(Un*Un),i=[[],[],[],[]],s=0;function r([h,u,d,m,g,M,v,b]){let x=Math.max(3,Math.round(g/n)),w=[99,13,6.5,99][v],I=++s,A=v?B=>1-.97*B:B=>(.55+.45*Math.exp(-B*6))*(1-.72*B),T=w*(.7+.6*e()),H=e()<.5?1:-1,_=d;for(let B=0;B<x;B++){let q=B/x;_+=(M(q)-_)*.14+e.normal()*(v?.04:.006);let D=h+Math.sin(_)*n,K=u+Math.cos(_)*n,W=m*A(q),P=Math.floor((K+Xo)/Wa)*Un+Math.floor((D+Fe/2)/Wa),U=c[P];if(o.push(h,u,D,K,W,m*A((B+1)/x)),v>1&&U&&U!==I&&(U!==b||B>5))return;if(c[P]=c[P]||I,h=D,u=K,v&&v<3&&B>T){let $=H*(.75+.35*e()),j=_;i[v+1].push([h,u,_+$,W*(v===1?.46:.6),(v===1?.13:.06)*(.6+.8*e())*(1-.4*q),n0=>j+$*(1-.35*n0),v+1,I]),_-=H*.13,H=-H,T=B+w*(.7+.6*e())}}}r([0,-Xo,0,.0125,.37,h=>.05*Math.sin(h*5),0,0]);let a=o.slice(),l=h=>a[Math.min(a.length-6,6*Math.max(0,Math.round((h+Xo)/n)))];[1,-1].forEach(h=>{_r.forEach(([u,d,m,g,M])=>{let v=u+(h<0?.015:0)+.006*e(),b=.92+.16*e();i[1].push([l(v)+h*.002,v,h*d,M,g*(.92+.16*e()),x=>h*(d+(m*b-d)*x),1,1])})});let f=0;return i.forEach((h,u)=>{f=u===3?o.length/6:f;for(let d=0;d<h.length;d++)r(h[d])}),{strokes:new Float32Array(o),coarse:f}}var Jn=`
const float PIECE = ${Fe.toFixed(3)};
const float BELOW = ${Xo.toFixed(3)};
`,Jr=`${eo}
in vec2 vUv;
layout(location = 0) out vec4 outColor;
uniform float uHead;
${Jn}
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
`,Wr=`${eo}
layout(location = 0) in vec4 aEnds;
layout(location = 1) in vec2 aWidths;
out vec2 vPoint;
flat out vec4 vEnds;
flat out vec2 vWidths;
${Jn}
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
`,Kr=`${eo}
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
`,jr=`${eo}
in vec2 vUv;
layout(location = 0) out vec4 outColor;
uniform sampler2D uHeights;
${Jn}
float height(vec2 uv) {
  vec3 h = textureLod(uHeights, uv, 0.0).rgb;
  return (mix((h.r - 0.5), 0.0, 0.6 * h.b) + h.g) * 12.0;
}

void main() {
  vec2 e = 1.0 / vec2(${2*ct}.0, ${ct}.0);
  float texel = PIECE * 1000.0 / ${ct}.0;
  vec2 slope = vec2(height(vUv + vec2(e.x, 0.0)) - height(vUv - vec2(e.x, 0.0)), height(vUv + vec2(0.0, e.y)) - height(vUv - vec2(0.0, e.y))) / (2.0 * texel);
  vec3 h = textureLod(uHeights, vUv, 0.0).rgb;

  outColor = vec4(clamp(slope * 0.5 + 0.5, 0.0, 1.0), h.b, h.r);
}
`;function Ka(t,e=3){let{gl:o,caps:n}=t,{strokes:c,coarse:i}=Ur(e),s=oo(o,n.floatTargets?{width:2*ct,height:ct,internalFormat:o.RGBA16F,format:o.RGBA,type:o.HALF_FLOAT,filter:o.NEAREST}:{width:2*ct,height:ct,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,filter:o.NEAREST}),r=oo(o,{width:2*ct,height:ct,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,filter:o.LINEAR_MIPMAP_LINEAR}),a=[Qo(o,s),Qo(o,r)],l=to(o,o.ARRAY_BUFFER,c),f=Ia(o,[{buffer:l,location:0,size:4,stride:24,offset:0,divisor:1},{buffer:l,location:1,size:2,stride:24,offset:16,divisor:1}]),h=o.createVertexArray(),u=[Po(o,Ee,Jr),Po(o,Wr,Kr),Po(o,Ee,jr,{uHeights:15})].map(m=>be(o,m)),d=o.getExtension("EXT_texture_filter_anisotropic");return o.disable(o.DEPTH_TEST),o.disable(o.CULL_FACE),o.disable(o.BLEND),o.bindFramebuffer(o.FRAMEBUFFER,a[0]),[1,0].forEach((m,g)=>{o.viewport(g*ct,0,ct,ct),o.useProgram(u[0].program),o.uniform1f(u[0].uniforms.uHead,m),o.bindVertexArray(h),o.drawArrays(o.TRIANGLES,0,3)}),o.enable(o.BLEND),o.blendEquation(o.MAX),o.useProgram(u[1].program),o.bindVertexArray(f),[i,c.length/6].forEach((m,g)=>{o.viewport(g*ct,0,ct,ct),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,m)}),o.blendEquation(o.FUNC_ADD),o.disable(o.BLEND),o.viewport(0,0,2*ct,ct),o.bindFramebuffer(o.FRAMEBUFFER,a[1]),o.useProgram(u[2].program),o.activeTexture(o.TEXTURE15),o.bindTexture(o.TEXTURE_2D,s),o.bindVertexArray(h),o.drawArrays(o.TRIANGLES,0,3),o.bindTexture(o.TEXTURE_2D,r),o.generateMipmap(o.TEXTURE_2D),d&&o.texParameterf(o.TEXTURE_2D,d.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,o.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),o.bindTexture(o.TEXTURE_2D,null),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindVertexArray(null),a.forEach(m=>o.deleteFramebuffer(m)),u.forEach(m=>o.deleteProgram(m.program)),o.deleteVertexArray(f),o.deleteVertexArray(h),o.deleteBuffer(l),o.deleteTexture(s),o.enable(o.DEPTH_TEST),o.enable(o.CULL_FACE),r}var al=2*Math.PI,uo=[0,.131,0],oe=.117,Kn=1.07,te=.2,jn=[[.02,.245,.085,.066],[-.07,.19,.095,.062],[.075,.175,.09,.066],[0,.16,.085,.074],[-.05,.255,0,.092],[.075,.235,-.02,.098],[-.01,.215,-.075,.118]],mo=(t,e,o)=>{let n=Math.min(1,Math.max(0,(o-t)/(e-t)));return n*n*(3-2*n)},Zo=(t,e,o=1)=>[t[0]+e[0]*o,t[1]+e[1]*o,t[2]+e[2]*o],ke=t=>{let e=Math.hypot(t[0],t[1],t[2])||1;return[t[0]/e,t[1]/e,t[2]/e]},ja=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],Vr=([t,e,o])=>.075*(Math.sin(t*7+1.3)*Math.sin(e*6+.4)+.6*Math.sin(o*11+e*9));function Qa({long:t,wide:e,at:o,roll:n=null,frill:c=[.05,.006],material:i,code:s,seed:r,mirrored:a=!1,cells:l=34}){let f=.55*t,h=Math.min(1,.36/t,.19/e),u=(w,I,A)=>{let T=Math.max(0,-I),H=1+.03*g0(A*2.6+r,r,0)+.018*g0(A*8+r,r,4);return[e*w*(1-.3*T*T)*H,(I>0?t-f:f)*I*(I>0?H:1)]},d=(w,I,A,T)=>{let _=ke(Zo(o(w+.001,I),o(w-.001,I),-1)),B=ke(Zo(o(w,I+.001),o(w,I-.001),-1));return[o(w,I),ke(ja(_,B)),ke([0,1,2].map(q=>_[q]*A+B[q]*T))]},m=[],g=[];for(let w=0;w<=l;w++)for(let I=0;I<=l;I++){let[A,T]=[2*I/l-1,2*w/l-1],H=A*Math.sqrt(1-T*T/2),_=T*Math.sqrt(1-A*A/2),B=Math.hypot(H,_),q=B*(1+.32*(1-B)),[D,K]=B>1e-6?[H/B,_/B]:[0,1],W=Math.atan2(D,K),[P,U]=u(D,K,W),$=Math.hypot(P,U)||1,[j,n0]=[P/$,U/$],l0=(1-q)*$,u0=P*q,w0=f+U*q,_0=mo(.12,.45,w0/t),b0=0;n&&(b0=Math.max(0,n[0]*(1+n[2]*g0(W*1.9+r,r*1.7,3))*_0*(n[3]?mo(-.2,.5,n[3]*D):1)-l0));let[I0,i0,V0]=d(u0-j*b0,w0-n0*b0,j,n0);if(b0>0){let E0=b0/n[1];I0=Zo(Zo(I0,V0,Math.sin(E0)*n[1]),i0,(1-Math.cos(E0))*n[1]),i0=Zo([i0[0]*Math.cos(E0),i0[1]*Math.cos(E0),i0[2]*Math.cos(E0)],V0,-Math.sin(E0))}I0=Zo(I0,i0,Math.pow(1-mo(0,c[0],l0),1.5)*c[1]*_0*(Math.sin(W*11+r*2.1)+.8*g0(W*5.5,r,9)+.45*Math.sin(W*27+r))),m.push(...I0),g.push((a?-u0:u0)*h/Fe+.5,(w0*h+Xo)/Fe,l0,s)}let M=[],v=l+1;for(let w=0;w<l;w++)for(let I=0;I<l;I++){let A=w*v+I;M.push(A,A+1,A+v+1,A,A+v+1,A+v)}let b=new Float32Array(m.length);for(let w=0;w<m.length;w+=3)b.set(Wn(m[w],m[w+1],m[w+2]),w),b[w+1]=b[w+1]>.01?b[w+1]:.01*Math.exp((b[w+1]-.01)/.01);let x=new Float32Array(b.length);for(let w=0;w<M.length;w+=3){let[I,A,T]=[M[w]*3,M[w+1]*3,M[w+2]*3],H=ja([0,1,2].map(_=>b[A+_]-b[I+_]),[0,1,2].map(_=>b[T+_]-b[I+_]));[I,A,T].forEach(_=>H.forEach((B,q)=>{x[_+q]+=B}))}for(let w=0;w<x.length;w+=3)x.set(ke(x.subarray(w,w+3)),w);return Ze({positions:b,normals:x,indices:M,skin:new Float32Array(g)},1,i)}function Wn(t,e,o){let[n,c]=[Math.sin(te),Math.cos(te)];return[t,uo[1]+(e-uo[1])*c+o*n,o*c-(e-uo[1])*n]}function Ze(t,e,o){let n=t.positions.length/3,c=new Float32Array(n*4);for(let i=0;i<n;i++)c.set([e*17,o*17,0,1],i*4);return{...t,extra:c}}var $a=t=>Math.pow(t.reduce((e,o)=>e+Math.pow(Math.abs(o),2.35),0),-1/2.35);function Va(t,e,o,n,c){let[i,s]=[Math.sin(t),Math.cos(t)];return Qa({long:o,wide:n,at:(a,l)=>{let f=.18+l/oe,h=a/oe,u=[Math.sin(f)*i,-Math.cos(f),Math.sin(f)*s],d=[Math.cos(h)*u[0]+Math.sin(h)*s,Math.cos(h)*u[1],Math.cos(h)*u[2]-Math.sin(h)*i],m=.0036*e+.0045*mo(.02,.16,a)-.002*mo(.04,.16,-a)+.003*mo(.2,.31,l)+.0045*g0(d[0]*2.3+c,d[1]*2.3,d[2]*2.3),g=(oe-.012)*$a(d)+m;return[uo[0]+d[0]*g,uo[1]+d[1]*g*Kn,uo[2]+d[2]*g]},roll:[.009,.007,.8],frill:[.02,.0015],material:0,code:e,seed:c,mirrored:e%2>0})}function Ce(t,e,{long:o=.34,wide:n=.17,hug:c=.1,...i}){let s=[],r=0;for(let l=0;l<=80;l++){let f=l/80*(e.length-1),h=Math.min(e.length-2,Math.floor(f)),u=f-h,d=[e[Math.max(0,h-1)],e[h],e[h+1],e[Math.min(e.length-1,h+2)]],m=[0,1].map(g=>.5*(2*d[1][g]+(d[2][g]-d[0][g])*u+(2*d[0][g]-5*d[1][g]+4*d[2][g]-d[3][g])*u*u+(3*d[1][g]-d[0][g]-3*d[2][g]+d[3][g])*u*u*u));r+=l?Math.hypot(m[0]-s[l-1][1],m[1]-s[l-1][2]):0,s.push([r,...m])}return Qa({long:o,wide:n,at:(l,f)=>{let h=Math.max(0,f/o*r),u=1;for(;u<80&&s[u][0]<h;)u+=1;let[d,m]=[s[u-1],s[u]],g=(h-d[0])/(m[0]-d[0]),M=d[1]+(m[1]-d[1])*g,v=d[2]+(m[2]-d[2])*g,b=t+l/Math.max(.085,M),x=M*(1-c*(l/n)*(l/n))+.011*g0(l*13+i.seed,f*13,i.seed*3)+.0055*g0(l*31,f*24+i.seed,5);return[Math.sin(b)*x,v-.03*mo(0,1,Math.abs(l)/n)*mo(.05,.2,v)+.004,Math.cos(b)*x]},material:1,...i})}var Yr=.009;function Ya(t,e){let o=Qt(e,Yr),[n,c]=[1,-1].map(i=>ao(t,o,{face:i,ground:0}));return new Float32Array(n.length*3).map((i,s)=>{var r;return((r=[n,c,null][s%3])==null?void 0:r[Math.floor(s/3)])??0})}function Qr(){let t=Ot(oe-.0125,40,24);for(let s=0;s<t.positions.length;s+=3){let r=$a([0,1,2].map(a=>t.positions[s+a]/(oe-.0125)));t.positions.set(Wn(t.positions[s]*r,uo[1]+t.positions[s+1]*r*Kn,t.positions[s+2]*r),s)}let e=Gt([Ze({...t,skin:new Float32Array(t.positions.length/3*4).map((s,r)=>[.62,.55,1,0][r%4])},1,0),...[2.75,-1.35,1.1,-2.7].map((s,r)=>Va(s,r,.35,.165,r*3.7+1)),Va(-.5,4,.31,.142,7.7)]),o=Gt([Ce(-2.65,[[.018,.02],[.088,.022],[.14,.062],[.165,.125],[.169,.192],[.156,.256],[.124,.31],[.084,.34]],{long:.45,wide:.185,hug:0,frill:[.045,.0052],code:5,seed:1.3,cells:50}),Ce(1.95,[[.018,.02],[.084,.026],[.128,.07],[.142,.13],[.14,.2],[.128,.265],[.108,.31]],{long:.38,wide:.205,roll:[.08,.017,.35,-1],frill:[.04,.004],code:6,seed:4.1,mirrored:!0,cells:50}),Ce(2.95,[[.018,.02],[.085,.004],[.15,.048],[.178,.12],[.187,.19],[.205,.24]],{long:.33,wide:.18,roll:[.022,.012,1],frill:[.045,.007],code:7,seed:8.6,cells:42}),Ce(-1.6,[[.018,.02],[.08,.004],[.121,.034],[.136,.08],[.141,.125]],{long:.21,wide:.125,hug:.04,roll:[.013,.008,1],frill:[.03,.004],code:8,seed:2.2,mirrored:!0}),Ce(1.62,[[.018,.02],[.08,0],[.12,.018],[.136,.045],[.144,.065]],{long:.185,wide:.14,hug:.02,roll:[.012,.008,1],frill:[.03,.005],code:9,seed:5.9})]);e.flow=Ya(e,[o]),o.flow=Ya(o,[o,e]);let n=jn.map(([s,r,a,l],f)=>{let h=Ot(1,26,16),u=h.positions.length/3,d=new Float32Array(u*4);for(let m=0;m<u;m++){let g=h.positions.subarray(m*3,m*3+3),M=l*(1+Vr(g));d.set([f,0,0,20],m*4),h.normals.set([-g[0],-g[1],-g[2]],m*3),h.positions.set([s+g[0]*M,r+g[1]*M,a+g[2]*M],m*3)}for(let m=0;m<h.indices.length;m+=3)[h.indices[m],h.indices[m+1]]=[h.indices[m+1],h.indices[m]];return Ze({...h,skin:d,flow:new Float32Array(u*3).fill(1)},2,2)}),c=Vt([[0,.004],[.018,.003],[.022,.008],[.026,.03],[.03,.05],[0,.06]],20,.8),i=c.positions.length/3;for(let s=0;s<i*3;s+=3)c.positions.set(Wn(...c.positions.subarray(s,s+3)),s);return Gt([e,o,...n,Ze({...c,skin:new Float32Array(i*4),flow:new Float32Array(i*3).fill(1)},1,3)])}var $r=`
uniform sampler2D uLeaf;

const vec4 BITE[${Yt}] = vec4[](${jn.map(t=>`vec4(${t.map(e=>e.toFixed(4)).join(", ")})`).join(", ")});
const vec3 HEAD = vec3(${uo.map(t=>t.toFixed(4)).join(", ")});

float torn(vec3 d) {
  return 0.075 * (sin(d.x * 7.0 + 1.3) * sin(d.y * 6.0 + 0.4) + 0.6 * sin(d.z * 11.0 + d.y * 9.0));
}

// How far a point is outside the bites taken so far (negative within one), but for bite 'but'; the bites cut a leaf that
// stands off the head as if they were larger.
float bitten(vec3 p, float grown, int but) {
  float taken = uColor[15].r;
  float d = 1.0;

  for (int k = 0; k < ${Yt}; k++) {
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
    vec3 q = (vLocal - HEAD) / vec3(1.0, ${Kn.toFixed(3)}, 1.0);
    float r = length(q);

    if (vSkin.x >= taken || r > ${(oe-.006).toFixed(4)} || bitten(vLocal, 1.0, int(vSkin.x + 0.5)) < 0.0) {
      discard;
    }

    // Layer on layer of leaves, pale green outside and cream within, wavy, with a gap here and there, round the stalk,
    // which is white and sends out a rib into the leaves.
    vec3 up = vec3(0.0, ${Math.cos(te).toFixed(4)}, ${(-Math.sin(te)).toFixed(4)});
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
    float cut = 1.0 - smoothstep(0.012, 0.016, dot(vLocal - HEAD, vec3(0.0, ${Math.cos(te).toFixed(4)}, ${(-Math.sin(te)).toFixed(4)})) + HEAD.y);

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
`,tn={bites:jn.map(([t,e,o])=>[t,e,o]),create(t){let{gl:e}=t,o=null,n=dt(t,Qr(),{twoSided:!0,skin:$r,coat:!0,samplers:{uLeaf:10},bind(){e.activeTexture(e.TEXTURE10),e.bindTexture(e.TEXTURE_2D,o)}}),{draw:c,gpu:i,scale:s}=n,r=[1,1,1],a=0;return n.skeleton([[1,0,[0,0,0]],[2,1,[0,0,0]]]),n.scale=(l,f,h)=>{r.splice(0,3,l,f,h),s(l,f,h)},n.gpu=()=>{i(),o=Ka(t)},n.bite=(l,f=0)=>{a=l,n.material(15,{color:[l,Math.cos(f),Math.sin(f)]}),n.pose(2,0,f,0)},n.draw=l=>{if(l==="shadow"&&a>0){let f=a/Yt;s(r[0]*(1-.3*f),r[1]*(1-.66*f),r[2]*(1-.3*f)),c(l),s(...r)}else c(l)},n.bite(0),n},dress(t,e){let o=e?.9:1;t.material(0,{color:[o,o,o],roughness:.36}),t.material(1,{color:[o,o,o],roughness:.45}),t.material(2,{color:[o,o,o],roughness:.42}),t.material(3,{color:[.62*o,.72*o,.36*o],roughness:.6})}};var Mt=Ot(1,22,14),Za=(t,e)=>Vt([[0,0],[t,0],[0,e]],16,1);var O=(t,e,o)=>[Xa(t,1,e),Xa(t,-1,o)];function Xa(t,e,o){let n=i=>[i[0]*e,i[1],i[2]],c={...t,bone:o??t.bone};return t.at&&(c.at=n(t.at),c.turn=t.turn?[t.turn[0],t.turn[1]*e,t.turn[2]*e]:void 0),t.a&&(c.a=n(t.a),c.b=n(t.b)),c}var z=(t,e,o,n,c,i)=>({kind:"ellipsoid",at:t,r:e,k:o,bone:n,material:c,turn:i}),V=(t,e,o,n,c,i)=>({kind:"cone",a:t,b:e,r:o,k:n,bone:c,material:i}),on=(t,e,o,n,c,i,s)=>({kind:"box",at:t,r:e,round:o,k:n,bone:c,material:i,turn:s}),B0=t=>({...t,cut:!0}),po=t=>({...t,layer:2}),ts=(t,e)=>({...t,...e});var Q=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],t0=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],Dt=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],Z0=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],U0=t=>t0(t,1/(Math.hypot(...t)||1)),Y=(t,e,o)=>[t[0]+(e[0]-t[0])*o,t[1]+(e[1]-t[1])*o,t[2]+(e[2]-t[2])*o],en=t=>[-t[0],t[1],t[2]],kt=t=>Math.min(1,Math.max(0,t)),C=(t,e,o)=>{let n=kt((o-t)/(e-t));return n*n*(3-2*n)},nn=t=>Ft(t.map(([e,o,[n,c]])=>[e,o,[n,c,0,1]])),Ie=1.8;function ee([t,e,o],n,c){let i=[n-t*t*n,-e*t*n,-o*t*n],s=Math.hypot(...i),[r,a,l]=i.map(d=>d/s),f=[(e*l-o*a)*n,(o*r-t*l)*n,(t*a-e*r)*n],h=Math.cos(c),u=Math.sin(c);return[[t,e,o],[r*h+f[0]*u,a*h+f[1]*u,l*h+f[2]*u],[f[0]*h-r*u,f[1]*h-a*u,f[2]*h-l*u]]}function ne(t,e,o,n,c,i,s){let r=Ot(1,36,24),a=r.positions.length/3,[l,f,h]=ee(o,n,c),u=new Float32Array(a*3),d=new Float32Array(a*3),m=new Float32Array(a*4),g=new Float32Array(a*4);for(let M=0;M<a;M++){let v=r.positions.subarray(M*3,M*3+3),b=B=>v[0]*B[0]+v[1]*B[1]+v[2]*B[2],[x,w,I]=[b(f),b(h),b(l)],A=Math.max(0,1-(x*x+w*w)/.5)*(I>0?1:0),T=1+.09*A,H=[0,1,2].map(B=>v[B]+(v[B]-l[B]*I)*.45*Math.min(1,A*3)),_=Math.hypot(...H);m.set([x,w,I,0],M*4),g.set([i,s,0,1],M*4),d.set(H.map(B=>B/_),M*3),u.set([t[0]+v[0]*e*T,t[1]+v[1]*e*T,t[2]+v[2]*e*T],M*3)}return{positions:u,normals:d,indices:r.indices,extra:g,skin:m}}function ae(t,e,o,n,c,{outer:i,inner:s,upper:r,lower:a,rows:l},f,h=null){let[d,m,g]=ee(o,n,c),M=[],v=new Float32Array(49*l.length*3),b=[];for(let I=0;I<=48;I++){let A=Math.cos(I/48*2*Math.PI),T=Math.sin(I/48*2*Math.PI),H=A>0?i*A:s*A,_=(T>0?r:-a)*(1-Math.abs(A)**Ie),B=[H/(i*s),_/(r*a)+T*.001],q=Math.hypot(...B)||1;l.forEach(([D,K],W)=>{let P=H+B[0]/q*D,U=_+B[1]/q*D,$=Math.sqrt(Math.max(e*e-P*P-U*U,e*e*(P<0?.3:.02)))+K,j=[t[0]+m[0]*P+g[0]*U+d[0]*$,t[1]+m[1]*P+g[1]*U+d[1]*$,t[2]+m[2]*P+g[2]*U+d[2]*$];M.push(...h?h(j,W):j)})}let x=l.length,w=I=>[M[I*3],M[I*3+1],M[I*3+2]];for(let I=0;I<48;I++)for(let A=0;A<x-1;A++){let[T,H,_,B]=[I*x+A,I*x+A+1,(I+1)*x+A+1,(I+1)*x+A];[n>0?[T,H,_]:[T,_,H],n>0?[T,_,B]:[T,B,_]].forEach(q=>{let[D,K,W]=q.map(w),P=[K[0]-D[0],K[1]-D[1],K[2]-D[2]],U=[W[0]-D[0],W[1]-D[1],W[2]-D[2]],$=[P[1]*U[2]-P[2]*U[1],P[2]*U[0]-P[0]*U[2],P[0]*U[1]-P[1]*U[0]];b.push(...q),q.forEach(j=>$.forEach((n0,l0)=>{v[j*3+l0]+=n0}))})}for(let I=0;I<x;I++)for(let A=0;A<3;A++){let T=v[I*3+A]+v[(48*x+I)*3+A];v[I*3+A]=T,v[(48*x+I)*3+A]=T}for(let I=0;I<v.length;I+=3){let A=Math.hypot(v[I],v[I+1],v[I+2])||1;v[I]/=A,v[I+1]/=A,v[I+2]/=A}return{positions:new Float32Array(M),normals:v,indices:new Uint16Array(b),extra:new Float32Array(M.length/3*4).map((I,A)=>[f,l[(A>>2)%x][2],0,1][A%4]),skin:null}}var q0={length:1.7,beam:.55,sheer:.17,rise:.12,keel:-.24,rocker:.25,thickness:.025,floor:-.143},O0={seat:.5,oarlocks:.8,near:1.25,cabbage:.12,cargo:1,lift:.1};function se(t){return q0.beam*Math.max(0,1-Math.abs(t)**2.4)**.62}function Ho(t,e,o){let{length:n,sheer:c,rise:i,keel:s,rocker:r}=q0,a=Math.max(0,se(t)-o),l=c+i*t*t,f=s*(1-r*t*t)+o;return[n*t,l-(l-f)*Math.sin(e)**1.5,a*Math.cos(e)]}function Xr(t){return Math.max(0,se(t/q0.length)-q0.thickness)}function an(t,e){let o=O0.oarlocks/q0.length;return[e*O0.oarlocks,q0.sheer+q0.rise*o*o+O0.lift,t*se(o)]}function Zr(t,e){let{sheer:o,rise:n,keel:c,rocker:i,thickness:s}=q0,r=o+n*t*t,a=(r-e)/(r-c*(1-i*t*t)-s);return a>=1?0:Math.max(0,se(t)-s)*Math.cos(Math.asin(Math.max(0,a)**(1/1.5)))}function t1(){let t=sn(),e=40,o=[];for(let n=0;n<=e;n++){let c=-1.4+2.8*n/e,i=Zr(c/q0.length,q0.floor)*.97,s=q0.floor,r=q0.floor-.012;o.push([t.vertex([c,s,i],[0,1,0]),t.vertex([c,s,-i],[0,1,0]),t.vertex([c,s,i],[0,0,1]),t.vertex([c,r,i],[0,0,1]),t.vertex([c,s,-i],[0,0,-1]),t.vertex([c,r,-i],[0,0,-1])])}for(let n=0;n<e;n++){let[c,i]=[o[n],o[n+1]];t.quad(c[0],i[0],i[1],c[1],[0,1,0]),t.quad(c[2],i[2],i[3],c[3],[0,0,1]),t.quad(c[4],i[4],i[5],c[5],[0,0,-1])}return t.geometry()}function sn(){let t=[],e=[],o=[];return{vertex(n,c){return t.push(n[0],n[1],n[2]),e.push(c[0],c[1],c[2]),t.length/3-1},quad(n,c,i,s,r){let a=g=>[t[g*3],t[g*3+1],t[g*3+2]],[l,f,h]=[a(n),a(c),a(i)],u=[f[0]-l[0],f[1]-l[1],f[2]-l[2]],d=[h[0]-l[0],h[1]-l[1],h[2]-l[2]],m=[u[1]*d[2]-u[2]*d[1],u[2]*d[0]-u[0]*d[2],u[0]*d[1]-u[1]*d[0]];m[0]*r[0]+m[1]*r[1]+m[2]*r[2]>=0?o.push(n,c,i,n,i,s):o.push(n,i,c,n,s,i)},geometry(){return{positions:new Float32Array(t),normals:new Float32Array(e),indices:t.length/3>65535?new Uint32Array(o):new Uint16Array(o),extra:null}}}}function os(t,e){let c=sn(),i=[],s=.001;for(let r=0;r<=56;r++){let a=-1+2*r/56,l=[];for(let f=0;f<=18;f++){let h=Math.PI*f/18,u=Ho(a,h,t),d=Ho(Math.min(1,a+s),h,t).map((x,w)=>x-Ho(Math.max(-1,a-s),h,t)[w]),m=Ho(a,h+s,t).map((x,w)=>x-Ho(a,h-s,t)[w]),g=[m[1]*d[2]-m[2]*d[1],m[2]*d[0]-m[0]*d[2],m[0]*d[1]-m[1]*d[0]],M=(q0.sheer+q0.keel)/2,v=[0,u[1]-M,u[2]],b=Math.hypot(...g)||1;g=g.map(x=>x/b),g[1]*v[1]+g[2]*v[2]<0===e&&(g=g.map(x=>-x)),l.push({index:c.vertex(u,g),n:g})}i.push(l)}for(let r=0;r<56;r++)for(let a=0;a<18;a++){let l=i[r][a],f=l.n;c.quad(l.index,i[r+1][a].index,i[r+1][a+1].index,i[r][a+1].index,f)}return c.geometry()}function o1(){let e=sn();return[0,Math.PI].forEach(o=>{let n=null;for(let c=0;c<=56;c++){let i=-1+2*c/56,s=e.vertex(Ho(i,o,0),[0,1,0]),r=e.vertex(Ho(i,o,q0.thickness),[0,1,0]);n&&e.quad(n[0],s,r,n[1],[0,1,0]),n=[s,r]}}),e.geometry()}var Vn={mesh(){let{length:t,sheer:e,rise:o,keel:n,rocker:c}=q0,i=l=>{let f=[];for(let h=0;h<=24;h++){let u=-.96+1.92*h/24;f.push([t*u,e+o*u*u+.012,l*(se(u)+.008)])}return st(f,f.map(()=>.016),8)},s=l=>{let f=Xr(l)*.92;return[za(.11,.016,f,.012,2),{at:[l,q0.floor+.285,0]},[0,1]]},r=[[os(0,!0),{},[0,0]],[os(q0.thickness,!1),{},[0,1]],[o1(),{},[0,3]],[i(1),{},[0,3]],[i(-1),{},[0,3]],[t1(),{},[0,2]],s(O0.seat),s(-O0.seat)];[-1,1].forEach(l=>{r.push([st([[l*t,n*(1-c),0],[l*(t+.025),e+o+.035,0]],[.024,.02],8),{},[0,3]])});let a=[];for(let l=0;l<=16;l++){let f=-.97+1.94*l/16;a.push([t*f,n*(1-c*f*f)-.01,0])}return r.push([st(a,a.map(()=>.02),6),{},[0,3]]),[-1,1].forEach(l=>[-1,1].forEach(f=>{let[h,u,d]=an(f,l);r.push([st([[h,u-O0.lift,d],[h,u-.008,d]],[.012,.012],6),{},[0,4]],[Sa(.024,.006,16,6),{at:[h,u,d],turn:[0,0,Math.PI/2]},[0,4]])})),Ft(r)},lid(){let e=sn(),o=null;for(let n=0;n<=56;n++){let c=-1+2*n/56,i=q0.sheer+q0.rise*c*c-.012,s=Math.max(0,se(c)-q0.thickness),r=e.vertex([q0.length*c,i,s],[0,1,0]),a=e.vertex([q0.length*c,i,-s],[0,1,0]);o&&e.quad(o[0],r,a,o[1],[0,1,0]),o=[r,a]}return Ft([[e.geometry(),{},[0,0]]])}},es={mesh(){return Ft([[st([[0,0,-.74],[0,0,-.6]],[.02,.02],10),{},[0,1]],[st([[0,0,-.6],[0,0,.3],[0,0,1.22]],[.022,.024,.019],10),{},[0,0]],[st([[0,0,-.06],[0,0,.09]],[.028,.028],10),{},[0,1]],[Mt,{at:[0,0,1.43],scale:[.01,.078,.25]},[0,0]]])}},Yn={joints:{tail:[0,0,-.07,0,1,0]},mesh(){let e=[[Vt([[0,-.085],[.012,-.075],[.026,-.045],[.032,-.005],[.028,.035],[.017,.065],[0,.085]],18,1.2),{scale:[.72,1,1],turn:[Math.PI/2,0,0]},[0,0]],[Mt,{at:[0,-.011,.004],scale:[.02,.02,.064]},[0,1]],[Mt,{at:[0,.017,-.098],scale:[.004,.028,.017],turn:[.65,0,0]},[1,2]],[Mt,{at:[0,-.017,-.098],scale:[.004,.028,.017],turn:[-.65,0,0]},[1,2]],[Mt,{at:[0,.031,-.004],scale:[.003,.016,.03],turn:[-.35,0,0]},[0,2]]];return[1,-1].forEach(o=>{e.push([Mt,{at:[.021*o,-.012,.028],scale:[.013,.003,.016],turn:[0,0,.5*o]},[0,2]],[Mt,{at:[.0175*o,.007,.052],scale:.0058},[0,3]])}),Ft(e)}};function ns({stones:t=[],cattails:e=[],bushes:o=[],flowers:n=[]}){let c=Ot(1,14,9),i=Ot(1,16,10),s=Ot(1,6,4),r=[];return t.forEach(([a,l,f,h,u,d,m,g])=>{r.push([c,{at:[a,l,f],scale:[h,u,d],turn:[.25*Math.sin(m*3),m,.2*Math.cos(m*5)]},[0,g?1:0]])}),e.forEach(([a,l,f,h,u,d])=>{let m=Math.sin(d)*u,g=Math.cos(d)*u,M=v=>[a+m*v*v,l+h*v,f+g*v*v];r.push([st([M(0),M(.45),M(.8),M(1.08)],[.004,.0035,.003,.001],6),{},[0,2]],[st([M(.76),M(.95)],[.0095,.0095],8),{},[0,3]]);for(let v=0;v<2;v++){let b=d+(v?2.2:-1.9),x=je(h*(.75+.15*v),.011,.75,-.3,0,7,2).sheet;r.push([x,{at:[a,l,f],turn:[0,b,0]},[0,2]])}}),o.forEach(([a,l,f,h])=>{[[0,.55,0,.62],[.45,.4,.15,.48],[-.42,.42,.1,.5],[.1,.36,.45,.46],[-.15,.4,-.4,.5],[.25,.86,-.05,.42],[-.22,.8,.15,.4]].forEach(([u,d,m,g],M)=>{r.push([i,{at:[a+u*h,l+d*h,f+m*h],scale:g*h},[0,M%3===1?5:4]])})}),n.forEach(([a,l,f,h,u])=>{r.push([st([[a,l,f],[a,l+h,f]],[.0022,.0018],4),{},[0,2]]);for(let d=0;d<5;d++){let m=d/5*2*Math.PI;r.push([s,{at:[a+Math.sin(m)*.009,l+h+.002,f+Math.cos(m)*.009],scale:[.0072,.002,.0044],turn:[0,m-Math.PI/2,0]},[0,u?7:6]])}r.push([s,{at:[a,l+h+.003,f],scale:[.0048,.003,.0048]},[0,u?3:7]])}),Ft(r)}function as(t){let e=Ot(1,18,12),o=[];return t.forEach(([n,c,i,s,r,a],l)=>{let f=Math.sin(a)*r,h=Math.cos(a)*r,u=g=>[n+f*g*g,c+s*.6*g,i+h*g*g],d=u(1);o.push([st([u(0),u(.35),u(.7),u(1)],[s*.045,s*.034,s*.026,s*.018],10),{},[0,0]],[st([[n,c-.03,i],[n,c+s*.07,i]],[s*.075,s*.046],10),{},[0,0]]);for(let g=0;g<4;g++){let M=a+g*1.7+l*.9,v=u(.5+.13*g),b=s*(.2+.04*(g%2)),x=[v[0]+Math.sin(M)*b,v[1]+s*.16,v[2]+Math.cos(M)*b],w=[(v[0]+x[0])/2,(v[1]+x[1])/2+s*.02,(v[2]+x[2])/2];o.push([st([v,w,x],[s*.016,s*.012,s*.007],6),{},[0,0]])}[[0,.16,0,.3],[.22,.1,.06,.24],[-.2,.12,.1,.25],[.05,.12,.22,.24],[-.06,.1,-.22,.25],[.16,.28,-.1,.2],[-.14,.3,-.04,.2],[.02,.36,.08,.18],[.3,-.04,-.14,.17],[-.3,-.02,.18,.17],[.12,-.05,.3,.16]].forEach(([g,M,v,b],x)=>{let w=a+l,I=g*Math.cos(w)+v*Math.sin(w),A=-g*Math.sin(w)+v*Math.cos(w);o.push([e,{at:[d[0]+I*s,d[1]+M*s,d[2]+A*s],scale:[b*s,b*s*.82,b*s]},[0,x%3===1?2:1]])})}),Ft(o)}function ss(){let o=[0,.012,0],n=[0,1,0],c=[];for(let f=0;f<=30;f++){let h=.275+f/30*(2*Math.PI-.55),u=Math.sin(h),d=Math.cos(h);o.push(u*.86,.008,d*.86,u,.05,d),n.push(0,1,0,-u*.35,.94,-d*.35)}for(let f=0;f<30;f++){let h=1+f*2,u=h+2;c.push(0,h,u,h,h+1,u,u,h+1,u+1)}let i={positions:new Float32Array(o),normals:new Float32Array(n),indices:new Uint16Array(c)},s=je(.42,.13,-.45,-.25,0,4,3).sheet,r=je(.34,.11,-.5,-.25,0,4,3).sheet,a=[.12,.03,-.16],l=[[i,{},[0,0]],[Mt,{at:[a[0],.09,a[2]],scale:[.08,.06,.08]},[2,0]]];for(let f=0;f<8;f++)l.push([s,{at:a,turn:[1.05,f/8*2*Math.PI,0]},[1,0]]);for(let f=0;f<6;f++)l.push([r,{at:a,turn:[.5,f/6*2*Math.PI+.4,0]},[1,0]]);return Ft(l)}var rn=4,ze=24,e1=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aRoot;
layout(location = 4) in vec4 aSkin;
layout(location = 5) in vec4 aFlow;
layout(location = 6) in vec4 aLight;
layout(location = 7) in vec4 aDark;
layout(location = 8) in vec4 aHang;
${La}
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
`,n1=`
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
`;function a1(){let t=[],e=[];for(let o=0;o<=rn;o++)if(t.push(-1,o/rn,0,1,o/rn,0),o<rn){let n=o*2;e.push(n,n+1,n+2,n+1,n+3,n+2)}return{positions:new Float32Array(t),normals:new Float32Array(t.length),indices:new Uint16Array(e),extra:null}}function s1(t){let e=t;return()=>{e=e+1831565813|0;let o=Math.imul(e^e>>>15,1|e);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}var Qn=(t,e)=>{let o=Math.round(t.extra[e*4]);return{bones:o,bone:t.extra[e*4+2]>.5?o>>4:o&15,weight:t.extra[e*4+2],material:Math.round(t.extra[e*4+1])&15}},$n=(t,e)=>{let o=$e(e,t.map(n=>Math.min(.94,n/2.6)));return t.map((n,c)=>n*o[c])};function cn(t,e){let o=t.positions.length/3,{positions:n,normals:c}=t,i=t.skin;t.skin=new Float32Array(o*4),t.flow=new Float32Array(o*3);for(let s=0;s<o;s++){let{bone:r,material:a}=Qn(t,s),l=e([n[s*3],n[s*3+1],n[s*3+2]],[c[s*3],c[s*3+1],c[s*3+2]],r,a);t.skin.set(l?l.skin:i?i.subarray(s*4,s*4+4):[1,1,1,0],s*4),t.open&&l&&t.skin.set($n(l.skin.slice(0,3),t.open[s]),s*4),t.flow.set(l?l.flow:[0,0,0],s*3)}return t}function re(t,e,o,n=1){let c=s1(n),{positions:i,normals:s,indices:r}=t,a=r.length/3,l=new Float64Array(a+1),f=(A,T,H)=>[0,1,2].map(_=>A[r[T*3]*3+_]*H[0]+A[r[T*3+1]*3+_]*H[1]+A[r[T*3+2]*3+_]*H[2]),h=(A,T)=>{let H=f(s,A,T),_=Math.hypot(...H)||1;return H.map(B=>B/_)},u=[1/3,1/3,1/3];for(let A=0;A<a;A++){let[T,H,_]=[r[A*3]*3,r[A*3+1]*3,r[A*3+2]*3],B=[i[H]-i[T],i[H+1]-i[T+1],i[H+2]-i[T+2]],q=[i[_]-i[T],i[_+1]-i[T+1],i[_+2]-i[T+2]],D=Math.hypot(B[1]*q[2]-B[2]*q[1],B[2]*q[0]-B[0]*q[2],B[0]*q[1]-B[1]*q[0])/2,{bone:K,material:W}=Qn(t,r[A*3]),P=D>0?e(f(i,A,u),h(A,u),K,W):null;l[A+1]=l[A]+(P?D*P.density:0)}let d=[];for(let A=0,T=0;A<o;A++){let H=(A+c())/o*l[a];for(;T<a-1&&l[T+1]<H;)T+=1;let _=Math.sqrt(c()),B=c(),q=[1-_,_*(1-B),_*B],D=r[T*3+(q[0]>q[1]&&q[0]>q[2]?0:q[1]>q[2]?1:2)],{bones:K,bone:W,weight:P,material:U}=Qn(t,D),$=f(i,T,q),j=h(T,q),n0=e($,j,W,U);if(n0&&t.open){let l0=q[0]*t.open[r[T*3]]+q[1]*t.open[r[T*3+1]]+q[2]*t.open[r[T*3+2]];n0.light=$n(n0.light,l0),n0.dark=$n(n0.dark,l0)}n0&&d.push({place:$,out:j,s:n0,bones:K,weight:P,under:c()<n0.under})}for(let A=d.length-1;A>0;A--){let T=Math.floor(c()*(A+1));[d[A],d[T]]=[d[T],d[A]]}let m=d.filter((A,T)=>T%12===0).map(({place:A,out:T,s:H})=>({place:A,out:T,length:H.length*(.85+.35*c()),flow:c1(H.flow,T,(c()-.5)*2*H.stray),tone:c(),rise:.6+.8*c(),curl:c()-.5})),g=.04,M=[0,1,2].map(A=>m.reduce((T,H)=>Math.min(T,H.place[A]),1/0)-g),v=[0,1,2].map(A=>Math.floor((m.reduce((T,H)=>Math.max(T,H.place[A]),-1/0)-M[A])/g)+2),b=A=>A.map((T,H)=>Math.min(v[H]-2,Math.max(1,Math.floor((T-M[H])/g)))),x=new Int32Array(v[0]*v[1]*v[2]).fill(-1),w=new Int32Array(m.length);m.forEach(({place:A},T)=>{let[H,_,B]=b(A),q=H+v[0]*(_+v[1]*B);w[T]=x[q],x[q]=T});let I=new Float32Array(d.length*ze);return d.forEach(({place:A,out:T,s:H,bones:_,weight:B,under:q},D)=>{let[K,W,P]=b(A),{flow:U}=H,$=null,j=1/0,n0=1/0;for(let f0=0;f0<27;f0++){let M0=K+f0%3-1+v[0]*(W+Math.floor(f0/3)%3-1+v[1]*(P+Math.floor(f0/9)-1));for(let L=x[M0];L>=0;L=w[L]){let G=m[L],[S,X,k0]=[G.place[0]-A[0],G.place[1]-A[1],G.place[2]-A[2]],R0=S*U[0]+X*U[1]+k0*U[2],C0=Math.sqrt(Math.max(0,S*S+X*X+k0*k0-.86*R0*R0));C0<n0&&G.out[0]*T[0]+G.out[1]*T[1]+G.out[2]*T[2]>.5&&(n0=Math.max(C0,j),C0<j&&(n0=j,j=C0,$=G))}}let l0=Math.min(.92,Math.max(.08,H.mean)),u0=r1(D,n),w0=H.length*(.8+.4*u0(1)),_0=U,{light:b0,dark:I0,lift:i0}=H,V0=H.width*(.75+.5*u0(2)),E0=u0(3),it=.3*(u0(4)-.5);if($){let f0=H.clump*Math.min(1,Math.max(0,1.8-j/w0)),M0=Math.min(1,Math.max(0,(j/Math.max(n0,1e-6)-.45)/.55));_0=yt(U.map((S,X)=>S+(($.place[X]+$.flow[X]*$.length-A[X])/w0-S)*f0),T);let L=H.plain?.45:.8;E0=E0<L?$.tone:(E0-L)/(1-L),i0*=$.rise*(1-.35*M0),it+=.35*$.curl;let G=1-H.clump*.95*M0*M0;b0=b0.map(S=>S*G),I0=I0.map(S=>S*G)}let A0=E0**(1/l0-1);if(q){let f0=b0.map((M0,L)=>(H.plain?.93:.62)*I0[L]**(1-l0)*M0**l0);b0=f0,I0=f0,w0*=.72,i0*=.5,V0*=1.35,A0=1}else H.plain&&(b0=b0.map((f0,M0)=>I0[M0]**(1-A0)*f0**A0),I0=b0),u0(5)<.07&&(w0*=1.3,i0*=1.7,V0*=.55);I.set([...A,w0,...T,V0,..._0,u0(6),...b0,_,...I0,B,i0*(.8+.4*u0(7)),H.hang,it,Math.round(A0*63)*64+Math.round(l0*63)+Math.min(.98,H.deep)],D*ze)}),I}function r1(t,e){return o=>{let n=Math.imul(t*8+o+e*65537,2654435761);return n=Math.imul(n^n>>>15,2246822519),n=Math.imul(n^n>>>13,3266489917),((n^n>>>16)>>>0)/4294967296}}function c1(t,e,o){let n=Math.cos(o),c=Math.sin(o),i=[t[0]*n+(e[1]*t[2]-e[2]*t[1])*c,t[1]*n+(e[2]*t[0]-e[0]*t[2])*c,t[2]*n+(e[0]*t[1]-e[1]*t[0])*c];return yt(i,e)}function yt(t,e){let o=t[0]*e[0]+t[1]*e[1]+t[2]*e[2],n=[t[0]-o*e[0],t[1]-o*e[1],t[2]-o*e[2]],c=Math.hypot(...n);return c>1e-4?n.map(i=>i/c):[0,-1,0]}function ce(t,e,o=e.length/ze){let{gl:n}=t,c=e.length/ze,i=null,s=1;return{dim(r){s=r},gpu(){let r=to(n,n.ARRAY_BUFFER,e);i={mesh:Kt(n,a1(),{buffer:r,stride:ze*4,attributes:[3,4,5,6,7,8].map((a,l)=>({location:a,size:4,offset:l*16}))}),program:t.program({vertex:e1,fragment:n1})}},draw(r,{place:a,scale:l,tilt:f,matrices:h,tint:u,flash:d,glow:m,rim:g}){let{program:M,uniforms:v}=i.program.color,{eye:b,projection:x}=t.camera,w=t.renderHeight*.5*x[5]*l[0]/Math.max(.1,Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])),I=Math.min(1,Math.max(.16,w/850))*(r==="reflection"?.34:1),A=Math.min(c,Math.ceil(o*I));n.useProgram(M),n.uniform4fv(v.uPlace,a),n.uniform4fv(v.uScale,l),n.uniform2fv(v.uTilt,f),n.uniform4fv(v.uBones,h),n.uniform3fv(v.uTint,u),n.uniform1f(v.uFlash,d),n.uniform1f(v.uGlow,m),n.uniform3fv(v.uRim,g),n.uniform1f(v.uDim,s),n.uniform1f(v.uWide,Math.sqrt(o/A)),n.disable(n.CULL_FACE),n.enable(n.SAMPLE_ALPHA_TO_COVERAGE),jt(n,i.mesh,A),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.enable(n.CULL_FACE)}}}function Ro(t,[e,o,n],c=8e-4){let i=[t(e+c,o,n)-t(e-c,o,n),t(e,o+c,n)-t(e,o-c,n),t(e,o,n+c)-t(e,o,n-c)],s=Math.hypot(...i)||1;return[i[0]/s,i[1]/s,i[2]/s,s/(2*c)]}function so(t,e,o=0,n=5){let c=e;for(let i=0;i<n;i++){let s=Ro(t,c),r=(t(...c)-o)/Math.max(.35,s[3]);c=[c[0]-s[0]*r,c[1]-s[1]*r,c[2]-s[2]*r]}return c}function Oo(t,e,o,n=0){let c=e;for(let i=0;i<40;i++){let s=t(...c)-n;if(s<2e-4)break;c=[c[0]+o[0]*s*.9,c[1]+o[1]*s*.9,c[2]+o[2]*s*.9]}return c}var l1={positions:3,normals:3,extra:4,was:3,crest:1,edge:2},Xn=t=>Object.entries(l1).filter(([e])=>t[e]),Zn=(t,e)=>e>65535?new Uint32Array(t):new Uint16Array(t);function De(t,e){let o=new Map,n=[],c=[],i=new Uint32Array(t.length);for(let s=0;s<t.length;s+=3)for(let r=0;r<3;r++){let a=t[s+r],l=t[s+(r+1)%3],f=Math.min(a,l)*e+Math.max(a,l),h=o.get(f);h===void 0?(h=c.length/2,o.set(f,h),n.push(a,l),c.push(t[s+(r+2)%3],-1)):c[h*2+1]=t[s+(r+2)%3],i[s+r]=h}return{count:c.length/2,ends:Uint32Array.from(n),across:Int32Array.from(c),sides:i}}function vo(t,e){let{positions:o,indices:n}=t,c=[],i=new Int32Array(o.length/3).fill(-1),s=[];for(let a=0;a<n.length;a+=3){let[l,f,h]=[n[a]*3,n[a+1]*3,n[a+2]*3];if(e([0,1,2].map(u=>(o[l+u]+o[f+u]+o[h+u])/3)))for(let u=0;u<3;u++){let d=n[a+u];i[d]<0&&(i[d]=s.length,s.push(d)),c.push(i[d])}}let r={...t,indices:Zn(c,s.length)};return Xn(t).forEach(([a,l])=>{r[a]=Float32Array.from({length:s.length*l},(f,h)=>t[a][s[Math.floor(h/l)]*l+h%l])}),r}function ta(t,e){let{indices:o}=t,n=t.positions.length/3,c=Xn(t),i=Object.fromEntries(c.map(([M])=>[M,Array.from(t[M])])),s=i.positions,r=M=>s.slice(M*3,M*3+3),a=Array.from({length:n},(M,v)=>e(r(v))),l=(M,v)=>{let[b,x]=[r(M),r(v)],[w,I,A]=[0,0,1];for(let T=0;T<12;T++)w=(I+A)/2,e(b.map((H,_)=>H+(x[_]-H)*w))<0==a[M]<0?I=w:A=w;return w},{count:f,ends:h}=De(o,n);for(let M=0;M<f;M++){let[v,b]=[h[M*2],h[M*2+1]];if(a[v]*a[b]<0){let x=l(v,b),[w,I,A]=x<.5?[v,b,x]:[b,v,1-x];if(A<.3){for(let T=0;T<3;T++)s[w*3+T]+=(s[I*3+T]-s[w*3+T])*A;a[w]=0}}}let u=new Map,d=(M,v)=>{let b=Math.min(M,v)*n+Math.max(M,v);if(!u.has(b)){let[x,w]=a[M]>0?[M,v]:[v,M],I=l(x,w);u.set(b,s.length/3),c.forEach(([A,T])=>{for(let H=0;H<T;H++){let _=i[A][x*T+H];i[A].push(A==="extra"?_:_+(i[A][w*T+H]-_)*I)}})}return u.get(b)},m=[];for(let M=0;M<o.length;M+=3){let v=[o[M],o[M+1],o[M+2]];if(v.some(b=>a[b]>0)){let b=v.flatMap((x,w)=>{let I=v[(w+1)%3];return[...a[x]>=0?[x]:[],...a[x]*a[I]<0?[d(x,I)]:[]]});for(let x=2;x<b.length;x++)m.push(b[0],b[x-1],b[x])}}let g={...t,indices:m};return c.forEach(([M])=>{g[M]=Float32Array.from(i[M])}),vo(g,()=>!0)}function ln(t,e){let{positions:o,normals:n,indices:c}=t,i=o.length/3,s=De(c,i),r=Array.from(c),a=new Map,l=[];for(let h=0;h<s.count;h++)if(s.across[h*2+1]<0){let[u,d]=[s.ends[h*2],s.ends[h*2+1]],m=[0,1,2].map(x=>o[d*3+x]-o[u*3+x]),g=[0,1,2].map(x=>o[s.across[h*2]*3+x]-o[u*3+x]),M=(g[0]*m[0]+g[1]*m[1]+g[2]*m[2])/(m[0]**2+m[1]**2+m[2]**2||1),v=g.map((x,w)=>x-m[w]*M),b=Math.hypot(...v)||1;[u,d].forEach(x=>{a.has(x)||(a.set(x,i+a.size),l.push([0,0,0]));let w=l[a.get(x)-i];v.forEach((I,A)=>{w[A]+=I/b})}),r.push(d,u,a.get(u),d,a.get(u),a.get(d))}let f={...t,indices:Zn(r,i+a.size)};return Xn(t).forEach(([h,u])=>{let d=new Float32Array((i+a.size)*u);d.set(t[h]),a.forEach((m,g)=>d.set(t[h].subarray(g*u,(g+1)*u),m*u)),f[h]=d}),a.forEach((h,u)=>{let d=l[h-i],m=Math.hypot(...d)||1,g=e(Array.from(o.subarray(u*3,u*3+3)),Array.from(n.subarray(u*3,u*3+3)),d.map(M=>M/m));for(let M=0;M<3;M++)f.positions[h*3+M]+=g[M],f.normals[h*3+M]*=-1}),f}function rs(t,e){let o=new Float32Array(t.length);for(let n=0;n<e.length;n+=3){let[c,i,s]=[e[n]*3,e[n+1]*3,e[n+2]*3],[r,a,l]=[t[i]-t[c],t[i+1]-t[c+1],t[i+2]-t[c+2]],[f,h,u]=[t[s]-t[c],t[s+1]-t[c+1],t[s+2]-t[c+2]],d=[a*u-l*h,l*f-r*u,r*h-a*f];for(let m=0;m<3;m++)o[c+m]+=d[m],o[i+m]+=d[m],o[s+m]+=d[m]}for(let n=0;n<o.length;n+=3){let c=Math.hypot(o[n],o[n+1],o[n+2])||1;o[n]/=c,o[n+1]/=c,o[n+2]/=c}return o}function i1(t,e,o){let n=new Map;[e,o].forEach(a=>{let[l,f]=[t[a*4],t[a*4+2]];n.set(l&15,(n.get(l&15)||0)+1-f),n.set(l>>4,(n.get(l>>4)||0)+f)});let[[c,i],[s,r]=[c,0]]=[...n].sort((a,l)=>l[1]-a[1]);return[c+16*s,r/(i+r)]}function f1(t){let{indices:e}=t,o=t.positions.length/3,{count:n,ends:c,across:i,sides:s}=De(e,o),r=o+n,a={...t},l=new Uint8Array(o),f=new Uint8Array(o);for(let u=0;u<n;u++){let d=i[u*2+1]<0?1:0;for(let m=0;m<2;m++)l[c[u*2+m]]+=1,f[c[u*2+m]]+=d}["positions","was"].filter(u=>t[u]).forEach(u=>{let d=t[u],m=new Float32Array(r*3);for(let g=0;g<3;g++){for(let M=0;M<o;M++){let v=f[M]?.75:1-(l[M]===3?.5625:.375);m[M*3+g]=d[M*3+g]*v}for(let M=0;M<n;M++){let[v,b,x,w]=[c[M*2],c[M*2+1],i[M*2],i[M*2+1]],[I,A]=[d[v*3+g],d[b*3+g]],T=H=>f[H]?w<0?.25/f[H]:0:l[H]===3?3/16:3/8/l[H];m[(o+M)*3+g]=w<0?(I+A)/2:(I+A)*.375+(d[x*3+g]+d[w*3+g])*.125,m[v*3+g]+=A*T(v),m[b*3+g]+=I*T(b)}}a[u]=m}),a.extra=new Float32Array(r*4),a.extra.set(t.extra);for(let u=0;u<n;u++){let[d,m]=i1(t.extra,c[u*2],c[u*2+1]);a.extra.set([d,t.extra[c[u*2]*4+1],m,t.extra[c[u*2]*4+3]],(o+u)*4)}let h=[];for(let u=0;u<e.length;u+=3){let[d,m,g]=[e[u],e[u+1],e[u+2]],[M,v,b]=[o+s[u],o+s[u+1],o+s[u+2]];h.push(d,M,b,m,v,M,g,b,v,M,v,b)}return a.indices=Zn(h,r),a.normals=rs(a.positions,a.indices),a}function cs(t,e,o,n){let[c,i,s]=e.map((a,l)=>Math.ceil((o[l]-a)/n)+1),r=new Float32Array(c*i*s);for(let a=0,l=0;a<s;a++)for(let f=0;f<i;f++)for(let h=0;h<c;h++,l++)r[l]=t(e[0]+h*n,e[1]+f*n,e[2]+a*n);return(a,l,f,h)=>{let u=Math.max(0,Math.min(c-1.001,(a-e[0])/n)),d=Math.max(0,Math.min(i-1.001,(l-e[1])/n)),m=Math.max(0,Math.min(s-1.001,(f-e[2])/n)),g=Math.floor(u),M=Math.floor(d),v=Math.floor(m),b=u-g,x=d-M,w=m-v,I=g+c*(M+i*v),A=I+c*i,[T,H,_,B]=[r[I],r[I+1],r[I+c],r[I+c+1]],[q,D,K,W]=[r[A],r[A+1],r[A+c],r[A+c+1]],P=(T+(H-T)*b)*(1-x)+(_+(B-_)*b)*x,U=(q+(D-q)*b)*(1-x)+(K+(W-K)*b)*x;if(h){let $=((H-T)*(1-x)+(B-_)*x)*(1-w)+((D-q)*(1-x)+(W-K)*x)*w,j=(_+(B-_)*b-T-(H-T)*b)*(1-w)+(K+(W-K)*b-q-(D-q)*b)*w,n0=U-P,l0=Math.sqrt($*$+j*j+n0*n0)||1;h[0]=$/l0,h[1]=j/l0,h[2]=n0/l0}return P+(U-P)*w}}function ls(t,e,o,n){n.fill(0);for(let c=0;c<e.count;c++){let i=e.ends[c*2]*3,s=e.ends[c*2+1]*3;for(let r=0;r<3;r++)n[i+r]+=t[s+r],n[s+r]+=t[i+r]}for(let c=0;c<n.length;c++)n[c]/=o[Math.floor(c/3)]||1}function is(t,e){let o=new Uint8Array(e);for(let n=0;n<t.count*2;n++)o[t.ends[n]]+=1;return o}function oa(t,e=6){let{positions:o,normals:n,indices:c}=t,i=o.length/3,s=De(c,i),r=is(s,i),a=new Float64Array(i*3),l=Float64Array.from(o);for(let f=0;f<e;f++)ls(l,s,r,a),l=Float64Array.from(a);return Float32Array.from({length:i},(f,h)=>[0,1,2].reduce((u,d)=>u+(o[h*3+d]-l[h*3+d])*n[h*3+d],0))}function ea(t,{body:e,slack:o,free:n=()=>1,stir:c=()=>0,reach:i=()=>.03,gap:s=.004,soft:r=.1,fall:a=15e-5,rounds:l=90,apart:f=-1,floor:h=0}){let{indices:u}=t,d=t.positions,m=d.length/3,g=De(u,m),M=is(g,m),{ends:v}=g,b=Float64Array.from(d),x=new Float64Array(g.count),w=new Float64Array(m),I=new Float64Array(m),A=new Float64Array(m*3),T=[0,0,0];for(let B=0;B<m;B++){let q=Array.from(d.subarray(B*3,B*3+3)),D=c(q);w[B]=n(q),I[B]=i(q);for(let K=0;K<3;K++)b[B*3+K]+=t.normals[B*3+K]*D*w[B]}for(let B=0;B<g.count;B++){let[q,D]=[v[B*2]*3,v[B*2+1]*3],K=[d[D]-d[q],d[D+1]-d[q+1],d[D+2]-d[q+2]],W=Math.hypot(...K)||1e-9;x[B]=W*o([(d[q]+d[D])/2,(d[q+1]+d[D+1])/2,(d[q+2]+d[D+2])/2],K.map(P=>P/W))}let H=Float64Array.from(b);for(let B=0;B<l;B++){for(let q=0;q<b.length;q++){let D=w[Math.floor(q/3)],K=Math.max(-.006,Math.min(.006,(b[q]-H[q])*.9-(q%3===1?a:0)));H[q]=b[q],b[q]+=K*D}for(let q=0;q<4;q++)for(let D=0;D<g.count;D++){let K=q%2?g.count-1-D:D,W=v[K*2],P=v[K*2+1],U=w[W]+w[P];if(U>0){let $=W*3,j=P*3,n0=b[j]-b[$],l0=b[j+1]-b[$+1],u0=b[j+2]-b[$+2],w0=Math.sqrt(n0*n0+l0*l0+u0*u0)||1e-9,_0=(w0-x[K])/(w0*U)*(w0>x[K]?1:.7),b0=_0*w[W],I0=_0*w[P];b[$]+=n0*b0,b[$+1]+=l0*b0,b[$+2]+=u0*b0,b[j]-=n0*I0,b[j+1]-=l0*I0,b[j+2]-=u0*I0}}ls(b,g,M,A);for(let q=0;q<b.length;q++)b[q]+=(A[q]-b[q])*r*w[Math.floor(q/3)];for(let q=0;q<m;q++){let D=q*3;if(w[q]>0){let K=s-e(b[D],b[D+1],b[D+2],T);if(K>0)for(let j=0;j<3;j++)b[D+j]+=T[j]*K,H[D+j]+=(b[D+j]-H[D+j])*.6;let W=b[D]-d[D],P=b[D+1]-d[D+1],U=b[D+2]-d[D+2],$=I[q]/(Math.sqrt(W*W+P*P+U*U)||1);$<1&&(b[D]=d[D]+W*$,b[D+1]=d[D+1]+P*$,b[D+2]=d[D+2]+U*$),d[D+1]<f&&b[D]*d[D]<.002*Math.abs(d[D])&&(b[D]=.002*Math.sign(d[D])),b[D+1]=Math.max(h,b[D+1])}}}let _=f1({...t,positions:Float32Array.from(b),was:d});for(let B=0;B<_.positions.length;B+=3){let q=_.positions,D=s*.8-e(q[B],q[B+1],q[B+2],T);if(D>0)for(let K=0;K<3;K++)q[B+K]+=T[K]*D}return _.normals=rs(_.positions,_.indices),_}function le(t,e){let n=r=>Math.floor((r+2)/.02),c=(r,a,l)=>r+256*(a+256*l),i=new Map,s=e.positions;for(let r=0;r<s.length/3;r++){let a=c(n(s[r*3]),n(s[r*3+1]),n(s[r*3+2]));i.has(a)?i.get(a).push(r):i.set(a,[r])}for(let r=0;r<t.positions.length/3;r++){let[a,l,f]=t.positions.subarray(r*3,r*3+3),h=-1,u=1/0;for(let d=0;d<27;d++)(i.get(c(n(a)+d%3-1,n(l)+Math.floor(d/3)%3-1,n(f)+Math.floor(d/9)-1))||[]).forEach(g=>{let M=(s[g*3]-a)**2+(s[g*3+1]-l)**2+(s[g*3+2]-f)**2;M<u&&(u=M,h=g)});h>=0&&(t.extra[r*4]=e.extra[h*4],t.extra[r*4+2]=e.extra[h*4+2])}return t}var go=.38,G0=[Math.sin(go),-Math.cos(go),0],K0=[Math.cos(go),Math.sin(go),0],nt=[.185,1.415,-.01],Ct=Q(nt,t0(G0,.29)),xo=Q(Ct,t0(G0,.255)),Tt=[0,1.657,0],It=[[1,0,[0,.95,0]],[2,1,[0,1.06,-.01],.06],[3,2,[0,1.5,-.005],.035],[4,2,nt,.05],[5,4,Ct,.03],[6,2,en(nt),.05],[7,6,en(Ct),.03],[8,1,[.092,.92,0],.05],[9,8,[.098,.49,.012],.035],[10,1,[-.092,.92,0],.05],[11,10,[-.098,.49,.012],.035],[12,9,[.1,.09,-.005],.02],[13,11,[-.1,.09,-.005],.02],[14,5,xo,.015],[15,7,en(xo),.015]],Go=(t,e)=>{let o=Z0(e,t);return[Math.atan2(o[2],e[2]),-Math.asin(Math.max(-1,Math.min(1,t[2]))),Math.atan2(t[1],t[0])]};var fn=.13,vt=(t,e,o)=>[.1+t*Math.cos(fn)+o*Math.sin(fn),e,o*Math.cos(fn)-t*Math.sin(fn)],na=()=>[V(vt(0,.25,-.016),vt(0,.12,-.012),[.048,.043],.02,9,6),z(vt(0,.05,-.043),[.0345,.056,.0385],.02,12,6),z(vt(.001,.032,-.042),[.036,.034,.041],.012,12,6),z(vt(0,.036,.02),[.0335,.036,.075],.014,12,6),V(vt(0,.096,.006),vt(.002,.05,.088),[.0405,.034],.02,12,6),z(vt(.005,.032,.082),[.048,.031,.056],.014,12,6),z(vt(.003,.035,.126),[.045,.0385,.0475],.012,12,6)].flatMap(t=>O(t,t.bone,{9:11,12:13}[t.bone])),h1=()=>[z([0,.965,-.006],[.152,.1,.1],.05,1,9),...O(z([.07,.905,-.055],[.082,.088,.072],.04,1,9)),z([0,.865,0],[.05,.045,.07],.03,1,9),z([0,1.09,.014],[.142,.13,.114],.06,2,9),z([0,1.27,-.002],[.16,.15,.112],.06,2,9),...O(z([.07,1.315,.052],[.078,.062,.05],.04,2,9)),...O(z([.085,1.33,-.055],[.072,.095,.045],.04,2,9)),z([0,1.4,-.05],[.108,.1,.058],.04,2,9),...O(V([.04,1.466,-.036],[.155,1.418,-.016],[.041,.035],.04,2,9)),...O(z(Q(nt,[.012,-.028,0]),[.047,.062,.054],.03,4,9,[0,0,.38]),4,6),...O(V(Q(nt,t0(G0,.02)),Ct,[.044,.039],.02,4,9),4,6),...O(V([.092,.92,0],[.098,.5,.01],[.086,.057],.025,8,9),8,10),...O(z([.098,.49,.018],[.055,.06,.056],.03,9,9),9,11),...O(z([.1,.36,-.022],[.052,.11,.05],.03,9,9),9,11),...O(V([.098,.49,.008],[.1,.16,-.006],[.053,.043],.02,9,9),9,11)],hs=()=>W0({shapes:[...h1(),...na()],step:.024,skeleton:It}).field,us=t=>(e,o,n)=>Q(t,Q(t0(G0,e),[K0[0]*n,K0[1]*n,o])),Nt=us(Ct),bt=us(xo),u1=[0,0,1],Bt=Go(K0,u1),fs=()=>[V(Y(nt,Ct,.45),Ct,[.0445,.0375],.02,4,0),z(Q(Y(nt,Ct,.62),[0,0,.012]),[.037,.065,.037],.02,4,0,Bt),z(Nt(-.004,-.03,0),[.016,.026,.0145],.016,5,0,Bt),V(Nt(-.012,0,0),Nt(.1,.002,0),[.0365,.0355],.02,5,0),z(Nt(.06,.012,.007),[.0295,.07,.034],.02,5,0,Bt),z(Nt(.075,-.012,-.004),[.031,.075,.031],.02,5,0,Bt),V(Nt(.1,.002,0),Nt(.232,0,0),[.034,.0212],.02,5,0),z(Nt(.238,0,0),[.0198,.034,.0282],.012,5,0,Bt),z(Nt(.232,-.0215,.0115),[.0075,.0095,.0075],.008,5,0,Bt)],d1=[{at:[.091,.0315,.001],bones:[.043,.026,.0235],thick:[.0108,.0099,.0088,.0077],bent:[.42,.98,1.26],lean:-.03},{at:[.0955,.0105,.004],bones:[.048,.03,.0245],thick:[.0112,.0102,.009,.0079],bent:[.5,1.18,1.5],lean:0},{at:[.0905,-.0112,.003],bones:[.044,.028,.0245],thick:[.0106,.0096,.0085,.0074],bent:[.58,1.34,1.68],lean:.05},{at:[.08,-.0305,-.002],bones:[.035,.02,.021],thick:[.0094,.0084,.0074,.0066],bent:[.62,1.4,1.74],lean:.12}];function m1(){let t=[V(bt(-.03,0,0),bt(.012,0,-.001),[.021,.0195],.012,5,0),z(bt(.002,0,0),[.0185,.026,.0282],.012,5,0,Bt),z(bt(.055,.001,-.0045),[.0135,.042,.034],.012,5,0,Bt),z(bt(.04,.0265,-.0125),[.0155,.034,.0165],.014,5,0,Bt),z(bt(.044,-.0275,-.0095),[.0135,.036,.0125],.012,5,0,Bt),z(bt(.066,.036,-.0075),[.0068,.022,.0135],.012,5,0,Bt)],e=[],o=[],n=(a,l)=>U0(Q(Q(t0(G0,Math.cos(a)),t0(K0,-Math.sin(a))),[0,0,l])),c=(a,l,f,h)=>{let u=U0(Q(l,t0(a,-1))),d=U0(Q(h,t0(u,-(h[0]*u[0]+h[1]*u[1]+h[2]*u[2]))));e.push(ts(z(Q(Y(a,l,.78),t0(d,f*.92)),[.0072,.0062,.0036],0,0,0,Go(u,d)),{material:13,soft:6e-4,raise:5e-4}))};d1.forEach(({at:a,bones:l,thick:f,bent:h,lean:u})=>{let d=bt(...a);t.push(V(bt(.012,a[1]*.5,0),d,[.0135,f[0]*1.02],.012,5,0),z(Q(d,t0(K0,.0052)),[.0066,.0098,.0082],.007,5,0,Bt),V(bt(.018,a[1]*.35,.0135),Q(d,t0(K0,.0088)),[.0016,.0026],.007,5,0)),l.forEach((m,g)=>{let M=n(h[g],u),v=Q(d,t0(M,m)),b=((h[g-1]??0)+h[g])/2;o.push({at:d,run:n(b,u),back:Q(t0(K0,Math.cos(b)),t0(G0,Math.sin(b))),wide:g?.0052:.009}),t.push(V(d,v,[f[g],f[g+1]],.0035,5,0)),g<2?t.push(z(v,t0([1,1,1],f[g+1]*1.07),.003,5,0)):c(d,v,f[g+1],Q(t0(K0,Math.cos(h[g])),t0(G0,Math.sin(h[g])))),d=v})});let i=[bt(.016,.02,-.009),bt(.056,.0445,-.0175),bt(.089,.0545,-.0285),bt(.115,.0545,-.0415)],s=[.0145,.0122,.0112,.0092];i.slice(1).forEach((a,l)=>{if(l){let f=U0(Q(a,t0(i[l-1],-1)));o.push({at:i[l],run:f,back:U0(Q(Z0(f,Z0([.3,.2,1],f)),t0(K0,.55))),wide:.006})}t.push(V(i[l],a,[s[l],s[l+1]],l?.004:.012,5,0)),l<2&&t.push(z(a,t0([1,1,1],s[l+1]*1.05),.004,5,0))});let r=U0(Q(i[3],t0(i[2],-1)));return c(i[2],i[3],s[3],U0(Q(Z0(r,Z0([.3,.2,1],r)),t0(K0,.55)))),{shapes:t,nails:e,joints:o}}function p1({positions:t},e,o){let n=new Float32Array(t.length);for(let c=0;c<t.length;c+=3){let i=[t[c]*o,t[c+1],t[c+2]];e.forEach(({at:s,run:r,back:a,wide:l})=>{let f=Q(i,t0(s,-1)),h=Dt(f,r),u=Math.hypot(...Q(f,t0(r,-h))),d=u<.017?Math.exp(-((h/l)**2))*C(.1,.75,Dt(f,a)/u)*(l>.008?.4:1):0;d>n[c+1]&&(n[c]=h,n[c+1]=d)})}return n}function ds(){let{shapes:t,nails:e,joints:o}=m1(),n=i=>(Math.abs(i[0])-xo[0])*G0[0]+(i[1]-xo[1])*G0[1],c=[V(Nt(.19,6e-4,0),Nt(.232,0,0),[.0253,.0212],.02,5,0),...fs().slice(-2)];return[1,-1].flatMap(i=>{let s=l=>O(l,l.bone,{4:6,5:7}[l.bone])[i>0?0:1],r=(l,f,h,u)=>vo(W0({shapes:l.map(s),paints:h.map(s),step:f,skeleton:It}),u),a=r([...c,...t],.0026,e,l=>n(l)>-.017);return[r([...fs(),...t.slice(0,2)],.006,[],l=>n(l)<-.004&&n(l)>-.302),{...a,flow:p1(a,o,i)}]})}var Be=2*Math.PI,ps={4:6,5:7,8:10,9:11,12:13},Te=(t,e,o)=>Math.exp(-(((t-e)/o)**2)),ro=(t,e)=>{let o=Math.min(t.length-1.0001,Math.max(0,e*(t.length-1))),n=Math.floor(o),c=o-n,[i,s,r,a]=[-1,0,1,2].map(l=>t[Math.min(t.length-1,Math.max(0,n+l))]);return s.map((l,f)=>.5*(2*l+(r[f]-i[f])*c+(2*i[f]-5*l+4*r[f]-a[f])*c*c+(3*l-i[f]-3*r[f]+a[f])*c*c*c))},ra=()=>[1,1,1,1],un={low:1.085,high:1.345},vs=t=>.143-.04*C(1.1,1.24,t),v1=[[.088,1.318,.14],[.098,1.365,.13],[.111,1.42,.1],[.12,1.455,.045],[.12,1.465,-.015],[.106,1.442,-.08],[.074,1.392,-.12],[.032,1.33,-.14],[-.01,1.262,-.14],[-.052,1.185,-.135]],gs=t=>.125-.045*C(1.1,1.2,t),dn={low:1.085,high:1.2},wo={at:[.083,.915],half:[.066,.072]},g1=([t,e,o])=>o<0?C(.012,0,Math.abs(Math.abs(t)-wo.at[0])-wo.half[0])*C(.012,0,Math.abs(e-wo.at[1])-wo.half[1]):0;function x1(t){let e=[z([0,1.1,.01],[.164,.12,.135],.05,2,2),z([0,.985,.004],[.168,.13,.13],.05,1,2),...O(z([.074,.905,-.054],[.09,.095,.084],.045,1,2)),z([0,.91,.022],[.138,.085,.1],.045,1,2),...O(V([.0955,.875,0],[.101,.5,.01],[.0905,.0755],.03,8,2),8,10),...O(V([.101,.5,.01],[.105,0,-.004],[.0755,.0735],.02,9,2),9,11)],o=([r,,a])=>1.112-.05*C(.84,1,Math.abs(r)/Math.hypot(r,a)),n=([,,r])=>.056+.036*Math.tanh(r/.05),c=ta(W0({shapes:e,step:.0145,skeleton:It}),r=>Math.min(o(r)-r[1],r[1]-n(r))),i=ea(c,{body:t,slack:([r,a,l],f)=>{let h=f[1]*f[1],u=.05+.1*Te(a,.19,.08)+.1*Te(a,.49,.08)*C(.05,-.03,l)+.07*Te(a,.82,.07)+.04*g0(r*9,a*6,l*9);return 1+h*u+(1-h)*.012},free:r=>C(1.02,.94,r[1])*(1-g1(r)),reach:([,r])=>.012+.03*C(.95,.75,r),stir:([r,a,l])=>.006*g0(r*8+3,a*24,l*8)+.002*g0(r*20,a*40+5,l*20),gap:.005,soft:.16,apart:.8,floor:.012}),s=new Float32Array(i.was.length/3*2).fill(1);for(let r=0;r<s.length/2;r++){let a=i.was.subarray(r*3,r*3+3);s[r*2]=a[1]>.5?Math.max(0,o(a)-a[1]):Math.max(0,a[1]-n(a))}return ln({...i,crest:oa(i),edge:s},(r,a,l)=>r[1]>.5?[-a[0]*.018,-.005,-a[2]*.018]:Q(t0(l,.014),t0(a,-.0045)))}function xs(t,e,o){let c=Array.from({length:49},(s,r)=>{let[a,l,f]=ro(v1,r/48);return so(t,[a*e,l,f],o,6)});for(let s=0;s<3;s++)for(let r=1;r<48;r++){let a=Y(c[r],Y(c[r-1],c[r+1],.5),.6),l=t(...a);c[r]=l<o?Q(a,t0(Ro(t,a,.004).slice(0,3),o-l)):a}let i=c.map(s=>Ro(t,s,.012).slice(0,3));for(let s=0;s<4;s++)i=i.map((r,a)=>U0(Q(r,Q(i[Math.max(0,a-1)],i[Math.min(48,a+1)]))));return{points:c,normals:i}}function w1(){return[z([0,1.09,.012],[.153,.17,.123],.06,2,1),z([0,1.27,-.002],[.176,.165,.126],.06,2,1),...O(z([.07,1.315,.054],[.084,.068,.056],.04,2,1)),...O(z([.085,1.33,-.058],[.08,.1,.051],.04,2,1)),z([0,1.405,-.052],[.116,.106,.066],.04,2,1),...O(V([.045,1.464,-.034],[.165,1.419,-.014],[.047,.041],.04,2,1)),...O(z(Q(nt,[.013,-.034,0]),[.054,.07,.062],.04,4,1,[0,0,go]),4,6),...O(V(Q(nt,t0(G0,.03)),Ct,[.058,.056],.03,4,1),4,6)]}var hn=([t,e])=>Math.abs(t)<.186?0:(Math.abs(t)-nt[0])*G0[0]+(e-nt[1])*G0[1],M1=([t,e,o])=>Math.max(e>1.3?.068*(1-Math.hypot(t/.069,(o+.04-Math.max(0,e-1.42)*.19)/.068)):-1,o>0?.45*(e-1.4)-.9*Math.abs(t):-1);function y1(t,{field:e}){let o=W0({shapes:w1(),step:.0125,skeleton:It}),{field:n}=o,c=[1,-1].flatMap(r=>xs(n,r,0).points.filter((a,l)=>l%2===0)),i=r=>{let[a,l,f]=r,h=C(.02,0,Math.abs(a)-vs(l))*C(.02,0,l-un.high)*(f>0?1:0),u=C(.02,0,Math.abs(a)-gs(l))*C(.02,0,l-dn.high)*(f<0?1:0);return Math.max(h,u,C(.04,.022,Math.min(...c.map(d=>Math.hypot(d[0]-a,d[1]-l,d[2]-f)))))},s=ea(ta(o,r=>Math.min(r[1]-1.03,.246-hn(r),-M1(r))),{body:t,slack:(r,a)=>{let l=hn(r),f=C(0,.05,l),h=f?Dt(a,[G0[0]*Math.sign(r[0]),G0[1],0])**2:a[1]*a[1];return 1+h*(f?.06+.1*C(.1,.22,l):.03+.09*Te(r[1],1.14,.06))+(1-h)*(f?.045:.03)},free:r=>C(1.09,1.125,r[1])*(1-i(r))*(r[2]>0?C(.014,.045,Math.abs(r[0])-.5*Math.max(0,r[1]-1.4)):1)*C(.246,.228,hn(r))*C(1.505,1.47,r[1]+Math.abs(r[0])*.1),stir:([r,a,l])=>.003*g0(r*12+1,a*24,l*12)+.002*g0(r*28,a*28,l*28),reach:r=>.022+.01*C(.1,.2,hn(r)),gap:.005,soft:.1});for(let r=0;r<s.positions.length;r+=3){let a=Array.from(s.positions.subarray(r,r+3));a[1]<1.1&&e(...a)>-.004&&s.positions.set(so(e,a,-.0045,3),r)}return ln({...s,crest:oa(s),field:n},(r,a,l)=>Q(t0(l,.011),t0(a,-.0022)))}function Mo(t,e,o,n,c,{up:i=null,deep:s=.004,bone:r=2}={}){let a=(f,h)=>f===0?0:f===h?1:f===1?.012:f===h-1?.988:(f-1)/(h-2),l=no(t,e,(f,h)=>o(a(Math.round(f*t),t),a(Math.round(h*e),e)),[r,n],ra,{closed:!1,up:i});return l.edge=Float32Array.from({length:l.positions.length/3*2},(f,h)=>{let u=Math.floor(h/2),d=h%2?a(u%(e+1),e):a(Math.floor(u/(e+1)),t);return Math.min(d,1-d)*c[h%2]}),ln(l,(f,h)=>t0(h,-s))}function ms(t,e,{low:o,high:n},c){let[i,s]=[22,18],r=Array.from({length:i+1},(a,l)=>Array.from({length:s+1},(f,h)=>{let u=o+(n-o)*l/i,d=(h/s*2-1)*e(u);return Oo(t,[d,u,.3*c],[0,0,-c],.0055)[2]*c}));for(let a=0;a<14;a++)for(let l=1;l<i;l++)for(let f=0;f<=s;f++)r[l][f]=Math.max(r[l][f],(r[l-1][f]+r[l+1][f])/2,f>0&&f<s?(r[l][f-1]+r[l][f+1])/2:0);return(a,l,f=0)=>{let[h,u]=[a*i,l*s],[d,m]=[Math.min(i-1,Math.floor(h)),Math.min(s-1,Math.floor(u))],[g,M]=[h-d,u-m],v=(r[d][m]*(1-M)+r[d][m+1]*M)*(1-g)+(r[d+1][m]*(1-M)+r[d+1][m+1]*M)*g,b=o+(n-o)*a,x=(l*2-1)*e(b),w=.0022*g0(x*26+c,b*14,2)*Math.sin(Math.PI*l)+.0016*g0(x*11+b*30,b*9,7+c);return[x,b-(c>0?.007*Math.sin(Math.PI*l)*C(.6,1,a):0),(v+w*C(0,.15,a)+f)*c]}}function b1(t,e){let n=.0065+(e>0?0:.0028),{points:c,normals:i}=xs(t,e,n);return Mo(48,6,(s,r)=>{let a=ro(c,s),l=U0(ro(i,s)),f=U0(Z0(l,Q(ro(c,Math.min(1,s+.02)),t0(ro(c,Math.max(0,s-.02)),-1)))),h=Q(a,t0(f,(r*2-1)*.0185));return Q(h,t0(l,Math.max(0,n*.8-t(...h))))},2,[.62,.0185*2],{deep:.0045})}var aa=Vt([[0,0],[.0088,0],[.0092,.0012],[.0082,.0026],[.0062,.002],[.0045,.0024],[0,.0029]],20,.5),sa=t=>{let e=U0(Z0([0,1,0],t));return Go(e,Z0(e,t))},E1=(t,e,[o,n])=>{let c=U0(Z0([0,1,0],e)),i=Z0(e,c),s=[];for(let r=0;r<=24;r++){let a=r/24*Be,[l,f]=[Math.cos(a),Math.sin(a)];s.push(Q(t,Q(Q(t0(c,Math.sign(l)*Math.abs(l)**.35*o),t0(i,Math.sign(f)*Math.abs(f)**.35*n)),t0(e,.0035))))}return[st(s,s.map(()=>.0016),8),{}]};function A1(t,e){let o=(h,u,d)=>Math.min(t.field(h,u,d),e.field(h,u,d)+.008+.8*Math.max(0,u-1.095)),n=ms(o,vs,un,1),c=ms(o,gs,dn,-1),[i,s]=[[0,0,1],[0,0,-1]],r=(h,u)=>n(.3+.42*h,.5+(u-.5)*.56,.003+.002*Math.sin(Math.PI*u)*h),a=h=>(u,d)=>{let[m,g]=[wo.at[0]+(d*2-1)*wo.half[0]*(.92+.08*u),wo.at[1]+(u*2-1)*wo.half[1]-.012*(1-Math.abs(d*2-1))*(1-u)];return Oo(e.field,[m*h,g,-.35],i,.0035+.0015*u)},l=[...[1,-1].map(h=>le(b1(t.field,h),t)),le(Mo(24,20,n,2,[un.high-un.low,.22],{up:i,deep:.0045}),t),le(Mo(12,12,r,2,[.11,.125],{up:i,deep:.003}),t),le(Mo(12,16,c,2,[dn.high-dn.low,.2],{up:s,deep:.0045}),t),...[1,-1].map(h=>le(Mo(12,12,a(h),2,[.144,.13],{up:s,deep:.0032,bone:1}),e))],f=[];return[1,-1].forEach(h=>{let u=n(.93,.5+h*.42,.002),d=Ro(o,u,.006).slice(0,3);f.push([...E1(Q(u,[0,.012,.0025]),d,[.0205,.016]),[2,8]],[aa,{at:Q(u,t0(d,.0045)),turn:sa(d)},[2,8]]),[.018,.048].forEach(m=>{let g=Oo(e.field,[.4*h,1.062-m,.012],[-h,0,0],.0012);f.push([aa,{at:g,turn:sa(Ro(e.field,g,.006).slice(0,3)),scale:.95},[1,8]])})}),[1.372].forEach(h=>{let u=Oo(t.field,[0,h,.3],s,.001);f.push([aa,{at:u,turn:sa(Ro(t.field,u,.006).slice(0,3)),scale:[.62,.9,.62]},[2,15]])}),{cloth:l,metal:Ft(f.map(([h,u,[d,m]])=>[h,u,[d,m,0,1]]))}}function F1(t,e){let o=[[.047,1.396,.125],[.078,1.432,.088],[.095,1.468,.02],[.091,1.482,-.05],[.06,1.476,-.104],[0,1.466,-.126]],n=.52,c=r=>{let[a,l,f]=ro(o,1-Math.abs(r*2-1));return so(t,[r<.5?a:-a,l,f],.006)},i=r=>{let a=n+(Be-2*n)*r,[l,f]=[.072*Math.sin(a),-.036+(Math.cos(a)>0?.066:.064)*Math.cos(a)];return Oo(t,[l,1.62,f],[0,-1,0],.001)};return[Mo(48,2,(r,a)=>{let l=i(r);return[l[0]*(1-.45*a),l[1]+.006-.012*a,-.036+(l[2]+.036)*(1-.45*a)]},1,[.4,.03],{deep:.001,up:[0,1,0]}),Mo(72,13,(r,a)=>{let l=i(r),f=n+(Be-2*n)*r,h=[Math.sin(f),0,Math.cos(f)],u=.016+.021*C(.86,-.4,Math.cos(f)),d=Q(l,Q([0,u,0],t0(h,-.004))),m;if(a<.25)m=Y(l,d,a/.25);else if(a<.45){let g=(a-.25)/.2*Math.PI*.75;m=Q(d,Q(t0(h,.0042*(1-Math.cos(g))),[0,.0042*Math.sin(g),0]))}else{let g=(a-.45)/.55,M=Q(d,Q(t0(h,.0072),[0,.003,0]));m=Q(Y(M,c(r),g),[0,.007*Math.sin(Math.PI*g),0]),t(...m)<.0055&&(m=so(t,m,.0055))}return e(...m)<.0035?so(e,m,.0035):m},1,[.4,.09],{deep:.002,up:([r,,a])=>[r,.05,a+.036]})]}var k1=t=>Mo(8,16,(e,o)=>{let n=(o*2-1)*.056,c=1.37+(1.437+5*n*n-1.37)*e;return Oo(t,[n,c,.3],[0,0,-1],.0025+.0018*C(.8,.86,e))},9,[.07,.11],{up:[0,0,1],deep:.003});function C1(){let t=[[.216,.052],[.2185,.0592],[.226,.0628],[.2335,.0622],[.236,.0612],[.24,.0638],[.252,.0652],[.264,.0642],[.2705,.0605],[.272,.053],[.266,.0455]];return no(20,44,(e,o)=>{let[n,c]=ro(t,e),i=o*Be,s=c+(c>.055?.0024*g0(Math.cos(i)*3.2,Math.sin(i)*3.2,n*34)+.0012*g0(Math.cos(i)*9,Math.sin(i)*9,n*60):0),r=n+.004*g0(Math.cos(i)*1.4+4,Math.sin(i)*1.4,1);return Q(Q(nt,t0(G0,r)),[K0[0]*Math.cos(i)*s,K0[1]*Math.cos(i)*s,Math.sin(i)*s])},[4,1],ra)}function I1(){let t=[[.0375,0],[.0385,0],[.0365,.001],[.0405,.003],[.0505,.0055],[.053,.0055],[.0505,.004],[.047,.002]],e=[[0,.004],[.8,.002],[.955,.0022],[.972,.005],[.972,.0125],[.985,.0145],[.995,.0165],[.985,.0195],[.92,.0205],[.5,.0205]];return no(18,64,(o,n)=>{let[c,i]=ro(e,o),s=n*Be,r=-Math.cos(s),[a,l]=ro(t,(r+1)/2),f=.0455+.1415*r*c,h=.011*Te(f,.008,.026)*C(.012,.004,i);return vt(l+Math.sin(s)**2*0+Math.sign(Math.sin(s))*a*Math.sqrt(Math.max(0,1-Math.abs(r)**5))*c,Math.max(0,i-.002)+h,f)},[12,7],ra)}function z1(t){let e=[],o=(n,c)=>{let i=Array.from({length:9},(s,r)=>so(t,Y(n,c,r/8),.0012+.001*Math.sin(Math.PI*r/8)));e.push([st(i,i.map(()=>.0019),6),{},[12,14,0,1]])};for(let n=0;n<3;n++){let c=l=>[.086-.0112*l,.065+.0118*l],[[i,s],[r,a]]=[c(n),c(n+1)];o(vt(-.0175,i,s),vt(.0175,r,a)),o(vt(.0175,i,s),vt(-.0175,r,a))}return Ft(e)}function D1(){let t=W0({shapes:na(),step:.0055,skeleton:It}),e=[I1(),z1(t.field)].map(o=>({...o,skin:null}));return[vo(t,o=>o[1]>.016),...e,...e.map(o=>qn(o,ps))]}function ws(t,e){let o=cs(t,[-.38,-.03,-.2],[.38,1.57,.24],.016),n=x1(o),c=y1(o,n),{cloth:i,metal:s}=A1(c,n),r=C1();return[n,c,...i,s,...F1(c.field,e),k1(t),r,qn(r,ps),...D1()]}var mn=2*Math.PI,ie=[0,1.712,-.014],yo=-.1;function Ms(){let t=[[5e-4,.106],[.03,.1085],[.055,.107],[.0715,.0985],[.079,.083],[.0835,.05],[.0865,.012],[.09,.002],[.1,-.0025],[.13,-.0065],[.16,-.0095],[.1735,-.0105]],e=t.slice(4).reverse().map(([s,r],a,l)=>[s-(a?.0022:6e-4),r-(a>l.length-4?0:.003)]),o=[...t,...e],n=o.reduce((s,r,a)=>[...s,a?s[a-1]+Math.hypot(r[0]-o[a-1][0],r[1]-o[a-1][1]):0],[]),c=n[n.length-1],i=s=>{let r=s*c,a=0;for(;a<o.length-2&&n[a+1]<r;)a+=1;let l=(r-n[a])/(n[a+1]-n[a]),[f,h,u,d]=[-1,0,1,2].map(m=>o[Math.min(o.length-1,Math.max(0,a+m))]);return a>=t.length-2&&a<=t.length?[h[0]+(u[0]-h[0])*l,h[1]+(u[1]-h[1])*l,r]:[...[0,1].map(m=>.5*(2*h[m]+(u[m]-f[m])*l+(2*f[m]-5*h[m]+4*u[m]-d[m])*l*l+(3*h[m]-f[m]-3*u[m]+d[m])*l*l*l)),r]};return no(116,60,(s,r)=>{let[a,l]=i(s),f=r*mn,[h,u]=[Math.sin(f),Math.cos(f)],d=C(.09,.17,a),g=C(.03,.09,l)*(.02*Math.exp(-((h*a/.02)**2))*C(.075,.03,Math.abs(u*a+.01))),M=1-.11*C(.03,.095,l)*Math.exp(-((((f>Math.PI?mn-f:f)-.62)/.33)**2)),v=.004*d*g0(h*2.2+5,u*2.2,3),b=h*a*M*.985,x=u*(a*M+.0195*Math.min(1,a/.06)),w=l-g+d*(.02*h*h-.012*u*u*(u>0?1.25:.7))+v;return[ie[0]+b,ie[1]+w*Math.cos(yo)-x*Math.sin(yo),ie[2]+w*Math.sin(yo)+x*Math.cos(yo)]},[3,4],(s,r)=>{let[a,l,f]=i(s);return[f,r,a,s>(n[t.length-1]+.001)/c?1:0]})}function ys(){return no(6,72,(t,e)=>{let o=e*mn,n=.004+.027*t,c=.0868-.0033*t+(t===0||t===1?4e-4:.002),i=1-.11*C(.03,.095,n)*Math.exp(-((((o>Math.PI?mn-o:o)-.62)/.33)**2)),[s,r]=[Math.sin(o)*c*i*.985,Math.cos(o)*c*i+.0195];return[ie[0]+s,ie[1]+n*Math.cos(yo)-r*Math.sin(yo),ie[2]+n*Math.sin(yo)+r*Math.cos(yo)]},[3,5],(t,e)=>[t,e,1,0])}var _t={at:t=>Q(Tt,[.0318*t,0,.0655]),radius:.0121,axis:t=>U0([.03*t,-.03,1]),slant:.04},fe={outer:.0142,inner:.0152,upper:.0036,lower:.0043,rows:[[-4e-4,1e-4,10],[3e-4,9e-4,10],[.0011,.0014,10],[.0011,.0014,11],[.0026,.0016,11],[.0043,.0014,11],[.0062,.0012,11],[.0082,.001,11]],laid:[[0],[0],[0],[0],[.3,2e-4],[.75,1e-4],[1,1e-4],[1,-.0012]]};function T1(){let t=[.0318,0,.0655];return[z([0,.028,-.02],[.0735,.081,.093],.02,3,0),z([0,.036,.03],[.058,.05,.053],.025,3,0),z([0,-.022,.026],[.052,.052,.052],.02,3,0),...O(z([.0445,-.0165,.052],[.0175,.0108,.0205],.016,3,0,[0,.6,.12])),...O(V([.055,-.012,.038],[.0632,-.004,-.002],[.006,.0052],.014,3,0)),...O(B0(z([.077,.013,.045],[.0145,.026,.026],.02,3))),...O(z([.0285,.0182,.0725],[.0215,.0068,.0105],.012,3,0,[0,.42,-.02])),z([0,.0165,.0775],[.0125,.0105,.0088],.012,3,0),...O(V([.0555,-.018,-.008],[.0455,-.07,.004],[.009,.0102],.018,3,0)),...O(V([.0448,-.073,.006],[.0145,-.1025,.07],[.0102,.0102],.014,3,0)),z([0,-.066,.04],[.0375,.0355,.042],.02,3,0),z([0,-.1005,.0795],[.0165,.0115,.0118],.012,3,0),...O(z([.033,-.043,.0525],[.0185,.022,.02],.018,3,0)),z([0,-.0575,.0755],[.0255,.0185,.0183],.014,3,0),...O(B0(z([.0315,-5e-4,.083],[.0185,.0122,.0135],.01,3))),...O(B0(z([.0145,.002,.0845],[.0062,.0105,.0085],.008,3))),...O(po(z(t,[.0138,.0135,.0135],.004,3,0))),...O(po(z([.0332,.0122,.0722],[.0175,.0046,.0084],.005,3,0,[.25,.42,-.05]))),...O(po(z([.0318,-.0122,.0732],[.0138,.0042,.005],.007,3,0,[-.3,.32,.1]))),...O({...B0(z([t[0]+2e-4,t[1]+2e-4,t[2]+.0115],[.0158,.006,.0115],.001,3)),layer:3}),V([0,.0085,.0795],[0,-.0265,.0985],[.0062,.0076],.01,3,0),...O(V([.0055,-.002,.0775],[.01,-.0335,.0905],[.006,.0082],.011,3,0)),z([0,-.0335,.1045],[.0095,.0088,.0098],.008,3,0),...O(z([.0042,-.0345,.1055],[.006,.0066,.007],.005,3,0)),...O(po(z([.0126,-.0372,.0925],[.0053,.0068,.0095],.004,3,0,[.15,-.25,.2]))),po(V([0,-.0395,.1045],[0,-.0445,.0915],[.0036,.0042],.004,3,0)),...O({...B0(z([.007,-.0432,.0975],[.003,.0042,.0058],.0025,3,0,[.35,-.35,0])),layer:3}),B0(V([0,-.046,.1015],[0,-.0555,.1005],[.0032,.0034],.006,3)),...O(po(V([.0025,-.0578,.0942],[.0225,-.0637,.0802],[.0042,.002],.005,3,0))),...O(po(V([0,-.0698,.0918],[.0205,-.0662,.0802],[.0048,.0022],.005,3,0))),...O({...B0(V([0,-.0645,.1],[.0255,-.0652,.0832],[.001,8e-4],.0025,3)),layer:3}),B0(z([0,-.083,.0985],[.0165,.0045,.0085],.01,3)),...O(B0(V([.017,-.0345,.0945],[.031,-.0635,.0812],[.002,.0026],.009,3))),V([0,-.235,-.047],[0,-.075,-.016],[.056,.05],.02,3,0),...O(V([.05,-.045,-.03],[.014,-.212,.008],[.0105,.0095],.014,3,0)),z([0,-.142,.0215],[.0085,.013,.0105],.016,3,0),...O(V([.034,-.1,-.055],[.07,-.24,-.046],[.021,.024],.03,3,0))]}function B1(t){let e=[.0715,-.0145,-.0135],o=U0([.08,.965,-.24]),n=yt(U0([.9,0,.42]),o),c=Z0(o,n),i=Go(c,n),s=(a,l,f)=>Q(e,Q(t0(c,a),Q(t0(o,l),t0(n,f)))),r=(a,l,f)=>a.slice(1).map((h,u)=>V(s(...a[u]),s(...h),[l[u],l[u+1]],f,3,12));return[z(s(.001,.002,-5e-4),[.0145,.027,.0026],.003,3,12,i),z(s(-.005,-.001,-.008),[.0105,.021,.0085],.006,3,12,i),...r([[-.0095,-.001,5e-4],[-.0125,.012,.0025],[-.0088,.0245,.0035],[.001,.0305,.004],[.0118,.0255,.004],[.0168,.0115,.0035],[.0152,-.0035,.003],[.0098,-.0165,.002],[.0035,-.0245,.001]],[.0018,.0024,.0027,.0028,.0029,.0028,.0025,.0023,.0026],.0022),...r([[5e-4,.0195,5e-4],[.0068,.012,.0016],[.0086,0,.002],[.0062,-.0095,.0018],[.0015,-.0145,.002]],[.0022,.0027,.0028,.0026,.0024],.003),z(s(-.001,-.0255,0),[.0074,.008,.0034],.005,3,12,i),z(s(-.0125,-.0065,5e-4),[.0034,.0046,.0038],.003,3,12,i),B0(z(s(-5e-4,-.0015,.0035),[.0068,.0102,.0055],.003,3,12,i)),B0(z(s(-.0068,-.0065,0),[.003,.0034,.0066],.002,3,12,i)),B0(V(s(-.004,.0205,.0046),s(.0122,.0115,.0042),[.002,.002],.0025,3))].map(a=>O(a)[t>0?0:1])}var bs=t=>{for(let e=0;e<t.positions.length;e+=3)t.positions[e]+=Tt[0],t.positions[e+1]+=Tt[1],t.positions[e+2]+=Tt[2];return{...t,field:(e,o,n)=>t.field(e-Tt[0],o-Tt[1],n-Tt[2])}};function Es(t){let[e,o]=[.0024,.005].map(s=>bs(W0({shapes:T1(),step:s,skeleton:It}))),n=(s,r)=>{let[a,l]=fe.laid[r];return a?Y(s,so(e.field,s,l),a):s};[e,o].forEach(({positions:s,extra:r})=>{for(let a=0;a<s.length/3;a++){let l=C(1.555,1.455,s[a*3+1]);l>0&&(r[a*4]=35,r[a*4+2]=l)}});let c=[vo(e,([,s,r])=>r>.018&&s>1.51),vo(o,([s,r,a])=>(a<.0195||r<1.512)&&(r>1.476||r>1.39&&(Math.hypot(s/.066,(a+.036)/.064)<1||a>-.04&&Math.abs(s)<.07))),...[1,-1].map(s=>bs(W0({shapes:B1(s),step:.0018,skeleton:It}))),...[1,-1].flatMap(s=>[ne(_t.at(s),_t.radius,_t.axis(s),s,_t.slant,3,3),ae(_t.at(s),_t.radius,_t.axis(s),s,_t.slant,fe,3,n)])],i=Qt([...c,...t],.0036);return{field:e.field,meshes:c.map(s=>{let r=ao(s,i,{reach:14}).map(a=>Math.max(.3,a));return{...s,open:r,skin:s.skin??la(s,r)}})}}var pn=(t,[e,o,n],[c,i,s])=>Math.exp(-(((t[0]-e)/c)**2)-((t[1]-o)/i)**2-((t[2]-n)/s)**2),ca=([t,e,o])=>{let n=t/.0245;if(o<.074||n>=1)return 0;let c=-.0645+(.0082-.002*Math.exp(-((t/.0035)**2)))*(1-n*n),i=-.0648-.0092*(1-n*n);return C(9e-4,-9e-4,Math.max(e-c,i-e))},As=([t,e,o],n)=>{let c=-.034-.03*C(.018,.074,o)+.05*C(.022,.012,o),i=-.08-.046*C(-.02,.04,o),s=o>.074?C(.017,.0215,t)+C(-.0755,-.0795,e)+.8*C(.0065,.003,t)*C(-.0735,-.076,e):1;return C(.004,-.004,e-c+n*.006)*C(-.006,.006,e-i+n*.007)*C(-.008,.002,o+n*.004)*Math.min(1,s)*(1-ca([t,e,o]))},Fs=([t,e,o],n)=>o<.072?0:C(.0015,-.0015,e+.0462+.34*t+n*.002)*C(-.067,-.0635,e+.1*t)*C(.034,.029,t)*(1-.9*ca([t,e,o])),ks=([t,e,o],n)=>C(-.074,-.066,e+.35*Math.max(0,t-.03)+n*.004)*C(.03,.022,o-.28*Math.max(0,e-.012)+n*.004)*Math.max(C(-.012,-.022,o),C(-.008,.002,e+n*.003))*C(.085,.07,e),Cs=([t,e,o])=>{let n=(t-.011)/.037,c=.0172+.0056*Math.sin(Math.PI*Math.min(1,Math.max(0,n)*.78))-.0035*C(.62,1,n);return o<.04?0:C(-.04,.05,n)*C(1.03,.9,n)*Math.exp(-(((e-c)/(.0038-.0018*kt(n)))**4))},Is=t=>[Math.abs(t[0]),t[1]-Tt[1],t[2]-Tt[2]],zs=t=>g0(t[0]*150,t[1]*150,t[2]*150);function la({positions:t,normals:e,extra:o,flow:n},c){let i=new Float32Array(c.length*4);for(let s=0;s<c.length;s++){let r=[t[s*3],t[s*3+1],t[s*3+2]],a=Is(r),l=Math.round(o[s*4+1])&15,f=kt(.8*pn(a,[0,-.036,.105],[.017,.013,.02])+.6*pn(a,[.044,-.026,.06],[.02,.016,.03])+(l===12?.55:0)+.25*pn(a,[0,.04,.085],[.05,.02,.03])+.4*C(-.1,-.14,a[1])),h=pn(a,[.03,-.006,.078],[.016,.0095,.02]),u=ca(a),d=zs(r),m=l===0?Math.max(As(a,d),.9*Fs(a,d),ks(a,d),.7*Cs(a)):0,g=C(-.22,-.34,a[1]),M=g*C(.35,.75,-(Math.abs(r[0])<.01?0:Math.sign(r[0])*e[s*3])*K0[0]-e[s*3+1]*K0[1])*C(-.68,-.74,a[1]),v=Y(Y([1,1,1],[.98,.74,.7],f),[.84,.7,.7],h*.6);v=Y(Y(Y(v,[.62,.52,.47],g),[.78,.68,.66],M*.8),[.54,.38,.34],.6*(n?n[s*3+1]:0)),v=Y(Y(v,[.72,.55,.55],u),[.3,.27,.27],.8*m),l===10&&(v=[.82,.52,.48]);let b=$e(c[s],[.62,.42,.32]);i.set([...v.map((x,w)=>x*b[w]),l===10?1:.25*u],s*4)}return i}var L1=[[.26,.15,.09],[.075,.045,.03],.45],S1=[[.5,.42,.35],[.22,.18,.145],.5];function Ds(t,e,o,n){if(o===5||o===7){let b=[o===5?G0[0]:-G0[0],G0[1],0],x=[o===5?K0[0]:-K0[0],K0[1],0],w=C(-.5,.35,Dt(e,x));return w>.1&&t[1]<1.12&&t[1]>.915?{density:.05*w,under:0,length:.013,width:3e-4,lift:.22,hang:.05,stray:.6,clump:.1,flow:yt(Q(b,t0([0,0,-1],.5)),e),light:[.42,.25,.13],dark:[.16,.085,.045],mean:.5,plain:!0,deep:.9,skin:[1,1,1,0]}:null}if(o!==3||n!==0&&n!==11)return null;let c=t[0]<0?-1:1,i=Is(t),[s,r,a]=i,l=zs(t),f=g0(t[0]*45,t[1]*45+9,t[2]*45),h=(b,x)=>{let[w,I,A]=g0(t[0]*1300+11,t[1]*1300,t[2]*1300)+.25*f>.42-x?S1:L1;return{under:.25,hang:.12,stray:.35,clump:.3,deep:.55,plain:!0,light:w,dark:I,mean:A,skin:[1,1,1,0],...b,flow:yt(b.flow,e)}};if(n===11){let[b,x,w]=ee(_t.axis(c),c,_t.slant),I=Q(t,t0(_t.at(c),-1)),[A,T,H]=[x,w,b].map(q=>Dt(I,q)),_=T>0,B=(_?fe.upper:fe.lower)*(1-Math.min(1,Math.abs(A)/(A<0?fe.inner:fe.outer))**1.8);return H>0&&Math.abs(T)-B<.0017&&A>-.0115&&A<.0138?h({density:_?7:2.5,length:_?.0048+.0016*C(0,.01,A):.003,width:2e-4,lift:_?.55:.4,hang:0,clump:0,stray:.12,under:0,deep:1,flow:Q(t0(w,_?1:-1),t0(x,A*45)),light:[.05,.03,.022],dark:[.02,.013,.01]},-1):null}let[u,d,m,g]=[As(i,l),Fs(i,l),ks(i,l),Cs(i)],M=Math.max(u,d,m,g);if(M<.12)return null;if(g===M){let b=(s-.011)/.037;return h({density:2.6*g,length:.0105-.002*kt(b),width:55e-5,lift:.2,hang:.03,clump:.15,stray:.3,under:.1,deep:.85,flow:Y([.75*c,.65,0],[c,.35-.9*kt(b),-.3],C(0,.4,b))},.06)}if(d===M)return h({density:2*d,length:.0115+.003*C(.01,.025,s),width:8e-4,lift:.22,flow:[c*(.25+32*s),-1,0]},.14);if(u>=m){let b=C(.035,.012,s)*C(-.07,-.09,r),x=C(-.045,-.02,r);return h({density:1.5*u,length:(.0125+.006*b)*(1-.45*x)*(.65+.35*C(.3,.9,u)),width:9e-4,lift:.36-.1*x,hang:.16,clump:.3,stray:.6,flow:Y([.12*c+.35*f,-1,.28+.25*b],[.08*c+.3*f,-.35,.95],C(-.25,-.85,e[1]))},.12+.24*b+.16*x)}let v=C(-.03,-.06,r);return h({density:m,length:.021-.008*v-.008*C(-.005,.02,a),width:.001,lift:.16,hang:.06,clump:.35,stray:.3,flow:Y([0,-1,-.42],[0,-.75,-.85],C(-.02,.02,a))},.08+.2*C(-.02,.01,a))}var vn=`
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
`,he=`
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
`;var gn=t=>`vec3(${t.map(e=>e.toFixed(4)).join(", ")})`,Ts=`${he}
const vec3 EYES = ${gn(Tt)};
const vec3 ARM = ${gn(G0)};
const vec3 OUT = ${gn(K0)};
const vec3 SHOULDER = ${gn(nt)};
const vec3 STITCH = vec3(0.62, 0.27, 0.075);
vec3 flesh = vec3(0.0);

// A line of a wrinkle, drawn as a groove: how deep it is at a distance d from it, w wide.
float groove(float d, float w) {
  return exp(-(d * d) / (w * w));
}

// The fine creases of cloth and leather that has been worn for years: the ridges of a noise, in two sizes.
float creases(vec3 q, float scale) {
  float a = 1.0 - abs(2.0 * noise3(q * scale + 0.7 * noise3(q * scale * 0.45)) - 1.0);
  float b = 1.0 - abs(2.0 * noise3(q * scale * 2.7 + 3.0) - 1.0);

  return pow(a, 5.0) + 0.45 * pow(b, 4.0);
}

// A stripe of half-width w about c in a pattern that repeats from 0 to 1.
float stripe(float x, float c, float w, float soft) {
  return smoothstep(w + soft, w - soft, abs(x - c));
}

// One set of threads of the tartan, across the cloth at at metres: broad dark bands, fine dark and pale lines.
vec3 threads(float at, vec3 ground, float soft) {
  float s = fract(at / 0.066);
  vec3 dark = vec3(0.028, 0.024, 0.03);
  vec3 c = mix(ground, dark, 0.94 * stripe(s, 0.24, 0.17, soft));

  c = mix(c, vec3(0.62, 0.4, 0.2), 0.8 * stripe(s, 0.24, 0.016, soft));
  c = mix(c, dark, 0.8 * stripe(s, 0.6, 0.02, soft));
  return mix(c, dark, 0.8 * stripe(s, 0.86, 0.02, soft));
}

// A row of stitches along a line: d how far from the line, along how far down it (metres), w the row's distance from it.
float stitches(float d, float along, float w, float pixel) {
  float near = 1.0 - smoothstep(0.0006, 0.0016, pixel);

  return near * smoothstep(0.0009, 0.0003, abs(d - w)) * smoothstep(0.42, 0.3, abs(fract(along / 0.0042) - 0.5));
}

void dress(inout vec3 n, inout vec4 colour, inout vec4 surface, inout vec2 detailed, inout float relief, inout float ao) {
  float pixel = length(fwidth(vLocal));
  float edge = 1.0 - max(dot(n, normalize(uCamera.xyz - vWorld)), 0.0);

  if (vMaterial == 0 || vMaterial == 10 || vMaterial == 11 || vMaterial == 12 || vMaterial == 13) {
    colour = uColor[vMaterial];
    surface = uSurface[vMaterial];

    // Pores and fine creases, blotches where the blood shows through, and freckles.
    vec3 q = vLocal;
    float pores = noise3(q * 1700.0) * (1.0 - smoothstep(0.15, 0.5, pixel * 1700.0));
    float grain = noise3(q * 700.0) * (1.0 - smoothstep(0.15, 0.5, pixel * 700.0));
    float blotch = noise3(q * 55.0) * 0.55 + noise3(q * 150.0 + 7.0) * 0.45;
    float spots = smoothstep(0.7, 0.95, noise3(q * 330.0 + 3.0)) * smoothstep(0.4, 0.7, noise3(q * 40.0 + 1.0));
    float lines = 0.0;

    if (vMaterial == 13) {
      pores = noise3(q * vec3(500.0, 60.0, 500.0));
    } else if (q.y < 1.25) {
      // His hands: the skin folded over each joint (see folds in body.js), and dry, in small lozenges, all over.
      float past = vFlow.x + 0.0026 * (noise3(q * 260.0) - 0.5);

      for (int i = -1; i < 2; i++) {
        lines += (0.75 - 0.3 * abs(float(i))) * groove(past - 0.0026 * float(i), 0.0006) * (0.4 + 0.9 * noise3(q * 300.0 + float(i) * 5.0));
      }

      lines *= vFlow.y;
      lines += 0.22 * creases(q, 210.0);
      lines *= 1.0 - smoothstep(0.0006, 0.0018, pixel);
      spots = max(spots, 0.8 * smoothstep(0.62, 0.85, noise3(q * 210.0 + 9.0)) * smoothstep(0.35, 0.6, noise3(q * 30.0)));
    }

    if (vMaterial != 12 && q.y > 1.5) {
      // The lines of his age: across the forehead, between the brows, from the corners of the eyes, beneath them.
      vec3 f = vec3(abs(q.x), q.yz - EYES.yz);
      float side = f.x - 0.0475;
      float r = length(vec2(side, f.y + 0.001));
      float a = atan(f.y + 0.001, side);
      float wave = 0.0022 * sin(q.x * 70.0) + 0.0012 * sin(q.x * 160.0 + 1.0);

      for (int i = 0; i < 3; i++) {
        lines += 0.8 * groove(f.y - 0.034 - 0.0095 * float(i) - wave * (1.0 + 0.4 * float(i)), 0.0011) * smoothstep(0.052, 0.03, f.x) * step(0.04, f.z);
      }

      for (int i = 0; i < 4; i++) {
        lines += 0.45 * groove((a + 0.7 - 0.45 * float(i) - 22.0 * r * (noise3(vec3(float(i) * 7.0, r * 90.0, 1.0)) - 0.5)) * r, 0.0005) * smoothstep(0.003, 0.007, r) * smoothstep(0.017, 0.008, r) * step(0.0, side + 0.002) * step(0.03, f.z);
      }

      lines += 0.9 * groove(f.x - 0.0068 - 0.08 * (f.y - 0.02), 0.0009) * smoothstep(0.009, 0.014, f.y) * smoothstep(0.032, 0.024, f.y) * step(0.06, f.z);
      lines += 0.55 * groove(f.y + 0.0105 + 6.0 * (f.x - 0.033) * (f.x - 0.033), 0.0006) * smoothstep(0.015, 0.02, f.x) * smoothstep(0.05, 0.044, f.x) * step(0.05, f.z);
      lines += 0.4 * groove(f.y + 0.0145 + 7.0 * (f.x - 0.032) * (f.x - 0.032), 0.0006) * smoothstep(0.018, 0.024, f.x) * smoothstep(0.048, 0.04, f.x) * step(0.05, f.z);
      lines *= 1.0 - smoothstep(0.0006, 0.0018, pixel);
    }

    colour.rgb *= vSkin.rgb * mix(vec3(0.93, 0.8, 0.78), vec3(1.07, 1.16, 1.16), blotch) * (0.9 + 0.12 * grain + 0.06 * pores) * (1.0 - vec3(0.1, 0.18, 0.22) * spots) * (1.0 - vec3(0.22, 0.32, 0.34) * min(1.0, lines));
    colour.a = mix(colour.a, 0.3, vSkin.w) * (0.86 + 0.3 * grain);
    detailed.x = pores * 0.6 + grain - 1.7 * lines;
    relief = 0.0003;
    flesh = colour.rgb;
    // (Skin is covered with down: seen at a slant it does not mirror what lies behind it, as glass would.)
    mirrored = 1.0 - 0.85 * smoothstep(0.35, 0.95, edge);
  } else if (vMaterial == 1) {
    // Flannel: a tartan, whose colour lies in its threads, half of them running round him and half down; the sleeves are cut
    // on their own. Its nap, brushed up, blurs it, and it is a little worn on its folds.
    vec3 q = vSkin.xyz;
    vec3 a = vec3(abs(q.x), q.yz) - SHOULDER;
    float down = dot(a, ARM);
    float sleeve = abs(q.x) - 0.172 + 0.14 * (q.y - 1.36);
    // (Over the shoulder the sleeve is flatter: its threads run on, and do not meet in a point.)
    vec2 t = sleeve > 0.0 ? vec2(atan(a.z, dot(a, OUT) + 0.07 * smoothstep(0.07, -0.05, down)) * 0.058 + 0.013, down) : vec2(atan(q.x, q.z + 0.012) * 0.165 + 0.0165, q.y);
    // (The collar is cut across, and the cuffs show the other side of the sleeve.)
    float collar = step(vFlow.z, 0.9);
    float cuff = (1.0 - collar) * step(0.216, down) * step(0.0, sleeve);
    float edge = min(vFlow.y, vFlow.z);
    float fuzz = noise3(q * 900.0);
    float soft = max(pixel * 9.0, 0.02);

    t = mix(t, vec2(atan(q.x, q.z + 0.04) * 0.09 + 0.02, vFlow.z + 0.012), collar);
    t.y = mix(t.y, 0.0085 - t.y, cuff);

    t += 0.0012 * (vec2(fuzz, noise3(q * 900.0 + 5.0)) - 0.5);

    vec3 warp = threads(t.x, uColor[1].rgb, soft);
    vec3 weft = threads(t.y, uColor[1].rgb, soft);
    // (Each thread over two and under two: from close by one sees them one by one.)
    float twill = smoothstep(0.35, 0.65, abs(fract((t.x + t.y) / 0.0016) - 0.5) * 2.0);
    float near = 1.0 - smoothstep(0.00025, 0.0007, pixel);

    colour.rgb = mix(warp, weft, mix(0.5, twill, near * 0.8));

    // (Its seams: at the shoulder, along the collar's edge, and the band down the front that has the buttons.)
    float seam = groove(sleeve, 0.0016) * (1.0 - collar) + groove(edge - 0.006, 0.0008) + 0.8 * groove(q.x - 0.0165, 0.001) * step(0.0, q.z) * step(q.y, 1.41) * (1.0 - collar);
    float lint = noise3(q * 60.0) * 0.6 + noise3(q * 190.0) * 0.4;

    colour.rgb *= (0.72 + 0.5 * lint) * (1.0 + 30.0 * clamp(vFlow.x, -0.006, 0.008)) * (1.0 - 0.45 * min(seam, 1.0));
    colour.rgb = mix(colour.rgb, vec3(dot(colour.rgb, vec3(0.3, 0.55, 0.15))) + 0.02, 0.12 + 0.1 * fuzz);
    ao = vSkin.w;
    colour.rgb *= mix(0.5, 1.0, vSkin.w);
    mirrored = 0.35;
    detailed.x = fuzz * 0.6 + twill * near * 0.5 + 0.5 * creases(q, 24.0) - 1.4 * seam;
    relief = 0.0011;
  } else if (vMaterial == 2) {
    // Denim: a twill, its blue warp worn off to the white within wherever it stands out: on folds, on the knees and the
    // thighs, along the edges and the seams; dark where it lies deep. It is dusty at the knees and at the hems.
    vec3 q = vSkin.xyz;
    float edge = min(vFlow.y, vFlow.z);
    // (The trousers; the rest is what is sewn on: the bib, the straps, the pockets.)
    float cut = step(0.9, vFlow.z);
    float leg = cut * step(q.y, 0.86);
    float side = abs(q.x) - 0.104;
    float round = atan(q.x, q.z) * 0.16;
    // The seams, and the rows of stitches beside them: down the outside and the inside of the legs, up the middle, round the
    // waist and the hems; along the edges of what is sewn on.
    float outer = q.z - 0.004 * (1.0 - leg);
    float middle = step(0.84, q.y) * step(q.y, 1.05);
    float low = step(q.y, 0.5);
    float seams = cut * (groove(outer, 0.0024) * step(q.y, 1.05) + groove(q.x, 0.0024) * middle) + (1.0 - cut) * 0.5 * groove(edge - 0.0065, 0.0035)
      + cut * mix(groove(q.y - 1.055, 0.004), groove(edge - 0.0145, 0.003), low);
    float rows = cut * step(q.y, 1.04) * (stitches(outer * sign(side), q.y, 0.0045, pixel) + stitches(outer * sign(side), q.y, 0.0105, pixel))
      + cut * middle * stitches(abs(q.x), q.y, 0.004, pixel)
      + cut * (1.0 - low) * (stitches(q.y, round, 1.052, pixel) + stitches(q.y, round, 1.058, pixel)) + cut * low * stitches(edge, atan(q.z, side) * 0.08, 0.0125, pixel);

    if (cut < 0.5) {
      float run = vFlow.y < vFlow.z ? vFlow.z : vFlow.y;

      rows += stitches(edge, run, 0.0035, pixel) + stitches(edge, run, 0.0095, pixel);
    }

    float cloudy = noise3(q * 11.0) * 0.6 + noise3(q * 37.0) * 0.4;
    float slub = noise3(vec3(q.x * 700.0, q.y * 60.0, q.z * 700.0)) * (1.0 - smoothstep(0.0006, 0.002, pixel));
    float knee = exp(-pow((q.y - 0.51) / 0.1, 2.0)) * smoothstep(0.0, 0.07, q.z);
    float thigh = exp(-pow((q.y - 0.75) / 0.14, 2.0)) * smoothstep(0.02, 0.09, q.z) * smoothstep(0.95, 0.85, q.y);
    float seat = exp(-pow((q.y - 0.9) / 0.09, 2.0)) * smoothstep(-0.06, -0.12, q.z);
    float worn = 0.3 + 0.28 * knee + 0.22 * thigh + 0.16 * seat + 0.34 * (cloudy - 0.5) + 60.0 * clamp(vFlow.x, -0.005, 0.007) + 0.26 * smoothstep(0.0045, 0.0, edge) * cloudy + 0.12 * (slub - 0.5)
      + 0.2 * cut * groove(outer - 0.0075, 0.004) * noise3(vec3(1.0, q.y * 160.0, 1.0));

    colour.rgb = exp(mix(log(vec3(0.034, 0.046, 0.08)), log(vec3(0.33, 0.42, 0.55)), clamp(worn, 0.0, 1.0))) * uColor[2].rgb;

    float twill = abs(fract((q.x + q.z + q.y * 1.7) / 0.0011) - 0.5) * 2.0;
    float near = 1.0 - smoothstep(0.0001, 0.00028, pixel);

    colour.rgb *= mix(1.0, 0.7 + 0.6 * twill, near) * (1.0 - 0.4 * min(seams, 1.0));
    colour.rgb = mix(colour.rgb, STITCH * (0.7 + 0.5 * cloudy), min(rows, 1.0) * 0.85);

    float dust = (0.55 * knee + 0.6 * smoothstep(0.17, 0.04, q.y) * cut) * smoothstep(0.35, 0.75, noise3(q * 23.0) * 0.6 + noise3(q * 90.0) * 0.4);

    colour.rgb = mix(colour.rgb, vec3(0.2, 0.145, 0.095), dust * 0.6);
    ao = vSkin.w;
    colour.rgb *= mix(0.55, 1.0, vSkin.w);
    mirrored = 0.4;
    detailed.x = twill * near * 0.4 + slub * 0.5 + 0.35 * creases(q, 13.0) - 2.0 * seams + 0.8 * rows;
    relief = 0.0011;
  } else if (vMaterial == 6 || vMaterial == 7) {
    // Boots: oiled leather, scuffed pale on the toes and the heels, creased across where the foot bends, muddy at the welt;
    // the sole of black rubber, ribbed along its side.
    vec3 q = vSkin.xyz;
    float grain = noise3(q * 420.0) * 0.6 + noise3(q * 1100.0) * 0.4;
    float mud = smoothstep(0.045, 0.012, q.y + 0.02 * (noise3(q * 70.0) - 0.5)) * (0.25 + 0.55 * smoothstep(0.3, 0.7, noise3(q * 45.0) * 0.5 + noise3(q * 210.0) * 0.5));

    if (vMaterial == 6) {
      // (Creased across, where the foot bends.)
      float wave = q.z * 88.0 + 0.8 * noise3(q * 48.0) + 2.4 * noise3(q * 17.0);
      float bend = pow(1.0 - abs(2.0 * fract(wave) - 1.0), 5.0) * smoothstep(0.035, 0.06, q.z) * smoothstep(0.105, 0.085, q.z) * noise3(q * 60.0 + 4.0) * 1.4;
      float scuff = smoothstep(0.45, 0.8, noise3(q * 60.0) * 0.5 + noise3(q * vec3(210.0, 330.0, 210.0)) * 0.5) * (smoothstep(0.1, 0.16, q.z) + 0.8 * smoothstep(-0.04, -0.075, q.z) + 0.25);
      float cap = groove(q.z - 0.105 + 2.2 * (abs(q.x) - 0.115) * (abs(q.x) - 0.115), 0.0012);

      colour.rgb *= (0.7 + 0.5 * noise3(q * 26.0)) * (0.85 + 0.3 * grain) * (1.0 - 0.4 * bend) * (1.0 - 0.55 * cap);
      colour.rgb = mix(colour.rgb, vec3(0.33, 0.19, 0.1), 0.6 * scuff);
      colour.a = mix(colour.a, 0.75, scuff);
      detailed.x = grain * 0.5 - 2.4 * bend - 2.0 * cap;
      relief = 0.0009;
    } else {
      float ribs = step(0.004, q.y) * step(q.y, 0.015) * sin((q.x + q.z) * 900.0) * (1.0 - smoothstep(0.0008, 0.0025, pixel));

      colour.rgb *= 0.8 + 0.4 * grain + 0.3 * ribs;
      detailed.x = ribs + grain * 0.4;
      relief = 0.0006;
    }

    colour.rgb = mix(colour.rgb, vec3(0.24, 0.165, 0.1), 0.75 * mud);
    colour.a = mix(colour.a, 0.9, mud);
    ao = vSkin.w;
    colour.rgb *= mix(0.5, 1.0, vSkin.w);
  } else if (vMaterial == 8 || vMaterial == 15) {
    colour.rgb *= 0.75 + 0.4 * noise3(vSkin.xyz * 380.0);
    colour.a *= 0.8 + 0.5 * noise3(vSkin.xyz * 700.0);
    ao = vSkin.w;
  } else if (vMaterial == 9 || vMaterial == 14) {
    vec3 q = vSkin.xyz;
    float knit = vMaterial == 9 ? sin(q.x * 4200.0) : sin((q.x + q.y + q.z) * 2600.0);
    float near = 1.0 - smoothstep(0.0003, 0.0009, pixel);

    colour.rgb *= (0.92 + 0.1 * knit * near) * (0.86 + 0.26 * noise3(q * 90.0)) * mix(0.5, 1.0, vSkin.w);
    detailed.x = knit * near;
    relief = 0.0003;
    ao = vSkin.w;
  } else if (vMaterial == 3) {
    // The eye: the white, with its veins and in the shade of the lids; the iris, its fibres running to the pupil, dark at
    // its rim, and brighter where the light comes through the cornea to its lower half.
    vec2 e = vSkin.xy;
    float r = length(e);
    float a = atan(e.y, e.x);
    float fibres = noise3(vec3(cos(a) * 9.0, sin(a) * 9.0, r * 5.0)) * 0.55 + noise3(vec3(cos(a) * 24.0, sin(a) * 24.0, r * 9.0)) * 0.45;
    vec3 iris = mix(vec3(0.045, 0.085, 0.095), vec3(0.19, 0.25, 0.24), fibres) * mix(vec3(1.0), vec3(1.5, 1.0, 0.55), smoothstep(0.32, 0.17, r));

    iris *= mix(1.5, 0.35, smoothstep(-0.3, 0.33, e.y)) * (1.0 - 0.85 * smoothstep(0.38, 0.48, r)) * smoothstep(0.14, 0.175, r);

    float veins = smoothstep(0.7, 0.85, noise3(vec3(e * 7.0, 3.0) + noise3(vec3(e * 16.0, 1.0)))) * smoothstep(0.55, 0.95, abs(e.x));
    vec3 white = mix(vec3(0.52, 0.45, 0.4), vec3(0.5, 0.25, 0.2), 0.6 * smoothstep(0.7, 1.15, abs(e.x)) + 0.3 * veins);

    white *= 1.0 - 0.7 * smoothstep(-0.05, 0.4, e.y);
    colour.rgb *= mix(iris, white, smoothstep(0.475, 0.52, r));
  } else if (vMaterial == 4) {
    // Straw, plaited into a braid and sewn round and round: each round lies over the next, its straws crossing at a slant.
    float row = vSkin.x / 0.0075;
    float across = fract(row);
    float at = vSkin.y * 6.2832 * vSkin.z / 0.0042 + floor(row) * 0.37;
    float plait = at + abs(across - 0.5) * 2.2;
    float near = 1.0 - smoothstep(0.0006, 0.0022, pixel);
    float straw = 0.5 + 0.5 * cos(6.2832 * plait);
    vec2 cell = vec2(floor(plait), floor(row) * 2.0 + step(0.5, across));
    float own = hash13(vec3(cell, 1.0));
    float edge = smoothstep(0.0, 0.16, across) * (1.0 - 0.6 * smoothstep(0.86, 1.0, across));
    float old = noise3(vLocal * 24.0) * 0.6 + noise3(vLocal * 90.0) * 0.4;

    colour.rgb *= mix(1.0, (0.62 + 0.38 * straw) * (0.72 + 0.56 * own) * (0.45 + 0.55 * edge) * 1.22, near) * mix(vec3(0.72, 0.62, 0.5), vec3(1.12, 1.1, 1.06), old);
    // (Dark from sweat above the ribbon, and within in his shade.)
    colour.rgb *= mix(vec3(1.0), vec3(0.6, 0.5, 0.4), smoothstep(0.05, 0.03, abs(vSkin.z - 0.085)) * 0.0 + 0.45 * vSkin.w);
    detailed.x = (straw * 0.5 + edge * 1.6) * near;
    relief = 0.0007;
  } else if (vMaterial == 5) {
    float ribs = sin(vSkin.y * 6.2832 * 0.086 / 0.0011);
    float near = 1.0 - smoothstep(0.0002, 0.0006, pixel);

    colour.rgb *= (0.9 + 0.12 * ribs * near) * (0.8 + 0.4 * noise3(vLocal * vec3(60.0, 160.0, 60.0))) * (vSkin.x < 0.1 || vSkin.x > 0.9 ? 0.75 : 1.0);
    detailed.x = ribs * near;
    relief = 0.0002;
  }
}

vec3 finish(vec3 n, vec3 v, float shadow) {
  if (vMaterial == 0 || vMaterial == 10 || vMaterial == 11 || vMaterial == 12 || vMaterial == 13) {
    // Light that goes into the skin comes out again beside where it went in, the red the furthest: past the edge of the
    // shade the skin glows red.
    float l = dot(n, uLightDir.xyz);
    vec3 wrap = vec3(0.6, 0.32, 0.25);
    vec3 round = max((l + wrap) / (1.0 + wrap), 0.0) / (1.0 + wrap) - max((l + 0.25) / 1.25, 0.0) / 1.25;
    vec3 light = flesh / PI * uLightColor.rgb * uLightDir.w * mix(0.25, 1.0, shadow) * max(round, vec3(0.0)) * vec3(1.0, 0.7, 0.6);

    if (vMaterial == 12) {
      // (An ear lets the light through.)
      light += flesh * vec3(1.0, 0.25, 0.14) / PI * uLightColor.rgb * uLightDir.w * max(-l, 0.0) * 0.5;
    }

    if (vSkin.w > 0.01) {
      vec4 m = mirrors(n, v, 0.0);

      light += vSkin.w * (irradiance(vec3(0.0, 1.0, 0.0)) / PI * m.x * (0.004 + 0.05 * m.w) + vec3(0.03 * m.y + 0.02 * m.z));
    }

    return light;
  }

  if (vMaterial == 3) {
    vec4 m = mirrors(n, v, 1.0);
    vec3 sky = irradiance(vec3(0.0, 1.0, 0.0)) / PI * vec3(0.75, 0.95, 1.3);

    m.x *= 1.0 - 0.85 * smoothstep(0.05, 0.35, vSkin.y);
    return sky * m.x * (0.02 + 0.6 * m.w) + vec3(1.0, 0.98, 0.95) * (m.y * 1.6 + m.z * 1.3);
  }

  return vec3(0.0);
}
`;function P1(t,e){let o=Qt(e,.0105);return t.map(n=>{let c=n.positions.length/3,i=ao(n,o,{reach:13,rays:36,ground:0}),s=n.was??n.positions,r=new Float32Array(c*4),a=new Float32Array(c*3);for(let l=0;l<c;l++)r.set([s[l*3],s[l*3+1],s[l*3+2],Math.max(.3,i[l])],l*4),a.set([n.crest?n.crest[l]:0,...n.edge?n.edge.subarray(l*2,l*2+2):[1,1]],l*3);return{positions:n.positions,normals:n.normals,indices:n.indices,extra:n.extra,skin:r,flow:a}})}var ue={skeleton:It,hips:.93,arm:{shoulder:nt,elbow:Ct,wrist:xo,along:G0,out:go,grip:.075},create(t,e=24e3){let o=[Ms(),ys()],{field:n,meshes:c}=Es(o),i=ds(),s=ws(hs(),n),r=Qt([...i,...s],.005),a=i.map(h=>{let u=ao(h,r,{reach:14}).map(d=>Math.max(.3,d));return{...h,open:u,skin:la(h,u)}}),l=ce(t,re(Gt([...c,a[0],a[2]]),Ds,e,5)),f=dt(t,Gt([...c,...o,...a,...P1(s,[...s,...i,...c.slice(0,2),o[0]])]),{skin:Ts,coat:!0,hair:l});return f.skeleton(It),f.hair=l,f},dress(t,e,o=[.44,.09,.02]){let n=e?.88:1,c=r=>r.map(a=>a*n),i=c([1,.46,.262]),s=(r,a,l,f={})=>t.material(r,{color:c(a),roughness:l,...f});t.hair.dim(n),[0,11,12].forEach(r=>t.material(r,{color:i,roughness:.52})),t.material(10,{color:i,roughness:.4}),t.material(13,{color:[i[0]*1.05,i[1]*1.15,i[2]*1.2],roughness:.3}),s(1,o,.95,{sheen:.35}),s(2,[1,1,1],.9,{sheen:.12}),s(3,[1,1,1],.4,{glow:e?.06:0}),s(4,[1.35,.8,.29],.62,{sheen:.1}),s(5,[.075,.035,.025],.75,{sheen:.2}),s(6,[.15,.072,.036],.5),s(7,[.03,.027,.025],.8),s(8,[.75,.52,.25],.35,{metalness:1}),s(9,[1,.86,.66],.9,{sheen:.2}),s(14,[.42,.27,.13],.8),s(15,[.3,.2,.12],.35)}};var Bs=2*Math.PI,Ls=9e4,xn=[0,.795,.555],$t=1.36,Eo=[Math.cos(.22),Math.sin(.22)],wn=([t,e,o])=>[t,e*Eo[0]-o*Eo[1],e*Eo[1]+o*Eo[0]],fa=([t,e,o])=>[t,e*Eo[0]+o*Eo[1],o*Eo[0]-e*Eo[1]],qe=(t,e,o)=>Q(xn,t0(wn([t,e,o]),$t)),Hs=([t,e,o])=>t0(fa([t,e-xn[1],o-xn[2]]),1/$t),Ut={at:t=>qe(.0425*t,.0015,0),radius:.0141*$t,axis:t=>U0([.86*t,.05,.5]),slant:.34},Le={outer:.0088*$t,inner:.0112*$t,upper:.0043*$t,lower:.0041*$t,rows:[[-2e-4,1e-4,10],[6e-4,.0012,10],[.0022,.002,10],[.0022,.002,11],[.0042,.0022,11],[.0072,.0016,11],[.0098,8e-4,11],[.0122,4e-4,11],[.0146,4e-4,11],[.0172,-.003,11]]},Rs=[[1,[.93,.33,-.13],[.3,-.12,.94]],[-1,[.78,.07,.5],[-.35,-.02,.92]]].map(([t,e,o])=>{let n=U0(e),c=yt(U0(o),n);return{side:t,at:[.045,.012,-.044],out:n,open:c,wide:Z0(c,n)}}),ia=[[.0058,-.0292,.1412],[.0098,-.0246,.1405],[.0146,-.0222,.1366],[.0172,-.0196,.13]],q1=[[-.0425,.043],[-.0482,.053],[-.0512,.068],[-.0524,.086],[-.0522,.104],[-.0508,.12],[-.0498,.142]],bo=[[1,0,[0,.55,0]],[2,1,[0,.6,.31],.08],[3,2,[0,.775,.415],.05],[4,3,qe(0,-.046,-.04),.012],[5,1,[.078,.46,.255],.06],[6,5,[.07,.212,.24],.025],[7,1,[-.078,.46,.255],.06],[8,7,[-.07,.212,.24],.025],[9,1,[.085,.63,-.265],.045],[10,9,[.093,.425,-.205],.05],[13,10,[.078,.262,-.34],.025],[11,1,[-.085,.63,-.265],.045],[12,11,[-.093,.425,-.205],.05],[14,12,[-.078,.262,-.34],.025],[15,1,[0,.69,-.385],.03]],H1=(t,e)=>{let o=Z0(e,t);return[Math.atan2(o[2],e[2]),-Math.asin(t[2]),Math.atan2(t[1],t[0])]};function Ss([t,e,o],[n,c],i,s,r){let a=(d,m=0)=>[t+(n-t)*d,e+(.082-e)*d,o+(c-o)*d-m],[l,f,h,u]=r?[.0198,.0122,.0148,.031]:[.0195,.0112,.0138,.022];return[...O(z([t,e,o+(r?-.002:.004)],r?[.0205,.034,.029]:[.0245,.034,.0285],.016,i,0),i,s),...r?O(z([t,e+.015,o-.031],[.012,.021,.014],.014,i,0),i,s):[],...O(V(a(.02),a(1),[l,l*.88],.014,i,0),i,s),...O(V(a(.08,h),a(.94,h),[f,f*.92],.011,i,0),i,s),...O(z([n,.081,c],[.0205,.0215,.0215],.012,i,0),i,s),...[-.0125,.0125].flatMap(d=>[...O(z([n+d*.95,.069,c-.0235],[.0074,.0125,.0078],.003,i,2,[.75,0,0]),i,s),...O(V([n+d*.7,.07,c+.002],[n+d,.038,c+u],[.0175,.0165],.008,i,0),i,s),...O(z([n+d*1.02,.0135,c+u+.002],[.0128,.0195,.0285],.002,i,2,[.62,0,0]),i,s),...O(z([n+d*1.02,.008,c+u-.008],[.0125,.0135,.02],.004,i,2),i,s)]),...O(B0(on([n,.0545,c+u+.0605],[.06,.05,.03],.001,.003,i,2,[-.66,0,0])),i,s),...O(B0(on([n,-.03,c+u],[.06,.03,.09],.001,.0015,i)),i,s)]}function R1(){let t=[z([0,.5,-.06],[.156,.206,.26],.08,1,0),z([0,.645,-.2],[.11,.126,.165],.07,1,0),z([0,.49,.2],[.116,.184,.165],.08,1,0),V([0,.638,.24],[0,.704,-.15],[.045,.06],.05,1,0),V([0,.7,-.2],[0,.652,-.36],[.064,.048],.05,1,0),z([0,.66,.255],[.03,.03,.065],.035,1,0),...O(z([.09,.53,.235],[.04,.145,.082],.05,1,0,[.3,0,0])),z([0,.425,.275],[.077,.105,.082],.06,1,0),...O(z([.082,.728,-.15],[.026,.02,.036],.035,1,0)),...O(z([.05,.648,-.385],[.021,.024,.018],.025,1,0)),...O(B0(z([.162,.655,-.075],[.036,.05,.06],.05,1))),...O(B0(z([.182,.54,-.112],[.042,.11,.024],.03,1,0,[-.2,0,0]))),...O(B0(on([.178,.318,-.088],[.052,.082,.112],.03,.006,1,0,[.36,.1,.16]))),...O(B0(z([.17,.52,.135],[.036,.13,.024],.035,1,0,[.28,0,0]))),z([0,.55,.35],[.066,.1,.088],.06,2,0),V([0,.6,.35],[0,.8,.436],[.056,.042],.04,2,0),V([0,.565,.365],[0,.725,.448],[.08,.046],.05,2,0),...O(V([.078,.46,.25],[.07,.218,.24],[.052,.027],.04,5,0),5,7),...O(z([.081,.368,.24],[.034,.075,.046],.035,5,0),5,7),...O(z([.08,.36,.198],[.02,.034,.024],.03,5,0),5,7),...O(V([.085,.63,-.265],[.093,.43,-.2],[.084,.058],.05,9,0),9,11),...O(z([.072,.53,-.305],[.052,.15,.076],.05,9,0,[-.1,0,0]),9,11),...O(V([.093,.425,-.205],[.078,.27,-.338],[.053,.0235],.035,10,0),10,12),...O(z([.087,.385,-.258],[.036,.078,.05],.035,10,0,[.7,0,0]),10,12),...O(V([.081,.385,-.342],[.078,.283,-.37],[.016,.0118],.025,10,0),10,12),V([0,.69,-.385],[0,.692,-.485],[.022,.011],.025,15,0)],e=[...Ss([.07,.212,.24],[.069,.242],6,8,!1),...Ss([.078,.262,-.34],[.074,-.336],13,14,!0)],o=[z([0,-.006,-.05],[.045,.05,.054],.03,3,0),z([0,.015,-.018],[.041,.0285,.046],.025,3,0),...O(z([.0375,.011,-.001],[.018,.0165,.024],.018,3,0)),V([0,-.021,.012],[0,-.033,.108],[.037,.0235],.03,3,0),z([0,-.001,.05],[.018,.0145,.07],.018,3,0),...O(z([.03,-.024,.032],[.012,.017,.036],.02,3,0)),...O(z([.028,-.06,-.004],[.0175,.044,.05],.028,3,0)),V([0,-.024,-.05],[0,-.026,-.084],[.05,.043],.04,3,0),...O(B0(z([.044,-.022,.05],[.0145,.0125,.034],.016,3))),...O(B0(z([.052,-.013,-.036],[.011,.016,.022],.014,3))),...O(B0(z([.0485,5e-4,.001],[.0165,.0095,.0145],.004,3)))],n=[V([0,-.0305,.085],[0,-.0325,.113],[.0238,.0212],.01,3,0),...O(z([.0108,-.0295,.1195],[.0142,.0195,.0205],.012,3,0)),...O(z([.0088,-.0405,.1215],[.0132,.0102,.0172],.008,3,0)),...O(z([.0088,-.0195,.1295],[.0088,.0066,.0092],.007,3,0)),...O(V([.0222,-.0405,.046],[.0206,-.0442,.068],[.006,.0068],.008,3,0)),...O(V([.0206,-.0442,.068],[.0165,-.0446,.1],[.0068,.0076],.008,3,0)),...O(z([.0102,-.0278,.1332],[.0058,.0058,.0058],.004,3,0)),z([0,-.0292,.1348],[.0052,.0094,.0052],.005,3,0),...ia.slice(1).flatMap((v,b)=>O(B0(V(ia[b],v,[[.0026,.0034,.0027][b],[.0034,.0027,.0012][b]],.0016,3)))),B0(V([0,-.032,.1432],[0,-.0475,.1402],[5e-4,8e-4],.002,3)),z([0,-.0482,.07],[.0165,.0045,.052],.002,3,7)],c=[V([0,-.078,-.018],[0,-.0605,.094],[.0265,.0136],.02,4,0),z([0,-.0572,.1105],[.0142,.01,.0165],.01,4,0),...O(V([.0205,-.0515,.05],[.0192,-.0562,.07],[.0052,.0062],.01,4,0)),...O(V([.0192,-.0562,.07],[.0138,-.0568,.102],[.0062,.0064],.01,4,0)),B0(z([0,-.0465,.07],[.0125,.0055,.042],.002,4,7))],i=Rs.flatMap(({side:v,at:b,out:x,open:w})=>{let I=H1(x,w),A=(T,H=0)=>Q(b,Q(t0(x,T),t0(w,H)));return[z(A(.005),[.0165,.0155,.0145],.012,3,0,I),z(A(.041),[.041,.0178,.0096],.01,3,0,I),z(A(.069,-.0015),[.0245,.0106,.0054],.014,3,0,I),B0(z(A(.042,.0076),[.043,.015,.0104],.003,3,12,I))].map(T=>O(T)[v>0?0:1])}),s=[0,-.062,.084],r=(v,b,x)=>Q(s,t0(fa([v,-b,x]),1/$t)),a=[[.001,.058,.02,0],[.011,.036,.006,-.002],[-.01,.042,.004,.012],[.002,.03,-.012,-.012]].map(([v,b,x,w])=>V(r(v*.8,-.012,w),r(v*1.1,b,w*.4+x),[.0082,.0024],.002,4,5)),l=bo.map(([v,b,x,w])=>[v,b,Hs(x),w&&w/$t]),f=(v,b)=>{let x=W0({shapes:v,step:b,skeleton:l});for(let w=0;w<x.positions.length;w+=3)x.positions.set(qe(...x.positions.subarray(w,w+3)),w),x.normals.set(wn(x.normals.subarray(w,w+3)),w);return x},h=[];[-.0085,-.0051,-.0017,.0017,.0051,.0085].forEach(v=>{h.push([Mt,{at:qe(v,-.0485,.1155-v*v*90),scale:[.0021,.0048,.0019]},[4,9]])});let u=[W0({shapes:t,step:.0115,skeleton:bo}),W0({shapes:e,step:.0052,skeleton:bo})],d=[f(o,.0042),f(n,.0021),f(c,.003),f(i,.0028),f(a,.003),nn(h),...[1,-1].flatMap(v=>[O1(v),ne(Ut.at(v),Ut.radius,Ut.axis(v),v,Ut.slant,3,3),ae(Ut.at(v),Ut.radius,Ut.axis(v),v,Ut.slant,Le,3)])],[m,g]=[Qt([...u,...d],.0125),Qt([u[0],...d.filter((v,b)=>b!==4)],.0055)],M=(v,b)=>{let x=ao(v,b,{reach:16}).map(w=>Math.max(.42,w));return{...v,open:x,skin:v.skin??Float32Array.from({length:x.length*4},(w,I)=>I%4<3?x[I>>2]:1)}};return Gt([...u.map(v=>M(v,m)),...d.map((v,b)=>b===4?v:M(v,g))])}function O1(t){let e=[[.027,.046,-.048],[.0305,.074,-.058],[.038,.104,-.078],[.049,.128,-.106],[.063,.142,-.14],[.08,.146,-.176],[.098,.139,-.212]].map(s=>Q(xn,s)),o=s=>{let r=Math.min(e.length-2,Math.floor(s*(e.length-1))),a=s*(e.length-1)-r,[l,f,h,u]=[-1,0,1,2].map(d=>e[Math.min(e.length-1,Math.max(0,r+d))]);return[0,1,2].map(d=>.5*(2*f[d]+(h[d]-l[d])*a+(2*l[d]-5*f[d]+4*h[d]-u[d])*a*a+(3*f[d]-l[d]-3*h[d]+u[d])*a*a*a))},n=.215,c=s=>.5+.5*Math.cos(Bs*s*n/.0032+2.2*Math.sin(s*23)),i=s=>Math.exp(-(((s-.34)/.012)**2))+.35*Math.exp(-(((s-.58)/.014)**2));return no(260,20,(s,r)=>{let a=o(s),l=U0(Q(o(Math.min(1,s+.01)),t0(o(Math.max(0,s-.01)),-1))),f=U0(yt([.93,0,.37],l)),h=Z0(l,f),u=Bs*r,m=((.0182-.0086*s)*Math.sqrt(1-s**7)+4e-4)*(1+.025*(c(s)-.5)*(1-s)-.05*i(s)),g=1.14+.1*Math.max(0,Math.sin(u))**6,M=Q(a,Q(t0(f,Math.cos(u)*m*.84),t0(h,Math.sin(u)*m*g)));return[M[0]*t,M[1],M[2]]},[3,4],(s,r)=>[s*n,r,c(s),i(s)])}var G1=(t,e,o)=>[0,1,2].map(n=>t[n]**(1-o)*e[n]**o),Se=[[3.1,2.3,1.45],[2.35,1.68,1.03],.6],Pe=[[2.2,1.3,.66],[.8,.45,.2],.5],N1=[[.62,.34,.17],[.2,.105,.05],.45],_1=[.98,.55,.42],de=(t,e,o)=>[Y(t[0],e[0],o*o),Y(t[1],e[1],Math.min(1,1.5*o)),t[2]+(e[2]-t[2])*o],U1=[[.285,.675,.03,.03,.55],[.36,.7,.09,.1,.42],[-.06,.755,.17,.06,.62],[.12,.69,.13,.04,.4],[.04,.64,.17,.05,.22],[-.27,.735,.1,.045,.42],[-.41,.625,.045,.075,.5],[-.375,.5,.03,.12,.4],[.2,.345,.022,.045,.5],[.02,.385,.075,.022,.28],[.06,.29,.06,.02,.3]];function J1(t,e){return kt(U1.reduce((o,[n,c,i,s,r])=>o+r*Math.exp(-(((e-n)/i)**2)-((t-c)/s)**2),0)*(.9+.3*g0(e*34+5,t*20,2)+.4*g0(e*150,t*60,4)))}var Ps=(t,e)=>e.slice(1).reduce((o,n,c)=>{let i=e[c],s=n.map((a,l)=>a-i[l]),r=kt(s.reduce((a,l,f)=>a+l*(t[f]-i[f]),0)/s.reduce((a,l)=>a+l*l,0));return Math.min(o,Math.hypot(...s.map((a,l)=>t[l]-i[l]-a*r)))},1/0);function W1(t,e,o,n,c,i){if(c===15){let _=C(-.39,-.47,o);return{density:n[2]<-.75?0:19,under:.2,width:.0012,lift:.17,hang:.22+.14*_,clump:.55,length:.066+.045*_,flow:[.2*i,-.05-.5*C(.1,-.6,n[1]),-1],paint:de(Se,de(Pe,N1,.7*C(-.2,-.8,n[1])*(1-_)),.62-.2*_),pink:0,deep:.9,stray:.1,plain:!0}}let s=c>=5&&c<=14,r=c<=8,a=s?C(r?.24:.28,.42,e):1,l=s?C(0,-.6,n[0]*i):0,f=C(-.2,-.75,n[2]),h=!s&&(c===2||o>.3)?1:0,u=kt((e-.32)/.4),d=C(.7,.98,n[1])*(h?.4:1),m=s?0:C(-.35,-.85,n[1]),g=s?0:C(-.12,-.3,o),M=C(.25,.8,n[2]),v=s?0:C(.425,.385,e+.02*g0(o*30,1,8))*C(.14,.05,o)*C(-.24,-.18,o),b=Y(Y([0,-1,-.28],[0,-.74,-.68],C(.1,.6,u)),[.2*i,-.25,-.97],C(.55,.95,n[1]));h&&(b=Y(Y([0,-.88,-.46],[0,-.7,-.72],C(.3,.9,n[1])),[.1*i,-1,0],M)),b=Y(Y(b,[.1*i,-.5,-.87],m),[0,-1,-.22],v*C(-.95,-.7,n[1])),s&&(b=Y([0,-1,r?-.06:.04],r?[0,-1,-.25]:b,a));let x=s?0:Math.exp(-(((o-.285)/.02)**2)-((e-.668)/.022)**2),w=s&&r?.85*C(.25,.8,n[2])*C(.165,.185,e)*C(.255,.235,e):0,I=s&&!r?.6*f*C(.2,.24,e)*C(.32,.28,e):0,A=s?C(.062,.05,e):0,T=.06+.08*g0(t*i*21,e*21,o*21),H=Math.max(s&&!a?0:J1(e,o)*a,w,I,.35*A)+T*(s?1-.4*a:.6);return{density:5.4+3.4*(1-a)+.8*h+.6*v+9*A,under:.22,width:.001-2e-4*(1-a)+3e-4*v,lift:.07+.03*d+.05*f*(s?a:0)+.08*A+.05*v,hang:.02+.12*m+.12*v,clump:.36-.2*(1-a)+.1*v+.3*x,length:.0085+(.0195+.006*d+.006*g)*a+.013*f*a*(s&&!r?1:0)+.026*v+.006*m+.009*A,flow:b,paint:de(Se,Pe,kt(H)),pink:.35*l+.25*m+.2*v,deep:.93-.4*x,stray:.09+.08*v+.3*x,plain:!0}}function K1(t,e,o,n,c,i,s,r){let{at:a,out:l,wide:f}=Rs[s>0?0:1],h=Q([e,o,n],t0(a,-1)),u=Dt(h,l),d=Dt(h,f),m=e>.047&&u>.004?C(.004,.018,u):0,g=C(.45,1,Math.hypot((u-.042)/.041,d/.0148));if(r===12)return{density:2.4+8*g,under:0,length:.017,width:6e-4,lift:.16,hang:.02,clump:.45,paint:de(Pe,Se,.4+.6*g),pink:0,deep:.85,stray:.2,lobe:g,flow:wn(l.map((A0,f0)=>(f0?1:s)*(A0-(d>0?.3:-.3)*f[f0]))),plain:!0};if(r===5)return{density:c[1]<-.7?0:26,under:.15,length:.042,width:.0012,lift:.02,hang:.05,clump:.75,flow:[0,-1,.16],paint:de(Se,Pe,.08+.2*C(.62,.57,t[1])),pink:0,deep:.88,stray:.03,plain:!0};let M=r===11,[v,b,x]=ee(Ut.axis(s),s,Ut.slant),w=Q(t,t0(Ut.at(s),-1)),[I,A,T]=[b,x,v].map(A0=>Dt(w,A0)),H=I<0?Le.inner:Le.outer,_=(A>0?Le.upper:Le.lower)*(1-Math.min(1,Math.abs(I)/H)**Ie),B=T>0?Math.hypot(Math.max(0,Math.abs(A)-_),Math.max(0,Math.abs(I)-H)):1,q=C(.03,-.05,n),D=C(.02,.035,e)*C(-.01,-.04,o),K=C(.022,.038,o)*C(-.012,-.035,n)*C(.036,.022,e),W=Y([.35*s,.12,-1],[.15*s,-.5,-.86],D);W=Y(W,A>0?[.4*s,.8,-.6]:[.3*s,-.8,-.5],C(.014,.002,B));let P=Ps([o,n],q1);W=Y(W,[.12*s,n>.09?0:.2,-1],n>.04?C(.012,.004,P):0);let U=.0072+.0055*q+.004*D+.012*K,$=7e-4+2e-4*q,j=13-3*q,n0=.1+.1*K;U*=(.45+.55*C(0,.014,B))*(1-.35*C(.08,.12,n))*(.4+.6*Math.max(C(.002,.013,P),C(.07,.055,n))),m&&(W=Y(W,l.map((A0,f0)=>f0?A0:A0*s),m),U=.0085,$=7e-4,j=12,n0=.12);let l0=n>.03&&(i===4?c[1]>.45:c[1]<-.8),u0=B*(1-.35*C(0,-.012,I)-.15*C(0,.006,A)),w0=n>.12?Ps([e,o,n],ia):1,_0=n>.12&&o<-.027&&o>-.0512&&i===3?Math.max(0,e-.0012-.1*(o+.05)):1,b0=Math.min(w0,_0+.002),I0=u0<(M?.0046:.009)||l0||b0<.0042||n>.045&&P<.0024,i0=n>.042?C(.0026,9e-4,P):0,V0=Math.max(C(.004,.001,u0),C(.0058,.0034,b0),i0),E0=Math.max(C(.0036,.002,w0),.75*i0),it=Math.max(C(.015,.003,u0),.4*C(.095,.125,n),.9*C(.011,.005,b0));return{density:I0?0:j*(1-.45*it),under:.26,length:U,width:$,lift:n0,hang:0,clump:.3+.1*q,flow:wn(W),paint:de(Se,Pe,.2+.14*g0(t[0]*40,t[1]*40,t[2]*40)+.12*q),pink:.2+.75*it,deep:.94,stray:.1,plain:!0,moist:V0,dim:E0}}function qs(t,e,o,n){if(n!==0&&n!==5&&n!==11&&n!==12)return null;let c=t[0]<0?-1:1,i=o===3||o===4,[,s,r]=i?Hs(t):t,a=i?K1(t,Math.abs(t[0])/$t,s,r,fa(e),o,c,n):W1(Math.abs(t[0]),t[1],t[2],e,o,c),l=g0(t[0]*15+3,t[1]*15,t[2]*11),f=(.45*g0(t[0]*12+7,t[1]*12,t[2]*12)+.35*g0(t[0]*32,t[1]*32+5,t[2]*32))*C(.01,.028,a.length);a.flow=yt(a.flow,e),a.flow=yt(a.flow.map((M,v)=>M+f*(e[(v+1)%3]*a.flow[(v+2)%3]-e[(v+2)%3]*a.flow[(v+1)%3])),e);let h=(3.05/(2.8+2.05*e[1]+.55*e[1]*e[1]))**.6,[u,d,m]=a.paint;a.light=u.map(M=>M*h*(1+.05*l)),a.dark=d.map(M=>M*h*(1+.05*l)),a.mean=m+.05*l,a.lift*=1+.35*l;let g=Y(G1(a.dark,a.light,a.mean).map(M=>M*(.72+.2*C(.03,.012,a.length))),_1,a.pink);if(a.skin=[...g,Math.log(a.light[1]/a.dark[1])],a.moist>0){let M=Y([.78,.4,.27],[.1,.04,.028],a.dim);a.skin=[...Y(g,M,a.moist),a.skin[3]*(1-a.moist)-a.moist]}return n===12&&(a.skin=[...Y([.11,.055,.038],[.95,.56,.42],a.lobe),.4]),a}var j1=`${vn}${he}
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
  } else if (vMaterial == 3 && uColor[3].a > 0.9) {
    // The eye, shut: the skin of the lids over the ball, and the line of the lashes where they meet.
    float line = abs(vSkin.y + 0.34 - 0.3 * vSkin.x * vSkin.x);

    colour.rgb *= mix(vec3(0.12, 0.07, 0.05), vec3(1.0), smoothstep(0.05, 0.17, line)) * (0.8 + 0.4 * noise3(vLocal * vec3(300.0, 900.0, 300.0)));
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
    // The rims of the lids (which are not seen when it is shut).
    colour.rgb = uColor[3].a > 0.9 ? uColor[3].rgb : colour.rgb * min(1.0, vSkin.b);
  }
}

// What its wet eyes mirror, and its nose, its lips and the rims of the lids a little.
vec3 finish(vec3 n, vec3 v, float shadow) {
  float wet = vMaterial == 3 || vMaterial == 10 ? 1.0 : bareness() * min(1.0, vSkin.b * 1.6);

  if (wet < 0.01 || (vMaterial == 3 && uColor[3].a > 0.9)) {
    return vec3(0.0);
  }

  float eye = vMaterial == 3 ? 1.0 : 0.0;
  vec4 m = mirrors(n, v, eye);
  vec3 sky = irradiance(vec3(0.0, 1.0, 0.0)) / PI * vec3(0.75, 0.95, 1.3);

  m.x *= 1.0 - 0.85 * eye * smoothstep(0.15, 0.45, vSkin.y);
  return wet * (sky * m.x * mix(0.003 + 0.04 * m.w, 0.018 + 0.8 * m.w, eye) + vec3(1.0, 0.98, 0.95) * (m.y * mix(0.02, 2.0, eye) + m.z * mix(0.012, 1.7, eye)));
}
`,Lt={neck:2,head:3,jaw:4,tail:15,root:bo[1][2].slice(1),poll:Q(bo[2][2],t0(bo[1][2],-1)).slice(1),mouth:Q(qe(0,-.047,.135),t0(bo[2][2],-1)).slice(1),create(t,e=Ls){let o=cn(R1(),qs),n=ce(t,re(o,qs,e,9),Ls),c=dt(t,o,{skin:j1,coat:!0,hair:n});return c.skeleton(bo),c.hair=n,c},dress(t,e,o=!1){let n=e?.85:1,c=[n,n,n];t.hair.dim(n),[0,5,11,12].forEach(i=>t.material(i,{color:c,roughness:1})),t.material(2,{color:[.62,.36,.15],roughness:.6}),t.material(3,o?{color:[1.5*n,.95*n,.66*n],roughness:1}:{color:c,roughness:.5,glow:e?.12:0}),t.material(4,{color:[1.02*n,.63*n,.35*n],roughness:.42}),t.material(7,{color:[.2,.05,.06],roughness:.6}),t.material(9,{color:[.7,.62,.42],roughness:.4}),t.material(10,{color:[.3*n,.13*n,.1*n],roughness:.5})}};var V1=2*Math.PI,St=(t,e,o)=>Math.min(o,Math.max(e,t)),Ns=t=>t*t*(3-2*t),He=(t,e,o)=>{let n=t-e;return n-=Math.round(n),Math.exp(-(n/o)*(n/o))},yn=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],Os=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],Ao=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],Mn=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],No=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],me=t=>Ao(t,1/(Math.hypot(t[0],t[1],t[2])||1));function Gs([t,e,o],n){let c=Math.cos(n),i=Math.sin(n),s=1-c;return[c+t*t*s,t*e*s-o*i,t*o*s+e*i,e*t*s+o*i,c+e*e*s,e*o*s-t*i,o*t*s-e*i,o*e*s+t*i,c+o*o*s]}function Y1(t,e){let o=new Array(9);for(let n=0;n<3;n++)for(let c=0;c<3;c++)o[n*3+c]=t[n*3]*e[c]+t[n*3+1]*e[3+c]+t[n*3+2]*e[6+c];return o}function Q1(t,e,o,n){let c=yn(t,e),i=yn(o,n),s=new Array(9);for(let r=0;r<3;r++)for(let a=0;a<3;a++)s[r*3+a]=o[r]*t[a]+n[r]*e[a]+i[r]*c[a];return s}var $1=(t,e)=>{let o=[e[0]-t[3],e[1]-t[7],e[2]-t[11]];return[t[0]*o[0]+t[4]*o[1]+t[8]*o[2],t[1]*o[0]+t[5]*o[1]+t[9]*o[2],t[2]*o[0]+t[6]*o[1]+t[10]*o[2]]},X1=(t,e)=>[t[0]*e[0]+t[4]*e[1]+t[8]*e[2],t[1]*e[0]+t[5]*e[1]+t[9]*e[2],t[2]*e[0]+t[6]*e[1]+t[10]*e[2]];function bn(t,{parent:e,upper:o,lower:n},c,i,s,r,a=0){let l=K=>[K[0]*i,K[1],K[2]],f=l(c.shoulder),h=l(c.elbow),u=Mn(l(c.wrist),Ao(l(c.along),c.grip)),d=Math.hypot(...No(h,f)),m=Math.hypot(...No(u,h)),g=me(No(h,f)),M=me(yn(g,[0,0,1])),v=t.bone(e),b=$1(v,s),x=X1(v,r),w=No(b,f),I=St(Math.hypot(...w),Math.abs(d-m)+.001,d+m-1e-4),A=me(w),T=No(x,Ao(A,Os(x,A)));Math.hypot(...T)<1e-6&&(T=No([0,-1,0],Ao(A,-A[1]))),T=me(T);let H=Math.acos(St((d*d+I*I-m*m)/(2*d*I),-1,1)),_=Mn(Ao(A,Math.cos(H)),Ao(T,Math.sin(H))),B=me(No(Mn(f,Ao(A,I)),Mn(f,Ao(_,d)))),q=me(yn(T,A)),D=Math.acos(St(Os(_,B),-1,1));t.orient(o,Q1(g,M,_,q)),t.orient(n,Y1(Gs(M,D),Gs(g,a)))}function _s(t,e,o,n){let[c,i]=[Math.hypot(...o),Math.hypot(...n)],s=St(Math.hypot(t,e),Math.abs(c-i)+.001,c+i-1e-4),r=Math.atan2(e,t),a=r-Math.acos(St((c*c+s*s-i*i)/(2*c*s),-1,1)),l=Math.atan2(s*Math.sin(r)-c*Math.sin(a),s*Math.cos(r)-c*Math.cos(a)),f=a-Math.atan2(o[1],o[0]);return[f,l-Math.atan2(n[1],n[0])-f]}function Us(t,e,o,n,c=0){let i=St(Math.hypot(t,e),.05,o+n-1e-4),s=Math.atan2(-e,-t),r=Math.acos(St((o*o+i*i-n*n)/(2*o*i),-1,1)),a=s-r,l=Math.PI-Math.acos(St((o*o+n*n-i*i)/(2*o*n),-1,1));return[a,l,-(a+l)+c]}function Js(t,e,o,n){return[-o*Math.cos(t)-n*Math.cos(t+e),-o*Math.sin(t)-n*Math.sin(t+e)]}function Ws(t,e,o=0){let n=[t,t+Math.PI].map(c=>{let i=(c/V1%1+1)%1,s=He(i,.72,.13),r=-(.38*Math.cos(c)+.02+.55*o*s)*e,a=(.1+.25*He(i,.12,.06)+(1.05+.9*o)*s)*e,l=(-.28*He(i,0,.045)+.45*He(i,.62,.06)-.12*He(i,.82,.08))*e;return{hip:r,knee:a,foot:l,swing:.3*Math.cos(c)*e}});return{legs:n,arms:n.map(c=>c.swing),elbows:n.map(c=>.25+.3*Math.max(0,-c.swing)),twist:.08*Math.sin(t)*e}}function ha(t,e=.62){let o=(t%1+1)%1;if(o<e)return[1-2*o/e,0];let n=(o-e)/(1-e);return[-1+2*Ns(n),Math.sin(Math.PI*n)]}function En(t){let e=t<.22?Math.sin(Math.PI/2*(t/.22)):t<.3?1-(t-.22)/.08:t>.86?Math.sin(Math.PI*((t-.86)/.14))*.6:0,o=St((t-.22)/.64,0,1);return{crouch:e,flight:Ns(o),height:Math.sin(Math.PI*o),tuck:Math.sin(Math.PI*St((t-.25)/.45,0,1)),push:Math.sin(Math.PI*St((t-.18)/.3,0,1)),land:Math.sin(Math.PI*St((t-.6)/.35,0,1))}}var Ks=96e3,Ge=[0,.855,.68],c0=(t,e,o)=>[Ge[0]+t,Ge[1]+e,Ge[2]+o],Oe={outer:.0125,inner:.0165,upper:.0062,lower:.0068,rows:[[-2e-4,1e-4,10],[3e-4,6e-4,10],[.0016,9e-4,10],[.0016,9e-4,11],[.0028,8e-4,11],[.0046,3e-4,11],[.0075,-.0055,11]]},Fo={at:t=>c0(.0387*t,.0012,-.0032),radius:.0115,axis:t=>[.2*t,.2,.9592],slant:.5},co=[[1,0,[0,.59,0]],[2,1,[0,.64,.22],.1],[3,2,[0,.82,.515],.05],[4,3,c0(0,-.05,-.045),.01],[5,1,[.085,.54,.2],.07],[6,5,[.08,.15,.235],.03],[7,1,[-.085,.54,.2],.07],[8,7,[-.08,.15,.235],.03],[9,1,[.08,.59,-.2],.08],[10,9,[.093,.415,-.135],.05],[13,10,[.085,.235,-.32],.03],[11,1,[-.08,.59,-.2],.08],[12,11,[-.093,.415,-.135],.05],[14,12,[-.085,.235,-.32],.03],[15,1,[0,.67,-.29],.04]];function Z1(){let t=(h,u,d,m)=>[...O(z([h,.036,u],[.046,.035,.058],.02,d,0),d,m),...[-.0325,-.011,.011,.0325].flatMap((g,M)=>O(z([h+g,.022,u+(M%3?.05:.036)],[.0138,.0205,.028],.006,d,0),d,m))],e=[z([0,.585,.16],[.125,.16,.165],.07,1,0),z([0,.57,.02],[.126,.168,.17],.07,1,0),z([0,.575,-.12],[.116,.165,.15],.07,1,0),z([0,.588,-.215],[.115,.12,.1],.06,1,0),z([0,.7,.17],[.075,.055,.11],.06,1,0),...O(z([.082,.59,.2],[.052,.125,.08],.05,1,0,[.25,0,0])),z([0,.465,.24],[.072,.06,.07],.05,1,0),V([0,.645,.25],[0,.79,.49],[.13,.105],.06,2,0),z([0,.605,.41],[.118,.152,.115],.06,2,0),z([0,.755,.35],[.085,.06,.12],.05,2,0),...O(V([.085,.54,.2],[.086,.4,.21],[.068,.05],.04,5,0),5,7),...O(z([.088,.415,.185],[.032,.038,.034],.03,5,0),5,7),...O(V([.086,.4,.21],[.08,.15,.235],[.048,.034],.03,5,0),5,7),...O(z([.08,.15,.24],[.035,.034,.036],.02,6,0),6,8),...O(V([.08,.145,.24],[.08,.06,.26],[.033,.034],.015,6,0),6,8),...t(.08,.28,6,8),...O(V([.08,.59,-.2],[.093,.415,-.135],[.098,.06],.05,9,0),9,11),...O(z([.085,.51,-.225],[.066,.145,.105],.05,9,0,[-.25,0,0]),9,11),...O(V([.093,.415,-.135],[.085,.235,-.32],[.058,.034],.035,10,0),10,12),...O(z([.09,.375,-.195],[.044,.08,.058],.03,10,0,[.7,0,0]),10,12),...O(z([.085,.235,-.327],[.03,.035,.035],.02,13,0),13,14),...O(V([.085,.23,-.322],[.083,.06,-.29],[.03,.031],.015,13,0),13,14),...t(.083,-.262,13,14),V([0,.67,-.29],[0,.58,-.345],[.036,.042],.04,15,0),V([0,.58,-.345],[0,.4,-.37],[.042,.042],.03,15,0),V([0,.4,-.37],[0,.27,-.365],[.042,.02],.03,15,0)],o=[z(c0(0,-.004,-.083),[.061,.054,.082],.04,3,0),...O(z(c0(.036,.02,-.105),[.034,.036,.05],.03,3,0)),...O(z(c0(.05,.036,-.112),[.026,.031,.04],.03,3,0)),z(c0(0,.01,-.026),[.049,.027,.05],.03,3,0),...O(z(c0(.033,.0165,-.004),[.023,.0105,.019],.015,3,0,[0,.25,.1])),...O(z(c0(.047,-.023,-.036),[.023,.022,.048],.03,3,0)),...O(z(c0(.045,-.052,-.055),[.028,.034,.042],.035,3,0)),V(c0(0,-.0255,-.005),c0(0,-.037,.09),[.035,.0255],.03,3,0),z(c0(0,-.009,.045),[.017,.011,.06],.015,3,0),...O(z(c0(.019,-.0495,.082),[.0214,.0252,.031],.012,3,0)),...O(z(c0(.029,-.055,.038),[.0125,.018,.052],.014,3,0)),z(c0(0,-.056,.081),[.0135,.0192,.0225],.008,3,0),...O(B0(z(c0(.0395,.001,.0125),[.0215,.0145,.0155],.006,3))),...O(z(c0(.082,.047,-.1),[.0265,.036,.0125],.016,3,0,[-.05,.4,-.3])),...O(z(c0(.0945,.075,-.103),[.0175,.0285,.0085],.012,3,0,[-.05,.4,-.35])),...O(B0(z(c0(.092,.053,-.0895),[.0165,.036,.0095],.004,3,0,[-.05,.4,-.32]))),...O(z(c0(.102,.097,-.104),[.0085,.0145,.006],.01,3,0,[-.05,.4,-.35])),...O(z(c0(.068,-.058,-.095),[.052,.075,.045],.04,3,0)),V(c0(0,-.098,-.06),c0(0,-.2,-.16),[.068,.092],.05,3,0),V(c0(0,-.032,-.17),c0(0,-.01,-.1),[.082,.062],.05,3,0)],n=[z(c0(0,-.058,.032),[.0255,.0085,.066],.002,3,7),...O(V(c0(.0365,-.0705,0),c0(.028,-.0735,.078),[.0035,.0025],.002,3,10)),V(c0(-.026,-.0735,.086),c0(.026,-.0735,.086),[.002,.002],.002,3,10)],c=[[.0405,-.0715,-.006,.0045],[.0355,-.0745,.02,.0052],[.0262,-.0772,.045,.0054],[.0152,-.0787,.068,.0056],[.0058,-.079,.079,.0058]],i=[V(c0(0,-.074,-.04),c0(0,-.0865,.06),[.029,.0185],.02,4,0),z(c0(0,-.089,.068),[.018,.0135,.016],.01,4,0),B0(z(c0(0,-.0655,.026),[.0185,.0115,.052],.003,4,7))],s=[...c.slice(1).flatMap(([h,u,d,m],g)=>O(V(c0(...c[g].slice(0,3)),c0(h,u,d),[c[g][3],m],.004,4,10))),V(c0(-.0058,-.079,.079),c0(.0058,-.079,.079),[.0058,.0058],.004,4,10),...O(z(c0(.0365,-.066,.004),[.0038,.0125,.0175],.004,4,10))],r=[z(c0(0,-.0635,.028),[.0195,.0105,.044],.002,4,8),z(c0(0,-.0682,.0618),[.0186,.0098,.021],.01,4,8)],a=[z(c0(0,-.029,.111),[.0232,.0152,.015],.005,3,2),...O(z(c0(.0102,-.0398,.1125),[.0116,.0124,.013],.006,3,2)),z(c0(0,-.0435,.1118),[.012,.0098,.011],.006,3,2),...O(B0(z(c0(.0112,-.0392,.1262),[.0056,.0052,.0085],.004,3,2)))],l=[],f=(h,u)=>Vt([[0,0],[h,0],[h*.97,u*.3],[h*.78,u*.6],[h*.45,u*.85],[h*.16,u*.98],[0,u]],14,1);return[1,-1].forEach(h=>{l.push([f(.0033,.0175),{at:c0(.0193*h,-.0765,.0742),turn:[.05,0,-.06*h]},[4,9]],[f(.0036,.017),{at:c0(.0205*h,-.057,.083),turn:[Math.PI,0,.08*h]},[3,9]]),[.0023,.0068,.0112].forEach(u=>l.push([Mt,{at:c0(u*h,-.0748,.0812-u*.42),scale:[.0019,.0028,.0014]},[4,9]],[Mt,{at:c0(u*h,-.0635,.0935-u*.3),scale:[.0027,.004,.002]},[3,9]]))}),[[.08,.28,6,8],[.083,-.262,13,14]].forEach(([h,u,d,m])=>[1,-1].forEach(g=>{[-.0325,-.011,.011,.0325].forEach((M,v)=>{l.push([Za(.0048,.022),{at:[(h+M)*g,.017,u+(v%3?.073:.059)],turn:[1.85,0,0]},[g>0?d:m,6]])})})),Gt([W0({shapes:e,step:.012,skeleton:co}),W0({shapes:o,step:.0045,skeleton:co}),W0({shapes:n,step:.0026,skeleton:co}),W0({shapes:i,step:.0026,skeleton:co}),W0({shapes:s,step:.0024,skeleton:co}),W0({shapes:r,step:.003,skeleton:co}),W0({shapes:a,step:.0013,skeleton:co}),nn(l),...[1,-1].flatMap(h=>[ne(Fo.at(h),Fo.radius,Fo.axis(h),h,Fo.slant,3,3),ae(Fo.at(h),Fo.radius,Fo.axis(h),h,Fo.slant,Oe,3)])])}var Jt=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],js=(t,e,o)=>[0,1,2].map(n=>t[n]**(1-o)*e[n]**o),Re=t=>We(t,[]),tc="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_",oc=["BxrfecBEAvgfdDEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DSROonnBSROonnBLKHmmlBPNLfeeFxwvffeExwvffeEKIFggeDAyvgfeAvutddcBvutddcBzzxeeeBzzxeeeB","BxrfecBBxrfecBEAvgfdDEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DSROonnBSROonnBLKHmmlBPNLfeeFuts888Clkk555BGEBbaaGsrp998Eoooa99CzzxeeeBzzxeeeBzzxeeeB","rmiecaBBxrfecBBxrfecBEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DNLI666ISQMkkjEEDBddcEFEDggfCtts887Eqqp665DAyxaa9Dusr988Ctsr777EzzxeeeBzzxeeeBzzxeeeB","rmiecaBrmiecaBBxrfecBBxrfecBEAvgfdDEAvgfdDDAwdcbCywtbaaBxvt998Cyxv998CFEAcbaDJIEfedDFECccbBEDB888EDCB999BIHF888CEDB888Auts555DPNL777DHGEddcEHGEfeeDrrr888Donn888Bxwu999FGDAhgfDyxvddcByxvddcByxvddcBzzxeeeB","zvqigeGrmiecaBrmiecaBBxrfecBBxrfecBICvigdzHCvigdCyuqdbaBvtqa98AyvsdcbBHEAfedCGFCcbbDzywaaaCCBzaaaDFECbbbEFECbbbFDCBaaaCAzyaaaCuutaaaCCAxcbbDIGDffeEvvu888Cxxw999Czyw887FJFAigfDvspcbazvspcbazAxsfdbCAxsfdbC","zvqigeGzvqigeGrmiecaBrmiecaBExrkheCxsmhebBAvqgebyEztgecCBxrhfcDEzugecBJEzdcaEGCxedbDEAwddbEHDzgfeDJFBgfdDIFAdcbEDAwaa9FDCAbbaCEDBkkjDJGCihgBIFAfedDywuaa9CCyvaa9EFAxcbaFBxucbaEBxtgfcCAxsfdbCAxsfdbCAxsfdbC","zvqigeGzvqigeGzvqigeGsnifc9CExpmidBAunjgdAwrmhebBEyrgdbBDxqlheBLEwqnjBGCwljgDFAuedbEKFAljgDRLEnliDTNGigeCMHBfdbEGCydcbEHFAfecGMKFmljFMIEhgeCIEzljhCJFCdcbEHBugecEMExhfcEJCvgebDKGAfdcGPJDljhCPJDljhCHAtolhD","CysolhBCysolhBCysolhBysmheaxwqjjfbzBunkgcCwsmfc9Dwsndb8zDwogeaGIBtplgyNHArnkDLExnkgDOIApmjBQKCjheCQKDkigEPIBhfdENHzjheDKGzkifFQMFnljHMHBljhCOJDpnlCNHBmkhCMDuokgCQEvnjfCPGwifcFKFzecaDTMEmkhEIDwmjgBHAtolhD","HCwlkiCHCwlkiCHCwlkiCGzqokfyBumjfbBCumifbCysleb8Dwrlec9BCwofdaDKDusoiCRNFxuqDRMFqnkDVNEpnjDUMDqokDYPFpmjGUMDsolBUMDnliGWOFomjETNEqokFMGzmkhDNHzqnkCMFxkhdENBrlhcFUGtsngDTIvlieEEysdb9DSJBqnkEUMCsokBMExmjgE","CBAponyNJDpnkGNJDpnkGJBrtohCIyookezDvneb8Fwqjeb8Btpkca7Dxsma86EPHzuqkzSOGvtoGTOHyvrDVOGspmCYOEwsnCTKBxtnCULBuqlCWNDpmjEYQGurmDWPGwtoFSKAtqlCSJzuqlDRHytoiDTFstngBXItpkeDZKxkhcINDsifcESLDsokGWOEwsnDXPFurmE","CBAponyCBAponyOKDwvsELDuyriBJzoqlfzEwngd8EDvmieaCztnca7Evqlca7CTLCmjfIUPHzwqEXQIEAvBWPGBxtEWNExtoDULAvrmCVLBvrmEUKAtpkC-RHvrmIYRIBwrDRIzwsmATIyxsmDQDrxqiARFsnjeEVHtmidD_NvlhcE_LwqlfFXPGCxrGXOEsplGZQHCytE","xvrrpnxxvrrpnxLHBqolEMFwAvnBMCrtohCIzplhcCBulfc8EFxpeb8Exqjfc8ETLClhcEUOGzwrBTMFyuqCVOHyuoBWPGAxrHVMDCxsCTJztpkEWOFCysEXQHDzuGUNEDysBNGyzupDSKAAtlAOCopkdGNDshfbFWKzeb9F_PAfdaG_SDtpiF_UHJDwBZQHzvqEZSKAxsG","AxstqmBAxstqmBCztljgyMGzzvpDNFvwrkzKBqpkfCBtlieaCxqhhe9CzsijfaCPJzmicFTNFyvrGLEwsoiAQJByunAWPIJFzAUOFFBvAVMDzunCWQHGAuzTOGFCxFRLDGBvCZTMCytAXPFxrkCQDpnicELExmjgEVLAkheD_PDqmiE_VIEAuC_TJIDxDZSKLHACZSKAxsG","CzunlhFCzunlhFvrmmjfAMHArojEQJAyunCKBrnkeCAtkc97ICulgc8FGyomicBPIxlieGXRJCytEJDxwsmCQJCDysATOGJFzBUOGHDxBTMEGBuATNFIEyCUQJJFyGUPINJCCZUNNICA-PGztlCRFsplfELDuplgE_UIrojD_WJwsnFUNEwrmE_TJIDxDZSKLHACZSKLHAC","DAuomiCDAuomiCytnlieAIExnkfwSMDxupEQJykgbEDvnb86HHzojfaGMFulieHRKzmjfJVRKvsoGHButpkAPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHETQLOLFvZWPSPJAZSJDyrCOFtpkfDRFtojeD_WKFzrGYQGkgdvKzorlfAKzorlfAZSKLHACZSKLHAC","GEAyvrECzumkgzxrlmjeDytmnjfxTMCxtoGNEulhdGFyofd9GOIzkhdGSLCkieISOGAytFOKFxupEHButpkAPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHETQLOLFvZWOUNEJ_RFFAtyUKzrmgG_OytngD_UHsniBNCspkfyKzorlfAKzorlfAKzorlfAZSKLHAC","HFBuspDEztkifBAuolieCCxqokfqPJAurlFIBslieHEyrdb8DOJBkieJSQMzxsFPNIAyvCOKFxupEOKFxupEPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHE_UKSJAF_UKSJAF-QFFzsAVKzztmF_TEtoiFTKynjdwRHxtmgxRHxtmgxRHxtmgxKzorlfAKzorlfA","DzvspmDEysljfAAunnjfAKFyqniwNIBsqlDLGznkhENLEmkgHQPKwvsGSQMzxsFPNIAyvCPNIAyvCOKFxupEOKFxupESQKLIECRPKMJEDSQKLICzVTMSNHD-ULUOHD-ULUOHD-ULUOHD-RIFztCYNAxsnE_UIzunDXLxnjdxULDrleDULDrleDULDrleDULDrleDULDrleD","HBvurmABwpnkfBxtnpkfuNJDrnkENIAqojGRPKywsBRPLqpnIQPKwvsGQPKwvsGPNIAyvCPNIAyvCPNIAyvCOKFxupESQKLIECRPKMJEDSQKLICz-UMOKED-UMOKED-UMOKED-UMOKED_TIBxrB_THyupC-ULEAuE_QDqlfxYSJsngCYSJsngCYSJsngCYSJsngCYSJsngC","HBvurmAwrmhfeBPNLnkgANHznlhCUPGpnjFTRNvuqGRPLqpnIRPLqpnIQPKwvsGQPKwvsGPNIAyvCPNIAyvCPNIAyvCSQKLIECRPKMJEDYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFHZTJJDwv_UIMGyw_WNEAvEXSJplhF_WMCwpF_WMCwpF_WMCwpF_WMCwpF_WMCwpF","wrmhfeBwrmhfeBPNLnkgAHBstpjBPNGwupETRNvuqGTRNvuqGRPLqpnIRPLqpnIQPKwvsGPNIAyvCPNIAyvCPNIAyvCPNIAyvCYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFH-QFNGzs_SHNGyt-WOvutD_UKAxty_WLMHBD_WLMHBD_WLMHBD_WLMHBD_WLMHBD"],ec=["tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeusomigewsomigew","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCCBAba9wJIGeeeuJIGeeeuJIGeeeuJIGeeeusomigewsomigewsomigewsomigew","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCCBAba9wCBAba9wVTQpppFVTQpppFsomigewsomigewsomigewsomigewsomigew","uutaaaDwvucbbCCBzbbaEEDChgfCEDBhhgDMKIjjiExwvca9AKJHa87zIHFjhgAYVRgecwsomigewsomigewsomigewsomigewsomigewsomigew","pppbbbDuut888GGFEdddCAAzdddDAzyggfAJIGjiiCDCB987FIHEba9ADByfeeBNMJdbaBpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbz","srr999FvutaaaFBAz888EEDCgggBJIGeeeEKJHjjjBIHFccbDIHF988CCAycbbDIGEfdcCpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbz","ttscccAAzyeeeCFECdddBONKeeeDFEDhhhAONLlllyOMKjjiCHGEfedCAzycccEwutihgAwutihgAwutihgApnkfdbzpnkfdbzeee655Eeee655E","qqqdddCBAzcccCHGFcccDMLJcccDNLJgggCLJHgggCKJHiiiDPOMlllDQOMgggBtsrfeeAtsrfeeAqpocbbzqpocbbzeee655Eeee655Eeee655E","rqqbbbDCBAcccDKJHgggCTRPeeeDNMKgggCKJHiihBEDCjjjEJIGjjjCPOLlllCGFDjiiFqpocbbzqpocbbzeee655Eeee655Eeee655Eeee655E","tssccczCCAfffCRQNiiiDVTQiiiETRPeeeEONKfffADCBhhhzJIGjjjCONKlllBIHFlllABAzbaaBeee655Eeee655Eeee655Eeee655Eeee655E","rrqccbCHGEffeCUSPpppEZWSoooDTROiiiDFFDdddCDCBcccDDCBgggAEECjjjDHGFhhhBGFDllkCxwv888Dxwv888Dxwv888DBAzlllzBAzlllz","zyxeeexSQOhhgGVTPxwvyVTQssrDRQNoonBFEDhhhFwwvdddAFEDgggyEDCfffCxwvdddCzzygggCCBAiiiGCBAiiiGBAzlllzBAzlllzBAzlllz","FECddcCTPLjigFWTPtsrGWUQvvuCQNKponDLJFponDHGEjjiBBAzggfACBAfffyyyxfffByxwdddEDCAiiixBAzlllzBAzlllzBAzlllzBAzlllz","FECfeeBPLHhgfFPKGrqoBWUQvvuCQNKponDLJFponDJGEjihAAzyhggzxwvdddByxweeeBwwveeeABAzcccCBBzeeeEBBzeeeEBBzeeeEAAyiiiJ","uts777EGCzjhgCLFCljhELFCljhENLJtrrAVTOponMVTOponMJHEiihxuutcccDyxweeeAssr888ArrqbbbAvvueeeyvvueeeyAAyiiiJAAyiiiJ","wtsaa9GKDzmjiyBwtigeyDAyihgGNLJtrrAWUQEDBDXUQxwuDVSMqpoFNKFcbbCxwvaa9EqqobbbDppoaaaBqppeeezxwveeeCAAyiiiJAAyiiiJ","GCyljiCTKEspmDXLDqnjDNGBtplCSQMzxvARQMqpoESQMnnlEYVOFEABWTMpooLMJCeeeDFBxbbbDywudddCuttcccDyyxdddEzzxdddIzzxdddI","HByoljCTKDzurAYLExrnFOFxvplBVQLwurBVTQrqpEVTOvusF-XQSQMB-XQSQNJVTPqqpFJIGddcACCAhhhvuttcccDyyxdddEzzxdddIzzxdddI","FAwuqoBUKEytqB_NGHzuDWJzDvpB_XQHCyE_ZTTROF-ZTNLIK_XRWTOD-XPUSLCWUNFFBzUSMyyvDMKHttrIDCAhhhxDCAhhhxzzxdddIzzxdddI","TROzusBVTQGCzD-VRMGDy-RILEyz_YTKFAC-ZVUSPzZZW-XTB_ZTUQMF-XOQOHyYVMFEzFZWOCByDQPJkkjHzzxcccFzzxcccFzzxcccFzzxcccF","TROzusBVTQGCzD_ZTRPNE-XTMJDBZWSECzB_YTFECzZWSJHFFYUQDAvD_VLLGzEZWLPNGAZWNLKFFXVOnnlKSRNoomFSRNoomFSRNoomFSRNoomF","TROzusB_YTVTQw_YTVTQw_YTIHFEXURtssHXVRjjjJVSNzxwEYQGJExy_TIJExC_VMWQJv_XMOLFAXVOponGNLJrqqwNLJrqqwNLJrqqwNLJrqqw","_YTNMKz_YTNMKz_YTNMKz--UHGEDWUQkjjDJHEhhhEMFxnlizYPEyupC_SHNHBG_TKWPHD_VMKIDDXVPAzxFNLJrqqwNLJrqqwNLJrqqwNLJrqqw","ZZYEDCDZZYEDCDZZYEDCD_ZTGFECWUQkjjDXNDyvqE_PDDxrDTLAFzsDXOFCxtFYRKKGCxWTMtsqETRNyxvHTRNyxvHTRNyxvHNLJrqqwNLJrqqw","ZZYEDCDZZYEDCDZZYEDCD_ZTGFEC_QCOGxD_QCOGxD_QDJDvBZPDICuz_RGJExz-UMMIDEWTMwwtFPOKBAyBPOKBAyBPOKBAyBPOKBAyBPOKBAyB","ZZYEDCDZZYEDCDZZYEDCDUKywsmCUKywsmC_QDqpoM_QDNHxA_RFHCxD_UJQKDyZTKLHCyWTLBAxGPOKBAyBPOKBAyBPOKBAyBPOKBAyBPOKBAyB","_WMFAxt_WMFAxtYMzOFvBYMzOFvBYMzOFvBYQHvsqG_QELEwz_SHEBvE_VJIEzAZWMROHD-XNzywE-XNzywE-XNzywEPOKBAyBPOKBAyBPOKBAyB","_YTpppI_WMFAxt_WMFAxtVKzCxrCVKzCxrC-PEvsoB_SFKDwA_UJAxtH_VLAxtHZWOQOJz_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFyPOKBAyB","_YTpppI_WMFAxt_WMFAxtXOFtroBTKAqolJ-PDpnkH_SGIDvF_VKQMFAZVMAyvGXVOzywD_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFy","_YTpppIYVStrpG_VQtqoEYOEpmkI-ODvroD-PEtqnD_TJMGAz_WMByvGZUNutrKQOMjiiDQOMjiiDQOMjiiD_YOKJFy_YOKJFy_YOKJFy_YOKJFy","XOHxuqE_RHzvqB-QGpljH_RGvsoF_PEwsoz-QFAxrC_RIEzuC_WLjihFSPLqqoAMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz_YOKJFy_YOKJFy","ZQFytnF_SIytoFXOFuqmC_SGBwrD_QGAvqy_RIAwsCZSIBxtzUQIihfDCAynnmCMLIfffzMLIfffzMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz","-THDztA-SIxsnFYPGxtpD_ULspmI-SICytCZRIusoFWRJutqCKIEjjiAIHFllkJIHFllkJIHFllkJMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz","_UIEAvA_TIFAwz_SIEAvC_VMyuqI_ULIEACXQJqnlCKHDrqoyIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJMLIfffzMLIfffzMLIfffz","_UKFBwA_SJFBxA_VLEBwB_XOJFAC_VOCywETLFolhwKHDrqoyIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJMLIfffz","_WKIEzA_VLEBxF_VLEBwB_XOJFAC_VOCywETLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJ","_WKIEzA_VLEBxF_VLEBxF_XOJFAC_VOCywETLFolhwTLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJ","_WKIEzA_VLEBxF_VLEBxF_VLEBxF_VOCywETLFolhwTLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJ"];function Qs(t){let e=t.length,o=t[0].length/7,n=t.flatMap(c=>Array.from({length:o},(i,s)=>Array.from({length:7},(r,a)=>{let l=tc.indexOf(c[s*7+a])/63;return a<6?2.4*l**2.2:l})));return(c,i)=>{let s=Math.min(o-1.001,Math.max(0,c-.5)),r=Math.min(e-1.001,Math.max(0,i-.5)),a=Math.floor(s),l=Math.floor(r),f=h=>{let u=(d,m)=>n[(l+m)*o+a+d][h];return(u(0,0)*(a+1-s)+u(1,0)*(s-a))*(l+1-r)+(u(0,1)*(a+1-s)+u(1,1)*(s-a))*(r-l)};return[[f(0),f(1),f(2)],[f(3),f(4),f(5)],f(6)]}}var nc=Qs(oc),ac=Qs(ec),Fn=.00115,Vs=[Math.sin(.4),Math.cos(.4)],kn=[Math.cos(.36),Math.sin(.36)],sc=(t,e,o)=>nc((640+(o*Vs[1]-t*Vs[0]-.1566)/Fn-150)/24,(262+(.775-e)/Fn-240)/24),rc=(t,e,o)=>ac(t/Fn/8,(248.5-(e*kn[0]-o*kn[1])/Fn-112)/8),Cn=[1.2,.95,.6],cc=[.31,.205,.14],An=[1.9,1.82,1.7];function lc(t,e,o,n,c,i){let s=c>=5&&c<=14,r=c===15,a=s?C(0,-.7,n[0]*i):0,l=kt((e-.43)/.3),f=.054-.01*C(.55,.9,l),h=.0016,u=.15,d=.04,m=2.4,g=.62,M=Y(Y([0,-1,-.15],[0,-.85,-.52],C(.05,.35,l)),[0,-.5,-.86],C(.6,.95,l));if(r)M=[0,-1,-.08],f=.064,u=.26,m=2.4;else if(s){let I=c<=8,A=C(I?.28:.26,.48,e);M=[0,-1,I?-.15-.25*A:-.1-.75*A],f=.018+.03*A,h=.0014+7e-4*A,u=.13+.03*A,d=0,m=3.2-.6*A,g=.3+.32*A;let T=C(-.2,-.75,n[2])*C(.1,.2,e);f+=.014*T,u+=.09*T}else{let I=C(-.3,-.8,n[1]);if(M=Y(M,[.1*i,-.6,-.7],I),d+=.35*I,f+=.012*I,m+=.9*C(.55,.9,l),c===2||o>.27){let A=C(.2,.75,n[2]);M=Y(Y([0,-.72,-.7],[0,-.1,-1],C(.3,.9,n[1])),[.12*i,-1,0],A),f=.052+.02*A,h=.0017,u=.17,d=.06,m=2.5}}let[v,b,x]=sc(t,e+M[1]*f*.6,o+M[2]*f*.6);if(s){let I=C(.2,.06,e),A=C(.055,.03,e)*C(.0045,.001,Math.min(...[-.021,0,.021].map(T=>Math.abs(t-(c<=8?.08:.083)-T))))*C(-.1,.5,n[2]);v=Y(v,[.98,.76,.5],.45*I),b=Y(Y(b,[.42,.3,.18],.45*I),[.05,.035,.025],A),v=Y(v,[.16,.12,.08],A),x-=.12}let w=Math.max(a,r||s?0:C(-.4,-.9,n[1]));return{density:m,under:s?.2:.38,length:f,width:h,lift:u,hang:d,clump:g,flow:M,light:Y(v,Cn,w*.75),dark:Y(b,Jt(Cn,.5),w*.7),mean:x,deep:s?.68:.46,stray:.3}}function ic(t,e,o,n,c,i,s,r){let a=C(.005,-.08,o),l=C(.035,.06,t)*C(.035,.005,e)*C(.035,-.01,o),f=Math.max(a*C(.05,.085,t)*C(.05,-.005,e),C(-.082,-.12,e)*C(.045,-.03,o)),h=C(.04,.06,e)*C(-.03,-.07,o),[u,d]=[t-.0855,e-.047],m=u*.314+d*.95,g=(u*.95-d*.314)/(.004+.026*Math.max(0,1-m/.075)),M=t>.052&&e>.03&&o<-.05?C(-.008,.006,m)*C(-1.25,-.95,g):0,v=[t*i,e+.035,(o-.07)*1.15],b=Math.hypot(...v)||1,x=Y(Y(v.map(E0=>E0/b),[.8*i,-.55,-.35],l),[.5*i,-.9,-.25],f),[w,I]=[t-.0387,e-.0012],[A,T]=[w*.878+I*.479,I*.878-w*.479],H=A<0?Oe.inner:Oe.outer,_=(T>0?Oe.upper:Oe.lower)*(1-Math.min(1,Math.abs(A)/H)**Ie),B=o>-.03&&t>.015?Math.hypot(Math.max(0,Math.abs(T)-_),Math.max(0,Math.abs(A)-H)):1;x=Y(x,T>0?[.45*i,1,-.4]:[.75*i,-.7,-.3],C(.011,.002,B)*C(-.017,-.006,A));let q=Math.hypot(t/.0245,(e+.0345)/.0215,(o-.114)/.021),D=c===4?e>-.085&&n[1]>-.5:n[1]<-.8&&e<-.07&&o>-.02&&t<.036||Math.abs(e+.0725)<.0045&&t>.03&&t<.0465&&o<.03&&o>-.01,K=B<(s?.0013:.0042)||q<1||(r?n[0]*i<.35-.9*Math.max(0,-n[1])||o>.05&&n[1]>-.25:D),W=.0095+.007*a+.006*l+.028*f+.009*h,P=7e-4+2e-4*a+4e-4*f,U=.12+.03*f+.1*h,$=15-3*a-5.5*f,j=.3+.2*a+.12*f,n0=.7-.12*a;o>.03&&(W=.0065,P=7e-4,U=.09,$=17,j=.15,n0=.85),W*=.45+.55*C(0,.014,B);let[l0,u0,w0]=rc(t+x[0]*i*W*.6,e+x[1]*W*.6,o),_0=C(-.12,-.15,e*kn[0]-o*kn[1]),b0=c===4?C(.03,.055,o):0;l0=Y(Y(l0,Cn,_0),An,b0),u0=Y(Y(u0,Jt(Cn,.42),_0),Jt(An,.5),b0),w0+=(.62-w0)*_0-.07*C(.03,.06,e);let I0=C(.008,.02,e)*C(.066,.05,e)*C(.07,.05,t),i0=Math.exp(-(((t-.021)/.0095)**2)-((e+.028)/.016)**2)*C(-.02,.01,o);if(l0=Y(Jt(l0,1-.3*I0),[.72,.47,.24],.5*i0),u0=Y(Jt(u0,1-.25*I0),[.3,.16,.07],.5*i0),M){let E0=C(.3,.7,g)*C(.052,.034,m),it=C(.02,.06,m),A0=C(-.45,-.95,g)*C(.04,.01,m),f0=Y(Y(cc,[.17,.135,.112],it),[.03,.02,.014],.8*A0);x=Y(x,Y([.3*i,1,-.1],[.95*i,.4,.2],E0),M),W=.0115+.0155*E0,P=8e-4+2e-4*E0,U=.12+.14*E0,$=13,j=.35,l0=Y(l0,Y(f0,An,E0),M),u0=Y(u0,Y(Jt(f0,.34),Jt(An,.4),E0),M),w0+=(.55+.15*E0-w0)*M}let V0=s?Math.max(C(.0036,.002,B),.9*C(.005,.002,B)*C(-.009,-.013,A)):C(.0012,4e-4,B);if(r){let E0=c===4?C(-.083,-.092,e):0;W=.0075,P=7e-4,U=.16,$=9,j=.35,x=o>.055?[.35*i,-1,.1]:[.55*i,-.75,-.6],l0=Y([.075,.088,.115],[.5,.5,.5],E0),u0=Y([.02,.02,.022],[.09,.095,.11],E0),w0=.45}else if(c===4&&o>.02){let E0=C(-.094,-.086,e)*b0;l0=Y(l0,[.26,.28,.32],.8*E0),u0=Y(u0,[.05,.055,.065],.8*E0)}return{density:K?0:$,under:.3,length:W,width:P,lift:U,hang:.06*f,clump:j,flow:x,light:Y(l0,[.03,.028,.027],V0),dark:Y(u0,[.012,.012,.012],V0),mean:w0,deep:n0,stray:.12+.14*f}}function Ys([t,e,o],n,c,i){if(i!==0&&i!==11&&!(i===10&&c===4))return null;let s=t<0?-1:1,r=c===3||c===4,a=r?ic(Math.abs(t),e-Ge[1],o-Ge[2],n,c,s,i===11,i===10):lc(Math.abs(t),e,o,n,c,s),l=g0(t*16+3,e*16,o*10),f=(.5*g0(t*13+7,e*13,o*13)+.35*g0(t*34,e*34+5,o*34))*C(.012,.045,a.length);a.flow=yt(a.flow,n),a.flow=yt(a.flow.map((m,g)=>m+f*(n[(g+1)%3]*a.flow[(g+2)%3]-n[(g+2)%3]*a.flow[(g+1)%3])),n),a.lift*=1+.4*l,a.light=a.light.map(m=>Math.max(m,.001)),a.dark=a.dark.map(m=>Math.max(m,.001));let h=(3.05/(2.8+2.05*n[1]+.55*n[1]*n[1]))**.75;a.light=Jt(a.light,1.08*h*(1+.08*l));let u=C(.7,2.2,Math.log(a.light[1]/a.dark[1]));a.dark=js(Jt(a.dark,(.92-.42*u-.2*C(.3,.9,n[1]))*h),Jt(a.light,.75),.6*C(.03,.016,a.length)*(r?.15+.7*C(.5,1.3,a.light[1]):.35));let d=Jt(js(a.dark,a.light,a.mean),.6+.35*C(.03,.016,a.length));return a.skin=[...d,Math.log(a.light[1]/a.dark[1])],a}var fc=`${vn}${he}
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
`,_o={skeleton:co,neck:2,head:3,jaw:4,tail:15,create(t,e=Ks){let o=cn(Z1(),Ys),n=ce(t,re(o,Ys,e,5),Ks),c=dt(t,o,{skin:fc,coat:!0,hair:n});return c.skeleton(co),c.hair=n,c},dress(t,e){let o=e?.85:1;t.hair.dim(o),t.material(0,{color:[o,o,o],roughness:1}),t.material(2,{color:[.011,.015,.021],roughness:.7,metalness:.75}),t.material(10,{color:Re("#0f0c0c"),roughness:.75,metalness:.5}),t.material(11,{color:[o,o,o],roughness:1}),t.material(3,{color:Re("#b8ac99"),roughness:.6,glow:e?.15:0}),t.material(6,{color:Re("#1c1a18"),roughness:.35}),t.material(7,{color:Re("#2a1013"),roughness:.9}),t.material(8,{color:Re("#c06a80"),roughness:.9}),t.material(9,{color:[1.6*o,1.52*o,1.36*o],roughness:.5})}};var h0=1/2.24,j0=-.1,Pt=1.45,pr=.42,hc=0,$s=.24,io=-5.4,Je=5.4,at=-5.2,qt=4.4,N0=240,gt=230,uc=1.3,dc=3.4,Ht=Pt+.22,Co=128,Io=384,Xs=256,Zs=768,mc=1/60,Ln=8,xe=.3,lt=.78,Tn=q0.length*h0,Ne=Pt-Tn-.02,pc=q0.floor*h0,tt={f:[2.05,.05],w:[1.86,-.42],g:[2.02,1.18],c:[2.12,.42]},ge=Pt+.1,Uo={f:h0,w:h0,g:h0,c:.42/.36*h0},pa={f:1.87*h0,w:.98*h0,g:.98*h0,c:.4*h0},vc={f:"farmer",w:"wolf",g:"goat",c:"cabbage"},zt={f:.62,boat:.46,w:.62,g:.52},_e={f:.56,w:.54,g:.45},tr=.65,Ue=.5,gc=.65,xc=.5,In=.95,or=.62,wc=.48,Mc=2.8,er=5,yc={hop:.17,row:.26},pe=1.4,bc=.5,Ec=1.5,nr=.55,Ac=.92,ar=.09,sr=.43,rr=.4,Fc=.4,kc=.45,cr=.36*h0,lr=q0.floor+.315,ve=2*Math.PI,ua=11e3,da=900,ma=30,Cc=.8,ir=[[-.95,-1.15,.13,.4,0],[-.62,-.92,.1,2.1,1],[-1.05,-.62,.085,4,0],[.82,-1.62,.12,1.2,0],[1.02,-1.3,.09,5.1,1],[.6,-1.95,.08,3.3,0],[-.4,-2.2,.1,.9,1],[-.85,-2.5,.08,2.6,0]];function va(t){let e=t;return()=>(e=e*16807%2147483647,(e-1)/2147483646)}var ga=(t,e,o)=>{let n=Math.min(1,Math.max(0,(o-t)/(e-t)));return n*n*(3-2*n)};function zn(t,e){let o=Math.imul(t,374761393)+Math.imul(e,668265263);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296}function Dn(t,e){let o=Math.floor(t),n=Math.floor(e),c=t-o,i=e-n,s=c*c*(3-2*c),r=i*i*(3-2*i),a=zn(o,n),l=zn(o+1,n),f=zn(o,n+1),h=zn(o+1,n+1);return a+(l-a)*s+(f-a)*r+(a-l-f+h)*s*r}var Sn=t=>.09*Math.sin(.62*t-.48)+.035*Math.sin(1.7*t+1.1);function Xt(t,e){let o=Math.abs(t-Sn(e)),n=Math.max(0,1-(o/Pt)**2),c=ga(Pt,Pt+$s,o),i=.026*(Dn(t*3.1,e*3.1)-.5)+.012*(Dn(t*9.3+4,e*9.3)-.5),s=.04*(Dn(t*.9+7,e*.9)-.5)+.014*(Dn(t*3.7,e*3.7+3)-.5),r=.07*ga(Pt+$s,Pt+2.6,o);return j0-pr*n**1.15+i*n+(hc-j0)*c+(s+r)*c}var zo=new Float32Array((N0+1)*(gt+1));for(let t=0;t<=gt;t++)for(let e=0;e<=N0;e++)zo[t*(N0+1)+e]=Xt(io+(Je-io)*e/N0,at+(qt-at)*t/gt);function lo(t,e){let o=Math.min(N0-1e-4,Math.max(0,(t-io)/(Je-io)*N0)),n=Math.min(gt-1e-4,Math.max(0,(e-at)/(qt-at)*gt)),c=Math.floor(o),i=Math.floor(n),s=o-c,r=n-i,a=i*(N0+1)+c;return(zo[a]*(1-s)+zo[a+1]*s)*(1-r)+(zo[a+N0+1]*(1-s)+zo[a+N0+2]*s)*r}function Ic(){let t=new Float32Array((N0+1)*(gt+1)*3),e=new Float32Array((N0+1)*(gt+1)*3),o=new Uint16Array(N0*gt*6),n=(Je-io)/N0,c=(qt-at)/gt,i=(r,a)=>zo[Math.min(gt,Math.max(0,a))*(N0+1)+Math.min(N0,Math.max(0,r))];for(let r=0;r<=gt;r++)for(let a=0;a<=N0;a++){let l=r*(N0+1)+a,f=-(i(a+1,r)-i(a-1,r))/(2*n),h=-(i(a,r+1)-i(a,r-1))/(2*c),u=Math.hypot(f,1,h);t[l*3]=io+n*a,t[l*3+1]=zo[l],t[l*3+2]=at+c*r,e[l*3]=f/u,e[l*3+1]=1/u,e[l*3+2]=h/u}let s=0;for(let r=0;r<gt;r++)for(let a=0;a<N0;a++){let l=r*(N0+1)+a;o.set([l,l+N0+1,l+1,l+1,l+N0+1,l+N0+2],s),s+=6}return{positions:t,normals:e,indices:o,extra:null}}function fr(t,e){let o=[],n=[],c=[];for(let i=0;i<=e;i++)for(let s=0;s<=t;s++)o.push(2*s/t-1,0,2*i/e-1),n.push(0,1,0);for(let i=0;i<e;i++)for(let s=0;s<t;s++){let r=i*(t+1)+s;c.push(r,r+t+1,r+1,r+1,r+t+1,r+t+2)}return{positions:new Float32Array(o),normals:new Float32Array(n),indices:o.length/3>65535?new Uint32Array(c):new Uint16Array(c),extra:null}}function hr(t,e,o,n,c,i){let s=c-o,r=i-n,a=Math.max(0,Math.min(1,((t-o)*s+(e-n)*r)/(s*s+r*r)));return Math.hypot(t-o-a*s,e-n-a*r)}function Bn(t,e,o){let n=Math.sign(t)||1,c=n*ge;return rt.every(i=>Math.hypot(t-n*tt[i][0],e-tt[i][1])>o&&hr(t,e,n*tt[i][0],tt[i][1],c,lt)>o*.8)&&hr(t,e,n*tt.f[0],tt.f[1],n*tt.c[0],tt.c[1])>o*.8&&!(Math.abs(e-lt)<.6&&Math.abs(t)<ge+.25)}var ur=(function(){let e=va(7),o=[],n=[],c=[],i=[],s=(a,l,f)=>Sn(l)+a*(Pt+f);for(let a of[-1,1]){for(let l=0,f=0;l<9&&f<600;f++){let h=-2.6+e()*4.6,u=s(a,h,-.06+e()*.14);if(Bn(u,h,.24)){let d=.025+e()*.045;o.push([u,lo(u,h)+d*.25,h,d*1.3,d*.8,d,e()*6.3,1]);for(let m=0;m<2;m++){let g=.012+e()*.02,M=u+a*(e()-.4)*.12,v=h+(e()-.5)*.2;o.push([M,lo(M,v)+g*.3,v,g*1.3,g*.75,g,e()*6.3,1])}l+=1}}for(let l=0,f=0;l<6&&f<600;f++){let h=a*(Pt+.45+e()*1.6),u=-2.2+e()*3.9;if(Bn(h,u,.32)){let d=.025+e()*.03;o.push([h,lo(h,u)-d*.25,u,d*1.3,d*.6,d,e()*6.3,0]),l+=1}}[-2.1,-1.35,-.45,1.75,2.2].forEach(l=>{for(let f=0;f<4;f++){let h=l+(e()-.5)*.22,u=s(a,h,-.02+e()*.09);n.push([u,lo(u,h),h,.2+e()*.12,.02+e()*.035,(a<0?1:-1)*Math.PI/2+(e()-.5)*.9])}}),c.push([a*2.85,lo(a*2.85,-1.05),-1.05,.2],[a*1.9,lo(a*1.9,-1.55),-1.55,.15],[a*3.1,lo(a*3.1,1.4),1.4,.18]);for(let l=0,f=0;l<26&&f<900;f++){let h=a*(Pt+.35+e()*1.9),u=-2.2+e()*4.1,d=c.some(([m,,g,M])=>Math.hypot(h-m,u-g)<M*1.7);Bn(h,u,.2)&&!d&&(i.push([h,lo(h,u),u,.05+e()*.03,e()<.4?1:0]),l+=1)}}let r=[[-2.95,-1.75,2.1,.08,.5],[-1.85,-2.55,1.75,.06,2.1],[-3.75,-.35,1.95,.1,4.4],[2.8,-1.95,2.3,.07,3.2],[3.55,-.55,1.85,.09,1.3],[1.95,-2.85,1.6,.05,5.2]].map(([a,l,f,h,u])=>[a,lo(a,l),l,f,h,u]);return{stones:o,cattails:n,bushes:c,flowers:i,grove:r}})();function Pi(t){let e=t<520;return{target:[0,.08,.3],points:[[-2.24,j0,-.7],[2.24,j0,-.7],[-2.24,j0,1.42],[2.24,j0,1.42],[-tt.f[0],pa.f+.3,tt.f[1]],[tt.f[0],pa.f+.3,tt.f[1]]],margin:e?.86:.95,azimuth:0,elevation:e?.72:.56,minElevation:.2,sway:e?.05:.1,period:34}}var x0=t=>t.toFixed(5),wa=`vec2(${x0(2*Ht/Co)}, ${x0((qt-at)/Io)})`,xa=8,vr=`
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
`,gr=`
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);

  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
`,Wo=`
uniform sampler2D uGround;

float ground(vec2 p) {
  vec2 uv = (p - vec2(${x0(io)}, ${x0(at)})) / vec2(${x0(Je-io)}, ${x0(qt-at)});

  uv = (uv * vec2(${N0}.0, ${gt}.0) + 0.5) / vec2(${N0+1}.0, ${gt+1}.0);

  return texture(uGround, uv).r;
}

vec2 waterUv(vec2 p) {
  return vec2((p.x + ${x0(Ht)}) / ${x0(2*Ht)}, (p.y - ${x0(at)}) / ${x0(qt-at)});
}

float edgeFade(vec2 p) {
  float d = min(min(p.x - ${x0(io)}, ${x0(Je)} - p.x), ${x0(qt)} - p.y);

  return smoothstep(0.0, ${x0(uc)}, d) * smoothstep(0.0, ${x0(dc)}, p.y - ${x0(at)});
}
`,zc=`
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
`,Dc=`
in vec3 vWorld;
in vec3 vNormal;
uniform vec3 uGrass;
uniform vec3 uSoil;
uniform vec3 uMud;
uniform vec3 uSand;
uniform vec3 uStone;
uniform vec4 uWorn[12];
${gr}
${Wo}
void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);
  vec2 p = vWorld.xz;
  float above = vWorld.y - ${x0(j0)};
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
`,Tc=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aBlade;
layout(location = 4) in vec4 aVary;
uniform float uTime;
uniform float uWind;
uniform float uLean;
${Wo}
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
`,Bc=`
in vec3 vWorld;
in vec3 vNormal;
in float vHeight;
flat in float vShade;
uniform vec3 uBase;
uniform vec3 uTip;
uniform vec3 uDry;
${Wo}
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
`,Lc=`${eo}
uniform sampler2D uState;
uniform vec2 uTexel;
uniform float uFlow;
uniform vec4 uSource[${Ln}];
${Wo}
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

  for (int i = 0; i < ${Ln}; i++) {
    vec4 s = uSource[i];

    if (s.w != 0.0) {
      vec2 delta = (vUv - s.xy) / uTexel;
      float spot = exp(-dot(delta, delta) / (s.z * s.z));

      next += s.w * spot;
      foam += abs(s.w) * 55.0 * spot;
    }
  }

  vec2 world = vec2(mix(${x0(-Ht)}, ${x0(Ht)}, vUv.x), mix(${x0(at)}, ${x0(qt)}, vUv.y));
  float wet = 1.0 - step(${x0(j0-.003)}, ground(world));

  outColor = vec4(next * wet, now.r * wet, min(foam, 1.0) * wet, 1.0);
}
`,Sc=`
layout(location = 0) in vec3 aPosition;
uniform sampler2D uWaves;
uniform vec2 uTexel;
uniform float uTime;
${Wo}
${vr}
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
  vec3 p = vec3(mix(${x0(-Ht)}, ${x0(Ht)}, uv.x), ${x0(j0)}, mix(${x0(at)}, ${x0(qt)}, uv.y));
  float h = texture(uWaves, uv).r * ${x0(xe)};
  vec2 slope = vec2(texture(uWaves, uv + vec2(uTexel.x, 0.0)).r - texture(uWaves, uv - vec2(uTexel.x, 0.0)).r,
    texture(uWaves, uv + vec2(0.0, uTexel.y)).r - texture(uWaves, uv - vec2(0.0, uTexel.y)).r) * ${x0(xe)} / (2.0 * ${wa});

  slope += fineWaves(p.xz, uTime, 1.0);

  vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y));
  vec3 light = -uLightDir.xyz;

  vBefore = bed(p, refract(light, vec3(0.0, 1.0, 0.0), 0.75));
  vAfter = bed(p + vec3(0.0, h, 0.0), refract(light, n, 0.75));
  gl_Position = vec4(waterUv(vAfter.xz) * 2.0 - 1.0, 0.0, 1.0);
}
`,Pc=`
in vec3 vBefore;
in vec3 vAfter;
out vec4 outColor;

void main() {
  float before = length(dFdx(vBefore)) * length(dFdy(vBefore));
  float after = length(dFdx(vAfter)) * length(dFdy(vAfter));

  outColor = vec4(clamp(before / max(after, 1e-12), 0.0, ${xa.toFixed(1)}) / ${xa.toFixed(1)}, 0.0, 0.0, 1.0);
}
`,qc=`
layout(location = 0) in vec3 aPosition;
uniform sampler2D uWaves;
uniform float uHasWaves;
out vec3 vWorld;
out vec2 vUv;

void main() {
  vec2 uv = aPosition.xz * 0.5 + 0.5;
  vec3 world = vec3(mix(${x0(-Ht)}, ${x0(Ht)}, uv.x), ${x0(j0)}, mix(${x0(at)}, ${x0(qt)}, uv.y));

  world.y += texture(uWaves, uv).r * ${x0(xe)} * uHasWaves;
  vWorld = world;
  vUv = uv;
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,Hc=`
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
${gr}
${Wo}
${vr}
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
    vec2 slope = vec2(r - l, u - d) * ${x0(xe)} / (2.0 * ${wa});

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
  float depth = max(${x0(j0)} - bedPoint.y, 0.0);
  float caustic = uWater.z > 0.5 ? texture(uCaustics, waterUv(bedPoint.xz)).r * ${xa.toFixed(1)} : 1.0;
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
`,Rc=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aTag;
layout(location = 3) in vec4 aPad;
layout(location = 4) in float aFlower;
uniform sampler2D uWaves;
uniform float uHasWaves;
uniform vec2 uTexel;
uniform float uTime;
${Wo}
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
    * ${x0(xe)} / (2.0 * ${wa}) * uHasWaves;
  vec3 n = vec3(c * aNormal.x + s * aNormal.z, aNormal.y, -s * aNormal.x + c * aNormal.z);

  p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  p.y += dot(slope, p.xz);
  n = normalize(n - vec3(slope.x, 0.0, slope.y) * n.y);

  vec3 world = vec3(aPad.x, ${x0(j0)} + h * ${x0(xe)} + 0.006, aPad.y) + p;

  vWorld = world;
  vNormal = n;
  vLocal = aPosition.xz;
  vPart = int(aTag.x + 0.5);
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,Oc=`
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
`,Gc=`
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
`,Nc=`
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
`,dr={prowl:0,lunge:0,jaws:0,shake:0,sniff:0,notice:0,graze:0,low:0,gape:0,tug:0,chew:0,startle:0,away:1,buckle:0,fall:0,slump:0,aside:0,sunk:0,grief:0,aim:0,reach:0,height:0};function mr(){let t=[-1,0,0,1,0,0,-.8,.34,0,.8,.34,0,-.52,.68,0,.52,.68,0,0,1,0],e=t.map((n,c)=>c%3===2?1:0),o=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6];return{positions:new Float32Array(t),normals:new Float32Array(e),indices:new Uint16Array(o),extra:null}}var Jo=t=>t*t*(3-2*t),ko=t=>Math.min(1,Math.max(0,t));function _c(t,e){let{gl:o}=t,n={w:_o.create(t,36e3),g:Lt.create(t,36e3),c:tn.create(t)},c=ue.create(t),i=dt(t,Vn.mesh()),s=dt(t,Vn.lid(),{mask:!0}),r=es.mesh(),a=[dt(t,r),dt(t,r)],l=dt(t,Yn.mesh()),f=dt(t,ns(ur),{twoSided:!0}),h=dt(t,as(ur.grove),{shells:5}),u=[...Object.values(n),c,i,s,...a,l,f,h],d=t.text.batch(56),m={world:!1,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:.2},g=Object.fromEntries([...rt,"ink"].map(y=>[y,new Float32Array(3)])),M=new Float32Array(4),v=new Float32Array(Ln*4),b=new Float32Array(48),x=new Float32Array(ua*8),w=new Float32Array(da*8),I=new Float32Array(ir.flat()),A=new Float32Array(ma*4),T=va(23),H=Object.fromEntries(rt.map(y=>[y,{x:0,y:0,z:0,yaw:0,phase:0,walk:0,sit:0,bend:0,high:0,jump:-1,holding:!1,carried:!1,stoop:null,lift:0,...dr}])),_={f:!1,w:!1,g:!1,c:!1,boat:!1},B={start:-10,x:0,z:0,heading:0,splashed:!0},q={x:1e9,z:1e9},D={},K=e&&e.palette||{},W=e&&e.state||0,P=null,U=null,$=!1,j=null,n0=null,l0=et(W,"f")?Ne:-Ne,u0=j0,w0=0,_0=0,b0=0,I0=-10,i0=0,V0=0,E0=3,it=0,A0=null,f0=null,M0=null,L=!0;t.floor.height=j0-pr-.6,t.floor.footprint=[0,0,.01,.01],t.floor.contact=0,t.floor.reach=.01,t.floor.pool=.01,t.floor.shadowReach=.01,t.bounds.center=[0,.2,-.3],t.bounds.radius=3.7,t.reflection={height:j0},(function(){let E=va(11),p=(F,N,R,J)=>Math.hypot(Math.abs(F)-tt[R][0],N-tt[R][1])<J,k=0;for(;k<ua;){let F=(E()-.5)*7.4,N=-2.9+E()*5.2,R=Xt(F,N);if(R<j0+.012||rt.some(s0=>p(F,N,s0,.13))||Math.hypot(Math.abs(F)-ge,N-lt)<.16)continue;let J=R<j0+.07;if(J&&E()<.6||!Bn(F,N,.12)&&E()<.55)continue;let a0=k*8;x[a0]=F,x[a0+1]=N,x[a0+2]=(J?.025:.034)+E()*.045,x[a0+3]=E()*Math.PI,x[a0+4]=E(),x[a0+5]=E(),x[a0+6]=E()*2*Math.PI,x[a0+7]=.0035+E()*.0035,k+=1}for(k=0;k<da;){let F=E()<.5?-1:1,N=-2.8+E()*5.4,R=Sn(N)+F*(Pt-.05+E()**1.5*.17);if(Math.abs(N-lt)<.62)continue;let J=k*8;w[J]=R,w[J+1]=N,w[J+2]=.1+E()*.15,w[J+3]=E()*Math.PI,w[J+4]=E(),w[J+5]=E(),w[J+6]=(F<0?1:-1)*Math.PI/2+(E()-.5)*1.3,w[J+7]=.0028+E()*.0025,k+=1}for(let F=0;F<ma;F++)A[F*4]=(E()-.5)*5.6,A[F*4+1]=-2+E()*3.6,A[F*4+2]=.12+E()*.45,A[F*4+3]=E()})(),[...rt.flatMap(y=>[-1,1].map(E=>[E*tt[y][0],tt[y][1],.17,.25])),[-ge-.05,lt,.26,.6],[ge+.05,lt,.26,.6]].forEach((y,E)=>b.set(y,E*4));let G=(y,E)=>K[y]||E,S=y=>We(y,[]),X=(y,E,p)=>y.map((k,F)=>k+(E[F]-k)*p);function k0(){let{colors:y,dark:E}=t,p=S(G("c",E?"#4ade80":"#15803d")),k=E?[.03,.07,.035]:S("#5f9f3c");D.grass=X(k,p,.15),D.soil=S(E?"#3a2b20":"#7a5c3e"),D.mud=S(E?"#251c15":"#4d3b2b"),D.sand=S(E?"#5f513d":"#c2a87c"),D.stone=S(E?"#55524e":"#8e8a84"),D.weed=S(E?"#16261a":"#3e5a2e"),D.base=D.grass.map(R=>R*(E?.5:.42)),D.tip=D.grass.map((R,J)=>R*1.15+(E?.01:.05)*(J===2?0:1)),D.dry=S(E?"#5c5a2c":"#c9b46a"),D.reedBase=X(D.grass,S("#557a2a"),.5).map(R=>R*.5),D.reedTip=X(D.grass,S("#c9b46a"),E?.2:.35),D.scatter=S(E?"#0d2b2c":"#2f6058"),D.absorb=[1.55,.62,.72],D.foam=E?[.5,.56,.62]:[.95,.97,1],D.pad=X(D.grass,S("#3f7f2f"),.4).map(R=>R*.85),D.petal=S(E?"#f1dbe6":"#fff0f5").map(R=>R*(E?.8:1)),D.heart=S("#f3c63c"),D.red=S(y.red),D.warm=S(y.yellow),D.ink=S(E?y.text:y.ink),D.item=Object.fromEntries(rt.map(R=>[R,S(G(R,"#888888"))])),_o.dress(n.w,E),Lt.dress(n.g,E,$),tn.dress(n.c,E),ue.dress(c,E,X([.42,.08,.02],D.item.f,.35)),i.material(0,{color:S(G("boat",E?"#d98a12":"#9a4a12")),roughness:.42,detail:[2,14,5e-4,0]}),i.material(1,{color:S(E?"#8a613d":"#b58552"),roughness:.75,detail:[2,14,5e-4,0]}),i.material(2,{color:S(E?"#7a5636":"#a87a4b"),roughness:.8,detail:[2,9,6e-4,1]}),i.material(3,{color:S("#4a3222"),roughness:.55,detail:[2,30,4e-4,2]}),i.material(4,{color:S("#3a3a3c"),roughness:.35,metalness:1}),a.forEach(R=>{R.material(0,{color:S(E?"#a98458":"#cfa877"),roughness:.6,detail:[2,10,4e-4,2]}),R.material(1,{color:S("#3b2a1d"),roughness:.5,detail:[6,40,8e-4,0]})}),l.material(0,{color:S("#4b6a5c"),roughness:.3,metalness:.3}),l.material(1,{color:S("#e3e8e6"),roughness:.22,metalness:.6}),l.material(2,{color:S("#d27a40"),roughness:.5,translucency:.5}),l.material(3,{color:S("#101012"),roughness:.1});let F=X(D.grass,S("#557a2a"),.5);f.material(0,{color:S(E?"#77777a":"#a4a29d"),roughness:.85,detail:[8,30,.002,0]}),f.material(1,{color:S(E?"#565b62":"#7c7f84"),roughness:.3,detail:[8,30,.0015,0]}),f.material(2,{color:F,roughness:.6,translucency:.4}),f.material(3,{color:S(E?"#5b3a22":"#6e4426"),roughness:.9,sheen:.4}),f.material(4,{color:X(D.grass,S("#2f5a24"),.55).map(R=>R*.8),roughness:.75,sheen:.35,translucency:.5}),f.material(5,{color:X(D.grass,S("#6f9a35"),.5),roughness:.75,sheen:.35,translucency:.5}),f.material(6,{color:S(E?"#d9d6e6":"#ffffff"),roughness:.5,translucency:.5}),f.material(7,{color:S("#f2c230"),roughness:.45,glow:E?.08:0}),h.material(0,{color:S(E?"#3a3029":"#5b4a3c"),roughness:.9,detail:[6,14,.002,0]}),h.material(1,{color:X(D.grass,S("#2c5222"),.6).map(R=>R*.85),roughness:.8,sheen:.3,translucency:.6,detail:[1,9,.0015,0],fur:[.07,10,.1]}),h.material(2,{color:X(D.grass,S("#5d8a30"),.5),roughness:.8,sheen:.3,translucency:.6,detail:[1,9,.0015,0],fur:[.07,10,.1]});let N=E?[.05,.08,.16]:[0,0,0];u.forEach(R=>R.rim.set(N)),n.c.rim.fill(0),Ke(E?y.surface:y.surface2,m.halo),m.halo[3]=.92,rt.forEach(R=>Ke(G(R,"#888888"),g[R])),Ke(E?y.text:y.ink,g.ink),t.fog=E?.02:0,L=!0}function R0(){((E,p,k)=>k.forEach((F,N)=>{let[R,J,a0,s0,F0,ot]=p[F];E.joint(N+1,R,J,a0,s0,F0,ot,0)}))(l,Yn.joints,["tail"])}let C0=(y,E)=>[E*tt[y][0],tt[y][1]],d0=y=>y<0?1.2:-1.2,m0=()=>u0+pc,r0=y=>y*Math.PI/2,L0=y=>y-ve*Math.round(y/ve);function ft(y){if(!P)return(et(W,"f")?1:-1)*Ne;let E=ko((y-P.rowStart)/(P.rowEnd-P.rowStart)),p=.016*Math.sin(Math.PI*E)*Math.sin(er*(y-P.rowStart));return P.from*Ne+(P.to-P.from)*Ne*ko(Jo(E)+p)}function Y0(y,E,p){let k=y,F=-y,N=E.find(o0=>o0!=="f")||null,R=N&&N!=="c"?N:null,J=N==="c",a0={},s0={},F0={},ot=[],D0=o0=>({ground:o0}),Z=o0=>({boat:o0}),v0=o0=>D0([o0*ge,lt]),e0=(o0,y0,J0,Bo={})=>{let Lo=s0[o0]||0,So={t0:Lo,t1:Lo+J0,kind:y0,phase:F0[o0]||0,...Bo};return(a0[o0]=a0[o0]||[]).push(So),s0[o0]=So.t1,So},S0=(o0,y0)=>o0.ground?Math.hypot(y0.ground[0]-o0.ground[0],y0.ground[1]-o0.ground[1]):Math.abs(y0.boat-o0.boat)*h0,T0=(o0,y0,J0,Bo,Lo)=>{let So=S0(y0,J0),Tr=e0(o0,"walk",Math.max(.3,So/Bo),{from:y0,to:J0,distance:So,...Lo});return F0[o0]=(F0[o0]||0)+So,Tr},mt=(o0,y0)=>Math.atan2(y0[0]-o0[0],y0[1]-o0[1]),ht=(o0,y0)=>{let J0=Math.hypot(y0[0]-o0[0],y0[1]-o0[1])||1;return[o0[0]+(y0[0]-o0[0])/J0*cr,o0[1]+(y0[1]-o0[1])/J0*cr]},X0=k*O0.seat,pt=k*(O0.seat+.12),ut=k*.12;if(p){let{hop:o0,row:y0}=yc;return E.forEach(J0=>{let Bo=J0==="f"?X0:J0==="c"?-k*O0.cabbage:-k*O0.cargo,Lo=r0(J0==="f"?k:-k);e0(J0,"hop",o0,{from:D0(C0(J0,k)),to:Z(Bo),yaw:Lo}),e0(J0,"ride",y0,{at:Z(Bo),yaw:Lo,seated:J0==="f"}),e0(J0,"hop",o0,{from:Z(Bo),to:D0(C0(J0,F)),yaw:d0(F)})}),{plan:a0,rowStart:o0,rowEnd:o0+y0,arrives:2*o0+y0,end:2*o0+y0,landings:[o0,o0+y0],from:y}}let wt=C0("f",k);if(R){T0(R,D0(C0(R,k)),v0(k),zt[R]);let o0=e0(R,"jump",or,{from:v0(k),to:Z(k*.22)});e0(R,"jump",wc,{from:Z(k*.22),to:Z(-k*O0.cargo)}),ot.push(o0.t1,s0[R]);let y0=o0.t1-S0(D0(wt),v0(k))/zt.f;y0>0&&e0("f","wait",y0,{at:D0(wt),yaw:d0(k)})}else if(J){let o0=C0("c",k),y0=ht(o0,wt);T0("f",D0(wt),D0(y0),zt.f),e0("f","bend",In,{at:D0(y0),yaw:mt(y0,o0),act:"lift",spot:D0(o0)}),wt=y0}T0("f",D0(wt),v0(k),zt.f,{holding:J});let Yo=e0("f","step",tr,{from:v0(k),to:Z(k*O0.near),holding:J,distance:_e.f/2});F0.f+=_e.f/2,ot.push(Yo.t1),J?(T0("f",Z(k*O0.near),Z(ut),zt.boat,{holding:J}),e0("f","bend",In,{at:Z(ut),yaw:r0(-k),act:"set",spot:Z(-k*O0.cabbage)}),e0("f","turn",Ue,{at:Z(ut),from:r0(-k),to:r0(k)}),T0("f",Z(ut),Z(pt),zt.boat)):(T0("f",Z(k*O0.near),Z(pt),zt.boat),e0("f","turn",Ue,{at:Z(pt),from:r0(-k),to:r0(k)})),e0("f","sit",gc,{from:Z(pt),to:Z(X0),yaw:r0(k)});let Me=s0.f+.45,Ca=Me+Mc,Pn=Ca+.05;if(e0("f","ride",Pn-s0.f,{at:Z(X0),yaw:r0(k),seated:!0}),R){e0(R,"ride",Pn-s0[R],{at:Z(-k*O0.cargo),yaw:r0(-k)});let o0=e0(R,"jump",or,{from:Z(-k*O0.cargo),to:v0(F)});ot.push(o0.t0),T0(R,v0(F),D0(C0(R,F)),zt[R]),e0(R,"turn",Ue*.6,{at:D0(C0(R,F)),from:mt(v0(F).ground,C0(R,F)),to:d0(F)})}e0("f","stand",xc,{from:Z(X0),to:Z(pt),yaw:r0(k)}),e0("f","turn",Ue,{at:Z(pt),from:r0(k),to:r0(-k)}),J?(T0("f",Z(pt),Z(ut),zt.boat),e0("f","bend",In,{at:Z(ut),yaw:r0(-k),act:"lift",spot:Z(-k*O0.cabbage)}),T0("f",Z(ut),Z(-k*O0.near),zt.boat,{holding:J})):T0("f",Z(pt),Z(-k*O0.near),zt.boat);let Dr=e0("f","step",tr,{from:Z(-k*O0.near),to:v0(F),holding:J,distance:_e.f/2}),ye=v0(F).ground;if(F0.f+=_e.f/2,ot.push(Dr.t0),J){let o0=C0("c",F),y0=ht(o0,ye);T0("f",D0(ye),D0(y0),zt.f,{holding:J}),e0("f","bend",In,{at:D0(y0),yaw:mt(y0,o0),act:"set",spot:D0(o0)}),ye=y0}if(T0("f",D0(ye),D0(C0("f",F)),zt.f),e0("f","turn",Ue*.6,{at:D0(C0("f",F)),from:mt(ye,C0("f",F)),to:d0(F)}),J){let o0=a0.f.filter(J0=>J0.kind==="bend").map(J0=>(J0.t0+J0.t1)/2),y0=[D0(C0("c",k)),Z(-k*O0.cabbage),D0(C0("c",F))];a0.c=[{t0:0,t1:o0[0],kind:"rest",at:y0[0]},{t0:o0[0],t1:o0[1],kind:"carried"},{t0:o0[1],t1:o0[2],kind:"rest",at:y0[1]},{t0:o0[2],t1:o0[3],kind:"carried"},{t0:o0[3],t1:o0[3]+.01,kind:"rest",at:y0[2]}]}return{plan:a0,rowStart:Me,rowEnd:Ca,arrives:s0.f,end:Math.max(...Object.values(s0),Pn+1),landings:ot,from:y}}let p0=new Float32Array(3),z0=new Float32Array(3);function xt(y,E,p){return y.ground?(p[0]=y.ground[0],p[2]=y.ground[1],p[1]=Xt(p[0],p[2])):(p[0]=ft(E)+y.boat*h0,p[1]=m0(),p[2]=lt),p}let Zt=y=>Math.max(0,1-Math.min(Math.abs(y-O0.seat),Math.abs(y+O0.seat))/.3);function Wt(y,E){let p=H[y],k=P.plan[y],F=k[k.length-1];for(let J=0;J<k.length;J++)if(E<k[J].t1){F=k[J];break}let N=ko((E-F.t0)/Math.max(1e-6,F.t1-F.t0)),R=(J,a0)=>(F.phase+J)/_e[y]*ve+(a0||0);if(Et(p),E>=F.t1&&F===k[k.length-1]&&F.kind!=="ride"){let[J,a0]=C0(y,P.to);p.x=J,p.z=a0,p.y=Xt(J,a0),p.yaw=y==="c"?p.yaw:d0(P.to);return}switch(F.kind){case"wait":case"rest":case"ride":case"turn":case"bend":{xt(F.at,E,p0),p.x=p0[0],p.y=p0[1],p.z=p0[2],F.kind==="turn"?(p.yaw=F.from+L0(F.to-F.from)*Jo(N),p.walk=.35*Math.sin(Math.PI*N),p.phase=R(0,Math.PI*N)):F.yaw!==void 0&&(p.yaw=F.yaw),F.kind==="ride"&&(p.sit=F.seated?1:0),F.kind==="bend"&&(p.bend=Math.sin(Math.PI*N),p.stoop=F,p.holding=F.act==="lift"?N>=.5:N<.5);break}case"walk":case"step":{xt(F.from,E,p0),xt(F.to,E,z0),p.x=p0[0]+(z0[0]-p0[0])*N,p.z=p0[2]+(z0[2]-p0[2])*N,p.y=F.kind==="step"?p0[1]+(z0[1]-p0[1])*ga(.25,.85,N):F.from.ground?Xt(p.x,p.z):m0(),p.yaw=Math.atan2(z0[0]-p0[0],z0[2]-p0[2]),p.walk=F.kind==="step"?1:Math.min(1,(E-F.t0)/.25,(F.t1-E)/.25,1),p.phase=R(F.distance*N),p.holding=!!F.holding,F.from.boat!==void 0&&F.to.boat!==void 0&&(p.high=Zt(F.from.boat+(F.to.boat-F.from.boat)*N));break}case"jump":case"hop":{xt(F.from,E,p0),xt(F.to,E,z0);let J=En(N),a0=Math.hypot(z0[0]-p0[0],z0[2]-p0[2]),s0=F.kind==="hop"?Jo(N):J.flight;p.x=p0[0]+(z0[0]-p0[0])*s0,p.z=p0[2]+(z0[2]-p0[2])*s0,p.y=p0[1]+(z0[1]-p0[1])*s0+(.06+.12*a0)*(F.kind==="hop"?Math.sin(Math.PI*N):J.height),p.yaw=a0>.01&&F.kind==="jump"?Math.atan2(z0[0]-p0[0],z0[2]-p0[2]):F.yaw??p.yaw,p.jump=F.kind==="jump"?N:-1,y==="f"&&(p.sit=F.to.boat!==void 0?N:1-N);break}default:p.carried=!0}}function Et(y){y.walk=0,y.sit=0,y.bend=0,y.high=0,y.jump=-1,y.holding=!1,y.carried=!1,y.stoop=null,Object.assign(y,dr)}function At(y,E,p,k){for(let F=0;F<Ln;F++)if(v[F*4+3]===0){v[F*4]=(y+Ht)/(2*Ht),v[F*4+1]=(E-at)/(qt-at),v[F*4+2]=p,v[F*4+3]=k,it=1;return}}function Ko(){let y=t.still,E=P?P.u:0;u0=j0+(y?0:.004*Math.sin(i0*1.7)+.002*Math.sin(i0*3.1+1)),l0=ft(E),w0=P&&E>P.rowStart&&E<P.rowEnd?1:0,_0=P?Jo(ko(Math.min((E-P.rowStart+.45)/.45,(P.rowEnd+.4-E)/.4))):0,b0=P?er*Math.max(0,Math.min(E,P.rowEnd)-P.rowStart)+Math.PI/2:Math.PI/2;for(let p=0;p<rt.length;p++){let k=rt[p],F=H[k];if(P&&P.plan[k])Wt(k,E);else{let N=et(W,k)?1:-1,[R,J]=C0(k,N);Et(F),F.x=R,F.z=J,F.y=Xt(R,J),F.yaw=d0(N)}if(U&&U.there.includes(k)&&(U.plan.pose(k,Math.max(0,U.u),F),F.x+=F.aside*Math.cos(F.yaw)*h0,F.z-=F.aside*Math.sin(F.yaw)*h0,F.y=Xt(F.x,F.z)),j&&k!=="c"){let N=ko(((i0-j.start)/pe-p*.1)/.5);N>0&&N<1&&(F.y+=(k==="f"?.05:.1)*En(N).height,F.jump=N)}}if(P&&!y)for(let p=0;p<P.landings.length;p++)E>=P.landings[p]&&!P.splashed[p]&&(P.splashed[p]=!0,I0=i0,At(l0,lt,3.4,-.012));U&&(U.eaten=U.plan.eaten(U.u),!U.seen&&!y&&(!P||P.u>=P.arrives)&&(U.seen=U.u),H.f.grief=P&&P.u<P.arrives?0:Jo(ko((U.u-Math.max(U.plan.told,U.seen))/.6))),P&&(P.rate>0?E>=P.end:E<=0)&&(P=null,W===Rn&&!y&&(j={start:i0})),P0(),Mr(),br()}let fo=new Float32Array(6),Do=new Float32Array(3);function jo(y,E,p,k,F=0){let N=H.f,R=Math.cos(N.yaw),J=Math.sin(N.yaw);return k[F]=N.x+(R*y+J*p)*h0,k[F+1]=N.y+N.lift+E*h0,k[F+2]=N.z+(-J*y+R*p)*h0,k}function Q0(y,E,p){let k=H.f,F=Math.cos(k.yaw),N=Math.sin(k.yaw),R=(y-k.x)/h0,J=(p-k.z)/h0;return[F*R-N*J,(E-k.y-k.lift)/h0,N*R+F*J]}function P0(){let y=t.still?0:i0,E=j?Math.min(1,(i0-j.start)/.3)*(1-Math.max(0,(i0-j.start-pe+.4)/.4)):0;xr(),["w","g"].forEach(p=>ho(p,y)),Rt(y,E),we(),wr(y),rt.forEach(p=>{(p==="f"?c:n[p]).glow(n0===p?t.dark?.2:.08:0)})}let $0=(y,E)=>Math.max(-1.2,Math.min(1.2,L0(Math.atan2(E.x-y.x,E.z-y.z)-y.yaw)));function ho(y,E){let p=H[y],k=n[y],F=p.walk,N=p.phase/ve,R=p.jump>=0?En(p.jump):null,J=y==="w",a0=(R?R.crouch:0)+.45*p.prowl+.35*p.lunge+.8*p.buckle,s0=p.slump,F0=1-s0,ot=S0=>-p.away*s0*(S0===p.away?.3:.1);[[0,9,10,13,1],[.5,11,12,14,-1]].forEach(([S0,T0,mt,ht,X0])=>{let[pt,ut]=ha(N+S0),wt=-.3*pt*F-.35*a0+.34*p.lunge,Yo=.5*ut*F+.6*a0-.12*p.lunge,Me=-.8*ut*F-.6*a0;R&&(wt+=.6*R.push-.4*R.tuck*(1-R.push),Yo+=-.35*R.push+.45*R.tuck,Me+=.45*R.push-.55*R.tuck),k.pose(T0,wt*F0+(X0>0?.05:.2)*s0,0,ot(X0)),k.pose(mt,Yo*F0+.12*s0,0,0),k.pose(ht,Me*F0-.1*s0,0,0)}),[[.25,5,6,1],[.75,7,8,-1]].forEach(([S0,T0,mt,ht])=>{let[X0,pt]=ha(N+S0),ut=-.32*X0*F-.15*a0+(ht>0?-.35:.34)*p.lunge-.22*p.graze*p.low,wt=.95*pt*F+.5*a0+(ht>0?.2:0)*p.lunge+.34*p.graze*p.low;R&&(ut+=-.55*R.tuck*(1-R.land)-.35*R.land,wt+=1.5*R.tuck*(1-R.land)),k.pose(T0,ut*F0+(ht>0?-.12:-.3)*s0,0,ot(ht)),k.pose(mt,wt*F0+(ht>0?.3:.12)*s0,0,0)});let D0=(R?-.28*R.push+.22*R.land:0)+.06*p.lunge+.12*p.graze*p.low,Z=-.09*a0*F0-.006*F*Math.abs(Math.cos(2*ve*N))-.03*p.graze*p.low;k.pose(1,D0,0,p.fall),p.lift=(Z+p.sunk)*h0,k.place(p.x,p.y+p.lift,p.z,p.yaw),k.scale(Uo[y],Uo[y],Uo[y]);let v0=.05*F*Math.sin(2*ve*N)*(1-.6*p.prowl),e0=(1-F)*(1-p.lunge)*(1-p.notice)*(1-p.prowl)*(R?0:1);if(J){let S0=(.3*Math.sin(E*.31)+.85*-Math.sign(Math.sin(p.yaw))*Jo(ko(2.2*Math.sin(E*.19+.9)-.9)))*e0*(1-p.sniff),T0=$0(p,H.g)*Math.max(p.notice,.8*p.prowl*(1-p.lunge)),mt=(.24+.05*Math.sin(E*9)*(1-.6*F))*(1-.85*Math.max(p.prowl,p.notice))*(1-.6*p.sniff);k.pose(_o.neck,.05*Math.sin(E*.7)*e0+.34*p.prowl+.12*p.lunge+.85*p.sniff+v0-(R?.2*R.push:0),.4*S0+.45*T0+.16*p.shake*Math.sin(p.phase+(U?U.u:0)*30),.1*p.shake*Math.sin((U?U.u:0)*30)),k.pose(_o.head,.16-.26*p.prowl-.1*p.lunge+.2*p.sniff+.02*Math.sin(E*.9),.6*S0+.5*T0,.04*Math.sin(E*.43)*e0),k.pose(_o.jaw,Math.max(.02,mt+p.jaws),0,0),k.pose(_o.tail,.12+.15*F+.1*p.prowl+(R?.5*R.push:0),Math.sin(E*(j?15:3))*(j?.5:.16)*(1-.5*F)*(1-p.prowl),0)}else{let S0=Math.max(p.chew,(1-F)*(1-p.graze)*(1-p.startle)*F0),T0=.36*Math.sin(E*.23+1)*e0*(1-p.graze)+.42*p.startle*$0(p,H.w),mt=Math.max(0,Math.sin(E*.83+2))**6*Math.sin(E*24),ht=.05*Math.sin(E*.5)*e0+v0-(R?.25*R.push:0)-.22*p.startle+.3*p.buckle,X0=.03*Math.sin(E*.37+2)*e0+.12*p.startle;if(p.graze>0){let pt=p.height/h0-Z-nr,ut=p.reach/h0,[wt,Yo]=_s(pt*Math.cos(D0)+ut*Math.sin(D0)+nr-Lt.root[0],ut*Math.cos(D0)-pt*Math.sin(D0)-Lt.root[1],Lt.poll,Lt.mouth);ht+=(wt-.06*p.tug-ht)*p.graze,X0+=(Yo-.12*p.tug-X0)*p.graze}k.pose(Lt.neck,ht*F0+.1*s0,(.45*T0+.4*p.aim*p.graze)*F0-p.away*.22*s0,0),k.pose(Lt.head,X0*F0+.12*s0,(.55*T0+.6*p.aim*p.graze+.1*p.tug*Math.sin(p.low*40))*F0-p.away*.16*s0,.05*Math.sin(E*.41)*e0),k.pose(Lt.jaw,(.01+.07*Math.max(0,Math.sin(E*(p.chew?11:5.2)))*S0+.34*p.gape+.2*p.startle)*F0+.05*s0,.05*Math.sin(E*(p.chew?5.5:2.6))*S0,0),k.pose(Lt.tail,(.12+.2*Math.abs(mt)+(j?.6:0)+.3*p.startle)*F0-.5*s0,.45*mt*F0,0),$!==p.slump>.5&&($=!$,Lt.dress(k,t.dark,$))}}function Rt(y,E){let p=H.f,k=Ws(p.phase,p.walk,p.high),F=Us(-(Fc-ar),kc,sr,rr),N=(1-p.walk)*(1-p.sit)*(1-p.bend)*(1-E),R=.045*N,J=k.legs.map((Z,v0)=>{let e0=Z.hip-1.25*p.bend-.13*v0*N,S0=Z.knee+2*p.bend+.24*v0*N;return e0+=(F[0]-e0)*p.sit,S0+=(F[1]-S0)*p.sit,[e0,S0,-(e0+S0)+Z.foot*(1-p.sit)*(1-p.bend)]}),a0=Math.min(...J.map(([Z,v0])=>Js(Z,v0,sr,rr)[0])),s0=E?.05*Math.max(0,Math.sin(y*9)):0,F0=p.sit*_0,ot=w0?(1-Math.sin(b0))/2:.4;p.lift=(-(Ac-ar)-a0)*h0+s0,c.place(p.x,p.y+p.lift,p.z,p.yaw),c.scale(h0,h0,h0),c.pose(1,0,k.twist,R),c.pose(2,.04*p.walk+(p.holding?.07:0)+.62*p.bend+.2*Math.sin(Math.PI*p.sit)*(1-F0)+(.28-.55*ot)*F0,-.8*k.twist,-1.5*R),c.pose(3,.3*p.bend-.1*F0+.16*p.grief,.22*Math.sin(y*.45)*(1-p.walk)*(1-F0)*(1-p.bend)*(1-p.grief)+.2*Math.sin(y*2.6)*p.grief,.8*R),[[8,9,12,1],[10,11,13,-1]].forEach(([Z,v0,e0,S0],T0)=>{c.pose(Z,J[T0][0],0,.05*S0*p.sit-R-.05*T0*N),c.pose(v0,J[T0][1],0,0),c.pose(e0,J[T0][2],0,0)});let D0=.04*Math.sin(y*1.3);if([[4,5,14,1],[6,7,15,-1]].forEach(([Z,v0,e0,S0],T0)=>{let mt=k.arms[T0]+D0*S0,ht=-.3*S0,X0=p.sit*(1-F0);c.pose(Z,E?-2.6*E:mt*(1-X0)-.5*X0,0,E?0:ht+.08*S0*X0),c.pose(v0,E?-.2:-(.2+k.elbows[T0]*p.walk)*(1-X0)-.95*X0,0,0),c.pose(e0,0,0,0)}),F0>0)for(let Z=0;Z<2;Z++){let v0=Z===0?1:-1,e0=jo(.3*v0,.9,.3,Do),S0=Q0(e0[0]+(fo[Z*3]-e0[0])*F0,e0[1]+(fo[Z*3+1]-e0[1])*F0,e0[2]+(fo[Z*3+2]-e0[2])*F0);bn(c,To[Z],ue.arm,v0,S0,[v0,-.5,-.6],1.2*v0)}else if(p.grief>0)for(let Z=0;Z<2;Z++){let v0=Z===0?1:-1,e0=[.3+(.115-.3)*p.grief,.92+(1.6-.92)*p.grief,.12+.24*Math.sin(Math.PI*p.grief)-.03*p.grief];bn(c,To[Z],ue.arm,v0,[e0[0]*v0,e0[1],e0[2]],[v0,-.6,.35],0)}else if(p.holding||p.stoop){let Z=Vo();for(let v0=0;v0<2;v0++){let e0=v0===0?1:-1;bn(c,To[v0],ue.arm,e0,[Z[0]+.2*e0,Z[1]+.12,Z[2]],[e0,-1,-.4],0)}}}let To=[{parent:2,upper:4,lower:5},{parent:2,upper:6,lower:7}];function Vo(){let y=H.f,E=[0,.86,.33];if(!y.stoop)return E;xt(y.stoop.spot,P?P.u:0,p0);let p=Q0(p0[0],p0[1],p0[2]);return E.map((k,F)=>k+(p[F]-k)*y.bend)}function we(){let y=H.c,E=H.f;if(y.carried||E.stoop&&E.holding){let F=Vo();jo(F[0],F[1],F[2],Do),y.x=Do[0],y.y=Do[1],y.z=Do[2],y.yaw=E.yaw}y.lift=0,n.c.place(y.x,y.y,y.z,y.yaw),n.c.scale(Uo.c,Uo.c,Uo.c);let p=U?U.plan.from-y.yaw:0,k=U&&U.eaten?.09*H.g.tug:0;n.c.bite(U?U.eaten:0,p),n.c.pose(1,k*Math.cos(p),0,-k*Math.sin(p))}function xr(){let y=P?P.from:et(W,"f")?1:-1,E=w0?Jo(ko((-Math.cos(b0)+.25)/.7)):0,p=.38*Math.sin(b0),k=_0;a.forEach((F,N)=>{let R=N===0?1:-1,[J,a0,s0]=an(R,y),F0=J*k,ot=lr+(a0-lr)*k,D0=R*.12+(s0-R*.12)*k,Z=R>0?Math.PI/2:-Math.PI/2,v0=Z+L0((R>0?-y*p:Math.PI+y*p)-Z)*k,e0=(.08+.17*E)*k,S0=Math.cos(v0),T0=Math.sin(v0);F.place(l0+F0*h0,u0+ot*h0,lt+D0*h0,v0),F.scale(h0,h0,h0),F.tilt(e0,0),fo[N*3]=l0+F0*h0+T0*-.66*Math.cos(e0)*h0,fo[N*3+1]=u0+ot*h0+.66*Math.sin(e0)*h0,fo[N*3+2]=lt+D0*h0+S0*-.66*Math.cos(e0)*h0})}function wr(y){let E=i0-I0,p=E<1.6?.07*Math.exp(-2.8*E)*Math.sin(E*9):0,k=t.still?0:1,F=k*(.015*Math.sin(y*1.3)+p*.4),N=k*(.006*Math.sin(y*.9+1)+.01*Math.cos(b0)*w0+p*.6);i.place(l0,u0,lt,0),i.scale(h0,h0,h0),i.tilt(F,N),i.glow(n0==="boat"?t.dark?.16:.07:0),s.place(l0,u0,lt,0),s.scale(h0,h0,h0),s.tilt(F,N)}function Mr(){let y=(i0-B.start)/Cc;if(y>=0&&y<1){let E=.34*y;l.show(!0),l.place(B.x+Math.sin(B.heading)*E,j0-.035+1.08*y*(1-y),B.z+Math.cos(B.heading)*E,B.heading),l.tilt(-1.05+2.1*y,0),l.scale(1.3,1.3,1.3),l.angle(1,.45*Math.sin(i0*28));return}l.show(!1),B.splashed||(B.splashed=!0,At(B.x+Math.sin(B.heading)*.34,B.z+Math.cos(B.heading)*.34,2.4,-.016))}function yr(){B.start=i0,B.x=Sn(-1.4)+(T()-.5)*1.6,B.z=-2.3+T()*1.6,B.heading=T()*2*Math.PI,B.splashed=!1,At(B.x,B.z,1.6,-.01),E0=i0+5+5*T()}function br(){if(j&&i0-j.start<pe){let y=Math.sin(Math.PI*((i0-j.start)/pe));t.light(0,tt.f[0],1,.4,3,D.warm[0]*2.5*y,D.warm[1]*2.5*y,D.warm[2]*2.5*y),t.lightCount=1}else t.lightCount=0}function Er(){let y=t.ratio,E=t.width>=520;d.clear();for(let p=0;p<rt.length;p++){let k=rt[p],F=H[k],N=F.y+(F.fall?0:F.lift)+pa[k]*(1-.62*F.slump)*(1-.6*(k==="c"&&U?U.eaten/Yt:0))+.05;d.text(k,F.x,N,F.z,17*y,g[k],.5,E?.95:.2,1),E&&d.text(vc[k],F.x,N,F.z,11*y,g.ink,.5,.15,.9)}d.text("left bank",-1.8,Xt(-1.8,1.45),1.45,12*y,g.ink,.5,-.36,.7),d.text("right bank",1.8,Xt(1.8,1.45),1.45,12*y,g.ink,.5,-.36,.7)}function Ma(y,E,p,k,F,N){let R=y[0]-p,J=y[1]-k,a0=y[2]-F,s0=R*E[0]+J*E[1]+a0*E[2],F0=s0*s0-(R*R+J*J+a0*a0-N*N),ot=F0>=0?-s0-Math.sqrt(F0):-1;return ot>0?ot:1/0}let Ar={f:[.42,.3],w:[.22,.3],g:[.22,.32],c:[.07,.14]};function ya(y,E){let p=1/0,k=null;for(let F=-1;F<=1;F++){let N=Ma(y,E,l0+F*Tn*.6,j0+.03,lt,.3);N<p&&(p=N,k="boat")}for(let F=0;F<rt.length;F++){let N=rt[F],R=H[N],[J,a0]=Ar[N],s0=Ma(y,E,R.x,R.y+R.lift+J,R.z,a0);s0<p&&(p=s0,k=N)}return k}function ba(y,E,p){if(E[1]>=-1e-4)return!1;let k=(j0-y[1])/E[1],F=y[0]+E[0]*k,N=y[2]+E[2]*k;return Math.abs(F)>Ht||N<at+.3||N>qt-.3||Xt(F,N)>j0-.01?!1:(p[0]=F,p[1]=N,!0)}function Ea(){rt.forEach(y=>{_[y]=!1}),Ha(W).forEach(y=>{_[y.cargo||"f"]=!0}),_.boat=_.f}let Aa=y=>!!y&&!P&&_[y];function Fr(y){let E=et(W,"f")?-1:1,p=["w","g","c"].filter(F=>et(W,F)!==et(W,"f"));U={plan:Na(E,Object.fromEntries(p.map(F=>[F,C0(F,E)])),d0(E),tn.bites.map(F=>F.map(N=>N*Uo.c))),there:p,u:-y,told:!1,eaten:0,seen:0,state:W}}function kr(y,E,p,k){if(y===W)return;let F=W,N=rt.filter(s0=>et(F,s0)!==et(y,s0)),R=et(p?y:F,"f")?1:-1,J=!k&&N.includes("f")&&N.length<=2&&N.every(s0=>et(F,s0)===et(F,"f")),a0=p&&P&&P.rate>0?P:null;if(j=null,W=y,Ea(),J&&!t.still&&p)P=a0||{from:R,to:-R,...Y0(R,N,!1)},P.u=a0?P.u:P.end,P.rate=-Math.max(3,P.u/Ec),P.splashed=P.landings.map(()=>!0),U=null;else{let s0=J&&!t.still?Y0(R,N,E):null;P=s0&&{from:R,to:-R,...s0,u:0,rate:1,splashed:s0.landings.map(()=>!1)},U=null,On(W).length?(Fr(P?P.rowStart+bc:0),t.still&&(U.u=U.plan.end)):!P&&!k&&y===Rn&&!t.still&&(j={start:i0})}L=!0}function Cr(){if(!t.caps.floatTargets)return null;let y=()=>oo(o,{width:Co,height:Io,internalFormat:o.RGBA16F,format:o.RGBA,type:o.HALF_FLOAT}),E=[y(),y()],p=E.map(k=>Qo(o,k));return p.some(k=>!k)?(o.bindFramebuffer(o.FRAMEBUFFER,null),null):(p.forEach(k=>{o.bindFramebuffer(o.FRAMEBUFFER,k),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT)}),o.bindFramebuffer(o.FRAMEBUFFER,null),{textures:E,framebuffers:p,current:0,program:Po(o,Ee,Lc,{uState:9,uGround:8}),ready:!1,vao:o.createVertexArray()})}function Ir(){let y=oo(o,{width:Xs,height:Zs,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE}),E=Qo(o,y);return o.bindFramebuffer(o.FRAMEBUFFER,null),E?{texture:y,framebuffer:E,program:Po(o,`${eo}${Ta}${Sc}`,`${eo}${Pc}`,{uWaves:4,uGround:8}),mesh:Kt(o,fr(Co-1,Io-1)),ready:!1}:null}function Fa(y){f0.ready||(be(o,f0.program),f0.ready=!0);let E=f0.program.uniforms;o.useProgram(f0.program.program),o.viewport(0,0,Co,Io),o.disable(o.DEPTH_TEST),o.disable(o.CULL_FACE),o.disable(o.BLEND),o.bindVertexArray(f0.vao),o.uniform2f(E.uTexel,1/Co,1/Io),o.uniform1f(E.uFlow,9e-4),o.activeTexture(o.TEXTURE8),o.bindTexture(o.TEXTURE_2D,A0.groundMap);for(let p=0;p<y;p++)o.uniform4fv(E.uSource,v),o.activeTexture(o.TEXTURE9),o.bindTexture(o.TEXTURE_2D,f0.textures[f0.current]),o.bindFramebuffer(o.FRAMEBUFFER,f0.framebuffers[1-f0.current]),o.drawArrays(o.TRIANGLES,0,3),f0.current=1-f0.current,v.fill(0);o.activeTexture(o.TEXTURE9),o.bindTexture(o.TEXTURE_2D,null),M0&&ka(),o.bindFramebuffer(o.FRAMEBUFFER,null),o.enable(o.DEPTH_TEST),o.enable(o.CULL_FACE)}function ka(){M0.ready||(be(o,M0.program),M0.ready=!0);let y=M0.program.uniforms;o.bindFramebuffer(o.FRAMEBUFFER,M0.framebuffer),o.viewport(0,0,Xs,Zs),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT),o.useProgram(M0.program.program),o.uniform2f(y.uTexel,1/Co,1/Io),o.uniform1f(y.uTime,t.still?0:i0),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,f0?f0.textures[f0.current]:A0.flat),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE),jt(o,M0.mesh),o.disable(o.BLEND)}function zr(){if(w0&&P&&P.rate>0){let y=Math.sign(P.to-P.from);At(l0+y*Tn*.85,lt,3.2,-.006),At(l0-y*Tn*.95,lt,2.2,.0022),Math.abs(Math.cos(b0)+.6)<.08&&[1,-1].forEach(E=>{let[p,,k]=an(E,P.from);At(l0+p*h0-P.from*.64*Math.sin(.38*Math.sin(b0)),lt+k*h0+E*.64,1.5,-.005)})}}return k0(),R0(),Ea(),Ko(),{gpu(){o.activeTexture(o.TEXTURE15);let y=oo(o,{width:N0+1,height:gt+1,internalFormat:o.R16F,format:o.RED,type:o.FLOAT,data:zo}),E=(k,F,N)=>({buffer:k,stride:F,attributes:N}),p=[{location:3,size:4,offset:0},{location:4,size:4,offset:16}];A0={groundMap:y,ground:{mesh:Kt(o,Ic()),program:t.program({vertex:zc,fragment:Dc,samplers:{uGround:8}})},grass:{mesh:Kt(o,mr(),E(to(o,o.ARRAY_BUFFER,x),32,p)),program:t.program({vertex:Tc,fragment:Bc,samplers:{uGround:8}})},reeds:Kt(o,mr(),E(to(o,o.ARRAY_BUFFER,w),32,p)),water:{mesh:Kt(o,fr(80,200)),program:t.program({vertex:qc,fragment:Hc,samplers:{uReflection:2,uCaustics:3,uWaves:4,uGround:8}})},lily:{mesh:Kt(o,ss(),E(to(o,o.ARRAY_BUFFER,I),20,[{location:3,size:4,offset:0},{location:4,size:1,offset:16}])),program:t.program({vertex:Rc,fragment:Oc,samplers:{uWaves:4,uGround:8}})},flies:{mesh:Kt(o,Da(),E(to(o,o.ARRAY_BUFFER,A),16,[{location:3,size:4,offset:0}])),program:t.program({vertex:Gc,fragment:Nc})},flat:oo(o,{width:1,height:1,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,data:new Uint8Array(4)}),even:oo(o,{width:1,height:1,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,data:new Uint8Array([32,0,0,255])})},f0=Cr(),M0=Ir(),u.forEach(k=>k.gpu()),it=1,L=!0},theme:k0,message(y){switch(y.type){case"state":kr(y.state,y.quick,y.back,y.fresh);break;case"palette":K=y.palette||K,k0();break;default:}},hover(y,E){let p=y?ya(y,E):null,k=Aa(p)?p:null;k!==n0&&(n0=k,L=!0),y&&!p&&ba(y,E,z0)&&Math.hypot(z0[0]-q.x,z0[1]-q.z)>.035&&(At(z0[0],z0[1],1.6,-.0032),q.x=z0[0],q.z=z0[1])},tap(y,E){let p=ya(y,E);Aa(p)?t.send({type:"take",cargo:p==="f"||p==="boat"?null:p}):!p&&ba(y,E,z0)&&At(z0[0],z0[1],2.6,-.02)},motion(){t.still&&(P=null,j=null,B.start=-10,U&&(U.u=U.plan.end),B.splashed=!0),L=!0},update(y){let E=!!(P||U||j&&i0-j.start<pe);if(t.still||(i0+=y,P&&(P.u+=y*P.rate),U&&(U.u+=y)),U&&!U.told&&U.u>=U.plan.told&&(U.told=!0,t.send({type:"lost",state:U.state})),j&&i0-j.start>=pe&&(j=null),!t.still&&i0>E0&&yr(),Ko(),M[0]=i0,A0&&f0&&!t.still){V0=Math.min(3,V0+y/mc);let k=0;for(;V0>=1;)V0-=1,k+=1;k&&(zr(),Fa(k))}else A0&&it&&(f0?Fa(1):M0&&(ka(),o.bindFramebuffer(o.FRAMEBUFFER,null),o.enable(o.DEPTH_TEST),o.enable(o.CULL_FACE)));it=0,(E||L)&&t.shadowsMoved();let p=L;return L=!1,!t.still||E||p},draw(y){if(!A0)return;let E=y!=="shadow",p=y==="reflection";if(o.activeTexture(o.TEXTURE8),o.bindTexture(o.TEXTURE_2D,A0.groundMap),E){let R=A0.ground.program.color,J=R.uniforms;o.useProgram(R.program),o.uniform3fv(J.uGrass,D.grass),o.uniform3fv(J.uSoil,D.soil),o.uniform3fv(J.uMud,D.mud),o.uniform3fv(J.uSand,D.sand),o.uniform3fv(J.uStone,D.stone),o.uniform4fv(J.uWorn,b),jt(o,A0.ground.mesh)}if(n.w.draw(y),n.g.draw(y),n.c.draw(y),c.draw(y),i.draw(y),a[0].draw(y),a[1].draw(y),l.draw(y),f.draw(y),h.draw(y),!E)return;let k=A0.grass.program.color;if(o.useProgram(k.program),o.uniform1f(k.uniforms.uTime,t.still?0:i0),o.uniform1f(k.uniforms.uWind,t.still?0:.4),o.uniform1f(k.uniforms.uLean,.35),o.uniform3fv(k.uniforms.uBase,D.base),o.uniform3fv(k.uniforms.uTip,D.tip),o.uniform3fv(k.uniforms.uDry,D.dry),o.disable(o.CULL_FACE),jt(o,A0.grass.mesh,ua),o.uniform3fv(k.uniforms.uBase,D.reedBase),o.uniform3fv(k.uniforms.uTip,D.reedTip),o.uniform1f(k.uniforms.uWind,t.still?0:.25),o.uniform1f(k.uniforms.uLean,.2),jt(o,A0.reeds,da),o.enable(o.CULL_FACE),!p){s.draw(y);let R=A0.water.program.color,J=R.uniforms;o.useProgram(R.program),o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,M0?M0.texture:A0.even),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,f0?f0.textures[f0.current]:A0.flat),M[1]=t.reflected?1:0,M[2]=M0?1:0,o.uniform4fv(J.uWater,M),o.uniform1f(J.uHasWaves,f0?1:0),o.uniform2f(J.uTexel,1/Co,1/Io),o.uniform3fv(J.uScatter,D.scatter),o.uniform3fv(J.uAbsorb,D.absorb),o.uniform3fv(J.uFoam,D.foam),o.uniform3fv(J.uSand,D.sand),o.uniform3fv(J.uMud,D.mud),o.uniform3fv(J.uStone,D.stone),o.uniform3fv(J.uWeed,D.weed),jt(o,A0.water.mesh);let a0=A0.lily.program.color;o.useProgram(a0.program),o.uniform1f(a0.uniforms.uHasWaves,f0?1:0),o.uniform2f(a0.uniforms.uTexel,1/Co,1/Io),o.uniform1f(a0.uniforms.uTime,t.still?0:i0),o.uniform3fv(a0.uniforms.uPad,D.pad),o.uniform3fv(a0.uniforms.uPetal,D.petal),o.uniform3fv(a0.uniforms.uHeart,D.heart),o.disable(o.CULL_FACE),jt(o,A0.lily.mesh,ir.length),o.enable(o.CULL_FACE)}let F=A0.flies.program.color,N=t.dark;o.useProgram(F.program),o.uniform1f(F.uniforms.uTime,t.still?0:i0),o.uniform1f(F.uniforms.uSize,N?.035:.014),o.uniform1f(F.uniforms.uBlink,N&&!t.still?1:0),o.uniform4f(F.uniforms.uColor,N?2.2:1,N?2.6:.98,N?.7:.9,N?0:.7),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o.depthMask(!1),o.disable(o.CULL_FACE),jt(o,A0.flies.mesh,ma),o.enable(o.CULL_FACE),o.depthMask(!0),o.disable(o.BLEND)},overlay(y,E){Er(),m.screenWidth=y,m.screenHeight=E,d.draw(m)},resize(){L=!0}}}export{Pi as camera,_c as default};
