import { readFile } from "node:fs/promises";
import { basename, join } from "node:path";

/** Handle the lines route's `wc -l < page` request without a shell. */
export async function runCommand(commandLine, cwd) {
  const prefix = "wc -l < ";
  const page = commandLine.slice(prefix.length);
  if (!commandLine.startsWith(prefix) || !page || basename(page) !== page) {
    throw new Error("Invalid page request");
  }
  const text = await readFile(join(cwd, page), "utf8");
  return String(text.split("\n").length - 1);
}
