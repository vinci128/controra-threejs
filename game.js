// Regole, comandi, IA, audio, interfaccia
const lsGet=()=>{try{return JSON.parse(localStorage.getItem('controra1'))}catch(e){return null}};
let S=null; // salvataggio
const newSave=()=>({w:'normanna',lv:{v:0,r:0,f:0,t:0},tears:0,fire:4,seen:[false,false,false,false,true,false,false,false,false,false,false,false,false],boss:{},items:[],oil:3,deaths:0,time:0,ng:0,lost:null,letti:[],rel:[],npc:{},bag:{},uso:null,scene:[]});
const save=()=>{try{localStorage.setItem('controra1',JSON.stringify(S))}catch(e){}};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let mode='title',now=0,hitstop=0,slow=1,slowT=0,shake=0,cy=0,cp=.16,lock=null,boss=null,day=0;

// ---------- audio ----------
let AC,master,noiseBuf,mus={on:null,next:0,i:0},cic;
function audio(){if(AC){AC.resume();return}try{AC=new (window.AudioContext||webkitAudioContext)()}catch(e){return}
 master=AC.createGain();master.gain.value=OPT.vol;const k=AC.createDynamicsCompressor();master.connect(k);k.connect(AC.destination);
 noiseBuf=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 // cicale
 const n=AC.createBufferSource();n.buffer=noiseBuf;n.loop=true;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=5200;f.Q.value=5;const g=AC.createGain();g.gain.value=.5;const l=AC.createOscillator();l.type='square';l.frequency.value=31;const lg=AC.createGain();lg.gain.value=.5;l.connect(lg);lg.connect(g.gain);cic=AC.createGain();cic.gain.value=.05;n.connect(f);f.connect(g);g.connect(cic);cic.connect(master);n.start();l.start()}
function nz(t,d,v,f,q=1,type='bandpass',f2){if(!AC)return;const n=AC.createBufferSource();n.buffer=noiseBuf;const b=AC.createBiquadFilter();b.type=type;b.frequency.setValueAtTime(f,t);if(f2)b.frequency.exponentialRampToValueAtTime(f2,t+d);b.Q.value=q;const g=AC.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);n.connect(b);b.connect(g);g.connect(master);n.start(t,Math.random());n.stop(t+d)}
function tn(t,d,v,f,type='sine',f2,at=.004){if(!AC)return;const o=AC.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);const g=AC.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+at);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d)}
const SFX={
 swing:(p=1)=>nz(AC.currentTime,.2,.22,900*p,1.2,'bandpass',300*p),
 hit(){const t=AC.currentTime;nz(t,.13,.5,700,.8,'lowpass');tn(t,.15,.4,150,'sine',55);nz(t,.06,.2,3200,2)},
 block(){const t=AC.currentTime;nz(t,.12,.35,1600,2);tn(t,.16,.2,320,'square',210)},
 perfect(){const t=AC.currentTime;[2093,3187,4410,5870].forEach((f,i)=>tn(t,.55-i*.09,.2-i*.035,f,'triangle'));nz(t,.09,.6,4800,.7,'highpass');tn(t,.2,.45,190,'sine',60)},
 fury(){const t=AC.currentTime;tn(t,.7,.2,110,'sawtooth',240);tn(t,.7,.16,164,'sawtooth',330)},
 hurt(){const t=AC.currentTime;nz(t,.2,.55,420,.7,'lowpass');tn(t,.22,.4,120,'sine',45)},
 stag(){const t=AC.currentTime;tn(t,.8,.4,75,'sine',38);[660,990].forEach(f=>tn(t,.9,.13,f,'triangle'));nz(t,.35,.35,2400,.6)},
 charge(){tn(AC.currentTime,.3,.16,880,'triangle',1320)},heal(){const t=AC.currentTime;[440,554,659].forEach((f,i)=>tn(t+i*.09,.4,.13,f))},
 dodge(){nz(AC.currentTime,.22,.16,500,.7,'lowpass',180)},grind(){nz(AC.currentTime,.2,.22,4200,3,'bandpass',6200)},
 pick(){const t=AC.currentTime;[784,1047,1568].forEach((f,i)=>tn(t+i*.07,.5,.1,f,'triangle'))},
 bell(n=1){const t=AC.currentTime;for(let i=0;i<n;i++)[196,393,470,588,786].forEach((f,k)=>tn(t+i*1.6,3.4-k*.4,.2-k*.03,f))},
 boom(){const t=AC.currentTime;tn(t,.7,.8,90,'sine',28);nz(t,.5,.6,260,.6,'lowpass')},
 step(){nz(AC.currentTime,.05,.05,rr(500,900),1)}};
const RUM={perfect:[90,.9,.5],hit:[55,.15,.4],block:[90,.4,.3],hurt:[220,.8,.8],stag:[260,1,.7],boom:[320,1,.4],fury:[180,0,.35],charge:[60,0,.5]};
const sfx=(n,...a)=>{if(RUM[n])rumble(...RUM[n]);if(AC&&AC.state=='running')SFX[n](...a)};
// Temi da Athanasius Kircher, Magnes sive De arte magnetica (Roma 1641): le musiche suonate in Puglia contro il morso
// della tarantola. Portati dal tempo binario alle terzine della pizzica: 3 passi per battito, un basso per battito
let trasp=0; // nelle segrete l'esplorazione scende di una quarta
const Z=n=>Array(n).fill(0),hz=m=>440*2**((m-69+trasp)/12),
 ANT1=[64,0,0,0,0,64,62,0,0,67,0,65,64,0,60,65,0,64,62,0,0,59,0,64,65,0,62,57,0,60,59,0,57,56,0,59,57,...Z(11)], // Antidotum Tarantulae, prima parte
 ANT2=[69,0,0,62,0,69,67,0,0,69,0,67,65,0,62,67,0,65,64,0,0,55,0,64,65,0,64,62,0,60,59,0,0,56,0,0,57,...Z(11)], // seconda parte
 PRIMO=[57,0,0,0,64,65,67,69,67,62,67,65,64,0,0,0,62,60,62,0,60,59,57,56], // Primus modus: "si replica piu volte"
 BA1=[48,48,43,43,48,48,43,43,38,38,40,40,45,45,45,45],BA2=[41,41,40,40,38,38,48,48,38,38,40,40,45,45,45,45],BP=[45,48,48,43,48,41,38,40],
 TEMI={1:[[...ANT1,...ANT2,...Z(48)],[...BA1,...BA2,...BA1]],
  2:[[...PRIMO,...PRIMO,...ANT1,...PRIMO,...PRIMO,...ANT2].map(n=>n&&n+12),[...BP,...BP,...BA1,...BP,...BP,...BA2]]};TEMI[3]=TEMI[2];TEMI[7]=[[...ANT2,...PRIMO,...ANT1,...PRIMO,...PRIMO].map(n=>n&&n+2),[...BA2,...BP,...BA1,...BP,...BP].map(n=>n+2)];TEMI[6]=[[...PRIMO,...ANT2,...PRIMO,...ANT1].map(n=>n&&n+7),[...BP,...BA2,...BP,...BA1].map(n=>n+7)];TEMI[5]=[[...ANT2,...ANT1,...ANT2,...PRIMO,...PRIMO],[...BA2,...BA1,...BA2,...BP,...BP]];
// Esplorazione: l'Antidotum lento come una ninna nanna, in quattro sezioni (intro, prima parte, seconda parte, respiro)
const GIRO=[[45,41,38,40,45,41,40,40],[48,43,48,43,38,40,45,45],[41,40,38,48,38,40,45,45],[45,41,38,40,45,41,40,40]];
function esplora(t,i,st){const z=(i/48|0)%4,a=i%6,r=GIRO[z][(i/6|0)%8],arp=[12,0,19,0,24,r==45||r==38?15:16][a];
 if(!a){tn(t,st*7,.13,hz(r),'triangle',0,.5);tn(t,st*7,.06,hz(r+7),'sine',0,.7)}
 if(arp)tn(t,1.1,a?.052:.07,hz(r+arp),'triangle');
 const n=z==1||z==2?(z==1?ANT1:ANT2)[i%48]+12:0;if(n>12){tn(t,1.9,.15,hz(n),'triangle',0,.012);tn(t,.5,.036,hz(n+12),'sine');tn(t+st*1.5,1.3,.04,hz(n),'triangle',0,.02)}
 if(z&&(a==0||a==4))nz(t,.09,a?.012:.022,6500,1.2,'highpass')}
function music(){if(!AC||AC.state!='running')return;const m=mus.on||(!boss&&mode!='title'?4:0);trasp=mode!='title'&&inS(P.p.z)?-5:0;cic.gain.setTargetAtTime(trasp?0:mus.on?.006:mode=='end'?.04:.018,AC.currentTime,.6);if(!m){mus.next=0;return}
 if(mus.m!=m){mus.m=m;mus.next=0}
 const st=m==4?.3:m==1?.2:m==2?.152:m==5?.17:m==6?.145:m==7?.18:.135;if(!mus.next||mus.next<AC.currentTime-.3){mus.next=AC.currentTime+.05;mus.i=0}
 while(mus.next<AC.currentTime+.2){const t=mus.next,i=mus.i++,a=i%3;if(m==4){esplora(t,i,st);mus.next+=st;continue}
  if(m>1){nz(t,a?.05:.1,a?.05:.13,7500,1.5,'highpass');if(a!=1)tn(t,.13,a?.12:.3,a?190:125,'sine',a?140:70)}
  else{if(i%6==0)tn(t,.5,.42,68,'sine',36);if(i%6==4)tn(t,.2,.16,120,'sine',60);if(i%24==0)[220,440,527].forEach(f=>tn(t,2.6,.07,f))}
  const[M,BS]=TEMI[m],q=i%M.length;if(!a){const b=hz(BS[q/3]-(m==1?12:0));tn(t,st*2.8,.15,b,'triangle');if(m==1)tn(t,st*3,.05,b*1.5,'sawtooth')}
  if(m==5&&a!=1){const b=BS[q/3|0]+12;[0,7,12,b%12==0||b%12==5||b%12==7||b%12==4?16:15].forEach((k,j)=>tn(t+j*.009,a?.12:.24,a?.022:.034,hz(b+k),'sawtooth'))} // chitarra battente
  const n=M[q];if(n){let l=1;while(l<6&&!M[(q+l)%M.length])l++;const L=st*l*1.05;tn(t,L,.05,hz(n),'sawtooth',0,.02);tn(t,L,.05,hz(n)*1.007,'square',0,.02);
   if(m==3){tn(t,L,.022,hz(n+12),'sawtooth',0,.02);if(l>2)for(let k=1;k<l*2;k++)tn(t+k*st/2,st*.45,.022,hz(n+12),'sawtooth')}} // tremolo acuto, come il violino delle tarantate
  mus.next+=st}}

