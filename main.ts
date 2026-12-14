// The Funniest One-Line Note You'd Stick on a Bathroom Mirror
// A single line, written to /output/entry.txt for the judge.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "You look great. The toothpaste on your chin is just proof you showed up today.";

if (line.length < 1 || line.length > 160) {
  console.error(`entry line is ${line.length} characters, outside 1..160`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line + '\n');
console.log(line);
