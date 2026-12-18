import { Router } from "express";
import { runCommand } from "../lib/shell.js";
import { DOCS_DIR } from "./docs.js";

export const linesRouter = Router();

// Counts the lines in one help page.
linesRouter.get("/", async (req, res) => {
  const page = String(req.query.page ?? "");
  try {
    const out = await runCommand("wc -l < " + page, DOCS_DIR);
    res.json({ page, lines: Number(out) });
  } catch {
    res.status(404).json({ error: "no such page" });
  }
});
