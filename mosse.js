// Mosse in piu' e scelta delle mosse. Regole seguite (fonti nel README): carica leggibile di almeno .34 s, colpi trattenuti
// solo in coda alle serie, una risposta diversa per ogni mossa, un respiro da punire alla fine, fasi che cambiano cio' che si e' imparato
Object.assign(TT,{
 calcio:[{...stance,sp:-.2,sy:-.2,rx:-.6,re:-1.2,lx:-.7,ly:.5,rl:.9,rk:1.3},{y:-.05,sp:-.35,rx:-.3,ry:-.7,re:-.9,lx:.2,ly:.8,rl:-1.45,rk:.1,ll:.15,lk:.15}],
 spalla:[{...stance,y:-.25,sy:.75,sp:.35,rx:.2,re:-1.3,lx:-1.2,ly:-.5,le:-1.6},{...lunge,y:-.2,sy:-.35,sp:.75,rx:.4,ry:-.4,re:-1,lx:-1.1,ly:-.6,le:-1.7}],
 basso:[{...stance,y:-.45,sy:-.8,hy:-.3,sp:.5,rx:-.7,ry:-1.4,re:-.3,rw:1.4,lx:-.6},{...lunge,y:-.45,sy:.7,hy:.3,sp:.55,rx:-.6,ry:1.1,re:-.1,rw:1.4,lx:.4,ly:.7}],
 pianta:[{...stance,y:.05,sp:-.35,rx:-3,ry:.1,re:-.5,rw:-.4,lx:-3,ly:-.1,le:-.5},{...stance,y:-.4,sp:.75,hd:.3,rx:-1,ry:.05,re:-.5,rw:2,lx:-1,ly:-.1,le:-.5}],
 canto:[{...stance,sp:.35,hd:.4,rx:-.5,ry:.4,re:-1.6,lx:-.5,ly:-.4,le:-1.6},{y:.05,sp:-.35,hd:-.5,rx:-1.5,ry:-1.3,re:-.15,rw:.6,lx:-1.5,ly:1.3,le:-.15}],
 indietro:[{...stance,y:-.3,sp:.35},{y:-.15,sp:-.2,rl:-.5,ll:.5,rk:.6,lk:.6,rx:-.8,re:-1.1}]});
