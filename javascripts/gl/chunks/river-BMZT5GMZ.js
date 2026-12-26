import{a as Fs,b as ks,c as pt,d as Co,e as $t,f as Nt,g as zs,h as So}from"./chunk-JJ7JEHEU.js";import{a as et,b as Ge,c as Es,f as ro,i as As}from"./chunk-N3WXSPNY.js";import{a as Mo}from"./chunk-MQ6QIYLF.js";import{A as ta,B as Go,F as bs,b as Zn,j as to,r as Ot,t as ws,u as at,v as mt,w as ys,x as dt,z as Ut}from"./chunk-6WURGTSP.js";var Ts="models/cabbage-8014aeaf.bin";var Cs="models/farmer-99109f78.bin";var Ss="models/goat-e5b5f330.bin";var Ds="models/wolf-424bf5c3.bin";var vt=["f","w","g","c"],Is={f:"farmer",w:"wolf",g:"goat",c:"cabbage"},oa={f:8,w:4,g:2,c:1};var ea=15,st=(t,o)=>t&oa[o]?1:0;function We(t){let o=st(t,"f");return[["w","g"],["g","c"]].filter(([n,e])=>st(t,n)!==o&&st(t,e)!==o)}function Ls(t){return We(t).map(([o,n])=>`the ${Is[o]} eats the ${Is[n]}`).join(" and ")||null}function Rs(t){if(Ls(t))return[];let o=st(t,"f");return[null,"w","g","c"].filter(n=>n===null||st(t,n)===o).map(n=>{let e=t^oa.f^(n?oa[n]:0);return{cargo:n,next:e,problem:Ls(e)}})}var N0=(t,o=0,n=1)=>Math.min(n,Math.max(o,t)),Bt=t=>t*t*(3-2*t),de=(t,o,n)=>t+(o-t)*n,ue=(t,o,n,e,s)=>o+(e-o)*Bt(t)+t*(1-t)*((1-t)*n-t*s),Wo=([t,o],n)=>[t*Math.cos(n)-o*Math.sin(n),t*Math.sin(n)+o*Math.cos(n)],Ko=([t,o])=>Math.atan2(-o,-t),na=(t,o)=>[t[0]+o[0],t[1]+o[1]],go=(t,o)=>[t[0]-o[0],t[1]-o[1]],Bs=(t,o)=>[t[0]*o,t[1]*o],me=t=>Math.hypot(t[0],t[1]);function aa(t,{fore:o,hind:n}){let e=Object.fromEntries(t.map(([c,,a])=>[c,a])),s=(c,a,{sole:[i,r],...f})=>({bones:c,after:a,front:c.length===2,aside:e[c[c.length-1]][0],joints:c.map(l=>e[l].slice(1)),heel:[0,i],toe:[0,r],sole:[0,(i+r)/2],...f});return{middle:e[1].slice(1),legs:[s([5,6],.25,o),s([7,8],.75,o),s([9,10,13],0,n),s([11,12,14],.5,n)]}}function Ps(t,{middle:o},{height:n,ahead:e=0,pitch:s},[c,a,i=0],r,f,l=0){let{joints:h,front:p}=t,d=na([o[0]+n,o[1]+e],Wo(go(h[0],o),s)),w=p?N0(.16*(a-e-t.sole[1]),-.05,.05):0,y=[d[0],d[1]+w],x=t.flat*r+f,M=x>r?t.toe:t.heel,k=M[1]-t.sole[1],T=na([y[0]-Math.hypot(y[0]-c,i)-Math.tan(r)*k,a+k],Wo(go(h[h.length-1],M),x)),F=go(T,y),I=me(F),L=Math.atan2(i,y[0]-c);if(p){let o0=go(h[1],h[0]),n0=de(me(o0)-I,.055,l),_=Ko(F)-Ko(o0);return[_-s,x-_,...Wo(na(Bs(F,-n0/I),[0,w]),-s),L]}let[S,U]=[go(h[1],h[0]),go(h[2],h[1])],[E,C]=[me(S),me(U)],[g,D]=[.9*(E+C),.07*(E+C)],B=I<g?Math.max(I,Math.abs(E-C)+.02):g+D*(1-Math.exp((g-I)/D)),z=Ko(F),G=z-Math.acos((E*E+B*B-C*C)/(2*E*B)),q=Ko(go(Wo([-B,0],z),Wo([-E,0],G))),[Q,W]=[G-Ko(S),q-Ko(U)];return[Q-s,W-Q,x-W,...Wo(Bs(F,Math.max(0,I-B)/I),-s),L]}function _s({legs:t},o,n){let[e,s]=[t[0].sole[1],t[2].sole[1]];return{height:o+(n-o)*e/(e-s),ahead:0,pitch:Math.atan2(n-o,e-s)}}function qs({legs:t},o,n){let[e,s]=[t[0],t[2]].map(i=>n*(-.014+.007*Math.cos(4*Math.PI*(o-i.after-.3)))),[c,a]=[t[0].joints[0][1],t[2].joints[0][1]];return{height:de(s,e,-a/(c-a)),pitch:Math.atan2(s-e,c-a)}}function x1(t){let o=[],n=a=>t[N0(a,0,t.length-1)];for(let a=0;a<t.length-1;a++){let[i,r,f,l]=[n(a-1),n(a),n(a+1),n(a+2)];for(let h=0;h<16;h++){let p=h/16;o.push([0,1].map(d=>.5*(2*r[d]+(f[d]-i[d])*p+(2*i[d]-5*r[d]+4*f[d]-l[d])*p*p+(3*r[d]-i[d]-3*f[d]+l[d])*p*p*p)))}}o.push(n(t.length-1));let e=[0];for(let a=1;a<o.length;a++)e.push(e[a-1]+me(go(o[a],o[a-1])));let s=e[e.length-1],c=a=>{let i=1;for(;i<e.length-1&&e[i]<a;)i+=1;let r=N0((a-e[i-1])/Math.max(1e-6,e[i]-e[i-1]));return[0,1].map(f=>de(o[i-1][f],o[i][f],r))};return{length:s,at(a){let[i,r]=c(a),[f,l]=c(Math.max(0,a-.07)),[h,p]=c(Math.min(s,a+.07));return[i,r,Math.atan2(h-f,p-l)]}}}var Ke=t=>t-2*Math.PI*Math.round(t/(2*Math.PI)),M1=1.1,g1=.6;function Je(t,{speed:o,from:n,to:e}){let{length:s,at:c}=x1(t),[a,i]=[Math.abs(Ke(c(0)[2]-n)),Math.abs(Ke(e-c(s)[2]))].map(h=>Math.max(g1,h/M1)),r=Math.max(a+i,s/o+(a+i)/2),f=s/(r-(a+i)/2),l=h=>h*h*h*(1-h/2);return{lasts:r,at(h){let p=N0(h,0,r),d=r-p,[w,y]=[N0(p/a),N0(d/i)],x=f*(a*l(w)+Math.max(0,Math.min(p,r-i)-a)+i*(.5-l(y))),[M,k,T]=c(x),F=n+Ke(T-n)*Bt(w);return{x:M,z:k,yaw:F+Ke(e-F)*Bt(1-y),walk:f/o*Math.min(Bt(w),Bt(y))}}}}var $e=.33,je=(t,o,n)=>((1.17-(o-t)/n)%1+1)%1;function Os({legs:t},o,{begin:n,end:e,period:s,first:c,at:a,unit:i}){return t.map(r=>{let f=n+(r.after-c)*s,l=Math.floor((o-f)/s),h=k=>f+(k+.6)*s,p=k=>{let T=f+(k+.3)*s,F=a(h(k-1)<n-.5*(1-.6)*s?n:N0(T,n,e)),[I,L]=[Math.cos(F.yaw),Math.sin(F.yaw)],S=r.sole[1]+r.under*F.walk;return[F.x+(I*r.aside+L*S)*i,F.z+(-L*r.aside+I*S)*i]},d=p(l),w=Math.max(h(l),n);if(o<=w)return{x:d[0],z:d[1],air:0,step:0};let y=p(l+1),x=N0((o-w)/(f+(l+1)*s-w)),M=Bt(x);return{x:de(d[0],y[0],M),z:de(d[1],y[1],M),air:x,step:Math.hypot(y[0]-d[0],y[1]-d[1])/i}})}function Us(t,o,n,e,s){return t.legs.map((c,a)=>{let[i,r,f,l,h]=s[a],p=r-(o.ahead||0)-c.sole[1]-c.under*e,d=Math.min(1,h/.45),w=(p>0?-.1*Bt(N0(p/.25)):c.push*Bt(N0((-p-.05)/.23)))+c.fold*d*Math.sin(Math.PI*l**.72)**2;return Ps(c,t,o,[i+.05*d*Math.sin(Math.PI*l**.85)**2,r,f],n,w,d*Bt(N0(Math.min(l,1-l)/.3)))})}function sa(t,o,n,e){let s=0;for(;s<t.length-2&&o>t[s+1][0];)s+=1;let c=(l,h)=>l===0?n[h]:l===t.length-1?e[h]:(t[l+1][h+1]-t[l-1][h+1])/(t[l+1][0]-t[l-1][0]),[a,i]=[t[s],t[s+1]],r=i[0]-a[0],f=N0((o-a[0])/r);return a.slice(1).map((l,h)=>ue(f,l,c(s,h)*r,i[h+1],c(s+1,h)*r))}var Jo={in:{times:[.148,.2,.535,.195],turned:[-.327,-.618,-.039],low:-.055,high:.082,met:.002,settles:.9,early:.14,late:.046,lean:.074,tucked:[[.22,-.416,2.147],[.774,-.832,1.062]],trailed:[[.241,.708,.579,-.449],[.724,-.846,.944,-1.016]]},over:{times:[.12,.15,.344,.197],turned:[-.219,-.648,.055],low:-.05,high:.075,met:.004,settles:.905,early:.008,late:.073,lean:.01,tucked:[[.276,.102,1.841],[.7,-.929,1.124]],trailed:[[.304,.49,.646,-.537],[.693,-.563,.989,-1.081]]},out:{times:[.129,.157,.441,.208],turned:[-.363,-.9,.096],low:-.069,high:.125,met:-.006,settles:.807,early:.09,late:.08,lean:-.235,tucked:[[.214,-.423,2.2],[.722,-1.175,.978]],trailed:[[.241,.393,1.062,-.628],[.764,-.636,1.282,-1.067]]},joy:{times:[.178,.157,.28,.17],turned:[-.162,-.385,.068],low:-.036,high:.02,met:.001,settles:.892,early:.001,late:.043,lean:.002,tucked:[[.351,-.398,1.012],[.697,-.403,.708]],trailed:[[.394,.304,.398,-.337],[.695,-.012,.596,-.604]]}},ra=({times:t})=>t.reduce((o,n)=>o+n);function ca(t,o,{far:n,from:e,to:s,body:c}){let{times:[a,i,r,f],turned:l,low:h,high:p,met:d,settles:w,early:y,late:x,tucked:M,trailed:k}=o,[T,F]=[e.stance,s.stance],I=a+i,L=I+r,S=.05*Math.min(1,n),U=(n+S)/(i/2+r+f/3),E=F.height+d,C=(E-T.height-p)/r+9.8*r/2,g=(l[2]+F.pitch-l[1])/r,D=W=>{if(W<a){let N=Bt(N0(W/a));return{ahead:-S*N,height:T.height+h*N,pitch:T.pitch+(l[0]-T.pitch)*N}}if(W<I){let N=(W-a)/i;return{ahead:-S+U*i*N*N/2,height:ue(N,T.height+h,0,T.height+p,C*i),pitch:ue(N,l[0],0,l[1],g*i)}}if(W<L){let N=W-I;return{ahead:U*i/2-S+U*N,height:T.height+p+C*N-9.8*N*N/2,pitch:l[1]+g*N}}let o0=N0((W-L)/f),[n0,_]=[w*f,N0(o0/w)];return{ahead:n-U*f/3*(1-o0)**3,height:ue(_,E,(C-9.8*r)*n0,F.height,0),pitch:ue(_,l[2]+F.pitch,g*n0,F.pitch,0)}},B=(W,o0,n0,_)=>{let N=D(n0),[J,Y,p0=0]=(_?s:e).feet[o0],Z=W.front?_?0:.3*Bt(N0((n0-a+y+.1)/.1)):_?o.lean*(1-Bt(N0((n0-L-x)/(f-x)))):n0<a?-.12*Bt(N0(n0/a)):-.12+.92*N0((n0-a)/i)**1.6;return Ps(W,c,N,[J,Y+(_?n:0),p0],(_?F:T).pitch,Z)},z=c.legs.map((W,o0)=>{let n0=o0%2?W.front?.02:.016:0,[_,N]=W.front?[a-y+n0,L+.03+n0]:[I-.012+n0,L+x+n0];if(t<=_||t>=N)return B(W,o0,t,t>=N);let J=N-_,Y=.004,[p0,Z]=[B(W,o0,_,!1),B(W,o0,N,!0)],[v0,l0]=[B(W,o0,_-Y,!1),B(W,o0,N+Y,!0)],R0=5;return sa([[0,...p0],...(W.front?M:k).map(f0=>[...f0,0,0,0]),[1,...Z]],(t-_)/J,p0.map((f0,h0)=>N0((f0-v0[h0])/Y*J,-R0,R0)),Z.map((f0,h0)=>N0((l0[h0]-f0)/Y*J,-R0,R0)))}),{ahead:G,height:q,pitch:Q}=D(t);return{gone:G,height:q,pitch:Q,legs:z,push:Math.sin(Math.PI*N0((t-a)/(i+.6*r))),reach:Math.sin(Math.PI*N0((t-I-.5*r)/(.5*r+f)))}}var Y0=(t,o=0,n=1)=>Math.min(n,Math.max(o,t)),Ct=t=>t*t*(3-2*t),co=(t,o,n)=>t+(o-t)*n,pe=t=>t-2*Math.PI*Math.round(t/(2*Math.PI)),Ns=(t,o,n,e,s)=>o+(e-o)*Ct(t)+t*(1-t)*((1-t)*n-t*s),w1=(t,o,n)=>Math.min(t,o)-(n>0?Math.max(0,n-Math.abs(t-o))**2/(4*n):0),Ht={heel:-.08,ball:.105,toe:.185},Hs=.09,ia=.1,Gs=.092,y1=.8303,fa=[.002,.002],$o={on:.66,over:.56,first:.6},b1=1,ve={on:.42,over:.56,round:.35},E1=.78,A1=.3,F1=.62,k1=.26,z1=.042,T1=.017,C1=.032,Ve=.05,S1=.07,D1=9,Ye=.02,Ws=.16,I1=.06;function Js(t,o,n,e,s){let c=[0,.3333333333333333,.6666666666666666,1].map(i=>{let r=co(Ht.heel,Ht.toe,i);return[r,e(t+Math.sin(n)*r*s,o+Math.cos(n)*r*s)/s]}),a=Math.atan2(c[0][1]-c[3][1],Ht.toe-Ht.heel);return{x:t,z:o,yaw:n,y:Math.max(...c.map(([i,r])=>r+Math.tan(a)*i)),slope:a}}function jo(t){let o=t>0?co(Ht.ball,Ht.toe,Ct(Y0(t/.3))):Ht.heel,[n,e]=[Math.cos(t),Math.sin(t)];return{up:Hs*n+o*e,ahead:o+Hs*e-o*n}}function Xe({x:t,z:o,yaw:n,y:e,slope:s},c,a){let{up:i,ahead:r}=jo(c),f=(i*Math.sin(s)+r*Math.cos(s))*a;return{x:t+Math.sin(n)*f,z:o+Math.cos(n)*f,y:e+i*Math.cos(s)-r*Math.sin(s),yaw:n,pitch:s+c}}function $s(t,{x:o,z:n,yaw:e},s,c,a){let[i,r]=t.map((f,l)=>{let h=l?-Gs:Gs,p=f.x-o-Math.cos(e)*h*s,d=f.z-n+Math.sin(e)*h*s;return f.y+Math.sqrt(Math.max(.01,(y1-c)**2-(p*p+d*d)/(s*s)))});return w1(i,r,a)}function ua(t,o,n,e=0){let s=[ia,-ia].map(c=>Xe(Js(t.x+Math.cos(t.yaw)*c*n,t.z-Math.sin(t.yaw)*c*n,t.yaw,o,n),e,n));return{feet:s,hips:$s(s,t,n,fa[0],0)}}function L1(t,o,n,e){let[s,c]=[o,n].map(l=>Math.abs(l)>.05?Math.ceil(Math.abs(l)/b1):0),a=[],i=(l,h,p,d=null)=>a.push({at:l,a:h,b:p,over:d,takes:d?ve.over:ve.round}),r=e.map(l=>({hurdle:l,near:l.at-l.wide-Ht.toe-.02,beyond:l.at+l.wide-Ht.heel+.02})),f=r.length?Math.min(0,r[0].near):0;for(let l=1;l<s;l++)i(f,l/s,0);if(t>.05&&t<.6&&c>1&&!e.length){for(let l=1;l<=c;l++)i(Math.min(t,t*l/2),1,l/c);return i(t,1,1),a}if(t>.05){let l=e.length?$o.over:$o.on,h=t/(Math.max(1,Math.ceil(t/l+1-$o.first))-1+$o.first),p=f;for(;t-p>.02;){let d=r.find(({beyond:x})=>x-p>.02),w=e.length?p+$o.over:p+h*(p===f?$o.first:1),y=d&&p>d.near-.02;p=Math.min(t,y?Math.max(d.beyond,Math.min(w,t)):d?Math.min(w,d.near):w),i(p,1,0,y?d.hurdle:null),a[a.length-1].takes=y?ve.over:ve.on}}else i(0,1,0);if(c){a[a.length-1].b=1/c;for(let l=2;l<=c;l++)i(t,1,l/c)}return i(t,1,1),a.forEach((l,h)=>{let p=h<2?0:a[h-2].at,d=r.find(({hurdle:w})=>p<w.at&&l.at>w.at);d&&(l.over=d.hurdle,l.takes=ve.over)}),a}function js({from:t,to:o,faces:[n,e],unit:s,floor:c,hurdles:a=[]}){let i=Math.hypot(o[0]-t[0],o[1]-t[1])/s,r=i>.05?Math.atan2(o[0]-t[0],o[1]-t[1]):e,[f,l]=i>.05?[pe(r-n),pe(e-r)]:[pe(e-n),0],h=a.filter(({x:_})=>(_-t[0])*(_-o[0])<0).map(({x:_,...N})=>({...N,at:Math.abs(_-t[0])/s})),p=L1(i,f,l,h.sort((_,N)=>_.at-N.at)),d=p.length,w=(Math.abs(f)>.3?f:l)<0?1:0,y=[],x=[];p.reduce((_,{takes:N},J)=>(y[J]=_,x[J]=_+N*E1,_+N),Ws);let M=[{at:0,a:0,b:0},{at:0,a:0,b:0},...p],k=M.map(({at:_},N)=>N<2?0:Y0(Math.abs(_-M[N-1].at)/.6)),T=({a:_,b:N})=>n+f*_+l*N,F=M.map((_,N)=>{let J=T(_),Y=((N+w)%2?-1:1)*(ia-(N>d-1?0:.028*k[N]))*s;return Js(t[0]+Math.sin(r)*_.at*s+Math.cos(J)*Y,t[1]+Math.cos(r)*_.at*s-Math.sin(J)*Y,J,c,s)}),I=_=>[(M[_].at+M[_+1].at)/2,(T(M[_])+T(M[_+1]))/2],L=[[Ws/2,...I(0)],...p.map((_,N)=>[x[N],...I(N+1)])],S=x[d-1]+I1,U=_=>{let[N,J]=sa(L,Y0(_,L[0][0],x[d-1]),[0,0],[0,0]),Y=p.findIndex((p0,Z)=>_<x[Z]);return{x:t[0]+Math.sin(r)*N*s,z:t[1]+Math.cos(r)*N*s,yaw:J,walk:_<=0||Y<0?0:co(Y?Math.max(k[Y+1],k[Y+2]):0,Y<d-1?Math.max(k[Y+2],k[Y+3]):0,Ct(Y0((_-(Y?x[Y-1]:0))/(x[Y]-(Y?x[Y-1]:0)))))}},E=_=>.2+(F1-.2)*k[_+1],C=_=>Math.min(k1,y[_]),g=_=>A1*k[_+2],D=(_,N)=>{let J=_<2?1/0:N-x[_-2],Y=_<d?Y0(1-(y[_]-N)/C(_)):0;return Xe(F[_],(_<2?0:-g(_-2)*(1-Ct(Y0(J/.12))))+(_<d?E(_)*Y*Y:0),s)},B=_=>Ct(Y0(_/.36))*Ct(Y0((1-_)/.36)),z=(_,N,J)=>{let Y=x[_]-y[_],[p0,Z,{over:v0}]=[E(_),-g(_),p[_]],[l0,R0]=[Xe(F[_],p0,s),Xe(F[_+2],Z,s)],f0=Math.hypot(R0.x-l0.x,R0.z-l0.z)/s,h0=(jo(p0).ahead-jo(p0*(1-.02/C(_))**2).ahead)/.02*Y,j0=v0?Ct(Y0((N-.1)/.8)):Ns(N,0,Math.min(1,h0/Math.max(.05,f0)),1,0),it=Ns(N,p0,Math.min(1.6,2*p0*Y/C(_)),Z,0)-(v0?.35*Math.sin(Math.PI*N)**2:0),Yt=co(F[_].slope,F[_+2].slope,Ct(N)),[Wt,Kt,u0]=[co(l0.x,R0.x,j0),co(l0.z,R0.z,j0),l0.yaw+pe(R0.yaw-l0.yaw)*Ct(N)],zt=co(l0.y,R0.y,j0)-co(jo(p0).up,jo(Z).up,j0),ft=z1*Math.sin(Math.PI*N)**2+(v0?(v0.high+.045)*Ct(Y0(N/.4))*Ct(Y0((1-N)/.38)):0);return{x:Wt,z:Kt,y:zt+J*B(N)+jo(it).up+ft,yaw:u0,pitch:Yt+it,sunk:Math.max(...[Ht.heel,0,Ht.ball,Ht.toe].map(Tt=>c(Wt+Math.sin(u0)*Tt*s,Kt+Math.cos(u0)*Tt*s)/s+Math.tan(Yt)*Tt))-zt}},G=p.map((_,N)=>Array.from({length:17},(J,Y)=>.1+.05*Y).reduce((J,Y)=>Math.max(J,z(N,Y,0).sunk/B(Y)),0)),q=(_,N)=>{let J=(_+w)%2-2;for(;J+2<d&&y[J+2]<=N;)J+=2;return J<0||N>=x[J]?D(J+2,N):z(J,(N-y[J])/(x[J]-y[J]),G[J])},Q=Array.from({length:Math.ceil(S/Ye)+1},(_,N)=>{let J=Math.min(S,N*Ye),Y=Ct(Y0(J/.2))*Ct(Y0((S-J)/.2));return $s([q(0,J),q(1,J)],U(J),s,fa[0]+fa[1]*Y,.03*Y)}),W=Q.map((_,N)=>Q.reduce((J,Y,p0)=>Math.min(J,Y+D1/2*((N-p0)*Ye)**2),1/0)),o0=W.map((_,N)=>{let J=Math.min(4,N,W.length-1-N),[Y,p0]=[0,0];for(let Z=-J;Z<=J;Z++){let v0=J+1-Math.abs(Z);Y+=v0*W[N+Z],p0+=v0}return Y/p0}),n0=_=>{let N=Y0(_/Ye,0,o0.length-1),J=Math.min(o0.length-2,Math.floor(N));return co(o0[J],o0[J+1],N-J)};return{lasts:S,at(_){let N=U(_),J=[q(0,_),q(1,_)],Y=l0=>l0<d-1?y[l0+1]:S+Ve,p0=y.findIndex((l0,R0)=>_>=l0-Ve&&_<Y(R0)-Ve),Z=p0<0?0:((p0+w)%2?1:-1)*Math.sin(Math.PI*Y0((_-y[p0]+Ve)/(Y(p0)-y[p0])))*(.35+.65*N.walk),v0=((J[0].x-J[1].x)*Math.sin(N.yaw)+(J[0].z-J[1].z)*Math.cos(N.yaw))/s;return{...N,feet:J,hips:n0(_),lead:pe(U(_+.24).yaw-N.yaw)*Ct(Y0(_/.24)),sway:T1*Z,list:C1*Z,twist:-S1*Y0(v0/.6,-1,1),swing:v0}}}}var ha=(t,o)=>[t[1]*o[2]-t[2]*o[1],t[2]*o[0]-t[0]*o[2],t[0]*o[1]-t[1]*o[0]],R1=(t,o)=>t[0]*o[0]+t[1]*o[1]+t[2]*o[2],Lo=(t,o)=>t.map(n=>n*o),B1=(t,o)=>t.map((n,e)=>n+o[e]),Do=(t,o)=>t.map((n,e)=>n-o[e]),Io=t=>Lo(t,1/(Math.hypot(...t)||1)),la=(t,o)=>Array.from({length:9},(n,e)=>t[e/3|0]*o[e%3]+t[(e/3|0)+3]*o[e%3+3]+t[(e/3|0)+6]*o[e%3+6]),Ks=(t,o,n,e)=>{let[s,c]=[ha(t,o),ha(n,e)];return Array.from({length:9},(a,i)=>n[i/3|0]*t[i%3]+e[i/3|0]*o[i%3]+c[i/3|0]*s[i%3])};function Vs(t,o,n,e,{at:s,yaw:c,pitch:a,knee:i}){let r=t.bone(o),f=[r[0],r[1],r[2],r[4],r[5],r[6],r[8],r[9],r[10]],l=W=>[0,1,2].map(o0=>f[o0]*W[0]+f[o0+3]*W[1]+f[o0+6]*W[2]),h=Do(l(Do(s,[r[3],r[7],r[11]])),e[0]),[p,d]=[Do(e[1],e[0]),Do(e[2],e[1])],[w,y]=[Math.hypot(...p),Math.hypot(...d)],x=Y0(Math.hypot(...h),Math.abs(w-y)+.02,w+y-1e-4),M=Io(h),k=l([Math.sin(i),0,Math.cos(i)]),T=Io(Do(k,Lo(M,R1(k,M)))),F=Math.acos(Y0((w*w+x*x-y*y)/(2*w*x),-1,1)),I=B1(Lo(M,Math.cos(F)),Lo(T,Math.sin(F))),L=Io(Do(Lo(M,x),Lo(I,w))),S=Io(ha(T,M)),U=W=>Io(Do([1,0,0],Lo(W,W[0]))),[E,C]=[Io(p),Io(d)],[g,D]=[Ks(E,U(E),I,S),Ks(C,U(C),L,S)],[B,z,G,q]=[Math.cos(a),Math.sin(a),Math.cos(c),Math.sin(c)],Q=la(f,[G,q*z,q*B,0,B,-z,-q,G*z,G*B]);t.orient(n[0],g),t.orient(n[1],la(g,D)),t.orient(n[2],la(D,Q))}var Qs=t=>Math.min(1,Math.max(0,t)),P1=t=>t*t*(3-2*t),W0=(t,o,n)=>P1(Qs((n-t)/(o-t))),Ro=(t,o,n,e)=>e<o?W0(t,o,e):1-W0(o,n,e),wo=7,xe=.72,Qe=3,Ys=.85,_1=[[1.83,1.05],[1.68,.79],[1.665,.56],[1.785,.425]],q1=[[1.77,-.03],[1.68,.38],[1.69,.77]],O1=[[1.86,-.2],[1.915,.005]],ma=.55,Xs=.09,U1=.16;function da([t,o],n,e,s,c,{speed:a,period:i,unit:r}){let f=e[e.length-1],l=Math.atan2(s[0]-f[0],s[1]-f[1]),h=Je([[t,o],...e],{speed:a,from:n,to:l}),p=c+h.lasts;return{end:p+$e*i,yaw:l,at:f,roam:{begin:c,end:1/0,period:i,first:je(c,p,i),at:d=>h.at(d-c),unit:r},walk:(d,w)=>Object.assign(w,h.at(d-c))}}function Zs(t,o,n,e,{speed:s,period:c,unit:a}){let i=L=>L.map(([S,U])=>[t*S,U]),r=!!o.w,l=!!o.c?da(o.g,n,i(_1),o.c,.45,{speed:s.g,period:c.g,unit:a}):null,h=l?l.end+.4:0,p=l?Math.hypot(o.c[0]-l.at[0],o.c[1]-l.at[1]):0,d=l?[l.at[0]+Math.sin(l.yaw)*.14,l.at[1]+Math.cos(l.yaw)*.14]:[o.g[0]+Math.sin(n)*.17,o.g[1]+Math.cos(n)*.17],w=null,y=1/0;if(r){let L=i(l?O1:q1),S={speed:s.w*Ys,period:c.w/Ys,unit:a},U=da(o.w,n,L,d,0,S);w=da(o.w,n,L,d,Math.max(.55,h+Qe*xe-U.end-.2),S),y=w.end+.12}let x=l?{yaw:l.yaw,at:l.at}:{yaw:n,at:o.g},M=y+.3,k=M+.72,T=r&&(w.at[0]-x.at[0])*Math.cos(x.yaw)-(w.at[1]-x.at[1])*Math.sin(x.yaw)>0?1:-1,F=h+(r?Qe:wo)*xe,I={w(L,S){w.walk(L,S);let U=Ro(y-.16,y+.12,y+.85,L);S.prowl=W0(w.end-2.2,w.end-1.2,L)*(1-W0(y+.5,y+1.2,L)),S.lunge=U,S.jaws=Ro(y-.22,y-.02,y+.1,L)*.6-W0(y,y+.1,L)*(1-W0(y+.5,y+.8,L))*.12,S.shake=W0(y+.1,y+.2,L)*(1-W0(y+.45,y+.6,L)),S.sniff=Ro(k+.35,k+.9,k+2.4,L),S.ahead=(.09*U-.05*W0(y+.5,y+1.1,L))/a,S.notice=W0(0,.4,L)*(1-W0(w.end-2.4,w.end-1.6,L))},g(L,S){if(l){l.walk(L,S);let B=Math.min((r?Qe:wo)-1e-6,Math.max(0,(L-h)/xe)),z=B%1,G=L>h&&L<F?1:0,[q,Q]=[e[Math.max(0,Math.floor(B)-1)],e[Math.floor(B)]],W=W0(0,.18,z),o0=1-G*W*(1-W0(.3,.5,z));S.graze=W0(l.end-.15,h,L)*(1-W0(F,F+.6,L)),S.low=(B/wo)**.8,S.aim=-(q[0]+(Q[0]-q[0])*W),S.reach=p-(q[2]+(Q[2]-q[2])*W)-.022*o0,S.height=q[1]+(Q[1]-q[1])*W+.02*o0,S.gape=G*Ro(0,.17,.3,z),S.tug=G*Ro(.26,.42,.66,z),S.chew=Math.max(G*W0(.5,.62,z),W0(F,F+.4,L))*(r?1-W0(y-.1,y,L):1),S.ahead=.035*S.low*S.graze/a}if(!r)return;let U=Qs((L-M)/(k-M)),E=Math.max(0,L-k),C=L>k?.09*Math.exp(-7*E)*Math.abs(Math.sin(14*E)):0,g=Math.min(1.53,Math.PI/2*U**2.3)-C;S.startle=Ro(y-.55,y-.2,M+.3,L),S.away=T,S.graze*=1-W0(y-.5,y-.15,L),S.buckle=Ro(y,y+.25,k,L),S.fall=T*Math.max(0,g),S.slump=W0(k-.1,k+.45,L);let D=Xs*(1-Math.cos(g))+ma*Math.sin(g)*(1-.12*U);S.aside=-T*D,S.sunk=Math.max(ma*Math.cos(g)+Xs*Math.sin(g),U1)-ma},c(){}};return{end:r?k+2.6:F+.8,told:r?k+.25:h+2.2*xe,pose:(L,S,U)=>I[L](S,U),roams:{w:w&&w.roam,g:l&&l.roam},eaten(L){if(!l||L<=h)return 0;let S=Math.min(r?Qe:wo,(L-h)/xe),U=Math.floor(S);return U+(S>U?W0(.2,.32,S-U):0)},from:l?Math.atan2(l.at[0]-o.c[0],l.at[1]-o.c[1]):0}}var pa=(t,o)=>o.map(n=>Math.max(t,((t*(2.0404*n-.3324)-4.7951*n+.6417)*t+2.7552*n+.6903)*t));function Ze(t,o,n){let e=Math.imul(t,374761393)+Math.imul(o,668265263)+Math.imul(n,1274126177);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function k0(t,o,n){let e=Math.floor(t),s=Math.floor(o),c=Math.floor(n),a=t-e,i=o-s,r=n-c,f=a*a*(3-2*a),l=i*i*(3-2*i),h=r*r*(3-2*r),p=(w,y,x)=>w+(y-w)*x,d=w=>p(p(Ze(e,s,w),Ze(e+1,s,w),f),p(Ze(e,s+1,w),Ze(e+1,s+1,w),f),l);return p(d(c),d(c+1),h)*2-1}function va(t){let o=t.reduce((a,i)=>a+i.positions.length/3,0),n=new(o>65535?Uint32Array:Uint16Array)(t.reduce((a,i)=>a+i.indices.length,0)),e=(a,i,r)=>{if(!t.some(h=>h[a]))return null;let f=new Float32Array(o*i).fill(r),l=0;return t.forEach(h=>{h[a]&&f.set(h[a],l*i),l+=h.positions.length/3}),f},s=0,c=0;return t.forEach(a=>{for(let i=0;i<a.indices.length;i++)n[c+i]=a.indices[i]+s;s+=a.positions.length/3,c+=a.indices.length}),{positions:e("positions",3,0),normals:e("normals",3,0),indices:n,extra:e("extra",t[0].extra.length/(t[0].positions.length/3),0),skin:e("skin",4,1),flow:e("flow",3,0),open:e("open",1,1),dense:e("dense",1,0)}}var Ma=.4,Me=.02,rt=1024,N1=[[-.01,1,1.5,.14,.0034],[-.002,.6,1.2,.19,.0046],[.008,.32,.98,.23,.0056],[.034,.18,.8,.255,.0056],[.084,.26,.7,.225,.0048],[.142,.36,.64,.17,.0039],[.2,.42,.6,.115,.0031],[.252,.44,.56,.07,.0024]],tr=.0025,xa=160;function H1(t){let o=Mo(t),n=[],e=.004,s=new Uint16Array(xa*xa),c=[[],[],[],[]],a=0;function i([h,p,d,w,y,x,M,k]){let T=Math.max(3,Math.round(y/e)),F=[99,13,6.5,99][M],I=++a,L=M?C=>1-.97*C:C=>(.55+.45*Math.exp(-C*6))*(1-.72*C),S=F*(.7+.6*o()),U=o()<.5?1:-1,E=d;for(let C=0;C<T;C++){let g=C/T;E+=(x(g)-E)*.14+o.normal()*(M?.04:.006);let D=h+Math.sin(E)*e,B=p+Math.cos(E)*e,z=w*L(g),G=Math.floor((B+Me)/tr)*xa+Math.floor((D+Ma/2)/tr),q=s[G];if(n.push(h,p,D,B,z,w*L((C+1)/T)),M>1&&q&&q!==I&&(q!==k||C>5))return;if(s[G]=s[G]||I,h=D,p=B,M&&M<3&&C>S){let Q=U*(.75+.35*o()),W=E;c[M+1].push([h,p,E+Q,z*(M===1?.46:.6),(M===1?.13:.06)*(.6+.8*o())*(1-.4*g),o0=>W+Q*(1-.35*o0),M+1,I]),E-=U*.13,U=-U,S=C+F*(.7+.6*o())}}}i([0,-Me,0,.0125,.37,h=>.05*Math.sin(h*5),0,0]);let r=n.slice(),f=h=>r[Math.min(r.length-6,6*Math.max(0,Math.round((h+Me)/e)))];[1,-1].forEach(h=>{N1.forEach(([p,d,w,y,x])=>{let M=p+(h<0?.015:0)+.006*o(),k=.92+.16*o();c[1].push([f(M)+h*.002,M,h*d,x,y*(.92+.16*o()),T=>h*(d+(w*k-d)*T),1,1])})});let l=0;return c.forEach((h,p)=>{l=p===3?n.length/6:l;for(let d=0;d<h.length;d++)i(h[d])}),{strokes:new Float32Array(n),coarse:l}}var ga=`
const float PIECE = ${Ma.toFixed(3)};
const float BELOW = ${Me.toFixed(3)};
`,G1=`${et}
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
`,W1=`${et}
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
`,K1=`${et}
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
`,J1=`${et}
in vec2 vUv;
layout(location = 0) out vec4 outColor;
uniform sampler2D uHeights;
${ga}
float height(vec2 uv) {
vec3 h = textureLod(uHeights, uv, 0.0).rgb;
return (mix((h.r - 0.5), 0.0, 0.6 * h.b) + h.g) * 12.0;
}
void main() {
vec2 e = 1.0 / vec2(${2*rt}.0, ${rt}.0);
float texel = PIECE * 1000.0 / ${rt}.0;
vec2 slope = vec2(height(vUv + vec2(e.x, 0.0)) - height(vUv - vec2(e.x, 0.0)), height(vUv + vec2(0.0, e.y)) - height(vUv - vec2(0.0, e.y))) / (2.0 * texel);
vec3 h = textureLod(uHeights, vUv, 0.0).rgb;
outColor = vec4(clamp(slope * 0.5 + 0.5, 0.0, 1.0), h.b, h.r);
}
`;function or(t,o=3){let{gl:n}=t,e=H1(o);n.activeTexture(n.TEXTURE15);let s=dt(n,{width:2*rt,height:rt,internalFormat:n.RGBA8,format:n.RGBA,type:n.UNSIGNED_BYTE,filter:n.LINEAR_MIPMAP_LINEAR}),c=[t.link(ro,G1),t.link(W1,K1),t.link(ro,J1,{uHeights:15})];return n.bindTexture(n.TEXTURE_2D,null),t.once(()=>$1(t,e,s,c)),s}function $1({gl:t,caps:o},{strokes:n,coarse:e},s,c){t.activeTexture(t.TEXTURE15);let a=dt(t,o.floatTargets?{width:2*rt,height:rt,internalFormat:t.RGBA16F,format:t.RGBA,type:t.HALF_FLOAT,filter:t.NEAREST}:{width:2*rt,height:rt,internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE,filter:t.NEAREST}),i=[Ut(t,a),Ut(t,s)],r=Ot(t,t.ARRAY_BUFFER,n),f=ws(t,[{buffer:r,location:0,size:4,stride:24,offset:0,divisor:1},{buffer:r,location:1,size:2,stride:24,offset:16,divisor:1}]),l=t.createVertexArray(),h=t.getExtension("EXT_texture_filter_anisotropic");t.disable(t.DEPTH_TEST),t.disable(t.CULL_FACE),t.disable(t.BLEND),t.bindFramebuffer(t.FRAMEBUFFER,i[0]),[1,0].forEach((p,d)=>{t.viewport(d*rt,0,rt,rt),t.useProgram(c[0].program),t.uniform1f(c[0].uniforms.uHead,p),t.bindVertexArray(l),t.drawArrays(t.TRIANGLES,0,3)}),t.enable(t.BLEND),t.blendEquation(t.MAX),t.useProgram(c[1].program),t.bindVertexArray(f),[e,n.length/6].forEach((p,d)=>{t.viewport(d*rt,0,rt,rt),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,p)}),t.blendEquation(t.FUNC_ADD),t.disable(t.BLEND),t.viewport(0,0,2*rt,rt),t.bindFramebuffer(t.FRAMEBUFFER,i[1]),t.useProgram(c[2].program),t.bindTexture(t.TEXTURE_2D,a),t.bindVertexArray(l),t.drawArrays(t.TRIANGLES,0,3),t.bindTexture(t.TEXTURE_2D,s),t.generateMipmap(t.TEXTURE_2D),h&&t.texParameterf(t.TEXTURE_2D,h.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,t.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindVertexArray(null),i.forEach(p=>t.deleteFramebuffer(p)),c.forEach(p=>t.deleteProgram(p.program)),t.deleteVertexArray(f),t.deleteVertexArray(l),t.deleteBuffer(r),t.deleteTexture(a),t.enable(t.DEPTH_TEST),t.enable(t.CULL_FACE)}var j1=[0,.131,0],V1=.117,Y1=1.07,tn=.2,er=[[.02,.245,.085,.066],[-.07,.19,.095,.062],[.075,.175,.09,.066],[0,.16,.085,.074],[-.05,.255,0,.092],[.075,.235,-.02,.098],[-.01,.215,-.075,.118]];var X1=`
uniform sampler2D uLeaf;
const vec4 BITE[${wo}] = vec4[](${er.map(t=>`vec4(${t.map(o=>o.toFixed(4)).join(", ")})`).join(", ")});
const vec3 HEAD = vec3(${j1.map(t=>t.toFixed(4)).join(", ")});
float torn(vec3 d) {
return 0.075 * (sin(d.x * 7.0 + 1.3) * sin(d.y * 6.0 + 0.4) + 0.6 * sin(d.z * 11.0 + d.y * 9.0));
}


float bitten(vec3 p, float grown, int but) {
float taken = uColor[15].r;
float d = 1.0;
for (int k = 0; k < ${wo}; k++) {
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

if (vSkin.x >= taken) {
discard;
}
vec3 q = (vLocal - HEAD) / vec3(1.0, ${Y1.toFixed(3)}, 1.0);
float r = length(q);
float wave = noise3(vLocal * 42.0) * 0.011 + noise3(vLocal * 95.0) * 0.004;
float layers = (r + wave) / 0.0068;

float wide = fwidth(layers);
if (r > ${(V1-.006).toFixed(4)} || bitten(vLocal, 1.0, int(vSkin.x + 0.5)) < 0.0) {
discard;
}


vec3 up = vec3(0.0, ${Math.cos(tn).toFixed(4)}, ${(-Math.sin(tn)).toFixed(4)});
float high = dot(vLocal - HEAD, up) + HEAD.y;
float stalk = length(vLocal - HEAD - up * (high - HEAD.y)) - mix(0.021, 0.004, smoothstep(0.02, 0.17, high));
float leaf = abs(fract(layers) - 0.5) * 2.0;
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
float cut = 1.0 - smoothstep(0.012, 0.016, dot(vLocal - HEAD, vec3(0.0, ${Math.cos(tn).toFixed(4)}, ${(-Math.sin(tn)).toFixed(4)})) + HEAD.y);
colour.rgb *= mix(vec3(1.0), vec3(0.5, 0.36, 0.2), cut);
return;
}
vec3 p = vec3(uColor[15].g * vLocal.x - uColor[15].b * vLocal.z, vLocal.y, uColor[15].b * vLocal.x + uColor[15].g * vLocal.z);
bool head = vMaterial == 0;
float edge = taken > 0.0 ? bitten(p, head ? 1.0 : 1.32, -1) : 1.0;

vec4 leaf = texture(uLeaf, vec2(clamp(vSkin.x, 0.004, 0.996) * 0.5 + (head ? 0.0 : 0.5), vSkin.y));
vec3 dpdx = dFdx(vWorld);
vec3 dpdy = dFdy(vWorld);
vec2 dx = dFdx(vSkin.xy);
vec2 dy = dFdy(vSkin.xy);
float rim = fwidth(vSkin.z);
if (edge < 0.0) {
discard;
}
vec2 slope = (leaf.xy - 0.5) * 2.0;
bool inside = !gl_FrontFacing;
vec3 r1 = cross(dpdy, n);
vec3 r2 = cross(n, dpdx);
float side = sign(dot(dpdx, r1));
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

colour.rgb = mix(colour.rgb, vec3(0.66, 0.84, 0.28), 0.8 * smoothstep(0.0016 + rim, 0.0004, vSkin.z) * smoothstep(0.1, 0.3, vSkin.y));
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
`;var on={bites:er.map(([t,o,n])=>[t,o,n]),create(t,o){let{gl:n}=t,e=null,s=pt(t,o,{twoSided:!0,skin:X1,coat:!0,samplers:{uLeaf:10},bind(){n.activeTexture(n.TEXTURE10),n.bindTexture(n.TEXTURE_2D,e)}}),{draw:c,gpu:a,scale:i}=s,r=[1,1,1],f=0;return s.skeleton([[1,0,[0,0,0]],[2,1,[0,0,0]]]),s.scale=(l,h,p)=>{r.splice(0,3,l,h,p),i(l,h,p)},s.gpu=()=>{a(),e=or(t)},s.bite=(l,h=0)=>{f=l,s.material(15,{color:[l,Math.cos(h),Math.sin(h)]}),s.pose(2,0,h,0)},s.draw=l=>{if(l==="shadow"&&f>0){let h=f/wo;i(r[0]*(1-.3*h),r[1]*(1-.66*h),r[2]*(1-.3*h)),c(l),i(...r)}else c(l)},s.bite(0),s},dress(t,o){let n=o?.9:1;t.material(0,{color:[n,n,n],roughness:.36}),t.material(1,{color:[n,n,n],roughness:.45}),t.material(2,{color:[n,n,n],roughness:.42}),t.material(3,{color:[.62*n,.72*n,.36*n],roughness:.6})}};var jt=Go(1,22,14);var x0=(t,o)=>[t[0]+o[0],t[1]+o[1],t[2]+o[2]],m0=(t,o)=>[t[0]*o,t[1]*o,t[2]*o],xt=(t,o)=>t[0]*o[0]+t[1]*o[1]+t[2]*o[2],Mt=(t,o)=>[t[1]*o[2]-t[2]*o[1],t[2]*o[0]-t[0]*o[2],t[0]*o[1]-t[1]*o[0]],z0=t=>m0(t,1/(Math.hypot(...t)||1)),t0=(t,o,n)=>[t[0]+(o[0]-t[0])*n,t[1]+(o[1]-t[1])*n,t[2]+(o[2]-t[2])*n],en=t=>[-t[0],t[1],t[2]],St=t=>Math.min(1,Math.max(0,t)),R=(t,o,n)=>{let e=St((n-t)/(o-t));return e*e*(3-2*e)};var ge=1.8,nr=(t,o=0)=>(1-Math.min(1,Math.abs(t))**ge)*(1+o*t);function Bo([t,o,n],e,s){let c=[e-t*t*e,-o*t*e,-n*t*e],a=Math.hypot(...c),[i,r,f]=c.map(d=>d/a),l=[(o*f-n*r)*e,(n*i-t*f)*e,(t*r-o*i)*e],h=Math.cos(s),p=Math.sin(s);return[[t,o,n],[i*h+l[0]*p,r*h+l[1]*p,f*h+l[2]*p],[l[0]*h-i*p,l[1]*h-r*p,l[2]*h-f*p]]}var d0={length:1.7,beam:.55,sheer:.22,rise:.11,keel:-.24,rocker:.25,thickness:.025,floor:-.143},y0={seat:.5,oarlocks:.8,near:1.25,cabbage:.12,cargo:1,high:.2,lift:.09};function Vo(t){return d0.beam*Math.max(0,1-Math.abs(t)**2.4)**.62}var nn=(t,o)=>Math.sin((t/o-.5)*Math.PI);function Po(t,o,n){let{length:e,sheer:s,rise:c,keel:a,rocker:i}=d0,r=Math.max(0,Vo(t)-n),f=s+c*t*t,l=a*(1-i*t*t)+n;return[e*t,f-(f-l)*Math.sin(o)**1.5,r*Math.cos(o)]}var sr=`
float hullSide(vec2 p) {
float u = clamp(p.x / ${d0.length.toFixed(4)}, -1.0, 1.0);
float sheer = ${d0.sheer.toFixed(4)} + ${d0.rise.toFixed(4)} * u * u;
float keel = ${d0.keel.toFixed(4)} * (1.0 - ${d0.rocker.toFixed(4)} * u * u);
float down = pow(clamp((sheer - p.y) / (sheer - keel), 0.0, 1.0), 1.3333);
return ${d0.beam.toFixed(4)} * pow(max(0.0, 1.0 - pow(abs(u), 2.4)), 0.62) * sqrt(max(0.0, 1.0 - down));
}
`;function Q1(t){return Math.max(0,Vo(t/d0.length)-d0.thickness)}function an(t,o){let n=y0.oarlocks/d0.length;return[o*y0.oarlocks,d0.sheer+d0.rise*n*n+y0.lift,t*(Vo(n)-d0.thickness/2)]}function rr(t,o){let{sheer:n,rise:e,keel:s,rocker:c,thickness:a}=d0,i=n+e*t*t,r=(i-o)/(i-s*(1-c*t*t)-a);return r>=1?0:Math.max(0,Vo(t)-a)*Math.cos(Math.asin(Math.max(0,r)**(1/1.5)))}function Z1(){let t=we(),o=40,n=[];for(let e=0;e<=o;e++){let s=-1.45+2.9*e/o,c=rr(s/d0.length,d0.floor)*.97,a=d0.floor,i=d0.floor-.012;n.push([t.vertex([s,a,c],[0,1,0]),t.vertex([s,a,-c],[0,1,0]),t.vertex([s,a,c],[0,0,1]),t.vertex([s,i,c],[0,0,1]),t.vertex([s,a,-c],[0,0,-1]),t.vertex([s,i,-c],[0,0,-1])])}for(let e=0;e<o;e++){let[s,c]=[n[e],n[e+1]];t.quad(s[0],c[0],c[1],s[1],[0,1,0]),t.quad(s[2],c[2],c[3],s[3],[0,0,1]),t.quad(s[4],c[4],c[5],s[5],[0,0,-1])}return t.geometry()}function we(){let t=[],o=[],n=[];return{vertex(e,s){return t.push(e[0],e[1],e[2]),o.push(s[0],s[1],s[2]),t.length/3-1},quad(e,s,c,a,i){let r=y=>[t[y*3],t[y*3+1],t[y*3+2]],[f,l,h]=[r(e),r(s),r(c)],p=[l[0]-f[0],l[1]-f[1],l[2]-f[2]],d=[h[0]-f[0],h[1]-f[1],h[2]-f[2]],w=[p[1]*d[2]-p[2]*d[1],p[2]*d[0]-p[0]*d[2],p[0]*d[1]-p[1]*d[0]];w[0]*i[0]+w[1]*i[1]+w[2]*i[2]>=0?n.push(e,s,c,e,c,a):n.push(e,c,s,e,a,c)},geometry(){return{positions:new Float32Array(t),normals:new Float32Array(o),indices:t.length/3>65535?new Uint32Array(n):new Uint16Array(n),extra:null}}}}function ar(t,o){let s=we(),c=[],a=.001;for(let i=0;i<=56;i++){let r=nn(i,56),f=[];for(let l=0;l<=18;l++){let h=Math.PI*l/18,p=Po(r,h,t),d=Po(Math.min(1,r+a),h,t).map((T,F)=>T-Po(Math.max(-1,r-a),h,t)[F]),w=Po(r,Math.min(Math.PI,h+a),t).map((T,F)=>T-Po(r,Math.max(0,h-a),t)[F]),y=[w[1]*d[2]-w[2]*d[1],w[2]*d[0]-w[0]*d[2],w[0]*d[1]-w[1]*d[0]],x=(d0.sheer+d0.keel)/2,M=[0,p[1]-x,p[2]],k=Math.hypot(...y)||1;y=y.map(T=>T/k),y[1]*M[1]+y[2]*M[2]<0===o&&(y=y.map(T=>-T)),f.push({index:s.vertex(p,y),n:y})}c.push(f)}for(let i=0;i<56;i++)for(let r=0;r<18;r++){let f=c[i][r],l=f.n;s.quad(f.index,c[i+1][r].index,c[i+1][r+1].index,c[i][r+1].index,l)}return s.geometry()}function tl(){let o=we();return[0,Math.PI].forEach(n=>{let e=null;for(let s=0;s<=56;s++){let c=nn(s,56),a=o.vertex(Po(c,n,0),[0,1,0]),i=o.vertex(Po(c,n,d0.thickness),[0,1,0]);e&&o.quad(e[0],a,i,e[1],[0,1,0]),e=[a,i]}}),o.geometry()}function ol(t){let{length:o,beam:n,sheer:e,rise:s,thickness:c}=d0,a=we(),i=24,r=Q1(1.5),f=p=>o*(1-((Math.abs(p)+c)/n)**(1/.62))**(1/2.4),l=p=>e+s*(p/o)**2-.003,h=null;for(let p=0;p<=i;p++){let d=-1+2*p/i,w=f(d*r),y=Math.min(w,1.6-.1*d*d),x=[-t,0,0],M=[a.vertex([t*w,l(w),d*r],[0,1,0]),a.vertex([t*y,l(y),d*r],[0,1,0]),a.vertex([t*y,l(y),d*r],x),a.vertex([t*y,l(y)-.024,d*r],x)];h&&(a.quad(h[0],M[0],M[1],h[1],[0,1,0]),a.quad(h[2],M[2],M[3],h[3],x)),h=M}return a.geometry()}var ba={mesh(){let{length:t,sheer:o,rise:n,keel:e,rocker:s}=d0,c=f=>{let l=[];for(let h=0;h<=48;h++){let p=nn(h,48);l.push([t*p,o+n*p*p+.012,f*(Vo(p)+.008)])}return Nt(l,l.map(()=>.016),8)},a=f=>{let l=rr((Math.abs(f)+.11)/t,d0.floor+y0.high-.032);return[ta(.11,.016,l,.008,2),{at:[f,d0.floor+y0.high-.016,0]},[0,6]]},i=[[ar(0,!0),{},[0,0]],[ar(d0.thickness,!1),{},[0,1]],[tl(),{},[0,3]],[c(1),{},[0,3]],[c(-1),{},[0,3]],[Z1(),{},[0,2]],a(y0.seat),a(-y0.seat)];[-1,1].forEach(f=>{let l=e*(1-s)-.03,h=o+n+.055;i.push([ol(f),{},[0,3]],[ta(.03,(h-l)/2,.02,.009,2),{at:[f*(t+.012),(h+l)/2,0]},[0,5]])});let r=[];for(let f=0;f<=16;f++){let l=-1+2*f/16;r.push([t*l,e*(1-s*l*l)-.01,0])}return i.push([Nt(r,r.map(()=>.02),6),{},[0,3]]),[-1,1].forEach(f=>[-1,1].forEach(l=>{let[h,p,d]=an(l,f);i.push([Nt([[h,p-y0.lift,d],[h,p-.036,d]],[.012,.01],6),{},[0,4]],[zs(.036,.006,20,6),{at:[h,p,d],turn:[Math.PI/2,0,0]},[0,4]])})),$t(i)},lid(){let o=we(),n=null;for(let e=0;e<=56;e++){let s=nn(e,56),c=d0.sheer+d0.rise*s*s-.012,a=Math.max(0,Vo(s)-d0.thickness),i=o.vertex([d0.length*s,c,a],[0,1,0]),r=o.vertex([d0.length*s,c,-a],[0,1,0]);n&&o.quad(n[0],i,r,n[1],[0,1,0]),n=[i,r]}return $t([[o.geometry(),{},[0,0]]])}},oo={end:-.456,grip:-.406,blade:1.45,middle:.622,mesh(){return $t([[Nt([[0,0,oo.end+.019],[0,0,-.33]],[.019,.019],20),{},[0,1]],[Nt([[0,0,-.33],[0,0,.45],[0,0,1.24]],[.022,.024,.019],20),{},[0,0]],[Nt([[0,0,-.06],[0,0,.09]],[.028,.028],20),{},[0,1]],[jt,{at:[0,0,oo.blade],scale:[.01,.078,.25]},[0,0]]])}},Ea={joints:{tail:[0,0,-.07,0,1,0]},mesh(){let o=[[Co([[0,-.085],[.012,-.075],[.026,-.045],[.032,-.005],[.028,.035],[.017,.065],[0,.085]],18,1.2),{scale:[.72,1,1],turn:[Math.PI/2,0,0]},[0,0]],[jt,{at:[0,-.011,.004],scale:[.02,.02,.064]},[0,1]],[jt,{at:[0,.017,-.098],scale:[.004,.028,.017],turn:[.65,0,0]},[1,2]],[jt,{at:[0,-.017,-.098],scale:[.004,.028,.017],turn:[-.65,0,0]},[1,2]],[jt,{at:[0,.031,-.004],scale:[.003,.016,.03],turn:[-.35,0,0]},[0,2]]];return[1,-1].forEach(n=>{o.push([jt,{at:[.021*n,-.012,.028],scale:[.013,.003,.016],turn:[0,0,.5*n]},[0,2]],[jt,{at:[.0175*n,.007,.052],scale:.0058},[0,3]])}),$t(o)}};function cr(){let n=[0,.012,0],e=[0,1,0],s=[];for(let l=0;l<=30;l++){let h=.275+l/30*(2*Math.PI-.55),p=Math.sin(h),d=Math.cos(h);n.push(p*.86,.008,d*.86,p,.05,d),e.push(0,1,0,-p*.35,.94,-d*.35)}for(let l=0;l<30;l++){let h=1+l*2,p=h+2;s.push(0,h,p,h,h+1,p,p,h+1,p+1)}let c={positions:new Float32Array(n),normals:new Float32Array(e),indices:new Uint16Array(s)},a=So(.42,.13,-.45,-.25,0,4,3).sheet,i=So(.34,.11,-.5,-.25,0,4,3).sheet,r=[.12,.03,-.16],f=[[c,{},[0,0]],[jt,{at:[r[0],.09,r[2]],scale:[.08,.06,.08]},[2,0]]];for(let l=0;l<8;l++)f.push([a,{at:r,turn:[1.05,l/8*2*Math.PI,0]},[1,0]]);for(let l=0;l<6;l++)f.push([i,{at:r,turn:[.5,l/6*2*Math.PI+.4,0]},[1,0]]);return $t(f)}var el=[0,.25,.5,.75,1],nl=[0,.3,1],Yo=24,al=`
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
`,sl=`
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
`;function lr(t){let o=t.flatMap(e=>[-1,e,0,1,e,0]),n=t.slice(1).flatMap((e,s)=>[0,1,2,1,3,2].map(c=>s*2+c));return{positions:new Float32Array(o),normals:new Float32Array(o.length),indices:new Uint16Array(n),extra:null}}var rl=(t,o)=>{let n=Math.round(t.extra[o*4]);return{bones:n,bone:t.extra[o*4+2]>.5?n>>4:n&15,weight:t.extra[o*4+2],material:Math.round(t.extra[o*4+1])&15}},ir=(t,o)=>{let n=pa(o,t.map(e=>Math.min(.94,e/2.6)));return t.map((e,s)=>e*n[s])};function cl(t,o,n){let[e,s,c]=[o[n]*3,o[n+1]*3,o[n+2]*3],a=[t[s]-t[e],t[s+1]-t[e+1],t[s+2]-t[e+2]],i=[t[c]-t[e],t[c+1]-t[e+1],t[c+2]-t[e+2]];return Math.hypot(a[1]*i[2]-a[2]*i[1],a[2]*i[0]-a[0]*i[2],a[0]*i[1]-a[1]*i[0])/2}function*Xo(t,o,n,e=1,s=0){let c=Mo(e),{positions:a,normals:i,indices:r,dense:f,open:l}=t,h=r.length/3,p=new Float64Array(h+1);for(let g=0;g<h;g++){let D=f[r[g*3]]+f[r[g*3+1]]+f[r[g*3+2]];p[g+1]=p[g]+(D>0?cl(a,r,g*3)*D:0)}let d=new Uint32Array(n);for(let g=0,D=0;g<n;g++){let B=(g+c())/n*p[h];for(;D<h-1&&p[D+1]<B;)D+=1;d[g]=D}for(let g=n-1;g>0;g--){let D=Math.floor(c()*(g+1)),B=d[g];d[g]=d[D],d[D]=B}let w=g=>{let D=d[g]*3;for(let B=0;B<8;B++){let z=Aa(g,e+101*(B+1)),G=Math.sqrt(z(1)),q=[1-G,G*(1-z(2)),G*z(2)],Q=v0=>[0,1,2].map(l0=>v0[r[D]*3+l0]*q[0]+v0[r[D+1]*3+l0]*q[1]+v0[r[D+2]*3+l0]*q[2]),W=Q(a),o0=Q(i),n0=Math.hypot(...o0)||1,_=o0.map(v0=>v0/n0),{bones:N,bone:J,weight:Y,material:p0}=rl(t,r[D+(q[0]>q[1]&&q[0]>q[2]?0:q[1]>q[2]?1:2)]),Z=o(W,_,J,p0);if(Z){if(l){let v0=q[0]*l[r[D]]+q[1]*l[r[D+1]]+q[2]*l[r[D+2]];Z.light=ir(Z.light,v0),Z.dark=ir(Z.dark,v0)}return{place:W,out:_,s:Z,bones:N,weight:Y,under:z(3)<Z.under}}}return null},y=[];for(let g=0;g<n;g+=12)y.push(w(g)),g%768===0&&(yield);let x=y.filter(g=>g).map(({place:g,out:D,s:B})=>({place:g,out:D,length:B.length*(.85+.35*c()),flow:ll(B.flow,D,(c()-.5)*2*B.stray),tone:c(),rise:.6+.8*c(),curl:c()-.5,plain:B.plain})),M=x.filter((g,D)=>D%5===0&&!g.plain).map(({...g})=>g);for(let g=0;g<x.length;g++){let D=x[g];if(!D.plain&&Aa(g,e+1)(0)<.7){let B=1/0;for(let z of M){let G=fr(z.place,D.place,D.flow);G<B&&(B=G,D.tone=z.tone)}}g%64===0&&(yield)}let k=.04,T=[0,1,2].map(g=>x.reduce((D,B)=>Math.min(D,B.place[g]),1/0)-k),F=[0,1,2].map(g=>Math.floor((x.reduce((D,B)=>Math.max(D,B.place[g]),-1/0)-T[g])/k)+2),I=g=>g.map((D,B)=>Math.min(F[B]-2,Math.max(1,Math.floor((D-T[B])/k)))),L=new Int32Array(F[0]*F[1]*F[2]).fill(-1),S=new Int32Array(x.length);x.forEach(({place:g},D)=>{let[B,z,G]=I(g),q=B+F[0]*(z+F[1]*G);S[D]=L[q],L[q]=D});let U=new Float32Array(n*Yo);function E(g){let D=g%12?w(g):y[g/12];if(!D)return;let{place:B,out:z,s:G,bones:q,weight:Q,under:W}=D,[o0,n0,_]=I(B),{flow:N}=G,J=null,Y=1/0,p0=1/0;for(let u0=0;u0<27;u0++){let zt=o0+u0%3-1+F[0]*(n0+Math.floor(u0/3)%3-1+F[1]*(_+Math.floor(u0/9)-1));for(let ft=L[zt];ft>=0;ft=S[ft]){let Tt=x[ft],O0=fr(Tt.place,B,N);O0<p0&&Tt.out[0]*z[0]+Tt.out[1]*z[1]+Tt.out[2]*z[2]>.5&&(p0=Math.max(O0,Y),O0<Y&&(p0=Y,Y=O0,J=Tt))}}let Z=Math.min(.92,Math.max(.08,G.mean)),v0=Aa(g,e),l0=G.length*(.8+.4*v0(1)),R0=N,{light:f0,dark:h0,lift:j0}=G,it=G.width*(.75+.5*v0(2)),Yt=v0(3),Wt=(G.bend??.3)*(v0(4)-.5);if(J){let u0=G.clump*Math.min(1,Math.max(0,1.8-Y/l0)),zt=Math.min(1,Math.max(0,(Y/Math.max(p0,1e-6)-.45)/.55));R0=Pt(N.map((O0,Q0)=>O0+((J.place[Q0]+J.flow[Q0]*J.length-B[Q0])/l0-O0)*u0),z);let ft=G.plain?.45:.8;Yt=Yt<ft?J.tone:(Yt-ft)/(1-ft),j0*=J.rise*(1-.35*zt),Wt+=.35*J.curl;let Tt=1-G.clump*.95*zt*zt;f0=f0.map(O0=>O0*Tt),h0=h0.map(O0=>O0*Tt)}let Kt=Yt**(1/Z-1);if(G.mixed!==void 0)h0=h0.map(u0=>u0*(.65+.7*Yt)*(W?.8:1)),Kt=64/63+Math.min(1,Math.max(0,G.mixed+(G.mixed&&.5*(v0(8)-.5)))),l0*=W?.75:1;else if(W){let u0=f0.map((zt,ft)=>(G.plain?.93:.62)*h0[ft]**(1-Z)*zt**Z);f0=u0,h0=u0,l0*=.72,j0*=.5,it*=1.35,Kt=1}else G.plain&&(f0=f0.map((u0,zt)=>h0[zt]**(1-Kt)*u0**Kt),h0=f0);!W&&v0(5)<.07&&(l0*=1.3,j0*=1.7,it*=.55),U.set([...B,l0,...z,it,...R0,v0(6),...f0,q,...h0,Q,j0*(.8+.4*v0(7)),G.hang,Wt,Math.round(Kt*63)*64+Math.round(Z*63)+Math.min(.98,G.deep)],g*Yo)}let C={data:U,count:n,grown:0,grow(g){for(;C.grown<g;C.grown++)E(C.grown)}};for(;C.grown<Math.min(n,s);)C.grow(Math.min(n,s,C.grown+64)),yield;return C}function fr(t,o,n){let[e,s,c]=[t[0]-o[0],t[1]-o[1],t[2]-o[2]],a=e*n[0]+s*n[1]+c*n[2];return Math.sqrt(Math.max(0,e*e+s*s+c*c-.86*a*a))}function Aa(t,o){return n=>{let e=Math.imul(t*8+n+o*65537,2654435761);return e=Math.imul(e^e>>>15,2246822519),e=Math.imul(e^e>>>13,3266489917),((e^e>>>16)>>>0)/4294967296}}function ll(t,o,n){let e=Math.cos(n),s=Math.sin(n),c=[t[0]*e+(o[1]*t[2]-o[2]*t[1])*s,t[1]*e+(o[2]*t[0]-o[0]*t[2])*s,t[2]*e+(o[0]*t[1]-o[1]*t[0])*s];return Pt(c,o)}function Pt(t,o){let n=t[0]*o[0]+t[1]*o[1]+t[2]*o[2],e=[t[0]-n*o[0],t[1]-n*o[1],t[2]-n*o[2]],s=Math.hypot(...e);return s>1e-4?e.map(c=>c/s):[0,-1,0]}var _o=.16,il=96e3;function Qo(t,o,n=o.count){let{gl:e}=t,s=null,c=1,a=!1,i=0,r=0,f=0;return{dim(l){c=l},gpu(){let l=Ot(e,e.ARRAY_BUFFER,o.data),h={buffer:l,stride:Yo*4,attributes:[3,4,5,6,7,8].map((p,d)=>({location:p,size:4,offset:d*16}))};s={buffer:l,near:at(e,lr(el),h),far:at(e,lr(nl),h),program:t.program({vertex:al,fragment:sl})}},grow(l,{place:h,scale:p}){let{eye:d,projection:w}=t.camera;i=t.renderHeight*.5*w[5]*p[0]/Math.max(.1,Math.hypot(d[0]-h[0],d[1]-h[1],d[2]-h[2])),r=Math.min(o.count,Math.ceil(n*Math.min(1,Math.max(_o,i/850))*(l==="reflection"?.34:1)));let y=l==="color",x=o.grown;if(x<r){let M=Math.ceil(il*Math.max(t.passed,.016666666666666666)*(y?1:.5))-f;o.grow(a?Math.min(r,x+M):r),e.bindBuffer(e.ARRAY_BUFFER,s.buffer),e.bufferSubData(e.ARRAY_BUFFER,x*Yo*4,o.data,x*Yo,(o.grown-x)*Yo),o.grown<r&&t.redraw()}f=y?0:o.grown-x,a=a||y},draw(l,{rig:h,tint:p,flash:d,glow:w,rim:y}){let{program:x,uniforms:M}=s.program.color,k=l==="reflection",T=Math.min(r,o.grown),F=i<150||k;e.useProgram(x),ks(e,M,h),e.uniform3fv(M.uTint,p),e.uniform1f(M.uFlash,d),e.uniform1f(M.uGlow,w),e.uniform3fv(M.uRim,y),e.uniform1f(M.uDim,c),e.uniform1f(M.uHard,k?1:0),e.uniform1f(M.uWide,Math.sqrt(n/T)*(F?1.08:1)),e.disable(e.CULL_FACE),e.enable(e.SAMPLE_ALPHA_TO_COVERAGE),mt(e,F?s.far:s.near,T),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.enable(e.CULL_FACE)}}}var ye=.38,Et=[Math.sin(ye),-Math.cos(ye),0],At=[Math.cos(ye),Math.sin(ye),0],lo=[.185,1.415,-.01],yo=x0(lo,m0(Et,.29)),io=x0(yo,m0(Et,.255)),Zo=[0,1.657,0];var fo={at:t=>x0(Zo,[.0318*t,0,.0655]),radius:.0121,axis:t=>z0([.03*t,-.03,1]),slant:.05},te=[[1,0,[0,.95,0]],[2,1,[0,1.06,-.01],.06],[3,2,[0,1.5,-.005],.035],[4,2,lo,.05],[5,4,yo,.03,1],[6,2,en(lo),.05],[7,6,en(yo),.03,1],[8,1,[.092,.92,0],.05],[9,8,[.098,.49,.012],.035],[10,1,[-.092,.92,0],.05],[11,10,[-.098,.49,.012],.035],[12,9,[.1,.09,-.005],.02],[13,11,[-.1,.09,-.005],.02],[14,5,io,.015,1],[15,7,en(io),.015,1]],sn=(t,o)=>{let n=Mt(o,t);return[Math.atan2(n[2],o[2]),-Math.asin(Math.max(-1,Math.min(1,t[2]))),Math.atan2(t[1],t[0])]};var hr=[{at:[.091,.0315,.001],bones:[.043,.026,.0235],thick:[.0108,.0099,.0088,.0077],bent:[.42,.98,1.26],lean:-.03,closes:[.01,.84,.06]},{at:[.0955,.0105,.004],bones:[.048,.03,.0245],thick:[.0112,.0102,.009,.0079],bent:[.5,1.18,1.5],lean:0,closes:[.27,.75,.16]},{at:[.0905,-.0112,.003],bones:[.044,.028,.0245],thick:[.0106,.0096,.0085,.0074],bent:[.58,1.34,1.68],lean:.05,closes:[.17,.56,.19]},{at:[.08,-.0305,-.002],bones:[.035,.02,.021],thick:[.0094,.0084,.0074,.0066],bent:[.62,1.4,1.74],lean:.12,closes:[-.26,.5,-.24]}],ur={points:[[.016,.02,-.009],[.056,.0445,-.0175],[.089,.0545,-.0285],[.115,.0545,-.0415]],thick:[.0145,.0122,.0112,.0092],closes:[[-.017,.035,.023],[.097,-.085,.213],[-.228,-.079,-.455]]},mr={beyond:.09,out:-.0335,askew:.21,end:.05},dr={beyond:.085,out:-.017},pr=(t,o)=>[Math.cos(t),o,-Math.sin(t)].map(n=>n/Math.hypot(1,o)),fl=[...hr.map(({at:t,bones:o,thick:n,bent:e,lean:s,closes:c})=>{let a=[t];return o.forEach((i,r)=>a.push(a[r].map((f,l)=>f+pr(e[r],s)[l]*i))),{points:a,thick:n,closes:c.map(i=>[0,i,0]),opens:e.map((i,r)=>[0,-.55*(i-(e[r-1]??0)),0])}}),{...ur,opens:[[0,0,.2],[0,0,.1],[0,0,0]]}];var Fa=t=>{let o=fl.flatMap(n=>n[t].slice(0,3)).map(n=>`vec3(${n.map(e=>e.toFixed(4)).join(", ")})`);return`vec3[${o.length}](${o.join(", ")})`},rn=t=>`vec3(${t.map(o=>o.toFixed(5)).join(", ")})`,vr=`
const vec3 JOINTS[15] = ${Fa("points")};
const vec3 CLOSES[15] = ${Fa("closes")};
const vec3 OPENS[15] = ${Fa("opens")};
vec3 turned(vec3 v, vec3 axis, float angle) {
return v * cos(angle) + cross(axis, v) * sin(angle) + axis * dot(axis, v) * (1.0 - cos(angle));
}
void reshape(inout vec3 p, inout vec3 n) {
if (aFlow.z < 4.0 || uShape == vec2(0.0)) {
return;
}

vec3 side = vec3(p.x < 0.0 ? -1.0 : 1.0, 1.0, 1.0);
mat3 hand = mat3(${rn(Et)}, vec3(0.0, 0.0, 1.0), ${rn(At)});
vec3 q = (p * side - ${rn(io)}) * hand;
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
p = (hand * q + ${rn(io)}) * side;
n = (hand * m) * side;
}
`;var xr=t=>(o,n,e)=>x0(t,x0(m0(Et,o),[At[0]*e,At[1]*e,n])),Cf=xr(yo),Sf=xr(io);var ul=[0,0,1],Df=sn(At,ul);var Yf=2*Math.PI;var Xf=Co([[0,0],[.0088,0],[.0092,.0012],[.0082,.0026],[.0062,.002],[.0045,.0024],[0,.0029]],20,.5);var eh=2*Math.PI;var be={outer:.0131,inner:.0153,upper:.0041,lower:.0048,skew:[-.17,.2],around:72,floor:t=>(t<0?.8:.17)*Math.min(1,Math.abs(t))**6,rows:[[-4e-4,1e-4,10],[3e-4,9e-4,10],[.0011,.0014,10],[.0011,.0014,11],[.0026,.0016,11],[.0043,.0014,11],[.0062,.0012,11],[.0082,.001,11]],laid:[[[0,0],[0,0],[0,0],[0,0],[.45,2e-4],[.95,25e-5],[1,25e-5],[1,-.0012]],[[0,0],[0,0],[0,0],[0,0],[1,2e-4],[1,-.0012],[1,-.002],[1,-.0025]]],hole:[.004,.0015]};function xl(t,o){let[n,e,s]=Bo(fo.axis(o),o,fo.slant),c=x0(t,m0(fo.at(o),-1)),[a,i,r]=[e,s,n].map(h=>xt(c,h)),f=a<0?be.inner:be.outer,l=(i>0?be.upper:be.lower)*nr(a/f,be.skew[i>0?0:1]);return[a,i,r,Math.abs(a)<f?Math.abs(i)-l:Math.hypot(Math.abs(a)-f,i)]}var un=(()=>{let t=z0([.08,.965,-.24]),o=Pt(z0([.9,0,.42]),t);return{at:[.0715,-.0145,-.0135],back:Mt(t,o),up:t,out:o}})(),br=t=>[un.back,un.up,un.out].map(o=>xt(x0(t,m0(un.at,-1)),o));var Er=([t,o,n])=>{let e=t/.0258;if(n<.074||e>=1)return 0;let s=-.0674+(.0074-.0016*Math.exp(-((t/.0035)**2)))*(1-e*e),c=-.0676-.009*(1-e*e);return R(9e-4,-9e-4,Math.max(o-s,c-o))},Ml=([t,o,n],e)=>{let s=-.034-.03*R(.018,.074,n)+.05*R(.022,.012,n),c=-.08-.046*R(-.02,.04,n),a=n>.074?R(.0145,.0235,t+e*.001)+R(-.0775,-.0875,o+e*.001)+.8*R(.009,.003,t)*R(-.0755,-.0795,o):1;return R(.007,-.011,o-s+e*.005)*R(-.008,.008,o-c+e*.007)*R(-.008,.002,n+e*.004)*Math.min(1,a)*(1-Er([t,o,n]))},gl=([t,o,n],e)=>n<.072?0:R(.0015,-.0015,o+.0492+.3*t+e*.002)*R(-.0695,-.066,o+.1*t)*R(.036,.031,t)*(1-.9*Er([t,o,n])),wl=([t,o,n],e)=>{let[s,c]=br([t,o,n]);return R(-.088,-.066,o+.3*t+e*.006)*R(.033,.018,n-.3*Math.max(0,o-.016)+e*.005)*Math.max(R(-.012,-.022,n),R(-.008,.002,o+e*.003))*R(.085,.07,o)*R(.85,1.1,Math.hypot((s-.002)/.0155,(c-.003)/.0295))},Ar=([t,o])=>{let n=(t-.0115)/.044;return[n,(o-.0166-.0048*R(-.1,.68,n)+.0072*R(.6,1.05,n))/(.0047-.0027*R(.35,1,n))]},yl=t=>{let[o,n]=Ar(t);return t[2]<.04?0:R(-.08,.2,o)*R(1.06,.8,o)*Math.exp(-(Math.abs(n)**2.8))},bl=t=>[Math.abs(t[0]),t[1]-Zo[1],t[2]-Zo[2]],El=t=>k0(t[0]*150,t[1]*150,t[2]*150);var Al=[.125,.069,.04],Fl=[.21,.092,.038],kl=[.5,.42,.34];function Fr(t,o,n,e){if(n===5||n===7){let I=[n===5?Et[0]:-Et[0],Et[1],0],L=[n===5?At[0]:-At[0],At[1],0],S=R(-.5,.35,xt(o,L));return S>.1&&t[1]<1.12&&t[1]>.915?{density:.1*S,under:0,length:.017,width:17e-5,lift:.14,hang:.05,stray:.6,clump:0,bend:.6,flow:Pt(x0(I,m0([0,0,-1],.5)),o),light:[.5,.32,.18],dark:[.24,.135,.075],mean:.5,plain:!0,deep:1,skin:[1,1,1,0]}:null}if(n!==3||e!==0&&e!==11&&e!==10)return null;let s=t[0]<0?-1:1,c=bl(t),[a,i,r]=c,f=El(t),l=k0(t[0]*45,t[1]*45+9,t[2]*45),h=(I,L,S=1)=>{let U=t0(Al,Fl,St(.35+.9*k0(t[0]*900,t[1]*900,t[2]*900)));return{under:.25*S,hang:.12,stray:.35,plain:!0,mixed:St(L*(1+.6*l)),light:kl,dark:m0(U,1.5-.5*S),mean:.5,skin:[1,1,1,0],...I,deep:(I.deep??.55)*S+.95*(1-S),clump:(I.clump??.3)*S,width:I.width*(.35+.65*S),length:I.length*(.6+.4*R(.1,.8,S)),flow:Pt(I.flow,o)}};if(e===10||e===11){let[,I,L]=Bo(fo.axis(s),s,fo.slant),[S,U,E,C]=xl(t,s),g=U>0;return E>0&&(e===11||g)&&C<.0013&&C>3e-4&&S>-.012&&S<.0126?h({density:g?8*R(-.012,-.007,S)*R(.013,.01,S):3,length:g?.0018+7e-4*R(-.002,.008,S)-8e-4*R(.0085,.0126,S):.0018,width:g?1e-4:7e-5,lift:g?2.4:1.4,hang:g?-1.3:.1,clump:0,stray:.25,under:0,deep:1,flow:x0(m0(L,-1),m0(I,S*40)),dark:[.055,.034,.024]},0):null}let[p,d,w,y]=[Ml(c,f),gl(c,f),wl(c,f),yl(c)],x=Math.max(p,d,w,y);if(x<.12)return null;if(y===x){let[I,L]=Ar(c);return h({density:2*y,length:.009-.0015*St(I),width:32e-5,lift:.22,hang:.03,clump:.12,stray:.35,under:.1,deep:.85,flow:t0([.5*s,.85,0],[s,.5-.42*L-.85*R(.45,1,I),-.35*St(I)],R(-.02,.3,I))},.12,y)}if(d===x)return h({density:1.9*d,length:.011+.004*R(.01,.025,a),width:45e-5,lift:.26,stray:.4,bend:.5,flow:[s*(.22+34*a),-1,0]},.26,d);if(p>=w){let I=R(.035,.012,a)*R(-.07,-.09,i),L=R(-.045,-.02,i),S=R(.016,.006,a)*R(-.094,-.082,i);return h({density:1.6*p**1.1,length:(.012+.006*I)*(1-.45*L)*(1-.35*S),width:5e-4,lift:.36-.1*L+.5*S,hang:.16,clump:.3,stray:.7,bend:.8,flow:t0([.12*s+.35*l,-1,.28+.25*I],[.08*s+.3*l,-.35,.95],R(-.25,-.85,o[1])*R(-.09,-.105,i))},.2+.42*I+.2*L,p)}let M=R(.03,-.075,i),[k,T]=br(c),F=R(.034,.02,Math.abs(k+.004))*R(.062,.046,T)*R(-.03,-.015,T);return h({density:(1+.8*M)*w**1.1,length:.021-.0135*M-.008*Math.max(.8*F,R(-.005,.02,r)),width:55e-5-2e-4*M,lift:.16,hang:.06,clump:.35-.25*M,stray:.35,flow:t0(t0([0,-1,-.42],[0,-.75,-.85],R(-.02,.02,r)),t0([0,-1,-.05],[0,-.16,-1],R(.012,.032,T)),F)},.14+.36*R(-.03,.01,r),w)}var mn=`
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
`,oe=`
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
`,ka=t=>`vec3(${t.map(o=>o.toFixed(5)).join(", ")})`,ee=(t,o,n,e)=>{let[s,c,a]=Bo(t,1,o);return`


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
vec3 ray = refract(-vec3(dot(w, ${ka(c)}), dot(w, ${ka(a)}), dot(w, ${ka(s)})), n, 1.0 / 1.336);
vec3 from = e * (1.0 + 0.09 * dome);
vec2 met = from.xy + ray.xy * (${n.toFixed(3)} - from.z) / min(ray.z, -0.2);
return mix(met, e.xy, smoothstep(${(e*.92).toFixed(3)}, ${(e*1.04).toFixed(3)}, length(e.xy)));
}
`};var dn=t=>`vec3(${t.map(o=>o.toFixed(4)).join(", ")})`,kr=`${oe}${ee(fo.axis(1),fo.slant,.83,.475)}
const vec3 EYES = ${dn(Zo)};
const vec3 ARM = ${dn(Et)};
const vec3 OUT = ${dn(At)};
const vec3 SHOULDER = ${dn(lo)};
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
float pores = fading(q * 1700.0, pixel * 1700.0, 0.15, 0.5);
float grain = fading(q * 700.0, pixel * 700.0, 0.15, 0.5);
float blotch = noise3(q * 55.0) * 0.55 + noise3(q * 150.0 + 7.0) * 0.45;
float spots = smoothstep(0.4, 0.7, noise3(q * 40.0 + 1.0));
float lines = 0.0;
float shut = 0.0;
float behind = 1.0;
vec2 rough = vec2(0.6, 1.0);
if (spots > 0.0) {
spots *= smoothstep(0.7, 0.95, noise3(q * 330.0 + 3.0));
}
if (vMaterial == 13) {
pores = noise3(q * vec3(500.0, 60.0, 500.0));
} else if (q.y < 1.25) {

if (pixel < 0.0018) {
if (vFlow.y > 0.0) {
float past = vFlow.x + 0.0026 * (noise3(q * 260.0) - 0.5);
for (int i = -1; i < 2; i++) {
lines += (0.75 - 0.3 * abs(float(i))) * groove(past - 0.0026 * float(i), 0.0006) * (0.4 + 0.9 * noise3(q * 300.0 + float(i) * 5.0));
}
lines *= vFlow.y;
}
lines += 0.22 * creases(q, 210.0);
lines *= 1.0 - smoothstep(0.0006, 0.0018, pixel);
}
float aged = smoothstep(0.35, 0.6, noise3(q * 30.0));
if (aged > 0.0) {
spots = max(spots, 0.8 * smoothstep(0.62, 0.85, noise3(q * 210.0 + 9.0)) * aged);
}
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

shut = groove(f.y + 0.0672 + 0.0008 * groove(f.x, 0.004) + 0.0016 * smoothstep(0.013, 0.026, f.x), 0.0006) * smoothstep(0.0285, 0.024, f.x) * step(0.07, f.z);


if (pixel < 0.0026) {
float side = 0.4 * (f.x - 0.0455) + 0.92 * (0.0695 - f.z);
float r = length(vec2(side, f.y));
float a = atan(f.y, side);
for (int i = 0; i < 3; i++) {
float k = float(i);
if (f.y > 0.0 && f.x < 0.056) {
float at = 0.0325 + 0.0088 * k + 0.003 * sin(min(f.x, 0.05) * 52.0) + 0.0034 * (noise3(vec3(q.x * 55.0, k * 5.0, 1.0)) - 0.5);
lines += (0.18 + 0.42 * noise3(vec3(q.x * 60.0, k * 9.0, 2.0))) * fold(f.y - at) * smoothstep(0.056, 0.024, f.x);
}
if (side >= 0.0 && r > 0.003 && r < 0.024) {
lines += 0.3 * groove((a + 0.62 - 0.5 * k - 7.0 * r * (noise3(vec3(k * 7.0, r * 90.0, 1.0)) - 0.5)) * r, 0.0009) * smoothstep(0.003, 0.009, r) * smoothstep(0.024, 0.01, r);
}
}
lines += 0.5 * fold(f.x - 0.0072 - 0.1 * (f.y - 0.02)) * smoothstep(0.008, 0.016, f.y) * smoothstep(0.034, 0.022, f.y);
lines += 0.3 * fold(f.y + 0.0088 + 7.0 * (f.x - 0.034) * (f.x - 0.034)) * smoothstep(0.016, 0.024, f.x) * smoothstep(0.05, 0.042, f.x);
lines += 0.34 * fold(f.y + 0.0142 - 9.0 * (f.x - 0.034) * (f.x - 0.034)) * smoothstep(0.014, 0.02, f.x) * smoothstep(0.05, 0.036, f.x);
lines *= 0.75 * (1.0 - smoothstep(0.0009, 0.0026, pixel));
}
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
float rows = 0.0;
if (pixel < 0.0016) {
rows = cut * step(q.y, 1.04) * (stitches(outer * sign(side), q.y, 0.0045, pixel) + stitches(outer * sign(side), q.y, 0.0105, pixel))
+ cut * middle * stitches(abs(q.x), q.y, 0.004, pixel)
+ cut * (1.0 - low) * (stitches(q.y, round, 1.052, pixel) + stitches(q.y, round, 1.058, pixel)) + cut * low * stitches(edge, atan(q.z, side) * 0.08, 0.0125, pixel);
if (cut < 0.5) {
float run = vFlow.y < vFlow.z ? vFlow.z : vFlow.y;
rows += stitches(edge, run, 0.0035, pixel) + stitches(edge, run, 0.0095, pixel);
}
}
float cloudy = noise3(q * 11.0) * 0.6 + noise3(q * 37.0) * 0.4;
float slub = fading(vec3(q.x * 700.0, q.y * 60.0, q.z * 700.0), pixel, 0.0006, 0.002);
float knee = exp(-pow((q.y - 0.51) / 0.1, 2.0)) * smoothstep(0.0, 0.07, q.z);
float thigh = exp(-pow((q.y - 0.75) / 0.14, 2.0)) * smoothstep(0.02, 0.09, q.z) * smoothstep(0.95, 0.85, q.y);
float seat = exp(-pow((q.y - 0.9) / 0.09, 2.0)) * smoothstep(-0.06, -0.12, q.z);
float beside = 0.2 * cut * groove(outer - 0.0075, 0.004);
if (beside > 0.0) {
beside *= noise3(vec3(1.0, q.y * 160.0, 1.0));
}
float worn = 0.3 + 0.28 * knee + 0.22 * thigh + 0.16 * seat + 0.34 * (cloudy - 0.5) + 60.0 * clamp(vFlow.x, -0.005, 0.007) + 0.26 * smoothstep(0.0045, 0.0, edge) * cloudy + 0.12 * (slub - 0.5)
+ beside;
colour.rgb = exp(mix(log(vec3(0.034, 0.046, 0.08)), log(vec3(0.33, 0.42, 0.55)), clamp(worn, 0.0, 1.0))) * uColor[2].rgb;
float twill = abs(fract((q.x + q.z + q.y * 1.7) / 0.0011) - 0.5) * 2.0;
float near = 1.0 - smoothstep(0.0001, 0.00028, pixel);
colour.rgb *= mix(1.0, 0.7 + 0.6 * twill, near) * (1.0 - 0.4 * min(seams, 1.0));
colour.rgb = mix(colour.rgb, STITCH * (0.7 + 0.5 * cloudy), min(rows, 1.0) * 0.85);
float dust = 0.55 * knee + 0.6 * smoothstep(0.17, 0.04, q.y) * cut;
if (dust > 1e-6) {
dust *= smoothstep(0.35, 0.75, noise3(q * 23.0) * 0.6 + noise3(q * 90.0) * 0.4);
colour.rgb = mix(colour.rgb, vec3(0.2, 0.145, 0.095), dust * 0.6);
}
ao = vSkin.w;
colour.rgb *= mix(0.55, 1.0, vSkin.w);
mirrored = 0.4;
detailed.x = twill * near * 0.4 + slub * 0.5 + 0.35 * creases(q, 13.0) - 2.0 * seams + 0.8 * rows;
relief = 0.0011;
} else if (vMaterial == 6 || vMaterial == 7) {


vec3 q = vSkin.xyz;
float grain = noise3(q * 420.0) * 0.6 + noise3(q * 1100.0) * 0.4;
float mud = 0.0;
if (q.y < 0.056) {
mud = smoothstep(0.045, 0.012, q.y + 0.02 * (noise3(q * 70.0) - 0.5)) * (0.25 + 0.55 * smoothstep(0.3, 0.7, noise3(q * 45.0) * 0.5 + noise3(q * 210.0) * 0.5));
}
if (vMaterial == 6) {

float bend = 0.0;
if (q.z > 0.035 && q.z < 0.105) {
float wave = q.z * 88.0 + 0.8 * noise3(q * 48.0) + 2.4 * noise3(q * 17.0);
bend = pow(1.0 - abs(2.0 * fract(wave) - 1.0), 5.0) * smoothstep(0.035, 0.06, q.z) * smoothstep(0.105, 0.085, q.z) * noise3(q * 60.0 + 4.0) * 1.4;
}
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
if (within > 0.0) {
colour.rgb = mix(colour.rgb, vec3(0.13, 0.066, 0.034) * (0.75 + 0.5 * noise3(vLocal * 400.0)), within);
}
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
`;var zr=48e3;var eo={skeleton:te,hips:.93,arm:{shoulder:lo,elbow:yo,wrist:io,along:Et,back:At,held:mr,palm:dr},coat:t=>Xo(t,Fr,zr,5,zr*_o),create(t,o,n){let e=Qo(t,n),s=pt(t,o,{skin:kr,coat:!0,shape:vr,hair:e});return s.skeleton(te),s.hair=e,s},dress(t,o,n=[.44,.09,.02]){let e=o?.88:1,s=i=>i.map(r=>r*e),c=o?[.72,.455,.33]:[.93,.48,.3],a=(i,r,f,l={})=>t.material(i,{color:s(r),roughness:f,...l});t.hair.dim(e),[0,11,12].forEach(i=>t.material(i,{color:c,roughness:.52})),t.material(10,{color:c,roughness:.4}),t.material(13,{color:[c[0]*1.05,c[1]*1.15,c[2]*1.2],roughness:.3}),a(1,n,.95,{sheen:.35}),a(2,[1,1,1],.9,{sheen:.12}),a(3,[1,1,1],.4,{glow:o?.06:0}),a(4,[1.35,.8,.29],.62,{sheen:.1}),a(5,[.075,.035,.025],.75,{sheen:.2}),a(6,[.15,.072,.036],.5),a(7,[.03,.027,.025],.8),a(8,[.75,.52,.25],.35,{metalness:1}),a(9,[1,.86,.66],.9,{sheen:.2}),a(14,[.42,.27,.13],.8),a(15,[.3,.2,.12],.35)}};var Vh=2*Math.PI,za=9e4,Ta=[0,.795,.555],bo=1.36,Eo=[Math.cos(.22),Math.sin(.22)],Ca=([t,o,n])=>[t,o*Eo[0]-n*Eo[1],o*Eo[1]+n*Eo[0]],Cr=([t,o,n])=>[t,o*Eo[0]+n*Eo[1],n*Eo[0]-o*Eo[1]],Sa=(t,o,n)=>x0(Ta,m0(Ca([t,o,n]),bo)),Cl=([t,o,n])=>m0(Cr([t,o-Ta[1],n-Ta[2]]),1/bo),Ee={at:t=>Sa(.0425*t,.0015,0),radius:.0141*bo,axis:t=>z0([.86*t,.05,.5]),slant:.34},pn={outer:.0088*bo,inner:.0112*bo,upper:.0043*bo,lower:.0041*bo,rows:[[-2e-4,1e-4,10],[6e-4,.0012,10],[.0022,.002,10],[.0022,.002,11],[.0042,.0022,11],[.0072,.0016,11],[.0098,8e-4,11],[.0122,4e-4,11],[.0146,4e-4,11],[.0172,-.003,11]]},Sl=[[1,[.93,.33,-.13],[.3,-.12,.94]],[-1,[.78,.07,.5],[-.35,-.02,.92]]].map(([t,o,n])=>{let e=z0(o),s=Pt(z0(n),e);return{side:t,at:[.045,.012,-.044],out:e,open:s,wide:Mt(s,e)}}),Dl=[[.0058,-.0292,.1412],[.0098,-.0246,.1405],[.0146,-.0222,.1366],[.0172,-.0196,.13]],Il=[[-.0425,.043],[-.0482,.053],[-.0512,.068],[-.0524,.086],[-.0522,.104],[-.0508,.12],[-.0498,.142]],ne=[[1,0,[0,.55,0]],[2,1,[0,.6,.31],.08],[3,2,[0,.775,.415],.05],[4,3,Sa(0,-.046,-.04),.012],[5,1,[.078,.46,.255],.06],[6,5,[.07,.212,.24],.025],[7,1,[-.078,.46,.255],.06],[8,7,[-.07,.212,.24],.025],[9,1,[.085,.63,-.265],.045],[10,9,[.093,.425,-.205],.05],[13,10,[.078,.262,-.34],.025],[11,1,[-.085,.63,-.265],.045],[12,11,[-.093,.425,-.205],.05],[14,12,[-.078,.262,-.34],.025],[15,1,[0,.69,-.385],.03]];var Ll=(t,o,n)=>[0,1,2].map(e=>t[e]**(1-n)*o[e]**n),Ae=[[3.1,2.3,1.45],[2.35,1.68,1.03],.6],Fe=[[2.2,1.3,.66],[.8,.45,.2],.5],Rl=[[.62,.34,.17],[.2,.105,.05],.45],Bl=[.98,.55,.42],ae=(t,o,n)=>[t0(t[0],o[0],n*n),t0(t[1],o[1],Math.min(1,1.5*n)),t[2]+(o[2]-t[2])*n],Pl=[[.285,.675,.03,.03,.55],[.36,.7,.09,.1,.42],[-.06,.755,.17,.06,.62],[.12,.69,.13,.04,.4],[.04,.64,.17,.05,.22],[-.27,.735,.1,.045,.42],[-.41,.625,.045,.075,.5],[-.375,.5,.03,.12,.4],[.2,.345,.022,.045,.5],[.02,.385,.075,.022,.28],[.06,.29,.06,.02,.3]];function _l(t,o){return St(Pl.reduce((n,[e,s,c,a,i])=>n+i*Math.exp(-(((o-e)/c)**2)-((t-s)/a)**2),0)*(.9+.3*k0(o*34+5,t*20,2)+.4*k0(o*150,t*60,4)))}var Tr=(t,o)=>o.slice(1).reduce((n,e,s)=>{let c=o[s],a=e.map((r,f)=>r-c[f]),i=St(a.reduce((r,f,l)=>r+f*(t[l]-c[l]),0)/a.reduce((r,f)=>r+f*f,0));return Math.min(n,Math.hypot(...a.map((r,f)=>t[f]-c[f]-r*i)))},1/0);function ql(t,o,n,e,s,c){if(s===15){let E=R(-.39,-.47,n);return{density:e[2]<-.75?0:19,under:.2,width:.0012,lift:.17,hang:.22+.14*E,clump:.55,length:.066+.045*E,flow:[.2*c,-.05-.5*R(.1,-.6,e[1]),-1],paint:ae(Ae,ae(Fe,Rl,.7*R(-.2,-.8,e[1])*(1-E)),.62-.2*E),pink:0,deep:.9,stray:.1,plain:!0}}let a=s>=5&&s<=14,i=s<=8,r=a?R(i?.24:.28,.42,o):1,f=a?R(0,-.6,e[0]*c):0,l=R(-.2,-.75,e[2]),h=!a&&(s===2||n>.3)?1:0,p=St((o-.32)/.4),d=R(.7,.98,e[1])*(h?.4:1),w=a?0:R(-.35,-.85,e[1]),y=a?0:R(-.12,-.3,n),x=R(.25,.8,e[2]),M=a?0:R(.425,.385,o+.02*k0(n*30,1,8))*R(.14,.05,n)*R(-.24,-.18,n),k=t0(t0([0,-1,-.28],[0,-.74,-.68],R(.1,.6,p)),[.2*c,-.25,-.97],R(.55,.95,e[1]));h&&(k=t0(t0([0,-.88,-.46],[0,-.7,-.72],R(.3,.9,e[1])),[.1*c,-1,0],x)),k=t0(t0(k,[.1*c,-.5,-.87],w),[0,-1,-.22],M*R(-.95,-.7,e[1])),a&&(k=t0([0,-1,i?-.06:.04],i?[0,-1,-.25]:k,r));let T=a?0:Math.exp(-(((n-.285)/.02)**2)-((o-.668)/.022)**2),F=a&&i?.85*R(.25,.8,e[2])*R(.165,.185,o)*R(.255,.235,o):0,I=a&&!i?.6*l*R(.2,.24,o)*R(.32,.28,o):0,L=a?R(.062,.05,o):0,S=.06+.08*k0(t*c*21,o*21,n*21),U=Math.max(a&&!r?0:_l(o,n)*r,F,I,.35*L)+S*(a?1-.4*r:.6);return{density:5.4+3.4*(1-r)+.8*h+.6*M+9*L,under:.22,width:.001-2e-4*(1-r)+3e-4*M,lift:.07+.03*d+.05*l*(a?r:0)+.08*L+.05*M,hang:.02+.12*w+.12*M,clump:.36-.2*(1-r)+.1*M+.3*T,length:.0085+(.0195+.006*d+.006*y)*r+.013*l*r*(a&&!i?1:0)+.026*M+.006*w+.009*L,flow:k,paint:ae(Ae,Fe,St(U)),pink:.35*f+.25*w+.2*M,deep:.93-.4*T,stray:.09+.08*M+.3*T,plain:!0}}function Ol(t,o,n,e,s,c,a,i){let{at:r,out:f,wide:l}=Sl[a>0?0:1],h=x0([o,n,e],m0(r,-1)),p=xt(h,f),d=xt(h,l),w=o>.047&&p>.004?R(.004,.018,p):0,y=R(.45,1,Math.hypot((p-.042)/.041,d/.0148));if(i===12)return{density:2.4+8*y,under:0,length:.017,width:6e-4,lift:.16,hang:.02,clump:.45,paint:ae(Fe,Ae,.4+.6*y),pink:0,deep:.85,stray:.2,lobe:y,flow:Ca(f.map((f0,h0)=>(h0?1:a)*(f0-(d>0?.3:-.3)*l[h0]))),plain:!0};if(i===5)return{density:s[1]<-.7?0:26,under:.15,length:.042,width:.0012,lift:.02,hang:.05,clump:.75,flow:[0,-1,.16],paint:ae(Ae,Fe,.08+.2*R(.62,.57,t[1])),pink:0,deep:.88,stray:.03,plain:!0};let x=i===11,[M,k,T]=Bo(Ee.axis(a),a,Ee.slant),F=x0(t,m0(Ee.at(a),-1)),[I,L,S]=[k,T,M].map(f0=>xt(F,f0)),U=I<0?pn.inner:pn.outer,E=(L>0?pn.upper:pn.lower)*(1-Math.min(1,Math.abs(I)/U)**ge),C=S>0?Math.hypot(Math.max(0,Math.abs(L)-E),Math.max(0,Math.abs(I)-U)):1,g=R(.03,-.05,e),D=R(.02,.035,o)*R(-.01,-.04,n),B=R(.022,.038,n)*R(-.012,-.035,e)*R(.036,.022,o),z=t0([.35*a,.12,-1],[.15*a,-.5,-.86],D);z=t0(z,L>0?[.4*a,.8,-.6]:[.3*a,-.8,-.5],R(.014,.002,C));let G=Tr([n,e],Il);z=t0(z,[.12*a,e>.09?0:.2,-1],e>.04?R(.012,.004,G):0);let q=.0072+.0055*g+.004*D+.012*B,Q=7e-4+2e-4*g,W=13-3*g,o0=.1+.1*B;q*=(.45+.55*R(0,.014,C))*(1-.35*R(.08,.12,e))*(.4+.6*Math.max(R(.002,.013,G),R(.07,.055,e))),w&&(z=t0(z,f.map((f0,h0)=>h0?f0:f0*a),w),q=.0085,Q=7e-4,W=12,o0=.12);let n0=e>.03&&(c===4?s[1]>.45:s[1]<-.8),_=C*(1-.35*R(0,-.012,I)-.15*R(0,.006,L)),N=e>.12?Tr([o,n,e],Dl):1,J=e>.12&&n<-.027&&n>-.0512&&c===3?Math.max(0,o-.0012-.1*(n+.05)):1,Y=Math.min(N,J+.002),p0=_<(x?.0046:.009)||n0||Y<.0042||e>.045&&G<.0024,Z=e>.042?R(.0026,9e-4,G):0,v0=Math.max(R(.004,.001,_),R(.0058,.0034,Y),Z),l0=Math.max(R(.0036,.002,N),.75*Z),R0=Math.max(R(.015,.003,_),.4*R(.095,.125,e),.9*R(.011,.005,Y));return{density:p0?0:W*(1-.45*R0),under:.26,length:q,width:Q,lift:o0,hang:0,clump:.3+.1*g,flow:Ca(z),paint:ae(Ae,Fe,.2+.14*k0(t[0]*40,t[1]*40,t[2]*40)+.12*g),pink:.2+.75*R0,deep:.94,stray:.1,plain:!0,moist:v0,dim:l0}}function Ul(t,o,n,e){if(e!==0&&e!==5&&e!==11&&e!==12)return null;let s=t[0]<0?-1:1,c=n===3||n===4,[,a,i]=c?Cl(t):t,r=c?Ol(t,Math.abs(t[0])/bo,a,i,Cr(o),n,s,e):ql(Math.abs(t[0]),t[1],t[2],o,n,s),f=k0(t[0]*15+3,t[1]*15,t[2]*11),l=(.45*k0(t[0]*12+7,t[1]*12,t[2]*12)+.35*k0(t[0]*32,t[1]*32+5,t[2]*32))*R(.01,.028,r.length);r.flow=Pt(r.flow,o),r.flow=Pt(r.flow.map((x,M)=>x+l*(o[(M+1)%3]*r.flow[(M+2)%3]-o[(M+2)%3]*r.flow[(M+1)%3])),o);let h=(3.05/(2.8+2.05*o[1]+.55*o[1]*o[1]))**.6,[p,d,w]=r.paint;r.light=p.map(x=>x*h*(1+.05*f)),r.dark=d.map(x=>x*h*(1+.05*f)),r.mean=w+.05*f,r.lift*=1+.35*f;let y=t0(Ll(r.dark,r.light,r.mean).map(x=>x*(.72+.2*R(.03,.012,r.length))),Bl,r.pink);if(r.skin=[...y,Math.log(r.light[1]/r.dark[1])],r.moist>0){let x=t0([.78,.4,.27],[.1,.04,.028],r.dim);r.skin=[...t0(y,x,r.moist),r.skin[3]*(1-r.moist)-r.moist]}return e===12&&(r.skin=[...t0([.11,.055,.038],[.95,.56,.42],r.lobe),.4]),r}var Nl=`${mn}${oe}${ee(Ee.axis(1),Ee.slant,.66,.76)}

float bareness() {
return vMaterial == 0 || vMaterial == 11 ? smoothstep(0.0, 1.0, -vSkin.w) : 0.0;
}
void dress(inout vec3 n, inout vec4 colour, inout vec4 surface, inout vec2 detailed, inout float relief, inout float ao) {
if (vMaterial == 0 || vMaterial == 5 || vMaterial == 11 || vMaterial == 12) {
float bare = bareness();
float pixel = length(fwidth(vLocal));

colour = uColor[vMaterial];
surface = uSurface[vMaterial];
vec3 under = colour.rgb * vSkin.rgb;
undercoat(colour, detailed, relief);

if (bare > 0.0) {
float pebbles = fading(vLocal * 800.0, pixel * 800.0, 0.12, 0.4);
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
`;var Ft={skeleton:ne,feet:{fore:{sole:[.24,.288],under:-.015,flat:.5,push:.45,fold:.8},hind:{sole:[-.33,-.281],under:.03,flat:.5,push:.55,fold:.65}},neck:2,head:3,jaw:4,tail:15,root:ne[1][2].slice(1),poll:x0(ne[2][2],m0(ne[1][2],-1)).slice(1),mouth:x0(Sa(0,-.047,.135),m0(ne[2][2],-1)).slice(1),coat:(t,o=za)=>Xo(t,Ul,o,9,za*_o),create(t,o,n){let e=Qo(t,n,za),s=pt(t,o,{skin:Nl,coat:!0,hair:e});return s.skeleton(ne),s.hair=e,s},dress(t,o,n=!1){let e=o?.85:1,s=[e,e,e];t.hair.dim(e),[0,5,11,12].forEach(c=>t.material(c,{color:s,roughness:1})),t.material(2,{color:[.62,.36,.15],roughness:.6}),t.material(3,n?{color:[1.5*e,.95*e,.66*e],roughness:1}:{color:s,roughness:.5,glow:o?.12:0}),t.material(4,{color:[1.02*e,.63*e,.35*e],roughness:.42}),t.material(7,{color:[.2,.05,.06],roughness:.6}),t.material(9,{color:[.7,.62,.42],roughness:.4}),t.material(10,{color:[.3*e,.13*e,.1*e],roughness:.5})}};var ct=(t,o,n)=>Math.min(n,Math.max(o,t)),ke=t=>t*t*(3-2*t),re=(t,o)=>[t[1]*o[2]-t[2]*o[1],t[2]*o[0]-t[0]*o[2],t[0]*o[1]-t[1]*o[0]],qo=(t,o)=>t[0]*o[0]+t[1]*o[1]+t[2]*o[2],B0=(t,o)=>[t[0]*o,t[1]*o,t[2]*o],Dt=(t,o)=>[t[0]+o[0],t[1]+o[1],t[2]+o[2]],lt=(t,o)=>[t[0]-o[0],t[1]-o[1],t[2]-o[2]],_t=t=>B0(t,1/(Math.hypot(t[0],t[1],t[2])||1));function ze([t,o,n],e){let s=Math.cos(e),c=Math.sin(e),a=1-s;return[s+t*t*a,t*o*a-n*c,t*n*a+o*c,o*t*a+n*c,s+o*o*a,o*n*a-t*c,n*t*a-o*c,n*o*a+t*c,s+n*n*a]}function xn(t,o){let n=new Array(9);for(let e=0;e<3;e++)for(let s=0;s<3;s++)n[e*3+s]=t[e*3]*o[s]+t[e*3+1]*o[3+s]+t[e*3+2]*o[6+s];return n}function Da(t,o,n,e){let s=re(t,o),c=re(n,e),a=new Array(9);for(let i=0;i<3;i++)for(let r=0;r<3;r++)a[i*3+r]=n[i]*t[r]+e[i]*o[r]+c[i]*s[r];return a}var Ra=(t,o)=>{let n=[o[0]-t[3],o[1]-t[7],o[2]-t[11]];return[t[0]*n[0]+t[4]*n[1]+t[8]*n[2],t[1]*n[0]+t[5]*n[1]+t[9]*n[2],t[2]*n[0]+t[6]*n[1]+t[10]*n[2]]},Hl=(t,o)=>[0,4,8].map(n=>t[n]*o[0]+t[n+1]*o[1]+t[n+2]*o[2]+t[n+3]),se=(t,o)=>[t[0]*o[0]+t[4]*o[1]+t[8]*o[2],t[1]*o[0]+t[5]*o[1]+t[9]*o[2],t[2]*o[0]+t[6]*o[1]+t[10]*o[2]],Gl=.03,Wl=([t,o,n,e,s,c,a,i,r],f)=>{let l=[i-c,n-a,e-o],h=Math.hypot(...l);return h<1e-6?[1,0,0,0,1,0,0,0,1]:ze(B0(l,1/h),Math.atan2(h,t+s+r-1)*f)};function Ia(t,o,n,e,s,c){let a=lt(e,t),i=Math.max(1e-4,Gl*c),r=o+n-i,f=Math.max(Math.hypot(...a),Math.abs(o-n)+.001),l=f<r?f:r+i*(1-Math.exp((r-f)/i)),h=_t(a),p=lt(s,B0(h,qo(s,h)));Math.hypot(...p)<1e-6&&(p=lt([0,-1,0],B0(h,-h[1]))),p=_t(p);let d=Math.acos(ct((o*o+l*l-n*n)/(2*o*l),-1,1)),w=Dt(B0(h,Math.cos(d)),B0(p,Math.sin(d))),y=_t(lt(Dt(t,B0(h,l)),Dt(t,B0(w,o))));return{first:w,second:y,axis:_t(re(p,h)),angle:Math.acos(ct(qo(w,y),-1,1))}}function Lr(t,{parent:o,upper:n,lower:e},s,c){let[a,i,r,f,l]=[s.shoulder,s.elbow,s.wrist,s.along,s.back].map(M=>[M[0]*c,M[1],M[2]]),h=Float64Array.from(t.bone(o)),p=(M,k)=>Ra(h,Hl(t.bone(M),k)),[d,w]=[p(n,i),p(e,r)],y=_t(lt(w,a)),x=lt(d,a);return{S:a,W:r,runs:f,back:l,frame:h,posed:p,elbow:d,wrist:w,lengths:[Math.hypot(...lt(i,a)),Math.hypot(...lt(r,i))],hinge:_t(re(f,[0,0,1])),bent:_t(lt(x,B0(y,qo(x,y))))}}function Rr({runs:t,hinge:o,back:n},e,s,c){let a=xn(Da(t,o,e.first,e.axis),ze(o,e.angle)),i=[0,3,6].map(k=>a[k]*n[0]+a[k+1]*n[1]+a[k+2]*n[2]),r=Math.atan2(qo(re(i,c),e.second),qo(i,c)),[f,l,h,p,d,w,y,x,M]=xn(a,ze(t,r));return{roll:r,wrist:xn([f,p,y,l,d,x,h,w,M],Da(t,n,s,c))}}var Br=(t,{upper:o,lower:n,hand:e},{runs:s,hinge:c},a,i,r)=>{t.orient(o,Da(s,c,a.first,a.axis)),t.orient(n,xn(ze(c,a.angle),ze(s,i))),t.orient(e,r)},Sr={little:.55,thumb:.3};function Pr(t,o,n,e,{at:s,along:c},a,i){let r=Lr(t,o,n,e),{S:f,W:l,frame:h,posed:p,elbow:d,wrist:w,lengths:y,bent:x}=r,M=lt(p(o.lower,Dt(l,[0,0,1])),w),k=Ra(h,s),T=_t(Dt(B0(M,1-i),B0(se(h,c),i))),F=Dt(B0(x,1-i),B0(se(h,a),i)),I={second:_t(lt(w,d))},L,S,U=I.second;for(let g=0;g<12;g++){U=_t(Dt(U,I.second));let D=qo(U,T),B=_t(lt(U,B0(T,D))),z=ct(n.held.askew*i,Math.asin(ct(D,-1,1))-Sr.little,Math.asin(ct(D,-1,1))+Sr.thumb);L=Dt(B0(B,Math.cos(z)),B0(T,Math.sin(z))),S=B0(re(T,B),e);let G=lt(k,Dt(B0(L,n.held.beyond),B0(S,n.held.out)));I=Ia(f,...y,Dt(w,B0(lt(G,w),i)),F,i)}let{roll:E,wrist:C}=Rr(r,I,L,S);Br(t,o,r,I,E,C)}function _r(t,o,n,e,{at:s,fingers:c,out:a},i,r,f=[0,0,0]){let l=Lr(t,o,n,e),{S:h,frame:p,wrist:d,lengths:w,bent:y}=l,x=_t(se(p,c)),M=se(p,a),k=_t(lt(M,B0(x,qo(M,x)))),T=se(p,i),F=lt(Ra(p,s),Dt(B0(x,n.palm.beyond),B0(k,n.palm.out))),{roll:I,wrist:L}=Rr(l,Ia(h,...w,F,T,1),x,k),S=Dt(Dt(d,B0(lt(F,d),r)),se(p,f));Br(t,o,l,Ia(h,...w,S,Dt(B0(y,1-r),B0(T,r)),r),I*r,Wl(L,r))}function qr(t,o,n,e){let[s,c]=[Math.hypot(...n),Math.hypot(...e)],a=ct(Math.hypot(t,o),Math.abs(s-c)+.001,s+c-1e-4),i=Math.atan2(o,t),r=i-Math.acos(ct((s*s+a*a-c*c)/(2*s*a),-1,1)),f=Math.atan2(a*Math.sin(i)-s*Math.sin(r),a*Math.cos(i)-s*Math.cos(r)),l=r-Math.atan2(n[1],n[0]);return[l,f-Math.atan2(e[1],e[0])-l]}function wn(t,o,n,e,s=0){let c=ct(Math.hypot(t,o),.05,n+e-1e-6),a=Math.atan2(-o,-t),i=Math.acos(ct((n*n+c*c-e*e)/(2*n*c),-1,1)),r=a-i,f=Math.PI-Math.acos(ct((n*n+e*e-c*c)/(2*n*e),-1,1));return[r,f,-(r+f)+s]}function yn(t,o,n,e){return[-n*Math.cos(t)-e*Math.cos(t+o),-n*Math.sin(t)-e*Math.sin(t+o)]}var vn={thigh:-1.36,knee:1.83,pelvis:.7,chest:.8};function Ba(t,[o,n,e,s],c,a=0){let i={thigh:vn.thigh*t,knee:vn.knee*t,pelvis:vn.pelvis*t,chest:vn.chest*t},[r,f,l]=c.map(([,k,T])=>[k,T]),h=([k,T],F)=>[k*Math.cos(F)-T*Math.sin(F),k*Math.sin(F)+T*Math.cos(F)],[p,d]=yn(i.thigh,i.knee,e,s),w=h([o-r[0],-r[1]],i.pelvis),y=h([f[0]-r[0],f[1]-r[1]],i.pelvis),x=h([l[0]-f[0],l[1]-f[1]],i.pelvis+i.chest+a),M=d+w[1];return{...i,back:M,shoulder:[n-p-w[0]+y[0]+x[0],-M+y[1]+x[1]]}}var Dr={up:{air:[[.02,.472],[.492,.976]],moves:[.211,.934],across:[.213,.826],rises:.524,falls:.631,clear:[.115,.13],hang:.615},down:{air:[[.032,.644],[.434,.98]],moves:[.307,.7],across:[.109,.867],rises:.327,falls:.532,clear:[.14,.087],hang:.6}},Mn=.4,Ir=.185,Kl=t=>t>-Mn?t:-Mn-.1*(1-Math.exp((t+Mn)/.1)),Jl=(t,o)=>t>o?t:t<-o?0:(t+o)**2/(4*o);function Or(t,{far:o,rise:n,rail:e,slopes:s=[0,0],leg:c}){let[a,i,r,f]=c,{air:l,moves:h,across:p,rises:d,falls:w,clear:y,hang:x}=n<0?Dr.down:Dr.up,M=(L,S)=>ke(ct((t-L)/(S-L),0,1)),k=o*M(h[0],h[1]),T=l.map(([L,S],U)=>{let E=ct((t-L)/(S-L),0,1),C=ke(ct(E/d,0,1)),g=ke(ct((E-w)/(1-w),0,1)),D=.6*U*M(L-.22,L)*(1-C),B=Math.max(e.high,n)+y[U];return{z:o*ke(ct((E-p[0])/(p[1]-p[0]),0,1))+.17*(1-Math.cos(D))+i*(Math.sin(s[0])*(1-C)+Math.sin(s[1])*g),y:i+.17*Math.sin(D)+B*C*(1-g)+n*g,pitch:D+.12*C*(1-g)+s[0]*(1-C)+s[1]*g,loose:U*C*(1-g),stands:1-C*(1-g)}}),F=.985*(r+f),I=T.reduce((L,S)=>{let U=S.y+Math.sqrt(Math.max(0,F**2-(S.z-k)**2)),E=Math.max(0,.05-Math.abs(L-U))/.05;return Math.min(L,U)-.0125*E*E},a+n*M(.2,.9));return{hips:k,height:I,legs:T.map(({y:L,z:S,pitch:U,loose:E,stands:C})=>{let[g,D,B]=[0,0,0],z=wn(L-I,S-k,r,f,U);for(let G=0;G<4;G++)B+=C*Jl(-Mn-z[2],.25),g=i*(Math.cos(U+B)-Math.cos(U))+Ir*(Math.sin(U+B)-Math.sin(U)),D=i*(Math.sin(U+B)-Math.sin(U))-Ir*(Math.cos(U+B)-Math.cos(U)),z=wn(L+g-I,S+D-k,r,f,U+B);return[z[0],z[1],Kl(z[2])*(1-E)+x*E]})}}var[gn,Ur,Nr]=[.24,.13,.17],La=2*Math.sqrt(2*Nr/9.8),Hr=gn+Ur+La+.45;function Gr(t){let o=gn+Ur,n=o+La,e=ct((t-o)/La,0,1),s=(c,a)=>ke(ct((t-c)/(a-c),0,1));return{bend:t<o?s(0,gn)*(1-.88*s(gn,o)):.12+.6*s(n-.04,n+.13)-.72*s(n+.13,n+.45),high:4*Nr*e*(1-e),point:s(o-.05,o+.08)*(1-s(n-.14,n))}}var Te=1024,bn=11,Pa=16,En=(t,o)=>(t[0]-o[0])**2+(t[1]-o[1])**2+(t[2]-o[2])**2,$l=`${et}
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
`,Jr=`
uniform vec4 uPlace;
uniform vec4 uTurn;
`,$r=`${Jr}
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
`,jr=`${Jr}
void writeMisty(vec3 color, float alpha, vec3 world) {
writeColor(mix(uFog.rgb, color, exp(-uFog.w * length(uCamera.xyz - world))), alpha);
if (uTurn.w > 0.0) {
vec3 none = nothing();
bool within = uMist.w > 0.5;
float beyond = within ? smoothstep(-0.5, 1.5, 1.0 / gl_FragCoord.w - uMist.x) : 1.0;
outColor.rgb = mix(outColor.rgb, none / (1.0 + max(max(none.r, none.g), none.b)),
beyond * min(0.8, uTurn.w * (0.4 + (within ? 0.6 : 2.5) * exp(-6.0 * max(world.y - uPlace.y, 0.0)))));
}
}
`,Wr=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aPlace;
layout(location = 4) in vec4 aFace;
layout(location = 5) in vec4 aOpen;
layout(location = 6) in vec4 aKind;
${$r}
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
`,Vr=`
uniform sampler2D uSprays;
float cut(float a, vec2 uv) {
float level = max(0.0, log2(length(fwidth(uv)) * ${(Te/Math.SQRT2).toFixed(1)}));
return clamp((a * (1.0 + 0.04 * level) - 0.5) / max(fwidth(a), 0.12) + 0.5, 0.0, 1.0);
}
`,jl=`
in vec2 vUv;
${Vr}
void main() {
if (cut(texture(uSprays, vUv).a, vUv) < 0.5) {
discard;
}
}
`,Vl=`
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
${Vr}${jr}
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
`,Yl=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec4 aBark;
${$r}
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
`,Xl=`
in vec3 vWorld;
in vec3 vNormal;
in vec4 vBark;
uniform vec3 uBark;
uniform vec3 uRim;
uniform float uStays;
${jr}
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
float ridge = 0.7;
if (fine > 0.0) {
ridge = mix(0.7, 1.0 - (0.6 + 0.4 * sin(4.0 * angle + 2.0 * sin(q.y * 1.7))) * furrow(q, around) - 0.22 * furrow(q * vec2(3.0, 5.0), around * 3.0), fine);
}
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
`,qa={middle:.34,up:.535,down:.05,wide:.44,hollow:.02,masses:100,mass:.09,clumps:5,clump:.042,sprays:18,spray:.05,core:1500,dense:6.2,step:.028,twig:92e-5,taper:1.95,kinds:0},_a={middle:.17,up:.63,down:.11,wide:.64,hollow:0,masses:44,mass:.16,clumps:5,clump:.085,sprays:12,spray:.115,core:420,dense:4.5,step:.05,twig:.0028,taper:2.5,kinds:4};function Kr(t,o,n){let e=[];for(let s=0;s<t;s++){let c=-1;for(let a=0;a<o;a++){let i=n(s),r=e.reduce((f,l,h)=>h<s?Math.min(f,En(i.at,l.at)):f,9);r>c&&(c=r,e[s]=i)}}return e}function*Ql(t,o){let{middle:n,up:e,down:s,wide:c,clump:a,step:i}=t,r=Mo(o),f=()=>{let E=r()*2-1,C=r()*2*Math.PI,g=Math.sqrt(1-E*E);return[Math.cos(C)*g,E,Math.sin(C)*g]},l=(...E)=>z0(E.reduce((C,[g,D])=>x0(C,m0(g,D)),[0,0,0])),h=[0,1,0],p=([E,C,g])=>{let D=C>0?2.25:5;return(1+.13*(1-C*C)*k0(E*1.7+o,C*1.7,g*1.7))*((Math.hypot(E,g)/c)**D+(Math.abs(C)/(C>0?e:s))**D)**(-1/D)},d=Kr(t.masses,20,E=>{let C=E?f():h,g=t.mass*(.75+.5*r()),[D,B,z]=m0(C,p(C)*(E%4?1:.5));return{at:[D,n+B+(B<0?t.hollow*(1-(D*D+z*z)/c**2):0),z],out:C,size:g}}),w=Kr(t.masses*t.clumps,6,E=>{let{at:C,out:g,size:D}=d[E%d.length],B=l([f(),1],[g,.7],[h,.35]);return{at:x0(C,m0([B[0],B[1]*.8,B[2]],D)),out:B,size:a*(.75+.5*r())}}).filter(({at:E})=>E[1]>a*.35),y=Array.from({length:12},(E,C)=>{let g=1-(2*C+1)/12,D=Math.sqrt(1-g*g);return[Math.cos(C*2.39996)*D,g,Math.sin(C*2.39996)*D]}),x=y.reduce((E,[,C])=>E+.62+.38*C,0),M=new Float64Array(d.length*4),k=([E,C,g])=>{let D=0,[B,z,G]=[0,.001,0];d.forEach(({at:q,size:Q},W)=>{let[o0,n0,_]=[q[0]-E,q[1]-C,q[2]-g];M[W*4]=o0,M[W*4+1]=n0,M[W*4+2]=_,M[W*4+3]=o0*o0+n0*n0+_*_-(Q*1.15)**2});for(let q=0;q<12;q++){let[Q,W,o0]=y[q],n0=0;for(let N=0;N<M.length;N+=4){let J=M[N]*Q+M[N+1]*W+M[N+2]*o0,Y=J*J-M[N+3];if(Y>0){let p0=Math.sqrt(Y);n0+=Math.max(0,J+p0)-Math.max(0,J-p0)}}let _=Math.exp(-t.dense*n0)*(.62+.38*W);D+=_,B+=Q*_,z+=W*_,G+=o0*_}return{seen:D/x,way:z0([B,z,G])}},T=[],F=(E,C,g,D,B,z,G,q)=>{let Q=z0(Mt(g,Math.abs(g[1])<.95?h:[1,0,0]));T.push([...E,t.spray*C,...g,Math.atan2(xt(D,Q),xt(D,Mt(Q,g))),...B,Math.max(.03,z),t.kinds+r.int(4),G,q,r()])};yield;for(let{at:E,out:C,size:g}of w){for(let D=0;D<t.sprays;D++){let B=l([f(),1],[C,.45],[h,.4]),z=r(),[G,q,Q]=x0(m0(B,2),m0(E,40)),W=g*(.2+.85*Math.sqrt(z))*(1+.2*k0(G,q,Q)),o0=x0(E,m0([B[0],B[1]*.7,B[2]],W)),{seen:n0,way:_}=k(o0),N=n0*(.55+.45*Math.min(1,Math.max(0,.6+.7*B[1])))*(.5+.5*z);F(o0,.75+.5*r(),l([B,.15+.85*z**2],[f(),1]),l([B,.7],[h,.45],[f(),.5]),l([_,.7],[B,.8]),N,1.25+.2*r(),r()**2)}yield}let I=[],L=(E,C)=>I.push({at:E,parent:C,load:0})-1;if(t===qa){for(let E=0;E<13;E++)L([.004*Math.sin(E*.8+o),E*.0165-.02,.004*Math.cos(E*.7+o)],E-1);for(let E=0;E<6;E++)for(let C=1,g=12-E%3;C<=8;C++){let D=E?1.05+.4*(E*.37%1)-.115*C:1.45,B=[Math.cos(E*2.4+o)*Math.cos(D),Math.sin(D),Math.sin(E*2.4+o)*Math.cos(D)];g=L(x0(I[g].at,m0(l([B,1],[f(),.25]),i)),g)}}else for(let E=0;E<7;E++){let[C,g]=[Math.cos(E*2.4+o),Math.sin(E*2.4+o)];L([C*.12,.06,g*.12],L([C*.05,-.05,g*.05],-1))}let S=w.flatMap(({at:E,size:C})=>[0,.9].map(g=>({at:x0(E,m0(f(),g*C)),node:0,d:9})));for(let E=0,C=0;E<80&&S.length;E++){let g=new Map;S.forEach(D=>{for(let B=C;B<I.length;B++){let z=En(D.at,I[B].at);z<D.d&&(D.d=z,D.node=B)}g.set(D.node,x0(g.get(D.node)||[0,0,0],z0(x0(D.at,m0(I[D.node].at,-1)))))}),C=I.length,g.forEach((D,B)=>L(x0(I[B].at,m0(l([z0(D),1],[f(),.35]),i)),B)),S=S.filter(D=>D.d>(i*1.4)**2||L(D.at,D.node)<0),yield}for(let E=I.length-1;E>=0;E--){let{load:C,parent:g}=I[E],D=I[g];I[E].r=Math.max(t.twig,C**(1/t.taper)),D&&(D.load+=I[E].r**t.taper,D.next=D.next&&D.next.r>=I[E].r?D.next:I[E])}let U=I.filter(({at:E,r:C})=>C<t.twig*6&&E[1]>a*2);for(let E=0;E<t.core;E++){let{at:C}=U[r.int(U.length)],g=E%2,D=x0(C,[0,-n,0]),B=l([z0(D),.3],[f(),1]),z=g?x0([0,n,0],m0(D,.55+.35*r())):x0(C,m0(B,t.spray*.5)),{seen:G,way:q}=k(z);F(z,g?1.8:1.2,B,l([z0(D),.8],[f(),1]),q,G*(g?.6:.8),1.15,0),E%32===0&&(yield)}for(let E=T.length-1;E>0;E--){let C=r.int(E+1);[T[E],T[C]]=[T[C],T[E]]}return{sprays:new Float32Array(T.flat()),wood:yield*Zl(I,k)}}function*Zl(t,o){let n=[],e=[],s=[],c=new Map;for(let r of t){let f=t[r.parent];if(f&&f.next===r)continue;let l=f?[{at:f.at,r:r.r}]:[],h=r.r>.016?26:r.r>.005?8:r.r>.0025?5:3,p=Math.max(4,Math.round(r.r*805)),d=0,w=null;for(let y=r,x=0;y;y=y.next)x=Math.max(y.r,x*(f||y.at[1]>.18?.86:.99)),l.push({at:y.at,r:x});l.forEach(({at:y,r:x},M)=>{let k=l[Math.max(0,M-1)].at,T=l[Math.min(l.length-1,M+1)].at,F=x0(m0(y,.5),m0(x0(k,T),.25)),I=z0(x0(T,m0(k,-1)));w=w||(Math.abs(I[1])<.9?[0,1,0]:[1,0,0]),w=z0(x0(w,m0(I,-xt(w,I))));let L=Mt(I,w),S=f?0:Math.exp(-Math.max(0,F[1])/.042),U=f?0:Math.exp(-(((F[1]-.18)/.05)**2)),E=f?Math.min(f.r,x*(1+.7*Math.exp(-Math.sqrt(En(F,f.at))/(.9*f.r)))):x,{seen:C}=o(F),g=Math.round(Math.log(x)/Math.log(1.5));d+=Math.sqrt(En(y,k)),c.has(g)||c.set(g,[]);for(let D=0;D<=h;D++){let B=D/h*2*Math.PI,z=x0(m0(w,Math.cos(B)),m0(L,Math.sin(B))),G=S*(.85+(.35*Math.cos(3*B+1)+.3*Math.cos(5*B+2))*S);if(n.push(...x0(F,m0(z,E*(1+G+.2*U+.12*k0(z[0]*1.6,F[1]*14,z[2]*1.6+r.r*900))))),e.push(...z0(x0(z,[0,S*.6,0]))),s.push(D/h*p,d,p,C*(1-.6*S)),M&&D){let q=n.length/3-1,Q=q-h-1;c.get(g).push(Q-1,Q,q-1,Q,q,q-1)}}}),yield}let a=[...c].sort((r,f)=>f[0]-r[0]),i=0;return{positions:new Float32Array(n),normals:new Float32Array(e),extra:new Float32Array(s),indices:new Uint32Array(a.flatMap(([,r])=>r)),upTo:a.map(([r,f])=>[1.5**r,i+=f.length])}}var ti={positions:new Float32Array([-1,0,0,1,0,0,-1,.5,1,1,.5,1,-1,1,0,1,1,0]),normals:new Float32Array(18),indices:new Uint16Array([0,1,3,0,3,2,2,3,5,2,5,4]),extra:null};function*Yr(){let t=[];for(let o of[qa,_a])for(let n=0;n<2;n++)t.push({shape:o,...yield*Ql(o,o.kinds*2+3+n)});return t}function oi({sprays:t,wood:o}){let e=0;for(let s=0;s<t.length;s+=Pa)e=Math.max(e,Math.hypot(t[s],t[s+1]-.5,t[s+2])+t[s+3]);for(let s=0;s<o.positions.length;s+=3)e=Math.max(e,Math.hypot(o.positions[s],o.positions[s+1]-.5,o.positions[s+2]));return{middle:.5,most:e}}function Xr(t,{trees:o,bushes:n},e){let{gl:s}=t,c=(x,M,k,T,F,I,L=0)=>({model:e.filter(S=>S.shape===x)[M%2],place:k,turn:[Math.cos(T)*F,Math.sin(T)*F,I,L],bushy:x===_a,stays:1}),a=[...o.map(([x,M,k,T,F,I,L],S)=>c(qa,S,[x,M,k,T],I,.93+.1*(S*.37%1),F,L)),...n.map(([x,M,k,T,F],I)=>c(_a,I,[x,M,k,T*1.3],I*2.4,.85+.35*(I*.41%1),0,F))],i={},r=new Float32Array(3),f=null;e.forEach(x=>{x.ball=x.ball||oi(x)});let l=({model:{ball:x},place:[M,k,T,F],turn:I})=>t.sees(M,k+x.middle*F,T,F*(x.most*Math.max(1,Math.hypot(I[0],I[1]))+I[2]+.03));function h({place:x}){let{eye:M}=t.camera;return Math.max(.1,Math.hypot(M[0]-x[0],M[1]-x[1],M[2]-x[2]))}let p=x=>t.renderHeight*.5*t.camera.projection[5]*x.place[3]/h(x);function d(x,M){let k=(M==="color"?.25:1)/p(x),T=0;for(let[F,I]of x.model.wood.upTo)T=F>=k||!T?I:T;return T}function w(){s.activeTexture(s.TEXTURE0+bn);let x=dt(s,{width:Te,height:Te,internalFormat:s.RGBA8,format:s.RGBA,type:s.UNSIGNED_BYTE,filter:s.LINEAR_MIPMAP_LINEAR}),{program:M}=t.link(ro,$l);return t.once(()=>y(x,M)),x}function y(x,M){let k=Ut(s,x);s.bindFramebuffer(s.FRAMEBUFFER,k),s.viewport(0,0,Te,Te),[s.DEPTH_TEST,s.CULL_FACE,s.BLEND].forEach(F=>s.disable(F)),s.useProgram(M),s.bindVertexArray(null),s.drawArrays(s.TRIANGLES,0,3),s.bindFramebuffer(s.FRAMEBUFFER,null),s.deleteFramebuffer(k),s.deleteProgram(M),s.activeTexture(s.TEXTURE0+bn),s.bindTexture(s.TEXTURE_2D,x),s.generateMipmap(s.TEXTURE_2D);let T=s.getExtension("EXT_texture_filter_anisotropic");T&&s.texParameterf(s.TEXTURE_2D,T.TEXTURE_MAX_ANISOTROPY_EXT,4)}return{rim:r,shelter:(x,M)=>a.reduce((k,{place:T,bushy:F})=>{let I=((x-T[0])**2+(M-T[2])**2)/T[3]**2;return k*(1-(F?.75*Math.exp(-I/.55):.5*Math.exp(-I/.16)+.42*Math.exp(-I/.012)))},1),clear(x){let{eye:M,center:k,projection:T}=t.camera,F=[0,1,2].map(L=>k[L]-M[L]),I=Math.hypot(...F);a.forEach(L=>{let{place:S,bushy:U}=L,[E,C]=U?[.4,.62]:[.56,.47],g=[S[0]-M[0],S[1]+E*S[3]-M[1],S[2]-M[2]],D=g.reduce((q,Q,W)=>q+Q*F[W]/I,0),B=Math.sqrt(Math.max(0,g.reduce((q,Q)=>q+Q*Q,0)-D*D))-C*S[3],G=D<.74*I&&B<(U?0:.7*Math.max(0,D)/T[0])?0:1;L.stays=x?Math.min(1,Math.max(0,L.stays+Math.sign(G-L.stays)*x/.5)):G})},settled:()=>a.every(x=>x.cast===d(x,"shadow")),dress(x){Object.entries({leaf:"#778d4e",young:"#b4c262",shrub:"#64893f",shoot:"#a3bf5c",bark:"#857b6e"}).forEach(([M,k])=>{i[M]=to(k,[]).map((T,F)=>T*(x?[.36,.52,.62][F]:1))})},gpu(){let x={uSprays:bn};f={atlas:w(),leaf:t.program({vertex:Wr,fragment:Vl,samplers:x}).color,shade:t.program({vertex:`#define SHADOW
${Wr}`,fragment:jl,samplers:x}).color,bark:t.program({vertex:Yl,fragment:Xl,shadow:!0})},e.forEach(M=>{M.limbs=at(s,M.wood),M.leaves=at(s,ti,{buffer:Ot(s,s.ARRAY_BUFFER,M.sprays),stride:Pa*4,attributes:[3,4,5,6].map((k,T)=>({location:k,size:4,offset:T*16}))})})},draw(x,M=.65){let k=x==="shadow",T=x==="reflection",F=k?a:a.filter(E=>E.stays>0&&l(E)).sort((E,C)=>h(E)-h(C));if(!F.length)return;let I=({program:E,uniforms:C})=>(s.useProgram(E),s.uniform3fv(C.uBark||null,i.bark),s.uniform3fv(C.uRim||null,r),C),L=(E,{place:C,turn:g,stays:D})=>{s.uniform4fv(E.uPlace,C),s.uniform4fv(E.uTurn,g),s.uniform1f(E.uStays||null,D)},S=I(k?f.shade:f.leaf);s.activeTexture(s.TEXTURE0+bn),s.bindTexture(s.TEXTURE_2D,f.atlas),s.uniform1f(S.uHard||null,T?1:0),s.disable(s.CULL_FACE),x==="color"&&s.enable(s.SAMPLE_ALPHA_TO_COVERAGE),F.forEach(E=>{let{model:C,bushy:g}=E,D=C.sprays.length/Pa,B=k?M:Math.min(1.1,Math.max(.33,p(E)/400))*(T?.4:1);L(S,E),s.uniform3fv(S.uLeaf||null,g?i.shrub:i.leaf),s.uniform3fv(S.uYoung||null,g?i.shoot:i.young),s.uniform2f(S.uWide,1/Math.sqrt(Math.min(1,.93*B)),1/(D*B)),mt(s,C.leaves,Math.ceil(D*Math.min(1,B)))}),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.enable(s.CULL_FACE);let U=I(k?f.bark.shadow:f.bark.color);s.depthFunc(s.LESS),F.forEach(E=>{let{model:C,stays:g}=E,D=d(E,x);E.cast=k?D:E.cast,L(U,E),g<1&&x==="color"&&s.enable(s.SAMPLE_ALPHA_TO_COVERAGE),mt(s,C.limbs,0,D),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE)}),s.depthFunc(k?s.LESS:s.LEQUAL)}}}var An=16,Oa=768,Ua=144,Qr=.36,ei=.62,Na=8,It=t=>t.toFixed(4),ni=(t,o)=>`
layout(location = 0) in vec3 aPosition;
uniform vec3 uBoat;
out vec3 vWater;
out vec3 vSide;
${t}
${sr}
void main() {

float x = aPosition.x * ${It(d0.length*1.2)};
float out1 = (aPosition.z * 0.5 + 0.5) * ${It(ei)};
vec3 p = vec3(x, 0.0, hullSide(vec2(x, 0.0)) + out1);
vec2 slope = slopeOf(uBoat.xz + p.xz * ${It(o)});
vec3 r = reflect(-uLightDir.xyz, normalize(vec3(-slope.x, 1.0, -slope.y)));
float near = max(-r.z, 0.08);
float t = out1 / near;
for (int i = 0; i < 4; i++) {
vec3 q = p + r * t;
t = max(t + 0.8 * (q.z - hullSide(q.xy)) / near, 0.0);
}
vWater = p;
vSide = p + r * t;
gl_Position = vec4(vSide.x / ${It(d0.length)}, vSide.y / ${It(Qr)} * 2.0 - 1.0, 0.0, 1.0);
}
`,ai=`
in vec3 vWater;
in vec3 vSide;
out vec4 outColor;
void main() {
float before = length(cross(dFdx(vWater), dFdy(vWater)));
float after = length(cross(dFdx(vSide), dFdy(vSide)));
outColor = vec4(min(before / max(after, 1e-12), ${It(Na)}) / ${It(Na)});
}
`,Zr=(t,o)=>`
uniform sampler2D uGlimmer;
vec3 paint = vec3(0.0);
void dress(inout vec3 n, inout vec4 colour, inout vec4 surface, inout vec2 detailed, inout float relief, inout float ao) {
if (vMaterial != 0) {
return;
}


vec3 p = vLocal;
float pixel = length(fwidth(p));
float cloud = noise3(p * vec3(2.6, 9.0, 2.6) + 4.0);
float brush = 0.5;
float runs = 0.0;
float chips = 0.0;
float grey = dot(colour.rgb, vec3(0.3, 0.55, 0.15));

if (pixel < 0.0026) {
brush = mix(noise3(p * vec3(14.0, 330.0, 330.0)), 0.5, smoothstep(0.0008, 0.0026, pixel));
}
if (p.y < 0.3) {
runs = noise3(vec3(p.x * 46.0, p.y * 3.0, 1.0)) * 0.6 + noise3(vec3(p.x * 120.0, p.y * 5.0, 5.0)) * 0.4;
}
if (pixel < 0.004) {
float seam = abs(fract(p.y * 14.0 + 0.5) - 0.5) / 14.0;
float worn = noise3(p * vec3(5.0, 11.0, 5.0) + 17.0) + 0.24 * exp(-seam * 260.0) + 0.2 * smoothstep(1.2, 1.7, abs(p.x)) - 0.26;
chips = noise3(p * vec3(34.0, 120.0, 34.0) + 8.0) * 0.6 + noise3(p * vec3(110.0, 330.0, 110.0)) * 0.4;
chips = smoothstep(0.0, 0.03, chips - 0.96 + 0.52 * worn) * (1.0 - smoothstep(0.0012, 0.004, pixel));
}
colour.rgb = mix(colour.rgb, vec3(grey * 1.5), 0.16 * smoothstep(0.02, 0.3, p.y) * (0.5 + cloud));
colour.rgb *= (0.8 + 0.3 * cloud) * (0.93 + 0.14 * brush) * (1.0 - 0.22 * smoothstep(0.55, 0.85, runs) * smoothstep(0.3, 0.1, p.y));
colour.rgb = mix(colour.rgb, vec3(0.3, 0.22, 0.15) * (0.7 + 0.5 * brush), 0.85 * chips);
colour.a = mix(colour.a + 0.16 * (cloud - 0.4), 0.85, chips);

float high = (vWorld.y - ${It(t)}) / ${It(o)};
float ragged = 0.0;

if (p.y < 0.062 || high < 0.036) {
ragged = 0.016 * (noise3(vec3(p.x * 9.0, 2.0, p.z)) - 0.5) + 0.007 * (noise3(vec3(p.x * 60.0, 3.0, p.z)) - 0.5);
}
float stain = smoothstep(0.05, 0.012, p.y + ragged);
float wet = smoothstep(0.024, 0.01, high + ragged);
colour.rgb *= mix(vec3(1.0), vec3(0.4, 0.46, 0.36), 0.8 * stain) * mix(1.0, 0.72, wet);
colour.a = mix(colour.a, 0.14, wet);
detailed.x += 0.5 * brush - 0.8 * chips;
paint = colour.rgb * detailed.y;
}
vec3 finish(vec3 n, vec3 v, float shadow) {
float high = (vWorld.y - ${It(t)}) / ${It(o)};
vec2 q = vec2(vLocal.x / ${It(2*d0.length)} + 0.5, high / ${It(Qr)});

vec2 texels = fwidth(q) * vec2(${Oa}.0, ${Ua}.0);
if (vMaterial != 0 || vLocal.z < 0.0 || high < 0.0) {
return vec3(0.0);
}



float net = textureLod(uGlimmer, q, max(1.0, log2(max(texels.x, texels.y)))).r * ${It(Na)};
return paint / PI * uLightColor.rgb * uLightDir.w * uLightDir.y * net * 0.14;
}
`;function tc(t,{water:o,samplers:n,set:e,grid:s,scale:c}){let{gl:a}=t,i=null;return{gpu(){let r=dt(a,{width:Oa,height:Ua,internalFormat:a.RGBA8,format:a.RGBA,type:a.UNSIGNED_BYTE,filter:a.LINEAR_MIPMAP_LINEAR});i={texture:r,framebuffer:Ut(a,r),program:t.link(`${et}${Ge}${ni(o,c)}`,`${et}${ai}`,n),mesh:at(a,s)},a.bindFramebuffer(a.FRAMEBUFFER,null)},draw(r,f,l){let h=i.program.uniforms;a.bindFramebuffer(a.FRAMEBUFFER,i.framebuffer),a.viewport(0,0,Oa,Ua),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.useProgram(i.program.program),a.uniform3f(h.uBoat,r,f,l),e(h),a.disable(a.DEPTH_TEST),a.disable(a.CULL_FACE),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE),mt(a,i.mesh),a.disable(a.BLEND),a.activeTexture(a.TEXTURE0+An),a.bindTexture(a.TEXTURE_2D,i.texture),a.generateMipmap(a.TEXTURE_2D)},bind(){a.activeTexture(a.TEXTURE0+An),a.bindTexture(a.TEXTURE_2D,i.texture)}}}var no=1024,oc=.62,Fn=12,ec=15e3,kn=81,si=9,ce=8,zn=13,ri=120,ci=.7,li=2.7,ii=.04,fi=60,nc=`
float next(inout uint seed) {
seed = seed * 747796405u + 2891336453u;
uint word = ((seed >> ((seed >> 28u) + 4u)) ^ seed) * 277803737u;
return float((word >> 22u) ^ word) / 4294967296.0;
}
vec2 heading(float a) {
return vec2(sin(a), cos(a));
}
`,hi=`${et}
out vec3 vAt;
flat out vec4 vKind;
flat out vec2 vWay;
${nc}
void main() {
int id = gl_InstanceID / 4;
uint seed = uint(id) * 7919u + 17u;
float level = float(id) / ${ec}.0;
float side = float(gl_VertexID % 2) * 2.0 - 1.0;
float t = float(gl_VertexID / 2) / 5.0;

uint tuft = uint(next(seed) * ${kn}.0);
uint grown = tuft * 104729u + 5u;
vec2 heart = (vec2(float(tuft % ${Math.sqrt(kn)}u), float(tuft / ${Math.sqrt(kn)}u)) + vec2(next(grown), next(grown))) / ${Math.sqrt(kn)}.0;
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
`,ui=`${et}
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
`,mi=t=>`${et}
${t}
in vec2 vUv;
uniform vec4 uField;
out vec4 outColor;
void main() {
vec2 p = uField.xy + vUv / uField.zw;
outColor = vec4(noise(p * 0.8 + 7.0) * 0.55 + noise(p * 2.9) * 0.45, noise(p * 1.5 + 3.0) * 0.65 + noise(p * 5.3 + 1.0) * 0.35,
noise(p * 1.9 + 11.0) * 0.6 + noise(p * 7.7 + 5.0) * 0.4, 1.0);
}
`,ac=`
uniform vec3 uLeaf;
uniform vec3 uYoung;
uniform vec3 uStraw;
uniform sampler2D uSward;
uniform vec4 uField;
vec3 sward(vec2 p) {
vec3 s = texture(uSward, (p - uField.xy) * uField.zw).rgb;

return vec3(s.x, smoothstep(0.5, 0.78, s.y), s.z);
}
vec3 blade(float light, float own, vec3 s) {
vec3 green = mix(uLeaf, uYoung, clamp(own * 0.75 + 1.3 * s.x - 0.55, 0.0, 1.0)) * mix(0.72, 1.2, s.z);
return mix(green, uStraw, 0.85 * smoothstep(0.95 - 0.3 * s.y, 1.0 - 0.12 * s.y, own)) * light;
}
`,sc=`${ac}
uniform sampler2D uTurf;
struct Turf {
vec3 albedo;
float light;
vec3 n;
};
Turf turf(vec2 p, vec3 s) {
vec2 q = vec2(0.8 * p.x - 0.6 * p.y, 0.6 * p.x + 0.8 * p.y);
vec4 a = texture(uTurf, p / ${oc.toFixed(3)});
vec4 b = texture(uTurf, q / ${(oc*1.27).toFixed(3)} + 0.37);
float which = smoothstep(-0.12, 0.12, noise(p * 6.5 + 2.0) - 0.5 + 0.35 * (b.a - a.a));
vec2 tilt = mix(a.rg * 2.0 - 1.0, mat2(0.8, -0.6, 0.6, 0.8) * (b.rg * 2.0 - 1.0), which);
float light = mix(a.a, b.a, which) / 0.75;
return Turf(blade(light, mix(a.b, b.b, which), s), light, normalize(vec3(tilt.x, 0.85, tilt.y)));
}
`,di=t=>`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aTuft;
layout(location = 4) in vec4 aKind;
uniform float uWind;
uniform float uWide;
out vec3 vColor;
out float vAcross;
out float vThere;
${Es}${t}${ac}${nc}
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
`,pi=`
in vec3 vColor;
in float vAcross;
in float vThere;
void main() {
writeFading(vColor * (1.0 + 0.14 * (smoothstep(0.35, 0.0, abs(vAcross)) - 0.4) * (1.0 - smoothstep(0.3, 1.0, fwidth(vAcross)))), vThere, 1.0);
}
`;function vi(){let t=[],o=[];for(let n=0;n<si;n++){let e=n*5;t.push(-1,0,n,1,0,n,-1,.5,n,1,.5,n,0,1,n),o.push(e,e+1,e+2,e+2,e+1,e+3,e+2,e+3,e+4)}return{positions:new Float32Array(t),normals:new Float32Array(t.length),indices:new Uint16Array(o),extra:null}}function xi(t,o,[n,e],s){let c=new Map;for(let f=0;f<o;f++){let l=t.subarray(f*ce,(f+1)*ce),[h,p]=[l[1]-e,l[0]-n].map(w=>Math.floor(w/ci)),d=h*1e3+p;c.set(d,c.get(d)||[]),c.get(d).push(l)}let a=new Float32Array(o*ce),i=0,r=[...c].sort((f,l)=>f[0]-l[0]).map(([,f])=>{let l=f.map(([d,w])=>[d,s(d,w),w]),h=[0,1,2].map(d=>(Math.min(...l.map(w=>w[d]))+Math.max(...l.map(w=>w[d])))/2),p=Math.max(...l.map((d,w)=>Math.hypot(...d.map((y,x)=>y-h[x]))+li*f[w][2]+f[w][5]))+ii;return f.forEach((d,w)=>a.set(d,(i+w)*ce)),i+=f.length,{first:i-f.length,count:f.length,x:h[0],y:h[1],z:h[2],radius:p}});return{data:a,pieces:r}}function rc(t,{noise:o,land:n,area:e,height:s,tufts:c}){let{gl:a}=t,i={},r=[e[0],e[1],1/(e[2]-e[0]),1/(e[3]-e[1])],f=null;function l(){a.activeTexture(a.TEXTURE0+Fn);let x=dt(a,{width:no,height:no,internalFormat:a.RGBA8,format:a.RGBA,type:a.UNSIGNED_BYTE,filter:a.LINEAR_MIPMAP_LINEAR,wrap:a.REPEAT}),{program:M}=t.link(hi,ui);return t.once(()=>h(x,M)),x}function h(x,M){let[k,T]=[a.createFramebuffer(),a.createFramebuffer()],F=a.createRenderbuffer();a.bindRenderbuffer(a.RENDERBUFFER,F),a.renderbufferStorageMultisample(a.RENDERBUFFER,Math.min(4,a.getParameter(a.MAX_SAMPLES)),a.RGBA8,no,no),a.bindFramebuffer(a.FRAMEBUFFER,T),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,x,0),a.bindFramebuffer(a.FRAMEBUFFER,k),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,F),a.viewport(0,0,no,no),[a.DEPTH_TEST,a.CULL_FACE,a.BLEND].forEach(L=>a.disable(L)),a.clearColor(.5,.5,.9,.07),a.clear(a.COLOR_BUFFER_BIT),a.useProgram(M),a.bindVertexArray(null),a.drawArraysInstanced(a.TRIANGLE_STRIP,0,12,ec*4),a.bindFramebuffer(a.READ_FRAMEBUFFER,k),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,T),a.blitFramebuffer(0,0,no,no,0,0,no,no,a.COLOR_BUFFER_BIT,a.NEAREST),a.bindFramebuffer(a.FRAMEBUFFER,null),a.deleteFramebuffer(k),a.deleteFramebuffer(T),a.deleteRenderbuffer(F),a.deleteProgram(M),a.activeTexture(a.TEXTURE0+Fn),a.bindTexture(a.TEXTURE_2D,x),a.generateMipmap(a.TEXTURE_2D);let I=a.getExtension("EXT_texture_filter_anisotropic");I&&a.texParameterf(a.TEXTURE_2D,I.TEXTURE_MAX_ANISOTROPY_EXT,4)}function p(){let[x,M]=[e[2]-e[0],e[3]-e[1]].map(F=>Math.round(F*ri));a.activeTexture(a.TEXTURE0+zn);let k=dt(a,{width:x,height:M,internalFormat:a.RGB10_A2,format:a.RGBA,type:a.UNSIGNED_INT_2_10_10_10_REV}),T=t.link(ro,mi(o));return t.once(()=>d(k,x,M,T)),k}function d(x,M,k,{program:T,uniforms:F}){let I=Ut(a,x);a.bindFramebuffer(a.FRAMEBUFFER,I),a.viewport(0,0,M,k),[a.DEPTH_TEST,a.CULL_FACE,a.BLEND].forEach(L=>a.disable(L)),a.useProgram(T),a.uniform4fv(F.uField,r),a.bindVertexArray(null),a.drawArrays(a.TRIANGLES,0,3),a.bindFramebuffer(a.FRAMEBUFFER,null),a.deleteFramebuffer(I),a.deleteProgram(T)}let w=x=>{a.uniform3fv(x.uLeaf,i.leaf),a.uniform3fv(x.uYoung,i.young),a.uniform3fv(x.uStraw,i.straw),a.uniform4fv(x.uField,r),a.activeTexture(a.TEXTURE0+zn),a.bindTexture(a.TEXTURE_2D,f.map)};function y(x,M){if(x.most!==M){let{data:F,pieces:I}=xi(x.list,M,e,s);a.bindBuffer(a.ARRAY_BUFFER,x.instances.buffer),a.bufferData(a.ARRAY_BUFFER,F,a.STATIC_DRAW),Object.assign(x,{most:M,pieces:I})}let k=0,T=0;for(let F=0;F<=x.pieces.length;F++){let I=x.pieces[F];I&&!t.sees(I.x,I.y,I.z,I.radius)||(T&&(!I||I.first-T>fi)&&(ys(a,x.mesh,x.instances,k),mt(a,x.mesh,T-k),T=0),I&&(k=T?k:I.first,T=I.first+I.count))}}return{samplers:{uTurf:Fn,uSward:zn},dress(x){Object.entries({leaf:"#7d8f35",young:"#afbd52",straw:"#c8b47c"}).forEach(([M,k])=>{i[M]=to(k,[]).map((T,F)=>T*(x?[.36,.52,.62][F]:1))})},gpu(){let x=vi();f={tile:l(),map:p(),program:t.program({vertex:di(`${o}${n}`),fragment:pi,samplers:{uGround:8,uSward:zn}}).color,tufts:c.map(M=>{let k={buffer:Ot(a,a.ARRAY_BUFFER,M),stride:ce*4,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16}]};return{list:M,instances:k,mesh:at(a,x,k),most:0,pieces:[]}})}},bind(x){a.activeTexture(a.TEXTURE0+Fn),a.bindTexture(a.TEXTURE_2D,f.tile),w(x)},draw(x){let{program:M,uniforms:k}=f.program,T=Math.min(1,Math.max(.3,t.renderHeight/700));a.useProgram(M),w(k),a.uniform1f(k.uWind,t.still?0:.5),a.uniform1f(k.uWide,1/Math.sqrt(T)),a.disable(a.CULL_FACE),f.tufts.slice(0,x==="reflection"?1:2).forEach(F=>y(F,Math.ceil(F.list.length/ce*T))),a.enable(a.CULL_FACE)}}}function Mi(t){let o=new Uint16Array(16384).fill(32768),n=new Uint16Array(16384).fill(32768),e=5,s=4294967295,c=(t[1]<<24|t[2]<<16|t[3]<<8|t[4])>>>0;function a(r){let f=o[r]+n[r]>>>5||1,l=(s>>>12)*f,h=0;for(c<l?(s=l,o[r]+=65535-o[r]>>4,n[r]+=65535-n[r]>>7):(c-=l,s-=l,o[r]-=o[r]>>4,n[r]-=n[r]>>7,h=1);s<16777216;)s=s<<8>>>0,c=(c<<8|t[e++])>>>0;return h}function i(r){let f=0;for(let l=0;l<r;l++){s>>>=1;let h=c>=s?1:0;for(c-=h*s,f=f*2+h;s<16777216;)s=s<<8>>>0,c=(c<<8|t[e++])>>>0}return f}return{bit:a,raw:i,...gi(a,i)}}function gi(t,o){let n=(c,a,i=0)=>{let r=1;for(let f=a-1;f>=0;f--)r=r*2+t(c+r,i>>f&1);return r-(1<<a)};return{tree:n,number:(c,a=0)=>{let i=Math.abs(a),r=n(c,4,32-Math.clz32(i));if(r===0)return 0;let f=t(c+16,a<0?1:0),l=1;return r>1&&(l=2+t(c+16+r,i>>r-2&1),r>2&&(l=l*2**(r-2)+o(r-2,i&2**(r-2)-1))),f?-l:l},step:(c=0)=>{let a=new Float32Array([c]),i=new Uint32Array(a.buffer);return i[0]=o(32,i[0]),a[0]}}}var wi=0,yi=1,bi=2,Ei=3;var lc=0,Ga=lc+400*8,ic=Ga+32,fc=ic+4,hc=fc+2*258,cc=hc+2;function Ai(t,o,n,e,s){let c=new(n>65535?Uint32Array:Uint16Array)(e*3),a=new Int32Array(n*3),i=new Uint8Array(n),[r,f,l,h]=[0,1,2,3].map(()=>new Int32Array(s)),p=new Int32Array(n).fill(-1),d=0,w=0,y=0,x=0,M=(F,I,L,S)=>(r[w]=F,l[w]=I,f[w]=L,h[w]=S,p[F]=w,w++),k=(F,I,L)=>{c[y*3]=F,c[y*3+1]=I,c[y*3+2]=L,i[F]+=1,i[I]+=1,i[L]+=1,y+=1},T=(F,I,L)=>(a[d*3]=F,a[d*3+1]=I,a[d*3+2]=L,d++);for(let F=0;y<e;){let I=o&&o.begin(d),L=[];for(let C=0;C<3;C++){let g=C?L[C-1]:Math.max(0,d-1);L.push(t.bit(ic+C,o&&(I[C]===-1?1:0))?T(C?L[0]:g,g,C?L[0]:g):d-1-t.number(Ga,o&&d-1-I[C]))}let[S,U,E]=L;for(k(S,U,E),M(S,w+2,w+1,E),M(U,w-1,w+1,S),M(E,w-1,w-2,U);F<w;F++)for(;r[F]>=0;){let C=f[F],g=l[F],[D,B]=[r[F],r[C]],z=C>F?r[f[C]]:-1,G=g>F?r[g]:-1,q=t.tree(lc+8*(x+5*(Math.min(9,i[D])+10*Math.min(7,i[B]))),3,o&&o.step(D,B,z,G,d));if(x=q,q===wi)break;if(q===yi){let Q=T(D,B,h[F]);k(B,D,Q),f[F]=l[C]=M(Q,F,C,D),h[F]=B}else if(q===bi){let Q=f[C];k(B,D,r[Q]),r[C]=-1,f[F]=Q,l[Q]=F,h[F]=B,Q===g&&(r[F]=r[Q]=-1)}else if(q===Ei)k(B,D,r[g]),r[F]=-1,f[g]=C,l[C]=g,h[g]=D;else{let Q=d-1-t.number(Ga,o&&d-1-o.old),W=p[Q];if(k(B,D,Q),W>=0&&r[W]===Q){let o0=M(Q,l[W],C,D);f[l[o0]]=o0,l[C]=o0,f[F]=W,l[W]=F}else f[F]=l[C]=M(Q,F,C,D);h[F]=B}}}return{indices:c,from:a,count:w}}function Fi(t,o){let n=new Float64Array(t.length);for(let e=0;e<o.length;e+=3){let s=o[e]*3,c=o[e+1]*3,a=o[e+2]*3,i=t[c]-t[s],r=t[c+1]-t[s+1],f=t[c+2]-t[s+2],l=t[a]-t[s],h=t[a+1]-t[s+1],p=t[a+2]-t[s+2],d=r*p-f*h,w=f*l-i*p,y=i*h-r*l;n[s]+=d,n[s+1]+=w,n[s+2]+=y,n[c]+=d,n[c+1]+=w,n[c+2]+=y,n[a]+=d,n[a+1]+=w,n[a+2]+=y}return n}var Ha=255;var ki=1,zi=2;function*Ti(t,o=null){let n=t.raw(20,o&&o.vertices),e=t.raw(20,o&&o.triangles),s=t.raw(21,o&&o.nodes),{indices:c,from:a,count:i}=Ai(t,o,n,e,s),r={indices:c},f=0;o&&o.wound(i),yield;let l=[],h=(x,M,k,T)=>{let F=t.step(o&&o.steps[x][k]),I=t.raw(1,o&&(o.roots.includes(x+k)?1:0)),L=t.raw(2,o&&o.way(x,k,a,F,l)),S=L===zi?l[k]:null,U=new Int32Array(n),E=cc+512*f,C=0;for(let g=0;g<n;g++){let D=a[g*3],B=a[g*3+1],z=a[g*3+2],G=L===ki?U[D]+U[B]>>1:U[D]+U[B]-U[z]+(S?S[g]-S[D]-S[B]+S[z]:0),q=t.number(E+32*Math.min(15,C),o&&Math.round(o.value(x,g*M+k)/F)-G);U[g]=G+q,C=C+32-Math.clz32(Math.abs(q))+1>>1}for(let g=0;g<n;g++){let D=U[g]*F;T[g*M+k]=I?D*Math.abs(D):D}return f+=1,U};function*p(x,M,k=[]){let T=new Float32Array(n*M);for(let F=0;F<M;F++)k[F]=h(x,M,F,T),yield;return T}r.positions=yield*p("positions",3,l);let d=Fi(r.positions,c),w=cc+512*f;r.normals=new Float32Array(n*3),f+=2;let y=0;for(let x=0;x<n;x++){let[M,k,T]=[d[x*3],d[x*3+1],d[x*3+2]],F=Math.sqrt(M*M+k*k+T*T);F>0?(M/=F,k/=F,T/=F):k=1;let I=T>=0?1:-1,L=-1/(I+T),S=M*k*L,U=[1+I*M*M*L,I*S,-I*M],E=[S,I+k*k*L,-k],C=o&&o.lean(x,[M,k,T],U,E,Ha),g=t.bit(hc,o&&(C[2]<0?1:0))?-1:1,D=t.number(w+32*Math.min(15,y),o&&C[0]),B=t.number(w+32*(16+Math.min(15,y)),o&&C[1]),[z,G]=[D/Ha,B/Ha],q=g*Math.sqrt(Math.max(0,1-z*z-G*G));y=y+32-Math.clz32(Math.abs(D)+Math.abs(B))>>1,r.normals[x*3]=z*U[0]+G*E[0]+q*M,r.normals[x*3+1]=z*U[1]+G*E[1]+q*k,r.normals[x*3+2]=z*U[2]+G*E[2]+q*T}yield,r.extra=new Float32Array(n*4);for(let x=0;x<2;x++)for(let M=0;M<n;M++){let k=[0,1].map(I=>r.extra[a[M*3+I]*4+x]),T=o&&o.value("extra",M*4+x),F=fc+x*258;r.extra[M*4+x]=t.bit(F,o&&(T===k[0]?0:1))===0?k[0]:k[1]!==k[0]&&t.bit(F+1,o&&(T===k[1]?0:1))===0?k[1]:t.tree(F+2,8,T||0)}h("extra",4,2,r.extra),h("extra",4,3,r.extra),yield;for(let[x,M]of[["skin",4],["flow",3],["open",1],["dense",1]])r[x]=t.raw(1,o&&(o.steps[x]?1:0))?yield*p(x,M):null;return r}var Ci=8;function*uc(t){let o=Mi(t.subarray(Ci)),n=[];for(let e=o.raw(4);e>0;e--)n.push(yield*Ti(o));return n}var Si=import.meta.url.replace(/gl\/(?:chunks\/)?[^/]*$/,"");async function mc(t){let o=await fetch(new URL(t,Si));if(!o.ok)throw new Error(`${t}: ${o.status}`);return new Uint8Array(await o.arrayBuffer())}function*Ce(t){return va(yield*uc(t))}var Di=()=>new Promise(t=>{let{port1:o,port2:n}=new MessageChannel;o.onmessage=()=>{o.close(),t()},n.postMessage(null)});async function dc(t){let o=performance.now(),n=t.next();for(;!n.done;)performance.now()-o>6&&(await Di(),o=performance.now()),n=t.next();return n.value}function Ii(t,o){let n=Mo(t),e=Array.from({length:6},()=>{let r=n()*1.6-.8,f=n()*2*Math.PI,l=Math.sqrt(1-r*r);return{way:[Math.cos(f)*l,r,Math.sin(f)*l],at:.7+.28*n()}}),s=r=>{let[f,l,h]=r,p=1+.2*k0(f*1.1+t,l*1.1,h*1.1)+.1*k0(f*2.7,l*2.7+t,h*2.7)+.035*k0(f*6.5,l*6.5,h*6.5+t);return e.forEach(({way:d,at:w})=>{let y=xt(r,d);if(y>.1){let x=w/y,M=Math.max(0,.14-Math.abs(p-x))/.14;p=Math.min(p,x)-M*M*.035}}),m0(r,p)},c=Go(1,o,Math.round(o/1.5)),{positions:a,normals:i}=c;for(let r=0;r<a.length;r+=3){let f=z0([a[r],a[r+1],a[r+2]]),l=z0(Mt(f,Math.abs(f[1])<.9?[0,1,0]:[1,0,0])),h=Mt(f,l),p=(w,y)=>s(z0(f.map((x,M)=>x+w[M]*y))),d=w=>{let[y,x]=[p(w,.03),p(w,-.03)];return y.map((M,k)=>M-x[k])};a.set(s(f),r),i.set(z0(Mt(d(l),d(h))),r)}return c}function*Li({stones:t,cattails:o}){let n=[3,8,14,21,27,35],e=[];for(let[s,[c,a,i,r,f,l,h]]of t.entries())e.push([Ii(n[s%n.length],Math.max(12,Math.round(112*Math.sqrt(l)))),{at:[c,a,i],scale:[r,f,l],turn:[.25*Math.sin(h*3),h,.2*Math.cos(h*5)]},[0,0]]),yield;return o.forEach(([s,c,a,i,r,f])=>{let l=Math.sin(f)*r,h=Math.cos(f)*r,p=d=>[s+l*d*d,c+i*d,a+h*d*d];e.push([Nt([p(0),p(.45),p(.8),p(1.12)],[.0034,.003,.0024,8e-4],6),{},[0,1]],[Nt([p(.755),p(.765),p(.85),p(.94),p(.95)],[.004,.0082,.0088,.0082,.003],9),{},[0,2]]);for(let d=0;d<4;d++){let w=So(i*(.72+.13*((d*.37+r*40)%1)+.12*(d%2)),.0062,.3+.55*((d*.61+f)%1),-.3,0,8,2).sheet;e.push([w,{at:[s,c,a],turn:[0,f+1.7*d+.6,0]},[0,1]])}}),$t(e)}function Ri({flowers:t}){let o=So(.0098,.0021,.25,.1,0,3,1).sheet,n=So(.0085,.0052,.5,.6,0,3,2).sheet,e=Go(1,6,4),s=[];return t.forEach(([c,a,i,r,f],l)=>{let[h,p]=[Math.sin(l*2.1)*.012,Math.cos(l*2.1)*.012],d=[c+h,a+r,i+p],w=f?5:13;s.push([Nt([[c,a,i],[c+h*.4,a+r*.6,i+p*.4],d],[.0013,.0011,9e-4],4),{},[0,1]]);for(let y=0;y<w;y++)s.push([f?n:o,{at:d,turn:[f?.75:1.32,y/w*2*Math.PI,0]},[0,f?4:3]]);s.push([e,{at:[d[0],d[1]+(f?.0015:6e-4),d[2]],scale:f?.0018:[.0034,.0019,.0034]},[0,4]])}),$t(s)}var Bi=t=>`
void dress(inout vec3 n, inout vec4 colour, inout vec4 surface, inout vec2 detailed, inout float relief, inout float ao) {
if (vMaterial != 0) {
return;
}
vec3 p = vLocal;
float far = length(fwidth(p));

float kind = noise3(vec3(p.x * 4.3, 1.0, p.z * 4.3) + 3.0);
float cloud = noise3(p * 26.0);
float mottle = noise3(p * 88.0 + 5.0);
float grain = 0.5;
float crack = smoothstep(0.45, 0.7, noise3(p * 17.0 + 2.0));
if (far < 0.0024) {
grain = mix(noise3(p * 390.0) * 0.6 + noise3(p * 830.0) * 0.4, 0.5, smoothstep(0.0008, 0.0024, far));
}
if (crack > 0.0) {
crack *= smoothstep(0.035, 0.0, abs(noise3(p * vec3(31.0, 47.0, 31.0) + 11.0) - 0.5));
}
vec3 rock = mix(mix(vec3(0.33, 0.325, 0.31), vec3(0.42, 0.33, 0.23), smoothstep(0.5, 0.68, kind)), vec3(0.16, 0.17, 0.185), smoothstep(0.42, 0.28, kind));
rock *= (0.55 + 0.45 * cloud + 0.45 * mottle) * (0.62 + 0.76 * grain) * (1.0 - 0.6 * crack);

float dry = smoothstep(${(t+.03).toFixed(3)}, ${(t+.06).toFixed(3)}, p.y);
if (n.y > 0.0 && dry > 0.0) {
float crust = smoothstep(0.57, 0.64, noise3(p * 61.0 + 21.0) * 0.75 + mottle * 0.25) * smoothstep(0.0, 0.5, n.y) * dry;
if (crust > 0.0) {
rock = mix(rock, mix(vec3(0.42, 0.43, 0.34), vec3(0.42, 0.27, 0.07), smoothstep(0.62, 0.7, noise3(p * 23.0 + 40.0))), 0.75 * crust);
}
}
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
`,Tn={*meshes(t){let o=yield*Li(t);return yield,[o,Ri(t)]},create:(t,[o,n],e)=>[pt(t,o,{twoSided:!0,skin:Bi(e)}),pt(t,n,{twoSided:!0,reflected:!1})],dress(t,o){let n=e=>to(e,[]).map((s,c)=>s*(o?[.36,.52,.62][c]:1));t.material(0,{color:o?[.42,.52,.66]:[1,1,1],roughness:.88}),t.material(1,{color:n("#6f8038"),roughness:.55,translucency:.5}),t.material(2,{color:n("#49331f"),roughness:.95,sheen:.4,detail:[3,260,6e-4,0]}),t.material(3,{color:n("#f4f3ec"),roughness:.6,translucency:.5}),t.material(4,{color:n("#ffd400"),roughness:.4,translucency:.3})}};var Wa=96e3,De=[0,.855,.68],gc=(t,o,n)=>[De[0]+t,De[1]+o,De[2]+n],Cn={outer:.0125,inner:.0165,upper:.0062,lower:.0068,rows:[[-2e-4,1e-4,10],[3e-4,6e-4,10],[.0016,9e-4,10],[.0016,9e-4,11],[.0028,8e-4,11],[.0046,3e-4,11],[.0075,-.0055,11]]},pc={at:t=>gc(.0387*t,.0012,-.0032),radius:.0115,axis:t=>[.2*t,.2,.9592],slant:.5},vc=[[1,0,[0,.59,0]],[2,1,[0,.64,.22],.1],[3,2,[0,.82,.515],.05],[4,3,gc(0,-.05,-.045),.01],[5,1,[.085,.54,.2],.07],[6,5,[.08,.15,.235],.03],[7,1,[-.085,.54,.2],.07],[8,7,[-.08,.15,.235],.03],[9,1,[.08,.59,-.2],.08],[10,9,[.093,.415,-.135],.05],[13,10,[.085,.235,-.32],.03],[11,1,[-.08,.59,-.2],.08],[12,11,[-.093,.415,-.135],.05],[14,12,[-.085,.235,-.32],.03],[15,1,[0,.67,-.29],.04]];var Vt=(t,o)=>[t[0]*o,t[1]*o,t[2]*o],xc=(t,o,n)=>[0,1,2].map(e=>t[e]**(1-n)*o[e]**n),Se=t=>to(t,[]),Pi="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_",_i=["BxrfecBEAvgfdDEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DSROonnBSROonnBLKHmmlBPNLfeeFxwvffeExwvffeEKIFggeDAyvgfeAvutddcBvutddcBzzxeeeBzzxeeeB","BxrfecBBxrfecBEAvgfdDEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DSROonnBSROonnBLKHmmlBPNLfeeFuts888Clkk555BGEBbaaGsrp998Eoooa99CzzxeeeBzzxeeeBzzxeeeB","rmiecaBBxrfecBBxrfecBEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DNLI666ISQMkkjEEDBddcEFEDggfCtts887Eqqp665DAyxaa9Dusr988Ctsr777EzzxeeeBzzxeeeBzzxeeeB","rmiecaBrmiecaBBxrfecBBxrfecBEAvgfdDEAvgfdDDAwdcbCywtbaaBxvt998Cyxv998CFEAcbaDJIEfedDFECccbBEDB888EDCB999BIHF888CEDB888Auts555DPNL777DHGEddcEHGEfeeDrrr888Donn888Bxwu999FGDAhgfDyxvddcByxvddcByxvddcBzzxeeeB","zvqigeGrmiecaBrmiecaBBxrfecBBxrfecBICvigdzHCvigdCyuqdbaBvtqa98AyvsdcbBHEAfedCGFCcbbDzywaaaCCBzaaaDFECbbbEFECbbbFDCBaaaCAzyaaaCuutaaaCCAxcbbDIGDffeEvvu888Cxxw999Czyw887FJFAigfDvspcbazvspcbazAxsfdbCAxsfdbC","zvqigeGzvqigeGrmiecaBrmiecaBExrkheCxsmhebBAvqgebyEztgecCBxrhfcDEzugecBJEzdcaEGCxedbDEAwddbEHDzgfeDJFBgfdDIFAdcbEDAwaa9FDCAbbaCEDBkkjDJGCihgBIFAfedDywuaa9CCyvaa9EFAxcbaFBxucbaEBxtgfcCAxsfdbCAxsfdbCAxsfdbC","zvqigeGzvqigeGzvqigeGsnifc9CExpmidBAunjgdAwrmhebBEyrgdbBDxqlheBLEwqnjBGCwljgDFAuedbEKFAljgDRLEnliDTNGigeCMHBfdbEGCydcbEHFAfecGMKFmljFMIEhgeCIEzljhCJFCdcbEHBugecEMExhfcEJCvgebDKGAfdcGPJDljhCPJDljhCHAtolhD","CysolhBCysolhBCysolhBysmheaxwqjjfbzBunkgcCwsmfc9Dwsndb8zDwogeaGIBtplgyNHArnkDLExnkgDOIApmjBQKCjheCQKDkigEPIBhfdENHzjheDKGzkifFQMFnljHMHBljhCOJDpnlCNHBmkhCMDuokgCQEvnjfCPGwifcFKFzecaDTMEmkhEIDwmjgBHAtolhD","HCwlkiCHCwlkiCHCwlkiCGzqokfyBumjfbBCumifbCysleb8Dwrlec9BCwofdaDKDusoiCRNFxuqDRMFqnkDVNEpnjDUMDqokDYPFpmjGUMDsolBUMDnliGWOFomjETNEqokFMGzmkhDNHzqnkCMFxkhdENBrlhcFUGtsngDTIvlieEEysdb9DSJBqnkEUMCsokBMExmjgE","CBAponyNJDpnkGNJDpnkGJBrtohCIyookezDvneb8Fwqjeb8Btpkca7Dxsma86EPHzuqkzSOGvtoGTOHyvrDVOGspmCYOEwsnCTKBxtnCULBuqlCWNDpmjEYQGurmDWPGwtoFSKAtqlCSJzuqlDRHytoiDTFstngBXItpkeDZKxkhcINDsifcESLDsokGWOEwsnDXPFurmE","CBAponyCBAponyOKDwvsELDuyriBJzoqlfzEwngd8EDvmieaCztnca7Evqlca7CTLCmjfIUPHzwqEXQIEAvBWPGBxtEWNExtoDULAvrmCVLBvrmEUKAtpkC-RHvrmIYRIBwrDRIzwsmATIyxsmDQDrxqiARFsnjeEVHtmidD_NvlhcE_LwqlfFXPGCxrGXOEsplGZQHCytE","xvrrpnxxvrrpnxLHBqolEMFwAvnBMCrtohCIzplhcCBulfc8EFxpeb8Exqjfc8ETLClhcEUOGzwrBTMFyuqCVOHyuoBWPGAxrHVMDCxsCTJztpkEWOFCysEXQHDzuGUNEDysBNGyzupDSKAAtlAOCopkdGNDshfbFWKzeb9F_PAfdaG_SDtpiF_UHJDwBZQHzvqEZSKAxsG","AxstqmBAxstqmBCztljgyMGzzvpDNFvwrkzKBqpkfCBtlieaCxqhhe9CzsijfaCPJzmicFTNFyvrGLEwsoiAQJByunAWPIJFzAUOFFBvAVMDzunCWQHGAuzTOGFCxFRLDGBvCZTMCytAXPFxrkCQDpnicELExmjgEVLAkheD_PDqmiE_VIEAuC_TJIDxDZSKLHACZSKAxsG","CzunlhFCzunlhFvrmmjfAMHArojEQJAyunCKBrnkeCAtkc97ICulgc8FGyomicBPIxlieGXRJCytEJDxwsmCQJCDysATOGJFzBUOGHDxBTMEGBuATNFIEyCUQJJFyGUPINJCCZUNNICA-PGztlCRFsplfELDuplgE_UIrojD_WJwsnFUNEwrmE_TJIDxDZSKLHACZSKLHAC","DAuomiCDAuomiCytnlieAIExnkfwSMDxupEQJykgbEDvnb86HHzojfaGMFulieHRKzmjfJVRKvsoGHButpkAPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHETQLOLFvZWPSPJAZSJDyrCOFtpkfDRFtojeD_WKFzrGYQGkgdvKzorlfAKzorlfAZSKLHACZSKLHAC","GEAyvrECzumkgzxrlmjeDytmnjfxTMCxtoGNEulhdGFyofd9GOIzkhdGSLCkieISOGAytFOKFxupEHButpkAPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHETQLOLFvZWOUNEJ_RFFAtyUKzrmgG_OytngD_UHsniBNCspkfyKzorlfAKzorlfAKzorlfAZSKLHAC","HFBuspDEztkifBAuolieCCxqokfqPJAurlFIBslieHEyrdb8DOJBkieJSQMzxsFPNIAyvCOKFxupEOKFxupEPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHE_UKSJAF_UKSJAF-QFFzsAVKzztmF_TEtoiFTKynjdwRHxtmgxRHxtmgxRHxtmgxKzorlfAKzorlfA","DzvspmDEysljfAAunnjfAKFyqniwNIBsqlDLGznkhENLEmkgHQPKwvsGSQMzxsFPNIAyvCPNIAyvCOKFxupEOKFxupESQKLIECRPKMJEDSQKLICzVTMSNHD-ULUOHD-ULUOHD-ULUOHD-RIFztCYNAxsnE_UIzunDXLxnjdxULDrleDULDrleDULDrleDULDrleDULDrleD","HBvurmABwpnkfBxtnpkfuNJDrnkENIAqojGRPKywsBRPLqpnIQPKwvsGQPKwvsGPNIAyvCPNIAyvCPNIAyvCOKFxupESQKLIECRPKMJEDSQKLICz-UMOKED-UMOKED-UMOKED-UMOKED_TIBxrB_THyupC-ULEAuE_QDqlfxYSJsngCYSJsngCYSJsngCYSJsngCYSJsngC","HBvurmAwrmhfeBPNLnkgANHznlhCUPGpnjFTRNvuqGRPLqpnIRPLqpnIQPKwvsGQPKwvsGPNIAyvCPNIAyvCPNIAyvCSQKLIECRPKMJEDYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFHZTJJDwv_UIMGyw_WNEAvEXSJplhF_WMCwpF_WMCwpF_WMCwpF_WMCwpF_WMCwpF","wrmhfeBwrmhfeBPNLnkgAHBstpjBPNGwupETRNvuqGTRNvuqGRPLqpnIRPLqpnIQPKwvsGPNIAyvCPNIAyvCPNIAyvCPNIAyvCYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFH-QFNGzs_SHNGyt-WOvutD_UKAxty_WLMHBD_WLMHBD_WLMHBD_WLMHBD_WLMHBD"],qi=["tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeusomigewsomigew","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCCBAba9wJIGeeeuJIGeeeuJIGeeeuJIGeeeusomigewsomigewsomigewsomigew","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCCBAba9wCBAba9wVTQpppFVTQpppFsomigewsomigewsomigewsomigewsomigew","uutaaaDwvucbbCCBzbbaEEDChgfCEDBhhgDMKIjjiExwvca9AKJHa87zIHFjhgAYVRgecwsomigewsomigewsomigewsomigewsomigewsomigew","pppbbbDuut888GGFEdddCAAzdddDAzyggfAJIGjiiCDCB987FIHEba9ADByfeeBNMJdbaBpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbz","srr999FvutaaaFBAz888EEDCgggBJIGeeeEKJHjjjBIHFccbDIHF988CCAycbbDIGEfdcCpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbz","ttscccAAzyeeeCFECdddBONKeeeDFEDhhhAONLlllyOMKjjiCHGEfedCAzycccEwutihgAwutihgAwutihgApnkfdbzpnkfdbzeee655Eeee655E","qqqdddCBAzcccCHGFcccDMLJcccDNLJgggCLJHgggCKJHiiiDPOMlllDQOMgggBtsrfeeAtsrfeeAqpocbbzqpocbbzeee655Eeee655Eeee655E","rqqbbbDCBAcccDKJHgggCTRPeeeDNMKgggCKJHiihBEDCjjjEJIGjjjCPOLlllCGFDjiiFqpocbbzqpocbbzeee655Eeee655Eeee655Eeee655E","tssccczCCAfffCRQNiiiDVTQiiiETRPeeeEONKfffADCBhhhzJIGjjjCONKlllBIHFlllABAzbaaBeee655Eeee655Eeee655Eeee655Eeee655E","rrqccbCHGEffeCUSPpppEZWSoooDTROiiiDFFDdddCDCBcccDDCBgggAEECjjjDHGFhhhBGFDllkCxwv888Dxwv888Dxwv888DBAzlllzBAzlllz","zyxeeexSQOhhgGVTPxwvyVTQssrDRQNoonBFEDhhhFwwvdddAFEDgggyEDCfffCxwvdddCzzygggCCBAiiiGCBAiiiGBAzlllzBAzlllzBAzlllz","FECddcCTPLjigFWTPtsrGWUQvvuCQNKponDLJFponDHGEjjiBBAzggfACBAfffyyyxfffByxwdddEDCAiiixBAzlllzBAzlllzBAzlllzBAzlllz","FECfeeBPLHhgfFPKGrqoBWUQvvuCQNKponDLJFponDJGEjihAAzyhggzxwvdddByxweeeBwwveeeABAzcccCBBzeeeEBBzeeeEBBzeeeEAAyiiiJ","uts777EGCzjhgCLFCljhELFCljhENLJtrrAVTOponMVTOponMJHEiihxuutcccDyxweeeAssr888ArrqbbbAvvueeeyvvueeeyAAyiiiJAAyiiiJ","wtsaa9GKDzmjiyBwtigeyDAyihgGNLJtrrAWUQEDBDXUQxwuDVSMqpoFNKFcbbCxwvaa9EqqobbbDppoaaaBqppeeezxwveeeCAAyiiiJAAyiiiJ","GCyljiCTKEspmDXLDqnjDNGBtplCSQMzxvARQMqpoESQMnnlEYVOFEABWTMpooLMJCeeeDFBxbbbDywudddCuttcccDyyxdddEzzxdddIzzxdddI","HByoljCTKDzurAYLExrnFOFxvplBVQLwurBVTQrqpEVTOvusF-XQSQMB-XQSQNJVTPqqpFJIGddcACCAhhhvuttcccDyyxdddEzzxdddIzzxdddI","FAwuqoBUKEytqB_NGHzuDWJzDvpB_XQHCyE_ZTTROF-ZTNLIK_XRWTOD-XPUSLCWUNFFBzUSMyyvDMKHttrIDCAhhhxDCAhhhxzzxdddIzzxdddI","TROzusBVTQGCzD-VRMGDy-RILEyz_YTKFAC-ZVUSPzZZW-XTB_ZTUQMF-XOQOHyYVMFEzFZWOCByDQPJkkjHzzxcccFzzxcccFzzxcccFzzxcccF","TROzusBVTQGCzD_ZTRPNE-XTMJDBZWSECzB_YTFECzZWSJHFFYUQDAvD_VLLGzEZWLPNGAZWNLKFFXVOnnlKSRNoomFSRNoomFSRNoomFSRNoomF","TROzusB_YTVTQw_YTVTQw_YTIHFEXURtssHXVRjjjJVSNzxwEYQGJExy_TIJExC_VMWQJv_XMOLFAXVOponGNLJrqqwNLJrqqwNLJrqqwNLJrqqw","_YTNMKz_YTNMKz_YTNMKz--UHGEDWUQkjjDJHEhhhEMFxnlizYPEyupC_SHNHBG_TKWPHD_VMKIDDXVPAzxFNLJrqqwNLJrqqwNLJrqqwNLJrqqw","ZZYEDCDZZYEDCDZZYEDCD_ZTGFECWUQkjjDXNDyvqE_PDDxrDTLAFzsDXOFCxtFYRKKGCxWTMtsqETRNyxvHTRNyxvHTRNyxvHNLJrqqwNLJrqqw","ZZYEDCDZZYEDCDZZYEDCD_ZTGFEC_QCOGxD_QCOGxD_QDJDvBZPDICuz_RGJExz-UMMIDEWTMwwtFPOKBAyBPOKBAyBPOKBAyBPOKBAyBPOKBAyB","ZZYEDCDZZYEDCDZZYEDCDUKywsmCUKywsmC_QDqpoM_QDNHxA_RFHCxD_UJQKDyZTKLHCyWTLBAxGPOKBAyBPOKBAyBPOKBAyBPOKBAyBPOKBAyB","_WMFAxt_WMFAxtYMzOFvBYMzOFvBYMzOFvBYQHvsqG_QELEwz_SHEBvE_VJIEzAZWMROHD-XNzywE-XNzywE-XNzywEPOKBAyBPOKBAyBPOKBAyB","_YTpppI_WMFAxt_WMFAxtVKzCxrCVKzCxrC-PEvsoB_SFKDwA_UJAxtH_VLAxtHZWOQOJz_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFyPOKBAyB","_YTpppI_WMFAxt_WMFAxtXOFtroBTKAqolJ-PDpnkH_SGIDvF_VKQMFAZVMAyvGXVOzywD_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFy","_YTpppIYVStrpG_VQtqoEYOEpmkI-ODvroD-PEtqnD_TJMGAz_WMByvGZUNutrKQOMjiiDQOMjiiDQOMjiiD_YOKJFy_YOKJFy_YOKJFy_YOKJFy","XOHxuqE_RHzvqB-QGpljH_RGvsoF_PEwsoz-QFAxrC_RIEzuC_WLjihFSPLqqoAMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz_YOKJFy_YOKJFy","ZQFytnF_SIytoFXOFuqmC_SGBwrD_QGAvqy_RIAwsCZSIBxtzUQIihfDCAynnmCMLIfffzMLIfffzMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz","-THDztA-SIxsnFYPGxtpD_ULspmI-SICytCZRIusoFWRJutqCKIEjjiAIHFllkJIHFllkJIHFllkJMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz","_UIEAvA_TIFAwz_SIEAvC_VMyuqI_ULIEACXQJqnlCKHDrqoyIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJMLIfffzMLIfffzMLIfffz","_UKFBwA_SJFBxA_VLEBwB_XOJFAC_VOCywETLFolhwKHDrqoyIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJMLIfffz","_WKIEzA_VLEBxF_VLEBwB_XOJFAC_VOCywETLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJ","_WKIEzA_VLEBxF_VLEBxF_XOJFAC_VOCywETLFolhwTLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJ","_WKIEzA_VLEBxF_VLEBxF_VLEBxF_VOCywETLFolhwTLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJ"];function wc(t){let o=t.length,n=t[0].length/7,e=t.flatMap(s=>Array.from({length:n},(c,a)=>Array.from({length:7},(i,r)=>{let f=Pi.indexOf(s[a*7+r])/63;return r<6?2.4*f**2.2:f})));return(s,c)=>{let a=Math.min(n-1.001,Math.max(0,s-.5)),i=Math.min(o-1.001,Math.max(0,c-.5)),r=Math.floor(a),f=Math.floor(i),l=h=>{let p=(d,w)=>e[(f+w)*n+r+d][h];return(p(0,0)*(r+1-a)+p(1,0)*(a-r))*(f+1-i)+(p(0,1)*(r+1-a)+p(1,1)*(a-r))*(i-f)};return[[l(0),l(1),l(2)],[l(3),l(4),l(5)],l(6)]}}var Oi=wc(_i),Ui=wc(qi),Dn=.00115,Mc=[Math.sin(.4),Math.cos(.4)],In=[Math.cos(.36),Math.sin(.36)],Ni=(t,o,n)=>Oi((640+(n*Mc[1]-t*Mc[0]-.1566)/Dn-150)/24,(262+(.775-o)/Dn-240)/24),Hi=(t,o,n)=>Ui(t/Dn/8,(248.5-(o*In[0]-n*In[1])/Dn-112)/8),Ln=[1.2,.95,.6],Gi=[.31,.205,.14],Sn=[1.9,1.82,1.7];function Wi(t,o,n,e,s,c){let a=s>=5&&s<=14,i=s===15,r=a?R(0,-.7,e[0]*c):0,f=St((o-.43)/.3),l=.054-.01*R(.55,.9,f),h=.0016,p=.15,d=.04,w=2.4,y=.62,x=.46,M=.35,k=!1,T=t0(t0([0,-1,-.15],[0,-.85,-.52],R(.05,.35,f)),[0,-.5,-.86],R(.6,.95,f));if(i)T=[0,-1,-.08],l=.064,p=.26,w=2.4;else if(a){let U=s<=8,E=R(U?.28:.26,.48,o);T=[0,-1,U?-.15-.25*E:-.1-.75*E],l=.018+.03*E,h=.0011+.001*E,p=.13+.03*E,d=0,w=5.4-2.8*E,y=.24+.38*E,k=E<.45+.4*k0(t*40,o*40,n*40),x=.86-.32*E,M=.9-.55*E;let C=R(-.2,-.75,e[2])*R(.1,.2,o);l+=.014*C,p+=.09*C}else{let U=R(-.3,-.8,e[1]);if(T=t0(T,[.1*c,-.6,-.7],U),d+=.35*U,l+=.012*U,w+=.9*R(.55,.9,f),s===2||n>.27){let E=R(.2,.75,e[2]);T=t0(t0([0,-.72,-.7],[0,-.1,-1],R(.3,.9,e[1])),[.12*c,-1,0],E),l=.052+.02*E,h=.0017,p=.17,d=.06,w=2.5}}let[F,I,L]=Ni(t,o+T[1]*l*.6,n+T[2]*l*.6);if(a){let U=R(.2,.06,o),E=R(.055,.03,o)*R(.0045,.001,Math.min(...[-.021,0,.021].map(C=>Math.abs(t-(s<=8?.08:.083)-C))))*R(-.1,.5,e[2]);F=t0(F,[.98,.76,.5],.45*U),I=t0(t0(I,[.42,.3,.18],.45*U),[.05,.035,.025],E),F=t0(F,[.16,.12,.08],E),L-=.12}let S=Math.max(r,i||a?0:R(-.4,-.9,e[1]));return{density:w,under:a?.2:.38,length:l,width:h,lift:p,hang:d,clump:y,flow:T,light:t0(F,Ln,S*.75),dark:t0(I,Vt(Ln,.5),S*.7),mean:L,deep:x,calm:M,plain:k,stray:.3}}function Ki(t,o,n,e,s,c,a,i){let r=R(.005,-.08,n),f=R(.035,.06,t)*R(.035,.005,o)*R(.035,-.01,n),l=Math.max(r*R(.05,.085,t)*R(.05,-.005,o),R(-.082,-.12,o)*R(.045,-.03,n)),h=R(.04,.06,o)*R(-.03,-.07,n),[p,d]=[t-.0855,o-.047],w=p*.314+d*.95,y=(p*.95-d*.314)/(.004+.026*Math.max(0,1-w/.075)),x=t>.052&&o>.03&&n<-.05?R(-.008,.006,w)*R(-1.25,-.95,y):0,M=[t*c,o+.035,(n-.07)*1.15],k=Math.hypot(...M)||1,T=t0(t0(M.map(l0=>l0/k),[.8*c,-.55,-.35],f),[.5*c,-.9,-.25],l),[F,I]=[t-.0387,o-.0012],[L,S]=[F*.878+I*.479,I*.878-F*.479],U=L<0?Cn.inner:Cn.outer,E=(S>0?Cn.upper:Cn.lower)*(1-Math.min(1,Math.abs(L)/U)**ge),C=n>-.03&&t>.015?Math.hypot(Math.max(0,Math.abs(S)-E),Math.max(0,Math.abs(L)-U)):1;T=t0(T,S>0?[.45*c,1,-.4]:[.75*c,-.7,-.3],R(.011,.002,C)*R(-.017,-.006,L));let g=Math.hypot(t/.0245,(o+.0345)/.0215,(n-.114)/.021),D=s===4?o>-.085&&e[1]>-.5:e[1]<-.8&&o<-.07&&n>-.02&&t<.036||Math.abs(o+.0725)<.0045&&t>.03&&t<.0465&&n<.03&&n>-.01,B=C<(a?.0013:.0042)||g<1||(i?e[0]*c<.35-.9*Math.max(0,-e[1])||n>.05&&e[1]>-.25:D),z=.0095+.007*r+.006*f+.028*l+.009*h,G=7e-4+2e-4*r+4e-4*l,q=.12+.03*l+.1*h,Q=15-3*r-5.5*l,W=.3+.2*r+.12*l,o0=.7-.12*r;n>.03&&(z=.0065,G=7e-4,q=.09,Q=17,W=.15,o0=.85),z*=.45+.55*R(0,.014,C);let[n0,_,N]=Hi(t+T[0]*c*z*.6,o+T[1]*z*.6,n),J=R(-.12,-.15,o*In[0]-n*In[1]),Y=s===4?R(.03,.055,n):0;n0=t0(t0(n0,Ln,J),Sn,Y),_=t0(t0(_,Vt(Ln,.42),J),Vt(Sn,.5),Y),N+=(.62-N)*J-.07*R(.03,.06,o);let p0=R(.008,.02,o)*R(.066,.05,o)*R(.07,.05,t),Z=Math.exp(-(((t-.021)/.0095)**2)-((o+.028)/.016)**2)*R(-.02,.01,n);if(n0=t0(Vt(n0,1-.3*p0),[.72,.47,.24],.5*Z),_=t0(Vt(_,1-.25*p0),[.3,.16,.07],.5*Z),x){let l0=R(.3,.7,y)*R(.052,.034,w),R0=R(.02,.06,w),f0=R(-.45,-.95,y)*R(.04,.01,w),h0=t0(t0(Gi,[.17,.135,.112],R0),[.03,.02,.014],.8*f0);T=t0(T,t0([.3*c,1,-.1],[.95*c,.4,.2],l0),x),z=.0115+.0155*l0,G=8e-4+2e-4*l0,q=.12+.14*l0,Q=13,W=.35,n0=t0(n0,t0(h0,Sn,l0),x),_=t0(_,t0(Vt(h0,.34),Vt(Sn,.4),l0),x),N+=(.55+.15*l0-N)*x}let v0=a?Math.max(R(.0036,.002,C),.9*R(.005,.002,C)*R(-.009,-.013,L)):R(.0012,4e-4,C);if(i){let l0=s===4?R(-.083,-.092,o):0;z=.0075,G=7e-4,q=.16,Q=9,W=.35,T=n>.055?[.35*c,-1,.1]:[.55*c,-.75,-.6],n0=t0([.075,.088,.115],[.5,.5,.5],l0),_=t0([.02,.02,.022],[.09,.095,.11],l0),N=.45}else if(s===4&&n>.02){let l0=R(-.094,-.086,o)*Y;n0=t0(n0,[.26,.28,.32],.8*l0),_=t0(_,[.05,.055,.065],.8*l0)}return{density:B?0:Q,under:.3,length:z,width:G,lift:q,hang:.06*l,clump:W,flow:T,light:t0(n0,[.03,.028,.027],v0),dark:t0(_,[.012,.012,.012],v0),mean:N,deep:o0,stray:.12+.14*l}}function Ji([t,o,n],e,s,c){if(c!==0&&c!==11&&!(c===10&&s===4))return null;let a=t<0?-1:1,i=s===3||s===4,r=i?Ki(Math.abs(t),o-De[1],n-De[2],e,s,a,c===11,c===10):Wi(Math.abs(t),o,n,e,s,a),f=k0(t*16+3,o*16,n*10),l=(.5*k0(t*13+7,o*13,n*13)+.35*k0(t*34,o*34+5,n*34))*R(.012,.045,r.length);r.flow=Pt(r.flow,e),r.flow=Pt(r.flow.map((w,y)=>w+l*(e[(y+1)%3]*r.flow[(y+2)%3]-e[(y+2)%3]*r.flow[(y+1)%3])),e),r.lift*=1+.4*f,r.light=r.light.map(w=>Math.max(w,.001)),r.dark=r.dark.map(w=>Math.max(w,.001));let h=(3.05/(2.8+2.05*e[1]+.55*e[1]*e[1]))**.75;r.light=Vt(r.light,1.08*h*(1+.08*f));let p=R(.7,2.2,Math.log(r.light[1]/r.dark[1]));r.dark=xc(Vt(r.dark,(.92-.42*p-.2*R(.3,.9,e[1]))*h),Vt(r.light,.75),.6*R(.03,.016,r.length)*(i?.15+.7*R(.5,1.3,r.light[1]):r.calm));let d=Vt(xc(r.dark,r.light,r.mean),.6+.35*R(.03,.016,r.length));return r.skin=[...d,Math.log(r.light[1]/r.dark[1])],r}var $i=`${mn}${oe}${ee(pc.axis(1),pc.slant,.74,.64)}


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

detailed.x = fading(vLocal * 750.0, length(fwidth(vLocal)) * 750.0, 0.12, 0.4);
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
detailed.x = fading(vLocal * 1400.0, length(fwidth(vLocal)) * 1400.0, 0.15, 0.5);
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
`;var ao={skeleton:vc,feet:{fore:{sole:[.255,.36],under:-.075,flat:.8,push:.5,fold:1.1},hind:{sole:[-.29,-.18],under:.02,flat:.8,push:.6,fold:.75}},neck:2,head:3,jaw:4,tail:15,coat:(t,o=Wa)=>Xo(t,Ji,o,5,Wa*_o),create(t,o,n){let e=Qo(t,n,Wa),s=pt(t,o,{skin:$i,coat:!0,hair:e});return s.skeleton(vc),s.hair=e,s},dress(t,o){let n=o?.85:1;t.hair.dim(n),t.material(0,{color:[n,n,n],roughness:1}),t.material(2,{color:[.011,.015,.021],roughness:.7,metalness:.75}),t.material(10,{color:Se("#0f0c0c"),roughness:.75,metalness:.5}),t.material(11,{color:[n,n,n],roughness:1}),t.material(3,{color:Se("#b8ac99"),roughness:.6,glow:o?.15:0}),t.material(6,{color:Se("#1c1a18"),roughness:.35}),t.material(7,{color:Se("#2a1013"),roughness:.9}),t.material(8,{color:Se("#c06a80"),roughness:.9}),t.material(9,{color:[1.6*n,1.52*n,1.36*n],roughness:.5})}};var j=1/2.24,A0=-.1,Rt=1.45,qc=.42,ji=0,yc=.24,wt=-5.4,so=5.4,C0=-5.2,X0=4.4,T0=240,gt=230,Rn=[8,23],Vi=1.3,Oc=3.4,kt=Rt+.22,Fo=128,ko=384,bc=256,Ec=768,Ac=1/60,$n=8,ie=.3,Bn=.06,H0=.78,Wn=d0.length*j,Ie=Rt-Wn-.02,Yi=d0.floor*j,L0={f:[2.05,.05],w:[1.86,-.42],g:[1.9,1.16],c:[2.12,.42]},Ho=Rt+.1,le=[Rt+.2,H0],Xi={w:.035,g:-.02},Qi={w:{out:[L0.w,[1.79,-.1],[1.78,.35],le],home:[le,[1.82,.5],[1.92,0],L0.w]},g:{out:[L0.g,le],home:[le,[1.82,.92],L0.g]}},ho={w:aa(ao.skeleton,ao.feet),g:aa(Ft.skeleton,Ft.feet)},Oo={f:j,w:j,g:j,c:.42/.36*j},Fc=1.87*j+.3,kc={w:.64,g:.5},Pn={w:.66,g:.64},zc=1.25,Zi=.65,t2=.5,_n=1.3,Uc=2.8,Ka=3*Math.PI/Uc,Tc=1.2,Cc=1.1,Sc=.25,o2={hop:.17,row:.26},e2=2,Ao={every:1.22,after:{f:.02,w:.16,g:.4},lasts:2.7},n2=.5,a2=1.5,s2=2,Dc=.55,Le=.92,Ic=.918,Re=.09,Kn=.43,Jn=.4,Ja=[Le,Re,Kn,Jn],r2=[[8,9,12],[10,11,13]].map(t=>({bones:t,joints:t.map(o=>eo.skeleton.find(([n])=>n===o)[2])})),c2=y0.high+.1,qn=[.32,.66],$a=[eo.skeleton[0][2],eo.skeleton[1][2],eo.arm.shoulder],Lc=.07,ja=.41*j,On={at:[.18,.066,.02],fingers:[-.16,-.24,.95],out:[.8,-.6,0],elbow:[1,-1,-.4]},l2={at:[.089,1.632,.004],fingers:[-.08,.62,-.78],out:[1,0,.1],elbow:[.65,-.4,.8]},Rc={at:d0.length*.973,high:d0.sheer+d0.rise+.022},i2=[y0.seat,-y0.seat].map(t=>({x:t*j,wide:.11,high:y0.high})),Un={y:d0.floor+y0.high+.028,z:[.25,.306]},uo=.3,Nn={middle:.13,wide:.49},Bc={clear:.13,dip:.145},Hn={catch:[.3,-1,-.25],finish:[1,-.6,-.6],lift:[1,-.4,-.3]},Uo=2*Math.PI,f2=9500,h2=480,Va=900,Ya=30,u2=.8,Pc=[[-.95,-1.15,.13,.4,0],[-.62,-.92,.1,2.1,1],[-1.05,-.62,.085,4,0],[.82,-1.62,.12,1.2,0],[1.02,-1.3,.09,5.1,1],[.6,-1.95,.08,3.3,0],[-.4,-2.2,.1,.9,1],[-.85,-2.5,.08,2.6,0]];function Za(t){let o=t;return()=>(o=o*16807%2147483647,(o-1)/2147483646)}var ts=(t,o,n)=>{let e=Math.min(1,Math.max(0,(n-t)/(o-t)));return e*e*(3-2*e)};function Gn(t,o){let n=Math.imul(t,374761393)+Math.imul(o,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function No(t,o){let n=Math.floor(t),e=Math.floor(o),s=t-n,c=o-e,a=s*s*(3-2*s),i=c*c*(3-2*c),r=Gn(n,e),f=Gn(n+1,e),l=Gn(n,e+1),h=Gn(n+1,e+1);return r+(f-r)*a+(l-r)*i+(r-f-l+h)*a*i}var Be=t=>.09*Math.sin(.62*t-.48)+.035*Math.sin(1.7*t+1.1);function Gt(t,o){let n=Math.abs(t-Be(o)),e=Math.max(0,1-(n/Rt)**2),s=ts(Rt,Rt+yc,n),c=.026*(No(t*3.1,o*3.1)-.5)+.012*(No(t*9.3+4,o*9.3)-.5),a=.04*(No(t*.9+7,o*.9)-.5)+.014*(No(t*3.7,o*3.7+3)-.5),i=.07*ts(Rt+yc,Rt+2.6,n);return A0-qc*e**1.15+c*e+(ji-A0)*s+(a+i)*s}var mo=new Float32Array((T0+1)*(gt+1));for(let t=0;t<=gt;t++)for(let o=0;o<=T0;o++)mo[t*(T0+1)+o]=Gt(wt+(so-wt)*o/T0,C0+(X0-C0)*t/gt);function Lt(t,o){let n=Math.min(T0-1e-4,Math.max(0,(t-wt)/(so-wt)*T0)),e=Math.min(gt-1e-4,Math.max(0,(o-C0)/(X0-C0)*gt)),s=Math.floor(n),c=Math.floor(e),a=n-s,i=e-c,r=c*(T0+1)+s;return(mo[r]*(1-a)+mo[r+1]*a)*(1-i)+(mo[r+T0+1]*(1-a)+mo[r+T0+2]*a)*i}function*m2(){let t=new Float32Array((T0+1)*(gt+1)*3),o=new Float32Array((T0+1)*(gt+1)*3),n=new Uint16Array(T0*gt*6),e=(so-wt)/T0,s=(X0-C0)/gt,c=(r,f)=>mo[Math.min(gt,Math.max(0,f))*(T0+1)+Math.min(T0,Math.max(0,r))];for(let r=0;r<=gt;r++)for(let f=0;f<=T0;f++){let l=r*(T0+1)+f,h=-(c(f+1,r)-c(f-1,r))/(2*e),p=-(c(f,r+1)-c(f,r-1))/(2*s),d=Math.hypot(h,1,p);t[l*3]=wt+e*f,t[l*3+1]=mo[l],t[l*3+2]=C0+s*r,o[l*3]=h/d,o[l*3+1]=1/d,o[l*3+2]=p/d}let a=[],i=0;for(let r=0;r<gt;r+=Rn[1]){for(let f=0;f<T0;f+=Rn[0]){let l=i;for(let h=r;h<r+Rn[1];h++)for(let p=f;p<f+Rn[0];p++){let d=h*(T0+1)+p;n.set([d,d+T0+1,d+1,d+1,d+T0+1,d+T0+2],i),i+=6}a.push(d2(t,n.subarray(l,i),l))}yield}return{positions:t,normals:o,indices:n,extra:null,patches:a}}function d2(t,o,n){let s=Array.from(o,l=>Array.from(t.subarray(l*3,l*3+3))),[c,a]=[Math.min,Math.max].map(l=>[0,1,2].map(h=>l(...s.map(p=>p[h])))),i=c.map((l,h)=>(l+a[h])/2),r=[];for(let l=0;l<s.length;l+=3){let[h,p,d]=s.slice(l,l+3),[w,y]=[p,d].map(x=>x.map((M,k)=>M-h[k]));r.push(Zn([0,0,0],[w[1]*y[2]-w[2]*y[1],w[2]*y[0]-w[0]*y[2],w[0]*y[1]-w[1]*y[0]]))}let f=Zn([0,0,0],r.reduce((l,h)=>l.map((p,d)=>p+h[d]),[0,0,0]));return{first:n,count:o.length,least:c,most:a,middle:i,radius:Math.max(...s.map(l=>Math.hypot(...l.map((h,p)=>h-i[p])))),axis:f,spread:Math.acos(Math.min(1,...r.map(l=>l.reduce((h,p,d)=>h+p*f[d],0))))}}function Xa(t,o){let n=[],e=[],s=[];for(let c=0;c<=o;c++)for(let a=0;a<=t;a++)n.push(2*a/t-1,0,2*c/o-1),e.push(0,1,0);for(let c=0;c<o;c++)for(let a=0;a<t;a++){let i=c*(t+1)+a;s.push(i,i+t+1,i+1,i+1,i+t+1,i+t+2)}return{positions:new Float32Array(n),normals:new Float32Array(e),indices:n.length/3>65535?new Uint32Array(s):new Uint16Array(s),extra:null}}function os(t,o,n,e,s,c){let a=s-n,i=c-e,r=Math.max(0,Math.min(1,((t-n)*a+(o-e)*i)/(a*a+i*i)));return Math.hypot(t-n-r*a,o-e-r*i)}function Qa(t,o,n){let e=Math.sign(t)||1,s=e*Ho;return vt.every(c=>Math.hypot(t-e*L0[c][0],o-L0[c][1])>n&&os(t,o,e*L0[c][0],L0[c][1],s,H0)>n*.8)&&os(t,o,e*L0.f[0],L0.f[1],e*L0.c[0],L0.c[1])>n*.8&&!(Math.abs(o-H0)<.6&&Math.abs(t)<Ho+.25)}function p2(t,o){let n=Math.sign(t)||1,e=vt.reduce((s,c)=>Math.min(s,Math.hypot(t-n*L0[c][0],o-L0[c][1]),.08+1.3*os(t,o,n*L0[c][0],L0[c][1],n*Ho,H0)),Math.hypot(t-n*Ho,o-H0));return Math.max(0,Math.min(1,1.25-e/.2))}var zo=(function(){let o=Za(7),n=[],e=[],s=[],c=[],a=(r,f,l)=>Be(f)+r*(Rt+l);for(let r of[-1,1]){for(let f=0,l=0;f<9&&l<600;l++){let h=-2.6+o()*4.6,p=a(r,h,-.06+o()*.14);if(Qa(p,h,.24)){let d=.025+o()*.045;n.push([p,Lt(p,h)+d*.25,h,d*1.3,d*.8,d,o()*6.3,1]);for(let w=0;w<2;w++){let y=.012+o()*.02,x=p+r*(o()-.4)*.12,M=h+(o()-.5)*.2;n.push([x,Lt(x,M)+y*.3,M,y*1.3,y*.75,y,o()*6.3,1])}f+=1}}for(let f=0,l=0;f<6&&l<600;l++){let h=r*(Rt+.45+o()*1.6),p=-2.2+o()*3.9;if(Qa(h,p,.32)){let d=.025+o()*.03;n.push([h,Lt(h,p)-d*.25,p,d*1.3,d*.6,d,o()*6.3,0]),f+=1}}[-2.1,-1.35,-.45,1.75,2.2].forEach(f=>{for(let l=0;l<4;l++){let h=f+(o()-.5)*.22,p=a(r,h,-.02+o()*.09);e.push([p,Lt(p,h),h,.2+o()*.12,.02+o()*.035,(r<0?1:-1)*Math.PI/2+(o()-.5)*.9])}}),s.push([r*3.2,Lt(r*3.2,-1.2),-1.2,.3],[r*2.15,Lt(r*2.15,-2.05),-2.05,.24],[r*3.15,Lt(r*3.15,1.35),1.35,.27]);for(let f=0,l=0;f<12&&l<900;l++){let[h,p]=[r*(Rt+.45+o()*1.9),-2.4+o()*4.4],d=o()<.45?1:0;if(Qa(h,p,.16)&&!s.some(([w,,y,x])=>Math.hypot(h-w,p-y)<x*1.7)){for(let w=0,y=4+Math.floor(o()*8);w<y;w++){let[x,M]=[o()*Uo,.2*o()**.7],[k,T]=[h+Math.sin(x)*M,p+Math.cos(x)*M];c.push([k,Lt(k,T),T,.045+o()*.03,d])}f+=1}}}let i=[[-3.4,-2.1,2.9,.08,.5],[-1.95,-3.1,2,.06,2.1],[-4.2,-.3,2.5,.1,4.4],[3.05,-2.2,3.1,.07,3.2],[4.1,-.6,2.5,.09,1.3],[2,-3.3,1.9,.05,5.2]].map(([r,f,l,h,p])=>[r,Lt(r,f),f,l,h,p,1-ts(0,Oc,f-C0)]);return{stones:n,cattails:e,bushes:s,flowers:c,grove:i}})();function c5(t){let o=t<520;return{target:[0,.08,.3],points:[[-2.24,A0,-.7],[2.24,A0,-.7],[-2.24,A0,1.42],[2.24,A0,1.42],[-L0.f[0],Fc,L0.f[1]],[L0.f[0],Fc,L0.f[1]]],margin:o?.86:.95,azimuth:0,elevation:o?.72:.56,minElevation:.2,sway:o?.05:.1,period:34,nearest:.3,farthest:1.12,roam:{x:[-2.35,2.35],y:[.08,.72],z:[-1.4,1.5]}}}var r0=t=>t.toFixed(5),ns=`vec2(${r0(2*kt/Fo)}, ${r0((X0-C0)/ko)})`,es=8,Nc=`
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
`,Hc=`
uniform sampler2D uWaves;
uniform vec2 uTexel;
uniform float uTime;
${Nc}
vec2 slopeOf(vec2 p) {
vec2 uv = waterUv(p);
return vec2(texture(uWaves, uv + vec2(uTexel.x, 0.0)).r - texture(uWaves, uv - vec2(uTexel.x, 0.0)).r,
texture(uWaves, uv + vec2(0.0, uTexel.y)).r - texture(uWaves, uv - vec2(0.0, uTexel.y)).r) * ${r0(ie)} / (2.0 * ${ns}) + fineWaves(p, uTime, 1.0);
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
`,po=`
uniform sampler2D uGround;
float ground(vec2 p) {
vec2 uv = (p - vec2(${r0(wt)}, ${r0(C0)})) / vec2(${r0(so-wt)}, ${r0(X0-C0)});
uv = (uv * vec2(${T0}.0, ${gt}.0) + 0.5) / vec2(${T0+1}.0, ${gt+1}.0);
return texture(uGround, uv).r;
}
float sheltered(vec2 p) {
return texture(uGround, (p - vec2(${r0(wt)}, ${r0(C0)})) / vec2(${r0(so-wt)}, ${r0(X0-C0)})).g;
}
vec2 waterUv(vec2 p) {
return vec2((p.x + ${r0(kt)}) / ${r0(2*kt)}, (p.y - ${r0(C0)}) / ${r0(X0-C0)});
}
float edgeFade(vec2 p) {
float d = min(min(p.x - ${r0(wt)}, ${r0(so)} - p.x), ${r0(X0)} - p.y);
return smoothstep(0.0, ${r0(Vi)}, d) * smoothstep(0.0, ${r0(Oc)}, p.y - ${r0(C0)});
}
`,Gc=`
float meadowSun(vec3 world, vec3 n) {
vec2 c = abs((uLightViewProj * vec4(world, 1.0)).xy);
float shade = smoothstep(0.62, 0.95, sheltered(world.xz + uLightDir.xz * 1.5));
return mix(shadowAt(world, n), shade, smoothstep(0.8, 0.98, max(c.x, c.y)));
}
`,v2=`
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
`,x2=`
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
`,M2=`
in vec3 vWorld;
in vec3 vNormal;
uniform vec3 uSoil;
uniform vec3 uMud;
uniform vec3 uSand;
uniform vec3 uStone;
uniform vec4 uWorn[12];
${as}${sc}
${po}${Gc}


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
float above = vWorld.y - ${r0(A0)};
float pixel = max(length(dFdx(p)), length(dFdy(p)));

float ragged = above < 0.12 ? 0.03 * (noise(p * 7.0) - 0.5) + 0.03 * (noise(p * 23.0) - 0.5) : 0.0;
Turf grass = turf(p, sward(p));

float bare = smoothstep(0.2, 0.6, 1.0 - smoothly.y);
for (int i = 0; i < 12; i++) {
vec4 w = uWorn[i];
bare = max(bare, w.w * (1.0 - smoothstep(w.z * 0.35, w.z, length(p - w.xy))));
}
bare = max(bare, 1.0 - smoothstep(0.02, 0.085, above + ragged));
float turfy = grass.light * 0.75 + 0.12 - 1.1 * bare;
float grown = 1.0;
vec3 earth = vec3(0.0);
vec3 n = smoothly;

if (turfy < 0.265) {
float crumbs = noise(p * 24.0) * 0.3 + noise(p * 67.0) * 0.4 + (pixel * 151.0 < 0.6 ? mix(noise(p * 151.0), 0.5, smoothstep(0.2, 0.6, pixel * 151.0)) : 0.5) * 0.3;
float beach = 1.0 - smoothstep(0.015, 0.05, above + 0.7 * ragged);
grown = smoothstep(-0.14, 0.14, turfy + 0.25 * (crumbs - 0.5));
earth = mix(mix(uSoil, uMud, 0.35 + 0.4 * noise(p * 5.0)), uSand * vec3(0.8, 0.77, 0.72), beach) * (0.5 + 0.85 * crumbs);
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
`,g2=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aBlade;
layout(location = 4) in vec4 aVary;
uniform float uTime;
uniform float uWind;
uniform float uLean;
${po}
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
`,w2=`
in vec3 vWorld;
in vec3 vNormal;
in float vHeight;
flat in float vShade;
uniform vec3 uBase;
uniform vec3 uTip;
uniform vec3 uDry;
${po}${Gc}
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
`,y2=`${et}
uniform sampler2D uState;
uniform vec2 uTexel;
uniform float uFlow;
uniform vec4 uSource[${$n}];
${po}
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
vec2 world = vec2(mix(${r0(-kt)}, ${r0(kt)}, vUv.x), mix(${r0(C0)}, ${r0(X0)}, vUv.y));
float wet = 1.0 - step(${r0(A0-.003)}, ground(world));
outColor = vec4(next * wet, now.r * wet, min(foam, 1.0) * wet, 1.0);
}
`,b2=`
layout(location = 0) in vec3 aPosition;
${po}
${Hc}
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
vec3 p = vec3(mix(${r0(-kt)}, ${r0(kt)}, uv.x), ${r0(A0)}, mix(${r0(C0)}, ${r0(X0)}, uv.y));
float h = texture(uWaves, uv).r * ${r0(ie)};
vec2 slope = slopeOf(p.xz);
vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y));
vec3 light = -uLightDir.xyz;
vBefore = bed(p, refract(light, vec3(0.0, 1.0, 0.0), 0.75));
vAfter = bed(p + vec3(0.0, h, 0.0), refract(light, n, 0.75));
gl_Position = vec4(waterUv(vAfter.xz) * 2.0 - 1.0, 0.0, 1.0);
}
`,E2=`
in vec3 vBefore;
in vec3 vAfter;
out vec4 outColor;
void main() {
float before = length(dFdx(vBefore)) * length(dFdy(vBefore));
float after = length(dFdx(vAfter)) * length(dFdy(vAfter));
outColor = vec4(clamp(before / max(after, 1e-12), 0.0, ${es.toFixed(1)}) / ${es.toFixed(1)}, 0.0, 0.0, 1.0);
}
`,A2=`
layout(location = 0) in vec3 aPosition;
uniform sampler2D uWaves;
uniform float uHasWaves;
out vec3 vWorld;
out vec2 vUv;
void main() {
vec2 uv = aPosition.xz * 0.5 + 0.5;
vec3 world = vec3(mix(${r0(-kt)}, ${r0(kt)}, uv.x), ${r0(A0)}, mix(${r0(C0)}, ${r0(X0)}, uv.y));
world.y += texture(uWaves, uv).r * ${r0(ie)} * uHasWaves;
vWorld = world;
vUv = uv;
gl_Position = uViewProj * vec4(world, 1.0);
}
`,F2=`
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
${po}
${Nc}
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
vec3 color = uSand * (0.82 + 0.12 * ripples + 0.12 * noise(p * 90.0));

