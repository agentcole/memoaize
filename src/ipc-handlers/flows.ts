import { ipcMain } from "electron";
import { IPC_CHANNELS } from "../shared/ipc-constants";
import SafeElectronStore from "../lib/db/safe-store";
import { PromptTemplateInterface } from "../shared/interfaces/PromptTemplateInterface";

const FLOWS_STORAGE_KEY = 'flows';

/**
 * Storage handler for settings and flows
 */
export function initFlowHandler() {
  // Flows handlers
  ipcMain.handle(IPC_CHANNELS.GET_FLOWS, async () => {
    const store = SafeElectronStore.getInstance();
    const flows = store.get(FLOWS_STORAGE_KEY) as PromptTemplateInterface[] | undefined;
    console.log('Getting flows:', flows);
    return flows || [];
  });

  ipcMain.handle(
    IPC_CHANNELS.UPDATE_FLOWS,
    async (_, flows: PromptTemplateInterface[]) => {
      const store = SafeElectronStore.getInstance();
      console.log('Updating flows:', flows);
      return store.set(FLOWS_STORAGE_KEY, flows);
    }
  );
}