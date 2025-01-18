import { ipcMain, clipboard } from "electron";
import { IPC_CHANNELS } from "../shared/ipc-constants";
import { OverlayWindowManager } from "../windows/overlay-window";
import {
  setProcessing,
  updateLastClipboardContent,
} from "../lib/clipboard-watcher";
import { llmRequest } from "../lib/ollama";

export const initClipboardUIHandler = () => {
  const overlayManager = OverlayWindowManager.getInstance();

  ipcMain.handle(IPC_CHANNELS.GET_CLIPBOARD, () => {
    console.log("GET SELECTED TEXT");
    return clipboard.readText().trim();
  });

  /**
   * Processes the prompt
   */
  ipcMain.handle(
    IPC_CHANNELS.PROCESS_SELECTED_TEXT,
    async (event, text: string) => {
      try {
        setProcessing(true);

        // Store original content
        const originalContent = clipboard.readText();

        // Process with LLM
        const result = await llmRequest(text);
        const processedResult = "Processed: " + result;

        // Write result to clipboard
        clipboard.writeText(processedResult);

        // Update last clipboard content to prevent re-trigger
        updateLastClipboardContent(processedResult);

        setProcessing(false);
        return processedResult;
      } catch (error) {
        setProcessing(false);
        throw error;
      }
    }
  );

  ipcMain.handle(IPC_CHANNELS.CLOSE_OVERLAY, () => {
    console.log("CLOSE OVER");
    setProcessing(false);
    overlayManager.closeOverlay();
    return true;
  });

  ipcMain.handle(IPC_CHANNELS.RESIZE_OVERLAY, (event, dimensions) => {
    overlayManager.resizeOverlay(dimensions);
    return true;
  });
};
