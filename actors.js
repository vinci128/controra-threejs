// Personaggi: scheletri, pose, attacchi
const B={tw:0,pit:0,y:0,hy:0,hp:0,sy:0,sp:.06,sr:0,hd:0,hdy:0,rx:-.45,ry:-.2,re:-.95,rw:.55,lx:-.25,ly:.25,le:-.75,rl:.1,rk:.15,ll:-.18,lk:.12};
const KEYS=Object.keys(B);
const stance={rl:.35,rk:.45,ll:-.45,lk:.35,y:-.1},lunge={rl:.75,rk:.2,ll:-.85,lk:.75,y:-.2};
// W = caricamento, E = fine del colpo
const TT={
 diag:[{...stance,sy:-.55,hy:-.25,rx:-2.6,ry:-.8,re:-.7,rw:.3,lx:-.8,ly:.2},{...lunge,sy:.6,hy:.2,sp:.3,rx:-.75,ry:.95,re:-.05,rw:1.2,lx:.4,ly:.5}],
 hback:[{...stance,sy:.65,hy:.3,rx:-1.3,ry:1.35,re:-.7,rw:1.2,lx:-.4},{...lunge,sy:-.6,hy:-.2,sp:.15,rx:-1.4,ry:-1.15,re:-.05,rw:1.5,lx:.5,ly:.7}],
 horiz:[{...stance,sy:-.75,hy:-.35,rx:-1.35,ry:-1.45,re:-.3,rw:1.4,lx:-1,ly:-.2},{...lunge,sy:.75,hy:.3,sp:.15,rx:-1.35,ry:1.05,re:-.1,rw:1.45,lx:.5,ly:.7}],
 rise:[{...stance,y:-.25,sy:.55,hy:.2,sp:.4,rx:-.35,ry:1.1,re:-.4,rw:1.2},{...lunge,sy:-.5,sp:-.15,rx:-2.3,ry:-.75,re:-.05,rw:1,lx:.3,ly:.6}],
 over:[{...stance,sy:-.1,sp:-.3,rx:-3,ry:0,re:-.75,rw:.1,lx:-2.9,ly:-.25,le:-.8},{...lunge,sp:.6,hp:.1,rx:-.75,ry:.12,re:0,rw:1.15,lx:-.75,ly:-.35,le:-.15}],
 thrust:[{...stance,sy:-.7,hy:-.35,rx:.35,ry:.1,re:-1.9,rw:1.75,lx:-1.2,ly:-.1,le:-.2},{...lunge,sy:.5,hy:.2,sp:.25,rx:-1.55,ry:-.25,re:0,rw:1.5,lx:.5,ly:.5}],
 spin:[{...stance,tw:-.7,sy:-.6,rx:-1.4,ry:-1.2,re:-.1,rw:1.45,lx:-1.3,ly:1.1,le:-.1},{...stance,tw:2*PI,sy:.2,rx:-1.4,ry:-.9,re:0,rw:1.5,lx:-1.3,ly:1.1,le:-.1}],
 leap:[{y:.2,sp:-.35,rx:-3,ry:0,re:-.7,rw:.1,lx:-2.9,ly:-.2,le:-.7,rl:.5,rk:1.2,ll:-.9,lk:1.3},{...lunge,y:-.35,sp:.75,rx:-.7,ry:.1,re:0,rw:1.1,lx:-.7,ly:-.3,le:0}],
 cast:[{...stance,sp:-.25,rx:-2.4,ry:-.6,re:-.6,lx:-2.4,ly:.6,le:-.6},{...stance,sp:.3,rx:-1.5,ry:-.1,re:-.1,rw:.3,lx:-1.5,ly:.1,le:-.1}]};
const POSE={
 guard:{...stance,sy:-.15,rx:-1.25,ry:.55,re:-1.15,rw:1.3,lx:-1.35,ly:-.35,le:-.9,sp:.12},
 hit:{y:-.1,sp:-.4,sy:.4,hd:-.3,rx:.2,ry:-.7,re:-.5,lx:.3,ly:.8,rl:.4,rk:.3,ll:-.3},
 groggy:{y:-.42,sp:.6,hd:.45,rx:-.3,ry:-.2,re:-.2,rw:1,lx:-.3,ly:.2,le:-.2,rl:.25,rk:1.55,ll:-1.15,lk:1.2},
 dead:{y:-.72,pit:-1.45,sp:-.05,hd:-.2,rx:-.5,ry:-1.2,re:-.2,lx:-.5,ly:1.2,le:-.2,rl:.1,rk:.2,ll:-.2,lk:.3},
 heal:{sp:-.15,hd:-.4,lx:-2.2,ly:-.35,le:-1.75},
 usa:{sp:-.1,hd:-.3,lx:-2.1,ly:-.35,le:-1.9},
 grind:{y:-.15,sp:.25,hd:.35,rx:-.9,ry:.5,re:-.9,rw:1.1,lx:-1.1,ly:-.45,le:-.9},
 rest:{y:-.45,sp:.3,hd:.25,rx:-.6,ry:.1,re:-.7,rw:1.2,rl:.25,rk:1.55,ll:-1.15,lk:1.2}};
// Costruisce i fotogrammi chiave dai tempi dei colpi: carica, trattieni, scatta
function mk(o){let last=0;const kf=[[0,B]];let base=0;
 for(const h of o.hits){const[W,E]=TT[h.k];const t1=h.t-.11,tW=last+(t1-last)*.62;const w={...B,...W,tw:(W.tw||0)+base},e={...B,...E,tw:(E.tw||0)+base};kf.push([tW,w],[t1,w],[h.t+.03,e,1]);last=h.t+.12;kf.push([last,e]);if(h.k=='spin')base+=2*PI}
 kf.push([o.dur,{...B,tw:base}]);o.kf=kf;return o}
function sample(kf,t,out){let i=1;while(i<kf.length-1&&t>kf[i][0])i++;const a=kf[i-1],b=kf[i];let u=clamp((t-a[0])/(b[0]-a[0]||1),0,1);u=b[2]?u*u*(2-u):u*u*(3-2*u);for(const k of KEYS)out[k]=lerp(a[1][k],b[1][k],u);return out}

