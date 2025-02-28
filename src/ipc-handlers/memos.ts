import { ipcMain } from "electron";
import { IPC_CHANNELS } from "../shared/ipc-constants";
import SafeElectronStore from "../lib/db/safe-store";
import { MemoInterface } from "../shared/interfaces/MemoInterfaces";

const MEMOS_STORAGE_KEY = 'memos';

/**
 * Storage handler for memos
 */
export function initMemosHandler() {
  // Flows handlers
  ipcMain.handle(IPC_CHANNELS.GET_MEMOS, async () => {
    const store = SafeElectronStore.getInstance();
    const flows = store.get(MEMOS_STORAGE_KEY) as MemoInterface[] | undefined;
    console.log('Getting memos:', flows);
    return flows || [];
  });

  ipcMain.handle(
    IPC_CHANNELS.UPDATE_MEMOS,
    async (_, flows: MemoInterface[]) => {
      const store = SafeElectronStore.getInstance();
      console.log('Updating memos:', flows);
      return store.set(MEMOS_STORAGE_KEY, flows);
    }
  );
}