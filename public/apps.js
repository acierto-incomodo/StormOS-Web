function openApp(app) {
  fetch(`apps/${app}.html`)
    .then(res => res.text())
    .then(html => {
      createWindow(app, app.toUpperCase(), html);
    });
}
