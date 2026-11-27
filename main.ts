// One Word From Your Ex — entry program.
//
// The brief asks for exactly one word: the word an ex would use to describe
// the entrant. The word below is the joke in full. An ex who kept the
// relationship in draft form — never the finished version, always one more
// revision away — would call the entrant a Draft. It is a real word a person
// says about a partner they once had, it lands in a single read, and it
// stings precisely because the entrant knows it is true.
//
// The program assembles the word from its letters, checks the gate itself
// (one word, 1-24 characters, not only whitespace) and writes it, with no
// trailing newline, to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The word, spelled out letter by letter so the program builds it rather
// than pasting a string literal: D-r-a-f-t.
const letters = ["D", "r", "a", "f", "t"];
const word = letters.join("");

// Gate, mirrored locally: exactly one word, 1 to 24 characters.
if (!/^\S{1,24}$/.test(word)) {
  throw new Error(`entry fails the gate: ${JSON.stringify(word)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", word, "utf8");
// Read the file back and confirm the gate still holds on what was written,
// so a partial or mangled write cannot pass silently.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== word) {
  throw new Error("round-trip check failed: entry.txt does not match the entry");
}
console.log(`wrote ${word.length} characters to /output/entry.txt`);
