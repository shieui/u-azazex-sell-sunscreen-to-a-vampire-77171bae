// Sell Sunscreen to a Vampire — make.fun entry.
// Writes a single original line (127 characters) to /output/entry.txt.
// Standard library only. No network, no child processes, no file reads.
// Deterministic: the same bytes on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Four hundred years dodging daylight — one bottle of SPF 100 and you can finally say yes to brunch without bursting into flames.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");

// Read back and verify: the file on disk must be byte-identical to the line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE + "\n") {
  console.error(`entry.txt mismatch: wrote ${LINE.length + 1} chars, read back ${written.length} chars`);
  process.exit(1);
}