if (depth < 0.25) {
float stones = smoothstep(0.55, 0.75, noise(p * 26.0)) * (1.0 - smoothstep(0.08, 0.25, depth));
if (stones > 0.0) {
color = mix(color, uStone * (0.7 + 0.5 * noise(p * 60.0)), stones);
}
}
if (depth > 0.12) {
float weed = smoothstep(0.55, 0.8, noise(p * 3.0 + 11.0)) * smoothstep(0.12, 0.3, depth);
if (weed > 0.0) {
color = mix(color, uWeed * (0.7 + 0.5 * noise(p * 40.0)), weed * 0.8);
}
}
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
vec2 slope = vec2(r - l, u - d) * ${r0(ie)} / (2.0 * ${ns});
g += slope;
steep = length(slope);
}
vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
vec3 v = normalize(uCamera.xyz - vWorld);
float fresnel = 0.02 + 0.98 * pow(1.0 - max(dot(n, v), 0.0), 5.0);

vec4 image = uWater.y > 0.5 ? texture(uReflection, gl_FragCoord.xy * uViewport.zw + n.xz * 0.045) : vec4(0.0);
vec3 reflected = image.rgb / max(1.0 - max(max(image.r, image.g), image.b), 0.02);
if (image.a < 1.0) {
reflected = mix(sky(reflect(-v, n)), reflected, image.a);
}
vec3 ray = refract(-v, n, 0.75);
float depthHere = vWorld.y - ground(p);


