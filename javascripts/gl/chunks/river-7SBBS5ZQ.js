import{a as on,b as it,c as Ct,d as Mt,e as $0,f as en,g as uo}from"./chunk-F4XF5T75.js";import{a as Ko,b as Ze,e as tn}from"./chunk-5VTKY4RW.js";import{B as Xe,i as Jo,j as Uo,n as ve,o as ge,p as Xt,r as At,s as Ft,t as fo,v as xe,w as $e,x as _t}from"./chunk-76NCFRHC.js";var X0=["f","w","g","c"],nn={f:"farmer",w:"wolf",g:"goat",c:"cabbage"},we={f:8,w:4,g:2,c:1};var Me=15,V0=(t,e)=>t&we[e]?1:0;function ye(t){let e=V0(t,"f");return[["w","g"],["g","c"]].filter(([o,n])=>V0(t,o)!==e&&V0(t,n)!==e)}function an(t){return ye(t).map(([e,o])=>`the ${nn[e]} eats the ${nn[o]}`).join(" and ")||null}function sn(t){if(an(t))return[];let e=V0(t,"f");return[null,"w","g","c"].filter(o=>o===null||V0(t,o)===e).map(o=>{let n=t^we.f^(o?we[o]:0);return{cargo:o,next:n,problem:an(n)}})}var O0=_t(1,22,14),rn=(t,e)=>Ct([[0,0],[t,0],[0,e]],16,1),cn=(t,e)=>t.map(([o,n,a])=>[o*e,n,a]),T=(t,e,o)=>[Wo(t,1,e),Wo(t,-1,o)];function Wo(t,e,o){let n=l=>[l[0]*e,l[1],l[2]],a={...t,bone:o??t.bone};return t.at&&(a.at=n(t.at),a.turn=t.turn?[t.turn[0],t.turn[1]*e,t.turn[2]*e]:void 0),t.a&&(a.a=n(t.a),a.b=n(t.b)),a}var C=(t,e,o,n,a,l)=>({kind:"ellipsoid",at:t,r:e,k:o,bone:n,material:a,turn:l}),o0=(t,e,o,n,a,l)=>({kind:"cone",a:t,b:e,r:o,k:n,bone:a,material:l}),R0=(t,e,o,n,a,l,i)=>({kind:"box",at:t,r:e,round:o,k:n,bone:a,material:l,turn:i}),rt=t=>({...t,cut:!0}),Fo=t=>({...t,layer:2}),_0=(t,e)=>({...t,...e}),ln=(t,e,o)=>[{...Wo(t,1),bones:e},{...Wo(t,-1),bones:o}],K0=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],ft=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],be=(t,e,o)=>[t[0]+(e[0]-t[0])*o,t[1]+(e[1]-t[1])*o,t[2]+(e[2]-t[2])*o],qo=t=>[-t[0],t[1],t[2]],Co=t=>Mt(t.map(([e,o,[n,a]])=>[e,o,[n,a,0,1]]));function Ee(t,e,o,n,{white:a=-1,iris:l,pupil:i,irisSize:u=.5,bar:r=!1}){let s=Math.atan2(o[0],o[2]),h=[-Math.asin(o[1]),s,0],p=b=>K0(t,ft(o,e*b)),w=[[O0,{at:t,scale:e},[n,a>=0?a:l]]];return a>=0&&w.push([O0,{at:p(.93),scale:[e*u,e*u,e*.14],turn:h},[n,l]]),w.push([O0,{at:p(a>=0?1:.94),scale:r?[e*.62,e*.2,e*.1]:[e*u*.45,e*u*.45,e*.07],turn:h},[n,i]]),w}var Ae=1.8;function fn([t,e,o],n,a){let l=[n-t*t*n,-e*t*n,-o*t*n],i=Math.hypot(...l),[u,r,s]=l.map(w=>w/i),c=[(e*s-o*r)*n,(o*u-t*s)*n,(t*r-e*u)*n],h=Math.cos(a),p=Math.sin(a);return[[t,e,o],[u*h+c[0]*p,r*h+c[1]*p,s*h+c[2]*p],[c[0]*h-u*p,c[1]*h-r*p,c[2]*h-s*p]]}function un(t,e,o,n,a,l,i){let u=_t(1,36,24),r=u.positions.length/3,[s,c,h]=fn(o,n,a),p=new Float32Array(r*3),w=new Float32Array(r*3),b=new Float32Array(r*4),E=new Float32Array(r*4);for(let B=0;B<r;B++){let M=u.positions.subarray(B*3,B*3+3),A=N=>M[0]*N[0]+M[1]*N[1]+M[2]*N[2],[G,L,R]=[A(c),A(h),A(s)],F=Math.max(0,1-(G*G+L*L)/.5)*(R>0?1:0),S=1+.09*F,O=[0,1,2].map(N=>M[N]+(M[N]-s[N]*R)*.45*Math.min(1,F*3)),X=Math.hypot(...O);b.set([G,L,R,0],B*4),E.set([l,i,0,1],B*4),w.set(O.map(N=>N/X),B*3),p.set([t[0]+M[0]*e*S,t[1]+M[1]*e*S,t[2]+M[2]*e*S],B*3)}return{positions:p,normals:w,indices:u.indices,extra:E,skin:b}}function hn(t,e,o,n,a,{outer:l,inner:i,upper:u,lower:r,rows:s},c){let[p,w,b]=fn(o,n,a),E=[],B=new Float32Array(49*s.length*3),M=[];for(let L=0;L<=48;L++){let R=Math.cos(L/48*2*Math.PI),F=Math.sin(L/48*2*Math.PI),S=R>0?l*R:i*R,O=(F>0?u:-r)*(1-Math.abs(R)**Ae),X=[S/(l*i),O/(u*r)+F*.001],N=Math.hypot(...X)||1;s.forEach(([q,P])=>{let r0=S+X[0]/N*q,Y=O+X[1]/N*q,k=Math.sqrt(Math.max(e*e-r0*r0-Y*Y,e*e*(r0<0?.3:.02)))+P;E.push(t[0]+w[0]*r0+b[0]*Y+p[0]*k,t[1]+w[1]*r0+b[1]*Y+p[1]*k,t[2]+w[2]*r0+b[2]*Y+p[2]*k)})}let A=s.length,G=L=>[E[L*3],E[L*3+1],E[L*3+2]];for(let L=0;L<48;L++)for(let R=0;R<A-1;R++){let[F,S,O,X]=[L*A+R,L*A+R+1,(L+1)*A+R+1,(L+1)*A+R];[n>0?[F,S,O]:[F,O,S],n>0?[F,O,X]:[F,X,O]].forEach(N=>{let[q,P,r0]=N.map(G),Y=[P[0]-q[0],P[1]-q[1],P[2]-q[2]],k=[r0[0]-q[0],r0[1]-q[1],r0[2]-q[2]],J=[Y[1]*k[2]-Y[2]*k[1],Y[2]*k[0]-Y[0]*k[2],Y[0]*k[1]-Y[1]*k[0]];M.push(...N),N.forEach($=>J.forEach((p0,d0)=>{B[$*3+d0]+=p0}))})}for(let L=0;L<A;L++)for(let R=0;R<3;R++){let F=B[L*3+R]+B[(48*A+L)*3+R];B[L*3+R]=F,B[(48*A+L)*3+R]=F}for(let L=0;L<B.length;L+=3){let R=Math.hypot(B[L],B[L+1],B[L+2])||1;B[L]/=R,B[L+1]/=R,B[L+2]/=R}return{positions:new Float32Array(E),normals:B,indices:new Uint16Array(M),extra:new Float32Array(E.length/3*4).map((L,R)=>[c,s[(R>>2)%A][2],0,1][R%4]),skin:null}}var Fe=(t,e,o)=>{if(o<=0)return Math.min(t,e);let n=Math.max(o-Math.abs(t-e),0)/o;return Math.min(t,e)-n*n*o*.25},dn=(t,e,o)=>{let n=Math.min(1,Math.max(0,(o-t)/(e-t)));return n*n*(3-2*n)};function ya([t,e,o]){let[n,a,l,i,u,r]=[Math.cos(t),Math.sin(t),Math.cos(e),Math.sin(e),Math.cos(o),Math.sin(o)];return[u*l,u*i*a-r*n,u*i*n+r*a,r*l,r*i*a+u*n,r*i*n-u*a,-i,l*a,l*n]}function jo(t,e,o){let n=Math.imul(t,374761393)+Math.imul(e,668265263)+Math.imul(o,1274126177);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function mo(t,e,o){let n=Math.floor(t),a=Math.floor(e),l=Math.floor(o),i=t-n,u=e-a,r=o-l,s=i*i*(3-2*i),c=u*u*(3-2*u),h=r*r*(3-2*r),p=(b,E,B)=>b+(E-b)*B,w=b=>p(p(jo(n,a,b),jo(n+1,a,b),s),p(jo(n,a+1,b),jo(n+1,a+1,b),s),c);return p(w(l),w(l+1),h)*2-1}function mn(t){let e={...t,k:t.k??.03,bone:t.bone??0,material:t.material??0,own:t.material!==void 0};if(t.kind==="ellipsoid"||t.kind==="box"){let[o,n,a]=t.r,l=t.turn?ya(t.turn):null,i=t.kind==="box"?Math.hypot(o,n,a):Math.max(o,n,a),u=t.kind==="box"?Math.min(t.round??.004,o,n,a):0;Object.assign(e,{cx:t.at[0],cy:t.at[1],cz:t.at[2],rx:o-u,ry:n-u,rz:a-u,round:u,m:l?[l[0],l[3],l[6],l[1],l[4],l[7],l[2],l[5],l[8]]:null,box:[t.at[0]-i,t.at[1]-i,t.at[2]-i,t.at[0]+i,t.at[1]+i,t.at[2]+i]}),t.kind==="ellipsoid"&&Object.assign(e,{rx:o,ry:n,rz:a})}else{let[o,n,a]=t.a,[l,i,u]=t.b,[r,s]=t.r,c=l-o,h=i-n,p=u-a,w=c*c+h*h+p*p,b=r-s;Object.assign(e,{ax:o,ay:n,az:a,bax:c,bay:h,baz:p,l2:w,rr:b,a2:w-b*b,il2:1/w,r1:r,r2:s,box:[Math.min(o-r,l-s),Math.min(n-r,i-s),Math.min(a-r,u-s),Math.max(o+r,l+s),Math.max(n+r,i+s),Math.max(a+r,u+s)]})}return e}function ho(t,e,o,n){if(t.kind==="ellipsoid"||t.kind==="box"){let B=e-t.cx,M=o-t.cy,A=n-t.cz;if(t.m){let q=t.m,P=q[0]*B+q[1]*M+q[2]*A,r0=q[3]*B+q[4]*M+q[5]*A,Y=q[6]*B+q[7]*M+q[8]*A;B=P,M=r0,A=Y}if(t.kind==="box"){let q=Math.abs(B)-t.rx,P=Math.abs(M)-t.ry,r0=Math.abs(A)-t.rz,Y=Math.max(q,0),k=Math.max(P,0),J=Math.max(r0,0);return Math.sqrt(Y*Y+k*k+J*J)+Math.min(Math.max(q,P,r0),0)-t.round}let G=B/t.rx,L=M/t.ry,R=A/t.rz,F=Math.sqrt(G*G+L*L+R*R),S=G/t.rx,O=L/t.ry,X=R/t.rz,N=Math.sqrt(S*S+O*O+X*X);return N>1e-12?F*(F-1)/N:-Math.min(t.rx,t.ry,t.rz)}let a=e-t.ax,l=o-t.ay,i=n-t.az,u=a*t.bax+l*t.bay+i*t.baz,r=u-t.l2,s=a*t.l2-t.bax*u,c=l*t.l2-t.bay*u,h=i*t.l2-t.baz*u,p=s*s+c*c+h*h,w=u*u*t.l2,b=r*r*t.l2,E=Math.sign(t.rr)*t.rr*t.rr*p;return Math.sign(r)*t.a2*b>E?Math.sqrt(p+b)*t.il2-t.r2:Math.sign(u)*t.a2*w<E?Math.sqrt(p+w)*t.il2-t.r1:(Math.sqrt(p*t.a2*t.il2)+u*t.rr)*t.il2-t.r1}function pn(t,e,o,n,a=0){let l=t.grain??70;return ho(t,e,o,n)-a+(t.ragged?t.ragged*(mo(e*l,o*l,n*l)+.5*mo(e*l*2.3+7.1,o*l*2.3+1.3,n*l*2.3+4.7)):0)}function ba(t,e,o,n,a=0){let l=t.soft??.003;return 1-dn(-l,l,pn(t,e,o,n,a))}function ct({shapes:t,paints:e=[],step:o=.012,skeleton:n=null}){let a=y=>y.layer??(y.cut?1:0),l=t.map(mn).sort((y,g)=>a(y)-a(g)),i=e.map(mn),u=i.filter(y=>y.raise).map(y=>{let g=(y.soft??.003)+1.5*(y.ragged??0)+y.raise+2*o;return{p:y,box:y.box.map((z,W)=>z+(W<3?-g:g))}}),r=new Int8Array(16).fill(-1),s=new Float64Array(16).fill(.03),c=o,h=3*c,p=[1/0,1/0,1/0],w=[-1/0,-1/0,-1/0];n&&n.forEach(([y,g,,z])=>{r[y]=g,s[y]=z??.03});let b=y=>n?y.bone:0,E=(y,g)=>n?r[y]===g||r[g]===y:y!==g,B=y=>Math.max(y.k,n?s[y.bone]:0);l.forEach(y=>{y.group=b(y);for(let g=0;g<3;g++)p[g]=Math.min(p[g],y.box[g]-B(y)),w[g]=Math.max(w[g],y.box[g+3]+B(y))});let M=p.map(y=>y-h),A=Math.ceil((w[0]-p[0]+2*h)/c)+1,G=Math.ceil((w[1]-p[1]+2*h)/c)+1,L=Math.ceil((w[2]-p[2]+2*h)/c)+1,R=6,F=Math.ceil(A/R),S=Math.ceil(G/R),O=Math.ceil(L/R),X=new Array(F*S*O),N=R*c;for(let y=0;y<O;y++)for(let g=0;g<S;g++)for(let z=0;z<F;z++){let W=M[0]+z*N-c,v0=M[1]+g*N-c,c0=M[2]+y*N-c,B0=W+N+2*c,i0=v0+N+2*c,V=c0+N+2*c,h0=[];l.forEach((F0,ot)=>{let e0=B(F0)+2*c;F0.box[0]-e0<B0&&F0.box[3]+e0>W&&F0.box[1]-e0<i0&&F0.box[4]+e0>v0&&F0.box[2]-e0<V&&F0.box[5]+e0>c0&&h0.push(ot)}),X[z+F*(g+S*y)]=h0}let q=(y,g,z)=>{let W=Math.min(F-1,Math.max(0,Math.floor((y-M[0])/N))),v0=Math.min(S-1,Math.max(0,Math.floor((g-M[1])/N))),c0=Math.min(O-1,Math.max(0,Math.floor((z-M[2])/N)));return X[W+F*(v0+S*c0)]},P=new Float64Array(16),r0=(y,g,z,W)=>{let v0=0;for(let i0=0;i0<W.length;i0++){let V=l[W[i0]],h0=V.group,F0=1<<h0;v0&F0?V.cut?P[h0]=-Fe(-P[h0],ho(V,y,g,z),V.k):P[h0]=Fe(P[h0],ho(V,y,g,z),V.k):V.cut||(P[h0]=ho(V,y,g,z),v0|=F0)}let c0=1e9,B0=0;for(let i0=0;i0<16;i0++)v0&1<<i0&&P[i0]<c0&&(c0=P[i0],B0=i0);if(n)for(let i0=1;i0<16;i0++){let V=r[i0];V>0&&v0&1<<i0&&v0&1<<V&&(c0=Math.min(c0,Fe(P[i0],P[V],s[i0])))}for(let i0=0;i0<u.length;i0++){let{p:V,box:h0}=u[i0];y>h0[0]&&y<h0[3]&&g>h0[1]&&g<h0[4]&&z>h0[2]&&z<h0[5]&&(!V.bones||V.bones.includes(B0))&&(c0-=V.raise*ba(V,y,g,z))}return c0},Y=(y,g,z)=>r0(y,g,z,q(y,g,z)),k=new Float32Array(A*G*L),J=(y,g,z)=>y+A*(g+G*z);for(let y=0;y<L;y++)for(let g=0;g<G;g++)for(let z=0;z<A;z++){let W=X[Math.min(F-1,Math.floor(z/R))+F*(Math.min(S-1,Math.floor(g/R))+S*Math.min(O-1,Math.floor(y/R)))];k[J(z,g,y)]=W.length?r0(M[0]+z*c,M[1]+g*c,M[2]+y*c,W):N}let $=new Int32Array((A-1)*(G-1)*(L-1)).fill(-1),p0=(y,g,z)=>y+(A-1)*(g+(G-1)*z),d0=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],L0=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],w0=new Float64Array(8),D0=[];for(let y=0;y<L-1;y++)for(let g=0;g<G-1;g++)for(let z=0;z<A-1;z++){let W=0;for(let V=0;V<8;V++)w0[V]=k[J(z+d0[V][0],g+d0[V][1],y+d0[V][2])],W+=w0[V]<0?1:0;if(W===0||W===8)continue;let v0=0,c0=0,B0=0,i0=0;for(let V=0;V<12;V++){let[h0,F0]=L0[V];if(w0[h0]<0!=w0[F0]<0){let ot=w0[h0]/(w0[h0]-w0[F0]);v0+=d0[h0][0]+(d0[F0][0]-d0[h0][0])*ot,c0+=d0[h0][1]+(d0[F0][1]-d0[h0][1])*ot,B0+=d0[h0][2]+(d0[F0][2]-d0[h0][2])*ot,i0+=1}}$[p0(z,g,y)]=D0.length/3,D0.push(M[0]+(z+v0/i0)*c,M[1]+(g+c0/i0)*c,M[2]+(y+B0/i0)*c)}let N0=[],tt=(y,g,z,W,v0,c0,B0)=>{if(y<0||g<0||z<0||W<0)return;let i0=It=>[D0[It*3],D0[It*3+1],D0[It*3+2]],[V,h0,F0,ot]=[i0(y),i0(g),i0(z),i0(W)],e0=[F0[0]-V[0],F0[1]-V[1],F0[2]-V[2]],m0=[ot[0]-h0[0],ot[1]-h0[1],ot[2]-h0[2]],nt=[e0[1]*m0[2]-e0[2]*m0[1],e0[2]*m0[0]-e0[0]*m0[2],e0[0]*m0[1]-e0[1]*m0[0]];nt[0]*v0+nt[1]*c0+nt[2]*B0>=0?N0.push(y,g,z,y,z,W):N0.push(y,z,g,y,W,z)};for(let y=0;y<L;y++)for(let g=0;g<G;g++)for(let z=0;z<A;z++){let W=k[J(z,g,y)];if(z<A-1&&g>0&&y>0&&g<G-1&&y<L-1&&W<0!=k[J(z+1,g,y)]<0){let v0=W<0?1:-1;tt($[p0(z,g-1,y-1)],$[p0(z,g,y-1)],$[p0(z,g,y)],$[p0(z,g-1,y)],v0,0,0)}if(g<G-1&&z>0&&y>0&&z<A-1&&y<L-1&&W<0!=k[J(z,g+1,y)]<0){let v0=W<0?1:-1;tt($[p0(z-1,g,y-1)],$[p0(z,g,y-1)],$[p0(z,g,y)],$[p0(z-1,g,y)],0,v0,0)}if(y<L-1&&z>0&&g>0&&z<A-1&&g<G-1&&W<0!=k[J(z,g,y+1)]<0){let v0=W<0?1:-1;tt($[p0(z-1,g-1,y)],$[p0(z,g-1,y)],$[p0(z,g,y)],$[p0(z-1,g,y)],0,0,v0)}}let a0=D0.length/3,Y0=new Float32Array(a0*3),st=new Float32Array(a0*3),y0=new Float32Array(a0*4),E0=new Uint8Array(a0),M0=new Uint8Array(a0),b0=new Float32Array(a0),x0=c*.5;for(let y=0;y<a0;y++){let g=D0[y*3],z=D0[y*3+1],W=D0[y*3+2];for(let U0=0;U0<2;U0++){let A0=q(g,z,W),q0=r0(g,z,W,A0),xt=(r0(g+x0,z,W,A0)-r0(g-x0,z,W,A0))/(2*x0),wt=(r0(g,z+x0,W,A0)-r0(g,z-x0,W,A0))/(2*x0),io=(r0(g,z,W+x0,A0)-r0(g,z,W-x0,A0))/(2*x0),bo=xt*xt+wt*wt+io*io;if(bo>1e-12&&Math.abs(q0)<2*c){let Vt=q0/Math.max(bo,Math.abs(q0)*Math.sqrt(bo)/c);g-=Vt*xt,z-=Vt*wt,W-=Vt*io}}let v0=q(g,z,W),c0=Y(g+x0,z,W)-Y(g-x0,z,W),B0=Y(g,z+x0,W)-Y(g,z-x0,W),i0=Y(g,z,W+x0)-Y(g,z,W-x0),V=Math.sqrt(c0*c0+B0*B0+i0*i0)||1;Y0[y*3]=g,Y0[y*3+1]=z,Y0[y*3+2]=W,st[y*3]=c0/V,st[y*3+1]=B0/V,st[y*3+2]=i0/V;let h0=-1,F0=1/0,ot=-1,e0=1/0;for(let U0=0;U0<v0.length;U0++){let A0=l[v0[U0]],q0=ho(A0,g,z,W);A0.cut?A0.own&&Math.abs(q0)<e0&&(e0=Math.abs(q0),ot=v0[U0]):q0<F0&&(F0=q0,h0=v0[U0])}let m0=h0>=0?l[h0]:l[0],nt=-1,It=1/0;for(let U0=0;U0<v0.length;U0++){let A0=l[v0[U0]];if(!A0.cut&&A0.bone!==m0.bone&&E(A0.bone,m0.bone)){let q0=ho(A0,g,z,W);q0<It&&(It=q0,nt=v0[U0])}}let Tt=ot>=0&&e0<Math.abs(F0)?l[ot].material:m0.material,gt=Tt,J0=0;for(let U0=0;U0<i.length;U0++){let A0=i[U0];if(A0.bones&&!A0.bones.includes(m0.bone))continue;let q0=A0.soft??.003,xt=pn(A0,g,z,W,A0.raise?2*q0:0),wt=1-dn(-q0,q0,xt);if(wt<=0){Tt===gt&&xt<q0+2.5*c&&(gt=A0.material);continue}Tt===gt&&(J0=0),A0.material===gt&&Tt!==gt?J0+=(1-J0)*wt:A0.material===Tt?J0*=1-wt:wt>=J0&&(J0>.5&&(Tt=gt),gt=A0.material,J0=wt)}J0<=.002&&(J0=0);let qt=m0.bone,bt=nt>=0?l[nt].bone:qt,jt=r[bt]===qt?bt:qt,Oo=Math.max(n?s[jt]*1.5:m0.k,.03),lo=nt>=0?Math.min(1,Math.max(0,(It-F0)/Oo)):1;y0[y*4]=qt+16*bt,y0[y*4+2]=.5*(1-lo*lo*(3-2*lo)),E0[y]=Tt,M0[y]=gt,b0[y]=J0}Ea(N0,E0,M0,b0);for(let y=0;y<a0;y++)y0[y*4+1]=E0[y]+16*M0[y],y0[y*4+3]=1-b0[y];return{positions:Y0,normals:st,indices:a0>65535?new Uint32Array(N0):new Uint16Array(N0),extra:y0}}function Ea(t,e,o,n){let a=(s,c)=>e[s]===c&&n[s]<.999||o[s]===c&&n[s]>.001,l=new Map,i=(s,c)=>{let h=s*256+c;l.set(h,(l.get(h)||0)+1)};for(let s=0;s<t.length;s+=3){let c=[];for(let h=0;h<3;h++){let p=t[s+h];[e[p],o[p]].forEach(w=>{a(p,w)&&!c.includes(w)&&c.push(w)})}if(c.length===2){let h=Math.min(c[0],c[1])*16+Math.max(c[0],c[1]);for(let p=0;p<3;p++)i(t[s+p],h)}}let u=new Map;l.forEach((s,c)=>{let h=Math.floor(c/256),p=c%256,w=p>>4,b=p&15;[e[h],o[h]].every(B=>!a(h,B)||B===w||B===b)&&s>(u.get(h)||[0])[0]&&u.set(h,[s,w,b])}),u.forEach(([,s,c],h)=>{let p=(o[h]===c?n[h]:0)+(e[h]===c?1-n[h]:0);e[h]=s,o[h]=c,n[h]=Math.min(1,p)});let r=(s,c)=>(n[c]>=.999||e[c]===e[s])&&(n[c]<=.001||o[c]===o[s]);for(let s=0;s<t.length;s+=3){let[c,h,p]=[t[s],t[s+1],t[s+2]];r(p,c)&&r(p,h)||(r(c,h)&&r(c,p)?(t[s]=h,t[s+1]=p,t[s+2]=c):r(h,c)&&r(h,p)&&(t[s]=p,t[s+1]=c,t[s+2]=h))}}function Ce(t,[e,o,n],[a,l,i],u=.01){let r=t.positions,s=null,c=-1/0;for(let h=0;h<r.length;h+=3){let p=r[h]-e,w=r[h+1]-o,b=r[h+2]-n,E=p*a+w*l+b*i,B=p-E*a,M=w-E*l,A=b-E*i;B*B+M*M+A*A<u*u&&E>c&&(c=E,s=[e+E*a,o+E*l,n+E*i])}return s}function zo(t){let e=t.reduce((h,p)=>h+p.positions.length/3,0),o=t.reduce((h,p)=>h+p.indices.length,0),n=t[0].extra.length/(t[0].positions.length/3),a=new Float32Array(e*3),l=new Float32Array(e*3),i=new Float32Array(e*n),u=t.some(h=>h.skin)?new Float32Array(e*4).fill(1):null,r=e>65535?new Uint32Array(o):new Uint16Array(o),s=0,c=0;return t.forEach(h=>{let p=h.positions.length/3;a.set(h.positions,s*3),l.set(h.normals,s*3),i.set(h.extra,s*n),h.skin&&u.set(h.skin,s*4);for(let w=0;w<h.indices.length;w++)r[c+w]=h.indices[w]+s;s+=p,c+=h.indices.length}),{positions:a,normals:l,indices:r,extra:i,skin:u}}var Do={skeleton:[[1,0,[0,.55,0]],[2,1,[0,.61,.26],.06],[3,2,[0,.8,.53],.02],[4,1,[0,.655,-.45],.03],[5,1,[.072,.5,.235],.05],[6,5,[.07,.255,.252],.025],[7,1,[-.072,.5,.235],.05],[8,7,[-.07,.255,.252],.025],[9,1,[.085,.6,-.3],.08],[10,9,[.09,.44,-.2],.04],[13,10,[.076,.26,-.36],.025],[11,1,[-.085,.6,-.3],.08],[12,11,[-.09,.44,-.2],.04],[14,12,[-.076,.26,-.36],.025]],mesh(){let t=[C([0,.535,-.04],[.15,.165,.3],.06,1,0),C([0,.55,.19],[.12,.16,.13],.06,1,0),C([0,.43,.24],[.07,.06,.07],.05,1,0),C([0,.665,.17],[.055,.05,.13],.05,1,0),...T(C([.08,.6,.2],[.04,.09,.06],.04,1,0,[.3,0,0])),o0([0,.67,.15],[0,.668,-.3],[.055,.058],.05,1,0),...T(C([.08,.668,-.25],[.024,.024,.03],.035,1,0)),...T(C([.045,.64,-.42],[.024,.024,.024],.025,1,0)),C([0,.6,-.34],[.115,.11,.12],.05,1,0),o0([0,.6,.26],[0,.81,.45],[.085,.05],.05,2,0),C([0,.66,.335],[.055,.075,.055],.04,2,0),C([0,.75,.33],[.035,.08,.05],.04,2,0,[.7,0,0]),...T(o0([.022,.63,.365],[.022,.575,.382],[.009,.011],.012,2,0)),o0([0,.655,-.45],[0,.74,-.49],[.025,.012],.02,4,0),...T(o0([.072,.5,.235],[.07,.255,.252],[.04,.024],.025,5,0),5,7),...T(C([.072,.43,.236],[.038,.07,.043],.03,5,0),5,7),...T(C([.07,.25,.258],[.024,.026,.025],.015,6,1),6,8),...T(o0([.07,.25,.256],[.069,.06,.262],[.019,.016],.012,6,1),6,8),...T(C([.069,.058,.263],[.019,.02,.021],.012,6,1),6,8),...T(o0([.069,.055,.264],[.069,.03,.276],[.017,.016],.008,6,1),6,8),...T(R0([.069,.017,.284],[.02,.017,.025],.008,.004,6,2,[.25,0,0]),6,8),...T(rt(R0([.069,.017,.302],[.0018,.022,.02],.001,.001,6,2)),6,8),...T(o0([.085,.6,-.3],[.09,.44,-.2],[.062,.045],.04,9,0),9,11),...T(C([.07,.53,-.3],[.05,.105,.08],.05,9,0,[-.4,0,0]),9,11),...T(o0([.09,.44,-.2],[.076,.26,-.36],[.042,.022],.025,10,0),10,12),...T(C([.087,.41,-.24],[.037,.065,.045],.03,10,0,[.7,0,0]),10,12),...T(C([.076,.258,-.365],[.02,.024,.026],.012,13,1),13,14),...T(C([.076,.272,-.386],[.012,.016,.014],.01,13,1),13,14),...T(o0([.076,.255,-.36],[.072,.06,-.335],[.018,.015],.012,13,1),13,14),...T(C([.072,.058,-.333],[.019,.02,.021],.012,13,1),13,14),...T(o0([.072,.055,-.332],[.072,.03,-.32],[.017,.016],.008,13,1),13,14),...T(R0([.072,.017,-.312],[.02,.017,.025],.008,.004,13,2,[.25,0,0]),13,14),...T(rt(R0([.072,.017,-.294],[.0018,.022,.02],.001,.001,13,2)),13,14)],e=Math.atan2(.86,.5),o=[C([0,.86,.47],[.044,.048,.05],.035,2,0),o0([0,.872,.5],[0,.8,.645],[.046,.022],.03,2,0),...T(C([.03,.83,.525],[.019,.03,.036],.025,2,0)),C([0,.786,.656],[.022,.02,.021],.015,2,0),C([0,.775,.664],[.019,.008,.016],.01,2,0),...T(C([.04,.892,.508],[.017,.01,.02],.015,2,0)),...T(rt(C([.0465,.876,.515],[.012,.012,.013],.006,2))),...T(Fo(C([.0478,.8835,.5165],[.0135,.0058,.0105],.004,2,0,[0,e,0]))),...T(Fo(C([.0478,.8685,.5165],[.012,.0045,.0095],.004,2,0,[0,e,0]))),...T(rt(C([.0105,.789,.68],[.0038,.0062,.0045],.003,2,2,[0,0,.4]))),rt(C([0,.767,.655],[.021,.0015,.024],.002,2,2)),o0([0,.8,.52],[0,.773,.642],[.024,.012],.02,3,0),C([0,.756,.598],[.009,.026,.027],.012,3,7),C([0,.722,.603],[.0075,.034,.019],.012,3,7),o0([0,.7,.606],[0,.668,.612],[.0065,.0015],.008,3,7)],n=[0,.68,.332],a=[0,-.669,.743],l=[...T(_0(C([.027,.848,.572],[.011,.013,.085],0,0,0,[.55,0,0]),{material:1,soft:.002,ragged:.002,grain:120,bones:[2]})),_0(C([0,.786,.655],[.038,.032,.034]),{material:1,soft:.004,ragged:.003,grain:90,bones:[2,3]}),...T(_0(C([.03,.62,-.44],[.034,.05,.04]),{material:1,soft:.004,ragged:.003,grain:80,bones:[1,4]})),_0(R0(n,[.12,.012,.12],.004,0,0,0,[.733,0,0]),{material:5,raise:.009,soft:.0015,bones:[2]})],i=ct({shapes:t,paints:l,step:.01,skeleton:Do.skeleton}),u=Ce(i,n,a,.012)||K0(n,ft(a,.05)),r=[[O0,{at:K0(u,[0,-.005,.004]),scale:.0075},[2,5]],[Ct([[0,.012],[.008,.01],[.014,-.012],[.016,-.024],[0,-.024]],18,.6),{at:K0(u,[0,-.008,.006])},[2,6]]];return[1,-1].forEach(s=>{r.push(...Ee([.0468*s,.876,.514],.0125,[.86*s,.1,.5],2,{iris:3,pupil:8,bar:!0}),[O0,{at:[.076*s,.925,.474],scale:[.052,.0055,.023],turn:[.4,-.5*s,.75*s]},[2,1]],[O0,{at:[.078*s,.9265,.4755],scale:[.025,.0045,.01],turn:[.4,-.5*s,.75*s]},[2,0]],[$0(cn([[.027,.893,.462],[.032,.94,.44],[.041,.975,.4],[.05,.99,.35],[.058,.982,.3],[.062,.962,.262]],s),[.017,.015,.012,.0085,.005,.002],12),{},[2,4]])}),zo([i,ct({shapes:o,paints:l,step:.0055,skeleton:Do.skeleton}),Co(r)])}},Dt=.38,to=[Math.sin(Dt),-Math.cos(Dt),0],Zt=[.185,1.415,-.01],zt=K0(Zt,ft(to,.29)),Nt=K0(zt,ft(to,.255)),Pt={skeleton:[[1,0,[0,.95,0]],[2,1,[0,1.06,-.01],.06],[3,2,[0,1.5,-.005],.035],[4,2,Zt,.05],[5,4,zt,.03],[6,2,qo(Zt),.05],[7,6,qo(zt),.03],[8,1,[.092,.92,0],.05],[9,8,[.098,.49,.012],.035],[10,1,[-.092,.92,0],.05],[11,10,[-.098,.49,.012],.035],[12,9,[.1,.09,-.005],.02],[13,11,[-.1,.09,-.005],.02],[14,5,Nt,.015],[15,7,qo(Nt),.015]],hips:.93,arm:{shoulder:Zt,elbow:zt,wrist:Nt,along:to,out:Dt,grip:.075},mesh(){let t=[C([0,.955,-.005],[.158,.105,.112],.05,1,2),...T(C([.072,.9,-.05],[.082,.09,.075],.04,1,2)),C([0,.865,0],[.09,.05,.075],.04,1,2),C([0,1.1,0],[.148,.13,.108],.06,2,1),C([0,1.27,0],[.168,.15,.112],.06,2,1),...T(C([.068,1.285,.048],[.07,.065,.055],.04,2,1)),...T(C([.085,1.33,-.05],[.075,.1,.055],.04,2,1)),...T(o0([.045,1.455,-.015],[.16,1.43,-.01],[.055,.048],.04,2,1)),...T(C(K0(Zt,[.012,-.015,0]),[.055,.08,.06],.03,4,1,[0,0,Dt]),4,6),...T(o0(Zt,zt,[.046,.039],.02,4,1),4,6),...T(C(K0(be(Zt,zt,.5),[0,0,.012]),[.039,.07,.04],.03,4,1,[0,0,Dt]),4,6),...T(o0(zt,Nt,[.037,.026],.015,5,0),5,7),...T(C(K0(be(zt,Nt,.3),[0,0,.006]),[.04,.07,.036],.025,5,0,[0,0,Dt]),5,7),...T(o0([.092,.93,0],[.098,.5,.012],[.088,.066],.025,8,2),8,10),...T(C([.098,.49,.024],[.06,.063,.058],.03,9,2),9,11),...T(o0([.098,.49,.012],[.1,.15,0],[.062,.06],.02,9,2),9,11),...T(C([.1,.14,0],[.065,.028,.068],.015,9,2),9,11),...T(o0([.1,.17,-.01],[.1,.08,-.004],[.05,.052],.015,12,3),12,13),...T(R0([.1,.053,.036],[.047,.041,.106],.016,.02,12,3),12,13),...T(C([.1,.044,.136],[.046,.032,.05],.018,12,3),12,13),...T(R0([.1,.01,.045],[.049,.01,.138],.006,.006,12,6),12,13),...T(R0([.1,.026,-.055],[.046,.02,.036],.008,.006,12,6),12,13)],e=[o0([0,1.43,-.015],[0,1.57,.005],[.057,.05],.03,3,0),C([0,1.665,-.012],[.074,.088,.094],.03,3,0),C([0,1.622,.028],[.064,.08,.072],.035,3,0),C([0,1.58,.035],[.057,.04,.062],.03,3,0),C([0,1.556,.074],[.027,.022,.022],.02,3,0),...T(C([.046,1.636,.058],[.022,.016,.02],.02,3,0)),C([0,1.688,.073],[.05,.012,.017],.02,3,0),...T(rt(C([.032,1.666,.084],[.018,.012,.014],.01,3))),...T(Fo(C([.032,1.676,.0745],[.0155,.0068,.0105],.004,3,0,[-.1,0,0]))),...T(Fo(C([.032,1.6555,.0745],[.0145,.0048,.0095],.004,3,0))),o0([0,1.673,.088],[0,1.633,.111],[.0075,.0125],.012,3,0),C([0,1.629,.11],[.0115,.0105,.0115],.008,3,0),...T(C([.0125,1.623,.1],[.0085,.0068,.0085],.006,3,0)),...T(rt(C([.0066,1.618,.1062],[.0032,.002,.0036],.002,3,11))),C([0,1.5975,.091],[.022,.0058,.01],.006,3,11),C([0,1.5865,.0885],[.0195,.0065,.0105],.006,3,11),...T(C([.075,1.646,-.008],[.011,.03,.019],.01,3,0,[0,-.3,0])),...T(rt(C([.082,1.645,-.004],[.005,.017,.01],.004,3)))],o=[];[[1,14],[-1,15]].forEach(([s,c])=>{let h=[s*Math.cos(Dt),Math.sin(Dt),0],p=[s*to[0],to[1],0],w=[s*Nt[0],Nt[1],Nt[2]],b=(B,M,A)=>K0(w,K0(ft(p,B),K0([0,0,M],ft(h,A)))),E=(B,M)=>K0(ft(p,Math.cos(M)*B),ft(h,-Math.sin(M)*B));o.push(o0(b(-.03,0,0),b(.012,0,0),[.026,.026],.01,c,0),R0(b(.05,0,0),[.014,.046,.041],.012,.01,c,0,[0,0,s*Dt]),C(b(.035,.022,-.008),[.016,.026,.018],.01,c,0,[0,0,s*Dt])),[[.03,.075],[.01,.082],[-.01,.077],[-.03,.063]].forEach(([B,M])=>{let A=b(.095,B,0),G=K0(A,ft(E(1,.12),M*.55)),L=K0(G,ft(E(1,.7),M*.45));o.push(o0(A,G,[.0088,.0078],.003,c,0),o0(G,L,[.0078,.0066],.003,c,0))}),o.push(o0(b(.02,.026,-.004),b(.055,.048,-.012),[.012,.0098],.006,c,0),o0(b(.055,.048,-.012),b(.085,.058,-.022),[.0098,.0082],.004,c,0))});let n={material:2,raise:.0065,soft:.0015,bones:[2]},a={material:7,raise:.004,soft:.003,ragged:.004,grain:90,bones:[3]},l=[_0(R0([0,1.035,0],[.25,.04,.25],.012),{...n,bones:[1,2]}),_0(R0([0,.94,0],[.25,.065,.25],.01),{material:2,soft:.002,bones:[2]}),_0(R0([0,1.21,.2],[.098,.155,.2],.025),n),_0(R0([0,1.265,.2],[.048,.042,.2],.008),{...n,raise:.0035,soft:.0012}),_0(R0([0,1.1,-.2],[.11,.07,.2],.03),n),...T(_0(R0([.092,1.41,.1],[.02,.065,.1],.004,0,0,0,[0,0,-.34]),n)),...T(_0(R0([.09,1.3,-.1],[.02,.17,.1],.004,0,0,0,[0,0,-.14]),n)),_0(C([0,1.452,-.006],[.072,.028,.07]),{material:1,raise:.006,soft:.002,bones:[2]}),...ln(_0(o0(K0(zt,ft(to,-.06)),K0(zt,ft(to,-.012)),[.066,.066]),{material:1,raise:.008,soft:.002}),[4],[6]),_0(R0([0,1.72,-.03],[.095,.048,.08],.03),a),_0(R0([0,1.66,-.085],[.09,.07,.05],.035),a),...T(_0(R0([.07,1.645,.008],[.008,.024,.007],.006),{...a,raise:.0015,soft:.004,ragged:.003,grain:140})),...T(_0(C([.033,1.6925,.084],[.018,.0048,.012],0,0,0,[0,0,-.12]),{...a,raise:.0025,soft:.0015,ragged:.0015,grain:160})),_0(C([0,1.567,.048],[.07,.056,.072]),{...a,raise:.008,soft:.004,ragged:.005}),_0(C([0,1.6025,.096],[.031,.0085,.02]),{...a,raise:.0035,soft:.002,ragged:.002,grain:140}),_0(C([0,1.5865,.095],[.016,.0055,.012]),{material:11,soft:.0015,bones:[3]})],i=ct({shapes:t,paints:l,step:.0095,skeleton:Pt.skeleton}),u=[0,1.712,-.012],r=[[Ct([[.09,.002],[.17,-.002],[.212,-.014],[.216,-.02],[.206,-.02],[.168,-.01],[.09,-.008]],56,.5,!1),{at:u},[3,4]],[Ct([[.095,-.01],[.093,.04],[.086,.078],[.072,.1],[.05,.11],[.022,.106],[0,.101]],48,.6),{at:u},[3,4]],[Ct([[.0955,0],[.0958,.026],[.0945,.028]],48,.6,!1),{at:K0(u,[0,.002,0])},[3,5]]];return[1,-1].forEach(s=>{r.push(...Ee([.032*s,1.6655,.069],.0118,[0,0,1],3,{white:8,iris:9,pupil:6,irisSize:.5}));let c=Ce(i,[.078*s,1.352,0],[0,0,1],.008);c&&r.push([O0,{at:c,scale:[.009,.009,.004]},[2,10]])}),zo([i,ct({shapes:e,paints:l,step:.0045,skeleton:Pt.skeleton}),ct({shapes:o,step:.004,skeleton:Pt.skeleton}),Co(r)])}},ze={joints:{leaves:[0,.03,0,0,1,0]},mesh(){let t=[[O0,{at:[0,.112,0],scale:[.084,.08,.084]},[0,0]],[$0([[0,.03,0],[0,0,0]],[.034,.03]),{},[0,3]]],e=uo(.15,.1,-.75,-.3,.04),o=uo(.17,.13,.55,-.45,.08);for(let n=0;n<6;n++){let a=n/6*2*Math.PI+.3;t.push([e.sheet,{at:[Math.sin(a)*.07,.035,Math.cos(a)*.07],turn:[0,a,0]},[0,1]])}for(let n=0;n<8;n++){let a=n/8*2*Math.PI,l=[Math.sin(a)*.088,.012,Math.cos(a)*.088],i=o.spine.slice(0,10);t.push([o.sheet,{at:l,turn:[.12,a,0]},[1,2]],[$0(i.map(([u,r,s])=>[u,r,s+.004]),i.map((u,r)=>.006*(1-r/11)),6),{at:l,turn:[.12,a,0]},[1,3]])}return Mt(t)}},z0={length:1.7,beam:.55,sheer:.17,rise:.12,keel:-.24,rocker:.25,thickness:.025,floor:-.143},I0={seat:.5,oarlocks:.8,near:1.25,cabbage:.12,cargo:1,lift:.1};function po(t){return z0.beam*Math.max(0,1-Math.abs(t)**2.4)**.62}function oo(t,e,o){let{length:n,sheer:a,rise:l,keel:i,rocker:u}=z0,r=Math.max(0,po(t)-o),s=a+l*t*t,c=i*(1-u*t*t)+o;return[n*t,s-(s-c)*Math.sin(e)**1.5,r*Math.cos(e)]}function Aa(t){return Math.max(0,po(t/z0.length)-z0.thickness)}function Vo(t,e){let o=I0.oarlocks/z0.length;return[e*I0.oarlocks,z0.sheer+z0.rise*o*o+I0.lift,t*po(o)]}function Fa(t,e){let{sheer:o,rise:n,keel:a,rocker:l,thickness:i}=z0,u=o+n*t*t,r=(u-e)/(u-a*(1-l*t*t)-i);return r>=1?0:Math.max(0,po(t)-i)*Math.cos(Math.asin(Math.max(0,r)**(1/1.5)))}function Ca(){let t=Qo(),e=40,o=[];for(let n=0;n<=e;n++){let a=-1.4+2.8*n/e,l=Fa(a/z0.length,z0.floor)*.97,i=z0.floor,u=z0.floor-.012;o.push([t.vertex([a,i,l],[0,1,0]),t.vertex([a,i,-l],[0,1,0]),t.vertex([a,i,l],[0,0,1]),t.vertex([a,u,l],[0,0,1]),t.vertex([a,i,-l],[0,0,-1]),t.vertex([a,u,-l],[0,0,-1])])}for(let n=0;n<e;n++){let[a,l]=[o[n],o[n+1]];t.quad(a[0],l[0],l[1],a[1],[0,1,0]),t.quad(a[2],l[2],l[3],a[3],[0,0,1]),t.quad(a[4],l[4],l[5],a[5],[0,0,-1])}return t.geometry()}function Qo(){let t=[],e=[],o=[];return{vertex(n,a){return t.push(n[0],n[1],n[2]),e.push(a[0],a[1],a[2]),t.length/3-1},quad(n,a,l,i,u){let r=E=>[t[E*3],t[E*3+1],t[E*3+2]],[s,c,h]=[r(n),r(a),r(l)],p=[c[0]-s[0],c[1]-s[1],c[2]-s[2]],w=[h[0]-s[0],h[1]-s[1],h[2]-s[2]],b=[p[1]*w[2]-p[2]*w[1],p[2]*w[0]-p[0]*w[2],p[0]*w[1]-p[1]*w[0]];b[0]*u[0]+b[1]*u[1]+b[2]*u[2]>=0?o.push(n,a,l,n,l,i):o.push(n,l,a,n,i,l)},geometry(){return{positions:new Float32Array(t),normals:new Float32Array(e),indices:t.length/3>65535?new Uint32Array(o):new Uint16Array(o),extra:null}}}}function vn(t,e){let a=Qo(),l=[],i=.001;for(let u=0;u<=56;u++){let r=-1+2*u/56,s=[];for(let c=0;c<=18;c++){let h=Math.PI*c/18,p=oo(r,h,t),w=oo(Math.min(1,r+i),h,t).map((G,L)=>G-oo(Math.max(-1,r-i),h,t)[L]),b=oo(r,h+i,t).map((G,L)=>G-oo(r,h-i,t)[L]),E=[b[1]*w[2]-b[2]*w[1],b[2]*w[0]-b[0]*w[2],b[0]*w[1]-b[1]*w[0]],B=(z0.sheer+z0.keel)/2,M=[0,p[1]-B,p[2]],A=Math.hypot(...E)||1;E=E.map(G=>G/A),E[1]*M[1]+E[2]*M[2]<0===e&&(E=E.map(G=>-G)),s.push({index:a.vertex(p,E),n:E})}l.push(s)}for(let u=0;u<56;u++)for(let r=0;r<18;r++){let s=l[u][r],c=s.n;a.quad(s.index,l[u+1][r].index,l[u+1][r+1].index,l[u][r+1].index,c)}return a.geometry()}function za(){let e=Qo();return[0,Math.PI].forEach(o=>{let n=null;for(let a=0;a<=56;a++){let l=-1+2*a/56,i=e.vertex(oo(l,o,0),[0,1,0]),u=e.vertex(oo(l,o,z0.thickness),[0,1,0]);n&&e.quad(n[0],i,u,n[1],[0,1,0]),n=[i,u]}}),e.geometry()}var De={mesh(){let{length:t,sheer:e,rise:o,keel:n,rocker:a}=z0,l=s=>{let c=[];for(let h=0;h<=24;h++){let p=-.96+1.92*h/24;c.push([t*p,e+o*p*p+.012,s*(po(p)+.008)])}return $0(c,c.map(()=>.016),8)},i=s=>{let c=Aa(s)*.92;return[$e(.11,.016,c,.012,2),{at:[s,z0.floor+.285,0]},[0,1]]},u=[[vn(0,!0),{},[0,0]],[vn(z0.thickness,!1),{},[0,1]],[za(),{},[0,3]],[l(1),{},[0,3]],[l(-1),{},[0,3]],[Ca(),{},[0,2]],i(I0.seat),i(-I0.seat)];[-1,1].forEach(s=>{u.push([$0([[s*t,n*(1-a),0],[s*(t+.025),e+o+.035,0]],[.024,.02],8),{},[0,3]])});let r=[];for(let s=0;s<=16;s++){let c=-.97+1.94*s/16;r.push([t*c,n*(1-a*c*c)-.01,0])}return u.push([$0(r,r.map(()=>.02),6),{},[0,3]]),[-1,1].forEach(s=>[-1,1].forEach(c=>{let[h,p,w]=Vo(c,s);u.push([$0([[h,p-I0.lift,w],[h,p-.008,w]],[.012,.012],6),{},[0,4]],[en(.024,.006,16,6),{at:[h,p,w],turn:[0,0,Math.PI/2]},[0,4]])})),Mt(u)},lid(){let e=Qo(),o=null;for(let n=0;n<=56;n++){let a=-1+2*n/56,l=z0.sheer+z0.rise*a*a-.012,i=Math.max(0,po(a)-z0.thickness),u=e.vertex([z0.length*a,l,i],[0,1,0]),r=e.vertex([z0.length*a,l,-i],[0,1,0]);o&&e.quad(o[0],u,r,o[1],[0,1,0]),o=[u,r]}return Mt([[e.geometry(),{},[0,0]]])}},gn={mesh(){return Mt([[$0([[0,0,-.74],[0,0,-.6]],[.02,.02],10),{},[0,1]],[$0([[0,0,-.6],[0,0,.3],[0,0,1.22]],[.022,.024,.019],10),{},[0,0]],[$0([[0,0,-.06],[0,0,.09]],[.028,.028],10),{},[0,1]],[O0,{at:[0,0,1.43],scale:[.01,.078,.25]},[0,0]]])}},Be={joints:{tail:[0,0,-.07,0,1,0]},mesh(){let e=[[Ct([[0,-.085],[.012,-.075],[.026,-.045],[.032,-.005],[.028,.035],[.017,.065],[0,.085]],18,1.2),{scale:[.72,1,1],turn:[Math.PI/2,0,0]},[0,0]],[O0,{at:[0,-.011,.004],scale:[.02,.02,.064]},[0,1]],[O0,{at:[0,.017,-.098],scale:[.004,.028,.017],turn:[.65,0,0]},[1,2]],[O0,{at:[0,-.017,-.098],scale:[.004,.028,.017],turn:[-.65,0,0]},[1,2]],[O0,{at:[0,.031,-.004],scale:[.003,.016,.03],turn:[-.35,0,0]},[0,2]]];return[1,-1].forEach(o=>{e.push([O0,{at:[.021*o,-.012,.028],scale:[.013,.003,.016],turn:[0,0,.5*o]},[0,2]],[O0,{at:[.0175*o,.007,.052],scale:.0058},[0,3]])}),Mt(e)}};function xn({stones:t=[],cattails:e=[],bushes:o=[],flowers:n=[]}){let a=_t(1,14,9),l=_t(1,16,10),i=_t(1,6,4),u=[];return t.forEach(([r,s,c,h,p,w,b,E])=>{u.push([a,{at:[r,s,c],scale:[h,p,w],turn:[.25*Math.sin(b*3),b,.2*Math.cos(b*5)]},[0,E?1:0]])}),e.forEach(([r,s,c,h,p,w])=>{let b=Math.sin(w)*p,E=Math.cos(w)*p,B=M=>[r+b*M*M,s+h*M,c+E*M*M];u.push([$0([B(0),B(.45),B(.8),B(1.08)],[.004,.0035,.003,.001],6),{},[0,2]],[$0([B(.76),B(.95)],[.0095,.0095],8),{},[0,3]]);for(let M=0;M<2;M++){let A=w+(M?2.2:-1.9),G=uo(h*(.75+.15*M),.011,.75,-.3,0,7,2).sheet;u.push([G,{at:[r,s,c],turn:[0,A,0]},[0,2]])}}),o.forEach(([r,s,c,h])=>{[[0,.55,0,.62],[.45,.4,.15,.48],[-.42,.42,.1,.5],[.1,.36,.45,.46],[-.15,.4,-.4,.5],[.25,.86,-.05,.42],[-.22,.8,.15,.4]].forEach(([p,w,b,E],B)=>{u.push([l,{at:[r+p*h,s+w*h,c+b*h],scale:E*h},[0,B%3===1?5:4]])})}),n.forEach(([r,s,c,h,p])=>{u.push([$0([[r,s,c],[r,s+h,c]],[.0022,.0018],4),{},[0,2]]);for(let w=0;w<5;w++){let b=w/5*2*Math.PI;u.push([i,{at:[r+Math.sin(b)*.009,s+h+.002,c+Math.cos(b)*.009],scale:[.0072,.002,.0044],turn:[0,b-Math.PI/2,0]},[0,p?7:6]])}u.push([i,{at:[r,s+h+.003,c],scale:[.0048,.003,.0048]},[0,p?3:7]])}),Mt(u)}function wn(t){let e=_t(1,18,12),o=[];return t.forEach(([n,a,l,i,u,r],s)=>{let c=Math.sin(r)*u,h=Math.cos(r)*u,p=E=>[n+c*E*E,a+i*.6*E,l+h*E*E],w=p(1);o.push([$0([p(0),p(.35),p(.7),p(1)],[i*.045,i*.034,i*.026,i*.018],10),{},[0,0]],[$0([[n,a-.03,l],[n,a+i*.07,l]],[i*.075,i*.046],10),{},[0,0]]);for(let E=0;E<4;E++){let B=r+E*1.7+s*.9,M=p(.5+.13*E),A=i*(.2+.04*(E%2)),G=[M[0]+Math.sin(B)*A,M[1]+i*.16,M[2]+Math.cos(B)*A],L=[(M[0]+G[0])/2,(M[1]+G[1])/2+i*.02,(M[2]+G[2])/2];o.push([$0([M,L,G],[i*.016,i*.012,i*.007],6),{},[0,0]])}[[0,.16,0,.3],[.22,.1,.06,.24],[-.2,.12,.1,.25],[.05,.12,.22,.24],[-.06,.1,-.22,.25],[.16,.28,-.1,.2],[-.14,.3,-.04,.2],[.02,.36,.08,.18],[.3,-.04,-.14,.17],[-.3,-.02,.18,.17],[.12,-.05,.3,.16]].forEach(([E,B,M,A],G)=>{let L=r+s,R=E*Math.cos(L)+M*Math.sin(L),F=-E*Math.sin(L)+M*Math.cos(L);o.push([e,{at:[w[0]+R*i,w[1]+B*i,w[2]+F*i],scale:[A*i,A*i*.82,A*i]},[0,G%3===1?2:1]])})}),Mt(o)}function Mn(){let o=[0,.012,0],n=[0,1,0],a=[];for(let c=0;c<=30;c++){let h=.275+c/30*(2*Math.PI-.55),p=Math.sin(h),w=Math.cos(h);o.push(p*.86,.008,w*.86,p,.05,w),n.push(0,1,0,-p*.35,.94,-w*.35)}for(let c=0;c<30;c++){let h=1+c*2,p=h+2;a.push(0,h,p,h,h+1,p,p,h+1,p+1)}let l={positions:new Float32Array(o),normals:new Float32Array(n),indices:new Uint16Array(a)},i=uo(.42,.13,-.45,-.25,0,4,3).sheet,u=uo(.34,.11,-.5,-.25,0,4,3).sheet,r=[.12,.03,-.16],s=[[l,{},[0,0]],[O0,{at:[r[0],.09,r[2]],scale:[.08,.06,.08]},[2,0]]];for(let c=0;c<8;c++)s.push([i,{at:r,turn:[1.05,c/8*2*Math.PI,0]},[1,0]]);for(let c=0;c<6;c++)s.push([u,{at:r,turn:[.5,c/6*2*Math.PI+.4,0]},[1,0]]);return Mt(s)}var $o=2*Math.PI,Xo=t=>Math.min(1,Math.max(0,t)),En=t=>t*t*(3-2*t),P0=(t,e,o)=>En(Xo((o-t)/(e-t))),eo=(t,e,o,n)=>n<e?P0(t,e,n):1-P0(e,o,n),yn=t=>t-$o*Math.round(t/$o),no=7,Bo=.72,Yo=3,Da={w:.6,g:.5},Ba={w:.54,g:.45},ka=[[1.84,1.05],[1.74,.76],[1.77,.54],[1.885,.43]],Ia=[[1.79,-.02],[1.76,.4],[1.81,.79]],Ta=[[1.92,-.2],[1.99,.01]],ke=.55,bn=.09,La=.148;function Pa(t){let e=[],o=i=>t[Math.min(t.length-1,Math.max(0,i))];for(let i=0;i<t.length-1;i++){let[u,r,s,c]=[o(i-1),o(i),o(i+1),o(i+2)];for(let h=0;h<16;h++){let p=h/16;e.push([0,1].map(w=>.5*(2*r[w]+(s[w]-u[w])*p+(2*u[w]-5*r[w]+4*s[w]-c[w])*p*p+(3*r[w]-u[w]-3*s[w]+c[w])*p*p*p)))}}e.push(o(t.length-1));let n=[0];for(let i=1;i<e.length;i++)n.push(n[i-1]+Math.hypot(e[i][0]-e[i-1][0],e[i][1]-e[i-1][1]));let a=i=>{let u=1;for(;u<n.length-1&&n[u]<i;)u+=1;let r=Xo((i-n[u-1])/Math.max(1e-6,n[u]-n[u-1]));return[0,1].map(s=>e[u-1][s]+(e[u][s]-e[u-1][s])*r)},l=n[n.length-1];return[l,i=>{let[u,r]=a(i),[s,c]=a(Math.max(0,i-.04)),[h,p]=a(Math.min(l,i+.04));return[u,r,Math.atan2(h-s,p-c)]}]}function Ie(t,[e,o],n,a,l,i){let[u,r]=Pa([[e,o],...a]),s=i+1.25*u/Da[t],c=r(u),h=Math.atan2(l[0]-c[0],l[1]-c[1]);return{end:s,yaw:h,at:[c[0],c[1]],walk(p,w){let b=Xo((p-i)/(s-i)),E=u*(.75*b+.25*En(b)+.12*Math.sin($o*b)*-.5),[B,M,A]=r(E),G=P0(i-.25,i+.45,p),L=P0(s-.45,s+.05,p),R=n+yn(A-n)*G;w.x=B,w.z=M,w.yaw=R+yn(h-R)*L,w.walk=Math.min(P0(i-.2,i+.15,p),1-P0(s-.2,s+.1,p)),w.phase=E/Ba[t]*$o}}}function An(t,e,o){let n=M=>M.map(([A,G])=>[t*A,G]),a=!!e.w,i=!!e.c?Ie("g",e.g,o,n(ka),e.c,.45):null,u=i?i.end+.4:0,r=i?[i.at[0]+Math.sin(i.yaw)*.14,i.at[1]+Math.cos(i.yaw)*.14]:[e.g[0]+Math.sin(o)*.17,e.g[1]+Math.cos(o)*.17],s=null,c=1/0;if(a){let M=n(i?Ta:Ia),A=Ie("w",e.w,o,M,r,0);s=Ie("w",e.w,o,M,r,Math.max(.55,u+Yo*Bo-A.end-.2)),c=s.end+.12}let h=i?{yaw:i.yaw,at:i.at}:{yaw:o,at:e.g},p=c+.3,w=p+.72,b=a&&(s.at[0]-h.at[0])*Math.cos(h.yaw)-(s.at[1]-h.at[1])*Math.sin(h.yaw)>0?1:-1,E=u+(a?Yo:no)*Bo,B={w(M,A){s.walk(M,A);let G=eo(c-.16,c+.12,c+.85,M);A.prowl=P0(s.end-2.2,s.end-1.2,M)*(1-P0(c+.5,c+1.2,M)),A.lunge=G,A.jaws=eo(c-.22,c-.02,c+.1,M)*.6-P0(c,c+.1,M)*(1-P0(c+.5,c+.8,M))*.12,A.shake=P0(c+.1,c+.2,M)*(1-P0(c+.45,c+.6,M)),A.sniff=eo(w+.35,w+.9,w+2.4,M),A.x+=Math.sin(A.yaw)*(.09*G-.05*P0(c+.5,c+1.1,M)),A.z+=Math.cos(A.yaw)*(.09*G-.05*P0(c+.5,c+1.1,M)),A.notice=P0(0,.4,M)*(1-P0(s.end-2.4,s.end-1.6,M))},g(M,A){if(i){i.walk(M,A);let O=Math.min((a?Yo:no)-1e-6,Math.max(0,(M-u)/Bo)),X=O%1,N=M>u&&M<E?1:0;A.graze=P0(i.end-.15,u,M)*(1-P0(E,E+.6,M)),A.low=(O/no)**.8,A.gape=N*eo(0,.17,.3,X),A.tug=N*eo(.26,.42,.66,X),A.chew=Math.max(N*P0(.5,.62,X),P0(E,E+.4,M))*(1-P0(c-.1,c,M)),A.x+=Math.sin(A.yaw)*.035*A.low*A.graze,A.z+=Math.cos(A.yaw)*.035*A.low*A.graze}if(!a)return;let G=Xo((M-p)/(w-p)),L=Math.max(0,M-w),R=M>w?.09*Math.exp(-7*L)*Math.abs(Math.sin(14*L)):0,F=Math.min(1.53,Math.PI/2*G**2.3)-R;A.startle=eo(c-.55,c-.2,p+.3,M),A.away=b,A.graze*=1-P0(c-.5,c-.15,M),A.buckle=eo(c,c+.25,w,M),A.fall=b*Math.max(0,F),A.slump=P0(w-.1,w+.45,M);let S=bn*(1-Math.cos(F))+ke*Math.sin(F)*(1-.12*G);A.aside=-b*S,A.sunk=Math.max(ke*Math.cos(F)+bn*Math.sin(F),La)-ke},c(){}};return{end:a?w+2.6:E+.8,told:a?w+.25:u+2.2*Bo,pose:(M,A,G)=>B[M](A,G),eaten(M){if(!i||M<=u)return 0;let A=Math.min(a?Yo:no,(M-u)/Bo),G=Math.floor(A);return G+(A>G?P0(.2,.32,A-G):0)},from:i?Math.atan2(i.at[0]-e.c[0],i.at[1]-e.c[1]):0}}var Ga=2*Math.PI,Bt=(t,e,o)=>Math.min(o,Math.max(e,t)),zn=t=>t*t*(3-2*t),ko=(t,e,o)=>{let n=t-e;return n-=Math.round(n),Math.exp(-(n/o)*(n/o))},te=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],Fn=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],Ot=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],Zo=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],ao=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],vo=t=>Ot(t,1/(Math.hypot(t[0],t[1],t[2])||1));function Cn([t,e,o],n){let a=Math.cos(n),l=Math.sin(n),i=1-a;return[a+t*t*i,t*e*i-o*l,t*o*i+e*l,e*t*i+o*l,a+e*e*i,e*o*i-t*l,o*t*i-e*l,o*e*i+t*l,a+o*o*i]}function Ha(t,e){let o=new Array(9);for(let n=0;n<3;n++)for(let a=0;a<3;a++)o[n*3+a]=t[n*3]*e[a]+t[n*3+1]*e[3+a]+t[n*3+2]*e[6+a];return o}function Sa(t,e,o,n){let a=te(t,e),l=te(o,n),i=new Array(9);for(let u=0;u<3;u++)for(let r=0;r<3;r++)i[u*3+r]=o[u]*t[r]+n[u]*e[r]+l[u]*a[r];return i}var _a=(t,e)=>{let o=[e[0]-t[3],e[1]-t[7],e[2]-t[11]];return[t[0]*o[0]+t[4]*o[1]+t[8]*o[2],t[1]*o[0]+t[5]*o[1]+t[9]*o[2],t[2]*o[0]+t[6]*o[1]+t[10]*o[2]]},Na=(t,e)=>[t[0]*e[0]+t[4]*e[1]+t[8]*e[2],t[1]*e[0]+t[5]*e[1]+t[9]*e[2],t[2]*e[0]+t[6]*e[1]+t[10]*e[2]];function oe(t,{parent:e,upper:o,lower:n},a,l,i,u,r=0){let s=r0=>[r0[0]*l,r0[1],r0[2]],c=s(a.shoulder),h=s(a.elbow),p=Zo(s(a.wrist),Ot(s(a.along),a.grip)),w=Math.hypot(...ao(h,c)),b=Math.hypot(...ao(p,h)),E=vo(ao(h,c)),B=vo(te(E,[0,0,1])),M=t.bone(e),A=_a(M,i),G=Na(M,u),L=ao(A,c),R=Bt(Math.hypot(...L),Math.abs(w-b)+.001,w+b-1e-4),F=vo(L),S=ao(G,Ot(F,Fn(G,F)));Math.hypot(...S)<1e-6&&(S=ao([0,-1,0],Ot(F,-F[1]))),S=vo(S);let O=Math.acos(Bt((w*w+R*R-b*b)/(2*w*R),-1,1)),X=Zo(Ot(F,Math.cos(O)),Ot(S,Math.sin(O))),N=vo(ao(Zo(c,Ot(F,R)),Zo(c,Ot(X,w)))),q=vo(te(S,F)),P=Math.acos(Bt(Fn(X,N),-1,1));t.orient(o,Sa(E,B,X,q)),t.orient(n,Ha(Cn(B,P),Cn(E,r)))}function Dn(t,e,o,n,a=0){let l=Bt(Math.hypot(t,e),.05,o+n-1e-4),i=Math.atan2(-e,-t),u=Math.acos(Bt((o*o+l*l-n*n)/(2*o*l),-1,1)),r=i-u,s=Math.PI-Math.acos(Bt((o*o+n*n-l*l)/(2*o*n),-1,1));return[r,s,-(r+s)+a]}function Bn(t,e,o,n){return[-o*Math.cos(t)-n*Math.cos(t+e),-o*Math.sin(t)-n*Math.sin(t+e)]}function kn(t,e,o=0){let n=[t,t+Math.PI].map(a=>{let l=(a/Ga%1+1)%1,i=ko(l,.72,.13),u=-(.38*Math.cos(a)+.02+.55*o*i)*e,r=(.1+.25*ko(l,.12,.06)+(1.05+.9*o)*i)*e,s=(-.28*ko(l,0,.045)+.45*ko(l,.62,.06)-.12*ko(l,.82,.08))*e;return{hip:u,knee:r,foot:s,swing:.3*Math.cos(a)*e}});return{legs:n,arms:n.map(a=>a.swing),elbows:n.map(a=>.25+.3*Math.max(0,-a.swing)),twist:.08*Math.sin(t)*e}}function Te(t,e=.62){let o=(t%1+1)%1;if(o<e)return[1-2*o/e,0];let n=(o-e)/(1-e);return[-1+2*zn(n),Math.sin(Math.PI*n)]}function ee(t){let e=t<.22?Math.sin(Math.PI/2*(t/.22)):t<.3?1-(t-.22)/.08:t>.86?Math.sin(Math.PI*((t-.86)/.14))*.6:0,o=Bt((t-.22)/.64,0,1);return{crouch:e,flight:zn(o),height:Math.sin(Math.PI*o),tuck:Math.sin(Math.PI*Bt((t-.25)/.45,0,1)),push:Math.sin(Math.PI*Bt((t-.18)/.3,0,1)),land:Math.sin(Math.PI*Bt((t-.6)/.35,0,1))}}var ne=4,Io=24,Oa=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aRoot;
layout(location = 4) in vec4 aSkin;
layout(location = 5) in vec4 aFlow;
layout(location = 6) in vec4 aLight;
layout(location = 7) in vec4 aDark;
layout(location = 8) in vec4 aHang;
${on}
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
`,Ra=`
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
`;function Ja(){let t=[],e=[];for(let o=0;o<=ne;o++)if(t.push(-1,o/ne,0,1,o/ne,0),o<ne){let n=o*2;e.push(n,n+1,n+2,n+1,n+3,n+2)}return{positions:new Float32Array(t),normals:new Float32Array(t.length),indices:new Uint16Array(e),extra:null}}function Ua(t){let e=t;return()=>{e=e+1831565813|0;let o=Math.imul(e^e>>>15,1|e);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}var Le=(t,e)=>{let o=Math.round(t.extra[e*4]);return{bones:o,bone:t.extra[e*4+2]>.5?o>>4:o&15,weight:t.extra[e*4+2],material:Math.round(t.extra[e*4+1])&15}};function In(t,e){let o=t.positions.length/3,{positions:n,normals:a}=t,l=t.skin;t.skin=new Float32Array(o*4),t.flow=new Float32Array(o*3);for(let i=0;i<o;i++){let{bone:u,material:r}=Le(t,i),s=e([n[i*3],n[i*3+1],n[i*3+2]],[a[i*3],a[i*3+1],a[i*3+2]],u,r);t.skin.set(s?s.skin:l?l.subarray(i*4,i*4+4):[1,1,1,0],i*4),t.flow.set(s?s.flow:[0,0,0],i*3)}return t}function Tn(t,e,o,n=1){let a=Ua(n),{positions:l,normals:i,indices:u}=t,r=u.length/3,s=new Float64Array(r+1),c=(F,S,O)=>[0,1,2].map(X=>F[u[S*3]*3+X]*O[0]+F[u[S*3+1]*3+X]*O[1]+F[u[S*3+2]*3+X]*O[2]),h=(F,S)=>{let O=c(i,F,S),X=Math.hypot(...O)||1;return O.map(N=>N/X)},p=[1/3,1/3,1/3];for(let F=0;F<r;F++){let[S,O,X]=[u[F*3]*3,u[F*3+1]*3,u[F*3+2]*3],N=[l[O]-l[S],l[O+1]-l[S+1],l[O+2]-l[S+2]],q=[l[X]-l[S],l[X+1]-l[S+1],l[X+2]-l[S+2]],P=Math.hypot(N[1]*q[2]-N[2]*q[1],N[2]*q[0]-N[0]*q[2],N[0]*q[1]-N[1]*q[0])/2,{bone:r0,material:Y}=Le(t,u[F*3]),k=P>0?e(c(l,F,p),h(F,p),r0,Y):null;s[F+1]=s[F]+(k?P*k.density:0)}let w=[];for(let F=0,S=0;F<o;F++){let O=(F+a())/o*s[r];for(;S<r-1&&s[S+1]<O;)S+=1;let X=Math.sqrt(a()),N=a(),q=[1-X,X*(1-N),X*N],P=u[S*3+(q[0]>q[1]&&q[0]>q[2]?0:q[1]>q[2]?1:2)],{bones:r0,bone:Y,weight:k,material:J}=Le(t,P),$=c(l,S,q),p0=h(S,q),d0=e($,p0,Y,J);d0&&w.push({place:$,out:p0,s:d0,bones:r0,weight:k,under:a()<d0.under})}for(let F=w.length-1;F>0;F--){let S=Math.floor(a()*(F+1));[w[F],w[S]]=[w[S],w[F]]}let b=w.filter((F,S)=>S%12===0).map(({place:F,out:S,s:O})=>({place:F,out:S,length:O.length*(.85+.35*a()),flow:Wa(O.flow,S,(a()-.5)*2*O.stray),tone:a(),rise:.6+.8*a(),curl:a()-.5})),E=.04,B=[0,1,2].map(F=>b.reduce((S,O)=>Math.min(S,O.place[F]),1/0)-E),M=[0,1,2].map(F=>Math.floor((b.reduce((S,O)=>Math.max(S,O.place[F]),-1/0)-B[F])/E)+2),A=F=>F.map((S,O)=>Math.min(M[O]-2,Math.max(1,Math.floor((S-B[O])/E)))),G=new Int32Array(M[0]*M[1]*M[2]).fill(-1),L=new Int32Array(b.length);b.forEach(({place:F},S)=>{let[O,X,N]=A(F),q=O+M[0]*(X+M[1]*N);L[S]=G[q],G[q]=S});let R=new Float32Array(w.length*Io);return w.forEach(({place:F,out:S,s:O,bones:X,weight:N,under:q},P)=>{let[r0,Y,k]=A(F),{flow:J}=O,$=null,p0=1/0,d0=1/0;for(let b0=0;b0<27;b0++){let x0=r0+b0%3-1+M[0]*(Y+Math.floor(b0/3)%3-1+M[1]*(k+Math.floor(b0/9)-1));for(let y=G[x0];y>=0;y=L[y]){let g=b[y],[z,W,v0]=[g.place[0]-F[0],g.place[1]-F[1],g.place[2]-F[2]],c0=z*J[0]+W*J[1]+v0*J[2],B0=Math.sqrt(Math.max(0,z*z+W*W+v0*v0-.86*c0*c0));B0<d0&&g.out[0]*S[0]+g.out[1]*S[1]+g.out[2]*S[2]>.5&&(d0=Math.max(B0,p0),B0<p0&&(d0=p0,p0=B0,$=g))}}let L0=Math.min(.92,Math.max(.08,O.mean)),w0=Ka(P,n),D0=O.length*(.8+.4*w0(1)),N0=J,{light:tt,dark:a0,lift:Y0}=O,st=O.width*(.75+.5*w0(2)),y0=w0(3),E0=.3*(w0(4)-.5);if($){let b0=O.clump*Math.min(1,Math.max(0,1.8-p0/D0)),x0=Math.min(1,Math.max(0,(p0/Math.max(d0,1e-6)-.45)/.55));N0=To(J.map((g,z)=>g+(($.place[z]+$.flow[z]*$.length-F[z])/D0-g)*b0),S),y0=y0<.8?$.tone:(y0-.8)/.2,Y0*=$.rise*(1-.35*x0),E0+=.35*$.curl;let y=1-O.clump*.95*x0*x0;tt=tt.map(g=>g*y),a0=a0.map(g=>g*y)}let M0=y0**(1/L0-1);if(q){let b0=tt.map((x0,y)=>.62*a0[y]**(1-L0)*x0**L0);tt=b0,a0=b0,D0*=.72,Y0*=.5,st*=1.35,M0=1}else w0(5)<.07&&(D0*=1.3,Y0*=1.7,st*=.55);R.set([...F,D0,...S,st,...N0,w0(6),...tt,X,...a0,N,Y0*(.8+.4*w0(7)),O.hang,E0,Math.round(M0*63)*64+Math.round(L0*63)+Math.min(.98,O.deep)],P*Io)}),R}function Ka(t,e){return o=>{let n=Math.imul(t*8+o+e*65537,2654435761);return n=Math.imul(n^n>>>15,2246822519),n=Math.imul(n^n>>>13,3266489917),((n^n>>>16)>>>0)/4294967296}}function Wa(t,e,o){let n=Math.cos(o),a=Math.sin(o),l=[t[0]*n+(e[1]*t[2]-e[2]*t[1])*a,t[1]*n+(e[2]*t[0]-e[0]*t[2])*a,t[2]*n+(e[0]*t[1]-e[1]*t[0])*a];return To(l,e)}function To(t,e){let o=t[0]*e[0]+t[1]*e[1]+t[2]*e[2],n=[t[0]-o*e[0],t[1]-o*e[1],t[2]-o*e[2]],a=Math.hypot(...n);return a>1e-4?n.map(l=>l/a):[0,-1,0]}function Ln(t,e,o=e.length/Io){let{gl:n}=t,a=e.length/Io,l=null,i=1;return{dim(u){i=u},gpu(){let u=Xt(n,n.ARRAY_BUFFER,e);l={mesh:At(n,Ja(),{buffer:u,stride:Io*4,attributes:[3,4,5,6,7,8].map((r,s)=>({location:r,size:4,offset:s*16}))}),program:t.program({vertex:Oa,fragment:Ra})}},draw(u,{place:r,scale:s,tilt:c,matrices:h,tint:p,flash:w,glow:b,rim:E}){let{program:B,uniforms:M}=l.program.color,{eye:A,projection:G}=t.camera,L=t.renderHeight*.5*G[5]*s[0]/Math.max(.1,Math.hypot(A[0]-r[0],A[1]-r[1],A[2]-r[2])),R=Math.min(1,Math.max(.16,L/850))*(u==="reflection"?.34:1),F=Math.min(a,Math.ceil(o*R));n.useProgram(B),n.uniform4fv(M.uPlace,r),n.uniform4fv(M.uScale,s),n.uniform2fv(M.uTilt,c),n.uniform4fv(M.uBones,h),n.uniform3fv(M.uTint,p),n.uniform1f(M.uFlash,w),n.uniform1f(M.uGlow,b),n.uniform3fv(M.uRim,E),n.uniform1f(M.uDim,i),n.uniform1f(M.uWide,Math.sqrt(o/F)),n.disable(n.CULL_FACE),n.enable(n.SAMPLE_ALPHA_TO_COVERAGE),Ft(n,l.mesh,F),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.enable(n.CULL_FACE)}}}var Pn=96e3,Go=[0,.855,.68],t0=(t,e,o)=>[Go[0]+t,Go[1]+e,Go[2]+o],Po={outer:.0125,inner:.0165,upper:.0062,lower:.0068,rows:[[-2e-4,1e-4,10],[3e-4,6e-4,10],[.0016,9e-4,10],[.0016,9e-4,11],[.0028,8e-4,11],[.0046,3e-4,11],[.0075,-.0055,11]]},Rt={at:t=>t0(.0387*t,.0012,-.0032),radius:.0115,axis:t=>[.2*t,.2,.9592],slant:.5},Gt=[[1,0,[0,.59,0]],[2,1,[0,.64,.22],.1],[3,2,[0,.82,.515],.05],[4,3,t0(0,-.05,-.045),.01],[5,1,[.085,.54,.2],.07],[6,5,[.08,.15,.235],.03],[7,1,[-.085,.54,.2],.07],[8,7,[-.08,.15,.235],.03],[9,1,[.08,.59,-.2],.08],[10,9,[.093,.415,-.135],.05],[13,10,[.085,.235,-.32],.03],[11,1,[-.08,.59,-.2],.08],[12,11,[-.093,.415,-.135],.05],[14,12,[-.085,.235,-.32],.03],[15,1,[0,.67,-.29],.04]];function qa(){let t=(h,p,w,b)=>[...T(C([h,.036,p],[.046,.035,.058],.02,w,0),w,b),...[-.0325,-.011,.011,.0325].flatMap((E,B)=>T(C([h+E,.022,p+(B%3?.05:.036)],[.0138,.0205,.028],.006,w,0),w,b))],e=[C([0,.585,.16],[.125,.16,.165],.07,1,0),C([0,.57,.02],[.126,.168,.17],.07,1,0),C([0,.575,-.12],[.116,.165,.15],.07,1,0),C([0,.588,-.215],[.115,.12,.1],.06,1,0),C([0,.7,.17],[.075,.055,.11],.06,1,0),...T(C([.082,.59,.2],[.052,.125,.08],.05,1,0,[.25,0,0])),C([0,.465,.24],[.072,.06,.07],.05,1,0),o0([0,.645,.25],[0,.79,.49],[.13,.105],.06,2,0),C([0,.605,.41],[.118,.152,.115],.06,2,0),C([0,.755,.35],[.085,.06,.12],.05,2,0),...T(o0([.085,.54,.2],[.086,.4,.21],[.068,.05],.04,5,0),5,7),...T(C([.088,.415,.185],[.032,.038,.034],.03,5,0),5,7),...T(o0([.086,.4,.21],[.08,.15,.235],[.048,.034],.03,5,0),5,7),...T(C([.08,.15,.24],[.035,.034,.036],.02,6,0),6,8),...T(o0([.08,.145,.24],[.08,.06,.26],[.033,.034],.015,6,0),6,8),...t(.08,.28,6,8),...T(o0([.08,.59,-.2],[.093,.415,-.135],[.098,.06],.05,9,0),9,11),...T(C([.085,.51,-.225],[.066,.145,.105],.05,9,0,[-.25,0,0]),9,11),...T(o0([.093,.415,-.135],[.085,.235,-.32],[.058,.034],.035,10,0),10,12),...T(C([.09,.375,-.195],[.044,.08,.058],.03,10,0,[.7,0,0]),10,12),...T(C([.085,.235,-.327],[.03,.035,.035],.02,13,0),13,14),...T(o0([.085,.23,-.322],[.083,.06,-.29],[.03,.031],.015,13,0),13,14),...t(.083,-.262,13,14),o0([0,.67,-.29],[0,.58,-.345],[.036,.042],.04,15,0),o0([0,.58,-.345],[0,.4,-.37],[.042,.042],.03,15,0),o0([0,.4,-.37],[0,.27,-.365],[.042,.02],.03,15,0)],o=[C(t0(0,-.004,-.083),[.061,.054,.082],.04,3,0),...T(C(t0(.036,.02,-.105),[.034,.036,.05],.03,3,0)),...T(C(t0(.05,.036,-.112),[.026,.031,.04],.03,3,0)),C(t0(0,.01,-.026),[.049,.027,.05],.03,3,0),...T(C(t0(.033,.0165,-.004),[.023,.0105,.019],.015,3,0,[0,.25,.1])),...T(C(t0(.047,-.023,-.036),[.023,.022,.048],.03,3,0)),...T(C(t0(.045,-.052,-.055),[.028,.034,.042],.035,3,0)),o0(t0(0,-.0255,-.005),t0(0,-.037,.09),[.035,.0255],.03,3,0),C(t0(0,-.009,.045),[.017,.011,.06],.015,3,0),...T(C(t0(.019,-.0495,.082),[.0214,.0252,.031],.012,3,0)),...T(C(t0(.029,-.055,.038),[.0125,.018,.052],.014,3,0)),C(t0(0,-.056,.081),[.0135,.0192,.0225],.008,3,0),...T(rt(C(t0(.0395,.001,.0125),[.0215,.0145,.0155],.006,3))),...T(C(t0(.082,.047,-.1),[.0265,.036,.0125],.016,3,0,[-.05,.4,-.3])),...T(C(t0(.0945,.075,-.103),[.0175,.0285,.0085],.012,3,0,[-.05,.4,-.35])),...T(rt(C(t0(.092,.053,-.0895),[.0165,.036,.0095],.004,3,0,[-.05,.4,-.32]))),...T(C(t0(.102,.097,-.104),[.0085,.0145,.006],.01,3,0,[-.05,.4,-.35])),...T(C(t0(.068,-.058,-.095),[.052,.075,.045],.04,3,0)),o0(t0(0,-.098,-.06),t0(0,-.2,-.16),[.068,.092],.05,3,0),o0(t0(0,-.032,-.17),t0(0,-.01,-.1),[.082,.062],.05,3,0)],n=[C(t0(0,-.058,.032),[.0255,.0085,.066],.002,3,7),...T(o0(t0(.0365,-.0705,0),t0(.028,-.0735,.078),[.0035,.0025],.002,3,10)),o0(t0(-.026,-.0735,.086),t0(.026,-.0735,.086),[.002,.002],.002,3,10)],a=[[.0405,-.0715,-.006,.0045],[.0355,-.0745,.02,.0052],[.0262,-.0772,.045,.0054],[.0152,-.0787,.068,.0056],[.0058,-.079,.079,.0058]],l=[o0(t0(0,-.074,-.04),t0(0,-.0865,.06),[.029,.0185],.02,4,0),C(t0(0,-.089,.068),[.018,.0135,.016],.01,4,0),rt(C(t0(0,-.0655,.026),[.0185,.0115,.052],.003,4,7))],i=[...a.slice(1).flatMap(([h,p,w,b],E)=>T(o0(t0(...a[E].slice(0,3)),t0(h,p,w),[a[E][3],b],.004,4,10))),o0(t0(-.0058,-.079,.079),t0(.0058,-.079,.079),[.0058,.0058],.004,4,10),...T(C(t0(.0365,-.066,.004),[.0038,.0125,.0175],.004,4,10))],u=[C(t0(0,-.0635,.028),[.0195,.0105,.044],.002,4,8),C(t0(0,-.0682,.0618),[.0186,.0098,.021],.01,4,8)],r=[C(t0(0,-.029,.111),[.0232,.0152,.015],.005,3,2),...T(C(t0(.0102,-.0398,.1125),[.0116,.0124,.013],.006,3,2)),C(t0(0,-.0435,.1118),[.012,.0098,.011],.006,3,2),...T(rt(C(t0(.0112,-.0392,.1262),[.0056,.0052,.0085],.004,3,2)))],s=[],c=(h,p)=>Ct([[0,0],[h,0],[h*.97,p*.3],[h*.78,p*.6],[h*.45,p*.85],[h*.16,p*.98],[0,p]],14,1);return[1,-1].forEach(h=>{s.push([c(.0033,.0175),{at:t0(.0193*h,-.0765,.0742),turn:[.05,0,-.06*h]},[4,9]],[c(.0036,.017),{at:t0(.0205*h,-.057,.083),turn:[Math.PI,0,.08*h]},[3,9]]),[.0023,.0068,.0112].forEach(p=>s.push([O0,{at:t0(p*h,-.0748,.0812-p*.42),scale:[.0019,.0028,.0014]},[4,9]],[O0,{at:t0(p*h,-.0635,.0935-p*.3),scale:[.0027,.004,.002]},[3,9]]))}),[[.08,.28,6,8],[.083,-.262,13,14]].forEach(([h,p,w,b])=>[1,-1].forEach(E=>{[-.0325,-.011,.011,.0325].forEach((B,M)=>{s.push([rn(.0048,.022),{at:[(h+B)*E,.017,p+(M%3?.073:.059)],turn:[1.85,0,0]},[E>0?w:b,6]])})})),zo([ct({shapes:e,step:.012,skeleton:Gt}),ct({shapes:o,step:.0045,skeleton:Gt}),ct({shapes:n,step:.0026,skeleton:Gt}),ct({shapes:l,step:.0026,skeleton:Gt}),ct({shapes:i,step:.0024,skeleton:Gt}),ct({shapes:u,step:.003,skeleton:Gt}),ct({shapes:r,step:.0013,skeleton:Gt}),Co(s),...[1,-1].flatMap(h=>[un(Rt.at(h),Rt.radius,Rt.axis(h),h,Rt.slant,3,3),hn(Rt.at(h),Rt.radius,Rt.axis(h),h,Rt.slant,Po,3)])])}var _n=t=>Math.min(1,Math.max(0,t)),j=(t,e,o)=>{let n=_n((o-t)/(e-t));return n*n*(3-2*n)},g0=(t,e,o)=>[t[0]+(e[0]-t[0])*o,t[1]+(e[1]-t[1])*o,t[2]+(e[2]-t[2])*o],yt=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],Gn=(t,e,o)=>[0,1,2].map(n=>t[n]**(1-o)*e[n]**o),Lo=t=>Jo(t,[]),ja="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_",Va=["BxrfecBEAvgfdDEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DSROonnBSROonnBLKHmmlBPNLfeeFxwvffeExwvffeEKIFggeDAyvgfeAvutddcBvutddcBzzxeeeBzzxeeeB","BxrfecBBxrfecBEAvgfdDEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DSROonnBSROonnBLKHmmlBPNLfeeFuts888Clkk555BGEBbaaGsrp998Eoooa99CzzxeeeBzzxeeeBzzxeeeB","rmiecaBBxrfecBBxrfecBEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DNLI666ISQMkkjEEDBddcEFEDggfCtts887Eqqp665DAyxaa9Dusr988Ctsr777EzzxeeeBzzxeeeBzzxeeeB","rmiecaBrmiecaBBxrfecBBxrfecBEAvgfdDEAvgfdDDAwdcbCywtbaaBxvt998Cyxv998CFEAcbaDJIEfedDFECccbBEDB888EDCB999BIHF888CEDB888Auts555DPNL777DHGEddcEHGEfeeDrrr888Donn888Bxwu999FGDAhgfDyxvddcByxvddcByxvddcBzzxeeeB","zvqigeGrmiecaBrmiecaBBxrfecBBxrfecBICvigdzHCvigdCyuqdbaBvtqa98AyvsdcbBHEAfedCGFCcbbDzywaaaCCBzaaaDFECbbbEFECbbbFDCBaaaCAzyaaaCuutaaaCCAxcbbDIGDffeEvvu888Cxxw999Czyw887FJFAigfDvspcbazvspcbazAxsfdbCAxsfdbC","zvqigeGzvqigeGrmiecaBrmiecaBExrkheCxsmhebBAvqgebyEztgecCBxrhfcDEzugecBJEzdcaEGCxedbDEAwddbEHDzgfeDJFBgfdDIFAdcbEDAwaa9FDCAbbaCEDBkkjDJGCihgBIFAfedDywuaa9CCyvaa9EFAxcbaFBxucbaEBxtgfcCAxsfdbCAxsfdbCAxsfdbC","zvqigeGzvqigeGzvqigeGsnifc9CExpmidBAunjgdAwrmhebBEyrgdbBDxqlheBLEwqnjBGCwljgDFAuedbEKFAljgDRLEnliDTNGigeCMHBfdbEGCydcbEHFAfecGMKFmljFMIEhgeCIEzljhCJFCdcbEHBugecEMExhfcEJCvgebDKGAfdcGPJDljhCPJDljhCHAtolhD","CysolhBCysolhBCysolhBysmheaxwqjjfbzBunkgcCwsmfc9Dwsndb8zDwogeaGIBtplgyNHArnkDLExnkgDOIApmjBQKCjheCQKDkigEPIBhfdENHzjheDKGzkifFQMFnljHMHBljhCOJDpnlCNHBmkhCMDuokgCQEvnjfCPGwifcFKFzecaDTMEmkhEIDwmjgBHAtolhD","HCwlkiCHCwlkiCHCwlkiCGzqokfyBumjfbBCumifbCysleb8Dwrlec9BCwofdaDKDusoiCRNFxuqDRMFqnkDVNEpnjDUMDqokDYPFpmjGUMDsolBUMDnliGWOFomjETNEqokFMGzmkhDNHzqnkCMFxkhdENBrlhcFUGtsngDTIvlieEEysdb9DSJBqnkEUMCsokBMExmjgE","CBAponyNJDpnkGNJDpnkGJBrtohCIyookezDvneb8Fwqjeb8Btpkca7Dxsma86EPHzuqkzSOGvtoGTOHyvrDVOGspmCYOEwsnCTKBxtnCULBuqlCWNDpmjEYQGurmDWPGwtoFSKAtqlCSJzuqlDRHytoiDTFstngBXItpkeDZKxkhcINDsifcESLDsokGWOEwsnDXPFurmE","CBAponyCBAponyOKDwvsELDuyriBJzoqlfzEwngd8EDvmieaCztnca7Evqlca7CTLCmjfIUPHzwqEXQIEAvBWPGBxtEWNExtoDULAvrmCVLBvrmEUKAtpkC-RHvrmIYRIBwrDRIzwsmATIyxsmDQDrxqiARFsnjeEVHtmidD_NvlhcE_LwqlfFXPGCxrGXOEsplGZQHCytE","xvrrpnxxvrrpnxLHBqolEMFwAvnBMCrtohCIzplhcCBulfc8EFxpeb8Exqjfc8ETLClhcEUOGzwrBTMFyuqCVOHyuoBWPGAxrHVMDCxsCTJztpkEWOFCysEXQHDzuGUNEDysBNGyzupDSKAAtlAOCopkdGNDshfbFWKzeb9F_PAfdaG_SDtpiF_UHJDwBZQHzvqEZSKAxsG","AxstqmBAxstqmBCztljgyMGzzvpDNFvwrkzKBqpkfCBtlieaCxqhhe9CzsijfaCPJzmicFTNFyvrGLEwsoiAQJByunAWPIJFzAUOFFBvAVMDzunCWQHGAuzTOGFCxFRLDGBvCZTMCytAXPFxrkCQDpnicELExmjgEVLAkheD_PDqmiE_VIEAuC_TJIDxDZSKLHACZSKAxsG","CzunlhFCzunlhFvrmmjfAMHArojEQJAyunCKBrnkeCAtkc97ICulgc8FGyomicBPIxlieGXRJCytEJDxwsmCQJCDysATOGJFzBUOGHDxBTMEGBuATNFIEyCUQJJFyGUPINJCCZUNNICA-PGztlCRFsplfELDuplgE_UIrojD_WJwsnFUNEwrmE_TJIDxDZSKLHACZSKLHAC","DAuomiCDAuomiCytnlieAIExnkfwSMDxupEQJykgbEDvnb86HHzojfaGMFulieHRKzmjfJVRKvsoGHButpkAPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHETQLOLFvZWPSPJAZSJDyrCOFtpkfDRFtojeD_WKFzrGYQGkgdvKzorlfAKzorlfAZSKLHACZSKLHAC","GEAyvrECzumkgzxrlmjeDytmnjfxTMCxtoGNEulhdGFyofd9GOIzkhdGSLCkieISOGAytFOKFxupEHButpkAPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHETQLOLFvZWOUNEJ_RFFAtyUKzrmgG_OytngD_UHsniBNCspkfyKzorlfAKzorlfAKzorlfAZSKLHAC","HFBuspDEztkifBAuolieCCxqokfqPJAurlFIBslieHEyrdb8DOJBkieJSQMzxsFPNIAyvCOKFxupEOKFxupEPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHE_UKSJAF_UKSJAF-QFFzsAVKzztmF_TEtoiFTKynjdwRHxtmgxRHxtmgxRHxtmgxKzorlfAKzorlfA","DzvspmDEysljfAAunnjfAKFyqniwNIBsqlDLGznkhENLEmkgHQPKwvsGSQMzxsFPNIAyvCPNIAyvCOKFxupEOKFxupESQKLIECRPKMJEDSQKLICzVTMSNHD-ULUOHD-ULUOHD-ULUOHD-RIFztCYNAxsnE_UIzunDXLxnjdxULDrleDULDrleDULDrleDULDrleDULDrleD","HBvurmABwpnkfBxtnpkfuNJDrnkENIAqojGRPKywsBRPLqpnIQPKwvsGQPKwvsGPNIAyvCPNIAyvCPNIAyvCOKFxupESQKLIECRPKMJEDSQKLICz-UMOKED-UMOKED-UMOKED-UMOKED_TIBxrB_THyupC-ULEAuE_QDqlfxYSJsngCYSJsngCYSJsngCYSJsngCYSJsngC","HBvurmAwrmhfeBPNLnkgANHznlhCUPGpnjFTRNvuqGRPLqpnIRPLqpnIQPKwvsGQPKwvsGPNIAyvCPNIAyvCPNIAyvCSQKLIECRPKMJEDYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFHZTJJDwv_UIMGyw_WNEAvEXSJplhF_WMCwpF_WMCwpF_WMCwpF_WMCwpF_WMCwpF","wrmhfeBwrmhfeBPNLnkgAHBstpjBPNGwupETRNvuqGTRNvuqGRPLqpnIRPLqpnIQPKwvsGPNIAyvCPNIAyvCPNIAyvCPNIAyvCYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFH-QFNGzs_SHNGyt-WOvutD_UKAxty_WLMHBD_WLMHBD_WLMHBD_WLMHBD_WLMHBD"],Qa=["tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeusomigewsomigew","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCCBAba9wJIGeeeuJIGeeeuJIGeeeuJIGeeeusomigewsomigewsomigewsomigew","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCCBAba9wCBAba9wVTQpppFVTQpppFsomigewsomigewsomigewsomigewsomigew","uutaaaDwvucbbCCBzbbaEEDChgfCEDBhhgDMKIjjiExwvca9AKJHa87zIHFjhgAYVRgecwsomigewsomigewsomigewsomigewsomigewsomigew","pppbbbDuut888GGFEdddCAAzdddDAzyggfAJIGjiiCDCB987FIHEba9ADByfeeBNMJdbaBpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbz","srr999FvutaaaFBAz888EEDCgggBJIGeeeEKJHjjjBIHFccbDIHF988CCAycbbDIGEfdcCpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbz","ttscccAAzyeeeCFECdddBONKeeeDFEDhhhAONLlllyOMKjjiCHGEfedCAzycccEwutihgAwutihgAwutihgApnkfdbzpnkfdbzeee655Eeee655E","qqqdddCBAzcccCHGFcccDMLJcccDNLJgggCLJHgggCKJHiiiDPOMlllDQOMgggBtsrfeeAtsrfeeAqpocbbzqpocbbzeee655Eeee655Eeee655E","rqqbbbDCBAcccDKJHgggCTRPeeeDNMKgggCKJHiihBEDCjjjEJIGjjjCPOLlllCGFDjiiFqpocbbzqpocbbzeee655Eeee655Eeee655Eeee655E","tssccczCCAfffCRQNiiiDVTQiiiETRPeeeEONKfffADCBhhhzJIGjjjCONKlllBIHFlllABAzbaaBeee655Eeee655Eeee655Eeee655Eeee655E","rrqccbCHGEffeCUSPpppEZWSoooDTROiiiDFFDdddCDCBcccDDCBgggAEECjjjDHGFhhhBGFDllkCxwv888Dxwv888Dxwv888DBAzlllzBAzlllz","zyxeeexSQOhhgGVTPxwvyVTQssrDRQNoonBFEDhhhFwwvdddAFEDgggyEDCfffCxwvdddCzzygggCCBAiiiGCBAiiiGBAzlllzBAzlllzBAzlllz","FECddcCTPLjigFWTPtsrGWUQvvuCQNKponDLJFponDHGEjjiBBAzggfACBAfffyyyxfffByxwdddEDCAiiixBAzlllzBAzlllzBAzlllzBAzlllz","FECfeeBPLHhgfFPKGrqoBWUQvvuCQNKponDLJFponDJGEjihAAzyhggzxwvdddByxweeeBwwveeeABAzcccCBBzeeeEBBzeeeEBBzeeeEAAyiiiJ","uts777EGCzjhgCLFCljhELFCljhENLJtrrAVTOponMVTOponMJHEiihxuutcccDyxweeeAssr888ArrqbbbAvvueeeyvvueeeyAAyiiiJAAyiiiJ","wtsaa9GKDzmjiyBwtigeyDAyihgGNLJtrrAWUQEDBDXUQxwuDVSMqpoFNKFcbbCxwvaa9EqqobbbDppoaaaBqppeeezxwveeeCAAyiiiJAAyiiiJ","GCyljiCTKEspmDXLDqnjDNGBtplCSQMzxvARQMqpoESQMnnlEYVOFEABWTMpooLMJCeeeDFBxbbbDywudddCuttcccDyyxdddEzzxdddIzzxdddI","HByoljCTKDzurAYLExrnFOFxvplBVQLwurBVTQrqpEVTOvusF-XQSQMB-XQSQNJVTPqqpFJIGddcACCAhhhvuttcccDyyxdddEzzxdddIzzxdddI","FAwuqoBUKEytqB_NGHzuDWJzDvpB_XQHCyE_ZTTROF-ZTNLIK_XRWTOD-XPUSLCWUNFFBzUSMyyvDMKHttrIDCAhhhxDCAhhhxzzxdddIzzxdddI","TROzusBVTQGCzD-VRMGDy-RILEyz_YTKFAC-ZVUSPzZZW-XTB_ZTUQMF-XOQOHyYVMFEzFZWOCByDQPJkkjHzzxcccFzzxcccFzzxcccFzzxcccF","TROzusBVTQGCzD_ZTRPNE-XTMJDBZWSECzB_YTFECzZWSJHFFYUQDAvD_VLLGzEZWLPNGAZWNLKFFXVOnnlKSRNoomFSRNoomFSRNoomFSRNoomF","TROzusB_YTVTQw_YTVTQw_YTIHFEXURtssHXVRjjjJVSNzxwEYQGJExy_TIJExC_VMWQJv_XMOLFAXVOponGNLJrqqwNLJrqqwNLJrqqwNLJrqqw","_YTNMKz_YTNMKz_YTNMKz--UHGEDWUQkjjDJHEhhhEMFxnlizYPEyupC_SHNHBG_TKWPHD_VMKIDDXVPAzxFNLJrqqwNLJrqqwNLJrqqwNLJrqqw","ZZYEDCDZZYEDCDZZYEDCD_ZTGFECWUQkjjDXNDyvqE_PDDxrDTLAFzsDXOFCxtFYRKKGCxWTMtsqETRNyxvHTRNyxvHTRNyxvHNLJrqqwNLJrqqw","ZZYEDCDZZYEDCDZZYEDCD_ZTGFEC_QCOGxD_QCOGxD_QDJDvBZPDICuz_RGJExz-UMMIDEWTMwwtFPOKBAyBPOKBAyBPOKBAyBPOKBAyBPOKBAyB","ZZYEDCDZZYEDCDZZYEDCDUKywsmCUKywsmC_QDqpoM_QDNHxA_RFHCxD_UJQKDyZTKLHCyWTLBAxGPOKBAyBPOKBAyBPOKBAyBPOKBAyBPOKBAyB","_WMFAxt_WMFAxtYMzOFvBYMzOFvBYMzOFvBYQHvsqG_QELEwz_SHEBvE_VJIEzAZWMROHD-XNzywE-XNzywE-XNzywEPOKBAyBPOKBAyBPOKBAyB","_YTpppI_WMFAxt_WMFAxtVKzCxrCVKzCxrC-PEvsoB_SFKDwA_UJAxtH_VLAxtHZWOQOJz_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFyPOKBAyB","_YTpppI_WMFAxt_WMFAxtXOFtroBTKAqolJ-PDpnkH_SGIDvF_VKQMFAZVMAyvGXVOzywD_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFy","_YTpppIYVStrpG_VQtqoEYOEpmkI-ODvroD-PEtqnD_TJMGAz_WMByvGZUNutrKQOMjiiDQOMjiiDQOMjiiD_YOKJFy_YOKJFy_YOKJFy_YOKJFy","XOHxuqE_RHzvqB-QGpljH_RGvsoF_PEwsoz-QFAxrC_RIEzuC_WLjihFSPLqqoAMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz_YOKJFy_YOKJFy","ZQFytnF_SIytoFXOFuqmC_SGBwrD_QGAvqy_RIAwsCZSIBxtzUQIihfDCAynnmCMLIfffzMLIfffzMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz","-THDztA-SIxsnFYPGxtpD_ULspmI-SICytCZRIusoFWRJutqCKIEjjiAIHFllkJIHFllkJIHFllkJMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz","_UIEAvA_TIFAwz_SIEAvC_VMyuqI_ULIEACXQJqnlCKHDrqoyIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJMLIfffzMLIfffzMLIfffz","_UKFBwA_SJFBxA_VLEBwB_XOJFAC_VOCywETLFolhwKHDrqoyIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJMLIfffz","_WKIEzA_VLEBxF_VLEBwB_XOJFAC_VOCywETLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJ","_WKIEzA_VLEBxF_VLEBxF_XOJFAC_VOCywETLFolhwTLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJ","_WKIEzA_VLEBxF_VLEBxF_VLEBxF_VOCywETLFolhwTLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJ"];function Nn(t){let e=t.length,o=t[0].length/7,n=t.flatMap(a=>Array.from({length:o},(l,i)=>Array.from({length:7},(u,r)=>{let s=ja.indexOf(a[i*7+r])/63;return r<6?2.4*s**2.2:s})));return(a,l)=>{let i=Math.min(o-1.001,Math.max(0,a-.5)),u=Math.min(e-1.001,Math.max(0,l-.5)),r=Math.floor(i),s=Math.floor(u),c=h=>{let p=(w,b)=>n[(s+b)*o+r+w][h];return(p(0,0)*(r+1-i)+p(1,0)*(i-r))*(s+1-u)+(p(0,1)*(r+1-i)+p(1,1)*(i-r))*(u-s)};return[[c(0),c(1),c(2)],[c(3),c(4),c(5)],c(6)]}}var Ya=Nn(Va),$a=Nn(Qa),se=.00115,Hn=[Math.sin(.4),Math.cos(.4)],re=[Math.cos(.36),Math.sin(.36)],Xa=(t,e,o)=>Ya((640+(o*Hn[1]-t*Hn[0]-.1566)/se-150)/24,(262+(.775-e)/se-240)/24),Za=(t,e,o)=>$a(t/se/8,(248.5-(e*re[0]-o*re[1])/se-112)/8),ce=[1.2,.95,.6],ts=[.31,.205,.14],ae=[1.9,1.82,1.7];function os(t,e,o,n,a,l){let i=a>=5&&a<=14,u=a===15,r=i?j(0,-.7,n[0]*l):0,s=_n((e-.43)/.3),c=.054-.01*j(.55,.9,s),h=.0016,p=.15,w=.04,b=2.4,E=.62,B=g0(g0([0,-1,-.15],[0,-.85,-.52],j(.05,.35,s)),[0,-.5,-.86],j(.6,.95,s));if(u)B=[0,-1,-.08],c=.064,p=.26,b=2.4;else if(i){let R=a<=8,F=j(R?.28:.26,.48,e);B=[0,-1,R?-.15-.25*F:-.1-.75*F],c=.018+.03*F,h=.0014+7e-4*F,p=.13+.03*F,w=0,b=3.2-.6*F,E=.3+.32*F;let S=j(-.2,-.75,n[2])*j(.1,.2,e);c+=.014*S,p+=.09*S}else{let R=j(-.3,-.8,n[1]);if(B=g0(B,[.1*l,-.6,-.7],R),w+=.35*R,c+=.012*R,b+=.9*j(.55,.9,s),a===2||o>.27){let F=j(.2,.75,n[2]);B=g0(g0([0,-.72,-.7],[0,-.1,-1],j(.3,.9,n[1])),[.12*l,-1,0],F),c=.052+.02*F,h=.0017,p=.17,w=.06,b=2.5}}let[M,A,G]=Xa(t,e+B[1]*c*.6,o+B[2]*c*.6);if(i){let R=j(.2,.06,e),F=j(.055,.03,e)*j(.0045,.001,Math.min(...[-.021,0,.021].map(S=>Math.abs(t-(a<=8?.08:.083)-S))))*j(-.1,.5,n[2]);M=g0(M,[.98,.76,.5],.45*R),A=g0(g0(A,[.42,.3,.18],.45*R),[.05,.035,.025],F),M=g0(M,[.16,.12,.08],F),G-=.12}let L=Math.max(r,u||i?0:j(-.4,-.9,n[1]));return{density:b,under:i?.2:.38,length:c,width:h,lift:p,hang:w,clump:E,flow:B,light:g0(M,ce,L*.75),dark:g0(A,yt(ce,.5),L*.7),mean:G,deep:i?.68:.46,stray:.3}}function es(t,e,o,n,a,l,i,u){let r=j(.005,-.08,o),s=j(.035,.06,t)*j(.035,.005,e)*j(.035,-.01,o),c=Math.max(r*j(.05,.085,t)*j(.05,-.005,e),j(-.082,-.12,e)*j(.045,-.03,o)),h=j(.04,.06,e)*j(-.03,-.07,o),[p,w]=[t-.0855,e-.047],b=p*.314+w*.95,E=(p*.95-w*.314)/(.004+.026*Math.max(0,1-b/.075)),B=t>.052&&e>.03&&o<-.05?j(-.008,.006,b)*j(-1.25,-.95,E):0,M=[t*l,e+.035,(o-.07)*1.15],A=Math.hypot(...M)||1,G=g0(g0(M.map(y0=>y0/A),[.8*l,-.55,-.35],s),[.5*l,-.9,-.25],c),[L,R]=[t-.0387,e-.0012],[F,S]=[L*.878+R*.479,R*.878-L*.479],O=F<0?Po.inner:Po.outer,X=(S>0?Po.upper:Po.lower)*(1-Math.min(1,Math.abs(F)/O)**Ae),N=o>-.03&&t>.015?Math.hypot(Math.max(0,Math.abs(S)-X),Math.max(0,Math.abs(F)-O)):1;G=g0(G,S>0?[.45*l,1,-.4]:[.75*l,-.7,-.3],j(.011,.002,N)*j(-.017,-.006,F));let q=Math.hypot(t/.0245,(e+.0345)/.0215,(o-.114)/.021),P=a===4?e>-.085&&n[1]>-.5:n[1]<-.8&&e<-.07&&o>-.02&&t<.036||Math.abs(e+.0725)<.0045&&t>.03&&t<.0465&&o<.03&&o>-.01,r0=N<(i?.0013:.0042)||q<1||(u?n[0]*l<.35-.9*Math.max(0,-n[1])||o>.05&&n[1]>-.25:P),Y=.0095+.007*r+.006*s+.028*c+.009*h,k=7e-4+2e-4*r+4e-4*c,J=.12+.03*c+.1*h,$=15-3*r-5.5*c,p0=.3+.2*r+.12*c,d0=.7-.12*r;o>.03&&(Y=.0065,k=7e-4,J=.09,$=17,p0=.15,d0=.85),Y*=.45+.55*j(0,.014,N);let[L0,w0,D0]=Za(t+G[0]*l*Y*.6,e+G[1]*Y*.6,o),N0=j(-.12,-.15,e*re[0]-o*re[1]),tt=a===4?j(.03,.055,o):0;L0=g0(g0(L0,ce,N0),ae,tt),w0=g0(g0(w0,yt(ce,.42),N0),yt(ae,.5),tt),D0+=(.62-D0)*N0-.07*j(.03,.06,e);let a0=j(.008,.02,e)*j(.066,.05,e)*j(.07,.05,t),Y0=Math.exp(-(((t-.021)/.0095)**2)-((e+.028)/.016)**2)*j(-.02,.01,o);if(L0=g0(yt(L0,1-.3*a0),[.72,.47,.24],.5*Y0),w0=g0(yt(w0,1-.25*a0),[.3,.16,.07],.5*Y0),B){let y0=j(.3,.7,E)*j(.052,.034,b),E0=j(.02,.06,b),M0=j(-.45,-.95,E)*j(.04,.01,b),b0=g0(g0(ts,[.17,.135,.112],E0),[.03,.02,.014],.8*M0);G=g0(G,g0([.3*l,1,-.1],[.95*l,.4,.2],y0),B),Y=.0115+.0155*y0,k=8e-4+2e-4*y0,J=.12+.14*y0,$=13,p0=.35,L0=g0(L0,g0(b0,ae,y0),B),w0=g0(w0,g0(yt(b0,.34),yt(ae,.4),y0),B),D0+=(.55+.15*y0-D0)*B}let st=i?Math.max(j(.0036,.002,N),.9*j(.005,.002,N)*j(-.009,-.013,F)):j(.0012,4e-4,N);if(u){let y0=a===4?j(-.083,-.092,e):0;Y=.0075,k=7e-4,J=.16,$=9,p0=.35,G=o>.055?[.35*l,-1,.1]:[.55*l,-.75,-.6],L0=g0([.075,.088,.115],[.5,.5,.5],y0),w0=g0([.02,.02,.022],[.09,.095,.11],y0),D0=.45}else if(a===4&&o>.02){let y0=j(-.094,-.086,e)*tt;L0=g0(L0,[.26,.28,.32],.8*y0),w0=g0(w0,[.05,.055,.065],.8*y0)}return{density:r0?0:$,under:.3,length:Y,width:k,lift:J,hang:.06*c,clump:p0,flow:G,light:g0(L0,[.03,.028,.027],st),dark:g0(w0,[.012,.012,.012],st),mean:D0,deep:d0,stray:.12+.14*c}}function Sn([t,e,o],n,a,l){if(l!==0&&l!==11&&!(l===10&&a===4))return null;let i=t<0?-1:1,u=a===3||a===4,r=u?es(Math.abs(t),e-Go[1],o-Go[2],n,a,i,l===11,l===10):os(Math.abs(t),e,o,n,a,i),s=mo(t*16+3,e*16,o*10),c=(.5*mo(t*13+7,e*13,o*13)+.35*mo(t*34,e*34+5,o*34))*j(.012,.045,r.length);r.flow=To(r.flow,n),r.flow=To(r.flow.map((b,E)=>b+c*(n[(E+1)%3]*r.flow[(E+2)%3]-n[(E+2)%3]*r.flow[(E+1)%3])),n),r.lift*=1+.4*s,r.light=r.light.map(b=>Math.max(b,.001)),r.dark=r.dark.map(b=>Math.max(b,.001));let h=(3.05/(2.8+2.05*n[1]+.55*n[1]*n[1]))**.75;r.light=yt(r.light,1.08*h*(1+.08*s));let p=j(.7,2.2,Math.log(r.light[1]/r.dark[1]));r.dark=Gn(yt(r.dark,(.92-.42*p-.2*j(.3,.9,n[1]))*h),yt(r.light,.75),.6*j(.03,.016,r.length)*(u?.15+.7*j(.5,1.3,r.light[1]):.35));let w=yt(Gn(r.dark,r.light,r.mean),.6+.35*j(.03,.016,r.length));return r.skin=[...w,Math.log(r.light[1]/r.dark[1])],r}var ns=`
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

