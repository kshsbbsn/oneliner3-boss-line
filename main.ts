// oneliner3-boss-line — entry for the make.fun bounty
// "One Line to Your Boss You'd Never Send".
//
// The line you typed, stared at, and deleted. It names one exact moment
// instead of a generic complaint: the deck renamed final_v7_REAL, slide 9
// presented as the boss's own idea in the all-hands, and then the
// feedback that the author is "not more proactive". The sting is that
// the evidence of proactivity is the very slide that was taken.
// Gate: one line, 1 to 200 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The specific details that make the moment true. The filename and the
// slide number are constants because the joke collapses without them:
// "my work" is a complaint, "slide 9" is a receipt.
const RENAMED_FILE = "final_v7_REAL";
const STOLEN_SLIDE = 9;
const QUOTED_FEEDBACK = "not more proactive";

function buildLine(): string {
  return (
    `You renamed my deck ${RENAMED_FILE} at 6 p.m. Friday, presented ` +
    `slide ${STOLEN_SLIDE} as your idea in the all-hands, then asked ` +
    `why I'm '${QUOTED_FEEDBACK}' — proactive was slide ${STOLEN_SLIDE}.`
  );
}

const GATE_MAX_CHARS = 200;

function checkLine(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > GATE_MAX_CHARS) {
    throw new Error(`line is ${chars} chars, gate allows 1..200`);
  }
  if (text.includes("\n") || text.trim().length === 0) {
    throw new Error("line must be one non-empty line");
  }
  // The slide must be named twice: once as the theft, once as the punchline.
  const slideMentions = text.split(`slide ${STOLEN_SLIDE}`).length - 1;
  if (slideMentions !== 2) {
    throw new Error(`slide ${STOLEN_SLIDE} named ${slideMentions} times, want 2`);
  }
  if (!text.includes(RENAMED_FILE)) {
    throw new Error("line lost the renamed-file detail");
  }
}

function main(): void {
  const line = buildLine();
  checkLine(line);
  const outPath = "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, line, "utf8");
  console.log(line);
  console.log(`(${[...line].length} chars, gate max ${GATE_MAX_CHARS})`);
}

main();
