import { after } from "node:test";
import { createApp } from "../src/app.js";

/** Starts the app on a free port for one test file and returns its base URL. */
export async function startApp() {
  const server = createApp().listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  after(() => new Promise((resolve) => server.close(resolve)));
  return `http://127.0.0.1:${server.address().port}`;
}
