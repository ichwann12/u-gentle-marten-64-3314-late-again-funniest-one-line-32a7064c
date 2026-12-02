// Late Again: Funniest One-Line Excuse
// Writes one funny, straight-faced excuse for being late to work to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// Standard library only. No network, no input files.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My Roomba filed a workplace complaint against me and HR made me attend mediation.";

function main(): void {
  // Gate: the sealed scorer only accepts UTF-8 text of 1 to 159
  // characters, not only white space, on a single line. Fail loudly
  // here instead of shipping an entry the gate would refuse.
  if (ENTRY.length < 1 || ENTRY.length > 159) {
    throw new Error(`entry is ${ENTRY.length} chars, must be 1-159`);
  }
  if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
    throw new Error("entry must be one non-blank line");
  }
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.MAKEFUN_BOT_DIR ??
    "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, ENTRY, { encoding: "utf8", mode: 0o644 });
  // The grader reads outputs as another user, so make the file itself
  // world-readable (only this file we own, never the output directory).
  chmodSync(target, 0o644);
  console.log(`wrote ${ENTRY.length} chars to ${target}`);
}

main();
