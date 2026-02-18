const openWindows = {};

function createWindow(appName, title, content) {
  if (openWindows[appName]) {
    focusWindow(openWindows[appName]);
    return;
  }

  const win = document.createElement("div");
  win.className = "window";
  win.dataset.app = appName;
  win.style.top = "120px";
  win.style.left = "120px";

  win.innerHTML = `
    <div class="titlebar">
      <span>${title}</span>
      <div class="win-buttons">
        <button onclick="minimizeWindow('${appName}')">—</button>
        <button onclick="maximizeWindow('${appName}')">□</button>
        <button onclick="closeWindow('${appName}')">✕</button>
      </div>
    </div>
    <div class="content">${content}</div>
  `;

  document.body.appendChild(win);
  dragElement(win);

  openWindows[appName] = win;

  addTaskbarItem(appName, title);
}

function focusWindow(win) {
  win.style.display = "block";
}

function minimizeWindow(app) {
  openWindows[app].style.display = "none";
  setTaskActive(app, false);
}

function maximizeWindow(app) {
  const win = openWindows[app];

  if (!win.classList.contains("maximized")) {
    win.dataset.prevTop = win.style.top;
    win.dataset.prevLeft = win.style.left;
    win.dataset.prevWidth = win.style.width;
    win.dataset.prevHeight = win.style.height;

    win.style.top = "0";
    win.style.left = "0";
    win.style.width = "100%";
    win.style.height = "calc(100% - 48px)";
    win.classList.add("maximized");
  } else {
    win.style.top = win.dataset.prevTop;
    win.style.left = win.dataset.prevLeft;
    win.style.width = win.dataset.prevWidth;
    win.style.height = win.dataset.prevHeight;
    win.classList.remove("maximized");
  }
}

function closeWindow(app) {
  openWindows[app].remove();
  delete openWindows[app];
  removeTaskbarItem(app);
}

function dragElement(elmnt) {
  const bar = elmnt.querySelector(".titlebar");
  let x = 0, y = 0, dx = 0, dy = 0;

  bar.onmousedown = e => {
    e.preventDefault();
    dx = e.clientX;
    dy = e.clientY;
    document.onmouseup = () => document.onmousemove = null;
    document.onmousemove = e => {
      e.preventDefault();
      x = dx - e.clientX;
      y = dy - e.clientY;
      dx = e.clientX;
      dy = e.clientY;
      elmnt.style.top = (elmnt.offsetTop - y) + "px";
      elmnt.style.left = (elmnt.offsetLeft - x) + "px";
    };
  };
}
