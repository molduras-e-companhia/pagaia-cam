const {app,BrowserWindow,session,protocol,net}=require('electron');
const path=require('path');
const {pathToFileURL}=require('url');

// O jogo é servido pelo endereço app://jogo/ (e não file://) para a deteção do corpo
// conseguir carregar os seus ficheiros (modelo e motor WebAssembly).
protocol.registerSchemesAsPrivileged([{scheme:'app',privileges:{standard:true,secure:true,supportFetchAPI:true,corsEnabled:true}}]);

function create(){
  protocol.handle('app',req=>{
    const rel=decodeURIComponent(new URL(req.url).pathname).replace(/^\/+/,'')||'index.html';
    const file=path.normalize(path.join(__dirname,rel));
    if(!file.startsWith(__dirname))return new Response('',{status:403});
    return net.fetch(pathToFileURL(file).toString());
  });
  // deixa o jogo usar a câmara sem perguntar
  session.defaultSession.setPermissionRequestHandler((wc,perm,cb)=>cb(perm==='media'));
  session.defaultSession.setPermissionCheckHandler((wc,perm)=>perm==='media'||perm==='bluetooth');
  session.defaultSession.setDevicePermissionHandler(d=>d.deviceType==='bluetooth');
  const win=new BrowserWindow({width:1280,height:800,autoHideMenuBar:true,title:'Pagaia Cam 3D',backgroundColor:'#9fd8f5'});
  // Bluetooth (relógio / RowErg): o Electron não mostra a janela de escolha do aparelho,
  // por isso escolhe o primeiro aparelho que corresponde ao que o jogo pediu (FC ou PM5).
  let btTimer=null;
  win.webContents.on('select-bluetooth-device',(e,list,cb)=>{
    e.preventDefault();
    if(list.length){clearTimeout(btTimer);btTimer=null;cb(list[0].deviceId);}
    else if(!btTimer)btTimer=setTimeout(()=>{btTimer=null;cb('');},20000); // ninguém encontrado em 20 s
  });
  win.maximize();
  win.loadURL('app://jogo/index.html');
  win.webContents.on('before-input-event',(e,i)=>{if(i.type==='keyDown'&&i.key==='F11')win.setFullScreen(!win.isFullScreen());});
}
app.whenReady().then(create);
app.on('window-all-closed',()=>app.quit());
