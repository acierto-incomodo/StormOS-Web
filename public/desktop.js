function toggleMenu() {
  const menu = document.getElementById("menu");
  menu.classList.toggle("hidden");
}

document.addEventListener("click", e => {
  const menu = document.getElementById("menu");
  const button = document.querySelector("#dock button");

  if (!menu.contains(e.target) && !button.contains(e.target)) {
    menu.classList.add("hidden");
  }
});

function updateClock() {
  const now = new Date();
  document.getElementById("clock").innerText =
    now.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});
}

setInterval(updateClock, 1000);
updateClock();

function addTaskbarItem(app, title) {
  const taskbar = document.getElementById("taskbar");

  const item = document.createElement("div");
  item.className = "task-item active";
  item.id = "task-" + app;
  item.innerText = title;

  item.onclick = () => toggleWindow(app);

  taskbar.appendChild(item);
}

function removeTaskbarItem(app) {
  document.getElementById("task-" + app)?.remove();
}

function setTaskActive(app, active) {
  const item = document.getElementById("task-" + app);
  if (item) item.classList.toggle("active", active);
}

function toggleWindow(app) {
  const win = document.querySelector(`.window[data-app="${app}"]`);
  if (!win) return;

  if (win.style.display === "none") {
    win.style.display = "block";
    setTaskActive(app, true);
  } else {
    win.style.display = "none";
    setTaskActive(app, false);
  }
}
