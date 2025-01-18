import { ipcMain } from "electron";
import { IPC_CHANNELS } from "../shared/ipc-constants";
import SafeElectronStore from "../lib/db/safe-store";

/**
 * Storage handler for settings
 */
export function initSettingsHandle() {
  ipcMain.handle(IPC_CHANNELS.GET_SETTINGS, async (_, key: string) => {
    const store = SafeElectronStore.getInstance();
    console.log(key);
    console.log(store.get(key));
    return store.get(key);
  });
  ipcMain.handle(
    IPC_CHANNELS.SAVE_SETTINGS,
    async (_, data: { key: string; value: any }) => {
      const store = SafeElectronStore.getInstance();
      console.log(data);
      return store.set(data.key, data.value);
    }
  );
}