void dress(inout vec4 colour, inout vec4 surface, inout vec2 detailed, inout float relief) {
  if (vMaterial == 0 || vMaterial == 11) {
    // The coat between the wisps: streaks along the way it lies (noise, smeared along the flow), as dark and as light as
    // its hairs are, in wisps of a few millimetres and in single hairs; each only as long as the pixels can show it.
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

// What a wet surface mirrors: the sky above and the dark ground, the sun as a point, and the light that whoever
// looks has over a shoulder (a glint in the eye from wherever it is seen).
vec3 finish(vec3 n, vec3 v, float shadow) {
  if (vMaterial != 3 && vMaterial != 2 && vMaterial != 8 && vMaterial != 10) {
    return vec3(0.0);
  }

  vec3 r = reflect(-v, n);
  float f = pow(1.0 - max(dot(n, v), 0.0), 5.0);
  float eye = vMaterial == 3 ? 1.0 : 0.0;
  vec3 sky = irradiance(vec3(0.0, 1.0, 0.0)) / PI * vec3(0.75, 0.95, 1.3);
  float up = smoothstep(mix(-0.5, 0.0, eye), mix(0.9, 0.5, eye), r.y);
  float sun = smoothstep(mix(0.9, 0.972, eye), mix(1.0, 0.985, eye), dot(r, uLightDir.xyz));
  vec3 right = vec3(uView[0][0], uView[1][0], uView[2][0]);
  vec3 above = vec3(uView[0][1], uView[1][1], uView[2][1]);
  float lamp = smoothstep(mix(0.8, 0.955, eye), mix(1.0, 0.975, eye), dot(r, normalize(v * 0.62 + above * 0.62 - right * 0.48)));

  // (The upper lid keeps the sky from the top of the eye.)
  up *= 1.0 - 0.85 * eye * smoothstep(0.15, 0.45, vSkin.y);

  // (The nose is blue with it, and black in its nostrils.)
  if (vMaterial == 2) {
    return irradiance(vec3(0.0, 1.0, 0.0)) / PI * (vec3(0.012, 0.0215, 0.041) * up + vec3(0.05, 0.07, 0.1) * up * f)
      * smoothstep(-0.0002, 0.0014, nostril(vLocal)) + vec3(1.0, 0.98, 0.95) * (sun * 0.02 + lamp * 0.012);
  }

  return sky * up * mix(0.012 + 0.1 * f, 0.03 + 0.9 * f, eye) + vec3(1.0, 0.98, 0.95) * (sun * mix(0.03, 2.2, eye) + lamp * mix(0.02, 1.8, eye));
}
`,so={skeleton:Gt,neck:2,head:3,jaw:4,tail:15,create(t,e=Pn){let o=In(qa(),Sn),n=Ln(t,Tn(o,Sn,e,5),Pn),a=it(t,o,{skin:ns,coat:!0,hair:n});return a.skeleton(Gt),a.hair=n,a},dress(t,e){let o=e?.85:1;t.hair.dim(o),t.material(0,{color:[o,o,o],roughness:1}),t.material(2,{color:[.011,.015,.021],roughness:.7,metalness:.75}),t.material(10,{color:Lo("#0f0c0c"),roughness:.75,metalness:.5}),t.material(11,{color:[o,o,o],roughness:1}),t.material(3,{color:Lo("#b8ac99"),roughness:.6,glow:e?.15:0}),t.material(6,{color:Lo("#1c1a18"),roughness:.35}),t.material(7,{color:Lo("#2a1013"),roughness:.9}),t.material(8,{color:Lo("#c06a80"),roughness:.9}),t.material(9,{color:[1.6*o,1.52*o,1.36*o],roughness:.5})}};var n0=1/2.24,S0=-.1,dt=1.45,na=.42,as=0,On=.24,St=-5.4,No=5.4,Q0=-5.2,pt=4.4,T0=240,at=230,ss=1.3,rs=3.4,vt=dt+.22,Ut=128,Kt=384,Rn=256,Jn=768,cs=1/60,me=8,yo=.3,Z0=.78,ue=z0.length*n0,Ho=dt-ue-.02,ls=z0.floor*n0,W0={f:[2.05,.05],w:[1.86,-.42],g:[2.02,1.18],c:[2.12,.42]},Mo=dt+.1,go={f:n0,w:n0,g:n0,c:.42/.34*n0},Se={f:1.87*n0,w:.98*n0,g:1.02*n0,c:.25*n0},is={f:"farmer",w:"wolf",g:"goat",c:"cabbage"},ut={f:.62,boat:.46,w:.62,g:.52},So={f:.56,w:.54,g:.45},Un=.65,_o=.5,fs=.65,us=.5,le=.95,Kn=.62,hs=.48,ms=2.8,Wn=5,ds={hop:.17,row:.26},xo=1.4,ps=.5,vs=1.5,gs=.92,qn=.09,jn=.43,Vn=.4,xs=.4,ws=.45,Qn=.36*n0,Yn=z0.floor+.315,wo=2*Math.PI,Pe=11e3,Ge=900,He=30,Ms=.8,$n=[[-.95,-1.15,.13,.4,0],[-.62,-.92,.1,2.1,1],[-1.05,-.62,.085,4,0],[.82,-1.62,.12,1.2,0],[1.02,-1.3,.09,5.1,1],[.6,-1.95,.08,3.3,0],[-.4,-2.2,.1,.9,1],[-.85,-2.5,.08,2.6,0]];function _e(t){let e=t;return()=>(e=e*16807%2147483647,(e-1)/2147483646)}var Ne=(t,e,o)=>{let n=Math.min(1,Math.max(0,(o-t)/(e-t)));return n*n*(3-2*n)};function ie(t,e){let o=Math.imul(t,374761393)+Math.imul(e,668265263);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296}function fe(t,e){let o=Math.floor(t),n=Math.floor(e),a=t-o,l=e-n,i=a*a*(3-2*a),u=l*l*(3-2*l),r=ie(o,n),s=ie(o+1,n),c=ie(o,n+1),h=ie(o+1,n+1);return r+(s-r)*i+(c-r)*u+(r-s-c+h)*i*u}var de=t=>.09*Math.sin(.62*t-.48)+.035*Math.sin(1.7*t+1.1);function kt(t,e){let o=Math.abs(t-de(e)),n=Math.max(0,1-(o/dt)**2),a=Ne(dt,dt+On,o),l=.026*(fe(t*3.1,e*3.1)-.5)+.012*(fe(t*9.3+4,e*9.3)-.5),i=.04*(fe(t*.9+7,e*.9)-.5)+.014*(fe(t*3.7,e*3.7+3)-.5),u=.07*Ne(dt+On,dt+2.6,o);return S0-na*n**1.15+l*n+(as-S0)*a+(i+u)*a}var Wt=new Float32Array((T0+1)*(at+1));for(let t=0;t<=at;t++)for(let e=0;e<=T0;e++)Wt[t*(T0+1)+e]=kt(St+(No-St)*e/T0,Q0+(pt-Q0)*t/at);function Ht(t,e){let o=Math.min(T0-1e-4,Math.max(0,(t-St)/(No-St)*T0)),n=Math.min(at-1e-4,Math.max(0,(e-Q0)/(pt-Q0)*at)),a=Math.floor(o),l=Math.floor(n),i=o-a,u=n-l,r=l*(T0+1)+a;return(Wt[r]*(1-i)+Wt[r+1]*i)*(1-u)+(Wt[r+T0+1]*(1-i)+Wt[r+T0+2]*i)*u}function ys(){let t=new Float32Array((T0+1)*(at+1)*3),e=new Float32Array((T0+1)*(at+1)*3),o=new Uint16Array(T0*at*6),n=(No-St)/T0,a=(pt-Q0)/at,l=(u,r)=>Wt[Math.min(at,Math.max(0,r))*(T0+1)+Math.min(T0,Math.max(0,u))];for(let u=0;u<=at;u++)for(let r=0;r<=T0;r++){let s=u*(T0+1)+r,c=-(l(r+1,u)-l(r-1,u))/(2*n),h=-(l(r,u+1)-l(r,u-1))/(2*a),p=Math.hypot(c,1,h);t[s*3]=St+n*r,t[s*3+1]=Wt[s],t[s*3+2]=Q0+a*u,e[s*3]=c/p,e[s*3+1]=1/p,e[s*3+2]=h/p}let i=0;for(let u=0;u<at;u++)for(let r=0;r<T0;r++){let s=u*(T0+1)+r;o.set([s,s+T0+1,s+1,s+1,s+T0+1,s+T0+2],i),i+=6}return{positions:t,normals:e,indices:o,extra:null}}function Xn(t,e){let o=[],n=[],a=[];for(let l=0;l<=e;l++)for(let i=0;i<=t;i++)o.push(2*i/t-1,0,2*l/e-1),n.push(0,1,0);for(let l=0;l<e;l++)for(let i=0;i<t;i++){let u=l*(t+1)+i;a.push(u,u+t+1,u+1,u+1,u+t+1,u+t+2)}return{positions:new Float32Array(o),normals:new Float32Array(n),indices:o.length/3>65535?new Uint32Array(a):new Uint16Array(a),extra:null}}function Zn(t,e,o,n,a,l){let i=a-o,u=l-n,r=Math.max(0,Math.min(1,((t-o)*i+(e-n)*u)/(i*i+u*u)));return Math.hypot(t-o-r*i,e-n-r*u)}function he(t,e,o){let n=Math.sign(t)||1,a=n*Mo;return X0.every(l=>Math.hypot(t-n*W0[l][0],e-W0[l][1])>o&&Zn(t,e,n*W0[l][0],W0[l][1],a,Z0)>o*.8)&&Zn(t,e,n*W0.f[0],W0.f[1],n*W0.c[0],W0.c[1])>o*.8&&!(Math.abs(e-Z0)<.6&&Math.abs(t)<Mo+.25)}var ta=(function(){let e=_e(7),o=[],n=[],a=[],l=[],i=(r,s,c)=>de(s)+r*(dt+c);for(let r of[-1,1]){for(let s=0,c=0;s<9&&c<600;c++){let h=-2.6+e()*4.6,p=i(r,h,-.06+e()*.14);if(he(p,h,.24)){let w=.025+e()*.045;o.push([p,Ht(p,h)+w*.25,h,w*1.3,w*.8,w,e()*6.3,1]);for(let b=0;b<2;b++){let E=.012+e()*.02,B=p+r*(e()-.4)*.12,M=h+(e()-.5)*.2;o.push([B,Ht(B,M)+E*.3,M,E*1.3,E*.75,E,e()*6.3,1])}s+=1}}for(let s=0,c=0;s<6&&c<600;c++){let h=r*(dt+.45+e()*1.6),p=-2.2+e()*3.9;if(he(h,p,.32)){let w=.025+e()*.03;o.push([h,Ht(h,p)-w*.25,p,w*1.3,w*.6,w,e()*6.3,0]),s+=1}}[-2.1,-1.35,-.45,1.75,2.2].forEach(s=>{for(let c=0;c<4;c++){let h=s+(e()-.5)*.22,p=i(r,h,-.02+e()*.09);n.push([p,Ht(p,h),h,.2+e()*.12,.02+e()*.035,(r<0?1:-1)*Math.PI/2+(e()-.5)*.9])}}),a.push([r*2.85,Ht(r*2.85,-1.05),-1.05,.2],[r*1.9,Ht(r*1.9,-1.55),-1.55,.15],[r*3.1,Ht(r*3.1,1.4),1.4,.18]);for(let s=0,c=0;s<26&&c<900;c++){let h=r*(dt+.35+e()*1.9),p=-2.2+e()*4.1,w=a.some(([b,,E,B])=>Math.hypot(h-b,p-E)<B*1.7);he(h,p,.2)&&!w&&(l.push([h,Ht(h,p),p,.05+e()*.03,e()<.4?1:0]),s+=1)}}let u=[[-2.95,-1.75,2.1,.08,.5],[-1.85,-2.55,1.75,.06,2.1],[-3.75,-.35,1.95,.1,4.4],[2.8,-1.95,2.3,.07,3.2],[3.55,-.55,1.85,.09,1.3],[1.95,-2.85,1.6,.05,5.2]].map(([r,s,c,h,p])=>[r,Ht(r,s),s,c,h,p]);return{stones:o,cattails:n,bushes:a,flowers:l,grove:u}})();function pr(t){let e=t<520;return{target:[0,.08,.3],points:[[-2.24,S0,-.7],[2.24,S0,-.7],[-2.24,S0,1.42],[2.24,S0,1.42],[-W0.f[0],Se.f+.3,W0.f[1]],[W0.f[0],Se.f+.3,W0.f[1]]],margin:e?.86:.95,azimuth:0,elevation:e?.72:.56,minElevation:.2,sway:e?.05:.1,period:34}}var f0=t=>t.toFixed(5),Re=`vec2(${f0(2*vt/Ut)}, ${f0((pt-Q0)/Kt)})`,Oe=8,aa=`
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
`,sa=`
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);

  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
`,co=`
uniform sampler2D uGround;

float ground(vec2 p) {
  vec2 uv = (p - vec2(${f0(St)}, ${f0(Q0)})) / vec2(${f0(No-St)}, ${f0(pt-Q0)});

  uv = (uv * vec2(${T0}.0, ${at}.0) + 0.5) / vec2(${T0+1}.0, ${at+1}.0);

  return texture(uGround, uv).r;
}

vec2 waterUv(vec2 p) {
  return vec2((p.x + ${f0(vt)}) / ${f0(2*vt)}, (p.y - ${f0(Q0)}) / ${f0(pt-Q0)});
}

float edgeFade(vec2 p) {
  float d = min(min(p.x - ${f0(St)}, ${f0(No)} - p.x), ${f0(pt)} - p.y);

  return smoothstep(0.0, ${f0(ss)}, d) * smoothstep(0.0, ${f0(rs)}, p.y - ${f0(Q0)});
}
`,bs=`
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
`,Es=`
in vec3 vWorld;
in vec3 vNormal;
uniform vec3 uGrass;
uniform vec3 uSoil;
uniform vec3 uMud;
uniform vec3 uSand;
uniform vec3 uStone;
uniform vec4 uWorn[12];
${sa}
${co}
void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);
  vec2 p = vWorld.xz;
  float above = vWorld.y - ${f0(S0)};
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
`,As=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aBlade;
layout(location = 4) in vec4 aVary;
uniform float uTime;
uniform float uWind;
uniform float uLean;
${co}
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
`,Fs=`
in vec3 vWorld;
in vec3 vNormal;
in float vHeight;
flat in float vShade;
uniform vec3 uBase;
uniform vec3 uTip;
uniform vec3 uDry;
${co}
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
`,Cs=`${Ko}
uniform sampler2D uState;
uniform vec2 uTexel;
uniform float uFlow;
uniform vec4 uSource[${me}];
${co}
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

  for (int i = 0; i < ${me}; i++) {
    vec4 s = uSource[i];

    if (s.w != 0.0) {
      vec2 delta = (vUv - s.xy) / uTexel;
      float spot = exp(-dot(delta, delta) / (s.z * s.z));

      next += s.w * spot;
      foam += abs(s.w) * 55.0 * spot;
    }
  }

  vec2 world = vec2(mix(${f0(-vt)}, ${f0(vt)}, vUv.x), mix(${f0(Q0)}, ${f0(pt)}, vUv.y));
  float wet = 1.0 - step(${f0(S0-.003)}, ground(world));

  outColor = vec4(next * wet, now.r * wet, min(foam, 1.0) * wet, 1.0);
}
`,zs=`
layout(location = 0) in vec3 aPosition;
uniform sampler2D uWaves;
uniform vec2 uTexel;
uniform float uTime;
${co}
${aa}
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
  vec3 p = vec3(mix(${f0(-vt)}, ${f0(vt)}, uv.x), ${f0(S0)}, mix(${f0(Q0)}, ${f0(pt)}, uv.y));
  float h = texture(uWaves, uv).r * ${f0(yo)};
  vec2 slope = vec2(texture(uWaves, uv + vec2(uTexel.x, 0.0)).r - texture(uWaves, uv - vec2(uTexel.x, 0.0)).r,
    texture(uWaves, uv + vec2(0.0, uTexel.y)).r - texture(uWaves, uv - vec2(0.0, uTexel.y)).r) * ${f0(yo)} / (2.0 * ${Re});

  slope += fineWaves(p.xz, uTime, 1.0);

  vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y));
  vec3 light = -uLightDir.xyz;

  vBefore = bed(p, refract(light, vec3(0.0, 1.0, 0.0), 0.75));
  vAfter = bed(p + vec3(0.0, h, 0.0), refract(light, n, 0.75));
  gl_Position = vec4(waterUv(vAfter.xz) * 2.0 - 1.0, 0.0, 1.0);
}
`,Ds=`
in vec3 vBefore;
in vec3 vAfter;
out vec4 outColor;

void main() {
  float before = length(dFdx(vBefore)) * length(dFdy(vBefore));
  float after = length(dFdx(vAfter)) * length(dFdy(vAfter));

  outColor = vec4(clamp(before / max(after, 1e-12), 0.0, ${Oe.toFixed(1)}) / ${Oe.toFixed(1)}, 0.0, 0.0, 1.0);
}
`,Bs=`
layout(location = 0) in vec3 aPosition;
uniform sampler2D uWaves;
uniform float uHasWaves;
out vec3 vWorld;
out vec2 vUv;

void main() {
  vec2 uv = aPosition.xz * 0.5 + 0.5;
  vec3 world = vec3(mix(${f0(-vt)}, ${f0(vt)}, uv.x), ${f0(S0)}, mix(${f0(Q0)}, ${f0(pt)}, uv.y));

  world.y += texture(uWaves, uv).r * ${f0(yo)} * uHasWaves;
  vWorld = world;
  vUv = uv;
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,ks=`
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
${sa}
${co}
${aa}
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
    vec2 slope = vec2(r - l, u - d) * ${f0(yo)} / (2.0 * ${Re});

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
  float depth = max(${f0(S0)} - bedPoint.y, 0.0);
  float caustic = uWater.z > 0.5 ? texture(uCaustics, waterUv(bedPoint.xz)).r * ${Oe.toFixed(1)} : 1.0;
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
`,Is=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aTag;
layout(location = 3) in vec4 aPad;
layout(location = 4) in float aFlower;
uniform sampler2D uWaves;
uniform float uHasWaves;
uniform vec2 uTexel;
uniform float uTime;
${co}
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
    * ${f0(yo)} / (2.0 * ${Re}) * uHasWaves;
  vec3 n = vec3(c * aNormal.x + s * aNormal.z, aNormal.y, -s * aNormal.x + c * aNormal.z);

  p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  p.y += dot(slope, p.xz);
  n = normalize(n - vec3(slope.x, 0.0, slope.y) * n.y);

  vec3 world = vec3(aPad.x, ${f0(S0)} + h * ${f0(yo)} + 0.006, aPad.y) + p;

  vWorld = world;
  vNormal = n;
  vLocal = aPosition.xz;
  vPart = int(aTag.x + 0.5);
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,Ts=`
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
`,Ls=`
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
`,Ps=`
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
`,oa={prowl:0,lunge:0,jaws:0,shake:0,sniff:0,notice:0,graze:0,low:0,gape:0,tug:0,chew:0,startle:0,away:1,buckle:0,fall:0,slump:0,aside:0,sunk:0,grief:0};function ea(){let t=[-1,0,0,1,0,0,-.8,.34,0,.8,.34,0,-.52,.68,0,.52,.68,0,0,1,0],e=t.map((n,a)=>a%3===2?1:0),o=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6];return{positions:new Float32Array(t),normals:new Float32Array(e),indices:new Uint16Array(o),extra:null}}var ro=t=>t*t*(3-2*t),Jt=t=>Math.min(1,Math.max(0,t));function Gs(t,e){let{gl:o}=t,n={w:so.create(t,36e3),g:it(t,Do.mesh(),{shells:3}),c:it(t,ze.mesh(),{twoSided:!0})},a=it(t,Pt.mesh()),l=it(t,De.mesh()),i=it(t,De.lid(),{mask:!0}),u=gn.mesh(),r=[it(t,u),it(t,u)],s=it(t,Be.mesh()),c=it(t,xn(ta),{twoSided:!0}),h=it(t,wn(ta.grove),{shells:5}),p=[...Object.values(n),a,l,i,...r,s,c,h],w=t.text.batch(56),b={world:!1,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:.2},E=Object.fromEntries([...X0,"ink"].map(m=>[m,new Float32Array(3)])),B=new Float32Array(4),M=new Float32Array(me*4),A=new Float32Array(48),G=new Float32Array(Pe*8),L=new Float32Array(Ge*8),R=new Float32Array($n.flat()),F=new Float32Array(He*4),S=_e(23),O=Object.fromEntries(X0.map(m=>[m,{x:0,y:0,z:0,yaw:0,phase:0,walk:0,sit:0,bend:0,high:0,jump:-1,holding:!1,carried:!1,stoop:null,lift:0,...oa}])),X={f:!1,w:!1,g:!1,c:!1,boat:!1},N={start:-10,x:0,z:0,heading:0,splashed:!0},q={x:1e9,z:1e9},P={},r0=e&&e.palette||{},Y=e&&e.state||0,k=null,J=null,$=null,p0=null,d0=V0(Y,"f")?Ho:-Ho,L0=S0,w0=0,D0=0,N0=0,tt=-10,a0=0,Y0=0,st=3,y0=0,E0=null,M0=null,b0=null,x0=!0;t.floor.height=S0-na-.6,t.floor.footprint=[0,0,.01,.01],t.floor.contact=0,t.floor.reach=.01,t.floor.pool=.01,t.floor.shadowReach=.01,t.bounds.center=[0,.2,-.3],t.bounds.radius=3.7,t.reflection={height:S0},(function(){let d=_e(11),f=(v,D,I,_)=>Math.hypot(Math.abs(v)-W0[I][0],D-W0[I][1])<_,x=0;for(;x<Pe;){let v=(d()-.5)*7.4,D=-2.9+d()*5.2,I=kt(v,D);if(I<S0+.012||X0.some(Z=>f(v,D,Z,.13))||Math.hypot(Math.abs(v)-Mo,D-Z0)<.16)continue;let _=I<S0+.07;if(_&&d()<.6||!he(v,D,.12)&&d()<.55)continue;let H=x*8;G[H]=v,G[H+1]=D,G[H+2]=(_?.025:.034)+d()*.045,G[H+3]=d()*Math.PI,G[H+4]=d(),G[H+5]=d(),G[H+6]=d()*2*Math.PI,G[H+7]=.0035+d()*.0035,x+=1}for(x=0;x<Ge;){let v=d()<.5?-1:1,D=-2.8+d()*5.4,I=de(D)+v*(dt-.05+d()**1.5*.17);if(Math.abs(D-Z0)<.62)continue;let _=x*8;L[_]=I,L[_+1]=D,L[_+2]=.1+d()*.15,L[_+3]=d()*Math.PI,L[_+4]=d(),L[_+5]=d(),L[_+6]=(v<0?1:-1)*Math.PI/2+(d()-.5)*1.3,L[_+7]=.0028+d()*.0025,x+=1}for(let v=0;v<He;v++)F[v*4]=(d()-.5)*5.6,F[v*4+1]=-2+d()*3.6,F[v*4+2]=.12+d()*.45,F[v*4+3]=d()})(),[...X0.flatMap(m=>[-1,1].map(d=>[d*W0[m][0],W0[m][1],.17,.25])),[-Mo-.05,Z0,.26,.6],[Mo+.05,Z0,.26,.6]].forEach((m,d)=>A.set(m,d*4));let y=(m,d)=>r0[m]||d,g=m=>Jo(m,[]),z=(m,d,f)=>m.map((x,v)=>x+(d[v]-x)*f);function W(){let{colors:m,dark:d}=t,f=g(y("c",d?"#4ade80":"#15803d")),x=d?[.03,.07,.035]:g("#5f9f3c");P.grass=z(x,f,.15),P.soil=g(d?"#3a2b20":"#7a5c3e"),P.mud=g(d?"#251c15":"#4d3b2b"),P.sand=g(d?"#5f513d":"#c2a87c"),P.stone=g(d?"#55524e":"#8e8a84"),P.weed=g(d?"#16261a":"#3e5a2e"),P.base=P.grass.map(H=>H*(d?.5:.42)),P.tip=P.grass.map((H,Z)=>H*1.15+(d?.01:.05)*(Z===2?0:1)),P.dry=g(d?"#5c5a2c":"#c9b46a"),P.reedBase=z(P.grass,g("#557a2a"),.5).map(H=>H*.5),P.reedTip=z(P.grass,g("#c9b46a"),d?.2:.35),P.scatter=g(d?"#0d2b2c":"#2f6058"),P.absorb=[1.55,.62,.72],P.foam=d?[.5,.56,.62]:[.95,.97,1],P.pad=z(P.grass,g("#3f7f2f"),.4).map(H=>H*.85),P.petal=g(d?"#f1dbe6":"#fff0f5").map(H=>H*(d?.8:1)),P.heart=g("#f3c63c"),P.red=g(m.red),P.warm=g(m.yellow),P.ink=g(d?m.text:m.ink),P.item=Object.fromEntries(X0.map(H=>[H,g(y(H,"#888888"))])),so.dress(n.w,d);let v=g("#8c5d3c").map(H=>H*(d?.85:1)),D=g(d?"#d8d2c6":"#f1ebe0");n.g.material(0,{color:v,roughness:.7,sheen:.35,detail:[1,110,6e-4,0],fur:[.0065,170,.15]}),n.g.material(1,{color:D,roughness:.75,sheen:.3,detail:[1,110,6e-4,0],fur:[.0065,170,.15]}),n.g.material(2,{color:g("#26201b"),roughness:.35}),io(),n.g.material(4,{color:g("#9b8b70"),roughness:.45,detail:[7,45,.0012,.93]}),n.g.material(5,{color:P.item.g,roughness:.55,sheen:.15,detail:[6,40,8e-4,0]}),n.g.material(6,{color:g("#d9a944"),roughness:.25,metalness:1}),n.g.material(7,{color:g("#3e2c20"),roughness:.85,sheen:.3,detail:[10,120,8e-4,0],fur:[.012,140,.6]}),n.c.material(0,{color:z(g("#c9df98"),P.item.c,.1),roughness:.7,translucency:.15}),n.c.material(1,{color:z(g("#78a95c"),P.item.c,.1),roughness:.8,translucency:.3}),n.c.material(2,{color:z(g("#3d7434"),P.item.c,.1),roughness:.8,translucency:.3}),n.c.material(3,{color:g("#d6e6b4"),roughness:.7}),a.material(0,{color:g(d?"#c99272":"#d9a07d"),roughness:.5,sheen:.12,detail:[9,60,3e-4,0]}),a.material(1,{color:P.item.f,roughness:.8,sheen:.25,detail:[3,16,5e-4,.6]}),a.material(2,{color:g(d?"#3c5482":"#34507e"),roughness:.85,sheen:.2,detail:[4,110,4e-4,0]}),a.material(3,{color:g("#5a3d27"),roughness:.45,detail:[6,30,.001,0]}),a.material(4,{color:g("#dcbc72"),roughness:.8,sheen:.25,detail:[5,70,8e-4,0]}),a.material(5,{color:g("#7e2a1c"),roughness:.6}),a.material(6,{color:g("#1e1814"),roughness:.5}),a.material(7,{color:g("#5a3e2a"),roughness:.85,sheen:.3,detail:[10,150,9e-4,0]}),a.material(8,{color:g("#ebe6dc"),roughness:.12}),a.material(9,{color:g("#4e6b7b"),roughness:.1}),a.material(10,{color:g("#b9b1a3"),roughness:.3,metalness:1}),a.material(11,{color:g(d?"#a86452":"#b56f5e"),roughness:.45,sheen:.1}),l.material(0,{color:g(y("boat",d?"#d98a12":"#9a4a12")),roughness:.42,detail:[2,14,5e-4,0]}),l.material(1,{color:g(d?"#8a613d":"#b58552"),roughness:.75,detail:[2,14,5e-4,0]}),l.material(2,{color:g(d?"#7a5636":"#a87a4b"),roughness:.8,detail:[2,9,6e-4,1]}),l.material(3,{color:g("#4a3222"),roughness:.55,detail:[2,30,4e-4,2]}),l.material(4,{color:g("#3a3a3c"),roughness:.35,metalness:1}),r.forEach(H=>{H.material(0,{color:g(d?"#a98458":"#cfa877"),roughness:.6,detail:[2,10,4e-4,2]}),H.material(1,{color:g("#3b2a1d"),roughness:.5,detail:[6,40,8e-4,0]})}),s.material(0,{color:g("#4b6a5c"),roughness:.3,metalness:.3}),s.material(1,{color:g("#e3e8e6"),roughness:.22,metalness:.6}),s.material(2,{color:g("#d27a40"),roughness:.5,translucency:.5}),s.material(3,{color:g("#101012"),roughness:.1});let I=z(P.grass,g("#557a2a"),.5);c.material(0,{color:g(d?"#77777a":"#a4a29d"),roughness:.85,detail:[8,30,.002,0]}),c.material(1,{color:g(d?"#565b62":"#7c7f84"),roughness:.3,detail:[8,30,.0015,0]}),c.material(2,{color:I,roughness:.6,translucency:.4}),c.material(3,{color:g(d?"#5b3a22":"#6e4426"),roughness:.9,sheen:.4}),c.material(4,{color:z(P.grass,g("#2f5a24"),.55).map(H=>H*.8),roughness:.75,sheen:.35,translucency:.5}),c.material(5,{color:z(P.grass,g("#6f9a35"),.5),roughness:.75,sheen:.35,translucency:.5}),c.material(6,{color:g(d?"#d9d6e6":"#ffffff"),roughness:.5,translucency:.5}),c.material(7,{color:g("#f2c230"),roughness:.45,glow:d?.08:0}),h.material(0,{color:g(d?"#3a3029":"#5b4a3c"),roughness:.9,detail:[6,14,.002,0]}),h.material(1,{color:z(P.grass,g("#2c5222"),.6).map(H=>H*.85),roughness:.8,sheen:.3,translucency:.6,detail:[1,9,.0015,0],fur:[.07,10,.1]}),h.material(2,{color:z(P.grass,g("#5d8a30"),.5),roughness:.8,sheen:.3,translucency:.6,detail:[1,9,.0015,0],fur:[.07,10,.1]});let _=d?[.05,.08,.16]:[0,0,0];p.forEach(H=>H.rim.set(_)),n.c.rim.fill(0),Uo(d?m.surface:m.surface2,b.halo),b.halo[3]=.92,X0.forEach(H=>Uo(y(H,"#888888"),E[H])),Uo(d?m.text:m.ink,E.ink),t.fog=d?.02:0,x0=!0}function v0(){let m=(f,x,v)=>v.forEach((D,I)=>{let[_,H,Z,C0,s0,Q]=x[D];f.joint(I+1,_,H,Z,C0,s0,Q,0)});n.g.skeleton(Do.skeleton),a.skeleton(Pt.skeleton),((f,x)=>x.forEach(([v,D,I,_])=>v.forEach(H=>f.comb(H,D,I,_))))(n.g,[[[1],0,-.2,-.8],[[2],0,-.4,-.7],[[3],0,-1,.1],[[4],0,.3,-.6],[[5,6,7,8,9,10,11,12,13,14],0,-.8,0]]),m(n.c,ze.joints,["leaves"]),m(s,Be.joints,["tail"])}let c0=(m,d)=>[d*W0[m][0],W0[m][1]],B0=m=>m<0?1.2:-1.2,i0=()=>L0+ls,V=m=>m*Math.PI/2,h0=m=>m-wo*Math.round(m/wo);function F0(m){if(!k)return(V0(Y,"f")?1:-1)*Ho;let d=Jt((m-k.rowStart)/(k.rowEnd-k.rowStart)),f=.016*Math.sin(Math.PI*d)*Math.sin(Wn*(m-k.rowStart));return k.from*Ho+(k.to-k.from)*Ho*Jt(ro(d)+f)}function ot(m,d,f){let x=m,v=-m,D=d.find(K=>K!=="f")||null,I=D&&D!=="c"?D:null,_=D==="c",H={},Z={},C0={},s0=[],Q=K=>({ground:K}),U=K=>({boat:K}),k0=K=>Q([K*Mo,Z0]),l0=(K,u0,H0,Qt={})=>{let Yt=Z[K]||0,$t={t0:Yt,t1:Yt+H0,kind:u0,phase:C0[K]||0,...Qt};return(H[K]=H[K]||[]).push($t),Z[K]=$t.t1,$t},j0=(K,u0)=>K.ground?Math.hypot(u0.ground[0]-K.ground[0],u0.ground[1]-K.ground[1]):Math.abs(u0.boat-K.boat)*n0,G0=(K,u0,H0,Qt,Yt)=>{let $t=j0(u0,H0),Ma=l0(K,"walk",Math.max(.3,$t/Qt),{from:u0,to:H0,distance:$t,...Yt});return C0[K]=(C0[K]||0)+$t,Ma},et=(K,u0)=>Math.atan2(u0[0]-K[0],u0[1]-K[1]),Et=(K,u0)=>{let H0=Math.hypot(u0[0]-K[0],u0[1]-K[1])||1;return[K[0]+(u0[0]-K[0])/H0*Qn,K[1]+(u0[1]-K[1])/H0*Qn]},Lt=x*I0.seat,ht=x*(I0.seat+.12),lt=x*.12;if(f){let{hop:K,row:u0}=ds;return d.forEach(H0=>{let Qt=H0==="f"?Lt:H0==="c"?-x*I0.cabbage:-x*I0.cargo,Yt=V(H0==="f"?x:-x);l0(H0,"hop",K,{from:Q(c0(H0,x)),to:U(Qt),yaw:Yt}),l0(H0,"ride",u0,{at:U(Qt),yaw:Yt,seated:H0==="f"}),l0(H0,"hop",K,{from:U(Qt),to:Q(c0(H0,v)),yaw:B0(v)})}),{plan:H,rowStart:K,rowEnd:K+u0,arrives:2*K+u0,end:2*K+u0,landings:[K,K+u0],from:m}}let mt=c0("f",x);if(I){G0(I,Q(c0(I,x)),k0(x),ut[I]);let K=l0(I,"jump",Kn,{from:k0(x),to:U(x*.22)});l0(I,"jump",hs,{from:U(x*.22),to:U(-x*I0.cargo)}),s0.push(K.t1,Z[I]);let u0=K.t1-j0(Q(mt),k0(x))/ut.f;u0>0&&l0("f","wait",u0,{at:Q(mt),yaw:B0(x)})}else if(_){let K=c0("c",x),u0=Et(K,mt);G0("f",Q(mt),Q(u0),ut.f),l0("f","bend",le,{at:Q(u0),yaw:et(u0,K),act:"lift",spot:Q(K)}),mt=u0}G0("f",Q(mt),k0(x),ut.f,{holding:_});let Ro=l0("f","step",Un,{from:k0(x),to:U(x*I0.near),holding:_,distance:So.f/2});C0.f+=So.f/2,s0.push(Ro.t1),_?(G0("f",U(x*I0.near),U(lt),ut.boat,{holding:_}),l0("f","bend",le,{at:U(lt),yaw:V(-x),act:"set",spot:U(-x*I0.cabbage)}),l0("f","turn",_o,{at:U(lt),from:V(-x),to:V(x)}),G0("f",U(lt),U(ht),ut.boat)):(G0("f",U(x*I0.near),U(ht),ut.boat),l0("f","turn",_o,{at:U(ht),from:V(-x),to:V(x)})),l0("f","sit",fs,{from:U(ht),to:U(Lt),yaw:V(x)});let Eo=Z.f+.45,Ye=Eo+ms,pe=Ye+.05;if(l0("f","ride",pe-Z.f,{at:U(Lt),yaw:V(x),seated:!0}),I){l0(I,"ride",pe-Z[I],{at:U(-x*I0.cargo),yaw:V(-x)});let K=l0(I,"jump",Kn,{from:U(-x*I0.cargo),to:k0(v)});s0.push(K.t0),G0(I,k0(v),Q(c0(I,v)),ut[I]),l0(I,"turn",_o*.6,{at:Q(c0(I,v)),from:et(k0(v).ground,c0(I,v)),to:B0(v)})}l0("f","stand",us,{from:U(Lt),to:U(ht),yaw:V(x)}),l0("f","turn",_o,{at:U(ht),from:V(x),to:V(-x)}),_?(G0("f",U(ht),U(lt),ut.boat),l0("f","bend",le,{at:U(lt),yaw:V(-x),act:"lift",spot:U(-x*I0.cabbage)}),G0("f",U(lt),U(-x*I0.near),ut.boat,{holding:_})):G0("f",U(ht),U(-x*I0.near),ut.boat);let wa=l0("f","step",Un,{from:U(-x*I0.near),to:k0(v),holding:_,distance:So.f/2}),Ao=k0(v).ground;if(C0.f+=So.f/2,s0.push(wa.t0),_){let K=c0("c",v),u0=Et(K,Ao);G0("f",Q(Ao),Q(u0),ut.f,{holding:_}),l0("f","bend",le,{at:Q(u0),yaw:et(u0,K),act:"set",spot:Q(K)}),Ao=u0}if(G0("f",Q(Ao),Q(c0("f",v)),ut.f),l0("f","turn",_o*.6,{at:Q(c0("f",v)),from:et(Ao,c0("f",v)),to:B0(v)}),_){let K=H.f.filter(H0=>H0.kind==="bend").map(H0=>(H0.t0+H0.t1)/2),u0=[Q(c0("c",x)),U(-x*I0.cabbage),Q(c0("c",v))];H.c=[{t0:0,t1:K[0],kind:"rest",at:u0[0]},{t0:K[0],t1:K[1],kind:"carried"},{t0:K[1],t1:K[2],kind:"rest",at:u0[1]},{t0:K[2],t1:K[3],kind:"carried"},{t0:K[3],t1:K[3]+.01,kind:"rest",at:u0[2]}]}return{plan:H,rowStart:Eo,rowEnd:Ye,arrives:Z.f,end:Math.max(...Object.values(Z),pe+1),landings:s0,from:m}}let e0=new Float32Array(3),m0=new Float32Array(3);function nt(m,d,f){return m.ground?(f[0]=m.ground[0],f[2]=m.ground[1],f[1]=kt(f[0],f[2])):(f[0]=F0(d)+m.boat*n0,f[1]=i0(),f[2]=Z0),f}let It=m=>Math.max(0,1-Math.min(Math.abs(m-I0.seat),Math.abs(m+I0.seat))/.3);function Tt(m,d){let f=O[m],x=k.plan[m],v=x[x.length-1];for(let _=0;_<x.length;_++)if(d<x[_].t1){v=x[_];break}let D=Jt((d-v.t0)/Math.max(1e-6,v.t1-v.t0)),I=(_,H)=>(v.phase+_)/So[m]*wo+(H||0);if(gt(f),d>=v.t1&&v===x[x.length-1]&&v.kind!=="ride"){let[_,H]=c0(m,k.to);f.x=_,f.z=H,f.y=kt(_,H),f.yaw=m==="c"?f.yaw:B0(k.to);return}switch(v.kind){case"wait":case"rest":case"ride":case"turn":case"bend":{nt(v.at,d,e0),f.x=e0[0],f.y=e0[1],f.z=e0[2],v.kind==="turn"?(f.yaw=v.from+h0(v.to-v.from)*ro(D),f.walk=.35*Math.sin(Math.PI*D),f.phase=I(0,Math.PI*D)):v.yaw!==void 0&&(f.yaw=v.yaw),v.kind==="ride"&&(f.sit=v.seated?1:0),v.kind==="bend"&&(f.bend=Math.sin(Math.PI*D),f.stoop=v,f.holding=v.act==="lift"?D>=.5:D<.5);break}case"walk":case"step":{nt(v.from,d,e0),nt(v.to,d,m0),f.x=e0[0]+(m0[0]-e0[0])*D,f.z=e0[2]+(m0[2]-e0[2])*D,f.y=v.kind==="step"?e0[1]+(m0[1]-e0[1])*Ne(.25,.85,D):v.from.ground?kt(f.x,f.z):i0(),f.yaw=Math.atan2(m0[0]-e0[0],m0[2]-e0[2]),f.walk=v.kind==="step"?1:Math.min(1,(d-v.t0)/.25,(v.t1-d)/.25,1),f.phase=I(v.distance*D),f.holding=!!v.holding,v.from.boat!==void 0&&v.to.boat!==void 0&&(f.high=It(v.from.boat+(v.to.boat-v.from.boat)*D));break}case"jump":case"hop":{nt(v.from,d,e0),nt(v.to,d,m0);let _=ee(D),H=Math.hypot(m0[0]-e0[0],m0[2]-e0[2]),Z=v.kind==="hop"?ro(D):_.flight;f.x=e0[0]+(m0[0]-e0[0])*Z,f.z=e0[2]+(m0[2]-e0[2])*Z,f.y=e0[1]+(m0[1]-e0[1])*Z+(.06+.12*H)*(v.kind==="hop"?Math.sin(Math.PI*D):_.height),f.yaw=H>.01&&v.kind==="jump"?Math.atan2(m0[0]-e0[0],m0[2]-e0[2]):v.yaw??f.yaw,f.jump=v.kind==="jump"?D:-1,m==="f"&&(f.sit=v.to.boat!==void 0?D:1-D);break}default:f.carried=!0}}function gt(m){m.walk=0,m.sit=0,m.bend=0,m.high=0,m.jump=-1,m.holding=!1,m.carried=!1,m.stoop=null,Object.assign(m,oa)}function J0(m,d,f,x){for(let v=0;v<me;v++)if(M[v*4+3]===0){M[v*4]=(m+vt)/(2*vt),M[v*4+1]=(d-Q0)/(pt-Q0),M[v*4+2]=f,M[v*4+3]=x,y0=1;return}}function qt(){let m=t.still,d=k?k.u:0;L0=S0+(m?0:.004*Math.sin(a0*1.7)+.002*Math.sin(a0*3.1+1)),d0=F0(d),w0=k&&d>k.rowStart&&d<k.rowEnd?1:0,D0=k?ro(Jt(Math.min((d-k.rowStart+.45)/.45,(k.rowEnd+.4-d)/.4))):0,N0=k?Wn*Math.max(0,Math.min(d,k.rowEnd)-k.rowStart)+Math.PI/2:Math.PI/2;for(let f=0;f<X0.length;f++){let x=X0[f],v=O[x];if(k&&k.plan[x])Tt(x,d);else{let D=V0(Y,x)?1:-1,[I,_]=c0(x,D);gt(v),v.x=I,v.z=_,v.y=kt(I,_),v.yaw=B0(D)}if(J&&J.there.includes(x)&&(J.plan.pose(x,Math.max(0,J.u),v),v.x+=v.aside*Math.cos(v.yaw)*n0,v.z-=v.aside*Math.sin(v.yaw)*n0,v.y=kt(v.x,v.z)),$&&x!=="c"){let D=Jt(((a0-$.start)/xo-f*.1)/.5);D>0&&D<1&&(v.y+=(x==="f"?.05:.1)*ee(D).height,v.jump=D)}}if(k&&!m)for(let f=0;f<k.landings.length;f++)d>=k.landings[f]&&!k.splashed[f]&&(k.splashed[f]=!0,tt=a0,J0(d0,Z0,3.4,-.012));J&&(J.eaten=J.plan.eaten(J.u),!J.seen&&!m&&(!k||k.u>=k.arrives)&&(J.seen=J.u),O.f.grief=k&&k.u<k.arrives?0:ro(Jt((J.u-Math.max(J.plan.told,J.seen))/.6))),k&&(k.rate>0?d>=k.end:d<=0)&&(k=null,Y===Me&&!m&&($={start:a0})),U0(),ia(),ua()}let bt=new Float32Array(6),jt=new Float32Array(3);function Oo(m,d,f,x,v=0){let D=O.f,I=Math.cos(D.yaw),_=Math.sin(D.yaw);return x[v]=D.x+(I*m+_*f)*n0,x[v+1]=D.y+D.lift+d*n0,x[v+2]=D.z+(-_*m+I*f)*n0,x}function lo(m,d,f){let x=O.f,v=Math.cos(x.yaw),D=Math.sin(x.yaw),I=(m-x.x)/n0,_=(f-x.z)/n0;return[v*I-D*_,(d-x.y-x.lift)/n0,D*I+v*_]}function U0(){let m=t.still?0:a0,d=$?Math.min(1,(a0-$.start)/.3)*(1-Math.max(0,(a0-$.start-xo+.4)/.4)):0;ca(),["w","g"].forEach(f=>q0(f,m)),bo(m,d),ra(m),la(m),X0.forEach(f=>{(f==="f"?a:n[f]).glow(p0===f?t.dark?.2:.08:0)})}let A0=(m,d)=>Math.max(-1.2,Math.min(1.2,h0(Math.atan2(d.x-m.x,d.z-m.z)-m.yaw)));function q0(m,d){let f=O[m],x=n[m],v=f.walk,D=f.phase/wo,I=f.jump>=0?ee(f.jump):null,_=m==="w",H=(I?I.crouch:0)+.45*f.prowl+.35*f.lunge+.8*f.buckle,Z=f.slump,C0=1-Z,s0=j0=>-f.away*Z*(j0===f.away?.3:.1);[[0,9,10,13,1],[.5,11,12,14,-1]].forEach(([j0,G0,et,Et,Lt])=>{let[ht,lt]=Te(D+j0),mt=-.3*ht*v-.35*H+.34*f.lunge,Ro=.5*lt*v+.6*H-.12*f.lunge,Eo=-.8*lt*v-.6*H;I&&(mt+=.6*I.push-.4*I.tuck*(1-I.push),Ro+=-.35*I.push+.45*I.tuck,Eo+=.45*I.push-.55*I.tuck),x.pose(G0,mt*C0+(Lt>0?.05:.2)*Z,0,s0(Lt)),x.pose(et,Ro*C0+.12*Z,0,0),x.pose(Et,Eo*C0-.1*Z,0,0)}),[[.25,5,6,1],[.75,7,8,-1]].forEach(([j0,G0,et,Et])=>{let[Lt,ht]=Te(D+j0),lt=-.32*Lt*v-.15*H+(Et>0?-.35:.34)*f.lunge-.22*f.graze*f.low,mt=.95*ht*v+.5*H+(Et>0?.2:0)*f.lunge+.34*f.graze*f.low;I&&(lt+=-.55*I.tuck*(1-I.land)-.35*I.land,mt+=1.5*I.tuck*(1-I.land)),x.pose(G0,lt*C0+(Et>0?-.12:-.3)*Z,0,s0(Et)),x.pose(et,mt*C0+(Et>0?.3:.12)*Z,0,0)});let Q=(I?-.28*I.push+.22*I.land:0)+.06*f.lunge+.12*f.graze*f.low,U=-.09*H*C0-.006*v*Math.abs(Math.cos(2*wo*D))-.03*f.graze*f.low;x.pose(1,Q,0,f.fall),f.lift=(U+f.sunk)*n0,x.place(f.x,f.y+f.lift,f.z,f.yaw),x.scale(go[m],go[m],go[m]);let k0=.05*v*Math.sin(2*wo*D)*(1-.6*f.prowl),l0=(1-v)*(1-f.lunge)*(1-f.notice)*(1-f.prowl)*(I?0:1);if(_){let j0=(.3*Math.sin(d*.31)+.85*-Math.sign(Math.sin(f.yaw))*ro(Jt(2.2*Math.sin(d*.19+.9)-.9)))*l0*(1-f.sniff),G0=A0(f,O.g)*Math.max(f.notice,.8*f.prowl*(1-f.lunge)),et=(.24+.05*Math.sin(d*9)*(1-.6*v))*(1-.85*Math.max(f.prowl,f.notice))*(1-.6*f.sniff);x.pose(so.neck,.05*Math.sin(d*.7)*l0+.34*f.prowl+.12*f.lunge+.85*f.sniff+k0-(I?.2*I.push:0),.4*j0+.45*G0+.16*f.shake*Math.sin(f.phase+(J?J.u:0)*30),.1*f.shake*Math.sin((J?J.u:0)*30)),x.pose(so.head,.16-.26*f.prowl-.1*f.lunge+.2*f.sniff+.02*Math.sin(d*.9),.6*j0+.5*G0,.04*Math.sin(d*.43)*l0),x.pose(so.jaw,Math.max(.02,et+f.jaws),0,0),x.pose(so.tail,.12+.15*v+.1*f.prowl+(I?.5*I.push:0),Math.sin(d*($?15:3))*($?.5:.16)*(1-.5*v)*(1-f.prowl),0)}else{let j0=Math.max(f.chew,(1-v)*(1-f.graze)*(1-f.startle)*C0);x.pose(2,(.05*Math.sin(d*.5)*l0+k0-(I?.25*I.push:0)+f.graze*(1.1+.34*f.low)+.1*f.gape-.26*f.tug-.22*f.startle+.3*f.buckle)*C0+.16*Z,(.3*Math.sin(d*.23+1)*l0*(1-f.graze)+.12*f.tug*Math.sin(f.low*40)+(f.startle?.75*f.startle*A0(f,O.w):0))*C0-f.away*.2*Z,0),x.pose(3,(.04+.08*Math.max(0,Math.sin(d*(f.chew?11:5.2)))*j0+.34*f.gape+.2*f.startle)*C0+.06*Z,.05*Math.sin(d*(f.chew?5.5:2.6))*j0,0),x.pose(4,(-.2+.2*Math.sin(d*9))*C0,0,0),wt(f.slump>.5)}}let xt=!1;function wt(m){m!==xt&&(xt=m,io())}function io(){let{dark:m}=t;n.g.material(3,xt?{color:g("#6d4529").map(d=>d*(m?.85:1)),roughness:.8}:{color:g("#c99a32"),roughness:.08,glow:m?.2:.03}),n.g.material(8,xt?{color:g("#2b1c12"),roughness:.8}:{color:g("#0c0c0e"),roughness:.1})}function bo(m,d){let f=O.f,x=kn(f.phase,f.walk,f.high),v=Dn(-(xs-qn),ws,jn,Vn),D=x.legs.map(s0=>{let Q=s0.hip-1.25*f.bend,U=s0.knee+2*f.bend;return Q+=(v[0]-Q)*f.sit,U+=(v[1]-U)*f.sit,[Q,U,-(Q+U)+s0.foot*(1-f.sit)*(1-f.bend)]}),I=Math.min(...D.map(([s0,Q])=>Bn(s0,Q,jn,Vn)[0])),_=d?.05*Math.max(0,Math.sin(m*9)):0,H=f.sit*D0,Z=w0?(1-Math.sin(N0))/2:.4;f.lift=(-(gs-qn)-I)*n0+_,a.place(f.x,f.y+f.lift,f.z,f.yaw),a.scale(n0,n0,n0),a.pose(1,0,x.twist,0),a.pose(2,.04*f.walk+(f.holding?.07:0)+.62*f.bend+.2*Math.sin(Math.PI*f.sit)*(1-H)+(.28-.55*Z)*H,-.8*x.twist,0),a.pose(3,.3*f.bend-.1*H+.16*f.grief,.22*Math.sin(m*.45)*(1-f.walk)*(1-H)*(1-f.bend)*(1-f.grief)+.2*Math.sin(m*2.6)*f.grief,0),[[8,9,12,1],[10,11,13,-1]].forEach(([s0,Q,U,k0],l0)=>{a.pose(s0,D[l0][0],0,.05*k0*f.sit),a.pose(Q,D[l0][1],0,0),a.pose(U,D[l0][2],0,0)});let C0=.04*Math.sin(m*1.3);if([[4,5,14,1],[6,7,15,-1]].forEach(([s0,Q,U,k0],l0)=>{let j0=x.arms[l0]+C0*k0,G0=-.3*k0,et=f.sit*(1-H);a.pose(s0,d?-2.6*d:j0*(1-et)-.5*et,0,d?0:G0+.08*k0*et),a.pose(Q,d?-.2:-(.12+x.elbows[l0]*f.walk)*(1-et)-.95*et,0,0),a.pose(U,0,0,0)}),H>0)for(let s0=0;s0<2;s0++){let Q=s0===0?1:-1,U=Oo(.3*Q,.9,.3,jt),k0=lo(U[0]+(bt[s0*3]-U[0])*H,U[1]+(bt[s0*3+1]-U[1])*H,U[2]+(bt[s0*3+2]-U[2])*H);oe(a,Vt[s0],Pt.arm,Q,k0,[Q,-.5,-.6],1.2*Q)}else if(f.grief>0)for(let s0=0;s0<2;s0++){let Q=s0===0?1:-1,U=[.3+(.115-.3)*f.grief,.92+(1.6-.92)*f.grief,.12+.24*Math.sin(Math.PI*f.grief)-.03*f.grief];oe(a,Vt[s0],Pt.arm,Q,[U[0]*Q,U[1],U[2]],[Q,-.6,.35],0)}else if(f.holding||f.stoop){let s0=Je();for(let Q=0;Q<2;Q++){let U=Q===0?1:-1;oe(a,Vt[Q],Pt.arm,U,[s0[0]+.2*U,s0[1]+.12,s0[2]],[U,-1,-.4],0)}}}let Vt=[{parent:2,upper:4,lower:5},{parent:2,upper:6,lower:7}];function Je(){let m=O.f,d=[0,.86,.33];if(!m.stoop)return d;nt(m.stoop.spot,k?k.u:0,e0);let f=lo(e0[0],e0[1],e0[2]);return d.map((x,v)=>x+(f[v]-x)*m.bend)}function ra(m){let d=O.c,f=O.f;if(d.carried||f.stoop&&f.holding){let v=Je();Oo(v[0],v[1],v[2],jt),d.x=jt[0],d.y=jt[1],d.z=jt[2],d.yaw=f.yaw}d.lift=0,n.c.place(d.x,d.y,d.z,d.yaw);let x=1-.75*(J?J.eaten/no:0);n.c.scale(go.c*x,go.c*x,go.c*x),n.c.angle(1,.03*Math.sin(m*2.2))}function ca(){let m=k?k.from:V0(Y,"f")?1:-1,d=w0?ro(Jt((-Math.cos(N0)+.25)/.7)):0,f=.38*Math.sin(N0),x=D0;r.forEach((v,D)=>{let I=D===0?1:-1,[_,H,Z]=Vo(I,m),C0=_*x,s0=Yn+(H-Yn)*x,Q=I*.12+(Z-I*.12)*x,U=I>0?Math.PI/2:-Math.PI/2,k0=U+h0((I>0?-m*f:Math.PI+m*f)-U)*x,l0=(.08+.17*d)*x,j0=Math.cos(k0),G0=Math.sin(k0);v.place(d0+C0*n0,L0+s0*n0,Z0+Q*n0,k0),v.scale(n0,n0,n0),v.tilt(l0,0),bt[D*3]=d0+C0*n0+G0*-.66*Math.cos(l0)*n0,bt[D*3+1]=L0+s0*n0+.66*Math.sin(l0)*n0,bt[D*3+2]=Z0+Q*n0+j0*-.66*Math.cos(l0)*n0})}function la(m){let d=a0-tt,f=d<1.6?.07*Math.exp(-2.8*d)*Math.sin(d*9):0,x=t.still?0:1,v=x*(.015*Math.sin(m*1.3)+f*.4),D=x*(.006*Math.sin(m*.9+1)+.01*Math.cos(N0)*w0+f*.6);l.place(d0,L0,Z0,0),l.scale(n0,n0,n0),l.tilt(v,D),l.glow(p0==="boat"?t.dark?.16:.07:0),i.place(d0,L0,Z0,0),i.scale(n0,n0,n0),i.tilt(v,D)}function ia(){let m=(a0-N.start)/Ms;if(m>=0&&m<1){let d=.34*m;s.show(!0),s.place(N.x+Math.sin(N.heading)*d,S0-.035+1.08*m*(1-m),N.z+Math.cos(N.heading)*d,N.heading),s.tilt(-1.05+2.1*m,0),s.scale(1.3,1.3,1.3),s.angle(1,.45*Math.sin(a0*28));return}s.show(!1),N.splashed||(N.splashed=!0,J0(N.x+Math.sin(N.heading)*.34,N.z+Math.cos(N.heading)*.34,2.4,-.016))}function fa(){N.start=a0,N.x=de(-1.4)+(S()-.5)*1.6,N.z=-2.3+S()*1.6,N.heading=S()*2*Math.PI,N.splashed=!1,J0(N.x,N.z,1.6,-.01),st=a0+5+5*S()}function ua(){if($&&a0-$.start<xo){let m=Math.sin(Math.PI*((a0-$.start)/xo));t.light(0,W0.f[0],1,.4,3,P.warm[0]*2.5*m,P.warm[1]*2.5*m,P.warm[2]*2.5*m),t.lightCount=1}else t.lightCount=0}function ha(){let m=t.ratio,d=t.width>=520;w.clear();for(let f=0;f<X0.length;f++){let x=X0[f],v=O[x],D=v.y+(v.fall?0:v.lift)+Se[x]*(1-.62*v.slump)*(1-.6*(x==="c"&&J?J.eaten/no:0))+.05;w.text(x,v.x,D,v.z,17*m,E[x],.5,d?.95:.2,1),d&&w.text(is[x],v.x,D,v.z,11*m,E.ink,.5,.15,.9)}w.text("left bank",-1.8,kt(-1.8,1.45),1.45,12*m,E.ink,.5,-.36,.7),w.text("right bank",1.8,kt(1.8,1.45),1.45,12*m,E.ink,.5,-.36,.7)}function Ue(m,d,f,x,v,D){let I=m[0]-f,_=m[1]-x,H=m[2]-v,Z=I*d[0]+_*d[1]+H*d[2],C0=Z*Z-(I*I+_*_+H*H-D*D),s0=C0>=0?-Z-Math.sqrt(C0):-1;return s0>0?s0:1/0}let ma={f:[.42,.3],w:[.22,.3],g:[.22,.28],c:[.07,.14]};function Ke(m,d){let f=1/0,x=null;for(let v=-1;v<=1;v++){let D=Ue(m,d,d0+v*ue*.6,S0+.03,Z0,.3);D<f&&(f=D,x="boat")}for(let v=0;v<X0.length;v++){let D=X0[v],I=O[D],[_,H]=ma[D],Z=Ue(m,d,I.x,I.y+I.lift+_,I.z,H);Z<f&&(f=Z,x=D)}return x}function We(m,d,f){if(d[1]>=-1e-4)return!1;let x=(S0-m[1])/d[1],v=m[0]+d[0]*x,D=m[2]+d[2]*x;return Math.abs(v)>vt||D<Q0+.3||D>pt-.3||kt(v,D)>S0-.01?!1:(f[0]=v,f[1]=D,!0)}function qe(){X0.forEach(m=>{X[m]=!1}),sn(Y).forEach(m=>{X[m.cargo||"f"]=!0}),X.boat=X.f}let je=m=>!!m&&!k&&X[m];function da(m){let d=V0(Y,"f")?-1:1,f=["w","g","c"].filter(v=>V0(Y,v)!==V0(Y,"f"));J={plan:An(d,Object.fromEntries(f.map(v=>[v,c0(v,d)])),B0(d)),there:f,u:-m,told:!1,eaten:0,seen:0,state:Y}}function pa(m,d,f,x){if(m===Y)return;let v=Y,D=X0.filter(Z=>V0(v,Z)!==V0(m,Z)),I=V0(f?m:v,"f")?1:-1,_=!x&&D.includes("f")&&D.length<=2&&D.every(Z=>V0(v,Z)===V0(v,"f")),H=f&&k&&k.rate>0?k:null;if($=null,Y=m,qe(),_&&!t.still&&f)k=H||{from:I,to:-I,...ot(I,D,!1)},k.u=H?k.u:k.end,k.rate=-Math.max(3,k.u/vs),k.splashed=k.landings.map(()=>!0),J=null;else{let Z=_&&!t.still?ot(I,D,d):null;k=Z&&{from:I,to:-I,...Z,u:0,rate:1,splashed:Z.landings.map(()=>!1)},J=null,ye(Y).length?(da(k?k.rowStart+ps:0),t.still&&(J.u=J.plan.end)):!k&&!x&&m===Me&&!t.still&&($={start:a0})}x0=!0}function va(){if(!t.caps.floatTargets)return null;let m=()=>fo(o,{width:Ut,height:Kt,internalFormat:o.RGBA16F,format:o.RGBA,type:o.HALF_FLOAT}),d=[m(),m()],f=d.map(x=>xe(o,x));return f.some(x=>!x)?(o.bindFramebuffer(o.FRAMEBUFFER,null),null):(f.forEach(x=>{o.bindFramebuffer(o.FRAMEBUFFER,x),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT)}),o.bindFramebuffer(o.FRAMEBUFFER,null),{textures:d,framebuffers:f,current:0,program:ve(o,tn,Cs,{uState:9,uGround:8}),ready:!1,vao:o.createVertexArray()})}function ga(){let m=fo(o,{width:Rn,height:Jn,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE}),d=xe(o,m);return o.bindFramebuffer(o.FRAMEBUFFER,null),d?{texture:m,framebuffer:d,program:ve(o,`${Ko}${Ze}${zs}`,`${Ko}${Ds}`,{uWaves:4,uGround:8}),mesh:At(o,Xn(Ut-1,Kt-1)),ready:!1}:null}function Ve(m){M0.ready||(ge(o,M0.program),M0.ready=!0);let d=M0.program.uniforms;o.useProgram(M0.program.program),o.viewport(0,0,Ut,Kt),o.disable(o.DEPTH_TEST),o.disable(o.CULL_FACE),o.disable(o.BLEND),o.bindVertexArray(M0.vao),o.uniform2f(d.uTexel,1/Ut,1/Kt),o.uniform1f(d.uFlow,9e-4),o.activeTexture(o.TEXTURE8),o.bindTexture(o.TEXTURE_2D,E0.groundMap);for(let f=0;f<m;f++)o.uniform4fv(d.uSource,M),o.activeTexture(o.TEXTURE9),o.bindTexture(o.TEXTURE_2D,M0.textures[M0.current]),o.bindFramebuffer(o.FRAMEBUFFER,M0.framebuffers[1-M0.current]),o.drawArrays(o.TRIANGLES,0,3),M0.current=1-M0.current,M.fill(0);o.activeTexture(o.TEXTURE9),o.bindTexture(o.TEXTURE_2D,null),b0&&Qe(),o.bindFramebuffer(o.FRAMEBUFFER,null),o.enable(o.DEPTH_TEST),o.enable(o.CULL_FACE)}function Qe(){b0.ready||(ge(o,b0.program),b0.ready=!0);let m=b0.program.uniforms;o.bindFramebuffer(o.FRAMEBUFFER,b0.framebuffer),o.viewport(0,0,Rn,Jn),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT),o.useProgram(b0.program.program),o.uniform2f(m.uTexel,1/Ut,1/Kt),o.uniform1f(m.uTime,t.still?0:a0),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,M0?M0.textures[M0.current]:E0.flat),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE),Ft(o,b0.mesh),o.disable(o.BLEND)}function xa(){if(w0&&k&&k.rate>0){let m=Math.sign(k.to-k.from);J0(d0+m*ue*.85,Z0,3.2,-.006),J0(d0-m*ue*.95,Z0,2.2,.0022),Math.abs(Math.cos(N0)+.6)<.08&&[1,-1].forEach(d=>{let[f,,x]=Vo(d,k.from);J0(d0+f*n0-k.from*.64*Math.sin(.38*Math.sin(N0)),Z0+x*n0+d*.64,1.5,-.005)})}}return W(),v0(),qe(),qt(),{gpu(){o.activeTexture(o.TEXTURE15);let m=fo(o,{width:T0+1,height:at+1,internalFormat:o.R16F,format:o.RED,type:o.FLOAT,data:Wt}),d=(x,v,D)=>({buffer:x,stride:v,attributes:D}),f=[{location:3,size:4,offset:0},{location:4,size:4,offset:16}];E0={groundMap:m,ground:{mesh:At(o,ys()),program:t.program({vertex:bs,fragment:Es,samplers:{uGround:8}})},grass:{mesh:At(o,ea(),d(Xt(o,o.ARRAY_BUFFER,G),32,f)),program:t.program({vertex:As,fragment:Fs,samplers:{uGround:8}})},reeds:At(o,ea(),d(Xt(o,o.ARRAY_BUFFER,L),32,f)),water:{mesh:At(o,Xn(80,200)),program:t.program({vertex:Bs,fragment:ks,samplers:{uReflection:2,uCaustics:3,uWaves:4,uGround:8}})},lily:{mesh:At(o,Mn(),d(Xt(o,o.ARRAY_BUFFER,R),20,[{location:3,size:4,offset:0},{location:4,size:1,offset:16}])),program:t.program({vertex:Is,fragment:Ts,samplers:{uWaves:4,uGround:8}})},flies:{mesh:At(o,Xe(),d(Xt(o,o.ARRAY_BUFFER,F),16,[{location:3,size:4,offset:0}])),program:t.program({vertex:Ls,fragment:Ps})},flat:fo(o,{width:1,height:1,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,data:new Uint8Array(4)}),even:fo(o,{width:1,height:1,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,data:new Uint8Array([32,0,0,255])})},M0=va(),b0=ga(),p.forEach(x=>x.gpu()),y0=1,x0=!0},theme:W,message(m){switch(m.type){case"state":pa(m.state,m.quick,m.back,m.fresh);break;case"palette":r0=m.palette||r0,W();break;default:}},hover(m,d){let f=m?Ke(m,d):null,x=je(f)?f:null;x!==p0&&(p0=x,x0=!0),m&&!f&&We(m,d,m0)&&Math.hypot(m0[0]-q.x,m0[1]-q.z)>.035&&(J0(m0[0],m0[1],1.6,-.0032),q.x=m0[0],q.z=m0[1])},tap(m,d){let f=Ke(m,d);je(f)?t.send({type:"take",cargo:f==="f"||f==="boat"?null:f}):!f&&We(m,d,m0)&&J0(m0[0],m0[1],2.6,-.02)},motion(){t.still&&(k=null,$=null,N.start=-10,J&&(J.u=J.plan.end),N.splashed=!0),x0=!0},update(m){let d=!!(k||J||$&&a0-$.start<xo);if(t.still||(a0+=m,k&&(k.u+=m*k.rate),J&&(J.u+=m)),J&&!J.told&&J.u>=J.plan.told&&(J.told=!0,t.send({type:"lost",state:J.state})),$&&a0-$.start>=xo&&($=null),!t.still&&a0>st&&fa(),qt(),B[0]=a0,E0&&M0&&!t.still){Y0=Math.min(3,Y0+m/cs);let x=0;for(;Y0>=1;)Y0-=1,x+=1;x&&(xa(),Ve(x))}else E0&&y0&&(M0?Ve(1):b0&&(Qe(),o.bindFramebuffer(o.FRAMEBUFFER,null),o.enable(o.DEPTH_TEST),o.enable(o.CULL_FACE)));y0=0,(d||x0)&&t.shadowsMoved();let f=x0;return x0=!1,!t.still||d||f},draw(m){if(!E0)return;let d=m!=="shadow",f=m==="reflection";if(o.activeTexture(o.TEXTURE8),o.bindTexture(o.TEXTURE_2D,E0.groundMap),d){let I=E0.ground.program.color,_=I.uniforms;o.useProgram(I.program),o.uniform3fv(_.uGrass,P.grass),o.uniform3fv(_.uSoil,P.soil),o.uniform3fv(_.uMud,P.mud),o.uniform3fv(_.uSand,P.sand),o.uniform3fv(_.uStone,P.stone),o.uniform4fv(_.uWorn,A),Ft(o,E0.ground.mesh)}if(n.w.draw(m),n.g.draw(m),n.c.draw(m),a.draw(m),l.draw(m),r[0].draw(m),r[1].draw(m),s.draw(m),c.draw(m),h.draw(m),!d)return;let x=E0.grass.program.color;if(o.useProgram(x.program),o.uniform1f(x.uniforms.uTime,t.still?0:a0),o.uniform1f(x.uniforms.uWind,t.still?0:.4),o.uniform1f(x.uniforms.uLean,.35),o.uniform3fv(x.uniforms.uBase,P.base),o.uniform3fv(x.uniforms.uTip,P.tip),o.uniform3fv(x.uniforms.uDry,P.dry),o.disable(o.CULL_FACE),Ft(o,E0.grass.mesh,Pe),o.uniform3fv(x.uniforms.uBase,P.reedBase),o.uniform3fv(x.uniforms.uTip,P.reedTip),o.uniform1f(x.uniforms.uWind,t.still?0:.25),o.uniform1f(x.uniforms.uLean,.2),Ft(o,E0.reeds,Ge),o.enable(o.CULL_FACE),!f){i.draw(m);let I=E0.water.program.color,_=I.uniforms;o.useProgram(I.program),o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,b0?b0.texture:E0.even),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,M0?M0.textures[M0.current]:E0.flat),B[1]=t.reflected?1:0,B[2]=b0?1:0,o.uniform4fv(_.uWater,B),o.uniform1f(_.uHasWaves,M0?1:0),o.uniform2f(_.uTexel,1/Ut,1/Kt),o.uniform3fv(_.uScatter,P.scatter),o.uniform3fv(_.uAbsorb,P.absorb),o.uniform3fv(_.uFoam,P.foam),o.uniform3fv(_.uSand,P.sand),o.uniform3fv(_.uMud,P.mud),o.uniform3fv(_.uStone,P.stone),o.uniform3fv(_.uWeed,P.weed),Ft(o,E0.water.mesh);let H=E0.lily.program.color;o.useProgram(H.program),o.uniform1f(H.uniforms.uHasWaves,M0?1:0),o.uniform2f(H.uniforms.uTexel,1/Ut,1/Kt),o.uniform1f(H.uniforms.uTime,t.still?0:a0),o.uniform3fv(H.uniforms.uPad,P.pad),o.uniform3fv(H.uniforms.uPetal,P.petal),o.uniform3fv(H.uniforms.uHeart,P.heart),o.disable(o.CULL_FACE),Ft(o,E0.lily.mesh,$n.length),o.enable(o.CULL_FACE)}let v=E0.flies.program.color,D=t.dark;o.useProgram(v.program),o.uniform1f(v.uniforms.uTime,t.still?0:a0),o.uniform1f(v.uniforms.uSize,D?.035:.014),o.uniform1f(v.uniforms.uBlink,D&&!t.still?1:0),o.uniform4f(v.uniforms.uColor,D?2.2:1,D?2.6:.98,D?.7:.9,D?0:.7),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o.depthMask(!1),o.disable(o.CULL_FACE),Ft(o,E0.flies.mesh,He),o.enable(o.CULL_FACE),o.depthMask(!0),o.disable(o.BLEND)},overlay(m,d){ha(),b.screenWidth=m,b.screenHeight=d,w.draw(b)},resize(){x0=!0}}}export{pr as camera,Gs as default};
