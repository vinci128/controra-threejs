// Peschici: dal trabucco di Monte Pucci alla baia, su per le scalinate del borgo fino al castello sulla rupe.
// Luoghi ridotti e ricomposti per il gioco, a partire da foto, fonti e mappa OpenStreetMap; z cresce verso nord, il mare e' a quota 0.
// Qui dentro x cresce verso est; il gioco ha est verso -x, quindi gruppo e funzioni si specchiano alla fine
// Rete di sentieri: da nodi [x,z,quota,raggio,aperto?] e tratti [da,a,mezza larghezza,tipo,aperto?] ricava quota e bordi percorribili
function rete(N,T){
 const pian=i=>N[i][3]>4?N[i][3]:1.7; // pianerottolo piano attorno a ogni nodo
 const seg=T.map(([a,b,w,tipo,on])=>{const[A,Bb]=[N[a],N[b]],L=Math.hypot(Bb[0]-A[0],Bb[1]-A[1]);return{A,B:Bb,L,ux:(Bb[0]-A[0])/L,uz:(Bb[1]-A[1])/L,w,tipo,on,s0:Math.min(pian(a),L*.45),s1:L-Math.min(pian(b),L*.45)}});
 const quotaS=(s,u)=>lerp(s.A[2],s.B[2],clamp((u-s.s0)/(s.s1-s.s0),0,1));
 // distanza dal bordo del percorso (negativa = dentro) e quota del punto
 function via(x,z){let W=0,Q=0,best=1e9,bq=0;const m=(d,r,q)=>{const e=d-r;if(e<0){const w=(1-d/r)**2+1e-5;W+=w;Q+=w*q}if(e<best){best=e;bq=q}};
  for(const s of seg){const px=x-s.A[0],pz=z-s.A[1],u=clamp(px*s.ux+pz*s.uz,0,s.L);m(Math.hypot(px-s.ux*u,pz-s.uz*u),s.w,quotaS(s,u))}
  for(const n of N)m(Math.hypot(x-n[0],z-n[1]),n[3],n[2]);return{d:best,q:W?Q/W:bq}}
 const dentro=(x,z)=>{for(const s of seg){if(s.on&&!s.on())continue;const px=x-s.A[0],pz=z-s.A[1],u=clamp(px*s.ux+pz*s.uz,0,s.L);if(Math.hypot(px-s.ux*u,pz-s.uz*u)<s.w-.3)return true}
  return N.some(n=>(!n[4]||n[4]())&&Math.hypot(x-n[0],z-n[1])<n[3]-.3)};
 return{seg,via,dentro,quotaS}}