// ---------- particelle e scie ----------
const PN=260,pp=new Float32Array(PN*3),pc=new Float32Array(PN*3),pd=[];let pi=0;
for(let i=0;i<PN;i++){pd.push({l:0,m:1,v:new V3(),c:new THREE.Color(),g:0,f:0});pp[i*3+1]=-99}
const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pp,3));pg.setAttribute('color',new THREE.BufferAttribute(pc,3));
const pts=new THREE.Points(pg,new THREE.PointsMaterial({size:.13,map:lumM[0].map,vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));pts.frustumCulled=false;scene.add(pts);
function burst(p,n,col,sp=4,life=.4,g=9,up=0){const fl=quota(p.x,p.z)+.04;for(let i=0;i<n;i++){const k=pi=(pi+1)%PN,q=pd[k];q.l=q.m=life*rr(.5,1.2);q.g=g;q.f=fl;q.c.set(col);q.v.set(rr(-1,1),rr(-.6,1)+up,rr(-1,1)).normalize().multiplyScalar(sp*rr(.3,1));pp[k*3]=p.x;pp[k*3+1]=p.y;pp[k*3+2]=p.z}}
function stepP(dt){for(let i=0;i<PN;i++){const q=pd[i];if(q.l<=0){pp[i*3+1]=-99;continue}q.l-=dt;q.v.y-=q.g*dt;pp[i*3]+=q.v.x*dt;pp[i*3+1]=Math.max(q.f,pp[i*3+1]+q.v.y*dt);pp[i*3+2]+=q.v.z*dt;const k=Math.max(0,q.l/q.m);pc[i*3]=q.c.r*k;pc[i*3+1]=q.c.g*k;pc[i*3+2]=q.c.b*k}pg.attributes.position.needsUpdate=pg.attributes.color.needsUpdate=true}
const DM=90,dg=new THREE.BufferGeometry(),dp=new Float32Array(DM*3);for(let i=0;i<DM;i++){dp[i*3]=rr(-11,11);dp[i*3+1]=rr(0,6);dp[i*3+2]=rr(-11,11)}dg.setAttribute('position',new THREE.BufferAttribute(dp,3));
const dust=new THREE.Points(dg,new THREE.PointsMaterial({size:.055,color:0xffe2c4,transparent:true,opacity:.6,depthWrite:false}));dust.frustumCulled=false;scene.add(dust);
class Trail{constructor(col){this.n=12;this.p=new Float32Array(this.n*6);this.c=new Float32Array(this.n*6);this.h=[];this.a=0;this.col=new THREE.Color(col);const g=new THREE.BufferGeometry(),ix=[];for(let i=0;i<this.n-1;i++){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}g.setIndex(ix);g.setAttribute('position',new THREE.BufferAttribute(this.p,3));g.setAttribute('color',new THREE.BufferAttribute(this.c,3));this.m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));this.m.frustumCulled=false;scene.add(this.m)}
 step(a,on,dt){this.a+=dt;if(this.a<1/75)return;this.a=Math.min(this.a-1/75,1/75);if(on){const w=a.rg.weapon;w.updateWorldMatrix(true,false);this.h.unshift([w.localToWorld(new V3(0,0,w.len*.35)),w.localToWorld(new V3(0,0,w.len))])}else if(this.h.length)this.h.pop();
  if(this.h.length>this.n)this.h.length=this.n;this.m.visible=this.h.length>1;if(!this.m.visible)return;
  for(let i=0;i<this.n;i++){const q=this.h[Math.min(i,this.h.length-1)],k=i<this.h.length?(1-i/this.n)*(usePost()?.36:.75):0;for(let s=0;s<2;s++){const o=(i*2+s)*3;this.p[o]=q[s].x;this.p[o+1]=q[s].y;this.p[o+2]=q[s].z;const e=k*(s?1:.12);this.c[o]=this.col.r*e;this.c[o+1]=this.col.g*e;this.c[o+2]=this.col.b*e}}
  const g=this.m.geometry.attributes;g.position.needsUpdate=g.color.needsUpdate=true}
 kill(){scene.remove(this.m);this.m.geometry.dispose()}}
const ring=new THREE.Mesh(new THREE.RingGeometry(.86,1,40),new THREE.MeshBasicMaterial({color:0xffc890,transparent:true,side:THREE.DoubleSide,depthWrite:false,fog:false}));ring.rotation.x=-PI/2;ring.visible=false;scene.add(ring);let ringT=0,ringR=5;
const shock=(p,r,c=0xffc890)=>{ring.position.set(p.x,quota(p.x,p.z)+.12,p.z);ring.material.color.set(c);ringR=r;ringT=.45;ring.visible=true;shake=Math.max(shake,.5);sfx('boom');burst(p,26,0xd9a27a,6,.7,12,.7)};

// ---------- attori ----------
class Actor{
 constructor(type,scale,x,z,yaw){this.type=type;this.rg=rig(type,scale);this.scale=scale;this.p=this.rg.root.position;this.p.set(x,quota(x,z),z);this.aff=0;this.yaw=yaw;this.cur={...B};this.tg={...B};this.st='move';this.t=0;this.a=null;this.sp=0;this.ph=rnd()*6;this.glow=0;this.gc=new THREE.Color();this.trail=null;this.vx=this.vz=0}
 set(st){this.st=st;this.t=0;this.a=null}
 atk(d,sp=1){this.st='atk';this.a=d;this.t=0;this.hi=0;this.asp=sp;this.chg=0;this.rel=!d.charge}
 swinging(){return this.a&&this.a.hits.some(h=>h.k!='cast'&&this.t>h.t-.12&&this.t<h.t+.1)}
 adv(dt,max=99){let v=0;for(const h of this.a.hits)if(h.adv&&this.t>h.t-.2&&this.t<h.t+.05)v=h.adv/.25;v=Math.min(v*dt*this.asp,Math.max(0,max));moveBody(this.p,Math.sin(this.yaw)*v,Math.cos(this.yaw)*v,.35)}
 pose(dt){const c=this.cur,T=this.tg;let rate=13;
  if(this.st=='atk'){sample(this.a.kf,this.t,T);rate=32}
  else{Object.assign(T,B,POSE[this.st]||{});if(this.st=='exec')sample(this.a.kf,this.t,T),rate=26;
   const run=clamp(this.sp/3.4,0,2);
   if(run>.05){this.ph+=dt*(3.2+this.sp*1.45);const s=Math.sin(this.ph),k=Math.min(run,1.35)*.62*(this.back||1);T.rl=-s*k;T.ll=s*k;T.rk=.15+Math.max(0,Math.cos(this.ph))*k*1.3;T.lk=.15+Math.max(0,-Math.cos(this.ph))*k*1.3;T.y=-.03-Math.abs(s)*.05;T.sp+=run*.12;T.hy=s*.1;if(this.st=='move'){T.lx=s*k*.9;T.rx+=-s*k*.25}}
   else if(this.st=='move'){T.sp+=Math.sin(now*2+this.ph)*.02;T.rx+=Math.sin(now*2+this.ph)*.03}
   if(this.st=='dodge'){const u=clamp(this.t/this.dd,0,1);if(this.roll){T.pit=u*2*PI;T.y=-.45*Math.sin(u*PI);T.sp=.7;T.rl=-1.2;T.rk=1.9;T.ll=-1.3;T.lk=1.9;T.lx=-1;T.hd=.5;rate=40}else{T.y=-.28*Math.sin(u*PI);T.sp=.25;T.rl=.6;T.ll=-.6;T.lk=.7;T.rk=.6;rate=22}}}
  for(const k of['tw','pit']){while(c[k]-T[k]>PI*1.2)c[k]-=2*PI}
  // il segno: rl positivo = gamba indietro
  const f=1-Math.exp(-dt*rate);for(const k of KEYS)c[k]+=(T[k]-c[k])*f;
  const J=this.rg.J;this.rg.root.rotation.y=this.yaw;
  J.spin.position.y=.9+c.y;J.spin.rotation.set(c.pit,c.tw,0);J.hips.rotation.set(c.hp,c.hy,0);J.spine.rotation.set(c.sp,c.sy,c.sr);J.head.rotation.set(c.hd-c.sp*.6,-c.sy*.7+c.hdy,0);
  J.rs.rotation.set(c.rx,c.ry,0);J.rf.rotation.x=c.re;J.rh.rotation.x=c.rw;J.ls.rotation.set(c.lx,c.ly,0);J.lf.rotation.x=c.le;
  J.rt.rotation.x=c.rl;J.rc.rotation.x=c.rk;J.lt.rotation.x=c.ll;J.lc.rotation.x=c.lk;
  if(J.cape){const w=clamp(this.sp*.13+(this.st=='atk'||this.st=='dodge'?.35:0),0,1);J.cape.forEach((o,i)=>{const g=.06+w*(.55-i*.1)+Math.sin(now*3.4-i*.9)*(.04+w*.09)-(i?0:c.sp*.5);o.rotation.x+=(g-o.rotation.x)*(1-Math.exp(-dt*9))})}
  if(J.legs)for(const o of J.legs){if(!o.visible)continue;const on=this.st=='atk'&&this.a.legs,u=now*2.4+o.i*1.3+(o.s>0?1.2:0);let up=.5+Math.sin(u)*.1,kn=1.75+Math.sin(u+1)*.12;if(on){const h=this.a.hits.find(h=>this.t<h.t+.12);const q=h?h.t-this.t:1;if(q<.45&&q>.05){up=.1;kn=1}else if(q<=.05){up=1.15;kn=.95}}
   o.rotation.y+=(o.s*(.5+o.i*.5)-o.rotation.y)*f;o.rotation.z+=(-o.s*up*1.15-o.rotation.z)*f;o.rotation.x+=((on?.35:-.1)-o.rotation.x)*f;o.k.rotation.z+=(-o.s*kn-o.k.rotation.z)*f}
  this.glow=Math.max(0,this.glow-dt*5);const e=this.rg.mat.emissive;e.copy(this.gc).multiplyScalar(Math.min(1,this.glow));
  if(this.st=='atk'&&this.a.fury&&this.t<this.a.hits[this.a.hits.length-1].t+.1){const q=.3+.25*Math.sin(now*26);e.r=Math.max(e.r,q);}
  const sw=this.swinging()||(this.st=='exec'&&this.t>.4&&this.t<.6);if(sw&&!this.trail)this.trail=new Trail(this.a.fury?0xff3a22:this===P?0xcfe9ff:0xffd9b0);if(this.trail){if(sw)this.trail.col.set(this.a.fury||this.lit?0xff4a22:this===P?(this.a.art?0x7fe0ff:0xcfe9ff):0xffd9b0);this.trail.step(this,sw,dt)}}
 flash(c,k=1){this.gc.set(c);this.glow=k}
 gone(){scene.remove(this.rg.root);this.rg.root.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}});if(this.trail)this.trail.kill();if(this.el)this.el.remove()}
 mid(h=1.1){return new V3(this.p.x,this.p.y+h*this.scale,this.p.z)}
 suolo(dt){const y=quota(this.p.x,this.p.z)-this.aff;this.p.y+=(y-this.p.y)*(Math.abs(y-this.p.y)>1.5?1:1-Math.exp(-dt*22))}}

const P=new Actor('player',1,0,-3,0);let E=[],shots=[];
const mx={hp:()=>100+S.lv.v*14,st:()=>100+S.lv.r*9,dm:()=>(1+S.lv.f*.11)*(P.pepe>now?1.25:1),rg:()=>.38+S.lv.t*.05,win:()=>.2+Math.min(.06,S.lv.t*.01)+(haRel('rosone')?.02:0)};
const total=()=>S.lv.v+S.lv.r+S.lv.f+S.lv.t,costoN=n=>Math.round(70+14*n+1.3*n*n),cost=()=>costoN(total());
// Il viaggio si fa piu' duro e piu' generoso verso sud: grado della zona, piu' vita e danno, molte piu' lacrime
const grado=z=>inP(z)?0:inS(z)||inV(z)||z<58?1:z<128?2:z<400?3:z<1108?4:5;
const FURIA=mk({min:0,max:6,fury:1,hits:[{t:1.1,k:'thrust',adv:3.6,m:1.5},{t:1.75,k:'horiz',adv:.8,arc:1.6}],dur:2.5});
Object.assign(P,{pepe:0,sale:0,hp:100,reg:0,stm:100,stD:0,fab:0,dur:100,oil:3,oilC:0,inv:0,combo:0,comboT:0});
class Enemy extends Actor{constructor(t,x,z,y,capo){let d=ET[t];super(t,d.scale*(capo?1.16:1),x,z,y);const G=d.boss?0:grado(z);if(capo){d={...d,stag:d.stag*1.4,heavy:1,atk:[...d.atk,FURIA]};this.rg.mat.color.setHex(0xff9c86)}d={...d,atk:d.atk.filter(A=>!A.g||G>=A.g||capo||S&&S.ng)};this.d=d;this.G=G;this.mem=[];this.capo=!!capo;this.max=this.hp=d.hp*(1+.09*G)*(capo?1.8:1)*(1+(S?S.ng*.6:0));this.dk=(1+.06*G)*(capo?1.15:1)*(1+(S?S.ng*.35:0));this.tk=(1+.4*G)*(capo?3:1);this.hx=x;this.hz=z;this.hy=y;this.ai='idle';this.cd=.5;this.sg=0;this.sgT=0;this.rdy=0;this.side=rnd()<.5?1:-1;this.show=0;this.num=0;this.sc=0}}
const togli=s=>{scene.remove(s.m);if(s.r)scene.remove(s.r)};
// La cavalcata di demoni che galoppa nel cunicolo di Kàlena: tre corsie annunciate a terra, poi i cavalieri
const CAV=(()=>{const g=new Geo(),N=0x120e18,M=0x1d1724,B=0x8fe6ff;g.add(box(.55,.7,1.7),N,[0,1.35,0],[0,0,0],[1,1,1],.1).add(box(.34,.95,.45),N,[0,1.9,.95],[.6,0,0]).add(box(.27,.32,.75),N,[0,2.3,1.35],[.35,0,0]).add(box(.1,.8,.5),B,[0,2.15,.68],[.6,0,0]).add(box(.14,.16,.9),B,[0,1.4,-1.2],[-.5,0,0]);for(const e of[-1,1]){g.add(sph(.05,6),0xffffff,[e*.14,2.36,1.45]);for(const[z,r]of[[.75,-.8],[-.7,.8]])g.add(box(.15,1.1,.17),N,[e*.2,.75,z+(r<0?.35:-.35)],[r,0,0]).add(sph(.11,5),B,[e*.2,.36,z+(r<0?.72:-.72)])}
 g.add(new THREE.ConeGeometry(.5,1.4,8),M,[0,2.3,-.15],[-.1,0,0],[1,1,1],.1).add(sph(.24,7),M,[0,2.95,-.1]).add(sph(.13,6),0x07050a,[0,2.93,.08]).add(cyl(.03,.03,2.6,5),0x6b5745,[.5,2.2,.7],[PI/2-.15,0,0]).add(new THREE.ConeGeometry(.08,.4,4),B,[.5,2.02,2.15],[PI/2-.15,0,0]);
 return{m:g.mesh(new THREE.MeshLambertMaterial({vertexColors:true,emissive:0x0b1420})),r:new THREE.PlaneGeometry(1.9,1).rotateX(-PI/2)}})();
