import { test } from "node:test";
import assert from "node:assert/strict";
import { startApp } from "./helpers.js";

const base = await startApp();

test("lists the users on a team in id order", async () => {
  const res = await fetch(`${base}/api/users?team=compilers`);
  assert.equal(res.status, 200);
  const { users } = await res.json();
  assert.deepEqual(
    users.map((u) => u.name),
    ["Ada", "Grace"],
  );
});

test("an unknown team has no users", async () => {
  const res = await fetch(`${base}/api/users?team=databases`);
  assert.deepEqual(await res.json(), { users: [] });
});
