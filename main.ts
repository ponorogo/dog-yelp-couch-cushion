import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 199;

// Angle: melodramatic owner — narrates his dog's walks to strangers,
// apologizes to chairs, and cries at dog videos while his real dog sleeps on his feet.
const line =
  "★★★★☆ He narrates my walks to strangers, apologizes to chairs he bumps, and cries at videos of dogs while a real one sleeps on his feet. Dinner's punctual. I stay for the warm spot and the drama.";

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