vec3 first = refract(-normalize(uFirst - vWorld), n, 0.75);
float travel = march(vWorld, first) * max(-first.y, 0.15) / max(-ray.y, 0.15);
vec3 bedPoint = vWorld + ray * travel;
float depth = max(${r0(A0)} - bedPoint.y, 0.0);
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
float foam = 0.0;

if (depthHere < 0.009) {
float churn = noise(vec2(p.x * 16.0, p.y * 9.0 - t * 0.9)) * 0.6 + noise(vec2(p.x * 37.0, p.y * 23.0 - t * 1.7)) * 0.4;
foam = (1.0 - smoothstep(0.0, 0.006, depthHere + (churn - 0.5) * 0.006)) * 0.75;
}
if (state.b > 0.02) {
float bubbles = noise(p * vec2(58.0, 42.0) + vec2(0.0, -t * 0.4)) * 0.6 + noise(p * 131.0) * 0.4;
foam = max(foam, smoothstep(0.3, 0.75, state.b * 1.3 + (bubbles - 0.5) * 0.9) * 0.8 * smoothstep(0.02, 0.12, state.b));
}
foam = max(foam, smoothstep(0.5, 1.0, steep) * 0.5);
vec3 lit = (irradiance(vec3(0.0, 1.0, 0.0)) + uLightColor.rgb * uLightDir.w * max(L.y, 0.0) * shadow) / PI;
writeFading(mix(color, uFoam * lit, foam), edgeFade(p), 1.0);
}
`,k2=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aTag;
layout(location = 3) in vec4 aPad;
layout(location = 4) in float aFlower;
uniform sampler2D uWaves;
uniform float uHasWaves;
uniform vec2 uTexel;
uniform float uTime;
${po}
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
* ${r0(ie)} / (2.0 * ${ns}) * uHasWaves;
vec3 n = vec3(c * aNormal.x + s * aNormal.z, aNormal.y, -s * aNormal.x + c * aNormal.z);
p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
p.y += dot(slope, p.xz);
n = normalize(n - vec3(slope.x, 0.0, slope.y) * n.y);
vec3 world = vec3(aPad.x, ${r0(A0)} + h * ${r0(ie)} + 0.006, aPad.y) + p;
vWorld = world;
vNormal = n;
vLocal = aPosition.xz;
vPart = int(aTag.x + 0.5);
gl_Position = uViewProj * vec4(world, 1.0);
}
`,z2=`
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
`,T2=`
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
`,C2=`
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
`,S2=`
float density(vec3 p, float beyond) {
float high = max(p.y - ${r0(A0)}, 0.0);
float edge = min(min(p.x - ${r0(wt)}, ${r0(so)} - p.x), min(p.z - ${r0(C0)}, ${r0(X0)} - p.z));
float there = (1.0 - smoothstep(1.2, 4.0, edge)) * smoothstep(-0.2, 1.4, beyond);
float wisps = puffs(p * vec3(0.16, 0.3, 0.16) + uDrift) * 0.62 + puffs(p * vec3(0.43, 0.8, 0.43) - uDrift * 1.7) * 0.38;
return there * (0.05 * exp(-0.4 * high) + 0.2 * exp(-1.6 * high) * (0.35 + 1.1 * smoothstep(0.36, 0.7, wisps)));
}
`,_c={ahead:0,prowl:0,lunge:0,jaws:0,shake:0,sniff:0,notice:0,graze:0,low:0,gape:0,tug:0,chew:0,startle:0,away:1,buckle:0,fall:0,slump:0,aside:0,sunk:0,grief:0,aim:0,reach:0,height:0};function D2(){let t=[-1,0,0,1,0,0,-.8,.34,0,.8,.34,0,-.52,.68,0,.52,.68,0,0,1,0],o=t.map((e,s)=>s%3===2?1:0),n=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6];return{positions:new Float32Array(t),normals:new Float32Array(o),indices:new Uint16Array(n),extra:null}}var q0=t=>t*t*(3-2*t),I2=t=>t*t*t*(t*(t*6-15)+10),P0=t=>Math.min(1,Math.max(0,t));async function l5(){let t=await Promise.all([Ds,Ss,Ts,Cs].map(mc));return dc((function*(){let n=yield*Ce(t[0]),e=yield*Ce(t[1]),s=yield*Ce(t[2]),c=yield*Ce(t[3]);return{w:[n,yield*ao.coat(n,36e3)],g:[e,yield*Ft.coat(e,36e3)],c:[s],farmer:[c,yield*eo.coat(c)],plants:yield*Yr(),banks:yield*Tn.meshes(zo),ground:yield*m2()}})())}function L2(t,o,n){let{gl:e}=t,s={w:ao.create(t,...n.w),g:Ft.create(t,...n.g),c:on.create(t,...n.c)},c=eo.create(t,...n.farmer),a=tc(t,{water:`${po}${Hc}`,samplers:{uWaves:4,uGround:8},set:gs,grid:Xa(256,64),scale:j}),i=pt(t,ba.mesh(),{skin:Zr(A0,j),samplers:{uGlimmer:An},bind:()=>a.bind()}),r=pt(t,ba.lid(),{mask:!0}),f=oo.mesh(),l=[0,1,2,3].map(()=>pt(t,f)),h=pt(t,Ea.mesh()),p=Tn.create(t,n.banks,A0),d=Xr(t,{trees:zo.grove,bushes:zo.bushes},n.plants),w=new Float32Array(mo.length*2);mo.forEach((m,v)=>{w[v*2]=m,w[v*2+1]=d.shelter(wt+(so-wt)*(v%(T0+1))/T0,C0+(X0-C0)*Math.floor(v/(T0+1))/gt)});let y=[...Object.values(s),c,i,r,...l,h,...p,d];t.mist=As(t,{within:[[wt,A0,C0],[so,2.7,X0]],from:-.2,beyond:4,cast:()=>d.draw("shadow",.16),air:S2});let x=new Float32Array(4),M=new Float32Array($n*4),k=new Float32Array(48),T=new Float32Array(Va*8),F=new Float32Array(Pc.flat()),I=new Float32Array(Ya*4),L=Za(23),S=Object.fromEntries(vt.map(m=>[m,{x:0,y:0,z:0,yaw:0,calm:1,walk:0,sit:0,bend:0,holding:!1,carried:!1,stoop:null,lift:0,back:0,aboard:!1,hops:!1,leap:null,stood:[0,0],foot:null,cheer:null,..._c}])),U={f:!1,w:!1,g:!1,c:!1,boat:!1},E={start:-10,x:0,z:0,heading:0,splashed:!0},C={x:1e9,z:1e9},g={},D=o&&o.palette||{},B=o&&o.at||0,z=null,G=[],q=null,Q=!1,W=null,o0=null,n0=st(B,"f")?Ie:-Ie,_=A0,N=0,J=0,Y=0,p0=-10,Z=0,v0=0,l0=3,R0=0,f0=null,h0=null,j0=null,it=!0;t.floor.height=A0-qc-.6,t.floor.footprint=[0,0,.01,.01],t.floor.contact=0,t.floor.reach=.01,t.floor.pool=.01,t.floor.shadowReach=.01,t.bounds.center=[0,.2,-.3],t.bounds.radius=3.7,t.reflection={height:A0,area:[-kt,C0,kt,X0],swell:Bn,bend:.0225};let Yt=(function(){let v=Za(11),u=[[],[]],A=(P,O,$,X,a0,c0=v()*Uo,b0=0)=>{u[Math.abs(P-Be(O))<Rt+.36?0:1].push(P,O,$,c0,v(),X,a0,b0)},b=0;for(;b<f2;){let P=(v()-.5)*8.6,O=-4.4+v()*7,$=Gt(P,O)-A0,X=p2(P,O),a0=P0(1.4*No(P*1.3+4,O*1.3)+.7*No(P*4.2,O*4.2)-.55);$<.01+.08*No(P*7,O*7)||v()<.45*X+($<.09?.35:0)+(O<-2.6?.4:0)||(A(P,O,(.03+.034*a0+.008*v())*(1-.68*X),.012+.022*v(),.45+.6*v()),b+=1)}vt.forEach(P=>[-1,1].forEach(O=>{for(let $=0;$<90;$++){let[X,a0]=[v()*Uo,.21*Math.sqrt(v())];A(O*L0[P][0]+Math.sin(X)*a0,L0[P][1]+Math.cos(X)*a0,.015+.011*v()+.04*a0,.014,.35+.5*v())}}));let H=[...zo.grove,...zo.grove,...zo.grove,...zo.bushes];for(let P=0;P<h2;P++){let[O,,$,X]=H[P%H.length],a0=v()*Uo,c0=v()**2,b0=X*(P%H.length<3*zo.grove.length?.064+.06*c0:.75+.5*c0);A(O+Math.sin(a0)*b0,$+Math.cos(a0)*b0,.06+(.08-.05*c0)*v(),.012,.5)}for(b=0;b<Va;){let P=v()<.5?-1:1,O=-2.8+v()*5.4,$=Be(O)+P*(Rt-.05+v()**1.5*.17);if(Math.abs(O-H0)<.62)continue;let X=b*8;T[X]=$,T[X+1]=O,T[X+2]=.1+v()*.15,T[X+3]=v()*Math.PI,T[X+4]=v(),T[X+5]=v(),T[X+6]=(P<0?1:-1)*Math.PI/2+(v()-.5)*1.3,T[X+7]=.0028+v()*.0025,b+=1}for(let P=0;P<Ya;P++)I[P*4]=(v()-.5)*5.6,I[P*4+1]=-2+v()*3.6,I[P*4+2]=.12+v()*.45,I[P*4+3]=v();return u.map(P=>new Float32Array(P))})(),Wt=rc(t,{noise:as,land:`${po}${v2}`,area:[wt,C0,so,X0],height:Lt,tufts:Yt});[...vt.flatMap(m=>[-1,1].map(v=>[v*L0[m][0],L0[m][1],.17,.25])),[-Ho-.05,H0,.26,.6],[Ho+.05,H0,.26,.6]].forEach((m,v)=>k.set(m,v*4));let Kt=(m,v)=>D[m]||v,u0=m=>to(m,[]),zt=(m,v,u)=>m.map((A,b)=>A+(v[b]-A)*u);function ft(){let{colors:m,dark:v}=t,u=H=>u0(H).map((P,O)=>P*(v?[.36,.52,.62][O]:1));g.soil=u0(v?"#3a2b20":"#7a5c3e"),g.mud=u0(v?"#251c15":"#4d3b2b"),g.sand=u0(v?"#5f513d":"#c2a87c"),g.stone=u0(v?"#55524e":"#8e8a84"),g.weed=u0(v?"#16261a":"#3e5a2e"),g.reedBase=u("#3f5426"),g.reedTip=u("#97a35c"),g.reedDry=u("#c9b46a"),g.scatter=u0(v?"#0d2b2c":"#2f6058"),g.absorb=[1.55,.62,.72],g.foam=v?[.5,.56,.62]:[.95,.97,1],g.pad=v?[.0351,.1584,.0414]:[.0671,.239,.0328],g.petal=u0(v?"#f1dbe6":"#fff0f5").map(H=>H*(v?.8:1)),g.heart=u0("#f3c63c"),g.red=u0(m.red),g.warm=u0(m.yellow),g.item=Object.fromEntries(vt.map(H=>[H,u0(Kt(H,"#888888"))])),ao.dress(s.w,v),Ft.dress(s.g,v,Q),on.dress(s.c,v),eo.dress(c,v,zt([.42,.08,.02],g.item.f,.35)),i.material(0,{color:u0(Kt("boat",v?"#d98a12":"#9a4a12")),roughness:.42,detail:[1,14,5e-4,0]}),i.material(1,{color:u0(v?"#8a613d":"#b58552"),roughness:.75,detail:[1,14,5e-4,0]}),i.material(2,{color:u0(v?"#7a5636":"#a87a4b"),roughness:.8,detail:[1,9,6e-4,1]}),i.material(3,{color:u0("#4a3222"),roughness:.55,detail:[1,30,4e-4,2]}),i.material(4,{color:u0("#3a3a3c"),roughness:.35,metalness:1}),i.material(5,{color:u0("#4a3222"),roughness:.55,detail:[1,30,4e-4,3]}),i.material(6,{color:u0(v?"#8a613d":"#b58552"),roughness:.7,detail:[1,14,5e-4,4]}),l.forEach(H=>{H.material(0,{color:u0(v?"#a98458":"#cfa877"),roughness:.6,detail:[1,24,4e-4,4]}),H.material(1,{color:u0("#3b2a1d"),roughness:.5,detail:[2,40,8e-4,0]})}),h.material(0,{color:u0("#4b6a5c"),roughness:.3,metalness:.3}),h.material(1,{color:u0("#e3e8e6"),roughness:.22,metalness:.6}),h.material(2,{color:u0("#d27a40"),roughness:.5,translucency:.5}),h.material(3,{color:u0("#101012"),roughness:.1}),p.forEach(H=>Tn.dress(H,v)),d.dress(v),Wt.dress(v);let A=v?[.05,.08,.16]:[0,0,0];y.forEach(H=>H.rim.set(A)),s.c.rim.fill(0),t.fog=v?.02:0;let b=t.studio.backdrop;t.mist.sun.set(v?[.36,.46,.66]:b.map(H=>H*.5)),t.mist.sky.set(v?[.045,.055,.09]:b.map((H,P)=>H*[.53,.55,.57][P])),t.mist.thick=v?1:.3,it=!0}function Tt(){((v,u,A)=>A.forEach((b,H)=>{let[P,O,$,X,a0,c0]=u[b];v.joint(H+1,P,O,$,X,a0,c0,0)}))(h,Ea.joints,["tail"])}let O0=(m,v)=>[v*L0[m][0],L0[m][1]],Q0=m=>m<0?1.2:-1.2,Pe=()=>_+Yi,K0=m=>m*Math.PI/2,fe=m=>m-Uo*Math.round(m/Uo);function _e(m){if(!z)return(st(B,"f")?1:-1)*Ie;let v=P0((m-z.rowStart)/(z.rowEnd-z.rowStart)),u=.016*Math.sin(Math.PI*v)*Math.sin(Ka*(m-z.rowStart));return z.from*Ie+(z.to-z.from)*Ie*P0(q0(v)+u)}function ss(m,v,u){let A=m,b=-m,H=v.find(K=>K!=="f")||null,P=H&&H!=="c"?H:null,O=H==="c",$={},X={},a0={},c0=[],b0=[],i0=K=>({ground:K}),e0=K=>({boat:K}),G0=K=>i0([K*Ho,H0]),_0=K=>i0([K*le[0],le[1]]),J0=(K,V)=>Math.atan2(V[0]-K[0],V[1]-K[1]),E0=(K,V,s0,M0={})=>{let I0=X[K]||0,w0={t0:I0,t1:I0+s0,kind:V,faced:a0[K]??Q0(A),...M0};return($[K]=$[K]||[]).push(w0),X[K]=w0.t1,a0[K]=w0.yaw??K0(-A),w0},nt=(K,V,{face:s0,holding:M0=!1}={})=>{let[I0,w0]=[K,V].map(qt=>qt.ground||[qt.boat*j,H0]),ut=s0??J0(I0,w0);return{way:js({from:I0,to:w0,faces:[a0.f??Q0(A),ut],unit:j,floor:K.ground?Lt:()=>0,hurdles:K.ground?[]:i2}),aboard:!K.ground,yaw:ut,holding:M0}},S0=(K,V,s0)=>{let M0=nt(K,V,s0);E0("f","walk",M0.way.lasts,M0)},yt=(K,V,s0)=>{let M0=[K,V].map(w0=>{let{y:ut,pitch:qt}=w0.ground?ua({x:w0.ground[0],z:w0.ground[1],yaw:K0(-A)},Lt,j).feet[0]:{y:Re,pitch:0};return{high:ut-Re,slope:qt}}),I0=E0("f","step",zc,{from:K,to:V,holding:s0,levels:M0});c0.push(I0.t0+.5*zc)},ht=(K,V,s0,M0,I0)=>{let w0=X[K]||0,ut=Je(Qi[K][s0].map(([Zt,he])=>[V*Zt,he]),{speed:kc[K],from:M0,to:I0}),qt=E0(K,"roam",ut.lasts+$e*Pn[K],{way:ut,yaw:I0});return b0.push({begin:w0,end:s0==="out"?qt.t1:1/0,period:Pn[K],first:je(w0,w0+ut.lasts,Pn[K]),at:Zt=>ut.at(Zt-w0),unit:j}),qt},bt=(K,V,s0,M0,I0)=>{let[w0,ut,,qt]=Jo[V].times,Zt=E0(K,"leap",ra(Jo[V]),{how:V,from:s0,to:M0,stands:I0});return c0.push(V==="out"?Zt.t0+w0+ut/2:Zt.t1-qt),Zt},Qt=(K,V)=>{let s0=Math.hypot(V[0]-K[0],V[1]-K[1])||1;return[K[0]+(V[0]-K[0])/s0*ja,K[1]+(V[1]-K[1])/s0*ja]},D0=A*y0.seat,F0=A*(y0.seat+qn[0]),$0=A*(ja/j-y0.cabbage);if(u){let{hop:K,row:V}=o2;return v.forEach(s0=>{let M0=s0==="f"?D0:s0==="c"?-A*y0.cabbage:-A*y0.cargo,I0=K0(s0==="f"?A:-A);E0(s0,"hop",K,{from:i0(O0(s0,A)),to:e0(M0),yaw:I0}),E0(s0,"ride",V,{at:e0(M0),yaw:I0,seated:s0==="f"}),E0(s0,"hop",K,{from:e0(M0),to:i0(O0(s0,b)),yaw:Q0(b)})}),{plan:$,rowStart:K,rowEnd:K+V,putOut:K,ship:K,arrives:2*K+V,end:2*K+V,landings:[K,K+V],roams:b0,from:m}}let V0=O0("f",A);if(P){let K=ht(P,A,"out",Q0(A),K0(-A)),[V,s0]=_0(A).ground,M0=e0(A*Xi[P]),I0=bt(P,"in",_0(A),M0,qe(P,{x:V,z:s0,yaw:K0(-A)},Gt(V,s0),b0[0],K.t1));bt(P,"over",M0,e0(-A*y0.cargo));let w0=I0.t1+.65-nt(i0(V0),G0(A),{face:K0(-A)}).way.lasts;w0>0&&E0("f","wait",w0,{at:i0(V0),yaw:Q0(A)})}else if(O){let K=O0("c",A),V=Qt(K,V0);S0(i0(V0),i0(V)),E0("f","bend",_n,{at:i0(V),yaw:J0(V,K),act:"lift",spot:i0(K)}),V0=V}S0(i0(V0),G0(A),{holding:O,face:K0(-A)}),yt(G0(A),e0(A*y0.near),O),O?(S0(e0(A*y0.near),e0($0),{holding:O}),E0("f","bend",_n,{at:e0($0),yaw:K0(-A),act:"set",spot:e0(-A*y0.cabbage)}),S0(e0($0),e0(F0))):S0(e0(A*y0.near),e0(F0),{face:K0(A)}),E0("f","sit",Zi,{from:e0(F0),to:e0(D0),yaw:K0(A)});let Jt=X.f+Tc-Sc,Z0=Jt+Uc,tt=Z0+.05;if(E0("f","ride",Z0+Cc-Sc-X.f,{at:e0(D0),yaw:K0(A),seated:!0}),P){E0(P,"ride",tt-X[P],{at:e0(-A*y0.cargo),yaw:K0(-A)});let[K,V]=_0(b).ground;bt(P,"out",e0(-A*y0.cargo),_0(b),qe(P,{x:K,z:V,yaw:K0(b)},Gt(K,V))),ht(P,b,"home",K0(b),Q0(b))}E0("f","stand",t2,{from:e0(D0),to:e0(F0),yaw:K0(A)}),O?(S0(e0(F0),e0($0)),E0("f","bend",_n,{at:e0($0),yaw:K0(-A),act:"lift",spot:e0(-A*y0.cabbage)}),S0(e0($0),e0(-A*y0.near),{holding:O})):S0(e0(F0),e0(-A*y0.near)),yt(e0(-A*y0.near),G0(b),O);let ot=G0(b).ground;if(O){let K=O0("c",b),V=Qt(K,ot);S0(i0(ot),i0(V),{holding:O}),E0("f","bend",_n,{at:i0(V),yaw:J0(V,K),act:"set",spot:i0(K)}),ot=V}if(S0(i0(ot),i0(O0("f",b)),{face:Q0(b)}),O){let K=$.f.filter(w0=>w0.kind==="bend"),V=K.map(w0=>(w0.t0+w0.t1)/2),s0=[i0(O0("c",A)),e0(-A*y0.cabbage),i0(O0("c",b))],[M0,I0]=[Q0(A)-K[0].yaw,Q0(b)-K[3].yaw];$.c=[{t0:0,t1:V[0],kind:"rest",at:s0[0],yaw:Q0(A)},{t0:V[0],t1:V[1],kind:"carried",from:M0,to:M0},{t0:V[1],t1:V[2],kind:"rest",at:s0[1],yaw:K0(-A)+M0},{t0:V[2],t1:V[3],kind:"carried",from:M0,to:I0},{t0:V[3],t1:V[3]+.01,kind:"rest",at:s0[2],yaw:Q0(b)}]}return{plan:$,rowStart:Jt,rowEnd:Z0,putOut:Tc,ship:Cc,arrives:X.f,end:Math.max(...Object.values(X),tt+1),landings:c0,roams:b0,from:m}}function qe(m,v,u,A=null,b=0){let{legs:H}=ho[m],[P,O]=[Math.cos(v.yaw),Math.sin(v.yaw)],$=(a0,c0)=>(Lt(a0,c0)-u)/j,X=H.map(({aside:a0,sole:c0})=>$(v.x+(P*a0+O*c0[1])*j,v.z+(-O*a0+P*c0[1])*j));return{stance:_s(ho[m],(X[0]+X[1])/2,(X[2]+X[3])/2),feet:A?Os(ho[m],b,A).map(({x:a0,z:c0,air:b0,step:i0},e0)=>{let[G0,_0]=[(a0-v.x)/j,(c0-v.z)/j];return[$(a0,c0),O*G0+P*_0,P*G0-O*_0-H[e0].aside,b0,i0]}):H.map(({sole:a0},c0)=>[X[c0],a0[1],0,0,0])}}let jn=(m,v=0)=>({stance:{height:v,ahead:0,pitch:0},feet:ho[m].legs.map(({sole:u})=>[v,u[1],0,0,0])}),Wc=({stance:m,feet:v},u)=>({stance:{...m,height:m.height+u},feet:v.map(([A,...b])=>[A+u,...b])}),g0=new Float32Array(3),U0=new Float32Array(3);function Xt(m,v,u){return m.ground?(u[0]=m.ground[0],u[2]=m.ground[1],u[1]=Gt(u[0],u[2])):(u[0]=_e(v)+m.boat*j,u[1]=Pe(),u[2]=H0),u}function Kc(m,v){let u=S[m],A=z.plan[m],b=A[A.length-1];for(let O=0;O<A.length;O++)if(v<A[O].t1){b=A[O];break}let H=b.t1-b.t0,P=P0((v-b.t0)/Math.max(1e-6,H));if(rs(u),v>=b.t1&&b===A[A.length-1]&&b.kind!=="ride"){let[O,$]=O0(m,z.to);u.x=O,u.z=$,u.y=Gt(O,$),u.yaw=Q0(z.to);return}if(m==="f"){let O=A[0].kind==="wait"?A[0].t1:0;u.calm=1-q0(P0(Math.min((v-O)/.4,(z.arrives-v)/.5)))}switch(b.kind){case"wait":case"rest":case"ride":case"bend":{Xt(b.at,v,g0),u.x=g0[0],u.y=g0[1],u.z=g0[2],u.aboard=b.at.boat!==void 0,b.yaw!==void 0&&(u.yaw=b.yaw),b.kind==="ride"&&(u.sit=b.seated?1:0),b.kind==="bend"&&(u.bend=q0(P0(Math.min(P,1-P)/.42)),u.stoop=b,u.holding=b.act==="lift"?P>=.5:P<.5,u.grasp=u.holding?1:q0(q0(P0((b.act==="lift"?P:1-P)/.46))));break}case"step":{Xt(b.from,v,g0),Xt(b.to,v,U0);let O=_e(v)+Math.sign(b.from.boat||b.to.boat)*Rc.at*j,[$,X]=[b.from,b.to].map((c0,b0)=>c0.ground?b.levels[b0].high*j:Pe()),a0=(X-$)/j;u.step=Or(P,{far:Math.abs(U0[0]-g0[0])/j,rise:a0,rail:{at:Math.abs(O-g0[0])/j,high:(_-$)/j+Rc.high},slopes:b.levels.map(({slope:c0})=>c0),leg:Ja}),u.aboard=(P<.5?b.from:b.to).boat!==void 0,u.poise=Math.sin(Math.PI*P),u.x=g0[0]+Math.sign(U0[0]-g0[0])*u.step.hips*j,u.y=$,u.z=H0,u.yaw=K0(z.to),u.holding=!!b.holding,u.grasp=u.holding?1:0;break}case"walk":{let O=b.way.at(v-b.t0),$=b.aboard?_e(v):0;u.x=$+O.x+Math.cos(O.yaw)*O.sway*j,u.z=O.z-Math.sin(O.yaw)*O.sway*j,u.y=b.aboard?Pe():Gt(u.x,u.z),u.yaw=O.yaw,u.walk=O.walk,u.aboard=b.aboard,u.foot={...O,over:$},u.holding=b.holding,u.grasp=u.holding?1:0;break}case"sit":case"stand":{let O=I2(P);Xt(b.from,v,g0),Xt(b.to,v,U0),u.x=g0[0]+(U0[0]-g0[0])*O,u.y=g0[1],u.z=g0[2],u.yaw=b.yaw,u.aboard=!0,u.sit=b.kind==="sit"?O:1-O;break}case"roam":{let O=b.way.at(v-b.t0);u.x=O.x,u.z=O.z,u.y=Gt(u.x,u.z),u.yaw=O.yaw,u.walk=O.walk;break}case"leap":{Xt(b.from,v,g0),Xt(b.to,v,U0);let O=(U0[1]-g0[1])/j;u.leap=ca(P*H,Jo[b.how],{far:Math.abs(U0[0]-g0[0])/j,from:b.from.ground?b.stands:jn(m),to:b.to.ground?Wc(b.stands,O):jn(m,O),body:ho[m]}),u.x=g0[0]+Math.sign(U0[0]-g0[0])*u.leap.gone*j,u.y=g0[1],u.z=H0,u.yaw=K0(z.to);break}case"hop":{Xt(b.from,v,g0),Xt(b.to,v,U0);let O=q0(P);for(let $=0;$<3;$++)u["xyz"[$]]=g0[$]+(U0[$]-g0[$])*O;u.y+=(.06+.12*Math.hypot(U0[0]-g0[0],U0[2]-g0[2]))*Math.sin(Math.PI*P),u.yaw=b.faced+fe(b.yaw-b.faced)*O,u.aboard=!0,u.hops=!0,m==="f"&&(u.sit=b.to.boat!==void 0?P:1-P);break}default:u.carried=!0,u.turned=b.from+fe(b.to-b.from)*q0(P)}}function rs(m){m.calm=1,m.walk=0,m.sit=0,m.bend=0,m.step=null,m.poise=0,m.leap=null,m.aboard=!1,m.hops=!1,m.foot=null,m.cheer=null,m.holding=!1,m.grasp=0,m.carried=!1,m.stoop=null,Object.assign(m,_c)}function vo(m,v,u,A){for(let b=0;b<$n;b++)if(M[b*4+3]===0){M[b*4]=(m+kt)/(2*kt),M[b*4+1]=(v-C0)/(X0-C0),M[b*4+2]=u,M[b*4+3]=A,R0=1;return}}function cs(){let m=t.still,v=z?z.u:0;_=A0+(m?0:.004*Math.sin(Z*1.7)+.002*Math.sin(Z*3.1+1)),n0=_e(v),N=z&&v>z.rowStart&&v<z.rowEnd?1:0,J=z?P0(1+Math.min((v-z.rowStart)/z.putOut,(z.rowEnd-v)/z.ship)):0,Y=z?Ka*Math.max(0,Math.min(v,z.rowEnd)-z.rowStart)+Math.PI/2:Math.PI/2;for(let u=0;u<vt.length;u++){let A=vt[u],b=S[A];if(z&&z.plan[A])Kc(A,v);else{let H=st(B,A)?1:-1,[P,O]=O0(A,H);rs(b),b.x=P,b.z=O,b.y=Gt(P,O),b.yaw=Q0(H)}if(q&&q.there.includes(A)&&q.plan.pose(A,Math.max(0,q.u),b),b.stood[0]=b.x,b.stood[1]=b.z,b.aside&&(b.x+=b.aside*Math.cos(b.yaw)*j,b.z-=b.aside*Math.sin(b.yaw)*j),q&&q.there.includes(A)&&(b.y=Gt(b.x,b.z)),W&&A!=="c"){let H=Z-W.start-Ao.after[A],P=Math.floor(H/Ao.every),O=H-P*Ao.every;if(P>=0&&P<e2&&O<(A==="f"?Hr:ra(Jo.joy)))if(A==="f")b.cheer=Gr(O);else{let $=qe(A,b,b.y);b.leap=ca(O,Jo.joy,{far:0,from:$,to:$,body:ho[A]})}}}if(z&&!m)for(let u=0;u<z.landings.length;u++)v>=z.landings[u]&&!z.splashed[u]&&(z.splashed[u]=!0,p0=Z,vo(n0,H0,3.4,-.012));if(q&&(q.eaten=q.plan.eaten(q.u),!q.seen&&!m&&(!z||z.u>=z.arrives)&&(q.seen=q.u),S.f.grief=z&&z.u<z.arrives?0:q0(P0((q.u-Math.max(q.plan.told,q.seen))/.6))),z&&(z.rate>0?v>=z.end:v<=0))if(z=null,G.length){let{next:u,back:A}=G.shift();Xn(u,!1,A,!1),vs()}else B===ea&&!m&&(W={start:Z});He[0]=S.f.x,He[1]=S.f.y+.4,He[2]=S.f.z,$c(),o1(),n1()}let Oe=new Float32Array(12),Ue=new Float32Array(3);function Jc(m,v,u,A,b=0){let H=S.f,P=Math.cos(H.yaw),O=Math.sin(H.yaw);return A[b]=H.x+(P*m+O*(u-H.back))*j,A[b+1]=H.y+H.lift+v*j,A[b+2]=H.z+(-O*m+P*(u-H.back))*j,A}function Ne(m,v,u){let A=S.f,b=Math.cos(A.yaw),H=Math.sin(A.yaw),P=(m-A.x)/j,O=(u-A.z)/j;return[b*P-H*O,(v-A.y-A.lift)/j,H*P+b*O+A.back]}function $c(){let m=t.still?0:Z,v=W?q0(P0((Z-W.start)/.45))*q0(P0((W.start+Ao.lasts-Z)/.45)):0;xo.dt=Math.max(0,Z-xo.at),xo.at=Z,Zc(),["w","g"].forEach(u=>Yc(u,m)),Xc(m,v),Qc(),t1(m),vt.forEach(u=>{(u==="f"?c:s[u]).glow(o0===u?t.dark?.2:.08:0)})}let xo={w:1,g:1,at:0,dt:0};function jc(m,v){return xo[m]=t.still?v:xo[m]+(v-xo[m])*(1-Math.exp(-6*xo.dt)),xo[m]}let ls=(m,v)=>Math.max(-1.2,Math.min(1.2,fe(Math.atan2(v.x-m.x,v.z-m.z)-m.yaw)));function Vc(m){let v=S[m];if(v.leap)return{...v.leap,ahead:0,u:0};let u=q&&q.there.includes(m),A=u?Math.max(0,q.u):z?z.u:0,b=u?q.plan.roams[m]:z&&z.plan[m]&&z.roams.find(b0=>A>=b0.begin&&A<=b0.end),[H,P]=v.stood,{stance:O,feet:$}=v.aboard?jn(m):qe(m,{x:H,z:P,yaw:v.yaw},Gt(H,P),b||null,A),X=b?(A-b.begin)/b.period+b.first:0,a0=qs(ho[m],X,v.walk),c0={height:O.height+a0.height-.08*v.prowl-.03*v.lunge-.07*v.buckle-.03*v.graze*v.low,ahead:v.ahead,pitch:O.pitch+a0.pitch+.06*v.lunge+.12*v.graze*v.low};return $[0][0]+=.05*v.lunge,$[0][1]+=(v.ahead+.12)*v.lunge,{...c0,legs:Us(ho[m],c0,O.pitch,v.walk,$),push:0,reach:0,u:X}}function Yc(m,v){let u=S[m],A=s[m],b=u.walk,H=m==="w",{height:P,ahead:O,pitch:$,legs:X,push:a0,reach:c0,u:b0}=Vc(m),i0=u.slump,e0=1-i0;ho[m].legs.forEach(({bones:J0,front:E0},nt)=>{let S0=nt%2?-1:1,[yt,ht]=E0?[S0>0?-.12:-.3,S0>0?.3:.12]:[S0>0?.05:.2,.12],[bt,Qt,D0]=X[nt].slice(J0.length);J0.forEach((F0,$0)=>A.pose(F0,X[nt][$0]*e0+[yt,ht,-.1][$0]*i0,0,$0?0:D0*e0-u.away*i0*(S0===u.away?.3:.1))),A.shift(J0[0],-bt*Math.sin(D0)*e0,bt*Math.cos(D0)*e0,Qt*e0)}),A.pose(1,$,0,u.fall),u.lift=(P+u.sunk)*j,A.place(u.x+Math.sin(u.yaw)*O*j,u.y+u.lift,u.z+Math.cos(u.yaw)*O*j,u.yaw),A.scale(Oo[m],Oo[m],Oo[m]);let G0=.05*b*Math.sin(2*Uo*b0)*(1-.6*u.prowl)-.5*$-.1*a0+.14*c0,_0=jc(m,(1-b)*(1-u.lunge)*(1-u.notice)*(1-u.prowl)*(u.leap?0:1));if(H){let J0=(.3*Math.sin(v*.31)+.85*Math.max(-1,Math.min(1,-2*Math.sin(u.yaw)))*q0(P0(2.2*Math.sin(v*.19+.9)-.9)))*_0*(1-u.sniff),E0=ls(u,S.g)*Math.max(u.notice,.8*u.prowl*(1-u.lunge)),nt=(.24+.05*Math.sin(v*9)*(1-.6*b))*(1-.85*Math.max(u.prowl,u.notice))*(1-.6*u.sniff);A.pose(ao.neck,.05*Math.sin(v*.7)*_0+.34*u.prowl+.12*u.lunge+.85*u.sniff+G0,.4*J0+.45*E0+.16*u.shake*Math.sin((q?q.u:0)*30+1),.1*u.shake*Math.sin((q?q.u:0)*30)),A.pose(ao.head,.16-.26*u.prowl-.1*u.lunge+.2*u.sniff+.02*Math.sin(v*.9),.6*J0+.5*E0,.04*Math.sin(v*.43)*_0),A.pose(ao.jaw,Math.max(.02,nt+u.jaws),0,0),A.pose(ao.tail,.12+.15*b+.1*u.prowl+.5*a0,Math.sin(v*(W?15:3))*(W?.5:.16)*(1-.5*b)*(1-u.prowl),0)}else{let J0=Math.max(u.chew,(1-b)*(1-u.graze)*(1-u.startle)*e0),E0=.36*Math.sin(v*.23+1)*_0*(1-u.graze)+.42*u.startle*ls(u,S.w),nt=Math.max(0,Math.sin(v*.83+2))**6*Math.sin(v*24),S0=.05*Math.sin(v*.5)*_0+G0-.22*u.startle+.3*u.buckle,yt=.03*Math.sin(v*.37+2)*_0+.12*u.startle;if(u.graze>0){let ht=u.height/j-P-Dc,bt=u.reach/j,[Qt,D0]=qr(ht*Math.cos($)+bt*Math.sin($)+Dc-Ft.root[0],bt*Math.cos($)-ht*Math.sin($)-Ft.root[1],Ft.poll,Ft.mouth);S0+=(Qt-.06*u.tug-S0)*u.graze,yt+=(D0-.12*u.tug-yt)*u.graze}A.pose(Ft.neck,S0*e0+.1*i0,(.45*E0+.4*u.aim*u.graze)*e0-u.away*.22*i0,0),A.pose(Ft.head,yt*e0+.12*i0,(.55*E0+.6*u.aim*u.graze+.1*u.tug*Math.sin(u.low*40))*e0-u.away*.16*i0,.05*Math.sin(v*.41)*_0),A.pose(Ft.jaw,(.01+.07*Math.max(0,Math.sin(v*(u.chew?11:5.2)))*J0+.34*u.gape+.2*u.startle)*e0+.05*i0,.05*Math.sin(v*(u.chew?5.5:2.6))*J0,0),A.pose(Ft.tail,(.12+.2*Math.abs(nt)+(W?.6:0)+.3*u.startle)*e0-.5*i0,.45*nt*e0,0),Q!==u.slump>.5&&(Q=!Q,Ft.dress(A,t.dark,Q))}}function Xc(m,v){let u=S.f,{bend:A,high:b,point:H}=u.cheer||{bend:0,high:0,point:0},P=u.aboard?Pe():0,O={sway:0,list:0,twist:0,swing:0,lead:0,over:0,...u.foot||ua(u,u.aboard?()=>0:Lt,j,.7*H)},$=Ba(u.bend,Ja,$a),X=u.sit>0&&[.2,.42].map(D0=>{let F0=u.sit*q0(P0((J-D0)/.55));return wn(Re-Ic+(Ic-c2)*u.sit+.018*F0,qn[0]*u.sit+(qn[1]-qn[0])*F0,Kn,Jn,-.26*F0)}),a0=u.calm*(1-u.walk)*(1-u.sit)*(1-v),c0=.045*a0+O.list,b0=X||(u.step?u.step.legs:[[0,0,0],[0,0,0]]),i0=u.hops?1:X?1-u.calm*(1-P0(8*u.sit)):q0(P0(3*u.poise)),e0=Math.min(...(X||[[$.thigh-.66*A,$.knee+1.24*A]]).map(([D0,F0])=>yn(D0,F0,Kn,Jn)[0])),G0=u.sit*q0(J),_0=(1-Math.sin(Y))/2,E0=.8*(u.sit*q0(P0(Math.min(J/uo,(.72-J)/(.72-uo)))))+(.18-.44*_0)*G0,nt=.4*E0+$.pelvis,S0=(O.hips-Le+b-.0042*a0)*j+P-u.y,yt=(-(Le-Re)-e0-($a[0][1]-Le)*(1-Math.cos(nt)))*j;u.lift=u.step?S0+((u.step.height-Le)*j-S0)*i0:S0*(1-i0)+yt,u.back=$.back,c.place(u.x-Math.sin(u.yaw)*u.back*j,u.y+u.lift,u.z-Math.cos(u.yaw)*u.back*j,u.yaw),c.scale(j,j,j),c.pose(1,nt,O.twist,c0),c.pose(2,.04*u.walk+.2*u.poise+Lc*u.grasp+$.chest+.55*Math.sin(Math.PI*u.sit)*(1-G0)+.6*E0+.3*A,-.8*O.twist+.3*O.lead,-1.5*c0),c.pose(3,.4*Math.sin(Math.PI*u.bend)-.12*u.bend-.1*G0+.16*u.grief,.22*Math.sin(m*.45)*(1-u.walk)*(1-G0)*(1-u.bend)*(1-u.grief)+.2*Math.sin(m*2.6)*u.grief+.5*O.lead,.8*c0);let ht=Float32Array.from(c.bone(1));r2.forEach(({bones:D0,joints:F0},$0)=>{let V0=$0?-1:1,{x:Jt,y:Z0,z:tt,yaw:ot,pitch:K}=O.feet[$0],[V,s0,M0]=b0[$0],[I0,w0]=yn(V,s0,Kn,Jn),ut=[I0,w0].map((he,To)=>F0[0][0]*ht[4*To+4]+F0[0][1]*ht[4*To+5]+F0[0][2]*ht[4*To+6]+ht[4*To+7]+he),qt=Ne(Jt+O.over,P+(Z0+b)*j,tt),Zt=fe(ot-u.yaw)*(1-i0);Vs(c,1,D0,F0,{at:[F0[2][0]+.03*V0*u.sit,ut[0],ut[1]].map((he,To)=>qt[To]+(he-qt[To])*i0),yaw:Zt,pitch:K+(V+s0+M0-K)*i0,knee:.6*Zt+.1*V0*u.sit})});let bt=.04*Math.sin(m*1.3),Qt=(D0,F0)=>D0+(F0-D0)*v*(1-.75*A);if([[4,5,14,1],[6,7,15,-1]].forEach(([D0,F0,$0,V0],Jt)=>{let Z0=.3*V0*Math.max(-1,Math.min(1,O.swing/.62)),tt=Z0+bt*V0,ot=-.3*V0,K=u.sit*(1-G0);c.pose(D0,Qt((tt-.16*u.poise)*(1-K)-.5*K,-2.6),0,Qt(ot+.08*V0*K+.26*V0*u.poise,0)),c.pose(F0,Qt(-(.2+(.25+.3*Math.max(0,-Z0))*u.walk+.4*u.poise)*(1-K)-.95*K,-.2),0,0),c.pose($0,0,0,0)}),c.shape(0,0),G0>0){let D0=u.sit*q0(q0(P0(J/uo))),F0=q0(P0((D0-.85)/.15)),$0=q0(P0((J-.6)/.4)),[V0,Jt,Z0]=Hn.lift.map((tt,ot)=>tt+(Hn.catch[ot]+(Hn.finish[ot]-Hn.catch[ot])*_0-tt)*$0);c.shape(F0,q0(P0(D0/.4))*(1-F0));for(let tt=0;tt<2;tt++){let ot=tt===0?1:-1,[K,V,s0,...M0]=Oe.subarray(...-Math.sin(u.yaw)*ot>0?[0,6]:[6,12]),I0=Ne(K,V,s0);Pr(c,is[tt],eo.arm,ot,{at:I0,along:Ne(...M0).map((w0,ut)=>w0-I0[ut])},[V0*ot,Jt,Z0],D0)}}else if(u.grief>0||u.grasp>0){let{at:D0,fingers:F0,out:$0,elbow:V0}=u.grief>0?l2:On,Jt=u.grief>0?u.grief:u.grasp,Z0=c.bone(3),tt=u.grief>0?0:fs(),[ot,K]=tt?[V=>V.map((s0,M0)=>s0+tt[M0]),V=>V]:[V=>[3,7,11].map(s0=>Z0[s0-3]*V[0]+Z0[s0-2]*V[1]+Z0[s0-1]*V[2]+Z0[s0]),V=>[0,4,8].map(s0=>Z0[s0]*V[0]+Z0[s0+1]*V[1]+Z0[s0+2]*V[2])];c.shape(0,Jt),is.forEach((V,s0)=>{let M0=([I0,...w0])=>[s0===0?I0:-I0,...w0];_r(c,V,eo.arm,s0===0?1:-1,{at:ot(M0(D0)),fingers:K(M0(F0)),out:K(M0($0))},M0(V0),Jt,[0,0,tt?0:.2*Math.sin(Math.PI*Jt)])})}}let is=[{parent:2,upper:4,lower:5,hand:14},{parent:2,upper:6,lower:7,hand:15}];function fs(){let m=S.f,v=[0,.86+.17*m.poise,.33];if(!m.stoop)return v;Xt(m.stoop.spot,z?z.u:0,g0);let u=Ne(g0[0],g0[1],g0[2])[0],A=[(g0[1]-m.y)/j,Math.hypot(g0[0]-m.x,g0[2]-m.z)/j],b=i0=>Ba(i0,Ja,$a,Lc).shoulder,[[H,P],[O,$]]=[[v.slice(1),0],[A,1]].map(([[i0,e0],G0])=>{let[_0,J0]=b(G0);return[Math.hypot(i0+On.at[1]-_0,e0-J0),Math.atan2(e0-J0,_0-i0-On.at[1])]}),[X,a0]=b(m.bend),c0=H+(O-H)*m.bend,b0=P+($-P)*m.bend;return[u*m.bend,X-Math.cos(b0)*c0-On.at[1]-m.lift/j,a0+Math.sin(b0)*c0+m.back]}function Qc(){let m=S.c,v=S.f;if(m.carried||v.stoop&&v.holding){let b=fs();Jc(b[0],b[1],b[2],Ue),m.x=Ue[0],m.y=Ue[1],m.z=Ue[2],m.yaw=v.yaw+(m.turned||0)}m.lift=0,s.c.place(m.x,m.y,m.z,m.yaw),s.c.scale(Oo.c,Oo.c,Oo.c);let u=q?q.plan.from-m.yaw:0,A=q&&q.eaten?.09*S.g.tug:0;s.c.bite(q?q.eaten:0,u),s.c.pose(1,A*Math.cos(u),0,-A*Math.sin(u))}function Zc(){let m=Nn.middle+Nn.wide*Math.sin(Y),v=q0(P0(-Math.cos(Y)/.55));l.forEach((u,A)=>{let b=A%2,H=A<2?0:1,P=H?1:-1,O=!!z&&z.from===P,$=O?J:0,X=q0(P0(($-uo)/.4)),a0=q0(P0(($-uo-.14)/(.86-uo))),c0=q0(P0(($-uo-.04)/.36)),b0=b===0?1:-1,[i0,e0,G0]=an(b0,P),_0=P*oo.middle+(i0-P*oo.middle)*a0,J0=Un.y+(e0-Un.y)*X+.08*Math.sin(Math.PI*P0(($-uo)/(1-uo))),E0=b0*(Un.z[H]+(Math.abs(G0)-Un.z[H])*c0),nt=-P*Math.PI/2,S0=nt+fe((b0>0?-P*m:Math.PI+P*m)-nt)*a0,yt=(Bc.clear+Bc.dip*v)*a0;u.place(n0+_0*j,_+J0*j,H0+E0*j,S0),u.scale(j,j,j),u.tilt(yt,0),O&&[oo.grip,oo.end].forEach((ht,bt)=>{Oe[b*6+bt*3]=n0+(_0+Math.sin(S0)*Math.cos(yt)*ht)*j,Oe[b*6+bt*3+1]=_+(J0-Math.sin(yt)*ht)*j,Oe[b*6+bt*3+2]=H0+(E0+Math.cos(S0)*Math.cos(yt)*ht)*j})})}function t1(m){let v=Z-p0,u=v<1.6?.07*Math.exp(-2.8*v)*Math.sin(v*9):0,A=t.still?0:1,b=A*(.015*Math.sin(m*1.3)+u*.4),H=A*(.006*Math.sin(m*.9+1)+.01*Math.cos(Y)*N+u*.6);i.place(n0,_,H0,0),i.scale(j,j,j),i.tilt(b,H),i.glow(o0==="boat"?t.dark?.16:.07:0),r.place(n0,_,H0,0),r.scale(j,j,j),r.tilt(b,H)}function o1(){let m=(Z-E.start)/u2;if(m>=0&&m<1){let v=.34*m;h.show(!0),h.place(E.x+Math.sin(E.heading)*v,A0-.035+1.08*m*(1-m),E.z+Math.cos(E.heading)*v,E.heading),h.tilt(-1.05+2.1*m,0),h.scale(1.3,1.3,1.3),h.angle(1,.45*Math.sin(Z*28));return}h.show(!1),E.splashed||(E.splashed=!0,vo(E.x+Math.sin(E.heading)*.34,E.z+Math.cos(E.heading)*.34,2.4,-.016))}function e1(){E.start=Z,E.x=Be(-1.4)+(L()-.5)*1.6,E.z=-2.3+L()*1.6,E.heading=L()*2*Math.PI,E.splashed=!1,vo(E.x,E.z,1.6,-.01),l0=Z+5+5*L()}function n1(){if(W&&Z-W.start<Ao.lasts){let m=Math.sin(Math.PI*((Z-W.start)/Ao.lasts));t.light(0,L0.f[0],1,.4,3,g.warm[0]*2.5*m,g.warm[1]*2.5*m,g.warm[2]*2.5*m),t.lightCount=1}else t.lightCount=0}function a1(m,v,u,A,b,H){let P=m[0]-u,O=m[1]-A,$=m[2]-b,X=P*v[0]+O*v[1]+$*v[2],a0=X*X-(P*P+O*O+$*$-H*H),c0=a0>=0?-X-Math.sqrt(a0):-1;return c0>0?c0:1/0}let s1={f:[[.25,.26],[.6,.26]],w:[[.22,.3]],g:[[.22,.32]],c:[[.07,.14]]},hs=0;function Vn(m,v){let u=1/0,A=null,b=(H,P,O,$,X)=>{let a0=a1(m,v,P,O,$,X);a0<u&&(u=a0,A=H,hs=(P-m[0])*v[0]+(O-m[1])*v[1]+($-m[2])*v[2])};for(let H=-1;H<=1;H++)b("boat",n0+H*Wn*.6,A0+.03,H0,.3);for(let H=0;H<vt.length;H++){let P=S[vt[H]];s1[vt[H]].forEach(([O,$])=>b(vt[H],P.x,P.y+P.lift+O,P.z,$))}return A}let He=new Float32Array(3);t.camera.subject=He,t.camera.look=(m,v,u)=>{if(!Vn(m,v))return!1;for(let A=0;A<3;A++)u[A]=m[A]+v[A]*hs;return!0};function us(m,v,u){if(v[1]>=-1e-4)return!1;let A=(A0-m[1])/v[1],b=m[0]+v[0]*A,H=m[2]+v[2]*A;return Math.abs(b)>kt||H<C0+.3||H>X0-.3||Gt(b,H)>A0-.01?!1:(u[0]=b,u[1]=H,!0)}function ms(){vt.forEach(m=>{U[m]=!1}),Rs(B).forEach(m=>{U[m.cargo||"f"]=!0}),U.boat=U.f}let ds=m=>!!m&&!z&&U[m];function ps(m){let v=st(B,"f")?-1:1,u=["w","g","c"].filter(b=>st(B,b)!==st(B,"f"));q={plan:Zs(v,Object.fromEntries(u.map(b=>[b,O0(b,v)])),Q0(v),on.bites.map(b=>b.map(H=>H*Oo.c)),{speed:kc,period:Pn,unit:j}),there:u,u:-m,told:!1,eaten:0,seen:0,state:B}}function Yn(){q.u=q.plan.end,q.seen=q.plan.told}function vs(){z&&z.rate>0&&(z.rate=G.length?Math.max(3,(z.end-z.u)/s2):1)}function r1(m,v,u,A){let b=G[G.length-1];if(m!==(b?b.next:B)){if(!z||v||A||u&&!b&&z.rate>0){G.length=0,Xn(m,v,u,A);return}u&&b&&!b.back?G.pop():G.push({next:m,back:u}),vs()}}function Xn(m,v,u,A){let b=B,H=vt.filter(X=>st(b,X)!==st(m,X)),P=st(u?m:b,"f")?1:-1,O=!A&&H.includes("f")&&H.length<=2&&H.every(X=>st(b,X)===st(b,"f")),$=u&&z&&z.rate>0?z:null;if(W=null,B=m,ms(),O&&!t.still&&u)z=$||{from:P,to:-P,...ss(P,H,!1)},z.u=$?z.u:z.end,z.rate=-Math.max(3,z.u/a2),z.splashed=z.landings.map(()=>!0),q=null;else{let X=O&&!t.still?ss(P,H,v):null;z=X&&{from:P,to:-P,...X,u:0,rate:1,splashed:X.landings.map(()=>!1)},q=null,We(B).length?(ps(z?z.rowStart+n2:0),t.still&&Yn()):!z&&!A&&m===ea&&!t.still&&(W={start:Z})}it=!0}function c1(){if(!t.caps.floatTargets)return null;let m=()=>dt(e,{width:Fo,height:ko,internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}),v=[m(),m()],u=v.map(A=>Ut(e,A));return u.some(A=>!A)?(e.bindFramebuffer(e.FRAMEBUFFER,null),null):(u.forEach(A=>{e.bindFramebuffer(e.FRAMEBUFFER,A),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT)}),e.bindFramebuffer(e.FRAMEBUFFER,null),{textures:v,framebuffers:u,current:0,program:t.link(ro,y2,{uState:9,uGround:8}),vao:e.createVertexArray()})}function l1(){let m=dt(e,{width:bc,height:Ec,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE}),v=Ut(e,m);return e.bindFramebuffer(e.FRAMEBUFFER,null),v?{texture:m,framebuffer:v,program:t.link(`${et}${Ge}${b2}`,`${et}${E2}`,{uWaves:4,uGround:8}),mesh:at(e,Xa(Fo-1,ko-1))}:null}function Qn(){e.activeTexture(e.TEXTURE8),e.bindTexture(e.TEXTURE_2D,f0.groundMap)}function xs(m){let v=h0.program.uniforms;e.useProgram(h0.program.program),e.viewport(0,0,Fo,ko),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.bindVertexArray(h0.vao),e.uniform2f(v.uTexel,1/Fo,1/ko),e.uniform1f(v.uFlow,9e-4),Qn();for(let u=m-1;u>=0;u--)f1(u*Ac),e.uniform4fv(v.uSource,M),e.activeTexture(e.TEXTURE9),e.bindTexture(e.TEXTURE_2D,h0.textures[h0.current]),e.bindFramebuffer(e.FRAMEBUFFER,h0.framebuffers[1-h0.current]),e.drawArrays(e.TRIANGLES,0,3),h0.current=1-h0.current,M.fill(0);e.activeTexture(e.TEXTURE9),e.bindTexture(e.TEXTURE_2D,null),Ms()}function Ms(){Qn(),j0&&i1(),a.draw(n0,A0,H0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.enable(e.DEPTH_TEST),e.enable(e.CULL_FACE)}function i1(){let m=j0.program.uniforms;e.bindFramebuffer(e.FRAMEBUFFER,j0.framebuffer),e.viewport(0,0,bc,Ec),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.useProgram(j0.program.program),gs(m),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),mt(e,j0.mesh),e.disable(e.BLEND)}function gs(m){e.uniform2f(m.uTexel,1/Fo,1/ko),e.uniform1f(m.uTime,t.still?0:Z),e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,h0?h0.textures[h0.current]:f0.flat)}function f1(m){if(N&&z&&z.rate>0){let v=Math.sign(z.to-z.from),u=Y-Ka*z.rate*m;if(vo(n0+v*Wn*.85,H0,3.2,-.006),vo(n0-v*Wn*.95,H0,2.2,.0022),Math.abs(Math.cos(u)+.6)<.055){let A=Nn.middle+Nn.wide*Math.sin(u);[1,-1].forEach(b=>{let[H,,P]=an(b,z.from);vo(n0+(H-z.from*oo.blade*Math.sin(A))*j,H0+(P+b*oo.blade*Math.cos(A))*j,1.5,-.005)})}}}function h1(m){let[v,u,A]=t.camera.eye,b=({least:P,most:O})=>O[1]<A0-Bn&&[A0-Bn,A0+Bn].every($=>u>$&&[P,O].every(([X])=>[P,O].every(([,,a0])=>[P,O].every(([,c0])=>{let b0=(u-$)/(u-c0),[i0,e0]=[v+(X-v)*b0,A+(a0-A)*b0];return Math.abs(i0)<kt&&e0>C0&&e0<X0})))),H=({middle:P,radius:O,axis:$,spread:X})=>{let a0=[v-P[0],2*A0-u-P[1],A-P[2]],c0=Math.hypot(...a0);return c0>O&&Math.acos((a0[0]*$[0]+a0[1]*$[1]+a0[2]*$[2])/c0)-X>Math.PI/2+Math.asin(O/c0)};return f0.ground.patches.filter(P=>t.sees(...P.middle,P.radius)&&!(m==="reflection"?H:b)(P))}function u1(m){let{program:{color:{program:v,uniforms:u}},mesh:A}=f0.ground,b=h1(m);e.useProgram(v),Wt.bind(u),e.uniform3fv(u.uSoil,g.soil),e.uniform3fv(u.uMud,g.mud),e.uniform3fv(u.uSand,g.sand),e.uniform3fv(u.uStone,g.stone),e.uniform4fv(u.uWorn,k);for(let H=0;H<b.length;){let{first:P}=b[H],O=P;for(;H<b.length&&b[H].first===O;)O+=b[H].count,H+=1;mt(e,A,0,O-P,P)}}function m1(){let m=f0.reeds.program.color;e.useProgram(m.program),e.uniform1f(m.uniforms.uTime,t.still?0:Z),e.uniform1f(m.uniforms.uWind,t.still?0:.25),e.uniform1f(m.uniforms.uLean,.2),e.uniform3fv(m.uniforms.uBase,g.reedBase),e.uniform3fv(m.uniforms.uTip,g.reedTip),e.uniform3fv(m.uniforms.uDry,g.reedDry),e.disable(e.CULL_FACE),mt(e,f0.reeds.mesh,Va),e.enable(e.CULL_FACE)}function d1(){let m=f0.water.program.color,v=m.uniforms;e.useProgram(m.program),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,j0?j0.texture:f0.even),e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,h0?h0.textures[h0.current]:f0.flat),x[1]=t.reflected?1:0,x[2]=j0?1:0,e.uniform4fv(v.uWater,x),e.uniform1f(v.uHasWaves,h0?1:0),e.uniform2f(v.uTexel,1/Fo,1/ko),e.uniform3fv(v.uScatter,g.scatter),e.uniform3fv(v.uAbsorb,g.absorb),e.uniform3fv(v.uFoam,g.foam),e.uniform3fv(v.uSand,g.sand),e.uniform3fv(v.uMud,g.mud),e.uniform3fv(v.uStone,g.stone),e.uniform3fv(v.uWeed,g.weed),e.uniform3fv(v.uFirst,t.camera.first),mt(e,f0.water.mesh)}function p1(){let m=f0.lily.program.color;e.useProgram(m.program),e.uniform1f(m.uniforms.uHasWaves,h0?1:0),e.uniform2f(m.uniforms.uTexel,1/Fo,1/ko),e.uniform1f(m.uniforms.uTime,t.still?0:Z),e.uniform3fv(m.uniforms.uPad,g.pad),e.uniform3fv(m.uniforms.uPetal,g.petal),e.uniform3fv(m.uniforms.uHeart,g.heart),e.disable(e.CULL_FACE),mt(e,f0.lily.mesh,Pc.length),e.enable(e.CULL_FACE)}function v1(){let m=f0.flies.program.color,v=t.dark;e.useProgram(m.program),e.uniform1f(m.uniforms.uTime,t.still?0:Z),e.uniform1f(m.uniforms.uSize,v?.035:.014),e.uniform1f(m.uniforms.uBlink,v&&!t.still?1:0),e.uniform4f(m.uniforms.uColor,v?2.2:1,v?2.6:.98,v?.7:.9,v?0:.7),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.depthMask(!1),e.disable(e.CULL_FACE),mt(e,f0.flies.mesh,Ya),e.enable(e.CULL_FACE),e.depthMask(!0),e.disable(e.BLEND)}return ft(),Tt(),ms(),We(B).length&&(ps(0),(t.still||o.lost)&&Yn(),q.told=!!o.lost),cs(),{gpu(){e.activeTexture(e.TEXTURE15);let m=dt(e,{width:T0+1,height:gt+1,internalFormat:e.RG16F,format:e.RG,type:e.FLOAT,data:w}),v=(u,A,b)=>({buffer:u,stride:A,attributes:b});f0={groundMap:m,ground:{mesh:at(e,n.ground),patches:n.ground.patches,program:t.program({vertex:x2,fragment:M2,samplers:{uGround:8,...Wt.samplers}})},reeds:{mesh:at(e,D2(),v(Ot(e,e.ARRAY_BUFFER,T),32,[{location:3,size:4,offset:0},{location:4,size:4,offset:16}])),program:t.program({vertex:g2,fragment:w2,samplers:{uGround:8}})},water:{mesh:at(e,Xa(80,200)),program:t.program({vertex:A2,fragment:F2,samplers:{uReflection:2,uCaustics:3,uWaves:4,uGround:8}})},lily:{mesh:at(e,cr(),v(Ot(e,e.ARRAY_BUFFER,F),20,[{location:3,size:4,offset:0},{location:4,size:1,offset:16}])),program:t.program({vertex:k2,fragment:z2,samplers:{uWaves:4,uGround:8}})},flies:{mesh:at(e,bs(),v(Ot(e,e.ARRAY_BUFFER,I),16,[{location:3,size:4,offset:0}])),program:t.program({vertex:T2,fragment:C2})},flat:dt(e,{width:1,height:1,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE,data:new Uint8Array(4)}),even:dt(e,{width:1,height:1,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE,data:new Uint8Array([32,0,0,255])})},h0=c1(),j0=l1(),a.gpu(),t.mist.gpu(),y.forEach(u=>u.gpu()),Wt.gpu(),R0=1,it=!0},theme:ft,message(m){switch(m.type){case"state":o&&m.turn<=o.turn||r1(m.state,m.quick,m.back,m.fresh);break;case"palette":D=m.palette||D,ft();break;default:}},hover(m,v){let u=m?Vn(m,v):null,A=ds(u)?u:null;A!==o0&&(o0=A,it=!0),m&&!u&&us(m,v,U0)&&Math.hypot(U0[0]-C.x,U0[1]-C.z)>.035&&(vo(U0[0],U0[1],1.6,-.0032),C.x=U0[0],C.z=U0[1])},tap(m,v){let u=Vn(m,v);ds(u)?t.send({type:"take",cargo:u==="f"||u==="boat"?null:u}):!u&&us(m,v,U0)&&vo(U0[0],U0[1],2.6,-.02)},motion(){if(t.still){if(z=null,W=null,E.start=-10,G.length){let{next:m}=G.pop();G.length=0,Xn(m,!1,!1,!0)}q&&Yn(),E.splashed=!0}it=!0},update(m){let v=!!(z||q&&!t.still||W&&Z-W.start<Ao.lasts);if(t.still||(Z+=m,z&&(z.u+=m*z.rate),q&&(q.u+=m)),q&&!q.told&&q.u>=q.plan.told&&(q.told=!0,t.send({type:"lost",state:q.state})),W&&Z-W.start>=Ao.lasts&&(W=null),!t.still&&Z>l0&&e1(),cs(),d.clear(t.still?0:m),x[0]=Z,t.mist.drift.set(t.still?[0,0,0]:[.011*Z,.002*Z,.006*Z]),f0&&h0&&!t.still){v0=Math.min(15,v0+m/Ac);let A=Math.floor(v0);v0-=A,A&&xs(A)}else f0&&R0&&(h0?xs(1):Ms());R0=0,(v||it)&&t.shadowsMoved(!d.settled());let u=it;return it=!1,!t.still||v||u},settled(){p.forEach(m=>m.draw("shadow")),d.draw("shadow")},draw(m){if(!f0)return;let v=m==="color";Qn(),s.w.draw(m),s.g.draw(m),s.c.draw(m),c.draw(m),i.draw(m),l.forEach(u=>u.draw(m)),h.draw(m),m!=="shadow"&&(v&&r.draw(m),p.forEach(u=>u.draw(m)),d.draw(m),Wt.draw(m),m1(),v&&(d1(),p1()),e.depthFunc(e.LESS),u1(m),e.depthFunc(e.LEQUAL),v&&t.mist.behind(),v1())},resize(){it=!0}}}export{c5 as camera,L2 as default,l5 as load};