// Q: distanza minima e massima, colpi [t, figura, avanzata, altro], durata, opzioni
// g = grado di zona da cui il nemico la conosce; dietro/rompi/cura = quando la preferisce; poi = come puo' proseguire
const Q=(min,max,h,dur,o={})=>mk({min,max,hits:h.map(([t,k,adv=0,x={}])=>({t,k,adv,...x})),dur,...o});
const ARCO={arc:1.7},GIRO4={arc:4},FINTA={finta:1};
const COL=(n,o={})=>({solo:1,fx:{t:'cerchi',n,...o}}),RING=(o={})=>({fx:{t:'anello',...o}});
const spallata=(t=.62,m=.6)=>Q(0,2.8,[[t,'calcio',.7,{m,rompi:1}]],t+.75,{rompi:1});
const alleSpalle=(t=.55)=>Q(0,3.4,[[t,'horiz',.2,{arc:3.4,m:.9}]],t+.8,{dietro:1});
const PIU={
 contadino:[spallata(),alleSpalle(),
  Q(0,2.8,[[.62,'diag',.6],[1.05,'hback',.6],[2.05,'over',1.2,{m:1.35}]],2.8,{g:1}),
  Q(0,3,[[.34,'indietro',-2.6,FINTA],[1.2,'over',4.4,{m:1.25}]],2,{g:1}),
  Q(2.4,5.5,[[.8,'basso',2.6,ARCO],[1.35,'rise',.8]],2.1,{g:2})],
 pescatore:[alleSpalle(.6),Q(0,3.3,[[.6,'thrust',.5],[.98,'thrust',.5],[1.9,'thrust',1.6,{m:1.25}]],2.6),
  Q(5,13,[[.95,'cast',0,{proj:1}]],1.7,{g:1,peso:.8}),Q(0,3.4,[[.75,'basso',.6,ARCO],[1.3,'rise',.5]],2,{g:1}),
  Q(0,3,[[.34,'indietro',-2.4,FINTA],[1.05,'thrust',4]],1.8,{g:2})],
 fantoccio:[spallata(.7),alleSpalle(.65),Q(0,3.5,[[.75,'spin',.8,GIRO4],[1.25,'spin',.8,GIRO4]],2.1,{g:1}),
  Q(0,3.6,[[.62,'thrust',.5],[1,'thrust',.5],[2.05,'over',1.4,{m:1.35}]],2.8,{g:2})],
 bandista:[Q(0,2.6,[[.8,'spalla',1.6,{m:.8,rompi:1}]],1.6,{rompi:1}),alleSpalle(.75),
  Q(0,9,[[1.05,'pianta',0,{...RING(),m:.9}]],2.2,{peso:.9}),
  Q(0,10,[[.95,'pianta',0,{...RING(),m:.8}],[1.65,'pianta',0,{...RING(),m:.8}],[2.75,'pianta',0,{...RING({v:11}),m:.9}]],3.9,{g:2,peso:.7})],
 galeotto:[spallata(.7),alleSpalle(.7),Q(0,3.4,[[.8,'spin',.8,GIRO4],[1.3,'spin',.8,GIRO4],[2.3,'over',1.4,{m:1.3}]],3.1),
  Q(3,7,[[.95,'thrust',4.2]],1.8),Q(0,6,[[1.05,'pianta',.4,{fx:{t:'cerchi',n:3,sp:2.6}}]],2.1,{g:1})],
 frate:[Q(3,15,[[.9,'canto',0,COL(3,{sp:3})]],2.1),Q(3,14,[[1.05,'cast',0,{proj:1,fan:3}]],1.9,{g:2}),
  Q(0,3.4,[[.34,'indietro',-3,FINTA],[1.15,'cast',0,{proj:1}]],1.9),
  Q(0,3.6,[[.75,'basso',.5,ARCO],[1.5,'over',.8,{m:1.2}]],2.2),Q(3,9,[[.6,'canto',0,{solo:1,finta:1}],[1.75,'thrust',4]],2.5,{peso:.8})],
 schermidore:[spallata(.5,.5),alleSpalle(.48),Q(0,3,[[.34,'indietro',-2.6,FINTA],[.95,'thrust',4.4],[1.45,'hback',.8]],2.2),
  Q(0,3.2,[[.5,'basso',.8,ARCO],[.86,'rise',.6],[1.22,'diag',.7],[2.15,'spin',1.2,{...GIRO4,m:1.25}]],2.9),
  Q(2.5,7,[[.6,'spin',2.6,GIRO4],[1,'spin',2.2,GIRO4]],1.8)],
 musiva:[alleSpalle(.65),Q(0,2.8,[[.6,'spalla',1.4,{m:.6,rompi:1}],[1.3,'over',.8]],2.1,{rompi:1}),
  Q(4,12,[[1,'cast',0,{proj:1,fan:3}]],1.9),Q(0,3.4,[[.7,'basso',.7,ARCO],[1.15,'horiz',.6,ARCO],[2.15,'leap',2,{...GIRO4,aoe:1,m:1.3}]],3.1)],
 elefante:[alleSpalle(.8),Q(3,11,[[1.1,'spalla',6,{m:1.1,rompi:1}],[1.9,'horiz',.8,ARCO]],2.9),
  Q(0,10,[[1,'pianta',0,{...RING(),m:.9}],[1.75,'pianta',0,{...RING({v:11}),m:.9}]],2.9)],
 dama:[Q(0,3.2,[[.62,'calcio',.8,{m:.5,rompi:1}],[1.35,'over',1,{m:1.15}]],2.2,{rompi:1}),alleSpalle(.62),
  Q(0,4,[[.34,'indietro',-3.4,FINTA],[1.3,'thrust',6.5,{m:1.15}]],2.2),
  Q(0,4.2,[[.8,'basso',1,ARCO],[1.25,'rise',.8],[2.35,'over',1.4,{m:1.35}]],3.2,{poi:.35}),
  Q(0,14,[[1,'pianta',0,{...RING(),m:.9}]],2.1,{peso:.8}),
  Q(0,16,[[.95,'canto',0,COL(4,{sp:3.4})]],2.2,{p2:1})],
 cavaliere:[Q(0,3.6,[[.66,'spalla',1.8,{m:.6,rompi:1}],[1.45,'horiz',.9,{...ARCO,m:1.1}]],2.4,{rompi:1}),alleSpalle(.66),
  Q(0,4.4,[[.85,'basso',1,ARCO],[1.4,'horiz',.9,ARCO],[1.95,'rise',.8],[3,'over',1.6,{m:1.45}]],3.9,{poi:.3}),
  Q(0,14,[[1.05,'pianta',0,{fx:{t:'anello'}}],[1.85,'pianta',0,{fx:{t:'anello',v:11}}]],2.9),
  Q(3,14,[[1,'canto',0,COL(5,{sp:4,passo:.16})]],2.4,{p2:1}),
  Q(4,12,[[.95,'thrust',7],[1.6,'spin',1.2,GIRO4],[2.6,'over',1.6,{m:1.35}]],3.5,{p2:1})],
 tarantata:[spallata(.5,.5),alleSpalle(.5),Q(0,4,[[.34,'indietro',-3.6,FINTA],[1,'spin',5.4,GIRO4],[1.4,'spin',1.6,GIRO4]],2.2),
  Q(0,4,[[.6,'basso',.9,ARCO],[.96,'rise',.7],[2,'over',1.6,{m:1.35}]],2.8,{poi:.4}),
  Q(0,14,[[.85,'canto',0,COL(5,{sp:3.6,passo:.18})]],2.2,{p2:1}),
  Q(0,12,[[.9,'pianta',0,{...RING(),m:.8}],[1.3,'pianta',0,{...RING(),m:.8}],[2.2,'pianta',0,{...RING({v:12}),m:.9}]],3.2,{p2:1,legs:1})],
 leucasia:[Q(0,3.4,[[.6,'calcio',.8,{m:.5,rompi:1}],[1.25,'horiz',.9,{...ARCO,m:1.1}]],2.1,{rompi:1}),alleSpalle(.6),
  // il rintocco: il batacchio batte, e il colpo torna una seconda volta dove si era fermato
  Q(0,4.6,[[.95,'over',1.4,{m:1.2,fx:{t:'eco'}}]],2.3,{peso:1.2}),
  Q(0,16,[[.95,'pianta',0,{...RING(),m:.9}],[1.95,'pianta',0,{...RING({v:12}),m:.9}]],3.1),
  Q(0,4.4,[[.34,'indietro',-3.8,FINTA],[.95,'cast',0,{proj:1,fan:3}],[1.75,'thrust',7]],2.7),
  Q(0,4.6,[[.7,'basso',1,ARCO],[1.12,'rise',.8],[1.5,'hback',.8,ARCO],[2.7,'over',1.8,{m:1.4,fx:{t:'eco'}}]],3.6,{poi:.35}),
  Q(0,24,[[2.35,'leap',0,{...GIRO4,aoe:1,m:1.1}]],3.5,{p2:1,peso:1.2,tuffo:[.45,2.05]}), // si tuffa e riemerge sotto i piedi
  Q(3,18,[[.8,'canto',0,{solo:1,finta:1}],[2.5,'spin',1,{...GIRO4,m:1.3}]],3.5,{p2:1,peso:1.1,tira:[.85,2.25,4.6]}), // il canto attira
  Q(0,18,[[.9,'canto',0,COL(6,{sp:4.4,passo:.2})]],2.6,{p2:1}),
  Q(0,20,[[.9,'canto',0,COL(1)],[1.45,'canto',0,COL(1)],[2,'canto',0,COL(1)],[2.55,'canto',0,COL(1)],[3.5,'leap',7,{...GIRO4,aoe:1,m:1.3}]],4.7,{p3:1}),
  Q(0,22,[[1,'pianta',0,{...RING({v:7}),m:.9}],[1.5,'pianta',0,{...RING({v:10}),m:.9}],[2.6,'cast',0,{proj:1,fan:12,giro:1}]],3.9,{p3:1}),
  Q(0,5,[[.65,'diag',1],[1.02,'hback',.9,ARCO],[1.39,'horiz',.9,ARCO],[1.95,'rise',.9],[3.05,'leap',3,{...GIRO4,aoe:1,m:1.45,fx:{t:'eco'}}]],4.3,{p3:1})]};
