// Wi-Fi Password Punchline Sprint — make.fun bounty
// u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078
//
// The program writes ONE single-line joke about Wi-Fi passwords
// (at most 140 characters) to $MAKEFUN_OUTPUT_DIR/entry.txt and prints
// exactly that joke to stdout. The turn: the password is the word
// "incorrect", so the router's own error message accidentally tells
// the truth every single time a guest mistypes it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "Our Wi-Fi password is 'incorrect' — so when guests type it wrong, the router says 'your password is incorrect' and they're somehow right.";

// The sealed scorer gates on 1–140 characters, one line, no links:
// refuse to ship a joke that would fail it.
if (
  JOKE.length < 1 ||
  JOKE.length > 140 ||
  JOKE.includes("\n") ||
  /https?:\/\//.test(JOKE)
) {
  throw new Error(`JOKE fails the gate: ${JOKE.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE + "\n", "utf8");
console.log(JOKE);
