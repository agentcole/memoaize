import { spawn } from "child_process";
import { logger } from "./logger";

export const runShellCommands = async (
  commands: string[],
  usePowerShell: boolean
) => {
  let stdout = "";
  let stderr = "";

  const arrayToShellCommand = (commands:string[]) => {
    return commands.join('\n');
  };

  // Ensure each command with file paths is properly quoted
//   const quoteFilePaths = (command: string) => {
//     // This regex matches file paths with spaces, both quoted and unquoted
//     return command.replace(/(\s)(\/[^\s]+)/g, ' "$2"')
//                   .replace(/"([^"]+)"/g, '\"$1\"')
//                   .replace(/([^\\])\\([^\\])/g, '$1\\\\$2');  // Double escaping for escaped spaces
//   };

//   const quotedCommands = commands.map(quoteFilePaths);
//   const shellCommand = arrayToShellCommand(quotedCommands);
  const shellCommand = arrayToShellCommand(commands);

  const shell = usePowerShell ? "powershell.exe" : "bash";
  const args = usePowerShell ? ["-Command", shellCommand] : ["-c", shellCommand];

  await new Promise((resolve, reject) => {
    const process = spawn(shell, args);

    process.stdout.on("data", (data) => {
      stdout += data.toString();
      console.log(stdout);
    });

    process.stderr.on("data", (data) => {
      stderr += data.toString();
      console.log(stdout, stderr);
    });

    process.stderr.on("error", (data) => {
      stderr += data.toString();
      console.log(stdout, stderr);
    });

    process.on("close", (code) => {
      if (code !== 0) {
        console.log('ERROR', code);
        console.log('ERROR', stderr);
        reject(new Error(`Command failed with exit code ${code}: ${stderr}`));
      } else {
        resolve(null);
      }
    });
  });

  return { stdout, stderr };
};
