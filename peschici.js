// Peschici: dal trabucco di Monte Pucci alla baia, su per le scalinate del borgo fino al castello sulla rupe.
// Luoghi ridotti e ricomposti per il gioco, a partire da foto e fonti; z cresce verso nord, il mare e' a quota 0
const gB=new THREE.Group();scene.add(gB);
const PES=(()=>{
 // Percorso: nodi [x,z,quota,raggio] e tratti [da,a,mezza larghezza,tipo]
 const N=[[-64,-660,3.4,5.5],[-50,-640,1.7,4],[-37,-612,1.3,8],[-25,-577,1.3,8],[-10,-552,2,5],[7,-543,5.8,2.6],[21,-538,10,4.6],[27,-521,13.4,2.6],[20,-505,16.6,2.6],[24,-489,18,8.5],[18,-473,20,3],[6,-461,22,3],[8,-446,24.6,3],[1,-431,26.6,3.4],[0,-418,27,3.4],[0,-402,27,13.6]];
 const T=[[0,1,3,'r'],[1,2,6.5,'s'],[2,3,8,'s'],[3,4,5,'s'],[4,5,2.5,'g'],[5,6,2.5,'g'],[6,7,2.4,'g'],[7,8,2.4,'g'],[8,9,2.6,'g'],[9,10,2.7,'g'],[10,11,2.6,'g'],[11,12,2.6,'g'],[12,13,2.7,'g'],[13,14,3.2,'g',()=>gates.fog3],[14,15,3.2,'g',()=>gates.fog3]];
 const pian=i=>N[i][3]>4?N[i][3]:1.7; // pianerottolo piano attorno a ogni nodo
 const seg=T.map(([a,b,w,tipo,on])=>{const[A,Bb]=[N[a],N[b]],L=Math.hypot(Bb[0]-A[0],Bb[1]-A[1]);return{A,B:Bb,L,ux:(Bb[0]-A[0])/L,uz:(Bb[1]-A[1])/L,w,tipo,on,s0:Math.min(pian(a),L*.45),s1:L-Math.min(pian(b),L*.45)}});
 const quotaS=(s,u)=>lerp(s.A[2],s.B[2],clamp((u-s.s0)/(s.s1-s.s0),0,1));
 // distanza dal bordo del percorso (negativa = dentro) e quota del punto
 function via(x,z){let W=0,Q=0,best=1e9,bq=0;const m=(d,r,q)=>{const e=d-r;if(e<0){const w=(1-d/r)**2+1e-5;W+=w;Q+=w*q}if(e<best){best=e;bq=q}};
  for(const s of seg){const px=x-s.A[0],pz=z-s.A[1],u=clamp(px*s.ux+pz*s.uz,0,s.L);m(Math.hypot(px-s.ux*u,pz-s.uz*u),s.w,quotaS(s,u))}
  for(const n of N)m(Math.hypot(x-n[0],z-n[1]),n[3],n[2]);return{d:best,q:W?Q/W:bq}}
 const dentro=(x,z)=>{for(const s of seg){if(s.on&&!s.on())continue;const px=x-s.A[0],pz=z-s.A[1],u=clamp(px*s.ux+pz*s.uz,0,s.L);if(Math.hypot(px-s.ux*u,pz-s.uz*u)<s.w-.3)return true}
  return N.some((n,i)=>(i!=14||gates.fog3)&&Math.hypot(x-n[0],z-n[1])<n[3]-.3)};
 // Rilievo: piede e ciglio del versante ovest, falesie a est e a nord, riva
 const tab=(t,z)=>{if(z<=t[0][0])return t[0][1];for(let i=1;i<t.length;i++)if(z<=t[i][0])return lerp(t[i-1][1],t[i][1],(z-t[i-1][0])/(t[i][0]-t[i-1][0]));return t[t.length-1][1]};
 const PIEDE=[[-700,-34],[-600,-14],[-540,-13],[-490,-14],[-462,-17],[-430,-19],[-380,-19]],CIGLIO=[[-700,110],[-600,105],[-540,83],[-506,44],[-490,44],[-474,32],[-462,12],[-446,1],[-430,-14],[-380,-15.5]],
  EST=[[-700,150],[-540,102],[-474,54],[-450,31],[-430,19],[-380,17.5]],RIVA=[[-700,-80],[-664,-74],[-640,-60],[-612,-47],[-575,-35],[-552,-20],[-540,-15],[-500,-18],[-380,-22]];
 const sm=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
 function base(x,z){const a=tab(PIEDE,z),b=tab(CIGLIO,z);let h=lerp(-3.5,1.35,sm((x-tab(RIVA,z)+4)/9));if(x>a)h=Math.max(h,1.35+27*clamp((x-a)/(b-a),0,1));
  if(z<-664)h+=sm((-664-z)/55)*34*sm((x+84)/26);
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
 N.forEach((n,i)=>{if(i<4)return;const g=K(n[0],n[1]);if(i==15)return;g.add(cyl(n[3]+.12,n[3]+.12,1.2,22),0xd3c5b0,[n[0],n[2]-.61,n[1]],[0,0,0],[1,1,1],.02);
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
 const case_=[],lontane=(x,z,r)=>case_.every(c=>Math.hypot(c[0]-x,c[1]-z)>c[2]+r);
 for(const s of seg.slice(4,13)){const r=Math.atan2(s.ux,s.uz);for(const e of[-1,1]){let u=.6;while(u<s.L-.4){const w=rr(4.4,5.8),d=rr(4,5),mu=u+w/2,o=e*(s.w+.35+d/2),x=s.A[0]+s.ux*mu+s.uz*o,z=s.A[1]+s.uz*mu-s.ux*o,y=quotaS(s,clamp(mu,0,s.L)),sotto=base(x,z)<y-1.2;
   if(liberi(x,z,d/2-.05)&&lontane(x,z,2.4)&&(!sotto||rnd()<.42)&&Math.hypot(x-18,z+473)>7.5&&z<-436){casa(x,y,z,r+(e>0?-PI/2:PI/2),w,d,rr(4.2,7.6),true,y);case_.push([x,z,2.6])}u+=w+rr(.1,.5)}}}
 // piazzetta: facciate attorno, chiesa a est
 for(let k=0;k<11;k++){const a=k/11*2*PI+.2,R0=11.6,x=24+Math.sin(a)*R0,z=-489+Math.cos(a)*R0;if(Math.abs(angd(a,PI/2))<.5||!liberi(x,z,2.3)||!lontane(x,z,2))continue;if(Math.abs(angd(a,-PI/2))<.75){continue}casa(x,18,z,a+PI,5.2,4.4,rr(5,7.5));case_.push([x,z,2.8])}
 {const g=K(35.6,-489),R=[0,-PI/2,0],P=(a,y,f)=>[35.6-f,y,-489+a],S=0xd2c2a4;g.add(box(7.6,12,6),S,P(0,20,0),R,[1,1,1],.03);ing(35.6,-489,7.6,6,-PI/2,13,30);const t=new THREE.Shape();t.moveTo(-3.9,0);t.lineTo(3.9,0);t.lineTo(0,2.2);g.add(new THREE.ExtrudeGeometry(t,{depth:6.2,bevelEnabled:false}),S,[38.7,26,-489],R,[1,1,1],.03);
  g.add(box(2.4,3.4,.3),0xe8dcc2,P(0,19.6,3.05),R).add(box(1.7,2.9,.3),0x5a3523,P(0,19.4,3.12),R).add(cyl(.95,.95,.3,18),0xe8dcc2,P(0,24,3),[PI/2,-PI/2,0,'YXZ'],[1,1,1.4]).add(cyl(.7,.7,.34,18),0x241a26,P(0,24,3.02),[PI/2,-PI/2,0,'YXZ'],[1,1,1.4]);
  for(const a of[-1.1,1.1])g.add(box(.5,2.6,.9),S,P(a,29,2),R);g.add(box(3.2,.5,1),S,P(0,30.4,2),R).add(cyl(.2,.52,.8,10),0x8a6a35,P(0,29,2))}
 // borgo di sfondo sul versante
 for(let t=0,n=0;t<1500&&n<120;t++){const z=rr(-606,-428),a=tab(PIEDE,z),b=tab(EST,z)-8,x=rr(a+5,Math.min(b,86)),R0=3.1;if(!liberi(x,z,4)||!lontane(x,z,2.9)||Math.hypot(x,z+402)<21||z>-436&&Math.abs(x)<17)continue;
  if(z<-575&&rnd()<.5)continue;const y=base(x,z);casa(x,y,z,-PI/2+rr(-.25,.25)+(rnd()<.2?PI/2:0),rr(4.6,6.6),rr(4.4,6),rr(3.6,7),false);case_.push([x,z,R0]);n++}
 // porta del borgo e torrione tondo
 {const s=seg[9],r=Math.atan2(s.ux,s.uz),x=18-s.ux*1.5,z=-473-s.uz*1.5,g=K(x,z),P=(a,y,f=0)=>[x+a*Math.cos(r)+f*Math.sin(r),y,z-a*Math.sin(r)+f*Math.cos(r)],S=0xa99b87;
  for(const e of[-1,1]){g.add(box(1.8,7,1.8),S,P(e*3.7,22,0),[0,r,0],[1,1,1],.08);const p=P(e*3.7,0);ing(p[0],p[2],1.8,1.8,r,15,25.5)}
  for(let k=0;k<9;k++){const a=(k+.5)/9*PI;g.add(box(1.02,.8,1.7),k%2?S:0xb9ab95,P(Math.cos(a)*3.1,22.6+Math.sin(a)*2.5,0),[0,r,a+PI/2,'YXZ'],[1,1,1],.06)}
  g.add(box(9.2,1.6,1.5),S,P(0,26.2,0),[0,r,0],[1,1,1],.08);
  const tx=x+Math.cos(r)*9.6,tz=z-Math.sin(r)*9.6;if(true){for(let k=0;k<11;k++)g.add(cyl(4.15-k*.05,4.25-k*.05,1.32,18),k%2?0xa3957f:0xb0a28c,[tx,14.2+k*1.3,tz],[0,k*.4,0],[1,1,1],.1);for(let k=0;k<12;k++){const a=k/12*2*PI;g.add(box(1.1,1,.6),0xa99b87,[tx+Math.sin(a)*3.5,28.9,tz+Math.cos(a)*3.5],[0,a,0],[1,1,1],.1)}ing(tx,tz,7.6,7.6,0,8,29);case_.push([tx,tz,4.5])}}
 // castello: cortile sulla punta della rupe, muri in rovina, parapetto basso verso il mare
 {const S=[0xb7a88f,0xa7987f,0xc4b69d];const f=new THREE.Mesh(new THREE.CircleGeometry(14.6,40),new THREE.MeshLambertMaterial({map:tex(chianche,5,5)}));f.rotation.x=-PI/2;f.position.set(0,27.01,-402);f.receiveShadow=true;gB.add(f);
  for(let i=0;i<44;i++){const a=i/44*2*PI,x=Math.sin(a)*14.7,z=-402+Math.cos(a)*14.7,nord=Math.cos(a);if(nord<-.955)continue;const h=nord>.35?1:nord>-.2?rr(2.2,4.4):rr(5.5,8);for(let k=0;k<h/1.05;k++)K(x,z).add(box(2.2,1.05,rr(1.1,1.4)),S[rnd()*3|0],[x,27.4+k*1.03,z],[0,a+rr(-.03,.03),0],[1,1,1],.07);if(nord<=.35)ing(x,z,2.2,1.4,a,20,27+h)}
  for(const[x,z,w,d,h]of[[11.5,-424.5,10,9,12.5],[-10.6,-424,8.6,8.6,9.5]]){const g=K(x,z);for(let k=0;k<h/1.4;k++)g.add(box(w-k*.05,1.42,d-k*.05),S[k%3],[x,26+k*1.4,z],[0,0,0],[1,1,1],.05);ing(x,z,w,d,0,18,26.5+h);for(let k=0;k<5;k++)for(const e of[-1,1])g.add(box(1,1,.7),S[0],[x-w/2+.6+k*(w-1.2)/4,26+h,z+e*(d/2-.4)]);for(const[a,y]of[[-2,4],[2,4],[0,8]])g.add(box(.7,1.3,.1),0x1f1820,[x+a,27+y,z+d/2+.02])}
  // imbocco del cunicolo di Kàlena
  const a=1.9,x=Math.sin(a)*13.4,z=-402+Math.cos(a)*13.4,g=K(x,z);arco(g,x,27,z,a+PI)}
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
 for(const[x,z,s]of[[-52,-653,1.1],[-42,-644,1.25],[30.5,-495.2,1.2],[-19.5,-596,1.15]])pino(x,z,s);
 for(let i=0;i<150;i++){const x=rr(-66,60),z=rr(-664,-430),v=via(x,z).d;if(v<.3||v>9||base(x,z)<1.6||!lontane(x,z,.4))continue;const y=terra(x,z);if(rnd()<.25)K(x,z).add(sph(.45,7),0x64805a,[x,y+.4,z],[.2,rnd()*3,.3],[.8,1.1,.25]).add(sph(.36,7),0x6d8a60,[x+.25,y+1,z],[0,rnd()*3,.4],[.8,1.1,.25]).add(sph(.1,5),0xc8412c,[x+.25,y+1.45,z]);else for(let k=0;k<5;k++)K(x,z).add(new THREE.ConeGeometry(.07,rr(.4,.9),3),[0x8c8a50,0xa89a5a,0x73793f][k%3],[x+rr(-.4,.4),y+.25,z+rr(-.4,.4)],[rr(-.4,.4),0,rr(-.4,.4)])}
 // focare
 for(const f of[{x:-64,z:-658,yaw:.62,n:'Trabucco di Monte Pucci'},{x:24,z:-486.5,n:'Borgo di Peschici'}]){f.y=quota(f.x,f.z);focare.push(f);const g=K(f.x,f.z);for(let i=0;i<16;i++){const a=i*.79,r=.5-(i>>3)*.16;g.add(cyl(.06,.09,1.1,5),0x4a332a,[f.x+Math.cos(a)*r,f.y+.38+(i>>3)*.3,f.z+Math.sin(a)*r],[Math.sin(a)*.55,0,Math.cos(a)*.55])}for(let i=0;i<9;i++){const a=i*.7;g.add(ico(.24),ROCK,[f.x+Math.cos(a)*.95,f.y+.1,f.z+Math.sin(a)*.95])}cc(f.x,f.z,.75);
  f.fl=[];for(let i=0;i<3;i++){const m=new THREE.Mesh(new THREE.ConeGeometry(.4-i*.1,1.5-i*.3,6),new THREE.MeshBasicMaterial({color:[0xd1431f,0xf08a33,0xffe0a0][i],transparent:true,opacity:.85,fog:false}));m.position.set(f.x,f.y+1-i*.08,f.z);gB.add(m);f.fl.push(m)}}
 for(const k in celle)gB.add(celle[k].mesh(mat));for(const k in celleC)gB.add(celleC[k].mesh(calce));
 // lanterne e funi
 {const p=[];for(const l of luci)p.push(...l);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));gB.add(new THREE.Points(g,new THREE.PointsMaterial({size:1.5,map:lumM[0].map,color:0xb0662a,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false})));
  const l=new THREE.BufferGeometry();l.setAttribute('position',new THREE.Float32BufferAttribute(LIN,3));gB.add(new THREE.LineSegments(l,new THREE.LineBasicMaterial({color:0x3d3230})))}
 // nebbia davanti al cortile, e l'altro capo del cunicolo nell'uliveto
 {const m=new THREE.Mesh(new THREE.PlaneGeometry(6.8,5),fogs[0].material.clone());m.material.uniforms.t=skyU.t;m.position.set(0,29.5,-418.5);gB.add(m);fogs.push(m)}
 {const g=new Geo();arco(g,0,0,-10.1,0);scene.add(g.mesh(SM))}
 return{quota,dentro,ostacolo,terra,via,cunicolo:[Math.sin(1.9)*12.2,-402+Math.cos(1.9)*12.2]}})();
