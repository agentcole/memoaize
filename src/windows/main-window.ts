import { app, BrowserWindow, nativeImage } from "electron";
import path from "path";

declare const MAIN_WINDOW_WEBPACK_ENTRY: string;
declare const MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY: string;

let mainWindow: BrowserWindow | null = null;

export const createMainWindow = async (): Promise<BrowserWindow> => {
  // Set app icon
  const iconPath = path.join(__dirname, '../main/assets/icons/llamaprompt.png');
  const icon = nativeImage.createFromPath(iconPath);

  mainWindow = new BrowserWindow({
    height: 800,
    width: 1000,
    show: false, // Don't show by default
    skipTaskbar: true,
    autoHideMenuBar: true,
    transparent: true,
    icon,
    webPreferences: {
      preload: MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY,
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  mainWindow.loadURL(MAIN_WINDOW_WEBPACK_ENTRY);

  if (process.env.NODE_ENV === "development") {
    mainWindow.webContents.openDevTools();
  }
  
  showMainWindow();
  mainWindow.removeMenu();

  return mainWindow;
};

export const showMainWindow = () => {
  if (mainWindow) {
    // Make sure window is focusable
    mainWindow.setFocusable(true);
    
    if (mainWindow.isVisible()) {
      // If window is already visible, just focus it
      mainWindow.focus();
    } else {
      // Show the window and force focus to it
      mainWindow.show();
      mainWindow.focus();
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
