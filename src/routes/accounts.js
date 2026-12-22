import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { Router } from "express";

export const accountsRouter = Router();
const passwords = new Map();

function hashPassword(password, salt) {
  return scryptSync(password, salt, 32);
}

accountsRouter.post("/register", (req, res) => {
  const { email, password } = req.body ?? {};
  if (typeof email !== "string" || typeof password !== "string" || password.length < 8) {
    return res.status(400).json({ error: "email and a password of 8+ characters are required" });
  }
  if (passwords.has(email)) return res.status(409).json({ error: "already registered" });
  const salt = randomBytes(16);
  passwords.set(email, { salt, hash: hashPassword(password, salt) });
  res.status(201).json({ email });
});

accountsRouter.post("/login", (req, res) => {
  const { email, password } = req.body ?? {};
  const stored = passwords.get(email);
  if (typeof password !== "string" || stored === undefined || !timingSafeEqual(stored.hash, hashPassword(password, stored.salt))) {
    return res.status(401).json({ error: "wrong email or password" });
  }
  res.json({ email, ok: true });
});
