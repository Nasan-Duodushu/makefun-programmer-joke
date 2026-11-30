// The One-Liner Room: Funniest Programmer Joke, one line, <=140 chars.
// The joke is a Friday push to main with the weekend filing a complaint.
// The turn: the weekend, not the code, files the complaint.
import * as fs from "node:fs";
import * as path from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const MAX_CHARS = 140;
const ENTRY =
  "I pushed to main on a Friday; the weekend has filed a formal complaint.";

function validate(entry: string): void {
  if (entry.length < 1 || entry.length > MAX_CHARS) {
    throw new Error(`entry is ${entry.length} chars, gate needs 1-${MAX_CHARS}`);
  }
  if (entry.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  validate(ENTRY);
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUTPUT_DIR, "entry.txt"), ENTRY, "utf8");
  console.log(`entry written (${ENTRY.length} chars)`);
}

main();
