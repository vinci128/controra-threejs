// Contenitore dell'app: finestra, schermo intero, uscita
const {app,BrowserWindow,ipcMain,Menu,powerSaveBlocker}=require('electron');
const path=require('path'),fs=require('fs');
app.commandLine.appendSwitch('autoplay-policy','no-user-gesture-required');
app.commandLine.appendSwitch('ignore-gpu-blocklist');
app.commandLine.appendSwitch('disable-component-update');
if(process.env.CONTRORA_DATI)app.setPath('userData',process.env.CONTRORA_DATI);
if(!app.requestSingleInstanceLock())app.quit();
const file=()=>path.join(app.getPath('userData'),'finestra.json');
let win,st={full:true,w:1280,h:800};
app.whenReady().then(()=>{
 try{Object.assign(st,JSON.parse(fs.readFileSync(file(),'utf8')))}catch(e){}
 if(process.argv.includes('--finestra'))st.full=false;
 Menu.setApplicationMenu(null);powerSaveBlocker.start('prevent-display-sleep');
 win=new BrowserWindow({width:st.w,height:st.h,minWidth:800,minHeight:500,fullscreen:st.full,backgroundColor:'#17111a',title:'Controra',icon:path.join(__dirname,'icona.png'),webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true,sandbox:true,spellcheck:false,nodeIntegration:false,backgroundThrottling:true}});
 const full=()=>{st.full=!win.isFullScreen();win.setFullScreen(st.full)};
 ipcMain.on('esci',()=>app.quit());ipcMain.on('schermo',full);
 win.webContents.on('before-input-event',(e,i)=>{if(i.type=='keyDown'&&(i.key=='F11'||i.key=='Enter'&&i.alt)){e.preventDefault();full()}});
 win.webContents.setWindowOpenHandler(()=>({action:'deny'}));win.webContents.on('will-navigate',(e,u)=>{if(u!==win.webContents.getURL())e.preventDefault()});
 win.on('close',()=>{if(!win.isFullScreen()){const[w,h]=win.getSize();st.w=w;st.h=h}try{fs.writeFileSync(file(),JSON.stringify(st))}catch(e){}});
 win.loadFile(path.join(__dirname,'..','index.html'))});
app.on('second-instance',()=>{if(win){if(win.isMinimized())win.restore();win.focus()}});
app.on('window-all-closed',()=>app.quit());
