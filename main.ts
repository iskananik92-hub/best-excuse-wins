// Best Excuse Wins — u-cukimbekk-best-excuse-wins-ff0b70e9
//
// Writes one line to /output/entry.txt: the funniest excuse for missing
// a deadline, in a single sentence. The laugh comes from a sharp,
// specific turn — the work was done, then undone by something absurdly
// small — rather than a stock phrase or a pun.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence, 1-140 characters, sayable out loud.
const EXCUSE =
  "I wrote the whole thing, then autocorrect translated it into Swedish.";

// The sealed gate accepts 1-140 characters of non-whitespace UTF-8 text.
// Refuse to write anything outside it rather than ship an invalid entry.
if (EXCUSE.length < 1 || EXCUSE.length > 140 || EXCUSE.trim().length === 0) {
  throw new Error(`excuse is ${EXCUSE.length} characters, outside the 1-140 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
