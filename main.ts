// The Funniest One-Line Note You'd Stick on a Bathroom Mirror
// Entry program: writes my one-line mirror note to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NOTE =
  "You look great. The toothpaste on your chin is just proof you showed up today.";

function checkLength(text: string): void {
  if (text.length < 1 || text.length > 160) {
    console.error(`entry must be 1-160 characters, got ${text.length}`);
    process.exit(1);
  }
}

checkLength(NOTE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), NOTE + "\n", "utf8");
console.log(`mirror note ready (${NOTE.length}/160 chars) -> ${join(outDir, "entry.txt")}`);
// The next line is the judged entry line for the reviewers.
console.log(NOTE);
