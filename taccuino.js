// Taccuino: pagine su luoghi e leggende. Si aggiungono passando vicino, si rileggono dalla pausa, dalla focara o col tasto dedicato
const PAG=(()=>{
 const su=(L,m)=>L.map((l,i)=>m[i]?Object.assign(l,{id:m[i][0],a:m[i][1],n:m[i][2]}):l),P='Peschici',C='Castello e segrete',K='Kàlena',V='Vieste',U='Uliveto e trulli',S='Cattedrale e scogliera',O='Otranto e Leuca';
 const[elia,torre,cart,purg,epi,pozzo,acqua]=su(PES.leggi,[['elia',P,'Sant\'Elia'],['torre',P,'La Torre del Ponte'],null,['purgatorio',P,'Il Purgatorio'],['epigrafe',C,'L\'epigrafe del principe'],['pozzo',C,'Il granaio'],['acqua1',K,'L\'acquasantiera dell\'uliveto']]);
 const[muro,luce,inc,tomba,acqua2]=su(SEG.leggi,[['muro',C,'Le segrete'],['luce',C,'Il pozzo visto dal fondo'],['cavalcata',K,'La cavalcata'],['tomba',K,'La figlia del Barbarossa'],['acqua2',K,'L\'acquasantiera della cripta']]);
 const q=(id,a,n,x,z,t,m)=>({id,a,n,x,z,t,m});
 return[
  q('trabucco',P,'Il trabucco',60.5,-662,'Guarda il trabucco','Una macchina di legno ancorata allo scoglio. In quattro la governavano: chi spiava il pesce, chi tirava su la rete. La rete è ancora calata, e pesa.'),
  q('baia',P,'La baia',41,-616,'Guarda le barche','Le barche sono in secca da quando il sole è nero. I pescatori sono tornati lo stesso, a piedi, dal fondo.'),
  q('marina',P,'Le scalette di Via Marina',-6,-540,'Guarda le scalette','Dal porto al borgo si sale di gradino in gradino, tra i muri a calce. Contali pure: in salita e in discesa non fanno mai lo stesso numero.'),
  purg,elia,torre,cart,epi,pozzo,muro,luce,inc,tomba,acqua2,acqua,
  q('faro',V,'Il faro di Santa Eufemia',5.6,2020,'Guarda il faro','Sta su uno scoglio davanti al porto. La lanterna si accendeva al tramonto. Adesso resta accesa sempre, perché il tramonto non finisce di arrivare.'),
  q('chianca',V,'La Chianca Amara',-3.2,2084.4,'Raccogliti in silenzio','Pietra amara. Ricorda gli abitanti di Vieste uccisi nel 1554, quando la città fu presa dal mare. Quanti fossero, le fonti non lo dicono allo stesso modo. Qui si abbassa la voce.'),
  q('castello',V,'Il castello svevo',1.4,2140,'Guarda le mura','Federico II lo fece ricostruire nel Duecento, a strapiombo sulla spiaggia. Le sentinelle guardavano il largo. Nessuna, dicono, ha mai guardato in basso, dove un pescatore parlava con il mare.'),
  q('catene',V,'Le sirene',21,2091.6,'Guarda le catene','Lo chiamavano ogni volta che usciva in barca, e gli promettevano di farlo re. Lui rispondeva sempre di no. Una notte salirono loro.'),
  q('pizzomunno',V,'Il Pizzomunno',-3.9,2204.4,'Guarda lo scoglio','Un monolite bianco alto circa venticinque metri. Si racconta che sia un giovane pescatore impietrito dal dolore, e che una notte ogni cento anni torni uomo per riabbracciare Cristalda. Altri dicono che lei fosse una sirena.'),
  q('controra',U,'La controra',-4.5,3,'Ascolta il silenzio','L\'ora dopo pranzo, quando il caldo svuota le strade e si chiudono le imposte. Durava fino alle due. La campana non le ha più suonate.'),
  q('ulivi',U,'Gli ulivi secchi',3,24,'Tocca l\'ulivo','Si sono seccati in piedi, tutti la stessa notte. Le lacrime che raccogli sono l\'ultima linfa.'),
  q('trulli',U,'I trulli',-4.4,67.5,'Guarda il trullo','Pietra su pietra, senza malta. Si racconta che il conte li volesse così per buttarli giù in fretta all\'arrivo degli ispettori del re: niente case, niente tasse.'),
  q('cartapesta',S,'La cartapesta',-4.6,115.6,'Raccogli il frammento','Paglia, stracci, colla e gesso, e un ferro rovente per lisciare le pieghe. A Lecce i primi maestri furono barbieri. Nessuno di loro aveva insegnato alle statue a camminare.'),
  q('cattedrale',S,'La cattedrale senza tetto',0,183,'Alza lo sguardo','Il tetto non è crollato: una mattina non c\'era più. Da allora il rosone fa entrare il buio, e il Cavaliere non ha lasciato uscire nessuno.'),
  q('taranta',S,'La taranta',-5.5,216,'Ascolta il tamburello','Chi era morsa dalla taranta ballava per giorni, finché il tamburello non trovava il ritmo giusto e i nastri il colore giusto. A lei nessuno ha più suonato la fine.'),
  q('otranto',O,'La porta di Otranto',-1.6,1006,'Guarda la porta','La città più a oriente d\'Italia: qui il sole arrivava prima che altrove. Da quando è fermo, sono i primi ad aspettarlo.'),
  q('scherma',O,'La scherma di San Rocco',-5.5,1050,'Guarda il cerchio','A Torrepaduli, nella notte di San Rocco, due uomini si sfidano dentro un cerchio di tamburelli. Un tempo ballavano coi coltelli, poi bastarono le dita. Questi hanno ripreso i coltelli.'),
  q('mosaico',O,'L\'albero di Pantaleone',0,1070,'Guarda il pavimento','Il monaco Pantaleone lo compose tra il 1163 e il 1165: un albero intero, retto da due elefanti, con bestie, mesi, re. C\'è anche Artù, in groppa a un caprone. Dove mancano le figure, sono scese.'),
  q('martiri',O,'I martiri',-3.2,1099,'Raccogliti in silenzio','Agosto 1480. Dopo l\'assedio, chi si era rifugiato qui non ne uscì. Le ossa di circa ottocento otrantini riposano nella cattedrale. Nemmeno la controra ha osato svegliarle.'),
  q('finibus',O,'De finibus terrae',2.8,1176.5,'Leggi la pietra','Dove finisce la terra. Si dice che san Pietro sia sbarcato qui, e che prima del santuario ci fosse un tempio di Minerva. Oltre c\'è solo il mare, e una voce.'),
  q('leucasia',O,'Leucasia',4,1170,'Ascolta la voce','Una sirena bianca amava il pastore Melisso, ma Melisso amava Aristula. Di loro restano due punte di roccia, Meliso e Ristola, una di fronte all\'altra. Di lei, il nome di Leuca. E il canto.')]})();
