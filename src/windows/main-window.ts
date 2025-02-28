import { BrowserWindow } from "electron";

declare const MAIN_WINDOW_WEBPACK_ENTRY: string;
declare const MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY: string;

let mainWindow: BrowserWindow | null = null;

export const createMainWindow = async (): Promise<BrowserWindow> => {
  mainWindow = new BrowserWindow({
    height: 800,
    width: 1000,
    show: false, // Don't show by default
    skipTaskbar: true,
    autoHideMenuBar: true,
    transparent: true,
    webPreferences: {
      preload: MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY,
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  mainWindow.loadURL(MAIN_WINDOW_WEBPACK_ENTRY);

  if (process.env.NODE_ENV === "development") {
    mainWindow.webContents.openDevTools();
    showMainWindow();
  }

  mainWindow.removeMenu();

  return mainWindow;
};

export const showMainWindow = () => {
  if (mainWindow) {
    if (mainWindow.isVisible()) {
      mainWindow.focus();
    } else {
      mainWindow.show();
    }
  }
};

export const hideMainWindow = () => {
  mainWindow?.hide();
};

export const toggleMainWindow = () => {
  if (mainWindow.isVisible()) hideMainWindow();
  else showMainWindow();
};
