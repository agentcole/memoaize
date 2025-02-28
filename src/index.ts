import { app, BrowserWindow, globalShortcut, ipcMain } from "electron";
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
import { createTextStreamUtils, TextStreamUtils } from "./lib/utils/textstream";

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (require("electron-squirrel-startup")) {
  app.quit();
}

let mainWindow: BrowserWindow;

const initApp = async () => {
  // Initialize tray
  TrayManager.getInstance();
  // Main Window
  mainWindow = await createMainWindow();
  // Loading indication
  await createLoadingWindow();
  // const textstreamer = createTextStreamUtils();

  // setTimeout(() => {
  //   textstreamer.simulateTyping("this is a very good test", 100)
  // }, 10000)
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