const gB=new THREE.Group();scene.add(gB);
const PES=(()=>{
 // Percorso: nodi [x,z,quota,raggio] e tratti [da,a,mezza larghezza,tipo]
 // Dal porto si sale per le scalette di Via Marina e si sbuca al Purgatorio: a destra Largo Chiesa Madre e la Torre del Ponte, a sinistra Via Castello
 const N=[[-64,-660,3.4,5.5],[-50,-640,1.7,4],[-37,-612,1.3,8],[-25,-577,1.3,8],[-10,-552,2,5],[6,-540,5.4,2.9],[-4,-524,8.2,3],[8,-510,11.2,3],[-2,-495,14,3],[8,-480.5,17,2.8],[24,-489,18,8.5],[19.3,-503.4,16.6,2.5],[18,-473,20,3],[6,-461,22,3],[8,-446,24.6,3],[1,-431,26.6,5.2],[0,-418,27,3.4,()=>gates.fog3],[0,-402,27,13.6]];
 const T=[[0,1,3,'r'],[1,2,6.5,'s'],[2,3,8,'s'],[3,4,5,'s'],[4,5,2.2,'g'],[5,6,2.1,'g'],[6,7,2.1,'g'],[7,8,2.1,'g'],[8,9,2.1,'g'],[9,12,2.2,'g'],[12,10,2.7,'g'],[10,11,2.4,'g'],[12,13,2.6,'g'],[13,14,2.6,'g'],[14,15,2.7,'g'],[15,16,3.2,'g',()=>gates.fog3],[16,17,3.2,'g',()=>gates.fog3]];
 const{seg,via,dentro,quotaS}=rete(N,T);
 // Rilievo: piede e ciglio del versante ovest, falesie a est e a nord, riva
 const tab=(t,z)=>{if(z<=t[0][0])return t[0][1];for(let i=1;i<t.length;i++)if(z<=t[i][0])return lerp(t[i-1][1],t[i][1],(z-t[i-1][0])/(t[i][0]-t[i-1][0]));return t[t.length-1][1]};
 const PIEDE=[[-700,-34],[-600,-14],[-540,-13],[-490,-14],[-462,-17],[-446,-19],[-432,-28.5],[-380,-28.5]],CIGLIO=[[-700,110],[-600,105],[-540,83],[-506,44],[-490,44],[-474,32],[-462,12],[-446,1],[-432,-25],[-380,-26.5]],
  EST=[[-700,150],[-540,102],[-474,54],[-450,31],[-430,19],[-380,17.5]],RIVA=[[-700,-80],[-664,-74],[-640,-60],[-612,-47],[-575,-35],[-552,-20],[-540,-15],[-500,-18],[-450,-23],[-430,-33],[-380,-34]];
 const sm=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
 function base(x,z){const a=tab(PIEDE,z),b=tab(CIGLIO,z);let h=lerp(-3.5,1.35,sm((x-tab(RIVA,z)+4)/9));if(x>a)h=Math.max(h,1.35+27*clamp((x-a)/(b-a),0,1));
  if(z<-664)h+=sm((-664-z)/55)*34*sm((x+84)/26);
  const largo=Math.hypot(Math.max(0,Math.abs(x-42)-11),Math.max(0,Math.abs(z+490)-9));if(largo<6&&h>18)h=lerp(18,h,sm(largo/6)); // spianata della chiesa madre
  for(const[X,Z,R,Q]of[[28.1,-503,6,15],[27,-471.5,6,20]]){const t=Math.hypot(x-X,z-Z)-R;if(t<5&&h>Q)h=lerp(Q,h,sm(t/5))}
  const e=tab(EST,z)-x,n=-385.5-z;return lerp(-4,h,sm(Math.min(e,n)/2.4))+(h>2?(Math.sin(x*.31+z*.17)+Math.sin(z*.43-x*.13))*.35:0)}
 function terra(x,z){const v=via(x,z),b=base(x,z);if(v.d>7)return b;return lerp(v.q-(v.d<.6?.3:.05),b,sm((v.d-1)/5.5))}
 const quota=(x,z)=>{const v=via(x,z);return v.d<0?v.q:Math.max(terra(x,z),0)};
 // ingombri per la telecamera
 const ING=[],ing=(x,z,w,d,r,y0,y1)=>ING.push({x,z,w:w/2+.2,d:d/2+.2,c:Math.cos(r),s:Math.sin(r),y0,y1,R:Math.hypot(w,d)/2+.3});
 const ostacolo=(x,y,z)=>{if(terra(x,z)+.2>y)return true;for(const o of ING){const px=x-o.x,pz=z-o.z;if(Math.abs(px)>o.R||Math.abs(pz)>o.R||y<o.y0||y>o.y1)continue;if(Math.abs(px*o.c-pz*o.s)<o.w&&Math.abs(px*o.s+pz*o.c)<o.d)return true}return false};

 // ---- costruzione ----
 const mat=new THREE.MeshLambertMaterial({vertexColors:true}),celle={},K=(x,z)=>{const k=Math.floor(x/44)+'_'+Math.floor(z/44);return celle[k]||(celle[k]=new Geo())};
 // la calce resta chiara anche in ombra
 const calce=new THREE.MeshLambertMaterial({vertexColors:true,emissive:0x221d1d}),celleC={},KC=(x,z)=>{const k=Math.floor(x/44)+'_'+Math.floor(z/44);return celleC[k]||(celleC[k]=new Geo())};
 const LIN=[],luci=[],luciG=[];
 // terreno
 {const D=2,suolo={},X0=-112,Z0=-742,nx=134,nz=180,H=[];for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=X0+i*D,z=Z0+j*D;H.push(terra(x,z))}
  const h=(i,j)=>H[j*(nx+1)+i],C=new THREE.Color();
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const q=[h(i,j),h(i+1,j),h(i,j+1),h(i+1,j+1)];if(Math.max(...q)<-2.6)continue;const x=X0+i*D,z=Z0+j*D,k=(i/22|0)+'_'+(j/22|0),g=suolo[k]||(suolo[k]=new Geo());
   for(const t of(i+j)%2?[[0,2,1],[1,2,3]]:[[0,2,3],[0,3,1]]){const v=t.map(n=>[x+(n&1)*D,q[n],z+(n>>1)*D]),e1=[0,1,2].map(n=>v[1][n]-v[0][n]),e2=[0,1,2].map(n=>v[2][n]-v[0][n]),nr=[e1[1]*e2[2]-e1[2]*e2[1],e1[2]*e2[0]-e1[0]*e2[2],e1[0]*e2[1]-e1[1]*e2[0]],up=nr[1]/Math.hypot(...nr),y=(v[0][1]+v[1][1]+v[2][1])/3;
    C.setHex(up<.62?[0xdccfb6,0xcdbd9f,0xe6dac3][rnd()*3|0]:y<2.4&&x<4?(y<.45?0x9c7a4e:0xb99560):z<-664||x>60?[0x74774a,0x67703f,0x858052][rnd()*3|0]:[0x94825c,0x82774c,0xa08c66][rnd()*3|0]);const f=rr(.93,1.05);for(const p of v){g.p.push(...p);g.c.push(C.r*f,C.g*f,C.b*f)}}}
  for(const k in suolo){const m=suolo[k].mesh(mat);m.castShadow=false;gB.add(m)}}
 // mare
 {const m=new THREE.Mesh(new THREE.PlaneGeometry(1700,1700),sea.material);m.rotation.x=-PI/2;m.position.set(0,0,-540);gB.add(m)}
 // lastricato: gradoni lungo i tratti, dischi ai nodi
 const LAS=[0xd8cbb8,0xc9baa5,0xe0d5c4,0xbfae98];
 for(const s of seg){if(s.tipo=='s')continue;const r=Math.atan2(s.ux,s.uz),dy=s.B[2]-s.A[2],l=s.s1-s.s0,n=Math.max(1,Math.round(Math.abs(dy)/.19),s.tipo=='r'?0:Math.round(l/1.6));
  if(s.tipo=='r'){for(let i=0;i<26;i++){const u=rr(1,s.L),o=rr(-s.w,s.w),x=s.A[0]+s.ux*u+s.uz*o,z=s.A[1]+s.uz*u-s.ux*o;K(x,z).add(box(rr(.7,1.5),.3,rr(.6,1.2)),0xd6c6a6,[x,quota(x,z)-.09,z],[0,rnd()*3,0])}continue}
  for(let i=0;i<n;i++){const u=s.s0+(i+.5)*l/n,y=lerp(s.A[2],s.B[2],(i+.5)/n),q=3;for(let k=0;k<q;k++){const o=(k-(q-1)/2)*s.w*2/q,x=s.A[0]+s.ux*u+s.uz*o,z=s.A[1]+s.uz*u-s.ux*o;K(x,z).add(box(s.w*2/q-.03,1.2,l/n+.04),LAS[rnd()*4|0],[x,y-.6,z],[0,r,0],[1,1,1],.03)}
   if(i%2==0&&Math.abs(dy)/n>.12)for(const e of[-1,1]){const x=s.A[0]+s.ux*u+s.uz*e*s.w,z=s.A[1]+s.uz*u-s.ux*e*s.w;K(x,z).add(box(.3,1.6,l/n*2),0xf0e8da,[x,y-.35,z],[0,r,0],[1,1,1],.03)}}}
 N.forEach((n,i)=>{if(i<4)return;const g=K(n[0],n[1]);if(i==N.length-1)return;g.add(cyl(n[3]+.12,n[3]+.12,1.2,22),0xd3c5b0,[n[0],n[2]-.61,n[1]],[0,0,0],[1,1,1],.02);
  for(let r=.7;r<n[3];r+=1.25){const q=Math.max(5,r*5|0);for(let k=0;k<q;k++){const a=k/q*2*PI+r;g.add(box(1.15,.05,1.1),LAS[rnd()*4|0],[n[0]+Math.sin(a)*r,n[2]-.012,n[1]+Math.cos(a)*r],[0,a,0],[1,1,1],.03)}}});
 // case: cubi bianchi con volte, terrazze, comignoli, portoni ad arco
 const BIA=[0xf6f1e7,0xefe8da,0xfaf7f0,0xe9e0cf,0xf3ead6],POR=[0x1f62b5,0x1f62b5,0x2a6b48,0x7a4527,0x2b7fb8],IMP=[0x2c5d43,0x6b3a22,0x2463a8];
 function casa(x,y,z,r,w,d,h,ricca=true,pq=y){const g=KC(x,z),c=Math.cos(r),s=Math.sin(r),b=BIA[rnd()*5|0],L=(a,e,f)=>[x+a*c+f*s,e,z-a*s+f*c],R=[0,r,0],giu=5,j=.025;
  g.add(box(w,h+giu,d),b,L(0,y+(h-giu)/2,0),R,[1,1,1],j);ing(x,z,w,d,r,y-giu,y+h+.6);
  const t=rnd();if(t<.42){g.add(cyl(w/2,w/2,d,12,false),b,L(0,y+h-.02,0),[PI/2,r,0,'YXZ'],[1,1,.42],j)}
  else if(t<.8){for(const[a,f,p,q]of[[0,d/2-.1,w,.2],[0,-d/2+.1,w,.2],[w/2-.1,0,.2,d],[-w/2+.1,0,.2,d]])g.add(box(p,.55,q),b,L(a,y+h+.27,f),R,[1,1,1],j)}
  else{const q=new THREE.Shape();q.moveTo(-w/2-.25,0);q.lineTo(w/2+.25,0);q.lineTo(0,w*.2);g.add(new THREE.ExtrudeGeometry(q,{depth:d+.4,bevelEnabled:false}),0xc07a4e,L(0,y+h,-d/2-.2),R,[1,1,1],.12)}
  if(rnd()<.75){const a=rr(-w*.32,w*.32),f=-rr(.1,.35)*d;g.add(box(.55,1.7,.55),b,L(a,y+h+.8,f),R,[1,1,1],j).add(box(.75,.14,.75),b,L(a,y+h+1.7,f),R).add(new THREE.ConeGeometry(.42,.42,4),0xb9653c,L(a,y+h+1.98,f),[0,r+PI/4,0])}
  for(const e of[-1,1])for(let q=y+h-1.5;q>y+1.2;q-=2.8)for(const f of[-.24,.24])if(rnd()<.55)g.add(box(.12,1.35,1.05),0xe3d8c4,L(e*(w/2-.03),q,f*d),R,[1,1,1],.03).add(box(.14,1.1,.8),rnd()<.5?0x231a20:IMP[rnd()*3|0],L(e*(w/2-.02),q,f*d),R);
  if(!ricca){for(let k=0;k<2;k++)if(rnd()<.75)g.add(box(.7,1,.1),IMP[rnd()*3|0],L((k-.5)*w*.5,y+h-rr(1.2,1.7),d/2+.01),R);if(h>5&&rnd()<.6)g.add(box(.8,1.7,.1),POR[rnd()*5|0],L(rr(-.2,.2)*w,y+1.5,d/2+.01),R);return}
  // piano terra: portone con arco e cornice
  const F=d/2,pa=rr(-.22,.1)*w,pc=POR[rnd()*5|0],gy=pq-.05,ar=.62;g.add(box(1.75,2.35,.16),0xe6d9bd,L(pa,gy+1.1,F+.02),R,[1,1,1],.03).add(cyl(.87,.87,.16,14),0xe6d9bd,L(pa,gy+2.2,F+.02),[PI/2,r,0,'YXZ'],[1,1,1],.03);
  g.add(box(ar*2,2.2,.14),pc,L(pa,gy+1.1,F+.07),R,[1,1,1],.05).add(cyl(ar,ar,.14,14),pc,L(pa,gy+2.2,F+.07),[PI/2,r,0,'YXZ'],[1,1,1],.05).add(box(.05,2.7,.05),0x1d2530,L(pa,gy+1.4,F+.14),R);
  const fin=(a,e,p=.85,q=1.15)=>{const gialla=rnd()<.3;g.add(box(p+.3,q+.3,.12),gialla?0xe0a93a:0xe3d8c4,L(a,e,F+.02),R,[1,1,1],.03).add(box(p,q,.12),0x231a20,L(a,e,F+.05),R);const im=IMP[rnd()*3|0];if(rnd()<.7)for(const k of[-1,1])g.add(box(p*.48,q,.07),im,L(a+k*p*.74,e,F+.12),R,[1,1,1],.08)};
  if(w>4.6)fin(pa+(pa<0?1:-1)*w*.36,gy+1.7,.7,.9);
  for(let e=gy+4.2;e<y+h-.8;e+=2.9){fin(-w*.24,e);if(rnd()<.55){const a=w*.22;g.add(box(1.0,2.0,.1),IMP[rnd()*3|0],L(a,e-.15,F+.04),R).add(box(2.1,.14,1),0xe9e0cf,L(a,e-1.2,F+.5),R);for(let k=0;k<9;k++)g.add(box(.035,.9,.035),0x2a2a2c,L(a-1+k*.25,e-.7,F+.97),R);g.add(box(2.1,.05,.05),0x2a2a2c,L(a,e-.25,F+.97),R)}else fin(w*.24,e)}
  if(rnd()<.5){const a=pa+(rnd()<.5?1.25:-1.25);g.add(cyl(.26,.18,.42,8),0xb5603a,L(a,gy+.21,F+.45));for(let k=0;k<4;k++)g.add(ico(.2),[0x5c7a45,0x6d8a4e,0xc23a5a][rnd()*3|0],L(a+rr(-.16,.16),gy+rr(.5,.85),F+.45+rr(-.12,.12)))}
  if(rnd()<.4){const p=L(pa+.95,gy+2.75,F+.35);g.add(box(.05,.05,.5),0x232326,L(pa+.95,gy+2.95,F+.2),R).add(box(.2,.28,.2),0x232326,p,R);luci.push(p)}}
 const liberi=(x,z,r)=>{for(let k=0;k<8;k++){const a=k*PI/4;if(via(x+Math.cos(a)*r,z+Math.sin(a)*r).d<.15)return false}return via(x,z).d>.4};
 // posti riservati: Sant'Elia, Torre del Ponte, castello
 const case_=[[38.6,-489,7.5],[46,-489,7.5],[41,-481,4.5],[33,-480.5,3.6],[28.1,-503,5.2],[28,-471.5,4.6],[-20,-418,9],[-20,-400,10]],lontane=(x,z,r)=>case_.every(c=>Math.hypot(c[0]-x,c[1]-z)>c[2]+r);
 for(const s of seg.slice(4,15)){const r=Math.atan2(s.ux,s.uz);for(const e of[-1,1]){let u=.6;while(u<s.L-.4){const w=rr(4.4,5.8),d=rr(4,5),mu=u+w/2,o=e*(s.w+.35+d/2),x=s.A[0]+s.ux*mu+s.uz*o,z=s.A[1]+s.uz*mu-s.ux*o,y=quotaS(s,clamp(mu,0,s.L)),sotto=base(x,z)<y-1.2;
   if(liberi(x,z,d/2-.05)&&lontane(x,z,2.4)&&(!sotto||rnd()<.42)&&Math.hypot(x-20,z+506)>5.2&&z<-436){casa(x,y,z,r+(e>0?-PI/2:PI/2),w,d,rr(4.2,7.6),true,y);case_.push([x,z,2.6])}u+=w+rr(.1,.5)}}}
 // piazzetta: facciate attorno, chiesa a est
 for(let k=0;k<11;k++){const a=k/11*2*PI+.2,R0=11.6,x=24+Math.sin(a)*R0,z=-489+Math.cos(a)*R0;if(Math.abs(angd(a,PI/2))<.5||!liberi(x,z,2.3)||!lontane(x,z,2))continue;if(Math.abs(angd(a,-PI/2))<.75){continue}casa(x,18,z,a+PI,5.2,4.4,rr(5,7.5));case_.push([x,z,2.8])}
 // Sant'Elia, la chiesa madre: facciata grezza con due rosoni, tetto in cotto, campanile mozzo sul fianco
 {const X=33.4,g=K(X+3,-489),r=-PI/2,R=[0,r,0],P=(a,y,f)=>[X-f,18+y,-489+a],S=[0xcfc5b0,0xc2b7a0,0xd8cfbc],tondo=[PI/2,r,0,'YXZ'];
  g.add(box(10,15,17),S[0],P(0,2.5,-8.5),R,[1,1,1],.03);ing(X+8.5,-489,10,17,r,10,31);
  const t=new THREE.Shape();t.moveTo(-5,0);t.lineTo(5,0);t.lineTo(0,2.3);g.add(new THREE.ExtrudeGeometry(t,{depth:17,bevelEnabled:false}),S[0],P(0,10,-17),R,[1,1,1],.03);
  for(const e of[-1,1]){const p=Math.atan2(2.3,5);g.add(box(5.75,.22,17.5),0xb5694a,P(e*2.62,11.22,-8.7),[0,r,-e*p,'YXZ'],[1,1,1],.08).add(box(5.75,.3,.4),0xe2dac8,P(e*2.62,11.1,.1),[0,r,-e*p,'YXZ'])}
  for(let i=0;i<70;i++)g.add(box(rr(.5,1.3),rr(.3,.55),.1),S[rnd()*3|0],P(rr(-4.3,4.3),rr(.3,9.6),.01),R,[1,1,1],.05);
  for(const e of[-1,1]){const c=P(e*2.55,7.1,0);g.add(cyl(1.25,1.25,.36,20),0xe8e0cd,c,tondo).add(cyl(.98,.98,.42,20),0x1d2440,c,tondo);for(let k=0;k<8;k++){const a=k*PI/4;g.add(box(.07,.9,.46),0xbfb69f,P(e*2.55+Math.sin(a)*.5,7.1+Math.cos(a)*.5,0),[0,r,-a,'YXZ']).add(cyl(.16,.16,.45,7),[0x3d7fb0,0xb8862f,0x9a3030,0x3f7f5a][k%4],P(e*2.55+Math.sin(a+.39)*.66,7.1+Math.cos(a+.39)*.66,0),tondo)}g.add(cyl(.2,.2,.5,10),0xe8e0cd,c,tondo);
   for(const q of[-1,1])g.add(box(.1,1.1,.12),0x3a2a24,P(e*4.1,5.2,.1),[0,r,q*.75,'YXZ'])}
  g.add(box(3,4,.3),0xe2dac8,P(0,2,.05),R,[1,1,1],.03).add(box(2.1,3.4,.3),0x5a3523,P(0,1.7,.12),R,[1,1,1],.05).add(box(.06,3.4,.34),0x2a1812,P(0,1.7,.12),R).add(box(3.6,.35,.6),0xe2dac8,P(0,4.15,.15),R).add(box(3.4,.18,.9),0xd8cfbc,P(0,.05,.5),R);
  // corpo basso col terrazzo, e il campanile rimasto senza cuspide
  g.add(box(4.2,8,5.4),0xefe9dd,P(7.05,0,-3.4),R).add(box(4.3,.2,5.5),0xb87a58,P(7.05,4.05,-3.4),R).add(box(.8,1.2,.2),0x231a20,P(7.05,2,-.72),R);ing(X+3.4,-481.95,4.2,5.4,r,10,22);
  const T0=-9.4;g.add(box(4,20,4),S[1],P(7.1,5.5,T0),R,[1,1,1],.05);ing(X-T0,-481.9,4.6,4.6,r,10,35);for(const a of[-1,1])for(const f of[-1,1])for(let k=0;k<13;k++)g.add(box(1.05,1.28,1.05),0xded6c5,P(7.1+a*1.75,.6+k*1.3,T0+f*1.75),R,[1,1,1],.05);
  for(let i=0;i<40;i++)g.add(box(rr(.3,.8),rr(.2,.45),.1),S[rnd()*3|0],P(7.1+rr(-1.1,1.1),rr(3.5,10),T0+2.02),R,[1,1,1],.08);
  g.add(box(4.9,.3,4.9),0xe8e0cd,P(7.1,10.9,T0),R);for(const[a,f,q]of[[0,2.12,r],[2.12,0,r+PI/2],[-2.12,0,r+PI/2],[0,-2.12,r]]){const c=P(7.1+a,13,T0+f);g.add(box(1.5,2.5,.3),0x1c1722,c,[0,q,0]).add(cyl(.75,.75,.3,14),0x1c1722,[c[0],c[1]+1.25,c[2]],[PI/2,q,0,'YXZ'])}
  {const c=P(7.1,13.2,T0+2.3);g.add(cyl(.18,.5,.75,10),0x7d6a3c,c).add(box(1.4,.12,.12),0x3a2a24,[c[0],c[1]+.45,c[2]],R)}
  for(let k=0;k<9;k++)g.add(box(rr(.6,1),rr(.3,.9),.8),S[k%3],P(7.1+rr(-1.8,1.8),17.3,T0+(k%2?1.9:-1.9)),R,[1,1,1],.08)}
 // chiesa del Purgatorio: bianca, teschi sull'architrave e sulla porta, campanile con guglia e orologio
 {const X=23.6,r=-PI/2,R=[0,r,0],g=KC(X+3,-472),P=(a,y,f)=>[X-f,20+y,-472+a],W=0xf4eee2,tondo=[PI/2,r,0,'YXZ'],teschio=(a,y,f,s,c)=>g.add(sph(.2*s,8),c,P(a,y,f)).add(box(.2*s,.14*s,.2*s),c,P(a,y-.2*s,f+.04)).add(sph(.055*s,5),0x1a1218,P(a-.075*s,y,f+.17*s)).add(sph(.055*s,5),0x1a1218,P(a+.075*s,y,f+.17*s));
  g.add(box(6.4,10,9),W,P(0,1.6,-4.5),R,[1,1,1],.03);ing(X+4.5,-472,6.4,9,r,12,29);const t=new THREE.Shape();t.moveTo(-3.4,0);t.lineTo(3.4,0);t.lineTo(0,1.7);g.add(new THREE.ExtrudeGeometry(t,{depth:9.2,bevelEnabled:false}),W,P(0,6.6,-9.1),R,[1,1,1],.03);
  for(const e of[-1,1]){g.add(box(3.95,.16,9.5),0xb5694a,P(e*1.75,7.52,-4.5),[0,r,-e*Math.atan2(1.7,3.4),'YXZ'],[1,1,1],.08).add(box(.8,1.1,.2),0xd9cdb4,P(e*2,4.7,.02),R).add(box(.55,.85,.24),0x231a20,P(e*2,4.7,.03),R)}
  g.add(box(2.5,3.3,.3),0xd9cdb4,P(0,1.65,.03),R).add(box(1.7,2.8,.3),0x4a2c1c,P(0,1.4,.1),R).add(box(.05,2.8,.34),0x24140e,P(0,1.4,.1),R).add(box(2.8,.5,.5),0xe6dcc6,P(0,3.35,.1),R);teschio(0,3.42,.38,1.15,0xcfc4ac);for(const e of[-1,1]){teschio(e*.43,1.9,.3,.8,0xb99b6a);for(const q of[-1,1])g.add(box(.5,.07,.05),0xb99b6a,P(e*.43,1.5,.29),[0,r,q*.6,'YXZ'])}
  g.add(box(2.3,12,2.3),W,P(2.05,3.5,-2.6),R,[1,1,1],.03).add(box(2.6,.2,2.6),0xd9cdb4,P(2.05,9.5,-2.6),R).add(new THREE.ConeGeometry(1.55,2.6,4),0xb5694a,P(2.05,10.9,-2.6),[0,PI/4,0],[1,1,1],.08).add(sph(.16,6),0x7d6a3c,P(2.05,12.3,-2.6));
  {const c=P(2.05,8.55,-1.4);g.add(cyl(.62,.62,.14,16),0x3a3438,c,tondo).add(cyl(.54,.54,.18,16),0xf6f1e4,c,tondo).add(box(.05,.4,.22),0x1d1a20,P(2.05,8.72,-1.38),R).add(box(.05,.3,.22),0x1d1a20,P(2.17,8.64,-1.38),[0,r,-.52,'YXZ'])}}
 // borgo di sfondo sul versante
 for(let t=0,n=0;t<1500&&n<120;t++){const z=rr(-606,-428),a=tab(PIEDE,z),b=tab(EST,z)-8,x=rr(a+5,Math.min(b,86)),R0=3.1;if(!liberi(x,z,4)||!lontane(x,z,2.9)||Math.hypot(x,z+402)<21||z>-436&&Math.abs(x)<17)continue;
  if(z<-575&&rnd()<.5)continue;const y=base(x,z);casa(x,y,z,-PI/2+rr(-.25,.25)+(rnd()<.2?PI/2:0),rr(4.6,6.6),rr(4.4,6),rr(3.6,7),false);case_.push([x,z,R0]);n++}
 // Torre del Ponte: arco d'ingresso al borgo e torrione tondo
 {const s={ux:-.4,uz:.9165},r=Math.atan2(s.ux,s.uz),x=20-s.ux*1.5,z=-505-s.uz*1.5,g=K(x,z),P=(a,y,f=0)=>[x+a*Math.cos(r)+f*Math.sin(r),y,z-a*Math.sin(r)+f*Math.cos(r)],S=0xa99b87;
  for(const e of[-1,1]){g.add(box(1.8,7,1.8),S,P(e*3.4,18.6,0),[0,r,0],[1,1,1],.08);const p=P(e*3.4,0);ing(p[0],p[2],1.8,1.8,r,11,22)}
  for(let k=0;k<9;k++){const a=(k+.5)/9*PI;g.add(box(1.02,.8,1.7),k%2?S:0xb9ab95,P(Math.cos(a)*2.9,19.2+Math.sin(a)*2.5,0),[0,r,a+PI/2,'YXZ'],[1,1,1],.06)}
  g.add(box(9.2,1.6,1.5),S,P(0,22.8,0),[0,r,0],[1,1,1],.08);
  // il ponte e' alzato: portone chiuso
  g.add(box(5.1,4.4,.35),0x5a3a24,P(0,18.2,0),[0,r,0],[1,1,1],.05).add(cyl(2.5,2.5,.35,18),0x5a3a24,P(0,19.9,0),[PI/2,r,0,'YXZ']);for(let k=0;k<5;k++)g.add(box(.08,5,.42),0x3a2416,P(-2+k,18.6,0),[0,r,0]);for(const h of[17.2,19.2])g.add(box(5,.2,.46),0x38383a,P(0,h,0),[0,r,0]);
  const tx=x+Math.cos(r)*8.3,tz=z-Math.sin(r)*8.3;{const T=[0xb8ac98,0xa99c86,0xc7bca8];for(let k=0;k<11;k++){const u=Math.max(0,6.5-k)/6.5,v=Math.max(0,5.5-k)/6.5,g1=4.15+u*1.1,g2=4.15+v*1.1;for(let q=0;q<18;q++){const a=q/18*2*PI+k*.17,m=(g1+g2)/2;g.add(box(1.62*m/4.4,1.3,.7),T[rnd()*3|0],[tx+Math.sin(a)*(m-.3),14.2+k*1.3,tz+Math.cos(a)*(m-.3)],[-Math.atan2(g1-g2,1.3),a,0,'YXZ'],[1,1,1],.09)}}
   g.add(cyl(4.1,4.1,14.4,18),T[1],[tx,20.6,tz]).add(cyl(4.42,4.42,.32,22),0xd6ccb8,[tx,23.2,tz]);for(let k=0;k<16;k++)if(rnd()<.75){const a=k/16*2*PI;g.add(box(1.3,rr(.5,1.3),.7),T[k%3],[tx+Math.sin(a)*3.75,28.6,tz+Math.cos(a)*3.75],[0,a,0],[1,1,1],.1)}
   const q=Math.atan2(22-tx,-491-tz),F=(h,d,o=0)=>[tx+Math.sin(q)*d+Math.cos(q)*o,h,tz+Math.cos(q)*d-Math.sin(q)*o],Q=[0,q,0];
   g.add(box(1.2,.9,.2),0xf0ebdf,F(26.8,4.2),Q).add(box(1.8,1.7,.3),0xe6dfd0,F(21.7,4.35),Q).add(box(1.3,1.3,.3),0x5a4535,F(21.7,4.42),Q).add(box(3.4,1,.9),0xc7bca8,F(20.2,4.75),Q,[1,1,1],.06);for(let k=0;k<14;k++){const o=rr(-3,3);g.add(ico(rr(.2,.4)),[0x4e6136,0x5d6f3c][k%2],F(rr(15.5,19.5),Math.sqrt(27-o*o)-.35,o))}
  for(const[w,d]of[[10.6,5],[5,10.6],[8.2,8.2]])ing(tx,tz,w,d,0,8,29);case_.push([tx,tz,4.5])}}
 // castello: palazzo ocra a due piani a picco sullo sperone, cortile nel Recinto Baronale, Rocca Imperiale, resto di torre tonda
 {const S=[0xb7a88f,0xa7987f,0xc4b69d],OC=[0xdcc08c,0xcfae78,0xe6cf9f];const f=new THREE.Mesh(new THREE.CircleGeometry(14.6,40),new THREE.MeshLambertMaterial({map:tex(chianche,5,5)}));f.rotation.x=-PI/2;f.position.set(0,27.01,-402);f.receiveShadow=true;gB.add(f);
  for(let i=0;i<44;i++){const a=i/44*2*PI,x=Math.sin(a)*14.7,z=-402+Math.cos(a)*14.7,nord=Math.cos(a);if(nord<-.94||Math.abs(angd(a,-PI/2))<.16)continue;const h=Math.sin(a)<-.42?.8:nord>.35?1:nord>-.2?rr(2.2,4.4):rr(5.5,8);for(let k=0;k<h/1.05;k++)K(x,z).add(box(2.2,1.05,rr(1.1,1.4)),S[rnd()*3|0],[x,27.4+k*1.03,z],[0,a+rr(-.03,.03),0],[1,1,1],.07);if(h>2)ing(x,z,2.2,1.4,a,20,27+h)}
  // palazzo: corpo alto, corpo basso a sud, bastione verso il mare
  const corpo=(z0,z1,h,x0=-26,x1=-15.2)=>{const w=x1-x0,d=z1-z0,x=(x0+x1)/2,z=(z0+z1)/2,g=KC(x,z);g.add(box(w,h+5,d),OC[0],[x,27+(h-5)/2,z],[0,0,0],[1,1,1],.04).add(box(w+.35,.3,d+.35),0xdcc398,[x,27+h,z]);ing(x,z,w,d,0,14,28.5+h);
   for(let k=0;k<d*1.6;k++){const e=rnd()<.6?x0:x1;g.add(box(.12,rr(.4,1.5),rr(.6,2.2)),rnd()<.5?OC[1]:[0xbfa27a,0xead7ae][rnd()*2|0],[e,27+rr(.4,h-.6),z0+rr(1.2,d-1.2)],[0,0,0],[1,1,1],.06)}return g};
  const tetto=(z0,z1,h,x0=-26,x1=-15.2)=>{const w=x1-x0+.9,t=new THREE.Shape();t.moveTo(-w/2,0);t.lineTo(w/2,0);t.lineTo(0,1.9);K((x0+x1)/2,(z0+z1)/2).add(new THREE.ExtrudeGeometry(t,{depth:z1-z0+.7,bevelEnabled:false}),0xb06a45,[(x0+x1)/2,27.1+h,z0-.35],[0,0,0],[1,1,1],.1)};
  const fin=(x,y,z,p=.95,q=1.6)=>{const g=K(x,z);g.add(box(.16,q+.4,p+.4),0xe6d6b4,[x,y,z]).add(box(.24,q,p),0x2a2024,[x,y,z]);if(rnd()<.4)for(const e of[-1,1])g.add(box(.12,q,p*.46),0x5b6650,[x+(x<-20?-.12:.12),y,z+e*p*.73])};
  corpo(-414,-389.4,9.4);tetto(-414,-389.4,9.4);corpo(-426,-414,6.6);tetto(-426,-414,6.6);corpo(-389.4,-386,2.2,-25,-16);
  for(let z=-412;z<-390;z+=3.35)for(const x of[-26,-15.2]){fin(x,34.2,z);if(x<-20||Math.abs(z+402)>2.6)fin(x,30.2,z,.85,1.3)}
  for(let z=-424;z<-415;z+=3.1)for(const x of[-26,-15.2])fin(x,31.6,z);
  for(const[x,z,h]of[[-23,-411,38.4],[-18.5,-400,38.4],[-22.4,-392,38.2],[-19,-421,35.4]])K(x,z).add(box(.9,2.2,.9),0xe0cfa8,[x,h,z]).add(box(1.2,.2,1.2),0xb06a45,[x,h+1.15,z]);
  {const g=K(-15,-402);g.add(box(.5,4.2,3.6),0xe6d6b4,[-15.1,29,-402]).add(box(.6,3,2.2),0x5a3b26,[-15,28.4,-402]).add(cyl(1.1,1.1,.6,16),0x5a3b26,[-15,29.9,-402],[0,0,PI/2]).add(box(.7,.8,1),0xf0e6cd,[-15,31.5,-402]).add(box(1.4,.25,3.4),0xd8cbb8,[-14.5,27.1,-402])}
  // sperone e falesia: roccia rotta, cespugli di macchia
  for(let i=0;i<230;i++){const n=i%3==2,u=rnd(),x=n?lerp(-27,17,u):rr(-29.4,-28)+(i%5?0:-.8),z=n?rr(-384.6,-383.4):lerp(-434,-384.5,u),y=rnd()<.45?rr(18,25.2):rr(-.5,20);K(x,z).add(ico(rr(1.6,3.4)),[0xd9c9aa,0xcfbd9b,0xe0d2b6,0xc6b38f][i%4],[x+(n?0:(24-y)*-.03),y,z],[n?0:rnd()*3,0,n?rnd()*3:0],n?[1,1.5,.3]:[.3,1.5,1],.07);if(i%3==0&&y>4)for(let k=0;k<3;k++)K(x,z).add(ico(rr(.4,.95)),[0x4e6136,0x5d6f3c,0x6c7c45][k],[x+(n?rr(-1,1):-.9),y+rr(-.8,.8),z+(n?.9:rr(-1,1))],[rnd()*3,rnd()*3,0],[1,.75,1],.12)}
  // Rocca Imperiale
  {const x=11.5,z=-424.5,g=K(x,z);for(let k=0;k<9;k++)g.add(box(10-k*.05,1.42,9-k*.05),S[k%3],[x,26+k*1.4,z],[0,0,0],[1,1,1],.05);ing(x,z,10,9,0,18,39);for(let k=0;k<5;k++)for(const e of[-1,1])g.add(box(1,1,.7),S[0],[x-4.4+k*2.2,38.5,z+e*4.1]);for(const[a,y]of[[-2,4],[2,4],[0,8]])for(const e of[-1,1])g.add(box(.8,1.6,.2),0xd8ccb4,[x+a,27+y,z+e*4.5]).add(box(.45,1.3,.3),0x1f1820,[x+a,27+y,z+e*4.5])}
  // torre semicircolare, resto delle prime difese
  {const x=-9.8,z=-424,g=K(x,z);for(let k=0;k<6;k++)for(let q=0;q<15;q++){const a=q/15*2*PI+k*.2;if(k>3&&(q*7+k)%5<k-3)continue;g.add(box(1.75,1.3,.9),S[rnd()*3|0],[x+Math.sin(a)*3.9,26.8+k*1.28,z+Math.cos(a)*3.9],[0,a,0],[1,1,1],.1)}g.add(cyl(3.7,3.7,6,15),S[1],[x,28,z]);ing(x,z,7,7,0,18,33)}
  // ingresso del Recinto Baronale con l'epigrafe
  {const g=K(0,-420),z=-419.6;for(const e of[-1,1]){g.add(box(1.7,6,1.8),S[1],[e*4.5,29.5,z],[0,0,0],[1,1,1],.08);ing(e*4.5,z,1.7,1.8,0,20,32.5)}for(let k=0;k<11;k++){const a=(k+.5)/11*PI;g.add(box(1.1,.85,1.7),k%2?S[0]:S[2],[Math.cos(a)*3.85,31.3+Math.sin(a)*2.7,z],[0,0,a+PI/2],[1,1,1],.06)}g.add(box(10.6,1.5,1.5),S[0],[0,35.1,z],[0,0,0],[1,1,1],.07).add(box(2.2,1,.2),0xf2ecdd,[0,35.1,z-.8]);for(let k=0;k<3;k++)g.add(box(1.7-k*.3,.07,.24),0x5a5048,[0,35.4-k*.27,z-.8])}
  // bocca del granaio ipogeo
  {const x=-8.6,z=-394.6,g=K(x,z);for(let k=0;k<10;k++){const a=k/10*2*PI;g.add(box(.62,.6,.36),S[k%3],[x+Math.sin(a)*.85,27.3,z+Math.cos(a)*.85],[0,a,0])}g.add(cyl(.75,.75,.1,14),0x0c080d,[x,27.12,z]);for(let k=-2;k<3;k++)g.add(box(.06,.06,1.6),0x2c2a2c,[x+k*.28,27.55,z]);cc(-x,z,1.15)}
  // discesa alle segrete, da cui parte il cunicolo di Kàlena
  const a=1.9,x=Math.sin(a)*13.4,z=-402+Math.cos(a)*13.4,g=K(x,z);arco(g,x,27,z,a+PI);for(let k=0;k<7;k++)g.add(cyl(.045,.045,3.2,5),0x2c2a2c,[x+Math.sin(a+PI)*.2+Math.cos(a)*(k-3)*.36,28.6,z+Math.cos(a+PI)*.2-Math.sin(a)*(k-3)*.36])}
 function arco(g,x,y,z,r){const P=(a,h,f=0)=>[x+a*Math.cos(r)+f*Math.sin(r),y+h,z-a*Math.sin(r)+f*Math.cos(r)];g.add(box(2.6,3.2,.5),0x0c080d,P(0,1.5,-.1),[0,r,0],[1,1,1],0);for(const e of[-1,1])g.add(box(.6,2.4,1),0xcbbda3,P(e*1.45,1.1,.2),[0,r,0]);for(let k=0;k<7;k++){const a=(k+.5)/7*PI;g.add(box(.72,.6,1),k==3?0xe6dac3:0xc0b196,P(Math.cos(a)*1.5,2.25+Math.sin(a)*1.2,.2),[0,r,a+PI/2,'YXZ'])}}
 // trabucco: palafitta, pali con le tacche, antenne orizzontali, funi e rete
 function trabucco(x,y,z,r){const g=K(x,z),w=[0x7d6750,0x8f775c,0x6b5745],c=Math.cos(r),s=Math.sin(r),L=(a,h,f)=>[x+a*c+f*s,y+h,z-a*s+f*c];
  const palo=(a,b,q,q2=q*.75)=>{const p=new V3(...a),e=new V3(...b),d=e.clone().sub(p),l=d.length(),E=new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new V3(0,1,0),d.normalize()));g.add(cyl(q2,q,l,6),w[rnd()*3|0],p.add(e).multiplyScalar(.5).toArray(),[E.x,E.y,E.z])},fune=(a,b)=>LIN.push(...a,...b);
  for(let k=0;k<15;k++)g.add(box(7.4,.1,.52),w[rnd()*3|0],L(rr(-.1,.1),0,-4.2+k*.6),[rr(-.02,.02),r,rr(-.02,.02)]);
  for(let i=0;i<4;i++)for(let k=0;k<4;k++)palo(L(-3.4+i*2.27,-7,-4+k*2.8+rr(-.4,.4)),L(-3.4+i*2.27,rr(-.1,.9),-4+k*2.8),.15);
  for(let k=0;k<6;k++)palo(L(-3.4,-4,-4+k*1.6),L(3.4,-.3,-3.4+k*1.6),.08);
  g.add(box(3,2.2,2.6),0x8a7259,L(-1.4,1.15,-2.4),[0,r,0]).add(box(3.5,.14,3.2),0x5e4b3c,L(-1.4,2.4,-2.4),[.1,r,0,'YXZ']).add(box(.8,1.6,.1),0x2a1d18,L(-1.4,.9,-1.06),[0,r,0]);
  for(const e of[-1.6,2.6]){palo(L(e,-.2,1),L(e+.2,10.5,1.1),.17,.1);for(let k=0;k<14;k++)g.add(box(.62,.07,.07),w[1],L(e+.03+k*.013,1+k*.66,1.05),[0,r,0])}
  const punte=[[-9,2.2,16],[-3,2.8,21],[4,2.8,21],[10,2.2,16]];for(const[a,h,f]of punte){palo(L(a*.18,.9,2.6),L(a,h,f),.14,.05);fune(L(a<0?-1.4:2.8,10.3,1.1),L(a,h,f));fune(L(a<0?-1.4:2.8,7,1.1),L(a*.6,h*.8,f*.62))}
  fune(L(-1.4,10.3,1.1),L(2.8,10.3,1.1));for(const e of[-1.6,2.6])fune(L(e+.2,10.3,1.1),L(e*1.6,.2,-4.6));
  for(let i=0;i<=9;i++){const u=i/9,a=lerp(-8,9,u),sg=v=>-1.9-Math.sin(v*PI)*1.6;for(let k=0;k<6;k++){fune(L(a,sg(k/6),9+k*1.7),L(a,sg((k+1)/6),9+(k+1)*1.7));if(i<9)fune(L(a,sg(k/6),9+k*1.7),L(lerp(-8,9,(i+1)/9),sg(k/6),9+k*1.7))}}}
 trabucco(-73.5,3.7,-664,-1.95);trabucco(-88,2.6,-700,-1.7);
 // ponticello verso il trabucco
 for(let k=0;k<6;k++)K(-70,-662).add(box(1.6,.08,.7),0x8a7259,[-68.6-k*.62,3.5+k*.03,-661.8-k*.2],[0,-1.25,0]);
 // torre costiera di Monte Pucci
 {const x=-28,z=-704,y=base(x,z)-1,g=K(x,z);for(let k=0;k<9;k++)g.add(box(9-k*.28,1.3,9-k*.28),[0xcfc0a2,0xc2b294,0xd8caae][k%3],[x,y+.6+k*1.28,z],[0,.5,0],[1,1,1],.07);g.add(box(2,1.6,2),0xeae2d0,[x+1.6,y+12.7,z],[0,.5,0]);const c=Math.cos(.5),s=Math.sin(.5);g.add(box(1,1.9,.3),0x241a20,[x+s*4.05,y+5.6,z+c*4.05],[0,.5,0]);for(let k=0;k<10;k++)g.add(box(1.4,.25,.6),0xbfae92,[x+s*(4.4+k*.55),y+4.6-k*.42,z+c*(4.4+k*.55)],[0,.5,0])}
 // barche tirate in secca, scogliera del porto, ombra dei pini d'Aleppo
 function barca(x,z,r,col,s=1){const g=K(x,z),y=quota(x,z)+.05,p=[],n=8,q=i=>{const u=i/n*2-1,w=.8*Math.sqrt(1-Math.abs(u)**2.6*.97);return[u*2.4,w,.62+u*u*.3]};for(let i=0;i<n;i++){const[a,w,h]=q(i),[b,v,k]=q(i+1);for(const e of[-1,1]){const A=[a,h,w*e],Bb=[b,k,v*e],C=[a,0,w*.35*e],D=[b,0,v*.35*e];p.push(...(e>0?[A,C,Bb,Bb,C,D]:[A,Bb,C,Bb,D,C]).flat());p.push(...(e>0?[A,Bb,C,Bb,D,C]:[A,C,Bb,Bb,C,D]).flat().map((t,i)=>i%3==2?t*.93:t))}}
  const G0=new THREE.BufferGeometry();G0.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.add(G0,col,[x,y,z],[0,r,.07],[s,s,s],.05);for(const u of[-1,.2,1.2])g.add(box(.3,.06,1.35),0xa98a62,[x+u*s*Math.cos(r),y+.42*s,z-u*s*Math.sin(r)],[0,r,0],[s,s,s]);g.add(box(3.6,.1,.9),0x7a5a3e,[x,y+.12,z],[0,r,0],[s,s,s])}
 for(const[x,z,r,c,s]of[[-46.5,-622,.5,0x2f77b5,1.1],[-31,-615.5,2.2,0xe9e3d4,1],[-41,-600,.2,0xb8392c,1.05],[-31,-578,1.2,0x2f77b5,1.2],[-17.5,-586,2.6,0x3b8a6b,1],[-15,-553.5,.3,0xe9e3d4,1]])barca(x,z,r,c,s);
 for(let i=0;i<78;i++){const u=i/78,x=lerp(-17,-66,u)+rr(-2,2),z=lerp(-541,-516,u)+Math.sin(u*3)*7+rr(-1.8,1.8);K(x,z).add(ico(rr(1,1.9)),[0xcbb697,0xb9a283,0xd9c8ab][rnd()*3|0],[x,rr(-.4,.7),z],[rnd()*3,rnd()*3,0],[1.2,.8,1],.1)}
 for(let i=0;i<60;i++){const z=rr(-668,-420),x=tab(z>-540?PIEDE:RIVA,z)-rr(0,3.5);if(via(x,z).d<2)continue;K(x,z).add(ico(rr(.4,1.3)),0xd0bf9f,[x,rr(-.3,.4),z],[rnd()*3,rnd()*3,0],[1.2,.7,1],.12)}
 function pino(x,z,s){const g=K(x,z),y=terra(x,z)-.2,lx=rr(-.22,.22),lz=rr(-.22,.22);let p=new V3(x,y,z);for(let k=0;k<4;k++){const e=p.clone().add(new V3(lx+rr(-.1,.1),1.35,lz+rr(-.1,.1)).multiplyScalar(s)),d=e.clone().sub(p).normalize(),E=new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new V3(0,1,0),d));g.add(cyl((.24-k*.04)*s,(.3-k*.04)*s,1.5*s,6),0x6a4a38,p.clone().add(e).multiplyScalar(.5).toArray(),[E.x,E.y,E.z],[1,1,1],.12);p=e}
  for(let k=0;k<7;k++){const a=k*.95,r=k?rr(.9,1.7)*s:0;g.add(ico(rr(1.1,1.55)*s),[0x5d6f3c,0x4e6136,0x6c7c45][k%3],[p.x+Math.cos(a)*r,p.y+rr(-.5,.7)*s,p.z+Math.sin(a)*r],[rnd()*3,rnd()*3,0],[1.15,.58,1.15],.12)}}
 for(let t=0,n=0;t<900&&n<95;t++){const x=rr(-70,105),z=rnd()<.62?rr(-738,-664):rr(-664,-560);if(z>-664&&x<34||via(x,z).d<4.5||base(x,z)<2.5||Math.hypot(x+28,z+704)<10||!lontane(x,z,2.4))continue;pino(x,z,rr(.9,1.6));n++}
 for(const[x,z,s]of[[-52,-653,1.1],[-42,-644,1.25],[15.2,-495.5,1.1],[-19.5,-596,1.15]])pino(x,z,s);
 for(let i=0;i<150;i++){const x=rr(-66,60),z=rr(-664,-430),v=via(x,z).d;if(v<.3||v>9||base(x,z)<1.6||!lontane(x,z,.4))continue;const y=terra(x,z);if(rnd()<.25)K(x,z).add(sph(.45,7),0x64805a,[x,y+.4,z],[.2,rnd()*3,.3],[.8,1.1,.25]).add(sph(.36,7),0x6d8a60,[x+.25,y+1,z],[0,rnd()*3,.4],[.8,1.1,.25]).add(sph(.1,5),0xc8412c,[x+.25,y+1.45,z]);else for(let k=0;k<5;k++)K(x,z).add(new THREE.ConeGeometry(.07,rr(.4,.9),3),[0x8c8a50,0xa89a5a,0x73793f][k%3],[x+rr(-.4,.4),y+.25,z+rr(-.4,.4)],[rr(-.4,.4),0,rr(-.4,.4)])}
 // focare: quella davanti al castello entra in elenco dopo le segrete
 let recinto;
 for(const f of[{x:-64,z:-658,yaw:.62,n:'Trabucco di Monte Pucci'},{x:24,z:-486.5,n:'Largo Chiesa Madre'},{x:-2.2,z:-432.2,n:'Recinto Baronale'}]){f.y=quota(f.x,f.z);if(f.z<-440)focare.push(f);else recinto=f;const g=K(f.x,f.z);for(let i=0;i<16;i++){const a=i*.79,r=.5-(i>>3)*.16;g.add(cyl(.06,.09,1.1,5),0x4a332a,[f.x+Math.cos(a)*r,f.y+.38+(i>>3)*.3,f.z+Math.sin(a)*r],[Math.sin(a)*.55,0,Math.cos(a)*.55])}for(let i=0;i<9;i++){const a=i*.7;g.add(ico(.24),ROCK,[f.x+Math.cos(a)*.95,f.y+.1,f.z+Math.sin(a)*.95])}cc(-f.x,f.z,.75);
  f.fl=[];for(let i=0;i<3;i++){const m=new THREE.Mesh(new THREE.ConeGeometry(.4-i*.1,1.5-i*.3,6),new THREE.MeshBasicMaterial({color:[0xd1431f,0xf08a33,0xffe0a0][i],transparent:true,opacity:.85,fog:false}));m.position.set(f.x,f.y+1-i*.08,f.z);gB.add(m);f.fl.push(m)}f.x*=-1;f.yaw=-(f.yaw||0)}
 {const x=15.7,z=-474.6,g=K(x,z);g.add(cyl(.06,.08,2.2,6),0x5b4030,[x,21,z]);for(const[h,e]of[[21.9,1],[21.5,-1]])g.add(box(1,.26,.06),0xe6d9bd,[x+e*.28,h,z],[0,e*.5+.5,0]).add(new THREE.ConeGeometry(.18,.25,3),0xe6d9bd,[x+e*.86,h,z-e*.1],[0,0,-e*PI/2])}
 for(const k in celle)gB.add(celle[k].mesh(mat));for(const k in celleC)gB.add(celleC[k].mesh(calce));
 // lanterne e funi
 {const p=[];for(const l of luci)p.push(...l);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));gB.add(new THREE.Points(g,new THREE.PointsMaterial({size:1.5,map:lumM[0].map,color:0xb0662a,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false})));
  const l=new THREE.BufferGeometry();l.setAttribute('position',new THREE.Float32BufferAttribute(LIN,3));gB.add(new THREE.LineSegments(l,new THREE.LineBasicMaterial({color:0x3d3230})))}
 // nebbia davanti al cortile, e l'altro capo del cunicolo nell'uliveto
 {const m=new THREE.Mesh(new THREE.PlaneGeometry(6.8,5),fogs[0].material.clone());m.material.uniforms.t=skyU.t;m.position.set(0,29.5,-418.5);gB.add(m);fogs.push(m)}
 {const g=new Geo();arco(g,0,0,-10.1,0);const x=2.6,z=-9.3;g.add(cyl(.2,.3,.85,8),0xc9bca4,[x,.42,z]).add(cyl(.55,.28,.32,10),0xdcd0b8,[x,1,z]).add(cyl(.46,.46,.04,10),0x24465a,[x,1.15,z]);cc(x,z,.5);scene.add(g.mesh(SM))}
 // cose da leggere: storia e leggende raccolte dalle fonti elencate nel README
 const leggi=[[31.2,-489,'Guarda la chiesa','Sant\'Elia. Si racconta che un vento di libeccio spazzò via le cavallette: al mattino la baia ne era coperta, e sotto ogni ala due lettere. I.D., Ira Dei.'],
  [19.6,-502.6,'Guarda la torre','La Torre del Ponte. A ogni calar del sole il ponte levatoio si alzava e il borgo restava chiuso. Il sole non è più tornato su.'],
  [16.6,-473.8,'Leggi il cartello','A destra Largo Chiesa Madre e la focara. A sinistra Via Castello.'],
  [19.6,-472.6,'Guarda la chiesa','Il Purgatorio. Teschi sull\'architrave e sulla porta: qui i monaci di Kàlena avevano il loro ossario.'],
  [1.9,-420.6,'Leggi l\'epigrafe','1735. Il principe Pinto restaura il castello. Sotto restano le segrete, e una porta che nessuno ha murato.'],
  [-7.6,-395.6,'Guarda nel pozzo','Il granaio scavato nella roccia. Dal fondo non sale odore di grano, ma di cavalli.'],
  [2.6,-8.4,'Ascolta l\'acquasantiera','Viene da Kàlena. Accosti l\'orecchio: dentro si sente la risacca.']].map(([x,z,t,m])=>({x:z<-200?-x:x,z,t,m}));
 gB.scale.x=-1;
 return{leggi,arco,recinto,quota:(x,z)=>quota(-x,z),dentro:(x,z)=>dentro(-x,z),ostacolo:(x,y,z)=>ostacolo(-x,y,z),terra:(x,z)=>terra(-x,z),via:(x,z)=>via(-x,z),cunicolo:[-Math.sin(1.9)*12.2,-402+Math.cos(1.9)*12.2]}})();