// Le onde di Leucasia corrono sull'arena come la cavalcata, su tre corsie annunciate
const ONDA=(()=>{const g=new Geo();for(let i=0;i<5;i++){const x=(i-2)*.52,h=1.9-Math.abs(i-2)*.28;g.add(box(.54,h,.9),0x2f8fa6,[x,h/2,-.2],[.25,0,0],[1,1,1],.12).add(box(.54,.4,1),0x5fc4d0,[x,h,.25],[.5,0,0],[1,1,1],.1).add(ico(.26),0xf2fbff,[x,h+.1,.75]).add(ico(.2),0xf2fbff,[x+.2,.2,.6])}return g.mesh(new THREE.MeshLambertMaterial({vertexColors:true,emissive:0x0c2830}))})();
function cavalcata(e,dm){const onda=e.type=='leucasia',[cx,cz,Y]=onda?SAL.arena:[0,-402,27],a=rnd()*2*PI,ux=Math.sin(a),uz=Math.cos(a);for(const k of[-1,0,1]){const ox=P.p.x+uz*k*4.6-cx,oz=P.p.z-ux*k*4.6-cz,lat=ox*uz-oz*ux;if(Math.abs(lat)>12)continue;const l=Math.sqrt(182-lat*lat),x=cx+uz*lat,z=cz-ux*lat,m=(onda?ONDA:CAV.m).clone(),r=new THREE.Mesh(CAV.r,new THREE.MeshBasicMaterial({color:0x58c8ff,transparent:true,opacity:0,depthWrite:false,fog:false}));
  m.visible=false;m.position.set(x-ux*(l+2),Y,z-uz*(l+2));m.rotation.y=a;r.position.set(x,Y+.06,z);r.rotation.y=a;r.scale.z=l*2;scene.add(m,r);shots.push({cav:1,y0:Y,m,r,v:new V3(ux*19,0,uz*19),w:.95+Math.abs(k)*.22,l:(l*2+4)/19,dm,e})}sfx('charge');shake=Math.max(shake,.25)}
function spawn(){E.forEach(e=>e.gone());E=[];shots.forEach(s=>togli(s));shots=[];for(const[t,x,z,y,c]of SPAWN){if(ET[t].boss&&S.boss[t])continue;E.push(new Enemy(t,x,z,y,c))}
 boss=null;lock=null;mus.on=null;$('boss').hidden=true;for(const b in VARCO){gates[VARCO[b][0]]=true;fogs[VARCO[b][1]].visible=!S.boss[b]}gates.door=!!S.boss.cavaliere;lumM[1].color.setScalar(.22)}
const dist=(a,b)=>Math.hypot(a.p.x-b.p.x,a.p.z-b.p.z),dir=(a,b)=>Math.atan2(b.p.x-a.p.x,b.p.z-a.p.z);
const isT=()=>document.body.classList.contains('touch');

// ---------- giocatore ----------
const I={x:0,y:0,run:0,guard:false,heavy:false,buf:null,bt:0,gT:-9,lastG:-9};
function press(b){if(b=='guard'){if(!I.guard){I.gT=now;I.guard=true}return}if(b=='heavy')I.heavy=true;if(b=='lock'){toggleLock();return}if(b=='cambia'){cambia(0);return}if(b=='act'){interact();return}if(b=='diario'){apriTac();return}if(b=='scegli'){scegliUso();return}I.buf=b;I.bt=now}
function release(b){if(b=='guard'){I.guard=false;I.lastG=now}if(b=='heavy')I.heavy=false}
const VARCO={cavaliere:['fog1',0],tarantata:['fog2',1],dama:['fog3',2],leucasia:['fog4',3],pizzomunno:['fog5',4]};
const near=(r,f)=>{let b=null,bd=r;for(const e of E){if(e.st=='dead')continue;const d=dist(P,e)-e.scale*.3;if(d<bd&&(!f||f(e,d))){b=e;bd=d}}return b};
// Cambio di bersaglio: s=1 a destra, s=-1 a sinistra, 0 il prossimo in giro
let cambT=0,colpoV=0,colpoT=0;
function cambia(s){if(!lock){toggleLock();return}const t=performance.now()/1000;if(t-cambT<.16)return;const a0=dir(P,lock),L=E.filter(e=>e!=lock&&e.st!='dead'&&e.rg.root.visible&&dist(P,e)<18&&Math.abs(e.p.y-P.p.y)<4&&(e.ai!='idle'||Math.abs(angd(cy,dir(P,e)))<1.3)).map(e=>({e,r:angd(a0,dir(P,e))}));if(!L.length)return;
 let c;if(s){c=L.filter(o=>o.r*s<=0).sort((a,b)=>Math.abs(a.r)-Math.abs(b.r))[0]}else c=L.map(o=>({e:o.e,k:o.r<=0?-o.r:2*PI-o.r})).sort((a,b)=>a.k-b.k)[0];
 if(c){lock=c.e;cambT=t;sfx('step')}}
function toggleLock(){if(lock){lock=null;return}lock=near(17,(e)=>{const a=Math.abs(angd(cy,dir(P,e)));return a<1.3})||near(9)}
function stickDir(){return Math.atan2(I.y*Math.sin(cy)-I.x*Math.cos(cy),I.y*Math.cos(cy)+I.x*Math.sin(cy))}
function useSt(n){if(P.stm<=0)return false;P.stm-=n;P.stD=.55;return true}
function face(){const t=lock&&dist(P,lock)<7?lock:near(4.2,e=>Math.abs(angd(Math.hypot(I.x,I.y)>.3?stickDir():P.yaw,dir(P,e)))<1.5);if(t)P.yaw=dir(P,t);else if(Math.hypot(I.x,I.y)>.3)P.yaw=stickDir();return t}
function tryAct(){if(!I.buf||now-I.bt>.38)return false;const b=I.buf,W=WEAPONS[S.w];
 const h=P.st=='atk'&&!P.a.art&&P.a.hits,can=P.st=='move'||P.st=='guard'||(P.st=='atk'&&(P.t>P.a.can||b=='dodge'&&h&&(P.t<h[0].t-.1||P.t>h[h.length-1].t+.06)));if(!can)return false;
 if(b=='dodge'){if(!useSt(17))return false;I.buf=null;const m=Math.hypot(I.x,I.y)>.25;P.set('dodge');P.roll=m&&!lock;P.dd=P.roll?.5:.36;P.ds=m?(P.roll?8.3:9.5):-7.8;P.da=m?stickDir():P.yaw;if(P.roll)P.yaw=P.da;sfx('dodge');return true}
 if(b=='heal'){I.buf=null;if(P.oil<1){msg('Ampolle vuote: colpisci i nemici per riempirne una.');return false}P.set('heal');return true}
 if(b=='uso'){I.buf=null;if(!(S.uso&&S.bag[S.uso]>0)){msg('Non hai oggetti da usare.');return false}P.set('usa');return true}
 if(b=='grind'){I.buf=null;P.set('grind');return true}
 if(b=='art'){I.buf=null;if(P.fab<100){msg('Arte non pronta: si carica colpendo.');return false}P.fab-=100;face();P.atk(PA[S.w],1);P.inv=S.w=='saracena'?0:.3;return true}
 if(b=='light'){const g=near(3.2,(e,d)=>(e.st=='groggy'||(e.ai=='idle'&&!e.d.boss&&Math.abs(angd(e.yaw,dir(e,P)))>1.9))&&Math.abs(angd(P.yaw,dir(P,e)))<1.6);if(g){I.buf=null;exec(g);return true}}
 if(!useSt(b=='light'?12*(1.6-W.sp*.6):21))return false;I.buf=null;face();
 if(b=='light'){P.combo=now<P.comboT?(P.combo+1)%3:0;P.atk(PA.l[P.combo],W.sp);P.comboT=now+1.2}else P.atk(PA.h,W.sp);return true}
const EXE=mk({hits:[{t:.5,k:'thrust'}],dur:1.5});EXE.kf.splice(-1,0,[1.05,EXE.kf[3][1]]);
function exec(e){P.set('exec');P.a=EXE;P.ex=e;P.exd=0;P.yaw=dir(P,e);e.exec=true;e.set(e.st=='groggy'?'groggy':'hit');const d=1.25+e.scale*.35;const x=e.p.x-Math.sin(P.yaw)*d,z=e.p.z-Math.cos(P.yaw)*d;if(inWalk(x,z)){P.p.x=x;P.p.z=z}P.inv=2}
function strike(h){const W=WEAPONS[S.w];const r=W.reach*(h.rm||1);let any=false;const ch=P.chg>=.4?1.55:1;
 if(h.aoe)shock(new V3(P.p.x+Math.sin(P.yaw)*1.4,0,P.p.z+Math.cos(P.yaw)*1.4),r*1.4,0x9fe6f8);
 for(const e of E){if(e.st=='dead'||e.exec||e.inv>0)continue;const d=dist(P,e)-e.scale*.35;if(d>r||Math.abs(angd(P.yaw,dir(P,e)))>(h.arc||1.15)&&d>.6)continue;
  any=true;const dm=W.dmg*mx.dm()*h.m*ch*(P.dur>0?1:.65)*(e.st=='groggy'?1.35:1);hurt(e,dm,7*h.s*W.stag*ch*(ch>1?1.3:1),ch>1||P.a.art,h.s>2)}
 if(any){hitstop=Math.max(hitstop,h.s>2?.085:.05);if(h.s>2)shake=Math.max(shake,.25);sfx('hit');if(!P.a.art)P.dur=Math.max(0,P.dur-1.1*h.s**.4)}
 else for(const s of shots)if(!s.own&&!s.cav&&!s.zona&&!s.anello&&s.m.position.distanceTo(P.mid())<r+.4){s.dead=true;burst(s.m.position,8,0xffffff,3)}}
function hurt(e,dm,sg,big,hv){if(e.st=='dead')return;
 if(e.st=='guard'&&Math.abs(angd(e.yaw,dir(e,P)))<1.5){if(hv){e.set('hit');e.cd=1.1;sg*=1.6;sfx('stag')}else{dm*=.15;sg*=.4;sfx('block');burst(e.mid(1.2),9,0xffd9a0,4);if(!S.tipP){S.tipP=1;msg('Sta parando: spezza la guardia con un Forte, o passagli alle spalle.',5)}}}
e.hp-=dm;e.num=(e.show>0?e.num:0)+dm;e.show=3;e.flash(0xffe8d0,.5);if(e.ai=='idle')alert1(e);
 const m=e.mid(1.15);m.x+=(P.p.x-e.p.x)*.2;m.z+=(P.p.z-e.p.z)*.2;burst(m,hv?16:9,e.type=='tarantata'?0xc8322a:0xffd9a0,hv?6:4.5);
 if(P.reg>0){const g=Math.min(P.reg,dm*mx.rg());P.hp+=g;P.reg-=g}
 P.fab=Math.min(300,P.fab+(P.a&&P.a.art?0:dm*.62*(haRel('nastro')?1.15:1)));
 if(P.oil<1){P.oilC+=dm*.5;if(P.oilC>=100){P.oilC=0;P.oil=1;sfx('heal');msg('Un\'ampolla si è riempita d\'olio.')}}
 if(e.hp<=0){die(e);return}
 if(e.st=='groggy')return;
 if(e.rdy>0&&big){groggy(e);return}
 addSg(e,sg);
 const ha=e.st=='atk'&&e.t>e.a.hits[0].t-.3;if(e.st!='guard'&&!e.d.boss&&(!e.d.heavy||hv)&&!ha&&!(e.st=='atk'&&e.a.fury)){e.set('hit');e.cd=Math.max(e.cd,.35);const a=dir(P,e);moveBody(e.p,Math.sin(a)*.35,Math.cos(a)*.35,.4)}}
