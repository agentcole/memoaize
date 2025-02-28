// text-stream-utils.ts
import { spawn, exec, ChildProcess, ExecException } from 'child_process';
import * as os from 'os';
import { BrowserWindow, clipboard, ipcMain } from 'electron';
import { IPC_CHANNELS } from '../../shared/ipc-constants';

/**
 * Utility class for handling text streaming operations in Electron
 */
export class TextStreamUtils {
  
  constructor() {

    this.setupIpcListeners();
  }

  /**
   * Set up IPC listeners for communication with the renderer process
   */
  private setupIpcListeners(): void {
    ipcMain.on(IPC_CHANNELS.STREAM_TEXT_TO_INPUT, (event, text: string) => {
      this.streamTextToCurrentInput(text);
    });
  }

  /**
   * Stream text to the currently focused input element
   * @param text The text to stream
   */
  public streamTextToCurrentInput(text: string): Promise<void> {
    return new Promise((resolve, reject) => {
      // Different approach based on operating system
      const platform = os.platform();
      
      try {
        if (platform === 'darwin') {
          // macOS approach
          this.streamTextMacOS(text)
            .then(resolve)
            .catch(reject);
        } else if (platform === 'win32') {
          // Windows approach
          this.streamTextWindows(text)
            .then(resolve)
            .catch(reject);
        } else {
          // Linux and other platforms
          this.streamTextLinux(text)
            .then(resolve)
            .catch(reject);
        }
      } catch (error) {
        reject(error);
      }
    });
  }

  /**
   * Stream text on macOS
   * @param text The text to stream
   */
  private streamTextMacOS(text: string): Promise<void> {
    return new Promise((resolve, reject) => {
      // Use clipboard as intermediate and AppleScript to paste
      clipboard.writeText(text);
      
      const script = `osascript -e 'tell application "System Events" to keystroke "v" using command down'`;
      exec(script, (error: ExecException | null) => {
        if (error) {
          reject(error);
        } else {
          resolve();
        }
      });
    });
  }

  /**
   * Stream text on Windows
   * @param text The text to stream
   */
  private streamTextWindows(text: string): Promise<void> {
    return new Promise((resolve, reject) => {
      // Use clipboard and SendKeys via PowerShell
      clipboard.writeText(text);
      
      const script = `
        powershell -command "Add-Type -AssemblyName System.Windows.Forms; [System.Windows.Forms.SendKeys]::SendWait('^v')"
      `;
      
      exec(script, (error: ExecException | null) => {
        if (error) {
          reject(error);
        } else {
          resolve();
        }
      });
    });
  }

  /**
   * Stream text on Linux
   * @param text The text to stream
   */
  private streamTextLinux(text: string): Promise<void> {
    return new Promise((resolve, reject) => {
      // Use clipboard and xdotool for Linux
      clipboard.writeText(text);
      
      const command = 'xdotool key ctrl+v';
      exec(command, (error: ExecException | null) => {
        if (error) {
          // Try an alternative method if xdotool fails
          this.streamTextLinuxAlternative(text)
            .then(resolve)
            .catch(reject);
        } else {
          resolve();
        }
      });
    });
  }

  /**
   * Alternative method for Linux if xdotool is not available
   * @param text The text to stream
   */
  private streamTextLinuxAlternative(text: string): Promise<void> {
    return new Promise((resolve, reject) => {
      // Try using xclip and then simulate keypress
      const command = 'xclip -selection clipboard -i';
      const childProcess = spawn('xclip', ['-selection', 'clipboard', '-i']);
      
      childProcess.stdin.write(text);
      childProcess.stdin.end();
      
      childProcess.on('close', (code) => {
        if (code === 0) {
          exec('xdotool key ctrl+v', (error) => {
            if (error) {
              reject(new Error('Failed to paste text using alternative method'));
            } else {
              resolve();
            }
          });
        } else {
          reject(new Error('Failed to copy text to clipboard'));
        }
      });
    });
  }

  /**
   * Stream text character by character (simulates typing)
   * @param text The text to stream
   * @param delay The delay between characters in milliseconds
   */
  public simulateTyping(text: string, delay: number = 50): Promise<void> {
    return new Promise((resolve) => {
      let index = 0;
      const platform = os.platform();
      
      const typeNextChar = () => {
        if (index < text.length) {
          const char = text.charAt(index);
          
          if (platform === 'darwin') {
            const script = `osascript -e 'tell application "System Events" to keystroke "${char}"'`;
            exec(script);
          } else if (platform === 'win32') {
            const script = `powershell -command "Add-Type -AssemblyName System.Windows.Forms; [System.Windows.Forms.SendKeys]::SendWait('${char}')"`;
            exec(script);
          } else {
            // Linux
            const script = `xdotool type "${char}"`;
            exec(script);
          }
          
          index++;
          setTimeout(typeNextChar, delay);
        } else {
          resolve();
        }
      };
      
      typeNextChar();
    });
  }
}

/**
 * Helper to create a TextStreamUtils instance
 * @param window The main BrowserWindow instance
 * @returns A new TextStreamUtils instance
 */
export function createTextStreamUtils(): TextStreamUtils {
  return new TextStreamUtils();
}