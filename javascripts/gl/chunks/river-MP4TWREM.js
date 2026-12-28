import{a as Hs,b as Gs,c as Ws,d as et,e as uo,f as Ct,g as zt,h as $s,i as mo}from"./chunk-OLY5R2ZO.js";import{a as B0,b as Oe,c as Ns,f as Ft,j as Os}from"./chunk-O5JKG3QV.js";import{a as to}from"./chunk-MQ6QIYLF.js";import{B as Mt,C as Vn,D as Do,b as jn,j as Pt,s as St,u as _s,v as ot,w as dt,x as Us,y as qs,z as V0}from"./chunk-EFCOK3TV.js";var Ks="models/cabbage-8014aeaf.bin";var Yn="models/farmer-99109f78.bin";var Xn="models/goat-e5b5f330.bin";var Qn="models/wolf-424bf5c3.bin";var Y0=["f","w","g","c"],Js={f:"farmer",w:"wolf",g:"goat",c:"cabbage"},Zn={f:8,w:4,g:2,c:1};var ta=15,G0=(t,o)=>t&Zn[o]?1:0;function He(t){let o=G0(t,"f");return[["w","g"],["g","c"]].filter(([n,e])=>G0(t,n)!==o&&G0(t,e)!==o)}function js(t){return He(t).map(([o,n])=>`the ${Js[o]} eats the ${Js[n]}`).join(" and ")||null}function Vs(t){if(js(t))return[];let o=G0(t,"f");return[null,"w","g","c"].filter(n=>n===null||G0(t,n)===o).map(n=>{let e=t^Zn.f^(n?Zn[n]:0);return{cargo:n,next:e,problem:js(e)}})}var Ge={after:[.25,.75,0,.5],stands:.6,sways:[2,.014,.007]},We={after:[.5,.62,0,.1],stands:.4,sways:[1,.02,-.022]},nl=.05,al=.055,y0=(t,o=0,n=1)=>Math.min(n,Math.max(o,t)),W0=t=>t*t*(3-2*t),Po=(t,o,n)=>t+(o-t)*n,Bo=(t,o,n,e,s)=>o+(e-o)*W0(t)+t*(1-t)*((1-t)*n-t*s),Io=([t,o],n)=>[t*Math.cos(n)-o*Math.sin(n),t*Math.sin(n)+o*Math.cos(n)],Lo=([t,o])=>Math.atan2(-o,-t),fe=(t,o)=>[t[0]+o[0],t[1]+o[1]],Dt=(t,o)=>[t[0]-o[0],t[1]-o[1]],he=(t,o)=>[t[0]*o,t[1]*o],kt=t=>Math.hypot(t[0],t[1]);function ea(t,{fore:o,hind:n}){let e=Object.fromEntries(t.map(([c,,a])=>[c,a])),s=(c,{sole:[a,l],...r})=>({bones:c,front:c.length===2,aside:e[c[c.length-1]][0],joints:c.map(h=>e[h].slice(1)),heel:[0,a],toe:[0,l],sole:[0,(a+l)/2],...r});return{middle:e[1].slice(1),legs:[s([5,6],o),s([7,8],o),s([9,10,13],n),s([11,12,14],n)]}}function na(t,{middle:o},{height:n,ahead:e=0,pitch:s},[c,a,l=0],r,h,i=0){let{joints:f,front:m}=t,v=fe([o[0]+n,o[1]+e],Io(Dt(f[0],o),s)),M=m?y0(.16*(a-e-t.sole[1]),-.05,.05):0,y=[v[0],v[1]+M],x=t.flat*r+h,g=x>r?t.toe:t.heel,E=g[1]-t.sole[1],S=fe([y[0]-Math.hypot(y[0]-c,l)-Math.tan(r)*E,a+E],Io(Dt(f[f.length-1],g),x)),z=Dt(S,y),D=kt(z),b=Math.atan2(l,y[0]-c);if(m){let N=Dt(f[1],f[0]),Q=Po(kt(N)-D,al,i),H=Lo(z)-Lo(N);return[H-s,x-H,...Io(fe(he(z,-Q/D),[0,M]),-s),b]}let[T,U]=[Dt(f[1],f[0]),Dt(f[2],f[1])],[w,A]=[kt(T),kt(U)],[C,_]=[.9*(w+A),.07*(w+A)],P=D<C?Math.max(D,Math.abs(w-A)+.02):C+_*(1-Math.exp((C-D)/_)),L=Lo(z),q=L-Math.acos((w*w+P*P-A*A)/(2*w*P)),k=Lo(Dt(Io([-P,0],L),Io([-w,0],q))),[W,$]=[q-Lo(T),k-Lo(U)];return[W-s,$-W,x-$,...Io(he(z,Math.max(0,D-P)/D),-s),b]}function ue(t,o,{floor:n,unit:e},s=null,c=n(o.x,o.z)){let[a,l]=[Math.cos(o.yaw),Math.sin(o.yaw)],r=(M,y)=>(n(M,y)-c)/e,[h,i]=[t.legs[0].sole[1],t.legs[2].sole[1]],f=t.legs.map(({aside:M,sole:y})=>r(o.x+(a*M+l*y[1])*e,o.z+(-l*M+a*y[1])*e)),[m,v]=[(f[0]+f[1])/2,(f[2]+f[3])/2];return{y:c,stance:{height:m+(v-m)*h/(h-i),ahead:0,pitch:Math.atan2(v-m,h-i)},feet:t.legs.map(({aside:M,sole:y},x)=>{if(!s)return[f[x],y[1],0,0,0];let{x:g,z:E,air:S,step:z}=s[x],[D,b]=[(g-o.x)/e,(E-o.z)/e];return[r(g,E),l*D+a*b,a*D-l*b-M,S,z]})}}var Xs=({legs:t},o=0)=>({stance:{height:o,ahead:0,pitch:0},feet:t.map(({sole:n})=>[o,n[1],0,0,0])});function aa({legs:t},o,n,{after:e,stands:s,sways:[c,a,l]}=Ge){let[r,h]=[0,2].map(m=>n*(l*Math.cos(2*Math.PI*c*(o-e[m]-s/2))-a)),[i,f]=[t[0].joints[0][1],t[2].joints[0][1]];return{height:Po(h,r,-f/(i-f)),pitch:Math.atan2(h-r,i-f)}}function sa(t){let o=[],n=a=>t[y0(a,0,t.length-1)];for(let a=0;a<t.length-1;a++){let[l,r,h,i]=[n(a-1),n(a),n(a+1),n(a+2)],[f,m,v]=[kt(Dt(r,l)),kt(Dt(h,r))||1,kt(Dt(i,h))];for(let M=0;M<16;M++){let y=M/16;o.push([0,1].map(x=>{let g=(h[x]-r[x])/m,E=f?((r[x]-l[x])/f*m+g*f)/(f+m):g,S=v?((i[x]-h[x])/v*m+g*v)/(m+v):g;return Bo(y,r[x],E*m,h[x],S*m)}))}}o.push(n(t.length-1));let e=[0];for(let a=1;a<o.length;a++)e.push(e[a-1]+kt(Dt(o[a],o[a-1])));let s=e[e.length-1],c=a=>{let l=1;for(;l<e.length-1&&e[l]<a;)l+=1;let r=y0((a-e[l-1])/Math.max(1e-6,e[l]-e[l-1]));return[0,1].map(h=>Po(o[l-1][h],o[l][h],r))};return{length:s,at(a){let[l,r]=c(a),[h,i]=c(Math.max(0,a-.07)),[f,m]=c(Math.min(s,a+.07));return[l,r,Math.atan2(f-h,m-i)]}}}var $t=t=>t-2*Math.PI*Math.round(t/(2*Math.PI)),sl=1.1,rl=.6;function Qs(t,{speed:o,from:n,to:e}){let{length:s,at:c}=sa(t),[a,l]=[Math.abs($t(c(0)[2]-n)),Math.abs($t(e-c(s)[2]))].map(f=>Math.max(rl,f/sl)),r=Math.max(a+l,s/o+(a+l)/2),h=s/(r-(a+l)/2),i=f=>f*f*f*(1-f/2);return{lasts:r,at(f){let m=y0(f,0,r),v=r-m,[M,y]=[y0(m/a),y0(v/l)],x=h*(a*i(M)+Math.max(0,Math.min(m,r-l)-a)+l*(.5-i(y))),[g,E,S]=c(x),z=n+$t(S-n)*W0(M);return{x:g,z:E,yaw:z+$t(e-z)*W0(1-y),walk:h/o*Math.min(W0(M),W0(y))}}}}var Zs=.33,tr=(t,o,n)=>((1.17-(o-t)/n)%1+1)%1,or=(t,o,n)=>o<n+(t>1?1:0)?We:Ge,Ro=(t,o,{begin:n,period:e,first:s,runs:c=-1/0})=>n+(o+or(t,o,c).after[t]-s)*e;function Ke({legs:t},o,n){let{begin:e,end:s,period:c,first:a,at:l,unit:r,runs:h=-1/0,lands:i=!1}=n;return t.map((f,m)=>{let v=Math.floor((o-e)/c+a)-2;for(;Ro(m,v+1,n)<=o;)v+=1;let M=D=>Ro(m,D,n)+or(m,D,h).stands*c,y=D=>{let b=(Ro(m,D,n)+M(D))/2,T=l(!i&&M(D-1)<e-.5*(Ro(m,D,n)-M(D-1))?e:y0(b,e,s)),[U,w]=[Math.cos(T.yaw),Math.sin(T.yaw)],A=f.sole[1]+f.under*T.walk;return[T.x+(U*f.aside+w*A)*r,T.z+(-w*f.aside+U*A)*r]},x=y(v),g=Math.max(M(v),e);if(o<=g)return{x:x[0],z:x[1],air:0,step:0};let E=y(v+1),S=y0((o-g)/(Ro(m,v+1,n)-g)),z=W0(S);return{x:Po(x[0],E[0],z),z:Po(x[1],E[1],z),air:S,step:Math.hypot(E[0]-x[0],E[1]-x[1])/r}})}function ra(t,o,n,e,s,[c,a,l,r,h]){let i=t.legs[o],f=a-(n.ahead||0)-i.sole[1]-i.under*s,m=Math.min(1,h/.45),v=(f>0?-.1*W0(y0(f/.25)):i.push*W0(y0((-f-.05)/.23)))+i.fold*m*Math.sin(Math.PI*r**.72)**2;return na(i,t,n,[c+nl*m*Math.sin(Math.PI*r**.85)**2,a,l],e,v,m*W0(y0(Math.min(r,1-r)/.3)))}var ca=(t,o,n,e,s)=>s.map((c,a)=>ra(t,a,o,n,e,c));function la(t,o,n,e){let s=0;for(;s<t.length-2&&o>t[s+1][0];)s+=1;let c=(i,f)=>i===0?n[f]:i===t.length-1?e[f]:(t[i+1][f+1]-t[i-1][f+1])/(t[i+1][0]-t[i-1][0]),[a,l]=[t[s],t[s+1]],r=l[0]-a[0],h=y0((o-a[0])/r);return a.slice(1).map((i,f)=>Bo(h,i,c(s,f)*r,l[f+1],c(s+1,f)*r))}var ia={in:{times:[.07,.17,.21],turned:[-.2,-.46,.05],low:-.045,high:.07,met:.002,settles:.9,late:.06,lean:.074,tucked:[[.22,-.416,2.147],[.774,-.832,1.062]],trailed:[[.2,.6,.75,-.65],[.62,-.75,1.2,-1.25]]},out:{times:[.129,.157,.208],turned:[-.33,-.66,.096],low:-.069,high:.11,met:-.006,settles:.807,early:.09,late:.08,lean:-.235,tucked:[[.214,-.423,2.2],[.722,-1.175,.978]],trailed:[[.241,.393,1.062,-.628],[.764,-.636,1.282,-1.067]]},joy:{times:[.178,.157,.17],turned:[-.162,-.385,.068],low:-.036,high:.02,met:.001,settles:.892,early:.001,late:.043,lean:.002,tucked:[[.351,-.398,1.012],[.697,-.403,.708]],trailed:[[.394,.304,.398,-.337],[.695,-.012,.596,-.604]]}},Ys=.28,er=t=>.27+.1*t,cl=.05,oa=1.9,ll=3.2;function fa(t,o,{first:n,last:e,before:s,after:c,leaves:a,touches:l}){let{times:[r,h,i],turned:f,low:m,high:v,met:M,settles:y,tucked:x,trailed:g}=t,E=r+h,S=E+o,z=e(S+i),D=z.height+M,b=(D-n.height-v)/o+9.8*o/2,T=(f[2]+z.pitch-f[1])/o,U=A=>{if(A<r){let C=W0(y0(A/r));return{height:n.height+m*C,pitch:Po(n.pitch,f[0],C)}}if(A<E){let C=(A-r)/h;return{height:Bo(C,n.height+m,0,n.height+v,b*h),pitch:Bo(C,f[0],0,f[1],T*h)}}if(A<S){let C=A-E;return{height:n.height+v+b*C-9.8*C*C/2,pitch:f[1]+T*C}}if(A<S+i){let[C,_]=[y*i,y0((A-S)/(y*i))];return{height:Bo(_,D,(b-9.8*o)*C,z.height,0),pitch:Bo(_,f[2]+z.pitch,T*C,z.pitch,0)}}return e(A)},w=a.map((A,C)=>{let[_,P,L]=[l[C],.004,5],[q,k]=[A-P,A].map(H=>s(C,H,U(H))),[W,$]=[_,_+P].map(H=>c(C,H,U(H))),N=[[q,k],[W,$]].map(([H,e0])=>e0.map((n0,a0)=>y0((n0-H[a0])/P*(_-A),-L,L))),Q=[[0,...k],...(C<2?x:g).map(H=>[...H,0,0,0]),[1,...W]];return(H,e0)=>H<=A?s(C,H,e0):H>=_?c(C,H,e0):la(Q,(H-A)/(_-A),...N)});return{off:E,lands:S,lasts:Math.max(S+i,...l),at(A){let C=U(A);return{...C,ahead:0,legs:w.map(_=>_(A,C)),push:Math.sin(Math.PI*y0((A-r)/(h+.6*o))),reach:Math.sin(Math.PI*y0((A-E-.5*o)/(.5*o+i))),u:0}}}}var nr=({times:[t,o],early:n})=>[t-n,t-n+.02,t+o-.012,t+o+.004],ar=({late:t},o)=>[o+.03,o+.05,o+t,o+t+.016],sr=(t,{times:[o,n],early:e})=>(s,c,a,l,r=0)=>na(t.legs[s],t,a,l,r,s<2?.3*W0(y0((c-o+e+.1)/.1)):c<o?-.12*W0(y0(c/o)):-.12+.92*y0((c-o)/n)**1.6),rr=(t,{times:[,,o],late:n,lean:e},s)=>(c,a,l,r,h=0)=>na(t.legs[c],t,l,r,h,c<2?0:e*(1-W0(y0((a-s-n)/(o-n)))));function cr(t,{stance:o,feet:n}){let e=ia.joy,s=e.times[0]+e.times[1]+Ys,[c,a]=[sr(t,e),rr(t,e,s)];return fa(e,Ys,{first:o,last:()=>o,leaves:nr(e),touches:ar(e,s),before:(l,r,h)=>c(l,r,h,n[l],o.pitch),after:(l,r,h)=>a(l,r,h,n[l],o.pitch)})}var lr=({legs:t},o,n,e,s)=>{let[c,a,l,r]=[Math.cos(o.yaw),Math.sin(o.yaw),Math.cos(n.yaw),Math.sin(n.yaw)];return t.map(({aside:h,sole:i})=>{let f=(o.x-n.x)/s+c*h+a*i[1],m=(o.z-n.z)/s-a*h+c*i[1];return[e,r*f+l*m,l*f-r*m-h]})},$e=(t,o,n,e,s)=>c=>{let a=o.at(c),l=ue(t,a,n,Ke(t,c,o),s),r=(c-o.begin)/o.period+o.first,h=aa(t,r,a.sways??a.walk,e),i={height:l.stance.height+h.height,ahead:0,pitch:l.stance.pitch+h.pitch};return{...l,stance:i,slope:l.stance.pitch,walk:a.walk,u:r}},ir=(t,{y:o,stance:n,slope:e,walk:s,feet:c,u:a})=>({y:o,...n,legs:ca(t,n,e,s,c),push:0,reach:0,u:a});function fr(t,{points:o,faced:n,to:e,deck:s,speed:c,scene:a}){let{floor:l,unit:r}=a,h=ia.in,[i,f,m]=h.times,v=o[o.length-1],[M,y]=[e.x-v[0],e.z-v[1]],x=kt([M,y])/r,g=Math.atan2(M,y),E=sa([...o.slice(0,-1),fe(v,he([M,y],-.22*r/(x*r))),v]),z=1.5*(E.length/r)/c,D=er(x),b=i+f,T=b+D,U=(x-c*(i+f/2))/(f/2+D+m/3),w=H=>H<b?c*H+(U-c)*Math.max(0,H-i)**2/(2*f):H<T?c*b+(U-c)*f/2+U*(H-b):x-U*m/3*(1-y0((H-T)/m))**3,A=H=>{let e0=H-z;if(e0<0){let a0=y0(H/z),[x0,g0,D0]=E.at(1.5*E.length*(a0*a0-a0*a0*a0/3));return{x:x0,z:g0,yaw:n+$t(D0-n)*W0(y0(a0/.6)),walk:a0*(2-a0)}}let n0=w(e0)/x;return{x:v[0]+M*n0,z:v[1]+y*n0,yaw:g+$t(e.yaw-g)*W0(y0((e0-b)/D)),walk:1}},C=z/(1.1+Math.max(0,Math.round(z/.4-1.1))),_={begin:0,end:z+b,period:C,first:.9,at:A,unit:r,runs:1/0},P=l(...v),[L,q]=[$e(t,_,a,We),$e(t,_,a,We,P)],{stance:k,slope:W}=q(z),$={height:(s-P)/r,pitch:0},N=rr(t,h,T),Q=fa(h,D,{first:k,last:()=>$,leaves:[0,0,b-.012,b+.004],touches:ar(h,T),before:(H,e0,n0)=>ra(t,H,n0,W,1,ue(t,A(z+e0),a,Ke(t,z+Math.min(e0,H<2?0:.15*C),_),P).feet[H]),after:(H,e0,n0)=>N(H,e0,n0,lr(t,e,A(z+e0),$.height,r)[H])});return{at:A,lands:z+T,lasts:z+Q.lasts,bears:H=>H<z?ir(t,L(H)):{y:P,...Q.at(H-z)}}}function hr(t,{from:o,deck:n,points:e,faces:s,scene:c}){let{floor:a,unit:l}=c,r=ia.out,[h,i]=r.times,f=h+i,[m,v]=[o(f),o(f-.01)],[M,y]=[e[0][0]-m.x,e[0][1]-m.z],x=kt([M,y])/l,g=Math.atan2(M,y),E=er(x),S=f+E,z=[(m.x-v.x)/.01,(m.z-v.z)/.01],D=he([M,y],cl*l/(x*l)),b=[M,y].map((N,Q)=>(N+D[Q]+z[Q]*i/2)/(E+i/2)),T=N=>[e[0][0]-b[0]*(S-N),e[0][1]-b[1]*(S-N)],U=sa([e[0],fe(e[0],he([M,y],.22*l/(x*l))),...e.slice(1)]),w=oa*U.length/kt(b),A=Math.abs($t(s-U.at(U.length)[2]))/ll,C=w-.4*A,_=.34,P=N=>{if(N<f){let x0=Math.max(0,(N-h)/i),g0=o(N),[D0,Z]=[g0.x,g0.z].map((U0,H0)=>U0-D[H0]*W0(y0(N/h))+(b[H0]-z[H0])*i*x0*x0/2);return{x:D0,z:Z,yaw:g0.yaw,walk:0}}if(N<S){let[x0,g0]=T(N);return{x:x0,z:g0,yaw:m.yaw+$t(g-m.yaw)*W0((N-f)/E),walk:0}}let Q=y0((N-S)/w),[H,e0,n0]=U.at(U.length*(1-(1-Q)**oa)),a0=Math.min(1,kt(b)/l/1.3*(1-Q)**(oa-1));return{x:H,z:e0,yaw:n0+$t(s-n0)*W0(y0((N-S-C)/A)),walk:a0,sways:a0*W0(y0((N-S-.3)/.25))}},L={begin:S,end:S+C+A,period:_,first:We.after[0]-.03/_,at:P,unit:l,runs:1,lands:!0},[q,k]=[$e(t,L,c,Ge),$e(t,L,c,Ge,n)],W=sr(t,r),$=fa(r,E,{first:{height:0,pitch:0},last:N=>k(N).stance,leaves:nr(r),touches:[0,1,2,3].map(N=>Ro(N,N<2?0:1,L)),before:(N,Q,H)=>W(N,Q,H,lr(t,o(Q),P(Q),0,l)[N]),after(N,Q,H){let{feet:e0,slope:n0,walk:a0}=k(Q);return ra(t,N,H,n0,a0,e0[N])}});return{at:P,off:f,lands:S,lasts:L.end+.75*_,bears:N=>N<$.lasts?{y:n,...$.at(N)}:ir(t,q(N))}}var $0=(t,o=0,n=1)=>Math.min(n,Math.max(o,t)),mt=t=>t*t*(3-2*t),Kt=(t,o,n)=>t+(o-t)*n,ur=t=>t-2*Math.PI*Math.round(t/(2*Math.PI)),dr=(t,o,n,e,s)=>o+(e-o)*mt(t)+t*(1-t)*((1-t)*n-t*s),il=(t,o,n)=>Math.min(t,o)-(n>0?Math.max(0,n-Math.abs(t-o))**2/(4*n):0),_t={heel:-.08,ball:.105,toe:.185},mr=.09,fl=.1,pr=.092,hl=.8303,vr=[.002,.002],ul={on:.27,round:.21},dl=.35,ml=.82,pl=.3,vl=.62,xl=.26,gl=.042,Ml=.017,wl=.032,Je=.05,yl=.07,bl=9,je=.02,xr=.06,El=.04;function Al(t,o,n,e,s){let c=[0,.3333333333333333,.6666666666666666,1].map(l=>{let r=Kt(_t.heel,_t.toe,l);return[r,e(t+Math.sin(n)*r*s,o+Math.cos(n)*r*s)/s]}),a=Math.atan2(c[0][1]-c[3][1],_t.toe-_t.heel);return{x:t,z:o,yaw:n,y:Math.max(...c.map(([l,r])=>r+Math.tan(a)*l)),slope:a}}function _o(t){let o=t>0?Kt(_t.ball,_t.toe,mt($0(t/.3))):_t.heel,[n,e]=[Math.cos(t),Math.sin(t)];return{up:mr*n+o*e,ahead:o+mr*e-o*n}}function ha({x:t,z:o,yaw:n,y:e,slope:s},c,a){let{up:l,ahead:r}=_o(c),h=(l*Math.sin(s)+r*Math.cos(s))*a;return{x:t+Math.sin(n)*h,z:o+Math.cos(n)*h,y:e+l*Math.cos(s)-r*Math.sin(s),yaw:n,pitch:s+c}}function Fl(t,{x:o,z:n,yaw:e},s,c,a){let[l,r]=t.map((h,i)=>{let f=i?-pr:pr,m=h.x-o-Math.cos(e)*f*s,v=h.z-n+Math.sin(e)*f*s;return h.y+Math.sqrt(Math.max(.01,(hl-c)**2-(m*m+v*v)/(s*s)))});return il(l,r,a)}function Mr({from:t,prints:o,leads:n,unit:e,floor:s,hurdles:c}){let a=[t,t,...o],l=o.length,r=(L,q)=>Math.hypot(L[0]-q[0],L[1]-q[1])/e,h=a.map((L,q)=>q<2?0:$0(r(L,a[q-1])/.6)),i=o.map((L,q)=>{let k=c.find(({x:W})=>(W-L[0])*(W-a[q][0])<0);return{over:k,takes:k?k.takes:ul[r(L,a[q])<dl?"round":"on"]}}),f=[],m=[];i.reduce((L,{takes:q,over:k},W)=>(f[W]=L,m[W]=L+q*ml,k?m[W]:L+q),xr);let v=a.map(([L,q,k],W)=>{let $=((W+n)%2?-1:1)*(fl-(W>l-1?0:.028*h[W]))*e;return Al(L+Math.cos(k)*$,q-Math.sin(k)*$,k,s,e)}),M=L=>a[L].map((q,k)=>(q+a[L+1][k])/2),y=[[xr/2,...M(0)],...i.map((L,q)=>[m[q],...M(q+1)])],x=m[l-1]+El,g=L=>{let[q,k,W]=la(y,$0(L,y[0][0],m[l-1]),[0,0,0],[0,0,0]),$=i.findIndex((N,Q)=>L<m[Q]);return{x:q,z:k,yaw:W,walk:L<=0||$<0?0:Kt($?Math.max(h[$+1],h[$+2]):0,$<l-1?Math.max(h[$+2],h[$+3]):0,mt($0((L-($?m[$-1]:0))/(m[$]-($?m[$-1]:0)))))}},E=L=>.2+(vl-.2)*h[L+1],S=L=>Math.min(xl,f[L]),z=L=>pl*h[L+2],D=(L,q)=>{let k=L<2?1/0:q-m[L-2],W=L<l?$0(1-(f[L]-q)/S(L)):0;return ha(v[L],(L<2?0:-z(L-2)*(1-mt($0(k/.12))))+(L<l?E(L)*W*W:0),e)},b=L=>mt($0(L/.36))*mt($0((1-L)/.36)),T=(L,q,k)=>{let W=m[L]-f[L],[$,N,{over:Q}]=[E(L),-z(L),i[L]],[H,e0]=[ha(v[L],$,e),ha(v[L+2],N,e)],n0=Math.hypot(e0.x-H.x,e0.z-H.z)/e,a0=(_o($).ahead-_o($*(1-.02/S(L))**2).ahead)/.02*W,x0=Q?mt($0((q-.14)/.78)):dr(q,0,Math.min(1,a0/Math.max(.05,n0)),1,0),g0=dr(q,$,Math.min(1.6,2*$*W/S(L)),N,0)-(Q?.35*Math.sin(Math.PI*q)**2:0),D0=Kt(v[L].slope,v[L+2].slope,mt(q)),[Z,U0,H0]=[Kt(H.x,e0.x,x0),Kt(H.z,e0.z,x0),H.yaw+ur(e0.yaw-H.yaw)*mt(q)],lt=Kt(H.y,e0.y,x0)-Kt(_o($).up,_o(N).up,x0),Be=gl*Math.sin(Math.PI*q)**2+(Q?(Q.high+.045)*mt($0(q/.3))*mt($0((1-q)/.34)):0);return{x:Z,z:U0,y:lt+k*b(q)+_o(g0).up+Be,yaw:H0,pitch:D0+g0,sunk:Math.max(...[_t.heel,0,_t.ball,_t.toe].map(io=>s(Z+Math.sin(H0)*io*e,U0+Math.cos(H0)*io*e)/e+Math.tan(D0)*io))-lt}},U=i.map((L,q)=>Array.from({length:17},(k,W)=>.1+.05*W).reduce((k,W)=>Math.max(k,T(q,W,0).sunk/b(W)),0)),w=(L,q)=>{let k=(L+n)%2-2;for(;k+2<l&&f[k+2]<=q;)k+=2;return k<0||q>=m[k]?D(k+2,q):T(k,(q-f[k])/(m[k]-f[k]),U[k])},A=Array.from({length:Math.ceil(x/je)+1},(L,q)=>{let k=Math.min(x,q*je),W=mt($0(k/.2))*mt($0((x-k)/.2));return Fl([w(0,k),w(1,k)],g(k),e,vr[0]+vr[1]*W,.03*W)}),C=A.map((L,q)=>A.reduce((k,W,$)=>Math.min(k,W+bl/2*((q-$)*je)**2),1/0)),_=C.map((L,q)=>{let k=Math.min(4,q,C.length-1-q),[W,$]=[0,0];for(let N=-k;N<=k;N++){let Q=k+1-Math.abs(N);W+=Q*C[q+N],$+=Q}return W/$}),P=L=>{let q=$0(L/je,0,_.length-1),k=Math.min(_.length-2,Math.floor(q));return Kt(_[k],_[k+1],q-k)};return{lasts:x,at(L){let q=g(L),k=[w(0,L),w(1,L)],W=e0=>e0<l-1?f[e0+1]:x+Je,$=f.findIndex((e0,n0)=>L>=e0-Je&&L<W(n0)-Je),N=$<0?0:(($+n)%2?1:-1)*Math.sin(Math.PI*$0((L-f[$]+Je)/(W($)-f[$])))*(.35+.65*q.walk),Q=((k[0].x-k[1].x)*Math.sin(q.yaw)+(k[0].z-k[1].z)*Math.cos(q.yaw))/e,H=i.findIndex((e0,n0)=>e0.over&&L>f[n0]&&L<m[n0]);return{...q,feet:k,hips:P(L),lead:ur(g(L+.24).yaw-q.yaw)*mt($0(L/.24)),sway:Ml*N,list:wl*N,twist:-yl*$0(Q/.6,-1,1),swing:Q,lifts:H<0?0:i[H].over.high*Math.sin(Math.PI*(L-f[H])/(m[H]-f[H]))}}}}var da=(t,o)=>[t[1]*o[2]-t[2]*o[1],t[2]*o[0]-t[0]*o[2],t[0]*o[1]-t[1]*o[0]],zl=(t,o)=>t[0]*o[0]+t[1]*o[1]+t[2]*o[2],xo=(t,o)=>t.map(n=>n*o),kl=(t,o)=>t.map((n,e)=>n+o[e]),po=(t,o)=>t.map((n,e)=>n-o[e]),vo=t=>xo(t,1/(Math.hypot(...t)||1)),ua=(t,o)=>Array.from({length:9},(n,e)=>t[e/3|0]*o[e%3]+t[(e/3|0)+3]*o[e%3+3]+t[(e/3|0)+6]*o[e%3+6]),gr=(t,o,n,e)=>{let[s,c]=[da(t,o),da(n,e)];return Array.from({length:9},(a,l)=>n[l/3|0]*t[l%3]+e[l/3|0]*o[l%3]+c[l/3|0]*s[l%3])};function wr(t,o,n,e,{at:s,yaw:c,pitch:a,knee:l}){let r=t.bone(o),h=[r[0],r[1],r[2],r[4],r[5],r[6],r[8],r[9],r[10]],i=$=>[0,1,2].map(N=>h[N]*$[0]+h[N+3]*$[1]+h[N+6]*$[2]),f=po(i(po(s,[r[3],r[7],r[11]])),e[0]),[m,v]=[po(e[1],e[0]),po(e[2],e[1])],[M,y]=[Math.hypot(...m),Math.hypot(...v)],x=$0(Math.hypot(...f),Math.abs(M-y)+.02,M+y-1e-4),g=vo(f),E=i([Math.sin(l),0,Math.cos(l)]),S=vo(po(E,xo(g,zl(E,g)))),z=Math.acos($0((M*M+x*x-y*y)/(2*M*x),-1,1)),D=kl(xo(g,Math.cos(z)),xo(S,Math.sin(z))),b=vo(po(xo(g,x),xo(D,M))),T=vo(da(S,g)),U=$=>vo(po([1,0,0],xo($,$[0]))),[w,A]=[vo(m),vo(v)],[C,_]=[gr(w,U(w),D,T),gr(A,U(A),b,T)],[P,L,q,k]=[Math.cos(a),Math.sin(a),Math.cos(c),Math.sin(c)],W=ua(h,[q,k*L,k*P,0,P,-L,-k,q*L,q*P]);t.orient(n[0],C),t.orient(n[1],ua(C,_)),t.orient(n[2],ua(_,W))}var Er=t=>Math.min(1,Math.max(0,t)),Tl=t=>t*t*(3-2*t),P0=(t,o,n)=>Tl(Er((n-t)/(o-t))),go=(t,o,n,e)=>e<o?P0(t,o,e):1-P0(o,n,e),oo=7,de=.72,Ve=3,yr=.85,Sl=[[1.83,1.05],[1.68,.79],[1.665,.56],[1.785,.425]],Cl=[[1.77,-.03],[1.68,.38],[1.69,.77]],Dl=[[1.86,-.2],[1.915,.005]],ma=.55,br=.09,Il=.16;function pa([t,o],n,e,s,c,{speed:a,period:l,unit:r}){let h=e[e.length-1],i=Math.atan2(s[0]-h[0],s[1]-h[1]),f=Qs([[t,o],...e],{speed:a,from:n,to:i}),m=c+f.lasts;return{end:m+Zs*l,yaw:i,at:h,roam:{begin:c,end:1/0,period:l,first:tr(c,m,l),at:v=>f.at(v-c),unit:r},walk:(v,M)=>Object.assign(M,f.at(v-c))}}function Ar(t,o,n,e,{speed:s,period:c,unit:a}){let l=b=>b.map(([T,U])=>[t*T,U]),r=!!o.w,i=!!o.c?pa(o.g,n,l(Sl),o.c,.45,{speed:s.g,period:c.g,unit:a}):null,f=i?i.end+.4:0,m=i?Math.hypot(o.c[0]-i.at[0],o.c[1]-i.at[1]):0,v=i?[i.at[0]+Math.sin(i.yaw)*.14,i.at[1]+Math.cos(i.yaw)*.14]:[o.g[0]+Math.sin(n)*.17,o.g[1]+Math.cos(n)*.17],M=null,y=1/0;if(r){let b=l(i?Dl:Cl),T={speed:s.w*yr,period:c.w/yr,unit:a},U=pa(o.w,n,b,v,0,T);M=pa(o.w,n,b,v,Math.max(.55,f+Ve*de-U.end-.2),T),y=M.end+.12}let x=i?{yaw:i.yaw,at:i.at}:{yaw:n,at:o.g},g=y+.3,E=g+.72,S=r&&(M.at[0]-x.at[0])*Math.cos(x.yaw)-(M.at[1]-x.at[1])*Math.sin(x.yaw)>0?1:-1,z=f+(r?Ve:oo)*de,D={w(b,T){M.walk(b,T);let U=go(y-.16,y+.12,y+.85,b);T.prowl=P0(M.end-2.2,M.end-1.2,b)*(1-P0(y+.5,y+1.2,b)),T.lunge=U,T.jaws=go(y-.22,y-.02,y+.1,b)*.6-P0(y,y+.1,b)*(1-P0(y+.5,y+.8,b))*.12,T.shake=P0(y+.1,y+.2,b)*(1-P0(y+.45,y+.6,b)),T.sniff=go(E+.35,E+.9,E+2.4,b),T.ahead=(.09*U-.05*P0(y+.5,y+1.1,b))/a,T.notice=P0(0,.4,b)*(1-P0(M.end-2.4,M.end-1.6,b))},g(b,T){if(i){i.walk(b,T);let P=Math.min((r?Ve:oo)-1e-6,Math.max(0,(b-f)/de)),L=P%1,q=b>f&&b<z?1:0,[k,W]=[e[Math.max(0,Math.floor(P)-1)],e[Math.floor(P)]],$=P0(0,.18,L),N=1-q*$*(1-P0(.3,.5,L));T.graze=P0(i.end-.15,f,b)*(1-P0(z,z+.6,b)),T.low=(P/oo)**.8,T.aim=-(k[0]+(W[0]-k[0])*$),T.reach=m-(k[2]+(W[2]-k[2])*$)-.022*N,T.height=k[1]+(W[1]-k[1])*$+.02*N,T.gape=q*go(0,.17,.3,L),T.tug=q*go(.26,.42,.66,L),T.chew=Math.max(q*P0(.5,.62,L),P0(z,z+.4,b))*(r?1-P0(y-.1,y,b):1),T.ahead=.035*T.low*T.graze/a}if(!r)return;let U=Er((b-g)/(E-g)),w=Math.max(0,b-E),A=b>E?.09*Math.exp(-7*w)*Math.abs(Math.sin(14*w)):0,C=Math.min(1.53,Math.PI/2*U**2.3)-A;T.startle=go(y-.55,y-.2,g+.3,b),T.away=S,T.graze*=1-P0(y-.5,y-.15,b),T.buckle=go(y,y+.25,E,b),T.fall=S*Math.max(0,C),T.slump=P0(E-.1,E+.45,b);let _=br*(1-Math.cos(C))+ma*Math.sin(C)*(1-.12*U);T.aside=-S*_,T.sunk=Math.max(ma*Math.cos(C)+br*Math.sin(C),Il)-ma},c(){}};return{end:r?E+2.6:z+.8,told:r?E+.25:f+2.2*de,pose:(b,T,U)=>D[b](T,U),roams:{w:M&&M.roam,g:i&&i.roam},eaten(b){if(!i||b<=f)return 0;let T=Math.min(r?Ve:oo,(b-f)/de),U=Math.floor(T);return U+(T>U?P0(.2,.32,T-U):0)},from:i?Math.atan2(i.at[0]-o.c[0],i.at[1]-o.c[1]):0}}var va=(t,o)=>o.map(n=>Math.max(t,((t*(2.0404*n-.3324)-4.7951*n+.6417)*t+2.7552*n+.6903)*t));function Ye(t,o,n){let e=Math.imul(t,374761393)+Math.imul(o,668265263)+Math.imul(n,1274126177);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function b0(t,o,n){let e=Math.floor(t),s=Math.floor(o),c=Math.floor(n),a=t-e,l=o-s,r=n-c,h=a*a*(3-2*a),i=l*l*(3-2*l),f=r*r*(3-2*r),m=(M,y,x)=>M+(y-M)*x,v=M=>m(m(Ye(e,s,M),Ye(e+1,s,M),h),m(Ye(e,s+1,M),Ye(e+1,s+1,M),h),i);return m(v(c),v(c+1),f)*2-1}function xa(t){let o=t.reduce((a,l)=>a+l.positions.length/3,0),n=new(o>65535?Uint32Array:Uint16Array)(t.reduce((a,l)=>a+l.indices.length,0)),e=(a,l,r)=>{if(!t.some(f=>f[a]))return null;let h=new Float32Array(o*l).fill(r),i=0;return t.forEach(f=>{f[a]&&h.set(f[a],i*l),i+=f.positions.length/3}),h},s=0,c=0;return t.forEach(a=>{for(let l=0;l<a.indices.length;l++)n[c+l]=a.indices[l]+s;s+=a.positions.length/3,c+=a.indices.length}),{positions:e("positions",3,0),normals:e("normals",3,0),indices:n,extra:e("extra",t[0].extra.length/(t[0].positions.length/3),0),skin:e("skin",4,1),flow:e("flow",3,0),open:e("open",1,1),dense:e("dense",1,0)}}var Ma=.4,me=.02,Q0=1024,Ll=[[-.01,1,1.5,.14,.0034],[-.002,.6,1.2,.19,.0046],[.008,.32,.98,.23,.0056],[.034,.18,.8,.255,.0056],[.084,.26,.7,.225,.0048],[.142,.36,.64,.17,.0039],[.2,.42,.6,.115,.0031],[.252,.44,.56,.07,.0024]],Fr=.0025,ga=160;function Rl(t){let o=to(t),n=[],e=.004,s=new Uint16Array(ga*ga),c=[[],[],[],[]],a=0;function l([f,m,v,M,y,x,g,E]){let S=Math.max(3,Math.round(y/e)),z=[99,13,6.5,99][g],D=++a,b=g?A=>1-.97*A:A=>(.55+.45*Math.exp(-A*6))*(1-.72*A),T=z*(.7+.6*o()),U=o()<.5?1:-1,w=v;for(let A=0;A<S;A++){let C=A/S;w+=(x(C)-w)*.14+o.normal()*(g?.04:.006);let _=f+Math.sin(w)*e,P=m+Math.cos(w)*e,L=M*b(C),q=Math.floor((P+me)/Fr)*ga+Math.floor((_+Ma/2)/Fr),k=s[q];if(n.push(f,m,_,P,L,M*b((A+1)/S)),g>1&&k&&k!==D&&(k!==E||A>5))return;if(s[q]=s[q]||D,f=_,m=P,g&&g<3&&A>T){let W=U*(.75+.35*o()),$=w;c[g+1].push([f,m,w+W,L*(g===1?.46:.6),(g===1?.13:.06)*(.6+.8*o())*(1-.4*C),N=>$+W*(1-.35*N),g+1,D]),w-=U*.13,U=-U,T=A+z*(.7+.6*o())}}}l([0,-me,0,.0125,.37,f=>.05*Math.sin(f*5),0,0]);let r=n.slice(),h=f=>r[Math.min(r.length-6,6*Math.max(0,Math.round((f+me)/e)))];[1,-1].forEach(f=>{Ll.forEach(([m,v,M,y,x])=>{let g=m+(f<0?.015:0)+.006*o(),E=.92+.16*o();c[1].push([h(g)+f*.002,g,f*v,x,y*(.92+.16*o()),S=>f*(v+(M*E-v)*S),1,1])})});let i=0;return c.forEach((f,m)=>{i=m===3?n.length/6:i;for(let v=0;v<f.length;v++)l(f[v])}),{strokes:new Float32Array(n),coarse:i}}var wa=`
const float PIECE = ${Ma.toFixed(3)};
const float BELOW = ${me.toFixed(3)};
`,Bl=`${B0}
in vec2 vUv;
layout(location = 0) out vec4 outColor;
uniform float uHead;
${wa}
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
`,Pl=`${B0}
layout(location = 0) in vec4 aEnds;
layout(location = 1) in vec2 aWidths;
out vec2 vPoint;
flat out vec4 vEnds;
flat out vec2 vWidths;
${wa}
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
`,_l=`${B0}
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
`,Ul=`${B0}
in vec2 vUv;
layout(location = 0) out vec4 outColor;
uniform sampler2D uHeights;
${wa}
float height(vec2 uv) {
vec3 h = textureLod(uHeights, uv, 0.0).rgb;
return (mix((h.r - 0.5), 0.0, 0.6 * h.b) + h.g) * 12.0;
}
void main() {
vec2 e = 1.0 / vec2(${2*Q0}.0, ${Q0}.0);
float texel = PIECE * 1000.0 / ${Q0}.0;
vec2 slope = vec2(height(vUv + vec2(e.x, 0.0)) - height(vUv - vec2(e.x, 0.0)), height(vUv + vec2(0.0, e.y)) - height(vUv - vec2(0.0, e.y))) / (2.0 * texel);
vec3 h = textureLod(uHeights, vUv, 0.0).rgb;
outColor = vec4(clamp(slope * 0.5 + 0.5, 0.0, 1.0), h.b, h.r);
}
`;function zr(t,o=3){let{gl:n}=t,e=Rl(o);n.activeTexture(n.TEXTURE15);let s=V0(n,{width:2*Q0,height:Q0,internalFormat:n.RGBA8,format:n.RGBA,type:n.UNSIGNED_BYTE,filter:n.LINEAR_MIPMAP_LINEAR}),c=[t.link(Ft,Bl),t.link(Pl,_l),t.link(Ft,Ul,{uHeights:15})];return n.bindTexture(n.TEXTURE_2D,null),t.once(()=>ql(t,e,s,c)),s}function ql({gl:t,caps:o},{strokes:n,coarse:e},s,c){t.activeTexture(t.TEXTURE15);let a=V0(t,o.floatTargets?{width:2*Q0,height:Q0,internalFormat:t.RGBA16F,format:t.RGBA,type:t.HALF_FLOAT,filter:t.NEAREST}:{width:2*Q0,height:Q0,internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE,filter:t.NEAREST}),l=[Mt(t,a),Mt(t,s)],r=St(t,t.ARRAY_BUFFER,n),h=_s(t,[{buffer:r,location:0,size:4,stride:24,offset:0,divisor:1},{buffer:r,location:1,size:2,stride:24,offset:16,divisor:1}]),i=t.createVertexArray(),f=t.getExtension("EXT_texture_filter_anisotropic");t.disable(t.DEPTH_TEST),t.disable(t.CULL_FACE),t.disable(t.BLEND),t.bindFramebuffer(t.FRAMEBUFFER,l[0]),[1,0].forEach((m,v)=>{t.viewport(v*Q0,0,Q0,Q0),t.useProgram(c[0].program),t.uniform1f(c[0].uniforms.uHead,m),t.bindVertexArray(i),t.drawArrays(t.TRIANGLES,0,3)}),t.enable(t.BLEND),t.blendEquation(t.MAX),t.useProgram(c[1].program),t.bindVertexArray(h),[e,n.length/6].forEach((m,v)=>{t.viewport(v*Q0,0,Q0,Q0),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,m)}),t.blendEquation(t.FUNC_ADD),t.disable(t.BLEND),t.viewport(0,0,2*Q0,Q0),t.bindFramebuffer(t.FRAMEBUFFER,l[1]),t.useProgram(c[2].program),t.bindTexture(t.TEXTURE_2D,a),t.bindVertexArray(i),t.drawArrays(t.TRIANGLES,0,3),t.bindTexture(t.TEXTURE_2D,s),t.generateMipmap(t.TEXTURE_2D),f&&t.texParameterf(t.TEXTURE_2D,f.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,t.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindVertexArray(null),l.forEach(m=>t.deleteFramebuffer(m)),c.forEach(m=>t.deleteProgram(m.program)),t.deleteVertexArray(h),t.deleteVertexArray(i),t.deleteBuffer(r),t.deleteTexture(a),t.enable(t.DEPTH_TEST),t.enable(t.CULL_FACE)}var Nl=[0,.131,0],Ol=.117,Hl=1.07,Xe=.2,kr=[[.02,.245,.085,.066],[-.07,.19,.095,.062],[.075,.175,.09,.066],[0,.16,.085,.074],[-.05,.255,0,.092],[.075,.235,-.02,.098],[-.01,.215,-.075,.118]];var Gl=`
uniform sampler2D uLeaf;
const vec4 BITE[${oo}] = vec4[](${kr.map(t=>`vec4(${t.map(o=>o.toFixed(4)).join(", ")})`).join(", ")});
const vec3 HEAD = vec3(${Nl.map(t=>t.toFixed(4)).join(", ")});
float torn(vec3 d) {
return 0.075 * (sin(d.x * 7.0 + 1.3) * sin(d.y * 6.0 + 0.4) + 0.6 * sin(d.z * 11.0 + d.y * 9.0));
}


float bitten(vec3 p, float grown, int but) {
float taken = uColor[15].r;
float d = 1.0;
for (int k = 0; k < ${oo}; k++) {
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
vec3 q = (vLocal - HEAD) / vec3(1.0, ${Hl.toFixed(3)}, 1.0);
float r = length(q);
float wave = noise3(vLocal * 42.0) * 0.011 + noise3(vLocal * 95.0) * 0.004;
float layers = (r + wave) / 0.0068;

float wide = fwidth(layers);
if (r > ${(Ol-.006).toFixed(4)} || bitten(vLocal, 1.0, int(vSkin.x + 0.5)) < 0.0) {
discard;
}


vec3 up = vec3(0.0, ${Math.cos(Xe).toFixed(4)}, ${(-Math.sin(Xe)).toFixed(4)});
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
float cut = 1.0 - smoothstep(0.012, 0.016, dot(vLocal - HEAD, vec3(0.0, ${Math.cos(Xe).toFixed(4)}, ${(-Math.sin(Xe)).toFixed(4)})) + HEAD.y);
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
`;var Uo={bites:kr.map(([t,o,n])=>[t,o,n]),look:{skin:Gl,coat:!0,samplers:{uLeaf:10}},create(t,o){let{gl:n}=t,e=null,s=et(t,o,{...Uo.look,twoSided:!0,bind(){n.activeTexture(n.TEXTURE10),n.bindTexture(n.TEXTURE_2D,e)}}),{draw:c,gpu:a,scale:l}=s,r=[1,1,1],h=0;return s.skeleton([[1,0,[0,0,0]],[2,1,[0,0,0]]]),s.scale=(i,f,m)=>{r.splice(0,3,i,f,m),l(i,f,m)},s.gpu=()=>{a(),e=zr(t)},s.bite=(i,f=0)=>{h=i,s.material(15,{color:[i,Math.cos(f),Math.sin(f)]}),s.pose(2,0,f,0)},s.draw=i=>{if(i==="shadow"&&h>0){let f=h/oo;l(r[0]*(1-.3*f),r[1]*(1-.66*f),r[2]*(1-.3*f)),c(i),l(...r)}else c(i)},s.bite(0),s},dress(t,o){let n=o?.9:1;t.material(0,{color:[n,n,n],roughness:.36}),t.material(1,{color:[n,n,n],roughness:.45}),t.material(2,{color:[n,n,n],roughness:.42}),t.material(3,{color:[.62*n,.72*n,.36*n],roughness:.6})}};var It=Do(1,22,14);var u0=(t,o)=>[t[0]+o[0],t[1]+o[1],t[2]+o[2]],i0=(t,o)=>[t[0]*o,t[1]*o,t[2]*o],nt=(t,o)=>t[0]*o[0]+t[1]*o[1]+t[2]*o[2],at=(t,o)=>[t[1]*o[2]-t[2]*o[1],t[2]*o[0]-t[0]*o[2],t[0]*o[1]-t[1]*o[0]],z0=t=>i0(t,1/(Math.hypot(...t)||1)),o0=(t,o,n)=>[t[0]+(o[0]-t[0])*n,t[1]+(o[1]-t[1])*n,t[2]+(o[2]-t[2])*n],Qe=t=>[-t[0],t[1],t[2]],pt=t=>Math.min(1,Math.max(0,t)),B=(t,o,n)=>{let e=pt((n-t)/(o-t));return e*e*(3-2*e)};var pe=1.8,Tr=(t,o=0)=>(1-Math.min(1,Math.abs(t))**pe)*(1+o*t);function Mo([t,o,n],e,s){let c=[e-t*t*e,-o*t*e,-n*t*e],a=Math.hypot(...c),[l,r,h]=c.map(v=>v/a),i=[(o*h-n*r)*e,(n*l-t*h)*e,(t*r-o*l)*e],f=Math.cos(s),m=Math.sin(s);return[[t,o,n],[l*f+i[0]*m,r*f+i[1]*m,h*f+i[2]*m],[i[0]*f-l*m,i[1]*f-r*m,i[2]*f-h*m]]}var h0={length:1.7,beam:.55,sheer:.22,rise:.11,keel:-.24,rocker:.25,thickness:.025,floor:-.143},_0={seat:-.38,oarlocks:-.68,cabbage:[-1.36,.085],cargo:.8,high:.2,wide:.11,lift:.09};function qo(t){return h0.beam*Math.max(0,1-Math.abs(t)**2.4)**.62}var Ze=(t,o)=>Math.sin((t/o-.5)*Math.PI);function wo(t,o,n){let{length:e,sheer:s,rise:c,keel:a,rocker:l}=h0,r=Math.max(0,qo(t)-n),h=s+c*t*t,i=a*(1-l*t*t)+n;return[e*t,h-(h-i)*Math.sin(o)**1.5,r*Math.cos(o)]}var Cr=`
float hullSide(vec2 p) {
float u = clamp(p.x / ${h0.length.toFixed(4)}, -1.0, 1.0);
float sheer = ${h0.sheer.toFixed(4)} + ${h0.rise.toFixed(4)} * u * u;
float keel = ${h0.keel.toFixed(4)} * (1.0 - ${h0.rocker.toFixed(4)} * u * u);
float down = pow(clamp((sheer - p.y) / (sheer - keel), 0.0, 1.0), 1.3333);
return ${h0.beam.toFixed(4)} * pow(max(0.0, 1.0 - pow(abs(u), 2.4)), 0.62) * sqrt(max(0.0, 1.0 - down));
}
`;function Wl(t){return Math.max(0,qo(t/h0.length)-h0.thickness)}function Ea(t){let o=_0.oarlocks/h0.length;return[_0.oarlocks,h0.sheer+h0.rise*o*o+_0.lift,t*(qo(o)-h0.thickness/2)]}function Dr(t,o){let{sheer:n,rise:e,keel:s,rocker:c,thickness:a}=h0,l=n+e*t*t,r=(l-o)/(l-s*(1-c*t*t)-a);return r>=1?0:Math.max(0,qo(t)-a)*Math.cos(Math.asin(Math.max(0,r)**(1/1.5)))}function $l(){let t=ve(),o=40,n=[];for(let e=0;e<=o;e++){let s=-1.45+2.9*e/o,c=Dr(s/h0.length,h0.floor)*.97,a=h0.floor,l=h0.floor-.012;n.push([t.vertex([s,a,c],[0,1,0]),t.vertex([s,a,-c],[0,1,0]),t.vertex([s,a,c],[0,0,1]),t.vertex([s,l,c],[0,0,1]),t.vertex([s,a,-c],[0,0,-1]),t.vertex([s,l,-c],[0,0,-1])])}for(let e=0;e<o;e++){let[s,c]=[n[e],n[e+1]];t.quad(s[0],c[0],c[1],s[1],[0,1,0]),t.quad(s[2],c[2],c[3],s[3],[0,0,1]),t.quad(s[4],c[4],c[5],s[5],[0,0,-1])}return t.geometry()}function ve(){let t=[],o=[],n=[];return{vertex(e,s){return t.push(e[0],e[1],e[2]),o.push(s[0],s[1],s[2]),t.length/3-1},quad(e,s,c,a,l){let r=y=>[t[y*3],t[y*3+1],t[y*3+2]],[h,i,f]=[r(e),r(s),r(c)],m=[i[0]-h[0],i[1]-h[1],i[2]-h[2]],v=[f[0]-h[0],f[1]-h[1],f[2]-h[2]],M=[m[1]*v[2]-m[2]*v[1],m[2]*v[0]-m[0]*v[2],m[0]*v[1]-m[1]*v[0]];M[0]*l[0]+M[1]*l[1]+M[2]*l[2]>=0?n.push(e,s,c,e,c,a):n.push(e,c,s,e,a,c)},geometry(){return{positions:new Float32Array(t),normals:new Float32Array(o),indices:t.length/3>65535?new Uint32Array(n):new Uint16Array(n),extra:null}}}}function Sr(t,o){let s=ve(),c=[],a=.001;for(let l=0;l<=56;l++){let r=Ze(l,56),h=[];for(let i=0;i<=18;i++){let f=Math.PI*i/18,m=wo(r,f,t),v=wo(Math.min(1,r+a),f,t).map((S,z)=>S-wo(Math.max(-1,r-a),f,t)[z]),M=wo(r,Math.min(Math.PI,f+a),t).map((S,z)=>S-wo(r,Math.max(0,f-a),t)[z]),y=[M[1]*v[2]-M[2]*v[1],M[2]*v[0]-M[0]*v[2],M[0]*v[1]-M[1]*v[0]],x=(h0.sheer+h0.keel)/2,g=[0,m[1]-x,m[2]],E=Math.hypot(...y)||1;y=y.map(S=>S/E),y[1]*g[1]+y[2]*g[2]<0===o&&(y=y.map(S=>-S)),h.push({index:s.vertex(m,y),n:y})}c.push(h)}for(let l=0;l<56;l++)for(let r=0;r<18;r++){let h=c[l][r],i=h.n;s.quad(h.index,c[l+1][r].index,c[l+1][r+1].index,c[l][r+1].index,i)}return s.geometry()}function Kl(){let o=ve();return[0,Math.PI].forEach(n=>{let e=null;for(let s=0;s<=56;s++){let c=Ze(s,56),a=o.vertex(wo(c,n,0),[0,1,0]),l=o.vertex(wo(c,n,h0.thickness),[0,1,0]);e&&o.quad(e[0],a,l,e[1],[0,1,0]),e=[a,l]}}),o.geometry()}function Jl(t){let{length:o,beam:n,sheer:e,rise:s,thickness:c}=h0,a=ve(),l=24,r=Wl(1.5),h=m=>o*(1-((Math.abs(m)+c)/n)**(1/.62))**(1/2.4),i=m=>e+s*(m/o)**2-.003,f=null;for(let m=0;m<=l;m++){let v=-1+2*m/l,M=h(v*r),y=Math.min(M,1.6-.1*v*v),x=[-t,0,0],g=[a.vertex([t*M,i(M),v*r],[0,1,0]),a.vertex([t*y,i(y),v*r],[0,1,0]),a.vertex([t*y,i(y),v*r],x),a.vertex([t*y,i(y)-.024,v*r],x)];f&&(a.quad(f[0],g[0],g[1],f[1],[0,1,0]),a.quad(f[2],g[2],g[3],f[3],x)),f=g}return a.geometry()}var Aa={mesh(){let{length:t,sheer:o,rise:n,keel:e,rocker:s}=h0,c=h=>{let i=[];for(let f=0;f<=48;f++){let m=Ze(f,48);i.push([t*m,o+n*m*m+.012,h*(qo(m)+.008)])}return zt(i,i.map(()=>.016),8)},a=Dr((Math.abs(_0.seat)+_0.wide)/t,h0.floor+_0.high-.032),l=[[Sr(0,!0),{},[0,0]],[Sr(h0.thickness,!1),{},[0,1]],[Kl(),{},[0,3]],[c(1),{},[0,3]],[c(-1),{},[0,3]],[$l(),{},[0,2]],[Vn(_0.wide,.016,a,.008,2),{at:[_0.seat,h0.floor+_0.high-.016,0]},[0,6]]];[-1,1].forEach(h=>{let i=e*(1-s)-.03,f=o+n+.055;l.push([Jl(h),{},[0,3]],[Vn(.03,(f-i)/2,.02,.009,2),{at:[h*(t+.012),(f+i)/2,0]},[0,5]])});let r=[];for(let h=0;h<=16;h++){let i=-1+2*h/16;r.push([t*i,e*(1-s*i*i)-.01,0])}return l.push([zt(r,r.map(()=>.02),6),{},[0,3]]),[-1,1].forEach(h=>{let[i,f,m]=Ea(h);l.push([zt([[i,f-_0.lift,m],[i,f-.036,m]],[.012,.01],6),{},[0,4]],[$s(.036,.006,20,6),{at:[i,f,m],turn:[Math.PI/2,0,0]},[0,4]])}),Ct(l)},lid(){let o=ve(),n=null;for(let e=0;e<=56;e++){let s=Ze(e,56),c=h0.sheer+h0.rise*s*s-.012,a=Math.max(0,qo(s)-h0.thickness),l=o.vertex([h0.length*s,c,a],[0,1,0]),r=o.vertex([h0.length*s,c,-a],[0,1,0]);n&&o.quad(n[0],l,r,n[1],[0,1,0]),n=[l,r]}return Ct([[o.geometry(),{},[0,0]]])}},yo={end:-.456,grip:-.406,blade:1.45,mesh(){return Ct([[zt([[0,0,yo.end+.019],[0,0,-.33]],[.019,.019],20),{},[0,1]],[zt([[0,0,-.33],[0,0,.45],[0,0,1.24]],[.022,.024,.019],20),{},[0,0]],[zt([[0,0,-.06],[0,0,.09]],[.028,.028],20),{},[0,1]],[It,{at:[0,0,yo.blade],scale:[.01,.078,.25]},[0,0]]])}},Fa={joints:{tail:[0,0,-.07,0,1,0]},mesh(){let o=[[uo([[0,-.085],[.012,-.075],[.026,-.045],[.032,-.005],[.028,.035],[.017,.065],[0,.085]],18,1.2),{scale:[.72,1,1],turn:[Math.PI/2,0,0]},[0,0]],[It,{at:[0,-.011,.004],scale:[.02,.02,.064]},[0,1]],[It,{at:[0,.017,-.098],scale:[.004,.028,.017],turn:[.65,0,0]},[1,2]],[It,{at:[0,-.017,-.098],scale:[.004,.028,.017],turn:[-.65,0,0]},[1,2]],[It,{at:[0,.031,-.004],scale:[.003,.016,.03],turn:[-.35,0,0]},[0,2]]];return[1,-1].forEach(n=>{o.push([It,{at:[.021*n,-.012,.028],scale:[.013,.003,.016],turn:[0,0,.5*n]},[0,2]],[It,{at:[.0175*n,.007,.052],scale:.0058},[0,3]])}),Ct(o)}};function Ir(){let n=[0,.012,0],e=[0,1,0],s=[];for(let i=0;i<=30;i++){let f=.275+i/30*(2*Math.PI-.55),m=Math.sin(f),v=Math.cos(f);n.push(m*.86,.008,v*.86,m,.05,v),e.push(0,1,0,-m*.35,.94,-v*.35)}for(let i=0;i<30;i++){let f=1+i*2,m=f+2;s.push(0,f,m,f,f+1,m,m,f+1,m+1)}let c={positions:new Float32Array(n),normals:new Float32Array(e),indices:new Uint16Array(s)},a=mo(.42,.13,-.45,-.25,0,4,3).sheet,l=mo(.34,.11,-.5,-.25,0,4,3).sheet,r=[.12,.03,-.16],h=[[c,{},[0,0]],[It,{at:[r[0],.09,r[2]],scale:[.08,.06,.08]},[2,0]]];for(let i=0;i<8;i++)h.push([a,{at:r,turn:[1.05,i/8*2*Math.PI,0]},[1,0]]);for(let i=0;i<6;i++)h.push([l,{at:r,turn:[.5,i/6*2*Math.PI+.4,0]},[1,0]]);return Ct(h)}var jl=[0,.25,.5,.75,1],Vl=[0,.3,1],No=24,za=.04,Yl=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aRoot;
layout(location = 4) in vec4 aSkin;
layout(location = 5) in vec4 aFlow;
layout(location = 6) in vec4 aLight;
layout(location = 7) in vec4 aDark;
layout(location = 8) in vec4 aHang;
${Hs}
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
`,Xl=`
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



float hair = step(mix(0.12, 0.4, uHard), alpha);
if (shared(vec2(hair)).x < 0.01) {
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
among();
if (hair < 0.5) {
discard;
}
}
`;function Lr(t){let o=t.flatMap(e=>[-1,e,0,1,e,0]),n=t.flatMap((e,s)=>[s*2,s*2+1]);return{positions:new Float32Array(o),normals:new Float32Array(o.length),indices:new Uint16Array(n),extra:null}}var Ql=(t,o)=>{let n=Math.round(t.extra[o*4]);return{bones:n,bone:t.extra[o*4+2]>.5?n>>4:n&15,weight:t.extra[o*4+2],material:Math.round(t.extra[o*4+1])&15}},Rr=(t,o)=>{let n=va(o,t.map(e=>Math.min(.94,e/2.6)));return t.map((e,s)=>e*n[s])};function Zl(t,o,n){let[e,s,c]=[o[n]*3,o[n+1]*3,o[n+2]*3],a=[t[s]-t[e],t[s+1]-t[e+1],t[s+2]-t[e+2]],l=[t[c]-t[e],t[c+1]-t[e+1],t[c+2]-t[e+2]];return Math.hypot(a[1]*l[2]-a[2]*l[1],a[2]*l[0]-a[0]*l[2],a[0]*l[1]-a[1]*l[0])/2}function*Oo(t,o,n,e=1,s=0){let c=to(e),{positions:a,indices:l,dense:r}=t,h=l.length/3,i=new Float64Array(h+1);for(let b=0;b<h;b++){let T=r[l[b*3]]+r[l[b*3+1]]+r[l[b*3+2]];i[b+1]=i[b]+(T>0?Zl(a,l,b*3)*T:0)}let f=new Uint32Array(n);for(let b=0,T=0;b<n;b++){let U=(b+c())/n*i[h];for(;T<h-1&&i[T+1]<U;)T+=1;f[b]=T}for(let b=n-1;b>0;b--){let T=Math.floor(c()*(b+1)),U=f[b];f[b]=f[T],f[T]=U}let m=Br(t,o,f,e),v=[];for(let b=0;b<n;b+=12)v.push(m(b)),b%768===0&&(yield);let M=v.filter(b=>b).map(({place:b,out:T,s:U})=>({place:b,out:T,length:U.length*(.85+.35*c()),flow:ti(U.flow,T,(c()-.5)*2*U.stray),tone:c(),rise:.6+.8*c(),curl:c()-.5,plain:U.plain})),y=M.filter((b,T)=>T%5===0&&!b.plain).map(({...b})=>b);for(let b=0;b<M.length;b++){let T=M[b];if(!T.plain&&ka(b,e+1)(0)<.7){let U=1/0;for(let w of y){let A=_r(w.place,T.place,T.flow);A<U&&(U=A,T.tone=w.tone)}}b%64===0&&(yield)}let x=[0,1,2].map(b=>M.reduce((T,U)=>Math.min(T,U.place[b]),1/0)-za),g=[0,1,2].map(b=>Math.floor((M.reduce((T,U)=>Math.max(T,U.place[b]),-1/0)-x[b])/za)+2),E=new Int32Array(g[0]*g[1]*g[2]).fill(-1),S=new Int32Array(M.length);M.forEach(({place:b},T)=>{let[U,w,A]=Pr(b,x,g),C=U+g[0]*(w+g[1]*A);S[T]=E[C],E[C]=T});let z={data:new Float32Array(n*No),count:n,grown:0,seed:e,plan:{on:f,first:v,leaders:M,low:x,size:g,heads:E,next:S}},D=bo(t,o,z);for(;z.grown<Math.min(n,s);)D(Math.min(n,s,z.grown+64)),yield;return z}function Br(t,o,n,e){let{positions:s,normals:c,indices:a,open:l}=t;return r=>{let h=n[r]*3;for(let i=0;i<8;i++){let f=ka(r,e+101*(i+1)),m=Math.sqrt(f(1)),v=[1-m,m*(1-f(2)),m*f(2)],M=U=>[0,1,2].map(w=>U[a[h]*3+w]*v[0]+U[a[h+1]*3+w]*v[1]+U[a[h+2]*3+w]*v[2]),y=M(s),x=M(c),g=Math.hypot(...x)||1,E=x.map(U=>U/g),{bones:S,bone:z,weight:D,material:b}=Ql(t,a[h+(v[0]>v[1]&&v[0]>v[2]?0:v[1]>v[2]?1:2)]),T=o(y,E,z,b);if(T){if(l){let U=v[0]*l[a[h]]+v[1]*l[a[h+1]]+v[2]*l[a[h+2]];T.light=Rr(T.light,U),T.dark=Rr(T.dark,U)}return{place:y,out:E,s:T,bones:S,weight:D,under:f(3)<T.under}}}return null}}function bo(t,o,n){let{data:e,seed:s,plan:{on:c,first:a,leaders:l,low:r,size:h,heads:i,next:f}}=n,m=Br(t,o,c,s);function v(M){let y=M%12?m(M):a[M/12];if(!y)return;let{place:x,out:g,s:E,bones:S,weight:z,under:D}=y,[b,T,U]=Pr(x,r,h),{flow:w}=E,A=null,C=1/0,_=1/0;for(let a0=0;a0<27;a0++){let x0=b+a0%3-1+h[0]*(T+Math.floor(a0/3)%3-1+h[1]*(U+Math.floor(a0/9)-1));for(let g0=i[x0];g0>=0;g0=f[g0]){let D0=l[g0],Z=_r(D0.place,x,w);Z<_&&D0.out[0]*g[0]+D0.out[1]*g[1]+D0.out[2]*g[2]>.5&&(_=Math.max(Z,C),Z<C&&(_=C,C=Z,A=D0))}}let P=Math.min(.92,Math.max(.08,E.mean)),L=ka(M,s),q=E.length*(.8+.4*L(1)),k=w,{light:W,dark:$,lift:N}=E,Q=E.width*(.75+.5*L(2)),H=L(3),e0=(E.bend??.3)*(L(4)-.5);if(A){let a0=E.clump*Math.min(1,Math.max(0,1.8-C/q)),x0=Math.min(1,Math.max(0,(C/Math.max(_,1e-6)-.45)/.55));k=wt(w.map((Z,U0)=>Z+((A.place[U0]+A.flow[U0]*A.length-x[U0])/q-Z)*a0),g);let g0=E.plain?.45:.8;H=H<g0?A.tone:(H-g0)/(1-g0),N*=A.rise*(1-.35*x0),e0+=.35*A.curl;let D0=1-E.clump*.95*x0*x0;W=W.map(Z=>Z*D0),$=$.map(Z=>Z*D0)}let n0=H**(1/P-1);if(E.mixed!==void 0)$=$.map(a0=>a0*(.65+.7*H)*(D?.8:1)),n0=64/63+Math.min(1,Math.max(0,E.mixed+(E.mixed&&.5*(L(8)-.5)))),q*=D?.75:1;else if(D){let a0=W.map((x0,g0)=>(E.plain?.93:.62)*$[g0]**(1-P)*x0**P);W=a0,$=a0,q*=.72,N*=.5,Q*=1.35,n0=1}else E.plain&&(W=W.map((a0,x0)=>$[x0]**(1-n0)*a0**n0),$=W);!D&&L(5)<.07&&(q*=1.3,N*=1.7,Q*=.55),e.set([...x,q,...g,Q,...k,L(6),...W,S,...$,z,N*(.8+.4*L(7)),E.hang,e0,Math.round(n0*63)*64+Math.round(P*63)+Math.min(.98,E.deep)],M*No)}return(M,y=1/0)=>{let x=performance.now()+y;for(;n.grown<M;)if(v(n.grown),n.grown+=1,n.grown%16===0&&performance.now()>x)return}}var Pr=(t,o,n)=>t.map((e,s)=>Math.min(n[s]-2,Math.max(1,Math.floor((e-o[s])/za))));function _r(t,o,n){let[e,s,c]=[t[0]-o[0],t[1]-o[1],t[2]-o[2]],a=e*n[0]+s*n[1]+c*n[2];return Math.sqrt(Math.max(0,e*e+s*s+c*c-.86*a*a))}function ka(t,o){return n=>{let e=Math.imul(t*8+n+o*65537,2654435761);return e=Math.imul(e^e>>>15,2246822519),e=Math.imul(e^e>>>13,3266489917),((e^e>>>16)>>>0)/4294967296}}function ti(t,o,n){let e=Math.cos(n),s=Math.sin(n),c=[t[0]*e+(o[1]*t[2]-o[2]*t[1])*s,t[1]*e+(o[2]*t[0]-o[0]*t[2])*s,t[2]*e+(o[0]*t[1]-o[1]*t[0])*s];return wt(c,o)}function wt(t,o){let n=t[0]*o[0]+t[1]*o[1]+t[2]*o[2],e=[t[0]-n*o[0],t[1]-n*o[1],t[2]-n*o[2]],s=Math.hypot(...e);return s>1e-4?e.map(c=>c/s):[0,-1,0]}var Eo=.16,oi=2;function Ho(t,o,n,e=o.count){let{gl:s}=t,c=null,a=1,l=!1,r=0,h=0;return{dim(i){a=i},complete(i){o.data=i,o.plan=null,n=f=>{o.grown=f}},gpu(){let i=St(s,s.ARRAY_BUFFER,o.data),f={buffer:i,stride:No*4,attributes:[3,4,5,6,7,8].map((m,v)=>({location:m,size:4,offset:v*16}))};c={buffer:i,near:ot(s,Lr(jl),f),far:ot(s,Lr(Vl),f),program:t.program({vertex:Yl,fragment:Xl})}},grow(i,{place:f,scale:m}){let{eye:v,projection:M}=t.camera;r=t.renderHeight*.5*M[5]*m[0]/Math.max(.1,Math.hypot(v[0]-f[0],v[1]-f[1],v[2]-f[2])),h=Math.min(o.count,Math.ceil(e*Math.min(1,Math.max(Eo,r/850))*(i==="reflection"?.34:1)));let y=i==="color",x=o.grown;x<h&&(n(h,l?oi*(y?1:.5):1/0),s.bindBuffer(s.ARRAY_BUFFER,c.buffer),s.bufferSubData(s.ARRAY_BUFFER,x*No*4,o.data,x*No,(o.grown-x)*No),o.grown<h&&t.redraw()),l=l||y},draw(i,{rig:f,tint:m,flash:v,glow:M,rim:y}){let{program:x,uniforms:g}=c.program.color,E=i==="reflection",S=Math.min(h,o.grown),z=r<150||E;s.useProgram(x),Ws(s,g,f),s.uniform3fv(g.uTint,m),s.uniform1f(g.uFlash,v),s.uniform1f(g.uGlow,M),s.uniform3fv(g.uRim,y),s.uniform1f(g.uDim,a),s.uniform1f(g.uHard,E?1:0),s.uniform1f(g.uWide,Math.sqrt(e/S)*(z?1.08:1)),s.disable(s.CULL_FACE),s.enable(s.SAMPLE_ALPHA_TO_COVERAGE),Us(s,z?c.far:c.near,S),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.enable(s.CULL_FACE)}}}var xe=.38,it=[Math.sin(xe),-Math.cos(xe),0],ft=[Math.cos(xe),Math.sin(xe),0],Jt=[.185,1.415,-.01],eo=u0(Jt,i0(it,.29)),jt=u0(eo,i0(it,.255)),Go=[0,1.657,0];var Vt={at:t=>u0(Go,[.0318*t,0,.0655]),radius:.0121,axis:t=>z0([.03*t,-.03,1]),slant:.05},Wo=[[1,0,[0,.95,0]],[2,1,[0,1.06,-.01],.06],[3,2,[0,1.5,-.005],.035],[4,2,Jt,.05],[5,4,eo,.03,1],[6,2,Qe(Jt),.05],[7,6,Qe(eo),.03,1],[8,1,[.092,.92,0],.05],[9,8,[.098,.49,.012],.035],[10,1,[-.092,.92,0],.05],[11,10,[-.098,.49,.012],.035],[12,9,[.1,.09,-.005],.02],[13,11,[-.1,.09,-.005],.02],[14,5,jt,.015,1],[15,7,Qe(jt),.015,1]],tn=(t,o)=>{let n=at(o,t);return[Math.atan2(n[2],o[2]),-Math.asin(Math.max(-1,Math.min(1,t[2]))),Math.atan2(t[1],t[0])]};var Ur=[{at:[.091,.0315,.001],bones:[.043,.026,.0235],thick:[.0108,.0099,.0088,.0077],bent:[.42,.98,1.26],lean:-.03,closes:[.01,.84,.06]},{at:[.0955,.0105,.004],bones:[.048,.03,.0245],thick:[.0112,.0102,.009,.0079],bent:[.5,1.18,1.5],lean:0,closes:[.27,.75,.16]},{at:[.0905,-.0112,.003],bones:[.044,.028,.0245],thick:[.0106,.0096,.0085,.0074],bent:[.58,1.34,1.68],lean:.05,closes:[.17,.56,.19]},{at:[.08,-.0305,-.002],bones:[.035,.02,.021],thick:[.0094,.0084,.0074,.0066],bent:[.62,1.4,1.74],lean:.12,closes:[-.26,.5,-.24]}],qr={points:[[.016,.02,-.009],[.056,.0445,-.0175],[.089,.0545,-.0285],[.115,.0545,-.0415]],thick:[.0145,.0122,.0112,.0092],closes:[[-.017,.035,.023],[.097,-.085,.213],[-.228,-.079,-.455]]},Nr={beyond:.09,out:-.0335,askew:.21,end:.05},Or={beyond:.085,out:-.017},Hr=(t,o)=>[Math.cos(t),o,-Math.sin(t)].map(n=>n/Math.hypot(1,o)),ei=[...Ur.map(({at:t,bones:o,thick:n,bent:e,lean:s,closes:c})=>{let a=[t];return o.forEach((l,r)=>a.push(a[r].map((h,i)=>h+Hr(e[r],s)[i]*l))),{points:a,thick:n,closes:c.map(l=>[0,l,0]),opens:e.map((l,r)=>[0,-.55*(l-(e[r-1]??0)),0])}}),{...qr,opens:[[0,0,.2],[0,0,.1],[0,0,0]]}];var Ta=t=>{let o=ei.flatMap(n=>n[t].slice(0,3)).map(n=>`vec3(${n.map(e=>e.toFixed(4)).join(", ")})`);return`vec3[${o.length}](${o.join(", ")})`},on=t=>`vec3(${t.map(o=>o.toFixed(5)).join(", ")})`,Gr=`
const vec3 JOINTS[15] = ${Ta("points")};
const vec3 CLOSES[15] = ${Ta("closes")};
const vec3 OPENS[15] = ${Ta("opens")};
vec3 turned(vec3 v, vec3 axis, float angle) {
return v * cos(angle) + cross(axis, v) * sin(angle) + axis * dot(axis, v) * (1.0 - cos(angle));
}
void reshape(inout vec3 p, inout vec3 n) {
if (aFlow.z < 4.0 || uShape == vec2(0.0)) {
return;
}

vec3 side = vec3(p.x < 0.0 ? -1.0 : 1.0, 1.0, 1.0);
mat3 hand = mat3(${on(it)}, vec3(0.0, 0.0, 1.0), ${on(ft)});
vec3 q = (p * side - ${on(jt)}) * hand;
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
p = (hand * q + ${on(jt)}) * side;
n = (hand * m) * side;
}
`;var Wr=t=>(o,n,e)=>u0(t,u0(i0(it,o),[ft[0]*e,ft[1]*e,n])),Eh=Wr(eo),Ah=Wr(jt);var ai=[0,0,1],Fh=tn(ft,ai);var Wh=2*Math.PI;var $h=uo([[0,0],[.0088,0],[.0092,.0012],[.0082,.0026],[.0062,.002],[.0045,.0024],[0,.0029]],20,.5);var Yh=2*Math.PI;var ge={outer:.0131,inner:.0153,upper:.0041,lower:.0048,skew:[-.17,.2],around:72,floor:t=>(t<0?.8:.17)*Math.min(1,Math.abs(t))**6,rows:[[-4e-4,1e-4,10],[3e-4,9e-4,10],[.0011,.0014,10],[.0011,.0014,11],[.0026,.0016,11],[.0043,.0014,11],[.0062,.0012,11],[.0082,.001,11]],laid:[[[0,0],[0,0],[0,0],[0,0],[.45,2e-4],[.95,25e-5],[1,25e-5],[1,-.0012]],[[0,0],[0,0],[0,0],[0,0],[1,2e-4],[1,-.0012],[1,-.002],[1,-.0025]]],hole:[.004,.0015]};function ii(t,o){let[n,e,s]=Mo(Vt.axis(o),o,Vt.slant),c=u0(t,i0(Vt.at(o),-1)),[a,l,r]=[e,s,n].map(f=>nt(c,f)),h=a<0?ge.inner:ge.outer,i=(l>0?ge.upper:ge.lower)*Tr(a/h,ge.skew[l>0?0:1]);return[a,l,r,Math.abs(a)<h?Math.abs(l)-i:Math.hypot(Math.abs(a)-h,l)]}var rn=(()=>{let t=z0([.08,.965,-.24]),o=wt(z0([.9,0,.42]),t);return{at:[.0715,-.0145,-.0135],back:at(t,o),up:t,out:o}})(),Vr=t=>[rn.back,rn.up,rn.out].map(o=>nt(u0(t,i0(rn.at,-1)),o));var Yr=([t,o,n])=>{let e=t/.0258;if(n<.074||e>=1)return 0;let s=-.0674+(.0074-.0016*Math.exp(-((t/.0035)**2)))*(1-e*e),c=-.0676-.009*(1-e*e);return B(9e-4,-9e-4,Math.max(o-s,c-o))},fi=([t,o,n],e)=>{let s=-.034-.03*B(.018,.074,n)+.05*B(.022,.012,n),c=-.08-.046*B(-.02,.04,n),a=n>.074?B(.0145,.0235,t+e*.001)+B(-.0775,-.0875,o+e*.001)+.8*B(.009,.003,t)*B(-.0755,-.0795,o):1;return B(.007,-.011,o-s+e*.005)*B(-.008,.008,o-c+e*.007)*B(-.008,.002,n+e*.004)*Math.min(1,a)*(1-Yr([t,o,n]))},hi=([t,o,n],e)=>n<.072?0:B(.0015,-.0015,o+.0492+.3*t+e*.002)*B(-.0695,-.066,o+.1*t)*B(.036,.031,t)*(1-.9*Yr([t,o,n])),ui=([t,o,n],e)=>{let[s,c]=Vr([t,o,n]);return B(-.088,-.066,o+.3*t+e*.006)*B(.033,.018,n-.3*Math.max(0,o-.016)+e*.005)*Math.max(B(-.012,-.022,n),B(-.008,.002,o+e*.003))*B(.085,.07,o)*B(.85,1.1,Math.hypot((s-.002)/.0155,(c-.003)/.0295))},Xr=([t,o])=>{let n=(t-.0115)/.044;return[n,(o-.0166-.0048*B(-.1,.68,n)+.0072*B(.6,1.05,n))/(.0047-.0027*B(.35,1,n))]},di=t=>{let[o,n]=Xr(t);return t[2]<.04?0:B(-.08,.2,o)*B(1.06,.8,o)*Math.exp(-(Math.abs(n)**2.8))},mi=t=>[Math.abs(t[0]),t[1]-Go[1],t[2]-Go[2]],pi=t=>b0(t[0]*150,t[1]*150,t[2]*150);var vi=[.125,.069,.04],xi=[.21,.092,.038],gi=[.5,.42,.34];function Sa(t,o,n,e){if(n===5||n===7){let D=[n===5?it[0]:-it[0],it[1],0],b=[n===5?ft[0]:-ft[0],ft[1],0],T=B(-.5,.35,nt(o,b));return T>.1&&t[1]<1.12&&t[1]>.915?{density:.1*T,under:0,length:.017,width:17e-5,lift:.14,hang:.05,stray:.6,clump:0,bend:.6,flow:wt(u0(D,i0([0,0,-1],.5)),o),light:[.5,.32,.18],dark:[.24,.135,.075],mean:.5,plain:!0,deep:1,skin:[1,1,1,0]}:null}if(n!==3||e!==0&&e!==11&&e!==10)return null;let s=t[0]<0?-1:1,c=mi(t),[a,l,r]=c,h=pi(t),i=b0(t[0]*45,t[1]*45+9,t[2]*45),f=(D,b,T=1)=>{let U=o0(vi,xi,pt(.35+.9*b0(t[0]*900,t[1]*900,t[2]*900)));return{under:.25*T,hang:.12,stray:.35,plain:!0,mixed:pt(b*(1+.6*i)),light:gi,dark:i0(U,1.5-.5*T),mean:.5,skin:[1,1,1,0],...D,deep:(D.deep??.55)*T+.95*(1-T),clump:(D.clump??.3)*T,width:D.width*(.35+.65*T),length:D.length*(.6+.4*B(.1,.8,T)),flow:wt(D.flow,o)}};if(e===10||e===11){let[,D,b]=Mo(Vt.axis(s),s,Vt.slant),[T,U,w,A]=ii(t,s),C=U>0;return w>0&&(e===11||C)&&A<.0013&&A>3e-4&&T>-.012&&T<.0126?f({density:C?8*B(-.012,-.007,T)*B(.013,.01,T):3,length:C?.0018+7e-4*B(-.002,.008,T)-8e-4*B(.0085,.0126,T):.0018,width:C?1e-4:7e-5,lift:C?2.4:1.4,hang:C?-1.3:.1,clump:0,stray:.25,under:0,deep:1,flow:u0(i0(b,-1),i0(D,T*40)),dark:[.055,.034,.024]},0):null}let[m,v,M,y]=[fi(c,h),hi(c,h),ui(c,h),di(c)],x=Math.max(m,v,M,y);if(x<.12)return null;if(y===x){let[D,b]=Xr(c);return f({density:2*y,length:.009-.0015*pt(D),width:32e-5,lift:.22,hang:.03,clump:.12,stray:.35,under:.1,deep:.85,flow:o0([.5*s,.85,0],[s,.5-.42*b-.85*B(.45,1,D),-.35*pt(D)],B(-.02,.3,D))},.12,y)}if(v===x)return f({density:1.9*v,length:.011+.004*B(.01,.025,a),width:45e-5,lift:.26,stray:.4,bend:.5,flow:[s*(.22+34*a),-1,0]},.26,v);if(m>=M){let D=B(.035,.012,a)*B(-.07,-.09,l),b=B(-.045,-.02,l),T=B(.016,.006,a)*B(-.094,-.082,l);return f({density:1.6*m**1.1,length:(.012+.006*D)*(1-.45*b)*(1-.35*T),width:5e-4,lift:.36-.1*b+.5*T,hang:.16,clump:.3,stray:.7,bend:.8,flow:o0([.12*s+.35*i,-1,.28+.25*D],[.08*s+.3*i,-.35,.95],B(-.25,-.85,o[1])*B(-.09,-.105,l))},.2+.42*D+.2*b,m)}let g=B(.03,-.075,l),[E,S]=Vr(c),z=B(.034,.02,Math.abs(E+.004))*B(.062,.046,S)*B(-.03,-.015,S);return f({density:(1+.8*g)*M**1.1,length:.021-.0135*g-.008*Math.max(.8*z,B(-.005,.02,r)),width:55e-5-2e-4*g,lift:.16,hang:.06,clump:.35-.25*g,stray:.35,flow:o0(o0([0,-1,-.42],[0,-.75,-.85],B(-.02,.02,r)),o0([0,-1,-.05],[0,-.16,-1],B(.012,.032,S)),z)},.14+.36*B(-.03,.01,r),M)}var cn=`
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
`,$o=`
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
`,Ca=t=>`vec3(${t.map(o=>o.toFixed(5)).join(", ")})`,Ko=(t,o,n,e)=>{let[s,c,a]=Mo(t,1,o);return`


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
vec3 ray = refract(-vec3(dot(w, ${Ca(c)}), dot(w, ${Ca(a)}), dot(w, ${Ca(s)})), n, 1.0 / 1.336);
vec3 from = e * (1.0 + 0.09 * dome);
vec2 met = from.xy + ray.xy * (${n.toFixed(3)} - from.z) / min(ray.z, -0.2);
return mix(met, e.xy, smoothstep(${(e*.92).toFixed(3)}, ${(e*1.04).toFixed(3)}, length(e.xy)));
}
`};var ln=t=>`vec3(${t.map(o=>o.toFixed(4)).join(", ")})`,Qr=`${$o}${Ko(Vt.axis(1),Vt.slant,.83,.475)}
const vec3 EYES = ${ln(Go)};
const vec3 ARM = ${ln(it)};
const vec3 OUT = ${ln(ft)};
const vec3 SHOULDER = ${ln(Jt)};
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
`;var Zr=48e3;var yt={skeleton:Wo,hips:.93,arm:{shoulder:Jt,elbow:eo,wrist:jt,along:it,back:ft,held:Nr,palm:Or},coat:(t,o=Zr*Eo)=>Oo(t,Sa,Zr,5,o),look:{skin:Qr,coat:!0,shape:Gr},create(t,o,n){let e=Ho(t,n,bo(o,Sa,n)),s=et(t,o,{...yt.look,hair:e});return s.skeleton(Wo),s.hair=e,s},dress(t,o,n=[.44,.09,.02]){let e=o?.88:1,s=l=>l.map(r=>r*e),c=o?[.72,.455,.33]:[.93,.48,.3],a=(l,r,h,i={})=>t.material(l,{color:s(r),roughness:h,...i});t.hair.dim(e),[0,11,12].forEach(l=>t.material(l,{color:c,roughness:.52})),t.material(10,{color:c,roughness:.4}),t.material(13,{color:[c[0]*1.05,c[1]*1.15,c[2]*1.2],roughness:.3}),a(1,n,.95,{sheen:.35}),a(2,[1,1,1],.9,{sheen:.12}),a(3,[1,1,1],.4,{glow:o?.06:0}),a(4,[1.35,.8,.29],.62,{sheen:.1}),a(5,[.075,.035,.025],.75,{sheen:.2}),a(6,[.15,.072,.036],.5),a(7,[.03,.027,.025],.8),a(8,[.75,.52,.25],.35,{metalness:1}),a(9,[1,.86,.66],.9,{sheen:.2}),a(14,[.42,.27,.13],.8),a(15,[.3,.2,.12],.35)}};var Gu=2*Math.PI,Da=9e4,Ia=[0,.795,.555],no=1.36,ao=[Math.cos(.22),Math.sin(.22)],La=([t,o,n])=>[t,o*ao[0]-n*ao[1],o*ao[1]+n*ao[0]],ec=([t,o,n])=>[t,o*ao[0]+n*ao[1],n*ao[0]-o*ao[1]],Ra=(t,o,n)=>u0(Ia,i0(La([t,o,n]),no)),yi=([t,o,n])=>i0(ec([t,o-Ia[1],n-Ia[2]]),1/no),Me={at:t=>Ra(.0425*t,.0015,0),radius:.0141*no,axis:t=>z0([.86*t,.05,.5]),slant:.34},fn={outer:.0088*no,inner:.0112*no,upper:.0043*no,lower:.0041*no,rows:[[-2e-4,1e-4,10],[6e-4,.0012,10],[.0022,.002,10],[.0022,.002,11],[.0042,.0022,11],[.0072,.0016,11],[.0098,8e-4,11],[.0122,4e-4,11],[.0146,4e-4,11],[.0172,-.003,11]]},bi=[[1,[.93,.33,-.13],[.3,-.12,.94]],[-1,[.78,.07,.5],[-.35,-.02,.92]]].map(([t,o,n])=>{let e=z0(o),s=wt(z0(n),e);return{side:t,at:[.045,.012,-.044],out:e,open:s,wide:at(s,e)}}),Ei=[[.0058,-.0292,.1412],[.0098,-.0246,.1405],[.0146,-.0222,.1366],[.0172,-.0196,.13]],Ai=[[-.0425,.043],[-.0482,.053],[-.0512,.068],[-.0524,.086],[-.0522,.104],[-.0508,.12],[-.0498,.142]],Jo=[[1,0,[0,.55,0]],[2,1,[0,.6,.31],.08],[3,2,[0,.775,.415],.05],[4,3,Ra(0,-.046,-.04),.012],[5,1,[.078,.46,.255],.06],[6,5,[.07,.212,.24],.025],[7,1,[-.078,.46,.255],.06],[8,7,[-.07,.212,.24],.025],[9,1,[.085,.63,-.265],.045],[10,9,[.093,.425,-.205],.05],[13,10,[.078,.262,-.34],.025],[11,1,[-.085,.63,-.265],.045],[12,11,[-.093,.425,-.205],.05],[14,12,[-.078,.262,-.34],.025],[15,1,[0,.69,-.385],.03]];var Fi=(t,o,n)=>[0,1,2].map(e=>t[e]**(1-n)*o[e]**n),we=[[3.1,2.3,1.45],[2.35,1.68,1.03],.6],ye=[[2.2,1.3,.66],[.8,.45,.2],.5],zi=[[.62,.34,.17],[.2,.105,.05],.45],ki=[.98,.55,.42],jo=(t,o,n)=>[o0(t[0],o[0],n*n),o0(t[1],o[1],Math.min(1,1.5*n)),t[2]+(o[2]-t[2])*n],Ti=[[.285,.675,.03,.03,.55],[.36,.7,.09,.1,.42],[-.06,.755,.17,.06,.62],[.12,.69,.13,.04,.4],[.04,.64,.17,.05,.22],[-.27,.735,.1,.045,.42],[-.41,.625,.045,.075,.5],[-.375,.5,.03,.12,.4],[.2,.345,.022,.045,.5],[.02,.385,.075,.022,.28],[.06,.29,.06,.02,.3]];function Si(t,o){return pt(Ti.reduce((n,[e,s,c,a,l])=>n+l*Math.exp(-(((o-e)/c)**2)-((t-s)/a)**2),0)*(.9+.3*b0(o*34+5,t*20,2)+.4*b0(o*150,t*60,4)))}var tc=(t,o)=>o.slice(1).reduce((n,e,s)=>{let c=o[s],a=e.map((r,h)=>r-c[h]),l=pt(a.reduce((r,h,i)=>r+h*(t[i]-c[i]),0)/a.reduce((r,h)=>r+h*h,0));return Math.min(n,Math.hypot(...a.map((r,h)=>t[h]-c[h]-r*l)))},1/0);function Ci(t,o,n,e,s,c){if(s===15){let w=B(-.39,-.47,n);return{density:e[2]<-.75?0:19,under:.2,width:.0012,lift:.17,hang:.22+.14*w,clump:.55,length:.066+.045*w,flow:[.2*c,-.05-.5*B(.1,-.6,e[1]),-1],paint:jo(we,jo(ye,zi,.7*B(-.2,-.8,e[1])*(1-w)),.62-.2*w),pink:0,deep:.9,stray:.1,plain:!0}}let a=s>=5&&s<=14,l=s<=8,r=a?B(l?.24:.28,.42,o):1,h=a?B(0,-.6,e[0]*c):0,i=B(-.2,-.75,e[2]),f=!a&&(s===2||n>.3)?1:0,m=pt((o-.32)/.4),v=B(.7,.98,e[1])*(f?.4:1),M=a?0:B(-.35,-.85,e[1]),y=a?0:B(-.12,-.3,n),x=B(.25,.8,e[2]),g=a?0:B(.425,.385,o+.02*b0(n*30,1,8))*B(.14,.05,n)*B(-.24,-.18,n),E=o0(o0([0,-1,-.28],[0,-.74,-.68],B(.1,.6,m)),[.2*c,-.25,-.97],B(.55,.95,e[1]));f&&(E=o0(o0([0,-.88,-.46],[0,-.7,-.72],B(.3,.9,e[1])),[.1*c,-1,0],x)),E=o0(o0(E,[.1*c,-.5,-.87],M),[0,-1,-.22],g*B(-.95,-.7,e[1])),a&&(E=o0([0,-1,l?-.06:.04],l?[0,-1,-.25]:E,r));let S=a?0:Math.exp(-(((n-.285)/.02)**2)-((o-.668)/.022)**2),z=a&&l?.85*B(.25,.8,e[2])*B(.165,.185,o)*B(.255,.235,o):0,D=a&&!l?.6*i*B(.2,.24,o)*B(.32,.28,o):0,b=a?B(.062,.05,o):0,T=.06+.08*b0(t*c*21,o*21,n*21),U=Math.max(a&&!r?0:Si(o,n)*r,z,D,.35*b)+T*(a?1-.4*r:.6);return{density:5.4+3.4*(1-r)+.8*f+.6*g+9*b,under:.22,width:.001-2e-4*(1-r)+3e-4*g,lift:.07+.03*v+.05*i*(a?r:0)+.08*b+.05*g,hang:.02+.12*M+.12*g,clump:.36-.2*(1-r)+.1*g+.3*S,length:.0085+(.0195+.006*v+.006*y)*r+.013*i*r*(a&&!l?1:0)+.026*g+.006*M+.009*b,flow:E,paint:jo(we,ye,pt(U)),pink:.35*h+.25*M+.2*g,deep:.93-.4*S,stray:.09+.08*g+.3*S,plain:!0}}function Di(t,o,n,e,s,c,a,l){let{at:r,out:h,wide:i}=bi[a>0?0:1],f=u0([o,n,e],i0(r,-1)),m=nt(f,h),v=nt(f,i),M=o>.047&&m>.004?B(.004,.018,m):0,y=B(.45,1,Math.hypot((m-.042)/.041,v/.0148));if(l===12)return{density:2.4+8*y,under:0,length:.017,width:6e-4,lift:.16,hang:.02,clump:.45,paint:jo(ye,we,.4+.6*y),pink:0,deep:.85,stray:.2,lobe:y,flow:La(h.map((H0,lt)=>(lt?1:a)*(H0-(v>0?.3:-.3)*i[lt]))),plain:!0};if(l===5)return{density:s[1]<-.7?0:26,under:.15,length:.042,width:.0012,lift:.02,hang:.05,clump:.75,flow:[0,-1,.16],paint:jo(we,ye,.08+.2*B(.62,.57,t[1])),pink:0,deep:.88,stray:.03,plain:!0};let x=l===11,[g,E,S]=Mo(Me.axis(a),a,Me.slant),z=u0(t,i0(Me.at(a),-1)),[D,b,T]=[E,S,g].map(H0=>nt(z,H0)),U=D<0?fn.inner:fn.outer,w=(b>0?fn.upper:fn.lower)*(1-Math.min(1,Math.abs(D)/U)**pe),A=T>0?Math.hypot(Math.max(0,Math.abs(b)-w),Math.max(0,Math.abs(D)-U)):1,C=B(.03,-.05,e),_=B(.02,.035,o)*B(-.01,-.04,n),P=B(.022,.038,n)*B(-.012,-.035,e)*B(.036,.022,o),L=o0([.35*a,.12,-1],[.15*a,-.5,-.86],_);L=o0(L,b>0?[.4*a,.8,-.6]:[.3*a,-.8,-.5],B(.014,.002,A));let q=tc([n,e],Ai);L=o0(L,[.12*a,e>.09?0:.2,-1],e>.04?B(.012,.004,q):0);let k=.0072+.0055*C+.004*_+.012*P,W=7e-4+2e-4*C,$=13-3*C,N=.1+.1*P;k*=(.45+.55*B(0,.014,A))*(1-.35*B(.08,.12,e))*(.4+.6*Math.max(B(.002,.013,q),B(.07,.055,e))),M&&(L=o0(L,h.map((H0,lt)=>lt?H0:H0*a),M),k=.0085,W=7e-4,$=12,N=.12);let Q=e>.03&&(c===4?s[1]>.45:s[1]<-.8),H=A*(1-.35*B(0,-.012,D)-.15*B(0,.006,b)),e0=e>.12?tc([o,n,e],Ei):1,n0=e>.12&&n<-.027&&n>-.0512&&c===3?Math.max(0,o-.0012-.1*(n+.05)):1,a0=Math.min(e0,n0+.002),x0=H<(x?.0046:.009)||Q||a0<.0042||e>.045&&q<.0024,g0=e>.042?B(.0026,9e-4,q):0,D0=Math.max(B(.004,.001,H),B(.0058,.0034,a0),g0),Z=Math.max(B(.0036,.002,e0),.75*g0),U0=Math.max(B(.015,.003,H),.4*B(.095,.125,e),.9*B(.011,.005,a0));return{density:x0?0:$*(1-.45*U0),under:.26,length:k,width:W,lift:N,hang:0,clump:.3+.1*C,flow:La(L),paint:jo(we,ye,.2+.14*b0(t[0]*40,t[1]*40,t[2]*40)+.12*C),pink:.2+.75*U0,deep:.94,stray:.1,plain:!0,moist:D0,dim:Z}}function oc(t,o,n,e){if(e!==0&&e!==5&&e!==11&&e!==12)return null;let s=t[0]<0?-1:1,c=n===3||n===4,[,a,l]=c?yi(t):t,r=c?Di(t,Math.abs(t[0])/no,a,l,ec(o),n,s,e):Ci(Math.abs(t[0]),t[1],t[2],o,n,s),h=b0(t[0]*15+3,t[1]*15,t[2]*11),i=(.45*b0(t[0]*12+7,t[1]*12,t[2]*12)+.35*b0(t[0]*32,t[1]*32+5,t[2]*32))*B(.01,.028,r.length);r.flow=wt(r.flow,o),r.flow=wt(r.flow.map((x,g)=>x+i*(o[(g+1)%3]*r.flow[(g+2)%3]-o[(g+2)%3]*r.flow[(g+1)%3])),o);let f=(3.05/(2.8+2.05*o[1]+.55*o[1]*o[1]))**.6,[m,v,M]=r.paint;r.light=m.map(x=>x*f*(1+.05*h)),r.dark=v.map(x=>x*f*(1+.05*h)),r.mean=M+.05*h,r.lift*=1+.35*h;let y=o0(Fi(r.dark,r.light,r.mean).map(x=>x*(.72+.2*B(.03,.012,r.length))),ki,r.pink);if(r.skin=[...y,Math.log(r.light[1]/r.dark[1])],r.moist>0){let x=o0([.78,.4,.27],[.1,.04,.028],r.dim);r.skin=[...o0(y,x,r.moist),r.skin[3]*(1-r.moist)-r.moist]}return e===12&&(r.skin=[...o0([.11,.055,.038],[.95,.56,.42],r.lobe),.4]),r}var Ii=`${cn}${$o}${Ko(Me.axis(1),Me.slant,.66,.76)}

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
`;var X0={skeleton:Jo,feet:{fore:{sole:[.24,.288],under:-.015,flat:.5,push:.45,fold:.8},hind:{sole:[-.33,-.281],under:.03,flat:.5,push:.55,fold:.65}},neck:2,head:3,jaw:4,tail:15,root:Jo[1][2].slice(1),poll:u0(Jo[2][2],i0(Jo[1][2],-1)).slice(1),mouth:u0(Ra(0,-.047,.135),i0(Jo[2][2],-1)).slice(1),coat:(t,o=Da,n=Da*Eo)=>Oo(t,oc,o,9,n),look:{skin:Ii,coat:!0},create(t,o,n){let e=Ho(t,n,bo(o,oc,n),Da),s=et(t,o,{...X0.look,hair:e});return s.skeleton(Jo),s.hair=e,s},dress(t,o,n=!1){let e=o?.85:1,s=[e,e,e];t.hair.dim(e),[0,5,11,12].forEach(c=>t.material(c,{color:s,roughness:1})),t.material(2,{color:[.62,.36,.15],roughness:.6}),t.material(3,n?{color:[1.5*e,.95*e,.66*e],roughness:1}:{color:s,roughness:.5,glow:o?.12:0}),t.material(4,{color:[1.02*e,.63*e,.35*e],roughness:.42}),t.material(7,{color:[.2,.05,.06],roughness:.6}),t.material(9,{color:[.7,.62,.42],roughness:.4}),t.material(10,{color:[.3*e,.13*e,.1*e],roughness:.5})}};var Ao=(t,o,n)=>Math.min(n,Math.max(o,t)),Yo=(t,o)=>[t[1]*o[2]-t[2]*o[1],t[2]*o[0]-t[0]*o[2],t[0]*o[1]-t[1]*o[0]],Fo=(t,o)=>t[0]*o[0]+t[1]*o[1]+t[2]*o[2],S0=(t,o)=>[t[0]*o,t[1]*o,t[2]*o],vt=(t,o)=>[t[0]+o[0],t[1]+o[1],t[2]+o[2]],Z0=(t,o)=>[t[0]-o[0],t[1]-o[1],t[2]-o[2]],bt=t=>S0(t,1/(Math.hypot(t[0],t[1],t[2])||1));function be([t,o,n],e){let s=Math.cos(e),c=Math.sin(e),a=1-s;return[s+t*t*a,t*o*a-n*c,t*n*a+o*c,o*t*a+n*c,s+o*o*a,o*n*a-t*c,n*t*a-o*c,n*o*a+t*c,s+n*n*a]}function un(t,o){let n=new Array(9);for(let e=0;e<3;e++)for(let s=0;s<3;s++)n[e*3+s]=t[e*3]*o[s]+t[e*3+1]*o[3+s]+t[e*3+2]*o[6+s];return n}function Ba(t,o,n,e){let s=Yo(t,o),c=Yo(n,e),a=new Array(9);for(let l=0;l<3;l++)for(let r=0;r<3;r++)a[l*3+r]=n[l]*t[r]+e[l]*o[r]+c[l]*s[r];return a}var _a=(t,o)=>{let n=[o[0]-t[3],o[1]-t[7],o[2]-t[11]];return[t[0]*n[0]+t[4]*n[1]+t[8]*n[2],t[1]*n[0]+t[5]*n[1]+t[9]*n[2],t[2]*n[0]+t[6]*n[1]+t[10]*n[2]]},Li=(t,o)=>[0,4,8].map(n=>t[n]*o[0]+t[n+1]*o[1]+t[n+2]*o[2]+t[n+3]),Vo=(t,o)=>[t[0]*o[0]+t[4]*o[1]+t[8]*o[2],t[1]*o[0]+t[5]*o[1]+t[9]*o[2],t[2]*o[0]+t[6]*o[1]+t[10]*o[2]],Ri=.03,Bi=([t,o,n,e,s,c,a,l,r],h)=>{let i=[l-c,n-a,e-o],f=Math.hypot(...i);return f<1e-6?[1,0,0,0,1,0,0,0,1]:be(S0(i,1/f),Math.atan2(f,t+s+r-1)*h)};function Pa(t,o,n,e,s,c){let a=Z0(e,t),l=Math.max(1e-4,Ri*c),r=o+n-l,h=Math.max(Math.hypot(...a),Math.abs(o-n)+.001),i=h<r?h:r+l*(1-Math.exp((r-h)/l)),f=bt(a),m=Z0(s,S0(f,Fo(s,f)));Math.hypot(...m)<1e-6&&(m=Z0([0,-1,0],S0(f,-f[1]))),m=bt(m);let v=Math.acos(Ao((o*o+i*i-n*n)/(2*o*i),-1,1)),M=vt(S0(f,Math.cos(v)),S0(m,Math.sin(v))),y=bt(Z0(vt(t,S0(f,i)),vt(t,S0(M,o))));return{first:M,second:y,axis:bt(Yo(m,f)),angle:Math.acos(Ao(Fo(M,y),-1,1))}}function ac(t,{parent:o,upper:n,lower:e},s,c){let[a,l,r,h,i]=[s.shoulder,s.elbow,s.wrist,s.along,s.back].map(g=>[g[0]*c,g[1],g[2]]),f=Float64Array.from(t.bone(o)),m=(g,E)=>_a(f,Li(t.bone(g),E)),[v,M]=[m(n,l),m(e,r)],y=bt(Z0(M,a)),x=Z0(v,a);return{S:a,W:r,runs:h,back:i,frame:f,posed:m,elbow:v,wrist:M,lengths:[Math.hypot(...Z0(l,a)),Math.hypot(...Z0(r,l))],hinge:bt(Yo(h,[0,0,1])),bent:bt(Z0(x,S0(y,Fo(x,y))))}}function sc({runs:t,hinge:o,back:n},e,s,c){let a=un(Ba(t,o,e.first,e.axis),be(o,e.angle)),l=[0,3,6].map(E=>a[E]*n[0]+a[E+1]*n[1]+a[E+2]*n[2]),r=Math.atan2(Fo(Yo(l,c),e.second),Fo(l,c)),[h,i,f,m,v,M,y,x,g]=un(a,be(t,r));return{roll:r,wrist:un([h,m,y,i,v,x,f,M,g],Ba(t,n,s,c))}}var rc=(t,{upper:o,lower:n,hand:e},{runs:s,hinge:c},a,l,r)=>{t.orient(o,Ba(s,c,a.first,a.axis)),t.orient(n,un(be(c,a.angle),be(s,l))),t.orient(e,r)},nc={little:.55,thumb:.3};function cc(t,o,n,e,{at:s,along:c},a,l){let r=ac(t,o,n,e),{S:h,W:i,frame:f,posed:m,elbow:v,wrist:M,lengths:y,bent:x}=r,g=Z0(m(o.lower,vt(i,[0,0,1])),M),E=_a(f,s),S=bt(vt(S0(g,1-l),S0(Vo(f,c),l))),z=vt(S0(x,1-l),S0(Vo(f,a),l)),D={second:bt(Z0(M,v))},b,T,U=D.second;for(let C=0;C<12;C++){U=bt(vt(U,D.second));let _=Fo(U,S),P=bt(Z0(U,S0(S,_))),L=Ao(n.held.askew*l,Math.asin(Ao(_,-1,1))-nc.little,Math.asin(Ao(_,-1,1))+nc.thumb);b=vt(S0(P,Math.cos(L)),S0(S,Math.sin(L))),T=S0(Yo(S,P),e);let q=Z0(E,vt(S0(b,n.held.beyond),S0(T,n.held.out)));D=Pa(h,...y,vt(M,S0(Z0(q,M),l)),z,l)}let{roll:w,wrist:A}=sc(r,D,b,T);rc(t,o,r,D,w,A)}function lc(t,o,n,e,{at:s,fingers:c,out:a},l,r,h=[0,0,0]){let i=ac(t,o,n,e),{S:f,frame:m,wrist:v,lengths:M,bent:y}=i,x=bt(Vo(m,c)),g=Vo(m,a),E=bt(Z0(g,S0(x,Fo(g,x)))),S=Vo(m,l),z=Z0(_a(m,s),vt(S0(x,n.palm.beyond),S0(E,n.palm.out))),{roll:D,wrist:b}=sc(i,Pa(f,...M,z,S,1),x,E),T=vt(vt(v,S0(Z0(z,v),r)),Vo(m,h));rc(t,o,i,Pa(f,...M,T,vt(S0(y,1-r),S0(S,r)),r),D*r,Bi(b,r))}function ic(t,o,n,e){let[s,c]=[Math.hypot(...n),Math.hypot(...e)],a=Ao(Math.hypot(t,o),Math.abs(s-c)+.001,s+c-1e-4),l=Math.atan2(o,t),r=l-Math.acos(Ao((s*s+a*a-c*c)/(2*s*a),-1,1)),h=Math.atan2(a*Math.sin(l)-s*Math.sin(r),a*Math.cos(l)-s*Math.cos(r)),i=r-Math.atan2(n[1],n[0]);return[i,h-Math.atan2(e[1],e[0])-i]}function Pi(t,o,n,e){return[-n*Math.cos(t)-e*Math.cos(t+o),-n*Math.sin(t)-e*Math.sin(t+o)]}var hn={thigh:-1.36,knee:1.83,pelvis:.7,chest:.8};function Ua(t,[o,n,e,s],c,a=0){let[l,r]=[hn.pelvis*t,hn.chest*t],[h,i,f]=c.map(([,S,z])=>[S,z]),m=([S,z],D)=>[S*Math.cos(D)-z*Math.sin(D),S*Math.sin(D)+z*Math.cos(D)],[v,M]=Pi(hn.thigh*t,hn.knee*t,e,s),y=m([o-h[0],-h[1]],l),x=m([i[0]-h[0],i[1]-h[1]],l),g=m([f[0]-i[0],f[1]-i[1]],l+r+a),E=M+y[1];return{pelvis:l,chest:r,down:e+s+v,back:E,shoulder:[n-v-y[0]+x[0]+g[0],-E+x[1]+g[1]]}}var Ee=1024,dn=11,qa=16,mn=(t,o)=>(t[0]-o[0])**2+(t[1]-o[1])**2+(t[2]-o[2])**2,_i=`${B0}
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
`,uc=`
uniform vec4 uPlace;
uniform vec4 uTurn;
`,dc=`${uc}
vec3 turned(vec3 p) {
return vec3(p.x * uTurn.x + p.z * uTurn.y, p.y, p.z * uTurn.x - p.x * uTurn.y);
}
vec3 placed(vec3 p) {
return uPlace.xyz + turned(p + vec3(uTurn.z * p.y * p.y, 0.0, 0.0)) * uPlace.w;
}
vec3 hung(vec3 p) {
return (p.y * p.y + 2.0 * dot(p.xz, p.xz)) * uPlace.w * 0.006
* vec3(sin(uPlace.x) + 0.5 * sin(5.0 * p.z), 0.4 * sin(6.0 * p.x), 0.7 * sin(uPlace.z + 4.0 * p.x));
}
`,mc=`${uc}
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
`,fc=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aPlace;
layout(location = 4) in vec4 aFace;
layout(location = 5) in vec4 aOpen;
layout(location = 6) in vec4 aKind;
${dc}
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
vWorld = vRest + hung(aPlace.xyz) + face * size * 0.05 * sin(aKind.w * 40.0) * (y + aPosition.x * 0.5);
gl_Position = uViewProj * vec4(vWorld, 1.0);
#endif
}
`,pc=`
uniform sampler2D uSprays;
float cut(float a, vec2 uv) {
float level = max(0.0, log2(length(fwidth(uv)) * ${(Ee/Math.SQRT2).toFixed(1)}));
return clamp((a * (1.0 + 0.04 * level) - 0.5) / max(fwidth(a), 0.12) + 0.5, 0.0, 1.0);
}
`,Ui=`
in vec2 vUv;
${pc}
void main() {
if (cut(texture(uSprays, vUv).a, vUv) < 0.5) {
discard;
}
}
`,qi=`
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
${pc}${mc}
float sunAt(vec3 p, float seen) {
vec3 c = (uLightViewProj * vec4(p + uLightDir.xyz * 0.016, 1.0)).xyz * 0.5 + 0.5;
if (uShadow.z < 0.5 || min(min(c.x, c.y), 1.0 - max(max(c.x, c.y), c.z)) <= 0.0) {
return smoothstep(0.2, 0.6, seen);
}
float a = ign(gl_FragCoord.xy + uMisc.w) * 6.2831853;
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
`,Ni=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec4 aBark;
${dc}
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
vWorld += hung(aPosition);
gl_Position = uViewProj * vec4(vWorld, 1.0);
#endif
}
`,Oi=`
in vec3 vWorld;
in vec3 vNormal;
in vec4 vBark;
uniform vec3 uBark;
uniform vec3 uRim;
uniform float uStays;
${mc}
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
`,vc={middle:.34,up:.535,down:.05,wide:.44,hollow:.02,masses:100,mass:.09,clumps:5,clump:.042,sprays:18,spray:.05,core:1500,dense:6.2,step:.028,twig:92e-5,taper:1.95,kinds:0},Hi={middle:.17,up:.63,down:.11,wide:.64,hollow:0,masses:44,mass:.16,clumps:5,clump:.085,sprays:12,spray:.115,core:420,dense:4.5,step:.05,twig:.0028,taper:2.5,kinds:4};function hc(t,o,n){let e=[];for(let s=0;s<t;s++){let c=-1;for(let a=0;a<o;a++){let l=n(s),r=e.reduce((h,i,f)=>f<s?Math.min(h,mn(l.at,i.at)):h,9);r>c&&(c=r,e[s]=l)}}return e}function*Gi(t,o){let{middle:n,up:e,down:s,wide:c,clump:a,step:l}=t,r=to(o),h=()=>{let w=r()*2-1,A=r()*2*Math.PI,C=Math.sqrt(1-w*w);return[Math.cos(A)*C,w,Math.sin(A)*C]},i=(...w)=>z0(w.reduce((A,[C,_])=>u0(A,i0(C,_)),[0,0,0])),f=[0,1,0],m=([w,A,C])=>{let _=A>0?2.25:5;return(1+.13*(1-A*A)*b0(w*1.7+o,A*1.7,C*1.7))*((Math.hypot(w,C)/c)**_+(Math.abs(A)/(A>0?e:s))**_)**(-1/_)},v=hc(t.masses,20,w=>{let A=w?h():f,C=t.mass*(.75+.5*r()),[_,P,L]=i0(A,m(A)*(w%4?1:.5));return{at:[_,n+P+(P<0?t.hollow*(1-(_*_+L*L)/c**2):0),L],out:A,size:C}}),M=hc(t.masses*t.clumps,6,w=>{let{at:A,out:C,size:_}=v[w%v.length],P=i([h(),1],[C,.7],[f,.35]);return{at:u0(A,i0([P[0],P[1]*.8,P[2]],_)),out:P,size:a*(.75+.5*r())}}).filter(({at:w})=>w[1]>a*.35),y=Array.from({length:12},(w,A)=>{let C=1-(2*A+1)/12,_=Math.sqrt(1-C*C);return[Math.cos(A*2.39996)*_,C,Math.sin(A*2.39996)*_]}),x=y.reduce((w,[,A])=>w+.62+.38*A,0),g=new Float64Array(v.length*4),E=([w,A,C])=>{let _=0,[P,L,q]=[0,.001,0];v.forEach(({at:k,size:W},$)=>{let[N,Q,H]=[k[0]-w,k[1]-A,k[2]-C];g[$*4]=N,g[$*4+1]=Q,g[$*4+2]=H,g[$*4+3]=N*N+Q*Q+H*H-(W*1.15)**2});for(let k=0;k<12;k++){let[W,$,N]=y[k],Q=0;for(let e0=0;e0<g.length;e0+=4){let n0=g[e0]*W+g[e0+1]*$+g[e0+2]*N,a0=n0*n0-g[e0+3];if(a0>0){let x0=Math.sqrt(a0);Q+=Math.max(0,n0+x0)-Math.max(0,n0-x0)}}let H=Math.exp(-t.dense*Q)*(.62+.38*$);_+=H,P+=W*H,L+=$*H,q+=N*H}return{seen:_/x,way:z0([P,L,q])}},S=[],z=(w,A,C,_,P,L,q,k)=>{let W=z0(at(C,Math.abs(C[1])<.95?f:[1,0,0]));S.push([...w,t.spray*A,...C,Math.atan2(nt(_,W),nt(_,at(W,C))),...P,Math.max(.03,L),t.kinds+r.int(4),q,k,r()])};yield;for(let{at:w,out:A,size:C}of M){for(let _=0;_<t.sprays;_++){let P=i([h(),1],[A,.45],[f,.4]),L=r(),[q,k,W]=u0(i0(P,2),i0(w,40)),$=C*(.2+.85*Math.sqrt(L))*(1+.2*b0(q,k,W)),N=u0(w,i0([P[0],P[1]*.7,P[2]],$)),{seen:Q,way:H}=E(N),e0=Q*(.55+.45*Math.min(1,Math.max(0,.6+.7*P[1])))*(.5+.5*L);z(N,.75+.5*r(),i([P,.15+.85*L**2],[h(),1]),i([P,.7],[f,.45],[h(),.5]),i([H,.7],[P,.8]),e0,1.25+.2*r(),r()**2)}yield}let D=[],b=(w,A)=>D.push({at:w,parent:A,load:0})-1;if(t===vc){for(let w=0;w<13;w++)b([.004*Math.sin(w*.8+o),w*.0165-.02,.004*Math.cos(w*.7+o)],w-1);for(let w=0;w<6;w++)for(let A=1,C=12-w%3;A<=8;A++){let _=w?1.05+.4*(w*.37%1)-.115*A:1.45,P=[Math.cos(w*2.4+o)*Math.cos(_),Math.sin(_),Math.sin(w*2.4+o)*Math.cos(_)];C=b(u0(D[C].at,i0(i([P,1],[h(),.25]),l)),C)}}else for(let w=0;w<7;w++){let[A,C]=[Math.cos(w*2.4+o),Math.sin(w*2.4+o)];b([A*.12,.06,C*.12],b([A*.05,-.05,C*.05],-1))}let T=M.flatMap(({at:w,size:A})=>[0,.9].map(C=>({at:u0(w,i0(h(),C*A)),node:0,d:9})));for(let w=0,A=0;w<80&&T.length;w++){let C=new Map;T.forEach(_=>{for(let P=A;P<D.length;P++){let L=mn(_.at,D[P].at);L<_.d&&(_.d=L,_.node=P)}C.set(_.node,u0(C.get(_.node)||[0,0,0],z0(u0(_.at,i0(D[_.node].at,-1)))))}),A=D.length,C.forEach((_,P)=>b(u0(D[P].at,i0(i([z0(_),1],[h(),.35]),l)),P)),T=T.filter(_=>_.d>(l*1.4)**2||b(_.at,_.node)<0),yield}for(let w=D.length-1;w>=0;w--){let{load:A,parent:C}=D[w],_=D[C];D[w].r=Math.max(t.twig,A**(1/t.taper)),_&&(_.load+=D[w].r**t.taper,_.next=_.next&&_.next.r>=D[w].r?_.next:D[w])}let U=D.filter(({at:w,r:A})=>A<t.twig*6&&w[1]>a*2);for(let w=0;w<t.core;w++){let{at:A}=U[r.int(U.length)],C=w%2,_=u0(A,[0,-n,0]),P=i([z0(_),.3],[h(),1]),L=C?u0([0,n,0],i0(_,.55+.35*r())):u0(A,i0(P,t.spray*.5)),{seen:q,way:k}=E(L);z(L,C?1.8:1.2,P,i([z0(_),.8],[h(),1]),k,q*(C?.6:.8),1.15,0),w%32===0&&(yield)}for(let w=S.length-1;w>0;w--){let A=r.int(w+1);[S[w],S[A]]=[S[A],S[w]]}return{sprays:new Float32Array(S.flat()),wood:yield*Wi(D,E)}}function*Wi(t,o){let n=[],e=[],s=[],c=new Map;for(let r of t){let h=t[r.parent];if(h&&h.next===r)continue;let i=h?[{at:h.at,r:r.r}]:[],f=r.r>.016?26:r.r>.005?8:r.r>.0025?5:3,m=Math.max(4,Math.round(r.r*805)),v=0,M=null;for(let y=r,x=0;y;y=y.next)x=Math.max(y.r,x*(h||y.at[1]>.18?.86:.99)),i.push({at:y.at,r:x});i.forEach(({at:y,r:x},g)=>{let E=i[Math.max(0,g-1)].at,S=i[Math.min(i.length-1,g+1)].at,z=u0(i0(y,.5),i0(u0(E,S),.25)),D=z0(u0(S,i0(E,-1)));M=M||(Math.abs(D[1])<.9?[0,1,0]:[1,0,0]),M=z0(u0(M,i0(D,-nt(M,D))));let b=at(D,M),T=h?0:Math.exp(-Math.max(0,z[1])/.042),U=h?0:Math.exp(-(((z[1]-.18)/.05)**2)),w=h?Math.min(h.r,x*(1+.7*Math.exp(-Math.sqrt(mn(z,h.at))/(.9*h.r)))):x,{seen:A}=o(z),C=Math.round(Math.log(x)/Math.log(1.5));v+=Math.sqrt(mn(y,E)),c.has(C)||c.set(C,[]);for(let _=0;_<=f;_++){let P=_/f*2*Math.PI,L=u0(i0(M,Math.cos(P)),i0(b,Math.sin(P))),q=T*(.85+(.35*Math.cos(3*P+1)+.3*Math.cos(5*P+2))*T);if(n.push(...u0(z,i0(L,w*(1+q+.2*U+.12*b0(L[0]*1.6,z[1]*14,L[2]*1.6+r.r*900))))),e.push(...z0(u0(L,[0,T*.6,0]))),s.push(_/f*m,v,m,A*(1-.6*T)),g&&_){let k=n.length/3-1,W=k-f-1;c.get(C).push(W-1,W,k-1,W,k,k-1)}}}),yield}let a=[...c].sort((r,h)=>h[0]-r[0]),l=0;return{positions:new Float32Array(n),normals:new Float32Array(e),extra:new Float32Array(s),indices:new Uint32Array(a.flatMap(([,r])=>r)),upTo:a.map(([r,h])=>[1.5**r,l+=h.length])}}var $i={positions:new Float32Array([-1,0,0,1,0,0,-1,.5,1,1,.5,1,-1,1,0,1,1,0]),normals:new Float32Array(18),indices:new Uint16Array([0,1,3,0,3,2,2,3,5,2,5,4]),extra:null};function*Na(t){let o=t?Hi:vc,n=[];for(let e=0;e<2;e++)n.push({bushy:t,...yield*Gi(o,o.kinds*2+3+e)});return n}function Ki({sprays:t,wood:o}){let e=0;for(let s=0;s<t.length;s+=qa)e=Math.max(e,Math.hypot(t[s],t[s+1]-.5,t[s+2])+t[s+3]);for(let s=0;s<o.positions.length;s+=3)e=Math.max(e,Math.hypot(o.positions[s],o.positions[s+1]-.5,o.positions[s+2]));return{middle:.5,most:e}}function xc(t,{trees:o,bushes:n},e){let{gl:s}=t,c=(x,g,E,S,z,D,b=0)=>({model:e.filter(T=>T.bushy===x)[g%2],place:E,turn:[Math.cos(S)*z,Math.sin(S)*z,D,b],bushy:x,stays:null}),a=[...o.map(([x,g,E,S,z,D,b],T)=>c(!1,T,[x,g,E,S],D,.93+.1*(T*.37%1),z,b)),...n.map(([x,g,E,S,z],D)=>c(!0,D,[x,g,E,S*1.3],D*2.4,.85+.35*(D*.41%1),0,z))],l={},r=new Float32Array(3),h=null;e.forEach(x=>{x.ball=x.ball||Ki(x)});let i=({model:{ball:x},place:[g,E,S,z],turn:D})=>t.sees(g,E+x.middle*z,S,z*(x.most*Math.max(1,Math.hypot(D[0],D[1]))+D[2]+.03));function f({place:x}){let{eye:g}=t.camera;return Math.max(.1,Math.hypot(g[0]-x[0],g[1]-x[1],g[2]-x[2]))}let m=x=>t.renderHeight*.5*t.camera.projection[5]*x.place[3]/f(x);function v(x,g){let E=(g==="color"?.25:1)/m(x),S=0;for(let[z,D]of x.model.wood.upTo)S=z>=E||!S?D:S;return S}function M(){s.activeTexture(s.TEXTURE0+dn);let x=V0(s,{width:Ee,height:Ee,internalFormat:s.RGBA8,format:s.RGBA,type:s.UNSIGNED_BYTE,filter:s.LINEAR_MIPMAP_LINEAR}),{program:g}=t.link(Ft,_i);return t.once(()=>y(x,g)),x}function y(x,g){let E=Mt(s,x);s.bindFramebuffer(s.FRAMEBUFFER,E),s.viewport(0,0,Ee,Ee),[s.DEPTH_TEST,s.CULL_FACE,s.BLEND].forEach(z=>s.disable(z)),s.useProgram(g),s.bindVertexArray(null),s.drawArrays(s.TRIANGLES,0,3),s.bindFramebuffer(s.FRAMEBUFFER,null),s.deleteFramebuffer(E),s.deleteProgram(g),s.activeTexture(s.TEXTURE0+dn),s.bindTexture(s.TEXTURE_2D,x),s.generateMipmap(s.TEXTURE_2D);let S=s.getExtension("EXT_texture_filter_anisotropic");S&&s.texParameterf(s.TEXTURE_2D,S.TEXTURE_MAX_ANISOTROPY_EXT,4)}return{rim:r,shelter:(x,g)=>a.reduce((E,{place:S,bushy:z})=>{let D=((x-S[0])**2+(g-S[2])**2)/S[3]**2;return E*(1-(z?.75*Math.exp(-D/.55):.5*Math.exp(-D/.16)+.42*Math.exp(-D/.012)))},1),clear(x){let{eye:g,center:E,projection:S}=t.camera,z=[0,1,2].map(T=>E[T]-g[T]),D=Math.hypot(...z),b=!1;return a.forEach(T=>{let{place:U,bushy:w}=T,[A,C]=w?[.4,.62]:[.56,.47],_=[U[0]-g[0],U[1]+A*U[3]-g[1],U[2]-g[2]],P=_.reduce(($,N,Q)=>$+N*z[Q]/D,0),L=Math.sqrt(Math.max(0,_.reduce(($,N)=>$+N*N,0)-P*P))-C*U[3],k=P<.74*D&&L<(w?0:.7*Math.max(0,P)/S[0])?0:1,W=T.stays===null?k:Math.min(1,Math.max(0,T.stays+Math.sign(k-T.stays)*x/.5));b=b||W!==T.stays,T.stays=W}),b},settled:()=>a.every(x=>x.cast===v(x,"shadow")),dress(x){Object.entries({leaf:"#778d4e",young:"#b4c262",shrub:"#64893f",shoot:"#a3bf5c",bark:"#857b6e"}).forEach(([g,E])=>{l[g]=Pt(E,[]).map((S,z)=>S*(x?[.36,.52,.62][z]:1))})},gpu(){let x={uSprays:dn};h={atlas:M(),leaf:t.program({vertex:fc,fragment:qi,samplers:x}).color,shade:t.program({vertex:`#define SHADOW
${fc}`,fragment:Ui,samplers:x}).color,bark:t.program({vertex:Ni,fragment:Oi,shadow:!0})},e.forEach(g=>{g.limbs=ot(s,g.wood),g.leaves=ot(s,$i,{buffer:St(s,s.ARRAY_BUFFER,g.sprays),stride:qa*4,attributes:[3,4,5,6].map((E,S)=>({location:E,size:4,offset:S*16}))})})},draw(x,g=.65){let E=x==="shadow",S=x==="reflection",z=E?a:a.filter(w=>w.stays>0&&i(w)).sort((w,A)=>f(w)-f(A));if(!z.length)return;let D=({program:w,uniforms:A})=>(s.useProgram(w),s.uniform3fv(A.uBark||null,l.bark),s.uniform3fv(A.uRim||null,r),A),b=(w,{place:A,turn:C,stays:_})=>{s.uniform4fv(w.uPlace,A),s.uniform4fv(w.uTurn,C),s.uniform1f(w.uStays||null,_)},T=D(E?h.shade:h.leaf);s.activeTexture(s.TEXTURE0+dn),s.bindTexture(s.TEXTURE_2D,h.atlas),s.uniform1f(T.uHard||null,t.smooth?0:1),s.disable(s.CULL_FACE),x==="color"&&s.enable(s.SAMPLE_ALPHA_TO_COVERAGE),z.forEach(w=>{let{model:A,bushy:C}=w,_=A.sprays.length/qa,P=E?g:Math.min(1.1,Math.max(.33,m(w)/400))*(S?.4:1);b(T,w),s.uniform3fv(T.uLeaf||null,C?l.shrub:l.leaf),s.uniform3fv(T.uYoung||null,C?l.shoot:l.young),s.uniform2f(T.uWide,1/Math.sqrt(Math.min(1,.93*P)),1/(_*P)),dt(s,A.leaves,Math.ceil(_*Math.min(1,P)))}),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.enable(s.CULL_FACE);let U=D(E?h.bark.shadow:h.bark.color);s.depthFunc(s.LESS),z.forEach(w=>{let{model:A,stays:C}=w,_=v(w,x);w.cast=E?_:w.cast,b(U,w),C<1&&x==="color"&&s.enable(s.SAMPLE_ALPHA_TO_COVERAGE),dt(s,A.limbs,0,_),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE)}),s.depthFunc(E?s.LESS:s.LEQUAL)}}}var pn=16,Oa=384,Ha=72,Ji=3,gc=.36,ji=.62,Ga=8,xt=t=>t.toFixed(4),Vi=(t,o)=>`
layout(location = 0) in vec3 aPosition;
uniform vec3 uBoat;
out vec3 vWater;
out vec3 vSide;
${t}
${Cr}
void main() {

float x = aPosition.x * ${xt(h0.length*1.2)};
float out1 = (aPosition.z * 0.5 + 0.5) * ${xt(ji)};
vec3 p = vec3(x, 0.0, hullSide(vec2(x, 0.0)) + out1);
vec2 slope = slopeOf(uBoat.xz + p.xz * ${xt(o)});
vec3 r = reflect(-uLightDir.xyz, normalize(vec3(-slope.x, 1.0, -slope.y)));
float near = max(-r.z, 0.08);
float t = out1 / near;
for (int i = 0; i < 4; i++) {
vec3 q = p + r * t;
t = max(t + 0.8 * (q.z - hullSide(q.xy)) / near, 0.0);
}
vWater = p;
vSide = p + r * t;
gl_Position = vec4(vSide.x / ${xt(h0.length)}, vSide.y / ${xt(gc)} * 2.0 - 1.0, 0.0, 1.0);
}
`,Yi=`
in vec3 vWater;
in vec3 vSide;
out vec4 outColor;
void main() {
float before = length(cross(dFdx(vWater), dFdy(vWater)));
float after = length(cross(dFdx(vSide), dFdy(vSide)));
outColor = vec4(min(before / max(after, 1e-12), ${xt(Ga)}) / ${xt(Ga)});
}
`,Mc=(t,o)=>`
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

