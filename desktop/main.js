const {app,BrowserWindow,session}=require('electron');
const path=require('path');
function create(){
  // deixa o jogo usar a câmara sem perguntar
  session.defaultSession.setPermissionRequestHandler((wc,perm,cb)=>cb(perm==='media'));
  session.defaultSession.setPermissionCheckHandler((wc,perm)=>perm==='media');
  const win=new BrowserWindow({width:1280,height:800,autoHideMenuBar:true,title:'Pagaia Cam 3D',backgroundColor:'#9fd8f5'});
  win.maximize();
  win.loadFile(path.join(__dirname,'index.html'));
  win.webContents.on('before-input-event',(e,i)=>{if(i.type==='keyDown'&&i.key==='F11')win.setFullScreen(!win.isFullScreen());});
}
app.whenReady().then(create);
app.on('window-all-closed',()=>app.quit());
