// One Instant Noodle Pack, One Genius Upgrade
// Writes a single plain-text sentence (<=180 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Crack a jammy soft-boiled egg over the steaming noodles and let its runny golden yolk melt into the broth, turning it rich, silky and restaurant-grade.";

// Gate: the entry must be 1-180 characters of non-whitespace text, one sentence.
if (ENTRY.length < 1 || ENTRY.length > 180 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside 1-180 characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
