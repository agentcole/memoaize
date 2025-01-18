import os from "os";

export const isMac = os.platform() === "darwin";
export const isWindows = os.platform() === "win32";
export const isLinux = os.platform() === "linux";

export const osInfo = os.type() + os.release() + os.platform();
export const osString = isMac
  ? "MacOS"
  : isWindows
  ? "Windows"
  : isLinux
  ? "Linux"
  : "Unkown";
