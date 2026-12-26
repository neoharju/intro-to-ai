import{a as Fs,b as ks,c as vt,d as Io,e as Yt,f as Wt,g as zs,h as Lo}from"./chunk-OQVVBZML.js";import{a as ct,b as Ve,c as Es,f as Do,i as As}from"./chunk-XE5QT5G3.js";import{a as $o}from"./chunk-MQ6QIYLF.js";import{C as bs,j as eo,k as je,o as Ot,p as Vt,q as Gt,r as ys,s as rt,t as pt,u as Et,w as no,x as Qn,y as Jo}from"./chunk-SMGDX6LF.js";var Ts="models/cabbage-8014aeaf.bin";var Cs="models/farmer-99109f78.bin";var Ss="models/goat-e5b5f330.bin";var Ds="models/wolf-424bf5c3.bin";var J0=["f","w","g","c"],Is={f:"farmer",w:"wolf",g:"goat",c:"cabbage"},Zn={f:8,w:4,g:2,c:1};var ta=15,lt=(t,e)=>t&Zn[e]?1:0;function oa(t){let e=lt(t,"f");return[["w","g"],["g","c"]].filter(([n,o])=>lt(t,n)!==e&&lt(t,o)!==e)}function Ls(t){return oa(t).map(([e,n])=>`the ${Is[e]} eats the ${Is[n]}`).join(" and ")||null}function Rs(t){if(Ls(t))return[];let e=lt(t,"f");return[null,"w","g","c"].filter(n=>n===null||lt(t,n)===e).map(n=>{let o=t^Zn.f^(n?Zn[n]:0);return{cargo:n,next:o,problem:Ls(o)}})}var W0=(t,e=0,n=1)=>Math.min(n,Math.max(e,t)),qt=t=>t*t*(3-2*t),xe=(t,e,n)=>t+(e-t)*n,pe=(t,e,n,o,s)=>e+(o-e)*qt(t)+t*(1-t)*((1-t)*n-t*s),jo=([t,e],n)=>[t*Math.cos(n)-e*Math.sin(n),t*Math.sin(n)+e*Math.cos(n)],Vo=([t,e])=>Math.atan2(-e,-t),ea=(t,e)=>[t[0]+e[0],t[1]+e[1]],wo=(t,e)=>[t[0]-e[0],t[1]-e[1]],Bs=(t,e)=>[t[0]*e,t[1]*e],ve=t=>Math.hypot(t[0],t[1]);function na(t,{fore:e,hind:n}){let o=Object.fromEntries(t.map(([c,,r])=>[c,r])),s=(c,r,{sole:[l,a],...f})=>({bones:c,after:r,front:c.length===2,aside:o[c[c.length-1]][0],joints:c.map(i=>o[i].slice(1)),heel:[0,l],toe:[0,a],sole:[0,(l+a)/2],...f});return{middle:o[1].slice(1),legs:[s([5,6],.25,e),s([7,8],.75,e),s([9,10,13],0,n),s([11,12,14],.5,n)]}}function Ps(t,{middle:e},{height:n,ahead:o=0,pitch:s},[c,r,l=0],a,f,i=0){let{joints:h,front:m}=t,p=ea([e[0]+n,e[1]+o],jo(wo(h[0],e),s)),x=m?W0(.16*(r-o-t.sole[1]),-.05,.05):0,g=[p[0],p[1]+x],E=t.flat*a+f,F=E>a?t.toe:t.heel,I=F[1]-t.sole[1],O=ea([g[0]-Math.hypot(g[0]-c,l)-Math.tan(a)*I,r+I],jo(wo(h[h.length-1],F),E)),C=wo(O,g),P=ve(C),z=Math.atan2(l,g[0]-c);if(m){let W=wo(h[1],h[0]),s0=xe(ve(W)-P,.055,i),L=Vo(C)-Vo(W);return[L-s,E-L,...jo(ea(Bs(C,-s0/P),[0,x]),-s),z]}let[D,N]=[wo(h[1],h[0]),wo(h[2],h[1])],[k,b]=[ve(D),ve(N)],[y,A]=[.9*(k+b),.07*(k+b)],q=P<y?Math.max(P,Math.abs(k-b)+.02):y+A*(1-Math.exp((y-P)/A)),_=Vo(C),j=_-Math.acos((k*k+q*q-b*b)/(2*k*q)),K=Vo(wo(jo([-q,0],_),jo([-k,0],j))),[R,V]=[j-Vo(D),K-Vo(N)];return[R-s,V-R,E-V,...jo(Bs(C,Math.max(0,P-q)/P),-s),z]}function Os({legs:t},e,n){let[o,s]=[t[0].sole[1],t[2].sole[1]];return{height:e+(n-e)*o/(o-s),ahead:0,pitch:Math.atan2(n-e,o-s)}}function qs({legs:t},e,n){let[o,s]=[t[0],t[2]].map(l=>n*(-.014+.007*Math.cos(4*Math.PI*(e-l.after-.3)))),[c,r]=[t[0].joints[0][1],t[2].joints[0][1]];return{height:xe(s,o,-r/(c-r)),pitch:Math.atan2(s-o,c-r)}}function p1(t){let e=[],n=r=>t[W0(r,0,t.length-1)];for(let r=0;r<t.length-1;r++){let[l,a,f,i]=[n(r-1),n(r),n(r+1),n(r+2)];for(let h=0;h<16;h++){let m=h/16;e.push([0,1].map(p=>.5*(2*a[p]+(f[p]-l[p])*m+(2*l[p]-5*a[p]+4*f[p]-i[p])*m*m+(3*a[p]-l[p]-3*f[p]+i[p])*m*m*m)))}}e.push(n(t.length-1));let o=[0];for(let r=1;r<e.length;r++)o.push(o[r-1]+ve(wo(e[r],e[r-1])));let s=o[o.length-1],c=r=>{let l=1;for(;l<o.length-1&&o[l]<r;)l+=1;let a=W0((r-o[l-1])/Math.max(1e-6,o[l]-o[l-1]));return[0,1].map(f=>xe(e[l-1][f],e[l][f],a))};return{length:s,at(r){let[l,a]=c(r),[f,i]=c(Math.max(0,r-.07)),[h,m]=c(Math.min(s,r+.07));return[l,a,Math.atan2(h-f,m-i)]}}}var Ye=t=>t-2*Math.PI*Math.round(t/(2*Math.PI)),v1=1.1,x1=.6;function Xe(t,{speed:e,from:n,to:o}){let{length:s,at:c}=p1(t),[r,l]=[Math.abs(Ye(c(0)[2]-n)),Math.abs(Ye(o-c(s)[2]))].map(h=>Math.max(x1,h/v1)),a=Math.max(r+l,s/e+(r+l)/2),f=s/(a-(r+l)/2),i=h=>h*h*h*(1-h/2);return{lasts:a,at(h){let m=W0(h,0,a),p=a-m,[x,g]=[W0(m/r),W0(p/l)],E=f*(r*i(x)+Math.max(0,Math.min(m,a-l)-r)+l*(.5-i(g))),[F,I,O]=c(E),C=n+Ye(O-n)*qt(x);return{x:F,z:I,yaw:C+Ye(o-C)*qt(1-g),walk:f/e*Math.min(qt(x),qt(g))}}}}var Qe=.33,Ze=(t,e,n)=>((1.17-(e-t)/n)%1+1)%1;function _s({legs:t},e,{begin:n,end:o,period:s,first:c,at:r,unit:l}){return t.map(a=>{let f=n+(a.after-c)*s,i=Math.floor((e-f)/s),h=I=>f+(I+.6)*s,m=I=>{let O=f+(I+.3)*s,C=r(h(I-1)<n-.5*(1-.6)*s?n:W0(O,n,o)),[P,z]=[Math.cos(C.yaw),Math.sin(C.yaw)],D=a.sole[1]+a.under*C.walk;return[C.x+(P*a.aside+z*D)*l,C.z+(-z*a.aside+P*D)*l]},p=m(i),x=Math.max(h(i),n);if(e<=x)return{x:p[0],z:p[1],air:0,step:0};let g=m(i+1),E=W0((e-x)/(f+(i+1)*s-x)),F=qt(E);return{x:xe(p[0],g[0],F),z:xe(p[1],g[1],F),air:E,step:Math.hypot(g[0]-p[0],g[1]-p[1])/l}})}function Ns(t,e,n,o,s){return t.legs.map((c,r)=>{let[l,a,f,i,h]=s[r],m=a-(e.ahead||0)-c.sole[1]-c.under*o,p=Math.min(1,h/.45),x=(m>0?-.1*qt(W0(m/.25)):c.push*qt(W0((-m-.05)/.23)))+c.fold*p*Math.sin(Math.PI*i**.72)**2;return Ps(c,t,e,[l+.05*p*Math.sin(Math.PI*i**.85)**2,a,f],n,x,p*qt(W0(Math.min(i,1-i)/.3)))})}function aa(t,e,n,o){let s=0;for(;s<t.length-2&&e>t[s+1][0];)s+=1;let c=(i,h)=>i===0?n[h]:i===t.length-1?o[h]:(t[i+1][h+1]-t[i-1][h+1])/(t[i+1][0]-t[i-1][0]),[r,l]=[t[s],t[s+1]],a=l[0]-r[0],f=W0((e-r[0])/a);return r.slice(1).map((i,h)=>pe(f,i,c(s,h)*a,l[h+1],c(s+1,h)*a))}var Yo={in:{times:[.148,.2,.535,.195],turned:[-.327,-.618,-.039],low:-.055,high:.082,met:.002,settles:.9,early:.14,late:.046,lean:.074,tucked:[[.22,-.416,2.147],[.774,-.832,1.062]],trailed:[[.241,.708,.579,-.449],[.724,-.846,.944,-1.016]]},over:{times:[.12,.15,.344,.197],turned:[-.219,-.648,.055],low:-.05,high:.075,met:.004,settles:.905,early:.008,late:.073,lean:.01,tucked:[[.276,.102,1.841],[.7,-.929,1.124]],trailed:[[.304,.49,.646,-.537],[.693,-.563,.989,-1.081]]},out:{times:[.129,.157,.441,.208],turned:[-.363,-.9,.096],low:-.069,high:.125,met:-.006,settles:.807,early:.09,late:.08,lean:-.235,tucked:[[.214,-.423,2.2],[.722,-1.175,.978]],trailed:[[.241,.393,1.062,-.628],[.764,-.636,1.282,-1.067]]},joy:{times:[.178,.157,.28,.17],turned:[-.162,-.385,.068],low:-.036,high:.02,met:.001,settles:.892,early:.001,late:.043,lean:.002,tucked:[[.351,-.398,1.012],[.697,-.403,.708]],trailed:[[.394,.304,.398,-.337],[.695,-.012,.596,-.604]]}},sa=({times:t})=>t.reduce((e,n)=>e+n);function ra(t,e,{far:n,from:o,to:s,body:c}){let{times:[r,l,a,f],turned:i,low:h,high:m,met:p,settles:x,early:g,late:E,tucked:F,trailed:I}=e,[O,C]=[o.stance,s.stance],P=r+l,z=P+a,D=.05*Math.min(1,n),N=(n+D)/(l/2+a+f/3),k=C.height+p,b=(k-O.height-m)/a+9.8*a/2,y=(i[2]+C.pitch-i[1])/a,A=V=>{if(V<r){let H=qt(W0(V/r));return{ahead:-D*H,height:O.height+h*H,pitch:O.pitch+(i[0]-O.pitch)*H}}if(V<P){let H=(V-r)/l;return{ahead:-D+N*l*H*H/2,height:pe(H,O.height+h,0,O.height+m,b*l),pitch:pe(H,i[0],0,i[1],y*l)}}if(V<z){let H=V-P;return{ahead:N*l/2-D+N*H,height:O.height+m+b*H-9.8*H*H/2,pitch:i[1]+y*H}}let W=W0((V-z)/f),[s0,L]=[x*f,W0(W/x)];return{ahead:n-N*f/3*(1-W)**3,height:pe(L,k,(b-9.8*a)*s0,C.height,0),pitch:pe(L,i[2]+C.pitch,y*s0,C.pitch,0)}},q=(V,W,s0,L)=>{let H=A(s0),[J,Q,d0=0]=(L?s:o).feet[W],i0=V.front?L?0:.3*qt(W0((s0-r+g+.1)/.1)):L?e.lean*(1-qt(W0((s0-z-E)/(f-E)))):s0<r?-.12*qt(W0(s0/r)):-.12+.92*W0((s0-r)/l)**1.6;return Ps(V,c,H,[J,Q+(L?n:0),d0],(L?C:O).pitch,i0)},_=c.legs.map((V,W)=>{let s0=W%2?V.front?.02:.016:0,[L,H]=V.front?[r-g+s0,z+.03+s0]:[P-.012+s0,z+E+s0];if(t<=L||t>=H)return q(V,W,t,t>=H);let J=H-L,Q=.004,[d0,i0]=[q(V,W,L,!1),q(V,W,H,!0)],[h0,f0]=[q(V,W,L-Q,!1),q(V,W,H+Q,!0)],n0=5;return aa([[0,...d0],...(V.front?F:I).map(A0=>[...A0,0,0,0]),[1,...i0]],(t-L)/J,d0.map((A0,R0)=>W0((A0-h0[R0])/Q*J,-n0,n0)),i0.map((A0,R0)=>W0((f0[R0]-A0)/Q*J,-n0,n0)))}),{ahead:j,height:K,pitch:R}=A(t);return{gone:j,height:K,pitch:R,legs:_,push:Math.sin(Math.PI*W0((t-r)/(l+.6*a))),reach:Math.sin(Math.PI*W0((t-P-.5*a)/(.5*a+f)))}}var Z0=(t,e=0,n=1)=>Math.min(n,Math.max(e,t)),St=t=>t*t*(3-2*t),lo=(t,e,n)=>t+(e-t)*n,ge=t=>t-2*Math.PI*Math.round(t/(2*Math.PI)),Us=(t,e,n,o,s)=>e+(o-e)*St(t)+t*(1-t)*((1-t)*n-t*s),g1=(t,e,n)=>Math.min(t,e)-(n>0?Math.max(0,n-Math.abs(t-e))**2/(4*n):0),Kt={heel:-.08,ball:.105,toe:.185},Hs=.09,la=.1,Gs=.092,M1=.8303,ia=[.002,.002],Xo={on:.66,over:.56,first:.6},w1=1,Me={on:.42,over:.56,round:.35},y1=.78,b1=.3,E1=.62,A1=.26,F1=.042,k1=.017,z1=.032,tn=.05,T1=.07,C1=9,on=.02,Ws=.16,S1=.06;function Js(t,e,n,o,s){let c=[0,.3333333333333333,.6666666666666666,1].map(l=>{let a=lo(Kt.heel,Kt.toe,l);return[a,o(t+Math.sin(n)*a*s,e+Math.cos(n)*a*s)/s]}),r=Math.atan2(c[0][1]-c[3][1],Kt.toe-Kt.heel);return{x:t,z:e,yaw:n,y:Math.max(...c.map(([l,a])=>a+Math.tan(r)*l)),slope:r}}function Qo(t){let e=t>0?lo(Kt.ball,Kt.toe,St(Z0(t/.3))):Kt.heel,[n,o]=[Math.cos(t),Math.sin(t)];return{up:Hs*n+e*o,ahead:e+Hs*o-e*n}}function en({x:t,z:e,yaw:n,y:o,slope:s},c,r){let{up:l,ahead:a}=Qo(c),f=(l*Math.sin(s)+a*Math.cos(s))*r;return{x:t+Math.sin(n)*f,z:e+Math.cos(n)*f,y:o+l*Math.cos(s)-a*Math.sin(s),yaw:n,pitch:s+c}}function $s(t,{x:e,z:n,yaw:o},s,c,r){let[l,a]=t.map((f,i)=>{let h=i?-Gs:Gs,m=f.x-e-Math.cos(o)*h*s,p=f.z-n+Math.sin(o)*h*s;return f.y+Math.sqrt(Math.max(.01,(M1-c)**2-(m*m+p*p)/(s*s)))});return g1(l,a,r)}function ha(t,e,n,o=0){let s=[la,-la].map(c=>en(Js(t.x+Math.cos(t.yaw)*c*n,t.z-Math.sin(t.yaw)*c*n,t.yaw,e,n),o,n));return{feet:s,hips:$s(s,t,n,ia[0],0)}}function D1(t,e,n,o){let[s,c]=[e,n].map(i=>Math.abs(i)>.05?Math.ceil(Math.abs(i)/w1):0),r=[],l=(i,h,m,p=null)=>r.push({at:i,a:h,b:m,over:p,takes:p?Me.over:Me.round}),a=o.map(i=>({hurdle:i,near:i.at-i.wide-Kt.toe-.02,beyond:i.at+i.wide-Kt.heel+.02})),f=a.length?Math.min(0,a[0].near):0;for(let i=1;i<s;i++)l(f,i/s,0);if(t>.05&&t<.6&&c>1&&!o.length){for(let i=1;i<=c;i++)l(Math.min(t,t*i/2),1,i/c);return l(t,1,1),r}if(t>.05){let i=o.length?Xo.over:Xo.on,h=t/(Math.max(1,Math.ceil(t/i+1-Xo.first))-1+Xo.first),m=f;for(;t-m>.02;){let p=a.find(({beyond:E})=>E-m>.02),x=o.length?m+Xo.over:m+h*(m===f?Xo.first:1),g=p&&m>p.near-.02;m=Math.min(t,g?Math.max(p.beyond,Math.min(x,t)):p?Math.min(x,p.near):x),l(m,1,0,g?p.hurdle:null),r[r.length-1].takes=g?Me.over:Me.on}}else l(0,1,0);if(c){r[r.length-1].b=1/c;for(let i=2;i<=c;i++)l(t,1,i/c)}return l(t,1,1),r.forEach((i,h)=>{let m=h<2?0:r[h-2].at,p=a.find(({hurdle:x})=>m<x.at&&i.at>x.at);p&&(i.over=p.hurdle,i.takes=Me.over)}),r}function js({from:t,to:e,faces:[n,o],unit:s,floor:c,hurdles:r=[]}){let l=Math.hypot(e[0]-t[0],e[1]-t[1])/s,a=l>.05?Math.atan2(e[0]-t[0],e[1]-t[1]):o,[f,i]=l>.05?[ge(a-n),ge(o-a)]:[ge(o-n),0],h=r.filter(({x:L})=>(L-t[0])*(L-e[0])<0).map(({x:L,...H})=>({...H,at:Math.abs(L-t[0])/s})),m=D1(l,f,i,h.sort((L,H)=>L.at-H.at)),p=m.length,x=(Math.abs(f)>.3?f:i)<0?1:0,g=[],E=[];m.reduce((L,{takes:H},J)=>(g[J]=L,E[J]=L+H*y1,L+H),Ws);let F=[{at:0,a:0,b:0},{at:0,a:0,b:0},...m],I=F.map(({at:L},H)=>H<2?0:Z0(Math.abs(L-F[H-1].at)/.6)),O=({a:L,b:H})=>n+f*L+i*H,C=F.map((L,H)=>{let J=O(L),Q=((H+x)%2?-1:1)*(la-(H>p-1?0:.028*I[H]))*s;return Js(t[0]+Math.sin(a)*L.at*s+Math.cos(J)*Q,t[1]+Math.cos(a)*L.at*s-Math.sin(J)*Q,J,c,s)}),P=L=>[(F[L].at+F[L+1].at)/2,(O(F[L])+O(F[L+1]))/2],z=[[Ws/2,...P(0)],...m.map((L,H)=>[E[H],...P(H+1)])],D=E[p-1]+S1,N=L=>{let[H,J]=aa(z,Z0(L,z[0][0],E[p-1]),[0,0],[0,0]),Q=m.findIndex((d0,i0)=>L<E[i0]);return{x:t[0]+Math.sin(a)*H*s,z:t[1]+Math.cos(a)*H*s,yaw:J,walk:L<=0||Q<0?0:lo(Q?Math.max(I[Q+1],I[Q+2]):0,Q<p-1?Math.max(I[Q+2],I[Q+3]):0,St(Z0((L-(Q?E[Q-1]:0))/(E[Q]-(Q?E[Q-1]:0)))))}},k=L=>.2+(E1-.2)*I[L+1],b=L=>Math.min(A1,g[L]),y=L=>b1*I[L+2],A=(L,H)=>{let J=L<2?1/0:H-E[L-2],Q=L<p?Z0(1-(g[L]-H)/b(L)):0;return en(C[L],(L<2?0:-y(L-2)*(1-St(Z0(J/.12))))+(L<p?k(L)*Q*Q:0),s)},q=L=>St(Z0(L/.36))*St(Z0((1-L)/.36)),_=(L,H,J)=>{let Q=E[L]-g[L],[d0,i0,{over:h0}]=[k(L),-y(L),m[L]],[f0,n0]=[en(C[L],d0,s),en(C[L+2],i0,s)],A0=Math.hypot(n0.x-f0.x,n0.z-f0.z)/s,R0=(Qo(d0).ahead-Qo(d0*(1-.02/b(L))**2).ahead)/.02*Q,Tt=h0?St(Z0((H-.1)/.8)):Us(H,0,Math.min(1,R0/Math.max(.05,A0)),1,0),B0=Us(H,d0,Math.min(1.6,2*d0*Q/b(L)),i0,0)-(h0?.35*Math.sin(Math.PI*H)**2:0),w0=lo(C[L].slope,C[L+2].slope,St(H)),[tt,ot,j0]=[lo(f0.x,n0.x,Tt),lo(f0.z,n0.z,Tt),f0.yaw+ge(n0.yaw-f0.yaw)*St(H)],et=lo(f0.y,n0.y,Tt)-lo(Qo(d0).up,Qo(i0).up,Tt),ut=F1*Math.sin(Math.PI*H)**2+(h0?(h0.high+.045)*St(Z0(H/.4))*St(Z0((1-H)/.38)):0);return{x:tt,z:ot,y:et+J*q(H)+Qo(B0).up+ut,yaw:j0,pitch:w0+B0,sunk:Math.max(...[Kt.heel,0,Kt.ball,Kt.toe].map(p0=>c(tt+Math.sin(j0)*p0*s,ot+Math.cos(j0)*p0*s)/s+Math.tan(w0)*p0))-et}},j=m.map((L,H)=>Array.from({length:17},(J,Q)=>.1+.05*Q).reduce((J,Q)=>Math.max(J,_(H,Q,0).sunk/q(Q)),0)),K=(L,H)=>{let J=(L+x)%2-2;for(;J+2<p&&g[J+2]<=H;)J+=2;return J<0||H>=E[J]?A(J+2,H):_(J,(H-g[J])/(E[J]-g[J]),j[J])},R=Array.from({length:Math.ceil(D/on)+1},(L,H)=>{let J=Math.min(D,H*on),Q=St(Z0(J/.2))*St(Z0((D-J)/.2));return $s([K(0,J),K(1,J)],N(J),s,ia[0]+ia[1]*Q,.03*Q)}),V=R.map((L,H)=>R.reduce((J,Q,d0)=>Math.min(J,Q+C1/2*((H-d0)*on)**2),1/0)),W=V.map((L,H)=>{let J=Math.min(4,H,V.length-1-H),[Q,d0]=[0,0];for(let i0=-J;i0<=J;i0++){let h0=J+1-Math.abs(i0);Q+=h0*V[H+i0],d0+=h0}return Q/d0}),s0=L=>{let H=Z0(L/on,0,W.length-1),J=Math.min(W.length-2,Math.floor(H));return lo(W[J],W[J+1],H-J)};return{lasts:D,at(L){let H=N(L),J=[K(0,L),K(1,L)],Q=f0=>f0<p-1?g[f0+1]:D+tn,d0=g.findIndex((f0,n0)=>L>=f0-tn&&L<Q(n0)-tn),i0=d0<0?0:((d0+x)%2?1:-1)*Math.sin(Math.PI*Z0((L-g[d0]+tn)/(Q(d0)-g[d0])))*(.35+.65*H.walk),h0=((J[0].x-J[1].x)*Math.sin(H.yaw)+(J[0].z-J[1].z)*Math.cos(H.yaw))/s;return{...H,feet:J,hips:s0(L),lead:ge(N(L+.24).yaw-H.yaw)*St(Z0(L/.24)),sway:k1*i0,list:z1*i0,twist:-T1*Z0(h0/.6,-1,1),swing:h0}}}}var fa=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],I1=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],Po=(t,e)=>t.map(n=>n*e),L1=(t,e)=>t.map((n,o)=>n+e[o]),Ro=(t,e)=>t.map((n,o)=>n-e[o]),Bo=t=>Po(t,1/(Math.hypot(...t)||1)),ca=(t,e)=>Array.from({length:9},(n,o)=>t[o/3|0]*e[o%3]+t[(o/3|0)+3]*e[o%3+3]+t[(o/3|0)+6]*e[o%3+6]),Ks=(t,e,n,o)=>{let[s,c]=[fa(t,e),fa(n,o)];return Array.from({length:9},(r,l)=>n[l/3|0]*t[l%3]+o[l/3|0]*e[l%3]+c[l/3|0]*s[l%3])};function Vs(t,e,n,o,{at:s,yaw:c,pitch:r,knee:l}){let a=t.bone(e),f=[a[0],a[1],a[2],a[4],a[5],a[6],a[8],a[9],a[10]],i=V=>[0,1,2].map(W=>f[W]*V[0]+f[W+3]*V[1]+f[W+6]*V[2]),h=Ro(i(Ro(s,[a[3],a[7],a[11]])),o[0]),[m,p]=[Ro(o[1],o[0]),Ro(o[2],o[1])],[x,g]=[Math.hypot(...m),Math.hypot(...p)],E=Z0(Math.hypot(...h),Math.abs(x-g)+.02,x+g-1e-4),F=Bo(h),I=i([Math.sin(l),0,Math.cos(l)]),O=Bo(Ro(I,Po(F,I1(I,F)))),C=Math.acos(Z0((x*x+E*E-g*g)/(2*x*E),-1,1)),P=L1(Po(F,Math.cos(C)),Po(O,Math.sin(C))),z=Bo(Ro(Po(F,E),Po(P,x))),D=Bo(fa(O,F)),N=V=>Bo(Ro([1,0,0],Po(V,V[0]))),[k,b]=[Bo(m),Bo(p)],[y,A]=[Ks(k,N(k),P,D),Ks(b,N(b),z,D)],[q,_,j,K]=[Math.cos(r),Math.sin(r),Math.cos(c),Math.sin(c)],R=ca(f,[j,K*_,K*q,0,q,-_,-K,j*_,j*q]);t.orient(n[0],y),t.orient(n[1],ca(y,A)),t.orient(n[2],ca(A,R))}var Qs=t=>Math.min(1,Math.max(0,t)),R1=t=>t*t*(3-2*t),$0=(t,e,n)=>R1(Qs((n-t)/(e-t))),Oo=(t,e,n,o)=>o<e?$0(t,e,o):1-$0(e,n,o),yo=7,we=.72,nn=3,Ys=.85,B1=[[1.83,1.05],[1.68,.79],[1.665,.56],[1.785,.425]],P1=[[1.77,-.03],[1.68,.38],[1.69,.77]],O1=[[1.86,-.2],[1.915,.005]],ua=.55,Xs=.09,q1=.16;function ma([t,e],n,o,s,c,{speed:r,period:l,unit:a}){let f=o[o.length-1],i=Math.atan2(s[0]-f[0],s[1]-f[1]),h=Xe([[t,e],...o],{speed:r,from:n,to:i}),m=c+h.lasts;return{end:m+Qe*l,yaw:i,at:f,roam:{begin:c,end:1/0,period:l,first:Ze(c,m,l),at:p=>h.at(p-c),unit:a},walk:(p,x)=>Object.assign(x,h.at(p-c))}}function Zs(t,e,n,o,{speed:s,period:c,unit:r}){let l=z=>z.map(([D,N])=>[t*D,N]),a=!!e.w,i=!!e.c?ma(e.g,n,l(B1),e.c,.45,{speed:s.g,period:c.g,unit:r}):null,h=i?i.end+.4:0,m=i?Math.hypot(e.c[0]-i.at[0],e.c[1]-i.at[1]):0,p=i?[i.at[0]+Math.sin(i.yaw)*.14,i.at[1]+Math.cos(i.yaw)*.14]:[e.g[0]+Math.sin(n)*.17,e.g[1]+Math.cos(n)*.17],x=null,g=1/0;if(a){let z=l(i?O1:P1),D={speed:s.w*Ys,period:c.w/Ys,unit:r},N=ma(e.w,n,z,p,0,D);x=ma(e.w,n,z,p,Math.max(.55,h+nn*we-N.end-.2),D),g=x.end+.12}let E=i?{yaw:i.yaw,at:i.at}:{yaw:n,at:e.g},F=g+.3,I=F+.72,O=a&&(x.at[0]-E.at[0])*Math.cos(E.yaw)-(x.at[1]-E.at[1])*Math.sin(E.yaw)>0?1:-1,C=h+(a?nn:yo)*we,P={w(z,D){x.walk(z,D);let N=Oo(g-.16,g+.12,g+.85,z);D.prowl=$0(x.end-2.2,x.end-1.2,z)*(1-$0(g+.5,g+1.2,z)),D.lunge=N,D.jaws=Oo(g-.22,g-.02,g+.1,z)*.6-$0(g,g+.1,z)*(1-$0(g+.5,g+.8,z))*.12,D.shake=$0(g+.1,g+.2,z)*(1-$0(g+.45,g+.6,z)),D.sniff=Oo(I+.35,I+.9,I+2.4,z),D.ahead=(.09*N-.05*$0(g+.5,g+1.1,z))/r,D.notice=$0(0,.4,z)*(1-$0(x.end-2.4,x.end-1.6,z))},g(z,D){if(i){i.walk(z,D);let q=Math.min((a?nn:yo)-1e-6,Math.max(0,(z-h)/we)),_=q%1,j=z>h&&z<C?1:0,[K,R]=[o[Math.max(0,Math.floor(q)-1)],o[Math.floor(q)]],V=$0(0,.18,_),W=1-j*V*(1-$0(.3,.5,_));D.graze=$0(i.end-.15,h,z)*(1-$0(C,C+.6,z)),D.low=(q/yo)**.8,D.aim=-(K[0]+(R[0]-K[0])*V),D.reach=m-(K[2]+(R[2]-K[2])*V)-.022*W,D.height=K[1]+(R[1]-K[1])*V+.02*W,D.gape=j*Oo(0,.17,.3,_),D.tug=j*Oo(.26,.42,.66,_),D.chew=Math.max(j*$0(.5,.62,_),$0(C,C+.4,z))*(1-$0(g-.1,g,z)),D.ahead=.035*D.low*D.graze/r}if(!a)return;let N=Qs((z-F)/(I-F)),k=Math.max(0,z-I),b=z>I?.09*Math.exp(-7*k)*Math.abs(Math.sin(14*k)):0,y=Math.min(1.53,Math.PI/2*N**2.3)-b;D.startle=Oo(g-.55,g-.2,F+.3,z),D.away=O,D.graze*=1-$0(g-.5,g-.15,z),D.buckle=Oo(g,g+.25,I,z),D.fall=O*Math.max(0,y),D.slump=$0(I-.1,I+.45,z);let A=Xs*(1-Math.cos(y))+ua*Math.sin(y)*(1-.12*N);D.aside=-O*A,D.sunk=Math.max(ua*Math.cos(y)+Xs*Math.sin(y),q1)-ua},c(){}};return{end:a?I+2.6:C+.8,told:a?I+.25:h+2.2*we,pose:(z,D,N)=>P[z](D,N),roams:{w:x&&x.roam,g:i&&i.roam},eaten(z){if(!i||z<=h)return 0;let D=Math.min(a?nn:yo,(z-h)/we),N=Math.floor(D);return N+(D>N?$0(.2,.32,D-N):0)},from:i?Math.atan2(i.at[0]-e.c[0],i.at[1]-e.c[1]):0}}var da=(t,e)=>e.map(n=>Math.max(t,((t*(2.0404*n-.3324)-4.7951*n+.6417)*t+2.7552*n+.6903)*t));function an(t,e,n){let o=Math.imul(t,374761393)+Math.imul(e,668265263)+Math.imul(n,1274126177);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296}function k0(t,e,n){let o=Math.floor(t),s=Math.floor(e),c=Math.floor(n),r=t-o,l=e-s,a=n-c,f=r*r*(3-2*r),i=l*l*(3-2*l),h=a*a*(3-2*a),m=(x,g,E)=>x+(g-x)*E,p=x=>m(m(an(o,s,x),an(o+1,s,x),f),m(an(o,s+1,x),an(o+1,s+1,x),f),i);return m(p(c),p(c+1),h)*2-1}function pa(t){let e=t.reduce((r,l)=>r+l.positions.length/3,0),n=new(e>65535?Uint32Array:Uint16Array)(t.reduce((r,l)=>r+l.indices.length,0)),o=(r,l,a)=>{if(!t.some(h=>h[r]))return null;let f=new Float32Array(e*l).fill(a),i=0;return t.forEach(h=>{h[r]&&f.set(h[r],i*l),i+=h.positions.length/3}),f},s=0,c=0;return t.forEach(r=>{for(let l=0;l<r.indices.length;l++)n[c+l]=r.indices[l]+s;s+=r.positions.length/3,c+=r.indices.length}),{positions:o("positions",3,0),normals:o("normals",3,0),indices:n,extra:o("extra",t[0].extra.length/(t[0].positions.length/3),0),skin:o("skin",4,1),flow:o("flow",3,0),open:o("open",1,1),dense:o("dense",1,0)}}var xa=.4,ye=.02,it=1024,_1=[[-.01,1,1.5,.14,.0034],[-.002,.6,1.2,.19,.0046],[.008,.32,.98,.23,.0056],[.034,.18,.8,.255,.0056],[.084,.26,.7,.225,.0048],[.142,.36,.64,.17,.0039],[.2,.42,.6,.115,.0031],[.252,.44,.56,.07,.0024]],tr=.0025,va=160;function N1(t){let e=$o(t),n=[],o=.004,s=new Uint16Array(va*va),c=[[],[],[],[]],r=0;function l([h,m,p,x,g,E,F,I]){let O=Math.max(3,Math.round(g/o)),C=[99,13,6.5,99][F],P=++r,z=F?b=>1-.97*b:b=>(.55+.45*Math.exp(-b*6))*(1-.72*b),D=C*(.7+.6*e()),N=e()<.5?1:-1,k=p;for(let b=0;b<O;b++){let y=b/O;k+=(E(y)-k)*.14+e.normal()*(F?.04:.006);let A=h+Math.sin(k)*o,q=m+Math.cos(k)*o,_=x*z(y),j=Math.floor((q+ye)/tr)*va+Math.floor((A+xa/2)/tr),K=s[j];if(n.push(h,m,A,q,_,x*z((b+1)/O)),F>1&&K&&K!==P&&(K!==I||b>5))return;if(s[j]=s[j]||P,h=A,m=q,F&&F<3&&b>D){let R=N*(.75+.35*e()),V=k;c[F+1].push([h,m,k+R,_*(F===1?.46:.6),(F===1?.13:.06)*(.6+.8*e())*(1-.4*y),W=>V+R*(1-.35*W),F+1,P]),k-=N*.13,N=-N,D=b+C*(.7+.6*e())}}}l([0,-ye,0,.0125,.37,h=>.05*Math.sin(h*5),0,0]);let a=n.slice(),f=h=>a[Math.min(a.length-6,6*Math.max(0,Math.round((h+ye)/o)))];[1,-1].forEach(h=>{_1.forEach(([m,p,x,g,E])=>{let F=m+(h<0?.015:0)+.006*e(),I=.92+.16*e();c[1].push([f(F)+h*.002,F,h*p,E,g*(.92+.16*e()),O=>h*(p+(x*I-p)*O),1,1])})});let i=0;return c.forEach((h,m)=>{i=m===3?n.length/6:i;for(let p=0;p<h.length;p++)l(h[p])}),{strokes:new Float32Array(n),coarse:i}}var ga=`
const float PIECE = ${xa.toFixed(3)};
const float BELOW = ${ye.toFixed(3)};
`,U1=`${ct}
in vec2 vUv;
layout(location = 0) out vec4 outColor;
uniform float uHead;
${ga}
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

float r = length(p + vec2(0.0, 0.07));
float a = atan(p.x, p.y + 0.07);
float bend = noise(p * 11.0) * 0.12;
float broad = noise(vec2(a * 8.0 + bend * 6.0, r * 10.0));
float narrow = noise(vec2(a * 19.0 + bend * 9.0 + 5.0, r * 15.0));
float creases = noise(vec2(a * 40.0 + bend * 24.0 + 9.0, r * 24.0));
float wrinkles = 1.0 - 2.0 * abs(noise(vec2(a * 62.0 + bend * 40.0 + 2.0, r * 38.0)));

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
`,H1=`${ct}
layout(location = 0) in vec4 aEnds;
layout(location = 1) in vec2 aWidths;
out vec2 vPoint;
flat out vec4 vEnds;
flat out vec2 vWidths;
${ga}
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
`,G1=`${ct}
in vec2 vPoint;
flat in vec4 vEnds;
flat in vec2 vWidths;
layout(location = 0) out vec4 outColor;
void main() {
vec2 axis = vEnds.zw - vEnds.xy;
float t = clamp(dot(vPoint - vEnds.xy, axis) / dot(axis, axis), 0.0, 1.0);
float radius = 0.5 * mix(vWidths.x, vWidths.y, t);
float d = length(vPoint - vEnds.xy - axis * t) / radius;

float ridge = exp(-d * d * 1.1) * 0.8 + exp(-d * d * 0.12) * 0.34;
outColor = vec4(0.0, min(1.0, ridge * radius * 1000.0 * 0.62 / 12.0), smoothstep(1.35, 0.7, d) * smoothstep(0.0, 0.0005, radius) * 0.96, 1.0);
}
`,W1=`${ct}
in vec2 vUv;
layout(location = 0) out vec4 outColor;
uniform sampler2D uHeights;
${ga}
float height(vec2 uv) {
vec3 h = textureLod(uHeights, uv, 0.0).rgb;
return (mix((h.r - 0.5), 0.0, 0.6 * h.b) + h.g) * 12.0;
}
void main() {
vec2 e = 1.0 / vec2(${2*it}.0, ${it}.0);
float texel = PIECE * 1000.0 / ${it}.0;
vec2 slope = vec2(height(vUv + vec2(e.x, 0.0)) - height(vUv - vec2(e.x, 0.0)), height(vUv + vec2(0.0, e.y)) - height(vUv - vec2(0.0, e.y))) / (2.0 * texel);
vec3 h = textureLod(uHeights, vUv, 0.0).rgb;
outColor = vec4(clamp(slope * 0.5 + 0.5, 0.0, 1.0), h.b, h.r);
}
`;function or(t,e=3){let{gl:n,caps:o}=t,{strokes:s,coarse:c}=N1(e),r=Et(n,o.floatTargets?{width:2*it,height:it,internalFormat:n.RGBA16F,format:n.RGBA,type:n.HALF_FLOAT,filter:n.NEAREST}:{width:2*it,height:it,internalFormat:n.RGBA8,format:n.RGBA,type:n.UNSIGNED_BYTE,filter:n.NEAREST}),l=Et(n,{width:2*it,height:it,internalFormat:n.RGBA8,format:n.RGBA,type:n.UNSIGNED_BYTE,filter:n.LINEAR_MIPMAP_LINEAR}),a=[no(n,r),no(n,l)],f=Gt(n,n.ARRAY_BUFFER,s),i=ys(n,[{buffer:f,location:0,size:4,stride:24,offset:0,divisor:1},{buffer:f,location:1,size:2,stride:24,offset:16,divisor:1}]),h=n.createVertexArray(),m=[Ot(n,Do,U1),Ot(n,H1,G1),Ot(n,Do,W1,{uHeights:15})].map(x=>Vt(n,x)),p=n.getExtension("EXT_texture_filter_anisotropic");return n.disable(n.DEPTH_TEST),n.disable(n.CULL_FACE),n.disable(n.BLEND),n.bindFramebuffer(n.FRAMEBUFFER,a[0]),[1,0].forEach((x,g)=>{n.viewport(g*it,0,it,it),n.useProgram(m[0].program),n.uniform1f(m[0].uniforms.uHead,x),n.bindVertexArray(h),n.drawArrays(n.TRIANGLES,0,3)}),n.enable(n.BLEND),n.blendEquation(n.MAX),n.useProgram(m[1].program),n.bindVertexArray(i),[c,s.length/6].forEach((x,g)=>{n.viewport(g*it,0,it,it),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,x)}),n.blendEquation(n.FUNC_ADD),n.disable(n.BLEND),n.viewport(0,0,2*it,it),n.bindFramebuffer(n.FRAMEBUFFER,a[1]),n.useProgram(m[2].program),n.activeTexture(n.TEXTURE15),n.bindTexture(n.TEXTURE_2D,r),n.bindVertexArray(h),n.drawArrays(n.TRIANGLES,0,3),n.bindTexture(n.TEXTURE_2D,l),n.generateMipmap(n.TEXTURE_2D),p&&n.texParameterf(n.TEXTURE_2D,p.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),n.bindTexture(n.TEXTURE_2D,null),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindVertexArray(null),a.forEach(x=>n.deleteFramebuffer(x)),m.forEach(x=>n.deleteProgram(x.program)),n.deleteVertexArray(i),n.deleteVertexArray(h),n.deleteBuffer(f),n.deleteTexture(r),n.enable(n.DEPTH_TEST),n.enable(n.CULL_FACE),l}var K1=[0,.131,0],J1=.117,$1=1.07,sn=.2,er=[[.02,.245,.085,.066],[-.07,.19,.095,.062],[.075,.175,.09,.066],[0,.16,.085,.074],[-.05,.255,0,.092],[.075,.235,-.02,.098],[-.01,.215,-.075,.118]];var j1=`
uniform sampler2D uLeaf;
const vec4 BITE[${yo}] = vec4[](${er.map(t=>`vec4(${t.map(e=>e.toFixed(4)).join(", ")})`).join(", ")});
const vec3 HEAD = vec3(${K1.map(t=>t.toFixed(4)).join(", ")});
float torn(vec3 d) {
return 0.075 * (sin(d.x * 7.0 + 1.3) * sin(d.y * 6.0 + 0.4) + 0.6 * sin(d.z * 11.0 + d.y * 9.0));
}


float bitten(vec3 p, float grown, int but) {
float taken = uColor[15].r;
float d = 1.0;
for (int k = 0; k < ${yo}; k++) {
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

vec3 q = (vLocal - HEAD) / vec3(1.0, ${$1.toFixed(3)}, 1.0);
float r = length(q);
if (vSkin.x >= taken || r > ${(J1-.006).toFixed(4)} || bitten(vLocal, 1.0, int(vSkin.x + 0.5)) < 0.0) {
discard;
}


vec3 up = vec3(0.0, ${Math.cos(sn).toFixed(4)}, ${(-Math.sin(sn)).toFixed(4)});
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
float cut = 1.0 - smoothstep(0.012, 0.016, dot(vLocal - HEAD, vec3(0.0, ${Math.cos(sn).toFixed(4)}, ${(-Math.sin(sn)).toFixed(4)})) + HEAD.y);
colour.rgb *= mix(vec3(1.0), vec3(0.5, 0.36, 0.2), cut);
return;
}
vec3 p = vec3(uColor[15].g * vLocal.x - uColor[15].b * vLocal.z, vLocal.y, uColor[15].b * vLocal.x + uColor[15].g * vLocal.z);
bool head = vMaterial == 0;
float edge = taken > 0.0 ? bitten(p, head ? 1.0 : 1.32, -1) : 1.0;
if (edge < 0.0) {
discard;
}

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

float lit = clamp(1.0 + (inside ? -0.5 : 1.15) * dot(slope, vec2(0.5, -0.8)), 0.4, 1.8);
float stalk = length(vec2((vSkin.x - 0.5) * 1.25, vSkin.y));
float layer = fract(vSkin.w * 0.37);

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

lamina = mix(vec3(0.085, 0.16, 0.038), vec3(0.2, 0.34, 0.07), clamp(smoothstep(0.6, 0.1, stalk) + patches * 0.35 + quilt * 1.0, 0.0, 1.0));
ribs = mix(vec3(0.32, 0.5, 0.14), vec3(0.7, 0.9, 0.28), smoothstep(0.6, 0.1, stalk));
lamina *= exp(mottled * 1.0);
}
colour.rgb = mix(lamina * lit, ribs * mix(1.0, lit, 0.5), vein * 0.92);

colour.rgb = mix(colour.rgb, vec3(0.66, 0.84, 0.28), 0.8 * smoothstep(0.0016 + fwidth(vSkin.z), 0.0004, vSkin.z) * smoothstep(0.1, 0.3, vSkin.y));
colour.rgb = mix(colour.rgb, vec3(0.78, 0.9, 0.42), smoothstep(0.0045, 0.0012, edge));
colour.a = head ? 0.36 : inside ? 0.44 : 0.5;

ao = inside ? vFlow.y : vFlow.x;
colour.rgb *= head ? vec3(mix(0.45, 1.0, smoothstep(0.0, 0.55, ao))) : mix(vec3(0.2, 0.3, 0.16), vec3(1.0), smoothstep(0.08, 0.72, ao));
mirrored = smoothstep(0.1, 1.0, ao) * (head ? 1.0 : inside ? 0.35 : 0.6);
ao = max(ao, head ? 0.22 : 0.2);
through = (head ? 0.0 : 0.85) * (1.0 - 0.45 * vein);
}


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
`;var rn={bites:er.map(([t,e,n])=>[t,e,n]),create(t,e){let{gl:n}=t,o=null,s=vt(t,e,{twoSided:!0,skin:j1,coat:!0,samplers:{uLeaf:10},bind(){n.activeTexture(n.TEXTURE10),n.bindTexture(n.TEXTURE_2D,o)}}),{draw:c,gpu:r,scale:l}=s,a=[1,1,1],f=0;return s.skeleton([[1,0,[0,0,0]],[2,1,[0,0,0]]]),s.scale=(i,h,m)=>{a.splice(0,3,i,h,m),l(i,h,m)},s.gpu=()=>{r(),o=or(t)},s.bite=(i,h=0)=>{f=i,s.material(15,{color:[i,Math.cos(h),Math.sin(h)]}),s.pose(2,0,h,0)},s.draw=i=>{if(i==="shadow"&&f>0){let h=f/yo;l(a[0]*(1-.3*h),a[1]*(1-.66*h),a[2]*(1-.3*h)),c(i),l(...a)}else c(i)},s.bite(0),s},dress(t,e){let n=e?.9:1;t.material(0,{color:[n,n,n],roughness:.36}),t.material(1,{color:[n,n,n],roughness:.45}),t.material(2,{color:[n,n,n],roughness:.42}),t.material(3,{color:[.62*n,.72*n,.36*n],roughness:.6})}};var Xt=Jo(1,22,14);var v0=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],u0=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],xt=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],gt=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],T0=t=>u0(t,1/(Math.hypot(...t)||1)),t0=(t,e,n)=>[t[0]+(e[0]-t[0])*n,t[1]+(e[1]-t[1])*n,t[2]+(e[2]-t[2])*n],cn=t=>[-t[0],t[1],t[2]],Dt=t=>Math.min(1,Math.max(0,t)),T=(t,e,n)=>{let o=Dt((n-t)/(e-t));return o*o*(3-2*o)};var be=1.8,nr=(t,e=0)=>(1-Math.min(1,Math.abs(t))**be)*(1+e*t);function qo([t,e,n],o,s){let c=[o-t*t*o,-e*t*o,-n*t*o],r=Math.hypot(...c),[l,a,f]=c.map(p=>p/r),i=[(e*f-n*a)*o,(n*l-t*f)*o,(t*a-e*l)*o],h=Math.cos(s),m=Math.sin(s);return[[t,e,n],[l*h+i[0]*m,a*h+i[1]*m,f*h+i[2]*m],[i[0]*h-l*m,i[1]*h-a*m,i[2]*h-f*m]]}var m0={length:1.7,beam:.55,sheer:.22,rise:.11,keel:-.24,rocker:.25,thickness:.025,floor:-.143},E0={seat:.5,oarlocks:.8,near:1.25,cabbage:.12,cargo:1,high:.2,lift:.09};function Zo(t){return m0.beam*Math.max(0,1-Math.abs(t)**2.4)**.62}var ln=(t,e)=>Math.sin((t/e-.5)*Math.PI);function _o(t,e,n){let{length:o,sheer:s,rise:c,keel:r,rocker:l}=m0,a=Math.max(0,Zo(t)-n),f=s+c*t*t,i=r*(1-l*t*t)+n;return[o*t,f-(f-i)*Math.sin(e)**1.5,a*Math.cos(e)]}var sr=`
float hullSide(vec2 p) {
float u = clamp(p.x / ${m0.length.toFixed(4)}, -1.0, 1.0);
float sheer = ${m0.sheer.toFixed(4)} + ${m0.rise.toFixed(4)} * u * u;
float keel = ${m0.keel.toFixed(4)} * (1.0 - ${m0.rocker.toFixed(4)} * u * u);
float down = pow(clamp((sheer - p.y) / (sheer - keel), 0.0, 1.0), 1.3333);
return ${m0.beam.toFixed(4)} * pow(max(0.0, 1.0 - pow(abs(u), 2.4)), 0.62) * sqrt(max(0.0, 1.0 - down));
}
`;function V1(t){return Math.max(0,Zo(t/m0.length)-m0.thickness)}function fn(t,e){let n=E0.oarlocks/m0.length;return[e*E0.oarlocks,m0.sheer+m0.rise*n*n+E0.lift,t*(Zo(n)-m0.thickness/2)]}function rr(t,e){let{sheer:n,rise:o,keel:s,rocker:c,thickness:r}=m0,l=n+o*t*t,a=(l-e)/(l-s*(1-c*t*t)-r);return a>=1?0:Math.max(0,Zo(t)-r)*Math.cos(Math.asin(Math.max(0,a)**(1/1.5)))}function Y1(){let t=Ee(),e=40,n=[];for(let o=0;o<=e;o++){let s=-1.45+2.9*o/e,c=rr(s/m0.length,m0.floor)*.97,r=m0.floor,l=m0.floor-.012;n.push([t.vertex([s,r,c],[0,1,0]),t.vertex([s,r,-c],[0,1,0]),t.vertex([s,r,c],[0,0,1]),t.vertex([s,l,c],[0,0,1]),t.vertex([s,r,-c],[0,0,-1]),t.vertex([s,l,-c],[0,0,-1])])}for(let o=0;o<e;o++){let[s,c]=[n[o],n[o+1]];t.quad(s[0],c[0],c[1],s[1],[0,1,0]),t.quad(s[2],c[2],c[3],s[3],[0,0,1]),t.quad(s[4],c[4],c[5],s[5],[0,0,-1])}return t.geometry()}function Ee(){let t=[],e=[],n=[];return{vertex(o,s){return t.push(o[0],o[1],o[2]),e.push(s[0],s[1],s[2]),t.length/3-1},quad(o,s,c,r,l){let a=g=>[t[g*3],t[g*3+1],t[g*3+2]],[f,i,h]=[a(o),a(s),a(c)],m=[i[0]-f[0],i[1]-f[1],i[2]-f[2]],p=[h[0]-f[0],h[1]-f[1],h[2]-f[2]],x=[m[1]*p[2]-m[2]*p[1],m[2]*p[0]-m[0]*p[2],m[0]*p[1]-m[1]*p[0]];x[0]*l[0]+x[1]*l[1]+x[2]*l[2]>=0?n.push(o,s,c,o,c,r):n.push(o,c,s,o,r,c)},geometry(){return{positions:new Float32Array(t),normals:new Float32Array(e),indices:t.length/3>65535?new Uint32Array(n):new Uint16Array(n),extra:null}}}}function ar(t,e){let s=Ee(),c=[],r=.001;for(let l=0;l<=56;l++){let a=ln(l,56),f=[];for(let i=0;i<=18;i++){let h=Math.PI*i/18,m=_o(a,h,t),p=_o(Math.min(1,a+r),h,t).map((O,C)=>O-_o(Math.max(-1,a-r),h,t)[C]),x=_o(a,Math.min(Math.PI,h+r),t).map((O,C)=>O-_o(a,Math.max(0,h-r),t)[C]),g=[x[1]*p[2]-x[2]*p[1],x[2]*p[0]-x[0]*p[2],x[0]*p[1]-x[1]*p[0]],E=(m0.sheer+m0.keel)/2,F=[0,m[1]-E,m[2]],I=Math.hypot(...g)||1;g=g.map(O=>O/I),g[1]*F[1]+g[2]*F[2]<0===e&&(g=g.map(O=>-O)),f.push({index:s.vertex(m,g),n:g})}c.push(f)}for(let l=0;l<56;l++)for(let a=0;a<18;a++){let f=c[l][a],i=f.n;s.quad(f.index,c[l+1][a].index,c[l+1][a+1].index,c[l][a+1].index,i)}return s.geometry()}function X1(){let e=Ee();return[0,Math.PI].forEach(n=>{let o=null;for(let s=0;s<=56;s++){let c=ln(s,56),r=e.vertex(_o(c,n,0),[0,1,0]),l=e.vertex(_o(c,n,m0.thickness),[0,1,0]);o&&e.quad(o[0],r,l,o[1],[0,1,0]),o=[r,l]}}),e.geometry()}function Q1(t){let{length:e,beam:n,sheer:o,rise:s,thickness:c}=m0,r=Ee(),l=24,a=V1(1.5),f=m=>e*(1-((Math.abs(m)+c)/n)**(1/.62))**(1/2.4),i=m=>o+s*(m/e)**2-.003,h=null;for(let m=0;m<=l;m++){let p=-1+2*m/l,x=f(p*a),g=Math.min(x,1.6-.1*p*p),E=[-t,0,0],F=[r.vertex([t*x,i(x),p*a],[0,1,0]),r.vertex([t*g,i(g),p*a],[0,1,0]),r.vertex([t*g,i(g),p*a],E),r.vertex([t*g,i(g)-.024,p*a],E)];h&&(r.quad(h[0],F[0],F[1],h[1],[0,1,0]),r.quad(h[2],F[2],F[3],h[3],E)),h=F}return r.geometry()}var ya={mesh(){let{length:t,sheer:e,rise:n,keel:o,rocker:s}=m0,c=f=>{let i=[];for(let h=0;h<=48;h++){let m=ln(h,48);i.push([t*m,e+n*m*m+.012,f*(Zo(m)+.008)])}return Wt(i,i.map(()=>.016),8)},r=f=>{let i=rr((Math.abs(f)+.11)/t,m0.floor+E0.high-.032);return[Qn(.11,.016,i,.008,2),{at:[f,m0.floor+E0.high-.016,0]},[0,6]]},l=[[ar(0,!0),{},[0,0]],[ar(m0.thickness,!1),{},[0,1]],[X1(),{},[0,3]],[c(1),{},[0,3]],[c(-1),{},[0,3]],[Y1(),{},[0,2]],r(E0.seat),r(-E0.seat)];[-1,1].forEach(f=>{let i=o*(1-s)-.03,h=e+n+.055;l.push([Q1(f),{},[0,3]],[Qn(.03,(h-i)/2,.02,.009,2),{at:[f*(t+.012),(h+i)/2,0]},[0,5]])});let a=[];for(let f=0;f<=16;f++){let i=-1+2*f/16;a.push([t*i,o*(1-s*i*i)-.01,0])}return l.push([Wt(a,a.map(()=>.02),6),{},[0,3]]),[-1,1].forEach(f=>[-1,1].forEach(i=>{let[h,m,p]=fn(i,f);l.push([Wt([[h,m-E0.lift,p],[h,m-.036,p]],[.012,.01],6),{},[0,4]],[zs(.036,.006,20,6),{at:[h,m,p],turn:[Math.PI/2,0,0]},[0,4]])})),Yt(l)},lid(){let e=Ee(),n=null;for(let o=0;o<=56;o++){let s=ln(o,56),c=m0.sheer+m0.rise*s*s-.012,r=Math.max(0,Zo(s)-m0.thickness),l=e.vertex([m0.length*s,c,r],[0,1,0]),a=e.vertex([m0.length*s,c,-r],[0,1,0]);n&&e.quad(n[0],l,a,n[1],[0,1,0]),n=[l,a]}return Yt([[e.geometry(),{},[0,0]]])}},ao={end:-.456,grip:-.406,blade:1.45,middle:.622,mesh(){return Yt([[Wt([[0,0,ao.end+.019],[0,0,-.33]],[.019,.019],20),{},[0,1]],[Wt([[0,0,-.33],[0,0,.45],[0,0,1.24]],[.022,.024,.019],20),{},[0,0]],[Wt([[0,0,-.06],[0,0,.09]],[.028,.028],20),{},[0,1]],[Xt,{at:[0,0,ao.blade],scale:[.01,.078,.25]},[0,0]]])}},ba={joints:{tail:[0,0,-.07,0,1,0]},mesh(){let e=[[Io([[0,-.085],[.012,-.075],[.026,-.045],[.032,-.005],[.028,.035],[.017,.065],[0,.085]],18,1.2),{scale:[.72,1,1],turn:[Math.PI/2,0,0]},[0,0]],[Xt,{at:[0,-.011,.004],scale:[.02,.02,.064]},[0,1]],[Xt,{at:[0,.017,-.098],scale:[.004,.028,.017],turn:[.65,0,0]},[1,2]],[Xt,{at:[0,-.017,-.098],scale:[.004,.028,.017],turn:[-.65,0,0]},[1,2]],[Xt,{at:[0,.031,-.004],scale:[.003,.016,.03],turn:[-.35,0,0]},[0,2]]];return[1,-1].forEach(n=>{e.push([Xt,{at:[.021*n,-.012,.028],scale:[.013,.003,.016],turn:[0,0,.5*n]},[0,2]],[Xt,{at:[.0175*n,.007,.052],scale:.0058},[0,3]])}),Yt(e)}};function cr(){let n=[0,.012,0],o=[0,1,0],s=[];for(let i=0;i<=30;i++){let h=.275+i/30*(2*Math.PI-.55),m=Math.sin(h),p=Math.cos(h);n.push(m*.86,.008,p*.86,m,.05,p),o.push(0,1,0,-m*.35,.94,-p*.35)}for(let i=0;i<30;i++){let h=1+i*2,m=h+2;s.push(0,h,m,h,h+1,m,m,h+1,m+1)}let c={positions:new Float32Array(n),normals:new Float32Array(o),indices:new Uint16Array(s)},r=Lo(.42,.13,-.45,-.25,0,4,3).sheet,l=Lo(.34,.11,-.5,-.25,0,4,3).sheet,a=[.12,.03,-.16],f=[[c,{},[0,0]],[Xt,{at:[a[0],.09,a[2]],scale:[.08,.06,.08]},[2,0]]];for(let i=0;i<8;i++)f.push([r,{at:a,turn:[1.05,i/8*2*Math.PI,0]},[1,0]]);for(let i=0;i<6;i++)f.push([l,{at:a,turn:[.5,i/6*2*Math.PI+.4,0]},[1,0]]);return Yt(f)}var Z1=[0,.25,.5,.75,1],tl=[0,.3,1],te=24,ol=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aRoot;
layout(location = 4) in vec4 aSkin;
layout(location = 5) in vec4 aFlow;
layout(location = 6) in vec4 aLight;
layout(location = 7) in vec4 aDark;
layout(location = 8) in vec4 aHang;
${Fs}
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

