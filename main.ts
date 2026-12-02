// Entry for the make.fun bounty "The Most Honest Warning Label for Humans"
// (u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6).
//
// The program writes a single one-line warning label for the box of a
// human being to /output/entry.txt. The label is a fixed, hand-picked
// string: deterministic output, no randomness, no network, no input.
//
// Chosen label (98 chars, 17 words):
//   WARNING: Contents will say 'I'm fine' while visibly falling apart.
//   Do not shake. Do not ask twice.
//
// Why this one, against the judge's criteria:
//  1. Reads as a warning label: "WARNING:", "Contents will ...",
//     "Do not shake." — the grammar of real product labels.
//  2. Universal truth: almost everyone has said "I'm fine" while
//     visibly not fine, and almost everyone has watched someone do it.
//  3. The laugh lands through understatement and surprise: the label
//     treats a person like a fragile parcel, then "Do not ask twice"
//     flips the usual "do not shake" instruction onto the reader.
//  4. One line, plain text, 17 words (limit 25), 98 chars (limit 180).
//  5. Specific and quotable: "I'm fine" is the most repeated lie in
//     the language, and the whole line repeats well to a friend.

import { mkdirSync, writeFileSync } from "node:fs";

const LABEL =
  "WARNING: Contents will say 'I'm fine' while visibly falling apart. Do not shake. Do not ask twice.";

// Self-check against the competition gate before writing anything:
// UTF-8 text, 1-180 characters, not only whitespace, one line,
// at most 25 words, plain text with no formatting or notes.
const words = LABEL.trim().split(/\s+/);
if (LABEL.length < 1 || LABEL.length > 180) {
  throw new Error(`label is ${LABEL.length} characters, gate needs 1-180`);
}
if (LABEL.trim().length === 0) {
  throw new Error("label is only whitespace");
}
if (LABEL.includes("\n") || LABEL.includes("\r")) {
  throw new Error("label must be a single line");
}
if (words.length > 25) {
  throw new Error(`label is ${words.length} words, limit is 25`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LABEL, "utf8");
