window.openWindows = {};

function openApp(app){
  if(window.openWindows[app]){
    toggleWindow(window.openWindows[app]);
    return;
  }

  fetch(`apps/${app}.html`).then(res=>res.text()).then(html=>{
    createWindow(app, app.toUpperCase(), html);
  });
}
