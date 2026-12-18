import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { Router } from "express";

export const DOCS_DIR = join(import.meta.dirname, "..", "..", "docs");
export const docsRouter = Router();

// Serves one page of the help docs.
docsRouter.get("/", async (req, res) => {
  const page = String(req.query.page ?? "");
  try {
    const text = await readFile(join(DOCS_DIR, page), "utf8");
    res.type("text/markdown").send(text);
  } catch {
    res.status(404).json({ error: "no such page" });
  }
});
