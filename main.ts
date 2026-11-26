// One-Line Office Joke Laugh-Off
// A small Node 22 program (standard library only). It writes one line —
// the funniest one-line office joke — to /output/entry.txt, or to
// $MAKEFUN_OUTPUT_DIR/entry.txt when that variable is set.
//
// The gate accepts UTF-8 text of 1 to 200 characters that is a single
// line and not only whitespace, so the joke is checked against all of
// those rules before anything is written.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: HR's "bring your whole self to work" taken literally, with
// the reply-all button as the punchline — an office detail everyone who
// has ever worked in one recognises instantly, escalating from bed to cat
// to a very specific workplace dread.
const JOKE =
  "HR said to bring my whole self to work, so I brought my bed, my cat, and my crippling fear of the reply-all button.";

// The competition's character cap for the entry.
const LIMIT = 200;

function die(reason) {
  console.error(`error: ${reason}`);
  process.exit(1);
}

function validate(text) {
  // One line means no line breaks hiding inside the string.
  if (text.includes("\n") || text.includes("\r")) {
    die("entry must be a single line");
  }
  // Count code points (not UTF-16 units) so the count matches the gate.
  const size = [...text].length;
  if (size < 1) {
    die("entry is empty");
  }
  if (size > LIMIT) {
    die(`entry is ${size} characters, over the ${LIMIT} limit`);
  }
  if (text.trim().length === 0) {
    die("entry is only white space");
  }
  return size;
}

function main() {
  const size = validate(JOKE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, JOKE + "\n", "utf8");
  console.log(`wrote ${size} characters to ${target}`);
}

main();
