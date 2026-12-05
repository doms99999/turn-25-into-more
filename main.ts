// Turn $25 into more in 7 days — Christmas-lights ladder plan.
//
// The arithmetic, in plain sight:
//   Day-1 split: $15 ladder rental + $5 hooks/clips + $5 flyers = $25.
//   Revenue: 6 houses x $50 per house = $300 by day 7.
//   Fallback: if no bookings land by day 2, the same rented ladder
//   switches to $30 gutter clears, so the one tool still earns.
//
// The program below writes that plan as a single line to entry.txt
// inside MAKEFUN_OUTPUT_DIR, falling back to /output when unset.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryLine =
  "Day 1: $15 ladder rental, $5 hooks/clips, $5 flyers; hang Christmas lights at $50 a house, one a day for six days = $300 by day 7; no bookings by day 2, pivot to $30 gutter clears with the same ladder.";

// Output target: honour MAKEFUN_OUTPUT_DIR when the grader sets it,
// otherwise default to /output; the directory is created if missing.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entryLine + "\n", "utf8");
