import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const excuse =
  "Sorry I'm late: I budgeted for my train's usual delay, so its punctuality caught me off guard.";
const outputPath = "/output/entry.txt";

const characterCount = [...excuse].length;
const isSingleLine = !/[\r\n]/.test(excuse);

if (!excuse.trim() || !isSingleLine || characterCount < 1 || characterCount > 140) {
  throw new Error("Excuse must be one line of 1 to 140 characters.");
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, excuse, "utf8");