vec3 p = aRoot.xyz + along * (aFlow.xyz * t + n * aHang.x * t * (1.0 - 0.4 * t) + aside * aHang.z * t * t);
vec3 run = aFlow.xyz + n * aHang.x * (1.0 - 0.8 * t) + aside * aHang.z * 2.0 * t;
p.y -= along * aHang.y * t * t;
run.y -= aHang.y * 2.0 * t;
int bones = int(aLight.w + 0.5);
int first = bones & 15;
int second = bones >> 4;
p = carried(first, second, aDark.w, vec4(p, 1.0)) * uScale.xyz;
run = carried(first, second, aDark.w, vec4(run, 0.0));
n = carried(first, second, aDark.w, vec4(n, 0.0));
vec3 world = uPlace.xyz + orient(p);
vRun = normalize(orient(run));
vNormal = normalize(orient(n));

vec3 across = cross(vRun, uCamera.xyz - world);
across /= max(length(across), 1e-5);
world += across * aPosition.x * aSkin.w * uWide * uScale.x * (0.35 + 0.65 * smoothstep(0.0, 0.25, t)) * (1.0 - 0.86 * pow(t, 1.7));
vAcross = across;
vWorld = world;
vAt = aPosition.xy;
vLight = aLight.rgb;
vDark = aDark.rgb;

float tones = floor(aHang.w);
vSeed = vec4(aFlow.w, fract(aHang.w), floor(tones / 64.0) / 63.0, mod(tones, 64.0) / 63.0);
gl_Position = uViewProj * vec4(world, 1.0);

vWidth = aSkin.w * uWide * uScale.x * uProj[1][1] * uViewport.y / gl_Position.w;
}
`,el=`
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

float far = smoothstep(0.35, 0.8, soft);
float alpha = mix(fine, (1.0 - vAt.x * vAt.x * vAt.x * vAt.x) * (1.0 - t * t * t), far);

if (alpha < mix(0.12, 0.4, uHard)) {
discard;
}


float band = smoothstep(0.05, 0.3, t + (one - 0.5) * 0.2 * (1.0 - far));
float turn = 0.08 + 0.95 * vSeed.z + (two - 0.5) * 0.26 * (1.0 - far);
float tone = mix(vSeed.w, 1.0 - smoothstep(turn - 0.09, turn + 0.09, t), band);
float whole = clamp(0.95 * vSeed.z, 0.0, 1.0);

if (vSeed.z > 1.01) {
whole = vSeed.z - 64.0 / 63.0;
tone = mix(step(fract(two * 7.31 + one), whole), whole, far);
}
vec3 v = normalize(uCamera.xyz - vWorld);
vec3 n = normalize(vNormal + vAcross * mix((two - 0.5) * 0.7, vAt.x * 0.45, far) + v * 0.1);

float deep = mix(vSeed.y, 1.0, smoothstep(0.0, 0.55, t)) * (1.0 - 0.45 * smoothstep(0.2, 0.5, aside) * (1.0 - far));
vec3 albedo = exp(mix(log(vDark), log(vLight), tone));


albedo = mix(mix(vDark, vLight, whole), albedo, clamp(vWidth * 0.4 - 0.2, 0.0, 1.0)) * uDim;
float shadow = shadowAt(vWorld, n);
vec3 sun = uLightColor.rgb * uLightDir.w;
albedo = mix(albedo, uTint, uFlash);



vec3 sky = irradiance(n);
sky = mix(sky, vec3(dot(sky, vec3(0.2126, 0.7152, 0.0722))), 0.7);
vec3 color = albedo / PI * deep * (sky * mix(0.75, 1.0, deep) + sun * shadow * max(0.0, (dot(n, uLightDir.xyz) + 0.3) / 1.3));
for (int i = 0; i < int(uFloor.w); i++) {
vec3 to = uPoint[2 * i].xyz - vWorld;
float d = dot(to, to);
color += albedo / PI * uPoint[2 * i + 1].rgb * max(0.0, 1.0 - d / (uPoint[2 * i].w * uPoint[2 * i].w)) * (0.5 + 0.5 * dot(n, to) * inversesqrt(d)) / (d + 1.0);
}

vec3 strand = normalize(vRun + vNormal * (one - 0.5) * 0.35 * (1.0 - far));
float th = dot(strand, normalize(uLightDir.xyz + v));
float primary = pow(max(0.0, 1.0 - (th + 0.08) * (th + 0.08)), 70.0);
float secondary = pow(max(0.0, 1.0 - (th - 0.14) * (th - 0.14)), 16.0);
color += sun * shadow * smoothstep(-0.2, 0.5, dot(n, uLightDir.xyz)) * deep * (0.012 * primary * (0.15 + 0.85 * tone) + 0.12 * secondary * albedo);