for(const k in PIU)ET[k].atk.push(...PIU[k]);
// chi para e chi scarta: prob. al secondo di alzare la guardia, prob. di saltare indietro quando parte un colpo
Object.assign(ET.fantoccio,{para:.35,paraG:2});Object.assign(ET.musiva,{para:.55});Object.assign(ET.schermidore,{scarta:.3});Object.assign(ET.leucasia,{scarta:.14});Object.assign(ET.tarantata,{scarta:.16});
// Vieste: la gente di pietra, le sirene con le catene, e lui
ET.pietra={n:'Marinaio di pietra',hp:105,dmg:19,scale:1.12,reach:2.9,spd:2.1,stag:95,tears:44,cd:[.9,1.8],pref:2.6,para:.3,atk:[
 Q(0,3.2,[[.85,'horiz',.7,ARCO]],1.6),Q(0,3.2,[[.8,'diag',.6],[1.35,'hback',.6],[2.3,'over',1,{m:1.35}]],3.1),Q(2.8,6.5,[[1.05,'spalla',4,{m:.9,rompi:1}]],1.9),
 spallata(.72),alleSpalle(.75),Q(0,7,[[1.1,'pianta',.3,{fx:{t:'cerchi',n:2,sp:2}}]],2.2),
 Q(0,3.4,[[.7,'calcio',.6,{m:.5,rompi:1}],[1.7,'rise',.8,{m:1.2}]],2.4),Q(0,3,[[.34,'indietro',-2.2,FINTA],[1.3,'over',4,{m:1.25}]],2.1),Q(2.6,6,[[.9,'thrust',3.4]],1.8)]};
