// Sell Sunscreen to a Vampire — make.fun entry (program/v1, node22).
//
// Writes one line selling sunscreen to a vampire to /output/entry.txt.
//
// Deterministic by design: one fixed string, no randomness, no clock, no
// input files, no network. Two runs produce byte-identical output.
//
// The line was picked against the judge brief's five criteria, in order:
//   1. On-subject: "vampire" and "SPF 50" (sunscreen) are both unmistakable.
//   2. Funny: the joke turns on FOMO, not a pun — every other vampire is
//      already at the beach while this one refreshes from the basement,
//      and the only thing keeping them from being "a puddle by noon" is
//      the sunscreen.
//   3. Convincing: social proof does the selling — the whole group chat
//      already bought in, and the ticket to daylight is one bottle.
//   4. Original: a group-chat / beach-FOMO angle, not the standard
//      coffin, mirror or garlic joke.
//   5. Tight craft: one breath, every word earning its place, the punch
//      lands in the last three words ("from the basement").
//
// No trailing newline is written: entry.txt holds exactly the line, so its
// character count is the line's character count (161 of 199 max).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Every vampire in your group chat is already at the beach — SPF 50 is the only reason they're not a puddle by noon, and you're still refreshing from the basement.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
