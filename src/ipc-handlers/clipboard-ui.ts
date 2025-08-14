import { ipcMain, clipboard, BrowserWindow, app } from "electron";
import { IPC_CHANNELS } from "../shared/ipc-constants";
import { OverlayWindowManager } from "../windows/overlay-window";
import {
  setProcessing,
  updateLastClipboardContent,
} from "../lib/clipboard-watcher";
import { llmRequest } from "../lib/ollama";
import { openaiRequest } from "../lib/llm-requests";
import SafeElectronStore from "../lib/db/safe-store";
import {
  showLoadingWindow,
  hideLoadingWindow,
} from "../windows/loading-window";
import { STORAGE_OPENAI_API_ENABLED } from "../shared/config";
import { stripInlineStyles } from "../lib/utils/general";
import { createTextStreamUtils, TextStreamUtils } from "../lib/utils/textstream";
import { BrowserWindow as BrowserWindowType } from "electron";

export const initClipboardUIHandler = () => {
  const overlayManager = OverlayWindowManager.getInstance();

  ipcMain.handle(IPC_CHANNELS.GET_CLIPBOARD, () => {
    const formats = clipboard.availableFormats();

    if (formats.includes("text/html")) {
      console.log("HTML", clipboard.readHTML());
      console.log("HTML clean", stripInlineStyles(clipboard.readHTML()));
    }
    if (
      formats.includes("image/png") ||
      formats.includes("image/jpg") ||
      formats.includes("image/gif") ||
      formats.includes("image/bitmap") ||
      formats.includes("image/webp")
    ) {
      console.log("IMAGE", clipboard.readImage());
    }
    // if('text/html' in formats) {
    //   console.log('HTML', clipboard.readHTML())
    // }

    if (true) {
      console.log("FORMATS", formats);
      console.log(clipboard.readImage());
    }
    //
    return clipboard.readText().trim();
  });

  // Handle regular (non-streaming) text processing
  ipcMain.handle(
    IPC_CHANNELS.PROCESS_SELECTED_TEXT,
    async (
      event,
      text: string,
      flowOptions?: { autoPaste?: boolean; useStream?: boolean }
    ) => {
      try {
        showLoadingWindow();
        setProcessing(true);

        console.log("PROCESS_SELECTED_TEXT called with options:", flowOptions);

        const store = SafeElectronStore.getInstance();
        let result;
        const textstreamer = createTextStreamUtils();

        // Process with LLM
        if (store.get(STORAGE_OPENAI_API_ENABLED)) {
          result = await openaiRequest(text);
        } else {
          result = await llmRequest(text, {
            streaming: true,
            onChunk: (chunk) => {
              console.log(chunk);
              
              
            },
          });
        }
        // Handle autoPaste option (defaulting to true if not specified)
        const shouldAutoPaste = flowOptions?.autoPaste !== false;
        if (shouldAutoPaste) {
          // Write result to clipboard
          clipboard.writeText(result);
          //
                // defocus fix
      app.hide()
          textstreamer.streamTextToCurrentInput(result)

          // Update last clipboard content to prevent re-trigger
          updateLastClipboardContent(result);
        }

        setProcessing(false);
        hideLoadingWindow();

        return result;
      } catch (error) {
        setProcessing(false);
        hideLoadingWindow();
        throw error;
      }
    }
  );

  // Handle streaming text processing with direct streaming to input
  // ipcMain.handle(
  //   IPC_CHANNELS.PROCESS_SELECTED_TEXT_STREAM,
  //   async (event, text: string, flowOptions?: { autoPaste?: boolean }) => {
  //     try {
  //       showLoadingWindow();
  //       setProcessing(true);

  //       console.log('PROCESS_SELECTED_TEXT_STREAM called with options:', flowOptions);
  //       const store = SafeElectronStore.getInstance();
  //       const senderWindow = BrowserWindow.fromWebContents(event.sender);

  //       if (!senderWindow) {
  //         throw new Error('Source window not found');
  //       }

  //       // Get or create the text stream utils
  //       const textUtils = getTextStreamUtils();

  //       // Create a callback function for handling chunks
  //       const handleChunk = async (chunk: string) => {
  //         // Send the chunk to the renderer for display
  //         senderWindow.webContents.send(IPC_CHANNELS.STREAM_CHUNK, chunk);

  //         // Optionally stream directly to input (simulating typing)
  //         try {
  //           await textUtils.simulateTyping(chunk, 10); // Small delay to appear more natural
  //         } catch (e) {
  //           console.error('Error streaming chunk to input:', e);
  //         }
  //       };

  //       // Process with LLM in streaming mode
  //       let result: string;

  //       if (store.get(STORAGE_OPENAI_API_ENABLED)) {
  //         result = await openaiRequest(text, { streaming: true, onChunk: handleChunk });
  //       } else {
  //         result = await llmRequest(text, { streaming: true, onChunk: handleChunk });
  //       }

  //       // Handle autoPaste option (defaulting to true if not specified)
  //       const shouldAutoPaste = flowOptions?.autoPaste !== false;
  //       if (shouldAutoPaste) {
  //         // Write full result to clipboard after streaming completes
  //         clipboard.writeText(result);
  //         updateLastClipboardContent(result);
  //       }

  //       setProcessing(false);
  //       hideLoadingWindow();

  //       return result;
  //     } catch (error) {
  //       console.error('Streaming process error:', error);
  //       setProcessing(false);
  //       hideLoadingWindow();
  //       throw error;
  //     }
  //   }
  // );

  // Handle direct streaming of text to input
  // ipcMain.handle(
  //   IPC_CHANNELS.STREAM_TEXT_TO_INPUT,
  //   async (event, text: string) => {
  //     try {
  //       const textUtils = getTextStreamUtils();
  //       await textUtils.streamTextToCurrentInput(text);
  //       return true;
  //     } catch (error) {
  //       console.error('Error streaming text to input:', error);
  //       throw error;
  //     }
  //   }
  // );

  ipcMain.handle(IPC_CHANNELS.CLOSE_OVERLAY, () => {
    console.log("CLOSE OVER");
    setProcessing(false);
    overlayManager.closeOverlay();
    return true;
  });

  // Need to be enabled to enter text in prompt mask
  ipcMain.handle(IPC_CHANNELS.FOCUS_OVERLAY, () => {
    console.log("FOCUS");
    overlayManager.focusOverlay();
    return true;
  });

  ipcMain.handle(IPC_CHANNELS.RESIZE_OVERLAY, (event, dimensions) => {
    overlayManager.resizeOverlay(dimensions);
    return true;
  });
};