float high = (vWorld.y - ${xt(t)}) / ${xt(o)};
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
float high = (vWorld.y - ${xt(t)}) / ${xt(o)};
vec2 q = vec2(vLocal.x / ${xt(2*h0.length)} + 0.5, high / ${xt(gc)});

vec2 texels = fwidth(q) * vec2(${Oa}.0, ${Ha}.0);
if (vMaterial != 0 || vLocal.z < 0.0 || high < 0.0) {
return vec3(0.0);
}


float net = textureLod(uGlimmer, q, log2(max(max(texels.x, texels.y), 1.0))).r * ${xt(Ga)};
return paint / PI * uLightColor.rgb * uLightDir.w * uLightDir.y * net * 0.14;
}
`;function wc(t,{water:o,samplers:n,set:e,grid:s,scale:c}){let{gl:a}=t,l=null;return{gpu(){let r=V0(a,{width:Oa,height:Ha,internalFormat:a.RGBA8,format:a.RGBA,type:a.UNSIGNED_BYTE,filter:a.LINEAR_MIPMAP_LINEAR});a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAX_LEVEL,Ji),l={texture:r,framebuffer:Mt(a,r),program:t.link(`${B0}${Oe}${Vi(o,c)}`,`${B0}${Yi}`,n),mesh:ot(a,s)},a.bindFramebuffer(a.FRAMEBUFFER,null)},draw(r,h,i){let f=l.program.uniforms;a.bindFramebuffer(a.FRAMEBUFFER,l.framebuffer),a.viewport(0,0,Oa,Ha),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.useProgram(l.program.program),a.uniform3f(f.uBoat,r,h,i),e(f),a.disable(a.DEPTH_TEST),a.disable(a.CULL_FACE),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE),dt(a,l.mesh),a.disable(a.BLEND),a.activeTexture(a.TEXTURE0+pn),a.bindTexture(a.TEXTURE_2D,l.texture),a.generateMipmap(a.TEXTURE_2D)},bind(){a.activeTexture(a.TEXTURE0+pn),a.bindTexture(a.TEXTURE_2D,l.texture)}}}var Ut=1024,yc=.62,vn=12,bc=15e3,xn=81,Xi=9,Xo=8,gn=13,Qi=120,Zi=.7,t2=2.7,o2=.04,e2=60,Ec=`
float next(inout uint seed) {
seed = seed * 747796405u + 2891336453u;
uint word = ((seed >> ((seed >> 28u) + 4u)) ^ seed) * 277803737u;
return float((word >> 22u) ^ word) / 4294967296.0;
}
vec2 heading(float a) {
return vec2(sin(a), cos(a));
}
`,n2=`${B0}
out vec3 vAt;
flat out vec4 vKind;
flat out vec2 vWay;
${Ec}
void main() {
int id = gl_InstanceID / 4;
uint seed = uint(id) * 7919u + 17u;
float level = float(id) / ${bc}.0;
float side = float(gl_VertexID % 2) * 2.0 - 1.0;
float t = float(gl_VertexID / 2) / 5.0;

uint tuft = uint(next(seed) * ${xn}.0);
uint grown = tuft * 104729u + 5u;
vec2 heart = (vec2(float(tuft % ${Math.sqrt(xn)}u), float(tuft / ${Math.sqrt(xn)}u)) + vec2(next(grown), next(grown))) / ${Math.sqrt(xn)}.0;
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
`,a2=`${B0}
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
`,s2=t=>`${B0}
${t}
in vec2 vUv;
uniform vec4 uField;
out vec4 outColor;
void main() {
vec2 p = uField.xy + vUv / uField.zw;
outColor = vec4(noise(p * 0.8 + 7.0) * 0.55 + noise(p * 2.9) * 0.45, noise(p * 1.5 + 3.0) * 0.65 + noise(p * 5.3 + 1.0) * 0.35,
noise(p * 1.9 + 11.0) * 0.6 + noise(p * 7.7 + 5.0) * 0.4, 1.0);
}
`,Ac=`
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
`,Fc=`${Ac}
uniform sampler2D uTurf;
struct Turf {
vec3 albedo;
float light;
vec3 n;
};
Turf turf(vec2 p, vec3 s) {
vec2 q = vec2(0.8 * p.x - 0.6 * p.y, 0.6 * p.x + 0.8 * p.y);
vec4 a = texture(uTurf, p / ${yc.toFixed(3)});
vec4 b = texture(uTurf, q / ${(yc*1.27).toFixed(3)} + 0.37);
float which = smoothstep(-0.12, 0.12, noise(p * 6.5 + 2.0) - 0.5 + 0.35 * (b.a - a.a));
vec2 tilt = mix(a.rg * 2.0 - 1.0, mat2(0.8, -0.6, 0.6, 0.8) * (b.rg * 2.0 - 1.0), which);
float light = mix(a.a, b.a, which) / 0.75;
return Turf(blade(light, mix(a.b, b.b, which), s), light, normalize(vec3(tilt.x, 0.85, tilt.y)));
}
`,r2=t=>`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aTuft;
layout(location = 4) in vec4 aKind;
uniform float uWide;
out vec3 vColor;
out float vAcross;
out float vThere;
${Ns}${t}${Ac}${Ec}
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
tall *= 1.0 + 0.55 * stalk;
thick *= 1.0 - 0.35 * stalk;
lean *= 1.0 - 0.6 * stalk;
droop *= 1.0 - 0.7 * stalk;
vec2 bend = out2 * (lean * t + droop * t * t);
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
`,c2=`
in vec3 vColor;
in float vAcross;
in float vThere;
void main() {
writeFading(vColor * (1.0 + 0.14 * (smoothstep(0.35, 0.0, abs(vAcross)) - 0.4) * (1.0 - smoothstep(0.3, 1.0, fwidth(vAcross)))), vThere, 1.0);
}
`;function l2(){let t=[],o=[];for(let n=0;n<Xi;n++){let e=n*5;t.push(-1,0,n,1,0,n,-1,.5,n,1,.5,n,0,1,n),o.push(e,e+1,e+2,e+2,e+1,e+3,e+2,e+3,e+4)}return{positions:new Float32Array(t),normals:new Float32Array(t.length),indices:new Uint16Array(o),extra:null}}function i2(t,o,[n,e],s){let c=new Map;for(let h=0;h<o;h++){let i=t.subarray(h*Xo,(h+1)*Xo),[f,m]=[i[1]-e,i[0]-n].map(M=>Math.floor(M/Zi)),v=f*1e3+m;c.set(v,c.get(v)||[]),c.get(v).push(i)}let a=new Float32Array(o*Xo),l=0,r=[...c].sort((h,i)=>h[0]-i[0]).map(([,h])=>{let i=h.map(([v,M])=>[v,s(v,M),M]),f=[0,1,2].map(v=>(Math.min(...i.map(M=>M[v]))+Math.max(...i.map(M=>M[v])))/2),m=Math.max(...i.map((v,M)=>Math.hypot(...v.map((y,x)=>y-f[x]))+t2*h[M][2]+h[M][5]))+o2;return h.forEach((v,M)=>a.set(v,(l+M)*Xo)),l+=h.length,{first:l-h.length,count:h.length,x:f[0],y:f[1],z:f[2],radius:m}});return{data:a,pieces:r}}function zc(t,{noise:o,land:n,area:e,height:s,tufts:c}){let{gl:a}=t,l={},r=[e[0],e[1],1/(e[2]-e[0]),1/(e[3]-e[1])],h=null;function i(){a.activeTexture(a.TEXTURE0+vn);let x=V0(a,{width:Ut,height:Ut,internalFormat:a.RGBA8,format:a.RGBA,type:a.UNSIGNED_BYTE,filter:a.LINEAR_MIPMAP_LINEAR,wrap:a.REPEAT}),{program:g}=t.link(n2,a2);return t.once(()=>f(x,g)),x}function f(x,g){let[E,S]=[a.createFramebuffer(),a.createFramebuffer()],z=a.createRenderbuffer();a.bindRenderbuffer(a.RENDERBUFFER,z),a.renderbufferStorageMultisample(a.RENDERBUFFER,Math.min(4,a.getParameter(a.MAX_SAMPLES)),a.RGBA8,Ut,Ut),a.bindFramebuffer(a.FRAMEBUFFER,S),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,x,0),a.bindFramebuffer(a.FRAMEBUFFER,E),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,z),a.viewport(0,0,Ut,Ut),[a.DEPTH_TEST,a.CULL_FACE,a.BLEND].forEach(b=>a.disable(b)),a.clearColor(.5,.5,.9,.07),a.clear(a.COLOR_BUFFER_BIT),a.useProgram(g),a.bindVertexArray(null),a.drawArraysInstanced(a.TRIANGLE_STRIP,0,12,bc*4),a.bindFramebuffer(a.READ_FRAMEBUFFER,E),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,S),a.blitFramebuffer(0,0,Ut,Ut,0,0,Ut,Ut,a.COLOR_BUFFER_BIT,a.NEAREST),a.bindFramebuffer(a.FRAMEBUFFER,null),a.deleteFramebuffer(E),a.deleteFramebuffer(S),a.deleteRenderbuffer(z),a.deleteProgram(g),a.activeTexture(a.TEXTURE0+vn),a.bindTexture(a.TEXTURE_2D,x),a.generateMipmap(a.TEXTURE_2D);let D=a.getExtension("EXT_texture_filter_anisotropic");D&&a.texParameterf(a.TEXTURE_2D,D.TEXTURE_MAX_ANISOTROPY_EXT,4)}function m(){let[x,g]=[e[2]-e[0],e[3]-e[1]].map(z=>Math.round(z*Qi));a.activeTexture(a.TEXTURE0+gn);let E=V0(a,{width:x,height:g,internalFormat:a.RGB10_A2,format:a.RGBA,type:a.UNSIGNED_INT_2_10_10_10_REV}),S=t.link(Ft,s2(o));return t.once(()=>v(E,x,g,S)),E}function v(x,g,E,{program:S,uniforms:z}){let D=Mt(a,x);a.bindFramebuffer(a.FRAMEBUFFER,D),a.viewport(0,0,g,E),[a.DEPTH_TEST,a.CULL_FACE,a.BLEND].forEach(b=>a.disable(b)),a.useProgram(S),a.uniform4fv(z.uField,r),a.bindVertexArray(null),a.drawArrays(a.TRIANGLES,0,3),a.bindFramebuffer(a.FRAMEBUFFER,null),a.deleteFramebuffer(D),a.deleteProgram(S)}let M=x=>{a.uniform3fv(x.uLeaf,l.leaf),a.uniform3fv(x.uYoung,l.young),a.uniform3fv(x.uStraw,l.straw),a.uniform4fv(x.uField,r),a.activeTexture(a.TEXTURE0+gn),a.bindTexture(a.TEXTURE_2D,h.map)};function y(x,g){if(x.most!==g){let{data:z,pieces:D}=i2(x.list,g,e,s);a.bindBuffer(a.ARRAY_BUFFER,x.instances.buffer),a.bufferData(a.ARRAY_BUFFER,z,a.STATIC_DRAW),Object.assign(x,{most:g,pieces:D})}let E=0,S=0;for(let z=0;z<=x.pieces.length;z++){let D=x.pieces[z];D&&!t.sees(D.x,D.y,D.z,D.radius)||(S&&(!D||D.first-S>e2)&&(qs(a,x.mesh,x.instances,E),dt(a,x.mesh,S-E),S=0),D&&(E=S?E:D.first,S=D.first+D.count))}}return{samplers:{uTurf:vn,uSward:gn},dress(x){Object.entries({leaf:"#7d8f35",young:"#afbd52",straw:"#c8b47c"}).forEach(([g,E])=>{l[g]=Pt(E,[]).map((S,z)=>S*(x?[.36,.52,.62][z]:1))})},gpu(){let x=l2();h={tile:i(),map:m(),program:t.program({vertex:r2(n),fragment:c2,samplers:{uGround:8,uSward:gn}}).color,tufts:c.map(g=>{let E={buffer:St(a,a.ARRAY_BUFFER,g),stride:Xo*4,attributes:[{location:3,size:4,offset:0},{location:4,size:4,offset:16}]};return{list:g,instances:E,mesh:ot(a,x,E),most:0,pieces:[]}})}},bind(x){a.activeTexture(a.TEXTURE0+vn),a.bindTexture(a.TEXTURE_2D,h.tile),M(x)},draw(x){let{program:g,uniforms:E}=h.program,S=Math.min(1,Math.max(.3,t.renderHeight/700));a.useProgram(g),M(E),a.uniform1f(E.uWide,1/Math.sqrt(S)),a.disable(a.CULL_FACE),h.tufts.slice(0,x==="reflection"?1:2).forEach(z=>y(z,Math.ceil(z.list.length/Xo*S))),a.enable(a.CULL_FACE)}}}function f2(t){let o=new Uint16Array(16384).fill(32768),n=new Uint16Array(16384).fill(32768),e=5,s=4294967295,c=(t[1]<<24|t[2]<<16|t[3]<<8|t[4])>>>0;function a(r){let h=o[r]+n[r]>>>5||1,i=(s>>>12)*h,f=0;for(c<i?(s=i,o[r]+=65535-o[r]>>4,n[r]+=65535-n[r]>>7):(c-=i,s-=i,o[r]-=o[r]>>4,n[r]-=n[r]>>7,f=1);s<16777216;)s=s<<8>>>0,c=(c<<8|t[e++])>>>0;return f}function l(r){let h=0;for(let i=0;i<r;i++){s>>>=1;let f=c>=s?1:0;for(c-=f*s,h=h*2+f;s<16777216;)s=s<<8>>>0,c=(c<<8|t[e++])>>>0}return h}return{bit:a,raw:l,...h2(a,l)}}function h2(t,o){let n=(c,a,l=0)=>{let r=1;for(let h=a-1;h>=0;h--)r=r*2+t(c+r,l>>h&1);return r-(1<<a)};return{tree:n,number:(c,a=0)=>{let l=Math.abs(a),r=n(c,4,32-Math.clz32(l));if(r===0)return 0;let h=t(c+16,a<0?1:0),i=1;return r>1&&(i=2+t(c+16+r,l>>r-2&1),r>2&&(i=i*2**(r-2)+o(r-2,l&2**(r-2)-1))),h?-i:i},step:(c=0)=>{let a=new Float32Array([c]),l=new Uint32Array(a.buffer);return l[0]=o(32,l[0]),a[0]}}}var u2=0,d2=1,m2=2,p2=3;var Tc=0,$a=Tc+400*8,Sc=$a+32,Cc=Sc+4,Dc=Cc+2*258,kc=Dc+2;function v2(t,o,n,e,s){let c=new(n>65535?Uint32Array:Uint16Array)(e*3),a=new Int32Array(n*3),l=new Uint8Array(n),[r,h,i,f]=[0,1,2,3].map(()=>new Int32Array(s)),m=new Int32Array(n).fill(-1),v=0,M=0,y=0,x=0,g=(z,D,b,T)=>(r[M]=z,i[M]=D,h[M]=b,f[M]=T,m[z]=M,M++),E=(z,D,b)=>{c[y*3]=z,c[y*3+1]=D,c[y*3+2]=b,l[z]+=1,l[D]+=1,l[b]+=1,y+=1},S=(z,D,b)=>(a[v*3]=z,a[v*3+1]=D,a[v*3+2]=b,v++);for(let z=0;y<e;){let D=o&&o.begin(v),b=[];for(let A=0;A<3;A++){let C=A?b[A-1]:Math.max(0,v-1);b.push(t.bit(Sc+A,o&&(D[A]===-1?1:0))?S(A?b[0]:C,C,A?b[0]:C):v-1-t.number($a,o&&v-1-D[A]))}let[T,U,w]=b;for(E(T,U,w),g(T,M+2,M+1,w),g(U,M-1,M+1,T),g(w,M-1,M-2,U);z<M;z++)for(;r[z]>=0;){let A=h[z],C=i[z],[_,P]=[r[z],r[A]],L=A>z?r[h[A]]:-1,q=C>z?r[C]:-1,k=t.tree(Tc+8*(x+5*(Math.min(9,l[_])+10*Math.min(7,l[P]))),3,o&&o.step(_,P,L,q,v));if(x=k,k===u2)break;if(k===d2){let W=S(_,P,f[z]);E(P,_,W),h[z]=i[A]=g(W,z,A,_),f[z]=P}else if(k===m2){let W=h[A];E(P,_,r[W]),r[A]=-1,h[z]=W,i[W]=z,f[z]=P,W===C&&(r[z]=r[W]=-1)}else if(k===p2)E(P,_,r[C]),r[z]=-1,h[C]=A,i[A]=C,f[C]=_;else{let W=v-1-t.number($a,o&&v-1-o.old),$=m[W];if(E(P,_,W),$>=0&&r[$]===W){let N=g(W,i[$],A,_);h[i[N]]=N,i[A]=N,h[z]=$,i[$]=z}else h[z]=i[A]=g(W,z,A,_);f[z]=P}}}return{indices:c,from:a,count:M}}function x2(t,o){let n=new Float64Array(t.length);for(let e=0;e<o.length;e+=3){let s=o[e]*3,c=o[e+1]*3,a=o[e+2]*3,l=t[c]-t[s],r=t[c+1]-t[s+1],h=t[c+2]-t[s+2],i=t[a]-t[s],f=t[a+1]-t[s+1],m=t[a+2]-t[s+2],v=r*m-h*f,M=h*i-l*m,y=l*f-r*i;n[s]+=v,n[s+1]+=M,n[s+2]+=y,n[c]+=v,n[c+1]+=M,n[c+2]+=y,n[a]+=v,n[a+1]+=M,n[a+2]+=y}return n}var Wa=255;var g2=1,M2=2;function*w2(t,o=null){let n=t.raw(20,o&&o.vertices),e=t.raw(20,o&&o.triangles),s=t.raw(21,o&&o.nodes),{indices:c,from:a,count:l}=v2(t,o,n,e,s),r={indices:c},h=0;o&&o.wound(l),yield;let i=[],f=(x,g,E,S)=>{let z=t.step(o&&o.steps[x][E]),D=t.raw(1,o&&(o.roots.includes(x+E)?1:0)),b=t.raw(2,o&&o.way(x,E,a,z,i)),T=b===M2?i[E]:null,U=new Int32Array(n),w=kc+512*h,A=0;for(let C=0;C<n;C++){let _=a[C*3],P=a[C*3+1],L=a[C*3+2],q=b===g2?U[_]+U[P]>>1:U[_]+U[P]-U[L]+(T?T[C]-T[_]-T[P]+T[L]:0),k=t.number(w+32*Math.min(15,A),o&&Math.round(o.value(x,C*g+E)/z)-q);U[C]=q+k,A=A+32-Math.clz32(Math.abs(k))+1>>1}for(let C=0;C<n;C++){let _=U[C]*z;S[C*g+E]=D?_*Math.abs(_):_}return h+=1,U};function*m(x,g,E=[]){let S=new Float32Array(n*g);for(let z=0;z<g;z++)E[z]=f(x,g,z,S),yield;return S}r.positions=yield*m("positions",3,i);let v=x2(r.positions,c),M=kc+512*h;r.normals=new Float32Array(n*3),h+=2;let y=0;for(let x=0;x<n;x++){let[g,E,S]=[v[x*3],v[x*3+1],v[x*3+2]],z=Math.sqrt(g*g+E*E+S*S);z>0?(g/=z,E/=z,S/=z):E=1;let D=S>=0?1:-1,b=-1/(D+S),T=g*E*b,U=[1+D*g*g*b,D*T,-D*g],w=[T,D+E*E*b,-E],A=o&&o.lean(x,[g,E,S],U,w,Wa),C=t.bit(Dc,o&&(A[2]<0?1:0))?-1:1,_=t.number(M+32*Math.min(15,y),o&&A[0]),P=t.number(M+32*(16+Math.min(15,y)),o&&A[1]),[L,q]=[_/Wa,P/Wa],k=C*Math.sqrt(Math.max(0,1-L*L-q*q));y=y+32-Math.clz32(Math.abs(_)+Math.abs(P))>>1,r.normals[x*3]=L*U[0]+q*w[0]+k*g,r.normals[x*3+1]=L*U[1]+q*w[1]+k*E,r.normals[x*3+2]=L*U[2]+q*w[2]+k*S}yield,r.extra=new Float32Array(n*4);for(let x=0;x<2;x++)for(let g=0;g<n;g++){let E=[0,1].map(D=>r.extra[a[g*3+D]*4+x]),S=o&&o.value("extra",g*4+x),z=Cc+x*258;r.extra[g*4+x]=t.bit(z,o&&(S===E[0]?0:1))===0?E[0]:E[1]!==E[0]&&t.bit(z+1,o&&(S===E[1]?0:1))===0?E[1]:t.tree(z+2,8,S||0)}f("extra",4,2,r.extra),f("extra",4,3,r.extra),yield;for(let[x,g]of[["skin",4],["flow",3],["open",1],["dense",1]])r[x]=t.raw(1,o&&(o.steps[x]?1:0))?yield*m(x,g):null;return r}var y2=8;function*Ic(t){let o=f2(t.subarray(y2)),n=[];for(let e=o.raw(4);e>0;e--)n.push(yield*w2(o));return n}var b2=import.meta.url.replace(/gl\/(?:chunks\/)?[^/]*$/,"");async function Lc(t){let o=await fetch(new URL(t,b2));if(!o.ok)throw new Error(`${t}: ${o.status}`);return new Uint8Array(await o.arrayBuffer())}function*Rc(t){return xa(yield*Ic(t))}var E2=()=>new Promise(t=>{let{port1:o,port2:n}=new MessageChannel;o.onmessage=()=>{o.close(),t()},n.postMessage(null)});async function Qo(t){let o=performance.now(),n=t.next();for(;!n.done;)performance.now()-o>6&&(await E2(),o=performance.now()),n=t.next();return n.value}function A2(t,o){let n=to(t),e=Array.from({length:6},()=>{let r=n()*1.6-.8,h=n()*2*Math.PI,i=Math.sqrt(1-r*r);return{way:[Math.cos(h)*i,r,Math.sin(h)*i],at:.7+.28*n()}}),s=r=>{let[h,i,f]=r,m=1+.2*b0(h*1.1+t,i*1.1,f*1.1)+.1*b0(h*2.7,i*2.7+t,f*2.7)+.035*b0(h*6.5,i*6.5,f*6.5+t);return e.forEach(({way:v,at:M})=>{let y=nt(r,v);if(y>.1){let x=M/y,g=Math.max(0,.14-Math.abs(m-x))/.14;m=Math.min(m,x)-g*g*.035}}),i0(r,m)},c=Do(1,o,Math.round(o/1.5)),{positions:a,normals:l}=c;for(let r=0;r<a.length;r+=3){let h=z0([a[r],a[r+1],a[r+2]]),i=z0(at(h,Math.abs(h[1])<.9?[0,1,0]:[1,0,0])),f=at(h,i),m=(M,y)=>s(z0(h.map((x,g)=>x+M[g]*y))),v=M=>{let[y,x]=[m(M,.03),m(M,-.03)];return y.map((g,E)=>g-x[E])};a.set(s(h),r),l.set(z0(at(v(i),v(f))),r)}return c}function*F2({stones:t,cattails:o}){let n=[3,8,14,21,27,35],e=[];for(let[s,[c,a,l,r,h,i,f]]of t.entries())e.push([A2(n[s%n.length],Math.max(12,Math.round(112*Math.sqrt(i)))),{at:[c,a,l],scale:[r,h,i],turn:[.25*Math.sin(f*3),f,.2*Math.cos(f*5)]},[0,0]]),yield;return o.forEach(([s,c,a,l,r,h])=>{let i=Math.sin(h)*r,f=Math.cos(h)*r,m=v=>[s+i*v*v,c+l*v,a+f*v*v];e.push([zt([m(0),m(.45),m(.8),m(1.12)],[.0034,.003,.0024,8e-4],6),{},[0,1]],[zt([m(.755),m(.765),m(.85),m(.94),m(.95)],[.004,.0082,.0088,.0082,.003],9),{},[0,2]]);for(let v=0;v<4;v++){let M=mo(l*(.72+.13*((v*.37+r*40)%1)+.12*(v%2)),.0062,.3+.55*((v*.61+h)%1),-.3,0,8,2).sheet;e.push([M,{at:[s,c,a],turn:[0,h+1.7*v+.6,0]},[0,1]])}}),Ct(e)}function z2({flowers:t}){let o=mo(.0098,.0021,.25,.1,0,3,1).sheet,n=mo(.0085,.0052,.5,.6,0,3,2).sheet,e=Do(1,6,4),s=[];return t.forEach(([c,a,l,r,h],i)=>{let[f,m]=[Math.sin(i*2.1)*.012,Math.cos(i*2.1)*.012],v=[c+f,a+r,l+m],M=h?5:13;s.push([zt([[c,a,l],[c+f*.4,a+r*.6,l+m*.4],v],[.0013,.0011,9e-4],4),{},[0,1]]);for(let y=0;y<M;y++)s.push([h?n:o,{at:v,turn:[h?.75:1.32,y/M*2*Math.PI,0]},[0,h?4:3]]);s.push([e,{at:[v[0],v[1]+(h?.0015:6e-4),v[2]],scale:h?.0018:[.0034,.0019,.0034]},[0,4]])}),Ct(s)}var k2=t=>`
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
`,Zo={*meshes(t){let o=yield*F2(t);return yield,[o,z2(t)]},look:t=>({skin:k2(t)}),create:(t,[o,n],e)=>[et(t,o,{...Zo.look(e),twoSided:!0}),et(t,n,{twoSided:!0,reflected:!1})],dress(t,o){let n=e=>Pt(e,[]).map((s,c)=>s*(o?[.36,.52,.62][c]:1));t.material(0,{color:o?[.42,.52,.66]:[1,1,1],roughness:.88}),t.material(1,{color:n("#6f8038"),roughness:.55,translucency:.5}),t.material(2,{color:n("#49331f"),roughness:.95,sheen:.4,detail:[3,260,6e-4,0]}),t.material(3,{color:n("#f4f3ec"),roughness:.6,translucency:.5}),t.material(4,{color:n("#ffd400"),roughness:.4,translucency:.3})}};var Ka=96e3,Fe=[0,.855,.68],Nc=(t,o,n)=>[Fe[0]+t,Fe[1]+o,Fe[2]+n],Mn={outer:.0125,inner:.0165,upper:.0062,lower:.0068,rows:[[-2e-4,1e-4,10],[3e-4,6e-4,10],[.0016,9e-4,10],[.0016,9e-4,11],[.0028,8e-4,11],[.0046,3e-4,11],[.0075,-.0055,11]]},Bc={at:t=>Nc(.0387*t,.0012,-.0032),radius:.0115,axis:t=>[.2*t,.2,.9592],slant:.5},Pc=[[1,0,[0,.59,0]],[2,1,[0,.64,.22],.1],[3,2,[0,.82,.515],.05],[4,3,Nc(0,-.05,-.045),.01],[5,1,[.085,.54,.2],.07],[6,5,[.08,.15,.235],.03],[7,1,[-.085,.54,.2],.07],[8,7,[-.08,.15,.235],.03],[9,1,[.08,.59,-.2],.08],[10,9,[.093,.415,-.135],.05],[13,10,[.085,.235,-.32],.03],[11,1,[-.08,.59,-.2],.08],[12,11,[-.093,.415,-.135],.05],[14,12,[-.085,.235,-.32],.03],[15,1,[0,.67,-.29],.04]];var Lt=(t,o)=>[t[0]*o,t[1]*o,t[2]*o],_c=(t,o,n)=>[0,1,2].map(e=>t[e]**(1-n)*o[e]**n),Ae=t=>Pt(t,[]),T2="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_",S2=["BxrfecBEAvgfdDEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DSROonnBSROonnBLKHmmlBPNLfeeFxwvffeExwvffeEKIFggeDAyvgfeAvutddcBvutddcBzzxeeeBzzxeeeB","BxrfecBBxrfecBEAvgfdDEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DSROonnBSROonnBLKHmmlBPNLfeeFuts888Clkk555BGEBbaaGsrp998Eoooa99CzzxeeeBzzxeeeBzzxeeeB","rmiecaBBxrfecBBxrfecBEAvgfdDEAvgfdDEAvgfdDBBzccbCBBzccbCyxwbbaCppo999AJIGdddBHGFcccAQOMeedCEDC999Cxxw888AGFD888Cppo555DNLI666ISQMkkjEEDBddcEFEDggfCtts887Eqqp665DAyxaa9Dusr988Ctsr777EzzxeeeBzzxeeeBzzxeeeB","rmiecaBrmiecaBBxrfecBBxrfecBEAvgfdDEAvgfdDDAwdcbCywtbaaBxvt998Cyxv998CFEAcbaDJIEfedDFECccbBEDB888EDCB999BIHF888CEDB888Auts555DPNL777DHGEddcEHGEfeeDrrr888Donn888Bxwu999FGDAhgfDyxvddcByxvddcByxvddcBzzxeeeB","zvqigeGrmiecaBrmiecaBBxrfecBBxrfecBICvigdzHCvigdCyuqdbaBvtqa98AyvsdcbBHEAfedCGFCcbbDzywaaaCCBzaaaDFECbbbEFECbbbFDCBaaaCAzyaaaCuutaaaCCAxcbbDIGDffeEvvu888Cxxw999Czyw887FJFAigfDvspcbazvspcbazAxsfdbCAxsfdbC","zvqigeGzvqigeGrmiecaBrmiecaBExrkheCxsmhebBAvqgebyEztgecCBxrhfcDEzugecBJEzdcaEGCxedbDEAwddbEHDzgfeDJFBgfdDIFAdcbEDAwaa9FDCAbbaCEDBkkjDJGCihgBIFAfedDywuaa9CCyvaa9EFAxcbaFBxucbaEBxtgfcCAxsfdbCAxsfdbCAxsfdbC","zvqigeGzvqigeGzvqigeGsnifc9CExpmidBAunjgdAwrmhebBEyrgdbBDxqlheBLEwqnjBGCwljgDFAuedbEKFAljgDRLEnliDTNGigeCMHBfdbEGCydcbEHFAfecGMKFmljFMIEhgeCIEzljhCJFCdcbEHBugecEMExhfcEJCvgebDKGAfdcGPJDljhCPJDljhCHAtolhD","CysolhBCysolhBCysolhBysmheaxwqjjfbzBunkgcCwsmfc9Dwsndb8zDwogeaGIBtplgyNHArnkDLExnkgDOIApmjBQKCjheCQKDkigEPIBhfdENHzjheDKGzkifFQMFnljHMHBljhCOJDpnlCNHBmkhCMDuokgCQEvnjfCPGwifcFKFzecaDTMEmkhEIDwmjgBHAtolhD","HCwlkiCHCwlkiCHCwlkiCGzqokfyBumjfbBCumifbCysleb8Dwrlec9BCwofdaDKDusoiCRNFxuqDRMFqnkDVNEpnjDUMDqokDYPFpmjGUMDsolBUMDnliGWOFomjETNEqokFMGzmkhDNHzqnkCMFxkhdENBrlhcFUGtsngDTIvlieEEysdb9DSJBqnkEUMCsokBMExmjgE","CBAponyNJDpnkGNJDpnkGJBrtohCIyookezDvneb8Fwqjeb8Btpkca7Dxsma86EPHzuqkzSOGvtoGTOHyvrDVOGspmCYOEwsnCTKBxtnCULBuqlCWNDpmjEYQGurmDWPGwtoFSKAtqlCSJzuqlDRHytoiDTFstngBXItpkeDZKxkhcINDsifcESLDsokGWOEwsnDXPFurmE","CBAponyCBAponyOKDwvsELDuyriBJzoqlfzEwngd8EDvmieaCztnca7Evqlca7CTLCmjfIUPHzwqEXQIEAvBWPGBxtEWNExtoDULAvrmCVLBvrmEUKAtpkC-RHvrmIYRIBwrDRIzwsmATIyxsmDQDrxqiARFsnjeEVHtmidD_NvlhcE_LwqlfFXPGCxrGXOEsplGZQHCytE","xvrrpnxxvrrpnxLHBqolEMFwAvnBMCrtohCIzplhcCBulfc8EFxpeb8Exqjfc8ETLClhcEUOGzwrBTMFyuqCVOHyuoBWPGAxrHVMDCxsCTJztpkEWOFCysEXQHDzuGUNEDysBNGyzupDSKAAtlAOCopkdGNDshfbFWKzeb9F_PAfdaG_SDtpiF_UHJDwBZQHzvqEZSKAxsG","AxstqmBAxstqmBCztljgyMGzzvpDNFvwrkzKBqpkfCBtlieaCxqhhe9CzsijfaCPJzmicFTNFyvrGLEwsoiAQJByunAWPIJFzAUOFFBvAVMDzunCWQHGAuzTOGFCxFRLDGBvCZTMCytAXPFxrkCQDpnicELExmjgEVLAkheD_PDqmiE_VIEAuC_TJIDxDZSKLHACZSKAxsG","CzunlhFCzunlhFvrmmjfAMHArojEQJAyunCKBrnkeCAtkc97ICulgc8FGyomicBPIxlieGXRJCytEJDxwsmCQJCDysATOGJFzBUOGHDxBTMEGBuATNFIEyCUQJJFyGUPINJCCZUNNICA-PGztlCRFsplfELDuplgE_UIrojD_WJwsnFUNEwrmE_TJIDxDZSKLHACZSKLHAC","DAuomiCDAuomiCytnlieAIExnkfwSMDxupEQJykgbEDvnb86HHzojfaGMFulieHRKzmjfJVRKvsoGHButpkAPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHETQLOLFvZWPSPJAZSJDyrCOFtpkfDRFtojeD_WKFzrGYQGkgdvKzorlfAKzorlfAZSKLHACZSKLHAC","GEAyvrECzumkgzxrlmjeDytmnjfxTMCxtoGNEulhdGFyofd9GOIzkhdGSLCkieISOGAytFOKFxupEHButpkAPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHETQLOLFvZWOUNEJ_RFFAtyUKzrmgG_OytngD_UHsniBNCspkfyKzorlfAKzorlfAKzorlfAZSKLHAC","HFBuspDEztkifBAuolieCCxqokfqPJAurlFIBslieHEyrdb8DOJBkieJSQMzxsFPNIAyvCOKFxupEOKFxupEPLFBxsHSQKLIECRPKMJEDSQKLICzVTMSNHDUSLQNHE_UKSJAF_UKSJAF-QFFzsAVKzztmF_TEtoiFTKynjdwRHxtmgxRHxtmgxRHxtmgxKzorlfAKzorlfA","DzvspmDEysljfAAunnjfAKFyqniwNIBsqlDLGznkhENLEmkgHQPKwvsGSQMzxsFPNIAyvCPNIAyvCOKFxupEOKFxupESQKLIECRPKMJEDSQKLICzVTMSNHD-ULUOHD-ULUOHD-ULUOHD-RIFztCYNAxsnE_UIzunDXLxnjdxULDrleDULDrleDULDrleDULDrleDULDrleD","HBvurmABwpnkfBxtnpkfuNJDrnkENIAqojGRPKywsBRPLqpnIQPKwvsGQPKwvsGPNIAyvCPNIAyvCPNIAyvCOKFxupESQKLIECRPKMJEDSQKLICz-UMOKED-UMOKED-UMOKED-UMOKED_TIBxrB_THyupC-ULEAuE_QDqlfxYSJsngCYSJsngCYSJsngCYSJsngCYSJsngC","HBvurmAwrmhfeBPNLnkgANHznlhCUPGpnjFTRNvuqGRPLqpnIRPLqpnIQPKwvsGQPKwvsGPNIAyvCPNIAyvCPNIAyvCSQKLIECRPKMJEDYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFHZTJJDwv_UIMGyw_WNEAvEXSJplhF_WMCwpF_WMCwpF_WMCwpF_WMCwpF_WMCwpF","wrmhfeBwrmhfeBPNLnkgAHBstpjBPNGwupETRNvuqGTRNvuqGRPLqpnIRPLqpnIQPKwvsGPNIAyvCPNIAyvCPNIAyvCPNIAyvCYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFHYUNNKFH-QFNGzs_SHNGyt-WOvutD_UKAxty_WLMHBD_WLMHBD_WLMHBD_WLMHBD_WLMHBD"],C2=["tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeu","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeuJIGeeeusomigewsomigew","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCCBAba9wJIGeeeuJIGeeeuJIGeeeuJIGeeeusomigewsomigewsomigewsomigew","tssfffxuutccbELJGdccEIGDggexGFCnnlCOMKllkCOMKllkCCBAba9wCBAba9wVTQpppFVTQpppFsomigewsomigewsomigewsomigewsomigew","uutaaaDwvucbbCCBzbbaEEDChgfCEDBhhgDMKIjjiExwvca9AKJHa87zIHFjhgAYVRgecwsomigewsomigewsomigewsomigewsomigewsomigew","pppbbbDuut888GGFEdddCAAzdddDAzyggfAJIGjiiCDCB987FIHEba9ADByfeeBNMJdbaBpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbz","srr999FvutaaaFBAz888EEDCgggBJIGeeeEKJHjjjBIHFccbDIHF988CCAycbbDIGEfdcCpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbzpnkfdbz","ttscccAAzyeeeCFECdddBONKeeeDFEDhhhAONLlllyOMKjjiCHGEfedCAzycccEwutihgAwutihgAwutihgApnkfdbzpnkfdbzeee655Eeee655E","qqqdddCBAzcccCHGFcccDMLJcccDNLJgggCLJHgggCKJHiiiDPOMlllDQOMgggBtsrfeeAtsrfeeAqpocbbzqpocbbzeee655Eeee655Eeee655E","rqqbbbDCBAcccDKJHgggCTRPeeeDNMKgggCKJHiihBEDCjjjEJIGjjjCPOLlllCGFDjiiFqpocbbzqpocbbzeee655Eeee655Eeee655Eeee655E","tssccczCCAfffCRQNiiiDVTQiiiETRPeeeEONKfffADCBhhhzJIGjjjCONKlllBIHFlllABAzbaaBeee655Eeee655Eeee655Eeee655Eeee655E","rrqccbCHGEffeCUSPpppEZWSoooDTROiiiDFFDdddCDCBcccDDCBgggAEECjjjDHGFhhhBGFDllkCxwv888Dxwv888Dxwv888DBAzlllzBAzlllz","zyxeeexSQOhhgGVTPxwvyVTQssrDRQNoonBFEDhhhFwwvdddAFEDgggyEDCfffCxwvdddCzzygggCCBAiiiGCBAiiiGBAzlllzBAzlllzBAzlllz","FECddcCTPLjigFWTPtsrGWUQvvuCQNKponDLJFponDHGEjjiBBAzggfACBAfffyyyxfffByxwdddEDCAiiixBAzlllzBAzlllzBAzlllzBAzlllz","FECfeeBPLHhgfFPKGrqoBWUQvvuCQNKponDLJFponDJGEjihAAzyhggzxwvdddByxweeeBwwveeeABAzcccCBBzeeeEBBzeeeEBBzeeeEAAyiiiJ","uts777EGCzjhgCLFCljhELFCljhENLJtrrAVTOponMVTOponMJHEiihxuutcccDyxweeeAssr888ArrqbbbAvvueeeyvvueeeyAAyiiiJAAyiiiJ","wtsaa9GKDzmjiyBwtigeyDAyihgGNLJtrrAWUQEDBDXUQxwuDVSMqpoFNKFcbbCxwvaa9EqqobbbDppoaaaBqppeeezxwveeeCAAyiiiJAAyiiiJ","GCyljiCTKEspmDXLDqnjDNGBtplCSQMzxvARQMqpoESQMnnlEYVOFEABWTMpooLMJCeeeDFBxbbbDywudddCuttcccDyyxdddEzzxdddIzzxdddI","HByoljCTKDzurAYLExrnFOFxvplBVQLwurBVTQrqpEVTOvusF-XQSQMB-XQSQNJVTPqqpFJIGddcACCAhhhvuttcccDyyxdddEzzxdddIzzxdddI","FAwuqoBUKEytqB_NGHzuDWJzDvpB_XQHCyE_ZTTROF-ZTNLIK_XRWTOD-XPUSLCWUNFFBzUSMyyvDMKHttrIDCAhhhxDCAhhhxzzxdddIzzxdddI","TROzusBVTQGCzD-VRMGDy-RILEyz_YTKFAC-ZVUSPzZZW-XTB_ZTUQMF-XOQOHyYVMFEzFZWOCByDQPJkkjHzzxcccFzzxcccFzzxcccFzzxcccF","TROzusBVTQGCzD_ZTRPNE-XTMJDBZWSECzB_YTFECzZWSJHFFYUQDAvD_VLLGzEZWLPNGAZWNLKFFXVOnnlKSRNoomFSRNoomFSRNoomFSRNoomF","TROzusB_YTVTQw_YTVTQw_YTIHFEXURtssHXVRjjjJVSNzxwEYQGJExy_TIJExC_VMWQJv_XMOLFAXVOponGNLJrqqwNLJrqqwNLJrqqwNLJrqqw","_YTNMKz_YTNMKz_YTNMKz--UHGEDWUQkjjDJHEhhhEMFxnlizYPEyupC_SHNHBG_TKWPHD_VMKIDDXVPAzxFNLJrqqwNLJrqqwNLJrqqwNLJrqqw","ZZYEDCDZZYEDCDZZYEDCD_ZTGFECWUQkjjDXNDyvqE_PDDxrDTLAFzsDXOFCxtFYRKKGCxWTMtsqETRNyxvHTRNyxvHTRNyxvHNLJrqqwNLJrqqw","ZZYEDCDZZYEDCDZZYEDCD_ZTGFEC_QCOGxD_QCOGxD_QDJDvBZPDICuz_RGJExz-UMMIDEWTMwwtFPOKBAyBPOKBAyBPOKBAyBPOKBAyBPOKBAyB","ZZYEDCDZZYEDCDZZYEDCDUKywsmCUKywsmC_QDqpoM_QDNHxA_RFHCxD_UJQKDyZTKLHCyWTLBAxGPOKBAyBPOKBAyBPOKBAyBPOKBAyBPOKBAyB","_WMFAxt_WMFAxtYMzOFvBYMzOFvBYMzOFvBYQHvsqG_QELEwz_SHEBvE_VJIEzAZWMROHD-XNzywE-XNzywE-XNzywEPOKBAyBPOKBAyBPOKBAyB","_YTpppI_WMFAxt_WMFAxtVKzCxrCVKzCxrC-PEvsoB_SFKDwA_UJAxtH_VLAxtHZWOQOJz_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFyPOKBAyB","_YTpppI_WMFAxt_WMFAxtXOFtroBTKAqolJ-PDpnkH_SGIDvF_VKQMFAZVMAyvGXVOzywD_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFy_YOKJFy","_YTpppIYVStrpG_VQtqoEYOEpmkI-ODvroD-PEtqnD_TJMGAz_WMByvGZUNutrKQOMjiiDQOMjiiDQOMjiiD_YOKJFy_YOKJFy_YOKJFy_YOKJFy","XOHxuqE_RHzvqB-QGpljH_RGvsoF_PEwsoz-QFAxrC_RIEzuC_WLjihFSPLqqoAMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz_YOKJFy_YOKJFy","ZQFytnF_SIytoFXOFuqmC_SGBwrD_QGAvqy_RIAwsCZSIBxtzUQIihfDCAynnmCMLIfffzMLIfffzMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz","-THDztA-SIxsnFYPGxtpD_ULspmI-SICytCZRIusoFWRJutqCKIEjjiAIHFllkJIHFllkJIHFllkJMLIfffzMLIfffzMLIfffzMLIfffzMLIfffz","_UIEAvA_TIFAwz_SIEAvC_VMyuqI_ULIEACXQJqnlCKHDrqoyIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJMLIfffzMLIfffzMLIfffz","_UKFBwA_SJFBxA_VLEBwB_XOJFAC_VOCywETLFolhwKHDrqoyIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJMLIfffz","_WKIEzA_VLEBxF_VLEBwB_XOJFAC_VOCywETLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJ","_WKIEzA_VLEBxF_VLEBxF_XOJFAC_VOCywETLFolhwTLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJIHFllkJ","_WKIEzA_VLEBxF_VLEBxF_VLEBxF_VOCywETLFolhwTLFolhwTLFolhwIHFttrAIHFttrAIHFttrAIHFttrAIHFllkJIHFllkJIHFllkJIHFllkJ"];function Oc(t){let o=t.length,n=t[0].length/7,e=t.flatMap(s=>Array.from({length:n},(c,a)=>Array.from({length:7},(l,r)=>{let h=T2.indexOf(s[a*7+r])/63;return r<6?2.4*h**2.2:h})));return(s,c)=>{let a=Math.min(n-1.001,Math.max(0,s-.5)),l=Math.min(o-1.001,Math.max(0,c-.5)),r=Math.floor(a),h=Math.floor(l),i=f=>{let m=(v,M)=>e[(h+M)*n+r+v][f];return(m(0,0)*(r+1-a)+m(1,0)*(a-r))*(h+1-l)+(m(0,1)*(r+1-a)+m(1,1)*(a-r))*(l-h)};return[[i(0),i(1),i(2)],[i(3),i(4),i(5)],i(6)]}}var D2=Oc(S2),I2=Oc(C2),yn=.00115,Uc=[Math.sin(.4),Math.cos(.4)],bn=[Math.cos(.36),Math.sin(.36)],L2=(t,o,n)=>D2((640+(n*Uc[1]-t*Uc[0]-.1566)/yn-150)/24,(262+(.775-o)/yn-240)/24),R2=(t,o,n)=>I2(t/yn/8,(248.5-(o*bn[0]-n*bn[1])/yn-112)/8),En=[1.2,.95,.6],B2=[.31,.205,.14],wn=[1.9,1.82,1.7];function P2(t,o,n,e,s,c){let a=s>=5&&s<=14,l=s===15,r=a?B(0,-.7,e[0]*c):0,h=pt((o-.43)/.3),i=.054-.01*B(.55,.9,h),f=.0016,m=.15,v=.04,M=2.4,y=.62,x=.46,g=.35,E=!1,S=o0(o0([0,-1,-.15],[0,-.85,-.52],B(.05,.35,h)),[0,-.5,-.86],B(.6,.95,h));if(l)S=[0,-1,-.08],i=.064,m=.26,M=2.4;else if(a){let U=s<=8,w=B(U?.28:.26,.48,o);S=[0,-1,U?-.15-.25*w:-.1-.75*w],i=.018+.03*w,f=.0011+.001*w,m=.13+.03*w,v=0,M=5.4-2.8*w,y=.24+.38*w,E=w<.45+.4*b0(t*40,o*40,n*40),x=.86-.32*w,g=.9-.55*w;let A=B(-.2,-.75,e[2])*B(.1,.2,o);i+=.014*A,m+=.09*A}else{let U=B(-.3,-.8,e[1]);if(S=o0(S,[.1*c,-.6,-.7],U),v+=.35*U,i+=.012*U,M+=.9*B(.55,.9,h),s===2||n>.27){let w=B(.2,.75,e[2]);S=o0(o0([0,-.72,-.7],[0,-.1,-1],B(.3,.9,e[1])),[.12*c,-1,0],w),i=.052+.02*w,f=.0017,m=.17,v=.06,M=2.5}}let[z,D,b]=L2(t,o+S[1]*i*.6,n+S[2]*i*.6);if(a){let U=B(.2,.06,o),w=B(.055,.03,o)*B(.0045,.001,Math.min(...[-.021,0,.021].map(A=>Math.abs(t-(s<=8?.08:.083)-A))))*B(-.1,.5,e[2]);z=o0(z,[.98,.76,.5],.45*U),D=o0(o0(D,[.42,.3,.18],.45*U),[.05,.035,.025],w),z=o0(z,[.16,.12,.08],w),b-=.12}let T=Math.max(r,l||a?0:B(-.4,-.9,e[1]));return{density:M,under:a?.2:.38,length:i,width:f,lift:m,hang:v,clump:y,flow:S,light:o0(z,En,T*.75),dark:o0(D,Lt(En,.5),T*.7),mean:b,deep:x,calm:g,plain:E,stray:.3}}function _2(t,o,n,e,s,c,a,l){let r=B(.005,-.08,n),h=B(.035,.06,t)*B(.035,.005,o)*B(.035,-.01,n),i=Math.max(r*B(.05,.085,t)*B(.05,-.005,o),B(-.082,-.12,o)*B(.045,-.03,n)),f=B(.04,.06,o)*B(-.03,-.07,n),[m,v]=[t-.0855,o-.047],M=m*.314+v*.95,y=(m*.95-v*.314)/(.004+.026*Math.max(0,1-M/.075)),x=t>.052&&o>.03&&n<-.05?B(-.008,.006,M)*B(-1.25,-.95,y):0,g=[t*c,o+.035,(n-.07)*1.15],E=Math.hypot(...g)||1,S=o0(o0(g.map(Z=>Z/E),[.8*c,-.55,-.35],h),[.5*c,-.9,-.25],i),[z,D]=[t-.0387,o-.0012],[b,T]=[z*.878+D*.479,D*.878-z*.479],U=b<0?Mn.inner:Mn.outer,w=(T>0?Mn.upper:Mn.lower)*(1-Math.min(1,Math.abs(b)/U)**pe),A=n>-.03&&t>.015?Math.hypot(Math.max(0,Math.abs(T)-w),Math.max(0,Math.abs(b)-U)):1;S=o0(S,T>0?[.45*c,1,-.4]:[.75*c,-.7,-.3],B(.011,.002,A)*B(-.017,-.006,b));let C=Math.hypot(t/.0245,(o+.0345)/.0215,(n-.114)/.021),_=s===4?o>-.085&&e[1]>-.5:e[1]<-.8&&o<-.07&&n>-.02&&t<.036||Math.abs(o+.0725)<.0045&&t>.03&&t<.0465&&n<.03&&n>-.01,P=A<(a?.0013:.0042)||C<1||(l?e[0]*c<.35-.9*Math.max(0,-e[1])||n>.05&&e[1]>-.25:_),L=.0095+.007*r+.006*h+.028*i+.009*f,q=7e-4+2e-4*r+4e-4*i,k=.12+.03*i+.1*f,W=15-3*r-5.5*i,$=.3+.2*r+.12*i,N=.7-.12*r;n>.03&&(L=.0065,q=7e-4,k=.09,W=17,$=.15,N=.85),L*=.45+.55*B(0,.014,A);let[Q,H,e0]=R2(t+S[0]*c*L*.6,o+S[1]*L*.6,n),n0=B(-.12,-.15,o*bn[0]-n*bn[1]),a0=s===4?B(.03,.055,n):0;Q=o0(o0(Q,En,n0),wn,a0),H=o0(o0(H,Lt(En,.42),n0),Lt(wn,.5),a0),e0+=(.62-e0)*n0-.07*B(.03,.06,o);let x0=B(.008,.02,o)*B(.066,.05,o)*B(.07,.05,t),g0=Math.exp(-(((t-.021)/.0095)**2)-((o+.028)/.016)**2)*B(-.02,.01,n);if(Q=o0(Lt(Q,1-.3*x0),[.72,.47,.24],.5*g0),H=o0(Lt(H,1-.25*x0),[.3,.16,.07],.5*g0),x){let Z=B(.3,.7,y)*B(.052,.034,M),U0=B(.02,.06,M),H0=B(-.45,-.95,y)*B(.04,.01,M),lt=o0(o0(B2,[.17,.135,.112],U0),[.03,.02,.014],.8*H0);S=o0(S,o0([.3*c,1,-.1],[.95*c,.4,.2],Z),x),L=.0115+.0155*Z,q=8e-4+2e-4*Z,k=.12+.14*Z,W=13,$=.35,Q=o0(Q,o0(lt,wn,Z),x),H=o0(H,o0(Lt(lt,.34),Lt(wn,.4),Z),x),e0+=(.55+.15*Z-e0)*x}let D0=a?Math.max(B(.0036,.002,A),.9*B(.005,.002,A)*B(-.009,-.013,b)):B(.0012,4e-4,A);if(l){let Z=s===4?B(-.083,-.092,o):0;L=.0075,q=7e-4,k=.16,W=9,$=.35,S=n>.055?[.35*c,-1,.1]:[.55*c,-.75,-.6],Q=o0([.075,.088,.115],[.5,.5,.5],Z),H=o0([.02,.02,.022],[.09,.095,.11],Z),e0=.45}else if(s===4&&n>.02){let Z=B(-.094,-.086,o)*a0;Q=o0(Q,[.26,.28,.32],.8*Z),H=o0(H,[.05,.055,.065],.8*Z)}return{density:P?0:W,under:.3,length:L,width:q,lift:k,hang:.06*i,clump:$,flow:S,light:o0(Q,[.03,.028,.027],D0),dark:o0(H,[.012,.012,.012],D0),mean:e0,deep:N,stray:.12+.14*i}}function qc([t,o,n],e,s,c){if(c!==0&&c!==11&&!(c===10&&s===4))return null;let a=t<0?-1:1,l=s===3||s===4,r=l?_2(Math.abs(t),o-Fe[1],n-Fe[2],e,s,a,c===11,c===10):P2(Math.abs(t),o,n,e,s,a),h=b0(t*16+3,o*16,n*10),i=(.5*b0(t*13+7,o*13,n*13)+.35*b0(t*34,o*34+5,n*34))*B(.012,.045,r.length);r.flow=wt(r.flow,e),r.flow=wt(r.flow.map((M,y)=>M+i*(e[(y+1)%3]*r.flow[(y+2)%3]-e[(y+2)%3]*r.flow[(y+1)%3])),e),r.lift*=1+.4*h,r.light=r.light.map(M=>Math.max(M,.001)),r.dark=r.dark.map(M=>Math.max(M,.001));let f=(3.05/(2.8+2.05*e[1]+.55*e[1]*e[1]))**.75;r.light=Lt(r.light,1.08*f*(1+.08*h));let m=B(.7,2.2,Math.log(r.light[1]/r.dark[1]));r.dark=_c(Lt(r.dark,(.92-.42*m-.2*B(.3,.9,e[1]))*f),Lt(r.light,.75),.6*B(.03,.016,r.length)*(l?.15+.7*B(.5,1.3,r.light[1]):r.calm));let v=Lt(_c(r.dark,r.light,r.mean),.6+.35*B(.03,.016,r.length));return r.skin=[...v,Math.log(r.light[1]/r.dark[1])],r}var U2=`${cn}${$o}${Ko(Bc.axis(1),Bc.slant,.74,.64)}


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
`;var Et={skeleton:Pc,feet:{fore:{sole:[.255,.36],under:-.075,flat:.8,push:.5,fold:1.1},hind:{sole:[-.29,-.18],under:.02,flat:.8,push:.6,fold:.75}},neck:2,head:3,jaw:4,tail:15,coat:(t,o=Ka,n=Ka*Eo)=>Oo(t,qc,o,5,n),look:{skin:U2,coat:!0},create(t,o,n){let e=Ho(t,n,bo(o,qc,n),Ka),s=et(t,o,{...Et.look,hair:e});return s.skeleton(Pc),s.hair=e,s},dress(t,o){let n=o?.85:1;t.hair.dim(n),t.material(0,{color:[n,n,n],roughness:1}),t.material(2,{color:[.011,.015,.021],roughness:.7,metalness:.75}),t.material(10,{color:Ae("#0f0c0c"),roughness:.75,metalness:.5}),t.material(11,{color:[n,n,n],roughness:1}),t.material(3,{color:Ae("#b8ac99"),roughness:.6,glow:o?.15:0}),t.material(6,{color:Ae("#1c1a18"),roughness:.35}),t.material(7,{color:Ae("#2a1013"),roughness:.9}),t.material(8,{color:Ae("#c06a80"),roughness:.9}),t.material(9,{color:[1.6*n,1.52*n,1.36*n],roughness:.5})}};var V=1/2.24,l0=-.1,tt=1.45,f1=.42,q2=0,Hc=.24,ct=-5.4,Ot=5.4,E0=-5.2,O0=4.4,T0=240,rt=230,An=[8,23],N2=1.3,h1=3.4,ht=tt+.22,ns=192,Ie=552,Dn=(O0-E0)/Ie,Ja=256,ja=768,ze=1/60,as=8,Gc=.14,O2=1.2,Wc=768,$c=2208,Kc=512,Jc=1472,ss=8,Va=27,jc=28,H2={f:[.24,.24,.86],w:[.3,.3,.42],g:[.3,.3,.46],c:[.12,.12,.22]},Re=.02,ee=.06,k0=.78,rs=h0.length*V,Nt=tt-rs-.02,Fn=h0.floor*V,M0={f:[2.05,.05],w:[1.86,-.42],g:[1.9,1.16],c:[2.12,.42]},ne=tt+.1,Vc={w:{"-1":{out:[M0.w,[1.61,.23]],home:[[1.61,.12],[1.85,-.1],M0.w]},1:{out:[M0.w,[1.66,.4]],home:[[1.66,.62],[1.86,.25],M0.w]}},g:{"-1":{out:[M0.g,[1.61,1.33]],home:[[1.61,1.46],[1.84,1.42],M0.g]},1:{out:[M0.g,[1.66,1.15]],home:[[1.66,.9],[1.87,1],M0.g]}}},G2={w:-.04,g:.04},qt={w:ea(Et.skeleton,Et.feet),g:ea(X0.skeleton,X0.feet)},zo={f:V,w:V,g:V,c:.42/.36*V},Yc=1.87*V+.3,W2={w:3.6,g:2.5},$2={w:.64,g:.5},K2={w:.66,g:.64},Sn=1.5,Ce=.25,J2=4*Math.PI/(Ce+Sn),j2=.3,Xc={hop:.17,row:.26},Qc=2,ke={every:1.22,rests:.26},V2=.5,Y2=1.4,X2=2.2,Ya=2.4,Zc=.55,Te=[.92,.09,.43,.4],Q2=[[8,9,12],[10,11,13]].map(t=>({bones:t,joints:t.map(o=>yt.skeleton.find(([n])=>n===o)[2])})),Se={hips:_0.high+.088,ahead:.6,aside:.13,toes:.26,high:.108},Xa=[yt.skeleton[0][2],yt.skeleton[1][2],yt.arm.shoulder],t1=.07,o1=.41,zn={at:[.18,.066,.02],fingers:[-.16,-.24,.95],out:[.8,-.6,0],elbow:[1,-1,-.4]},Z2={at:[.089,1.632,.004],fingers:[-.08,.62,-.78],out:[1,0,.1],elbow:[.65,-.4,.8]},In=[(M0.c[0]-Nt)/V,(M0.c[1]-k0)/V],Qa=Math.atan2(In[0]-1.92,In[1]),so=[In[0]-o1*Math.sin(Qa),In[1]-o1*Math.cos(Qa),Qa],e1=-.72,n1=-.83,ro=Math.PI/2,tf={"-1":{out:[[-1.36,0,-ro],[-2,-.04,-1.7],[-2.6,-.36,-2],[-so[0],so[1],-so[2]],[-so[0],so[1],-so[2]]],back:t=>[[-2.16,-.18,-.7],[-1.32,0,.5],[-.97,0,-.6],[t,0,-ro],[t,0,-ro]]},1:{out:[[-.62,0,-.2],[.1,0,.95],[.74,0,1.5],[1.38,0,ro],[2,-.04,1.7],[2.6,-.36,2],so,so],back:t=>[[2.16,-.2,3.4],[1.34,0,4.6],[.66,0,3*ro],[.02,0,3*ro],[-.68,0,3*ro],[t,0,3*ro]]}},of=[[-1.68,.46,.36],[1.68,.46,.36],[_0.seat,_0.high,.32]],te={oars:[0,.22],hands:[.12,.22],feet:[0,.18],up:[.04,.33],sets:.15},ko={down:[0,.26],feet:[.1,.34],hands:[.14,.3],oars:[.24,.46],ready:.26},oe={down:.32,stays:.06,up:.34,comes:.1},kn=.4,ef=.3,a1={middle:.13,wide:.49},s1={clear:.15,dip:.125},nf=.075,af=1.36,r1={catch:[.3,-1,-.25],finish:[1,-.6,-.6]},Yt=2*Math.PI,sf=9500,rf=480,Za=900,c1=.8,ts=[[-.95,-1.15,.13,.4,0],[-.62,-.92,.1,2.1,1],[-1.05,-.62,.085,4,0],[.82,-1.62,.12,1.2,0],[1.02,-1.3,.09,5.1,1],[.6,-1.95,.08,3.3,0],[-.4,-2.2,.1,.9,1],[-.85,-2.5,.08,2.6,0]];function cs(t){let o=t;return()=>(o=o*16807%2147483647,(o-1)/2147483646)}var ls=(t,o,n)=>{let e=Math.min(1,Math.max(0,(n-t)/(o-t)));return e*e*(3-2*e)};function Tn(t,o){let n=Math.imul(t,374761393)+Math.imul(o,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function To(t,o){let n=Math.floor(t),e=Math.floor(o),s=t-n,c=o-e,a=s*s*(3-2*s),l=c*c*(3-2*c),r=Tn(n,e),h=Tn(n+1,e),i=Tn(n,e+1),f=Tn(n+1,e+1);return r+(h-r)*a+(i-r)*l+(r-h-i+f)*a*l}var Le=t=>.09*Math.sin(.62*t-.48)+.035*Math.sin(1.7*t+1.1);function co(t,o){let n=Math.abs(t-Le(o)),e=Math.max(0,1-(n/tt)**2),s=ls(tt,tt+Hc,n),c=.026*(To(t*3.1,o*3.1)-.5)+.012*(To(t*9.3+4,o*9.3)-.5),a=.04*(To(t*.9+7,o*.9)-.5)+.014*(To(t*3.7,o*3.7+3)-.5),l=.07*ls(tt+Hc,tt+2.6,n);return l0-f1*e**1.15+c*e+(q2-l0)*s+(a+l)*s}var Xt=new Float32Array((T0+1)*(rt+1));for(let t=0;t<=rt;t++)for(let o=0;o<=T0;o++)Xt[t*(T0+1)+o]=co(ct+(Ot-ct)*o/T0,E0+(O0-E0)*t/rt);function At(t,o){let n=Math.min(T0-1e-4,Math.max(0,(t-ct)/(Ot-ct)*T0)),e=Math.min(rt-1e-4,Math.max(0,(o-E0)/(O0-E0)*rt)),s=Math.floor(n),c=Math.floor(e),a=n-s,l=e-c,r=c*(T0+1)+s;return(Xt[r]*(1-a)+Xt[r+1]*a)*(1-l)+(Xt[r+T0+1]*(1-a)+Xt[r+T0+2]*a)*l}function*cf(){let t=new Float32Array((T0+1)*(rt+1)*3),o=new Float32Array((T0+1)*(rt+1)*3),n=new Uint16Array(T0*rt*6),e=(Ot-ct)/T0,s=(O0-E0)/rt,c=(r,h)=>Xt[Math.min(rt,Math.max(0,h))*(T0+1)+Math.min(T0,Math.max(0,r))];for(let r=0;r<=rt;r++)for(let h=0;h<=T0;h++){let i=r*(T0+1)+h,f=-(c(h+1,r)-c(h-1,r))/(2*e),m=-(c(h,r+1)-c(h,r-1))/(2*s),v=Math.hypot(f,1,m);t[i*3]=ct+e*h,t[i*3+1]=Xt[i],t[i*3+2]=E0+s*r,o[i*3]=f/v,o[i*3+1]=1/v,o[i*3+2]=m/v}let a=[],l=0;for(let r=0;r<rt;r+=An[1]){for(let h=0;h<T0;h+=An[0]){let i=l;for(let f=r;f<r+An[1];f++)for(let m=h;m<h+An[0];m++){let v=f*(T0+1)+m;n.set([v,v+T0+1,v+1,v+1,v+T0+1,v+T0+2],l),l+=6}a.push(lf(t,n.subarray(i,l),i))}yield}return{positions:t,normals:o,indices:n,extra:null,patches:a}}function lf(t,o,n){let s=Array.from(o,i=>Array.from(t.subarray(i*3,i*3+3))),[c,a]=[Math.min,Math.max].map(i=>[0,1,2].map(f=>i(...s.map(m=>m[f])))),l=c.map((i,f)=>(i+a[f])/2),r=[];for(let i=0;i<s.length;i+=3){let[f,m,v]=s.slice(i,i+3),[M,y]=[m,v].map(x=>x.map((g,E)=>g-f[E]));r.push(jn([0,0,0],[M[1]*y[2]-M[2]*y[1],M[2]*y[0]-M[0]*y[2],M[0]*y[1]-M[1]*y[0]]))}let h=jn([0,0,0],r.reduce((i,f)=>i.map((m,v)=>m+f[v]),[0,0,0]));return{first:n,count:o.length,least:c,most:a,middle:l,radius:Math.max(...s.map(i=>Math.hypot(...i.map((f,m)=>f-l[m])))),axis:h,spread:Math.acos(Math.min(1,...r.map(i=>i.reduce((f,m,v)=>f+m*h[v],0))))}}function is(t,o){let n=[],e=[],s=[];for(let c=0;c<=o;c++)for(let a=0;a<=t;a++)n.push(2*a/t-1,0,2*c/o-1),e.push(0,1,0);for(let c=0;c<o;c++)for(let a=0;a<t;a++){let l=c*(t+1)+a;s.push(l,l+t+1,l+1,l+1,l+t+1,l+t+2)}return{positions:new Float32Array(n),normals:new Float32Array(e),indices:n.length/3>65535?new Uint32Array(s):new Uint16Array(s),extra:null}}function ff(){let t=is(80,200);for(let o=2;o<t.positions.length;o+=3)t.positions[o]=E0+(t.positions[o]+1)/2*(O0-E0);return t}function fs(t,o,n,e,s,c){let a=s-n,l=c-e,r=Math.max(0,Math.min(1,((t-n)*a+(o-e)*l)/(a*a+l*l)));return Math.hypot(t-n-r*a,o-e-r*l)}function os(t,o,n){let e=Math.sign(t)||1,s=e*ne;return Y0.every(c=>Math.hypot(t-e*M0[c][0],o-M0[c][1])>n&&fs(t,o,e*M0[c][0],M0[c][1],s,k0)>n*.8)&&fs(t,o,e*M0.f[0],M0.f[1],e*M0.c[0],M0.c[1])>n*.8&&!(Math.abs(o-k0)<.6&&Math.abs(t)<ne+.25)}function hf(t,o){let n=Math.sign(t)||1,e=Y0.reduce((s,c)=>Math.min(s,Math.hypot(t-n*M0[c][0],o-M0[c][1]),.08+1.3*fs(t,o,n*M0[c][0],M0[c][1],n*ne,k0)),Math.hypot(t-n*ne,o-k0));return Math.max(0,Math.min(1,1.25-e/.2))}var lo=(function(){let o=cs(7),n=[],e=[],s=[],c=[],a=(r,h,i)=>Le(h)+r*(tt+i);for(let r of[-1,1]){for(let h=0,i=0;h<9&&i<600;i++){let f=-2.6+o()*4.6,m=a(r,f,-.06+o()*.14);if(os(m,f,.24)){let v=.025+o()*.045;n.push([m,At(m,f)+v*.25,f,v*1.3,v*.8,v,o()*6.3,1]);for(let M=0;M<2;M++){let y=.012+o()*.02,x=m+r*(o()-.4)*.12,g=f+(o()-.5)*.2;n.push([x,At(x,g)+y*.3,g,y*1.3,y*.75,y,o()*6.3,1])}h+=1}}for(let h=0,i=0;h<6&&i<600;i++){let f=r*(tt+.45+o()*1.6),m=-2.2+o()*3.9;if(os(f,m,.32)){let v=.025+o()*.03;n.push([f,At(f,m)-v*.25,m,v*1.3,v*.6,v,o()*6.3,0]),h+=1}}[-2.1,-1.35,-.45,1.75,2.2].forEach(h=>{for(let i=0;i<4;i++){let f=h+(o()-.5)*.22,m=a(r,f,-.02+o()*.09);e.push([m,At(m,f),f,.2+o()*.12,.02+o()*.035,(r<0?1:-1)*Math.PI/2+(o()-.5)*.9])}}),s.push([r*3.2,At(r*3.2,-1.2),-1.2,.3],[r*2.15,At(r*2.15,-2.05),-2.05,.24],[r*3.15,At(r*3.15,1.35),1.35,.27]);for(let h=0,i=0;h<12&&i<900;i++){let[f,m]=[r*(tt+.45+o()*1.9),-2.4+o()*4.4],v=o()<.45?1:0;if(os(f,m,.16)&&!s.some(([M,,y,x])=>Math.hypot(f-M,m-y)<x*1.7)){for(let M=0,y=4+Math.floor(o()*8);M<y;M++){let[x,g]=[o()*Yt,.2*o()**.7],[E,S]=[f+Math.sin(x)*g,m+Math.cos(x)*g];c.push([E,At(E,S),S,.045+o()*.03,v])}h+=1}}}let l=[[-3.4,-2.1,2.9,.08,.5],[-1.95,-3.1,2,.06,2.1],[-4.2,-.3,2.5,.1,4.4],[3.05,-2.2,3.1,.07,3.2],[4.1,-.6,2.5,.09,1.3],[2,-3.3,1.9,.05,5.2]].map(([r,h,i,f,m])=>[r,At(r,h),h,i,f,m,1-ls(0,h1,h-E0)]);return{stones:n,cattails:e,bushes:s,flowers:c,grove:l}})();function t5(t){let o=t<520;return{target:[0,.08,.3],points:[[-2.24,l0,-.7],[2.24,l0,-.7],[-2.24,l0,1.42],[2.24,l0,1.42],[-M0.f[0],Yc,M0.f[1]],[M0.f[0],Yc,M0.f[1]]],margin:o?.86:.95,azimuth:0,elevation:o?.72:.56,minElevation:.2,sway:0,nearest:.3,farthest:1.12,roam:{x:[-2.35,2.35],y:[.08,.72],z:[-1.4,1.5]}}}var Y=t=>t.toFixed(5),Cn=`vec2(${Y(1/ns)}, ${Y(1/Ie)})`,hs=8,u1=`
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
`,Bn=`
uniform sampler2D uWaves;
uniform float uDrift;
vec4 surfaceAt(vec2 p) {
return texture(uWaves, waterUv(p - vec2(0.0, uDrift)));
}
`,d1=`
uniform float uTime;
${Bn}
${u1}
vec2 slopeOf(vec2 p) {
return surfaceAt(p).yz + fineWaves(p, uTime, 1.0);
}
`,Pn=`
float hash(vec2 p) {
return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float noise(vec2 p) {
vec2 i = floor(p);
vec2 f = fract(p);
vec2 u = f * f * (3.0 - 2.0 * f);
return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
`,Tt=`
uniform sampler2D uGround;
float ground(vec2 p) {
vec2 uv = (p - vec2(${Y(ct)}, ${Y(E0)})) / vec2(${Y(Ot-ct)}, ${Y(O0-E0)});
uv = (uv * vec2(${T0}.0, ${rt}.0) + 0.5) / vec2(${T0+1}.0, ${rt+1}.0);
return texture(uGround, uv).r;
}
float sheltered(vec2 p) {
return texture(uGround, (p - vec2(${Y(ct)}, ${Y(E0)})) / vec2(${Y(Ot-ct)}, ${Y(O0-E0)})).g;
}
vec2 waterUv(vec2 p) {
return vec2((p.x + ${Y(ht)}) / ${Y(2*ht)}, (p.y - ${Y(E0)}) / ${Y(O0-E0)});
}
float edgeFade(vec2 p) {
float d = min(min(p.x - ${Y(ct)}, ${Y(Ot)} - p.x), ${Y(O0)} - p.y);
return smoothstep(0.0, ${Y(N2)}, d) * smoothstep(0.0, ${Y(h1)}, p.y - ${Y(E0)});
}
`,m1=`
float meadowSun(vec3 world, vec3 n) {
vec2 c = abs((uLightViewProj * vec4(world, 1.0)).xy);
float shade = smoothstep(0.62, 0.95, sheltered(world.xz + uLightDir.xz * 1.5));
return mix(shadowAt(world, n), shade, smoothstep(0.8, 0.98, max(c.x, c.y)));
}
`,uf=`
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
`,df=`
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
`,mf=`
in vec3 vWorld;
in vec3 vNormal;
uniform vec3 uSoil;
uniform vec3 uMud;
uniform vec3 uSand;
uniform vec3 uStone;
uniform vec4 uWorn[12];
${Pn}${Fc}
${Tt}${m1}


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
float above = vWorld.y - ${Y(l0)};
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
`,pf=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aBlade;
layout(location = 4) in vec4 aVary;
uniform float uLean;
${Tt}
out vec3 vWorld;
out vec3 vNormal;
out float vHeight;
flat out float vShade;
void main() {
float h = aPosition.y;
float c = cos(aBlade.w);
float s = sin(aBlade.w);
float bend = h * h * aBlade.z;
vec3 tangent = vec3(c, 0.0, -s);
vec3 lean = vec3(sin(aVary.z), 0.0, cos(aVary.z)) * uLean;
vec3 base = vec3(aBlade.x, ground(aBlade.xy) - 0.004, aBlade.y);
vec3 world = base + tangent * (aPosition.x * aVary.w * (1.0 - 0.88 * h)) + vec3(0.0, h * aBlade.z, 0.0) + lean * bend;
world.y -= dot(lean, lean) * bend * 0.3;
vWorld = world;
vNormal = normalize(vec3(s, 0.9, c));
vHeight = h;
vShade = aVary.y;
gl_Position = uViewProj * vec4(world, 1.0);
}
`,vf=`
in vec3 vWorld;
in vec3 vNormal;
in float vHeight;
flat in float vShade;
uniform vec3 uBase;
uniform vec3 uTip;
uniform vec3 uDry;
${Tt}${m1}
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
`,p1=`
uniform vec4 uHull;
float draught(vec2 p, float low) {
float u = min(abs(p.x) / ${Y(h0.length)}, 1.0);
float beam = 0.08 + 0.36 * pow(1.0 - pow(u, 2.4), 0.62);
float round = max(1.0 - p.y * p.y / (beam * beam), 0.0);
return (${Y(-h0.keel)} + low) * (1.0 - pow(u, 6.0)) * round * round;
}
vec2 fromLane(vec2 uv, float drift) {
return vec2(mix(${Y(-ht)}, ${Y(ht)}, uv.x), mix(${Y(E0)}, ${Y(O0)}, uv.y) + drift - ${Y(k0)}) / ${Y(V)};
}
`,xf=`${B0}
uniform sampler2D uState;
uniform vec2 uGrid;
uniform vec4 uSource[${as}];
${Tt}
${p1}
in vec2 vUv;
out vec4 outColor;
void main() {
vec2 uv = vUv - vec2(0.0, uGrid.y);
vec4 now = texture(uState, uv);
vec4 near = vec4(0.0);
vec2 far = vec2(0.0);
vec2 slope = vec2(0.0);
vec2 a = vec2(1.73, 0.0);
vec2 b = vec2(7.59, 3.34);
for (int i = 0; i < 4; i++) {
vec4 n = texture(uState, uv + a * ${Cn});
vec4 l = texture(uState, uv + b * ${Cn});
vec4 r = texture(uState, uv + b.yx * ${Cn});
near += vec4(n.r * n.a, n.gb, n.a);
slope += a * n.r;
far += vec2(l.r * l.a + r.r * r.a, l.a + r.a);
a = vec2(-a.y, a.x);
b = vec2(-b.y, b.x);
}
vec2 q = fromLane(vUv, uGrid.x);
vec2 p = q * ${Y(V)} + vec2(0.0, ${Y(k0)});

float wet = smoothstep(0.0, 0.09, ${Y(l0)} - ground(p));
float change = mix(now.g, near.y * 0.25, 0.015) + 0.0234 * (near.x - now.r * near.w) + 0.00156 * (far.x - now.r * far.y);
float foam = mix(now.b, near.z * 0.25, 0.1) * 0.985 + 0.025 * smoothstep(0.4, 1.0, length(slope) * ${Y(Re/(2*1.73*1.73*Dn))});
change *= mix(0.9, 0.995, wet);
float next = (now.r + change) * mix(0.94, 0.9995, wet) * smoothstep(0.0, 0.04, vUv.y) * smoothstep(1.0, 0.96, vUv.y);
if (abs(q.y) < 0.6) {
float pushed = draught(q - vec2(uHull.x, 0.0), uHull.y) - draught(q - vec2(uHull.z, 0.0), uHull.w);
next += pushed * ${Y(O2*V/Re)};
}

float churned = 0.0;
for (int i = 0; i < ${as}; i++) {
vec4 s = uSource[i];
if (s.w != 0.0) {
vec2 d = (p - s.xy) / s.z;
float r = dot(d, d);
float high = s.w * exp(-r);
next += s.z > 0.0 ? high * (1.0 - r) : high;
foam += s.z > 0.0 ? 0.02 * abs(high) : 0.0;
churned += s.z > 0.0 ? 0.0 : high;
}
}
foam += 0.1 * abs(churned);
outColor = vec4(next, change, min(foam, 1.0), wet);
}
`,gf=`${B0}
uniform sampler2D uState;
uniform vec2 uGrid;
${p1}
in vec2 vUv;
out vec4 outColor;
float high(float x, float z) {
return dot(texture(uState, vUv + vec2(x, z) * ${Cn}).rg, vec2(${Y(Re)}, ${Y(Re)} * uGrid.y));
}
void main() {
vec2 slope = vec2(high(1.0, 0.0) - high(-1.0, 0.0), high(0.0, 1.0) - high(0.0, -1.0)) / ${Y(2*Dn)};

float height = tanh(high(0.0, 0.0) / ${Y(ee)});
slope *= 1.0 - height * height;
height *= ${Y(ee)};

height -= max(height, 0.0) * smoothstep(0.0, 0.05, draught(fromLane(vUv, uGrid.x) - vec2(uHull.x, 0.0), 0.0));
outColor = vec4(height, slope, texture(uState, vUv).b);
}
`,Mf=`
layout(location = 0) in vec3 aPosition;
${Tt}
${d1}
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
vec3 p = vec3(mix(${Y(-ht)}, ${Y(ht)}, uv.x), ${Y(l0)}, mix(${Y(E0)}, ${Y(O0)}, uv.y));
vec4 wave = surfaceAt(p.xz);
vec2 slope = wave.yz + fineWaves(p.xz, uTime, 1.0);
vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y));
vec3 light = -uLightDir.xyz;
vBefore = bed(p, refract(light, vec3(0.0, 1.0, 0.0), 0.75));
vAfter = bed(p + vec3(0.0, wave.x, 0.0), refract(light, n, 0.75));
gl_Position = vec4(waterUv(vAfter.xz) * 2.0 - 1.0, 0.0, 1.0);
}
`,wf=`
in vec3 vBefore;
in vec3 vAfter;
out vec4 outColor;
void main() {
float before = length(dFdx(vBefore)) * length(dFdy(vBefore));
float after = length(dFdx(vAfter)) * length(dFdy(vAfter));
outColor = vec4(clamp(before / max(after, 1e-12), 0.0, ${hs.toFixed(1)}) / ${hs.toFixed(1)}, 0.0, 0.0, 1.0);
}
`,Ln=[.8,.28],yf=`${B0}
${Pn}
${Tt}
in vec2 vUv;
out vec4 outColor;
void main() {
vec2 p = mix(vec2(${Y(-ht)}, ${Y(E0)}), vec2(${Y(ht)}, ${Y(O0)}), vUv);
float ripples = sin(p.y * 46.0 + noise(p * 5.0) * 5.0) * 0.5 + 0.5;
float sand = 0.82 + 0.12 * ripples + 0.12 * noise(p * 90.0);
outColor = vec4((sand - ${Y(Ln[0])}) / ${Y(Ln[1])}, smoothstep(0.55, 0.75, noise(p * 26.0)),
mix(noise(p * 60.0), noise(p * 40.0), smoothstep(0.17, 0.21, ${Y(l0)} - ground(p))), smoothstep(0.55, 0.8, noise(p * 3.0 + 11.0)));
}
`,bf=`
${Tt}
in vec2 vUv;
void main() {
vec2 p = mix(vec2(${Y(-ht)}, ${Y(E0)}), vec2(${Y(ht)}, ${Y(O0)}), vUv);
vec3 up = vec3(0.0, 1.0, 0.0);
outColor = vec4(shadowAt(vec3(p.x, min(ground(p), ${Y(l0)}), p.y), up), shadowAt(vec3(p.x, ${Y(l0)}, p.y), up), 0.0, 1.0);
}
`,v1=`
float march(vec3 p, float deep, vec3 r) {
float down = max(-r.y, 0.15);
float t = max(deep, 0.0) / down;
for (int i = 0; i < 4; i++) {
vec3 q = p + r * t;
t = max(t - (q.y - ground(q.xz)) / down, 0.0);
}
return t;
}
`,l1=`
layout(location = 0) in vec3 aPosition;
uniform vec4 uShaded[${ss}];
uniform vec3 uFirst;
${Tt}
${Bn}
${v1}
out vec3 vWorld;
flat out vec2 vNear;
void main() {
vec3 world = vec3(aPosition.x * ${Y(ht)}, ${Y(l0)}, aPosition.z);
vec3 up = vec3(0.0, 1.0, 0.0);
vec3 ray = refract(normalize(world - uCamera.xyz), up, 0.75);
vec3 first = refract(normalize(world - uFirst), up, 0.75);
vec3 bed = world + ray * march(world, world.y - ground(world.xz), first) * max(-first.y, 0.15) / max(-ray.y, 0.15);
vNear = vec2(0.0);
for (int i = 0; i < ${ss}; i++) {
vec4 a = vec4(bed.xz, world.xz) - uShaded[i].xyxy;
vec4 b = uShaded[i].zwzw - vec4(bed.xz, world.xz);
vNear += step(0.0, min(min(a.xz, a.yw), min(b.xz, b.yw)));
}
world.y += surfaceAt(world.xz).x;
vWorld = world;
gl_Position = uViewProj * vec4(world, 1.0);
}
`,Ef=`
in vec3 vWorld;
flat in vec2 vNear;
uniform sampler2D uReflection;
uniform sampler2D uCaustics;
uniform sampler2D uBed;
uniform sampler2D uShade;
uniform vec4 uWater;
uniform vec3 uScatter;
uniform vec3 uAbsorb;
uniform vec3 uFoam;
uniform vec3 uSand;
uniform vec3 uMud;
uniform vec3 uStone;
uniform vec3 uWeed;
uniform vec3 uFirst;
${Pn}
${Tt}
${Bn}
${u1}


vec3 sky(vec3 r) {
vec3 radiance = vec3(0.0);
for (int i = 0; i < 5; i++) {
vec4 lobe = uEnv[2 * i];
float m = sqrt(lobe.w * lobe.w + 160000.0 + 800.0 * lobe.w * dot(lobe.xyz, r));
radiance += uEnv[2 * i + 1].rgb * exp(m - lobe.w - 400.0) * 400.0 / m;
}
return radiance;
}
${v1}

vec3 bedColor(vec2 p, float depth) {
vec4 bed = texture(uBed, waterUv(p));
float tone = 0.7 + 0.5 * bed.b;
vec3 color = uSand * (${Y(Ln[0])} + ${Y(Ln[1])} * bed.r);
color = mix(color, uStone * tone, bed.g * (1.0 - smoothstep(0.08, 0.25, depth)));
color = mix(color, uWeed * tone, 0.8 * bed.a * smoothstep(0.12, 0.3, depth));
return mix(uMud * 0.6, color, smoothstep(0.0, 0.035, depth));
}
void main() {
if (buried()) {
return;
}
vec2 p = vWorld.xz;
float t = uWater.x;
vec4 wave = surfaceAt(p);
vec3 world = vec3(p.x, ${Y(l0)} + wave.x, p.y);
vec2 g = wave.yz + fineWaves(p, t, 0.5);
vec3 up = vec3(0.0, 1.0, 0.0);
vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
vec3 v = normalize(uCamera.xyz - world);

float grazing = 1.0 - max(dot(normalize(vec3(-g.x - wave.y, 1.0, -g.y - wave.z)), v), 0.0);
float fresnel = 0.02 + 0.98 * grazing * grazing * grazing * grazing * grazing;

vec4 image = uWater.y > 0.5 ? texture(uReflection, gl_FragCoord.xy * uViewport.zw + clamp(n.xz * 0.045, -0.0225, 0.0225)) : vec4(0.0);
vec3 reflected = image.rgb / max(1.0 - max(max(image.r, image.g), image.b), 0.02);
if (image.a < 1.0) {
reflected = mix(sky(reflect(-v, n)), reflected, image.a);
}
vec3 ray = refract(-v, n, 0.75);
float depthHere = world.y - ground(p);


vec3 first = refract(-normalize(uFirst - world), n, 0.75);
float travel = march(world, depthHere, first) * max(-first.y, 0.15) / max(-ray.y, 0.15);
vec3 bedPoint = world + ray * travel;
float depth = max(${Y(l0)} - bedPoint.y, 0.0);
float caustic = uWater.z > 0.5 ? texture(uCaustics, waterUv(bedPoint.xz)).r * ${hs.toFixed(1)} : 1.0;
vec3 L = uLightDir.xyz;
vec3 sun = uLightColor.rgb * uLightDir.w;
vec3 skylight = irradiance(up);
float foam = 0.0;

if (depthHere < 0.009) {
float churn = noise(vec2(p.x * 16.0, p.y * 9.0 - t * 0.9)) * 0.6 + noise(vec2(p.x * 37.0, p.y * 23.0 - t * 1.7)) * 0.4;
foam = (1.0 - smoothstep(0.0, 0.006, depthHere + (churn - 0.5) * 0.006)) * 0.75;
}
if (wave.w > 0.02) {
float bubbles = noise(p * vec2(58.0, 42.0) + vec2(0.0, -t * 0.4)) * 0.6 + noise(p * 131.0) * 0.4;
foam = max(foam, smoothstep(0.3, 0.75, wave.w * 1.3 + (bubbles - 0.5) * 0.9) * 0.8 * smoothstep(0.02, 0.12, wave.w));
}
Material glint;
glint.albedo = vec3(0.0);
glint.roughness = 0.07;
glint.metalness = 0.0;
glint.emissive = vec3(0.0);
glint.ao = 1.0;
vec3 glitter = brdf(glint, n, v, L, sun);


vec2 shade = vec2(texture(uShade, waterUv(bedPoint.xz)).r, texture(uShade, waterUv(p)).g);
if (vNear.x > 0.0) {
shade.x = shadowAt(vec3(bedPoint.x, min(ground(bedPoint.xz), ${Y(l0)}), bedPoint.z), up);
}
if (vNear.y > 0.0 && shared(vec2(glitter.g + foam > 0.002 ? 1.0 : 0.0)).x > 0.0) {
shade.y = shadowAt(world, n);
}
vec3 sunlight = sun * max(L.y, 0.0) * caustic * exp(-uAbsorb * depth / max(L.y, 0.3)) * shade.x;
vec3 bed = bedColor(bedPoint.xz, depth) * (sunlight + skylight * exp(-uAbsorb * depth * 1.4)) / PI;
vec3 scattered = uScatter * skylight / PI * (1.0 - exp(-2.6 * travel));
vec3 color = mix(bed * exp(-uAbsorb * travel) + scattered, reflected, fresnel) + glitter * shade.y;
vec3 lit = (skylight + sun * max(L.y, 0.0) * shade.y) / PI;
writeFading(mix(color, uFoam * lit, foam), edgeFade(p), 1.0);
among();
}
`,Af=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aTag;
layout(location = 3) in vec4 aPad;
layout(location = 4) in float aFlower;
uniform float uTime;
${Tt}
${Bn}
out vec3 vWorld;
out vec3 vNormal;
out vec2 vLocal;
flat out int vPart;
void main() {
vec3 p = aPosition * aPad.z * (aTag.x > 0.5 ? aFlower : 1.0);
float yaw = aPad.w + 0.12 * sin(uTime * 0.45 + aPad.x * 7.0);
float c = cos(yaw);
float s = sin(yaw);
vec4 wave = surfaceAt(aPad.xy);
vec2 slope = wave.yz;
vec3 n = vec3(c * aNormal.x + s * aNormal.z, aNormal.y, -s * aNormal.x + c * aNormal.z);
p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
p.y += dot(slope, p.xz);
n = normalize(n - vec3(slope.x, 0.0, slope.y) * n.y);
vec3 world = vec3(aPad.x, ${Y(l0)} + wave.x + 0.006, aPad.y) + p;
vWorld = world;
vNormal = n;
vLocal = aPosition.xz;
vPart = int(aTag.x + 0.5);
gl_Position = uViewProj * vec4(world, 1.0);
}
`,Ff=`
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
among();
}
`,zf=`
float density(vec3 p, float beyond) {
float high = max(p.y - ${Y(l0)}, 0.0);
float edge = min(min(p.x - ${Y(ct)}, ${Y(Ot)} - p.x), min(p.z - ${Y(E0)}, ${Y(O0)} - p.z));
float there = (1.0 - smoothstep(1.2, 4.0, edge)) * smoothstep(-0.2, 1.4, beyond);
float wisps = puffs(p * vec3(0.16, 0.3, 0.16) + uDrift) * 0.62 + puffs(p * vec3(0.43, 0.8, 0.43) - uDrift * 1.7) * 0.38;
return there * (0.05 * exp(-0.4 * high) + 0.2 * exp(-1.6 * high) * (0.35 + 1.1 * smoothstep(0.36, 0.7, wisps)));
}
`,i1={ahead:0,prowl:0,lunge:0,jaws:0,shake:0,sniff:0,notice:0,graze:0,low:0,gape:0,tug:0,chew:0,startle:0,away:1,buckle:0,fall:0,slump:0,aside:0,sunk:0,grief:0,aim:0,reach:0,height:0};function kf(){let t=[-1,0,0,1,0,0,-.8,.34,0,.8,.34,0,-.52,.68,0,.52,.68,0,0,1,0],o=t.map((e,s)=>s%3===2?1:0),n=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6];return{positions:new Float32Array(t),normals:new Float32Array(o),indices:new Uint16Array(n),extra:null}}var st=t=>t*t*(3-2*t),K0=t=>Math.min(1,Math.max(0,t)),x1={skin:Mc(l0,V),samplers:{uGlimmer:pn}};function o5(t){t.mist={ok:!1},t.plated=!0,[yt.look,Et.look,X0.look,x1,Uo.look,Zo.look(l0),{}].forEach(o=>Gs(t,o))}var Rn=36e3;async function De(t,o=null){let n=await Lc(t);return Qo((function*(){let s=yield*Rc(n);return o?[s,yield*o(s)]:[s]})())}var e5=new Map([["farmer",()=>De(Yn,yt.coat)],["trees",()=>Qo(Na(!1))],["ground",()=>Qo(cf())],["w",()=>De(Qn,t=>Et.coat(t,Rn))],["g",()=>De(Xn,t=>X0.coat(t,Rn))],["banks",()=>Qo(Zo.meshes(lo))],["bushes",()=>Qo(Na(!0))],["c",()=>De(Ks)]]),es=async(t,o)=>(await De(t,n=>o(n,1/0)))[1].data,n5=new Map([["w",()=>es(Qn,(t,o)=>Et.coat(t,Rn,o))],["g",()=>es(Xn,(t,o)=>X0.coat(t,Rn,o))],["farmer",()=>es(Yn,yt.coat)]]);function Tf(t,o,n){let{gl:e}=t,s={w:Et.create(t,...n.w),g:X0.create(t,...n.g),c:Uo.create(t,...n.c)},c=yt.create(t,...n.farmer),a=wc(t,{water:`${Tt}${d1}`,samplers:{uWaves:4,uGround:8},set:$n,grid:is(256,64),scale:V}),l=et(t,Aa.mesh(),{...x1,bind:()=>a.bind()}),r=et(t,Aa.lid(),{mask:!0}),h=yo.mesh(),i=[0,1].map(()=>et(t,h)),f=et(t,Fa.mesh()),m=Zo.create(t,n.banks,l0),v=xc(t,{trees:lo.grove,bushes:lo.bushes},[...n.trees,...n.bushes]),M=new Float32Array(Xt.length*2);Xt.forEach((u,p)=>{M[p*2]=u,M[p*2+1]=v.shelter(ct+(Ot-ct)*(p%(T0+1))/T0,E0+(O0-E0)*Math.floor(p/(T0+1))/rt)});let y=[...Object.values(s),c,l,r,...i,f,...m,v];t.mist=Os(t,{within:[[ct,l0,E0],[Ot,2.7,O0]],from:-.2,beyond:4,cast:()=>v.draw("shadow",.16),air:zf});let x=new Float32Array(4),g=new Float32Array(as*4),E=[0,1,2].map(()=>new Float32Array(8).fill(NaN)),S=0,z=new Float32Array(ss*4),D=new Float32Array(48),b=new Float32Array(Za*8),T=new Float32Array(ts.flat()),U=cs(23),w=Object.fromEntries(Y0.map(u=>[u,{x:0,y:0,z:0,yaw:0,walk:0,lift:0,aboard:0,level:!1,bears:null,stood:[0,0],sit:0,feet:0,hands:0,trails:0,foot:null,bend:0,stoop:null,holding:!1,grasp:0,back:0,...i1}])),A={f:!1,w:!1,g:!1,c:!1,boat:!1},C={start:-10,x:0,z:0,heading:0,splashed:!0},_={x:1e9,z:1e9},P={},L=o&&o.palette||{},q=o&&o.at||0,k=null,W=[],$=[],N=null,Q=!1,H=null,e0=null,n0=G0(q,"f")?Nt:-Nt,a0=l0,x0=0,g0=0,D0=-10,Z=0,U0=0,H0=3,lt=0,Be=!1,io=!0,q0=null,N0=null,Ht=null,Gt=!0;t.floor.height=l0-f1-.6,t.floor.footprint=[0,0,.01,.01],t.floor.contact=0,t.floor.reach=.01,t.floor.pool=.01,t.floor.shadowReach=.01,t.bounds.center=[0,.2,-.3],t.bounds.radius=3.7,t.reflection={height:l0,area:[-ht,E0,ht,O0],swell:ee,bend:.0225};let g1=(function(){let p=cs(11),d=[[],[]],F=(O,G,K,j,J,r0=p()*Yt,X=0)=>{d[Math.abs(O-Le(G))<tt+.36?0:1].push(O,G,K,r0,p(),j,J,X)},I=0;for(;I<sf;){let O=(p()-.5)*8.6,G=-4.4+p()*7,K=co(O,G)-l0,j=hf(O,G),J=K0(1.4*To(O*1.3+4,G*1.3)+.7*To(O*4.2,G*4.2)-.55);K<.01+.08*To(O*7,G*7)||p()<.45*j+(K<.09?.35:0)+(G<-2.6?.4:0)||(F(O,G,(.03+.034*J+.008*p())*(1-.68*j),.012+.022*p(),.45+.6*p()),I+=1)}Y0.forEach(O=>[-1,1].forEach(G=>{for(let K=0;K<90;K++){let[j,J]=[p()*Yt,.21*Math.sqrt(p())];F(G*M0[O][0]+Math.sin(j)*J,M0[O][1]+Math.cos(j)*J,.015+.011*p()+.04*J,.014,.35+.5*p())}}));let R=[...lo.grove,...lo.grove,...lo.grove,...lo.bushes];for(let O=0;O<rf;O++){let[G,,K,j]=R[O%R.length],J=p()*Yt,r0=p()**2,X=j*(O%R.length<3*lo.grove.length?.064+.06*r0:.75+.5*r0);F(G+Math.sin(J)*X,K+Math.cos(J)*X,.06+(.08-.05*r0)*p(),.012,.5)}for(I=0;I<Za;){let O=p()<.5?-1:1,G=-2.8+p()*5.4,K=Le(G)+O*(tt-.05+p()**1.5*.17);if(Math.abs(G-k0)<.62)continue;let j=I*8;b[j]=K,b[j+1]=G,b[j+2]=.1+p()*.15,b[j+3]=p()*Math.PI,b[j+4]=p(),b[j+5]=p(),b[j+6]=(O<0?1:-1)*Math.PI/2+(p()-.5)*1.3,b[j+7]=.0028+p()*.0025,I+=1}return d.map(O=>new Float32Array(O))})(),ae=zc(t,{noise:Pn,land:`${Tt}${uf}`,area:[ct,E0,Ot,O0],height:At,tufts:g1});[...Y0.flatMap(u=>[-1,1].map(p=>[p*M0[u][0],M0[u][1],.17,.25])),[-ne-.05,k0,.26,.6],[ne+.05,k0,.26,.6]].forEach((u,p)=>D.set(u,p*4));let us=(u,p)=>L[u]||p,C0=u=>Pt(u,[]),M1=(u,p,d)=>u.map((F,I)=>F+(p[I]-F)*d);function _n(){let{colors:u,dark:p}=t,d=R=>C0(R).map((O,G)=>O*(p?[.36,.52,.62][G]:1));P.soil=C0(p?"#3a2b20":"#7a5c3e"),P.mud=C0(p?"#251c15":"#4d3b2b"),P.sand=C0(p?"#5f513d":"#c2a87c"),P.stone=C0(p?"#55524e":"#8e8a84"),P.weed=C0(p?"#16261a":"#3e5a2e"),P.reedBase=d("#3f5426"),P.reedTip=d("#97a35c"),P.reedDry=d("#c9b46a"),P.scatter=C0(p?"#0d2b2c":"#2f6058"),P.absorb=[1.55,.62,.72],P.foam=p?[.5,.56,.62]:[.95,.97,1],P.pad=p?[.0351,.1584,.0414]:[.0671,.239,.0328],P.petal=C0(p?"#f1dbe6":"#fff0f5").map(R=>R*(p?.8:1)),P.heart=C0("#f3c63c"),P.red=C0(u.red),P.warm=C0(u.yellow),P.item=Object.fromEntries(Y0.map(R=>[R,C0(us(R,"#888888"))])),Et.dress(s.w,p),X0.dress(s.g,p,Q),Uo.dress(s.c,p),yt.dress(c,p,M1([.42,.08,.02],P.item.f,.35)),l.material(0,{color:C0(us("boat",p?"#d98a12":"#9a4a12")),roughness:.42,detail:[1,14,5e-4,0]}),l.material(1,{color:C0(p?"#8a613d":"#b58552"),roughness:.75,detail:[1,14,5e-4,0]}),l.material(2,{color:C0(p?"#7a5636":"#a87a4b"),roughness:.8,detail:[1,9,6e-4,1]}),l.material(3,{color:C0("#4a3222"),roughness:.55,detail:[1,30,4e-4,2]}),l.material(4,{color:C0("#3a3a3c"),roughness:.35,metalness:1}),l.material(5,{color:C0("#4a3222"),roughness:.55,detail:[1,30,4e-4,3]}),l.material(6,{color:C0(p?"#8a613d":"#b58552"),roughness:.7,detail:[1,14,5e-4,4]}),i.forEach(R=>{R.material(0,{color:C0(p?"#a98458":"#cfa877"),roughness:.6,detail:[1,24,4e-4,4]}),R.material(1,{color:C0("#3b2a1d"),roughness:.5,detail:[2,40,8e-4,0]})}),f.material(0,{color:C0("#4b6a5c"),roughness:.3,metalness:.3}),f.material(1,{color:C0("#e3e8e6"),roughness:.22,metalness:.6}),f.material(2,{color:C0("#d27a40"),roughness:.5,translucency:.5}),f.material(3,{color:C0("#101012"),roughness:.1}),m.forEach(R=>Zo.dress(R,p)),v.dress(p),ae.dress(p);let F=p?[.05,.08,.16]:[0,0,0];y.forEach(R=>R.rim.set(F)),s.c.rim.fill(0),t.fog=p?.02:0;let I=t.studio.backdrop;t.mist.sun.set(p?[.36,.46,.66]:I.map(R=>R*.5)),t.mist.sky.set(p?[.045,.055,.09]:I.map((R,O)=>R*[.53,.55,.57][O])),t.mist.thick=p?1:.3,Gt=!0,io=!0}function w1(){((p,d,F)=>F.forEach((I,R)=>{let[O,G,K,j,J,r0]=d[I];p.joint(R+1,O,G,K,j,J,r0,0)}))(f,Fa.joints,["tail"])}let se=(u,p)=>[p*M0[u][0],M0[u][1]],Rt=u=>u<0?1.2:-1.2,re=()=>a0+Fn,Pe=u=>u*Math.PI/2,fo=u=>u-Yt*Math.round(u/Yt);function ds({from:u,to:p,rowStart:d,rowEnd:F},I){let R=K0((I-d)/(F-d)),O=.008*Math.sin(Math.PI*R)**2*Math.cos(J2*(I-d+Ce));return Nt*(u+(p-u)*(st(R)+O))}function y1({to:u,rowStart:p,rowEnd:d,lead:F,strokes:I},R){let O=K0((R-p+F)/(d-p+F)),G=.16,K=O<G?O*O/(2*G):O>1-G?1-G-(1-O)*(1-O)/(2*G):O-G/2;return u*I*Yt*K/(1-G)}let _e={floor:At,unit:V},ms=u=>([p,d])=>[u*p,d],b1=u=>([p,d,F])=>[u*Nt+p*V,k0+d*V,F];function ps(u,p,d){let F=-u,I=p.find(X=>X!=="f")||null,R=Pe(F),O=X=>({ground:se(X,u)}),[G,K]=_0.cabbage,j=I==="c"?{boat:G,up:K}:{boat:_0.cargo,aside:G2[I]},J={from:u,to:F,rowStart:Ce,lead:Ce,strokes:2,plan:{},outings:[],stoops:[],landings:[]},r0=X=>{J.rowEnd=J.rowStart+X,J.arrives=J.rowEnd,J.frees=J.rowEnd,J.end=J.rowEnd};if(d){let{hop:X}=Xc;if(J.rowStart=X,J.lead=.6*X,J.strokes=1,r0(Xc.row),I){let[t0,s0]=I==="c"?[Rt(u),Rt(F)]:[R,Rt(F)],[c0,m0]=[J.rowEnd,J.rowEnd+X];J.plan[I]=[{t0:0,t1:X,kind:"hop",from:O(I),to:j,faced:Rt(u),yaw:t0},{t0:X,t1:c0,kind:"ride",at:j,yaw:t0},{t0:c0,t1:m0,kind:"hop",from:j,to:{ground:se(I,F)},faced:t0,yaw:s0}],J.landings=[X,c0],J.frees=m0,J.end=m0}return J}if(I==="c"){vs(J,0,!0),r0(Sn),J.arrives=vs(J,J.rowEnd-ef,!1),J.frees=J.arrives,J.end=J.arrives;let X=J.stoops.map(({at:m0})=>m0),[t0,,,s0]=J.stoops.map(({yaw:m0},f0)=>Rt(f0<2?u:F)-m0),c0=J.stoops[1].yaw+t0;J.plan.c=[{t0:0,t1:X[0],kind:"rest",at:O("c"),yaw:Rt(u)},{t0:X[0],t1:X[1],kind:"carried",from:t0,to:t0},{t0:X[1],t1:X[2],kind:"rest",at:j,yaw:c0},{t0:X[2],t1:X[3],kind:"carried",from:c0-J.stoops[2].yaw,to:s0}]}else if(I){let X=fr(qt[I],{points:Vc[I][u].out.map(ms(u)),faced:Rt(u),deck:l0+Fn,speed:W2[I],scene:_e,to:{x:u*Nt+j.boat*V,z:k0+j.aside*V,yaw:R}});J.rowStart=X.lands,r0(Sn);let t0=J.rowEnd-j2,s0=hr(qt[I],{from:c0=>({x:ds(J,t0+c0)+j.boat*V,z:k0+j.aside*V,yaw:R}),points:Vc[I][F].home.map(ms(F)),faces:Rt(F),deck:l0+Fn,scene:_e});J.plan[I]=[{t0:0,t1:X.lasts,kind:"way",way:X,boards:!0},{t0:X.lasts,t1:t0,kind:"ride",at:j,yaw:R},{t0,t1:t0+s0.lasts,kind:"way",way:s0}],J.landings=[X.lands,t0+s0.off],J.frees=Math.max(J.rowEnd,t0+s0.off),J.end=t0+s0.lasts}else r0(Sn);return J}function vs(u,p,d){let F=d?u.from:u.to,{out:I,back:R}=tf[F],O=(p0,v0,d0,w0)=>{let A0=Mr({from:v0,prints:d0,leads:w0,unit:V,hurdles:of.map(([I0,L0,J0])=>({x:F*Nt+I0*V,high:L0,takes:J0})),floor:(I0,L0)=>Math.abs(I0)<tt?l0+Fn:At(I0,L0)});return{t0:p0,way:A0,ends:p0+A0.lasts,last:d0[d0.length-1]}},G=(p0,v0,d0,w0)=>(u.stoops.push({at:p0,act:d0,spot:w0,yaw:v0[2]}),p0+oe.stays),[K,j]=_0.cabbage,[J,r0]=[{boat:K,up:j},{ground:se("c",F)}],X=b1(F),t0=X([d?e1:n1,0,-Math.PI/2]),s0=O(d?p+te.sets:G(p+te.hands[1]+.7*oe.down,t0,"lift",J),t0,I.map(X),F<0?1:0),c0=Math.max(s0.ends,G(s0.ends-oe.comes,s0.last,d?"lift":"set",r0)),m0=O(c0,s0.last,R(d?n1:e1).map(X),0),f0=d?G(m0.ends-oe.comes,m0.last,"set",J):m0.ends-oe.comes;return u.outings.push({begin:p,back:f0,ways:[s0,m0]}),u.landings.push(s0.ends-.8,m0.t0+.6),u.rowStart=d?f0+ko.ready+Ce:u.rowStart,f0+ko.oars[1]}let gt=new Float32Array(3),ut=new Float32Array(3);function Ue(u,p){return u.ground?(p[0]=u.ground[0],p[2]=u.ground[1],p[1]=co(p[0],p[2])):(p[0]=n0+u.boat*V,p[1]=re()+(u.up||0)*V,p[2]=k0+(u.aside||0)*V),p}function E1(u,p){let d=w[u],{u:F}=p,R=p.plan[u].find(({t1:G})=>F<G);if(!R){xs(d,u,p.to);return}let O=K0((F-R.t0)/(R.t1-R.t0));switch(Un(d),R.kind){case"rest":case"ride":Ue(R.at,gt),d.x=gt[0],d.y=gt[1],d.z=gt[2],d.yaw=R.yaw,d.aboard=R.at.ground?0:1,d.level=!R.at.ground;break;case"way":{let G=F-R.t0,{lands:K,off:j}=R.way,J=R.way.at(G);d.aboard=R.boards?st(K0(1+(G-K)/.2)):1-st(K0((G-j)/.2)),d.x=J.x+(R.boards?n0-p.from*Nt:0),d.z=J.z,d.yaw=J.yaw,d.walk=J.walk,d.bears=R.way.bears(G),d.y=d.bears.y+(a0-l0)*d.aboard;break}case"hop":{Ue(R.from,gt),Ue(R.to,ut);let G=st(O);for(let K=0;K<3;K++)d["xyz"[K]]=gt[K]+(ut[K]-gt[K])*G;d.y+=(.06+.12*Math.hypot(ut[0]-gt[0],ut[2]-gt[2]))*Math.sin(Math.PI*O),d.yaw=R.faced+fo(R.yaw-R.faced)*G,d.aboard=R.from.ground?G:1-G,d.level=!0;break}default:d.turned=R.from+fo(R.to-R.from)*st(O)}}function xs(u,p,d){Un(u),[u.x,u.z]=se(p,d),u.y=co(u.x,u.z),u.yaw=Rt(d)}function A1(){let u=w.f,p=k?k.u:0,d=([c0,m0])=>st(K0((p-c0)/(m0-c0))),F=k&&k.outings.find(({begin:c0,back:m0})=>p>c0&&p<m0+ko.oars[1]);if(Un(u),u.x=n0+_0.seat*V,u.y=re(),u.z=k0,u.yaw=Pe(-1),u.aboard=1,u.sit=1,u.feet=1,u.hands=1,!F)return;let{begin:I,back:R,ways:O}=F,G=(c0,m0)=>d(c0.map(f0=>I+f0))*(1-d(m0.map(f0=>R+f0))),{t0:K,way:j}=p<O[1].t0?O[0]:O[1],J=j.at(p-K),r0=n0-(k.rowStart>R?k.from:k.to)*Nt,X=gs(J.x),[t0,s0]=[J.x+r0*X+Math.cos(J.yaw)*J.sway*V,J.z-Math.sin(J.yaw)*J.sway*V];u.sit=1-G(te.up,ko.down),u.feet=1-G(te.feet,ko.feet),u.hands=1-G(te.hands,ko.hands),u.trails=G(te.oars,ko.oars),u.y=Math.abs(t0)<tt?re():co(t0,s0),u.foot={...J,x:t0,y:u.y,z:s0,drifts:r0,up:(a0-l0)*X},u.x=t0+(u.x-t0)*u.sit,u.z=s0+(u.z-s0)*u.sit,u.yaw=J.yaw+fo(Pe(-1)-J.yaw)*u.sit,u.walk=J.walk,u.aboard=Math.max(u.sit,X),k.stoops.forEach(c0=>{let m0=p-c0.at,{down:f0,stays:p0,up:v0}=oe;if(u.holding=c0.act==="lift"?u.holding||m0>=0:u.holding&&m0<0,m0>-f0&&m0<p0+v0){let d0=m0<0?d([c0.at-f0,c0.at]):1-d([c0.at+p0,c0.at+p0+v0]);d0>u.bend&&(u.bend=d0,u.stoop=c0),u.grasp=Math.max(u.grasp,c0.act==="lift"?d([c0.at-.7*f0,c0.at]):1-d([c0.at,c0.at+.7*v0]))}}),u.grasp=u.holding?1:u.grasp}let gs=u=>K0((1.72-Math.abs(u-n0)/V)/.2);function Un(u){u.walk=0,u.sit=0,u.feet=0,u.hands=0,u.trails=0,u.bend=0,u.bears=null,u.aboard=0,u.level=!1,u.foot=null,u.holding=!1,u.grasp=0,u.stoop=null,Object.assign(u,i1)}function ce(u,p,d,F){Ms(u,p,d*.022,F*2.6),lt=1}function Ms(u,p,d,F){for(let I=3;I<g.length;I+=4)if(g[I]===0){g.set([u,p,d,F/Re],I-3);return}}function ws(){let u=t.still,p=k?k.u:0;a0=l0+(u?0:.004*Math.sin(Z*1.7)+.002*Math.sin(Z*3.1+1)),n0=k?ds(k,p):Nt*(G0(q,"f")?1:-1),x0=k&&p>k.rowStart&&p<k.rowEnd?1:0,g0=k?y1(k,p):0,F1();for(let F=0;F<Y0.length;F++){let I=Y0[F],R=w[I],O=On(I);I==="f"?A1():O?E1(I,O):xs(R,I,G0(q,I)?1:-1);let G=Es(I);if(G&&N.plan.pose(I,N.u,R),R.stood[0]=R.x,R.stood[1]=R.z,R.aside&&(R.x+=R.aside*Math.cos(R.yaw)*V,R.z-=R.aside*Math.sin(R.yaw)*V),G&&(R.y=co(R.x,R.z)),H&&H.after[I]!==void 0&&!O){let K=Z-H.start-H.after[I],j=Math.floor(K/ke.every);j>=0&&j<Qc&&(H.jumps[I]=H.jumps[I]||cr(qt[I],ue(qt[I],R,_e)),K-j*ke.every<H.jumps[I].lasts&&(R.bears=H.jumps[I].at(K-j*ke.every)))}}if(k&&!u)for(let F=0;F<k.landings.length;F++)p>=k.landings[F]&&!k.splashed[F]&&(k.splashed[F]=!0,D0=Z,ce(n0,k0,3.4,-.012));N&&(N.eaten=N.plan.eaten(N.u),!N.seen&&!u&&(!k||k.u>=k.arrives)&&(N.seen=N.u),w.f.grief=k&&k.u<k.arrives?0:st(K0((N.u-Math.max(N.plan.told,N.seen))/.6)));let d=k;if(k&&(k.rate>0?p>=k.end:p<=0)&&(k=null),W=W.filter(F=>F.u<F.end),$.length&&Ss($[0])){let{next:F,back:I}=$.shift();Wn(F,!1,I,!1),Ls()}else q===ta&&d&&d.rate>0&&p>=d.frees&&!d.cheered&&!u&&(d.cheered=!0,Is(d.end-p));Ne[0]=w.f.x,Ne[1]=w.f.y+.4-.13*w.f.sit,Ne[2]=w.f.z,T1(),U1(),N1()}let le=[0,0];function F1(){let u=Z-D0,p=u<1.6?.07*Math.exp(-2.8*u)*Math.sin(u*9):0,d=t.still?0:1,F=x0?Math.sin(Math.PI*(k.u-k.rowStart)/(k.rowEnd-k.rowStart))*Math.cos(g0):0;le[0]=d*(.015*Math.sin(Z*1.3)+p*.4),le[1]=d*(.006*Math.sin(Z*.9+1)+.01*F+p*.6)}function So(u,p,d,F,I=1){let[R,O]=le.map(J=>J*I),[G,K,j]=[u-n0,p-a0,d-k0];return{x:u-O*K,y:p+O*G-R*j,z:d+R*K,pitch:R*Math.cos(F)-O*Math.sin(F),roll:R*Math.sin(F)+O*Math.cos(F)}}function qn(u,p,d){let[F,I,R,O,G,K]=[u,p,d].flatMap(j=>[Math.cos(j),Math.sin(j)]);return[F*G,I*O-F*R*K,F*O*K+I*R,K,R*G,-O*G,-I*G,I*R*K+F*O,F*R-I*O*K]}let ys=new Float32Array(12),Co=new Float32Array(6),z1=new Float32Array(3),Qt={at:[0,0,0],turn:qn(0,0,0)};function k1(u,p,d,F){for(let I=0;I<3;I++)F[I]=Qt.at[I]+(Qt.turn[I*3]*u+Qt.turn[I*3+1]*p+Qt.turn[I*3+2]*d)*V;return F}function qe(...u){return[0,1,2].map(p=>u.reduce((d,F,I)=>d+Qt.turn[I*3+p]*(F-Qt.at[I])/V,0))}function T1(){let u=t.still?0:Z,p=H?st(K0((Z-H.start)/.45))*st(K0((H.start+H.lasts-Z)/.45)):0;Bt.dt=Math.max(0,Z-Bt.at),Bt.at=Z,w.f.hands*=(1-p)*(1-st(K0(w.f.grief/kn))),P1(),["w","g"].forEach(d=>D1(d,u)),R1(u,p),B1(),_1(),Y0.forEach(d=>{(d==="f"?c:s[d]).glow(e0===d?t.dark?.2:.08:0)})}let Bt={w:1,g:1,at:0,dt:0};function S1(u,p){return Bt[u]=t.still?p:Bt[u]+(p-Bt[u])*(1-Math.exp(-6*Bt.dt)),Bt[u]}let bs=(u,p)=>Math.max(-1.2,Math.min(1.2,fo(Math.atan2(p.x-u.x,p.z-u.z)-u.yaw))),Es=u=>!!N&&N.u>0&&N.there.includes(u);function C1(u){let p=w[u];if(p.bears)return p.bears;let d=Es(u)?N.plan.roams[u]:null,[F,I]=p.stood,{stance:R,feet:O}=p.level?Xs(qt[u]):ue(qt[u],{x:F,z:I,yaw:p.yaw},_e,d&&Ke(qt[u],N.u,d),co(F,I)),G=d?(N.u-d.begin)/d.period+d.first:0,K=aa(qt[u],G,p.walk),j={height:R.height+K.height-.08*p.prowl-.03*p.lunge-.07*p.buckle-.03*p.graze*p.low,ahead:p.ahead,pitch:R.pitch+K.pitch+.06*p.lunge+.12*p.graze*p.low};return O[0][0]+=.05*p.lunge,O[0][1]+=(p.ahead+.12)*p.lunge,{...j,legs:ca(qt[u],j,R.pitch,p.walk,O),push:0,reach:0,u:G}}function D1(u,p){let d=w[u],F=s[u],I=d.walk,R=u==="w",{height:O,ahead:G,pitch:K,legs:j,push:J,reach:r0,u:X}=C1(u),t0=d.slump,s0=1-t0;qt[u].legs.forEach(({bones:p0,front:v0},d0)=>{let w0=d0%2?-1:1,[A0,I0]=v0?[w0>0?-.12:-.3,w0>0?.3:.12]:[w0>0?.05:.2,.12],[L0,J0,F0]=j[d0].slice(p0.length);p0.forEach((R0,j0)=>F.pose(R0,j[d0][j0]*s0+[A0,I0,-.1][j0]*t0,0,j0?0:F0*s0-d.away*t0*(w0===d.away?.3:.1))),F.shift(p0[0],-L0*Math.sin(F0)*s0,L0*Math.cos(F0)*s0,J0*s0)}),F.pose(1,K,0,d.fall),d.lift=(O+d.sunk)*V;let c0=So(d.x+Math.sin(d.yaw)*G*V,d.y+d.lift,d.z+Math.cos(d.yaw)*G*V,d.yaw,d.aboard);F.place(c0.x,c0.y,c0.z,d.yaw),F.tilt(c0.pitch,c0.roll),F.scale(zo[u],zo[u],zo[u]);let m0=.05*I*Math.sin(2*Yt*X)*(1-.6*d.prowl)-.5*K-.1*J+.14*r0,f0=S1(u,(1-I)*(1-d.lunge)*(1-d.notice)*(1-d.prowl)*(d.bears?0:1));if(R){let p0=(.3*Math.sin(p*.31)+.85*Math.max(-1,Math.min(1,-2*Math.sin(d.yaw)))*st(K0(2.2*Math.sin(p*.19+.9)-.9)))*f0*(1-d.sniff),v0=bs(d,w.g)*Math.max(d.notice,.8*d.prowl*(1-d.lunge)),d0=(.24+.05*Math.sin(p*9)*(1-.6*I))*(1-.85*Math.max(d.prowl,d.notice))*(1-.6*d.sniff);F.pose(Et.neck,.05*Math.sin(p*.7)*f0+.34*d.prowl+.12*d.lunge+.85*d.sniff+m0,.4*p0+.45*v0+.16*d.shake*Math.sin((N?N.u:0)*30+1),.1*d.shake*Math.sin((N?N.u:0)*30)),F.pose(Et.head,.16-.26*d.prowl-.1*d.lunge+.2*d.sniff+.02*Math.sin(p*.9),.6*p0+.5*v0,.04*Math.sin(p*.43)*f0),F.pose(Et.jaw,Math.max(.02,d0+d.jaws),0,0),F.pose(Et.tail,.12+.15*I+.1*d.prowl+.5*J,Math.sin(p*(H?15:3))*(H?.5:.16)*(1-.5*I)*(1-d.prowl),0)}else{let p0=Math.max(d.chew,(1-I)*(1-d.graze)*(1-d.startle)*s0),v0=.36*Math.sin(p*.23+1)*f0*(1-d.graze)+.42*d.startle*bs(d,w.w),d0=Math.max(0,Math.sin(p*.83+2))**6*Math.sin(p*24),w0=.05*Math.sin(p*.5)*f0+m0-.22*d.startle+.3*d.buckle,A0=.03*Math.sin(p*.37+2)*f0+.12*d.startle;if(d.graze>0){let I0=d.height/V-O-Zc,L0=d.reach/V,[J0,F0]=ic(I0*Math.cos(K)+L0*Math.sin(K)+Zc-X0.root[0],L0*Math.cos(K)-I0*Math.sin(K)-X0.root[1],X0.poll,X0.mouth);w0+=(J0-.06*d.tug-w0)*d.graze,A0+=(F0-.12*d.tug-A0)*d.graze}F.pose(X0.neck,w0*s0+.1*t0,(.45*v0+.4*d.aim*d.graze)*s0-d.away*.22*t0,0),F.pose(X0.head,A0*s0+.12*t0,(.55*v0+.6*d.aim*d.graze+.1*d.tug*Math.sin(d.low*40))*s0-d.away*.16*t0,.05*Math.sin(p*.41)*f0),F.pose(X0.jaw,(.01+.07*Math.max(0,Math.sin(p*(d.chew?11:5.2)))*p0+.34*d.gape+.2*d.startle)*s0+.05*t0,.05*Math.sin(p*(d.chew?5.5:2.6))*p0,0),F.pose(X0.tail,(.12+.2*Math.abs(d0)+(H?.6:0)+.3*d.startle)*s0-.5*t0,.45*d0*s0,0),Q!==d.slump>.5&&(Q=!Q,X0.dress(F,t.dark,Q))}}let ho={yaw:0,rate:0};function I1(u,p){let d=w.f,F=["w","g"].find(X=>w[X].bears&&On(X)===k),I=[0,"g",.9,"c",-.15,"w",.5][Math.floor(u/2.7)%7],R=d.sit<1?0:p?.6:F||(x0?k.to>0?1.1:0:k||!N?I:w.g.slump?"g":I),O=typeof R=="number"?R:fo(Math.atan2(w[R].x-d.x,w[R].z-d.z)-d.yaw),G=Math.max(-1.25,Math.min(1.45,O<-2.4?O+Yt:O)),[K,j]=[ho.yaw-G,9],J=(ho.rate+j*K)*Bt.dt,r0=t.still?0:Math.exp(-j*Bt.dt);ho.rate=(ho.rate-j*J)*r0,ho.yaw=G+(K+J)*r0}let L1={hips:0,list:0,twist:0,swing:0,lead:0,lifts:0};function R1(u,p){let d=w.f,F=d.foot||L1,I=Ua(d.bend,Te,Xa),R=(1-Math.sin(g0))/2,O=Math.sin(Math.PI*d.sit),G=(.2-.44*R)*d.sit*d.hands+.05*d.sit*(1-d.hands),K=F.lifts/.4,j=.4*G+I.pelvis+.32*O,J=Te[0]+(Xa[0][1]-Te[0])*(1-Math.cos(j)),r0=d.foot||{x:d.x,y:0,z:d.z},X=[n0+_0.seat*V,re()+(Se.hips-J)*V,k0],t0=So(...[r0.x-Math.sin(d.yaw)*I.back*V,r0.up+(F.hips-I.down-J)*V,r0.z-Math.cos(d.yaw)*I.back*V].map((f0,p0)=>d.sit===1?X[p0]:f0+(X[p0]-f0)*d.sit),d.yaw,d.aboard),s0=["w","g"].reduce((f0,p0)=>{let v0=w[p0],[d0,w0]=[(v0.x-t0.x)/V,(v0.z-t0.z)/V];return f0+(v0.bears?.3*Math.max(-1,Math.min(1,w0/.3))*st(K0((1.5-Math.hypot(d0,1.6*w0))/.9)):0)},0)*d.sit;Qt.at=[t0.x,t0.y,t0.z],Qt.turn=qn(d.yaw,t0.pitch,t0.roll),d.lift=t0.y-d.y,c.place(t0.x,t0.y,t0.z,d.yaw),c.tilt(t0.pitch,t0.roll),c.scale(V,V,V),I1(u,p),c.pose(1,j,F.twist,F.list+.25*s0),c.pose(2,.04*d.walk+.2*K+t1*d.grasp+I.chest+.3*O+.6*G+.012*Math.sin(u*1.5)-.12*p,.35*ho.yaw-.8*F.twist+.3*F.lead,-1.5*F.list+.75*s0),c.pose(3,.4*Math.sin(Math.PI*d.bend)-.12*d.bend-.6*G+.16*d.grief-.12*p-.1*d.sit*(1-d.grief),.65*ho.yaw*(1-d.grief)+.2*Math.sin(u*2.6)*d.grief+.5*F.lead,.8*F.list-.6*s0),Q2.forEach(({bones:f0,joints:p0},v0)=>{let d0=v0?-1:1,w0=st(K0(1.35*d.feet-(v0?.35:0))),A0={x:n0+(_0.seat-Se.ahead)*V,y:re()+Se.high*V,z:k0+d0*Se.aside*V,yaw:Pe(-1)+.16*d0,pitch:-Se.toes},I0=F.feet?F.feet[v0]:A0,L0=F.feet?gs(I0.x):1,J0=F.feet?{...I0,x:I0.x+d.foot.drifts*L0,y:I0.y*V+(a0-l0)*L0}:A0,F0=(Jn,el=1)=>J0[Jn]+(A0[Jn]-J0[Jn])*w0*el,{x:R0,y:j0,z:Wt}=So(F0("x"),F0("y")+.05*V*Math.sin(Math.PI*w0),F0("z"),0,L0+(1-L0)*w0),Zt=fo(J0.yaw+fo(A0.yaw-J0.yaw)*w0-d.yaw);wr(c,1,f0,p0,{at:qe(R0,j0,Wt),yaw:Zt,pitch:F0("pitch"),knee:.6*Zt*(1-d.sit)+.12*d0*d.sit})});let c0=.04*Math.sin(u*1.3)*(1-d.sit),m0=(f0,p0)=>f0+(p0-f0)*p;if([[4,5,14,1],[6,7,15,-1]].forEach(([f0,p0,v0,d0])=>{let w0=.3*d0*Math.max(-1,Math.min(1,F.swing/.62)),A0=.2*Math.sin(u*8.5+d0);c.pose(f0,m0((w0+c0*d0-.16*K)*(1-d.sit)-.6*d.sit,-2.5+A0),0,m0(-.3*d0+.08*d0*d.sit+.26*d0*K,.1*d0)),c.pose(p0,m0(-(.2+(.25+.3*Math.max(0,-w0))*d.walk+.4*K)*(1-d.sit)-.8*d.sit,-.35+A0),0,0),c.pose(v0,0,0,0)}),c.shape(0,0),d.hands>0){let f0=st(K0((d.hands-.8)/.2));c.shape(f0,st(K0(d.hands/.4))*(1-f0)),As.forEach((p0,v0)=>{let d0=v0?-1:1,[w0,A0,I0]=r1.catch.map((Wt,Zt)=>Wt+(r1.finish[Zt]-Wt)*R),[L0,J0,F0,...R0]=ys.subarray(v0*6,v0*6+6),j0=qe(L0,J0,F0);cc(c,p0,yt.arm,d0,{at:j0,along:qe(...R0).map((Wt,Zt)=>Wt-j0[Zt])},[w0*d0,A0,I0],d.hands)})}if(d.grief>kn||d.grasp>0){let{at:f0,fingers:p0,out:v0,elbow:d0}=d.grief>0?Z2:zn,w0=d.grief>0?(d.grief-kn)/(1-kn):d.grasp,A0=c.bone(3),I0=d.grief>0?0:Fs(),[L0,J0]=I0?[F0=>F0.map((R0,j0)=>R0+I0[j0]),F0=>F0]:[F0=>[3,7,11].map(R0=>A0[R0-3]*F0[0]+A0[R0-2]*F0[1]+A0[R0-1]*F0[2]+A0[R0]),F0=>[0,4,8].map(R0=>A0[R0]*F0[0]+A0[R0+1]*F0[1]+A0[R0+2]*F0[2])];c.shape(0,w0),As.forEach((F0,R0)=>{let j0=([Wt,...Zt])=>[R0===0?Wt:-Wt,...Zt];lc(c,F0,yt.arm,R0===0?1:-1,{at:L0(j0(f0)),fingers:J0(j0(p0)),out:J0(j0(v0))},j0(d0),w0,[0,0,I0?0:.2*Math.sin(Math.PI*w0)])})}}let As=[{parent:2,upper:4,lower:5,hand:14},{parent:2,upper:6,lower:7,hand:15}];function Fs(){let u=w.f,p=[0,.86+.17*(u.foot.lifts/.4),.33];if(!u.stoop)return p;Ue(u.stoop.spot,gt);let{x:d,y:F,z:I}=u.foot,[R,O]=[(gt[0]-d)/V,(gt[2]-I)/V],[G,K]=[Math.cos(u.yaw),Math.sin(u.yaw)],j=[(gt[1]-F)/V,K*R+G*O],J=L0=>Ua(L0,Te,Xa,t1).shoulder,[[r0,X],[t0,s0]]=[[p.slice(1),0],[j,1]].map(([[L0,J0],F0])=>{let[R0,j0]=J(F0);return[Math.hypot(L0+zn.at[1]-R0,J0-j0),Math.atan2(J0-j0,R0-L0-zn.at[1])]}),[c0,m0]=J(u.bend),f0=r0+(t0-r0)*u.bend,p0=X+(s0-X)*u.bend,[v0,d0,w0]=[(G*R-K*O)*u.bend,c0-Math.cos(p0)*f0-zn.at[1],m0+Math.sin(p0)*f0],A0=((u.foot.up-F)/V+u.foot.hips-Te[0])*(1-u.bend),I0=So(d+(G*v0+K*w0)*V,F+(d0+A0)*V,I+(-K*v0+G*w0)*V,0,u.aboard);return qe(I0.x,I0.y,I0.z)}function B1(){let u=w.c,p=w.f;p.holding&&([u.x,u.y,u.z]=k1(...Fs(),z1),u.yaw=p.yaw+u.turned);let d=So(u.x,u.y,u.z,u.yaw,p.holding?0:u.aboard);u.lift=0,s.c.place(d.x,d.y,d.z,u.yaw),s.c.tilt(d.pitch,d.roll),s.c.scale(zo.c,zo.c,zo.c);let F=N?N.plan.from-u.yaw:0,I=N&&N.eaten?.09*w.g.tug:0;s.c.bite(N?N.eaten:0,F),s.c.pose(1,I*Math.cos(F),0,-I*Math.sin(F))}function P1(){let{hands:u,trails:p}=w.f,d=a1.middle+a1.wide*Math.sin(g0),F=d+(af-d)*p,I=s1.clear+s1.dip*st(K0(-Math.cos(g0)/.55))*(1-p)+nf*(1-u);i.forEach((R,O)=>{let G=O?-1:1,[K,j,J]=Ea(G),r0=G>0?F:Math.PI-F,X=So(n0+K*V,a0+j*V,k0+J*V,r0),t0=qn(r0,X.pitch+I,X.roll),s0=c0=>[X.x+t0[2]*c0*V,X.y+t0[5]*c0*V,X.z+t0[8]*c0*V];R.place(X.x,X.y,X.z,r0),R.scale(V,V,V),R.tilt(X.pitch+I,X.roll),ys.set([...s0(yo.grip),...s0(yo.end)],O*6),Co.set(s0(yo.blade),O*3)})}function _1(){l.place(n0,a0,k0,0),l.scale(V,V,V),l.tilt(...le),l.glow(e0==="boat"?t.dark?.16:.07:0),r.place(n0,a0,k0,0),r.scale(V,V,V),r.tilt(...le)}function U1(){let u=(Z-C.start)/c1;if(u>=0&&u<1){let p=.34*u;f.show(!0),f.place(C.x+Math.sin(C.heading)*p,l0-.035+1.08*u*(1-u),C.z+Math.cos(C.heading)*p,C.heading),f.tilt(-1.05+2.1*u,0),f.scale(1.3,1.3,1.3),f.angle(1,.45*Math.sin(Z*28));return}f.show(!1),C.splashed||(C.splashed=!0,ce(C.x+Math.sin(C.heading)*.34,C.z+Math.cos(C.heading)*.34,2.4,-.016))}function q1(){C.start=Z,C.x=Le(-1.4)+(U()-.5)*1.6,C.z=-2.3+U()*1.6,C.heading=U()*2*Math.PI,C.splashed=!1,ce(C.x,C.z,1.6,-.01),H0=Z+5+5*U()}function N1(){if(H&&Z-H.start<H.lasts){let u=Math.sin(Math.PI*((Z-H.start)/H.lasts));t.light(0,M0.f[0],1,.4,3,P.warm[0]*2.5*u,P.warm[1]*2.5*u,P.warm[2]*2.5*u),t.lightCount=1}else t.lightCount=0}function O1(u,p,d,F,I,R){let O=u[0]-d,G=u[1]-F,K=u[2]-I,j=O*p[0]+G*p[1]+K*p[2],J=j*j-(O*O+G*G+K*K-R*R),r0=J>=0?-j-Math.sqrt(J):-1;return r0>0?r0:1/0}let H1={f:[[.25,.26],[.6,.26]],w:[[.22,.3]],g:[[.22,.32]],c:[[.07,.14]]},zs=0;function Nn(u,p){let d=1/0,F=null,I=(R,O,G,K,j)=>{let J=O1(u,p,O,G,K,j);J<d&&(d=J,F=R,zs=(O-u[0])*p[0]+(G-u[1])*p[1]+(K-u[2])*p[2])};for(let R=-1;R<=1;R++)I("boat",n0+R*rs*.6,l0+.03,k0,.3);for(let R=0;R<Y0.length;R++){let O=w[Y0[R]];H1[Y0[R]].forEach(([G,K])=>I(Y0[R],O.x,O.y+O.lift+G,O.z,K))}return F}let Ne=new Float32Array(3);t.camera.subject=Ne,t.camera.look=(u,p,d)=>{if(!Nn(u,p))return!1;for(let F=0;F<3;F++)d[F]=u[F]+p[F]*zs;return!0};function ks(u,p,d){if(p[1]>=-1e-4)return!1;let F=(l0-u[1])/p[1],I=u[0]+p[0]*F,R=u[2]+p[2]*F;return Math.abs(I)>ht||R<E0+.3||R>O0-.3||co(I,R)>l0-.01?!1:(d[0]=I,d[1]=R,!0)}function Ts(){Y0.forEach(u=>{A[u]=!1}),Vs(q).forEach(u=>{A[u.cargo||"f"]=!0}),A.boat=A.f}let On=u=>[k,...W].find(p=>p&&p.plan[u])||null,Hn=()=>!k||k.rate>0&&k.u>=k.frees,Ss=({next:u,back:p})=>p?!k:Hn()&&Y0.every(d=>G0(q,d)===G0(u,d)||!On(d)),Cs=u=>!!u&&Hn()&&A[u];function Ds(u){let p=G0(q,"f")?-1:1,d=["w","g","c"].filter(I=>G0(q,I)!==G0(q,"f"));N={plan:Ar(p,Object.fromEntries(d.map(I=>[I,se(I,p)])),Rt(p),Uo.bites.map(I=>I.map(R=>R*zo.c)),{speed:$2,period:K2,unit:V}),there:d,u:-u,told:!1,eaten:0,seen:0,state:q}}function Gn(){N.u=N.plan.end,N.seen=N.plan.told}function Is(u){H={start:Z,after:{w:.16,g:u+.1},jumps:{},lasts:u+.1+Qc*ke.every+ke.rests}}function Ls(){k&&k.rate>0&&(k.rate=$.length?Math.max(Ya,(k.frees-k.u)/X2):1),W.forEach(u=>{u.rate=$.length?Ya:1})}function G1(u,p,d,F){let I=$[$.length-1];if(!(!F&&u===(I?I.next:q))){if(p||F||!I&&(Ss({next:u,back:d})||d&&k.rate>0)){$.length=0,Wn(u,p,d,F);return}d&&I&&!I.back?$.pop():$.push({next:u,back:d}),Ls()}}function Wn(u,p,d,F){let I=q,R=Y0.filter(K=>G0(I,K)!==G0(u,K)),O=G0(d?u:I,"f")?1:-1,G=!F&&!t.still&&R.includes("f")&&R.length<=2&&R.every(K=>G0(I,K)===G0(I,"f"));if(H=null,q=u,Ts(),G&&d){let K=[k,...W].find(j=>j&&j.leads===I);k=K||{...ps(O,R,!1),leads:I,pace:0},k.u=K?K.u:k.end,k.rate=-Math.max(Ya,k.u/Y2),k.splashed=k.landings.map(()=>!0),W=W.filter(j=>j!==K),N=null}else{let K=G?ps(O,R,p):null;W=K&&k&&Hn()?[k,...W]:K?W:[],k=K&&{...K,leads:u,u:0,rate:1,pace:1,splashed:K.landings.map(()=>!1)},N=null,He(q).length?(Ds(Math.max(k?k.rowStart+V2:0,...W.map(({end:j,u:J})=>j-J))),t.still&&Gn()):!k&&!F&&u===ta&&!t.still&&Is(0)}Gt=!0}function W1(){if(!t.caps.floatTargets)return null;let u=()=>V0(e,{width:ns,height:Ie,internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}),p=[u(),u(),u()],d=p.map(F=>Mt(e,F));return d.some(F=>!F)?(e.bindFramebuffer(e.FRAMEBUFFER,null),null):(d.forEach(F=>{e.bindFramebuffer(e.FRAMEBUFFER,F),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)}),e.bindFramebuffer(e.FRAMEBUFFER,null),{textures:p,framebuffers:d,current:0,program:t.link(Ft,xf,{uState:9,uGround:8}),shaper:t.link(Ft,gf,{uState:9}),vao:e.createVertexArray()})}function $1(){let u=V0(e,{width:Ja,height:ja,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE}),p=Mt(e,u);return e.bindFramebuffer(e.FRAMEBUFFER,null),p?{texture:u,framebuffer:p,program:t.link(`${B0}${Oe}${Mf}`,`${B0}${wf}`,{uWaves:4,uGround:8}),mesh:ot(e,is(Ja/2-1,ja/2-1))}:null}function K1(){let u=V0(e,{width:Wc,height:$c,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE,filter:e.LINEAR_MIPMAP_LINEAR}),p=t.link(Ft,yf,{uGround:8});return t.once(()=>{ie(),Rs(u,Wc,$c,p.program),e.deleteProgram(p.program),e.activeTexture(e.TEXTURE0+Va),e.bindTexture(e.TEXTURE_2D,u),e.generateMipmap(e.TEXTURE_2D)}),u}function Rs(u,p,d,F){let I=Mt(e,u);e.bindFramebuffer(e.FRAMEBUFFER,I),e.viewport(0,0,p,d),[e.DEPTH_TEST,e.CULL_FACE,e.BLEND].forEach(R=>e.disable(R)),e.useProgram(F),e.bindVertexArray(null),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(I)}function ie(){e.activeTexture(e.TEXTURE8),e.bindTexture(e.TEXTURE_2D,q0.groundMap)}function Bs(u,p){let d=N0.program.uniforms;e.useProgram(N0.program.program),e.viewport(0,0,ns,Ie),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.disable(e.BLEND),e.bindVertexArray(N0.vao),ie(),j1();for(let F=u-1;F>=0;F--){let I=S+Gc*ze>=Dn?1:0;S+=Gc*ze-I*Dn,V1(d,p?1-(F+U0)*ze/Math.min(p,15*ze):1),e.uniform2f(d.uGrid,S,I/Ie),e.uniform4fv(d.uSource,g),e.activeTexture(e.TEXTURE9),e.bindTexture(e.TEXTURE_2D,N0.textures[N0.current]),e.bindFramebuffer(e.FRAMEBUFFER,N0.framebuffers[1-N0.current]),e.drawArrays(e.TRIANGLES,0,3),N0.current=1-N0.current,g.fill(0)}E[1].set(E[0]),e.useProgram(N0.shaper.program),e.uniform2f(N0.shaper.uniforms.uGrid,S,U0),e.uniform4f(N0.shaper.uniforms.uHull,n0/V,0,0,0),e.activeTexture(e.TEXTURE9),e.bindTexture(e.TEXTURE_2D,N0.textures[N0.current]),e.bindFramebuffer(e.FRAMEBUFFER,N0.framebuffers[2]),e.drawArrays(e.TRIANGLES,0,3),e.bindTexture(e.TEXTURE_2D,null),Ps()}function Ps(){ie(),Ht&&J1(),a.draw(n0,l0,k0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.enable(e.DEPTH_TEST),e.enable(e.CULL_FACE)}function J1(){let u=Ht.program.uniforms;e.bindFramebuffer(e.FRAMEBUFFER,Ht.framebuffer),e.viewport(0,0,Ja,ja),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.useProgram(Ht.program.program),$n(u),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE),dt(e,Ht.mesh),e.disable(e.BLEND)}function $n(u){e.uniform1f(u.uTime,t.still?0:Z),Kn(u)}function Kn(u){e.uniform1f(u.uDrift,S),e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,N0?N0.textures[2]:q0.flat)}function j1(){let[u,p,d]=E,F=Z-D0;u[0]=n0/V,u[1]=F<1.6?.09*Math.exp(-2.8*F)*Math.sin(F*9):0,u.set(Co,2),(t.still||!(Math.abs(u[0]-p[0])<2))&&(p.set(u),d.set(u))}function V1(u,p){let[d,F,I]=E,R=d.map((O,G)=>F[G]+(O-F[G])*p);e.uniform4f(u.uHull,R[0],R[1],I[0],I[1]);for(let O=2;O<8;O+=3)[[R,.035],[I,-.035]].forEach(([G,K])=>{Ms(G[O],G[O+2],-.045,K*K0(.5-(G[O+1]-l0)/(.156*V)))});I.set(R)}function Y1(u){let[p,d,F]=t.camera.eye,I=({least:O,most:G})=>G[1]<l0-ee&&[l0-ee,l0+ee].every(K=>d>K&&[O,G].every(([j])=>[O,G].every(([,,J])=>[O,G].every(([,r0])=>{let X=(d-K)/(d-r0),[t0,s0]=[p+(j-p)*X,F+(J-F)*X];return Math.abs(t0)<ht&&s0>E0&&s0<O0})))),R=({middle:O,radius:G,axis:K,spread:j})=>{let J=[p-O[0],2*l0-d-O[1],F-O[2]],r0=Math.hypot(...J);return r0>G&&Math.acos((J[0]*K[0]+J[1]*K[1]+J[2]*K[2])/r0)-j>Math.PI/2+Math.asin(G/r0)};return q0.ground.patches.filter(O=>t.sees(...O.middle,O.radius)&&!(u==="reflection"?R:I)(O))}function X1(u){let{program:{color:{program:p,uniforms:d}},mesh:F}=q0.ground,I=Y1(u);e.useProgram(p),ae.bind(d),e.uniform3fv(d.uSoil,P.soil),e.uniform3fv(d.uMud,P.mud),e.uniform3fv(d.uSand,P.sand),e.uniform3fv(d.uStone,P.stone),e.uniform4fv(d.uWorn,D);for(let R=0;R<I.length;){let{first:O}=I[R],G=O;for(;R<I.length&&I[R].first===G;)G+=I[R].count,R+=1;dt(e,F,0,G-O,O)}}function Q1(){let u=q0.reeds.program.color;e.useProgram(u.program),e.uniform1f(u.uniforms.uLean,.2),e.uniform3fv(u.uniforms.uBase,P.reedBase),e.uniform3fv(u.uniforms.uTip,P.reedTip),e.uniform3fv(u.uniforms.uDry,P.reedDry),e.disable(e.CULL_FACE),dt(e,q0.reeds.mesh,Za),e.enable(e.CULL_FACE)}function Z1(){let[u,p,d]=t.studio.light.direction,F=0,I=(K,j,J,r0,X)=>{let t0=0;for(;t0<2&&X-p*t0>At(K+J-u*t0,j-d*t0);)t0+=.05;let s0=.06+.1*t0,[c0,m0]=[K-J-s0,K+J+s0-u*t0];m0>-tt&&c0<tt&&(z.set([c0,j-r0-s0-d*t0,m0,j+r0+s0],F*4),F+=1)};z.fill(9),I(n0,k0,rs,.25,l0+.16),Y0.forEach(K=>{let[j,J,r0]=H2[K];I(w[K].x,w[K].z,j,J,w[K].y+r0)});let R=[Co[0],Co[3],n0+_0.oarlocks*V],[O,G]=[Math.min(...R),Math.max(...R)];I((O+G)/2,k0,(G-O)/2+.12,Math.max(Co[2]-k0,k0-Co[5])+.12,l0+.2),Z-C.start<c1&&I(C.x,C.z,.4,.4,l0+.35)}function tl(){let u=q0.water.program.color,p=u.uniforms;e.useProgram(u.program),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,Ht?Ht.texture:q0.even),Kn(p),e.activeTexture(e.TEXTURE0+Va),e.bindTexture(e.TEXTURE_2D,q0.bed),e.activeTexture(e.TEXTURE0+jc),e.bindTexture(e.TEXTURE_2D,q0.shade),x[1]=t.reflected?1:0,x[2]=Ht?1:0,e.uniform4fv(p.uWater,x),Z1(),e.uniform4fv(p.uShaded,z),e.uniform3fv(p.uScatter,P.scatter),e.uniform3fv(p.uAbsorb,P.absorb),e.uniform3fv(p.uFoam,P.foam),e.uniform3fv(p.uSand,P.sand),e.uniform3fv(p.uMud,P.mud),e.uniform3fv(p.uStone,P.stone),e.uniform3fv(p.uWeed,P.weed),e.uniform3fv(p.uFirst,t.camera.first),dt(e,q0.water.mesh)}function ol(){let u=q0.lily.program.color;e.useProgram(u.program),$n(u.uniforms),e.uniform3fv(u.uniforms.uPad,P.pad),e.uniform3fv(u.uniforms.uPetal,P.petal),e.uniform3fv(u.uniforms.uHeart,P.heart),e.disable(e.CULL_FACE),dt(e,q0.lily.mesh,ts.length),e.enable(e.CULL_FACE)}return _n(),w1(),Ts(),He(q).length&&(Ds(0),(t.still||o.lost)&&Gn(),N.told=!!o.lost),ws(),{gpu(){e.activeTexture(e.TEXTURE15);let u=V0(e,{width:T0+1,height:rt+1,internalFormat:e.RG16F,format:e.RG,type:e.FLOAT,data:M}),p=(d,F,I)=>({buffer:d,stride:F,attributes:I});q0={groundMap:u,ground:{mesh:ot(e,n.ground),patches:n.ground.patches,program:t.program({vertex:df,fragment:mf,samplers:{uGround:8,...ae.samplers}})},reeds:{mesh:ot(e,kf(),p(St(e,e.ARRAY_BUFFER,b),32,[{location:3,size:4,offset:0},{location:4,size:4,offset:16}])),program:t.program({vertex:pf,fragment:vf,samplers:{uGround:8}})},water:{mesh:ot(e,ff()),program:t.program({vertex:l1,fragment:Ef,samplers:{uReflection:2,uCaustics:3,uWaves:4,uGround:8,uBed:Va,uShade:jc}}),again:t.program({vertex:l1,fragment:t.seen,samplers:{uWaves:4,uGround:8}}),shader:t.program({vertex:Ft.slice(B0.length),fragment:bf,samplers:{uGround:8}})},bed:K1(),shade:V0(e,{width:Kc,height:Jc,internalFormat:e.RG8,format:e.RG,type:e.UNSIGNED_BYTE}),lily:{mesh:ot(e,Ir(),p(St(e,e.ARRAY_BUFFER,T),20,[{location:3,size:4,offset:0},{location:4,size:1,offset:16}])),program:t.program({vertex:Af,fragment:Ff,samplers:{uWaves:4,uGround:8}})},flat:V0(e,{width:1,height:1,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE,data:new Uint8Array(4)}),even:V0(e,{width:1,height:1,internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE,data:new Uint8Array([32,0,0,255])})},N0=W1(),Ht=$1(),a.gpu(),t.mist.gpu(),y.forEach(d=>d.gpu()),ae.gpu(),lt=1,Gt=!0},theme:_n,later(u,p){(s[u]||c).hair.complete(p)},message(u){switch(u.type){case"state":o&&u.turn<=o.turn||G1(u.state,u.quick,u.back,u.fresh);break;case"palette":L=u.palette||L,_n();break;default:}},hover(u,p){let d=u?Nn(u,p):null,F=Cs(d)?d:null;F!==e0&&(e0=F,Gt=!0),u&&!d&&ks(u,p,ut)&&Math.hypot(ut[0]-_.x,ut[1]-_.z)>.035&&(ce(ut[0],ut[1],1.6,-.0032),_.x=ut[0],_.z=ut[1])},tap(u,p){let d=Nn(u,p);Cs(d)?t.send({type:"take",cargo:d==="f"||d==="boat"?null:d}):!d&&ks(u,p,ut)&&ce(ut[0],ut[1],2.6,-.02)},motion(){if(t.still){if(k=null,W=[],H=null,C.start=-10,$.length){let{next:u}=$.pop();$.length=0,Wn(u,!1,!1,!0)}N&&Gn(),C.splashed=!0}Gt=!0},update(u){let p=!!(k||W.length||N&&!t.still||H&&Z-H.start<H.lasts);if(t.still||(Z+=u,[k,...W].forEach(F=>{F&&(F.pace+=(F.rate-F.pace)*(1-Math.exp(-14*u)),F.u=Math.min(F.end,F.u+u*F.pace))}),N&&(N.u+=u)),N&&!N.told&&N.u>=N.plan.told&&(N.told=!0,t.send({type:"lost",state:N.state})),H&&Z-H.start>=H.lasts&&(H=null),!t.still&&Z>H0&&q1(),ws(),Be=!v.clear(t.still?1:u)&&!io,io=!1,x[0]=Z,t.mist.drift.set(t.still?[0,0,0]:[.011*Z,.002*Z,.006*Z]),q0&&N0&&!t.still){U0=Math.min(15,U0+u/ze);let F=Math.floor(U0);U0-=F,Bs(F,u)}else q0&&lt&&(N0?Bs(1,0):Ps());lt=0,(p||Gt)&&t.shadowsMoved(!v.settled());let d=Gt;return Gt=!1,!t.still||p||d},settled(){m.forEach(u=>u.draw("shadow")),v.draw("shadow")},stands:()=>Be,movers(u,p){[...Object.values(s),c,l,...i,f].forEach(d=>{d.balls((F,I,R,O)=>u(F,I,R,O,!0)),p()}),ts.forEach(([d,F,I])=>{u(d,l0,F,1.25*I,!1),p()})},shaded(){ie(),Rs(q0.shade,Kc,Jc,q0.water.shader.color.program)},draw(u,p="all"){if(!q0)return;let d=u==="color",F=p==="all";if(ie(),(F||p==="moving")&&(s.w.draw(u),s.g.draw(u),s.c.draw(u),c.draw(u),l.draw(u),i.forEach(I=>I.draw(u)),f.draw(u),d&&r.draw(u)),u!=="shadow"){if((F||p==="still")&&(m.forEach(I=>I.draw(u)),v.draw(u),ae.draw(u),Q1()),d&&(F||p==="water")&&tl(),p==="surface"){let{again:I,mesh:R}=q0.water;e.useProgram(I.color.program),Kn(I.color.uniforms),dt(e,R)}d&&(F||p==="surface")&&ol(),(F||p==="still")&&(e.depthFunc(e.LESS),X1(u),e.depthFunc(e.LEQUAL),d&&t.mist.behind())}},resize(){Gt=!0}}}export{o5 as ahead,t5 as camera,Tf as default,n5 as later,e5 as parts};
