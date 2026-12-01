import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line, verbatim. A brutally honest changelog entry for the
// 3 a.m. wake-up that was never fixed. 116 characters, under the 160 cap.
const LINE =
  "v2.4.1 \u2014 Fixed: waking up at 3 a.m. to worry about tomorrow. Known issue: the worry now starts at 2:47 a.m. instead.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// The competition gate caps the line at 160 characters. Fail loudly
// instead of submitting a line the gate would refuse.
if ([...LINE].length > 160) {
  throw new Error(`line is ${[...LINE].length} characters, over the 160 cap`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// Read-back validation: the file on disk must be byte-identical to the line.
const back = readFileSync(join(outDir, "entry.txt"), "utf8");
if (back !== LINE) {
  throw new Error("entry.txt does not match the line byte for byte");
}