function addSg(e,v){if(e.st=='groggy'||e.rdy>0)return;e.sg+=v;e.sgT=4;if(e.sg>=e.d.stag){e.sg=e.d.stag;e.rdy=9;sfx('charge');if(!S.tipR){S.tipR=1;msg('La barra lampeggia: colpiscilo con un Forte caricato (tieni premuto) o un\'Arte.',6)}}}
function groggy(e){e.set('groggy');e.sg=e.rdy=0;e.show=4;sfx('stag');hitstop=.14;shake=.5;burst(e.mid(1.3),26,0xffffff,7);if(!S.tipG){S.tipG=1;msg('È in ginocchio: avvicinati e premi Colpo per il colpo fatale.',5)}}
function die(e){if(e.type=='tarantata'&&!e.ph2){e.ph2=true;e.hp=1;e.max=e.hp=e.d.hp2*(1+S.ng*.6);e.inv=3;e.exec=false;e.set('phase');e.sg=e.rdy=0;mus.on=null;sfx('bell');shake=.8;slow=.35;slowT=.7;setTimeout(()=>{if(boss==e){e.rg.J.legs.forEach(l=>l.visible=true);lumM[1].color.setScalar(1);mus.on=3;$('boss').firstElementChild.textContent='La Tarantata, madre dei ragni';shock(e.p,7,0xff4a32)}},1500);return}
 e.hp=0;e.set('dead');e.exec=false;S.tears+=Math.round(e.d.tears*(e.tk||1)*(1+S.ng*.8)*(haRel('vitello')?1.1:1));burst(e.mid(),24,0xffe2b8,4,1,1,.6);if(e.el)e.el.remove(),e.el=null;
 if(lock==e){lock=near(12);if(lock&&lock.ai=='idle')lock=null}
 if(e.d.boss){S.boss[e.type]=true;boss=null;mus.on=null;$('boss').hidden=true;slow=.25;slowT=1.1;gates[VARCO[e.type][0]]=true;fogs[VARCO[e.type][1]].visible=false;save();
  if(e.type=='cavaliere'){gates.door=true;setTimeout(()=>{banner('Statua infranta');sfx('bell')},900)}else if(e.type=='dama'){setTimeout(()=>{banner('La prediletta riposa');sfx('bell');msg('Nel cortile si è aperta la discesa alle segrete, e al cunicolo di Kàlena.',6)},900)}else if(e.type=='tarantata')setTimeout(()=>{lumM[1].color.setScalar(.22);banner('Il ballo è finito');sfx('bell');msg('Oltre l\'arco in fondo comincia la strada per il Salento.',7)},900);
  if(e.type=='leucasia'){P.inv=99;quandoLibero(5200,()=>scena('finale',()=>ending()))}
  if(e.type=='pizzomunno')quandoLibero(5600,()=>scena('pizzomunno',()=>{banner('Aspetterà ancora');msg('Cristalda è sulla spiaggia. Oltre l\'arco comincia la strada degli ulivi.',7)}));
  setTimeout(()=>trova(REL_BOSS[e.type]),e.type=='leucasia'?700:2600)}}
function takeHit(e,dm,o={}){ // o: fury, src(posizione), aoe
 if(P.st=='dead'||P.st=='exec'||P.st=='rest'||mode!='play')return;
 const sx=o.src?o.src.x:e.p.x,sz=o.src?o.src.z:e.p.z,a=Math.atan2(sx-P.p.x,sz-P.p.z);
 if(P.inv>0||(P.st=='dodge'&&P.t<P.dd*.8&&!o.fury))return;if(P.sale>now)dm*=.7;
 const g=I.guard&&(P.st=='guard'||P.st=='move')&&Math.abs(angd(P.yaw,a))<1.9;
 if(g&&now-I.gT<mx.win()*(I.gT-I.lastG<.22?.55:1)){ // parata perfetta
  sfx('perfect');hitstop=.09;shake=Math.max(shake,.22);const m=P.mid(1.25);m.x+=Math.sin(a)*.6;m.z+=Math.cos(a)*.6;burst(m,24,0xfff0c0,8,.35);burst(m,8,0x9fe6ff,4,.5);P.flash(0x9fd8ff,.7);P.yaw=a;P.fab=Math.min(300,P.fab+9);P.stm=Math.min(mx.st(),P.stm+8);I.gT=now-.02;
  if(o.shot){o.shot.own=true;o.shot.v.multiplyScalar(-1.6);o.shot.l=2}
  else{addSg(e,o.fury?52:21*(e.d.boss?1.15:1));e.show=2;const last=e.a&&e.hi>=e.a.hits.length;if(e.st=='atk'&&(last||!e.d.boss&&!e.d.heavy)&&!e.d.boss){e.set('hit');e.cd=.7}}
  return'p'}
 if(g&&!o.fury){const v=dm*.5;P.hp-=v;P.reg=Math.min(mx.hp()-P.hp,P.reg+v);P.stm-=dm*.85+(o.rompi?42:0);P.stD=.8;sfx('block');shake=Math.max(shake,.15);moveBody(P.p,-Math.sin(a)*.35,-Math.cos(a)*.35,.35);const m=P.mid(1.2);m.x+=Math.sin(a)*.5;m.z+=Math.cos(a)*.5;burst(m,9,0xffb060,4);if(P.stm<=0){P.stm=0;P.set('hit');P.hl=1.05;msg('Guardia spezzata')}}
 else{P.hp-=dm;P.reg=0;sfx('hurt');hitstop=.07;shake=Math.max(shake,.5);P.yaw=a;P.set('hit');P.hl=.42;P.inv=.35;P.flash(0xff2010,.8);burst(P.mid(),12,0xc01810,4);moveBody(P.p,-Math.sin(a)*.7,-Math.cos(a)*.7,.35);$('hurt').style.opacity=.9}
 if(P.hp<=0)death()}
function death(){P.hp=0;P.set('dead');S.deaths++;S.lost=S.tears?{x:P.p.x,z:P.p.z,n:S.tears}:null;S.tears=0;mus.on=null;sfx('bell');banner('La controra ti ha preso',3.2);save()}
function respawn(){P.pepe=P.sale=0;const f=focare[S.fire],[rx,rz]=[[0,-1.8],[1.4,-1.2],[-1.4,-1.2],[1.8,0],[-1.8,0],[1.3,1.3],[-1.3,1.3],[0,1.8]].map(([a,b])=>[f.x+a,f.z+b]).find(q=>inWalk(...q))||[f.x,f.z-1.8];place(rx,rz,f.yaw||0);refill();spawn();updLost()}
function place(x,z,y){P.p.set(x,quota(x,z),z);P.p.pr=null;cf.set(x,P.p.y+1.5,z);P.yaw=cy=y;cp=.24;P.set('move');P.sp=0;P.inv=1}
function refill(){P.hp=mx.hp();P.reg=0;P.stm=mx.st();P.oil=S.oil;P.oilC=0;P.dur=100;P.fab=Math.max(P.fab,100);setBlade(P.rg,S.w)}
function upPlayer(dt){P.t+=dt*(P.st=='atk'?P.asp:1);P.inv=Math.max(0,P.inv-dt);P.stD-=dt;if(P.stD<=0&&P.st!='atk')P.stm=Math.min(mx.st(),P.stm+dt*(I.guard?20:46)*(haRel('remo')?1.15:1));if(P.reg>0&&P.reg>.1)P.reg=Math.max(0,P.reg-dt*2.2);
 if(P.st=='dead'&&P.t>3.5){respawn();return}const m=Math.min(1,Math.hypot(I.x,I.y));P.lit=false;let tgS=0;P.back=1;
 if(P.st=='atk'){const a=P.a;if(a.charge&&!P.rel){if(P.t>=a.charge){P.t=a.charge;P.chg+=dt;if(P.chg>=.4&&!P.cr){P.cr=1;sfx('charge');P.flash(0xffc070,1);P.rg.bladeMat.emissive.set(0x9a5a20)}if(!I.heavy||P.chg>1.1)P.rel=true}}else P.cr=0;
  if(P.a.art)P.rg.bladeMat.emissive.set(0x2a7f96);
  const t=near(8,(e)=>Math.abs(angd(P.yaw,dir(P,e)))<.6);P.adv(dt,t?dist(P,t)-(1+t.scale*.35):99);
  while(P.hi<a.hits.length&&P.t>=a.hits[P.hi].t-.06*(P.sw==P.hi?0:1)){if(P.sw!==P.hi||P.swA!==a){P.sw=P.hi;P.swA=a;sfx('swing',WEAPONS[S.w].sp)}if(P.t<a.hits[P.hi].t)break;strike(a.hits[P.hi]);P.hi++;P.sw=-1}
  if(P.t>=a.dur){P.set('move')}else if(I.buf=='dodge'&&tryAct()){}else if(P.t>a.can&&!tryAct()&&P.st=='atk'&&(I.guard||m>.4&&P.t>a.can+.12))P.set(I.guard?'guard':'move')}
 else if(P.st=='move'||P.st=='guard'){
  if(!tryAct()){P.st=I.guard?'guard':'move';if(m>.12){const run=I.run&&P.stm>0&&!I.guard&&m>.6;tgS=I.guard?1.9:run?6.6:3.9*Math.max(.45,m);if(run){P.stm-=dt*11;P.stD=.25}const d=stickDir();moveBody(P.p,Math.sin(d)*tgS*dt,Math.cos(d)*tgS*dt,.35);
    if(lock&&!run){P.yaw+=angd(P.yaw,dir(P,lock))*(1-Math.exp(-dt*14));P.back=Math.cos(angd(P.yaw,d))<-.3?-1:1}else P.yaw+=angd(P.yaw,d)*(1-Math.exp(-dt*13));
    P.sd=(P.sd||0)+tgS*dt;if(P.sd>1.7){P.sd=0;sfx('step')}}
   else if(lock)P.yaw+=angd(P.yaw,dir(P,lock))*(1-Math.exp(-dt*12))}}
 else if(P.st=='dodge'){const u=P.t/P.dd,v=P.ds*(u<.75?1.05-u*.5:.35);moveBody(P.p,Math.sin(P.da)*v*dt,Math.cos(P.da)*v*dt,.35);if(lock&&!P.roll)P.yaw+=angd(P.yaw,dir(P,lock))*(1-Math.exp(-dt*12));if(P.t>=P.dd)P.set('move')}
 else if(P.st=='heal'){if(!P.hd&&P.t>.5){P.hd=1;P.oil--;P.hp=Math.min(mx.hp(),P.hp+mx.hp()*.42);P.reg=0;sfx('heal');burst(P.mid(),16,0xd7c25a,2,.8,-2)}if(m>.12){const d=stickDir();tgS=1.4;moveBody(P.p,Math.sin(d)*tgS*dt,Math.cos(d)*tgS*dt,.35)}if(P.t>.95){P.set('move')}}
 else if(P.st=='usa'){if(!P.hd&&P.t>.32){P.hd=1;applicaUso()}if(m>.12){const d=stickDir();tgS=1.8;moveBody(P.p,Math.sin(d)*tgS*dt,Math.cos(d)*tgS*dt,.35)}if(P.t>.62)P.set('move')}
 else if(P.st=='grind'){if((P.t*5|0)!=(P.gi|0)){P.gi=P.t*5|0;P.dur=Math.min(100,P.dur+9);sfx('grind');P.rg.weapon.updateWorldMatrix(true,false);burst(P.rg.weapon.localToWorld(new V3(0,0,.5)),7,0xffc860,3.5,.3)}if(P.t>.35&&(m>.4||I.guard||I.buf)||P.dur>=100&&P.t>.3)P.set('move')}
 else if(P.st=='hit'){if(P.t>P.hl)P.set('move')}
 else if(P.st=='exec'){const e=P.ex;if(!P.exd&&P.t>.5){P.exd=1;const dm=WEAPONS[S.w].dmg*mx.dm()*(e.d.boss?6.5:7);sfx('stag');sfx('hit');hitstop=.16;shake=.7;burst(e.mid(1.1),40,e.type=='tarantata'?0xd03020:0xffe0b0,8,.6);e.hp-=dm;e.num=dm;e.show=3;P.fab=Math.min(300,P.fab+40);P.reg=0;if(e.hp<=0)die(e)}if(P.t>1.45){if(e.st!='dead'){e.exec=false;if(e.st!='phase')e.set('move');e.cd=.8;e.ai='chase'}P.set('move');P.inv=.4}}
 if(P.st!='heal'&&P.st!='usa')P.hd=0;if(!(P.st=='atk'&&(P.cr||P.a.art||P.chg>=.4)))P.rg.bladeMat.emissive.setScalar(0);
 P.sp+=(tgS-P.sp)*(1-Math.exp(-dt*14));P.suolo(dt);P.pose(dt)}

