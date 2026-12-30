// Dettagli visivi per PC: superfici, erba, papaveri, bucato, lanterne, rondini
const NOISE=`float cH(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float cN(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(cH(i),cH(i+vec3(1,0,0)),f.x),mix(cH(i+vec3(0,1,0)),cH(i+vec3(1,1,0)),f.x),f.y),mix(mix(cH(i+vec3(0,0,1)),cH(i+vec3(1,0,1)),f.x),mix(cH(i+vec3(0,1,1)),cH(i+vec3(1,1,1)),f.x),f.y),f.z);}
`;
const viva=[];
{const pc=!COARSE&&QL()>0;
 const surf=(m,dirt)=>{m.onBeforeCompile=s=>{s.vertexShader='varying vec3 vWp;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader='varying vec3 vWp;\n'+NOISE+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  {float a=cN(vWp*.55),b=cN(vWp*2.7),c=cN(vWp*13.);float k=a*.45+b*.33+c*.22;diffuseColor.rgb*=.80+.40*k;
  ${dirt?'float lo=smoothstep(1.5,0.,vWp.y+(b-.5)*1.3);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.50,.27,.19),lo*.28);float st=smoothstep(.56,.8,cN(vec3(vWp.x*3.,vWp.y*.35,vWp.z*3.)));diffuseColor.rgb*=1.-st*.09;':''}}`)};m.customProgramCacheKey=()=>'surf'+(dirt?1:0);m.needsUpdate=true};
 if(pc){surf(SM,true);scene.traverse(o=>{if(o.isMesh&&o.material.isMeshLambertMaterial&&o.material!==SM)surf(o.material,false)});
  // personaggi: grana della stoffa e luce di bordo
  const _rig=rig;rig=function(t,s){const r=_rig(t,s);r.root.traverse(o=>{const m=o.material;if(!m||!m.isMeshLambertMaterial||m.userData.p)return;m.userData.p=1;m.onBeforeCompile=q=>{q.vertexShader='varying vec3 vOp;varying float vRm;\n'+q.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvOp=position;vRm=1.-abs(dot(normalize(transformedNormal),normalize(-mvPosition.xyz)));');
   q.fragmentShader='varying vec3 vOp;varying float vRm;\n'+NOISE+q.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=.82+.22*cN(vOp*16.)+.16*cN(vOp*60.);').replace('#include <fog_fragment>','gl_FragColor.rgb+=pow(vRm,3.)*vec3(.34,.25,.21);\n#include <fog_fragment>')};m.customProgramCacheKey=()=>'pers'});
   if(t=='player')r.bladeMat=new THREE.MeshPhongMaterial({vertexColors:true,shininess:55,specular:0xaab4bb});return r};
  // colori oltre il bianco: la post-produzione li trasforma in alone
  focare.forEach(f=>f.fl.forEach((m,i)=>m.material.color.multiplyScalar([1.3,1.6,1.9][i])));lumM[0].color.setScalar(1.7);
 }
 // erba e papaveri a istanze, piegati dal vento e dal passo
 const gU={t:skyU.t,pl:{value:new V3(0,0,-99)}};viva.push((dt,p)=>gU.pl.value.set(p.x,0,p.z));
 const wind=m=>{m.onBeforeCompile=s=>{s.uniforms.uT=gU.t;s.uniforms.uP=gU.pl;s.vertexShader='uniform float uT;uniform vec3 uP;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  {vec3 o=vec3(instanceMatrix[3]);vec3 w=(modelMatrix*vec4(o,1.)).xyz;float h=position.y*position.y*1.4;transformed.x+=h*(sin(uT*1.9+w.x*.5+w.z*.35)*.28+sin(uT*5.+w.x*2.)*.06);transformed.z+=h*.18*sin(uT*1.4+w.z*.6);vec2 d=w.xz-uP.xz;float k=smoothstep(1.1,0.,length(d))*position.y;transformed.xz+=normalize(d+.001)*k*.8;transformed.y-=k*.45;}`)};m.customProgramCacheKey=()=>'vento';return m};
 const tuft=()=>{const p=[],c=[];for(let i=0;i<6;i++){const a=i*1.05+rnd(),r=rr(.02,.14),h=rr(.32,.72),w=.022,lx=Math.cos(a)*r,lz=Math.sin(a)*r,bx=Math.cos(a)*h*.4,bz=Math.sin(a)*h*.4,q=-Math.sin(a)*w,s=Math.cos(a)*w,k=rr(.8,1.1);
  p.push(lx-q,0,lz-s,lx+q,0,lz+s,lx+bx*.4,h*.6,lz+bz*.4, lx+bx*.4-q*.7,h*.6,lz+bz*.4-s*.7,lx+bx*.4+q*.7,h*.6,lz+bz*.4+s*.7,lx+bx,h,lz+bz);for(let v=0;v<6;v++){const t=v<2?.55:v<5?.85:1.15;c.push(.74*t*k,.56*t*k,.30*t*k)}}return[p,c]};
 const papa=()=>{const p=[],c=[],T=(a,col)=>{p.push(...a);for(let i=0;i<3;i++)c.push(...col)};T([-.008,0,0,.008,0,0,0,.5,0],[.3,.36,.2]);for(let i=0;i<5;i++){const a=i*1.257,b=a+1.0;T([0,.48,0,Math.cos(a)*.085,.55,Math.sin(a)*.085,Math.cos(b)*.085,.54,Math.sin(b)*.085],[.86,.1,.07])}T([-.02,.5,-.02,.02,.5,-.02,0,.53,.02],[.08,.04,.06]);return[p,c]};
 const geoOf=([p,c])=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));const n=[];for(let i=0;i<p.length/3;i++)n.push(0,1,0);g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));return g};
 const field=(mk,n,ok,S)=>{const cell={},g0=geoOf(mk()),mat=wind(new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide})),D=new THREE.Object3D();
  for(let i=0,t=0;i<n&&t<n*6;t++){const[x,z]=ok();if(x===null)continue;i++;const k=Math.floor(x/20)+'_'+Math.floor(z/20);(cell[k]=cell[k]||[]).push([x,z])}
  for(const k in cell){const[a,b]=k.split('_').map(v=>+v*20+10),L=cell[k],g=g0.clone();g.boundingSphere=new THREE.Sphere(new V3(0,.4,0),16);const m=new THREE.InstancedMesh(g,mat,L.length);L.forEach(([x,z],i)=>{D.position.set(x-a,.01,z-b);D.rotation.y=rnd()*6.3;D.scale.setScalar(rr(S[0],S[1]));D.updateMatrix();m.setMatrixAt(i,D.matrix)});m.position.set(a,0,b);m.receiveShadow=true;m.userData.erba=1;scene.add(m)}};
 const free=(x,z)=>!cols.some(c=>(x-c.x)**2+(z-c.z)**2<(c.r+.15)**2);
 const clump=(x,z)=>Math.sin(x*.7+Math.sin(z*.4)*2)+Math.sin(z*.55+x*.2)>rr(-1.3,.9);
 const campo=()=>{const u=rnd();let x,z;if(u<.62){x=rr(-16,16);z=rr(-10,54.4);if(Math.abs(x)<3.15)return[null]}else if(u<.88){x=(rnd()<.5?-1:1)*rr(17.4,42);z=rr(-24,120)}else{x=rr(-10,10);z=rr(198,227)}return clump(x,z)&&free(x,z)?[x,z]:[null]};
 const mareB=()=>{const a=rnd()*6.283,r=rr(12,20);const x=Math.sin(a)*r,z=250+Math.cos(a)*r;return Math.cos(a)<-.93||!free(x,z)?[null]:[x,z]};
 if(pc){const k=[0,.4,1,1.7][QL()];field(tuft,11000*k|0,campo,[.6,1.25]);field(tuft,1300*k|0,mareB,[.4,.8]);field(papa,1500*k|0,campo,[.7,1.15]);field(papa,260*k|0,mareB,[.6,.9]);
  // lanterne e ceri
  const g=new Geo(),hot=[],glow=[];const lamp=(x,y,z)=>{g.add(box(.2,.05,.2),0x2b2020,[x,y+.19,z]).add(box(.2,.04,.2),0x2b2020,[x,y-.17,z]);for(const a of[-1,1])for(const b of[-1,1])g.add(box(.025,.34,.025),0x2b2020,[x+a*.085,y,z+b*.085]);hot.push([x,y,z,.085,.24]);glow.push(x,y,z)};
  for(const[x,z,r,f]of[[-9,67,4,1.4],[9.4,71,4.1,-1.5],[-10,79,3.9,1.2],[-1,85,3.3,PI],[10.4,86.5,4,-1.6],[-10,95.5,4.2,1.5],[9.8,99,3.9,-1.4],[1,105,3,PI],[-9.6,111,3.6,1.6],[10.2,112,3.6,-1.6]]){const s=Math.sin(f),c=Math.cos(f);lamp(x+s*(r+.3)+c*1.15,2.1,z+c*(r+.3)-s*1.15)}
  for(const s of[-1,1])for(const z of[170,175.5,181,186.5])for(let i=0;i<5;i++){const a=i*1.3+z,x=s*4.3+Math.cos(a)*.85,w=z+Math.sin(a)*.85,h=rr(.15,.42);g.add(cyl(.045,.055,h,7),0xeadfc8,[x,h/2,w]);hot.push([x,h+.06,w,.025,.1]);if(i%2)glow.push(x,h+.08,w)}
  scene.add(g.mesh(SM));const hm=new THREE.InstancedMesh(new THREE.SphereGeometry(1,6,5),new THREE.MeshBasicMaterial({color:new THREE.Color(2.4,1.45,.6),fog:false}),hot.length),O=new THREE.Object3D();hot.forEach(([x,y,z,r,h],i)=>{O.position.set(x,y,z);O.scale.set(r,h/2,r);O.updateMatrix();hm.setMatrixAt(i,O.matrix)});hm.frustumCulled=false;scene.add(hm);
  const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.Float32BufferAttribute(glow,3));const gm=new THREE.PointsMaterial({size:1.5,map:lumM[0].map,color:0x7a4218,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false});scene.add(new THREE.Points(gg,gm));viva.push(()=>gm.size=1.45+Math.sin(skyU.t.value*11)*.06+Math.sin(skyU.t.value*4.3)*.08);
  // bucato steso tra i trulli
  const tela=new THREE.MeshLambertMaterial({color:0xf1e9dd,side:THREE.DoubleSide});tela.onBeforeCompile=s=>{s.uniforms.uT=gU.t;s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n{float h=.5-uv.y;vec3 w=(modelMatrix*vec4(position,1.)).xyz;transformed.z+=(h+.5)*(sin(uT*2.1+w.x*1.7+position.y*2.)*.22+.12*sin(uT*3.7+w.x*3.));}')};tela.customProgramCacheKey=()=>'tela';
  const ln=[];for(const[x0,y0,z0,x1,y1,z1]of[[-6.4,4.5,73,6.4,4.7,75.5],[-7,4.6,90.5,7,4.5,92],[-6.6,4.4,101,6.8,4.6,102.5]]){for(let i=0;i<10;i++){const a=i/10,b=(i+1)/10,sg=u=>-Math.sin(u*PI)*.5;ln.push(lerp(x0,x1,a),lerp(y0,y1,a)+sg(a),lerp(z0,z1,a),lerp(x0,x1,b),lerp(y0,y1,b)+sg(b),lerp(z0,z1,b))}
   for(let i=1;i<8;i++){if(rnd()<.2)continue;const u=(i+.3)/8.6,w=rr(.7,1.25),h=rr(.8,1.35),m=new THREE.Mesh(new THREE.PlaneGeometry(w,h,5,5),tela.clone());m.material.onBeforeCompile=tela.onBeforeCompile;m.material.customProgramCacheKey=tela.customProgramCacheKey;m.material.color.set([0xf1e9dd,0xe6dccb,0xb3392f,0x6d8296][rnd()<.6?0:rnd()*4|0]);m.position.set(lerp(x0,x1,u),lerp(y0,y1,u)-Math.sin(u*PI)*.5-h/2,lerp(z0,z1,u));m.rotation.y=-Math.atan2(z1-z0,x1-x0);m.castShadow=true;scene.add(m)}}
  const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(ln,3));scene.add(new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:0x3a2c2c})));
  // rondini attorno al campanile e sulla scogliera
  const bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.Float32BufferAttribute([0,0,.2,-.09,0,0,.09,0,0, -.09,0,0,0,0,-.3,.09,0,0, -.05,0,.08,-.62,.0,-.2,-.05,0,-.06, .05,0,-.06,.62,0,-.2,.05,0,.08],3));
  const N=34,bm=new THREE.InstancedMesh(bg,new THREE.MeshBasicMaterial({color:0x140d16,side:THREE.DoubleSide}),N),Q=new THREE.Object3D(),B1=[...Array(N)].map((_,i)=>({c:i%2?[18,27,169]:[4,15,245],r:rr(6,17),s:rr(.35,.7)*(rnd()<.5?1:-1),p:rnd()*7,h:rr(-4,5)}));bm.frustumCulled=false;scene.add(bm);
  viva.push(()=>{const t=skyU.t.value;B1.forEach((b,i)=>{const a=b.p+t*b.s,r=b.r*(1+.25*Math.sin(t*.4+b.p));Q.position.set(b.c[0]+Math.cos(a)*r,b.c[1]+b.h+Math.sin(t*.7+b.p*3)*1.6,b.c[2]+Math.sin(a)*r);Q.rotation.set(0,-a+(b.s>0?0:PI),b.s>0?-.5:.5);Q.scale.set(.72+.28*Math.sin(t*13+b.p*9),1,1).multiplyScalar(1.25);Q.updateMatrix();bm.setMatrixAt(i,Q.matrix)});bm.instanceMatrix.needsUpdate=true});
 }}
// Ogni zona sta in un gruppo: si disegna solo quella in cui sei
const gA=new THREE.Group();gA.add(...scene.children.filter(o=>!o.isLight&&o!==sky&&o!==gB&&o!==gC&&o!==gD&&o!==gE&&o!==sun.target));scene.add(gA);
// Ombre secondo la qualità
function ombre(){const q=QL(),r=[17,19,25,30][q],n=[1024,2048,2048,4096][q],c=sun.shadow.camera;if(COARSE)return;Object.assign(c,{left:-r,right:r,top:r,bottom:-r});c.updateProjectionMatrix();if(sun.shadow.mapSize.x!=n){sun.shadow.mapSize.set(n,n);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}sun.shadow.normalBias=q>1?.03:.045;
 }
