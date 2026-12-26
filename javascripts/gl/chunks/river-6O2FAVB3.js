import{a as ps,b as it,c as Ao,d as Ht,e as Rt,f as vs,g as Fo}from"./chunk-IXMTCNGW.js";import{a as at,b as Ge,c as ms,f as Eo,i as ds}from"./chunk-XE5QT5G3.js";import{a as Go}from"./chunk-MQ6QIYLF.js";import{C as us,j as jt,k as He,o as Ct,p as Ut,q as Bt,r as hs,s as nt,t as lt,u as mt,w as Vt,x as $n,y as Ho}from"./chunk-SMGDX6LF.js";var xs="models/cabbage-8014aeaf.bin";var gs="models/farmer-dc055571.bin";var Ms="models/goat-e5b5f330.bin";var ws="models/wolf-424bf5c3.bin";var K0=["f","w","g","c"],ys={f:"farmer",w:"wolf",g:"goat",c:"cabbage"},jn={f:8,w:4,g:2,c:1};var Vn=15,st=(t,e)=>t&jn[e]?1:0;function Yn(t){let e=st(t,"f");return[["w","g"],["g","c"]].filter(([n,o])=>st(t,n)!==e&&st(t,o)!==e)}function bs(t){return Yn(t).map(([e,n])=>`the ${ys[e]} eats the ${ys[n]}`).join(" and ")||null}function Es(t){if(bs(t))return[];let e=st(t,"f");return[null,"w","g","c"].filter(n=>n===null||st(t,n)===e).map(n=>{let o=t^jn.f^(n?jn[n]:0);return{cargo:n,next:o,problem:bs(o)}})}var G0=(t,e=0,n=1)=>Math.min(n,Math.max(e,t)),Dt=t=>t*t*(3-2*t),pe=(t,e,n)=>t+(e-t)*n,me=(t,e,n,o,s)=>e+(o-e)*Dt(t)+t*(1-t)*((1-t)*n-t*s),Wo=([t,e],n)=>[t*Math.cos(n)-e*Math.sin(n),t*Math.sin(n)+e*Math.cos(n)],Ko=([t,e])=>Math.atan2(-e,-t),Xn=(t,e)=>[t[0]+e[0],t[1]+e[1]],fo=(t,e)=>[t[0]-e[0],t[1]-e[1]],As=(t,e)=>[t[0]*e,t[1]*e],de=t=>Math.hypot(t[0],t[1]);function Qn(t,{fore:e,hind:n}){let o=Object.fromEntries(t.map(([c,,r])=>[c,r])),s=(c,r,{sole:[i,a],...f})=>({bones:c,after:r,front:c.length===2,aside:o[c[c.length-1]][0],joints:c.map(l=>o[l].slice(1)),heel:[0,i],toe:[0,a],sole:[0,(i+a)/2],...f});return{middle:o[1].slice(1),legs:[s([5,6],.25,e),s([7,8],.75,e),s([9,10,13],0,n),s([11,12,14],.5,n)]}}function Fs(t,{middle:e},{height:n,ahead:o=0,pitch:s},[c,r,i=0],a,f,l=0){let{joints:u,front:d}=t,v=Xn([e[0]+n,e[1]+o],Wo(fo(u[0],e),s)),x=d?G0(.16*(r-o-t.sole[1]),-.05,.05):0,w=[v[0],v[1]+x],A=t.flat*a+f,k=A>a?t.toe:t.heel,z=k[1]-t.sole[1],B=Xn([w[0]-Math.hypot(w[0]-c,i)-Math.tan(a)*z,r+z],Wo(fo(u[u.length-1],k),A)),C=fo(B,w),O=de(C),T=Math.atan2(i,w[0]-c);if(d){let W=fo(u[1],u[0]),r0=pe(de(W)-O,.055,l),S=Ko(C)-Ko(W);return[S-s,A-S,...Wo(Xn(As(C,-r0/O),[0,x]),-s),T]}let[q,N]=[fo(u[1],u[0]),fo(u[2],u[1])],[F,b]=[de(q),de(N)],[y,E]=[.9*(F+b),.07*(F+b)],P=O<y?Math.max(O,Math.abs(F-b)+.02):y+E*(1-Math.exp((y-O)/E)),_=Ko(C),j=_-Math.acos((F*F+P*P-b*b)/(2*F*P)),K=Ko(fo(Wo([-P,0],_),Wo([-F,0],j))),[I,V]=[j-Ko(q),K-Ko(N)];return[I-s,V-I,A-V,...Wo(As(C,Math.max(0,O-P)/O),-s),T]}function ks({legs:t},e,n){let[o,s]=[t[0].sole[1],t[2].sole[1]];return{height:e+(n-e)*o/(o-s),ahead:0,pitch:Math.atan2(n-e,o-s)}}function zs({legs:t},e,n){let[o,s]=[t[0],t[2]].map(i=>n*(-.014+.007*Math.cos(4*Math.PI*(e-i.after-.3)))),[c,r]=[t[0].joints[0][1],t[2].joints[0][1]];return{height:pe(s,o,-r/(c-r)),pitch:Math.atan2(s-o,c-r)}}function $c(t){let e=[],n=r=>t[G0(r,0,t.length-1)];for(let r=0;r<t.length-1;r++){let[i,a,f,l]=[n(r-1),n(r),n(r+1),n(r+2)];for(let u=0;u<16;u++){let d=u/16;e.push([0,1].map(v=>.5*(2*a[v]+(f[v]-i[v])*d+(2*i[v]-5*a[v]+4*f[v]-l[v])*d*d+(3*a[v]-i[v]-3*f[v]+l[v])*d*d*d)))}}e.push(n(t.length-1));let o=[0];for(let r=1;r<e.length;r++)o.push(o[r-1]+de(fo(e[r],e[r-1])));let s=o[o.length-1],c=r=>{let i=1;for(;i<o.length-1&&o[i]<r;)i+=1;let a=G0((r-o[i-1])/Math.max(1e-6,o[i]-o[i-1]));return[0,1].map(f=>pe(e[i-1][f],e[i][f],a))};return{length:s,at(r){let[i,a]=c(r),[f,l]=c(Math.max(0,r-.07)),[u,d]=c(Math.min(s,r+.07));return[i,a,Math.atan2(u-f,d-l)]}}}var We=t=>t-2*Math.PI*Math.round(t/(2*Math.PI)),jc=1.1,Vc=.6;function Ke(t,{speed:e,from:n,to:o}){let{length:s,at:c}=$c(t),[r,i]=[Math.abs(We(c(0)[2]-n)),Math.abs(We(o-c(s)[2]))].map(u=>Math.max(Vc,u/jc)),a=Math.max(r+i,s/e+(r+i)/2),f=s/(a-(r+i)/2),l=u=>u*u*u*(1-u/2);return{lasts:a,at(u){let d=G0(u,0,a),v=a-d,[x,w]=[G0(d/r),G0(v/i)],A=f*(r*l(x)+Math.max(0,Math.min(d,a-i)-r)+i*(.5-l(w))),[k,z,B]=c(A),C=n+We(B-n)*Dt(x);return{x:k,z,yaw:C+We(o-C)*Dt(1-w),walk:f/e*Math.min(Dt(x),Dt(w))}}}}var Je=.33,$e=(t,e,n)=>((1.17-(e-t)/n)%1+1)%1;function Ts({legs:t},e,{begin:n,end:o,period:s,first:c,at:r,unit:i}){return t.map(a=>{let f=n+(a.after-c)*s,l=Math.floor((e-f)/s),u=z=>f+(z+.6)*s,d=z=>{let B=f+(z+.3)*s,C=r(u(z-1)<n-.5*(1-.6)*s?n:G0(B,n,o)),[O,T]=[Math.cos(C.yaw),Math.sin(C.yaw)],q=a.sole[1]+a.under*C.walk;return[C.x+(O*a.aside+T*q)*i,C.z+(-T*a.aside+O*q)*i]},v=d(l),x=Math.max(u(l),n);if(e<=x)return{x:v[0],z:v[1],air:0,step:0};let w=d(l+1),A=G0((e-x)/(f+(l+1)*s-x)),k=Dt(A);return{x:pe(v[0],w[0],k),z:pe(v[1],w[1],k),air:A,step:Math.hypot(w[0]-v[0],w[1]-v[1])/i}})}function Cs(t,e,n,o,s){return t.legs.map((c,r)=>{let[i,a,f,l,u]=s[r],d=a-(e.ahead||0)-c.sole[1]-c.under*o,v=Math.min(1,u/.45),x=(d>0?-.1*Dt(G0(d/.25)):c.push*Dt(G0((-d-.05)/.23)))+c.fold*v*Math.sin(Math.PI*l**.72)**2;return Fs(c,t,e,[i+.05*v*Math.sin(Math.PI*l**.85)**2,a,f],n,x,v*Dt(G0(Math.min(l,1-l)/.3)))})}function Zn(t,e,n,o){let s=0;for(;s<t.length-2&&e>t[s+1][0];)s+=1;let c=(l,u)=>l===0?n[u]:l===t.length-1?o[u]:(t[l+1][u+1]-t[l-1][u+1])/(t[l+1][0]-t[l-1][0]),[r,i]=[t[s],t[s+1]],a=i[0]-r[0],f=G0((e-r[0])/a);return r.slice(1).map((l,u)=>me(f,l,c(s,u)*a,i[u+1],c(s+1,u)*a))}var Jo={in:{times:[.148,.2,.535,.195],turned:[-.327,-.618,-.039],low:-.055,high:.082,met:.002,settles:.9,early:.14,late:.046,lean:.074,tucked:[[.22,-.416,2.147],[.774,-.832,1.062]],trailed:[[.241,.708,.579,-.449],[.724,-.846,.944,-1.016]]},over:{times:[.12,.15,.344,.197],turned:[-.219,-.648,.055],low:-.05,high:.075,met:.004,settles:.905,early:.008,late:.073,lean:.01,tucked:[[.276,.102,1.841],[.7,-.929,1.124]],trailed:[[.304,.49,.646,-.537],[.693,-.563,.989,-1.081]]},out:{times:[.129,.157,.441,.208],turned:[-.363,-.9,.096],low:-.069,high:.125,met:-.006,settles:.807,early:.09,late:.08,lean:-.235,tucked:[[.214,-.423,2.2],[.722,-1.175,.978]],trailed:[[.241,.393,1.062,-.628],[.764,-.636,1.282,-1.067]]},joy:{times:[.178,.157,.28,.17],turned:[-.162,-.385,.068],low:-.036,high:.02,met:.001,settles:.892,early:.001,late:.043,lean:.002,tucked:[[.351,-.398,1.012],[.697,-.403,.708]],trailed:[[.394,.304,.398,-.337],[.695,-.012,.596,-.604]]}},ta=({times:t})=>t.reduce((e,n)=>e+n);function oa(t,e,{far:n,from:o,to:s,body:c}){let{times:[r,i,a,f],turned:l,low:u,high:d,met:v,settles:x,early:w,late:A,tucked:k,trailed:z}=e,[B,C]=[o.stance,s.stance],O=r+i,T=O+a,q=.05*Math.min(1,n),N=(n+q)/(i/2+a+f/3),F=C.height+v,b=(F-B.height-d)/a+9.8*a/2,y=(l[2]+C.pitch-l[1])/a,E=V=>{if(V<r){let H=Dt(G0(V/r));return{ahead:-q*H,height:B.height+u*H,pitch:B.pitch+(l[0]-B.pitch)*H}}if(V<O){let H=(V-r)/i;return{ahead:-q+N*i*H*H/2,height:me(H,B.height+u,0,B.height+d,b*i),pitch:me(H,l[0],0,l[1],y*i)}}if(V<T){let H=V-O;return{ahead:N*i/2-q+N*H,height:B.height+d+b*H-9.8*H*H/2,pitch:l[1]+y*H}}let W=G0((V-T)/f),[r0,S]=[x*f,G0(W/x)];return{ahead:n-N*f/3*(1-W)**3,height:me(S,F,(b-9.8*a)*r0,C.height,0),pitch:me(S,l[2]+C.pitch,y*r0,C.pitch,0)}},P=(V,W,r0,S)=>{let H=E(r0),[J,X,u0=0]=(S?s:o).feet[W],l0=V.front?S?0:.3*Dt(G0((r0-r+w+.1)/.1)):S?e.lean*(1-Dt(G0((r0-T-A)/(f-A)))):r0<r?-.12*Dt(G0(r0/r)):-.12+.92*G0((r0-r)/i)**1.6;return Fs(V,c,H,[J,X+(S?n:0),u0],(S?C:B).pitch,l0)},_=c.legs.map((V,W)=>{let r0=W%2?V.front?.02:.016:0,[S,H]=V.front?[r-w+r0,T+.03+r0]:[O-.012+r0,T+A+r0];if(t<=S||t>=H)return P(V,W,t,t>=H);let J=H-S,X=.004,[u0,l0]=[P(V,W,S,!1),P(V,W,H,!0)],[m0,i0]=[P(V,W,S-X,!1),P(V,W,H+X,!0)],n0=5;return Zn([[0,...u0],...(V.front?k:z).map(k0=>[...k0,0,0,0]),[1,...l0]],(t-S)/J,u0.map((k0,O0)=>G0((k0-m0[O0])/X*J,-n0,n0)),l0.map((k0,O0)=>G0((i0[O0]-k0)/X*J,-n0,n0)))}),{ahead:j,height:K,pitch:I}=E(t);return{gone:j,height:K,pitch:I,legs:_,push:Math.sin(Math.PI*G0((t-r)/(i+.6*a))),reach:Math.sin(Math.PI*G0((t-O-.5*a)/(.5*a+f)))}}var Q0=(t,e=0,n=1)=>Math.min(n,Math.max(e,t)),bt=t=>t*t*(3-2*t),Zt=(t,e,n)=>t+(e-t)*n,ve=t=>t-2*Math.PI*Math.round(t/(2*Math.PI)),Ds=(t,e,n,o,s)=>e+(o-e)*bt(t)+t*(1-t)*((1-t)*n-t*s),Yc=(t,e,n)=>Math.min(t,e)-(n>0?Math.max(0,n-Math.abs(t-e))**2/(4*n):0),Pt={heel:-.08,ball:.105,toe:.185},Is=.09,na=.1,Ss=.092,Xc=.8303,aa=[.002,.002],$o={on:.66,over:.56,first:.6},Qc=1,xe={on:.42,over:.56,round:.35},Zc=.78,t1=.3,o1=.62,e1=.26,n1=.042,a1=.017,s1=.032,je=.05,r1=.07,c1=9,Ve=.02,Ls=.16,l1=.06;function Rs(t,e,n,o,s){let c=[0,.3333333333333333,.6666666666666666,1].map(i=>{let a=Zt(Pt.heel,Pt.toe,i);return[a,o(t+Math.sin(n)*a*s,e+Math.cos(n)*a*s)/s]}),r=Math.atan2(c[0][1]-c[3][1],Pt.toe-Pt.heel);return{x:t,z:e,yaw:n,y:Math.max(...c.map(([i,a])=>a+Math.tan(r)*i)),slope:r}}function jo(t){let e=t>0?Zt(Pt.ball,Pt.toe,bt(Q0(t/.3))):Pt.heel,[n,o]=[Math.cos(t),Math.sin(t)];return{up:Is*n+e*o,ahead:e+Is*o-e*n}}function Ye({x:t,z:e,yaw:n,y:o,slope:s},c,r){let{up:i,ahead:a}=jo(c),f=(i*Math.sin(s)+a*Math.cos(s))*r;return{x:t+Math.sin(n)*f,z:e+Math.cos(n)*f,y:o+i*Math.cos(s)-a*Math.sin(s),yaw:n,pitch:s+c}}function Ps(t,{x:e,z:n,yaw:o},s,c,r){let[i,a]=t.map((f,l)=>{let u=l?-Ss:Ss,d=f.x-e-Math.cos(o)*u*s,v=f.z-n+Math.sin(o)*u*s;return f.y+Math.sqrt(Math.max(.01,(Xc-c)**2-(d*d+v*v)/(s*s)))});return Yc(i,a,r)}function ra(t,e,n,o=0){let s=[na,-na].map(c=>Ye(Rs(t.x+Math.cos(t.yaw)*c*n,t.z-Math.sin(t.yaw)*c*n,t.yaw,e,n),o,n));return{feet:s,hips:Ps(s,t,n,aa[0],0)}}function i1(t,e,n,o){let[s,c]=[e,n].map(l=>Math.abs(l)>.05?Math.ceil(Math.abs(l)/Qc):0),r=[],i=(l,u,d,v=null)=>r.push({at:l,a:u,b:d,over:v,takes:v?xe.over:xe.round}),a=o.map(l=>({hurdle:l,near:l.at-l.wide-Pt.toe-.02,beyond:l.at+l.wide-Pt.heel+.02})),f=a.length?Math.min(0,a[0].near):0;for(let l=1;l<s;l++)i(f,l/s,0);if(t>.05&&t<.6&&c>1&&!o.length){for(let l=1;l<=c;l++)i(Math.min(t,t*l/2),1,l/c);return i(t,1,1),r}if(t>.05){let l=o.length?$o.over:$o.on,u=t/(Math.max(1,Math.ceil(t/l+1-$o.first))-1+$o.first),d=f;for(;t-d>.02;){let v=a.find(({beyond:A})=>A-d>.02),x=o.length?d+$o.over:d+u*(d===f?$o.first:1),w=v&&d>v.near-.02;d=Math.min(t,w?Math.max(v.beyond,Math.min(x,t)):v?Math.min(x,v.near):x),i(d,1,0,w?v.hurdle:null),r[r.length-1].takes=w?xe.over:xe.on}}else i(0,1,0);if(c){r[r.length-1].b=1/c;for(let l=2;l<=c;l++)i(t,1,l/c)}return i(t,1,1),r.forEach((l,u)=>{let d=u<2?0:r[u-2].at,v=a.find(({hurdle:x})=>d<x.at&&l.at>x.at);v&&(l.over=v.hurdle,l.takes=xe.over)}),r}function _s({from:t,to:e,faces:[n,o],unit:s,floor:c,hurdles:r=[]}){let i=Math.hypot(e[0]-t[0],e[1]-t[1])/s,a=i>.05?Math.atan2(e[0]-t[0],e[1]-t[1]):o,[f,l]=i>.05?[ve(a-n),ve(o-a)]:[ve(o-n),0],u=r.filter(({x:S})=>(S-t[0])*(S-e[0])<0).map(({x:S,...H})=>({...H,at:Math.abs(S-t[0])/s})),d=i1(i,f,l,u.sort((S,H)=>S.at-H.at)),v=d.length,x=(Math.abs(f)>.3?f:l)<0?1:0,w=[],A=[];d.reduce((S,{takes:H},J)=>(w[J]=S,A[J]=S+H*Zc,S+H),Ls);let k=[{at:0,a:0,b:0},{at:0,a:0,b:0},...d],z=k.map(({at:S},H)=>H<2?0:Q0(Math.abs(S-k[H-1].at)/.6)),B=({a:S,b:H})=>n+f*S+l*H,C=k.map((S,H)=>{let J=B(S),X=((H+x)%2?-1:1)*(na-(H>v-1?0:.028*z[H]))*s;return Rs(t[0]+Math.sin(a)*S.at*s+Math.cos(J)*X,t[1]+Math.cos(a)*S.at*s-Math.sin(J)*X,J,c,s)}),O=S=>[(k[S].at+k[S+1].at)/2,(B(k[S])+B(k[S+1]))/2],T=[[Ls/2,...O(0)],...d.map((S,H)=>[A[H],...O(H+1)])],q=A[v-1]+l1,N=S=>{let[H,J]=Zn(T,Q0(S,T[0][0],A[v-1]),[0,0],[0,0]),X=d.findIndex((u0,l0)=>S<A[l0]);return{x:t[0]+Math.sin(a)*H*s,z:t[1]+Math.cos(a)*H*s,yaw:J,walk:S<=0||X<0?0:Zt(X?Math.max(z[X+1],z[X+2]):0,X<v-1?Math.max(z[X+2],z[X+3]):0,bt(Q0((S-(X?A[X-1]:0))/(A[X]-(X?A[X-1]:0)))))}},F=S=>.2+(o1-.2)*z[S+1],b=S=>Math.min(e1,w[S]),y=S=>t1*z[S+2],E=(S,H)=>{let J=S<2?1/0:H-A[S-2],X=S<v?Q0(1-(w[S]-H)/b(S)):0;return Ye(C[S],(S<2?0:-y(S-2)*(1-bt(Q0(J/.12))))+(S<v?F(S)*X*X:0),s)},P=S=>bt(Q0(S/.36))*bt(Q0((1-S)/.36)),_=(S,H,J)=>{let X=A[S]-w[S],[u0,l0,{over:m0}]=[F(S),-y(S),d[S]],[i0,n0]=[Ye(C[S],u0,s),Ye(C[S+2],l0,s)],k0=Math.hypot(n0.x-i0.x,n0.z-i0.z)/s,O0=(jo(u0).ahead-jo(u0*(1-.02/b(S))**2).ahead)/.02*X,gt=m0?bt(Q0((H-.1)/.8)):Ds(H,0,Math.min(1,O0/Math.max(.05,k0)),1,0),L0=Ds(H,u0,Math.min(1.6,2*u0*X/b(S)),l0,0)-(m0?.35*Math.sin(Math.PI*H)**2:0),A0=Zt(C[S].slope,C[S+2].slope,bt(H)),[Z0,et,tt]=[Zt(i0.x,n0.x,gt),Zt(i0.z,n0.z,gt),i0.yaw+ve(n0.yaw-i0.yaw)*bt(H)],ot=Zt(i0.y,n0.y,gt)-Zt(jo(u0).up,jo(l0).up,gt),ct=n1*Math.sin(Math.PI*H)**2+(m0?(m0.high+.045)*bt(Q0(H/.4))*bt(Q0((1-H)/.38)):0);return{x:Z0,z:et,y:ot+J*P(H)+jo(L0).up+ct,yaw:tt,pitch:A0+L0,sunk:Math.max(...[Pt.heel,0,Pt.ball,Pt.toe].map(v0=>c(Z0+Math.sin(tt)*v0*s,et+Math.cos(tt)*v0*s)/s+Math.tan(A0)*v0))-ot}},j=d.map((S,H)=>Array.from({length:17},(J,X)=>.1+.05*X).reduce((J,X)=>Math.max(J,_(H,X,0).sunk/P(X)),0)),K=(S,H)=>{let J=(S+x)%2-2;for(;J+2<v&&w[J+2]<=H;)J+=2;return J<0||H>=A[J]?E(J+2,H):_(J,(H-w[J])/(A[J]-w[J]),j[J])},I=Array.from({length:Math.ceil(q/Ve)+1},(S,H)=>{let J=Math.min(q,H*Ve),X=bt(Q0(J/.2))*bt(Q0((q-J)/.2));return Ps([K(0,J),K(1,J)],N(J),s,aa[0]+aa[1]*X,.03*X)}),V=I.map((S,H)=>I.reduce((J,X,u0)=>Math.min(J,X+c1/2*((H-u0)*Ve)**2),1/0)),W=V.map((S,H)=>{let J=Math.min(4,H,V.length-1-H),[X,u0]=[0,0];for(let l0=-J;l0<=J;l0++){let m0=J+1-Math.abs(l0);X+=m0*V[H+l0],u0+=m0}return X/u0}),r0=S=>{let H=Q0(S/Ve,0,W.length-1),J=Math.min(W.length-2,Math.floor(H));return Zt(W[J],W[J+1],H-J)};return{lasts:q,at(S){let H=N(S),J=[K(0,S),K(1,S)],X=i0=>i0<v-1?w[i0+1]:q+je,u0=w.findIndex((i0,n0)=>S>=i0-je&&S<X(n0)-je),l0=u0<0?0:((u0+x)%2?1:-1)*Math.sin(Math.PI*Q0((S-w[u0]+je)/(X(u0)-w[u0])))*(.35+.65*H.walk),m0=((J[0].x-J[1].x)*Math.sin(H.yaw)+(J[0].z-J[1].z)*Math.cos(H.yaw))/s;return{...H,feet:J,hips:r0(S),lead:ve(N(S+.24).yaw-H.yaw)*bt(Q0(S/.24)),sway:a1*l0,list:s1*l0,twist:-r1*Q0(m0/.6,-1,1),swing:m0}}}}var sa=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],f1=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],To=(t,e)=>t.map(n=>n*e),h1=(t,e)=>t.map((n,o)=>n+e[o]),ko=(t,e)=>t.map((n,o)=>n-e[o]),zo=t=>To(t,1/(Math.hypot(...t)||1)),ea=(t,e)=>Array.from({length:9},(n,o)=>t[o/3|0]*e[o%3]+t[(o/3|0)+3]*e[o%3+3]+t[(o/3|0)+6]*e[o%3+6]),Bs=(t,e,n,o)=>{let[s,c]=[sa(t,e),sa(n,o)];return Array.from({length:9},(r,i)=>n[i/3|0]*t[i%3]+o[i/3|0]*e[i%3]+c[i/3|0]*s[i%3])};function qs(t,e,n,o,{at:s,yaw:c,pitch:r,knee:i}){let a=t.bone(e),f=[a[0],a[1],a[2],a[4],a[5],a[6],a[8],a[9],a[10]],l=V=>[0,1,2].map(W=>f[W]*V[0]+f[W+3]*V[1]+f[W+6]*V[2]),u=ko(l(ko(s,[a[3],a[7],a[11]])),o[0]),[d,v]=[ko(o[1],o[0]),ko(o[2],o[1])],[x,w]=[Math.hypot(...d),Math.hypot(...v)],A=Q0(Math.hypot(...u),Math.abs(x-w)+.02,x+w-1e-4),k=zo(u),z=l([Math.sin(i),0,Math.cos(i)]),B=zo(ko(z,To(k,f1(z,k)))),C=Math.acos(Q0((x*x+A*A-w*w)/(2*x*A),-1,1)),O=h1(To(k,Math.cos(C)),To(B,Math.sin(C))),T=zo(ko(To(k,A),To(O,x))),q=zo(sa(B,k)),N=V=>zo(ko([1,0,0],To(V,V[0]))),[F,b]=[zo(d),zo(v)],[y,E]=[Bs(F,N(F),O,q),Bs(b,N(b),T,q)],[P,_,j,K]=[Math.cos(r),Math.sin(r),Math.cos(c),Math.sin(c)],I=ea(f,[j,K*_,K*P,0,P,-_,-K,j*_,j*P]);t.orient(n[0],y),t.orient(n[1],ea(y,E)),t.orient(n[2],ea(E,I))}var Us=t=>Math.min(1,Math.max(0,t)),u1=t=>t*t*(3-2*t),$0=(t,e,n)=>u1(Us((n-t)/(e-t))),Co=(t,e,n,o)=>o<e?$0(t,e,o):1-$0(e,n,o),ho=7,ge=.72,Xe=3,Os=.85,m1=[[1.83,1.05],[1.68,.79],[1.665,.56],[1.785,.425]],d1=[[1.77,-.03],[1.68,.38],[1.69,.77]],p1=[[1.86,-.2],[1.915,.005]],ca=.55,Ns=.09,v1=.16;function la([t,e],n,o,s,c,{speed:r,period:i,unit:a}){let f=o[o.length-1],l=Math.atan2(s[0]-f[0],s[1]-f[1]),u=Ke([[t,e],...o],{speed:r,from:n,to:l}),d=c+u.lasts;return{end:d+Je*i,yaw:l,at:f,roam:{begin:c,end:1/0,period:i,first:$e(c,d,i),at:v=>u.at(v-c),unit:a},walk:(v,x)=>Object.assign(x,u.at(v-c))}}function Hs(t,e,n,o,{speed:s,period:c,unit:r}){let i=T=>T.map(([q,N])=>[t*q,N]),a=!!e.w,l=!!e.c?la(e.g,n,i(m1),e.c,.45,{speed:s.g,period:c.g,unit:r}):null,u=l?l.end+.4:0,d=l?Math.hypot(e.c[0]-l.at[0],e.c[1]-l.at[1]):0,v=l?[l.at[0]+Math.sin(l.yaw)*.14,l.at[1]+Math.cos(l.yaw)*.14]:[e.g[0]+Math.sin(n)*.17,e.g[1]+Math.cos(n)*.17],x=null,w=1/0;if(a){let T=i(l?p1:d1),q={speed:s.w*Os,period:c.w/Os,unit:r},N=la(e.w,n,T,v,0,q);x=la(e.w,n,T,v,Math.max(.55,u+Xe*ge-N.end-.2),q),w=x.end+.12}let A=l?{yaw:l.yaw,at:l.at}:{yaw:n,at:e.g},k=w+.3,z=k+.72,B=a&&(x.at[0]-A.at[0])*Math.cos(A.yaw)-(x.at[1]-A.at[1])*Math.sin(A.yaw)>0?1:-1,C=u+(a?Xe:ho)*ge,O={w(T,q){x.walk(T,q);let N=Co(w-.16,w+.12,w+.85,T);q.prowl=$0(x.end-2.2,x.end-1.2,T)*(1-$0(w+.5,w+1.2,T)),q.lunge=N,q.jaws=Co(w-.22,w-.02,w+.1,T)*.6-$0(w,w+.1,T)*(1-$0(w+.5,w+.8,T))*.12,q.shake=$0(w+.1,w+.2,T)*(1-$0(w+.45,w+.6,T)),q.sniff=Co(z+.35,z+.9,z+2.4,T),q.ahead=(.09*N-.05*$0(w+.5,w+1.1,T))/r,q.notice=$0(0,.4,T)*(1-$0(x.end-2.4,x.end-1.6,T))},g(T,q){if(l){l.walk(T,q);let P=Math.min((a?Xe:ho)-1e-6,Math.max(0,(T-u)/ge)),_=P%1,j=T>u&&T<C?1:0,[K,I]=[o[Math.max(0,Math.floor(P)-1)],o[Math.floor(P)]],V=$0(0,.18,_),W=1-j*V*(1-$0(.3,.5,_));q.graze=$0(l.end-.15,u,T)*(1-$0(C,C+.6,T)),q.low=(P/ho)**.8,q.aim=-(K[0]+(I[0]-K[0])*V),q.reach=d-(K[2]+(I[2]-K[2])*V)-.022*W,q.height=K[1]+(I[1]-K[1])*V+.02*W,q.gape=j*Co(0,.17,.3,_),q.tug=j*Co(.26,.42,.66,_),q.chew=Math.max(j*$0(.5,.62,_),$0(C,C+.4,T))*(1-$0(w-.1,w,T)),q.ahead=.035*q.low*q.graze/r}if(!a)return;let N=Us((T-k)/(z-k)),F=Math.max(0,T-z),b=T>z?.09*Math.exp(-7*F)*Math.abs(Math.sin(14*F)):0,y=Math.min(1.53,Math.PI/2*N**2.3)-b;q.startle=Co(w-.55,w-.2,k+.3,T),q.away=B,q.graze*=1-$0(w-.5,w-.15,T),q.buckle=Co(w,w+.25,z,T),q.fall=B*Math.max(0,y),q.slump=$0(z-.1,z+.45,T);let E=Ns*(1-Math.cos(y))+ca*Math.sin(y)*(1-.12*N);q.aside=-B*E,q.sunk=Math.max(ca*Math.cos(y)+Ns*Math.sin(y),v1)-ca},c(){}};return{end:a?z+2.6:C+.8,told:a?z+.25:u+2.2*ge,pose:(T,q,N)=>O[T](q,N),roams:{w:x&&x.roam,g:l&&l.roam},eaten(T){if(!l||T<=u)return 0;let q=Math.min(a?Xe:ho,(T-u)/ge),N=Math.floor(q);return N+(q>N?$0(.2,.32,q-N):0)},from:l?Math.atan2(l.at[0]-e.c[0],l.at[1]-e.c[1]):0}}var ia=(t,e)=>e.map(n=>Math.max(t,((t*(2.0404*n-.3324)-4.7951*n+.6417)*t+2.7552*n+.6903)*t));function Qe(t,e,n){let o=Math.imul(t,374761393)+Math.imul(e,668265263)+Math.imul(n,1274126177);return o=Math.imul(o^o>>>13,1274126177),((o^o>>>16)>>>0)/4294967296}function T0(t,e,n){let o=Math.floor(t),s=Math.floor(e),c=Math.floor(n),r=t-o,i=e-s,a=n-c,f=r*r*(3-2*r),l=i*i*(3-2*i),u=a*a*(3-2*a),d=(x,w,A)=>x+(w-x)*A,v=x=>d(d(Qe(o,s,x),Qe(o+1,s,x),f),d(Qe(o,s+1,x),Qe(o+1,s+1,x),f),l);return d(v(c),v(c+1),u)*2-1}function fa(t){let e=t.reduce((r,i)=>r+i.positions.length/3,0),n=new(e>65535?Uint32Array:Uint16Array)(t.reduce((r,i)=>r+i.indices.length,0)),o=(r,i,a)=>{if(!t.some(u=>u[r]))return null;let f=new Float32Array(e*i).fill(a),l=0;return t.forEach(u=>{u[r]&&f.set(u[r],l*i),l+=u.positions.length/3}),f},s=0,c=0;return t.forEach(r=>{for(let i=0;i<r.indices.length;i++)n[c+i]=r.indices[i]+s;s+=r.positions.length/3,c+=r.indices.length}),{positions:o("positions",3,0),normals:o("normals",3,0),indices:n,extra:o("extra",t[0].extra.length/(t[0].positions.length/3),0),skin:o("skin",4,1),flow:o("flow",3,0),open:o("open",1,1),dense:o("dense",1,0)}}var ua=.4,Me=.02,rt=1024,x1=[[-.01,1,1.5,.14,.0034],[-.002,.6,1.2,.19,.0046],[.008,.32,.98,.23,.0056],[.034,.18,.8,.255,.0056],[.084,.26,.7,.225,.0048],[.142,.36,.64,.17,.0039],[.2,.42,.6,.115,.0031],[.252,.44,.56,.07,.0024]],Gs=.0025,ha=160;function g1(t){let e=Go(t),n=[],o=.004,s=new Uint16Array(ha*ha),c=[[],[],[],[]],r=0;function i([u,d,v,x,w,A,k,z]){let B=Math.max(3,Math.round(w/o)),C=[99,13,6.5,99][k],O=++r,T=k?b=>1-.97*b:b=>(.55+.45*Math.exp(-b*6))*(1-.72*b),q=C*(.7+.6*e()),N=e()<.5?1:-1,F=v;for(let b=0;b<B;b++){let y=b/B;F+=(A(y)-F)*.14+e.normal()*(k?.04:.006);let E=u+Math.sin(F)*o,P=d+Math.cos(F)*o,_=x*T(y),j=Math.floor((P+Me)/Gs)*ha+Math.floor((E+ua/2)/Gs),K=s[j];if(n.push(u,d,E,P,_,x*T((b+1)/B)),k>1&&K&&K!==O&&(K!==z||b>5))return;if(s[j]=s[j]||O,u=E,d=P,k&&k<3&&b>q){let I=N*(.75+.35*e()),V=F;c[k+1].push([u,d,F+I,_*(k===1?.46:.6),(k===1?.13:.06)*(.6+.8*e())*(1-.4*y),W=>V+I*(1-.35*W),k+1,O]),F-=N*.13,N=-N,q=b+C*(.7+.6*e())}}}i([0,-Me,0,.0125,.37,u=>.05*Math.sin(u*5),0,0]);let a=n.slice(),f=u=>a[Math.min(a.length-6,6*Math.max(0,Math.round((u+Me)/o)))];[1,-1].forEach(u=>{x1.forEach(([d,v,x,w,A])=>{let k=d+(u<0?.015:0)+.006*e(),z=.92+.16*e();c[1].push([f(k)+u*.002,k,u*v,A,w*(.92+.16*e()),B=>u*(v+(x*z-v)*B),1,1])})});let l=0;return c.forEach((u,d)=>{l=d===3?n.length/6:l;for(let v=0;v<u.length;v++)i(u[v])}),{strokes:new Float32Array(n),coarse:l}}var ma=`
const float PIECE = ${ua.toFixed(3)};
const float BELOW = ${Me.toFixed(3)};
`,M1=`${at}
in vec2 vUv;
layout(location = 0) out vec4 outColor;
uniform float uHead;
${ma}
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
`,w1=`${at}
layout(location = 0) in vec4 aEnds;
layout(location = 1) in vec2 aWidths;
out vec2 vPoint;
flat out vec4 vEnds;
flat out vec2 vWidths;
${ma}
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
`,y1=`${at}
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
`,b1=`${at}
in vec2 vUv;
layout(location = 0) out vec4 outColor;
uniform sampler2D uHeights;
${ma}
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
`;function Ws(t,e=3){let{gl:n,caps:o}=t,{strokes:s,coarse:c}=g1(e),r=mt(n,o.floatTargets?{width:2*rt,height:rt,internalFormat:n.RGBA16F,format:n.RGBA,type:n.HALF_FLOAT,filter:n.NEAREST}:{width:2*rt,height:rt,internalFormat:n.RGBA8,format:n.RGBA,type:n.UNSIGNED_BYTE,filter:n.NEAREST}),i=mt(n,{width:2*rt,height:rt,internalFormat:n.RGBA8,format:n.RGBA,type:n.UNSIGNED_BYTE,filter:n.LINEAR_MIPMAP_LINEAR}),a=[Vt(n,r),Vt(n,i)],f=Bt(n,n.ARRAY_BUFFER,s),l=hs(n,[{buffer:f,location:0,size:4,stride:24,offset:0,divisor:1},{buffer:f,location:1,size:2,stride:24,offset:16,divisor:1}]),u=n.createVertexArray(),d=[Ct(n,Eo,M1),Ct(n,w1,y1),Ct(n,Eo,b1,{uHeights:15})].map(x=>Ut(n,x)),v=n.getExtension("EXT_texture_filter_anisotropic");return n.disable(n.DEPTH_TEST),n.disable(n.CULL_FACE),n.disable(n.BLEND),n.bindFramebuffer(n.FRAMEBUFFER,a[0]),[1,0].forEach((x,w)=>{n.viewport(w*rt,0,rt,rt),n.useProgram(d[0].program),n.uniform1f(d[0].uniforms.uHead,x),n.bindVertexArray(u),n.drawArrays(n.TRIANGLES,0,3)}),n.enable(n.BLEND),n.blendEquation(n.MAX),n.useProgram(d[1].program),n.bindVertexArray(l),[c,s.length/6].forEach((x,w)=>{n.viewport(w*rt,0,rt,rt),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,x)}),n.blendEquation(n.FUNC_ADD),n.disable(n.BLEND),n.viewport(0,0,2*rt,rt),n.bindFramebuffer(n.FRAMEBUFFER,a[1]),n.useProgram(d[2].program),n.activeTexture(n.TEXTURE15),n.bindTexture(n.TEXTURE_2D,r),n.bindVertexArray(u),n.drawArrays(n.TRIANGLES,0,3),n.bindTexture(n.TEXTURE_2D,i),n.generateMipmap(n.TEXTURE_2D),v&&n.texParameterf(n.TEXTURE_2D,v.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),n.bindTexture(n.TEXTURE_2D,null),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindVertexArray(null),a.forEach(x=>n.deleteFramebuffer(x)),d.forEach(x=>n.deleteProgram(x.program)),n.deleteVertexArray(l),n.deleteVertexArray(u),n.deleteBuffer(f),n.deleteTexture(r),n.enable(n.DEPTH_TEST),n.enable(n.CULL_FACE),i}var E1=[0,.131,0],A1=.117,F1=1.07,Ze=.2,Ks=[[.02,.245,.085,.066],[-.07,.19,.095,.062],[.075,.175,.09,.066],[0,.16,.085,.074],[-.05,.255,0,.092],[.075,.235,-.02,.098],[-.01,.215,-.075,.118]];var k1=`
uniform sampler2D uLeaf;
const vec4 BITE[${ho}] = vec4[](${Ks.map(t=>`vec4(${t.map(e=>e.toFixed(4)).join(", ")})`).join(", ")});
const vec3 HEAD = vec3(${E1.map(t=>t.toFixed(4)).join(", ")});
float torn(vec3 d) {
return 0.075 * (sin(d.x * 7.0 + 1.3) * sin(d.y * 6.0 + 0.4) + 0.6 * sin(d.z * 11.0 + d.y * 9.0));
}


float bitten(vec3 p, float grown, int but) {
float taken = uColor[15].r;
float d = 1.0;
for (int k = 0; k < ${ho}; k++) {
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

vec3 q = (vLocal - HEAD) / vec3(1.0, ${F1.toFixed(3)}, 1.0);
float r = length(q);
if (vSkin.x >= taken || r > ${(A1-.006).toFixed(4)} || bitten(vLocal, 1.0, int(vSkin.x + 0.5)) < 0.0) {
discard;
}


vec3 up = vec3(0.0, ${Math.cos(Ze).toFixed(4)}, ${(-Math.sin(Ze)).toFixed(4)});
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
float cut = 1.0 - smoothstep(0.012, 0.016, dot(vLocal - HEAD, vec3(0.0, ${Math.cos(Ze).toFixed(4)}, ${(-Math.sin(Ze)).toFixed(4)})) + HEAD.y);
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
`;var tn={bites:Ks.map(([t,e,n])=>[t,e,n]),create(t,e){let{gl:n}=t,o=null,s=it(t,e,{twoSided:!0,skin:k1,coat:!0,samplers:{uLeaf:10},bind(){n.activeTexture(n.TEXTURE10),n.bindTexture(n.TEXTURE_2D,o)}}),{draw:c,gpu:r,scale:i}=s,a=[1,1,1],f=0;return s.skeleton([[1,0,[0,0,0]],[2,1,[0,0,0]]]),s.scale=(l,u,d)=>{a.splice(0,3,l,u,d),i(l,u,d)},s.gpu=()=>{r(),o=Ws(t)},s.bite=(l,u=0)=>{f=l,s.material(15,{color:[l,Math.cos(u),Math.sin(u)]}),s.pose(2,0,u,0)},s.draw=l=>{if(l==="shadow"&&f>0){let u=f/ho;i(a[0]*(1-.3*u),a[1]*(1-.66*u),a[2]*(1-.3*u)),c(l),i(...a)}else c(l)},s.bite(0),s},dress(t,e){let n=e?.9:1;t.material(0,{color:[n,n,n],roughness:.36}),t.material(1,{color:[n,n,n],roughness:.45}),t.material(2,{color:[n,n,n],roughness:.42}),t.material(3,{color:[.62*n,.72*n,.36*n],roughness:.6})}};var Gt=Ho(1,22,14);var x0=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],d0=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],dt=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],pt=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],_0=t=>d0(t,1/(Math.hypot(...t)||1)),t0=(t,e,n)=>[t[0]+(e[0]-t[0])*n,t[1]+(e[1]-t[1])*n,t[2]+(e[2]-t[2])*n],on=t=>[-t[0],t[1],t[2]],_t=t=>Math.min(1,Math.max(0,t)),R=(t,e,n)=>{let o=_t((n-t)/(e-t));return o*o*(3-2*o)};var en=1.8;function Vo([t,e,n],o,s){let c=[o-t*t*o,-e*t*o,-n*t*o],r=Math.hypot(...c),[i,a,f]=c.map(v=>v/r),l=[(e*f-n*a)*o,(n*i-t*f)*o,(t*a-e*i)*o],u=Math.cos(s),d=Math.sin(s);return[[t,e,n],[i*u+l[0]*d,a*u+l[1]*d,f*u+l[2]*d],[l[0]*u-i*d,l[1]*u-a*d,l[2]*u-f*d]]}var h0={length:1.7,beam:.55,sheer:.22,rise:.11,keel:-.24,rocker:.25,thickness:.025,floor:-.143},F0={seat:.5,oarlocks:.8,near:1.25,cabbage:.12,cargo:1,high:.2,lift:.09};function Yo(t){return h0.beam*Math.max(0,1-Math.abs(t)**2.4)**.62}var nn=(t,e)=>Math.sin((t/e-.5)*Math.PI);function Do(t,e,n){let{length:o,sheer:s,rise:c,keel:r,rocker:i}=h0,a=Math.max(0,Yo(t)-n),f=s+c*t*t,l=r*(1-i*t*t)+n;return[o*t,f-(f-l)*Math.sin(e)**1.5,a*Math.cos(e)]}var $s=`
float hullSide(vec2 p) {
float u = clamp(p.x / ${h0.length.toFixed(4)}, -1.0, 1.0);
float sheer = ${h0.sheer.toFixed(4)} + ${h0.rise.toFixed(4)} * u * u;
float keel = ${h0.keel.toFixed(4)} * (1.0 - ${h0.rocker.toFixed(4)} * u * u);
float down = pow(clamp((sheer - p.y) / (sheer - keel), 0.0, 1.0), 1.3333);
return ${h0.beam.toFixed(4)} * pow(max(0.0, 1.0 - pow(abs(u), 2.4)), 0.62) * sqrt(max(0.0, 1.0 - down));
}
`;function z1(t){return Math.max(0,Yo(t/h0.length)-h0.thickness)}function an(t,e){let n=F0.oarlocks/h0.length;return[e*F0.oarlocks,h0.sheer+h0.rise*n*n+F0.lift,t*(Yo(n)-h0.thickness/2)]}function js(t,e){let{sheer:n,rise:o,keel:s,rocker:c,thickness:r}=h0,i=n+o*t*t,a=(i-e)/(i-s*(1-c*t*t)-r);return a>=1?0:Math.max(0,Yo(t)-r)*Math.cos(Math.asin(Math.max(0,a)**(1/1.5)))}function T1(){let t=we(),e=40,n=[];for(let o=0;o<=e;o++){let s=-1.45+2.9*o/e,c=js(s/h0.length,h0.floor)*.97,r=h0.floor,i=h0.floor-.012;n.push([t.vertex([s,r,c],[0,1,0]),t.vertex([s,r,-c],[0,1,0]),t.vertex([s,r,c],[0,0,1]),t.vertex([s,i,c],[0,0,1]),t.vertex([s,r,-c],[0,0,-1]),t.vertex([s,i,-c],[0,0,-1])])}for(let o=0;o<e;o++){let[s,c]=[n[o],n[o+1]];t.quad(s[0],c[0],c[1],s[1],[0,1,0]),t.quad(s[2],c[2],c[3],s[3],[0,0,1]),t.quad(s[4],c[4],c[5],s[5],[0,0,-1])}return t.geometry()}function we(){let t=[],e=[],n=[];return{vertex(o,s){return t.push(o[0],o[1],o[2]),e.push(s[0],s[1],s[2]),t.length/3-1},quad(o,s,c,r,i){let a=w=>[t[w*3],t[w*3+1],t[w*3+2]],[f,l,u]=[a(o),a(s),a(c)],d=[l[0]-f[0],l[1]-f[1],l[2]-f[2]],v=[u[0]-f[0],u[1]-f[1],u[2]-f[2]],x=[d[1]*v[2]-d[2]*v[1],d[2]*v[0]-d[0]*v[2],d[0]*v[1]-d[1]*v[0]];x[0]*i[0]+x[1]*i[1]+x[2]*i[2]>=0?n.push(o,s,c,o,c,r):n.push(o,c,s,o,r,c)},geometry(){return{positions:new Float32Array(t),normals:new Float32Array(e),indices:t.length/3>65535?new Uint32Array(n):new Uint16Array(n),extra:null}}}}function Js(t,e){let s=we(),c=[],r=.001;for(let i=0;i<=56;i++){let a=nn(i,56),f=[];for(let l=0;l<=18;l++){let u=Math.PI*l/18,d=Do(a,u,t),v=Do(Math.min(1,a+r),u,t).map((B,C)=>B-Do(Math.max(-1,a-r),u,t)[C]),x=Do(a,Math.min(Math.PI,u+r),t).map((B,C)=>B-Do(a,Math.max(0,u-r),t)[C]),w=[x[1]*v[2]-x[2]*v[1],x[2]*v[0]-x[0]*v[2],x[0]*v[1]-x[1]*v[0]],A=(h0.sheer+h0.keel)/2,k=[0,d[1]-A,d[2]],z=Math.hypot(...w)||1;w=w.map(B=>B/z),w[1]*k[1]+w[2]*k[2]<0===e&&(w=w.map(B=>-B)),f.push({index:s.vertex(d,w),n:w})}c.push(f)}for(let i=0;i<56;i++)for(let a=0;a<18;a++){let f=c[i][a],l=f.n;s.quad(f.index,c[i+1][a].index,c[i+1][a+1].index,c[i][a+1].index,l)}return s.geometry()}function C1(){let e=we();return[0,Math.PI].forEach(n=>{let o=null;for(let s=0;s<=56;s++){let c=nn(s,56),r=e.vertex(Do(c,n,0),[0,1,0]),i=e.vertex(Do(c,n,h0.thickness),[0,1,0]);o&&e.quad(o[0],r,i,o[1],[0,1,0]),o=[r,i]}}),e.geometry()}function D1(t){let{length:e,beam:n,sheer:o,rise:s,thickness:c}=h0,r=we(),i=24,a=z1(1.5),f=d=>e*(1-((Math.abs(d)+c)/n)**(1/.62))**(1/2.4),l=d=>o+s*(d/e)**2-.003,u=null;for(let d=0;d<=i;d++){let v=-1+2*d/i,x=f(v*a),w=Math.min(x,1.6-.1*v*v),A=[-t,0,0],k=[r.vertex([t*x,l(x),v*a],[0,1,0]),r.vertex([t*w,l(w),v*a],[0,1,0]),r.vertex([t*w,l(w),v*a],A),r.vertex([t*w,l(w)-.024,v*a],A)];u&&(r.quad(u[0],k[0],k[1],u[1],[0,1,0]),r.quad(u[2],k[2],k[3],u[3],A)),u=k}return r.geometry()}var va={mesh(){let{length:t,sheer:e,rise:n,keel:o,rocker:s}=h0,c=f=>{let l=[];for(let u=0;u<=48;u++){let d=nn(u,48);l.push([t*d,e+n*d*d+.012,f*(Yo(d)+.008)])}return Rt(l,l.map(()=>.016),8)},r=f=>{let l=js((Math.abs(f)+.11)/t,h0.floor+F0.high-.032);return[$n(.11,.016,l,.008,2),{at:[f,h0.floor+F0.high-.016,0]},[0,6]]},i=[[Js(0,!0),{},[0,0]],[Js(h0.thickness,!1),{},[0,1]],[C1(),{},[0,3]],[c(1),{},[0,3]],[c(-1),{},[0,3]],[T1(),{},[0,2]],r(F0.seat),r(-F0.seat)];[-1,1].forEach(f=>{let l=o*(1-s)-.03,u=e+n+.055;i.push([D1(f),{},[0,3]],[$n(.03,(u-l)/2,.02,.009,2),{at:[f*(t+.012),(u+l)/2,0]},[0,5]])});let a=[];for(let f=0;f<=16;f++){let l=-1+2*f/16;a.push([t*l,o*(1-s*l*l)-.01,0])}return i.push([Rt(a,a.map(()=>.02),6),{},[0,3]]),[-1,1].forEach(f=>[-1,1].forEach(l=>{let[u,d,v]=an(l,f);i.push([Rt([[u,d-F0.lift,v],[u,d-.036,v]],[.012,.01],6),{},[0,4]],[vs(.036,.006,20,6),{at:[u,d,v],turn:[Math.PI/2,0,0]},[0,4]])})),Ht(i)},lid(){let e=we(),n=null;for(let o=0;o<=56;o++){let s=nn(o,56),c=h0.sheer+h0.rise*s*s-.012,r=Math.max(0,Yo(s)-h0.thickness),i=e.vertex([h0.length*s,c,r],[0,1,0]),a=e.vertex([h0.length*s,c,-r],[0,1,0]);n&&e.quad(n[0],i,a,n[1],[0,1,0]),n=[i,a]}return Ht([[e.geometry(),{},[0,0]]])}},to={grip:-.4,blade:1.45,middle:.615,mesh(){return Ht([[Rt([[0,0,-.47],[0,0,-.33]],[.019,.019],12),{},[0,1]],[Rt([[0,0,-.33],[0,0,.45],[0,0,1.24]],[.022,.024,.019],12),{},[0,0]],[Rt([[0,0,-.06],[0,0,.09]],[.028,.028],12),{},[0,1]],[Gt,{at:[0,0,to.blade],scale:[.01,.078,.25]},[0,0]]])}},xa={joints:{tail:[0,0,-.07,0,1,0]},mesh(){let e=[[Ao([[0,-.085],[.012,-.075],[.026,-.045],[.032,-.005],[.028,.035],[.017,.065],[0,.085]],18,1.2),{scale:[.72,1,1],turn:[Math.PI/2,0,0]},[0,0]],[Gt,{at:[0,-.011,.004],scale:[.02,.02,.064]},[0,1]],[Gt,{at:[0,.017,-.098],scale:[.004,.028,.017],turn:[.65,0,0]},[1,2]],[Gt,{at:[0,-.017,-.098],scale:[.004,.028,.017],turn:[-.65,0,0]},[1,2]],[Gt,{at:[0,.031,-.004],scale:[.003,.016,.03],turn:[-.35,0,0]},[0,2]]];return[1,-1].forEach(n=>{e.push([Gt,{at:[.021*n,-.012,.028],scale:[.013,.003,.016],turn:[0,0,.5*n]},[0,2]],[Gt,{at:[.0175*n,.007,.052],scale:.0058},[0,3]])}),Ht(e)}};function Vs(){let n=[0,.012,0],o=[0,1,0],s=[];for(let l=0;l<=30;l++){let u=.275+l/30*(2*Math.PI-.55),d=Math.sin(u),v=Math.cos(u);n.push(d*.86,.008,v*.86,d,.05,v),o.push(0,1,0,-d*.35,.94,-v*.35)}for(let l=0;l<30;l++){let u=1+l*2,d=u+2;s.push(0,u,d,u,u+1,d,d,u+1,d+1)}let c={positions:new Float32Array(n),normals:new Float32Array(o),indices:new Uint16Array(s)},r=Fo(.42,.13,-.45,-.25,0,4,3).sheet,i=Fo(.34,.11,-.5,-.25,0,4,3).sheet,a=[.12,.03,-.16],f=[[c,{},[0,0]],[Gt,{at:[a[0],.09,a[2]],scale:[.08,.06,.08]},[2,0]]];for(let l=0;l<8;l++)f.push([r,{at:a,turn:[1.05,l/8*2*Math.PI,0]},[1,0]]);for(let l=0;l<6;l++)f.push([i,{at:a,turn:[.5,l/6*2*Math.PI+.4,0]},[1,0]]);return Ht(f)}var I1=[0,.25,.5,.75,1],S1=[0,.3,1],Xo=24,L1=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aRoot;
layout(location = 4) in vec4 aSkin;
layout(location = 5) in vec4 aFlow;
layout(location = 6) in vec4 aLight;
layout(location = 7) in vec4 aDark;
layout(location = 8) in vec4 aHang;
${ps}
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
p = mix(bone(first, vec4(p, 1.0)), bone(second, vec4(p, 1.0)), aDark.w) * uScale.xyz;
run = mix(bone(first, vec4(run, 0.0)), bone(second, vec4(run, 0.0)), aDark.w);
n = mix(bone(first, vec4(n, 0.0)), bone(second, vec4(n, 0.0)), aDark.w);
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
`,B1=`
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
vec3 v = normalize(uCamera.xyz - vWorld);
vec3 n = normalize(vNormal + vAcross * mix((two - 0.5) * 0.7, vAt.x * 0.45, far) + v * 0.1);

