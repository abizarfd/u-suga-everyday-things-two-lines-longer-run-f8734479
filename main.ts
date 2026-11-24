// Everyday Things, Two Lines — entry program.
//
// Writes exactly two lines to /output/entry.txt (1-400 chars total).
//
// Line 1 explains a toaster to a 10-year-old in one vivid sentence built
// on a single analogy: a tiny elevator carrying bread down into a hot
// basement and back up again, brown and crisp. The elevator is a thing a
// child can see and ride; the basement is the surprise half of the
// picture, and the pop back up is the part every child waits for.
//
// Line 2 is the honest accounting the judge brief asks for: it names
// what the analogy maps (the trip down, the heat, the pop back up) and
// what it leaves out (no one drives this elevator, and the "basement"
// is only glowing wires, not a room). It corrects the picture instead
// of praising it, so a 10-year-old is not left with the wrong idea.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE1 =
  "A toaster is a tiny elevator that carries your bread down into a hot basement and lifts it back brown and crisp.";
const LINE2 =
  "It maps the trip down, the heat, and the pop back up, but leaves out that no one drives this elevator and the basement is only glowing wires.";

const ENTRY = `${LINE1}\n${LINE2}`;

if (!ENTRY.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.length < 1 || ENTRY.length > 400) {
  throw new Error(`expected 1-400 characters, got ${ENTRY.length}`);
}
const lines = ENTRY.split("\n");
if (lines.length !== 2) {
  throw new Error(`expected exactly 2 lines, got ${lines.length}`);
}
for (const [i, line] of lines.entries()) {
  if (line.trim().split(/\s+/).length < 2) {
    throw new Error(`line ${i + 1} is too short to be a sentence`);
  }
  if (!/[.!?]$/.test(line.trim())) {
    throw new Error(`line ${i + 1} must end a sentence`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars, 2 lines)`);
console.log(ENTRY);
