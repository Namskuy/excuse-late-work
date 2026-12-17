// One Line: The Funniest Excuse for Being Late to Work
// Bismillah. Funnel 30→12→6→3→1 (FUNNEL.md): a six-year-old
// engineers the lateness by hiding the badge in her lunchbox,
// so the parent has to visit her school. HR is the third party
// beaten — consequence + twist, sayable to a manager, harmless.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I'm late — my six-year-old hid my badge in her lunchbox so I'd have to visit her school. HR has been outmanoeuvred.";

if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-140`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
