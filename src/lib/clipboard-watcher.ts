import { clipboard, BrowserWindow, globalShortcut } from "electron";
import { OverlayWindowManager } from "../windows/overlay-window";

let isProcessing = false;
let lastClipboardContent = clipboard.readText();
let clipboardWatchdog: NodeJS.Timeout | null = null;

export const initClipboardWatcher = (mainWindow: BrowserWindow) => {
  const overlayManager = OverlayWindowManager.getInstance();

  clipboardWatchdog = setInterval(() => {
    if (isProcessing) return;

    const currentContent = clipboard.readText();
    
    if (currentContent !== lastClipboardContent && currentContent.trim().length > 0) {
      console.log("Clipboard content changed");
      lastClipboardContent = currentContent;
      
      const overlayWindow = overlayManager.getOverlayWindow();
      if (!overlayWindow) {
        // close main window
        mainWindow.hide();
        // Create overlay without stealing focus
        const newOverlay = overlayManager.createOverlayWindow();
        newOverlay.setFocusable(false); // Ensure it's not focusable
        newOverlay.showInactive(); // Show without focus
      } else {
        overlayWindow.setFocusable(false); // Ensure it's not focusable
        overlayWindow.showInactive(); // Show without focus
        overlayWindow.webContents.send('window-show');
      }
    }
  }, 250);

  // Register global shortcut
  globalShortcut.register("CommandOrControl+G", () => {
    if (isProcessing) return;

    const overlayWindow = overlayManager.getOverlayWindow();
    if (!overlayWindow) {
      const newOverlay = overlayManager.createOverlayWindow();
      newOverlay.setFocusable(false); // Ensure it's not focusable
      newOverlay.showInactive(); // Show without focus
    } else {
      overlayWindow.setFocusable(false); // Ensure it's not focusable
      overlayWindow.showInactive(); // Show without focus
    }
  });
};

export const setProcessing = (state: boolean) => {
  isProcessing = state;
};

export const updateLastClipboardContent = (content: string) => {
  lastClipboardContent = content;
};

export const clearWatchers = () => {
  if (clipboardWatchdog) {
    clearInterval(clipboardWatchdog);
  }
}