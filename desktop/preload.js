const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('controraApp',{esci:()=>ipcRenderer.send('esci'),schermo:()=>ipcRenderer.send('schermo')});
