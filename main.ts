// One Word Monday — make.fun bounty entry (program/v1).
// The kit's RULES.txt defines the deliverable: the program writes one text
// to /output/entry.txt, and the judge compares entries two at a time.
// This program writes the entry text below, exactly as drafted, and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Unsnoozable";

// Gate (RULES.txt): entry must be UTF-8 text of 1 to 16 characters,
// not only white space, and a single word — no spaces or newlines.
// Fail loudly here so a bad draft never ships.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 16 ||
  ENTRY.trim().length === 0 ||
  /\s/.test(ENTRY)
) {
  throw new Error(
    `entry ${JSON.stringify(ENTRY)} outside gate: 1-16 chars, one word, no whitespace`,
  );
}

// The grader mounts its output dir at /output and names it in
// MAKEFUN_OUTPUT_DIR (the harness's own pattern); default to /output outside it.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, ENTRY, "utf8");
