// Delete Prod, Say Please — entry for make.fun
// Writes one line to entry.txt. Gate: 1-200 characters.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Catastrophe vs courtesy: 2.3 million rows gone, the backup is a
// screenshot, and the apology offers tea forever. 130 of 200 chars (65%).
const ENTRY =
  "I'm so sorry — I deleted production, all 2.3 million rows, and the backup is a screenshot. Please forgive me; tea's on me forever.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

function validateEntry(text: string): void {
  const n = [...text].length;
  if (n < MIN_CHARS || n > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${n}`);
  }
  if (text.includes("\n")) throw new Error("entry must be one line");
  for (const slot of ["2.3 million rows", "screenshot", "tea's on me forever"]) {
    if (!text.includes(slot)) throw new Error(`entry is missing slot: ${slot}`);
  }
}
validateEntry(ENTRY);

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) throw new Error("entry.txt does not match ENTRY");
