import { Router } from "express";

export const redirectRouter = Router();

// Sends the user back to the page they came from after an action.
redirectRouter.get("/", (req, res) => {
  res.redirect(req.query.next === "/dashboard" ? "/dashboard" : "/");
});
