import{a as Rs,b as Bs,c as gt,d as Io,e as Xt,f as $t,g as Ps,h as Lo}from"./chunk-JJ7JEHEU.js";import{a as ct,b as Ye,c as Is,f as io,i as Ls}from"./chunk-JLNHCMHF.js";import{a as $o}from"./chunk-MQ6QIYLF.js";import{A as aa,B as Jo,F as Ds,b as na,j as no,k as Ve,p as Dt,q as Wt,r as Kt,t as Cs,u as lt,v as vt,w as Ss,x as xt,z as Jt}from"./chunk-6WURGTSP.js";var _s="models/cabbage-8014aeaf.bin";var Os="models/farmer-99109f78.bin";var qs="models/goat-e5b5f330.bin";var Ns="models/wolf-424bf5c3.bin";var J0=["f","w","g","c"],Us={f:"farmer",w:"wolf",g:"goat",c:"cabbage"},sa={f:8,w:4,g:2,c:1};var ra=15,it=(t,o)=>t&sa[o]?1:0;function Xe(t){let o=it(t,"f");return[["w","g"],["g","c"]].filter(([n,e])=>it(t,n)!==o&&it(t,e)!==o)}function Hs(t){return Xe(t).map(([o,n])=>`the ${Us[o]} eats the ${Us[n]}`).join(" and ")||null}function Gs(t){if(Hs(t))return[];let o=it(t,"f");return[null,"w","g","c"].filter(n=>n===null||it(t,n)===o).map(n=>{let e=t^sa.f^(n?sa[n]:0);return{cargo:n,next:e,problem:Hs(e)}})}var W0=(t,o=0,n=1)=>Math.min(n,Math.max(o,t)),Nt=t=>t*t*(3-2*t),ge=(t,o,n)=>t+(o-t)*n,ve=(t,o,n,e,s)=>o+(e-o)*Nt(t)+t*(1-t)*((1-t)*n-t*s),jo=([t,o],n)=>[t*Math.cos(n)-o*Math.sin(n),t*Math.sin(n)+o*Math.cos(n)],Vo=([t,o])=>Math.atan2(-o,-t),ca=(t,o)=>[t[0]+o[0],t[1]+o[1]],yo=(t,o)=>[t[0]-o[0],t[1]-o[1]],Ws=(t,o)=>[t[0]*o,t[1]*o],xe=t=>Math.hypot(t[0],t[1]);function la(t,{fore:o,hind:n}){let e=Object.fromEntries(t.map(([l,,a])=>[l,a])),s=(l,a,{sole:[i,r],...f})=>({bones:l,after:a,front:l.length===2,aside:e[l[l.length-1]][0],joints:l.map(c=>e[c].slice(1)),heel:[0,i],toe:[0,r],sole:[0,(i+r)/2],...f});return{middle:e[1].slice(1),legs:[s([5,6],.25,o),s([7,8],.75,o),s([9,10,13],0,n),s([11,12,14],.5,n)]}}function Ks(t,{middle:o},{height:n,ahead:e=0,pitch:s},[l,a,i=0],r,f,c=0){let{joints:h,front:v}=t,p=ca([o[0]+n,o[1]+e],jo(yo(h[0],o),s)),g=v?W0(.16*(a-e-t.sole[1]),-.05,.05):0,x=[p[0],p[1]+g],M=t.flat*r+f,w=M>r?t.toe:t.heel,F=w[1]-t.sole[1],C=ca([x[0]-Math.hypot(x[0]-l,i)-Math.tan(r)*F,a+F],jo(yo(h[h.length-1],w),M)),z=yo(C,x),q=xe(z),S=Math.atan2(i,x[0]-l);if(v){let W=yo(h[1],h[0]),r0=ge(xe(W)-q,.055,c),R=Vo(z)-Vo(W);return[R-s,M-R,...jo(ca(Ws(z,-r0/q),[0,g]),-s),S]}let[P,N]=[yo(h[1],h[0]),yo(h[2],h[1])],[T,A]=[xe(P),xe(N)],[E,k]=[.9*(T+A),.07*(T+A)],O=q<E?Math.max(q,Math.abs(T-A)+.02):E+k*(1-Math.exp((E-q)/k)),_=Vo(z),J=_-Math.acos((T*T+O*O-A*A)/(2*T*O)),K=Vo(yo(jo([-O,0],_),jo([-T,0],J))),[L,V]=[J-Vo(P),K-Vo(N)];return[L-s,V-L,M-V,...jo(Ws(z,Math.max(0,q-O)/q),-s),S]}function Js({legs:t},o,n){let[e,s]=[t[0].sole[1],t[2].sole[1]];return{height:o+(n-o)*e/(e-s),ahead:0,pitch:Math.atan2(n-o,e-s)}}function $s({legs:t},o,n){let[e,s]=[t[0],t[2]].map(i=>n*(-.014+.007*Math.cos(4*Math.PI*(o-i.after-.3)))),[l,a]=[t[0].joints[0][1],t[2].joints[0][1]];return{height:ge(s,e,-a/(l-a)),pitch:Math.atan2(s-e,l-a)}}function z1(t){let o=[],n=a=>t[W0(a,0,t.length-1)];for(let a=0;a<t.length-1;a++){let[i,r,f,c]=[n(a-1),n(a),n(a+1),n(a+2)];for(let h=0;h<16;h++){let v=h/16;o.push([0,1].map(p=>.5*(2*r[p]+(f[p]-i[p])*v+(2*i[p]-5*r[p]+4*f[p]-c[p])*v*v+(3*r[p]-i[p]-3*f[p]+c[p])*v*v*v)))}}o.push(n(t.length-1));let e=[0];for(let a=1;a<o.length;a++)e.push(e[a-1]+xe(yo(o[a],o[a-1])));let s=e[e.length-1],l=a=>{let i=1;for(;i<e.length-1&&e[i]<a;)i+=1;let r=W0((a-e[i-1])/Math.max(1e-6,e[i]-e[i-1]));return[0,1].map(f=>ge(o[i-1][f],o[i][f],r))};return{length:s,at(a){let[i,r]=l(a),[f,c]=l(Math.max(0,a-.07)),[h,v]=l(Math.min(s,a+.07));return[i,r,Math.atan2(h-f,v-c)]}}}var Qe=t=>t-2*Math.PI*Math.round(t/(2*Math.PI)),T1=1.1,C1=.6;function Ze(t,{speed:o,from:n,to:e}){let{length:s,at:l}=z1(t),[a,i]=[Math.abs(Qe(l(0)[2]-n)),Math.abs(Qe(e-l(s)[2]))].map(h=>Math.max(C1,h/T1)),r=Math.max(a+i,s/o+(a+i)/2),f=s/(r-(a+i)/2),c=h=>h*h*h*(1-h/2);return{lasts:r,at(h){let v=W0(h,0,r),p=r-v,[g,x]=[W0(v/a),W0(p/i)],M=f*(a*c(g)+Math.max(0,Math.min(v,r-i)-a)+i*(.5-c(x))),[w,F,C]=l(M),z=n+Qe(C-n)*Nt(g);return{x:w,z:F,yaw:z+Qe(e-z)*Nt(1-x),walk:f/o*Math.min(Nt(g),Nt(x))}}}}var tn=.33,on=(t,o,n)=>((1.17-(o-t)/n)%1+1)%1;function js({legs:t},o,{begin:n,end:e,period:s,first:l,at:a,unit:i}){return t.map(r=>{let f=n+(r.after-l)*s,c=Math.floor((o-f)/s),h=F=>f+(F+.6)*s,v=F=>{let C=f+(F+.3)*s,z=a(h(F-1)<n-.5*(1-.6)*s?n:W0(C,n,e)),[q,S]=[Math.cos(z.yaw),Math.sin(z.yaw)],P=r.sole[1]+r.under*z.walk;return[z.x+(q*r.aside+S*P)*i,z.z+(-S*r.aside+q*P)*i]},p=v(c),g=Math.max(h(c),n);if(o<=g)return{x:p[0],z:p[1],air:0,step:0};let x=v(c+1),M=W0((o-g)/(f+(c+1)*s-g)),w=Nt(M);return{x:ge(p[0],x[0],w),z:ge(p[1],x[1],w),air:M,step:Math.hypot(x[0]-p[0],x[1]-p[1])/i}})}function Vs(t,o,n,e,s){return t.legs.map((l,a)=>{let[i,r,f,c,h]=s[a],v=r-(o.ahead||0)-l.sole[1]-l.under*e,p=Math.min(1,h/.45),g=(v>0?-.1*Nt(W0(v/.25)):l.push*Nt(W0((-v-.05)/.23)))+l.fold*p*Math.sin(Math.PI*c**.72)**2;return Ks(l,t,o,[i+.05*p*Math.sin(Math.PI*c**.85)**2,r,f],n,g,p*Nt(W0(Math.min(c,1-c)/.3)))})}function ia(t,o,n,e){let s=0;for(;s<t.length-2&&o>t[s+1][0];)s+=1;let l=(c,h)=>c===0?n[h]:c===t.length-1?e[h]:(t[c+1][h+1]-t[c-1][h+1])/(t[c+1][0]-t[c-1][0]),[a,i]=[t[s],t[s+1]],r=i[0]-a[0],f=W0((o-a[0])/r);return a.slice(1).map((c,h)=>ve(f,c,l(s,h)*r,i[h+1],l(s+1,h)*r))}var Yo={in:{times:[.148,.2,.535,.195],turned:[-.327,-.618,-.039],low:-.055,high:.082,met:.002,settles:.9,early:.14,late:.046,lean:.074,tucked:[[.22,-.416,2.147],[.774,-.832,1.062]],trailed:[[.241,.708,.579,-.449],[.724,-.846,.944,-1.016]]},over:{times:[.12,.15,.344,.197],turned:[-.219,-.648,.055],low:-.05,high:.075,met:.004,settles:.905,early:.008,late:.073,lean:.01,tucked:[[.276,.102,1.841],[.7,-.929,1.124]],trailed:[[.304,.49,.646,-.537],[.693,-.563,.989,-1.081]]},out:{times:[.129,.157,.441,.208],turned:[-.363,-.9,.096],low:-.069,high:.125,met:-.006,settles:.807,early:.09,late:.08,lean:-.235,tucked:[[.214,-.423,2.2],[.722,-1.175,.978]],trailed:[[.241,.393,1.062,-.628],[.764,-.636,1.282,-1.067]]},joy:{times:[.178,.157,.28,.17],turned:[-.162,-.385,.068],low:-.036,high:.02,met:.001,settles:.892,early:.001,late:.043,lean:.002,tucked:[[.351,-.398,1.012],[.697,-.403,.708]],trailed:[[.394,.304,.398,-.337],[.695,-.012,.596,-.604]]}},fa=({times:t})=>t.reduce((o,n)=>o+n);function ha(t,o,{far:n,from:e,to:s,body:l}){let{times:[a,i,r,f],turned:c,low:h,high:v,met:p,settles:g,early:x,late:M,tucked:w,trailed:F}=o,[C,z]=[e.stance,s.stance],q=a+i,S=q+r,P=.05*Math.min(1,n),N=(n+P)/(i/2+r+f/3),T=z.height+p,A=(T-C.height-v)/r+9.8*r/2,E=(c[2]+z.pitch-c[1])/r,k=V=>{if(V<a){let H=Nt(W0(V/a));return{ahead:-P*H,height:C.height+h*H,pitch:C.pitch+(c[0]-C.pitch)*H}}if(V<q){let H=(V-a)/i;return{ahead:-P+N*i*H*H/2,height:ve(H,C.height+h,0,C.height+v,A*i),pitch:ve(H,c[0],0,c[1],E*i)}}if(V<S){let H=V-q;return{ahead:N*i/2-P+N*H,height:C.height+v+A*H-9.8*H*H/2,pitch:c[1]+E*H}}let W=W0((V-S)/f),[r0,R]=[g*f,W0(W/g)];return{ahead:n-N*f/3*(1-W)**3,height:ve(R,T,(A-9.8*r)*r0,z.height,0),pitch:ve(R,c[2]+z.pitch,E*r0,z.pitch,0)}},O=(V,W,r0,R)=>{let H=k(r0),[$,Z,m0=0]=(R?s:e).feet[W],i0=V.front?R?0:.3*Nt(W0((r0-a+x+.1)/.1)):R?o.lean*(1-Nt(W0((r0-S-M)/(f-M)))):r0<a?-.12*Nt(W0(r0/a)):-.12+.92*W0((r0-a)/i)**1.6;return Ks(V,l,H,[$,Z+(R?n:0),m0],(R?z:C).pitch,i0)},_=l.legs.map((V,W)=>{let r0=W%2?V.front?.02:.016:0,[R,H]=V.front?[a-x+r0,S+.03+r0]:[q-.012+r0,S+M+r0];if(t<=R||t>=H)return O(V,W,t,t>=H);let $=H-R,Z=.004,[m0,i0]=[O(V,W,R,!1),O(V,W,H,!0)],[d0,f0]=[O(V,W,R-Z,!1),O(V,W,H+Z,!0)],n0=5;return ia([[0,...m0],...(V.front?w:F).map(A0=>[...A0,0,0,0]),[1,...i0]],(t-R)/$,m0.map((A0,P0)=>W0((A0-d0[P0])/Z*$,-n0,n0)),i0.map((A0,P0)=>W0((f0[P0]-A0)/Z*$,-n0,n0)))}),{ahead:J,height:K,pitch:L}=k(t);return{gone:J,height:K,pitch:L,legs:_,push:Math.sin(Math.PI*W0((t-a)/(i+.6*r))),reach:Math.sin(Math.PI*W0((t-q-.5*r)/(.5*r+f)))}}var Z0=(t,o=0,n=1)=>Math.min(n,Math.max(o,t)),It=t=>t*t*(3-2*t),fo=(t,o,n)=>t+(o-t)*n,Me=t=>t-2*Math.PI*Math.round(t/(2*Math.PI)),Ys=(t,o,n,e,s)=>o+(e-o)*It(t)+t*(1-t)*((1-t)*n-t*s),S1=(t,o,n)=>Math.min(t,o)-(n>0?Math.max(0,n-Math.abs(t-o))**2/(4*n):0),jt={heel:-.08,ball:.105,toe:.185},Xs=.09,ma=.1,Qs=.092,D1=.8303,da=[.002,.002],Xo={on:.66,over:.56,first:.6},I1=1,we={on:.42,over:.56,round:.35},L1=.78,R1=.3,B1=.62,P1=.26,_1=.042,O1=.017,q1=.032,en=.05,N1=.07,U1=9,nn=.02,Zs=.16,H1=.06;function or(t,o,n,e,s){let l=[0,.3333333333333333,.6666666666666666,1].map(i=>{let r=fo(jt.heel,jt.toe,i);return[r,e(t+Math.sin(n)*r*s,o+Math.cos(n)*r*s)/s]}),a=Math.atan2(l[0][1]-l[3][1],jt.toe-jt.heel);return{x:t,z:o,yaw:n,y:Math.max(...l.map(([i,r])=>r+Math.tan(a)*i)),slope:a}}function Qo(t){let o=t>0?fo(jt.ball,jt.toe,It(Z0(t/.3))):jt.heel,[n,e]=[Math.cos(t),Math.sin(t)];return{up:Xs*n+o*e,ahead:o+Xs*e-o*n}}function an({x:t,z:o,yaw:n,y:e,slope:s},l,a){let{up:i,ahead:r}=Qo(l),f=(i*Math.sin(s)+r*Math.cos(s))*a;return{x:t+Math.sin(n)*f,z:o+Math.cos(n)*f,y:e+i*Math.cos(s)-r*Math.sin(s),yaw:n,pitch:s+l}}function er(t,{x:o,z:n,yaw:e},s,l,a){let[i,r]=t.map((f,c)=>{let h=c?-Qs:Qs,v=f.x-o-Math.cos(e)*h*s,p=f.z-n+Math.sin(e)*h*s;return f.y+Math.sqrt(Math.max(.01,(D1-l)**2-(v*v+p*p)/(s*s)))});return S1(i,r,a)}function va(t,o,n,e=0){let s=[ma,-ma].map(l=>an(or(t.x+Math.cos(t.yaw)*l*n,t.z-Math.sin(t.yaw)*l*n,t.yaw,o,n),e,n));return{feet:s,hips:er(s,t,n,da[0],0)}}function G1(t,o,n,e){let[s,l]=[o,n].map(c=>Math.abs(c)>.05?Math.ceil(Math.abs(c)/I1):0),a=[],i=(c,h,v,p=null)=>a.push({at:c,a:h,b:v,over:p,takes:p?we.over:we.round}),r=e.map(c=>({hurdle:c,near:c.at-c.wide-jt.toe-.02,beyond:c.at+c.wide-jt.heel+.02})),f=r.length?Math.min(0,r[0].near):0;for(let c=1;c<s;c++)i(f,c/s,0);if(t>.05&&t<.6&&l>1&&!e.length){for(let c=1;c<=l;c++)i(Math.min(t,t*c/2),1,c/l);return i(t,1,1),a}if(t>.05){let c=e.length?Xo.over:Xo.on,h=t/(Math.max(1,Math.ceil(t/c+1-Xo.first))-1+Xo.first),v=f;for(;t-v>.02;){let p=r.find(({beyond:M})=>M-v>.02),g=e.length?v+Xo.over:v+h*(v===f?Xo.first:1),x=p&&v>p.near-.02;v=Math.min(t,x?Math.max(p.beyond,Math.min(g,t)):p?Math.min(g,p.near):g),i(v,1,0,x?p.hurdle:null),a[a.length-1].takes=x?we.over:we.on}}else i(0,1,0);if(l){a[a.length-1].b=1/l;for(let c=2;c<=l;c++)i(t,1,c/l)}return i(t,1,1),a.forEach((c,h)=>{let v=h<2?0:a[h-2].at,p=r.find(({hurdle:g})=>v<g.at&&c.at>g.at);p&&(c.over=p.hurdle,c.takes=we.over)}),a}function nr({from:t,to:o,faces:[n,e],unit:s,floor:l,hurdles:a=[]}){let i=Math.hypot(o[0]-t[0],o[1]-t[1])/s,r=i>.05?Math.atan2(o[0]-t[0],o[1]-t[1]):e,[f,c]=i>.05?[Me(r-n),Me(e-r)]:[Me(e-n),0],h=a.filter(({x:R})=>(R-t[0])*(R-o[0])<0).map(({x:R,...H})=>({...H,at:Math.abs(R-t[0])/s})),v=G1(i,f,c,h.sort((R,H)=>R.at-H.at)),p=v.length,g=(Math.abs(f)>.3?f:c)<0?1:0,x=[],M=[];v.reduce((R,{takes:H},$)=>(x[$]=R,M[$]=R+H*L1,R+H),Zs);let w=[{at:0,a:0,b:0},{at:0,a:0,b:0},...v],F=w.map(({at:R},H)=>H<2?0:Z0(Math.abs(R-w[H-1].at)/.6)),C=({a:R,b:H})=>n+f*R+c*H,z=w.map((R,H)=>{let $=C(R),Z=((H+g)%2?-1:1)*(ma-(H>p-1?0:.028*F[H]))*s;return or(t[0]+Math.sin(r)*R.at*s+Math.cos($)*Z,t[1]+Math.cos(r)*R.at*s-Math.sin($)*Z,$,l,s)}),q=R=>[(w[R].at+w[R+1].at)/2,(C(w[R])+C(w[R+1]))/2],S=[[Zs/2,...q(0)],...v.map((R,H)=>[M[H],...q(H+1)])],P=M[p-1]+H1,N=R=>{let[H,$]=ia(S,Z0(R,S[0][0],M[p-1]),[0,0],[0,0]),Z=v.findIndex((m0,i0)=>R<M[i0]);return{x:t[0]+Math.sin(r)*H*s,z:t[1]+Math.cos(r)*H*s,yaw:$,walk:R<=0||Z<0?0:fo(Z?Math.max(F[Z+1],F[Z+2]):0,Z<p-1?Math.max(F[Z+2],F[Z+3]):0,It(Z0((R-(Z?M[Z-1]:0))/(M[Z]-(Z?M[Z-1]:0)))))}},T=R=>.2+(B1-.2)*F[R+1],A=R=>Math.min(P1,x[R]),E=R=>R1*F[R+2],k=(R,H)=>{let $=R<2?1/0:H-M[R-2],Z=R<p?Z0(1-(x[R]-H)/A(R)):0;return an(z[R],(R<2?0:-E(R-2)*(1-It(Z0($/.12))))+(R<p?T(R)*Z*Z:0),s)},O=R=>It(Z0(R/.36))*It(Z0((1-R)/.36)),_=(R,H,$)=>{let Z=M[R]-x[R],[m0,i0,{over:d0}]=[T(R),-E(R),v[R]],[f0,n0]=[an(z[R],m0,s),an(z[R+2],i0,s)],A0=Math.hypot(n0.x-f0.x,n0.z-f0.z)/s,P0=(Qo(m0).ahead-Qo(m0*(1-.02/A(R))**2).ahead)/.02*Z,Ct=d0?It(Z0((H-.1)/.8)):Ys(H,0,Math.min(1,P0/Math.max(.05,A0)),1,0),_0=Ys(H,m0,Math.min(1.6,2*m0*Z/A(R)),i0,0)-(d0?.35*Math.sin(Math.PI*H)**2:0),w0=fo(z[R].slope,z[R+2].slope,It(H)),[ot,et,j0]=[fo(f0.x,n0.x,Ct),fo(f0.z,n0.z,Ct),f0.yaw+Me(n0.yaw-f0.yaw)*It(H)],nt=fo(f0.y,n0.y,Ct)-fo(Qo(m0).up,Qo(i0).up,Ct),mt=_1*Math.sin(Math.PI*H)**2+(d0?(d0.high+.045)*It(Z0(H/.4))*It(Z0((1-H)/.38)):0);return{x:ot,z:et,y:nt+$*O(H)+Qo(_0).up+mt,yaw:j0,pitch:w0+_0,sunk:Math.max(...[jt.heel,0,jt.ball,jt.toe].map(p0=>l(ot+Math.sin(j0)*p0*s,et+Math.cos(j0)*p0*s)/s+Math.tan(w0)*p0))-nt}},J=v.map((R,H)=>Array.from({length:17},($,Z)=>.1+.05*Z).reduce(($,Z)=>Math.max($,_(H,Z,0).sunk/O(Z)),0)),K=(R,H)=>{let $=(R+g)%2-2;for(;$+2<p&&x[$+2]<=H;)$+=2;return $<0||H>=M[$]?k($+2,H):_($,(H-x[$])/(M[$]-x[$]),J[$])},L=Array.from({length:Math.ceil(P/nn)+1},(R,H)=>{let $=Math.min(P,H*nn),Z=It(Z0($/.2))*It(Z0((P-$)/.2));return er([K(0,$),K(1,$)],N($),s,da[0]+da[1]*Z,.03*Z)}),V=L.map((R,H)=>L.reduce(($,Z,m0)=>Math.min($,Z+U1/2*((H-m0)*nn)**2),1/0)),W=V.map((R,H)=>{let $=Math.min(4,H,V.length-1-H),[Z,m0]=[0,0];for(let i0=-$;i0<=$;i0++){let d0=$+1-Math.abs(i0);Z+=d0*V[H+i0],m0+=d0}return Z/m0}),r0=R=>{let H=Z0(R/nn,0,W.length-1),$=Math.min(W.length-2,Math.floor(H));return fo(W[$],W[$+1],H-$)};return{lasts:P,at(R){let H=N(R),$=[K(0,R),K(1,R)],Z=f0=>f0<p-1?x[f0+1]:P+en,m0=x.findIndex((f0,n0)=>R>=f0-en&&R<Z(n0)-en),i0=m0<0?0:((m0+g)%2?1:-1)*Math.sin(Math.PI*Z0((R-x[m0]+en)/(Z(m0)-x[m0])))*(.35+.65*H.walk),d0=(($[0].x-$[1].x)*Math.sin(H.yaw)+($[0].z-$[1].z)*Math.cos(H.yaw))/s;return{...H,feet:$,hips:r0(R),lead:Me(N(R+.24).yaw-H.yaw)*It(Z0(R/.24)),sway:O1*i0,list:q1*i0,twist:-N1*Z0(d0/.6,-1,1),swing:d0}}}}var pa=(t,o)=>[t[1]*o[2]-t[2]*o[1],t[2]*o[0]-t[0]*o[2],t[0]*o[1]-t[1]*o[0]],W1=(t,o)=>t[0]*o[0]+t[1]*o[1]+t[2]*o[2],Po=(t,o)=>t.map(n=>n*o),K1=(t,o)=>t.map((n,e)=>n+o[e]),Ro=(t,o)=>t.map((n,e)=>n-o[e]),Bo=t=>Po(t,1/(Math.hypot(...t)||1)),ua=(t,o)=>Array.from({length:9},(n,e)=>t[e/3|0]*o[e%3]+t[(e/3|0)+3]*o[e%3+3]+t[(e/3|0)+6]*o[e%3+6]),tr=(t,o,n,e)=>{let[s,l]=[pa(t,o),pa(n,e)];return Array.from({length:9},(a,i)=>n[i/3|0]*t[i%3]+e[i/3|0]*o[i%3]+l[i/3|0]*s[i%3])};function ar(t,o,n,e,{at:s,yaw:l,pitch:a,knee:i}){let r=t.bone(o),f=[r[0],r[1],r[2],r[4],r[5],r[6],r[8],r[9],r[10]],c=V=>[0,1,2].map(W=>f[W]*V[0]+f[W+3]*V[1]+f[W+6]*V[2]),h=Ro(c(Ro(s,[r[3],r[7],r[11]])),e[0]),[v,p]=[Ro(e[1],e[0]),Ro(e[2],e[1])],[g,x]=[Math.hypot(...v),Math.hypot(...p)],M=Z0(Math.hypot(...h),Math.abs(g-x)+.02,g+x-1e-4),w=Bo(h),F=c([Math.sin(i),0,Math.cos(i)]),C=Bo(Ro(F,Po(w,W1(F,w)))),z=Math.acos(Z0((g*g+M*M-x*x)/(2*g*M),-1,1)),q=K1(Po(w,Math.cos(z)),Po(C,Math.sin(z))),S=Bo(Ro(Po(w,M),Po(q,g))),P=Bo(pa(C,w)),N=V=>Bo(Ro([1,0,0],Po(V,V[0]))),[T,A]=[Bo(v),Bo(p)],[E,k]=[tr(T,N(T),q,P),tr(A,N(A),S,P)],[O,_,J,K]=[Math.cos(a),Math.sin(a),Math.cos(l),Math.sin(l)],L=ua(f,[J,K*_,K*O,0,O,-_,-K,J*_,J*O]);t.orient(n[0],E),t.orient(n[1],ua(E,k)),t.orient(n[2],ua(k,L))}var cr=t=>Math.min(1,Math.max(0,t)),J1=t=>t*t*(3-2*t),$0=(t,o,n)=>J1(cr((n-t)/(o-t))),_o=(t,o,n,e)=>e<o?$0(t,o,e):1-$0(o,n,e),bo=7,ye=.72,sn=3,sr=.85,$1=[[1.83,1.05],[1.68,.79],[1.665,.56],[1.785,.425]],j1=[[1.77,-.03],[1.68,.38],[1.69,.77]],V1=[[1.86,-.2],[1.915,.005]],xa=.55,rr=.09,Y1=.16;function ga([t,o],n,e,s,l,{speed:a,period:i,unit:r}){let f=e[e.length-1],c=Math.atan2(s[0]-f[0],s[1]-f[1]),h=Ze([[t,o],...e],{speed:a,from:n,to:c}),v=l+h.lasts;return{end:v+tn*i,yaw:c,at:f,roam:{begin:l,end:1/0,period:i,first:on(l,v,i),at:p=>h.at(p-l),unit:r},walk:(p,g)=>Object.assign(g,h.at(p-l))}}function lr(t,o,n,e,{speed:s,period:l,unit:a}){let i=S=>S.map(([P,N])=>[t*P,N]),r=!!o.w,c=!!o.c?ga(o.g,n,i($1),o.c,.45,{speed:s.g,period:l.g,unit:a}):null,h=c?c.end+.4:0,v=c?Math.hypot(o.c[0]-c.at[0],o.c[1]-c.at[1]):0,p=c?[c.at[0]+Math.sin(c.yaw)*.14,c.at[1]+Math.cos(c.yaw)*.14]:[o.g[0]+Math.sin(n)*.17,o.g[1]+Math.cos(n)*.17],g=null,x=1/0;if(r){let S=i(c?V1:j1),P={speed:s.w*sr,period:l.w/sr,unit:a},N=ga(o.w,n,S,p,0,P);g=ga(o.w,n,S,p,Math.max(.55,h+sn*ye-N.end-.2),P),x=g.end+.12}let M=c?{yaw:c.yaw,at:c.at}:{yaw:n,at:o.g},w=x+.3,F=w+.72,C=r&&(g.at[0]-M.at[0])*Math.cos(M.yaw)-(g.at[1]-M.at[1])*Math.sin(M.yaw)>0?1:-1,z=h+(r?sn:bo)*ye,q={w(S,P){g.walk(S,P);let N=_o(x-.16,x+.12,x+.85,S);P.prowl=$0(g.end-2.2,g.end-1.2,S)*(1-$0(x+.5,x+1.2,S)),P.lunge=N,P.jaws=_o(x-.22,x-.02,x+.1,S)*.6-$0(x,x+.1,S)*(1-$0(x+.5,x+.8,S))*.12,P.shake=$0(x+.1,x+.2,S)*(1-$0(x+.45,x+.6,S)),P.sniff=_o(F+.35,F+.9,F+2.4,S),P.ahead=(.09*N-.05*$0(x+.5,x+1.1,S))/a,P.notice=$0(0,.4,S)*(1-$0(g.end-2.4,g.end-1.6,S))},g(S,P){if(c){c.walk(S,P);let O=Math.min((r?sn:bo)-1e-6,Math.max(0,(S-h)/ye)),_=O%1,J=S>h&&S<z?1:0,[K,L]=[e[Math.max(0,Math.floor(O)-1)],e[Math.floor(O)]],V=$0(0,.18,_),W=1-J*V*(1-$0(.3,.5,_));P.graze=$0(c.end-.15,h,S)*(1-$0(z,z+.6,S)),P.low=(O/bo)**.8,P.aim=-(K[0]+(L[0]-K[0])*V),P.reach=v-(K[2]+(L[2]-K[2])*V)-.022*W,P.height=K[1]+(L[1]-K[1])*V+.02*W,P.gape=J*_o(0,.17,.3,_),P.tug=J*_o(.26,.42,.66,_),P.chew=Math.max(J*$0(.5,.62,_),$0(z,z+.4,S))*(r?1-$0(x-.1,x,S):1),P.ahead=.035*P.low*P.graze/a}if(!r)return;let N=cr((S-w)/(F-w)),T=Math.max(0,S-F),A=S>F?.09*Math.exp(-7*T)*Math.abs(Math.sin(14*T)):0,E=Math.min(1.53,Math.PI/2*N**2.3)-A;P.startle=_o(x-.55,x-.2,w+.3,S),P.away=C,P.graze*=1-$0(x-.5,x-.15,S),P.buckle=_o(x,x+.25,F,S),P.fall=C*Math.max(0,E),P.slump=$0(F-.1,F+.45,S);let k=rr*(1-Math.cos(E))+xa*Math.sin(E)*(1-.12*N);P.aside=-C*k,P.sunk=Math.max(xa*Math.cos(E)+rr*Math.sin(E),Y1)-xa},c(){}};return{end:r?F+2.6:z+.8,told:r?F+.25:h+2.2*ye,pose:(S,P,N)=>q[S](P,N),roams:{w:g&&g.roam,g:c&&c.roam},eaten(S){if(!c||S<=h)return 0;let P=Math.min(r?sn:bo,(S-h)/ye),N=Math.floor(P);return N+(P>N?$0(.2,.32,P-N):0)},from:c?Math.atan2(c.at[0]-o.c[0],c.at[1]-o.c[1]):0}}var Ma=(t,o)=>o.map(n=>Math.max(t,((t*(2.0404*n-.3324)-4.7951*n+.6417)*t+2.7552*n+.6903)*t));function rn(t,o,n){let e=Math.imul(t,374761393)+Math.imul(o,668265263)+Math.imul(n,1274126177);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function z0(t,o,n){let e=Math.floor(t),s=Math.floor(o),l=Math.floor(n),a=t-e,i=o-s,r=n-l,f=a*a*(3-2*a),c=i*i*(3-2*i),h=r*r*(3-2*r),v=(g,x,M)=>g+(x-g)*M,p=g=>v(v(rn(e,s,g),rn(e+1,s,g),f),v(rn(e,s+1,g),rn(e+1,s+1,g),f),c);return v(p(l),p(l+1),h)*2-1}function wa(t){let o=t.reduce((a,i)=>a+i.positions.length/3,0),n=new(o>65535?Uint32Array:Uint16Array)(t.reduce((a,i)=>a+i.indices.length,0)),e=(a,i,r)=>{if(!t.some(h=>h[a]))return null;let f=new Float32Array(o*i).fill(r),c=0;return t.forEach(h=>{h[a]&&f.set(h[a],c*i),c+=h.positions.length/3}),f},s=0,l=0;return t.forEach(a=>{for(let i=0;i<a.indices.length;i++)n[l+i]=a.indices[i]+s;s+=a.positions.length/3,l+=a.indices.length}),{positions:e("positions",3,0),normals:e("normals",3,0),indices:n,extra:e("extra",t[0].extra.length/(t[0].positions.length/3),0),skin:e("skin",4,1),flow:e("flow",3,0),open:e("open",1,1),dense:e("dense",1,0)}}var ba=.4,be=.02,ft=1024,X1=[[-.01,1,1.5,.14,.0034],[-.002,.6,1.2,.19,.0046],[.008,.32,.98,.23,.0056],[.034,.18,.8,.255,.0056],[.084,.26,.7,.225,.0048],[.142,.36,.64,.17,.0039],[.2,.42,.6,.115,.0031],[.252,.44,.56,.07,.0024]],ir=.0025,ya=160;function Q1(t){let o=$o(t),n=[],e=.004,s=new Uint16Array(ya*ya),l=[[],[],[],[]],a=0;function i([h,v,p,g,x,M,w,F]){let C=Math.max(3,Math.round(x/e)),z=[99,13,6.5,99][w],q=++a,S=w?A=>1-.97*A:A=>(.55+.45*Math.exp(-A*6))*(1-.72*A),P=z*(.7+.6*o()),N=o()<.5?1:-1,T=p;for(let A=0;A<C;A++){let E=A/C;T+=(M(E)-T)*.14+o.normal()*(w?.04:.006);let k=h+Math.sin(T)*e,O=v+Math.cos(T)*e,_=g*S(E),J=Math.floor((O+be)/ir)*ya+Math.floor((k+ba/2)/ir),K=s[J];if(n.push(h,v,k,O,_,g*S((A+1)/C)),w>1&&K&&K!==q&&(K!==F||A>5))return;if(s[J]=s[J]||q,h=k,v=O,w&&w<3&&A>P){let L=N*(.75+.35*o()),V=T;l[w+1].push([h,v,T+L,_*(w===1?.46:.6),(w===1?.13:.06)*(.6+.8*o())*(1-.4*E),W=>V+L*(1-.35*W),w+1,q]),T-=N*.13,N=-N,P=A+z*(.7+.6*o())}}}i([0,-be,0,.0125,.37,h=>.05*Math.sin(h*5),0,0]);let r=n.slice(),f=h=>r[Math.min(r.length-6,6*Math.max(0,Math.round((h+be)/e)))];[1,-1].forEach(h=>{X1.forEach(([v,p,g,x,M])=>{let w=v+(h<0?.015:0)+.006*o(),F=.92+.16*o();l[1].push([f(w)+h*.002,w,h*p,M,x*(.92+.16*o()),C=>h*(p+(g*F-p)*C),1,1])})});let c=0;return l.forEach((h,v)=>{c=v===3?n.length/6:c;for(let p=0;p<h.length;p++)i(h[p])}),{strokes:new Float32Array(n),coarse:c}}var Ea=`
const float PIECE = ${ba.toFixed(3)};
const float BELOW = ${be.toFixed(3)};
`,Z1=`${ct}
in vec2 vUv;
layout(location = 0) out vec4 outColor;
uniform float uHead;
${Ea}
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
`,tl=`${ct}
layout(location = 0) in vec4 aEnds;
layout(location = 1) in vec2 aWidths;
out vec2 vPoint;
flat out vec4 vEnds;
flat out vec2 vWidths;
${Ea}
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
`,ol=`${ct}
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
`,el=`${ct}
in vec2 vUv;
layout(location = 0) out vec4 outColor;
uniform sampler2D uHeights;
${Ea}
float height(vec2 uv) {
vec3 h = textureLod(uHeights, uv, 0.0).rgb;
return (mix((h.r - 0.5), 0.0, 0.6 * h.b) + h.g) * 12.0;
}
void main() {
vec2 e = 1.0 / vec2(${2*ft}.0, ${ft}.0);
float texel = PIECE * 1000.0 / ${ft}.0;
vec2 slope = vec2(height(vUv + vec2(e.x, 0.0)) - height(vUv - vec2(e.x, 0.0)), height(vUv + vec2(0.0, e.y)) - height(vUv - vec2(0.0, e.y))) / (2.0 * texel);
vec3 h = textureLod(uHeights, vUv, 0.0).rgb;
outColor = vec4(clamp(slope * 0.5 + 0.5, 0.0, 1.0), h.b, h.r);
}
`;function fr(t,o=3){let{gl:n,caps:e}=t,{strokes:s,coarse:l}=Q1(o),a=xt(n,e.floatTargets?{width:2*ft,height:ft,internalFormat:n.RGBA16F,format:n.RGBA,type:n.HALF_FLOAT,filter:n.NEAREST}:{width:2*ft,height:ft,internalFormat:n.RGBA8,format:n.RGBA,type:n.UNSIGNED_BYTE,filter:n.NEAREST}),i=xt(n,{width:2*ft,height:ft,internalFormat:n.RGBA8,format:n.RGBA,type:n.UNSIGNED_BYTE,filter:n.LINEAR_MIPMAP_LINEAR}),r=[Jt(n,a),Jt(n,i)],f=Kt(n,n.ARRAY_BUFFER,s),c=Cs(n,[{buffer:f,location:0,size:4,stride:24,offset:0,divisor:1},{buffer:f,location:1,size:2,stride:24,offset:16,divisor:1}]),h=n.createVertexArray(),v=[Dt(n,io,Z1),Dt(n,tl,ol),Dt(n,io,el,{uHeights:15})].map(g=>Wt(n,g)),p=n.getExtension("EXT_texture_filter_anisotropic");return n.disable(n.DEPTH_TEST),n.disable(n.CULL_FACE),n.disable(n.BLEND),n.bindFramebuffer(n.FRAMEBUFFER,r[0]),[1,0].forEach((g,x)=>{n.viewport(x*ft,0,ft,ft),n.useProgram(v[0].program),n.uniform1f(v[0].uniforms.uHead,g),n.bindVertexArray(h),n.drawArrays(n.TRIANGLES,0,3)}),n.enable(n.BLEND),n.blendEquation(n.MAX),n.useProgram(v[1].program),n.bindVertexArray(c),[l,s.length/6].forEach((g,x)=>{n.viewport(x*ft,0,ft,ft),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,g)}),n.blendEquation(n.FUNC_ADD),n.disable(n.BLEND),n.viewport(0,0,2*ft,ft),n.bindFramebuffer(n.FRAMEBUFFER,r[1]),n.useProgram(v[2].program),n.activeTexture(n.TEXTURE15),n.bindTexture(n.TEXTURE_2D,a),n.bindVertexArray(h),n.drawArrays(n.TRIANGLES,0,3),n.bindTexture(n.TEXTURE_2D,i),n.generateMipmap(n.TEXTURE_2D),p&&n.texParameterf(n.TEXTURE_2D,p.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),n.bindTexture(n.TEXTURE_2D,null),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindVertexArray(null),r.forEach(g=>n.deleteFramebuffer(g)),v.forEach(g=>n.deleteProgram(g.program)),n.deleteVertexArray(c),n.deleteVertexArray(h),n.deleteBuffer(f),n.deleteTexture(a),n.enable(n.DEPTH_TEST),n.enable(n.CULL_FACE),i}var nl=[0,.131,0],al=.117,sl=1.07,cn=.2,hr=[[.02,.245,.085,.066],[-.07,.19,.095,.062],[.075,.175,.09,.066],[0,.16,.085,.074],[-.05,.255,0,.092],[.075,.235,-.02,.098],[-.01,.215,-.075,.118]];var rl=`
uniform sampler2D uLeaf;
const vec4 BITE[${bo}] = vec4[](${hr.map(t=>`vec4(${t.map(o=>o.toFixed(4)).join(", ")})`).join(", ")});
const vec3 HEAD = vec3(${nl.map(t=>t.toFixed(4)).join(", ")});
float torn(vec3 d) {
return 0.075 * (sin(d.x * 7.0 + 1.3) * sin(d.y * 6.0 + 0.4) + 0.6 * sin(d.z * 11.0 + d.y * 9.0));
}


float bitten(vec3 p, float grown, int but) {
float taken = uColor[15].r;
float d = 1.0;
for (int k = 0; k < ${bo}; k++) {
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
vec3 q = (vLocal - HEAD) / vec3(1.0, ${sl.toFixed(3)}, 1.0);
float r = length(q);
float wave = noise3(vLocal * 42.0) * 0.011 + noise3(vLocal * 95.0) * 0.004;
float layers = (r + wave) / 0.0068;

float wide = fwidth(layers);
if (r > ${(al-.006).toFixed(4)} || bitten(vLocal, 1.0, int(vSkin.x + 0.5)) < 0.0) {
discard;
}


vec3 up = vec3(0.0, ${Math.cos(cn).toFixed(4)}, ${(-Math.sin(cn)).toFixed(4)});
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
float cut = 1.0 - smoothstep(0.012, 0.016, dot(vLocal - HEAD, vec3(0.0, ${Math.cos(cn).toFixed(4)}, ${(-Math.sin(cn)).toFixed(4)})) + HEAD.y);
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
`;var ln={bites:hr.map(([t,o,n])=>[t,o,n]),create(t,o){let{gl:n}=t,e=null,s=gt(t,o,{twoSided:!0,skin:rl,coat:!0,samplers:{uLeaf:10},bind(){n.activeTexture(n.TEXTURE10),n.bindTexture(n.TEXTURE_2D,e)}}),{draw:l,gpu:a,scale:i}=s,r=[1,1,1],f=0;return s.skeleton([[1,0,[0,0,0]],[2,1,[0,0,0]]]),s.scale=(c,h,v)=>{r.splice(0,3,c,h,v),i(c,h,v)},s.gpu=()=>{a(),e=fr(t)},s.bite=(c,h=0)=>{f=c,s.material(15,{color:[c,Math.cos(h),Math.sin(h)]}),s.pose(2,0,h,0)},s.draw=c=>{if(c==="shadow"&&f>0){let h=f/bo;i(r[0]*(1-.3*h),r[1]*(1-.66*h),r[2]*(1-.3*h)),l(c),i(...r)}else l(c)},s.bite(0),s},dress(t,o){let n=o?.9:1;t.material(0,{color:[n,n,n],roughness:.36}),t.material(1,{color:[n,n,n],roughness:.45}),t.material(2,{color:[n,n,n],roughness:.42}),t.material(3,{color:[.62*n,.72*n,.36*n],roughness:.6})}};var Qt=Jo(1,22,14);var v0=(t,o)=>[t[0]+o[0],t[1]+o[1],t[2]+o[2]],h0=(t,o)=>[t[0]*o,t[1]*o,t[2]*o],Mt=(t,o)=>t[0]*o[0]+t[1]*o[1]+t[2]*o[2],wt=(t,o)=>[t[1]*o[2]-t[2]*o[1],t[2]*o[0]-t[0]*o[2],t[0]*o[1]-t[1]*o[0]],C0=t=>h0(t,1/(Math.hypot(...t)||1)),o0=(t,o,n)=>[t[0]+(o[0]-t[0])*n,t[1]+(o[1]-t[1])*n,t[2]+(o[2]-t[2])*n],fn=t=>[-t[0],t[1],t[2]],Lt=t=>Math.min(1,Math.max(0,t)),D=(t,o,n)=>{let e=Lt((n-t)/(o-t));return e*e*(3-2*e)};var Ee=1.8,ur=(t,o=0)=>(1-Math.min(1,Math.abs(t))**Ee)*(1+o*t);function Oo([t,o,n],e,s){let l=[e-t*t*e,-o*t*e,-n*t*e],a=Math.hypot(...l),[i,r,f]=l.map(p=>p/a),c=[(o*f-n*r)*e,(n*i-t*f)*e,(t*r-o*i)*e],h=Math.cos(s),v=Math.sin(s);return[[t,o,n],[i*h+c[0]*v,r*h+c[1]*v,f*h+c[2]*v],[c[0]*h-i*v,c[1]*h-r*v,c[2]*h-f*v]]}var u0={length:1.7,beam:.55,sheer:.22,rise:.11,keel:-.24,rocker:.25,thickness:.025,floor:-.143},E0={seat:.5,oarlocks:.8,near:1.25,cabbage:.12,cargo:1,high:.2,lift:.09};function Zo(t){return u0.beam*Math.max(0,1-Math.abs(t)**2.4)**.62}var hn=(t,o)=>Math.sin((t/o-.5)*Math.PI);function qo(t,o,n){let{length:e,sheer:s,rise:l,keel:a,rocker:i}=u0,r=Math.max(0,Zo(t)-n),f=s+l*t*t,c=a*(1-i*t*t)+n;return[e*t,f-(f-c)*Math.sin(o)**1.5,r*Math.cos(o)]}var dr=`
float hullSide(vec2 p) {
float u = clamp(p.x / ${u0.length.toFixed(4)}, -1.0, 1.0);
float sheer = ${u0.sheer.toFixed(4)} + ${u0.rise.toFixed(4)} * u * u;
float keel = ${u0.keel.toFixed(4)} * (1.0 - ${u0.rocker.toFixed(4)} * u * u);
float down = pow(clamp((sheer - p.y) / (sheer - keel), 0.0, 1.0), 1.3333);
return ${u0.beam.toFixed(4)} * pow(max(0.0, 1.0 - pow(abs(u), 2.4)), 0.62) * sqrt(max(0.0, 1.0 - down));
}
`;function cl(t){return Math.max(0,Zo(t/u0.length)-u0.thickness)}function un(t,o){let n=E0.oarlocks/u0.length;return[o*E0.oarlocks,u0.sheer+u0.rise*n*n+E0.lift,t*(Zo(n)-u0.thickness/2)]}function pr(t,o){let{sheer:n,rise:e,keel:s,rocker:l,thickness:a}=u0,i=n+e*t*t,r=(i-o)/(i-s*(1-l*t*t)-a);return r>=1?0:Math.max(0,Zo(t)-a)*Math.cos(Math.asin(Math.max(0,r)**(1/1.5)))}function ll(){let t=Ae(),o=40,n=[];for(let e=0;e<=o;e++){let s=-1.45+2.9*e/o,l=pr(s/u0.length,u0.floor)*.97,a=u0.floor,i=u0.floor-.012;n.push([t.vertex([s,a,l],[0,1,0]),t.vertex([s,a,-l],[0,1,0]),t.vertex([s,a,l],[0,0,1]),t.vertex([s,i,l],[0,0,1]),t.vertex([s,a,-l],[0,0,-1]),t.vertex([s,i,-l],[0,0,-1])])}for(let e=0;e<o;e++){let[s,l]=[n[e],n[e+1]];t.quad(s[0],l[0],l[1],s[1],[0,1,0]),t.quad(s[2],l[2],l[3],s[3],[0,0,1]),t.quad(s[4],l[4],l[5],s[5],[0,0,-1])}return t.geometry()}function Ae(){let t=[],o=[],n=[];return{vertex(e,s){return t.push(e[0],e[1],e[2]),o.push(s[0],s[1],s[2]),t.length/3-1},quad(e,s,l,a,i){let r=x=>[t[x*3],t[x*3+1],t[x*3+2]],[f,c,h]=[r(e),r(s),r(l)],v=[c[0]-f[0],c[1]-f[1],c[2]-f[2]],p=[h[0]-f[0],h[1]-f[1],h[2]-f[2]],g=[v[1]*p[2]-v[2]*p[1],v[2]*p[0]-v[0]*p[2],v[0]*p[1]-v[1]*p[0]];g[0]*i[0]+g[1]*i[1]+g[2]*i[2]>=0?n.push(e,s,l,e,l,a):n.push(e,l,s,e,a,l)},geometry(){return{positions:new Float32Array(t),normals:new Float32Array(o),indices:t.length/3>65535?new Uint32Array(n):new Uint16Array(n),extra:null}}}}function mr(t,o){let s=Ae(),l=[],a=.001;for(let i=0;i<=56;i++){let r=hn(i,56),f=[];for(let c=0;c<=18;c++){let h=Math.PI*c/18,v=qo(r,h,t),p=qo(Math.min(1,r+a),h,t).map((C,z)=>C-qo(Math.max(-1,r-a),h,t)[z]),g=qo(r,Math.min(Math.PI,h+a),t).map((C,z)=>C-qo(r,Math.max(0,h-a),t)[z]),x=[g[1]*p[2]-g[2]*p[1],g[2]*p[0]-g[0]*p[2],g[0]*p[1]-g[1]*p[0]],M=(u0.sheer+u0.keel)/2,w=[0,v[1]-M,v[2]],F=Math.hypot(...x)||1;x=x.map(C=>C/F),x[1]*w[1]+x[2]*w[2]<0===o&&(x=x.map(C=>-C)),f.push({index:s.vertex(v,x),n:x})}l.push(f)}for(let i=0;i<56;i++)for(let r=0;r<18;r++){let f=l[i][r],c=f.n;s.quad(f.index,l[i+1][r].index,l[i+1][r+1].index,l[i][r+1].index,c)}return s.geometry()}function il(){let o=Ae();return[0,Math.PI].forEach(n=>{let e=null;for(let s=0;s<=56;s++){let l=hn(s,56),a=o.vertex(qo(l,n,0),[0,1,0]),i=o.vertex(qo(l,n,u0.thickness),[0,1,0]);e&&o.quad(e[0],a,i,e[1],[0,1,0]),e=[a,i]}}),o.geometry()}function fl(t){let{length:o,beam:n,sheer:e,rise:s,thickness:l}=u0,a=Ae(),i=24,r=cl(1.5),f=v=>o*(1-((Math.abs(v)+l)/n)**(1/.62))**(1/2.4),c=v=>e+s*(v/o)**2-.003,h=null;for(let v=0;v<=i;v++){let p=-1+2*v/i,g=f(p*r),x=Math.min(g,1.6-.1*p*p),M=[-t,0,0],w=[a.vertex([t*g,c(g),p*r],[0,1,0]),a.vertex([t*x,c(x),p*r],[0,1,0]),a.vertex([t*x,c(x),p*r],M),a.vertex([t*x,c(x)-.024,p*r],M)];h&&(a.quad(h[0],w[0],w[1],h[1],[0,1,0]),a.quad(h[2],w[2],w[3],h[3],M)),h=w}return a.geometry()}var ka={mesh(){let{length:t,sheer:o,rise:n,keel:e,rocker:s}=u0,l=f=>{let c=[];for(let h=0;h<=48;h++){let v=hn(h,48);c.push([t*v,o+n*v*v+.012,f*(Zo(v)+.008)])}return $t(c,c.map(()=>.016),8)},a=f=>{let c=pr((Math.abs(f)+.11)/t,u0.floor+E0.high-.032);return[aa(.11,.016,c,.008,2),{at:[f,u0.floor+E0.high-.016,0]},[0,6]]},i=[[mr(0,!0),{},[0,0]],[mr(u0.thickness,!1),{},[0,1]],[il(),{},[0,3]],[l(1),{},[0,3]],[l(-1),{},[0,3]],[ll(),{},[0,2]],a(E0.seat),a(-E0.seat)];[-1,1].forEach(f=>{let c=e*(1-s)-.03,h=o+n+.055;i.push([fl(f),{},[0,3]],[aa(.03,(h-c)/2,.02,.009,2),{at:[f*(t+.012),(h+c)/2,0]},[0,5]])});let r=[];for(let f=0;f<=16;f++){let c=-1+2*f/16;r.push([t*c,e*(1-s*c*c)-.01,0])}return i.push([$t(r,r.map(()=>.02),6),{},[0,3]]),[-1,1].forEach(f=>[-1,1].forEach(c=>{let[h,v,p]=un(c,f);i.push([$t([[h,v-E0.lift,p],[h,v-.036,p]],[.012,.01],6),{},[0,4]],[Ps(.036,.006,20,6),{at:[h,v,p],turn:[Math.PI/2,0,0]},[0,4]])})),Xt(i)},lid(){let o=Ae(),n=null;for(let e=0;e<=56;e++){let s=hn(e,56),l=u0.sheer+u0.rise*s*s-.012,a=Math.max(0,Zo(s)-u0.thickness),i=o.vertex([u0.length*s,l,a],[0,1,0]),r=o.vertex([u0.length*s,l,-a],[0,1,0]);n&&o.quad(n[0],i,r,n[1],[0,1,0]),n=[i,r]}return Xt([[o.geometry(),{},[0,0]]])}},ao={end:-.456,grip:-.406,blade:1.45,middle:.622,mesh(){return Xt([[$t([[0,0,ao.end+.019],[0,0,-.33]],[.019,.019],20),{},[0,1]],[$t([[0,0,-.33],[0,0,.45],[0,0,1.24]],[.022,.024,.019],20),{},[0,0]],[$t([[0,0,-.06],[0,0,.09]],[.028,.028],20),{},[0,1]],[Qt,{at:[0,0,ao.blade],scale:[.01,.078,.25]},[0,0]]])}},za={joints:{tail:[0,0,-.07,0,1,0]},mesh(){let o=[[Io([[0,-.085],[.012,-.075],[.026,-.045],[.032,-.005],[.028,.035],[.017,.065],[0,.085]],18,1.2),{scale:[.72,1,1],turn:[Math.PI/2,0,0]},[0,0]],[Qt,{at:[0,-.011,.004],scale:[.02,.02,.064]},[0,1]],[Qt,{at:[0,.017,-.098],scale:[.004,.028,.017],turn:[.65,0,0]},[1,2]],[Qt,{at:[0,-.017,-.098],scale:[.004,.028,.017],turn:[-.65,0,0]},[1,2]],[Qt,{at:[0,.031,-.004],scale:[.003,.016,.03],turn:[-.35,0,0]},[0,2]]];return[1,-1].forEach(n=>{o.push([Qt,{at:[.021*n,-.012,.028],scale:[.013,.003,.016],turn:[0,0,.5*n]},[0,2]],[Qt,{at:[.0175*n,.007,.052],scale:.0058},[0,3]])}),Xt(o)}};function vr(){let n=[0,.012,0],e=[0,1,0],s=[];for(let c=0;c<=30;c++){let h=.275+c/30*(2*Math.PI-.55),v=Math.sin(h),p=Math.cos(h);n.push(v*.86,.008,p*.86,v,.05,p),e.push(0,1,0,-v*.35,.94,-p*.35)}for(let c=0;c<30;c++){let h=1+c*2,v=h+2;s.push(0,h,v,h,h+1,v,v,h+1,v+1)}let l={positions:new Float32Array(n),normals:new Float32Array(e),indices:new Uint16Array(s)},a=Lo(.42,.13,-.45,-.25,0,4,3).sheet,i=Lo(.34,.11,-.5,-.25,0,4,3).sheet,r=[.12,.03,-.16],f=[[l,{},[0,0]],[Qt,{at:[r[0],.09,r[2]],scale:[.08,.06,.08]},[2,0]]];for(let c=0;c<8;c++)f.push([a,{at:r,turn:[1.05,c/8*2*Math.PI,0]},[1,0]]);for(let c=0;c<6;c++)f.push([i,{at:r,turn:[.5,c/6*2*Math.PI+.4,0]},[1,0]]);return Xt(f)}var hl=[0,.25,.5,.75,1],ul=[0,.3,1],te=24,ml=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aRoot;
layout(location = 4) in vec4 aSkin;
layout(location = 5) in vec4 aFlow;
layout(location = 6) in vec4 aLight;
layout(location = 7) in vec4 aDark;
layout(location = 8) in vec4 aHang;
${Rs}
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
`,dl=`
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
`;function xr(t){let o=t.flatMap(e=>[-1,e,0,1,e,0]),n=t.slice(1).flatMap((e,s)=>[0,1,2,1,3,2].map(l=>s*2+l));return{positions:new Float32Array(o),normals:new Float32Array(o.length),indices:new Uint16Array(n),extra:null}}function pl(t){let o=t;return()=>{o=o+1831565813|0;let n=Math.imul(o^o>>>15,1|o);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}var vl=(t,o)=>{let n=Math.round(t.extra[o*4]);return{bones:n,bone:t.extra[o*4+2]>.5?n>>4:n&15,weight:t.extra[o*4+2],material:Math.round(t.extra[o*4+1])&15}},gr=(t,o)=>{let n=Ma(o,t.map(e=>Math.min(.94,e/2.6)));return t.map((e,s)=>e*n[s])};function xl(t,o,n){let[e,s,l]=[o[n]*3,o[n+1]*3,o[n+2]*3],a=[t[s]-t[e],t[s+1]-t[e+1],t[s+2]-t[e+2]],i=[t[l]-t[e],t[l+1]-t[e+1],t[l+2]-t[e+2]];return Math.hypot(a[1]*i[2]-a[2]*i[1],a[2]*i[0]-a[0]*i[2],a[0]*i[1]-a[1]*i[0])/2}function*oe(t,o,n,e=1,s=0){let l=pl(e),{positions:a,normals:i,indices:r,dense:f,open:c}=t,h=r.length/3,v=new Float64Array(h+1);for(let E=0;E<h;E++){let k=f[r[E*3]]+f[r[E*3+1]]+f[r[E*3+2]];v[E+1]=v[E]+(k>0?xl(a,r,E*3)*k:0)}let p=new Uint32Array(n);for(let E=0,k=0;E<n;E++){let O=(E+l())/n*v[h];for(;k<h-1&&v[k+1]<O;)k+=1;p[E]=k}for(let E=n-1;E>0;E--){let k=Math.floor(l()*(E+1)),O=p[E];p[E]=p[k],p[k]=O}let g=E=>{let k=p[E]*3;for(let O=0;O<8;O++){let _=Ta(E,e+101*(O+1)),J=Math.sqrt(_(1)),K=[1-J,J*(1-_(2)),J*_(2)],L=d0=>[0,1,2].map(f0=>d0[r[k]*3+f0]*K[0]+d0[r[k+1]*3+f0]*K[1]+d0[r[k+2]*3+f0]*K[2]),V=L(a),W=L(i),r0=Math.hypot(...W)||1,R=W.map(d0=>d0/r0),{bones:H,bone:$,weight:Z,material:m0}=vl(t,r[k+(K[0]>K[1]&&K[0]>K[2]?0:K[1]>K[2]?1:2)]),i0=o(V,R,$,m0);if(i0){if(c){let d0=K[0]*c[r[k]]+K[1]*c[r[k+1]]+K[2]*c[r[k+2]];i0.light=gr(i0.light,d0),i0.dark=gr(i0.dark,d0)}return{place:V,out:R,s:i0,bones:H,weight:Z,under:_(3)<i0.under}}}return null},x=[];for(let E=0;E<n;E+=12)x.push(g(E)),E%768===0&&(yield);let M=x.filter(E=>E).map(({place:E,out:k,s:O})=>({place:E,out:k,length:O.length*(.85+.35*l()),flow:gl(O.flow,k,(l()-.5)*2*O.stray),tone:l(),rise:.6+.8*l(),curl:l()-.5,plain:O.plain})),w=M.filter((E,k)=>k%5===0&&!E.plain).map(({...E})=>E);for(let E=0;E<M.length;E++){let k=M[E];if(!k.plain&&Ta(E,e+1)(0)<.7){let O=1/0;for(let _ of w){let J=Mr(_.place,k.place,k.flow);J<O&&(O=J,k.tone=_.tone)}}E%64===0&&(yield)}let F=.04,C=[0,1,2].map(E=>M.reduce((k,O)=>Math.min(k,O.place[E]),1/0)-F),z=[0,1,2].map(E=>Math.floor((M.reduce((k,O)=>Math.max(k,O.place[E]),-1/0)-C[E])/F)+2),q=E=>E.map((k,O)=>Math.min(z[O]-2,Math.max(1,Math.floor((k-C[O])/F)))),S=new Int32Array(z[0]*z[1]*z[2]).fill(-1),P=new Int32Array(M.length);M.forEach(({place:E},k)=>{let[O,_,J]=q(E),K=O+z[0]*(_+z[1]*J);P[k]=S[K],S[K]=k});let N=new Float32Array(n*te);function T(E){let k=E%12?g(E):x[E/12];if(!k)return;let{place:O,out:_,s:J,bones:K,weight:L,under:V}=k,[W,r0,R]=q(O),{flow:H}=J,$=null,Z=1/0,m0=1/0;for(let j0=0;j0<27;j0++){let nt=W+j0%3-1+z[0]*(r0+Math.floor(j0/3)%3-1+z[1]*(R+Math.floor(j0/9)-1));for(let mt=S[nt];mt>=0;mt=P[mt]){let p0=M[mt],qt=Mr(p0.place,O,H);qt<m0&&p0.out[0]*_[0]+p0.out[1]*_[1]+p0.out[2]*_[2]>.5&&(m0=Math.max(qt,Z),qt<Z&&(m0=Z,Z=qt,$=p0))}}let i0=Math.min(.92,Math.max(.08,J.mean)),d0=Ta(E,e),f0=J.length*(.8+.4*d0(1)),n0=H,{light:A0,dark:P0,lift:Ct}=J,_0=J.width*(.75+.5*d0(2)),w0=d0(3),ot=(J.bend??.3)*(d0(4)-.5);if($){let j0=J.clump*Math.min(1,Math.max(0,1.8-Z/f0)),nt=Math.min(1,Math.max(0,(Z/Math.max(m0,1e-6)-.45)/.55));n0=Ut(H.map((qt,So)=>qt+(($.place[So]+$.flow[So]*$.length-O[So])/f0-qt)*j0),_);let mt=J.plain?.45:.8;w0=w0<mt?$.tone:(w0-mt)/(1-mt),Ct*=$.rise*(1-.35*nt),ot+=.35*$.curl;let p0=1-J.clump*.95*nt*nt;A0=A0.map(qt=>qt*p0),P0=P0.map(qt=>qt*p0)}let et=w0**(1/i0-1);if(J.mixed!==void 0)P0=P0.map(j0=>j0*(.65+.7*w0)*(V?.8:1)),et=64/63+Math.min(1,Math.max(0,J.mixed+(J.mixed&&.5*(d0(8)-.5)))),f0*=V?.75:1;else if(V){let j0=A0.map((nt,mt)=>(J.plain?.93:.62)*P0[mt]**(1-i0)*nt**i0);A0=j0,P0=j0,f0*=.72,Ct*=.5,_0*=1.35,et=1}else J.plain&&(A0=A0.map((j0,nt)=>P0[nt]**(1-et)*j0**et),P0=A0);!V&&d0(5)<.07&&(f0*=1.3,Ct*=1.7,_0*=.55),N.set([...O,f0,..._,_0,...n0,d0(6),...A0,K,...P0,L,Ct*(.8+.4*d0(7)),J.hang,ot,Math.round(et*63)*64+Math.round(i0*63)+Math.min(.98,J.deep)],E*te)}let A={data:N,count:n,grown:0,grow(E){for(;A.grown<E;A.grown++)T(A.grown)}};for(;A.grown<Math.min(n,s);)A.grow(Math.min(n,s,A.grown+64)),yield;return A}function Mr(t,o,n){let[e,s,l]=[t[0]-o[0],t[1]-o[1],t[2]-o[2]],a=e*n[0]+s*n[1]+l*n[2];return Math.sqrt(Math.max(0,e*e+s*s+l*l-.86*a*a))}function Ta(t,o){return n=>{let e=Math.imul(t*8+n+o*65537,2654435761);return e=Math.imul(e^e>>>15,2246822519),e=Math.imul(e^e>>>13,3266489917),((e^e>>>16)>>>0)/4294967296}}function gl(t,o,n){let e=Math.cos(n),s=Math.sin(n),l=[t[0]*e+(o[1]*t[2]-o[2]*t[1])*s,t[1]*e+(o[2]*t[0]-o[0]*t[2])*s,t[2]*e+(o[0]*t[1]-o[1]*t[0])*s];return Ut(l,o)}function Ut(t,o){let n=t[0]*o[0]+t[1]*o[1]+t[2]*o[2],e=[t[0]-n*o[0],t[1]-n*o[1],t[2]-n*o[2]],s=Math.hypot(...e);return s>1e-4?e.map(l=>l/s):[0,-1,0]}var No=.16,Ml=96e3;function ee(t,o,n=o.count){let{gl:e}=t,s=null,l=1,a=!1,i=0,r=0,f=0;return{dim(c){l=c},gpu(){let c=Kt(e,e.ARRAY_BUFFER,o.data),h={buffer:c,stride:te*4,attributes:[3,4,5,6,7,8].map((v,p)=>({location:v,size:4,offset:p*16}))};s={buffer:c,near:lt(e,xr(hl),h),far:lt(e,xr(ul),h),program:t.program({vertex:ml,fragment:dl})}},grow(c,{place:h,scale:v}){let{eye:p,projection:g}=t.camera;i=t.renderHeight*.5*g[5]*v[0]/Math.max(.1,Math.hypot(p[0]-h[0],p[1]-h[1],p[2]-h[2])),r=Math.min(o.count,Math.ceil(n*Math.min(1,Math.max(No,i/850))*(c==="reflection"?.34:1)));let x=c==="color",M=o.grown;if(M<r){let w=Math.ceil(Ml*Math.max(t.passed,.016666666666666666)*(x?1:.5))-f;o.grow(a?Math.min(r,M+w):r),e.bindBuffer(e.ARRAY_BUFFER,s.buffer),e.bufferSubData(e.ARRAY_BUFFER,M*te*4,o.data,M*te,(o.grown-M)*te),o.grown<r&&t.redraw()}f=x?0:o.grown-M,a=a||x},draw(c,{rig:h,tint:v,flash:p,glow:g,rim:x}){let{program:M,uniforms:w}=s.program.color,F=c==="reflection",C=Math.min(r,o.grown),z=i<150||F;e.useProgram(M),Bs(e,w,h),e.uniform3fv(w.uTint,v),e.uniform1f(w.uFlash,p),e.uniform1f(w.uGlow,g),e.uniform3fv(w.uRim,x),e.uniform1f(w.uDim,l),e.uniform1f(w.uHard,F?1:0),e.uniform1f(w.uWide,Math.sqrt(n/C)*(z?1.08:1)),e.disable(e.CULL_FACE),e.enable(e.SAMPLE_ALPHA_TO_COVERAGE),vt(e,z?s.far:s.near,C),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.enable(e.CULL_FACE)}}}var Fe=.38,Ft=[Math.sin(Fe),-Math.cos(Fe),0],kt=[Math.cos(Fe),Math.sin(Fe),0],ho=[.185,1.415,-.01],Eo=v0(ho,h0(Ft,.29)),uo=v0(Eo,h0(Ft,.255)),ne=[0,1.657,0];var mo={at:t=>v0(ne,[.0318*t,0,.0655]),radius:.0121,axis:t=>C0([.03*t,-.03,1]),slant:.05},ae=[[1,0,[0,.95,0]],[2,1,[0,1.06,-.01],.06],[3,2,[0,1.5,-.005],.035],[4,2,ho,.05],[5,4,Eo,.03,1],[6,2,fn(ho),.05],[7,6,fn(Eo),.03,1],[8,1,[.092,.92,0],.05],[9,8,[.098,.49,.012],.035],[10,1,[-.092,.92,0],.05],[11,10,[-.098,.49,.012],.035],[12,9,[.1,.09,-.005],.02],[13,11,[-.1,.09,-.005],.02],[14,5,uo,.015,1],[15,7,fn(uo),.015,1]],mn=(t,o)=>{let n=wt(o,t);return[Math.atan2(n[2],o[2]),-Math.asin(Math.max(-1,Math.min(1,t[2]))),Math.atan2(t[1],t[0])]};var wr=[{at:[.091,.0315,.001],bones:[.043,.026,.0235],thick:[.0108,.0099,.0088,.0077],bent:[.42,.98,1.26],lean:-.03,closes:[.01,.84,.06]},{at:[.0955,.0105,.004],bones:[.048,.03,.0245],thick:[.0112,.0102,.009,.0079],bent:[.5,1.18,1.5],lean:0,closes:[.27,.75,.16]},{at:[.0905,-.0112,.003],bones:[.044,.028,.0245],thick:[.0106,.0096,.0085,.0074],bent:[.58,1.34,1.68],lean:.05,closes:[.17,.56,.19]},{at:[.08,-.0305,-.002],bones:[.035,.02,.021],thick:[.0094,.0084,.0074,.0066],bent:[.62,1.4,1.74],lean:.12,closes:[-.26,.5,-.24]}],yr={points:[[.016,.02,-.009],[.056,.0445,-.0175],[.089,.0545,-.0285],[.115,.0545,-.0415]],thick:[.0145,.0122,.0112,.0092],closes:[[-.017,.035,.023],[.097,-.085,.213],[-.228,-.079,-.455]]},br={beyond:.09,out:-.0335,askew:.21,end:.05},Er={beyond:.085,out:-.017},Ar=(t,o)=>[Math.cos(t),o,-Math.sin(t)].map(n=>n/Math.hypot(1,o)),wl=[...wr.map(({at:t,bones:o,thick:n,bent:e,lean:s,closes:l})=>{let a=[t];return o.forEach((i,r)=>a.push(a[r].map((f,c)=>f+Ar(e[r],s)[c]*i))),{points:a,thick:n,closes:l.map(i=>[0,i,0]),opens:e.map((i,r)=>[0,-.55*(i-(e[r-1]??0)),0])}}),{...yr,opens:[[0,0,.2],[0,0,.1],[0,0,0]]}];var Ca=t=>{let o=wl.flatMap(n=>n[t].slice(0,3)).map(n=>`vec3(${n.map(e=>e.toFixed(4)).join(", ")})`);return`vec3[${o.length}](${o.join(", ")})`},dn=t=>`vec3(${t.map(o=>o.toFixed(5)).join(", ")})`,Fr=`
const vec3 JOINTS[15] = ${Ca("points")};
const vec3 CLOSES[15] = ${Ca("closes")};
const vec3 OPENS[15] = ${Ca("opens")};
vec3 turned(vec3 v, vec3 axis, float angle) {
return v * cos(angle) + cross(axis, v) * sin(angle) + axis * dot(axis, v) * (1.0 - cos(angle));
}
void reshape(inout vec3 p, inout vec3 n) {
if (aFlow.z < 4.0 || uShape == vec2(0.0)) {
return;
}

vec3 side = vec3(p.x < 0.0 ? -1.0 : 1.0, 1.0, 1.0);
mat3 hand = mat3(${dn(Ft)}, vec3(0.0, 0.0, 1.0), ${dn(kt)});
vec3 q = (p * side - ${dn(uo)}) * hand;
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
p = (hand * q + ${dn(uo)}) * side;
n = (hand * m) * side;
}
`;var kr=t=>(o,n,e)=>v0(t,v0(h0(Ft,o),[kt[0]*e,kt[1]*e,n])),qf=kr(Eo),Nf=kr(uo);var bl=[0,0,1],Uf=mn(kt,bl);var rh=2*Math.PI;var ch=Io([[0,0],[.0088,0],[.0092,.0012],[.0082,.0026],[.0062,.002],[.0045,.0024],[0,.0029]],20,.5);var uh=2*Math.PI;var ke={outer:.0131,inner:.0153,upper:.0041,lower:.0048,skew:[-.17,.2],around:72,floor:t=>(t<0?.8:.17)*Math.min(1,Math.abs(t))**6,rows:[[-4e-4,1e-4,10],[3e-4,9e-4,10],[.0011,.0014,10],[.0011,.0014,11],[.0026,.0016,11],[.0043,.0014,11],[.0062,.0012,11],[.0082,.001,11]],laid:[[[0,0],[0,0],[0,0],[0,0],[.45,2e-4],[.95,25e-5],[1,25e-5],[1,-.0012]],[[0,0],[0,0],[0,0],[0,0],[1,2e-4],[1,-.0012],[1,-.002],[1,-.0025]]],hole:[.004,.0015]};function zl(t,o){let[n,e,s]=Oo(mo.axis(o),o,mo.slant),l=v0(t,h0(mo.at(o),-1)),[a,i,r]=[e,s,n].map(h=>Mt(l,h)),f=a<0?ke.inner:ke.outer,c=(i>0?ke.upper:ke.lower)*ur(a/f,ke.skew[i>0?0:1]);return[a,i,r,Math.abs(a)<f?Math.abs(i)-c:Math.hypot(Math.abs(a)-f,i)]}var Mn=(()=>{let t=C0([.08,.965,-.24]),o=Ut(C0([.9,0,.42]),t);return{at:[.0715,-.0145,-.0135],back:wt(t,o),up:t,out:o}})(),Dr=t=>[Mn.back,Mn.up,Mn.out].map(o=>Mt(v0(t,h0(Mn.at,-1)),o));var Ir=([t,o,n])=>{let e=t/.0258;if(n<.074||e>=1)return 0;let s=-.0674+(.0074-.0016*Math.exp(-((t/.0035)**2)))*(1-e*e),l=-.0676-.009*(1-e*e);return D(9e-4,-9e-4,Math.max(o-s,l-o))},Tl=([t,o,n],e)=>{let s=-.034-.03*D(.018,.074,n)+.05*D(.022,.012,n),l=-.08-.046*D(-.02,.04,n),a=n>.074?D(.0145,.0235,t+e*.001)+D(-.0775,-.0875,o+e*.001)+.8*D(.009,.003,t)*D(-.0755,-.0795,o):1;return D(.007,-.011,o-s+e*.005)*D(-.008,.008,o-l+e*.007)*D(-.008,.002,n+e*.004)*Math.min(1,a)*(1-Ir([t,o,n]))},Cl=([t,o,n],e)=>n<.072?0:D(.0015,-.0015,o+.0492+.3*t+e*.002)*D(-.0695,-.066,o+.1*t)*D(.036,.031,t)*(1-.9*Ir([t,o,n])),Sl=([t,o,n],e)=>{let[s,l]=Dr([t,o,n]);return D(-.088,-.066,o+.3*t+e*.006)*D(.033,.018,n-.3*Math.max(0,o-.016)+e*.005)*Math.max(D(-.012,-.022,n),D(-.008,.002,o+e*.003))*D(.085,.07,o)*D(.85,1.1,Math.hypot((s-.002)/.0155,(l-.003)/.0295))},Lr=([t,o])=>{let n=(t-.0115)/.044;return[n,(o-.0166-.0048*D(-.1,.68,n)+.0072*D(.6,1.05,n))/(.0047-.0027*D(.35,1,n))]},Dl=t=>{let[o,n]=Lr(t);return t[2]<.04?0:D(-.08,.2,o)*D(1.06,.8,o)*Math.exp(-(Math.abs(n)**2.8))},Il=t=>[Math.abs(t[0]),t[1]-ne[1],t[2]-ne[2]],Ll=t=>z0(t[0]*150,t[1]*150,t[2]*150);var Rl=[.125,.069,.04],Bl=[.21,.092,.038],Pl=[.5,.42,.34];function Rr(t,o,n,e){if(n===5||n===7){let q=[n===5?Ft[0]:-Ft[0],Ft[1],0],S=[n===5?kt[0]:-kt[0],kt[1],0],P=D(-.5,.35,Mt(o,S));return P>.1&&t[1]<1.12&&t[1]>.915?{density:.1*P,under:0,length:.017,width:17e-5,lift:.14,hang:.05,stray:.6,clump:0,bend:.6,flow:Ut(v0(q,h0([0,0,-1],.5)),o),light:[.5,.32,.18],dark:[.24,.135,.075],mean:.5,plain:!0,deep:1,skin:[1,1,1,0]}:null}if(n!==3||e!==0&&e!==11&&e!==10)return null;let s=t[0]<0?-1:1,l=Il(t),[a,i,r]=l,f=Ll(t),c=z0(t[0]*45,t[1]*45+9,t[2]*45),h=(q,S,P=1)=>{let N=o0(Rl,Bl,Lt(.35+.9*z0(t[0]*900,t[1]*900,t[2]*900)));return{under:.25*P,hang:.12,stray:.35,plain:!0,mixed:Lt(S*(1+.6*c)),light:Pl,dark:h0(N,1.5-.5*P),mean:.5,skin:[1,1,1,0],...q,deep:(q.deep??.55)*P+.95*(1-P),clump:(q.clump??.3)*P,width:q.width*(.35+.65*P),length:q.length*(.6+.4*D(.1,.8,P)),flow:Ut(q.flow,o)}};if(e===10||e===11){let[,q,S]=Oo(mo.axis(s),s,mo.slant),[P,N,T,A]=zl(t,s),E=N>0;return T>0&&(e===11||E)&&A<.0013&&A>3e-4&&P>-.012&&P<.0126?h({density:E?8*D(-.012,-.007,P)*D(.013,.01,P):3,length:E?.0018+7e-4*D(-.002,.008,P)-8e-4*D(.0085,.0126,P):.0018,width:E?1e-4:7e-5,lift:E?2.4:1.4,hang:E?-1.3:.1,clump:0,stray:.25,under:0,deep:1,flow:v0(h0(S,-1),h0(q,P*40)),dark:[.055,.034,.024]},0):null}let[v,p,g,x]=[Tl(l,f),Cl(l,f),Sl(l,f),Dl(l)],M=Math.max(v,p,g,x);if(M<.12)return null;if(x===M){let[q,S]=Lr(l);return h({density:2*x,length:.009-.0015*Lt(q),width:32e-5,lift:.22,hang:.03,clump:.12,stray:.35,under:.1,deep:.85,flow:o0([.5*s,.85,0],[s,.5-.42*S-.85*D(.45,1,q),-.35*Lt(q)],D(-.02,.3,q))},.12,x)}if(p===M)return h({density:1.9*p,length:.011+.004*D(.01,.025,a),width:45e-5,lift:.26,stray:.4,bend:.5,flow:[s*(.22+34*a),-1,0]},.26,p);if(v>=g){let q=D(.035,.012,a)*D(-.07,-.09,i),S=D(-.045,-.02,i),P=D(.016,.006,a)*D(-.094,-.082,i);return h({density:1.6*v**1.1,length:(.012+.006*q)*(1-.45*S)*(1-.35*P),width:5e-4,lift:.36-.1*S+.5*P,hang:.16,clump:.3,stray:.7,bend:.8,flow:o0([.12*s+.35*c,-1,.28+.25*q],[.08*s+.3*c,-.35,.95],D(-.25,-.85,o[1])*D(-.09,-.105,i))},.2+.42*q+.2*S,v)}let w=D(.03,-.075,i),[F,C]=Dr(l),z=D(.034,.02,Math.abs(F+.004))*D(.062,.046,C)*D(-.03,-.015,C);return h({density:(1+.8*w)*g**1.1,length:.021-.0135*w-.008*Math.max(.8*z,D(-.005,.02,r)),width:55e-5-2e-4*w,lift:.16,hang:.06,clump:.35-.25*w,stray:.35,flow:o0(o0([0,-1,-.42],[0,-.75,-.85],D(-.02,.02,r)),o0([0,-1,-.05],[0,-.16,-1],D(.012,.032,C)),z)},.14+.36*D(-.03,.01,r),g)}var wn=`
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
`,Sa=t=>`vec3(${t.map(o=>o.toFixed(5)).join(", ")})`,re=(t,o,n,e)=>{let[s,l,a]=Oo(t,1,o);return`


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
vec3 ray = refract(-vec3(dot(w, ${Sa(l)}), dot(w, ${Sa(a)}), dot(w, ${Sa(s)})), n, 1.0 / 1.336);
vec3 from = e * (1.0 + 0.09 * dome);
vec2 met = from.xy + ray.xy * (${n.toFixed(3)} - from.z) / min(ray.z, -0.2);
return mix(met, e.xy, smoothstep(${(e*.92).toFixed(3)}, ${(e*1.04).toFixed(3)}, length(e.xy)));
}
`};var yn=t=>`vec3(${t.map(o=>o.toFixed(4)).join(", ")})`,Br=`${se}${re(mo.axis(1),mo.slant,.83,.475)}
const vec3 EYES = ${yn(ne)};
const vec3 ARM = ${yn(Ft)};
const vec3 OUT = ${yn(kt)};
const vec3 SHOULDER = ${yn(ho)};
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
`;var Pr=48e3;var so={skeleton:ae,hips:.93,arm:{shoulder:ho,elbow:Eo,wrist:uo,along:Ft,back:kt,held:br,palm:Er},coat:t=>oe(t,Rr,Pr,5,Pr*No),create(t,o,n){let e=ee(t,n),s=gt(t,o,{skin:Br,coat:!0,shape:Fr,hair:e});return s.skeleton(ae),s.hair=e,s},dress(t,o,n=[.44,.09,.02]){let e=o?.88:1,s=i=>i.map(r=>r*e),l=o?[.72,.455,.33]:[.93,.48,.3],a=(i,r,f,c={})=>t.material(i,{color:s(r),roughness:f,...c});t.hair.dim(e),[0,11,12].forEach(i=>t.material(i,{color:l,roughness:.52})),t.material(10,{color:l,roughness:.4}),t.material(13,{color:[l[0]*1.05,l[1]*1.15,l[2]*1.2],roughness:.3}),a(1,n,.95,{sheen:.35}),a(2,[1,1,1],.9,{sheen:.12}),a(3,[1,1,1],.4,{glow:o?.06:0}),a(4,[1.35,.8,.29],.62,{sheen:.1}),a(5,[.075,.035,.025],.75,{sheen:.2}),a(6,[.15,.072,.036],.5),a(7,[.03,.027,.025],.8),a(8,[.75,.52,.25],.35,{metalness:1}),a(9,[1,.86,.66],.9,{sheen:.2}),a(14,[.42,.27,.13],.8),a(15,[.3,.2,.12],.35)}};var s3=2*Math.PI,Da=9e4,Ia=[0,.795,.555],Ao=1.36,Fo=[Math.cos(.22),Math.sin(.22)],La=([t,o,n])=>[t,o*Fo[0]-n*Fo[1],o*Fo[1]+n*Fo[0]],Or=([t,o,n])=>[t,o*Fo[0]+n*Fo[1],n*Fo[0]-o*Fo[1]],Ra=(t,o,n)=>v0(Ia,h0(La([t,o,n]),Ao)),ql=([t,o,n])=>h0(Or([t,o-Ia[1],n-Ia[2]]),1/Ao),ze={at:t=>Ra(.0425*t,.0015,0),radius:.0141*Ao,axis:t=>C0([.86*t,.05,.5]),slant:.34},bn={outer:.0088*Ao,inner:.0112*Ao,upper:.0043*Ao,lower:.0041*Ao,rows:[[-2e-4,1e-4,10],[6e-4,.0012,10],[.0022,.002,10],[.0022,.002,11],[.0042,.0022,11],[.0072,.0016,11],[.0098,8e-4,11],[.0122,4e-4,11],[.0146,4e-4,11],[.0172,-.003,11]]},Nl=[[1,[.93,.33,-.13],[.3,-.12,.94]],[-1,[.78,.07,.5],[-.35,-.02,.92]]].map(([t,o,n])=>{let e=C0(o),s=Ut(C0(n),e);return{side:t,at:[.045,.012,-.044],out:e,open:s,wide:wt(s,e)}}),Ul=[[.0058,-.0292,.1412],[.0098,-.0246,.1405],[.0146,-.0222,.1366],[.0172,-.0196,.13]],Hl=[[-.0425,.043],[-.0482,.053],[-.0512,.068],[-.0524,.086],[-.0522,.104],[-.0508,.12],[-.0498,.142]],ce=[[1,0,[0,.55,0]],[2,1,[0,.6,.31],.08],[3,2,[0,.775,.415],.05],[4,3,Ra(0,-.046,-.04),.012],[5,1,[.078,.46,.255],.06],[6,5,[.07,.212,.24],.025],[7,1,[-.078,.46,.255],.06],[8,7,[-.07,.212,.24],.025],[9,1,[.085,.63,-.265],.045],[10,9,[.093,.425,-.205],.05],[13,10,[.078,.262,-.34],.025],[11,1,[-.085,.63,-.265],.045],[12,11,[-.093,.425,-.205],.05],[14,12,[-.078,.262,-.34],.025],[15,1,[0,.69,-.385],.03]];var Gl=(t,o,n)=>[0,1,2].map(e=>t[e]**(1-n)*o[e]**n),Te=[[3.1,2.3,1.45],[2.35,1.68,1.03],.6],Ce=[[2.2,1.3,.66],[.8,.45,.2],.5],Wl=[[.62,.34,.17],[.2,.105,.05],.45],Kl=[.98,.55,.42],le=(t,o,n)=>[o0(t[0],o[0],n*n),o0(t[1],o[1],Math.min(1,1.5*n)),t[2]+(o[2]-t[2])*n],Jl=[[.285,.675,.03,.03,.55],[.36,.7,.09,.1,.42],[-.06,.755,.17,.06,.62],[.12,.69,.13,.04,.4],[.04,.64,.17,.05,.22],[-.27,.735,.1,.045,.42],[-.41,.625,.045,.075,.5],[-.375,.5,.03,.12,.4],[.2,.345,.022,.045,.5],[.02,.385,.075,.022,.28],[.06,.29,.06,.02,.3]];function $l(t,o){return Lt(Jl.reduce((n,[e,s,l,a,i])=>n+i*Math.exp(-(((o-e)/l)**2)-((t-s)/a)**2),0)*(.9+.3*z0(o*34+5,t*20,2)+.4*z0(o*150,t*60,4)))}var _r=(t,o)=>o.slice(1).reduce((n,e,s)=>{let l=o[s],a=e.map((r,f)=>r-l[f]),i=Lt(a.reduce((r,f,c)=>r+f*(t[c]-l[c]),0)/a.reduce((r,f)=>r+f*f,0));return Math.min(n,Math.hypot(...a.map((r,f)=>t[f]-l[f]-r*i)))},1/0);function jl(t,o,n,e,s,l){if(s===15){let T=D(-.39,-.47,n);return{density:e[2]<-.75?0:19,under:.2,width:.0012,lift:.17,hang:.22+.14*T,clump:.55,length:.066+.045*T,flow:[.2*l,-.05-.5*D(.1,-.6,e[1]),-1],paint:le(Te,le(Ce,Wl,.7*D(-.2,-.8,e[1])*(1-T)),.62-.2*T),pink:0,deep:.9,stray:.1,plain:!0}}let a=s>=5&&s<=14,i=s<=8,r=a?D(i?.24:.28,.42,o):1,f=a?D(0,-.6,e[0]*l):0,c=D(-.2,-.75,e[2]),h=!a&&(s===2||n>.3)?1:0,v=Lt((o-.32)/.4),p=D(.7,.98,e[1])*(h?.4:1),g=a?0:D(-.35,-.85,e[1]),x=a?0:D(-.12,-.3,n),M=D(.25,.8,e[2]),w=a?0:D(.425,.385,o+.02*z0(n*30,1,8))*D(.14,.05,n)*D(-.24,-.18,n),F=o0(o0([0,-1,-.28],[0,-.74,-.68],D(.1,.6,v)),[.2*l,-.25,-.97],D(.55,.95,e[1]));h&&(F=o0(o0([0,-.88,-.46],[0,-.7,-.72],D(.3,.9,e[1])),[.1*l,-1,0],M)),F=o0(o0(F,[.1*l,-.5,-.87],g),[0,-1,-.22],w*D(-.95,-.7,e[1])),a&&(F=o0([0,-1,i?-.06:.04],i?[0,-1,-.25]:F,r));let C=a?0:Math.exp(-(((n-.285)/.02)**2)-((o-.668)/.022)**2),z=a&&i?.85*D(.25,.8,e[2])*D(.165,.185,o)*D(.255,.235,o):0,q=a&&!i?.6*c*D(.2,.24,o)*D(.32,.28,o):0,S=a?D(.062,.05,o):0,P=.06+.08*z0(t*l*21,o*21,n*21),N=Math.max(a&&!r?0:$l(o,n)*r,z,q,.35*S)+P*(a?1-.4*r:.6);return{density:5.4+3.4*(1-r)+.8*h+.6*w+9*S,under:.22,width:.001-2e-4*(1-r)+3e-4*w,lift:.07+.03*p+.05*c*(a?r:0)+.08*S+.05*w,hang:.02+.12*g+.12*w,clump:.36-.2*(1-r)+.1*w+.3*C,length:.0085+(.0195+.006*p+.006*x)*r+.013*c*r*(a&&!i?1:0)+.026*w+.006*g+.009*S,flow:F,paint:le(Te,Ce,Lt(N)),pink:.35*f+.25*g+.2*w,deep:.93-.4*C,stray:.09+.08*w+.3*C,plain:!0}}function Vl(t,o,n,e,s,l,a,i){let{at:r,out:f,wide:c}=Nl[a>0?0:1],h=v0([o,n,e],h0(r,-1)),v=Mt(h,f),p=Mt(h,c),g=o>.047&&v>.004?D(.004,.018,v):0,x=D(.45,1,Math.hypot((v-.042)/.041,p/.0148));if(i===12)return{density:2.4+8*x,under:0,length:.017,width:6e-4,lift:.16,hang:.02,clump:.45,paint:le(Ce,Te,.4+.6*x),pink:0,deep:.85,stray:.2,lobe:x,flow:La(f.map((A0,P0)=>(P0?1:a)*(A0-(p>0?.3:-.3)*c[P0]))),plain:!0};if(i===5)return{density:s[1]<-.7?0:26,under:.15,length:.042,width:.0012,lift:.02,hang:.05,clump:.75,flow:[0,-1,.16],paint:le(Te,Ce,.08+.2*D(.62,.57,t[1])),pink:0,deep:.88,stray:.03,plain:!0};let M=i===11,[w,F,C]=Oo(ze.axis(a),a,ze.slant),z=v0(t,h0(ze.at(a),-1)),[q,S,P]=[F,C,w].map(A0=>Mt(z,A0)),N=q<0?bn.inner:bn.outer,T=(S>0?bn.upper:bn.lower)*(1-Math.min(1,Math.abs(q)/N)**Ee),A=P>0?Math.hypot(Math.max(0,Math.abs(S)-T),Math.max(0,Math.abs(q)-N)):1,E=D(.03,-.05,e),k=D(.02,.035,o)*D(-.01,-.04,n),O=D(.022,.038,n)*D(-.012,-.035,e)*D(.036,.022,o),_=o0([.35*a,.12,-1],[.15*a,-.5,-.86],k);_=o0(_,S>0?[.4*a,.8,-.6]:[.3*a,-.8,-.5],D(.014,.002,A));let J=_r([n,e],Hl);_=o0(_,[.12*a,e>.09?0:.2,-1],e>.04?D(.012,.004,J):0);let K=.0072+.0055*E+.004*k+.012*O,L=7e-4+2e-4*E,V=13-3*E,W=.1+.1*O;K*=(.45+.55*D(0,.014,A))*(1-.35*D(.08,.12,e))*(.4+.6*Math.max(D(.002,.013,J),D(.07,.055,e))),g&&(_=o0(_,f.map((A0,P0)=>P0?A0:A0*a),g),K=.0085,L=7e-4,V=12,W=.12);let r0=e>.03&&(l===4?s[1]>.45:s[1]<-.8),R=A*(1-.35*D(0,-.012,q)-.15*D(0,.006,S)),H=e>.12?_r([o,n,e],Ul):1,$=e>.12&&n<-.027&&n>-.0512&&l===3?Math.max(0,o-.0012-.1*(n+.05)):1,Z=Math.min(H,$+.002),m0=R<(M?.0046:.009)||r0||Z<.0042||e>.045&&J<.0024,i0=e>.042?D(.0026,9e-4,J):0,d0=Math.max(D(.004,.001,R),D(.0058,.0034,Z),i0),f0=Math.max(D(.0036,.002,H),.75*i0),n0=Math.max(D(.015,.003,R),.4*D(.095,.125,e),.9*D(.011,.005,Z));return{density:m0?0:V*(1-.45*n0),under:.26,length:K,width:L,lift:W,hang:0,clump:.3+.1*E,flow:La(_),paint:le(Te,Ce,.2+.14*z0(t[0]*40,t[1]*40,t[2]*40)+.12*E),pink:.2+.75*n0,deep:.94,stray:.1,plain:!0,moist:d0,dim:f0}}function Yl(t,o,n,e){if(e!==0&&e!==5&&e!==11&&e!==12)return null;let s=t[0]<0?-1:1,l=n===3||n===4,[,a,i]=l?ql(t):t,r=l?Vl(t,Math.abs(t[0])/Ao,a,i,Or(o),n,s,e):jl(Math.abs(t[0]),t[1],t[2],o,n,s),f=z0(t[0]*15+3,t[1]*15,t[2]*11),c=(.45*z0(t[0]*12+7,t[1]*12,t[2]*12)+.35*z0(t[0]*32,t[1]*32+5,t[2]*32))*D(.01,.028,r.length);r.flow=Ut(r.flow,o),r.flow=Ut(r.flow.map((M,w)=>M+c*(o[(w+1)%3]*r.flow[(w+2)%3]-o[(w+2)%3]*r.flow[(w+1)%3])),o);let h=(3.05/(2.8+2.05*o[1]+.55*o[1]*o[1]))**.6,[v,p,g]=r.paint;r.light=v.map(M=>M*h*(1+.05*f)),r.dark=p.map(M=>M*h*(1+.05*f)),r.mean=g+.05*f,r.lift*=1+.35*f;let x=o0(Gl(r.dark,r.light,r.mean).map(M=>M*(.72+.2*D(.03,.012,r.length))),Kl,r.pink);if(r.skin=[...x,Math.log(r.light[1]/r.dark[1])],r.moist>0){let M=o0([.78,.4,.27],[.1,.04,.028],r.dim);r.skin=[...o0(x,M,r.moist),r.skin[3]*(1-r.moist)-r.moist]}return e===12&&(r.skin=[...o0([.11,.055,.038],[.95,.56,.42],r.lobe),.4]),r}var Xl=`${wn}${se}${re(ze.axis(1),ze.slant,.66,.76)}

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
`;var zt={skeleton:ce,feet:{fore:{sole:[.24,.288],under:-.015,flat:.5,push:.45,fold:.8},hind:{sole:[-.33,-.281],under:.03,flat:.5,push:.55,fold:.65}},neck:2,head:3,jaw:4,tail:15,root:ce[1][2].slice(1),poll:v0(ce[2][2],h0(ce[1][2],-1)).slice(1),mouth:v0(Ra(0,-.047,.135),h0(ce[2][2],-1)).slice(1),coat:(t,o=Da)=>oe(t,Yl,o,9,Da*No),create(t,o,n){let e=ee(t,n,Da),s=gt(t,o,{skin:Xl,coat:!0,hair:e});return s.skeleton(ce),s.hair=e,s},dress(t,o,n=!1){let e=o?.85:1,s=[e,e,e];t.hair.dim(e),[0,5,11,12].forEach(l=>t.material(l,{color:s,roughness:1})),t.material(2,{color:[.62,.36,.15],roughness:.6}),t.material(3,n?{color:[1.5*e,.95*e,.66*e],roughness:1}:{color:s,roughness:.5,glow:o?.12:0}),t.material(4,{color:[1.02*e,.63*e,.35*e],roughness:.42}),t.material(7,{color:[.2,.05,.06],roughness:.6}),t.material(9,{color:[.7,.62,.42],roughness:.4}),t.material(10,{color:[.3*e,.13*e,.1*e],roughness:.5})}};var ht=(t,o,n)=>Math.min(n,Math.max(o,t)),Se=t=>t*t*(3-2*t),fe=(t,o)=>[t[1]*o[2]-t[2]*o[1],t[2]*o[0]-t[0]*o[2],t[0]*o[1]-t[1]*o[0]],Uo=(t,o)=>t[0]*o[0]+t[1]*o[1]+t[2]*o[2],q0=(t,o)=>[t[0]*o,t[1]*o,t[2]*o],Rt=(t,o)=>[t[0]+o[0],t[1]+o[1],t[2]+o[2]],ut=(t,o)=>[t[0]-o[0],t[1]-o[1],t[2]-o[2]],Ht=t=>q0(t,1/(Math.hypot(t[0],t[1],t[2])||1));function De([t,o,n],e){let s=Math.cos(e),l=Math.sin(e),a=1-s;return[s+t*t*a,t*o*a-n*l,t*n*a+o*l,o*t*a+n*l,s+o*o*a,o*n*a-t*l,n*t*a-o*l,n*o*a+t*l,s+n*n*a]}function An(t,o){let n=new Array(9);for(let e=0;e<3;e++)for(let s=0;s<3;s++)n[e*3+s]=t[e*3]*o[s]+t[e*3+1]*o[3+s]+t[e*3+2]*o[6+s];return n}function Ba(t,o,n,e){let s=fe(t,o),l=fe(n,e),a=new Array(9);for(let i=0;i<3;i++)for(let r=0;r<3;r++)a[i*3+r]=n[i]*t[r]+e[i]*o[r]+l[i]*s[r];return a}var Oa=(t,o)=>{let n=[o[0]-t[3],o[1]-t[7],o[2]-t[11]];return[t[0]*n[0]+t[4]*n[1]+t[8]*n[2],t[1]*n[0]+t[5]*n[1]+t[9]*n[2],t[2]*n[0]+t[6]*n[1]+t[10]*n[2]]},Ql=(t,o)=>[0,4,8].map(n=>t[n]*o[0]+t[n+1]*o[1]+t[n+2]*o[2]+t[n+3]),ie=(t,o)=>[t[0]*o[0]+t[4]*o[1]+t[8]*o[2],t[1]*o[0]+t[5]*o[1]+t[9]*o[2],t[2]*o[0]+t[6]*o[1]+t[10]*o[2]],Zl=.03,ti=([t,o,n,e,s,l,a,i,r],f)=>{let c=[i-l,n-a,e-o],h=Math.hypot(...c);return h<1e-6?[1,0,0,0,1,0,0,0,1]:De(q0(c,1/h),Math.atan2(h,t+s+r-1)*f)};function Pa(t,o,n,e,s,l){let a=ut(e,t),i=Math.max(1e-4,Zl*l),r=o+n-i,f=Math.max(Math.hypot(...a),Math.abs(o-n)+.001),c=f<r?f:r+i*(1-Math.exp((r-f)/i)),h=Ht(a),v=ut(s,q0(h,Uo(s,h)));Math.hypot(...v)<1e-6&&(v=ut([0,-1,0],q0(h,-h[1]))),v=Ht(v);let p=Math.acos(ht((o*o+c*c-n*n)/(2*o*c),-1,1)),g=Rt(q0(h,Math.cos(p)),q0(v,Math.sin(p))),x=Ht(ut(Rt(t,q0(h,c)),Rt(t,q0(g,o))));return{first:g,second:x,axis:Ht(fe(v,h)),angle:Math.acos(ht(Uo(g,x),-1,1))}}function Hr(t,{parent:o,upper:n,lower:e},s,l){let[a,i,r,f,c]=[s.shoulder,s.elbow,s.wrist,s.along,s.back].map(w=>[w[0]*l,w[1],w[2]]),h=Float64Array.from(t.bone(o)),v=(w,F)=>Oa(h,Ql(t.bone(w),F)),[p,g]=[v(n,i),v(e,r)],x=Ht(ut(g,a)),M=ut(p,a);return{S:a,W:r,runs:f,back:c,frame:h,posed:v,elbow:p,wrist:g,lengths:[Math.hypot(...ut(i,a)),Math.hypot(...ut(r,i))],hinge:Ht(fe(f,[0,0,1])),bent:Ht(ut(M,q0(x,Uo(M,x))))}}function Gr({runs:t,hinge:o,back:n},e,s,l){let a=An(Ba(t,o,e.first,e.axis),De(o,e.angle)),i=[0,3,6].map(F=>a[F]*n[0]+a[F+1]*n[1]+a[F+2]*n[2]),r=Math.atan2(Uo(fe(i,l),e.second),Uo(i,l)),[f,c,h,v,p,g,x,M,w]=An(a,De(t,r));return{roll:r,wrist:An([f,v,x,c,p,M,h,g,w],Ba(t,n,s,l))}}var Wr=(t,{upper:o,lower:n,hand:e},{runs:s,hinge:l},a,i,r)=>{t.orient(o,Ba(s,l,a.first,a.axis)),t.orient(n,An(De(l,a.angle),De(s,i))),t.orient(e,r)},qr={little:.55,thumb:.3};function Kr(t,o,n,e,{at:s,along:l},a,i){let r=Hr(t,o,n,e),{S:f,W:c,frame:h,posed:v,elbow:p,wrist:g,lengths:x,bent:M}=r,w=ut(v(o.lower,Rt(c,[0,0,1])),g),F=Oa(h,s),C=Ht(Rt(q0(w,1-i),q0(ie(h,l),i))),z=Rt(q0(M,1-i),q0(ie(h,a),i)),q={second:Ht(ut(g,p))},S,P,N=q.second;for(let E=0;E<12;E++){N=Ht(Rt(N,q.second));let k=Uo(N,C),O=Ht(ut(N,q0(C,k))),_=ht(n.held.askew*i,Math.asin(ht(k,-1,1))-qr.little,Math.asin(ht(k,-1,1))+qr.thumb);S=Rt(q0(O,Math.cos(_)),q0(C,Math.sin(_))),P=q0(fe(C,O),e);let J=ut(F,Rt(q0(S,n.held.beyond),q0(P,n.held.out)));q=Pa(f,...x,Rt(g,q0(ut(J,g),i)),z,i)}let{roll:T,wrist:A}=Gr(r,q,S,P);Wr(t,o,r,q,T,A)}function Jr(t,o,n,e,{at:s,fingers:l,out:a},i,r,f=[0,0,0]){let c=Hr(t,o,n,e),{S:h,frame:v,wrist:p,lengths:g,bent:x}=c,M=Ht(ie(v,l)),w=ie(v,a),F=Ht(ut(w,q0(M,Uo(w,M)))),C=ie(v,i),z=ut(Oa(v,s),Rt(q0(M,n.palm.beyond),q0(F,n.palm.out))),{roll:q,wrist:S}=Gr(c,Pa(h,...g,z,C,1),M,F),P=Rt(Rt(p,q0(ut(z,p),r)),ie(v,f));Wr(t,o,c,Pa(h,...g,P,Rt(q0(x,1-r),q0(C,r)),r),q*r,ti(S,r))}function $r(t,o,n,e){let[s,l]=[Math.hypot(...n),Math.hypot(...e)],a=ht(Math.hypot(t,o),Math.abs(s-l)+.001,s+l-1e-4),i=Math.atan2(o,t),r=i-Math.acos(ht((s*s+a*a-l*l)/(2*s*a),-1,1)),f=Math.atan2(a*Math.sin(i)-s*Math.sin(r),a*Math.cos(i)-s*Math.cos(r)),c=r-Math.atan2(n[1],n[0]);return[c,f-Math.atan2(e[1],e[0])-c]}function zn(t,o,n,e,s=0){let l=ht(Math.hypot(t,o),.05,n+e-1e-6),a=Math.atan2(-o,-t),i=Math.acos(ht((n*n+l*l-e*e)/(2*n*l),-1,1)),r=a-i,f=Math.PI-Math.acos(ht((n*n+e*e-l*l)/(2*n*e),-1,1));return[r,f,-(r+f)+s]}function Tn(t,o,n,e){return[-n*Math.cos(t)-e*Math.cos(t+o),-n*Math.sin(t)-e*Math.sin(t+o)]}var En={thigh:-1.36,knee:1.83,pelvis:.7,chest:.8};function qa(t,[o,n,e,s],l,a=0){let i={thigh:En.thigh*t,knee:En.knee*t,pelvis:En.pelvis*t,chest:En.chest*t},[r,f,c]=l.map(([,F,C])=>[F,C]),h=([F,C],z)=>[F*Math.cos(z)-C*Math.sin(z),F*Math.sin(z)+C*Math.cos(z)],[v,p]=Tn(i.thigh,i.knee,e,s),g=h([o-r[0],-r[1]],i.pelvis),x=h([f[0]-r[0],f[1]-r[1]],i.pelvis),M=h([c[0]-f[0],c[1]-f[1]],i.pelvis+i.chest+a),w=p+g[1];return{...i,back:w,shoulder:[n-v-g[0]+x[0]+M[0],-w+x[1]+M[1]]}}var Nr={up:{air:[[.02,.472],[.492,.976]],moves:[.211,.934],across:[.213,.826],rises:.524,falls:.631,clear:[.115,.13],hang:.615},down:{air:[[.032,.644],[.434,.98]],moves:[.307,.7],across:[.109,.867],rises:.327,falls:.532,clear:[.14,.087],hang:.6}},Fn=.4,Ur=.185,oi=t=>t>-Fn?t:-Fn-.1*(1-Math.exp((t+Fn)/.1)),ei=(t,o)=>t>o?t:t<-o?0:(t+o)**2/(4*o);function jr(t,{far:o,rise:n,rail:e,slopes:s=[0,0],leg:l}){let[a,i,r,f]=l,{air:c,moves:h,across:v,rises:p,falls:g,clear:x,hang:M}=n<0?Nr.down:Nr.up,w=(S,P)=>Se(ht((t-S)/(P-S),0,1)),F=o*w(h[0],h[1]),C=c.map(([S,P],N)=>{let T=ht((t-S)/(P-S),0,1),A=Se(ht(T/p,0,1)),E=Se(ht((T-g)/(1-g),0,1)),k=.6*N*w(S-.22,S)*(1-A),O=Math.max(e.high,n)+x[N];return{z:o*Se(ht((T-v[0])/(v[1]-v[0]),0,1))+.17*(1-Math.cos(k))+i*(Math.sin(s[0])*(1-A)+Math.sin(s[1])*E),y:i+.17*Math.sin(k)+O*A*(1-E)+n*E,pitch:k+.12*A*(1-E)+s[0]*(1-A)+s[1]*E,loose:N*A*(1-E),stands:1-A*(1-E)}}),z=.985*(r+f),q=C.reduce((S,P)=>{let N=P.y+Math.sqrt(Math.max(0,z**2-(P.z-F)**2)),T=Math.max(0,.05-Math.abs(S-N))/.05;return Math.min(S,N)-.0125*T*T},a+n*w(.2,.9));return{hips:F,height:q,legs:C.map(({y:S,z:P,pitch:N,loose:T,stands:A})=>{let[E,k,O]=[0,0,0],_=zn(S-q,P-F,r,f,N);for(let J=0;J<4;J++)O+=A*ei(-Fn-_[2],.25),E=i*(Math.cos(N+O)-Math.cos(N))+Ur*(Math.sin(N+O)-Math.sin(N)),k=i*(Math.sin(N+O)-Math.sin(N))-Ur*(Math.cos(N+O)-Math.cos(N)),_=zn(S+E-q,P+k-F,r,f,N+O);return[_[0],_[1],oi(_[2])*(1-T)+M*T]})}}var[kn,Vr,Yr]=[.24,.13,.17],_a=2*Math.sqrt(2*Yr/9.8),Xr=kn+Vr+_a+.45;function Qr(t){let o=kn+Vr,n=o+_a,e=ht((t-o)/_a,0,1),s=(l,a)=>Se(ht((t-l)/(a-l),0,1));return{bend:t<o?s(0,kn)*(1-.88*s(kn,o)):.12+.6*s(n-.04,n+.13)-.72*s(n+.13,n+.45),high:4*Yr*e*(1-e),point:s(o-.05,o+.08)*(1-s(n-.14,n))}}var Ie=1024,Na=11,Ua=16,Cn=(t,o)=>(t[0]-o[0])**2+(t[1]-o[1])**2+(t[2]-o[2])**2,ni=`${ct}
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
`,oc=`
uniform vec4 uPlace;
uniform vec4 uTurn;
`,ec=`${oc}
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
`,nc=`${oc}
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
`,Zr=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aPlace;
layout(location = 4) in vec4 aFace;
layout(location = 5) in vec4 aOpen;
layout(location = 6) in vec4 aKind;
${ec}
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
`,ac=`
uniform sampler2D uSprays;
float cut(float a, vec2 uv) {
float level = max(0.0, log2(length(fwidth(uv)) * ${(Ie/Math.SQRT2).toFixed(1)}));
return clamp((a * (1.0 + 0.04 * level) - 0.5) / max(fwidth(a), 0.12) + 0.5, 0.0, 1.0);
}
`,ai=`
in vec2 vUv;
${ac}
void main() {
if (cut(texture(uSprays, vUv).a, vUv) < 0.5) {
discard;
}
}
`,si=`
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
${ac}${nc}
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
`,ri=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec4 aBark;
${ec}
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
`,ci=`
in vec3 vWorld;
in vec3 vNormal;
in vec4 vBark;
uniform vec3 uBark;
uniform vec3 uRim;
uniform float uStays;
${nc}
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
`,Ga={middle:.34,up:.535,down:.05,wide:.44,hollow:.02,masses:100,mass:.09,clumps:5,clump:.042,sprays:18,spray:.05,core:1500,dense:6.2,step:.028,twig:92e-5,taper:1.95,kinds:0},Ha={middle:.17,up:.63,down:.11,wide:.64,hollow:0,masses:44,mass:.16,clumps:5,clump:.085,sprays:12,spray:.115,core:420,dense:4.5,step:.05,twig:.0028,taper:2.5,kinds:4};function tc(t,o,n){let e=[];for(let s=0;s<t;s++){let l=-1;for(let a=0;a<o;a++){let i=n(s),r=e.reduce((f,c,h)=>h<s?Math.min(f,Cn(i.at,c.at)):f,9);r>l&&(l=r,e[s]=i)}}return e}function*li(t,o){let{middle:n,up:e,down:s,wide:l,clump:a,step:i}=t,r=$o(o),f=()=>{let T=r()*2-1,A=r()*2*Math.PI,E=Math.sqrt(1-T*T);return[Math.cos(A)*E,T,Math.sin(A)*E]},c=(...T)=>C0(T.reduce((A,[E,k])=>v0(A,h0(E,k)),[0,0,0])),h=[0,1,0],v=([T,A,E])=>{let k=A>0?2.25:5;return(1+.13*(1-A*A)*z0(T*1.7+o,A*1.7,E*1.7))*((Math.hypot(T,E)/l)**k+(Math.abs(A)/(A>0?e:s))**k)**(-1/k)},p=tc(t.masses,20,T=>{let A=T?f():h,E=t.mass*(.75+.5*r()),[k,O,_]=h0(A,v(A)*(T%4?1:.5));return{at:[k,n+O+(O<0?t.hollow*(1-(k*k+_*_)/l**2):0),_],out:A,size:E}}),g=tc(t.masses*t.clumps,6,T=>{let{at:A,out:E,size:k}=p[T%p.length],O=c([f(),1],[E,.7],[h,.35]);return{at:v0(A,h0([O[0],O[1]*.8,O[2]],k)),out:O,size:a*(.75+.5*r())}}).filter(({at:T})=>T[1]>a*.35),x=Array.from({length:12},(T,A)=>{let E=1-(2*A+1)/12,k=Math.sqrt(1-E*E);return[Math.cos(A*2.39996)*k,E,Math.sin(A*2.39996)*k]}),M=x.reduce((T,[,A])=>T+.62+.38*A,0),w=new Float64Array(p.length*4),F=([T,A,E])=>{let k=0,[O,_,J]=[0,.001,0];p.forEach(({at:K,size:L},V)=>{let[W,r0,R]=[K[0]-T,K[1]-A,K[2]-E];w[V*4]=W,w[V*4+1]=r0,w[V*4+2]=R,w[V*4+3]=W*W+r0*r0+R*R-(L*1.15)**2});for(let K=0;K<12;K++){let[L,V,W]=x[K],r0=0;for(let H=0;H<w.length;H+=4){let $=w[H]*L+w[H+1]*V+w[H+2]*W,Z=$*$-w[H+3];if(Z>0){let m0=Math.sqrt(Z);r0+=Math.max(0,$+m0)-Math.max(0,$-m0)}}let R=Math.exp(-t.dense*r0)*(.62+.38*V);k+=R,O+=L*R,_+=V*R,J+=W*R}return{seen:k/M,way:C0([O,_,J])}},C=[],z=(T,A,E,k,O,_,J,K)=>{let L=C0(wt(E,Math.abs(E[1])<.95?h:[1,0,0]));C.push([...T,t.spray*A,...E,Math.atan2(Mt(k,L),Mt(k,wt(L,E))),...O,Math.max(.03,_),t.kinds+r.int(4),J,K,r()])};yield;for(let{at:T,out:A,size:E}of g){for(let k=0;k<t.sprays;k++){let O=c([f(),1],[A,.45],[h,.4]),_=r(),[J,K,L]=v0(h0(O,2),h0(T,40)),V=E*(.2+.85*Math.sqrt(_))*(1+.2*z0(J,K,L)),W=v0(T,h0([O[0],O[1]*.7,O[2]],V)),{seen:r0,way:R}=F(W),H=r0*(.55+.45*Math.min(1,Math.max(0,.6+.7*O[1])))*(.5+.5*_);z(W,.75+.5*r(),c([O,.15+.85*_**2],[f(),1]),c([O,.7],[h,.45],[f(),.5]),c([R,.7],[O,.8]),H,1.25+.2*r(),r()**2)}yield}let q=[],S=(T,A)=>q.push({at:T,parent:A,load:0})-1;if(t===Ga){for(let T=0;T<13;T++)S([.004*Math.sin(T*.8+o),T*.0165-.02,.004*Math.cos(T*.7+o)],T-1);for(let T=0;T<6;T++)for(let A=1,E=12-T%3;A<=8;A++){let k=T?1.05+.4*(T*.37%1)-.115*A:1.45,O=[Math.cos(T*2.4+o)*Math.cos(k),Math.sin(k),Math.sin(T*2.4+o)*Math.cos(k)];E=S(v0(q[E].at,h0(c([O,1],[f(),.25]),i)),E)}}else for(let T=0;T<7;T++){let[A,E]=[Math.cos(T*2.4+o),Math.sin(T*2.4+o)];S([A*.12,.06,E*.12],S([A*.05,-.05,E*.05],-1))}let P=g.flatMap(({at:T,size:A})=>[0,.9].map(E=>({at:v0(T,h0(f(),E*A)),node:0,d:9})));for(let T=0,A=0;T<80&&P.length;T++){let E=new Map;P.forEach(k=>{for(let O=A;O<q.length;O++){let _=Cn(k.at,q[O].at);_<k.d&&(k.d=_,k.node=O)}E.set(k.node,v0(E.get(k.node)||[0,0,0],C0(v0(k.at,h0(q[k.node].at,-1)))))}),A=q.length,E.forEach((k,O)=>S(v0(q[O].at,h0(c([C0(k),1],[f(),.35]),i)),O)),P=P.filter(k=>k.d>(i*1.4)**2||S(k.at,k.node)<0),yield}for(let T=q.length-1;T>=0;T--){let{load:A,parent:E}=q[T],k=q[E];q[T].r=Math.max(t.twig,A**(1/t.taper)),k&&(k.load+=q[T].r**t.taper,k.next=k.next&&k.next.r>=q[T].r?k.next:q[T])}let N=q.filter(({at:T,r:A})=>A<t.twig*6&&T[1]>a*2);for(let T=0;T<t.core;T++){let{at:A}=N[r.int(N.length)],E=T%2,k=v0(A,[0,-n,0]),O=c([C0(k),.3],[f(),1]),_=E?v0([0,n,0],h0(k,.55+.35*r())):v0(A,h0(O,t.spray*.5)),{seen:J,way:K}=F(_);z(_,E?1.8:1.2,O,c([C0(k),.8],[f(),1]),K,J*(E?.6:.8),1.15,0),T%32===0&&(yield)}for(let T=C.length-1;T>0;T--){let A=r.int(T+1);[C[T],C[A]]=[C[A],C[T]]}return{sprays:new Float32Array(C.flat()),wood:yield*ii(q,F)}}function*ii(t,o){let n=[],e=[],s=[],l=new Map;for(let r of t){let f=t[r.parent];if(f&&f.next===r)continue;let c=f?[{at:f.at,r:r.r}]:[],h=r.r>.016?26:r.r>.005?8:r.r>.0025?5:3,v=Math.max(4,Math.round(r.r*805)),p=0,g=null;for(let x=r,M=0;x;x=x.next)M=Math.max(x.r,M*(f||x.at[1]>.18?.86:.99)),c.push({at:x.at,r:M});c.forEach(({at:x,r:M},w)=>{let F=c[Math.max(0,w-1)].at,C=c[Math.min(c.length-1,w+1)].at,z=v0(h0(x,.5),h0(v0(F,C),.25)),q=C0(v0(C,h0(F,-1)));g=g||(Math.abs(q[1])<.9?[0,1,0]:[1,0,0]),g=C0(v0(g,h0(q,-Mt(g,q))));let S=wt(q,g),P=f?0:Math.exp(-Math.max(0,z[1])/.042),N=f?0:Math.exp(-(((z[1]-.18)/.05)**2)),T=f?Math.min(f.r,M*(1+.7*Math.exp(-Math.sqrt(Cn(z,f.at))/(.9*f.r)))):M,{seen:A}=o(z),E=Math.round(Math.log(M)/Math.log(1.5));p+=Math.sqrt(Cn(x,F)),l.has(E)||l.set(E,[]);for(let k=0;k<=h;k++){let O=k/h*2*Math.PI,_=v0(h0(g,Math.cos(O)),h0(S,Math.sin(O))),J=P*(.85+(.35*Math.cos(3*O+1)+.3*Math.cos(5*O+2))*P);if(n.push(...v0(z,h0(_,T*(1+J+.2*N+.12*z0(_[0]*1.6,z[1]*14,_[2]*1.6+r.r*900))))),e.push(...C0(v0(_,[0,P*.6,0]))),s.push(k/h*v,p,v,A*(1-.6*P)),w&&k){let K=n.length/3-1,L=K-h-1;l.get(E).push(L-1,L,K-1,L,K,K-1)}}}),yield}let a=[...l].sort((r,f)=>f[0]-r[0]),i=0;return{positions:new Float32Array(n),normals:new Float32Array(e),extra:new Float32Array(s),indices:new Uint32Array(a.flatMap(([,r])=>r)),upTo:a.map(([r,f])=>[1.5**r,i+=f.length])}}var fi={positions:new Float32Array([-1,0,0,1,0,0,-1,.5,1,1,.5,1,-1,1,0,1,1,0]),normals:new Float32Array(18),indices:new Uint16Array([0,1,3,0,3,2,2,3,5,2,5,4]),extra:null};function*sc(){let t=[];for(let o of[Ga,Ha])for(let n=0;n<2;n++)t.push({shape:o,...yield*li(o,o.kinds*2+3+n)});return t}function hi({sprays:t,wood:o}){let e=0;for(let s=0;s<t.length;s+=Ua)e=Math.max(e,Math.hypot(t[s],t[s+1]-.5,t[s+2])+t[s+3]);for(let s=0;s<o.positions.length;s+=3)e=Math.max(e,Math.hypot(o.positions[s],o.positions[s+1]-.5,o.positions[s+2]));return{middle:.5,most:e}}function rc(t,{trees:o,bushes:n},e){let{gl:s}=t,l=(x,M,w,F,C,z,q=0)=>({model:e.filter(S=>S.shape===x)[M%2],place:w,turn:[Math.cos(F)*C,Math.sin(F)*C,z,q],bushy:x===Ha,stays:1}),a=[...o.map(([x,M,w,F,C,z,q],S)=>l(Ga,S,[x,M,w,F],z,.93+.1*(S*.37%1),C,q)),...n.map(([x,M,w,F,C],z)=>l(Ha,z,[x,M,w,F*1.3],z*2.4,.85+.35*(z*.41%1),0,C))],i={},r=new Float32Array(3),f=null;e.forEach(x=>{x.ball=x.ball||hi(x)});let c=({model:{ball:x},place:[M,w,F,C],turn:z})=>t.sees(M,w+x.middle*C,F,C*(x.most*Math.max(1,Math.hypot(z[0],z[1]))+z[2]+.03));function h({place:x}){let{eye:M}=t.camera;return Math.max(.1,Math.hypot(M[0]-x[0],M[1]-x[1],M[2]-x[2]))}let v=x=>t.renderHeight*.5*t.camera.projection[5]*x.place[3]/h(x);function p(x,M){let w=(M==="color"?.25:1)/v(x),F=0;for(let[C,z]of x.model.wood.upTo)F=C>=w||!F?z:F;return F}function g(){s.activeTexture(s.TEXTURE0+Na);let x=xt(s,{width:Ie,height:Ie,internalFormat:s.RGBA8,format:s.RGBA,type:s.UNSIGNED_BYTE,filter:s.LINEAR_MIPMAP_LINEAR}),M=Jt(s,x),{program:w}=Wt(s,Dt(s,io,ni));s.bindFramebuffer(s.FRAMEBUFFER,M),s.viewport(0,0,Ie,Ie),[s.DEPTH_TEST,s.CULL_FACE,s.BLEND].forEach(C=>s.disable(C)),s.useProgram(w),s.bindVertexArray(null),s.drawArrays(s.TRIANGLES,0,3),s.bindFramebuffer(s.FRAMEBUFFER,null),s.deleteFramebuffer(M),s.deleteProgram(w),s.generateMipmap(s.TEXTURE_2D);let F=s.getExtension("EXT_texture_filter_anisotropic");return F&&s.texParameterf(s.TEXTURE_2D,F.TEXTURE_MAX_ANISOTROPY_EXT,4),x}return{rim:r,shelter:(x,M)=>a.reduce((w,{place:F,bushy:C})=>{let z=((x-F[0])**2+(M-F[2])**2)/F[3]**2;return w*(1-(C?.75*Math.exp(-z/.55):.5*Math.exp(-z/.16)+.42*Math.exp(-z/.012)))},1),clear(x){let{eye:M,center:w,projection:F}=t.camera,C=[0,1,2].map(q=>w[q]-M[q]),z=Math.hypot(...C);a.forEach(q=>{let{place:S,bushy:P}=q,[N,T]=P?[.4,.62]:[.56,.47],A=[S[0]-M[0],S[1]+N*S[3]-M[1],S[2]-M[2]],E=A.reduce((J,K,L)=>J+K*C[L]/z,0),k=Math.sqrt(Math.max(0,A.reduce((J,K)=>J+K*K,0)-E*E))-T*S[3],_=E<.74*z&&k<(P?0:.7*Math.max(0,E)/F[0])?0:1;q.stays=x?Math.min(1,Math.max(0,q.stays+Math.sign(_-q.stays)*x/.5)):_})},settled:()=>a.every(x=>x.cast===p(x,"shadow")),dress(x){Object.entries({leaf:"#778d4e",young:"#b4c262",shrub:"#64893f",shoot:"#a3bf5c",bark:"#857b6e"}).forEach(([M,w])=>{i[M]=no(w,[]).map((F,C)=>F*(x?[.36,.52,.62][C]:1))})},gpu(){let x={uSprays:Na};f={atlas:g(),leaf:t.program({vertex:Zr,fragment:si,samplers:x}).color,shade:t.program({vertex:`#define SHADOW
${Zr}`,fragment:ai,samplers:x}).color,bark:t.program({vertex:ri,fragment:ci,shadow:!0})},e.forEach(M=>{M.limbs=lt(s,M.wood),M.leaves=lt(s,fi,{buffer:Kt(s,s.ARRAY_BUFFER,M.sprays),stride:Ua*4,attributes:[3,4,5,6].map((w,F)=>({location:w,size:4,offset:F*16}))})})},draw(x,M=.65){let w=x==="shadow",F=x==="reflection",C=w?a:a.filter(N=>N.stays>0&&c(N)).sort((N,T)=>h(N)-h(T));if(!C.length)return;let z=({program:N,uniforms:T})=>(s.useProgram(N),s.uniform3fv(T.uBark||null,i.bark),s.uniform3fv(T.uRim||null,r),T),q=(N,{place:T,turn:A,stays:E})=>{s.uniform4fv(N.uPlace,T),s.uniform4fv(N.uTurn,A),s.uniform1f(N.uStays||null,E)},S=z(w?f.shade:f.leaf);s.activeTexture(s.TEXTURE0+Na),s.bindTexture(s.TEXTURE_2D,f.atlas),s.uniform1f(S.uHard||null,F?1:0),s.disable(s.CULL_FACE),x==="color"&&s.enable(s.SAMPLE_ALPHA_TO_COVERAGE),C.forEach(N=>{let{model:T,bushy:A}=N,E=T.sprays.length/Ua,k=w?M:Math.min(1.1,Math.max(.33,v(N)/400))*(F?.4:1);q(S,N),s.uniform3fv(S.uLeaf||null,A?i.shrub:i.leaf),s.uniform3fv(S.uYoung||null,A?i.shoot:i.young),s.uniform2f(S.uWide,1/Math.sqrt(Math.min(1,.93*k)),1/(E*k)),vt(s,T.leaves,Math.ceil(E*Math.min(1,k)))}),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.enable(s.CULL_FACE);let P=z(w?f.bark.shadow:f.bark.color);s.depthFunc(s.LESS),C.forEach(N=>{let{model:T,stays:A}=N,E=p(N,x);N.cast=w?E:N.cast,q(P,N),A<1&&x==="color"&&s.enable(s.SAMPLE_ALPHA_TO_COVERAGE),vt(s,T.limbs,0,E),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE)}),s.depthFunc(w?s.LESS:s.LEQUAL)}}}var Sn=16,Wa=768,Ka=144,cc=.36,ui=.62,Ja=8,Bt=t=>t.toFixed(4),mi=(t,o)=>`
layout(location = 0) in vec3 aPosition;
uniform vec3 uBoat;
out vec3 vWater;
out vec3 vSide;
${t}
${dr}
void main() {

float x = aPosition.x * ${Bt(u0.length*1.2)};
float out1 = (aPosition.z * 0.5 + 0.5) * ${Bt(ui)};
vec3 p = vec3(x, 0.0, hullSide(vec2(x, 0.0)) + out1);
vec2 slope = slopeOf(uBoat.xz + p.xz * ${Bt(o)});
vec3 r = reflect(-uLightDir.xyz, normalize(vec3(-slope.x, 1.0, -slope.y)));
float near = max(-r.z, 0.08);
float t = out1 / near;
for (int i = 0; i < 4; i++) {
vec3 q = p + r * t;
t = max(t + 0.8 * (q.z - hullSide(q.xy)) / near, 0.0);
}
vWater = p;
vSide = p + r * t;
gl_Position = vec4(vSide.x / ${Bt(u0.length)}, vSide.y / ${Bt(cc)} * 2.0 - 1.0, 0.0, 1.0);
}
`,di=`
in vec3 vWater;
in vec3 vSide;
out vec4 outColor;
void main() {
float before = length(cross(dFdx(vWater), dFdy(vWater)));
float after = length(cross(dFdx(vSide), dFdy(vSide)));
outColor = vec4(min(before / max(after, 1e-12), ${Bt(Ja)}) / ${Bt(Ja)});
}
`,lc=(t,o)=>`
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