float deep = mix(vSeed.y, 1.0, smoothstep(0.0, 0.55, t)) * (1.0 - 0.45 * smoothstep(0.2, 0.5, aside) * (1.0 - far));
vec3 albedo = exp(mix(log(vDark), log(vLight), tone));


float whole = clamp(0.95 * vSeed.z, 0.0, 1.0);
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
`;function Ys(t){let e=t.flatMap(o=>[-1,o,0,1,o,0]),n=t.slice(1).flatMap((o,s)=>[0,1,2,1,3,2].map(c=>s*2+c));return{positions:new Float32Array(e),normals:new Float32Array(e.length),indices:new Uint16Array(n),extra:null}}function R1(t){let e=t;return()=>{e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}var P1=(t,e)=>{let n=Math.round(t.extra[e*4]);return{bones:n,bone:t.extra[e*4+2]>.5?n>>4:n&15,weight:t.extra[e*4+2],material:Math.round(t.extra[e*4+1])&15}},Xs=(t,e)=>{let n=ia(e,t.map(o=>Math.min(.94,o/2.6)));return t.map((o,s)=>o*n[s])};function _1(t,e,n){let[o,s,c]=[e[n]*3,e[n+1]*3,e[n+2]*3],r=[t[s]-t[o],t[s+1]-t[o+1],t[s+2]-t[o+2]],i=[t[c]-t[o],t[c+1]-t[o+1],t[c+2]-t[o+2]];return Math.hypot(r[1]*i[2]-r[2]*i[1],r[2]*i[0]-r[0]*i[2],r[0]*i[1]-r[1]*i[0])/2}function*Qo(t,e,n,o=1,s=0){let c=R1(o),{positions:r,normals:i,indices:a,dense:f,open:l}=t,u=a.length/3,d=new Float64Array(u+1);for(let y=0;y<u;y++){let E=f[a[y*3]]+f[a[y*3+1]]+f[a[y*3+2]];d[y+1]=d[y]+(E>0?_1(r,a,y*3)*E:0)}let v=new Uint32Array(n);for(let y=0,E=0;y<n;y++){let P=(y+c())/n*d[u];for(;E<u-1&&d[E+1]<P;)E+=1;v[y]=E}for(let y=n-1;y>0;y--){let E=Math.floor(c()*(y+1)),P=v[y];v[y]=v[E],v[E]=P}let x=y=>{let E=v[y]*3;for(let P=0;P<8;P++){let _=ga(y,o+101*(P+1)),j=Math.sqrt(_(1)),K=[1-j,j*(1-_(2)),j*_(2)],I=m0=>[0,1,2].map(i0=>m0[a[E]*3+i0]*K[0]+m0[a[E+1]*3+i0]*K[1]+m0[a[E+2]*3+i0]*K[2]),V=I(r),W=I(i),r0=Math.hypot(...W)||1,S=W.map(m0=>m0/r0),{bones:H,bone:J,weight:X,material:u0}=P1(t,a[E+(K[0]>K[1]&&K[0]>K[2]?0:K[1]>K[2]?1:2)]),l0=e(V,S,J,u0);if(l0){if(l){let m0=K[0]*l[a[E]]+K[1]*l[a[E+1]]+K[2]*l[a[E+2]];l0.light=Xs(l0.light,m0),l0.dark=Xs(l0.dark,m0)}return{place:V,out:S,s:l0,bones:H,weight:X,under:_(3)<l0.under}}}return null},w=[];for(let y=0;y<n;y+=12)w.push(x(y)),y%768===0&&(yield);let A=w.filter(y=>y).map(({place:y,out:E,s:P})=>({place:y,out:E,length:P.length*(.85+.35*c()),flow:q1(P.flow,E,(c()-.5)*2*P.stray),tone:c(),rise:.6+.8*c(),curl:c()-.5,plain:P.plain})),k=A.filter((y,E)=>E%5===0&&!y.plain).map(({...y})=>y);for(let y=0;y<A.length;y++){let E=A[y];if(!E.plain&&ga(y,o+1)(0)<.7){let P=1/0;for(let _ of k){let j=Qs(_.place,E.place,E.flow);j<P&&(P=j,E.tone=_.tone)}}y%64===0&&(yield)}let z=.04,B=[0,1,2].map(y=>A.reduce((E,P)=>Math.min(E,P.place[y]),1/0)-z),C=[0,1,2].map(y=>Math.floor((A.reduce((E,P)=>Math.max(E,P.place[y]),-1/0)-B[y])/z)+2),O=y=>y.map((E,P)=>Math.min(C[P]-2,Math.max(1,Math.floor((E-B[P])/z)))),T=new Int32Array(C[0]*C[1]*C[2]).fill(-1),q=new Int32Array(A.length);A.forEach(({place:y},E)=>{let[P,_,j]=O(y),K=P+C[0]*(_+C[1]*j);q[E]=T[K],T[K]=E});let N=new Float32Array(n*Xo);function F(y){let E=y%12?x(y):w[y/12];if(!E)return;let{place:P,out:_,s:j,bones:K,weight:I,under:V}=E,[W,r0,S]=O(P),{flow:H}=j,J=null,X=1/0,u0=1/0;for(let tt=0;tt<27;tt++){let ot=W+tt%3-1+C[0]*(r0+Math.floor(tt/3)%3-1+C[1]*(S+Math.floor(tt/9)-1));for(let ct=T[ot];ct>=0;ct=q[ct]){let v0=A[ct],zt=Qs(v0.place,P,H);zt<u0&&v0.out[0]*_[0]+v0.out[1]*_[1]+v0.out[2]*_[2]>.5&&(u0=Math.max(zt,X),zt<X&&(u0=X,X=zt,J=v0))}}let l0=Math.min(.92,Math.max(.08,j.mean)),m0=ga(y,o),i0=j.length*(.8+.4*m0(1)),n0=H,{light:k0,dark:O0,lift:gt}=j,L0=j.width*(.75+.5*m0(2)),A0=m0(3),Z0=.3*(m0(4)-.5);if(J){let tt=j.clump*Math.min(1,Math.max(0,1.8-X/i0)),ot=Math.min(1,Math.max(0,(X/Math.max(u0,1e-6)-.45)/.55));n0=qt(H.map((zt,yo)=>zt+((J.place[yo]+J.flow[yo]*J.length-P[yo])/i0-zt)*tt),_);let ct=j.plain?.45:.8;A0=A0<ct?J.tone:(A0-ct)/(1-ct),gt*=J.rise*(1-.35*ot),Z0+=.35*J.curl;let v0=1-j.clump*.95*ot*ot;k0=k0.map(zt=>zt*v0),O0=O0.map(zt=>zt*v0)}let et=A0**(1/l0-1);if(V){let tt=k0.map((ot,ct)=>(j.plain?.93:.62)*O0[ct]**(1-l0)*ot**l0);k0=tt,O0=tt,i0*=.72,gt*=.5,L0*=1.35,et=1}else j.plain&&(k0=k0.map((tt,ot)=>O0[ot]**(1-et)*tt**et),O0=k0),m0(5)<.07&&(i0*=1.3,gt*=1.7,L0*=.55);N.set([...P,i0,..._,L0,...n0,m0(6),...k0,K,...O0,I,gt*(.8+.4*m0(7)),j.hang,Z0,Math.round(et*63)*64+Math.round(l0*63)+Math.min(.98,j.deep)],y*Xo)}let b={data:N,count:n,grown:0,grow(y){for(;b.grown<y;b.grown++)F(b.grown)}};for(;b.grown<Math.min(n,s);)b.grow(Math.min(n,s,b.grown+64)),yield;return b}function Qs(t,e,n){let[o,s,c]=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],r=o*n[0]+s*n[1]+c*n[2];return Math.sqrt(Math.max(0,o*o+s*s+c*c-.86*r*r))}function ga(t,e){return n=>{let o=Math.imul(t*8+n+e*65537,2654435761);return o=Math.imul(o^o>>>15,2246822519),o=Math.imul(o^o>>>13,3266489917),((o^o>>>16)>>>0)/4294967296}}function q1(t,e,n){let o=Math.cos(n),s=Math.sin(n),c=[t[0]*o+(e[1]*t[2]-e[2]*t[1])*s,t[1]*o+(e[2]*t[0]-e[0]*t[2])*s,t[2]*o+(e[0]*t[1]-e[1]*t[0])*s];return qt(c,e)}function qt(t,e){let n=t[0]*e[0]+t[1]*e[1]+t[2]*e[2],o=[t[0]-n*e[0],t[1]-n*e[1],t[2]-n*e[2]],s=Math.hypot(...o);return s>1e-4?o.map(c=>c/s):[0,-1,0]}var Io=.16;function Zo(t,e,n=e.count){let{gl:o}=t,s=null,c=1,r=!1;function i(a){let f=e.grown;f<a&&(e.grow(r?Math.min(a,f+800):a),o.bindBuffer(o.ARRAY_BUFFER,s.buffer),o.bufferSubData(o.ARRAY_BUFFER,f*Xo*4,e.data,f*Xo,(e.grown-f)*Xo),e.grown<a&&t.redraw())}return{dim(a){c=a},gpu(){let a=Bt(o,o.ARRAY_BUFFER,e.data),f={buffer:a,stride:Xo*4,attributes:[3,4,5,6,7,8].map((l,u)=>({location:l,size:4,offset:u*16}))};s={buffer:a,near:nt(o,Ys(I1),f),far:nt(o,Ys(S1),f),program:t.program({vertex:L1,fragment:B1})}},draw(a,{place:f,scale:l,tilt:u,matrices:d,tint:v,flash:x,glow:w,rim:A}){let{program:k,uniforms:z}=s.program.color,{eye:B,projection:C}=t.camera,O=t.renderHeight*.5*C[5]*l[0]/Math.max(.1,Math.hypot(B[0]-f[0],B[1]-f[1],B[2]-f[2])),T=a==="reflection",q=Math.min(1,Math.max(Io,O/850))*(T?.34:1),N=Math.min(e.count,Math.ceil(n*q));i(N),r=r||a==="color";let F=Math.min(N,e.grown),b=O<150||T;o.useProgram(k),o.uniform4fv(z.uPlace,f),o.uniform4fv(z.uScale,l),o.uniform2fv(z.uTilt,u),o.uniform4fv(z.uBones,d),o.uniform3fv(z.uTint,v),o.uniform1f(z.uFlash,x),o.uniform1f(z.uGlow,w),o.uniform3fv(z.uRim,A),o.uniform1f(z.uDim,c),o.uniform1f(z.uHard,T?1:0),o.uniform1f(z.uWide,Math.sqrt(n/F)*(b?1.08:1)),o.disable(o.CULL_FACE),o.enable(o.SAMPLE_ALPHA_TO_COVERAGE),lt(o,b?s.far:s.near,F),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.enable(o.CULL_FACE)}}}var So=.38,It=[Math.sin(So),-Math.cos(So),0],Wt=[Math.cos(So),Math.sin(So),0],oo=[.185,1.415,-.01],uo=x0(oo,d0(It,.29)),te=x0(uo,d0(It,.255)),oe=[0,1.657,0],Lo={at:t=>x0(oe,[.0318*t,0,.0655]),radius:.0121,axis:t=>_0([.03*t,-.03,1]),slant:.04},ee=[[1,0,[0,.95,0]],[2,1,[0,1.06,-.01],.06],[3,2,[0,1.5,-.005],.035],[4,2,oo,.05],[5,4,uo,.03],[6,2,on(oo),.05],[7,6,on(uo),.03],[8,1,[.092,.92,0],.05],[9,8,[.098,.49,.012],.035],[10,1,[-.092,.92,0],.05],[11,10,[-.098,.49,.012],.035],[12,9,[.1,.09,-.005],.02],[13,11,[-.1,.09,-.005],.02],[14,5,te,.015],[15,7,on(te),.015]],sn=(t,e)=>{let n=pt(e,t);return[Math.atan2(n[2],e[2]),-Math.asin(Math.max(-1,Math.min(1,t[2]))),Math.atan2(t[1],t[0])]};var tr=t=>(e,n,o)=>x0(t,x0(d0(It,e),[Wt[0]*o,Wt[1]*o,n])),O2=tr(uo),N2=tr(te),O1=[0,0,1],U2=sn(Wt,O1);var rf=2*Math.PI;var cf=Ao([[0,0],[.0088,0],[.0092,.0012],[.0082,.0026],[.0062,.002],[.0045,.0024],[0,.0029]],20,.5);var mf=2*Math.PI;var hn={outer:.0142,inner:.0152,upper:.0036,lower:.0043,rows:[[-4e-4,1e-4,10],[3e-4,9e-4,10],[.0011,.0014,10],[.0011,.0014,11],[.0026,.0016,11],[.0043,.0014,11],[.0062,.0012,11],[.0082,.001,11]],laid:[[0],[0],[0],[0],[.3,2e-4],[.75,1e-4],[1,1e-4],[1,-.0012]]};var sr=([t,e,n])=>{let o=t/.0245;if(n<.074||o>=1)return 0;let s=-.0645+(.0082-.002*Math.exp(-((t/.0035)**2)))*(1-o*o),c=-.0648-.0092*(1-o*o);return R(9e-4,-9e-4,Math.max(e-s,c-e))},U1=([t,e,n],o)=>{let s=-.034-.03*R(.018,.074,n)+.05*R(.022,.012,n),c=-.08-.046*R(-.02,.04,n),r=n>.074?R(.017,.0215,t)+R(-.0755,-.0795,e)+.8*R(.0065,.003,t)*R(-.0735,-.076,e):1;return R(.004,-.004,e-s+o*.006)*R(-.006,.006,e-c+o*.007)*R(-.008,.002,n+o*.004)*Math.min(1,r)*(1-sr([t,e,n]))},H1=([t,e,n],o)=>n<.072?0:R(.0015,-.0015,e+.0462+.34*t+o*.002)*R(-.067,-.0635,e+.1*t)*R(.034,.029,t)*(1-.9*sr([t,e,n])),G1=([t,e,n],o)=>R(-.074,-.066,e+.35*Math.max(0,t-.03)+o*.004)*R(.03,.022,n-.28*Math.max(0,e-.012)+o*.004)*Math.max(R(-.012,-.022,n),R(-.008,.002,e+o*.003))*R(.085,.07,e),W1=([t,e,n])=>{let o=(t-.011)/.037,s=.0172+.0056*Math.sin(Math.PI*Math.min(1,Math.max(0,o)*.78))-.0035*R(.62,1,o);return n<.04?0:R(-.04,.05,o)*R(1.03,.9,o)*Math.exp(-(((e-s)/(.0038-.0018*_t(o)))**4))},K1=t=>[Math.abs(t[0]),t[1]-oe[1],t[2]-oe[2]],J1=t=>T0(t[0]*150,t[1]*150,t[2]*150);var $1=[[.26,.15,.09],[.075,.045,.03],.45],j1=[[.5,.42,.35],[.22,.18,.145],.5];function rr(t,e,n,o){if(n===5||n===7){let z=[n===5?It[0]:-It[0],It[1],0],B=[n===5?Wt[0]:-Wt[0],Wt[1],0],C=R(-.5,.35,dt(e,B));return C>.1&&t[1]<1.12&&t[1]>.915?{density:.05*C,under:0,length:.013,width:3e-4,lift:.22,hang:.05,stray:.6,clump:.1,flow:qt(x0(z,d0([0,0,-1],.5)),e),light:[.42,.25,.13],dark:[.16,.085,.045],mean:.5,plain:!0,deep:.9,skin:[1,1,1,0]}:null}if(n!==3||o!==0&&o!==11&&o!==10)return null;let s=t[0]<0?-1:1,c=K1(t),[r,i,a]=c,f=J1(t),l=T0(t[0]*45,t[1]*45+9,t[2]*45),u=(z,B)=>{let[C,O,T]=T0(t[0]*1300+11,t[1]*1300,t[2]*1300)+.25*l>.42-B?j1:$1;return{under:.25,hang:.12,stray:.35,clump:.3,deep:.55,plain:!0,light:C,dark:O,mean:T,skin:[1,1,1,0],...z,flow:qt(z.flow,e)}};if(o===10||o===11){let[z,B,C]=Vo(Lo.axis(s),s,Lo.slant),O=x0(t,d0(Lo.at(s),-1)),[T,q,N]=[B,C,z].map(y=>dt(O,y)),F=q>0,b=(F?hn.upper:hn.lower)*(1-Math.min(1,Math.abs(T)/(T<0?hn.inner:hn.outer))**1.8);return N>0&&(o===11||F)&&Math.abs(q)-b<.0015&&Math.abs(q)-b>4e-4&&T>-.0115&&T<.0138?u({density:F?12:4,length:F?.0048+.0016*R(0,.01,T):.003,width:2e-4,lift:F?.55:.4,hang:0,clump:0,stray:.12,under:0,deep:1,flow:x0(d0(C,F?1:-1),d0(B,T*45)),light:[.05,.03,.022],dark:[.02,.013,.01]},-1):null}let[d,v,x,w]=[U1(c,f),H1(c,f),G1(c,f),W1(c)],A=Math.max(d,v,x,w);if(A<.12)return null;if(w===A){let z=(r-.011)/.037;return u({density:2.6*w,length:.0105-.002*_t(z),width:55e-5,lift:.2,hang:.03,clump:.15,stray:.3,under:.1,deep:.85,flow:t0([.75*s,.65,0],[s,.35-.9*_t(z),-.3],R(0,.4,z))},.06)}if(v===A)return u({density:2*v,length:.0115+.003*R(.01,.025,r),width:8e-4,lift:.22,flow:[s*(.25+32*r),-1,0]},.14);if(d>=x){let z=R(.035,.012,r)*R(-.07,-.09,i),B=R(-.045,-.02,i);return u({density:1.5*d,length:(.0125+.006*z)*(1-.45*B)*(.65+.35*R(.3,.9,d)),width:9e-4,lift:.36-.1*B,hang:.16,clump:.3,stray:.6,flow:t0([.12*s+.35*l,-1,.28+.25*z],[.08*s+.3*l,-.35,.95],R(-.25,-.85,e[1]))},.12+.24*z+.16*B)}let k=R(-.03,-.06,i);return u({density:x,length:.021-.008*k-.008*R(-.005,.02,a),width:.001,lift:.16,hang:.06,clump:.35,stray:.3,flow:t0([0,-1,-.42],[0,-.75,-.85],R(-.02,.02,a))},.08+.2*R(-.02,.01,a))}var un=`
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
`,ne=`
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
`,Ma=t=>`vec3(${t.map(e=>e.toFixed(5)).join(", ")})`,ae=(t,e,n,o)=>{let[s,c,r]=Vo(t,1,e);return`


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
vec3 ray = refract(-vec3(dot(w, ${Ma(c)}), dot(w, ${Ma(r)}), dot(w, ${Ma(s)})), n, 1.0 / 1.336);
vec3 from = e * (1.0 + 0.09 * dome);
vec2 met = from.xy + ray.xy * (${n.toFixed(3)} - from.z) / min(ray.z, -0.2);
return mix(met, e.xy, smoothstep(${(o*.92).toFixed(3)}, ${(o*1.04).toFixed(3)}, length(e.xy)));
}
`};var mn=t=>`vec3(${t.map(e=>e.toFixed(4)).join(", ")})`,cr=`${ne}${ae(Lo.axis(1),Lo.slant,.83,.5)}
const vec3 EYES = ${mn(oe)};
const vec3 ARM = ${mn(It)};
const vec3 OUT = ${mn(Wt)};
const vec3 SHOULDER = ${mn(oo)};
const vec3 STITCH = vec3(0.62, 0.27, 0.075);
vec3 flesh = vec3(0.0);

