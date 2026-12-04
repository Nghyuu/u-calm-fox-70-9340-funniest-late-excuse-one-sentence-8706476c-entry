// The Funniest Late Excuse: one sentence, written to $MAKEFUN_OUTPUT_DIR/entry.txt
// The joke: the dog buries the car keys, then sits on the hiding spot like a
// sphinx and charges a treat ransom before giving them back.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

const excuse =
  "Sorry I'm late \u2014 my dog buried my car keys in the garden and then sat on the spot like a sphinx, refusing to move until I paid a treat ransom.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

if (excuse.length < 1 || excuse.length > 199) {
  throw new Error(`excuse must be 1-199 characters, got ${excuse.length}`);
}
if (excuse.endsWith("\n")) {
  throw new Error("excuse must not end with a newline");
}

mkdirSync(outDir, { recursive: true });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, excuse, "utf8");

try {
  chmodSync(outFile, 0o644);
} catch {
  // File permissions are best-effort; the entry itself is already written.
}

void here;
