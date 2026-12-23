import{a as N0,b as kt,c as j0,d as T0,e as Ut,f as pt}from"./chunk-XFZTJT3Q.js";import{a as Rt,b as Ro,e as Uo}from"./chunk-5VTKY4RW.js";import{B as So,i as Po,j as St,n as Kt,o as Zt,p as Et,r as tt,s as ot,t as dt,v as Qt,w as Jt,x as vt}from"./chunk-UVTULBTX.js";var b0=["f","w","g","c"];var to={f:8,w:4,g:2,c:1};var oo=15,y0=(o,r)=>o&to[r]?1:0;function de(o){let r=y0(o,"f"),t=y0(o,"g"),n=[];return t!==r&&y0(o,"w")===t&&n.push("the wolf eats the goat"),t!==r&&y0(o,"c")===t&&n.push("the goat eats the cabbage"),n.length?n.join(" and "):null}function eo(o){let r=y0(o,"f");return[null,"w","g","c"].filter(t=>t===null||y0(o,t)===r).map(t=>{let n=o^to.f^(t?to[t]:0);return{cargo:t,next:n,problem:de(n)}})}var ve=(o,r,t)=>{if(t<=0)return Math.min(o,r);let n=Math.max(t-Math.abs(o-r),0)/t;return Math.min(o,r)-n*n*t*.25};function pe([o,r,t]){let[n,c,l,v,d,s]=[Math.cos(o),Math.sin(o),Math.cos(r),Math.sin(r),Math.cos(t),Math.sin(t)];return[d*l,d*v*c-s*n,d*v*n+s*c,s*l,s*v*c+d*n,s*v*n-d*c,-v,l*c,l*n]}function Wo(o){let r={...o,k:o.k??.03,bone:o.bone??0,material:o.material??0};if(o.kind==="ellipsoid"){let[t,n,c]=o.r,l=o.turn?pe(o.turn):null,v=Math.max(t,n,c);Object.assign(r,{cx:o.at[0],cy:o.at[1],cz:o.at[2],rx:t,ry:n,rz:c,m:l?[l[0],l[3],l[6],l[1],l[4],l[7],l[2],l[5],l[8]]:null,box:[o.at[0]-v,o.at[1]-v,o.at[2]-v,o.at[0]+v,o.at[1]+v,o.at[2]+v]})}else{let[t,n,c]=o.a,[l,v,d]=o.b,[s,u]=o.r,h=l-t,p=v-n,x=d-c,z=h*h+p*p+x*x,L=s-u;Object.assign(r,{ax:t,ay:n,az:c,bax:h,bay:p,baz:x,l2:z,rr:L,a2:z-L*L,il2:1/z,r1:s,r2:u,box:[Math.min(t-s,l-u),Math.min(n-s,v-u),Math.min(c-s,d-u),Math.max(t+s,l+u),Math.max(n+s,v+u),Math.max(c+s,d+u)]})}return r}function Wt(o,r,t,n){if(o.kind==="ellipsoid"){let j=r-o.cx,I=t-o.cy,t0=n-o.cz;if(o.m){let A0=o.m,T=A0[0]*j+A0[1]*I+A0[2]*t0,R0=A0[3]*j+A0[4]*I+A0[5]*t0,z0=A0[6]*j+A0[7]*I+A0[8]*t0;j=T,I=R0,t0=z0}let X=j/o.rx,q=I/o.ry,C0=t0/o.rz,k0=Math.sqrt(X*X+q*q+C0*C0),I0=X/o.rx,Y=q/o.ry,r0=C0/o.rz,H=Math.sqrt(I0*I0+Y*Y+r0*r0);return H>1e-12?k0*(k0-1)/H:-Math.min(o.rx,o.ry,o.rz)}let c=r-o.ax,l=t-o.ay,v=n-o.az,d=c*o.bax+l*o.bay+v*o.baz,s=d-o.l2,u=c*o.l2-o.bax*d,h=l*o.l2-o.bay*d,p=v*o.l2-o.baz*d,x=u*u+h*h+p*p,z=d*d*o.l2,L=s*s*o.l2,R=Math.sign(o.rr)*o.rr*o.rr*x;return Math.sign(s)*o.a2*L>R?Math.sqrt(x+L)*o.il2-o.r2:Math.sign(d)*o.a2*z<R?Math.sqrt(x+z)*o.il2-o.r1:(Math.sqrt(x*o.a2*o.il2)+d*o.rr)*o.il2-o.r1}function Lt({shapes:o,paints:r=[],step:t=.012}){let n=o.map(Wo),c=r.map(Wo),l=t,v=3*l,d=[1/0,1/0,1/0],s=[-1/0,-1/0,-1/0];n.forEach(y=>{for(let g=0;g<3;g++)d[g]=Math.min(d[g],y.box[g]-y.k),s[g]=Math.max(s[g],y.box[g+3]+y.k)});let u=d.map(y=>y-v),h=Math.ceil((s[0]-d[0]+2*v)/l)+1,p=Math.ceil((s[1]-d[1]+2*v)/l)+1,x=Math.ceil((s[2]-d[2]+2*v)/l)+1,z=6,L=Math.ceil(h/z),R=Math.ceil(p/z),j=Math.ceil(x/z),I=new Array(L*R*j),t0=z*l;for(let y=0;y<j;y++)for(let g=0;g<R;g++)for(let b=0;b<L;b++){let W=u[0]+b*t0-l,P=u[1]+g*t0-l,c0=u[2]+y*t0-l,P0=W+t0+2*l,d0=P+t0+2*l,_=c0+t0+2*l,C=[];n.forEach((V,e0)=>{let a0=V.k+2*l;V.box[0]-a0<P0&&V.box[3]+a0>W&&V.box[1]-a0<d0&&V.box[4]+a0>P&&V.box[2]-a0<_&&V.box[5]+a0>c0&&C.push(e0)}),I[b+L*(g+R*y)]=C}let X=(y,g,b)=>{let W=Math.min(L-1,Math.max(0,Math.floor((y-u[0])/t0))),P=Math.min(R-1,Math.max(0,Math.floor((g-u[1])/t0))),c0=Math.min(j-1,Math.max(0,Math.floor((b-u[2])/t0)));return I[W+L*(P+R*c0)]},q=(y,g,b,W)=>{let P=1e9;for(let c0=0;c0<W.length;c0++){let P0=n[W[c0]];P=ve(P,Wt(P0,y,g,b),P0.k)}return P},C0=(y,g,b)=>q(y,g,b,X(y,g,b)),k0=new Float32Array(h*p*x),I0=(y,g,b)=>y+h*(g+p*b);for(let y=0;y<x;y++)for(let g=0;g<p;g++)for(let b=0;b<h;b++){let W=I[Math.min(L-1,Math.floor(b/z))+L*(Math.min(R-1,Math.floor(g/z))+R*Math.min(j-1,Math.floor(y/z)))];k0[I0(b,g,y)]=W.length?q(u[0]+b*l,u[1]+g*l,u[2]+y*l,W):t0}let Y=new Int32Array((h-1)*(p-1)*(x-1)).fill(-1),r0=(y,g,b)=>y+(h-1)*(g+(p-1)*b),H=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],A0=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],T=new Float64Array(8),R0=[];for(let y=0;y<x-1;y++)for(let g=0;g<p-1;g++)for(let b=0;b<h-1;b++){let W=0;for(let _=0;_<8;_++)T[_]=k0[I0(b+H[_][0],g+H[_][1],y+H[_][2])],W+=T[_]<0?1:0;if(W===0||W===8)continue;let P=0,c0=0,P0=0,d0=0;for(let _=0;_<12;_++){let[C,V]=A0[_];if(T[C]<0!=T[V]<0){let e0=T[C]/(T[C]-T[V]);P+=H[C][0]+(H[V][0]-H[C][0])*e0,c0+=H[C][1]+(H[V][1]-H[C][1])*e0,P0+=H[C][2]+(H[V][2]-H[C][2])*e0,d0+=1}}Y[r0(b,g,y)]=R0.length/3,R0.push(u[0]+(b+P/d0)*l,u[1]+(g+c0/d0)*l,u[2]+(y+P0/d0)*l)}let z0=[],B=(y,g,b,W,P,c0,P0)=>{if(y<0||g<0||b<0||W<0)return;let d0=q0=>[R0[q0*3],R0[q0*3+1],R0[q0*3+2]],[_,C,V,e0]=[d0(y),d0(g),d0(b),d0(W)],a0=[V[0]-_[0],V[1]-_[1],V[2]-_[2]],k=[e0[0]-C[0],e0[1]-C[1],e0[2]-C[2]],l0=[a0[1]*k[2]-a0[2]*k[1],a0[2]*k[0]-a0[0]*k[2],a0[0]*k[1]-a0[1]*k[0]];l0[0]*P+l0[1]*c0+l0[2]*P0>=0?z0.push(y,g,b,y,b,W):z0.push(y,b,g,y,W,b)};for(let y=0;y<x;y++)for(let g=0;g<p;g++)for(let b=0;b<h;b++){let W=k0[I0(b,g,y)];if(b<h-1&&g>0&&y>0&&g<p-1&&y<x-1&&W<0!=k0[I0(b+1,g,y)]<0){let P=W<0?1:-1;B(Y[r0(b,g-1,y-1)],Y[r0(b,g,y-1)],Y[r0(b,g,y)],Y[r0(b,g-1,y)],P,0,0)}if(g<p-1&&b>0&&y>0&&b<h-1&&y<x-1&&W<0!=k0[I0(b,g+1,y)]<0){let P=W<0?1:-1;B(Y[r0(b-1,g,y-1)],Y[r0(b,g,y-1)],Y[r0(b,g,y)],Y[r0(b-1,g,y)],0,P,0)}if(y<x-1&&b>0&&g>0&&b<h-1&&g<p-1&&W<0!=k0[I0(b,g,y+1)]<0){let P=W<0?1:-1;B(Y[r0(b-1,g-1,y)],Y[r0(b,g-1,y)],Y[r0(b,g,y)],Y[r0(b-1,g,y)],0,0,P)}}let Z=R0.length/3,s0=new Float32Array(Z*3),X0=new Float32Array(Z*3),U0=new Float32Array(Z*4),h0=l*.5;for(let y=0;y<Z;y++){let g=R0[y*3],b=R0[y*3+1],W=R0[y*3+2];for(let m0=0;m0<2;m0++){let S0=X(g,b,W),W0=q(g,b,W,S0),st=(q(g+h0,b,W,S0)-q(g-h0,b,W,S0))/(2*h0),bt=(q(g,b+h0,W,S0)-q(g,b-h0,W,S0))/(2*h0),mt=(q(g,b,W+h0,S0)-q(g,b,W-h0,S0))/(2*h0),ct=st*st+bt*bt+mt*mt;ct>1e-12&&Math.abs(W0)<2*l&&(g-=W0*st/ct,b-=W0*bt/ct,W-=W0*mt/ct)}let P=X(g,b,W),c0=C0(g+h0,b,W)-C0(g-h0,b,W),P0=C0(g,b+h0,W)-C0(g,b-h0,W),d0=C0(g,b,W+h0)-C0(g,b,W-h0),_=Math.sqrt(c0*c0+P0*P0+d0*d0)||1;s0[y*3]=g,s0[y*3+1]=b,s0[y*3+2]=W,X0[y*3]=c0/_,X0[y*3+1]=P0/_,X0[y*3+2]=d0/_;let C=-1,V=1/0;for(let m0=0;m0<P.length;m0++){let S0=Wt(n[P[m0]],g,b,W);S0<V&&(V=S0,C=P[m0])}let e0=-1,a0=1/0;for(let m0=0;m0<P.length;m0++){let S0=n[P[m0]];if(C>=0&&S0.bone!==n[C].bone){let W0=Wt(S0,g,b,W);W0<a0&&(a0=W0,e0=P[m0])}}let k=C>=0?n[C]:n[0],l0=k.material;for(let m0=0;m0<c.length;m0++)Wt(c[m0],g,b,W)<0&&(l0=c[m0].material);let q0=Math.max(k.k,.03),yt=e0>=0?Math.min(1,Math.max(0,(a0-V)/q0)):1,K=.5*(1-yt*yt*(3-2*yt));U0[y*4]=k.bone,U0[y*4+1]=l0,U0[y*4+2]=K,U0[y*4+3]=e0>=0?n[e0].bone:k.bone}return{positions:s0,normals:X0,indices:Z>65535?new Uint32Array(z0):new Uint16Array(z0),extra:U0}}function Ct(o){let r=o.reduce((h,p)=>h+p.positions.length/3,0),t=o.reduce((h,p)=>h+p.indices.length,0),n=o[0].extra.length/(o[0].positions.length/3),c=new Float32Array(r*3),l=new Float32Array(r*3),v=new Float32Array(r*n),d=r>65535?new Uint32Array(t):new Uint16Array(t),s=0,u=0;return o.forEach(h=>{let p=h.positions.length/3;c.set(h.positions,s*3),l.set(h.normals,s*3),v.set(h.extra,s*n);for(let x=0;x<h.indices.length;x++)d[u+x]=h.indices[x]+s;s+=p,u+=h.indices.length}),{positions:c,normals:l,indices:d,extra:v}}var M0=vt(1,22,14),Lo=(o,r)=>kt([[0,0],[o,0],[0,r]],16,1),xe=(o,r)=>o.map(([t,n,c])=>[t*r,n,c]),$=(o,r,t)=>[Co(o,1,r),Co(o,-1,t)];function Co(o,r,t){let n=l=>[l[0]*r,l[1],l[2]],c={...o,bone:t??o.bone};return o.at&&(c.at=n(o.at),c.turn=o.turn?[o.turn[0],o.turn[1]*r,o.turn[2]*r]:void 0),o.a&&(c.a=n(o.a),c.b=n(o.b)),c}var U=(o,r,t,n,c,l)=>({kind:"ellipsoid",at:o,r,k:t,bone:n,material:c,turn:l}),O=(o,r,t,n,c,l)=>({kind:"cone",a:o,b:r,r:t,k:n,bone:c,material:l}),no=o=>j0(o.map(([r,t,[n,c]])=>[r,t,[n,c,0,n]])),ao={skeleton:[[1,0,[0,.62,0]],[2,1,[0,.72,.36]],[3,2,[0,.805,.69]],[4,1,[0,.67,-.47]],[5,1,[.078,.62,.265]],[6,5,[.074,.36,.285]],[7,1,[-.078,.62,.265]],[8,7,[-.074,.36,.285]],[9,1,[.082,.65,-.35]],[10,9,[.09,.45,-.29]],[11,1,[-.082,.65,-.35]],[12,11,[-.09,.45,-.29]]],mesh(){let o=[U([0,.6,.2],[.135,.2,.22],.05,1,0),U([0,.62,0],[.125,.165,.2],.07,1,0),U([0,.645,-.18],[.095,.12,.16],.07,1,0),U([0,.655,-.35],[.11,.13,.14],.06,1,0),U([0,.725,.2],[.095,.07,.13],.06,1,0),...$(U([.075,.66,.24],[.05,.11,.08],.04,1,0)),U([0,.72,.41],[.125,.15,.12],.06,2,0),O([0,.7,.34],[0,.82,.54],[.095,.07],.05,2,0),U([0,.87,.6],[.077,.072,.09],.04,2,0),...$(U([.036,.893,.675],[.028,.02,.028],.025,2,0)),...$(U([.058,.835,.62],[.045,.05,.05],.035,2,1)),O([0,.856,.66],[0,.822,.84],[.042,.024],.035,2,0),U([0,.826,.852],[.02,.016,.016],.008,2,2),O([0,.808,.68],[0,.8,.82],[.027,.016],.02,3,1),O([0,.67,-.47],[0,.61,-.59],[.035,.058],.04,4,0),O([0,.61,-.59],[0,.48,-.665],[.058,.062],.03,4,0),O([0,.48,-.665],[0,.33,-.69],[.06,.03],.03,4,0),...$(O([.078,.62,.265],[.074,.36,.285],[.055,.03],.04,5,0),5,7),...$(O([.074,.36,.285],[.07,.075,.3],[.027,.021],.02,6,1),6,8),...$(O([.07,.075,.3],[.07,.03,.325],[.021,.024],.015,6,1),6,8),...$(U([.07,.026,.338],[.032,.025,.044],.02,6,1),6,8),...$(O([.082,.65,-.35],[.09,.45,-.29],[.08,.048],.05,9,0),9,11),...$(O([.09,.45,-.29],[.08,.25,-.42],[.042,.026],.025,10,0),10,12),...$(O([.08,.25,-.42],[.075,.06,-.395],[.024,.021],.02,10,1),10,12),...$(U([.075,.026,-.37],[.031,.024,.042],.02,10,1),10,12)],r=[U([0,.43,.02],[.16,.12,.36],0,0,1),U([0,.6,.44],[.09,.17,.09],0,0,1),U([0,.8,-.05],[.13,.11,.38],0,0,4),U([0,.875,.76],[.028,.025,.11],0,0,4),U([0,.66,-.58],[.07,.06,.1],0,0,4),U([0,.32,-.69],[.07,.05,.07],0,0,4)],t=[];return[1,-1].forEach(n=>{t.push([M0,{at:[.041*n,.889,.701],scale:.0115},[2,3]],[M0,{at:[.0445*n,.89,.71],scale:.0055},[2,2]],[Lo(.033,.088),{at:[.047*n,.928,.598],turn:[-.22,0,-.3*n]},[2,0]],[Lo(.021,.062),{at:[.047*n,.932,.606],turn:[-.22,0,-.3*n]},[2,5]])}),Ct([Lt({shapes:o,paints:r,step:.012}),no(t)])}},ro={skeleton:[[1,0,[0,.55,0]],[2,1,[0,.62,.27]],[3,2,[0,.8,.53]],[4,1,[0,.645,-.4]],[5,1,[.07,.5,.245]],[6,5,[.068,.3,.266]],[7,1,[-.07,.5,.245]],[8,7,[-.068,.3,.266]],[9,1,[.075,.58,-.27]],[10,9,[.08,.42,-.21]],[11,1,[-.075,.58,-.27]],[12,11,[-.08,.42,-.21]]],mesh(){let o=[U([0,.53,-.03],[.145,.17,.32],.06,1,0),U([0,.52,.21],[.125,.16,.14],.06,1,0),U([0,.64,.17],[.075,.06,.12],.05,1,0),U([0,.575,-.28],[.115,.125,.13],.05,1,0),...$(U([.088,.655,-.24],[.032,.032,.034],.03,1,0)),...$(U([.048,.615,-.385],[.024,.024,.024],.025,1,0)),O([0,.655,.2],[0,.665,-.3],[.03,.028],.04,1,0),U([0,.42,0],[.12,.08,.24],.06,1,0),O([0,.6,.27],[0,.81,.43],[.07,.042],.05,2,0),U([0,.86,.47],[.052,.062,.07],.035,2,0),O([0,.855,.5],[0,.795,.655],[.042,.025],.03,2,0),U([0,.787,.665],[.029,.022,.02],.015,2,1),...$(U([.03,.885,.51],[.024,.018,.024],.02,2,0)),...$(O([.02,.62,.36],[.02,.57,.375],[.008,.01],.01,2,0)),O([0,.8,.52],[0,.776,.635],[.024,.014],.02,3,0),O([0,.772,.6],[0,.69,.6],[.018,.004],.015,3,7),O([0,.645,-.4],[0,.735,-.44],[.024,.012],.02,4,0),...$(O([.07,.5,.245],[.068,.305,.265],[.044,.026],.04,5,0),5,7),...$(U([.068,.3,.268],[.025,.026,.026],.02,6,1),6,8),...$(O([.068,.3,.266],[.065,.05,.278],[.019,.016],.015,6,1),6,8),...$(O([.065,.05,.28],[.065,.006,.292],[.018,.021],.008,6,2),6,8),...$(O([.075,.58,-.27],[.08,.42,-.21],[.068,.042],.045,9,0),9,11),...$(O([.08,.42,-.21],[.072,.245,-.325],[.033,.021],.025,10,0),10,12),...$(U([.072,.242,-.33],[.022,.024,.024],.015,10,1),10,12),...$(O([.072,.24,-.328],[.068,.05,-.31],[.018,.016],.015,10,1),10,12),...$(O([.068,.05,-.308],[.068,.006,-.296],[.018,.021],.008,10,2),10,12)],r=[U([0,.36,0],[.14,.09,.28],0,0,1),U([0,.69,-.03],[.03,.05,.36],0,0,7),...$(U([.028,.84,.575],[.013,.014,.075],0,0,1,[.55,0,0])),U([0,.6,-.42],[.06,.07,.04],0,0,1)],t=[[Ut(.06,.01,28,8),{at:[0,.69,.335],turn:[-.95,0,0]},[2,5]],[M0,{at:[0,.625,.37],scale:.02},[2,6]]];return[1,-1].forEach(n=>{t.push([M0,{at:[.046*n,.876,.508],scale:.0115},[2,3]],[M0,{at:[.0565*n,.877,.511],scale:[.0025,.0032,.008]},[2,2]],[M0,{at:[.064*n,.905,.462],scale:[.048,.011,.021],turn:[0,0,.62*n]},[2,0]],[M0,{at:[.065*n,.908,.466],scale:[.036,.005,.013],turn:[0,0,.62*n]},[2,1]],[T0(xe([[.024,.915,.465],[.034,.97,.43],[.046,1,.36],[.058,.985,.29]],n),[.016,.012,.008,.003]),{},[2,4]])}),Ct([Lt({shapes:o,paints:r,step:.0105}),no(t)])}},It={skeleton:[[1,0,[0,.93,0]],[2,1,[0,1.02,0]],[3,2,[0,1.5,0]],[4,2,[.19,1.415,0]],[5,4,[.212,1.155,.012]],[6,2,[-.19,1.415,0]],[7,6,[-.212,1.155,.012]],[8,1,[.095,.92,0]],[9,8,[.1,.51,.012]],[10,1,[-.095,.92,0]],[11,10,[-.1,.51,.012]]],hips:.93,mesh(){let o=[U([0,.95,0],[.16,.11,.1],.06,1,2),U([0,.92,-.04],[.15,.09,.09],.05,1,2),U([0,1.12,.005],[.15,.15,.1],.07,2,1),U([0,1.3,0],[.165,.145,.105],.07,2,1),O([-.165,1.415,0],[.165,1.415,0],[.058,.058],.06,2,1),U([0,1.45,-.01],[.11,.05,.065],.05,2,1),O([0,1.44,0],[0,1.56,.012],[.052,.047],.03,2,0),U([0,1.675,-.005],[.074,.088,.09],.03,3,0),U([0,1.635,.03],[.066,.085,.07],.04,3,0),U([0,1.575,.042],[.055,.04,.058],.035,3,0),O([0,1.668,.088],[0,1.638,.107],[.011,.016],.012,3,0),U([0,1.697,.072],[.058,.016,.022],.02,3,0),...$(U([.04,1.645,.067],[.024,.02,.02],.02,3,0)),...$(U([.074,1.655,.002],[.012,.027,.019],.012,3,0)),U([0,1.585,.062],[.058,.05,.045],.03,3,7),U([0,1.623,.094],[.035,.01,.014],.01,3,7),...$(O([.19,1.415,0],[.212,1.155,.012],[.05,.041],.04,4,1),4,6),...$(O([.212,1.155,.012],[.226,.905,.045],[.039,.028],.025,5,0),5,7),...$(U([.214,1.12,.016],[.046,.025,.046],.015,5,1),5,7),...$(U([.229,.85,.052],[.024,.048,.034],.02,5,0),5,7),...$(O([.218,.875,.07],[.212,.84,.088],[.011,.009],.01,5,0),5,7),...$(O([.095,.93,0],[.1,.52,.012],[.083,.058],.06,8,2),8,10),...$(U([.1,.51,.018],[.058,.06,.06],.03,9,2),9,11),...$(O([.1,.51,.012],[.1,.11,0],[.056,.048],.03,9,2),9,11),...$(O([.1,.14,0],[.1,.07,0],[.05,.052],.02,9,3),9,11),...$(U([.1,.05,.045],[.05,.05,.12],.03,9,3),9,11),...$(U([.1,.012,.045],[.054,.014,.13],.01,9,3),9,11)],r=[U([0,.98,0],[.2,.1,.15],0,0,2),U([0,1.2,.085],[.11,.14,.06],0,0,2),U([0,1.06,-.075],[.12,.07,.05],0,0,2),...$(O([.07,1.33,.1],[.11,1.46,-.02],[.018,.018],0,0,2)),...$(O([.11,1.46,-.02],[.06,1.3,-.11],[.018,.018],0,0,2)),U([0,1.67,-.045],[.08,.055,.06],0,0,7),...$(U([.032,1.7,.088],[.018,.006,.01],0,0,7))],t=[[kt([[0,0],[.205,0],[.215,.008],[.2,.014],[0,.014]],40,.5),{at:[0,1.738,.004]},[3,4]],[kt([[0,0],[.096,0],[.093,.08],[.078,.104],[0,.11]],32,.6),{at:[0,1.748,.004]},[3,4]],[Ut(.095,.011,32,8),{at:[0,1.764,.004]},[3,5]]];return[1,-1].forEach(n=>{t.push([M0,{at:[.031*n,1.681,.084],scale:[.0095,.007,.006]},[3,6]],[M0,{at:[.07*n,1.29,.112],scale:.009},[2,6]])}),Ct([Lt({shapes:o,paints:r,step:.0105}),no(t)])}},so={joints:{leaves:[0,.03,0,0,1,0]},mesh(){let o=[[M0,{at:[0,.112,0],scale:[.084,.08,.084]},[0,0]],[T0([[0,.03,0],[0,0,0]],[.034,.03]),{},[0,3]]],r=pt(.15,.1,-.75,-.3,.04),t=pt(.17,.13,.55,-.45,.08);for(let n=0;n<6;n++){let c=n/6*2*Math.PI+.3;o.push([r.sheet,{at:[Math.sin(c)*.07,.035,Math.cos(c)*.07],turn:[0,c,0]},[0,1]])}for(let n=0;n<8;n++){let c=n/8*2*Math.PI,l=[Math.sin(c)*.088,.012,Math.cos(c)*.088],v=t.spine.slice(0,10);o.push([t.sheet,{at:l,turn:[.12,c,0]},[1,2]],[T0(v.map(([d,s,u])=>[d,s,u+.004]),v.map((d,s)=>.006*(1-s/11)),6),{at:l,turn:[.12,c,0]},[1,3]])}return j0(o)}},u0={length:1.7,beam:.55,sheer:.17,rise:.12,keel:-.24,rocker:.25,thickness:.025,floor:-.143},et={seat:-.55,oarlocks:-.85,cargo:.6,lift:.1};function Tt(o){return u0.beam*Math.max(0,1-Math.abs(o)**2.4)**.62}function it(o,r,t){let{length:n,sheer:c,rise:l,keel:v,rocker:d}=u0,s=Math.max(0,Tt(o)-t),u=c+l*o*o,h=v*(1-d*o*o)+t;return[n*o,u-(u-h)*Math.sin(r)**1.5,s*Math.cos(r)]}function ge(o){return Math.max(0,Tt(o/u0.length)-u0.thickness)}function Bt(o){let r=et.oarlocks/u0.length;return[et.oarlocks,u0.sheer+u0.rise*r*r+et.lift,o*Tt(r)]}function co(){let o=[],r=[],t=[];return{vertex(n,c){return o.push(n[0],n[1],n[2]),r.push(c[0],c[1],c[2]),o.length/3-1},quad(n,c,l,v,d){let s=R=>[o[R*3],o[R*3+1],o[R*3+2]],[u,h,p]=[s(n),s(c),s(l)],x=[h[0]-u[0],h[1]-u[1],h[2]-u[2]],z=[p[0]-u[0],p[1]-u[1],p[2]-u[2]],L=[x[1]*z[2]-x[2]*z[1],x[2]*z[0]-x[0]*z[2],x[0]*z[1]-x[1]*z[0]];L[0]*d[0]+L[1]*d[1]+L[2]*d[2]>=0?t.push(n,c,l,n,l,v):t.push(n,l,c,n,v,l)},geometry(){return{positions:new Float32Array(o),normals:new Float32Array(r),indices:o.length/3>65535?new Uint32Array(t):new Uint16Array(t),extra:null}}}}function Io(o,r){let c=co(),l=[],v=.001;for(let d=0;d<=56;d++){let s=-1+2*d/56,u=[];for(let h=0;h<=18;h++){let p=Math.PI*h/18,x=it(s,p,o),z=it(Math.min(1,s+v),p,o).map((X,q)=>X-it(Math.max(-1,s-v),p,o)[q]),L=it(s,p+v,o).map((X,q)=>X-it(s,p-v,o)[q]),R=[L[1]*z[2]-L[2]*z[1],L[2]*z[0]-L[0]*z[2],L[0]*z[1]-L[1]*z[0]],j=(u0.sheer+u0.keel)/2,I=[0,x[1]-j,x[2]],t0=Math.hypot(...R)||1;R=R.map(X=>X/t0),R[1]*I[1]+R[2]*I[2]<0===r&&(R=R.map(X=>-X)),u.push({index:c.vertex(x,R),n:R})}l.push(u)}for(let d=0;d<56;d++)for(let s=0;s<18;s++){let u=l[d][s],h=u.n;c.quad(u.index,l[d+1][s].index,l[d+1][s+1].index,l[d][s+1].index,h)}return c.geometry()}function we(){let r=co();return[0,Math.PI].forEach(t=>{let n=null;for(let c=0;c<=56;c++){let l=-1+2*c/56,v=r.vertex(it(l,t,0),[0,1,0]),d=r.vertex(it(l,t,u0.thickness),[0,1,0]);n&&r.quad(n[0],v,d,n[1],[0,1,0]),n=[v,d]}}),r.geometry()}var lo={mesh(){let{length:o,sheer:r,rise:t,keel:n,rocker:c}=u0,l=u=>{let h=[];for(let p=0;p<=24;p++){let x=-.96+1.92*p/24;h.push([o*x,r+t*x*x+.012,u*(Tt(x)+.008)])}return T0(h,h.map(()=>.016),8)},v=u=>{let h=ge(u)*.92;return[Jt(.11,.016,h,.012,2),{at:[u,u0.floor+.285,0]},[0,1]]},d=[[Io(0,!0),{},[0,0]],[Io(u0.thickness,!1),{},[0,1]],[we(),{},[0,3]],[l(1),{},[0,3]],[l(-1),{},[0,3]],[Jt(.95,.012,.2,.01,2),{at:[0,u0.floor-.012,0]},[0,1]],v(et.seat),v(1.25)];[-1,1].forEach(u=>{d.push([T0([[u*o,n*(1-c),0],[u*(o+.025),r+t+.035,0]],[.024,.02],8),{},[0,3]])});let s=[];for(let u=0;u<=16;u++){let h=-.97+1.94*u/16;s.push([o*h,n*(1-c*h*h)-.01,0])}return d.push([T0(s,s.map(()=>.02),6),{},[0,3]]),[-1,1].forEach(u=>{let[h,p,x]=Bt(u);d.push([T0([[h,p-et.lift,x],[h,p-.008,x]],[.012,.012],6),{},[0,4]],[Ut(.024,.006,16,6),{at:[h,p,x],turn:[0,0,Math.PI/2]},[0,4]])}),j0(d)},lid(){let r=co(),t=null;for(let n=0;n<=56;n++){let c=-1+2*n/56,l=u0.sheer+u0.rise*c*c-.012,v=Math.max(0,Tt(c)-u0.thickness),d=r.vertex([u0.length*c,l,v],[0,1,0]),s=r.vertex([u0.length*c,l,-v],[0,1,0]);t&&r.quad(t[0],d,s,t[1],[0,1,0]),t=[d,s]}return j0([[r.geometry(),{},[0,0]]])}},Bo={mesh(){return j0([[T0([[0,0,-.74],[0,0,-.6]],[.02,.02],10),{},[0,1]],[T0([[0,0,-.6],[0,0,.3],[0,0,1.22]],[.022,.024,.019],10),{},[0,0]],[T0([[0,0,-.06],[0,0,.09]],[.028,.028],10),{},[0,1]],[M0,{at:[0,0,1.43],scale:[.01,.078,.25]},[0,0]]])}},io={joints:{tail:[0,0,-.07,0,1,0]},mesh(){let r=[[kt([[0,-.085],[.012,-.075],[.026,-.045],[.032,-.005],[.028,.035],[.017,.065],[0,.085]],18,1.2),{scale:[.72,1,1],turn:[Math.PI/2,0,0]},[0,0]],[M0,{at:[0,-.011,.004],scale:[.02,.02,.064]},[0,1]],[M0,{at:[0,.017,-.098],scale:[.004,.028,.017],turn:[.65,0,0]},[1,2]],[M0,{at:[0,-.017,-.098],scale:[.004,.028,.017],turn:[-.65,0,0]},[1,2]],[M0,{at:[0,.031,-.004],scale:[.003,.016,.03],turn:[-.35,0,0]},[0,2]]];return[1,-1].forEach(t=>{r.push([M0,{at:[.021*t,-.012,.028],scale:[.013,.003,.016],turn:[0,0,.5*t]},[0,2]],[M0,{at:[.0175*t,.007,.052],scale:.0058},[0,3]])}),j0(r)}};function _o({stones:o=[],cattails:r=[],bushes:t=[],flowers:n=[]}){let c=vt(1,14,9),l=vt(1,16,10),v=vt(1,6,4),d=[];return o.forEach(([s,u,h,p,x,z,L,R])=>{d.push([c,{at:[s,u,h],scale:[p,x,z],turn:[.25*Math.sin(L*3),L,.2*Math.cos(L*5)]},[0,R?1:0]])}),r.forEach(([s,u,h,p,x,z])=>{let L=Math.sin(z)*x,R=Math.cos(z)*x,j=I=>[s+L*I*I,u+p*I,h+R*I*I];d.push([T0([j(0),j(.45),j(.8),j(1.08)],[.004,.0035,.003,.001],6),{},[0,2]],[T0([j(.76),j(.95)],[.0095,.0095],8),{},[0,3]]);for(let I=0;I<2;I++){let t0=z+(I?2.2:-1.9),X=pt(p*(.75+.15*I),.011,.75,-.3,0,7,2).sheet;d.push([X,{at:[s,u,h],turn:[0,t0,0]},[0,2]])}}),t.forEach(([s,u,h,p])=>{[[0,.55,0,.62],[.45,.4,.15,.48],[-.42,.42,.1,.5],[.1,.36,.45,.46],[-.15,.4,-.4,.5],[.25,.86,-.05,.42],[-.22,.8,.15,.4]].forEach(([x,z,L,R],j)=>{d.push([l,{at:[s+x*p,u+z*p,h+L*p],scale:R*p},[0,j%3===1?5:4]])})}),n.forEach(([s,u,h,p,x])=>{d.push([T0([[s,u,h],[s,u+p,h]],[.0022,.0018],4),{},[0,2]]);for(let z=0;z<5;z++){let L=z/5*2*Math.PI;d.push([v,{at:[s+Math.sin(L)*.009,u+p+.002,h+Math.cos(L)*.009],scale:[.0072,.002,.0044],turn:[0,L-Math.PI/2,0]},[0,x?7:6]])}d.push([v,{at:[s,u+p+.003,h],scale:[.0048,.003,.0048]},[0,x?3:7]])}),j0(d)}function $o(o){let r=vt(1,18,12),t=[];return o.forEach(([n,c,l,v,d,s],u)=>{let h=Math.sin(s)*d,p=Math.cos(s)*d,x=R=>[n+h*R*R,c+v*.6*R,l+p*R*R],z=x(1);t.push([T0([x(0),x(.35),x(.7),x(1)],[v*.045,v*.034,v*.026,v*.018],10),{},[0,0]],[T0([[n,c-.03,l],[n,c+v*.07,l]],[v*.075,v*.046],10),{},[0,0]]);for(let R=0;R<4;R++){let j=s+R*1.7+u*.9,I=x(.5+.13*R),t0=v*(.2+.04*(R%2)),X=[I[0]+Math.sin(j)*t0,I[1]+v*.16,I[2]+Math.cos(j)*t0],q=[(I[0]+X[0])/2,(I[1]+X[1])/2+v*.02,(I[2]+X[2])/2];t.push([T0([I,q,X],[v*.016,v*.012,v*.007],6),{},[0,0]])}[[0,.16,0,.3],[.22,.1,.06,.24],[-.2,.12,.1,.25],[.05,.12,.22,.24],[-.06,.1,-.22,.25],[.16,.28,-.1,.2],[-.14,.3,-.04,.2],[.02,.36,.08,.18],[.3,-.04,-.14,.17],[-.3,-.02,.18,.17],[.12,-.05,.3,.16]].forEach(([R,j,I,t0],X)=>{let q=s+u,C0=R*Math.cos(q)+I*Math.sin(q),k0=-R*Math.sin(q)+I*Math.cos(q);t.push([r,{at:[z[0]+C0*v,z[1]+j*v,z[2]+k0*v],scale:[t0*v,t0*v*.82,t0*v]},[0,X%3===1?2:1]])})}),j0(t)}function No(){let t=[0,.012,0],n=[0,1,0],c=[];for(let h=0;h<=30;h++){let p=.275+h/30*(2*Math.PI-.55),x=Math.sin(p),z=Math.cos(p);t.push(x*.86,.008,z*.86,x,.05,z),n.push(0,1,0,-x*.35,.94,-z*.35)}for(let h=0;h<30;h++){let p=1+h*2,x=p+2;c.push(0,p,x,p,p+1,x,x,p+1,x+1)}let l={positions:new Float32Array(t),normals:new Float32Array(n),indices:new Uint16Array(c)},v=pt(.42,.13,-.45,-.25,0,4,3).sheet,d=pt(.34,.11,-.5,-.25,0,4,3).sheet,s=[.12,.03,-.16],u=[[l,{},[0,0]],[M0,{at:[s[0],.09,s[2]],scale:[.08,.06,.08]},[2,0]]];for(let h=0;h<8;h++)u.push([v,{at:s,turn:[1.05,h/8*2*Math.PI,0]},[1,0]]);for(let h=0;h<6;h++)u.push([d,{at:s,turn:[.5,h/6*2*Math.PI+.4,0]},[1,0]]);return j0(u)}var J=1/2.24,f0=-.1,D0=1.45,Zo=.42,ye=0,Do=.24,Z0=-5.4,zt=5.4,E0=-5.2,G0=4.4,n0=240,L0=230,be=1.3,Me=3.4,H0=D0+.22,nt=128,at=384,Go=256,Ho=768,Ee=1/60,Ht=8,wt=.3,F0=.78,Dt=u0.length*J,Ft=D0-Dt-.02,At=et.seat*J,uo=et.cargo*J,ke=u0.floor*J,p0={f:[2.05,.05],w:[1.86,-.42],g:[1.86,1.06],c:[2.12,.42]},gt=D0+.1,Te={f:J,w:J,g:J,c:.42/.34*J},Ot={f:1.87*J,w:.98*J,g:1.02*J,c:.25*J},Fe={f:"farmer",w:"wolf",g:"goat",c:"cabbage"},Ae=1.9,v0=.3,ze=1.5,Pe={hop:.17,row:.26},ut=1,xt=1.4,fo=.2,Oo=It.hips-.39,ho={f:.32,w:.3,g:.27},mo=11e3,vo=900,po=30,Se=.8,jo=[[-.95,-1.15,.13,.4,0],[-.62,-.92,.1,2.1,1],[-1.05,-.62,.085,4,0],[.82,-1.62,.12,1.2,0],[1.02,-1.3,.09,5.1,1],[.6,-1.95,.08,3.3,0],[-.4,-2.2,.1,.9,1],[-.85,-2.5,.08,2.6,0]];function xo(o){let r=o;return()=>(r=r*16807%2147483647,(r-1)/2147483646)}var Vo=(o,r,t)=>{let n=Math.min(1,Math.max(0,(t-o)/(r-o)));return n*n*(3-2*n)};function _t(o,r){let t=Math.imul(o,374761393)+Math.imul(r,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function $t(o,r){let t=Math.floor(o),n=Math.floor(r),c=o-t,l=r-n,v=c*c*(3-2*c),d=l*l*(3-2*l),s=_t(t,n),u=_t(t+1,n),h=_t(t,n+1),p=_t(t+1,n+1);return s+(u-s)*v+(h-s)*d+(s-u-h+p)*v*d}var jt=o=>.09*Math.sin(.62*o-.48)+.035*Math.sin(1.7*o+1.1);function V0(o,r){let t=Math.abs(o-jt(r)),n=Math.max(0,1-(t/D0)**2),c=Vo(D0,D0+Do,t),l=.026*($t(o*3.1,r*3.1)-.5)+.012*($t(o*9.3+4,r*9.3)-.5),v=.04*($t(o*.9+7,r*.9)-.5)+.014*($t(o*3.7,r*3.7+3)-.5),d=.07*Vo(D0+Do,D0+2.6,t);return f0-Zo*n**1.15+l*n+(ye-f0)*c+(v+d)*c}var rt=new Float32Array((n0+1)*(L0+1));for(let o=0;o<=L0;o++)for(let r=0;r<=n0;r++)rt[o*(n0+1)+r]=V0(Z0+(zt-Z0)*r/n0,E0+(G0-E0)*o/L0);function K0(o,r){let t=Math.min(n0-1e-4,Math.max(0,(o-Z0)/(zt-Z0)*n0)),n=Math.min(L0-1e-4,Math.max(0,(r-E0)/(G0-E0)*L0)),c=Math.floor(t),l=Math.floor(n),v=t-c,d=n-l,s=l*(n0+1)+c;return(rt[s]*(1-v)+rt[s+1]*v)*(1-d)+(rt[s+n0+1]*(1-v)+rt[s+n0+2]*v)*d}function Re(){let o=new Float32Array((n0+1)*(L0+1)*3),r=new Float32Array((n0+1)*(L0+1)*3),t=new Uint16Array(n0*L0*6),n=(zt-Z0)/n0,c=(G0-E0)/L0,l=(d,s)=>rt[Math.min(L0,Math.max(0,s))*(n0+1)+Math.min(n0,Math.max(0,d))];for(let d=0;d<=L0;d++)for(let s=0;s<=n0;s++){let u=d*(n0+1)+s,h=-(l(s+1,d)-l(s-1,d))/(2*n),p=-(l(s,d+1)-l(s,d-1))/(2*c),x=Math.hypot(h,1,p);o[u*3]=Z0+n*s,o[u*3+1]=rt[u],o[u*3+2]=E0+c*d,r[u*3]=h/x,r[u*3+1]=1/x,r[u*3+2]=p/x}let v=0;for(let d=0;d<L0;d++)for(let s=0;s<n0;s++){let u=d*(n0+1)+s;t.set([u,u+n0+1,u+1,u+1,u+n0+1,u+n0+2],v),v+=6}return{positions:o,normals:r,indices:t,extra:null}}function Xo(o,r){let t=[],n=[],c=[];for(let l=0;l<=r;l++)for(let v=0;v<=o;v++)t.push(2*v/o-1,0,2*l/r-1),n.push(0,1,0);for(let l=0;l<r;l++)for(let v=0;v<o;v++){let d=l*(o+1)+v;c.push(d,d+o+1,d+1,d+1,d+o+1,d+o+2)}return{positions:new Float32Array(t),normals:new Float32Array(n),indices:t.length/3>65535?new Uint32Array(c):new Uint16Array(c),extra:null}}function qo(o,r,t,n,c,l){let v=c-t,d=l-n,s=Math.max(0,Math.min(1,((o-t)*v+(r-n)*d)/(v*v+d*d)));return Math.hypot(o-t-s*v,r-n-s*d)}function Gt(o,r,t){let n=Math.sign(o)||1,c=n*gt;return b0.every(l=>Math.hypot(o-n*p0[l][0],r-p0[l][1])>t&&qo(o,r,n*p0[l][0],p0[l][1],c,F0)>t*.8)&&qo(o,r,n*p0.f[0],p0.f[1],n*p0.c[0],p0.c[1])>t*.8&&!(Math.abs(r-F0)<.6&&Math.abs(o)<gt+.25)}var Yo=(function(){let r=xo(7),t=[],n=[],c=[],l=[],v=(s,u,h)=>jt(u)+s*(D0+h);for(let s of[-1,1]){for(let u=0,h=0;u<9&&h<600;h++){let p=-2.6+r()*4.6,x=v(s,p,-.06+r()*.14);if(Gt(x,p,.24)){let z=.025+r()*.045;t.push([x,K0(x,p)+z*.25,p,z*1.3,z*.8,z,r()*6.3,1]);for(let L=0;L<2;L++){let R=.012+r()*.02,j=x+s*(r()-.4)*.12,I=p+(r()-.5)*.2;t.push([j,K0(j,I)+R*.3,I,R*1.3,R*.75,R,r()*6.3,1])}u+=1}}for(let u=0,h=0;u<6&&h<600;h++){let p=s*(D0+.45+r()*1.6),x=-2.2+r()*3.9;if(Gt(p,x,.32)){let z=.025+r()*.03;t.push([p,K0(p,x)-z*.25,x,z*1.3,z*.6,z,r()*6.3,0]),u+=1}}[-2.1,-1.35,-.45,1.75,2.2].forEach(u=>{for(let h=0;h<4;h++){let p=u+(r()-.5)*.22,x=v(s,p,-.02+r()*.09);n.push([x,K0(x,p),p,.2+r()*.12,.02+r()*.035,(s<0?1:-1)*Math.PI/2+(r()-.5)*.9])}}),c.push([s*2.85,K0(s*2.85,-1.05),-1.05,.2],[s*1.9,K0(s*1.9,-1.55),-1.55,.15],[s*3.1,K0(s*3.1,1.4),1.4,.18]);for(let u=0,h=0;u<26&&h<900;h++){let p=s*(D0+.35+r()*1.9),x=-2.2+r()*4.1,z=c.some(([L,,R,j])=>Math.hypot(p-L,x-R)<j*1.7);Gt(p,x,.2)&&!z&&(l.push([p,K0(p,x),x,.05+r()*.03,r()<.4?1:0]),u+=1)}}let d=[[-2.95,-1.75,2.1,.08,.5],[-1.85,-2.55,1.75,.06,2.1],[-3.75,-.35,1.95,.1,4.4],[2.8,-1.95,2.3,.07,3.2],[3.55,-.55,1.85,.09,1.3],[1.95,-2.85,1.6,.05,5.2]].map(([s,u,h,p,x])=>[s,K0(s,u),u,h,p,x]);return{stones:t,cattails:n,bushes:c,flowers:l,grove:d}})();function rn(o){let r=o<520;return{target:[0,.08,.3],points:[[-2.24,f0,-.7],[2.24,f0,-.7],[-2.24,f0,1.42],[2.24,f0,1.42],[-p0.f[0],Ot.f+.3,p0.f[1]],[p0.f[0],Ot.f+.3,p0.f[1]]],margin:r?.86:.95,azimuth:0,elevation:r?.72:.56,minElevation:.2,sway:r?.05:.1,period:34}}var N=o=>o.toFixed(5),wo=`vec2(${N(2*H0/nt)}, ${N((G0-E0)/at)})`,go=8,Qo=`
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
`,Jo=`
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);

  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
`,ht=`
uniform sampler2D uGround;

float ground(vec2 p) {
  vec2 uv = (p - vec2(${N(Z0)}, ${N(E0)})) / vec2(${N(zt-Z0)}, ${N(G0-E0)});

  uv = (uv * vec2(${n0}.0, ${L0}.0) + 0.5) / vec2(${n0+1}.0, ${L0+1}.0);

  return texture(uGround, uv).r;
}

vec2 waterUv(vec2 p) {
  return vec2((p.x + ${N(H0)}) / ${N(2*H0)}, (p.y - ${N(E0)}) / ${N(G0-E0)});
}

float edgeFade(vec2 p) {
  float d = min(min(p.x - ${N(Z0)}, ${N(zt)} - p.x), ${N(G0)} - p.y);

  return smoothstep(0.0, ${N(be)}, d) * smoothstep(0.0, ${N(Me)}, p.y - ${N(E0)});
}
`,Ue=`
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
`,We=`
in vec3 vWorld;
in vec3 vNormal;
uniform vec3 uGrass;
uniform vec3 uSoil;
uniform vec3 uMud;
uniform vec3 uSand;
uniform vec3 uStone;
uniform vec4 uWorn[12];
${Jo}
${ht}
void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);
  vec2 p = vWorld.xz;
  float above = vWorld.y - ${N(f0)};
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
`,Le=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aBlade;
layout(location = 4) in vec4 aVary;
uniform float uTime;
uniform float uWind;
uniform float uLean;
${ht}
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
`,Ce=`
in vec3 vWorld;
in vec3 vNormal;
in float vHeight;
flat in float vShade;
uniform vec3 uBase;
uniform vec3 uTip;
uniform vec3 uDry;
${ht}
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
`,Ie=`${Rt}
uniform sampler2D uState;
uniform vec2 uTexel;
uniform float uFlow;
uniform vec4 uSource[${Ht}];
${ht}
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

  for (int i = 0; i < ${Ht}; i++) {
    vec4 s = uSource[i];

    if (s.w != 0.0) {
      vec2 delta = (vUv - s.xy) / uTexel;
      float spot = exp(-dot(delta, delta) / (s.z * s.z));

      next += s.w * spot;
      foam += abs(s.w) * 55.0 * spot;
    }
  }

  vec2 world = vec2(mix(${N(-H0)}, ${N(H0)}, vUv.x), mix(${N(E0)}, ${N(G0)}, vUv.y));
  float wet = 1.0 - step(${N(f0-.003)}, ground(world));

  outColor = vec4(next * wet, now.r * wet, min(foam, 1.0) * wet, 1.0);
}
`,Be=`
layout(location = 0) in vec3 aPosition;
uniform sampler2D uWaves;
uniform vec2 uTexel;
uniform float uTime;
${ht}
${Qo}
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
  vec3 p = vec3(mix(${N(-H0)}, ${N(H0)}, uv.x), ${N(f0)}, mix(${N(E0)}, ${N(G0)}, uv.y));
  float h = texture(uWaves, uv).r * ${N(wt)};
  vec2 slope = vec2(texture(uWaves, uv + vec2(uTexel.x, 0.0)).r - texture(uWaves, uv - vec2(uTexel.x, 0.0)).r,
    texture(uWaves, uv + vec2(0.0, uTexel.y)).r - texture(uWaves, uv - vec2(0.0, uTexel.y)).r) * ${N(wt)} / (2.0 * ${wo});

  slope += fineWaves(p.xz, uTime, 1.0);

  vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y));
  vec3 light = -uLightDir.xyz;

  vBefore = bed(p, refract(light, vec3(0.0, 1.0, 0.0), 0.75));
  vAfter = bed(p + vec3(0.0, h, 0.0), refract(light, n, 0.75));
  gl_Position = vec4(waterUv(vAfter.xz) * 2.0 - 1.0, 0.0, 1.0);
}
`,_e=`
in vec3 vBefore;
in vec3 vAfter;
out vec4 outColor;

