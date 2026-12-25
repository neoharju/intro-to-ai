import{a as aa,b as st,c as yo,d as qt,e as St,f as ra,g as bo}from"./chunk-CTMG47P3.js";import{a as gt,b as na,c as sa,f as Mo}from"./chunk-QT3SOE25.js";import{a as No}from"./chunk-MQ6QIYLF.js";import{B as ea,i as Kt,j as Oe,n as _t,o as Yt,p as Dt,q as oa,r as lt,s as xt,t as Ft,v as ro,w as Hn,x as qo}from"./chunk-NKX5VZJ7.js";var ca="models/cabbage-8014aeaf.bin";var ia="models/farmer-6bc44d6d.bin";var la="models/goat-e5b5f330.bin";var ha="models/wolf-424bf5c3.bin";var W0=["f","w","g","c"],fa={f:"farmer",w:"wolf",g:"goat",c:"cabbage"},Un={f:8,w:4,g:2,c:1};var Gn=15,ot=(t,e)=>t&Un[e]?1:0;function Wn(t){let e=ot(t,"f");return[["w","g"],["g","c"]].filter(([n,o])=>ot(t,n)!==e&&ot(t,o)!==e)}function ua(t){return Wn(t).map(([e,n])=>`the ${fa[e]} eats the ${fa[n]}`).join(" and ")||null}function da(t){if(ua(t))return[];let e=ot(t,"f");return[null,"w","g","c"].filter(n=>n===null||ot(t,n)===e).map(n=>{let o=t^Un.f^(n?Un[n]:0);return{cargo:n,next:o,problem:ua(o)}})}var H0=(t,e=0,n=1)=>Math.min(n,Math.max(e,t)),kt=t=>t*t*(3-2*t),fe=(t,e,n)=>t+(e-t)*n,le=(t,e,n,o,a)=>e+(o-e)*kt(t)+t*(1-t)*((1-t)*n-t*a),Ho=([t,e],n)=>[t*Math.cos(n)-e*Math.sin(n),t*Math.sin(n)+e*Math.cos(n)],Uo=([t,e])=>Math.atan2(-e,-t),Kn=(t,e)=>[t[0]+e[0],t[1]+e[1]],co=(t,e)=>[t[0]-e[0],t[1]-e[1]],ma=(t,e)=>[t[0]*e,t[1]*e],he=t=>Math.hypot(t[0],t[1]);function Jn(t,{fore:e,hind:n}){let o=Object.fromEntries(t.map(([c,,r])=>[c,r])),a=(c,r,{sole:[h,s],...l})=>({bones:c,after:r,front:c.length===2,aside:o[c[c.length-1]][0],joints:c.map(i=>o[i].slice(1)),heel:[0,h],toe:[0,s],sole:[0,(h+s)/2],...l});return{middle:o[1].slice(1),legs:[a([5,6],.25,e),a([7,8],.75,e),a([9,10,13],0,n),a([11,12,14],.5,n)]}}function pa(t,{middle:e},{height:n,ahead:o=0,pitch:a},[c,r,h=0],s,l,i=0){let{joints:u,front:m}=t,v=Kn([e[0]+n,e[1]+o],Ho(co(u[0],e),a)),g=m?H0(.16*(r-o-t.sole[1]),-.05,.05):0,M=[v[0],v[1]+g],A=t.flat*s+l,T=A>s?t.toe:t.heel,k=T[1]-t.sole[1],R=Kn([M[0]-Math.hypot(M[0]-c,h)-Math.tan(s)*k,r+k],Ho(co(u[u.length-1],T),A)),C=co(R,M),_=he(C),S=Math.atan2(h,M[0]-c);if(m){let o0=co(u[1],u[0]),Z=fe(he(o0)-_,.055,i),O=Uo(C)-Uo(o0);return[O-a,A-O,...Ho(Kn(ma(C,-Z/_),[0,g]),-a),S]}let[P,H]=[co(u[1],u[0]),co(u[2],u[1])],[b,E]=[he(P),he(H)],[w,I]=[.9*(b+E),.07*(b+E)],F=_<w?Math.max(_,Math.abs(b-E)+.02):w+I*(1-Math.exp((w-_)/I)),G=Uo(C),K=G-Math.acos((b*b+F*F-E*E)/(2*b*F)),z=Uo(co(Ho([-F,0],G),Ho([-b,0],K))),[$,q]=[K-Uo(P),z-Uo(H)];return[$-a,q-$,A-q,...Ho(ma(C,Math.max(0,_-F)/_),-a),S]}function va({legs:t},e,n){let[o,a]=[t[0].sole[1],t[2].sole[1]];return{height:e+(n-e)*o/(o-a),ahead:0,pitch:Math.atan2(n-e,o-a)}}function xa({legs:t},e,n){let[o,a]=[t[0],t[2]].map(h=>n*(-.014+.007*Math.cos(4*Math.PI*(e-h.after-.3)))),[c,r]=[t[0].joints[0][1],t[2].joints[0][1]];return{height:fe(a,o,-r/(c-r)),pitch:Math.atan2(a-o,c-r)}}function Cc(t){let e=[],n=r=>t[H0(r,0,t.length-1)];for(let r=0;r<t.length-1;r++){let[h,s,l,i]=[n(r-1),n(r),n(r+1),n(r+2)];for(let u=0;u<16;u++){let m=u/16;e.push([0,1].map(v=>.5*(2*s[v]+(l[v]-h[v])*m+(2*h[v]-5*s[v]+4*l[v]-i[v])*m*m+(3*s[v]-h[v]-3*l[v]+i[v])*m*m*m)))}}e.push(n(t.length-1));let o=[0];for(let r=1;r<e.length;r++)o.push(o[r-1]+he(co(e[r],e[r-1])));let a=o[o.length-1],c=r=>{let h=1;for(;h<o.length-1&&o[h]<r;)h+=1;let s=H0((r-o[h-1])/Math.max(1e-6,o[h]-o[h-1]));return[0,1].map(l=>fe(e[h-1][l],e[h][l],s))};return{length:a,at(r){let[h,s]=c(r),[l,i]=c(Math.max(0,r-.07)),[u,m]=c(Math.min(a,r+.07));return[h,s,Math.atan2(u-l,m-i)]}}}var _e=t=>t-2*Math.PI*Math.round(t/(2*Math.PI)),Ic=1.1,Dc=.6;function qe(t,{speed:e,from:n,to:o}){let{length:a,at:c}=Cc(t),[r,h]=[Math.abs(_e(c(0)[2]-n)),Math.abs(_e(o-c(a)[2]))].map(u=>Math.max(Dc,u/Ic)),s=Math.max(r+h,a/e+(r+h)/2),l=a/(s-(r+h)/2),i=u=>u*u*u*(1-u/2);return{lasts:s,at(u){let m=H0(u,0,s),v=s-m,[g,M]=[H0(m/r),H0(v/h)],A=l*(r*i(g)+Math.max(0,Math.min(m,s-h)-r)+h*(.5-i(M))),[T,k,R]=c(A),C=n+_e(R-n)*kt(g);return{x:T,z:k,yaw:C+_e(o-C)*kt(1-M),walk:l/e*Math.min(kt(g),kt(M))}}}}var Ne=.33,He=(t,e,n)=>((1.17-(e-t)/n)%1+1)%1;function ga({legs:t},e,{begin:n,end:o,period:a,first:c,at:r,unit:h}){return t.map(s=>{let l=n+(s.after-c)*a,i=Math.floor((e-l)/a),u=k=>l+(k+.6)*a,m=k=>{let R=l+(k+.3)*a,C=r(u(k-1)<n-.5*(1-.6)*a?n:H0(R,n,o)),[_,S]=[Math.cos(C.yaw),Math.sin(C.yaw)],P=s.sole[1]+s.under*C.walk;return[C.x+(_*s.aside+S*P)*h,C.z+(-S*s.aside+_*P)*h]},v=m(i),g=Math.max(u(i),n);if(e<=g)return{x:v[0],z:v[1],air:0,step:0};let M=m(i+1),A=H0((e-g)/(l+(i+1)*a-g)),T=kt(A);return{x:fe(v[0],M[0],T),z:fe(v[1],M[1],T),air:A,step:Math.hypot(M[0]-v[0],M[1]-v[1])/h}})}function wa(t,e,n,o,a){return t.legs.map((c,r)=>{let[h,s,l,i,u]=a[r],m=s-(e.ahead||0)-c.sole[1]-c.under*o,v=Math.min(1,u/.45),g=(m>0?-.1*kt(H0(m/.25)):c.push*kt(H0((-m-.05)/.23)))+c.fold*v*Math.sin(Math.PI*i**.72)**2;return pa(c,t,e,[h+.05*v*Math.sin(Math.PI*i**.85)**2,s,l],n,g,v*kt(H0(Math.min(i,1-i)/.3)))})}function jn(t,e,n,o){let a=0;for(;a<t.length-2&&e>t[a+1][0];)a+=1;let c=(i,u)=>i===0?n[u]:i===t.length-1?o[u]:(t[i+1][u+1]-t[i-1][u+1])/(t[i+1][0]-t[i-1][0]),[r,h]=[t[a],t[a+1]],s=h[0]-r[0],l=H0((e-r[0])/s);return r.slice(1).map((i,u)=>le(l,i,c(a,u)*s,h[u+1],c(a+1,u)*s))}var Go={in:{times:[.148,.2,.535,.195],turned:[-.327,-.618,-.039],low:-.055,high:.082,met:.002,settles:.9,early:.14,late:.046,lean:.074,tucked:[[.22,-.416,2.147],[.774,-.832,1.062]],trailed:[[.241,.708,.579,-.449],[.724,-.846,.944,-1.016]]},over:{times:[.12,.15,.344,.197],turned:[-.219,-.648,.055],low:-.05,high:.075,met:.004,settles:.905,early:.008,late:.073,lean:.01,tucked:[[.276,.102,1.841],[.7,-.929,1.124]],trailed:[[.304,.49,.646,-.537],[.693,-.563,.989,-1.081]]},out:{times:[.129,.157,.441,.208],turned:[-.363,-.9,.096],low:-.069,high:.125,met:-.006,settles:.807,early:.09,late:.08,lean:-.235,tucked:[[.214,-.423,2.2],[.722,-1.175,.978]],trailed:[[.241,.393,1.062,-.628],[.764,-.636,1.282,-1.067]]},joy:{times:[.178,.157,.28,.17],turned:[-.162,-.385,.068],low:-.036,high:.02,met:.001,settles:.892,early:.001,late:.043,lean:.002,tucked:[[.351,-.398,1.012],[.697,-.403,.708]],trailed:[[.394,.304,.398,-.337],[.695,-.012,.596,-.604]]}},Vn=({times:t})=>t.reduce((e,n)=>e+n);function $n(t,e,{far:n,from:o,to:a,body:c}){let{times:[r,h,s,l],turned:i,low:u,high:m,met:v,settles:g,early:M,late:A,tucked:T,trailed:k}=e,[R,C]=[o.stance,a.stance],_=r+h,S=_+s,P=.05*Math.min(1,n),H=(n+P)/(h/2+s+l/3),b=C.height+v,E=(b-R.height-m)/s+9.8*s/2,w=(i[2]+C.pitch-i[1])/s,I=q=>{if(q<r){let N=kt(H0(q/r));return{ahead:-P*N,height:R.height+u*N,pitch:R.pitch+(i[0]-R.pitch)*N}}if(q<_){let N=(q-r)/h;return{ahead:-P+H*h*N*N/2,height:le(N,R.height+u,0,R.height+m,E*h),pitch:le(N,i[0],0,i[1],w*h)}}if(q<S){let N=q-_;return{ahead:H*h/2-P+H*N,height:R.height+m+E*N-9.8*N*N/2,pitch:i[1]+w*N}}let o0=H0((q-S)/l),[Z,O]=[g*l,H0(o0/g)];return{ahead:n-H*l/3*(1-o0)**3,height:le(O,b,(E-9.8*s)*Z,C.height,0),pitch:le(O,i[2]+C.pitch,w*Z,C.pitch,0)}},F=(q,o0,Z,O)=>{let N=I(Z),[J,Q,c0=0]=(O?a:o).feet[o0],i0=q.front?O?0:.3*kt(H0((Z-r+M+.1)/.1)):O?e.lean*(1-kt(H0((Z-S-A)/(l-A)))):Z<r?-.12*kt(H0(Z/r)):-.12+.92*H0((Z-r)/h)**1.6;return pa(q,c,N,[J,Q+(O?n:0),c0],(O?C:R).pitch,i0)},G=c.legs.map((q,o0)=>{let Z=o0%2?q.front?.02:.016:0,[O,N]=q.front?[r-M+Z,S+.03+Z]:[_-.012+Z,S+A+Z];if(t<=O||t>=N)return F(q,o0,t,t>=N);let J=N-O,Q=.004,[c0,i0]=[F(q,o0,O,!1),F(q,o0,N,!0)],[p0,Y]=[F(q,o0,O-Q,!1),F(q,o0,N+Q,!0)],L0=5;return jn([[0,...c0],...(q.front?T:k).map(T0=>[...T0,0,0,0]),[1,...i0]],(t-O)/J,c0.map((T0,B0)=>H0((T0-p0[B0])/Q*J,-L0,L0)),i0.map((T0,B0)=>H0((Y[B0]-T0)/Q*J,-L0,L0)))}),{ahead:K,height:z,pitch:$}=I(t);return{gone:K,height:z,pitch:$,legs:G,push:Math.sin(Math.PI*H0((t-r)/(h+.6*s))),reach:Math.sin(Math.PI*H0((t-_-.5*s)/(.5*s+l)))}}var tt=(t,e=0,n=1)=>Math.min(n,Math.max(e,t)),wt=t=>t*t*(3-2*t),Xt=(t,e,n)=>t+(e-t)*n,ue=t=>t-2*Math.PI*Math.round(t/(2*Math.PI)),Ma=(t,e,n,o,a)=>e+(o-e)*wt(t)+t*(1-t)*((1-t)*n-t*a),Sc=(t,e,n)=>Math.min(t,e)-(n>0?Math.max(0,n-Math.abs(t-e))**2/(4*n):0),Lt={heel:-.08,ball:.105,toe:.185},ya=.09,Xn=.1,ba=.092,Lc=.8303,Qn=[.002,.002],Wo={on:.66,over:.56,first:.6},Bc=1,de={on:.42,over:.56,round:.35},Rc=.78,Pc=.3,Oc=.62,_c=.26,qc=.042,Nc=.017,Hc=.032,Ue=.05,Uc=.07,Gc=9,Ge=.02,Ea=.16,Wc=.06;function Fa(t,e,n,o,a){let c=[0,.3333333333333333,.6666666666666666,1].map(h=>{let s=Xt(Lt.heel,Lt.toe,h);return[s,o(t+Math.sin(n)*s*a,e+Math.cos(n)*s*a)/a]}),r=Math.atan2(c[0][1]-c[3][1],Lt.toe-Lt.heel);return{x:t,z:e,yaw:n,y:Math.max(...c.map(([h,s])=>s+Math.tan(r)*h)),slope:r}}function Ko(t){let e=t>0?Xt(Lt.ball,Lt.toe,wt(tt(t/.3))):Lt.heel,[n,o]=[Math.cos(t),Math.sin(t)];return{up:ya*n+e*o,ahead:e+ya*o-e*n}}function We({x:t,z:e,yaw:n,y:o,slope:a},c,r){let{up:h,ahead:s}=Ko(c),l=(h*Math.sin(a)+s*Math.cos(a))*r;return{x:t+Math.sin(n)*l,z:e+Math.cos(n)*l,y:o+h*Math.cos(a)-s*Math.sin(a),yaw:n,pitch:a+c}}function ka(t,{x:e,z:n,yaw:o},a,c,r){let[h,s]=t.map((l,i)=>{let u=i?-ba:ba,m=l.x-e-Math.cos(o)*u*a,v=l.z-n+Math.sin(o)*u*a;return l.y+Math.sqrt(Math.max(.01,(Lc-c)**2-(m*m+v*v)/(a*a)))});return Sc(h,s,r)}function ts(t,e,n,o=0){let a=[Xn,-Xn].map(c=>We(Fa(t.x+Math.cos(t.yaw)*c*n,t.z-Math.sin(t.yaw)*c*n,t.yaw,e,n),o,n));return{feet:a,hips:ka(a,t,n,Qn[0],0)}}function Kc(t,e,n,o){let[a,c]=[e,n].map(i=>Math.abs(i)>.05?Math.ceil(Math.abs(i)/Bc):0),r=[],h=(i,u,m,v=null)=>r.push({at:i,a:u,b:m,over:v,takes:v?de.over:de.round}),s=o.map(i=>({hurdle:i,near:i.at-i.wide-Lt.toe-.02,beyond:i.at+i.wide-Lt.heel+.02})),l=s.length?Math.min(0,s[0].near):0;for(let i=1;i<a;i++)h(l,i/a,0);if(t>.05&&t<.6&&c>1&&!o.length){for(let i=1;i<=c;i++)h(Math.min(t,t*i/2),1,i/c);return h(t,1,1),r}if(t>.05){let i=o.length?Wo.over:Wo.on,u=t/(Math.max(1,Math.ceil(t/i+1-Wo.first))-1+Wo.first),m=l;for(;t-m>.02;){let v=s.find(({beyond:A})=>A-m>.02),g=o.length?m+Wo.over:m+u*(m===l?Wo.first:1),M=v&&m>v.near-.02;m=Math.min(t,M?Math.max(v.beyond,Math.min(g,t)):v?Math.min(g,v.near):g),h(m,1,0,M?v.hurdle:null),r[r.length-1].takes=M?de.over:de.on}}else h(0,1,0);if(c){r[r.length-1].b=1/c;for(let i=2;i<=c;i++)h(t,1,i/c)}return h(t,1,1),r.forEach((i,u)=>{let m=u<2?0:r[u-2].at,v=s.find(({hurdle:g})=>m<g.at&&i.at>g.at);v&&(i.over=v.hurdle,i.takes=de.over)}),r}function za({from:t,to:e,faces:[n,o],unit:a,floor:c,hurdles:r=[]}){let h=Math.hypot(e[0]-t[0],e[1]-t[1])/a,s=h>.05?Math.atan2(e[0]-t[0],e[1]-t[1]):o,[l,i]=h>.05?[ue(s-n),ue(o-s)]:[ue(o-n),0],u=r.filter(({x:O})=>(O-t[0])*(O-e[0])<0).map(({x:O,...N})=>({...N,at:Math.abs(O-t[0])/a})),m=Kc(h,l,i,u.sort((O,N)=>O.at-N.at)),v=m.length,g=(Math.abs(l)>.3?l:i)<0?1:0,M=[],A=[];m.reduce((O,{takes:N},J)=>(M[J]=O,A[J]=O+N*Rc,O+N),Ea);let T=[{at:0,a:0,b:0},{at:0,a:0,b:0},...m],k=T.map(({at:O},N)=>N<2?0:tt(Math.abs(O-T[N-1].at)/.6)),R=({a:O,b:N})=>n+l*O+i*N,C=T.map((O,N)=>{let J=R(O),Q=((N+g)%2?-1:1)*(Xn-(N>v-1?0:.028*k[N]))*a;return Fa(t[0]+Math.sin(s)*O.at*a+Math.cos(J)*Q,t[1]+Math.cos(s)*O.at*a-Math.sin(J)*Q,J,c,a)}),_=O=>[(T[O].at+T[O+1].at)/2,(R(T[O])+R(T[O+1]))/2],S=[[Ea/2,..._(0)],...m.map((O,N)=>[A[N],..._(N+1)])],P=A[v-1]+Wc,H=O=>{let[N,J]=jn(S,tt(O,S[0][0],A[v-1]),[0,0],[0,0]),Q=m.findIndex((c0,i0)=>O<A[i0]);return{x:t[0]+Math.sin(s)*N*a,z:t[1]+Math.cos(s)*N*a,yaw:J,walk:O<=0||Q<0?0:Xt(Q?Math.max(k[Q+1],k[Q+2]):0,Q<v-1?Math.max(k[Q+2],k[Q+3]):0,wt(tt((O-(Q?A[Q-1]:0))/(A[Q]-(Q?A[Q-1]:0)))))}},b=O=>.2+(Oc-.2)*k[O+1],E=O=>Math.min(_c,M[O]),w=O=>Pc*k[O+2],I=(O,N)=>{let J=O<2?1/0:N-A[O-2],Q=O<v?tt(1-(M[O]-N)/E(O)):0;return We(C[O],(O<2?0:-w(O-2)*(1-wt(tt(J/.12))))+(O<v?b(O)*Q*Q:0),a)},F=O=>wt(tt(O/.36))*wt(tt((1-O)/.36)),G=(O,N,J)=>{let Q=A[O]-M[O],[c0,i0,{over:p0}]=[b(O),-w(O),m[O]],[Y,L0]=[We(C[O],c0,a),We(C[O+2],i0,a)],T0=Math.hypot(L0.x-Y.x,L0.z-Y.z)/a,B0=(Ko(c0).ahead-Ko(c0*(1-.02/E(O))**2).ahead)/.02*Q,k0=p0?wt(tt((N-.1)/.8)):Ma(N,0,Math.min(1,B0/Math.max(.05,T0)),1,0),A0=Ma(N,c0,Math.min(1.6,2*c0*Q/E(O)),i0,0)-(p0?.35*Math.sin(Math.PI*N)**2:0),j0=Xt(C[O].slope,C[O+2].slope,wt(N)),[rt,$t,G0]=[Xt(Y.x,L0.x,k0),Xt(Y.z,L0.z,k0),Y.yaw+ue(L0.yaw-Y.yaw)*wt(N)],nt=Xt(Y.y,L0.y,k0)-Xt(Ko(c0).up,Ko(i0).up,k0),d0=qc*Math.sin(Math.PI*N)**2+(p0?(p0.high+.045)*wt(tt(N/.4))*wt(tt((1-N)/.38)):0);return{x:rt,z:$t,y:nt+J*F(N)+Ko(A0).up+d0,yaw:G0,pitch:j0+A0,sunk:Math.max(...[Lt.heel,0,Lt.ball,Lt.toe].map(dt=>c(rt+Math.sin(G0)*dt*a,$t+Math.cos(G0)*dt*a)/a+Math.tan(j0)*dt))-nt}},K=m.map((O,N)=>Array.from({length:17},(J,Q)=>.1+.05*Q).reduce((J,Q)=>Math.max(J,G(N,Q,0).sunk/F(Q)),0)),z=(O,N)=>{let J=(O+g)%2-2;for(;J+2<v&&M[J+2]<=N;)J+=2;return J<0||N>=A[J]?I(J+2,N):G(J,(N-M[J])/(A[J]-M[J]),K[J])},$=Array.from({length:Math.ceil(P/Ge)+1},(O,N)=>{let J=Math.min(P,N*Ge),Q=wt(tt(J/.2))*wt(tt((P-J)/.2));return ka([z(0,J),z(1,J)],H(J),a,Qn[0]+Qn[1]*Q,.03*Q)}),q=$.map((O,N)=>$.reduce((J,Q,c0)=>Math.min(J,Q+Gc/2*((N-c0)*Ge)**2),1/0)),o0=q.map((O,N)=>{let J=Math.min(4,N,q.length-1-N),[Q,c0]=[0,0];for(let i0=-J;i0<=J;i0++){let p0=J+1-Math.abs(i0);Q+=p0*q[N+i0],c0+=p0}return Q/c0}),Z=O=>{let N=tt(O/Ge,0,o0.length-1),J=Math.min(o0.length-2,Math.floor(N));return Xt(o0[J],o0[J+1],N-J)};return{lasts:P,at(O){let N=H(O),J=[z(0,O),z(1,O)],Q=Y=>Y<v-1?M[Y+1]:P+Ue,c0=M.findIndex((Y,L0)=>O>=Y-Ue&&O<Q(L0)-Ue),i0=c0<0?0:((c0+g)%2?1:-1)*Math.sin(Math.PI*tt((O-M[c0]+Ue)/(Q(c0)-M[c0])))*(.35+.65*N.walk),p0=((J[0].x-J[1].x)*Math.sin(N.yaw)+(J[0].z-J[1].z)*Math.cos(N.yaw))/a;return{...N,feet:J,hips:Z(O),lead:ue(H(O+.24).yaw-N.yaw)*wt(tt(O/.24)),sway:Nc*i0,list:Hc*i0,twist:-Uc*tt(p0/.6,-1,1),swing:p0}}}}var Zn=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],Jc=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],Fo=(t,e)=>t.map(n=>n*e),jc=(t,e)=>t.map((n,o)=>n+e[o]),Eo=(t,e)=>t.map((n,o)=>n-e[o]),Ao=t=>Fo(t,1/(Math.hypot(...t)||1)),Yn=(t,e)=>Array.from({length:9},(n,o)=>t[o/3|0]*e[o%3]+t[(o/3|0)+3]*e[o%3+3]+t[(o/3|0)+6]*e[o%3+6]),Aa=(t,e,n,o)=>{let[a,c]=[Zn(t,e),Zn(n,o)];return Array.from({length:9},(r,h)=>n[h/3|0]*t[h%3]+o[h/3|0]*e[h%3]+c[h/3|0]*a[h%3])};function Ta(t,e,n,o,{at:a,yaw:c,pitch:r,knee:h}){let s=t.bone(e),l=[s[0],s[1],s[2],s[4],s[5],s[6],s[8],s[9],s[10]],i=q=>[0,1,2].map(o0=>l[o0]*q[0]+l[o0+3]*q[1]+l[o0+6]*q[2]),u=Eo(i(Eo(a,[s[3],s[7],s[11]])),o[0]),[m,v]=[Eo(o[1],o[0]),Eo(o[2],o[1])],[g,M]=[Math.hypot(...m),Math.hypot(...v)],A=tt(Math.hypot(...u),Math.abs(g-M)+.02,g+M-1e-4),T=Ao(u),k=i([Math.sin(h),0,Math.cos(h)]),R=Ao(Eo(k,Fo(T,Jc(k,T)))),C=Math.acos(tt((g*g+A*A-M*M)/(2*g*A),-1,1)),_=jc(Fo(T,Math.cos(C)),Fo(R,Math.sin(C))),S=Ao(Eo(Fo(T,A),Fo(_,g))),P=Ao(Zn(R,T)),H=q=>Ao(Eo([1,0,0],Fo(q,q[0]))),[b,E]=[Ao(m),Ao(v)],[w,I]=[Aa(b,H(b),_,P),Aa(E,H(E),S,P)],[F,G,K,z]=[Math.cos(r),Math.sin(r),Math.cos(c),Math.sin(c)],$=Yn(l,[K,z*G,z*F,0,F,-G,-z,K*G,K*F]);t.orient(n[0],w),t.orient(n[1],Yn(w,I)),t.orient(n[2],Yn(I,$))}var Da=t=>Math.min(1,Math.max(0,t)),Vc=t=>t*t*(3-2*t),$0=(t,e,n)=>Vc(Da((n-t)/(e-t))),ko=(t,e,n,o)=>o<e?$0(t,e,o):1-$0(e,n,o),io=7,me=.72,Ke=3,Ca=.85,$c=[[1.83,1.05],[1.68,.79],[1.665,.56],[1.785,.425]],Yc=[[1.77,-.03],[1.68,.38],[1.69,.77]],Xc=[[1.86,-.2],[1.915,.005]],os=.55,Ia=.09,Qc=.16;function es([t,e],n,o,a,c,{speed:r,period:h,unit:s}){let l=o[o.length-1],i=Math.atan2(a[0]-l[0],a[1]-l[1]),u=qe([[t,e],...o],{speed:r,from:n,to:i}),m=c+u.lasts;return{end:m+Ne*h,yaw:i,at:l,roam:{begin:c,end:1/0,period:h,first:He(c,m,h),at:v=>u.at(v-c),unit:s},walk:(v,g)=>Object.assign(g,u.at(v-c))}}function Sa(t,e,n,o,{speed:a,period:c,unit:r}){let h=S=>S.map(([P,H])=>[t*P,H]),s=!!e.w,i=!!e.c?es(e.g,n,h($c),e.c,.45,{speed:a.g,period:c.g,unit:r}):null,u=i?i.end+.4:0,m=i?Math.hypot(e.c[0]-i.at[0],e.c[1]-i.at[1]):0,v=i?[i.at[0]+Math.sin(i.yaw)*.14,i.at[1]+Math.cos(i.yaw)*.14]:[e.g[0]+Math.sin(n)*.17,e.g[1]+Math.cos(n)*.17],g=null,M=1/0;if(s){let S=h(i?Xc:Yc),P={speed:a.w*Ca,period:c.w/Ca,unit:r},H=es(e.w,n,S,v,0,P);g=es(e.w,n,S,v,Math.max(.55,u+Ke*me-H.end-.2),P),M=g.end+.12}let A=i?{yaw:i.yaw,at:i.at}:{yaw:n,at:e.g},T=M+.3,k=T+.72,R=s&&(g.at[0]-A.at[0])*Math.cos(A.yaw)-(g.at[1]-A.at[1])*Math.sin(A.yaw)>0?1:-1,C=u+(s?Ke:io)*me,_={w(S,P){g.walk(S,P);let H=ko(M-.16,M+.12,M+.85,S);P.prowl=$0(g.end-2.2,g.end-1.2,S)*(1-$0(M+.5,M+1.2,S)),P.lunge=H,P.jaws=ko(M-.22,M-.02,M+.1,S)*.6-$0(M,M+.1,S)*(1-$0(M+.5,M+.8,S))*.12,P.shake=$0(M+.1,M+.2,S)*(1-$0(M+.45,M+.6,S)),P.sniff=ko(k+.35,k+.9,k+2.4,S),P.ahead=(.09*H-.05*$0(M+.5,M+1.1,S))/r,P.notice=$0(0,.4,S)*(1-$0(g.end-2.4,g.end-1.6,S))},g(S,P){if(i){i.walk(S,P);let F=Math.min((s?Ke:io)-1e-6,Math.max(0,(S-u)/me)),G=F%1,K=S>u&&S<C?1:0,[z,$]=[o[Math.max(0,Math.floor(F)-1)],o[Math.floor(F)]],q=$0(0,.18,G),o0=1-K*q*(1-$0(.3,.5,G));P.graze=$0(i.end-.15,u,S)*(1-$0(C,C+.6,S)),P.low=(F/io)**.8,P.aim=-(z[0]+($[0]-z[0])*q),P.reach=m-(z[2]+($[2]-z[2])*q)-.022*o0,P.height=z[1]+($[1]-z[1])*q+.02*o0,P.gape=K*ko(0,.17,.3,G),P.tug=K*ko(.26,.42,.66,G),P.chew=Math.max(K*$0(.5,.62,G),$0(C,C+.4,S))*(1-$0(M-.1,M,S)),P.ahead=.035*P.low*P.graze/r}if(!s)return;let H=Da((S-T)/(k-T)),b=Math.max(0,S-k),E=S>k?.09*Math.exp(-7*b)*Math.abs(Math.sin(14*b)):0,w=Math.min(1.53,Math.PI/2*H**2.3)-E;P.startle=ko(M-.55,M-.2,T+.3,S),P.away=R,P.graze*=1-$0(M-.5,M-.15,S),P.buckle=ko(M,M+.25,k,S),P.fall=R*Math.max(0,w),P.slump=$0(k-.1,k+.45,S);let I=Ia*(1-Math.cos(w))+os*Math.sin(w)*(1-.12*H);P.aside=-R*I,P.sunk=Math.max(os*Math.cos(w)+Ia*Math.sin(w),Qc)-os},c(){}};return{end:s?k+2.6:C+.8,told:s?k+.25:u+2.2*me,pose:(S,P,H)=>_[S](P,H),roams:{w:g&&g.roam,g:i&&i.roam},eaten(S){if(!i||S<=u)return 0;let P=Math.min(s?Ke:io,(S-u)/me),H=Math.floor(P);return H+(P>H?$0(.2,.32,P-H):0)},from:i?Math.atan2(i.at[0]-e.c[0],i.at[1]-e.c[1]):0}}var ns=(t,e)=>e.map(n=>Math.max(t,((t*(2.0404*n-.3324)-4.7951*n+.6417)*t+2.7552*n+.6903)*t));function Je(t,e,n){let o=Math.imul(t,374761393)+Math.imul(e,668265263)+Math.imul(n,1274126177);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296}function z0(t,e,n){let o=Math.floor(t),a=Math.floor(e),c=Math.floor(n),r=t-o,h=e-a,s=n-c,l=r*r*(3-2*r),i=h*h*(3-2*h),u=s*s*(3-2*s),m=(g,M,A)=>g+(M-g)*A,v=g=>m(m(Je(o,a,g),Je(o+1,a,g),l),m(Je(o,a+1,g),Je(o+1,a+1,g),l),i);return m(v(c),v(c+1),u)*2-1}function ss(t){let e=t.reduce((r,h)=>r+h.positions.length/3,0),n=new(e>65535?Uint32Array:Uint16Array)(t.reduce((r,h)=>r+h.indices.length,0)),o=(r,h,s)=>{if(!t.some(u=>u[r]))return null;let l=new Float32Array(e*h).fill(s),i=0;return t.forEach(u=>{u[r]&&l.set(u[r],i*h),i+=u.positions.length/3}),l},a=0,c=0;return t.forEach(r=>{for(let h=0;h<r.indices.length;h++)n[c+h]=r.indices[h]+a;a+=r.positions.length/3,c+=r.indices.length}),{positions:o("positions",3,0),normals:o("normals",3,0),indices:n,extra:o("extra",t[0].extra.length/(t[0].positions.length/3),0),skin:o("skin",4,1),flow:o("flow",3,0),open:o("open",1,1),dense:o("dense",1,0)}}var rs=.4,pe=.02,et=1024,Zc=[[-.01,1,1.5,.14,.0034],[-.002,.6,1.2,.19,.0046],[.008,.32,.98,.23,.0056],[.034,.18,.8,.255,.0056],[.084,.26,.7,.225,.0048],[.142,.36,.64,.17,.0039],[.2,.42,.6,.115,.0031],[.252,.44,.56,.07,.0024]],La=.0025,as=160;function t1(t){let e=No(t),n=[],o=.004,a=new Uint16Array(as*as),c=[[],[],[],[]],r=0;function h([u,m,v,g,M,A,T,k]){let R=Math.max(3,Math.round(M/o)),C=[99,13,6.5,99][T],_=++r,S=T?E=>1-.97*E:E=>(.55+.45*Math.exp(-E*6))*(1-.72*E),P=C*(.7+.6*e()),H=e()<.5?1:-1,b=v;for(let E=0;E<R;E++){let w=E/R;b+=(A(w)-b)*.14+e.normal()*(T?.04:.006);let I=u+Math.sin(b)*o,F=m+Math.cos(b)*o,G=g*S(w),K=Math.floor((F+pe)/La)*as+Math.floor((I+rs/2)/La),z=a[K];if(n.push(u,m,I,F,G,g*S((E+1)/R)),T>1&&z&&z!==_&&(z!==k||E>5))return;if(a[K]=a[K]||_,u=I,m=F,T&&T<3&&E>P){let $=H*(.75+.35*e()),q=b;c[T+1].push([u,m,b+$,G*(T===1?.46:.6),(T===1?.13:.06)*(.6+.8*e())*(1-.4*w),o0=>q+$*(1-.35*o0),T+1,_]),b-=H*.13,H=-H,P=E+C*(.7+.6*e())}}}h([0,-pe,0,.0125,.37,u=>.05*Math.sin(u*5),0,0]);let s=n.slice(),l=u=>s[Math.min(s.length-6,6*Math.max(0,Math.round((u+pe)/o)))];[1,-1].forEach(u=>{Zc.forEach(([m,v,g,M,A])=>{let T=m+(u<0?.015:0)+.006*e(),k=.92+.16*e();c[1].push([l(T)+u*.002,T,u*v,A,M*(.92+.16*e()),R=>u*(v+(g*k-v)*R),1,1])})});let i=0;return c.forEach((u,m)=>{i=m===3?n.length/6:i;for(let v=0;v<u.length;v++)h(u[v])}),{strokes:new Float32Array(n),coarse:i}}var cs=`
const float PIECE = ${rs.toFixed(3)};
const float BELOW = ${pe.toFixed(3)};
`,o1=`${gt}
in vec2 vUv;
layout(location = 0) out vec4 outColor;
uniform float uHead;
${cs}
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
`,e1=`${gt}
layout(location = 0) in vec4 aEnds;
layout(location = 1) in vec2 aWidths;
out vec2 vPoint;
flat out vec4 vEnds;
flat out vec2 vWidths;
${cs}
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
`,n1=`${gt}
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
`,s1=`${gt}
in vec2 vUv;
layout(location = 0) out vec4 outColor;
uniform sampler2D uHeights;
${cs}
float height(vec2 uv) {
  vec3 h = textureLod(uHeights, uv, 0.0).rgb;
  return (mix((h.r - 0.5), 0.0, 0.6 * h.b) + h.g) * 12.0;
}

void main() {
  vec2 e = 1.0 / vec2(${2*et}.0, ${et}.0);
  float texel = PIECE * 1000.0 / ${et}.0;
  vec2 slope = vec2(height(vUv + vec2(e.x, 0.0)) - height(vUv - vec2(e.x, 0.0)), height(vUv + vec2(0.0, e.y)) - height(vUv - vec2(0.0, e.y))) / (2.0 * texel);
  vec3 h = textureLod(uHeights, vUv, 0.0).rgb;

  outColor = vec4(clamp(slope * 0.5 + 0.5, 0.0, 1.0), h.b, h.r);
}
`;function Ba(t,e=3){let{gl:n,caps:o}=t,{strokes:a,coarse:c}=t1(e),r=Ft(n,o.floatTargets?{width:2*et,height:et,internalFormat:n.RGBA16F,format:n.RGBA,type:n.HALF_FLOAT,filter:n.NEAREST}:{width:2*et,height:et,internalFormat:n.RGBA8,format:n.RGBA,type:n.UNSIGNED_BYTE,filter:n.NEAREST}),h=Ft(n,{width:2*et,height:et,internalFormat:n.RGBA8,format:n.RGBA,type:n.UNSIGNED_BYTE,filter:n.LINEAR_MIPMAP_LINEAR}),s=[ro(n,r),ro(n,h)],l=Dt(n,n.ARRAY_BUFFER,a),i=oa(n,[{buffer:l,location:0,size:4,stride:24,offset:0,divisor:1},{buffer:l,location:1,size:2,stride:24,offset:16,divisor:1}]),u=n.createVertexArray(),m=[_t(n,Mo,o1),_t(n,e1,n1),_t(n,Mo,s1,{uHeights:15})].map(g=>Yt(n,g)),v=n.getExtension("EXT_texture_filter_anisotropic");return n.disable(n.DEPTH_TEST),n.disable(n.CULL_FACE),n.disable(n.BLEND),n.bindFramebuffer(n.FRAMEBUFFER,s[0]),[1,0].forEach((g,M)=>{n.viewport(M*et,0,et,et),n.useProgram(m[0].program),n.uniform1f(m[0].uniforms.uHead,g),n.bindVertexArray(u),n.drawArrays(n.TRIANGLES,0,3)}),n.enable(n.BLEND),n.blendEquation(n.MAX),n.useProgram(m[1].program),n.bindVertexArray(i),[c,a.length/6].forEach((g,M)=>{n.viewport(M*et,0,et,et),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,g)}),n.blendEquation(n.FUNC_ADD),n.disable(n.BLEND),n.viewport(0,0,2*et,et),n.bindFramebuffer(n.FRAMEBUFFER,s[1]),n.useProgram(m[2].program),n.activeTexture(n.TEXTURE15),n.bindTexture(n.TEXTURE_2D,r),n.bindVertexArray(u),n.drawArrays(n.TRIANGLES,0,3),n.bindTexture(n.TEXTURE_2D,h),n.generateMipmap(n.TEXTURE_2D),v&&n.texParameterf(n.TEXTURE_2D,v.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),n.bindTexture(n.TEXTURE_2D,null),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindVertexArray(null),s.forEach(g=>n.deleteFramebuffer(g)),m.forEach(g=>n.deleteProgram(g.program)),n.deleteVertexArray(i),n.deleteVertexArray(u),n.deleteBuffer(l),n.deleteTexture(r),n.enable(n.DEPTH_TEST),n.enable(n.CULL_FACE),h}var a1=[0,.131,0],r1=.117,c1=1.07,je=.2,Ra=[[.02,.245,.085,.066],[-.07,.19,.095,.062],[.075,.175,.09,.066],[0,.16,.085,.074],[-.05,.255,0,.092],[.075,.235,-.02,.098],[-.01,.215,-.075,.118]];var i1=`
uniform sampler2D uLeaf;

const vec4 BITE[${io}] = vec4[](${Ra.map(t=>`vec4(${t.map(e=>e.toFixed(4)).join(", ")})`).join(", ")});
const vec3 HEAD = vec3(${a1.map(t=>t.toFixed(4)).join(", ")});

float torn(vec3 d) {
  return 0.075 * (sin(d.x * 7.0 + 1.3) * sin(d.y * 6.0 + 0.4) + 0.6 * sin(d.z * 11.0 + d.y * 9.0));
}

// How far a point is outside the bites taken so far (negative within one), but for bite 'but'; the bites cut a leaf that
// stands off the head as if they were larger.
float bitten(vec3 p, float grown, int but) {
  float taken = uColor[15].r;
  float d = 1.0;

  for (int k = 0; k < ${io}; k++) {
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
    vec3 q = (vLocal - HEAD) / vec3(1.0, ${c1.toFixed(3)}, 1.0);
    float r = length(q);

    if (vSkin.x >= taken || r > ${(r1-.006).toFixed(4)} || bitten(vLocal, 1.0, int(vSkin.x + 0.5)) < 0.0) {
      discard;
    }

    // Layer on layer of leaves, pale green outside and cream within, wavy, with a gap here and there, round the stalk,
    // which is white and sends out a rib into the leaves.
    vec3 up = vec3(0.0, ${Math.cos(je).toFixed(4)}, ${(-Math.sin(je)).toFixed(4)});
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
    float cut = 1.0 - smoothstep(0.012, 0.016, dot(vLocal - HEAD, vec3(0.0, ${Math.cos(je).toFixed(4)}, ${(-Math.sin(je)).toFixed(4)})) + HEAD.y);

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
`;var Ve={bites:Ra.map(([t,e,n])=>[t,e,n]),create(t,e){let{gl:n}=t,o=null,a=st(t,e,{twoSided:!0,skin:i1,coat:!0,samplers:{uLeaf:10},bind(){n.activeTexture(n.TEXTURE10),n.bindTexture(n.TEXTURE_2D,o)}}),{draw:c,gpu:r,scale:h}=a,s=[1,1,1],l=0;return a.skeleton([[1,0,[0,0,0]],[2,1,[0,0,0]]]),a.scale=(i,u,m)=>{s.splice(0,3,i,u,m),h(i,u,m)},a.gpu=()=>{r(),o=Ba(t)},a.bite=(i,u=0)=>{l=i,a.material(15,{color:[i,Math.cos(u),Math.sin(u)]}),a.pose(2,0,u,0)},a.draw=i=>{if(i==="shadow"&&l>0){let u=l/io;h(s[0]*(1-.3*u),s[1]*(1-.66*u),s[2]*(1-.3*u)),c(i),h(...s)}else c(i)},a.bite(0),a},dress(t,e){let n=e?.9:1;t.material(0,{color:[n,n,n],roughness:.36}),t.material(1,{color:[n,n,n],roughness:.45}),t.material(2,{color:[n,n,n],roughness:.42}),t.material(3,{color:[.62*n,.72*n,.36*n],roughness:.6})}};var Nt=qo(1,22,14);var m0=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],f0=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],ht=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],ft=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],_0=t=>f0(t,1/(Math.hypot(...t)||1)),e0=(t,e,n)=>[t[0]+(e[0]-t[0])*n,t[1]+(e[1]-t[1])*n,t[2]+(e[2]-t[2])*n],$e=t=>[-t[0],t[1],t[2]],Bt=t=>Math.min(1,Math.max(0,t)),B=(t,e,n)=>{let o=Bt((n-t)/(e-t));return o*o*(3-2*o)};var Ye=1.8;function Xe([t,e,n],o,a){let c=[o-t*t*o,-e*t*o,-n*t*o],r=Math.hypot(...c),[h,s,l]=c.map(v=>v/r),i=[(e*l-n*s)*o,(n*h-t*l)*o,(t*s-e*h)*o],u=Math.cos(a),m=Math.sin(a);return[[t,e,n],[h*u+i[0]*m,s*u+i[1]*m,l*u+i[2]*m],[i[0]*u-h*m,i[1]*u-s*m,i[2]*u-l*m]]}var y0={length:1.7,beam:.55,sheer:.22,rise:.11,keel:-.24,rocker:.25,thickness:.025,floor:-.143},E0={seat:.5,oarlocks:.8,near:1.25,cabbage:.12,cargo:1,high:.2,lift:.09};function Jo(t){return y0.beam*Math.max(0,1-Math.abs(t)**2.4)**.62}var Qe=(t,e)=>Math.sin((t/e-.5)*Math.PI);function zo(t,e,n){let{length:o,sheer:a,rise:c,keel:r,rocker:h}=y0,s=Math.max(0,Jo(t)-n),l=a+c*t*t,i=r*(1-h*t*t)+n;return[o*t,l-(l-i)*Math.sin(e)**1.5,s*Math.cos(e)]}function l1(t){return Math.max(0,Jo(t/y0.length)-y0.thickness)}function Ze(t,e){let n=E0.oarlocks/y0.length;return[e*E0.oarlocks,y0.sheer+y0.rise*n*n+E0.lift,t*(Jo(n)-y0.thickness/2)]}function Oa(t,e){let{sheer:n,rise:o,keel:a,rocker:c,thickness:r}=y0,h=n+o*t*t,s=(h-e)/(h-a*(1-c*t*t)-r);return s>=1?0:Math.max(0,Jo(t)-r)*Math.cos(Math.asin(Math.max(0,s)**(1/1.5)))}function h1(){let t=ve(),e=40,n=[];for(let o=0;o<=e;o++){let a=-1.45+2.9*o/e,c=Oa(a/y0.length,y0.floor)*.97,r=y0.floor,h=y0.floor-.012;n.push([t.vertex([a,r,c],[0,1,0]),t.vertex([a,r,-c],[0,1,0]),t.vertex([a,r,c],[0,0,1]),t.vertex([a,h,c],[0,0,1]),t.vertex([a,r,-c],[0,0,-1]),t.vertex([a,h,-c],[0,0,-1])])}for(let o=0;o<e;o++){let[a,c]=[n[o],n[o+1]];t.quad(a[0],c[0],c[1],a[1],[0,1,0]),t.quad(a[2],c[2],c[3],a[3],[0,0,1]),t.quad(a[4],c[4],c[5],a[5],[0,0,-1])}return t.geometry()}function ve(){let t=[],e=[],n=[];return{vertex(o,a){return t.push(o[0],o[1],o[2]),e.push(a[0],a[1],a[2]),t.length/3-1},quad(o,a,c,r,h){let s=M=>[t[M*3],t[M*3+1],t[M*3+2]],[l,i,u]=[s(o),s(a),s(c)],m=[i[0]-l[0],i[1]-l[1],i[2]-l[2]],v=[u[0]-l[0],u[1]-l[1],u[2]-l[2]],g=[m[1]*v[2]-m[2]*v[1],m[2]*v[0]-m[0]*v[2],m[0]*v[1]-m[1]*v[0]];g[0]*h[0]+g[1]*h[1]+g[2]*h[2]>=0?n.push(o,a,c,o,c,r):n.push(o,c,a,o,r,c)},geometry(){return{positions:new Float32Array(t),normals:new Float32Array(e),indices:t.length/3>65535?new Uint32Array(n):new Uint16Array(n),extra:null}}}}function Pa(t,e){let a=ve(),c=[],r=.001;for(let h=0;h<=56;h++){let s=Qe(h,56),l=[];for(let i=0;i<=18;i++){let u=Math.PI*i/18,m=zo(s,u,t),v=zo(Math.min(1,s+r),u,t).map((R,C)=>R-zo(Math.max(-1,s-r),u,t)[C]),g=zo(s,Math.min(Math.PI,u+r),t).map((R,C)=>R-zo(s,Math.max(0,u-r),t)[C]),M=[g[1]*v[2]-g[2]*v[1],g[2]*v[0]-g[0]*v[2],g[0]*v[1]-g[1]*v[0]],A=(y0.sheer+y0.keel)/2,T=[0,m[1]-A,m[2]],k=Math.hypot(...M)||1;M=M.map(R=>R/k),M[1]*T[1]+M[2]*T[2]<0===e&&(M=M.map(R=>-R)),l.push({index:a.vertex(m,M),n:M})}c.push(l)}for(let h=0;h<56;h++)for(let s=0;s<18;s++){let l=c[h][s],i=l.n;a.quad(l.index,c[h+1][s].index,c[h+1][s+1].index,c[h][s+1].index,i)}return a.geometry()}function f1(){let e=ve();return[0,Math.PI].forEach(n=>{let o=null;for(let a=0;a<=56;a++){let c=Qe(a,56),r=e.vertex(zo(c,n,0),[0,1,0]),h=e.vertex(zo(c,n,y0.thickness),[0,1,0]);o&&e.quad(o[0],r,h,o[1],[0,1,0]),o=[r,h]}}),e.geometry()}function u1(t){let{length:e,beam:n,sheer:o,rise:a,thickness:c}=y0,r=ve(),h=24,s=l1(1.5),l=m=>e*(1-((Math.abs(m)+c)/n)**(1/.62))**(1/2.4),i=m=>o+a*(m/e)**2-.003,u=null;for(let m=0;m<=h;m++){let v=-1+2*m/h,g=l(v*s),M=Math.min(g,1.6-.1*v*v),A=[-t,0,0],T=[r.vertex([t*g,i(g),v*s],[0,1,0]),r.vertex([t*M,i(M),v*s],[0,1,0]),r.vertex([t*M,i(M),v*s],A),r.vertex([t*M,i(M)-.024,v*s],A)];u&&(r.quad(u[0],T[0],T[1],u[1],[0,1,0]),r.quad(u[2],T[2],T[3],u[3],A)),u=T}return r.geometry()}var hs={mesh(){let{length:t,sheer:e,rise:n,keel:o,rocker:a}=y0,c=l=>{let i=[];for(let u=0;u<=48;u++){let m=Qe(u,48);i.push([t*m,e+n*m*m+.012,l*(Jo(m)+.008)])}return St(i,i.map(()=>.016),8)},r=l=>{let i=Oa((Math.abs(l)+.11)/t,y0.floor+E0.high-.032);return[Hn(.11,.016,i,.008,2),{at:[l,y0.floor+E0.high-.016,0]},[0,6]]},h=[[Pa(0,!0),{},[0,0]],[Pa(y0.thickness,!1),{},[0,1]],[f1(),{},[0,3]],[c(1),{},[0,3]],[c(-1),{},[0,3]],[h1(),{},[0,2]],r(E0.seat),r(-E0.seat)];[-1,1].forEach(l=>{let i=o*(1-a)-.03,u=e+n+.055;h.push([u1(l),{},[0,3]],[Hn(.03,(u-i)/2,.02,.009,2),{at:[l*(t+.012),(u+i)/2,0]},[0,5]])});let s=[];for(let l=0;l<=16;l++){let i=-1+2*l/16;s.push([t*i,o*(1-a*i*i)-.01,0])}return h.push([St(s,s.map(()=>.02),6),{},[0,3]]),[-1,1].forEach(l=>[-1,1].forEach(i=>{let[u,m,v]=Ze(i,l);h.push([St([[u,m-E0.lift,v],[u,m-.036,v]],[.012,.01],6),{},[0,4]],[ra(.036,.006,20,6),{at:[u,m,v],turn:[Math.PI/2,0,0]},[0,4]])})),qt(h)},lid(){let e=ve(),n=null;for(let o=0;o<=56;o++){let a=Qe(o,56),c=y0.sheer+y0.rise*a*a-.012,r=Math.max(0,Jo(a)-y0.thickness),h=e.vertex([y0.length*a,c,r],[0,1,0]),s=e.vertex([y0.length*a,c,-r],[0,1,0]);n&&e.quad(n[0],h,s,n[1],[0,1,0]),n=[h,s]}return qt([[e.geometry(),{},[0,0]]])}},Qt={grip:-.4,blade:1.45,middle:.615,mesh(){return qt([[St([[0,0,-.47],[0,0,-.33]],[.019,.019],12),{},[0,1]],[St([[0,0,-.33],[0,0,.45],[0,0,1.24]],[.022,.024,.019],12),{},[0,0]],[St([[0,0,-.06],[0,0,.09]],[.028,.028],12),{},[0,1]],[Nt,{at:[0,0,Qt.blade],scale:[.01,.078,.25]},[0,0]]])}},fs={joints:{tail:[0,0,-.07,0,1,0]},mesh(){let e=[[yo([[0,-.085],[.012,-.075],[.026,-.045],[.032,-.005],[.028,.035],[.017,.065],[0,.085]],18,1.2),{scale:[.72,1,1],turn:[Math.PI/2,0,0]},[0,0]],[Nt,{at:[0,-.011,.004],scale:[.02,.02,.064]},[0,1]],[Nt,{at:[0,.017,-.098],scale:[.004,.028,.017],turn:[.65,0,0]},[1,2]],[Nt,{at:[0,-.017,-.098],scale:[.004,.028,.017],turn:[-.65,0,0]},[1,2]],[Nt,{at:[0,.031,-.004],scale:[.003,.016,.03],turn:[-.35,0,0]},[0,2]]];return[1,-1].forEach(n=>{e.push([Nt,{at:[.021*n,-.012,.028],scale:[.013,.003,.016],turn:[0,0,.5*n]},[0,2]],[Nt,{at:[.0175*n,.007,.052],scale:.0058},[0,3]])}),qt(e)}};function _a(){let n=[0,.012,0],o=[0,1,0],a=[];for(let i=0;i<=30;i++){let u=.275+i/30*(2*Math.PI-.55),m=Math.sin(u),v=Math.cos(u);n.push(m*.86,.008,v*.86,m,.05,v),o.push(0,1,0,-m*.35,.94,-v*.35)}for(let i=0;i<30;i++){let u=1+i*2,m=u+2;a.push(0,u,m,u,u+1,m,m,u+1,m+1)}let c={positions:new Float32Array(n),normals:new Float32Array(o),indices:new Uint16Array(a)},r=bo(.42,.13,-.45,-.25,0,4,3).sheet,h=bo(.34,.11,-.5,-.25,0,4,3).sheet,s=[.12,.03,-.16],l=[[c,{},[0,0]],[Nt,{at:[s[0],.09,s[2]],scale:[.08,.06,.08]},[2,0]]];for(let i=0;i<8;i++)l.push([r,{at:s,turn:[1.05,i/8*2*Math.PI,0]},[1,0]]);for(let i=0;i<6;i++)l.push([h,{at:s,turn:[.5,i/6*2*Math.PI+.4,0]},[1,0]]);return qt(l)}var d1=[0,.25,.5,.75,1],m1=[0,.3,1],jo=24,p1=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aRoot;
layout(location = 4) in vec4 aSkin;
layout(location = 5) in vec4 aFlow;
layout(location = 6) in vec4 aLight;
layout(location = 7) in vec4 aDark;
layout(location = 8) in vec4 aHang;
${aa}
out vec3 vWorld;
out vec3 vNormal;
out vec3 vRun;
out vec3 vAcross;
out vec2 vAt;
flat out vec3 vLight;
flat out vec3 vDark;
flat out vec4 vSeed;
flat out float vWidth;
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
  // How wide it is on the screen where it is widest, in pixels.
  vWidth = aSkin.w * uWide * uScale.x * uProj[1][1] * uViewport.y / gl_Position.w;
}
`,v1=`
in vec3 vWorld;
in vec3 vNormal;
in vec3 vRun;
in vec3 vAcross;
in vec2 vAt;
flat in vec3 vLight;
flat in vec3 vDark;
flat in vec4 vSeed;
flat in float vWidth;
uniform vec3 uTint;
uniform float uFlash;
uniform float uGlow;
uniform vec3 uRim;
uniform float uDim;
uniform float uHard;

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

  // (uHard is 1 where the target has no samples to dither the edges with: a pixel is hair there, or it is not.)
  if (alpha < mix(0.12, 0.4, uHard)) {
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
  vec3 albedo = exp(mix(log(vDark), log(vLight), tone));

  // From afar a pixel sees many hairs, and a wisp no wider than a pixel cannot show its own bands: it would be a speck.
  // The finer it is, the nearer it comes to what it is on the whole.
  float whole = clamp(0.95 * vSeed.z, 0.0, 1.0);

  albedo = mix(mix(vDark, vLight, whole), albedo, clamp(vWidth * 0.4 - 0.2, 0.0, 1.0)) * uDim;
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
  writeColor(mix(uFog.rgb, color, exp(-uFog.w * length(uCamera.xyz - vWorld))), mix(alpha, 1.0, uHard));
}
`;function qa(t){let e=t.flatMap(o=>[-1,o,0,1,o,0]),n=t.slice(1).flatMap((o,a)=>[0,1,2,1,3,2].map(c=>a*2+c));return{positions:new Float32Array(e),normals:new Float32Array(e.length),indices:new Uint16Array(n),extra:null}}function x1(t){let e=t;return()=>{e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}var g1=(t,e)=>{let n=Math.round(t.extra[e*4]);return{bones:n,bone:t.extra[e*4+2]>.5?n>>4:n&15,weight:t.extra[e*4+2],material:Math.round(t.extra[e*4+1])&15}},Na=(t,e)=>{let n=ns(e,t.map(o=>Math.min(.94,o/2.6)));return t.map((o,a)=>o*n[a])};function w1(t,e,n){let[o,a,c]=[e[n]*3,e[n+1]*3,e[n+2]*3],r=[t[a]-t[o],t[a+1]-t[o+1],t[a+2]-t[o+2]],h=[t[c]-t[o],t[c+1]-t[o+1],t[c+2]-t[o+2]];return Math.hypot(r[1]*h[2]-r[2]*h[1],r[2]*h[0]-r[0]*h[2],r[0]*h[1]-r[1]*h[0])/2}function*Vo(t,e,n,o=1,a=0){let c=x1(o),{positions:r,normals:h,indices:s,dense:l,open:i}=t,u=s.length/3,m=new Float64Array(u+1);for(let w=0;w<u;w++){let I=l[s[w*3]]+l[s[w*3+1]]+l[s[w*3+2]];m[w+1]=m[w]+(I>0?w1(r,s,w*3)*I:0)}let v=new Uint32Array(n);for(let w=0,I=0;w<n;w++){let F=(w+c())/n*m[u];for(;I<u-1&&m[I+1]<F;)I+=1;v[w]=I}for(let w=n-1;w>0;w--){let I=Math.floor(c()*(w+1)),F=v[w];v[w]=v[I],v[I]=F}let g=w=>{let I=v[w]*3;for(let F=0;F<8;F++){let G=us(w,o+101*(F+1)),K=Math.sqrt(G(1)),z=[1-K,K*(1-G(2)),K*G(2)],$=p0=>[0,1,2].map(Y=>p0[s[I]*3+Y]*z[0]+p0[s[I+1]*3+Y]*z[1]+p0[s[I+2]*3+Y]*z[2]),q=$(r),o0=$(h),Z=Math.hypot(...o0)||1,O=o0.map(p0=>p0/Z),{bones:N,bone:J,weight:Q,material:c0}=g1(t,s[I+(z[0]>z[1]&&z[0]>z[2]?0:z[1]>z[2]?1:2)]),i0=e(q,O,J,c0);if(i0){if(i){let p0=z[0]*i[s[I]]+z[1]*i[s[I+1]]+z[2]*i[s[I+2]];i0.light=Na(i0.light,p0),i0.dark=Na(i0.dark,p0)}return{place:q,out:O,s:i0,bones:N,weight:Q,under:G(3)<i0.under}}}return null},M=[];for(let w=0;w<n;w+=12)M.push(g(w)),w%768===0&&(yield);let A=M.filter(w=>w).map(({place:w,out:I,s:F})=>({place:w,out:I,length:F.length*(.85+.35*c()),flow:M1(F.flow,I,(c()-.5)*2*F.stray),tone:c(),rise:.6+.8*c(),curl:c()-.5,plain:F.plain})),T=A.filter((w,I)=>I%5===0&&!w.plain).map(({...w})=>w);for(let w=0;w<A.length;w++){let I=A[w];if(!I.plain&&us(w,o+1)(0)<.7){let F=1/0;for(let G of T){let K=Ha(G.place,I.place,I.flow);K<F&&(F=K,I.tone=G.tone)}}w%64===0&&(yield)}let k=.04,R=[0,1,2].map(w=>A.reduce((I,F)=>Math.min(I,F.place[w]),1/0)-k),C=[0,1,2].map(w=>Math.floor((A.reduce((I,F)=>Math.max(I,F.place[w]),-1/0)-R[w])/k)+2),_=w=>w.map((I,F)=>Math.min(C[F]-2,Math.max(1,Math.floor((I-R[F])/k)))),S=new Int32Array(C[0]*C[1]*C[2]).fill(-1),P=new Int32Array(A.length);A.forEach(({place:w},I)=>{let[F,G,K]=_(w),z=F+C[0]*(G+C[1]*K);P[I]=S[z],S[z]=I});let H=new Float32Array(n*jo);function b(w){let I=w%12?g(w):M[w/12];if(!I)return;let{place:F,out:G,s:K,bones:z,weight:$,under:q}=I,[o0,Z,O]=_(F),{flow:N}=K,J=null,Q=1/0,c0=1/0;for(let G0=0;G0<27;G0++){let nt=o0+G0%3-1+C[0]*(Z+Math.floor(G0/3)%3-1+C[1]*(O+Math.floor(G0/9)-1));for(let d0=S[nt];d0>=0;d0=P[d0]){let dt=A[d0],ct=Ha(dt.place,F,N);ct<c0&&dt.out[0]*G[0]+dt.out[1]*G[1]+dt.out[2]*G[2]>.5&&(c0=Math.max(ct,Q),ct<Q&&(c0=Q,Q=ct,J=dt))}}let i0=Math.min(.92,Math.max(.08,K.mean)),p0=us(w,o),Y=K.length*(.8+.4*p0(1)),L0=N,{light:T0,dark:B0,lift:k0}=K,A0=K.width*(.75+.5*p0(2)),j0=p0(3),rt=.3*(p0(4)-.5);if(J){let G0=K.clump*Math.min(1,Math.max(0,1.8-Q/Y)),nt=Math.min(1,Math.max(0,(Q/Math.max(c0,1e-6)-.45)/.55));L0=Rt(N.map((ct,ae)=>ct+((J.place[ae]+J.flow[ae]*J.length-F[ae])/Y-ct)*G0),G);let d0=K.plain?.45:.8;j0=j0<d0?J.tone:(j0-d0)/(1-d0),k0*=J.rise*(1-.35*nt),rt+=.35*J.curl;let dt=1-K.clump*.95*nt*nt;T0=T0.map(ct=>ct*dt),B0=B0.map(ct=>ct*dt)}let $t=j0**(1/i0-1);if(q){let G0=T0.map((nt,d0)=>(K.plain?.93:.62)*B0[d0]**(1-i0)*nt**i0);T0=G0,B0=G0,Y*=.72,k0*=.5,A0*=1.35,$t=1}else K.plain&&(T0=T0.map((G0,nt)=>B0[nt]**(1-$t)*G0**$t),B0=T0),p0(5)<.07&&(Y*=1.3,k0*=1.7,A0*=.55);H.set([...F,Y,...G,A0,...L0,p0(6),...T0,z,...B0,$,k0*(.8+.4*p0(7)),K.hang,rt,Math.round($t*63)*64+Math.round(i0*63)+Math.min(.98,K.deep)],w*jo)}let E={data:H,count:n,grown:0,grow(w){for(;E.grown<w;E.grown++)b(E.grown)}};for(;E.grown<Math.min(n,a);)E.grow(Math.min(n,a,E.grown+64)),yield;return E}function Ha(t,e,n){let[o,a,c]=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],r=o*n[0]+a*n[1]+c*n[2];return Math.sqrt(Math.max(0,o*o+a*a+c*c-.86*r*r))}function us(t,e){return n=>{let o=Math.imul(t*8+n+e*65537,2654435761);return o=Math.imul(o^o>>>15,2246822519),o=Math.imul(o^o>>>13,3266489917),((o^o>>>16)>>>0)/4294967296}}function M1(t,e,n){let o=Math.cos(n),a=Math.sin(n),c=[t[0]*o+(e[1]*t[2]-e[2]*t[1])*a,t[1]*o+(e[2]*t[0]-e[0]*t[2])*a,t[2]*o+(e[0]*t[1]-e[1]*t[0])*a];return Rt(c,e)}function Rt(t,e){let n=t[0]*e[0]+t[1]*e[1]+t[2]*e[2],o=[t[0]-n*e[0],t[1]-n*e[1],t[2]-n*e[2]],a=Math.hypot(...o);return a>1e-4?o.map(c=>c/a):[0,-1,0]}var To=.16;function $o(t,e,n=e.count){let{gl:o}=t,a=null,c=1,r=!1;function h(s){let l=e.grown;l<s&&(e.grow(r?Math.min(s,l+800):s),o.bindBuffer(o.ARRAY_BUFFER,a.buffer),o.bufferSubData(o.ARRAY_BUFFER,l*jo*4,e.data,l*jo,(e.grown-l)*jo),e.grown<s&&t.redraw())}return{dim(s){c=s},gpu(){let s=Dt(o,o.ARRAY_BUFFER,e.data),l={buffer:s,stride:jo*4,attributes:[3,4,5,6,7,8].map((i,u)=>({location:i,size:4,offset:u*16}))};a={buffer:s,near:lt(o,qa(d1),l),far:lt(o,qa(m1),l),program:t.program({vertex:p1,fragment:v1})}},draw(s,{place:l,scale:i,tilt:u,matrices:m,tint:v,flash:g,glow:M,rim:A}){let{program:T,uniforms:k}=a.program.color,{eye:R,projection:C}=t.camera,_=t.renderHeight*.5*C[5]*i[0]/Math.max(.1,Math.hypot(R[0]-l[0],R[1]-l[1],R[2]-l[2])),S=s==="reflection",P=Math.min(1,Math.max(To,_/850))*(S?.34:1),H=Math.min(e.count,Math.ceil(n*P));h(H),r=r||s==="color";let b=Math.min(H,e.grown),E=_<150||S;o.useProgram(T),o.uniform4fv(k.uPlace,l),o.uniform4fv(k.uScale,i),o.uniform2fv(k.uTilt,u),o.uniform4fv(k.uBones,m),o.uniform3fv(k.uTint,v),o.uniform1f(k.uFlash,g),o.uniform1f(k.uGlow,M),o.uniform3fv(k.uRim,A),o.uniform1f(k.uDim,c),o.uniform1f(k.uHard,S?1:0),o.uniform1f(k.uWide,Math.sqrt(n/b)*(E?1.08:1)),o.disable(o.CULL_FACE),o.enable(o.SAMPLE_ALPHA_TO_COVERAGE),xt(o,E?a.far:a.near,b),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.enable(o.CULL_FACE)}}}var Co=.38,zt=[Math.sin(Co),-Math.cos(Co),0],Ht=[Math.cos(Co),Math.sin(Co),0],Zt=[.185,1.415,-.01],lo=m0(Zt,f0(zt,.29)),Yo=m0(lo,f0(zt,.255)),Xo=[0,1.657,0],Qo=[[1,0,[0,.95,0]],[2,1,[0,1.06,-.01],.06],[3,2,[0,1.5,-.005],.035],[4,2,Zt,.05],[5,4,lo,.03],[6,2,$e(Zt),.05],[7,6,$e(lo),.03],[8,1,[.092,.92,0],.05],[9,8,[.098,.49,.012],.035],[10,1,[-.092,.92,0],.05],[11,10,[-.098,.49,.012],.035],[12,9,[.1,.09,-.005],.02],[13,11,[-.1,.09,-.005],.02],[14,5,Yo,.015],[15,7,$e(Yo),.015]],tn=(t,e)=>{let n=ft(e,t);return[Math.atan2(n[2],e[2]),-Math.asin(Math.max(-1,Math.min(1,t[2]))),Math.atan2(t[1],t[0])]};var Ga=t=>(e,n,o)=>m0(t,m0(f0(zt,e),[Ht[0]*o,Ht[1]*o,n])),g2=Ga(lo),w2=Ga(Yo),y1=[0,0,1],M2=tn(Ht,y1);var q2=2*Math.PI;var N2=yo([[0,0],[.0088,0],[.0092,.0012],[.0082,.0026],[.0062,.002],[.0045,.0024],[0,.0029]],20,.5);var K2=2*Math.PI;var ds={at:t=>m0(Xo,[.0318*t,0,.0655]),radius:.0121,axis:t=>_0([.03*t,-.03,1]),slant:.04},an={outer:.0142,inner:.0152,upper:.0036,lower:.0043,rows:[[-4e-4,1e-4,10],[3e-4,9e-4,10],[.0011,.0014,10],[.0011,.0014,11],[.0026,.0016,11],[.0043,.0014,11],[.0062,.0012,11],[.0082,.001,11]],laid:[[0],[0],[0],[0],[.3,2e-4],[.75,1e-4],[1,1e-4],[1,-.0012]]};var Va=([t,e,n])=>{let o=t/.0245;if(n<.074||o>=1)return 0;let a=-.0645+(.0082-.002*Math.exp(-((t/.0035)**2)))*(1-o*o),c=-.0648-.0092*(1-o*o);return B(9e-4,-9e-4,Math.max(e-a,c-e))},E1=([t,e,n],o)=>{let a=-.034-.03*B(.018,.074,n)+.05*B(.022,.012,n),c=-.08-.046*B(-.02,.04,n),r=n>.074?B(.017,.0215,t)+B(-.0755,-.0795,e)+.8*B(.0065,.003,t)*B(-.0735,-.076,e):1;return B(.004,-.004,e-a+o*.006)*B(-.006,.006,e-c+o*.007)*B(-.008,.002,n+o*.004)*Math.min(1,r)*(1-Va([t,e,n]))},A1=([t,e,n],o)=>n<.072?0:B(.0015,-.0015,e+.0462+.34*t+o*.002)*B(-.067,-.0635,e+.1*t)*B(.034,.029,t)*(1-.9*Va([t,e,n])),F1=([t,e,n],o)=>B(-.074,-.066,e+.35*Math.max(0,t-.03)+o*.004)*B(.03,.022,n-.28*Math.max(0,e-.012)+o*.004)*Math.max(B(-.012,-.022,n),B(-.008,.002,e+o*.003))*B(.085,.07,e),k1=([t,e,n])=>{let o=(t-.011)/.037,a=.0172+.0056*Math.sin(Math.PI*Math.min(1,Math.max(0,o)*.78))-.0035*B(.62,1,o);return n<.04?0:B(-.04,.05,o)*B(1.03,.9,o)*Math.exp(-(((e-a)/(.0038-.0018*Bt(o)))**4))},z1=t=>[Math.abs(t[0]),t[1]-Xo[1],t[2]-Xo[2]],T1=t=>z0(t[0]*150,t[1]*150,t[2]*150);var C1=[[.26,.15,.09],[.075,.045,.03],.45],I1=[[.5,.42,.35],[.22,.18,.145],.5];function $a(t,e,n,o){if(n===5||n===7){let k=[n===5?zt[0]:-zt[0],zt[1],0],R=[n===5?Ht[0]:-Ht[0],Ht[1],0],C=B(-.5,.35,ht(e,R));return C>.1&&t[1]<1.12&&t[1]>.915?{density:.05*C,under:0,length:.013,width:3e-4,lift:.22,hang:.05,stray:.6,clump:.1,flow:Rt(m0(k,f0([0,0,-1],.5)),e),light:[.42,.25,.13],dark:[.16,.085,.045],mean:.5,plain:!0,deep:.9,skin:[1,1,1,0]}:null}if(n!==3||o!==0&&o!==11)return null;let a=t[0]<0?-1:1,c=z1(t),[r,h,s]=c,l=T1(t),i=z0(t[0]*45,t[1]*45+9,t[2]*45),u=(k,R)=>{let[C,_,S]=z0(t[0]*1300+11,t[1]*1300,t[2]*1300)+.25*i>.42-R?I1:C1;return{under:.25,hang:.12,stray:.35,clump:.3,deep:.55,plain:!0,light:C,dark:_,mean:S,skin:[1,1,1,0],...k,flow:Rt(k.flow,e)}};if(o===11){let[k,R,C]=Xe(ds.axis(a),a,ds.slant),_=m0(t,f0(ds.at(a),-1)),[S,P,H]=[R,C,k].map(w=>ht(_,w)),b=P>0,E=(b?an.upper:an.lower)*(1-Math.min(1,Math.abs(S)/(S<0?an.inner:an.outer))**1.8);return H>0&&Math.abs(P)-E<.0017&&S>-.0115&&S<.0138?u({density:b?7:2.5,length:b?.0048+.0016*B(0,.01,S):.003,width:2e-4,lift:b?.55:.4,hang:0,clump:0,stray:.12,under:0,deep:1,flow:m0(f0(C,b?1:-1),f0(R,S*45)),light:[.05,.03,.022],dark:[.02,.013,.01]},-1):null}let[m,v,g,M]=[E1(c,l),A1(c,l),F1(c,l),k1(c)],A=Math.max(m,v,g,M);if(A<.12)return null;if(M===A){let k=(r-.011)/.037;return u({density:2.6*M,length:.0105-.002*Bt(k),width:55e-5,lift:.2,hang:.03,clump:.15,stray:.3,under:.1,deep:.85,flow:e0([.75*a,.65,0],[a,.35-.9*Bt(k),-.3],B(0,.4,k))},.06)}if(v===A)return u({density:2*v,length:.0115+.003*B(.01,.025,r),width:8e-4,lift:.22,flow:[a*(.25+32*r),-1,0]},.14);if(m>=g){let k=B(.035,.012,r)*B(-.07,-.09,h),R=B(-.045,-.02,h);return u({density:1.5*m,length:(.0125+.006*k)*(1-.45*R)*(.65+.35*B(.3,.9,m)),width:9e-4,lift:.36-.1*R,hang:.16,clump:.3,stray:.6,flow:e0([.12*a+.35*i,-1,.28+.25*k],[.08*a+.3*i,-.35,.95],B(-.25,-.85,e[1]))},.12+.24*k+.16*R)}let T=B(-.03,-.06,h);return u({density:g,length:.021-.008*T-.008*B(-.005,.02,s),width:.001,lift:.16,hang:.06,clump:.35,stray:.3,flow:e0([0,-1,-.42],[0,-.75,-.85],B(-.02,.02,s))},.08+.2*B(-.02,.01,s))}var rn=`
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
`,Zo=`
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
`;var cn=t=>`vec3(${t.map(e=>e.toFixed(4)).join(", ")})`,Ya=`${Zo}
const vec3 EYES = ${cn(Xo)};
const vec3 ARM = ${cn(zt)};
const vec3 OUT = ${cn(Ht)};
const vec3 SHOULDER = ${cn(Zt)};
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
`;var Xa=24e3;var Jt={skeleton:Qo,hips:.93,arm:{shoulder:Zt,elbow:lo,wrist:Yo,along:zt,out:Co,grip:.075},coat:t=>Vo(t,$a,Xa,5,Xa*To),create(t,e,n){let o=$o(t,n),a=st(t,e,{skin:Ya,coat:!0,hair:o});return a.skeleton(Qo),a.hair=o,a},dress(t,e,n=[.44,.09,.02]){let o=e?.88:1,a=h=>h.map(s=>s*o),c=a([1,.46,.262]),r=(h,s,l,i={})=>t.material(h,{color:a(s),roughness:l,...i});t.hair.dim(o),[0,11,12].forEach(h=>t.material(h,{color:c,roughness:.52})),t.material(10,{color:c,roughness:.4}),t.material(13,{color:[c[0]*1.05,c[1]*1.15,c[2]*1.2],roughness:.3}),r(1,n,.95,{sheen:.35}),r(2,[1,1,1],.9,{sheen:.12}),r(3,[1,1,1],.4,{glow:e?.06:0}),r(4,[1.35,.8,.29],.62,{sheen:.1}),r(5,[.075,.035,.025],.75,{sheen:.2}),r(6,[.15,.072,.036],.5),r(7,[.03,.027,.025],.8),r(8,[.75,.52,.25],.35,{metalness:1}),r(9,[1,.86,.66],.9,{sheen:.2}),r(14,[.42,.27,.13],.8),r(15,[.3,.2,.12],.35)}};var Ih=2*Math.PI,ms=9e4,vs=[0,.795,.555],ho=1.36,fo=[Math.cos(.22),Math.sin(.22)],xs=([t,e,n])=>[t,e*fo[0]-n*fo[1],e*fo[1]+n*fo[0]],Za=([t,e,n])=>[t,e*fo[0]+n*fo[1],n*fo[0]-e*fo[1]],gs=(t,e,n)=>m0(vs,f0(xs([t,e,n]),ho)),L1=([t,e,n])=>f0(Za([t,e-vs[1],n-vs[2]]),1/ho),ps={at:t=>gs(.0425*t,.0015,0),radius:.0141*ho,axis:t=>_0([.86*t,.05,.5]),slant:.34},ln={outer:.0088*ho,inner:.0112*ho,upper:.0043*ho,lower:.0041*ho,rows:[[-2e-4,1e-4,10],[6e-4,.0012,10],[.0022,.002,10],[.0022,.002,11],[.0042,.0022,11],[.0072,.0016,11],[.0098,8e-4,11],[.0122,4e-4,11],[.0146,4e-4,11],[.0172,-.003,11]]},B1=[[1,[.93,.33,-.13],[.3,-.12,.94]],[-1,[.78,.07,.5],[-.35,-.02,.92]]].map(([t,e,n])=>{let o=_0(e),a=Rt(_0(n),o);return{side:t,at:[.045,.012,-.044],out:o,open:a,wide:ft(a,o)}}),R1=[[.0058,-.0292,.1412],[.0098,-.0246,.1405],[.0146,-.0222,.1366],[.0172,-.0196,.13]],P1=[[-.0425,.043],[-.0482,.053],[-.0512,.068],[-.0524,.086],[-.0522,.104],[-.0508,.12],[-.0498,.142]],te=[[1,0,[0,.55,0]],[2,1,[0,.6,.31],.08],[3,2,[0,.775,.415],.05],[4,3,gs(0,-.046,-.04),.012],[5,1,[.078,.46,.255],.06],[6,5,[.07,.212,.24],.025],[7,1,[-.078,.46,.255],.06],[8,7,[-.07,.212,.24],.025],[9,1,[.085,.63,-.265],.045],[10,9,[.093,.425,-.205],.05],[13,10,[.078,.262,-.34],.025],[11,1,[-.085,.63,-.265],.045],[12,11,[-.093,.425,-.205],.05],[14,12,[-.078,.262,-.34],.025],[15,1,[0,.69,-.385],.03]];var O1=(t,e,n)=>[0,1,2].map(o=>t[o]**(1-n)*e[o]**n),xe=[[3.1,2.3,1.45],[2.35,1.68,1.03],.6],ge=[[2.2,1.3,.66],[.8,.45,.2],.5],_1=[[.62,.34,.17],[.2,.105,.05],.45],q1=[.98,.55,.42],oe=(t,e,n)=>[e0(t[0],e[0],n*n),e0(t[1],e[1],Math.min(1,1.5*n)),t[2]+(e[2]-t[2])*n],N1=[[.285,.675,.03,.03,.55],[.36,.7,.09,.1,.42],[-.06,.755,.17,.06,.62],[.12,.69,.13,.04,.4],[.04,.64,.17,.05,.22],[-.27,.735,.1,.045,.42],[-.41,.625,.045,.075,.5],[-.375,.5,.03,.12,.4],[.2,.345,.022,.045,.5],[.02,.385,.075,.022,.28],[.06,.29,.06,.02,.3]];function H1(t,e){return Bt(N1.reduce((n,[o,a,c,r,h])=>n+h*Math.exp(-(((e-o)/c)**2)-((t-a)/r)**2),0)*(.9+.3*z0(e*34+5,t*20,2)+.4*z0(e*150,t*60,4)))}var Qa=(t,e)=>e.slice(1).reduce((n,o,a)=>{let c=e[a],r=o.map((s,l)=>s-c[l]),h=Bt(r.reduce((s,l,i)=>s+l*(t[i]-c[i]),0)/r.reduce((s,l)=>s+l*l,0));return Math.min(n,Math.hypot(...r.map((s,l)=>t[l]-c[l]-s*h)))},1/0);function U1(t,e,n,o,a,c){if(a===15){let b=B(-.39,-.47,n);return{density:o[2]<-.75?0:19,under:.2,width:.0012,lift:.17,hang:.22+.14*b,clump:.55,length:.066+.045*b,flow:[.2*c,-.05-.5*B(.1,-.6,o[1]),-1],paint:oe(xe,oe(ge,_1,.7*B(-.2,-.8,o[1])*(1-b)),.62-.2*b),pink:0,deep:.9,stray:.1,plain:!0}}let r=a>=5&&a<=14,h=a<=8,s=r?B(h?.24:.28,.42,e):1,l=r?B(0,-.6,o[0]*c):0,i=B(-.2,-.75,o[2]),u=!r&&(a===2||n>.3)?1:0,m=Bt((e-.32)/.4),v=B(.7,.98,o[1])*(u?.4:1),g=r?0:B(-.35,-.85,o[1]),M=r?0:B(-.12,-.3,n),A=B(.25,.8,o[2]),T=r?0:B(.425,.385,e+.02*z0(n*30,1,8))*B(.14,.05,n)*B(-.24,-.18,n),k=e0(e0([0,-1,-.28],[0,-.74,-.68],B(.1,.6,m)),[.2*c,-.25,-.97],B(.55,.95,o[1]));u&&(k=e0(e0([0,-.88,-.46],[0,-.7,-.72],B(.3,.9,o[1])),[.1*c,-1,0],A)),k=e0(e0(k,[.1*c,-.5,-.87],g),[0,-1,-.22],T*B(-.95,-.7,o[1])),r&&(k=e0([0,-1,h?-.06:.04],h?[0,-1,-.25]:k,s));let R=r?0:Math.exp(-(((n-.285)/.02)**2)-((e-.668)/.022)**2),C=r&&h?.85*B(.25,.8,o[2])*B(.165,.185,e)*B(.255,.235,e):0,_=r&&!h?.6*i*B(.2,.24,e)*B(.32,.28,e):0,S=r?B(.062,.05,e):0,P=.06+.08*z0(t*c*21,e*21,n*21),H=Math.max(r&&!s?0:H1(e,n)*s,C,_,.35*S)+P*(r?1-.4*s:.6);return{density:5.4+3.4*(1-s)+.8*u+.6*T+9*S,under:.22,width:.001-2e-4*(1-s)+3e-4*T,lift:.07+.03*v+.05*i*(r?s:0)+.08*S+.05*T,hang:.02+.12*g+.12*T,clump:.36-.2*(1-s)+.1*T+.3*R,length:.0085+(.0195+.006*v+.006*M)*s+.013*i*s*(r&&!h?1:0)+.026*T+.006*g+.009*S,flow:k,paint:oe(xe,ge,Bt(H)),pink:.35*l+.25*g+.2*T,deep:.93-.4*R,stray:.09+.08*T+.3*R,plain:!0}}function G1(t,e,n,o,a,c,r,h){let{at:s,out:l,wide:i}=B1[r>0?0:1],u=m0([e,n,o],f0(s,-1)),m=ht(u,l),v=ht(u,i),g=e>.047&&m>.004?B(.004,.018,m):0,M=B(.45,1,Math.hypot((m-.042)/.041,v/.0148));if(h===12)return{density:2.4+8*M,under:0,length:.017,width:6e-4,lift:.16,hang:.02,clump:.45,paint:oe(ge,xe,.4+.6*M),pink:0,deep:.85,stray:.2,lobe:M,flow:xs(l.map((T0,B0)=>(B0?1:r)*(T0-(v>0?.3:-.3)*i[B0]))),plain:!0};if(h===5)return{density:a[1]<-.7?0:26,under:.15,length:.042,width:.0012,lift:.02,hang:.05,clump:.75,flow:[0,-1,.16],paint:oe(xe,ge,.08+.2*B(.62,.57,t[1])),pink:0,deep:.88,stray:.03,plain:!0};let A=h===11,[T,k,R]=Xe(ps.axis(r),r,ps.slant),C=m0(t,f0(ps.at(r),-1)),[_,S,P]=[k,R,T].map(T0=>ht(C,T0)),H=_<0?ln.inner:ln.outer,b=(S>0?ln.upper:ln.lower)*(1-Math.min(1,Math.abs(_)/H)**Ye),E=P>0?Math.hypot(Math.max(0,Math.abs(S)-b),Math.max(0,Math.abs(_)-H)):1,w=B(.03,-.05,o),I=B(.02,.035,e)*B(-.01,-.04,n),F=B(.022,.038,n)*B(-.012,-.035,o)*B(.036,.022,e),G=e0([.35*r,.12,-1],[.15*r,-.5,-.86],I);G=e0(G,S>0?[.4*r,.8,-.6]:[.3*r,-.8,-.5],B(.014,.002,E));let K=Qa([n,o],P1);G=e0(G,[.12*r,o>.09?0:.2,-1],o>.04?B(.012,.004,K):0);let z=.0072+.0055*w+.004*I+.012*F,$=7e-4+2e-4*w,q=13-3*w,o0=.1+.1*F;z*=(.45+.55*B(0,.014,E))*(1-.35*B(.08,.12,o))*(.4+.6*Math.max(B(.002,.013,K),B(.07,.055,o))),g&&(G=e0(G,l.map((T0,B0)=>B0?T0:T0*r),g),z=.0085,$=7e-4,q=12,o0=.12);let Z=o>.03&&(c===4?a[1]>.45:a[1]<-.8),O=E*(1-.35*B(0,-.012,_)-.15*B(0,.006,S)),N=o>.12?Qa([e,n,o],R1):1,J=o>.12&&n<-.027&&n>-.0512&&c===3?Math.max(0,e-.0012-.1*(n+.05)):1,Q=Math.min(N,J+.002),c0=O<(A?.0046:.009)||Z||Q<.0042||o>.045&&K<.0024,i0=o>.042?B(.0026,9e-4,K):0,p0=Math.max(B(.004,.001,O),B(.0058,.0034,Q),i0),Y=Math.max(B(.0036,.002,N),.75*i0),L0=Math.max(B(.015,.003,O),.4*B(.095,.125,o),.9*B(.011,.005,Q));return{density:c0?0:q*(1-.45*L0),under:.26,length:z,width:$,lift:o0,hang:0,clump:.3+.1*w,flow:xs(G),paint:oe(xe,ge,.2+.14*z0(t[0]*40,t[1]*40,t[2]*40)+.12*w),pink:.2+.75*L0,deep:.94,stray:.1,plain:!0,moist:p0,dim:Y}}function W1(t,e,n,o){if(o!==0&&o!==5&&o!==11&&o!==12)return null;let a=t[0]<0?-1:1,c=n===3||n===4,[,r,h]=c?L1(t):t,s=c?G1(t,Math.abs(t[0])/ho,r,h,Za(e),n,a,o):U1(Math.abs(t[0]),t[1],t[2],e,n,a),l=z0(t[0]*15+3,t[1]*15,t[2]*11),i=(.45*z0(t[0]*12+7,t[1]*12,t[2]*12)+.35*z0(t[0]*32,t[1]*32+5,t[2]*32))*B(.01,.028,s.length);s.flow=Rt(s.flow,e),s.flow=Rt(s.flow.map((A,T)=>A+i*(e[(T+1)%3]*s.flow[(T+2)%3]-e[(T+2)%3]*s.flow[(T+1)%3])),e);let u=(3.05/(2.8+2.05*e[1]+.55*e[1]*e[1]))**.6,[m,v,g]=s.paint;s.light=m.map(A=>A*u*(1+.05*l)),s.dark=v.map(A=>A*u*(1+.05*l)),s.mean=g+.05*l,s.lift*=1+.35*l;let M=e0(O1(s.dark,s.light,s.mean).map(A=>A*(.72+.2*B(.03,.012,s.length))),q1,s.pink);if(s.skin=[...M,Math.log(s.light[1]/s.dark[1])],s.moist>0){let A=e0([.78,.4,.27],[.1,.04,.028],s.dim);s.skin=[...e0(M,A,s.moist),s.skin[3]*(1-s.moist)-s.moist]}return o===12&&(s.skin=[...e0([.11,.055,.038],[.95,.56,.42],s.lobe),.4]),s}var K1=`${rn}${Zo}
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
    float ring = 0.5 + 0.5 * cos(vSkin.x * 1963.5 + 2.2 * sin(vSkin.x * 107.0));
    float groove = mix((1.0 - ring) * smoothstep(0.2, 0.55, worn), 0.35, far) * (1.0 - tip);
    float stain = smoothstep(0.46, 0.66, speck * 0.62 + patches * 0.38) * (1.0 - tip);

    colour.rgb *= mix(vec3(1.2, 1.16, 1.08), vec3(1.2, 0.93, 0.58), tip) * (0.72 + 0.5 * patches) * mix(vec3(1.0), vec3(0.45, 0.35, 0.27), groove * 0.75)
      * mix(vec3(1.0), vec3(0.55, 0.42, 0.32), smoothstep(0.45, 1.0, abs(round.y) + 0.35 * (speck - 0.5)) * (0.8 - 0.45 * tip))
      * mix(vec3(1.0), vec3(0.4, 0.29, 0.21), stain * 0.75) * mix(vec3(1.0), vec3(0.36, 0.27, 0.21), min(1.0, vSkin.w) * 0.85) * min(1.0, 0.5 + 16.0 * vSkin.x);
    detailed.x = (ring * (1.2 - 2.3 * vSkin.x) * (1.0 - far) + stain * -0.4) * (1.0 - tip) + speck * 0.3;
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
`;var ut={skeleton:te,feet:{fore:{sole:[.24,.288],under:-.015,flat:.5,push:.45,fold:.8},hind:{sole:[-.33,-.281],under:.03,flat:.5,push:.55,fold:.65}},neck:2,head:3,jaw:4,tail:15,root:te[1][2].slice(1),poll:m0(te[2][2],f0(te[1][2],-1)).slice(1),mouth:m0(gs(0,-.047,.135),f0(te[2][2],-1)).slice(1),coat:(t,e=ms)=>Vo(t,W1,e,9,ms*To),create(t,e,n){let o=$o(t,n,ms),a=st(t,e,{skin:K1,coat:!0,hair:o});return a.skeleton(te),a.hair=o,a},dress(t,e,n=!1){let o=e?.85:1,a=[o,o,o];t.hair.dim(o),[0,5,11,12].forEach(c=>t.material(c,{color:a,roughness:1})),t.material(2,{color:[.62,.36,.15],roughness:.6}),t.material(3,n?{color:[1.5*o,.95*o,.66*o],roughness:1}:{color:a,roughness:.5,glow:e?.12:0}),t.material(4,{color:[1.02*o,.63*o,.35*o],roughness:.42}),t.material(7,{color:[.2,.05,.06],roughness:.6}),t.material(9,{color:[.7,.62,.42],roughness:.4}),t.material(10,{color:[.3*o,.13*o,.1*o],roughness:.5})}};var Mt=(t,e,n)=>Math.min(n,Math.max(e,t)),we=t=>t*t*(3-2*t),mn=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],tr=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],uo=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],hn=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],Io=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],ee=t=>uo(t,1/(Math.hypot(t[0],t[1],t[2])||1));function or([t,e,n],o){let a=Math.cos(o),c=Math.sin(o),r=1-a;return[a+t*t*r,t*e*r-n*c,t*n*r+e*c,e*t*r+n*c,a+e*e*r,e*n*r-t*c,n*t*r-e*c,n*e*r+t*c,a+n*n*r]}function J1(t,e){let n=new Array(9);for(let o=0;o<3;o++)for(let a=0;a<3;a++)n[o*3+a]=t[o*3]*e[a]+t[o*3+1]*e[3+a]+t[o*3+2]*e[6+a];return n}function j1(t,e,n,o){let a=mn(t,e),c=mn(n,o),r=new Array(9);for(let h=0;h<3;h++)for(let s=0;s<3;s++)r[h*3+s]=n[h]*t[s]+o[h]*e[s]+c[h]*a[s];return r}var V1=(t,e)=>{let n=[e[0]-t[3],e[1]-t[7],e[2]-t[11]];return[t[0]*n[0]+t[4]*n[1]+t[8]*n[2],t[1]*n[0]+t[5]*n[1]+t[9]*n[2],t[2]*n[0]+t[6]*n[1]+t[10]*n[2]]},$1=(t,e)=>[t[0]*e[0]+t[4]*e[1]+t[8]*e[2],t[1]*e[0]+t[5]*e[1]+t[9]*e[2],t[2]*e[0]+t[6]*e[1]+t[10]*e[2]],Y1=.03;function sr(t,{parent:e,upper:n,lower:o},a,c,r,h,s=0,l=1){let i=$=>[$[0]*c,$[1],$[2]],u=i(a.shoulder),m=i(a.elbow),v=hn(i(a.wrist),uo(i(a.along),a.grip)),g=Math.hypot(...Io(m,u)),M=Math.hypot(...Io(v,m)),A=ee(Io(m,u)),T=ee(mn(A,[0,0,1])),k=t.bone(e),R=V1(k,r),C=$1(k,h),_=Io(R,u),S=Math.max(1e-4,Y1*l),P=g+M-S,H=Math.max(Math.hypot(..._),Math.abs(g-M)+.001),b=H<P?H:P+S*(1-Math.exp((P-H)/S)),E=ee(_),w=Io(C,uo(E,tr(C,E)));Math.hypot(...w)<1e-6&&(w=Io([0,-1,0],uo(E,-E[1]))),w=ee(w);let I=Math.acos(Mt((g*g+b*b-M*M)/(2*g*b),-1,1)),F=hn(uo(E,Math.cos(I)),uo(w,Math.sin(I))),G=ee(Io(hn(u,uo(E,b)),hn(u,uo(F,g)))),K=ee(mn(w,E)),z=Math.acos(Mt(tr(F,G),-1,1));t.orient(n,j1(A,T,F,K)),t.orient(o,J1(or(T,z),or(A,s)))}function ar(t,e,n,o){let[a,c]=[Math.hypot(...n),Math.hypot(...o)],r=Mt(Math.hypot(t,e),Math.abs(a-c)+.001,a+c-1e-4),h=Math.atan2(e,t),s=h-Math.acos(Mt((a*a+r*r-c*c)/(2*a*r),-1,1)),l=Math.atan2(r*Math.sin(h)-a*Math.sin(s),r*Math.cos(h)-a*Math.cos(s)),i=s-Math.atan2(n[1],n[0]);return[i,l-Math.atan2(o[1],o[0])-i]}function pn(t,e,n,o,a=0){let c=Mt(Math.hypot(t,e),.05,n+o-1e-6),r=Math.atan2(-e,-t),h=Math.acos(Mt((n*n+c*c-o*o)/(2*n*c),-1,1)),s=r-h,l=Math.PI-Math.acos(Mt((n*n+o*o-c*c)/(2*n*o),-1,1));return[s,l,-(s+l)+a]}function vn(t,e,n,o){return[-n*Math.cos(t)-o*Math.cos(t+e),-n*Math.sin(t)-o*Math.sin(t+e)]}var fn={thigh:-1.36,knee:1.83,pelvis:.7,chest:.8};function Ms(t,[e,n,o,a],c,r=0){let h={thigh:fn.thigh*t,knee:fn.knee*t,pelvis:fn.pelvis*t,chest:fn.chest*t},[s,l,i]=c.map(([,k,R])=>[k,R]),u=([k,R],C)=>[k*Math.cos(C)-R*Math.sin(C),k*Math.sin(C)+R*Math.cos(C)],[m,v]=vn(h.thigh,h.knee,o,a),g=u([e-s[0],-s[1]],h.pelvis),M=u([l[0]-s[0],l[1]-s[1]],h.pelvis),A=u([i[0]-l[0],i[1]-l[1]],h.pelvis+h.chest+r),T=v+g[1];return{...h,back:T,shoulder:[n-m-g[0]+M[0]+A[0],-T+M[1]+A[1]]}}var er={up:{air:[[.02,.472],[.492,.976]],moves:[.211,.934],across:[.213,.826],rises:.524,falls:.631,clear:[.115,.13],hang:.615},down:{air:[[.032,.644],[.434,.98]],moves:[.307,.7],across:[.109,.867],rises:.327,falls:.532,clear:[.14,.087],hang:.6}},un=.4,nr=.185,X1=t=>t>-un?t:-un-.1*(1-Math.exp((t+un)/.1)),Q1=(t,e)=>t>e?t:t<-e?0:(t+e)**2/(4*e);function rr(t,{far:e,rise:n,rail:o,slopes:a=[0,0],leg:c}){let[r,h,s,l]=c,{air:i,moves:u,across:m,rises:v,falls:g,clear:M,hang:A}=n<0?er.down:er.up,T=(S,P)=>we(Mt((t-S)/(P-S),0,1)),k=e*T(u[0],u[1]),R=i.map(([S,P],H)=>{let b=Mt((t-S)/(P-S),0,1),E=we(Mt(b/v,0,1)),w=we(Mt((b-g)/(1-g),0,1)),I=.6*H*T(S-.22,S)*(1-E),F=Math.max(o.high,n)+M[H];return{z:e*we(Mt((b-m[0])/(m[1]-m[0]),0,1))+.17*(1-Math.cos(I))+h*(Math.sin(a[0])*(1-E)+Math.sin(a[1])*w),y:h+.17*Math.sin(I)+F*E*(1-w)+n*w,pitch:I+.12*E*(1-w)+a[0]*(1-E)+a[1]*w,loose:H*E*(1-w),stands:1-E*(1-w)}}),C=.985*(s+l),_=R.reduce((S,P)=>{let H=P.y+Math.sqrt(Math.max(0,C**2-(P.z-k)**2)),b=Math.max(0,.05-Math.abs(S-H))/.05;return Math.min(S,H)-.0125*b*b},r+n*T(.2,.9));return{hips:k,height:_,legs:R.map(({y:S,z:P,pitch:H,loose:b,stands:E})=>{let[w,I,F]=[0,0,0],G=pn(S-_,P-k,s,l,H);for(let K=0;K<4;K++)F+=E*Q1(-un-G[2],.25),w=h*(Math.cos(H+F)-Math.cos(H))+nr*(Math.sin(H+F)-Math.sin(H)),I=h*(Math.sin(H+F)-Math.sin(H))-nr*(Math.cos(H+F)-Math.cos(H)),G=pn(S+w-_,P+I-k,s,l,H+F);return[G[0],G[1],X1(G[2])*(1-b)+A*b]})}}var[dn,cr,ir]=[.24,.13,.17],ws=2*Math.sqrt(2*ir/9.8),lr=dn+cr+ws+.45;function hr(t){let e=dn+cr,n=e+ws,o=Mt((t-e)/ws,0,1),a=(c,r)=>we(Mt((t-c)/(r-c),0,1));return{bend:t<e?a(0,dn)*(1-.88*a(dn,e)):.12+.6*a(n-.04,n+.13)-.72*a(n+.13,n+.45),high:4*ir*o*(1-o),point:a(e-.05,e+.08)*(1-a(n-.14,n))}}var Me=1024,ys=11,fr=16,xn=(t,e)=>(t[0]-e[0])**2+(t[1]-e[1])**2+(t[2]-e[2])**2,Z1=`${gt}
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
`,mr=`
uniform vec4 uPlace;
uniform vec4 uTurn;
`,pr=`${mr}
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
`,vr=`${mr}
void writeMisty(vec3 color, float alpha, vec3 world) {
  writeColor(mix(uFog.rgb, color, exp(-uFog.w * length(uCamera.xyz - world))), alpha);
  outColor.rgb = mix(outColor.rgb, uFog.rgb / (1.0 + max(max(uFog.r, uFog.g), uFog.b)),
    min(0.8, uTurn.w * (0.4 + 2.5 * exp(-6.0 * max(world.y - uPlace.y, 0.0)))));
}
`,ur=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aPlace;
layout(location = 4) in vec4 aFace;
layout(location = 5) in vec4 aOpen;
layout(location = 6) in vec4 aKind;
${pr}
uniform vec2 uWide;
uniform float uStays;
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
#ifndef SHADOW
  // (A plant in the reader's way loses its leaves, one after the other.)
  size *= clamp((uStays * 1.2 - aKind.w) * 5.0, 0.0, 1.0);
#endif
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
`,xr=`
uniform sampler2D uSprays;

float cut(float a, vec2 uv) {
  float level = max(0.0, log2(length(fwidth(uv)) * ${(Me/Math.SQRT2).toFixed(1)}));

  return clamp((a * (1.0 + 0.04 * level) - 0.5) / max(fwidth(a), 0.12) + 0.5, 0.0, 1.0);
}
`,ti=`
in vec2 vUv;
${xr}
void main() {
  if (cut(texture(uSprays, vUv).a, vUv) < 0.5) {
    discard;
  }
}
`,oi=`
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
${xr}${vr}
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
`,ei=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec4 aBark;
${pr}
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
`,ni=`
in vec3 vWorld;
in vec3 vNormal;
in vec4 vBark;
uniform vec3 uBark;
uniform vec3 uRim;
uniform float uStays;
${vr}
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

  writeMisty(color + uRim * pow(1.0 - max(dot(smoothly, v), 0.0), 3.0) * vBark.w, uStays, vWorld);
}
`,Es={middle:.34,up:.535,down:.05,wide:.44,hollow:.02,masses:100,mass:.09,clumps:5,clump:.042,sprays:18,spray:.05,core:1500,dense:6.2,step:.028,twig:92e-5,taper:1.95,kinds:0},bs={middle:.17,up:.63,down:.11,wide:.64,hollow:0,masses:44,mass:.16,clumps:5,clump:.085,sprays:12,spray:.115,core:420,dense:4.5,step:.05,twig:.0028,taper:2.5,kinds:4};function dr(t,e,n){let o=[];for(let a=0;a<t;a++){let c=-1;for(let r=0;r<e;r++){let h=n(a),s=o.reduce((l,i,u)=>u<a?Math.min(l,xn(h.at,i.at)):l,9);s>c&&(c=s,o[a]=h)}}return o}function*si(t,e){let{middle:n,up:o,down:a,wide:c,clump:r,step:h}=t,s=No(e),l=()=>{let b=s()*2-1,E=s()*2*Math.PI,w=Math.sqrt(1-b*b);return[Math.cos(E)*w,b,Math.sin(E)*w]},i=(...b)=>_0(b.reduce((E,[w,I])=>m0(E,f0(w,I)),[0,0,0])),u=[0,1,0],m=([b,E,w])=>{let I=E>0?2.25:5;return(1+.13*(1-E*E)*z0(b*1.7+e,E*1.7,w*1.7))*((Math.hypot(b,w)/c)**I+(Math.abs(E)/(E>0?o:a))**I)**(-1/I)},v=dr(t.masses,20,b=>{let E=b?l():u,w=t.mass*(.75+.5*s()),[I,F,G]=f0(E,m(E)*(b%4?1:.5));return{at:[I,n+F+(F<0?t.hollow*(1-(I*I+G*G)/c**2):0),G],out:E,size:w}}),g=dr(t.masses*t.clumps,6,b=>{let{at:E,out:w,size:I}=v[b%v.length],F=i([l(),1],[w,.7],[u,.35]);return{at:m0(E,f0([F[0],F[1]*.8,F[2]],I)),out:F,size:r*(.75+.5*s())}}).filter(({at:b})=>b[1]>r*.35),M=Array.from({length:12},(b,E)=>{let w=1-(2*E+1)/12,I=Math.sqrt(1-w*w);return[Math.cos(E*2.39996)*I,w,Math.sin(E*2.39996)*I]}),A=M.reduce((b,[,E])=>b+.62+.38*E,0),T=new Float64Array(v.length*4),k=([b,E,w])=>{let I=0,[F,G,K]=[0,.001,0];v.forEach(({at:z,size:$},q)=>{let[o0,Z,O]=[z[0]-b,z[1]-E,z[2]-w];T[q*4]=o0,T[q*4+1]=Z,T[q*4+2]=O,T[q*4+3]=o0*o0+Z*Z+O*O-($*1.15)**2});for(let z=0;z<12;z++){let[$,q,o0]=M[z],Z=0;for(let N=0;N<T.length;N+=4){let J=T[N]*$+T[N+1]*q+T[N+2]*o0,Q=J*J-T[N+3];if(Q>0){let c0=Math.sqrt(Q);Z+=Math.max(0,J+c0)-Math.max(0,J-c0)}}let O=Math.exp(-t.dense*Z)*(.62+.38*q);I+=O,F+=$*O,G+=q*O,K+=o0*O}return{seen:I/A,way:_0([F,G,K])}},R=[],C=(b,E,w,I,F,G,K,z)=>{let $=_0(ft(w,Math.abs(w[1])<.95?u:[1,0,0]));R.push([...b,t.spray*E,...w,Math.atan2(ht(I,$),ht(I,ft($,w))),...F,Math.max(.03,G),t.kinds+s.int(4),K,z,s()])};yield;for(let{at:b,out:E,size:w}of g){for(let I=0;I<t.sprays;I++){let F=i([l(),1],[E,.45],[u,.4]),G=s(),[K,z,$]=m0(f0(F,2),f0(b,40)),q=w*(.2+.85*Math.sqrt(G))*(1+.2*z0(K,z,$)),o0=m0(b,f0([F[0],F[1]*.7,F[2]],q)),{seen:Z,way:O}=k(o0),N=Z*(.55+.45*Math.min(1,Math.max(0,.6+.7*F[1])))*(.5+.5*G);C(o0,.75+.5*s(),i([F,.15+.85*G**2],[l(),1]),i([F,.7],[u,.45],[l(),.5]),i([O,.7],[F,.8]),N,1.25+.2*s(),s()**2)}yield}let _=[],S=(b,E)=>_.push({at:b,parent:E,load:0})-1;if(t===Es){for(let b=0;b<13;b++)S([.004*Math.sin(b*.8+e),b*.0165-.02,.004*Math.cos(b*.7+e)],b-1);for(let b=0;b<6;b++)for(let E=1,w=12-b%3;E<=8;E++){let I=b?1.05+.4*(b*.37%1)-.115*E:1.45,F=[Math.cos(b*2.4+e)*Math.cos(I),Math.sin(I),Math.sin(b*2.4+e)*Math.cos(I)];w=S(m0(_[w].at,f0(i([F,1],[l(),.25]),h)),w)}}else for(let b=0;b<7;b++){let[E,w]=[Math.cos(b*2.4+e),Math.sin(b*2.4+e)];S([E*.12,.06,w*.12],S([E*.05,-.05,w*.05],-1))}let P=g.flatMap(({at:b,size:E})=>[0,.9].map(w=>({at:m0(b,f0(l(),w*E)),node:0,d:9})));for(let b=0,E=0;b<80&&P.length;b++){let w=new Map;P.forEach(I=>{for(let F=E;F<_.length;F++){let G=xn(I.at,_[F].at);G<I.d&&(I.d=G,I.node=F)}w.set(I.node,m0(w.get(I.node)||[0,0,0],_0(m0(I.at,f0(_[I.node].at,-1)))))}),E=_.length,w.forEach((I,F)=>S(m0(_[F].at,f0(i([_0(I),1],[l(),.35]),h)),F)),P=P.filter(I=>I.d>(h*1.4)**2||S(I.at,I.node)<0),yield}for(let b=_.length-1;b>=0;b--){let{load:E,parent:w}=_[b],I=_[w];_[b].r=Math.max(t.twig,E**(1/t.taper)),I&&(I.load+=_[b].r**t.taper,I.next=I.next&&I.next.r>=_[b].r?I.next:_[b])}let H=_.filter(({at:b,r:E})=>E<t.twig*6&&b[1]>r*2);for(let b=0;b<t.core;b++){let{at:E}=H[s.int(H.length)],w=b%2,I=m0(E,[0,-n,0]),F=i([_0(I),.3],[l(),1]),G=w?m0([0,n,0],f0(I,.55+.35*s())):m0(E,f0(F,t.spray*.5)),{seen:K,way:z}=k(G);C(G,w?1.8:1.2,F,i([_0(I),.8],[l(),1]),z,K*(w?.6:.8),1.15,0),b%32===0&&(yield)}for(let b=R.length-1;b>0;b--){let E=s.int(b+1);[R[b],R[E]]=[R[E],R[b]]}return{sprays:new Float32Array(R.flat()),wood:yield*ai(_,k)}}function*ai(t,e){let n=[],o=[],a=[],c=new Map;for(let s of t){let l=t[s.parent];if(l&&l.next===s)continue;let i=l?[{at:l.at,r:s.r}]:[],u=s.r>.016?26:s.r>.005?8:s.r>.0025?5:3,m=Math.max(4,Math.round(s.r*805)),v=0,g=null;for(let M=s,A=0;M;M=M.next)A=Math.max(M.r,A*(l||M.at[1]>.18?.86:.99)),i.push({at:M.at,r:A});i.forEach(({at:M,r:A},T)=>{let k=i[Math.max(0,T-1)].at,R=i[Math.min(i.length-1,T+1)].at,C=m0(f0(M,.5),f0(m0(k,R),.25)),_=_0(m0(R,f0(k,-1)));g=g||(Math.abs(_[1])<.9?[0,1,0]:[1,0,0]),g=_0(m0(g,f0(_,-ht(g,_))));let S=ft(_,g),P=l?0:Math.exp(-Math.max(0,C[1])/.042),H=l?0:Math.exp(-(((C[1]-.18)/.05)**2)),b=l?Math.min(l.r,A*(1+.7*Math.exp(-Math.sqrt(xn(C,l.at))/(.9*l.r)))):A,{seen:E}=e(C),w=Math.round(Math.log(A)/Math.log(1.5));v+=Math.sqrt(xn(M,k)),c.has(w)||c.set(w,[]);for(let I=0;I<=u;I++){let F=I/u*2*Math.PI,G=m0(f0(g,Math.cos(F)),f0(S,Math.sin(F))),K=P*(.85+(.35*Math.cos(3*F+1)+.3*Math.cos(5*F+2))*P);if(n.push(...m0(C,f0(G,b*(1+K+.2*H+.12*z0(G[0]*1.6,C[1]*14,G[2]*1.6+s.r*900))))),o.push(..._0(m0(G,[0,P*.6,0]))),a.push(I/u*m,v,m,E*(1-.6*P)),T&&I){let z=n.length/3-1,$=z-u-1;c.get(w).push($-1,$,z-1,$,z,z-1)}}}),yield}let r=[...c].sort((s,l)=>l[0]-s[0]),h=0;return{positions:new Float32Array(n),normals:new Float32Array(o),extra:new Float32Array(a),indices:new Uint32Array(r.flatMap(([,s])=>s)),upTo:r.map(([s,l])=>[1.5**s,h+=l.length])}}var ri={positions:new Float32Array([-1,0,0,1,0,0,-1,.5,1,1,.5,1,-1,1,0,1,1,0]),normals:new Float32Array(18),indices:new Uint16Array([0,1,3,0,3,2,2,3,5,2,5,4]),extra:null};function*gr(){let t=[];for(let e of[Es,bs])for(let n=0;n<2;n++)t.push({shape:e,...yield*si(e,e.kinds*2+3+n)});return t}function wr(t,{trees:e,bushes:n},o){let{gl:a}=t,c=(u,m,v,g,M,A,T=0)=>({model:o.filter(k=>k.shape===u)[m%2],place:v,turn:[Math.cos(g)*M,Math.sin(g)*M,A,T],bushy:u===bs,stays:1}),r=[...e.map(([u,m,v,g,M,A,T],k)=>c(Es,k,[u,m,v,g],A,.93+.1*(k*.37%1),M,T)),...n.map(([u,m,v,g,M],A)=>c(bs,A,[u,m,v,g*1.3],A*2.4,.85+.35*(A*.41%1),0,M))],h={},s=new Float32Array(3),l=null;function i(){a.activeTexture(a.TEXTURE0+ys);let u=Ft(a,{width:Me,height:Me,internalFormat:a.RGBA8,format:a.RGBA,type:a.UNSIGNED_BYTE,filter:a.LINEAR_MIPMAP_LINEAR}),m=ro(a,u),{program:v}=Yt(a,_t(a,Mo,Z1));a.bindFramebuffer(a.FRAMEBUFFER,m),a.viewport(0,0,Me,Me),[a.DEPTH_TEST,a.CULL_FACE,a.BLEND].forEach(M=>a.disable(M)),a.useProgram(v),a.bindVertexArray(null),a.drawArrays(a.TRIANGLES,0,3),a.bindFramebuffer(a.FRAMEBUFFER,null),a.deleteFramebuffer(m),a.deleteProgram(v),a.generateMipmap(a.TEXTURE_2D);let g=a.getExtension("EXT_texture_filter_anisotropic");return g&&a.texParameterf(a.TEXTURE_2D,g.TEXTURE_MAX_ANISOTROPY_EXT,4),u}return{rim:s,shelter:(u,m)=>r.reduce((v,{place:g,bushy:M})=>{let A=((u-g[0])**2+(m-g[2])**2)/g[3]**2;return v*(1-(M?.75*Math.exp(-A/.55):.5*Math.exp(-A/.16)+.42*Math.exp(-A/.012)))},1),clear(u){let{eye:m,center:v,projection:g}=t.camera,M=[0,1,2].map(T=>v[T]-m[T]),A=Math.hypot(...M);r.forEach(T=>{let{place:k,bushy:R}=T,[C,_]=R?[.4,.62]:[.56,.47],S=[k[0]-m[0],k[1]+C*k[3]-m[1],k[2]-m[2]],P=S.reduce((w,I,F)=>w+I*M[F]/A,0),H=Math.sqrt(Math.max(0,S.reduce((w,I)=>w+I*I,0)-P*P))-_*k[3],E=P<.74*A&&H<(R?0:.7*Math.max(0,P)/g[0])?0:1;T.stays=u?Math.min(1,Math.max(0,T.stays+Math.sign(E-T.stays)*u/.5)):E})},dress(u){Object.entries({leaf:"#778d4e",young:"#b4c262",shrub:"#64893f",shoot:"#a3bf5c",bark:"#857b6e"}).forEach(([m,v])=>{h[m]=Kt(v,[]).map((g,M)=>g*(u?[.36,.52,.62][M]:1))})},gpu(){let u={uSprays:ys};l={atlas:i(),leaf:t.program({vertex:ur,fragment:oi,samplers:u}).color,shade:t.program({vertex:`#define SHADOW
${ur}`,fragment:ti,samplers:u}).color,bark:t.program({vertex:ei,fragment:ni,shadow:!0})},o.forEach(m=>{m.limbs=lt(a,m.wood),m.leaves=lt(a,ri,{buffer:Dt(a,a.ARRAY_BUFFER,m.sprays),stride:fr*4,attributes:[3,4,5,6].map((v,g)=>({location:v,size:4,offset:g*16}))})})},draw(u){let m=u==="shadow",v=u==="reflection",{eye:g,projection:M}=t.camera,A=({program:C,uniforms:_})=>(a.useProgram(C),a.uniform3fv(_.uBark||null,h.bark),a.uniform3fv(_.uRim||null,s),_),T=C=>t.renderHeight*.5*M[5]*C[3]/Math.max(.1,Math.hypot(g[0]-C[0],g[1]-C[1],g[2]-C[2])),k=A(m?l.bark.shadow:l.bark.color),R=r.filter(({stays:C})=>m||C>0);R.forEach(({model:C,place:_,turn:S,stays:P})=>{let H=(u==="color"?.25:1)/T(_),b=0;for(let[E,w]of C.wood.upTo)b=E>=H||!b?w:b;a.uniform4fv(k.uPlace,_),a.uniform4fv(k.uTurn,S),a.uniform1f(k.uStays||null,P),P<1&&u==="color"&&a.enable(a.SAMPLE_ALPHA_TO_COVERAGE),xt(a,C.limbs,0,b),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE)}),k=A(m?l.shade:l.leaf),a.activeTexture(a.TEXTURE0+ys),a.bindTexture(a.TEXTURE_2D,l.atlas),a.uniform1f(k.uHard||null,v?1:0),a.disable(a.CULL_FACE),u==="color"&&a.enable(a.SAMPLE_ALPHA_TO_COVERAGE),R.forEach(({model:C,place:_,turn:S,bushy:P,stays:H})=>{let b=C.sprays.length/fr,E=m?.65:Math.min(1.1,Math.max(.33,T(_)/400))*(v?.4:1);a.uniform4fv(k.uPlace,_),a.uniform4fv(k.uTurn,S),a.uniform1f(k.uStays||null,H),a.uniform3fv(k.uLeaf||null,P?h.shrub:h.leaf),a.uniform3fv(k.uYoung||null,P?h.shoot:h.young),a.uniform2f(k.uWide,1/Math.sqrt(Math.min(1,.93*E)),1/(b*E)),xt(a,C.leaves,Math.ceil(b*Math.min(1,E)))}),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.enable(a.CULL_FACE)}}}var jt=1024,Mr=.62,As=12,br=15e3,gn=81,ci=9,yr=8,Er=`
float next(inout uint seed) {
  seed = seed * 747796405u + 2891336453u;

  uint word = ((seed >> ((seed >> 28u) + 4u)) ^ seed) * 277803737u;

  return float((word >> 22u) ^ word) / 4294967296.0;
}

