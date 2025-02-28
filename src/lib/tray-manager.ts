import { Tray, Menu, app, nativeImage } from 'electron';
import path from 'path';
import { toggleMainWindow } from '../windows/main-window';

export class TrayManager {
  private static instance: TrayManager;
  private tray: Tray | null = null;

  private constructor() {
    this.createTray();
  }

  public static getInstance(): TrayManager {
    if (!TrayManager.instance) {
      TrayManager.instance = new TrayManager();
    }
    return TrayManager.instance;
  }

  private createTray() {
    // Create a default icon for the tray
    // TODO: check for prod!!!
    const iconPath = path.join(__dirname, '../main/assets/icons/memoaize_500x500_tray.png');

    console.log(iconPath)
    const icon = nativeImage.createFromPath(iconPath).resize({ width: 32, height: 32 });

 
    this.tray = new Tray(icon);
    this.tray.setToolTip('memoaize');
    
    // Create the context menu
    const contextMenu = Menu.buildFromTemplate([
      { 
        label: 'Enable Clipboard Watch', 
        type: 'checkbox',
        checked: true,
        click: (menuItem) => {
          // Toggle clipboard watching
          // You can emit an event or call a function here
        }
      },
      { type: 'separator' },
      {
        label: 'Preferences...',
        click: () => {
            // Open preferences window
            toggleMainWindow()
        }
      },
      { type: 'separator' },
      {
        label: 'Quit',
        click: () => {
          app.quit();
        }
      }
    ]);

    this.tray.setContextMenu(contextMenu);
  }

  public updateMenu(template: Electron.MenuItemConstructorOptions[]) {
    if (this.tray) {
      const contextMenu = Menu.buildFromTemplate(template);
      this.tray.setContextMenu(contextMenu);
    }
  }

  public getTray(): Tray | null {
    return this.tray;
  }
}