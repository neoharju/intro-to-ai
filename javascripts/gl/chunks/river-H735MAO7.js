import{a as m0,b as rt,c as v0,d as S,e as V0,f as X0}from"./chunk-VIS3MKKS.js";import{a as gt,b as we,e as be}from"./chunk-5VTKY4RW.js";import{B as xe,i as ge,j as pt,n as Lt,o as Ut,p as at,r as W0,s as L0,t as O0,v as Ct,w as It,x as j0}from"./chunk-UVTULBTX.js";var a0=["f","w","g","c"];var _t={f:8,w:4,g:2,c:1};var Bt=15,o0=(o,n)=>o&_t[n]?1:0;function oo(o){let n=o0(o,"f"),t=o0(o,"g"),r=[];return t!==n&&o0(o,"w")===t&&r.push("the wolf eats the goat"),t!==n&&o0(o,"c")===t&&r.push("the goat eats the cabbage"),r.length?r.join(" and "):null}function $t(o){let n=o0(o,"f");return[null,"w","g","c"].filter(t=>t===null||o0(o,t)===n).map(t=>{let r=o^_t.f^(t?_t[t]:0);return{cargo:t,next:r,problem:oo(r)}})}var E=j0(1,22,14),Nt=(o,n)=>rt([[0,0],[o,0],[0,n]],16,1),r0=(o,n)=>o.map(([t,r,v])=>[t*n,r,v]),Me=(o,n,t,r,v,u)=>({lf:[o,n,t,1,0,0],rf:[-o,n,t,1,0,0],lh:[r,v,u,1,0,0],rh:[-r,v,u,1,0,0]}),Dt={joints:{head:[0,.72,.38,1,0,0],tail:[0,.68,-.47,0,1,0],jaw:[0,.8,.71,1,0,0],...Me(.08,.6,.27,.085,.65,-.37)},mesh(){let o=[[E,{at:[0,.6,.19],scale:[.15,.2,.25]},[0,0]],[E,{at:[0,.63,-.1],scale:[.115,.15,.24]},[0,0]],[E,{at:[0,.64,-.35],scale:[.13,.155,.16]},[0,0]],[E,{at:[0,.535,0],scale:[.105,.1,.3]},[0,1]],[E,{at:[0,.72,-.05],scale:[.11,.07,.33]},[0,4]],[E,{at:[0,.72,.23],scale:[.125,.1,.15]},[0,4]],[E,{at:[0,.56,.36],scale:[.1,.14,.08]},[0,1]],[E,{at:[0,.73,.4],scale:[.14,.16,.13]},[1,0]],[S([[0,.7,.34],[0,.79,.48],[0,.85,.55]],[.105,.085,.07]),{},[1,0]],[E,{at:[0,.875,.6],scale:[.088,.085,.105]},[1,0]],[E,{at:[0,.9,.655],scale:[.07,.05,.06]},[1,0]],[S([[0,.86,.66],[0,.835,.76],[0,.815,.85]],[.055,.042,.03]),{},[1,0]],[S([[0,.842,.66],[0,.817,.76],[0,.802,.83]],[.046,.036,.026]),{},[1,1]],[E,{at:[0,.822,.875],scale:[.02,.016,.016]},[1,2]],[E,{at:[0,.79,.765],scale:[.035,.018,.075]},[3,1]],[S([[0,.68,-.47],[0,.64,-.57],[0,.53,-.65],[0,.4,-.69],[0,.29,-.7]],[.035,.06,.066,.052,.022]),{},[2,0]],[E,{at:[0,.29,-.7],scale:[.03,.035,.03]},[2,2]]];return[[1,4,6],[-1,5,7]].forEach(([n,t,r])=>{o.push([E,{at:[.065*n,.835,.62],scale:[.045,.06,.055]},[1,1]],[E,{at:[.04*n,.892,.703],scale:.012},[1,3]],[E,{at:[.043*n,.893,.713],scale:.0055},[1,2]],[Nt(.032,.085),{at:[.048*n,.94,.6],turn:[-.2,0,-.32*n]},[1,0]],[Nt(.02,.06),{at:[.048*n,.945,.607],turn:[-.2,0,-.32*n]},[1,1]],[S(r0([[.08,.6,.27],[.077,.45,.29],[.074,.32,.3]],n),[.05,.04,.03]),{},[t,0]],[S(r0([[.074,.32,.3],[.071,.16,.305],[.069,.05,.31]],n),[.028,.024,.023]),{},[t,1]],[E,{at:[.069*n,.026,.325],scale:[.032,.026,.045]},[t,1]],[S(r0([[.085,.65,-.37],[.09,.5,-.32],[.085,.38,-.35]],n),[.075,.062,.042]),{},[r,0]],[S(r0([[.085,.38,-.35],[.08,.27,-.42],[.078,.2,-.44]],n),[.038,.03,.026]),{},[r,0]],[S(r0([[.078,.2,-.44],[.075,.1,-.42],[.072,.05,-.4]],n),[.025,.023,.022]),{},[r,1]],[E,{at:[.072*n,.026,-.385],scale:[.03,.025,.043]},[r,1]])}),v0(o)}},Gt={joints:{head:[0,.6,.29,1,0,0],tail:[0,.65,-.41,0,1,0],jaw:[0,.79,.58,1,0,0],...Me(.072,.47,.26,.078,.57,-.29)},mesh(){let o=[[E,{at:[0,.52,-.02],scale:[.155,.18,.36]},[0,0]],[E,{at:[0,.52,.23],scale:[.135,.17,.15]},[0,0]],[E,{at:[0,.57,-.29],scale:[.13,.145,.15]},[0,0]],[E,{at:[0,.66,-.03],scale:[.065,.04,.3]},[0,0]],[E,{at:[0,.445,0],scale:[.12,.09,.28]},[0,1]],[S([[0,.6,.29],[0,.72,.39],[0,.83,.45]],[.072,.058,.048]),{},[1,0]],[E,{at:[0,.865,.485],scale:[.058,.068,.08]},[1,0]],[S([[0,.855,.52],[0,.82,.6],[0,.79,.665]],[.048,.038,.03]),{},[1,0]],[E,{at:[0,.787,.685],scale:[.028,.02,.017]},[1,7]],[V0(.066,.011,28,8),{at:[0,.69,.35],turn:[-.95,0,0]},[1,5]],[E,{at:[0,.625,.385],scale:.021},[1,6]],[E,{at:[0,.775,.625],scale:[.028,.016,.045]},[3,0]],[Nt(.02,.09),{at:[0,.772,.6],turn:[Math.PI,0,0]},[3,1]],[S([[0,.65,-.41],[0,.71,-.45],[0,.75,-.46]],[.024,.019,.008]),{},[2,0]]];return[[1,4,6],[-1,5,7]].forEach(([n,t,r])=>{o.push([E,{at:[.085*n,.67,-.27],scale:.042},[0,0]],[E,{at:[.048*n,.885,.52],scale:.013},[1,3]],[E,{at:[.0565*n,.886,.524],scale:[.0025,.0035,.0085]},[1,2]],[E,{at:[.082*n,.875,.46],scale:[.062,.013,.026],turn:[0,0,-.4*n]},[1,0]],[E,{at:[.083*n,.88,.46],scale:[.048,.006,.016],turn:[0,0,-.4*n]},[1,7]],[S(r0([[.028,.925,.47],[.038,.985,.42],[.052,1.005,.345],[.066,.97,.28]],n),[.019,.015,.01,.004]),{},[1,4]],[S(r0([[.072,.47,.26],[.07,.36,.27],[.068,.27,.275]],n),[.04,.029,.025]),{},[t,0]],[E,{at:[.068*n,.27,.278],scale:.025},[t,0]],[S(r0([[.068,.27,.275],[.066,.13,.28],[.064,.05,.28]],n),[.021,.018,.017]),{},[t,0]],[E,{at:[.064*n,.024,.29],scale:[.021,.024,.028]},[t,2]],[S(r0([[.078,.57,-.29],[.08,.45,-.23],[.076,.33,-.26]],n),[.065,.052,.033]),{},[r,0]],[S(r0([[.076,.33,-.26],[.072,.24,-.32],[.07,.21,-.33]],n),[.028,.023,.021]),{},[r,0]],[S(r0([[.07,.21,-.33],[.068,.12,-.31],[.066,.05,-.3]],n),[.019,.017,.017]),{},[r,0]],[E,{at:[.066*n,.024,-.29],scale:[.021,.024,.028]},[r,2]])}),v0(o)}},xt=.5;function Ee(o){let n=o?xt:0,t=([u,h,d])=>[u,h-n,d],r=(u,h,d)=>[u,h-n,d],v=[[E,{at:r(0,.94,0),scale:[.165,.115,.105]},[0,2]],[E,{at:r(0,1.1,0),scale:[.15,.165,.102]},[0,2]],[E,{at:r(0,1.2,.068),scale:[.105,.11,.038]},[0,2]],[E,{at:r(0,1.31,-.005),scale:[.175,.155,.11]},[0,1]],[S([r(0,1.45,0),r(0,1.555,.008)],[.052,.047]),{},[0,0]],[V0(.058,.014,24,8),{at:r(0,1.465,.005)},[0,1]],[E,{at:r(0,1.655,.012),scale:[.072,.098,.088]},[1,0]],[E,{at:r(0,1.592,.038),scale:[.066,.055,.068]},[1,7]],[E,{at:r(0,1.626,.09),scale:[.038,.011,.017]},[1,7]],[E,{at:r(0,1.652,.096),scale:[.016,.026,.023]},[1,0]],[E,{at:r(0,1.69,-.025),scale:[.075,.075,.08]},[1,7]],[rt([[0,0],[.205,0],[.215,.008],[.2,.014],[0,.014]],40,.5),{at:r(0,1.732,.006)},[1,4]],[rt([[0,0],[.096,0],[.093,.08],[.078,.104],[0,.11]],32,.6),{at:r(0,1.742,.006)},[1,4]],[V0(.095,.011,32,8),{at:r(0,1.758,.006)},[1,5]]];return[[1,2,4],[-1,3,5]].forEach(([u,h,d])=>{v.push([E,{at:r(.18*u,1.41,0),scale:[.062,.058,.062]},[0,1]],[S(r0([[.07,1.27,.085],[.095,1.4,.07],[.1,1.455,0],[.085,1.36,-.1]],u).map(t),[.012,.012,.012,.012],6),{},[0,2]],[E,{at:r(.07*u,1.27,.098),scale:.01},[0,6]],[E,{at:r(.072*u,1.656,0),scale:[.012,.028,.02]},[1,0]],[E,{at:r(.031*u,1.68,.083),scale:[.01,.0075,.006]},[1,6]],[E,{at:r(.032*u,1.698,.087),scale:[.017,.0048,.006]},[1,7]],[E,{at:r(.195*u,1.415,0),scale:.052},[h,1]],[S(r0([[.198,1.41,0],[.212,1.28,.008],[.222,1.16,.018]],u).map(t),[.049,.044,.04]),{},[h,1]],[V0(.04,.012,20,6),{at:r(.223*u,1.15,.02),turn:[0,0,.08*u]},[h,1]],[S(r0([[.223,1.15,.02],[.23,1.03,.036],[.234,.905,.05]],u).map(t),[.036,.032,.026]),{},[h,0]],[E,{at:r(.236*u,.85,.058),scale:[.027,.05,.021]},[h,0]]),o?v.push([S(r0([[.1,.44,0],[.1,.45,.22],[.1,.45,.42]],u),[.08,.07,.06]),{},[0,2]],[E,{at:[.1*u,.45,.43],scale:.062},[0,2]],[S(r0([[.1,.45,.43],[.1,.27,.45],[.1,.09,.47]],u),[.058,.055,.048]),{},[0,2]],[E,{at:[.1*u,.055,.51],scale:[.052,.055,.125]},[0,3]]):v.push([E,{at:[.1*u,.055,.035],scale:[.052,.055,.125]},[d,3]],[S(r0([[.1,.09,0],[.1,.3,.004],[.1,.49,.01]],u),[.048,.056,.058]),{},[d,2]],[E,{at:[.1*u,.5,.014],scale:.06},[d,2]],[S(r0([[.1,.5,.01],[.098,.72,0],[.094,.9,0]],u),[.06,.072,.082]),{},[d,2]])}),v0(v)}var Ht={joints:{head:[0,1.52,0,0,1,0],left:[.198,1.41,0,1,0,0],right:[-.198,1.41,0,1,0,0],leftLeg:[.1,.92,0,1,0,0],rightLeg:[-.1,.92,0,1,0,0]},mesh:()=>Ee(!1)},Ot={joints:{head:[0,1.52-xt,0,0,1,0],left:[.198,1.41-xt,0,1,0,0],right:[-.198,1.41-xt,0,1,0,0]},seat:.3,mesh:()=>Ee(!0)},jt={joints:{leaves:[0,.03,0,0,1,0]},mesh(){let o=[[E,{at:[0,.112,0],scale:[.084,.08,.084]},[0,0]],[S([[0,.03,0],[0,0,0]],[.034,.03]),{},[0,3]]],n=X0(.15,.1,-.75,-.3,.04),t=X0(.17,.13,.55,-.45,.08);for(let r=0;r<6;r++){let v=r/6*2*Math.PI+.3;o.push([n.sheet,{at:[Math.sin(v)*.07,.035,Math.cos(v)*.07],turn:[0,v,0]},[0,1]])}for(let r=0;r<8;r++){let v=r/8*2*Math.PI,u=[Math.sin(v)*.088,.012,Math.cos(v)*.088],h=t.spine.slice(0,10);o.push([t.sheet,{at:u,turn:[.12,v,0]},[1,2]],[S(h.map(([d,f,g])=>[d,f,g+.004]),h.map((d,f)=>.006*(1-f/11)),6),{at:u,turn:[.12,v,0]},[1,3]])}return v0(o)}},j={length:1.7,beam:.55,sheer:.17,rise:.12,keel:-.24,rocker:.25,thickness:.025,floor:-.143},U0={seat:-.55,oarlocks:-.85,cargo:.6,lift:.1};function nt(o){return j.beam*Math.max(0,1-Math.abs(o)**2.4)**.62}function N0(o,n,t){let{length:r,sheer:v,rise:u,keel:h,rocker:d}=j,f=Math.max(0,nt(o)-t),g=v+u*o*o,p=h*(1-d*o*o)+t;return[r*o,g-(g-p)*Math.sin(n)**1.5,f*Math.cos(n)]}function ao(o){return Math.max(0,nt(o/j.length)-j.thickness)}function wt(o){let n=U0.oarlocks/j.length;return[U0.oarlocks,j.sheer+j.rise*n*n+U0.lift,o*nt(n)]}function Vt(){let o=[],n=[],t=[];return{vertex(r,v){return o.push(r[0],r[1],r[2]),n.push(v[0],v[1],v[2]),o.length/3-1},quad(r,v,u,h,d){let f=P=>[o[P*3],o[P*3+1],o[P*3+2]],[g,p,w]=[f(r),f(v),f(u)],y=[p[0]-g[0],p[1]-g[1],p[2]-g[2]],k=[w[0]-g[0],w[1]-g[1],w[2]-g[2]],U=[y[1]*k[2]-y[2]*k[1],y[2]*k[0]-y[0]*k[2],y[0]*k[1]-y[1]*k[0]];U[0]*d[0]+U[1]*d[1]+U[2]*d[2]>=0?t.push(r,v,u,r,u,h):t.push(r,u,v,r,h,u)},geometry(){return{positions:new Float32Array(o),normals:new Float32Array(n),indices:o.length/3>65535?new Uint32Array(t):new Uint16Array(t),extra:null}}}}function ye(o,n){let v=Vt(),u=[],h=.001;for(let d=0;d<=56;d++){let f=-1+2*d/56,g=[];for(let p=0;p<=18;p++){let w=Math.PI*p/18,y=N0(f,w,o),k=N0(Math.min(1,f+h),w,o).map((Z,q)=>Z-N0(Math.max(-1,f-h),w,o)[q]),U=N0(f,w+h,o).map((Z,q)=>Z-N0(f,w-h,o)[q]),P=[U[1]*k[2]-U[2]*k[1],U[2]*k[0]-U[0]*k[2],U[0]*k[1]-U[1]*k[0]],$=(j.sheer+j.keel)/2,C=[0,y[1]-$,y[2]],t0=Math.hypot(...P)||1;P=P.map(Z=>Z/t0),P[1]*C[1]+P[2]*C[2]<0===n&&(P=P.map(Z=>-Z)),g.push({index:v.vertex(y,P),n:P})}u.push(g)}for(let d=0;d<56;d++)for(let f=0;f<18;f++){let g=u[d][f],p=g.n;v.quad(g.index,u[d+1][f].index,u[d+1][f+1].index,u[d][f+1].index,p)}return v.geometry()}function ro(){let n=Vt();return[0,Math.PI].forEach(t=>{let r=null;for(let v=0;v<=56;v++){let u=-1+2*v/56,h=n.vertex(N0(u,t,0),[0,1,0]),d=n.vertex(N0(u,t,j.thickness),[0,1,0]);r&&n.quad(r[0],h,d,r[1],[0,1,0]),r=[h,d]}}),n.geometry()}var Xt={mesh(){let{length:o,sheer:n,rise:t,keel:r,rocker:v}=j,u=g=>{let p=[];for(let w=0;w<=24;w++){let y=-.96+1.92*w/24;p.push([o*y,n+t*y*y+.012,g*(nt(y)+.008)])}return S(p,p.map(()=>.016),8)},h=g=>{let p=ao(g)*.92;return[It(.11,.016,p,.012,2),{at:[g,j.floor+.285,0]},[0,1]]},d=[[ye(0,!0),{},[0,0]],[ye(j.thickness,!1),{},[0,1]],[ro(),{},[0,3]],[u(1),{},[0,3]],[u(-1),{},[0,3]],[It(.95,.012,.2,.01,2),{at:[0,j.floor-.012,0]},[0,1]],h(U0.seat),h(1.25)];[-1,1].forEach(g=>{d.push([S([[g*o,r*(1-v),0],[g*(o+.025),n+t+.035,0]],[.024,.02],8),{},[0,3]])});let f=[];for(let g=0;g<=16;g++){let p=-.97+1.94*g/16;f.push([o*p,r*(1-v*p*p)-.01,0])}return d.push([S(f,f.map(()=>.02),6),{},[0,3]]),[-1,1].forEach(g=>{let[p,w,y]=wt(g);d.push([S([[p,w-U0.lift,y],[p,w-.008,y]],[.012,.012],6),{},[0,4]],[V0(.024,.006,16,6),{at:[p,w,y],turn:[0,0,Math.PI/2]},[0,4]])}),v0(d)},lid(){let n=Vt(),t=null;for(let r=0;r<=56;r++){let v=-1+2*r/56,u=j.sheer+j.rise*v*v-.012,h=Math.max(0,nt(v)-j.thickness),d=n.vertex([j.length*v,u,h],[0,1,0]),f=n.vertex([j.length*v,u,-h],[0,1,0]);t&&n.quad(t[0],d,f,t[1],[0,1,0]),t=[d,f]}return v0([[n.geometry(),{},[0,0]]])}},Te={mesh(){return v0([[S([[0,0,-.74],[0,0,-.6]],[.02,.02],10),{},[0,1]],[S([[0,0,-.6],[0,0,.3],[0,0,1.22]],[.022,.024,.019],10),{},[0,0]],[S([[0,0,-.06],[0,0,.09]],[.028,.028],10),{},[0,1]],[E,{at:[0,0,1.43],scale:[.01,.078,.25]},[0,0]]])}},qt={joints:{tail:[0,0,-.07,0,1,0]},mesh(){let n=[[rt([[0,-.085],[.012,-.075],[.026,-.045],[.032,-.005],[.028,.035],[.017,.065],[0,.085]],18,1.2),{scale:[.72,1,1],turn:[Math.PI/2,0,0]},[0,0]],[E,{at:[0,-.011,.004],scale:[.02,.02,.064]},[0,1]],[E,{at:[0,.017,-.098],scale:[.004,.028,.017],turn:[.65,0,0]},[1,2]],[E,{at:[0,-.017,-.098],scale:[.004,.028,.017],turn:[-.65,0,0]},[1,2]],[E,{at:[0,.031,-.004],scale:[.003,.016,.03],turn:[-.35,0,0]},[0,2]]];return[1,-1].forEach(t=>{n.push([E,{at:[.021*t,-.012,.028],scale:[.013,.003,.016],turn:[0,0,.5*t]},[0,2]],[E,{at:[.0175*t,.007,.052],scale:.0058},[0,3]])}),v0(n)}};function Fe({stones:o=[],cattails:n=[],bushes:t=[],flowers:r=[]}){let v=j0(1,14,9),u=j0(1,16,10),h=j0(1,6,4),d=[];return o.forEach(([f,g,p,w,y,k,U,P])=>{d.push([v,{at:[f,g,p],scale:[w,y,k],turn:[.25*Math.sin(U*3),U,.2*Math.cos(U*5)]},[0,P?1:0]])}),n.forEach(([f,g,p,w,y,k])=>{let U=Math.sin(k)*y,P=Math.cos(k)*y,$=C=>[f+U*C*C,g+w*C,p+P*C*C];d.push([S([$(0),$(.45),$(.8),$(1.08)],[.004,.0035,.003,.001],6),{},[0,2]],[S([$(.76),$(.95)],[.0095,.0095],8),{},[0,3]]);for(let C=0;C<2;C++){let t0=k+(C?2.2:-1.9),Z=X0(w*(.75+.15*C),.011,.75,-.3,0,7,2).sheet;d.push([Z,{at:[f,g,p],turn:[0,t0,0]},[0,2]])}}),t.forEach(([f,g,p,w])=>{[[0,.55,0,.62],[.45,.4,.15,.48],[-.42,.42,.1,.5],[.1,.36,.45,.46],[-.15,.4,-.4,.5],[.25,.86,-.05,.42],[-.22,.8,.15,.4]].forEach(([y,k,U,P],$)=>{d.push([u,{at:[f+y*w,g+k*w,p+U*w],scale:P*w},[0,$%3===1?5:4]])})}),r.forEach(([f,g,p,w,y])=>{d.push([S([[f,g,p],[f,g+w,p]],[.0022,.0018],4),{},[0,2]]);for(let k=0;k<5;k++){let U=k/5*2*Math.PI;d.push([h,{at:[f+Math.sin(U)*.009,g+w+.002,p+Math.cos(U)*.009],scale:[.0072,.002,.0044],turn:[0,U-Math.PI/2,0]},[0,y?7:6]])}d.push([h,{at:[f,g+w+.003,p],scale:[.0048,.003,.0048]},[0,y?3:7]])}),v0(d)}function Ae(o){let n=j0(1,18,12),t=[];return o.forEach(([r,v,u,h,d,f],g)=>{let p=Math.sin(f)*d,w=Math.cos(f)*d,y=P=>[r+p*P*P,v+h*.6*P,u+w*P*P],k=y(1);t.push([S([y(0),y(.35),y(.7),y(1)],[h*.045,h*.034,h*.026,h*.018],10),{},[0,0]],[S([[r,v-.03,u],[r,v+h*.07,u]],[h*.075,h*.046],10),{},[0,0]]);for(let P=0;P<4;P++){let $=f+P*1.7+g*.9,C=y(.5+.13*P),t0=h*(.2+.04*(P%2)),Z=[C[0]+Math.sin($)*t0,C[1]+h*.16,C[2]+Math.cos($)*t0],q=[(C[0]+Z[0])/2,(C[1]+Z[1])/2+h*.02,(C[2]+Z[2])/2];t.push([S([C,q,Z],[h*.016,h*.012,h*.007],6),{},[0,0]])}[[0,.16,0,.3],[.22,.1,.06,.24],[-.2,.12,.1,.25],[.05,.12,.22,.24],[-.06,.1,-.22,.25],[.16,.28,-.1,.2],[-.14,.3,-.04,.2],[.02,.36,.08,.18],[.3,-.04,-.14,.17],[-.3,-.02,.18,.17],[.12,-.05,.3,.16]].forEach(([P,$,C,t0],Z)=>{let q=f+g,w0=P*Math.cos(q)+C*Math.sin(q),Pt=-P*Math.sin(q)+C*Math.cos(q);t.push([n,{at:[k[0]+w0*h,k[1]+$*h,k[2]+Pt*h],scale:[t0*h,t0*h*.82,t0*h]},[0,Z%3===1?2:1]])})}),v0(t)}function ke(){let t=[0,.012,0],r=[0,1,0],v=[];for(let p=0;p<=30;p++){let w=.275+p/30*(2*Math.PI-.55),y=Math.sin(w),k=Math.cos(w);t.push(y*.86,.008,k*.86,y,.05,k),r.push(0,1,0,-y*.35,.94,-k*.35)}for(let p=0;p<30;p++){let w=1+p*2,y=w+2;v.push(0,w,y,w,w+1,y,y,w+1,y+1)}let u={positions:new Float32Array(t),normals:new Float32Array(r),indices:new Uint16Array(v)},h=X0(.42,.13,-.45,-.25,0,4,3).sheet,d=X0(.34,.11,-.5,-.25,0,4,3).sheet,f=[.12,.03,-.16],g=[[u,{},[0,0]],[E,{at:[f[0],.09,f[2]],scale:[.08,.06,.08]},[2,0]]];for(let p=0;p<8;p++)g.push([h,{at:f,turn:[1.05,p/8*2*Math.PI,0]},[1,0]]);for(let p=0;p<6;p++)g.push([d,{at:f,turn:[.5,p/6*2*Math.PI+.4,0]},[1,0]]);return v0(g)}var N=1/2.24,V=-.1,p0=1.45,_e=.42,no=0,Pe=.24,R0=-5.4,lt=5.4,n0=-5.2,g0=4.4,G=240,u0=230,so=1.3,co=3.4,x0=p0+.22,C0=128,I0=384,Se=256,Re=768,lo=1/60,Ft=8,Z0=.3,c0=.78,Et=j.length*N,st=p0-Et-.02,ct=U0.seat*N,Yt=U0.cargo*N,io=j.floor*N,J={f:[2.05,.05],w:[1.86,-.42],g:[1.86,1.06],c:[2,.6]},K0=p0+.1,uo={f:N,w:N,g:N,c:.42/.34*N},At={f:1.87*N,w:.98*N,g:1.02*N,c:.25*N},fo={f:"farmer",w:"wolf",g:"goat",c:"cabbage"},ho=1.9,Q=.3,mo=1.5,vo={hop:.17,row:.26},D0=1,q0=1.4,Kt=.2,Zt={f:.32,w:.3,g:.27},Qt=11e3,Jt=900,te=30,po=.8,ze=[[-.95,-1.15,.13,.4,0],[-.62,-.92,.1,2.1,1],[-1.05,-.62,.085,4,0],[.82,-1.62,.12,1.2,0],[1.02,-1.3,.09,5.1,1],[.6,-1.95,.08,3.3,0],[-.4,-2.2,.1,.9,1],[-.85,-2.5,.08,2.6,0]];function ee(o){let n=o;return()=>(n=n*16807%2147483647,(n-1)/2147483646)}var We=(o,n,t)=>{let r=Math.min(1,Math.max(0,(t-o)/(n-o)));return r*r*(3-2*r)};function bt(o,n){let t=Math.imul(o,374761393)+Math.imul(n,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function yt(o,n){let t=Math.floor(o),r=Math.floor(n),v=o-t,u=n-r,h=v*v*(3-2*v),d=u*u*(3-2*u),f=bt(t,r),g=bt(t+1,r),p=bt(t,r+1),w=bt(t+1,r+1);return f+(g-f)*h+(p-f)*d+(f-g-p+w)*h*d}var kt=o=>.09*Math.sin(.62*o-.48)+.035*Math.sin(1.7*o+1.1);function A0(o,n){let t=Math.abs(o-kt(n)),r=Math.max(0,1-(t/p0)**2),v=We(p0,p0+Pe,t),u=.026*(yt(o*3.1,n*3.1)-.5)+.012*(yt(o*9.3+4,n*9.3)-.5),h=.04*(yt(o*.9+7,n*.9)-.5)+.014*(yt(o*3.7,n*3.7+3)-.5),d=.07*We(p0+Pe,p0+2.6,t);return V-_e*r**1.15+u*r+(no-V)*v+(h+d)*v}var _0=new Float32Array((G+1)*(u0+1));for(let o=0;o<=u0;o++)for(let n=0;n<=G;n++)_0[o*(G+1)+n]=A0(R0+(lt-R0)*n/G,n0+(g0-n0)*o/u0);function S0(o,n){let t=Math.min(G-1e-4,Math.max(0,(o-R0)/(lt-R0)*G)),r=Math.min(u0-1e-4,Math.max(0,(n-n0)/(g0-n0)*u0)),v=Math.floor(t),u=Math.floor(r),h=t-v,d=r-u,f=u*(G+1)+v;return(_0[f]*(1-h)+_0[f+1]*h)*(1-d)+(_0[f+G+1]*(1-h)+_0[f+G+2]*h)*d}function go(){let o=new Float32Array((G+1)*(u0+1)*3),n=new Float32Array((G+1)*(u0+1)*3),t=new Uint16Array(G*u0*6),r=(lt-R0)/G,v=(g0-n0)/u0,u=(d,f)=>_0[Math.min(u0,Math.max(0,f))*(G+1)+Math.min(G,Math.max(0,d))];for(let d=0;d<=u0;d++)for(let f=0;f<=G;f++){let g=d*(G+1)+f,p=-(u(f+1,d)-u(f-1,d))/(2*r),w=-(u(f,d+1)-u(f,d-1))/(2*v),y=Math.hypot(p,1,w);o[g*3]=R0+r*f,o[g*3+1]=_0[g],o[g*3+2]=n0+v*d,n[g*3]=p/y,n[g*3+1]=1/y,n[g*3+2]=w/y}let h=0;for(let d=0;d<u0;d++)for(let f=0;f<G;f++){let g=d*(G+1)+f;t.set([g,g+G+1,g+1,g+1,g+G+1,g+G+2],h),h+=6}return{positions:o,normals:n,indices:t,extra:null}}function Le(o,n){let t=[],r=[],v=[];for(let u=0;u<=n;u++)for(let h=0;h<=o;h++)t.push(2*h/o-1,0,2*u/n-1),r.push(0,1,0);for(let u=0;u<n;u++)for(let h=0;h<o;h++){let d=u*(o+1)+h;v.push(d,d+o+1,d+1,d+1,d+o+1,d+o+2)}return{positions:new Float32Array(t),normals:new Float32Array(r),indices:t.length/3>65535?new Uint32Array(v):new Uint16Array(v),extra:null}}function Ue(o,n,t,r,v,u){let h=v-t,d=u-r,f=Math.max(0,Math.min(1,((o-t)*h+(n-r)*d)/(h*h+d*d)));return Math.hypot(o-t-f*h,n-r-f*d)}function Tt(o,n,t){let r=Math.sign(o)||1,v=r*K0;return a0.every(u=>Math.hypot(o-r*J[u][0],n-J[u][1])>t&&Ue(o,n,r*J[u][0],J[u][1],v,c0)>t*.8)&&Ue(o,n,r*J.f[0],J.f[1],r*J.c[0],J.c[1])>t*.8&&!(Math.abs(n-c0)<.6&&Math.abs(o)<K0+.25)}var Ce=(function(){let n=ee(7),t=[],r=[],v=[],u=[],h=(f,g,p)=>kt(g)+f*(p0+p);for(let f of[-1,1]){for(let g=0,p=0;g<9&&p<600;p++){let w=-2.6+n()*4.6,y=h(f,w,-.06+n()*.14);if(Tt(y,w,.24)){let k=.025+n()*.045;t.push([y,S0(y,w)+k*.25,w,k*1.3,k*.8,k,n()*6.3,1]);for(let U=0;U<2;U++){let P=.012+n()*.02,$=y+f*(n()-.4)*.12,C=w+(n()-.5)*.2;t.push([$,S0($,C)+P*.3,C,P*1.3,P*.75,P,n()*6.3,1])}g+=1}}for(let g=0,p=0;g<6&&p<600;p++){let w=f*(p0+.45+n()*1.6),y=-2.2+n()*3.9;if(Tt(w,y,.32)){let k=.025+n()*.03;t.push([w,S0(w,y)-k*.25,y,k*1.3,k*.6,k,n()*6.3,0]),g+=1}}[-2.1,-1.35,-.45,1.75,2.2].forEach(g=>{for(let p=0;p<4;p++){let w=g+(n()-.5)*.22,y=h(f,w,-.02+n()*.09);r.push([y,S0(y,w),w,.2+n()*.12,.02+n()*.035,(f<0?1:-1)*Math.PI/2+(n()-.5)*.9])}}),v.push([f*2.85,S0(f*2.85,-1.05),-1.05,.2],[f*1.9,S0(f*1.9,-1.55),-1.55,.15],[f*3.1,S0(f*3.1,1.4),1.4,.18]);for(let g=0,p=0;g<26&&p<900;p++){let w=f*(p0+.35+n()*1.9),y=-2.2+n()*4.1,k=v.some(([U,,P,$])=>Math.hypot(w-U,y-P)<$*1.7);Tt(w,y,.2)&&!k&&(u.push([w,S0(w,y),y,.05+n()*.03,n()<.4?1:0]),g+=1)}}let d=[[-2.95,-1.75,2.1,.08,.5],[-1.85,-2.55,1.75,.06,2.1],[-3.75,-.35,1.95,.1,4.4],[2.8,-1.95,2.3,.07,3.2],[3.55,-.55,1.85,.09,1.3],[1.95,-2.85,1.6,.05,5.2]].map(([f,g,p,w,y])=>[f,S0(f,g),g,p,w,y]);return{stones:t,cattails:r,bushes:v,flowers:u,grove:d}})();function Ho(o){let n=o<520;return{target:[0,.08,.3],points:[[-2.24,V,-.7],[2.24,V,-.7],[-2.24,V,1.42],[2.24,V,1.42],[-J.f[0],At.f+.3,J.f[1]],[J.f[0],At.f+.3,J.f[1]]],margin:n?.86:.95,azimuth:0,elevation:n?.72:.56,minElevation:.2,sway:n?.05:.1,period:34}}var R=o=>o.toFixed(5),ae=`vec2(${R(2*x0/C0)}, ${R((g0-n0)/I0)})`,oe=8,Be=`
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
`,$e=`
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);

  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
`,G0=`
uniform sampler2D uGround;

float ground(vec2 p) {
  vec2 uv = (p - vec2(${R(R0)}, ${R(n0)})) / vec2(${R(lt-R0)}, ${R(g0-n0)});

  uv = (uv * vec2(${G}.0, ${u0}.0) + 0.5) / vec2(${G+1}.0, ${u0+1}.0);

  return texture(uGround, uv).r;
}

vec2 waterUv(vec2 p) {
  return vec2((p.x + ${R(x0)}) / ${R(2*x0)}, (p.y - ${R(n0)}) / ${R(g0-n0)});
}

float edgeFade(vec2 p) {
  float d = min(min(p.x - ${R(R0)}, ${R(lt)} - p.x), ${R(g0)} - p.y);

  return smoothstep(0.0, ${R(so)}, d) * smoothstep(0.0, ${R(co)}, p.y - ${R(n0)});
}
`,xo=`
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
`,wo=`
in vec3 vWorld;
in vec3 vNormal;
uniform vec3 uGrass;
uniform vec3 uSoil;
uniform vec3 uMud;
uniform vec3 uSand;
uniform vec3 uStone;
uniform vec4 uWorn[12];
${$e}
${G0}
void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);
  vec2 p = vWorld.xz;
  float above = vWorld.y - ${R(V)};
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
`,bo=`
layout(location = 0) in vec3 aPosition;
layout(location = 3) in vec4 aBlade;
layout(location = 4) in vec4 aVary;
uniform float uTime;
uniform float uWind;
uniform float uLean;
${G0}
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
`,yo=`
in vec3 vWorld;
in vec3 vNormal;
in float vHeight;
flat in float vShade;
uniform vec3 uBase;
uniform vec3 uTip;
uniform vec3 uDry;
${G0}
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
`,Mo=`${gt}
uniform sampler2D uState;
uniform vec2 uTexel;
uniform float uFlow;
uniform vec4 uSource[${Ft}];
${G0}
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

  for (int i = 0; i < ${Ft}; i++) {
    vec4 s = uSource[i];

    if (s.w != 0.0) {
      vec2 delta = (vUv - s.xy) / uTexel;
      float spot = exp(-dot(delta, delta) / (s.z * s.z));

      next += s.w * spot;
      foam += abs(s.w) * 55.0 * spot;
    }
  }

  vec2 world = vec2(mix(${R(-x0)}, ${R(x0)}, vUv.x), mix(${R(n0)}, ${R(g0)}, vUv.y));
  float wet = 1.0 - step(${R(V-.003)}, ground(world));

  outColor = vec4(next * wet, now.r * wet, min(foam, 1.0) * wet, 1.0);
}
`,Eo=`
layout(location = 0) in vec3 aPosition;
uniform sampler2D uWaves;
uniform vec2 uTexel;
uniform float uTime;
${G0}
${Be}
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
  vec3 p = vec3(mix(${R(-x0)}, ${R(x0)}, uv.x), ${R(V)}, mix(${R(n0)}, ${R(g0)}, uv.y));
  float h = texture(uWaves, uv).r * ${R(Z0)};
  vec2 slope = vec2(texture(uWaves, uv + vec2(uTexel.x, 0.0)).r - texture(uWaves, uv - vec2(uTexel.x, 0.0)).r,
    texture(uWaves, uv + vec2(0.0, uTexel.y)).r - texture(uWaves, uv - vec2(0.0, uTexel.y)).r) * ${R(Z0)} / (2.0 * ${ae});

  slope += fineWaves(p.xz, uTime, 1.0);

  vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y));
  vec3 light = -uLightDir.xyz;

  vBefore = bed(p, refract(light, vec3(0.0, 1.0, 0.0), 0.75));
  vAfter = bed(p + vec3(0.0, h, 0.0), refract(light, n, 0.75));
  gl_Position = vec4(waterUv(vAfter.xz) * 2.0 - 1.0, 0.0, 1.0);
}
`,To=`
in vec3 vBefore;
in vec3 vAfter;
out vec4 outColor;

void main() {
  float before = length(dFdx(vBefore)) * length(dFdy(vBefore));
  float after = length(dFdx(vAfter)) * length(dFdy(vAfter));

  outColor = vec4(clamp(before / max(after, 1e-12), 0.0, ${oe.toFixed(1)}) / ${oe.toFixed(1)}, 0.0, 0.0, 1.0);
}
`,Fo=`
layout(location = 0) in vec3 aPosition;
uniform sampler2D uWaves;
uniform float uHasWaves;
out vec3 vWorld;
out vec2 vUv;

void main() {
  vec2 uv = aPosition.xz * 0.5 + 0.5;
  vec3 world = vec3(mix(${R(-x0)}, ${R(x0)}, uv.x), ${R(V)}, mix(${R(n0)}, ${R(g0)}, uv.y));

  world.y += texture(uWaves, uv).r * ${R(Z0)} * uHasWaves;
  vWorld = world;
  vUv = uv;
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,Ao=`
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
${$e}
${G0}
${Be}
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
    vec2 slope = vec2(r - l, u - d) * ${R(Z0)} / (2.0 * ${ae});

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
  float depth = max(${R(V)} - bedPoint.y, 0.0);
  float caustic = uWater.z > 0.5 ? texture(uCaustics, waterUv(bedPoint.xz)).r * ${oe.toFixed(1)} : 1.0;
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
`,ko=`
layout(location = 0) in vec3 aPosition;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aTag;
layout(location = 3) in vec4 aPad;
layout(location = 4) in float aFlower;
uniform sampler2D uWaves;
uniform float uHasWaves;
uniform vec2 uTexel;
uniform float uTime;
${G0}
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
    * ${R(Z0)} / (2.0 * ${ae}) * uHasWaves;
  vec3 n = vec3(c * aNormal.x + s * aNormal.z, aNormal.y, -s * aNormal.x + c * aNormal.z);

  p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  p.y += dot(slope, p.xz);
  n = normalize(n - vec3(slope.x, 0.0, slope.y) * n.y);

  vec3 world = vec3(aPad.x, ${R(V)} + h * ${R(Z0)} + 0.006, aPad.y) + p;

  vWorld = world;
  vNormal = n;
  vLocal = aPosition.xz;
  vPart = int(aTag.x + 0.5);
  gl_Position = uViewProj * vec4(world, 1.0);
}
`,Po=`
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
`,So=`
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
`,Ro=`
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
`;function Ie(){let o=[-1,0,0,1,0,0,-.8,.34,0,.8,.34,0,-.52,.68,0,.52,.68,0,0,1,0],n=o.map((r,v)=>v%3===2?1:0),t=[0,1,2,2,1,3,2,3,4,4,3,5,4,5,6];return{positions:new Float32Array(o),normals:new Float32Array(n),indices:new Uint16Array(t),extra:null}}var Mt=o=>o*o*(3-2*o),Y0=o=>Math.min(1,Math.max(0,o));function zo(o,n){let{gl:t}=o,r={w:m0(o,Dt.mesh(),{shells:8}),g:m0(o,Gt.mesh(),{shells:7}),c:m0(o,jt.mesh(),{twoSided:!0})},v=m0(o,Ht.mesh()),u=m0(o,Ot.mesh()),h=m0(o,Xt.mesh()),d=m0(o,Xt.lid(),{mask:!0}),f=Te.mesh(),g=[m0(o,f),m0(o,f)],p=m0(o,qt.mesh()),w=m0(o,Fe(Ce),{twoSided:!0}),y=m0(o,Ae(Ce.grove),{shells:5}),k=[...Object.values(r),v,u,h,d,...g,p,w,y],U=o.text.batch(56),P={world:!1,screenWidth:1,screenHeight:1,halo:new Float32Array(4),haloWidth:.2},$=Object.fromEntries([...a0,"ink"].map(e=>[e,new Float32Array(3)])),C=new Float32Array(4),t0=new Float32Array(Ft*4),Z=new Float32Array(48),q=new Float32Array(Qt*8),w0=new Float32Array(Jt*8),Pt=new Float32Array(ze.flat()),Q0=new Float32Array(te*4),it=ee(23),f0=Object.fromEntries(a0.map(e=>[e,{x:0,y:0,z:0,yaw:0,stride:0,walking:0,seated:!1,carrying:0,landed:-10,leap:0}])),J0={f:!1,w:!1,g:!1,c:!1,boat:!1},X={start:-10,x:0,z:0,heading:0,splashed:!0},ut={x:1e9,z:1e9},M={},St=n&&n.palette||{},k0=n&&n.state||0,z=null,D=null,s0=null,ft=null,P0=o0(k0,"f")?st:-st,tt=V,B0=0,y0=0,H0=0,re=-10,W=0,ht=0,ne=3,dt=0,Y=null,H=null,h0=null,M0=!0;o.floor.height=V-_e-.6,o.floor.footprint=[0,0,.01,.01],o.floor.contact=0,o.floor.reach=.01,o.floor.pool=.01,o.floor.shadowReach=.01,o.bounds.center=[0,.2,-.3],o.bounds.radius=3.7,o.reflection={height:V},(function(){let a=ee(11),s=(l,b,m,x)=>Math.hypot(Math.abs(l)-J[m][0],b-J[m][1])<x,c=0;for(;c<Qt;){let l=(a()-.5)*7.4,b=-2.9+a()*5.2,m=A0(l,b);if(m<V+.012||a0.some(_=>s(l,b,_,.13))||Math.hypot(Math.abs(l)-K0,b-c0)<.16)continue;let x=m<V+.07;if(x&&a()<.6||!Tt(l,b,.12)&&a()<.55)continue;let i=c*8;q[i]=l,q[i+1]=b,q[i+2]=(x?.025:.034)+a()*.045,q[i+3]=a()*Math.PI,q[i+4]=a(),q[i+5]=a(),q[i+6]=a()*2*Math.PI,q[i+7]=.0035+a()*.0035,c+=1}for(c=0;c<Jt;){let l=a()<.5?-1:1,b=-2.8+a()*5.4,m=kt(b)+l*(p0-.05+a()**1.5*.17);if(Math.abs(b-c0)<.62)continue;let x=c*8;w0[x]=m,w0[x+1]=b,w0[x+2]=.1+a()*.15,w0[x+3]=a()*Math.PI,w0[x+4]=a(),w0[x+5]=a(),w0[x+6]=(l<0?1:-1)*Math.PI/2+(a()-.5)*1.3,w0[x+7]=.0028+a()*.0025,c+=1}for(let l=0;l<te;l++)Q0[l*4]=(a()-.5)*5.6,Q0[l*4+1]=-2+a()*3.6,Q0[l*4+2]=.12+a()*.45,Q0[l*4+3]=a()})(),[...a0.flatMap(e=>[-1,1].map(a=>[a*J[e][0],J[e][1],.17,.25])),[-K0-.05,c0,.26,.6],[K0+.05,c0,.26,.6]].forEach((e,a)=>Z.set(e,a*4));let et=(e,a)=>St[e]||a,T=e=>ge(e,[]),l0=(e,a,s)=>e.map((c,l)=>c+(a[l]-c)*s);function Rt(){let{colors:e,dark:a}=o,s=T(et("c",a?"#4ade80":"#15803d")),c=a?[.03,.07,.035]:T("#5f9f3c");M.grass=l0(c,s,.15),M.soil=T(a?"#3a2b20":"#7a5c3e"),M.mud=T(a?"#251c15":"#4d3b2b"),M.sand=T(a?"#5f513d":"#c2a87c"),M.stone=T(a?"#55524e":"#8e8a84"),M.weed=T(a?"#16261a":"#3e5a2e"),M.base=M.grass.map(i=>i*(a?.5:.42)),M.tip=M.grass.map((i,_)=>i*1.15+(a?.01:.05)*(_===2?0:1)),M.dry=T(a?"#5c5a2c":"#c9b46a"),M.reedBase=l0(M.grass,T("#557a2a"),.5).map(i=>i*.5),M.reedTip=l0(M.grass,T("#c9b46a"),a?.2:.35),M.scatter=T(a?"#0d2b2c":"#2f6058"),M.absorb=[1.55,.62,.72],M.foam=a?[.5,.56,.62]:[.95,.97,1],M.pad=l0(M.grass,T("#3f7f2f"),.4).map(i=>i*.85),M.petal=T(a?"#f1dbe6":"#fff0f5").map(i=>i*(a?.8:1)),M.heart=T("#f3c63c"),M.red=T(e.red),M.warm=T(e.yellow),M.ink=T(a?e.text:e.ink),M.item=Object.fromEntries(a0.map(i=>[i,T(et(i,"#888888"))]));let l=l0(T("#77736d"),T(et("w","#64748b")),.15).map(i=>i*(a?.9:1));r.w.material(0,{color:l,roughness:.85,sheen:.4,detail:[1,70,.001,0],fur:[.028,95,.5]}),r.w.material(1,{color:l0(l,T("#e8e0d2"),.55),roughness:.85,sheen:.35,detail:[1,70,.001,0],fur:[.022,95,.4]}),r.w.material(2,{color:T("#17171b"),roughness:.25}),r.w.material(3,{color:T("#d9961a"),roughness:.1,glow:a?.25:.04}),r.w.material(4,{color:l0(l,T("#3b3631"),.55),roughness:.85,sheen:.4,detail:[1,70,.001,0],fur:[.032,95,.5]});let b=T(a?"#cfc8b8":"#efe9dc").map(i=>i*(a?.85:1));r.g.material(0,{color:b,roughness:.85,sheen:.35,detail:[1,80,8e-4,0],fur:[.02,100,.5]}),r.g.material(1,{color:l0(b,T("#9a8f7a"),.4),roughness:.9,sheen:.3,detail:[1,80,8e-4,0],fur:[.05,90,1.2]}),r.g.material(2,{color:T("#2a2420"),roughness:.35}),r.g.material(3,{color:T("#d4a535"),roughness:.1,glow:a?.2:.03}),r.g.material(4,{color:T("#a8977a"),roughness:.45,detail:[7,45,.0012,.93]}),r.g.material(5,{color:M.item.g,roughness:.55,sheen:.15,detail:[6,40,8e-4,0]}),r.g.material(6,{color:T("#d9a944"),roughness:.25,metalness:1}),r.g.material(7,{color:T("#d9a29a"),roughness:.6}),r.c.material(0,{color:l0(T("#c9df98"),M.item.c,.1),roughness:.7,translucency:.15}),r.c.material(1,{color:l0(T("#78a95c"),M.item.c,.1),roughness:.8,translucency:.3}),r.c.material(2,{color:l0(T("#3d7434"),M.item.c,.1),roughness:.8,translucency:.3}),r.c.material(3,{color:T("#d6e6b4"),roughness:.7}),[v,u].forEach(i=>{i.material(0,{color:T(a?"#c99272":"#dba27f"),roughness:.55,sheen:.12,detail:[9,60,3e-4,0]}),i.material(1,{color:M.item.f,roughness:.8,sheen:.25,detail:[3,16,5e-4,.6]}),i.material(2,{color:T(a?"#3c5482":"#34507e"),roughness:.85,sheen:.2,detail:[4,110,4e-4,0]}),i.material(3,{color:T("#4a3424"),roughness:.5,detail:[6,30,.001,0]}),i.material(4,{color:T("#dcbc72"),roughness:.8,sheen:.25,detail:[5,70,8e-4,0]}),i.material(5,{color:T("#7e2a1c"),roughness:.6}),i.material(6,{color:T("#1e1814"),roughness:.4}),i.material(7,{color:T("#5a3e2a"),roughness:.9,sheen:.3,detail:[1,90,8e-4,0]})}),h.material(0,{color:T(et("boat",a?"#d98a12":"#9a4a12")),roughness:.42,detail:[2,14,5e-4,0]}),h.material(1,{color:T(a?"#8a613d":"#b58552"),roughness:.75,detail:[2,14,5e-4,0]}),h.material(3,{color:T("#4a3222"),roughness:.55,detail:[2,30,4e-4,2]}),h.material(4,{color:T("#3a3a3c"),roughness:.35,metalness:1}),g.forEach(i=>{i.material(0,{color:T(a?"#a98458":"#cfa877"),roughness:.6,detail:[2,10,4e-4,2]}),i.material(1,{color:T("#3b2a1d"),roughness:.5,detail:[6,40,8e-4,0]})}),p.material(0,{color:T("#4b6a5c"),roughness:.3,metalness:.3}),p.material(1,{color:T("#e3e8e6"),roughness:.22,metalness:.6}),p.material(2,{color:T("#d27a40"),roughness:.5,translucency:.5}),p.material(3,{color:T("#101012"),roughness:.1});let m=l0(M.grass,T("#557a2a"),.5);w.material(0,{color:T(a?"#77777a":"#a4a29d"),roughness:.85,detail:[8,30,.002,0]}),w.material(1,{color:T(a?"#565b62":"#7c7f84"),roughness:.3,detail:[8,30,.0015,0]}),w.material(2,{color:m,roughness:.6,translucency:.4}),w.material(3,{color:T(a?"#5b3a22":"#6e4426"),roughness:.9,sheen:.4}),w.material(4,{color:l0(M.grass,T("#2f5a24"),.55).map(i=>i*.8),roughness:.75,sheen:.35,translucency:.5}),w.material(5,{color:l0(M.grass,T("#6f9a35"),.5),roughness:.75,sheen:.35,translucency:.5}),w.material(6,{color:T(a?"#d9d6e6":"#ffffff"),roughness:.5,translucency:.5}),w.material(7,{color:T("#f2c230"),roughness:.45,glow:a?.08:0}),y.material(0,{color:T(a?"#3a3029":"#5b4a3c"),roughness:.9,detail:[6,14,.002,0]}),y.material(1,{color:l0(M.grass,T("#2c5222"),.6).map(i=>i*.85),roughness:.8,sheen:.3,translucency:.6,detail:[1,9,.0015,0],fur:[.07,10,.1]}),y.material(2,{color:l0(M.grass,T("#5d8a30"),.5),roughness:.8,sheen:.3,translucency:.6,detail:[1,9,.0015,0],fur:[.07,10,.1]});let x=a?[.05,.08,.16]:[0,0,0];k.forEach(i=>i.rim.set(x)),r.c.rim.fill(0),pt(a?e.surface:e.surface2,P.halo),P.halo[3]=.92,a0.forEach(i=>pt(et(i,"#888888"),$[i])),pt(a?e.text:e.ink,$.ink),o.fog=a?.02:0,M0=!0}function Ne(){let e=(a,s,c)=>c.forEach((l,b)=>{let[m,x,i,_,i0,d0]=s[l];a.joint(b+1,m,x,i,_,i0,d0,0)});e(r.w,Dt.joints,["head","tail","jaw","lf","rf","lh","rh"]),e(r.g,Gt.joints,["head","tail","jaw","lf","rf","lh","rh"]),e(r.c,jt.joints,["leaves"]),e(v,Ht.joints,["head","left","right","leftLeg","rightLeg"]),e(u,Ot.joints,["head","left","right"]),e(p,qt.joints,["tail"])}let I=(e,a)=>[a*J[e][0],J[e][1]],zt=e=>e<0?1.2:-1.2,se=()=>tt+io,$0=e=>e==="f"?ct:Yt;function Wt(e){if(!z)return(o0(k0,"f")?1:-1)*st;let a=Y0((e-z.rowStart)/(z.rowEnd-z.rowStart));return z.from*st+(z.to-z.from)*st*Mt(a)}function De(e,a,s){let c=-e,l=a.find(F=>F!=="f")||null,b={},m=F=>[F*K0,c0],x=(F,L)=>Math.max(.18,Math.hypot(L[0]-F[0],L[1]-F[1])/ho),i=(F,L)=>((b[F]=b[F]||[]).push(L),L.t1);if(s){let{hop:F,row:L}=vo;return a.forEach(A=>{i(A,{t0:0,t1:F,kind:"hop",from:{ground:I(A,e)},to:{boat:$0(A)}}),i(A,{t0:F,t1:F+L,kind:"ride"}),i(A,{t0:F+L,t1:2*F+L,kind:"hop",from:{boat:$0(A)},to:{ground:I(A,c)}})}),{plan:b,rowStart:F,rowEnd:F+L,end:2*F+L,landings:[F,F+L]}}let _=0,i0=0;if(l==="c"){let F=x(I("f",e),I("c",e)),L=x(I("c",e),m(e)),A=F+.28+L;i("f",{t0:0,t1:F,kind:"walk",from:I("f",e),to:I("c",e)}),i("f",{t0:F,t1:F+.28,kind:"wait",at:I("c",e),carrying:"lift"}),i("f",{t0:F+.28,t1:A,kind:"walk",from:I("c",e),to:m(e),carrying:1}),_=i("f",{t0:A,t1:A+Q,kind:"hop",from:{ground:m(e)},to:{boat:ct}}),i("c",{t0:0,t1:F+.14,kind:"wait",at:I("c",e)}),i("c",{t0:F+.14,t1:A,kind:"carried"}),i("c",{t0:A,t1:A+Q,kind:"hop",from:{hands:!0},to:{boat:Yt}})}else if(l){let F=e<0?l:"f",L=F==="f"?l:"f",A=x(I(F,e),m(e)),K=x(I(L,e),m(e)),B=Math.max(K,A+Q*.8);i(F,{t0:0,t1:A,kind:"walk",from:I(F,e),to:m(e)}),i(F,{t0:A,t1:A+Q,kind:"hop",from:{ground:m(e)},to:{boat:$0(F)}}),i(L,{t0:0,t1:B-K,kind:"wait",at:I(L,e)}),i(L,{t0:B-K,t1:B,kind:"walk",from:I(L,e),to:m(e)}),_=i(L,{t0:B,t1:B+Q,kind:"hop",from:{ground:m(e)},to:{boat:$0(L)}}),i(F,{t0:A+Q,t1:_,kind:"ride"})}else{let F=x(I("f",e),m(e));i("f",{t0:0,t1:F,kind:"walk",from:I("f",e),to:m(e)}),_=i("f",{t0:F,t1:F+Q,kind:"hop",from:{ground:m(e)},to:{boat:ct}})}let d0=_+.15,ot=d0+mo,e0=ot+.1;if(a.forEach(F=>i(F,{t0:_,t1:e0,kind:"ride"})),l==="c"){let F=x(m(c),I("c",c)),L=x(I("c",c),I("f",c)),A=e0+Q;i("f",{t0:e0,t1:A,kind:"hop",from:{boat:ct},to:{ground:m(c)},carrying:1}),i("c",{t0:e0,t1:A,kind:"hop",from:{boat:Yt},to:{hands:!0}}),i("f",{t0:A,t1:A+F,kind:"walk",from:m(c),to:I("c",c),carrying:1}),i("f",{t0:A+F,t1:A+F+.28,kind:"wait",at:I("c",c),carrying:"set"}),i0=i("f",{t0:A+F+.28,t1:A+F+.28+L,kind:"walk",from:I("c",c),to:I("f",c)}),i("c",{t0:A,t1:A+F+.14,kind:"carried"})}else if(l){let F=c>0?l:"f",L=F==="f"?l:"f",A=x(m(c),I(F,c)),K=x(m(c),I(L,c)),B=e0+Q+Math.min(.3,A*.5);i(F,{t0:e0,t1:e0+Q,kind:"hop",from:{boat:$0(F)},to:{ground:m(c)}}),i(F,{t0:e0+Q,t1:e0+Q+A,kind:"walk",from:m(c),to:I(F,c)}),i(L,{t0:e0,t1:B,kind:"ride"}),i(L,{t0:B,t1:B+Q,kind:"hop",from:{boat:$0(L)},to:{ground:m(c)}}),i0=Math.max(e0+Q+A,i(L,{t0:B+Q,t1:B+Q+K,kind:"walk",from:m(c),to:I(L,c)}))}else{let F=x(m(c),I("f",c));i("f",{t0:e0,t1:e0+Q,kind:"hop",from:{boat:ct},to:{ground:m(c)}}),i0=i("f",{t0:e0+Q,t1:e0+Q+F,kind:"walk",from:m(c),to:I("f",c)})}let mt=[];return a.forEach(F=>b[F].forEach(L=>{L.kind==="hop"&&mt.push(L.to.boat!==void 0?L.t1:L.t0)})),{plan:b,rowStart:d0,rowEnd:ot,end:i0,landings:mt}}function ce(e,a,s){return e.ground?(s[0]=e.ground[0],s[2]=e.ground[1],s[1]=A0(s[0],s[2])):e.boat!==void 0?(s[0]=Wt(a)+e.boat,s[1]=se(),s[2]=c0):le(s),s}function le(e){let a=f0.f,s=Math.sin(a.yaw),c=Math.cos(a.yaw);return e[0]=a.x+s*.11,e[1]=a.y+.42,e[2]=a.z+c*.11,e}let b0=new Float32Array(3),O=new Float32Array(3);function Ge(e,a){let s=f0[e],c=z.plan[e],l=c[c.length-1];for(let m=0;m<c.length;m++)if(a<c[m].t1){l=c[m];break}let b=Y0((a-l.t0)/Math.max(1e-6,l.t1-l.t0));if(s.walking=0,s.seated=!1,s.carrying=0,s.leap=0,a>=l.t1&&l===c[c.length-1]&&l.kind!=="ride"){let[m,x]=I(e,z.to);s.x=m,s.z=x,s.y=A0(m,x),s.yaw=zt(z.to);return}switch(l.kind){case"wait":{s.x=l.at[0],s.z=l.at[1],s.y=A0(s.x,s.z),l.carrying?s.carrying=l.carrying==="lift"?b:1-b:s.yaw=zt(z.from);break}case"walk":{let[m,x]=l.from,[i,_]=l.to,i0=Math.hypot(i-m,_-x);s.x=m+(i-m)*b,s.z=x+(_-x)*b,s.y=A0(s.x,s.z),s.yaw=Math.atan2(i-m,_-x),s.stride=i0*b,s.walking=Math.min(1,b*6,(1-b)*6),s.carrying=l.carrying?1:0;break}case"hop":{ce(l.from,a,b0),ce(l.to,a,O);let m=Mt(b),x=Math.hypot(O[0]-b0[0],O[2]-b0[2]);s.x=b0[0]+(O[0]-b0[0])*m,s.y=b0[1]+(O[1]-b0[1])*m+(.06+.12*x)*Math.sin(Math.PI*b),s.z=b0[2]+(O[2]-b0[2])*m,x>.01&&e!=="c"&&(s.yaw=Math.atan2(O[0]-b0[0],O[2]-b0[2])),s.leap=Math.sin(Math.PI*b),s.carrying=l.carrying?1:0;break}case"ride":{s.x=Wt(a)+$0(e),s.y=se(),s.z=c0,s.yaw=e==="f"?-Math.PI/2:Math.PI/2,s.seated=e==="f";break}default:le(O),s.x=O[0],s.y=O[1],s.z=O[2],s.yaw=f0.f.yaw}for(let m=0;m<c.length;m++){let x=c[m];x.kind==="hop"&&a>=x.t1&&a-x.t1<Kt&&(s.landed=z.start+x.t1)}}function z0(e,a,s,c){for(let l=0;l<Ft;l++)if(t0[l*4+3]===0){t0[l*4]=(e+x0)/(2*x0),t0[l*4+1]=(a-n0)/(g0-n0),t0[l*4+2]=s,t0[l*4+3]=c,dt=1;return}}function ie(){let e=o.still,a=z?W-z.start:0;tt=V+(e?0:.004*Math.sin(W*1.7)+.002*Math.sin(W*3.1+1)),P0=Wt(a),B0=z&&a>z.rowStart&&a<z.rowEnd?1:0,y0=z?Mt(Y0(Math.min((a-z.rowStart+.25)/.25,(z.rowEnd+.25-a)/.25))):0,H0=W*5.2;for(let s=0;s<a0.length;s++){let c=a0[s],l=f0[c];if(z&&z.plan[c])Ge(c,a);else{let b=o0(k0,c)?1:-1,[m,x]=I(c,b);l.x=m,l.z=x,l.y=A0(m,x),l.yaw=zt(b),l.walking=0,l.seated=!1,l.carrying=0,l.leap=0}if(D&&D.items.includes(c)){let b=(W-D.start)/D0,m=f0[D.items[D.items[0]===c?1:0]],x=m.x-l.x,i=m.z-l.z,_=Math.hypot(x,i)||1,i0=b<1?Math.sin(Math.PI*Math.min(1,b*1.8)):0,d0=c===D.items[0]?.14*i0:-.05*i0;l.x+=x/_*d0,l.z+=i/_*d0,c!=="c"&&(l.yaw=Math.atan2(x,i))}if(s0){let b=Y0(((W-s0.start)/q0-s*.1)/.38);l.y+=.14*Math.sin(Math.PI*b),l.leap=Math.max(l.leap,Math.sin(Math.PI*b))}}if(z&&!e)for(let s=0;s<z.landings.length;s++){let c=z.start+z.landings[s];W>=c&&!z.splashed[s]&&(z.splashed[s]=!0,re=W,z0(P0,c0,3.4,-.012))}z&&a>=z.end&&(z=null,k0===Bt&&!e&&(s0={start:W})),Oe(),je(),Xe()}function He(e){if(!D||!D.items.includes(e))return 0;let a=(W-D.start)/D0;return a<1?(1-a)*(.5+.5*Math.cos(a*20))*.6:0}function Oe(){let e=o.still?0:W,a=s0?Math.min(1,(W-s0.start)/.3)*(1-Math.max(0,(W-s0.start-q0+.4)/.4)):0,s=A=>D&&D.items[0]===A?Math.sin(Math.PI*Y0((W-D.start)/D0*1.8)):0;for(let A=0;A<a0.length;A++){let K=a0[A],B=f0[K],E0=W-B.landed,T0=E0<Kt&&E0>=0?Math.sin(Math.PI*E0/Kt)*.12:0,F0=uo[K],vt=K==="f"?B.seated?u:v:r[K],eo=B.walking*.012*Math.abs(Math.sin(B.stride/(Zt[K]||.3)*Math.PI));K==="f"&&(v.show(!B.seated),u.show(B.seated)),vt.place(B.x,B.y+eo,B.z,B.yaw),vt.scale(F0*(1+T0*.5),F0*(1-T0),F0*(1+T0*.5)),vt.glow(ft===K?o.dark?.2:.08:0),vt.flash(He(K),M.red[0],M.red[1],M.red[2])}["w","g"].forEach(A=>{let K=f0[A],B=r[A],E0=K.stride/Zt[A]*2*Math.PI,T0=.45*K.walking,F0=.5*K.leap;B.angle(4,T0*Math.sin(E0+Math.PI/2)+F0),B.angle(5,T0*Math.sin(E0+1.5*Math.PI)+F0),B.angle(6,T0*Math.sin(E0)-F0),B.angle(7,T0*Math.sin(E0+Math.PI)-F0)}),r.w.angle(1,.06*Math.sin(e*.7)-.18*s("w")),r.w.angle(2,Math.sin(e*(a?15:4.5))*(a?.5:.25)),r.w.angle(3,.07+.04*Math.sin(e*7)+.45*s("w")),r.g.angle(1,.05*Math.sin(e*.5)+.4*s("g")),r.g.angle(2,Math.sin(e*9)*.3),r.g.angle(3,.06+.06*Math.max(0,Math.sin(e*5.2))+.3*s("g")),r.c.angle(1,.03*Math.sin(e*2.2)+(D&&D.items.includes("c")?.12*Math.sin(e*40):0));let c=f0.f,l=c.stride/Zt.f*2*Math.PI,b=Math.sin(l)*c.walking,m=Math.max(c.carrying,0);v.angle(1,.22*Math.sin(e*.45)),v.angle(4,-.5*b),v.angle(5,.5*b),v.angle(2,a?-2.6*a:(.35*b+.06*Math.sin(e*1.3))*(1-m)-1.1*m),v.angle(3,a?-2.6*a:(-.35*b-.06*Math.sin(e*1.3))*(1-m)-1.1*m);let x=Math.sin(H0),i=B0?-.78-.22*x:-.45;u.angle(1,B0?0:.3*Math.sin(e*.4)),u.angle(2,i*y0+-.45*(1-y0)),u.angle(3,i*y0+-.45*(1-y0)),u.tilt(B0?.18*x*y0:0,0);let _=W-re,i0=_<1.6?.07*Math.exp(-2.8*_)*Math.sin(_*9):0,d0=o.still?0:1,ot=d0*(.015*Math.sin(e*1.3)+i0),e0=d0*(.006*Math.sin(e*.9+1)+.01*Math.cos(H0)*B0);h.place(P0,tt,c0,0),h.scale(N,N,N),h.tilt(ot,e0),h.glow(ft==="boat"?o.dark?.16:.07:0),d.place(P0,tt,c0,0),d.scale(N,N,N),d.tilt(ot,e0);let mt=B0?Mt(Y0((-Math.cos(H0)+.25)/.7)):0,F=.38*x*y0+1.2*(1-y0),L=(.08+.17*mt)*y0+.2*(1-y0);g.forEach((A,K)=>{let B=K===0?1:-1,[E0,T0,F0]=wt(B);A.place(P0+E0*N,tt+T0*N,c0+F0*N,B>0?F:Math.PI-F),A.scale(N,N,N),A.tilt(L,0)})}function je(){let e=(W-X.start)/po;if(e>=0&&e<1){let a=.34*e;p.show(!0),p.place(X.x+Math.sin(X.heading)*a,V-.035+1.08*e*(1-e),X.z+Math.cos(X.heading)*a,X.heading),p.tilt(-1.05+2.1*e,0),p.scale(1.3,1.3,1.3),p.angle(1,.45*Math.sin(W*28));return}p.show(!1),X.splashed||(X.splashed=!0,z0(X.x+Math.sin(X.heading)*.34,X.z+Math.cos(X.heading)*.34,2.4,-.016))}function Ve(){X.start=W,X.x=kt(-1.4)+(it()-.5)*1.6,X.z=-2.3+it()*1.6,X.heading=it()*2*Math.PI,X.splashed=!1,z0(X.x,X.z,1.6,-.01),ne=W+5+5*it()}function Xe(){if(D&&W-D.start<D0){let e=1-(W-D.start)/D0,[a,s]=D.items;o.light(0,(f0[a].x+f0[s].x)/2,.6,(f0[a].z+f0[s].z)/2,2,M.red[0]*3*e,M.red[1]*3*e,M.red[2]*3*e),o.lightCount=1}else if(s0&&W-s0.start<q0){let e=Math.sin(Math.PI*((W-s0.start)/q0));o.light(0,J.f[0],1,.4,3,M.warm[0]*2.5*e,M.warm[1]*2.5*e,M.warm[2]*2.5*e),o.lightCount=1}else o.lightCount=0}function qe(){let e=o.ratio,a=o.width>=520;U.clear();for(let s=0;s<a0.length;s++){let c=a0[s],l=f0[c],b=c==="f"&&l.seated?At.f-.5*N:At[c],m=l.y+b+.05;U.text(c,l.x,m,l.z,17*e,$[c],.5,a?.95:.2,1),a&&U.text(fo[c],l.x,m,l.z,11*e,$.ink,.5,.15,.9)}U.text("left bank",-1.8,A0(-1.8,1.45),1.45,12*e,$.ink,.5,-.36,.7),U.text("right bank",1.8,A0(1.8,1.45),1.45,12*e,$.ink,.5,-.36,.7)}function ue(e,a,s,c,l,b){let m=e[0]-s,x=e[1]-c,i=e[2]-l,_=m*a[0]+x*a[1]+i*a[2],i0=_*_-(m*m+x*x+i*i-b*b),d0=i0>=0?-_-Math.sqrt(i0):-1;return d0>0?d0:1/0}let Ye={f:[.42,.3],w:[.22,.3],g:[.22,.28],c:[.07,.14]};function fe(e,a){let s=1/0,c=null;for(let l=-1;l<=1;l++){let b=ue(e,a,P0+l*Et*.6,V+.03,c0,.3);b<s&&(s=b,c="boat")}for(let l=0;l<a0.length;l++){let b=a0[l],m=f0[b],[x,i]=Ye[b],_=ue(e,a,m.x,m.y+(b==="f"&&m.seated?x*.6:x),m.z,i);_<s&&(s=_,c=b)}return c}function he(e,a,s){if(a[1]>=-1e-4)return!1;let c=(V-e[1])/a[1],l=e[0]+a[0]*c,b=e[2]+a[2]*c;return Math.abs(l)>x0||b<n0+.3||b>g0-.3||A0(l,b)>V-.01?!1:(s[0]=l,s[1]=b,!0)}function de(){a0.forEach(e=>{J0[e]=!1}),$t(k0).forEach(e=>{J0[e.cargo||"f"]=!0}),J0.boat=J0.f}let me=e=>!!e&&!z&&J0[e];function Ke(e,a){if(e===k0)return;let s=k0,c=a0.filter(m=>o0(s,m)!==o0(e,m)),l=o0(s,"f")?1:-1,b=c.includes("f")&&c.length<=2&&c.every(m=>o0(s,m)===o0(s,"f"));if(z=null,s0=null,k0=e,de(),b&&!o.still){let m=De(l,c,a);z={start:W,from:l,to:-l,...m,splashed:m.landings.map(()=>!1)}}else e===Bt&&!o.still&&(s0={start:W});M0=!0}function Ze(e){let a=$t(k0).find(l=>l.cargo===e);if(!a||!a.problem||o.still)return;let s=o0(a.next,"g"),c=o0(a.next,"w")===s&&o0(a.next,"f")!==s?["w","g"]:["g","c"];D={start:W,items:c},M0=!0}function Qe(){if(!o.caps.floatTargets)return null;let e=()=>O0(t,{width:C0,height:I0,internalFormat:t.RGBA16F,format:t.RGBA,type:t.HALF_FLOAT}),a=[e(),e()],s=a.map(c=>Ct(t,c));return s.some(c=>!c)?(t.bindFramebuffer(t.FRAMEBUFFER,null),null):(s.forEach(c=>{t.bindFramebuffer(t.FRAMEBUFFER,c),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT)}),t.bindFramebuffer(t.FRAMEBUFFER,null),{textures:a,framebuffers:s,current:0,program:Lt(t,be,Mo,{uState:9,uGround:8}),ready:!1,vao:t.createVertexArray()})}function Je(){let e=O0(t,{width:Se,height:Re,internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE}),a=Ct(t,e);return t.bindFramebuffer(t.FRAMEBUFFER,null),a?{texture:e,framebuffer:a,program:Lt(t,`${gt}${we}${Eo}`,`${gt}${To}`,{uWaves:4,uGround:8}),mesh:W0(t,Le(C0-1,I0-1)),ready:!1}:null}function ve(e){H.ready||(Ut(t,H.program),H.ready=!0);let a=H.program.uniforms;t.useProgram(H.program.program),t.viewport(0,0,C0,I0),t.disable(t.DEPTH_TEST),t.disable(t.CULL_FACE),t.disable(t.BLEND),t.bindVertexArray(H.vao),t.uniform2f(a.uTexel,1/C0,1/I0),t.uniform1f(a.uFlow,9e-4),t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,Y.groundMap);for(let s=0;s<e;s++)t.uniform4fv(a.uSource,t0),t.activeTexture(t.TEXTURE9),t.bindTexture(t.TEXTURE_2D,H.textures[H.current]),t.bindFramebuffer(t.FRAMEBUFFER,H.framebuffers[1-H.current]),t.drawArrays(t.TRIANGLES,0,3),H.current=1-H.current,t0.fill(0);t.activeTexture(t.TEXTURE9),t.bindTexture(t.TEXTURE_2D,null),h0&&pe(),t.bindFramebuffer(t.FRAMEBUFFER,null),t.enable(t.DEPTH_TEST),t.enable(t.CULL_FACE)}function pe(){h0.ready||(Ut(t,h0.program),h0.ready=!0);let e=h0.program.uniforms;t.bindFramebuffer(t.FRAMEBUFFER,h0.framebuffer),t.viewport(0,0,Se,Re),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT),t.useProgram(h0.program.program),t.uniform2f(e.uTexel,1/C0,1/I0),t.uniform1f(e.uTime,o.still?0:W),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,H?H.textures[H.current]:Y.flat),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),L0(t,h0.mesh),t.disable(t.BLEND)}function to(){if(B0&&z){let e=Math.sign(z.to-z.from);z0(P0+e*Et*.85,c0,3.2,-.006),z0(P0-e*Et*.95,c0,2.2,.0022),Math.abs(Math.cos(H0)+.6)<.08&&[1,-1].forEach(a=>{let[s,,c]=wt(a);z0(P0+s*N+.64*Math.sin(.38*Math.sin(H0)),c0+c*N+a*.64,1.5,-.005)})}}return Rt(),Ne(),de(),ie(),{gpu(){let e=O0(t,{width:G+1,height:u0+1,internalFormat:t.R16F,format:t.RED,type:t.FLOAT,data:_0}),a=(c,l,b)=>({buffer:c,stride:l,attributes:b}),s=[{location:3,size:4,offset:0},{location:4,size:4,offset:16}];Y={groundMap:e,ground:{mesh:W0(t,go()),program:o.program({vertex:xo,fragment:wo,samplers:{uGround:8}})},grass:{mesh:W0(t,Ie(),a(at(t,t.ARRAY_BUFFER,q),32,s)),program:o.program({vertex:bo,fragment:yo,samplers:{uGround:8}})},reeds:W0(t,Ie(),a(at(t,t.ARRAY_BUFFER,w0),32,s)),water:{mesh:W0(t,Le(80,200)),program:o.program({vertex:Fo,fragment:Ao,samplers:{uReflection:2,uCaustics:3,uWaves:4,uGround:8}})},lily:{mesh:W0(t,ke(),a(at(t,t.ARRAY_BUFFER,Pt),20,[{location:3,size:4,offset:0},{location:4,size:1,offset:16}])),program:o.program({vertex:ko,fragment:Po,samplers:{uWaves:4,uGround:8}})},flies:{mesh:W0(t,xe(),a(at(t,t.ARRAY_BUFFER,Q0),16,[{location:3,size:4,offset:0}])),program:o.program({vertex:So,fragment:Ro})},flat:O0(t,{width:1,height:1,internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE,data:new Uint8Array(4)}),even:O0(t,{width:1,height:1,internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE,data:new Uint8Array([32,0,0,255])})},H=Qe(),h0=Je(),k.forEach(c=>c.gpu()),dt=1,M0=!0},theme:Rt,message(e){switch(e.type){case"state":Ke(e.state,e.quick);break;case"refuse":Ze(e.cargo);break;case"palette":St=e.palette||St,Rt();break;default:}},hover(e,a){let s=fe(e,a),c=me(s)?s:null;c!==ft&&(ft=c,M0=!0),!s&&he(e,a,O)&&Math.hypot(O[0]-ut.x,O[1]-ut.z)>.035&&(z0(O[0],O[1],1.6,-.0032),ut.x=O[0],ut.z=O[1])},tap(e,a){let s=fe(e,a);me(s)?o.send({type:"take",cargo:s==="f"||s==="boat"?null:s}):!s&&he(e,a,O)&&z0(O[0],O[1],2.6,-.02)},motion(){o.still&&(z=null,s0=null,D=null,X.start=-10,X.splashed=!0),M0=!0},update(e){let a=!!(z||D&&W-D.start<D0||s0&&W-s0.start<q0);if(o.still||(W+=e),D&&W-D.start>=D0&&(D=null),s0&&W-s0.start>=q0&&(s0=null),!o.still&&W>ne&&Ve(),ie(),C[0]=W,Y&&H&&!o.still){ht=Math.min(3,ht+e/lo);let c=0;for(;ht>=1;)ht-=1,c+=1;c&&(to(),ve(c))}else Y&&dt&&(H?ve(1):h0&&(pe(),t.bindFramebuffer(t.FRAMEBUFFER,null),t.enable(t.DEPTH_TEST),t.enable(t.CULL_FACE)));dt=0,(a||M0)&&o.shadowsMoved();let s=M0;return M0=!1,!o.still||a||s},draw(e){if(!Y)return;let a=e!=="shadow",s=e==="reflection";if(t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,Y.groundMap),a){let m=Y.ground.program.color,x=m.uniforms;t.useProgram(m.program),t.uniform3fv(x.uGrass,M.grass),t.uniform3fv(x.uSoil,M.soil),t.uniform3fv(x.uMud,M.mud),t.uniform3fv(x.uSand,M.sand),t.uniform3fv(x.uStone,M.stone),t.uniform4fv(x.uWorn,Z),L0(t,Y.ground.mesh)}if(r.w.draw(e),r.g.draw(e),r.c.draw(e),v.draw(e),u.draw(e),h.draw(e),g[0].draw(e),g[1].draw(e),p.draw(e),w.draw(e),y.draw(e),!a)return;let c=Y.grass.program.color;if(t.useProgram(c.program),t.uniform1f(c.uniforms.uTime,o.still?0:W),t.uniform1f(c.uniforms.uWind,o.still?0:.4),t.uniform1f(c.uniforms.uLean,.35),t.uniform3fv(c.uniforms.uBase,M.base),t.uniform3fv(c.uniforms.uTip,M.tip),t.uniform3fv(c.uniforms.uDry,M.dry),t.disable(t.CULL_FACE),L0(t,Y.grass.mesh,Qt),t.uniform3fv(c.uniforms.uBase,M.reedBase),t.uniform3fv(c.uniforms.uTip,M.reedTip),t.uniform1f(c.uniforms.uWind,o.still?0:.25),t.uniform1f(c.uniforms.uLean,.2),L0(t,Y.reeds,Jt),t.enable(t.CULL_FACE),!s){d.draw(e);let m=Y.water.program.color,x=m.uniforms;t.useProgram(m.program),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,h0?h0.texture:Y.even),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,H?H.textures[H.current]:Y.flat),C[1]=o.reflected?1:0,C[2]=h0?1:0,t.uniform4fv(x.uWater,C),t.uniform1f(x.uHasWaves,H?1:0),t.uniform2f(x.uTexel,1/C0,1/I0),t.uniform3fv(x.uScatter,M.scatter),t.uniform3fv(x.uAbsorb,M.absorb),t.uniform3fv(x.uFoam,M.foam),t.uniform3fv(x.uSand,M.sand),t.uniform3fv(x.uMud,M.mud),t.uniform3fv(x.uStone,M.stone),t.uniform3fv(x.uWeed,M.weed),L0(t,Y.water.mesh);let i=Y.lily.program.color;t.useProgram(i.program),t.uniform1f(i.uniforms.uHasWaves,H?1:0),t.uniform2f(i.uniforms.uTexel,1/C0,1/I0),t.uniform1f(i.uniforms.uTime,o.still?0:W),t.uniform3fv(i.uniforms.uPad,M.pad),t.uniform3fv(i.uniforms.uPetal,M.petal),t.uniform3fv(i.uniforms.uHeart,M.heart),t.disable(t.CULL_FACE),L0(t,Y.lily.mesh,ze.length),t.enable(t.CULL_FACE)}let l=Y.flies.program.color,b=o.dark;t.useProgram(l.program),t.uniform1f(l.uniforms.uTime,o.still?0:W),t.uniform1f(l.uniforms.uSize,b?.035:.014),t.uniform1f(l.uniforms.uBlink,b&&!o.still?1:0),t.uniform4f(l.uniforms.uColor,b?2.2:1,b?2.6:.98,b?.7:.9,b?0:.7),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.depthMask(!1),t.disable(t.CULL_FACE),L0(t,Y.flies.mesh,te),t.enable(t.CULL_FACE),t.depthMask(!0),t.disable(t.BLEND)},overlay(e,a){qe(),P.screenWidth=e,P.screenHeight=a,U.draw(P)},resize(){M0=!0}}}export{Ho as camera,zo as default};