float rim = pow(1.0 - max(dot(normalize(vNormal), v), 0.0), 3.0);
color += (albedo * 0.5 * (0.45 + 0.55 * shadow) + uRim) * rim * t;
color += albedo * uGlow + uTint * uFlash * 0.6;
writeColor(mix(uFog.rgb, color, exp(-uFog.w * length(uCamera.xyz - vWorld))), mix(alpha, 1.0, uHard));
}
`;function lr(t){let e=t.flatMap(o=>[-1,o,0,1,o,0]),n=t.slice(1).flatMap((o,s)=>[0,1,2,1,3,2].map(c=>s*2+c));return{positions:new Float32Array(e),normals:new Float32Array(e.length),indices:new Uint16Array(n),extra:null}}function nl(t){let e=t;return()=>{e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}var al=(t,e)=>{let n=Math.round(t.extra[e*4]);return{bones:n,bone:t.extra[e*4+2]>.5?n>>4:n&15,weight:t.extra[e*4+2],material:Math.round(t.extra[e*4+1])&15}},ir=(t,e)=>{let n=da(e,t.map(o=>Math.min(.94,o/2.6)));return t.map((o,s)=>o*n[s])};function sl(t,e,n){let[o,s,c]=[e[n]*3,e[n+1]*3,e[n+2]*3],r=[t[s]-t[o],t[s+1]-t[o+1],t[s+2]-t[o+2]],l=[t[c]-t[o],t[c+1]-t[o+1],t[c+2]-t[o+2]];return Math.hypot(r[1]*l[2]-r[2]*l[1],r[2]*l[0]-r[0]*l[2],r[0]*l[1]-r[1]*l[0])/2}function*oe(t,e,n,o=1,s=0){let c=nl(o),{positions:r,normals:l,indices:a,dense:f,open:i}=t,h=a.length/3,m=new Float64Array(h+1);for(let y=0;y<h;y++){let A=f[a[y*3]]+f[a[y*3+1]]+f[a[y*3+2]];m[y+1]=m[y]+(A>0?sl(r,a,y*3)*A:0)}let p=new Uint32Array(n);for(let y=0,A=0;y<n;y++){let q=(y+c())/n*m[h];for(;A<h-1&&m[A+1]<q;)A+=1;p[y]=A}for(let y=n-1;y>0;y--){let A=Math.floor(c()*(y+1)),q=p[y];p[y]=p[A],p[A]=q}let x=y=>{let A=p[y]*3;for(let q=0;q<8;q++){let _=Ea(y,o+101*(q+1)),j=Math.sqrt(_(1)),K=[1-j,j*(1-_(2)),j*_(2)],R=h0=>[0,1,2].map(f0=>h0[a[A]*3+f0]*K[0]+h0[a[A+1]*3+f0]*K[1]+h0[a[A+2]*3+f0]*K[2]),V=R(r),W=R(l),s0=Math.hypot(...W)||1,L=W.map(h0=>h0/s0),{bones:H,bone:J,weight:Q,material:d0}=al(t,a[A+(K[0]>K[1]&&K[0]>K[2]?0:K[1]>K[2]?1:2)]),i0=e(V,L,J,d0);if(i0){if(i){let h0=K[0]*i[a[A]]+K[1]*i[a[A+1]]+K[2]*i[a[A+2]];i0.light=ir(i0.light,h0),i0.dark=ir(i0.dark,h0)}return{place:V,out:L,s:i0,bones:H,weight:Q,under:_(3)<i0.under}}}return null},g=[];for(let y=0;y<n;y+=12)g.push(x(y)),y%768===0&&(yield);let E=g.filter(y=>y).map(({place:y,out:A,s:q})=>({place:y,out:A,length:q.length*(.85+.35*c()),flow:rl(q.flow,A,(c()-.5)*2*q.stray),tone:c(),rise:.6+.8*c(),curl:c()-.5,plain:q.plain})),F=E.filter((y,A)=>A%5===0&&!y.plain).map(({...y})=>y);for(let y=0;y<E.length;y++){let A=E[y];if(!A.plain&&Ea(y,o+1)(0)<.7){let q=1/0;for(let _ of F){let j=fr(_.place,A.place,A.flow);j<q&&(q=j,A.tone=_.tone)}}y%64===0&&(yield)}let I=.04,O=[0,1,2].map(y=>E.reduce((A,q)=>Math.min(A,q.place[y]),1/0)-I),C=[0,1,2].map(y=>Math.floor((E.reduce((A,q)=>Math.max(A,q.place[y]),-1/0)-O[y])/I)+2),P=y=>y.map((A,q)=>Math.min(C[q]-2,Math.max(1,Math.floor((A-O[q])/I)))),z=new Int32Array(C[0]*C[1]*C[2]).fill(-1),D=new Int32Array(E.length);E.forEach(({place:y},A)=>{let[q,_,j]=P(y),K=q+C[0]*(_+C[1]*j);D[A]=z[K],z[K]=A});let N=new Float32Array(n*te);function k(y){let A=y%12?x(y):g[y/12];if(!A)return;let{place:q,out:_,s:j,bones:K,weight:R,under:V}=A,[W,s0,L]=P(q),{flow:H}=j,J=null,Q=1/0,d0=1/0;for(let j0=0;j0<27;j0++){let et=W+j0%3-1+C[0]*(s0+Math.floor(j0/3)%3-1+C[1]*(L+Math.floor(j0/9)-1));for(let ut=z[et];ut>=0;ut=D[ut]){let p0=E[ut],Pt=fr(p0.place,q,H);Pt<d0&&p0.out[0]*_[0]+p0.out[1]*_[1]+p0.out[2]*_[2]>.5&&(d0=Math.max(Pt,Q),Pt<Q&&(d0=Q,Q=Pt,J=p0))}}let i0=Math.min(.92,Math.max(.08,j.mean)),h0=Ea(y,o),f0=j.length*(.8+.4*h0(1)),n0=H,{light:A0,dark:R0,lift:Tt}=j,B0=j.width*(.75+.5*h0(2)),w0=h0(3),tt=(j.bend??.3)*(h0(4)-.5);if(J){let j0=j.clump*Math.min(1,Math.max(0,1.8-Q/f0)),et=Math.min(1,Math.max(0,(Q/Math.max(d0,1e-6)-.45)/.55));n0=_t(H.map((Pt,Co)=>Pt+((J.place[Co]+J.flow[Co]*J.length-q[Co])/f0-Pt)*j0),_);let ut=j.plain?.45:.8;w0=w0<ut?J.tone:(w0-ut)/(1-ut),Tt*=J.rise*(1-.35*et),tt+=.35*J.curl;let p0=1-j.clump*.95*et*et;A0=A0.map(Pt=>Pt*p0),R0=R0.map(Pt=>Pt*p0)}let ot=w0**(1/i0-1);if(j.mixed!==void 0)R0=R0.map(j0=>j0*(.65+.7*w0)*(V?.8:1)),ot=64/63+Math.min(1,Math.max(0,j.mixed+(j.mixed&&.5*(h0(8)-.5)))),f0*=V?.75:1;else if(V){let j0=A0.map((et,ut)=>(j.plain?.93:.62)*R0[ut]**(1-i0)*et**i0);A0=j0,R0=j0,f0*=.72,Tt*=.5,B0*=1.35,ot=1}else j.plain&&(A0=A0.map((j0,et)=>R0[et]**(1-ot)*j0**ot),R0=A0);!V&&h0(5)<.07&&(f0*=1.3,Tt*=1.7,B0*=.55),N.set([...q,f0,..._,B0,...n0,h0(6),...A0,K,...R0,R,Tt*(.8+.4*h0(7)),j.hang,tt,Math.round(ot*63)*64+Math.round(i0*63)+Math.min(.98,j.deep)],y*te)}let b={data:N,count:n,grown:0,grow(y){for(;b.grown<y;b.grown++)k(b.grown)}};for(;b.grown<Math.min(n,s);)b.grow(Math.min(n,s,b.grown+64)),yield;return b}function fr(t,e,n){let[o,s,c]=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],r=o*n[0]+s*n[1]+c*n[2];return Math.sqrt(Math.max(0,o*o+s*s+c*c-.86*r*r))}function Ea(t,e){return n=>{let o=Math.imul(t*8+n+e*65537,2654435761);return o=Math.imul(o^o>>>15,2246822519),o=Math.imul(o^o>>>13,3266489917),((o^o>>>16)>>>0)/4294967296}}function rl(t,e,n){let o=Math.cos(n),s=Math.sin(n),c=[t[0]*o+(e[1]*t[2]-e[2]*t[1])*s,t[1]*o+(e[2]*t[0]-e[0]*t[2])*s,t[2]*o+(e[0]*t[1]-e[1]*t[0])*s];return _t(c,e)}function _t(t,e){let n=t[0]*e[0]+t[1]*e[1]+t[2]*e[2],o=[t[0]-n*e[0],t[1]-n*e[1],t[2]-n*e[2]],s=Math.hypot(...o);return s>1e-4?o.map(c=>c/s):[0,-1,0]}var No=.16;function ee(t,e,n=e.count){let{gl:o}=t,s=null,c=1,r=!1;function l(a){let f=e.grown;f<a&&(e.grow(r?Math.min(a,f+800):a),o.bindBuffer(o.ARRAY_BUFFER,s.buffer),o.bufferSubData(o.ARRAY_BUFFER,f*te*4,e.data,f*te,(e.grown-f)*te),e.grown<a&&t.redraw())}return{dim(a){c=a},gpu(){let a=Gt(o,o.ARRAY_BUFFER,e.data),f={buffer:a,stride:te*4,attributes:[3,4,5,6,7,8].map((i,h)=>({location:i,size:4,offset:h*16}))};s={buffer:a,near:rt(o,lr(Z1),f),far:rt(o,lr(tl),f),program:t.program({vertex:ol,fragment:el})}},draw(a,{rig:f,tint:i,flash:h,glow:m,rim:p}){let{program:x,uniforms:g}=s.program.color,{eye:E,projection:F}=t.camera,{place:I,scale:O}=f,C=t.renderHeight*.5*F[5]*O[0]/Math.max(.1,Math.hypot(E[0]-I[0],E[1]-I[1],E[2]-I[2])),P=a==="reflection",z=Math.min(1,Math.max(No,C/850))*(P?.34:1),D=Math.min(e.count,Math.ceil(n*z));l(D),r=r||a==="color";let N=Math.min(D,e.grown),k=C<150||P;o.useProgram(x),ks(o,g,f),o.uniform3fv(g.uTint,i),o.uniform1f(g.uFlash,h),o.uniform1f(g.uGlow,m),o.uniform3fv(g.uRim,p),o.uniform1f(g.uDim,c),o.uniform1f(g.uHard,P?1:0),o.uniform1f(g.uWide,Math.sqrt(n/N)*(k?1.08:1)),o.disable(o.CULL_FACE),o.enable(o.SAMPLE_ALPHA_TO_COVERAGE),pt(o,k?s.far:s.near,N),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.enable(o.CULL_FACE)}}}var Ae=.38,At=[Math.sin(Ae),-Math.cos(Ae),0],Ft=[Math.cos(Ae),Math.sin(Ae),0],io=[.185,1.415,-.01],bo=v0(io,u0(At,.29)),fo=v0(bo,u0(At,.255)),ne=[0,1.657,0];var ho={at:t=>v0(ne,[.0318*t,0,.0655]),radius:.0121,axis:t=>T0([.03*t,-.03,1]),slant:.05},ae=[[1,0,[0,.95,0]],[2,1,[0,1.06,-.01],.06],[3,2,[0,1.5,-.005],.035],[4,2,io,.05],[5,4,bo,.03,1],[6,2,cn(io),.05],[7,6,cn(bo),.03,1],[8,1,[.092,.92,0],.05],[9,8,[.098,.49,.012],.035],[10,1,[-.092,.92,0],.05],[11,10,[-.098,.49,.012],.035],[12,9,[.1,.09,-.005],.02],[13,11,[-.1,.09,-.005],.02],[14,5,fo,.015,1],[15,7,cn(fo),.015,1]],hn=(t,e)=>{let n=gt(e,t);return[Math.atan2(n[2],e[2]),-Math.asin(Math.max(-1,Math.min(1,t[2]))),Math.atan2(t[1],t[0])]};var hr=[{at:[.091,.0315,.001],bones:[.043,.026,.0235],thick:[.0108,.0099,.0088,.0077],bent:[.42,.98,1.26],lean:-.03,closes:[.01,.84,.06]},{at:[.0955,.0105,.004],bones:[.048,.03,.0245],thick:[.0112,.0102,.009,.0079],bent:[.5,1.18,1.5],lean:0,closes:[.27,.75,.16]},{at:[.0905,-.0112,.003],bones:[.044,.028,.0245],thick:[.0106,.0096,.0085,.0074],bent:[.58,1.34,1.68],lean:.05,closes:[.17,.56,.19]},{at:[.08,-.0305,-.002],bones:[.035,.02,.021],thick:[.0094,.0084,.0074,.0066],bent:[.62,1.4,1.74],lean:.12,closes:[-.26,.5,-.24]}],ur={points:[[.016,.02,-.009],[.056,.0445,-.0175],[.089,.0545,-.0285],[.115,.0545,-.0415]],thick:[.0145,.0122,.0112,.0092],closes:[[-.017,.035,.023],[.097,-.085,.213],[-.228,-.079,-.455]]},mr={beyond:.09,out:-.0335,askew:.21,end:.05},dr={beyond:.085,out:-.017},pr=(t,e)=>[Math.cos(t),e,-Math.sin(t)].map(n=>n/Math.hypot(1,e)),cl=[...hr.map(({at:t,bones:e,thick:n,bent:o,lean:s,closes:c})=>{let r=[t];return e.forEach((l,a)=>r.push(r[a].map((f,i)=>f+pr(o[a],s)[i]*l))),{points:r,thick:n,closes:c.map(l=>[0,l,0]),opens:o.map((l,a)=>[0,-.55*(l-(o[a-1]??0)),0])}}),{...ur,opens:[[0,0,.2],[0,0,.1],[0,0,0]]}];var Aa=t=>{let e=cl.flatMap(n=>n[t].slice(0,3)).map(n=>`vec3(${n.map(o=>o.toFixed(4)).join(", ")})`);return`vec3[${e.length}](${e.join(", ")})`},un=t=>`vec3(${t.map(e=>e.toFixed(5)).join(", ")})`,vr=`
const vec3 JOINTS[15] = ${Aa("points")};
const vec3 CLOSES[15] = ${Aa("closes")};
const vec3 OPENS[15] = ${Aa("opens")};
vec3 turned(vec3 v, vec3 axis, float angle) {
return v * cos(angle) + cross(axis, v) * sin(angle) + axis * dot(axis, v) * (1.0 - cos(angle));
}
void reshape(inout vec3 p, inout vec3 n) {
if (aFlow.z < 4.0 || uShape == vec2(0.0)) {
return;
}

vec3 side = vec3(p.x < 0.0 ? -1.0 : 1.0, 1.0, 1.0);
mat3 hand = mat3(${un(At)}, vec3(0.0, 0.0, 1.0), ${un(Ft)});
vec3 q = (p * side - ${un(fo)}) * hand;
vec3 m = (n * side) * hand;
int finger = int(aFlow.z / 4.0) - 1;
float reached = aFlow.z - 4.0 * float(finger + 1);

for (int i = 2; i >= 0; i--) {
int j = finger * 3 + i;
vec3 turn = uShape.x * CLOSES[j] + uShape.y * OPENS[j];
float angle = length(turn);
if (angle > 0.0001) {
vec3 axis = turn / angle;
angle *= clamp(reached - float(i), 0.0, 1.0);
q = JOINTS[j] + turned(q - JOINTS[j], axis, angle);
m = turned(m, axis, angle);
}
}
p = (hand * q + ${un(fo)}) * side;
n = (hand * m) * side;
}
`;var xr=t=>(e,n,o)=>v0(t,v0(u0(At,e),[Ft[0]*o,Ft[1]*o,n])),gf=xr(bo),Mf=xr(fo);var il=[0,0,1],wf=hn(Ft,il);var _f=2*Math.PI;var Nf=Io([[0,0],[.0088,0],[.0092,.0012],[.0082,.0026],[.0062,.002],[.0045,.0024],[0,.0029]],20,.5);var Kf=2*Math.PI;var Fe={outer:.0131,inner:.0153,upper:.0041,lower:.0048,skew:[-.17,.2],around:72,floor:t=>(t<0?.8:.17)*Math.min(1,Math.abs(t))**6,rows:[[-4e-4,1e-4,10],[3e-4,9e-4,10],[.0011,.0014,10],[.0011,.0014,11],[.0026,.0016,11],[.0043,.0014,11],[.0062,.0012,11],[.0082,.001,11]],laid:[[[0,0],[0,0],[0,0],[0,0],[.45,2e-4],[.95,25e-5],[1,25e-5],[1,-.0012]],[[0,0],[0,0],[0,0],[0,0],[1,2e-4],[1,-.0012],[1,-.002],[1,-.0025]]],hole:[.004,.0015]};function dl(t,e){let[n,o,s]=qo(ho.axis(e),e,ho.slant),c=v0(t,u0(ho.at(e),-1)),[r,l,a]=[o,s,n].map(h=>xt(c,h)),f=r<0?Fe.inner:Fe.outer,i=(l>0?Fe.upper:Fe.lower)*nr(r/f,Fe.skew[l>0?0:1]);return[r,l,a,Math.abs(r)<f?Math.abs(l)-i:Math.hypot(Math.abs(r)-f,l)]}var xn=(()=>{let t=T0([.08,.965,-.24]),e=_t(T0([.9,0,.42]),t);return{at:[.0715,-.0145,-.0135],back:gt(t,e),up:t,out:e}})(),br=t=>[xn.back,xn.up,xn.out].map(e=>xt(v0(t,u0(xn.at,-1)),e));var Er=([t,e,n])=>{let o=t/.0258;if(n<.074||o>=1)return 0;let s=-.0674+(.0074-.0016*Math.exp(-((t/.0035)**2)))*(1-o*o),c=-.0676-.009*(1-o*o);return T(9e-4,-9e-4,Math.max(e-s,c-e))},pl=([t,e,n],o)=>{let s=-.034-.03*T(.018,.074,n)+.05*T(.022,.012,n),c=-.08-.046*T(-.02,.04,n),r=n>.074?T(.0145,.0235,t+o*.001)+T(-.0775,-.0875,e+o*.001)+.8*T(.009,.003,t)*T(-.0755,-.0795,e):1;return T(.007,-.011,e-s+o*.005)*T(-.008,.008,e-c+o*.007)*T(-.008,.002,n+o*.004)*Math.min(1,r)*(1-Er([t,e,n]))},vl=([t,e,n],o)=>n<.072?0:T(.0015,-.0015,e+.0492+.3*t+o*.002)*T(-.0695,-.066,e+.1*t)*T(.036,.031,t)*(1-.9*Er([t,e,n])),xl=([t,e,n],o)=>{let[s,c]=br([t,e,n]);return T(-.088,-.066,e+.3*t+o*.006)*T(.033,.018,n-.3*Math.max(0,e-.016)+o*.005)*Math.max(T(-.012,-.022,n),T(-.008,.002,e+o*.003))*T(.085,.07,e)*T(.85,1.1,Math.hypot((s-.002)/.0155,(c-.003)/.0295))},Ar=([t,e])=>{let n=(t-.0115)/.044;return[n,(e-.0166-.0048*T(-.1,.68,n)+.0072*T(.6,1.05,n))/(.0047-.0027*T(.35,1,n))]},gl=t=>{let[e,n]=Ar(t);return t[2]<.04?0:T(-.08,.2,e)*T(1.06,.8,e)*Math.exp(-(Math.abs(n)**2.8))},Ml=t=>[Math.abs(t[0]),t[1]-ne[1],t[2]-ne[2]],wl=t=>k0(t[0]*150,t[1]*150,t[2]*150);var yl=[.125,.069,.04],bl=[.21,.092,.038],El=[.5,.42,.34];function Fr(t,e,n,o){if(n===5||n===7){let P=[n===5?At[0]:-At[0],At[1],0],z=[n===5?Ft[0]:-Ft[0],Ft[1],0],D=T(-.5,.35,xt(e,z));return D>.1&&t[1]<1.12&&t[1]>.915?{density:.1*D,under:0,length:.017,width:17e-5,lift:.14,hang:.05,stray:.6,clump:0,bend:.6,flow:_t(v0(P,u0([0,0,-1],.5)),e),light:[.5,.32,.18],dark:[.24,.135,.075],mean:.5,plain:!0,deep:1,skin:[1,1,1,0]}:null}if(n!==3||o!==0&&o!==11&&o!==10)return null;let s=t[0]<0?-1:1,c=Ml(t),[r,l,a]=c,f=wl(t),i=k0(t[0]*45,t[1]*45+9,t[2]*45),h=(P,z,D=1)=>{let N=t0(yl,bl,Dt(.35+.9*k0(t[0]*900,t[1]*900,t[2]*900)));return{under:.25*D,hang:.12,stray:.35,plain:!0,mixed:Dt(z*(1+.6*i)),light:El,dark:u0(N,1.5-.5*D),mean:.5,skin:[1,1,1,0],...P,deep:(P.deep??.55)*D+.95*(1-D),clump:(P.clump??.3)*D,width:P.width*(.35+.65*D),length:P.length*(.6+.4*T(.1,.8,D)),flow:_t(P.flow,e)}};if(o===10||o===11){let[,P,z]=qo(ho.axis(s),s,ho.slant),[D,N,k,b]=dl(t,s),y=N>0;return k>0&&(o===11||y)&&b<.0013&&b>3e-4&&D>-.012&&D<.0126?h({density:y?8*T(-.012,-.007,D)*T(.013,.01,D):3,length:y?.0018+7e-4*T(-.002,.008,D)-8e-4*T(.0085,.0126,D):.0018,width:y?1e-4:7e-5,lift:y?2.4:1.4,hang:y?-1.3:.1,clump:0,stray:.25,under:0,deep:1,flow:v0(u0(z,-1),u0(P,D*40)),dark:[.055,.034,.024]},0):null}let[m,p,x,g]=[pl(c,f),vl(c,f),xl(c,f),gl(c)],E=Math.max(m,p,x,g);if(E<.12)return null;if(g===E){let[P,z]=Ar(c);return h({density:2*g,length:.009-.0015*Dt(P),width:32e-5,lift:.22,hang:.03,clump:.12,stray:.35,under:.1,deep:.85,flow:t0([.5*s,.85,0],[s,.5-.42*z-.85*T(.45,1,P),-.35*Dt(P)],T(-.02,.3,P))},.12,g)}if(p===E)return h({density:1.9*p,length:.011+.004*T(.01,.025,r),width:45e-5,lift:.26,stray:.4,bend:.5,flow:[s*(.22+34*r),-1,0]},.26,p);if(m>=x){let P=T(.035,.012,r)*T(-.07,-.09,l),z=T(-.045,-.02,l),D=T(.016,.006,r)*T(-.094,-.082,l);return h({density:1.6*m**1.1,length:(.012+.006*P)*(1-.45*z)*(1-.35*D),width:5e-4,lift:.36-.1*z+.5*D,hang:.16,clump:.3,stray:.7,bend:.8,flow:t0([.12*s+.35*i,-1,.28+.25*P],[.08*s+.3*i,-.35,.95],T(-.25,-.85,e[1])*T(-.09,-.105,l))},.2+.42*P+.2*z,m)}let F=T(.03,-.075,l),[I,O]=br(c),C=T(.034,.02,Math.abs(I+.004))*T(.062,.046,O)*T(-.03,-.015,O);return h({density:(1+.8*F)*x**1.1,length:.021-.0135*F-.008*Math.max(.8*C,T(-.005,.02,a)),width:55e-5-2e-4*F,lift:.16,hang:.06,clump:.35-.25*F,stray:.35,flow:t0(t0([0,-1,-.42],[0,-.75,-.85],T(-.02,.02,a)),t0([0,-1,-.05],[0,-.16,-1],T(.012,.032,O)),C)},.14+.36*T(-.03,.01,a),x)}var gn=`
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
`,se=`
vec4 mirrors(vec3 n, vec3 v, float eye) {
vec3 r = reflect(-v, n);
vec3 right = vec3(uView[0][0], uView[1][0], uView[2][0]);
vec3 above = vec3(uView[0][1], uView[1][1], uView[2][1]);
return vec4(
smoothstep(mix(-0.5, 0.0, eye), mix(0.9, 0.5, eye), r.y),
smoothstep(mix(0.9, 0.972, eye), mix(1.0, 0.985, eye), dot(r, uLightDir.xyz)),
smoothstep(mix(0.8, 0.955, eye), mix(1.0, 0.975, eye), dot(r, normalize(mat3(v, above, right) * mix(vec3(0.62, 0.62, -0.48), vec3(0.84, 0.42, -0.34), eye)))),
pow(1.0 - max(dot(n, v), 0.0), 5.0));
}
`,Fa=t=>`vec3(${t.map(e=>e.toFixed(5)).join(", ")})`,re=(t,e,n,o)=>{let[s,c,r]=qo(t,1,e);return`


vec3 atRest(vec3 d) {
vec3 a = normalize(dFdx(vWorld));
vec3 b = normalize(cross(a, dFdy(vWorld)));
vec3 p = normalize(dFdx(vLocal));
vec3 q = normalize(cross(p, dFdy(vLocal)));
return p * dot(d, a) + q * dot(d, b) + cross(q, p) * dot(d, cross(b, a));
}
vec2 irisAt(vec3 v) {
vec3 w = atRest(v) * vec3(vLocal.x < 0.0 ? -1.0 : 1.0, 1.0, 1.0);
vec3 e = normalize(vSkin.xyz);
float dome = max(0.0, 1.0 - dot(e.xy, e.xy) / 0.5);
vec3 n = normalize(e + vec3(e.xy, 0.0) * 0.45 * min(1.0, dome * 3.0));
vec3 ray = refract(-vec3(dot(w, ${Fa(c)}), dot(w, ${Fa(r)}), dot(w, ${Fa(s)})), n, 1.0 / 1.336);
vec3 from = e * (1.0 + 0.09 * dome);
vec2 met = from.xy + ray.xy * (${n.toFixed(3)} - from.z) / min(ray.z, -0.2);
return mix(met, e.xy, smoothstep(${(o*.92).toFixed(3)}, ${(o*1.04).toFixed(3)}, length(e.xy)));
}
`};var Mn=t=>`vec3(${t.map(e=>e.toFixed(4)).join(", ")})`,kr=`${se}${re(ho.axis(1),ho.slant,.83,.475)}
const vec3 EYES = ${Mn(ne)};
const vec3 ARM = ${Mn(At)};
const vec3 OUT = ${Mn(Ft)};
const vec3 SHOULDER = ${Mn(io)};
const vec3 STITCH = vec3(0.62, 0.27, 0.075);
vec3 flesh = vec3(0.0);

float groove(float d, float w) {
return exp(-(d * d) / (w * w));
}

float fold(float d) {
return 0.6 * groove(d, 0.0026) + 0.5 * groove(d, 0.0006);
}

float creases(vec3 q, float scale) {
float a = 1.0 - abs(2.0 * noise3(q * scale + 0.7 * noise3(q * scale * 0.45)) - 1.0);
float b = 1.0 - abs(2.0 * noise3(q * scale * 2.7 + 3.0) - 1.0);
return pow(a, 5.0) + 0.45 * pow(b, 4.0);
}

float stripe(float x, float c, float w, float soft) {
return smoothstep(w + soft, w - soft, abs(x - c));
}

vec3 threads(float at, vec3 ground, float soft) {
float s = fract(at / 0.066);
vec3 dark = vec3(0.028, 0.024, 0.03);
vec3 c = mix(ground, dark, 0.94 * stripe(s, 0.24, 0.17, soft));
c = mix(c, vec3(0.62, 0.4, 0.2), 0.8 * stripe(s, 0.24, 0.016, soft));
c = mix(c, dark, 0.8 * stripe(s, 0.6, 0.02, soft));
return mix(c, dark, 0.8 * stripe(s, 0.86, 0.02, soft));
}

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

vec3 q = vLocal;
float pores = noise3(q * 1700.0) * (1.0 - smoothstep(0.15, 0.5, pixel * 1700.0));
float grain = noise3(q * 700.0) * (1.0 - smoothstep(0.15, 0.5, pixel * 700.0));
float blotch = noise3(q * 55.0) * 0.55 + noise3(q * 150.0 + 7.0) * 0.45;
float spots = smoothstep(0.7, 0.95, noise3(q * 330.0 + 3.0)) * smoothstep(0.4, 0.7, noise3(q * 40.0 + 1.0));
float lines = 0.0;
float shut = 0.0;
float behind = 1.0;
vec2 rough = vec2(0.6, 1.0);
if (vMaterial == 13) {
pores = noise3(q * vec3(500.0, 60.0, 500.0));
} else if (q.y < 1.25) {

float past = vFlow.x + 0.0026 * (noise3(q * 260.0) - 0.5);
for (int i = -1; i < 2; i++) {
lines += (0.75 - 0.3 * abs(float(i))) * groove(past - 0.0026 * float(i), 0.0006) * (0.4 + 0.9 * noise3(q * 300.0 + float(i) * 5.0));
}
lines *= vFlow.y;
lines += 0.22 * creases(q, 210.0);
lines *= 1.0 - smoothstep(0.0006, 0.0018, pixel);
spots = max(spots, 0.8 * smoothstep(0.62, 0.85, noise3(q * 210.0 + 9.0)) * smoothstep(0.35, 0.6, noise3(q * 30.0)));
}
if (q.y > 1.25) {

vec3 f = vec3(abs(q.x), q.yz - EYES.yz);
float middle = smoothstep(0.034, 0.01, f.x) * step(0.06, f.z);


sheltered = smoothstep(0.045, 0.02, f.y);
vec3 facing = normalize(vFacing);
behind = 1.0 - smoothstep(0.03, 0.05, f.z) * max(smoothstep(-0.05, 0.25, -sign(q.x) * facing.x) * smoothstep(0.004, 0.012, f.x), smoothstep(0.3, 0.7, -facing.y));
rough = vec2(-0.12 - 0.2 * middle, 0.16);
colour.a *= 1.0 - 0.16 * middle;
if (vMaterial != 12 && f.z > 0.03) {


float side = 0.4 * (f.x - 0.0455) + 0.92 * (0.0695 - f.z);
float r = length(vec2(side, f.y));
float a = atan(f.y, side);
for (int i = 0; i < 3; i++) {
float k = float(i);
float at = 0.0325 + 0.0088 * k + 0.003 * sin(min(f.x, 0.05) * 52.0) + 0.0034 * (noise3(vec3(q.x * 55.0, k * 5.0, 1.0)) - 0.5);
lines += (0.18 + 0.42 * noise3(vec3(q.x * 60.0, k * 9.0, 2.0))) * fold(f.y - at) * smoothstep(0.056, 0.024, f.x);
lines += 0.3 * groove((a + 0.62 - 0.5 * k - 7.0 * r * (noise3(vec3(k * 7.0, r * 90.0, 1.0)) - 0.5)) * r, 0.0009) * smoothstep(0.003, 0.009, r) * smoothstep(0.024, 0.01, r) * step(0.0, side);
}

shut = groove(f.y + 0.0672 + 0.0008 * groove(f.x, 0.004) + 0.0016 * smoothstep(0.013, 0.026, f.x), 0.0006) * smoothstep(0.0285, 0.024, f.x) * step(0.07, f.z);
lines += 0.5 * fold(f.x - 0.0072 - 0.1 * (f.y - 0.02)) * smoothstep(0.008, 0.016, f.y) * smoothstep(0.034, 0.022, f.y);
lines += 0.3 * fold(f.y + 0.0088 + 7.0 * (f.x - 0.034) * (f.x - 0.034)) * smoothstep(0.016, 0.024, f.x) * smoothstep(0.05, 0.042, f.x);
lines += 0.34 * fold(f.y + 0.0142 - 9.0 * (f.x - 0.034) * (f.x - 0.034)) * smoothstep(0.014, 0.02, f.x) * smoothstep(0.05, 0.036, f.x);
lines *= 0.75 * (1.0 - smoothstep(0.0009, 0.0026, pixel));
}
}
colour.rgb *= vSkin.rgb * mix(vec3(0.94, 0.83, 0.81), vec3(1.06, 1.14, 1.14), blotch) * (0.9 + 0.12 * grain + 0.06 * pores) * (1.0 - vec3(0.1, 0.18, 0.22) * spots) * (1.0 - vec3(0.16, 0.24, 0.25) * min(1.0, lines)) * (1.0 - vec3(0.72, 0.82, 0.82) * shut);
colour.a = mix(colour.a, 0.3, vSkin.w) * (0.86 + 0.3 * grain);
detailed.x = pores * rough.x + grain * rough.y - 1.3 * lines - 1.6 * shut;
relief = 0.0003;
flesh = colour.rgb;


open = smoothstep(0.35, 0.85, dot(vSkin.rgb, vec3(0.3, 0.45, 0.25))) * (1.0 - 0.8 * min(1.0, lines + shut)) * sheltered * behind;
mirrored = (1.0 - 0.85 * smoothstep(0.35, 0.95, edge)) * open;
} else if (vMaterial == 1) {


vec3 q = vSkin.xyz;
vec3 a = vec3(abs(q.x), q.yz) - SHOULDER;
float down = dot(a, ARM);
float sleeve = abs(q.x) - 0.172 + 0.14 * (q.y - 1.36);

vec2 t = sleeve > 0.0 ? vec2(atan(a.z, dot(a, OUT) + 0.07 * smoothstep(0.07, -0.05, down)) * 0.058 + 0.013, down) : vec2(atan(q.x, q.z + 0.012) * 0.165 + 0.0165, q.y);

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

float twill = smoothstep(0.35, 0.65, abs(fract((t.x + t.y) / 0.0016) - 0.5) * 2.0);
float near = 1.0 - smoothstep(0.00025, 0.0007, pixel);

float nap = 1.0 - smoothstep(0.0002, 0.00085, pixel);
colour.rgb = mix(warp, weft, mix(0.5, twill, near * 0.8));

float seam = groove(sleeve, 0.0016) * (1.0 - collar) + groove(edge - 0.006, 0.0008) + 0.8 * groove(q.x - 0.0165, 0.001) * step(0.0, q.z) * step(q.y, 1.41) * (1.0 - collar);
float lint = noise3(q * 60.0) * 0.6 + noise3(q * 190.0) * 0.4;
colour.rgb *= (0.72 + 0.5 * lint) * (1.0 + 30.0 * clamp(vFlow.x, -0.006, 0.008)) * (1.0 - 0.45 * min(seam, 1.0));
colour.rgb = mix(colour.rgb, vec3(dot(colour.rgb, vec3(0.3, 0.55, 0.15))) + 0.02, 0.12 + 0.1 * fuzz);
ao = vSkin.w;
colour.rgb *= mix(0.5, 1.0, vSkin.w);
mirrored = 0.35;
detailed.x = fuzz * 0.6 * nap + twill * near * 0.5 + 0.5 * creases(q, 24.0) - 1.4 * seam * mix(0.2, 1.0, nap);
relief = 0.0011;
} else if (vMaterial == 2) {


vec3 q = vSkin.xyz;
float edge = min(vFlow.y, vFlow.z);

float cut = step(0.9, vFlow.z);
float leg = cut * step(q.y, 0.86);
float side = abs(q.x) - 0.104;
float round = atan(q.x, q.z) * 0.16;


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


vec3 q = vSkin.xyz;
float grain = noise3(q * 420.0) * 0.6 + noise3(q * 1100.0) * 0.4;
float mud = smoothstep(0.045, 0.012, q.y + 0.02 * (noise3(q * 70.0) - 0.5)) * (0.25 + 0.55 * smoothstep(0.3, 0.7, noise3(q * 45.0) * 0.5 + noise3(q * 210.0) * 0.5));
if (vMaterial == 6) {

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


vec2 e = irisAt(normalize(uCamera.xyz - vWorld));
float r = length(e);
float a = atan(e.y, e.x);
float fibres = noise3(vec3(cos(a) * 9.0, sin(a) * 9.0, r * 5.0)) * 0.55 + noise3(vec3(cos(a) * 24.0, sin(a) * 24.0, r * 9.0)) * 0.45;
vec3 iris = mix(vec3(0.03, 0.045, 0.052), vec3(0.15, 0.185, 0.185), fibres) * mix(vec3(1.0), vec3(1.4, 1.0, 0.6), smoothstep(0.32, 0.17, r));
iris *= mix(1.4, 0.35, smoothstep(-0.3, 0.33, e.y)) * (1.0 - 0.85 * smoothstep(0.35, 0.455, r)) * smoothstep(0.14, 0.175, r);
e = vSkin.xy;
float veins = smoothstep(0.7, 0.85, noise3(vec3(e * 7.0, 3.0) + noise3(vec3(e * 16.0, 1.0)))) * smoothstep(0.55, 0.95, abs(e.x));
vec3 white = mix(vec3(0.52, 0.45, 0.4), vec3(0.5, 0.25, 0.2), 0.6 * smoothstep(0.7, 1.15, abs(e.x)) + 0.3 * veins);
white *= (1.0 - 0.7 * smoothstep(-0.05, 0.4, e.y)) * (1.0 - 0.4 * smoothstep(0.45, 1.1, abs(e.x)));
colour.rgb *= mix(iris, white, smoothstep(0.45, 0.495, length(e)));
} else if (vMaterial == 4) {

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

float within = smoothstep(1.4, 1.6, vSkin.w);
colour.rgb *= mix(vec3(1.0), vec3(0.6, 0.5, 0.4), 0.45 * min(vSkin.w, 1.0));
colour.rgb = mix(colour.rgb, vec3(0.13, 0.066, 0.034) * (0.75 + 0.5 * noise3(vLocal * 400.0)), within);
ao *= 1.0 - 0.6 * within;
detailed.x = (straw * 0.5 + edge * 1.6) * near * (1.0 - within);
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



float l = dot(n, uLightDir.xyz);
float curved = length(fwidth(normalize(vNormal))) / max(length(fwidth(vLocal)), 1e-6);
vec3 wrap = clamp(curved * vec3(0.0075, 0.004, 0.003), vec3(0.25), vec3(0.6, 0.32, 0.26));
vec3 round = max((l + wrap) / (1.0 + wrap), 0.0) / (1.0 + wrap) - max((l + 0.25) / 1.25, 0.0) / 1.25;
vec3 light = flesh / PI * uLightColor.rgb * uLightDir.w * mix(0.1, 1.0, shadow) * max(round, vec3(0.0)) * vec3(1.0, 0.7, 0.6);
if (vMaterial == 12) {

light += flesh * vec3(1.0, 0.34, 0.22) / PI * uLightColor.rgb * uLightDir.w * max(-l, 0.0) * 0.35;
}
if (vSkin.w > 0.01) {
vec4 m = mirrors(n, v, 0.0);
light += vSkin.w * (irradiance(vec3(0.0, 1.0, 0.0)) / PI * m.x * (0.004 + 0.05 * m.w) + vec3(0.03 * m.y + 0.02 * m.z));
}
return light;
}
if (vMaterial == 3) {

vec4 m = mirrors(n, v, 1.0);
m.yz *= m.yz;
vec3 sky = irradiance(vec3(0.0, 1.0, 0.0)) / PI * vec3(0.75, 0.95, 1.3);
m.x *= 1.0 - 0.85 * smoothstep(0.05, 0.35, vSkin.y);
return sky * m.x * (0.02 + 0.6 * m.w) + vec3(1.0, 0.98, 0.95) * (m.y * 1.6 + m.z * 1.3);
}
return vec3(0.0);
}
`;var zr=48e3;var so={skeleton:ae,hips:.93,arm:{shoulder:io,elbow:bo,wrist:fo,along:At,back:Ft,held:mr,palm:dr},coat:t=>oe(t,Fr,zr,5,zr*No),create(t,e,n){let o=ee(t,n),s=vt(t,e,{skin:kr,coat:!0,shape:vr,hair:o});return s.skeleton(ae),s.hair=o,s},dress(t,e,n=[.44,.09,.02]){let o=e?.88:1,s=l=>l.map(a=>a*o),c=e?[.72,.455,.33]:[.93,.48,.3],r=(l,a,f,i={})=>t.material(l,{color:s(a),roughness:f,...i});t.hair.dim(o),[0,11,12].forEach(l=>t.material(l,{color:c,roughness:.52})),t.material(10,{color:c,roughness:.4}),t.material(13,{color:[c[0]*1.05,c[1]*1.15,c[2]*1.2],roughness:.3}),r(1,n,.95,{sheen:.35}),r(2,[1,1,1],.9,{sheen:.12}),r(3,[1,1,1],.4,{glow:e?.06:0}),r(4,[1.35,.8,.29],.62,{sheen:.1}),r(5,[.075,.035,.025],.75,{sheen:.2}),r(6,[.15,.072,.036],.5),r(7,[.03,.027,.025],.8),r(8,[.75,.52,.25],.35,{metalness:1}),r(9,[1,.86,.66],.9,{sheen:.2}),r(14,[.42,.27,.13],.8),r(15,[.3,.2,.12],.35)}};var qh=2*Math.PI,ka=9e4,za=[0,.795,.555],Eo=1.36,Ao=[Math.cos(.22),Math.sin(.22)],Ta=([t,e,n])=>[t,e*Ao[0]-n*Ao[1],e*Ao[1]+n*Ao[0]],Cr=([t,e,n])=>[t,e*Ao[0]+n*Ao[1],n*Ao[0]-e*Ao[1]],Ca=(t,e,n)=>v0(za,u0(Ta([t,e,n]),Eo)),kl=([t,e,n])=>u0(Cr([t,e-za[1],n-za[2]]),1/Eo),ke={at:t=>Ca(.0425*t,.0015,0),radius:.0141*Eo,axis:t=>T0([.86*t,.05,.5]),slant:.34},wn={outer:.0088*Eo,inner:.0112*Eo,upper:.0043*Eo,lower:.0041*Eo,rows:[[-2e-4,1e-4,10],[6e-4,.0012,10],[.0022,.002,10],[.0022,.002,11],[.0042,.0022,11],[.0072,.0016,11],[.0098,8e-4,11],[.0122,4e-4,11],[.0146,4e-4,11],[.0172,-.003,11]]},zl=[[1,[.93,.33,-.13],[.3,-.12,.94]],[-1,[.78,.07,.5],[-.35,-.02,.92]]].map(([t,e,n])=>{let o=T0(e),s=_t(T0(n),o);return{side:t,at:[.045,.012,-.044],out:o,open:s,wide:gt(s,o)}}),Tl=[[.0058,-.0292,.1412],[.0098,-.0246,.1405],[.0146,-.0222,.1366],[.0172,-.0196,.13]],Cl=[[-.0425,.043],[-.0482,.053],[-.0512,.068],[-.0524,.086],[-.0522,.104],[-.0508,.12],[-.0498,.142]],ce=[[1,0,[0,.55,0]],[2,1,[0,.6,.31],.08],[3,2,[0,.775,.415],.05],[4,3,Ca(0,-.046,-.04),.012],[5,1,[.078,.46,.255],.06],[6,5,[.07,.212,.24],.025],[7,1,[-.078,.46,.255],.06],[8,7,[-.07,.212,.24],.025],[9,1,[.085,.63,-.265],.045],[10,9,[.093,.425,-.205],.05],[13,10,[.078,.262,-.34],.025],[11,1,[-.085,.63,-.265],.045],[12,11,[-.093,.425,-.205],.05],[14,12,[-.078,.262,-.34],.025],[15,1,[0,.69,-.385],.03]];var Sl=(t,e,n)=>[0,1,2].map(o=>t[o]**(1-n)*e[o]**n),ze=[[3.1,2.3,1.45],[2.35,1.68,1.03],.6],Te=[[2.2,1.3,.66],[.8,.45,.2],.5],Dl=[[.62,.34,.17],[.2,.105,.05],.45],Il=[.98,.55,.42],le=(t,e,n)=>[t0(t[0],e[0],n*n),t0(t[1],e[1],Math.min(1,1.5*n)),t[2]+(e[2]-t[2])*n],Ll=[[.285,.675,.03,.03,.55],[.36,.7,.09,.1,.42],[-.06,.755,.17,.06,.62],[.12,.69,.13,.04,.4],[.04,.64,.17,.05,.22],[-.27,.735,.1,.045,.42],[-.41,.625,.045,.075,.5],[-.375,.5,.03,.12,.4],[.2,.345,.022,.045,.5],[.02,.385,.075,.022,.28],[.06,.29,.06,.02,.3]];function Rl(t,e){return Dt(Ll.reduce((n,[o,s,c,r,l])=>n+l*Math.exp(-(((e-o)/c)**2)-((t-s)/r)**2),0)*(.9+.3*k0(e*34+5,t*20,2)+.4*k0(e*150,t*60,4)))}var Tr=(t,e)=>e.slice(1).reduce((n,o,s)=>{let c=e[s],r=o.map((a,f)=>a-c[f]),l=Dt(r.reduce((a,f,i)=>a+f*(t[i]-c[i]),0)/r.reduce((a,f)=>a+f*f,0));return Math.min(n,Math.hypot(...r.map((a,f)=>t[f]-c[f]-a*l)))},1/0);function Bl(t,e,n,o,s,c){if(s===15){let k=T(-.39,-.47,n);return{density:o[2]<-.75?0:19,under:.2,width:.0012,lift:.17,hang:.22+.14*k,clump:.55,length:.066+.045*k,flow:[.2*c,-.05-.5*T(.1,-.6,o[1]),-1],paint:le(ze,le(Te,Dl,.7*T(-.2,-.8,o[1])*(1-k)),.62-.2*k),pink:0,deep:.9,stray:.1,plain:!0}}let r=s>=5&&s<=14,l=s<=8,a=r?T(l?.24:.28,.42,e):1,f=r?T(0,-.6,o[0]*c):0,i=T(-.2,-.75,o[2]),h=!r&&(s===2||n>.3)?1:0,m=Dt((e-.32)/.4),p=T(.7,.98,o[1])*(h?.4:1),x=r?0:T(-.35,-.85,o[1]),g=r?0:T(-.12,-.3,n),E=T(.25,.8,o[2]),F=r?0:T(.425,.385,e+.02*k0(n*30,1,8))*T(.14,.05,n)*T(-.24,-.18,n),I=t0(t0([0,-1,-.28],[0,-.74,-.68],T(.1,.6,m)),[.2*c,-.25,-.97],T(.55,.95,o[1]));h&&(I=t0(t0([0,-.88,-.46],[0,-.7,-.72],T(.3,.9,o[1])),[.1*c,-1,0],E)),I=t0(t0(I,[.1*c,-.5,-.87],x),[0,-1,-.22],F*T(-.95,-.7,o[1])),r&&(I=t0([0,-1,l?-.06:.04],l?[0,-1,-.25]:I,a));let O=r?0:Math.exp(-(((n-.285)/.02)**2)-((e-.668)/.022)**2),C=r&&l?.85*T(.25,.8,o[2])*T(.165,.185,e)*T(.255,.235,e):0,P=r&&!l?.6*i*T(.2,.24,e)*T(.32,.28,e):0,z=r?T(.062,.05,e):0,D=.06+.08*k0(t*c*21,e*21,n*21),N=Math.max(r&&!a?0:Rl(e,n)*a,C,P,.35*z)+D*(r?1-.4*a:.6);return{density:5.4+3.4*(1-a)+.8*h+.6*F+9*z,under:.22,width:.001-2e-4*(1-a)+3e-4*F,lift:.07+.03*p+.05*i*(r?a:0)+.08*z+.05*F,hang:.02+.12*x+.12*F,clump:.36-.2*(1-a)+.1*F+.3*O,length:.0085+(.0195+.006*p+.006*g)*a+.013*i*a*(r&&!l?1:0)+.026*F+.006*x+.009*z,flow:I,paint:le(ze,Te,Dt(N)),pink:.35*f+.25*x+.2*F,deep:.93-.4*O,stray:.09+.08*F+.3*O,plain:!0}}function Pl(t,e,n,o,s,c,r,l){let{at:a,out:f,wide:i}=zl[r>0?0:1],h=v0([e,n,o],u0(a,-1)),m=xt(h,f),p=xt(h,i),x=e>.047&&m>.004?T(.004,.018,m):0,g=T(.45,1,Math.hypot((m-.042)/.041,p/.0148));if(l===12)return{density:2.4+8*g,under:0,length:.017,width:6e-4,lift:.16,hang:.02,clump:.45,paint:le(Te,ze,.4+.6*g),pink:0,deep:.85,stray:.2,lobe:g,flow:Ta(f.map((A0,R0)=>(R0?1:r)*(A0-(p>0?.3:-.3)*i[R0]))),plain:!0};if(l===5)return{density:s[1]<-.7?0:26,under:.15,length:.042,width:.0012,lift:.02,hang:.05,clump:.75,flow:[0,-1,.16],paint:le(ze,Te,.08+.2*T(.62,.57,t[1])),pink:0,deep:.88,stray:.03,plain:!0};let E=l===11,[F,I,O]=qo(ke.axis(r),r,ke.slant),C=v0(t,u0(ke.at(r),-1)),[P,z,D]=[I,O,F].map(A0=>xt(C,A0)),N=P<0?wn.inner:wn.outer,k=(z>0?wn.upper:wn.lower)*(1-Math.min(1,Math.abs(P)/N)**be),b=D>0?Math.hypot(Math.max(0,Math.abs(z)-k),Math.max(0,Math.abs(P)-N)):1,y=T(.03,-.05,o),A=T(.02,.035,e)*T(-.01,-.04,n),q=T(.022,.038,n)*T(-.012,-.035,o)*T(.036,.022,e),_=t0([.35*r,.12,-1],[.15*r,-.5,-.86],A);_=t0(_,z>0?[.4*r,.8,-.6]:[.3*r,-.8,-.5],T(.014,.002,b));let j=Tr([n,o],Cl);_=t0(_,[.12*r,o>.09?0:.2,-1],o>.04?T(.012,.004,j):0);let K=.0072+.0055*y+.004*A+.012*q,R=7e-4+2e-4*y,V=13-3*y,W=.1+.1*q;K*=(.45+.55*T(0,.014,b))*(1-.35*T(.08,.12,o))*(.4+.6*Math.max(T(.002,.013,j),T(.07,.055,o))),x&&(_=t0(_,f.map((A0,R0)=>R0?A0:A0*r),x),K=.0085,R=7e-4,V=12,W=.12);let s0=o>.03&&(c===4?s[1]>.45:s[1]<-.8),L=b*(1-.35*T(0,-.012,P)-.15*T(0,.006,z)),H=o>.12?Tr([e,n,o],Tl):1,J=o>.12&&n<-.027&&n>-.0512&&c===3?Math.max(0,e-.0012-.1*(n+.05)):1,Q=Math.min(H,J+.002),d0=L<(E?.0046:.009)||s0||Q<.0042||o>.045&&j<.0024,i0=o>.042?T(.0026,9e-4,j):0,h0=Math.max(T(.004,.001,L),T(.0058,.0034,Q),i0),f0=Math.max(T(.0036,.002,H),.75*i0),n0=Math.max(T(.015,.003,L),.4*T(.095,.125,o),.9*T(.011,.005,Q));return{density:d0?0:V*(1-.45*n0),under:.26,length:K,width:R,lift:W,hang:0,clump:.3+.1*y,flow:Ta(_),paint:le(ze,Te,.2+.14*k0(t[0]*40,t[1]*40,t[2]*40)+.12*y),pink:.2+.75*n0,deep:.94,stray:.1,plain:!0,moist:h0,dim:f0}}function Ol(t,e,n,o){if(o!==0&&o!==5&&o!==11&&o!==12)return null;let s=t[0]<0?-1:1,c=n===3||n===4,[,r,l]=c?kl(t):t,a=c?Pl(t,Math.abs(t[0])/Eo,r,l,Cr(e),n,s,o):Bl(Math.abs(t[0]),t[1],t[2],e,n,s),f=k0(t[0]*15+3,t[1]*15,t[2]*11),i=(.45*k0(t[0]*12+7,t[1]*12,t[2]*12)+.35*k0(t[0]*32,t[1]*32+5,t[2]*32))*T(.01,.028,a.length);a.flow=_t(a.flow,e),a.flow=_t(a.flow.map((E,F)=>E+i*(e[(F+1)%3]*a.flow[(F+2)%3]-e[(F+2)%3]*a.flow[(F+1)%3])),e);let h=(3.05/(2.8+2.05*e[1]+.55*e[1]*e[1]))**.6,[m,p,x]=a.paint;a.light=m.map(E=>E*h*(1+.05*f)),a.dark=p.map(E=>E*h*(1+.05*f)),a.mean=x+.05*f,a.lift*=1+.35*f;let g=t0(Sl(a.dark,a.light,a.mean).map(E=>E*(.72+.2*T(.03,.012,a.length))),Il,a.pink);if(a.skin=[...g,Math.log(a.light[1]/a.dark[1])],a.moist>0){let E=t0([.78,.4,.27],[.1,.04,.028],a.dim);a.skin=[...t0(g,E,a.moist),a.skin[3]*(1-a.moist)-a.moist]}return o===12&&(a.skin=[...t0([.11,.055,.038],[.95,.56,.42],a.lobe),.4]),a}var ql=`${gn}${se}${re(ke.axis(1),ke.slant,.66,.76)}

