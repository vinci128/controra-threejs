// Avvia l'app impacchettata, comincia una partita, controlla errori e audio, poi esce.
// Uso: node prove/avvio.mjs <eseguibile> [argomenti...]   (dati in una cartella temporanea, i salvataggi non si toccano)
import {spawn} from 'node:child_process';
import {mkdtempSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const [bin,...extra]=process.argv.slice(2),porta=9345,sl=ms=>new Promise(r=>setTimeout(r,ms));
const dati=mkdtempSync(join(tmpdir(),'controra-'));
const p=spawn(bin,['--finestra','--mute-audio','--enable-unsafe-swiftshader','--remote-debugging-port='+porta,...extra],{env:{...process.env,CONTRORA_DATI:dati},stdio:'inherit'});
let uscito=null;p.on('error',e=>{console.error(e);process.exit(1)});p.on('exit',c=>uscito=c??-1);
const errori=[],attesa={};let ws,id=0;
const fine=(ok,m)=>{console.log(ok?'OK':'ERRORE',m);if(uscito===null)p.kill();process.exit(ok?0:1)};
setTimeout(()=>fine(false,'tempo scaduto'),150000).unref();
for(let i=0;i<360&&!ws;i++){await sl(250);if(uscito!==null)fine(false,'chiuso subito, codice '+uscito);
 try{const t=(await(await fetch(`http://127.0.0.1:${porta}/json`)).json()).find(x=>x.type=='page');if(t){const w=new WebSocket(t.webSocketDebuggerUrl);await new Promise((r,j)=>{w.onopen=r;w.onerror=j});ws=w}}catch(e){}}
if(!ws)fine(false,'finestra non trovata');
ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id)attesa[d.id]?.(d);else if(d.method=='Runtime.exceptionThrown')errori.push(d.params.exceptionDetails.exception?.description);else if(d.method=='Runtime.consoleAPICalled'&&d.params.type=='error')errori.push(d.params.args.map(a=>a.value).join(' '))};
const cmd=(method,params={})=>new Promise(r=>{attesa[++id]=r;ws.send(JSON.stringify({id,method,params}))});
const ev=async expression=>{const r=(await cmd('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})).result;if(r.exceptionDetails)fine(false,expression+': '+r.exceptionDetails.exception?.description);return r.result.value};
await cmd('Runtime.enable');
// tasti e mouse durante il caricamento non devono dare errori
for(const type of['mouseMoved','mousePressed','mouseReleased'])await cmd('Input.dispatchMouseEvent',{type,x:5,y:5,button:type=='mouseMoved'?'none':'left',clickCount:1});
for(let i=0;i<240&&!await ev(`typeof loop=='function'&&!document.getElementById('bNew').disabled`);i++)await sl(250);
await ev(`OPT.q=0;applicaQ();$('bNew').click();document.querySelector('#pk [data-w=normanna]').click();if(mode=='intro')$('iSalta').click()`);await sl(5000);
const s=await ev(`({modo:mode,vita:P.hp,nemici:E.length,audio:AC&&AC.state,tema:mus.m,tempo:S.time,salvato:!!lsGet()})`);console.log(s);
const foto=(await cmd('Page.captureScreenshot',{format:'png'})).result?.data;if(foto&&process.env.FOTO)writeFileSync(process.env.FOTO,Buffer.from(foto,'base64'));
if(errori.length)fine(false,errori.join('\n'));
if(s.modo!='play'||s.vita!=100||!(s.nemici>16)||!(s.tempo>0)||!s.salvato)fine(false,'stato inatteso');
cmd('Runtime.evaluate',{expression:`document.querySelector('[data-esci]').click()`});
for(let i=0;i<80&&uscito===null;i++)await sl(250);
fine(uscito===0,'uscita con codice '+uscito);
