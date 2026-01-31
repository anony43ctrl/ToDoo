const { app, BrowserWindow, globalShortcut, ipcMain } = require("electron");
const path = require("path");
const fs = require('fs');
const tasksFile = path.join(app.getPath('userData'), 'tasks.json');

let win;
let clickThrough = false;

function createWindow() {
  win = new BrowserWindow({
  width: 320,   // smaller window
  height: 400,  // smaller window
  x: 20,
  y: 20,

  minWidth: 320,
  minHeight: 400,

  frame: false,
  transparent: true,
  alwaysOnTop: true,
  skipTaskbar: true,
  resizable: false,

  webPreferences: {
    preload: path.join(__dirname, "preload.js")
  }
});


 win.loadFile("index.html").then(() => {
  // reset zoom after content is ready
  win.webContents.setZoomFactor(1);
  win.webContents.setVisualZoomLevelLimits(1, 1);
});


const tasksFile = path.join(app.getPath("userData"), "tasks.json");

ipcMain.on("save-tasks", (_, tasks) => {
  fs.writeFileSync(tasksFile, JSON.stringify(tasks));
});

ipcMain.handle("load-tasks", () => {
  if (fs.existsSync(tasksFile)) {
    return JSON.parse(fs.readFileSync(tasksFile, "utf-8"));
  }
  return [];
});


  // ---- HOTKEYS ----

  // Hide / show widget
  globalShortcut.register("Ctrl+Shift+X", () => {
    if (win.isVisible()) win.hide();
    else win.show();
  });
  globalShortcut.register("Ctrl+Shift+R", () => {
  win.setSize(320, 400);  // normal readable size
  win.setPosition(20, 20);
});

  // Toggle click-through mode
  globalShortcut.register("Ctrl+Shift+C", () => {
    clickThrough = !clickThrough;
    win.setIgnoreMouseEvents(clickThrough, { forward: true });
  });
}

app.whenReady().then(createWindow);

// Clean shutdown
app.on("will-quit", () => {
  globalShortcut.unregisterAll();
});
