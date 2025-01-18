import { Tray, Menu, dialog, app, BrowserWindow } from "electron";
import path from "path";

export const dropTray = (mainWindow: BrowserWindow) => {
  const tray = new Tray(path.join(__dirname, "assets", "/drop-icon.png"));
  const contextMenu = Menu.buildFromTemplate([
    {
      label: "Quit",
      click: () => {
        app.quit();
      },
    },
  ]);

  tray.setToolTip("Electron App");
  tray.setContextMenu(contextMenu);

  tray.on("drop-files", async (event, files) => {
    // if (mainWindow) {
    const { response } = await dialog.showMessageBox(mainWindow, {
      type: "info",
      buttons: ["OK"],
      title: "File Dropped",
      message: `You dropped the file: ${files[0]}`,
      detail: "Enter some text below:",
    });

    if (response === 0) {
      console.log("OK clicked");
    }
    // }
  });
};