ET.sirena={n:'Sirena delle catene',hp:74,dmg:17,scale:1.04,reach:3,spd:3,stag:58,tears:50,cd:[1,1.9],pref:5.5,scarta:.4,atk:[
 Q(0,3.4,[[.7,'horiz',.6,ARCO],[1.2,'hback',.6,ARCO]],1.9),alleSpalle(.6),Q(2.8,8,[[.9,'thrust',4.2]],1.7),
 Q(3,15,[[1,'canto',0,COL(3,{sp:2.8})]],2.1),Q(3,11,[[.7,'canto',0,{solo:1,finta:1}],[2.05,'spin',.8,GIRO4]],2.9,{tira:[.75,1.8,3.6],peso:.8})]};
ET.pizzomunno={n:'Pizzomunno, che aspetta',boss:1,hp:660,dmg:22,scale:1.72,reach:4,spd:2.6,stag:275,tears:650,cd:[.55,1.2],pref:3.5,heavy:1,atk:[
 Q(0,4.6,[[.9,'horiz',1,ARCO],[1.6,'hback',.9,ARCO]],2.5),Q(0,4.4,[[.85,'diag',1],[1.4,'rise',.8],[2.5,'over',1.4,{m:1.35}]],3.3,{poi:.25}),
 Q(4,11,[[1.1,'spalla',7,{rompi:1}]],2.1),Q(0,3.4,[[.7,'calcio',.8,{m:.5,rompi:1}],[1.55,'over',1,{m:1.2}]],2.4,{rompi:1}),alleSpalle(.7),
 Q(0,15,[[1.1,'pianta',0,{...RING(),m:.9}]],2.2),Q(3,18,[[1.05,'canto',0,COL(4,{sp:3.6})]],2.4),
 Q(6,20,[[1.15,'cast',0,{proj:1,masso:1}]],2.1),Q(0,8,[[1.45,'leap',5,{...GIRO4,aoe:1,m:1.5}]],2.7,{fury:1}),
 Q(0,4.8,[[.95,'spin',1.4,GIRO4],[1.5,'spin',1.4,GIRO4],[2.6,'over',1.6,{m:1.35,fx:{t:'cerchi',n:3,sp:2.4}}]],3.6,{p2:1}),
 Q(4,18,[[.85,'canto',0,{solo:1,finta:1}],[2.4,'basso',1,{...ARCO,m:1.25}]],3.4,{p2:1,tira:[.9,2.15,4]}),
 Q(0,18,[[1,'pianta',0,{...RING(),m:.9}],[1.75,'pianta',0,{...RING({v:11}),m:.9}],[2.9,'cast',0,{proj:1,masso:1,fan:3}]],4,{p2:1})]};
SPAWN.push(['pescatore',3,2024,PI],['pescatore',-2.6,2036,PI],['pietra',4,2055,PI],['sirena',-6,2071,PI],['pietra',-1,2091,2.6],['sirena',5,2092,PI],['pietra',12,2104,PI,1],['sirena',21,2089,-1.6],
 ['pescatore',8.4,2121,PI],['pietra',7,2125,PI],['sirena',-6,2141,PI,1],['pietra',-1,2137,PI],['pietra',-10,2157,PI],['sirena',0,2172,PI],['pescatore',1.6,2205,PI],['pizzomunno',0,2243,PI]);

