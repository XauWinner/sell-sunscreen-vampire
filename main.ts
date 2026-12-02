// Sell Sunscreen to a Vampire — make.fun entry (program/v1, node22).
// Writes one fixed line selling sunscreen to a vampire to /output/entry.txt.
// Deterministic: one string literal, no randomness, clock, network or input.
import { mkdirSync, writeFileSync, readFileSync, renameSync, existsSync } from "node:fs";

const LINE =
  "Every vampire in your group chat is already at the beach — SPF 50 is the only reason they're not a puddle by noon, and you're still refreshing from the basement.";

if (!existsSync("/output")) mkdirSync("/output", { recursive: true });

// Atomic write: temp file + rename, then read back and verify.
writeFileSync("/output/entry.txt.tmp", LINE, "utf8");
renameSync("/output/entry.txt.tmp", "/output/entry.txt");
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE || back.length < 1 || back.length > 199) {
  console.error("output verification failed");
  process.exit(1);
}
