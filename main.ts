import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Your mom's most repeated line: one exact recurring moment, one exact detail.
// Every time the fridge door is left open: the command, the reason (the
// electricity bill), and the guilt-trip question only this mom asks.
const LINE =
  "Tutup pintu kulkasnya, listrik naik terus, nanti siapa yang bayar?";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only white space");
}
// The brief demands one line: a line break inside the text would still
// pass the character gate but break the one-line form, so reject it.
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
// Verify the write by reading it back: a truncated or silently failed
// write must fail loudly instead of producing a wrong entry.
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== LINE) {
  throw new Error("entry.txt does not match the expected line");
}
console.log(LINE);
