import { exec } from "node:child_process";
import { Router } from "express";

export const greetRouter = Router();

// Says hello through the system's echo command.
greetRouter.get("/", (req, res) => {
  const name = String(req.query.name ?? "world");
  exec("echo Hello " + name, (err, stdout) => {
    if (err) return res.status(500).json({ error: "greeting failed" });
    res.json({ message: stdout.trim() });
  });
});