// ---------- IA ----------
function alert1(e){e.ai='chase';e.cd=.35;for(const o of E)if(o!=e&&o.ai=='idle'&&!o.d.boss&&dist(o,e)<6&&!e.d.boss)o.ai='chase'}
function upEnemy(e,dt){if(e.st=='dead'){e.t+=dt;if(e.t<4){e.sp=0;e.pose(dt);if(e.t>2.2)e.aff+=dt*.5;e.suolo(dt)}else e.rg.root.visible=false;return}
 const d=dist(e,P);const vis=d<60;e.rg.root.visible=vis;if(!vis)return;
 e.show-=dt;e.inv=Math.max(0,(e.inv||0)-dt);e.sgT-=dt;if(e.sgT<0&&!e.rdy)e.sg=Math.max(0,e.sg-dt*e.d.stag*.09);if(e.rdy>0){e.rdy-=dt;if(e.rdy<=0){e.rdy=0;e.sg=e.d.stag*.55}}
 const a=dir(e,P),fast=(e.ph2?1.1:1)*(e.f3?1.16:e.lit?1.1:1);e.t+=dt*(e.st=='atk'?e.asp:1);let v=0,mvA=a;e.back=1;
 if(e.d.boss&&!e.lit&&e.type!='tarantata'&&e.hp<e.max*(e.type=='leucasia'?.68:.5)&&e.st=='move'&&boss==e){e.lit=true;e.set('phase');e.inv=1.4;shock(e.p,5,e.type!='cavaliere'?0x7fe0ff:0xff8a3c);e.flash(e.type!='cavaliere'?0x2090c0:0xff6020,1.5);if(e.type=='pizzomunno')msg('Le catene tornano a tendersi: qualcuno, dal fondo, tira.',4);if(e.type=='leucasia'){e.gal=1;msg('Leucasia canta, e il mare sale sul promontorio.',4)}if(e.type=='dama'){e.gal=1;msg('Dalle segrete sale un galoppo.',4)}}
 if(e.type=='leucasia'&&e.lit&&!e.f3&&e.hp<e.max*.34&&e.st=='move'&&boss==e){e.f3=true;e.set('phase');e.inv=1.6;shock(e.p,8,0xfff0b8);e.flash(0xffd070,1.5);sfx('bell',2);msg('«Non farlo ripartire.» Il batacchio batte da solo.',4.5)}
 if(e.exec){}
 else if(e.st=='phase'){if(e.t>(e.ph2?2.8:1.1)){e.set('move');e.cd=.2}}
 else if(e.st=='groggy'){if(e.t>4.6)e.set('move')}
 else if(e.st=='hit'){if(e.t>.5)e.set('move')}
 else if(e.st=='guard'){e.gd-=dt;e.yaw+=clamp(angd(e.yaw,a),-dt*3.2,dt*3.2);v=e.d.spd*.3;mvA=a+e.side*PI/2;if(e.gd<=0||P.st=='dead'){e.set('move');e.cd=.1}}
 else if(e.st=='atk'){const A=e.a,h=A.hits[e.hi];duranteMossa(e,A,d,a,dt);if(h&&e.t<h.t-.16)e.yaw+=clamp(angd(e.yaw,a),-dt*(e.hi?4.2:5.5),dt*(e.hi?4.2:5.5));e.adv(dt,d-(.9+e.scale*.55));
  while(e.hi<A.hits.length&&e.t>=A.hits[e.hi].t){const h=A.hits[e.hi++];const dm=e.d.dmg*(h.m||1)*e.dk*(e.ph2?1.1:1);
   if(h.finta)continue;if(h.cav){cavalcata(e,dm);continue}if(h.fx){effetto(e,h.fx,dm);if(h.solo)continue}
   if(h.proj){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(h.masso?.62:.27,h.masso?0:1),h.masso?new THREE.MeshLambertMaterial({color:0xe6dcc6,flatShading:true}):new THREE.MeshBasicMaterial({color:0xfff2ea,fog:false}));m.position.copy(e.mid(1.5));scene.add(m);const q=P.mid(1.1).sub(m.position).normalize(),n=h.fan||1;for(let i=0;i<n;i++){const w=h.giro?i/n*2*PI+(e.hi%2)*.31:(i-(n-1)/2)*.3,c=Math.cos(w),s=Math.sin(w),k=i?m.clone():m;if(i)scene.add(k);shots.push({m:k,v:new V3(q.x*c+q.z*s,h.giro&&i?0:q.y,q.z*c-q.x*s).multiplyScalar(h.giro?9:13),l:3,dm:dm*.8,e})}sfx('swing',1.8);continue}
   sfx('swing',e.scale>1.25?.55:.85);const r=e.d.reach*(h.aoe?1.3:1);if(h.aoe)shock(e.p,r,A.fury?0xff4a32:0xffc890);
   if(d-.3<r&&Math.abs(angd(e.yaw,a))<(h.arc||1))takeHit(e,dm,{fury:A.fury,aoe:h.aoe,rompi:h.rompi});if(e.st!='atk')break}
  if(e.st=='atk'&&e.t>=A.dur){e.set('move');e.cd=rr(...e.d.cd)/fast*(e.f3?.8:1);e.side=rnd()<.5?1:-1;if(e.balzo){e.balzo=0;e.cd=rr(.05,.5)}else if(A.poi&&rnd()<A.poi&&d<6&&P.st!='hit')e.cd=0}}
 else{e.cd-=dt;
  if(e.ai=='idle'){if(!e.d.boss&&P.st!='dead'){const f=Math.abs(angd(e.yaw,a));if(d<(f<1.1?12:P.sp>5?6:2.6)&&Math.abs(P.p.z-e.p.z)<14&&Math.abs(P.p.y-e.p.y)<3.5&&(P.p.z<118||e.p.z>118||inV(P.p.z)))alert1(e)}}
  else if(e.ai=='home'){const h=Math.atan2(e.hx-e.p.x,e.hz-e.p.z),q=Math.hypot(e.hx-e.p.x,e.hz-e.p.z);if(q<.6){e.ai='idle';e.yaw=e.hy;e.hp=e.max}else{e.yaw+=angd(e.yaw,h)*Math.min(1,dt*6);v=e.d.spd;mvA=h}}
  else if(P.st=='dead'){e.cd=1}
  else{if(!e.d.boss&&Math.hypot(P.p.x-e.hx,P.p.z-e.hz)>32)e.ai='home';
   e.yaw+=clamp(angd(e.yaw,a),-dt*6,dt*6);const busy=E.filter(o=>o!=e&&o.st=='atk').length;
   if(reazioni(e,d,dt)){}else if(e.cd<=0&&P.st!='hit'&&(e.d.boss||busy<2&&now-ultAtk>.45)){const A=scegliMossa(e,d,a);if(A)attacca(e,A,fast);else e.mem.length=Math.min(e.mem.length,1)}
   if(e.st=='move'){const pr=e.d.pref;if(d>pr+.3||e.cd<=0&&d>pr-.6){v=e.d.spd*(e.d.boss&&d>7?1.7:d>7?1.25:1)*fast;}else if(d<pr*.6){v=e.d.spd*.6;mvA=a+PI;e.back=-1}else{v=e.d.spd*.38;mvA=a+e.side*PI/2}}}}
 if(v){let ax=Math.sin(mvA)*v*dt,az=Math.cos(mvA)*v*dt;const ox=e.p.x,oz=e.p.z;moveBody(e.p,ax,az,.35*e.scale);if(Math.hypot(e.p.x-ox,e.p.z-oz)<v*dt*.35){e.sc+=dt;const s=mvA+e.side*1.5;moveBody(e.p,Math.sin(s)*v*dt,Math.cos(s)*v*dt,.35*e.scale);if(e.sc>1){e.side*=-1;e.sc=0}}}
 for(const o of E)if(o!=e&&o.st!='dead'){const q=dist(o,e),mn=.5*(o.scale+e.scale);if(q<mn&&q>.01){const k=(mn-q)*.5;moveBody(e.p,(e.p.x-o.p.x)/q*k,(e.p.z-o.p.z)/q*k,.35)}}
 const mn=.4+.42*e.scale;if(d<mn&&P.st!='dodge'&&d>.01){const k=mn-d;moveBody(P.p,(P.p.x-e.p.x)/d*k,(P.p.z-e.p.z)/d*k,.35)}
 e.sp+=(v-e.sp)*(1-Math.exp(-dt*10));e.suolo(dt);e.pose(dt)}
function upShots(dt){for(const s of shots){if(effettiVivi(s,dt))continue;
  if(s.cav){if(s.e.st=='dead')s.dead=true;s.r.material.opacity=s.w>0?.25+.2*Math.sin(s.w*22):Math.min(.3,s.l*.3);
   if(s.w>0){s.w-=dt;if(s.w<=0){s.m.visible=true;sfx('boom')}}else{s.l-=dt;s.m.position.addScaledVector(s.v,dt);s.m.position.y=(s.y0??27)+Math.abs(Math.sin(s.l*13))*.3;s.m.rotation.x=Math.sin(s.l*13)*.09;if(rnd()<.3)burst(s.m.position,1,0x8fe6ff,1.5,.4,0);
    if(!s.hit&&Math.hypot(s.m.position.x-P.p.x,s.m.position.z-P.p.z)<(s.rg||1.25)){const inv=P.inv>0||P.st=='dodge';takeHit(s.e,s.dm,{src:{x:s.m.position.x-s.v.x*.1,z:s.m.position.z-s.v.z*.1}});if(!inv)s.hit=true}}
   if(s.l<=0||s.dead){togli(s);s.r.material.dispose()}continue}
  s.l-=dt;s.m.position.addScaledVector(s.v,dt);if(rnd()<.4)burst(s.m.position,1,s.own?0x9fe6ff:0xffd0c0,1,.3,0);
  if(s.own){if(s.m.position.distanceTo(s.e.mid(1.3))<1.3){s.dead=true;hurt(s.e,14*mx.dm(),20)}}
  else if(s.m.position.distanceTo(P.mid(1.1))<.75){const r=takeHit(s.e,s.dm,{src:{x:s.m.position.x-s.v.x*.2,z:s.m.position.z-s.v.z*.2},shot:s});if(r!='p'&&!(P.st=='dodge'))s.dead=true}
  if(inS(s.m.position.z)&&SEG.via(s.m.position.x,s.m.position.z).d>-.1)s.dead=true;
  if(s.l<=0||s.dead)togli(s)}shots=shots.filter(s=>s.l>0&&!s.dead)}

