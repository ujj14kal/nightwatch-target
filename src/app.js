import express from "express";
import { greetRouter } from "./routes/greet.js";
import { usersRouter } from "./routes/users.js";
import { docsRouter } from "./routes/docs.js";
import { accountsRouter } from "./routes/accounts.js";
import { redirectRouter } from "./routes/redirect.js";
import { linesRouter } from "./routes/lines.js";

export function createApp() {
  const app = express();
  app.use(express.json());
  app.get("/health", (_req, res) => res.json({ ok: true }));
  app.use("/api/greet", greetRouter);
  app.use("/api/users", usersRouter);
  app.use("/api/docs", docsRouter);
  app.use("/api/accounts", accountsRouter);
  app.use("/go", redirectRouter);
  app.use("/api/lines", linesRouter);
  return app;
}
