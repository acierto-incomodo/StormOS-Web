function createWindow(id, title, html){
  const win = document.createElement("div");
  win.classList.add("window");
  win.id = id;
  win.innerHTML = `
    <div class="titlebar">
      <span class="title">${title}</span>
      <div class="win-buttons">
        <button class="minimize">_</button>
        <button class="maximize">□</button>
        <button class="close">×</button>
      </div>
    </div>
    <div class="content">${html}</div>
  `;
  document.body.appendChild(win);
  win.style.display="flex";

  window.openWindows[id]=win;
  addTaskbarItem(id,title);

  const minBtn = win.querySelector(".minimize");
  const maxBtn = win.querySelector(".maximize");
  const closeBtn = win.querySelector(".close");

  minBtn.onclick = ()=>win.style.display="none";
  maxBtn.onclick = ()=>win.style.width=="100%"?win.style.width="600px":win.style.width="100%";
  closeBtn.onclick = ()=>{
    win.remove();
    removeTaskbarItem(id);
    delete window.openWindows[id];
  };
}

function toggleWindow(win){
  if(win.style.display=="none") win.style.display="flex";
  else win.style.display="none";
}

/* Barra de tareas */
function addTaskbarItem(id,title){
  const taskbar = document.getElementById("taskbar");
  const item = document.createElement("div");
  item.classList.add("task-item");
  item.id = "task-"+id;
  item.innerText=title;
  item.onclick = ()=>{
    const win = window.openWindows[id];
    toggleWindow(win);
  };
  taskbar.appendChild(item);
}

function removeTaskbarItem(id){
  const item = document.getElementById("task-"+id);
  if(item) item.remove();
}