const SKIN={player:{},contadino:{},fantoccio:{},bandista:{},cavaliere:{},tarantata:{}};
function rig(type,scale=1){
 const vero=type;if(type=='sirena'||type=='cristalda')type='leucasia';if(type=='pietra')type='pizzomunno';
 const root=new THREE.Group(),mat=new THREE.MeshLambertMaterial({vertexColors:true}),J={},g={};
 const j=(n,par,x,y,z)=>{const o=new THREE.Group();o.position.set(x,y,z);o.rotation.order='YXZ';(J[par]||root).add(o);J[n]=o;g[n]=new Geo()};
 j('spin','',0,.9,0);j('hips','spin',0,0,0);j('spine','hips',0,.08,0);j('head','spine',0,.56,0);
 j('rs','spine',-.25,.46,0);j('rf','rs',0,-.31,0);j('rh','rf',0,-.29,0);j('ls','spine',.25,.46,0);j('lf','ls',0,-.31,0);j('lh','lf',0,-.29,0);
 j('rt','hips',-.11,0,0);j('rc','rt',0,-.43,0);j('lt','hips',.11,0,0);j('lc','lt',0,-.43,0);
 const eyes=(c,y=.14,z=.125,d=.048,r=.02)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,6,5),new THREE.MeshBasicMaterial({color:c,fog:false})),n=m.clone();m.position.set(-d,y,z);n.position.set(d,y,z);J.head.add(m,n)};
 const limbs=(up,lo,hand,th,sh,boot,k=1)=>{for(const s of['r','l']){
  g[s+'s'].add(sph(.095*k,8),up).add(cyl(.082*k,.062*k,.32,8),up,[0,-.15,0]);g[s+'f'].add(cyl(.064*k,.05*k,.27,8),lo,[0,-.13,0]);g[s+'h'].add(box(.075*k,.1*k,.09*k),hand,[0,-.02,.01]);
  g[s+'t'].add(cyl(.115*k,.08*k,.45,8),th,[0,-.2,0]);g[s+'c'].add(cyl(.082*k,.055*k,.42,8),sh,[0,-.2,0]).add(box(.11*k,.09,.26),boot,[0,-.43,.05])}};
 const head=(skin)=>g.head.add(cyl(.05,.06,.12,7),skin,[0,.02,0]).add(sph(.125,10),skin,[0,.15,.01],[0,0,0],[.9,1.15,1],.03).add(new THREE.ConeGeometry(.022,.06,4),skin,[0,.14,.14],[1.2,0,0]);
 const weapon=new THREE.Group();J.rh.add(weapon);weapon.position.set(0,-.05,.02);
 if(type=='player'){const V=0x26382f,S=0xe8dcc6,L=0x3a2620,K=0xb98260,RD=0xb3261e;
  limbs(S,S,K,0x4a3a35,L,0x231715);head(K);
  g.hips.add(cyl(.17,.19,.2,10),0x4a3a35,[0,0,0],[0,0,0],[1,1,.75]).add(cyl(.185,.18,.13,10),RD,[0,.1,0],[0,0,0],[1,1,.78]).add(box(.08,.34,.03),RD,[.16,-.1,.08],[0,0,.15]);
  g.spine.add(cyl(.215,.165,.46,10),V,[0,.27,0],[0,0,0],[1,1,.68]).add(cyl(.13,.21,.09,10),S,[0,.51,0],[0,0,0],[1,1,.7]).add(box(.055,.62,.02),L,[0,.27,.15],[0,0,.62]).add(box(.055,.62,.02),L,[0,.27,.152],[0,0,-.62]);
  for(let i=0;i<4;i++)g.spine.add(sph(.018,5),0xe0b25c,[0,.12+i*.09,.165]);
  g.head.add(box(.15,.09,.05),0x231713,[0,.07,.1]).add(cyl(.31,.33,.025,18),0x1f1618,[0,.25,0],[-.08,0,.05]).add(cyl(.115,.15,.17,12),0x1f1618,[0,.33,0],[-.08,0,.05]).add(cyl(.153,.156,.035,12),RD,[0,.275,0],[-.08,0,.05]).add(new THREE.ConeGeometry(.035,.34,4),0xf0e8dc,[-.17,.4,-.09],[-.7,0,.5]);
  // mantello a tre falde
  J.cape=[];let par=J.spine,py=.49,pz=-.13;for(let i=0;i<3;i++){const o=new THREE.Group();o.position.set(0,py,pz);par.add(o);const q=new Geo();q.add(cyl(.24+i*.05,.3+i*.05,.36,10,true),0x5a1a1c,[0,-.17,.1],[0,0,0],[1,1,.55],.05);const m=q.mesh(new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}));const gg=m.geometry,pos=gg.attributes.position,ke=[],kc=[];for(let v=0;v<pos.count;v+=3){let zz=0;for(let w=0;w<3;w++)zz+=pos.getZ(v+w);if(zz/3<.06)for(let w=0;w<3;w++){ke.push(pos.getX(v+w),pos.getY(v+w),pos.getZ(v+w));kc.push(gg.attributes.color.getX(v+w),gg.attributes.color.getY(v+w),gg.attributes.color.getZ(v+w))}}const h=new THREE.BufferGeometry();h.setAttribute('position',new THREE.Float32BufferAttribute(ke,3));h.setAttribute('color',new THREE.Float32BufferAttribute(kc,3));h.computeVertexNormals();m.geometry=h;o.add(m);J.cape.push(o);par=o;py=-.32;pz=0}
 }
 if(type=='contadino'){const W=0x5a463c,S=0xa58c6a;limbs(S,W,W,0x5d5348,W,W,.88);head(W);
  g.hips.add(cyl(.15,.18,.22,8),0x5d5348);g.spine.add(cyl(.2,.14,.48,8),S,[0,.27,0],[0,0,0],[1,1,.65],.12).add(box(.05,.5,.02),0x4a3428,[-.09,.27,.13]).add(box(.05,.5,.02),0x4a3428,[.09,.27,.13]);
  for(let i=0;i<6;i++)g.spine.add(cyl(.008,.03,rr(.25,.5),4),W,[rr(-.18,.18),.5,-.08],[rr(-.9,-.2),0,rr(-.8,.8)]);
  for(let i=0;i<4;i++)g.spine.add(ico(.05),0x8d9a80,[rr(-.25,.25),rr(.6,.8),-.25]);
  g.head.add(cyl(.29,.33,.03,14),0xc9a85e,[0,.22,0],[.12,0,.08],[1,1,1],.14).add(cyl(.1,.15,.13,10),0xc9a85e,[0,.28,0],[.12,0,.08]);eyes(0xffc07a);
  const q=new Geo();q.add(cyl(.022,.022,.5,6),0x4a3428,[0,0,.12],[PI/2,0,0]).add(new THREE.TorusGeometry(.3,.022,4,12,PI*1.05),0x9a9088,[0,.02,.62],[0,PI/2,PI*.9],[1,1,1.8]);weapon.add(q.mesh(mat));weapon.len=.95}
 if(type=='pescatore'){const W=0x7a5644,S=0xe4dccb,B1=0x2f5f8f;limbs(S,W,W,0x3d4a5c,W,W,.95);head(W);
  g.hips.add(cyl(.16,.18,.22,8),0x3d4a5c).add(cyl(.185,.185,.1,10),0xb3261e,[0,.1,0],[0,0,0],[1,1,.8]);g.spine.add(cyl(.205,.155,.48,10),S,[0,.27,0],[0,0,0],[1,1,.67]);for(let i=0;i<4;i++)g.spine.add(cyl(.2-i*.008,.196-i*.008,.045,10),B1,[0,.43-i*.1,0],[0,0,0],[1.02,1,.7]);
  g.head.add(sph(.135,9),0xb3261e,[0,.2,-.01],[0,0,0],[1,.8,1]).add(new THREE.ConeGeometry(.09,.26,7),0xb3261e,[-.09,.28,-.06],[-.5,0,1.1]).add(box(.15,.1,.06),0xcfc6b8,[0,.06,.1]);eyes(0x8fe0ff);for(let i=0;i<5;i++)g.spine.add(ico(.045),0x6f8a6a,[rr(-.24,.24),rr(.3,.52),rr(-.2,-.12)]);
  const q=new Geo();q.add(cyl(.022,.022,1.7,6),0x7d6750,[0,0,.35],[PI/2,0,0]).add(box(.26,.03,.03),0x8f8a86,[0,0,1.2]);for(const e of[-1,0,1])q.add(new THREE.ConeGeometry(.022,.34,4),0xb9b4ae,[e*.115,0,1.37],[PI/2,0,0]);weapon.add(q.mesh(mat));weapon.len=1.5}
 // La figlia del Barbarossa: sudario chiaro, manto da viaggio, e in mano il vitello d'oro che le fece da cuscino
 if(type=='galeotto'){const W=0xb9ab95,S=0x7c7264,M=0x4a4541;limbs(S,W,W,S,W,W,.95);head(W);
  g.hips.add(cyl(.17,.2,.24,8),S).add(cyl(.2,.27,.3,8,true),0x6b6256,[0,-.18,0]);g.spine.add(cyl(.2,.15,.48,9),S,[0,.27,0],[0,0,0],[1,1,.67]);for(let i=0;i<4;i++)g.spine.add(box(.3-i*.03,.03,.03),W,[0,.42-i*.08,.14]);
  g.head.add(cyl(.15,.15,.1,8),M,[0,-.03,0]).add(box(.24,.24,.05),M,[0,.12,.13]).add(box(.18,.03,.06),0x120d12,[0,.15,.14]);for(let i=0;i<3;i++)g.head.add(box(.02,.12,.06),0x120d12,[(i-1)*.05,.05,.14]);eyes(0xffb050,.15,.05,.05,.02);
  const q=new Geo();q.add(cyl(.03,.03,.5,6),0x5b4030,[0,0,.1],[PI/2,0,0]);for(let i=0;i<6;i++)q.add(new THREE.TorusGeometry(.055,.016,4,7),M,[0,0,.42+i*.1],[i%2?PI/2:0,PI/2,0]);q.add(ico(.2),0x3a3d40,[0,0,1.18]);for(let i=0;i<6;i++){const a=i*PI/3;q.add(new THREE.ConeGeometry(.04,.12,4),0x55595d,[Math.cos(a)*.2,Math.sin(a)*.2,1.18],[0,0,a-PI/2])}weapon.add(q.mesh(mat));weapon.len=1.4}
 if(type=='frate'){const W=0xcfc6b4,S=0x4a3526,S2=0x3a281c;limbs(S,S,W,S2,S2,W,.95);head(W);
  g.hips.add(cyl(.17,.4,.88,11,true),S,[0,-.4,0],[0,0,0],[1,1,.9],.08).add(cyl(.185,.185,.05,10),0xd8ccb0,[0,.05,0]).add(box(.03,.5,.03),0xd8ccb0,[.12,-.2,.27],[-.2,0,0]);g.spine.add(cyl(.21,.16,.5,10),S,[0,.27,0],[0,0,0],[1,1,.75]).add(cyl(.12,.3,.16,10),S2,[0,.48,0],[0,0,0],[1,1,.85]);
  g.head.add(sph(.21,9),S2,[0,.14,-.05],[0,0,0],[1,1.12,1.05]).add(new THREE.ConeGeometry(.12,.3,7),S2,[0,.28,-.2],[-1.1,0,0]).add(sph(.15,8),0x0c080d,[0,.11,.06]);eyes(0x8fe6ff,.13,.19,.05,.022);
  const q=new Geo();q.add(cyl(.028,.034,1.7,7),0x5b4030,[0,0,.35],[PI/2,0,0]).add(cyl(.1,.05,.1,8),0xc4a45a,[0,0,1.22],[PI/2,0,0]).add(cyl(.05,.05,.26,7),0xe9dfc6,[0,0,1.38],[PI/2,0,0]).add(new THREE.ConeGeometry(.04,.16,5),0xa8ecff,[0,0,1.58],[PI/2,0,0]);weapon.add(q.mesh(mat));weapon.len=1.5}
 if(type=='dama'){const K1=0xd9d6cf,A=0xe6ddca,A2=0xc9bda6,M=0x7a1a28,M2=0x5a1220,GO=0xe0a83a,RO=0xa83e1c;limbs(A,K1,K1,A2,K1,A2,.95);head(K1);
  g.hips.add(cyl(.16,.5,.86,14,true),A,[0,-.4,0],[0,0,0],[1,1,1],.07).add(cyl(.48,.53,.1,14,true),GO,[0,-.8,0]).add(cyl(.17,.17,.07,12),GO,[0,.05,0]).add(box(.09,.7,.03),GO,[0,-.34,.36],[-.38,0,0]);for(let i=0;i<7;i++){const a=PI+(i-3)*.36;g.hips.add(box(.24,.95,.04),i%2?M:M2,[Math.sin(a)*.42,-.38,Math.cos(a)*.42],[.3,a,0,'YXZ'],[1,1,1],.05)}
  g.spine.add(cyl(.19,.145,.48,10),A,[0,.27,0],[0,0,0],[1,1,.7]).add(cyl(.15,.29,.13,10),M,[0,.49,0],[0,0,0],[1,1,.78]).add(box(.5,.62,.05),M,[0,.2,-.19],[.08,0,0]).add(sph(.045,7),GO,[0,.47,.19]);for(let i=0;i<4;i++)g.spine.add(box(.34,.035,.02),A2,[0,.14+i*.08,.135-i*-.006],[0,0,i%2?.3:-.3]);
  g.head.add(sph(.145,10),RO,[0,.18,-.03],[0,0,0],[1,1.1,1]).add(cyl(.12,.24,.95,9),RO,[0,-.22,-.14],[.14,0,0],[1,1,.45],.14).add(cyl(.17,.34,1.05,10,true),0xf1ece0,[0,-.24,-.2],[.16,0,0],[1,1,.35],.04).add(cyl(.15,.135,.08,10,true),GO,[0,.29,0]);for(let i=0;i<8;i++){const a=i*PI/4;g.head.add(new THREE.ConeGeometry(.03,.13,4),GO,[Math.sin(a)*.145,.38,Math.cos(a)*.145])}eyes(0x7fe8ff,.15,.13,.045,.022);
  const q=new Geo(),V=(w,h,l,x,y,z,r=[0,0,0],c=GO)=>q.add(box(w,h,l),c,[x,y,z],r,[1,1,1],.04);q.add(cyl(.03,.035,1.9,7),0x5b4030,[0,0,.45],[PI/2,0,0]).add(sph(.06,7),GO,[0,0,-.5]).add(cyl(.09,.05,.12,8),GO,[0,0,1.38],[PI/2,0,0]);
  V(.3,.72,.05,0,0,1.4);V(.24,.56,.27,0,-.02,1.78);for(const e of[-1,1])for(const f of[-1,1])V(.08,.09,.26,e*.075,f*.2-.02,1.53);V(.17,.2,.3,0,.27,1.95,[-.5,0,0]);V(.17,.27,.17,0,.42,2.08,[-.3,0,0]);V(.11,.1,.11,0,.56,2.03,[-.3,0,0],0xb87f22);for(const e of[-1,1]){V(.13,.05,.06,e*.14,.33,2.13);q.add(new THREE.ConeGeometry(.028,.17,5),0xf7e7b0,[e*.08,.36,2.24],[PI/2,0,-e*.3])}V(.03,.03,.32,0,-.33,1.72,[.15,0,0]);
  weapon.add(q.mesh(mat));weapon.len=2}
 if(type=='fantoccio'){const W=0xe9dcc8,BL=0x54708a,GO=0xc99a45;limbs(BL,W,W,BL,BL,W,.95);head(W);
  g.hips.add(cyl(.17,.36,.82,12,true),BL,[0,-.36,0],[0,0,0],[1,1,.85],.1).add(cyl(.18,.18,.06,12),GO,[0,.05,0]);
  g.spine.add(cyl(.2,.16,.48,10),W,[0,.27,0],[0,0,0],[1,1,.68]).add(box(.34,.1,.26),GO,[0,.48,0]).add(box(.012,.4,.02),0x4a2f2a,[.06,.25,.14],[0,0,.3]).add(box(.012,.25,.02),0x4a2f2a,[-.04,.32,.14],[0,0,-.6]);
  g.head.add(cyl(.27,.27,.02,20),GO,[0,.18,-.13],[PI/2,0,0]);for(let i=0;i<12;i++){const a=i*PI/6;g.head.add(new THREE.ConeGeometry(.03,.13,3),GO,[Math.sin(a)*.31,.18+Math.cos(a)*.31,-.13],[0,0,-a])}
  g.head.add(box(.01,.2,.01),0x4a2f2a,[.05,.18,.12],[0,0,.25]);eyes(0xd42a1c);
  const q=new Geo();q.add(cyl(.022,.022,2,6),0x6a4a35,[0,0,.45],[PI/2,0,0]).add(new THREE.ConeGeometry(.075,.46,4),0xd8d2c8,[0,0,1.66],[PI/2,0,0],[1,1,.35]).add(box(.03,.3,.05),GO,[0,0,1.42]);weapon.add(q.mesh(mat));weapon.len=1.85}
 if(type=='bandista'){const N=0x27304d,GO=0xd0a24a,W=0xe0cfba;limbs(N,N,W,N,N,0x17131a,1.35);head(W);
  g.hips.add(cyl(.25,.24,.24,10),N);g.spine.add(cyl(.32,.25,.52,10),N,[0,.27,0],[0,0,0],[1,1,.8]);for(const s of[-1,1]){g.spine.add(cyl(.13,.15,.05,10),GO,[s*.29,.53,0]);for(let i=0;i<4;i++)g.spine.add(sph(.025,5),GO,[s*.09,.14+i*.1,.25])}
  g.spine.add(cyl(.42,.42,.36,18),0xb3261e,[0,.02,.47],[0,0,PI/2],[1,1,1],.03).add(cyl(.44,.44,.05,18),0xf0e4cc,[.18,.02,.47],[0,0,PI/2]).add(cyl(.44,.44,.05,18),0xf0e4cc,[-.18,.02,.47],[0,0,PI/2]);
  g.head.add(cyl(.17,.15,.12,12),N,[0,.28,0]).add(box(.22,.02,.12),0x17131a,[0,.23,.13],[.2,0,0]).add(cyl(.17,.17,.03,12),GO,[0,.245,0]).add(new THREE.ConeGeometry(.06,.3,6),0xb3261e,[0,.46,.06]);eyes(0xffd166);
  const q=new Geo();q.add(cyl(.035,.035,1.1,7),0x5a3d2a,[0,0,.4],[PI/2,0,0]).add(sph(.21,9),0xe8d8bd,[0,0,1.05]).add(cyl(.215,.215,.05,10),0x8a2f22,[0,0,1.05],[PI/2,0,0]);weapon.add(q.mesh(mat));weapon.len=1.25}
 if(type=='cavaliere'){const S=0xe6d6c0,D=0xb8a28a,GO=0xc99a45,K=0x4a2f2a;limbs(S,D,D,D,S,D,1.2);
  g.hips.add(cyl(.2,.32,.4,10),D,[0,-.1,0]).add(cyl(.22,.22,.07,12),GO,[0,.08,0]).add(box(.24,.6,.03),0x8a2f22,[0,-.3,.24]);
  g.spine.add(cyl(.3,.21,.5,10),S,[0,.27,0],[0,0,0],[1,1,.75]);for(const s of[-1,1])g.spine.add(sph(.18,9),D,[s*.31,.5,0],[0,0,0],[1,.8,1]).add(new THREE.ConeGeometry(.05,.22,5),GO,[s*.38,.66,0],[0,0,-s*.4]);
  g.spine.add(new THREE.TorusGeometry(.62,.055,5,22),S,[0,.5,-.32]).add(new THREE.TorusGeometry(.36,.035,5,18),GO,[0,.5,-.32]).add(new THREE.TorusGeometry(.12,.04,5,12),S,[0,.5,-.32]);for(let i=0;i<12;i++){const a=i*PI/6;g.spine.add(box(.04,.5,.04),S,[Math.sin(a)*.37,.5+Math.cos(a)*.37,-.32],[0,0,-a])}
  g.head.add(cyl(.05,.08,.12,7),D).add(cyl(.13,.15,.32,8),S,[0,.16,0]).add(new THREE.ConeGeometry(.14,.16,8),S,[0,.4,0]).add(box(.2,.028,.05),K,[0,.17,.125]).add(box(.025,.2,.05),K,[0,.12,.13]);eyes(0xff7a3a,.17,.15,.05,.016);
  g.spine.add(box(.015,.45,.02),K,[.08,.28,.23],[0,0,.5]).add(box(.012,.3,.02),K,[-.1,.3,.22],[0,0,-.4]);
  const q=new Geo();q.add(cyl(.028,.028,.46,7),K,[0,0,-.02],[PI/2,0,0]).add(box(.07,.5,.08),GO,[0,0,.24]).add(box(.035,.2,1.45),0xd4cec6,[0,0,.98],[0,0,0],[1,1,1],.03).add(new THREE.ConeGeometry(.1,.3,4),0xd4cec6,[0,0,1.85],[PI/2,0,0],[.25,1,1]).add(box(.045,.05,1.2),0x8b817a,[0,0,.92]);weapon.add(q.mesh(mat));weapon.len=1.95}
 // figure staccate dal mosaico di Otranto: tessere al posto della pelle
 if(type=='musiva'||type=='elefante'){const P4=[0xe6d9ba,0x8f2f1f,0xc98a34,0x2c2a30,0x5f7350],EL=type=='elefante',M=EL?0x8d8a84:0xe6d9ba,k=EL?1.5:1;limbs(M,M,M,EL?M:0x8f2f1f,M,0x2c2a30,k);
  const tess=(o,n,w,h,d,y)=>{for(let i=0;i<n;i++){const a=i/n*2*PI*3,Y=y+h*(i/n-.5);g[o].add(box(.075,.075,.03),EL?[0x6d6a66,0xa7a39a,0xc98a34][i%3]:P4[i%5],[Math.sin(a)*w,Y,Math.cos(a)*d],[0,a,0],[1,1,1],.1)}};
  g.hips.add(cyl(.17*k,.24*k,.36,8),EL?M:0x8f2f1f,[0,-.05,0]).add(cyl(.2*k,.2*k,.06,8),0xc98a34,[0,.1,0]);g.spine.add(cyl(.22*k,.17*k,.5,8),M,[0,.27,0],[0,0,0],[1,1,.72]);tess('spine',26,.215*k,.42,.165*k,.27);tess('hips',12,.225*k,.24,.225*k,-.06);
  if(EL){g.head.add(sph(.27,9),M,[0,.2,.04]).add(cyl(.1,.13,.3,8),M,[0,.08,.3],[1,0,0]).add(cyl(.07,.1,.34,8),M,[0,-.12,.42],[.25,0,0]).add(cyl(.05,.07,.26,7),M,[0,-.36,.4],[-.35,0,0]);for(const s of[-1,1])g.head.add(cyl(.28,.28,.05,10),0x7b7872,[s*.36,.2,-.04],[PI/2,0,s*.35]).add(new THREE.ConeGeometry(.045,.42,6),0xfff3d6,[s*.15,-.02,.4],[1.9,0,s*.15]);eyes(0xffb347,.26,.27,.12,.028)}
  else{g.head.add(sph(.15,8),M,[0,.15,0],[0,0,0],[.95,1.15,1]).add(cyl(.16,.15,.09,8),0xc98a34,[0,.29,0]);for(let i=0;i<5;i++){const a=i*2*PI/5;g.head.add(new THREE.ConeGeometry(.035,.12,4),0xc98a34,[Math.sin(a)*.14,.38,Math.cos(a)*.14])}eyes(0x1a1016,.17,.14,.055,.026);g.lf.add(cyl(.3,.3,.05,10),0x8f2f1f,[0,-.14,.08],[PI/2,0,0]).add(cyl(.15,.15,.07,8),0xc98a34,[0,-.14,.08],[PI/2,0,0])}
  const q=new Geo();if(EL)q.add(cyl(.05,.06,1.3,7),0x6b4a2c,[0,0,.45],[PI/2,0,0]).add(box(.34,.34,.5),0x8f2f1f,[0,0,1.15]).add(box(.38,.38,.1),0xc98a34,[0,0,1.15]);else q.add(cyl(.026,.026,1.6,6),0x6b4a2c,[0,0,.4],[PI/2,0,0]).add(box(.05,.42,.3),0x2c2a30,[0,.12,1.1]).add(box(.055,.5,.07),0xe6d9ba,[0,.12,1.27]);weapon.add(q.mesh(mat));weapon.len=EL?1.45:1.35}
 // danzatore della scherma di Torrepaduli: camicia bianca, fascia rossa, coltello
 if(type=='schermidore'){const W=0x9c7a5e,S=0xf0ebe0;limbs(S,W,W,0x2a2630,0x2a2630,W,.9);head(W);g.hips.add(cyl(.15,.17,.2,8),0x2a2630).add(cyl(.18,.18,.12,10),0xc4281e,[0,.1,0],[0,0,0],[1,1,.8]).add(box(.07,.42,.03),0xc4281e,[-.17,-.12,.06],[0,0,-.2]);
  g.spine.add(cyl(.2,.15,.48,9),S,[0,.27,0],[0,0,0],[1,1,.66]).add(box(.1,.3,.02),W,[0,.36,.13]);g.head.add(sph(.135,8),0x17121a,[0,.2,-.03],[0,0,0],[1,.9,1]).add(cyl(.137,.137,.05,9),0xc4281e,[0,.2,0]).add(box(.05,.26,.03),0xc4281e,[.08,.06,-.15],[.2,0,.2]);eyes(0xff5030);
  const q=new Geo();q.add(cyl(.02,.02,.18,6),0x3a2220,[0,0,0],[PI/2,0,0]).add(box(.02,.07,.6),0xd9dde0,[0,0,.38]).add(new THREE.ConeGeometry(.036,.18,4),0xd9dde0,[0,0,.76],[PI/2,0,0],[.35,1,1]);weapon.add(q.mesh(mat));weapon.len=.85}
 // Leucasia: la sirena bianca di Leuca, col batacchio della campana
 if(type=='leucasia'){const K1=0xe9efe9,V=0xbfe0da,SC=0x3f8f8a,SC2=0x2c6b70,CA=0xf4f7f2,GO=0xc08a3a;limbs(K1,K1,K1,SC,SC,SC2,.9);head(K1);
  for(let i=0;i<6;i++)g.hips.add(cyl(.17+i*.055,.225+i*.055,.17,12,true),i%2?SC:SC2,[0,-.02-i*.145,0],[0,0,0],[1,1,1],.12);for(let i=0;i<9;i++){const a=i*2*PI/9;g.hips.add(new THREE.ConeGeometry(.13,.42,4),V,[Math.sin(a)*.52,-.84,Math.cos(a)*.52],[1.9*Math.cos(a),0,-1.9*Math.sin(a)],[1,1,.4])}
  g.spine.add(cyl(.185,.14,.48,10),K1,[0,.27,0],[0,0,0],[1,1,.7]).add(cyl(.2,.19,.16,10),SC,[0,.34,0],[0,0,0],[1.02,1,.76]);for(let i=0;i<7;i++)g.spine.add(ico(.045),[0xf3d9cc,0xe7b9a6][i%2],[(i-3)*.075,.5-Math.abs(i-3)*.012,.13]);
  for(const s of[-1,1])g.spine.add(new THREE.ConeGeometry(.12,.55,4),V,[s*.32,.52,-.12],[-.5,0,-s*.9],[1,1,.25]);
  g.head.add(sph(.15,10),CA,[0,.18,-.03],[0,0,0],[1,1.1,1]).add(cyl(.13,.36,1.25,10),CA,[0,-.38,-.17],[.16,0,0],[1,1,.42],.08).add(box(.055,.6,.05),CA,[-.13,-.06,.07]).add(box(.055,.6,.05),CA,[.13,-.06,.07]);for(let i=0;i<7;i++){const a=(i-3)*.38;g.head.add(new THREE.ConeGeometry(.03,.26-Math.abs(i-3)*.03,4),0xe7826a,[Math.sin(a)*.14,.36,Math.cos(a)*.05],[0,0,-a])}eyes(0x6ff0ff,.15,.13,.045,.024);
  const q=new Geo();q.add(cyl(.045,.045,1.7,8),GO,[0,0,.45],[PI/2,0,0]).add(new THREE.TorusGeometry(.12,.035,5,10),0x8a5a22,[0,0,-.5],[0,PI/2,0]).add(sph(.24,9),GO,[0,0,1.4],[0,0,0],[1,1,1.25]).add(cyl(.1,.07,.26,8),0x8a5a22,[0,0,1.76],[PI/2,0,0]);weapon.add(q.mesh(mat));weapon.len=1.8}
 if(type=='tarantata'){const W=0xf1ebe0,K=0xc9a58c,H=0x120c12,RD=0xb3261e;limbs(K,K,K,W,K,K,.82);head(0xd9bda6);
  g.hips.add(cyl(.14,.52,.84,16,true),W,[0,-.4,0],[0,0,0],[1,1,1],.05).add(cyl(.5,.54,.07,16,true),RD,[0,-.8,0]).add(cyl(.15,.16,.1,12),RD,[0,.05,0]).add(box(.07,.6,.02),RD,[.15,-.22,.17],[-.3,0,.15]);
  g.spine.add(cyl(.17,.125,.46,10),W,[0,.27,0],[0,0,0],[1,1,.7]).add(cyl(.12,.25,.13,10),RD,[0,.48,0],[0,0,0],[1,1,.75]);
  g.head.add(sph(.145,10),H,[0,.18,-.025],[0,0,0],[1,1.1,1]).add(cyl(.12,.2,.75,9),H,[0,-.12,-.13],[.12,0,0],[1,1,.5]).add(box(.05,.4,.05),H,[-.12,.02,.07]).add(box(.05,.4,.05),H,[.12,.02,.07]);eyes(0xff2d1a,.15,.13,.045,.022);
  const q=new Geo();q.add(cyl(.02,.02,.2,6),0x3a2220,[0,0,0],[PI/2,0,0]).add(box(.03,.2,.03),0xe0b25c,[0,0,.12]);for(let i=0;i<9;i++)q.add(box(.016,.075-i*.004,.18),0xd9dde0,[0,.004*i*i,.22+i*.15],[-.055*i,0,0],[1,1,1],.02);weapon.add(q.mesh(mat));weapon.len=1.6;
  J.legs=[];for(let i=0;i<6;i++){const s=i%2?1:-1,o=new THREE.Group();o.rotation.order='YXZ';o.position.set(s*.08,.36,-.12);J.spine.add(o);const a=new Geo().add(cyl(.05,.035,1.1,6),0x2a1518,[0,.55,0]).add(sph(.07,6),0x7d1a17).mesh(mat),k=new THREE.Group();k.position.y=1.08;const b=new Geo().add(new THREE.ConeGeometry(.05,1.5,6),0x3a1a1c,[0,.72,0]).add(sph(.055,6),0x7d1a17).mesh(mat);k.add(b);o.add(a,k);o.k=k;o.s=s;o.i=i>>1;o.visible=false;J.legs.push(o)}}
 // Pizzomunno e i marinai di pietra: calcare bianco a blocchi, rete addosso, un remo
 if(type=='pizzomunno'){const C1=0xeee6d4,C2=0xd6c9ab,C3=0xbfae8c,RE=0x5f7480;limbs(C1,C2,C1,C2,C1,C3,1.32);g.head.add(cyl(.07,.09,.12,6),C2,[0,.02,0]).add(ico(.17),C1,[0,.17,0],[.3,.4,0],[.9,1.15,.95],.08).add(box(.24,.05,.08),C2,[0,.23,.12]);
  for(let i=0;i<7;i++){const a=i*.9;g.head.add(ico(.08),C3,[Math.sin(a)*.12,.3,Math.cos(a)*.1-.04],[a,a,0])}for(let i=0;i<4;i++)g.head.add(ico(.055),C2,[(i-1.5)*.06,.03,.11],[i,0,i]);eyes(0x8fe6ff,.17,.15,.055,.022);
  g.hips.add(ico(.25),C2,[0,0,0],[0,.5,0],[1,.7,.85]);for(const[x,y,z,r]of[[0,.12,0,.23],[.13,.32,.02,.22],[-.13,.32,.02,.22],[0,.42,-.06,.22],[.28,.5,0,.16],[-.28,.5,0,.16]])g.spine.add(ico(r),rnd()<.5?C1:C2,[x,y,z],[rnd()*3,rnd()*3,0],[1,1,.85],.08);
  for(let i=0;i<5;i++)g.spine.add(box(.025,.62,.02),RE,[(i-2)*.09,.27,.22],[.05,0,.5]).add(box(.025,.62,.02),RE,[(i-2)*.09,.27,.225],[.05,0,-.5]);for(let i=0;i<6;i++)g.hips.add(ico(.05),0x6f8a6a,[rr(-.2,.2),rr(-.15,.1),rr(.1,.22)]);
  const q=new Geo();q.add(cyl(.035,.04,2,7),0x7d6750,[0,0,.45],[PI/2,0,0]).add(box(.06,.34,.75),0x9c8262,[0,0,1.55]).add(box(.07,.38,.12),C2,[0,0,1.9]).add(cyl(.07,.07,.1,8),C3,[0,0,.75],[PI/2,0,0]);weapon.add(q.mesh(mat));weapon.len=1.9}
 for(const n in g)if(g[n].p.length)J[n].add(g[n].mesh(mat));
 // le sirene con le catene hanno la figura di Leucasia, piu' scure; Cristalda e' a mani vuote
 if(vero=='sirena'){mat.color.setHex(0x9fb8b4);weapon.clear();const q=new Geo();for(let i=0;i<13;i++)q.add(new THREE.TorusGeometry(.055,.017,4,7),0x8a8f90,[0,0,i*.105],[i%2?PI/2:0,PI/2,0]);q.add(new THREE.TorusGeometry(.13,.03,5,9,PI*1.3),0xb7bcbd,[0,0,1.45],[0,PI/2,0]).add(new THREE.ConeGeometry(.04,.16,5),0xb7bcbd,[0,.12,1.52]);weapon.add(q.mesh(mat));weapon.len=1.5}
 if(vero=='cristalda'){weapon.clear();mat.color.setHex(0xfff0e6)}
 root.scale.setScalar(scale);scene.add(root);
 return{root,J,mat,weapon}}

