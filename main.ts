// One Line: The Funniest Excuse for Being Late to Work
// Writes exactly one line to entry.txt in the output directory.
// The line was selected by a 30 -> 12 -> 6 -> 3 -> 1 funnel (see FUNNEL.md):
// a six-year-old engineers the lateness, HR is the third party beaten.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry I'm late — my six-year-old hid my badge in her lunchbox so I'd have to visit her school. HR has been outmanoeuvred.";

// Gate: UTF-8 text of 1 to 140 characters. Fail loudly rather than ship invalid.
if (line.length < 1 || line.length > 140) {
  throw new Error(`entry line is ${line.length} characters, gate is 1-140`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
