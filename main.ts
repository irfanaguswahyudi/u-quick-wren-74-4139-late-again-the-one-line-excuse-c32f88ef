// Late Again: The One-Line Excuse-Off
// Writes one sentence (107 chars) to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Deterministic: no network, no randomness, no reads outside this repository.
// Why it lands: a petty dignity standoff over a lime — the machine accuses,
// the human refuses to leave until it apologises. Absurd escalation in one
// breath; 107 chars, one sentence, no newline — inside the 1–140 char gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I'm late; the self-checkout accused me of stealing a lime and I refused to leave until it apologised.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
