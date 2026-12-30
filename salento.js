// Salento: Otranto con la cattedrale del mosaico, la costa, e Leuca, dove finisce la terra. Zona a parte, z sopra 400
// Ordine e distanze sono del gioco; le fonti dei luoghi sono nel README
const gD=new THREE.Group();scene.add(gD);
const SAL=(()=>{
 const F4=()=>gates.fog4,AY=9.6;
 const N=[[0,1000,0,4.5],[0,1014,0,3],[3,1028,.6,3.2],[0,1046,1.2,9],[0,1058,1.2,2.6],[0,1066,1.2,2],[0,1095,1.2,2],[0,1106,1.2,2.4],[8,1120,2.2,3.5],[-2,1138,3.4,6],[9,1156,5,3],[2,1172,6.4,5.6],[0,1186,8.4,2.8],[0,1196,AY,3.2,F4],[0,1213,AY,14.2]];
 const T=[[0,1,2.6],[1,2,2.6],[2,3,2.8],[3,4,2.4],[4,5,2.2],[5,6,7.4],[6,7,2.2],[7,8,2.4],[8,9,2.6],[9,10,2.5],[10,11,2.6],[11,12,2.5],[12,13,2.8,'',F4],[13,14,2.8,'',F4]];
 const{via,dentro}=rete(N,T),Q=1.2;
 const tab=(t,z)=>{if(z<=t[0][0])return t[0][1];for(let i=1;i<t.length;i++)if(z<=t[i][0])return lerp(t[i-1][1],t[i][1],(z-t[i-1][0])/(t[i][0]-t[i-1][0]));return t[t.length-1][1]};
 const XL=[[980,-27],[1060,-25],[1108,-11],[1138,-13],[1160,-9],[1195,-25],[1260,-24]],XR=[[980,70],[1150,60],[1195,31],[1260,29]];
 const terra=(x,z)=>{const v=via(x,z),e=Math.min(x-tab(XL,z),tab(XR,z)-x,1250-z),r=clamp((v.d-1.6)/6,0,1),h=v.q-(v.d<1.6?.3:.05)+r*((Math.sin(x*.33+z*.19)+Math.sin(z*.41-x*.15))*.35+.2);return lerp(-10,h,clamp(e/2.6+.35,0,1))};
 const quota=(x,z)=>{const v=via(x,z);return v.d<0?v.q:Math.max(terra(x,z),-6)};
 const nave=(x,z)=>z>1057&&z<1104.5&&Math.abs(x)<8.2;
 const ING=[],ing=(x,z,w,d,r,y1)=>ING.push({x,z,w:w/2+.2,d:d/2+.2,c:Math.cos(r),s:Math.sin(r),y1,R:Math.hypot(w,d)/2+.3});
 const ostacolo=(x,y,z)=>{if(terra(x,z)+.2>y)return true;
  if(z>1056.2&&z<1105.4&&Math.abs(x)<10){if((z<1058||z>1103.6)&&(Math.abs(x)>1.9||y>Q+4.2))return true;if(Math.abs(x)>7.5||y>Q+8.4)return true}
  for(const o of ING){const px=x-o.x,pz=z-o.z;if(y>o.y1||Math.abs(px)>o.R||Math.abs(pz)>o.R)continue;if(Math.abs(px*o.c-pz*o.s)<o.w&&Math.abs(px*o.s+pz*o.c)<o.d)return true}return false};
 const mat=new THREE.MeshLambertMaterial({vertexColors:true}),celle={},K=(x,z)=>{const k=Math.floor(z/40);return celle[k]||(celle[k]=new Geo())},C=new THREE.Color();
 const tri=(g,p,h)=>{C.setHex(h);const f=rr(.9,1.06);for(const q of p){g.p.push(...q);g.c.push(C.r*f,C.g*f,C.b*f)}};
 // terreno a maglia larga, sentiero a maglia fine, muretto a secco sul bordo
 {const S=2,nx=64,nz=142,F=[];for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=-42+i*S,z=976+j*S;F.push([x,terra(x,z),z])}
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=F[j*(nx+1)+i],b=F[j*(nx+1)+i+1],c=F[(j+1)*(nx+1)+i],d=F[(j+1)*(nx+1)+i+1];if(Math.max(a[1],b[1],c[1],d[1])<-9.5)continue;
   for(const t of(i+j)%2?[[a,c,b],[b,c,d]]:[[a,c,d],[a,d,b]]){const y=t.map(p=>p[1]),rip=Math.max(...y)-Math.min(...y)>1.7;tri(K(a[0],a[2]),t,rip?[0xcdbb9c,0xbfa988,0xd8c8aa][rnd()*3|0]:[0x96573a,0x9d5f3f,0x9f6a42,0x8e5237][rnd()*4|0])}}
  const ST=1,mx=26,mz=236,G2=[];for(let j=0;j<=mz;j++)for(let i=0;i<=mx+8;i++){const x=-17+i*ST,z=993+j*ST;G2.push({x,z,...via(x,z)})}const W=mx+9;
  for(let j=0;j<mz;j++)for(let i=0;i<W-1;i++){const q=[G2[j*W+i],G2[j*W+i+1],G2[(j+1)*W+i],G2[(j+1)*W+i+1]];if(q.every(p=>p.d>.9))continue;const g=K(q[0].x,q[0].z);
   for(const t of(i+j)%2?[[0,2,1],[1,2,3]]:[[0,2,3],[0,3,1]]){const v=t.map(n=>q[n]);if(v.some(p=>p.d<.4))tri(g,v.map(p=>[p.x,p.q-(p.d>0?.12:.02),p.z]),[0xe2d4ba,0xd3c3a6,0xc9b897,0xddcfb4][rnd()*4|0]);
    const e=[];for(let k=0;k<3;k++){const a=v[k],b=v[(k+1)%3];if(a.d<0!=b.d<0){const u=a.d/(a.d-b.d);e.push([lerp(a.x,b.x,u),lerp(a.z,b.z,u),lerp(a.q,b.q,u)])}}
    if(e.length==2&&!nave(e[0][0],e[0][1])){const[a,b]=e,L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.12)continue;const X=(a[0]+b[0])/2,Z=(a[1]+b[1])/2,r=-Math.atan2(b[1]-a[1],b[0]-a[0]);if(Math.abs(X)<1.8&&(Math.abs(Z-1105)<1.4||Math.abs(Z-1057)<1.4))continue;for(let h=0;h<2;h++)g.add(box(L+.12,.34,.42),[0xd9cbb0,0xc6b698,0xb5a487][rnd()*3|0],[X,(a[2]+b[2])/2+.1+h*.32,Z],[rr(-.08,.08),r+rr(-.1,.1),0])}}}}
 // case di Otranto, bianche e a tetto piano
 const casa=(x,z,w,d,h,r)=>{const y=terra(x,z)-.6,g=K(x,z),s=Math.sin(r),c=Math.cos(r),at=(a,b,f=d/2)=>[x+c*a+s*f,y+b,z-s*a+c*f];g.add(box(w,h,d),[0xf4ecdd,0xeadfca,0xf0e2c8][rnd()*3|0],[x,y+h/2,z],[0,r,0],[1,1,1],.02).add(box(w+.3,.25,d+.3),0xd8c8a8,[x,y+h,z],[0,r,0]);
  g.add(box(1,2.1,.16),[0x2f6f8f,0x3f7a5a,0x7a3a2a][rnd()*3|0],at(-w*.2,1.65),[0,r,0]).add(box(1.4,.2,.3),0xcbb58e,at(-w*.2,2.8),[0,r,0]).add(box(.8,1.1,.14),0x33414a,at(w*.24,h-1.5),[0,r,0]).add(box(1.1,.14,.4),0xcbb58e,at(w*.24,h-2.15),[0,r,0]);ing(x,z,w,d,r,y+h+.4)};
 for(const s of[-1,1])for(const[z,w,h]of[[999,6,5.5],[1018,6,6.2],[1025,6,4.8],[1032,5.6,6.6],[1040,5,5.4],[1047,6,6],[1054,5.4,5]]){let x=s*4;for(let k=0;k<30;k++){if([[-2.6,-w/2],[2.6,-w/2],[-2.6,w/2],[2.6,w/2],[s*-2.6,0]].every(([a,b])=>via(x+a,z+b).d>.5))break;x+=s*.5}casa(x,z,w,5.2,h,-s*PI/2);if(z<1036)casa(x+s*8,z+3,6,6,h+rr(.5,2),-s*PI/2)}
 // porta della citta': due torri e l'arco
 for(const s of[-1,1]){K(0,1010).add(cyl(2.3,2.7,8,14),0xd9c6a0,[s*5.4,3.4,1010],[0,0,0],[1,1,1],.05).add(cyl(2.6,2.4,.7,14),0xc9b48a,[s*5.4,7.5,1010]);for(let i=0;i<8;i++){const a=i*PI/4;K(0,1010).add(box(.7,.8,.5),0xd9c6a0,[s*5.4+Math.sin(a)*2.2,8.2,1010+Math.cos(a)*2.2],[0,a,0])}ing(s*5.4,1010,4.6,4.6,0,8)}
 K(0,1010).add(box(6.4,1.8,1.8),0xcfbb92,[0,5.9,1010]);for(let i=0;i<9;i++){const a=PI*i/8;K(0,1010).add(box(.8,.8,2),i%2?0xe3d3b0:0xc9b48a,[Math.cos(a)*2.9,2.7+Math.sin(a)*2.5,1010],[0,0,a])}
 PES.arco(K(0,995),0,0,995.2,0);
 // cattedrale: facciata col rosone, navata, colonne, soffitto a cassettoni
 {const g=K(0,1057),W=0xe8d6b2,D=0xcdb587,z=1057;for(const s of[-1,1])g.add(box(7.4,11,1.4),W,[s*5.6,Q+5.5,z],[0,0,0],[1,1,1],.03).add(cyl(.28,.32,4,9),D,[s*2.15,Q+2,z-.9]).add(box(.8,.5,.8),D,[s*2.15,Q+4.1,z-.9]);g.add(box(4,6.6,1.4),W,[0,Q+7.7,z]).add(box(5.4,.6,1.6),D,[0,Q+4.5,z-.5]);
  const t=new THREE.Shape();t.moveTo(-9.4,0);t.lineTo(9.4,0);t.lineTo(0,4.2);g.add(new THREE.ExtrudeGeometry(t,{depth:1.4,bevelEnabled:false}),W,[0,Q+11,z-.7]);
  g.add(cyl(2.1,2.1,.2,24),0x2b1d2b,[0,Q+8.4,z-.72],[PI/2,0,0]);for(const r of[2.15,.5])g.add(new THREE.TorusGeometry(r,.16,5,24),0xf6e9cc,[0,Q+8.4,z-.86]);for(let i=0;i<16;i++){const a=i*PI/8;g.add(box(.1,1.6,.14),0xf6e9cc,[Math.sin(a)*1.3,Q+8.4+Math.cos(a)*1.3,z-.86],[0,0,-a])}
  for(let k=0;k<6;k++){const Z=1061+k*7.7,h=K(0,Z);for(const s of[-1,1]){h.add(box(.8,9,7.8),0xe0cfac,[s*8.2,Q+4.5,Z],[0,0,0],[1,1,1],.03);const m=new THREE.Mesh(new THREE.BoxGeometry(.2,2.4,1),new THREE.MeshBasicMaterial({color:0xff9a55,fog:false}));m.position.set(s*7.78,Q+6.2,Z);gD.add(m);h.add(box(.3,.3,1.6),D,[s*7.75,Q+4.85,Z])}h.add(box(16,.4,7.8),0x5a3a24,[0,Q+9,Z]);for(let i=-3;i<=3;i++)h.add(box(.25,.3,7.8),0xb08038,[i*2.2,Q+8.75,Z]);h.add(box(16,.35,.3),0xb08038,[0,Q+8.75,Z+3.8])}
  for(let k=0;k<6;k++)for(const s of[-1,1]){const Z=1066+k*6,x=s*4.9,h=K(x,Z);h.add(cyl(.36,.4,5,12),[0x9a8f8a,0xb59a86,0x8a9490][k%3],[x,Q+2.7,Z]).add(box(1.1,.3,1.1),D,[x,Q+.15,Z]).add(cyl(.62,.38,.6,8),0xe9dcbc,[x,Q+5.4,Z]).add(box(1.2,3.1,.8),0xe0cfac,[x,Q+7.2,Z]);cc(x,Z,.55);if(k<5)h.add(new THREE.TorusGeometry(2.4,.3,5,12,PI),0xe9dcbc,[x,Q+5.9,Z+3],[0,PI/2,0])}
  const h=K(0,1104);for(const s of[-1,1])h.add(box(7,9,1.2),0xe0cfac,[s*5.6,Q+4.5,1104.4]);h.add(box(4.4,4.6,1.2),0xe0cfac,[0,Q+6.7,1104.4]).add(box(4.6,.4,1.4),D,[0,Q+4.4,1104.4]);h.add(box(3,1,1.3),0xf0e4c6,[4.6,Q+.5,1099],[0,-.35,0]);cc(4.6,1099,1.3)}
 // il mosaico: albero della vita su due elefanti, bestie tra i rami, il re sul caprone
 {const w=128,H=376,c=document.createElement('canvas');c.width=w;c.height=H;const g=c.getContext('2d'),R='#8f2f1f',O='#c98a34',B='#2c2a30',V='#5f7350',G3='#8d8a84';g.fillStyle='#e6d9ba';g.fillRect(0,0,w,H);
  g.strokeStyle=R;g.lineWidth=3;g.strokeRect(3,3,w-6,H-6);g.strokeStyle=B;g.lineWidth=1.5;g.strokeRect(7,7,w-14,H-14);
  g.strokeStyle='#6b4a2c';g.lineWidth=7;g.beginPath();g.moveTo(64,H-46);g.quadraticCurveTo(60,190,64,26);g.stroke();
  const ell=(x,y,a,b,f,r=0)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,r,0,7);g.fill()},ln=(p,s,l)=>{g.strokeStyle=s;g.lineWidth=l;g.lineCap='round';g.beginPath();g.moveTo(...p[0]);for(const q of p.slice(1))g.lineTo(...q);g.stroke()};
  for(const s of[-1,1]){const x=64+s*17,y=H-30;ell(x,y,14,9,G3);ell(x+s*14,y-6,7,7,G3);ell(x+s*11,y-6,3,5,'#6d6a66');ln([[x+s*20,y-4],[x+s*23,y+4],[x+s*20,y+11]],G3,3.5);for(const l of[-9,-3,4,10])ln([[x+l,y+5],[x+l,y+15]],G3,4);ln([[x+s*18,y-1],[x+s*22,y-3]],'#fff6dc',2)}
  const bestia=(x,y,s,f,k)=>{ell(x,y,9,4.5,f);ell(x+s*9,y-5,3.8,3.5,f);for(const l of[-6,-2,3,6])ln([[x+l,y+3],[x+l+(l%2),y+10]],f,1.8);ln([[x-s*8,y-1],[x-s*13,y-6]],f,1.6);if(k==0)ln([[x+s*9,y-8],[x+s*7,y-14],[x+s*12,y-13]],f,1.3);if(k==1)ell(x+s*8,y-5,6,5.5,O);if(k==2)ln([[x-2,y-3],[x-s*6,y-12],[x+s*2,y-6]],R,2.4);if(k==3){ln([[x,y-3],[x,y-12]],R,4);ell(x,y-15,3,3,'#e8b98c');ln([[x-3,y-18],[x-3,y-21],[x,y-19],[x+3,y-21],[x+3,y-18]],O,1.4)}ell(x+s*10,y-6,.9,.9,'#fff')};
  let n=0;for(let y=H-78;y>50;y-=37)for(const s of[-1,1]){ln([[64,y+14],[64+s*16,y+6],[64+s*40,y+11],[64+s*52,y+1]],'#6b4a2c',2.6);for(let i=0;i<5;i++)ell(64+s*(16+i*8),y+4+(i%2)*9,3,1.8,V,s*.6);bestia(64+s*33,y-6,n%3?s:-s,[R,B,O,'#4a5a78',G3][n%5],n==5?3:n%3);n++}
  for(let i=0;i<5;i++){const x=20+i*22;g.strokeStyle=O;g.lineWidth=2;g.beginPath();g.arc(x,24,9,0,7);g.stroke();ell(x,26,3.2,4.5,[R,V,B][i%3]);ell(x,19.5,2.2,2.2,'#e8b98c')}
  const d=g.getImageData(0,0,w,H).data,U=7,m=document.createElement('canvas');m.width=w*U;m.height=H*U;const k=m.getContext('2d');k.fillStyle='#6f6350';k.fillRect(0,0,m.width,m.height);for(let y=0;y<H;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4,f=.86+rnd()*.24;k.fillStyle=`rgb(${d[i]*f|0},${d[i+1]*f|0},${d[i+2]*f|0})`;k.fillRect(x*U+rnd(),y*U+rnd(),U-1.4,U-1.4)}
  const t=new THREE.CanvasTexture(m);t.anisotropy=8;const q=new THREE.Mesh(new THREE.PlaneGeometry(15.4,45.2),new THREE.MeshLambertMaterial({map:t,emissive:0x705c44,emissiveMap:t}));q.rotation.set(-PI/2,0,PI);q.position.set(0,Q+.03,1080.8);q.receiveShadow=true;gD.add(q)}
 const fiamme=[],candele=(x,z,n=6)=>{const q=quota(x,z);for(let i=0;i<n;i++){const a=i*2.4,r=.1+i*.07,h=rr(.3,.8),X=x+Math.cos(a)*r,Z=z+Math.sin(a)*r;K(x,z).add(cyl(.045,.055,h,6),0xe9dfc6,[X,q+h/2,Z]);const m=new THREE.Mesh(new THREE.ConeGeometry(.035,.13,4),new THREE.MeshBasicMaterial({color:0xffd58a,fog:false}));m.position.set(X,q+h+.07,Z);gD.add(m)}fiamme.push(x,q+.8,z)};
 for(let k=0;k<5;k++)for(const s of[-1,1])candele(s*6.7,1069+k*6,5);candele(3,1100,7);candele(-4.4,1100,7);
 {const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(fiamme,3));gD.add(new THREE.Points(g,new THREE.PointsMaterial({size:3,map:lumM[0].map,color:0x9a5a28,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false})))}
 // costa: pajare, agavi, torre di guardia
 const pajara=(x,z,r)=>{const y=terra(x,z)-.4,g=K(x,z);for(let i=0;i<7;i++)g.add(cyl(r*(1-i*.1)-.1,r*(1-i*.1),.62,14),[0xcbbb9b,0xb9a784,0xd6c7a9][i%3],[x,y+.3+i*.58,z],[0,rnd()*3,0],[1,1,1],.12);const a=Math.atan2(0-x,1140-z);g.add(box(1,1.8,.4),0x2a1b1c,[x+Math.sin(a)*(r-.1),y+1.2,z+Math.cos(a)*(r-.1)],[0,a,0]);ing(x,z,r*1.7,r*1.7,0,y+4)};
 pajara(17,1132,3.4);pajara(23,1150,3);pajara(16,1108,2.8);pajara(34,1128,3.6);pajara(-9.6,1127,2.2);
 for(let i=0;i<70;i++){const z=rr(1108,1192),x=rr(-10,40);if(via(x,z).d<1.4||terra(x,z)<v0(x,z))continue;const y=terra(x,z),g=K(x,z),s=rr(.5,1.1);if(i%3)for(let k=0;k<7;k++)g.add(new THREE.ConeGeometry(.1*s,1.3*s,4),0x6f8a78,[x+Math.cos(k*.9)*.3*s,y+.45*s,z+Math.sin(k*.9)*.3*s],[Math.sin(k*.9)*.8,0,-Math.cos(k*.9)*.8]);else g.add(ico(s*.8),0xc9b795,[x,y+.2,z],[rnd(),rnd(),0],[1.2,.7,1])}
 function v0(x,z){return via(x,z).q-1.5}
 {const x=26,z=1172,y=terra(x,z)-.5;K(x,z).add(cyl(3,3.8,9,12),0xc9b48a,[x,y+4.5,z],[0,0,0],[1,1,1],.07).add(cyl(3.5,3,.8,12),0xb9a37a,[x,y+9.2,z]);ing(x,z,7,7,0,y+9)}
 // scogli nel mare
 for(const[x,z,s]of[[-34,1120,3],[-40,1150,4],[-31,1172,2.4],[-46,1200,5],[-20,1266,3.4],[16,1272,4.4],[40,1262,3]])for(let k=0;k<4;k++)K(x,z).add(ico(s*rr(.5,1)),0xbfa988,[x+rr(-s,s),-6.5+rr(0,s*.7),z+rr(-s,s)],[rnd(),rnd(),rnd()],[1,1.3,1],.1);
 // Leuca: faro ottagonale, santuario, colonna
 const faro=new THREE.Group();{const x=0,z=1238,g=K(x,z),y=AY-.4;g.add(cyl(4.4,4.8,2.2,8),0xe9dfca,[x,y+1.1,z]).add(cyl(1.9,2.7,21,8),0xf6f0e4,[x,y+12.4,z],[0,0,0],[1,1,1],.02).add(cyl(2.9,2.3,.8,8),0xd8cbb0,[x,y+23,z]).add(cyl(1.4,1.4,2.2,8),0x3a4a52,[x,y+24.4,z]).add(new THREE.ConeGeometry(1.9,1.5,8),0x8a3b22,[x,y+26.2,z]);for(let k=0;k<4;k++)g.add(box(.7,1.2,.3),0x33414a,[x,y+5+k*4.4,z-2.5+k*.16]);ing(x,z,9,9,0,y+3);
  const L=new THREE.Mesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshBasicMaterial({color:0xfff0b8,fog:false}));faro.add(L);for(const s of[0,PI]){const m=new THREE.Mesh(new THREE.ConeGeometry(5,70,14,1,true).translate(0,-35,0).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:0xffd890,transparent:true,opacity:.09,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,fog:false}));m.rotation.y=s;faro.add(m)}faro.position.set(x,y+24.4,z);gD.add(faro);
  const h=K(20,1213),X=20.5,Z=1213;h.add(box(8,8,17),0xf1e6cd,[X,AY+3.6,Z],[0,0,0],[1,1,1],.02).add(box(8.6,.6,17.6),0xd8c8a4,[X,AY+7.8,Z]).add(box(.5,3.6,2.2),0x5a3a24,[X-4,AY+1.5,Z]).add(box(.7,.5,3.4),0xd8c8a4,[X-4.1,AY+3.6,Z]).add(new THREE.ConeGeometry(2.6,2.4,4),0xe5d7b6,[X-2.5,AY+9.2,Z],[0,PI/4,0]);for(const e of[-5.6,5.6])h.add(box(.4,1.8,1.1),0x33414a,[X-4,AY+4.4,Z+e]);ing(X,Z,8,17,0,AY+8);
  const cx=-17.6,cz=1210,q=K(cx,cz);q.add(box(3,.5,3),0xd8c8a4,[cx,AY,cz]).add(box(1.8,1.4,1.8),0xe9dcbc,[cx,AY+.9,cz]).add(cyl(.42,.5,7,12),0xeee2c6,[cx,AY+5,cz]).add(cyl(.8,.45,.7,8),0xd8c8a4,[cx,AY+8.8,cz]).add(cyl(.2,.42,1.6,8),0xf4ecd8,[cx,AY+9.9,cz]).add(sph(.2,7),0xf4ecd8,[cx,AY+10.8,cz])}
 // focare
 const fuoco=(x,z,yaw,n)=>{const f={x,z,y:quota(x,z),yaw,n},g=K(x,z);focare.push(f);for(let i=0;i<16;i++){const a=i*.79,r=.5-(i>>3)*.16;g.add(cyl(.06,.09,1.1,5),0x4a332a,[x+Math.cos(a)*r,f.y+.38+(i>>3)*.3,z+Math.sin(a)*r],[Math.sin(a)*.55,0,Math.cos(a)*.55])}for(let i=0;i<9;i++){const a=i*.7;g.add(ico(.24),ROCK,[x+Math.cos(a)*.95,f.y+.1,z+Math.sin(a)*.95])}cc(x,z,.75);f.fl=[];for(let i=0;i<3;i++){const m=new THREE.Mesh(new THREE.ConeGeometry(.4-i*.1,1.5-i*.3,6),new THREE.MeshBasicMaterial({color:[0xd1431f,0xf08a33,0xffe0a0][i],transparent:true,opacity:.85,fog:false}));m.position.set(x,f.y+1-i*.08,z);gD.add(m);f.fl.push(m)}};
 fuoco(2.6,1002,0,'Porta di Otranto');fuoco(-.6,1174,0,'Finibus Terrae');
 for(const k in celle)gD.add(celle[k].mesh(mat));
 {const m=new THREE.Mesh(sea.geometry,sea.material);m.rotation.x=-PI/2;m.position.set(0,-6.4,1180);gD.add(m)}
 {const m=new THREE.Mesh(new THREE.PlaneGeometry(6.4,5),fogs[0].material.clone());m.material.uniforms.t=skyU.t;m.position.set(0,AY+1.7,1194.4);gD.add(m);fogs.push(m)}
 // la strada che parte dalla scogliera, dove cade la Tarantata
 {const g=new Geo();PES.arco(g,0,0,267.2,PI);scene.add(g.mesh(SM))}
 return{quota,dentro,ostacolo,via,nave,faro,arena:[0,1213,AY]}})();
