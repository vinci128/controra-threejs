// Menu: opzioni, tasti, navigazione con tastiera e gamepad
const APP=window.controraApp;let cap=null,scr='title';
document.querySelectorAll('[data-esci]').forEach(b=>{b.hidden=!APP;b.onclick=()=>{if(S)save();APP.esci()}});
if(!COARSE)document.querySelectorAll('.soloT').forEach(e=>e.hidden=true);
const base=()=>mode=='title'?'title':mode=='fire'?'fire':'pz';
function chiudi(){const g=tacG;tacG=false;if(g&&scr=='tac')resume();else show(base())}
function schermo(id){scr=id;if(id=='via')disegnaVia();const r=id&&$(id);if(!r)return;r.scrollTop=0;if(dev=='pad'||document.body.classList.contains('nav')){const f=[...r.querySelectorAll('button')].find(b=>!b.hidden&&!b.disabled&&(id!='title'||b.id=='bCont'||$('bCont').hidden));f&&f.focus({preventScroll:true})}}
function apri(id){show(id);if(id=='how')disegnaTasti();if(id=='opt')disegnaOpt();if(id=='tac')disegnaTac();}
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>apri(b.dataset.go));
document.querySelectorAll('[data-back]').forEach(b=>b.onclick=chiudi);
function indietro(){if(cap){cap=null;disegnaTasti();return}if(scr=='how'||scr=='opt'||scr=='pick'||scr=='tac'||scr=='via')chiudi();else if(scr=='dia')indietroDia();else if(scr=='intro')chiudiIntro();else if(scr=='pz')resume();else if(scr=='fire')$('bLeave').click()}
const voci=()=>scr&&$(scr)?[...$(scr).querySelectorAll('button,input')].filter(b=>!b.disabled&&b.offsetParent!==null):[];
function naviga(d){document.body.classList.add('nav');const L=voci(),a=document.activeElement;if(!L.length)return;if(!L.includes(a)){L[0].focus();return}
 if(a.type=='range'&&(d=='sx'||d=='dx')){d=='dx'?a.stepUp():a.stepDown();a.dispatchEvent(new Event('input',{bubbles:true}));return}
 const r=a.getBoundingClientRect(),cx=r.left+r.width/2,c=r.top+r.height/2;let b=null,bs=1e9;
 for(const e of L){if(e==a)continue;const q=e.getBoundingClientRect(),x=q.left+q.width/2-cx,y=q.top+q.height/2-c,v=d=='su'||d=='giu';const m=v?(d=='giu'?y:-y):(d=='dx'?x:-x),o=v?Math.max(0,q.left-r.right,r.left-q.right)+Math.abs(x)*.15:Math.abs(y)*3;if(m<6)continue;const s=m+o;if(s<bs){bs=s;b=e}}
 if(b){b.focus({preventScroll:true});b.scrollIntoView({block:'nearest'})}}
function conferma(){const a=document.activeElement;if(voci().includes(a)){const id=a.id,k=a.dataset.k||a.dataset.w||a.dataset.v,p=a.closest('[id],[data-o]');a.click();
  if(!a.isConnected&&!cap){const n=voci().find(e=>id&&e.id==id||k&&(e.dataset.k||e.dataset.w||e.dataset.v)==k&&(!p||!p.isConnected||p.contains(e)))||voci()[0];n&&n.focus()}}else naviga('giu')}
