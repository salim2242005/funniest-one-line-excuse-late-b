// Funniest One-Line Excuse for Being Late
// Writes a single-line excuse (1-200 characters) to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Traffic was fine — the real problem was my bed, which staged a full intervention and convinced my alarm to join the protest.";

function main(): void {
  // Gate: exactly one line, 1-200 characters, not only whitespace.
  if (EXCUSE.length < 1 || EXCUSE.length > 200) {
    throw new Error(`Excuse must be 1-200 characters, got ${EXCUSE.length}`);
  }
  if (EXCUSE.trim().length === 0) {
    throw new Error("Excuse must not be only whitespace");
  }
  if (EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
    throw new Error("Excuse must be a single line");
  }

  // Extra gate: count Unicode code points, not UTF-16 units, so the
  // em dash and any other multi-byte character are counted fairly.
  const codePoints = [...EXCUSE].length;
  if (codePoints < 1 || codePoints > 200) {
    throw new Error(`Excuse must be 1-200 characters, got ${codePoints}`);
  }
  // Extra gate: no trailing or leading whitespace that would pad the line.
  if (EXCUSE !== EXCUSE.trim()) {
    throw new Error("Excuse must not have leading or trailing whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, EXCUSE, "utf8");

  // Verify what was actually written: read it back and re-check the gate.
  const written = readFileSync(outPath, "utf8");
  if (written !== EXCUSE) {
    throw new Error("Written entry does not match the excuse");
  }
  if ([...written].length > 200 || written.trim().length === 0) {
    throw new Error("Written entry failed the 1-200 character gate");
  }
}

main();
