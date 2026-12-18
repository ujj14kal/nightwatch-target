import { test } from "node:test";
import assert from "node:assert/strict";
import { startApp } from "./helpers.js";

const base = await startApp();

test("counts the lines in a help page", async () => {
  const res = await fetch(`${base}/api/lines?page=intro.md`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { page: "intro.md", lines: 4 });
});

test("a missing page is a 404", async () => {
  const res = await fetch(`${base}/api/lines?page=missing.md`);
  assert.equal(res.status, 404);
});
