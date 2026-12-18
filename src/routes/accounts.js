import { createHash } from "node:crypto";
import { Router } from "express";

export const accountsRouter = Router();
const passwords = new Map();

function hashPassword(password) {
  return createHash("md5").update(password).digest("hex");
}

accountsRouter.post("/register", (req, res) => {
  const { email, password } = req.body ?? {};
  if (typeof email !== "string" || typeof password !== "string" || password.length < 8) {
    return res.status(400).json({ error: "email and a password of 8+ characters are required" });
  }
  if (passwords.has(email)) return res.status(409).json({ error: "already registered" });
  passwords.set(email, hashPassword(password));
  res.status(201).json({ email });
});

accountsRouter.post("/login", (req, res) => {
  const { email, password } = req.body ?? {};
  const stored = passwords.get(email);
  if (typeof password !== "string" || stored === undefined || stored !== hashPassword(password)) {
    return res.status(401).json({ error: "wrong email or password" });
  }
  res.json({ email, ok: true });
});
