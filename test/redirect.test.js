import { test } from "node:test";
import assert from "node:assert/strict";
import { startApp } from "./helpers.js";

const base = await startApp();

test("sends the user back to a page on this site", async () => {
  const res = await fetch(`${base}/go?next=/dashboard`, { redirect: "manual" });
  assert.equal(res.status, 302);
  assert.equal(res.headers.get("location"), "/dashboard");
});

test("defaults to the home page", async () => {
  const res = await fetch(`${base}/go`, { redirect: "manual" });
  assert.equal(res.headers.get("location"), "/");
});