float bareness() {
return vMaterial == 0 || vMaterial == 11 ? smoothstep(0.0, 1.0, -vSkin.w) : 0.0;
}
void dress(inout vec3 n, inout vec4 colour, inout vec4 surface, inout vec2 detailed, inout float relief, inout float ao) {
if (vMaterial == 0 || vMaterial == 5 || vMaterial == 11 || vMaterial == 12) {
float bare = bareness();

colour = uColor[vMaterial];
surface = uSurface[vMaterial];
vec3 under = colour.rgb * vSkin.rgb;
undercoat(colour, detailed, relief);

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

float line = abs(vSkin.y + 0.34 - 0.3 * vSkin.x * vSkin.x);
colour.rgb *= mix(vec3(0.12, 0.07, 0.05), vec3(1.0), smoothstep(0.05, 0.17, line)) * (0.8 + 0.4 * noise3(vLocal * vec3(300.0, 900.0, 300.0)));
} else if (vMaterial == 3) {


vec2 e = irisAt(normalize(uCamera.xyz - vWorld));
float r = length(e / vec2(1.0, 0.9));
vec2 q = max(abs(e) - vec2(0.31, 0.06), 0.0);
float bar = length(q) - 0.105;
float a = atan(e.y, e.x);
float fibres = noise3(vec3(cos(a) * 8.0, sin(a) * 8.0, r * 3.0)) * 0.6 + noise3(vec3(cos(a) * 21.0, sin(a) * 21.0, r * 6.0)) * 0.4;
vec3 iris = mix(vec3(0.05, 0.024, 0.01), vec3(0.25, 0.125, 0.045), smoothstep(0.0, 0.3, bar) * (0.5 + 0.85 * fibres));
iris *= (1.0 - 0.85 * smoothstep(0.6, 0.76, r)) * mix(1.5, 0.22, smoothstep(-0.25, 0.46, e.y));
iris *= smoothstep(-0.012, 0.03, bar);
colour.rgb *= mix(iris, vec3(0.05, 0.026, 0.018), smoothstep(0.72, 0.8, length(vSkin.xy / vec2(1.0, 0.9)))) + vec3(0.003, 0.004, 0.007);
} else if (vMaterial == 4) {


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

float rings = noise3(vec3(vLocal.x * 30.0, vLocal.y * 420.0, vLocal.z * 30.0));
float stain = noise3(vLocal * vec3(260.0, 90.0, 260.0));
float clean = smoothstep(0.007, 0.021, vLocal.y + 0.016 * (stain - 0.5)) * (vLocal.y > 0.05 ? 0.35 + 0.4 * stain : 1.0);
colour.rgb *= min(1.0, vSkin.b) * (0.75 + 0.5 * rings) * mix(vec3(0.3, 0.26, 0.22), vec3(1.25, 1.2, 1.08), clean);
detailed.x = rings;
relief = 0.0004;
} else if (vMaterial == 7) {
colour.rgb *= 0.35;
} else if (vMaterial == 10) {

colour.rgb = uColor[3].a > 0.9 ? uColor[3].rgb : colour.rgb * min(1.0, vSkin.b);
}
}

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
`;var kt={skeleton:ce,feet:{fore:{sole:[.24,.288],under:-.015,flat:.5,push:.45,fold:.8},hind:{sole:[-.33,-.281],under:.03,flat:.5,push:.55,fold:.65}},neck:2,head:3,jaw:4,tail:15,root:ce[1][2].slice(1),poll:v0(ce[2][2],u0(ce[1][2],-1)).slice(1),mouth:v0(Ca(0,-.047,.135),u0(ce[2][2],-1)).slice(1),coat:(t,e=ka)=>oe(t,Ol,e,9,ka*No),create(t,e,n){let o=ee(t,n,ka),s=vt(t,e,{skin:ql,coat:!0,hair:o});return s.skeleton(ce),s.hair=o,s},dress(t,e,n=!1){let o=e?.85:1,s=[o,o,o];t.hair.dim(o),[0,5,11,12].forEach(c=>t.material(c,{color:s,roughness:1})),t.material(2,{color:[.62,.36,.15],roughness:.6}),t.material(3,n?{color:[1.5*o,.95*o,.66*o],roughness:1}:{color:s,roughness:.5,glow:e?.12:0}),t.material(4,{color:[1.02*o,.63*o,.35*o],roughness:.42}),t.material(7,{color:[.2,.05,.06],roughness:.6}),t.material(9,{color:[.7,.62,.42],roughness:.4}),t.material(10,{color:[.3*o,.13*o,.1*o],roughness:.5})}};var ft=(t,e,n)=>Math.min(n,Math.max(e,t)),Ce=t=>t*t*(3-2*t),fe=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],Uo=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],O0=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],It=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],ht=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],Nt=t=>O0(t,1/(Math.hypot(t[0],t[1],t[2])||1));function Se([t,e,n],o){let s=Math.cos(o),c=Math.sin(o),r=1-s;return[s+t*t*r,t*e*r-n*c,t*n*r+e*c,e*t*r+n*c,s+e*e*r,e*n*r-t*c,n*t*r-e*c,n*e*r+t*c,s+n*n*r]}function bn(t,e){let n=new Array(9);for(let o=0;o<3;o++)for(let s=0;s<3;s++)n[o*3+s]=t[o*3]*e[s]+t[o*3+1]*e[3+s]+t[o*3+2]*e[6+s];return n}function Sa(t,e,n,o){let s=fe(t,e),c=fe(n,o),r=new Array(9);for(let l=0;l<3;l++)for(let a=0;a<3;a++)r[l*3+a]=n[l]*t[a]+o[l]*e[a]+c[l]*s[a];return r}var La=(t,e)=>{let n=[e[0]-t[3],e[1]-t[7],e[2]-t[11]];return[t[0]*n[0]+t[4]*n[1]+t[8]*n[2],t[1]*n[0]+t[5]*n[1]+t[9]*n[2],t[2]*n[0]+t[6]*n[1]+t[10]*n[2]]},_l=(t,e)=>[0,4,8].map(n=>t[n]*e[0]+t[n+1]*e[1]+t[n+2]*e[2]+t[n+3]),ie=(t,e)=>[t[0]*e[0]+t[4]*e[1]+t[8]*e[2],t[1]*e[0]+t[5]*e[1]+t[9]*e[2],t[2]*e[0]+t[6]*e[1]+t[10]*e[2]],Nl=.03,Ul=([t,e,n,o,s,c,r,l,a],f)=>{let i=[l-c,n-r,o-e],h=Math.hypot(...i);return h<1e-6?[1,0,0,0,1,0,0,0,1]:Se(O0(i,1/h),Math.atan2(h,t+s+a-1)*f)};function Da(t,e,n,o,s,c){let r=ht(o,t),l=Math.max(1e-4,Nl*c),a=e+n-l,f=Math.max(Math.hypot(...r),Math.abs(e-n)+.001),i=f<a?f:a+l*(1-Math.exp((a-f)/l)),h=Nt(r),m=ht(s,O0(h,Uo(s,h)));Math.hypot(...m)<1e-6&&(m=ht([0,-1,0],O0(h,-h[1]))),m=Nt(m);let p=Math.acos(ft((e*e+i*i-n*n)/(2*e*i),-1,1)),x=It(O0(h,Math.cos(p)),O0(m,Math.sin(p))),g=Nt(ht(It(t,O0(h,i)),It(t,O0(x,e))));return{first:x,second:g,axis:Nt(fe(m,h)),angle:Math.acos(ft(Uo(x,g),-1,1))}}function Lr(t,{parent:e,upper:n,lower:o},s,c){let[r,l,a,f,i]=[s.shoulder,s.elbow,s.wrist,s.along,s.back].map(F=>[F[0]*c,F[1],F[2]]),h=Float64Array.from(t.bone(e)),m=(F,I)=>La(h,_l(t.bone(F),I)),[p,x]=[m(n,l),m(o,a)],g=Nt(ht(x,r)),E=ht(p,r);return{S:r,W:a,runs:f,back:i,frame:h,posed:m,elbow:p,wrist:x,lengths:[Math.hypot(...ht(l,r)),Math.hypot(...ht(a,l))],hinge:Nt(fe(f,[0,0,1])),bent:Nt(ht(E,O0(g,Uo(E,g))))}}function Rr({runs:t,hinge:e,back:n},o,s,c){let r=bn(Sa(t,e,o.first,o.axis),Se(e,o.angle)),l=[0,3,6].map(I=>r[I]*n[0]+r[I+1]*n[1]+r[I+2]*n[2]),a=Math.atan2(Uo(fe(l,c),o.second),Uo(l,c)),[f,i,h,m,p,x,g,E,F]=bn(r,Se(t,a));return{roll:a,wrist:bn([f,m,g,i,p,E,h,x,F],Sa(t,n,s,c))}}var Br=(t,{upper:e,lower:n,hand:o},{runs:s,hinge:c},r,l,a)=>{t.orient(e,Sa(s,c,r.first,r.axis)),t.orient(n,bn(Se(c,r.angle),Se(s,l))),t.orient(o,a)},Sr={little:.55,thumb:.3};function Pr(t,e,n,o,{at:s,along:c},r,l){let a=Lr(t,e,n,o),{S:f,W:i,frame:h,posed:m,elbow:p,wrist:x,lengths:g,bent:E}=a,F=ht(m(e.lower,It(i,[0,0,1])),x),I=La(h,s),O=Nt(It(O0(F,1-l),O0(ie(h,c),l))),C=It(O0(E,1-l),O0(ie(h,r),l)),P={second:Nt(ht(x,p))},z,D,N=P.second;for(let y=0;y<12;y++){N=Nt(It(N,P.second));let A=Uo(N,O),q=Nt(ht(N,O0(O,A))),_=ft(n.held.askew*l,Math.asin(ft(A,-1,1))-Sr.little,Math.asin(ft(A,-1,1))+Sr.thumb);z=It(O0(q,Math.cos(_)),O0(O,Math.sin(_))),D=O0(fe(O,q),o);let j=ht(I,It(O0(z,n.held.beyond),O0(D,n.held.out)));P=Da(f,...g,It(x,O0(ht(j,x),l)),C,l)}let{roll:k,wrist:b}=Rr(a,P,z,D);Br(t,e,a,P,k,b)}function Or(t,e,n,o,{at:s,fingers:c,out:r},l,a,f=[0,0,0]){let i=Lr(t,e,n,o),{S:h,frame:m,wrist:p,lengths:x,bent:g}=i,E=Nt(ie(m,c)),F=ie(m,r),I=Nt(ht(F,O0(E,Uo(F,E)))),O=ie(m,l),C=ht(La(m,s),It(O0(E,n.palm.beyond),O0(I,n.palm.out))),{roll:P,wrist:z}=Rr(i,Da(h,...x,C,O,1),E,I),D=It(It(p,O0(ht(C,p),a)),ie(m,f));Br(t,e,i,Da(h,...x,D,It(O0(g,1-a),O0(O,a)),a),P*a,Ul(z,a))}function qr(t,e,n,o){let[s,c]=[Math.hypot(...n),Math.hypot(...o)],r=ft(Math.hypot(t,e),Math.abs(s-c)+.001,s+c-1e-4),l=Math.atan2(e,t),a=l-Math.acos(ft((s*s+r*r-c*c)/(2*s*r),-1,1)),f=Math.atan2(r*Math.sin(l)-s*Math.sin(a),r*Math.cos(l)-s*Math.cos(a)),i=a-Math.atan2(n[1],n[0]);return[i,f-Math.atan2(o[1],o[0])-i]}function Fn(t,e,n,o,s=0){let c=ft(Math.hypot(t,e),.05,n+o-1e-6),r=Math.atan2(-e,-t),l=Math.acos(ft((n*n+c*c-o*o)/(2*n*c),-1,1)),a=r-l,f=Math.PI-Math.acos(ft((n*n+o*o-c*c)/(2*n*o),-1,1));return[a,f,-(a+f)+s]}function kn(t,e,n,o){return[-n*Math.cos(t)-o*Math.cos(t+e),-n*Math.sin(t)-o*Math.sin(t+e)]}var yn={thigh:-1.36,knee:1.83,pelvis:.7,chest:.8};function Ra(t,[e,n,o,s],c,r=0){let l={thigh:yn.thigh*t,knee:yn.knee*t,pelvis:yn.pelvis*t,chest:yn.chest*t},[a,f,i]=c.map(([,I,O])=>[I,O]),h=([I,O],C)=>[I*Math.cos(C)-O*Math.sin(C),I*Math.sin(C)+O*Math.cos(C)],[m,p]=kn(l.thigh,l.knee,o,s),x=h([e-a[0],-a[1]],l.pelvis),g=h([f[0]-a[0],f[1]-a[1]],l.pelvis),E=h([i[0]-f[0],i[1]-f[1]],l.pelvis+l.chest+r),F=p+x[1];return{...l,back:F,shoulder:[n-m-x[0]+g[0]+E[0],-F+g[1]+E[1]]}}var Dr={up:{air:[[.02,.472],[.492,.976]],moves:[.211,.934],across:[.213,.826],rises:.524,falls:.631,clear:[.115,.13],hang:.615},down:{air:[[.032,.644],[.434,.98]],moves:[.307,.7],across:[.109,.867],rises:.327,falls:.532,clear:[.14,.087],hang:.6}},En=.4,Ir=.185,Hl=t=>t>-En?t:-En-.1*(1-Math.exp((t+En)/.1)),Gl=(t,e)=>t>e?t:t<-e?0:(t+e)**2/(4*e);function _r(t,{far:e,rise:n,rail:o,slopes:s=[0,0],leg:c}){let[r,l,a,f]=c,{air:i,moves:h,across:m,rises:p,falls:x,clear:g,hang:E}=n<0?Dr.down:Dr.up,F=(z,D)=>Ce(ft((t-z)/(D-z),0,1)),I=e*F(h[0],h[1]),O=i.map(([z,D],N)=>{let k=ft((t-z)/(D-z),0,1),b=Ce(ft(k/p,0,1)),y=Ce(ft((k-x)/(1-x),0,1)),A=.6*N*F(z-.22,z)*(1-b),q=Math.max(o.high,n)+g[N];return{z:e*Ce(ft((k-m[0])/(m[1]-m[0]),0,1))+.17*(1-Math.cos(A))+l*(Math.sin(s[0])*(1-b)+Math.sin(s[1])*y),y:l+.17*Math.sin(A)+q*b*(1-y)+n*y,pitch:A+.12*b*(1-y)+s[0]*(1-b)+s[1]*y,loose:N*b*(1-y),stands:1-b*(1-y)}}),C=.985*(a+f),P=O.reduce((z,D)=>{let N=D.y+Math.sqrt(Math.max(0,C**2-(D.z-I)**2)),k=Math.max(0,.05-Math.abs(z-N))/.05;return Math.min(z,N)-.0125*k*k},r+n*F(.2,.9));return{hips:I,height:P,legs:O.map(({y:z,z:D,pitch:N,loose:k,stands:b})=>{let[y,A,q]=[0,0,0],_=Fn(z-P,D-I,a,f,N);for(let j=0;j<4;j++)q+=b*Gl(-En-_[2],.25),y=l*(Math.cos(N+q)-Math.cos(N))+Ir*(Math.sin(N+q)-Math.sin(N)),A=l*(Math.sin(N+q)-Math.sin(N))-Ir*(Math.cos(N+q)-Math.cos(N)),_=Fn(z+y-P,D+A-I,a,f,N+q);return[_[0],_[1],Hl(_[2])*(1-k)+E*k]})}}var[An,Nr,Ur]=[.24,.13,.17],Ia=2*Math.sqrt(2*Ur/9.8),Hr=An+Nr+Ia+.45;function Gr(t){let e=An+Nr,n=e+Ia,o=ft((t-e)/Ia,0,1),s=(c,r)=>Ce(ft((t-c)/(r-c),0,1));return{bend:t<e?s(0,An)*(1-.88*s(An,e)):.12+.6*s(n-.04,n+.13)-.72*s(n+.13,n+.45),high:4*Ur*o*(1-o),point:s(e-.05,e+.08)*(1-s(n-.14,n))}}var De=1024,Ba=11,Wr=16,zn=(t,e)=>(t[0]-e[0])**2+(t[1]-e[1])**2+(t[2]-e[2])**2,Wl=`${ct}
in vec2 vUv;
out vec4 outColor;
float hash(float n) {
return fract(sin(n * 12.9898 + 4.1) * 43758.5453);
}
vec2 heading(float a) {
return vec2(sin(a), cos(a));
}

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

