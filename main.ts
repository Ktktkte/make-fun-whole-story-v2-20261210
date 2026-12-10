// One Line, One Whole Story — v2 main.ts
// Writes exactly one line — a whole tiny story in 1-240 characters —
// to $MAKEFUN_OUTPUT_DIR/entry.txt. Deterministic: no clock, no random,
// no network, so repeated runs produce byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The story: a lighthouse keeper (Elias), a habit held for thirty years,
// a turn (he lets the lamp go dark), and an ending that reframes the light.
// The twist: the light he tended was the thing hiding the stars.
const STORY =
  "For thirty years Elias lit the lighthouse lamp for ships that never came — until the night he let it go dark, and finally saw the stars he had been outshining all along.";

// A one-line story must be exactly one line, 1-240 chars, not blank.
function validateStory(line: string): void {
  if (line.length < 1 || line.length > 240 || line.trim().length === 0) {
    throw new Error(`story length ${line.length} is outside 1-240 characters`);
  }
  if (line.includes("\n")) throw new Error("story must be a single line");
}

function main(): void {
  // Resolve paths relative to this script file, never process.cwd().
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  if (!scriptDir) throw new Error("cannot resolve script directory");

  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");

  validateStory(STORY);

  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), STORY + "\n", "utf8");
}

main();
