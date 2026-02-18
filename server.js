const express = require("express");
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static("public"));

/* TERMINAL */
app.post("/api/terminal", (req, res) => {
  const cmd = req.body.command;

  if (!cmd) return res.send("No command");

  exec(cmd, { shell: "/bin/bash" }, (err, stdout, stderr) => {
    if (err) return res.send(stderr || err.message);
    res.send(stdout || "✔");
  });
});


/* FILES */
app.get("/api/files", (req, res) => {
  const dir = req.query.dir || process.env.HOME;

  fs.readdir(dir, { withFileTypes: true }, (err, files) => {
    if (err) {
      console.error(err);
      return res.json([]);
    }

    res.json(files.map(f => ({
      name: f.name,
      type: f.isDirectory() ? "dir" : "file"
    })));
  });
});


/* SYSTEM INFO */
app.get("/api/system", (req, res) => {
  res.send({
    hostname: require("os").hostname(),
    platform: require("os").platform(),
    uptime: require("os").uptime()
  });
});

/* UPDATE SYSTEM */
app.post("/api/update", (req, res) => {
  exec("git pull", { cwd: __dirname }, (err, stdout, stderr) => {
    if (err) return res.send(stderr);
    res.send(stdout);
  });
});

app.listen(3000, () => console.log("WebOS running"));
