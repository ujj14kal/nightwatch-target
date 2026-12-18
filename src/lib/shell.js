import { exec } from "node:child_process";

/** Runs one command line and resolves with its trimmed stdout. */
export function runCommand(commandLine, cwd) {
  return new Promise((resolve, reject) => {
    exec(commandLine, { cwd }, (err, stdout) => (err ? reject(err) : resolve(stdout.trim())));
  });
}
