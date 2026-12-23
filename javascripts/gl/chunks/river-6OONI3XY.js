import{a as Wa,b as mt,c as oo,d as Dt,e as Mt,f as Ka,g as Go,h as lo,i as Nn}from"./chunk-MI3SRXYM.js";import{a as Ft,b as Na,c as Ga,f as No}from"./chunk-QT3SOE25.js";import{a as se}from"./chunk-MQ6QIYLF.js";import{B as Ua,i as to,j as Ze,n as Jt,o as io,p as Ht,q as Ha,r as Et,s as At,t as Ct,v as wo,w as Oa,x as Mo}from"./chunk-76NCFRHC.js";var rt=["f","w","g","c"],Ja={f:"farmer",w:"wolf",g:"goat",c:"cabbage"},Gn={f:8,w:4,g:2,c:1};var Wn=15,st=(t,n)=>t&Gn[n]?1:0;function Kn(t){let n=st(t,"f");return[["w","g"],["g","c"]].filter(([o,e])=>st(t,o)!==n&&st(t,e)!==n)}function ja(t){return Kn(t).map(([n,o])=>`the ${Ja[n]} eats the ${Ja[o]}`).join(" and ")||null}function Va(t){if(ja(t))return[];let n=st(t,"f");return[null,"w","g","c"].filter(o=>o===null||st(t,o)===n).map(o=>{let e=t^Gn.f^(o?Gn[o]:0);return{cargo:o,next:e,problem:ja(e)}})}var on=2*Math.PI,en=t=>Math.min(1,Math.max(0,t)),Xa=t=>t*t*(3-2*t),O0=(t,n,o)=>Xa(en((o-t)/(n-t))),Wo=(t,n,o,e)=>e<n?O0(t,n,e):1-O0(n,o,e),$a=t=>t-on*Math.round(t/on),eo=7,De=.72,tn=3,nc={w:.6,g:.5},ac={w:.54,g:.45},sc=[[1.83,1.05],[1.68,.79],[1.665,.56],[1.785,.425]],rc=[[1.79,-.02],[1.76,.4],[1.81,.79]],cc=[[1.86,-.2],[1.915,.005]],Jn=.55,Ya=.09,ic=.16;function lc(t){let n=[],o=r=>t[Math.min(t.length-1,Math.max(0,r))];for(let r=0;r<t.length-1;r++){let[s,a,c,h]=[o(r-1),o(r),o(r+1),o(r+2)];for(let f=0;f<16;f++){let u=f/16;n.push([0,1].map(d=>.5*(2*a[d]+(c[d]-s[d])*u+(2*s[d]-5*a[d]+4*c[d]-h[d])*u*u+(3*a[d]-s[d]-3*c[d]+h[d])*u*u*u)))}}n.push(o(t.length-1));let e=[0];for(let r=1;r<n.length;r++)e.push(e[r-1]+Math.hypot(n[r][0]-n[r-1][0],n[r][1]-n[r-1][1]));let i=r=>{let s=1;for(;s<e.length-1&&e[s]<r;)s+=1;let a=en((r-e[s-1])/Math.max(1e-6,e[s]-e[s-1]));return[0,1].map(c=>n[s-1][c]+(n[s][c]-n[s-1][c])*a)},l=e[e.length-1];return[l,r=>{let[s,a]=i(r),[c,h]=i(Math.max(0,r-.04)),[f,u]=i(Math.min(l,r+.04));return[s,a,Math.atan2(f-c,u-h)]}]}function jn(t,[n,o],e,i,l,r){let[s,a]=lc([[n,o],...i]),c=r+1.25*s/nc[t],h=a(s),f=Math.atan2(l[0]-h[0],l[1]-h[1]);return{end:c,yaw:f,at:[h[0],h[1]],walk(u,d){let m=en((u-r)/(c-r)),x=s*(.75*m+.25*Xa(m)+.12*Math.sin(on*m)*-.5),[w,g,M]=a(x),y=O0(r-.25,r+.45,u),b=O0(c-.45,c+.05,u),D=e+$a(M-e)*y;d.x=w,d.z=g,d.yaw=D+$a(f-D)*b,d.walk=Math.min(O0(r-.2,r+.15,u),1-O0(c-.2,c+.1,u)),d.phase=x/ac[t]*on}}}function Qa(t,n,o,e){let i=y=>y.map(([b,D])=>[t*b,D]),l=!!n.w,s=!!n.c?jn("g",n.g,o,i(sc),n.c,.45):null,a=s?s.end+.4:0,c=s?Math.hypot(n.c[0]-s.at[0],n.c[1]-s.at[1]):0,h=s?[s.at[0]+Math.sin(s.yaw)*.14,s.at[1]+Math.cos(s.yaw)*.14]:[n.g[0]+Math.sin(o)*.17,n.g[1]+Math.cos(o)*.17],f=null,u=1/0;if(l){let y=i(s?cc:rc),b=jn("w",n.w,o,y,h,0);f=jn("w",n.w,o,y,h,Math.max(.55,a+tn*De-b.end-.2)),u=f.end+.12}let d=s?{yaw:s.yaw,at:s.at}:{yaw:o,at:n.g},m=u+.3,x=m+.72,w=l&&(f.at[0]-d.at[0])*Math.cos(d.yaw)-(f.at[1]-d.at[1])*Math.sin(d.yaw)>0?1:-1,g=a+(l?tn:eo)*De,M={w(y,b){f.walk(y,b);let D=Wo(u-.16,u+.12,u+.85,y);b.prowl=O0(f.end-2.2,f.end-1.2,y)*(1-O0(u+.5,u+1.2,y)),b.lunge=D,b.jaws=Wo(u-.22,u-.02,u+.1,y)*.6-O0(u,u+.1,y)*(1-O0(u+.5,u+.8,y))*.12,b.shake=O0(u+.1,u+.2,y)*(1-O0(u+.45,u+.6,y)),b.sniff=Wo(x+.35,x+.9,x+2.4,y),b.x+=Math.sin(b.yaw)*(.09*D-.05*O0(u+.5,u+1.1,y)),b.z+=Math.cos(b.yaw)*(.09*D-.05*O0(u+.5,u+1.1,y)),b.notice=O0(0,.4,y)*(1-O0(f.end-2.4,f.end-1.6,y))},g(y,b){if(s){s.walk(y,b);let z=Math.min((l?tn:eo)-1e-6,Math.max(0,(y-a)/De)),S=z%1,R=y>a&&y<g?1:0,[W,K]=[e[Math.max(0,Math.floor(z)-1)],e[Math.floor(z)]],P=O0(0,.18,S),U=1-R*P*(1-O0(.3,.5,S));b.graze=O0(s.end-.15,a,y)*(1-O0(g,g+.6,y)),b.low=(z/eo)**.8,b.aim=-(W[0]+(K[0]-W[0])*P),b.reach=c-(W[2]+(K[2]-W[2])*P)-.022*U,b.height=W[1]+(K[1]-W[1])*P+.02*U,b.gape=R*Wo(0,.17,.3,S),b.tug=R*Wo(.26,.42,.66,S),b.chew=Math.max(R*O0(.5,.62,S),O0(g,g+.4,y))*(1-O0(u-.1,u,y)),b.x+=Math.sin(b.yaw)*.035*b.low*b.graze,b.z+=Math.cos(b.yaw)*.035*b.low*b.graze}if(!l)return;let D=en((y-m)/(x-m)),p=Math.max(0,y-x),A=y>x?.09*Math.exp(-7*p)*Math.abs(Math.sin(14*p)):0,C=Math.min(1.53,Math.PI/2*D**2.3)-A;b.startle=Wo(u-.55,u-.2,m+.3,y),b.away=w,b.graze*=1-O0(u-.5,u-.15,y),b.buckle=Wo(u,u+.25,x,y),b.fall=w*Math.max(0,C),b.slump=O0(x-.1,x+.45,y);let L=Ya*(1-Math.cos(C))+Jn*Math.sin(C)*(1-.12*D);b.aside=-w*L,b.sunk=Math.max(Jn*Math.cos(C)+Ya*Math.sin(C),ic)-Jn},c(){}};return{end:l?x+2.6:g+.8,told:l?x+.25:a+2.2*De,pose:(y,b,D)=>M[y](b,D),eaten(y){if(!s||y<=a)return 0;let b=Math.min(l?tn:eo,(y-a)/De),D=Math.floor(b);return D+(b>D?O0(.2,.32,b-D):0)},from:s?Math.atan2(s.at[0]-n.c[0],s.at[1]-n.c[1]):0}}function no(t,n){let o=[1/0,1/0,1/0],e=[-1/0,-1/0,-1/0];t.forEach(({positions:a})=>{for(let c=0;c<a.length;c++)o[c%3]=Math.min(o[c%3],a[c]),e[c%3]=Math.max(e[c%3],a[c])});let i=o.map(a=>Math.floor(a/n)),l=e.map((a,c)=>Math.floor(a/n)-i[c]+1),r=new Uint8Array(l[0]*l[1]*l[2]),s=(a,c,h)=>{let f=Math.floor(a/n)-i[0],u=Math.floor(c/n)-i[1],d=Math.floor(h/n)-i[2];return f<0||u<0||d<0||f>=l[0]||u>=l[1]||d>=l[2]?-1:(d*l[1]+u)*l[0]+f};return t.forEach(({positions:a,indices:c})=>{for(let h=0;h<c.length;h+=3){let[f,u,d]=[c[h]*3,c[h+1]*3,c[h+2]*3];r[s(a[f],a[f+1],a[f+2])]=1,r[s((a[f]+a[u]+a[d])/3,(a[f+1]+a[u+1]+a[d+1])/3,(a[f+2]+a[u+2]+a[d+2])/3)]=1}}),{size:n,isFull:(a,c,h)=>r[s(a,c,h)]===1}}function fo({positions:t,normals:n},{size:o,isFull:e},{face:i=1,rays:l=40,reach:r=14,ground:s=-1/0}={}){let a=new Float32Array(t.length/3),c=Array.from({length:l},(h,f)=>{let u=1-2*(f+.5)/l,d=f*2.39996;return[Math.cos(d)*Math.sqrt(1-u*u),u,Math.sin(d)*Math.sqrt(1-u*u)]});for(let h=0;h<a.length;h++){let[f,u,d]=[n[h*3]*i,n[h*3+1]*i,n[h*3+2]*i],[m,x,w]=[t[h*3]+f*o*1.9,t[h*3+1]+u*o*1.9,t[h*3+2]+d*o*1.9],g=0,M=0;for(let y=0;y<l;y++){let[b,D,p]=c[y],A=b*f+D*u+p*d;if(A>.05){let C=1;for(let L=0;L<r;L++){let z=L*o*.8;if(x+D*z<s||e(m+b*z,x+D*z,w+p*z)){C=Math.pow(L/r,1.5);break}}M+=A,g+=A*C}}a[h]=M?g/M:1}return a}var nn=(t,n)=>n.map(o=>Math.max(t,((t*(2.0404*o-.3324)-4.7951*o+.6417)*t+2.7552*o+.6903)*t));var Vn=(t,n,o)=>{if(o<=0)return Math.min(t,n);let e=Math.max(o-Math.abs(t-n),0)/o;return Math.min(t,n)-e*e*o*.25},ts=(t,n,o)=>{let e=Math.min(1,Math.max(0,(o-t)/(n-t)));return e*e*(3-2*e)};function fc([t,n,o]){let[e,i,l,r,s,a]=[Math.cos(t),Math.sin(t),Math.cos(n),Math.sin(n),Math.cos(o),Math.sin(o)];return[s*l,s*r*i-a*e,s*r*e+a*i,a*l,a*r*i+s*e,a*r*e-s*i,-r,l*i,l*e]}function an(t,n,o){let e=Math.imul(t,374761393)+Math.imul(n,668265263)+Math.imul(o,1274126177);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function d0(t,n,o){let e=Math.floor(t),i=Math.floor(n),l=Math.floor(o),r=t-e,s=n-i,a=o-l,c=r*r*(3-2*r),h=s*s*(3-2*s),f=a*a*(3-2*a),u=(m,x,w)=>m+(x-m)*w,d=m=>u(u(an(e,i,m),an(e+1,i,m),c),u(an(e,i+1,m),an(e+1,i+1,m),c),h);return u(d(l),d(l+1),f)*2-1}function Za(t){let n={...t,k:t.k??.03,bone:t.bone??0,material:t.material??0,own:t.material!==void 0};if(t.kind==="ellipsoid"||t.kind==="box"){let[o,e,i]=t.r,l=t.turn?fc(t.turn):null,r=t.kind==="box"?Math.hypot(o,e,i):Math.max(o,e,i),s=t.kind==="box"?Math.min(t.round??.004,o,e,i):0;Object.assign(n,{cx:t.at[0],cy:t.at[1],cz:t.at[2],rx:o-s,ry:e-s,rz:i-s,round:s,m:l?[l[0],l[3],l[6],l[1],l[4],l[7],l[2],l[5],l[8]]:null,box:[t.at[0]-r,t.at[1]-r,t.at[2]-r,t.at[0]+r,t.at[1]+r,t.at[2]+r]}),t.kind==="ellipsoid"&&Object.assign(n,{rx:o,ry:e,rz:i})}else{let[o,e,i]=t.a,[l,r,s]=t.b,[a,c]=t.r,h=l-o,f=r-e,u=s-i,d=h*h+f*f+u*u,m=a-c;Object.assign(n,{ax:o,ay:e,az:i,bax:h,bay:f,baz:u,l2:d,rr:m,a2:d-m*m,il2:1/d,r1:a,r2:c,box:[Math.min(o-a,l-c),Math.min(e-a,r-c),Math.min(i-a,s-c),Math.max(o+a,l+c),Math.max(e+a,r+c),Math.max(i+a,s+c)]})}return n}function re(t,n,o,e){if(t.kind==="ellipsoid"||t.kind==="box"){let w=n-t.cx,g=o-t.cy,M=e-t.cz;if(t.m){let S=t.m,R=S[0]*w+S[1]*g+S[2]*M,W=S[3]*w+S[4]*g+S[5]*M,K=S[6]*w+S[7]*g+S[8]*M;w=R,g=W,M=K}if(t.kind==="box"){let S=Math.abs(w)-t.rx,R=Math.abs(g)-t.ry,W=Math.abs(M)-t.rz,K=Math.max(S,0),P=Math.max(R,0),U=Math.max(W,0);return Math.sqrt(K*K+P*P+U*U)+Math.min(Math.max(S,R,W),0)-t.round}let y=w/t.rx,b=g/t.ry,D=M/t.rz,p=Math.sqrt(y*y+b*b+D*D),A=y/t.rx,C=b/t.ry,L=D/t.rz,z=Math.sqrt(A*A+C*C+L*L);return z>1e-12?p*(p-1)/z:-Math.min(t.rx,t.ry,t.rz)}let i=n-t.ax,l=o-t.ay,r=e-t.az,s=i*t.bax+l*t.bay+r*t.baz,a=s-t.l2,c=i*t.l2-t.bax*s,h=l*t.l2-t.bay*s,f=r*t.l2-t.baz*s,u=c*c+h*h+f*f,d=s*s*t.l2,m=a*a*t.l2,x=Math.sign(t.rr)*t.rr*t.rr*u;return Math.sign(a)*t.a2*m>x?Math.sqrt(u+m)*t.il2-t.r2:Math.sign(s)*t.a2*d<x?Math.sqrt(u+d)*t.il2-t.r1:(Math.sqrt(u*t.a2*t.il2)+s*t.rr)*t.il2-t.r1}function os(t,n,o,e,i=0){let l=t.grain??70;return re(t,n,o,e)-i+(t.ragged?t.ragged*(d0(n*l,o*l,e*l)+.5*d0(n*l*2.3+7.1,o*l*2.3+1.3,e*l*2.3+4.7)):0)}function hc(t,n,o,e,i=0){let l=t.soft??.003;return 1-ts(-l,l,os(t,n,o,e,i))}function X0({shapes:t,paints:n=[],step:o=.012,skeleton:e=null}){let i=q=>q.layer??(q.cut?1:0),l=t.map(Za).sort((q,O)=>i(q)-i(O)),r=n.map(Za),s=r.filter(q=>q.raise).map(q=>{let O=(q.soft??.003)+1.5*(q.ragged??0)+q.raise+2*o;return{p:q,box:q.box.map((N,e0)=>N+(e0<3?-O:O))}}),a=new Int8Array(16).fill(-1),c=new Float64Array(16).fill(.03),h=o,f=3*h,u=[1/0,1/0,1/0],d=[-1/0,-1/0,-1/0];e&&e.forEach(([q,O,,N])=>{a[q]=O,c[q]=N??.03});let m=q=>e?q.bone:0,x=(q,O)=>e?a[q]===O||a[O]===q:q!==O,w=q=>Math.max(q.k,e?c[q.bone]:0);l.forEach(q=>{q.group=m(q);for(let O=0;O<3;O++)u[O]=Math.min(u[O],q.box[O]-w(q)),d[O]=Math.max(d[O],q.box[O+3]+w(q))});let g=u.map(q=>q-f),M=Math.ceil((d[0]-u[0]+2*f)/h)+1,y=Math.ceil((d[1]-u[1]+2*f)/h)+1,b=Math.ceil((d[2]-u[2]+2*f)/h)+1,D=6,p=Math.ceil(M/D),A=Math.ceil(y/D),C=Math.ceil(b/D),L=new Array(p*A*C),z=D*h;for(let q=0;q<C;q++)for(let O=0;O<A;O++)for(let N=0;N<p;N++){let e0=g[0]+N*z-h,s0=g[1]+O*z-h,U0=g[2]+q*z-h,$0=e0+z+2*h,b0=s0+z+2*h,r0=U0+z+2*h,x0=[];l.forEach((R0,P0)=>{let ot=w(R0)+2*h;R0.box[0]-ot<$0&&R0.box[3]+ot>e0&&R0.box[1]-ot<b0&&R0.box[4]+ot>s0&&R0.box[2]-ot<r0&&R0.box[5]+ot>U0&&x0.push(P0)}),L[N+p*(O+A*q)]=x0}let S=(q,O,N)=>{let e0=Math.min(p-1,Math.max(0,Math.floor((q-g[0])/z))),s0=Math.min(A-1,Math.max(0,Math.floor((O-g[1])/z))),U0=Math.min(C-1,Math.max(0,Math.floor((N-g[2])/z)));return L[e0+p*(s0+A*U0)]},R=new Float64Array(16),W=(q,O,N,e0)=>{let s0=0;for(let b0=0;b0<e0.length;b0++){let r0=l[e0[b0]],x0=r0.group,R0=1<<x0;s0&R0?r0.cut?R[x0]=-Vn(-R[x0],re(r0,q,O,N),r0.k):R[x0]=Vn(R[x0],re(r0,q,O,N),r0.k):r0.cut||(R[x0]=re(r0,q,O,N),s0|=R0)}let U0=1e9,$0=0;for(let b0=0;b0<16;b0++)s0&1<<b0&&R[b0]<U0&&(U0=R[b0],$0=b0);if(e)for(let b0=1;b0<16;b0++){let r0=a[b0];r0>0&&s0&1<<b0&&s0&1<<r0&&(U0=Math.min(U0,Vn(R[b0],R[r0],c[b0])))}for(let b0=0;b0<s.length;b0++){let{p:r0,box:x0}=s[b0];q>x0[0]&&q<x0[3]&&O>x0[1]&&O<x0[4]&&N>x0[2]&&N<x0[5]&&(!r0.bones||r0.bones.includes($0))&&(U0-=r0.raise*hc(r0,q,O,N))}return U0},K=(q,O,N)=>Math.min(z,W(q,O,N,S(q,O,N))),P=new Float32Array(M*y*b),U=(q,O,N)=>q+M*(O+y*N);for(let q=0;q<b;q++)for(let O=0;O<y;O++)for(let N=0;N<M;N++){let e0=L[Math.min(p-1,Math.floor(N/D))+p*(Math.min(A-1,Math.floor(O/D))+A*Math.min(C-1,Math.floor(q/D)))];P[U(N,O,q)]=e0.length?W(g[0]+N*h,g[1]+O*h,g[2]+q*h,e0):z}let Q=new Int32Array((M-1)*(y-1)*(b-1)).fill(-1),$=(q,O,N)=>q+(M-1)*(O+(y-1)*N),n0=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],i0=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],p0=new Float64Array(8),M0=[];for(let q=0;q<b-1;q++)for(let O=0;O<y-1;O++)for(let N=0;N<M-1;N++){let e0=0;for(let r0=0;r0<8;r0++)p0[r0]=P[U(N+n0[r0][0],O+n0[r0][1],q+n0[r0][2])],e0+=p0[r0]<0?1:0;if(e0===0||e0===8)continue;let s0=0,U0=0,$0=0,b0=0;for(let r0=0;r0<12;r0++){let[x0,R0]=i0[r0];if(p0[x0]<0!=p0[R0]<0){let P0=p0[x0]/(p0[x0]-p0[R0]);s0+=n0[x0][0]+(n0[R0][0]-n0[x0][0])*P0,U0+=n0[x0][1]+(n0[R0][1]-n0[x0][1])*P0,$0+=n0[x0][2]+(n0[R0][2]-n0[x0][2])*P0,b0+=1}}Q[$(N,O,q)]=M0.length/3,M0.push(g[0]+(N+s0/b0)*h,g[1]+(O+U0/b0)*h,g[2]+(q+$0/b0)*h)}let W0=[],A0=(q,O,N,e0,s0,U0,$0)=>{if(q<0||O<0||N<0||e0<0)return;let b0=T0=>[M0[T0*3],M0[T0*3+1],M0[T0*3+2]],[r0,x0,R0,P0]=[b0(q),b0(O),b0(N),b0(e0)],ot=[R0[0]-r0[0],R0[1]-r0[1],R0[2]-r0[2]],ht=[P0[0]-x0[0],P0[1]-x0[1],P0[2]-x0[2]],Kt=[ot[1]*ht[2]-ot[2]*ht[1],ot[2]*ht[0]-ot[0]*ht[2],ot[0]*ht[1]-ot[1]*ht[0]];Kt[0]*s0+Kt[1]*U0+Kt[2]*$0>=0?W0.push(q,O,N,q,N,e0):W0.push(q,N,O,q,e0,N)};for(let q=0;q<b;q++)for(let O=0;O<y;O++)for(let N=0;N<M;N++){let e0=P[U(N,O,q)];if(N<M-1&&O>0&&q>0&&O<y-1&&q<b-1&&e0<0!=P[U(N+1,O,q)]<0){let s0=e0<0?1:-1;A0(Q[$(N,O-1,q-1)],Q[$(N,O,q-1)],Q[$(N,O,q)],Q[$(N,O-1,q)],s0,0,0)}if(O<y-1&&N>0&&q>0&&N<M-1&&q<b-1&&e0<0!=P[U(N,O+1,q)]<0){let s0=e0<0?1:-1;A0(Q[$(N-1,O,q-1)],Q[$(N,O,q-1)],Q[$(N,O,q)],Q[$(N-1,O,q)],0,s0,0)}if(q<b-1&&N>0&&O>0&&N<M-1&&O<y-1&&e0<0!=P[U(N,O,q+1)]<0){let s0=e0<0?1:-1;A0(Q[$(N-1,O-1,q)],Q[$(N,O-1,q)],Q[$(N,O,q)],Q[$(N-1,O,q)],0,0,s0)}}let C0=M0.length/3,h0=new Float32Array(C0*3),tt=new Float32Array(C0*3),F0=new Float32Array(C0*4),ft=new Uint8Array(C0),z0=new Uint8Array(C0),u0=new Float32Array(C0),y0=h*.5;for(let q=0;q<C0;q++){let O=M0[q*3],N=M0[q*3+1],e0=M0[q*3+2];for(let J0=0;J0<2;J0++){let B0=S(O,N,e0),nt=W(O,N,e0,B0),go=(W(O+y0,N,e0,B0)-W(O-y0,N,e0,B0))/(2*y0),_t=(W(O,N+y0,e0,B0)-W(O,N-y0,e0,B0))/(2*y0),ke=(W(O,N,e0+y0,B0)-W(O,N,e0-y0,B0))/(2*y0),ze=go*go+_t*_t+ke*ke;if(ze>1e-12&&Math.abs(nt)<2*h){let _o=nt/Math.max(ze,Math.abs(nt)*Math.sqrt(ze)/h);O-=_o*go,N-=_o*_t,e0-=_o*ke}}let s0=S(O,N,e0),U0=K(O+y0,N,e0)-K(O-y0,N,e0),$0=K(O,N+y0,e0)-K(O,N-y0,e0),b0=K(O,N,e0+y0)-K(O,N,e0-y0),r0=Math.sqrt(U0*U0+$0*$0+b0*b0)||1;h0[q*3]=O,h0[q*3+1]=N,h0[q*3+2]=e0,tt[q*3]=U0/r0,tt[q*3+1]=$0/r0,tt[q*3+2]=b0/r0;let x0=-1,R0=1/0,P0=-1,ot=1/0;for(let J0=0;J0<s0.length;J0++){let B0=l[s0[J0]],nt=re(B0,O,N,e0);B0.cut?B0.own&&Math.abs(nt)<ot&&(ot=Math.abs(nt),P0=s0[J0]):nt<R0&&(R0=nt,x0=s0[J0])}let ht=x0>=0?l[x0]:l[0],Kt=-1,T0=1/0;for(let J0=0;J0<s0.length;J0++){let B0=l[s0[J0]];if(!B0.cut&&B0.bone!==ht.bone&&x(B0.bone,ht.bone)){let nt=re(B0,O,N,e0);nt<T0&&(T0=nt,Kt=s0[J0])}}let D0=P0>=0&&ot<Math.abs(R0)?l[P0].material:ht.material,xt=D0,qt=0;for(let J0=0;J0<r.length;J0++){let B0=r[J0];if(B0.bones&&!B0.bones.includes(ht.bone))continue;let nt=B0.soft??.003,go=os(B0,O,N,e0,B0.raise?2*nt:0),_t=1-ts(-nt,nt,go);if(_t<=0){D0===xt&&go<nt+2.5*h&&(xt=B0.material);continue}D0===xt&&(qt=0),B0.material===xt&&D0!==xt?qt+=(1-qt)*_t:B0.material===D0?qt*=1-_t:_t>=qt&&(qt>.5&&(D0=xt),xt=B0.material,qt=_t)}qt<=.002&&(qt=0);let ee=ht.bone,ne=Kt>=0?l[Kt].bone:ee,Qt=a[ne]===ee?ne:ee,Qe=Math.max(e?c[Qt]*1.5:ht.k,.03),Zt=Kt>=0?Math.min(1,Math.max(0,(T0-R0)/Qe)):1;F0[q*4]=ee+16*ne,F0[q*4+2]=.5*(1-Zt*Zt*(3-2*Zt)),ft[q]=D0,z0[q]=xt,u0[q]=qt}uc(W0,ft,z0,u0);for(let q=0;q<C0;q++)F0[q*4+1]=ft[q]+16*z0[q],F0[q*4+3]=1-u0[q];return{positions:h0,normals:tt,indices:C0>65535?new Uint32Array(W0):new Uint16Array(W0),extra:F0,field:K}}function uc(t,n,o,e){let i=(c,h)=>n[c]===h&&e[c]<.999||o[c]===h&&e[c]>.001,l=new Map,r=(c,h)=>{let f=c*256+h;l.set(f,(l.get(f)||0)+1)};for(let c=0;c<t.length;c+=3){let h=[];for(let f=0;f<3;f++){let u=t[c+f];[n[u],o[u]].forEach(d=>{i(u,d)&&!h.includes(d)&&h.push(d)})}if(h.length===2){let f=Math.min(h[0],h[1])*16+Math.max(h[0],h[1]);for(let u=0;u<3;u++)r(t[c+u],f)}}let s=new Map;l.forEach((c,h)=>{let f=Math.floor(h/256),u=h%256,d=u>>4,m=u&15;[n[f],o[f]].every(w=>!i(f,w)||w===d||w===m)&&c>(s.get(f)||[0])[0]&&s.set(f,[c,d,m])}),s.forEach(([,c,h],f)=>{let u=(o[f]===h?e[f]:0)+(n[f]===h?1-e[f]:0);n[f]=c,o[f]=h,e[f]=Math.min(1,u)});let a=(c,h)=>(e[h]>=.999||n[h]===n[c])&&(e[h]<=.001||o[h]===o[c]);for(let c=0;c<t.length;c+=3){let[h,f,u]=[t[c],t[c+1],t[c+2]];a(u,h)&&a(u,f)||(a(h,f)&&a(h,u)?(t[c]=f,t[c+1]=u,t[c+2]=h):a(f,h)&&a(f,u)&&(t[c]=u,t[c+1]=h,t[c+2]=f))}}function jt(t){let n=t.reduce((r,s)=>r+s.positions.length/3,0),o=new(n>65535?Uint32Array:Uint16Array)(t.reduce((r,s)=>r+s.indices.length,0)),e=(r,s,a)=>{if(!t.some(f=>f[r]))return null;let c=new Float32Array(n*s).fill(a),h=0;return t.forEach(f=>{f[r]&&c.set(f[r],h*s),h+=f.positions.length/3}),c},i=0,l=0;return t.forEach(r=>{for(let s=0;s<r.indices.length;s++)o[l+s]=r.indices[s]+i;i+=r.positions.length/3,l+=r.indices.length}),{positions:e("positions",3,0),normals:e("normals",3,0),indices:o,extra:e("extra",t[0].extra.length/(t[0].positions.length/3),0),skin:e("skin",4,1),flow:e("flow",3,0),open:e("open",1,1)}}var Ie=.4,ce=.02,lt=1024,dc=[[-.01,1,1.5,.14,.0034],[-.002,.6,1.2,.19,.0046],[.008,.32,.98,.23,.0056],[.034,.18,.8,.255,.0056],[.084,.26,.7,.225,.0048],[.142,.36,.64,.17,.0039],[.2,.42,.6,.115,.0031],[.252,.44,.56,.07,.0024]],es=.0025,$n=160;function mc(t){let n=se(t),o=[],e=.004,i=new Uint16Array($n*$n),l=[[],[],[],[]],r=0;function s([f,u,d,m,x,w,g,M]){let y=Math.max(3,Math.round(x/e)),b=[99,13,6.5,99][g],D=++r,p=g?z=>1-.97*z:z=>(.55+.45*Math.exp(-z*6))*(1-.72*z),A=b*(.7+.6*n()),C=n()<.5?1:-1,L=d;for(let z=0;z<y;z++){let S=z/y;L+=(w(S)-L)*.14+n.normal()*(g?.04:.006);let R=f+Math.sin(L)*e,W=u+Math.cos(L)*e,K=m*p(S),P=Math.floor((W+ce)/es)*$n+Math.floor((R+Ie/2)/es),U=i[P];if(o.push(f,u,R,W,K,m*p((z+1)/y)),g>1&&U&&U!==D&&(U!==M||z>5))return;if(i[P]=i[P]||D,f=R,u=W,g&&g<3&&z>A){let Q=C*(.75+.35*n()),$=L;l[g+1].push([f,u,L+Q,K*(g===1?.46:.6),(g===1?.13:.06)*(.6+.8*n())*(1-.4*S),n0=>$+Q*(1-.35*n0),g+1,D]),L-=C*.13,C=-C,A=z+b*(.7+.6*n())}}}s([0,-ce,0,.0125,.37,f=>.05*Math.sin(f*5),0,0]);let a=o.slice(),c=f=>a[Math.min(a.length-6,6*Math.max(0,Math.round((f+ce)/e)))];[1,-1].forEach(f=>{dc.forEach(([u,d,m,x,w])=>{let g=u+(f<0?.015:0)+.006*n(),M=.92+.16*n();l[1].push([c(g)+f*.002,g,f*d,w,x*(.92+.16*n()),y=>f*(d+(m*M-d)*y),1,1])})});let h=0;return l.forEach((f,u)=>{h=u===3?o.length/6:h;for(let d=0;d<f.length;d++)s(f[d])}),{strokes:new Float32Array(o),coarse:h}}var Yn=`
const float PIECE = ${Ie.toFixed(3)};
const float BELOW = ${ce.toFixed(3)};
`,pc=`${Ft}
in vec2 vUv;
layout(location = 0) out vec4 outColor;
uniform float uHead;
${Yn}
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
`,vc=`${Ft}
layout(location = 0) in vec4 aEnds;
layout(location = 1) in vec2 aWidths;
out vec2 vPoint;
flat out vec4 vEnds;
flat out vec2 vWidths;
${Yn}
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
`,xc=`${Ft}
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
`,gc=`${Ft}
in vec2 vUv;
layout(location = 0) out vec4 outColor;
uniform sampler2D uHeights;
${Yn}
float height(vec2 uv) {
  vec3 h = textureLod(uHeights, uv, 0.0).rgb;
  return (mix((h.r - 0.5), 0.0, 0.6 * h.b) + h.g) * 12.0;
}

void main() {
  vec2 e = 1.0 / vec2(${2*lt}.0, ${lt}.0);
  float texel = PIECE * 1000.0 / ${lt}.0;
  vec2 slope = vec2(height(vUv + vec2(e.x, 0.0)) - height(vUv - vec2(e.x, 0.0)), height(vUv + vec2(0.0, e.y)) - height(vUv - vec2(0.0, e.y))) / (2.0 * texel);
  vec3 h = textureLod(uHeights, vUv, 0.0).rgb;

  outColor = vec4(clamp(slope * 0.5 + 0.5, 0.0, 1.0), h.b, h.r);
}
`;function ns(t,n=3){let{gl:o,caps:e}=t,{strokes:i,coarse:l}=mc(n),r=Ct(o,e.floatTargets?{width:2*lt,height:lt,internalFormat:o.RGBA16F,format:o.RGBA,type:o.HALF_FLOAT,filter:o.NEAREST}:{width:2*lt,height:lt,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,filter:o.NEAREST}),s=Ct(o,{width:2*lt,height:lt,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,filter:o.LINEAR_MIPMAP_LINEAR}),a=[wo(o,r),wo(o,s)],c=Ht(o,o.ARRAY_BUFFER,i),h=Ha(o,[{buffer:c,location:0,size:4,stride:24,offset:0,divisor:1},{buffer:c,location:1,size:2,stride:24,offset:16,divisor:1}]),f=o.createVertexArray(),u=[Jt(o,No,pc),Jt(o,vc,xc),Jt(o,No,gc,{uHeights:15})].map(m=>io(o,m)),d=o.getExtension("EXT_texture_filter_anisotropic");return o.disable(o.DEPTH_TEST),o.disable(o.CULL_FACE),o.disable(o.BLEND),o.bindFramebuffer(o.FRAMEBUFFER,a[0]),[1,0].forEach((m,x)=>{o.viewport(x*lt,0,lt,lt),o.useProgram(u[0].program),o.uniform1f(u[0].uniforms.uHead,m),o.bindVertexArray(f),o.drawArrays(o.TRIANGLES,0,3)}),o.enable(o.BLEND),o.blendEquation(o.MAX),o.useProgram(u[1].program),o.bindVertexArray(h),[l,i.length/6].forEach((m,x)=>{o.viewport(x*lt,0,lt,lt),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,m)}),o.blendEquation(o.FUNC_ADD),o.disable(o.BLEND),o.viewport(0,0,2*lt,lt),o.bindFramebuffer(o.FRAMEBUFFER,a[1]),o.useProgram(u[2].program),o.activeTexture(o.TEXTURE15),o.bindTexture(o.TEXTURE_2D,r),o.bindVertexArray(f),o.drawArrays(o.TRIANGLES,0,3),o.bindTexture(o.TEXTURE_2D,s),o.generateMipmap(o.TEXTURE_2D),d&&o.texParameterf(o.TEXTURE_2D,d.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,o.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),o.bindTexture(o.TEXTURE_2D,null),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindVertexArray(null),a.forEach(m=>o.deleteFramebuffer(m)),u.forEach(m=>o.deleteProgram(m.program)),o.deleteVertexArray(h),o.deleteVertexArray(f),o.deleteBuffer(c),o.deleteTexture(r),o.enable(o.DEPTH_TEST),o.enable(o.CULL_FACE),s}var yo=[0,.131,0],fe=.117,Qn=1.07,le=.2,Zn=[[.02,.245,.085,.066],[-.07,.19,.095,.062],[.075,.175,.09,.066],[0,.16,.085,.074],[-.05,.255,0,.092],[.075,.235,-.02,.098],[-.01,.215,-.075,.118]],bo=(t,n,o)=>{let e=Math.min(1,Math.max(0,(o-t)/(n-t)));return e*e*(3-2*e)},ie=(t,n,o=1)=>[t[0]+n[0]*o,t[1]+n[1]*o,t[2]+n[2]*o],Le=t=>{let n=Math.hypot(t[0],t[1],t[2])||1;return[t[0]/n,t[1]/n,t[2]/n]},as=(t,n)=>[t[1]*n[2]-t[2]*n[1],t[2]*n[0]-t[0]*n[2],t[0]*n[1]-t[1]*n[0]],wc=([t,n,o])=>.075*(Math.sin(t*7+1.3)*Math.sin(n*6+.4)+.6*Math.sin(o*11+n*9));function cs({long:t,wide:n,at:o,roll:e=null,frill:i=[.05,.006],material:l,code:r,seed:s,mirrored:a=!1,cells:c=34}){let h=.55*t,f=Math.min(1,.36/t,.19/n),u=(b,D,p)=>{let A=Math.max(0,-D),C=1+.03*d0(p*2.6+s,s,0)+.018*d0(p*8+s,s,4);return[n*b*(1-.3*A*A)*C,(D>0?t-h:h)*D*(D>0?C:1)]},d=(b,D,p,A)=>{let L=Le(ie(o(b+.001,D),o(b-.001,D),-1)),z=Le(ie(o(b,D+.001),o(b,D-.001),-1));return[o(b,D),Le(as(L,z)),Le([0,1,2].map(S=>L[S]*p+z[S]*A))]},m=[],x=[];for(let b=0;b<=c;b++)for(let D=0;D<=c;D++){let[p,A]=[2*D/c-1,2*b/c-1],C=p*Math.sqrt(1-A*A/2),L=A*Math.sqrt(1-p*p/2),z=Math.hypot(C,L),S=z*(1+.32*(1-z)),[R,W]=z>1e-6?[C/z,L/z]:[0,1],K=Math.atan2(R,W),[P,U]=u(R,W,K),Q=Math.hypot(P,U)||1,[$,n0]=[P/Q,U/Q],i0=(1-S)*Q,p0=P*S,M0=h+U*S,W0=bo(.12,.45,M0/t),A0=0;e&&(A0=Math.max(0,e[0]*(1+e[2]*d0(K*1.9+s,s*1.7,3))*W0*(e[3]?bo(-.2,.5,e[3]*R):1)-i0));let[C0,h0,tt]=d(p0-$*A0,M0-n0*A0,$,n0);if(A0>0){let F0=A0/e[1];C0=ie(ie(C0,tt,Math.sin(F0)*e[1]),h0,(1-Math.cos(F0))*e[1]),h0=ie([h0[0]*Math.cos(F0),h0[1]*Math.cos(F0),h0[2]*Math.cos(F0)],tt,-Math.sin(F0))}C0=ie(C0,h0,Math.pow(1-bo(0,i[0],i0),1.5)*i[1]*W0*(Math.sin(K*11+s*2.1)+.8*d0(K*5.5,s,9)+.45*Math.sin(K*27+s))),m.push(...C0),x.push((a?-p0:p0)*f/Ie+.5,(M0*f+ce)/Ie,i0,r)}let w=[],g=c+1;for(let b=0;b<c;b++)for(let D=0;D<c;D++){let p=b*g+D;w.push(p,p+1,p+g+1,p,p+g+1,p+g)}let M=new Float32Array(m.length);for(let b=0;b<m.length;b+=3)M.set(Xn(m[b],m[b+1],m[b+2]),b),M[b+1]=M[b+1]>.01?M[b+1]:.01*Math.exp((M[b+1]-.01)/.01);let y=new Float32Array(M.length);for(let b=0;b<w.length;b+=3){let[D,p,A]=[w[b]*3,w[b+1]*3,w[b+2]*3],C=as([0,1,2].map(L=>M[p+L]-M[D+L]),[0,1,2].map(L=>M[A+L]-M[D+L]));[D,p,A].forEach(L=>C.forEach((z,S)=>{y[L+S]+=z}))}for(let b=0;b<y.length;b+=3)y.set(Le(y.subarray(b,b+3)),b);return sn({positions:M,normals:y,indices:w,skin:new Float32Array(x)},1,l)}function Xn(t,n,o){let[e,i]=[Math.sin(le),Math.cos(le)];return[t,yo[1]+(n-yo[1])*i+o*e,o*i-(n-yo[1])*e]}function sn(t,n,o){let e=t.positions.length/3,i=new Float32Array(e*4);for(let l=0;l<e;l++)i.set([n*17,o*17,0,1],l*4);return{...t,extra:i}}var is=t=>Math.pow(t.reduce((n,o)=>n+Math.pow(Math.abs(o),2.35),0),-1/2.35);function ss(t,n,o,e,i){let[l,r]=[Math.sin(t),Math.cos(t)];return cs({long:o,wide:e,at:(a,c)=>{let h=.18+c/fe,f=a/fe,u=[Math.sin(h)*l,-Math.cos(h),Math.sin(h)*r],d=[Math.cos(f)*u[0]+Math.sin(f)*r,Math.cos(f)*u[1],Math.cos(f)*u[2]-Math.sin(f)*l],m=.0036*n+.0045*bo(.02,.16,a)-.002*bo(.04,.16,-a)+.003*bo(.2,.31,c)+.0045*d0(d[0]*2.3+i,d[1]*2.3,d[2]*2.3),x=(fe-.012)*is(d)+m;return[yo[0]+d[0]*x,yo[1]+d[1]*x*Qn,yo[2]+d[2]*x]},roll:[.009,.007,.8],frill:[.02,.0015],material:0,code:n,seed:i,mirrored:n%2>0})}function Be(t,n,{long:o=.34,wide:e=.17,hug:i=.1,...l}){let r=[],s=0;for(let c=0;c<=80;c++){let h=c/80*(n.length-1),f=Math.min(n.length-2,Math.floor(h)),u=h-f,d=[n[Math.max(0,f-1)],n[f],n[f+1],n[Math.min(n.length-1,f+2)]],m=[0,1].map(x=>.5*(2*d[1][x]+(d[2][x]-d[0][x])*u+(2*d[0][x]-5*d[1][x]+4*d[2][x]-d[3][x])*u*u+(3*d[1][x]-d[0][x]-3*d[2][x]+d[3][x])*u*u*u));s+=c?Math.hypot(m[0]-r[c-1][1],m[1]-r[c-1][2]):0,r.push([s,...m])}return cs({long:o,wide:e,at:(c,h)=>{let f=Math.max(0,h/o*s),u=1;for(;u<80&&r[u][0]<f;)u+=1;let[d,m]=[r[u-1],r[u]],x=(f-d[0])/(m[0]-d[0]),w=d[1]+(m[1]-d[1])*x,g=d[2]+(m[2]-d[2])*x,M=t+c/Math.max(.085,w),y=w*(1-i*(c/e)*(c/e))+.011*d0(c*13+l.seed,h*13,l.seed*3)+.0055*d0(c*31,h*24+l.seed,5);return[Math.sin(M)*y,g-.03*bo(0,1,Math.abs(c)/e)*bo(.05,.2,g)+.004,Math.cos(M)*y]},material:1,...l})}var Mc=.009;function rs(t,n){let o=no(n,Mc),[e,i]=[1,-1].map(l=>fo(t,o,{face:l,ground:0}));return new Float32Array(e.length*3).map((l,r)=>{var s;return((s=[e,i,null][r%3])==null?void 0:s[Math.floor(r/3)])??0})}function yc(){let t=Mo(fe-.0125,40,24);for(let r=0;r<t.positions.length;r+=3){let s=is([0,1,2].map(a=>t.positions[r+a]/(fe-.0125)));t.positions.set(Xn(t.positions[r]*s,yo[1]+t.positions[r+1]*s*Qn,t.positions[r+2]*s),r)}let n=jt([sn({...t,skin:new Float32Array(t.positions.length/3*4).map((r,s)=>[.62,.55,1,0][s%4])},1,0),...[2.75,-1.35,1.1,-2.7].map((r,s)=>ss(r,s,.35,.165,s*3.7+1)),ss(-.5,4,.31,.142,7.7)]),o=jt([Be(-2.65,[[.018,.02],[.088,.022],[.14,.062],[.165,.125],[.169,.192],[.156,.256],[.124,.31],[.084,.34]],{long:.45,wide:.185,hug:0,frill:[.045,.0052],code:5,seed:1.3,cells:50}),Be(1.95,[[.018,.02],[.084,.026],[.128,.07],[.142,.13],[.14,.2],[.128,.265],[.108,.31]],{long:.38,wide:.205,roll:[.08,.017,.35,-1],frill:[.04,.004],code:6,seed:4.1,mirrored:!0,cells:50}),Be(2.95,[[.018,.02],[.085,.004],[.15,.048],[.178,.12],[.187,.19],[.205,.24]],{long:.33,wide:.18,roll:[.022,.012,1],frill:[.045,.007],code:7,seed:8.6,cells:42}),Be(-1.6,[[.018,.02],[.08,.004],[.121,.034],[.136,.08],[.141,.125]],{long:.21,wide:.125,hug:.04,roll:[.013,.008,1],frill:[.03,.004],code:8,seed:2.2,mirrored:!0}),Be(1.62,[[.018,.02],[.08,0],[.12,.018],[.136,.045],[.144,.065]],{long:.185,wide:.14,hug:.02,roll:[.012,.008,1],frill:[.03,.005],code:9,seed:5.9})]);n.flow=rs(n,[o]),o.flow=rs(o,[o,n]);let e=Zn.map(([r,s,a,c],h)=>{let f=Mo(1,26,16),u=f.positions.length/3,d=new Float32Array(u*4);for(let m=0;m<u;m++){let x=f.positions.subarray(m*3,m*3+3),w=c*(1+wc(x));d.set([h,0,0,20],m*4),f.normals.set([-x[0],-x[1],-x[2]],m*3),f.positions.set([r+x[0]*w,s+x[1]*w,a+x[2]*w],m*3)}for(let m=0;m<f.indices.length;m+=3)[f.indices[m],f.indices[m+1]]=[f.indices[m+1],f.indices[m]];return sn({...f,skin:d,flow:new Float32Array(u*3).fill(1)},2,2)}),i=oo([[0,.004],[.018,.003],[.022,.008],[.026,.03],[.03,.05],[0,.06]],20,.8),l=i.positions.length/3;for(let r=0;r<l*3;r+=3)i.positions.set(Xn(...i.positions.subarray(r,r+3)),r);return jt([n,o,...e,sn({...i,skin:new Float32Array(l*4),flow:new Float32Array(l*3).fill(1)},1,3)])}var bc=`
uniform sampler2D uLeaf;

const vec4 BITE[${eo}] = vec4[](${Zn.map(t=>`vec4(${t.map(n=>n.toFixed(4)).join(", ")})`).join(", ")});
const vec3 HEAD = vec3(${yo.map(t=>t.toFixed(4)).join(", ")});

float torn(vec3 d) {
  return 0.075 * (sin(d.x * 7.0 + 1.3) * sin(d.y * 6.0 + 0.4) + 0.6 * sin(d.z * 11.0 + d.y * 9.0));
}

// How far a point is outside the bites taken so far (negative within one), but for bite 'but'; the bites cut a leaf that
// stands off the head as if they were larger.
float bitten(vec3 p, float grown, int but) {
  float taken = uColor[15].r;
  float d = 1.0;

  for (int k = 0; k < ${eo}; k++) {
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
    vec3 q = (vLocal - HEAD) / vec3(1.0, ${Qn.toFixed(3)}, 1.0);
    float r = length(q);

    if (vSkin.x >= taken || r > ${(fe-.006).toFixed(4)} || bitten(vLocal, 1.0, int(vSkin.x + 0.5)) < 0.0) {
      discard;
    }

    // Layer on layer of leaves, pale green outside and cream within, wavy, with a gap here and there, round the stalk,
    // which is white and sends out a rib into the leaves.
    vec3 up = vec3(0.0, ${Math.cos(le).toFixed(4)}, ${(-Math.sin(le)).toFixed(4)});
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
    float cut = 1.0 - smoothstep(0.012, 0.016, dot(vLocal - HEAD, vec3(0.0, ${Math.cos(le).toFixed(4)}, ${(-Math.sin(le)).toFixed(4)})) + HEAD.y);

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
`,rn={bites:Zn.map(([t,n,o])=>[t,n,o]),create(t){let{gl:n}=t,o=null,e=mt(t,yc(),{twoSided:!0,skin:bc,coat:!0,samplers:{uLeaf:10},bind(){n.activeTexture(n.TEXTURE10),n.bindTexture(n.TEXTURE_2D,o)}}),{draw:i,gpu:l,scale:r}=e,s=[1,1,1],a=0;return e.skeleton([[1,0,[0,0,0]],[2,1,[0,0,0]]]),e.scale=(c,h,f)=>{s.splice(0,3,c,h,f),r(c,h,f)},e.gpu=()=>{l(),o=ns(t)},e.bite=(c,h=0)=>{a=c,e.material(15,{color:[c,Math.cos(h),Math.sin(h)]}),e.pose(2,0,h,0)},e.draw=c=>{if(c==="shadow"&&a>0){let h=a/eo;r(s[0]*(1-.3*h),s[1]*(1-.66*h),s[2]*(1-.3*h)),i(c),r(...s)}else i(c)},e.bite(0),e},dress(t,n){let o=n?.9:1;t.material(0,{color:[o,o,o],roughness:.36}),t.material(1,{color:[o,o,o],roughness:.45}),t.material(2,{color:[o,o,o],roughness:.42}),t.material(3,{color:[.62*o,.72*o,.36*o],roughness:.6})}};var pt=Mo(1,22,14),fs=(t,n)=>oo([[0,0],[t,0],[0,n]],16,1);var H=(t,n,o)=>[ls(t,1,n),ls(t,-1,o)];function ls(t,n,o){let e=l=>[l[0]*n,l[1],l[2]],i={...t,bone:o??t.bone};return t.at&&(i.at=e(t.at),i.turn=t.turn?[t.turn[0],t.turn[1]*n,t.turn[2]*n]:void 0),t.a&&(i.a=e(t.a),i.b=e(t.b)),i}var B=(t,n,o,e,i,l)=>({kind:"ellipsoid",at:t,r:n,k:o,bone:e,material:i,turn:l}),Y=(t,n,o,e,i,l)=>({kind:"cone",a:t,b:n,r:o,k:e,bone:i,material:l}),cn=(t,n,o,e,i,l,r)=>({kind:"box",at:t,r:n,round:o,k:e,bone:i,material:l,turn:r}),L0=t=>({...t,cut:!0}),Eo=t=>({...t,layer:2}),hs=(t,n)=>({...t,...n});var J=(t,n)=>[t[0]+n[0],t[1]+n[1],t[2]+n[2]],V=(t,n)=>[t[0]*n,t[1]*n,t[2]*n],et=(t,n)=>t[0]*n[0]+t[1]*n[1]+t[2]*n[2],_0=(t,n)=>[t[1]*n[2]-t[2]*n[1],t[2]*n[0]-t[0]*n[2],t[0]*n[1]-t[1]*n[0]],w0=t=>V(t,1/(Math.hypot(...t)||1)),X=(t,n,o)=>[t[0]+(n[0]-t[0])*o,t[1]+(n[1]-t[1])*o,t[2]+(n[2]-t[2])*o],ln=t=>[-t[0],t[1],t[2]],It=t=>Math.min(1,Math.max(0,t)),T=(t,n,o)=>{let e=It((o-t)/(n-t));return e*e*(3-2*e)},fn=t=>Dt(t.map(([n,o,[e,i]])=>[n,o,[e,i,0,1]])),Se=1.8;function he([t,n,o],e,i){let l=[e-t*t*e,-n*t*e,-o*t*e],r=Math.hypot(...l),[s,a,c]=l.map(d=>d/r),h=[(n*c-o*a)*e,(o*s-t*c)*e,(t*a-n*s)*e],f=Math.cos(i),u=Math.sin(i);return[[t,n,o],[s*f+h[0]*u,a*f+h[1]*u,c*f+h[2]*u],[h[0]*f-s*u,h[1]*f-a*u,h[2]*f-c*u]]}function ue(t,n,o,e,i,l,r){let s=Mo(1,36,24),a=s.positions.length/3,[c,h,f]=he(o,e,i),u=new Float32Array(a*3),d=new Float32Array(a*3),m=new Float32Array(a*4),x=new Float32Array(a*4);for(let w=0;w<a;w++){let g=s.positions.subarray(w*3,w*3+3),M=z=>g[0]*z[0]+g[1]*z[1]+g[2]*z[2],[y,b,D]=[M(h),M(f),M(c)],p=Math.max(0,1-(y*y+b*b)/.5)*(D>0?1:0),A=1+.09*p,C=[0,1,2].map(z=>g[z]+(g[z]-c[z]*D)*.45*Math.min(1,p*3)),L=Math.hypot(...C);m.set([y,b,D,0],w*4),x.set([l,r,0,1],w*4),d.set(C.map(z=>z/L),w*3),u.set([t[0]+g[0]*n*A,t[1]+g[1]*n*A,t[2]+g[2]*n*A],w*3)}return{positions:u,normals:d,indices:s.indices,extra:x,skin:m}}function de(t,n,o,e,i,{outer:l,inner:r,upper:s,lower:a,rows:c},h,f=null){let[d,m,x]=he(o,e,i),w=[],g=new Float32Array(49*c.length*3),M=[];for(let D=0;D<=48;D++){let p=Math.cos(D/48*2*Math.PI),A=Math.sin(D/48*2*Math.PI),C=p>0?l*p:r*p,L=(A>0?s:-a)*(1-Math.abs(p)**Se),z=[C/(l*r),L/(s*a)+A*.001],S=Math.hypot(...z)||1;c.forEach(([R,W],K)=>{let P=C+z[0]/S*R,U=L+z[1]/S*R,Q=Math.sqrt(Math.max(n*n-P*P-U*U,n*n*(P<0?.3:.02)))+W,$=[t[0]+m[0]*P+x[0]*U+d[0]*Q,t[1]+m[1]*P+x[1]*U+d[1]*Q,t[2]+m[2]*P+x[2]*U+d[2]*Q];w.push(...f?f($,K):$)})}let y=c.length,b=D=>[w[D*3],w[D*3+1],w[D*3+2]];for(let D=0;D<48;D++)for(let p=0;p<y-1;p++){let[A,C,L,z]=[D*y+p,D*y+p+1,(D+1)*y+p+1,(D+1)*y+p];[e>0?[A,C,L]:[A,L,C],e>0?[A,L,z]:[A,z,L]].forEach(S=>{let[R,W,K]=S.map(b),P=[W[0]-R[0],W[1]-R[1],W[2]-R[2]],U=[K[0]-R[0],K[1]-R[1],K[2]-R[2]],Q=[P[1]*U[2]-P[2]*U[1],P[2]*U[0]-P[0]*U[2],P[0]*U[1]-P[1]*U[0]];M.push(...S),S.forEach($=>Q.forEach((n0,i0)=>{g[$*3+i0]+=n0}))})}for(let D=0;D<y;D++)for(let p=0;p<3;p++){let A=g[D*3+p]+g[(48*y+D)*3+p];g[D*3+p]=A,g[(48*y+D)*3+p]=A}for(let D=0;D<g.length;D+=3){let p=Math.hypot(g[D],g[D+1],g[D+2])||1;g[D]/=p,g[D+1]/=p,g[D+2]/=p}return{positions:new Float32Array(w),normals:g,indices:new Uint16Array(M),extra:new Float32Array(w.length/3*4).map((D,p)=>[h,c[(p>>2)%y][2],0,1][p%4]),skin:null}}var H0={length:1.7,beam:.55,sheer:.17,rise:.12,keel:-.24,rocker:.25,thickness:.025,floor:-.143},N0={seat:.5,oarlocks:.8,near:1.25,cabbage:.12,cargo:1,lift:.1};function me(t){return H0.beam*Math.max(0,1-Math.abs(t)**2.4)**.62}function Ko(t,n,o){let{length:e,sheer:i,rise:l,keel:r,rocker:s}=H0,a=Math.max(0,me(t)-o),c=i+l*t*t,h=r*(1-s*t*t)+o;return[e*t,c-(c-h)*Math.sin(n)**1.5,a*Math.cos(n)]}function Ec(t){return Math.max(0,me(t/H0.length)-H0.thickness)}function hn(t,n){let o=N0.oarlocks/H0.length;return[n*N0.oarlocks,H0.sheer+H0.rise*o*o+N0.lift,t*me(o)]}function Ac(t,n){let{sheer:o,rise:e,keel:i,rocker:l,thickness:r}=H0,s=o+e*t*t,a=(s-n)/(s-i*(1-l*t*t)-r);return a>=1?0:Math.max(0,me(t)-r)*Math.cos(Math.asin(Math.max(0,a)**(1/1.5)))}function Fc(){let t=un(),n=40,o=[];for(let e=0;e<=n;e++){let i=-1.4+2.8*e/n,l=Ac(i/H0.length,H0.floor)*.97,r=H0.floor,s=H0.floor-.012;o.push([t.vertex([i,r,l],[0,1,0]),t.vertex([i,r,-l],[0,1,0]),t.vertex([i,r,l],[0,0,1]),t.vertex([i,s,l],[0,0,1]),t.vertex([i,r,-l],[0,0,-1]),t.vertex([i,s,-l],[0,0,-1])])}for(let e=0;e<n;e++){let[i,l]=[o[e],o[e+1]];t.quad(i[0],l[0],l[1],i[1],[0,1,0]),t.quad(i[2],l[2],l[3],i[3],[0,0,1]),t.quad(i[4],l[4],l[5],i[5],[0,0,-1])}return t.geometry()}function un(){let t=[],n=[],o=[];return{vertex(e,i){return t.push(e[0],e[1],e[2]),n.push(i[0],i[1],i[2]),t.length/3-1},quad(e,i,l,r,s){let a=x=>[t[x*3],t[x*3+1],t[x*3+2]],[c,h,f]=[a(e),a(i),a(l)],u=[h[0]-c[0],h[1]-c[1],h[2]-c[2]],d=[f[0]-c[0],f[1]-c[1],f[2]-c[2]],m=[u[1]*d[2]-u[2]*d[1],u[2]*d[0]-u[0]*d[2],u[0]*d[1]-u[1]*d[0]];m[0]*s[0]+m[1]*s[1]+m[2]*s[2]>=0?o.push(e,i,l,e,l,r):o.push(e,l,i,e,r,l)},geometry(){return{positions:new Float32Array(t),normals:new Float32Array(n),indices:t.length/3>65535?new Uint32Array(o):new Uint16Array(o),extra:null}}}}function us(t,n){let i=un(),l=[],r=.001;for(let s=0;s<=56;s++){let a=-1+2*s/56,c=[];for(let h=0;h<=18;h++){let f=Math.PI*h/18,u=Ko(a,f,t),d=Ko(Math.min(1,a+r),f,t).map((y,b)=>y-Ko(Math.max(-1,a-r),f,t)[b]),m=Ko(a,f+r,t).map((y,b)=>y-Ko(a,f-r,t)[b]),x=[m[1]*d[2]-m[2]*d[1],m[2]*d[0]-m[0]*d[2],m[0]*d[1]-m[1]*d[0]],w=(H0.sheer+H0.keel)/2,g=[0,u[1]-w,u[2]],M=Math.hypot(...x)||1;x=x.map(y=>y/M),x[1]*g[1]+x[2]*g[2]<0===n&&(x=x.map(y=>-y)),c.push({index:i.vertex(u,x),n:x})}l.push(c)}for(let s=0;s<56;s++)for(let a=0;a<18;a++){let c=l[s][a],h=c.n;i.quad(c.index,l[s+1][a].index,l[s+1][a+1].index,l[s][a+1].index,h)}return i.geometry()}function kc(){let n=un();return[0,Math.PI].forEach(o=>{let e=null;for(let i=0;i<=56;i++){let l=-1+2*i/56,r=n.vertex(Ko(l,o,0),[0,1,0]),s=n.vertex(Ko(l,o,H0.thickness),[0,1,0]);e&&n.quad(e[0],r,s,e[1],[0,1,0]),e=[r,s]}}),n.geometry()}var ta={mesh(){let{length:t,sheer:n,rise:o,keel:e,rocker:i}=H0,l=c=>{let h=[];for(let f=0;f<=24;f++){let u=-.96+1.92*f/24;h.push([t*u,n+o*u*u+.012,c*(me(u)+.008)])}return Mt(h,h.map(()=>.016),8)},r=c=>{let h=Ec(c)*.92;return[Oa(.11,.016,h,.012,2),{at:[c,H0.floor+.285,0]},[0,1]]},s=[[us(0,!0),{},[0,0]],[us(H0.thickness,!1),{},[0,1]],[kc(),{},[0,3]],[l(1),{},[0,3]],[l(-1),{},[0,3]],[Fc(),{},[0,2]],r(N0.seat),r(-N0.seat)];[-1,1].forEach(c=>{s.push([Mt([[c*t,e*(1-i),0],[c*(t+.025),n+o+.035,0]],[.024,.02],8),{},[0,3]])});let a=[];for(let c=0;c<=16;c++){let h=-.97+1.94*c/16;a.push([t*h,e*(1-i*h*h)-.01,0])}return s.push([Mt(a,a.map(()=>.02),6),{},[0,3]]),[-1,1].forEach(c=>[-1,1].forEach(h=>{let[f,u,d]=hn(h,c);s.push([Mt([[f,u-N0.lift,d],[f,u-.008,d]],[.012,.012],6),{},[0,4]],[Ka(.024,.006,16,6),{at:[f,u,d],turn:[0,0,Math.PI/2]},[0,4]])})),Dt(s)},lid(){let n=un(),o=null;for(let e=0;e<=56;e++){let i=-1+2*e/56,l=H0.sheer+H0.rise*i*i-.012,r=Math.max(0,me(i)-H0.thickness),s=n.vertex([H0.length*i,l,r],[0,1,0]),a=n.vertex([H0.length*i,l,-r],[0,1,0]);o&&n.quad(o[0],s,a,o[1],[0,1,0]),o=[s,a]}return Dt([[n.geometry(),{},[0,0]]])}},ds={mesh(){return Dt([[Mt([[0,0,-.74],[0,0,-.6]],[.02,.02],10),{},[0,1]],[Mt([[0,0,-.6],[0,0,.3],[0,0,1.22]],[.022,.024,.019],10),{},[0,0]],[Mt([[0,0,-.06],[0,0,.09]],[.028,.028],10),{},[0,1]],[pt,{at:[0,0,1.43],scale:[.01,.078,.25]},[0,0]]])}},oa={joints:{tail:[0,0,-.07,0,1,0]},mesh(){let n=[[oo([[0,-.085],[.012,-.075],[.026,-.045],[.032,-.005],[.028,.035],[.017,.065],[0,.085]],18,1.2),{scale:[.72,1,1],turn:[Math.PI/2,0,0]},[0,0]],[pt,{at:[0,-.011,.004],scale:[.02,.02,.064]},[0,1]],[pt,{at:[0,.017,-.098],scale:[.004,.028,.017],turn:[.65,0,0]},[1,2]],[pt,{at:[0,-.017,-.098],scale:[.004,.028,.017],turn:[-.65,0,0]},[1,2]],[pt,{at:[0,.031,-.004],scale:[.003,.016,.03],turn:[-.35,0,0]},[0,2]]];return[1,-1].forEach(o=>{n.push([pt,{at:[.021*o,-.012,.028],scale:[.013,.003,.016],turn:[0,0,.5*o]},[0,2]],[pt,{at:[.0175*o,.007,.052],scale:.0058},[0,3]])}),Dt(n)}};function ms(){let o=[0,.012,0],e=[0,1,0],i=[];for(let h=0;h<=30;h++){let f=.275+h/30*(2*Math.PI-.55),u=Math.sin(f),d=Math.cos(f);o.push(u*.86,.008,d*.86,u,.05,d),e.push(0,1,0,-u*.35,.94,-d*.35)}for(let h=0;h<30;h++){let f=1+h*2,u=f+2;i.push(0,f,u,f,f+1,u,u,f+1,u+1)}let l={positions:new Float32Array(o),normals:new Float32Array(e),indices:new Uint16Array(i)},r=Go(.42,.13,-.45,-.25,0,4,3).sheet,s=Go(.34,.11,-.5,-.25,0,4,3).sheet,a=[.12,.03,-.16],c=[[l,{},[0,0]],[pt,{at:[a[0],.09,a[2]],scale:[.08,.06,.08]},[2,0]]];for(let h=0;h<8;h++)c.push([r,{at:a,turn:[1.05,h/8*2*Math.PI,0]},[1,0]]);for(let h=0;h<6;h++)c.push([s,{at:a,turn:[.5,h/6*2*Math.PI+.4,0]},[1,0]]);return Dt(c)}var dn=4,Re=24,zc=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aRoot;
layout(location = 4) in vec4 aSkin;
layout(location = 5) in vec4 aFlow;
layout(location = 6) in vec4 aLight;
layout(location = 7) in vec4 aDark;
layout(location = 8) in vec4 aHang;
${Wa}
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
`,Tc=`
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
`;function Cc(){let t=[],n=[];for(let o=0;o<=dn;o++)if(t.push(-1,o/dn,0,1,o/dn,0),o<dn){let e=o*2;n.push(e,e+1,e+2,e+1,e+3,e+2)}return{positions:new Float32Array(t),normals:new Float32Array(t.length),indices:new Uint16Array(n),extra:null}}function Dc(t){let n=t;return()=>{n=n+1831565813|0;let o=Math.imul(n^n>>>15,1|n);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}var ea=(t,n)=>{let o=Math.round(t.extra[n*4]);return{bones:o,bone:t.extra[n*4+2]>.5?o>>4:o&15,weight:t.extra[n*4+2],material:Math.round(t.extra[n*4+1])&15}},na=(t,n)=>{let o=nn(n,t.map(e=>Math.min(.94,e/2.6)));return t.map((e,i)=>e*o[i])};function mn(t,n){let o=t.positions.length/3,{positions:e,normals:i}=t,l=t.skin;t.skin=new Float32Array(o*4),t.flow=new Float32Array(o*3);for(let r=0;r<o;r++){let{bone:s,material:a}=ea(t,r),c=n([e[r*3],e[r*3+1],e[r*3+2]],[i[r*3],i[r*3+1],i[r*3+2]],s,a);t.skin.set(c?c.skin:l?l.subarray(r*4,r*4+4):[1,1,1,0],r*4),t.open&&c&&t.skin.set(na(c.skin.slice(0,3),t.open[r]),r*4),t.flow.set(c?c.flow:[0,0,0],r*3)}return t}function pe(t,n,o,e=1){let i=Dc(e),{positions:l,normals:r,indices:s}=t,a=s.length/3,c=new Float64Array(a+1),h=(p,A,C)=>[0,1,2].map(L=>p[s[A*3]*3+L]*C[0]+p[s[A*3+1]*3+L]*C[1]+p[s[A*3+2]*3+L]*C[2]),f=(p,A)=>{let C=h(r,p,A),L=Math.hypot(...C)||1;return C.map(z=>z/L)},u=[1/3,1/3,1/3];for(let p=0;p<a;p++){let[A,C,L]=[s[p*3]*3,s[p*3+1]*3,s[p*3+2]*3],z=[l[C]-l[A],l[C+1]-l[A+1],l[C+2]-l[A+2]],S=[l[L]-l[A],l[L+1]-l[A+1],l[L+2]-l[A+2]],R=Math.hypot(z[1]*S[2]-z[2]*S[1],z[2]*S[0]-z[0]*S[2],z[0]*S[1]-z[1]*S[0])/2,{bone:W,material:K}=ea(t,s[p*3]),P=R>0?n(h(l,p,u),f(p,u),W,K):null;c[p+1]=c[p]+(P?R*P.density:0)}let d=[];for(let p=0,A=0;p<o;p++){let C=(p+i())/o*c[a];for(;A<a-1&&c[A+1]<C;)A+=1;let L=Math.sqrt(i()),z=i(),S=[1-L,L*(1-z),L*z],R=s[A*3+(S[0]>S[1]&&S[0]>S[2]?0:S[1]>S[2]?1:2)],{bones:W,bone:K,weight:P,material:U}=ea(t,R),Q=h(l,A,S),$=f(A,S),n0=n(Q,$,K,U);if(n0&&t.open){let i0=S[0]*t.open[s[A*3]]+S[1]*t.open[s[A*3+1]]+S[2]*t.open[s[A*3+2]];n0.light=na(n0.light,i0),n0.dark=na(n0.dark,i0)}n0&&d.push({place:Q,out:$,s:n0,bones:W,weight:P,under:i()<n0.under})}for(let p=d.length-1;p>0;p--){let A=Math.floor(i()*(p+1));[d[p],d[A]]=[d[A],d[p]]}let m=d.filter((p,A)=>A%12===0).map(({place:p,out:A,s:C})=>({place:p,out:A,length:C.length*(.85+.35*i()),flow:Lc(C.flow,A,(i()-.5)*2*C.stray),tone:i(),rise:.6+.8*i(),curl:i()-.5})),x=.04,w=[0,1,2].map(p=>m.reduce((A,C)=>Math.min(A,C.place[p]),1/0)-x),g=[0,1,2].map(p=>Math.floor((m.reduce((A,C)=>Math.max(A,C.place[p]),-1/0)-w[p])/x)+2),M=p=>p.map((A,C)=>Math.min(g[C]-2,Math.max(1,Math.floor((A-w[C])/x)))),y=new Int32Array(g[0]*g[1]*g[2]).fill(-1),b=new Int32Array(m.length);m.forEach(({place:p},A)=>{let[C,L,z]=M(p),S=C+g[0]*(L+g[1]*z);b[A]=y[S],y[S]=A});let D=new Float32Array(d.length*Re);return d.forEach(({place:p,out:A,s:C,bones:L,weight:z,under:S},R)=>{let[W,K,P]=M(p),{flow:U}=C,Q=null,$=1/0,n0=1/0;for(let u0=0;u0<27;u0++){let y0=W+u0%3-1+g[0]*(K+Math.floor(u0/3)%3-1+g[1]*(P+Math.floor(u0/9)-1));for(let q=y[y0];q>=0;q=b[q]){let O=m[q],[N,e0,s0]=[O.place[0]-p[0],O.place[1]-p[1],O.place[2]-p[2]],U0=N*U[0]+e0*U[1]+s0*U[2],$0=Math.sqrt(Math.max(0,N*N+e0*e0+s0*s0-.86*U0*U0));$0<n0&&O.out[0]*A[0]+O.out[1]*A[1]+O.out[2]*A[2]>.5&&(n0=Math.max($0,$),$0<$&&(n0=$,$=$0,Q=O))}}let i0=Math.min(.92,Math.max(.08,C.mean)),p0=Ic(R,e),M0=C.length*(.8+.4*p0(1)),W0=U,{light:A0,dark:C0,lift:h0}=C,tt=C.width*(.75+.5*p0(2)),F0=p0(3),ft=.3*(p0(4)-.5);if(Q){let u0=C.clump*Math.min(1,Math.max(0,1.8-$/M0)),y0=Math.min(1,Math.max(0,($/Math.max(n0,1e-6)-.45)/.55));W0=kt(U.map((N,e0)=>N+((Q.place[e0]+Q.flow[e0]*Q.length-p[e0])/M0-N)*u0),A);let q=C.plain?.45:.8;F0=F0<q?Q.tone:(F0-q)/(1-q),h0*=Q.rise*(1-.35*y0),ft+=.35*Q.curl;let O=1-C.clump*.95*y0*y0;A0=A0.map(N=>N*O),C0=C0.map(N=>N*O)}let z0=F0**(1/i0-1);if(S){let u0=A0.map((y0,q)=>(C.plain?.93:.62)*C0[q]**(1-i0)*y0**i0);A0=u0,C0=u0,M0*=.72,h0*=.5,tt*=1.35,z0=1}else C.plain&&(A0=A0.map((u0,y0)=>C0[y0]**(1-z0)*u0**z0),C0=A0),p0(5)<.07&&(M0*=1.3,h0*=1.7,tt*=.55);D.set([...p,M0,...A,tt,...W0,p0(6),...A0,L,...C0,z,h0*(.8+.4*p0(7)),C.hang,ft,Math.round(z0*63)*64+Math.round(i0*63)+Math.min(.98,C.deep)],R*Re)}),D}function Ic(t,n){return o=>{let e=Math.imul(t*8+o+n*65537,2654435761);return e=Math.imul(e^e>>>15,2246822519),e=Math.imul(e^e>>>13,3266489917),((e^e>>>16)>>>0)/4294967296}}function Lc(t,n,o){let e=Math.cos(o),i=Math.sin(o),l=[t[0]*e+(n[1]*t[2]-n[2]*t[1])*i,t[1]*e+(n[2]*t[0]-n[0]*t[2])*i,t[2]*e+(n[0]*t[1]-n[1]*t[0])*i];return kt(l,n)}function kt(t,n){let o=t[0]*n[0]+t[1]*n[1]+t[2]*n[2],e=[t[0]-o*n[0],t[1]-o*n[1],t[2]-o*n[2]],i=Math.hypot(...e);return i>1e-4?e.map(l=>l/i):[0,-1,0]}function ve(t,n,o=n.length/Re){let{gl:e}=t,i=n.length/Re,l=null,r=1;return{dim(s){r=s},gpu(){let s=Ht(e,e.ARRAY_BUFFER,n);l={mesh:Et(e,Cc(),{buffer:s,stride:Re*4,attributes:[3,4,5,6,7,8].map((a,c)=>({location:a,size:4,offset:c*16}))}),program:t.program({vertex:zc,fragment:Tc})}},draw(s,{place:a,scale:c,tilt:h,matrices:f,tint:u,flash:d,glow:m,rim:x}){let{program:w,uniforms:g}=l.program.color,{eye:M,projection:y}=t.camera,b=t.renderHeight*.5*y[5]*c[0]/Math.max(.1,Math.hypot(M[0]-a[0],M[1]-a[1],M[2]-a[2])),D=Math.min(1,Math.max(.16,b/850))*(s==="reflection"?.34:1),p=Math.min(i,Math.ceil(o*D));e.useProgram(w),e.uniform4fv(g.uPlace,a),e.uniform4fv(g.uScale,c),e.uniform2fv(g.uTilt,h),e.uniform4fv(g.uBones,f),e.uniform3fv(g.uTint,u),e.uniform1f(g.uFlash,d),e.uniform1f(g.uGlow,m),e.uniform3fv(g.uRim,x),e.uniform1f(g.uDim,r),e.uniform1f(g.uWide,Math.sqrt(o/p)),e.disable(e.CULL_FACE),e.enable(e.SAMPLE_ALPHA_TO_COVERAGE),At(e,l.mesh,p),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.enable(e.CULL_FACE)}}}function Jo(t,[n,o,e],i=8e-4){let l=[t(n+i,o,e)-t(n-i,o,e),t(n,o+i,e)-t(n,o-i,e),t(n,o,e+i)-t(n,o,e-i)],r=Math.hypot(...l)||1;return[l[0]/r,l[1]/r,l[2]/r,r/(2*i)]}function ho(t,n,o=0,e=5){let i=n;for(let l=0;l<e;l++){let r=Jo(t,i),s=(t(...i)-o)/Math.max(.35,r[3]);i=[i[0]-r[0]*s,i[1]-r[1]*s,i[2]-r[2]*s]}return i}function jo(t,n,o,e=0){let i=n;for(let l=0;l<40;l++){let r=t(...i)-e;if(r<2e-4)break;i=[i[0]+o[0]*r*.9,i[1]+o[1]*r*.9,i[2]+o[2]*r*.9]}return i}var Bc={positions:3,normals:3,extra:4,was:3,crest:1,edge:2},aa=t=>Object.entries(Bc).filter(([n])=>t[n]),sa=(t,n)=>n>65535?new Uint32Array(t):new Uint16Array(t);function Pe(t,n){let o=new Map,e=[],i=[],l=new Uint32Array(t.length);for(let r=0;r<t.length;r+=3)for(let s=0;s<3;s++){let a=t[r+s],c=t[r+(s+1)%3],h=Math.min(a,c)*n+Math.max(a,c),f=o.get(h);f===void 0?(f=i.length/2,o.set(h,f),e.push(a,c),i.push(t[r+(s+2)%3],-1)):i[f*2+1]=t[r+(s+2)%3],l[r+s]=f}return{count:i.length/2,ends:Uint32Array.from(e),across:Int32Array.from(i),sides:l}}function Ao(t,n){let{positions:o,indices:e}=t,i=[],l=new Int32Array(o.length/3).fill(-1),r=[];for(let a=0;a<e.length;a+=3){let[c,h,f]=[e[a]*3,e[a+1]*3,e[a+2]*3];if(n([0,1,2].map(u=>(o[c+u]+o[h+u]+o[f+u])/3)))for(let u=0;u<3;u++){let d=e[a+u];l[d]<0&&(l[d]=r.length,r.push(d)),i.push(l[d])}}let s={...t,indices:sa(i,r.length)};return aa(t).forEach(([a,c])=>{s[a]=Float32Array.from({length:r.length*c},(h,f)=>t[a][r[Math.floor(f/c)]*c+f%c])}),s}function ra(t,n){let{indices:o}=t,e=t.positions.length/3,i=aa(t),l=Object.fromEntries(i.map(([w])=>[w,Array.from(t[w])])),r=l.positions,s=w=>r.slice(w*3,w*3+3),a=Array.from({length:e},(w,g)=>n(s(g))),c=(w,g)=>{let[M,y]=[s(w),s(g)],[b,D,p]=[0,0,1];for(let A=0;A<12;A++)b=(D+p)/2,n(M.map((C,L)=>C+(y[L]-C)*b))<0==a[w]<0?D=b:p=b;return b},{count:h,ends:f}=Pe(o,e);for(let w=0;w<h;w++){let[g,M]=[f[w*2],f[w*2+1]];if(a[g]*a[M]<0){let y=c(g,M),[b,D,p]=y<.5?[g,M,y]:[M,g,1-y];if(p<.3){for(let A=0;A<3;A++)r[b*3+A]+=(r[D*3+A]-r[b*3+A])*p;a[b]=0}}}let u=new Map,d=(w,g)=>{let M=Math.min(w,g)*e+Math.max(w,g);if(!u.has(M)){let[y,b]=a[w]>0?[w,g]:[g,w],D=c(y,b);u.set(M,r.length/3),i.forEach(([p,A])=>{for(let C=0;C<A;C++){let L=l[p][y*A+C];l[p].push(p==="extra"?L:L+(l[p][b*A+C]-L)*D)}})}return u.get(M)},m=[];for(let w=0;w<o.length;w+=3){let g=[o[w],o[w+1],o[w+2]];if(g.some(M=>a[M]>0)){let M=g.flatMap((y,b)=>{let D=g[(b+1)%3];return[...a[y]>=0?[y]:[],...a[y]*a[D]<0?[d(y,D)]:[]]});for(let y=2;y<M.length;y++)m.push(M[0],M[y-1],M[y])}}let x={...t,indices:m};return i.forEach(([w])=>{x[w]=Float32Array.from(l[w])}),Ao(x,()=>!0)}function pn(t,n){let{positions:o,normals:e,indices:i}=t,l=o.length/3,r=Pe(i,l),s=Array.from(i),a=new Map,c=[];for(let f=0;f<r.count;f++)if(r.across[f*2+1]<0){let[u,d]=[r.ends[f*2],r.ends[f*2+1]],m=[0,1,2].map(y=>o[d*3+y]-o[u*3+y]),x=[0,1,2].map(y=>o[r.across[f*2]*3+y]-o[u*3+y]),w=(x[0]*m[0]+x[1]*m[1]+x[2]*m[2])/(m[0]**2+m[1]**2+m[2]**2||1),g=x.map((y,b)=>y-m[b]*w),M=Math.hypot(...g)||1;[u,d].forEach(y=>{a.has(y)||(a.set(y,l+a.size),c.push([0,0,0]));let b=c[a.get(y)-l];g.forEach((D,p)=>{b[p]+=D/M})}),s.push(d,u,a.get(u),d,a.get(u),a.get(d))}let h={...t,indices:sa(s,l+a.size)};return aa(t).forEach(([f,u])=>{let d=new Float32Array((l+a.size)*u);d.set(t[f]),a.forEach((m,x)=>d.set(t[f].subarray(x*u,(x+1)*u),m*u)),h[f]=d}),a.forEach((f,u)=>{let d=c[f-l],m=Math.hypot(...d)||1,x=n(Array.from(o.subarray(u*3,u*3+3)),Array.from(e.subarray(u*3,u*3+3)),d.map(w=>w/m));for(let w=0;w<3;w++)h.positions[f*3+w]+=x[w],h.normals[f*3+w]*=-1}),h}function ps(t,n){let o=new Float32Array(t.length);for(let e=0;e<n.length;e+=3){let[i,l,r]=[n[e]*3,n[e+1]*3,n[e+2]*3],[s,a,c]=[t[l]-t[i],t[l+1]-t[i+1],t[l+2]-t[i+2]],[h,f,u]=[t[r]-t[i],t[r+1]-t[i+1],t[r+2]-t[i+2]],d=[a*u-c*f,c*h-s*u,s*f-a*h];for(let m=0;m<3;m++)o[i+m]+=d[m],o[l+m]+=d[m],o[r+m]+=d[m]}for(let e=0;e<o.length;e+=3){let i=Math.hypot(o[e],o[e+1],o[e+2])||1;o[e]/=i,o[e+1]/=i,o[e+2]/=i}return o}function Sc(t,n,o){let e=new Map;[n,o].forEach(a=>{let[c,h]=[t[a*4],t[a*4+2]];e.set(c&15,(e.get(c&15)||0)+1-h),e.set(c>>4,(e.get(c>>4)||0)+h)});let[[i,l],[r,s]=[i,0]]=[...e].sort((a,c)=>c[1]-a[1]);return[i+16*r,s/(l+s)]}function Rc(t){let{indices:n}=t,o=t.positions.length/3,{count:e,ends:i,across:l,sides:r}=Pe(n,o),s=o+e,a={...t},c=new Uint8Array(o),h=new Uint8Array(o);for(let u=0;u<e;u++){let d=l[u*2+1]<0?1:0;for(let m=0;m<2;m++)c[i[u*2+m]]+=1,h[i[u*2+m]]+=d}["positions","was"].filter(u=>t[u]).forEach(u=>{let d=t[u],m=new Float32Array(s*3);for(let x=0;x<3;x++){for(let w=0;w<o;w++){let g=h[w]?.75:1-(c[w]===3?.5625:.375);m[w*3+x]=d[w*3+x]*g}for(let w=0;w<e;w++){let[g,M,y,b]=[i[w*2],i[w*2+1],l[w*2],l[w*2+1]],[D,p]=[d[g*3+x],d[M*3+x]],A=C=>h[C]?b<0?.25/h[C]:0:c[C]===3?3/16:3/8/c[C];m[(o+w)*3+x]=b<0?(D+p)/2:(D+p)*.375+(d[y*3+x]+d[b*3+x])*.125,m[g*3+x]+=p*A(g),m[M*3+x]+=D*A(M)}}a[u]=m}),a.extra=new Float32Array(s*4),a.extra.set(t.extra);for(let u=0;u<e;u++){let[d,m]=Sc(t.extra,i[u*2],i[u*2+1]);a.extra.set([d,t.extra[i[u*2]*4+1],m,t.extra[i[u*2]*4+3]],(o+u)*4)}let f=[];for(let u=0;u<n.length;u+=3){let[d,m,x]=[n[u],n[u+1],n[u+2]],[w,g,M]=[o+r[u],o+r[u+1],o+r[u+2]];f.push(d,w,M,m,g,w,x,M,g,w,g,M)}return a.indices=sa(f,s),a.normals=ps(a.positions,a.indices),a}function vs(t,n,o,e){let[i,l,r]=n.map((a,c)=>Math.ceil((o[c]-a)/e)+1),s=new Float32Array(i*l*r);for(let a=0,c=0;a<r;a++)for(let h=0;h<l;h++)for(let f=0;f<i;f++,c++)s[c]=t(n[0]+f*e,n[1]+h*e,n[2]+a*e);return(a,c,h,f)=>{let u=Math.max(0,Math.min(i-1.001,(a-n[0])/e)),d=Math.max(0,Math.min(l-1.001,(c-n[1])/e)),m=Math.max(0,Math.min(r-1.001,(h-n[2])/e)),x=Math.floor(u),w=Math.floor(d),g=Math.floor(m),M=u-x,y=d-w,b=m-g,D=x+i*(w+l*g),p=D+i*l,[A,C,L,z]=[s[D],s[D+1],s[D+i],s[D+i+1]],[S,R,W,K]=[s[p],s[p+1],s[p+i],s[p+i+1]],P=(A+(C-A)*M)*(1-y)+(L+(z-L)*M)*y,U=(S+(R-S)*M)*(1-y)+(W+(K-W)*M)*y;if(f){let Q=((C-A)*(1-y)+(z-L)*y)*(1-b)+((R-S)*(1-y)+(K-W)*y)*b,$=(L+(z-L)*M-A-(C-A)*M)*(1-b)+(W+(K-W)*M-S-(R-S)*M)*b,n0=U-P,i0=Math.sqrt(Q*Q+$*$+n0*n0)||1;f[0]=Q/i0,f[1]=$/i0,f[2]=n0/i0}return P+(U-P)*b}}function xs(t,n,o,e){e.fill(0);for(let i=0;i<n.count;i++){let l=n.ends[i*2]*3,r=n.ends[i*2+1]*3;for(let s=0;s<3;s++)e[l+s]+=t[r+s],e[r+s]+=t[l+s]}for(let i=0;i<e.length;i++)e[i]/=o[Math.floor(i/3)]||1}function gs(t,n){let o=new Uint8Array(n);for(let e=0;e<t.count*2;e++)o[t.ends[e]]+=1;return o}function ca(t,n=6){let{positions:o,normals:e,indices:i}=t,l=o.length/3,r=Pe(i,l),s=gs(r,l),a=new Float64Array(l*3),c=Float64Array.from(o);for(let h=0;h<n;h++)xs(c,r,s,a),c=Float64Array.from(a);return Float32Array.from({length:l},(h,f)=>[0,1,2].reduce((u,d)=>u+(o[f*3+d]-c[f*3+d])*e[f*3+d],0))}function ia(t,{body:n,slack:o,free:e=()=>1,stir:i=()=>0,reach:l=()=>.03,gap:r=.004,soft:s=.1,fall:a=15e-5,rounds:c=90,apart:h=-1,floor:f=0}){let{indices:u}=t,d=t.positions,m=d.length/3,x=Pe(u,m),w=gs(x,m),{ends:g}=x,M=Float64Array.from(d),y=new Float64Array(x.count),b=new Float64Array(m),D=new Float64Array(m),p=new Float64Array(m*3),A=[0,0,0];for(let z=0;z<m;z++){let S=Array.from(d.subarray(z*3,z*3+3)),R=i(S);b[z]=e(S),D[z]=l(S);for(let W=0;W<3;W++)M[z*3+W]+=t.normals[z*3+W]*R*b[z]}for(let z=0;z<x.count;z++){let[S,R]=[g[z*2]*3,g[z*2+1]*3],W=[d[R]-d[S],d[R+1]-d[S+1],d[R+2]-d[S+2]],K=Math.hypot(...W)||1e-9;y[z]=K*o([(d[S]+d[R])/2,(d[S+1]+d[R+1])/2,(d[S+2]+d[R+2])/2],W.map(P=>P/K))}let C=Float64Array.from(M);for(let z=0;z<c;z++){for(let S=0;S<M.length;S++){let R=b[Math.floor(S/3)],W=Math.max(-.006,Math.min(.006,(M[S]-C[S])*.9-(S%3===1?a:0)));C[S]=M[S],M[S]+=W*R}for(let S=0;S<4;S++)for(let R=0;R<x.count;R++){let W=S%2?x.count-1-R:R,K=g[W*2],P=g[W*2+1],U=b[K]+b[P];if(U>0){let Q=K*3,$=P*3,n0=M[$]-M[Q],i0=M[$+1]-M[Q+1],p0=M[$+2]-M[Q+2],M0=Math.sqrt(n0*n0+i0*i0+p0*p0)||1e-9,W0=(M0-y[W])/(M0*U)*(M0>y[W]?1:.7),A0=W0*b[K],C0=W0*b[P];M[Q]+=n0*A0,M[Q+1]+=i0*A0,M[Q+2]+=p0*A0,M[$]-=n0*C0,M[$+1]-=i0*C0,M[$+2]-=p0*C0}}xs(M,x,w,p);for(let S=0;S<M.length;S++)M[S]+=(p[S]-M[S])*s*b[Math.floor(S/3)];for(let S=0;S<m;S++){let R=S*3;if(b[S]>0){let W=r-n(M[R],M[R+1],M[R+2],A);if(W>0)for(let $=0;$<3;$++)M[R+$]+=A[$]*W,C[R+$]+=(M[R+$]-C[R+$])*.6;let K=M[R]-d[R],P=M[R+1]-d[R+1],U=M[R+2]-d[R+2],Q=D[S]/(Math.sqrt(K*K+P*P+U*U)||1);Q<1&&(M[R]=d[R]+K*Q,M[R+1]=d[R+1]+P*Q,M[R+2]=d[R+2]+U*Q),d[R+1]<h&&M[R]*d[R]<.002*Math.abs(d[R])&&(M[R]=.002*Math.sign(d[R])),M[R+1]=Math.max(f,M[R+1])}}}let L=Rc({...t,positions:Float32Array.from(M),was:d});for(let z=0;z<L.positions.length;z+=3){let S=L.positions,R=r*.8-n(S[z],S[z+1],S[z+2],A);if(R>0)for(let W=0;W<3;W++)S[z+W]+=A[W]*R}return L.normals=ps(L.positions,L.indices),L}function xe(t,n){let e=s=>Math.floor((s+2)/.02),i=(s,a,c)=>s+256*(a+256*c),l=new Map,r=n.positions;for(let s=0;s<r.length/3;s++){let a=i(e(r[s*3]),e(r[s*3+1]),e(r[s*3+2]));l.has(a)?l.get(a).push(s):l.set(a,[s])}for(let s=0;s<t.positions.length/3;s++){let[a,c,h]=t.positions.subarray(s*3,s*3+3),f=-1,u=1/0;for(let d=0;d<27;d++)(l.get(i(e(a)+d%3-1,e(c)+Math.floor(d/3)%3-1,e(h)+Math.floor(d/9)-1))||[]).forEach(x=>{let w=(r[x*3]-a)**2+(r[x*3+1]-c)**2+(r[x*3+2]-h)**2;w<u&&(u=w,f=x)});f>=0&&(t.extra[s*4]=n.extra[f*4],t.extra[s*4+2]=n.extra[f*4+2])}return t}var Fo=.38,G0=[Math.sin(Fo),-Math.cos(Fo),0],Q0=[Math.cos(Fo),Math.sin(Fo),0],ct=[.185,1.415,-.01],Lt=J(ct,V(G0,.29)),ko=J(Lt,V(G0,.255)),Ot=[0,1.657,0],Bt=[[1,0,[0,.95,0]],[2,1,[0,1.06,-.01],.06],[3,2,[0,1.5,-.005],.035],[4,2,ct,.05],[5,4,Lt,.03],[6,2,ln(ct),.05],[7,6,ln(Lt),.03],[8,1,[.092,.92,0],.05],[9,8,[.098,.49,.012],.035],[10,1,[-.092,.92,0],.05],[11,10,[-.098,.49,.012],.035],[12,9,[.1,.09,-.005],.02],[13,11,[-.1,.09,-.005],.02],[14,5,ko,.015],[15,7,ln(ko),.015]],Vo=(t,n)=>{let o=_0(n,t);return[Math.atan2(o[2],n[2]),-Math.asin(Math.max(-1,Math.min(1,t[2]))),Math.atan2(t[1],t[0])]};var vn=.13,yt=(t,n,o)=>[.1+t*Math.cos(vn)+o*Math.sin(vn),n,o*Math.cos(vn)-t*Math.sin(vn)],la=()=>[Y(yt(0,.25,-.016),yt(0,.12,-.012),[.048,.043],.02,9,6),B(yt(0,.05,-.043),[.0345,.056,.0385],.02,12,6),B(yt(.001,.032,-.042),[.036,.034,.041],.012,12,6),B(yt(0,.036,.02),[.0335,.036,.075],.014,12,6),Y(yt(0,.096,.006),yt(.002,.05,.088),[.0405,.034],.02,12,6),B(yt(.005,.032,.082),[.048,.031,.056],.014,12,6),B(yt(.003,.035,.126),[.045,.0385,.0475],.012,12,6)].flatMap(t=>H(t,t.bone,{9:11,12:13}[t.bone])),Pc=()=>[B([0,.965,-.006],[.152,.1,.1],.05,1,9),...H(B([.07,.905,-.055],[.082,.088,.072],.04,1,9)),B([0,.865,0],[.05,.045,.07],.03,1,9),B([0,1.09,.014],[.142,.13,.114],.06,2,9),B([0,1.27,-.002],[.16,.15,.112],.06,2,9),...H(B([.07,1.315,.052],[.078,.062,.05],.04,2,9)),...H(B([.085,1.33,-.055],[.072,.095,.045],.04,2,9)),B([0,1.4,-.05],[.108,.1,.058],.04,2,9),...H(Y([.04,1.466,-.036],[.155,1.418,-.016],[.041,.035],.04,2,9)),...H(B(J(ct,[.012,-.028,0]),[.047,.062,.054],.03,4,9,[0,0,.38]),4,6),...H(Y(J(ct,V(G0,.02)),Lt,[.044,.039],.02,4,9),4,6),...H(Y([.092,.92,0],[.098,.5,.01],[.086,.057],.025,8,9),8,10),...H(B([.098,.49,.018],[.055,.06,.056],.03,9,9),9,11),...H(B([.1,.36,-.022],[.052,.11,.05],.03,9,9),9,11),...H(Y([.098,.49,.008],[.1,.16,-.006],[.053,.043],.02,9,9),9,11)],Ms=()=>X0({shapes:[...Pc(),...la()],step:.024,skeleton:Bt}).field,ys=t=>(n,o,e)=>J(t,J(V(G0,n),[Q0[0]*e,Q0[1]*e,o])),Vt=ys(Lt),zt=ys(ko),qc=[0,0,1],Ut=Vo(Q0,qc),ws=()=>[Y(X(ct,Lt,.45),Lt,[.0445,.0375],.02,4,0),B(J(X(ct,Lt,.62),[0,0,.012]),[.037,.065,.037],.02,4,0,Ut),B(Vt(-.004,-.03,0),[.016,.026,.0145],.016,5,0,Ut),Y(Vt(-.012,0,0),Vt(.1,.002,0),[.0365,.0355],.02,5,0),B(Vt(.06,.012,.007),[.0295,.07,.034],.02,5,0,Ut),B(Vt(.075,-.012,-.004),[.031,.075,.031],.02,5,0,Ut),Y(Vt(.1,.002,0),Vt(.232,0,0),[.034,.0212],.02,5,0),B(Vt(.238,0,0),[.0198,.034,.0282],.012,5,0,Ut),B(Vt(.232,-.0215,.0115),[.0075,.0095,.0075],.008,5,0,Ut)],_c=[{at:[.091,.0315,.001],bones:[.043,.026,.0235],thick:[.0108,.0099,.0088,.0077],bent:[.42,.98,1.26],lean:-.03},{at:[.0955,.0105,.004],bones:[.048,.03,.0245],thick:[.0112,.0102,.009,.0079],bent:[.5,1.18,1.5],lean:0},{at:[.0905,-.0112,.003],bones:[.044,.028,.0245],thick:[.0106,.0096,.0085,.0074],bent:[.58,1.34,1.68],lean:.05},{at:[.08,-.0305,-.002],bones:[.035,.02,.021],thick:[.0094,.0084,.0074,.0066],bent:[.62,1.4,1.74],lean:.12}];function Hc(){let t=[Y(zt(-.03,0,0),zt(.012,0,-.001),[.021,.0195],.012,5,0),B(zt(.002,0,0),[.0185,.026,.0282],.012,5,0,Ut),B(zt(.055,.001,-.0045),[.0135,.042,.034],.012,5,0,Ut),B(zt(.04,.0265,-.0125),[.0155,.034,.0165],.014,5,0,Ut),B(zt(.044,-.0275,-.0095),[.0135,.036,.0125],.012,5,0,Ut),B(zt(.066,.036,-.0075),[.0068,.022,.0135],.012,5,0,Ut)],n=[],o=[],e=(a,c)=>w0(J(J(V(G0,Math.cos(a)),V(Q0,-Math.sin(a))),[0,0,c])),i=(a,c,h,f)=>{let u=w0(J(c,V(a,-1))),d=w0(J(f,V(u,-(f[0]*u[0]+f[1]*u[1]+f[2]*u[2]))));n.push(hs(B(J(X(a,c,.78),V(d,h*.92)),[.0072,.0062,.0036],0,0,0,Vo(u,d)),{material:13,soft:6e-4,raise:5e-4}))};_c.forEach(({at:a,bones:c,thick:h,bent:f,lean:u})=>{let d=zt(...a);t.push(Y(zt(.012,a[1]*.5,0),d,[.0135,h[0]*1.02],.012,5,0),B(J(d,V(Q0,.0052)),[.0066,.0098,.0082],.007,5,0,Ut),Y(zt(.018,a[1]*.35,.0135),J(d,V(Q0,.0088)),[.0016,.0026],.007,5,0)),c.forEach((m,x)=>{let w=e(f[x],u),g=J(d,V(w,m)),M=((f[x-1]??0)+f[x])/2;o.push({at:d,run:e(M,u),back:J(V(Q0,Math.cos(M)),V(G0,Math.sin(M))),wide:x?.0052:.009}),t.push(Y(d,g,[h[x],h[x+1]],.0035,5,0)),x<2?t.push(B(g,V([1,1,1],h[x+1]*1.07),.003,5,0)):i(d,g,h[x+1],J(V(Q0,Math.cos(f[x])),V(G0,Math.sin(f[x])))),d=g})});let l=[zt(.016,.02,-.009),zt(.056,.0445,-.0175),zt(.089,.0545,-.0285),zt(.115,.0545,-.0415)],r=[.0145,.0122,.0112,.0092];l.slice(1).forEach((a,c)=>{if(c){let h=w0(J(a,V(l[c-1],-1)));o.push({at:l[c],run:h,back:w0(J(_0(h,_0([.3,.2,1],h)),V(Q0,.55))),wide:.006})}t.push(Y(l[c],a,[r[c],r[c+1]],c?.004:.012,5,0)),c<2&&t.push(B(a,V([1,1,1],r[c+1]*1.05),.004,5,0))});let s=w0(J(l[3],V(l[2],-1)));return i(l[2],l[3],r[3],w0(J(_0(s,_0([.3,.2,1],s)),V(Q0,.55)))),{shapes:t,nails:n,joints:o}}function Oc({positions:t},n,o){let e=new Float32Array(t.length);for(let i=0;i<t.length;i+=3){let l=[t[i]*o,t[i+1],t[i+2]];n.forEach(({at:r,run:s,back:a,wide:c})=>{let h=J(l,V(r,-1)),f=et(h,s),u=Math.hypot(...J(h,V(s,-f))),d=u<.017?Math.exp(-((f/c)**2))*T(.1,.75,et(h,a)/u)*(c>.008?.4:1):0;d>e[i+1]&&(e[i]=f,e[i+1]=d)})}return e}function bs(){let{shapes:t,nails:n,joints:o}=Hc(),e=l=>(Math.abs(l[0])-ko[0])*G0[0]+(l[1]-ko[1])*G0[1],i=[Y(Vt(.19,6e-4,0),Vt(.232,0,0),[.0253,.0212],.02,5,0),...ws().slice(-2)];return[1,-1].flatMap(l=>{let r=c=>H(c,c.bone,{4:6,5:7}[c.bone])[l>0?0:1],s=(c,h,f,u)=>Ao(X0({shapes:c.map(r),paints:f.map(r),step:h,skeleton:Bt}),u),a=s([...i,...t],.0026,n,c=>e(c)>-.017);return[s([...ws(),...t.slice(0,2)],.006,[],c=>e(c)<-.004&&e(c)>-.302),{...a,flow:Oc(a,o,l)}]})}var _e=2*Math.PI,As={4:6,5:7,8:10,9:11,12:13},qe=(t,n,o)=>Math.exp(-(((t-n)/o)**2)),uo=(t,n)=>{let o=Math.min(t.length-1.0001,Math.max(0,n*(t.length-1))),e=Math.floor(o),i=o-e,[l,r,s,a]=[-1,0,1,2].map(c=>t[Math.min(t.length-1,Math.max(0,e+c))]);return r.map((c,h)=>.5*(2*c+(s[h]-l[h])*i+(2*l[h]-5*c+4*s[h]-a[h])*i*i+(3*c-l[h]-3*s[h]+a[h])*i*i*i))},ua=()=>[1,1,1,1],gn={low:1.085,high:1.345},Fs=t=>.143-.04*T(1.1,1.24,t),Uc=[[.088,1.318,.14],[.098,1.365,.13],[.111,1.42,.1],[.12,1.455,.045],[.12,1.465,-.015],[.106,1.442,-.08],[.074,1.392,-.12],[.032,1.33,-.14],[-.01,1.262,-.14],[-.052,1.185,-.135]],ks=t=>.125-.045*T(1.1,1.2,t),wn={low:1.085,high:1.2},zo={at:[.083,.915],half:[.066,.072]},Nc=([t,n,o])=>o<0?T(.012,0,Math.abs(Math.abs(t)-zo.at[0])-zo.half[0])*T(.012,0,Math.abs(n-zo.at[1])-zo.half[1]):0;function Gc(t){let n=[B([0,1.1,.01],[.164,.12,.135],.05,2,2),B([0,.985,.004],[.168,.13,.13],.05,1,2),...H(B([.074,.905,-.054],[.09,.095,.084],.045,1,2)),B([0,.91,.022],[.138,.085,.1],.045,1,2),...H(Y([.0955,.875,0],[.101,.5,.01],[.0905,.0755],.03,8,2),8,10),...H(Y([.101,.5,.01],[.105,0,-.004],[.0755,.0735],.02,9,2),9,11)],o=([s,,a])=>1.112-.05*T(.84,1,Math.abs(s)/Math.hypot(s,a)),e=([,,s])=>.056+.036*Math.tanh(s/.05),i=ra(X0({shapes:n,step:.0145,skeleton:Bt}),s=>Math.min(o(s)-s[1],s[1]-e(s))),l=ia(i,{body:t,slack:([s,a,c],h)=>{let f=h[1]*h[1],u=.05+.1*qe(a,.19,.08)+.1*qe(a,.49,.08)*T(.05,-.03,c)+.07*qe(a,.82,.07)+.04*d0(s*9,a*6,c*9);return 1+f*u+(1-f)*.012},free:s=>T(1.02,.94,s[1])*(1-Nc(s)),reach:([,s])=>.012+.03*T(.95,.75,s),stir:([s,a,c])=>.006*d0(s*8+3,a*24,c*8)+.002*d0(s*20,a*40+5,c*20),gap:.005,soft:.16,apart:.8,floor:.012}),r=new Float32Array(l.was.length/3*2).fill(1);for(let s=0;s<r.length/2;s++){let a=l.was.subarray(s*3,s*3+3);r[s*2]=a[1]>.5?Math.max(0,o(a)-a[1]):Math.max(0,a[1]-e(a))}return pn({...l,crest:ca(l),edge:r},(s,a,c)=>s[1]>.5?[-a[0]*.018,-.005,-a[2]*.018]:J(V(c,.014),V(a,-.0045)))}function zs(t,n,o){let i=Array.from({length:49},(r,s)=>{let[a,c,h]=uo(Uc,s/48);return ho(t,[a*n,c,h],o,6)});for(let r=0;r<3;r++)for(let s=1;s<48;s++){let a=X(i[s],X(i[s-1],i[s+1],.5),.6),c=t(...a);i[s]=c<o?J(a,V(Jo(t,a,.004).slice(0,3),o-c)):a}let l=i.map(r=>Jo(t,r,.012).slice(0,3));for(let r=0;r<4;r++)l=l.map((s,a)=>w0(J(s,J(l[Math.max(0,a-1)],l[Math.min(48,a+1)]))));return{points:i,normals:l}}function Wc(){return[B([0,1.09,.012],[.153,.17,.123],.06,2,1),B([0,1.27,-.002],[.176,.165,.126],.06,2,1),...H(B([.07,1.315,.054],[.084,.068,.056],.04,2,1)),...H(B([.085,1.33,-.058],[.08,.1,.051],.04,2,1)),B([0,1.405,-.052],[.116,.106,.066],.04,2,1),...H(Y([.045,1.464,-.034],[.165,1.419,-.014],[.047,.041],.04,2,1)),...H(B(J(ct,[.013,-.034,0]),[.054,.07,.062],.04,4,1,[0,0,Fo]),4,6),...H(Y(J(ct,V(G0,.03)),Lt,[.058,.056],.03,4,1),4,6)]}var xn=([t,n])=>Math.abs(t)<.186?0:(Math.abs(t)-ct[0])*G0[0]+(n-ct[1])*G0[1],Kc=([t,n,o])=>Math.max(n>1.3?.068*(1-Math.hypot(t/.069,(o+.04-Math.max(0,n-1.42)*.19)/.068)):-1,o>0?.45*(n-1.4)-.9*Math.abs(t):-1);function Jc(t,{field:n}){let o=X0({shapes:Wc(),step:.0125,skeleton:Bt}),{field:e}=o,i=[1,-1].flatMap(s=>zs(e,s,0).points.filter((a,c)=>c%2===0)),l=s=>{let[a,c,h]=s,f=T(.02,0,Math.abs(a)-Fs(c))*T(.02,0,c-gn.high)*(h>0?1:0),u=T(.02,0,Math.abs(a)-ks(c))*T(.02,0,c-wn.high)*(h<0?1:0);return Math.max(f,u,T(.04,.022,Math.min(...i.map(d=>Math.hypot(d[0]-a,d[1]-c,d[2]-h)))))},r=ia(ra(o,s=>Math.min(s[1]-1.03,.246-xn(s),-Kc(s))),{body:t,slack:(s,a)=>{let c=xn(s),h=T(0,.05,c),f=h?et(a,[G0[0]*Math.sign(s[0]),G0[1],0])**2:a[1]*a[1];return 1+f*(h?.06+.1*T(.1,.22,c):.03+.09*qe(s[1],1.14,.06))+(1-f)*(h?.045:.03)},free:s=>T(1.09,1.125,s[1])*(1-l(s))*(s[2]>0?T(.014,.045,Math.abs(s[0])-.5*Math.max(0,s[1]-1.4)):1)*T(.246,.228,xn(s))*T(1.505,1.47,s[1]+Math.abs(s[0])*.1),stir:([s,a,c])=>.003*d0(s*12+1,a*24,c*12)+.002*d0(s*28,a*28,c*28),reach:s=>.022+.01*T(.1,.2,xn(s)),gap:.005,soft:.1});for(let s=0;s<r.positions.length;s+=3){let a=Array.from(r.positions.subarray(s,s+3));a[1]<1.1&&n(...a)>-.004&&r.positions.set(ho(n,a,-.0045,3),s)}return pn({...r,crest:ca(r),field:e},(s,a,c)=>J(V(c,.011),V(a,-.0022)))}function To(t,n,o,e,i,{up:l=null,deep:r=.004,bone:s=2}={}){let a=(h,f)=>h===0?0:h===f?1:h===1?.012:h===f-1?.988:(h-1)/(f-2),c=lo(t,n,(h,f)=>o(a(Math.round(h*t),t),a(Math.round(f*n),n)),[s,e],ua,{closed:!1,up:l});return c.edge=Float32Array.from({length:c.positions.length/3*2},(h,f)=>{let u=Math.floor(f/2),d=f%2?a(u%(n+1),n):a(Math.floor(u/(n+1)),t);return Math.min(d,1-d)*i[f%2]}),pn(c,(h,f)=>V(f,-r))}function Es(t,n,{low:o,high:e},i){let[l,r]=[22,18],s=Array.from({length:l+1},(a,c)=>Array.from({length:r+1},(h,f)=>{let u=o+(e-o)*c/l,d=(f/r*2-1)*n(u);return jo(t,[d,u,.3*i],[0,0,-i],.0055)[2]*i}));for(let a=0;a<14;a++)for(let c=1;c<l;c++)for(let h=0;h<=r;h++)s[c][h]=Math.max(s[c][h],(s[c-1][h]+s[c+1][h])/2,h>0&&h<r?(s[c][h-1]+s[c][h+1])/2:0);return(a,c,h=0)=>{let[f,u]=[a*l,c*r],[d,m]=[Math.min(l-1,Math.floor(f)),Math.min(r-1,Math.floor(u))],[x,w]=[f-d,u-m],g=(s[d][m]*(1-w)+s[d][m+1]*w)*(1-x)+(s[d+1][m]*(1-w)+s[d+1][m+1]*w)*x,M=o+(e-o)*a,y=(c*2-1)*n(M),b=.0022*d0(y*26+i,M*14,2)*Math.sin(Math.PI*c)+.0016*d0(y*11+M*30,M*9,7+i);return[y,M-(i>0?.007*Math.sin(Math.PI*c)*T(.6,1,a):0),(g+b*T(0,.15,a)+h)*i]}}function jc(t,n){let e=.0065+(n>0?0:.0028),{points:i,normals:l}=zs(t,n,e);return To(48,6,(r,s)=>{let a=uo(i,r),c=w0(uo(l,r)),h=w0(_0(c,J(uo(i,Math.min(1,r+.02)),V(uo(i,Math.max(0,r-.02)),-1)))),f=J(a,V(h,(s*2-1)*.0185));return J(f,V(c,Math.max(0,e*.8-t(...f))))},2,[.62,.0185*2],{deep:.0045})}var fa=oo([[0,0],[.0088,0],[.0092,.0012],[.0082,.0026],[.0062,.002],[.0045,.0024],[0,.0029]],20,.5),ha=t=>{let n=w0(_0([0,1,0],t));return Vo(n,_0(n,t))},Vc=(t,n,[o,e])=>{let i=w0(_0([0,1,0],n)),l=_0(n,i),r=[];for(let s=0;s<=24;s++){let a=s/24*_e,[c,h]=[Math.cos(a),Math.sin(a)];r.push(J(t,J(J(V(i,Math.sign(c)*Math.abs(c)**.35*o),V(l,Math.sign(h)*Math.abs(h)**.35*e)),V(n,.0035))))}return[Mt(r,r.map(()=>.0016),8),{}]};function $c(t,n){let o=(f,u,d)=>Math.min(t.field(f,u,d),n.field(f,u,d)+.008+.8*Math.max(0,u-1.095)),e=Es(o,Fs,gn,1),i=Es(o,ks,wn,-1),[l,r]=[[0,0,1],[0,0,-1]],s=(f,u)=>e(.3+.42*f,.5+(u-.5)*.56,.003+.002*Math.sin(Math.PI*u)*f),a=f=>(u,d)=>{let[m,x]=[zo.at[0]+(d*2-1)*zo.half[0]*(.92+.08*u),zo.at[1]+(u*2-1)*zo.half[1]-.012*(1-Math.abs(d*2-1))*(1-u)];return jo(n.field,[m*f,x,-.35],l,.0035+.0015*u)},c=[...[1,-1].map(f=>xe(jc(t.field,f),t)),xe(To(24,20,e,2,[gn.high-gn.low,.22],{up:l,deep:.0045}),t),xe(To(12,12,s,2,[.11,.125],{up:l,deep:.003}),t),xe(To(12,16,i,2,[wn.high-wn.low,.2],{up:r,deep:.0045}),t),...[1,-1].map(f=>xe(To(12,12,a(f),2,[.144,.13],{up:r,deep:.0032,bone:1}),n))],h=[];return[1,-1].forEach(f=>{let u=e(.93,.5+f*.42,.002),d=Jo(o,u,.006).slice(0,3);h.push([...Vc(J(u,[0,.012,.0025]),d,[.0205,.016]),[2,8]],[fa,{at:J(u,V(d,.0045)),turn:ha(d)},[2,8]]),[.018,.048].forEach(m=>{let x=jo(n.field,[.4*f,1.062-m,.012],[-f,0,0],.0012);h.push([fa,{at:x,turn:ha(Jo(n.field,x,.006).slice(0,3)),scale:.95},[1,8]])})}),[1.372].forEach(f=>{let u=jo(t.field,[0,f,.3],r,.001);h.push([fa,{at:u,turn:ha(Jo(t.field,u,.006).slice(0,3)),scale:[.62,.9,.62]},[2,15]])}),{cloth:c,metal:Dt(h.map(([f,u,[d,m]])=>[f,u,[d,m,0,1]]))}}function Yc(t,n){let o=[[.047,1.396,.125],[.078,1.432,.088],[.095,1.468,.02],[.091,1.482,-.05],[.06,1.476,-.104],[0,1.466,-.126]],e=.52,i=s=>{let[a,c,h]=uo(o,1-Math.abs(s*2-1));return ho(t,[s<.5?a:-a,c,h],.006)},l=s=>{let a=e+(_e-2*e)*s,[c,h]=[.072*Math.sin(a),-.036+(Math.cos(a)>0?.066:.064)*Math.cos(a)];return jo(t,[c,1.62,h],[0,-1,0],.001)};return[To(48,2,(s,a)=>{let c=l(s);return[c[0]*(1-.45*a),c[1]+.006-.012*a,-.036+(c[2]+.036)*(1-.45*a)]},1,[.4,.03],{deep:.001,up:[0,1,0]}),To(72,13,(s,a)=>{let c=l(s),h=e+(_e-2*e)*s,f=[Math.sin(h),0,Math.cos(h)],u=.016+.021*T(.86,-.4,Math.cos(h)),d=J(c,J([0,u,0],V(f,-.004))),m;if(a<.25)m=X(c,d,a/.25);else if(a<.45){let x=(a-.25)/.2*Math.PI*.75;m=J(d,J(V(f,.0042*(1-Math.cos(x))),[0,.0042*Math.sin(x),0]))}else{let x=(a-.45)/.55,w=J(d,J(V(f,.0072),[0,.003,0]));m=J(X(w,i(s),x),[0,.007*Math.sin(Math.PI*x),0]),t(...m)<.0055&&(m=ho(t,m,.0055))}return n(...m)<.0035?ho(n,m,.0035):m},1,[.4,.09],{deep:.002,up:([s,,a])=>[s,.05,a+.036]})]}var Xc=t=>To(8,16,(n,o)=>{let e=(o*2-1)*.056,i=1.37+(1.437+5*e*e-1.37)*n;return jo(t,[e,i,.3],[0,0,-1],.0025+.0018*T(.8,.86,n))},9,[.07,.11],{up:[0,0,1],deep:.003});function Qc(){let t=[[.216,.052],[.2185,.0592],[.226,.0628],[.2335,.0622],[.236,.0612],[.24,.0638],[.252,.0652],[.264,.0642],[.2705,.0605],[.272,.053],[.266,.0455]];return lo(20,44,(n,o)=>{let[e,i]=uo(t,n),l=o*_e,r=i+(i>.055?.0024*d0(Math.cos(l)*3.2,Math.sin(l)*3.2,e*34)+.0012*d0(Math.cos(l)*9,Math.sin(l)*9,e*60):0),s=e+.004*d0(Math.cos(l)*1.4+4,Math.sin(l)*1.4,1);return J(J(ct,V(G0,s)),[Q0[0]*Math.cos(l)*r,Q0[1]*Math.cos(l)*r,Math.sin(l)*r])},[4,1],ua)}function Zc(){let t=[[.0375,0],[.0385,0],[.0365,.001],[.0405,.003],[.0505,.0055],[.053,.0055],[.0505,.004],[.047,.002]],n=[[0,.004],[.8,.002],[.955,.0022],[.972,.005],[.972,.0125],[.985,.0145],[.995,.0165],[.985,.0195],[.92,.0205],[.5,.0205]];return lo(18,64,(o,e)=>{let[i,l]=uo(n,o),r=e*_e,s=-Math.cos(r),[a,c]=uo(t,(s+1)/2),h=.0455+.1415*s*i,f=.011*qe(h,.008,.026)*T(.012,.004,l);return yt(c+Math.sin(r)**2*0+Math.sign(Math.sin(r))*a*Math.sqrt(Math.max(0,1-Math.abs(s)**5))*i,Math.max(0,l-.002)+f,h)},[12,7],ua)}function t1(t){let n=[],o=(e,i)=>{let l=Array.from({length:9},(r,s)=>ho(t,X(e,i,s/8),.0012+.001*Math.sin(Math.PI*s/8)));n.push([Mt(l,l.map(()=>.0019),6),{},[12,14,0,1]])};for(let e=0;e<3;e++){let i=c=>[.086-.0112*c,.065+.0118*c],[[l,r],[s,a]]=[i(e),i(e+1)];o(yt(-.0175,l,r),yt(.0175,s,a)),o(yt(.0175,l,r),yt(-.0175,s,a))}return Dt(n)}function o1(){let t=X0({shapes:la(),step:.0055,skeleton:Bt}),n=[Zc(),t1(t.field)].map(o=>({...o,skin:null}));return[Ao(t,o=>o[1]>.016),...n,...n.map(o=>Nn(o,As))]}function Ts(t,n){let o=vs(t,[-.38,-.03,-.2],[.38,1.57,.24],.016),e=Gc(o),i=Jc(o,e),{cloth:l,metal:r}=$c(i,e),s=Qc();return[e,i,...l,r,...Yc(i.field,n),Xc(t),s,Nn(s,As),...o1()]}var Mn=2*Math.PI,ge=[0,1.712,-.014],Co=-.1;function Cs(){let t=[[5e-4,.106],[.03,.1085],[.055,.107],[.0715,.0985],[.079,.083],[.0835,.05],[.0865,.012],[.09,.002],[.1,-.0025],[.13,-.0065],[.16,-.0095],[.1735,-.0105]],n=t.slice(4).reverse().map(([r,s],a,c)=>[r-(a?.0022:6e-4),s-(a>c.length-4?0:.003)]),o=[...t,...n],e=o.reduce((r,s,a)=>[...r,a?r[a-1]+Math.hypot(s[0]-o[a-1][0],s[1]-o[a-1][1]):0],[]),i=e[e.length-1],l=r=>{let s=r*i,a=0;for(;a<o.length-2&&e[a+1]<s;)a+=1;let c=(s-e[a])/(e[a+1]-e[a]),[h,f,u,d]=[-1,0,1,2].map(m=>o[Math.min(o.length-1,Math.max(0,a+m))]);return a>=t.length-2&&a<=t.length?[f[0]+(u[0]-f[0])*c,f[1]+(u[1]-f[1])*c,s]:[...[0,1].map(m=>.5*(2*f[m]+(u[m]-h[m])*c+(2*h[m]-5*f[m]+4*u[m]-d[m])*c*c+(3*f[m]-h[m]-3*u[m]+d[m])*c*c*c)),s]};return lo(116,60,(r,s)=>{let[a,c]=l(r),h=s*Mn,[f,u]=[Math.sin(h),Math.cos(h)],d=T(.09,.17,a),x=T(.03,.09,c)*(.02*Math.exp(-((f*a/.02)**2))*T(.075,.03,Math.abs(u*a+.01))),w=1-.11*T(.03,.095,c)*Math.exp(-((((h>Math.PI?Mn-h:h)-.62)/.33)**2)),g=.004*d*d0(f*2.2+5,u*2.2,3),M=f*a*w*.985,y=u*(a*w+.0195*Math.min(1,a/.06)),b=c-x+d*(.02*f*f-.012*u*u*(u>0?1.25:.7))+g;return[ge[0]+M,ge[1]+b*Math.cos(Co)-y*Math.sin(Co),ge[2]+b*Math.sin(Co)+y*Math.cos(Co)]},[3,4],(r,s)=>{let[a,c,h]=l(r);return[h,s,a,r>(e[t.length-1]+.001)/i?1:0]})}function Ds(){return lo(6,72,(t,n)=>{let o=n*Mn,e=.004+.027*t,i=.0868-.0033*t+(t===0||t===1?4e-4:.002),l=1-.11*T(.03,.095,e)*Math.exp(-((((o>Math.PI?Mn-o:o)-.62)/.33)**2)),[r,s]=[Math.sin(o)*i*l*.985,Math.cos(o)*i*l+.0195];return[ge[0]+r,ge[1]+e*Math.cos(Co)-s*Math.sin(Co),ge[2]+e*Math.sin(Co)+s*Math.cos(Co)]},[3,5],(t,n)=>[t,n,1,0])}var $t={at:t=>J(Ot,[.0318*t,0,.0655]),radius:.0121,axis:t=>w0([.03*t,-.03,1]),slant:.04},we={outer:.0142,inner:.0152,upper:.0036,lower:.0043,rows:[[-4e-4,1e-4,10],[3e-4,9e-4,10],[.0011,.0014,10],[.0011,.0014,11],[.0026,.0016,11],[.0043,.0014,11],[.0062,.0012,11],[.0082,.001,11]],laid:[[0],[0],[0],[0],[.3,2e-4],[.75,1e-4],[1,1e-4],[1,-.0012]]};function e1(){let t=[.0318,0,.0655];return[B([0,.028,-.02],[.0735,.081,.093],.02,3,0),B([0,.036,.03],[.058,.05,.053],.025,3,0),B([0,-.022,.026],[.052,.052,.052],.02,3,0),...H(B([.0445,-.0165,.052],[.0175,.0108,.0205],.016,3,0,[0,.6,.12])),...H(Y([.055,-.012,.038],[.0632,-.004,-.002],[.006,.0052],.014,3,0)),...H(L0(B([.077,.013,.045],[.0145,.026,.026],.02,3))),...H(B([.0285,.0182,.0725],[.0215,.0068,.0105],.012,3,0,[0,.42,-.02])),B([0,.0165,.0775],[.0125,.0105,.0088],.012,3,0),...H(Y([.0555,-.018,-.008],[.0455,-.07,.004],[.009,.0102],.018,3,0)),...H(Y([.0448,-.073,.006],[.0145,-.1025,.07],[.0102,.0102],.014,3,0)),B([0,-.066,.04],[.0375,.0355,.042],.02,3,0),B([0,-.1005,.0795],[.0165,.0115,.0118],.012,3,0),...H(B([.033,-.043,.0525],[.0185,.022,.02],.018,3,0)),B([0,-.0575,.0755],[.0255,.0185,.0183],.014,3,0),...H(L0(B([.0315,-5e-4,.083],[.0185,.0122,.0135],.01,3))),...H(L0(B([.0145,.002,.0845],[.0062,.0105,.0085],.008,3))),...H(Eo(B(t,[.0138,.0135,.0135],.004,3,0))),...H(Eo(B([.0332,.0122,.0722],[.0175,.0046,.0084],.005,3,0,[.25,.42,-.05]))),...H(Eo(B([.0318,-.0122,.0732],[.0138,.0042,.005],.007,3,0,[-.3,.32,.1]))),...H({...L0(B([t[0]+2e-4,t[1]+2e-4,t[2]+.0115],[.0158,.006,.0115],.001,3)),layer:3}),Y([0,.0085,.0795],[0,-.0265,.0985],[.0062,.0076],.01,3,0),...H(Y([.0055,-.002,.0775],[.01,-.0335,.0905],[.006,.0082],.011,3,0)),B([0,-.0335,.1045],[.0095,.0088,.0098],.008,3,0),...H(B([.0042,-.0345,.1055],[.006,.0066,.007],.005,3,0)),...H(Eo(B([.0126,-.0372,.0925],[.0053,.0068,.0095],.004,3,0,[.15,-.25,.2]))),Eo(Y([0,-.0395,.1045],[0,-.0445,.0915],[.0036,.0042],.004,3,0)),...H({...L0(B([.007,-.0432,.0975],[.003,.0042,.0058],.0025,3,0,[.35,-.35,0])),layer:3}),L0(Y([0,-.046,.1015],[0,-.0555,.1005],[.0032,.0034],.006,3)),...H(Eo(Y([.0025,-.0578,.0942],[.0225,-.0637,.0802],[.0042,.002],.005,3,0))),...H(Eo(Y([0,-.0698,.0918],[.0205,-.0662,.0802],[.0048,.0022],.005,3,0))),...H({...L0(Y([0,-.0645,.1],[.0255,-.0652,.0832],[.001,8e-4],.0025,3)),layer:3}),L0(B([0,-.083,.0985],[.0165,.0045,.0085],.01,3)),...H(L0(Y([.017,-.0345,.0945],[.031,-.0635,.0812],[.002,.0026],.009,3))),Y([0,-.235,-.047],[0,-.075,-.016],[.056,.05],.02,3,0),...H(Y([.05,-.045,-.03],[.014,-.212,.008],[.0105,.0095],.014,3,0)),B([0,-.142,.0215],[.0085,.013,.0105],.016,3,0),...H(Y([.034,-.1,-.055],[.07,-.24,-.046],[.021,.024],.03,3,0))]}function n1(t){let n=[.0715,-.0145,-.0135],o=w0([.08,.965,-.24]),e=kt(w0([.9,0,.42]),o),i=_0(o,e),l=Vo(i,e),r=(a,c,h)=>J(n,J(V(i,a),J(V(o,c),V(e,h)))),s=(a,c,h)=>a.slice(1).map((f,u)=>Y(r(...a[u]),r(...f),[c[u],c[u+1]],h,3,12));return[B(r(.001,.002,-5e-4),[.0145,.027,.0026],.003,3,12,l),B(r(-.005,-.001,-.008),[.0105,.021,.0085],.006,3,12,l),...s([[-.0095,-.001,5e-4],[-.0125,.012,.0025],[-.0088,.0245,.0035],[.001,.0305,.004],[.0118,.0255,.004],[.0168,.0115,.0035],[.0152,-.0035,.003],[.0098,-.0165,.002],[.0035,-.0245,.001]],[.0018,.0024,.0027,.0028,.0029,.0028,.0025,.0023,.0026],.0022),...s([[5e-4,.0195,5e-4],[.0068,.012,.0016],[.0086,0,.002],[.0062,-.0095,.0018],[.0015,-.0145,.002]],[.0022,.0027,.0028,.0026,.0024],.003),B(r(-.001,-.0255,0),[.0074,.008,.0034],.005,3,12,l),B(r(-.0125,-.0065,5e-4),[.0034,.0046,.0038],.003,3,12,l),L0(B(r(-5e-4,-.0015,.0035),[.0068,.0102,.0055],.003,3,12,l)),L0(B(r(-.0068,-.0065,0),[.003,.0034,.0066],.002,3,12,l)),L0(Y(r(-.004,.0205,.0046),r(.0122,.0115,.0042),[.002,.002],.0025,3))].map(a=>H(a)[t>0?0:1])}var Is=t=>{for(let n=0;n<t.positions.length;n+=3)t.positions[n]+=Ot[0],t.positions[n+1]+=Ot[1],t.positions[n+2]+=Ot[2];return{...t,field:(n,o,e)=>t.field(n-Ot[0],o-Ot[1],e-Ot[2])}};function Ls(t){let[n,o]=[.0024,.005].map(r=>Is(X0({shapes:e1(),step:r,skeleton:Bt}))),e=(r,s)=>{let[a,c]=we.laid[s];return a?X(r,ho(n.field,r,c),a):r};[n,o].forEach(({positions:r,extra:s})=>{for(let a=0;a<r.length/3;a++){let c=T(1.555,1.455,r[a*3+1]);c>0&&(s[a*4]=35,s[a*4+2]=c)}});let i=[Ao(n,([,r,s])=>s>.018&&r>1.51),Ao(o,([r,s,a])=>(a<.0195||s<1.512)&&(s>1.476||s>1.39&&(Math.hypot(r/.066,(a+.036)/.064)<1||a>-.04&&Math.abs(r)<.07))),...[1,-1].map(r=>Is(X0({shapes:n1(r),step:.0018,skeleton:Bt}))),...[1,-1].flatMap(r=>[ue($t.at(r),$t.radius,$t.axis(r),r,$t.slant,3,3),de($t.at(r),$t.radius,$t.axis(r),r,$t.slant,we,3,e)])],l=no([...i,...t],.0036);return{field:n.field,meshes:i.map(r=>{let s=fo(r,l,{reach:14}).map(a=>Math.max(.3,a));return{...r,open:s,skin:r.skin??ma(r,s)}})}}var yn=(t,[n,o,e],[i,l,r])=>Math.exp(-(((t[0]-n)/i)**2)-((t[1]-o)/l)**2-((t[2]-e)/r)**2),da=([t,n,o])=>{let e=t/.0245;if(o<.074||e>=1)return 0;let i=-.0645+(.0082-.002*Math.exp(-((t/.0035)**2)))*(1-e*e),l=-.0648-.0092*(1-e*e);return T(9e-4,-9e-4,Math.max(n-i,l-n))},Bs=([t,n,o],e)=>{let i=-.034-.03*T(.018,.074,o)+.05*T(.022,.012,o),l=-.08-.046*T(-.02,.04,o),r=o>.074?T(.017,.0215,t)+T(-.0755,-.0795,n)+.8*T(.0065,.003,t)*T(-.0735,-.076,n):1;return T(.004,-.004,n-i+e*.006)*T(-.006,.006,n-l+e*.007)*T(-.008,.002,o+e*.004)*Math.min(1,r)*(1-da([t,n,o]))},Ss=([t,n,o],e)=>o<.072?0:T(.0015,-.0015,n+.0462+.34*t+e*.002)*T(-.067,-.0635,n+.1*t)*T(.034,.029,t)*(1-.9*da([t,n,o])),Rs=([t,n,o],e)=>T(-.074,-.066,n+.35*Math.max(0,t-.03)+e*.004)*T(.03,.022,o-.28*Math.max(0,n-.012)+e*.004)*Math.max(T(-.012,-.022,o),T(-.008,.002,n+e*.003))*T(.085,.07,n),Ps=([t,n,o])=>{let e=(t-.011)/.037,i=.0172+.0056*Math.sin(Math.PI*Math.min(1,Math.max(0,e)*.78))-.0035*T(.62,1,e);return o<.04?0:T(-.04,.05,e)*T(1.03,.9,e)*Math.exp(-(((n-i)/(.0038-.0018*It(e)))**4))},qs=t=>[Math.abs(t[0]),t[1]-Ot[1],t[2]-Ot[2]],_s=t=>d0(t[0]*150,t[1]*150,t[2]*150);function ma({positions:t,normals:n,extra:o,flow:e},i){let l=new Float32Array(i.length*4);for(let r=0;r<i.length;r++){let s=[t[r*3],t[r*3+1],t[r*3+2]],a=qs(s),c=Math.round(o[r*4+1])&15,h=It(.8*yn(a,[0,-.036,.105],[.017,.013,.02])+.6*yn(a,[.044,-.026,.06],[.02,.016,.03])+(c===12?.55:0)+.25*yn(a,[0,.04,.085],[.05,.02,.03])+.4*T(-.1,-.14,a[1])),f=yn(a,[.03,-.006,.078],[.016,.0095,.02]),u=da(a),d=_s(s),m=c===0?Math.max(Bs(a,d),.9*Ss(a,d),Rs(a,d),.7*Ps(a)):0,x=T(-.22,-.34,a[1]),w=x*T(.35,.75,-(Math.abs(s[0])<.01?0:Math.sign(s[0])*n[r*3])*Q0[0]-n[r*3+1]*Q0[1])*T(-.68,-.74,a[1]),g=X(X([1,1,1],[.98,.74,.7],h),[.84,.7,.7],f*.6);g=X(X(X(g,[.62,.52,.47],x),[.78,.68,.66],w*.8),[.54,.38,.34],.6*(e?e[r*3+1]:0)),g=X(X(g,[.72,.55,.55],u),[.3,.27,.27],.8*m),c===10&&(g=[.82,.52,.48]);let M=nn(i[r],[.62,.42,.32]);l.set([...g.map((y,b)=>y*M[b]),c===10?1:.25*u],r*4)}return l}var a1=[[.26,.15,.09],[.075,.045,.03],.45],s1=[[.5,.42,.35],[.22,.18,.145],.5];function Hs(t,n,o,e){if(o===5||o===7){let M=[o===5?G0[0]:-G0[0],G0[1],0],y=[o===5?Q0[0]:-Q0[0],Q0[1],0],b=T(-.5,.35,et(n,y));return b>.1&&t[1]<1.12&&t[1]>.915?{density:.05*b,under:0,length:.013,width:3e-4,lift:.22,hang:.05,stray:.6,clump:.1,flow:kt(J(M,V([0,0,-1],.5)),n),light:[.42,.25,.13],dark:[.16,.085,.045],mean:.5,plain:!0,deep:.9,skin:[1,1,1,0]}:null}if(o!==3||e!==0&&e!==11)return null;let i=t[0]<0?-1:1,l=qs(t),[r,s,a]=l,c=_s(t),h=d0(t[0]*45,t[1]*45+9,t[2]*45),f=(M,y)=>{let[b,D,p]=d0(t[0]*1300+11,t[1]*1300,t[2]*1300)+.25*h>.42-y?s1:a1;return{under:.25,hang:.12,stray:.35,clump:.3,deep:.55,plain:!0,light:b,dark:D,mean:p,skin:[1,1,1,0],...M,flow:kt(M.flow,n)}};if(e===11){let[M,y,b]=he($t.axis(i),i,$t.slant),D=J(t,V($t.at(i),-1)),[p,A,C]=[y,b,M].map(S=>et(D,S)),L=A>0,z=(L?we.upper:we.lower)*(1-Math.min(1,Math.abs(p)/(p<0?we.inner:we.outer))**1.8);return C>0&&Math.abs(A)-z<.0017&&p>-.0115&&p<.0138?f({density:L?7:2.5,length:L?.0048+.0016*T(0,.01,p):.003,width:2e-4,lift:L?.55:.4,hang:0,clump:0,stray:.12,under:0,deep:1,flow:J(V(b,L?1:-1),V(y,p*45)),light:[.05,.03,.022],dark:[.02,.013,.01]},-1):null}let[u,d,m,x]=[Bs(l,c),Ss(l,c),Rs(l,c),Ps(l)],w=Math.max(u,d,m,x);if(w<.12)return null;if(x===w){let M=(r-.011)/.037;return f({density:2.6*x,length:.0105-.002*It(M),width:55e-5,lift:.2,hang:.03,clump:.15,stray:.3,under:.1,deep:.85,flow:X([.75*i,.65,0],[i,.35-.9*It(M),-.3],T(0,.4,M))},.06)}if(d===w)return f({density:2*d,length:.0115+.003*T(.01,.025,r),width:8e-4,lift:.22,flow:[i*(.25+32*r),-1,0]},.14);if(u>=m){let M=T(.035,.012,r)*T(-.07,-.09,s),y=T(-.045,-.02,s);return f({density:1.5*u,length:(.0125+.006*M)*(1-.45*y)*(.65+.35*T(.3,.9,u)),width:9e-4,lift:.36-.1*y,hang:.16,clump:.3,stray:.6,flow:X([.12*i+.35*h,-1,.28+.25*M],[.08*i+.3*h,-.35,.95],T(-.25,-.85,n[1]))},.12+.24*M+.16*y)}let g=T(-.03,-.06,s);return f({density:m,length:.021-.008*g-.008*T(-.005,.02,a),width:.001,lift:.16,hang:.06,clump:.35,stray:.3,flow:X([0,-1,-.42],[0,-.75,-.85],T(-.02,.02,a))},.08+.2*T(-.02,.01,a))}var bn=`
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
`,Me=`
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
`;var En=t=>`vec3(${t.map(n=>n.toFixed(4)).join(", ")})`,Os=`${Me}
const vec3 EYES = ${En(Ot)};
const vec3 ARM = ${En(G0)};
const vec3 OUT = ${En(Q0)};
const vec3 SHOULDER = ${En(ct)};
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
`;function r1(t,n){let o=no(n,.0105);return t.map(e=>{let i=e.positions.length/3,l=fo(e,o,{reach:13,rays:36,ground:0}),r=e.was??e.positions,s=new Float32Array(i*4),a=new Float32Array(i*3);for(let c=0;c<i;c++)s.set([r[c*3],r[c*3+1],r[c*3+2],Math.max(.3,l[c])],c*4),a.set([e.crest?e.crest[c]:0,...e.edge?e.edge.subarray(c*2,c*2+2):[1,1]],c*3);return{positions:e.positions,normals:e.normals,indices:e.indices,extra:e.extra,skin:s,flow:a}})}var ye={skeleton:Bt,hips:.93,arm:{shoulder:ct,elbow:Lt,wrist:ko,along:G0,out:Fo,grip:.075},create(t,n=24e3){let o=[Cs(),Ds()],{field:e,meshes:i}=Ls(o),l=bs(),r=Ts(Ms(),e),s=no([...l,...r],.005),a=l.map(f=>{let u=fo(f,s,{reach:14}).map(d=>Math.max(.3,d));return{...f,open:u,skin:ma(f,u)}}),c=ve(t,pe(jt([...i,a[0],a[2]]),Hs,n,5)),h=mt(t,jt([...i,...o,...a,...r1(r,[...r,...l,...i.slice(0,2),o[0]])]),{skin:Os,coat:!0,hair:c});return h.skeleton(Bt),h.hair=c,h},dress(t,n,o=[.44,.09,.02]){let e=n?.88:1,i=s=>s.map(a=>a*e),l=i([1,.46,.262]),r=(s,a,c,h={})=>t.material(s,{color:i(a),roughness:c,...h});t.hair.dim(e),[0,11,12].forEach(s=>t.material(s,{color:l,roughness:.52})),t.material(10,{color:l,roughness:.4}),t.material(13,{color:[l[0]*1.05,l[1]*1.15,l[2]*1.2],roughness:.3}),r(1,o,.95,{sheen:.35}),r(2,[1,1,1],.9,{sheen:.12}),r(3,[1,1,1],.4,{glow:n?.06:0}),r(4,[1.35,.8,.29],.62,{sheen:.1}),r(5,[.075,.035,.025],.75,{sheen:.2}),r(6,[.15,.072,.036],.5),r(7,[.03,.027,.025],.8),r(8,[.75,.52,.25],.35,{metalness:1}),r(9,[1,.86,.66],.9,{sheen:.2}),r(14,[.42,.27,.13],.8),r(15,[.3,.2,.12],.35)}};var Us=2*Math.PI,Ns=9e4,An=[0,.795,.555],ao=1.36,Io=[Math.cos(.22),Math.sin(.22)],Fn=([t,n,o])=>[t,n*Io[0]-o*Io[1],n*Io[1]+o*Io[0]],va=([t,n,o])=>[t,n*Io[0]+o*Io[1],o*Io[0]-n*Io[1]],Ne=(t,n,o)=>J(An,V(Fn([t,n,o]),ao)),Js=([t,n,o])=>V(va([t,n-An[1],o-An[2]]),1/ao),Yt={at:t=>Ne(.0425*t,.0015,0),radius:.0141*ao,axis:t=>w0([.86*t,.05,.5]),slant:.34},He={outer:.0088*ao,inner:.0112*ao,upper:.0043*ao,lower:.0041*ao,rows:[[-2e-4,1e-4,10],[6e-4,.0012,10],[.0022,.002,10],[.0022,.002,11],[.0042,.0022,11],[.0072,.0016,11],[.0098,8e-4,11],[.0122,4e-4,11],[.0146,4e-4,11],[.0172,-.003,11]]},js=[[1,[.93,.33,-.13],[.3,-.12,.94]],[-1,[.78,.07,.5],[-.35,-.02,.92]]].map(([t,n,o])=>{let e=w0(n),i=kt(w0(o),e);return{side:t,at:[.045,.012,-.044],out:e,open:i,wide:_0(i,e)}}),pa=[[.0058,-.0292,.1412],[.0098,-.0246,.1405],[.0146,-.0222,.1366],[.0172,-.0196,.13]],c1=[[-.0425,.043],[-.0482,.053],[-.0512,.068],[-.0524,.086],[-.0522,.104],[-.0508,.12],[-.0498,.142]],Do=[[1,0,[0,.55,0]],[2,1,[0,.6,.31],.08],[3,2,[0,.775,.415],.05],[4,3,Ne(0,-.046,-.04),.012],[5,1,[.078,.46,.255],.06],[6,5,[.07,.212,.24],.025],[7,1,[-.078,.46,.255],.06],[8,7,[-.07,.212,.24],.025],[9,1,[.085,.63,-.265],.045],[10,9,[.093,.425,-.205],.05],[13,10,[.078,.262,-.34],.025],[11,1,[-.085,.63,-.265],.045],[12,11,[-.093,.425,-.205],.05],[14,12,[-.078,.262,-.34],.025],[15,1,[0,.69,-.385],.03]],i1=(t,n)=>{let o=_0(n,t);return[Math.atan2(o[2],n[2]),-Math.asin(t[2]),Math.atan2(t[1],t[0])]};function Gs([t,n,o],[e,i],l,r,s){let a=(d,m=0)=>[t+(e-t)*d,n+(.082-n)*d,o+(i-o)*d-m],[c,h,f,u]=s?[.0198,.0122,.0148,.031]:[.0195,.0112,.0138,.022];return[...H(B([t,n,o+(s?-.002:.004)],s?[.0205,.034,.029]:[.0245,.034,.0285],.016,l,0),l,r),...s?H(B([t,n+.015,o-.031],[.012,.021,.014],.014,l,0),l,r):[],...H(Y(a(.02),a(1),[c,c*.88],.014,l,0),l,r),...H(Y(a(.08,f),a(.94,f),[h,h*.92],.011,l,0),l,r),...H(B([e,.081,i],[.0205,.0215,.0215],.012,l,0),l,r),...[-.0125,.0125].flatMap(d=>[...H(B([e+d*.95,.069,i-.0235],[.0074,.0125,.0078],.003,l,2,[.75,0,0]),l,r),...H(Y([e+d*.7,.07,i+.002],[e+d,.038,i+u],[.0175,.0165],.008,l,0),l,r),...H(B([e+d*1.02,.0135,i+u+.002],[.0128,.0195,.0285],.002,l,2,[.62,0,0]),l,r),...H(B([e+d*1.02,.008,i+u-.008],[.0125,.0135,.02],.004,l,2),l,r)]),...H(L0(cn([e,.0545,i+u+.0605],[.06,.05,.03],.001,.003,l,2,[-.66,0,0])),l,r),...H(L0(cn([e,-.03,i+u],[.06,.03,.09],.001,.0015,l)),l,r)]}function l1(){let t=[B([0,.5,-.06],[.156,.206,.26],.08,1,0),B([0,.645,-.2],[.11,.126,.165],.07,1,0),B([0,.49,.2],[.116,.184,.165],.08,1,0),Y([0,.638,.24],[0,.704,-.15],[.045,.06],.05,1,0),Y([0,.7,-.2],[0,.652,-.36],[.064,.048],.05,1,0),B([0,.66,.255],[.03,.03,.065],.035,1,0),...H(B([.09,.53,.235],[.04,.145,.082],.05,1,0,[.3,0,0])),B([0,.425,.275],[.077,.105,.082],.06,1,0),...H(B([.082,.728,-.15],[.026,.02,.036],.035,1,0)),...H(B([.05,.648,-.385],[.021,.024,.018],.025,1,0)),...H(L0(B([.162,.655,-.075],[.036,.05,.06],.05,1))),...H(L0(B([.182,.54,-.112],[.042,.11,.024],.03,1,0,[-.2,0,0]))),...H(L0(cn([.178,.318,-.088],[.052,.082,.112],.03,.006,1,0,[.36,.1,.16]))),...H(L0(B([.17,.52,.135],[.036,.13,.024],.035,1,0,[.28,0,0]))),B([0,.55,.35],[.066,.1,.088],.06,2,0),Y([0,.6,.35],[0,.8,.436],[.056,.042],.04,2,0),Y([0,.565,.365],[0,.725,.448],[.08,.046],.05,2,0),...H(Y([.078,.46,.25],[.07,.218,.24],[.052,.027],.04,5,0),5,7),...H(B([.081,.368,.24],[.034,.075,.046],.035,5,0),5,7),...H(B([.08,.36,.198],[.02,.034,.024],.03,5,0),5,7),...H(Y([.085,.63,-.265],[.093,.43,-.2],[.084,.058],.05,9,0),9,11),...H(B([.072,.53,-.305],[.052,.15,.076],.05,9,0,[-.1,0,0]),9,11),...H(Y([.093,.425,-.205],[.078,.27,-.338],[.053,.0235],.035,10,0),10,12),...H(B([.087,.385,-.258],[.036,.078,.05],.035,10,0,[.7,0,0]),10,12),...H(Y([.081,.385,-.342],[.078,.283,-.37],[.016,.0118],.025,10,0),10,12),Y([0,.69,-.385],[0,.692,-.485],[.022,.011],.025,15,0)],n=[...Gs([.07,.212,.24],[.069,.242],6,8,!1),...Gs([.078,.262,-.34],[.074,-.336],13,14,!0)],o=[B([0,-.006,-.05],[.045,.05,.054],.03,3,0),B([0,.015,-.018],[.041,.0285,.046],.025,3,0),...H(B([.0375,.011,-.001],[.018,.0165,.024],.018,3,0)),Y([0,-.021,.012],[0,-.033,.108],[.037,.0235],.03,3,0),B([0,-.001,.05],[.018,.0145,.07],.018,3,0),...H(B([.03,-.024,.032],[.012,.017,.036],.02,3,0)),...H(B([.028,-.06,-.004],[.0175,.044,.05],.028,3,0)),Y([0,-.024,-.05],[0,-.026,-.084],[.05,.043],.04,3,0),...H(L0(B([.044,-.022,.05],[.0145,.0125,.034],.016,3))),...H(L0(B([.052,-.013,-.036],[.011,.016,.022],.014,3))),...H(L0(B([.0485,5e-4,.001],[.0165,.0095,.0145],.004,3)))],e=[Y([0,-.0305,.085],[0,-.0325,.113],[.0238,.0212],.01,3,0),...H(B([.0108,-.0295,.1195],[.0142,.0195,.0205],.012,3,0)),...H(B([.0088,-.0405,.1215],[.0132,.0102,.0172],.008,3,0)),...H(B([.0088,-.0195,.1295],[.0088,.0066,.0092],.007,3,0)),...H(Y([.0222,-.0405,.046],[.0206,-.0442,.068],[.006,.0068],.008,3,0)),...H(Y([.0206,-.0442,.068],[.0165,-.0446,.1],[.0068,.0076],.008,3,0)),...H(B([.0102,-.0278,.1332],[.0058,.0058,.0058],.004,3,0)),B([0,-.0292,.1348],[.0052,.0094,.0052],.005,3,0),...pa.slice(1).flatMap((g,M)=>H(L0(Y(pa[M],g,[[.0026,.0034,.0027][M],[.0034,.0027,.0012][M]],.0016,3)))),L0(Y([0,-.032,.1432],[0,-.0475,.1402],[5e-4,8e-4],.002,3)),B([0,-.0482,.07],[.0165,.0045,.052],.002,3,7)],i=[Y([0,-.078,-.018],[0,-.0605,.094],[.0265,.0136],.02,4,0),B([0,-.0572,.1105],[.0142,.01,.0165],.01,4,0),...H(Y([.0205,-.0515,.05],[.0192,-.0562,.07],[.0052,.0062],.01,4,0)),...H(Y([.0192,-.0562,.07],[.0138,-.0568,.102],[.0062,.0064],.01,4,0)),L0(B([0,-.0465,.07],[.0125,.0055,.042],.002,4,7))],l=js.flatMap(({side:g,at:M,out:y,open:b})=>{let D=i1(y,b),p=(A,C=0)=>J(M,J(V(y,A),V(b,C)));return[B(p(.005),[.0165,.0155,.0145],.012,3,0,D),B(p(.041),[.041,.0178,.0096],.01,3,0,D),B(p(.069,-.0015),[.0245,.0106,.0054],.014,3,0,D),L0(B(p(.042,.0076),[.043,.015,.0104],.003,3,12,D))].map(A=>H(A)[g>0?0:1])}),r=[0,-.062,.084],s=(g,M,y)=>J(r,V(va([g,-M,y]),1/ao)),a=[[.001,.058,.02,0],[.011,.036,.006,-.002],[-.01,.042,.004,.012],[.002,.03,-.012,-.012]].map(([g,M,y,b])=>Y(s(g*.8,-.012,b),s(g*1.1,M,b*.4+y),[.0082,.0024],.002,4,5)),c=Do.map(([g,M,y,b])=>[g,M,Js(y),b&&b/ao]),h=(g,M)=>{let y=X0({shapes:g,step:M,skeleton:c});for(let b=0;b<y.positions.length;b+=3)y.positions.set(Ne(...y.positions.subarray(b,b+3)),b),y.normals.set(Fn(y.normals.subarray(b,b+3)),b);return y},f=[];[-.0085,-.0051,-.0017,.0017,.0051,.0085].forEach(g=>{f.push([pt,{at:Ne(g,-.0485,.1155-g*g*90),scale:[.0021,.0048,.0019]},[4,9]])});let u=[X0({shapes:t,step:.0115,skeleton:Do}),X0({shapes:n,step:.0052,skeleton:Do})],d=[h(o,.0042),h(e,.0021),h(i,.003),h(l,.0028),h(a,.003),fn(f),...[1,-1].flatMap(g=>[f1(g),ue(Yt.at(g),Yt.radius,Yt.axis(g),g,Yt.slant,3,3),de(Yt.at(g),Yt.radius,Yt.axis(g),g,Yt.slant,He,3)])],[m,x]=[no([...u,...d],.0125),no([u[0],...d.filter((g,M)=>M!==4)],.0055)],w=(g,M)=>{let y=fo(g,M,{reach:16}).map(b=>Math.max(.42,b));return{...g,open:y,skin:g.skin??Float32Array.from({length:y.length*4},(b,D)=>D%4<3?y[D>>2]:1)}};return jt([...u.map(g=>w(g,m)),...d.map((g,M)=>M===4?g:w(g,x))])}function f1(t){let n=[[.027,.046,-.048],[.0305,.074,-.058],[.038,.104,-.078],[.049,.128,-.106],[.063,.142,-.14],[.08,.146,-.176],[.098,.139,-.212]].map(r=>J(An,r)),o=r=>{let s=Math.min(n.length-2,Math.floor(r*(n.length-1))),a=r*(n.length-1)-s,[c,h,f,u]=[-1,0,1,2].map(d=>n[Math.min(n.length-1,Math.max(0,s+d))]);return[0,1,2].map(d=>.5*(2*h[d]+(f[d]-c[d])*a+(2*c[d]-5*h[d]+4*f[d]-u[d])*a*a+(3*h[d]-c[d]-3*f[d]+u[d])*a*a*a))},e=.215,i=r=>.5+.5*Math.cos(Us*r*e/.0032+2.2*Math.sin(r*23)),l=r=>Math.exp(-(((r-.34)/.012)**2))+.35*Math.exp(-(((r-.58)/.014)**2));return lo(260,20,(r,s)=>{let a=o(r),c=w0(J(o(Math.min(1,r+.01)),V(o(Math.max(0,r-.01)),-1))),h=w0(kt([.93,0,.37],c)),f=_0(c,h),u=Us*s,m=((.0182-.0086*r)*Math.sqrt(1-r**7)+4e-4)*(1+.025*(i(r)-.5)*(1-r)-.05*l(r)),x=1.14+.1*Math.max(0,Math.sin(u))**6,w=J(a,J(V(h,Math.cos(u)*m*.84),V(f,Math.sin(u)*m*x)));return[w[0]*t,w[1],w[2]]},[3,4],(r,s)=>[r*e,s,i(r),l(r)])}var h1=(t,n,o)=>[0,1,2].map(e=>t[e]**(1-o)*n[e]**o),Oe=[[3.1,2.3,1.45],[2.35,1.68,1.03],.6],Ue=[[2.2,1.3,.66],[.8,.45,.2],.5],u1=[[.62,.34,.17],[.2,.105,.05],.45],d1=[.98,.55,.42],be=(t,n,o)=>[X(t[0],n[0],o*o),X(t[1],n[1],Math.min(1,1.5*o)),t[2]+(n[2]-t[2])*o],m1=[[.285,.675,.03,.03,.55],[.36,.7,.09,.1,.42],[-.06,.755,.17,.06,.62],[.12,.69,.13,.04,.4],[.04,.64,.17,.05,.22],[-.27,.735,.1,.045,.42],[-.41,.625,.045,.075,.5],[-.375,.5,.03,.12,.4],[.2,.345,.022,.045,.5],[.02,.385,.075,.022,.28],[.06,.29,.06,.02,.3]];function p1(t,n){return It(m1.reduce((o,[e,i,l,r,s])=>o+s*Math.exp(-(((n-e)/l)**2)-((t-i)/r)**2),0)*(.9+.3*d0(n*34+5,t*20,2)+.4*d0(n*150,t*60,4)))}var Ws=(t,n)=>n.slice(1).reduce((o,e,i)=>{let l=n[i],r=e.map((a,c)=>a-l[c]),s=It(r.reduce((a,c,h)=>a+c*(t[h]-l[h]),0)/r.reduce((a,c)=>a+c*c,0));return Math.min(o,Math.hypot(...r.map((a,c)=>t[c]-l[c]-a*s)))},1/0);function v1(t,n,o,e,i,l){if(i===15){let L=T(-.39,-.47,o);return{density:e[2]<-.75?0:19,under:.2,width:.0012,lift:.17,hang:.22+.14*L,clump:.55,length:.066+.045*L,flow:[.2*l,-.05-.5*T(.1,-.6,e[1]),-1],paint:be(Oe,be(Ue,u1,.7*T(-.2,-.8,e[1])*(1-L)),.62-.2*L),pink:0,deep:.9,stray:.1,plain:!0}}let r=i>=5&&i<=14,s=i<=8,a=r?T(s?.24:.28,.42,n):1,c=r?T(0,-.6,e[0]*l):0,h=T(-.2,-.75,e[2]),f=!r&&(i===2||o>.3)?1:0,u=It((n-.32)/.4),d=T(.7,.98,e[1])*(f?.4:1),m=r?0:T(-.35,-.85,e[1]),x=r?0:T(-.12,-.3,o),w=T(.25,.8,e[2]),g=r?0:T(.425,.385,n+.02*d0(o*30,1,8))*T(.14,.05,o)*T(-.24,-.18,o),M=X(X([0,-1,-.28],[0,-.74,-.68],T(.1,.6,u)),[.2*l,-.25,-.97],T(.55,.95,e[1]));f&&(M=X(X([0,-.88,-.46],[0,-.7,-.72],T(.3,.9,e[1])),[.1*l,-1,0],w)),M=X(X(M,[.1*l,-.5,-.87],m),[0,-1,-.22],g*T(-.95,-.7,e[1])),r&&(M=X([0,-1,s?-.06:.04],s?[0,-1,-.25]:M,a));let y=r?0:Math.exp(-(((o-.285)/.02)**2)-((n-.668)/.022)**2),b=r&&s?.85*T(.25,.8,e[2])*T(.165,.185,n)*T(.255,.235,n):0,D=r&&!s?.6*h*T(.2,.24,n)*T(.32,.28,n):0,p=r?T(.062,.05,n):0,A=.06+.08*d0(t*l*21,n*21,o*21),C=Math.max(r&&!a?0:p1(n,o)*a,b,D,.35*p)+A*(r?1-.4*a:.6);return{density:5.4+3.4*(1-a)+.8*f+.6*g+9*p,under:.22,width:.001-2e-4*(1-a)+3e-4*g,lift:.07+.03*d+.05*h*(r?a:0)+.08*p+.05*g,hang:.02+.12*m+.12*g,clump:.36-.2*(1-a)+.1*g+.3*y,length:.0085+(.0195+.006*d+.006*x)*a+.013*h*a*(r&&!s?1:0)+.026*g+.006*m+.009*p,flow:M,paint:be(Oe,Ue,It(C)),pink:.35*c+.25*m+.2*g,deep:.93-.4*y,stray:.09+.08*g+.3*y,plain:!0}}function x1(t,n,o,e,i,l,r,s){let{at:a,out:c,wide:h}=js[r>0?0:1],f=J([n,o,e],V(a,-1)),u=et(f,c),d=et(f,h),m=n>.047&&u>.004?T(.004,.018,u):0,x=T(.45,1,Math.hypot((u-.042)/.041,d/.0148));if(s===12)return{density:2.4+8*x,under:0,length:.017,width:6e-4,lift:.16,hang:.02,clump:.45,paint:be(Ue,Oe,.4+.6*x),pink:0,deep:.85,stray:.2,lobe:x,flow:Fn(c.map((z0,u0)=>(u0?1:r)*(z0-(d>0?.3:-.3)*h[u0]))),plain:!0};if(s===5)return{density:i[1]<-.7?0:26,under:.15,length:.042,width:.0012,lift:.02,hang:.05,clump:.75,flow:[0,-1,.16],paint:be(Oe,Ue,.08+.2*T(.62,.57,t[1])),pink:0,deep:.88,stray:.03,plain:!0};let w=s===11,[g,M,y]=he(Yt.axis(r),r,Yt.slant),b=J(t,V(Yt.at(r),-1)),[D,p,A]=[M,y,g].map(z0=>et(b,z0)),C=D<0?He.inner:He.outer,L=(p>0?He.upper:He.lower)*(1-Math.min(1,Math.abs(D)/C)**Se),z=A>0?Math.hypot(Math.max(0,Math.abs(p)-L),Math.max(0,Math.abs(D)-C)):1,S=T(.03,-.05,e),R=T(.02,.035,n)*T(-.01,-.04,o),W=T(.022,.038,o)*T(-.012,-.035,e)*T(.036,.022,n),K=X([.35*r,.12,-1],[.15*r,-.5,-.86],R);K=X(K,p>0?[.4*r,.8,-.6]:[.3*r,-.8,-.5],T(.014,.002,z));let P=Ws([o,e],c1);K=X(K,[.12*r,e>.09?0:.2,-1],e>.04?T(.012,.004,P):0);let U=.0072+.0055*S+.004*R+.012*W,Q=7e-4+2e-4*S,$=13-3*S,n0=.1+.1*W;U*=(.45+.55*T(0,.014,z))*(1-.35*T(.08,.12,e))*(.4+.6*Math.max(T(.002,.013,P),T(.07,.055,e))),m&&(K=X(K,c.map((z0,u0)=>u0?z0:z0*r),m),U=.0085,Q=7e-4,$=12,n0=.12);let i0=e>.03&&(l===4?i[1]>.45:i[1]<-.8),p0=z*(1-.35*T(0,-.012,D)-.15*T(0,.006,p)),M0=e>.12?Ws([n,o,e],pa):1,W0=e>.12&&o<-.027&&o>-.0512&&l===3?Math.max(0,n-.0012-.1*(o+.05)):1,A0=Math.min(M0,W0+.002),C0=p0<(w?.0046:.009)||i0||A0<.0042||e>.045&&P<.0024,h0=e>.042?T(.0026,9e-4,P):0,tt=Math.max(T(.004,.001,p0),T(.0058,.0034,A0),h0),F0=Math.max(T(.0036,.002,M0),.75*h0),ft=Math.max(T(.015,.003,p0),.4*T(.095,.125,e),.9*T(.011,.005,A0));return{density:C0?0:$*(1-.45*ft),under:.26,length:U,width:Q,lift:n0,hang:0,clump:.3+.1*S,flow:Fn(K),paint:be(Oe,Ue,.2+.14*d0(t[0]*40,t[1]*40,t[2]*40)+.12*S),pink:.2+.75*ft,deep:.94,stray:.1,plain:!0,moist:tt,dim:F0}}function Ks(t,n,o,e){if(e!==0&&e!==5&&e!==11&&e!==12)return null;let i=t[0]<0?-1:1,l=o===3||o===4,[,r,s]=l?Js(t):t,a=l?x1(t,Math.abs(t[0])/ao,r,s,va(n),o,i,e):v1(Math.abs(t[0]),t[1],t[2],n,o,i),c=d0(t[0]*15+3,t[1]*15,t[2]*11),h=(.45*d0(t[0]*12+7,t[1]*12,t[2]*12)+.35*d0(t[0]*32,t[1]*32+5,t[2]*32))*T(.01,.028,a.length);a.flow=kt(a.flow,n),a.flow=kt(a.flow.map((w,g)=>w+h*(n[(g+1)%3]*a.flow[(g+2)%3]-n[(g+2)%3]*a.flow[(g+1)%3])),n);let f=(3.05/(2.8+2.05*n[1]+.55*n[1]*n[1]))**.6,[u,d,m]=a.paint;a.light=u.map(w=>w*f*(1+.05*c)),a.dark=d.map(w=>w*f*(1+.05*c)),a.mean=m+.05*c,a.lift*=1+.35*c;let x=X(h1(a.dark,a.light,a.mean).map(w=>w*(.72+.2*T(.03,.012,a.length))),d1,a.pink);if(a.skin=[...x,Math.log(a.light[1]/a.dark[1])],a.moist>0){let w=X([.78,.4,.27],[.1,.04,.028],a.dim);a.skin=[...X(x,w,a.moist),a.skin[3]*(1-a.moist)-a.moist]}return e===12&&(a.skin=[...X([.11,.055,.038],[.95,.56,.42],a.lobe),.4]),a}var g1=`${bn}${Me}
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
`,Nt={neck:2,head:3,jaw:4,tail:15,root:Do[1][2].slice(1),poll:J(Do[2][2],V(Do[1][2],-1)).slice(1),mouth:J(Ne(0,-.047,.135),V(Do[2][2],-1)).slice(1),create(t,n=Ns){let o=mn(l1(),Ks),e=ve(t,pe(o,Ks,n,9),Ns),i=mt(t,o,{skin:g1,coat:!0,hair:e});return i.skeleton(Do),i.hair=e,i},dress(t,n,o=!1){let e=n?.85:1,i=[e,e,e];t.hair.dim(e),[0,5,11,12].forEach(l=>t.material(l,{color:i,roughness:1})),t.material(2,{color:[.62,.36,.15],roughness:.6}),t.material(3,o?{color:[1.5*e,.95*e,.66*e],roughness:1}:{color:i,roughness:.5,glow:n?.12:0}),t.material(4,{color:[1.02*e,.63*e,.35*e],roughness:.42}),t.material(7,{color:[.2,.05,.06],roughness:.6}),t.material(9,{color:[.7,.62,.42],roughness:.4}),t.material(10,{color:[.3*e,.13*e,.1*e],roughness:.5})}};var w1=2*Math.PI,Gt=(t,n,o)=>Math.min(o,Math.max(n,t)),Ys=t=>t*t*(3-2*t),Ge=(t,n,o)=>{let e=t-n;return e-=Math.round(e),Math.exp(-(e/o)*(e/o))},zn=(t,n)=>[t[1]*n[2]-t[2]*n[1],t[2]*n[0]-t[0]*n[2],t[0]*n[1]-t[1]*n[0]],Vs=(t,n)=>t[0]*n[0]+t[1]*n[1]+t[2]*n[2],Lo=(t,n)=>[t[0]*n,t[1]*n,t[2]*n],kn=(t,n)=>[t[0]+n[0],t[1]+n[1],t[2]+n[2]],$o=(t,n)=>[t[0]-n[0],t[1]-n[1],t[2]-n[2]],Ee=t=>Lo(t,1/(Math.hypot(t[0],t[1],t[2])||1));function $s([t,n,o],e){let i=Math.cos(e),l=Math.sin(e),r=1-i;return[i+t*t*r,t*n*r-o*l,t*o*r+n*l,n*t*r+o*l,i+n*n*r,n*o*r-t*l,o*t*r-n*l,o*n*r+t*l,i+o*o*r]}function M1(t,n){let o=new Array(9);for(let e=0;e<3;e++)for(let i=0;i<3;i++)o[e*3+i]=t[e*3]*n[i]+t[e*3+1]*n[3+i]+t[e*3+2]*n[6+i];return o}function y1(t,n,o,e){let i=zn(t,n),l=zn(o,e),r=new Array(9);for(let s=0;s<3;s++)for(let a=0;a<3;a++)r[s*3+a]=o[s]*t[a]+e[s]*n[a]+l[s]*i[a];return r}var b1=(t,n)=>{let o=[n[0]-t[3],n[1]-t[7],n[2]-t[11]];return[t[0]*o[0]+t[4]*o[1]+t[8]*o[2],t[1]*o[0]+t[5]*o[1]+t[9]*o[2],t[2]*o[0]+t[6]*o[1]+t[10]*o[2]]},E1=(t,n)=>[t[0]*n[0]+t[4]*n[1]+t[8]*n[2],t[1]*n[0]+t[5]*n[1]+t[9]*n[2],t[2]*n[0]+t[6]*n[1]+t[10]*n[2]];function Tn(t,{parent:n,upper:o,lower:e},i,l,r,s,a=0){let c=W=>[W[0]*l,W[1],W[2]],h=c(i.shoulder),f=c(i.elbow),u=kn(c(i.wrist),Lo(c(i.along),i.grip)),d=Math.hypot(...$o(f,h)),m=Math.hypot(...$o(u,f)),x=Ee($o(f,h)),w=Ee(zn(x,[0,0,1])),g=t.bone(n),M=b1(g,r),y=E1(g,s),b=$o(M,h),D=Gt(Math.hypot(...b),Math.abs(d-m)+.001,d+m-1e-4),p=Ee(b),A=$o(y,Lo(p,Vs(y,p)));Math.hypot(...A)<1e-6&&(A=$o([0,-1,0],Lo(p,-p[1]))),A=Ee(A);let C=Math.acos(Gt((d*d+D*D-m*m)/(2*d*D),-1,1)),L=kn(Lo(p,Math.cos(C)),Lo(A,Math.sin(C))),z=Ee($o(kn(h,Lo(p,D)),kn(h,Lo(L,d)))),S=Ee(zn(A,p)),R=Math.acos(Gt(Vs(L,z),-1,1));t.orient(o,y1(x,w,L,S)),t.orient(e,M1($s(w,R),$s(x,a)))}function Xs(t,n,o,e){let[i,l]=[Math.hypot(...o),Math.hypot(...e)],r=Gt(Math.hypot(t,n),Math.abs(i-l)+.001,i+l-1e-4),s=Math.atan2(n,t),a=s-Math.acos(Gt((i*i+r*r-l*l)/(2*i*r),-1,1)),c=Math.atan2(r*Math.sin(s)-i*Math.sin(a),r*Math.cos(s)-i*Math.cos(a)),h=a-Math.atan2(o[1],o[0]);return[h,c-Math.atan2(e[1],e[0])-h]}function Qs(t,n,o,e,i=0){let l=Gt(Math.hypot(t,n),.05,o+e-1e-4),r=Math.atan2(-n,-t),s=Math.acos(Gt((o*o+l*l-e*e)/(2*o*l),-1,1)),a=r-s,c=Math.PI-Math.acos(Gt((o*o+e*e-l*l)/(2*o*e),-1,1));return[a,c,-(a+c)+i]}function Zs(t,n,o,e){return[-o*Math.cos(t)-e*Math.cos(t+n),-o*Math.sin(t)-e*Math.sin(t+n)]}function tr(t,n,o=0){let e=[t,t+Math.PI].map(i=>{let l=(i/w1%1+1)%1,r=Ge(l,.72,.13),s=-(.38*Math.cos(i)+.02+.55*o*r)*n,a=(.1+.25*Ge(l,.12,.06)+(1.05+.9*o)*r)*n,c=(-.28*Ge(l,0,.045)+.45*Ge(l,.62,.06)-.12*Ge(l,.82,.08))*n;return{hip:s,knee:a,foot:c,swing:.3*Math.cos(i)*n}});return{legs:e,arms:e.map(i=>i.swing),elbows:e.map(i=>.25+.3*Math.max(0,-i.swing)),twist:.08*Math.sin(t)*n}}function xa(t,n=.62){let o=(t%1+1)%1;if(o<n)return[1-2*o/n,0];let e=(o-n)/(1-n);return[-1+2*Ys(e),Math.sin(Math.PI*e)]}function Cn(t){let n=t<.22?Math.sin(Math.PI/2*(t/.22)):t<.3?1-(t-.22)/.08:t>.86?Math.sin(Math.PI*((t-.86)/.14))*.6:0,o=Gt((t-.22)/.64,0,1);return{crouch:n,flight:Ys(o),height:Math.sin(Math.PI*o),tuck:Math.sin(Math.PI*Gt((t-.25)/.45,0,1)),push:Math.sin(Math.PI*Gt((t-.18)/.3,0,1)),land:Math.sin(Math.PI*Gt((t-.6)/.35,0,1))}}var We=1024,ga=11,or=16,Dn=(t,n)=>(t[0]-n[0])**2+(t[1]-n[1])**2+(t[2]-n[2])**2,A1=`${Ft}
in vec2 vUv;
out vec4 outColor;

float hash(float n) {
  return fract(sin(n * 12.9898 + 4.1) * 43758.5453);
}

vec2 heading(float a) {
  return vec2(sin(a), cos(a));
}

// How far p is from a stalk from a to b.
float stalk(vec2 p, vec2 a, vec2 b) {
  return length(p - a - (b - a) * clamp(dot(p - a, b - a) / dot(b - a, b - a), 0.0, 1.0));
}

void main() {
  vec2 cell = floor(vUv * vec2(4.0, 2.0));
  vec2 p = (fract(vUv * vec2(4.0, 2.0)) - vec2(0.5, 0.0)) * vec2(1.1, 2.0);
  bool oak = cell.y < 0.5;
  float id = cell.x * 137.0 + cell.y * 571.0;

  outColor = vec4(0.5, 0.5, 0.5, 0.0);

  for (int i = 0; i < 132; i++) {
    float j = float(i % 11);
    float layer = float(i / 11);
    float side = mod(j, 2.0) * 2.0 - 1.0;
    float h = id + j * 7.0;
    // The shoot: it leaves the stem at its root; the last one goes on where the stem ends.
    float at = 0.12 + 0.126 * j;
    vec2 root = vec2(0.07 * sin(at * 2.3 + id), at);
    float a = j > 9.5 ? 0.3 * (hash(h) - 0.5) : side * (1.0 - 0.045 * j + 0.4 * (hash(h) - 0.5));
    float reach = 0.35 - 0.15 * hash(h + 1.3);
    float t = (layer + 1.0) / 12.0;

    if (layer == 6.0) {
      // Its wood, over half of the leaves and under the others.
      float d = min(stalk(p, root, root + heading(a) * reach) - 0.007, stalk(p, root, vec2(0.07 * sin((at - 0.126) * 2.3 + id), at - 0.126)) - 0.013 + 0.0008 * j);
      float cover = clamp(0.5 - d * 60.0, 0.0, 1.0);

      outColor = mix(outColor, vec4(0.5, 0.5, 0.0, max(outColor.a, cover)), step(0.5, cover));
    }

    float k = id + float(i) * 3.1;
    float size = (oak ? 0.2 : 0.18) * (0.75 + 0.45 * hash(k));
    vec2 q = p - root - heading(a) * reach * pow(t, 0.8);

    if (dot(q, q) > size * size * 1.3) {
      continue;
    }

    a += (mod(layer, 2.0) * 2.0 - 1.0) * (0.95 - 0.6 * t) + (hash(k + 0.53) - 0.5) * 1.1;

    vec2 along = heading(a);
    vec2 aside = vec2(along.y, -along.x);
    float y = dot(q, along) / size;
    float x = dot(q, aside) / size;
    float across = abs(x);
    float s = clamp(y - (oak ? 0.35 : 0.1) * across, 0.0, 1.0);
    float wide = 0.3 * pow(max(sin(3.14159 * pow(s, oak ? 1.35 : 0.85)), 0.0), 0.8);

    wide *= oak ? 1.0 - 0.4 * (0.5 + 0.5 * cos(27.0 * s + 0.75)) * smoothstep(1.0, 0.8, s) : 0.95;

    float inside = min(max(wide, y < 0.3 ? 0.02 : -1.0) - across, min(y + 0.12, 1.0 - y)) * size;
    float cover = clamp(0.5 + inside * 45.0, 0.0, 1.0);

    outColor.b = mix(outColor.b, min(outColor.b, 0.2), 0.65 * smoothstep(-0.05, 0.0, inside));

    if (cover > 0.0) {
      vec2 own = vec2(hash(k + 0.41), hash(k + 0.67)) - 0.5;
      vec2 shoot = vec2(hash(h + 0.2), hash(h + 0.8)) - 0.5;
      vec2 tilt = along * (0.6 * y - 0.01) + aside * sign(x) * 0.25 + own * 1.8 + shoot * 0.9;
      float vein = abs(fract((y - 0.55 * across) * 5.0) - 0.5);
      float tone = (0.34 + 0.86 * hash(k + 0.87)) * (0.58 + 0.42 * t) + 0.14 * smoothstep(0.03, 0.006, across) + 0.05 * smoothstep(0.42, 0.5, vein);

      outColor.rgb = mix(outColor.rgb, vec3(clamp(tilt, -1.0, 1.0) * 0.5 + 0.5, tone), smoothstep(0.35, 0.6, cover));
      outColor.a = cover < 0.5 ? max(outColor.a, cover) : cover;
    }
  }
}
`,sr=`
uniform vec4 uPlace;
uniform vec4 uTurn;
`,rr=`${sr}
vec3 turned(vec3 p) {
  return vec3(p.x * uTurn.x + p.z * uTurn.y, p.y, p.z * uTurn.x - p.x * uTurn.y);
}

vec3 placed(vec3 p) {
  return uPlace.xyz + turned(p + vec3(uTurn.z * p.y * p.y, 0.0, 0.0)) * uPlace.w;
}

float wind() {
  return uCamera.w * (1.0 - uMisc.y);
}

vec3 swayed(vec3 p) {
  float t = wind();

  return (p.y * p.y + 2.0 * dot(p.xz, p.xz)) * uPlace.w * 0.006 * vec3(sin(t * 0.9 + uPlace.x) + 0.5 * sin(t * 2.3 + 5.0 * p.z),
    0.4 * sin(t * 1.7 + 6.0 * p.x), 0.7 * sin(t * 1.1 + uPlace.z + 4.0 * p.x));
}
`,cr=`${sr}
void writeMisty(vec3 color, float alpha, vec3 world) {
  writeColor(mix(uFog.rgb, color, exp(-uFog.w * length(uCamera.xyz - world))), alpha);
  outColor.rgb = mix(outColor.rgb, uFog.rgb / (1.0 + max(max(uFog.r, uFog.g), uFog.b)),
    min(0.8, uTurn.w * (0.4 + 2.5 * exp(-6.0 * max(world.y - uPlace.y, 0.0)))));
}
`,er=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aPlace;
layout(location = 4) in vec4 aFace;
layout(location = 5) in vec4 aOpen;
layout(location = 6) in vec4 aKind;
${rr}
uniform vec2 uWide;
out vec3 vWorld;
out vec3 vRest;
out vec2 vUv;
out vec2 vAt;
out vec3 vAcross;
out vec3 vAlong;
out vec3 vFace;
flat out vec4 vOpen;
flat out vec4 vKind;

void main() {
  float y = aPosition.y;
  float whole = aPlace.w * uPlace.w * uWide.x;
  float size = whole * clamp(10.0 - 10.0 * float(gl_InstanceID) * uWide.y, 0.0, 1.0);
  vec3 rest = placed(aPlace.xyz);
  vec3 along = normalize(turned(aFace.xyz));
  vec3 across = normalize(cross(along, abs(along.y) < 0.95 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
  vec3 aside = cross(across, along);
  float roll = aFace.w + (y - 0.5) * (aKind.w - 0.5) * 1.6;
  vec3 face = aside * cos(roll) + across * sin(roll);
#ifdef SHADOW
  vec3 eye = uLightDir.xyz;
#else
  vec3 eye = normalize(uCamera.xyz - rest);
#endif

  eye = normalize(eye - along * dot(eye, along));
  // (One that shows its edge all the same would be a line: it shrinks to nothing, towards the foot of its stem.)
  size *= smoothstep(0.04, 0.2, abs(dot(aside * cos(aFace.w) + across * sin(aFace.w), eye)));
  face = normalize(face + eye * dot(face, eye));
  across = cross(along, face);
  vFace = face;
  vAcross = across;
  vAlong = along;
  vOpen = vec4(normalize(turned(aOpen.xyz)), aOpen.w);
  vKind = aKind;
  vAt = vec2(aPosition.x, y * 2.0 - 1.0);
  vUv = (vec2(mod(aKind.x, 4.0), floor(aKind.x * 0.25)) + vec2(aPosition.x * 0.5 + 0.5, 0.02 + 0.96 * y)) * vec2(0.25, 0.5);
  vRest = rest - along * whole * 0.5 + size * (along * y + across * aPosition.x * 0.25 + face * aPosition.z * 0.14 - vec3(0.0, 0.12 * y * y, 0.0));
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(vRest, 1.0);
#else
  vWorld = vRest + swayed(aPlace.xyz) + face * size * 0.05 * sin(wind() * (2.2 + aKind.w) + aKind.w * 40.0) * (y + aPosition.x * 0.5);
  gl_Position = uViewProj * vec4(vWorld, 1.0);
#endif
}
`,ir=`
uniform sampler2D uSprays;

float cut(float a, vec2 uv) {
  float level = max(0.0, log2(length(fwidth(uv)) * ${(We/Math.SQRT2).toFixed(1)}));

  return clamp((a * (1.0 + 0.04 * level) - 0.5) / max(fwidth(a), 0.12) + 0.5, 0.0, 1.0);
}
`,F1=`
in vec2 vUv;
${ir}
void main() {
  if (cut(texture(uSprays, vUv).a, vUv) < 0.5) {
    discard;
  }
}
`,k1=`
in vec3 vWorld;
in vec3 vRest;
in vec2 vUv;
in vec2 vAt;
in vec3 vAcross;
in vec3 vAlong;
in vec3 vFace;
flat in vec4 vOpen;
flat in vec4 vKind;
uniform vec3 uLeaf;
uniform vec3 uYoung;
uniform vec3 uBark;
uniform vec3 uRim;
uniform float uHard;
${ir}${cr}
float sunAt(vec3 p, float seen) {
  vec3 c = (uLightViewProj * vec4(p + uLightDir.xyz * 0.016, 1.0)).xyz * 0.5 + 0.5;

  if (uShadow.z < 0.5 || min(min(c.x, c.y), 1.0 - max(max(c.x, c.y), c.z)) <= 0.0) {
    return smoothstep(0.2, 0.6, seen);
  }

  float a = ign(gl_FragCoord.xy) * 6.2831853;
  vec2 r = vec2(cos(a), sin(a)) * uShadow.x * 1.4;
  vec2 q = vec2(-r.y, r.x) * 0.6;

  return 0.25 * (texture(uShadowMap, vec3(c.xy + r, c.z)) + texture(uShadowMap, vec3(c.xy - r, c.z))
    + texture(uShadowMap, vec3(c.xy + q, c.z)) + texture(uShadowMap, vec3(c.xy - q, c.z)));
}

void main() {
  vec4 spray = texture(uSprays, vUv, -0.9);
  float alpha = cut(spray.a, vUv);

  if (alpha < mix(0.1, 0.5, uHard)) {
    discard;
  }

  vec3 v = normalize(uCamera.xyz - vWorld);
  vec3 l = uLightDir.xyz;
  vec3 open = vOpen.xyz;
  float seen = vOpen.w;
  // The side of the leaf that is seen; the spray bends back towards its sides and its end.
  vec2 tilt = (spray.rg * 2.0 - 1.0) * 1.3 + vec2(0.2, 0.45) * vAt;
  vec3 n = normalize(vAcross * tilt.x + vAlong * tilt.y + vFace * 0.8);

  n *= dot(n, v) < 0.0 ? -1.0 : 1.0;

  vec3 albedo = mix(uBark * 0.6, mix(uLeaf, uYoung, vKind.z) * spray.b * vKind.y, smoothstep(0.02, 0.15, spray.b));
  float facing = dot(n, l);
  float form = smoothstep(-0.7, 0.5, dot(open, l));
  vec3 sun = uLightColor.rgb * uLightDir.w * sunAt(vRest, seen);
  vec3 color = sun * mix(0.22, 0.7, form) * albedo * (facing > 0.0 ? vec3(facing) : vec3(1.0, 0.94, 0.23) * -facing);

  color += irradiance(normalize(open + n * 0.7)) * albedo * 0.235 * pow(vec3(0.21 + 0.79 * seen), vec3(0.76, 0.9, 0.6));
  color += sun * form * max(facing, 0.0) * D_GGX(max(dot(n, normalize(l + v)), 0.0), 0.24) * 0.03;
  color += irradiance(reflect(-v, n)) * seen * (0.002 + 0.03 * pow(1.0 - max(dot(n, v), 0.0), 5.0));
  // The point lights, as the shared shader has them.
  for (int i = 0; i < int(uFloor.w); i++) {
    vec4 lamp = uPoint[2 * i];
    vec3 to = lamp.xyz - vWorld;
    float d2 = dot(to, to);
    float window = max(1.0 - (d2 * d2) / (lamp.w * lamp.w * lamp.w * lamp.w), 0.0);

    color += albedo / PI * uPoint[2 * i + 1].rgb * (0.5 + 0.5 * dot(n, to) / sqrt(d2)) * window * window / (d2 + 1.0);
  }

  color += uRim * pow(1.0 - max(dot(open, v), 0.0), 2.0) * seen * 0.5 * max(n.y + 0.4, 0.0);
  writeMisty(color, mix(alpha, 1.0, uHard), vWorld);
}
`,z1=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec4 aBark;
${rr}
out vec3 vWorld;
out vec3 vNormal;
out vec4 vBark;

void main() {
  vNormal = turned(aNormal);
  vBark = aBark;
  vWorld = placed(aPosition);
#ifdef SHADOW
  gl_Position = uLightViewProj * vec4(vWorld, 1.0);
#else
  vWorld += swayed(aPosition);
  gl_Position = uViewProj * vec4(vWorld, 1.0);
#endif
}
`,T1=`
in vec3 vWorld;
in vec3 vNormal;
in vec4 vBark;
uniform vec3 uBark;
uniform vec3 uRim;
${cr}
vec2 hash22(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.103, 0.0973));

  q += dot(q, q.yzx + 33.33);
  return fract((q.xx + q.yz) * q.zy);
}

float furrow(vec2 p, float around) {
  float one = 9.0;
  float two = 9.0;

  for (int k = 0; k < 9; k++) {
    vec2 c = floor(p) + vec2(k % 3 - 1, k / 3 - 1);
    float l = length(c + 0.1 + 0.8 * hash22(vec2(mod(c.x, around), c.y)) - p);

    two = min(two, max(one, l));
    one = min(one, l);
  }

  return 1.0 - smoothstep(0.0, 0.26, two - one);
}

void main() {
  vec3 smoothly = normalize(vNormal);
  vec3 n = smoothly;
  vec3 v = normalize(uCamera.xyz - vWorld);
  float around = floor(vBark.z + 0.5);
  float angle = vBark.x * 6.2831853 / around;
  vec2 q = vec2(vBark.x, vBark.y * 19.0);
  float fine = 1.0 - smoothstep(0.3, 0.8, max(fwidth(q.x), fwidth(q.y)));
  vec2 wild = (hash22(floor(q * vec2(5.0, 24.0))) - 0.5) * fine;

  q.x += 0.35 * sin(q.y * 2.6 + 1.7 * sin(q.y * 0.9 + angle)) + 0.12 * sin(q.y * 11.0 + 9.0 * angle);

  float ridge = mix(0.7, 1.0 - (0.6 + 0.4 * sin(4.0 * angle + 2.0 * sin(q.y * 1.7))) * furrow(q, around) - 0.22 * furrow(q * vec2(3.0, 5.0), around * 3.0), fine);
  float high = ridge + 0.08 * wild.y;
  vec3 dx = dFdx(vWorld);
  vec3 dy = dFdy(vWorld);
  vec3 r1 = cross(dy, n);
  vec3 r2 = cross(n, dx);
  float det = dot(dx, r1);

  if (abs(det) > 1e-12) {
    n = normalize(n - 0.003 * uPlace.w * clamp((dFdx(high) * r1 + dFdy(high) * r2) / det, -300.0, 300.0));
  }

  Material m;

  m.albedo = uBark * mix(0.22, 1.05, ridge) * (1.0 + 0.45 * wild.x) * mix(vec3(1.0), vec3(0.5, 0.75, 0.2), 0.25 * smoothstep(0.1, 0.8, n.y + 0.4 * sin(2.0 * angle + q.y * 0.6)));
  m.roughness = 0.9;
  m.metalness = 0.0;
  m.emissive = vec3(0.0);
  m.ao = vBark.w * mix(0.55, 1.0, ridge);

  vec3 color = shade(m, vWorld, n, v, shadowAt(vWorld, smoothly) * mix(0.6, 1.0, ridge));

  writeMisty(color + uRim * pow(1.0 - max(dot(smoothly, v), 0.0), 3.0) * vBark.w, 1.0, vWorld);
}
`,lr={middle:.34,up:.535,down:.05,wide:.44,hollow:.02,masses:100,mass:.09,clumps:5,clump:.042,sprays:18,spray:.05,core:1500,dense:6.2,step:.028,twig:92e-5,taper:1.95,kinds:0},nr={middle:.17,up:.63,down:.11,wide:.64,hollow:0,masses:44,mass:.16,clumps:5,clump:.085,sprays:12,spray:.115,core:420,dense:4.5,step:.05,twig:.0028,taper:2.5,kinds:4};function ar(t,n,o){let e=[];for(let i=0;i<t;i++){let l=-1;for(let r=0;r<n;r++){let s=o(i),a=e.reduce((c,h,f)=>f<i?Math.min(c,Dn(s.at,h.at)):c,9);a>l&&(l=a,e[i]=s)}}return e}function C1(t,n){let{middle:o,up:e,down:i,wide:l,clump:r,step:s}=t,a=se(n),c=()=>{let p=a()*2-1,A=a()*2*Math.PI,C=Math.sqrt(1-p*p);return[Math.cos(A)*C,p,Math.sin(A)*C]},h=(...p)=>w0(p.reduce((A,[C,L])=>J(A,V(C,L)),[0,0,0])),f=[0,1,0],u=([p,A,C])=>{let L=A>0?2.25:5;return(1+.13*(1-A*A)*d0(p*1.7+n,A*1.7,C*1.7))*((Math.hypot(p,C)/l)**L+(Math.abs(A)/(A>0?e:i))**L)**(-1/L)},d=ar(t.masses,20,p=>{let A=p?c():f,C=t.mass*(.75+.5*a()),[L,z,S]=V(A,u(A)*(p%4?1:.5));return{at:[L,o+z+(z<0?t.hollow*(1-(L*L+S*S)/l**2):0),S],out:A,size:C}}),m=ar(t.masses*t.clumps,6,p=>{let{at:A,out:C,size:L}=d[p%d.length],z=h([c(),1],[C,.7],[f,.35]);return{at:J(A,V([z[0],z[1]*.8,z[2]],L)),out:z,size:r*(.75+.5*a())}}).filter(({at:p})=>p[1]>r*.35),x=p=>{let A=0,C=0,L=[0,.001,0];for(let z=0;z<12;z++){let S=1-(2*z+1)/12,R=Math.sqrt(1-S*S),W=[Math.cos(z*2.39996)*R,S,Math.sin(z*2.39996)*R],K=0;d.forEach(({at:U,size:Q})=>{let $=[U[0]-p[0],U[1]-p[1],U[2]-p[2]],n0=et($,W),i0=Math.sqrt(Math.max(0,(Q*1.15)**2-et($,$)+n0*n0));K+=Math.max(0,n0+i0)-Math.max(0,n0-i0)});let P=Math.exp(-t.dense*K)*(.62+.38*S);A+=P,C+=.62+.38*S,L=J(L,V(W,P))}return{seen:A/C,way:w0(L)}},w=[],g=(p,A,C,L,z,S,R,W)=>{let K=w0(_0(C,Math.abs(C[1])<.95?f:[1,0,0]));w.push([...p,t.spray*A,...C,Math.atan2(et(L,K),et(L,_0(K,C))),...z,Math.max(.03,S),t.kinds+a.int(4),R,W,a()])};m.forEach(({at:p,out:A,size:C})=>{for(let L=0;L<t.sprays;L++){let z=h([c(),1],[A,.45],[f,.4]),S=a(),[R,W,K]=J(V(z,2),V(p,40)),P=C*(.2+.85*Math.sqrt(S))*(1+.2*d0(R,W,K)),U=J(p,V([z[0],z[1]*.7,z[2]],P)),{seen:Q,way:$}=x(U),n0=Q*(.55+.45*Math.min(1,Math.max(0,.6+.7*z[1])))*(.5+.5*S);g(U,.75+.5*a(),h([z,.15+.85*S**2],[c(),1]),h([z,.7],[f,.45],[c(),.5]),h([$,.7],[z,.8]),n0,1.25+.2*a(),a()**2)}});let M=[],y=(p,A)=>M.push({at:p,parent:A,load:0})-1;if(t===lr){for(let p=0;p<13;p++)y([.004*Math.sin(p*.8+n),p*.0165-.02,.004*Math.cos(p*.7+n)],p-1);for(let p=0;p<6;p++)for(let A=1,C=12-p%3;A<=8;A++){let L=p?1.05+.4*(p*.37%1)-.115*A:1.45,z=[Math.cos(p*2.4+n)*Math.cos(L),Math.sin(L),Math.sin(p*2.4+n)*Math.cos(L)];C=y(J(M[C].at,V(h([z,1],[c(),.25]),s)),C)}}else for(let p=0;p<7;p++){let[A,C]=[Math.cos(p*2.4+n),Math.sin(p*2.4+n)];y([A*.12,.06,C*.12],y([A*.05,-.05,C*.05],-1))}let b=m.flatMap(({at:p,size:A})=>[0,.9].map(C=>({at:J(p,V(c(),C*A)),node:0,d:9})));for(let p=0,A=0;p<80&&b.length;p++){let C=new Map;b.forEach(L=>{for(let z=A;z<M.length;z++){let S=Dn(L.at,M[z].at);S<L.d&&(L.d=S,L.node=z)}C.set(L.node,J(C.get(L.node)||[0,0,0],w0(J(L.at,V(M[L.node].at,-1)))))}),A=M.length,C.forEach((L,z)=>y(J(M[z].at,V(h([w0(L),1],[c(),.35]),s)),z)),b=b.filter(L=>L.d>(s*1.4)**2||y(L.at,L.node)<0)}for(let p=M.length-1;p>=0;p--){let{load:A,parent:C}=M[p],L=M[C];M[p].r=Math.max(t.twig,A**(1/t.taper)),L&&(L.load+=M[p].r**t.taper,L.next=L.next&&L.next.r>=M[p].r?L.next:M[p])}let D=M.filter(({at:p,r:A})=>A<t.twig*6&&p[1]>r*2);for(let p=0;p<t.core;p++){let{at:A}=D[a.int(D.length)],C=p%2,L=J(A,[0,-o,0]),z=h([w0(L),.3],[c(),1]),S=C?J([0,o,0],V(L,.55+.35*a())):J(A,V(z,t.spray*.5)),{seen:R,way:W}=x(S);g(S,C?1.8:1.2,z,h([w0(L),.8],[c(),1]),W,R*(C?.6:.8),1.15,0)}for(let p=w.length-1;p>0;p--){let A=a.int(p+1);[w[p],w[A]]=[w[A],w[p]]}return{sprays:new Float32Array(w.flat()),wood:D1(M,x)}}function D1(t,n){let o=[],e=[],i=[],l=[];return t.forEach(r=>{let s=t[r.parent];if(s&&s.next===r)return;let a=s?[{at:s.at,r:r.r}]:[],c=r.r>.016?26:r.r>.005?8:r.r>.0025?5:3,h=Math.max(4,Math.round(r.r*805)),f=0,u=null;for(let d=r,m=0;d;d=d.next)m=Math.max(d.r,m*(s||d.at[1]>.18?.86:.99)),a.push({at:d.at,r:m});a.forEach(({at:d,r:m},x)=>{let w=a[Math.max(0,x-1)].at,g=a[Math.min(a.length-1,x+1)].at,M=J(V(d,.5),V(J(w,g),.25)),y=w0(J(g,V(w,-1)));u=u||(Math.abs(y[1])<.9?[0,1,0]:[1,0,0]),u=w0(J(u,V(y,-et(u,y))));let b=_0(y,u),D=s?0:Math.exp(-Math.max(0,M[1])/.042),p=s?0:Math.exp(-(((M[1]-.18)/.05)**2)),A=s?Math.min(s.r,m*(1+.7*Math.exp(-Math.sqrt(Dn(M,s.at))/(.9*s.r)))):m,{seen:C}=n(M);f+=Math.sqrt(Dn(d,w));for(let L=0;L<=c;L++){let z=L/c*2*Math.PI,S=J(V(u,Math.cos(z)),V(b,Math.sin(z))),R=D*(.85+(.35*Math.cos(3*z+1)+.3*Math.cos(5*z+2))*D);if(o.push(...J(M,V(S,A*(1+R+.2*p+.12*d0(S[0]*1.6,M[1]*14,S[2]*1.6+r.r*900))))),e.push(...w0(J(S,[0,D*.6,0]))),i.push(L/c*h,f,h,C*(1-.6*D)),x&&L){let W=o.length/3-1,K=W-c-1;l.push(K-1,K,W-1,K,W,W-1)}}})}),{positions:new Float32Array(o),normals:new Float32Array(e),extra:new Float32Array(i),indices:new Uint32Array(l)}}var I1={positions:new Float32Array([-1,0,0,1,0,0,-1,.5,1,1,.5,1,-1,1,0,1,1,0]),normals:new Float32Array(18),indices:new Uint16Array([0,1,3,0,3,2,2,3,5,2,5,4]),extra:null};function fr(t,{trees:n,bushes:o}){let{gl:e}=t,i=[],l=(f,u,d,m,x,w,g=0)=>{let M=f.kinds*2+3+u%2;return{model:i.find(b=>b.seed===M)||i[i.push({seed:M,...C1(f,M)})-1],place:d,turn:[Math.cos(m)*x,Math.sin(m)*x,w,g],bushy:f===nr}},r=[...n.map(([f,u,d,m,x,w,g],M)=>l(lr,M,[f,u,d,m],w,.93+.1*(M*.37%1),x,g)),...o.map(([f,u,d,m,x],w)=>l(nr,w,[f,u,d,m*1.3],w*2.4,.85+.35*(w*.41%1),0,x))],s={},a=new Float32Array(3),c=null;function h(){e.activeTexture(e.TEXTURE0+ga);let f=Ct(e,{width:We,height:We,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE,filter:e.LINEAR_MIPMAP_LINEAR}),u=wo(e,f),{program:d}=io(e,Jt(e,No,A1));e.bindFramebuffer(e.FRAMEBUFFER,u),e.viewport(0,0,We,We),[e.DEPTH_TEST,e.CULL_FACE,e.BLEND].forEach(x=>e.disable(x)),e.useProgram(d),e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(u),e.deleteProgram(d),e.generateMipmap(e.TEXTURE_2D);let m=e.getExtension("EXT_texture_filter_anisotropic");return m&&e.texParameterf(e.TEXTURE_2D,m.TEXTURE_MAX_ANISOTROPY_EXT,4),f}return{rim:a,shelter:(f,u)=>r.reduce((d,{place:m,bushy:x})=>{let w=((f-m[0])**2+(u-m[2])**2)/m[3]**2;return d*(1-(x?.75*Math.exp(-w/.55):.5*Math.exp(-w/.16)+.42*Math.exp(-w/.012)))},1),dress(f){Object.entries({leaf:"#778d4e",young:"#b4c262",shrub:"#64893f",shoot:"#a3bf5c",bark:"#857b6e"}).forEach(([u,d])=>{s[u]=to(d,[]).map((m,x)=>m*(f?[.36,.52,.62][x]:1))})},gpu(){let f={uSprays:ga};c={atlas:h(),leaf:t.program({vertex:er,fragment:k1,samplers:f}).color,shade:t.program({vertex:`#define SHADOW
${er}`,fragment:F1,samplers:f}).color,bark:t.program({vertex:z1,fragment:T1,shadow:!0})},i.forEach(u=>{u.limbs=Et(e,u.wood),u.leaves=Et(e,I1,{buffer:Ht(e,e.ARRAY_BUFFER,u.sprays),stride:or*4,attributes:[3,4,5,6].map((d,m)=>({location:d,size:4,offset:m*16}))})})},draw(f){let u=f==="shadow",d=f==="reflection",{eye:m,projection:x}=t.camera,w=({program:M,uniforms:y})=>(e.useProgram(M),e.uniform3fv(y.uBark||null,s.bark),e.uniform3fv(y.uRim||null,a),y),g=w(u?c.bark.shadow:c.bark.color);r.forEach(({model:M,place:y,turn:b})=>{e.uniform4fv(g.uPlace,y),e.uniform4fv(g.uTurn,b),At(e,M.limbs)}),g=w(u?c.shade:c.leaf),e.activeTexture(e.TEXTURE0+ga),e.bindTexture(e.TEXTURE_2D,c.atlas),e.uniform1f(g.uHard||null,d?1:0),e.disable(e.CULL_FACE),f==="color"&&e.enable(e.SAMPLE_ALPHA_TO_COVERAGE),r.forEach(({model:M,place:y,turn:b,bushy:D})=>{let p=t.renderHeight*.5*x[5]*y[3]/Math.max(.1,Math.hypot(m[0]-y[0],m[1]-y[1],m[2]-y[2])),A=M.sprays.length/or,C=u?.65:Math.min(1.1,Math.max(.33,p/400))*(d?.4:1);e.uniform4fv(g.uPlace,y),e.uniform4fv(g.uTurn,b),e.uniform3fv(g.uLeaf||null,D?s.shrub:s.leaf),e.uniform3fv(g.uYoung||null,D?s.shoot:s.young),e.uniform2f(g.uWide,1/Math.sqrt(Math.min(1,.93*C)),1/(A*C)),At(e,M.leaves,Math.ceil(A*Math.min(1,C)))}),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.enable(e.CULL_FACE)}}}var so=1024,hr=.62,wa=12,dr=15e3,In=81,L1=9,ur=8,mr=`
float next(inout uint seed) {
  seed = seed * 747796405u + 2891336453u;

  uint word = ((seed >> ((seed >> 28u) + 4u)) ^ seed) * 277803737u;

  return float((word >> 22u) ^ word) / 4294967296.0;
}

vec2 heading(float a) {
  return vec2(sin(a), cos(a));
}
`,B1=`${Ft}
out vec3 vAt;
flat out vec4 vKind;
flat out vec2 vWay;
${mr}
void main() {
  int id = gl_InstanceID / 4;
  uint seed = uint(id) * 7919u + 17u;
  float level = float(id) / ${dr}.0;
  float side = float(gl_VertexID % 2) * 2.0 - 1.0;
  float t = float(gl_VertexID / 2) / 5.0;
  // Its tuft (one of a jittered grid), or, for one in four, no tuft at all.
  uint tuft = uint(next(seed) * ${In}.0);
  uint grown = tuft * 104729u + 5u;
  vec2 heart = (vec2(float(tuft % ${Math.sqrt(In)}u), float(tuft / ${Math.sqrt(In)}u)) + vec2(next(grown), next(grown))) / ${Math.sqrt(In)}.0;
  float a = next(seed) * 6.2831853;
  float out1 = next(seed);
  float wide = mix(0.035, 0.075, next(grown));
  bool loose = next(seed) < 0.28;
  vec2 root = loose ? vec2(next(seed), next(seed)) : heart + heading(a) * wide * sqrt(out1) * 0.75;

  a += loose ? 0.0 : (next(seed) - 0.5) * 1.7;

  float reach = mix(0.035, 0.1, next(seed)) * (loose ? 0.8 : 0.55 + 0.6 * out1);
  float curve = (next(seed) - 0.5) * 1.9;
  float thick = mix(0.0016, 0.0034, next(seed)) * (1.0 - pow(t, 2.6)) * (0.7 + 0.6 * t);
  vec2 way = heading(a + curve * t);
  vec2 p = fract(root) + heading(a + curve * t * 0.5) * reach * t;
  int copy = gl_InstanceID % 4;

  p.x += (copy & 1) == 0 ? 0.0 : (fract(root.x) < 0.5 ? 1.0 : -1.0);
  p.y += (copy & 2) == 0 ? 0.0 : (fract(root.y) < 0.5 ? 1.0 : -1.0);
  p += vec2(way.y, -way.x) * side * thick;
  vAt = vec3(side, t, level);
  // How dry it is, how light, how steeply it rises.
  vKind = vec4(next(seed), next(seed), next(seed), next(seed));
  vWay = heading(a + curve * 0.5);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`,S1=`${Ft}
in vec3 vAt;
flat in vec4 vKind;
flat in vec2 vWay;
out vec4 outColor;

void main() {
  float rise = mix(0.9, 0.35, vKind.z) - 0.9 * vAt.y;
  vec2 tilt = -vWay * rise + vec2(vWay.y, -vWay.x) * (vAt.x * 0.4 + (vKind.w - 0.5) * 0.9);
  float rib = 1.0 + 0.16 * smoothstep(0.3, 0.0, abs(vAt.x)) - 0.1 * smoothstep(0.6, 1.0, abs(vAt.x));
  float light = mix(0.13, 1.0, pow(vAt.z, 1.5)) * mix(0.5, 1.0, smoothstep(0.0, 0.7, vAt.y)) * (0.7 + 0.6 * vKind.y) * rib;

  outColor = vec4(clamp(tilt, -1.0, 1.0) * 0.5 + 0.5, vKind.x, clamp(light * 0.75, 0.0, 1.0));
}
`,pr=`
uniform vec3 uLeaf;
uniform vec3 uYoung;
uniform vec3 uStraw;

vec3 sward(vec2 p) {
  return vec3(noise(p * 0.8 + 7.0) * 0.55 + noise(p * 2.9) * 0.45, smoothstep(0.5, 0.78, noise(p * 1.5 + 3.0) * 0.65 + noise(p * 5.3 + 1.0) * 0.35),
    noise(p * 1.9 + 11.0) * 0.6 + noise(p * 7.7 + 5.0) * 0.4);
}

vec3 blade(float light, float own, vec3 s) {
  vec3 green = mix(uLeaf, uYoung, clamp(own * 0.75 + 1.3 * s.x - 0.55, 0.0, 1.0)) * mix(0.72, 1.2, s.z);

  return mix(green, uStraw, 0.85 * smoothstep(0.95 - 0.3 * s.y, 1.0 - 0.12 * s.y, own)) * light;
}
`,vr=`${pr}
uniform sampler2D uTurf;

struct Turf {
  vec3 albedo;
  float light;
  vec3 n;
};

Turf turf(vec2 p, vec3 s) {
  vec2 q = vec2(0.8 * p.x - 0.6 * p.y, 0.6 * p.x + 0.8 * p.y);
  vec4 a = texture(uTurf, p / ${hr.toFixed(3)});
  vec4 b = texture(uTurf, q / ${(hr*1.27).toFixed(3)} + 0.37);
  float which = smoothstep(-0.12, 0.12, noise(p * 6.5 + 2.0) - 0.5 + 0.35 * (b.a - a.a));
  vec2 tilt = mix(a.rg * 2.0 - 1.0, mat2(0.8, -0.6, 0.6, 0.8) * (b.rg * 2.0 - 1.0), which);
  float light = mix(a.a, b.a, which) / 0.75;

  return Turf(blade(light, mix(a.b, b.b, which), s), light, normalize(vec3(tilt.x, 0.85, tilt.y)));
}
`,R1=t=>`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aTuft;
layout(location = 4) in vec4 aKind;
uniform float uWind;
uniform float uWide;
out vec3 vColor;
out float vAcross;
${Ga}${t}${pr}${mr}
void main() {
  float t = aPosition.y;
  uint seed = uint(aKind.x * 65535.0) * 31u + uint(aPosition.z) * 977u;
  float a = aTuft.w + aPosition.z * 2.399963 + next(seed) * 0.9;
  float own = next(seed);
  float tall = aTuft.z * mix(0.5, 1.15, next(seed));
  float lean = aKind.z * mix(0.15, 1.1, next(seed));
  float droop = mix(0.1, 0.75, next(seed));
  float thick = mix(0.0011, 0.0019, next(seed));
  // (One in a dozen is a stalk: taller, thinner, straighter and dry.)
  float stalk = step(0.92, own) * step(0.035, aTuft.z);
  vec2 out2 = heading(a);
  vec2 foot = aTuft.xy + out2 * aKind.y * next(seed);
  float moment = uCamera.w * (1.0 - uMisc.y);
  float gust = uWind * (noise(foot * 1.1 - vec2(0.12, 0.75) * moment) - 0.35 + 0.16 * sin(moment * 4.3 + aKind.x * 40.0 + foot.y * 9.0));

  tall *= 1.0 + 0.55 * stalk;
  thick *= 1.0 - 0.35 * stalk;
  lean *= 1.0 - 0.6 * stalk;
  droop *= 1.0 - 0.7 * stalk;

  vec2 bend = out2 * (lean * t + droop * t * t) + vec2(0.25, 1.0) * gust * t * t;
  float up = t / sqrt(1.0 + dot(bend, bend) * 0.8);
  vec3 p = vec3(foot.x, ground(foot) - 0.003, foot.y) + tall * vec3(bend.x, up, bend.y) * vec3(up / max(t, 1e-3), 1.0, up / max(t, 1e-3));
  vec3 along = normalize(vec3(out2.x * (lean + 2.0 * droop * t), 1.0 - 0.8 * droop * t, out2.y * (lean + 2.0 * droop * t)));
  vec3 v = normalize(uCamera.xyz - p);
  vec3 across = normalize(cross(along, vec3(out2.x, 0.15, out2.y)));

  // (It turns its broad side a little to whoever looks.)
  across = normalize(across + 0.8 * normalize(cross(along, v)) * sign(dot(across, cross(along, v))));

  float pixel = 2.0 * uViewport.w * length(uCamera.xyz - p) / uProj[1][1];
  float half1 = max(thick * uWide, 0.42 * pixel) * (1.0 - pow(t, 2.2));

  p += across * aPosition.x * half1;

  vec3 n = cross(across, along);

  n *= dot(n, v) < 0.0 ? -1.0 : 1.0;

  // Dark at its foot, where the others stand round it. The sun shines on it or through it.
  vec3 s = sward(foot);
  vec3 albedo = blade(mix(0.4, 1.12, t), max(own, aKind.w), s);
  vec3 l = uLightDir.xyz;
  vec3 soft = normalize(n + vec3(0.0, 0.9, 0.0));
  vec3 sun = uLightColor.rgb * uLightDir.w * sunlit(vec3(foot.x, p.y, foot.y)) * mix(0.35, 1.0, t);
  float open = sheltered(foot) * mix(0.35, 1.0, t);
  float facing = dot(n, l);
  vec3 light = sun * (0.55 * max(dot(soft, l), 0.0) + (facing > 0.0 ? vec3(0.45 * facing) : vec3(0.5, 0.52, 0.14) * -facing));

  light += irradiance(soft) * open;

  vec3 color = albedo * light / 3.14159 + sun * pow(max(dot(n, normalize(l + v)), 0.0), 24.0) * 0.03 * t;

  for (int i = 0; i < int(uFloor.w); i++) {
    vec4 lamp = uPoint[2 * i];
    vec3 to = lamp.xyz - p;
    float d2 = dot(to, to);
    float window = max(1.0 - (d2 * d2) / (lamp.w * lamp.w * lamp.w * lamp.w), 0.0);

    color += albedo / 3.14159 * uPoint[2 * i + 1].rgb * (0.5 + 0.5 * dot(soft, to) / sqrt(d2)) * window * window / (d2 + 1.0);
  }

  vColor = mix(uFog.rgb, mix(uFog.rgb, color, exp(-uFog.w * length(uCamera.xyz - p))), edgeFade(foot));
  vAcross = aPosition.x;
  gl_Position = uViewProj * vec4(p, 1.0);
}
`,P1=`
in vec3 vColor;
in float vAcross;

void main() {
  writeColor(vColor * (1.0 + 0.14 * (smoothstep(0.35, 0.0, abs(vAcross)) - 0.4) * (1.0 - smoothstep(0.3, 1.0, fwidth(vAcross)))), 1.0);
}
`;function q1(){let t=[],n=[];for(let o=0;o<L1;o++){let e=o*5;t.push(-1,0,o,1,0,o,-1,.5,o,1,.5,o,0,1,o),n.push(e,e+1,e+2,e+2,e+1,e+3,e+2,e+3,e+4)}return{positions:new Float32Array(t),normals:new Float32Array(t.length),indices:new Uint16Array(n),extra:null}}function xr(t,{land:n,tufts:o}){let{gl:e}=t,i={},l=null;function r(){e.activeTexture(e.TEXTURE0+wa);let a=Ct(e,{width:so,height:so,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE,filter:e.LINEAR_MIPMAP_LINEAR,wrap:e.REPEAT}),[c,h]=[e.createFramebuffer(),e.createFramebuffer()],f=e.createRenderbuffer(),{program:u}=io(e,Jt(e,B1,S1));e.bindRenderbuffer(e.RENDERBUFFER,f),e.renderbufferStorageMultisample(e.RENDERBUFFER,Math.min(4,e.getParameter(e.MAX_SAMPLES)),e.RGBA8,so,so),e.bindFramebuffer(e.FRAMEBUFFER,h),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,a,0),e.bindFramebuffer(e.FRAMEBUFFER,c),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,f),e.viewport(0,0,so,so),[e.DEPTH_TEST,e.CULL_FACE,e.BLEND].forEach(m=>e.disable(m)),e.clearColor(.5,.5,.9,.07),e.clear(e.COLOR_BUFFER_BIT),e.useProgram(u),e.bindVertexArray(null),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,12,dr*4),e.bindFramebuffer(e.READ_FRAMEBUFFER,c),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,h),e.blitFramebuffer(0,0,so,so,0,0,so,so,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(c),e.deleteFramebuffer(h),e.deleteRenderbuffer(f),e.deleteProgram(u),e.generateMipmap(e.TEXTURE_2D);let d=e.getExtension("EXT_texture_filter_anisotropic");return d&&e.texParameterf(e.TEXTURE_2D,d.TEXTURE_MAX_ANISOTROPY_EXT,4),a}let s=a=>{e.uniform3fv(a.uLeaf,i.leaf),e.uniform3fv(a.uYoung,i.young),e.uniform3fv(a.uStraw,i.straw)};return{samplers:{uTurf:wa},dress(a){Object.entries({leaf:"#7d8f35",young:"#afbd52",straw:"#c8b47c"}).forEach(([c,h])=>{i[c]=to(h,[]).map((f,u)=>f*(a?[.36,.52,.62][u]:1))})},gpu(){let a=q1();l={tile:r(),program:t.program({vertex:R1(n),fragment:P1,samplers:{uGround:8}}).color,tufts:o.map(c=>({count:c.length/ur,mesh:Et(e,a,{buffer:Ht(e,e.ARRAY_BUFFER,c),stride:ur*4,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16}]})}))}},bind(a){e.activeTexture(e.TEXTURE0+wa),e.bindTexture(e.TEXTURE_2D,l.tile),s(a)},draw(a){let{program:c,uniforms:h}=l.program,f=Math.min(1,Math.max(.3,t.renderHeight/700));e.useProgram(c),s(h),e.uniform1f(h.uWind,t.still?0:.5),e.uniform1f(h.uWide,1/Math.sqrt(f)),e.disable(e.CULL_FACE),l.tufts.slice(0,a==="reflection"?1:2).forEach(({mesh:u,count:d})=>At(e,u,Math.ceil(d*f))),e.enable(e.CULL_FACE)}}}function _1(t){let n=se(t),o=Array.from({length:6},()=>{let s=n()*1.6-.8,a=n()*2*Math.PI,c=Math.sqrt(1-s*s);return{way:[Math.cos(a)*c,s,Math.sin(a)*c],at:.7+.28*n()}}),e=s=>{let[a,c,h]=s,f=1+.2*d0(a*1.1+t,c*1.1,h*1.1)+.1*d0(a*2.7,c*2.7+t,h*2.7)+.035*d0(a*6.5,c*6.5,h*6.5+t);return o.forEach(({way:u,at:d})=>{let m=et(s,u);if(m>.1){let x=d/m,w=Math.max(0,.14-Math.abs(f-x))/.14;f=Math.min(f,x)-w*w*.035}}),V(s,f)},i=Mo(1,30,20),{positions:l,normals:r}=i;for(let s=0;s<l.length;s+=3){let a=w0([l[s],l[s+1],l[s+2]]),c=w0(_0(a,Math.abs(a[1])<.9?[0,1,0]:[1,0,0])),h=_0(a,c),f=(d,m)=>e(w0(a.map((x,w)=>x+d[w]*m))),u=d=>{let[m,x]=[f(d,.03),f(d,-.03)];return m.map((w,g)=>w-x[g])};l.set(e(a),s),r.set(w0(_0(u(c),u(h))),s)}return i}function H1({stones:t,cattails:n,flowers:o}){let e=[3,8,14,21,27,35].map(_1),i=Go(.0098,.0021,.25,.1,0,3,2).sheet,l=Go(.0085,.0052,.5,.6,0,3,2).sheet,r=[];return t.forEach(([s,a,c,h,f,u,d],m)=>{r.push([e[m%e.length],{at:[s,a,c],scale:[h,f,u],turn:[.25*Math.sin(d*3),d,.2*Math.cos(d*5)]},[0,0]])}),n.forEach(([s,a,c,h,f,u])=>{let d=Math.sin(u)*f,m=Math.cos(u)*f,x=w=>[s+d*w*w,a+h*w,c+m*w*w];r.push([Mt([x(0),x(.45),x(.8),x(1.12)],[.0034,.003,.0024,8e-4],6),{},[0,1]],[Mt([x(.755),x(.765),x(.85),x(.94),x(.95)],[.004,.0082,.0088,.0082,.003],9),{},[0,2]]);for(let w=0;w<4;w++){let g=Go(h*(.72+.13*((w*.37+f*40)%1)+.12*(w%2)),.0062,.3+.55*((w*.61+u)%1),-.3,0,8,2).sheet;r.push([g,{at:[s,a,c],turn:[0,u+1.7*w+.6,0]},[0,1]])}}),o.forEach(([s,a,c,h,f],u)=>{let[d,m]=[Math.sin(u*2.1)*.012,Math.cos(u*2.1)*.012],x=[s+d,a+h,c+m],w=f?5:13;r.push([Mt([[s,a,c],[s+d*.4,a+h*.6,c+m*.4],x],[.0013,.0011,9e-4],4),{},[0,1]]);for(let g=0;g<w;g++)r.push([f?l:i,{at:x,turn:[f?.75:1.32,g/w*2*Math.PI,0]},[0,f?4:3]]);r.push([pt,{at:[x[0],x[1]+(f?.0015:6e-4),x[2]],scale:f?.0018:[.0034,.0019,.0034]},[0,4]])}),Dt(r)}var O1=t=>`
void dress(inout vec3 n, inout vec4 colour, inout vec4 surface, inout vec2 detailed, inout float relief, inout float ao) {
  if (vMaterial != 0) {
    return;
  }

  vec3 p = vLocal;
  float far = length(fwidth(p));
  // Which rock it is: grey granite, brown sandstone or dark slate; then its clouds, its grains and its cracks.
  float kind = noise3(vec3(p.x * 4.3, 1.0, p.z * 4.3) + 3.0);
  float cloud = noise3(p * 26.0);
  float mottle = noise3(p * 88.0 + 5.0);
  float grain = mix(noise3(p * 390.0) * 0.6 + noise3(p * 830.0) * 0.4, 0.5, smoothstep(0.0008, 0.0024, far));
  float crack = smoothstep(0.035, 0.0, abs(noise3(p * vec3(31.0, 47.0, 31.0) + 11.0) - 0.5)) * smoothstep(0.45, 0.7, noise3(p * 17.0 + 2.0));
  vec3 rock = mix(mix(vec3(0.33, 0.325, 0.31), vec3(0.42, 0.33, 0.23), smoothstep(0.5, 0.68, kind)), vec3(0.16, 0.17, 0.185), smoothstep(0.42, 0.28, kind));

  rock *= (0.55 + 0.45 * cloud + 0.45 * mottle) * (0.62 + 0.76 * grain) * (1.0 - 0.6 * crack);

  // Lichen where it is dry and open to the sky: pale crusts, here and there an orange one; and moss low in the grass.
  float dry = smoothstep(${(t+.03).toFixed(3)}, ${(t+.06).toFixed(3)}, p.y);
  float crust = smoothstep(0.57, 0.64, noise3(p * 61.0 + 21.0) * 0.75 + mottle * 0.25) * smoothstep(0.0, 0.5, n.y) * dry;

  rock = mix(rock, mix(vec3(0.42, 0.43, 0.34), vec3(0.42, 0.27, 0.07), smoothstep(0.62, 0.7, noise3(p * 23.0 + 40.0))), 0.75 * crust);
  rock = mix(rock, vec3(0.055, 0.075, 0.018) * (0.6 + 0.8 * grain), 0.8 * dry * smoothstep(0.5, 0.7, cloud * 0.6 + 0.4 * mottle + 0.12 * n.y));

  float wet = 1.0 - smoothstep(${(t+.008).toFixed(3)}, ${(t+.024).toFixed(3)}, p.y + 0.012 * (mottle - 0.5));

  colour = vec4(colour.rgb * rock * mix(1.0, 0.55, wet), mix(0.88, 0.25, wet));
  surface.x = 0.0;
  detailed = vec2(mottle * 0.6 + 0.35 * grain - 0.8 * crack, 1.0);
  relief = 0.0016;
  ao = mix(0.3, 1.0, smoothstep(-0.5, 0.6, n.y));
  mirrored = mix(0.35, 1.0, wet);
}

vec3 finish(vec3 n, vec3 v, float shadow) {
  return vec3(0.0);
}
`,Ma={create:(t,n,o)=>mt(t,H1(n),{twoSided:!0,skin:O1(o)}),dress(t,n){let o=e=>to(e,[]).map((i,l)=>i*(n?[.36,.52,.62][l]:1));t.material(0,{color:n?[.42,.52,.66]:[1,1,1],roughness:.88}),t.material(1,{color:o("#6f8038"),roughness:.55,translucency:.5}),t.material(2,{color:o("#49331f"),roughness:.95,sheen:.4,detail:[8,260,6e-4,0]}),t.material(3,{color:o("#f4f3ec"),roughness:.6,translucency:.5}),t.material(4,{color:o("#ffd400"),roughness:.4,translucency:.3})}};var gr=96e3,je=[0,.855,.68],f0=(t,n,o)=>[je[0]+t,je[1]+n,je[2]+o],Je={outer:.0125,inner:.0165,upper:.0062,lower:.0068,rows:[[-2e-4,1e-4,10],[3e-4,6e-4,10],[.0016,9e-4,10],[.0016,9e-4,11],[.0028,8e-4,11],[.0046,3e-4,11],[.0075,-.0055,11]]},Bo={at:t=>f0(.0387*t,.0012,-.0032),radius:.0115,axis:t=>[.2*t,.2,.9592],slant:.5},mo=[[1,0,[0,.59,0]],[2,1,[0,.64,.22],.1],[3,2,[0,.82,.515],.05],[4,3,f0(0,-.05,-.045),.01],[5,1,[.085,.54,.2],.07],[6,5,[.08,.15,.235],.03],[7,1,[-.085,.54,.2],.07],[8,7,[-.08,.15,.235],.03],[9,1,[.08,.59,-.2],.08],[10,9,[.093,.415,-.135],.05],[13,10,[.085,.235,-.32],.03],[11,1,[-.08,.59,-.2],.08],[12,11,[-.093,.415,-.135],.05],[14,12,[-.085,.235,-.32],.03],[15,1,[0,.67,-.29],.04]];function U1(){let t=(f,u,d,m)=>[...H(B([f,.036,u],[.046,.035,.058],.02,d,0),d,m),...[-.0325,-.011,.011,.0325].flatMap((x,w)=>H(B([f+x,.022,u+(w%3?.05:.036)],[.0138,.0205,.028],.006,d,0),d,m))],n=[B([0,.585,.16],[.125,.16,.165],.07,1,0),B([0,.57,.02],[.126,.168,.17],.07,1,0),B([0,.575,-.12],[.116,.165,.15],.07,1,0),B([0,.588,-.215],[.115,.12,.1],.06,1,0),B([0,.7,.17],[.075,.055,.11],.06,1,0),...H(B([.082,.59,.2],[.052,.125,.08],.05,1,0,[.25,0,0])),B([0,.465,.24],[.072,.06,.07],.05,1,0),Y([0,.645,.25],[0,.79,.49],[.13,.105],.06,2,0),B([0,.605,.41],[.118,.152,.115],.06,2,0),B([0,.755,.35],[.085,.06,.12],.05,2,0),...H(Y([.085,.54,.2],[.086,.4,.21],[.068,.05],.04,5,0),5,7),...H(B([.088,.415,.185],[.032,.038,.034],.03,5,0),5,7),...H(Y([.086,.4,.21],[.08,.15,.235],[.048,.034],.03,5,0),5,7),...H(B([.08,.15,.24],[.035,.034,.036],.02,6,0),6,8),...H(Y([.08,.145,.24],[.08,.06,.26],[.033,.034],.015,6,0),6,8),...t(.08,.28,6,8),...H(Y([.08,.59,-.2],[.093,.415,-.135],[.098,.06],.05,9,0),9,11),...H(B([.085,.51,-.225],[.066,.145,.105],.05,9,0,[-.25,0,0]),9,11),...H(Y([.093,.415,-.135],[.085,.235,-.32],[.058,.034],.035,10,0),10,12),...H(B([.09,.375,-.195],[.044,.08,.058],.03,10,0,[.7,0,0]),10,12),...H(B([.085,.235,-.327],[.03,.035,.035],.02,13,0),13,14),...H(Y([.085,.23,-.322],[.083,.06,-.29],[.03,.031],.015,13,0),13,14),...t(.083,-.262,13,14),Y([0,.67,-.29],[0,.58,-.345],[.036,.042],.04,15,0),Y([0,.58,-.345],[0,.4,-.37],[.042,.042],.03,15,0),Y([0,.4,-.37],[0,.27,-.365],[.042,.02],.03,15,0)],o=[B(f0(0,-.004,-.083),[.061,.054,.082],.04,3,0),...H(B(f0(.036,.02,-.105),[.034,.036,.05],.03,3,0)),...H(B(f0(.05,.036,-.112),[.026,.031,.04],.03,3,0)),B(f0(0,.01,-.026),[.049,.027,.05],.03,3,0),...H(B(f0(.033,.0165,-.004),[.023,.0105,.019],.015,3,0,[0,.25,.1])),...H(B(f0(.047,-.023,-.036),[.023,.022,.048],.03,3,0)),...H(B(f0(.045,-.052,-.055),[.028,.034,.042],.035,3,0)),Y(f0(0,-.0255,-.005),f0(0,-.037,.09),[.035,.0255],.03,3,0),B(f0(0,-.009,.045),[.017,.011,.06],.015,3,0),...H(B(f0(.019,-.0495,.082),[.0214,.0252,.031],.012,3,0)),...H(B(f0(.029,-.055,.038),[.0125,.018,.052],.014,3,0)),B(f0(0,-.056,.081),[.0135,.0192,.0225],.008,3,0),...H(L0(B(f0(.0395,.001,.0125),[.0215,.0145,.0155],.006,3))),...H(B(f0(.082,.047,-.1),[.0265,.036,.0125],.016,3,0,[-.05,.4,-.3])),...H(B(f0(.0945,.075,-.103),[.0175,.0285,.0085],.012,3,0,[-.05,.4,-.35])),...H(L0(B(f0(.092,.053,-.0895),[.0165,.036,.0095],.004,3,0,[-.05,.4,-.32]))),...H(B(f0(.102,.097,-.104),[.0085,.0145,.006],.01,3,0,[-.05,.4,-.35])),...H(B(f0(.068,-.058,-.095),[.052,.075,.045],.04,3,0)),Y(f0(0,-.098,-.06),f0(0,-.2,-.16),[.068,.092],.05,3,0),Y(f0(0,-.032,-.17),f0(0,-.01,-.1),[.082,.062],.05,3,0)],e=[B(f0(0,-.058,.032),[.0255,.0085,.066],.002,3,7),...H(Y(f0(.0365,-.0705,0),f0(.028,-.0735,.078),[.0035,.0025],.002,3,10)),Y(f0(-.026,-.0735,.086),f0(.026,-.0735,.086),[.002,.002],.002,3,10)],i=[[.0405,-.0715,-.006,.0045],[.0355,-.0745,.02,.0052],[.0262,-.0772,.045,.0054],[.0152,-.0787,.068,.0056],[.0058,-.079,.079,.0058]],l=[Y(f0(0,-.074,-.04),f0(0,-.0865,.06),[.029,.0185],.02,4,0),B(f0(0,-.089,.068),[.018,.0135,.016],.01,4,0),L0(B(f0(0,-.0655,.026),[.0185,.0115,.052],.003,4,7))],r=[...i.slice(1).flatMap(([f,u,d,m],x)=>H(Y(f0(...i[x].slice(0,3)),f0(f,u,d),[i[x][3],m],.004,4,10))),Y(f0(-.0058,-.079,.079),f0(.0058,-.079,.079),[.0058,.0058],.004,4,10),...H(B(f0(.0365,-.066,.004),[.0038,.0125,.0175],.004,4,10))],s=[B(f0(0,-.0635,.028),[.0195,.0105,.044],.002,4,8),B(f0(0,-.0682,.0618),[.0186,.0098,.021],.01,4,8)],a=[B(f0(0,-.029,.111),[.0232,.0152,.015],.005,3,2),...H(B(f0(.0102,-.0398,.1125),[.0116,.0124,.013],.006,3,2)),B(f0(0,-.0435,.1118),[.012,.0098,.011],.006,3,2),...H(L0(B(f0(.0112,-.0392,.1262),[.0056,.0052,.0085],.004,3,2)))],c=[],h=(f,u)=>oo([[0,0],[f,0],[f*.97,u*.3],[f*.78,u*.6],[f*.45,u*.85],[f*.16,u*.98],[0,u]],14,1);return[1,-1].forEach(f=>{c.push([h(.0033,.0175),{at:f0(.0193*f,-.0765,.0742),turn:[.05,0,-.06*f]},[4,9]],[h(.0036,.017),{at:f0(.0205*f,-.057,.083),turn:[Math.PI,0,.08*f]},[3,9]]),[.0023,.0068,.0112].forEach(u=>c.push([pt,{at:f0(u*f,-.0748,.0812-u*.42),scale:[.0019,.0028,.0014]},[4,9]],[pt,{at:f0(u*f,-.0635,.0935-u*.3),scale:[.0027,.004,.002]},[3,9]]))}),[[.08,.28,6,8],[.083,-.262,13,14]].forEach(([f,u,d,m])=>[1,-1].forEach(x=>{[-.0325,-.011,.011,.0325].forEach((w,g)=>{c.push([fs(.0048,.022),{at:[(f+w)*x,.017,u+(g%3?.073:.059)],turn:[1.85,0,0]},[x>0?d:m,6]])})})),jt([X0({shapes:n,step:.012,skeleton:mo}),X0({shapes:o,step:.0045,skeleton:mo}),X0({shapes:e,step:.0026,skeleton:mo}),X0({shapes:l,step:.0026,skeleton:mo}),X0({shapes:r,step:.0024,skeleton:mo}),X0({shapes:s,step:.003,skeleton:mo}),X0({shapes:a,step:.0013,skeleton:mo}),fn(c),...[1,-1].flatMap(f=>[ue(Bo.at(f),Bo.radius,Bo.axis(f),f,Bo.slant,3,3),de(Bo.at(f),Bo.radius,Bo.axis(f),f,Bo.slant,Je,3)])])}var Xt=(t,n)=>[t[0]*n,t[1]*n,t[2]*n],wr=(t,n,o)=>[0,1,2].map(e=>t[e]**(1-o)*n[e]**o),Ke=t=>to(t,[]),N1="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_",G1=["BxrfecBEAvgfdDEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DSROonnBSROonnBLKHmmlBPNLfeeFxwvffeExwvffeEKIFggeDAyvgfeAvutddcBvutddcBzzxeeeBzzxeeeB","BxrfecBBxrfecBEAvgfdDEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DSROonnBSROonnBLKHmmlBPNLfeeFuts888Clkk555BGEBbaaGsrp998Eoooa99CzzxeeeBzzxeeeBzzxeeeB","rmiecaBBxrfecBBxrfecBEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DNLI666ISQMkkjEEDBddcEFEDggfCtts887Eqqp665DAyxaa9Dusr988Ctsr777EzzxeeeBzzxeeeBzzxeeeB","rmiecaBrmiecaBBxrfecBBxrfecBEAvgfdDEAvgfdDDAwdcbCywtbaaBxvt998Cyxv998CFEAcbaDJIEfedDFECccbBEDB888EDCB999BIHF888CEDB888Auts555DPNL777DHGEddcEHGEfeeDrrr888Donn888Bxwu999FGDAhgfDyxvddcByxvddcByxvddcBzzxeeeB","zvqigeGrmiecaBrmiecaBBxrfecBBxrfecBICvigdzHCvigdCyuqdbaBvtqa98AyvsdcbBHEAfedCGFCcbbDzywaaaCCBzaaaDFECbbbEFECbbbFDCBaaaCAzyaaaCuutaaaCCAxcbbDIGDffeEvvu888Cxxw999Czyw887FJFAigfDvspcbazvspcbazAxsfdbCAxsfdbC","zvqigeGzvqigeGrmiecaBrmiecaBExrkheCxsmhebBAvqgebyEztgecCBxrhfcDEzugecBJEzdcaEGCxedbDEAwddbEHDzgfeDJFBgfdDIFAdcbEDAwaa9FDCAbbaCEDBkkjDJGCihgBIFAfedDywuaa9CCyvaa9EFAxcbaFBxucbaEBxtgfcCAxsfdbCAxsfdbCAxsfdbC","zvqigeGzvqigeGzvqigeGsnifc9CExpmidBAunjgdAwrmhebBEyrgdbBDxqlheBLEwqnjBGCwljgDFAuedbEKFAljgDRLEnliDTNGigeCMHBfdbEGCydcbEHFAfecGMKFmljFMIEhgeCIEzljhCJFCdcbEHBugecEMExhfcEJCvgebDKGAfdcGPJDljhCPJDljhCHAtolhD","CysolhBCysolhBCysolhBysmheaxwqjjfbzBunkgcCwsmfc9Dwsndb8zDwogeaGIBtplgyNHArnkDLExnkgDOIApmjBQKCjheCQKDkigEPIBhfdENHzjheDKGzkifFQMFnljHMHBljhCOJDpnlCNHBmkhCMDuokgCQEvnjfCPGwifcFKFzecaDTMEmkhEIDwmjgBHAtolhD","HCwlkiCHCwlkiCHCwlkiCGzqokfyBumjfbBCumifbCysleb8Dwrlec9BCwofdaDKDusoiCRNFxuqDRMFqnkDVNEpnjDUMDqokDYPFpmjGUMDsolBUMDnliGWOFomjETNEqokFMGzmkhDNHzqnkCMFxkhdENBrlhcFUGtsngDTIvlieEEysdb9DSJBqnkEUMCsokBMExmjgE","CBAponyNJDpnkGNJDpnkGJBrtohCIyookezDvneb8Fwqjeb8Btpkca7Dxsma86EPHzuqkzSOGvtoGTOHyvrDVOGspmCYOEwsnCTKBxtnCULBuqlCWNDpmjEYQGurmDWPGwtoFSKAtqlCSJzuqlDRHytoiDTFstngBXItpkeDZKxkhcINDsifcESLDsokGWOEwsnDXPFurmE","CBAponyCBAponyOKDwvsELDuyriBJzoqlfzEwngd8EDvmieaCztnca7Evqlca7CTLCmjfIUPHzwqEXQIEAvBWPGBxtEWNExtoDULAvrmCVLBvrmEUKAtpkC-RHvrmIYRIBwrDRIzwsmATIyxsmDQDrxqiARFsnjeEVHtmidD_NvlhcE_LwqlfFXPGCxrGXOEsplGZQHCytE","xvrrpnxxvrrpnxLHBqolEMFwAvnBMCrtohCIzplhcCBulfc8EFxpeb8Exqjfc8ETLClhcEUOGzwrBTMFyuqCVOHyuoBWPGAxrHVMDCxsCTJztpkEWOFCysEXQHDzuGUNEDysBNGyzupDSKAAtlAOCopkdGNDshfbFWKzeb9F_PAfdaG_SDtpiF_UHJDwBZQHzvqEZSKAxsG","AxstqmBAxstqmBCztljgyMGzzvpDNFvwrkzKBqpkfCBtlieaCxqhhe9CzsijfaCPJzmicFTNFyvrGLEwsoiAQJByunAWPIJFzAUOFFBvAVMDzunCWQHGAuzTOGFCxFRLDGBvCZTMCytAXPFxrkCQDpnicELExmjgEVLAkheD_PDqmiE_VIEAuC_TJIDxDZSKLHACZSKAxsG","CzunlhFCzunlhFvrmmjfAMHArojEQJAyunCKBrnkeCAtkc97ICulgc8FGyomicBPIxlieGXRJCytEJDxwsmCQJCDysATOGJFzBUOGHDxBTMEGBuATNFIEyCUQJJFyGUPINJCCZUNNICA-PGztlCRFsplfELDuplgE_UIrojD_WJwsnFUNEwrmE_TJIDxDZSKLHACZSKLHAC","DAuomiCDAuomiCytnlieAIExnkfwSMDxupEQJykgbEDvnb86HHzojfaGMFulieHRKzmjfJVRKvsoGHButpkAPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHETQLOLFvZWPSPJAZSJDyrCOFtpkfDRFtojeD_WKFzrGYQGkgdvKzorlfAKzorlfAZSKLHACZSKLHAC","GEAyvrECzumkgzxrlmjeDytmnjfxTMCxtoGNEulhdGFyofd9GOIzkhdGSLCkieISOGAytFOKFxupEHButpkAPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHETQLOLFvZWOUNEJ_RFFAtyUKzrmgG_OytngD_UHsniBNCspkfyKzorlfAKzorlfAKzorlfAZSKLHAC","HFBuspDEztkifBAuolieCCxqokfqPJAurlFIBslieHEyrdb8DOJBkieJSQMzxsFPNIAyvCOKFxupEOKFxupEPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHE_UKSJAF_UKSJAF-QFFzsAVKzztmF_TEtoiFTKynjdwRHxtmgxRHxtmgxRHxtmgxKzorlfAKzorlfA","DzvspmDEysljfAAunnjfAKFyqniwNIBsqlDLGznkhENLEmkgHQPKwvsGSQMzxsFPNIAyvCPNIAyvCOKFxupEOKFxupESQKLIECRPKMJEDSQKLICzVTMSNHD-ULUOHD-ULUOHD-ULUOHD-RIFztCYNAxsnE_UIzunDXLxnjdxULDrleDULDrleDULDrleDULDrleDULDrleD","HBvurmABwpnkfBxtnpkfuNJDrnkENIAqojGRPKywsBRPLqpnIQPKwvsGQPKwvsGPNIAyvCPNIAyvCPNIAyvCOKFxupESQKLIECRPKMJEDSQKLICz-UMOKED-UMOKED-UMOKED-UMOKED_TIBxrB_THyupC-ULEAuE_QDqlfxYSJsngCYSJsngCYSJsngCYSJsngCYSJsngC","HBvurmAwrmhfeBPNLnkgANHznlhCUPGpnjFTRNvuqGRPLqpnIRPLqpnIQPKwvsGQPKwvsGPNIAyvCPNIAyvCPNIAyvCSQKLIECRPKMJEDYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFHZTJJDwv_UIMGyw_WNEAvEXSJplhF_WMCwpF_WMCwpF_WMCwpF_WMCwpF_WMCwpF","wrmhfeBwrmhfeBPNLnkgAHBstpjBPNGwupETRNvuqGTRNvuqGRPLqpnIRPLqpnIQPKwvsGPNIAyvCPNIAyvCPNIAyvCPNIAyvCYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFH-QFNGzs_SHNGyt-WOvutD_UKAxty_WLMHBD_WLMHBD_WLMHBD_WLMHBD_WLMHBD"],W1=["tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeusomigewsomigew","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCCBAba9wJIGeeeuJIGeeeuJIGeeeuJIGeeeusomigewsomigewsomigewsomigew","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCCBAba9wCBAba9wVTQpppFVTQpppFsomigewsomigewsomigewsomigewsomigew","uutaaaDwvucbbCCBzbbaEEDChgfCEDBhhgDMKIjjiExwvca9AKJHa87zIHFjhgAYVRgecwsomigewsomigewsomigewsomigewsomigewsomigew","pppbbbDuut888GGFEdddCAAzdddDAzyggfAJIGjiiCDCB987FIHEba9ADByfeeBNMJdbaBpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbz","srr999FvutaaaFBAz888EEDCgggBJIGeeeEKJHjjjBIHFccbDIHF988CCAycbbDIGEfdcCpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbz","ttscccAAzyeeeCFECdddBONKeeeDFEDhhhAONLlllyOMKjjiCHGEfedCAzycccEwutihgAwutihgAwutihgApnkfdbzpnkfdbzeee655Eeee655E","qqqdddCBAzcccCHGFcccDMLJcccDNLJgggCLJHgggCKJHiiiDPOMlllDQOMgggBtsrfeeAtsrfeeAqpocbbzqpocbbzeee655Eeee655Eeee655E","rqqbbbDCBAcccDKJHgggCTRPeeeDNMKgggCKJHiihBEDCjjjEJIGjjjCPOLlllCGFDjiiFqpocbbzqpocbbzeee655Eeee655Eeee655Eeee655E","tssccczCCAfffCRQNiiiDVTQiiiETRPeeeEONKfffADCBhhhzJIGjjjCONKlllBIHFlllABAzbaaBeee655Eeee655Eeee655Eeee655Eeee655E","rrqccbCHGEffeCUSPpppEZWSoooDTROiiiDFFDdddCDCBcccDDCBgggAEECjjjDHGFhhhBGFDllkCxwv888Dxwv888Dxwv888DBAzlllzBAzlllz","zyxeeexSQOhhgGVTPxwvyVTQssrDRQNoonBFEDhhhFwwvdddAFEDgggyEDCfffCxwvdddCzzygggCCBAiiiGCBAiiiGBAzlllzBAzlllzBAzlllz","FECddcCTPLjigFWTPtsrGWUQvvuCQNKponDLJFponDHGEjjiBBAzggfACBAfffyyyxfffByxwdddEDCAiiixBAzlllzBAzlllzBAzlllzBAzlllz","FECfeeBPLHhgfFPKGrqoBWUQvvuCQNKponDLJFponDJGEjihAAzyhggzxwvdddByxweeeBwwveeeABAzcccCBBzeeeEBBzeeeEBBzeeeEAAyiiiJ","uts777EGCzjhgCLFCljhELFCljhENLJtrrAVTOponMVTOponMJHEiihxuutcccDyxweeeAssr888ArrqbbbAvvueeeyvvueeeyAAyiiiJAAyiiiJ","wtsaa9GKDzmjiyBwtigeyDAyihgGNLJtrrAWUQEDBDXUQxwuDVSMqpoFNKFcbbCxwvaa9EqqobbbDppoaaaBqppeeezxwveeeCAAyiiiJAAyiiiJ","GCyljiCTKEspmDXLDqnjDNGBtplCSQMzxvARQMqpoESQMnnlEYVOFEABWTMpooLMJCeeeDFBxbbbDywudddCuttcccDyyxdddEzzxdddIzzxdddI","HByoljCTKDzurAYLExrnFOFxvplBVQLwurBVTQrqpEVTOvusF-XQSQMB-XQSQNJVTPqqpFJIGddcACCAhhhvuttcccDyyxdddEzzxdddIzzxdddI","FAwuqoBUKEytqB_NGHzuDWJzDvpB_XQHCyE_ZTTROF-ZTNLIK_XRWTOD-XPUSLCWUNFFBzUSMyyvDMKHttrIDCAhhhxDCAhhhxzzxdddIzzxdddI","TROzusBVTQGCzD-VRMGDy-RILEyz_YTKFAC-ZVUSPzZZW-XTB_ZTUQMF-XOQOHyYVMFEzFZWOCByDQPJkkjHzzxcccFzzxcccFzzxcccFzzxcccF","TROzusBVTQGCzD_ZTRPNE-XTMJDBZWSECzB_YTFECzZWSJHFFYUQDAvD_VLLGzEZWLPNGAZWNLKFFXVOnnlKSRNoomFSRNoomFSRNoomFSRNoomF","TROzusB_YTVTQw_YTVTQw_YTIHFEXURtssHXVRjjjJVSNzxwEYQGJExy_TIJExC_VMWQJv_XMOLFAXVOponGNLJrqqwNLJrqqwNLJrqqwNLJrqqw","_YTNMKz_YTNMKz_YTNMKz--UHGEDWUQkjjDJHEhhhEMFxnlizYPEyupC_SHNHBG_TKWPHD_VMKIDDXVPAzxFNLJrqqwNLJrqqwNLJrqqwNLJrqqw","ZZYEDCDZZYEDCDZZYEDCD_ZTGFECWUQkjjDXNDyvqE_PDDxrDTLAFzsDXOFCxtFYRKKGCxWTMtsqETRNyxvHTRNyxvHTRNyxvHNLJrqqwNLJrqqw","ZZYEDCDZZYEDCDZZYEDCD_ZTGFEC_QCOGxD_QCOGxD_QDJDvBZPDICuz_RGJExz-UMMIDEWTMwwtFPOKBAyBPOKBAyBPOKBAyBPOKBAyBPOKBAyB","ZZYEDCDZZYEDCDZZYEDCDUKywsmCUKywsmC_QDqpoM_QDNHxA_RFHCxD_UJQKDyZTKLHCyWTLBAxGPOKBAyBPOKBAyBPOKBAyBPOKBAyBPOKBAyB","_WMFAxt_WMFAxtYMzOFvBYMzOFvBYMzOFvBYQHvsqG_QELEwz_SHEBvE_VJIEzAZWMROHD-XNzywE-XNzywE-XNzywEPOKBAyBPOKBAyBPOKBAyB","_YTpppI_WMFAxt_WMFAxtVKzCxrCVKzCxrC-PEvsoB_SFKDwA_UJAxtH_VLAxtHZWOQOJz_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFyPOKBAyB","_YTpppI_WMFAxt_WMFAxtXOFtroBTKAqolJ-PDpnkH_SGIDvF_VKQMFAZVMAyvGXVOzywD_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFy","_YTpppIYVStrpG_VQtqoEYOEpmkI-ODvroD-PEtqnD_TJMGAz_WMByvGZUNutrKQOMjiiDQOMjiiDQOMjiiD_YOKJFy_YOKJFy_YOKJFy_YOKJFy","XOHxuqE_RHzvqB-QGpljH_RGvsoF_PEwsoz-QFAxrC_RIEzuC_WLjihFSPLqqoAMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz_YOKJFy_YOKJFy","ZQFytnF_SIytoFXOFuqmC_SGBwrD_QGAvqy_RIAwsCZSIBxtzUQIihfDCAynnmCMLIfffzMLIfffzMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz","-THDztA-SIxsnFYPGxtpD_ULspmI-SICytCZRIusoFWRJutqCKIEjjiAIHFllkJIHFllkJIHFllkJMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz","_UIEAvA_TIFAwz_SIEAvC_VMyuqI_ULIEACXQJqnlCKHDrqoyIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJMLIfffzMLIfffzMLIfffz","_UKFBwA_SJFBxA_VLEBwB_XOJFAC_VOCywETLFolhwKHDrqoyIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJMLIfffz","_WKIEzA_VLEBxF_VLEBwB_XOJFAC_VOCywETLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJ","_WKIEzA_VLEBxF_VLEBxF_XOJFAC_VOCywETLFolhwTLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJ","_WKIEzA_VLEBxF_VLEBxF_VLEBxF_VOCywETLFolhwTLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJ"];function br(t){let n=t.length,o=t[0].length/7,e=t.flatMap(i=>Array.from({length:o},(l,r)=>Array.from({length:7},(s,a)=>{let c=N1.indexOf(i[r*7+a])/63;return a<6?2.4*c**2.2:c})));return(i,l)=>{let r=Math.min(o-1.001,Math.max(0,i-.5)),s=Math.min(n-1.001,Math.max(0,l-.5)),a=Math.floor(r),c=Math.floor(s),h=f=>{let u=(d,m)=>e[(c+m)*o+a+d][f];return(u(0,0)*(a+1-r)+u(1,0)*(r-a))*(c+1-s)+(u(0,1)*(a+1-r)+u(1,1)*(r-a))*(s-c)};return[[h(0),h(1),h(2)],[h(3),h(4),h(5)],h(6)]}}var K1=br(G1),J1=br(W1),Bn=.00115,Mr=[Math.sin(.4),Math.cos(.4)],Sn=[Math.cos(.36),Math.sin(.36)],j1=(t,n,o)=>K1((640+(o*Mr[1]-t*Mr[0]-.1566)/Bn-150)/24,(262+(.775-n)/Bn-240)/24),V1=(t,n,o)=>J1(t/Bn/8,(248.5-(n*Sn[0]-o*Sn[1])/Bn-112)/8),Rn=[1.2,.95,.6],$1=[.31,.205,.14],Ln=[1.9,1.82,1.7];function Y1(t,n,o,e,i,l){let r=i>=5&&i<=14,s=i===15,a=r?T(0,-.7,e[0]*l):0,c=It((n-.43)/.3),h=.054-.01*T(.55,.9,c),f=.0016,u=.15,d=.04,m=2.4,x=.62,w=X(X([0,-1,-.15],[0,-.85,-.52],T(.05,.35,c)),[0,-.5,-.86],T(.6,.95,c));if(s)w=[0,-1,-.08],h=.064,u=.26,m=2.4;else if(r){let D=i<=8,p=T(D?.28:.26,.48,n);w=[0,-1,D?-.15-.25*p:-.1-.75*p],h=.018+.03*p,f=.0014+7e-4*p,u=.13+.03*p,d=0,m=3.2-.6*p,x=.3+.32*p;let A=T(-.2,-.75,e[2])*T(.1,.2,n);h+=.014*A,u+=.09*A}else{let D=T(-.3,-.8,e[1]);if(w=X(w,[.1*l,-.6,-.7],D),d+=.35*D,h+=.012*D,m+=.9*T(.55,.9,c),i===2||o>.27){let p=T(.2,.75,e[2]);w=X(X([0,-.72,-.7],[0,-.1,-1],T(.3,.9,e[1])),[.12*l,-1,0],p),h=.052+.02*p,f=.0017,u=.17,d=.06,m=2.5}}let[g,M,y]=j1(t,n+w[1]*h*.6,o+w[2]*h*.6);if(r){let D=T(.2,.06,n),p=T(.055,.03,n)*T(.0045,.001,Math.min(...[-.021,0,.021].map(A=>Math.abs(t-(i<=8?.08:.083)-A))))*T(-.1,.5,e[2]);g=X(g,[.98,.76,.5],.45*D),M=X(X(M,[.42,.3,.18],.45*D),[.05,.035,.025],p),g=X(g,[.16,.12,.08],p),y-=.12}let b=Math.max(a,s||r?0:T(-.4,-.9,e[1]));return{density:m,under:r?.2:.38,length:h,width:f,lift:u,hang:d,clump:x,flow:w,light:X(g,Rn,b*.75),dark:X(M,Xt(Rn,.5),b*.7),mean:y,deep:r?.68:.46,stray:.3}}function X1(t,n,o,e,i,l,r,s){let a=T(.005,-.08,o),c=T(.035,.06,t)*T(.035,.005,n)*T(.035,-.01,o),h=Math.max(a*T(.05,.085,t)*T(.05,-.005,n),T(-.082,-.12,n)*T(.045,-.03,o)),f=T(.04,.06,n)*T(-.03,-.07,o),[u,d]=[t-.0855,n-.047],m=u*.314+d*.95,x=(u*.95-d*.314)/(.004+.026*Math.max(0,1-m/.075)),w=t>.052&&n>.03&&o<-.05?T(-.008,.006,m)*T(-1.25,-.95,x):0,g=[t*l,n+.035,(o-.07)*1.15],M=Math.hypot(...g)||1,y=X(X(g.map(F0=>F0/M),[.8*l,-.55,-.35],c),[.5*l,-.9,-.25],h),[b,D]=[t-.0387,n-.0012],[p,A]=[b*.878+D*.479,D*.878-b*.479],C=p<0?Je.inner:Je.outer,L=(A>0?Je.upper:Je.lower)*(1-Math.min(1,Math.abs(p)/C)**Se),z=o>-.03&&t>.015?Math.hypot(Math.max(0,Math.abs(A)-L),Math.max(0,Math.abs(p)-C)):1;y=X(y,A>0?[.45*l,1,-.4]:[.75*l,-.7,-.3],T(.011,.002,z)*T(-.017,-.006,p));let S=Math.hypot(t/.0245,(n+.0345)/.0215,(o-.114)/.021),R=i===4?n>-.085&&e[1]>-.5:e[1]<-.8&&n<-.07&&o>-.02&&t<.036||Math.abs(n+.0725)<.0045&&t>.03&&t<.0465&&o<.03&&o>-.01,W=z<(r?.0013:.0042)||S<1||(s?e[0]*l<.35-.9*Math.max(0,-e[1])||o>.05&&e[1]>-.25:R),K=.0095+.007*a+.006*c+.028*h+.009*f,P=7e-4+2e-4*a+4e-4*h,U=.12+.03*h+.1*f,Q=15-3*a-5.5*h,$=.3+.2*a+.12*h,n0=.7-.12*a;o>.03&&(K=.0065,P=7e-4,U=.09,Q=17,$=.15,n0=.85),K*=.45+.55*T(0,.014,z);let[i0,p0,M0]=V1(t+y[0]*l*K*.6,n+y[1]*K*.6,o),W0=T(-.12,-.15,n*Sn[0]-o*Sn[1]),A0=i===4?T(.03,.055,o):0;i0=X(X(i0,Rn,W0),Ln,A0),p0=X(X(p0,Xt(Rn,.42),W0),Xt(Ln,.5),A0),M0+=(.62-M0)*W0-.07*T(.03,.06,n);let C0=T(.008,.02,n)*T(.066,.05,n)*T(.07,.05,t),h0=Math.exp(-(((t-.021)/.0095)**2)-((n+.028)/.016)**2)*T(-.02,.01,o);if(i0=X(Xt(i0,1-.3*C0),[.72,.47,.24],.5*h0),p0=X(Xt(p0,1-.25*C0),[.3,.16,.07],.5*h0),w){let F0=T(.3,.7,x)*T(.052,.034,m),ft=T(.02,.06,m),z0=T(-.45,-.95,x)*T(.04,.01,m),u0=X(X($1,[.17,.135,.112],ft),[.03,.02,.014],.8*z0);y=X(y,X([.3*l,1,-.1],[.95*l,.4,.2],F0),w),K=.0115+.0155*F0,P=8e-4+2e-4*F0,U=.12+.14*F0,Q=13,$=.35,i0=X(i0,X(u0,Ln,F0),w),p0=X(p0,X(Xt(u0,.34),Xt(Ln,.4),F0),w),M0+=(.55+.15*F0-M0)*w}let tt=r?Math.max(T(.0036,.002,z),.9*T(.005,.002,z)*T(-.009,-.013,p)):T(.0012,4e-4,z);if(s){let F0=i===4?T(-.083,-.092,n):0;K=.0075,P=7e-4,U=.16,Q=9,$=.35,y=o>.055?[.35*l,-1,.1]:[.55*l,-.75,-.6],i0=X([.075,.088,.115],[.5,.5,.5],F0),p0=X([.02,.02,.022],[.09,.095,.11],F0),M0=.45}else if(i===4&&o>.02){let F0=T(-.094,-.086,n)*A0;i0=X(i0,[.26,.28,.32],.8*F0),p0=X(p0,[.05,.055,.065],.8*F0)}return{density:W?0:Q,under:.3,length:K,width:P,lift:U,hang:.06*h,clump:$,flow:y,light:X(i0,[.03,.028,.027],tt),dark:X(p0,[.012,.012,.012],tt),mean:M0,deep:n0,stray:.12+.14*h}}function yr([t,n,o],e,i,l){if(l!==0&&l!==11&&!(l===10&&i===4))return null;let r=t<0?-1:1,s=i===3||i===4,a=s?X1(Math.abs(t),n-je[1],o-je[2],e,i,r,l===11,l===10):Y1(Math.abs(t),n,o,e,i,r),c=d0(t*16+3,n*16,o*10),h=(.5*d0(t*13+7,n*13,o*13)+.35*d0(t*34,n*34+5,o*34))*T(.012,.045,a.length);a.flow=kt(a.flow,e),a.flow=kt(a.flow.map((m,x)=>m+h*(e[(x+1)%3]*a.flow[(x+2)%3]-e[(x+2)%3]*a.flow[(x+1)%3])),e),a.lift*=1+.4*c,a.light=a.light.map(m=>Math.max(m,.001)),a.dark=a.dark.map(m=>Math.max(m,.001));let f=(3.05/(2.8+2.05*e[1]+.55*e[1]*e[1]))**.75;a.light=Xt(a.light,1.08*f*(1+.08*c));let u=T(.7,2.2,Math.log(a.light[1]/a.dark[1]));a.dark=wr(Xt(a.dark,(.92-.42*u-.2*T(.3,.9,e[1]))*f),Xt(a.light,.75),.6*T(.03,.016,a.length)*(s?.15+.7*T(.5,1.3,a.light[1]):.35));let d=Xt(wr(a.dark,a.light,a.mean),.6+.35*T(.03,.016,a.length));return a.skin=[...d,Math.log(a.light[1]/a.dark[1])],a}var Q1=`${bn}${Me}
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
`,Yo={skeleton:mo,neck:2,head:3,jaw:4,tail:15,create(t,n=gr){let o=mn(U1(),yr),e=ve(t,pe(o,yr,n,5),gr),i=mt(t,o,{skin:Q1,coat:!0,hair:e});return i.skeleton(mo),i.hair=e,i},dress(t,n){let o=n?.85:1;t.hair.dim(o),t.material(0,{color:[o,o,o],roughness:1}),t.material(2,{color:[.011,.015,.021],roughness:.7,metalness:.75}),t.material(10,{color:Ke("#0f0c0c"),roughness:.75,metalness:.5}),t.material(11,{color:[o,o,o],roughness:1}),t.material(3,{color:Ke("#b8ac99"),roughness:.6,glow:n?.15:0}),t.material(6,{color:Ke("#1c1a18"),roughness:.35}),t.material(7,{color:Ke("#2a1013"),roughness:.9}),t.material(8,{color:Ke("#c06a80"),roughness:.9}),t.material(9,{color:[1.6*o,1.52*o,1.36*o],roughness:.5})}};var m0=1/2.24,Z0=-.1,Rt=1.45,_r=.42,Z1=0,Er=.24,Pt=-5.4,te=5.4,V0=-5.2,Tt=4.4,q0=240,vt=230,ti=1.3,Hr=3.4,Wt=Rt+.22,Ro=128,Po=384,Ar=256,Fr=768,oi=1/60,Hn=8,Fe=.3,it=.78,_n=H0.length*m0,Ve=Rt-_n-.02,ei=H0.floor*m0,j0={f:[2.05,.05],w:[1.86,-.42],g:[2.02,1.18],c:[2.12,.42]},oe=Rt+.1,Xo={f:m0,w:m0,g:m0,c:.42/.36*m0},Aa={f:1.87*m0,w:.98*m0,g:.98*m0,c:.4*m0},ni={f:"farmer",w:"wolf",g:"goat",c:"cabbage"},St={f:.62,boat:.46,w:.62,g:.52},$e={f:.56,w:.54,g:.45},kr=.65,Ye=.5,ai=.65,si=.5,Pn=.95,zr=.62,ri=.48,ci=2.8,Tr=5,ii={hop:.17,row:.26},Ae=1.4,li=.5,fi=1.5,Cr=.55,hi=.92,Dr=.09,Ir=.43,Lr=.4,ui=.4,di=.45,Br=.36*m0,Sr=H0.floor+.315,ro=2*Math.PI,mi=9500,pi=480,ya=900,ba=30,vi=.8,Rr=[[-.95,-1.15,.13,.4,0],[-.62,-.92,.1,2.1,1],[-1.05,-.62,.085,4,0],[.82,-1.62,.12,1.2,0],[1.02,-1.3,.09,5.1,1],[.6,-1.95,.08,3.3,0],[-.4,-2.2,.1,.9,1],[-.85,-2.5,.08,2.6,0]];function Fa(t){let n=t;return()=>(n=n*16807%2147483647,(n-1)/2147483646)}var On=(t,n,o)=>{let e=Math.min(1,Math.max(0,(o-t)/(n-t)));return e*e*(3-2*e)};function qn(t,n){let o=Math.imul(t,374761393)+Math.imul(n,668265263);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296}function Zo(t,n){let o=Math.floor(t),e=Math.floor(n),i=t-o,l=n-e,r=i*i*(3-2*i),s=l*l*(3-2*l),a=qn(o,e),c=qn(o+1,e),h=qn(o,e+1),f=qn(o+1,e+1);return a+(c-a)*r+(h-a)*s+(a-c-h+f)*r*s}var Xe=t=>.09*Math.sin(.62*t-.48)+.035*Math.sin(1.7*t+1.1);function co(t,n){let o=Math.abs(t-Xe(n)),e=Math.max(0,1-(o/Rt)**2),i=On(Rt,Rt+Er,o),l=.026*(Zo(t*3.1,n*3.1)-.5)+.012*(Zo(t*9.3+4,n*9.3)-.5),r=.04*(Zo(t*.9+7,n*.9)-.5)+.014*(Zo(t*3.7,n*3.7+3)-.5),s=.07*On(Rt+Er,Rt+2.6,o);return Z0-_r*e**1.15+l*e+(Z1-Z0)*i+(r+s)*i}var xo=new Float32Array((q0+1)*(vt+1));for(let t=0;t<=vt;t++)for(let n=0;n<=q0;n++)xo[t*(q0+1)+n]=co(Pt+(te-Pt)*n/q0,V0+(Tt-V0)*t/vt);function po(t,n){let o=Math.min(q0-1e-4,Math.max(0,(t-Pt)/(te-Pt)*q0)),e=Math.min(vt-1e-4,Math.max(0,(n-V0)/(Tt-V0)*vt)),i=Math.floor(o),l=Math.floor(e),r=o-i,s=e-l,a=l*(q0+1)+i;return(xo[a]*(1-r)+xo[a+1]*r)*(1-s)+(xo[a+q0+1]*(1-r)+xo[a+q0+2]*r)*s}function xi(){let t=new Float32Array((q0+1)*(vt+1)*3),n=new Float32Array((q0+1)*(vt+1)*3),o=new Uint16Array(q0*vt*6),e=(te-Pt)/q0,i=(Tt-V0)/vt,l=(s,a)=>xo[Math.min(vt,Math.max(0,a))*(q0+1)+Math.min(q0,Math.max(0,s))];for(let s=0;s<=vt;s++)for(let a=0;a<=q0;a++){let c=s*(q0+1)+a,h=-(l(a+1,s)-l(a-1,s))/(2*e),f=-(l(a,s+1)-l(a,s-1))/(2*i),u=Math.hypot(h,1,f);t[c*3]=Pt+e*a,t[c*3+1]=xo[c],t[c*3+2]=V0+i*s,n[c*3]=h/u,n[c*3+1]=1/u,n[c*3+2]=f/u}let r=0;for(let s=0;s<vt;s++)for(let a=0;a<q0;a++){let c=s*(q0+1)+a;o.set([c,c+q0+1,c+1,c+1,c+q0+1,c+q0+2],r),r+=6}return{positions:t,normals:n,indices:o,extra:null}}function Pr(t,n){let o=[],e=[],i=[];for(let l=0;l<=n;l++)for(let r=0;r<=t;r++)o.push(2*r/t-1,0,2*l/n-1),e.push(0,1,0);for(let l=0;l<n;l++)for(let r=0;r<t;r++){let s=l*(t+1)+r;i.push(s,s+t+1,s+1,s+1,s+t+1,s+t+2)}return{positions:new Float32Array(o),normals:new Float32Array(e),indices:o.length/3>65535?new Uint32Array(i):new Uint16Array(i),extra:null}}function ka(t,n,o,e,i,l){let r=i-o,s=l-e,a=Math.max(0,Math.min(1,((t-o)*r+(n-e)*s)/(r*r+s*s)));return Math.hypot(t-o-a*r,n-e-a*s)}function Ea(t,n,o){let e=Math.sign(t)||1,i=e*oe;return rt.every(l=>Math.hypot(t-e*j0[l][0],n-j0[l][1])>o&&ka(t,n,e*j0[l][0],j0[l][1],i,it)>o*.8)&&ka(t,n,e*j0.f[0],j0.f[1],e*j0.c[0],j0.c[1])>o*.8&&!(Math.abs(n-it)<.6&&Math.abs(t)<oe+.25)}function gi(t,n){let o=Math.sign(t)||1,e=rt.reduce((i,l)=>Math.min(i,Math.hypot(t-o*j0[l][0],n-j0[l][1]),.08+1.3*ka(t,n,o*j0[l][0],j0[l][1],o*oe,it)),Math.hypot(t-o*oe,n-it));return Math.max(0,Math.min(1,1.25-e/.2))}var So=(function(){let n=Fa(7),o=[],e=[],i=[],l=[],r=(a,c,h)=>Xe(c)+a*(Rt+h);for(let a of[-1,1]){for(let c=0,h=0;c<9&&h<600;h++){let f=-2.6+n()*4.6,u=r(a,f,-.06+n()*.14);if(Ea(u,f,.24)){let d=.025+n()*.045;o.push([u,po(u,f)+d*.25,f,d*1.3,d*.8,d,n()*6.3,1]);for(let m=0;m<2;m++){let x=.012+n()*.02,w=u+a*(n()-.4)*.12,g=f+(n()-.5)*.2;o.push([w,po(w,g)+x*.3,g,x*1.3,x*.75,x,n()*6.3,1])}c+=1}}for(let c=0,h=0;c<6&&h<600;h++){let f=a*(Rt+.45+n()*1.6),u=-2.2+n()*3.9;if(Ea(f,u,.32)){let d=.025+n()*.03;o.push([f,po(f,u)-d*.25,u,d*1.3,d*.6,d,n()*6.3,0]),c+=1}}[-2.1,-1.35,-.45,1.75,2.2].forEach(c=>{for(let h=0;h<4;h++){let f=c+(n()-.5)*.22,u=r(a,f,-.02+n()*.09);e.push([u,po(u,f),f,.2+n()*.12,.02+n()*.035,(a<0?1:-1)*Math.PI/2+(n()-.5)*.9])}}),i.push([a*3.2,po(a*3.2,-1.2),-1.2,.3],[a*2.15,po(a*2.15,-2.05),-2.05,.24],[a*3.15,po(a*3.15,1.35),1.35,.27]);for(let c=0,h=0;c<12&&h<900;h++){let[f,u]=[a*(Rt+.45+n()*1.9),-2.4+n()*4.4],d=n()<.45?1:0;if(Ea(f,u,.16)&&!i.some(([m,,x,w])=>Math.hypot(f-m,u-x)<w*1.7)){for(let m=0,x=4+Math.floor(n()*8);m<x;m++){let[w,g]=[n()*ro,.2*n()**.7],[M,y]=[f+Math.sin(w)*g,u+Math.cos(w)*g];l.push([M,po(M,y),y,.045+n()*.03,d])}c+=1}}}let s=[[-3.4,-2.1,2.9,.08,.5],[-1.95,-3.1,2,.06,2.1],[-4.2,-.3,2.5,.1,4.4],[3.05,-2.2,3.1,.07,3.2],[4.1,-.6,2.5,.09,1.3],[2,-3.3,1.9,.05,5.2]].map(([a,c,h,f,u])=>[a,po(a,c),c,h,f,u,1-On(0,Hr,c-V0)]);return{stones:o,cattails:e,bushes:i,flowers:l,grove:s}})();function j2(t){let n=t<520;return{target:[0,.08,.3],points:[[-2.24,Z0,-.7],[2.24,Z0,-.7],[-2.24,Z0,1.42],[2.24,Z0,1.42],[-j0.f[0],Aa.f+.3,j0.f[1]],[j0.f[0],Aa.f+.3,j0.f[1]]],margin:n?.86:.95,azimuth:0,elevation:n?.72:.56,minElevation:.2,sway:n?.05:.1,period:34}}var v0=t=>t.toFixed(5),Ta=`vec2(${v0(2*Wt/Ro)}, ${v0((Tt-V0)/Po)})`,za=8,Or=`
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
`,Ca=`
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);

  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
`,qo=`
uniform sampler2D uGround;

float ground(vec2 p) {
  vec2 uv = (p - vec2(${v0(Pt)}, ${v0(V0)})) / vec2(${v0(te-Pt)}, ${v0(Tt-V0)});

  uv = (uv * vec2(${q0}.0, ${vt}.0) + 0.5) / vec2(${q0+1}.0, ${vt+1}.0);

  return texture(uGround, uv).r;
}

float sheltered(vec2 p) {
  return texture(uGround, (p - vec2(${v0(Pt)}, ${v0(V0)})) / vec2(${v0(te-Pt)}, ${v0(Tt-V0)})).g;
}

vec2 waterUv(vec2 p) {
  return vec2((p.x + ${v0(Wt)}) / ${v0(2*Wt)}, (p.y - ${v0(V0)}) / ${v0(Tt-V0)});
}

float edgeFade(vec2 p) {
  float d = min(min(p.x - ${v0(Pt)}, ${v0(te)} - p.x), ${v0(Tt)} - p.y);

  return smoothstep(0.0, ${v0(ti)}, d) * smoothstep(0.0, ${v0(Hr)}, p.y - ${v0(V0)});
}
`,Ur=`
float meadowSun(vec3 world, vec3 n) {
  vec2 c = abs((uLightViewProj * vec4(world, 1.0)).xy);
  float shade = smoothstep(0.62, 0.95, sheltered(world.xz + uLightDir.xz * 1.5));

  return mix(shadowAt(world, n), shade, smoothstep(0.8, 0.98, max(c.x, c.y)));
}
`,wi=`
uniform sampler2DShadow uShadowMap;

float sunlit(vec3 world) {
  vec3 c = (uLightViewProj * vec4(world, 1.0)).xyz;
  vec3 q = c * 0.5 + vec3(0.5, 0.5, 0.5 - uShadow.y);
  vec2 r = vec2(2.6, 1.1) * uShadow.x;
  float side = max(abs(c.x), abs(c.y));
  float shade = smoothstep(0.62, 0.95, sheltered(world.xz + uLightDir.xz * 1.5));

  if (uShadow.z < 0.5 || side > 0.98) {
    return shade;
  }

  return mix(0.25 * (texture(uShadowMap, vec3(q.xy + r, q.z)) + texture(uShadowMap, vec3(q.xy - r, q.z))
    + texture(uShadowMap, vec3(q.xy + r.yx * vec2(1.0, -1.0), q.z)) + texture(uShadowMap, vec3(q.xy - r.yx * vec2(1.0, -1.0), q.z))),
    shade, smoothstep(0.8, 0.98, side));
}
`,Mi=`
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
`,yi=`
in vec3 vWorld;
in vec3 vNormal;
uniform vec3 uSoil;
uniform vec3 uMud;
uniform vec3 uSand;
uniform vec3 uStone;
uniform vec4 uWorn[12];
${Ca}${vr}
${qo}${Ur}
// Pebbles strewn on the ground, a grid of them: how far p is inside the nearest (1 its middle, 0 its edge, less than 0 outside
// it), its number, its slope.
vec4 pebbles(vec2 p) {
  vec4 best = vec4(-9.0, 0.0, 0.0, 0.0);

  for (int k = 0; k < 9; k++) {
    vec2 c = floor(p) + vec2(k % 3 - 1, k / 3 - 1);
    vec3 own = vec3(hash(c), hash(c + 17.3), hash(c + 41.7));
    vec2 d = p - c - 0.2 - 0.6 * own.xy;
    vec2 way = vec2(cos(own.z * 6.283), sin(own.z * 6.283));
    float size = 0.2 + 0.4 * own.x * own.z + 0.12 * own.y;
    vec2 q = vec2(dot(d, way), 1.4 * dot(d, vec2(-way.y, way.x))) / size;
    float inside = 1.0 - dot(q, q);

    best = inside > best.x ? vec4(inside, own.y, d / size) : best;
  }

  return best;
}

void main() {
  vec3 smoothly = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);
  vec2 p = vWorld.xz;
  float above = vWorld.y - ${v0(Z0)};
  float pixel = max(length(dFdx(p)), length(dFdy(p)));
  float crumbs = noise(p * 24.0) * 0.3 + noise(p * 67.0) * 0.4 + mix(noise(p * 151.0), 0.5, smoothstep(0.2, 0.6, pixel * 151.0)) * 0.3;
  float ragged = 0.03 * (noise(p * 7.0) - 0.5) + 0.03 * (noise(p * 23.0) - 0.5);
  Turf grass = turf(p, sward(p));
  // How bare the ground is.
  float bare = smoothstep(0.2, 0.6, 1.0 - smoothly.y);

  for (int i = 0; i < 12; i++) {
    vec4 w = uWorn[i];

    bare = max(bare, w.w * (1.0 - smoothstep(w.z * 0.35, w.z, length(p - w.xy))));
  }

  bare = max(bare, 1.0 - smoothstep(0.02, 0.085, above + ragged));

  float grown = smoothstep(-0.14, 0.14, grass.light * 0.75 + 0.12 - 1.1 * bare + 0.25 * (crumbs - 0.5));
  // The earth, and the sand and the gravel at the water.
  float beach = 1.0 - smoothstep(0.015, 0.05, above + 0.7 * ragged);
  vec3 earth = mix(mix(uSoil, uMud, 0.35 + 0.4 * noise(p * 5.0)), uSand * vec3(0.8, 0.77, 0.72), beach) * (0.5 + 0.85 * crumbs);
  vec3 n = smoothly;

  if (above < 0.14 && grown < 0.99) {
    // (Gravel finer than the pixels is only its mean.)
    vec4 fine = pebbles(p * 83.0 + 7.0);
    vec4 coarse = pebbles(p * 34.0);
    float strewn = noise(p * 4.3 + 9.0);

    earth *= 1.0 - 0.35 * strewn;

    for (int k = 0; k < 2; k++) {
      vec4 one = k == 0 ? fine : coarse;
      float sharp = pixel * (k == 0 ? 83.0 : 34.0);
      float strong = step(one.y, k == 0 ? 0.45 + 0.5 * strewn : 0.2 + 0.6 * strewn) * (1.0 - 0.75 * smoothstep(0.25, 0.6, sharp));
      float there = strong * smoothstep(-2.0 * sharp, max(0.1, 2.0 * sharp), one.x);
      vec3 rock = mix(uStone, uSand, 0.6 * fract(one.y * 7.3)) * mix(0.4, 1.15, fract(one.y * 13.7));

      // (In the shade at its foot; on it the light changes from side to side.)
      earth *= 1.0 - 0.5 * strong * smoothstep(-1.1, 0.0, one.x);
      earth = mix(earth, rock * (0.8 + 0.4 * crumbs) * mix(0.55, 1.0, smoothstep(0.0, 0.5, one.x)), there);
      n = normalize(n + vec3(one.z, 0.0, one.w) * 1.5 * there);
    }
  }

  float wet = 1.0 - smoothstep(0.004, 0.03, above + 0.3 * ragged);
  Material m;

  m.albedo = mix(earth * mix(1.0, 0.55, wet), grass.albedo, grown);
  m.roughness = mix(mix(0.92, 0.3, wet), 0.8, grown);
  m.metalness = 0.0;
  m.emissive = vec3(0.0);
  m.ao = sheltered(p) * mix(1.0, 0.45 + 0.5 * min(grass.light, 1.0), grown);
  mirrored = mix(0.7, 0.3, grown);
  n = normalize(mix(n, vec3(smoothly.x, 0.0, smoothly.z) + grass.n, grown));
  writeColor(mix(uFog.rgb, shade(m, vWorld, n, v, meadowSun(vWorld, smoothly)), edgeFade(p)), 1.0);
}
`,bi=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aBlade;
layout(location = 4) in vec4 aVary;
uniform float uTime;
uniform float uWind;
uniform float uLean;
${qo}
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
`,Ei=`
in vec3 vWorld;
in vec3 vNormal;
in float vHeight;
flat in float vShade;
uniform vec3 uBase;
uniform vec3 uTip;
uniform vec3 uDry;
${qo}${Ur}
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
  m.ao = mix(0.5, 1.0, vHeight) * sheltered(vWorld.xz);

  float shadow = meadowSun(vWorld, n);
  vec3 color = shade(m, vWorld, n, v, shadow);

  // Light through the blade towards its tip.
  color += m.albedo * max(dot(-v, uLightDir.xyz), 0.0) * vHeight * 0.35 * uLightColor.rgb * uLightDir.w * shadow;
  writeColor(mix(uFog.rgb, color, edgeFade(vWorld.xz)), 1.0);
}
`,Ai=`${Ft}
uniform sampler2D uState;
uniform vec2 uTexel;
uniform float uFlow;
uniform vec4 uSource[${Hn}];
${qo}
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

  for (int i = 0; i < ${Hn}; i++) {
    vec4 s = uSource[i];

    if (s.w != 0.0) {
      vec2 delta = (vUv - s.xy) / uTexel;
      float spot = exp(-dot(delta, delta) / (s.z * s.z));

      next += s.w * spot;
      foam += abs(s.w) * 55.0 * spot;
    }
  }

  vec2 world = vec2(mix(${v0(-Wt)}, ${v0(Wt)}, vUv.x), mix(${v0(V0)}, ${v0(Tt)}, vUv.y));
  float wet = 1.0 - step(${v0(Z0-.003)}, ground(world));

  outColor = vec4(next * wet, now.r * wet, min(foam, 1.0) * wet, 1.0);
}
`,Fi=`
layout(location = 0) in vec3 aPosition;
uniform sampler2D uWaves;
uniform vec2 uTexel;
uniform float uTime;
${qo}
${Or}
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
  vec3 p = vec3(mix(${v0(-Wt)}, ${v0(Wt)}, uv.x), ${v0(Z0)}, mix(${v0(V0)}, ${v0(Tt)}, uv.y));
  float h = texture(uWaves, uv).r * ${v0(Fe)};
  vec2 slope = vec2(texture(uWaves, uv + vec2(uTexel.x, 0.0)).r - texture(uWaves, uv - vec2(uTexel.x, 0.0)).r,
    texture(uWaves, uv + vec2(0.0, uTexel.y)).r - texture(uWaves, uv - vec2(0.0, uTexel.y)).r) * ${v0(Fe)} / (2.0 * ${Ta});

  slope += fineWaves(p.xz, uTime, 1.0);

  vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y));
  vec3 light = -uLightDir.xyz;

  vBefore = bed(p, refract(light, vec3(0.0, 1.0, 0.0), 0.75));
  vAfter = bed(p + vec3(0.0, h, 0.0), refract(light, n, 0.75));
  gl_Position = vec4(waterUv(vAfter.xz) * 2.0 - 1.0, 0.0, 1.0);
}
`,ki=`
in vec3 vBefore;
in vec3 vAfter;
out vec4 outColor;

void main() {
  float before = length(dFdx(vBefore)) * length(dFdy(vBefore));
  float after = length(dFdx(vAfter)) * length(dFdy(vAfter));

  outColor = vec4(clamp(before / max(after, 1e-12), 0.0, ${za.toFixed(1)}) / ${za.toFixed(1)}, 0.0, 0.0, 1.0);
}
`,zi=`
layout(location = 0) in vec3 aPosition;
uniform sampler2D uWaves;
uniform float uHasWaves;
out vec3 vWorld;
out vec2 vUv;

void main() {
  vec2 uv = aPosition.xz * 0.5 + 0.5;
  vec3 world = vec3(mix(${v0(-Wt)}, ${v0(Wt)}, uv.x), ${v0(Z0)}, mix(${v0(V0)}, ${v0(Tt)}, uv.y));

  world.y += texture(uWaves, uv).r * ${v0(Fe)} * uHasWaves;
  vWorld = world;
  vUv = uv;
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,Ti=`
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
${Ca}
${qo}
${Or}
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
    vec2 slope = vec2(r - l, u - d) * ${v0(Fe)} / (2.0 * ${Ta});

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
  float depth = max(${v0(Z0)} - bedPoint.y, 0.0);
  float caustic = uWater.z > 0.5 ? texture(uCaustics, waterUv(bedPoint.xz)).r * ${za.toFixed(1)} : 1.0;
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
`,Ci=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aTag;
layout(location = 3) in vec4 aPad;
layout(location = 4) in float aFlower;
uniform sampler2D uWaves;
uniform float uHasWaves;
uniform vec2 uTexel;
uniform float uTime;
${qo}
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
    * ${v0(Fe)} / (2.0 * ${Ta}) * uHasWaves;
  vec3 n = vec3(c * aNormal.x + s * aNormal.z, aNormal.y, -s * aNormal.x + c * aNormal.z);

  p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  p.y += dot(slope, p.xz);
  n = normalize(n - vec3(slope.x, 0.0, slope.y) * n.y);

  vec3 world = vec3(aPad.x, ${v0(Z0)} + h * ${v0(Fe)} + 0.006, aPad.y) + p;

  vWorld = world;
  vNormal = n;
  vLocal = aPosition.xz;
  vPart = int(aTag.x + 0.5);
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,Di=`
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
`,Ii=`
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
`,Li=`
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
`,qr={prowl:0,lunge:0,jaws:0,shake:0,sniff:0,notice:0,graze:0,low:0,gape:0,tug:0,chew:0,startle:0,away:1,buckle:0,fall:0,slump:0,aside:0,sunk:0,grief:0,aim:0,reach:0,height:0};function Bi(){let t=[-1,0,0,1,0,0,-.8,.34,0,.8,.34,0,-.52,.68,0,.52,.68,0,0,1,0],n=t.map((e,i)=>i%3===2?1:0),o=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6];return{positions:new Float32Array(t),normals:new Float32Array(n),indices:new Uint16Array(o),extra:null}}var Qo=t=>t*t*(3-2*t),vo=t=>Math.min(1,Math.max(0,t));function Si(t,n){let{gl:o}=t,e={w:Yo.create(t,36e3),g:Nt.create(t,36e3),c:rn.create(t)},i=ye.create(t),l=mt(t,ta.mesh()),r=mt(t,ta.lid(),{mask:!0}),s=ds.mesh(),a=[mt(t,s),mt(t,s)],c=mt(t,oa.mesh()),h=Ma.create(t,So,Z0),f=fr(t,{trees:So.grove,bushes:So.bushes}),u=new Float32Array(xo.length*2);xo.forEach((E,F)=>{u[F*2]=E,u[F*2+1]=f.shelter(Pt+(te-Pt)*(F%(q0+1))/q0,V0+(Tt-V0)*Math.floor(F/(q0+1))/vt)});let d=[...Object.values(e),i,l,r,...a,c,h,f],m=t.text.batch(56),x={world:!1,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:.2},w=Object.fromEntries([...rt,"ink"].map(E=>[E,new Float32Array(3)])),g=new Float32Array(4),M=new Float32Array(Hn*4),y=new Float32Array(48),b=new Float32Array(ya*8),D=new Float32Array(Rr.flat()),p=new Float32Array(ba*4),A=Fa(23),C=Object.fromEntries(rt.map(E=>[E,{x:0,y:0,z:0,yaw:0,phase:0,walk:0,sit:0,bend:0,high:0,jump:-1,holding:!1,carried:!1,stoop:null,lift:0,...qr}])),L={f:!1,w:!1,g:!1,c:!1,boat:!1},z={start:-10,x:0,z:0,heading:0,splashed:!0},S={x:1e9,z:1e9},R={},W=n&&n.palette||{},K=n&&n.state||0,P=null,U=null,Q=!1,$=null,n0=null,i0=st(K,"f")?Ve:-Ve,p0=Z0,M0=0,W0=0,A0=0,C0=-10,h0=0,tt=0,F0=3,ft=0,z0=null,u0=null,y0=null,q=!0;t.floor.height=Z0-_r-.6,t.floor.footprint=[0,0,.01,.01],t.floor.contact=0,t.floor.reach=.01,t.floor.pool=.01,t.floor.shadowReach=.01,t.bounds.center=[0,.2,-.3],t.bounds.radius=3.7,t.reflection={height:Z0};let O=(function(){let F=Fa(11),v=[[],[]],I=(_,j,c0,t0,l0,K0=F()*ro,k0=0)=>{v[Math.abs(_-Xe(j))<Rt+.36?0:1].push(_,j,c0,K0,F(),t0,l0,k0)},k=0;for(;k<mi;){let _=(F()-.5)*8.6,j=-4.4+F()*7,c0=co(_,j)-Z0,t0=gi(_,j),l0=vo(1.4*Zo(_*1.3+4,j*1.3)+.7*Zo(_*4.2,j*4.2)-.55);c0<.01+.08*Zo(_*7,j*7)||F()<.45*t0+(c0<.09?.35:0)+(j<-2.6?.4:0)||(I(_,j,(.03+.034*l0+.008*F())*(1-.68*t0),.012+.022*F(),.45+.6*F()),k+=1)}rt.forEach(_=>[-1,1].forEach(j=>{for(let c0=0;c0<90;c0++){let[t0,l0]=[F()*ro,.21*Math.sqrt(F())];I(j*j0[_][0]+Math.sin(t0)*l0,j0[_][1]+Math.cos(t0)*l0,.015+.011*F()+.04*l0,.014,.35+.5*F())}}));let G=[...So.grove,...So.grove,...So.grove,...So.bushes];for(let _=0;_<pi;_++){let[j,,c0,t0]=G[_%G.length],l0=F()*ro,K0=F()**2,k0=t0*(_%G.length<3*So.grove.length?.064+.06*K0:.75+.5*K0);I(j+Math.sin(l0)*k0,c0+Math.cos(l0)*k0,.06+(.08-.05*K0)*F(),.012,.5)}for(k=0;k<ya;){let _=F()<.5?-1:1,j=-2.8+F()*5.4,c0=Xe(j)+_*(Rt-.05+F()**1.5*.17);if(Math.abs(j-it)<.62)continue;let t0=k*8;b[t0]=c0,b[t0+1]=j,b[t0+2]=.1+F()*.15,b[t0+3]=F()*Math.PI,b[t0+4]=F(),b[t0+5]=F(),b[t0+6]=(_<0?1:-1)*Math.PI/2+(F()-.5)*1.3,b[t0+7]=.0028+F()*.0025,k+=1}for(let _=0;_<ba;_++)p[_*4]=(F()-.5)*5.6,p[_*4+1]=-2+F()*3.6,p[_*4+2]=.12+F()*.45,p[_*4+3]=F();return v.map(_=>new Float32Array(_))})(),N=xr(t,{land:`${Ca}${qo}${wi}`,tufts:O});[...rt.flatMap(E=>[-1,1].map(F=>[F*j0[E][0],j0[E][1],.17,.25])),[-oe-.05,it,.26,.6],[oe+.05,it,.26,.6]].forEach((E,F)=>y.set(E,F*4));let e0=(E,F)=>W[E]||F,s0=E=>to(E,[]),U0=(E,F,v)=>E.map((I,k)=>I+(F[k]-I)*v);function $0(){let{colors:E,dark:F}=t,v=k=>s0(k).map((G,_)=>G*(F?[.36,.52,.62][_]:1));R.soil=s0(F?"#3a2b20":"#7a5c3e"),R.mud=s0(F?"#251c15":"#4d3b2b"),R.sand=s0(F?"#5f513d":"#c2a87c"),R.stone=s0(F?"#55524e":"#8e8a84"),R.weed=s0(F?"#16261a":"#3e5a2e"),R.reedBase=v("#3f5426"),R.reedTip=v("#97a35c"),R.reedDry=v("#c9b46a"),R.scatter=s0(F?"#0d2b2c":"#2f6058"),R.absorb=[1.55,.62,.72],R.foam=F?[.5,.56,.62]:[.95,.97,1],R.pad=F?[.0351,.1584,.0414]:[.0671,.239,.0328],R.petal=s0(F?"#f1dbe6":"#fff0f5").map(k=>k*(F?.8:1)),R.heart=s0("#f3c63c"),R.red=s0(E.red),R.warm=s0(E.yellow),R.ink=s0(F?E.text:E.ink),R.item=Object.fromEntries(rt.map(k=>[k,s0(e0(k,"#888888"))])),Yo.dress(e.w,F),Nt.dress(e.g,F,Q),rn.dress(e.c,F),ye.dress(i,F,U0([.42,.08,.02],R.item.f,.35)),l.material(0,{color:s0(e0("boat",F?"#d98a12":"#9a4a12")),roughness:.42,detail:[2,14,5e-4,0]}),l.material(1,{color:s0(F?"#8a613d":"#b58552"),roughness:.75,detail:[2,14,5e-4,0]}),l.material(2,{color:s0(F?"#7a5636":"#a87a4b"),roughness:.8,detail:[2,9,6e-4,1]}),l.material(3,{color:s0("#4a3222"),roughness:.55,detail:[2,30,4e-4,2]}),l.material(4,{color:s0("#3a3a3c"),roughness:.35,metalness:1}),a.forEach(k=>{k.material(0,{color:s0(F?"#a98458":"#cfa877"),roughness:.6,detail:[2,10,4e-4,2]}),k.material(1,{color:s0("#3b2a1d"),roughness:.5,detail:[6,40,8e-4,0]})}),c.material(0,{color:s0("#4b6a5c"),roughness:.3,metalness:.3}),c.material(1,{color:s0("#e3e8e6"),roughness:.22,metalness:.6}),c.material(2,{color:s0("#d27a40"),roughness:.5,translucency:.5}),c.material(3,{color:s0("#101012"),roughness:.1}),Ma.dress(h,F),f.dress(F),N.dress(F);let I=F?[.05,.08,.16]:[0,0,0];d.forEach(k=>k.rim.set(I)),e.c.rim.fill(0),Ze(F?E.surface:E.surface2,x.halo),x.halo[3]=.92,rt.forEach(k=>Ze(e0(k,"#888888"),w[k])),Ze(F?E.text:E.ink,w.ink),t.fog=F?.02:0,q=!0}function b0(){((F,v,I)=>I.forEach((k,G)=>{let[_,j,c0,t0,l0,K0]=v[k];F.joint(G+1,_,j,c0,t0,l0,K0,0)}))(c,oa.joints,["tail"])}let r0=(E,F)=>[F*j0[E][0],j0[E][1]],x0=E=>E<0?1.2:-1.2,R0=()=>p0+ei,P0=E=>E*Math.PI/2,ot=E=>E-ro*Math.round(E/ro);function ht(E){if(!P)return(st(K,"f")?1:-1)*Ve;let F=vo((E-P.rowStart)/(P.rowEnd-P.rowStart)),v=.016*Math.sin(Math.PI*F)*Math.sin(Tr*(E-P.rowStart));return P.from*Ve+(P.to-P.from)*Ve*vo(Qo(F)+v)}function Kt(E,F,v){let I=E,k=-E,G=F.find(o0=>o0!=="f")||null,_=G&&G!=="c"?G:null,j=G==="c",c0={},t0={},l0={},K0=[],k0=o0=>({ground:o0}),Z=o0=>({boat:o0}),g0=o0=>k0([o0*oe,it]),a0=(o0,E0,Y0,Ho={})=>{let Oo=t0[o0]||0,Uo={t0:Oo,t1:Oo+Y0,kind:E0,phase:l0[o0]||0,...Ho};return(c0[o0]=c0[o0]||[]).push(Uo),t0[o0]=Uo.t1,Uo},S0=(o0,E0)=>o0.ground?Math.hypot(E0.ground[0]-o0.ground[0],E0.ground[1]-o0.ground[1]):Math.abs(E0.boat-o0.boat)*m0,I0=(o0,E0,Y0,Ho,Oo)=>{let Uo=S0(E0,Y0),ec=a0(o0,"walk",Math.max(.3,Uo/Ho),{from:E0,to:Y0,distance:Uo,...Oo});return l0[o0]=(l0[o0]||0)+Uo,ec},gt=(o0,E0)=>Math.atan2(E0[0]-o0[0],E0[1]-o0[1]),ut=(o0,E0)=>{let Y0=Math.hypot(E0[0]-o0[0],E0[1]-o0[1])||1;return[o0[0]+(E0[0]-o0[0])/Y0*Br,o0[1]+(E0[1]-o0[1])/Y0*Br]},at=I*N0.seat,wt=I*(N0.seat+.12),dt=I*.12;if(v){let{hop:o0,row:E0}=ii;return F.forEach(Y0=>{let Ho=Y0==="f"?at:Y0==="c"?-I*N0.cabbage:-I*N0.cargo,Oo=P0(Y0==="f"?I:-I);a0(Y0,"hop",o0,{from:k0(r0(Y0,I)),to:Z(Ho),yaw:Oo}),a0(Y0,"ride",E0,{at:Z(Ho),yaw:Oo,seated:Y0==="f"}),a0(Y0,"hop",o0,{from:Z(Ho),to:k0(r0(Y0,k)),yaw:x0(k)})}),{plan:c0,rowStart:o0,rowEnd:o0+E0,arrives:2*o0+E0,end:2*o0+E0,landings:[o0,o0+E0],from:E}}let bt=r0("f",I);if(_){I0(_,k0(r0(_,I)),g0(I),St[_]);let o0=a0(_,"jump",zr,{from:g0(I),to:Z(I*.22)});a0(_,"jump",ri,{from:Z(I*.22),to:Z(-I*N0.cargo)}),K0.push(o0.t1,t0[_]);let E0=o0.t1-S0(k0(bt),g0(I))/St.f;E0>0&&a0("f","wait",E0,{at:k0(bt),yaw:x0(I)})}else if(j){let o0=r0("c",I),E0=ut(o0,bt);I0("f",k0(bt),k0(E0),St.f),a0("f","bend",Pn,{at:k0(E0),yaw:gt(E0,o0),act:"lift",spot:k0(o0)}),bt=E0}I0("f",k0(bt),g0(I),St.f,{holding:j});let ae=a0("f","step",kr,{from:g0(I),to:Z(I*N0.near),holding:j,distance:$e.f/2});l0.f+=$e.f/2,K0.push(ae.t1),j?(I0("f",Z(I*N0.near),Z(dt),St.boat,{holding:j}),a0("f","bend",Pn,{at:Z(dt),yaw:P0(-I),act:"set",spot:Z(-I*N0.cabbage)}),a0("f","turn",Ye,{at:Z(dt),from:P0(-I),to:P0(I)}),I0("f",Z(dt),Z(wt),St.boat)):(I0("f",Z(I*N0.near),Z(wt),St.boat),a0("f","turn",Ye,{at:Z(wt),from:P0(-I),to:P0(I)})),a0("f","sit",ai,{from:Z(wt),to:Z(at),yaw:P0(I)});let Te=t0.f+.45,_a=Te+ci,Un=_a+.05;if(a0("f","ride",Un-t0.f,{at:Z(at),yaw:P0(I),seated:!0}),_){a0(_,"ride",Un-t0[_],{at:Z(-I*N0.cargo),yaw:P0(-I)});let o0=a0(_,"jump",zr,{from:Z(-I*N0.cargo),to:g0(k)});K0.push(o0.t0),I0(_,g0(k),k0(r0(_,k)),St[_]),a0(_,"turn",Ye*.6,{at:k0(r0(_,k)),from:gt(g0(k).ground,r0(_,k)),to:x0(k)})}a0("f","stand",si,{from:Z(at),to:Z(wt),yaw:P0(I)}),a0("f","turn",Ye,{at:Z(wt),from:P0(I),to:P0(-I)}),j?(I0("f",Z(wt),Z(dt),St.boat),a0("f","bend",Pn,{at:Z(dt),yaw:P0(-I),act:"lift",spot:Z(-I*N0.cabbage)}),I0("f",Z(dt),Z(-I*N0.near),St.boat,{holding:j})):I0("f",Z(wt),Z(-I*N0.near),St.boat);let oc=a0("f","step",kr,{from:Z(-I*N0.near),to:g0(k),holding:j,distance:$e.f/2}),Ce=g0(k).ground;if(l0.f+=$e.f/2,K0.push(oc.t0),j){let o0=r0("c",k),E0=ut(o0,Ce);I0("f",k0(Ce),k0(E0),St.f,{holding:j}),a0("f","bend",Pn,{at:k0(E0),yaw:gt(E0,o0),act:"set",spot:k0(o0)}),Ce=E0}if(I0("f",k0(Ce),k0(r0("f",k)),St.f),a0("f","turn",Ye*.6,{at:k0(r0("f",k)),from:gt(Ce,r0("f",k)),to:x0(k)}),j){let o0=c0.f.filter(Y0=>Y0.kind==="bend").map(Y0=>(Y0.t0+Y0.t1)/2),E0=[k0(r0("c",I)),Z(-I*N0.cabbage),k0(r0("c",k))];c0.c=[{t0:0,t1:o0[0],kind:"rest",at:E0[0]},{t0:o0[0],t1:o0[1],kind:"carried"},{t0:o0[1],t1:o0[2],kind:"rest",at:E0[1]},{t0:o0[2],t1:o0[3],kind:"carried"},{t0:o0[3],t1:o0[3]+.01,kind:"rest",at:E0[2]}]}return{plan:c0,rowStart:Te,rowEnd:_a,arrives:t0.f,end:Math.max(...Object.values(t0),Un+1),landings:K0,from:E}}let T0=new Float32Array(3),D0=new Float32Array(3);function xt(E,F,v){return E.ground?(v[0]=E.ground[0],v[2]=E.ground[1],v[1]=co(v[0],v[2])):(v[0]=ht(F)+E.boat*m0,v[1]=R0(),v[2]=it),v}let qt=E=>Math.max(0,1-Math.min(Math.abs(E-N0.seat),Math.abs(E+N0.seat))/.3);function ee(E,F){let v=C[E],I=P.plan[E],k=I[I.length-1];for(let j=0;j<I.length;j++)if(F<I[j].t1){k=I[j];break}let G=vo((F-k.t0)/Math.max(1e-6,k.t1-k.t0)),_=(j,c0)=>(k.phase+j)/$e[E]*ro+(c0||0);if(ne(v),F>=k.t1&&k===I[I.length-1]&&k.kind!=="ride"){let[j,c0]=r0(E,P.to);v.x=j,v.z=c0,v.y=co(j,c0),v.yaw=E==="c"?v.yaw:x0(P.to);return}switch(k.kind){case"wait":case"rest":case"ride":case"turn":case"bend":{xt(k.at,F,T0),v.x=T0[0],v.y=T0[1],v.z=T0[2],k.kind==="turn"?(v.yaw=k.from+ot(k.to-k.from)*Qo(G),v.walk=.35*Math.sin(Math.PI*G),v.phase=_(0,Math.PI*G)):k.yaw!==void 0&&(v.yaw=k.yaw),k.kind==="ride"&&(v.sit=k.seated?1:0),k.kind==="bend"&&(v.bend=Math.sin(Math.PI*G),v.stoop=k,v.holding=k.act==="lift"?G>=.5:G<.5);break}case"walk":case"step":{xt(k.from,F,T0),xt(k.to,F,D0),v.x=T0[0]+(D0[0]-T0[0])*G,v.z=T0[2]+(D0[2]-T0[2])*G,v.y=k.kind==="step"?T0[1]+(D0[1]-T0[1])*On(.25,.85,G):k.from.ground?co(v.x,v.z):R0(),v.yaw=Math.atan2(D0[0]-T0[0],D0[2]-T0[2]),v.walk=k.kind==="step"?1:Math.min(1,(F-k.t0)/.25,(k.t1-F)/.25,1),v.phase=_(k.distance*G),v.holding=!!k.holding,k.from.boat!==void 0&&k.to.boat!==void 0&&(v.high=qt(k.from.boat+(k.to.boat-k.from.boat)*G));break}case"jump":case"hop":{xt(k.from,F,T0),xt(k.to,F,D0);let j=Cn(G),c0=Math.hypot(D0[0]-T0[0],D0[2]-T0[2]),t0=k.kind==="hop"?Qo(G):j.flight;v.x=T0[0]+(D0[0]-T0[0])*t0,v.z=T0[2]+(D0[2]-T0[2])*t0,v.y=T0[1]+(D0[1]-T0[1])*t0+(.06+.12*c0)*(k.kind==="hop"?Math.sin(Math.PI*G):j.height),v.yaw=c0>.01&&k.kind==="jump"?Math.atan2(D0[0]-T0[0],D0[2]-T0[2]):k.yaw??v.yaw,v.jump=k.kind==="jump"?G:-1,E==="f"&&(v.sit=k.to.boat!==void 0?G:1-G);break}default:v.carried=!0}}function ne(E){E.walk=0,E.sit=0,E.bend=0,E.high=0,E.jump=-1,E.holding=!1,E.carried=!1,E.stoop=null,Object.assign(E,qr)}function Qt(E,F,v,I){for(let k=0;k<Hn;k++)if(M[k*4+3]===0){M[k*4]=(E+Wt)/(2*Wt),M[k*4+1]=(F-V0)/(Tt-V0),M[k*4+2]=v,M[k*4+3]=I,ft=1;return}}function Qe(){let E=t.still,F=P?P.u:0;p0=Z0+(E?0:.004*Math.sin(h0*1.7)+.002*Math.sin(h0*3.1+1)),i0=ht(F),M0=P&&F>P.rowStart&&F<P.rowEnd?1:0,W0=P?Qo(vo(Math.min((F-P.rowStart+.45)/.45,(P.rowEnd+.4-F)/.4))):0,A0=P?Tr*Math.max(0,Math.min(F,P.rowEnd)-P.rowStart)+Math.PI/2:Math.PI/2;for(let v=0;v<rt.length;v++){let I=rt[v],k=C[I];if(P&&P.plan[I])ee(I,F);else{let G=st(K,I)?1:-1,[_,j]=r0(I,G);ne(k),k.x=_,k.z=j,k.y=co(_,j),k.yaw=x0(G)}if(U&&U.there.includes(I)&&(U.plan.pose(I,Math.max(0,U.u),k),k.x+=k.aside*Math.cos(k.yaw)*m0,k.z-=k.aside*Math.sin(k.yaw)*m0,k.y=co(k.x,k.z)),$&&I!=="c"){let G=vo(((h0-$.start)/Ae-v*.1)/.5);G>0&&G<1&&(k.y+=(I==="f"?.05:.1)*Cn(G).height,k.jump=G)}}if(P&&!E)for(let v=0;v<P.landings.length;v++)F>=P.landings[v]&&!P.splashed[v]&&(P.splashed[v]=!0,C0=h0,Qt(i0,it,3.4,-.012));U&&(U.eaten=U.plan.eaten(U.u),!U.seen&&!E&&(!P||P.u>=P.arrives)&&(U.seen=U.u),C.f.grief=P&&P.u<P.arrives?0:Qo(vo((U.u-Math.max(U.plan.told,U.seen))/.6))),P&&(P.rate>0?F>=P.end:F<=0)&&(P=null,K===Wn&&!E&&($={start:h0})),go(),Kr(),jr()}let Zt=new Float32Array(6),J0=new Float32Array(3);function B0(E,F,v,I,k=0){let G=C.f,_=Math.cos(G.yaw),j=Math.sin(G.yaw);return I[k]=G.x+(_*E+j*v)*m0,I[k+1]=G.y+G.lift+F*m0,I[k+2]=G.z+(-j*E+_*v)*m0,I}function nt(E,F,v){let I=C.f,k=Math.cos(I.yaw),G=Math.sin(I.yaw),_=(E-I.x)/m0,j=(v-I.z)/m0;return[k*_-G*j,(F-I.y-I.lift)/m0,G*_+k*j]}function go(){let E=t.still?0:h0,F=$?Math.min(1,(h0-$.start)/.3)*(1-Math.max(0,(h0-$.start-Ae+.4)/.4)):0;Gr(),["w","g"].forEach(v=>ke(v,E)),ze(E,F),Nr(),Wr(E),rt.forEach(v=>{(v==="f"?i:e[v]).glow(n0===v?t.dark?.2:.08:0)})}let _t=(E,F)=>Math.max(-1.2,Math.min(1.2,ot(Math.atan2(F.x-E.x,F.z-E.z)-E.yaw)));function ke(E,F){let v=C[E],I=e[E],k=v.walk,G=v.phase/ro,_=v.jump>=0?Cn(v.jump):null,j=E==="w",c0=(_?_.crouch:0)+.45*v.prowl+.35*v.lunge+.8*v.buckle,t0=v.slump,l0=1-t0,K0=S0=>-v.away*t0*(S0===v.away?.3:.1);[[0,9,10,13,1],[.5,11,12,14,-1]].forEach(([S0,I0,gt,ut,at])=>{let[wt,dt]=xa(G+S0),bt=-.3*wt*k-.35*c0+.34*v.lunge,ae=.5*dt*k+.6*c0-.12*v.lunge,Te=-.8*dt*k-.6*c0;_&&(bt+=.6*_.push-.4*_.tuck*(1-_.push),ae+=-.35*_.push+.45*_.tuck,Te+=.45*_.push-.55*_.tuck),I.pose(I0,bt*l0+(at>0?.05:.2)*t0,0,K0(at)),I.pose(gt,ae*l0+.12*t0,0,0),I.pose(ut,Te*l0-.1*t0,0,0)}),[[.25,5,6,1],[.75,7,8,-1]].forEach(([S0,I0,gt,ut])=>{let[at,wt]=xa(G+S0),dt=-.32*at*k-.15*c0+(ut>0?-.35:.34)*v.lunge-.22*v.graze*v.low,bt=.95*wt*k+.5*c0+(ut>0?.2:0)*v.lunge+.34*v.graze*v.low;_&&(dt+=-.55*_.tuck*(1-_.land)-.35*_.land,bt+=1.5*_.tuck*(1-_.land)),I.pose(I0,dt*l0+(ut>0?-.12:-.3)*t0,0,K0(ut)),I.pose(gt,bt*l0+(ut>0?.3:.12)*t0,0,0)});let k0=(_?-.28*_.push+.22*_.land:0)+.06*v.lunge+.12*v.graze*v.low,Z=-.09*c0*l0-.006*k*Math.abs(Math.cos(2*ro*G))-.03*v.graze*v.low;I.pose(1,k0,0,v.fall),v.lift=(Z+v.sunk)*m0,I.place(v.x,v.y+v.lift,v.z,v.yaw),I.scale(Xo[E],Xo[E],Xo[E]);let g0=.05*k*Math.sin(2*ro*G)*(1-.6*v.prowl),a0=(1-k)*(1-v.lunge)*(1-v.notice)*(1-v.prowl)*(_?0:1);if(j){let S0=(.3*Math.sin(F*.31)+.85*-Math.sign(Math.sin(v.yaw))*Qo(vo(2.2*Math.sin(F*.19+.9)-.9)))*a0*(1-v.sniff),I0=_t(v,C.g)*Math.max(v.notice,.8*v.prowl*(1-v.lunge)),gt=(.24+.05*Math.sin(F*9)*(1-.6*k))*(1-.85*Math.max(v.prowl,v.notice))*(1-.6*v.sniff);I.pose(Yo.neck,.05*Math.sin(F*.7)*a0+.34*v.prowl+.12*v.lunge+.85*v.sniff+g0-(_?.2*_.push:0),.4*S0+.45*I0+.16*v.shake*Math.sin(v.phase+(U?U.u:0)*30),.1*v.shake*Math.sin((U?U.u:0)*30)),I.pose(Yo.head,.16-.26*v.prowl-.1*v.lunge+.2*v.sniff+.02*Math.sin(F*.9),.6*S0+.5*I0,.04*Math.sin(F*.43)*a0),I.pose(Yo.jaw,Math.max(.02,gt+v.jaws),0,0),I.pose(Yo.tail,.12+.15*k+.1*v.prowl+(_?.5*_.push:0),Math.sin(F*($?15:3))*($?.5:.16)*(1-.5*k)*(1-v.prowl),0)}else{let S0=Math.max(v.chew,(1-k)*(1-v.graze)*(1-v.startle)*l0),I0=.36*Math.sin(F*.23+1)*a0*(1-v.graze)+.42*v.startle*_t(v,C.w),gt=Math.max(0,Math.sin(F*.83+2))**6*Math.sin(F*24),ut=.05*Math.sin(F*.5)*a0+g0-(_?.25*_.push:0)-.22*v.startle+.3*v.buckle,at=.03*Math.sin(F*.37+2)*a0+.12*v.startle;if(v.graze>0){let wt=v.height/m0-Z-Cr,dt=v.reach/m0,[bt,ae]=Xs(wt*Math.cos(k0)+dt*Math.sin(k0)+Cr-Nt.root[0],dt*Math.cos(k0)-wt*Math.sin(k0)-Nt.root[1],Nt.poll,Nt.mouth);ut+=(bt-.06*v.tug-ut)*v.graze,at+=(ae-.12*v.tug-at)*v.graze}I.pose(Nt.neck,ut*l0+.1*t0,(.45*I0+.4*v.aim*v.graze)*l0-v.away*.22*t0,0),I.pose(Nt.head,at*l0+.12*t0,(.55*I0+.6*v.aim*v.graze+.1*v.tug*Math.sin(v.low*40))*l0-v.away*.16*t0,.05*Math.sin(F*.41)*a0),I.pose(Nt.jaw,(.01+.07*Math.max(0,Math.sin(F*(v.chew?11:5.2)))*S0+.34*v.gape+.2*v.startle)*l0+.05*t0,.05*Math.sin(F*(v.chew?5.5:2.6))*S0,0),I.pose(Nt.tail,(.12+.2*Math.abs(gt)+($?.6:0)+.3*v.startle)*l0-.5*t0,.45*gt*l0,0),Q!==v.slump>.5&&(Q=!Q,Nt.dress(I,t.dark,Q))}}function ze(E,F){let v=C.f,I=tr(v.phase,v.walk,v.high),k=Qs(-(ui-Dr),di,Ir,Lr),G=(1-v.walk)*(1-v.sit)*(1-v.bend)*(1-F),_=.045*G,j=I.legs.map((Z,g0)=>{let a0=Z.hip-1.25*v.bend-.13*g0*G,S0=Z.knee+2*v.bend+.24*g0*G;return a0+=(k[0]-a0)*v.sit,S0+=(k[1]-S0)*v.sit,[a0,S0,-(a0+S0)+Z.foot*(1-v.sit)*(1-v.bend)]}),c0=Math.min(...j.map(([Z,g0])=>Zs(Z,g0,Ir,Lr)[0])),t0=F?.05*Math.max(0,Math.sin(E*9)):0,l0=v.sit*W0,K0=M0?(1-Math.sin(A0))/2:.4;v.lift=(-(hi-Dr)-c0)*m0+t0,i.place(v.x,v.y+v.lift,v.z,v.yaw),i.scale(m0,m0,m0),i.pose(1,0,I.twist,_),i.pose(2,.04*v.walk+(v.holding?.07:0)+.62*v.bend+.2*Math.sin(Math.PI*v.sit)*(1-l0)+(.28-.55*K0)*l0,-.8*I.twist,-1.5*_),i.pose(3,.3*v.bend-.1*l0+.16*v.grief,.22*Math.sin(E*.45)*(1-v.walk)*(1-l0)*(1-v.bend)*(1-v.grief)+.2*Math.sin(E*2.6)*v.grief,.8*_),[[8,9,12,1],[10,11,13,-1]].forEach(([Z,g0,a0,S0],I0)=>{i.pose(Z,j[I0][0],0,.05*S0*v.sit-_-.05*I0*G),i.pose(g0,j[I0][1],0,0),i.pose(a0,j[I0][2],0,0)});let k0=.04*Math.sin(E*1.3);if([[4,5,14,1],[6,7,15,-1]].forEach(([Z,g0,a0,S0],I0)=>{let gt=I.arms[I0]+k0*S0,ut=-.3*S0,at=v.sit*(1-l0);i.pose(Z,F?-2.6*F:gt*(1-at)-.5*at,0,F?0:ut+.08*S0*at),i.pose(g0,F?-.2:-(.2+I.elbows[I0]*v.walk)*(1-at)-.95*at,0,0),i.pose(a0,0,0,0)}),l0>0)for(let Z=0;Z<2;Z++){let g0=Z===0?1:-1,a0=B0(.3*g0,.9,.3,J0),S0=nt(a0[0]+(Zt[Z*3]-a0[0])*l0,a0[1]+(Zt[Z*3+1]-a0[1])*l0,a0[2]+(Zt[Z*3+2]-a0[2])*l0);Tn(i,_o[Z],ye.arm,g0,S0,[g0,-.5,-.6],1.2*g0)}else if(v.grief>0)for(let Z=0;Z<2;Z++){let g0=Z===0?1:-1,a0=[.3+(.115-.3)*v.grief,.92+(1.6-.92)*v.grief,.12+.24*Math.sin(Math.PI*v.grief)-.03*v.grief];Tn(i,_o[Z],ye.arm,g0,[a0[0]*g0,a0[1],a0[2]],[g0,-.6,.35],0)}else if(v.holding||v.stoop){let Z=Da();for(let g0=0;g0<2;g0++){let a0=g0===0?1:-1;Tn(i,_o[g0],ye.arm,a0,[Z[0]+.2*a0,Z[1]+.12,Z[2]],[a0,-1,-.4],0)}}}let _o=[{parent:2,upper:4,lower:5},{parent:2,upper:6,lower:7}];function Da(){let E=C.f,F=[0,.86,.33];if(!E.stoop)return F;xt(E.stoop.spot,P?P.u:0,T0);let v=nt(T0[0],T0[1],T0[2]);return F.map((I,k)=>I+(v[k]-I)*E.bend)}function Nr(){let E=C.c,F=C.f;if(E.carried||F.stoop&&F.holding){let k=Da();B0(k[0],k[1],k[2],J0),E.x=J0[0],E.y=J0[1],E.z=J0[2],E.yaw=F.yaw}E.lift=0,e.c.place(E.x,E.y,E.z,E.yaw),e.c.scale(Xo.c,Xo.c,Xo.c);let v=U?U.plan.from-E.yaw:0,I=U&&U.eaten?.09*C.g.tug:0;e.c.bite(U?U.eaten:0,v),e.c.pose(1,I*Math.cos(v),0,-I*Math.sin(v))}function Gr(){let E=P?P.from:st(K,"f")?1:-1,F=M0?Qo(vo((-Math.cos(A0)+.25)/.7)):0,v=.38*Math.sin(A0),I=W0;a.forEach((k,G)=>{let _=G===0?1:-1,[j,c0,t0]=hn(_,E),l0=j*I,K0=Sr+(c0-Sr)*I,k0=_*.12+(t0-_*.12)*I,Z=_>0?Math.PI/2:-Math.PI/2,g0=Z+ot((_>0?-E*v:Math.PI+E*v)-Z)*I,a0=(.08+.17*F)*I,S0=Math.cos(g0),I0=Math.sin(g0);k.place(i0+l0*m0,p0+K0*m0,it+k0*m0,g0),k.scale(m0,m0,m0),k.tilt(a0,0),Zt[G*3]=i0+l0*m0+I0*-.66*Math.cos(a0)*m0,Zt[G*3+1]=p0+K0*m0+.66*Math.sin(a0)*m0,Zt[G*3+2]=it+k0*m0+S0*-.66*Math.cos(a0)*m0})}function Wr(E){let F=h0-C0,v=F<1.6?.07*Math.exp(-2.8*F)*Math.sin(F*9):0,I=t.still?0:1,k=I*(.015*Math.sin(E*1.3)+v*.4),G=I*(.006*Math.sin(E*.9+1)+.01*Math.cos(A0)*M0+v*.6);l.place(i0,p0,it,0),l.scale(m0,m0,m0),l.tilt(k,G),l.glow(n0==="boat"?t.dark?.16:.07:0),r.place(i0,p0,it,0),r.scale(m0,m0,m0),r.tilt(k,G)}function Kr(){let E=(h0-z.start)/vi;if(E>=0&&E<1){let F=.34*E;c.show(!0),c.place(z.x+Math.sin(z.heading)*F,Z0-.035+1.08*E*(1-E),z.z+Math.cos(z.heading)*F,z.heading),c.tilt(-1.05+2.1*E,0),c.scale(1.3,1.3,1.3),c.angle(1,.45*Math.sin(h0*28));return}c.show(!1),z.splashed||(z.splashed=!0,Qt(z.x+Math.sin(z.heading)*.34,z.z+Math.cos(z.heading)*.34,2.4,-.016))}function Jr(){z.start=h0,z.x=Xe(-1.4)+(A()-.5)*1.6,z.z=-2.3+A()*1.6,z.heading=A()*2*Math.PI,z.splashed=!1,Qt(z.x,z.z,1.6,-.01),F0=h0+5+5*A()}function jr(){if($&&h0-$.start<Ae){let E=Math.sin(Math.PI*((h0-$.start)/Ae));t.light(0,j0.f[0],1,.4,3,R.warm[0]*2.5*E,R.warm[1]*2.5*E,R.warm[2]*2.5*E),t.lightCount=1}else t.lightCount=0}function Vr(){let E=t.ratio,F=t.width>=520;m.clear();for(let v=0;v<rt.length;v++){let I=rt[v],k=C[I],G=k.y+(k.fall?0:k.lift)+Aa[I]*(1-.62*k.slump)*(1-.6*(I==="c"&&U?U.eaten/eo:0))+.05;m.text(I,k.x,G,k.z,17*E,w[I],.5,F?.95:.2,1),F&&m.text(ni[I],k.x,G,k.z,11*E,w.ink,.5,.15,.9)}m.text("left bank",-1.8,co(-1.8,1.45),1.45,12*E,w.ink,.5,-.36,.7),m.text("right bank",1.8,co(1.8,1.45),1.45,12*E,w.ink,.5,-.36,.7)}function Ia(E,F,v,I,k,G){let _=E[0]-v,j=E[1]-I,c0=E[2]-k,t0=_*F[0]+j*F[1]+c0*F[2],l0=t0*t0-(_*_+j*j+c0*c0-G*G),K0=l0>=0?-t0-Math.sqrt(l0):-1;return K0>0?K0:1/0}let $r={f:[.42,.3],w:[.22,.3],g:[.22,.32],c:[.07,.14]};function La(E,F){let v=1/0,I=null;for(let k=-1;k<=1;k++){let G=Ia(E,F,i0+k*_n*.6,Z0+.03,it,.3);G<v&&(v=G,I="boat")}for(let k=0;k<rt.length;k++){let G=rt[k],_=C[G],[j,c0]=$r[G],t0=Ia(E,F,_.x,_.y+_.lift+j,_.z,c0);t0<v&&(v=t0,I=G)}return I}function Ba(E,F,v){if(F[1]>=-1e-4)return!1;let I=(Z0-E[1])/F[1],k=E[0]+F[0]*I,G=E[2]+F[2]*I;return Math.abs(k)>Wt||G<V0+.3||G>Tt-.3||co(k,G)>Z0-.01?!1:(v[0]=k,v[1]=G,!0)}function Sa(){rt.forEach(E=>{L[E]=!1}),Va(K).forEach(E=>{L[E.cargo||"f"]=!0}),L.boat=L.f}let Ra=E=>!!E&&!P&&L[E];function Yr(E){let F=st(K,"f")?-1:1,v=["w","g","c"].filter(k=>st(K,k)!==st(K,"f"));U={plan:Qa(F,Object.fromEntries(v.map(k=>[k,r0(k,F)])),x0(F),rn.bites.map(k=>k.map(G=>G*Xo.c))),there:v,u:-E,told:!1,eaten:0,seen:0,state:K}}function Xr(E,F,v,I){if(E===K)return;let k=K,G=rt.filter(t0=>st(k,t0)!==st(E,t0)),_=st(v?E:k,"f")?1:-1,j=!I&&G.includes("f")&&G.length<=2&&G.every(t0=>st(k,t0)===st(k,"f")),c0=v&&P&&P.rate>0?P:null;if($=null,K=E,Sa(),j&&!t.still&&v)P=c0||{from:_,to:-_,...Kt(_,G,!1)},P.u=c0?P.u:P.end,P.rate=-Math.max(3,P.u/fi),P.splashed=P.landings.map(()=>!0),U=null;else{let t0=j&&!t.still?Kt(_,G,F):null;P=t0&&{from:_,to:-_,...t0,u:0,rate:1,splashed:t0.landings.map(()=>!1)},U=null,Kn(K).length?(Yr(P?P.rowStart+li:0),t.still&&(U.u=U.plan.end)):!P&&!I&&E===Wn&&!t.still&&($={start:h0})}q=!0}function Qr(){if(!t.caps.floatTargets)return null;let E=()=>Ct(o,{width:Ro,height:Po,internalFormat:o.RGBA16F,format:o.RGBA,type:o.HALF_FLOAT}),F=[E(),E()],v=F.map(I=>wo(o,I));return v.some(I=>!I)?(o.bindFramebuffer(o.FRAMEBUFFER,null),null):(v.forEach(I=>{o.bindFramebuffer(o.FRAMEBUFFER,I),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT)}),o.bindFramebuffer(o.FRAMEBUFFER,null),{textures:F,framebuffers:v,current:0,program:Jt(o,No,Ai,{uState:9,uGround:8}),ready:!1,vao:o.createVertexArray()})}function Zr(){let E=Ct(o,{width:Ar,height:Fr,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE}),F=wo(o,E);return o.bindFramebuffer(o.FRAMEBUFFER,null),F?{texture:E,framebuffer:F,program:Jt(o,`${Ft}${Na}${Fi}`,`${Ft}${ki}`,{uWaves:4,uGround:8}),mesh:Et(o,Pr(Ro-1,Po-1)),ready:!1}:null}function Pa(E){u0.ready||(io(o,u0.program),u0.ready=!0);let F=u0.program.uniforms;o.useProgram(u0.program.program),o.viewport(0,0,Ro,Po),o.disable(o.DEPTH_TEST),o.disable(o.CULL_FACE),o.disable(o.BLEND),o.bindVertexArray(u0.vao),o.uniform2f(F.uTexel,1/Ro,1/Po),o.uniform1f(F.uFlow,9e-4),o.activeTexture(o.TEXTURE8),o.bindTexture(o.TEXTURE_2D,z0.groundMap);for(let v=0;v<E;v++)o.uniform4fv(F.uSource,M),o.activeTexture(o.TEXTURE9),o.bindTexture(o.TEXTURE_2D,u0.textures[u0.current]),o.bindFramebuffer(o.FRAMEBUFFER,u0.framebuffers[1-u0.current]),o.drawArrays(o.TRIANGLES,0,3),u0.current=1-u0.current,M.fill(0);o.activeTexture(o.TEXTURE9),o.bindTexture(o.TEXTURE_2D,null),y0&&qa(),o.bindFramebuffer(o.FRAMEBUFFER,null),o.enable(o.DEPTH_TEST),o.enable(o.CULL_FACE)}function qa(){y0.ready||(io(o,y0.program),y0.ready=!0);let E=y0.program.uniforms;o.bindFramebuffer(o.FRAMEBUFFER,y0.framebuffer),o.viewport(0,0,Ar,Fr),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT),o.useProgram(y0.program.program),o.uniform2f(E.uTexel,1/Ro,1/Po),o.uniform1f(E.uTime,t.still?0:h0),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,u0?u0.textures[u0.current]:z0.flat),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE),At(o,y0.mesh),o.disable(o.BLEND)}function tc(){if(M0&&P&&P.rate>0){let E=Math.sign(P.to-P.from);Qt(i0+E*_n*.85,it,3.2,-.006),Qt(i0-E*_n*.95,it,2.2,.0022),Math.abs(Math.cos(A0)+.6)<.08&&[1,-1].forEach(F=>{let[v,,I]=hn(F,P.from);Qt(i0+v*m0-P.from*.64*Math.sin(.38*Math.sin(A0)),it+I*m0+F*.64,1.5,-.005)})}}return $0(),b0(),Sa(),Qe(),{gpu(){o.activeTexture(o.TEXTURE15);let E=Ct(o,{width:q0+1,height:vt+1,internalFormat:o.RG16F,format:o.RG,type:o.FLOAT,data:u}),F=(v,I,k)=>({buffer:v,stride:I,attributes:k});z0={groundMap:E,ground:{mesh:Et(o,xi()),program:t.program({vertex:Mi,fragment:yi,samplers:{uGround:8,...N.samplers}})},reeds:{mesh:Et(o,Bi(),F(Ht(o,o.ARRAY_BUFFER,b),32,[{location:3,size:4,offset:0},{location:4,size:4,offset:16}])),program:t.program({vertex:bi,fragment:Ei,samplers:{uGround:8}})},water:{mesh:Et(o,Pr(80,200)),program:t.program({vertex:zi,fragment:Ti,samplers:{uReflection:2,uCaustics:3,uWaves:4,uGround:8}})},lily:{mesh:Et(o,ms(),F(Ht(o,o.ARRAY_BUFFER,D),20,[{location:3,size:4,offset:0},{location:4,size:1,offset:16}])),program:t.program({vertex:Ci,fragment:Di,samplers:{uWaves:4,uGround:8}})},flies:{mesh:Et(o,Ua(),F(Ht(o,o.ARRAY_BUFFER,p),16,[{location:3,size:4,offset:0}])),program:t.program({vertex:Ii,fragment:Li})},flat:Ct(o,{width:1,height:1,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,data:new Uint8Array(4)}),even:Ct(o,{width:1,height:1,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,data:new Uint8Array([32,0,0,255])})},u0=Qr(),y0=Zr(),d.forEach(v=>v.gpu()),N.gpu(),ft=1,q=!0},theme:$0,message(E){switch(E.type){case"state":Xr(E.state,E.quick,E.back,E.fresh);break;case"palette":W=E.palette||W,$0();break;default:}},hover(E,F){let v=E?La(E,F):null,I=Ra(v)?v:null;I!==n0&&(n0=I,q=!0),E&&!v&&Ba(E,F,D0)&&Math.hypot(D0[0]-S.x,D0[1]-S.z)>.035&&(Qt(D0[0],D0[1],1.6,-.0032),S.x=D0[0],S.z=D0[1])},tap(E,F){let v=La(E,F);Ra(v)?t.send({type:"take",cargo:v==="f"||v==="boat"?null:v}):!v&&Ba(E,F,D0)&&Qt(D0[0],D0[1],2.6,-.02)},motion(){t.still&&(P=null,$=null,z.start=-10,U&&(U.u=U.plan.end),z.splashed=!0),q=!0},update(E){let F=!!(P||U||$&&h0-$.start<Ae);if(t.still||(h0+=E,P&&(P.u+=E*P.rate),U&&(U.u+=E)),U&&!U.told&&U.u>=U.plan.told&&(U.told=!0,t.send({type:"lost",state:U.state})),$&&h0-$.start>=Ae&&($=null),!t.still&&h0>F0&&Jr(),Qe(),g[0]=h0,z0&&u0&&!t.still){tt=Math.min(3,tt+E/oi);let I=0;for(;tt>=1;)tt-=1,I+=1;I&&(tc(),Pa(I))}else z0&&ft&&(u0?Pa(1):y0&&(qa(),o.bindFramebuffer(o.FRAMEBUFFER,null),o.enable(o.DEPTH_TEST),o.enable(o.CULL_FACE)));ft=0,(F||q)&&t.shadowsMoved();let v=q;return q=!1,!t.still||F||v},draw(E){if(!z0)return;let F=E!=="shadow",v=E==="reflection";if(o.activeTexture(o.TEXTURE8),o.bindTexture(o.TEXTURE_2D,z0.groundMap),F){let _=z0.ground.program.color,j=_.uniforms;o.useProgram(_.program),N.bind(j),o.uniform3fv(j.uSoil,R.soil),o.uniform3fv(j.uMud,R.mud),o.uniform3fv(j.uSand,R.sand),o.uniform3fv(j.uStone,R.stone),o.uniform4fv(j.uWorn,y),At(o,z0.ground.mesh)}if(e.w.draw(E),e.g.draw(E),e.c.draw(E),i.draw(E),l.draw(E),a[0].draw(E),a[1].draw(E),c.draw(E),h.draw(E),f.draw(E),!F)return;N.draw(E);let I=z0.reeds.program.color;if(o.useProgram(I.program),o.uniform1f(I.uniforms.uTime,t.still?0:h0),o.uniform1f(I.uniforms.uWind,t.still?0:.25),o.uniform1f(I.uniforms.uLean,.2),o.uniform3fv(I.uniforms.uBase,R.reedBase),o.uniform3fv(I.uniforms.uTip,R.reedTip),o.uniform3fv(I.uniforms.uDry,R.reedDry),o.disable(o.CULL_FACE),At(o,z0.reeds.mesh,ya),o.enable(o.CULL_FACE),!v){r.draw(E);let _=z0.water.program.color,j=_.uniforms;o.useProgram(_.program),o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,y0?y0.texture:z0.even),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,u0?u0.textures[u0.current]:z0.flat),g[1]=t.reflected?1:0,g[2]=y0?1:0,o.uniform4fv(j.uWater,g),o.uniform1f(j.uHasWaves,u0?1:0),o.uniform2f(j.uTexel,1/Ro,1/Po),o.uniform3fv(j.uScatter,R.scatter),o.uniform3fv(j.uAbsorb,R.absorb),o.uniform3fv(j.uFoam,R.foam),o.uniform3fv(j.uSand,R.sand),o.uniform3fv(j.uMud,R.mud),o.uniform3fv(j.uStone,R.stone),o.uniform3fv(j.uWeed,R.weed),At(o,z0.water.mesh);let c0=z0.lily.program.color;o.useProgram(c0.program),o.uniform1f(c0.uniforms.uHasWaves,u0?1:0),o.uniform2f(c0.uniforms.uTexel,1/Ro,1/Po),o.uniform1f(c0.uniforms.uTime,t.still?0:h0),o.uniform3fv(c0.uniforms.uPad,R.pad),o.uniform3fv(c0.uniforms.uPetal,R.petal),o.uniform3fv(c0.uniforms.uHeart,R.heart),o.disable(o.CULL_FACE),At(o,z0.lily.mesh,Rr.length),o.enable(o.CULL_FACE)}let k=z0.flies.program.color,G=t.dark;o.useProgram(k.program),o.uniform1f(k.uniforms.uTime,t.still?0:h0),o.uniform1f(k.uniforms.uSize,G?.035:.014),o.uniform1f(k.uniforms.uBlink,G&&!t.still?1:0),o.uniform4f(k.uniforms.uColor,G?2.2:1,G?2.6:.98,G?.7:.9,G?0:.7),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o.depthMask(!1),o.disable(o.CULL_FACE),At(o,z0.flies.mesh,ba),o.enable(o.CULL_FACE),o.depthMask(!0),o.disable(o.BLEND)},overlay(E,F){Vr(),x.screenWidth=E,x.screenHeight=F,m.draw(x)},resize(){q=!0}}}export{j2 as camera,Si as default};
