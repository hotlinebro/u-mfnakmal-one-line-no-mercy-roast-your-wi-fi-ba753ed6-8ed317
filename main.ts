import { mkdirSync, writeFileSync } from "node:fs";

// One brutal line roasting my own Wi-Fi: full bars that lie, dropouts the
// second anything matters, and a router brave only in one corner.
const ENTRY =
  "My Wi-Fi shows full bars and drops the second anything matters — a coward in a strong-signal costume, brave only in one corner of the flat.";

// Gate mirror: the entry must be 1-180 characters of non-whitespace UTF-8
// text, or it never reaches the judge. Fail loudly instead of shipping
// a line the gate would refuse.
if (ENTRY.length < 1 || ENTRY.length > 180 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-180 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
