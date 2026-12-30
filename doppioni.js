// Doppi comandi: Steam e programmi simili possono mandare lo stesso tasto del controller anche come tastiera o mouse.
// Finché si usa il controller, i gemelli da tastiera e mouse si scartano; un tasto isolato passa dopo ATTESA ms.
const ATTESA=60,FRESCO=350;let padT=-1e9,kbOk=false;const coda=[];
function padVivo(){let g=null;try{g=[...navigator.getGamepads()].find(p=>p&&p.connected&&p.buttons.length>5)}catch(e){}
 if(!g)return false;if(g.buttons.some(b=>b.pressed||b.value>.4)||[0,1,2,3].some(i=>Math.abs(g.axes[i]||0)>.16))padT=performance.now();return true}
const padFresco=()=>performance.now()-padT<FRESCO;
const scarta=e=>{e.preventDefault();e.stopImmediatePropagation()};
function filtra(e){if(typeof mode=='undefined')return; // il gioco si sta ancora caricando
 if(e._rip||e.pointerType&&e.pointerType!='mouse')return;
 const tasto=e.type.startsWith('key'),giuE=e.type.endsWith('down');
 if(e.type=='click'){if(e.detail&&padVivo()&&padFresco())scarta(e);return}
 if(e.type=='mousemove'||e.type=='wheel'){if(mode=='play'&&padVivo()&&padFresco())scarta(e);return}
 if(!tasto&&mode!='play'&&!cap)return;
 if(!giuE){if(coda.length){scarta(e);coda.push(e)}return}
 if(!padVivo()){kbOk=true;return}
 if(padFresco()){scarta(e);return}
 if(dev!='pad'&&kbOk&&performance.now()-padT>1e4)return;
 scarta(e);e._bers=e.target;coda.push(e);if(coda.length==1)setTimeout(svuota,ATTESA)}
function svuota(){const L=coda.splice(0);padVivo();if(padFresco())return L.forEach(e=>{if(!e.type.endsWith('down'))ripeti(e)});L.forEach(ripeti);kbOk=true}
function ripeti(e){const n=new e.constructor(e.type,e);n._rip=true;
 if(e.type=='keydown'&&mode!='play'&&!cap&&!e.repeat&&(e.code=='Enter'||e.code=='Space')){conferma();return}
 const t=e._bers||e.target;(t&&t.isConnected?t:document.body).dispatchEvent(n)}
for(const t of['keydown','keyup','pointerdown','mousedown','mouseup','click','mousemove','wheel'])addEventListener(t,filtra,{capture:true,passive:false});
