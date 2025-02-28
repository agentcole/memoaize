// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts
import { contextBridge, ipcRenderer, IpcRendererEvent } from "electron";
import { IPC_CHANNELS } from "./shared/ipc-constants";
import { PromptTemplateInterface } from "./shared/interfaces/PromptTemplateInterface";
import { MemoInterface } from "./shared/interfaces/MemoInterfaces";

// Expose a secure API to the renderer process
export const electronAPI = {
  // SETTINGS
  getSettings: (key: string): Promise<any> =>
    ipcRenderer.invoke(IPC_CHANNELS.GET_SETTINGS, key),

  saveSettings: (data: { key: string; value: any }): Promise<any> =>
    ipcRenderer.invoke(IPC_CHANNELS.SAVE_SETTINGS, data),

  // FLOWS
  getFlows: () =>
    ipcRenderer.invoke(IPC_CHANNELS.GET_FLOWS) as Promise<
      PromptTemplateInterface[]
    >,

  updateFlows: (flows: PromptTemplateInterface[]) =>
    ipcRenderer.invoke(IPC_CHANNELS.UPDATE_FLOWS, flows),

  // MEMOS
  getMemos: () =>
    ipcRenderer.invoke(IPC_CHANNELS.GET_MEMOS) as Promise<
      MemoInterface[]
    >,

  updateMemos: (memos: MemoInterface[]) =>
    ipcRenderer.invoke(IPC_CHANNELS.UPDATE_MEMOS, memos),

  // GENERAL
  getClipboard: (): Promise<string> =>
    ipcRenderer.invoke(IPC_CHANNELS.GET_CLIPBOARD),

  processSelectedText: (text: string, options?: { autoPaste?: boolean, useStream?: boolean }): Promise<string> =>
    ipcRenderer.invoke(IPC_CHANNELS.PROCESS_SELECTED_TEXT, text, options),
  
  onStreamChunk: (callback: (chunk: string) => void) => {
    ipcRenderer.on(IPC_CHANNELS.STREAM_CHUNK, (_event, chunk) => {
      callback(chunk);
    });
  },
  
  streamTextToInput: (text: string): Promise<void> => {
    return ipcRenderer.invoke(IPC_CHANNELS.STREAM_TEXT_TO_INPUT, text);
  },

  closeOverlay: (): Promise<boolean> =>
    ipcRenderer.invoke(IPC_CHANNELS.CLOSE_OVERLAY),

  resizeOverlay: (dimensions: { width?: number; height?: number }) =>
    ipcRenderer.invoke(IPC_CHANNELS.RESIZE_OVERLAY, dimensions),

  focusOverlay: () => ipcRenderer.invoke(IPC_CHANNELS.FOCUS_OVERLAY),

  refreshWindow: (callback: any) =>
    ipcRenderer.on("send-window", (_event, value) => callback(value)),

  // FEAT: textstream
  streamText: (text: string) => {
    return ipcRenderer.invoke('stream-text-to-input', text);
  },
  
  streamCommandOutput: (command: string) => {
    return ipcRenderer.invoke('stream-command-output', command);
  },
  
  onCommandOutputChunk: (callback: (chunk: string) => void) => {
    ipcRenderer.on('command-output-chunk', (_event, chunk) => {
      callback(chunk);
    });
  },
  
  onCommandErrorChunk: (callback: (chunk: string) => void) => {
    ipcRenderer.on('command-error-chunk', (_event, chunk) => {
      callback(chunk);
    });
  },

  // TODO: improve structure
  loadingComplete: (callback: any) =>
    ipcRenderer.on(IPC_CHANNELS.LOADING_COMPLETE, (_event, value) => {
      ipcRenderer.removeListener(IPC_CHANNELS.LOADING_COMPLETE, () => {
        console.log('LISTENER REMOVED')
      });
      return callback(value);
    }),
};

contextBridge.exposeInMainWorld("electronAPI", electronAPI);

export type Callback<T> = (data: T) => void;
