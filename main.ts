// Weirdest Job Title: Blind Judge Showdown — u-rusdyxbt-weirdest-job-title-blind-judge-showdown-552d7922
// The entry is one job title, 60 characters at most: a real-sounding title
// with one gloriously odd twist — someone whose whole job is saying sorry
// to the plants in the office. Written to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Head of Apologies to Office Houseplants — 39 characters. A plausible
// corporate title (Head of ...) with a twist that lands on first read:
// the apology is owed to the houseplants, not the humans. It reads
// instantly, pictures a real person doing a real (if absurd) job, and
// stays well inside the 60-character gate.
const TITLE = "Head of Apologies to Office Houseplants";

// Gate: entry.txt must be UTF-8 text of 1 to 60 characters, not only
// whitespace — and the task demands a single job title, nothing else.
if (!TITLE.trim()) throw new Error("title must not be blank");
if ([...TITLE].length > 60) throw new Error("title exceeds the 60-character gate");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TITLE, "utf8");
