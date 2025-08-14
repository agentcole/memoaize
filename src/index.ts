import {
  app,
  BrowserWindow,
  globalShortcut,
  ipcMain,
  nativeImage,
} from "electron";
import { initSettingsHandle } from "./ipc-handlers/settings";
import { initFlowHandler } from "./ipc-handlers/flows";
import { initClipboardWatcher } from "./lib/clipboard-watcher";

import { createMainWindow } from "./windows/main-window";
import { clearWatchers } from "./lib/clipboard-watcher";
import { initClipboardUIHandler } from "./ipc-handlers/clipboard-ui";
import { TrayManager } from "./lib/tray-manager";
import {
  closeLoadingWindow,
  createLoadingWindow,
} from "./windows/loading-window";
import { initMemosHandler } from "./ipc-handlers/memos";
import path from "path";

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (require("electron-squirrel-startup")) {
  app.quit();
}

let mainWindow: BrowserWindow;

const initApp = async () => {
  // MacOS specific
  const iconPath = path.join(__dirname, "../main/assets/icons/icon.icns");
  const icon = nativeImage.createFromPath(iconPath);
  app.dock.setIcon(icon);

  // Initialize tray
  TrayManager.getInstance();
  // Main Window
  mainWindow = await createMainWindow();
  // Loading indication
  await createLoadingWindow();

  // Initialize all handlers and watchers
  initClipboardUIHandler();
  initSettingsHandle();
  initFlowHandler();
  initMemosHandler();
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
  closeLoadingWindow();
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    initApp();
  }
});
