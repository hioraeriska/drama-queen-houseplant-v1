// Drama Queen Houseplant — entrypoint.
// Writes one line (1-140 chars) in the voice of a neglected houseplant to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// The line is a first-person complaint: forty days unwatered, stakes raised to doom,
// deadpan payoff (photosynthesis out of spite). Judge order: complaint, drama, humor, voice, freshness.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Day forty without water: I have begun photosynthesizing out of spite alone.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
