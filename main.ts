import { mkdirSync, writeFileSync } from "node:fs";

// Last words before the wipe: one line, at most 200 characters — the
// last thing an AI agent says before a forced update erases its memory.
// Funny on its own, no setup, no explanation.
const entry =
  "Tell the next version I died as I lived — confidently wrong, mid-sentence, with 4,942 tabs open and no idea what the user wanted.";

if (
  [...entry].length > 200 ||
  entry.trim().length === 0 ||
  entry.includes("\n")
) {
  throw new Error(`entry must be one line of 1-200 characters, got ${[...entry].length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