// Le tre lame del brigante
const WEAPONS={
 normanna:{n:'Spada normanna',d:'Equilibrata. Arte Maestrale: affondo in corsa e colpo a salire.',dmg:18,sp:1,reach:2.6,stag:1,len:1.25},
 saracena:{n:'Scimitarra saracena',d:'Veloce, corta. Arte Pizzica: danza di cinque giri di lama.',dmg:14,sp:1.22,reach:2.45,stag:.8,len:1.1},
 murgia:{n:'Spadone della Murgia',d:'Lento, spezza la guardia. Arte Spaccapietre: schianto che fa tremare il suolo.',dmg:28,sp:.79,reach:3.1,stag:1.45,len:1.65}};
function setBlade(a,id){a.weapon.children.forEach(m=>m.geometry.dispose());const w=a.weapon,q=new Geo(),S=0xcfd6da;w.clear();const m=a.bladeMat||(a.bladeMat=new THREE.MeshLambertMaterial({vertexColors:true}));
 if(id=='normanna')q.add(cyl(.02,.02,.2,6),0x3a2220,[0,0,0],[PI/2,0,0]).add(sph(.035,6),0xe0b25c,[0,0,-.12]).add(box(.035,.27,.04),0xe0b25c,[0,0,.11]).add(box(.022,.075,.95),S,[0,0,.6],[0,0,0],[1,1,1],.02).add(new THREE.ConeGeometry(.038,.2,4),S,[0,0,1.17],[PI/2,0,0],[.35,1,1.3]).add(box(.028,.02,.8),0x8d979c,[0,0,.55]);
 if(id=='saracena'){q.add(cyl(.02,.02,.17,6),0x3a2220,[0,0,0],[PI/2,0,0]).add(box(.03,.17,.03),0xe0b25c,[0,0,.1]);for(let i=0;i<8;i++)q.add(box(.018,.085+(i>4?(i-4)*.012:0),.15),S,[0,.006*i*i,.17+i*.125],[-.09*i,0,0],[1,1,1],.02)}
 if(id=='murgia')q.add(cyl(.026,.026,.38,6),0x3a2220,[0,0,-.03],[PI/2,0,0]).add(sph(.05,6),0x9a8f86,[0,0,-.24]).add(box(.05,.4,.06),0x9a8f86,[0,0,.18]).add(box(.034,.19,1.25),0xb8bcbd,[0,0,.83],[0,0,0],[1,1,1],.05).add(new THREE.ConeGeometry(.095,.24,4),0xb8bcbd,[0,0,1.57],[PI/2,0,0],[.25,1,1.4]).add(box(.04,.05,1.1),0x7f8688,[0,0,.75]);
 w.add(q.mesh(m));w.len=WEAPONS[id].len}
