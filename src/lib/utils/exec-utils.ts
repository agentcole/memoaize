import * as fs from "fs";
import * as path from "path";

import { exec } from "child_process";
import { promisify } from "util";

export const execAsync = promisify(exec);

export interface Command {
  name: string;
  path: string;
}
export const getBashCommands = async (): Promise<Command[]> => {
  try {
    const { stdout, stderr } = await execAsync(
      'bash -c "compgen -c | sort | uniq | less"'
    );
    if (stderr) {
      console.error(`Error executing "compgen -c": ${stderr}`);
      return [];
    }
    return parseCompgenOutput(stdout);
  } catch (error) {
    console.error(`Failed to execute "compgen -c": ${error.message}`);
    return [];
  }
};
const parseCompgenOutput = (output: string): Command[] => {
  return output
    .split("\n")
    .map((line) => ({
      name: line.trim(),
      path: line.trim(), // Note: `compgen` only lists command names, not their paths
    }))
    .filter((command) => command.name);
};
export const findApplicationsAndCommands = async (): Promise<Command[]> => {
  const platform = process.platform;
  const commands: Command[] = [];

  const executeCommand = async (command: string): Promise<string> => {
    try {
      const { stdout, stderr } = await execAsync(command);
      if (stderr) {
        console.error(`Error executing command "${command}": ${stderr}`);
        return "";
      }
      return stdout;
    } catch (error) {
      console.error(`Failed to execute command "${command}": ${error.message}`);
      return "";
    }
  };

  if (platform === "win32") {
    // 1. Environment Variables (PATH)
    const pathDirs = process.env.PATH?.split(";") || [];
    for (const dir of pathDirs) {
      commands.push(...(await findExecutablesInDirectory(dir)));
    }

    // 2. Registry
    const registryApps = await executeCommand(
      'powershell "Get-ItemProperty -Path HKLM:\\Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\* | Select-Object DisplayName"'
    );
    commands.push(...parseWindowsOutput(registryApps));

    // 3. Directory Searches
    commands.push(...(await findExecutablesInDirectory("C:\\Program Files")));
    commands.push(
      ...(await findExecutablesInDirectory("C:\\Program Files (x86)"))
    );

    // 4. System Commands
    const systemCommands = await executeCommand(
      "powershell \"Get-Command | Where-Object { $_.CommandType -eq 'Application' } | Select-Object Name, Source\""
    );
    commands.push(...parseWindowsOutput(systemCommands));
  } else if (platform === "darwin" || platform === "linux") {
    // 1. Environment Variables (PATH)
    const pathDirs = process.env.PATH?.split(":") || [];
    for (const dir of pathDirs) {
      commands.push(...(await findExecutablesInDirectory(dir)));
    }

    // 2. Directory Searches
    commands.push(...(await findExecutablesInDirectory("/Applications")));
    commands.push(...(await findExecutablesInDirectory("/usr/local/bin")));
    commands.push(...(await findExecutablesInDirectory("/usr/bin")));

    // 3. System Profiles (macOS)
    if (platform === "darwin") {
      const systemProfilerApps = await executeCommand(
        "system_profiler SPApplicationsDataType"
      );
      commands.push(...parseMacOutput(systemProfilerApps, "/Applications"));

      // 4. Spotlight
      const spotlightApps = await executeCommand(
        "mdfind \"kMDItemContentType == 'com.apple.application-bundle'\""
      );
      commands.push(...parseMacOutput(spotlightApps, "/Applications"));
    }

    // 5. GNU Find for Executables in PATH
    for (const dir of pathDirs) {
      const executables = await executeCommand(
        `find ${dir} -type f -executable`
      );
      commands.push(...parseFindOutput(executables));
    }
  }

  return commands;
};

export const findExecutablesInDirectory = async (
  directory: string
): Promise<Command[]> => {
  try {
    if (!fs.existsSync(directory)) {
      return [];
    }

    const files = await fs.promises.readdir(directory);
    return files
      .filter((file) => {
        const filePath = path.join(directory, file);
        try {
          return (
            fs.statSync(filePath).isFile() &&
            fs.accessSync(filePath, fs.constants.X_OK)
          );
        } catch (error) {
          if (error.code === "EACCES") {
            console.warn(`Permission denied: ${filePath}`);
          }
          return false;
        }
      })
      .map((file) => ({
        name: file,
        path: path.join(directory, file),
      }));
  } catch (error) {
    if (error.code === "EACCES") {
      console.warn(`Permission denied: ${directory}`);
    }
    return [];
  }
};

export const parseWindowsOutput = (output: string): Command[] => {
  return output
    .split("\n")
    .map((line) => ({
      name: line.trim(),
      path: line.trim(),
    }))
    .filter((command) => command.name);
};

export const parseMacOutput = (output: string, basePath: string): Command[] => {
  return output
    .split("\n")
    .map((line) => ({
      name: line.trim(),
      path: `${basePath}/${line.trim()}`,
    }))
    .filter((command) => command.name);
};

export const parseFindOutput = (output: string): Command[] => {
  return output
    .split("\n")
    .map((line) => ({
      name: path.basename(line.trim()),
      path: line.trim(),
    }))
    .filter((command) => command.name);
};
