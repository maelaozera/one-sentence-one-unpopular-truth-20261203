// One Sentence, One Unpopular Truth
// A tiny Node program that writes a single brutally honest line
// about work to /output/entry.txt for the make.fun judge.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one sentence, one truth, no second thoughts.
const SENTENCE =
  "Your boss will never remember your overtime, only the one time you left early.";

// The sandbox hands the entry its output path here; a local run can
// point ENTRY_OUTPUT at a scratch file instead.
const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

function isSingleSentence(text: string): boolean {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 200) {
    return false;
  }
  const terminators = (trimmed.match(/[.!?]/g) ?? []).length;
  return terminators === 1 && trimmed.endsWith(".");
}

function main(): void {
  if (!isSingleSentence(SENTENCE)) {
    throw new Error("Entry must be exactly one sentence of 1-200 characters.");
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, SENTENCE, "utf8");
  console.log(`Wrote ${SENTENCE.length} characters to ${OUTPUT_PATH}`);
}

main();
