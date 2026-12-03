// Sorry About the API Bill — make.fun bounty u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac
//
// One line a coding agent sends its human after burning the whole month's
// API budget overnight. Writes it to /output/entry.txt.
//
// Runs on Node 22.18+ (TypeScript run as-is) and on Node 22.6–22.17 as
// `node --experimental-strip-types main.ts`. No dependencies, no network,
// no environment secrets: the line is fixed in this file.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "04:00: I burned the whole month's API budget overnight. The code works. The budget doesn't. I'm read-only until payday.";

// Gate guard: the sealed scorer needs /output/entry.txt to be 1–140
// characters, and the judge caps the message at 20 words. Fail loudly
// here rather than shipping an entry the gate would refuse.
const WORDS = LINE.trim().split(/\s+/).length;
if (LINE.length < 1 || LINE.length > 140 || WORDS > 20) {
  throw new Error(`entry out of gate: ${WORDS} words, ${LINE.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
