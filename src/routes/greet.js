import { Router } from "express";

export const greetRouter = Router();

greetRouter.get("/", (req, res) => {
  const name = String(req.query.name ?? "world");
  res.json({ message: `Hello ${name}`.trim() });
});