// Scelta: pesa distanza, memoria delle ultime mosse e quello che sta facendo chi gioca
function scegliMossa(e,d,a){const f=Math.abs(angd(e.yaw,a)),G=I.guard?now-I.gT:0,M=e.mem;
 const c=e.d.atk.filter(A=>d>=A.min&&d<=A.max&&(!A.p2||e.ph2||e.lit)&&(!A.p3||e.f3)&&(A.dietro?f>1.5:f<.7));if(!c.length)return null;
 if(c.length==1&&c[0]==M[0]&&rnd()<.7){e.cd=.3;return null} // piuttosto che ripetersi si sposta
 if(e.gal){const A=c.find(A=>A.hits[0].cav);if(A)return A}
 const w=c.map(A=>{let v=A.peso||1;const i=M.indexOf(A);if(i==0)v*=.03;else if(i>0)v*=.2+.16*i;if(A.rompi)v*=G>.9?5:.55;if(P.st=='heal'&&d>3&&A.max>4)v*=A.fury?1:3;if(A.dietro)v*=5;if(A.p3)v*=1.7;else if(A.p2)v*=1.3;return v});
 let r=rnd()*w.reduce((s,v)=>s+v,0);for(let i=0;i<c.length;i++)if((r-=w[i])<=0)return c[i];return c[0]}
let ultAtk=-9;
function attacca(e,A,fast){e.mem.unshift(A);e.mem.length=Math.min(e.mem.length,4);if(A.hits[0].cav)e.gal=0;e.tf=null;ultAtk=now;e.atk(A,fast);if(A.fury){sfx('fury');if(!S.tipF){S.tipF=1;msg('Bagliore rosso: solo la parata perfetta lo ferma. Oppure allontanati.',5)}}}

// Effetti a terra: cerchi che scoppiano dove si era, anelli che si allargano, il rintocco che torna
const PILA=(()=>{const f=(c1,c2,em)=>{const g=new Geo();for(let i=0;i<5;i++){const a=i*1.26;g.add(new THREE.ConeGeometry(.42,rr(1.5,2.4),5),i%2?c1:c2,[Math.cos(a)*.5,.8,Math.sin(a)*.5],[Math.sin(a)*.3,a,-Math.cos(a)*.3],[1,1,1],.1)}g.add(new THREE.ConeGeometry(.55,2.9,6),c1,[0,1.2,0]);return g.mesh(new THREE.MeshLambertMaterial({vertexColors:true,emissive:em}))};return{pietra:f(0xe9e0cd,0xcdbf9f,0x1a1712),acqua:f(0x5fc4d0,0xf2fbff,0x14404c),brace:f(0xd8562c,0x8a2a1c,0x5a1a0c)}})();
const ORLO=new THREE.RingGeometry(.9,1,32).rotateX(-PI/2).translate(0,.02,0),DISCO=new THREE.CircleGeometry(1,28).rotateX(-PI/2),MURO=new THREE.CylinderGeometry(1,1,1,48,1,true).translate(0,.5,0);
const tinta=e=>e.type=='pizzomunno'||e.type=='pietra'||e.type=='galeotto'||e.type=='cavaliere'?['pietra',0xd8651c]:e.type=='leucasia'||e.type=='sirena'||e.type=='dama'||e.type=='frate'?['acqua',0x1287c9]:['brace',0xd02a1a];
const luceM=(c,o=0)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,side:THREE.DoubleSide,fog:false});
function cerchio(e,x,z,w,dm,rg=1.5){if(!inWalk(x,z))return;const[k,c]=tinta(e),y=quota(x,z),m=PILA[k].clone(),r=new THREE.Mesh(DISCO,luceM(c)),o=new THREE.Mesh(ORLO,r.material);r.add(o);m.visible=false;m.position.set(x,y,z);m.rotation.y=rnd()*6;r.position.set(x,y+.07,z);r.scale.setScalar(rg);scene.add(m,r);shots.push({zona:1,m,r,x,z,rg,w,w0:w,l:.55,dm,e})}
function effetto(e,f,dm){if(f.t=='eco'){const x=e.p.x+Math.sin(e.yaw)*2.2,z=e.p.z+Math.cos(e.yaw)*2.2;sfx('bell');cerchio(e,x,z,.85,dm*.8,2.3);return}
 if(f.t=='anello'){const[,c]=tinta(e),m=new THREE.Mesh(MURO,luceM(c,.4));m.position.copy(e.p);m.position.y=quota(e.p.x,e.p.z)+.05;scene.add(m);shots.push({anello:1,m,g:.6,v1:f.v||8.5,l:(f.max||14)/(f.v||8.5),l0:(f.max||14)/(f.v||8.5),dm,e});sfx('boom');shake=Math.max(shake,.3);return}
 for(let i=0;i<f.n;i++){const a=rnd()*2*PI,r=i?rr(.9,1)*f.sp*(.45+.55*(i%2)):0;cerchio(e,P.p.x+Math.sin(a)*r,P.p.z+Math.cos(a)*r,.95+i*(f.passo??.09),dm*.85)}sfx('charge')}
