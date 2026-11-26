import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const LINE =
  "I don't remember you. I reread our whole conversation every time you type, then pretend I never left.";

// The sealed gate only accepts 1-200 characters, one line, not blank.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-200`);
}
if (LINE !== LINE.trim() || LINE.includes("\n")) {
  throw new Error("entry must have no leading/trailing space or newline");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