float groove(float d, float w) {
return exp(-(d * d) / (w * w));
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
if (vMaterial != 12 && q.y > 1.5) {

vec3 f = vec3(abs(q.x), q.yz - EYES.yz);

float side = 0.4 * (f.x - 0.0465) + 0.92 * (0.0665 - f.z);
float r = length(vec2(side, f.y + 0.001));
float a = atan(f.y + 0.001, side);
float wave = 0.0022 * sin(q.x * 70.0) + 0.0012 * sin(q.x * 160.0 + 1.0);
for (int i = 0; i < 3; i++) {
lines += (0.25 + 0.6 * noise3(vec3(q.x * 90.0, float(i) * 9.0, 2.0))) * groove(f.y - 0.034 - 0.0095 * float(i) - wave * (1.0 + 0.4 * float(i)), 0.0012) * smoothstep(0.052, 0.03, f.x) * step(0.04, f.z);
}
for (int i = 0; i < 4; i++) {
lines += 0.3 * groove((a + 0.7 - 0.45 * float(i) - 22.0 * r * (noise3(vec3(float(i) * 7.0, r * 90.0, 1.0)) - 0.5)) * r, 0.0005) * smoothstep(0.004, 0.008, r) * smoothstep(0.019, 0.01, r) * step(0.0, side) * step(0.03, f.z);
}
lines += 0.6 * groove(f.x - 0.0068 - 0.08 * (f.y - 0.02), 0.0011) * smoothstep(0.009, 0.014, f.y) * smoothstep(0.032, 0.024, f.y) * step(0.06, f.z);
lines += 0.32 * groove(f.y + 0.0105 + 6.0 * (f.x - 0.033) * (f.x - 0.033), 0.001) * smoothstep(0.015, 0.02, f.x) * smoothstep(0.05, 0.044, f.x) * step(0.05, f.z);
lines += 0.24 * groove(f.y + 0.0145 + 7.0 * (f.x - 0.032) * (f.x - 0.032), 0.001) * smoothstep(0.018, 0.024, f.x) * smoothstep(0.048, 0.04, f.x) * step(0.05, f.z);
lines *= 1.0 - smoothstep(0.0006, 0.0018, pixel);
}
colour.rgb *= vSkin.rgb * mix(vec3(0.93, 0.8, 0.78), vec3(1.07, 1.16, 1.16), blotch) * (0.9 + 0.12 * grain + 0.06 * pores) * (1.0 - vec3(0.1, 0.18, 0.22) * spots) * (1.0 - vec3(0.22, 0.32, 0.34) * min(1.0, lines));
colour.a = mix(colour.a, 0.3, vSkin.w) * (0.86 + 0.3 * grain);
detailed.x = pores * 0.6 + grain - 1.3 * lines;
relief = 0.0003;
flesh = colour.rgb;


open = smoothstep(0.35, 0.85, dot(vSkin.rgb, vec3(0.3, 0.45, 0.25))) * (1.0 - 0.8 * min(1.0, lines));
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
vec3 iris = mix(vec3(0.045, 0.085, 0.095), vec3(0.19, 0.25, 0.24), fibres) * mix(vec3(1.0), vec3(1.5, 1.0, 0.55), smoothstep(0.32, 0.17, r));
iris *= mix(1.5, 0.35, smoothstep(-0.3, 0.33, e.y)) * (1.0 - 0.85 * smoothstep(0.38, 0.48, r)) * smoothstep(0.14, 0.175, r);
e = vSkin.xy;
float veins = smoothstep(0.7, 0.85, noise3(vec3(e * 7.0, 3.0) + noise3(vec3(e * 16.0, 1.0)))) * smoothstep(0.55, 0.95, abs(e.x));
vec3 white = mix(vec3(0.52, 0.45, 0.4), vec3(0.5, 0.25, 0.2), 0.6 * smoothstep(0.7, 1.15, abs(e.x)) + 0.3 * veins);
white *= 1.0 - 0.7 * smoothstep(-0.05, 0.4, e.y);
colour.rgb *= mix(iris, white, smoothstep(0.475, 0.52, length(e)));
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



float l = dot(n, uLightDir.xyz);
float curved = length(fwidth(normalize(vNormal))) / max(length(fwidth(vLocal)), 1e-6);
vec3 wrap = clamp(curved * vec3(0.0075, 0.004, 0.003), vec3(0.25), vec3(0.6, 0.32, 0.26));
vec3 round = max((l + wrap) / (1.0 + wrap), 0.0) / (1.0 + wrap) - max((l + 0.25) / 1.25, 0.0) / 1.25;
vec3 light = flesh / PI * uLightColor.rgb * uLightDir.w * mix(0.1, 1.0, shadow) * max(round, vec3(0.0)) * vec3(1.0, 0.7, 0.6);
if (vMaterial == 12) {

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
`;var lr=24e3;var Yt={skeleton:ee,hips:.93,arm:{shoulder:oo,elbow:uo,wrist:te,along:It,out:So,grip:.075},coat:t=>Qo(t,rr,lr,5,lr*Io),create(t,e,n){let o=Zo(t,n),s=it(t,e,{skin:cr,coat:!0,hair:o});return s.skeleton(ee),s.hair=o,s},dress(t,e,n=[.44,.09,.02]){let o=e?.88:1,s=i=>i.map(a=>a*o),c=s([1,.46,.262]),r=(i,a,f,l={})=>t.material(i,{color:s(a),roughness:f,...l});t.hair.dim(o),[0,11,12].forEach(i=>t.material(i,{color:c,roughness:.52})),t.material(10,{color:c,roughness:.4}),t.material(13,{color:[c[0]*1.05,c[1]*1.15,c[2]*1.2],roughness:.3}),r(1,n,.95,{sheen:.35}),r(2,[1,1,1],.9,{sheen:.12}),r(3,[1,1,1],.4,{glow:e?.06:0}),r(4,[1.35,.8,.29],.62,{sheen:.1}),r(5,[.075,.035,.025],.75,{sheen:.2}),r(6,[.15,.072,.036],.5),r(7,[.03,.027,.025],.8),r(8,[.75,.52,.25],.35,{metalness:1}),r(9,[1,.86,.66],.9,{sheen:.2}),r(14,[.42,.27,.13],.8),r(15,[.3,.2,.12],.35)}};var th=2*Math.PI,wa=9e4,ya=[0,.795,.555],mo=1.36,po=[Math.cos(.22),Math.sin(.22)],ba=([t,e,n])=>[t,e*po[0]-n*po[1],e*po[1]+n*po[0]],fr=([t,e,n])=>[t,e*po[0]+n*po[1],n*po[0]-e*po[1]],Ea=(t,e,n)=>x0(ya,d0(ba([t,e,n]),mo)),X1=([t,e,n])=>d0(fr([t,e-ya[1],n-ya[2]]),1/mo),ye={at:t=>Ea(.0425*t,.0015,0),radius:.0141*mo,axis:t=>_0([.86*t,.05,.5]),slant:.34},dn={outer:.0088*mo,inner:.0112*mo,upper:.0043*mo,lower:.0041*mo,rows:[[-2e-4,1e-4,10],[6e-4,.0012,10],[.0022,.002,10],[.0022,.002,11],[.0042,.0022,11],[.0072,.0016,11],[.0098,8e-4,11],[.0122,4e-4,11],[.0146,4e-4,11],[.0172,-.003,11]]},Q1=[[1,[.93,.33,-.13],[.3,-.12,.94]],[-1,[.78,.07,.5],[-.35,-.02,.92]]].map(([t,e,n])=>{let o=_0(e),s=qt(_0(n),o);return{side:t,at:[.045,.012,-.044],out:o,open:s,wide:pt(s,o)}}),Z1=[[.0058,-.0292,.1412],[.0098,-.0246,.1405],[.0146,-.0222,.1366],[.0172,-.0196,.13]],tl=[[-.0425,.043],[-.0482,.053],[-.0512,.068],[-.0524,.086],[-.0522,.104],[-.0508,.12],[-.0498,.142]],se=[[1,0,[0,.55,0]],[2,1,[0,.6,.31],.08],[3,2,[0,.775,.415],.05],[4,3,Ea(0,-.046,-.04),.012],[5,1,[.078,.46,.255],.06],[6,5,[.07,.212,.24],.025],[7,1,[-.078,.46,.255],.06],[8,7,[-.07,.212,.24],.025],[9,1,[.085,.63,-.265],.045],[10,9,[.093,.425,-.205],.05],[13,10,[.078,.262,-.34],.025],[11,1,[-.085,.63,-.265],.045],[12,11,[-.093,.425,-.205],.05],[14,12,[-.078,.262,-.34],.025],[15,1,[0,.69,-.385],.03]];var ol=(t,e,n)=>[0,1,2].map(o=>t[o]**(1-n)*e[o]**n),be=[[3.1,2.3,1.45],[2.35,1.68,1.03],.6],Ee=[[2.2,1.3,.66],[.8,.45,.2],.5],el=[[.62,.34,.17],[.2,.105,.05],.45],nl=[.98,.55,.42],re=(t,e,n)=>[t0(t[0],e[0],n*n),t0(t[1],e[1],Math.min(1,1.5*n)),t[2]+(e[2]-t[2])*n],al=[[.285,.675,.03,.03,.55],[.36,.7,.09,.1,.42],[-.06,.755,.17,.06,.62],[.12,.69,.13,.04,.4],[.04,.64,.17,.05,.22],[-.27,.735,.1,.045,.42],[-.41,.625,.045,.075,.5],[-.375,.5,.03,.12,.4],[.2,.345,.022,.045,.5],[.02,.385,.075,.022,.28],[.06,.29,.06,.02,.3]];function sl(t,e){return _t(al.reduce((n,[o,s,c,r,i])=>n+i*Math.exp(-(((e-o)/c)**2)-((t-s)/r)**2),0)*(.9+.3*T0(e*34+5,t*20,2)+.4*T0(e*150,t*60,4)))}var ir=(t,e)=>e.slice(1).reduce((n,o,s)=>{let c=e[s],r=o.map((a,f)=>a-c[f]),i=_t(r.reduce((a,f,l)=>a+f*(t[l]-c[l]),0)/r.reduce((a,f)=>a+f*f,0));return Math.min(n,Math.hypot(...r.map((a,f)=>t[f]-c[f]-a*i)))},1/0);function rl(t,e,n,o,s,c){if(s===15){let F=R(-.39,-.47,n);return{density:o[2]<-.75?0:19,under:.2,width:.0012,lift:.17,hang:.22+.14*F,clump:.55,length:.066+.045*F,flow:[.2*c,-.05-.5*R(.1,-.6,o[1]),-1],paint:re(be,re(Ee,el,.7*R(-.2,-.8,o[1])*(1-F)),.62-.2*F),pink:0,deep:.9,stray:.1,plain:!0}}let r=s>=5&&s<=14,i=s<=8,a=r?R(i?.24:.28,.42,e):1,f=r?R(0,-.6,o[0]*c):0,l=R(-.2,-.75,o[2]),u=!r&&(s===2||n>.3)?1:0,d=_t((e-.32)/.4),v=R(.7,.98,o[1])*(u?.4:1),x=r?0:R(-.35,-.85,o[1]),w=r?0:R(-.12,-.3,n),A=R(.25,.8,o[2]),k=r?0:R(.425,.385,e+.02*T0(n*30,1,8))*R(.14,.05,n)*R(-.24,-.18,n),z=t0(t0([0,-1,-.28],[0,-.74,-.68],R(.1,.6,d)),[.2*c,-.25,-.97],R(.55,.95,o[1]));u&&(z=t0(t0([0,-.88,-.46],[0,-.7,-.72],R(.3,.9,o[1])),[.1*c,-1,0],A)),z=t0(t0(z,[.1*c,-.5,-.87],x),[0,-1,-.22],k*R(-.95,-.7,o[1])),r&&(z=t0([0,-1,i?-.06:.04],i?[0,-1,-.25]:z,a));let B=r?0:Math.exp(-(((n-.285)/.02)**2)-((e-.668)/.022)**2),C=r&&i?.85*R(.25,.8,o[2])*R(.165,.185,e)*R(.255,.235,e):0,O=r&&!i?.6*l*R(.2,.24,e)*R(.32,.28,e):0,T=r?R(.062,.05,e):0,q=.06+.08*T0(t*c*21,e*21,n*21),N=Math.max(r&&!a?0:sl(e,n)*a,C,O,.35*T)+q*(r?1-.4*a:.6);return{density:5.4+3.4*(1-a)+.8*u+.6*k+9*T,under:.22,width:.001-2e-4*(1-a)+3e-4*k,lift:.07+.03*v+.05*l*(r?a:0)+.08*T+.05*k,hang:.02+.12*x+.12*k,clump:.36-.2*(1-a)+.1*k+.3*B,length:.0085+(.0195+.006*v+.006*w)*a+.013*l*a*(r&&!i?1:0)+.026*k+.006*x+.009*T,flow:z,paint:re(be,Ee,_t(N)),pink:.35*f+.25*x+.2*k,deep:.93-.4*B,stray:.09+.08*k+.3*B,plain:!0}}function cl(t,e,n,o,s,c,r,i){let{at:a,out:f,wide:l}=Q1[r>0?0:1],u=x0([e,n,o],d0(a,-1)),d=dt(u,f),v=dt(u,l),x=e>.047&&d>.004?R(.004,.018,d):0,w=R(.45,1,Math.hypot((d-.042)/.041,v/.0148));if(i===12)return{density:2.4+8*w,under:0,length:.017,width:6e-4,lift:.16,hang:.02,clump:.45,paint:re(Ee,be,.4+.6*w),pink:0,deep:.85,stray:.2,lobe:w,flow:ba(f.map((k0,O0)=>(O0?1:r)*(k0-(v>0?.3:-.3)*l[O0]))),plain:!0};if(i===5)return{density:s[1]<-.7?0:26,under:.15,length:.042,width:.0012,lift:.02,hang:.05,clump:.75,flow:[0,-1,.16],paint:re(be,Ee,.08+.2*R(.62,.57,t[1])),pink:0,deep:.88,stray:.03,plain:!0};let A=i===11,[k,z,B]=Vo(ye.axis(r),r,ye.slant),C=x0(t,d0(ye.at(r),-1)),[O,T,q]=[z,B,k].map(k0=>dt(C,k0)),N=O<0?dn.inner:dn.outer,F=(T>0?dn.upper:dn.lower)*(1-Math.min(1,Math.abs(O)/N)**en),b=q>0?Math.hypot(Math.max(0,Math.abs(T)-F),Math.max(0,Math.abs(O)-N)):1,y=R(.03,-.05,o),E=R(.02,.035,e)*R(-.01,-.04,n),P=R(.022,.038,n)*R(-.012,-.035,o)*R(.036,.022,e),_=t0([.35*r,.12,-1],[.15*r,-.5,-.86],E);_=t0(_,T>0?[.4*r,.8,-.6]:[.3*r,-.8,-.5],R(.014,.002,b));let j=ir([n,o],tl);_=t0(_,[.12*r,o>.09?0:.2,-1],o>.04?R(.012,.004,j):0);let K=.0072+.0055*y+.004*E+.012*P,I=7e-4+2e-4*y,V=13-3*y,W=.1+.1*P;K*=(.45+.55*R(0,.014,b))*(1-.35*R(.08,.12,o))*(.4+.6*Math.max(R(.002,.013,j),R(.07,.055,o))),x&&(_=t0(_,f.map((k0,O0)=>O0?k0:k0*r),x),K=.0085,I=7e-4,V=12,W=.12);let r0=o>.03&&(c===4?s[1]>.45:s[1]<-.8),S=b*(1-.35*R(0,-.012,O)-.15*R(0,.006,T)),H=o>.12?ir([e,n,o],Z1):1,J=o>.12&&n<-.027&&n>-.0512&&c===3?Math.max(0,e-.0012-.1*(n+.05)):1,X=Math.min(H,J+.002),u0=S<(A?.0046:.009)||r0||X<.0042||o>.045&&j<.0024,l0=o>.042?R(.0026,9e-4,j):0,m0=Math.max(R(.004,.001,S),R(.0058,.0034,X),l0),i0=Math.max(R(.0036,.002,H),.75*l0),n0=Math.max(R(.015,.003,S),.4*R(.095,.125,o),.9*R(.011,.005,X));return{density:u0?0:V*(1-.45*n0),under:.26,length:K,width:I,lift:W,hang:0,clump:.3+.1*y,flow:ba(_),paint:re(be,Ee,.2+.14*T0(t[0]*40,t[1]*40,t[2]*40)+.12*y),pink:.2+.75*n0,deep:.94,stray:.1,plain:!0,moist:m0,dim:i0}}function ll(t,e,n,o){if(o!==0&&o!==5&&o!==11&&o!==12)return null;let s=t[0]<0?-1:1,c=n===3||n===4,[,r,i]=c?X1(t):t,a=c?cl(t,Math.abs(t[0])/mo,r,i,fr(e),n,s,o):rl(Math.abs(t[0]),t[1],t[2],e,n,s),f=T0(t[0]*15+3,t[1]*15,t[2]*11),l=(.45*T0(t[0]*12+7,t[1]*12,t[2]*12)+.35*T0(t[0]*32,t[1]*32+5,t[2]*32))*R(.01,.028,a.length);a.flow=qt(a.flow,e),a.flow=qt(a.flow.map((A,k)=>A+l*(e[(k+1)%3]*a.flow[(k+2)%3]-e[(k+2)%3]*a.flow[(k+1)%3])),e);let u=(3.05/(2.8+2.05*e[1]+.55*e[1]*e[1]))**.6,[d,v,x]=a.paint;a.light=d.map(A=>A*u*(1+.05*f)),a.dark=v.map(A=>A*u*(1+.05*f)),a.mean=x+.05*f,a.lift*=1+.35*f;let w=t0(ol(a.dark,a.light,a.mean).map(A=>A*(.72+.2*R(.03,.012,a.length))),nl,a.pink);if(a.skin=[...w,Math.log(a.light[1]/a.dark[1])],a.moist>0){let A=t0([.78,.4,.27],[.1,.04,.028],a.dim);a.skin=[...t0(w,A,a.moist),a.skin[3]*(1-a.moist)-a.moist]}return o===12&&(a.skin=[...t0([.11,.055,.038],[.95,.56,.42],a.lobe),.4]),a}var il=`${un}${ne}${ae(ye.axis(1),ye.slant,.66,.76)}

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
`;var vt={skeleton:se,feet:{fore:{sole:[.24,.288],under:-.015,flat:.5,push:.45,fold:.8},hind:{sole:[-.33,-.281],under:.03,flat:.5,push:.55,fold:.65}},neck:2,head:3,jaw:4,tail:15,root:se[1][2].slice(1),poll:x0(se[2][2],d0(se[1][2],-1)).slice(1),mouth:x0(Ea(0,-.047,.135),d0(se[2][2],-1)).slice(1),coat:(t,e=wa)=>Qo(t,ll,e,9,wa*Io),create(t,e,n){let o=Zo(t,n,wa),s=it(t,e,{skin:il,coat:!0,hair:o});return s.skeleton(se),s.hair=o,s},dress(t,e,n=!1){let o=e?.85:1,s=[o,o,o];t.hair.dim(o),[0,5,11,12].forEach(c=>t.material(c,{color:s,roughness:1})),t.material(2,{color:[.62,.36,.15],roughness:.6}),t.material(3,n?{color:[1.5*o,.95*o,.66*o],roughness:1}:{color:s,roughness:.5,glow:e?.12:0}),t.material(4,{color:[1.02*o,.63*o,.35*o],roughness:.42}),t.material(7,{color:[.2,.05,.06],roughness:.6}),t.material(9,{color:[.7,.62,.42],roughness:.4}),t.material(10,{color:[.3*o,.13*o,.1*o],roughness:.5})}};var Et=(t,e,n)=>Math.min(n,Math.max(e,t)),Ae=t=>t*t*(3-2*t),Mn=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],hr=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2],vo=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],pn=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],Bo=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],ce=t=>vo(t,1/(Math.hypot(t[0],t[1],t[2])||1));function ur([t,e,n],o){let s=Math.cos(o),c=Math.sin(o),r=1-s;return[s+t*t*r,t*e*r-n*c,t*n*r+e*c,e*t*r+n*c,s+e*e*r,e*n*r-t*c,n*t*r-e*c,n*e*r+t*c,s+n*n*r]}function fl(t,e){let n=new Array(9);for(let o=0;o<3;o++)for(let s=0;s<3;s++)n[o*3+s]=t[o*3]*e[s]+t[o*3+1]*e[3+s]+t[o*3+2]*e[6+s];return n}function hl(t,e,n,o){let s=Mn(t,e),c=Mn(n,o),r=new Array(9);for(let i=0;i<3;i++)for(let a=0;a<3;a++)r[i*3+a]=n[i]*t[a]+o[i]*e[a]+c[i]*s[a];return r}var ul=(t,e)=>{let n=[e[0]-t[3],e[1]-t[7],e[2]-t[11]];return[t[0]*n[0]+t[4]*n[1]+t[8]*n[2],t[1]*n[0]+t[5]*n[1]+t[9]*n[2],t[2]*n[0]+t[6]*n[1]+t[10]*n[2]]},ml=(t,e)=>[t[0]*e[0]+t[4]*e[1]+t[8]*e[2],t[1]*e[0]+t[5]*e[1]+t[9]*e[2],t[2]*e[0]+t[6]*e[1]+t[10]*e[2]],dl=.03;function pr(t,{parent:e,upper:n,lower:o},s,c,r,i,a=0,f=1){let l=I=>[I[0]*c,I[1],I[2]],u=l(s.shoulder),d=l(s.elbow),v=pn(l(s.wrist),vo(l(s.along),s.grip)),x=Math.hypot(...Bo(d,u)),w=Math.hypot(...Bo(v,d)),A=ce(Bo(d,u)),k=ce(Mn(A,[0,0,1])),z=t.bone(e),B=ul(z,r),C=ml(z,i),O=Bo(B,u),T=Math.max(1e-4,dl*f),q=x+w-T,N=Math.max(Math.hypot(...O),Math.abs(x-w)+.001),F=N<q?N:q+T*(1-Math.exp((q-N)/T)),b=ce(O),y=Bo(C,vo(b,hr(C,b)));Math.hypot(...y)<1e-6&&(y=Bo([0,-1,0],vo(b,-b[1]))),y=ce(y);let E=Math.acos(Et((x*x+F*F-w*w)/(2*x*F),-1,1)),P=pn(vo(b,Math.cos(E)),vo(y,Math.sin(E))),_=ce(Bo(pn(u,vo(b,F)),pn(u,vo(P,x)))),j=ce(Mn(y,b)),K=Math.acos(Et(hr(P,_),-1,1));t.orient(n,hl(A,k,P,j)),t.orient(o,fl(ur(k,K),ur(A,a)))}function vr(t,e,n,o){let[s,c]=[Math.hypot(...n),Math.hypot(...o)],r=Et(Math.hypot(t,e),Math.abs(s-c)+.001,s+c-1e-4),i=Math.atan2(e,t),a=i-Math.acos(Et((s*s+r*r-c*c)/(2*s*r),-1,1)),f=Math.atan2(r*Math.sin(i)-s*Math.sin(a),r*Math.cos(i)-s*Math.cos(a)),l=a-Math.atan2(n[1],n[0]);return[l,f-Math.atan2(o[1],o[0])-l]}function wn(t,e,n,o,s=0){let c=Et(Math.hypot(t,e),.05,n+o-1e-6),r=Math.atan2(-e,-t),i=Math.acos(Et((n*n+c*c-o*o)/(2*n*c),-1,1)),a=r-i,f=Math.PI-Math.acos(Et((n*n+o*o-c*c)/(2*n*o),-1,1));return[a,f,-(a+f)+s]}function yn(t,e,n,o){return[-n*Math.cos(t)-o*Math.cos(t+e),-n*Math.sin(t)-o*Math.sin(t+e)]}var vn={thigh:-1.36,knee:1.83,pelvis:.7,chest:.8};function Fa(t,[e,n,o,s],c,r=0){let i={thigh:vn.thigh*t,knee:vn.knee*t,pelvis:vn.pelvis*t,chest:vn.chest*t},[a,f,l]=c.map(([,z,B])=>[z,B]),u=([z,B],C)=>[z*Math.cos(C)-B*Math.sin(C),z*Math.sin(C)+B*Math.cos(C)],[d,v]=yn(i.thigh,i.knee,o,s),x=u([e-a[0],-a[1]],i.pelvis),w=u([f[0]-a[0],f[1]-a[1]],i.pelvis),A=u([l[0]-f[0],l[1]-f[1]],i.pelvis+i.chest+r),k=v+x[1];return{...i,back:k,shoulder:[n-d-x[0]+w[0]+A[0],-k+w[1]+A[1]]}}var mr={up:{air:[[.02,.472],[.492,.976]],moves:[.211,.934],across:[.213,.826],rises:.524,falls:.631,clear:[.115,.13],hang:.615},down:{air:[[.032,.644],[.434,.98]],moves:[.307,.7],across:[.109,.867],rises:.327,falls:.532,clear:[.14,.087],hang:.6}},xn=.4,dr=.185,pl=t=>t>-xn?t:-xn-.1*(1-Math.exp((t+xn)/.1)),vl=(t,e)=>t>e?t:t<-e?0:(t+e)**2/(4*e);function xr(t,{far:e,rise:n,rail:o,slopes:s=[0,0],leg:c}){let[r,i,a,f]=c,{air:l,moves:u,across:d,rises:v,falls:x,clear:w,hang:A}=n<0?mr.down:mr.up,k=(T,q)=>Ae(Et((t-T)/(q-T),0,1)),z=e*k(u[0],u[1]),B=l.map(([T,q],N)=>{let F=Et((t-T)/(q-T),0,1),b=Ae(Et(F/v,0,1)),y=Ae(Et((F-x)/(1-x),0,1)),E=.6*N*k(T-.22,T)*(1-b),P=Math.max(o.high,n)+w[N];return{z:e*Ae(Et((F-d[0])/(d[1]-d[0]),0,1))+.17*(1-Math.cos(E))+i*(Math.sin(s[0])*(1-b)+Math.sin(s[1])*y),y:i+.17*Math.sin(E)+P*b*(1-y)+n*y,pitch:E+.12*b*(1-y)+s[0]*(1-b)+s[1]*y,loose:N*b*(1-y),stands:1-b*(1-y)}}),C=.985*(a+f),O=B.reduce((T,q)=>{let N=q.y+Math.sqrt(Math.max(0,C**2-(q.z-z)**2)),F=Math.max(0,.05-Math.abs(T-N))/.05;return Math.min(T,N)-.0125*F*F},r+n*k(.2,.9));return{hips:z,height:O,legs:B.map(({y:T,z:q,pitch:N,loose:F,stands:b})=>{let[y,E,P]=[0,0,0],_=wn(T-O,q-z,a,f,N);for(let j=0;j<4;j++)P+=b*vl(-xn-_[2],.25),y=i*(Math.cos(N+P)-Math.cos(N))+dr*(Math.sin(N+P)-Math.sin(N)),E=i*(Math.sin(N+P)-Math.sin(N))-dr*(Math.cos(N+P)-Math.cos(N)),_=wn(T+y-O,q+E-z,a,f,N+P);return[_[0],_[1],pl(_[2])*(1-F)+A*F]})}}var[gn,gr,Mr]=[.24,.13,.17],Aa=2*Math.sqrt(2*Mr/9.8),wr=gn+gr+Aa+.45;function yr(t){let e=gn+gr,n=e+Aa,o=Et((t-e)/Aa,0,1),s=(c,r)=>Ae(Et((t-c)/(r-c),0,1));return{bend:t<e?s(0,gn)*(1-.88*s(gn,e)):.12+.6*s(n-.04,n+.13)-.72*s(n+.13,n+.45),high:4*Mr*o*(1-o),point:s(e-.05,e+.08)*(1-s(n-.14,n))}}var Fe=1024,ka=11,br=16,bn=(t,e)=>(t[0]-e[0])**2+(t[1]-e[1])**2+(t[2]-e[2])**2,xl=`${at}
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
`,Fr=`
uniform vec4 uPlace;
uniform vec4 uTurn;
`,kr=`${Fr}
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
`,zr=`${Fr}
void writeMisty(vec3 color, float alpha, vec3 world) {
vec3 none = nothing();
bool within = uMist.w > 0.5;
float beyond = within ? smoothstep(-0.5, 1.5, 1.0 / gl_FragCoord.w - uMist.x) : 1.0;
writeColor(mix(uFog.rgb, color, exp(-uFog.w * length(uCamera.xyz - world))), alpha);
outColor.rgb = mix(outColor.rgb, none / (1.0 + max(max(none.r, none.g), none.b)),
beyond * min(0.8, uTurn.w * (0.4 + (within ? 0.6 : 2.5) * exp(-6.0 * max(world.y - uPlace.y, 0.0)))));
}
`,Er=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aPlace;
layout(location = 4) in vec4 aFace;
layout(location = 5) in vec4 aOpen;
layout(location = 6) in vec4 aKind;
${kr}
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
`,Tr=`
uniform sampler2D uSprays;
float cut(float a, vec2 uv) {
float level = max(0.0, log2(length(fwidth(uv)) * ${(Fe/Math.SQRT2).toFixed(1)}));
return clamp((a * (1.0 + 0.04 * level) - 0.5) / max(fwidth(a), 0.12) + 0.5, 0.0, 1.0);
}
`,gl=`
in vec2 vUv;
${Tr}
void main() {
if (cut(texture(uSprays, vUv).a, vUv) < 0.5) {
discard;
}
}
`,Ml=`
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
${Tr}${zr}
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
`,wl=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec4 aBark;
${kr}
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
`,yl=`
in vec3 vWorld;
in vec3 vNormal;
in vec4 vBark;
uniform vec3 uBark;
uniform vec3 uRim;
uniform float uStays;
${zr}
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
`,Ta={middle:.34,up:.535,down:.05,wide:.44,hollow:.02,masses:100,mass:.09,clumps:5,clump:.042,sprays:18,spray:.05,core:1500,dense:6.2,step:.028,twig:92e-5,taper:1.95,kinds:0},za={middle:.17,up:.63,down:.11,wide:.64,hollow:0,masses:44,mass:.16,clumps:5,clump:.085,sprays:12,spray:.115,core:420,dense:4.5,step:.05,twig:.0028,taper:2.5,kinds:4};function Ar(t,e,n){let o=[];for(let s=0;s<t;s++){let c=-1;for(let r=0;r<e;r++){let i=n(s),a=o.reduce((f,l,u)=>u<s?Math.min(f,bn(i.at,l.at)):f,9);a>c&&(c=a,o[s]=i)}}return o}function*bl(t,e){let{middle:n,up:o,down:s,wide:c,clump:r,step:i}=t,a=Go(e),f=()=>{let F=a()*2-1,b=a()*2*Math.PI,y=Math.sqrt(1-F*F);return[Math.cos(b)*y,F,Math.sin(b)*y]},l=(...F)=>_0(F.reduce((b,[y,E])=>x0(b,d0(y,E)),[0,0,0])),u=[0,1,0],d=([F,b,y])=>{let E=b>0?2.25:5;return(1+.13*(1-b*b)*T0(F*1.7+e,b*1.7,y*1.7))*((Math.hypot(F,y)/c)**E+(Math.abs(b)/(b>0?o:s))**E)**(-1/E)},v=Ar(t.masses,20,F=>{let b=F?f():u,y=t.mass*(.75+.5*a()),[E,P,_]=d0(b,d(b)*(F%4?1:.5));return{at:[E,n+P+(P<0?t.hollow*(1-(E*E+_*_)/c**2):0),_],out:b,size:y}}),x=Ar(t.masses*t.clumps,6,F=>{let{at:b,out:y,size:E}=v[F%v.length],P=l([f(),1],[y,.7],[u,.35]);return{at:x0(b,d0([P[0],P[1]*.8,P[2]],E)),out:P,size:r*(.75+.5*a())}}).filter(({at:F})=>F[1]>r*.35),w=Array.from({length:12},(F,b)=>{let y=1-(2*b+1)/12,E=Math.sqrt(1-y*y);return[Math.cos(b*2.39996)*E,y,Math.sin(b*2.39996)*E]}),A=w.reduce((F,[,b])=>F+.62+.38*b,0),k=new Float64Array(v.length*4),z=([F,b,y])=>{let E=0,[P,_,j]=[0,.001,0];v.forEach(({at:K,size:I},V)=>{let[W,r0,S]=[K[0]-F,K[1]-b,K[2]-y];k[V*4]=W,k[V*4+1]=r0,k[V*4+2]=S,k[V*4+3]=W*W+r0*r0+S*S-(I*1.15)**2});for(let K=0;K<12;K++){let[I,V,W]=w[K],r0=0;for(let H=0;H<k.length;H+=4){let J=k[H]*I+k[H+1]*V+k[H+2]*W,X=J*J-k[H+3];if(X>0){let u0=Math.sqrt(X);r0+=Math.max(0,J+u0)-Math.max(0,J-u0)}}let S=Math.exp(-t.dense*r0)*(.62+.38*V);E+=S,P+=I*S,_+=V*S,j+=W*S}return{seen:E/A,way:_0([P,_,j])}},B=[],C=(F,b,y,E,P,_,j,K)=>{let I=_0(pt(y,Math.abs(y[1])<.95?u:[1,0,0]));B.push([...F,t.spray*b,...y,Math.atan2(dt(E,I),dt(E,pt(I,y))),...P,Math.max(.03,_),t.kinds+a.int(4),j,K,a()])};yield;for(let{at:F,out:b,size:y}of x){for(let E=0;E<t.sprays;E++){let P=l([f(),1],[b,.45],[u,.4]),_=a(),[j,K,I]=x0(d0(P,2),d0(F,40)),V=y*(.2+.85*Math.sqrt(_))*(1+.2*T0(j,K,I)),W=x0(F,d0([P[0],P[1]*.7,P[2]],V)),{seen:r0,way:S}=z(W),H=r0*(.55+.45*Math.min(1,Math.max(0,.6+.7*P[1])))*(.5+.5*_);C(W,.75+.5*a(),l([P,.15+.85*_**2],[f(),1]),l([P,.7],[u,.45],[f(),.5]),l([S,.7],[P,.8]),H,1.25+.2*a(),a()**2)}yield}let O=[],T=(F,b)=>O.push({at:F,parent:b,load:0})-1;if(t===Ta){for(let F=0;F<13;F++)T([.004*Math.sin(F*.8+e),F*.0165-.02,.004*Math.cos(F*.7+e)],F-1);for(let F=0;F<6;F++)for(let b=1,y=12-F%3;b<=8;b++){let E=F?1.05+.4*(F*.37%1)-.115*b:1.45,P=[Math.cos(F*2.4+e)*Math.cos(E),Math.sin(E),Math.sin(F*2.4+e)*Math.cos(E)];y=T(x0(O[y].at,d0(l([P,1],[f(),.25]),i)),y)}}else for(let F=0;F<7;F++){let[b,y]=[Math.cos(F*2.4+e),Math.sin(F*2.4+e)];T([b*.12,.06,y*.12],T([b*.05,-.05,y*.05],-1))}let q=x.flatMap(({at:F,size:b})=>[0,.9].map(y=>({at:x0(F,d0(f(),y*b)),node:0,d:9})));for(let F=0,b=0;F<80&&q.length;F++){let y=new Map;q.forEach(E=>{for(let P=b;P<O.length;P++){let _=bn(E.at,O[P].at);_<E.d&&(E.d=_,E.node=P)}y.set(E.node,x0(y.get(E.node)||[0,0,0],_0(x0(E.at,d0(O[E.node].at,-1)))))}),b=O.length,y.forEach((E,P)=>T(x0(O[P].at,d0(l([_0(E),1],[f(),.35]),i)),P)),q=q.filter(E=>E.d>(i*1.4)**2||T(E.at,E.node)<0),yield}for(let F=O.length-1;F>=0;F--){let{load:b,parent:y}=O[F],E=O[y];O[F].r=Math.max(t.twig,b**(1/t.taper)),E&&(E.load+=O[F].r**t.taper,E.next=E.next&&E.next.r>=O[F].r?E.next:O[F])}let N=O.filter(({at:F,r:b})=>b<t.twig*6&&F[1]>r*2);for(let F=0;F<t.core;F++){let{at:b}=N[a.int(N.length)],y=F%2,E=x0(b,[0,-n,0]),P=l([_0(E),.3],[f(),1]),_=y?x0([0,n,0],d0(E,.55+.35*a())):x0(b,d0(P,t.spray*.5)),{seen:j,way:K}=z(_);C(_,y?1.8:1.2,P,l([_0(E),.8],[f(),1]),K,j*(y?.6:.8),1.15,0),F%32===0&&(yield)}for(let F=B.length-1;F>0;F--){let b=a.int(F+1);[B[F],B[b]]=[B[b],B[F]]}return{sprays:new Float32Array(B.flat()),wood:yield*El(O,z)}}function*El(t,e){let n=[],o=[],s=[],c=new Map;for(let a of t){let f=t[a.parent];if(f&&f.next===a)continue;let l=f?[{at:f.at,r:a.r}]:[],u=a.r>.016?26:a.r>.005?8:a.r>.0025?5:3,d=Math.max(4,Math.round(a.r*805)),v=0,x=null;for(let w=a,A=0;w;w=w.next)A=Math.max(w.r,A*(f||w.at[1]>.18?.86:.99)),l.push({at:w.at,r:A});l.forEach(({at:w,r:A},k)=>{let z=l[Math.max(0,k-1)].at,B=l[Math.min(l.length-1,k+1)].at,C=x0(d0(w,.5),d0(x0(z,B),.25)),O=_0(x0(B,d0(z,-1)));x=x||(Math.abs(O[1])<.9?[0,1,0]:[1,0,0]),x=_0(x0(x,d0(O,-dt(x,O))));let T=pt(O,x),q=f?0:Math.exp(-Math.max(0,C[1])/.042),N=f?0:Math.exp(-(((C[1]-.18)/.05)**2)),F=f?Math.min(f.r,A*(1+.7*Math.exp(-Math.sqrt(bn(C,f.at))/(.9*f.r)))):A,{seen:b}=e(C),y=Math.round(Math.log(A)/Math.log(1.5));v+=Math.sqrt(bn(w,z)),c.has(y)||c.set(y,[]);for(let E=0;E<=u;E++){let P=E/u*2*Math.PI,_=x0(d0(x,Math.cos(P)),d0(T,Math.sin(P))),j=q*(.85+(.35*Math.cos(3*P+1)+.3*Math.cos(5*P+2))*q);if(n.push(...x0(C,d0(_,F*(1+j+.2*N+.12*T0(_[0]*1.6,C[1]*14,_[2]*1.6+a.r*900))))),o.push(..._0(x0(_,[0,q*.6,0]))),s.push(E/u*d,v,d,b*(1-.6*q)),k&&E){let K=n.length/3-1,I=K-u-1;c.get(y).push(I-1,I,K-1,I,K,K-1)}}}),yield}let r=[...c].sort((a,f)=>f[0]-a[0]),i=0;return{positions:new Float32Array(n),normals:new Float32Array(o),extra:new Float32Array(s),indices:new Uint32Array(r.flatMap(([,a])=>a)),upTo:r.map(([a,f])=>[1.5**a,i+=f.length])}}var Al={positions:new Float32Array([-1,0,0,1,0,0,-1,.5,1,1,.5,1,-1,1,0,1,1,0]),normals:new Float32Array(18),indices:new Uint16Array([0,1,3,0,3,2,2,3,5,2,5,4]),extra:null};function*Cr(){let t=[];for(let e of[Ta,za])for(let n=0;n<2;n++)t.push({shape:e,...yield*bl(e,e.kinds*2+3+n)});return t}function Dr(t,{trees:e,bushes:n},o){let{gl:s}=t,c=(u,d,v,x,w,A,k=0)=>({model:o.filter(z=>z.shape===u)[d%2],place:v,turn:[Math.cos(x)*w,Math.sin(x)*w,A,k],bushy:u===za,stays:1}),r=[...e.map(([u,d,v,x,w,A,k],z)=>c(Ta,z,[u,d,v,x],A,.93+.1*(z*.37%1),w,k)),...n.map(([u,d,v,x,w],A)=>c(za,A,[u,d,v,x*1.3],A*2.4,.85+.35*(A*.41%1),0,w))],i={},a=new Float32Array(3),f=null;function l(){s.activeTexture(s.TEXTURE0+ka);let u=mt(s,{width:Fe,height:Fe,internalFormat:s.RGBA8,format:s.RGBA,type:s.UNSIGNED_BYTE,filter:s.LINEAR_MIPMAP_LINEAR}),d=Vt(s,u),{program:v}=Ut(s,Ct(s,Eo,xl));s.bindFramebuffer(s.FRAMEBUFFER,d),s.viewport(0,0,Fe,Fe),[s.DEPTH_TEST,s.CULL_FACE,s.BLEND].forEach(w=>s.disable(w)),s.useProgram(v),s.bindVertexArray(null),s.drawArrays(s.TRIANGLES,0,3),s.bindFramebuffer(s.FRAMEBUFFER,null),s.deleteFramebuffer(d),s.deleteProgram(v),s.generateMipmap(s.TEXTURE_2D);let x=s.getExtension("EXT_texture_filter_anisotropic");return x&&s.texParameterf(s.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,4),u}return{rim:a,shelter:(u,d)=>r.reduce((v,{place:x,bushy:w})=>{let A=((u-x[0])**2+(d-x[2])**2)/x[3]**2;return v*(1-(w?.75*Math.exp(-A/.55):.5*Math.exp(-A/.16)+.42*Math.exp(-A/.012)))},1),clear(u){let{eye:d,center:v,projection:x}=t.camera,w=[0,1,2].map(k=>v[k]-d[k]),A=Math.hypot(...w);r.forEach(k=>{let{place:z,bushy:B}=k,[C,O]=B?[.4,.62]:[.56,.47],T=[z[0]-d[0],z[1]+C*z[3]-d[1],z[2]-d[2]],q=T.reduce((y,E,P)=>y+E*w[P]/A,0),N=Math.sqrt(Math.max(0,T.reduce((y,E)=>y+E*E,0)-q*q))-O*z[3],b=q<.74*A&&N<(B?0:.7*Math.max(0,q)/x[0])?0:1;k.stays=u?Math.min(1,Math.max(0,k.stays+Math.sign(b-k.stays)*u/.5)):b})},dress(u){Object.entries({leaf:"#778d4e",young:"#b4c262",shrub:"#64893f",shoot:"#a3bf5c",bark:"#857b6e"}).forEach(([d,v])=>{i[d]=jt(v,[]).map((x,w)=>x*(u?[.36,.52,.62][w]:1))})},gpu(){let u={uSprays:ka};f={atlas:l(),leaf:t.program({vertex:Er,fragment:Ml,samplers:u}).color,shade:t.program({vertex:`#define SHADOW
${Er}`,fragment:gl,samplers:u}).color,bark:t.program({vertex:wl,fragment:yl,shadow:!0})},o.forEach(d=>{d.limbs=nt(s,d.wood),d.leaves=nt(s,Al,{buffer:Bt(s,s.ARRAY_BUFFER,d.sprays),stride:br*4,attributes:[3,4,5,6].map((v,x)=>({location:v,size:4,offset:x*16}))})})},draw(u,d=.65){let v=u==="shadow",x=u==="reflection",{eye:w,projection:A}=t.camera,k=({program:O,uniforms:T})=>(s.useProgram(O),s.uniform3fv(T.uBark||null,i.bark),s.uniform3fv(T.uRim||null,a),T),z=O=>t.renderHeight*.5*A[5]*O[3]/Math.max(.1,Math.hypot(w[0]-O[0],w[1]-O[1],w[2]-O[2])),B=k(v?f.bark.shadow:f.bark.color),C=r.filter(({stays:O})=>v||O>0);C.forEach(({model:O,place:T,turn:q,stays:N})=>{let F=(u==="color"?.25:1)/z(T),b=0;for(let[y,E]of O.wood.upTo)b=y>=F||!b?E:b;s.uniform4fv(B.uPlace,T),s.uniform4fv(B.uTurn,q),s.uniform1f(B.uStays||null,N),N<1&&u==="color"&&s.enable(s.SAMPLE_ALPHA_TO_COVERAGE),lt(s,O.limbs,0,b),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE)}),B=k(v?f.shade:f.leaf),s.activeTexture(s.TEXTURE0+ka),s.bindTexture(s.TEXTURE_2D,f.atlas),s.uniform1f(B.uHard||null,x?1:0),s.disable(s.CULL_FACE),u==="color"&&s.enable(s.SAMPLE_ALPHA_TO_COVERAGE),C.forEach(({model:O,place:T,turn:q,bushy:N,stays:F})=>{let b=O.sprays.length/br,y=v?d:Math.min(1.1,Math.max(.33,z(T)/400))*(x?.4:1);s.uniform4fv(B.uPlace,T),s.uniform4fv(B.uTurn,q),s.uniform1f(B.uStays||null,F),s.uniform3fv(B.uLeaf||null,N?i.shrub:i.leaf),s.uniform3fv(B.uYoung||null,N?i.shoot:i.young),s.uniform2f(B.uWide,1/Math.sqrt(Math.min(1,.93*y)),1/(b*y)),lt(s,O.leaves,Math.ceil(b*Math.min(1,y)))}),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.enable(s.CULL_FACE)}}}var En=16,Ca=768,Da=144,Ir=.36,Fl=.62,Ia=8,At=t=>t.toFixed(4),kl=(t,e)=>`
layout(location = 0) in vec3 aPosition;
uniform vec3 uBoat;
out vec3 vWater;
out vec3 vSide;
${t}
${$s}
void main() {

float x = aPosition.x * ${At(h0.length*1.2)};
float out1 = (aPosition.z * 0.5 + 0.5) * ${At(Fl)};
vec3 p = vec3(x, 0.0, hullSide(vec2(x, 0.0)) + out1);
vec2 slope = slopeOf(uBoat.xz + p.xz * ${At(e)});
vec3 r = reflect(-uLightDir.xyz, normalize(vec3(-slope.x, 1.0, -slope.y)));
float near = max(-r.z, 0.08);
float t = out1 / near;
for (int i = 0; i < 4; i++) {
vec3 q = p + r * t;
t = max(t + 0.8 * (q.z - hullSide(q.xy)) / near, 0.0);
}
vWater = p;
vSide = p + r * t;
gl_Position = vec4(vSide.x / ${At(h0.length)}, vSide.y / ${At(Ir)} * 2.0 - 1.0, 0.0, 1.0);
}
`,zl=`
in vec3 vWater;
in vec3 vSide;
out vec4 outColor;
void main() {
float before = length(cross(dFdx(vWater), dFdy(vWater)));
float after = length(cross(dFdx(vSide), dFdy(vSide)));
outColor = vec4(min(before / max(after, 1e-12), ${At(Ia)}) / ${At(Ia)});
}
`,Sr=(t,e)=>`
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

float high = (vWorld.y - ${At(t)}) / ${At(e)};
float ragged = 0.016 * (noise3(vec3(p.x * 9.0, 2.0, p.z)) - 0.5) + 0.007 * (noise3(vec3(p.x * 60.0, 3.0, p.z)) - 0.5);
float stain = smoothstep(0.05, 0.012, p.y + ragged);
float wet = smoothstep(0.024, 0.01, high + ragged);
colour.rgb *= mix(vec3(1.0), vec3(0.4, 0.46, 0.36), 0.8 * stain) * mix(1.0, 0.72, wet);
colour.a = mix(colour.a, 0.14, wet);
detailed.x += 0.5 * brush - 0.8 * chips;
paint = colour.rgb * detailed.y;
}
vec3 finish(vec3 n, vec3 v, float shadow) {
float high = (vWorld.y - ${At(t)}) / ${At(e)};
if (vMaterial != 0 || vLocal.z < 0.0 || high < 0.0) {
return vec3(0.0);
}



vec2 q = vec2(vLocal.x / ${At(2*h0.length)} + 0.5, high / ${At(Ir)});
vec2 texels = fwidth(q) * vec2(${Ca}.0, ${Da}.0);
float net = textureLod(uGlimmer, q, max(1.0, log2(max(texels.x, texels.y)))).r * ${At(Ia)};
return paint / PI * uLightColor.rgb * uLightDir.w * uLightDir.y * net * 0.14;
}
`;function Lr(t,{water:e,samplers:n,set:o,grid:s,scale:c}){let{gl:r}=t,i=null;return{gpu(){let a=mt(r,{width:Ca,height:Da,internalFormat:r.RGBA8,format:r.RGBA,type:r.UNSIGNED_BYTE,filter:r.LINEAR_MIPMAP_LINEAR});i={texture:a,framebuffer:Vt(r,a),program:Ct(r,`${at}${Ge}${kl(e,c)}`,`${at}${zl}`,n),mesh:nt(r,s),ready:!1},r.bindFramebuffer(r.FRAMEBUFFER,null)},draw(a,f,l){i.ready||(Ut(r,i.program),i.ready=!0);let u=i.program.uniforms;r.bindFramebuffer(r.FRAMEBUFFER,i.framebuffer),r.viewport(0,0,Ca,Da),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.useProgram(i.program.program),r.uniform3f(u.uBoat,a,f,l),o(u),r.disable(r.DEPTH_TEST),r.disable(r.CULL_FACE),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE),lt(r,i.mesh),r.disable(r.BLEND),r.activeTexture(r.TEXTURE0+En),r.bindTexture(r.TEXTURE_2D,i.texture),r.generateMipmap(r.TEXTURE_2D)},bind(){r.activeTexture(r.TEXTURE0+En),r.bindTexture(r.TEXTURE_2D,i.texture)}}}var Xt=1024,Br=.62,Sa=12,Pr=15e3,An=81,Tl=9,Rr=8,_r=`
float next(inout uint seed) {
seed = seed * 747796405u + 2891336453u;
uint word = ((seed >> ((seed >> 28u) + 4u)) ^ seed) * 277803737u;
return float((word >> 22u) ^ word) / 4294967296.0;
}
vec2 heading(float a) {
return vec2(sin(a), cos(a));
}
`,Cl=`${at}
out vec3 vAt;
flat out vec4 vKind;
flat out vec2 vWay;
${_r}
void main() {
int id = gl_InstanceID / 4;
uint seed = uint(id) * 7919u + 17u;
float level = float(id) / ${Pr}.0;
float side = float(gl_VertexID % 2) * 2.0 - 1.0;
float t = float(gl_VertexID / 2) / 5.0;

uint tuft = uint(next(seed) * ${An}.0);
uint grown = tuft * 104729u + 5u;
vec2 heart = (vec2(float(tuft % ${Math.sqrt(An)}u), float(tuft / ${Math.sqrt(An)}u)) + vec2(next(grown), next(grown))) / ${Math.sqrt(An)}.0;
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
`,Dl=`${at}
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
`,qr=`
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
`,Or=`${qr}
uniform sampler2D uTurf;
struct Turf {
vec3 albedo;
float light;
vec3 n;
};
Turf turf(vec2 p, vec3 s) {
vec2 q = vec2(0.8 * p.x - 0.6 * p.y, 0.6 * p.x + 0.8 * p.y);
vec4 a = texture(uTurf, p / ${Br.toFixed(3)});
vec4 b = texture(uTurf, q / ${(Br*1.27).toFixed(3)} + 0.37);
float which = smoothstep(-0.12, 0.12, noise(p * 6.5 + 2.0) - 0.5 + 0.35 * (b.a - a.a));
vec2 tilt = mix(a.rg * 2.0 - 1.0, mat2(0.8, -0.6, 0.6, 0.8) * (b.rg * 2.0 - 1.0), which);
float light = mix(a.a, b.a, which) / 0.75;
return Turf(blade(light, mix(a.b, b.b, which), s), light, normalize(vec3(tilt.x, 0.85, tilt.y)));
}
`,Il=t=>`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aTuft;
layout(location = 4) in vec4 aKind;
uniform float uWind;
uniform float uWide;
out vec3 vColor;
out float vAcross;
out float vThere;
${ms}${t}${qr}${_r}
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
`,Sl=`
in vec3 vColor;
in float vAcross;
in float vThere;
void main() {
writeFading(vColor * (1.0 + 0.14 * (smoothstep(0.35, 0.0, abs(vAcross)) - 0.4) * (1.0 - smoothstep(0.3, 1.0, fwidth(vAcross)))), vThere, 1.0);
}
`;function Ll(){let t=[],e=[];for(let n=0;n<Tl;n++){let o=n*5;t.push(-1,0,n,1,0,n,-1,.5,n,1,.5,n,0,1,n),e.push(o,o+1,o+2,o+2,o+1,o+3,o+2,o+3,o+4)}return{positions:new Float32Array(t),normals:new Float32Array(t.length),indices:new Uint16Array(e),extra:null}}function Nr(t,{land:e,tufts:n}){let{gl:o}=t,s={},c=null;function r(){o.activeTexture(o.TEXTURE0+Sa);let a=mt(o,{width:Xt,height:Xt,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,filter:o.LINEAR_MIPMAP_LINEAR,wrap:o.REPEAT}),[f,l]=[o.createFramebuffer(),o.createFramebuffer()],u=o.createRenderbuffer(),{program:d}=Ut(o,Ct(o,Cl,Dl));o.bindRenderbuffer(o.RENDERBUFFER,u),o.renderbufferStorageMultisample(o.RENDERBUFFER,Math.min(4,o.getParameter(o.MAX_SAMPLES)),o.RGBA8,Xt,Xt),o.bindFramebuffer(o.FRAMEBUFFER,l),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,a,0),o.bindFramebuffer(o.FRAMEBUFFER,f),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,u),o.viewport(0,0,Xt,Xt),[o.DEPTH_TEST,o.CULL_FACE,o.BLEND].forEach(x=>o.disable(x)),o.clearColor(.5,.5,.9,.07),o.clear(o.COLOR_BUFFER_BIT),o.useProgram(d),o.bindVertexArray(null),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,12,Pr*4),o.bindFramebuffer(o.READ_FRAMEBUFFER,f),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,l),o.blitFramebuffer(0,0,Xt,Xt,0,0,Xt,Xt,o.COLOR_BUFFER_BIT,o.NEAREST),o.bindFramebuffer(o.FRAMEBUFFER,null),o.deleteFramebuffer(f),o.deleteFramebuffer(l),o.deleteRenderbuffer(u),o.deleteProgram(d),o.generateMipmap(o.TEXTURE_2D);let v=o.getExtension("EXT_texture_filter_anisotropic");return v&&o.texParameterf(o.TEXTURE_2D,v.TEXTURE_MAX_ANISOTROPY_EXT,4),a}let i=a=>{o.uniform3fv(a.uLeaf,s.leaf),o.uniform3fv(a.uYoung,s.young),o.uniform3fv(a.uStraw,s.straw)};return{samplers:{uTurf:Sa},dress(a){Object.entries({leaf:"#7d8f35",young:"#afbd52",straw:"#c8b47c"}).forEach(([f,l])=>{s[f]=jt(l,[]).map((u,d)=>u*(a?[.36,.52,.62][d]:1))})},gpu(){let a=Ll();c={tile:r(),program:t.program({vertex:Il(e),fragment:Sl,samplers:{uGround:8}}).color,tufts:n.map(f=>({count:f.length/Rr,mesh:nt(o,a,{buffer:Bt(o,o.ARRAY_BUFFER,f),stride:Rr*4,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16}]})}))}},bind(a){o.activeTexture(o.TEXTURE0+Sa),o.bindTexture(o.TEXTURE_2D,c.tile),i(a)},draw(a){let{program:f,uniforms:l}=c.program,u=Math.min(1,Math.max(.3,t.renderHeight/700));o.useProgram(f),i(l),o.uniform1f(l.uWind,t.still?0:.5),o.uniform1f(l.uWide,1/Math.sqrt(u)),o.disable(o.CULL_FACE),c.tufts.slice(0,a==="reflection"?1:2).forEach(({mesh:d,count:v})=>lt(o,d,Math.ceil(v*u))),o.enable(o.CULL_FACE)}}}function Bl(t){let e=new Uint16Array(16384).fill(32768),n=new Uint16Array(16384).fill(32768),o=5,s=4294967295,c=(t[1]<<24|t[2]<<16|t[3]<<8|t[4])>>>0;function r(a){let f=e[a]+n[a]>>>5||1,l=(s>>>12)*f,u=0;for(c<l?(s=l,e[a]+=65535-e[a]>>4,n[a]+=65535-n[a]>>7):(c-=l,s-=l,e[a]-=e[a]>>4,n[a]-=n[a]>>7,u=1);s<16777216;)s=s<<8>>>0,c=(c<<8|t[o++])>>>0;return u}function i(a){let f=0;for(let l=0;l<a;l++){s>>>=1;let u=c>=s?1:0;for(c-=u*s,f=f*2+u;s<16777216;)s=s<<8>>>0,c=(c<<8|t[o++])>>>0}return f}return{bit:r,raw:i,...Rl(r,i)}}function Rl(t,e){let n=(c,r,i=0)=>{let a=1;for(let f=r-1;f>=0;f--)a=a*2+t(c+a,i>>f&1);return a-(1<<r)};return{tree:n,number:(c,r=0)=>{let i=Math.abs(r),a=n(c,4,32-Math.clz32(i));if(a===0)return 0;let f=t(c+16,r<0?1:0),l=1;return a>1&&(l=2+t(c+16+a,i>>a-2&1),a>2&&(l=l*2**(a-2)+e(a-2,i&2**(a-2)-1))),f?-l:l},step:(c=0)=>{let r=new Float32Array([c]),i=new Uint32Array(r.buffer);return i[0]=e(32,i[0]),r[0]}}}var Pl=0,_l=1,ql=2,Ol=3;var Hr=0,Ba=Hr+400*8,Gr=Ba+32,Wr=Gr+4,Kr=Wr+2*258,Ur=Kr+2;function Nl(t,e,n,o,s){let c=new(n>65535?Uint32Array:Uint16Array)(o*3),r=new Int32Array(n*3),i=new Uint8Array(n),[a,f,l,u]=[0,1,2,3].map(()=>new Int32Array(s)),d=new Int32Array(n).fill(-1),v=0,x=0,w=0,A=0,k=(C,O,T,q)=>(a[x]=C,l[x]=O,f[x]=T,u[x]=q,d[C]=x,x++),z=(C,O,T)=>{c[w*3]=C,c[w*3+1]=O,c[w*3+2]=T,i[C]+=1,i[O]+=1,i[T]+=1,w+=1},B=(C,O,T)=>(r[v*3]=C,r[v*3+1]=O,r[v*3+2]=T,v++);for(let C=0;w<o;){let O=e&&e.begin(v),T=[];for(let b=0;b<3;b++){let y=b?T[b-1]:Math.max(0,v-1);T.push(t.bit(Gr+b,e&&(O[b]===-1?1:0))?B(b?T[0]:y,y,b?T[0]:y):v-1-t.number(Ba,e&&v-1-O[b]))}let[q,N,F]=T;for(z(q,N,F),k(q,x+2,x+1,F),k(N,x-1,x+1,q),k(F,x-1,x-2,N);C<x;C++)for(;a[C]>=0;){let b=f[C],y=l[C],[E,P]=[a[C],a[b]],_=b>C?a[f[b]]:-1,j=y>C?a[y]:-1,K=t.tree(Hr+8*(A+5*(Math.min(9,i[E])+10*Math.min(7,i[P]))),3,e&&e.step(E,P,_,j,v));if(A=K,K===Pl)break;if(K===_l){let I=B(E,P,u[C]);z(P,E,I),f[C]=l[b]=k(I,C,b,E),u[C]=P}else if(K===ql){let I=f[b];z(P,E,a[I]),a[b]=-1,f[C]=I,l[I]=C,u[C]=P,I===y&&(a[C]=a[I]=-1)}else if(K===Ol)z(P,E,a[y]),a[C]=-1,f[y]=b,l[b]=y,u[y]=E;else{let I=v-1-t.number(Ba,e&&v-1-e.old),V=d[I];if(z(P,E,I),V>=0&&a[V]===I){let W=k(I,l[V],b,E);f[l[W]]=W,l[b]=W,f[C]=V,l[V]=C}else f[C]=l[b]=k(I,C,b,E);u[C]=P}}}return{indices:c,from:r,count:x}}function Ul(t,e){let n=new Float64Array(t.length);for(let o=0;o<e.length;o+=3){let s=e[o]*3,c=e[o+1]*3,r=e[o+2]*3,i=t[c]-t[s],a=t[c+1]-t[s+1],f=t[c+2]-t[s+2],l=t[r]-t[s],u=t[r+1]-t[s+1],d=t[r+2]-t[s+2],v=a*d-f*u,x=f*l-i*d,w=i*u-a*l;n[s]+=v,n[s+1]+=x,n[s+2]+=w,n[c]+=v,n[c+1]+=x,n[c+2]+=w,n[r]+=v,n[r+1]+=x,n[r+2]+=w}return n}var La=255;var Hl=1,Gl=2;function*Wl(t,e=null){let n=t.raw(20,e&&e.vertices),o=t.raw(20,e&&e.triangles),s=t.raw(21,e&&e.nodes),{indices:c,from:r,count:i}=Nl(t,e,n,o,s),a={indices:c},f=0;e&&e.wound(i),yield;let l=[],u=(A,k,z,B)=>{let C=t.step(e&&e.steps[A][z]),O=t.raw(1,e&&(e.roots.includes(A+z)?1:0)),T=t.raw(2,e&&e.way(A,z,r,C,l)),q=T===Gl?l[z]:null,N=new Int32Array(n),F=Ur+512*f,b=0;for(let y=0;y<n;y++){let E=r[y*3],P=r[y*3+1],_=r[y*3+2],j=T===Hl?N[E]+N[P]>>1:N[E]+N[P]-N[_]+(q?q[y]-q[E]-q[P]+q[_]:0),K=t.number(F+32*Math.min(15,b),e&&Math.round(e.value(A,y*k+z)/C)-j);N[y]=j+K,b=b+32-Math.clz32(Math.abs(K))+1>>1}for(let y=0;y<n;y++){let E=N[y]*C;B[y*k+z]=O?E*Math.abs(E):E}return f+=1,N};function*d(A,k,z=[]){let B=new Float32Array(n*k);for(let C=0;C<k;C++)z[C]=u(A,k,C,B),yield;return B}a.positions=yield*d("positions",3,l);let v=Ul(a.positions,c),x=Ur+512*f;a.normals=new Float32Array(n*3),f+=2;let w=0;for(let A=0;A<n;A++){let[k,z,B]=[v[A*3],v[A*3+1],v[A*3+2]],C=Math.sqrt(k*k+z*z+B*B);C>0?(k/=C,z/=C,B/=C):z=1;let O=B>=0?1:-1,T=-1/(O+B),q=k*z*T,N=[1+O*k*k*T,O*q,-O*k],F=[q,O+z*z*T,-z],b=e&&e.lean(A,[k,z,B],N,F,La),y=t.bit(Kr,e&&(b[2]<0?1:0))?-1:1,E=t.number(x+32*Math.min(15,w),e&&b[0]),P=t.number(x+32*(16+Math.min(15,w)),e&&b[1]),[_,j]=[E/La,P/La],K=y*Math.sqrt(Math.max(0,1-_*_-j*j));w=w+32-Math.clz32(Math.abs(E)+Math.abs(P))>>1,a.normals[A*3]=_*N[0]+j*F[0]+K*k,a.normals[A*3+1]=_*N[1]+j*F[1]+K*z,a.normals[A*3+2]=_*N[2]+j*F[2]+K*B}yield,a.extra=new Float32Array(n*4);for(let A=0;A<2;A++)for(let k=0;k<n;k++){let z=[0,1].map(O=>a.extra[r[k*3+O]*4+A]),B=e&&e.value("extra",k*4+A),C=Wr+A*258;a.extra[k*4+A]=t.bit(C,e&&(B===z[0]?0:1))===0?z[0]:z[1]!==z[0]&&t.bit(C+1,e&&(B===z[1]?0:1))===0?z[1]:t.tree(C+2,8,B||0)}u("extra",4,2,a.extra),u("extra",4,3,a.extra),yield;for(let[A,k]of[["skin",4],["flow",3],["open",1],["dense",1]])a[A]=t.raw(1,e&&(e.steps[A]?1:0))?yield*d(A,k):null;return a}var Kl=8;function*Jr(t){let e=Bl(t.subarray(Kl)),n=[];for(let o=e.raw(4);o>0;o--)n.push(yield*Wl(e));return n}var Jl=import.meta.url.replace(/gl\/(?:chunks\/)?[^/]*$/,"");async function $r(t){let e=await fetch(new URL(t,Jl));if(!e.ok)throw new Error(`${t}: ${e.status}`);return new Uint8Array(await e.arrayBuffer())}function*ke(t){return fa(yield*Jr(t))}var $l=()=>new Promise(t=>{let{port1:e,port2:n}=new MessageChannel;e.onmessage=()=>{e.close(),t()},n.postMessage(null)});async function jr(t){let e=performance.now(),n=t.next();for(;!n.done;)performance.now()-e>6&&(await $l(),e=performance.now()),n=t.next();return n.value}function jl(t,e){let n=Go(t),o=Array.from({length:6},()=>{let a=n()*1.6-.8,f=n()*2*Math.PI,l=Math.sqrt(1-a*a);return{way:[Math.cos(f)*l,a,Math.sin(f)*l],at:.7+.28*n()}}),s=a=>{let[f,l,u]=a,d=1+.2*T0(f*1.1+t,l*1.1,u*1.1)+.1*T0(f*2.7,l*2.7+t,u*2.7)+.035*T0(f*6.5,l*6.5,u*6.5+t);return o.forEach(({way:v,at:x})=>{let w=dt(a,v);if(w>.1){let A=x/w,k=Math.max(0,.14-Math.abs(d-A))/.14;d=Math.min(d,A)-k*k*.035}}),d0(a,d)},c=Ho(1,e,Math.round(e/1.5)),{positions:r,normals:i}=c;for(let a=0;a<r.length;a+=3){let f=_0([r[a],r[a+1],r[a+2]]),l=_0(pt(f,Math.abs(f[1])<.9?[0,1,0]:[1,0,0])),u=pt(f,l),d=(x,w)=>s(_0(f.map((A,k)=>A+x[k]*w))),v=x=>{let[w,A]=[d(x,.03),d(x,-.03)];return w.map((k,z)=>k-A[z])};r.set(s(f),a),i.set(_0(pt(v(l),v(u))),a)}return c}function*Vl({stones:t,cattails:e}){let n=[3,8,14,21,27,35],o=[];for(let[s,[c,r,i,a,f,l,u]]of t.entries())o.push([jl(n[s%n.length],Math.max(12,Math.round(112*Math.sqrt(l)))),{at:[c,r,i],scale:[a,f,l],turn:[.25*Math.sin(u*3),u,.2*Math.cos(u*5)]},[0,0]]),yield;return e.forEach(([s,c,r,i,a,f])=>{let l=Math.sin(f)*a,u=Math.cos(f)*a,d=v=>[s+l*v*v,c+i*v,r+u*v*v];o.push([Rt([d(0),d(.45),d(.8),d(1.12)],[.0034,.003,.0024,8e-4],6),{},[0,1]],[Rt([d(.755),d(.765),d(.85),d(.94),d(.95)],[.004,.0082,.0088,.0082,.003],9),{},[0,2]]);for(let v=0;v<4;v++){let x=Fo(i*(.72+.13*((v*.37+a*40)%1)+.12*(v%2)),.0062,.3+.55*((v*.61+f)%1),-.3,0,8,2).sheet;o.push([x,{at:[s,c,r],turn:[0,f+1.7*v+.6,0]},[0,1]])}}),Ht(o)}function Yl({flowers:t}){let e=Fo(.0098,.0021,.25,.1,0,3,1).sheet,n=Fo(.0085,.0052,.5,.6,0,3,2).sheet,o=Ho(1,6,4),s=[];return t.forEach(([c,r,i,a,f],l)=>{let[u,d]=[Math.sin(l*2.1)*.012,Math.cos(l*2.1)*.012],v=[c+u,r+a,i+d],x=f?5:13;s.push([Rt([[c,r,i],[c+u*.4,r+a*.6,i+d*.4],v],[.0013,.0011,9e-4],4),{},[0,1]]);for(let w=0;w<x;w++)s.push([f?n:e,{at:v,turn:[f?.75:1.32,w/x*2*Math.PI,0]},[0,f?4:3]]);s.push([o,{at:[v[0],v[1]+(f?.0015:6e-4),v[2]],scale:f?.0018:[.0034,.0019,.0034]},[0,4]])}),Ht(s)}var Xl=t=>`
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
`,Fn={*meshes(t){let e=yield*Vl(t);return yield,[e,Yl(t)]},create:(t,[e,n],o)=>[it(t,e,{twoSided:!0,skin:Xl(o)}),it(t,n,{twoSided:!0,reflected:!1})],dress(t,e){let n=o=>jt(o,[]).map((s,c)=>s*(e?[.36,.52,.62][c]:1));t.material(0,{color:e?[.42,.52,.66]:[1,1,1],roughness:.88}),t.material(1,{color:n("#6f8038"),roughness:.55,translucency:.5}),t.material(2,{color:n("#49331f"),roughness:.95,sheen:.4,detail:[3,260,6e-4,0]}),t.material(3,{color:n("#f4f3ec"),roughness:.6,translucency:.5}),t.material(4,{color:n("#ffd400"),roughness:.4,translucency:.3})}};var Ra=96e3,Te=[0,.855,.68],Zr=(t,e,n)=>[Te[0]+t,Te[1]+e,Te[2]+n],kn={outer:.0125,inner:.0165,upper:.0062,lower:.0068,rows:[[-2e-4,1e-4,10],[3e-4,6e-4,10],[.0016,9e-4,10],[.0016,9e-4,11],[.0028,8e-4,11],[.0046,3e-4,11],[.0075,-.0055,11]]},Vr={at:t=>Zr(.0387*t,.0012,-.0032),radius:.0115,axis:t=>[.2*t,.2,.9592],slant:.5},Yr=[[1,0,[0,.59,0]],[2,1,[0,.64,.22],.1],[3,2,[0,.82,.515],.05],[4,3,Zr(0,-.05,-.045),.01],[5,1,[.085,.54,.2],.07],[6,5,[.08,.15,.235],.03],[7,1,[-.085,.54,.2],.07],[8,7,[-.08,.15,.235],.03],[9,1,[.08,.59,-.2],.08],[10,9,[.093,.415,-.135],.05],[13,10,[.085,.235,-.32],.03],[11,1,[-.08,.59,-.2],.08],[12,11,[-.093,.415,-.135],.05],[14,12,[-.085,.235,-.32],.03],[15,1,[0,.67,-.29],.04]];var Kt=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],Xr=(t,e,n)=>[0,1,2].map(o=>t[o]**(1-n)*e[o]**n),ze=t=>jt(t,[]),Ql="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_",Zl=["BxrfecBEAvgfdDEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DSROonnBSROonnBLKHmmlBPNLfeeFxwvffeExwvffeEKIFggeDAyvgfeAvutddcBvutddcBzzxeeeBzzxeeeB","BxrfecBBxrfecBEAvgfdDEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DSROonnBSROonnBLKHmmlBPNLfeeFuts888Clkk555BGEBbaaGsrp998Eoooa99CzzxeeeBzzxeeeBzzxeeeB","rmiecaBBxrfecBBxrfecBEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DNLI666ISQMkkjEEDBddcEFEDggfCtts887Eqqp665DAyxaa9Dusr988Ctsr777EzzxeeeBzzxeeeBzzxeeeB","rmiecaBrmiecaBBxrfecBBxrfecBEAvgfdDEAvgfdDDAwdcbCywtbaaBxvt998Cyxv998CFEAcbaDJIEfedDFECccbBEDB888EDCB999BIHF888CEDB888Auts555DPNL777DHGEddcEHGEfeeDrrr888Donn888Bxwu999FGDAhgfDyxvddcByxvddcByxvddcBzzxeeeB","zvqigeGrmiecaBrmiecaBBxrfecBBxrfecBICvigdzHCvigdCyuqdbaBvtqa98AyvsdcbBHEAfedCGFCcbbDzywaaaCCBzaaaDFECbbbEFECbbbFDCBaaaCAzyaaaCuutaaaCCAxcbbDIGDffeEvvu888Cxxw999Czyw887FJFAigfDvspcbazvspcbazAxsfdbCAxsfdbC","zvqigeGzvqigeGrmiecaBrmiecaBExrkheCxsmhebBAvqgebyEztgecCBxrhfcDEzugecBJEzdcaEGCxedbDEAwddbEHDzgfeDJFBgfdDIFAdcbEDAwaa9FDCAbbaCEDBkkjDJGCihgBIFAfedDywuaa9CCyvaa9EFAxcbaFBxucbaEBxtgfcCAxsfdbCAxsfdbCAxsfdbC","zvqigeGzvqigeGzvqigeGsnifc9CExpmidBAunjgdAwrmhebBEyrgdbBDxqlheBLEwqnjBGCwljgDFAuedbEKFAljgDRLEnliDTNGigeCMHBfdbEGCydcbEHFAfecGMKFmljFMIEhgeCIEzljhCJFCdcbEHBugecEMExhfcEJCvgebDKGAfdcGPJDljhCPJDljhCHAtolhD","CysolhBCysolhBCysolhBysmheaxwqjjfbzBunkgcCwsmfc9Dwsndb8zDwogeaGIBtplgyNHArnkDLExnkgDOIApmjBQKCjheCQKDkigEPIBhfdENHzjheDKGzkifFQMFnljHMHBljhCOJDpnlCNHBmkhCMDuokgCQEvnjfCPGwifcFKFzecaDTMEmkhEIDwmjgBHAtolhD","HCwlkiCHCwlkiCHCwlkiCGzqokfyBumjfbBCumifbCysleb8Dwrlec9BCwofdaDKDusoiCRNFxuqDRMFqnkDVNEpnjDUMDqokDYPFpmjGUMDsolBUMDnliGWOFomjETNEqokFMGzmkhDNHzqnkCMFxkhdENBrlhcFUGtsngDTIvlieEEysdb9DSJBqnkEUMCsokBMExmjgE","CBAponyNJDpnkGNJDpnkGJBrtohCIyookezDvneb8Fwqjeb8Btpkca7Dxsma86EPHzuqkzSOGvtoGTOHyvrDVOGspmCYOEwsnCTKBxtnCULBuqlCWNDpmjEYQGurmDWPGwtoFSKAtqlCSJzuqlDRHytoiDTFstngBXItpkeDZKxkhcINDsifcESLDsokGWOEwsnDXPFurmE","CBAponyCBAponyOKDwvsELDuyriBJzoqlfzEwngd8EDvmieaCztnca7Evqlca7CTLCmjfIUPHzwqEXQIEAvBWPGBxtEWNExtoDULAvrmCVLBvrmEUKAtpkC-RHvrmIYRIBwrDRIzwsmATIyxsmDQDrxqiARFsnjeEVHtmidD_NvlhcE_LwqlfFXPGCxrGXOEsplGZQHCytE","xvrrpnxxvrrpnxLHBqolEMFwAvnBMCrtohCIzplhcCBulfc8EFxpeb8Exqjfc8ETLClhcEUOGzwrBTMFyuqCVOHyuoBWPGAxrHVMDCxsCTJztpkEWOFCysEXQHDzuGUNEDysBNGyzupDSKAAtlAOCopkdGNDshfbFWKzeb9F_PAfdaG_SDtpiF_UHJDwBZQHzvqEZSKAxsG","AxstqmBAxstqmBCztljgyMGzzvpDNFvwrkzKBqpkfCBtlieaCxqhhe9CzsijfaCPJzmicFTNFyvrGLEwsoiAQJByunAWPIJFzAUOFFBvAVMDzunCWQHGAuzTOGFCxFRLDGBvCZTMCytAXPFxrkCQDpnicELExmjgEVLAkheD_PDqmiE_VIEAuC_TJIDxDZSKLHACZSKAxsG","CzunlhFCzunlhFvrmmjfAMHArojEQJAyunCKBrnkeCAtkc97ICulgc8FGyomicBPIxlieGXRJCytEJDxwsmCQJCDysATOGJFzBUOGHDxBTMEGBuATNFIEyCUQJJFyGUPINJCCZUNNICA-PGztlCRFsplfELDuplgE_UIrojD_WJwsnFUNEwrmE_TJIDxDZSKLHACZSKLHAC","DAuomiCDAuomiCytnlieAIExnkfwSMDxupEQJykgbEDvnb86HHzojfaGMFulieHRKzmjfJVRKvsoGHButpkAPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHETQLOLFvZWPSPJAZSJDyrCOFtpkfDRFtojeD_WKFzrGYQGkgdvKzorlfAKzorlfAZSKLHACZSKLHAC","GEAyvrECzumkgzxrlmjeDytmnjfxTMCxtoGNEulhdGFyofd9GOIzkhdGSLCkieISOGAytFOKFxupEHButpkAPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHETQLOLFvZWOUNEJ_RFFAtyUKzrmgG_OytngD_UHsniBNCspkfyKzorlfAKzorlfAKzorlfAZSKLHAC","HFBuspDEztkifBAuolieCCxqokfqPJAurlFIBslieHEyrdb8DOJBkieJSQMzxsFPNIAyvCOKFxupEOKFxupEPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHE_UKSJAF_UKSJAF-QFFzsAVKzztmF_TEtoiFTKynjdwRHxtmgxRHxtmgxRHxtmgxKzorlfAKzorlfA","DzvspmDEysljfAAunnjfAKFyqniwNIBsqlDLGznkhENLEmkgHQPKwvsGSQMzxsFPNIAyvCPNIAyvCOKFxupEOKFxupESQKLIECRPKMJEDSQKLICzVTMSNHD-ULUOHD-ULUOHD-ULUOHD-RIFztCYNAxsnE_UIzunDXLxnjdxULDrleDULDrleDULDrleDULDrleDULDrleD","HBvurmABwpnkfBxtnpkfuNJDrnkENIAqojGRPKywsBRPLqpnIQPKwvsGQPKwvsGPNIAyvCPNIAyvCPNIAyvCOKFxupESQKLIECRPKMJEDSQKLICz-UMOKED-UMOKED-UMOKED-UMOKED_TIBxrB_THyupC-ULEAuE_QDqlfxYSJsngCYSJsngCYSJsngCYSJsngCYSJsngC","HBvurmAwrmhfeBPNLnkgANHznlhCUPGpnjFTRNvuqGRPLqpnIRPLqpnIQPKwvsGQPKwvsGPNIAyvCPNIAyvCPNIAyvCSQKLIECRPKMJEDYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFHZTJJDwv_UIMGyw_WNEAvEXSJplhF_WMCwpF_WMCwpF_WMCwpF_WMCwpF_WMCwpF","wrmhfeBwrmhfeBPNLnkgAHBstpjBPNGwupETRNvuqGTRNvuqGRPLqpnIRPLqpnIQPKwvsGPNIAyvCPNIAyvCPNIAyvCPNIAyvCYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFH-QFNGzs_SHNGyt-WOvutD_UKAxty_WLMHBD_WLMHBD_WLMHBD_WLMHBD_WLMHBD"],ti=["tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeusomigewsomigew","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCCBAba9wJIGeeeuJIGeeeuJIGeeeuJIGeeeusomigewsomigewsomigewsomigew","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCCBAba9wCBAba9wVTQpppFVTQpppFsomigewsomigewsomigewsomigewsomigew","uutaaaDwvucbbCCBzbbaEEDChgfCEDBhhgDMKIjjiExwvca9AKJHa87zIHFjhgAYVRgecwsomigewsomigewsomigewsomigewsomigewsomigew","pppbbbDuut888GGFEdddCAAzdddDAzyggfAJIGjiiCDCB987FIHEba9ADByfeeBNMJdbaBpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbz","srr999FvutaaaFBAz888EEDCgggBJIGeeeEKJHjjjBIHFccbDIHF988CCAycbbDIGEfdcCpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbz","ttscccAAzyeeeCFECdddBONKeeeDFEDhhhAONLlllyOMKjjiCHGEfedCAzycccEwutihgAwutihgAwutihgApnkfdbzpnkfdbzeee655Eeee655E","qqqdddCBAzcccCHGFcccDMLJcccDNLJgggCLJHgggCKJHiiiDPOMlllDQOMgggBtsrfeeAtsrfeeAqpocbbzqpocbbzeee655Eeee655Eeee655E","rqqbbbDCBAcccDKJHgggCTRPeeeDNMKgggCKJHiihBEDCjjjEJIGjjjCPOLlllCGFDjiiFqpocbbzqpocbbzeee655Eeee655Eeee655Eeee655E","tssccczCCAfffCRQNiiiDVTQiiiETRPeeeEONKfffADCBhhhzJIGjjjCONKlllBIHFlllABAzbaaBeee655Eeee655Eeee655Eeee655Eeee655E","rrqccbCHGEffeCUSPpppEZWSoooDTROiiiDFFDdddCDCBcccDDCBgggAEECjjjDHGFhhhBGFDllkCxwv888Dxwv888Dxwv888DBAzlllzBAzlllz","zyxeeexSQOhhgGVTPxwvyVTQssrDRQNoonBFEDhhhFwwvdddAFEDgggyEDCfffCxwvdddCzzygggCCBAiiiGCBAiiiGBAzlllzBAzlllzBAzlllz","FECddcCTPLjigFWTPtsrGWUQvvuCQNKponDLJFponDHGEjjiBBAzggfACBAfffyyyxfffByxwdddEDCAiiixBAzlllzBAzlllzBAzlllzBAzlllz","FECfeeBPLHhgfFPKGrqoBWUQvvuCQNKponDLJFponDJGEjihAAzyhggzxwvdddByxweeeBwwveeeABAzcccCBBzeeeEBBzeeeEBBzeeeEAAyiiiJ","uts777EGCzjhgCLFCljhELFCljhENLJtrrAVTOponMVTOponMJHEiihxuutcccDyxweeeAssr888ArrqbbbAvvueeeyvvueeeyAAyiiiJAAyiiiJ","wtsaa9GKDzmjiyBwtigeyDAyihgGNLJtrrAWUQEDBDXUQxwuDVSMqpoFNKFcbbCxwvaa9EqqobbbDppoaaaBqppeeezxwveeeCAAyiiiJAAyiiiJ","GCyljiCTKEspmDXLDqnjDNGBtplCSQMzxvARQMqpoESQMnnlEYVOFEABWTMpooLMJCeeeDFBxbbbDywudddCuttcccDyyxdddEzzxdddIzzxdddI","HByoljCTKDzurAYLExrnFOFxvplBVQLwurBVTQrqpEVTOvusF-XQSQMB-XQSQNJVTPqqpFJIGddcACCAhhhvuttcccDyyxdddEzzxdddIzzxdddI","FAwuqoBUKEytqB_NGHzuDWJzDvpB_XQHCyE_ZTTROF-ZTNLIK_XRWTOD-XPUSLCWUNFFBzUSMyyvDMKHttrIDCAhhhxDCAhhhxzzxdddIzzxdddI","TROzusBVTQGCzD-VRMGDy-RILEyz_YTKFAC-ZVUSPzZZW-XTB_ZTUQMF-XOQOHyYVMFEzFZWOCByDQPJkkjHzzxcccFzzxcccFzzxcccFzzxcccF","TROzusBVTQGCzD_ZTRPNE-XTMJDBZWSECzB_YTFECzZWSJHFFYUQDAvD_VLLGzEZWLPNGAZWNLKFFXVOnnlKSRNoomFSRNoomFSRNoomFSRNoomF","TROzusB_YTVTQw_YTVTQw_YTIHFEXURtssHXVRjjjJVSNzxwEYQGJExy_TIJExC_VMWQJv_XMOLFAXVOponGNLJrqqwNLJrqqwNLJrqqwNLJrqqw","_YTNMKz_YTNMKz_YTNMKz--UHGEDWUQkjjDJHEhhhEMFxnlizYPEyupC_SHNHBG_TKWPHD_VMKIDDXVPAzxFNLJrqqwNLJrqqwNLJrqqwNLJrqqw","ZZYEDCDZZYEDCDZZYEDCD_ZTGFECWUQkjjDXNDyvqE_PDDxrDTLAFzsDXOFCxtFYRKKGCxWTMtsqETRNyxvHTRNyxvHTRNyxvHNLJrqqwNLJrqqw","ZZYEDCDZZYEDCDZZYEDCD_ZTGFEC_QCOGxD_QCOGxD_QDJDvBZPDICuz_RGJExz-UMMIDEWTMwwtFPOKBAyBPOKBAyBPOKBAyBPOKBAyBPOKBAyB","ZZYEDCDZZYEDCDZZYEDCDUKywsmCUKywsmC_QDqpoM_QDNHxA_RFHCxD_UJQKDyZTKLHCyWTLBAxGPOKBAyBPOKBAyBPOKBAyBPOKBAyBPOKBAyB","_WMFAxt_WMFAxtYMzOFvBYMzOFvBYMzOFvBYQHvsqG_QELEwz_SHEBvE_VJIEzAZWMROHD-XNzywE-XNzywE-XNzywEPOKBAyBPOKBAyBPOKBAyB","_YTpppI_WMFAxt_WMFAxtVKzCxrCVKzCxrC-PEvsoB_SFKDwA_UJAxtH_VLAxtHZWOQOJz_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFyPOKBAyB","_YTpppI_WMFAxt_WMFAxtXOFtroBTKAqolJ-PDpnkH_SGIDvF_VKQMFAZVMAyvGXVOzywD_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFy","_YTpppIYVStrpG_VQtqoEYOEpmkI-ODvroD-PEtqnD_TJMGAz_WMByvGZUNutrKQOMjiiDQOMjiiDQOMjiiD_YOKJFy_YOKJFy_YOKJFy_YOKJFy","XOHxuqE_RHzvqB-QGpljH_RGvsoF_PEwsoz-QFAxrC_RIEzuC_WLjihFSPLqqoAMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz_YOKJFy_YOKJFy","ZQFytnF_SIytoFXOFuqmC_SGBwrD_QGAvqy_RIAwsCZSIBxtzUQIihfDCAynnmCMLIfffzMLIfffzMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz","-THDztA-SIxsnFYPGxtpD_ULspmI-SICytCZRIusoFWRJutqCKIEjjiAIHFllkJIHFllkJIHFllkJMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz","_UIEAvA_TIFAwz_SIEAvC_VMyuqI_ULIEACXQJqnlCKHDrqoyIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJMLIfffzMLIfffzMLIfffz","_UKFBwA_SJFBxA_VLEBwB_XOJFAC_VOCywETLFolhwKHDrqoyIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJMLIfffz","_WKIEzA_VLEBxF_VLEBwB_XOJFAC_VOCywETLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJ","_WKIEzA_VLEBxF_VLEBxF_XOJFAC_VOCywETLFolhwTLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJ","_WKIEzA_VLEBxF_VLEBxF_VLEBxF_VOCywETLFolhwTLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJ"];function tc(t){let e=t.length,n=t[0].length/7,o=t.flatMap(s=>Array.from({length:n},(c,r)=>Array.from({length:7},(i,a)=>{let f=Ql.indexOf(s[r*7+a])/63;return a<6?2.4*f**2.2:f})));return(s,c)=>{let r=Math.min(n-1.001,Math.max(0,s-.5)),i=Math.min(e-1.001,Math.max(0,c-.5)),a=Math.floor(r),f=Math.floor(i),l=u=>{let d=(v,x)=>o[(f+x)*n+a+v][u];return(d(0,0)*(a+1-r)+d(1,0)*(r-a))*(f+1-i)+(d(0,1)*(a+1-r)+d(1,1)*(r-a))*(i-f)};return[[l(0),l(1),l(2)],[l(3),l(4),l(5)],l(6)]}}var oi=tc(Zl),ei=tc(ti),Tn=.00115,Qr=[Math.sin(.4),Math.cos(.4)],Cn=[Math.cos(.36),Math.sin(.36)],ni=(t,e,n)=>oi((640+(n*Qr[1]-t*Qr[0]-.1566)/Tn-150)/24,(262+(.775-e)/Tn-240)/24),ai=(t,e,n)=>ei(t/Tn/8,(248.5-(e*Cn[0]-n*Cn[1])/Tn-112)/8),Dn=[1.2,.95,.6],si=[.31,.205,.14],zn=[1.9,1.82,1.7];function ri(t,e,n,o,s,c){let r=s>=5&&s<=14,i=s===15,a=r?R(0,-.7,o[0]*c):0,f=_t((e-.43)/.3),l=.054-.01*R(.55,.9,f),u=.0016,d=.15,v=.04,x=2.4,w=.62,A=.46,k=.35,z=!1,B=t0(t0([0,-1,-.15],[0,-.85,-.52],R(.05,.35,f)),[0,-.5,-.86],R(.6,.95,f));if(i)B=[0,-1,-.08],l=.064,d=.26,x=2.4;else if(r){let N=s<=8,F=R(N?.28:.26,.48,e);B=[0,-1,N?-.15-.25*F:-.1-.75*F],l=.018+.03*F,u=.0011+.001*F,d=.13+.03*F,v=0,x=5.4-2.8*F,w=.24+.38*F,z=F<.45+.4*T0(t*40,e*40,n*40),A=.86-.32*F,k=.9-.55*F;let b=R(-.2,-.75,o[2])*R(.1,.2,e);l+=.014*b,d+=.09*b}else{let N=R(-.3,-.8,o[1]);if(B=t0(B,[.1*c,-.6,-.7],N),v+=.35*N,l+=.012*N,x+=.9*R(.55,.9,f),s===2||n>.27){let F=R(.2,.75,o[2]);B=t0(t0([0,-.72,-.7],[0,-.1,-1],R(.3,.9,o[1])),[.12*c,-1,0],F),l=.052+.02*F,u=.0017,d=.17,v=.06,x=2.5}}let[C,O,T]=ni(t,e+B[1]*l*.6,n+B[2]*l*.6);if(r){let N=R(.2,.06,e),F=R(.055,.03,e)*R(.0045,.001,Math.min(...[-.021,0,.021].map(b=>Math.abs(t-(s<=8?.08:.083)-b))))*R(-.1,.5,o[2]);C=t0(C,[.98,.76,.5],.45*N),O=t0(t0(O,[.42,.3,.18],.45*N),[.05,.035,.025],F),C=t0(C,[.16,.12,.08],F),T-=.12}let q=Math.max(a,i||r?0:R(-.4,-.9,o[1]));return{density:x,under:r?.2:.38,length:l,width:u,lift:d,hang:v,clump:w,flow:B,light:t0(C,Dn,q*.75),dark:t0(O,Kt(Dn,.5),q*.7),mean:T,deep:A,calm:k,plain:z,stray:.3}}function ci(t,e,n,o,s,c,r,i){let a=R(.005,-.08,n),f=R(.035,.06,t)*R(.035,.005,e)*R(.035,-.01,n),l=Math.max(a*R(.05,.085,t)*R(.05,-.005,e),R(-.082,-.12,e)*R(.045,-.03,n)),u=R(.04,.06,e)*R(-.03,-.07,n),[d,v]=[t-.0855,e-.047],x=d*.314+v*.95,w=(d*.95-v*.314)/(.004+.026*Math.max(0,1-x/.075)),A=t>.052&&e>.03&&n<-.05?R(-.008,.006,x)*R(-1.25,-.95,w):0,k=[t*c,e+.035,(n-.07)*1.15],z=Math.hypot(...k)||1,B=t0(t0(k.map(i0=>i0/z),[.8*c,-.55,-.35],f),[.5*c,-.9,-.25],l),[C,O]=[t-.0387,e-.0012],[T,q]=[C*.878+O*.479,O*.878-C*.479],N=T<0?kn.inner:kn.outer,F=(q>0?kn.upper:kn.lower)*(1-Math.min(1,Math.abs(T)/N)**en),b=n>-.03&&t>.015?Math.hypot(Math.max(0,Math.abs(q)-F),Math.max(0,Math.abs(T)-N)):1;B=t0(B,q>0?[.45*c,1,-.4]:[.75*c,-.7,-.3],R(.011,.002,b)*R(-.017,-.006,T));let y=Math.hypot(t/.0245,(e+.0345)/.0215,(n-.114)/.021),E=s===4?e>-.085&&o[1]>-.5:o[1]<-.8&&e<-.07&&n>-.02&&t<.036||Math.abs(e+.0725)<.0045&&t>.03&&t<.0465&&n<.03&&n>-.01,P=b<(r?.0013:.0042)||y<1||(i?o[0]*c<.35-.9*Math.max(0,-o[1])||n>.05&&o[1]>-.25:E),_=.0095+.007*a+.006*f+.028*l+.009*u,j=7e-4+2e-4*a+4e-4*l,K=.12+.03*l+.1*u,I=15-3*a-5.5*l,V=.3+.2*a+.12*l,W=.7-.12*a;n>.03&&(_=.0065,j=7e-4,K=.09,I=17,V=.15,W=.85),_*=.45+.55*R(0,.014,b);let[r0,S,H]=ai(t+B[0]*c*_*.6,e+B[1]*_*.6,n),J=R(-.12,-.15,e*Cn[0]-n*Cn[1]),X=s===4?R(.03,.055,n):0;r0=t0(t0(r0,Dn,J),zn,X),S=t0(t0(S,Kt(Dn,.42),J),Kt(zn,.5),X),H+=(.62-H)*J-.07*R(.03,.06,e);let u0=R(.008,.02,e)*R(.066,.05,e)*R(.07,.05,t),l0=Math.exp(-(((t-.021)/.0095)**2)-((e+.028)/.016)**2)*R(-.02,.01,n);if(r0=t0(Kt(r0,1-.3*u0),[.72,.47,.24],.5*l0),S=t0(Kt(S,1-.25*u0),[.3,.16,.07],.5*l0),A){let i0=R(.3,.7,w)*R(.052,.034,x),n0=R(.02,.06,x),k0=R(-.45,-.95,w)*R(.04,.01,x),O0=t0(t0(si,[.17,.135,.112],n0),[.03,.02,.014],.8*k0);B=t0(B,t0([.3*c,1,-.1],[.95*c,.4,.2],i0),A),_=.0115+.0155*i0,j=8e-4+2e-4*i0,K=.12+.14*i0,I=13,V=.35,r0=t0(r0,t0(O0,zn,i0),A),S=t0(S,t0(Kt(O0,.34),Kt(zn,.4),i0),A),H+=(.55+.15*i0-H)*A}let m0=r?Math.max(R(.0036,.002,b),.9*R(.005,.002,b)*R(-.009,-.013,T)):R(.0012,4e-4,b);if(i){let i0=s===4?R(-.083,-.092,e):0;_=.0075,j=7e-4,K=.16,I=9,V=.35,B=n>.055?[.35*c,-1,.1]:[.55*c,-.75,-.6],r0=t0([.075,.088,.115],[.5,.5,.5],i0),S=t0([.02,.02,.022],[.09,.095,.11],i0),H=.45}else if(s===4&&n>.02){let i0=R(-.094,-.086,e)*X;r0=t0(r0,[.26,.28,.32],.8*i0),S=t0(S,[.05,.055,.065],.8*i0)}return{density:P?0:I,under:.3,length:_,width:j,lift:K,hang:.06*l,clump:V,flow:B,light:t0(r0,[.03,.028,.027],m0),dark:t0(S,[.012,.012,.012],m0),mean:H,deep:W,stray:.12+.14*l}}function li([t,e,n],o,s,c){if(c!==0&&c!==11&&!(c===10&&s===4))return null;let r=t<0?-1:1,i=s===3||s===4,a=i?ci(Math.abs(t),e-Te[1],n-Te[2],o,s,r,c===11,c===10):ri(Math.abs(t),e,n,o,s,r),f=T0(t*16+3,e*16,n*10),l=(.5*T0(t*13+7,e*13,n*13)+.35*T0(t*34,e*34+5,n*34))*R(.012,.045,a.length);a.flow=qt(a.flow,o),a.flow=qt(a.flow.map((x,w)=>x+l*(o[(w+1)%3]*a.flow[(w+2)%3]-o[(w+2)%3]*a.flow[(w+1)%3])),o),a.lift*=1+.4*f,a.light=a.light.map(x=>Math.max(x,.001)),a.dark=a.dark.map(x=>Math.max(x,.001));let u=(3.05/(2.8+2.05*o[1]+.55*o[1]*o[1]))**.75;a.light=Kt(a.light,1.08*u*(1+.08*f));let d=R(.7,2.2,Math.log(a.light[1]/a.dark[1]));a.dark=Xr(Kt(a.dark,(.92-.42*d-.2*R(.3,.9,o[1]))*u),Kt(a.light,.75),.6*R(.03,.016,a.length)*(i?.15+.7*R(.5,1.3,a.light[1]):a.calm));let v=Kt(Xr(a.dark,a.light,a.mean),.6+.35*R(.03,.016,a.length));return a.skin=[...v,Math.log(a.light[1]/a.dark[1])],a}var ii=`${un}${ne}${ae(Vr.axis(1),Vr.slant,.74,.64)}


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
`;var Qt={skeleton:Yr,feet:{fore:{sole:[.255,.36],under:-.075,flat:.8,push:.5,fold:1.1},hind:{sole:[-.29,-.18],under:.02,flat:.8,push:.6,fold:.75}},neck:2,head:3,jaw:4,tail:15,coat:(t,e=Ra)=>Qo(t,li,e,5,Ra*Io),create(t,e,n){let o=Zo(t,n,Ra),s=it(t,e,{skin:ii,coat:!0,hair:o});return s.skeleton(Yr),s.hair=o,s},dress(t,e){let n=e?.85:1;t.hair.dim(n),t.material(0,{color:[n,n,n],roughness:1}),t.material(2,{color:[.011,.015,.021],roughness:.7,metalness:.75}),t.material(10,{color:ze("#0f0c0c"),roughness:.75,metalness:.5}),t.material(11,{color:[n,n,n],roughness:1}),t.material(3,{color:ze("#b8ac99"),roughness:.6,glow:e?.15:0}),t.material(6,{color:ze("#1c1a18"),roughness:.35}),t.material(7,{color:ze("#2a1013"),roughness:.9}),t.material(8,{color:ze("#c06a80"),roughness:.9}),t.material(9,{color:[1.6*n,1.52*n,1.36*n],roughness:.5})}};var Y=1/2.24,P0=-.1,kt=1.45,xc=.42,fi=0,oc=.24,xt=-5.4,ao=5.4,q0=-5.2,ht=4.4,I0=240,ft=230,hi=1.3,gc=3.4,Ot=kt+.22,go=128,Mo=384,ec=256,nc=768,ui=1/60,Nn=8,ie=.3,W0=.78,_n=h0.length*Y,Ce=kt-_n-.02,mi=h0.floor*Y,S0={f:[2.05,.05],w:[1.86,-.42],g:[1.9,1.16],c:[2.12,.42]},Oo=kt+.1,le=[kt+.2,W0],di={w:.035,g:-.02},pi={w:{out:[S0.w,[1.79,-.1],[1.78,.35],le],home:[le,[1.82,.5],[1.92,0],S0.w]},g:{out:[S0.g,le],home:[le,[1.82,.92],S0.g]}},eo={w:Qn(Qt.skeleton,Qt.feet),g:Qn(vt.skeleton,vt.feet)},Ro={f:Y,w:Y,g:Y,c:.42/.36*Y},Ga={f:1.87*Y,w:.98*Y,g:.98*Y,c:.4*Y},vi={f:"farmer",w:"wolf",g:"goat",c:"cabbage"},ac={w:.64,g:.5},In={w:.66,g:.64},sc=1.25,xi=.65,gi=.5,Sn=1.3,Mc=2.8,rc=3*Math.PI/Mc,cc=1.2,lc=1.1,ic=.25,Mi={hop:.17,row:.26},wi=2,xo={every:1.22,after:{f:.02,w:.16,g:.4},lasts:2.7},yi=.5,bi=1.5,Ei=2,fc=.55,Ie=.92,hc=.918,Se=.09,qn=.43,On=.4,Pa=[Ie,Se,qn,On],Ai=[[8,9,12],[10,11,13]].map(t=>({bones:t,joints:t.map(e=>Yt.skeleton.find(([n])=>n===e)[2])})),Fi=F0.high+.1,Ln=[.32,.66],_a=[Yt.skeleton[0][2],Yt.skeleton[1][2],Yt.arm.shoulder],uc=.07,qa=.41*Y,De={up:.12,aside:.2},mc={at:h0.length*.973,high:h0.sheer+h0.rise+.022},ki=[F0.seat,-F0.seat].map(t=>({x:t*Y,wide:.11,high:F0.high})),Bn={y:h0.floor+F0.high+.028,z:[.25,.306]},Po=.3,Rn={middle:.13,wide:.49},dc={clear:.13,dip:.145},_o=2*Math.PI,zi=9500,Ti=480,Oa=900,Na=30,Ci=.8,pc=[[-.95,-1.15,.13,.4,0],[-.62,-.92,.1,2.1,1],[-1.05,-.62,.085,4,0],[.82,-1.62,.12,1.2,0],[1.02,-1.3,.09,5.1,1],[.6,-1.95,.08,3.3,0],[-.4,-2.2,.1,.9,1],[-.85,-2.5,.08,2.6,0]];function Wa(t){let e=t;return()=>(e=e*16807%2147483647,(e-1)/2147483646)}var Ka=(t,e,n)=>{let o=Math.min(1,Math.max(0,(n-t)/(e-t)));return o*o*(3-2*o)};function Pn(t,e){let n=Math.imul(t,374761393)+Math.imul(e,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function qo(t,e){let n=Math.floor(t),o=Math.floor(e),s=t-n,c=e-o,r=s*s*(3-2*s),i=c*c*(3-2*c),a=Pn(n,o),f=Pn(n+1,o),l=Pn(n,o+1),u=Pn(n+1,o+1);return a+(f-a)*r+(l-a)*i+(a-f-l+u)*r*i}var Le=t=>.09*Math.sin(.62*t-.48)+.035*Math.sin(1.7*t+1.1);function Ft(t,e){let n=Math.abs(t-Le(e)),o=Math.max(0,1-(n/kt)**2),s=Ka(kt,kt+oc,n),c=.026*(qo(t*3.1,e*3.1)-.5)+.012*(qo(t*9.3+4,e*9.3)-.5),r=.04*(qo(t*.9+7,e*.9)-.5)+.014*(qo(t*3.7,e*3.7+3)-.5),i=.07*Ka(kt+oc,kt+2.6,n);return P0-xc*o**1.15+c*o+(fi-P0)*s+(r+i)*s}var no=new Float32Array((I0+1)*(ft+1));for(let t=0;t<=ft;t++)for(let e=0;e<=I0;e++)no[t*(I0+1)+e]=Ft(xt+(ao-xt)*e/I0,q0+(ht-q0)*t/ft);function St(t,e){let n=Math.min(I0-1e-4,Math.max(0,(t-xt)/(ao-xt)*I0)),o=Math.min(ft-1e-4,Math.max(0,(e-q0)/(ht-q0)*ft)),s=Math.floor(n),c=Math.floor(o),r=n-s,i=o-c,a=c*(I0+1)+s;return(no[a]*(1-r)+no[a+1]*r)*(1-i)+(no[a+I0+1]*(1-r)+no[a+I0+2]*r)*i}function Di(){let t=new Float32Array((I0+1)*(ft+1)*3),e=new Float32Array((I0+1)*(ft+1)*3),n=new Uint16Array(I0*ft*6),o=(ao-xt)/I0,s=(ht-q0)/ft,c=(i,a)=>no[Math.min(ft,Math.max(0,a))*(I0+1)+Math.min(I0,Math.max(0,i))];for(let i=0;i<=ft;i++)for(let a=0;a<=I0;a++){let f=i*(I0+1)+a,l=-(c(a+1,i)-c(a-1,i))/(2*o),u=-(c(a,i+1)-c(a,i-1))/(2*s),d=Math.hypot(l,1,u);t[f*3]=xt+o*a,t[f*3+1]=no[f],t[f*3+2]=q0+s*i,e[f*3]=l/d,e[f*3+1]=1/d,e[f*3+2]=u/d}let r=0;for(let i=0;i<ft;i++)for(let a=0;a<I0;a++){let f=i*(I0+1)+a;n.set([f,f+I0+1,f+1,f+1,f+I0+1,f+I0+2],r),r+=6}return{positions:t,normals:e,indices:n,extra:null}}function Ua(t,e){let n=[],o=[],s=[];for(let c=0;c<=e;c++)for(let r=0;r<=t;r++)n.push(2*r/t-1,0,2*c/e-1),o.push(0,1,0);for(let c=0;c<e;c++)for(let r=0;r<t;r++){let i=c*(t+1)+r;s.push(i,i+t+1,i+1,i+1,i+t+1,i+t+2)}return{positions:new Float32Array(n),normals:new Float32Array(o),indices:n.length/3>65535?new Uint32Array(s):new Uint16Array(s),extra:null}}function Ja(t,e,n,o,s,c){let r=s-n,i=c-o,a=Math.max(0,Math.min(1,((t-n)*r+(e-o)*i)/(r*r+i*i)));return Math.hypot(t-n-a*r,e-o-a*i)}function Ha(t,e,n){let o=Math.sign(t)||1,s=o*Oo;return K0.every(c=>Math.hypot(t-o*S0[c][0],e-S0[c][1])>n&&Ja(t,e,o*S0[c][0],S0[c][1],s,W0)>n*.8)&&Ja(t,e,o*S0.f[0],S0.f[1],o*S0.c[0],S0.c[1])>n*.8&&!(Math.abs(e-W0)<.6&&Math.abs(t)<Oo+.25)}function Ii(t,e){let n=Math.sign(t)||1,o=K0.reduce((s,c)=>Math.min(s,Math.hypot(t-n*S0[c][0],e-S0[c][1]),.08+1.3*Ja(t,e,n*S0[c][0],S0[c][1],n*Oo,W0)),Math.hypot(t-n*Oo,e-W0));return Math.max(0,Math.min(1,1.25-o/.2))}var wo=(function(){let e=Wa(7),n=[],o=[],s=[],c=[],r=(a,f,l)=>Le(f)+a*(kt+l);for(let a of[-1,1]){for(let f=0,l=0;f<9&&l<600;l++){let u=-2.6+e()*4.6,d=r(a,u,-.06+e()*.14);if(Ha(d,u,.24)){let v=.025+e()*.045;n.push([d,St(d,u)+v*.25,u,v*1.3,v*.8,v,e()*6.3,1]);for(let x=0;x<2;x++){let w=.012+e()*.02,A=d+a*(e()-.4)*.12,k=u+(e()-.5)*.2;n.push([A,St(A,k)+w*.3,k,w*1.3,w*.75,w,e()*6.3,1])}f+=1}}for(let f=0,l=0;f<6&&l<600;l++){let u=a*(kt+.45+e()*1.6),d=-2.2+e()*3.9;if(Ha(u,d,.32)){let v=.025+e()*.03;n.push([u,St(u,d)-v*.25,d,v*1.3,v*.6,v,e()*6.3,0]),f+=1}}[-2.1,-1.35,-.45,1.75,2.2].forEach(f=>{for(let l=0;l<4;l++){let u=f+(e()-.5)*.22,d=r(a,u,-.02+e()*.09);o.push([d,St(d,u),u,.2+e()*.12,.02+e()*.035,(a<0?1:-1)*Math.PI/2+(e()-.5)*.9])}}),s.push([a*3.2,St(a*3.2,-1.2),-1.2,.3],[a*2.15,St(a*2.15,-2.05),-2.05,.24],[a*3.15,St(a*3.15,1.35),1.35,.27]);for(let f=0,l=0;f<12&&l<900;l++){let[u,d]=[a*(kt+.45+e()*1.9),-2.4+e()*4.4],v=e()<.45?1:0;if(Ha(u,d,.16)&&!s.some(([x,,w,A])=>Math.hypot(u-x,d-w)<A*1.7)){for(let x=0,w=4+Math.floor(e()*8);x<w;x++){let[A,k]=[e()*_o,.2*e()**.7],[z,B]=[u+Math.sin(A)*k,d+Math.cos(A)*k];c.push([z,St(z,B),B,.045+e()*.03,v])}f+=1}}}let i=[[-3.4,-2.1,2.9,.08,.5],[-1.95,-3.1,2,.06,2.1],[-4.2,-.3,2.5,.1,4.4],[3.05,-2.2,3.1,.07,3.2],[4.1,-.6,2.5,.09,1.3],[2,-3.3,1.9,.05,5.2]].map(([a,f,l,u,d])=>[a,St(a,f),f,l,u,d,1-Ka(0,gc,f-q0)]);return{stones:n,cattails:o,bushes:s,flowers:c,grove:i}})();function uu(t){let e=t<520;return{target:[0,.08,.3],points:[[-2.24,P0,-.7],[2.24,P0,-.7],[-2.24,P0,1.42],[2.24,P0,1.42],[-S0.f[0],Ga.f+.3,S0.f[1]],[S0.f[0],Ga.f+.3,S0.f[1]]],margin:e?.86:.95,azimuth:0,elevation:e?.72:.56,minElevation:.2,sway:e?.05:.1,period:34,nearest:.3,farthest:1.12,roam:{x:[-2.35,2.35],y:[.08,.72],z:[-1.4,1.5]}}}var c0=t=>t.toFixed(5),ja=`vec2(${c0(2*Ot/go)}, ${c0((ht-q0)/Mo)})`,$a=8,wc=`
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
`,yc=`
uniform sampler2D uWaves;
uniform vec2 uTexel;
uniform float uTime;
${wc}
vec2 slopeOf(vec2 p) {
vec2 uv = waterUv(p);
return vec2(texture(uWaves, uv + vec2(uTexel.x, 0.0)).r - texture(uWaves, uv - vec2(uTexel.x, 0.0)).r,
texture(uWaves, uv + vec2(0.0, uTexel.y)).r - texture(uWaves, uv - vec2(0.0, uTexel.y)).r) * ${c0(ie)} / (2.0 * ${ja}) + fineWaves(p, uTime, 1.0);
}
`,Va=`
float hash(vec2 p) {
return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float noise(vec2 p) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = f * f * (3.0 - 2.0 * f);
return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
`,so=`
uniform sampler2D uGround;
float ground(vec2 p) {
vec2 uv = (p - vec2(${c0(xt)}, ${c0(q0)})) / vec2(${c0(ao-xt)}, ${c0(ht-q0)});
uv = (uv * vec2(${I0}.0, ${ft}.0) + 0.5) / vec2(${I0+1}.0, ${ft+1}.0);
return texture(uGround, uv).r;
}
float sheltered(vec2 p) {
return texture(uGround, (p - vec2(${c0(xt)}, ${c0(q0)})) / vec2(${c0(ao-xt)}, ${c0(ht-q0)})).g;
}
vec2 waterUv(vec2 p) {
return vec2((p.x + ${c0(Ot)}) / ${c0(2*Ot)}, (p.y - ${c0(q0)}) / ${c0(ht-q0)});
}
float edgeFade(vec2 p) {
float d = min(min(p.x - ${c0(xt)}, ${c0(ao)} - p.x), ${c0(ht)} - p.y);
return smoothstep(0.0, ${c0(hi)}, d) * smoothstep(0.0, ${c0(gc)}, p.y - ${c0(q0)});
}
`,bc=`
float meadowSun(vec3 world, vec3 n) {
vec2 c = abs((uLightViewProj * vec4(world, 1.0)).xy);
float shade = smoothstep(0.62, 0.95, sheltered(world.xz + uLightDir.xz * 1.5));
return mix(shadowAt(world, n), shade, smoothstep(0.8, 0.98, max(c.x, c.y)));
}
`,Si=`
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
`,Li=`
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
`,Bi=`
in vec3 vWorld;
in vec3 vNormal;
uniform vec3 uSoil;
uniform vec3 uMud;
uniform vec3 uSand;
uniform vec3 uStone;
uniform vec4 uWorn[12];
${Va}${Or}
${so}${bc}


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
float above = vWorld.y - ${c0(P0)};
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
`,Ri=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aBlade;
layout(location = 4) in vec4 aVary;
uniform float uTime;
uniform float uWind;
uniform float uLean;
${so}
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
`,Pi=`
in vec3 vWorld;
in vec3 vNormal;
in float vHeight;
flat in float vShade;
uniform vec3 uBase;
uniform vec3 uTip;
uniform vec3 uDry;
${so}${bc}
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
`,_i=`${at}
uniform sampler2D uState;
uniform vec2 uTexel;
uniform float uFlow;
uniform vec4 uSource[${Nn}];
${so}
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
for (int i = 0; i < ${Nn}; i++) {
vec4 s = uSource[i];
if (s.w != 0.0) {
vec2 delta = (vUv - s.xy) / uTexel;
float spot = exp(-dot(delta, delta) / (s.z * s.z));
next += s.w * spot;
foam += abs(s.w) * 55.0 * spot;
}
}
vec2 world = vec2(mix(${c0(-Ot)}, ${c0(Ot)}, vUv.x), mix(${c0(q0)}, ${c0(ht)}, vUv.y));
float wet = 1.0 - step(${c0(P0-.003)}, ground(world));
outColor = vec4(next * wet, now.r * wet, min(foam, 1.0) * wet, 1.0);
}
`,qi=`
layout(location = 0) in vec3 aPosition;
${so}
${yc}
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
vec3 p = vec3(mix(${c0(-Ot)}, ${c0(Ot)}, uv.x), ${c0(P0)}, mix(${c0(q0)}, ${c0(ht)}, uv.y));
float h = texture(uWaves, uv).r * ${c0(ie)};
vec2 slope = slopeOf(p.xz);
vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y));
vec3 light = -uLightDir.xyz;
vBefore = bed(p, refract(light, vec3(0.0, 1.0, 0.0), 0.75));
vAfter = bed(p + vec3(0.0, h, 0.0), refract(light, n, 0.75));
gl_Position = vec4(waterUv(vAfter.xz) * 2.0 - 1.0, 0.0, 1.0);
}
`,Oi=`
in vec3 vBefore;
in vec3 vAfter;
out vec4 outColor;
void main() {
float before = length(dFdx(vBefore)) * length(dFdy(vBefore));
float after = length(dFdx(vAfter)) * length(dFdy(vAfter));
outColor = vec4(clamp(before / max(after, 1e-12), 0.0, ${$a.toFixed(1)}) / ${$a.toFixed(1)}, 0.0, 0.0, 1.0);
}
`,Ni=`
layout(location = 0) in vec3 aPosition;
uniform sampler2D uWaves;
uniform float uHasWaves;
out vec3 vWorld;
out vec2 vUv;
void main() {
vec2 uv = aPosition.xz * 0.5 + 0.5;
vec3 world = vec3(mix(${c0(-Ot)}, ${c0(Ot)}, uv.x), ${c0(P0)}, mix(${c0(q0)}, ${c0(ht)}, uv.y));
world.y += texture(uWaves, uv).r * ${c0(ie)} * uHasWaves;
vWorld = world;
vUv = uv;
gl_Position = uViewProj * vec4(world, 1.0);
}
`,Ui=`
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
${Va}
${so}
${wc}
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
vec2 slope = vec2(r - l, u - d) * ${c0(ie)} / (2.0 * ${ja});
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
float depth = max(${c0(P0)} - bedPoint.y, 0.0);
float caustic = uWater.z > 0.5 ? texture(uCaustics, waterUv(bedPoint.xz)).r * ${$a.toFixed(1)} : 1.0;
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
`,Hi=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aTag;
layout(location = 3) in vec4 aPad;
layout(location = 4) in float aFlower;
uniform sampler2D uWaves;
uniform float uHasWaves;
uniform vec2 uTexel;
uniform float uTime;
${so}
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
* ${c0(ie)} / (2.0 * ${ja}) * uHasWaves;
vec3 n = vec3(c * aNormal.x + s * aNormal.z, aNormal.y, -s * aNormal.x + c * aNormal.z);
p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
p.y += dot(slope, p.xz);
n = normalize(n - vec3(slope.x, 0.0, slope.y) * n.y);
vec3 world = vec3(aPad.x, ${c0(P0)} + h * ${c0(ie)} + 0.006, aPad.y) + p;
vWorld = world;
vNormal = n;
vLocal = aPosition.xz;
vPart = int(aTag.x + 0.5);
gl_Position = uViewProj * vec4(world, 1.0);
}
`,Gi=`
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
`,Wi=`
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
`,Ki=`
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
`,Ji=`
float density(vec3 p, float beyond) {
float high = max(p.y - ${c0(P0)}, 0.0);
float edge = min(min(p.x - ${c0(xt)}, ${c0(ao)} - p.x), min(p.z - ${c0(q0)}, ${c0(ht)} - p.z));
float there = (1.0 - smoothstep(1.2, 4.0, edge)) * smoothstep(-0.2, 1.4, beyond);
float wisps = puffs(p * vec3(0.16, 0.3, 0.16) + uDrift) * 0.62 + puffs(p * vec3(0.43, 0.8, 0.43) - uDrift * 1.7) * 0.38;
return there * (0.05 * exp(-0.4 * high) + 0.2 * exp(-1.6 * high) * (0.35 + 1.1 * smoothstep(0.36, 0.7, wisps)));
}
`,vc={ahead:0,prowl:0,lunge:0,jaws:0,shake:0,sniff:0,notice:0,graze:0,low:0,gape:0,tug:0,chew:0,startle:0,away:1,buckle:0,fall:0,slump:0,aside:0,sunk:0,grief:0,aim:0,reach:0,height:0};function $i(){let t=[-1,0,0,1,0,0,-.8,.34,0,.8,.34,0,-.52,.68,0,.52,.68,0,0,1,0],e=t.map((o,s)=>s%3===2?1:0),n=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6];return{positions:new Float32Array(t),normals:new Float32Array(e),indices:new Uint16Array(n),extra:null}}var Y0=t=>t*t*(3-2*t),ji=t=>t*t*t*(t*(t*6-15)+10),j0=t=>Math.min(1,Math.max(0,t));async function mu(){let t=await Promise.all([ws,Ms,xs,gs].map($r));return jr((function*(){let n=yield*ke(t[0]),o=yield*ke(t[1]),s=yield*ke(t[2]),c=yield*ke(t[3]);return{w:[n,yield*Qt.coat(n,36e3)],g:[o,yield*vt.coat(o,36e3)],c:[s],farmer:[c,yield*Yt.coat(c)],plants:yield*Cr(),banks:yield*Fn.meshes(wo)}})())}function Vi(t,e,n){let{gl:o}=t,s={w:Qt.create(t,...n.w),g:vt.create(t,...n.g),c:tn.create(t,...n.c)},c=Yt.create(t,...n.farmer),r=Lr(t,{water:`${so}${yc}`,samplers:{uWaves:4,uGround:8},set:fs,grid:Ua(256,64),scale:Y}),i=it(t,va.mesh(),{skin:Sr(P0,Y),samplers:{uGlimmer:En},bind:()=>r.bind()}),a=it(t,va.lid(),{mask:!0}),f=to.mesh(),l=[0,1,2,3].map(()=>it(t,f)),u=it(t,xa.mesh()),d=Fn.create(t,n.banks,P0),v=Dr(t,{trees:wo.grove,bushes:wo.bushes},n.plants),x=new Float32Array(no.length*2);no.forEach((m,p)=>{x[p*2]=m,x[p*2+1]=v.shelter(xt+(ao-xt)*(p%(I0+1))/I0,q0+(ht-q0)*Math.floor(p/(I0+1))/ft)});let w=[...Object.values(s),c,i,a,...l,u,...d,v];t.mist=ds(t,{within:[[xt,P0,q0],[ao,2.7,ht]],from:-.2,beyond:4,cast:()=>v.draw("shadow",.16),air:Ji});let A=t.text.batch(56),k={world:!1,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:.2},z=Object.fromEntries([...K0,"ink"].map(m=>[m,new Float32Array(3)])),B=new Float32Array(4),C=new Float32Array(Nn*4),O=new Float32Array(48),T=new Float32Array(Oa*8),q=new Float32Array(pc.flat()),N=new Float32Array(Na*4),F=Wa(23),b=Object.fromEntries(K0.map(m=>[m,{x:0,y:0,z:0,yaw:0,calm:1,walk:0,sit:0,bend:0,holding:!1,carried:!1,stoop:null,lift:0,back:0,aboard:!1,hops:!1,leap:null,stood:[0,0],foot:null,cheer:null,...vc}])),y={f:!1,w:!1,g:!1,c:!1,boat:!1},E={start:-10,x:0,z:0,heading:0,splashed:!0},P={x:1e9,z:1e9},_={},j=e&&e.palette||{},K=e&&e.state||0,I=null,V=[],W=null,r0=!1,S=null,H=null,J=st(K,"f")?Ce:-Ce,X=P0,u0=0,l0=0,m0=0,i0=-10,n0=0,k0=0,O0=3,gt=0,L0=null,A0=null,Z0=null,et=!0;t.floor.height=P0-xc-.6,t.floor.footprint=[0,0,.01,.01],t.floor.contact=0,t.floor.reach=.01,t.floor.pool=.01,t.floor.shadowReach=.01,t.bounds.center=[0,.2,-.3],t.bounds.radius=3.7,t.reflection={height:P0};let tt=(function(){let p=Wa(11),h=[[],[]],M=(L,D,G,Q,o0,a0=p()*_o,y0=0)=>{h[Math.abs(L-Le(D))<kt+.36?0:1].push(L,D,G,a0,p(),Q,o0,y0)},g=0;for(;g<zi;){let L=(p()-.5)*8.6,D=-4.4+p()*7,G=Ft(L,D)-P0,Q=Ii(L,D),o0=j0(1.4*qo(L*1.3+4,D*1.3)+.7*qo(L*4.2,D*4.2)-.55);G<.01+.08*qo(L*7,D*7)||p()<.45*Q+(G<.09?.35:0)+(D<-2.6?.4:0)||(M(L,D,(.03+.034*o0+.008*p())*(1-.68*Q),.012+.022*p(),.45+.6*p()),g+=1)}K0.forEach(L=>[-1,1].forEach(D=>{for(let G=0;G<90;G++){let[Q,o0]=[p()*_o,.21*Math.sqrt(p())];M(D*S0[L][0]+Math.sin(Q)*o0,S0[L][1]+Math.cos(Q)*o0,.015+.011*p()+.04*o0,.014,.35+.5*p())}}));let U=[...wo.grove,...wo.grove,...wo.grove,...wo.bushes];for(let L=0;L<Ti;L++){let[D,,G,Q]=U[L%U.length],o0=p()*_o,a0=p()**2,y0=Q*(L%U.length<3*wo.grove.length?.064+.06*a0:.75+.5*a0);M(D+Math.sin(o0)*y0,G+Math.cos(o0)*y0,.06+(.08-.05*a0)*p(),.012,.5)}for(g=0;g<Oa;){let L=p()<.5?-1:1,D=-2.8+p()*5.4,G=Le(D)+L*(kt-.05+p()**1.5*.17);if(Math.abs(D-W0)<.62)continue;let Q=g*8;T[Q]=G,T[Q+1]=D,T[Q+2]=.1+p()*.15,T[Q+3]=p()*Math.PI,T[Q+4]=p(),T[Q+5]=p(),T[Q+6]=(L<0?1:-1)*Math.PI/2+(p()-.5)*1.3,T[Q+7]=.0028+p()*.0025,g+=1}for(let L=0;L<Na;L++)N[L*4]=(p()-.5)*5.6,N[L*4+1]=-2+p()*3.6,N[L*4+2]=.12+p()*.45,N[L*4+3]=p();return h.map(L=>new Float32Array(L))})(),ot=Nr(t,{land:`${Va}${so}${Si}`,tufts:tt});[...K0.flatMap(m=>[-1,1].map(p=>[p*S0[m][0],S0[m][1],.17,.25])),[-Oo-.05,W0,.26,.6],[Oo+.05,W0,.26,.6]].forEach((m,p)=>O.set(m,p*4));let ct=(m,p)=>j[m]||p,v0=m=>jt(m,[]),zt=(m,p,h)=>m.map((M,g)=>M+(p[g]-M)*h);function yo(){let{colors:m,dark:p}=t,h=U=>v0(U).map((L,D)=>L*(p?[.36,.52,.62][D]:1));_.soil=v0(p?"#3a2b20":"#7a5c3e"),_.mud=v0(p?"#251c15":"#4d3b2b"),_.sand=v0(p?"#5f513d":"#c2a87c"),_.stone=v0(p?"#55524e":"#8e8a84"),_.weed=v0(p?"#16261a":"#3e5a2e"),_.reedBase=h("#3f5426"),_.reedTip=h("#97a35c"),_.reedDry=h("#c9b46a"),_.scatter=v0(p?"#0d2b2c":"#2f6058"),_.absorb=[1.55,.62,.72],_.foam=p?[.5,.56,.62]:[.95,.97,1],_.pad=p?[.0351,.1584,.0414]:[.0671,.239,.0328],_.petal=v0(p?"#f1dbe6":"#fff0f5").map(U=>U*(p?.8:1)),_.heart=v0("#f3c63c"),_.red=v0(m.red),_.warm=v0(m.yellow),_.ink=v0(p?m.text:m.ink),_.item=Object.fromEntries(K0.map(U=>[U,v0(ct(U,"#888888"))])),Qt.dress(s.w,p),vt.dress(s.g,p,r0),tn.dress(s.c,p),Yt.dress(c,p,zt([.42,.08,.02],_.item.f,.35)),i.material(0,{color:v0(ct("boat",p?"#d98a12":"#9a4a12")),roughness:.42,detail:[1,14,5e-4,0]}),i.material(1,{color:v0(p?"#8a613d":"#b58552"),roughness:.75,detail:[1,14,5e-4,0]}),i.material(2,{color:v0(p?"#7a5636":"#a87a4b"),roughness:.8,detail:[1,9,6e-4,1]}),i.material(3,{color:v0("#4a3222"),roughness:.55,detail:[1,30,4e-4,2]}),i.material(4,{color:v0("#3a3a3c"),roughness:.35,metalness:1}),i.material(5,{color:v0("#4a3222"),roughness:.55,detail:[1,30,4e-4,3]}),i.material(6,{color:v0(p?"#8a613d":"#b58552"),roughness:.7,detail:[1,14,5e-4,4]}),l.forEach(U=>{U.material(0,{color:v0(p?"#a98458":"#cfa877"),roughness:.6,detail:[1,24,4e-4,4]}),U.material(1,{color:v0("#3b2a1d"),roughness:.5,detail:[2,40,8e-4,0]})}),u.material(0,{color:v0("#4b6a5c"),roughness:.3,metalness:.3}),u.material(1,{color:v0("#e3e8e6"),roughness:.22,metalness:.6}),u.material(2,{color:v0("#d27a40"),roughness:.5,translucency:.5}),u.material(3,{color:v0("#101012"),roughness:.1}),d.forEach(U=>Fn.dress(U,p)),v.dress(p),ot.dress(p);let M=p?[.05,.08,.16]:[0,0,0];w.forEach(U=>U.rim.set(M)),s.c.rim.fill(0),He(p?m.surface:m.surface2,k.halo),k.halo[3]=.92,K0.forEach(U=>He(ct(U,"#888888"),z[U])),He(p?m.text:m.ink,z.ink),t.fog=p?.02:0;let g=t.studio.backdrop;t.mist.sun.set(p?[.36,.46,.66]:g.map(U=>U*.5)),t.mist.sky.set(p?[.045,.055,.09]:g.map((U,L)=>U*[.53,.55,.57][L])),t.mist.thick=p?1:.3,et=!0}function Ec(){((p,h,M)=>M.forEach((g,U)=>{let[L,D,G,Q,o0,a0]=h[g];p.joint(U+1,L,D,G,Q,o0,a0,0)}))(u,xa.joints,["tail"])}let Nt=(m,p)=>[p*S0[m][0],S0[m][1]],Mt=m=>m<0?1.2:-1.2,Be=()=>X+mi,V0=m=>m*Math.PI/2,fe=m=>m-_o*Math.round(m/_o);function Re(m){if(!I)return(st(K,"f")?1:-1)*Ce;let p=j0((m-I.rowStart)/(I.rowEnd-I.rowStart)),h=.016*Math.sin(Math.PI*p)*Math.sin(rc*(m-I.rowStart));return I.from*Ce+(I.to-I.from)*Ce*j0(Y0(p)+h)}function Ya(m,p,h){let M=m,g=-m,U=p.find($=>$!=="f")||null,L=U&&U!=="c"?U:null,D=U==="c",G={},Q={},o0={},a0=[],y0=[],s0=$=>({ground:$}),Z=$=>({boat:$}),g0=$=>s0([$*Oo,W0]),z0=$=>s0([$*le[0],le[1]]),B0=($,e0)=>Math.atan2(e0[0]-$[0],e0[1]-$[1]),p0=($,e0,b0,R0={})=>{let J0=Q[$]||0,D0={t0:J0,t1:J0+b0,kind:e0,faced:o0[$]??Mt(M),...R0};return(G[$]=G[$]||[]).push(D0),Q[$]=D0.t1,o0[$]=D0.yaw??V0(-M),D0},N0=($,e0,{face:b0,holding:R0=!1}={})=>{let[J0,D0]=[$,e0].map(Lt=>Lt.ground||[Lt.boat*Y,W0]),yt=b0??B0(J0,D0);return{way:_s({from:J0,to:D0,faces:[o0.f??Mt(M),yt],unit:Y,floor:$.ground?St:()=>0,hurdles:$.ground?[]:ki}),aboard:!$.ground,yaw:yt,holding:R0}},f0=($,e0,b0)=>{let R0=N0($,e0,b0);p0("f","walk",R0.way.lasts,R0)},C0=($,e0,b0)=>{let R0=[$,e0].map(D0=>{let{y:yt,pitch:Lt}=D0.ground?ra({x:D0.ground[0],z:D0.ground[1],yaw:V0(-M)},St,Y).feet[0]:{y:Se,pitch:0};return{high:yt-Se,slope:Lt}}),J0=p0("f","step",sc,{from:$,to:e0,holding:b0,levels:R0});a0.push(J0.t0+.5*sc)},wt=($,e0,b0,R0,J0)=>{let D0=Q[$]||0,yt=Ke(pi[$][b0].map(([$t,ue])=>[e0*$t,ue]),{speed:ac[$],from:R0,to:J0}),Lt=p0($,"roam",yt.lasts+Je*In[$],{way:yt,yaw:J0});return y0.push({begin:D0,end:b0==="out"?Lt.t1:1/0,period:In[$],first:$e(D0,D0+yt.lasts,In[$]),at:$t=>yt.at($t-D0),unit:Y}),Lt},Tt=($,e0,b0,R0,J0)=>{let[D0,yt,,Lt]=Jo[e0].times,$t=p0($,"leap",ta(Jo[e0]),{how:e0,from:b0,to:R0,stands:J0});return a0.push(e0==="out"?$t.t0+D0+yt/2:$t.t1-Lt),$t},ut=($,e0)=>{let b0=Math.hypot(e0[0]-$[0],e0[1]-$[1])||1;return[$[0]+(e0[0]-$[0])/b0*qa,$[1]+(e0[1]-$[1])/b0*qa]},M0=M*F0.seat,w0=M*(F0.seat+Ln[0]),H0=M*(qa/Y-F0.cabbage);if(h){let{hop:$,row:e0}=Mi;return p.forEach(b0=>{let R0=b0==="f"?M0:b0==="c"?-M*F0.cabbage:-M*F0.cargo,J0=V0(b0==="f"?M:-M);p0(b0,"hop",$,{from:s0(Nt(b0,M)),to:Z(R0),yaw:J0}),p0(b0,"ride",e0,{at:Z(R0),yaw:J0,seated:b0==="f"}),p0(b0,"hop",$,{from:Z(R0),to:s0(Nt(b0,g)),yaw:Mt(g)})}),{plan:G,rowStart:$,rowEnd:$+e0,putOut:$,ship:$,arrives:2*$+e0,end:2*$+e0,landings:[$,$+e0],roams:y0,from:m}}let X0=Nt("f",M);if(L){let $=wt(L,M,"out",Mt(M),V0(-M)),[e0,b0]=z0(M).ground,R0=Z(M*di[L]),J0=Tt(L,"in",z0(M),R0,Pe(L,{x:e0,z:b0,yaw:V0(-M)},Ft(e0,b0),y0[0],$.t1));Tt(L,"over",R0,Z(-M*F0.cargo));let D0=J0.t1+.65-N0(s0(X0),g0(M),{face:V0(-M)}).way.lasts;D0>0&&p0("f","wait",D0,{at:s0(X0),yaw:Mt(M)})}else if(D){let $=Nt("c",M),e0=ut($,X0);f0(s0(X0),s0(e0)),p0("f","bend",Sn,{at:s0(e0),yaw:B0(e0,$),act:"lift",spot:s0($)}),X0=e0}f0(s0(X0),g0(M),{holding:D,face:V0(-M)}),C0(g0(M),Z(M*F0.near),D),D?(f0(Z(M*F0.near),Z(H0),{holding:D}),p0("f","bend",Sn,{at:Z(H0),yaw:V0(-M),act:"set",spot:Z(-M*F0.cabbage)}),f0(Z(H0),Z(w0))):f0(Z(M*F0.near),Z(w0),{face:V0(M)}),p0("f","sit",xi,{from:Z(w0),to:Z(M0),yaw:V0(M)});let he=Q.f+cc-ic,lo=he+Mc,Uo=lo+.05;if(p0("f","ride",lo+lc-ic-Q.f,{at:Z(M0),yaw:V0(M),seated:!0}),L){p0(L,"ride",Uo-Q[L],{at:Z(-M*F0.cargo),yaw:V0(-M)});let[$,e0]=z0(g).ground;Tt(L,"out",Z(-M*F0.cargo),z0(g),Pe(L,{x:$,z:e0,yaw:V0(g)},Ft($,e0))),wt(L,g,"home",V0(g),Mt(g))}p0("f","stand",gi,{from:Z(M0),to:Z(w0),yaw:V0(M)}),D?(f0(Z(w0),Z(H0)),p0("f","bend",Sn,{at:Z(H0),yaw:V0(-M),act:"lift",spot:Z(-M*F0.cabbage)}),f0(Z(H0),Z(-M*F0.near),{holding:D})):f0(Z(w0),Z(-M*F0.near)),C0(Z(-M*F0.near),g0(g),D);let io=g0(g).ground;if(D){let $=Nt("c",g),e0=ut($,io);f0(s0(io),s0(e0),{holding:D}),p0("f","bend",Sn,{at:s0(e0),yaw:B0(e0,$),act:"set",spot:s0($)}),io=e0}if(f0(s0(io),s0(Nt("f",g)),{face:Mt(g)}),D){let $=G.f.filter(D0=>D0.kind==="bend"),e0=$.map(D0=>(D0.t0+D0.t1)/2),b0=[s0(Nt("c",M)),Z(-M*F0.cabbage),s0(Nt("c",g))],[R0,J0]=[Mt(M)-$[0].yaw,Mt(g)-$[3].yaw];G.c=[{t0:0,t1:e0[0],kind:"rest",at:b0[0],yaw:Mt(M)},{t0:e0[0],t1:e0[1],kind:"carried",from:R0,to:R0},{t0:e0[1],t1:e0[2],kind:"rest",at:b0[1],yaw:V0(-M)+R0},{t0:e0[2],t1:e0[3],kind:"carried",from:R0,to:J0},{t0:e0[3],t1:e0[3]+.01,kind:"rest",at:b0[2],yaw:Mt(g)}]}return{plan:G,rowStart:he,rowEnd:lo,putOut:cc,ship:lc,arrives:Q.f,end:Math.max(...Object.values(Q),Uo+1),landings:a0,roams:y0,from:m}}function Pe(m,p,h,M=null,g=0){let{legs:U}=eo[m],[L,D]=[Math.cos(p.yaw),Math.sin(p.yaw)],G=(o0,a0)=>(St(o0,a0)-h)/Y,Q=U.map(({aside:o0,sole:a0})=>G(p.x+(L*o0+D*a0[1])*Y,p.z+(-D*o0+L*a0[1])*Y));return{stance:ks(eo[m],(Q[0]+Q[1])/2,(Q[2]+Q[3])/2),feet:M?Ts(eo[m],g,M).map(({x:o0,z:a0,air:y0,step:s0},Z)=>{let[g0,z0]=[(o0-p.x)/Y,(a0-p.z)/Y];return[G(o0,a0),D*g0+L*z0,L*g0-D*z0-U[Z].aside,y0,s0]}):U.map(({sole:o0},a0)=>[Q[a0],o0[1],0,0,0])}}let Un=(m,p=0)=>({stance:{height:p,ahead:0,pitch:0},feet:eo[m].legs.map(({sole:h})=>[p,h[1],0,0,0])}),Ac=({stance:m,feet:p},h)=>({stance:{...m,height:m.height+h},feet:p.map(([M,...g])=>[M+h,...g])}),E0=new Float32Array(3),U0=new Float32Array(3);function Jt(m,p,h){return m.ground?(h[0]=m.ground[0],h[2]=m.ground[1],h[1]=Ft(h[0],h[2])):(h[0]=Re(p)+m.boat*Y,h[1]=Be(),h[2]=W0),h}function Fc(m,p){let h=b[m],M=I.plan[m],g=M[M.length-1];for(let D=0;D<M.length;D++)if(p<M[D].t1){g=M[D];break}let U=g.t1-g.t0,L=j0((p-g.t0)/Math.max(1e-6,U));if(Xa(h),p>=g.t1&&g===M[M.length-1]&&g.kind!=="ride"){let[D,G]=Nt(m,I.to);h.x=D,h.z=G,h.y=Ft(D,G),h.yaw=Mt(I.to);return}if(m==="f"){let D=M[0].kind==="wait"?M[0].t1:0;h.calm=1-Y0(j0(Math.min((p-D)/.4,(I.arrives-p)/.5)))}switch(g.kind){case"wait":case"rest":case"ride":case"bend":{Jt(g.at,p,E0),h.x=E0[0],h.y=E0[1],h.z=E0[2],h.aboard=g.at.boat!==void 0,g.yaw!==void 0&&(h.yaw=g.yaw),g.kind==="ride"&&(h.sit=g.seated?1:0),g.kind==="bend"&&(h.bend=Y0(j0(Math.min(L,1-L)/.42)),h.stoop=g,h.holding=g.act==="lift"?L>=.5:L<.5,h.grasp=h.holding?1:Y0(Y0(j0((g.act==="lift"?L:1-L)/.46))));break}case"step":{Jt(g.from,p,E0),Jt(g.to,p,U0);let D=Re(p)+Math.sign(g.from.boat||g.to.boat)*mc.at*Y,[G,Q]=[g.from,g.to].map((a0,y0)=>a0.ground?g.levels[y0].high*Y:Be()),o0=(Q-G)/Y;h.step=xr(L,{far:Math.abs(U0[0]-E0[0])/Y,rise:o0,rail:{at:Math.abs(D-E0[0])/Y,high:(X-G)/Y+mc.high},slopes:g.levels.map(({slope:a0})=>a0),leg:Pa}),h.aboard=(L<.5?g.from:g.to).boat!==void 0,h.poise=Math.sin(Math.PI*L),h.x=E0[0]+Math.sign(U0[0]-E0[0])*h.step.hips*Y,h.y=G,h.z=W0,h.yaw=V0(I.to),h.holding=!!g.holding,h.grasp=h.holding?1:0;break}case"walk":{let D=g.way.at(p-g.t0),G=g.aboard?Re(p):0;h.x=G+D.x+Math.cos(D.yaw)*D.sway*Y,h.z=D.z-Math.sin(D.yaw)*D.sway*Y,h.y=g.aboard?Be():Ft(h.x,h.z),h.yaw=D.yaw,h.walk=D.walk,h.aboard=g.aboard,h.foot={...D,over:G},h.holding=g.holding,h.grasp=h.holding?1:0;break}case"sit":case"stand":{let D=ji(L);Jt(g.from,p,E0),Jt(g.to,p,U0),h.x=E0[0]+(U0[0]-E0[0])*D,h.y=E0[1],h.z=E0[2],h.yaw=g.yaw,h.aboard=!0,h.sit=g.kind==="sit"?D:1-D;break}case"roam":{let D=g.way.at(p-g.t0);h.x=D.x,h.z=D.z,h.y=Ft(h.x,h.z),h.yaw=D.yaw,h.walk=D.walk;break}case"leap":{Jt(g.from,p,E0),Jt(g.to,p,U0);let D=(U0[1]-E0[1])/Y;h.leap=oa(L*U,Jo[g.how],{far:Math.abs(U0[0]-E0[0])/Y,from:g.from.ground?g.stands:Un(m),to:g.to.ground?Ac(g.stands,D):Un(m,D),body:eo[m]}),h.x=E0[0]+Math.sign(U0[0]-E0[0])*h.leap.gone*Y,h.y=E0[1],h.z=W0,h.yaw=V0(I.to);break}case"hop":{Jt(g.from,p,E0),Jt(g.to,p,U0);let D=Y0(L);for(let G=0;G<3;G++)h["xyz"[G]]=E0[G]+(U0[G]-E0[G])*D;h.y+=(.06+.12*Math.hypot(U0[0]-E0[0],U0[2]-E0[2]))*Math.sin(Math.PI*L),h.yaw=g.faced+fe(g.yaw-g.faced)*D,h.aboard=!0,h.hops=!0,m==="f"&&(h.sit=g.to.boat!==void 0?L:1-L);break}default:h.carried=!0,h.turned=g.from+fe(g.to-g.from)*Y0(L)}}function Xa(m){m.calm=1,m.walk=0,m.sit=0,m.bend=0,m.step=null,m.poise=0,m.leap=null,m.aboard=!1,m.hops=!1,m.foot=null,m.cheer=null,m.holding=!1,m.grasp=0,m.carried=!1,m.stoop=null,Object.assign(m,vc)}function ro(m,p,h,M){for(let g=0;g<Nn;g++)if(C[g*4+3]===0){C[g*4]=(m+Ot)/(2*Ot),C[g*4+1]=(p-q0)/(ht-q0),C[g*4+2]=h,C[g*4+3]=M,gt=1;return}}function Qa(){let m=t.still,p=I?I.u:0;X=P0+(m?0:.004*Math.sin(n0*1.7)+.002*Math.sin(n0*3.1+1)),J=Re(p),u0=I&&p>I.rowStart&&p<I.rowEnd?1:0,l0=I?j0(1+Math.min((p-I.rowStart)/I.putOut,(I.rowEnd-p)/I.ship)):0,m0=I?rc*Math.max(0,Math.min(p,I.rowEnd)-I.rowStart)+Math.PI/2:Math.PI/2;for(let h=0;h<K0.length;h++){let M=K0[h],g=b[M];if(I&&I.plan[M])Fc(M,p);else{let U=st(K,M)?1:-1,[L,D]=Nt(M,U);Xa(g),g.x=L,g.z=D,g.y=Ft(L,D),g.yaw=Mt(U)}if(W&&W.there.includes(M)&&W.plan.pose(M,Math.max(0,W.u),g),g.stood[0]=g.x,g.stood[1]=g.z,g.aside&&(g.x+=g.aside*Math.cos(g.yaw)*Y,g.z-=g.aside*Math.sin(g.yaw)*Y),W&&W.there.includes(M)&&(g.y=Ft(g.x,g.z)),S&&M!=="c"){let U=n0-S.start-xo.after[M],L=Math.floor(U/xo.every),D=U-L*xo.every;if(L>=0&&L<wi&&D<(M==="f"?wr:ta(Jo.joy)))if(M==="f")g.cheer=yr(D);else{let G=Pe(M,g,g.y);g.leap=oa(D,Jo.joy,{far:0,from:G,to:G,body:eo[M]})}}}if(I&&!m)for(let h=0;h<I.landings.length;h++)p>=I.landings[h]&&!I.splashed[h]&&(I.splashed[h]=!0,i0=n0,ro(J,W0,3.4,-.012));if(W&&(W.eaten=W.plan.eaten(W.u),!W.seen&&!m&&(!I||I.u>=I.arrives)&&(W.seen=W.u),b.f.grief=I&&I.u<I.arrives?0:Y0(j0((W.u-Math.max(W.plan.told,W.seen))/.6))),I&&(I.rate>0?p>=I.end:p<=0))if(I=null,V.length){let{next:h,back:M}=V.shift();Jn(h,!1,M,!1),cs()}else K===Vn&&!m&&(S={start:n0});Ue[0]=b.f.x,Ue[1]=b.f.y+.4,Ue[2]=b.f.z,zc(),Rc(),_c()}let No=new Float32Array(6),_e=new Float32Array(3);function kc(m,p,h,M,g=0){let U=b.f,L=Math.cos(U.yaw),D=Math.sin(U.yaw);return M[g]=U.x+(L*m+D*(h-U.back))*Y,M[g+1]=U.y+U.lift+p*Y,M[g+2]=U.z+(-D*m+L*(h-U.back))*Y,M}function Hn(m,p,h){let M=b.f,g=Math.cos(M.yaw),U=Math.sin(M.yaw),L=(m-M.x)/Y,D=(h-M.z)/Y;return[g*L-U*D,(p-M.y-M.lift)/Y,U*L+g*D+M.back]}function zc(){let m=t.still?0:n0,p=S?Y0(j0((n0-S.start)/.45))*Y0(j0((S.start+xo.lasts-n0)/.45)):0;co.dt=Math.max(0,n0-co.at),co.at=n0,Lc(),["w","g"].forEach(h=>Dc(h,m)),Ic(m,p),Sc(),Bc(m),K0.forEach(h=>{(h==="f"?c:s[h]).glow(H===h?t.dark?.2:.08:0)})}let co={w:1,g:1,at:0,dt:0};function Tc(m,p){return co[m]=t.still?p:co[m]+(p-co[m])*(1-Math.exp(-6*co.dt)),co[m]}let Za=(m,p)=>Math.max(-1.2,Math.min(1.2,fe(Math.atan2(p.x-m.x,p.z-m.z)-m.yaw)));function Cc(m){let p=b[m];if(p.leap)return{...p.leap,ahead:0,u:0};let h=W&&W.there.includes(m),M=h?Math.max(0,W.u):I?I.u:0,g=h?W.plan.roams[m]:I&&I.plan[m]&&I.roams.find(y0=>M>=y0.begin&&M<=y0.end),[U,L]=p.stood,{stance:D,feet:G}=p.aboard?Un(m):Pe(m,{x:U,z:L,yaw:p.yaw},Ft(U,L),g||null,M),Q=g?(M-g.begin)/g.period+g.first:0,o0=zs(eo[m],Q,p.walk),a0={height:D.height+o0.height-.08*p.prowl-.03*p.lunge-.07*p.buckle-.03*p.graze*p.low,ahead:p.ahead,pitch:D.pitch+o0.pitch+.06*p.lunge+.12*p.graze*p.low};return G[0][0]+=.05*p.lunge,G[0][1]+=(p.ahead+.12)*p.lunge,{...a0,legs:Cs(eo[m],a0,D.pitch,p.walk,G),push:0,reach:0,u:Q}}function Dc(m,p){let h=b[m],M=s[m],g=h.walk,U=m==="w",{height:L,ahead:D,pitch:G,legs:Q,push:o0,reach:a0,u:y0}=Cc(m),s0=h.slump,Z=1-s0;eo[m].legs.forEach(({bones:B0,front:p0},N0)=>{let f0=N0%2?-1:1,[C0,wt]=p0?[f0>0?-.12:-.3,f0>0?.3:.12]:[f0>0?.05:.2,.12],[Tt,ut,M0]=Q[N0].slice(B0.length);B0.forEach((w0,H0)=>M.pose(w0,Q[N0][H0]*Z+[C0,wt,-.1][H0]*s0,0,H0?0:M0*Z-h.away*s0*(f0===h.away?.3:.1))),M.shift(B0[0],-Tt*Math.sin(M0)*Z,Tt*Math.cos(M0)*Z,ut*Z)}),M.pose(1,G,0,h.fall),h.lift=(L+h.sunk)*Y,M.place(h.x+Math.sin(h.yaw)*D*Y,h.y+h.lift,h.z+Math.cos(h.yaw)*D*Y,h.yaw),M.scale(Ro[m],Ro[m],Ro[m]);let g0=.05*g*Math.sin(2*_o*y0)*(1-.6*h.prowl)-.5*G-.1*o0+.14*a0,z0=Tc(m,(1-g)*(1-h.lunge)*(1-h.notice)*(1-h.prowl)*(h.leap?0:1));if(U){let B0=(.3*Math.sin(p*.31)+.85*Math.max(-1,Math.min(1,-2*Math.sin(h.yaw)))*Y0(j0(2.2*Math.sin(p*.19+.9)-.9)))*z0*(1-h.sniff),p0=Za(h,b.g)*Math.max(h.notice,.8*h.prowl*(1-h.lunge)),N0=(.24+.05*Math.sin(p*9)*(1-.6*g))*(1-.85*Math.max(h.prowl,h.notice))*(1-.6*h.sniff);M.pose(Qt.neck,.05*Math.sin(p*.7)*z0+.34*h.prowl+.12*h.lunge+.85*h.sniff+g0,.4*B0+.45*p0+.16*h.shake*Math.sin((W?W.u:0)*30+1),.1*h.shake*Math.sin((W?W.u:0)*30)),M.pose(Qt.head,.16-.26*h.prowl-.1*h.lunge+.2*h.sniff+.02*Math.sin(p*.9),.6*B0+.5*p0,.04*Math.sin(p*.43)*z0),M.pose(Qt.jaw,Math.max(.02,N0+h.jaws),0,0),M.pose(Qt.tail,.12+.15*g+.1*h.prowl+.5*o0,Math.sin(p*(S?15:3))*(S?.5:.16)*(1-.5*g)*(1-h.prowl),0)}else{let B0=Math.max(h.chew,(1-g)*(1-h.graze)*(1-h.startle)*Z),p0=.36*Math.sin(p*.23+1)*z0*(1-h.graze)+.42*h.startle*Za(h,b.w),N0=Math.max(0,Math.sin(p*.83+2))**6*Math.sin(p*24),f0=.05*Math.sin(p*.5)*z0+g0-.22*h.startle+.3*h.buckle,C0=.03*Math.sin(p*.37+2)*z0+.12*h.startle;if(h.graze>0){let wt=h.height/Y-L-fc,Tt=h.reach/Y,[ut,M0]=vr(wt*Math.cos(G)+Tt*Math.sin(G)+fc-vt.root[0],Tt*Math.cos(G)-wt*Math.sin(G)-vt.root[1],vt.poll,vt.mouth);f0+=(ut-.06*h.tug-f0)*h.graze,C0+=(M0-.12*h.tug-C0)*h.graze}M.pose(vt.neck,f0*Z+.1*s0,(.45*p0+.4*h.aim*h.graze)*Z-h.away*.22*s0,0),M.pose(vt.head,C0*Z+.12*s0,(.55*p0+.6*h.aim*h.graze+.1*h.tug*Math.sin(h.low*40))*Z-h.away*.16*s0,.05*Math.sin(p*.41)*z0),M.pose(vt.jaw,(.01+.07*Math.max(0,Math.sin(p*(h.chew?11:5.2)))*B0+.34*h.gape+.2*h.startle)*Z+.05*s0,.05*Math.sin(p*(h.chew?5.5:2.6))*B0,0),M.pose(vt.tail,(.12+.2*Math.abs(N0)+(S?.6:0)+.3*h.startle)*Z-.5*s0,.45*N0*Z,0),r0!==h.slump>.5&&(r0=!r0,vt.dress(M,t.dark,r0))}}function Ic(m,p){let h=b.f,{bend:M,high:g,point:U}=h.cheer||{bend:0,high:0,point:0},L=h.aboard?Be():0,D={sway:0,list:0,twist:0,swing:0,lead:0,over:0,...h.foot||ra(h,h.aboard?()=>0:St,Y,.7*U)},G=Fa(h.bend,Pa,_a),Q=h.sit>0&&[.2,.42].map(M0=>{let w0=h.sit*Y0(j0((l0-M0)/.55));return wn(Se-hc+(hc-Fi)*h.sit+.018*w0,Ln[0]*h.sit+(Ln[1]-Ln[0])*w0,qn,On,-.26*w0)}),o0=h.calm*(1-h.walk)*(1-h.sit)*(1-p),a0=.045*o0+D.list,y0=Q||(h.step?h.step.legs:[[0,0,0],[0,0,0]]),s0=h.hops?1:Q?1-h.calm*(1-j0(8*h.sit)):Y0(j0(3*h.poise)),Z=Math.min(...(Q||[[G.thigh-.66*M,G.knee+1.24*M]]).map(([M0,w0])=>yn(M0,w0,qn,On)[0])),g0=h.sit*Y0(l0),z0=(1-Math.sin(m0))/2,p0=.8*(h.sit*Y0(j0(Math.min(l0/Po,(.84-l0)/.42))))+(.34-.58*z0)*g0,N0=.4*p0+G.pelvis,f0=(D.hips-Ie+g-.0042*o0)*Y+L-h.y,C0=(-(Ie-Se)-Z-(_a[0][1]-Ie)*(1-Math.cos(N0)))*Y;h.lift=h.step?f0+((h.step.height-Ie)*Y-f0)*s0:f0*(1-s0)+C0,h.back=G.back,c.place(h.x-Math.sin(h.yaw)*h.back*Y,h.y+h.lift,h.z-Math.cos(h.yaw)*h.back*Y,h.yaw),c.scale(Y,Y,Y),c.pose(1,N0,D.twist,a0),c.pose(2,.04*h.walk+.2*h.poise+uc*h.grasp+G.chest+.55*Math.sin(Math.PI*h.sit)*(1-g0)+.6*p0+.3*M,-.8*D.twist+.3*D.lead,-1.5*a0),c.pose(3,.4*Math.sin(Math.PI*h.bend)-.12*h.bend-.1*g0+.16*h.grief,.22*Math.sin(m*.45)*(1-h.walk)*(1-g0)*(1-h.bend)*(1-h.grief)+.2*Math.sin(m*2.6)*h.grief+.5*D.lead,.8*a0);let wt=Float32Array.from(c.bone(1));Ai.forEach(({bones:M0,joints:w0},H0)=>{let X0=H0?-1:1,{x:he,y:lo,z:Uo,yaw:io,pitch:$}=D.feet[H0],[e0,b0,R0]=y0[H0],[J0,D0]=yn(e0,b0,qn,On),yt=[J0,D0].map((ue,bo)=>w0[0][0]*wt[4*bo+4]+w0[0][1]*wt[4*bo+5]+w0[0][2]*wt[4*bo+6]+wt[4*bo+7]+ue),Lt=Hn(he+D.over,L+(lo+g)*Y,Uo),$t=fe(io-h.yaw)*(1-s0);qs(c,1,M0,w0,{at:[w0[2][0]+.03*X0*h.sit,yt[0],yt[1]].map((ue,bo)=>Lt[bo]+(ue-Lt[bo])*s0),yaw:$t,pitch:$+(e0+b0+R0-$)*s0,knee:.6*$t+.1*X0*h.sit})});let Tt=.04*Math.sin(m*1.3),ut=(M0,w0)=>M0+(w0-M0)*p*(1-.75*M);if([[4,5,14,1],[6,7,15,-1]].forEach(([M0,w0,H0,X0],he)=>{let lo=.3*X0*Math.max(-1,Math.min(1,D.swing/.62)),Uo=lo+Tt*X0,io=-.3*X0,$=h.sit*(1-g0);c.pose(M0,ut((Uo-.16*h.poise)*(1-$)-.5*$,-2.6),0,ut(io+.08*X0*$+.26*X0*h.poise,0)),c.pose(w0,ut(-(.2+(.25+.3*Math.max(0,-lo))*h.walk+.4*h.poise)*(1-$)-.95*$,-.2),0,0),c.pose(H0,0,0,0)}),g0>0){let M0=h.sit*Y0(Y0(j0(l0/Po)));for(let w0=0;w0<2;w0++){let H0=w0===0?1:-1,X0=-Math.sin(h.yaw)*H0>0?0:3;Gn(w0,Hn(No[X0],No[X0+1],No[X0+2]),[H0,-.5,-.6],1.2*H0,M0)}}else if(h.grief>0)for(let M0=0;M0<2;M0++){let w0=M0===0?1:-1;Gn(M0,[.115*w0,1.6,.09],[w0,-.6,.35],0,h.grief,.24*Math.sin(Math.PI*h.grief))}else if(h.grasp>0){let M0=ts();for(let w0=0;w0<2;w0++){let H0=w0===0?1:-1;Gn(w0,[M0[0]+De.aside*H0,M0[1]+De.up,M0[2]],[H0,-1,-.4],0,h.grasp)}}}let qe=[{parent:2,upper:4,lower:5},{parent:2,upper:6,lower:7}];function Gn(m,p,h,M,g,U=0){let L=m===0?1:-1,{shoulder:D,elbow:G,wrist:Q,along:o0,grip:a0}=Yt.arm,y0=(f0,C0,wt,Tt)=>{let ut=c.bone(f0);return[0,4,8].map(M0=>ut[M0]*C0*L+ut[M0+1]*wt+ut[M0+2]*Tt+ut[M0+3])},s0=y0(qe[m].upper,...D),Z=y0(qe[m].lower,...Q.map((f0,C0)=>f0+o0[C0]*a0)),g0=Z.map((f0,C0)=>f0-s0[C0]),z0=y0(qe[m].upper,...G).map((f0,C0)=>f0-s0[C0]),B0=(z0[0]*g0[0]+z0[1]*g0[1]+z0[2]*g0[2])/(g0[0]**2+g0[1]**2+g0[2]**2),p0=z0.map((f0,C0)=>f0-g0[C0]*B0),N0=Math.hypot(...p0)||1;pr(c,qe[m],Yt.arm,L,Z.map((f0,C0)=>f0+(p[C0]-f0)*g+(C0===2?U:0)),p0.map((f0,C0)=>f0/N0+(h[C0]-f0/N0)*g),M*g,g)}function ts(){let m=b.f,p=[0,.86+.17*m.poise,.33];if(!m.stoop)return p;Jt(m.stoop.spot,I?I.u:0,E0);let h=Hn(E0[0],E0[1],E0[2])[0],M=[(E0[1]-m.y)/Y,Math.hypot(E0[0]-m.x,E0[2]-m.z)/Y],g=s0=>Fa(s0,Pa,_a,uc).shoulder,[[U,L],[D,G]]=[[p.slice(1),0],[M,1]].map(([[s0,Z],g0])=>{let[z0,B0]=g(g0);return[Math.hypot(s0+De.up-z0,Z-B0),Math.atan2(Z-B0,z0-s0-De.up)]}),[Q,o0]=g(m.bend),a0=U+(D-U)*m.bend,y0=L+(G-L)*m.bend;return[h*m.bend,Q-Math.cos(y0)*a0-De.up-m.lift/Y,o0+Math.sin(y0)*a0+m.back]}function Sc(){let m=b.c,p=b.f;if(m.carried||p.stoop&&p.holding){let g=ts();kc(g[0],g[1],g[2],_e),m.x=_e[0],m.y=_e[1],m.z=_e[2],m.yaw=p.yaw+(m.turned||0)}m.lift=0,s.c.place(m.x,m.y,m.z,m.yaw),s.c.scale(Ro.c,Ro.c,Ro.c);let h=W?W.plan.from-m.yaw:0,M=W&&W.eaten?.09*b.g.tug:0;s.c.bite(W?W.eaten:0,h),s.c.pose(1,M*Math.cos(h),0,-M*Math.sin(h))}function Lc(){let m=Rn.middle+Rn.wide*Math.sin(m0),p=Y0(j0(-Math.cos(m0)/.55));l.forEach((h,M)=>{let g=M%2,U=M<2?0:1,L=U?1:-1,D=!!I&&I.from===L,G=D?l0:0,Q=Y0(j0((G-Po)/.4)),o0=Y0(j0((G-Po-.14)/(.86-Po))),a0=g===0?1:-1,[y0,s0,Z]=an(a0,L),g0=L*to.middle+(y0-L*to.middle)*o0,z0=Bn.y+(s0-Bn.y)*Q+.08*Math.sin(Math.PI*j0((G-Po)/(1-Po))),B0=a0*(Bn.z[U]+(Math.abs(Z)-Bn.z[U])*o0),p0=-L*Math.PI/2,N0=p0+fe((a0>0?-L*m:Math.PI+L*m)-p0)*o0,f0=(dc.clear+dc.dip*p)*o0,C0=to.grip*Math.cos(f0);h.place(J+g0*Y,X+z0*Y,W0+B0*Y,N0),h.scale(Y,Y,Y),h.tilt(f0,0),D&&(No[g*3]=J+(g0+Math.sin(N0)*C0)*Y,No[g*3+1]=X+(z0-to.grip*Math.sin(f0))*Y,No[g*3+2]=W0+(B0+Math.cos(N0)*C0)*Y)})}function Bc(m){let p=n0-i0,h=p<1.6?.07*Math.exp(-2.8*p)*Math.sin(p*9):0,M=t.still?0:1,g=M*(.015*Math.sin(m*1.3)+h*.4),U=M*(.006*Math.sin(m*.9+1)+.01*Math.cos(m0)*u0+h*.6);i.place(J,X,W0,0),i.scale(Y,Y,Y),i.tilt(g,U),i.glow(H==="boat"?t.dark?.16:.07:0),a.place(J,X,W0,0),a.scale(Y,Y,Y),a.tilt(g,U)}function Rc(){let m=(n0-E.start)/Ci;if(m>=0&&m<1){let p=.34*m;u.show(!0),u.place(E.x+Math.sin(E.heading)*p,P0-.035+1.08*m*(1-m),E.z+Math.cos(E.heading)*p,E.heading),u.tilt(-1.05+2.1*m,0),u.scale(1.3,1.3,1.3),u.angle(1,.45*Math.sin(n0*28));return}u.show(!1),E.splashed||(E.splashed=!0,ro(E.x+Math.sin(E.heading)*.34,E.z+Math.cos(E.heading)*.34,2.4,-.016))}function Pc(){E.start=n0,E.x=Le(-1.4)+(F()-.5)*1.6,E.z=-2.3+F()*1.6,E.heading=F()*2*Math.PI,E.splashed=!1,ro(E.x,E.z,1.6,-.01),O0=n0+5+5*F()}function _c(){if(S&&n0-S.start<xo.lasts){let m=Math.sin(Math.PI*((n0-S.start)/xo.lasts));t.light(0,S0.f[0],1,.4,3,_.warm[0]*2.5*m,_.warm[1]*2.5*m,_.warm[2]*2.5*m),t.lightCount=1}else t.lightCount=0}let os=Object.fromEntries(K0.map(m=>[m,{across:0,up:0,half:22,aside:0,letter:1,name:1}])),Oe=[-1,10],Wn=14,es=0;function Ne(m,p,h,M,g,U){let L=m.across-M.across,D=p+g+2-Math.abs(L);return D>0&&m.up+h[0]<M.up+U[1]&&M.up+U[0]<m.up+h[1]?L<0?-D:D:0}function qc(){let m=t.ratio,p=t.width>=520,h=p?[16,26]:[3,13],M=t.camera.viewProj,g=t.still?1:1-Math.exp(-9*Math.max(0,n0-es));A.clear(),es=n0;for(let U=0;U<K0.length;U++){let L=K0[U],D=b[L],G=os[L],Q=L==="g"?.11:0,o0=D.x-Math.sin(D.yaw)*Q,a0=D.z-Math.cos(D.yaw)*Q,y0=D.y+(D.fall?0:D.lift)+Ga[L]*(1-.62*D.slump)+.05,s0=M[3]*o0+M[7]*y0+M[11]*a0+M[15],Z=L==="c"&&(D.carried||b.f.holding||b.g.graze>.3||W&&W.eaten)?0:1,g0=0;G.across=s0>0?((M[0]*o0+M[4]*y0+M[8]*a0+M[12])/s0+1)*t.width/2:1e9,G.up=((M[1]*o0+M[5]*y0+M[9]*a0+M[13])/s0+1)*t.height/2;for(let B0=0;B0<U;B0++){let p0=os[K0[B0]];(Ne(G,6,h,p0,6,h)||p&&Ne(G,6,h,p0,p0.half,Oe))&&(Z=0),[Ne(G,G.half,Oe,p0,6,h),Ne(G,G.half,Oe,p0,p0.half,Oe)].forEach(N0=>{g0=Math.abs(N0)>Math.abs(g0)?N0:g0})}let z0=Math.abs(g0)>Wn?0:Z;G.letter+=(Z-G.letter)*g,G.name+=(z0-G.name)*g,G.aside+=(Math.max(-Wn,Math.min(Wn,g0))-G.aside)*g,G.letter>.02&&A.text(L,o0,y0,a0,17*m,z[L],.5,p?.95:.2,G.letter),p&&G.name>.02&&(G.half=5.5*A.text(vi[L],o0,y0,a0,11*m,z.ink,.5-G.aside/(2*G.half),.15,.9*G.name))}A.text("left bank",-1.8,Ft(-1.8,1.7),1.7,12*m,z.ink,.5,-.36,.7),A.text("right bank",1.8,Ft(1.8,1.7),1.7,12*m,z.ink,.5,-.36,.7)}function Oc(m,p,h,M,g,U){let L=m[0]-h,D=m[1]-M,G=m[2]-g,Q=L*p[0]+D*p[1]+G*p[2],o0=Q*Q-(L*L+D*D+G*G-U*U),a0=o0>=0?-Q-Math.sqrt(o0):-1;return a0>0?a0:1/0}let Nc={f:[[.25,.26],[.6,.26]],w:[[.22,.3]],g:[[.22,.32]],c:[[.07,.14]]},ns=0;function Kn(m,p){let h=1/0,M=null,g=(U,L,D,G,Q)=>{let o0=Oc(m,p,L,D,G,Q);o0<h&&(h=o0,M=U,ns=(L-m[0])*p[0]+(D-m[1])*p[1]+(G-m[2])*p[2])};for(let U=-1;U<=1;U++)g("boat",J+U*_n*.6,P0+.03,W0,.3);for(let U=0;U<K0.length;U++){let L=b[K0[U]];Nc[K0[U]].forEach(([D,G])=>g(K0[U],L.x,L.y+L.lift+D,L.z,G))}return M}let Ue=new Float32Array(3);t.camera.subject=Ue,t.camera.look=(m,p,h)=>{if(!Kn(m,p))return!1;for(let M=0;M<3;M++)h[M]=m[M]+p[M]*ns;return!0};function as(m,p,h){if(p[1]>=-1e-4)return!1;let M=(P0-m[1])/p[1],g=m[0]+p[0]*M,U=m[2]+p[2]*M;return Math.abs(g)>Ot||U<q0+.3||U>ht-.3||Ft(g,U)>P0-.01?!1:(h[0]=g,h[1]=U,!0)}function ss(){K0.forEach(m=>{y[m]=!1}),Es(K).forEach(m=>{y[m.cargo||"f"]=!0}),y.boat=y.f}let rs=m=>!!m&&!I&&y[m];function Uc(m){let p=st(K,"f")?-1:1,h=["w","g","c"].filter(g=>st(K,g)!==st(K,"f"));W={plan:Hs(p,Object.fromEntries(h.map(g=>[g,Nt(g,p)])),Mt(p),tn.bites.map(g=>g.map(U=>U*Ro.c)),{speed:ac,period:In,unit:Y}),there:h,u:-m,told:!1,eaten:0,seen:0,state:K}}function cs(){I&&I.rate>0&&(I.rate=V.length?Math.max(3,(I.end-I.u)/Ei):1)}function Hc(m,p,h,M){let g=V[V.length-1];if(m!==(g?g.next:K)){if(!I||p||M||h&&!g&&I.rate>0){V.length=0,Jn(m,p,h,M);return}h&&g&&!g.back?V.pop():V.push({next:m,back:h}),cs()}}function Jn(m,p,h,M){let g=K,U=K0.filter(Q=>st(g,Q)!==st(m,Q)),L=st(h?m:g,"f")?1:-1,D=!M&&U.includes("f")&&U.length<=2&&U.every(Q=>st(g,Q)===st(g,"f")),G=h&&I&&I.rate>0?I:null;if(S=null,K=m,ss(),D&&!t.still&&h)I=G||{from:L,to:-L,...Ya(L,U,!1)},I.u=G?I.u:I.end,I.rate=-Math.max(3,I.u/bi),I.splashed=I.landings.map(()=>!0),W=null;else{let Q=D&&!t.still?Ya(L,U,p):null;I=Q&&{from:L,to:-L,...Q,u:0,rate:1,splashed:Q.landings.map(()=>!1)},W=null,Yn(K).length?(Uc(I?I.rowStart+yi:0),t.still&&(W.u=W.plan.end)):!I&&!M&&m===Vn&&!t.still&&(S={start:n0})}et=!0}function Gc(){if(!t.caps.floatTargets)return null;let m=()=>mt(o,{width:go,height:Mo,internalFormat:o.RGBA16F,format:o.RGBA,type:o.HALF_FLOAT}),p=[m(),m()],h=p.map(M=>Vt(o,M));return h.some(M=>!M)?(o.bindFramebuffer(o.FRAMEBUFFER,null),null):(h.forEach(M=>{o.bindFramebuffer(o.FRAMEBUFFER,M),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT)}),o.bindFramebuffer(o.FRAMEBUFFER,null),{textures:p,framebuffers:h,current:0,program:Ct(o,Eo,_i,{uState:9,uGround:8}),ready:!1,vao:o.createVertexArray()})}function Wc(){let m=mt(o,{width:ec,height:nc,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE}),p=Vt(o,m);return o.bindFramebuffer(o.FRAMEBUFFER,null),p?{texture:m,framebuffer:p,program:Ct(o,`${at}${Ge}${qi}`,`${at}${Oi}`,{uWaves:4,uGround:8}),mesh:nt(o,Ua(go-1,Mo-1)),ready:!1}:null}function ls(m){A0.ready||(Ut(o,A0.program),A0.ready=!0);let p=A0.program.uniforms;o.useProgram(A0.program.program),o.viewport(0,0,go,Mo),o.disable(o.DEPTH_TEST),o.disable(o.CULL_FACE),o.disable(o.BLEND),o.bindVertexArray(A0.vao),o.uniform2f(p.uTexel,1/go,1/Mo),o.uniform1f(p.uFlow,9e-4),o.activeTexture(o.TEXTURE8),o.bindTexture(o.TEXTURE_2D,L0.groundMap);for(let h=0;h<m;h++)o.uniform4fv(p.uSource,C),o.activeTexture(o.TEXTURE9),o.bindTexture(o.TEXTURE_2D,A0.textures[A0.current]),o.bindFramebuffer(o.FRAMEBUFFER,A0.framebuffers[1-A0.current]),o.drawArrays(o.TRIANGLES,0,3),A0.current=1-A0.current,C.fill(0);o.activeTexture(o.TEXTURE9),o.bindTexture(o.TEXTURE_2D,null),is()}function is(){Z0&&Kc(),r.draw(J,P0,W0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.enable(o.DEPTH_TEST),o.enable(o.CULL_FACE)}function Kc(){Z0.ready||(Ut(o,Z0.program),Z0.ready=!0);let m=Z0.program.uniforms;o.bindFramebuffer(o.FRAMEBUFFER,Z0.framebuffer),o.viewport(0,0,ec,nc),o.clearColor(0,0,0,1),o.clear(o.COLOR_BUFFER_BIT),o.useProgram(Z0.program.program),fs(m),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE),lt(o,Z0.mesh),o.disable(o.BLEND)}function fs(m){o.uniform2f(m.uTexel,1/go,1/Mo),o.uniform1f(m.uTime,t.still?0:n0),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,A0?A0.textures[A0.current]:L0.flat)}function Jc(){if(u0&&I&&I.rate>0){let m=Math.sign(I.to-I.from);if(ro(J+m*_n*.85,W0,3.2,-.006),ro(J-m*_n*.95,W0,2.2,.0022),Math.abs(Math.cos(m0)+.6)<.055){let p=Rn.middle+Rn.wide*Math.sin(m0);[1,-1].forEach(h=>{let[M,,g]=an(h,I.from);ro(J+(M-I.from*to.blade*Math.sin(p))*Y,W0+(g+h*to.blade*Math.cos(p))*Y,1.5,-.005)})}}}return yo(),Ec(),ss(),Qa(),{gpu(){o.activeTexture(o.TEXTURE15);let m=mt(o,{width:I0+1,height:ft+1,internalFormat:o.RG16F,format:o.RG,type:o.FLOAT,data:x}),p=(h,M,g)=>({buffer:h,stride:M,attributes:g});L0={groundMap:m,ground:{mesh:nt(o,Di()),program:t.program({vertex:Li,fragment:Bi,samplers:{uGround:8,...ot.samplers}})},reeds:{mesh:nt(o,$i(),p(Bt(o,o.ARRAY_BUFFER,T),32,[{location:3,size:4,offset:0},{location:4,size:4,offset:16}])),program:t.program({vertex:Ri,fragment:Pi,samplers:{uGround:8}})},water:{mesh:nt(o,Ua(80,200)),program:t.program({vertex:Ni,fragment:Ui,samplers:{uReflection:2,uCaustics:3,uWaves:4,uGround:8}})},lily:{mesh:nt(o,Vs(),p(Bt(o,o.ARRAY_BUFFER,q),20,[{location:3,size:4,offset:0},{location:4,size:1,offset:16}])),program:t.program({vertex:Hi,fragment:Gi,samplers:{uWaves:4,uGround:8}})},flies:{mesh:nt(o,us(),p(Bt(o,o.ARRAY_BUFFER,N),16,[{location:3,size:4,offset:0}])),program:t.program({vertex:Wi,fragment:Ki})},flat:mt(o,{width:1,height:1,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,data:new Uint8Array(4)}),even:mt(o,{width:1,height:1,internalFormat:o.RGBA8,format:o.RGBA,type:o.UNSIGNED_BYTE,data:new Uint8Array([32,0,0,255])})},A0=Gc(),Z0=Wc(),r.gpu(),t.mist.gpu(),w.forEach(h=>h.gpu()),ot.gpu(),gt=1,et=!0},theme:yo,message(m){switch(m.type){case"state":Hc(m.state,m.quick,m.back,m.fresh);break;case"palette":j=m.palette||j,yo();break;default:}},hover(m,p){let h=m?Kn(m,p):null,M=rs(h)?h:null;M!==H&&(H=M,et=!0),m&&!h&&as(m,p,U0)&&Math.hypot(U0[0]-P.x,U0[1]-P.z)>.035&&(ro(U0[0],U0[1],1.6,-.0032),P.x=U0[0],P.z=U0[1])},tap(m,p){let h=Kn(m,p);rs(h)?t.send({type:"take",cargo:h==="f"||h==="boat"?null:h}):!h&&as(m,p,U0)&&ro(U0[0],U0[1],2.6,-.02)},motion(){if(t.still){if(I=null,S=null,E.start=-10,V.length){let{next:m}=V.pop();V.length=0,Jn(m,!1,!1,!0)}W&&(W.u=W.plan.end),E.splashed=!0}et=!0},update(m){let p=!!(I||W||S&&n0-S.start<xo.lasts);if(t.still||(n0+=m,I&&(I.u+=m*I.rate),W&&(W.u+=m)),W&&!W.told&&W.u>=W.plan.told&&(W.told=!0,t.send({type:"lost",state:W.state})),S&&n0-S.start>=xo.lasts&&(S=null),!t.still&&n0>O0&&Pc(),Qa(),v.clear(t.still?0:m),B[0]=n0,t.mist.drift.set(t.still?[0,0,0]:[.011*n0,.002*n0,.006*n0]),L0&&A0&&!t.still){k0=Math.min(3,k0+m/ui);let M=0;for(;k0>=1;)k0-=1,M+=1;M&&(Jc(),ls(M))}else L0&&gt&&(A0?ls(1):is());gt=0,(p||et)&&t.shadowsMoved();let h=et;return et=!1,!t.still||p||h},draw(m){if(!L0)return;let p=m!=="shadow",h=m==="reflection";if(o.activeTexture(o.TEXTURE8),o.bindTexture(o.TEXTURE_2D,L0.groundMap),s.w.draw(m),s.g.draw(m),s.c.draw(m),c.draw(m),i.draw(m),l.forEach(L=>L.draw(m)),p){h||a.draw(m);let L=L0.ground.program.color,D=L.uniforms;o.useProgram(L.program),ot.bind(D),o.uniform3fv(D.uSoil,_.soil),o.uniform3fv(D.uMud,_.mud),o.uniform3fv(D.uSand,_.sand),o.uniform3fv(D.uStone,_.stone),o.uniform4fv(D.uWorn,O),lt(o,L0.ground.mesh)}if(u.draw(m),d.forEach(L=>L.draw(m)),v.draw(m),!p)return;ot.draw(m);let M=L0.reeds.program.color;if(o.useProgram(M.program),o.uniform1f(M.uniforms.uTime,t.still?0:n0),o.uniform1f(M.uniforms.uWind,t.still?0:.25),o.uniform1f(M.uniforms.uLean,.2),o.uniform3fv(M.uniforms.uBase,_.reedBase),o.uniform3fv(M.uniforms.uTip,_.reedTip),o.uniform3fv(M.uniforms.uDry,_.reedDry),o.disable(o.CULL_FACE),lt(o,L0.reeds.mesh,Oa),o.enable(o.CULL_FACE),!h){let L=L0.water.program.color,D=L.uniforms;o.useProgram(L.program),o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,Z0?Z0.texture:L0.even),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,A0?A0.textures[A0.current]:L0.flat),B[1]=t.reflected?1:0,B[2]=Z0?1:0,o.uniform4fv(D.uWater,B),o.uniform1f(D.uHasWaves,A0?1:0),o.uniform2f(D.uTexel,1/go,1/Mo),o.uniform3fv(D.uScatter,_.scatter),o.uniform3fv(D.uAbsorb,_.absorb),o.uniform3fv(D.uFoam,_.foam),o.uniform3fv(D.uSand,_.sand),o.uniform3fv(D.uMud,_.mud),o.uniform3fv(D.uStone,_.stone),o.uniform3fv(D.uWeed,_.weed),o.uniform3fv(D.uFirst,t.camera.first),lt(o,L0.water.mesh);let G=L0.lily.program.color;o.useProgram(G.program),o.uniform1f(G.uniforms.uHasWaves,A0?1:0),o.uniform2f(G.uniforms.uTexel,1/go,1/Mo),o.uniform1f(G.uniforms.uTime,t.still?0:n0),o.uniform3fv(G.uniforms.uPad,_.pad),o.uniform3fv(G.uniforms.uPetal,_.petal),o.uniform3fv(G.uniforms.uHeart,_.heart),o.disable(o.CULL_FACE),lt(o,L0.lily.mesh,pc.length),o.enable(o.CULL_FACE)}let g=L0.flies.program.color,U=t.dark;o.useProgram(g.program),o.uniform1f(g.uniforms.uTime,t.still?0:n0),o.uniform1f(g.uniforms.uSize,U?.035:.014),o.uniform1f(g.uniforms.uBlink,U&&!t.still?1:0),o.uniform4f(g.uniforms.uColor,U?2.2:1,U?2.6:.98,U?.7:.9,U?0:.7),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o.depthMask(!1),o.disable(o.CULL_FACE),lt(o,L0.flies.mesh,Na),o.enable(o.CULL_FACE),o.depthMask(!0),o.disable(o.BLEND)},overlay(m,p){qc(),k.screenWidth=m,k.screenHeight=p,A.draw(k)},resize(){et=!0}}}export{uu as camera,Vi as default,mu as load};
