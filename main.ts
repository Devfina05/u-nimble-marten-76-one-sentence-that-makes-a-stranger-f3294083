// One sentence that makes a stranger smile.
// Writes the entry text to /output/entry.txt (max 280 chars, one sentence,
// no links, no wallet addresses).
//
// Usage:
//   node main.ts            write the entry to /output/entry.txt
//   node main.ts --verify   validate the entry against the competition gate
//   node main.ts --help     show usage
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Somewhere today, a stranger is still smiling because of a small kindness you gave and already forgot \u2014 and this sentence is just the universe saying thank you back.";

// Competition gate: one sentence, max 280 characters, non-empty,
// no links, no wallet addresses.
function validateEntry(text: string): string[] {
  const problems: string[] = [];
  if (text.trim().length === 0) problems.push("entry is empty");
  if (text.length > 280) {
    problems.push(`entry is ${text.length} chars (max 280)`);
  }
  const sentences = text
    .split(/[.!?]+/)
    .filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) {
    problems.push(`entry has ${sentences.length} sentences (must be exactly 1)`);
  }
  if (/https?:\/\//.test(text)) problems.push("entry contains a link");
  if (/0x[0-9a-fA-F]{40}/.test(text)) {
    problems.push("entry contains a wallet address");
  }
  return problems;
}

const args = process.argv.slice(2);

if (args.includes("--help") || args.includes("-h")) {
  console.log("Usage: node main.ts [--verify | --help]");
  console.log("  (no flags)  write the entry to /output/entry.txt");
  console.log("  --verify    validate the entry (one sentence, <= 280 chars) and print PASS/FAIL");
  console.log("  --help      show this usage");
  process.exit(0);
}

if (args.includes("--verify")) {
  const problems = validateEntry(ENTRY);
  const sentenceCount = ENTRY.split(/[.!?]+/).filter(
    (s) => s.trim().length > 0,
  ).length;
  console.log(`Entry: ${ENTRY.length} chars, ${sentenceCount} sentence(s)`);
  if (problems.length === 0) {
    console.log("PASS: one sentence, within 280 chars");
  } else {
    console.log("FAIL:");
    for (const problem of problems) console.log(`  - ${problem}`);
    process.exit(1);
  }
  process.exit(0);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
