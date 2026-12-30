// Segrete del castello: cannoniere, granaio, prigioni (gli usi ricordati dalle fonti), poi la galleria della cavalcata
// e la cripta di Kàlena. Spazio a parte, lontano dal resto: z sotto -800. Le luci delle torce sono dipinte nei colori
const gC=new THREE.Group();scene.add(gC);
const SEG=(()=>{
 const Y=-9,N=[[0,-1200,0,3.6],[0,-1187,-2.6,2.4],[0,-1172,-2.6,8.4],[11,-1165,-3.6,2.2],[21,-1160,-5,6.8],[20,-1148,-6,2.6],[20,-1126,-6,2.6],[27.4,-1138,-6,2.9],[19,-1115,-7,4.6],[6,-1110,-8.6,2.8],[0,-1103,Y,4],[0,-1031,Y,3],[0,-1020,Y,10.4]];
 const T=[[0,1,2.2],[1,2,2.4],[2,3,2.1],[3,4,2.1],[4,5,2.4],[5,6,2.6],[6,8,2.4],[8,9,2.2],[9,10,2.2],[10,11,2],[11,12,2.6]],NIC=[];
 const D=[20,-1138,-6,2.6];N.push(D);T.push([N.length-1,7,1.5]);
 for(let i=0;i<5;i++){const z=-1093+i*13,s=i%2?1:-1;N.push([0,z,Y,2],[s*3.7,z,Y,1.7]);T.push([N.length-2,N.length-1,1.4]);NIC.push([s*3.7,z,s])}
 const{via,dentro,seg}=rete(N,T),quota=(x,z)=>via(x,z).q;
 const no=(x,z)=>Math.sin(x*1.7+z*.9)*.5+Math.sin(z*2.3-x*1.1)*.5;
 const alto=(x,z,d)=>2.35+Math.min(Math.hypot(x-21,z+1160)<8?6:Math.hypot(x,z+1020)<11?4.4:3.2,Math.sqrt(Math.max(0,-d))*1.45);
 const ostacolo=(x,y,z)=>{const v=via(x,z);return v.d>-.3||y<v.q+.15||y>v.q+alto(x,z,v.d)-.3};
 const mat=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}),celle={},K=(x,z)=>{const k=Math.floor(z/30);return celle[k]||(celle[k]=new Geo())};
 const luci=[],C=new THREE.Color(),push=(g,p,h)=>{C.setHex(h);const f=rr(.88,1.06);for(const q of p){g.p.push(...q);g.c.push(C.r*f,C.g*f,C.b*f)}};
 // stanze scavate: pavimento, volta e pareti seguono il bordo del percorso
 {const S=1,X0=-13,Z0=-1206,nx=46,nz=200,F=[];for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=X0+i*S,z=Z0+j*S;F.push({x,z,...via(x,z)})}
  const PAV=[0x9c8d78,0x8d7f6c,0xa89a84],VOL=[0x8a7a66,0x7d6e5c,0x968671],PAR=[0xa39179,0x94836d,0xb0a088],ROC=[0x7f705e,0x716353,0x8c7c68];
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const q=[F[j*(nx+1)+i],F[j*(nx+1)+i+1],F[(j+1)*(nx+1)+i],F[(j+1)*(nx+1)+i+1]];if(q.every(p=>p.d>1.2))continue;const g=K(q[0].x,q[0].z),grez=q[0].z>-1108&&q[0].z<-1031;
   for(const t of(i+j)%2?[[0,2,1],[1,2,3]]:[[0,2,3],[0,3,1]]){const v=t.map(n=>q[n]);if(v.some(p=>p.d<1)){push(g,v.map(p=>[p.x,p.q-.02,p.z]),(grez?ROC:PAV)[rnd()*3|0]);push(g,v.map(p=>[p.x,p.q+alto(p.x,p.z,p.d)+(grez?no(p.x,p.z)*.22:0),p.z]),(grez?ROC:VOL)[rnd()*3|0])}
    const e=[];for(let k=0;k<3;k++){const a=v[k],b=v[(k+1)%3];if(a.d<0!=b.d<0){const u=a.d/(a.d-b.d);e.push([lerp(a.x,b.x,u),lerp(a.z,b.z,u),lerp(a.q,b.q,u)])}}
    if(e.length==2){const[a,b]=e,h=[-.1,.85,1.65,2.5],sp=(p,k)=>{const o=k==0||k==3?0:(no(p[0]*1.3,p[1]*1.3+k*2)+.6)*(p[1]>-1108&&p[1]<-1031?.22:.1),t=.05,nX=via(p[0]+t,p[1]).d-via(p[0]-t,p[1]).d,nZ=via(p[0],p[1]+t).d-via(p[0],p[1]-t).d,nl=Math.hypot(nX,nZ)||1;return[p[0]+nX/nl*o,p[2]+h[k],p[1]+nZ/nl*o]};
     for(let k=0;k<3;k++){const p=sp(a,k),r=sp(b,k),s=sp(b,k+1),w=sp(a,k+1),c=(grez?ROC:PAR)[rnd()*3|0];push(g,[p,r,s],c);push(g,[p,s,w],c)}}}}}
 const torcia=(x,z,h=2.1,r=8.5,c=0xff9a48)=>{const q=quota(x,z);luci.push([x,q+h,z,new THREE.Color(c),r]);K(x,z).add(box(.12,.5,.12),0x3a2a22,[x,q+h-.35,z]);const m=new THREE.Mesh(new THREE.ConeGeometry(.12,.42,5),new THREE.MeshBasicMaterial({color:c,fog:false}));m.position.set(x,q+h+.1,z);gC.add(m)};
 const candele=(x,z,n=5)=>{const q=quota(x,z);luci.push([x,q+.6,z,new THREE.Color(0xffb35c),3.4]);for(let i=0;i<n;i++){const a=i*2.4,r=.1+i*.07,h=rr(.18,.5),X=x+Math.cos(a)*r,Z=z+Math.sin(a)*r;K(x,z).add(cyl(.045,.055,h,6),0xe9dfc6,[X,q+h/2,Z]);const m=new THREE.Mesh(new THREE.ConeGeometry(.03,.11,4),new THREE.MeshBasicMaterial({color:0xffd58a,fog:false}));m.position.set(X,q+h+.06,Z);gC.add(m)}};
 const teschio=(x,y,z,r=0)=>K(x,z).add(sph(.13,7),0xd8ceb6,[x,y+.13,z]).add(box(.13,.09,.13),0xcbbfa5,[x+Math.sin(r)*.04,y+.05,z+Math.cos(r)*.04]).add(sph(.035,4),0x17101a,[x+Math.sin(r+.4)*.12,y+.14,z+Math.cos(r+.4)*.12]).add(sph(.035,4),0x17101a,[x+Math.sin(r-.4)*.12,y+.14,z+Math.cos(r-.4)*.12]);
 // scala da cui si scende
 PES.arco(K(0,-1203),0,0,-1203.1,0);torcia(-2.7,-1201);torcia(2.7,-1201);
 for(let i=0;i<14;i++){const u=i/13,z=lerp(-1196.2,-1188.8,u);K(0,z).add(box(4.6,.3,.62),i%2?0xa89a84:0x9c8d78,[0,lerp(0,-2.6,u)-.12,z])}
 // cannoniere: feritoie sul tramonto, cannoni, barili
 {const q=-2.6;for(const a of[-1.15,-.35,.45]){const A=a-PI/2,x=Math.sin(A)*8.2,z=-1172+Math.cos(A)*8.2,g=K(x,z);const m=new THREE.Mesh(new THREE.BoxGeometry(1.3,.8,.3),new THREE.MeshBasicMaterial({color:0xff8f4a,fog:false}));m.position.set(x,q+1.5,z);m.rotation.y=A;gC.add(m);luci.push([x*.86,q+1.5,-1172+(z+1172)*.86,new THREE.Color(0xff7a3c),7.5]);
   g.add(box(1.9,.3,.6),0xb7a88f,[x,q+2.05,z],[0,A,0]).add(box(1.9,.3,.6),0xb7a88f,[x,q+.95,z],[0,A,0]);
   const cx=Math.sin(A)*5.9,cz=-1172+Math.cos(A)*5.9,h=K(cx,cz);h.add(cyl(.2,.3,2.3,10),0x3c4044,[cx,q+.95,cz],[PI/2,A,0,'YXZ']).add(cyl(.25,.25,.16,10),0x54595e,[cx+Math.sin(A)*1.1,q+.95,cz+Math.cos(A)*1.1],[PI/2,A,0,'YXZ']).add(box(.7,.35,1.5),0x6a4a32,[cx-Math.sin(A)*.3,q+.55,cz-Math.cos(A)*.3],[0,A,0]);for(const e of[-1,1])h.add(cyl(.38,.38,.12,10),0x523722,[cx+Math.cos(A)*e*.48,q+.38,cz-Math.sin(A)*e*.48],[0,A,PI/2,'YXZ']);cc(cx,cz,.8)}
  for(const[x,z]of[[5.6,-1177],[6.4,-1175.8],[5.2,-1167.2]]){K(x,z).add(cyl(.42,.42,.95,10),0x74502f,[x,q+.48,z]).add(cyl(.45,.45,.08,10),0x3a3a3c,[x,q+.25,z]).add(cyl(.45,.45,.08,10),0x3a3a3c,[x,q+.72,z]);cc(x,z,.5)}for(let k=0;k<10;k++)K(-2,-1165).add(sph(.14,7),0x33363a,[-2.6+(k%4)*.29+(k>3?.14:0),q+.13+(k>3?.22:0)+(k>7?.2:0),-1165.2]);torcia(3.4,-1179.2);torcia(4,-1164.9)}
 // granaio ipogeo: la luce scende dal pozzo del cortile
 {const x=21,z=-1160,q=-5;const m=new THREE.Mesh(new THREE.CylinderGeometry(.9,2.6,8,18,1,true),new THREE.MeshBasicMaterial({color:0xffb98a,transparent:true,opacity:.13,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,fog:false}));m.position.set(x,q+4,z);gC.add(m);const t=new THREE.Mesh(new THREE.CircleGeometry(.95,18),new THREE.MeshBasicMaterial({color:0xffd9b8,fog:false}));t.rotation.x=PI/2;t.position.set(x,q+8,z);gC.add(t);luci.push([x,q+1.5,z,new THREE.Color(0xffc094),8]);
  for(const[X,Z,r,h]of[[25,-1162.5,2.1,1.5],[17.6,-1163.6,1.6,1],[23.5,-1155.6,1.7,1.2]]){K(X,Z).add(new THREE.ConeGeometry(r,h,11),0xc79a4c,[X,q+h/2-.05,Z],[0,rnd()*3,0],[1,1,1],.08);cc(X,Z,r*.72)}
  for(let k=0;k<9;k++){const a=k*.9+.4,X=x+Math.sin(a)*5.6,Z=z+Math.cos(a)*5.6;if(via(X,Z).d>-.7||[[20,-1153],[14.5,-1163]].some(p=>Math.hypot(X-p[0],Z-p[1])<2.6))continue;K(X,Z).add(sph(.42,7),0xa88a5c,[X,q+.33,Z],[0,a,0],[1,.8,.75])}}
 // prigioni: grate sulle celle, catene
 {const q=-6,cella=(z,s)=>{const x=20+s*2.55,g=K(x,z);g.add(box(.2,2.3,2.6),0x120d12,[x+s*.1,q+1.15,z]).add(box(.35,.3,3),0x8a7a66,[x,q+2.4,z]);for(let k=0;k<9;k++)g.add(cyl(.035,.035,2.3,5),0x4a4541,[x-s*.12,q+1.15,z-1.2+k*.3]);for(const h of[.5,1.7])g.add(box(.06,.07,2.6),0x4a4541,[x-s*.12,q+h,z])};for(const z of[-1145.4,-1131.6,-1128])cella(z,1);for(const z of[-1146,-1141.6,-1137.2,-1132.8,-1128.4])cella(z,-1);
  torcia(17.75,-1143.8,1.9);torcia(22.2,-1134.6,1.9);torcia(17.75,-1130.6,1.9);candele(29,-1136.2,3);teschio(29.3,q,-1139.4,-1.2);teschio(26.4,q,-1140,.3);for(let k=0;k<7;k++)K(29.6,-1138).add(new THREE.TorusGeometry(.09,.022,4,8),0x4a4541,[29.7,q+1.9-k*.15,-1138],[0,k%2?PI/2:0,0]);
  torcia(22.6,-1113.4);torcia(16.6,-1118.4);for(let k=0;k<3;k++){const x=20.5+k*.8;K(x,-1111).add(box(.1,2,.1),0x5b4030,[x,-6,-1111.4],[.2,0,0])}}
 // galleria: nicchie con un lume; il centro e' la corsia dei demoni
 for(const[x,z,s]of NIC){candele(x+s*.9,z,4);teschio(x+s*.5,Y,z+1,-s*1.5)}torcia(2.7,-1105.3);torcia(-2.7,-1105.3);
 // cripta di Kàlena: la tomba della figlia prediletta, cupole in asse, acquasantiera
 {const z=-1020;for(let k=0;k<6;k++){const a=(k+.5)/6*2*PI,x=Math.sin(a)*6.6,Z=z+Math.cos(a)*6.6,g=K(x,Z);g.add(cyl(.4,.44,3.6,9),0xc4b59b,[x,Y+1.9,Z]).add(box(1.2,.28,1.2),0xb3a48a,[x,Y+.14,Z]).add(cyl(.72,.42,.6,8),0xd2c4aa,[x,Y+3.9,Z]).add(box(1.3,.25,1.3),0xc4b59b,[x,Y+4.3,Z]);cc(x,Z,.62)}
  const g=K(0,z);g.add(box(3.2,.3,4.6),0xb3a48a,[0,Y+.15,z]).add(box(1.8,1,3),0xe0d6c2,[0,Y+.8,z]).add(box(2.1,.18,3.3),0xeee6d5,[.35,Y+1.4,z+.15],[0,.12,.06]).add(box(.8,.12,.5),0x7a1a28,[0,Y+1.53,z+1.05],[0,.12,.06]).add(box(.34,.03,.24),0xe0a83a,[0,Y+1.6,z+1.05],[0,.12,.06]);for(let k=0;k<4;k++)g.add(box(.05,.55,.5),0xc4a45a,[.92,Y+.8,z-1.1+k*.73]).add(box(.05,.55,.5),0xc4a45a,[-.92,Y+.8,z-1.1+k*.73]);cc(0,z-.8,1.5);cc(0,z+.8,1.5);
  for(const[x,Z]of[[-2.1,z-1.9],[2.1,z-1.9],[-2.1,z+1.9],[2.1,z+1.9]])candele(x,Z,6);for(const a of[.95,2.1,-.95,-2.1])torcia(Math.sin(a)*9.7,z+Math.cos(a)*9.7,2.2,9);
  const ax=6.4,az=-1013.6;K(ax,az).add(cyl(.2,.3,.85,8),0xc9bca4,[ax,Y+.42,az]).add(cyl(.55,.28,.32,10),0xdcd0b8,[ax,Y+1,az]).add(cyl(.46,.46,.04,10),0x2f7f9a,[ax,Y+1.15,az]);cc(ax,az,.55);luci.push([ax,Y+1.5,az,new THREE.Color(0x4fb0d8),4.5]);PES.arco(K(0,-1010),0,Y,-1010.1,PI)}
 // focara delle cannoniere
 {const f={x:2.7,z:-1176.6,y:-2.6,yaw:0,n:'Segrete del castello'};focare.push(f);luci.push([f.x,f.y+1,f.z,new THREE.Color(0xff8a3c),5]);const g=K(f.x,f.z);for(let i=0;i<16;i++){const a=i*.79,r=.5-(i>>3)*.16;g.add(cyl(.06,.09,1.1,5),0x4a332a,[f.x+Math.cos(a)*r,f.y+.38+(i>>3)*.3,f.z+Math.sin(a)*r],[Math.sin(a)*.55,0,Math.cos(a)*.55])}for(let i=0;i<9;i++){const a=i*.7;g.add(ico(.24),ROCK,[f.x+Math.cos(a)*.95,f.y+.1,f.z+Math.sin(a)*.95])}cc(f.x,f.z,.75);f.fl=[];for(let i=0;i<3;i++){const m=new THREE.Mesh(new THREE.ConeGeometry(.4-i*.1,1.5-i*.3,6),new THREE.MeshBasicMaterial({color:[0xd1431f,0xf08a33,0xffe0a0][i],transparent:true,opacity:.85,fog:false}));m.position.set(f.x,f.y+1-i*.08,f.z);gC.add(m);f.fl.push(m)}}
 // luce dipinta: ogni vertice prende colore dalle torce vicine
 for(const k in celle){const g=celle[k],p=g.p,c=g.c;for(let i=0;i<p.length;i+=3){let r=.5,v=.5,b=.56;for(const[x,y,z,h,R]of luci){const d=Math.hypot(p[i]-x,p[i+1]-y,p[i+2]-z)/R;if(d<1){const f=(1-d)**2*1.9;r+=h.r*f;v+=(h.g*.75+.2)*f;b+=(h.b*.8+.12)*f}}c[i]*=Math.min(r,1.4);c[i+1]*=Math.min(v,1.4);c[i+2]*=Math.min(b,1.4)}const m=g.mesh(mat);m.castShadow=false;gC.add(m)}
 {const p=[];for(const l of luci)p.push(l[0],l[1]+.1,l[2]);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));gC.add(new THREE.Points(g,new THREE.PointsMaterial({size:1.7,map:lumM[0].map,color:0xa8602a,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false})))}
 const leggi=[[2.4,-1200.6,'Leggi sul muro','Granaio, cannoniere, prigione: la rocca teneva tutto qui sotto. Più giù, solo i monaci sapevano la strada.'],[21,-1163.4,'Guarda in alto','Il pozzo del cortile, visto dal fondo. Da qui passava il grano.'],
  [2.6,-1102,'Leggi l\'incisione','«Quando trema la terra, lascia la strada ai cavalli e cerca il muro.»'],[0,-1023.3,'Guarda la tomba','Qui il Barbarossa lasciò la figlia prediletta. Sul cuscino resta un\'impronta d\'oro: il vitello se l\'è portato lei.'],[5.4,-1014.4,'Ascolta l\'acquasantiera','La risacca è vicinissima. Il mare è appena dietro la pietra.']].map(([x,z,t,m])=>({x,z,t,m}));
 return{quota,dentro,ostacolo,via,leggi,Y,su:[0,-1201.6],giu:[0,-1011.6],gal:[-1101.5,-1031]}})();
focare.push(focSagrato,PES.recinto);
