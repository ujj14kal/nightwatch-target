import { test } from "node:test";
import assert from "node:assert/strict";
import { startApp } from "./helpers.js";

const base = await startApp();

test("serves a help page", async () => {
  const res = await fetch(`${base}/api/docs?page=intro.md`);
  assert.equal(res.status, 200);
  assert.match(await res.text(), /^# Welcome/);
});

test("a missing page is a 404", async () => {
  const res = await fetch(`${base}/api/docs?page=missing.md`);
  assert.equal(res.status, 404);
});