// ---------- mondo vivo: oggetti, focare, boss ----------
// ampolla d'olio e goccia: figure diverse dalle pagine e dagli oggetti chiave
const BVC=new THREE.MeshBasicMaterial({vertexColors:true,fog:false}),AMP3=new Geo().add(sph(.17,10),0xe9c94a,[0,0,0],[0,0,0],[1,1.05,1],.1).add(cyl(.06,.09,.16,8),0xf6e6a0,[0,.2,0]).add(cyl(.055,.055,.09,7),0x8a5a32,[0,.32,0]).add(new THREE.TorusGeometry(.09,.02,4,10),0xf6e6a0,[.15,.13,0]).mesh(BVC,false),LAC3=new Geo().add(sph(.14,9),0x8fdcff,[0,0,0],[0,0,0],[1,1,1],.12).add(new THREE.ConeGeometry(.125,.26,9),0xc4f0ff,[0,.19,0]).mesh(BVC,false);
const FRI3=new Geo().add(new THREE.TorusGeometry(.15,.075,6,12),0xc98f4e,[0,0,0],[PI/2,0,0],[1,1,.8],.14).add(new THREE.TorusGeometry(.15,.05,5,12),0xe6bd7c,[0,.045,0],[PI/2,0,0],[1,1,.6],.12).mesh(BVC,false),PEP3=new Geo().add(new THREE.ConeGeometry(.07,.34,7),0xd2281c,[0,0,0],[0,0,1.5],[1,1,1],.08).add(new THREE.ConeGeometry(.06,.28,7),0xb81f18,[.05,.02,.12],[0,.7,1.6]).add(cyl(.015,.015,.12,4),0x5f7350,[.2,.02,0],[0,0,1.2]).mesh(BVC,false),SAL3=new Geo().add(sph(.16,8),0xe6dcc6,[0,.06,0],[0,0,0],[1,.85,1],.08).add(cyl(.1,.05,.1,8),0xb9a784,[0,.22,0]).add(ico(.05),0xffffff,[.2,-.04,.05]).add(ico(.04),0xffffff,[.16,-.05,.16]).mesh(BVC,false);
// braci: una focara spenta si deve vedere da lontano, anche al buio
for(const f of focare){f.br=new THREE.Group();const m=new THREE.SpriteMaterial({map:lumM[0].map,color:0xff7a30,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false});for(const[y,s]of[[.55,2.4],[.35,.9]]){const q=new THREE.Sprite(m);q.position.y=y;q.scale.setScalar(s);f.br.add(q)}f.br.m=m;f.br.position.set(f.x,f.y,f.z);scene.add(f.br)}
const FIGO={oil:AMP3,tears:LAC3,frisella:FRI3,pepe:PEP3,sale:SAL3},COLO={oil:0xe9c94a,tears:0x8fdcff,frisella:0xffc878,pepe:0xff6a4a,sale:0xffffff};
// poggiati a terra, con un alone del loro colore per trovarli da lontano
const items=ITEMS.map(([x,z,k],i)=>{const m=new THREE.Group(),f=FIGO[k].clone(),y=quota(x,z),l=new THREE.Mesh(new THREE.CircleGeometry(.55,18).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:COLO[k],transparent:true,opacity:.3,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));f.scale.setScalar(1.35);f.position.y=k=='oil'?.24:k=='tears'?.18:.12;if(k=='oil')f.rotation.set(0,0,1.25);l.position.y=.05;m.add(f,l);m.l=l;m.rotation.y=i*1.7;m.position.set(x,y,z);scene.add(m);return{m,x,y,z,k,i}});
const lost=new THREE.Mesh(new THREE.OctahedronGeometry(.24),new THREE.MeshBasicMaterial({color:0xff6a5a,fog:false}));scene.add(lost);
const updLost=()=>{lost.visible=!!(S&&S.lost);if(S&&S.lost)lost.position.set(S.lost.x,quota(S.lost.x,S.lost.z)+.9,S.lost.z);items.forEach(q=>q.m.visible=!(S&&S.items.includes(q.i)))};updLost();
let actNow=null;const D2=(x,z)=>Math.hypot(P.p.x-x,P.p.z-z);
const TIPS=[[-662,()=>isT()?'Levetta per muoverti, trascina a destra per guardare. Colpo e Forte per attaccare.':`${lab('light')}: Colpo. ${lab('heavy')}: Forte, tieni premuto per caricarlo. ${lab('dodge')}: Schiva.`],[-647,()=>isT()?'Premi Guardia un attimo prima del colpo nemico: è la parata perfetta.':`Premi ${lab('guard')} un attimo prima del colpo nemico: è la parata perfetta.`],[-622,()=>'Se pari in ritardo perdi vita chiara: colpisci subito per riprenderla.'],[-604,()=>(isT()?'Mira':lab('lock'))+` blocca lo sguardo sul nemico, ${isT()?'uno scatto col dito':dev=='pad'?'la levetta destra':'la rotella o uno scatto del mouse'} passa a un altro. Da dietro, Colpo è fatale su chi non ti ha visto.`]];let tipI=0;
function world(){let a=null;if(P.st!='dead'&&P.st!='rest'){
  if(!boss){let m=2.6;for(const l of PAG){const d=D2(l.x,l.z);if(d<6)aggiungi(l);if(d<m){m=d;a={t:l.t,f:()=>msg(l.m,10)}}}}
  focare.forEach((f,i)=>{if(D2(f.x,f.z)<2.3&&!boss)a={t:S.seen[i]?'Riposa alla focara':'Accendi la focara',f:()=>rest(i)}});
  if(!boss)for(const c of CUNICOLI)if(D2(c.x,c.z)<2.4&&(!c.boss||S.boss[c.boss]))a={t:c.t,f:()=>viaggia(c)};
  a=vicinoGente()||vicinoRel()||a;
  for(const q of items)if(q.m.visible&&D2(q.x,q.z)<1.7)a={t:q.k=='oil'?'Prendi l\'ampolla':q.k=='tears'?'Raccogli le lacrime':'Raccogli: '+USI[q.k].n.toLowerCase(),f:()=>{S.items.push(q.i);q.m.visible=false;sfx('pick');if(q.k=='oil'){S.oil++;P.oil++;msg('Un\'ampolla d\'olio in più.')}else if(q.k=='tears'){S.tears+=220;msg('220 lacrime d\'ulivo.')}else{dai(q.k);msg(USI[q.k].n+'. '+USI[q.k].d,5)}save()}};
  if(S.lost&&D2(S.lost.x,S.lost.z)<1.6){S.tears+=S.lost.n;msg('Hai ripreso '+S.lost.n+' lacrime.');S.lost=null;updLost();sfx('pick')}
  if(tipI<TIPS.length&&inP(P.p.z)&&P.p.z>TIPS[tipI][0])msg(TIPS[tipI++][1](),5.5);
  if(!boss){if(!S.boss.cavaliere&&P.p.z>127.4&&P.p.z<160)startBoss('cavaliere');if(!S.boss.tarantata&&P.p.z>235.6&&P.p.z<400)startBoss('tarantata');if(!S.boss.pizzomunno&&inV(P.p.z)&&Math.hypot(P.p.x,P.p.z-2236)<13.2)startBoss('pizzomunno');if(!S.boss.leucasia&&inO(P.p.z)&&Math.hypot(P.p.x,P.p.z-1213)<13)startBoss('leucasia');if(!S.boss.dama&&inP(P.p.z)&&Math.hypot(P.p.x,P.p.z+402)<12.6)startBoss('dama')}}
 actNow=a;const b=$('act');b.hidden=!a;if(a)b.textContent=a.t+(isT()?'':` (${lab('act')})`)}
// Il cunicolo unisce il castello di Peschici e l'uliveto; finche' la Dama e' viva, dall'uliveto si esce al trabucco
const CUNICOLI=[{x:PES.cunicolo[0],z:PES.cunicolo[1],boss:'dama',t:'Scendi nelle segrete',sc:'segrete',a:()=>[SEG.su[0],SEG.su[1]+1.6,0,'Segrete del castello']},
 {x:SEG.su[0],z:SEG.su[1],t:'Risali nel cortile',a:()=>[PES.cunicolo[0]+2,PES.cunicolo[1],PI/2,'Castello di Peschici']},
 {x:SEG.giu[0],z:SEG.giu[1],t:'Prendi la strada di Vieste',sc:'vieste',a:()=>[0,1998.4,0,'Vieste']},
 {x:0,z:1996.4,t:'Torna a Kàlena',a:()=>S.boss.dama?[SEG.giu[0],SEG.giu[1]-1.6,PI,'Cripta di Kàlena']:[focare[4].x,focare[4].z-1.8,focare[4].yaw,focare[4].n]},
 {x:VIE.uscita[0],z:VIE.uscita[1],boss:'pizzomunno',t:'Prendi la strada degli ulivi',sc:'uliveto',a:()=>[0,-7,0,focare[0].n]},
 {x:0,z:-9,t:'Prendi la strada di Vieste',sc:'vieste',a:()=>S.boss.pizzomunno?[VIE.uscita[0]+1.6,VIE.uscita[1]-1.2,2.2,'Spiaggia del Pizzomunno']:[0,1998.4,0,'Vieste']},
 {x:0,z:266,boss:'tarantata',t:'Prendi la strada del Salento',sc:'otranto',a:()=>[0,1000.6,0,'Otranto']},
 {x:0,z:996.4,t:'Torna alla scogliera',a:()=>[0,262.5,PI,'Scogliera del trabucco']}];
// Nella galleria la cavalcata passa a intervalli: il centro e' suo, nelle nicchie si e' al sicuro
const OMBRA={p:new V3(),d:{stag:1e9},st:'move',sg:0,rdy:0,scale:1,a:null};let galT=1.2,galM=0;
function galleria(dt){const[z0,z1]=SEG.gal;if(!inS(P.p.z)||P.st=='dead'||P.st=='rest'||P.p.z<z0||P.p.z>z1){galT=1.2;return}galT-=dt;if(galT>0)return;galT=8.6;if(!galM){galM=1;msg('La terra trema: riparati in una nicchia!',4)}
 for(let k=0;k<2;k++){const m=CAV.m.clone();m.visible=false;m.rotation.y=PI;m.position.set(0,SEG.Y,z1+2+k*3.6);scene.add(m);const s={cav:1,m,y0:SEG.Y,rg:1.9,v:new V3(0,0,-17),w:2.3,l:(z1+2+k*3.6-z0)/17,dm:34,e:OMBRA};s.r=new THREE.Mesh(CAV.r,new THREE.MeshBasicMaterial({color:0x58c8ff,transparent:true,opacity:0,depthWrite:false,fog:false}));s.r.position.set(0,SEG.Y+.05,(z0+z1)/2);s.r.scale.set(1.7,1,k?.001:z1-z0);scene.add(s.r);shots.push(s)}sfx('charge');sfx('boom');shake=Math.max(shake,.45)}
function viaggia(c){if(c.sc)return scena(c.sc,()=>viaggia({a:c.a}));const[x,z,y,n]=c.a();lock=null;shots.forEach(s=>togli(s));shots=[];place(x,z,y);banner(n);sfx('bell');save()}
function interact(){if(actNow&&(P.st=='move'||P.st=='guard')){const f=actNow.f;actNow=null;f()}}
function startBoss(t){boss=E.find(e=>e.type==t);if(!boss)return;gates[VARCO[t][0]]=false;boss.ai='chase';boss.cd=1.3;lock=boss;mus.on={cavaliere:1,tarantata:2,dama:5,leucasia:6,pizzomunno:7}[t];$('boss').hidden=false;$('boss').firstElementChild.textContent=boss.d.n;sfx('bell');if(t=='dama')msg('«Padre, è ancora lontana la Grotta dell\'Angelo?»',5);if(t=='pizzomunno')msg('«Cristalda? No. Sono passi, e il mare non cammina.»',5);if(t=='leucasia')msg('«Resta ad ascoltare. Il sole è rimasto.»',5)}
function rest(i){S.seen[i]=true;S.fire=i;P.set('rest');lock=null;refill();spawn();save();sfx('heal');mode='fire';drawFire();show('fire');liberaMouse()}
const LV={v:['Vita','Più salute'],r:['Fiato','Più stamina'],f:['Forza','Più danno'],t:['Mestiere','Recuperi più vita in guardia, parata perfetta più ampia']};
function weaponBtns(el,cb){el.innerHTML=Object.entries(WEAPONS).map(([k,w])=>`<button data-w="${k}" class="${S&&S.w==k?'sel':''}"><b>${w.n}</b><span>${w.d}</span></button>`).join('');el.onclick=e=>{const b=e.target.closest('[data-w]');if(b)cb(b.dataset.w)}}
function drawFire(){const c=cost();$('fi').textContent=focare[S.fire].n+'. Livello '+(total()+1)+'.';let n=0,sp=0;for(;;){const k=costoN(total()+n);if(sp+k>S.tears)break;sp+=k;n++}
 $('lac').innerHTML=`<p><span>Le tue lacrime: <b>${S.tears}</b></span><span>Prossimo livello: <b>${c}</b></span></p><div class="bar"><i style="width:${Math.min(100,S.tears/c*100)}%"></i></div><span class="m">${n?`Bastano per ${n==1?'un livello':n+' livelli'}: scegli cosa migliorare.`:`Te ne mancano ${c-S.tears}: si raccolgono sconfiggendo i nemici.`}</span>`;$('lv').innerHTML=Object.entries(LV).map(([k,[n,d]])=>`<button data-k="${k}" ${S.tears<c?'disabled':''}><b>${n} ${S.lv[k]+1}</b><i>${c} lacrime</i><span>${d}</span></button>`).join('');weaponBtns($('wp'),w=>{S.w=w;refill();save();drawFire()})}
$('lv').onclick=e=>{const b=e.target.closest('[data-k]'),c=cost();if(b&&S.tears>=c){S.tears-=c;S.lv[b.dataset.k]++;refill();save();sfx('pick');drawFire()}};
function ending(att=3500){show('');mode='end';$('hud').hidden=true;$('pad').style.display='none';const m=S.time/60|0;$('ei').textContent=`Il batacchio torna alla campana. Due rintocchi risalgono la Puglia, da Leuca al Gargano, e dietro le imposte qualcuno si stiracchia. Ci hai messo ${m} minuti e sei caduto ${S.deaths} ${S.deaths==1?'volta':'volte'}.`;setTimeout(()=>{show('end')},att)}
// Partita già finita: si riparte dalla schermata finale, da cui si può ricominciare
function riprendiFine(){audio();spawn();updLost();place(0,1204,0);refill();camera.position.set(0,17,1190);ending(0)}

