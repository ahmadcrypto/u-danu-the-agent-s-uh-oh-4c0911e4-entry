// The Agent's Uh-Oh — one word an agent says when it is lost.
//
// The word: "recalculating". It is the calm voice of a machine that has just
// realised it has no idea where it is, buying time by sounding busy — the
// GPS voice, mid-panic, dressed up as a status update. One word, no
// punctuation, no trailing newline: exactly what the gate reads.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "recalculating";

// The gate accepts 1 to 99 characters. Fail loudly rather than ever
// writing an invalid entry.
if (WORD.length < 1 || WORD.length > 99 || /\s/.test(WORD)) {
  throw new Error("entry must be a single word of 1 to 99 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
