import { test } from "node:test";
import assert from "node:assert/strict";
import { startApp } from "./helpers.js";

const base = await startApp();

const post = (path, body) =>
  fetch(`${base}/api/accounts${path}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });

test("a registered user can log in with the right password only", async () => {
  assert.equal((await post("/register", { email: "ada@example.com", password: "correct horse" })).status, 201);
  assert.equal((await post("/login", { email: "ada@example.com", password: "correct horse" })).status, 200);
  assert.equal((await post("/login", { email: "ada@example.com", password: "wrong horse!" })).status, 401);
});

test("registering twice is refused", async () => {
  await post("/register", { email: "grace@example.com", password: "longenough" });
  assert.equal((await post("/register", { email: "grace@example.com", password: "longenough" })).status, 409);
});

test("a short password is refused", async () => {
  assert.equal((await post("/register", { email: "linus@example.com", password: "short" })).status, 400);
});

test("an unknown user cannot log in", async () => {
  assert.equal((await post("/login", { email: "nobody@example.com", password: "whatever1" })).status, 401);
});