float at = 0.12 + 0.126 * j;
vec2 root = vec2(0.07 * sin(at * 2.3 + id), at);
float a = j > 9.5 ? 0.3 * (hash(h) - 0.5) : side * (1.0 - 0.045 * j + 0.4 * (hash(h) - 0.5));
float reach = 0.35 - 0.15 * hash(h + 1.3);
float t = (layer + 1.0) / 12.0;
if (layer == 6.0) {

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
`,$r=`
uniform vec4 uPlace;
uniform vec4 uTurn;
`,jr=`${$r}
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
`,Vr=`${$r}
void writeMisty(vec3 color, float alpha, vec3 world) {
vec3 none = nothing();
bool within = uMist.w > 0.5;
float beyond = within ? smoothstep(-0.5, 1.5, 1.0 / gl_FragCoord.w - uMist.x) : 1.0;
writeColor(mix(uFog.rgb, color, exp(-uFog.w * length(uCamera.xyz - world))), alpha);
outColor.rgb = mix(outColor.rgb, none / (1.0 + max(max(none.r, none.g), none.b)),
beyond * min(0.8, uTurn.w * (0.4 + (within ? 0.6 : 2.5) * exp(-6.0 * max(world.y - uPlace.y, 0.0)))));
}
`,Kr=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aPlace;
layout(location = 4) in vec4 aFace;
layout(location = 5) in vec4 aOpen;
layout(location = 6) in vec4 aKind;
${jr}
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

size *= smoothstep(0.04, 0.2, abs(dot(aside * cos(aFace.w) + across * sin(aFace.w), eye)));
#ifndef SHADOW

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
`,Yr=`
uniform sampler2D uSprays;
float cut(float a, vec2 uv) {
float level = max(0.0, log2(length(fwidth(uv)) * ${(De/Math.SQRT2).toFixed(1)}));
return clamp((a * (1.0 + 0.04 * level) - 0.5) / max(fwidth(a), 0.12) + 0.5, 0.0, 1.0);
}
`,Kl=`
in vec2 vUv;
${Yr}
void main() {
if (cut(texture(uSprays, vUv).a, vUv) < 0.5) {
discard;
}
}
`,Jl=`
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
${Yr}${Vr}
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
`,$l=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec4 aBark;
${jr}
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
`,jl=`
in vec3 vWorld;
in vec3 vNormal;
in vec4 vBark;
uniform vec3 uBark;
uniform vec3 uRim;
uniform float uStays;
${Vr}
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
`,Oa={middle:.34,up:.535,down:.05,wide:.44,hollow:.02,masses:100,mass:.09,clumps:5,clump:.042,sprays:18,spray:.05,core:1500,dense:6.2,step:.028,twig:92e-5,taper:1.95,kinds:0},Pa={middle:.17,up:.63,down:.11,wide:.64,hollow:0,masses:44,mass:.16,clumps:5,clump:.085,sprays:12,spray:.115,core:420,dense:4.5,step:.05,twig:.0028,taper:2.5,kinds:4};function Jr(t,e,n){let o=[];for(let s=0;s<t;s++){let c=-1;for(let r=0;r<e;r++){let l=n(s),a=o.reduce((f,i,h)=>h<s?Math.min(f,zn(l.at,i.at)):f,9);a>c&&(c=a,o[s]=l)}}return o}function*Vl(t,e){let{middle:n,up:o,down:s,wide:c,clump:r,step:l}=t,a=$o(e),f=()=>{let k=a()*2-1,b=a()*2*Math.PI,y=Math.sqrt(1-k*k);return[Math.cos(b)*y,k,Math.sin(b)*y]},i=(...k)=>T0(k.reduce((b,[y,A])=>v0(b,u0(y,A)),[0,0,0])),h=[0,1,0],m=([k,b,y])=>{let A=b>0?2.25:5;return(1+.13*(1-b*b)*k0(k*1.7+e,b*1.7,y*1.7))*((Math.hypot(k,y)/c)**A+(Math.abs(b)/(b>0?o:s))**A)**(-1/A)},p=Jr(t.masses,20,k=>{let b=k?f():h,y=t.mass*(.75+.5*a()),[A,q,_]=u0(b,m(b)*(k%4?1:.5));return{at:[A,n+q+(q<0?t.hollow*(1-(A*A+_*_)/c**2):0),_],out:b,size:y}}),x=Jr(t.masses*t.clumps,6,k=>{let{at:b,out:y,size:A}=p[k%p.length],q=i([f(),1],[y,.7],[h,.35]);return{at:v0(b,u0([q[0],q[1]*.8,q[2]],A)),out:q,size:r*(.75+.5*a())}}).filter(({at:k})=>k[1]>r*.35),g=Array.from({length:12},(k,b)=>{let y=1-(2*b+1)/12,A=Math.sqrt(1-y*y);return[Math.cos(b*2.39996)*A,y,Math.sin(b*2.39996)*A]}),E=g.reduce((k,[,b])=>k+.62+.38*b,0),F=new Float64Array(p.length*4),I=([k,b,y])=>{let A=0,[q,_,j]=[0,.001,0];p.forEach(({at:K,size:R},V)=>{let[W,s0,L]=[K[0]-k,K[1]-b,K[2]-y];F[V*4]=W,F[V*4+1]=s0,F[V*4+2]=L,F[V*4+3]=W*W+s0*s0+L*L-(R*1.15)**2});for(let K=0;K<12;K++){let[R,V,W]=g[K],s0=0;for(let H=0;H<F.length;H+=4){let J=F[H]*R+F[H+1]*V+F[H+2]*W,Q=J*J-F[H+3];if(Q>0){let d0=Math.sqrt(Q);s0+=Math.max(0,J+d0)-Math.max(0,J-d0)}}let L=Math.exp(-t.dense*s0)*(.62+.38*V);A+=L,q+=R*L,_+=V*L,j+=W*L}return{seen:A/E,way:T0([q,_,j])}},O=[],C=(k,b,y,A,q,_,j,K)=>{let R=T0(gt(y,Math.abs(y[1])<.95?h:[1,0,0]));O.push([...k,t.spray*b,...y,Math.atan2(xt(A,R),xt(A,gt(R,y))),...q,Math.max(.03,_),t.kinds+a.int(4),j,K,a()])};yield;for(let{at:k,out:b,size:y}of x){for(let A=0;A<t.sprays;A++){let q=i([f(),1],[b,.45],[h,.4]),_=a(),[j,K,R]=v0(u0(q,2),u0(k,40)),V=y*(.2+.85*Math.sqrt(_))*(1+.2*k0(j,K,R)),W=v0(k,u0([q[0],q[1]*.7,q[2]],V)),{seen:s0,way:L}=I(W),H=s0*(.55+.45*Math.min(1,Math.max(0,.6+.7*q[1])))*(.5+.5*_);C(W,.75+.5*a(),i([q,.15+.85*_**2],[f(),1]),i([q,.7],[h,.45],[f(),.5]),i([L,.7],[q,.8]),H,1.25+.2*a(),a()**2)}yield}let P=[],z=(k,b)=>P.push({at:k,parent:b,load:0})-1;if(t===Oa){for(let k=0;k<13;k++)z([.004*Math.sin(k*.8+e),k*.0165-.02,.004*Math.cos(k*.7+e)],k-1);for(let k=0;k<6;k++)for(let b=1,y=12-k%3;b<=8;b++){let A=k?1.05+.4*(k*.37%1)-.115*b:1.45,q=[Math.cos(k*2.4+e)*Math.cos(A),Math.sin(A),Math.sin(k*2.4+e)*Math.cos(A)];y=z(v0(P[y].at,u0(i([q,1],[f(),.25]),l)),y)}}else for(let k=0;k<7;k++){let[b,y]=[Math.cos(k*2.4+e),Math.sin(k*2.4+e)];z([b*.12,.06,y*.12],z([b*.05,-.05,y*.05],-1))}let D=x.flatMap(({at:k,size:b})=>[0,.9].map(y=>({at:v0(k,u0(f(),y*b)),node:0,d:9})));for(let k=0,b=0;k<80&&D.length;k++){let y=new Map;D.forEach(A=>{for(let q=b;q<P.length;q++){let _=zn(A.at,P[q].at);_<A.d&&(A.d=_,A.node=q)}y.set(A.node,v0(y.get(A.node)||[0,0,0],T0(v0(A.at,u0(P[A.node].at,-1)))))}),b=P.length,y.forEach((A,q)=>z(v0(P[q].at,u0(i([T0(A),1],[f(),.35]),l)),q)),D=D.filter(A=>A.d>(l*1.4)**2||z(A.at,A.node)<0),yield}for(let k=P.length-1;k>=0;k--){let{load:b,parent:y}=P[k],A=P[y];P[k].r=Math.max(t.twig,b**(1/t.taper)),A&&(A.load+=P[k].r**t.taper,A.next=A.next&&A.next.r>=P[k].r?A.next:P[k])}let N=P.filter(({at:k,r:b})=>b<t.twig*6&&k[1]>r*2);for(let k=0;k<t.core;k++){let{at:b}=N[a.int(N.length)],y=k%2,A=v0(b,[0,-n,0]),q=i([T0(A),.3],[f(),1]),_=y?v0([0,n,0],u0(A,.55+.35*a())):v0(b,u0(q,t.spray*.5)),{seen:j,way:K}=I(_);C(_,y?1.8:1.2,q,i([T0(A),.8],[f(),1]),K,j*(y?.6:.8),1.15,0),k%32===0&&(yield)}for(let k=O.length-1;k>0;k--){let b=a.int(k+1);[O[k],O[b]]=[O[b],O[k]]}return{sprays:new Float32Array(O.flat()),wood:yield*Yl(P,I)}}function*Yl(t,e){let n=[],o=[],s=[],c=new Map;for(let a of t){let f=t[a.parent];if(f&&f.next===a)continue;let i=f?[{at:f.at,r:a.r}]:[],h=a.r>.016?26:a.r>.005?8:a.r>.0025?5:3,m=Math.max(4,Math.round(a.r*805)),p=0,x=null;for(let g=a,E=0;g;g=g.next)E=Math.max(g.r,E*(f||g.at[1]>.18?.86:.99)),i.push({at:g.at,r:E});i.forEach(({at:g,r:E},F)=>{let I=i[Math.max(0,F-1)].at,O=i[Math.min(i.length-1,F+1)].at,C=v0(u0(g,.5),u0(v0(I,O),.25)),P=T0(v0(O,u0(I,-1)));x=x||(Math.abs(P[1])<.9?[0,1,0]:[1,0,0]),x=T0(v0(x,u0(P,-xt(x,P))));let z=gt(P,x),D=f?0:Math.exp(-Math.max(0,C[1])/.042),N=f?0:Math.exp(-(((C[1]-.18)/.05)**2)),k=f?Math.min(f.r,E*(1+.7*Math.exp(-Math.sqrt(zn(C,f.at))/(.9*f.r)))):E,{seen:b}=e(C),y=Math.round(Math.log(E)/Math.log(1.5));p+=Math.sqrt(zn(g,I)),c.has(y)||c.set(y,[]);for(let A=0;A<=h;A++){let q=A/h*2*Math.PI,_=v0(u0(x,Math.cos(q)),u0(z,Math.sin(q))),j=D*(.85+(.35*Math.cos(3*q+1)+.3*Math.cos(5*q+2))*D);if(n.push(...v0(C,u0(_,k*(1+j+.2*N+.12*k0(_[0]*1.6,C[1]*14,_[2]*1.6+a.r*900))))),o.push(...T0(v0(_,[0,D*.6,0]))),s.push(A/h*m,p,m,b*(1-.6*D)),F&&A){let K=n.length/3-1,R=K-h-1;c.get(y).push(R-1,R,K-1,R,K,K-1)}}}),yield}let r=[...c].sort((a,f)=>f[0]-a[0]),l=0;return{positions:new Float32Array(n),normals:new Float32Array(o),extra:new Float32Array(s),indices:new Uint32Array(r.flatMap(([,a])=>a)),upTo:r.map(([a,f])=>[1.5**a,l+=f.length])}}var Xl={positions:new Float32Array([-1,0,0,1,0,0,-1,.5,1,1,.5,1,-1,1,0,1,1,0]),normals:new Float32Array(18),indices:new Uint16Array([0,1,3,0,3,2,2,3,5,2,5,4]),extra:null};function*Xr(){let t=[];for(let e of[Oa,Pa])for(let n=0;n<2;n++)t.push({shape:e,...yield*Vl(e,e.kinds*2+3+n)});return t}function Qr(t,{trees:e,bushes:n},o){let{gl:s}=t,c=(h,m,p,x,g,E,F=0)=>({model:o.filter(I=>I.shape===h)[m%2],place:p,turn:[Math.cos(x)*g,Math.sin(x)*g,E,F],bushy:h===Pa,stays:1}),r=[...e.map(([h,m,p,x,g,E,F],I)=>c(Oa,I,[h,m,p,x],E,.93+.1*(I*.37%1),g,F)),...n.map(([h,m,p,x,g],E)=>c(Pa,E,[h,m,p,x*1.3],E*2.4,.85+.35*(E*.41%1),0,g))],l={},a=new Float32Array(3),f=null;function i(){s.activeTexture(s.TEXTURE0+Ba);let h=Et(s,{width:De,height:De,internalFormat:s.RGBA8,format:s.RGBA,type:s.UNSIGNED_BYTE,filter:s.LINEAR_MIPMAP_LINEAR}),m=no(s,h),{program:p}=Vt(s,Ot(s,Do,Wl));s.bindFramebuffer(s.FRAMEBUFFER,m),s.viewport(0,0,De,De),[s.DEPTH_TEST,s.CULL_FACE,s.BLEND].forEach(g=>s.disable(g)),s.useProgram(p),s.bindVertexArray(null),s.drawArrays(s.TRIANGLES,0,3),s.bindFramebuffer(s.FRAMEBUFFER,null),s.deleteFramebuffer(m),s.deleteProgram(p),s.generateMipmap(s.TEXTURE_2D);let x=s.getExtension("EXT_texture_filter_anisotropic");return x&&s.texParameterf(s.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,4),h}return{rim:a,shelter:(h,m)=>r.reduce((p,{place:x,bushy:g})=>{let E=((h-x[0])**2+(m-x[2])**2)/x[3]**2;return p*(1-(g?.75*Math.exp(-E/.55):.5*Math.exp(-E/.16)+.42*Math.exp(-E/.012)))},1),clear(h){let{eye:m,center:p,projection:x}=t.camera,g=[0,1,2].map(F=>p[F]-m[F]),E=Math.hypot(...g);r.forEach(F=>{let{place:I,bushy:O}=F,[C,P]=O?[.4,.62]:[.56,.47],z=[I[0]-m[0],I[1]+C*I[3]-m[1],I[2]-m[2]],D=z.reduce((y,A,q)=>y+A*g[q]/E,0),N=Math.sqrt(Math.max(0,z.reduce((y,A)=>y+A*A,0)-D*D))-P*I[3],b=D<.74*E&&N<(O?0:.7*Math.max(0,D)/x[0])?0:1;F.stays=h?Math.min(1,Math.max(0,F.stays+Math.sign(b-F.stays)*h/.5)):b})},dress(h){Object.entries({leaf:"#778d4e",young:"#b4c262",shrub:"#64893f",shoot:"#a3bf5c",bark:"#857b6e"}).forEach(([m,p])=>{l[m]=eo(p,[]).map((x,g)=>x*(h?[.36,.52,.62][g]:1))})},gpu(){let h={uSprays:Ba};f={atlas:i(),leaf:t.program({vertex:Kr,fragment:Jl,samplers:h}).color,shade:t.program({vertex:`#define SHADOW
${Kr}`,fragment:Kl,samplers:h}).color,bark:t.program({vertex:$l,fragment:jl,shadow:!0})},o.forEach(m=>{m.limbs=rt(s,m.wood),m.leaves=rt(s,Xl,{buffer:Gt(s,s.ARRAY_BUFFER,m.sprays),stride:Wr*4,attributes:[3,4,5,6].map((p,x)=>({location:p,size:4,offset:x*16}))})})},draw(h,m=.65){let p=h==="shadow",x=h==="reflection",{eye:g,projection:E}=t.camera,F=({program:P,uniforms:z})=>(s.useProgram(P),s.uniform3fv(z.uBark||null,l.bark),s.uniform3fv(z.uRim||null,a),z),I=P=>t.renderHeight*.5*E[5]*P[3]/Math.max(.1,Math.hypot(g[0]-P[0],g[1]-P[1],g[2]-P[2])),O=F(p?f.bark.shadow:f.bark.color),C=r.filter(({stays:P})=>p||P>0);C.forEach(({model:P,place:z,turn:D,stays:N})=>{let k=(h==="color"?.25:1)/I(z),b=0;for(let[y,A]of P.wood.upTo)b=y>=k||!b?A:b;s.uniform4fv(O.uPlace,z),s.uniform4fv(O.uTurn,D),s.uniform1f(O.uStays||null,N),N<1&&h==="color"&&s.enable(s.SAMPLE_ALPHA_TO_COVERAGE),pt(s,P.limbs,0,b),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE)}),O=F(p?f.shade:f.leaf),s.activeTexture(s.TEXTURE0+Ba),s.bindTexture(s.TEXTURE_2D,f.atlas),s.uniform1f(O.uHard||null,x?1:0),s.disable(s.CULL_FACE),h==="color"&&s.enable(s.SAMPLE_ALPHA_TO_COVERAGE),C.forEach(({model:P,place:z,turn:D,bushy:N,stays:k})=>{let b=P.sprays.length/Wr,y=p?m:Math.min(1.1,Math.max(.33,I(z)/400))*(x?.4:1);s.uniform4fv(O.uPlace,z),s.uniform4fv(O.uTurn,D),s.uniform1f(O.uStays||null,k),s.uniform3fv(O.uLeaf||null,N?l.shrub:l.leaf),s.uniform3fv(O.uYoung||null,N?l.shoot:l.young),s.uniform2f(O.uWide,1/Math.sqrt(Math.min(1,.93*y)),1/(b*y)),pt(s,P.leaves,Math.ceil(b*Math.min(1,y)))}),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.enable(s.CULL_FACE)}}}var Tn=16,qa=768,_a=144,Zr=.36,Ql=.62,Na=8,Lt=t=>t.toFixed(4),Zl=(t,e)=>`
layout(location = 0) in vec3 aPosition;
uniform vec3 uBoat;
out vec3 vWater;
out vec3 vSide;
${t}
${sr}
void main() {

float x = aPosition.x * ${Lt(m0.length*1.2)};
float out1 = (aPosition.z * 0.5 + 0.5) * ${Lt(Ql)};
vec3 p = vec3(x, 0.0, hullSide(vec2(x, 0.0)) + out1);
vec2 slope = slopeOf(uBoat.xz + p.xz * ${Lt(e)});
vec3 r = reflect(-uLightDir.xyz, normalize(vec3(-slope.x, 1.0, -slope.y)));
float near = max(-r.z, 0.08);
float t = out1 / near;
for (int i = 0; i < 4; i++) {
vec3 q = p + r * t;
t = max(t + 0.8 * (q.z - hullSide(q.xy)) / near, 0.0);
}
vWater = p;
vSide = p + r * t;
gl_Position = vec4(vSide.x / ${Lt(m0.length)}, vSide.y / ${Lt(Zr)} * 2.0 - 1.0, 0.0, 1.0);
}
`,ti=`
in vec3 vWater;
in vec3 vSide;
out vec4 outColor;
void main() {
float before = length(cross(dFdx(vWater), dFdy(vWater)));
float after = length(cross(dFdx(vSide), dFdy(vSide)));
outColor = vec4(min(before / max(after, 1e-12), ${Lt(Na)}) / ${Lt(Na)});
}
`,tc=(t,e)=>`
uniform sampler2D uGlimmer;
vec3 paint = vec3(0.0);
void dress(inout vec3 n, inout vec4 colour, inout vec4 surface, inout vec2 detailed, inout float relief, inout float ao) {
if (vMaterial != 0) {
return;
}


vec3 p = vLocal;
float pixel = length(fwidth(p));
float cloud = noise3(p * vec3(2.6, 9.0, 2.6) + 4.0);
float brush = mix(noise3(p * vec3(14.0, 330.0, 330.0)), 0.5, smoothstep(0.0008, 0.0026, pixel));
float runs = noise3(vec3(p.x * 46.0, p.y * 3.0, 1.0)) * 0.6 + noise3(vec3(p.x * 120.0, p.y * 5.0, 5.0)) * 0.4;
float seam = abs(fract(p.y * 14.0 + 0.5) - 0.5) / 14.0;
float worn = noise3(p * vec3(5.0, 11.0, 5.0) + 17.0) + 0.24 * exp(-seam * 260.0) + 0.2 * smoothstep(1.2, 1.7, abs(p.x)) - 0.26;
float chips = noise3(p * vec3(34.0, 120.0, 34.0) + 8.0) * 0.6 + noise3(p * vec3(110.0, 330.0, 110.0)) * 0.4;
float grey = dot(colour.rgb, vec3(0.3, 0.55, 0.15));
colour.rgb = mix(colour.rgb, vec3(grey * 1.5), 0.16 * smoothstep(0.02, 0.3, p.y) * (0.5 + cloud));
colour.rgb *= (0.8 + 0.3 * cloud) * (0.93 + 0.14 * brush) * (1.0 - 0.22 * smoothstep(0.55, 0.85, runs) * smoothstep(0.3, 0.1, p.y));
chips = smoothstep(0.0, 0.03, chips - 0.96 + 0.52 * worn) * (1.0 - smoothstep(0.0012, 0.004, pixel));
colour.rgb = mix(colour.rgb, vec3(0.3, 0.22, 0.15) * (0.7 + 0.5 * brush), 0.85 * chips);
colour.a = mix(colour.a + 0.16 * (cloud - 0.4), 0.85, chips);

float high = (vWorld.y - ${Lt(t)}) / ${Lt(e)};
float ragged = 0.016 * (noise3(vec3(p.x * 9.0, 2.0, p.z)) - 0.5) + 0.007 * (noise3(vec3(p.x * 60.0, 3.0, p.z)) - 0.5);
float stain = smoothstep(0.05, 0.012, p.y + ragged);
float wet = smoothstep(0.024, 0.01, high + ragged);
colour.rgb *= mix(vec3(1.0), vec3(0.4, 0.46, 0.36), 0.8 * stain) * mix(1.0, 0.72, wet);
colour.a = mix(colour.a, 0.14, wet);
detailed.x += 0.5 * brush - 0.8 * chips;
paint = colour.rgb * detailed.y;
}
vec3 finish(vec3 n, vec3 v, float shadow) {
float high = (vWorld.y - ${Lt(t)}) / ${Lt(e)};
if (vMaterial != 0 || vLocal.z < 0.0 || high < 0.0) {
return vec3(0.0);
}



vec2 q = vec2(vLocal.x / ${Lt(2*m0.length)} + 0.5, high / ${Lt(Zr)});
vec2 texels = fwidth(q) * vec2(${qa}.0, ${_a}.0);
float net = textureLod(uGlimmer, q, max(1.0, log2(max(texels.x, texels.y)))).r * ${Lt(Na)};
return paint / PI * uLightColor.rgb * uLightDir.w * uLightDir.y * net * 0.14;
}
`;function oc(t,{water:e,samplers:n,set:o,grid:s,scale:c}){let{gl:r}=t,l=null;return{gpu(){let a=Et(r,{width:qa,height:_a,internalFormat:r.RGBA8,format:r.RGBA,type:r.UNSIGNED_BYTE,filter:r.LINEAR_MIPMAP_LINEAR});l={texture:a,framebuffer:no(r,a),program:Ot(r,`${ct}${Ve}${Zl(e,c)}`,`${ct}${ti}`,n),mesh:rt(r,s),ready:!1},r.bindFramebuffer(r.FRAMEBUFFER,null)},draw(a,f,i){l.ready||(Vt(r,l.program),l.ready=!0);let h=l.program.uniforms;r.bindFramebuffer(r.FRAMEBUFFER,l.framebuffer),r.viewport(0,0,qa,_a),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.useProgram(l.program.program),r.uniform3f(h.uBoat,a,f,i),o(h),r.disable(r.DEPTH_TEST),r.disable(r.CULL_FACE),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE),pt(r,l.mesh),r.disable(r.BLEND),r.activeTexture(r.TEXTURE0+Tn),r.bindTexture(r.TEXTURE_2D,l.texture),r.generateMipmap(r.TEXTURE_2D)},bind(){r.activeTexture(r.TEXTURE0+Tn),r.bindTexture(r.TEXTURE_2D,l.texture)}}}var ro=1024,ec=.62,Ua=12,ac=15e3,Cn=81,oi=9,nc=8,sc=`
float next(inout uint seed) {
seed = seed * 747796405u + 2891336453u;
uint word = ((seed >> ((seed >> 28u) + 4u)) ^ seed) * 277803737u;
return float((word >> 22u) ^ word) / 4294967296.0;
}
vec2 heading(float a) {
return vec2(sin(a), cos(a));
}
`,ei=`${ct}
out vec3 vAt;
flat out vec4 vKind;
flat out vec2 vWay;
${sc}
void main() {
int id = gl_InstanceID / 4;
uint seed = uint(id) * 7919u + 17u;
float level = float(id) / ${ac}.0;
float side = float(gl_VertexID % 2) * 2.0 - 1.0;
float t = float(gl_VertexID / 2) / 5.0;

uint tuft = uint(next(seed) * ${Cn}.0);
uint grown = tuft * 104729u + 5u;
vec2 heart = (vec2(float(tuft % ${Math.sqrt(Cn)}u), float(tuft / ${Math.sqrt(Cn)}u)) + vec2(next(grown), next(grown))) / ${Math.sqrt(Cn)}.0;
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

vKind = vec4(next(seed), next(seed), next(seed), next(seed));
vWay = heading(a + curve * 0.5);
gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}
`,ni=`${ct}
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
`,rc=`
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
`,cc=`${rc}
uniform sampler2D uTurf;
struct Turf {
vec3 albedo;
float light;
vec3 n;
};
Turf turf(vec2 p, vec3 s) {
vec2 q = vec2(0.8 * p.x - 0.6 * p.y, 0.6 * p.x + 0.8 * p.y);
vec4 a = texture(uTurf, p / ${ec.toFixed(3)});
vec4 b = texture(uTurf, q / ${(ec*1.27).toFixed(3)} + 0.37);
float which = smoothstep(-0.12, 0.12, noise(p * 6.5 + 2.0) - 0.5 + 0.35 * (b.a - a.a));
vec2 tilt = mix(a.rg * 2.0 - 1.0, mat2(0.8, -0.6, 0.6, 0.8) * (b.rg * 2.0 - 1.0), which);
float light = mix(a.a, b.a, which) / 0.75;
return Turf(blade(light, mix(a.b, b.b, which), s), light, normalize(vec3(tilt.x, 0.85, tilt.y)));
}
`,ai=t=>`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aTuft;
layout(location = 4) in vec4 aKind;
uniform float uWind;
uniform float uWide;
out vec3 vColor;
out float vAcross;
out float vThere;
${Es}${t}${rc}${sc}
void main() {
float t = aPosition.y;
uint seed = uint(aKind.x * 65535.0) * 31u + uint(aPosition.z) * 977u;
float a = aTuft.w + aPosition.z * 2.399963 + next(seed) * 0.9;
float own = next(seed);
float tall = aTuft.z * mix(0.5, 1.15, next(seed));
float lean = aKind.z * mix(0.15, 1.1, next(seed));
float droop = mix(0.1, 0.75, next(seed));
float thick = mix(0.0011, 0.0019, next(seed));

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

across = normalize(across + 0.8 * normalize(cross(along, v)) * sign(dot(across, cross(along, v))));
float pixel = 2.0 * uViewport.w * length(uCamera.xyz - p) / uProj[1][1];
float half1 = max(thick * uWide, 0.42 * pixel) * (1.0 - pow(t, 2.2));
p += across * aPosition.x * half1;
vec3 n = cross(across, along);
n *= dot(n, v) < 0.0 ? -1.0 : 1.0;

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
vColor = mix(uFog.rgb, color, exp(-uFog.w * length(uCamera.xyz - p)));
vThere = edgeFade(foot);
vAcross = aPosition.x;
gl_Position = uViewProj * vec4(p, 1.0);
}
`,si=`
in vec3 vColor;
in float vAcross;
in float vThere;
void main() {
writeFading(vColor * (1.0 + 0.14 * (smoothstep(0.35, 0.0, abs(vAcross)) - 0.4) * (1.0 - smoothstep(0.3, 1.0, fwidth(vAcross)))), vThere, 1.0);
}
`;function ri(){let t=[],e=[];for(let n=0;n<oi;n++){let o=n*5;t.push(-1,0,n,1,0,n,-1,.5,n,1,.5,n,0,1,n),e.push(o,o+1,o+2,o+2,o+1,o+3,o+2,o+3,o+4)}return{positions:new Float32Array(t),normals:new Float32Array(t.length),indices:new Uint16Array(e),extra:null}}function lc(t,{land:e,tufts:n}){let{gl:o}=t,s={},c=null;function r(){o.activeTexture(o.TEXTURE0+Ua);let a=Et(o,{width:ro,height:ro,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,filter:o.LINEAR_MIPMAP_LINEAR,wrap:o.REPEAT}),[f,i]=[o.createFramebuffer(),o.createFramebuffer()],h=o.createRenderbuffer(),{program:m}=Vt(o,Ot(o,ei,ni));o.bindRenderbuffer(o.RENDERBUFFER,h),o.renderbufferStorageMultisample(o.RENDERBUFFER,Math.min(4,o.getParameter(o.MAX_SAMPLES)),o.RGBA8,ro,ro),o.bindFramebuffer(o.FRAMEBUFFER,i),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,a,0),o.bindFramebuffer(o.FRAMEBUFFER,f),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,h),o.viewport(0,0,ro,ro),[o.DEPTH_TEST,o.CULL_FACE,o.BLEND].forEach(x=>o.disable(x)),o.clearColor(.5,.5,.9,.07),o.clear(o.COLOR_BUFFER_BIT),o.useProgram(m),o.bindVertexArray(null),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,12,ac*4),o.bindFramebuffer(o.READ_FRAMEBUFFER,f),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,i),o.blitFramebuffer(0,0,ro,ro,0,0,ro,ro,o.COLOR_BUFFER_BIT,o.NEAREST),o.bindFramebuffer(o.FRAMEBUFFER,null),o.deleteFramebuffer(f),o.deleteFramebuffer(i),o.deleteRenderbuffer(h),o.deleteProgram(m),o.generateMipmap(o.TEXTURE_2D);let p=o.getExtension("EXT_texture_filter_anisotropic");return p&&o.texParameterf(o.TEXTURE_2D,p.TEXTURE_MAX_ANISOTROPY_EXT,4),a}let l=a=>{o.uniform3fv(a.uLeaf,s.leaf),o.uniform3fv(a.uYoung,s.young),o.uniform3fv(a.uStraw,s.straw)};return{samplers:{uTurf:Ua},dress(a){Object.entries({leaf:"#7d8f35",young:"#afbd52",straw:"#c8b47c"}).forEach(([f,i])=>{s[f]=eo(i,[]).map((h,m)=>h*(a?[.36,.52,.62][m]:1))})},gpu(){let a=ri();c={tile:r(),program:t.program({vertex:ai(e),fragment:si,samplers:{uGround:8}}).color,tufts:n.map(f=>({count:f.length/nc,mesh:rt(o,a,{buffer:Gt(o,o.ARRAY_BUFFER,f),stride:nc*4,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16}]})}))}},bind(a){o.activeTexture(o.TEXTURE0+Ua),o.bindTexture(o.TEXTURE_2D,c.tile),l(a)},draw(a){let{program:f,uniforms:i}=c.program,h=Math.min(1,Math.max(.3,t.renderHeight/700));o.useProgram(f),l(i),o.uniform1f(i.uWind,t.still?0:.5),o.uniform1f(i.uWide,1/Math.sqrt(h)),o.disable(o.CULL_FACE),c.tufts.slice(0,a==="reflection"?1:2).forEach(({mesh:m,count:p})=>pt(o,m,Math.ceil(p*h))),o.enable(o.CULL_FACE)}}}function ci(t){let e=new Uint16Array(16384).fill(32768),n=new Uint16Array(16384).fill(32768),o=5,s=4294967295,c=(t[1]<<24|t[2]<<16|t[3]<<8|t[4])>>>0;function r(a){let f=e[a]+n[a]>>>5||1,i=(s>>>12)*f,h=0;for(c<i?(s=i,e[a]+=65535-e[a]>>4,n[a]+=65535-n[a]>>7):(c-=i,s-=i,e[a]-=e[a]>>4,n[a]-=n[a]>>7,h=1);s<16777216;)s=s<<8>>>0,c=(c<<8|t[o++])>>>0;return h}function l(a){let f=0;for(let i=0;i<a;i++){s>>>=1;let h=c>=s?1:0;for(c-=h*s,f=f*2+h;s<16777216;)s=s<<8>>>0,c=(c<<8|t[o++])>>>0}return f}return{bit:r,raw:l,...li(r,l)}}function li(t,e){let n=(c,r,l=0)=>{let a=1;for(let f=r-1;f>=0;f--)a=a*2+t(c+a,l>>f&1);return a-(1<<r)};return{tree:n,number:(c,r=0)=>{let l=Math.abs(r),a=n(c,4,32-Math.clz32(l));if(a===0)return 0;let f=t(c+16,r<0?1:0),i=1;return a>1&&(i=2+t(c+16+a,l>>a-2&1),a>2&&(i=i*2**(a-2)+e(a-2,l&2**(a-2)-1))),f?-i:i},step:(c=0)=>{let r=new Float32Array([c]),l=new Uint32Array(r.buffer);return l[0]=e(32,l[0]),r[0]}}}var ii=0,fi=1,hi=2,ui=3;var fc=0,Ga=fc+400*8,hc=Ga+32,uc=hc+4,mc=uc+2*258,ic=mc+2;function mi(t,e,n,o,s){let c=new(n>65535?Uint32Array:Uint16Array)(o*3),r=new Int32Array(n*3),l=new Uint8Array(n),[a,f,i,h]=[0,1,2,3].map(()=>new Int32Array(s)),m=new Int32Array(n).fill(-1),p=0,x=0,g=0,E=0,F=(C,P,z,D)=>(a[x]=C,i[x]=P,f[x]=z,h[x]=D,m[C]=x,x++),I=(C,P,z)=>{c[g*3]=C,c[g*3+1]=P,c[g*3+2]=z,l[C]+=1,l[P]+=1,l[z]+=1,g+=1},O=(C,P,z)=>(r[p*3]=C,r[p*3+1]=P,r[p*3+2]=z,p++);for(let C=0;g<o;){let P=e&&e.begin(p),z=[];for(let b=0;b<3;b++){let y=b?z[b-1]:Math.max(0,p-1);z.push(t.bit(hc+b,e&&(P[b]===-1?1:0))?O(b?z[0]:y,y,b?z[0]:y):p-1-t.number(Ga,e&&p-1-P[b]))}let[D,N,k]=z;for(I(D,N,k),F(D,x+2,x+1,k),F(N,x-1,x+1,D),F(k,x-1,x-2,N);C<x;C++)for(;a[C]>=0;){let b=f[C],y=i[C],[A,q]=[a[C],a[b]],_=b>C?a[f[b]]:-1,j=y>C?a[y]:-1,K=t.tree(fc+8*(E+5*(Math.min(9,l[A])+10*Math.min(7,l[q]))),3,e&&e.step(A,q,_,j,p));if(E=K,K===ii)break;if(K===fi){let R=O(A,q,h[C]);I(q,A,R),f[C]=i[b]=F(R,C,b,A),h[C]=q}else if(K===hi){let R=f[b];I(q,A,a[R]),a[b]=-1,f[C]=R,i[R]=C,h[C]=q,R===y&&(a[C]=a[R]=-1)}else if(K===ui)I(q,A,a[y]),a[C]=-1,f[y]=b,i[b]=y,h[y]=A;else{let R=p-1-t.number(Ga,e&&p-1-e.old),V=m[R];if(I(q,A,R),V>=0&&a[V]===R){let W=F(R,i[V],b,A);f[i[W]]=W,i[b]=W,f[C]=V,i[V]=C}else f[C]=i[b]=F(R,C,b,A);h[C]=q}}}return{indices:c,from:r,count:x}}function di(t,e){let n=new Float64Array(t.length);for(let o=0;o<e.length;o+=3){let s=e[o]*3,c=e[o+1]*3,r=e[o+2]*3,l=t[c]-t[s],a=t[c+1]-t[s+1],f=t[c+2]-t[s+2],i=t[r]-t[s],h=t[r+1]-t[s+1],m=t[r+2]-t[s+2],p=a*m-f*h,x=f*i-l*m,g=l*h-a*i;n[s]+=p,n[s+1]+=x,n[s+2]+=g,n[c]+=p,n[c+1]+=x,n[c+2]+=g,n[r]+=p,n[r+1]+=x,n[r+2]+=g}return n}var Ha=255;var pi=1,vi=2;function*xi(t,e=null){let n=t.raw(20,e&&e.vertices),o=t.raw(20,e&&e.triangles),s=t.raw(21,e&&e.nodes),{indices:c,from:r,count:l}=mi(t,e,n,o,s),a={indices:c},f=0;e&&e.wound(l),yield;let i=[],h=(E,F,I,O)=>{let C=t.step(e&&e.steps[E][I]),P=t.raw(1,e&&(e.roots.includes(E+I)?1:0)),z=t.raw(2,e&&e.way(E,I,r,C,i)),D=z===vi?i[I]:null,N=new Int32Array(n),k=ic+512*f,b=0;for(let y=0;y<n;y++){let A=r[y*3],q=r[y*3+1],_=r[y*3+2],j=z===pi?N[A]+N[q]>>1:N[A]+N[q]-N[_]+(D?D[y]-D[A]-D[q]+D[_]:0),K=t.number(k+32*Math.min(15,b),e&&Math.round(e.value(E,y*F+I)/C)-j);N[y]=j+K,b=b+32-Math.clz32(Math.abs(K))+1>>1}for(let y=0;y<n;y++){let A=N[y]*C;O[y*F+I]=P?A*Math.abs(A):A}return f+=1,N};function*m(E,F,I=[]){let O=new Float32Array(n*F);for(let C=0;C<F;C++)I[C]=h(E,F,C,O),yield;return O}a.positions=yield*m("positions",3,i);let p=di(a.positions,c),x=ic+512*f;a.normals=new Float32Array(n*3),f+=2;let g=0;for(let E=0;E<n;E++){let[F,I,O]=[p[E*3],p[E*3+1],p[E*3+2]],C=Math.sqrt(F*F+I*I+O*O);C>0?(F/=C,I/=C,O/=C):I=1;let P=O>=0?1:-1,z=-1/(P+O),D=F*I*z,N=[1+P*F*F*z,P*D,-P*F],k=[D,P+I*I*z,-I],b=e&&e.lean(E,[F,I,O],N,k,Ha),y=t.bit(mc,e&&(b[2]<0?1:0))?-1:1,A=t.number(x+32*Math.min(15,g),e&&b[0]),q=t.number(x+32*(16+Math.min(15,g)),e&&b[1]),[_,j]=[A/Ha,q/Ha],K=y*Math.sqrt(Math.max(0,1-_*_-j*j));g=g+32-Math.clz32(Math.abs(A)+Math.abs(q))>>1,a.normals[E*3]=_*N[0]+j*k[0]+K*F,a.normals[E*3+1]=_*N[1]+j*k[1]+K*I,a.normals[E*3+2]=_*N[2]+j*k[2]+K*O}yield,a.extra=new Float32Array(n*4);for(let E=0;E<2;E++)for(let F=0;F<n;F++){let I=[0,1].map(P=>a.extra[r[F*3+P]*4+E]),O=e&&e.value("extra",F*4+E),C=uc+E*258;a.extra[F*4+E]=t.bit(C,e&&(O===I[0]?0:1))===0?I[0]:I[1]!==I[0]&&t.bit(C+1,e&&(O===I[1]?0:1))===0?I[1]:t.tree(C+2,8,O||0)}h("extra",4,2,a.extra),h("extra",4,3,a.extra),yield;for(let[E,F]of[["skin",4],["flow",3],["open",1],["dense",1]])a[E]=t.raw(1,e&&(e.steps[E]?1:0))?yield*m(E,F):null;return a}var gi=8;function*dc(t){let e=ci(t.subarray(gi)),n=[];for(let o=e.raw(4);o>0;o--)n.push(yield*xi(e));return n}var Mi=import.meta.url.replace(/gl\/(?:chunks\/)?[^/]*$/,"");async function pc(t){let e=await fetch(new URL(t,Mi));if(!e.ok)throw new Error(`${t}: ${e.status}`);return new Uint8Array(await e.arrayBuffer())}function*Ie(t){return pa(yield*dc(t))}var wi=()=>new Promise(t=>{let{port1:e,port2:n}=new MessageChannel;e.onmessage=()=>{e.close(),t()},n.postMessage(null)});async function vc(t){let e=performance.now(),n=t.next();for(;!n.done;)performance.now()-e>6&&(await wi(),e=performance.now()),n=t.next();return n.value}function yi(t,e){let n=$o(t),o=Array.from({length:6},()=>{let a=n()*1.6-.8,f=n()*2*Math.PI,i=Math.sqrt(1-a*a);return{way:[Math.cos(f)*i,a,Math.sin(f)*i],at:.7+.28*n()}}),s=a=>{let[f,i,h]=a,m=1+.2*k0(f*1.1+t,i*1.1,h*1.1)+.1*k0(f*2.7,i*2.7+t,h*2.7)+.035*k0(f*6.5,i*6.5,h*6.5+t);return o.forEach(({way:p,at:x})=>{let g=xt(a,p);if(g>.1){let E=x/g,F=Math.max(0,.14-Math.abs(m-E))/.14;m=Math.min(m,E)-F*F*.035}}),u0(a,m)},c=Jo(1,e,Math.round(e/1.5)),{positions:r,normals:l}=c;for(let a=0;a<r.length;a+=3){let f=T0([r[a],r[a+1],r[a+2]]),i=T0(gt(f,Math.abs(f[1])<.9?[0,1,0]:[1,0,0])),h=gt(f,i),m=(x,g)=>s(T0(f.map((E,F)=>E+x[F]*g))),p=x=>{let[g,E]=[m(x,.03),m(x,-.03)];return g.map((F,I)=>F-E[I])};r.set(s(f),a),l.set(T0(gt(p(i),p(h))),a)}return c}function*bi({stones:t,cattails:e}){let n=[3,8,14,21,27,35],o=[];for(let[s,[c,r,l,a,f,i,h]]of t.entries())o.push([yi(n[s%n.length],Math.max(12,Math.round(112*Math.sqrt(i)))),{at:[c,r,l],scale:[a,f,i],turn:[.25*Math.sin(h*3),h,.2*Math.cos(h*5)]},[0,0]]),yield;return e.forEach(([s,c,r,l,a,f])=>{let i=Math.sin(f)*a,h=Math.cos(f)*a,m=p=>[s+i*p*p,c+l*p,r+h*p*p];o.push([Wt([m(0),m(.45),m(.8),m(1.12)],[.0034,.003,.0024,8e-4],6),{},[0,1]],[Wt([m(.755),m(.765),m(.85),m(.94),m(.95)],[.004,.0082,.0088,.0082,.003],9),{},[0,2]]);for(let p=0;p<4;p++){let x=Lo(l*(.72+.13*((p*.37+a*40)%1)+.12*(p%2)),.0062,.3+.55*((p*.61+f)%1),-.3,0,8,2).sheet;o.push([x,{at:[s,c,r],turn:[0,f+1.7*p+.6,0]},[0,1]])}}),Yt(o)}function Ei({flowers:t}){let e=Lo(.0098,.0021,.25,.1,0,3,1).sheet,n=Lo(.0085,.0052,.5,.6,0,3,2).sheet,o=Jo(1,6,4),s=[];return t.forEach(([c,r,l,a,f],i)=>{let[h,m]=[Math.sin(i*2.1)*.012,Math.cos(i*2.1)*.012],p=[c+h,r+a,l+m],x=f?5:13;s.push([Wt([[c,r,l],[c+h*.4,r+a*.6,l+m*.4],p],[.0013,.0011,9e-4],4),{},[0,1]]);for(let g=0;g<x;g++)s.push([f?n:e,{at:p,turn:[f?.75:1.32,g/x*2*Math.PI,0]},[0,f?4:3]]);s.push([o,{at:[p[0],p[1]+(f?.0015:6e-4),p[2]],scale:f?.0018:[.0034,.0019,.0034]},[0,4]])}),Yt(s)}var Ai=t=>`
void dress(inout vec3 n, inout vec4 colour, inout vec4 surface, inout vec2 detailed, inout float relief, inout float ao) {
if (vMaterial != 0) {
return;
}
vec3 p = vLocal;
float far = length(fwidth(p));

float kind = noise3(vec3(p.x * 4.3, 1.0, p.z * 4.3) + 3.0);
float cloud = noise3(p * 26.0);
float mottle = noise3(p * 88.0 + 5.0);
float grain = mix(noise3(p * 390.0) * 0.6 + noise3(p * 830.0) * 0.4, 0.5, smoothstep(0.0008, 0.0024, far));
float crack = smoothstep(0.035, 0.0, abs(noise3(p * vec3(31.0, 47.0, 31.0) + 11.0) - 0.5)) * smoothstep(0.45, 0.7, noise3(p * 17.0 + 2.0));
vec3 rock = mix(mix(vec3(0.33, 0.325, 0.31), vec3(0.42, 0.33, 0.23), smoothstep(0.5, 0.68, kind)), vec3(0.16, 0.17, 0.185), smoothstep(0.42, 0.28, kind));
rock *= (0.55 + 0.45 * cloud + 0.45 * mottle) * (0.62 + 0.76 * grain) * (1.0 - 0.6 * crack);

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
`,Sn={*meshes(t){let e=yield*bi(t);return yield,[e,Ei(t)]},create:(t,[e,n],o)=>[vt(t,e,{twoSided:!0,skin:Ai(o)}),vt(t,n,{twoSided:!0,reflected:!1})],dress(t,e){let n=o=>eo(o,[]).map((s,c)=>s*(e?[.36,.52,.62][c]:1));t.material(0,{color:e?[.42,.52,.66]:[1,1,1],roughness:.88}),t.material(1,{color:n("#6f8038"),roughness:.55,translucency:.5}),t.material(2,{color:n("#49331f"),roughness:.95,sheen:.4,detail:[3,260,6e-4,0]}),t.material(3,{color:n("#f4f3ec"),roughness:.6,translucency:.5}),t.material(4,{color:n("#ffd400"),roughness:.4,translucency:.3})}};var Wa=96e3,Re=[0,.855,.68],yc=(t,e,n)=>[Re[0]+t,Re[1]+e,Re[2]+n],Dn={outer:.0125,inner:.0165,upper:.0062,lower:.0068,rows:[[-2e-4,1e-4,10],[3e-4,6e-4,10],[.0016,9e-4,10],[.0016,9e-4,11],[.0028,8e-4,11],[.0046,3e-4,11],[.0075,-.0055,11]]},xc={at:t=>yc(.0387*t,.0012,-.0032),radius:.0115,axis:t=>[.2*t,.2,.9592],slant:.5},gc=[[1,0,[0,.59,0]],[2,1,[0,.64,.22],.1],[3,2,[0,.82,.515],.05],[4,3,yc(0,-.05,-.045),.01],[5,1,[.085,.54,.2],.07],[6,5,[.08,.15,.235],.03],[7,1,[-.085,.54,.2],.07],[8,7,[-.08,.15,.235],.03],[9,1,[.08,.59,-.2],.08],[10,9,[.093,.415,-.135],.05],[13,10,[.085,.235,-.32],.03],[11,1,[-.08,.59,-.2],.08],[12,11,[-.093,.415,-.135],.05],[14,12,[-.085,.235,-.32],.03],[15,1,[0,.67,-.29],.04]];var Qt=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],Mc=(t,e,n)=>[0,1,2].map(o=>t[o]**(1-n)*e[o]**n),Le=t=>eo(t,[]),Fi="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_",ki=["BxrfecBEAvgfdDEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DSROonnBSROonnBLKHmmlBPNLfeeFxwvffeExwvffeEKIFggeDAyvgfeAvutddcBvutddcBzzxeeeBzzxeeeB","BxrfecBBxrfecBEAvgfdDEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DSROonnBSROonnBLKHmmlBPNLfeeFuts888Clkk555BGEBbaaGsrp998Eoooa99CzzxeeeBzzxeeeBzzxeeeB","rmiecaBBxrfecBBxrfecBEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DNLI666ISQMkkjEEDBddcEFEDggfCtts887Eqqp665DAyxaa9Dusr988Ctsr777EzzxeeeBzzxeeeBzzxeeeB","rmiecaBrmiecaBBxrfecBBxrfecBEAvgfdDEAvgfdDDAwdcbCywtbaaBxvt998Cyxv998CFEAcbaDJIEfedDFECccbBEDB888EDCB999BIHF888CEDB888Auts555DPNL777DHGEddcEHGEfeeDrrr888Donn888Bxwu999FGDAhgfDyxvddcByxvddcByxvddcBzzxeeeB","zvqigeGrmiecaBrmiecaBBxrfecBBxrfecBICvigdzHCvigdCyuqdbaBvtqa98AyvsdcbBHEAfedCGFCcbbDzywaaaCCBzaaaDFECbbbEFECbbbFDCBaaaCAzyaaaCuutaaaCCAxcbbDIGDffeEvvu888Cxxw999Czyw887FJFAigfDvspcbazvspcbazAxsfdbCAxsfdbC","zvqigeGzvqigeGrmiecaBrmiecaBExrkheCxsmhebBAvqgebyEztgecCBxrhfcDEzugecBJEzdcaEGCxedbDEAwddbEHDzgfeDJFBgfdDIFAdcbEDAwaa9FDCAbbaCEDBkkjDJGCihgBIFAfedDywuaa9CCyvaa9EFAxcbaFBxucbaEBxtgfcCAxsfdbCAxsfdbCAxsfdbC","zvqigeGzvqigeGzvqigeGsnifc9CExpmidBAunjgdAwrmhebBEyrgdbBDxqlheBLEwqnjBGCwljgDFAuedbEKFAljgDRLEnliDTNGigeCMHBfdbEGCydcbEHFAfecGMKFmljFMIEhgeCIEzljhCJFCdcbEHBugecEMExhfcEJCvgebDKGAfdcGPJDljhCPJDljhCHAtolhD","CysolhBCysolhBCysolhBysmheaxwqjjfbzBunkgcCwsmfc9Dwsndb8zDwogeaGIBtplgyNHArnkDLExnkgDOIApmjBQKCjheCQKDkigEPIBhfdENHzjheDKGzkifFQMFnljHMHBljhCOJDpnlCNHBmkhCMDuokgCQEvnjfCPGwifcFKFzecaDTMEmkhEIDwmjgBHAtolhD","HCwlkiCHCwlkiCHCwlkiCGzqokfyBumjfbBCumifbCysleb8Dwrlec9BCwofdaDKDusoiCRNFxuqDRMFqnkDVNEpnjDUMDqokDYPFpmjGUMDsolBUMDnliGWOFomjETNEqokFMGzmkhDNHzqnkCMFxkhdENBrlhcFUGtsngDTIvlieEEysdb9DSJBqnkEUMCsokBMExmjgE","CBAponyNJDpnkGNJDpnkGJBrtohCIyookezDvneb8Fwqjeb8Btpkca7Dxsma86EPHzuqkzSOGvtoGTOHyvrDVOGspmCYOEwsnCTKBxtnCULBuqlCWNDpmjEYQGurmDWPGwtoFSKAtqlCSJzuqlDRHytoiDTFstngBXItpkeDZKxkhcINDsifcESLDsokGWOEwsnDXPFurmE","CBAponyCBAponyOKDwvsELDuyriBJzoqlfzEwngd8EDvmieaCztnca7Evqlca7CTLCmjfIUPHzwqEXQIEAvBWPGBxtEWNExtoDULAvrmCVLBvrmEUKAtpkC-RHvrmIYRIBwrDRIzwsmATIyxsmDQDrxqiARFsnjeEVHtmidD_NvlhcE_LwqlfFXPGCxrGXOEsplGZQHCytE","xvrrpnxxvrrpnxLHBqolEMFwAvnBMCrtohCIzplhcCBulfc8EFxpeb8Exqjfc8ETLClhcEUOGzwrBTMFyuqCVOHyuoBWPGAxrHVMDCxsCTJztpkEWOFCysEXQHDzuGUNEDysBNGyzupDSKAAtlAOCopkdGNDshfbFWKzeb9F_PAfdaG_SDtpiF_UHJDwBZQHzvqEZSKAxsG","AxstqmBAxstqmBCztljgyMGzzvpDNFvwrkzKBqpkfCBtlieaCxqhhe9CzsijfaCPJzmicFTNFyvrGLEwsoiAQJByunAWPIJFzAUOFFBvAVMDzunCWQHGAuzTOGFCxFRLDGBvCZTMCytAXPFxrkCQDpnicELExmjgEVLAkheD_PDqmiE_VIEAuC_TJIDxDZSKLHACZSKAxsG","CzunlhFCzunlhFvrmmjfAMHArojEQJAyunCKBrnkeCAtkc97ICulgc8FGyomicBPIxlieGXRJCytEJDxwsmCQJCDysATOGJFzBUOGHDxBTMEGBuATNFIEyCUQJJFyGUPINJCCZUNNICA-PGztlCRFsplfELDuplgE_UIrojD_WJwsnFUNEwrmE_TJIDxDZSKLHACZSKLHAC","DAuomiCDAuomiCytnlieAIExnkfwSMDxupEQJykgbEDvnb86HHzojfaGMFulieHRKzmjfJVRKvsoGHButpkAPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHETQLOLFvZWPSPJAZSJDyrCOFtpkfDRFtojeD_WKFzrGYQGkgdvKzorlfAKzorlfAZSKLHACZSKLHAC","GEAyvrECzumkgzxrlmjeDytmnjfxTMCxtoGNEulhdGFyofd9GOIzkhdGSLCkieISOGAytFOKFxupEHButpkAPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHETQLOLFvZWOUNEJ_RFFAtyUKzrmgG_OytngD_UHsniBNCspkfyKzorlfAKzorlfAKzorlfAZSKLHAC","HFBuspDEztkifBAuolieCCxqokfqPJAurlFIBslieHEyrdb8DOJBkieJSQMzxsFPNIAyvCOKFxupEOKFxupEPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHE_UKSJAF_UKSJAF-QFFzsAVKzztmF_TEtoiFTKynjdwRHxtmgxRHxtmgxRHxtmgxKzorlfAKzorlfA","DzvspmDEysljfAAunnjfAKFyqniwNIBsqlDLGznkhENLEmkgHQPKwvsGSQMzxsFPNIAyvCPNIAyvCOKFxupEOKFxupESQKLIECRPKMJEDSQKLICzVTMSNHD-ULUOHD-ULUOHD-ULUOHD-RIFztCYNAxsnE_UIzunDXLxnjdxULDrleDULDrleDULDrleDULDrleDULDrleD","HBvurmABwpnkfBxtnpkfuNJDrnkENIAqojGRPKywsBRPLqpnIQPKwvsGQPKwvsGPNIAyvCPNIAyvCPNIAyvCOKFxupESQKLIECRPKMJEDSQKLICz-UMOKED-UMOKED-UMOKED-UMOKED_TIBxrB_THyupC-ULEAuE_QDqlfxYSJsngCYSJsngCYSJsngCYSJsngCYSJsngC","HBvurmAwrmhfeBPNLnkgANHznlhCUPGpnjFTRNvuqGRPLqpnIRPLqpnIQPKwvsGQPKwvsGPNIAyvCPNIAyvCPNIAyvCSQKLIECRPKMJEDYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFHZTJJDwv_UIMGyw_WNEAvEXSJplhF_WMCwpF_WMCwpF_WMCwpF_WMCwpF_WMCwpF","wrmhfeBwrmhfeBPNLnkgAHBstpjBPNGwupETRNvuqGTRNvuqGRPLqpnIRPLqpnIQPKwvsGPNIAyvCPNIAyvCPNIAyvCPNIAyvCYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFH-QFNGzs_SHNGyt-WOvutD_UKAxty_WLMHBD_WLMHBD_WLMHBD_WLMHBD_WLMHBD"],zi=["tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeusomigewsomigew","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCCBAba9wJIGeeeuJIGeeeuJIGeeeuJIGeeeusomigewsomigewsomigewsomigew","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCCBAba9wCBAba9wVTQpppFVTQpppFsomigewsomigewsomigewsomigewsomigew","uutaaaDwvucbbCCBzbbaEEDChgfCEDBhhgDMKIjjiExwvca9AKJHa87zIHFjhgAYVRgecwsomigewsomigewsomigewsomigewsomigewsomigew","pppbbbDuut888GGFEdddCAAzdddDAzyggfAJIGjiiCDCB987FIHEba9ADByfeeBNMJdbaBpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbz","srr999FvutaaaFBAz888EEDCgggBJIGeeeEKJHjjjBIHFccbDIHF988CCAycbbDIGEfdcCpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbz","ttscccAAzyeeeCFECdddBONKeeeDFEDhhhAONLlllyOMKjjiCHGEfedCAzycccEwutihgAwutihgAwutihgApnkfdbzpnkfdbzeee655Eeee655E","qqqdddCBAzcccCHGFcccDMLJcccDNLJgggCLJHgggCKJHiiiDPOMlllDQOMgggBtsrfeeAtsrfeeAqpocbbzqpocbbzeee655Eeee655Eeee655E","rqqbbbDCBAcccDKJHgggCTRPeeeDNMKgggCKJHiihBEDCjjjEJIGjjjCPOLlllCGFDjiiFqpocbbzqpocbbzeee655Eeee655Eeee655Eeee655E","tssccczCCAfffCRQNiiiDVTQiiiETRPeeeEONKfffADCBhhhzJIGjjjCONKlllBIHFlllABAzbaaBeee655Eeee655Eeee655Eeee655Eeee655E","rrqccbCHGEffeCUSPpppEZWSoooDTROiiiDFFDdddCDCBcccDDCBgggAEECjjjDHGFhhhBGFDllkCxwv888Dxwv888Dxwv888DBAzlllzBAzlllz","zyxeeexSQOhhgGVTPxwvyVTQssrDRQNoonBFEDhhhFwwvdddAFEDgggyEDCfffCxwvdddCzzygggCCBAiiiGCBAiiiGBAzlllzBAzlllzBAzlllz","FECddcCTPLjigFWTPtsrGWUQvvuCQNKponDLJFponDHGEjjiBBAzggfACBAfffyyyxfffByxwdddEDCAiiixBAzlllzBAzlllzBAzlllzBAzlllz","FECfeeBPLHhgfFPKGrqoBWUQvvuCQNKponDLJFponDJGEjihAAzyhggzxwvdddByxweeeBwwveeeABAzcccCBBzeeeEBBzeeeEBBzeeeEAAyiiiJ","uts777EGCzjhgCLFCljhELFCljhENLJtrrAVTOponMVTOponMJHEiihxuutcccDyxweeeAssr888ArrqbbbAvvueeeyvvueeeyAAyiiiJAAyiiiJ","wtsaa9GKDzmjiyBwtigeyDAyihgGNLJtrrAWUQEDBDXUQxwuDVSMqpoFNKFcbbCxwvaa9EqqobbbDppoaaaBqppeeezxwveeeCAAyiiiJAAyiiiJ","GCyljiCTKEspmDXLDqnjDNGBtplCSQMzxvARQMqpoESQMnnlEYVOFEABWTMpooLMJCeeeDFBxbbbDywudddCuttcccDyyxdddEzzxdddIzzxdddI","HByoljCTKDzurAYLExrnFOFxvplBVQLwurBVTQrqpEVTOvusF-XQSQMB-XQSQNJVTPqqpFJIGddcACCAhhhvuttcccDyyxdddEzzxdddIzzxdddI","FAwuqoBUKEytqB_NGHzuDWJzDvpB_XQHCyE_ZTTROF-ZTNLIK_XRWTOD-XPUSLCWUNFFBzUSMyyvDMKHttrIDCAhhhxDCAhhhxzzxdddIzzxdddI","TROzusBVTQGCzD-VRMGDy-RILEyz_YTKFAC-ZVUSPzZZW-XTB_ZTUQMF-XOQOHyYVMFEzFZWOCByDQPJkkjHzzxcccFzzxcccFzzxcccFzzxcccF","TROzusBVTQGCzD_ZTRPNE-XTMJDBZWSECzB_YTFECzZWSJHFFYUQDAvD_VLLGzEZWLPNGAZWNLKFFXVOnnlKSRNoomFSRNoomFSRNoomFSRNoomF","TROzusB_YTVTQw_YTVTQw_YTIHFEXURtssHXVRjjjJVSNzxwEYQGJExy_TIJExC_VMWQJv_XMOLFAXVOponGNLJrqqwNLJrqqwNLJrqqwNLJrqqw","_YTNMKz_YTNMKz_YTNMKz--UHGEDWUQkjjDJHEhhhEMFxnlizYPEyupC_SHNHBG_TKWPHD_VMKIDDXVPAzxFNLJrqqwNLJrqqwNLJrqqwNLJrqqw","ZZYEDCDZZYEDCDZZYEDCD_ZTGFECWUQkjjDXNDyvqE_PDDxrDTLAFzsDXOFCxtFYRKKGCxWTMtsqETRNyxvHTRNyxvHTRNyxvHNLJrqqwNLJrqqw","ZZYEDCDZZYEDCDZZYEDCD_ZTGFEC_QCOGxD_QCOGxD_QDJDvBZPDICuz_RGJExz-UMMIDEWTMwwtFPOKBAyBPOKBAyBPOKBAyBPOKBAyBPOKBAyB","ZZYEDCDZZYEDCDZZYEDCDUKywsmCUKywsmC_QDqpoM_QDNHxA_RFHCxD_UJQKDyZTKLHCyWTLBAxGPOKBAyBPOKBAyBPOKBAyBPOKBAyBPOKBAyB","_WMFAxt_WMFAxtYMzOFvBYMzOFvBYMzOFvBYQHvsqG_QELEwz_SHEBvE_VJIEzAZWMROHD-XNzywE-XNzywE-XNzywEPOKBAyBPOKBAyBPOKBAyB","_YTpppI_WMFAxt_WMFAxtVKzCxrCVKzCxrC-PEvsoB_SFKDwA_UJAxtH_VLAxtHZWOQOJz_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFyPOKBAyB","_YTpppI_WMFAxt_WMFAxtXOFtroBTKAqolJ-PDpnkH_SGIDvF_VKQMFAZVMAyvGXVOzywD_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFy","_YTpppIYVStrpG_VQtqoEYOEpmkI-ODvroD-PEtqnD_TJMGAz_WMByvGZUNutrKQOMjiiDQOMjiiDQOMjiiD_YOKJFy_YOKJFy_YOKJFy_YOKJFy","XOHxuqE_RHzvqB-QGpljH_RGvsoF_PEwsoz-QFAxrC_RIEzuC_WLjihFSPLqqoAMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz_YOKJFy_YOKJFy","ZQFytnF_SIytoFXOFuqmC_SGBwrD_QGAvqy_RIAwsCZSIBxtzUQIihfDCAynnmCMLIfffzMLIfffzMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz","-THDztA-SIxsnFYPGxtpD_ULspmI-SICytCZRIusoFWRJutqCKIEjjiAIHFllkJIHFllkJIHFllkJMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz","_UIEAvA_TIFAwz_SIEAvC_VMyuqI_ULIEACXQJqnlCKHDrqoyIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJMLIfffzMLIfffzMLIfffz","_UKFBwA_SJFBxA_VLEBwB_XOJFAC_VOCywETLFolhwKHDrqoyIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJMLIfffz","_WKIEzA_VLEBxF_VLEBwB_XOJFAC_VOCywETLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJ","_WKIEzA_VLEBxF_VLEBxF_XOJFAC_VOCywETLFolhwTLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJ","_WKIEzA_VLEBxF_VLEBxF_VLEBxF_VOCywETLFolhwTLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJ"];function bc(t){let e=t.length,n=t[0].length/7,o=t.flatMap(s=>Array.from({length:n},(c,r)=>Array.from({length:7},(l,a)=>{let f=Fi.indexOf(s[r*7+a])/63;return a<6?2.4*f**2.2:f})));return(s,c)=>{let r=Math.min(n-1.001,Math.max(0,s-.5)),l=Math.min(e-1.001,Math.max(0,c-.5)),a=Math.floor(r),f=Math.floor(l),i=h=>{let m=(p,x)=>o[(f+x)*n+a+p][h];return(m(0,0)*(a+1-r)+m(1,0)*(r-a))*(f+1-l)+(m(0,1)*(a+1-r)+m(1,1)*(r-a))*(l-f)};return[[i(0),i(1),i(2)],[i(3),i(4),i(5)],i(6)]}}var Ti=bc(ki),Ci=bc(zi),Ln=.00115,wc=[Math.sin(.4),Math.cos(.4)],Rn=[Math.cos(.36),Math.sin(.36)],Si=(t,e,n)=>Ti((640+(n*wc[1]-t*wc[0]-.1566)/Ln-150)/24,(262+(.775-e)/Ln-240)/24),Di=(t,e,n)=>Ci(t/Ln/8,(248.5-(e*Rn[0]-n*Rn[1])/Ln-112)/8),Bn=[1.2,.95,.6],Ii=[.31,.205,.14],In=[1.9,1.82,1.7];function Li(t,e,n,o,s,c){let r=s>=5&&s<=14,l=s===15,a=r?T(0,-.7,o[0]*c):0,f=Dt((e-.43)/.3),i=.054-.01*T(.55,.9,f),h=.0016,m=.15,p=.04,x=2.4,g=.62,E=.46,F=.35,I=!1,O=t0(t0([0,-1,-.15],[0,-.85,-.52],T(.05,.35,f)),[0,-.5,-.86],T(.6,.95,f));if(l)O=[0,-1,-.08],i=.064,m=.26,x=2.4;else if(r){let N=s<=8,k=T(N?.28:.26,.48,e);O=[0,-1,N?-.15-.25*k:-.1-.75*k],i=.018+.03*k,h=.0011+.001*k,m=.13+.03*k,p=0,x=5.4-2.8*k,g=.24+.38*k,I=k<.45+.4*k0(t*40,e*40,n*40),E=.86-.32*k,F=.9-.55*k;let b=T(-.2,-.75,o[2])*T(.1,.2,e);i+=.014*b,m+=.09*b}else{let N=T(-.3,-.8,o[1]);if(O=t0(O,[.1*c,-.6,-.7],N),p+=.35*N,i+=.012*N,x+=.9*T(.55,.9,f),s===2||n>.27){let k=T(.2,.75,o[2]);O=t0(t0([0,-.72,-.7],[0,-.1,-1],T(.3,.9,o[1])),[.12*c,-1,0],k),i=.052+.02*k,h=.0017,m=.17,p=.06,x=2.5}}let[C,P,z]=Si(t,e+O[1]*i*.6,n+O[2]*i*.6);if(r){let N=T(.2,.06,e),k=T(.055,.03,e)*T(.0045,.001,Math.min(...[-.021,0,.021].map(b=>Math.abs(t-(s<=8?.08:.083)-b))))*T(-.1,.5,o[2]);C=t0(C,[.98,.76,.5],.45*N),P=t0(t0(P,[.42,.3,.18],.45*N),[.05,.035,.025],k),C=t0(C,[.16,.12,.08],k),z-=.12}let D=Math.max(a,l||r?0:T(-.4,-.9,o[1]));return{density:x,under:r?.2:.38,length:i,width:h,lift:m,hang:p,clump:g,flow:O,light:t0(C,Bn,D*.75),dark:t0(P,Qt(Bn,.5),D*.7),mean:z,deep:E,calm:F,plain:I,stray:.3}}function Ri(t,e,n,o,s,c,r,l){let a=T(.005,-.08,n),f=T(.035,.06,t)*T(.035,.005,e)*T(.035,-.01,n),i=Math.max(a*T(.05,.085,t)*T(.05,-.005,e),T(-.082,-.12,e)*T(.045,-.03,n)),h=T(.04,.06,e)*T(-.03,-.07,n),[m,p]=[t-.0855,e-.047],x=m*.314+p*.95,g=(m*.95-p*.314)/(.004+.026*Math.max(0,1-x/.075)),E=t>.052&&e>.03&&n<-.05?T(-.008,.006,x)*T(-1.25,-.95,g):0,F=[t*c,e+.035,(n-.07)*1.15],I=Math.hypot(...F)||1,O=t0(t0(F.map(f0=>f0/I),[.8*c,-.55,-.35],f),[.5*c,-.9,-.25],i),[C,P]=[t-.0387,e-.0012],[z,D]=[C*.878+P*.479,P*.878-C*.479],N=z<0?Dn.inner:Dn.outer,k=(D>0?Dn.upper:Dn.lower)*(1-Math.min(1,Math.abs(z)/N)**be),b=n>-.03&&t>.015?Math.hypot(Math.max(0,Math.abs(D)-k),Math.max(0,Math.abs(z)-N)):1;O=t0(O,D>0?[.45*c,1,-.4]:[.75*c,-.7,-.3],T(.011,.002,b)*T(-.017,-.006,z));let y=Math.hypot(t/.0245,(e+.0345)/.0215,(n-.114)/.021),A=s===4?e>-.085&&o[1]>-.5:o[1]<-.8&&e<-.07&&n>-.02&&t<.036||Math.abs(e+.0725)<.0045&&t>.03&&t<.0465&&n<.03&&n>-.01,q=b<(r?.0013:.0042)||y<1||(l?o[0]*c<.35-.9*Math.max(0,-o[1])||n>.05&&o[1]>-.25:A),_=.0095+.007*a+.006*f+.028*i+.009*h,j=7e-4+2e-4*a+4e-4*i,K=.12+.03*i+.1*h,R=15-3*a-5.5*i,V=.3+.2*a+.12*i,W=.7-.12*a;n>.03&&(_=.0065,j=7e-4,K=.09,R=17,V=.15,W=.85),_*=.45+.55*T(0,.014,b);let[s0,L,H]=Di(t+O[0]*c*_*.6,e+O[1]*_*.6,n),J=T(-.12,-.15,e*Rn[0]-n*Rn[1]),Q=s===4?T(.03,.055,n):0;s0=t0(t0(s0,Bn,J),In,Q),L=t0(t0(L,Qt(Bn,.42),J),Qt(In,.5),Q),H+=(.62-H)*J-.07*T(.03,.06,e);let d0=T(.008,.02,e)*T(.066,.05,e)*T(.07,.05,t),i0=Math.exp(-(((t-.021)/.0095)**2)-((e+.028)/.016)**2)*T(-.02,.01,n);if(s0=t0(Qt(s0,1-.3*d0),[.72,.47,.24],.5*i0),L=t0(Qt(L,1-.25*d0),[.3,.16,.07],.5*i0),E){let f0=T(.3,.7,g)*T(.052,.034,x),n0=T(.02,.06,x),A0=T(-.45,-.95,g)*T(.04,.01,x),R0=t0(t0(Ii,[.17,.135,.112],n0),[.03,.02,.014],.8*A0);O=t0(O,t0([.3*c,1,-.1],[.95*c,.4,.2],f0),E),_=.0115+.0155*f0,j=8e-4+2e-4*f0,K=.12+.14*f0,R=13,V=.35,s0=t0(s0,t0(R0,In,f0),E),L=t0(L,t0(Qt(R0,.34),Qt(In,.4),f0),E),H+=(.55+.15*f0-H)*E}let h0=r?Math.max(T(.0036,.002,b),.9*T(.005,.002,b)*T(-.009,-.013,z)):T(.0012,4e-4,b);if(l){let f0=s===4?T(-.083,-.092,e):0;_=.0075,j=7e-4,K=.16,R=9,V=.35,O=n>.055?[.35*c,-1,.1]:[.55*c,-.75,-.6],s0=t0([.075,.088,.115],[.5,.5,.5],f0),L=t0([.02,.02,.022],[.09,.095,.11],f0),H=.45}else if(s===4&&n>.02){let f0=T(-.094,-.086,e)*Q;s0=t0(s0,[.26,.28,.32],.8*f0),L=t0(L,[.05,.055,.065],.8*f0)}return{density:q?0:R,under:.3,length:_,width:j,lift:K,hang:.06*i,clump:V,flow:O,light:t0(s0,[.03,.028,.027],h0),dark:t0(L,[.012,.012,.012],h0),mean:H,deep:W,stray:.12+.14*i}}function Bi([t,e,n],o,s,c){if(c!==0&&c!==11&&!(c===10&&s===4))return null;let r=t<0?-1:1,l=s===3||s===4,a=l?Ri(Math.abs(t),e-Re[1],n-Re[2],o,s,r,c===11,c===10):Li(Math.abs(t),e,n,o,s,r),f=k0(t*16+3,e*16,n*10),i=(.5*k0(t*13+7,e*13,n*13)+.35*k0(t*34,e*34+5,n*34))*T(.012,.045,a.length);a.flow=_t(a.flow,o),a.flow=_t(a.flow.map((x,g)=>x+i*(o[(g+1)%3]*a.flow[(g+2)%3]-o[(g+2)%3]*a.flow[(g+1)%3])),o),a.lift*=1+.4*f,a.light=a.light.map(x=>Math.max(x,.001)),a.dark=a.dark.map(x=>Math.max(x,.001));let h=(3.05/(2.8+2.05*o[1]+.55*o[1]*o[1]))**.75;a.light=Qt(a.light,1.08*h*(1+.08*f));let m=T(.7,2.2,Math.log(a.light[1]/a.dark[1]));a.dark=Mc(Qt(a.dark,(.92-.42*m-.2*T(.3,.9,o[1]))*h),Qt(a.light,.75),.6*T(.03,.016,a.length)*(l?.15+.7*T(.5,1.3,a.light[1]):a.calm));let p=Qt(Mc(a.dark,a.light,a.mean),.6+.35*T(.03,.016,a.length));return a.skin=[...p,Math.log(a.light[1]/a.dark[1])],a}var Pi=`${gn}${se}${re(xc.axis(1),xc.slant,.74,.64)}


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
vec2 e = irisAt(normalize(uCamera.xyz - vWorld));
float r = length(e);
vec2 ray = e / max(r, 1e-4);
float fibres = noise3(vec3(ray * 9.0, r * 2.0)) * 0.6 + noise3(vec3(ray * 23.0, r * 5.0)) * 0.4;



vec3 iris = colour.rgb * (0.62 + 0.7 * fibres) * (1.0 - 0.8 * smoothstep(0.48, 0.64, r)) * mix(1.6, 0.16, smoothstep(-0.25, 0.5, e.y));
iris *= smoothstep(0.18, 0.235, r);
colour.rgb = mix(iris, vec3(0.018, 0.013, 0.011), smoothstep(0.61, 0.67, length(vSkin.xy)));
} else if (vMaterial == 2) {

detailed.x = noise3(vLocal * 750.0) * (1.0 - smoothstep(0.12, 0.4, length(fwidth(vLocal)) * 750.0));
relief = 0.0005;

float black = smoothstep(0.0011, -0.0004, nostril(vLocal));
float groove = exp(-vLocal.x * vLocal.x * 2.2e6) * smoothstep(0.8225, 0.8165, vLocal.y) * step(0.78, vLocal.z);
colour.rgb *= (1.0 - 0.97 * black) * (1.0 - 0.75 * groove);
surface.z = max(surface.z, black);
colour.a = mix(colour.a, 1.0, black);
} else if (vMaterial >= 7) {


colour.rgb *= mix(0.03, 1.0, smoothstep(0.685, 0.764, vLocal.z));
if (vMaterial == 8) {
colour.rgb *= mix(vec3(0.1, 0.06, 0.1), vec3(1.0), smoothstep(0.004, 0.0185, (vLocal.z - 0.736) * 0.62 - (vLocal.y - 0.797) * 0.8));
colour.rgb *= 1.0 - 0.4 * exp(-vLocal.x * vLocal.x * 3.0e5);
detailed.x = noise3(vLocal * 1400.0) * (1.0 - smoothstep(0.15, 0.5, length(fwidth(vLocal)) * 1400.0));
relief = 0.0002;
}
}
}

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

