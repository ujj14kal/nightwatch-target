import { DatabaseSync } from "node:sqlite";

export const db = new DatabaseSync(":memory:");
db.exec("CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT NOT NULL, team TEXT NOT NULL)");
const insert = db.prepare("INSERT INTO users (name, team) VALUES (?, ?)");
for (const [name, team] of [
  ["Ada", "compilers"],
  ["Grace", "compilers"],
  ["Linus", "kernels"],
]) {
  insert.run(name, team);
}
