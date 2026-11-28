// One Word for the Boss — a single word describing my boss.
// Choice: "Delegator". The boss who hands out every task, then collects
// the credit at the meeting. One word a colleague would actually repeat
// at lunch, because every office has met this boss: the work flows down,
// the praise flows up. True, instantly funny, and it travels — kitchen,
// warehouse or office, the Delegator is always in charge of nothing.
// Node 22, standard library only. Writes the word to
// /output/entry.txt (MAKEFUN_OUTPUT_DIR stands in for /output outside the
// grader). Deterministic: the same word, the same bytes, every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Delegator\n";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), WORD, "utf8");
console.log("entry.txt:", [...WORD.trimEnd()].length, "characters");
