import { BrowserWindow, screen } from "electron";
import { IPC_CHANNELS } from "../shared/ipc-constants";
import { sleep } from "../lib/utils/general";

declare const MAIN_WINDOW_WEBPACK_ENTRY: string;
declare const MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY: string;

let loadingWindow: BrowserWindow | null = null;
let cursorInterval: NodeJS.Timeout | null = null;

export const createLoadingWindow = async (): Promise<BrowserWindow> => {
  if (!loadingWindow) {
    loadingWindow = new BrowserWindow({
      width: 24,
      height: 24,
      frame: false,
      transparent: true,
      alwaysOnTop: true,
      focusable: false,
      skipTaskbar: true,
      autoHideMenuBar: true,
      hiddenInMissionControl: true,

      webPreferences: {
        preload: MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY,
        contextIsolation: true,
        nodeIntegration: false,
      },
    });
    // Initially hide the loading winodw
    loadingWindow.hide();

    loadingWindow.loadURL(MAIN_WINDOW_WEBPACK_ENTRY + "#loading");
    loadingWindow.setIgnoreMouseEvents(true, { forward: true });

    cursorInterval = setInterval(() => {
      const { x, y } = screen.getCursorScreenPoint();
      loadingWindow.setPosition(x + 12, y);
    }, 20);


    loadingWindow.on('closed', () => {
      if (cursorInterval) {
        clearInterval(cursorInterval);
        cursorInterval = null;
      }
      loadingWindow = null;
    });
    
  }
  return loadingWindow;
};

export const showLoadingWindow = () => {
  if (loadingWindow) {
    if (loadingWindow.isVisible()) {
      loadingWindow.focus();
    } else {
      loadingWindow.show();
    }
  }
};

export const hideLoadingWindow =  async () => {
  if (loadingWindow) {
    completeLoading()
    await sleep(750);
    loadingWindow.hide();
  }
};

export const completeLoading = () => {
    if(loadingWindow)
        loadingWindow.webContents.send(IPC_CHANNELS.LOADING_COMPLETE, true)
}
export const closeLoadingWindow = () => {
  if (cursorInterval) {
    clearInterval(cursorInterval);
    // cursorInterval = null;
  }
  if (loadingWindow) {
    loadingWindow?.close();
  }
};
