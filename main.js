const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const { exec } = require("child_process");
const fs = require("fs");

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 720,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  mainWindow.loadFile("public/index.html");
  mainWindow.setMenuBarVisibility(false);

  mainWindow.on("closed", () => { mainWindow = null; });
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => { if(process.platform !== "darwin") app.quit(); });
app.on("activate", () => { if(BrowserWindow.getAllWindows().length === 0) createWindow(); });

/* Terminal */
ipcMain.handle("run-command", async (event, cmd) => {
  return new Promise(resolve => {
    exec(cmd, { shell: true }, (err, stdout, stderr) => {
      if(err) resolve(stderr || err.message);
      else resolve(stdout || "✔");
    });
  });
});

/* Files */
ipcMain.handle("read-dir", async (event, dir) => {
  const home = process.env.HOME || process.env.USERPROFILE;
  const targetDir = dir || home;
  try {
    const files = fs.readdirSync(targetDir, { withFileTypes: true });
    return files.map(f => ({ name: f.name, type: f.isDirectory() ? "dir" : "file" }));
  } catch(err) {
    return { error: err.message };
  }
});
