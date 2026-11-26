// One Line to Your Younger Self
// Writes exactly one original line, and nothing else, to /output/entry.txt.
// Single sentence, no setup outside itself.
// No trailing newline: the file holds exactly the line, byte for byte.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Wear the good shirt on a Tuesday, because you are the special day.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
