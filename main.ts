// Funniest Late Excuse — entry 3.
// Writes one single sentence to entry.txt inside the output directory
// the grader hands us through MAKEFUN_OUTPUT_DIR.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late — a goose stole my laptop, claimed it as her nest, and now I'm joining from a pond while she negotiates visitation rights.";

// The gate only accepts 1–199 characters, so refuse to write anything
// outside that range rather than shipping a doomed entry.
if (excuse.length < 1 || excuse.length > 199) {
  throw new Error(`excuse is ${excuse.length} characters, outside the 1–199 range`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, excuse, "utf8");

try {
  chmodSync(target, 0o644);
} catch {
  // File permissions are best effort; the written text is what counts.
}
