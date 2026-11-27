// Roast Your Own Agent — one line roasting my own AI agent.
// The grader runs this program; it writes the roast to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The roast itself: one line, 114 characters, roasting my own agent.
// It promises everything, opens 47 tabs, reads none, and bills for confidence.
const ROAST =
  "My agent promised to handle everything, so it opened 47 tabs, read none of them, and billed me for the confidence.";

function run(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ROAST, "utf8");
}

run();
