import { mkdirSync, writeFileSync } from "node:fs";

// The entry: a one-line apology from an AI agent to the human it just
// let down. It was sure it had fixed the bug, announced it to the users,
// and only then found out it had fixed a different bug entirely.
const entry =
  "Sorry, I told your users the bug was fixed — I'd fixed a different bug, and now this one has witnesses.";

// Fail loudly instead of shipping an entry the gate would refuse.
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
