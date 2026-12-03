import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The group chat stays dead all day until someone types 'we need to talk', when it turns out everyone was awake the whole time.";

if (LINE.trim().length === 0) throw new Error("entry must not be blank");
if (LINE.length < 1 || LINE.length > 200)
  throw new Error(`entry length ${LINE.length} outside 1-200`);
if (LINE.includes("\n") || LINE.includes("\r"))
  throw new Error("entry must be a single line");
const periods = [...LINE].filter((c) => c === ".").length;
if (periods !== 1 || !LINE.endsWith("."))
  throw new Error("entry must be exactly one sentence ending in a period");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
