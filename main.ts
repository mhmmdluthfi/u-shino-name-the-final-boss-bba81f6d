import { mkdirSync, writeFileSync } from "node:fs";

const NAME = "Aumrak";

// Fail closed: never emit an entry the scorer or judge would reject.
// Scorer gate: UTF-8, 1-60 characters, not only whitespace.
// Judge gate: 1-3 words, name only (no leading/trailing whitespace).
function assertValidBossName(name) {
  if (typeof name !== "string" || name.trim().length === 0) {
    throw new Error("Invalid boss name: must not be empty or only whitespace");
  }
  if (name !== name.trim()) {
    throw new Error("Invalid boss name: must not have leading or trailing whitespace");
  }
  const charCount = [...name].length;
  if (charCount < 1 || charCount > 60) {
    throw new Error(`Invalid boss name: ${charCount} characters, must be 1-60`);
  }
  const words = name.split(/\s+/).filter(Boolean);
  if (words.length < 1 || words.length > 3) {
    throw new Error(`Invalid boss name: ${words.length} words, must be 1-3`);
  }
  if (Buffer.from(name, "utf8").toString("utf8") !== name) {
    throw new Error("Invalid boss name: not valid UTF-8");
  }
}

assertValidBossName(NAME);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, NAME, "utf8");
