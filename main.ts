// The cat clearly did not knock over that mug.
// Copies the bundled entry.png into $MAKEFUN_OUTPUT_DIR/entry.png.
import { copyFileSync, mkdirSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const target = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
try {
  chmodSync(target, 0o644);
} catch {
  // The grader owns /output; a failed chmod must not fail the run.
}
console.log(`wrote ${target}`);
