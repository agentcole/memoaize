import { app, BrowserWindow, globalShortcut } from "electron";
import { initSettingsHandle } from "./ipc-handlers/settings";
import { initFlowHandler } from "./ipc-handlers/flows";
import { initClipboardWatcher } from "./lib/clipboard-watcher";

import { createMainWindow } from "./windows/main-window";
import { clearWatchers } from "./lib/clipboard-watcher";
import { initClipboardUIHandler } from "./ipc-handlers/clipboard-ui";
import { TrayManager } from "./lib/tray-manager";

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (require("electron-squirrel-startup")) {
  app.quit();
}

let mainWindow: BrowserWindow;

const initApp = async () => {

  // Initialize tray
  TrayManager.getInstance();
  
  mainWindow = await createMainWindow();
  
  // Initialize all handlers and watchers
  initClipboardUIHandler();
  initSettingsHandle();
  initFlowHandler();
  initClipboardWatcher(mainWindow);
};

app.on("ready", initApp);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("will-quit", () => {
  globalShortcut.unregisterAll();
  clearWatchers();
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    initApp();
  }
});