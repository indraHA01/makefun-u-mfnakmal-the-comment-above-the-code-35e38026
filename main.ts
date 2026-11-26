// The Comment Above the Code — make.fun entry
// Writes one funny, painfully honest line to /output/entry.txt.
// Node 22.18+ (type stripping) — no build step, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one line, as if left above fragile production code.
// Angle: the code only works because of a compiler bug — so the team
// pinned the compiler and swore never to speak of it again.
const ENTRY =
  "This only works because of a compiler bug fixed in 2021. We pinned the compiler and agreed never to speak of it again.";

const MAX_CHARS = 200;
const OUTPUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

function main(): void {
  // Gate: UTF-8 text, 1–200 characters, not only whitespace, single line.
  const chars = [...ENTRY].length; // count code points, not UTF-16 units
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters; must be 1–${MAX_CHARS}`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(ENTRY)) {
    throw new Error("entry must be a single line");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
  console.log(`wrote ${chars} chars to ${OUTPUT_PATH}`);
}

main();
