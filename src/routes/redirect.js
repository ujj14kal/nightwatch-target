import { Router } from "express";

export const redirectRouter = Router();

// Sends the user back to the page they came from after an action.
redirectRouter.get("/", (req, res) => {
  const next = String(req.query.next ?? "/");
  const isLocalPath = /^\/(?!\/)[^\\\x00-\x1f\x7f]*$/.test(next);
  res.redirect(isLocalPath ? next : "/");
});
