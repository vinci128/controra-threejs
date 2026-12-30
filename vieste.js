// Vieste: dal porto si sale al borgo sullo sperone, si passa la cattedrale e il castello, si scende alla spiaggia del Pizzomunno.
// Zona a parte, z sopra 1600; ordine e distanze sono del gioco, le fonti dei luoghi sono nel README
const gE=new THREE.Group();scene.add(gE);
const VIE=(()=>{
 const F5=()=>gates.fog5;
 const N=[[0,2000,1.4,5.2],[1,2022,1.4,6],[-4,2038,3,2.8],[4,2054,7,2.8],[-6,2070,10.4,3],[1,2088,13,8.6],[12,2104,14.6,2.8],[8,2122,16,3],[-4,2138,17,7.4],[-11,2156,12.4,2.8],[0,2172,6.4,2.9],[-5,2188,2.2,5],[0,2206,1.5,5],[0,2219,1.3,3.4,F5],[0,2236,1.2,14.6],[23,2089,13,4.6]];
 const T=[[0,1,4.4],[1,2,2.8],[2,3,2.3],[3,4,2.3],[4,5,2.5],[5,6,2.5],[6,7,2.3],[7,8,2.5],[8,9,2.4],[9,10,2.3],[10,11,2.6],[11,12,3.6],[12,13,3,'',F5],[13,14,3.2,'',F5],[5,15,2.6]];
 const{seg,via,dentro}=rete(N,T);
 const tab=(t,z)=>{if(z<=t[0][0])return t[0][1];for(let i=1;i<t.length;i++)if(z<=t[i][0])return lerp(t[i-1][1],t[i][1],(z-t[i-1][0])/(t[i][0]-t[i-1][0]));return t[t.length-1][1]};
 const XL=[[1980,-24],[2030,-26],[2090,-30],[2150,-30],[2176,-60],[2300,-70]],XR=[[1980,13],[2020,17],[2060,27],[2090,31],[2140,31],[2166,20],[2190,19],[2300,21]],sm=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
 const terra=(x,z)=>{const v=via(x,z),e=Math.min(x-tab(XL,z),tab(XR,z)-x,2292-z,z-1984),r=clamp((v.d-1.4)/5,0,1);let h=v.q-(v.d<1.4?.3:.05)+r*((Math.sin(x*.33+z*.19)+Math.sin(z*.41-x*.15))*.3+.1);
  if(z>2166)h=lerp(h,Math.max(h,17+Math.sin(z*.2)*2),sm((-20-x)/7)*sm((z-2166)/10)); // la falesia bianca dietro la spiaggia
  return lerp(-6,h,clamp(e/(h>6?2.6:9)+.35,0,1))};
 const quota=(x,z)=>{const v=via(x,z);return v.d<0?v.q:Math.max(terra(x,z),-.4)};
 const ING=[],ing=(x,z,w,d,r,y1)=>ING.push({x,z,w:w/2+.2,d:d/2+.2,c:Math.cos(r),s:Math.sin(r),y1,R:Math.hypot(w,d)/2+.3});
 const ostacolo=(x,y,z)=>{if(terra(x,z)+.2>y)return true;for(const o of ING){const px=x-o.x,pz=z-o.z;if(y>o.y1||Math.abs(px)>o.R||Math.abs(pz)>o.R)continue;if(Math.abs(px*o.c-pz*o.s)<o.w&&Math.abs(px*o.s+pz*o.c)<o.d)return true}return false};
 const mat=new THREE.MeshLambertMaterial({vertexColors:true}),calce=new THREE.MeshLambertMaterial({vertexColors:true,color:0xd2cdc8}),celle={},bianche={},K=(x,z)=>{const k=Math.floor(z/40);return celle[k]||(celle[k]=new Geo())},KC=(x,z)=>{const k=Math.floor(z/40);return bianche[k]||(bianche[k]=new Geo())},C=new THREE.Color();
 const tri=(g,p,h)=>{C.setHex(h);const f=rr(.93,1.05);for(const q of p){g.p.push(...q);g.c.push(C.r*f,C.g*f,C.b*f)}};
 // terreno, lastricato fino al castello e sabbia dalla spiaggia in poi
 {const D=2,nx=66,nz=160,F=[];for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=-88+i*D,z=1978+j*D;F.push([x,terra(x,z),z])}
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=F[j*(nx+1)+i],b=F[j*(nx+1)+i+1],c=F[(j+1)*(nx+1)+i],d=F[(j+1)*(nx+1)+i+1];if(Math.max(a[1],b[1],c[1],d[1])<-2.6)continue;
   for(const t of(i+j)%2?[[a,c,b],[b,c,d]]:[[a,c,d],[a,d,b]]){const y=t.map(p=>p[1]),m=Math.max(...y),rip=m-Math.min(...y)>1.6;tri(K(a[0],a[2]),t,rip?[0xe6dcc6,0xd4c8ac,0xf0e8d6][rnd()*3|0]:m<4?[0xb28e62,0xaa8659,0xba976c][rnd()*3|0]:[0x94825c,0x82774c,0xa08c66][rnd()*3|0])}}
  const mx=54,mz=258,G2=[];for(let j=0;j<=mz;j++)for(let i=0;i<=mx;i++){const x=-23+i,z=1993+j;G2.push({x,z,...via(x,z)})}const W=mx+1;
  for(let j=0;j<mz;j++)for(let i=0;i<mx;i++){const q=[G2[j*W+i],G2[j*W+i+1],G2[(j+1)*W+i],G2[(j+1)*W+i+1]];if(q.every(p=>p.d>.9))continue;const g=K(q[0].x,q[0].z),sab=q[0].z>2181;
   for(const t of(i+j)%2?[[0,2,1],[1,2,3]]:[[0,2,3],[0,3,1]]){const v=t.map(n=>q[n]);if(v.some(p=>p.d<.4))tri(g,v.map(p=>[p.x,p.q-(p.d>0?.12:.02),p.z]),sab?[0xc2a27a,0xba9a72,0xc9aa83,0xb4936a][rnd()*4|0]:[0xd8cfbe,0xcbbfaa,0xbfb29b,0xd1c6b3][rnd()*4|0]);
    const e=[];for(let k=0;k<3;k++){const a=v[k],b=v[(k+1)%3];if(a.d<0!=b.d<0){const u=a.d/(a.d-b.d);e.push([lerp(a.x,b.x,u),lerp(a.z,b.z,u),lerp(a.q,b.q,u)])}}
    if(e.length==2){const[a,b]=e,L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.12)continue;const X=(a[0]+b[0])/2,Z=(a[1]+b[1])/2,r=-Math.atan2(b[1]-a[1],b[0]-a[0]),Y=(a[2]+b[2])/2;if(sab){if(rnd()<.62)g.add(ico(rr(.25,.6)),[0xeee6d4,0xd9cdb2,0xc9bb9c][rnd()*3|0],[X,Y+.06,Z],[rnd()*3,rnd()*3,0],[1.2,.8,1])}else g.add(box(L+.14,.95,.4),0xf2ebdd,[X,Y+.3,Z],[0,r,0],[1,1,1],.03)}}}}
 // gradini dove si sale
 for(const s of seg){const dy=s.B[2]-s.A[2],l=s.s1-s.s0;if(Math.abs(dy)<1.4||s.A[1]>2175)continue;const n=Math.round(Math.abs(dy)/.2),r=Math.atan2(s.ux,s.uz);for(let i=0;i<n;i++){const u=s.s0+(i+.5)*l/n,x=s.A[0]+s.ux*u,z=s.A[1]+s.uz*u;K(x,z).add(box(s.w*2-.1,.5,l/n+.05),[0xe8e0d0,0xd8cdb8,0xcdbfa6][i%3],[x,lerp(s.A[2],s.B[2],(i+.5)/n)-.24,z],[0,r,0],[1,1,1],.03)}}
 // case bianche addossate ai vicoli
 const fatte=[],vuoti=[[-17,2088,13],[17,2140,12],[23,2089,7],[-6,2100,5]];
 const casa=(x,z,w,d,h,r)=>{const y=via(x,z).q-.4,g=KC(x,z),s=Math.sin(r),c=Math.cos(r),at=(a,b,f=d/2)=>[x+c*a+s*f,y+b,z-s*a+c*f],R=[0,r,0],b=[0xf8f3e8,0xf0e9da,0xf4ecd9,0xfaf6ee][rnd()*4|0];
  g.add(box(w,h+8,d),b,[x,y+h/2-4,z],R,[1,1,1],.02);if(rnd()<.35)g.add(cyl(w/2,w/2,d,12),b,[x,y+h,z],[PI/2,r,0,'YXZ'],[1,1,.4],.02);else g.add(box(w+.25,.3,d+.25),0xded2ba,[x,y+h,z],R).add(box(.6,1.4,.6),b,at(w*.25,h+.6,-d*.2),R).add(box(.8,.14,.8),0xc07a4e,at(w*.25,h+1.35,-d*.2),R);
  const p=-w*.18;g.add(box(1.5,2.4,.14),0xe2d6bd,at(p,1.6),R).add(box(1.1,2.1,.2),[0x1f62b5,0x2a6b48,0x7a4527,0x2b7fb8][rnd()*4|0],at(p,1.5),R);for(let q=h-1.4;q>3.4;q-=2.6)for(const a of[-.25,.25])if(rnd()<.8)g.add(box(.85,1.2,.12),rnd()<.3?0xffb066:0x2b2530,at(a*w,q),R).add(box(1.1,.12,.35),0xe2d6bd,at(a*w,q-.68),R);
  if(rnd()<.5&&h>5){g.add(box(1.7,.14,.8),0xe2d6bd,at(w*.24,3,d/2+.35),R);for(let k=-3;k<=3;k++)g.add(box(.04,.75,.04),0x2c2a2c,at(w*.24+k*.24,3.4,d/2+.7),R);g.add(ico(.2),0xc8412c,at(w*.24-.5,3.3,d/2+.5))}ing(x,z,w,d,r,y+h+.4);fatte.push([x,z])};
 for(const[i,s]of seg.entries()){if(i>9||i==14)continue;for(let u=1.5;u<s.L;u+=5.7)for(const e of[-1,1])for(const fila of[0,1]){const nx=s.uz*e,nz=-s.ux*e,r=Math.atan2(-nx,-nz),w=rr(4.6,5.8),d=5;let o=s.w+d/2+.3,ok=false,x,z;for(let k=0;k<16&&!ok;k++,o+=.4){x=s.A[0]+s.ux*u+nx*o;z=s.A[1]+s.uz*u+nz*o;const c=Math.cos(r),q=Math.sin(r);ok=[[-w/2,d/2],[w/2,d/2],[-w/2,-d/2],[w/2,-d/2],[0,d/2]].every(([a,b])=>via(x+c*a+q*b,z-q*a+c*b).d>.35)}if(!ok)continue;if(fila){x+=nx*6.4;z+=nz*6.4}
   if(terra(x,z)<.6||z<2012||z>2164||x<tab(XL,z)+3||x>tab(XR,z)-3||fatte.some(p=>Math.hypot(p[0]-x,p[1]-z)<5.1)||vuoti.some(p=>Math.hypot(p[0]-x,p[1]-z)<p[2]))continue;casa(x,z,w,d,rr(4.6,7.6)+fila*1.6,r)}}
 // archi tra le case, sopra i vicoli
 for(const[i,u]of[[3,.5],[5,.62],[6,.5],[7,.35]]){const s=seg[i],l=s.L*u,x=s.A[0]+s.ux*l,z=s.A[1]+s.uz*l,y=via(x,z).q,r=Math.atan2(s.ux,s.uz),c=Math.cos(r),q=Math.sin(r),g=KC(x,z);for(let k=0;k<9;k++){const a=(k+.5)/9*PI;g.add(box(1.15,.55,1.5),0xf4ecd9,[x+c*Math.cos(a)*(s.w+.5),y+3+Math.sin(a)*1.5,z-q*Math.cos(a)*(s.w+.5)],[0,r,a+PI/2,'YXZ'],[1,1,1],.02)}for(const e of[-1,1])g.add(box(.7,3.6,1.5),0xf4ecd9,[x+c*e*(s.w+.55),y+1.4,z-q*e*(s.w+.55)],[0,r,0],[1,1,1],.02)}
 // porto: barche in secca, reti, bitte
 for(const[x,z,r,c]of[[-9,2009,.5,0x2463a8],[-10,2021,-.3,0xb3261e],[10,2010,2.6,0x2a6b48]]){const y=terra(x,z)+.1,g=K(x,z),R=[0,r,.14];for(let k=0;k<5;k++){const w=[.7,1.5,1.75,1.5,.6][k];g.add(box(w,.8,1.05),k%2?c:0xf0e8da,[x+Math.sin(r)*(k-2),y+.45,z+Math.cos(r)*(k-2)],R)}g.add(box(1.5,.1,3.6),0x7d6750,[x,y+.86,z],R)}
 for(const[x,z]of[[4.2,1998],[-4,2004],[6.4,2025]]){K(x,z).add(cyl(.22,.28,.7,8),0x3a3d40,[x,1.7,z]).add(cyl(.34,.3,.16,8),0x3a3d40,[x,2.1,z]);cc(x,z,.4)}
 // faro sullo scoglio di Santa Eufemia
 {const x=50,z=2052,g=K(x,z);for(let i=0;i<12;i++)g.add(ico(rr(3,5.5)),[0xe6dcc6,0xcdbf9f][i%2],[x+rr(-8,8),rr(-1,1),z+rr(-8,8)],[rnd(),rnd(),0],[1,.6,1],.08);g.add(box(7,3.4,6),0xf6f0e4,[x,4,z]).add(cyl(1.3,1.8,15,8),0xf6f0e4,[x,11,z],[0,0,0],[1,1,1],.02).add(cyl(1.9,1.5,.6,8),0xd8cbb0,[x,18.7,z]).add(cyl(.9,.9,1.6,8),0x3a4a52,[x,19.7,z]).add(new THREE.ConeGeometry(1.3,1,8),0x8a3b22,[x,21,z]);const L=new THREE.Mesh(new THREE.SphereGeometry(.7,8,6),new THREE.MeshBasicMaterial({color:0xffe6a8,fog:false}));L.position.set(x,19.8,z);gE.add(L)}
 // cattedrale: facciata sul sagrato, campanile a cipolla
 {const x=-17,z=2088,y=13,g=KC(x,z),W=0xf0e4c6,D=0xd6c39a,F=x+7;g.add(box(14,16,12),W,[x,y,z],[0,0,0],[1,1,1],.02).add(box(14,.4,12.6),D,[x,y+8,z]);const t=new THREE.Shape();t.moveTo(-6.4,0);t.lineTo(6.4,0);t.lineTo(0,3.2);g.add(new THREE.ExtrudeGeometry(t,{depth:14.4,bevelEnabled:false}),0xc9a27a,[x-7.2,y+8,z],[0,PI/2,0],[1,1,1],.08);
  g.add(box(.4,4.2,2.6),0x3a2620,[F,y+2.1,z]).add(box(.6,.5,3.8),D,[F+.1,y+4.4,z]);for(const s of[-1,1])g.add(cyl(.28,.32,4.2,9),D,[F+.3,y+2.1,z+s*1.75]).add(box(.5,8,.8),D,[F+.05,y+4,z+s*5.6]).add(box(.3,1.7,.9),0x2b1d2b,[F+.02,y+5.6,z+s*3.6]);g.add(cyl(1.05,1.05,.3,18),0x2b1d2b,[F+.02,y+6.4,z],[0,0,PI/2]).add(new THREE.TorusGeometry(1.1,.14,5,18),D,[F+.2,y+6.4,z],[0,PI/2,0]);ing(x,z,14,12,0,y+10);
  const X=-13,Z=2099.4;g.add(box(4.6,26,4.6),W,[X,y+1,Z],[0,0,0],[1,1,1],.02).add(box(5.2,.5,5.2),D,[X,y+8.6,Z]).add(box(5.2,.5,5.2),D,[X,y+14,Z]);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])g.add(box(a?.2:1.5,2.8,b?.2:1.5),0x1d1420,[X+a*2.28,y+11.4,Z+b*2.28]);g.add(cyl(1.7,2.3,1.6,8),W,[X,y+15,Z]).add(sph(1.8,10),0x6f8a7a,[X,y+16.6,Z],[0,0,0],[1,1.15,1]).add(new THREE.ConeGeometry(.5,1.8,8),0x6f8a7a,[X,y+19.2,Z]);ing(X,Z,4.6,4.6,0,y+20);
  // Chianca Amara
  g.add(ico(1.5,1),0xd9d0bf,[-5.4,y+.1,2082.2],[0,.6,0],[1.25,.42,.9],.08);cc(-5.4,2082.2,1.5)}
 // castello: mura e bastioni a punta sopra la spiaggia
 {const x=17,z=2140,y=17,g=K(x,z),W=0xdccba6,D=0xc4b188;g.add(box(15,24,17),W,[x,y-3,z],[0,0,0],[1,1,1],.05).add(box(15.8,.6,17.8),D,[x,y+8,z]).add(box(8,5,9),W,[x+1,y+11,z]);for(const[a,b]of[[-1,-1],[-1,1],[1,1],[1,-1]]){g.add(cyl(3.4,4.6,23,4),W,[x+a*7.2,y-3.4,z+b*8.4],[0,PI/4*(a*b>0?1:3),0],[1,1,1],.05).add(cyl(3.7,3.5,.7,4),D,[x+a*7.2,y+8.2,z+b*8.4],[0,PI/4*(a*b>0?1:3),0])}for(let i=0;i<9;i++)for(const s of[-1,1])g.add(box(.9,.9,.6),W,[x+s*7.5,y+8.8,z-7+i*1.75],[0,PI/2,0]);g.add(box(.4,3.8,2.4),0x3a2620,[x-7.5,y+1.9,z]).add(box(.6,.6,3.4),D,[x-7.6,y+4,z]);ing(x,z,22,25,0,y+9)}
 // terrazza di San Francesco: parapetto e catena a mare
 for(let i=0;i<12;i++)K(27,2089).add(new THREE.TorusGeometry(.13,.035,5,8),0x5f6668,[26.6+i*.16,13.3-i*i*.05,2089],[i%2?PI/2:0,0,0]);
 // il Pizzomunno: monolite bianco sulla riva, alto circa venticinque metri
 {const x=2,z=2264,g=K(x,z);let y=-1.5,R=5.6,dx=0;for(let i=0;i<13;i++){const h=2.15,r2=[5.3,4.9,4.8,4.6,4.7,4.6,4.4,4.2,4.1,3.7,3.1,2.4,1.1][i];g.add(cyl(r2,R,h,9),[0xf4eddc,0xe4d9c0,0xece3cd][i%3],[x+dx,y+h/2,z],[0,i*.5,0],[1,1,.86],.05);y+=h-.02;R=r2;dx+=Math.sin(i*1.3)*.13}for(let i=0;i<16;i++){const a=rnd()*6.28,r=rr(5.5,8.5);g.add(ico(rr(.5,1.3)),0xe4d9c0,[x+Math.sin(a)*r,rr(.2,.8),z+Math.cos(a)*r*.8],[rnd()*3,rnd()*3,0],[1,.8,1],.08)}ing(x,z,9,8,0,24)}
 // agavi e macchia
 for(let i=0;i<70;i++){const z=rr(2150,2285),x=rr(-60,19),v=via(x,z);if(v.d<1.2||terra(x,z)<1)continue;const y=terra(x,z),g=K(x,z),s=rr(.5,1.1);if(i%2)for(let k=0;k<7;k++)g.add(new THREE.ConeGeometry(.1*s,1.3*s,4),0x6f8a78,[x+Math.cos(k*.9)*.3*s,y+.45*s,z+Math.sin(k*.9)*.3*s],[Math.sin(k*.9)*.8,0,-Math.cos(k*.9)*.8]);else g.add(ico(s*.7),[0x5f6d46,0x748058][i%4>>1],[x,y+.2,z],[rnd(),rnd(),0],[1.3,.8,1])}
 // focare
 const fuoco=(x,z,yaw,n)=>{const f={x,z,y:quota(x,z),yaw,n},g=K(x,z);focare.push(f);for(let i=0;i<16;i++){const a=i*.79,r=.5-(i>>3)*.16;g.add(cyl(.06,.09,1.1,5),0x4a332a,[x+Math.cos(a)*r,f.y+.38+(i>>3)*.3,z+Math.sin(a)*r],[Math.sin(a)*.55,0,Math.cos(a)*.55])}for(let i=0;i<9;i++){const a=i*.7;g.add(ico(.24),ROCK,[x+Math.cos(a)*.95,f.y+.1,z+Math.sin(a)*.95])}cc(x,z,.75);f.fl=[];for(let i=0;i<3;i++){const m=new THREE.Mesh(new THREE.ConeGeometry(.4-i*.1,1.5-i*.3,6),new THREE.MeshBasicMaterial({color:[0xd1431f,0xf08a33,0xffe0a0][i],transparent:true,opacity:.85,fog:false}));m.position.set(x,f.y+1-i*.08,z);gE.add(m);f.fl.push(m)}};
 fuoco(-2.4,2003,0,'Marina di Vieste');fuoco(2.6,2207,0,'Spiaggia del Pizzomunno');
 PES.arco(K(0,1996),0,1.4,1995.2,0);PES.arco(K(-12,2243),-12.4,1.2,2244.4,Math.atan2(12.4,-8.4));
 for(const k in celle)gE.add(celle[k].mesh(mat));for(const k in bianche)gE.add(bianche[k].mesh(calce));
 {const m=new THREE.Mesh(sea.geometry,sea.material);m.rotation.x=-PI/2;m.position.set(0,0,2150);gE.add(m)}
 {const m=new THREE.Mesh(new THREE.PlaneGeometry(7.6,5),fogs[0].material.clone());m.material.uniforms.t=skyU.t;m.position.set(0,3.2,2216.5);gE.add(m);fogs.push(m)}
 return{quota,dentro,ostacolo,via,arena:[0,2236,1.2],uscita:[-11.2,2243.4]}})();