up *= 1.0 - 0.85 * eye * smoothstep(0.15, 0.45, vSkin.y);

if (vMaterial == 2) {
return irradiance(vec3(0.0, 1.0, 0.0)) / PI * (vec3(0.012, 0.0215, 0.041) * up + vec3(0.05, 0.07, 0.1) * up * f)
* smoothstep(-0.0002, 0.0014, nostril(vLocal)) + vec3(1.0, 0.98, 0.95) * (sun * 0.02 + lamp * 0.012);
}
return sky * up * mix(0.012 + 0.1 * f, 0.03 + 0.9 * f, eye) + vec3(1.0, 0.98, 0.95) * (sun * mix(0.03, 2.2, eye) + lamp * mix(0.02, 1.8, eye));
}
`;var co={skeleton:gc,feet:{fore:{sole:[.255,.36],under:-.075,flat:.8,push:.5,fold:1.1},hind:{sole:[-.29,-.18],under:.02,flat:.8,push:.6,fold:.75}},neck:2,head:3,jaw:4,tail:15,coat:(t,e=Wa)=>oe(t,Bi,e,5,Wa*No),create(t,e,n){let o=ee(t,n,Wa),s=vt(t,e,{skin:Pi,coat:!0,hair:o});return s.skeleton(gc),s.hair=o,s},dress(t,e){let n=e?.85:1;t.hair.dim(n),t.material(0,{color:[n,n,n],roughness:1}),t.material(2,{color:[.011,.015,.021],roughness:.7,metalness:.75}),t.material(10,{color:Le("#0f0c0c"),roughness:.75,metalness:.5}),t.material(11,{color:[n,n,n],roughness:1}),t.material(3,{color:Le("#b8ac99"),roughness:.6,glow:e?.15:0}),t.material(6,{color:Le("#1c1a18"),roughness:.35}),t.material(7,{color:Le("#2a1013"),roughness:.9}),t.material(8,{color:Le("#c06a80"),roughness:.9}),t.material(9,{color:[1.6*n,1.52*n,1.36*n],roughness:.5})}};var Y=1/2.24,q0=-.1,Bt=1.45,_c=.42,Oi=0,Ec=.24,zt=-5.4,vo=5.4,N0=-5.2,wt=4.4,C0=240,Mt=230,qi=1.3,Nc=3.4,Jt=Bt+.22,ko=128,zo=384,Ac=256,Fc=768,_i=1/60,$n=8,ue=.3,K0=.78,Wn=m0.length*Y,Be=Bt-Wn-.02,Ni=m0.floor*Y,L0={f:[2.05,.05],w:[1.86,-.42],g:[1.9,1.16],c:[2.12,.42]},Ko=Bt+.1,he=[Bt+.2,K0],Ui={w:.035,g:-.02},Hi={w:{out:[L0.w,[1.79,-.1],[1.78,.35],he],home:[he,[1.82,.5],[1.92,0],L0.w]},g:{out:[L0.g,he],home:[he,[1.82,.92],L0.g]}},uo={w:na(co.skeleton,co.feet),g:na(kt.skeleton,kt.feet)},Ho={f:Y,w:Y,g:Y,c:.42/.36*Y},Qa={f:1.87*Y,w:.98*Y,g:.98*Y,c:.4*Y},Gi={f:"farmer",w:"wolf",g:"goat",c:"cabbage"},kc={w:.64,g:.5},Pn={w:.66,g:.64},zc=1.25,Wi=.65,Ki=.5,On=1.3,Uc=2.8,Tc=3*Math.PI/Uc,Cc=1.2,Sc=1.1,Dc=.25,Ji={hop:.17,row:.26},$i=2,Fo={every:1.22,after:{f:.02,w:.16,g:.4},lasts:2.7},ji=.5,Vi=1.5,Yi=2,Ic=.55,Pe=.92,Lc=.918,Oe=.09,Kn=.43,Jn=.4,Ka=[Pe,Oe,Kn,Jn],Xi=[[8,9,12],[10,11,13]].map(t=>({bones:t,joints:t.map(e=>so.skeleton.find(([n])=>n===e)[2])})),Qi=E0.high+.1,qn=[.32,.66],Ja=[so.skeleton[0][2],so.skeleton[1][2],so.arm.shoulder],Rc=.07,$a=.41*Y,_n={at:[.18,.066,.02],fingers:[-.16,-.24,.95],out:[.8,-.6,0],elbow:[1,-1,-.4]},Zi={at:[.089,1.632,.004],fingers:[-.08,.62,-.78],out:[1,0,.1],elbow:[.65,-.4,.8]},Bc={at:m0.length*.973,high:m0.sheer+m0.rise+.022},t2=[E0.seat,-E0.seat].map(t=>({x:t*Y,wide:.11,high:E0.high})),Nn={y:m0.floor+E0.high+.028,z:[.25,.306]},mo=.3,Un={middle:.13,wide:.49},Pc={clear:.13,dip:.145},Hn={catch:[.3,-1,-.25],finish:[1,-.6,-.6],lift:[1,-.4,-.3]},Go=2*Math.PI,o2=9500,e2=480,ja=900,Va=30,n2=.8,Oc=[[-.95,-1.15,.13,.4,0],[-.62,-.92,.1,2.1,1],[-1.05,-.62,.085,4,0],[.82,-1.62,.12,1.2,0],[1.02,-1.3,.09,5.1,1],[.6,-1.95,.08,3.3,0],[-.4,-2.2,.1,.9,1],[-.85,-2.5,.08,2.6,0]];function Za(t){let e=t;return()=>(e=e*16807%2147483647,(e-1)/2147483646)}var ts=(t,e,n)=>{let o=Math.min(1,Math.max(0,(n-t)/(e-t)));return o*o*(3-2*o)};function Gn(t,e){let n=Math.imul(t,374761393)+Math.imul(e,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function Wo(t,e){let n=Math.floor(t),o=Math.floor(e),s=t-n,c=e-o,r=s*s*(3-2*s),l=c*c*(3-2*c),a=Gn(n,o),f=Gn(n+1,o),i=Gn(n,o+1),h=Gn(n+1,o+1);return a+(f-a)*r+(i-a)*l+(a-f-i+h)*r*l}var qe=t=>.09*Math.sin(.62*t-.48)+.035*Math.sin(1.7*t+1.1);function Rt(t,e){let n=Math.abs(t-qe(e)),o=Math.max(0,1-(n/Bt)**2),s=ts(Bt,Bt+Ec,n),c=.026*(Wo(t*3.1,e*3.1)-.5)+.012*(Wo(t*9.3+4,e*9.3)-.5),r=.04*(Wo(t*.9+7,e*.9)-.5)+.014*(Wo(t*3.7,e*3.7+3)-.5),l=.07*ts(Bt+Ec,Bt+2.6,n);return q0-_c*o**1.15+c*o+(Oi-q0)*s+(r+l)*s}var po=new Float32Array((C0+1)*(Mt+1));for(let t=0;t<=Mt;t++)for(let e=0;e<=C0;e++)po[t*(C0+1)+e]=Rt(zt+(vo-zt)*e/C0,N0+(wt-N0)*t/Mt);function Ut(t,e){let n=Math.min(C0-1e-4,Math.max(0,(t-zt)/(vo-zt)*C0)),o=Math.min(Mt-1e-4,Math.max(0,(e-N0)/(wt-N0)*Mt)),s=Math.floor(n),c=Math.floor(o),r=n-s,l=o-c,a=c*(C0+1)+s;return(po[a]*(1-r)+po[a+1]*r)*(1-l)+(po[a+C0+1]*(1-r)+po[a+C0+2]*r)*l}function a2(){let t=new Float32Array((C0+1)*(Mt+1)*3),e=new Float32Array((C0+1)*(Mt+1)*3),n=new Uint16Array(C0*Mt*6),o=(vo-zt)/C0,s=(wt-N0)/Mt,c=(l,a)=>po[Math.min(Mt,Math.max(0,a))*(C0+1)+Math.min(C0,Math.max(0,l))];for(let l=0;l<=Mt;l++)for(let a=0;a<=C0;a++){let f=l*(C0+1)+a,i=-(c(a+1,l)-c(a-1,l))/(2*o),h=-(c(a,l+1)-c(a,l-1))/(2*s),m=Math.hypot(i,1,h);t[f*3]=zt+o*a,t[f*3+1]=po[f],t[f*3+2]=N0+s*l,e[f*3]=i/m,e[f*3+1]=1/m,e[f*3+2]=h/m}let r=0;for(let l=0;l<Mt;l++)for(let a=0;a<C0;a++){let f=l*(C0+1)+a;n.set([f,f+C0+1,f+1,f+1,f+C0+1,f+C0+2],r),r+=6}return{positions:t,normals:e,indices:n,extra:null}}function Ya(t,e){let n=[],o=[],s=[];for(let c=0;c<=e;c++)for(let r=0;r<=t;r++)n.push(2*r/t-1,0,2*c/e-1),o.push(0,1,0);for(let c=0;c<e;c++)for(let r=0;r<t;r++){let l=c*(t+1)+r;s.push(l,l+t+1,l+1,l+1,l+t+1,l+t+2)}return{positions:new Float32Array(n),normals:new Float32Array(o),indices:n.length/3>65535?new Uint32Array(s):new Uint16Array(s),extra:null}}function os(t,e,n,o,s,c){let r=s-n,l=c-o,a=Math.max(0,Math.min(1,((t-n)*r+(e-o)*l)/(r*r+l*l)));return Math.hypot(t-n-a*r,e-o-a*l)}function Xa(t,e,n){let o=Math.sign(t)||1,s=o*Ko;return J0.every(c=>Math.hypot(t-o*L0[c][0],e-L0[c][1])>n&&os(t,e,o*L0[c][0],L0[c][1],s,K0)>n*.8)&&os(t,e,o*L0.f[0],L0.f[1],o*L0.c[0],L0.c[1])>n*.8&&!(Math.abs(e-K0)<.6&&Math.abs(t)<Ko+.25)}function s2(t,e){let n=Math.sign(t)||1,o=J0.reduce((s,c)=>Math.min(s,Math.hypot(t-n*L0[c][0],e-L0[c][1]),.08+1.3*os(t,e,n*L0[c][0],L0[c][1],n*Ko,K0)),Math.hypot(t-n*Ko,e-K0));return Math.max(0,Math.min(1,1.25-o/.2))}var To=(function(){let e=Za(7),n=[],o=[],s=[],c=[],r=(a,f,i)=>qe(f)+a*(Bt+i);for(let a of[-1,1]){for(let f=0,i=0;f<9&&i<600;i++){let h=-2.6+e()*4.6,m=r(a,h,-.06+e()*.14);if(Xa(m,h,.24)){let p=.025+e()*.045;n.push([m,Ut(m,h)+p*.25,h,p*1.3,p*.8,p,e()*6.3,1]);for(let x=0;x<2;x++){let g=.012+e()*.02,E=m+a*(e()-.4)*.12,F=h+(e()-.5)*.2;n.push([E,Ut(E,F)+g*.3,F,g*1.3,g*.75,g,e()*6.3,1])}f+=1}}for(let f=0,i=0;f<6&&i<600;i++){let h=a*(Bt+.45+e()*1.6),m=-2.2+e()*3.9;if(Xa(h,m,.32)){let p=.025+e()*.03;n.push([h,Ut(h,m)-p*.25,m,p*1.3,p*.6,p,e()*6.3,0]),f+=1}}[-2.1,-1.35,-.45,1.75,2.2].forEach(f=>{for(let i=0;i<4;i++){let h=f+(e()-.5)*.22,m=r(a,h,-.02+e()*.09);o.push([m,Ut(m,h),h,.2+e()*.12,.02+e()*.035,(a<0?1:-1)*Math.PI/2+(e()-.5)*.9])}}),s.push([a*3.2,Ut(a*3.2,-1.2),-1.2,.3],[a*2.15,Ut(a*2.15,-2.05),-2.05,.24],[a*3.15,Ut(a*3.15,1.35),1.35,.27]);for(let f=0,i=0;f<12&&i<900;i++){let[h,m]=[a*(Bt+.45+e()*1.9),-2.4+e()*4.4],p=e()<.45?1:0;if(Xa(h,m,.16)&&!s.some(([x,,g,E])=>Math.hypot(h-x,m-g)<E*1.7)){for(let x=0,g=4+Math.floor(e()*8);x<g;x++){let[E,F]=[e()*Go,.2*e()**.7],[I,O]=[h+Math.sin(E)*F,m+Math.cos(E)*F];c.push([I,Ut(I,O),O,.045+e()*.03,p])}f+=1}}}let l=[[-3.4,-2.1,2.9,.08,.5],[-1.95,-3.1,2,.06,2.1],[-4.2,-.3,2.5,.1,4.4],[3.05,-2.2,3.1,.07,3.2],[4.1,-.6,2.5,.09,1.3],[2,-3.3,1.9,.05,5.2]].map(([a,f,i,h,m])=>[a,Ut(a,f),f,i,h,m,1-ts(0,Nc,f-N0)]);return{stones:n,cattails:o,bushes:s,flowers:c,grove:l}})();function Y3(t){let e=t<520;return{target:[0,.08,.3],points:[[-2.24,q0,-.7],[2.24,q0,-.7],[-2.24,q0,1.42],[2.24,q0,1.42],[-L0.f[0],Qa.f+.3,L0.f[1]],[L0.f[0],Qa.f+.3,L0.f[1]]],margin:e?.86:.95,azimuth:0,elevation:e?.72:.56,minElevation:.2,sway:e?.05:.1,period:34,nearest:.3,farthest:1.12,roam:{x:[-2.35,2.35],y:[.08,.72],z:[-1.4,1.5]}}}var r0=t=>t.toFixed(5),ns=`vec2(${r0(2*Jt/ko)}, ${r0((wt-N0)/zo)})`,es=8,Hc=`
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
`,Gc=`
uniform sampler2D uWaves;
uniform vec2 uTexel;
uniform float uTime;
${Hc}
vec2 slopeOf(vec2 p) {
vec2 uv = waterUv(p);
return vec2(texture(uWaves, uv + vec2(uTexel.x, 0.0)).r - texture(uWaves, uv - vec2(uTexel.x, 0.0)).r,
texture(uWaves, uv + vec2(0.0, uTexel.y)).r - texture(uWaves, uv - vec2(0.0, uTexel.y)).r) * ${r0(ue)} / (2.0 * ${ns}) + fineWaves(p, uTime, 1.0);
}
`,as=`
float hash(vec2 p) {
return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float noise(vec2 p) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = f * f * (3.0 - 2.0 * f);
return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
`,xo=`
uniform sampler2D uGround;
float ground(vec2 p) {
vec2 uv = (p - vec2(${r0(zt)}, ${r0(N0)})) / vec2(${r0(vo-zt)}, ${r0(wt-N0)});
uv = (uv * vec2(${C0}.0, ${Mt}.0) + 0.5) / vec2(${C0+1}.0, ${Mt+1}.0);
return texture(uGround, uv).r;
}
float sheltered(vec2 p) {
return texture(uGround, (p - vec2(${r0(zt)}, ${r0(N0)})) / vec2(${r0(vo-zt)}, ${r0(wt-N0)})).g;
}
vec2 waterUv(vec2 p) {
return vec2((p.x + ${r0(Jt)}) / ${r0(2*Jt)}, (p.y - ${r0(N0)}) / ${r0(wt-N0)});
}
float edgeFade(vec2 p) {
float d = min(min(p.x - ${r0(zt)}, ${r0(vo)} - p.x), ${r0(wt)} - p.y);
return smoothstep(0.0, ${r0(qi)}, d) * smoothstep(0.0, ${r0(Nc)}, p.y - ${r0(N0)});
}
`,Wc=`
float meadowSun(vec3 world, vec3 n) {
vec2 c = abs((uLightViewProj * vec4(world, 1.0)).xy);
float shade = smoothstep(0.62, 0.95, sheltered(world.xz + uLightDir.xz * 1.5));
return mix(shadowAt(world, n), shade, smoothstep(0.8, 0.98, max(c.x, c.y)));
}
`,r2=`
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
`,c2=`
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
`,l2=`
in vec3 vWorld;
in vec3 vNormal;
uniform vec3 uSoil;
uniform vec3 uMud;
uniform vec3 uSand;
uniform vec3 uStone;
uniform vec4 uWorn[12];
${as}${cc}
${xo}${Wc}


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
float above = vWorld.y - ${r0(q0)};
float pixel = max(length(dFdx(p)), length(dFdy(p)));
float crumbs = noise(p * 24.0) * 0.3 + noise(p * 67.0) * 0.4 + mix(noise(p * 151.0), 0.5, smoothstep(0.2, 0.6, pixel * 151.0)) * 0.3;
float ragged = 0.03 * (noise(p * 7.0) - 0.5) + 0.03 * (noise(p * 23.0) - 0.5);
Turf grass = turf(p, sward(p));

float bare = smoothstep(0.2, 0.6, 1.0 - smoothly.y);
for (int i = 0; i < 12; i++) {
vec4 w = uWorn[i];
bare = max(bare, w.w * (1.0 - smoothstep(w.z * 0.35, w.z, length(p - w.xy))));
}
bare = max(bare, 1.0 - smoothstep(0.02, 0.085, above + ragged));
float grown = smoothstep(-0.14, 0.14, grass.light * 0.75 + 0.12 - 1.1 * bare + 0.25 * (crumbs - 0.5));

float beach = 1.0 - smoothstep(0.015, 0.05, above + 0.7 * ragged);
vec3 earth = mix(mix(uSoil, uMud, 0.35 + 0.4 * noise(p * 5.0)), uSand * vec3(0.8, 0.77, 0.72), beach) * (0.5 + 0.85 * crumbs);
vec3 n = smoothly;
if (above < 0.14 && grown < 0.99) {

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
writeFading(shade(m, vWorld, n, v, meadowSun(vWorld, smoothly)), edgeFade(p), 1.0);
}
`,i2=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aBlade;
layout(location = 4) in vec4 aVary;
uniform float uTime;
uniform float uWind;
uniform float uLean;
${xo}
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
`,f2=`
in vec3 vWorld;
in vec3 vNormal;
in float vHeight;
flat in float vShade;
uniform vec3 uBase;
uniform vec3 uTip;
uniform vec3 uDry;
${xo}${Wc}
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

color += m.albedo * max(dot(-v, uLightDir.xyz), 0.0) * vHeight * 0.35 * uLightColor.rgb * uLightDir.w * shadow;
writeFading(color, edgeFade(vWorld.xz), 1.0);
}
`,h2=`${ct}
uniform sampler2D uState;
uniform vec2 uTexel;
uniform float uFlow;
uniform vec4 uSource[${$n}];
${xo}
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
for (int i = 0; i < ${$n}; i++) {
vec4 s = uSource[i];
if (s.w != 0.0) {
vec2 delta = (vUv - s.xy) / uTexel;
float spot = exp(-dot(delta, delta) / (s.z * s.z));
next += s.w * spot;
foam += abs(s.w) * 55.0 * spot;
}
}
vec2 world = vec2(mix(${r0(-Jt)}, ${r0(Jt)}, vUv.x), mix(${r0(N0)}, ${r0(wt)}, vUv.y));
float wet = 1.0 - step(${r0(q0-.003)}, ground(world));
outColor = vec4(next * wet, now.r * wet, min(foam, 1.0) * wet, 1.0);
}
`,u2=`
layout(location = 0) in vec3 aPosition;
${xo}
${Gc}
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
vec3 p = vec3(mix(${r0(-Jt)}, ${r0(Jt)}, uv.x), ${r0(q0)}, mix(${r0(N0)}, ${r0(wt)}, uv.y));
float h = texture(uWaves, uv).r * ${r0(ue)};
vec2 slope = slopeOf(p.xz);
vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y));
vec3 light = -uLightDir.xyz;
vBefore = bed(p, refract(light, vec3(0.0, 1.0, 0.0), 0.75));
vAfter = bed(p + vec3(0.0, h, 0.0), refract(light, n, 0.75));
gl_Position = vec4(waterUv(vAfter.xz) * 2.0 - 1.0, 0.0, 1.0);
}
`,m2=`
in vec3 vBefore;
in vec3 vAfter;
out vec4 outColor;
void main() {
float before = length(dFdx(vBefore)) * length(dFdy(vBefore));
float after = length(dFdx(vAfter)) * length(dFdy(vAfter));
outColor = vec4(clamp(before / max(after, 1e-12), 0.0, ${es.toFixed(1)}) / ${es.toFixed(1)}, 0.0, 0.0, 1.0);
}
`,d2=`
layout(location = 0) in vec3 aPosition;
uniform sampler2D uWaves;
uniform float uHasWaves;
out vec3 vWorld;
out vec2 vUv;
void main() {
vec2 uv = aPosition.xz * 0.5 + 0.5;
vec3 world = vec3(mix(${r0(-Jt)}, ${r0(Jt)}, uv.x), ${r0(q0)}, mix(${r0(N0)}, ${r0(wt)}, uv.y));
world.y += texture(uWaves, uv).r * ${r0(ue)} * uHasWaves;
vWorld = world;
vUv = uv;
gl_Position = uViewProj * vec4(world, 1.0);
}
`,p2=`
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
${as}
${xo}
${Hc}
vec3 sky(vec3 r) {
vec3 radiance = vec3(0.0);
for (int i = 0; i < 5; i++) {
radiance += sgFiltered(uEnv[2 * i], uEnv[2 * i + 1].rgb, r, 400.0);
}
return radiance;
}


float march(vec3 p, vec3 r) {
float t = max(p.y - ground(p.xz), 0.0) / max(-r.y, 0.15);
for (int i = 0; i < 4; i++) {
vec3 q = p + r * t;
t = max(t - (q.y - ground(q.xz)) / max(-r.y, 0.15), 0.0);
}
return t;
}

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
vec2 slope = vec2(r - l, u - d) * ${r0(ue)} / (2.0 * ${ns});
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


vec3 first = refract(-normalize(uFirst - vWorld), n, 0.75);
float travel = march(vWorld, first) * max(-first.y, 0.15) / max(-ray.y, 0.15);
vec3 bedPoint = vWorld + ray * travel;
float depth = max(${r0(q0)} - bedPoint.y, 0.0);
float caustic = uWater.z > 0.5 ? texture(uCaustics, waterUv(bedPoint.xz)).r * ${es.toFixed(1)} : 1.0;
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
writeFading(mix(color, uFoam * lit, foam), edgeFade(p), 1.0);
}
`,v2=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aTag;
layout(location = 3) in vec4 aPad;
layout(location = 4) in float aFlower;
uniform sampler2D uWaves;
uniform float uHasWaves;
uniform vec2 uTexel;
uniform float uTime;
${xo}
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
* ${r0(ue)} / (2.0 * ${ns}) * uHasWaves;
vec3 n = vec3(c * aNormal.x + s * aNormal.z, aNormal.y, -s * aNormal.x + c * aNormal.z);
p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
p.y += dot(slope, p.xz);
n = normalize(n - vec3(slope.x, 0.0, slope.y) * n.y);
vec3 world = vec3(aPad.x, ${r0(q0)} + h * ${r0(ue)} + 0.006, aPad.y) + p;
vWorld = world;
vNormal = n;
vLocal = aPosition.xz;
vPart = int(aTag.x + 0.5);
gl_Position = uViewProj * vec4(world, 1.0);
}
`,x2=`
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
`,g2=`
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

