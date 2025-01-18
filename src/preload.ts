// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts
import { contextBridge, ipcRenderer, IpcRendererEvent } from "electron";
import { IPC_CHANNELS } from "./shared/ipc-constants";
import { PromptTemplateInterface } from "./shared/interfaces/PromptTemplateInterface";

// Expose a secure API to the renderer process
export const electronAPI = {

  getSettings: (key: string): Promise<any> =>
    ipcRenderer.invoke(IPC_CHANNELS.GET_SETTINGS, key),

  saveSettings: (data: { key: string; value: any }): Promise<any> =>
    ipcRenderer.invoke(IPC_CHANNELS.SAVE_SETTINGS, data),

  getFlows: () => 
    ipcRenderer.invoke(IPC_CHANNELS.GET_FLOWS) as Promise<PromptTemplateInterface[]>,
  
  updateFlows: (flows: PromptTemplateInterface[]) => 
    ipcRenderer.invoke(IPC_CHANNELS.UPDATE_FLOWS, flows),

  getClipboard: (): Promise<string> =>
    ipcRenderer.invoke(IPC_CHANNELS.GET_CLIPBOARD),

  processSelectedText: (text: string): Promise<string> =>
    ipcRenderer.invoke(IPC_CHANNELS.PROCESS_SELECTED_TEXT, text),

  closeOverlay: (): Promise<boolean> =>
    ipcRenderer.invoke(IPC_CHANNELS.CLOSE_OVERLAY),

  resizeOverlay: (dimensions: { width?: number; height?: number }) =>
    ipcRenderer.invoke(IPC_CHANNELS.RESIZE_OVERLAY, dimensions),

  refreshWindow: (callback: any) =>
    ipcRenderer.on("send-window", (_event, value) => callback(value)),
};

contextBridge.exposeInMainWorld("electronAPI", electronAPI);

export type Callback<T> = (data: T) => void;
