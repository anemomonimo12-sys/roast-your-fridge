// One Line, One Laugh: Roast Your Fridge
// Writes a single-line fridge roast to /output/entry.txt.
//
// The joke: the fridge's interior light died years ago — a small, specific,
// recognisable failure — so the midnight snack, normally the fridge's one
// friendly moment, becomes a "trust exercise" with the mystery growth at
// the back. The twist lands in the last few words: the thing that is
// supposed to preserve food is quietly growing something of its own.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "My fridge's light died years ago, so every midnight snack is now a trust exercise with whatever is growing in the back.";

// Checks the sealed gate from RULES.txt: UTF-8 text of 1 to 200
// characters, not only white space, on a single line.
function validate_entry(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry is ${text.length} characters, outside the 1-200 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  // UTF-8 round-trip: encoding then decoding must reproduce the text.
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("entry is not valid UTF-8 text");
  }
}

validate_entry(ENTRY);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");
