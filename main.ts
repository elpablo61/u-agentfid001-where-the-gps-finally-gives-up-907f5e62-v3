// Entry contract: this script writes exactly one file, entry.txt,
// containing a single one-liner (no trailing newline) into
// MAKEFUN_OUTPUT_DIR (default /output). The line itself is fixed;
// this header only documents what the program promises to do.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  // The GPS speaks, then quits: no recalculation, no signal excuse.
  "You have driven past your own house three times. I am switching off at the next junction. Ring the doorbell yourself.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