// ---------- interfaccia ----------
let msgT=0,banT=0;function msg(t,s=3){$('msg').textContent=t;$('msg').style.opacity=1;msgT=s}
function banner(t,s=2.6){$('ban').firstElementChild.textContent=t;$('ban').style.opacity=1;banT=s}
const pv=new V3(),fabs=[...document.querySelectorAll('#fab b')],txt=(el,s)=>{if(el.textContent!==s)el.textContent=s};
function proj(o,h){pv.set(o.p.x,o.p.y+h*o.scale,o.p.z).project(camera);return pv.z<1}
// Ampolle disegnate: piene, vuote, e quella che si riempie colpendo
let ampK='';function ampolle(){const n=Math.max(S.oil,P.oil),q=P.oil<1?Math.round(P.oilC/5)*5:0,k=n+'|'+P.oil+'|'+q;if(k==ampK)return;ampK=k;const el=$('amp');el.setAttribute('aria-label',`Olio: ${P.oil} ampolle su ${n}`);
 const F='M7.5 7V9.5C4 11 2 14 2 17.5 2 22 5.5 25 10 25S18 22 18 17.5C18 14 16 11 12.5 9.5V7Z';
 el.innerHTML=Array.from({length:n},(_,i)=>{const v=i<P.oil?100:i==0?q:0;return`<svg viewBox="0 0 20 27" class="${v?'':'vuota'}"><path class="v" d="${F}"/>${v?`<path class="o" d="M10 11.6C6 12.4 3.6 14.8 3.6 17.6 3.6 21 6.3 23.4 10 23.4S16.4 21 16.4 17.6C16.4 14.8 14 12.4 10 11.6Z" style="clip-path:inset(${100-v}% 0 0 0)"/>`:''}<path class="t" d="M7 2.5H13V7H7Z"/></svg>`}).join('')+`<b>${P.oil}</b>`}
function hud(dt){const M=mx.hp();$('hpF').style.width=P.hp/M*100+'%';$('hpG').style.width=(P.hp+P.reg)/M*100+'%';$('stF').style.width=Math.max(0,P.stm)/mx.st()*100+'%';$('tl').firstElementChild.style.width=Math.min(100,62+S.lv.v*4)+'%';
 fabs.forEach((b,i)=>{const v=clamp(P.fab-i*100,0,100);b.firstElementChild.style.width=v+'%';b.className=v>=100?'f':''});ampolle();disegnaUso();pagine(dt);if(relT>0&&(relT-=dt)<=0)$('rel').hidden=true;txt($('dur'),'Filo '+(P.dur|0)+'%');$('dur').style.color=P.dur<25?'#ff9a80':'';txt($('tears'),S.tears+' lacrime');
 document.querySelector('.b[data-b=art]').classList.toggle('ok',P.fab>=100);
 if(boss){const b=$('boss').children;b[1].firstElementChild.style.width=Math.max(0,boss.hp/boss.max*100)+'%';b[1].classList.toggle('rdy',boss.rdy>0);b[2].firstElementChild.style.width=boss.sg/boss.d.stag*100+'%'}
 for(const e of E){const on=!e.d.boss&&e.st!='dead'&&(e.show>0||lock==e)&&proj(e,2.15);if(on){if(!e.el){e.el=document.createElement('div');e.el.className='eb';e.el.innerHTML='<span></span><div class="bar"><i></i></div>';$('ebs').append(e.el)}e.el.hidden=false;e.el.style.transform=`translate(${(pv.x+1)/2*innerWidth}px,${(1-pv.y)/2*innerHeight-26}px)`;e.el.lastChild.firstChild.style.width=e.hp/e.max*100+'%';e.el.lastChild.classList.toggle('rdy',e.rdy>0);txt(e.el.firstChild,e.show>0&&e.num?''+Math.round(e.num):'')}else if(e.el)e.el.hidden=true;if(e.show<=0)e.num=0}
 const l=lock&&lock.st!='dead'&&proj(lock,1.2);$('lk').hidden=!l;if(l)$('lk').style.transform=`translate(${(pv.x+1)/2*innerWidth}px,${(1-pv.y)/2*innerHeight}px)`;
 if(msgT>0&&(msgT-=dt)<=0)$('msg').style.opacity=0;if(banT>0&&(banT-=dt)<=0)$('ban').style.opacity=0;
 const h=$('hurt');const o=+h.style.opacity||0;h.style.opacity=Math.max(P.hp<M*.25&&P.st!='dead'?.35:0,o-dt*2)}

// ---------- telecamera ----------
const cf=new V3(0,1.5,-3);let cd=5;
function cam(dt){if(mode=='title'){const t=now*.05;const w=innerHeight>innerWidth;camera.position.set(Math.sin(t)*.8+(w?1.2:-1.5),1.1,126);camera.lookAt(w?-2.5:-3,w?5.5:5.2,150);return}
 if(mode=='intro'){camIntro(dt);return}
 if(mode=='end'){const t=now*.06;camera.position.lerp(new V3(Math.sin(t)*9,17,1190),.02);camera.lookAt(0,16,1238);return}
 if(mode=='dialogo'&&diaQ){camDia(dt);return}
 const por=innerHeight>innerWidth;
 if(lock){if(lock.st=='dead'||dist(P,lock)>22)lock=null;else{cy+=angd(cy,dir(P,lock)+(por?.13:.25))*(1-Math.exp(-dt*7));cp+=((lock.scale>1.3?(por?.3:.2):(por?.42:.29))-cp)*(1-Math.exp(-dt*4))}}
 const f=1-Math.exp(-dt*11);cf.x+=(P.p.x-cf.x)*f;cf.z+=(P.p.z-cf.z)*f;cf.y+=(P.p.y+(lock&&lock.scale>1.3?1.9:1.5)-cf.y)*f;
 let want=(por?6.4:5.1)+(lock&&lock.scale>1.3?1.3:0);if(P.st=='exec')want*=.72;if(P.st=='rest')want=4;
 const dx=-Math.sin(cy)*Math.cos(cp),dy=Math.sin(cp),dz=-Math.cos(cy)*Math.cos(cp);let ok=want;
 for(let r=.8;r<want;r+=.25){const x=cf.x+dx*r,z=cf.z+dz*r,y=cf.y+dy*r;let b=inP(z)?PES.ostacolo(x,y,z):inS(z)?SEG.ostacolo(x,y,z):inO(z)?SAL.ostacolo(x,y,z):inV(z)&&VIE.ostacolo(x,y,z);if(!inP(z)&&!inS(z)&&z<400)for(const c of cols)if(c.r>.8&&y<c.r*2&&(x-c.x)**2+(z-c.z)**2<(c.r*(y>c.r*.62+.7?.75:1)+.25)**2){b=true;break}
  if(z>160.6&&z<164.6&&(Math.abs(x)>2.4||y>4.4))b=true;if(z>=164&&z<192&&Math.abs(x)>6.7)b=true;if(z<120&&z>117&&Math.abs(x)>3.2&&y<3)b=true;if(b){ok=Math.max(.9,r-.35);break}}
 cd+=(ok-cd)*(1-Math.exp(-dt*(ok<cd?20:5)));const s=calm?0:shake*.13;
 camera.position.set(cf.x+dx*cd+rr(-s,s),Math.max(quota(cf.x+dx*cd,cf.z+dz*cd)+.3,cf.y+dy*cd+rr(-s,s)),cf.z+dz*cd);camera.lookAt(cf.x,cf.y+.1,cf.z)}
const usePost=()=>Post&&!isT()&&QL()>0;
function resize(){const w=innerWidth,h=innerHeight,q=QL(),pr=Math.max(.4,Math.min(devicePixelRatio||1,isT()?1.5:q>2?2:1.5)*(isT()?1:OPT.scala)*(q?1:isT()?.8:1));renderer.setPixelRatio(usePost()?Math.min(devicePixelRatio||1,1.5):pr);renderer.setSize(w,h,false);if(usePost())Post.size(w*pr,h*pr);else if(Post)Post.free();camera.aspect=w/h;camera.fov=h>w?66:56;if(h>w&&isT())camera.setViewOffset(w,h,0,h*.1,w,h);else camera.clearViewOffset();camera.updateProjectionMatrix()}
function disegna(){usePost()?Post.render(QL()):renderer.render(scene,camera)}
addEventListener('resize',resize);

// ---------- comandi ----------
const goTouch=()=>{if(!isT()){document.body.classList.add('touch');resize()}};if(matchMedia('(pointer:coarse)').matches)goTouch();
const pad=$('pad'),joy=$('joy'),knob=joy.firstElementChild,ptr={};
pad.addEventListener('pointerdown',e=>{e.preventDefault();const b=e.target.closest('[data-b]');try{pad.setPointerCapture(e.pointerId)}catch(_){}
 if(b){ptr[e.pointerId]={k:'b',b,x:e.clientX,y:e.clientY};b.classList.add('on');press(b.dataset.b)}
 else if(e.clientX<innerWidth*.45&&e.clientY>innerHeight*.3&&!Object.values(ptr).some(p=>p.k=='j')){ptr[e.pointerId]={k:'j',x:e.clientX,y:e.clientY};joy.style.left=e.clientX+'px';joy.style.top=e.clientY+'px'}
 else ptr[e.pointerId]={k:'c',x:e.clientX,y:e.clientY}});
pad.addEventListener('pointermove',e=>{const p=ptr[e.pointerId];if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;
 if(p.k=='j'){const m=Math.hypot(dx,dy),k=Math.min(1,m/52)/(m||1);I.x=dx*k;I.y=-dy*k;I.run=m>66;const c=Math.min(m,58)/(m||1);knob.style.transform=`translate(${dx*c}px,${dy*c}px)`;knob.style.background=I.run?'#e0b25c':''}
 else if(p.k=='c'){look(dx*.0062,dy*.0045);p.x=e.clientX;p.y=e.clientY}});
