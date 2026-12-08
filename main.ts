// One sentence that makes a stranger smile.
// Writes the entry text to /output/entry.txt (max 280 chars, one sentence,
// no links, no wallet addresses).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Somewhere today, a stranger is still smiling because of a small kindness you gave and already forgot \u2014 and this sentence is just the universe saying thank you back.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
