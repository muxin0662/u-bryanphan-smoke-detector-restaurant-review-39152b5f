// SPDX-License-Identifier: MIT
// Smoke Detector Restaurant Review — make.fun bounty
// u-bryanphan-smoke-detector-restaurant-review-39152b5f
//
// The program writes one line (at most 180 characters) to /output/entry.txt:
// a restaurant review of a burnt dinner, written by the kitchen smoke
// detector that watched it happen.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "One star: the chicken arrived pre-cremated, the smoke was the seasoning, and I screamed for nine minutes straight.";

// The gate only accepts 1–180 characters of non-whitespace text on a single
// line, so fail loudly instead of writing an entry that can never be judged.
if (LINE.trim().length === 0 || [...LINE].length > 180 || LINE.includes("\n")) {
  throw new Error("entry line violates the 1–180 character single-line gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

// Round-trip check: read the file back and fail loudly if what landed on
// disk is not byte-for-byte the gated line (truncation / encoding slip).
if (readFileSync(`${outDir}/entry.txt`, "utf8") !== LINE) {
  throw new Error("entry.txt round-trip check failed: written file != LINE");
}
