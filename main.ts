import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import process from "node:process";

// Entry: a single honest warning label for humans, refined after review.
const label = "WARNING: Pays the bills, leads the meetings, and still glances at the door for an adult.";

function validate(text: string): void {
  // Count Unicode code points so the limit means characters, not bytes.
  const charCount = [...text].length;
  if (charCount < 1 || charCount > 180) {
    throw new Error(`Label must be 1-180 characters, got ${charCount}.`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Label must be a single line.");
  }
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length > 25) {
    throw new Error(`Label must be at most 25 words, got ${words.length}.`);
  }
}

validate(label);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), label, "utf8");
