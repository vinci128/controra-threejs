// Taccuino: pagine su luoghi e leggende. Si aggiungono passando vicino, si rileggono dalla pausa, dalla focara o col tasto dedicato
const PAG=(()=>{
 const su=(L,m)=>L.map((l,i)=>m[i]?Object.assign(l,{id:m[i][0],a:m[i][1],n:m[i][2]}):l),P='Peschici',C='Castello e segrete',K='Kàlena',U='Uliveto e trulli',S='Cattedrale e scogliera';
 const[elia,torre,cart,purg,epi,pozzo,acqua]=su(PES.leggi,[['elia',P,'Sant\'Elia'],['torre',P,'La Torre del Ponte'],null,['purgatorio',P,'Il Purgatorio'],['epigrafe',C,'L\'epigrafe del principe'],['pozzo',C,'Il granaio'],['acqua1',K,'L\'acquasantiera dell\'uliveto']]);
 const[muro,luce,inc,tomba,acqua2]=su(SEG.leggi,[['muro',C,'Le segrete'],['luce',C,'Il pozzo visto dal fondo'],['cavalcata',K,'La cavalcata'],['tomba',K,'La figlia del Barbarossa'],['acqua2',K,'L\'acquasantiera della cripta']]);
 const q=(id,a,n,x,z,t,m)=>({id,a,n,x,z,t,m});
 return[
  q('trabucco',P,'Il trabucco',60.5,-662,'Guarda il trabucco','Una macchina di legno ancorata allo scoglio. In quattro la governavano: chi spiava il pesce, chi tirava su la rete. La rete è ancora calata, e pesa.'),
  q('baia',P,'La baia',41,-616,'Guarda le barche','Le barche sono in secca da quando il sole è nero. I pescatori sono tornati lo stesso, a piedi, dal fondo.'),
  q('marina',P,'Le scalette di Via Marina',-6,-540,'Guarda le scalette','Dal porto al borgo si sale di gradino in gradino, tra i muri a calce. Contali pure: in salita e in discesa non fanno mai lo stesso numero.'),
  purg,elia,torre,cart,epi,pozzo,muro,luce,inc,tomba,acqua2,acqua,
  q('controra',U,'La controra',-4.5,3,'Ascolta il silenzio','L\'ora dopo pranzo, quando il caldo svuota le strade e si chiudono le imposte. Durava fino alle due. La campana non le ha più suonate.'),
  q('ulivi',U,'Gli ulivi secchi',3,24,'Tocca l\'ulivo','Si sono seccati in piedi, tutti la stessa notte. Le lacrime che raccogli sono l\'ultima linfa.'),
  q('trulli',U,'I trulli',-4.4,67.5,'Guarda il trullo','Pietra su pietra, senza malta. Si racconta che il conte li volesse così per buttarli giù in fretta all\'arrivo degli ispettori del re: niente case, niente tasse.'),
  q('cartapesta',S,'La cartapesta',-4.6,115.6,'Raccogli il frammento','Paglia, stracci, colla e gesso, e un ferro rovente per lisciare le pieghe. A Lecce i primi maestri furono barbieri. Nessuno di loro aveva insegnato alle statue a camminare.'),
  q('cattedrale',S,'La cattedrale senza tetto',0,183,'Alza lo sguardo','Il tetto non è crollato: una mattina non c\'era più. Da allora il rosone fa entrare il buio, e il Cavaliere non ha lasciato uscire nessuno.'),
  q('taranta',S,'La taranta',-5.5,216,'Ascolta il tamburello','Chi era morsa dalla taranta ballava per giorni, finché il tamburello non trovava il ritmo giusto e i nastri il colore giusto. A lei nessuno ha più suonato la fine.')]})();
const AREE=[...new Set(PAG.filter(p=>p.id).map(p=>p.a))],NPAG=PAG.filter(p=>p.id).length;let pagT=0,pagU=null,tacG=false;
// segnali: un foglio sospeso, dorato finche' la pagina e' nuova
{const g=new THREE.BoxGeometry(.3,.4,.03);for(const p of PAG){p.f=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0xffd27a,fog:false}));p.f.visible=false;p.fy=quota(p.x,p.z)+2.45;scene.add(p.f)}}
viva.push((dt,c)=>{for(const p of PAG){const v=mode=='play'&&Math.hypot(c.x-p.x,c.z-p.z)<34;p.f.visible=v;if(!v)continue;p.f.position.set(p.x,p.fy+Math.sin(now*2+p.x)*.07,p.z);p.f.rotation.y=now*1.3;p.f.material.color.setHex(p.id&&!(S&&S.letti.includes(p.id))||p.nuova?0xffd27a:0x9c9184)}});
function aggiungi(p){if(!p.id||S.letti.includes(p.id))return;S.letti.push(p.id);p.nuova=true;pagU=p.id;pagT=6;sfx('pick');$('pag').textContent=`Nuova pagina: ${p.n}`+(isT()?'':` (${lab('diario')})`);$('pag').hidden=false;save()}
function pagine(dt){if(pagT>0&&(pagT-=dt)<=0)$('pag').hidden=true}
// partite di prima del taccuino: valgono le pagine attorno alle focare gia' accese
function vecchioTac(){if(!S.letti)S.letti=PAG.filter(p=>p.id&&focare.some((f,i)=>S.seen[i]&&Math.hypot(f.x-p.x,f.z-p.z)<16)).map(p=>p.id)}
function disegnaTac(){const h=p=>S.letti.includes(p.id);$('tn').textContent=`${S.letti.length} pagine su ${NPAG}. Le altre si aggiungono passando vicino ai fogli sospesi.`;
 $('tl2').innerHTML=AREE.map(a=>{const L=PAG.filter(p=>p.a==a),t=L.filter(h);return`<h3>${a} <small>${t.length} di ${L.length}</small></h3>`+t.map(p=>`<button data-p="${p.id}"${p.nuova?' class="nuova"':''}><b>${p.n}</b><span>${p.m}</span></button>`).join('')}).join('');
 const u=pagU&&$('tl2').querySelector(`[data-p="${pagU}"]`);if(u){u.scrollIntoView({block:'center'});u.focus({preventScroll:true})}for(const p of PAG)p.nuova=false;$('pag').hidden=true;pagT=0;pagU=null}
function apriTac(){if(mode!='play')return;pause();tacG=true;apri('tac')}
$('pag').onclick=apriTac;
