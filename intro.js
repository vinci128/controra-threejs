// Intro: la trama raccontata attraversando i luoghi. Vale anche da riassunto, dal titolo
const INTRO=[
 {p:[0,140],c:[-3,1.6,125],g:[0,9,162],t:'In Puglia, dopo pranzo, viene la <b>controra</b>. La campana suona l\'una, le imposte si chiudono e il caldo resta padrone delle strade. Alle due la campana suona di nuovo, e si torna a vivere.'},
 {p:[0,1205],c:[-13,16,1180],g:[0,17,1238],t:'Un giorno, a Leuca, dove finisce la terra, qualcuno si mise a cantare. Il sole si fermò ad ascoltare, e diventò nero. Le due non suonarono più.'},
 {p:[0,20],c:[-6,2.2,6],g:[5,2.4,30],t:'Gli ulivi si seccarono in piedi. La gente dorme ancora dietro le imposte, e nell\'ora che non passa camminano le statue di cartapesta, gli annegati, i morti senza sepoltura.'},
 {p:[40,-618],c:[47,5,-634],g:[8,14,-520],t:'Tu sei un brigante del Gargano. Dormivi in una grotta, dove le campane non arrivano: per questo ti sei svegliato. Sei l\'ultimo.'},
 {p:[0,1080],c:[0,5.4,1060],g:[0,1.6,1088],t:'Scendi la Puglia da Peschici a Leuca, passando per Vieste. Raccogli quello che i morti hanno lasciato, trova il <b>batacchio</b> della campana, e fai suonare le due.'}];
let intI=0,intT=0,intFine=null,QU=INTRO;
function intro(fine,q=INTRO){QU=q;$('intro').classList.toggle('breve',q!=INTRO);intFine=fine;intI=-1;mode='intro';show('intro');P.rg.root.visible=false;avanti()}
function avanti(){if(mode!='intro')return;if(++intI>=QU.length)return chiudiIntro();intT=0;const q=QU[intI];if(q.b)sfx('bell');P.p.set(q.p[0],quota(q.p[0],q.p[1]),q.p[1]);$('it').innerHTML=q.t;$('ip').textContent=`${intI+1} di ${QU.length}`;$('iAv').textContent=intI==QU.length-1?'In cammino':'Avanti';$('it').style.animation='none';$('it').offsetWidth;$('it').style.animation=''}
function chiudiIntro(){if(mode!='intro')return;P.rg.root.visible=true;const f=intFine;intFine=null;f()}
function camIntro(dt){const q=QU[Math.min(intI,QU.length-1)],k=calm?0:intT;intT+=dt;const g=q.g,c=q.c,u=k*.012;camera.position.set(lerp(c[0],g[0],u)+Math.sin(k*.12)*.5,c[1]+k*.03,lerp(c[2],g[2],u));camera.lookAt(...g)}
$('iAv').onclick=()=>{audio();avanti()};$('iSalta').onclick=()=>{audio();chiudiIntro()};
$('bStoria').onclick=()=>{audio();const a=P.p.clone();intro(()=>{P.p.copy(a);mode='title';show('title')})};
