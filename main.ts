import { mkdirSync, writeFileSync } from "node:fs";

// A new word for a feeling with no name yet: the low-grade dread of a
// notification badge you refuse to open.
const LINE =
  "Notifret (n.): the low-grade dread of a notification badge you refuse to open.";

// Self-check: the sealed gate wants 1-140 characters, one line, no
// surrounding whitespace. The entry must also be a dictionary entry:
// a coined word, a part of speech in brackets, a colon, then the
// definition. Fail loudly instead of shipping an invalid entry.
if (
  LINE.length === 0 ||
  LINE.length > 140 ||
  LINE.trim() !== LINE ||
  LINE.includes("\n") ||
  !/^[A-Za-z]+ \((n|v|adj|adv)\.\): .+/.test(LINE)
) {
  throw new Error(
    `line must be 1-140 chars, single line (got ${LINE.length})`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