void main() {
  float before = length(dFdx(vBefore)) * length(dFdy(vBefore));
  float after = length(dFdx(vAfter)) * length(dFdy(vAfter));

  outColor = vec4(clamp(before / max(after, 1e-12), 0.0, ${go.toFixed(1)}) / ${go.toFixed(1)}, 0.0, 0.0, 1.0);
}
`,$e=`
layout(location = 0) in vec3 aPosition;
uniform sampler2D uWaves;
uniform float uHasWaves;
out vec3 vWorld;
out vec2 vUv;

void main() {
  vec2 uv = aPosition.xz * 0.5 + 0.5;
  vec3 world = vec3(mix(${N(-H0)}, ${N(H0)}, uv.x), ${N(f0)}, mix(${N(E0)}, ${N(G0)}, uv.y));

  world.y += texture(uWaves, uv).r * ${N(wt)} * uHasWaves;
  vWorld = world;
  vUv = uv;
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,Ne=`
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
${Jo}
${ht}
${Qo}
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
    vec2 slope = vec2(r - l, u - d) * ${N(wt)} / (2.0 * ${wo});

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
  float depth = max(${N(f0)} - bedPoint.y, 0.0);
  float caustic = uWater.z > 0.5 ? texture(uCaustics, waterUv(bedPoint.xz)).r * ${go.toFixed(1)} : 1.0;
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
`,De=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aTag;
layout(location = 3) in vec4 aPad;
layout(location = 4) in float aFlower;
uniform sampler2D uWaves;
uniform float uHasWaves;
uniform vec2 uTexel;
uniform float uTime;
${ht}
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
    * ${N(wt)} / (2.0 * ${wo}) * uHasWaves;
  vec3 n = vec3(c * aNormal.x + s * aNormal.z, aNormal.y, -s * aNormal.x + c * aNormal.z);

  p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  p.y += dot(slope, p.xz);
  n = normalize(n - vec3(slope.x, 0.0, slope.y) * n.y);

  vec3 world = vec3(aPad.x, ${N(f0)} + h * ${N(wt)} + 0.006, aPad.y) + p;

  vWorld = world;
  vNormal = n;
  vLocal = aPosition.xz;
  vPart = int(aTag.x + 0.5);
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,Ge=`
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
`,He=`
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
`,Oe=`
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
`;function Ko(){let o=[-1,0,0,1,0,0,-.8,.34,0,.8,.34,0,-.52,.68,0,.52,.68,0,0,1,0],r=o.map((n,c)=>c%3===2?1:0),t=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6];return{positions:new Float32Array(o),normals:new Float32Array(r),indices:new Uint16Array(t),extra:null}}var Nt=o=>o*o*(3-2*o),ft=o=>Math.min(1,Math.max(0,o));function je(o,r){let{gl:t}=o,n={w:N0(o,ao.mesh(),{shells:7}),g:N0(o,ro.mesh(),{shells:3}),c:N0(o,so.mesh(),{twoSided:!0})},c=N0(o,It.mesh()),l=N0(o,lo.mesh()),v=N0(o,lo.lid(),{mask:!0}),d=Bo.mesh(),s=[N0(o,d),N0(o,d)],u=N0(o,io.mesh()),h=N0(o,_o(Yo),{twoSided:!0}),p=N0(o,$o(Yo.grove),{shells:5}),x=[...Object.values(n),c,l,v,...s,u,h,p],z=o.text.batch(56),L={world:!1,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:.2},R=Object.fromEntries([...b0,"ink"].map(e=>[e,new Float32Array(3)])),j=new Float32Array(4),I=new Float32Array(Ht*4),t0=new Float32Array(48),X=new Float32Array(mo*8),q=new Float32Array(vo*8),C0=new Float32Array(jo.flat()),k0=new Float32Array(po*4),I0=xo(23),Y=Object.fromEntries(b0.map(e=>[e,{x:0,y:0,z:0,yaw:0,stride:0,walking:0,seated:!1,carrying:0,landed:-10,leap:0}])),r0={f:!1,w:!1,g:!1,c:!1,boat:!1},H={start:-10,x:0,z:0,heading:0,splashed:!0},A0={x:1e9,z:1e9},T={},R0=r&&r.palette||{},z0=r&&r.state||0,B=null,Z=null,s0=null,X0=null,U0=y0(z0,"f")?Ft:-Ft,h0=f0,y=0,g=0,b=0,W=-10,P=0,c0=0,P0=3,d0=0,_=null,C=null,V=null,e0=!0;o.floor.height=f0-Zo-.6,o.floor.footprint=[0,0,.01,.01],o.floor.contact=0,o.floor.reach=.01,o.floor.pool=.01,o.floor.shadowReach=.01,o.bounds.center=[0,.2,-.3],o.bounds.radius=3.7,o.reflection={height:f0},(function(){let a=xo(11),i=(m,E,w,M)=>Math.hypot(Math.abs(m)-p0[w][0],E-p0[w][1])<M,f=0;for(;f<mo;){let m=(a()-.5)*7.4,E=-2.9+a()*5.2,w=V0(m,E);if(w<f0+.012||b0.some(A=>i(m,E,A,.13))||Math.hypot(Math.abs(m)-gt,E-F0)<.16)continue;let M=w<f0+.07;if(M&&a()<.6||!Gt(m,E,.12)&&a()<.55)continue;let F=f*8;X[F]=m,X[F+1]=E,X[F+2]=(M?.025:.034)+a()*.045,X[F+3]=a()*Math.PI,X[F+4]=a(),X[F+5]=a(),X[F+6]=a()*2*Math.PI,X[F+7]=.0035+a()*.0035,f+=1}for(f=0;f<vo;){let m=a()<.5?-1:1,E=-2.8+a()*5.4,w=jt(E)+m*(D0-.05+a()**1.5*.17);if(Math.abs(E-F0)<.62)continue;let M=f*8;q[M]=w,q[M+1]=E,q[M+2]=.1+a()*.15,q[M+3]=a()*Math.PI,q[M+4]=a(),q[M+5]=a(),q[M+6]=(m<0?1:-1)*Math.PI/2+(a()-.5)*1.3,q[M+7]=.0028+a()*.0025,f+=1}for(let m=0;m<po;m++)k0[m*4]=(a()-.5)*5.6,k0[m*4+1]=-2+a()*3.6,k0[m*4+2]=.12+a()*.45,k0[m*4+3]=a()})(),[...b0.flatMap(e=>[-1,1].map(a=>[a*p0[e][0],p0[e][1],.17,.25])),[-gt-.05,F0,.26,.6],[gt+.05,F0,.26,.6]].forEach((e,a)=>t0.set(e,a*4));let a0=(e,a)=>R0[e]||a,k=e=>Po(e,[]),l0=(e,a,i)=>e.map((f,m)=>f+(a[m]-f)*i);function q0(){let{colors:e,dark:a}=o,i=k(a0("c",a?"#4ade80":"#15803d")),f=a?[.03,.07,.035]:k("#5f9f3c");T.grass=l0(f,i,.15),T.soil=k(a?"#3a2b20":"#7a5c3e"),T.mud=k(a?"#251c15":"#4d3b2b"),T.sand=k(a?"#5f513d":"#c2a87c"),T.stone=k(a?"#55524e":"#8e8a84"),T.weed=k(a?"#16261a":"#3e5a2e"),T.base=T.grass.map(A=>A*(a?.5:.42)),T.tip=T.grass.map((A,x0)=>A*1.15+(a?.01:.05)*(x0===2?0:1)),T.dry=k(a?"#5c5a2c":"#c9b46a"),T.reedBase=l0(T.grass,k("#557a2a"),.5).map(A=>A*.5),T.reedTip=l0(T.grass,k("#c9b46a"),a?.2:.35),T.scatter=k(a?"#0d2b2c":"#2f6058"),T.absorb=[1.55,.62,.72],T.foam=a?[.5,.56,.62]:[.95,.97,1],T.pad=l0(T.grass,k("#3f7f2f"),.4).map(A=>A*.85),T.petal=k(a?"#f1dbe6":"#fff0f5").map(A=>A*(a?.8:1)),T.heart=k("#f3c63c"),T.red=k(e.red),T.warm=k(e.yellow),T.ink=k(a?e.text:e.ink),T.item=Object.fromEntries(b0.map(A=>[A,k(a0(A,"#888888"))]));let m=l0(k("#77736d"),k(a0("w","#64748b")),.15).map(A=>A*(a?.9:1));n.w.material(0,{color:m,roughness:.85,sheen:.4,detail:[1,70,.001,0],fur:[.028,95,.5]}),n.w.material(1,{color:l0(m,k("#e8e0d2"),.55),roughness:.85,sheen:.35,detail:[1,70,.001,0],fur:[.022,95,.4]}),n.w.material(2,{color:k("#17171b"),roughness:.25}),n.w.material(3,{color:k("#d9961a"),roughness:.1,glow:a?.25:.04}),n.w.material(4,{color:l0(m,k("#3b3631"),.55),roughness:.85,sheen:.4,detail:[1,70,.001,0],fur:[.032,95,.5]}),n.w.material(5,{color:k("#a98479"),roughness:.7,sheen:.2});let E=k("#8c5d3c").map(A=>A*(a?.85:1)),w=k(a?"#d8d2c6":"#f1ebe0");n.g.material(0,{color:E,roughness:.75,sheen:.35,detail:[1,90,7e-4,0],fur:[.009,150,.4]}),n.g.material(1,{color:w,roughness:.8,sheen:.3,detail:[1,90,7e-4,0],fur:[.009,150,.4]}),n.g.material(2,{color:k("#26201b"),roughness:.35}),n.g.material(3,{color:k("#c99a32"),roughness:.1,glow:a?.2:.03}),n.g.material(4,{color:k("#9b8b70"),roughness:.45,detail:[7,45,.0012,.93]}),n.g.material(5,{color:T.item.g,roughness:.55,sheen:.15,detail:[6,40,8e-4,0]}),n.g.material(6,{color:k("#d9a944"),roughness:.25,metalness:1}),n.g.material(7,{color:k("#3e2c20"),roughness:.85,sheen:.3,detail:[1,90,8e-4,0],fur:[.045,110,1.4]}),n.c.material(0,{color:l0(k("#c9df98"),T.item.c,.1),roughness:.7,translucency:.15}),n.c.material(1,{color:l0(k("#78a95c"),T.item.c,.1),roughness:.8,translucency:.3}),n.c.material(2,{color:l0(k("#3d7434"),T.item.c,.1),roughness:.8,translucency:.3}),n.c.material(3,{color:k("#d6e6b4"),roughness:.7}),[c].forEach(A=>{A.material(0,{color:k(a?"#c99272":"#dba27f"),roughness:.55,sheen:.12,detail:[9,60,3e-4,0]}),A.material(1,{color:T.item.f,roughness:.8,sheen:.25,detail:[3,16,5e-4,.6]}),A.material(2,{color:k(a?"#3c5482":"#34507e"),roughness:.85,sheen:.2,detail:[4,110,4e-4,0]}),A.material(3,{color:k("#4a3424"),roughness:.5,detail:[6,30,.001,0]}),A.material(4,{color:k("#dcbc72"),roughness:.8,sheen:.25,detail:[5,70,8e-4,0]}),A.material(5,{color:k("#7e2a1c"),roughness:.6}),A.material(6,{color:k("#1e1814"),roughness:.4}),A.material(7,{color:k("#5a3e2a"),roughness:.9,sheen:.3,detail:[1,90,8e-4,0]})}),l.material(0,{color:k(a0("boat",a?"#d98a12":"#9a4a12")),roughness:.42,detail:[2,14,5e-4,0]}),l.material(1,{color:k(a?"#8a613d":"#b58552"),roughness:.75,detail:[2,14,5e-4,0]}),l.material(3,{color:k("#4a3222"),roughness:.55,detail:[2,30,4e-4,2]}),l.material(4,{color:k("#3a3a3c"),roughness:.35,metalness:1}),s.forEach(A=>{A.material(0,{color:k(a?"#a98458":"#cfa877"),roughness:.6,detail:[2,10,4e-4,2]}),A.material(1,{color:k("#3b2a1d"),roughness:.5,detail:[6,40,8e-4,0]})}),u.material(0,{color:k("#4b6a5c"),roughness:.3,metalness:.3}),u.material(1,{color:k("#e3e8e6"),roughness:.22,metalness:.6}),u.material(2,{color:k("#d27a40"),roughness:.5,translucency:.5}),u.material(3,{color:k("#101012"),roughness:.1});let M=l0(T.grass,k("#557a2a"),.5);h.material(0,{color:k(a?"#77777a":"#a4a29d"),roughness:.85,detail:[8,30,.002,0]}),h.material(1,{color:k(a?"#565b62":"#7c7f84"),roughness:.3,detail:[8,30,.0015,0]}),h.material(2,{color:M,roughness:.6,translucency:.4}),h.material(3,{color:k(a?"#5b3a22":"#6e4426"),roughness:.9,sheen:.4}),h.material(4,{color:l0(T.grass,k("#2f5a24"),.55).map(A=>A*.8),roughness:.75,sheen:.35,translucency:.5}),h.material(5,{color:l0(T.grass,k("#6f9a35"),.5),roughness:.75,sheen:.35,translucency:.5}),h.material(6,{color:k(a?"#d9d6e6":"#ffffff"),roughness:.5,translucency:.5}),h.material(7,{color:k("#f2c230"),roughness:.45,glow:a?.08:0}),p.material(0,{color:k(a?"#3a3029":"#5b4a3c"),roughness:.9,detail:[6,14,.002,0]}),p.material(1,{color:l0(T.grass,k("#2c5222"),.6).map(A=>A*.85),roughness:.8,sheen:.3,translucency:.6,detail:[1,9,.0015,0],fur:[.07,10,.1]}),p.material(2,{color:l0(T.grass,k("#5d8a30"),.5),roughness:.8,sheen:.3,translucency:.6,detail:[1,9,.0015,0],fur:[.07,10,.1]});let F=a?[.05,.08,.16]:[0,0,0];x.forEach(A=>A.rim.set(F)),n.c.rim.fill(0),St(a?e.surface:e.surface2,L.halo),L.halo[3]=.92,b0.forEach(A=>St(a0(A,"#888888"),R[A])),St(a?e.text:e.ink,R.ink),o.fog=a?.02:0,e0=!0}function yt(){let e=(a,i,f)=>f.forEach((m,E)=>{let[w,M,F,A,x0,B0]=i[m];a.joint(E+1,w,M,F,A,x0,B0,0)});n.w.skeleton(ao.skeleton),n.g.skeleton(ro.skeleton),c.skeleton(It.skeleton),e(n.c,so.joints,["leaves"]),e(u,io.joints,["tail"])}let K=(e,a)=>[a*p0[e][0],p0[e][1]],m0=e=>e<0?1.2:-1.2,S0=()=>h0+ke,W0=e=>e==="f"?At:uo;function st(e){if(!B)return(y0(z0,"f")?1:-1)*Ft;let a=ft((e-B.rowStart)/(B.rowEnd-B.rowStart));return B.from*Ft+(B.to-B.from)*Ft*Nt(a)}function bt(e,a,i){let f=-e,m=a.find(S=>S!=="f")||null,E={},w=S=>[S*gt,F0],M=(S,D)=>Math.max(.18,Math.hypot(D[0]-S[0],D[1]-S[1])/Ae),F=(S,D)=>((E[S]=E[S]||[]).push(D),D.t1);if(i){let{hop:S,row:D}=Pe;return a.forEach(G=>{F(G,{t0:0,t1:S,kind:"hop",from:{ground:K(G,e)},to:{boat:W0(G)}}),F(G,{t0:S,t1:S+D,kind:"ride"}),F(G,{t0:S+D,t1:2*S+D,kind:"hop",from:{boat:W0(G)},to:{ground:K(G,f)}})}),{plan:E,rowStart:S,rowEnd:S+D,end:2*S+D,landings:[S,S+D]}}let A=0,x0=0;if(m==="c"){let S=M(K("f",e),K("c",e)),D=M(K("c",e),w(e)),G=S+.28+D;F("f",{t0:0,t1:S,kind:"walk",from:K("f",e),to:K("c",e)}),F("f",{t0:S,t1:S+.28,kind:"wait",at:K("c",e),carrying:"lift"}),F("f",{t0:S+.28,t1:G,kind:"walk",from:K("c",e),to:w(e),carrying:1}),A=F("f",{t0:G,t1:G+v0,kind:"hop",from:{ground:w(e)},to:{boat:At}}),F("c",{t0:0,t1:S+.14,kind:"wait",at:K("c",e)}),F("c",{t0:S+.14,t1:G,kind:"carried"}),F("c",{t0:G,t1:G+v0,kind:"hop",from:{hands:!0},to:{boat:uo}})}else if(m){let S=e<0?m:"f",D=S==="f"?m:"f",G=M(K(S,e),w(e)),lt=M(K(D,e),w(e)),Q=Math.max(lt,G+v0*.8);F(S,{t0:0,t1:G,kind:"walk",from:K(S,e),to:w(e)}),F(S,{t0:G,t1:G+v0,kind:"hop",from:{ground:w(e)},to:{boat:W0(S)}}),F(D,{t0:0,t1:Q-lt,kind:"wait",at:K(D,e)}),F(D,{t0:Q-lt,t1:Q,kind:"walk",from:K(D,e),to:w(e)}),A=F(D,{t0:Q,t1:Q+v0,kind:"hop",from:{ground:w(e)},to:{boat:W0(D)}}),F(S,{t0:G+v0,t1:A,kind:"ride"})}else{let S=M(K("f",e),w(e));F("f",{t0:0,t1:S,kind:"walk",from:K("f",e),to:w(e)}),A=F("f",{t0:S,t1:S+v0,kind:"hop",from:{ground:w(e)},to:{boat:At}})}let B0=A+.15,Pt=B0+ze,g0=Pt+.1;if(a.forEach(S=>F(S,{t0:A,t1:g0,kind:"ride"})),m==="c"){let S=M(w(f),K("c",f)),D=M(K("c",f),K("f",f)),G=g0+v0;F("f",{t0:g0,t1:G,kind:"hop",from:{boat:At},to:{ground:w(f)},carrying:1}),F("c",{t0:g0,t1:G,kind:"hop",from:{boat:uo},to:{hands:!0}}),F("f",{t0:G,t1:G+S,kind:"walk",from:w(f),to:K("c",f),carrying:1}),F("f",{t0:G+S,t1:G+S+.28,kind:"wait",at:K("c",f),carrying:"set"}),x0=F("f",{t0:G+S+.28,t1:G+S+.28+D,kind:"walk",from:K("c",f),to:K("f",f)}),F("c",{t0:G,t1:G+S+.14,kind:"carried"})}else if(m){let S=f>0?m:"f",D=S==="f"?m:"f",G=M(w(f),K(S,f)),lt=M(w(f),K(D,f)),Q=g0+v0+Math.min(.3,G*.5);F(S,{t0:g0,t1:g0+v0,kind:"hop",from:{boat:W0(S)},to:{ground:w(f)}}),F(S,{t0:g0+v0,t1:g0+v0+G,kind:"walk",from:w(f),to:K(S,f)}),F(D,{t0:g0,t1:Q,kind:"ride"}),F(D,{t0:Q,t1:Q+v0,kind:"hop",from:{boat:W0(D)},to:{ground:w(f)}}),x0=Math.max(g0+v0+G,F(D,{t0:Q+v0,t1:Q+v0+lt,kind:"walk",from:w(f),to:K(D,f)}))}else{let S=M(w(f),K("f",f));F("f",{t0:g0,t1:g0+v0,kind:"hop",from:{boat:At},to:{ground:w(f)}}),x0=F("f",{t0:g0+v0,t1:g0+v0+S,kind:"walk",from:w(f),to:K("f",f)})}let Mt=[];return a.forEach(S=>E[S].forEach(D=>{D.kind==="hop"&&Mt.push(D.to.boat!==void 0?D.t1:D.t0)})),{plan:E,rowStart:B0,rowEnd:Pt,end:x0,landings:Mt}}function mt(e,a,i){return e.ground?(i[0]=e.ground[0],i[2]=e.ground[1],i[1]=V0(i[0],i[2])):e.boat!==void 0?(i[0]=st(a)+e.boat,i[1]=S0(),i[2]=F0):ct(i),i}function ct(e){let a=Y.f,i=Math.sin(a.yaw),f=Math.cos(a.yaw);return e[0]=a.x+i*.3*J,e[1]=a.y+.92*J,e[2]=a.z+f*.3*J,e}let O0=new Float32Array(3),i0=new Float32Array(3);function te(e,a){let i=Y[e],f=B.plan[e],m=f[f.length-1];for(let w=0;w<f.length;w++)if(a<f[w].t1){m=f[w];break}let E=ft((a-m.t0)/Math.max(1e-6,m.t1-m.t0));if(i.walking=0,i.seated=!1,i.carrying=0,i.leap=0,a>=m.t1&&m===f[f.length-1]&&m.kind!=="ride"){let[w,M]=K(e,B.to);i.x=w,i.z=M,i.y=V0(w,M),i.yaw=m0(B.to);return}switch(m.kind){case"wait":{i.x=m.at[0],i.z=m.at[1],i.y=V0(i.x,i.z),m.carrying?i.carrying=m.carrying==="lift"?E:1-E:i.yaw=m0(B.from);break}case"walk":{let[w,M]=m.from,[F,A]=m.to,x0=Math.hypot(F-w,A-M);i.x=w+(F-w)*E,i.z=M+(A-M)*E,i.y=V0(i.x,i.z),i.yaw=Math.atan2(F-w,A-M),i.stride=x0*E,i.walking=Math.min(1,E*6,(1-E)*6),i.carrying=m.carrying?1:0;break}case"hop":{mt(m.from,a,O0),mt(m.to,a,i0);let w=Nt(E),M=Math.hypot(i0[0]-O0[0],i0[2]-O0[2]);i.x=O0[0]+(i0[0]-O0[0])*w,i.y=O0[1]+(i0[1]-O0[1])*w+(.06+.12*M)*Math.sin(Math.PI*E),i.z=O0[2]+(i0[2]-O0[2])*w,M>.01&&e!=="c"&&(i.yaw=Math.atan2(i0[0]-O0[0],i0[2]-O0[2])),i.leap=Math.sin(Math.PI*E),i.carrying=m.carrying?1:0;break}case"ride":{i.x=st(a)+W0(e),i.y=S0(),i.z=F0,i.yaw=e==="f"?-Math.PI/2:Math.PI/2,i.seated=e==="f";break}default:ct(i0),i.x=i0[0],i.y=i0[1],i.z=i0[2],i.yaw=Y.f.yaw}for(let w=0;w<f.length;w++){let M=f[w];M.kind==="hop"&&a>=M.t1&&a-M.t1<fo&&(i.landed=B.start+M.t1)}}function Q0(e,a,i,f){for(let m=0;m<Ht;m++)if(I[m*4+3]===0){I[m*4]=(e+H0)/(2*H0),I[m*4+1]=(a-E0)/(G0-E0),I[m*4+2]=i,I[m*4+3]=f,d0=1;return}}function yo(){let e=o.still,a=B?P-B.start:0;h0=f0+(e?0:.004*Math.sin(P*1.7)+.002*Math.sin(P*3.1+1)),U0=st(a),y=B&&a>B.rowStart&&a<B.rowEnd?1:0,g=B?Nt(ft(Math.min((a-B.rowStart+.25)/.25,(B.rowEnd+.25-a)/.25))):0,b=P*5.2;for(let i=0;i<b0.length;i++){let f=b0[i],m=Y[f];if(B&&B.plan[f])te(f,a);else{let E=y0(z0,f)?1:-1,[w,M]=K(f,E);m.x=w,m.z=M,m.y=V0(w,M),m.yaw=m0(E),m.walking=0,m.seated=!1,m.carrying=0,m.leap=0}if(Z&&Z.items.includes(f)){let E=(P-Z.start)/ut,w=Y[Z.items[Z.items[0]===f?1:0]],M=w.x-m.x,F=w.z-m.z,A=Math.hypot(M,F)||1,x0=E<1?Math.sin(Math.PI*Math.min(1,E*1.8)):0,B0=f===Z.items[0]?.14*x0:-.05*x0;m.x+=M/A*B0,m.z+=F/A*B0,f!=="c"&&(m.yaw=Math.atan2(M,F))}if(s0){let E=ft(((P-s0.start)/xt-i*.1)/.38);m.y+=.14*Math.sin(Math.PI*E),m.leap=Math.max(m.leap,Math.sin(Math.PI*E))}}if(B&&!e)for(let i=0;i<B.landings.length;i++){let f=B.start+B.landings[i];P>=f&&!B.splashed[i]&&(B.splashed[i]=!0,W=P,Q0(U0,F0,3.4,-.012))}B&&a>=B.end&&(B=null,z0===oo&&!e&&(s0={start:P})),ee(),ne(),re()}function oe(e){if(!Z||!Z.items.includes(e))return 0;let a=(P-Z.start)/ut;return a<1?(1-a)*(.5+.5*Math.cos(a*20))*.6:0}function ee(){let e=o.still?0:P,a=s0?Math.min(1,(P-s0.start)/.3)*(1-Math.max(0,(P-s0.start-xt+.4)/.4)):0,i=Q=>Z&&Z.items[0]===Q?Math.sin(Math.PI*ft((P-Z.start)/ut*1.8)):0;for(let Q=0;Q<b0.length;Q++){let o0=b0[Q],w0=Y[o0],_0=P-w0.landed,$0=_0<fo&&_0>=0?Math.sin(Math.PI*_0/fo)*.1:0,J0=Te[o0],Y0=o0==="f"?c:n[o0],Vt=w0.stride/(ho[o0]||.3)*2*Math.PI,Xt=w0.walking*(o0==="f"?.011:.006)*(1-Math.abs(Math.sin(Vt))),qt=o0==="f"&&w0.seated?-Oo*J:0;Y0.place(w0.x,w0.y+Xt+qt,w0.z,w0.yaw),Y0.scale(J0*(1+$0*.5),J0*(1-$0),J0*(1+$0*.5)),Y0.glow(X0===o0?o.dark?.2:.08:0),Y0.flash(oe(o0),T.red[0],T.red[1],T.red[2])}["w","g"].forEach(Q=>{let o0=Y[Q],w0=n[Q],_0=o0.stride/ho[Q]*2*Math.PI,$0=o0.walking,J0=o0.leap+a,Y0=(Vt,Xt,qt,Yt)=>{let zo=_0+qt*2*Math.PI,me=Math.max(0,Math.cos(zo))*$0;w0.pose(Vt,-.34*Math.sin(zo)*$0+(Yt?-.65:.45)*J0,0,0),w0.pose(Xt,(Yt?.95:.6)*me+(Yt?1.25:.45)*J0,0,0)};Y0(9,10,0,!1),Y0(5,6,.25,!0),Y0(11,12,.5,!1),Y0(7,8,.75,!0)});let f=i("w");n.w.pose(2,.05*Math.sin(e*.7)+.32*f+.04*Y.w.walking*Math.sin(e*9),.35*Math.sin(e*.31)*(1-f)*(1-Y.w.walking),0),n.w.pose(3,.1+.05*Math.sin(e*7)+.55*f,0,0),n.w.pose(4,.15,Math.sin(e*(a?15:4))*(a?.5:.2),0);let m=i("g");n.g.pose(2,.05*Math.sin(e*.5)+.5*m,.3*Math.sin(e*.23+1)*(1-m)*(1-Y.g.walking),0),n.g.pose(3,.05+.07*Math.max(0,Math.sin(e*5.2))+.25*m,.04*Math.sin(e*2.6),0),n.g.pose(4,-.2+.2*Math.sin(e*9),0,0),n.c.angle(1,.03*Math.sin(e*2.2)+(Z&&Z.items.includes("c")?.12*Math.sin(e*40):0));let E=Y.f,w=E.stride/ho.f*2*Math.PI,M=Math.sin(w)*E.walking,F=Math.cos(w)*E.walking,A=ft(E.carrying);if(E.seated){let Q=y?(1-Math.sin(b))/2:.55,o0=g;c.pose(1,0,0,0),c.pose(2,(.3-.55*Q)*o0+.05*(1-o0),0,0),c.pose(3,-.1*o0,.25*Math.sin(e*.4)*(1-o0),0),[[4,5,1],[6,7,-1]].forEach(([w0,_0,$0])=>{c.pose(w0,(-1+.65*Q)*o0-.35*(1-o0),0,-.12*$0*o0),c.pose(_0,(-.15-1.35*Q)*o0-1*(1-o0),0,0)}),c.pose(8,-1.4,0,.07),c.pose(10,-1.4,0,-.07),c.pose(9,.75,0,0),c.pose(11,.75,0,0)}else{c.pose(1,0,.06*M,0),c.pose(2,.05*E.walking+.06*A,-.05*M,0),c.pose(3,0,.22*Math.sin(e*.45)*(1-E.walking),0),c.pose(8,-.45*M,0,0),c.pose(9,.08+.8*Math.max(0,F),0,0),c.pose(10,.45*M,0,0),c.pose(11,.08+.8*Math.max(0,-F),0,0);let Q=.04*Math.sin(e*1.3);[[4,5,1],[6,7,-1]].forEach(([o0,w0,_0])=>{let $0=.32*M*_0+Q*_0;c.pose(o0,a?-2.7*a:$0*(1-A)-.55*A,0,(a?-.25:.06)*_0),c.pose(w0,a?-.2:(-.18-.12*Math.max(0,-$0))*(1-A)-1.25*A,0,0)})}let x0=Math.sin(b),B0=P-W,Pt=B0<1.6?.07*Math.exp(-2.8*B0)*Math.sin(B0*9):0,g0=o.still?0:1,Mt=g0*(.015*Math.sin(e*1.3)+Pt),S=g0*(.006*Math.sin(e*.9+1)+.01*Math.cos(b)*y);l.place(U0,h0,F0,0),l.scale(J,J,J),l.tilt(Mt,S),l.glow(X0==="boat"?o.dark?.16:.07:0),v.place(U0,h0,F0,0),v.scale(J,J,J),v.tilt(Mt,S);let D=y?Nt(ft((-Math.cos(b)+.25)/.7)):0,G=.38*x0*g+1.2*(1-g),lt=(.08+.17*D)*g+.2*(1-g);s.forEach((Q,o0)=>{let w0=o0===0?1:-1,[_0,$0,J0]=Bt(w0);Q.place(U0+_0*J,h0+$0*J,F0+J0*J,w0>0?G:Math.PI-G),Q.scale(J,J,J),Q.tilt(lt,0)})}function ne(){let e=(P-H.start)/Se;if(e>=0&&e<1){let a=.34*e;u.show(!0),u.place(H.x+Math.sin(H.heading)*a,f0-.035+1.08*e*(1-e),H.z+Math.cos(H.heading)*a,H.heading),u.tilt(-1.05+2.1*e,0),u.scale(1.3,1.3,1.3),u.angle(1,.45*Math.sin(P*28));return}u.show(!1),H.splashed||(H.splashed=!0,Q0(H.x+Math.sin(H.heading)*.34,H.z+Math.cos(H.heading)*.34,2.4,-.016))}function ae(){H.start=P,H.x=jt(-1.4)+(I0()-.5)*1.6,H.z=-2.3+I0()*1.6,H.heading=I0()*2*Math.PI,H.splashed=!1,Q0(H.x,H.z,1.6,-.01),P0=P+5+5*I0()}function re(){if(Z&&P-Z.start<ut){let e=1-(P-Z.start)/ut,[a,i]=Z.items;o.light(0,(Y[a].x+Y[i].x)/2,.6,(Y[a].z+Y[i].z)/2,2,T.red[0]*3*e,T.red[1]*3*e,T.red[2]*3*e),o.lightCount=1}else if(s0&&P-s0.start<xt){let e=Math.sin(Math.PI*((P-s0.start)/xt));o.light(0,p0.f[0],1,.4,3,T.warm[0]*2.5*e,T.warm[1]*2.5*e,T.warm[2]*2.5*e),o.lightCount=1}else o.lightCount=0}function se(){let e=o.ratio,a=o.width>=520;z.clear();for(let i=0;i<b0.length;i++){let f=b0[i],m=Y[f],E=f==="f"&&m.seated?Ot.f-Oo*J:Ot[f],w=m.y+E+.05;z.text(f,m.x,w,m.z,17*e,R[f],.5,a?.95:.2,1),a&&z.text(Fe[f],m.x,w,m.z,11*e,R.ink,.5,.15,.9)}z.text("left bank",-1.8,V0(-1.8,1.45),1.45,12*e,R.ink,.5,-.36,.7),z.text("right bank",1.8,V0(1.8,1.45),1.45,12*e,R.ink,.5,-.36,.7)}function bo(e,a,i,f,m,E){let w=e[0]-i,M=e[1]-f,F=e[2]-m,A=w*a[0]+M*a[1]+F*a[2],x0=A*A-(w*w+M*M+F*F-E*E),B0=x0>=0?-A-Math.sqrt(x0):-1;return B0>0?B0:1/0}let ce={f:[.42,.3],w:[.22,.3],g:[.22,.28],c:[.07,.14]};function Mo(e,a){let i=1/0,f=null;for(let m=-1;m<=1;m++){let E=bo(e,a,U0+m*Dt*.6,f0+.03,F0,.3);E<i&&(i=E,f="boat")}for(let m=0;m<b0.length;m++){let E=b0[m],w=Y[E],[M,F]=ce[E],A=bo(e,a,w.x,w.y+(E==="f"&&w.seated?M*.6:M),w.z,F);A<i&&(i=A,f=E)}return f}function Eo(e,a,i){if(a[1]>=-1e-4)return!1;let f=(f0-e[1])/a[1],m=e[0]+a[0]*f,E=e[2]+a[2]*f;return Math.abs(m)>H0||E<E0+.3||E>G0-.3||V0(m,E)>f0-.01?!1:(i[0]=m,i[1]=E,!0)}function ko(){b0.forEach(e=>{r0[e]=!1}),eo(z0).forEach(e=>{r0[e.cargo||"f"]=!0}),r0.boat=r0.f}let To=e=>!!e&&!B&&r0[e];function le(e,a){if(e===z0)return;let i=z0,f=b0.filter(w=>y0(i,w)!==y0(e,w)),m=y0(i,"f")?1:-1,E=f.includes("f")&&f.length<=2&&f.every(w=>y0(i,w)===y0(i,"f"));if(B=null,s0=null,z0=e,ko(),E&&!o.still){let w=bt(m,f,a);B={start:P,from:m,to:-m,...w,splashed:w.landings.map(()=>!1)}}else e===oo&&!o.still&&(s0={start:P});e0=!0}function ie(e){let a=eo(z0).find(m=>m.cargo===e);if(!a||!a.problem||o.still)return;let i=y0(a.next,"g"),f=y0(a.next,"w")===i&&y0(a.next,"f")!==i?["w","g"]:["g","c"];Z={start:P,items:f},e0=!0}function ue(){if(!o.caps.floatTargets)return null;let e=()=>dt(t,{width:nt,height:at,internalFormat:t.RGBA16F,format:t.RGBA,type:t.HALF_FLOAT}),a=[e(),e()],i=a.map(f=>Qt(t,f));return i.some(f=>!f)?(t.bindFramebuffer(t.FRAMEBUFFER,null),null):(i.forEach(f=>{t.bindFramebuffer(t.FRAMEBUFFER,f),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT)}),t.bindFramebuffer(t.FRAMEBUFFER,null),{textures:a,framebuffers:i,current:0,program:Kt(t,Uo,Ie,{uState:9,uGround:8}),ready:!1,vao:t.createVertexArray()})}function fe(){let e=dt(t,{width:Go,height:Ho,internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE}),a=Qt(t,e);return t.bindFramebuffer(t.FRAMEBUFFER,null),a?{texture:e,framebuffer:a,program:Kt(t,`${Rt}${Ro}${Be}`,`${Rt}${_e}`,{uWaves:4,uGround:8}),mesh:tt(t,Xo(nt-1,at-1)),ready:!1}:null}function Fo(e){C.ready||(Zt(t,C.program),C.ready=!0);let a=C.program.uniforms;t.useProgram(C.program.program),t.viewport(0,0,nt,at),t.disable(t.DEPTH_TEST),t.disable(t.CULL_FACE),t.disable(t.BLEND),t.bindVertexArray(C.vao),t.uniform2f(a.uTexel,1/nt,1/at),t.uniform1f(a.uFlow,9e-4),t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,_.groundMap);for(let i=0;i<e;i++)t.uniform4fv(a.uSource,I),t.activeTexture(t.TEXTURE9),t.bindTexture(t.TEXTURE_2D,C.textures[C.current]),t.bindFramebuffer(t.FRAMEBUFFER,C.framebuffers[1-C.current]),t.drawArrays(t.TRIANGLES,0,3),C.current=1-C.current,I.fill(0);t.activeTexture(t.TEXTURE9),t.bindTexture(t.TEXTURE_2D,null),V&&Ao(),t.bindFramebuffer(t.FRAMEBUFFER,null),t.enable(t.DEPTH_TEST),t.enable(t.CULL_FACE)}function Ao(){V.ready||(Zt(t,V.program),V.ready=!0);let e=V.program.uniforms;t.bindFramebuffer(t.FRAMEBUFFER,V.framebuffer),t.viewport(0,0,Go,Ho),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT),t.useProgram(V.program.program),t.uniform2f(e.uTexel,1/nt,1/at),t.uniform1f(e.uTime,o.still?0:P),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,C?C.textures[C.current]:_.flat),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),ot(t,V.mesh),t.disable(t.BLEND)}function he(){if(y&&B){let e=Math.sign(B.to-B.from);Q0(U0+e*Dt*.85,F0,3.2,-.006),Q0(U0-e*Dt*.95,F0,2.2,.0022),Math.abs(Math.cos(b)+.6)<.08&&[1,-1].forEach(a=>{let[i,,f]=Bt(a);Q0(U0+i*J+.64*Math.sin(.38*Math.sin(b)),F0+f*J+a*.64,1.5,-.005)})}}return q0(),yt(),ko(),yo(),{gpu(){t.activeTexture(t.TEXTURE15);let e=dt(t,{width:n0+1,height:L0+1,internalFormat:t.R16F,format:t.RED,type:t.FLOAT,data:rt}),a=(f,m,E)=>({buffer:f,stride:m,attributes:E}),i=[{location:3,size:4,offset:0},{location:4,size:4,offset:16}];_={groundMap:e,ground:{mesh:tt(t,Re()),program:o.program({vertex:Ue,fragment:We,samplers:{uGround:8}})},grass:{mesh:tt(t,Ko(),a(Et(t,t.ARRAY_BUFFER,X),32,i)),program:o.program({vertex:Le,fragment:Ce,samplers:{uGround:8}})},reeds:tt(t,Ko(),a(Et(t,t.ARRAY_BUFFER,q),32,i)),water:{mesh:tt(t,Xo(80,200)),program:o.program({vertex:$e,fragment:Ne,samplers:{uReflection:2,uCaustics:3,uWaves:4,uGround:8}})},lily:{mesh:tt(t,No(),a(Et(t,t.ARRAY_BUFFER,C0),20,[{location:3,size:4,offset:0},{location:4,size:1,offset:16}])),program:o.program({vertex:De,fragment:Ge,samplers:{uWaves:4,uGround:8}})},flies:{mesh:tt(t,So(),a(Et(t,t.ARRAY_BUFFER,k0),16,[{location:3,size:4,offset:0}])),program:o.program({vertex:He,fragment:Oe})},flat:dt(t,{width:1,height:1,internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE,data:new Uint8Array(4)}),even:dt(t,{width:1,height:1,internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE,data:new Uint8Array([32,0,0,255])})},C=ue(),V=fe(),x.forEach(f=>f.gpu()),d0=1,e0=!0},theme:q0,message(e){switch(e.type){case"state":le(e.state,e.quick);break;case"refuse":ie(e.cargo);break;case"palette":R0=e.palette||R0,q0();break;default:}},hover(e,a){let i=Mo(e,a),f=To(i)?i:null;f!==X0&&(X0=f,e0=!0),!i&&Eo(e,a,i0)&&Math.hypot(i0[0]-A0.x,i0[1]-A0.z)>.035&&(Q0(i0[0],i0[1],1.6,-.0032),A0.x=i0[0],A0.z=i0[1])},tap(e,a){let i=Mo(e,a);To(i)?o.send({type:"take",cargo:i==="f"||i==="boat"?null:i}):!i&&Eo(e,a,i0)&&Q0(i0[0],i0[1],2.6,-.02)},motion(){o.still&&(B=null,s0=null,Z=null,H.start=-10,H.splashed=!0),e0=!0},update(e){let a=!!(B||Z&&P-Z.start<ut||s0&&P-s0.start<xt);if(o.still||(P+=e),Z&&P-Z.start>=ut&&(Z=null),s0&&P-s0.start>=xt&&(s0=null),!o.still&&P>P0&&ae(),yo(),j[0]=P,_&&C&&!o.still){c0=Math.min(3,c0+e/Ee);let f=0;for(;c0>=1;)c0-=1,f+=1;f&&(he(),Fo(f))}else _&&d0&&(C?Fo(1):V&&(Ao(),t.bindFramebuffer(t.FRAMEBUFFER,null),t.enable(t.DEPTH_TEST),t.enable(t.CULL_FACE)));d0=0,(a||e0)&&o.shadowsMoved();let i=e0;return e0=!1,!o.still||a||i},draw(e){if(!_)return;let a=e!=="shadow",i=e==="reflection";if(t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,_.groundMap),a){let w=_.ground.program.color,M=w.uniforms;t.useProgram(w.program),t.uniform3fv(M.uGrass,T.grass),t.uniform3fv(M.uSoil,T.soil),t.uniform3fv(M.uMud,T.mud),t.uniform3fv(M.uSand,T.sand),t.uniform3fv(M.uStone,T.stone),t.uniform4fv(M.uWorn,t0),ot(t,_.ground.mesh)}if(n.w.draw(e),n.g.draw(e),n.c.draw(e),c.draw(e),l.draw(e),s[0].draw(e),s[1].draw(e),u.draw(e),h.draw(e),p.draw(e),!a)return;let f=_.grass.program.color;if(t.useProgram(f.program),t.uniform1f(f.uniforms.uTime,o.still?0:P),t.uniform1f(f.uniforms.uWind,o.still?0:.4),t.uniform1f(f.uniforms.uLean,.35),t.uniform3fv(f.uniforms.uBase,T.base),t.uniform3fv(f.uniforms.uTip,T.tip),t.uniform3fv(f.uniforms.uDry,T.dry),t.disable(t.CULL_FACE),ot(t,_.grass.mesh,mo),t.uniform3fv(f.uniforms.uBase,T.reedBase),t.uniform3fv(f.uniforms.uTip,T.reedTip),t.uniform1f(f.uniforms.uWind,o.still?0:.25),t.uniform1f(f.uniforms.uLean,.2),ot(t,_.reeds,vo),t.enable(t.CULL_FACE),!i){v.draw(e);let w=_.water.program.color,M=w.uniforms;t.useProgram(w.program),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,V?V.texture:_.even),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,C?C.textures[C.current]:_.flat),j[1]=o.reflected?1:0,j[2]=V?1:0,t.uniform4fv(M.uWater,j),t.uniform1f(M.uHasWaves,C?1:0),t.uniform2f(M.uTexel,1/nt,1/at),t.uniform3fv(M.uScatter,T.scatter),t.uniform3fv(M.uAbsorb,T.absorb),t.uniform3fv(M.uFoam,T.foam),t.uniform3fv(M.uSand,T.sand),t.uniform3fv(M.uMud,T.mud),t.uniform3fv(M.uStone,T.stone),t.uniform3fv(M.uWeed,T.weed),ot(t,_.water.mesh);let F=_.lily.program.color;t.useProgram(F.program),t.uniform1f(F.uniforms.uHasWaves,C?1:0),t.uniform2f(F.uniforms.uTexel,1/nt,1/at),t.uniform1f(F.uniforms.uTime,o.still?0:P),t.uniform3fv(F.uniforms.uPad,T.pad),t.uniform3fv(F.uniforms.uPetal,T.petal),t.uniform3fv(F.uniforms.uHeart,T.heart),t.disable(t.CULL_FACE),ot(t,_.lily.mesh,jo.length),t.enable(t.CULL_FACE)}let m=_.flies.program.color,E=o.dark;t.useProgram(m.program),t.uniform1f(m.uniforms.uTime,o.still?0:P),t.uniform1f(m.uniforms.uSize,E?.035:.014),t.uniform1f(m.uniforms.uBlink,E&&!o.still?1:0),t.uniform4f(m.uniforms.uColor,E?2.2:1,E?2.6:.98,E?.7:.9,E?0:.7),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.depthMask(!1),t.disable(t.CULL_FACE),ot(t,_.flies.mesh,po),t.enable(t.CULL_FACE),t.depthMask(!0),t.disable(t.BLEND)},overlay(e,a){se(),L.screenWidth=e,L.screenHeight=a,z.draw(L)},resize(){e0=!0}}}export{rn as camera,je as default};