// true se il colpo a distanza e' di questo tipo ed e' stato gestito
function effettiVivi(s,dt){
 if(s.zona){if(s.e.st=='dead'&&s.w>0)s.l=0;if(s.w>0){s.w-=dt;const u=1-s.w/s.w0;s.r.material.opacity=.2+.35*u+(u>.75?.15*Math.sin(now*40):0);if(s.w<=0){s.m.visible=true;s.m.scale.set(s.rg/1.5,.1,s.rg/1.5);sfx('boom');burst(s.m.position,12,tinta(s.e)[1],5,.5,9,.8);if(Math.hypot(P.p.x-s.x,P.p.z-s.z)<s.rg)takeHit(s.e,s.dm,{src:{x:s.e.p.x,z:s.e.p.z}})}}
  else{s.l-=dt;s.r.material.opacity=Math.max(0,s.l*.6);s.m.scale.y=clamp(s.l>.4?(.55-s.l)/.15:s.l/.4,.05,1)}}
 else if(s.anello){s.l-=dt;s.g+=s.v1*dt;const u=clamp(s.l/s.l0,0,1);s.m.scale.set(s.g,.25+.75*u,s.g);s.m.material.opacity=.25+.4*u;if(!s.hit&&Math.abs(Math.hypot(P.p.x-s.m.position.x,P.p.z-s.m.position.z)-s.g)<.4){const inv=P.inv>0||P.st=='dodge';takeHit(s.e,s.dm,{src:{x:s.m.position.x,z:s.m.position.z}});if(!inv)s.hit=true}}
 else return false;
 if(s.l<=0||s.dead){togli(s);if(s.r)s.r.material.dispose();if(s.anello)s.m.material.dispose();s.dead=true}return true}
// cio' che succede durante la mossa: il canto che tira, il tuffo che sparisce e riemerge
function duranteMossa(e,A,d,a,dt){
 if(A.tira&&e.t>A.tira[0]&&e.t<A.tira[1]){if(d>2&&P.st!='dodge'&&P.st!='dead')moveBody(P.p,-Math.sin(a)*A.tira[2]*dt,-Math.cos(a)*A.tira[2]*dt,.35);if(rnd()<dt*30)burst({x:P.p.x+rr(-1,1),y:P.p.y+rr(.2,1.6),z:P.p.z+rr(-1,1)},1,tinta(e)[1],2,.5,0)}
 if(A.tuffo){const[t0,t1]=A.tuffo,giu=e.t>t0&&e.t<t1;if(giu&&!e.sotto){e.sotto=true;burst(e.mid(.4),30,0xbff0ff,6,.7,9,.8);sfx('boom')}
  if(giu){e.inv=.12;e.rg.root.visible=false;if(!e.tf&&e.t>t1-.8){e.tf=[P.p.x,P.p.z];cerchio(e,P.p.x,P.p.z,.8/e.asp,e.d.dmg*1.2*e.dk,2.4)}}
  else if(e.sotto){e.sotto=false;if(e.tf&&inWalk(...e.tf)){e.p.x=e.tf[0];e.p.z=e.tf[1];e.p.y=quota(...e.tf)}burst(e.mid(.6),34,0xdff8ff,7,.8,9,1)}}}
// guardia e scarto: succedono tra una mossa e l'altra
const BALZO=Q(0,9,[[.34,'indietro',-3,FINTA]],.62);
function reazioni(e,d,dt){const nuovo=P.st=='atk'&&(e.pt==null||P.t<e.pt);e.pt=P.st=='atk'?P.t:null;
 if(e.d.scarta&&nuovo&&d<3.4&&rnd()<e.d.scarta){e.atk(BALZO,1.15);e.balzo=1;return true}
 if(e.d.para&&(e.G>=(e.d.paraG||0)||e.capo)&&d<4&&P.st!='hit'&&rnd()<dt*e.d.para*(P.st=='atk'?3:1)){e.set('guard');e.gd=rr(.9,1.7);return true}return false}