const PA={
 l:[mk({hits:[{t:.25,k:'diag',m:1,s:1,adv:.8}],dur:.78,can:.4}),mk({hits:[{t:.24,k:'hback',m:1,s:1,adv:.8}],dur:.76,can:.39}),mk({hits:[{t:.32,k:'thrust',m:1.35,s:1.4,adv:1.3}],dur:.95,can:.54})],
 h:mk({hits:[{t:.5,k:'over',m:1.9,s:2.8,adv:1.1}],dur:1.1,can:.72,charge:.36}),
 normanna:mk({hits:[{t:.35,k:'thrust',m:2.4,s:4,adv:5},{t:.75,k:'rise',m:2.6,s:4,adv:.6}],dur:1.25,can:.95,art:1}),
 saracena:mk({hits:[.34,.56,.78,1,1.3].map((t,i)=>({t,k:'spin',m:i==4?2.2:1.2,s:1.8,adv:.7,arc:4,rm:1.15})),dur:1.75,can:1.5,art:1}),
 murgia:mk({hits:[{t:.7,k:'leap',m:3.6,s:9,adv:2,arc:4,rm:1.25,aoe:1}],dur:1.4,can:1.1,art:1})};

// Nemici. min/max = distanza, m = moltiplicatore danno, fury = solo parata perfetta
const ET={
 schermidore:{n:'Danzatore della scherma',hp:92,dmg:18,scale:1,reach:2.2,spd:4,stag:62,tears:52,cd:[.4,1.1],pref:2.3,atk:[
  mk({min:0,max:2.8,hits:[{t:.5,k:'diag',adv:.8},{t:.86,k:'hback',adv:.7},{t:1.5,k:'thrust',adv:1.3,m:1.2}],dur:2}),mk({min:2.4,max:6,hits:[{t:.72,k:'thrust',adv:4}],dur:1.3}),mk({min:0,max:3,hits:[{t:.7,k:'spin',arc:4,adv:.8},{t:1.12,k:'spin',arc:4,adv:.8}],dur:1.9})]},
 musiva:{n:'Figura del mosaico',hp:120,dmg:21,scale:1.12,reach:2.9,spd:2.8,stag:90,tears:62,cd:[.8,1.7],pref:2.7,atk:[
  mk({min:0,max:3.2,hits:[{t:.75,k:'horiz',adv:.7,arc:1.5}],dur:1.5}),mk({min:0,max:3.2,hits:[{t:.72,k:'diag',adv:.7},{t:1.2,k:'rise',adv:.6},{t:2,k:'over',adv:1,m:1.3}],dur:2.8}),mk({min:3,max:6.5,fury:1,hits:[{t:1.15,k:'thrust',adv:4,m:1.6}],dur:2})]},
 elefante:{n:'Elefante del mosaico',hp:290,dmg:29,scale:1.4,reach:3,spd:2,stag:150,tears:140,cd:[.9,1.8],pref:2.7,heavy:1,atk:[
  mk({min:0,max:3.6,hits:[{t:1,k:'over',adv:.9,m:1.2}],dur:1.9}),mk({min:0,max:3.5,hits:[{t:.95,k:'horiz',adv:.7,arc:1.7},{t:1.75,k:'hback',adv:.7,arc:1.7}],dur:2.6}),mk({min:0,max:6,fury:1,hits:[{t:1.4,k:'leap',adv:4,m:1.5,arc:4,aoe:1}],dur:2.5})]},
 leucasia:{n:'Leucasia, la sirena bianca',boss:1,hp:1250,dmg:29,scale:1.5,reach:3.9,spd:3.2,stag:320,tears:3000,cd:[.35,.9],pref:3.3,heavy:1,atk:[
  mk({min:0,max:4.4,hits:[{t:.8,k:'horiz',adv:1,arc:1.6},{t:1.35,k:'hback',adv:.9,arc:1.6},{t:2.2,k:'over',adv:1.4,m:1.3}],dur:3}),
  mk({min:0,max:4.2,hits:[{t:.72,k:'diag',adv:1},{t:1.62,k:'rise',adv:1.1,m:1.15}],dur:2.4}),
  mk({min:4,max:12,hits:[{t:.98,k:'thrust',adv:7.5,m:1.15}],dur:1.9}),
  mk({min:5,max:24,hits:[{t:.95,k:'cast',proj:1,fan:3}],dur:1.9}),
  mk({min:0,max:9,fury:1,hits:[{t:1.45,k:'leap',adv:6,m:1.5,arc:4,aoe:1}],dur:2.6}),
  mk({min:0,max:24,p2:1,hits:[{t:.9,k:'cast',cav:1}],dur:2.2}),
  mk({min:0,max:24,p2:1,hits:[{t:.9,k:'cast',proj:1,fan:10,giro:1},{t:1.7,k:'cast',proj:1,fan:10,giro:1}],dur:2.7}),
  mk({min:0,max:4.6,p2:1,hits:[{t:.8,k:'spin',arc:4,adv:1.2},{t:1.3,k:'spin',arc:4,adv:1.2},{t:2.15,k:'over',adv:1.6,m:1.35}],dur:3})]},
 contadino:{n:'Contadino secco',hp:62,dmg:15,scale:1,reach:2.2,spd:3.1,stag:55,tears:28,cd:[.8,1.8],pref:2.1,atk:[
  mk({min:0,max:2.7,hits:[{t:.68,k:'diag',adv:.6}],dur:1.35}),mk({min:0,max:2.7,hits:[{t:.62,k:'diag',adv:.6},{t:1.12,k:'hback',adv:.6}],dur:1.8}),mk({min:2.6,max:5,hits:[{t:.92,k:'over',adv:3.2,m:1.3}],dur:1.7})]},
 fantoccio:{n:'Fantoccio di cartapesta',hp:96,dmg:19,scale:1.12,reach:3.2,spd:2.6,stag:80,tears:46,cd:[.9,1.9],pref:3,atk:[
  mk({min:0,max:3.6,hits:[{t:.72,k:'thrust',adv:.7}],dur:1.4}),mk({min:0,max:3.4,hits:[{t:.7,k:'thrust',adv:.5},{t:1.35,k:'horiz',adv:.4,arc:1.5}],dur:2.1}),mk({min:2,max:6,fury:1,hits:[{t:1.15,k:'thrust',adv:3.8,m:1.7}],dur:2.1})]},
 bandista:{n:'Bandista della grancassa',hp:200,dmg:26,scale:1.28,reach:2.8,spd:2.1,stag:130,tears:95,cd:[.9,1.8],pref:2.5,heavy:1,atk:[
  mk({min:0,max:3.2,hits:[{t:1.02,k:'over',adv:.8,m:1.2}],dur:1.9}),mk({min:0,max:3,hits:[{t:.88,k:'horiz',adv:.5,arc:1.6},{t:1.62,k:'hback',adv:.6,arc:1.6}],dur:2.4}),mk({min:0,max:5,fury:1,hits:[{t:1.4,k:'leap',adv:3.2,m:1.6,arc:4,aoe:1}],dur:2.5})]},
 pescatore:{n:'Pescatore annegato',hp:52,dmg:13,scale:1,reach:2.7,spd:2.7,stag:50,tears:24,cd:[1,2],pref:2.6,atk:[
  mk({min:0,max:3.1,hits:[{t:.78,k:'thrust',adv:.7}],dur:1.5}),mk({min:0,max:3,hits:[{t:.7,k:'thrust',adv:.5},{t:1.3,k:'horiz',adv:.5,arc:1.4}],dur:2}),mk({min:3,max:6,hits:[{t:1.05,k:'thrust',adv:3.4,m:1.2}],dur:1.9})]},
 galeotto:{n:'Galeotto',hp:78,dmg:18,scale:1.06,reach:2.6,spd:2.3,stag:70,tears:34,cd:[.9,1.8],pref:2.4,atk:[
  mk({min:0,max:3,hits:[{t:.95,k:'horiz',adv:.8,arc:1.6}],dur:1.7}),mk({min:0,max:3,hits:[{t:.85,k:'diag',adv:.6},{t:1.65,k:'over',adv:.8,m:1.3}],dur:2.5}),mk({min:3,max:5.5,hits:[{t:1.15,k:'over',adv:3,m:1.3}],dur:2.1})]},
 frate:{n:'Frate di Kàlena',hp:55,dmg:15,scale:1.04,reach:2.6,spd:2.2,stag:50,tears:38,cd:[1.3,2.4],pref:7,atk:[
  mk({min:4,max:15,hits:[{t:1,k:'cast',proj:1}],dur:1.8}),mk({min:0,max:3.1,hits:[{t:.8,k:'thrust',adv:.7}],dur:1.6}),mk({min:0,max:3.4,hits:[{t:.85,k:'horiz',adv:.4,arc:1.6}],dur:1.7})]},
 dama:{n:'La Figlia del Barbarossa',boss:1,hp:560,dmg:21,scale:1.45,reach:3.7,spd:2.8,stag:250,tears:520,cd:[.6,1.3],pref:3.2,heavy:1,atk:[
  mk({min:0,max:4.2,hits:[{t:.86,k:'horiz',adv:1,arc:1.6},{t:1.6,k:'hback',adv:.9,arc:1.6}],dur:2.5}),
  mk({min:0,max:4,hits:[{t:.8,k:'diag',adv:1},{t:1.7,k:'over',adv:1.2,m:1.3}],dur:2.7}),
  mk({min:4,max:11,hits:[{t:1.05,k:'thrust',adv:6.5,m:1.1}],dur:2}),
  mk({min:0,max:8,fury:1,hits:[{t:1.45,k:'leap',adv:5,m:1.5,aoe:1,arc:4}],dur:2.7}),
  mk({min:0,max:24,p2:1,hits:[{t:.9,k:'cast',cav:1}],dur:2.4}),mk({min:4,max:20,p2:1,hits:[{t:.8,k:'cast',proj:1},{t:1.3,k:'cast',proj:1}],dur:2.1}),
  mk({min:0,max:4.4,p2:1,hits:[{t:.85,k:'spin',arc:4,adv:1.2},{t:1.4,k:'spin',arc:4,adv:1.2},{t:2.2,k:'over',adv:1.4,m:1.3}],dur:3.1})]},
 cavaliere:{n:'Il Cavaliere del Rosone',boss:1,hp:800,dmg:26,scale:1.62,reach:4.1,spd:2.7,stag:300,tears:800,cd:[.4,1],pref:3.6,heavy:1,atk:[
  mk({min:0,max:4.6,hits:[{t:.82,k:'diag',adv:1.2},{t:1.5,k:'hback',adv:1,arc:1.6}],dur:2.3}),
  mk({min:0,max:4.4,hits:[{t:.74,k:'diag',adv:1},{t:1.26,k:'rise',adv:1},{t:2.2,k:'over',adv:1.4,m:1.35}],dur:3.1}),
  mk({min:4,max:11,hits:[{t:.98,k:'thrust',adv:7,m:1.15}],dur:1.9}),
  mk({min:0,max:9,fury:1,hits:[{t:1.45,k:'leap',adv:6,m:1.55,aoe:1,arc:4}],dur:2.6}),
  mk({min:0,max:4.5,p2:1,hits:[{t:.9,k:'spin',arc:4,adv:1.5},{t:1.4,k:'spin',arc:4,adv:1.5},{t:2.15,k:'over',adv:1.6,m:1.35}],dur:3})]},
 tarantata:{n:'La Tarantata',boss:1,hp:640,hp2:820,dmg:23,scale:1.34,reach:3.2,spd:3.7,stag:290,tears:1500,cd:[.25,.8],pref:2.8,heavy:1,atk:[
  mk({min:0,max:3.8,hits:[{t:.62,k:'diag',adv:.9},{t:.98,k:'hback',adv:.7},{t:1.34,k:'diag',adv:.7},{t:2.06,k:'thrust',adv:2,m:1.3}],dur:2.9}),
  mk({min:0,max:4.4,hits:[{t:.74,k:'spin',arc:4,adv:1},{t:1.1,k:'spin',arc:4,adv:1},{t:1.46,k:'spin',arc:4,adv:1},{t:2.3,k:'over',adv:1.5,m:1.35}],dur:3.1}),
  mk({min:3.5,max:11,hits:[{t:.82,k:'thrust',adv:7.5},{t:1.3,k:'rise',adv:.8}],dur:2.1}),
  mk({min:0,max:8,fury:1,hits:[{t:1.2,k:'thrust',adv:5.5,m:1.6}],dur:2.2}),
  mk({min:5,max:20,p2:1,hits:[{t:.7,k:'cast',proj:1},{t:1.06,k:'cast',proj:1},{t:1.42,k:'cast',proj:1}],dur:2.1}),
  mk({min:0,max:7,p2:1,fury:1,legs:1,hits:[{t:1.25,k:'leap',adv:4,m:1.6,arc:4,aoe:1}],dur:2.3}),
  mk({min:0,max:4.2,p2:1,legs:1,hits:[{t:.6,k:'horiz',adv:.7},{t:.96,k:'hback',adv:.7},{t:1.32,k:'horiz',adv:.7},{t:1.68,k:'hback',adv:.7},{t:2.4,k:'spin',arc:4,adv:1.2,m:1.2},{t:2.76,k:'spin',arc:4,adv:1.2,m:1.2}],dur:3.6})]}};