vec2 heading(float a) {
  return vec2(sin(a), cos(a));
}
`,ii=`${gt}
out vec3 vAt;
flat out vec4 vKind;
flat out vec2 vWay;
${Er}
void main() {
  int id = gl_InstanceID / 4;
  uint seed = uint(id) * 7919u + 17u;
  float level = float(id) / ${br}.0;
  float side = float(gl_VertexID % 2) * 2.0 - 1.0;
  float t = float(gl_VertexID / 2) / 5.0;
  // Its tuft (one of a jittered grid), or, for one in four, no tuft at all.
  uint tuft = uint(next(seed) * ${gn}.0);
  uint grown = tuft * 104729u + 5u;
  vec2 heart = (vec2(float(tuft % ${Math.sqrt(gn)}u), float(tuft / ${Math.sqrt(gn)}u)) + vec2(next(grown), next(grown))) / ${Math.sqrt(gn)}.0;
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
`,li=`${gt}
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
`,Ar=`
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
`,Fr=`${Ar}
uniform sampler2D uTurf;

struct Turf {
  vec3 albedo;
  float light;
  vec3 n;
};

Turf turf(vec2 p, vec3 s) {
  vec2 q = vec2(0.8 * p.x - 0.6 * p.y, 0.6 * p.x + 0.8 * p.y);
  vec4 a = texture(uTurf, p / ${Mr.toFixed(3)});
  vec4 b = texture(uTurf, q / ${(Mr*1.27).toFixed(3)} + 0.37);
  float which = smoothstep(-0.12, 0.12, noise(p * 6.5 + 2.0) - 0.5 + 0.35 * (b.a - a.a));
  vec2 tilt = mix(a.rg * 2.0 - 1.0, mat2(0.8, -0.6, 0.6, 0.8) * (b.rg * 2.0 - 1.0), which);
  float light = mix(a.a, b.a, which) / 0.75;

  return Turf(blade(light, mix(a.b, b.b, which), s), light, normalize(vec3(tilt.x, 0.85, tilt.y)));
}
`,hi=t=>`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aTuft;
layout(location = 4) in vec4 aKind;
uniform float uWind;
uniform float uWide;
out vec3 vColor;
out float vAcross;
${sa}${t}${Ar}${Er}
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
`,fi=`
in vec3 vColor;
in float vAcross;

void main() {
  writeColor(vColor * (1.0 + 0.14 * (smoothstep(0.35, 0.0, abs(vAcross)) - 0.4) * (1.0 - smoothstep(0.3, 1.0, fwidth(vAcross)))), 1.0);
}
`;function ui(){let t=[],e=[];for(let n=0;n<ci;n++){let o=n*5;t.push(-1,0,n,1,0,n,-1,.5,n,1,.5,n,0,1,n),e.push(o,o+1,o+2,o+2,o+1,o+3,o+2,o+3,o+4)}return{positions:new Float32Array(t),normals:new Float32Array(t.length),indices:new Uint16Array(e),extra:null}}function kr(t,{land:e,tufts:n}){let{gl:o}=t,a={},c=null;function r(){o.activeTexture(o.TEXTURE0+As);let s=Ft(o,{width:jt,height:jt,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,filter:o.LINEAR_MIPMAP_LINEAR,wrap:o.REPEAT}),[l,i]=[o.createFramebuffer(),o.createFramebuffer()],u=o.createRenderbuffer(),{program:m}=Yt(o,_t(o,ii,li));o.bindRenderbuffer(o.RENDERBUFFER,u),o.renderbufferStorageMultisample(o.RENDERBUFFER,Math.min(4,o.getParameter(o.MAX_SAMPLES)),o.RGBA8,jt,jt),o.bindFramebuffer(o.FRAMEBUFFER,i),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,s,0),o.bindFramebuffer(o.FRAMEBUFFER,l),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,u),o.viewport(0,0,jt,jt),[o.DEPTH_TEST,o.CULL_FACE,o.BLEND].forEach(g=>o.disable(g)),o.clearColor(.5,.5,.9,.07),o.clear(o.COLOR_BUFFER_BIT),o.useProgram(m),o.bindVertexArray(null),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,12,br*4),o.bindFramebuffer(o.READ_FRAMEBUFFER,l),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,i),o.blitFramebuffer(0,0,jt,jt,0,0,jt,jt,o.COLOR_BUFFER_BIT,o.NEAREST),o.bindFramebuffer(o.FRAMEBUFFER,null),o.deleteFramebuffer(l),o.deleteFramebuffer(i),o.deleteRenderbuffer(u),o.deleteProgram(m),o.generateMipmap(o.TEXTURE_2D);let v=o.getExtension("EXT_texture_filter_anisotropic");return v&&o.texParameterf(o.TEXTURE_2D,v.TEXTURE_MAX_ANISOTROPY_EXT,4),s}let h=s=>{o.uniform3fv(s.uLeaf,a.leaf),o.uniform3fv(s.uYoung,a.young),o.uniform3fv(s.uStraw,a.straw)};return{samplers:{uTurf:As},dress(s){Object.entries({leaf:"#7d8f35",young:"#afbd52",straw:"#c8b47c"}).forEach(([l,i])=>{a[l]=Kt(i,[]).map((u,m)=>u*(s?[.36,.52,.62][m]:1))})},gpu(){let s=ui();c={tile:r(),program:t.program({vertex:hi(e),fragment:fi,samplers:{uGround:8}}).color,tufts:n.map(l=>({count:l.length/yr,mesh:lt(o,s,{buffer:Dt(o,o.ARRAY_BUFFER,l),stride:yr*4,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16}]})}))}},bind(s){o.activeTexture(o.TEXTURE0+As),o.bindTexture(o.TEXTURE_2D,c.tile),h(s)},draw(s){let{program:l,uniforms:i}=c.program,u=Math.min(1,Math.max(.3,t.renderHeight/700));o.useProgram(l),h(i),o.uniform1f(i.uWind,t.still?0:.5),o.uniform1f(i.uWide,1/Math.sqrt(u)),o.disable(o.CULL_FACE),c.tufts.slice(0,s==="reflection"?1:2).forEach(({mesh:m,count:v})=>xt(o,m,Math.ceil(v*u))),o.enable(o.CULL_FACE)}}}function di(t){let e=new Uint16Array(16384).fill(32768),n=new Uint16Array(16384).fill(32768),o=5,a=4294967295,c=(t[1]<<24|t[2]<<16|t[3]<<8|t[4])>>>0;function r(s){let l=e[s]+n[s]>>>5||1,i=(a>>>12)*l,u=0;for(c<i?(a=i,e[s]+=65535-e[s]>>4,n[s]+=65535-n[s]>>7):(c-=i,a-=i,e[s]-=e[s]>>4,n[s]-=n[s]>>7,u=1);a<16777216;)a=a<<8>>>0,c=(c<<8|t[o++])>>>0;return u}function h(s){let l=0;for(let i=0;i<s;i++){a>>>=1;let u=c>=a?1:0;for(c-=u*a,l=l*2+u;a<16777216;)a=a<<8>>>0,c=(c<<8|t[o++])>>>0}return l}return{bit:r,raw:h,...mi(r,h)}}function mi(t,e){let n=(c,r,h=0)=>{let s=1;for(let l=r-1;l>=0;l--)s=s*2+t(c+s,h>>l&1);return s-(1<<r)};return{tree:n,number:(c,r=0)=>{let h=Math.abs(r),s=n(c,4,32-Math.clz32(h));if(s===0)return 0;let l=t(c+16,r<0?1:0),i=1;return s>1&&(i=2+t(c+16+s,h>>s-2&1),s>2&&(i=i*2**(s-2)+e(s-2,h&2**(s-2)-1))),l?-i:i},step:(c=0)=>{let r=new Float32Array([c]),h=new Uint32Array(r.buffer);return h[0]=e(32,h[0]),r[0]}}}var pi=0,vi=1,xi=2,gi=3;var Tr=0,ks=Tr+400*8,Cr=ks+32,Ir=Cr+4,Dr=Ir+2*258,zr=Dr+2;function wi(t,e,n,o,a){let c=new(n>65535?Uint32Array:Uint16Array)(o*3),r=new Int32Array(n*3),h=new Uint8Array(n),[s,l,i,u]=[0,1,2,3].map(()=>new Int32Array(a)),m=new Int32Array(n).fill(-1),v=0,g=0,M=0,A=0,T=(C,_,S,P)=>(s[g]=C,i[g]=_,l[g]=S,u[g]=P,m[C]=g,g++),k=(C,_,S)=>{c[M*3]=C,c[M*3+1]=_,c[M*3+2]=S,h[C]+=1,h[_]+=1,h[S]+=1,M+=1},R=(C,_,S)=>(r[v*3]=C,r[v*3+1]=_,r[v*3+2]=S,v++);for(let C=0;M<o;){let _=e&&e.begin(v),S=[];for(let E=0;E<3;E++){let w=E?S[E-1]:Math.max(0,v-1);S.push(t.bit(Cr+E,e&&(_[E]===-1?1:0))?R(E?S[0]:w,w,E?S[0]:w):v-1-t.number(ks,e&&v-1-_[E]))}let[P,H,b]=S;for(k(P,H,b),T(P,g+2,g+1,b),T(H,g-1,g+1,P),T(b,g-1,g-2,H);C<g;C++)for(;s[C]>=0;){let E=l[C],w=i[C],[I,F]=[s[C],s[E]],G=E>C?s[l[E]]:-1,K=w>C?s[w]:-1,z=t.tree(Tr+8*(A+5*(Math.min(9,h[I])+10*Math.min(7,h[F]))),3,e&&e.step(I,F,G,K,v));if(A=z,z===pi)break;if(z===vi){let $=R(I,F,u[C]);k(F,I,$),l[C]=i[E]=T($,C,E,I),u[C]=F}else if(z===xi){let $=l[E];k(F,I,s[$]),s[E]=-1,l[C]=$,i[$]=C,u[C]=F,$===w&&(s[C]=s[$]=-1)}else if(z===gi)k(F,I,s[w]),s[C]=-1,l[w]=E,i[E]=w,u[w]=I;else{let $=v-1-t.number(ks,e&&v-1-e.old),q=m[$];if(k(F,I,$),q>=0&&s[q]===$){let o0=T($,i[q],E,I);l[i[o0]]=o0,i[E]=o0,l[C]=q,i[q]=C}else l[C]=i[E]=T($,C,E,I);u[C]=F}}}return{indices:c,from:r,count:g}}function Mi(t,e){let n=new Float64Array(t.length);for(let o=0;o<e.length;o+=3){let a=e[o]*3,c=e[o+1]*3,r=e[o+2]*3,h=t[c]-t[a],s=t[c+1]-t[a+1],l=t[c+2]-t[a+2],i=t[r]-t[a],u=t[r+1]-t[a+1],m=t[r+2]-t[a+2],v=s*m-l*u,g=l*i-h*m,M=h*u-s*i;n[a]+=v,n[a+1]+=g,n[a+2]+=M,n[c]+=v,n[c+1]+=g,n[c+2]+=M,n[r]+=v,n[r+1]+=g,n[r+2]+=M}return n}var Fs=255;var yi=1,bi=2;function*Ei(t,e=null){let n=t.raw(20,e&&e.vertices),o=t.raw(20,e&&e.triangles),a=t.raw(21,e&&e.nodes),{indices:c,from:r,count:h}=wi(t,e,n,o,a),s={indices:c},l=0;e&&e.wound(h),yield;let i=[],u=(A,T,k,R)=>{let C=t.step(e&&e.steps[A][k]),_=t.raw(1,e&&(e.roots.includes(A+k)?1:0)),S=t.raw(2,e&&e.way(A,k,r,C,i)),P=S===bi?i[k]:null,H=new Int32Array(n),b=zr+512*l,E=0;for(let w=0;w<n;w++){let I=r[w*3],F=r[w*3+1],G=r[w*3+2],K=S===yi?H[I]+H[F]>>1:H[I]+H[F]-H[G]+(P?P[w]-P[I]-P[F]+P[G]:0),z=t.number(b+32*Math.min(15,E),e&&Math.round(e.value(A,w*T+k)/C)-K);H[w]=K+z,E=E+32-Math.clz32(Math.abs(z))+1>>1}for(let w=0;w<n;w++){let I=H[w]*C;R[w*T+k]=_?I*Math.abs(I):I}return l+=1,H};function*m(A,T,k=[]){let R=new Float32Array(n*T);for(let C=0;C<T;C++)k[C]=u(A,T,C,R),yield;return R}s.positions=yield*m("positions",3,i);let v=Mi(s.positions,c),g=zr+512*l;s.normals=new Float32Array(n*3),l+=2;let M=0;for(let A=0;A<n;A++){let[T,k,R]=[v[A*3],v[A*3+1],v[A*3+2]],C=Math.sqrt(T*T+k*k+R*R);C>0?(T/=C,k/=C,R/=C):k=1;let _=R>=0?1:-1,S=-1/(_+R),P=T*k*S,H=[1+_*T*T*S,_*P,-_*T],b=[P,_+k*k*S,-k],E=e&&e.lean(A,[T,k,R],H,b,Fs),w=t.bit(Dr,e&&(E[2]<0?1:0))?-1:1,I=t.number(g+32*Math.min(15,M),e&&E[0]),F=t.number(g+32*(16+Math.min(15,M)),e&&E[1]),[G,K]=[I/Fs,F/Fs],z=w*Math.sqrt(Math.max(0,1-G*G-K*K));M=M+32-Math.clz32(Math.abs(I)+Math.abs(F))>>1,s.normals[A*3]=G*H[0]+K*b[0]+z*T,s.normals[A*3+1]=G*H[1]+K*b[1]+z*k,s.normals[A*3+2]=G*H[2]+K*b[2]+z*R}yield,s.extra=new Float32Array(n*4);for(let A=0;A<2;A++)for(let T=0;T<n;T++){let k=[0,1].map(_=>s.extra[r[T*3+_]*4+A]),R=e&&e.value("extra",T*4+A),C=Ir+A*258;s.extra[T*4+A]=t.bit(C,e&&(R===k[0]?0:1))===0?k[0]:k[1]!==k[0]&&t.bit(C+1,e&&(R===k[1]?0:1))===0?k[1]:t.tree(C+2,8,R||0)}u("extra",4,2,s.extra),u("extra",4,3,s.extra),yield;for(let[A,T]of[["skin",4],["flow",3],["open",1],["dense",1]])s[A]=t.raw(1,e&&(e.steps[A]?1:0))?yield*m(A,T):null;return s}var Ai=8;function*Sr(t){let e=di(t.subarray(Ai)),n=[];for(let o=e.raw(4);o>0;o--)n.push(yield*Ei(e));return n}var Fi=import.meta.url.replace(/gl\/(?:chunks\/)?[^/]*$/,"");async function Lr(t){let e=await fetch(new URL(t,Fi));if(!e.ok)throw new Error(`${t}: ${e.status}`);return new Uint8Array(await e.arrayBuffer())}function*ye(t){return ss(yield*Sr(t))}var ki=()=>new Promise(t=>{let{port1:e,port2:n}=new MessageChannel;e.onmessage=()=>{e.close(),t()},n.postMessage(null)});async function Br(t){let e=performance.now(),n=t.next();for(;!n.done;)performance.now()-e>6&&(await ki(),e=performance.now()),n=t.next();return n.value}function zi(t,e){let n=No(t),o=Array.from({length:6},()=>{let s=n()*1.6-.8,l=n()*2*Math.PI,i=Math.sqrt(1-s*s);return{way:[Math.cos(l)*i,s,Math.sin(l)*i],at:.7+.28*n()}}),a=s=>{let[l,i,u]=s,m=1+.2*z0(l*1.1+t,i*1.1,u*1.1)+.1*z0(l*2.7,i*2.7+t,u*2.7)+.035*z0(l*6.5,i*6.5,u*6.5+t);return o.forEach(({way:v,at:g})=>{let M=ht(s,v);if(M>.1){let A=g/M,T=Math.max(0,.14-Math.abs(m-A))/.14;m=Math.min(m,A)-T*T*.035}}),f0(s,m)},c=qo(1,e,Math.round(e/1.5)),{positions:r,normals:h}=c;for(let s=0;s<r.length;s+=3){let l=_0([r[s],r[s+1],r[s+2]]),i=_0(ft(l,Math.abs(l[1])<.9?[0,1,0]:[1,0,0])),u=ft(l,i),m=(g,M)=>a(_0(l.map((A,T)=>A+g[T]*M))),v=g=>{let[M,A]=[m(g,.03),m(g,-.03)];return M.map((T,k)=>T-A[k])};r.set(a(l),s),h.set(_0(ft(v(i),v(u))),s)}return c}function*Ti({stones:t,cattails:e}){let n=[3,8,14,21,27,35],o=[];for(let[a,[c,r,h,s,l,i,u]]of t.entries())o.push([zi(n[a%n.length],Math.max(12,Math.round(112*Math.sqrt(i)))),{at:[c,r,h],scale:[s,l,i],turn:[.25*Math.sin(u*3),u,.2*Math.cos(u*5)]},[0,0]]),yield;return e.forEach(([a,c,r,h,s,l])=>{let i=Math.sin(l)*s,u=Math.cos(l)*s,m=v=>[a+i*v*v,c+h*v,r+u*v*v];o.push([St([m(0),m(.45),m(.8),m(1.12)],[.0034,.003,.0024,8e-4],6),{},[0,1]],[St([m(.755),m(.765),m(.85),m(.94),m(.95)],[.004,.0082,.0088,.0082,.003],9),{},[0,2]]);for(let v=0;v<4;v++){let g=bo(h*(.72+.13*((v*.37+s*40)%1)+.12*(v%2)),.0062,.3+.55*((v*.61+l)%1),-.3,0,8,2).sheet;o.push([g,{at:[a,c,r],turn:[0,l+1.7*v+.6,0]},[0,1]])}}),qt(o)}function Ci({flowers:t}){let e=bo(.0098,.0021,.25,.1,0,3,1).sheet,n=bo(.0085,.0052,.5,.6,0,3,2).sheet,o=qo(1,6,4),a=[];return t.forEach(([c,r,h,s,l],i)=>{let[u,m]=[Math.sin(i*2.1)*.012,Math.cos(i*2.1)*.012],v=[c+u,r+s,h+m],g=l?5:13;a.push([St([[c,r,h],[c+u*.4,r+s*.6,h+m*.4],v],[.0013,.0011,9e-4],4),{},[0,1]]);for(let M=0;M<g;M++)a.push([l?n:e,{at:v,turn:[l?.75:1.32,M/g*2*Math.PI,0]},[0,l?4:3]]);a.push([o,{at:[v[0],v[1]+(l?.0015:6e-4),v[2]],scale:l?.0018:[.0034,.0019,.0034]},[0,4]])}),qt(a)}var Ii=t=>`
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
`,wn={*meshes(t){let e=yield*Ti(t);return yield,[e,Ci(t)]},create:(t,[e,n],o)=>[st(t,e,{twoSided:!0,skin:Ii(o)}),st(t,n,{twoSided:!0,reflected:!1})],dress(t,e){let n=o=>Kt(o,[]).map((a,c)=>a*(e?[.36,.52,.62][c]:1));t.material(0,{color:e?[.42,.52,.66]:[1,1,1],roughness:.88}),t.material(1,{color:n("#6f8038"),roughness:.55,translucency:.5}),t.material(2,{color:n("#49331f"),roughness:.95,sheen:.4,detail:[3,260,6e-4,0]}),t.material(3,{color:n("#f4f3ec"),roughness:.6,translucency:.5}),t.material(4,{color:n("#ffd400"),roughness:.4,translucency:.3})}};var zs=96e3,Ee=[0,.855,.68],Di=(t,e,n)=>[Ee[0]+t,Ee[1]+e,Ee[2]+n],Mn={outer:.0125,inner:.0165,upper:.0062,lower:.0068,rows:[[-2e-4,1e-4,10],[3e-4,6e-4,10],[.0016,9e-4,10],[.0016,9e-4,11],[.0028,8e-4,11],[.0046,3e-4,11],[.0075,-.0055,11]]};var Rr=[[1,0,[0,.59,0]],[2,1,[0,.64,.22],.1],[3,2,[0,.82,.515],.05],[4,3,Di(0,-.05,-.045),.01],[5,1,[.085,.54,.2],.07],[6,5,[.08,.15,.235],.03],[7,1,[-.085,.54,.2],.07],[8,7,[-.08,.15,.235],.03],[9,1,[.08,.59,-.2],.08],[10,9,[.093,.415,-.135],.05],[13,10,[.085,.235,-.32],.03],[11,1,[-.08,.59,-.2],.08],[12,11,[-.093,.415,-.135],.05],[14,12,[-.085,.235,-.32],.03],[15,1,[0,.67,-.29],.04]];var Ut=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],Pr=(t,e,n)=>[0,1,2].map(o=>t[o]**(1-n)*e[o]**n),be=t=>Kt(t,[]),Si="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_",Li=["BxrfecBEAvgfdDEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DSROonnBSROonnBLKHmmlBPNLfeeFxwvffeExwvffeEKIFggeDAyvgfeAvutddcBvutddcBzzxeeeBzzxeeeB","BxrfecBBxrfecBEAvgfdDEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DSROonnBSROonnBLKHmmlBPNLfeeFuts888Clkk555BGEBbaaGsrp998Eoooa99CzzxeeeBzzxeeeBzzxeeeB","rmiecaBBxrfecBBxrfecBEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DNLI666ISQMkkjEEDBddcEFEDggfCtts887Eqqp665DAyxaa9Dusr988Ctsr777EzzxeeeBzzxeeeBzzxeeeB","rmiecaBrmiecaBBxrfecBBxrfecBEAvgfdDEAvgfdDDAwdcbCywtbaaBxvt998Cyxv998CFEAcbaDJIEfedDFECccbBEDB888EDCB999BIHF888CEDB888Auts555DPNL777DHGEddcEHGEfeeDrrr888Donn888Bxwu999FGDAhgfDyxvddcByxvddcByxvddcBzzxeeeB","zvqigeGrmiecaBrmiecaBBxrfecBBxrfecBICvigdzHCvigdCyuqdbaBvtqa98AyvsdcbBHEAfedCGFCcbbDzywaaaCCBzaaaDFECbbbEFECbbbFDCBaaaCAzyaaaCuutaaaCCAxcbbDIGDffeEvvu888Cxxw999Czyw887FJFAigfDvspcbazvspcbazAxsfdbCAxsfdbC","zvqigeGzvqigeGrmiecaBrmiecaBExrkheCxsmhebBAvqgebyEztgecCBxrhfcDEzugecBJEzdcaEGCxedbDEAwddbEHDzgfeDJFBgfdDIFAdcbEDAwaa9FDCAbbaCEDBkkjDJGCihgBIFAfedDywuaa9CCyvaa9EFAxcbaFBxucbaEBxtgfcCAxsfdbCAxsfdbCAxsfdbC","zvqigeGzvqigeGzvqigeGsnifc9CExpmidBAunjgdAwrmhebBEyrgdbBDxqlheBLEwqnjBGCwljgDFAuedbEKFAljgDRLEnliDTNGigeCMHBfdbEGCydcbEHFAfecGMKFmljFMIEhgeCIEzljhCJFCdcbEHBugecEMExhfcEJCvgebDKGAfdcGPJDljhCPJDljhCHAtolhD","CysolhBCysolhBCysolhBysmheaxwqjjfbzBunkgcCwsmfc9Dwsndb8zDwogeaGIBtplgyNHArnkDLExnkgDOIApmjBQKCjheCQKDkigEPIBhfdENHzjheDKGzkifFQMFnljHMHBljhCOJDpnlCNHBmkhCMDuokgCQEvnjfCPGwifcFKFzecaDTMEmkhEIDwmjgBHAtolhD","HCwlkiCHCwlkiCHCwlkiCGzqokfyBumjfbBCumifbCysleb8Dwrlec9BCwofdaDKDusoiCRNFxuqDRMFqnkDVNEpnjDUMDqokDYPFpmjGUMDsolBUMDnliGWOFomjETNEqokFMGzmkhDNHzqnkCMFxkhdENBrlhcFUGtsngDTIvlieEEysdb9DSJBqnkEUMCsokBMExmjgE","CBAponyNJDpnkGNJDpnkGJBrtohCIyookezDvneb8Fwqjeb8Btpkca7Dxsma86EPHzuqkzSOGvtoGTOHyvrDVOGspmCYOEwsnCTKBxtnCULBuqlCWNDpmjEYQGurmDWPGwtoFSKAtqlCSJzuqlDRHytoiDTFstngBXItpkeDZKxkhcINDsifcESLDsokGWOEwsnDXPFurmE","CBAponyCBAponyOKDwvsELDuyriBJzoqlfzEwngd8EDvmieaCztnca7Evqlca7CTLCmjfIUPHzwqEXQIEAvBWPGBxtEWNExtoDULAvrmCVLBvrmEUKAtpkC-RHvrmIYRIBwrDRIzwsmATIyxsmDQDrxqiARFsnjeEVHtmidD_NvlhcE_LwqlfFXPGCxrGXOEsplGZQHCytE","xvrrpnxxvrrpnxLHBqolEMFwAvnBMCrtohCIzplhcCBulfc8EFxpeb8Exqjfc8ETLClhcEUOGzwrBTMFyuqCVOHyuoBWPGAxrHVMDCxsCTJztpkEWOFCysEXQHDzuGUNEDysBNGyzupDSKAAtlAOCopkdGNDshfbFWKzeb9F_PAfdaG_SDtpiF_UHJDwBZQHzvqEZSKAxsG","AxstqmBAxstqmBCztljgyMGzzvpDNFvwrkzKBqpkfCBtlieaCxqhhe9CzsijfaCPJzmicFTNFyvrGLEwsoiAQJByunAWPIJFzAUOFFBvAVMDzunCWQHGAuzTOGFCxFRLDGBvCZTMCytAXPFxrkCQDpnicELExmjgEVLAkheD_PDqmiE_VIEAuC_TJIDxDZSKLHACZSKAxsG","CzunlhFCzunlhFvrmmjfAMHArojEQJAyunCKBrnkeCAtkc97ICulgc8FGyomicBPIxlieGXRJCytEJDxwsmCQJCDysATOGJFzBUOGHDxBTMEGBuATNFIEyCUQJJFyGUPINJCCZUNNICA-PGztlCRFsplfELDuplgE_UIrojD_WJwsnFUNEwrmE_TJIDxDZSKLHACZSKLHAC","DAuomiCDAuomiCytnlieAIExnkfwSMDxupEQJykgbEDvnb86HHzojfaGMFulieHRKzmjfJVRKvsoGHButpkAPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHETQLOLFvZWPSPJAZSJDyrCOFtpkfDRFtojeD_WKFzrGYQGkgdvKzorlfAKzorlfAZSKLHACZSKLHAC","GEAyvrECzumkgzxrlmjeDytmnjfxTMCxtoGNEulhdGFyofd9GOIzkhdGSLCkieISOGAytFOKFxupEHButpkAPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHETQLOLFvZWOUNEJ_RFFAtyUKzrmgG_OytngD_UHsniBNCspkfyKzorlfAKzorlfAKzorlfAZSKLHAC","HFBuspDEztkifBAuolieCCxqokfqPJAurlFIBslieHEyrdb8DOJBkieJSQMzxsFPNIAyvCOKFxupEOKFxupEPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHE_UKSJAF_UKSJAF-QFFzsAVKzztmF_TEtoiFTKynjdwRHxtmgxRHxtmgxRHxtmgxKzorlfAKzorlfA","DzvspmDEysljfAAunnjfAKFyqniwNIBsqlDLGznkhENLEmkgHQPKwvsGSQMzxsFPNIAyvCPNIAyvCOKFxupEOKFxupESQKLIECRPKMJEDSQKLICzVTMSNHD-ULUOHD-ULUOHD-ULUOHD-RIFztCYNAxsnE_UIzunDXLxnjdxULDrleDULDrleDULDrleDULDrleDULDrleD","HBvurmABwpnkfBxtnpkfuNJDrnkENIAqojGRPKywsBRPLqpnIQPKwvsGQPKwvsGPNIAyvCPNIAyvCPNIAyvCOKFxupESQKLIECRPKMJEDSQKLICz-UMOKED-UMOKED-UMOKED-UMOKED_TIBxrB_THyupC-ULEAuE_QDqlfxYSJsngCYSJsngCYSJsngCYSJsngCYSJsngC","HBvurmAwrmhfeBPNLnkgANHznlhCUPGpnjFTRNvuqGRPLqpnIRPLqpnIQPKwvsGQPKwvsGPNIAyvCPNIAyvCPNIAyvCSQKLIECRPKMJEDYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFHZTJJDwv_UIMGyw_WNEAvEXSJplhF_WMCwpF_WMCwpF_WMCwpF_WMCwpF_WMCwpF","wrmhfeBwrmhfeBPNLnkgAHBstpjBPNGwupETRNvuqGTRNvuqGRPLqpnIRPLqpnIQPKwvsGPNIAyvCPNIAyvCPNIAyvCPNIAyvCYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFH-QFNGzs_SHNGyt-WOvutD_UKAxty_WLMHBD_WLMHBD_WLMHBD_WLMHBD_WLMHBD"],Bi=["tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeusomigewsomigew","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCCBAba9wJIGeeeuJIGeeeuJIGeeeuJIGeeeusomigewsomigewsomigewsomigew","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCCBAba9wCBAba9wVTQpppFVTQpppFsomigewsomigewsomigewsomigewsomigew","uutaaaDwvucbbCCBzbbaEEDChgfCEDBhhgDMKIjjiExwvca9AKJHa87zIHFjhgAYVRgecwsomigewsomigewsomigewsomigewsomigewsomigew","pppbbbDuut888GGFEdddCAAzdddDAzyggfAJIGjiiCDCB987FIHEba9ADByfeeBNMJdbaBpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbz","srr999FvutaaaFBAz888EEDCgggBJIGeeeEKJHjjjBIHFccbDIHF988CCAycbbDIGEfdcCpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbz","ttscccAAzyeeeCFECdddBONKeeeDFEDhhhAONLlllyOMKjjiCHGEfedCAzycccEwutihgAwutihgAwutihgApnkfdbzpnkfdbzeee655Eeee655E","qqqdddCBAzcccCHGFcccDMLJcccDNLJgggCLJHgggCKJHiiiDPOMlllDQOMgggBtsrfeeAtsrfeeAqpocbbzqpocbbzeee655Eeee655Eeee655E","rqqbbbDCBAcccDKJHgggCTRPeeeDNMKgggCKJHiihBEDCjjjEJIGjjjCPOLlllCGFDjiiFqpocbbzqpocbbzeee655Eeee655Eeee655Eeee655E","tssccczCCAfffCRQNiiiDVTQiiiETRPeeeEONKfffADCBhhhzJIGjjjCONKlllBIHFlllABAzbaaBeee655Eeee655Eeee655Eeee655Eeee655E","rrqccbCHGEffeCUSPpppEZWSoooDTROiiiDFFDdddCDCBcccDDCBgggAEECjjjDHGFhhhBGFDllkCxwv888Dxwv888Dxwv888DBAzlllzBAzlllz","zyxeeexSQOhhgGVTPxwvyVTQssrDRQNoonBFEDhhhFwwvdddAFEDgggyEDCfffCxwvdddCzzygggCCBAiiiGCBAiiiGBAzlllzBAzlllzBAzlllz","FECddcCTPLjigFWTPtsrGWUQvvuCQNKponDLJFponDHGEjjiBBAzggfACBAfffyyyxfffByxwdddEDCAiiixBAzlllzBAzlllzBAzlllzBAzlllz","FECfeeBPLHhgfFPKGrqoBWUQvvuCQNKponDLJFponDJGEjihAAzyhggzxwvdddByxweeeBwwveeeABAzcccCBBzeeeEBBzeeeEBBzeeeEAAyiiiJ","uts777EGCzjhgCLFCljhELFCljhENLJtrrAVTOponMVTOponMJHEiihxuutcccDyxweeeAssr888ArrqbbbAvvueeeyvvueeeyAAyiiiJAAyiiiJ","wtsaa9GKDzmjiyBwtigeyDAyihgGNLJtrrAWUQEDBDXUQxwuDVSMqpoFNKFcbbCxwvaa9EqqobbbDppoaaaBqppeeezxwveeeCAAyiiiJAAyiiiJ","GCyljiCTKEspmDXLDqnjDNGBtplCSQMzxvARQMqpoESQMnnlEYVOFEABWTMpooLMJCeeeDFBxbbbDywudddCuttcccDyyxdddEzzxdddIzzxdddI","HByoljCTKDzurAYLExrnFOFxvplBVQLwurBVTQrqpEVTOvusF-XQSQMB-XQSQNJVTPqqpFJIGddcACCAhhhvuttcccDyyxdddEzzxdddIzzxdddI","FAwuqoBUKEytqB_NGHzuDWJzDvpB_XQHCyE_ZTTROF-ZTNLIK_XRWTOD-XPUSLCWUNFFBzUSMyyvDMKHttrIDCAhhhxDCAhhhxzzxdddIzzxdddI","TROzusBVTQGCzD-VRMGDy-RILEyz_YTKFAC-ZVUSPzZZW-XTB_ZTUQMF-XOQOHyYVMFEzFZWOCByDQPJkkjHzzxcccFzzxcccFzzxcccFzzxcccF","TROzusBVTQGCzD_ZTRPNE-XTMJDBZWSECzB_YTFECzZWSJHFFYUQDAvD_VLLGzEZWLPNGAZWNLKFFXVOnnlKSRNoomFSRNoomFSRNoomFSRNoomF","TROzusB_YTVTQw_YTVTQw_YTIHFEXURtssHXVRjjjJVSNzxwEYQGJExy_TIJExC_VMWQJv_XMOLFAXVOponGNLJrqqwNLJrqqwNLJrqqwNLJrqqw","_YTNMKz_YTNMKz_YTNMKz--UHGEDWUQkjjDJHEhhhEMFxnlizYPEyupC_SHNHBG_TKWPHD_VMKIDDXVPAzxFNLJrqqwNLJrqqwNLJrqqwNLJrqqw","ZZYEDCDZZYEDCDZZYEDCD_ZTGFECWUQkjjDXNDyvqE_PDDxrDTLAFzsDXOFCxtFYRKKGCxWTMtsqETRNyxvHTRNyxvHTRNyxvHNLJrqqwNLJrqqw","ZZYEDCDZZYEDCDZZYEDCD_ZTGFEC_QCOGxD_QCOGxD_QDJDvBZPDICuz_RGJExz-UMMIDEWTMwwtFPOKBAyBPOKBAyBPOKBAyBPOKBAyBPOKBAyB","ZZYEDCDZZYEDCDZZYEDCDUKywsmCUKywsmC_QDqpoM_QDNHxA_RFHCxD_UJQKDyZTKLHCyWTLBAxGPOKBAyBPOKBAyBPOKBAyBPOKBAyBPOKBAyB","_WMFAxt_WMFAxtYMzOFvBYMzOFvBYMzOFvBYQHvsqG_QELEwz_SHEBvE_VJIEzAZWMROHD-XNzywE-XNzywE-XNzywEPOKBAyBPOKBAyBPOKBAyB","_YTpppI_WMFAxt_WMFAxtVKzCxrCVKzCxrC-PEvsoB_SFKDwA_UJAxtH_VLAxtHZWOQOJz_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFyPOKBAyB","_YTpppI_WMFAxt_WMFAxtXOFtroBTKAqolJ-PDpnkH_SGIDvF_VKQMFAZVMAyvGXVOzywD_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFy","_YTpppIYVStrpG_VQtqoEYOEpmkI-ODvroD-PEtqnD_TJMGAz_WMByvGZUNutrKQOMjiiDQOMjiiDQOMjiiD_YOKJFy_YOKJFy_YOKJFy_YOKJFy","XOHxuqE_RHzvqB-QGpljH_RGvsoF_PEwsoz-QFAxrC_RIEzuC_WLjihFSPLqqoAMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz_YOKJFy_YOKJFy","ZQFytnF_SIytoFXOFuqmC_SGBwrD_QGAvqy_RIAwsCZSIBxtzUQIihfDCAynnmCMLIfffzMLIfffzMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz","-THDztA-SIxsnFYPGxtpD_ULspmI-SICytCZRIusoFWRJutqCKIEjjiAIHFllkJIHFllkJIHFllkJMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz","_UIEAvA_TIFAwz_SIEAvC_VMyuqI_ULIEACXQJqnlCKHDrqoyIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJMLIfffzMLIfffzMLIfffz","_UKFBwA_SJFBxA_VLEBwB_XOJFAC_VOCywETLFolhwKHDrqoyIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJMLIfffz","_WKIEzA_VLEBxF_VLEBwB_XOJFAC_VOCywETLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJ","_WKIEzA_VLEBxF_VLEBxF_XOJFAC_VOCywETLFolhwTLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJ","_WKIEzA_VLEBxF_VLEBxF_VLEBxF_VOCywETLFolhwTLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJ"];function _r(t){let e=t.length,n=t[0].length/7,o=t.flatMap(a=>Array.from({length:n},(c,r)=>Array.from({length:7},(h,s)=>{let l=Si.indexOf(a[r*7+s])/63;return s<6?2.4*l**2.2:l})));return(a,c)=>{let r=Math.min(n-1.001,Math.max(0,a-.5)),h=Math.min(e-1.001,Math.max(0,c-.5)),s=Math.floor(r),l=Math.floor(h),i=u=>{let m=(v,g)=>o[(l+g)*n+s+v][u];return(m(0,0)*(s+1-r)+m(1,0)*(r-s))*(l+1-h)+(m(0,1)*(s+1-r)+m(1,1)*(r-s))*(h-l)};return[[i(0),i(1),i(2)],[i(3),i(4),i(5)],i(6)]}}var Ri=_r(Li),Pi=_r(Bi),bn=.00115,Or=[Math.sin(.4),Math.cos(.4)],En=[Math.cos(.36),Math.sin(.36)],Oi=(t,e,n)=>Ri((640+(n*Or[1]-t*Or[0]-.1566)/bn-150)/24,(262+(.775-e)/bn-240)/24),_i=(t,e,n)=>Pi(t/bn/8,(248.5-(e*En[0]-n*En[1])/bn-112)/8),An=[1.2,.95,.6],qi=[.31,.205,.14],yn=[1.9,1.82,1.7];function Ni(t,e,n,o,a,c){let r=a>=5&&a<=14,h=a===15,s=r?B(0,-.7,o[0]*c):0,l=Bt((e-.43)/.3),i=.054-.01*B(.55,.9,l),u=.0016,m=.15,v=.04,g=2.4,M=.62,A=.46,T=.35,k=!1,R=e0(e0([0,-1,-.15],[0,-.85,-.52],B(.05,.35,l)),[0,-.5,-.86],B(.6,.95,l));if(h)R=[0,-1,-.08],i=.064,m=.26,g=2.4;else if(r){let H=a<=8,b=B(H?.28:.26,.48,e);R=[0,-1,H?-.15-.25*b:-.1-.75*b],i=.018+.03*b,u=.0011+.001*b,m=.13+.03*b,v=0,g=5.4-2.8*b,M=.24+.38*b,k=b<.45+.4*z0(t*40,e*40,n*40),A=.86-.32*b,T=.9-.55*b;let E=B(-.2,-.75,o[2])*B(.1,.2,e);i+=.014*E,m+=.09*E}else{let H=B(-.3,-.8,o[1]);if(R=e0(R,[.1*c,-.6,-.7],H),v+=.35*H,i+=.012*H,g+=.9*B(.55,.9,l),a===2||n>.27){let b=B(.2,.75,o[2]);R=e0(e0([0,-.72,-.7],[0,-.1,-1],B(.3,.9,o[1])),[.12*c,-1,0],b),i=.052+.02*b,u=.0017,m=.17,v=.06,g=2.5}}let[C,_,S]=Oi(t,e+R[1]*i*.6,n+R[2]*i*.6);if(r){let H=B(.2,.06,e),b=B(.055,.03,e)*B(.0045,.001,Math.min(...[-.021,0,.021].map(E=>Math.abs(t-(a<=8?.08:.083)-E))))*B(-.1,.5,o[2]);C=e0(C,[.98,.76,.5],.45*H),_=e0(e0(_,[.42,.3,.18],.45*H),[.05,.035,.025],b),C=e0(C,[.16,.12,.08],b),S-=.12}let P=Math.max(s,h||r?0:B(-.4,-.9,o[1]));return{density:g,under:r?.2:.38,length:i,width:u,lift:m,hang:v,clump:M,flow:R,light:e0(C,An,P*.75),dark:e0(_,Ut(An,.5),P*.7),mean:S,deep:A,calm:T,plain:k,stray:.3}}function Hi(t,e,n,o,a,c,r,h){let s=B(.005,-.08,n),l=B(.035,.06,t)*B(.035,.005,e)*B(.035,-.01,n),i=Math.max(s*B(.05,.085,t)*B(.05,-.005,e),B(-.082,-.12,e)*B(.045,-.03,n)),u=B(.04,.06,e)*B(-.03,-.07,n),[m,v]=[t-.0855,e-.047],g=m*.314+v*.95,M=(m*.95-v*.314)/(.004+.026*Math.max(0,1-g/.075)),A=t>.052&&e>.03&&n<-.05?B(-.008,.006,g)*B(-1.25,-.95,M):0,T=[t*c,e+.035,(n-.07)*1.15],k=Math.hypot(...T)||1,R=e0(e0(T.map(Y=>Y/k),[.8*c,-.55,-.35],l),[.5*c,-.9,-.25],i),[C,_]=[t-.0387,e-.0012],[S,P]=[C*.878+_*.479,_*.878-C*.479],H=S<0?Mn.inner:Mn.outer,b=(P>0?Mn.upper:Mn.lower)*(1-Math.min(1,Math.abs(S)/H)**Ye),E=n>-.03&&t>.015?Math.hypot(Math.max(0,Math.abs(P)-b),Math.max(0,Math.abs(S)-H)):1;R=e0(R,P>0?[.45*c,1,-.4]:[.75*c,-.7,-.3],B(.011,.002,E)*B(-.017,-.006,S));let w=Math.hypot(t/.0245,(e+.0345)/.0215,(n-.114)/.021),I=a===4?e>-.085&&o[1]>-.5:o[1]<-.8&&e<-.07&&n>-.02&&t<.036||Math.abs(e+.0725)<.0045&&t>.03&&t<.0465&&n<.03&&n>-.01,F=E<(r?.0013:.0042)||w<1||(h?o[0]*c<.35-.9*Math.max(0,-o[1])||n>.05&&o[1]>-.25:I),G=.0095+.007*s+.006*l+.028*i+.009*u,K=7e-4+2e-4*s+4e-4*i,z=.12+.03*i+.1*u,$=15-3*s-5.5*i,q=.3+.2*s+.12*i,o0=.7-.12*s;n>.03&&(G=.0065,K=7e-4,z=.09,$=17,q=.15,o0=.85),G*=.45+.55*B(0,.014,E);let[Z,O,N]=_i(t+R[0]*c*G*.6,e+R[1]*G*.6,n),J=B(-.12,-.15,e*En[0]-n*En[1]),Q=a===4?B(.03,.055,n):0;Z=e0(e0(Z,An,J),yn,Q),O=e0(e0(O,Ut(An,.42),J),Ut(yn,.5),Q),N+=(.62-N)*J-.07*B(.03,.06,e);let c0=B(.008,.02,e)*B(.066,.05,e)*B(.07,.05,t),i0=Math.exp(-(((t-.021)/.0095)**2)-((e+.028)/.016)**2)*B(-.02,.01,n);if(Z=e0(Ut(Z,1-.3*c0),[.72,.47,.24],.5*i0),O=e0(Ut(O,1-.25*c0),[.3,.16,.07],.5*i0),A){let Y=B(.3,.7,M)*B(.052,.034,g),L0=B(.02,.06,g),T0=B(-.45,-.95,M)*B(.04,.01,g),B0=e0(e0(qi,[.17,.135,.112],L0),[.03,.02,.014],.8*T0);R=e0(R,e0([.3*c,1,-.1],[.95*c,.4,.2],Y),A),G=.0115+.0155*Y,K=8e-4+2e-4*Y,z=.12+.14*Y,$=13,q=.35,Z=e0(Z,e0(B0,yn,Y),A),O=e0(O,e0(Ut(B0,.34),Ut(yn,.4),Y),A),N+=(.55+.15*Y-N)*A}let p0=r?Math.max(B(.0036,.002,E),.9*B(.005,.002,E)*B(-.009,-.013,S)):B(.0012,4e-4,E);if(h){let Y=a===4?B(-.083,-.092,e):0;G=.0075,K=7e-4,z=.16,$=9,q=.35,R=n>.055?[.35*c,-1,.1]:[.55*c,-.75,-.6],Z=e0([.075,.088,.115],[.5,.5,.5],Y),O=e0([.02,.02,.022],[.09,.095,.11],Y),N=.45}else if(a===4&&n>.02){let Y=B(-.094,-.086,e)*Q;Z=e0(Z,[.26,.28,.32],.8*Y),O=e0(O,[.05,.055,.065],.8*Y)}return{density:F?0:$,under:.3,length:G,width:K,lift:z,hang:.06*i,clump:q,flow:R,light:e0(Z,[.03,.028,.027],p0),dark:e0(O,[.012,.012,.012],p0),mean:N,deep:o0,stray:.12+.14*i}}function Ui([t,e,n],o,a,c){if(c!==0&&c!==11&&!(c===10&&a===4))return null;let r=t<0?-1:1,h=a===3||a===4,s=h?Hi(Math.abs(t),e-Ee[1],n-Ee[2],o,a,r,c===11,c===10):Ni(Math.abs(t),e,n,o,a,r),l=z0(t*16+3,e*16,n*10),i=(.5*z0(t*13+7,e*13,n*13)+.35*z0(t*34,e*34+5,n*34))*B(.012,.045,s.length);s.flow=Rt(s.flow,o),s.flow=Rt(s.flow.map((g,M)=>g+i*(o[(M+1)%3]*s.flow[(M+2)%3]-o[(M+2)%3]*s.flow[(M+1)%3])),o),s.lift*=1+.4*l,s.light=s.light.map(g=>Math.max(g,.001)),s.dark=s.dark.map(g=>Math.max(g,.001));let u=(3.05/(2.8+2.05*o[1]+.55*o[1]*o[1]))**.75;s.light=Ut(s.light,1.08*u*(1+.08*l));let m=B(.7,2.2,Math.log(s.light[1]/s.dark[1]));s.dark=Pr(Ut(s.dark,(.92-.42*m-.2*B(.3,.9,o[1]))*u),Ut(s.light,.75),.6*B(.03,.016,s.length)*(h?.15+.7*B(.5,1.3,s.light[1]):s.calm));let v=Ut(Pr(s.dark,s.light,s.mean),.6+.35*B(.03,.016,s.length));return s.skin=[...v,Math.log(s.light[1]/s.dark[1])],s}var Gi=`${rn}${Zo}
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
`;var Vt={skeleton:Rr,feet:{fore:{sole:[.255,.36],under:-.075,flat:.8,push:.5,fold:1.1},hind:{sole:[-.29,-.18],under:.02,flat:.8,push:.6,fold:.75}},neck:2,head:3,jaw:4,tail:15,coat:(t,e=zs)=>Vo(t,Ui,e,5,zs*To),create(t,e,n){let o=$o(t,n,zs),a=st(t,e,{skin:Gi,coat:!0,hair:o});return a.skeleton(Rr),a.hair=o,a},dress(t,e){let n=e?.85:1;t.hair.dim(n),t.material(0,{color:[n,n,n],roughness:1}),t.material(2,{color:[.011,.015,.021],roughness:.7,metalness:.75}),t.material(10,{color:be("#0f0c0c"),roughness:.75,metalness:.5}),t.material(11,{color:[n,n,n],roughness:1}),t.material(3,{color:be("#b8ac99"),roughness:.6,glow:e?.15:0}),t.material(6,{color:be("#1c1a18"),roughness:.35}),t.material(7,{color:be("#2a1013"),roughness:.9}),t.material(8,{color:be("#c06a80"),roughness:.9}),t.material(9,{color:[1.6*n,1.52*n,1.36*n],roughness:.5})}};var V=1/2.24,J0=-.1,bt=1.45,ec=.42,Wi=0,qr=.24,Ct=-5.4,Ro=5.4,U0=-5.2,Et=4.4,D0=240,at=230,Ki=1.3,nc=3.4,Pt=bt+.22,po=128,vo=384,Nr=256,Hr=768,Ji=1/60,Bn=8,se=.3,K0=.78,Dn=y0.length*V,Ae=bt-Dn-.02,ji=y0.floor*V,S0={f:[2.05,.05],w:[1.86,-.42],g:[1.9,1.16],c:[2.12,.42]},Po=bt+.1,ne=[bt+.2,K0],Vi={w:.035,g:-.02},$i={w:{out:[S0.w,[1.79,-.1],[1.78,.35],ne],home:[ne,[1.82,.5],[1.92,0],S0.w]},g:{out:[S0.g,ne],home:[ne,[1.82,.92],S0.g]}},to={w:Jn(Vt.skeleton,Vt.feet),g:Jn(ut.skeleton,ut.feet)},Do={f:V,w:V,g:V,c:.42/.36*V},Bs={f:1.87*V,w:.98*V,g:.98*V,c:.4*V},Yi={f:"farmer",w:"wolf",g:"goat",c:"cabbage"},Ur={w:.64,g:.5},Fn={w:.66,g:.64},Gr=1.25,Xi=.65,Qi=.5,kn=1.3,sc=2.8,Wr=3*Math.PI/sc,Kr=1.2,Jr=1.1,jr=.25,Zi={hop:.17,row:.26},tl=2,mo={every:1.22,after:{f:.02,w:.16,g:.4},lasts:2.7},ol=.5,el=1.5,nl=2,Vr=.55,ke=.92,$r=.918,ze=.09,Sn=.43,Ln=.4,Ts=[ke,ze,Sn,Ln],sl=[[8,9,12],[10,11,13]].map(t=>({bones:t,joints:t.map(e=>Jt.skeleton.find(([n])=>n===e)[2])})),al=E0.high+.1,zn=[.32,.66],Cs=[Jt.skeleton[0][2],Jt.skeleton[1][2],Jt.arm.shoulder],Yr=.07,Is=.41*V,Fe={up:.12,aside:.2},Xr={at:y0.length*.973,high:y0.sheer+y0.rise+.022},rl=[E0.seat,-E0.seat].map(t=>({x:t*V,wide:.11,high:E0.high})),Tn={y:y0.floor+E0.high+.028,z:[.25,.306]},So=.3,Cn={middle:.13,wide:.49},Qr={clear:.13,dip:.145},Lo=2*Math.PI,cl=9500,il=480,Ds=900,Ss=30,ll=.8,Zr=[[-.95,-1.15,.13,.4,0],[-.62,-.92,.1,2.1,1],[-1.05,-.62,.085,4,0],[.82,-1.62,.12,1.2,0],[1.02,-1.3,.09,5.1,1],[.6,-1.95,.08,3.3,0],[-.4,-2.2,.1,.9,1],[-.85,-2.5,.08,2.6,0]];function Rs(t){let e=t;return()=>(e=e*16807%2147483647,(e-1)/2147483646)}var Ps=(t,e,n)=>{let o=Math.min(1,Math.max(0,(n-t)/(e-t)));return o*o*(3-2*o)};function In(t,e){let n=Math.imul(t,374761393)+Math.imul(e,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function Bo(t,e){let n=Math.floor(t),o=Math.floor(e),a=t-n,c=e-o,r=a*a*(3-2*a),h=c*c*(3-2*c),s=In(n,o),l=In(n+1,o),i=In(n,o+1),u=In(n+1,o+1);return s+(l-s)*r+(i-s)*h+(s-l-i+u)*r*h}var Te=t=>.09*Math.sin(.62*t-.48)+.035*Math.sin(1.7*t+1.1);function yt(t,e){let n=Math.abs(t-Te(e)),o=Math.max(0,1-(n/bt)**2),a=Ps(bt,bt+qr,n),c=.026*(Bo(t*3.1,e*3.1)-.5)+.012*(Bo(t*9.3+4,e*9.3)-.5),r=.04*(Bo(t*.9+7,e*.9)-.5)+.014*(Bo(t*3.7,e*3.7+3)-.5),h=.07*Ps(bt+qr,bt+2.6,n);return J0-ec*o**1.15+c*o+(Wi-J0)*a+(r+h)*a}var oo=new Float32Array((D0+1)*(at+1));for(let t=0;t<=at;t++)for(let e=0;e<=D0;e++)oo[t*(D0+1)+e]=yt(Ct+(Ro-Ct)*e/D0,U0+(Et-U0)*t/at);function Tt(t,e){let n=Math.min(D0-1e-4,Math.max(0,(t-Ct)/(Ro-Ct)*D0)),o=Math.min(at-1e-4,Math.max(0,(e-U0)/(Et-U0)*at)),a=Math.floor(n),c=Math.floor(o),r=n-a,h=o-c,s=c*(D0+1)+a;return(oo[s]*(1-r)+oo[s+1]*r)*(1-h)+(oo[s+D0+1]*(1-r)+oo[s+D0+2]*r)*h}function hl(){let t=new Float32Array((D0+1)*(at+1)*3),e=new Float32Array((D0+1)*(at+1)*3),n=new Uint16Array(D0*at*6),o=(Ro-Ct)/D0,a=(Et-U0)/at,c=(h,s)=>oo[Math.min(at,Math.max(0,s))*(D0+1)+Math.min(D0,Math.max(0,h))];for(let h=0;h<=at;h++)for(let s=0;s<=D0;s++){let l=h*(D0+1)+s,i=-(c(s+1,h)-c(s-1,h))/(2*o),u=-(c(s,h+1)-c(s,h-1))/(2*a),m=Math.hypot(i,1,u);t[l*3]=Ct+o*s,t[l*3+1]=oo[l],t[l*3+2]=U0+a*h,e[l*3]=i/m,e[l*3+1]=1/m,e[l*3+2]=u/m}let r=0;for(let h=0;h<at;h++)for(let s=0;s<D0;s++){let l=h*(D0+1)+s;n.set([l,l+D0+1,l+1,l+1,l+D0+1,l+D0+2],r),r+=6}return{positions:t,normals:e,indices:n,extra:null}}function tc(t,e){let n=[],o=[],a=[];for(let c=0;c<=e;c++)for(let r=0;r<=t;r++)n.push(2*r/t-1,0,2*c/e-1),o.push(0,1,0);for(let c=0;c<e;c++)for(let r=0;r<t;r++){let h=c*(t+1)+r;a.push(h,h+t+1,h+1,h+1,h+t+1,h+t+2)}return{positions:new Float32Array(n),normals:new Float32Array(o),indices:n.length/3>65535?new Uint32Array(a):new Uint16Array(a),extra:null}}function Os(t,e,n,o,a,c){let r=a-n,h=c-o,s=Math.max(0,Math.min(1,((t-n)*r+(e-o)*h)/(r*r+h*h)));return Math.hypot(t-n-s*r,e-o-s*h)}function Ls(t,e,n){let o=Math.sign(t)||1,a=o*Po;return W0.every(c=>Math.hypot(t-o*S0[c][0],e-S0[c][1])>n&&Os(t,e,o*S0[c][0],S0[c][1],a,K0)>n*.8)&&Os(t,e,o*S0.f[0],S0.f[1],o*S0.c[0],S0.c[1])>n*.8&&!(Math.abs(e-K0)<.6&&Math.abs(t)<Po+.25)}function fl(t,e){let n=Math.sign(t)||1,o=W0.reduce((a,c)=>Math.min(a,Math.hypot(t-n*S0[c][0],e-S0[c][1]),.08+1.3*Os(t,e,n*S0[c][0],S0[c][1],n*Po,K0)),Math.hypot(t-n*Po,e-K0));return Math.max(0,Math.min(1,1.25-o/.2))}var xo=(function(){let e=Rs(7),n=[],o=[],a=[],c=[],r=(s,l,i)=>Te(l)+s*(bt+i);for(let s of[-1,1]){for(let l=0,i=0;l<9&&i<600;i++){let u=-2.6+e()*4.6,m=r(s,u,-.06+e()*.14);if(Ls(m,u,.24)){let v=.025+e()*.045;n.push([m,Tt(m,u)+v*.25,u,v*1.3,v*.8,v,e()*6.3,1]);for(let g=0;g<2;g++){let M=.012+e()*.02,A=m+s*(e()-.4)*.12,T=u+(e()-.5)*.2;n.push([A,Tt(A,T)+M*.3,T,M*1.3,M*.75,M,e()*6.3,1])}l+=1}}for(let l=0,i=0;l<6&&i<600;i++){let u=s*(bt+.45+e()*1.6),m=-2.2+e()*3.9;if(Ls(u,m,.32)){let v=.025+e()*.03;n.push([u,Tt(u,m)-v*.25,m,v*1.3,v*.6,v,e()*6.3,0]),l+=1}}[-2.1,-1.35,-.45,1.75,2.2].forEach(l=>{for(let i=0;i<4;i++){let u=l+(e()-.5)*.22,m=r(s,u,-.02+e()*.09);o.push([m,Tt(m,u),u,.2+e()*.12,.02+e()*.035,(s<0?1:-1)*Math.PI/2+(e()-.5)*.9])}}),a.push([s*3.2,Tt(s*3.2,-1.2),-1.2,.3],[s*2.15,Tt(s*2.15,-2.05),-2.05,.24],[s*3.15,Tt(s*3.15,1.35),1.35,.27]);for(let l=0,i=0;l<12&&i<900;i++){let[u,m]=[s*(bt+.45+e()*1.9),-2.4+e()*4.4],v=e()<.45?1:0;if(Ls(u,m,.16)&&!a.some(([g,,M,A])=>Math.hypot(u-g,m-M)<A*1.7)){for(let g=0,M=4+Math.floor(e()*8);g<M;g++){let[A,T]=[e()*Lo,.2*e()**.7],[k,R]=[u+Math.sin(A)*T,m+Math.cos(A)*T];c.push([k,Tt(k,R),R,.045+e()*.03,v])}l+=1}}}let h=[[-3.4,-2.1,2.9,.08,.5],[-1.95,-3.1,2,.06,2.1],[-4.2,-.3,2.5,.1,4.4],[3.05,-2.2,3.1,.07,3.2],[4.1,-.6,2.5,.09,1.3],[2,-3.3,1.9,.05,5.2]].map(([s,l,i,u,m])=>[s,Tt(s,l),l,i,u,m,1-Ps(0,nc,l-U0)]);return{stones:n,cattails:o,bushes:a,flowers:c,grove:h}})();function Of(t){let e=t<520;return{target:[0,.08,.3],points:[[-2.24,J0,-.7],[2.24,J0,-.7],[-2.24,J0,1.42],[2.24,J0,1.42],[-S0.f[0],Bs.f+.3,S0.f[1]],[S0.f[0],Bs.f+.3,S0.f[1]]],margin:e?.86:.95,azimuth:0,elevation:e?.72:.56,minElevation:.2,sway:e?.05:.1,period:34,nearest:.3,farthest:1.12,roam:{x:[-2.35,2.35],y:[.08,.72],z:[-1.4,1.5]}}}var l0=t=>t.toFixed(5),qs=`vec2(${l0(2*Pt/po)}, ${l0((Et-U0)/vo)})`,_s=8,ac=`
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
`,Ns=`
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);

  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
