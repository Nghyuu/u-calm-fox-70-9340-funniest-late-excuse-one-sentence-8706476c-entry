import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late — my calendar scheduled a meeting between me and my front door, and it wouldn't let me leave until we'd agreed on an exit strategy.";

// The gate wants 1–199 characters of UTF-8 text; fail loudly instead of
// ever shipping a line that cannot be judged.
if ([...excuse].length < 1 || [...excuse].length > 199) {
  throw new Error(`excuse is ${[...excuse].length} characters, outside the 1-199 gate`);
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
  // The grader may run with a read-only view of the file; the write itself
  // already succeeded, so a failed permission tweak is not fatal.
}