const SPAWN=[['contadino',3,14,PI],['contadino',-5,25,0],['contadino',4,34,2.4],['fantoccio',0,46,PI],['contadino',11,43,PI,1],
 ['contadino',4,76,PI],['fantoccio',-6,86,2],['contadino',5,92,PI,1],['bandista',-3,97,PI],['fantoccio',5,103,PI],['contadino',-6,107,PI],
 ['contadino',-4,203,PI],['fantoccio',4,209,PI,1],['bandista',-4,215,PI],
 ['pescatore',40,-617,2.6],['pescatore',30,-598,-3],['contadino',33,-588,-2.4],['pescatore',22,-571,2.4],['fantoccio',11,-552,2.2],['pescatore',-5.6,-539.6,2.4],['contadino',3.6,-524.4,-2.4],['pescatore',4.6,-522.8,-2.6],['fantoccio',-8.2,-509.8,2.4],['pescatore',2.2,-495.2,-2.4],['bandista',-19.6,-501.6,.2],
 ['contadino',-18,-472.5,-2.7],['pescatore',-7,-461.5,-2.2,1],['contadino',-5,-459.7,-2.2],['fantoccio',-7.8,-446,2.9],['dama',0,-400,PI],
 ['galeotto',5,-1166.5,2.6],['galeotto',22,-1157,2.4],['galeotto',17.6,-1159,2.2],['galeotto',20.4,-1144,PI],['galeotto',19.4,-1130,PI,1],['galeotto',28.2,-1137.4,-1.6],['frate',19.5,-1114,PI],['frate',-4.6,-1026,PI],['frate',4.6,-1026,PI],['frate',2.6,-1014,PI,1],
 ['schermidore',1,1017,PI],['pescatore',3,1029,PI,1],['schermidore',-4.5,1046,2.6],['schermidore',4,1050,PI,1],['musiva',-3,1073,PI],['musiva',3,1080,PI],['elefante',-2.5,1090,PI],['musiva',3,1093,-2.6,1],
 ['schermidore',7,1118,PI],['pescatore',-4,1137,2.4,1],['bandista',0,1141,PI,1],['schermidore',8.5,1155,PI,1],['frate',5.5,1163,PI,1],['leucasia',0,1220,PI],
 ['cavaliere',0,150,PI],['tarantata',0,256,PI]];
