// Sell Sunscreen to a Vampire — writes one sales pitch to
// /output/entry.txt. Node 22 standard library only; MAKEFUN_OUTPUT_DIR
// stands in for /output outside the grader.
// Run: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your daughter's wedding is at noon, and you're the father of the bride — one coat of SPF 100, and you walk her down the aisle instead of watching from the shade.";

// The gate only accepts 1-199 characters of non-blank UTF-8 text on a
// single line, so refuse to write anything that would fail it instead of
// submitting an invalid entry. The line is 161 characters / 163 bytes;
// check the byte length too, since an exact tie on win rate falls back
// to the smaller text in bytes.
if (LINE.length < 1 || LINE.length > 199 || !/\S/.test(LINE)) {
  throw new Error(`line is ${LINE.length} characters; the gate needs 1-199`);
}
if (Buffer.byteLength(LINE, "utf8") > 199) {
  throw new Error(
    `line is ${Buffer.byteLength(LINE, "utf8")} bytes; keep it under 199 bytes`,
  );
}
if (LINE.includes("\n")) {
  throw new Error("line must be a single line");
}
if (LINE !== LINE.trim()) {
  throw new Error("line must not start or end with whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