function menuKey(e){const D={ArrowUp:'su',ArrowDown:'giu',ArrowLeft:'sx',ArrowRight:'dx'}[e.code];if(scr=='tac'&&!e.repeat&&(e.code==KB().diario||e.code=='KeyI')){e.preventDefault();chiudi()}else if(D){e.preventDefault();dev='kb';naviga(D)}else if(e.code=='Escape'&&!e.repeat){e.preventDefault();indietro()}else if(e.code=='Tab')document.body.classList.add('nav')}
addEventListener('pointermove',e=>{if(e.pointerType=='mouse'&&Math.abs(e.movementX)+Math.abs(e.movementY)>2)document.body.classList.remove('nav')});
// tasti
function disegnaTasti(){const k=KB(),p=PAD(),q=(a,d,t)=>`<button data-k="${a}|${d}" class="${cap&&cap.a==a&&cap.d==d?'cap':''}" aria-label="${t}">${cap&&cap.a==a&&cap.d==d?'Premi…':t}</button>`;
 $('kt').innerHTML='<b>Azione</b><b>Tastiera e mouse</b><b>Gamepad</b>'+AZ.map(([a,n])=>`<span>${n}</span>${q(a,'kb',kName(k[a]))}${p[a]===undefined?'<span>Levetta sinistra</span>':q(a,'pad',pName(p[a]))}`).join('')}
$('kt').onclick=e=>{const b=e.target.closest('[data-k]');if(!b||cap)return;const[a,d]=b.dataset.k.split('|');cap={a,d,t:performance.now()};disegnaTasti()};
function cattura(c,d){if(!cap)return false;if(performance.now()-cap.t<150)return true;if(c=='Escape'||d!=cap.d){if(c=='Escape'||d=='pad'&&c==1)cap=null;disegnaTasti();return true}
 if(d=='pad'&&(c==9||c>15)||d=='kb'&&/^(F\d+|Meta)/.test(c))return true;
 const m=d=='kb'?KB():PAD(),o=m[cap.a];for(const a in m)if(m[a]==c)m[a]=o;m[cap.a]=c;OPT[d]=m;const key=cap.a+'|'+d;setTimeout(()=>{cap=null;disegnaTasti();const f=$('kt').querySelector(`[data-k="${key}"]`);f&&f.focus({preventScroll:true})},60);saveOpt();return true}
$('bKr').onclick=()=>{OPT.kb={};OPT.pad={};saveOpt();disegnaTasti()};
// opzioni
function disegnaOpt(){$('oq').innerHTML=[['auto','Automatica'],...QN.map((n,i)=>[i,n])].map(([v,n])=>`<button data-v="${v}" class="${String(OPT.q)==String(v)?'sel':''}">${n}</button>`).join('');
 document.querySelectorAll('[data-o]').forEach(d=>d.innerHTML=[[1,'Sì'],[0,'No']].map(([v,n])=>`<button data-v="${v}" class="${!!v==OPT[d.dataset.o]?'sel':''}">${n}</button>`).join(''));
 for(const k of['scala','vol','sens'])$(k).value=OPT[k];$('scv').textContent=Math.round(OPT.scala*100)+'%';$('fps').hidden=!OPT.fps;
 $('on').textContent=OPT.q=='auto'?'Automatica usa ora la qualità '+QN[QL()]+' e scende se il gioco rallenta.':'La quantità di erba cambia dal prossimo avvio.'}
$('oq').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;OPT.q=b.dataset.v=='auto'?'auto':+b.dataset.v;if(OPT.q=='auto'){autoQ=COARSE?0:2;OPT.autoQ=autoQ}saveOpt();applicaQ()};
document.querySelectorAll('[data-o]').forEach(d=>d.onclick=e=>{const b=e.target.closest('[data-v]');if(b){OPT[d.dataset.o]=b.dataset.v=='1';saveOpt();disegnaOpt()}});
$('scala').oninput=e=>{OPT.scala=+e.target.value;saveOpt();$('scv').textContent=Math.round(OPT.scala*100)+'%';resize()};
$('vol').oninput=e=>{OPT.vol=+e.target.value;saveOpt();if(master)master.gain.value=OPT.vol};$('sens').oninput=e=>{OPT.sens=+e.target.value;saveOpt()};
$('bFull').onclick=()=>{if(APP)return APP.schermo();const d=document.documentElement;try{const q=document.fullscreenElement?document.exitFullscreen():d.requestFullscreen();q&&q.catch&&q.catch(()=>{})}catch(e){}};
