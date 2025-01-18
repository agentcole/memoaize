import { app, safeStorage } from "electron";
import * as fs from "fs";
import * as path from "path";

class SafeElectronStore {
  private static instance: SafeElectronStore | null = null;
  private data: Record<string, any>;
  private filePath: string;

  private constructor(fileName = "store.json") {
    const userDataPath = app.getPath('userData');
    this.filePath = path.join(userDataPath, fileName);

    if (safeStorage.isEncryptionAvailable()) {
      try {
        const encryptedData = fs.readFileSync(this.filePath);
        const decryptedData = safeStorage.decryptString(encryptedData);
        this.data = JSON.parse(decryptedData);
      } catch (error) {
        this.data = {};
      }
    } else {
      try {
        this.data = JSON.parse(fs.readFileSync(this.filePath, "utf-8"));
      } catch (error) {
        this.data = {};
      }
    }
  }

  // Method to get the singleton instance
  public static getInstance(fileName = "store.json"): SafeElectronStore {
    if (SafeElectronStore.instance === null) {
      SafeElectronStore.instance = new SafeElectronStore(fileName);
    }
    return SafeElectronStore.instance;
  }

  // Get a value from the store
  public get(key: string): any {
    return this.data[key];
  }

  // Set a value in the store
  public set(key: string, value: any): void {
    this.data[key] = value;
    this.save();
  }

  // Delete a value from the store
  public delete(key: string): void {
    delete this.data[key];
    this.save();
  }

  // Save the current state to disk with safe storage
  private save(): void {
    try {
      const tempFilePath = `${this.filePath}.tmp`;
      const dataString = JSON.stringify(this.data);

      if (safeStorage.isEncryptionAvailable()) {
        const encryptedData = safeStorage.encryptString(dataString);
        fs.writeFileSync(tempFilePath, encryptedData);
      } else {
        fs.writeFileSync(tempFilePath, dataString);
      }

      fs.renameSync(tempFilePath, this.filePath);
    } catch (error) {
      console.error("Error saving store data:", error);
    }
  }
}

export default SafeElectronStore;
