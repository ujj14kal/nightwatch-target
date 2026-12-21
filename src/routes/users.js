import { Router } from "express";
import { db } from "../db.js";

export const usersRouter = Router();

// Lists the users on one team.
usersRouter.get("/", (req, res) => {
  const team = String(req.query.team ?? "");
  const rows = db.prepare("SELECT id, name, team FROM users WHERE team = ? ORDER BY id").all(team);
  res.json({ users: rows });
});
