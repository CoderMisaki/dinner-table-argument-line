// The Dinner Table Argument Line — entry writer.
//
// The program does exactly one job: it writes a single sentence to
// /output/entry.txt. The sentence states an unpopular food opinion that
// is meant to be read aloud at a dinner table and start an argument.
//
// Why this line: salting before tasting is a habit almost every table
// has witnessed, so everyone present has a stake in it — the cook, the
// salter, and the rest of the table watching it happen. The joke turns
// on the ballot-box image: a quiet, everyday gesture reframed as a
// formal vote against the person who cooked the meal.
//
// The gate allows 1 to 180 characters and a single line, so the file is
// written with no trailing newline: the bytes on disk are exactly the
// sentence, nothing more.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry line. One sentence, one line, well under the 180-char cap.
const LINE =
  "Salting your food before tasting it is a vote of no confidence in the cook, cast with a shaker instead of a ballot.";

// Guard the gate before writing anything: the scorer accepts UTF-8
// text of 1 to 180 characters, not only whitespace, on a single line.
// Failing loudly here beats shipping an entry the judge never sees.
function checkedLine(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 180) {
    throw new Error(`Entry is ${trimmed.length} chars; gate needs 1-180.`);
  }
  if (trimmed.includes("\n") || trimmed.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
  return trimmed;
}

// Write the validated line with no trailing newline, so the bytes on
// disk are exactly the sentence and nothing else.
function writeEntry(line: string, outPath: string): void {
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, checkedLine(line), "utf8");
}

const OUT_PATH = "/output/entry.txt";

writeEntry(LINE, OUT_PATH);
console.log(`Wrote ${LINE.length} characters to ${OUT_PATH}`);
