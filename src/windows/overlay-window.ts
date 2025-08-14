import { BrowserWindow, screen, nativeImage } from "electron";
import path from "path";

declare const MAIN_WINDOW_WEBPACK_ENTRY: string;
declare const MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY: string;

export class OverlayWindowManager {
  private static instance: OverlayWindowManager;
  private overlayWindow: BrowserWindow | null = null;

  private constructor() {}

  public static getInstance(): OverlayWindowManager {
    if (!OverlayWindowManager.instance) {
      OverlayWindowManager.instance = new OverlayWindowManager();
    }
    return OverlayWindowManager.instance;
  }

  public createOverlayWindow(): BrowserWindow {
    if (this.overlayWindow) {
      this.overlayWindow.close();
      this.overlayWindow = null;
    }

    // Set app icon
    const iconPath = path.join(__dirname, '../assets/icons/llamaprompt.png');
    const icon = nativeImage.createFromPath(iconPath);

    const { x, y } = screen.getCursorScreenPoint();
    const primaryDisplay = screen.getPrimaryDisplay();
    const { width: screenWidth, height: screenHeight } =
      primaryDisplay.workAreaSize;

    // Window dimensions
    const windowWidth = 32;
    const windowHeight = 32;

    // Adjust position to ensure window stays within screen bounds
    const adjustedX = Math.min(x, screenWidth - windowWidth);
    const adjustedY = Math.min(y, screenHeight - windowHeight);

    this.overlayWindow = new BrowserWindow({
      width: windowWidth,
      height: windowHeight,
      frame: false,
      movable: false,
      minimizable: false,
      maximizable: false,
    //   closable: false,
      transparent: true,
      alwaysOnTop: true,
      hiddenInMissionControl: true,
      skipTaskbar: true,
      x: adjustedX,
      y: adjustedY,
      focusable: false, // Prevent focus
      icon, // Set the app icon
      webPreferences: {
        preload: MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY,
        contextIsolation: true,
        nodeIntegration: false,
      },
      show: false,
    });

    this.overlayWindow.removeMenu();
    this.overlayWindow.loadURL(MAIN_WINDOW_WEBPACK_ENTRY + "#/overlay");

    // Show window without focusing
    this.overlayWindow.once("ready-to-show", () => {
      if (this.overlayWindow) {
        this.overlayWindow.setFocusable(false); // Ensure it's not focusable
        this.overlayWindow.showInactive();
        this.overlayWindow.webContents.send("window-show");
      }
    });

    return this.overlayWindow;
  }

  public getOverlayWindow(): BrowserWindow | null {
    return this.overlayWindow;
  }

  public closeOverlay(): void {
    if (this.overlayWindow) {
      this.overlayWindow.close();
      this.overlayWindow = null;
    }
  }

  public resizeOverlay(dimensions: { width?: number; height?: number }): void {
    if (!this.overlayWindow) return;

    const currentBounds = this.overlayWindow.getBounds();
    const newBounds = {
      ...currentBounds,
      ...dimensions,
    };

    const currentScreen = screen.getDisplayNearestPoint({
      x: currentBounds.x,
      y: currentBounds.y,
    });
    const { width: screenWidth, height: screenHeight } =
      currentScreen.workAreaSize;

    // Adjust position if new size would put window out of bounds
    if (currentBounds.x + newBounds.width > screenWidth) {
      newBounds.x = screenWidth - newBounds.width;
    }
    if (currentBounds.y + newBounds.height > screenHeight) {
      newBounds.y = screenHeight - newBounds.height;
    }

    this.overlayWindow.setBounds(newBounds, true);
  }

  public focusOverlay() {
    console.log('FOCUS');
    if (this.overlayWindow) {
      this.overlayWindow.setFocusable(true);
      // // Reset back to non-focusable after a short delay to prevent accidentally
      // // stealing focus in the future
      // setTimeout(() => {
      //   if (this.overlayWindow) {
      //     this.overlayWindow.setFocusable(false);
      //   }
      // }, 100);
    }
  }
}