float away = length(centre - uCamera.xyz);
vGlow = mix(0.8, 0.15 + 0.85 * pow(max(0.0, sin(uTime * (1.1 + aFly.w * 0.8) + aFly.w * 40.0)), 4.0), uBlink) * smoothstep(0.12, 0.45, away);
vCorner = aPosition.xz;
gl_Position = uViewProj * vec4(centre + (right * aPosition.x + up * aPosition.z) * uSize * min(1.0, away / 2.2), 1.0);
}
`,M2=`
in vec2 vCorner;
in float vGlow;
uniform vec4 uColor;
void main() {
float a = exp(-dot(vCorner, vCorner) * 5.0) * vGlow;
if (a < 0.01) {
discard;
}
writeBare(uColor.rgb * a, a * uColor.a);
}
`,w2=`
float density(vec3 p, float beyond) {
float high = max(p.y - ${r0(q0)}, 0.0);
float edge = min(min(p.x - ${r0(zt)}, ${r0(vo)} - p.x), min(p.z - ${r0(N0)}, ${r0(wt)} - p.z));
float there = (1.0 - smoothstep(1.2, 4.0, edge)) * smoothstep(-0.2, 1.4, beyond);
float wisps = puffs(p * vec3(0.16, 0.3, 0.16) + uDrift) * 0.62 + puffs(p * vec3(0.43, 0.8, 0.43) - uDrift * 1.7) * 0.38;
return there * (0.05 * exp(-0.4 * high) + 0.2 * exp(-1.6 * high) * (0.35 + 1.1 * smoothstep(0.36, 0.7, wisps)));
}
`,qc={ahead:0,prowl:0,lunge:0,jaws:0,shake:0,sniff:0,notice:0,graze:0,low:0,gape:0,tug:0,chew:0,startle:0,away:1,buckle:0,fall:0,slump:0,aside:0,sunk:0,grief:0,aim:0,reach:0,height:0};function y2(){let t=[-1,0,0,1,0,0,-.8,.34,0,.8,.34,0,-.52,.68,0,.52,.68,0,0,1,0],e=t.map((o,s)=>s%3===2?1:0),n=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6];return{positions:new Float32Array(t),normals:new Float32Array(e),indices:new Uint16Array(n),extra:null}}var H0=t=>t*t*(3-2*t),b2=t=>t*t*t*(t*(t*6-15)+10),_0=t=>Math.min(1,Math.max(0,t));async function X3(){let t=await Promise.all([Ds,Ss,Ts,Cs].map(pc));return vc((function*(){let n=yield*Ie(t[0]),o=yield*Ie(t[1]),s=yield*Ie(t[2]),c=yield*Ie(t[3]);return{w:[n,yield*co.coat(n,36e3)],g:[o,yield*kt.coat(o,36e3)],c:[s],farmer:[c,yield*so.coat(c)],plants:yield*Xr(),banks:yield*Sn.meshes(To)}})())}function E2(t,e,n){let{gl:o}=t,s={w:co.create(t,...n.w),g:kt.create(t,...n.g),c:rn.create(t,...n.c)},c=so.create(t,...n.farmer),r=oc(t,{water:`${xo}${Gc}`,samplers:{uWaves:4,uGround:8},set:ws,grid:Ya(256,64),scale:Y}),l=vt(t,ya.mesh(),{skin:tc(q0,Y),samplers:{uGlimmer:Tn},bind:()=>r.bind()}),a=vt(t,ya.lid(),{mask:!0}),f=ao.mesh(),i=[0,1,2,3].map(()=>vt(t,f)),h=vt(t,ba.mesh()),m=Sn.create(t,n.banks,q0),p=Qr(t,{trees:To.grove,bushes:To.bushes},n.plants),x=new Float32Array(po.length*2);po.forEach((d,v)=>{x[v*2]=d,x[v*2+1]=p.shelter(zt+(vo-zt)*(v%(C0+1))/C0,N0+(wt-N0)*Math.floor(v/(C0+1))/Mt)});let g=[...Object.values(s),c,l,a,...i,h,...m,p];t.mist=As(t,{within:[[zt,q0,N0],[vo,2.7,wt]],from:-.2,beyond:4,cast:()=>p.draw("shadow",.16),air:w2});let E=t.text.batch(56),F={world:!1,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:.2},I=Object.fromEntries([...J0,"ink"].map(d=>[d,new Float32Array(3)])),O=new Float32Array(4),C=new Float32Array($n*4),P=new Float32Array(48),z=new Float32Array(ja*8),D=new Float32Array(Oc.flat()),N=new Float32Array(Va*4),k=Za(23),b=Object.fromEntries(J0.map(d=>[d,{x:0,y:0,z:0,yaw:0,calm:1,walk:0,sit:0,bend:0,holding:!1,carried:!1,stoop:null,lift:0,back:0,aboard:!1,hops:!1,leap:null,stood:[0,0],foot:null,cheer:null,...qc}])),y={f:!1,w:!1,g:!1,c:!1,boat:!1},A={start:-10,x:0,z:0,heading:0,splashed:!0},q={x:1e9,z:1e9},_={},j=e&&e.palette||{},K=e&&e.state||0,R=null,V=[],W=null,s0=!1,L=null,H=null,J=lt(K,"f")?Be:-Be,Q=q0,d0=0,i0=0,h0=0,f0=-10,n0=0,A0=0,R0=3,Tt=0,B0=null,w0=null,tt=null,ot=!0;t.floor.height=q0-_c-.6,t.floor.footprint=[0,0,.01,.01],t.floor.contact=0,t.floor.reach=.01,t.floor.pool=.01,t.floor.shadowReach=.01,t.bounds.center=[0,.2,-.3],t.bounds.radius=3.7,t.reflection={height:q0};let j0=(function(){let v=Za(11),u=[[],[]],M=(B,S,G,Z,e0,c0=v()*Go,M0=0)=>{u[Math.abs(B-qe(S))<Bt+.36?0:1].push(B,S,G,c0,v(),Z,e0,M0)},w=0;for(;w<o2;){let B=(v()-.5)*8.6,S=-4.4+v()*7,G=Rt(B,S)-q0,Z=s2(B,S),e0=_0(1.4*Wo(B*1.3+4,S*1.3)+.7*Wo(B*4.2,S*4.2)-.55);G<.01+.08*Wo(B*7,S*7)||v()<.45*Z+(G<.09?.35:0)+(S<-2.6?.4:0)||(M(B,S,(.03+.034*e0+.008*v())*(1-.68*Z),.012+.022*v(),.45+.6*v()),w+=1)}J0.forEach(B=>[-1,1].forEach(S=>{for(let G=0;G<90;G++){let[Z,e0]=[v()*Go,.21*Math.sqrt(v())];M(S*L0[B][0]+Math.sin(Z)*e0,L0[B][1]+Math.cos(Z)*e0,.015+.011*v()+.04*e0,.014,.35+.5*v())}}));let U=[...To.grove,...To.grove,...To.grove,...To.bushes];for(let B=0;B<e2;B++){let[S,,G,Z]=U[B%U.length],e0=v()*Go,c0=v()**2,M0=Z*(B%U.length<3*To.grove.length?.064+.06*c0:.75+.5*c0);M(S+Math.sin(e0)*M0,G+Math.cos(e0)*M0,.06+(.08-.05*c0)*v(),.012,.5)}for(w=0;w<ja;){let B=v()<.5?-1:1,S=-2.8+v()*5.4,G=qe(S)+B*(Bt-.05+v()**1.5*.17);if(Math.abs(S-K0)<.62)continue;let Z=w*8;z[Z]=G,z[Z+1]=S,z[Z+2]=.1+v()*.15,z[Z+3]=v()*Math.PI,z[Z+4]=v(),z[Z+5]=v(),z[Z+6]=(B<0?1:-1)*Math.PI/2+(v()-.5)*1.3,z[Z+7]=.0028+v()*.0025,w+=1}for(let B=0;B<Va;B++)N[B*4]=(v()-.5)*5.6,N[B*4+1]=-2+v()*3.6,N[B*4+2]=.12+v()*.45,N[B*4+3]=v();return u.map(B=>new Float32Array(B))})(),et=lc(t,{land:`${as}${xo}${r2}`,tufts:j0});[...J0.flatMap(d=>[-1,1].map(v=>[v*L0[d][0],L0[d][1],.17,.25])),[-Ko-.05,K0,.26,.6],[Ko+.05,K0,.26,.6]].forEach((d,v)=>P.set(d,v*4));let ut=(d,v)=>j[d]||v,p0=d=>eo(d,[]),Pt=(d,v,u)=>d.map((M,w)=>M+(v[w]-M)*u);function Co(){let{colors:d,dark:v}=t,u=U=>p0(U).map((B,S)=>B*(v?[.36,.52,.62][S]:1));_.soil=p0(v?"#3a2b20":"#7a5c3e"),_.mud=p0(v?"#251c15":"#4d3b2b"),_.sand=p0(v?"#5f513d":"#c2a87c"),_.stone=p0(v?"#55524e":"#8e8a84"),_.weed=p0(v?"#16261a":"#3e5a2e"),_.reedBase=u("#3f5426"),_.reedTip=u("#97a35c"),_.reedDry=u("#c9b46a"),_.scatter=p0(v?"#0d2b2c":"#2f6058"),_.absorb=[1.55,.62,.72],_.foam=v?[.5,.56,.62]:[.95,.97,1],_.pad=v?[.0351,.1584,.0414]:[.0671,.239,.0328],_.petal=p0(v?"#f1dbe6":"#fff0f5").map(U=>U*(v?.8:1)),_.heart=p0("#f3c63c"),_.red=p0(d.red),_.warm=p0(d.yellow),_.ink=p0(v?d.text:d.ink),_.item=Object.fromEntries(J0.map(U=>[U,p0(ut(U,"#888888"))])),co.dress(s.w,v),kt.dress(s.g,v,s0),rn.dress(s.c,v),so.dress(c,v,Pt([.42,.08,.02],_.item.f,.35)),l.material(0,{color:p0(ut("boat",v?"#d98a12":"#9a4a12")),roughness:.42,detail:[1,14,5e-4,0]}),l.material(1,{color:p0(v?"#8a613d":"#b58552"),roughness:.75,detail:[1,14,5e-4,0]}),l.material(2,{color:p0(v?"#7a5636":"#a87a4b"),roughness:.8,detail:[1,9,6e-4,1]}),l.material(3,{color:p0("#4a3222"),roughness:.55,detail:[1,30,4e-4,2]}),l.material(4,{color:p0("#3a3a3c"),roughness:.35,metalness:1}),l.material(5,{color:p0("#4a3222"),roughness:.55,detail:[1,30,4e-4,3]}),l.material(6,{color:p0(v?"#8a613d":"#b58552"),roughness:.7,detail:[1,14,5e-4,4]}),i.forEach(U=>{U.material(0,{color:p0(v?"#a98458":"#cfa877"),roughness:.6,detail:[1,24,4e-4,4]}),U.material(1,{color:p0("#3b2a1d"),roughness:.5,detail:[2,40,8e-4,0]})}),h.material(0,{color:p0("#4b6a5c"),roughness:.3,metalness:.3}),h.material(1,{color:p0("#e3e8e6"),roughness:.22,metalness:.6}),h.material(2,{color:p0("#d27a40"),roughness:.5,translucency:.5}),h.material(3,{color:p0("#101012"),roughness:.1}),m.forEach(U=>Sn.dress(U,v)),p.dress(v),et.dress(v);let M=v?[.05,.08,.16]:[0,0,0];g.forEach(U=>U.rim.set(M)),s.c.rim.fill(0),je(v?d.surface:d.surface2,F.halo),F.halo[3]=.92,J0.forEach(U=>je(ut(U,"#888888"),I[U])),je(v?d.text:d.ink,I.ink),t.fog=v?.02:0;let w=t.studio.backdrop;t.mist.sun.set(v?[.36,.46,.66]:w.map(U=>U*.5)),t.mist.sky.set(v?[.045,.055,.09]:w.map((U,B)=>U*[.53,.55,.57][B])),t.mist.thick=v?1:.3,ot=!0}function Kc(){((v,u,M)=>M.forEach((w,U)=>{let[B,S,G,Z,e0,c0]=u[w];v.joint(U+1,B,S,G,Z,e0,c0,0)}))(h,ba.joints,["tail"])}let $t=(d,v)=>[v*L0[d][0],L0[d][1]],Ct=d=>d<0?1.2:-1.2,_e=()=>Q+Ni,V0=d=>d*Math.PI/2,me=d=>d-Go*Math.round(d/Go);function Ne(d){if(!R)return(lt(K,"f")?1:-1)*Be;let v=_0((d-R.rowStart)/(R.rowEnd-R.rowStart)),u=.016*Math.sin(Math.PI*v)*Math.sin(Tc*(d-R.rowStart));return R.from*Be+(R.to-R.from)*Be*_0(H0(v)+u)}function ss(d,v,u){let M=d,w=-d,U=v.find($=>$!=="f")||null,B=U&&U!=="c"?U:null,S=U==="c",G={},Z={},e0={},c0=[],M0=[],l0=$=>({ground:$}),o0=$=>({boat:$}),z0=$=>l0([$*Ko,K0]),P0=$=>l0([$*he[0],he[1]]),U0=($,X)=>Math.atan2(X[0]-$[0],X[1]-$[1]),x0=($,X,a0,g0={})=>{let I0=Z[$]||0,b0={t0:I0,t1:I0+a0,kind:X,faced:e0[$]??Ct(M),...g0};return(G[$]=G[$]||[]).push(b0),Z[$]=b0.t1,e0[$]=b0.yaw??V0(-M),b0},Y0=($,X,{face:a0,holding:g0=!1}={})=>{let[I0,b0]=[$,X].map(Ht=>Ht.ground||[Ht.boat*Y,K0]),dt=a0??U0(I0,b0);return{way:js({from:I0,to:b0,faces:[e0.f??Ct(M),dt],unit:Y,floor:$.ground?Ut:()=>0,hurdles:$.ground?[]:t2}),aboard:!$.ground,yaw:dt,holding:g0}},S0=($,X,a0)=>{let g0=Y0($,X,a0);x0("f","walk",g0.way.lasts,g0)},yt=($,X,a0)=>{let g0=[$,X].map(b0=>{let{y:dt,pitch:Ht}=b0.ground?ha({x:b0.ground[0],z:b0.ground[1],yaw:V0(-M)},Ut,Y).feet[0]:{y:Oe,pitch:0};return{high:dt-Oe,slope:Ht}}),I0=x0("f","step",zc,{from:$,to:X,holding:a0,levels:g0});c0.push(I0.t0+.5*zc)},mt=($,X,a0,g0,I0)=>{let b0=Z[$]||0,dt=Xe(Hi[$][a0].map(([oo,de])=>[X*oo,de]),{speed:kc[$],from:g0,to:I0}),Ht=x0($,"roam",dt.lasts+Qe*Pn[$],{way:dt,yaw:I0});return M0.push({begin:b0,end:a0==="out"?Ht.t1:1/0,period:Pn[$],first:Ze(b0,b0+dt.lasts,Pn[$]),at:oo=>dt.at(oo-b0),unit:Y}),Ht},bt=($,X,a0,g0,I0)=>{let[b0,dt,,Ht]=Yo[X].times,oo=x0($,"leap",sa(Yo[X]),{how:X,from:a0,to:g0,stands:I0});return c0.push(X==="out"?oo.t0+b0+dt/2:oo.t1-Ht),oo},to=($,X)=>{let a0=Math.hypot(X[0]-$[0],X[1]-$[1])||1;return[$[0]+(X[0]-$[0])/a0*$a,$[1]+(X[1]-$[1])/a0*$a]},D0=M*E0.seat,F0=M*(E0.seat+qn[0]),X0=M*($a/Y-E0.cabbage);if(u){let{hop:$,row:X}=Ji;return v.forEach(a0=>{let g0=a0==="f"?D0:a0==="c"?-M*E0.cabbage:-M*E0.cargo,I0=V0(a0==="f"?M:-M);x0(a0,"hop",$,{from:l0($t(a0,M)),to:o0(g0),yaw:I0}),x0(a0,"ride",X,{at:o0(g0),yaw:I0,seated:a0==="f"}),x0(a0,"hop",$,{from:o0(g0),to:l0($t(a0,w)),yaw:Ct(w)})}),{plan:G,rowStart:$,rowEnd:$+X,putOut:$,ship:$,arrives:2*$+X,end:2*$+X,landings:[$,$+X],roams:M0,from:d}}let Q0=$t("f",M);if(B){let $=mt(B,M,"out",Ct(M),V0(-M)),[X,a0]=P0(M).ground,g0=o0(M*Ui[B]),I0=bt(B,"in",P0(M),g0,Ue(B,{x:X,z:a0,yaw:V0(-M)},Rt(X,a0),M0[0],$.t1));bt(B,"over",g0,o0(-M*E0.cargo));let b0=I0.t1+.65-Y0(l0(Q0),z0(M),{face:V0(-M)}).way.lasts;b0>0&&x0("f","wait",b0,{at:l0(Q0),yaw:Ct(M)})}else if(S){let $=$t("c",M),X=to($,Q0);S0(l0(Q0),l0(X)),x0("f","bend",On,{at:l0(X),yaw:U0(X,$),act:"lift",spot:l0($)}),Q0=X}S0(l0(Q0),z0(M),{holding:S,face:V0(-M)}),yt(z0(M),o0(M*E0.near),S),S?(S0(o0(M*E0.near),o0(X0),{holding:S}),x0("f","bend",On,{at:o0(X0),yaw:V0(-M),act:"set",spot:o0(-M*E0.cabbage)}),S0(o0(X0),o0(F0))):S0(o0(M*E0.near),o0(F0),{face:V0(M)}),x0("f","sit",Wi,{from:o0(F0),to:o0(D0),yaw:V0(M)});let jt=Z.f+Cc-Dc,nt=jt+Uc,at=nt+.05;if(x0("f","ride",nt+Sc-Dc-Z.f,{at:o0(D0),yaw:V0(M),seated:!0}),B){x0(B,"ride",at-Z[B],{at:o0(-M*E0.cargo),yaw:V0(-M)});let[$,X]=P0(w).ground;bt(B,"out",o0(-M*E0.cargo),P0(w),Ue(B,{x:$,z:X,yaw:V0(w)},Rt($,X))),mt(B,w,"home",V0(w),Ct(w))}x0("f","stand",Ki,{from:o0(D0),to:o0(F0),yaw:V0(M)}),S?(S0(o0(F0),o0(X0)),x0("f","bend",On,{at:o0(X0),yaw:V0(-M),act:"lift",spot:o0(-M*E0.cabbage)}),S0(o0(X0),o0(-M*E0.near),{holding:S})):S0(o0(F0),o0(-M*E0.near)),yt(o0(-M*E0.near),z0(w),S);let st=z0(w).ground;if(S){let $=$t("c",w),X=to($,st);S0(l0(st),l0(X),{holding:S}),x0("f","bend",On,{at:l0(X),yaw:U0(X,$),act:"set",spot:l0($)}),st=X}if(S0(l0(st),l0($t("f",w)),{face:Ct(w)}),S){let $=G.f.filter(b0=>b0.kind==="bend"),X=$.map(b0=>(b0.t0+b0.t1)/2),a0=[l0($t("c",M)),o0(-M*E0.cabbage),l0($t("c",w))],[g0,I0]=[Ct(M)-$[0].yaw,Ct(w)-$[3].yaw];G.c=[{t0:0,t1:X[0],kind:"rest",at:a0[0],yaw:Ct(M)},{t0:X[0],t1:X[1],kind:"carried",from:g0,to:g0},{t0:X[1],t1:X[2],kind:"rest",at:a0[1],yaw:V0(-M)+g0},{t0:X[2],t1:X[3],kind:"carried",from:g0,to:I0},{t0:X[3],t1:X[3]+.01,kind:"rest",at:a0[2],yaw:Ct(w)}]}return{plan:G,rowStart:jt,rowEnd:nt,putOut:Cc,ship:Sc,arrives:Z.f,end:Math.max(...Object.values(Z),at+1),landings:c0,roams:M0,from:d}}function Ue(d,v,u,M=null,w=0){let{legs:U}=uo[d],[B,S]=[Math.cos(v.yaw),Math.sin(v.yaw)],G=(e0,c0)=>(Ut(e0,c0)-u)/Y,Z=U.map(({aside:e0,sole:c0})=>G(v.x+(B*e0+S*c0[1])*Y,v.z+(-S*e0+B*c0[1])*Y));return{stance:Os(uo[d],(Z[0]+Z[1])/2,(Z[2]+Z[3])/2),feet:M?_s(uo[d],w,M).map(({x:e0,z:c0,air:M0,step:l0},o0)=>{let[z0,P0]=[(e0-v.x)/Y,(c0-v.z)/Y];return[G(e0,c0),S*z0+B*P0,B*z0-S*P0-U[o0].aside,M0,l0]}):U.map(({sole:e0},c0)=>[Z[c0],e0[1],0,0,0])}}let jn=(d,v=0)=>({stance:{height:v,ahead:0,pitch:0},feet:uo[d].legs.map(({sole:u})=>[v,u[1],0,0,0])}),Jc=({stance:d,feet:v},u)=>({stance:{...d,height:d.height+u},feet:v.map(([M,...w])=>[M+u,...w])}),y0=new Float32Array(3),G0=new Float32Array(3);function Zt(d,v,u){return d.ground?(u[0]=d.ground[0],u[2]=d.ground[1],u[1]=Rt(u[0],u[2])):(u[0]=Ne(v)+d.boat*Y,u[1]=_e(),u[2]=K0),u}function $c(d,v){let u=b[d],M=R.plan[d],w=M[M.length-1];for(let S=0;S<M.length;S++)if(v<M[S].t1){w=M[S];break}let U=w.t1-w.t0,B=_0((v-w.t0)/Math.max(1e-6,U));if(rs(u),v>=w.t1&&w===M[M.length-1]&&w.kind!=="ride"){let[S,G]=$t(d,R.to);u.x=S,u.z=G,u.y=Rt(S,G),u.yaw=Ct(R.to);return}if(d==="f"){let S=M[0].kind==="wait"?M[0].t1:0;u.calm=1-H0(_0(Math.min((v-S)/.4,(R.arrives-v)/.5)))}switch(w.kind){case"wait":case"rest":case"ride":case"bend":{Zt(w.at,v,y0),u.x=y0[0],u.y=y0[1],u.z=y0[2],u.aboard=w.at.boat!==void 0,w.yaw!==void 0&&(u.yaw=w.yaw),w.kind==="ride"&&(u.sit=w.seated?1:0),w.kind==="bend"&&(u.bend=H0(_0(Math.min(B,1-B)/.42)),u.stoop=w,u.holding=w.act==="lift"?B>=.5:B<.5,u.grasp=u.holding?1:H0(H0(_0((w.act==="lift"?B:1-B)/.46))));break}case"step":{Zt(w.from,v,y0),Zt(w.to,v,G0);let S=Ne(v)+Math.sign(w.from.boat||w.to.boat)*Bc.at*Y,[G,Z]=[w.from,w.to].map((c0,M0)=>c0.ground?w.levels[M0].high*Y:_e()),e0=(Z-G)/Y;u.step=_r(B,{far:Math.abs(G0[0]-y0[0])/Y,rise:e0,rail:{at:Math.abs(S-y0[0])/Y,high:(Q-G)/Y+Bc.high},slopes:w.levels.map(({slope:c0})=>c0),leg:Ka}),u.aboard=(B<.5?w.from:w.to).boat!==void 0,u.poise=Math.sin(Math.PI*B),u.x=y0[0]+Math.sign(G0[0]-y0[0])*u.step.hips*Y,u.y=G,u.z=K0,u.yaw=V0(R.to),u.holding=!!w.holding,u.grasp=u.holding?1:0;break}case"walk":{let S=w.way.at(v-w.t0),G=w.aboard?Ne(v):0;u.x=G+S.x+Math.cos(S.yaw)*S.sway*Y,u.z=S.z-Math.sin(S.yaw)*S.sway*Y,u.y=w.aboard?_e():Rt(u.x,u.z),u.yaw=S.yaw,u.walk=S.walk,u.aboard=w.aboard,u.foot={...S,over:G},u.holding=w.holding,u.grasp=u.holding?1:0;break}case"sit":case"stand":{let S=b2(B);Zt(w.from,v,y0),Zt(w.to,v,G0),u.x=y0[0]+(G0[0]-y0[0])*S,u.y=y0[1],u.z=y0[2],u.yaw=w.yaw,u.aboard=!0,u.sit=w.kind==="sit"?S:1-S;break}case"roam":{let S=w.way.at(v-w.t0);u.x=S.x,u.z=S.z,u.y=Rt(u.x,u.z),u.yaw=S.yaw,u.walk=S.walk;break}case"leap":{Zt(w.from,v,y0),Zt(w.to,v,G0);let S=(G0[1]-y0[1])/Y;u.leap=ra(B*U,Yo[w.how],{far:Math.abs(G0[0]-y0[0])/Y,from:w.from.ground?w.stands:jn(d),to:w.to.ground?Jc(w.stands,S):jn(d,S),body:uo[d]}),u.x=y0[0]+Math.sign(G0[0]-y0[0])*u.leap.gone*Y,u.y=y0[1],u.z=K0,u.yaw=V0(R.to);break}case"hop":{Zt(w.from,v,y0),Zt(w.to,v,G0);let S=H0(B);for(let G=0;G<3;G++)u["xyz"[G]]=y0[G]+(G0[G]-y0[G])*S;u.y+=(.06+.12*Math.hypot(G0[0]-y0[0],G0[2]-y0[2]))*Math.sin(Math.PI*B),u.yaw=w.faced+me(w.yaw-w.faced)*S,u.aboard=!0,u.hops=!0,d==="f"&&(u.sit=w.to.boat!==void 0?B:1-B);break}default:u.carried=!0,u.turned=w.from+me(w.to-w.from)*H0(B)}}function rs(d){d.calm=1,d.walk=0,d.sit=0,d.bend=0,d.step=null,d.poise=0,d.leap=null,d.aboard=!1,d.hops=!1,d.foot=null,d.cheer=null,d.holding=!1,d.grasp=0,d.carried=!1,d.stoop=null,Object.assign(d,qc)}function go(d,v,u,M){for(let w=0;w<$n;w++)if(C[w*4+3]===0){C[w*4]=(d+Jt)/(2*Jt),C[w*4+1]=(v-N0)/(wt-N0),C[w*4+2]=u,C[w*4+3]=M,Tt=1;return}}function cs(){let d=t.still,v=R?R.u:0;Q=q0+(d?0:.004*Math.sin(n0*1.7)+.002*Math.sin(n0*3.1+1)),J=Ne(v),d0=R&&v>R.rowStart&&v<R.rowEnd?1:0,i0=R?_0(1+Math.min((v-R.rowStart)/R.putOut,(R.rowEnd-v)/R.ship)):0,h0=R?Tc*Math.max(0,Math.min(v,R.rowEnd)-R.rowStart)+Math.PI/2:Math.PI/2;for(let u=0;u<J0.length;u++){let M=J0[u],w=b[M];if(R&&R.plan[M])$c(M,v);else{let U=lt(K,M)?1:-1,[B,S]=$t(M,U);rs(w),w.x=B,w.z=S,w.y=Rt(B,S),w.yaw=Ct(U)}if(W&&W.there.includes(M)&&W.plan.pose(M,Math.max(0,W.u),w),w.stood[0]=w.x,w.stood[1]=w.z,w.aside&&(w.x+=w.aside*Math.cos(w.yaw)*Y,w.z-=w.aside*Math.sin(w.yaw)*Y),W&&W.there.includes(M)&&(w.y=Rt(w.x,w.z)),L&&M!=="c"){let U=n0-L.start-Fo.after[M],B=Math.floor(U/Fo.every),S=U-B*Fo.every;if(B>=0&&B<$i&&S<(M==="f"?Hr:sa(Yo.joy)))if(M==="f")w.cheer=Gr(S);else{let G=Ue(M,w,w.y);w.leap=ra(S,Yo.joy,{far:0,from:G,to:G,body:uo[M]})}}}if(R&&!d)for(let u=0;u<R.landings.length;u++)v>=R.landings[u]&&!R.splashed[u]&&(R.splashed[u]=!0,f0=n0,go(J,K0,3.4,-.012));if(W&&(W.eaten=W.plan.eaten(W.u),!W.seen&&!d&&(!R||R.u>=R.arrives)&&(W.seen=W.u),b.f.grief=R&&R.u<R.arrives?0:H0(_0((W.u-Math.max(W.plan.told,W.seen))/.6))),R&&(R.rate>0?v>=R.end:v<=0))if(R=null,V.length){let{next:u,back:M}=V.shift();Xn(u,!1,M,!1),xs()}else K===ta&&!d&&(L={start:n0});$e[0]=b.f.x,$e[1]=b.f.y+.4,$e[2]=b.f.z,Vc(),n1(),s1()}let He=new Float32Array(12),Ge=new Float32Array(3);function jc(d,v,u,M,w=0){let U=b.f,B=Math.cos(U.yaw),S=Math.sin(U.yaw);return M[w]=U.x+(B*d+S*(u-U.back))*Y,M[w+1]=U.y+U.lift+v*Y,M[w+2]=U.z+(-S*d+B*(u-U.back))*Y,M}function We(d,v,u){let M=b.f,w=Math.cos(M.yaw),U=Math.sin(M.yaw),B=(d-M.x)/Y,S=(u-M.z)/Y;return[w*B-U*S,(v-M.y-M.lift)/Y,U*B+w*S+M.back]}function Vc(){let d=t.still?0:n0,v=L?H0(_0((n0-L.start)/.45))*H0(_0((L.start+Fo.lasts-n0)/.45)):0;Mo.dt=Math.max(0,n0-Mo.at),Mo.at=n0,o1(),["w","g"].forEach(u=>Qc(u,d)),Zc(d,v),t1(),e1(d),J0.forEach(u=>{(u==="f"?c:s[u]).glow(H===u?t.dark?.2:.08:0)})}let Mo={w:1,g:1,at:0,dt:0};function Yc(d,v){return Mo[d]=t.still?v:Mo[d]+(v-Mo[d])*(1-Math.exp(-6*Mo.dt)),Mo[d]}let ls=(d,v)=>Math.max(-1.2,Math.min(1.2,me(Math.atan2(v.x-d.x,v.z-d.z)-d.yaw)));function Xc(d){let v=b[d];if(v.leap)return{...v.leap,ahead:0,u:0};let u=W&&W.there.includes(d),M=u?Math.max(0,W.u):R?R.u:0,w=u?W.plan.roams[d]:R&&R.plan[d]&&R.roams.find(M0=>M>=M0.begin&&M<=M0.end),[U,B]=v.stood,{stance:S,feet:G}=v.aboard?jn(d):Ue(d,{x:U,z:B,yaw:v.yaw},Rt(U,B),w||null,M),Z=w?(M-w.begin)/w.period+w.first:0,e0=qs(uo[d],Z,v.walk),c0={height:S.height+e0.height-.08*v.prowl-.03*v.lunge-.07*v.buckle-.03*v.graze*v.low,ahead:v.ahead,pitch:S.pitch+e0.pitch+.06*v.lunge+.12*v.graze*v.low};return G[0][0]+=.05*v.lunge,G[0][1]+=(v.ahead+.12)*v.lunge,{...c0,legs:Ns(uo[d],c0,S.pitch,v.walk,G),push:0,reach:0,u:Z}}function Qc(d,v){let u=b[d],M=s[d],w=u.walk,U=d==="w",{height:B,ahead:S,pitch:G,legs:Z,push:e0,reach:c0,u:M0}=Xc(d),l0=u.slump,o0=1-l0;uo[d].legs.forEach(({bones:U0,front:x0},Y0)=>{let S0=Y0%2?-1:1,[yt,mt]=x0?[S0>0?-.12:-.3,S0>0?.3:.12]:[S0>0?.05:.2,.12],[bt,to,D0]=Z[Y0].slice(U0.length);U0.forEach((F0,X0)=>M.pose(F0,Z[Y0][X0]*o0+[yt,mt,-.1][X0]*l0,0,X0?0:D0*o0-u.away*l0*(S0===u.away?.3:.1))),M.shift(U0[0],-bt*Math.sin(D0)*o0,bt*Math.cos(D0)*o0,to*o0)}),M.pose(1,G,0,u.fall),u.lift=(B+u.sunk)*Y,M.place(u.x+Math.sin(u.yaw)*S*Y,u.y+u.lift,u.z+Math.cos(u.yaw)*S*Y,u.yaw),M.scale(Ho[d],Ho[d],Ho[d]);let z0=.05*w*Math.sin(2*Go*M0)*(1-.6*u.prowl)-.5*G-.1*e0+.14*c0,P0=Yc(d,(1-w)*(1-u.lunge)*(1-u.notice)*(1-u.prowl)*(u.leap?0:1));if(U){let U0=(.3*Math.sin(v*.31)+.85*Math.max(-1,Math.min(1,-2*Math.sin(u.yaw)))*H0(_0(2.2*Math.sin(v*.19+.9)-.9)))*P0*(1-u.sniff),x0=ls(u,b.g)*Math.max(u.notice,.8*u.prowl*(1-u.lunge)),Y0=(.24+.05*Math.sin(v*9)*(1-.6*w))*(1-.85*Math.max(u.prowl,u.notice))*(1-.6*u.sniff);M.pose(co.neck,.05*Math.sin(v*.7)*P0+.34*u.prowl+.12*u.lunge+.85*u.sniff+z0,.4*U0+.45*x0+.16*u.shake*Math.sin((W?W.u:0)*30+1),.1*u.shake*Math.sin((W?W.u:0)*30)),M.pose(co.head,.16-.26*u.prowl-.1*u.lunge+.2*u.sniff+.02*Math.sin(v*.9),.6*U0+.5*x0,.04*Math.sin(v*.43)*P0),M.pose(co.jaw,Math.max(.02,Y0+u.jaws),0,0),M.pose(co.tail,.12+.15*w+.1*u.prowl+.5*e0,Math.sin(v*(L?15:3))*(L?.5:.16)*(1-.5*w)*(1-u.prowl),0)}else{let U0=Math.max(u.chew,(1-w)*(1-u.graze)*(1-u.startle)*o0),x0=.36*Math.sin(v*.23+1)*P0*(1-u.graze)+.42*u.startle*ls(u,b.w),Y0=Math.max(0,Math.sin(v*.83+2))**6*Math.sin(v*24),S0=.05*Math.sin(v*.5)*P0+z0-.22*u.startle+.3*u.buckle,yt=.03*Math.sin(v*.37+2)*P0+.12*u.startle;if(u.graze>0){let mt=u.height/Y-B-Ic,bt=u.reach/Y,[to,D0]=qr(mt*Math.cos(G)+bt*Math.sin(G)+Ic-kt.root[0],bt*Math.cos(G)-mt*Math.sin(G)-kt.root[1],kt.poll,kt.mouth);S0+=(to-.06*u.tug-S0)*u.graze,yt+=(D0-.12*u.tug-yt)*u.graze}M.pose(kt.neck,S0*o0+.1*l0,(.45*x0+.4*u.aim*u.graze)*o0-u.away*.22*l0,0),M.pose(kt.head,yt*o0+.12*l0,(.55*x0+.6*u.aim*u.graze+.1*u.tug*Math.sin(u.low*40))*o0-u.away*.16*l0,.05*Math.sin(v*.41)*P0),M.pose(kt.jaw,(.01+.07*Math.max(0,Math.sin(v*(u.chew?11:5.2)))*U0+.34*u.gape+.2*u.startle)*o0+.05*l0,.05*Math.sin(v*(u.chew?5.5:2.6))*U0,0),M.pose(kt.tail,(.12+.2*Math.abs(Y0)+(L?.6:0)+.3*u.startle)*o0-.5*l0,.45*Y0*o0,0),s0!==u.slump>.5&&(s0=!s0,kt.dress(M,t.dark,s0))}}function Zc(d,v){let u=b.f,{bend:M,high:w,point:U}=u.cheer||{bend:0,high:0,point:0},B=u.aboard?_e():0,S={sway:0,list:0,twist:0,swing:0,lead:0,over:0,...u.foot||ha(u,u.aboard?()=>0:Ut,Y,.7*U)},G=Ra(u.bend,Ka,Ja),Z=u.sit>0&&[.2,.42].map(D0=>{let F0=u.sit*H0(_0((i0-D0)/.55));return Fn(Oe-Lc+(Lc-Qi)*u.sit+.018*F0,qn[0]*u.sit+(qn[1]-qn[0])*F0,Kn,Jn,-.26*F0)}),e0=u.calm*(1-u.walk)*(1-u.sit)*(1-v),c0=.045*e0+S.list,M0=Z||(u.step?u.step.legs:[[0,0,0],[0,0,0]]),l0=u.hops?1:Z?1-u.calm*(1-_0(8*u.sit)):H0(_0(3*u.poise)),o0=Math.min(...(Z||[[G.thigh-.66*M,G.knee+1.24*M]]).map(([D0,F0])=>kn(D0,F0,Kn,Jn)[0])),z0=u.sit*H0(i0),P0=(1-Math.sin(h0))/2,x0=.8*(u.sit*H0(_0(Math.min(i0/mo,(.72-i0)/(.72-mo)))))+(.18-.44*P0)*z0,Y0=.4*x0+G.pelvis,S0=(S.hips-Pe+w-.0042*e0)*Y+B-u.y,yt=(-(Pe-Oe)-o0-(Ja[0][1]-Pe)*(1-Math.cos(Y0)))*Y;u.lift=u.step?S0+((u.step.height-Pe)*Y-S0)*l0:S0*(1-l0)+yt,u.back=G.back,c.place(u.x-Math.sin(u.yaw)*u.back*Y,u.y+u.lift,u.z-Math.cos(u.yaw)*u.back*Y,u.yaw),c.scale(Y,Y,Y),c.pose(1,Y0,S.twist,c0),c.pose(2,.04*u.walk+.2*u.poise+Rc*u.grasp+G.chest+.55*Math.sin(Math.PI*u.sit)*(1-z0)+.6*x0+.3*M,-.8*S.twist+.3*S.lead,-1.5*c0),c.pose(3,.4*Math.sin(Math.PI*u.bend)-.12*u.bend-.1*z0+.16*u.grief,.22*Math.sin(d*.45)*(1-u.walk)*(1-z0)*(1-u.bend)*(1-u.grief)+.2*Math.sin(d*2.6)*u.grief+.5*S.lead,.8*c0);let mt=Float32Array.from(c.bone(1));Xi.forEach(({bones:D0,joints:F0},X0)=>{let Q0=X0?-1:1,{x:jt,y:nt,z:at,yaw:st,pitch:$}=S.feet[X0],[X,a0,g0]=M0[X0],[I0,b0]=kn(X,a0,Kn,Jn),dt=[I0,b0].map((de,So)=>F0[0][0]*mt[4*So+4]+F0[0][1]*mt[4*So+5]+F0[0][2]*mt[4*So+6]+mt[4*So+7]+de),Ht=We(jt+S.over,B+(nt+w)*Y,at),oo=me(st-u.yaw)*(1-l0);Vs(c,1,D0,F0,{at:[F0[2][0]+.03*Q0*u.sit,dt[0],dt[1]].map((de,So)=>Ht[So]+(de-Ht[So])*l0),yaw:oo,pitch:$+(X+a0+g0-$)*l0,knee:.6*oo+.1*Q0*u.sit})});let bt=.04*Math.sin(d*1.3),to=(D0,F0)=>D0+(F0-D0)*v*(1-.75*M);if([[4,5,14,1],[6,7,15,-1]].forEach(([D0,F0,X0,Q0],jt)=>{let nt=.3*Q0*Math.max(-1,Math.min(1,S.swing/.62)),at=nt+bt*Q0,st=-.3*Q0,$=u.sit*(1-z0);c.pose(D0,to((at-.16*u.poise)*(1-$)-.5*$,-2.6),0,to(st+.08*Q0*$+.26*Q0*u.poise,0)),c.pose(F0,to(-(.2+(.25+.3*Math.max(0,-nt))*u.walk+.4*u.poise)*(1-$)-.95*$,-.2),0,0),c.pose(X0,0,0,0)}),c.shape(0,0),z0>0){let D0=u.sit*H0(H0(_0(i0/mo))),F0=H0(_0((D0-.85)/.15)),X0=H0(_0((i0-.6)/.4)),[Q0,jt,nt]=Hn.lift.map((at,st)=>at+(Hn.catch[st]+(Hn.finish[st]-Hn.catch[st])*P0-at)*X0);c.shape(F0,H0(_0(D0/.4))*(1-F0));for(let at=0;at<2;at++){let st=at===0?1:-1,[$,X,a0,...g0]=He.subarray(...-Math.sin(u.yaw)*st>0?[0,6]:[6,12]),I0=We($,X,a0);Pr(c,is[at],so.arm,st,{at:I0,along:We(...g0).map((b0,dt)=>b0-I0[dt])},[Q0*st,jt,nt],D0)}}else if(u.grief>0||u.grasp>0){let{at:D0,fingers:F0,out:X0,elbow:Q0}=u.grief>0?Zi:_n,jt=u.grief>0?u.grief:u.grasp,nt=c.bone(3),at=u.grief>0?0:fs(),[st,$]=at?[X=>X.map((a0,g0)=>a0+at[g0]),X=>X]:[X=>[3,7,11].map(a0=>nt[a0-3]*X[0]+nt[a0-2]*X[1]+nt[a0-1]*X[2]+nt[a0]),X=>[0,4,8].map(a0=>nt[a0]*X[0]+nt[a0+1]*X[1]+nt[a0+2]*X[2])];c.shape(0,jt),is.forEach((X,a0)=>{let g0=([I0,...b0])=>[a0===0?I0:-I0,...b0];Or(c,X,so.arm,a0===0?1:-1,{at:st(g0(D0)),fingers:$(g0(F0)),out:$(g0(X0))},g0(Q0),jt,[0,0,at?0:.2*Math.sin(Math.PI*jt)])})}}let is=[{parent:2,upper:4,lower:5,hand:14},{parent:2,upper:6,lower:7,hand:15}];function fs(){let d=b.f,v=[0,.86+.17*d.poise,.33];if(!d.stoop)return v;Zt(d.stoop.spot,R?R.u:0,y0);let u=We(y0[0],y0[1],y0[2])[0],M=[(y0[1]-d.y)/Y,Math.hypot(y0[0]-d.x,y0[2]-d.z)/Y],w=l0=>Ra(l0,Ka,Ja,Rc).shoulder,[[U,B],[S,G]]=[[v.slice(1),0],[M,1]].map(([[l0,o0],z0])=>{let[P0,U0]=w(z0);return[Math.hypot(l0+_n.at[1]-P0,o0-U0),Math.atan2(o0-U0,P0-l0-_n.at[1])]}),[Z,e0]=w(d.bend),c0=U+(S-U)*d.bend,M0=B+(G-B)*d.bend;return[u*d.bend,Z-Math.cos(M0)*c0-_n.at[1]-d.lift/Y,e0+Math.sin(M0)*c0+d.back]}function t1(){let d=b.c,v=b.f;if(d.carried||v.stoop&&v.holding){let w=fs();jc(w[0],w[1],w[2],Ge),d.x=Ge[0],d.y=Ge[1],d.z=Ge[2],d.yaw=v.yaw+(d.turned||0)}d.lift=0,s.c.place(d.x,d.y,d.z,d.yaw),s.c.scale(Ho.c,Ho.c,Ho.c);let u=W?W.plan.from-d.yaw:0,M=W&&W.eaten?.09*b.g.tug:0;s.c.bite(W?W.eaten:0,u),s.c.pose(1,M*Math.cos(u),0,-M*Math.sin(u))}function o1(){let d=Un.middle+Un.wide*Math.sin(h0),v=H0(_0(-Math.cos(h0)/.55));i.forEach((u,M)=>{let w=M%2,U=M<2?0:1,B=U?1:-1,S=!!R&&R.from===B,G=S?i0:0,Z=H0(_0((G-mo)/.4)),e0=H0(_0((G-mo-.14)/(.86-mo))),c0=H0(_0((G-mo-.04)/.36)),M0=w===0?1:-1,[l0,o0,z0]=fn(M0,B),P0=B*ao.middle+(l0-B*ao.middle)*e0,U0=Nn.y+(o0-Nn.y)*Z+.08*Math.sin(Math.PI*_0((G-mo)/(1-mo))),x0=M0*(Nn.z[U]+(Math.abs(z0)-Nn.z[U])*c0),Y0=-B*Math.PI/2,S0=Y0+me((M0>0?-B*d:Math.PI+B*d)-Y0)*e0,yt=(Pc.clear+Pc.dip*v)*e0;u.place(J+P0*Y,Q+U0*Y,K0+x0*Y,S0),u.scale(Y,Y,Y),u.tilt(yt,0),S&&[ao.grip,ao.end].forEach((mt,bt)=>{He[w*6+bt*3]=J+(P0+Math.sin(S0)*Math.cos(yt)*mt)*Y,He[w*6+bt*3+1]=Q+(U0-Math.sin(yt)*mt)*Y,He[w*6+bt*3+2]=K0+(x0+Math.cos(S0)*Math.cos(yt)*mt)*Y})})}function e1(d){let v=n0-f0,u=v<1.6?.07*Math.exp(-2.8*v)*Math.sin(v*9):0,M=t.still?0:1,w=M*(.015*Math.sin(d*1.3)+u*.4),U=M*(.006*Math.sin(d*.9+1)+.01*Math.cos(h0)*d0+u*.6);l.place(J,Q,K0,0),l.scale(Y,Y,Y),l.tilt(w,U),l.glow(H==="boat"?t.dark?.16:.07:0),a.place(J,Q,K0,0),a.scale(Y,Y,Y),a.tilt(w,U)}function n1(){let d=(n0-A.start)/n2;if(d>=0&&d<1){let v=.34*d;h.show(!0),h.place(A.x+Math.sin(A.heading)*v,q0-.035+1.08*d*(1-d),A.z+Math.cos(A.heading)*v,A.heading),h.tilt(-1.05+2.1*d,0),h.scale(1.3,1.3,1.3),h.angle(1,.45*Math.sin(n0*28));return}h.show(!1),A.splashed||(A.splashed=!0,go(A.x+Math.sin(A.heading)*.34,A.z+Math.cos(A.heading)*.34,2.4,-.016))}function a1(){A.start=n0,A.x=qe(-1.4)+(k()-.5)*1.6,A.z=-2.3+k()*1.6,A.heading=k()*2*Math.PI,A.splashed=!1,go(A.x,A.z,1.6,-.01),R0=n0+5+5*k()}function s1(){if(L&&n0-L.start<Fo.lasts){let d=Math.sin(Math.PI*((n0-L.start)/Fo.lasts));t.light(0,L0.f[0],1,.4,3,_.warm[0]*2.5*d,_.warm[1]*2.5*d,_.warm[2]*2.5*d),t.lightCount=1}else t.lightCount=0}let hs=Object.fromEntries(J0.map(d=>[d,{across:0,up:0,half:22,aside:0,letter:1,name:1}])),Ke=[-1,10],Vn=14,us=0;function Je(d,v,u,M,w,U){let B=d.across-M.across,S=v+w+2-Math.abs(B);return S>0&&d.up+u[0]<M.up+U[1]&&M.up+U[0]<d.up+u[1]?B<0?-S:S:0}function r1(){let d=t.ratio,v=t.width>=520,u=v?[16,26]:[3,13],M=t.camera.viewProj,w=t.still?1:1-Math.exp(-9*Math.max(0,n0-us));E.clear(),us=n0;for(let U=0;U<J0.length;U++){let B=J0[U],S=b[B],G=hs[B],Z=B==="g"?.11:0,e0=S.x-Math.sin(S.yaw)*Z,c0=S.z-Math.cos(S.yaw)*Z,M0=S.y+(S.fall?0:S.lift)+Qa[B]*(1-.62*S.slump)+.05,l0=M[3]*e0+M[7]*M0+M[11]*c0+M[15],o0=B==="c"&&(S.carried||b.f.holding||b.g.graze>.3||W&&W.eaten)?0:1,z0=0;G.across=l0>0?((M[0]*e0+M[4]*M0+M[8]*c0+M[12])/l0+1)*t.width/2:1e9,G.up=((M[1]*e0+M[5]*M0+M[9]*c0+M[13])/l0+1)*t.height/2;for(let U0=0;U0<U;U0++){let x0=hs[J0[U0]];(Je(G,6,u,x0,6,u)||v&&Je(G,6,u,x0,x0.half,Ke))&&(o0=0),[Je(G,G.half,Ke,x0,6,u),Je(G,G.half,Ke,x0,x0.half,Ke)].forEach(Y0=>{z0=Math.abs(Y0)>Math.abs(z0)?Y0:z0})}let P0=Math.abs(z0)>Vn?0:o0;G.letter+=(o0-G.letter)*w,G.name+=(P0-G.name)*w,G.aside+=(Math.max(-Vn,Math.min(Vn,z0))-G.aside)*w,G.letter>.02&&E.text(B,e0,M0,c0,17*d,I[B],.5,v?.95:.2,G.letter),v&&G.name>.02&&(G.half=5.5*E.text(Gi[B],e0,M0,c0,11*d,I.ink,.5-G.aside/(2*G.half),.15,.9*G.name))}E.text("left bank",-1.8,Rt(-1.8,1.7),1.7,12*d,I.ink,.5,-.36,.7),E.text("right bank",1.8,Rt(1.8,1.7),1.7,12*d,I.ink,.5,-.36,.7)}function c1(d,v,u,M,w,U){let B=d[0]-u,S=d[1]-M,G=d[2]-w,Z=B*v[0]+S*v[1]+G*v[2],e0=Z*Z-(B*B+S*S+G*G-U*U),c0=e0>=0?-Z-Math.sqrt(e0):-1;return c0>0?c0:1/0}let l1={f:[[.25,.26],[.6,.26]],w:[[.22,.3]],g:[[.22,.32]],c:[[.07,.14]]},ms=0;function Yn(d,v){let u=1/0,M=null,w=(U,B,S,G,Z)=>{let e0=c1(d,v,B,S,G,Z);e0<u&&(u=e0,M=U,ms=(B-d[0])*v[0]+(S-d[1])*v[1]+(G-d[2])*v[2])};for(let U=-1;U<=1;U++)w("boat",J+U*Wn*.6,q0+.03,K0,.3);for(let U=0;U<J0.length;U++){let B=b[J0[U]];l1[J0[U]].forEach(([S,G])=>w(J0[U],B.x,B.y+B.lift+S,B.z,G))}return M}let $e=new Float32Array(3);t.camera.subject=$e,t.camera.look=(d,v,u)=>{if(!Yn(d,v))return!1;for(let M=0;M<3;M++)u[M]=d[M]+v[M]*ms;return!0};function ds(d,v,u){if(v[1]>=-1e-4)return!1;let M=(q0-d[1])/v[1],w=d[0]+v[0]*M,U=d[2]+v[2]*M;return Math.abs(w)>Jt||U<N0+.3||U>wt-.3||Rt(w,U)>q0-.01?!1:(u[0]=w,u[1]=U,!0)}function ps(){J0.forEach(d=>{y[d]=!1}),Rs(K).forEach(d=>{y[d.cargo||"f"]=!0}),y.boat=y.f}let vs=d=>!!d&&!R&&y[d];function i1(d){let v=lt(K,"f")?-1:1,u=["w","g","c"].filter(w=>lt(K,w)!==lt(K,"f"));W={plan:Zs(v,Object.fromEntries(u.map(w=>[w,$t(w,v)])),Ct(v),rn.bites.map(w=>w.map(U=>U*Ho.c)),{speed:kc,period:Pn,unit:Y}),there:u,u:-d,told:!1,eaten:0,seen:0,state:K}}function xs(){R&&R.rate>0&&(R.rate=V.length?Math.max(3,(R.end-R.u)/Yi):1)}function f1(d,v,u,M){let w=V[V.length-1];if(d!==(w?w.next:K)){if(!R||v||M||u&&!w&&R.rate>0){V.length=0,Xn(d,v,u,M);return}u&&w&&!w.back?V.pop():V.push({next:d,back:u}),xs()}}function Xn(d,v,u,M){let w=K,U=J0.filter(Z=>lt(w,Z)!==lt(d,Z)),B=lt(u?d:w,"f")?1:-1,S=!M&&U.includes("f")&&U.length<=2&&U.every(Z=>lt(w,Z)===lt(w,"f")),G=u&&R&&R.rate>0?R:null;if(L=null,K=d,ps(),S&&!t.still&&u)R=G||{from:B,to:-B,...ss(B,U,!1)},R.u=G?R.u:R.end,R.rate=-Math.max(3,R.u/Vi),R.splashed=R.landings.map(()=>!0),W=null;else{let Z=S&&!t.still?ss(B,U,v):null;R=Z&&{from:B,to:-B,...Z,u:0,rate:1,splashed:Z.landings.map(()=>!1)},W=null,oa(K).length?(i1(R?R.rowStart+ji:0),t.still&&(W.u=W.plan.end)):!R&&!M&&d===ta&&!t.still&&(L={start:n0})}ot=!0}function h1(){if(!t.caps.floatTargets)return null;let d=()=>Et(o,{width:ko,height:zo,internalFormat:o.RGBA16F,format:o.RGBA,type:o.HALF_FLOAT}),v=[d(),d()],u=v.map(M=>no(o,M));return u.some(M=>!M)?(o.bindFramebuffer(o.FRAMEBUFFER,null),null):(u.forEach(M=>{o.bindFramebuffer(o.FRAMEBUFFER,M),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT)}),o.bindFramebuffer(o.FRAMEBUFFER,null),{textures:v,framebuffers:u,current:0,program:Ot(o,Do,h2,{uState:9,uGround:8}),ready:!1,vao:o.createVertexArray()})}function u1(){let d=Et(o,{width:Ac,height:Fc,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE}),v=no(o,d);return o.bindFramebuffer(o.FRAMEBUFFER,null),v?{texture:d,framebuffer:v,program:Ot(o,`${ct}${Ve}${u2}`,`${ct}${m2}`,{uWaves:4,uGround:8}),mesh:rt(o,Ya(ko-1,zo-1)),ready:!1}:null}function gs(d){w0.ready||(Vt(o,w0.program),w0.ready=!0);let v=w0.program.uniforms;o.useProgram(w0.program.program),o.viewport(0,0,ko,zo),o.disable(o.DEPTH_TEST),o.disable(o.CULL_FACE),o.disable(o.BLEND),o.bindVertexArray(w0.vao),o.uniform2f(v.uTexel,1/ko,1/zo),o.uniform1f(v.uFlow,9e-4),o.activeTexture(o.TEXTURE8),o.bindTexture(o.TEXTURE_2D,B0.groundMap);for(let u=0;u<d;u++)o.uniform4fv(v.uSource,C),o.activeTexture(o.TEXTURE9),o.bindTexture(o.TEXTURE_2D,w0.textures[w0.current]),o.bindFramebuffer(o.FRAMEBUFFER,w0.framebuffers[1-w0.current]),o.drawArrays(o.TRIANGLES,0,3),w0.current=1-w0.current,C.fill(0);o.activeTexture(o.TEXTURE9),o.bindTexture(o.TEXTURE_2D,null),Ms()}function Ms(){tt&&m1(),r.draw(J,q0,K0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.enable(o.DEPTH_TEST),o.enable(o.CULL_FACE)}function m1(){tt.ready||(Vt(o,tt.program),tt.ready=!0);let d=tt.program.uniforms;o.bindFramebuffer(o.FRAMEBUFFER,tt.framebuffer),o.viewport(0,0,Ac,Fc),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT),o.useProgram(tt.program.program),ws(d),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE),pt(o,tt.mesh),o.disable(o.BLEND)}function ws(d){o.uniform2f(d.uTexel,1/ko,1/zo),o.uniform1f(d.uTime,t.still?0:n0),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,w0?w0.textures[w0.current]:B0.flat)}function d1(){if(d0&&R&&R.rate>0){let d=Math.sign(R.to-R.from);if(go(J+d*Wn*.85,K0,3.2,-.006),go(J-d*Wn*.95,K0,2.2,.0022),Math.abs(Math.cos(h0)+.6)<.055){let v=Un.middle+Un.wide*Math.sin(h0);[1,-1].forEach(u=>{let[M,,w]=fn(u,R.from);go(J+(M-R.from*ao.blade*Math.sin(v))*Y,K0+(w+u*ao.blade*Math.cos(v))*Y,1.5,-.005)})}}}return Co(),Kc(),ps(),cs(),{gpu(){o.activeTexture(o.TEXTURE15);let d=Et(o,{width:C0+1,height:Mt+1,internalFormat:o.RG16F,format:o.RG,type:o.FLOAT,data:x}),v=(u,M,w)=>({buffer:u,stride:M,attributes:w});B0={groundMap:d,ground:{mesh:rt(o,a2()),program:t.program({vertex:c2,fragment:l2,samplers:{uGround:8,...et.samplers}})},reeds:{mesh:rt(o,y2(),v(Gt(o,o.ARRAY_BUFFER,z),32,[{location:3,size:4,offset:0},{location:4,size:4,offset:16}])),program:t.program({vertex:i2,fragment:f2,samplers:{uGround:8}})},water:{mesh:rt(o,Ya(80,200)),program:t.program({vertex:d2,fragment:p2,samplers:{uReflection:2,uCaustics:3,uWaves:4,uGround:8}})},lily:{mesh:rt(o,cr(),v(Gt(o,o.ARRAY_BUFFER,D),20,[{location:3,size:4,offset:0},{location:4,size:1,offset:16}])),program:t.program({vertex:v2,fragment:x2,samplers:{uWaves:4,uGround:8}})},flies:{mesh:rt(o,bs(),v(Gt(o,o.ARRAY_BUFFER,N),16,[{location:3,size:4,offset:0}])),program:t.program({vertex:g2,fragment:M2})},flat:Et(o,{width:1,height:1,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,data:new Uint8Array(4)}),even:Et(o,{width:1,height:1,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,data:new Uint8Array([32,0,0,255])})},w0=h1(),tt=u1(),r.gpu(),t.mist.gpu(),g.forEach(u=>u.gpu()),et.gpu(),Tt=1,ot=!0},theme:Co,message(d){switch(d.type){case"state":f1(d.state,d.quick,d.back,d.fresh);break;case"palette":j=d.palette||j,Co();break;default:}},hover(d,v){let u=d?Yn(d,v):null,M=vs(u)?u:null;M!==H&&(H=M,ot=!0),d&&!u&&ds(d,v,G0)&&Math.hypot(G0[0]-q.x,G0[1]-q.z)>.035&&(go(G0[0],G0[1],1.6,-.0032),q.x=G0[0],q.z=G0[1])},tap(d,v){let u=Yn(d,v);vs(u)?t.send({type:"take",cargo:u==="f"||u==="boat"?null:u}):!u&&ds(d,v,G0)&&go(G0[0],G0[1],2.6,-.02)},motion(){if(t.still){if(R=null,L=null,A.start=-10,V.length){let{next:d}=V.pop();V.length=0,Xn(d,!1,!1,!0)}W&&(W.u=W.plan.end),A.splashed=!0}ot=!0},update(d){let v=!!(R||W||L&&n0-L.start<Fo.lasts);if(t.still||(n0+=d,R&&(R.u+=d*R.rate),W&&(W.u+=d)),W&&!W.told&&W.u>=W.plan.told&&(W.told=!0,t.send({type:"lost",state:W.state})),L&&n0-L.start>=Fo.lasts&&(L=null),!t.still&&n0>R0&&a1(),cs(),p.clear(t.still?0:d),O[0]=n0,t.mist.drift.set(t.still?[0,0,0]:[.011*n0,.002*n0,.006*n0]),B0&&w0&&!t.still){A0=Math.min(3,A0+d/_i);let M=0;for(;A0>=1;)A0-=1,M+=1;M&&(d1(),gs(M))}else B0&&Tt&&(w0?gs(1):Ms());Tt=0,(v||ot)&&t.shadowsMoved();let u=ot;return ot=!1,!t.still||v||u},draw(d){if(!B0)return;let v=d!=="shadow",u=d==="reflection";if(o.activeTexture(o.TEXTURE8),o.bindTexture(o.TEXTURE_2D,B0.groundMap),s.w.draw(d),s.g.draw(d),s.c.draw(d),c.draw(d),l.draw(d),i.forEach(B=>B.draw(d)),v){u||a.draw(d);let B=B0.ground.program.color,S=B.uniforms;o.useProgram(B.program),et.bind(S),o.uniform3fv(S.uSoil,_.soil),o.uniform3fv(S.uMud,_.mud),o.uniform3fv(S.uSand,_.sand),o.uniform3fv(S.uStone,_.stone),o.uniform4fv(S.uWorn,P),pt(o,B0.ground.mesh)}if(h.draw(d),m.forEach(B=>B.draw(d)),p.draw(d),!v)return;et.draw(d);let M=B0.reeds.program.color;if(o.useProgram(M.program),o.uniform1f(M.uniforms.uTime,t.still?0:n0),o.uniform1f(M.uniforms.uWind,t.still?0:.25),o.uniform1f(M.uniforms.uLean,.2),o.uniform3fv(M.uniforms.uBase,_.reedBase),o.uniform3fv(M.uniforms.uTip,_.reedTip),o.uniform3fv(M.uniforms.uDry,_.reedDry),o.disable(o.CULL_FACE),pt(o,B0.reeds.mesh,ja),o.enable(o.CULL_FACE),!u){let B=B0.water.program.color,S=B.uniforms;o.useProgram(B.program),o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,tt?tt.texture:B0.even),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,w0?w0.textures[w0.current]:B0.flat),O[1]=t.reflected?1:0,O[2]=tt?1:0,o.uniform4fv(S.uWater,O),o.uniform1f(S.uHasWaves,w0?1:0),o.uniform2f(S.uTexel,1/ko,1/zo),o.uniform3fv(S.uScatter,_.scatter),o.uniform3fv(S.uAbsorb,_.absorb),o.uniform3fv(S.uFoam,_.foam),o.uniform3fv(S.uSand,_.sand),o.uniform3fv(S.uMud,_.mud),o.uniform3fv(S.uStone,_.stone),o.uniform3fv(S.uWeed,_.weed),o.uniform3fv(S.uFirst,t.camera.first),pt(o,B0.water.mesh);let G=B0.lily.program.color;o.useProgram(G.program),o.uniform1f(G.uniforms.uHasWaves,w0?1:0),o.uniform2f(G.uniforms.uTexel,1/ko,1/zo),o.uniform1f(G.uniforms.uTime,t.still?0:n0),o.uniform3fv(G.uniforms.uPad,_.pad),o.uniform3fv(G.uniforms.uPetal,_.petal),o.uniform3fv(G.uniforms.uHeart,_.heart),o.disable(o.CULL_FACE),pt(o,B0.lily.mesh,Oc.length),o.enable(o.CULL_FACE)}let w=B0.flies.program.color,U=t.dark;o.useProgram(w.program),o.uniform1f(w.uniforms.uTime,t.still?0:n0),o.uniform1f(w.uniforms.uSize,U?.035:.014),o.uniform1f(w.uniforms.uBlink,U&&!t.still?1:0),o.uniform4f(w.uniforms.uColor,U?2.2:1,U?2.6:.98,U?.7:.9,U?0:.7),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o.depthMask(!1),o.disable(o.CULL_FACE),pt(o,B0.flies.mesh,Va),o.enable(o.CULL_FACE),o.depthMask(!0),o.disable(o.BLEND)},overlay(d,v){r1(),F.screenWidth=d,F.screenHeight=v,E.draw(F)},resize(){ot=!0}}}export{Y3 as camera,E2 as default,X3 as load};
