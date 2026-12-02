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

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
