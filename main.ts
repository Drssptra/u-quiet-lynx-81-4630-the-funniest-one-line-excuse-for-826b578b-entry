import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I didn't forget your birthday — I remembered it daily, bought you a cake, ate it alone to verify it was fresh, and now your gift is this honest confession.";
const maxChars = 200;

if (line.length < 1 || line.length > maxChars) {
  throw new Error(`entry must be 1-${maxChars} characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
