import { test } from "node:test";
import assert from "node:assert/strict";
import { startApp } from "./helpers.js";

const base = await startApp();

test("greets the given name", async () => {
  const res = await fetch(`${base}/api/greet?name=Ada`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { message: "Hello Ada" });
});

test("greets the world by default", async () => {
  const res = await fetch(`${base}/api/greet`);
  assert.deepEqual(await res.json(), { message: "Hello world" });
});

test("health check answers", async () => {
  const res = await fetch(`${base}/health`);
  assert.deepEqual(await res.json(), { ok: true });
});