`,go=`
uniform sampler2D uGround;

float ground(vec2 p) {
  vec2 uv = (p - vec2(${l0(Ct)}, ${l0(U0)})) / vec2(${l0(Ro-Ct)}, ${l0(Et-U0)});

  uv = (uv * vec2(${D0}.0, ${at}.0) + 0.5) / vec2(${D0+1}.0, ${at+1}.0);

  return texture(uGround, uv).r;
}

float sheltered(vec2 p) {
  return texture(uGround, (p - vec2(${l0(Ct)}, ${l0(U0)})) / vec2(${l0(Ro-Ct)}, ${l0(Et-U0)})).g;
}

vec2 waterUv(vec2 p) {
  return vec2((p.x + ${l0(Pt)}) / ${l0(2*Pt)}, (p.y - ${l0(U0)}) / ${l0(Et-U0)});
}

float edgeFade(vec2 p) {
  float d = min(min(p.x - ${l0(Ct)}, ${l0(Ro)} - p.x), ${l0(Et)} - p.y);

  return smoothstep(0.0, ${l0(Ki)}, d) * smoothstep(0.0, ${l0(nc)}, p.y - ${l0(U0)});
}
`,rc=`
float meadowSun(vec3 world, vec3 n) {
  vec2 c = abs((uLightViewProj * vec4(world, 1.0)).xy);
  float shade = smoothstep(0.62, 0.95, sheltered(world.xz + uLightDir.xz * 1.5));

  return mix(shadowAt(world, n), shade, smoothstep(0.8, 0.98, max(c.x, c.y)));
}
`,ul=`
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
`,dl=`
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
`,ml=`
in vec3 vWorld;
in vec3 vNormal;
uniform vec3 uSoil;
uniform vec3 uMud;
uniform vec3 uSand;
uniform vec3 uStone;
uniform vec4 uWorn[12];
${Ns}${Fr}
${go}${rc}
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
  float above = vWorld.y - ${l0(J0)};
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
`,pl=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aBlade;
layout(location = 4) in vec4 aVary;
uniform float uTime;
uniform float uWind;
uniform float uLean;
${go}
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
`,vl=`
in vec3 vWorld;
in vec3 vNormal;
in float vHeight;
flat in float vShade;
uniform vec3 uBase;
uniform vec3 uTip;
uniform vec3 uDry;
${go}${rc}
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
`,xl=`${gt}
uniform sampler2D uState;
uniform vec2 uTexel;
uniform float uFlow;
uniform vec4 uSource[${Bn}];
${go}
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

  for (int i = 0; i < ${Bn}; i++) {
    vec4 s = uSource[i];

    if (s.w != 0.0) {
      vec2 delta = (vUv - s.xy) / uTexel;
      float spot = exp(-dot(delta, delta) / (s.z * s.z));

      next += s.w * spot;
      foam += abs(s.w) * 55.0 * spot;
    }
  }

  vec2 world = vec2(mix(${l0(-Pt)}, ${l0(Pt)}, vUv.x), mix(${l0(U0)}, ${l0(Et)}, vUv.y));
  float wet = 1.0 - step(${l0(J0-.003)}, ground(world));

  outColor = vec4(next * wet, now.r * wet, min(foam, 1.0) * wet, 1.0);
}
`,gl=`
layout(location = 0) in vec3 aPosition;
uniform sampler2D uWaves;
uniform vec2 uTexel;
uniform float uTime;
${go}
${ac}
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
  vec3 p = vec3(mix(${l0(-Pt)}, ${l0(Pt)}, uv.x), ${l0(J0)}, mix(${l0(U0)}, ${l0(Et)}, uv.y));
  float h = texture(uWaves, uv).r * ${l0(se)};
  vec2 slope = vec2(texture(uWaves, uv + vec2(uTexel.x, 0.0)).r - texture(uWaves, uv - vec2(uTexel.x, 0.0)).r,
    texture(uWaves, uv + vec2(0.0, uTexel.y)).r - texture(uWaves, uv - vec2(0.0, uTexel.y)).r) * ${l0(se)} / (2.0 * ${qs});

  slope += fineWaves(p.xz, uTime, 1.0);

  vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y));
  vec3 light = -uLightDir.xyz;

  vBefore = bed(p, refract(light, vec3(0.0, 1.0, 0.0), 0.75));
  vAfter = bed(p + vec3(0.0, h, 0.0), refract(light, n, 0.75));
  gl_Position = vec4(waterUv(vAfter.xz) * 2.0 - 1.0, 0.0, 1.0);
}
`,wl=`
in vec3 vBefore;
in vec3 vAfter;
out vec4 outColor;

void main() {
  float before = length(dFdx(vBefore)) * length(dFdy(vBefore));
  float after = length(dFdx(vAfter)) * length(dFdy(vAfter));

  outColor = vec4(clamp(before / max(after, 1e-12), 0.0, ${_s.toFixed(1)}) / ${_s.toFixed(1)}, 0.0, 0.0, 1.0);
}
`,Ml=`
layout(location = 0) in vec3 aPosition;
uniform sampler2D uWaves;
uniform float uHasWaves;
out vec3 vWorld;
out vec2 vUv;

void main() {
  vec2 uv = aPosition.xz * 0.5 + 0.5;
  vec3 world = vec3(mix(${l0(-Pt)}, ${l0(Pt)}, uv.x), ${l0(J0)}, mix(${l0(U0)}, ${l0(Et)}, uv.y));

  world.y += texture(uWaves, uv).r * ${l0(se)} * uHasWaves;
  vWorld = world;
  vUv = uv;
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,yl=`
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
uniform vec3 uFirst;
${Ns}
${go}
${ac}
vec3 sky(vec3 r) {
  vec3 radiance = vec3(0.0);

  for (int i = 0; i < 5; i++) {
    radiance += sgFiltered(uEnv[2 * i], uEnv[2 * i + 1].rgb, r, 400.0);
  }

  return radiance;
}

