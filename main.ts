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
  "04:00 update: I burned the whole month's API budget overnight. The code works. The budget doesn't. Read-only until payday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