const AREE=[...new Set(PAG.filter(p=>p.id).map(p=>p.a))],NPAG=PAG.filter(p=>p.id).length;let pagT=0,pagU=null,tacG=false;
// segnali: un libro aperto sospeso, chiaro finche' la pagina e' nuova, poi spento
{const g=new Geo();for(const s of[-1,1])g.add(box(.3,.03,.42),0x9a2a22,[s*.15,-.03+.045,0],[0,0,s*.3]).add(box(.27,.035,.38),0xf6eedb,[s*.14,.045,0],[0,0,s*.3],[1,1,1],.03);for(let i=0;i<4;i++)for(const s of[-1,1])g.add(box(.18,.01,.02),0x6b5745,[s*.14,.068,-.12+i*.08],[0,0,s*.3]);const m=g.mesh(new THREE.MeshBasicMaterial({vertexColors:true,fog:false}),false);for(const p of PAG){p.f=m.clone();p.f.material=m.material.clone();p.f.rotation.order='YXZ';p.f.rotation.x=1.05;p.f.visible=false;p.fy=quota(p.x,p.z)+2.45;scene.add(p.f)}}
viva.push((dt,c)=>{for(const p of PAG){const v=mode=='play'&&Math.hypot(c.x-p.x,c.z-p.z)<34;p.f.visible=v;if(!v)continue;p.f.position.set(p.x,p.fy+Math.sin(now*2+p.x)*.07,p.z);p.f.rotation.y=cy+PI+Math.sin(now*.9+p.x)*.35;p.f.material.color.setHex(p.id&&!(S&&S.letti.includes(p.id))||p.nuova?0xffffff:0x77706a)}});
function aggiungi(p){if(!p.id||S.letti.includes(p.id))return;S.letti.push(p.id);p.nuova=true;pagU=p.id;pagT=6;sfx('pick');$('pag').textContent=`Nuova pagina: ${p.n}`+(isT()?'':` (${lab('diario')})`);$('pag').hidden=false;save()}
function pagine(dt){if(pagT>0&&(pagT-=dt)<=0)$('pag').hidden=true}
// partite di prima del taccuino: valgono le pagine attorno alle focare gia' accese
function vecchioTac(){if(!S.letti)S.letti=PAG.filter(p=>p.id&&focare.some((f,i)=>S.seen[i]&&Math.hypot(f.x-p.x,f.z-p.z)<16)).map(p=>p.id)}
function disegnaTac(){disegnaZaino();const h=p=>S.letti.includes(p.id);$('tn').textContent=`${S.letti.length} pagine su ${NPAG}. Le altre si aggiungono passando vicino ai libri aperti.`;
 $('rl').innerHTML=`<h3>Oggetti chiave <small>${S.rel.length} di ${REL.length}</small></h3>`+(REL.filter(r=>haRel(r.id)).map(r=>`<button class="rq${r.nuova?' nuova':''}">${scheda(r)}</button>`).join('')||'<p>Si trovano nelle colonne di luce azzurra e battendo i boss.</p>');for(const r of REL)r.nuova=false;
 $('tl2').innerHTML=AREE.map(a=>{const L=PAG.filter(p=>p.a==a),t=L.filter(h);return`<h3>${a} <small>${t.length} di ${L.length}</small></h3>`+t.map(p=>`<button data-p="${p.id}"${p.nuova?' class="nuova"':''}><b>${p.n}</b><span>${p.m}</span></button>`).join('')}).join('');
 const u=pagU&&$('tl2').querySelector(`[data-p="${pagU}"]`);if(u){u.scrollIntoView({block:'center'});u.focus({preventScroll:true})}for(const p of PAG)p.nuova=false;$('pag').hidden=true;pagT=0;pagU=null}
function apriTac(){if(mode!='play')return;pause();tacG=true;apri('tac')}
$('pag').onclick=apriTac;
