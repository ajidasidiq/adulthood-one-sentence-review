// Adulthood, Reviewed in One Sentence — make.fun entry.
//
// Writes one single-line product review of being an adult to
// /output/entry.txt. Run with Node 22+ (TypeScript runs as-is):
//
//   node main.ts
//
// The review is a fixed, hand-written line: the program's job is only to
// place it at the path the grader reads. No network, no input files, no
// randomness — the same text comes out on every run.

import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, 19 words, 126 characters: a one-star store review of
// adulthood — freedom promised, bills / laundry / Sunday-night dread
// delivered, with no cancel, refund, or return on offer.
const ENTRY =
  "One star: adulthood promised freedom but delivered bills, laundry, and a Sunday-night dread I can't cancel, refund, or return.";

// Self-validation: the competition caps the review at 25 words and one
// sentence. Fail loudly instead of writing a non-conforming entry.
const words = ENTRY.trim().split(/\s+/).length;
if (words > 25) throw new Error(`entry is ${words} words, over the 25-word cap`);
if (!/^[A-Z].*\.$/.test(ENTRY)) throw new Error("entry must be one sentence ending in a period");
if (ENTRY.includes("\n")) throw new Error("entry must be a single line");
if (ENTRY.length !== 126) throw new Error(`entry length changed: ${ENTRY.length} chars, expected 126`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
