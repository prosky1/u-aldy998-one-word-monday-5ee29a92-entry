import { mkdirSync, writeFileSync } from "node:fs";

const MONDAY_WORD = "Autopsy";
const OUTPUT_DIR = "/output";
const OUTPUT_PATH = "/output/entry.txt";

function assertSingleWord(candidate: string): void {
  if (candidate.length < 1 || candidate.length > 16) {
    throw new Error(`entry length ${candidate.length} outside 1-16`);
  }
  let sawLetter = false;
  for (let i = 0; i < candidate.length; i++) {
    const ch = candidate.charAt(i);
    if (ch === " " || ch === "\t" || ch === "\n" || ch === "\r" || ch === "\f" || ch === "\v") {
      throw new Error(`whitespace at position ${i} breaks the one-word rule`);
    }
    const code = candidate.charCodeAt(i);
    const isUpper = code >= 65 && code <= 90;
    const isLower = code >= 97 && code <= 122;
    if (!isUpper && !isLower) {
      throw new Error(`character "${ch}" at position ${i} is not a letter`);
    }
    sawLetter = true;
  }
  if (!sawLetter) {
    throw new Error("entry carries no letter");
  }
}

function prepareOutputFolder(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
}

function emitEntry(): void {
  assertSingleWord(MONDAY_WORD);
  prepareOutputFolder();
  writeFileSync(OUTPUT_PATH, MONDAY_WORD, "utf8");
}

emitEntry();
