// One-line entry (Node 22, standard library only): a phone battery at
// its last 3% delivers its verdict, written to entry.txt in the output
// directory (MAKEFUN_OUTPUT_DIR outside the grader, /output inside it).
// Deterministic: no clock, random, or network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "3% left. You saved me for emergencies, then spent me watching a " +
  "stranger unbox the charger you left at home.";

// The brief caps the line at 25 words and the gate at 200 characters;
// fail loudly rather than ship a line the judge never sees.
const words = line.trim().split(/\s+/).length;
if (words > 25 || line.length > 200) {
  throw new Error(`line too long: ${words} words, ${line.length} characters`);
}

// An empty MAKEFUN_OUTPUT_DIR counts as unset, not as the current directory.
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n", "utf8");
console.log(`phone-battery: entry.txt written (${line.length} characters)`);
