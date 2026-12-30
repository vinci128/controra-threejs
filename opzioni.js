// Opzioni e tasti: caricati prima del mondo, salvati nel browser o nell'app
const OPT=Object.assign({q:'auto',scala:1,vol:.7,sens:1,invY:false,vib:true,fps:false,kb:{},pad:{}},(()=>{try{return JSON.parse(localStorage.getItem('controra-opt'))||{}}catch(e){return{}}})());
const saveOpt=()=>{try{localStorage.setItem('controra-opt',JSON.stringify(OPT))}catch(e){}};
const COARSE=matchMedia('(pointer:coarse)').matches;
const QN=['Bassa','Media','Alta','Ultra'];
let autoQ=COARSE?0:Number.isInteger(OPT.autoQ)?OPT.autoQ:2;
const QL=()=>OPT.q==='auto'?autoQ:+OPT.q;
const AZ=[['su','Avanti'],['giu','Indietro'],['sx','Sinistra'],['dx','Destra'],['light','Colpo'],['heavy','Forte (tieni per caricare)'],['guard','Guardia'],['dodge','Schiva (tieni per correre)'],['art','Arte'],['heal','Olio'],['grind','Affila'],['lock','Mira'],['cambia','Cambia bersaglio'],['uso','Usa oggetto'],['scegli','Cambia oggetto'],['act','Interagisci'],['diario','Zaino e taccuino']];
const DKB={su:'KeyW',giu:'KeyS',sx:'KeyA',dx:'KeyD',light:'Mouse0',heavy:'Mouse2',guard:'ShiftLeft',dodge:'Space',art:'KeyF',heal:'KeyR',grind:'KeyG',lock:'KeyQ',cambia:'Tab',act:'KeyE',diario:'KeyT',uso:'KeyC',scegli:'KeyX'};
const DPAD={light:5,heavy:7,guard:4,dodge:1,art:3,heal:2,grind:12,lock:11,cambia:15,act:0,diario:8,uso:13,scegli:14};
// un comando nuovo non deve finire su un tasto che chi gioca ha gia' assegnato ad altro
const unisci=(D,O,L)=>{const m={...D,...O},v=Object.values(O);for(const a in D)if(!(a in O)&&v.includes(D[a]))m[a]=L.find(c=>!Object.values(m).includes(c))??D[a];return m};
const KB=()=>unisci(DKB,OPT.kb,['KeyC','KeyX','KeyV','KeyB','KeyN','KeyH','KeyJ','KeyK','KeyL','KeyT']),PAD=()=>unisci(DPAD,OPT.pad,[13,14,15,12,10]);
let dev='kb',padPS=false,layout=null;
if(navigator.keyboard&&navigator.keyboard.getLayoutMap)navigator.keyboard.getLayoutMap().then(m=>layout=m).catch(()=>{});
const KN={Mouse0:'Clic sinistro',Mouse1:'Clic centrale',Mouse2:'Clic destro',Mouse3:'Mouse 4',Mouse4:'Mouse 5',ShiftLeft:'Maiusc sinistro',ShiftRight:'Maiusc destro',Space:'Spazio',ControlLeft:'Ctrl sinistro',ControlRight:'Ctrl destro',AltLeft:'Alt',Tab:'Tab',Enter:'Invio',ArrowUp:'Freccia su',ArrowDown:'Freccia giù',ArrowLeft:'Freccia sinistra',ArrowRight:'Freccia destra'};
const PNX=['A','B','X','Y','LB','RB','LT','RT','View','Menu','L3','R3'],PNP=['Croce','Cerchio','Quadrato','Triangolo','L1','R1','L2','R2','Create','Options','L3','R3'],PND=['Croce su','Croce giù','Croce sinistra','Croce destra','Home','Touchpad'];
const kName=c=>KN[c]||(layout&&layout.get(c)||'').toUpperCase()||c.replace(/^(Key|Digit)/,''),pName=i=>i===undefined?'Levetta':(padPS?PNP:PNX)[i]||(i<18?PND[i-12].replace('Croce',padPS?'Freccia':'Croce'):'Tasto '+i);
const lab=a=>dev=='pad'?pName(PAD()[a]):kName(KB()[a]);
