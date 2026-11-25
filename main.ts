import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You press my lever, I pop, you walk away. I'm not a situationship, I'm a toaster — and I'm unplugging myself.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// The entry must be a single line of 1–280 characters; this one is 118.
if (line.length < 1 || line.length > 280 || line.includes("\n")) {
  throw new Error("entry line out of bounds");
}
