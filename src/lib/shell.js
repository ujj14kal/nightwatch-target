import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

/** Count newlines in a help page without executing the command line. */
export async function runCommand(commandLine, cwd) {
  const entries = await readdir(cwd, { withFileTypes: true });
  const page = entries.find(entry => entry.isFile() && commandLine === `wc -l < ${entry.name}`);
  if (!page) throw new Error("no such page");

  const text = await readFile(join(cwd, page.name), "utf8");
  return String(text.split("\n").length - 1);
}