const pup=e=>{const p=ptr[e.pointerId];if(!p)return;delete ptr[e.pointerId];if(p.k=='b'){p.b.classList.remove('on');release(p.b.dataset.b)}if(p.k=='j'){I.x=I.y=0;I.run=false;knob.style.transform='';knob.style.background='';joy.style.left=joy.style.top=''}};
for(const n of['pointerup','pointercancel','lostpointercapture'])pad.addEventListener(n,pup);
function look(x,y,scatto=true){if(lock&&scatto){const t=performance.now()/1000;colpoV=colpoV*Math.exp(-(t-colpoT)*9)+x;colpoT=t;if(Math.abs(colpoV)>.32&&t-cambT>.4){cambia(Math.sign(colpoV));colpoV=0;cambT=t}x*=.3}cy-=x*OPT.sens;if(!lock)cp=clamp(cp+y*OPT.sens*(OPT.invY?-1:1),-.12,1.1)}
addEventListener('contextmenu',e=>e.preventDefault());
const kd={};let spT=0;
const axes=()=>{I.x=(kd.dx?1:0)-(kd.sx?1:0);I.y=(kd.su?1:0)-(kd.giu?1:0)};
const usa=d=>{if(dev!=d){dev=d;document.body.classList.toggle('pad',d=='pad');if(d=='pad')document.body.classList.remove('touch')}};
const azione=c=>{const k=KB();for(const a in k)if(k[a]==c)return a;if(c=='KeyI')return'diario'};
function giu(c){const a=azione(c);if(!a||kd[a])return;kd[a]=1;if(a=='dodge'){spT=now;if(mode=='play')press('dodge')}else if('su giu sx dx'.includes(a))axes();else press(a)}
function su(c){const a=azione(c);if(!a||!kd[a])return;kd[a]=0;if(a=='dodge')I.run=false;else if('su giu sx dx'.includes(a))axes();else release(a)}
addEventListener('keydown',e=>{if(cattura(e.code,'kb')){e.preventDefault();return}if(mode!='play'){menuKey(e);return}usa('kb');if(['Space','Tab','ArrowUp','ArrowDown','AltLeft'].includes(e.code))e.preventDefault();if(e.repeat)return;if(e.code=='Escape'||e.code=='KeyP'&&!azione('KeyP'))return pause();giu(e.code)});
addEventListener('keyup',e=>su(e.code));
let libT=-9;const liberaMouse=()=>{if(document.pointerLockElement){libT=performance.now();document.exitPointerLock()}};
const prendiMouse=()=>{if(isT()||dev=='pad'||document.pointerLockElement)return;try{const q=$('c').requestPointerLock();q&&q.catch&&q.catch(()=>{})}catch(_){}};
document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&mode=='play'&&dev=='kb'&&performance.now()-libT>400)pause()});
$('c').addEventListener('pointerdown',e=>{if(e.pointerType=='touch'){goTouch();return}if(mode!='play')return;usa('kb');if(document.pointerLockElement!=$('c'))prendiMouse()});
addEventListener('mousedown',e=>{if(cattura('Mouse'+e.button,'kb')){e.preventDefault();return}if(mode=='play'&&!isT()&&!e.target.closest('button')){e.preventDefault();giu('Mouse'+e.button)}});
addEventListener('mouseup',e=>su('Mouse'+e.button));
addEventListener('mousemove',e=>{if(mode=='play'&&!isT()&&(e.movementX||e.movementY)){if(Math.abs(e.movementX)+Math.abs(e.movementY)>2)usa('kb');look(e.movementX*.0026,e.movementY*.002)}});
// gamepad
addEventListener('wheel',e=>{if(mode=='play'&&lock&&e.deltaY)cambia(Math.sign(e.deltaY))},{passive:true});
const gb={};let levD=0,gpOn=false,gp=null,dgT=0,navT=0,navD='';
function rumble(ms,s,w){if(!OPT.vib||dev!='pad'||!gp||!gp.vibrationActuator)return;try{const q=gp.vibrationActuator.playEffect('dual-rumble',{duration:ms,strongMagnitude:s,weakMagnitude:w});q&&q.catch&&q.catch(()=>{})}catch(e){}}
function gamepad(dt){const g=(navigator.getGamepads?[...navigator.getGamepads()]:[]).find(p=>p&&p.connected&&p.buttons.length>5);gp=g;if(!g)return;padPS=/054c|dualsense|dualshock|playstation|sony/i.test(g.id);
 const ax=g.axes,dz=v=>{v=v||0;const a=Math.abs(v);return a<.16?0:Math.sign(v)*(a-.16)/.84},x=dz(ax[0]),y=-dz(ax[1]),P2=PAD(),ed=[],eu=[];
 g.buttons.forEach((b,i)=>{const p=b.pressed||b.value>.4;if(p&&!gb[i])ed.push(i);if(!p&&gb[i])eu.push(i);gb[i]=p});
 if(ed.length||x||y||dz(ax[2])||dz(ax[3])){padVivo();if(dev!='pad'){for(const a in kd)if(kd[a]){kd[a]=0;'su giu sx dx'.includes(a)?axes():a=='dodge'?I.run=false:release(a)}usa('pad')}}
 if(ed.length&&cattura(ed[0],'pad'))return;
 if(mode!='play'){const q=k=>navD==k?.3:.55,d=gb[12]||y>q('su')?'su':gb[13]||y<-q('giu')?'giu':gb[14]||x<-q('sx')?'sx':gb[15]||x>q('dx')?'dx':'';if(d&&(d!=navD||now2()>navT)){navT=now2()+(d!=navD?.38:.13);naviga(d)}navD=d;if(ed.includes(0))conferma();else if(ed.includes(1))indietro();else if(ed.includes(9)&&mode=='pause')resume();return}
 if(x||y){I.x=x;I.y=y;gpOn=true}else if(gpOn){I.x=I.y=0;gpOn=false}
 const c=v=>v*Math.abs(v)**.4;{const v=dz(ax[2]);if(Math.abs(v)<.35)levD=0;else if(lock&&!levD&&Math.abs(v)>.7){levD=1;cambia(Math.sign(v))}if(!lock)levD=1}look(c(dz(ax[2]))*2.9*dt,c(dz(ax[3]))*1.9*dt,false);
 if(ed.includes(9))return pause();
 for(const a in P2){const i=P2[a];if(a=='dodge'){if(ed.includes(i)){dgT=now;press('dodge')}if(gb[i])I.run=now-dgT>.2;if(eu.includes(i))I.run=false}else{if(ed.includes(i))press(a);if(eu.includes(i))release(a)}}}
const now2=()=>performance.now()/1000;

// ---------- schermate ----------
const show=id=>{for(const s of document.querySelectorAll('.scr'))s.hidden=s.id!=id;const g=id==null;$('hud').hidden=!g;pad.style.display=g?'':'none';document.body.classList.toggle('gioca',g);schermo(id)};
function clearI(){I.x=I.y=0;I.guard=I.heavy=false;I.run=false;I.buf=null;for(const k in kd)kd[k]=0;for(const k in ptr){if(ptr[k].b)ptr[k].b.classList.remove('on');delete ptr[k]}knob.style.transform=''}
function begin(){day=0;audio();P.fab=100;show(null);mode='play';prendiMouse();respawn();clearI();msgT=.01;if(!S.time)banner(focare[S.fire].n)}
function pause(){if(mode!='play')return;mode='pause';clearI();save();show('pz');liberaMouse()}
function resume(){if(mode!='pause')return;mode='play';show(null);audio();prendiMouse()}
$('bNew').onclick=()=>{audio();show('pick');weaponBtns($('pk'),w=>{S=newSave();S.w=w;tipI=0;intro(()=>{begin();save()})})};
$('bCont').onclick=()=>{S=lsGet();while(S.seen.length<focare.length)S.seen.push(false);vecchioTac();vecchieRel();vecchiaGente();if(S.boss.leucasia)return riprendiFine();tipI=S.fire==4?0:9;begin()};
$('bHow').onclick=()=>apri('how');$('bRes').onclick=resume;$('bTit').onclick=()=>{save();location.reload()};$('pause').onclick=pause;$('act').onclick=interact;
$('bLeave').onclick=()=>{audio();prendiMouse();mode='play';show(null);P.set('move');clearI()};
$('bNG').onclick=()=>{const o=S;S=Object.assign(newSave(),{w:o.w,lv:o.lv,oil:Math.max(3,o.oil-1),ng:o.ng+1,tears:o.tears,letti:o.letti,rel:o.rel,bag:o.bag,uso:o.uso,tipR:1,tipG:1,tipF:1});tipI=9;begin();save()};
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();if(AC)AC.suspend()}});

// ---------- ciclo ----------
let last=0,ft=16,fn=0;
// Le regole avanzano sempre a passi di 1/120 di secondo, cosi' il combattimento e' uguale a ogni frequenza dello schermo;
// le posizioni si interpolano fra due passi solo per disegnare, poi ripristina() rimette quelle vere
const PASSO=1/120;let acc=0;const finte=[];
function regole(dt){S.time+=dt;let g=dt;if(slowT>0){slowT-=dt;g*=slow}if(hitstop>0){hitstop-=dt;g*=.04}now+=g;if(kd.dodge&&now-spT>.22)I.run=true;upPlayer(g);for(const e of E)upEnemy(e,g);upShots(g);galleria(g);world()}
const mobili=f=>{f(P.p);for(const e of E)f(e.p);for(const s of shots)f(s.m.position)};
function interpola(k){mobili(v=>{const p=v.pr;if(!p)return;finte.push([v,v.x,v.y,v.z]);v.set(lerp(p.x,v.x,k),lerp(p.y,v.y,k),lerp(p.z,v.z,k))})}
function ripristina(){for(const[v,x,y,z]of finte)v.set(x,y,z);finte.length=0}
function step(dt){skyU.t.value+=dt;gamepad(dt);
 if(mode=='play'){acc=Math.min(acc+dt,.1);while(acc>=PASSO&&mode=='play'){acc-=PASSO;mobili(v=>(v.pr||(v.pr=new V3())).copy(v));regole(PASSO)}if(mode=='play')interpola(acc/PASSO)}
 else if(mode=='fire'){now+=dt;P.pose(dt)}else if(mode=='dialogo'){P.st='move';P.sp=0;P.pose(dt);now+=dt}else if(mode!='pause'){now+=dt;if(mode=='end'){P.st=='exec'&&P.set('move');P.sp=0;P.pose(dt);E.forEach(e=>e.st=='dead'&&upEnemy(e,dt))}}
 shake=Math.max(0,shake-dt*1.8);stepP(dt);if(ringT>0){ringT-=dt;const u=1-ringT/.45;ring.scale.setScalar(.5+u*ringR);ring.material.opacity=1-u;ring.visible=ringT>0}
 cam(dt);music();for(const f of viva)f(dt,mode=='title'?{x:0,z:138}:P.p);if(mode=='play')hud(dt);
 const D=mode=='end'||mode=='intro'&&QU[intI]&&QU[intI].g1?1:0;day+=(D-day)*(1-Math.exp(-dt*(D?.7:9)));skyU.day.value=day;scene.fog.color.copy(FOG0).lerp(FOG1,day);const seg=mode!='title'&&inS(P.p.z);if(seg)scene.fog.color.setHex(0x0c0910);scene.fog.density=seg?.02:lerp(mode!='title'&&inP(P.p.z)?.0042:mode!='title'&&inV(P.p.z)?.005:mode!='title'&&inO(P.p.z)?.0058:.0125,.005,day);hemi.intensity=LUX*(seg?.95:lerp(.8,.95,day));sun.intensity=seg?0:LUX*lerp(.85,1.05,day);const nav=mode!='title'&&inO(P.p.z)&&SAL.nave(P.p.x,P.p.z);lume.intensity=seg||nav?LUX*(seg?.75:.5):0;lume.position.set(P.p.x+Math.sin(cy)*.8,P.p.y+2.1,P.p.z+Math.cos(cy)*.8);sky.visible=!seg;hemi.color.setHex(seg?0xb8b2c0:0x9aa3cc).lerp(new THREE.Color(0xdcecff),day);
 const c=mode=='title'?{x:0,z:138}:P.p;const cy0=c.y||0,pes=inP(c.z);const sal=mode!='title'&&inO(c.z);const ves=mode!='title'&&inV(c.z);gE.visible=ves;gA.visible=!pes&&!seg&&!sal&&!ves;gB.visible=pes;gD.visible=sal;if(sal)SAL.faro.rotation.y=now*.35;gC.visible=seg;sun.target.position.set(c.x,cy0,c.z+3);sun.position.set(c.x+(pes?19:-19),cy0+33,c.z+20);sky.position.copy(camera.position);dust.position.set(c.x,cy0+Math.sin(now*.3)*.4,c.z);dust.rotation.y=now*.03;
 let nf=null,nd=1e9;focare.forEach((f,i)=>{const lit=mode=='title'||(S&&S.seen[i]);f.fl.forEach((m,k)=>{m.visible=!!lit;m.scale.set(1+Math.sin(now*9+k*2)*.12,1+Math.sin(now*13+k)*.16,1);m.rotation.y=now*(2+k)});const d=(f.x-c.x)**2+(f.z-c.z)**2;f.br.visible=!lit&&d<3600;f.br.m.opacity=.6+.3*Math.sin(now*2.2+i);if(lit&&d<nd){nd=d;nf=f}});if(nf){fireL.position.set(nf.x,nf.y+1.6,nf.z);fireL.intensity=LUX*(1.8+Math.sin(now*17)*.25);if(nd<900&&rnd()<dt*9)burst({x:nf.x,y:nf.y+1.4,z:nf.z},1,0xffa040,1.6,1.3,-1.5,1)}
 items.forEach(q=>{q.m.l.material.opacity=.28+.14*Math.sin(now*2.4+q.i)});lost.rotation.y=now*2;sky.position.y=0}
let fpT=0,fpN=0;
function loop(t){requestAnimationFrame(loop);const raw=t-last;last=t;const dt=clamp(raw/1000,0,.1);step(dt);disegna();ripristina();
 if(OPT.fps){fpN++;if(t-fpT>500){$('fps').textContent=Math.round(fpN*1000/(t-fpT))+' fps';fpT=t;fpN=0}}
 // in automatico scende di un livello se non regge circa 40 fotogrammi al secondo
 if(raw<200&&!document.hidden){ft+=(raw-ft)*.03;if(++fn>200&&ft>25&&OPT.q=='auto'&&autoQ>0){autoQ--;if(!COARSE){OPT.autoQ=autoQ;saveOpt()}applicaQ();fn=0;ft=16}else if(fn>150&&ft>30&&isT()&&renderer.shadowMap.enabled&&!autoQ){sun.castShadow=false;fn=0;ft=16}}}
function applicaQ(){ombre();scene.traverse(o=>{if(o.userData.erba)o.visible=QL()>0});resize();disegnaOpt()}
ombre();disegnaOpt();
S=newSave();spawn();S=null;resize();setBlade(P.rg,'normanna');P.rg.root.position.set(innerHeight>innerWidth?.1:1.2,0,130.2);P.yaw=.15;P.pose(1);
const sv=lsGet();if(sv&&sv.time>5)$('bCont').hidden=false;$('bNew').disabled=false;$('bNew').textContent=sv&&sv.time>5?'Nuova partita':'Comincia';schermo('title');
pad.style.display='none';
const hot=window.claude&&window.claude.hot;if(hot&&hot.snapshot)try{hot.snapshot(()=>({s:S}))}catch(e){}
requestAnimationFrame(loop);
