// Mondo: geometrie statiche, cielo, mare, collisioni
const $=id=>document.getElementById(id),V3=THREE.Vector3,PI=Math.PI;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*rnd();
const angd=(a,b)=>{let d=(b-a)%(2*PI);if(d>PI)d-=2*PI;if(d<-PI)d+=2*PI;return d};
const box=(w,h,d)=>new THREE.BoxGeometry(w,h,d),cyl=(a,b,h,n=8,o)=>new THREE.CylinderGeometry(a,b,h,n,1,!!o),sph=(r,n=8)=>new THREE.SphereGeometry(r,n,Math.max(4,n*.7|0)),ico=(r,d=0)=>new THREE.IcosahedronGeometry(r,d);

// Accumulatore di geometria a facce piatte con colore per vertice
class Geo{
 constructor(){this.p=[];this.c=[]}
 add(g,col,p=[0,0,0],r=[0,0,0],s=[1,1,1],jit=.06){
  if(g.index)g=g.toNonIndexed();
  const m=new THREE.Matrix4().compose(new V3(...p),new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)),new V3(...s));
  const a=g.attributes.position,v=new V3(),c=new THREE.Color(col);
  for(let i=0;i<a.count;i+=3){const k=1+(rnd()-.5)*2*jit;
   for(let q=0;q<3;q++){v.fromBufferAttribute(a,i+q).applyMatrix4(m);this.p.push(v.x,v.y,v.z);this.c.push(c.r*k,c.g*k,c.b*k)}}
  return this}
 mesh(mat,sh=true){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));g.computeVertexNormals();
  const m=new THREE.Mesh(g,mat);m.castShadow=m.receiveShadow=sh;return m}}

// Colori e luci come sono scritti, senza conversioni; LUX riporta le intensita' alle unita' di Three.js attuale
THREE.ColorManagement.enabled=false;const LUX=PI;
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(58,1,.1,900);
const renderer=new THREE.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'});
renderer.outputColorSpace=THREE.LinearSRGBColorSpace;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
const FOG0=new THREE.Color(0x8f5a52),FOG1=new THREE.Color(0xbfdcea);
scene.fog=new THREE.FogExp2(FOG0.getHex(),.0125);
const hemi=new THREE.HemisphereLight(0x9aa3cc,0xa85a3a,.8*LUX);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xffe9d0,.85*LUX);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
Object.assign(sun.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:1,far:90});sun.shadow.bias=-.0015;sun.shadow.normalBias=.04;
scene.add(sun,sun.target);
const SM=new THREE.MeshLambertMaterial({vertexColors:true});

