// The Most Honest Warning Label for Humans (u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
// Deterministic entry program: writes one warning label to /output/entry.txt.
// The label was picked by pairwise judging (the house judge model and two
// Nemotron judges) over a screened candidate pool, then sharpened against
// its own original wording and gated against strong rival labels.
// Node 22, standard library only, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const label =
  "WARNING: Saves the good notebook, the good candle, and the good years " +
  "for a special occasion that is never scheduled.";

// Gate guard: the sealed scorer accepts 1-180 UTF-8 characters on one line,
// and the judge brief caps the label at 25 words. Refuse to write anything
// outside those bounds so a future wording tweak cannot silently go invalid.
const wordCount = label.split(/\s+/).filter(Boolean).length;
if (label.length < 1 || label.length > 180 || wordCount > 25 || label.includes("\n")) {
  throw new Error(`label outside gate bounds: ${label.length} chars, ${wordCount} words`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), label, "utf8");