float high = (vWorld.y - ${Bt(t)}) / ${Bt(o)};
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
float high = (vWorld.y - ${Bt(t)}) / ${Bt(o)};
vec2 q = vec2(vLocal.x / ${Bt(2*u0.length)} + 0.5, high / ${Bt(cc)});

vec2 texels = fwidth(q) * vec2(${Wa}.0, ${Ka}.0);
if (vMaterial != 0 || vLocal.z < 0.0 || high < 0.0) {
return vec3(0.0);
}



float net = textureLod(uGlimmer, q, max(1.0, log2(max(texels.x, texels.y)))).r * ${Bt(Ja)};
return paint / PI * uLightColor.rgb * uLightDir.w * uLightDir.y * net * 0.14;
}
`;function ic(t,{water:o,samplers:n,set:e,grid:s,scale:l}){let{gl:a}=t,i=null;return{gpu(){let r=xt(a,{width:Wa,height:Ka,internalFormat:a.RGBA8,format:a.RGBA,type:a.UNSIGNED_BYTE,filter:a.LINEAR_MIPMAP_LINEAR});i={texture:r,framebuffer:Jt(a,r),program:Dt(a,`${ct}${Ye}${mi(o,l)}`,`${ct}${di}`,n),mesh:lt(a,s),ready:!1},a.bindFramebuffer(a.FRAMEBUFFER,null)},draw(r,f,c){i.ready||(Wt(a,i.program),i.ready=!0);let h=i.program.uniforms;a.bindFramebuffer(a.FRAMEBUFFER,i.framebuffer),a.viewport(0,0,Wa,Ka),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.useProgram(i.program.program),a.uniform3f(h.uBoat,r,f,c),e(h),a.disable(a.DEPTH_TEST),a.disable(a.CULL_FACE),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE),vt(a,i.mesh),a.disable(a.BLEND),a.activeTexture(a.TEXTURE0+Sn),a.bindTexture(a.TEXTURE_2D,i.texture),a.generateMipmap(a.TEXTURE_2D)},bind(){a.activeTexture(a.TEXTURE0+Sn),a.bindTexture(a.TEXTURE_2D,i.texture)}}}var ro=1024,fc=.62,$a=12,hc=15e3,Dn=81,pi=9,he=8,In=13,vi=120,xi=.7,gi=2.7,Mi=.04,wi=60,uc=`
float next(inout uint seed) {
seed = seed * 747796405u + 2891336453u;
uint word = ((seed >> ((seed >> 28u) + 4u)) ^ seed) * 277803737u;
return float((word >> 22u) ^ word) / 4294967296.0;
}
vec2 heading(float a) {
return vec2(sin(a), cos(a));
}
`,yi=`${ct}
out vec3 vAt;
flat out vec4 vKind;
flat out vec2 vWay;
${uc}
void main() {
int id = gl_InstanceID / 4;
uint seed = uint(id) * 7919u + 17u;
float level = float(id) / ${hc}.0;
float side = float(gl_VertexID % 2) * 2.0 - 1.0;
float t = float(gl_VertexID / 2) / 5.0;

uint tuft = uint(next(seed) * ${Dn}.0);
uint grown = tuft * 104729u + 5u;
vec2 heart = (vec2(float(tuft % ${Math.sqrt(Dn)}u), float(tuft / ${Math.sqrt(Dn)}u)) + vec2(next(grown), next(grown))) / ${Math.sqrt(Dn)}.0;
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
`,bi=`${ct}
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
`,Ei=t=>`${ct}
${t}
in vec2 vUv;
uniform vec4 uField;
out vec4 outColor;
void main() {
vec2 p = uField.xy + vUv / uField.zw;
outColor = vec4(noise(p * 0.8 + 7.0) * 0.55 + noise(p * 2.9) * 0.45, noise(p * 1.5 + 3.0) * 0.65 + noise(p * 5.3 + 1.0) * 0.35,
noise(p * 1.9 + 11.0) * 0.6 + noise(p * 7.7 + 5.0) * 0.4, 1.0);
}
`,mc=`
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
`,dc=`${mc}
uniform sampler2D uTurf;
struct Turf {
vec3 albedo;
float light;
vec3 n;
};
Turf turf(vec2 p, vec3 s) {
vec2 q = vec2(0.8 * p.x - 0.6 * p.y, 0.6 * p.x + 0.8 * p.y);
vec4 a = texture(uTurf, p / ${fc.toFixed(3)});
vec4 b = texture(uTurf, q / ${(fc*1.27).toFixed(3)} + 0.37);
float which = smoothstep(-0.12, 0.12, noise(p * 6.5 + 2.0) - 0.5 + 0.35 * (b.a - a.a));
vec2 tilt = mix(a.rg * 2.0 - 1.0, mat2(0.8, -0.6, 0.6, 0.8) * (b.rg * 2.0 - 1.0), which);
float light = mix(a.a, b.a, which) / 0.75;
return Turf(blade(light, mix(a.b, b.b, which), s), light, normalize(vec3(tilt.x, 0.85, tilt.y)));
}
`,Ai=t=>`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aTuft;
layout(location = 4) in vec4 aKind;
uniform float uWind;
uniform float uWide;
out vec3 vColor;
out float vAcross;
out float vThere;
${Is}${t}${mc}${uc}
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
`,Fi=`
in vec3 vColor;
in float vAcross;
in float vThere;
void main() {
writeFading(vColor * (1.0 + 0.14 * (smoothstep(0.35, 0.0, abs(vAcross)) - 0.4) * (1.0 - smoothstep(0.3, 1.0, fwidth(vAcross)))), vThere, 1.0);
}
`;function ki(){let t=[],o=[];for(let n=0;n<pi;n++){let e=n*5;t.push(-1,0,n,1,0,n,-1,.5,n,1,.5,n,0,1,n),o.push(e,e+1,e+2,e+2,e+1,e+3,e+2,e+3,e+4)}return{positions:new Float32Array(t),normals:new Float32Array(t.length),indices:new Uint16Array(o),extra:null}}function zi(t,o,[n,e],s){let l=new Map;for(let f=0;f<o;f++){let c=t.subarray(f*he,(f+1)*he),[h,v]=[c[1]-e,c[0]-n].map(g=>Math.floor(g/xi)),p=h*1e3+v;l.set(p,l.get(p)||[]),l.get(p).push(c)}let a=new Float32Array(o*he),i=0,r=[...l].sort((f,c)=>f[0]-c[0]).map(([,f])=>{let c=f.map(([p,g])=>[p,s(p,g),g]),h=[0,1,2].map(p=>(Math.min(...c.map(g=>g[p]))+Math.max(...c.map(g=>g[p])))/2),v=Math.max(...c.map((p,g)=>Math.hypot(...p.map((x,M)=>x-h[M]))+gi*f[g][2]+f[g][5]))+Mi;return f.forEach((p,g)=>a.set(p,(i+g)*he)),i+=f.length,{first:i-f.length,count:f.length,x:h[0],y:h[1],z:h[2],radius:v}});return{data:a,pieces:r}}function pc(t,{noise:o,land:n,area:e,height:s,tufts:l}){let{gl:a}=t,i={},r=[e[0],e[1],1/(e[2]-e[0]),1/(e[3]-e[1])],f=null;function c(){a.activeTexture(a.TEXTURE0+$a);let g=xt(a,{width:ro,height:ro,internalFormat:a.RGBA8,format:a.RGBA,type:a.UNSIGNED_BYTE,filter:a.LINEAR_MIPMAP_LINEAR,wrap:a.REPEAT}),[x,M]=[a.createFramebuffer(),a.createFramebuffer()],w=a.createRenderbuffer(),{program:F}=Wt(a,Dt(a,yi,bi));a.bindRenderbuffer(a.RENDERBUFFER,w),a.renderbufferStorageMultisample(a.RENDERBUFFER,Math.min(4,a.getParameter(a.MAX_SAMPLES)),a.RGBA8,ro,ro),a.bindFramebuffer(a.FRAMEBUFFER,M),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,g,0),a.bindFramebuffer(a.FRAMEBUFFER,x),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,w),a.viewport(0,0,ro,ro),[a.DEPTH_TEST,a.CULL_FACE,a.BLEND].forEach(z=>a.disable(z)),a.clearColor(.5,.5,.9,.07),a.clear(a.COLOR_BUFFER_BIT),a.useProgram(F),a.bindVertexArray(null),a.drawArraysInstanced(a.TRIANGLE_STRIP,0,12,hc*4),a.bindFramebuffer(a.READ_FRAMEBUFFER,x),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,M),a.blitFramebuffer(0,0,ro,ro,0,0,ro,ro,a.COLOR_BUFFER_BIT,a.NEAREST),a.bindFramebuffer(a.FRAMEBUFFER,null),a.deleteFramebuffer(x),a.deleteFramebuffer(M),a.deleteRenderbuffer(w),a.deleteProgram(F),a.generateMipmap(a.TEXTURE_2D);let C=a.getExtension("EXT_texture_filter_anisotropic");return C&&a.texParameterf(a.TEXTURE_2D,C.TEXTURE_MAX_ANISOTROPY_EXT,4),g}function h(){let[g,x]=[e[2]-e[0],e[3]-e[1]].map(z=>Math.round(z*vi));a.activeTexture(a.TEXTURE0+In);let M=xt(a,{width:g,height:x,internalFormat:a.RGB10_A2,format:a.RGBA,type:a.UNSIGNED_INT_2_10_10_10_REV}),w=Jt(a,M),{program:F,uniforms:C}=Wt(a,Dt(a,io,Ei(o)));return a.bindFramebuffer(a.FRAMEBUFFER,w),a.viewport(0,0,g,x),[a.DEPTH_TEST,a.CULL_FACE,a.BLEND].forEach(z=>a.disable(z)),a.useProgram(F),a.uniform4fv(C.uField,r),a.bindVertexArray(null),a.drawArrays(a.TRIANGLES,0,3),a.bindFramebuffer(a.FRAMEBUFFER,null),a.deleteFramebuffer(w),a.deleteProgram(F),M}let v=g=>{a.uniform3fv(g.uLeaf,i.leaf),a.uniform3fv(g.uYoung,i.young),a.uniform3fv(g.uStraw,i.straw),a.uniform4fv(g.uField,r),a.activeTexture(a.TEXTURE0+In),a.bindTexture(a.TEXTURE_2D,f.map)};function p(g,x){if(g.most!==x){let{data:F,pieces:C}=zi(g.list,x,e,s);a.bindBuffer(a.ARRAY_BUFFER,g.instances.buffer),a.bufferData(a.ARRAY_BUFFER,F,a.STATIC_DRAW),Object.assign(g,{most:x,pieces:C})}let M=0,w=0;for(let F=0;F<=g.pieces.length;F++){let C=g.pieces[F];C&&!t.sees(C.x,C.y,C.z,C.radius)||(w&&(!C||C.first-w>wi)&&(Ss(a,g.mesh,g.instances,M),vt(a,g.mesh,w-M),w=0),C&&(M=w?M:C.first,w=C.first+C.count))}}return{samplers:{uTurf:$a,uSward:In},dress(g){Object.entries({leaf:"#7d8f35",young:"#afbd52",straw:"#c8b47c"}).forEach(([x,M])=>{i[x]=no(M,[]).map((w,F)=>w*(g?[.36,.52,.62][F]:1))})},gpu(){let g=ki();f={tile:c(),map:h(),program:t.program({vertex:Ai(`${o}${n}`),fragment:Fi,samplers:{uGround:8,uSward:In}}).color,tufts:l.map(x=>{let M={buffer:Kt(a,a.ARRAY_BUFFER,x),stride:he*4,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16}]};return{list:x,instances:M,mesh:lt(a,g,M),most:0,pieces:[]}})}},bind(g){a.activeTexture(a.TEXTURE0+$a),a.bindTexture(a.TEXTURE_2D,f.tile),v(g)},draw(g){let{program:x,uniforms:M}=f.program,w=Math.min(1,Math.max(.3,t.renderHeight/700));a.useProgram(x),v(M),a.uniform1f(M.uWind,t.still?0:.5),a.uniform1f(M.uWide,1/Math.sqrt(w)),a.disable(a.CULL_FACE),f.tufts.slice(0,g==="reflection"?1:2).forEach(F=>p(F,Math.ceil(F.list.length/he*w))),a.enable(a.CULL_FACE)}}}function Ti(t){let o=new Uint16Array(16384).fill(32768),n=new Uint16Array(16384).fill(32768),e=5,s=4294967295,l=(t[1]<<24|t[2]<<16|t[3]<<8|t[4])>>>0;function a(r){let f=o[r]+n[r]>>>5||1,c=(s>>>12)*f,h=0;for(l<c?(s=c,o[r]+=65535-o[r]>>4,n[r]+=65535-n[r]>>7):(l-=c,s-=c,o[r]-=o[r]>>4,n[r]-=n[r]>>7,h=1);s<16777216;)s=s<<8>>>0,l=(l<<8|t[e++])>>>0;return h}function i(r){let f=0;for(let c=0;c<r;c++){s>>>=1;let h=l>=s?1:0;for(l-=h*s,f=f*2+h;s<16777216;)s=s<<8>>>0,l=(l<<8|t[e++])>>>0}return f}return{bit:a,raw:i,...Ci(a,i)}}function Ci(t,o){let n=(l,a,i=0)=>{let r=1;for(let f=a-1;f>=0;f--)r=r*2+t(l+r,i>>f&1);return r-(1<<a)};return{tree:n,number:(l,a=0)=>{let i=Math.abs(a),r=n(l,4,32-Math.clz32(i));if(r===0)return 0;let f=t(l+16,a<0?1:0),c=1;return r>1&&(c=2+t(l+16+r,i>>r-2&1),r>2&&(c=c*2**(r-2)+o(r-2,i&2**(r-2)-1))),f?-c:c},step:(l=0)=>{let a=new Float32Array([l]),i=new Uint32Array(a.buffer);return i[0]=o(32,i[0]),a[0]}}}var Si=0,Di=1,Ii=2,Li=3;var xc=0,Va=xc+400*8,gc=Va+32,Mc=gc+4,wc=Mc+2*258,vc=wc+2;function Ri(t,o,n,e,s){let l=new(n>65535?Uint32Array:Uint16Array)(e*3),a=new Int32Array(n*3),i=new Uint8Array(n),[r,f,c,h]=[0,1,2,3].map(()=>new Int32Array(s)),v=new Int32Array(n).fill(-1),p=0,g=0,x=0,M=0,w=(z,q,S,P)=>(r[g]=z,c[g]=q,f[g]=S,h[g]=P,v[z]=g,g++),F=(z,q,S)=>{l[x*3]=z,l[x*3+1]=q,l[x*3+2]=S,i[z]+=1,i[q]+=1,i[S]+=1,x+=1},C=(z,q,S)=>(a[p*3]=z,a[p*3+1]=q,a[p*3+2]=S,p++);for(let z=0;x<e;){let q=o&&o.begin(p),S=[];for(let A=0;A<3;A++){let E=A?S[A-1]:Math.max(0,p-1);S.push(t.bit(gc+A,o&&(q[A]===-1?1:0))?C(A?S[0]:E,E,A?S[0]:E):p-1-t.number(Va,o&&p-1-q[A]))}let[P,N,T]=S;for(F(P,N,T),w(P,g+2,g+1,T),w(N,g-1,g+1,P),w(T,g-1,g-2,N);z<g;z++)for(;r[z]>=0;){let A=f[z],E=c[z],[k,O]=[r[z],r[A]],_=A>z?r[f[A]]:-1,J=E>z?r[E]:-1,K=t.tree(xc+8*(M+5*(Math.min(9,i[k])+10*Math.min(7,i[O]))),3,o&&o.step(k,O,_,J,p));if(M=K,K===Si)break;if(K===Di){let L=C(k,O,h[z]);F(O,k,L),f[z]=c[A]=w(L,z,A,k),h[z]=O}else if(K===Ii){let L=f[A];F(O,k,r[L]),r[A]=-1,f[z]=L,c[L]=z,h[z]=O,L===E&&(r[z]=r[L]=-1)}else if(K===Li)F(O,k,r[E]),r[z]=-1,f[E]=A,c[A]=E,h[E]=k;else{let L=p-1-t.number(Va,o&&p-1-o.old),V=v[L];if(F(O,k,L),V>=0&&r[V]===L){let W=w(L,c[V],A,k);f[c[W]]=W,c[A]=W,f[z]=V,c[V]=z}else f[z]=c[A]=w(L,z,A,k);h[z]=O}}}return{indices:l,from:a,count:g}}function Bi(t,o){let n=new Float64Array(t.length);for(let e=0;e<o.length;e+=3){let s=o[e]*3,l=o[e+1]*3,a=o[e+2]*3,i=t[l]-t[s],r=t[l+1]-t[s+1],f=t[l+2]-t[s+2],c=t[a]-t[s],h=t[a+1]-t[s+1],v=t[a+2]-t[s+2],p=r*v-f*h,g=f*c-i*v,x=i*h-r*c;n[s]+=p,n[s+1]+=g,n[s+2]+=x,n[l]+=p,n[l+1]+=g,n[l+2]+=x,n[a]+=p,n[a+1]+=g,n[a+2]+=x}return n}var ja=255;var Pi=1,_i=2;function*Oi(t,o=null){let n=t.raw(20,o&&o.vertices),e=t.raw(20,o&&o.triangles),s=t.raw(21,o&&o.nodes),{indices:l,from:a,count:i}=Ri(t,o,n,e,s),r={indices:l},f=0;o&&o.wound(i),yield;let c=[],h=(M,w,F,C)=>{let z=t.step(o&&o.steps[M][F]),q=t.raw(1,o&&(o.roots.includes(M+F)?1:0)),S=t.raw(2,o&&o.way(M,F,a,z,c)),P=S===_i?c[F]:null,N=new Int32Array(n),T=vc+512*f,A=0;for(let E=0;E<n;E++){let k=a[E*3],O=a[E*3+1],_=a[E*3+2],J=S===Pi?N[k]+N[O]>>1:N[k]+N[O]-N[_]+(P?P[E]-P[k]-P[O]+P[_]:0),K=t.number(T+32*Math.min(15,A),o&&Math.round(o.value(M,E*w+F)/z)-J);N[E]=J+K,A=A+32-Math.clz32(Math.abs(K))+1>>1}for(let E=0;E<n;E++){let k=N[E]*z;C[E*w+F]=q?k*Math.abs(k):k}return f+=1,N};function*v(M,w,F=[]){let C=new Float32Array(n*w);for(let z=0;z<w;z++)F[z]=h(M,w,z,C),yield;return C}r.positions=yield*v("positions",3,c);let p=Bi(r.positions,l),g=vc+512*f;r.normals=new Float32Array(n*3),f+=2;let x=0;for(let M=0;M<n;M++){let[w,F,C]=[p[M*3],p[M*3+1],p[M*3+2]],z=Math.sqrt(w*w+F*F+C*C);z>0?(w/=z,F/=z,C/=z):F=1;let q=C>=0?1:-1,S=-1/(q+C),P=w*F*S,N=[1+q*w*w*S,q*P,-q*w],T=[P,q+F*F*S,-F],A=o&&o.lean(M,[w,F,C],N,T,ja),E=t.bit(wc,o&&(A[2]<0?1:0))?-1:1,k=t.number(g+32*Math.min(15,x),o&&A[0]),O=t.number(g+32*(16+Math.min(15,x)),o&&A[1]),[_,J]=[k/ja,O/ja],K=E*Math.sqrt(Math.max(0,1-_*_-J*J));x=x+32-Math.clz32(Math.abs(k)+Math.abs(O))>>1,r.normals[M*3]=_*N[0]+J*T[0]+K*w,r.normals[M*3+1]=_*N[1]+J*T[1]+K*F,r.normals[M*3+2]=_*N[2]+J*T[2]+K*C}yield,r.extra=new Float32Array(n*4);for(let M=0;M<2;M++)for(let w=0;w<n;w++){let F=[0,1].map(q=>r.extra[a[w*3+q]*4+M]),C=o&&o.value("extra",w*4+M),z=Mc+M*258;r.extra[w*4+M]=t.bit(z,o&&(C===F[0]?0:1))===0?F[0]:F[1]!==F[0]&&t.bit(z+1,o&&(C===F[1]?0:1))===0?F[1]:t.tree(z+2,8,C||0)}h("extra",4,2,r.extra),h("extra",4,3,r.extra),yield;for(let[M,w]of[["skin",4],["flow",3],["open",1],["dense",1]])r[M]=t.raw(1,o&&(o.steps[M]?1:0))?yield*v(M,w):null;return r}var qi=8;function*yc(t){let o=Ti(t.subarray(qi)),n=[];for(let e=o.raw(4);e>0;e--)n.push(yield*Oi(o));return n}var Ni=import.meta.url.replace(/gl\/(?:chunks\/)?[^/]*$/,"");async function bc(t){let o=await fetch(new URL(t,Ni));if(!o.ok)throw new Error(`${t}: ${o.status}`);return new Uint8Array(await o.arrayBuffer())}function*Le(t){return wa(yield*yc(t))}var Ui=()=>new Promise(t=>{let{port1:o,port2:n}=new MessageChannel;o.onmessage=()=>{o.close(),t()},n.postMessage(null)});async function Ec(t){let o=performance.now(),n=t.next();for(;!n.done;)performance.now()-o>6&&(await Ui(),o=performance.now()),n=t.next();return n.value}function Hi(t,o){let n=$o(t),e=Array.from({length:6},()=>{let r=n()*1.6-.8,f=n()*2*Math.PI,c=Math.sqrt(1-r*r);return{way:[Math.cos(f)*c,r,Math.sin(f)*c],at:.7+.28*n()}}),s=r=>{let[f,c,h]=r,v=1+.2*z0(f*1.1+t,c*1.1,h*1.1)+.1*z0(f*2.7,c*2.7+t,h*2.7)+.035*z0(f*6.5,c*6.5,h*6.5+t);return e.forEach(({way:p,at:g})=>{let x=Mt(r,p);if(x>.1){let M=g/x,w=Math.max(0,.14-Math.abs(v-M))/.14;v=Math.min(v,M)-w*w*.035}}),h0(r,v)},l=Jo(1,o,Math.round(o/1.5)),{positions:a,normals:i}=l;for(let r=0;r<a.length;r+=3){let f=C0([a[r],a[r+1],a[r+2]]),c=C0(wt(f,Math.abs(f[1])<.9?[0,1,0]:[1,0,0])),h=wt(f,c),v=(g,x)=>s(C0(f.map((M,w)=>M+g[w]*x))),p=g=>{let[x,M]=[v(g,.03),v(g,-.03)];return x.map((w,F)=>w-M[F])};a.set(s(f),r),i.set(C0(wt(p(c),p(h))),r)}return l}function*Gi({stones:t,cattails:o}){let n=[3,8,14,21,27,35],e=[];for(let[s,[l,a,i,r,f,c,h]]of t.entries())e.push([Hi(n[s%n.length],Math.max(12,Math.round(112*Math.sqrt(c)))),{at:[l,a,i],scale:[r,f,c],turn:[.25*Math.sin(h*3),h,.2*Math.cos(h*5)]},[0,0]]),yield;return o.forEach(([s,l,a,i,r,f])=>{let c=Math.sin(f)*r,h=Math.cos(f)*r,v=p=>[s+c*p*p,l+i*p,a+h*p*p];e.push([$t([v(0),v(.45),v(.8),v(1.12)],[.0034,.003,.0024,8e-4],6),{},[0,1]],[$t([v(.755),v(.765),v(.85),v(.94),v(.95)],[.004,.0082,.0088,.0082,.003],9),{},[0,2]]);for(let p=0;p<4;p++){let g=Lo(i*(.72+.13*((p*.37+r*40)%1)+.12*(p%2)),.0062,.3+.55*((p*.61+f)%1),-.3,0,8,2).sheet;e.push([g,{at:[s,l,a],turn:[0,f+1.7*p+.6,0]},[0,1]])}}),Xt(e)}function Wi({flowers:t}){let o=Lo(.0098,.0021,.25,.1,0,3,1).sheet,n=Lo(.0085,.0052,.5,.6,0,3,2).sheet,e=Jo(1,6,4),s=[];return t.forEach(([l,a,i,r,f],c)=>{let[h,v]=[Math.sin(c*2.1)*.012,Math.cos(c*2.1)*.012],p=[l+h,a+r,i+v],g=f?5:13;s.push([$t([[l,a,i],[l+h*.4,a+r*.6,i+v*.4],p],[.0013,.0011,9e-4],4),{},[0,1]]);for(let x=0;x<g;x++)s.push([f?n:o,{at:p,turn:[f?.75:1.32,x/g*2*Math.PI,0]},[0,f?4:3]]);s.push([e,{at:[p[0],p[1]+(f?.0015:6e-4),p[2]],scale:f?.0018:[.0034,.0019,.0034]},[0,4]])}),Xt(s)}var Ki=t=>`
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
`,Ln={*meshes(t){let o=yield*Gi(t);return yield,[o,Wi(t)]},create:(t,[o,n],e)=>[gt(t,o,{twoSided:!0,skin:Ki(e)}),gt(t,n,{twoSided:!0,reflected:!1})],dress(t,o){let n=e=>no(e,[]).map((s,l)=>s*(o?[.36,.52,.62][l]:1));t.material(0,{color:o?[.42,.52,.66]:[1,1,1],roughness:.88}),t.material(1,{color:n("#6f8038"),roughness:.55,translucency:.5}),t.material(2,{color:n("#49331f"),roughness:.95,sheen:.4,detail:[3,260,6e-4,0]}),t.material(3,{color:n("#f4f3ec"),roughness:.6,translucency:.5}),t.material(4,{color:n("#ffd400"),roughness:.4,translucency:.3})}};var Ya=96e3,Be=[0,.855,.68],Tc=(t,o,n)=>[Be[0]+t,Be[1]+o,Be[2]+n],Rn={outer:.0125,inner:.0165,upper:.0062,lower:.0068,rows:[[-2e-4,1e-4,10],[3e-4,6e-4,10],[.0016,9e-4,10],[.0016,9e-4,11],[.0028,8e-4,11],[.0046,3e-4,11],[.0075,-.0055,11]]},Ac={at:t=>Tc(.0387*t,.0012,-.0032),radius:.0115,axis:t=>[.2*t,.2,.9592],slant:.5},Fc=[[1,0,[0,.59,0]],[2,1,[0,.64,.22],.1],[3,2,[0,.82,.515],.05],[4,3,Tc(0,-.05,-.045),.01],[5,1,[.085,.54,.2],.07],[6,5,[.08,.15,.235],.03],[7,1,[-.085,.54,.2],.07],[8,7,[-.08,.15,.235],.03],[9,1,[.08,.59,-.2],.08],[10,9,[.093,.415,-.135],.05],[13,10,[.085,.235,-.32],.03],[11,1,[-.08,.59,-.2],.08],[12,11,[-.093,.415,-.135],.05],[14,12,[-.085,.235,-.32],.03],[15,1,[0,.67,-.29],.04]];var Zt=(t,o)=>[t[0]*o,t[1]*o,t[2]*o],kc=(t,o,n)=>[0,1,2].map(e=>t[e]**(1-n)*o[e]**n),Re=t=>no(t,[]),Ji="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_",$i=["BxrfecBEAvgfdDEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DSROonnBSROonnBLKHmmlBPNLfeeFxwvffeExwvffeEKIFggeDAyvgfeAvutddcBvutddcBzzxeeeBzzxeeeB","BxrfecBBxrfecBEAvgfdDEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DSROonnBSROonnBLKHmmlBPNLfeeFuts888Clkk555BGEBbaaGsrp998Eoooa99CzzxeeeBzzxeeeBzzxeeeB","rmiecaBBxrfecBBxrfecBEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DNLI666ISQMkkjEEDBddcEFEDggfCtts887Eqqp665DAyxaa9Dusr988Ctsr777EzzxeeeBzzxeeeBzzxeeeB","rmiecaBrmiecaBBxrfecBBxrfecBEAvgfdDEAvgfdDDAwdcbCywtbaaBxvt998Cyxv998CFEAcbaDJIEfedDFECccbBEDB888EDCB999BIHF888CEDB888Auts555DPNL777DHGEddcEHGEfeeDrrr888Donn888Bxwu999FGDAhgfDyxvddcByxvddcByxvddcBzzxeeeB","zvqigeGrmiecaBrmiecaBBxrfecBBxrfecBICvigdzHCvigdCyuqdbaBvtqa98AyvsdcbBHEAfedCGFCcbbDzywaaaCCBzaaaDFECbbbEFECbbbFDCBaaaCAzyaaaCuutaaaCCAxcbbDIGDffeEvvu888Cxxw999Czyw887FJFAigfDvspcbazvspcbazAxsfdbCAxsfdbC","zvqigeGzvqigeGrmiecaBrmiecaBExrkheCxsmhebBAvqgebyEztgecCBxrhfcDEzugecBJEzdcaEGCxedbDEAwddbEHDzgfeDJFBgfdDIFAdcbEDAwaa9FDCAbbaCEDBkkjDJGCihgBIFAfedDywuaa9CCyvaa9EFAxcbaFBxucbaEBxtgfcCAxsfdbCAxsfdbCAxsfdbC","zvqigeGzvqigeGzvqigeGsnifc9CExpmidBAunjgdAwrmhebBEyrgdbBDxqlheBLEwqnjBGCwljgDFAuedbEKFAljgDRLEnliDTNGigeCMHBfdbEGCydcbEHFAfecGMKFmljFMIEhgeCIEzljhCJFCdcbEHBugecEMExhfcEJCvgebDKGAfdcGPJDljhCPJDljhCHAtolhD","CysolhBCysolhBCysolhBysmheaxwqjjfbzBunkgcCwsmfc9Dwsndb8zDwogeaGIBtplgyNHArnkDLExnkgDOIApmjBQKCjheCQKDkigEPIBhfdENHzjheDKGzkifFQMFnljHMHBljhCOJDpnlCNHBmkhCMDuokgCQEvnjfCPGwifcFKFzecaDTMEmkhEIDwmjgBHAtolhD","HCwlkiCHCwlkiCHCwlkiCGzqokfyBumjfbBCumifbCysleb8Dwrlec9BCwofdaDKDusoiCRNFxuqDRMFqnkDVNEpnjDUMDqokDYPFpmjGUMDsolBUMDnliGWOFomjETNEqokFMGzmkhDNHzqnkCMFxkhdENBrlhcFUGtsngDTIvlieEEysdb9DSJBqnkEUMCsokBMExmjgE","CBAponyNJDpnkGNJDpnkGJBrtohCIyookezDvneb8Fwqjeb8Btpkca7Dxsma86EPHzuqkzSOGvtoGTOHyvrDVOGspmCYOEwsnCTKBxtnCULBuqlCWNDpmjEYQGurmDWPGwtoFSKAtqlCSJzuqlDRHytoiDTFstngBXItpkeDZKxkhcINDsifcESLDsokGWOEwsnDXPFurmE","CBAponyCBAponyOKDwvsELDuyriBJzoqlfzEwngd8EDvmieaCztnca7Evqlca7CTLCmjfIUPHzwqEXQIEAvBWPGBxtEWNExtoDULAvrmCVLBvrmEUKAtpkC-RHvrmIYRIBwrDRIzwsmATIyxsmDQDrxqiARFsnjeEVHtmidD_NvlhcE_LwqlfFXPGCxrGXOEsplGZQHCytE","xvrrpnxxvrrpnxLHBqolEMFwAvnBMCrtohCIzplhcCBulfc8EFxpeb8Exqjfc8ETLClhcEUOGzwrBTMFyuqCVOHyuoBWPGAxrHVMDCxsCTJztpkEWOFCysEXQHDzuGUNEDysBNGyzupDSKAAtlAOCopkdGNDshfbFWKzeb9F_PAfdaG_SDtpiF_UHJDwBZQHzvqEZSKAxsG","AxstqmBAxstqmBCztljgyMGzzvpDNFvwrkzKBqpkfCBtlieaCxqhhe9CzsijfaCPJzmicFTNFyvrGLEwsoiAQJByunAWPIJFzAUOFFBvAVMDzunCWQHGAuzTOGFCxFRLDGBvCZTMCytAXPFxrkCQDpnicELExmjgEVLAkheD_PDqmiE_VIEAuC_TJIDxDZSKLHACZSKAxsG","CzunlhFCzunlhFvrmmjfAMHArojEQJAyunCKBrnkeCAtkc97ICulgc8FGyomicBPIxlieGXRJCytEJDxwsmCQJCDysATOGJFzBUOGHDxBTMEGBuATNFIEyCUQJJFyGUPINJCCZUNNICA-PGztlCRFsplfELDuplgE_UIrojD_WJwsnFUNEwrmE_TJIDxDZSKLHACZSKLHAC","DAuomiCDAuomiCytnlieAIExnkfwSMDxupEQJykgbEDvnb86HHzojfaGMFulieHRKzmjfJVRKvsoGHButpkAPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHETQLOLFvZWPSPJAZSJDyrCOFtpkfDRFtojeD_WKFzrGYQGkgdvKzorlfAKzorlfAZSKLHACZSKLHAC","GEAyvrECzumkgzxrlmjeDytmnjfxTMCxtoGNEulhdGFyofd9GOIzkhdGSLCkieISOGAytFOKFxupEHButpkAPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHETQLOLFvZWOUNEJ_RFFAtyUKzrmgG_OytngD_UHsniBNCspkfyKzorlfAKzorlfAKzorlfAZSKLHAC","HFBuspDEztkifBAuolieCCxqokfqPJAurlFIBslieHEyrdb8DOJBkieJSQMzxsFPNIAyvCOKFxupEOKFxupEPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHE_UKSJAF_UKSJAF-QFFzsAVKzztmF_TEtoiFTKynjdwRHxtmgxRHxtmgxRHxtmgxKzorlfAKzorlfA","DzvspmDEysljfAAunnjfAKFyqniwNIBsqlDLGznkhENLEmkgHQPKwvsGSQMzxsFPNIAyvCPNIAyvCOKFxupEOKFxupESQKLIECRPKMJEDSQKLICzVTMSNHD-ULUOHD-ULUOHD-ULUOHD-RIFztCYNAxsnE_UIzunDXLxnjdxULDrleDULDrleDULDrleDULDrleDULDrleD","HBvurmABwpnkfBxtnpkfuNJDrnkENIAqojGRPKywsBRPLqpnIQPKwvsGQPKwvsGPNIAyvCPNIAyvCPNIAyvCOKFxupESQKLIECRPKMJEDSQKLICz-UMOKED-UMOKED-UMOKED-UMOKED_TIBxrB_THyupC-ULEAuE_QDqlfxYSJsngCYSJsngCYSJsngCYSJsngCYSJsngC","HBvurmAwrmhfeBPNLnkgANHznlhCUPGpnjFTRNvuqGRPLqpnIRPLqpnIQPKwvsGQPKwvsGPNIAyvCPNIAyvCPNIAyvCSQKLIECRPKMJEDYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFHZTJJDwv_UIMGyw_WNEAvEXSJplhF_WMCwpF_WMCwpF_WMCwpF_WMCwpF_WMCwpF","wrmhfeBwrmhfeBPNLnkgAHBstpjBPNGwupETRNvuqGTRNvuqGRPLqpnIRPLqpnIQPKwvsGPNIAyvCPNIAyvCPNIAyvCPNIAyvCYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFH-QFNGzs_SHNGyt-WOvutD_UKAxty_WLMHBD_WLMHBD_WLMHBD_WLMHBD_WLMHBD"],ji=["tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeusomigewsomigew","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCCBAba9wJIGeeeuJIGeeeuJIGeeeuJIGeeeusomigewsomigewsomigewsomigew","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCCBAba9wCBAba9wVTQpppFVTQpppFsomigewsomigewsomigewsomigewsomigew","uutaaaDwvucbbCCBzbbaEEDChgfCEDBhhgDMKIjjiExwvca9AKJHa87zIHFjhgAYVRgecwsomigewsomigewsomigewsomigewsomigewsomigew","pppbbbDuut888GGFEdddCAAzdddDAzyggfAJIGjiiCDCB987FIHEba9ADByfeeBNMJdbaBpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbz","srr999FvutaaaFBAz888EEDCgggBJIGeeeEKJHjjjBIHFccbDIHF988CCAycbbDIGEfdcCpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbz","ttscccAAzyeeeCFECdddBONKeeeDFEDhhhAONLlllyOMKjjiCHGEfedCAzycccEwutihgAwutihgAwutihgApnkfdbzpnkfdbzeee655Eeee655E","qqqdddCBAzcccCHGFcccDMLJcccDNLJgggCLJHgggCKJHiiiDPOMlllDQOMgggBtsrfeeAtsrfeeAqpocbbzqpocbbzeee655Eeee655Eeee655E","rqqbbbDCBAcccDKJHgggCTRPeeeDNMKgggCKJHiihBEDCjjjEJIGjjjCPOLlllCGFDjiiFqpocbbzqpocbbzeee655Eeee655Eeee655Eeee655E","tssccczCCAfffCRQNiiiDVTQiiiETRPeeeEONKfffADCBhhhzJIGjjjCONKlllBIHFlllABAzbaaBeee655Eeee655Eeee655Eeee655Eeee655E","rrqccbCHGEffeCUSPpppEZWSoooDTROiiiDFFDdddCDCBcccDDCBgggAEECjjjDHGFhhhBGFDllkCxwv888Dxwv888Dxwv888DBAzlllzBAzlllz","zyxeeexSQOhhgGVTPxwvyVTQssrDRQNoonBFEDhhhFwwvdddAFEDgggyEDCfffCxwvdddCzzygggCCBAiiiGCBAiiiGBAzlllzBAzlllzBAzlllz","FECddcCTPLjigFWTPtsrGWUQvvuCQNKponDLJFponDHGEjjiBBAzggfACBAfffyyyxfffByxwdddEDCAiiixBAzlllzBAzlllzBAzlllzBAzlllz","FECfeeBPLHhgfFPKGrqoBWUQvvuCQNKponDLJFponDJGEjihAAzyhggzxwvdddByxweeeBwwveeeABAzcccCBBzeeeEBBzeeeEBBzeeeEAAyiiiJ","uts777EGCzjhgCLFCljhELFCljhENLJtrrAVTOponMVTOponMJHEiihxuutcccDyxweeeAssr888ArrqbbbAvvueeeyvvueeeyAAyiiiJAAyiiiJ","wtsaa9GKDzmjiyBwtigeyDAyihgGNLJtrrAWUQEDBDXUQxwuDVSMqpoFNKFcbbCxwvaa9EqqobbbDppoaaaBqppeeezxwveeeCAAyiiiJAAyiiiJ","GCyljiCTKEspmDXLDqnjDNGBtplCSQMzxvARQMqpoESQMnnlEYVOFEABWTMpooLMJCeeeDFBxbbbDywudddCuttcccDyyxdddEzzxdddIzzxdddI","HByoljCTKDzurAYLExrnFOFxvplBVQLwurBVTQrqpEVTOvusF-XQSQMB-XQSQNJVTPqqpFJIGddcACCAhhhvuttcccDyyxdddEzzxdddIzzxdddI","FAwuqoBUKEytqB_NGHzuDWJzDvpB_XQHCyE_ZTTROF-ZTNLIK_XRWTOD-XPUSLCWUNFFBzUSMyyvDMKHttrIDCAhhhxDCAhhhxzzxdddIzzxdddI","TROzusBVTQGCzD-VRMGDy-RILEyz_YTKFAC-ZVUSPzZZW-XTB_ZTUQMF-XOQOHyYVMFEzFZWOCByDQPJkkjHzzxcccFzzxcccFzzxcccFzzxcccF","TROzusBVTQGCzD_ZTRPNE-XTMJDBZWSECzB_YTFECzZWSJHFFYUQDAvD_VLLGzEZWLPNGAZWNLKFFXVOnnlKSRNoomFSRNoomFSRNoomFSRNoomF","TROzusB_YTVTQw_YTVTQw_YTIHFEXURtssHXVRjjjJVSNzxwEYQGJExy_TIJExC_VMWQJv_XMOLFAXVOponGNLJrqqwNLJrqqwNLJrqqwNLJrqqw","_YTNMKz_YTNMKz_YTNMKz--UHGEDWUQkjjDJHEhhhEMFxnlizYPEyupC_SHNHBG_TKWPHD_VMKIDDXVPAzxFNLJrqqwNLJrqqwNLJrqqwNLJrqqw","ZZYEDCDZZYEDCDZZYEDCD_ZTGFECWUQkjjDXNDyvqE_PDDxrDTLAFzsDXOFCxtFYRKKGCxWTMtsqETRNyxvHTRNyxvHTRNyxvHNLJrqqwNLJrqqw","ZZYEDCDZZYEDCDZZYEDCD_ZTGFEC_QCOGxD_QCOGxD_QDJDvBZPDICuz_RGJExz-UMMIDEWTMwwtFPOKBAyBPOKBAyBPOKBAyBPOKBAyBPOKBAyB","ZZYEDCDZZYEDCDZZYEDCDUKywsmCUKywsmC_QDqpoM_QDNHxA_RFHCxD_UJQKDyZTKLHCyWTLBAxGPOKBAyBPOKBAyBPOKBAyBPOKBAyBPOKBAyB","_WMFAxt_WMFAxtYMzOFvBYMzOFvBYMzOFvBYQHvsqG_QELEwz_SHEBvE_VJIEzAZWMROHD-XNzywE-XNzywE-XNzywEPOKBAyBPOKBAyBPOKBAyB","_YTpppI_WMFAxt_WMFAxtVKzCxrCVKzCxrC-PEvsoB_SFKDwA_UJAxtH_VLAxtHZWOQOJz_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFyPOKBAyB","_YTpppI_WMFAxt_WMFAxtXOFtroBTKAqolJ-PDpnkH_SGIDvF_VKQMFAZVMAyvGXVOzywD_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFy","_YTpppIYVStrpG_VQtqoEYOEpmkI-ODvroD-PEtqnD_TJMGAz_WMByvGZUNutrKQOMjiiDQOMjiiDQOMjiiD_YOKJFy_YOKJFy_YOKJFy_YOKJFy","XOHxuqE_RHzvqB-QGpljH_RGvsoF_PEwsoz-QFAxrC_RIEzuC_WLjihFSPLqqoAMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz_YOKJFy_YOKJFy","ZQFytnF_SIytoFXOFuqmC_SGBwrD_QGAvqy_RIAwsCZSIBxtzUQIihfDCAynnmCMLIfffzMLIfffzMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz","-THDztA-SIxsnFYPGxtpD_ULspmI-SICytCZRIusoFWRJutqCKIEjjiAIHFllkJIHFllkJIHFllkJMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz","_UIEAvA_TIFAwz_SIEAvC_VMyuqI_ULIEACXQJqnlCKHDrqoyIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJMLIfffzMLIfffzMLIfffz","_UKFBwA_SJFBxA_VLEBwB_XOJFAC_VOCywETLFolhwKHDrqoyIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJMLIfffz","_WKIEzA_VLEBxF_VLEBwB_XOJFAC_VOCywETLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJ","_WKIEzA_VLEBxF_VLEBxF_XOJFAC_VOCywETLFolhwTLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJ","_WKIEzA_VLEBxF_VLEBxF_VLEBxF_VOCywETLFolhwTLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJ"];function Cc(t){let o=t.length,n=t[0].length/7,e=t.flatMap(s=>Array.from({length:n},(l,a)=>Array.from({length:7},(i,r)=>{let f=Ji.indexOf(s[a*7+r])/63;return r<6?2.4*f**2.2:f})));return(s,l)=>{let a=Math.min(n-1.001,Math.max(0,s-.5)),i=Math.min(o-1.001,Math.max(0,l-.5)),r=Math.floor(a),f=Math.floor(i),c=h=>{let v=(p,g)=>e[(f+g)*n+r+p][h];return(v(0,0)*(r+1-a)+v(1,0)*(a-r))*(f+1-i)+(v(0,1)*(r+1-a)+v(1,1)*(a-r))*(i-f)};return[[c(0),c(1),c(2)],[c(3),c(4),c(5)],c(6)]}}var Vi=Cc($i),Yi=Cc(ji),Pn=.00115,zc=[Math.sin(.4),Math.cos(.4)],_n=[Math.cos(.36),Math.sin(.36)],Xi=(t,o,n)=>Vi((640+(n*zc[1]-t*zc[0]-.1566)/Pn-150)/24,(262+(.775-o)/Pn-240)/24),Qi=(t,o,n)=>Yi(t/Pn/8,(248.5-(o*_n[0]-n*_n[1])/Pn-112)/8),On=[1.2,.95,.6],Zi=[.31,.205,.14],Bn=[1.9,1.82,1.7];function t2(t,o,n,e,s,l){let a=s>=5&&s<=14,i=s===15,r=a?D(0,-.7,e[0]*l):0,f=Lt((o-.43)/.3),c=.054-.01*D(.55,.9,f),h=.0016,v=.15,p=.04,g=2.4,x=.62,M=.46,w=.35,F=!1,C=o0(o0([0,-1,-.15],[0,-.85,-.52],D(.05,.35,f)),[0,-.5,-.86],D(.6,.95,f));if(i)C=[0,-1,-.08],c=.064,v=.26,g=2.4;else if(a){let N=s<=8,T=D(N?.28:.26,.48,o);C=[0,-1,N?-.15-.25*T:-.1-.75*T],c=.018+.03*T,h=.0011+.001*T,v=.13+.03*T,p=0,g=5.4-2.8*T,x=.24+.38*T,F=T<.45+.4*z0(t*40,o*40,n*40),M=.86-.32*T,w=.9-.55*T;let A=D(-.2,-.75,e[2])*D(.1,.2,o);c+=.014*A,v+=.09*A}else{let N=D(-.3,-.8,e[1]);if(C=o0(C,[.1*l,-.6,-.7],N),p+=.35*N,c+=.012*N,g+=.9*D(.55,.9,f),s===2||n>.27){let T=D(.2,.75,e[2]);C=o0(o0([0,-.72,-.7],[0,-.1,-1],D(.3,.9,e[1])),[.12*l,-1,0],T),c=.052+.02*T,h=.0017,v=.17,p=.06,g=2.5}}let[z,q,S]=Xi(t,o+C[1]*c*.6,n+C[2]*c*.6);if(a){let N=D(.2,.06,o),T=D(.055,.03,o)*D(.0045,.001,Math.min(...[-.021,0,.021].map(A=>Math.abs(t-(s<=8?.08:.083)-A))))*D(-.1,.5,e[2]);z=o0(z,[.98,.76,.5],.45*N),q=o0(o0(q,[.42,.3,.18],.45*N),[.05,.035,.025],T),z=o0(z,[.16,.12,.08],T),S-=.12}let P=Math.max(r,i||a?0:D(-.4,-.9,e[1]));return{density:g,under:a?.2:.38,length:c,width:h,lift:v,hang:p,clump:x,flow:C,light:o0(z,On,P*.75),dark:o0(q,Zt(On,.5),P*.7),mean:S,deep:M,calm:w,plain:F,stray:.3}}function o2(t,o,n,e,s,l,a,i){let r=D(.005,-.08,n),f=D(.035,.06,t)*D(.035,.005,o)*D(.035,-.01,n),c=Math.max(r*D(.05,.085,t)*D(.05,-.005,o),D(-.082,-.12,o)*D(.045,-.03,n)),h=D(.04,.06,o)*D(-.03,-.07,n),[v,p]=[t-.0855,o-.047],g=v*.314+p*.95,x=(v*.95-p*.314)/(.004+.026*Math.max(0,1-g/.075)),M=t>.052&&o>.03&&n<-.05?D(-.008,.006,g)*D(-1.25,-.95,x):0,w=[t*l,o+.035,(n-.07)*1.15],F=Math.hypot(...w)||1,C=o0(o0(w.map(f0=>f0/F),[.8*l,-.55,-.35],f),[.5*l,-.9,-.25],c),[z,q]=[t-.0387,o-.0012],[S,P]=[z*.878+q*.479,q*.878-z*.479],N=S<0?Rn.inner:Rn.outer,T=(P>0?Rn.upper:Rn.lower)*(1-Math.min(1,Math.abs(S)/N)**Ee),A=n>-.03&&t>.015?Math.hypot(Math.max(0,Math.abs(P)-T),Math.max(0,Math.abs(S)-N)):1;C=o0(C,P>0?[.45*l,1,-.4]:[.75*l,-.7,-.3],D(.011,.002,A)*D(-.017,-.006,S));let E=Math.hypot(t/.0245,(o+.0345)/.0215,(n-.114)/.021),k=s===4?o>-.085&&e[1]>-.5:e[1]<-.8&&o<-.07&&n>-.02&&t<.036||Math.abs(o+.0725)<.0045&&t>.03&&t<.0465&&n<.03&&n>-.01,O=A<(a?.0013:.0042)||E<1||(i?e[0]*l<.35-.9*Math.max(0,-e[1])||n>.05&&e[1]>-.25:k),_=.0095+.007*r+.006*f+.028*c+.009*h,J=7e-4+2e-4*r+4e-4*c,K=.12+.03*c+.1*h,L=15-3*r-5.5*c,V=.3+.2*r+.12*c,W=.7-.12*r;n>.03&&(_=.0065,J=7e-4,K=.09,L=17,V=.15,W=.85),_*=.45+.55*D(0,.014,A);let[r0,R,H]=Qi(t+C[0]*l*_*.6,o+C[1]*_*.6,n),$=D(-.12,-.15,o*_n[0]-n*_n[1]),Z=s===4?D(.03,.055,n):0;r0=o0(o0(r0,On,$),Bn,Z),R=o0(o0(R,Zt(On,.42),$),Zt(Bn,.5),Z),H+=(.62-H)*$-.07*D(.03,.06,o);let m0=D(.008,.02,o)*D(.066,.05,o)*D(.07,.05,t),i0=Math.exp(-(((t-.021)/.0095)**2)-((o+.028)/.016)**2)*D(-.02,.01,n);if(r0=o0(Zt(r0,1-.3*m0),[.72,.47,.24],.5*i0),R=o0(Zt(R,1-.25*m0),[.3,.16,.07],.5*i0),M){let f0=D(.3,.7,x)*D(.052,.034,g),n0=D(.02,.06,g),A0=D(-.45,-.95,x)*D(.04,.01,g),P0=o0(o0(Zi,[.17,.135,.112],n0),[.03,.02,.014],.8*A0);C=o0(C,o0([.3*l,1,-.1],[.95*l,.4,.2],f0),M),_=.0115+.0155*f0,J=8e-4+2e-4*f0,K=.12+.14*f0,L=13,V=.35,r0=o0(r0,o0(P0,Bn,f0),M),R=o0(R,o0(Zt(P0,.34),Zt(Bn,.4),f0),M),H+=(.55+.15*f0-H)*M}let d0=a?Math.max(D(.0036,.002,A),.9*D(.005,.002,A)*D(-.009,-.013,S)):D(.0012,4e-4,A);if(i){let f0=s===4?D(-.083,-.092,o):0;_=.0075,J=7e-4,K=.16,L=9,V=.35,C=n>.055?[.35*l,-1,.1]:[.55*l,-.75,-.6],r0=o0([.075,.088,.115],[.5,.5,.5],f0),R=o0([.02,.02,.022],[.09,.095,.11],f0),H=.45}else if(s===4&&n>.02){let f0=D(-.094,-.086,o)*Z;r0=o0(r0,[.26,.28,.32],.8*f0),R=o0(R,[.05,.055,.065],.8*f0)}return{density:O?0:L,under:.3,length:_,width:J,lift:K,hang:.06*c,clump:V,flow:C,light:o0(r0,[.03,.028,.027],d0),dark:o0(R,[.012,.012,.012],d0),mean:H,deep:W,stray:.12+.14*c}}function e2([t,o,n],e,s,l){if(l!==0&&l!==11&&!(l===10&&s===4))return null;let a=t<0?-1:1,i=s===3||s===4,r=i?o2(Math.abs(t),o-Be[1],n-Be[2],e,s,a,l===11,l===10):t2(Math.abs(t),o,n,e,s,a),f=z0(t*16+3,o*16,n*10),c=(.5*z0(t*13+7,o*13,n*13)+.35*z0(t*34,o*34+5,n*34))*D(.012,.045,r.length);r.flow=Ut(r.flow,e),r.flow=Ut(r.flow.map((g,x)=>g+c*(e[(x+1)%3]*r.flow[(x+2)%3]-e[(x+2)%3]*r.flow[(x+1)%3])),e),r.lift*=1+.4*f,r.light=r.light.map(g=>Math.max(g,.001)),r.dark=r.dark.map(g=>Math.max(g,.001));let h=(3.05/(2.8+2.05*e[1]+.55*e[1]*e[1]))**.75;r.light=Zt(r.light,1.08*h*(1+.08*f));let v=D(.7,2.2,Math.log(r.light[1]/r.dark[1]));r.dark=kc(Zt(r.dark,(.92-.42*v-.2*D(.3,.9,e[1]))*h),Zt(r.light,.75),.6*D(.03,.016,r.length)*(i?.15+.7*D(.5,1.3,r.light[1]):r.calm));let p=Zt(kc(r.dark,r.light,r.mean),.6+.35*D(.03,.016,r.length));return r.skin=[...p,Math.log(r.light[1]/r.dark[1])],r}var n2=`${wn}${se}${re(Ac.axis(1),Ac.slant,.74,.64)}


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
`;var co={skeleton:Fc,feet:{fore:{sole:[.255,.36],under:-.075,flat:.8,push:.5,fold:1.1},hind:{sole:[-.29,-.18],under:.02,flat:.8,push:.6,fold:.75}},neck:2,head:3,jaw:4,tail:15,coat:(t,o=Ya)=>oe(t,e2,o,5,Ya*No),create(t,o,n){let e=ee(t,n,Ya),s=gt(t,o,{skin:n2,coat:!0,hair:e});return s.skeleton(Fc),s.hair=e,s},dress(t,o){let n=o?.85:1;t.hair.dim(n),t.material(0,{color:[n,n,n],roughness:1}),t.material(2,{color:[.011,.015,.021],roughness:.7,metalness:.75}),t.material(10,{color:Re("#0f0c0c"),roughness:.75,metalness:.5}),t.material(11,{color:[n,n,n],roughness:1}),t.material(3,{color:Re("#b8ac99"),roughness:.6,glow:o?.15:0}),t.material(6,{color:Re("#1c1a18"),roughness:.35}),t.material(7,{color:Re("#2a1013"),roughness:.9}),t.material(8,{color:Re("#c06a80"),roughness:.9}),t.material(9,{color:[1.6*n,1.52*n,1.36*n],roughness:.5})}};var Y=1/2.24,F0=-.1,Ot=1.45,Jc=.42,a2=0,Sc=.24,bt=-5.4,lo=5.4,D0=-5.2,tt=4.4,S0=240,yt=230,qn=[8,23],s2=1.3,$c=3.4,Tt=Ot+.22,zo=128,To=384,Dc=256,Ic=768,Lc=1/60,Qn=8,me=.3,Nn=.06,K0=.78,Vn=u0.length*Y,Pe=Ot-Vn-.02,r2=u0.floor*Y,B0={f:[2.05,.05],w:[1.86,-.42],g:[1.9,1.16],c:[2.12,.42]},Ko=Ot+.1,ue=[Ot+.2,K0],c2={w:.035,g:-.02},l2={w:{out:[B0.w,[1.79,-.1],[1.78,.35],ue],home:[ue,[1.82,.5],[1.92,0],B0.w]},g:{out:[B0.g,ue],home:[ue,[1.82,.92],B0.g]}},po={w:la(co.skeleton,co.feet),g:la(zt.skeleton,zt.feet)},Ho={f:Y,w:Y,g:Y,c:.42/.36*Y},ss={f:1.87*Y,w:.98*Y,g:.98*Y,c:.4*Y},i2={f:"farmer",w:"wolf",g:"goat",c:"cabbage"},Rc={w:.64,g:.5},Un={w:.66,g:.64},Bc=1.25,f2=.65,h2=.5,Hn=1.3,jc=2.8,Xa=3*Math.PI/jc,Pc=1.2,_c=1.1,Oc=.25,u2={hop:.17,row:.26},m2=2,ko={every:1.22,after:{f:.02,w:.16,g:.4},lasts:2.7},d2=.5,p2=1.5,v2=2,qc=.55,_e=.92,Nc=.918,Oe=.09,Yn=.43,Xn=.4,Qa=[_e,Oe,Yn,Xn],x2=[[8,9,12],[10,11,13]].map(t=>({bones:t,joints:t.map(o=>so.skeleton.find(([n])=>n===o)[2])})),g2=E0.high+.1,Gn=[.32,.66],Za=[so.skeleton[0][2],so.skeleton[1][2],so.arm.shoulder],Uc=.07,ts=.41*Y,Wn={at:[.18,.066,.02],fingers:[-.16,-.24,.95],out:[.8,-.6,0],elbow:[1,-1,-.4]},M2={at:[.089,1.632,.004],fingers:[-.08,.62,-.78],out:[1,0,.1],elbow:[.65,-.4,.8]},Hc={at:u0.length*.973,high:u0.sheer+u0.rise+.022},w2=[E0.seat,-E0.seat].map(t=>({x:t*Y,wide:.11,high:E0.high})),Kn={y:u0.floor+E0.high+.028,z:[.25,.306]},vo=.3,Jn={middle:.13,wide:.49},Gc={clear:.13,dip:.145},$n={catch:[.3,-1,-.25],finish:[1,-.6,-.6],lift:[1,-.4,-.3]},Go=2*Math.PI,y2=9500,b2=480,os=900,es=30,E2=.8,Wc=[[-.95,-1.15,.13,.4,0],[-.62,-.92,.1,2.1,1],[-1.05,-.62,.085,4,0],[.82,-1.62,.12,1.2,0],[1.02,-1.3,.09,5.1,1],[.6,-1.95,.08,3.3,0],[-.4,-2.2,.1,.9,1],[-.85,-2.5,.08,2.6,0]];function rs(t){let o=t;return()=>(o=o*16807%2147483647,(o-1)/2147483646)}var cs=(t,o,n)=>{let e=Math.min(1,Math.max(0,(n-t)/(o-t)));return e*e*(3-2*e)};function jn(t,o){let n=Math.imul(t,374761393)+Math.imul(o,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function Wo(t,o){let n=Math.floor(t),e=Math.floor(o),s=t-n,l=o-e,a=s*s*(3-2*s),i=l*l*(3-2*l),r=jn(n,e),f=jn(n+1,e),c=jn(n,e+1),h=jn(n+1,e+1);return r+(f-r)*a+(c-r)*i+(r-f-c+h)*a*i}var qe=t=>.09*Math.sin(.62*t-.48)+.035*Math.sin(1.7*t+1.1);function Pt(t,o){let n=Math.abs(t-qe(o)),e=Math.max(0,1-(n/Ot)**2),s=cs(Ot,Ot+Sc,n),l=.026*(Wo(t*3.1,o*3.1)-.5)+.012*(Wo(t*9.3+4,o*9.3)-.5),a=.04*(Wo(t*.9+7,o*.9)-.5)+.014*(Wo(t*3.7,o*3.7+3)-.5),i=.07*cs(Ot+Sc,Ot+2.6,n);return F0-Jc*e**1.15+l*e+(a2-F0)*s+(a+i)*s}var xo=new Float32Array((S0+1)*(yt+1));for(let t=0;t<=yt;t++)for(let o=0;o<=S0;o++)xo[t*(S0+1)+o]=Pt(bt+(lo-bt)*o/S0,D0+(tt-D0)*t/yt);function _t(t,o){let n=Math.min(S0-1e-4,Math.max(0,(t-bt)/(lo-bt)*S0)),e=Math.min(yt-1e-4,Math.max(0,(o-D0)/(tt-D0)*yt)),s=Math.floor(n),l=Math.floor(e),a=n-s,i=e-l,r=l*(S0+1)+s;return(xo[r]*(1-a)+xo[r+1]*a)*(1-i)+(xo[r+S0+1]*(1-a)+xo[r+S0+2]*a)*i}function*A2(){let t=new Float32Array((S0+1)*(yt+1)*3),o=new Float32Array((S0+1)*(yt+1)*3),n=new Uint16Array(S0*yt*6),e=(lo-bt)/S0,s=(tt-D0)/yt,l=(r,f)=>xo[Math.min(yt,Math.max(0,f))*(S0+1)+Math.min(S0,Math.max(0,r))];for(let r=0;r<=yt;r++)for(let f=0;f<=S0;f++){let c=r*(S0+1)+f,h=-(l(f+1,r)-l(f-1,r))/(2*e),v=-(l(f,r+1)-l(f,r-1))/(2*s),p=Math.hypot(h,1,v);t[c*3]=bt+e*f,t[c*3+1]=xo[c],t[c*3+2]=D0+s*r,o[c*3]=h/p,o[c*3+1]=1/p,o[c*3+2]=v/p}let a=[],i=0;for(let r=0;r<yt;r+=qn[1]){for(let f=0;f<S0;f+=qn[0]){let c=i;for(let h=r;h<r+qn[1];h++)for(let v=f;v<f+qn[0];v++){let p=h*(S0+1)+v;n.set([p,p+S0+1,p+1,p+1,p+S0+1,p+S0+2],i),i+=6}a.push(F2(t,n.subarray(c,i),c))}yield}return{positions:t,normals:o,indices:n,extra:null,patches:a}}function F2(t,o,n){let s=Array.from(o,c=>Array.from(t.subarray(c*3,c*3+3))),[l,a]=[Math.min,Math.max].map(c=>[0,1,2].map(h=>c(...s.map(v=>v[h])))),i=l.map((c,h)=>(c+a[h])/2),r=[];for(let c=0;c<s.length;c+=3){let[h,v,p]=s.slice(c,c+3),[g,x]=[v,p].map(M=>M.map((w,F)=>w-h[F]));r.push(na([0,0,0],[g[1]*x[2]-g[2]*x[1],g[2]*x[0]-g[0]*x[2],g[0]*x[1]-g[1]*x[0]]))}let f=na([0,0,0],r.reduce((c,h)=>c.map((v,p)=>v+h[p]),[0,0,0]));return{first:n,count:o.length,least:l,most:a,middle:i,radius:Math.max(...s.map(c=>Math.hypot(...c.map((h,v)=>h-i[v])))),axis:f,spread:Math.acos(Math.min(1,...r.map(c=>c.reduce((h,v,p)=>h+v*f[p],0))))}}function ns(t,o){let n=[],e=[],s=[];for(let l=0;l<=o;l++)for(let a=0;a<=t;a++)n.push(2*a/t-1,0,2*l/o-1),e.push(0,1,0);for(let l=0;l<o;l++)for(let a=0;a<t;a++){let i=l*(t+1)+a;s.push(i,i+t+1,i+1,i+1,i+t+1,i+t+2)}return{positions:new Float32Array(n),normals:new Float32Array(e),indices:n.length/3>65535?new Uint32Array(s):new Uint16Array(s),extra:null}}function ls(t,o,n,e,s,l){let a=s-n,i=l-e,r=Math.max(0,Math.min(1,((t-n)*a+(o-e)*i)/(a*a+i*i)));return Math.hypot(t-n-r*a,o-e-r*i)}function as(t,o,n){let e=Math.sign(t)||1,s=e*Ko;return J0.every(l=>Math.hypot(t-e*B0[l][0],o-B0[l][1])>n&&ls(t,o,e*B0[l][0],B0[l][1],s,K0)>n*.8)&&ls(t,o,e*B0.f[0],B0.f[1],e*B0.c[0],B0.c[1])>n*.8&&!(Math.abs(o-K0)<.6&&Math.abs(t)<Ko+.25)}function k2(t,o){let n=Math.sign(t)||1,e=J0.reduce((s,l)=>Math.min(s,Math.hypot(t-n*B0[l][0],o-B0[l][1]),.08+1.3*ls(t,o,n*B0[l][0],B0[l][1],n*Ko,K0)),Math.hypot(t-n*Ko,o-K0));return Math.max(0,Math.min(1,1.25-e/.2))}var Co=(function(){let o=rs(7),n=[],e=[],s=[],l=[],a=(r,f,c)=>qe(f)+r*(Ot+c);for(let r of[-1,1]){for(let f=0,c=0;f<9&&c<600;c++){let h=-2.6+o()*4.6,v=a(r,h,-.06+o()*.14);if(as(v,h,.24)){let p=.025+o()*.045;n.push([v,_t(v,h)+p*.25,h,p*1.3,p*.8,p,o()*6.3,1]);for(let g=0;g<2;g++){let x=.012+o()*.02,M=v+r*(o()-.4)*.12,w=h+(o()-.5)*.2;n.push([M,_t(M,w)+x*.3,w,x*1.3,x*.75,x,o()*6.3,1])}f+=1}}for(let f=0,c=0;f<6&&c<600;c++){let h=r*(Ot+.45+o()*1.6),v=-2.2+o()*3.9;if(as(h,v,.32)){let p=.025+o()*.03;n.push([h,_t(h,v)-p*.25,v,p*1.3,p*.6,p,o()*6.3,0]),f+=1}}[-2.1,-1.35,-.45,1.75,2.2].forEach(f=>{for(let c=0;c<4;c++){let h=f+(o()-.5)*.22,v=a(r,h,-.02+o()*.09);e.push([v,_t(v,h),h,.2+o()*.12,.02+o()*.035,(r<0?1:-1)*Math.PI/2+(o()-.5)*.9])}}),s.push([r*3.2,_t(r*3.2,-1.2),-1.2,.3],[r*2.15,_t(r*2.15,-2.05),-2.05,.24],[r*3.15,_t(r*3.15,1.35),1.35,.27]);for(let f=0,c=0;f<12&&c<900;c++){let[h,v]=[r*(Ot+.45+o()*1.9),-2.4+o()*4.4],p=o()<.45?1:0;if(as(h,v,.16)&&!s.some(([g,,x,M])=>Math.hypot(h-g,v-x)<M*1.7)){for(let g=0,x=4+Math.floor(o()*8);g<x;g++){let[M,w]=[o()*Go,.2*o()**.7],[F,C]=[h+Math.sin(M)*w,v+Math.cos(M)*w];l.push([F,_t(F,C),C,.045+o()*.03,p])}f+=1}}}let i=[[-3.4,-2.1,2.9,.08,.5],[-1.95,-3.1,2,.06,2.1],[-4.2,-.3,2.5,.1,4.4],[3.05,-2.2,3.1,.07,3.2],[4.1,-.6,2.5,.09,1.3],[2,-3.3,1.9,.05,5.2]].map(([r,f,c,h,v])=>[r,_t(r,f),f,c,h,v,1-cs(0,$c,f-D0)]);return{stones:n,cattails:e,bushes:s,flowers:l,grove:i}})();function x5(t){let o=t<520;return{target:[0,.08,.3],points:[[-2.24,F0,-.7],[2.24,F0,-.7],[-2.24,F0,1.42],[2.24,F0,1.42],[-B0.f[0],ss.f+.3,B0.f[1]],[B0.f[0],ss.f+.3,B0.f[1]]],margin:o?.86:.95,azimuth:0,elevation:o?.72:.56,minElevation:.2,sway:o?.05:.1,period:34,nearest:.3,farthest:1.12,roam:{x:[-2.35,2.35],y:[.08,.72],z:[-1.4,1.5]}}}var l0=t=>t.toFixed(5),fs=`vec2(${l0(2*Tt/zo)}, ${l0((tt-D0)/To)})`,is=8,Vc=`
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
`,Yc=`
uniform sampler2D uWaves;
uniform vec2 uTexel;
uniform float uTime;
${Vc}
vec2 slopeOf(vec2 p) {
vec2 uv = waterUv(p);
return vec2(texture(uWaves, uv + vec2(uTexel.x, 0.0)).r - texture(uWaves, uv - vec2(uTexel.x, 0.0)).r,
texture(uWaves, uv + vec2(0.0, uTexel.y)).r - texture(uWaves, uv - vec2(0.0, uTexel.y)).r) * ${l0(me)} / (2.0 * ${fs}) + fineWaves(p, uTime, 1.0);
}
`,hs=`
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
vec2 uv = (p - vec2(${l0(bt)}, ${l0(D0)})) / vec2(${l0(lo-bt)}, ${l0(tt-D0)});
uv = (uv * vec2(${S0}.0, ${yt}.0) + 0.5) / vec2(${S0+1}.0, ${yt+1}.0);
return texture(uGround, uv).r;
}
float sheltered(vec2 p) {
return texture(uGround, (p - vec2(${l0(bt)}, ${l0(D0)})) / vec2(${l0(lo-bt)}, ${l0(tt-D0)})).g;
}
vec2 waterUv(vec2 p) {
return vec2((p.x + ${l0(Tt)}) / ${l0(2*Tt)}, (p.y - ${l0(D0)}) / ${l0(tt-D0)});
}
float edgeFade(vec2 p) {
float d = min(min(p.x - ${l0(bt)}, ${l0(lo)} - p.x), ${l0(tt)} - p.y);
return smoothstep(0.0, ${l0(s2)}, d) * smoothstep(0.0, ${l0($c)}, p.y - ${l0(D0)});
}
`,Xc=`
float meadowSun(vec3 world, vec3 n) {
vec2 c = abs((uLightViewProj * vec4(world, 1.0)).xy);
float shade = smoothstep(0.62, 0.95, sheltered(world.xz + uLightDir.xz * 1.5));
return mix(shadowAt(world, n), shade, smoothstep(0.8, 0.98, max(c.x, c.y)));
}
`,z2=`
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
`,T2=`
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
`,C2=`
in vec3 vWorld;
in vec3 vNormal;
uniform vec3 uSoil;
uniform vec3 uMud;
uniform vec3 uSand;
uniform vec3 uStone;
uniform vec4 uWorn[12];
${hs}${dc}
${go}${Xc}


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
float above = vWorld.y - ${l0(F0)};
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
`,S2=`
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
`,D2=`
in vec3 vWorld;
in vec3 vNormal;
in float vHeight;
flat in float vShade;
uniform vec3 uBase;
uniform vec3 uTip;
uniform vec3 uDry;
${go}${Xc}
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
`,I2=`${ct}
uniform sampler2D uState;
uniform vec2 uTexel;
uniform float uFlow;
uniform vec4 uSource[${Qn}];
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
for (int i = 0; i < ${Qn}; i++) {
vec4 s = uSource[i];
if (s.w != 0.0) {
vec2 delta = (vUv - s.xy) / uTexel;
float spot = exp(-dot(delta, delta) / (s.z * s.z));
next += s.w * spot;
foam += abs(s.w) * 55.0 * spot;
}
}
vec2 world = vec2(mix(${l0(-Tt)}, ${l0(Tt)}, vUv.x), mix(${l0(D0)}, ${l0(tt)}, vUv.y));
float wet = 1.0 - step(${l0(F0-.003)}, ground(world));
outColor = vec4(next * wet, now.r * wet, min(foam, 1.0) * wet, 1.0);
}
`,L2=`
layout(location = 0) in vec3 aPosition;
${go}
${Yc}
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
vec3 p = vec3(mix(${l0(-Tt)}, ${l0(Tt)}, uv.x), ${l0(F0)}, mix(${l0(D0)}, ${l0(tt)}, uv.y));
float h = texture(uWaves, uv).r * ${l0(me)};
vec2 slope = slopeOf(p.xz);
vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y));
vec3 light = -uLightDir.xyz;
vBefore = bed(p, refract(light, vec3(0.0, 1.0, 0.0), 0.75));
vAfter = bed(p + vec3(0.0, h, 0.0), refract(light, n, 0.75));
gl_Position = vec4(waterUv(vAfter.xz) * 2.0 - 1.0, 0.0, 1.0);
}
`,R2=`
in vec3 vBefore;
in vec3 vAfter;
out vec4 outColor;
void main() {
float before = length(dFdx(vBefore)) * length(dFdy(vBefore));
float after = length(dFdx(vAfter)) * length(dFdy(vAfter));
outColor = vec4(clamp(before / max(after, 1e-12), 0.0, ${is.toFixed(1)}) / ${is.toFixed(1)}, 0.0, 0.0, 1.0);
}
`,B2=`
layout(location = 0) in vec3 aPosition;
uniform sampler2D uWaves;
uniform float uHasWaves;
out vec3 vWorld;
out vec2 vUv;
void main() {
vec2 uv = aPosition.xz * 0.5 + 0.5;
vec3 world = vec3(mix(${l0(-Tt)}, ${l0(Tt)}, uv.x), ${l0(F0)}, mix(${l0(D0)}, ${l0(tt)}, uv.y));
world.y += texture(uWaves, uv).r * ${l0(me)} * uHasWaves;
vWorld = world;
vUv = uv;
gl_Position = uViewProj * vec4(world, 1.0);
}
`,P2=`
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
${hs}
${go}
${Vc}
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
vec2 slope = vec2(r - l, u - d) * ${l0(me)} / (2.0 * ${fs});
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
float depth = max(${l0(F0)} - bedPoint.y, 0.0);
float caustic = uWater.z > 0.5 ? texture(uCaustics, waterUv(bedPoint.xz)).r * ${is.toFixed(1)} : 1.0;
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
`,_2=`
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
* ${l0(me)} / (2.0 * ${fs}) * uHasWaves;
vec3 n = vec3(c * aNormal.x + s * aNormal.z, aNormal.y, -s * aNormal.x + c * aNormal.z);
p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
p.y += dot(slope, p.xz);
n = normalize(n - vec3(slope.x, 0.0, slope.y) * n.y);
vec3 world = vec3(aPad.x, ${l0(F0)} + h * ${l0(me)} + 0.006, aPad.y) + p;
vWorld = world;
vNormal = n;
vLocal = aPosition.xz;
vPart = int(aTag.x + 0.5);
gl_Position = uViewProj * vec4(world, 1.0);
}
`,O2=`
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
`,q2=`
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
`,N2=`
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
`,U2=`
float density(vec3 p, float beyond) {
float high = max(p.y - ${l0(F0)}, 0.0);
float edge = min(min(p.x - ${l0(bt)}, ${l0(lo)} - p.x), min(p.z - ${l0(D0)}, ${l0(tt)} - p.z));
float there = (1.0 - smoothstep(1.2, 4.0, edge)) * smoothstep(-0.2, 1.4, beyond);
float wisps = puffs(p * vec3(0.16, 0.3, 0.16) + uDrift) * 0.62 + puffs(p * vec3(0.43, 0.8, 0.43) - uDrift * 1.7) * 0.38;
return there * (0.05 * exp(-0.4 * high) + 0.2 * exp(-1.6 * high) * (0.35 + 1.1 * smoothstep(0.36, 0.7, wisps)));
}
`,Kc={ahead:0,prowl:0,lunge:0,jaws:0,shake:0,sniff:0,notice:0,graze:0,low:0,gape:0,tug:0,chew:0,startle:0,away:1,buckle:0,fall:0,slump:0,aside:0,sunk:0,grief:0,aim:0,reach:0,height:0};function H2(){let t=[-1,0,0,1,0,0,-.8,.34,0,.8,.34,0,-.52,.68,0,.52,.68,0,0,1,0],o=t.map((e,s)=>s%3===2?1:0),n=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6];return{positions:new Float32Array(t),normals:new Float32Array(o),indices:new Uint16Array(n),extra:null}}var H0=t=>t*t*(3-2*t),G2=t=>t*t*t*(t*(t*6-15)+10),N0=t=>Math.min(1,Math.max(0,t));async function g5(){let t=await Promise.all([Ns,qs,_s,Os].map(bc));return Ec((function*(){let n=yield*Le(t[0]),e=yield*Le(t[1]),s=yield*Le(t[2]),l=yield*Le(t[3]);return{w:[n,yield*co.coat(n,36e3)],g:[e,yield*zt.coat(e,36e3)],c:[s],farmer:[l,yield*so.coat(l)],plants:yield*sc(),banks:yield*Ln.meshes(Co),ground:yield*A2()}})())}function W2(t,o,n){let{gl:e}=t,s={w:co.create(t,...n.w),g:zt.create(t,...n.g),c:ln.create(t,...n.c)},l=so.create(t,...n.farmer),a=ic(t,{water:`${go}${Yc}`,samplers:{uWaves:4,uGround:8},set:Ts,grid:ns(256,64),scale:Y}),i=gt(t,ka.mesh(),{skin:lc(F0,Y),samplers:{uGlimmer:Sn},bind:()=>a.bind()}),r=gt(t,ka.lid(),{mask:!0}),f=ao.mesh(),c=[0,1,2,3].map(()=>gt(t,f)),h=gt(t,za.mesh()),v=Ln.create(t,n.banks,F0),p=rc(t,{trees:Co.grove,bushes:Co.bushes},n.plants),g=new Float32Array(xo.length*2);xo.forEach((m,d)=>{g[d*2]=m,g[d*2+1]=p.shelter(bt+(lo-bt)*(d%(S0+1))/S0,D0+(tt-D0)*Math.floor(d/(S0+1))/yt)});let x=[...Object.values(s),l,i,r,...c,h,...v,p];t.mist=Ls(t,{within:[[bt,F0,D0],[lo,2.7,tt]],from:-.2,beyond:4,cast:()=>p.draw("shadow",.16),air:U2});let M=t.text.batch(56),w={world:!1,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:.2},F=Object.fromEntries([...J0,"ink"].map(m=>[m,new Float32Array(3)])),C=new Float32Array(4),z=new Float32Array(Qn*4),q=new Float32Array(48),S=new Float32Array(os*8),P=new Float32Array(Wc.flat()),N=new Float32Array(es*4),T=rs(23),A=Object.fromEntries(J0.map(m=>[m,{x:0,y:0,z:0,yaw:0,calm:1,walk:0,sit:0,bend:0,holding:!1,carried:!1,stoop:null,lift:0,back:0,aboard:!1,hops:!1,leap:null,stood:[0,0],foot:null,cheer:null,...Kc}])),E={f:!1,w:!1,g:!1,c:!1,boat:!1},k={start:-10,x:0,z:0,heading:0,splashed:!0},O={x:1e9,z:1e9},_={},J=o&&o.palette||{},K=o&&o.at||0,L=null,V=[],W=null,r0=!1,R=null,H=null,$=it(K,"f")?Pe:-Pe,Z=F0,m0=0,i0=0,d0=0,f0=-10,n0=0,A0=0,P0=3,Ct=0,_0=null,w0=null,ot=null,et=!0;t.floor.height=F0-Jc-.6,t.floor.footprint=[0,0,.01,.01],t.floor.contact=0,t.floor.reach=.01,t.floor.pool=.01,t.floor.shadowReach=.01,t.bounds.center=[0,.2,-.3],t.bounds.radius=3.7,t.reflection={height:F0,area:[-Tt,D0,Tt,tt],swell:Nn,bend:.0225};let j0=(function(){let d=rs(11),u=[[],[]],b=(I,B,G,Q,t0,a0=d()*Go,g0=0)=>{u[Math.abs(I-qe(B))<Ot+.36?0:1].push(I,B,G,a0,d(),Q,t0,g0)},y=0;for(;y<y2;){let I=(d()-.5)*8.6,B=-4.4+d()*7,G=Pt(I,B)-F0,Q=k2(I,B),t0=N0(1.4*Wo(I*1.3+4,B*1.3)+.7*Wo(I*4.2,B*4.2)-.55);G<.01+.08*Wo(I*7,B*7)||d()<.45*Q+(G<.09?.35:0)+(B<-2.6?.4:0)||(b(I,B,(.03+.034*t0+.008*d())*(1-.68*Q),.012+.022*d(),.45+.6*d()),y+=1)}J0.forEach(I=>[-1,1].forEach(B=>{for(let G=0;G<90;G++){let[Q,t0]=[d()*Go,.21*Math.sqrt(d())];b(B*B0[I][0]+Math.sin(Q)*t0,B0[I][1]+Math.cos(Q)*t0,.015+.011*d()+.04*t0,.014,.35+.5*d())}}));let U=[...Co.grove,...Co.grove,...Co.grove,...Co.bushes];for(let I=0;I<b2;I++){let[B,,G,Q]=U[I%U.length],t0=d()*Go,a0=d()**2,g0=Q*(I%U.length<3*Co.grove.length?.064+.06*a0:.75+.5*a0);b(B+Math.sin(t0)*g0,G+Math.cos(t0)*g0,.06+(.08-.05*a0)*d(),.012,.5)}for(y=0;y<os;){let I=d()<.5?-1:1,B=-2.8+d()*5.4,G=qe(B)+I*(Ot-.05+d()**1.5*.17);if(Math.abs(B-K0)<.62)continue;let Q=y*8;S[Q]=G,S[Q+1]=B,S[Q+2]=.1+d()*.15,S[Q+3]=d()*Math.PI,S[Q+4]=d(),S[Q+5]=d(),S[Q+6]=(I<0?1:-1)*Math.PI/2+(d()-.5)*1.3,S[Q+7]=.0028+d()*.0025,y+=1}for(let I=0;I<es;I++)N[I*4]=(d()-.5)*5.6,N[I*4+1]=-2+d()*3.6,N[I*4+2]=.12+d()*.45,N[I*4+3]=d();return u.map(I=>new Float32Array(I))})(),nt=pc(t,{noise:hs,land:`${go}${z2}`,area:[bt,D0,lo,tt],height:_t,tufts:j0});[...J0.flatMap(m=>[-1,1].map(d=>[d*B0[m][0],B0[m][1],.17,.25])),[-Ko-.05,K0,.26,.6],[Ko+.05,K0,.26,.6]].forEach((m,d)=>q.set(m,d*4));let mt=(m,d)=>J[m]||d,p0=m=>no(m,[]),qt=(m,d,u)=>m.map((b,y)=>b+(d[y]-b)*u);function So(){let{colors:m,dark:d}=t,u=U=>p0(U).map((I,B)=>I*(d?[.36,.52,.62][B]:1));_.soil=p0(d?"#3a2b20":"#7a5c3e"),_.mud=p0(d?"#251c15":"#4d3b2b"),_.sand=p0(d?"#5f513d":"#c2a87c"),_.stone=p0(d?"#55524e":"#8e8a84"),_.weed=p0(d?"#16261a":"#3e5a2e"),_.reedBase=u("#3f5426"),_.reedTip=u("#97a35c"),_.reedDry=u("#c9b46a"),_.scatter=p0(d?"#0d2b2c":"#2f6058"),_.absorb=[1.55,.62,.72],_.foam=d?[.5,.56,.62]:[.95,.97,1],_.pad=d?[.0351,.1584,.0414]:[.0671,.239,.0328],_.petal=p0(d?"#f1dbe6":"#fff0f5").map(U=>U*(d?.8:1)),_.heart=p0("#f3c63c"),_.red=p0(m.red),_.warm=p0(m.yellow),_.ink=p0(d?m.text:m.ink),_.item=Object.fromEntries(J0.map(U=>[U,p0(mt(U,"#888888"))])),co.dress(s.w,d),zt.dress(s.g,d,r0),ln.dress(s.c,d),so.dress(l,d,qt([.42,.08,.02],_.item.f,.35)),i.material(0,{color:p0(mt("boat",d?"#d98a12":"#9a4a12")),roughness:.42,detail:[1,14,5e-4,0]}),i.material(1,{color:p0(d?"#8a613d":"#b58552"),roughness:.75,detail:[1,14,5e-4,0]}),i.material(2,{color:p0(d?"#7a5636":"#a87a4b"),roughness:.8,detail:[1,9,6e-4,1]}),i.material(3,{color:p0("#4a3222"),roughness:.55,detail:[1,30,4e-4,2]}),i.material(4,{color:p0("#3a3a3c"),roughness:.35,metalness:1}),i.material(5,{color:p0("#4a3222"),roughness:.55,detail:[1,30,4e-4,3]}),i.material(6,{color:p0(d?"#8a613d":"#b58552"),roughness:.7,detail:[1,14,5e-4,4]}),c.forEach(U=>{U.material(0,{color:p0(d?"#a98458":"#cfa877"),roughness:.6,detail:[1,24,4e-4,4]}),U.material(1,{color:p0("#3b2a1d"),roughness:.5,detail:[2,40,8e-4,0]})}),h.material(0,{color:p0("#4b6a5c"),roughness:.3,metalness:.3}),h.material(1,{color:p0("#e3e8e6"),roughness:.22,metalness:.6}),h.material(2,{color:p0("#d27a40"),roughness:.5,translucency:.5}),h.material(3,{color:p0("#101012"),roughness:.1}),v.forEach(U=>Ln.dress(U,d)),p.dress(d),nt.dress(d);let b=d?[.05,.08,.16]:[0,0,0];x.forEach(U=>U.rim.set(b)),s.c.rim.fill(0),Ve(d?m.surface:m.surface2,w.halo),w.halo[3]=.92,J0.forEach(U=>Ve(mt(U,"#888888"),F[U])),Ve(d?m.text:m.ink,F.ink),t.fog=d?.02:0;let y=t.studio.backdrop;t.mist.sun.set(d?[.36,.46,.66]:y.map(U=>U*.5)),t.mist.sky.set(d?[.045,.055,.09]:y.map((U,I)=>U*[.53,.55,.57][I])),t.mist.thick=d?1:.3,et=!0}function Qc(){((d,u,b)=>b.forEach((y,U)=>{let[I,B,G,Q,t0,a0]=u[y];d.joint(U+1,I,B,G,Q,t0,a0,0)}))(h,za.joints,["tail"])}let Vt=(m,d)=>[d*B0[m][0],B0[m][1]],St=m=>m<0?1.2:-1.2,Ne=()=>Z+r2,V0=m=>m*Math.PI/2,de=m=>m-Go*Math.round(m/Go);function Ue(m){if(!L)return(it(K,"f")?1:-1)*Pe;let d=N0((m-L.rowStart)/(L.rowEnd-L.rowStart)),u=.016*Math.sin(Math.PI*d)*Math.sin(Xa*(m-L.rowStart));return L.from*Pe+(L.to-L.from)*Pe*N0(H0(d)+u)}function us(m,d,u){let b=m,y=-m,U=d.find(j=>j!=="f")||null,I=U&&U!=="c"?U:null,B=U==="c",G={},Q={},t0={},a0=[],g0=[],c0=j=>({ground:j}),e0=j=>({boat:j}),T0=j=>c0([j*Ko,K0]),O0=j=>c0([j*ue[0],ue[1]]),U0=(j,X)=>Math.atan2(X[0]-j[0],X[1]-j[1]),x0=(j,X,s0,M0={})=>{let R0=Q[j]||0,b0={t0:R0,t1:R0+s0,kind:X,faced:t0[j]??St(b),...M0};return(G[j]=G[j]||[]).push(b0),Q[j]=b0.t1,t0[j]=b0.yaw??V0(-b),b0},Y0=(j,X,{face:s0,holding:M0=!1}={})=>{let[R0,b0]=[j,X].map(Gt=>Gt.ground||[Gt.boat*Y,K0]),pt=s0??U0(R0,b0);return{way:nr({from:R0,to:b0,faces:[t0.f??St(b),pt],unit:Y,floor:j.ground?_t:()=>0,hurdles:j.ground?[]:w2}),aboard:!j.ground,yaw:pt,holding:M0}},I0=(j,X,s0)=>{let M0=Y0(j,X,s0);x0("f","walk",M0.way.lasts,M0)},Et=(j,X,s0)=>{let M0=[j,X].map(b0=>{let{y:pt,pitch:Gt}=b0.ground?va({x:b0.ground[0],z:b0.ground[1],yaw:V0(-b)},_t,Y).feet[0]:{y:Oe,pitch:0};return{high:pt-Oe,slope:Gt}}),R0=x0("f","step",Bc,{from:j,to:X,holding:s0,levels:M0});a0.push(R0.t0+.5*Bc)},dt=(j,X,s0,M0,R0)=>{let b0=Q[j]||0,pt=Ze(l2[j][s0].map(([eo,pe])=>[X*eo,pe]),{speed:Rc[j],from:M0,to:R0}),Gt=x0(j,"roam",pt.lasts+tn*Un[j],{way:pt,yaw:R0});return g0.push({begin:b0,end:s0==="out"?Gt.t1:1/0,period:Un[j],first:on(b0,b0+pt.lasts,Un[j]),at:eo=>pt.at(eo-b0),unit:Y}),Gt},At=(j,X,s0,M0,R0)=>{let[b0,pt,,Gt]=Yo[X].times,eo=x0(j,"leap",fa(Yo[X]),{how:X,from:s0,to:M0,stands:R0});return a0.push(X==="out"?eo.t0+b0+pt/2:eo.t1-Gt),eo},oo=(j,X)=>{let s0=Math.hypot(X[0]-j[0],X[1]-j[1])||1;return[j[0]+(X[0]-j[0])/s0*ts,j[1]+(X[1]-j[1])/s0*ts]},L0=b*E0.seat,k0=b*(E0.seat+Gn[0]),X0=b*(ts/Y-E0.cabbage);if(u){let{hop:j,row:X}=u2;return d.forEach(s0=>{let M0=s0==="f"?L0:s0==="c"?-b*E0.cabbage:-b*E0.cargo,R0=V0(s0==="f"?b:-b);x0(s0,"hop",j,{from:c0(Vt(s0,b)),to:e0(M0),yaw:R0}),x0(s0,"ride",X,{at:e0(M0),yaw:R0,seated:s0==="f"}),x0(s0,"hop",j,{from:e0(M0),to:c0(Vt(s0,y)),yaw:St(y)})}),{plan:G,rowStart:j,rowEnd:j+X,putOut:j,ship:j,arrives:2*j+X,end:2*j+X,landings:[j,j+X],roams:g0,from:m}}let Q0=Vt("f",b);if(I){let j=dt(I,b,"out",St(b),V0(-b)),[X,s0]=O0(b).ground,M0=e0(b*c2[I]),R0=At(I,"in",O0(b),M0,He(I,{x:X,z:s0,yaw:V0(-b)},Pt(X,s0),g0[0],j.t1));At(I,"over",M0,e0(-b*E0.cargo));let b0=R0.t1+.65-Y0(c0(Q0),T0(b),{face:V0(-b)}).way.lasts;b0>0&&x0("f","wait",b0,{at:c0(Q0),yaw:St(b)})}else if(B){let j=Vt("c",b),X=oo(j,Q0);I0(c0(Q0),c0(X)),x0("f","bend",Hn,{at:c0(X),yaw:U0(X,j),act:"lift",spot:c0(j)}),Q0=X}I0(c0(Q0),T0(b),{holding:B,face:V0(-b)}),Et(T0(b),e0(b*E0.near),B),B?(I0(e0(b*E0.near),e0(X0),{holding:B}),x0("f","bend",Hn,{at:e0(X0),yaw:V0(-b),act:"set",spot:e0(-b*E0.cabbage)}),I0(e0(X0),e0(k0))):I0(e0(b*E0.near),e0(k0),{face:V0(b)}),x0("f","sit",f2,{from:e0(k0),to:e0(L0),yaw:V0(b)});let Yt=Q.f+Pc-Oc,at=Yt+jc,st=at+.05;if(x0("f","ride",at+_c-Oc-Q.f,{at:e0(L0),yaw:V0(b),seated:!0}),I){x0(I,"ride",st-Q[I],{at:e0(-b*E0.cargo),yaw:V0(-b)});let[j,X]=O0(y).ground;At(I,"out",e0(-b*E0.cargo),O0(y),He(I,{x:j,z:X,yaw:V0(y)},Pt(j,X))),dt(I,y,"home",V0(y),St(y))}x0("f","stand",h2,{from:e0(L0),to:e0(k0),yaw:V0(b)}),B?(I0(e0(k0),e0(X0)),x0("f","bend",Hn,{at:e0(X0),yaw:V0(-b),act:"lift",spot:e0(-b*E0.cabbage)}),I0(e0(X0),e0(-b*E0.near),{holding:B})):I0(e0(k0),e0(-b*E0.near)),Et(e0(-b*E0.near),T0(y),B);let rt=T0(y).ground;if(B){let j=Vt("c",y),X=oo(j,rt);I0(c0(rt),c0(X),{holding:B}),x0("f","bend",Hn,{at:c0(X),yaw:U0(X,j),act:"set",spot:c0(j)}),rt=X}if(I0(c0(rt),c0(Vt("f",y)),{face:St(y)}),B){let j=G.f.filter(b0=>b0.kind==="bend"),X=j.map(b0=>(b0.t0+b0.t1)/2),s0=[c0(Vt("c",b)),e0(-b*E0.cabbage),c0(Vt("c",y))],[M0,R0]=[St(b)-j[0].yaw,St(y)-j[3].yaw];G.c=[{t0:0,t1:X[0],kind:"rest",at:s0[0],yaw:St(b)},{t0:X[0],t1:X[1],kind:"carried",from:M0,to:M0},{t0:X[1],t1:X[2],kind:"rest",at:s0[1],yaw:V0(-b)+M0},{t0:X[2],t1:X[3],kind:"carried",from:M0,to:R0},{t0:X[3],t1:X[3]+.01,kind:"rest",at:s0[2],yaw:St(y)}]}return{plan:G,rowStart:Yt,rowEnd:at,putOut:Pc,ship:_c,arrives:Q.f,end:Math.max(...Object.values(Q),st+1),landings:a0,roams:g0,from:m}}function He(m,d,u,b=null,y=0){let{legs:U}=po[m],[I,B]=[Math.cos(d.yaw),Math.sin(d.yaw)],G=(t0,a0)=>(_t(t0,a0)-u)/Y,Q=U.map(({aside:t0,sole:a0})=>G(d.x+(I*t0+B*a0[1])*Y,d.z+(-B*t0+I*a0[1])*Y));return{stance:Js(po[m],(Q[0]+Q[1])/2,(Q[2]+Q[3])/2),feet:b?js(po[m],y,b).map(({x:t0,z:a0,air:g0,step:c0},e0)=>{let[T0,O0]=[(t0-d.x)/Y,(a0-d.z)/Y];return[G(t0,a0),B*T0+I*O0,I*T0-B*O0-U[e0].aside,g0,c0]}):U.map(({sole:t0},a0)=>[Q[a0],t0[1],0,0,0])}}let Zn=(m,d=0)=>({stance:{height:d,ahead:0,pitch:0},feet:po[m].legs.map(({sole:u})=>[d,u[1],0,0,0])}),Zc=({stance:m,feet:d},u)=>({stance:{...m,height:m.height+u},feet:d.map(([b,...y])=>[b+u,...y])}),y0=new Float32Array(3),G0=new Float32Array(3);function to(m,d,u){return m.ground?(u[0]=m.ground[0],u[2]=m.ground[1],u[1]=Pt(u[0],u[2])):(u[0]=Ue(d)+m.boat*Y,u[1]=Ne(),u[2]=K0),u}function t1(m,d){let u=A[m],b=L.plan[m],y=b[b.length-1];for(let B=0;B<b.length;B++)if(d<b[B].t1){y=b[B];break}let U=y.t1-y.t0,I=N0((d-y.t0)/Math.max(1e-6,U));if(ms(u),d>=y.t1&&y===b[b.length-1]&&y.kind!=="ride"){let[B,G]=Vt(m,L.to);u.x=B,u.z=G,u.y=Pt(B,G),u.yaw=St(L.to);return}if(m==="f"){let B=b[0].kind==="wait"?b[0].t1:0;u.calm=1-H0(N0(Math.min((d-B)/.4,(L.arrives-d)/.5)))}switch(y.kind){case"wait":case"rest":case"ride":case"bend":{to(y.at,d,y0),u.x=y0[0],u.y=y0[1],u.z=y0[2],u.aboard=y.at.boat!==void 0,y.yaw!==void 0&&(u.yaw=y.yaw),y.kind==="ride"&&(u.sit=y.seated?1:0),y.kind==="bend"&&(u.bend=H0(N0(Math.min(I,1-I)/.42)),u.stoop=y,u.holding=y.act==="lift"?I>=.5:I<.5,u.grasp=u.holding?1:H0(H0(N0((y.act==="lift"?I:1-I)/.46))));break}case"step":{to(y.from,d,y0),to(y.to,d,G0);let B=Ue(d)+Math.sign(y.from.boat||y.to.boat)*Hc.at*Y,[G,Q]=[y.from,y.to].map((a0,g0)=>a0.ground?y.levels[g0].high*Y:Ne()),t0=(Q-G)/Y;u.step=jr(I,{far:Math.abs(G0[0]-y0[0])/Y,rise:t0,rail:{at:Math.abs(B-y0[0])/Y,high:(Z-G)/Y+Hc.high},slopes:y.levels.map(({slope:a0})=>a0),leg:Qa}),u.aboard=(I<.5?y.from:y.to).boat!==void 0,u.poise=Math.sin(Math.PI*I),u.x=y0[0]+Math.sign(G0[0]-y0[0])*u.step.hips*Y,u.y=G,u.z=K0,u.yaw=V0(L.to),u.holding=!!y.holding,u.grasp=u.holding?1:0;break}case"walk":{let B=y.way.at(d-y.t0),G=y.aboard?Ue(d):0;u.x=G+B.x+Math.cos(B.yaw)*B.sway*Y,u.z=B.z-Math.sin(B.yaw)*B.sway*Y,u.y=y.aboard?Ne():Pt(u.x,u.z),u.yaw=B.yaw,u.walk=B.walk,u.aboard=y.aboard,u.foot={...B,over:G},u.holding=y.holding,u.grasp=u.holding?1:0;break}case"sit":case"stand":{let B=G2(I);to(y.from,d,y0),to(y.to,d,G0),u.x=y0[0]+(G0[0]-y0[0])*B,u.y=y0[1],u.z=y0[2],u.yaw=y.yaw,u.aboard=!0,u.sit=y.kind==="sit"?B:1-B;break}case"roam":{let B=y.way.at(d-y.t0);u.x=B.x,u.z=B.z,u.y=Pt(u.x,u.z),u.yaw=B.yaw,u.walk=B.walk;break}case"leap":{to(y.from,d,y0),to(y.to,d,G0);let B=(G0[1]-y0[1])/Y;u.leap=ha(I*U,Yo[y.how],{far:Math.abs(G0[0]-y0[0])/Y,from:y.from.ground?y.stands:Zn(m),to:y.to.ground?Zc(y.stands,B):Zn(m,B),body:po[m]}),u.x=y0[0]+Math.sign(G0[0]-y0[0])*u.leap.gone*Y,u.y=y0[1],u.z=K0,u.yaw=V0(L.to);break}case"hop":{to(y.from,d,y0),to(y.to,d,G0);let B=H0(I);for(let G=0;G<3;G++)u["xyz"[G]]=y0[G]+(G0[G]-y0[G])*B;u.y+=(.06+.12*Math.hypot(G0[0]-y0[0],G0[2]-y0[2]))*Math.sin(Math.PI*I),u.yaw=y.faced+de(y.yaw-y.faced)*B,u.aboard=!0,u.hops=!0,m==="f"&&(u.sit=y.to.boat!==void 0?I:1-I);break}default:u.carried=!0,u.turned=y.from+de(y.to-y.from)*H0(I)}}function ms(m){m.calm=1,m.walk=0,m.sit=0,m.bend=0,m.step=null,m.poise=0,m.leap=null,m.aboard=!1,m.hops=!1,m.foot=null,m.cheer=null,m.holding=!1,m.grasp=0,m.carried=!1,m.stoop=null,Object.assign(m,Kc)}function Mo(m,d,u,b){for(let y=0;y<Qn;y++)if(z[y*4+3]===0){z[y*4]=(m+Tt)/(2*Tt),z[y*4+1]=(d-D0)/(tt-D0),z[y*4+2]=u,z[y*4+3]=b,Ct=1;return}}function ds(){let m=t.still,d=L?L.u:0;Z=F0+(m?0:.004*Math.sin(n0*1.7)+.002*Math.sin(n0*3.1+1)),$=Ue(d),m0=L&&d>L.rowStart&&d<L.rowEnd?1:0,i0=L?N0(1+Math.min((d-L.rowStart)/L.putOut,(L.rowEnd-d)/L.ship)):0,d0=L?Xa*Math.max(0,Math.min(d,L.rowEnd)-L.rowStart)+Math.PI/2:Math.PI/2;for(let u=0;u<J0.length;u++){let b=J0[u],y=A[b];if(L&&L.plan[b])t1(b,d);else{let U=it(K,b)?1:-1,[I,B]=Vt(b,U);ms(y),y.x=I,y.z=B,y.y=Pt(I,B),y.yaw=St(U)}if(W&&W.there.includes(b)&&W.plan.pose(b,Math.max(0,W.u),y),y.stood[0]=y.x,y.stood[1]=y.z,y.aside&&(y.x+=y.aside*Math.cos(y.yaw)*Y,y.z-=y.aside*Math.sin(y.yaw)*Y),W&&W.there.includes(b)&&(y.y=Pt(y.x,y.z)),R&&b!=="c"){let U=n0-R.start-ko.after[b],I=Math.floor(U/ko.every),B=U-I*ko.every;if(I>=0&&I<m2&&B<(b==="f"?Xr:fa(Yo.joy)))if(b==="f")y.cheer=Qr(B);else{let G=He(b,y,y.y);y.leap=ha(B,Yo.joy,{far:0,from:G,to:G,body:po[b]})}}}if(L&&!m)for(let u=0;u<L.landings.length;u++)d>=L.landings[u]&&!L.splashed[u]&&(L.splashed[u]=!0,f0=n0,Mo($,K0,3.4,-.012));if(W&&(W.eaten=W.plan.eaten(W.u),!W.seen&&!m&&(!L||L.u>=L.arrives)&&(W.seen=W.u),A.f.grief=L&&L.u<L.arrives?0:H0(N0((W.u-Math.max(W.plan.told,W.seen))/.6))),L&&(L.rate>0?d>=L.end:d<=0))if(L=null,V.length){let{next:u,back:b}=V.shift();ea(u,!1,b,!1),Fs()}else K===ra&&!m&&(R={start:n0});je[0]=A.f.x,je[1]=A.f.y+.4,je[2]=A.f.z,e1(),f1(),u1()}let Ge=new Float32Array(12),We=new Float32Array(3);function o1(m,d,u,b,y=0){let U=A.f,I=Math.cos(U.yaw),B=Math.sin(U.yaw);return b[y]=U.x+(I*m+B*(u-U.back))*Y,b[y+1]=U.y+U.lift+d*Y,b[y+2]=U.z+(-B*m+I*(u-U.back))*Y,b}function Ke(m,d,u){let b=A.f,y=Math.cos(b.yaw),U=Math.sin(b.yaw),I=(m-b.x)/Y,B=(u-b.z)/Y;return[y*I-U*B,(d-b.y-b.lift)/Y,U*I+y*B+b.back]}function e1(){let m=t.still?0:n0,d=R?H0(N0((n0-R.start)/.45))*H0(N0((R.start+ko.lasts-n0)/.45)):0;wo.dt=Math.max(0,n0-wo.at),wo.at=n0,l1(),["w","g"].forEach(u=>s1(u,m)),r1(m,d),c1(),i1(m),J0.forEach(u=>{(u==="f"?l:s[u]).glow(H===u?t.dark?.2:.08:0)})}let wo={w:1,g:1,at:0,dt:0};function n1(m,d){return wo[m]=t.still?d:wo[m]+(d-wo[m])*(1-Math.exp(-6*wo.dt)),wo[m]}let ps=(m,d)=>Math.max(-1.2,Math.min(1.2,de(Math.atan2(d.x-m.x,d.z-m.z)-m.yaw)));function a1(m){let d=A[m];if(d.leap)return{...d.leap,ahead:0,u:0};let u=W&&W.there.includes(m),b=u?Math.max(0,W.u):L?L.u:0,y=u?W.plan.roams[m]:L&&L.plan[m]&&L.roams.find(g0=>b>=g0.begin&&b<=g0.end),[U,I]=d.stood,{stance:B,feet:G}=d.aboard?Zn(m):He(m,{x:U,z:I,yaw:d.yaw},Pt(U,I),y||null,b),Q=y?(b-y.begin)/y.period+y.first:0,t0=$s(po[m],Q,d.walk),a0={height:B.height+t0.height-.08*d.prowl-.03*d.lunge-.07*d.buckle-.03*d.graze*d.low,ahead:d.ahead,pitch:B.pitch+t0.pitch+.06*d.lunge+.12*d.graze*d.low};return G[0][0]+=.05*d.lunge,G[0][1]+=(d.ahead+.12)*d.lunge,{...a0,legs:Vs(po[m],a0,B.pitch,d.walk,G),push:0,reach:0,u:Q}}function s1(m,d){let u=A[m],b=s[m],y=u.walk,U=m==="w",{height:I,ahead:B,pitch:G,legs:Q,push:t0,reach:a0,u:g0}=a1(m),c0=u.slump,e0=1-c0;po[m].legs.forEach(({bones:U0,front:x0},Y0)=>{let I0=Y0%2?-1:1,[Et,dt]=x0?[I0>0?-.12:-.3,I0>0?.3:.12]:[I0>0?.05:.2,.12],[At,oo,L0]=Q[Y0].slice(U0.length);U0.forEach((k0,X0)=>b.pose(k0,Q[Y0][X0]*e0+[Et,dt,-.1][X0]*c0,0,X0?0:L0*e0-u.away*c0*(I0===u.away?.3:.1))),b.shift(U0[0],-At*Math.sin(L0)*e0,At*Math.cos(L0)*e0,oo*e0)}),b.pose(1,G,0,u.fall),u.lift=(I+u.sunk)*Y,b.place(u.x+Math.sin(u.yaw)*B*Y,u.y+u.lift,u.z+Math.cos(u.yaw)*B*Y,u.yaw),b.scale(Ho[m],Ho[m],Ho[m]);let T0=.05*y*Math.sin(2*Go*g0)*(1-.6*u.prowl)-.5*G-.1*t0+.14*a0,O0=n1(m,(1-y)*(1-u.lunge)*(1-u.notice)*(1-u.prowl)*(u.leap?0:1));if(U){let U0=(.3*Math.sin(d*.31)+.85*Math.max(-1,Math.min(1,-2*Math.sin(u.yaw)))*H0(N0(2.2*Math.sin(d*.19+.9)-.9)))*O0*(1-u.sniff),x0=ps(u,A.g)*Math.max(u.notice,.8*u.prowl*(1-u.lunge)),Y0=(.24+.05*Math.sin(d*9)*(1-.6*y))*(1-.85*Math.max(u.prowl,u.notice))*(1-.6*u.sniff);b.pose(co.neck,.05*Math.sin(d*.7)*O0+.34*u.prowl+.12*u.lunge+.85*u.sniff+T0,.4*U0+.45*x0+.16*u.shake*Math.sin((W?W.u:0)*30+1),.1*u.shake*Math.sin((W?W.u:0)*30)),b.pose(co.head,.16-.26*u.prowl-.1*u.lunge+.2*u.sniff+.02*Math.sin(d*.9),.6*U0+.5*x0,.04*Math.sin(d*.43)*O0),b.pose(co.jaw,Math.max(.02,Y0+u.jaws),0,0),b.pose(co.tail,.12+.15*y+.1*u.prowl+.5*t0,Math.sin(d*(R?15:3))*(R?.5:.16)*(1-.5*y)*(1-u.prowl),0)}else{let U0=Math.max(u.chew,(1-y)*(1-u.graze)*(1-u.startle)*e0),x0=.36*Math.sin(d*.23+1)*O0*(1-u.graze)+.42*u.startle*ps(u,A.w),Y0=Math.max(0,Math.sin(d*.83+2))**6*Math.sin(d*24),I0=.05*Math.sin(d*.5)*O0+T0-.22*u.startle+.3*u.buckle,Et=.03*Math.sin(d*.37+2)*O0+.12*u.startle;if(u.graze>0){let dt=u.height/Y-I-qc,At=u.reach/Y,[oo,L0]=$r(dt*Math.cos(G)+At*Math.sin(G)+qc-zt.root[0],At*Math.cos(G)-dt*Math.sin(G)-zt.root[1],zt.poll,zt.mouth);I0+=(oo-.06*u.tug-I0)*u.graze,Et+=(L0-.12*u.tug-Et)*u.graze}b.pose(zt.neck,I0*e0+.1*c0,(.45*x0+.4*u.aim*u.graze)*e0-u.away*.22*c0,0),b.pose(zt.head,Et*e0+.12*c0,(.55*x0+.6*u.aim*u.graze+.1*u.tug*Math.sin(u.low*40))*e0-u.away*.16*c0,.05*Math.sin(d*.41)*O0),b.pose(zt.jaw,(.01+.07*Math.max(0,Math.sin(d*(u.chew?11:5.2)))*U0+.34*u.gape+.2*u.startle)*e0+.05*c0,.05*Math.sin(d*(u.chew?5.5:2.6))*U0,0),b.pose(zt.tail,(.12+.2*Math.abs(Y0)+(R?.6:0)+.3*u.startle)*e0-.5*c0,.45*Y0*e0,0),r0!==u.slump>.5&&(r0=!r0,zt.dress(b,t.dark,r0))}}function r1(m,d){let u=A.f,{bend:b,high:y,point:U}=u.cheer||{bend:0,high:0,point:0},I=u.aboard?Ne():0,B={sway:0,list:0,twist:0,swing:0,lead:0,over:0,...u.foot||va(u,u.aboard?()=>0:_t,Y,.7*U)},G=qa(u.bend,Qa,Za),Q=u.sit>0&&[.2,.42].map(L0=>{let k0=u.sit*H0(N0((i0-L0)/.55));return zn(Oe-Nc+(Nc-g2)*u.sit+.018*k0,Gn[0]*u.sit+(Gn[1]-Gn[0])*k0,Yn,Xn,-.26*k0)}),t0=u.calm*(1-u.walk)*(1-u.sit)*(1-d),a0=.045*t0+B.list,g0=Q||(u.step?u.step.legs:[[0,0,0],[0,0,0]]),c0=u.hops?1:Q?1-u.calm*(1-N0(8*u.sit)):H0(N0(3*u.poise)),e0=Math.min(...(Q||[[G.thigh-.66*b,G.knee+1.24*b]]).map(([L0,k0])=>Tn(L0,k0,Yn,Xn)[0])),T0=u.sit*H0(i0),O0=(1-Math.sin(d0))/2,x0=.8*(u.sit*H0(N0(Math.min(i0/vo,(.72-i0)/(.72-vo)))))+(.18-.44*O0)*T0,Y0=.4*x0+G.pelvis,I0=(B.hips-_e+y-.0042*t0)*Y+I-u.y,Et=(-(_e-Oe)-e0-(Za[0][1]-_e)*(1-Math.cos(Y0)))*Y;u.lift=u.step?I0+((u.step.height-_e)*Y-I0)*c0:I0*(1-c0)+Et,u.back=G.back,l.place(u.x-Math.sin(u.yaw)*u.back*Y,u.y+u.lift,u.z-Math.cos(u.yaw)*u.back*Y,u.yaw),l.scale(Y,Y,Y),l.pose(1,Y0,B.twist,a0),l.pose(2,.04*u.walk+.2*u.poise+Uc*u.grasp+G.chest+.55*Math.sin(Math.PI*u.sit)*(1-T0)+.6*x0+.3*b,-.8*B.twist+.3*B.lead,-1.5*a0),l.pose(3,.4*Math.sin(Math.PI*u.bend)-.12*u.bend-.1*T0+.16*u.grief,.22*Math.sin(m*.45)*(1-u.walk)*(1-T0)*(1-u.bend)*(1-u.grief)+.2*Math.sin(m*2.6)*u.grief+.5*B.lead,.8*a0);let dt=Float32Array.from(l.bone(1));x2.forEach(({bones:L0,joints:k0},X0)=>{let Q0=X0?-1:1,{x:Yt,y:at,z:st,yaw:rt,pitch:j}=B.feet[X0],[X,s0,M0]=g0[X0],[R0,b0]=Tn(X,s0,Yn,Xn),pt=[R0,b0].map((pe,Do)=>k0[0][0]*dt[4*Do+4]+k0[0][1]*dt[4*Do+5]+k0[0][2]*dt[4*Do+6]+dt[4*Do+7]+pe),Gt=Ke(Yt+B.over,I+(at+y)*Y,st),eo=de(rt-u.yaw)*(1-c0);ar(l,1,L0,k0,{at:[k0[2][0]+.03*Q0*u.sit,pt[0],pt[1]].map((pe,Do)=>Gt[Do]+(pe-Gt[Do])*c0),yaw:eo,pitch:j+(X+s0+M0-j)*c0,knee:.6*eo+.1*Q0*u.sit})});let At=.04*Math.sin(m*1.3),oo=(L0,k0)=>L0+(k0-L0)*d*(1-.75*b);if([[4,5,14,1],[6,7,15,-1]].forEach(([L0,k0,X0,Q0],Yt)=>{let at=.3*Q0*Math.max(-1,Math.min(1,B.swing/.62)),st=at+At*Q0,rt=-.3*Q0,j=u.sit*(1-T0);l.pose(L0,oo((st-.16*u.poise)*(1-j)-.5*j,-2.6),0,oo(rt+.08*Q0*j+.26*Q0*u.poise,0)),l.pose(k0,oo(-(.2+(.25+.3*Math.max(0,-at))*u.walk+.4*u.poise)*(1-j)-.95*j,-.2),0,0),l.pose(X0,0,0,0)}),l.shape(0,0),T0>0){let L0=u.sit*H0(H0(N0(i0/vo))),k0=H0(N0((L0-.85)/.15)),X0=H0(N0((i0-.6)/.4)),[Q0,Yt,at]=$n.lift.map((st,rt)=>st+($n.catch[rt]+($n.finish[rt]-$n.catch[rt])*O0-st)*X0);l.shape(k0,H0(N0(L0/.4))*(1-k0));for(let st=0;st<2;st++){let rt=st===0?1:-1,[j,X,s0,...M0]=Ge.subarray(...-Math.sin(u.yaw)*rt>0?[0,6]:[6,12]),R0=Ke(j,X,s0);Kr(l,vs[st],so.arm,rt,{at:R0,along:Ke(...M0).map((b0,pt)=>b0-R0[pt])},[Q0*rt,Yt,at],L0)}}else if(u.grief>0||u.grasp>0){let{at:L0,fingers:k0,out:X0,elbow:Q0}=u.grief>0?M2:Wn,Yt=u.grief>0?u.grief:u.grasp,at=l.bone(3),st=u.grief>0?0:xs(),[rt,j]=st?[X=>X.map((s0,M0)=>s0+st[M0]),X=>X]:[X=>[3,7,11].map(s0=>at[s0-3]*X[0]+at[s0-2]*X[1]+at[s0-1]*X[2]+at[s0]),X=>[0,4,8].map(s0=>at[s0]*X[0]+at[s0+1]*X[1]+at[s0+2]*X[2])];l.shape(0,Yt),vs.forEach((X,s0)=>{let M0=([R0,...b0])=>[s0===0?R0:-R0,...b0];Jr(l,X,so.arm,s0===0?1:-1,{at:rt(M0(L0)),fingers:j(M0(k0)),out:j(M0(X0))},M0(Q0),Yt,[0,0,st?0:.2*Math.sin(Math.PI*Yt)])})}}let vs=[{parent:2,upper:4,lower:5,hand:14},{parent:2,upper:6,lower:7,hand:15}];function xs(){let m=A.f,d=[0,.86+.17*m.poise,.33];if(!m.stoop)return d;to(m.stoop.spot,L?L.u:0,y0);let u=Ke(y0[0],y0[1],y0[2])[0],b=[(y0[1]-m.y)/Y,Math.hypot(y0[0]-m.x,y0[2]-m.z)/Y],y=c0=>qa(c0,Qa,Za,Uc).shoulder,[[U,I],[B,G]]=[[d.slice(1),0],[b,1]].map(([[c0,e0],T0])=>{let[O0,U0]=y(T0);return[Math.hypot(c0+Wn.at[1]-O0,e0-U0),Math.atan2(e0-U0,O0-c0-Wn.at[1])]}),[Q,t0]=y(m.bend),a0=U+(B-U)*m.bend,g0=I+(G-I)*m.bend;return[u*m.bend,Q-Math.cos(g0)*a0-Wn.at[1]-m.lift/Y,t0+Math.sin(g0)*a0+m.back]}function c1(){let m=A.c,d=A.f;if(m.carried||d.stoop&&d.holding){let y=xs();o1(y[0],y[1],y[2],We),m.x=We[0],m.y=We[1],m.z=We[2],m.yaw=d.yaw+(m.turned||0)}m.lift=0,s.c.place(m.x,m.y,m.z,m.yaw),s.c.scale(Ho.c,Ho.c,Ho.c);let u=W?W.plan.from-m.yaw:0,b=W&&W.eaten?.09*A.g.tug:0;s.c.bite(W?W.eaten:0,u),s.c.pose(1,b*Math.cos(u),0,-b*Math.sin(u))}function l1(){let m=Jn.middle+Jn.wide*Math.sin(d0),d=H0(N0(-Math.cos(d0)/.55));c.forEach((u,b)=>{let y=b%2,U=b<2?0:1,I=U?1:-1,B=!!L&&L.from===I,G=B?i0:0,Q=H0(N0((G-vo)/.4)),t0=H0(N0((G-vo-.14)/(.86-vo))),a0=H0(N0((G-vo-.04)/.36)),g0=y===0?1:-1,[c0,e0,T0]=un(g0,I),O0=I*ao.middle+(c0-I*ao.middle)*t0,U0=Kn.y+(e0-Kn.y)*Q+.08*Math.sin(Math.PI*N0((G-vo)/(1-vo))),x0=g0*(Kn.z[U]+(Math.abs(T0)-Kn.z[U])*a0),Y0=-I*Math.PI/2,I0=Y0+de((g0>0?-I*m:Math.PI+I*m)-Y0)*t0,Et=(Gc.clear+Gc.dip*d)*t0;u.place($+O0*Y,Z+U0*Y,K0+x0*Y,I0),u.scale(Y,Y,Y),u.tilt(Et,0),B&&[ao.grip,ao.end].forEach((dt,At)=>{Ge[y*6+At*3]=$+(O0+Math.sin(I0)*Math.cos(Et)*dt)*Y,Ge[y*6+At*3+1]=Z+(U0-Math.sin(Et)*dt)*Y,Ge[y*6+At*3+2]=K0+(x0+Math.cos(I0)*Math.cos(Et)*dt)*Y})})}function i1(m){let d=n0-f0,u=d<1.6?.07*Math.exp(-2.8*d)*Math.sin(d*9):0,b=t.still?0:1,y=b*(.015*Math.sin(m*1.3)+u*.4),U=b*(.006*Math.sin(m*.9+1)+.01*Math.cos(d0)*m0+u*.6);i.place($,Z,K0,0),i.scale(Y,Y,Y),i.tilt(y,U),i.glow(H==="boat"?t.dark?.16:.07:0),r.place($,Z,K0,0),r.scale(Y,Y,Y),r.tilt(y,U)}function f1(){let m=(n0-k.start)/E2;if(m>=0&&m<1){let d=.34*m;h.show(!0),h.place(k.x+Math.sin(k.heading)*d,F0-.035+1.08*m*(1-m),k.z+Math.cos(k.heading)*d,k.heading),h.tilt(-1.05+2.1*m,0),h.scale(1.3,1.3,1.3),h.angle(1,.45*Math.sin(n0*28));return}h.show(!1),k.splashed||(k.splashed=!0,Mo(k.x+Math.sin(k.heading)*.34,k.z+Math.cos(k.heading)*.34,2.4,-.016))}function h1(){k.start=n0,k.x=qe(-1.4)+(T()-.5)*1.6,k.z=-2.3+T()*1.6,k.heading=T()*2*Math.PI,k.splashed=!1,Mo(k.x,k.z,1.6,-.01),P0=n0+5+5*T()}function u1(){if(R&&n0-R.start<ko.lasts){let m=Math.sin(Math.PI*((n0-R.start)/ko.lasts));t.light(0,B0.f[0],1,.4,3,_.warm[0]*2.5*m,_.warm[1]*2.5*m,_.warm[2]*2.5*m),t.lightCount=1}else t.lightCount=0}let gs=Object.fromEntries(J0.map(m=>[m,{across:0,up:0,half:22,aside:0,letter:1,name:1}])),Je=[-1,10],ta=14,Ms=0;function $e(m,d,u,b,y,U){let I=m.across-b.across,B=d+y+2-Math.abs(I);return B>0&&m.up+u[0]<b.up+U[1]&&b.up+U[0]<m.up+u[1]?I<0?-B:B:0}function m1(){let m=t.ratio,d=t.width>=520,u=d?[16,26]:[3,13],b=t.camera.viewProj,y=t.still?1:1-Math.exp(-9*Math.max(0,n0-Ms));M.clear(),Ms=n0;for(let U=0;U<J0.length;U++){let I=J0[U],B=A[I],G=gs[I],Q=I==="g"?.11:0,t0=B.x-Math.sin(B.yaw)*Q,a0=B.z-Math.cos(B.yaw)*Q,g0=B.y+(B.fall?0:B.lift)+ss[I]*(1-.62*B.slump)+.05,c0=b[3]*t0+b[7]*g0+b[11]*a0+b[15],e0=I==="c"&&(B.carried||A.f.holding||A.g.graze>.3||W&&W.eaten)?0:1,T0=0;G.across=c0>0?((b[0]*t0+b[4]*g0+b[8]*a0+b[12])/c0+1)*t.width/2:1e9,G.up=((b[1]*t0+b[5]*g0+b[9]*a0+b[13])/c0+1)*t.height/2;for(let U0=0;U0<U;U0++){let x0=gs[J0[U0]];($e(G,6,u,x0,6,u)||d&&$e(G,6,u,x0,x0.half,Je))&&(e0=0),[$e(G,G.half,Je,x0,6,u),$e(G,G.half,Je,x0,x0.half,Je)].forEach(Y0=>{T0=Math.abs(Y0)>Math.abs(T0)?Y0:T0})}let O0=Math.abs(T0)>ta?0:e0;G.letter+=(e0-G.letter)*y,G.name+=(O0-G.name)*y,G.aside+=(Math.max(-ta,Math.min(ta,T0))-G.aside)*y,G.letter>.02&&M.text(I,t0,g0,a0,17*m,F[I],.5,d?.95:.2,G.letter),d&&G.name>.02&&(G.half=5.5*M.text(i2[I],t0,g0,a0,11*m,F.ink,.5-G.aside/(2*G.half),.15,.9*G.name))}M.text("left bank",-1.8,Pt(-1.8,1.7),1.7,12*m,F.ink,.5,-.36,.7),M.text("right bank",1.8,Pt(1.8,1.7),1.7,12*m,F.ink,.5,-.36,.7)}function d1(m,d,u,b,y,U){let I=m[0]-u,B=m[1]-b,G=m[2]-y,Q=I*d[0]+B*d[1]+G*d[2],t0=Q*Q-(I*I+B*B+G*G-U*U),a0=t0>=0?-Q-Math.sqrt(t0):-1;return a0>0?a0:1/0}let p1={f:[[.25,.26],[.6,.26]],w:[[.22,.3]],g:[[.22,.32]],c:[[.07,.14]]},ws=0;function oa(m,d){let u=1/0,b=null,y=(U,I,B,G,Q)=>{let t0=d1(m,d,I,B,G,Q);t0<u&&(u=t0,b=U,ws=(I-m[0])*d[0]+(B-m[1])*d[1]+(G-m[2])*d[2])};for(let U=-1;U<=1;U++)y("boat",$+U*Vn*.6,F0+.03,K0,.3);for(let U=0;U<J0.length;U++){let I=A[J0[U]];p1[J0[U]].forEach(([B,G])=>y(J0[U],I.x,I.y+I.lift+B,I.z,G))}return b}let je=new Float32Array(3);t.camera.subject=je,t.camera.look=(m,d,u)=>{if(!oa(m,d))return!1;for(let b=0;b<3;b++)u[b]=m[b]+d[b]*ws;return!0};function ys(m,d,u){if(d[1]>=-1e-4)return!1;let b=(F0-m[1])/d[1],y=m[0]+d[0]*b,U=m[2]+d[2]*b;return Math.abs(y)>Tt||U<D0+.3||U>tt-.3||Pt(y,U)>F0-.01?!1:(u[0]=y,u[1]=U,!0)}function bs(){J0.forEach(m=>{E[m]=!1}),Gs(K).forEach(m=>{E[m.cargo||"f"]=!0}),E.boat=E.f}let Es=m=>!!m&&!L&&E[m];function As(m){let d=it(K,"f")?-1:1,u=["w","g","c"].filter(y=>it(K,y)!==it(K,"f"));W={plan:lr(d,Object.fromEntries(u.map(y=>[y,Vt(y,d)])),St(d),ln.bites.map(y=>y.map(U=>U*Ho.c)),{speed:Rc,period:Un,unit:Y}),there:u,u:-m,told:!1,eaten:0,seen:0,state:K}}function Fs(){L&&L.rate>0&&(L.rate=V.length?Math.max(3,(L.end-L.u)/v2):1)}function v1(m,d,u,b){let y=V[V.length-1];if(m!==(y?y.next:K)){if(!L||d||b||u&&!y&&L.rate>0){V.length=0,ea(m,d,u,b);return}u&&y&&!y.back?V.pop():V.push({next:m,back:u}),Fs()}}function ea(m,d,u,b){let y=K,U=J0.filter(Q=>it(y,Q)!==it(m,Q)),I=it(u?m:y,"f")?1:-1,B=!b&&U.includes("f")&&U.length<=2&&U.every(Q=>it(y,Q)===it(y,"f")),G=u&&L&&L.rate>0?L:null;if(R=null,K=m,bs(),B&&!t.still&&u)L=G||{from:I,to:-I,...us(I,U,!1)},L.u=G?L.u:L.end,L.rate=-Math.max(3,L.u/p2),L.splashed=L.landings.map(()=>!0),W=null;else{let Q=B&&!t.still?us(I,U,d):null;L=Q&&{from:I,to:-I,...Q,u:0,rate:1,splashed:Q.landings.map(()=>!1)},W=null,Xe(K).length?(As(L?L.rowStart+d2:0),t.still&&(W.u=W.plan.end)):!L&&!b&&m===ra&&!t.still&&(R={start:n0})}et=!0}function x1(){if(!t.caps.floatTargets)return null;let m=()=>xt(e,{width:zo,height:To,internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}),d=[m(),m()],u=d.map(b=>Jt(e,b));return u.some(b=>!b)?(e.bindFramebuffer(e.FRAMEBUFFER,null),null):(u.forEach(b=>{e.bindFramebuffer(e.FRAMEBUFFER,b),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT)}),e.bindFramebuffer(e.FRAMEBUFFER,null),{textures:d,framebuffers:u,current:0,program:Dt(e,io,I2,{uState:9,uGround:8}),ready:!1,vao:e.createVertexArray()})}function g1(){let m=xt(e,{width:Dc,height:Ic,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE}),d=Jt(e,m);return e.bindFramebuffer(e.FRAMEBUFFER,null),d?{texture:m,framebuffer:d,program:Dt(e,`${ct}${Ye}${L2}`,`${ct}${R2}`,{uWaves:4,uGround:8}),mesh:lt(e,ns(zo-1,To-1)),ready:!1}:null}function ks(m){w0.ready||(Wt(e,w0.program),w0.ready=!0);let d=w0.program.uniforms;e.useProgram(w0.program.program),e.viewport(0,0,zo,To),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.bindVertexArray(w0.vao),e.uniform2f(d.uTexel,1/zo,1/To),e.uniform1f(d.uFlow,9e-4),e.activeTexture(e.TEXTURE8),e.bindTexture(e.TEXTURE_2D,_0.groundMap);for(let u=m-1;u>=0;u--)w1(u*Lc),e.uniform4fv(d.uSource,z),e.activeTexture(e.TEXTURE9),e.bindTexture(e.TEXTURE_2D,w0.textures[w0.current]),e.bindFramebuffer(e.FRAMEBUFFER,w0.framebuffers[1-w0.current]),e.drawArrays(e.TRIANGLES,0,3),w0.current=1-w0.current,z.fill(0);e.activeTexture(e.TEXTURE9),e.bindTexture(e.TEXTURE_2D,null),zs()}function zs(){ot&&M1(),a.draw($,F0,K0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.enable(e.DEPTH_TEST),e.enable(e.CULL_FACE)}function M1(){ot.ready||(Wt(e,ot.program),ot.ready=!0);let m=ot.program.uniforms;e.bindFramebuffer(e.FRAMEBUFFER,ot.framebuffer),e.viewport(0,0,Dc,Ic),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.useProgram(ot.program.program),Ts(m),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),vt(e,ot.mesh),e.disable(e.BLEND)}function Ts(m){e.uniform2f(m.uTexel,1/zo,1/To),e.uniform1f(m.uTime,t.still?0:n0),e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,w0?w0.textures[w0.current]:_0.flat)}function w1(m){if(m0&&L&&L.rate>0){let d=Math.sign(L.to-L.from),u=d0-Xa*L.rate*m;if(Mo($+d*Vn*.85,K0,3.2,-.006),Mo($-d*Vn*.95,K0,2.2,.0022),Math.abs(Math.cos(u)+.6)<.055){let b=Jn.middle+Jn.wide*Math.sin(u);[1,-1].forEach(y=>{let[U,,I]=un(y,L.from);Mo($+(U-L.from*ao.blade*Math.sin(b))*Y,K0+(I+y*ao.blade*Math.cos(b))*Y,1.5,-.005)})}}}function y1(m){let[d,u,b]=t.camera.eye,y=({least:I,most:B})=>B[1]<F0-Nn&&[F0-Nn,F0+Nn].every(G=>u>G&&[I,B].every(([Q])=>[I,B].every(([,,t0])=>[I,B].every(([,a0])=>{let g0=(u-G)/(u-a0),[c0,e0]=[d+(Q-d)*g0,b+(t0-b)*g0];return Math.abs(c0)<Tt&&e0>D0&&e0<tt})))),U=({middle:I,radius:B,axis:G,spread:Q})=>{let t0=[d-I[0],2*F0-u-I[1],b-I[2]],a0=Math.hypot(...t0);return a0>B&&Math.acos((t0[0]*G[0]+t0[1]*G[1]+t0[2]*G[2])/a0)-Q>Math.PI/2+Math.asin(B/a0)};return _0.ground.patches.filter(I=>t.sees(...I.middle,I.radius)&&!(m==="reflection"?U:y)(I))}function b1(m){let{program:{color:{program:d,uniforms:u}},mesh:b}=_0.ground,y=y1(m);e.useProgram(d),nt.bind(u),e.uniform3fv(u.uSoil,_.soil),e.uniform3fv(u.uMud,_.mud),e.uniform3fv(u.uSand,_.sand),e.uniform3fv(u.uStone,_.stone),e.uniform4fv(u.uWorn,q);for(let U=0;U<y.length;){let{first:I}=y[U],B=I;for(;U<y.length&&y[U].first===B;)B+=y[U].count,U+=1;vt(e,b,0,B-I,I)}}function E1(){let m=_0.reeds.program.color;e.useProgram(m.program),e.uniform1f(m.uniforms.uTime,t.still?0:n0),e.uniform1f(m.uniforms.uWind,t.still?0:.25),e.uniform1f(m.uniforms.uLean,.2),e.uniform3fv(m.uniforms.uBase,_.reedBase),e.uniform3fv(m.uniforms.uTip,_.reedTip),e.uniform3fv(m.uniforms.uDry,_.reedDry),e.disable(e.CULL_FACE),vt(e,_0.reeds.mesh,os),e.enable(e.CULL_FACE)}function A1(){let m=_0.water.program.color,d=m.uniforms;e.useProgram(m.program),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,ot?ot.texture:_0.even),e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,w0?w0.textures[w0.current]:_0.flat),C[1]=t.reflected?1:0,C[2]=ot?1:0,e.uniform4fv(d.uWater,C),e.uniform1f(d.uHasWaves,w0?1:0),e.uniform2f(d.uTexel,1/zo,1/To),e.uniform3fv(d.uScatter,_.scatter),e.uniform3fv(d.uAbsorb,_.absorb),e.uniform3fv(d.uFoam,_.foam),e.uniform3fv(d.uSand,_.sand),e.uniform3fv(d.uMud,_.mud),e.uniform3fv(d.uStone,_.stone),e.uniform3fv(d.uWeed,_.weed),e.uniform3fv(d.uFirst,t.camera.first),vt(e,_0.water.mesh)}function F1(){let m=_0.lily.program.color;e.useProgram(m.program),e.uniform1f(m.uniforms.uHasWaves,w0?1:0),e.uniform2f(m.uniforms.uTexel,1/zo,1/To),e.uniform1f(m.uniforms.uTime,t.still?0:n0),e.uniform3fv(m.uniforms.uPad,_.pad),e.uniform3fv(m.uniforms.uPetal,_.petal),e.uniform3fv(m.uniforms.uHeart,_.heart),e.disable(e.CULL_FACE),vt(e,_0.lily.mesh,Wc.length),e.enable(e.CULL_FACE)}function k1(){let m=_0.flies.program.color,d=t.dark;e.useProgram(m.program),e.uniform1f(m.uniforms.uTime,t.still?0:n0),e.uniform1f(m.uniforms.uSize,d?.035:.014),e.uniform1f(m.uniforms.uBlink,d&&!t.still?1:0),e.uniform4f(m.uniforms.uColor,d?2.2:1,d?2.6:.98,d?.7:.9,d?0:.7),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.depthMask(!1),e.disable(e.CULL_FACE),vt(e,_0.flies.mesh,es),e.enable(e.CULL_FACE),e.depthMask(!0),e.disable(e.BLEND)}return So(),Qc(),bs(),Xe(K).length&&(As(0),(t.still||o.lost)&&(W.u=W.plan.end),W.told=!!o.lost),ds(),{gpu(){e.activeTexture(e.TEXTURE15);let m=xt(e,{width:S0+1,height:yt+1,internalFormat:e.RG16F,format:e.RG,type:e.FLOAT,data:g}),d=(u,b,y)=>({buffer:u,stride:b,attributes:y});_0={groundMap:m,ground:{mesh:lt(e,n.ground),patches:n.ground.patches,program:t.program({vertex:T2,fragment:C2,samplers:{uGround:8,...nt.samplers}})},reeds:{mesh:lt(e,H2(),d(Kt(e,e.ARRAY_BUFFER,S),32,[{location:3,size:4,offset:0},{location:4,size:4,offset:16}])),program:t.program({vertex:S2,fragment:D2,samplers:{uGround:8}})},water:{mesh:lt(e,ns(80,200)),program:t.program({vertex:B2,fragment:P2,samplers:{uReflection:2,uCaustics:3,uWaves:4,uGround:8}})},lily:{mesh:lt(e,vr(),d(Kt(e,e.ARRAY_BUFFER,P),20,[{location:3,size:4,offset:0},{location:4,size:1,offset:16}])),program:t.program({vertex:_2,fragment:O2,samplers:{uWaves:4,uGround:8}})},flies:{mesh:lt(e,Ds(),d(Kt(e,e.ARRAY_BUFFER,N),16,[{location:3,size:4,offset:0}])),program:t.program({vertex:q2,fragment:N2})},flat:xt(e,{width:1,height:1,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE,data:new Uint8Array(4)}),even:xt(e,{width:1,height:1,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE,data:new Uint8Array([32,0,0,255])})},w0=x1(),ot=g1(),a.gpu(),t.mist.gpu(),x.forEach(u=>u.gpu()),nt.gpu(),Ct=1,et=!0},theme:So,message(m){switch(m.type){case"state":o&&m.turn<=o.turn||v1(m.state,m.quick,m.back,m.fresh);break;case"palette":J=m.palette||J,So();break;default:}},hover(m,d){let u=m?oa(m,d):null,b=Es(u)?u:null;b!==H&&(H=b,et=!0),m&&!u&&ys(m,d,G0)&&Math.hypot(G0[0]-O.x,G0[1]-O.z)>.035&&(Mo(G0[0],G0[1],1.6,-.0032),O.x=G0[0],O.z=G0[1])},tap(m,d){let u=oa(m,d);Es(u)?t.send({type:"take",cargo:u==="f"||u==="boat"?null:u}):!u&&ys(m,d,G0)&&Mo(G0[0],G0[1],2.6,-.02)},motion(){if(t.still){if(L=null,R=null,k.start=-10,V.length){let{next:m}=V.pop();V.length=0,ea(m,!1,!1,!0)}W&&(W.u=W.plan.end),k.splashed=!0}et=!0},update(m){let d=!!(L||W||R&&n0-R.start<ko.lasts);if(t.still||(n0+=m,L&&(L.u+=m*L.rate),W&&(W.u+=m)),W&&!W.told&&W.u>=W.plan.told&&(W.told=!0,t.send({type:"lost",state:W.state})),R&&n0-R.start>=ko.lasts&&(R=null),!t.still&&n0>P0&&h1(),ds(),p.clear(t.still?0:m),C[0]=n0,t.mist.drift.set(t.still?[0,0,0]:[.011*n0,.002*n0,.006*n0]),_0&&w0&&!t.still){A0=Math.min(15,A0+m/Lc);let b=Math.floor(A0);A0-=b,b&&ks(b)}else _0&&Ct&&(w0?ks(1):zs());Ct=0,(d||et)&&t.shadowsMoved(!p.settled());let u=et;return et=!1,!t.still||d||u},settled(){v.forEach(m=>m.draw("shadow")),p.draw("shadow")},draw(m){if(!_0)return;let d=m==="color";e.activeTexture(e.TEXTURE8),e.bindTexture(e.TEXTURE_2D,_0.groundMap),s.w.draw(m),s.g.draw(m),s.c.draw(m),l.draw(m),i.draw(m),c.forEach(u=>u.draw(m)),h.draw(m),m!=="shadow"&&(d&&r.draw(m),v.forEach(u=>u.draw(m)),p.draw(m),nt.draw(m),E1(),d&&(A1(),F1()),e.depthFunc(e.LESS),b1(m),e.depthFunc(e.LEQUAL),d&&t.mist.behind(),k1())},overlay(m,d){m1(),w.screenWidth=m,w.screenHeight=d,M.draw(w)},resize(){et=!0}}}export{x5 as camera,W2 as default,g5 as load};