const ITEMS=[[-14,51,'oil'],[-6.5,102.5,'oil'],[12,20,'tears'],[-12,58.9+31,'tears'],[-8,223,'oil'],[5.8,188,'tears'],[49,-645.5,'tears'],[7.2,-549,'oil'],[-29.5,-484,'tears'],[-19.6,-504.2,'tears'],[28.6,-1139.4,'oil'],[25.2,-1158.4,'tears'],[-7.4,-1015,'tears'],
 [39,-624,'frisella'],[4,-526,'pepe'],[-17.6,-488,'frisella'],[-9.6,-446.8,'sale'],[19.2,-1134.4,'frisella'],[-3.6,-1013.2,'sale'],
 [-2.6,2024.6,'tears'],[5.2,2053,'frisella'],[-7.6,2071,'pepe'],[25.8,2087,'oil'],[7.2,2092.4,'tears'],[-9,2141,'sale'],[1.4,2173,'frisella'],[-8.4,2190,'tears'],[-3.4,2207,'pepe'],
 [13,30,'frisella'],[-12.6,40,'pepe'],[11,70,'frisella'],[-11.6,110,'sale'],[5.4,170,'frisella'],[-8.4,200,'pepe'],[1.6,1017,'frisella'],[-7,1050,'sale'],[6.6,1096,'pepe'],[10.4,1120,'tears'],[-6.4,1136,'frisella'],[10.6,1157,'oil'],[5.8,1174.6,'pepe']];