// How far the ray from p along r goes in the water. (It makes more of the bed's slope than there is: towards a bank the
// water is deeper than the bed alone would have it, and away from one shallower.)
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
    vec2 slope = vec2(r - l, u - d) * ${l0(se)} / (2.0 * ${qs});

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
  // How deep it is under this point is worked out for an eye at the scene's home, wherever the reader has gone: the water
  // keeps its colours when they come nearer or walk round it.
  vec3 first = refract(-normalize(uFirst - vWorld), n, 0.75);
  float travel = march(vWorld, first) * max(-first.y, 0.15) / max(-ray.y, 0.15);
  vec3 bedPoint = vWorld + ray * travel;
  float depth = max(${l0(J0)} - bedPoint.y, 0.0);
  float caustic = uWater.z > 0.5 ? texture(uCaustics, waterUv(bedPoint.xz)).r * ${_s.toFixed(1)} : 1.0;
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
`,bl=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aTag;
layout(location = 3) in vec4 aPad;
layout(location = 4) in float aFlower;
uniform sampler2D uWaves;
uniform float uHasWaves;
uniform vec2 uTexel;
uniform float uTime;
${go}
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
    * ${l0(se)} / (2.0 * ${qs}) * uHasWaves;
  vec3 n = vec3(c * aNormal.x + s * aNormal.z, aNormal.y, -s * aNormal.x + c * aNormal.z);

  p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  p.y += dot(slope, p.xz);
  n = normalize(n - vec3(slope.x, 0.0, slope.y) * n.y);

  vec3 world = vec3(aPad.x, ${l0(J0)} + h * ${l0(se)} + 0.006, aPad.y) + p;

  vWorld = world;
  vNormal = n;
  vLocal = aPosition.xz;
  vPart = int(aTag.x + 0.5);
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,El=`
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
`,Al=`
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
`,Fl=`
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
`,oc={ahead:0,prowl:0,lunge:0,jaws:0,shake:0,sniff:0,notice:0,graze:0,low:0,gape:0,tug:0,chew:0,startle:0,away:1,buckle:0,fall:0,slump:0,aside:0,sunk:0,grief:0,aim:0,reach:0,height:0};function kl(){let t=[-1,0,0,1,0,0,-.8,.34,0,.8,.34,0,-.52,.68,0,.52,.68,0,0,1,0],e=t.map((o,a)=>a%3===2?1:0),n=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6];return{positions:new Float32Array(t),normals:new Float32Array(e),indices:new Uint16Array(n),extra:null}}var Q0=t=>t*t*(3-2*t),zl=t=>t*t*t*(t*(t*6-15)+10),Y0=t=>Math.min(1,Math.max(0,t));async function _f(){let t=await Promise.all([ha,la,ca,ia].map(Lr));return Br((function*(){let n=yield*ye(t[0]),o=yield*ye(t[1]),a=yield*ye(t[2]),c=yield*ye(t[3]);return{w:[n,yield*Vt.coat(n,36e3)],g:[o,yield*ut.coat(o,36e3)],c:[a],farmer:[c,yield*Jt.coat(c)],plants:yield*gr(),banks:yield*wn.meshes(xo)}})())}function Tl(t,e,n){let{gl:o}=t,a={w:Vt.create(t,...n.w),g:ut.create(t,...n.g),c:Ve.create(t,...n.c)},c=Jt.create(t,...n.farmer),r=st(t,hs.mesh()),h=st(t,hs.lid(),{mask:!0}),s=Qt.mesh(),l=[0,1,2,3].map(()=>st(t,s)),i=st(t,fs.mesh()),u=wn.create(t,n.banks,J0),m=wr(t,{trees:xo.grove,bushes:xo.bushes},n.plants),v=new Float32Array(oo.length*2);oo.forEach((d,p)=>{v[p*2]=d,v[p*2+1]=m.shelter(Ct+(Ro-Ct)*(p%(D0+1))/D0,U0+(Et-U0)*Math.floor(p/(D0+1))/at)});let g=[...Object.values(a),c,r,h,...l,i,...u,m],M=t.text.batch(56),A={world:!1,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:.2},T=Object.fromEntries([...W0,"ink"].map(d=>[d,new Float32Array(3)])),k=new Float32Array(4),R=new Float32Array(Bn*4),C=new Float32Array(48),_=new Float32Array(Ds*8),S=new Float32Array(Zr.flat()),P=new Float32Array(Ss*4),H=Rs(23),b=Object.fromEntries(W0.map(d=>[d,{x:0,y:0,z:0,yaw:0,calm:1,walk:0,sit:0,bend:0,holding:!1,carried:!1,stoop:null,lift:0,back:0,aboard:!1,hops:!1,leap:null,stood:[0,0],foot:null,cheer:null,...oc}])),E={f:!1,w:!1,g:!1,c:!1,boat:!1},w={start:-10,x:0,z:0,heading:0,splashed:!0},I={x:1e9,z:1e9},F={},G=e&&e.palette||{},K=e&&e.state||0,z=null,$=[],q=null,o0=!1,Z=null,O=null,N=ot(K,"f")?Ae:-Ae,J=J0,Q=0,c0=0,i0=0,p0=-10,Y=0,L0=0,T0=3,B0=0,k0=null,A0=null,j0=null,rt=!0;t.floor.height=J0-ec-.6,t.floor.footprint=[0,0,.01,.01],t.floor.contact=0,t.floor.reach=.01,t.floor.pool=.01,t.floor.shadowReach=.01,t.bounds.center=[0,.2,-.3],t.bounds.radius=3.7,t.reflection={height:J0};let $t=(function(){let p=Rs(11),f=[[],[]],y=(L,D,U,X,n0,a0=p()*Lo,w0=0)=>{f[Math.abs(L-Te(D))<bt+.36?0:1].push(L,D,U,a0,p(),X,n0,w0)},x=0;for(;x<cl;){let L=(p()-.5)*8.6,D=-4.4+p()*7,U=yt(L,D)-J0,X=fl(L,D),n0=Y0(1.4*Bo(L*1.3+4,D*1.3)+.7*Bo(L*4.2,D*4.2)-.55);U<.01+.08*Bo(L*7,D*7)||p()<.45*X+(U<.09?.35:0)+(D<-2.6?.4:0)||(y(L,D,(.03+.034*n0+.008*p())*(1-.68*X),.012+.022*p(),.45+.6*p()),x+=1)}W0.forEach(L=>[-1,1].forEach(D=>{for(let U=0;U<90;U++){let[X,n0]=[p()*Lo,.21*Math.sqrt(p())];y(D*S0[L][0]+Math.sin(X)*n0,S0[L][1]+Math.cos(X)*n0,.015+.011*p()+.04*n0,.014,.35+.5*p())}}));let W=[...xo.grove,...xo.grove,...xo.grove,...xo.bushes];for(let L=0;L<il;L++){let[D,,U,X]=W[L%W.length],n0=p()*Lo,a0=p()**2,w0=X*(L%W.length<3*xo.grove.length?.064+.06*a0:.75+.5*a0);y(D+Math.sin(n0)*w0,U+Math.cos(n0)*w0,.06+(.08-.05*a0)*p(),.012,.5)}for(x=0;x<Ds;){let L=p()<.5?-1:1,D=-2.8+p()*5.4,U=Te(D)+L*(bt-.05+p()**1.5*.17);if(Math.abs(D-K0)<.62)continue;let X=x*8;_[X]=U,_[X+1]=D,_[X+2]=.1+p()*.15,_[X+3]=p()*Math.PI,_[X+4]=p(),_[X+5]=p(),_[X+6]=(L<0?1:-1)*Math.PI/2+(p()-.5)*1.3,_[X+7]=.0028+p()*.0025,x+=1}for(let L=0;L<Ss;L++)P[L*4]=(p()-.5)*5.6,P[L*4+1]=-2+p()*3.6,P[L*4+2]=.12+p()*.45,P[L*4+3]=p();return f.map(L=>new Float32Array(L))})(),G0=kr(t,{land:`${Ns}${go}${ul}`,tufts:$t});[...W0.flatMap(d=>[-1,1].map(p=>[p*S0[d][0],S0[d][1],.17,.25])),[-Po-.05,K0,.26,.6],[Po+.05,K0,.26,.6]].forEach((d,p)=>C.set(d,p*4));let nt=(d,p)=>G[d]||p,d0=d=>Kt(d,[]),dt=(d,p,f)=>d.map((y,x)=>y+(p[x]-y)*f);function ct(){let{colors:d,dark:p}=t,f=x=>d0(x).map((W,L)=>W*(p?[.36,.52,.62][L]:1));F.soil=d0(p?"#3a2b20":"#7a5c3e"),F.mud=d0(p?"#251c15":"#4d3b2b"),F.sand=d0(p?"#5f513d":"#c2a87c"),F.stone=d0(p?"#55524e":"#8e8a84"),F.weed=d0(p?"#16261a":"#3e5a2e"),F.reedBase=f("#3f5426"),F.reedTip=f("#97a35c"),F.reedDry=f("#c9b46a"),F.scatter=d0(p?"#0d2b2c":"#2f6058"),F.absorb=[1.55,.62,.72],F.foam=p?[.5,.56,.62]:[.95,.97,1],F.pad=p?[.0351,.1584,.0414]:[.0671,.239,.0328],F.petal=d0(p?"#f1dbe6":"#fff0f5").map(x=>x*(p?.8:1)),F.heart=d0("#f3c63c"),F.red=d0(d.red),F.warm=d0(d.yellow),F.ink=d0(p?d.text:d.ink),F.item=Object.fromEntries(W0.map(x=>[x,d0(nt(x,"#888888"))])),Vt.dress(a.w,p),ut.dress(a.g,p,o0),Ve.dress(a.c,p),Jt.dress(c,p,dt([.42,.08,.02],F.item.f,.35)),r.material(0,{color:d0(nt("boat",p?"#d98a12":"#9a4a12")),roughness:.42,detail:[1,14,5e-4,0]}),r.material(1,{color:d0(p?"#8a613d":"#b58552"),roughness:.75,detail:[1,14,5e-4,0]}),r.material(2,{color:d0(p?"#7a5636":"#a87a4b"),roughness:.8,detail:[1,9,6e-4,1]}),r.material(3,{color:d0("#4a3222"),roughness:.55,detail:[1,30,4e-4,2]}),r.material(4,{color:d0("#3a3a3c"),roughness:.35,metalness:1}),r.material(5,{color:d0("#4a3222"),roughness:.55,detail:[1,30,4e-4,3]}),r.material(6,{color:d0(p?"#8a613d":"#b58552"),roughness:.7,detail:[1,14,5e-4,4]}),l.forEach(x=>{x.material(0,{color:d0(p?"#a98458":"#cfa877"),roughness:.6,detail:[1,24,4e-4,4]}),x.material(1,{color:d0("#3b2a1d"),roughness:.5,detail:[2,40,8e-4,0]})}),i.material(0,{color:d0("#4b6a5c"),roughness:.3,metalness:.3}),i.material(1,{color:d0("#e3e8e6"),roughness:.22,metalness:.6}),i.material(2,{color:d0("#d27a40"),roughness:.5,translucency:.5}),i.material(3,{color:d0("#101012"),roughness:.1}),u.forEach(x=>wn.dress(x,p)),m.dress(p),G0.dress(p);let y=p?[.05,.08,.16]:[0,0,0];g.forEach(x=>x.rim.set(y)),a.c.rim.fill(0),Oe(p?d.surface:d.surface2,A.halo),A.halo[3]=.92,W0.forEach(x=>Oe(nt(x,"#888888"),T[x])),Oe(p?d.text:d.ink,T.ink),t.fog=p?.02:0,rt=!0}function ae(){((p,f,y)=>y.forEach((x,W)=>{let[L,D,U,X,n0,a0]=f[x];p.joint(W+1,L,D,U,X,n0,a0,0)}))(i,fs.joints,["tail"])}let Ot=(d,p)=>[p*S0[d][0],S0[d][1]],mt=d=>d<0?1.2:-1.2,Ce=()=>J+ji,X0=d=>d*Math.PI/2,re=d=>d-Lo*Math.round(d/Lo);function Ie(d){if(!z)return(ot(K,"f")?1:-1)*Ae;let p=Y0((d-z.rowStart)/(z.rowEnd-z.rowStart)),f=.016*Math.sin(Math.PI*p)*Math.sin(Wr*(d-z.rowStart));return z.from*Ae+(z.to-z.from)*Ae*Y0(Q0(p)+f)}function Hs(d,p,f){let y=d,x=-d,W=p.find(j=>j!=="f")||null,L=W&&W!=="c"?W:null,D=W==="c",U={},X={},n0={},a0=[],w0=[],r0=j=>({ground:j}),t0=j=>({boat:j}),v0=j=>r0([j*Po,K0]),F0=j=>r0([j*ne[0],ne[1]]),R0=(j,s0)=>Math.atan2(s0[0]-j[0],s0[1]-j[1]),u0=(j,s0,M0,P0={})=>{let V0=X[j]||0,I0={t0:V0,t1:V0+M0,kind:s0,faced:n0[j]??mt(y),...P0};return(U[j]=U[j]||[]).push(I0),X[j]=I0.t1,n0[j]=I0.yaw??X0(-y),I0},O0=(j,s0,{face:M0,holding:P0=!1}={})=>{let[V0,I0]=[j,s0].map(It=>It.ground||[It.boat*V,K0]),vt=M0??R0(V0,I0);return{way:za({from:V0,to:I0,faces:[n0.f??mt(y),vt],unit:V,floor:j.ground?Tt:()=>0,hurdles:j.ground?[]:rl}),aboard:!j.ground,yaw:vt,holding:P0}},h0=(j,s0,M0)=>{let P0=O0(j,s0,M0);u0("f","walk",P0.way.lasts,P0)},C0=(j,s0,M0)=>{let P0=[j,s0].map(I0=>{let{y:vt,pitch:It}=I0.ground?ts({x:I0.ground[0],z:I0.ground[1],yaw:X0(-y)},Tt,V).feet[0]:{y:ze,pitch:0};return{high:vt-ze,slope:It}}),V0=u0("f","step",Gr,{from:j,to:s0,holding:M0,levels:P0});a0.push(V0.t0+.5*Gr)},pt=(j,s0,M0,P0,V0)=>{let I0=X[j]||0,vt=qe($i[j][M0].map(([Wt,ie])=>[s0*Wt,ie]),{speed:Ur[j],from:P0,to:V0}),It=u0(j,"roam",vt.lasts+Ne*Fn[j],{way:vt,yaw:V0});return w0.push({begin:I0,end:M0==="out"?It.t1:1/0,period:Fn[j],first:He(I0,I0+vt.lasts,Fn[j]),at:Wt=>vt.at(Wt-I0),unit:V}),It},At=(j,s0,M0,P0,V0)=>{let[I0,vt,,It]=Go[s0].times,Wt=u0(j,"leap",Vn(Go[s0]),{how:s0,from:M0,to:P0,stands:V0});return a0.push(s0==="out"?Wt.t0+I0+vt/2:Wt.t1-It),Wt},it=(j,s0)=>{let M0=Math.hypot(s0[0]-j[0],s0[1]-j[1])||1;return[j[0]+(s0[0]-j[0])/M0*Is,j[1]+(s0[1]-j[1])/M0*Is]},x0=y*E0.seat,g0=y*(E0.seat+zn[0]),N0=y*(Is/V-E0.cabbage);if(f){let{hop:j,row:s0}=Zi;return p.forEach(M0=>{let P0=M0==="f"?x0:M0==="c"?-y*E0.cabbage:-y*E0.cargo,V0=X0(M0==="f"?y:-y);u0(M0,"hop",j,{from:r0(Ot(M0,y)),to:t0(P0),yaw:V0}),u0(M0,"ride",s0,{at:t0(P0),yaw:V0,seated:M0==="f"}),u0(M0,"hop",j,{from:t0(P0),to:r0(Ot(M0,x)),yaw:mt(x)})}),{plan:U,rowStart:j,rowEnd:j+s0,putOut:j,ship:j,arrives:2*j+s0,end:2*j+s0,landings:[j,j+s0],roams:w0,from:d}}let Z0=Ot("f",y);if(L){let j=pt(L,y,"out",mt(y),X0(-y)),[s0,M0]=F0(y).ground,P0=t0(y*Vi[L]),V0=At(L,"in",F0(y),P0,De(L,{x:s0,z:M0,yaw:X0(-y)},yt(s0,M0),w0[0],j.t1));At(L,"over",P0,t0(-y*E0.cargo));let I0=V0.t1+.65-O0(r0(Z0),v0(y),{face:X0(-y)}).way.lasts;I0>0&&u0("f","wait",I0,{at:r0(Z0),yaw:mt(y)})}else if(D){let j=Ot("c",y),s0=it(j,Z0);h0(r0(Z0),r0(s0)),u0("f","bend",kn,{at:r0(s0),yaw:R0(s0,j),act:"lift",spot:r0(j)}),Z0=s0}h0(r0(Z0),v0(y),{holding:D,face:X0(-y)}),C0(v0(y),t0(y*E0.near),D),D?(h0(t0(y*E0.near),t0(N0),{holding:D}),u0("f","bend",kn,{at:t0(N0),yaw:X0(-y),act:"set",spot:t0(-y*E0.cabbage)}),h0(t0(N0),t0(g0))):h0(t0(y*E0.near),t0(g0),{face:X0(y)}),u0("f","sit",Xi,{from:t0(g0),to:t0(x0),yaw:X0(y)});let ce=X.f+Kr-jr,so=ce+sc,_o=so+.05;if(u0("f","ride",so+Jr-jr-X.f,{at:t0(x0),yaw:X0(y),seated:!0}),L){u0(L,"ride",_o-X[L],{at:t0(-y*E0.cargo),yaw:X0(-y)});let[j,s0]=F0(x).ground;At(L,"out",t0(-y*E0.cargo),F0(x),De(L,{x:j,z:s0,yaw:X0(x)},yt(j,s0))),pt(L,x,"home",X0(x),mt(x))}u0("f","stand",Qi,{from:t0(x0),to:t0(g0),yaw:X0(y)}),D?(h0(t0(g0),t0(N0)),u0("f","bend",kn,{at:t0(N0),yaw:X0(-y),act:"lift",spot:t0(-y*E0.cabbage)}),h0(t0(N0),t0(-y*E0.near),{holding:D})):h0(t0(g0),t0(-y*E0.near)),C0(t0(-y*E0.near),v0(x),D);let ao=v0(x).ground;if(D){let j=Ot("c",x),s0=it(j,ao);h0(r0(ao),r0(s0),{holding:D}),u0("f","bend",kn,{at:r0(s0),yaw:R0(s0,j),act:"set",spot:r0(j)}),ao=s0}if(h0(r0(ao),r0(Ot("f",x)),{face:mt(x)}),D){let j=U.f.filter(I0=>I0.kind==="bend"),s0=j.map(I0=>(I0.t0+I0.t1)/2),M0=[r0(Ot("c",y)),t0(-y*E0.cabbage),r0(Ot("c",x))],[P0,V0]=[mt(y)-j[0].yaw,mt(x)-j[3].yaw];U.c=[{t0:0,t1:s0[0],kind:"rest",at:M0[0],yaw:mt(y)},{t0:s0[0],t1:s0[1],kind:"carried",from:P0,to:P0},{t0:s0[1],t1:s0[2],kind:"rest",at:M0[1],yaw:X0(-y)+P0},{t0:s0[2],t1:s0[3],kind:"carried",from:P0,to:V0},{t0:s0[3],t1:s0[3]+.01,kind:"rest",at:M0[2],yaw:mt(x)}]}return{plan:U,rowStart:ce,rowEnd:so,putOut:Kr,ship:Jr,arrives:X.f,end:Math.max(...Object.values(X),_o+1),landings:a0,roams:w0,from:d}}function De(d,p,f,y=null,x=0){let{legs:W}=to[d],[L,D]=[Math.cos(p.yaw),Math.sin(p.yaw)],U=(n0,a0)=>(Tt(n0,a0)-f)/V,X=W.map(({aside:n0,sole:a0})=>U(p.x+(L*n0+D*a0[1])*V,p.z+(-D*n0+L*a0[1])*V));return{stance:va(to[d],(X[0]+X[1])/2,(X[2]+X[3])/2),feet:y?ga(to[d],x,y).map(({x:n0,z:a0,air:w0,step:r0},t0)=>{let[v0,F0]=[(n0-p.x)/V,(a0-p.z)/V];return[U(n0,a0),D*v0+L*F0,L*v0-D*F0-W[t0].aside,w0,r0]}):W.map(({sole:n0},a0)=>[X[a0],n0[1],0,0,0])}}let Rn=(d,p=0)=>({stance:{height:p,ahead:0,pitch:0},feet:to[d].legs.map(({sole:f})=>[p,f[1],0,0,0])}),cc=({stance:d,feet:p},f)=>({stance:{...d,height:d.height+f},feet:p.map(([y,...x])=>[y+f,...x])}),b0=new Float32Array(3),q0=new Float32Array(3);function Gt(d,p,f){return d.ground?(f[0]=d.ground[0],f[2]=d.ground[1],f[1]=yt(f[0],f[2])):(f[0]=Ie(p)+d.boat*V,f[1]=Ce(),f[2]=K0),f}function ic(d,p){let f=b[d],y=z.plan[d],x=y[y.length-1];for(let D=0;D<y.length;D++)if(p<y[D].t1){x=y[D];break}let W=x.t1-x.t0,L=Y0((p-x.t0)/Math.max(1e-6,W));if(Us(f),p>=x.t1&&x===y[y.length-1]&&x.kind!=="ride"){let[D,U]=Ot(d,z.to);f.x=D,f.z=U,f.y=yt(D,U),f.yaw=mt(z.to);return}if(d==="f"){let D=y[0].kind==="wait"?y[0].t1:0;f.calm=1-Q0(Y0(Math.min((p-D)/.4,(z.arrives-p)/.5)))}switch(x.kind){case"wait":case"rest":case"ride":case"bend":{Gt(x.at,p,b0),f.x=b0[0],f.y=b0[1],f.z=b0[2],f.aboard=x.at.boat!==void 0,x.yaw!==void 0&&(f.yaw=x.yaw),x.kind==="ride"&&(f.sit=x.seated?1:0),x.kind==="bend"&&(f.bend=Q0(Y0(Math.min(L,1-L)/.42)),f.stoop=x,f.holding=x.act==="lift"?L>=.5:L<.5,f.grasp=f.holding?1:Q0(Q0(Y0((x.act==="lift"?L:1-L)/.46))));break}case"step":{Gt(x.from,p,b0),Gt(x.to,p,q0);let D=Ie(p)+Math.sign(x.from.boat||x.to.boat)*Xr.at*V,[U,X]=[x.from,x.to].map((a0,w0)=>a0.ground?x.levels[w0].high*V:Ce()),n0=(X-U)/V;f.step=rr(L,{far:Math.abs(q0[0]-b0[0])/V,rise:n0,rail:{at:Math.abs(D-b0[0])/V,high:(J-U)/V+Xr.high},slopes:x.levels.map(({slope:a0})=>a0),leg:Ts}),f.aboard=(L<.5?x.from:x.to).boat!==void 0,f.poise=Math.sin(Math.PI*L),f.x=b0[0]+Math.sign(q0[0]-b0[0])*f.step.hips*V,f.y=U,f.z=K0,f.yaw=X0(z.to),f.holding=!!x.holding,f.grasp=f.holding?1:0;break}case"walk":{let D=x.way.at(p-x.t0),U=x.aboard?Ie(p):0;f.x=U+D.x+Math.cos(D.yaw)*D.sway*V,f.z=D.z-Math.sin(D.yaw)*D.sway*V,f.y=x.aboard?Ce():yt(f.x,f.z),f.yaw=D.yaw,f.walk=D.walk,f.aboard=x.aboard,f.foot={...D,over:U},f.holding=x.holding,f.grasp=f.holding?1:0;break}case"sit":case"stand":{let D=zl(L);Gt(x.from,p,b0),Gt(x.to,p,q0),f.x=b0[0]+(q0[0]-b0[0])*D,f.y=b0[1],f.z=b0[2],f.yaw=x.yaw,f.aboard=!0,f.sit=x.kind==="sit"?D:1-D;break}case"roam":{let D=x.way.at(p-x.t0);f.x=D.x,f.z=D.z,f.y=yt(f.x,f.z),f.yaw=D.yaw,f.walk=D.walk;break}case"leap":{Gt(x.from,p,b0),Gt(x.to,p,q0);let D=(q0[1]-b0[1])/V;f.leap=$n(L*W,Go[x.how],{far:Math.abs(q0[0]-b0[0])/V,from:x.from.ground?x.stands:Rn(d),to:x.to.ground?cc(x.stands,D):Rn(d,D),body:to[d]}),f.x=b0[0]+Math.sign(q0[0]-b0[0])*f.leap.gone*V,f.y=b0[1],f.z=K0,f.yaw=X0(z.to);break}case"hop":{Gt(x.from,p,b0),Gt(x.to,p,q0);let D=Q0(L);for(let U=0;U<3;U++)f["xyz"[U]]=b0[U]+(q0[U]-b0[U])*D;f.y+=(.06+.12*Math.hypot(q0[0]-b0[0],q0[2]-b0[2]))*Math.sin(Math.PI*L),f.yaw=x.faced+re(x.yaw-x.faced)*D,f.aboard=!0,f.hops=!0,d==="f"&&(f.sit=x.to.boat!==void 0?L:1-L);break}default:f.carried=!0,f.turned=x.from+re(x.to-x.from)*Q0(L)}}function Us(d){d.calm=1,d.walk=0,d.sit=0,d.bend=0,d.step=null,d.poise=0,d.leap=null,d.aboard=!1,d.hops=!1,d.foot=null,d.cheer=null,d.holding=!1,d.grasp=0,d.carried=!1,d.stoop=null,Object.assign(d,oc)}function eo(d,p,f,y){for(let x=0;x<Bn;x++)if(R[x*4+3]===0){R[x*4]=(d+Pt)/(2*Pt),R[x*4+1]=(p-U0)/(Et-U0),R[x*4+2]=f,R[x*4+3]=y,B0=1;return}}function Gs(){let d=t.still,p=z?z.u:0;J=J0+(d?0:.004*Math.sin(Y*1.7)+.002*Math.sin(Y*3.1+1)),N=Ie(p),Q=z&&p>z.rowStart&&p<z.rowEnd?1:0,c0=z?Y0(1+Math.min((p-z.rowStart)/z.putOut,(z.rowEnd-p)/z.ship)):0,i0=z?Wr*Math.max(0,Math.min(p,z.rowEnd)-z.rowStart)+Math.PI/2:Math.PI/2;for(let f=0;f<W0.length;f++){let y=W0[f],x=b[y];if(z&&z.plan[y])ic(y,p);else{let W=ot(K,y)?1:-1,[L,D]=Ot(y,W);Us(x),x.x=L,x.z=D,x.y=yt(L,D),x.yaw=mt(W)}if(q&&q.there.includes(y)&&q.plan.pose(y,Math.max(0,q.u),x),x.stood[0]=x.x,x.stood[1]=x.z,x.aside&&(x.x+=x.aside*Math.cos(x.yaw)*V,x.z-=x.aside*Math.sin(x.yaw)*V),q&&q.there.includes(y)&&(x.y=yt(x.x,x.z)),Z&&y!=="c"){let W=Y-Z.start-mo.after[y],L=Math.floor(W/mo.every),D=W-L*mo.every;if(L>=0&&L<tl&&D<(y==="f"?lr:Vn(Go.joy)))if(y==="f")x.cheer=hr(D);else{let U=De(y,x,x.y);x.leap=$n(D,Go.joy,{far:0,from:U,to:U,body:to[y]})}}}if(z&&!d)for(let f=0;f<z.landings.length;f++)p>=z.landings[f]&&!z.splashed[f]&&(z.splashed[f]=!0,p0=Y,eo(N,K0,3.4,-.012));if(q&&(q.eaten=q.plan.eaten(q.u),!q.seen&&!d&&(!z||z.u>=z.arrives)&&(q.seen=q.u),b.f.grief=z&&z.u<z.arrives?0:Q0(Y0((q.u-Math.max(q.plan.told,q.seen))/.6))),z&&(z.rate>0?p>=z.end:p<=0))if(z=null,$.length){let{next:f,back:y}=$.shift();Nn(f,!1,y,!1),Qs()}else K===Gn&&!d&&(Z={start:Y});Pe[0]=b.f.x,Pe[1]=b.f.y+.4,Pe[2]=b.f.z,hc(),gc(),Mc()}let Oo=new Float32Array(6),Se=new Float32Array(3);function lc(d,p,f,y,x=0){let W=b.f,L=Math.cos(W.yaw),D=Math.sin(W.yaw);return y[x]=W.x+(L*d+D*(f-W.back))*V,y[x+1]=W.y+W.lift+p*V,y[x+2]=W.z+(-D*d+L*(f-W.back))*V,y}function Pn(d,p,f){let y=b.f,x=Math.cos(y.yaw),W=Math.sin(y.yaw),L=(d-y.x)/V,D=(f-y.z)/V;return[x*L-W*D,(p-y.y-y.lift)/V,W*L+x*D+y.back]}function hc(){let d=t.still?0:Y,p=Z?Q0(Y0((Y-Z.start)/.45))*Q0(Y0((Z.start+mo.lasts-Y)/.45)):0;no.dt=Math.max(0,Y-no.at),no.at=Y,vc(),["w","g"].forEach(f=>dc(f,d)),mc(d,p),pc(),xc(d),W0.forEach(f=>{(f==="f"?c:a[f]).glow(O===f?t.dark?.2:.08:0)})}let no={w:1,g:1,at:0,dt:0};function fc(d,p){return no[d]=t.still?p:no[d]+(p-no[d])*(1-Math.exp(-6*no.dt)),no[d]}let Ws=(d,p)=>Math.max(-1.2,Math.min(1.2,re(Math.atan2(p.x-d.x,p.z-d.z)-d.yaw)));function uc(d){let p=b[d];if(p.leap)return{...p.leap,ahead:0,u:0};let f=q&&q.there.includes(d),y=f?Math.max(0,q.u):z?z.u:0,x=f?q.plan.roams[d]:z&&z.plan[d]&&z.roams.find(w0=>y>=w0.begin&&y<=w0.end),[W,L]=p.stood,{stance:D,feet:U}=p.aboard?Rn(d):De(d,{x:W,z:L,yaw:p.yaw},yt(W,L),x||null,y),X=x?(y-x.begin)/x.period+x.first:0,n0=xa(to[d],X,p.walk),a0={height:D.height+n0.height-.08*p.prowl-.03*p.lunge-.07*p.buckle-.03*p.graze*p.low,ahead:p.ahead,pitch:D.pitch+n0.pitch+.06*p.lunge+.12*p.graze*p.low};return U[0][0]+=.05*p.lunge,U[0][1]+=(p.ahead+.12)*p.lunge,{...a0,legs:wa(to[d],a0,D.pitch,p.walk,U),push:0,reach:0,u:X}}function dc(d,p){let f=b[d],y=a[d],x=f.walk,W=d==="w",{height:L,ahead:D,pitch:U,legs:X,push:n0,reach:a0,u:w0}=uc(d),r0=f.slump,t0=1-r0;to[d].legs.forEach(({bones:R0,front:u0},O0)=>{let h0=O0%2?-1:1,[C0,pt]=u0?[h0>0?-.12:-.3,h0>0?.3:.12]:[h0>0?.05:.2,.12],[At,it,x0]=X[O0].slice(R0.length);R0.forEach((g0,N0)=>y.pose(g0,X[O0][N0]*t0+[C0,pt,-.1][N0]*r0,0,N0?0:x0*t0-f.away*r0*(h0===f.away?.3:.1))),y.shift(R0[0],-At*Math.sin(x0)*t0,At*Math.cos(x0)*t0,it*t0)}),y.pose(1,U,0,f.fall),f.lift=(L+f.sunk)*V,y.place(f.x+Math.sin(f.yaw)*D*V,f.y+f.lift,f.z+Math.cos(f.yaw)*D*V,f.yaw),y.scale(Do[d],Do[d],Do[d]);let v0=.05*x*Math.sin(2*Lo*w0)*(1-.6*f.prowl)-.5*U-.1*n0+.14*a0,F0=fc(d,(1-x)*(1-f.lunge)*(1-f.notice)*(1-f.prowl)*(f.leap?0:1));if(W){let R0=(.3*Math.sin(p*.31)+.85*Math.max(-1,Math.min(1,-2*Math.sin(f.yaw)))*Q0(Y0(2.2*Math.sin(p*.19+.9)-.9)))*F0*(1-f.sniff),u0=Ws(f,b.g)*Math.max(f.notice,.8*f.prowl*(1-f.lunge)),O0=(.24+.05*Math.sin(p*9)*(1-.6*x))*(1-.85*Math.max(f.prowl,f.notice))*(1-.6*f.sniff);y.pose(Vt.neck,.05*Math.sin(p*.7)*F0+.34*f.prowl+.12*f.lunge+.85*f.sniff+v0,.4*R0+.45*u0+.16*f.shake*Math.sin((q?q.u:0)*30+1),.1*f.shake*Math.sin((q?q.u:0)*30)),y.pose(Vt.head,.16-.26*f.prowl-.1*f.lunge+.2*f.sniff+.02*Math.sin(p*.9),.6*R0+.5*u0,.04*Math.sin(p*.43)*F0),y.pose(Vt.jaw,Math.max(.02,O0+f.jaws),0,0),y.pose(Vt.tail,.12+.15*x+.1*f.prowl+.5*n0,Math.sin(p*(Z?15:3))*(Z?.5:.16)*(1-.5*x)*(1-f.prowl),0)}else{let R0=Math.max(f.chew,(1-x)*(1-f.graze)*(1-f.startle)*t0),u0=.36*Math.sin(p*.23+1)*F0*(1-f.graze)+.42*f.startle*Ws(f,b.w),O0=Math.max(0,Math.sin(p*.83+2))**6*Math.sin(p*24),h0=.05*Math.sin(p*.5)*F0+v0-.22*f.startle+.3*f.buckle,C0=.03*Math.sin(p*.37+2)*F0+.12*f.startle;if(f.graze>0){let pt=f.height/V-L-Vr,At=f.reach/V,[it,x0]=ar(pt*Math.cos(U)+At*Math.sin(U)+Vr-ut.root[0],At*Math.cos(U)-pt*Math.sin(U)-ut.root[1],ut.poll,ut.mouth);h0+=(it-.06*f.tug-h0)*f.graze,C0+=(x0-.12*f.tug-C0)*f.graze}y.pose(ut.neck,h0*t0+.1*r0,(.45*u0+.4*f.aim*f.graze)*t0-f.away*.22*r0,0),y.pose(ut.head,C0*t0+.12*r0,(.55*u0+.6*f.aim*f.graze+.1*f.tug*Math.sin(f.low*40))*t0-f.away*.16*r0,.05*Math.sin(p*.41)*F0),y.pose(ut.jaw,(.01+.07*Math.max(0,Math.sin(p*(f.chew?11:5.2)))*R0+.34*f.gape+.2*f.startle)*t0+.05*r0,.05*Math.sin(p*(f.chew?5.5:2.6))*R0,0),y.pose(ut.tail,(.12+.2*Math.abs(O0)+(Z?.6:0)+.3*f.startle)*t0-.5*r0,.45*O0*t0,0),o0!==f.slump>.5&&(o0=!o0,ut.dress(y,t.dark,o0))}}function mc(d,p){let f=b.f,{bend:y,high:x,point:W}=f.cheer||{bend:0,high:0,point:0},L=f.aboard?Ce():0,D={sway:0,list:0,twist:0,swing:0,lead:0,over:0,...f.foot||ts(f,f.aboard?()=>0:Tt,V,.7*W)},U=Ms(f.bend,Ts,Cs),X=f.sit>0&&[.2,.42].map(x0=>{let g0=f.sit*Q0(Y0((c0-x0)/.55));return pn(ze-$r+($r-al)*f.sit+.018*g0,zn[0]*f.sit+(zn[1]-zn[0])*g0,Sn,Ln,-.26*g0)}),n0=f.calm*(1-f.walk)*(1-f.sit)*(1-p),a0=.045*n0+D.list,w0=X||(f.step?f.step.legs:[[0,0,0],[0,0,0]]),r0=f.hops?1:X?1-f.calm*(1-Y0(8*f.sit)):Q0(Y0(3*f.poise)),t0=Math.min(...(X||[[U.thigh-.66*y,U.knee+1.24*y]]).map(([x0,g0])=>vn(x0,g0,Sn,Ln)[0])),v0=f.sit*Q0(c0),F0=(1-Math.sin(i0))/2,u0=.8*(f.sit*Q0(Y0(Math.min(c0/So,(.84-c0)/.42))))+(.34-.58*F0)*v0,O0=.4*u0+U.pelvis,h0=(D.hips-ke+x-.0042*n0)*V+L-f.y,C0=(-(ke-ze)-t0-(Cs[0][1]-ke)*(1-Math.cos(O0)))*V;f.lift=f.step?h0+((f.step.height-ke)*V-h0)*r0:h0*(1-r0)+C0,f.back=U.back,c.place(f.x-Math.sin(f.yaw)*f.back*V,f.y+f.lift,f.z-Math.cos(f.yaw)*f.back*V,f.yaw),c.scale(V,V,V),c.pose(1,O0,D.twist,a0),c.pose(2,.04*f.walk+.2*f.poise+Yr*f.grasp+U.chest+.55*Math.sin(Math.PI*f.sit)*(1-v0)+.6*u0+.3*y,-.8*D.twist+.3*D.lead,-1.5*a0),c.pose(3,.4*Math.sin(Math.PI*f.bend)-.12*f.bend-.1*v0+.16*f.grief,.22*Math.sin(d*.45)*(1-f.walk)*(1-v0)*(1-f.bend)*(1-f.grief)+.2*Math.sin(d*2.6)*f.grief+.5*D.lead,.8*a0);let pt=Float32Array.from(c.bone(1));sl.forEach(({bones:x0,joints:g0},N0)=>{let Z0=N0?-1:1,{x:ce,y:so,z:_o,yaw:ao,pitch:j}=D.feet[N0],[s0,M0,P0]=w0[N0],[V0,I0]=vn(s0,M0,Sn,Ln),vt=[V0,I0].map((ie,wo)=>g0[0][0]*pt[4*wo+4]+g0[0][1]*pt[4*wo+5]+g0[0][2]*pt[4*wo+6]+pt[4*wo+7]+ie),It=Pn(ce+D.over,L+(so+x)*V,_o),Wt=re(ao-f.yaw)*(1-r0);Ta(c,1,x0,g0,{at:[g0[2][0]+.03*Z0*f.sit,vt[0],vt[1]].map((ie,wo)=>It[wo]+(ie-It[wo])*r0),yaw:Wt,pitch:j+(s0+M0+P0-j)*r0,knee:.6*Wt+.1*Z0*f.sit})});let At=.04*Math.sin(d*1.3),it=(x0,g0)=>x0+(g0-x0)*p*(1-.75*y);if([[4,5,14,1],[6,7,15,-1]].forEach(([x0,g0,N0,Z0],ce)=>{let so=.3*Z0*Math.max(-1,Math.min(1,D.swing/.62)),_o=so+At*Z0,ao=-.3*Z0,j=f.sit*(1-v0);c.pose(x0,it((_o-.16*f.poise)*(1-j)-.5*j,-2.6),0,it(ao+.08*Z0*j+.26*Z0*f.poise,0)),c.pose(g0,it(-(.2+(.25+.3*Math.max(0,-so))*f.walk+.4*f.poise)*(1-j)-.95*j,-.2),0,0),c.pose(N0,0,0,0)}),v0>0){let x0=f.sit*Q0(Q0(Y0(c0/So)));for(let g0=0;g0<2;g0++){let N0=g0===0?1:-1,Z0=-Math.sin(f.yaw)*N0>0?0:3;On(g0,Pn(Oo[Z0],Oo[Z0+1],Oo[Z0+2]),[N0,-.5,-.6],1.2*N0,x0)}}else if(f.grief>0)for(let x0=0;x0<2;x0++){let g0=x0===0?1:-1;On(x0,[.115*g0,1.6,.09],[g0,-.6,.35],0,f.grief,.24*Math.sin(Math.PI*f.grief))}else if(f.grasp>0){let x0=Ks();for(let g0=0;g0<2;g0++){let N0=g0===0?1:-1;On(g0,[x0[0]+Fe.aside*N0,x0[1]+Fe.up,x0[2]],[N0,-1,-.4],0,f.grasp)}}}let Le=[{parent:2,upper:4,lower:5},{parent:2,upper:6,lower:7}];function On(d,p,f,y,x,W=0){let L=d===0?1:-1,{shoulder:D,elbow:U,wrist:X,along:n0,grip:a0}=Jt.arm,w0=(h0,C0,pt,At)=>{let it=c.bone(h0);return[0,4,8].map(x0=>it[x0]*C0*L+it[x0+1]*pt+it[x0+2]*At+it[x0+3])},r0=w0(Le[d].upper,...D),t0=w0(Le[d].lower,...X.map((h0,C0)=>h0+n0[C0]*a0)),v0=t0.map((h0,C0)=>h0-r0[C0]),F0=w0(Le[d].upper,...U).map((h0,C0)=>h0-r0[C0]),R0=(F0[0]*v0[0]+F0[1]*v0[1]+F0[2]*v0[2])/(v0[0]**2+v0[1]**2+v0[2]**2),u0=F0.map((h0,C0)=>h0-v0[C0]*R0),O0=Math.hypot(...u0)||1;sr(c,Le[d],Jt.arm,L,t0.map((h0,C0)=>h0+(p[C0]-h0)*x+(C0===2?W:0)),u0.map((h0,C0)=>h0/O0+(f[C0]-h0/O0)*x),y*x,x)}function Ks(){let d=b.f,p=[0,.86+.17*d.poise,.33];if(!d.stoop)return p;Gt(d.stoop.spot,z?z.u:0,b0);let f=Pn(b0[0],b0[1],b0[2])[0],y=[(b0[1]-d.y)/V,Math.hypot(b0[0]-d.x,b0[2]-d.z)/V],x=r0=>Ms(r0,Ts,Cs,Yr).shoulder,[[W,L],[D,U]]=[[p.slice(1),0],[y,1]].map(([[r0,t0],v0])=>{let[F0,R0]=x(v0);return[Math.hypot(r0+Fe.up-F0,t0-R0),Math.atan2(t0-R0,F0-r0-Fe.up)]}),[X,n0]=x(d.bend),a0=W+(D-W)*d.bend,w0=L+(U-L)*d.bend;return[f*d.bend,X-Math.cos(w0)*a0-Fe.up-d.lift/V,n0+Math.sin(w0)*a0+d.back]}function pc(){let d=b.c,p=b.f;if(d.carried||p.stoop&&p.holding){let x=Ks();lc(x[0],x[1],x[2],Se),d.x=Se[0],d.y=Se[1],d.z=Se[2],d.yaw=p.yaw+(d.turned||0)}d.lift=0,a.c.place(d.x,d.y,d.z,d.yaw),a.c.scale(Do.c,Do.c,Do.c);let f=q?q.plan.from-d.yaw:0,y=q&&q.eaten?.09*b.g.tug:0;a.c.bite(q?q.eaten:0,f),a.c.pose(1,y*Math.cos(f),0,-y*Math.sin(f))}function vc(){let d=Cn.middle+Cn.wide*Math.sin(i0),p=Q0(Y0(-Math.cos(i0)/.55));l.forEach((f,y)=>{let x=y%2,W=y<2?0:1,L=W?1:-1,D=!!z&&z.from===L,U=D?c0:0,X=Q0(Y0((U-So)/.4)),n0=Q0(Y0((U-So-.14)/(.86-So))),a0=x===0?1:-1,[w0,r0,t0]=Ze(a0,L),v0=L*Qt.middle+(w0-L*Qt.middle)*n0,F0=Tn.y+(r0-Tn.y)*X+.08*Math.sin(Math.PI*Y0((U-So)/(1-So))),R0=a0*(Tn.z[W]+(Math.abs(t0)-Tn.z[W])*n0),u0=-L*Math.PI/2,O0=u0+re((a0>0?-L*d:Math.PI+L*d)-u0)*n0,h0=(Qr.clear+Qr.dip*p)*n0,C0=Qt.grip*Math.cos(h0);f.place(N+v0*V,J+F0*V,K0+R0*V,O0),f.scale(V,V,V),f.tilt(h0,0),D&&(Oo[x*3]=N+(v0+Math.sin(O0)*C0)*V,Oo[x*3+1]=J+(F0-Qt.grip*Math.sin(h0))*V,Oo[x*3+2]=K0+(R0+Math.cos(O0)*C0)*V)})}function xc(d){let p=Y-p0,f=p<1.6?.07*Math.exp(-2.8*p)*Math.sin(p*9):0,y=t.still?0:1,x=y*(.015*Math.sin(d*1.3)+f*.4),W=y*(.006*Math.sin(d*.9+1)+.01*Math.cos(i0)*Q+f*.6);r.place(N,J,K0,0),r.scale(V,V,V),r.tilt(x,W),r.glow(O==="boat"?t.dark?.16:.07:0),h.place(N,J,K0,0),h.scale(V,V,V),h.tilt(x,W)}function gc(){let d=(Y-w.start)/ll;if(d>=0&&d<1){let p=.34*d;i.show(!0),i.place(w.x+Math.sin(w.heading)*p,J0-.035+1.08*d*(1-d),w.z+Math.cos(w.heading)*p,w.heading),i.tilt(-1.05+2.1*d,0),i.scale(1.3,1.3,1.3),i.angle(1,.45*Math.sin(Y*28));return}i.show(!1),w.splashed||(w.splashed=!0,eo(w.x+Math.sin(w.heading)*.34,w.z+Math.cos(w.heading)*.34,2.4,-.016))}function wc(){w.start=Y,w.x=Te(-1.4)+(H()-.5)*1.6,w.z=-2.3+H()*1.6,w.heading=H()*2*Math.PI,w.splashed=!1,eo(w.x,w.z,1.6,-.01),T0=Y+5+5*H()}function Mc(){if(Z&&Y-Z.start<mo.lasts){let d=Math.sin(Math.PI*((Y-Z.start)/mo.lasts));t.light(0,S0.f[0],1,.4,3,F.warm[0]*2.5*d,F.warm[1]*2.5*d,F.warm[2]*2.5*d),t.lightCount=1}else t.lightCount=0}let Js=Object.fromEntries(W0.map(d=>[d,{across:0,up:0,half:22,aside:0,letter:1,name:1}])),Be=[-1,10],_n=14,js=0;function Re(d,p,f,y,x,W){let L=d.across-y.across,D=p+x+2-Math.abs(L);return D>0&&d.up+f[0]<y.up+W[1]&&y.up+W[0]<d.up+f[1]?L<0?-D:D:0}function yc(){let d=t.ratio,p=t.width>=520,f=p?[16,26]:[3,13],y=t.camera.viewProj,x=t.still?1:1-Math.exp(-9*Math.max(0,Y-js));M.clear(),js=Y;for(let W=0;W<W0.length;W++){let L=W0[W],D=b[L],U=Js[L],X=L==="g"?.11:0,n0=D.x-Math.sin(D.yaw)*X,a0=D.z-Math.cos(D.yaw)*X,w0=D.y+(D.fall?0:D.lift)+Bs[L]*(1-.62*D.slump)+.05,r0=y[3]*n0+y[7]*w0+y[11]*a0+y[15],t0=L==="c"&&(D.carried||b.f.holding||b.g.graze>.3||q&&q.eaten)?0:1,v0=0;U.across=r0>0?((y[0]*n0+y[4]*w0+y[8]*a0+y[12])/r0+1)*t.width/2:1e9,U.up=((y[1]*n0+y[5]*w0+y[9]*a0+y[13])/r0+1)*t.height/2;for(let R0=0;R0<W;R0++){let u0=Js[W0[R0]];(Re(U,6,f,u0,6,f)||p&&Re(U,6,f,u0,u0.half,Be))&&(t0=0),[Re(U,U.half,Be,u0,6,f),Re(U,U.half,Be,u0,u0.half,Be)].forEach(O0=>{v0=Math.abs(O0)>Math.abs(v0)?O0:v0})}let F0=Math.abs(v0)>_n?0:t0;U.letter+=(t0-U.letter)*x,U.name+=(F0-U.name)*x,U.aside+=(Math.max(-_n,Math.min(_n,v0))-U.aside)*x,U.letter>.02&&M.text(L,n0,w0,a0,17*d,T[L],.5,p?.95:.2,U.letter),p&&U.name>.02&&(U.half=5.5*M.text(Yi[L],n0,w0,a0,11*d,T.ink,.5-U.aside/(2*U.half),.15,.9*U.name))}M.text("left bank",-1.8,yt(-1.8,1.7),1.7,12*d,T.ink,.5,-.36,.7),M.text("right bank",1.8,yt(1.8,1.7),1.7,12*d,T.ink,.5,-.36,.7)}function bc(d,p,f,y,x,W){let L=d[0]-f,D=d[1]-y,U=d[2]-x,X=L*p[0]+D*p[1]+U*p[2],n0=X*X-(L*L+D*D+U*U-W*W),a0=n0>=0?-X-Math.sqrt(n0):-1;return a0>0?a0:1/0}let Ec={f:[[.25,.26],[.6,.26]],w:[[.22,.3]],g:[[.22,.32]],c:[[.07,.14]]},Vs=0;function qn(d,p){let f=1/0,y=null,x=(W,L,D,U,X)=>{let n0=bc(d,p,L,D,U,X);n0<f&&(f=n0,y=W,Vs=(L-d[0])*p[0]+(D-d[1])*p[1]+(U-d[2])*p[2])};for(let W=-1;W<=1;W++)x("boat",N+W*Dn*.6,J0+.03,K0,.3);for(let W=0;W<W0.length;W++){let L=b[W0[W]];Ec[W0[W]].forEach(([D,U])=>x(W0[W],L.x,L.y+L.lift+D,L.z,U))}return y}let Pe=new Float32Array(3);t.camera.subject=Pe,t.camera.look=(d,p,f)=>{if(!qn(d,p))return!1;for(let y=0;y<3;y++)f[y]=d[y]+p[y]*Vs;return!0};function $s(d,p,f){if(p[1]>=-1e-4)return!1;let y=(J0-d[1])/p[1],x=d[0]+p[0]*y,W=d[2]+p[2]*y;return Math.abs(x)>Pt||W<U0+.3||W>Et-.3||yt(x,W)>J0-.01?!1:(f[0]=x,f[1]=W,!0)}function Ys(){W0.forEach(d=>{E[d]=!1}),da(K).forEach(d=>{E[d.cargo||"f"]=!0}),E.boat=E.f}let Xs=d=>!!d&&!z&&E[d];function Ac(d){let p=ot(K,"f")?-1:1,f=["w","g","c"].filter(x=>ot(K,x)!==ot(K,"f"));q={plan:Sa(p,Object.fromEntries(f.map(x=>[x,Ot(x,p)])),mt(p),Ve.bites.map(x=>x.map(W=>W*Do.c)),{speed:Ur,period:Fn,unit:V}),there:f,u:-d,told:!1,eaten:0,seen:0,state:K}}function Qs(){z&&z.rate>0&&(z.rate=$.length?Math.max(3,(z.end-z.u)/nl):1)}function Fc(d,p,f,y){let x=$[$.length-1];if(d!==(x?x.next:K)){if(!z||p||y||f&&!x&&z.rate>0){$.length=0,Nn(d,p,f,y);return}f&&x&&!x.back?$.pop():$.push({next:d,back:f}),Qs()}}function Nn(d,p,f,y){let x=K,W=W0.filter(X=>ot(x,X)!==ot(d,X)),L=ot(f?d:x,"f")?1:-1,D=!y&&W.includes("f")&&W.length<=2&&W.every(X=>ot(x,X)===ot(x,"f")),U=f&&z&&z.rate>0?z:null;if(Z=null,K=d,Ys(),D&&!t.still&&f)z=U||{from:L,to:-L,...Hs(L,W,!1)},z.u=U?z.u:z.end,z.rate=-Math.max(3,z.u/el),z.splashed=z.landings.map(()=>!0),q=null;else{let X=D&&!t.still?Hs(L,W,p):null;z=X&&{from:L,to:-L,...X,u:0,rate:1,splashed:X.landings.map(()=>!1)},q=null,Wn(K).length?(Ac(z?z.rowStart+ol:0),t.still&&(q.u=q.plan.end)):!z&&!y&&d===Gn&&!t.still&&(Z={start:Y})}rt=!0}function kc(){if(!t.caps.floatTargets)return null;let d=()=>Ft(o,{width:po,height:vo,internalFormat:o.RGBA16F,format:o.RGBA,type:o.HALF_FLOAT}),p=[d(),d()],f=p.map(y=>ro(o,y));return f.some(y=>!y)?(o.bindFramebuffer(o.FRAMEBUFFER,null),null):(f.forEach(y=>{o.bindFramebuffer(o.FRAMEBUFFER,y),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT)}),o.bindFramebuffer(o.FRAMEBUFFER,null),{textures:p,framebuffers:f,current:0,program:_t(o,Mo,xl,{uState:9,uGround:8}),ready:!1,vao:o.createVertexArray()})}function zc(){let d=Ft(o,{width:Nr,height:Hr,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE}),p=ro(o,d);return o.bindFramebuffer(o.FRAMEBUFFER,null),p?{texture:d,framebuffer:p,program:_t(o,`${gt}${na}${gl}`,`${gt}${wl}`,{uWaves:4,uGround:8}),mesh:lt(o,tc(po-1,vo-1)),ready:!1}:null}function Zs(d){A0.ready||(Yt(o,A0.program),A0.ready=!0);let p=A0.program.uniforms;o.useProgram(A0.program.program),o.viewport(0,0,po,vo),o.disable(o.DEPTH_TEST),o.disable(o.CULL_FACE),o.disable(o.BLEND),o.bindVertexArray(A0.vao),o.uniform2f(p.uTexel,1/po,1/vo),o.uniform1f(p.uFlow,9e-4),o.activeTexture(o.TEXTURE8),o.bindTexture(o.TEXTURE_2D,k0.groundMap);for(let f=0;f<d;f++)o.uniform4fv(p.uSource,R),o.activeTexture(o.TEXTURE9),o.bindTexture(o.TEXTURE_2D,A0.textures[A0.current]),o.bindFramebuffer(o.FRAMEBUFFER,A0.framebuffers[1-A0.current]),o.drawArrays(o.TRIANGLES,0,3),A0.current=1-A0.current,R.fill(0);o.activeTexture(o.TEXTURE9),o.bindTexture(o.TEXTURE_2D,null),j0&&ta(),o.bindFramebuffer(o.FRAMEBUFFER,null),o.enable(o.DEPTH_TEST),o.enable(o.CULL_FACE)}function ta(){j0.ready||(Yt(o,j0.program),j0.ready=!0);let d=j0.program.uniforms;o.bindFramebuffer(o.FRAMEBUFFER,j0.framebuffer),o.viewport(0,0,Nr,Hr),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT),o.useProgram(j0.program.program),o.uniform2f(d.uTexel,1/po,1/vo),o.uniform1f(d.uTime,t.still?0:Y),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,A0?A0.textures[A0.current]:k0.flat),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE),xt(o,j0.mesh),o.disable(o.BLEND)}function Tc(){if(Q&&z&&z.rate>0){let d=Math.sign(z.to-z.from);if(eo(N+d*Dn*.85,K0,3.2,-.006),eo(N-d*Dn*.95,K0,2.2,.0022),Math.abs(Math.cos(i0)+.6)<.055){let p=Cn.middle+Cn.wide*Math.sin(i0);[1,-1].forEach(f=>{let[y,,x]=Ze(f,z.from);eo(N+(y-z.from*Qt.blade*Math.sin(p))*V,K0+(x+f*Qt.blade*Math.cos(p))*V,1.5,-.005)})}}}return ct(),ae(),Ys(),Gs(),{gpu(){o.activeTexture(o.TEXTURE15);let d=Ft(o,{width:D0+1,height:at+1,internalFormat:o.RG16F,format:o.RG,type:o.FLOAT,data:v}),p=(f,y,x)=>({buffer:f,stride:y,attributes:x});k0={groundMap:d,ground:{mesh:lt(o,hl()),program:t.program({vertex:dl,fragment:ml,samplers:{uGround:8,...G0.samplers}})},reeds:{mesh:lt(o,kl(),p(Dt(o,o.ARRAY_BUFFER,_),32,[{location:3,size:4,offset:0},{location:4,size:4,offset:16}])),program:t.program({vertex:pl,fragment:vl,samplers:{uGround:8}})},water:{mesh:lt(o,tc(80,200)),program:t.program({vertex:Ml,fragment:yl,samplers:{uReflection:2,uCaustics:3,uWaves:4,uGround:8}})},lily:{mesh:lt(o,_a(),p(Dt(o,o.ARRAY_BUFFER,S),20,[{location:3,size:4,offset:0},{location:4,size:1,offset:16}])),program:t.program({vertex:bl,fragment:El,samplers:{uWaves:4,uGround:8}})},flies:{mesh:lt(o,ea(),p(Dt(o,o.ARRAY_BUFFER,P),16,[{location:3,size:4,offset:0}])),program:t.program({vertex:Al,fragment:Fl})},flat:Ft(o,{width:1,height:1,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,data:new Uint8Array(4)}),even:Ft(o,{width:1,height:1,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,data:new Uint8Array([32,0,0,255])})},A0=kc(),j0=zc(),g.forEach(f=>f.gpu()),G0.gpu(),B0=1,rt=!0},theme:ct,message(d){switch(d.type){case"state":Fc(d.state,d.quick,d.back,d.fresh);break;case"palette":G=d.palette||G,ct();break;default:}},hover(d,p){let f=d?qn(d,p):null,y=Xs(f)?f:null;y!==O&&(O=y,rt=!0),d&&!f&&$s(d,p,q0)&&Math.hypot(q0[0]-I.x,q0[1]-I.z)>.035&&(eo(q0[0],q0[1],1.6,-.0032),I.x=q0[0],I.z=q0[1])},tap(d,p){let f=qn(d,p);Xs(f)?t.send({type:"take",cargo:f==="f"||f==="boat"?null:f}):!f&&$s(d,p,q0)&&eo(q0[0],q0[1],2.6,-.02)},motion(){if(t.still){if(z=null,Z=null,w.start=-10,$.length){let{next:d}=$.pop();$.length=0,Nn(d,!1,!1,!0)}q&&(q.u=q.plan.end),w.splashed=!0}rt=!0},update(d){let p=!!(z||q||Z&&Y-Z.start<mo.lasts);if(t.still||(Y+=d,z&&(z.u+=d*z.rate),q&&(q.u+=d)),q&&!q.told&&q.u>=q.plan.told&&(q.told=!0,t.send({type:"lost",state:q.state})),Z&&Y-Z.start>=mo.lasts&&(Z=null),!t.still&&Y>T0&&wc(),Gs(),m.clear(t.still?0:d),k[0]=Y,k0&&A0&&!t.still){L0=Math.min(3,L0+d/Ji);let y=0;for(;L0>=1;)L0-=1,y+=1;y&&(Tc(),Zs(y))}else k0&&B0&&(A0?Zs(1):j0&&(ta(),o.bindFramebuffer(o.FRAMEBUFFER,null),o.enable(o.DEPTH_TEST),o.enable(o.CULL_FACE)));B0=0,(p||rt)&&t.shadowsMoved();let f=rt;return rt=!1,!t.still||p||f},draw(d){if(!k0)return;let p=d!=="shadow",f=d==="reflection";if(o.activeTexture(o.TEXTURE8),o.bindTexture(o.TEXTURE_2D,k0.groundMap),a.w.draw(d),a.g.draw(d),a.c.draw(d),c.draw(d),r.draw(d),l.forEach(L=>L.draw(d)),p){f||h.draw(d);let L=k0.ground.program.color,D=L.uniforms;o.useProgram(L.program),G0.bind(D),o.uniform3fv(D.uSoil,F.soil),o.uniform3fv(D.uMud,F.mud),o.uniform3fv(D.uSand,F.sand),o.uniform3fv(D.uStone,F.stone),o.uniform4fv(D.uWorn,C),xt(o,k0.ground.mesh)}if(i.draw(d),u.forEach(L=>L.draw(d)),m.draw(d),!p)return;G0.draw(d);let y=k0.reeds.program.color;if(o.useProgram(y.program),o.uniform1f(y.uniforms.uTime,t.still?0:Y),o.uniform1f(y.uniforms.uWind,t.still?0:.25),o.uniform1f(y.uniforms.uLean,.2),o.uniform3fv(y.uniforms.uBase,F.reedBase),o.uniform3fv(y.uniforms.uTip,F.reedTip),o.uniform3fv(y.uniforms.uDry,F.reedDry),o.disable(o.CULL_FACE),xt(o,k0.reeds.mesh,Ds),o.enable(o.CULL_FACE),!f){let L=k0.water.program.color,D=L.uniforms;o.useProgram(L.program),o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,j0?j0.texture:k0.even),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,A0?A0.textures[A0.current]:k0.flat),k[1]=t.reflected?1:0,k[2]=j0?1:0,o.uniform4fv(D.uWater,k),o.uniform1f(D.uHasWaves,A0?1:0),o.uniform2f(D.uTexel,1/po,1/vo),o.uniform3fv(D.uScatter,F.scatter),o.uniform3fv(D.uAbsorb,F.absorb),o.uniform3fv(D.uFoam,F.foam),o.uniform3fv(D.uSand,F.sand),o.uniform3fv(D.uMud,F.mud),o.uniform3fv(D.uStone,F.stone),o.uniform3fv(D.uWeed,F.weed),o.uniform3fv(D.uFirst,t.camera.first),xt(o,k0.water.mesh);let U=k0.lily.program.color;o.useProgram(U.program),o.uniform1f(U.uniforms.uHasWaves,A0?1:0),o.uniform2f(U.uniforms.uTexel,1/po,1/vo),o.uniform1f(U.uniforms.uTime,t.still?0:Y),o.uniform3fv(U.uniforms.uPad,F.pad),o.uniform3fv(U.uniforms.uPetal,F.petal),o.uniform3fv(U.uniforms.uHeart,F.heart),o.disable(o.CULL_FACE),xt(o,k0.lily.mesh,Zr.length),o.enable(o.CULL_FACE)}let x=k0.flies.program.color,W=t.dark;o.useProgram(x.program),o.uniform1f(x.uniforms.uTime,t.still?0:Y),o.uniform1f(x.uniforms.uSize,W?.035:.014),o.uniform1f(x.uniforms.uBlink,W&&!t.still?1:0),o.uniform4f(x.uniforms.uColor,W?2.2:1,W?2.6:.98,W?.7:.9,W?0:.7),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o.depthMask(!1),o.disable(o.CULL_FACE),xt(o,k0.flies.mesh,Ss),o.enable(o.CULL_FACE),o.depthMask(!0),o.disable(o.BLEND)},overlay(d,p){yc(),A.screenWidth=d,A.screenHeight=p,M.draw(A)},resize(){rt=!0}}}export{Of as camera,Tl as default,_f as load};
