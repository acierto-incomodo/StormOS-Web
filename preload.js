const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  runCommand: (cmd) => ipcRenderer.invoke("run-command", cmd),
  readDir: (dir) => ipcRenderer.invoke("read-dir", dir)
});