const ED=new V3(-.12,.36,1).normalize();
const skyU={day:{value:0},t:{value:0},e:{value:ED}};
const sky=new THREE.Mesh(new THREE.SphereGeometry(600,32,20),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:skyU,
 vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 d;uniform float day,t;uniform vec3 e;
 float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){vec3 v=normalize(d);float y=max(v.y,0.);
 vec3 s=mix(vec3(.80,.43,.30),vec3(.43,.25,.32),smoothstep(0.,.18,y));s=mix(s,vec3(.13,.10,.19),smoothstep(.12,.6,y));
 vec2 q=v.xz/(v.y+.25)*2.;float cl=n(q*1.5+t*.01)*.6+n(q*4.-t*.015)*.4;
 s=mix(s,s*1.35+vec3(.06,.02,.02),smoothstep(.5,.8,cl)*.55*(1.-smoothstep(.3,.8,y)));
 vec3 rx=normalize(cross(vec3(0,1,0),e)),uy=cross(e,rx);vec2 p=vec2(dot(v,rx),dot(v,uy));float r=length(p),a=atan(p.y,p.x);
 float f=step(0.,dot(v,e));float ray=.55+.45*n(vec2(a*3.2+t*.03,2.))+.3*n(vec2(a*11.,t*.05));
 float cor=f*exp(-max(r-.085,0.)*(13./ray));
 vec3 c1=s+vec3(1.,.93,.84)*cor*.95+f*vec3(.5,.2,.1)*exp(-r*4.)*.45;
 c1=mix(c1,vec3(.035,.02,.045),f*(1.-smoothstep(.082,.087,r)));
 c1+=f*vec3(1.,.5,.35)*smoothstep(.006,0.,abs(r-.087))*.5;
 if(y>.25&&h(floor(v.xz*220.))>.9985)c1+=.3;
 vec3 c2=mix(vec3(.80,.90,.95),vec3(.16,.47,.82),smoothstep(0.,.55,y))+f*vec3(1.,.95,.75)*(smoothstep(.09,.07,r)+exp(-r*7.)*.6);
 c2=mix(c2,vec3(1.),smoothstep(.62,.85,cl)*.5);
 gl_FragColor=vec4(mix(c1,c2,day),1.);}`}));
scene.add(sky);
const sea=new THREE.Mesh(new THREE.PlaneGeometry(1400,900),new THREE.ShaderMaterial({uniforms:skyU,vertexShader:'varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
 fragmentShader:`varying vec3 w;uniform float t,day;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){float a=n(w.xz*vec2(.25,.5)+t*.5)*.5+n(w.xz*vec2(.7,1.4)-t*.7)*.5;float dz=length(w.xz-cameraPosition.xz);
 vec3 c=mix(mix(vec3(.12,.10,.17),vec3(.30,.18,.22),a),mix(vec3(.03,.38,.52),vec3(.15,.66,.74),a),day);
 float g=exp(-pow((w.x-cameraPosition.x+ (w.z-cameraPosition.z)*.12)/(9.+dz*.09),2.));
 c+=g*smoothstep(.55,.8,a)*vec3(1.,.85,.7)*.8;
 gl_FragColor=vec4(mix(c,mix(vec3(.70,.41,.33),vec3(.75,.87,.93),day),smoothstep(90.,480.,dz)),1.);}`}));
sea.rotation.x=-PI/2;sea.position.set(0,-14,560);scene.add(sea);

// Texture del suolo
function tex(fn,rx,ry){const c=document.createElement('canvas');c.width=c.height=512;fn(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t}
const soil=g=>{g.fillStyle='#8c4128';g.fillRect(0,0,512,512);for(let i=0;i<5200;i++){const s=rr(1,7);g.fillStyle=['#7a3520','#9b4c2e','#6b2d1c','#a85a38','#83402a'][rnd()*5|0]+'88';g.fillRect(rnd()*512,rnd()*512,s,s*.6)}for(let i=0;i<130;i++){g.fillStyle='#c9b39a';g.beginPath();g.ellipse(rnd()*512,rnd()*512,rr(1,4),rr(1,3),rnd()*3,0,7);g.fill()}};
const chianche=g=>{g.fillStyle='#8d7c70';g.fillRect(0,0,512,512);for(let y=0;y<8;y++){let x=-rnd()*60;while(x<512){const w=rr(50,110),k=rr(175,218)|0;for(const o of[0,512,-512]){g.fillStyle=`rgb(${k},${k-14},${k-32})`;g.fillRect(x+3+o,y*64+3,w-5,58)}x+=w}}for(let i=0;i<1500;i++){g.fillStyle=rnd()<.5?'#ffffff18':'#5a302018';g.fillRect(rnd()*512,rnd()*512,rr(2,14),rr(2,8))}};
function flat(x0,z0,x1,z1,t,y=0){const m=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,z1-z0),new THREE.MeshLambertMaterial({map:t}));m.rotation.x=-PI/2;m.position.set((x0+x1)/2,y,(z0+z1)/2);m.receiveShadow=true;scene.add(m);return m}
flat(-160,-120,160,197,tex(soil,34,33));
flat(-3,-14,3,58,tex(chianche,1.2,14),.02);flat(-14,58,14,120,tex(chianche,5,11),.025);
flat(-7.6,162,7.6,196,tex(chianche,3,6),.03);
{const m=new THREE.Mesh(new THREE.CircleGeometry(21,48),new THREE.MeshLambertMaterial({map:tex(chianche,8,8)}));m.rotation.x=-PI/2;m.position.set(0,.035,142);m.receiveShadow=true;scene.add(m)}
flat(-11,196.9,11,229,tex(soil,3,4),.01);flat(-4.5,226,4.5,236,tex(soil,1.2,1.4),.012);
{const m=new THREE.Mesh(new THREE.CircleGeometry(21,48),new THREE.MeshLambertMaterial({map:tex(soil,5,5)}));m.rotation.x=-PI/2;m.position.set(0,.014,250);m.receiveShadow=true;scene.add(m)}

// Collisioni
const cols=[];const cc=(x,z,r)=>cols.push({x,z,r});
const gates={fog1:true,door:false,fog2:true,fog3:true,fog4:true,fog5:true};
const R=(x0,x1,z0,z1,on)=>({x0,x1,z0,z1,on}),C=(x,z,r)=>({x,z,r});
const walks=[R(-16,16,-10,54),R(-3,3,53,59),R(-13,13,58,118),R(-3.2,3.2,117,127,()=>gates.fog1),C(0,142,18),R(-2.4,2.4,157,166,()=>gates.door),R(-6.6,6.6,165,189.5),R(-2.6,2.6,188,197),R(-9.5,9.5,196,227),R(-3.4,3.4,226,235,()=>gates.fog2),C(0,250,18)];
// La zona di Peschici (z<-200) ha terreno e percorsi suoi, vedi peschici.js; il resto del mondo e' a quota 0
const inP=z=>z<-200&&z>-800;
const inS=z=>z<-800;
const inO=z=>z>400&&z<1600; // Salento, vedi salento.js
const inV=z=>z>1600; // Vieste, vedi vieste.js
const quota=(x,z)=>inP(z)?PES.quota(x,z):inS(z)?SEG.quota(x,z):inO(z)?SAL.quota(x,z):inV(z)?VIE.quota(x,z):0;
const inWalk=(x,z)=>inP(z)?PES.dentro(x,z):inS(z)?SEG.dentro(x,z):inO(z)?SAL.dentro(x,z):inV(z)?VIE.dentro(x,z):walks.some(w=>(!w.on||w.on())&&(w.r?(x-w.x)**2+(z-w.z)**2<w.r*w.r:x>w.x0&&x<w.x1&&z>w.z0&&z<w.z1));
function moveBody(p,dx,dz,rad){
 const st=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.3));dx/=st;dz/=st;
 for(let i=0;i<st;i++){
  if(inWalk(p.x+dx,p.z+dz)){p.x+=dx;p.z+=dz}
  else if(inWalk(p.x+dx,p.z))p.x+=dx;else if(inWalk(p.x,p.z+dz))p.z+=dz;
  for(const c of cols){const ex=p.x-c.x,ez=p.z-c.z,m=c.r+rad;if(Math.abs(ex)<m&&Math.abs(ez)<m){const d=Math.hypot(ex,ez);if(d<m){const k=m/(d||.01),nx=c.x+(ex||.01)*k,nz=c.z+ez*k;if(inWalk(nx,nz)){p.x=nx;p.z=nz}else{const px=c.x-ez/(d||1)*m*(ex*dz-ez*dx>0?1:-1);if(!inWalk(p.x,p.z)&&inWalk(px,p.z))p.x=px}}}}
 }}

// Pezzi di Puglia
const chunks={};const G=z=>chunks[Math.floor(z/32)]||(chunks[Math.floor(z/32)]=new Geo());
const LIME=0xf0e8dc,STONE=0x8f8781,ROCK=0xb7a48f;
function wall(x0,z0,x1,z1,h=1.1){const L=Math.hypot(x1-x0,z1-z0),a=-Math.atan2(z1-z0,x1-x0),n=Math.ceil(L/.62),rows=Math.round(h/.34);
 for(let i=0;i<n;i++)for(let r=0;r<rows;r++){if(r==rows-1&&rnd()<.25)continue;const u=(i+.5+(r%2)*.4)/n;const x=lerp(x0,x1,u),z=lerp(z0,z1,u);G(z).add(box(rr(.5,.78),rr(.3,.4),rr(.45,.7)),[0xb9aa98,0xa3968a,0xcabba6][rnd()*3|0],[x,.17+r*.33,z],[rr(-.1,.1),a+rr(-.15,.15),rr(-.1,.1)])}}
function trullo(x,z,r,face,solid=true){const g=G(z),h=r*.62+.7;
 g.add(cyl(r,r*1.06,h,18),LIME,[x,h/2,z],[0,0,0],[1,1,1],.02);
 const N=11,H=r*1.35;for(let i=0;i<N;i++){const u=i/N,R0=(r*1.08)*(1-u)**.92+.12;g.add(cyl(R0*.93,R0,H/N*1.12,16),i%2?STONE:0x7d7672,[x,h+H*(i+.5)/N,z],[0,rnd()*3,0],[1,1,1],.13)}
 g.add(cyl(.09,.24,.45,8),LIME,[x,h+H+.15,z]);g.add(sph(.2,8),LIME,[x,h+H+.5,z]);
 const dx=Math.sin(face),dz=Math.cos(face);
 g.add(box(1.15,2,.3),0x2a1b1c,[x+dx*(r-.02),1,z+dz*(r-.02)],[0,face,0]);
 g.add(box(1.6,.22,.42),0xcfc2b0,[x+dx*r,2.1,z+dz*r],[0,face,0]);
 g.add(box(.24,2.1,.42),0xcfc2b0,[x+dx*r+dz*.7,1.05,z+dz*r-dx*.7],[0,face,0]);g.add(box(.24,2.1,.42),0xcfc2b0,[x+dx*r-dz*.7,1.05,z+dz*r+dx*.7],[0,face,0]);
 // simbolo a calce sul cono
 const ry=h+H*.36,q=r*.74,sl=-Math.atan(r/H),e=new THREE.Euler(sl,face,0,'YXZ'),o=new THREE.Quaternion().setFromEuler(e),E=new THREE.Euler().setFromQuaternion(o),ea=[E.x,E.y,E.z],k=rnd()*3|0;
 const at=(a,b)=>{const v=new V3(a,b,.12).applyQuaternion(o);return[x+dx*q+v.x,ry+v.y,z+dz*q+v.z]};
 if(k==0){g.add(box(.13,r*.44,.06),LIME,at(0,0),ea);g.add(box(r*.28,.13,.06),LIME,at(0,r*.06),ea)}
 else if(k==1)g.add(new THREE.TorusGeometry(r*.15,.06,4,14),LIME,at(0,0),ea).add(box(.12,r*.3,.06),LIME,at(0,-r*.25),ea);
 else g.add(new THREE.TorusGeometry(r*.17,.07,4,12,PI),LIME,at(0,0),ea).add(box(.12,r*.34,.06),LIME,at(0,0),ea);
 if(solid)cc(x,z,r*1.06)}
function ulivo(x,z,s=1,dead=true,solid=true){const g=G(z),bark=dead?0x5b4a44:0x6d5a4b;let px=x,pz=z,y=0,a=rnd()*6;
 for(let i=0;i<5;i++){const r0=(.82-i*.1)*s,r1=(.74-i*.1)*s,nx=px+rr(-.22,.22)*s,nz=pz+rr(-.22,.22)*s;for(let k=0;k<3;k++)g.add(cyl(r1*.62,r0*.66,.62*s,6),bark,[(px+nx)/2+Math.cos(a+k*2.1)*r0*.42,y+.28*s,(pz+nz)/2+Math.sin(a+k*2.1)*r0*.42],[rr(-.2,.2),rnd()*3,rr(-.2,.2)],[1,1,1],.14);px=nx;pz=nz;y+=.5*s;a+=.45}
 for(let b=0;b<5;b++){let q=new V3(px,y-.1,pz),d=new V3(Math.cos(b*1.26+a),rr(.55,1.1),Math.sin(b*1.26+a)).normalize(),L=1.2*s,r=.24*s;
  for(let k=0;k<4;k++){const e=q.clone().addScaledVector(d,L),m=q.clone().add(e).multiplyScalar(.5),E=new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new V3(0,1,0),d));g.add(cyl(r*.6,r,L*1.08,5),bark,m.toArray(),[E.x,E.y,E.z],[1,1,1],.12);q=e;d.add(new V3(rr(-.7,.7),rr(-.3,.45),rr(-.7,.7))).normalize();L*=.78;r*=.62;
   if(!dead&&k>0||rnd()<.12)g.add(ico(rr(.6,1)*s),[0x7f8d74,0x95a088,0x6d7c66][rnd()*3|0],q.toArray(),[rnd(),rnd(),0],[1.2,.75,1.2],.14)}}
 if(solid)cc(x,z,.95*s)}
function fico(x,z,s=1){const g=G(z);for(let i=0;i<9;i++){const l=i<3?0:i<7?1:2,a=rnd()*PI,px=x+rr(-.5,.5)*s*(1+l*.6),y=(.4+l*.62)*s,pz=z+rr(-.4,.4)*s;g.add(sph(.4*s,7),0x64805a,[px,y,pz],[rr(-.3,.3),a,rr(-.5,.5)],[.8,1.05,.22],.1);if(l&&rnd()<.8)g.add(sph(.09*s,5),0xc8412c,[px,y+.45*s,pz],[0,0,0],[1,1.5,1])}}
function erba(x,z){const g=G(z);for(let i=0;i<4;i++)g.add(new THREE.ConeGeometry(.05,rr(.3,.7),3),[0xb39455,0x9a7a46,0xc4a768][rnd()*3|0],[x+rr(-.25,.25),.22,z+rr(-.25,.25)],[rr(-.4,.4),0,rr(-.4,.4)])}
const lum=[[],[]],lumC=[[],[]];
function luminaria(x,z,ry,w,h,set){const g=G(z),c=Math.cos(ry),s=Math.sin(ry),pt=(a,b)=>[x+a*c,b,z-a*s],put=(a,b,col)=>{lum[set].push(...pt(a,b));const k=new THREE.Color(col);lumC[set].push(k.r,k.g,k.b)};
 for(const q of[-w/2,w/2]){g.add(cyl(.09,.11,h,6),0xe9ddc8,pt(q,h/2));cc(...[pt(q,0)[0],pt(q,0)[2]],.2)}
 g.add(box(w,.1,.1),0xe9ddc8,pt(0,h),[0,ry,0]);
 const P=[0xff5b4d,0xffd166,0x57d9a3,0x5fb4ff,0xffffff];
 for(let r=0;r<3;r++){const R0=w/2-r*.45,n=22-r*4;for(let i=0;i<=n;i++){const a=PI*i/n;put(Math.cos(a)*R0,h+Math.sin(a)*R0*.75,P[r%2?3:1])}}
 for(let k=0;k<3;k++){const cx=(k-1)*w*.27,cy=h+w*(k==1?.2:.1),R1=w*.09;for(let i=0;i<10;i++){const a=i*PI/5;put(cx+Math.cos(a)*R1,cy+Math.sin(a)*R1,P[k==1?0:2]);if(i%2)put(cx+Math.cos(a)*R1*.5,cy+Math.sin(a)*R1*.5,P[4])}}
 for(let i=0;i<=w*2.4;i++)put(-w/2+i/2.4,h-.12,P[i%4]);
 for(const q of[-w/2,w/2])for(let i=0;i<h*2;i++)put(q,i/2+.4,P[i%5])}
const focare=[{x:0,z:0,n:'Uliveto secco'},{x:0,z:63,n:'Borgo dei trulli'},{x:0,z:177,n:'Cattedrale senza tetto'},{x:6,z:220,n:'Scogliera del trabucco'}];
// Focara davanti al Cavaliere: entra in elenco per ultima (vedi segrete.js), perche' i salvataggi usano la posizione
const focSagrato={x:4.8,z:114.6,n:'Sagrato della cattedrale'};

// Uliveto
for(const x of[-16.5,16.5])wall(x,-10,x,54.5);wall(-16.5,-10.5,16.5,-10.5);
wall(-16.5,54.8,-3.4,54.8,2.4);wall(3.4,54.8,16.5,54.8,2.4);
for(const[x,z,s]of[[-7,8,1.2],[8,4,1],[-10,20,1.4],[6.5,17,1.25],[12,27,1.1],[-6,31,1.15],[-12,40,1.3],[7,38,1.35],[12,48,1],[-6,48,1.1]])ulivo(x,z,s,rnd()<.8);
for(let i=0;i<34;i++){const s=i%2?1:-1;ulivo(s*rr(20,62),rr(-30,120),rr(.8,1.4),rnd()<.6,false)}
for(let i=0;i<16;i++)fico((i%2?1:-1)*rr(17.4,20),rr(-8,54),rr(.8,1.4));
for(let i=0;i<130;i++){const x=rr(-15,15);if(Math.abs(x)>3.4)erba(x,rr(-9,53))}
// Borgo
for(const x of[-13.6,13.6])wall(x,58,x,118,1.8);
for(const[x,z,r,f]of[[-9,67,4,1.4],[9.4,71,4.1,-1.5],[-10,79,3.9,1.2],[-1,85,3.3,PI],[10.4,86.5,4,-1.6],[-10,95.5,4.2,1.5],[9.8,99,3.9,-1.4],[1,105,3,PI],[-9.6,111,3.6,1.6],[10.2,112,3.6,-1.6]])trullo(x,z,r,f);
for(let i=0;i<14;i++)trullo((i%2?1:-1)*rr(18.5,34),58+i*4.6,rr(3.4,5),i%2?-1.5:1.5,false);
wall(-13.6,118.6,-3.6,118.6,3);wall(3.6,118.6,13.6,118.6,3);
for(const[x,z]of[[-4.7,73],[5,79],[-5.2,90],[5,93],[5.2,106],[-5.4,104]]){G(z).add(cyl(.34,.24,.62,9),0xa8573a,[x,.31,z]).add(cyl(.38,.38,.09,9),0xb9674a,[x,.64,z]);fico(x,z,.6);cc(x,z,.4)}
// Piazza
for(let i=0;i<26;i++){const a=i/26*2*PI,x=Math.sin(a)*21.5,z=142+Math.cos(a)*21.5;if(Math.abs(Math.sin(a))<.24)continue;const h=rr(5,8),g=G(z);g.add(box(5.6,h,3),[0xeadfcd,0xe2d2bb,0xf0e8dc][i%3],[x*1.05,h/2,142+(z-142)*1.05],[0,a,0],[1,1,1],.03);
 const at=(r,y,o)=>[Math.sin(a)*r+Math.cos(a)*o,y,142+Math.cos(a)*r-Math.sin(a)*o];
 g.add(box(1.1,2.1,.2),0x4b3a2c,at(20.95,1.05,-1.3),[0,a,0]);g.add(box(.9,1.3,.2),0x33414a,at(20.95,h-1.8,1.2),[0,a,0]);g.add(box(1.7,.14,.6),0xcbb99f,at(20.8,h-2.6,1.2),[0,a,0]);g.add(box(5.9,.28,3.4),0xcbb99f,at(22.6,h,0),[0,a,0])}
luminaria(0,124.6,0,8,4.6,0);luminaria(-14.5,142,PI/2,8,4.4,0);luminaria(14.5,142,PI/2,8,4.4,0);
// Cattedrale romanica
{const g=G(161),W=0xeedcc6,D=0xd6bfa4;
 for(const s of[-1,1]){g.add(box(8.6,15,2.4),W,[s*7.1,7.5,162.6],[0,0,0],[1,1,1],.03);g.add(box(1.1,16,3),D,[s*11.2,8,162.5]);g.add(box(1,15,2.9),D,[s*4.6,7.5,162.3]);
  for(let i=0;i<4;i++)g.add(cyl(.62,.62,.5,10,false),D,[s*(5.6+i*1.45),13.6,161.3],[PI/2,0,0]);
  g.add(cyl(.32,.36,4.2,10),0xf7ecdc,[s*2.95,2.1,161]);g.add(box(1,.5,1),D,[s*2.95,4.4,161])}
 g.add(box(6,9.6,2.4),W,[0,10.2,162.6],[0,0,0],[1,1,1],.03);
 const t=new THREE.Shape();t.moveTo(-11.8,0);t.lineTo(11.8,0);t.lineTo(5,3.2);t.lineTo(5,5);t.lineTo(0,8.4);t.lineTo(-5,5);t.lineTo(-5,3.2);g.add(new THREE.ExtrudeGeometry(t,{depth:2.4,bevelEnabled:false}),W,[0,15,161.4],[0,0,0],[1,1,1],.02);
 for(let i=0;i<3;i++)g.add(new THREE.TorusGeometry(2.7+i*.36,.2,5,18,PI),i%2?W:D,[0,4.6,161.3-i*.12]);
 g.add(cyl(2.7,2.7,.3,24),0x2b1d2b,[0,12,161.3],[PI/2,0,0]);
 for(const q of[2.8,1.75,.55])g.add(new THREE.TorusGeometry(q,.17,5,24),0xf9efe0,[0,12,161.05]);
 for(let i=0;i<16;i++){const a=i*PI/8;g.add(box(.13,2.2,.16),0xf9efe0,[Math.sin(a)*1.7,12+Math.cos(a)*1.7,161.05],[0,0,-a])}
 const h=G(178);for(const s of[-1,1]){for(let i=0;i<8;i++)h.add(box(1.2,rr(4.5,10),3.3),W,[s*7.6,3,165.4+i*3.2],[0,0,0],[1,1,1],.04);
  for(const z of[170,175.5,181,186.5]){const H=rr(2.6,6.5);h.add(cyl(.42,.48,H,12),0xf3e6d3,[s*4.3,H/2,z]);h.add(box(1.2,.4,1.2),D,[s*4.3,.2,z]);if(H>4)h.add(box(1.2,.5,1.2),D,[s*4.3,H,z]);cc(s*4.3,z,.62)}
  h.add(box(5,7,1.6),W,[s*5.4,3.5,190.8])}
 h.add(box(5.8,1.6,1.6),W,[0,6.2,190.8]);
 const b=G(168);b.add(box(6,27,6),0xe6d3bb,[18,13.5,169],[0,0,0],[1,1,1],.02);for(const y of[9,17,25])b.add(box(6.6,.5,6.6),D,[18,y,169]);
 for(const y of[13,21])for(const o of[-1.3,1.3])b.add(box(1.1,3,.3),0x2b1d2b,[18+o,y,165.9]);b.add(new THREE.ConeGeometry(4.6,6,4),0xb58a6c,[18,30,169],[0,PI/4,0])}
for(const s of[-1,1])wall(s*8,197,s*70,197,1.4);
// Scogliera
function cliff(x,z,w,d,h=15){const g=G(z);for(let i=0;i<4;i++){const k=1+i*.05;g.add(new THREE.BoxGeometry(w*k,h/4,d*k,4,1,4),[0xc2ab92,0xae9780,0xb7a48f,0x967f6d][i],[x,-.05-h/8-i*h/4,z],[0,rr(-.03,.03),0],[1,1,1],.1)}}
cliff(0,212,22,34);cliff(0,231,9,11);{const g=G(250);for(let i=0;i<5;i++)g.add(cyl(21+rr(-.3,.6)+i*.5,21.6+i*.6,3.1,24),[0xc2ab92,0xae9780,0xb7a48f,0x967f6d,0x877260][i],[0,-1.6-i*3,250],[0,i,0],[1,1,1],.1)}
for(let i=0;i<12;i++)cliff(-150+i*27+rr(-4,4),190+rr(0,3),28,16);
for(let i=0;i<26;i++){const s=i%2?1:-1;G(212).add(ico(rr(.4,1.1)),ROCK,[s*rr(10,11),.1,rr(198,228)],[rnd(),rnd(),rnd()],[1,.7,1],.1)}
for(let i=0;i<34;i++){const a=i/34*2*PI;if(Math.cos(a)<-.97)continue;G(250).add(ico(rr(.5,1.2)),ROCK,[Math.sin(a)*19.8,.1,250+Math.cos(a)*19.8],[rnd(),rnd(),rnd()],[1,.8,1],.1)}
for(let i=0;i<40;i++)erba((i%2?1:-1)*rr(4,9),rr(198,226));fico(-8.6,205);fico(9,214,1.2);
for(const[a,w]of[[1.05,8],[-1.05,8],[2.2,7],[-2.2,7],[0,9]])luminaria(Math.sin(a)*18.6,250+Math.cos(a)*18.6,a,w,4.6,1);
// Trabucco
{const g=G(256),w=0x5b4335,ln=[];const pole=(a,b,r)=>{const p=new V3(...a),q=new V3(...b),d=q.clone().sub(p),L=d.length(),e=new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new V3(0,1,0),d.normalize()));g.add(cyl(r*.7,r,L,6),w,p.add(q).multiplyScalar(.5).toArray(),[e.x,e.y,e.z])};
 g.add(box(12,.3,8),0x7a5c45,[28,.4,262]);g.add(box(4,2.8,4),0x8a6a4e,[28,1.9,264]);g.add(box(4.8,.3,4.8),w,[28,3.4,264],[.12,0,0]);
 for(let i=0;i<8;i++)pole([23+(i%4)*3.4,.4,258.5+(i>>2)*7],[24+(i%4)*3.6,-15,257+(i>>2)*10],.22);
 for(const[x,z]of[[44,250],[47,262],[42,274]]){pole([28,3,262],[x,9,z],.24);pole([28,.4,262],[28,11,262],.3);ln.push(28,11,262,x,9,z,x,9,z,36,-4,262)}
 for(let i=0;i<=8;i++){ln.push(33+i,-3,255,35+i,-3,269,33,-3,255+i*1.7,43,-3,255+i*1.7)}
 const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(ln,3));scene.add(new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:0x4a3a36})))}
// Focare: fascine di tralci
for(const f of[...focare,focSagrato]){f.y=0;const g=G(f.z);for(let i=0;i<16;i++){const a=i*.79,r=.5-(i>>3)*.16;g.add(cyl(.06,.09,1.1,5),0x4a332a,[f.x+Math.cos(a)*r,.38+(i>>3)*.3,f.z+Math.sin(a)*r],[Math.sin(a)*.55,0,-Math.cos(a)*-.55])}for(let i=0;i<9;i++){const a=i*.7;g.add(ico(.24),ROCK,[f.x+Math.cos(a)*.95,.1,f.z+Math.sin(a)*.95])}cc(f.x,f.z,.75);
 f.fl=[];for(let i=0;i<3;i++){const m=new THREE.Mesh(new THREE.ConeGeometry(.4-i*.1,1.5-i*.3,6),new THREE.MeshBasicMaterial({color:[0xd1431f,0xf08a33,0xffe0a0][i],transparent:true,opacity:.85,fog:false}));m.position.set(f.x,1+i*-.08,f.z);scene.add(m);f.fl.push(m)}}
for(const k in chunks)scene.add(chunks[k].mesh(SM));
const lumM=[0,1].map(i=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(lum[i],3));g.setAttribute('color',new THREE.Float32BufferAttribute(lumC[i],3));const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),q=x.createRadialGradient(16,16,0,16,16,16);q.addColorStop(0,'#fff');q.addColorStop(.35,'#ffffffcc');q.addColorStop(1,'#fff0');x.fillStyle=q;x.fillRect(0,0,32,32);
 const m=new THREE.PointsMaterial({size:.42,map:new THREE.CanvasTexture(c),vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false});const p=new THREE.Points(g,m);scene.add(p);if(i)m.color.setScalar(.22);return m});
const fireL=new THREE.PointLight(0xff8a3c,1.8*LUX,13,1);scene.add(fireL);
const lume=new THREE.PointLight(0xffb27a,0,12,1.1);scene.add(lume); // accompagna il brigante nelle segrete
// Nebbie dei boss
const fogs=[[0,122.5,6.6],[0,230.5,7]].map(([x,z,w])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,5),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{t:skyU.t,o:{value:1}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 u;uniform float t,o;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){float a=n(u*vec2(4,6)+vec2(0,-t*.5))*.6+n(u*vec2(9,12)+vec2(t*.2,-t))*.4;gl_FragColor=vec4(vec3(1.,.95,.88),o*(.35+a*.6)*smoothstep(1.,.6,u.y)*smoothstep(0.,.08,u.x)*smoothstep(1.,.92,u.x));}`}));m.position.set(x,2.5,z);scene.add(m);return m});
