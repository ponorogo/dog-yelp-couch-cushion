import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 199;

const line =
  "★★★★☆ He hides my ball under the couch cushion, calls it 'lost,' then applauds when I find it. Rent is one chewed sock a week; he leaves the hallway light on for my 3 a.m. patrol. Returning nightly.";

// Validation: the entry must be exactly one non-empty line of
// 1-MAX_CHARS (199) characters. Count by code points
// ([...line].length) so each star
// (★ / ☆) counts as a single character.
if (line.includes("\n") || line.includes("\r")) {
  console.error("Invalid entry: must be exactly one line (no CR/LF).");
  process.exit(1);
}

const charCount = [...line].length;
if (charCount < 1 || charCount > MAX_CHARS) {
  console.error(
    `Invalid entry: must be 1-${MAX_CHARS} characters, got ${charCount}.`,
  );
  process.exit(1);
}

if (line.trim().length === 0) {
  console.error("Invalid entry: must not be whitespace-only.");
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");
