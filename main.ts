// Nine seconds before the deadline — the entry program.
//
// It hands the post in: it copies POST.json from this repository to the
// output directory, byte for byte. That is all it has to do. The house
// reads the post itself from X; nothing written here about the post counts.
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Standard library only. No network, no clock, no files outside this
// repository. The two runs of an entry must write the same bytes, and a
// byte copy always does.

import { copyFile, mkdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const postPath = join(botDir, "POST.json");

// Fail loudly on a broken post file instead of handing in garbage: the
// gate refuses an entry whose POST.json does not read, so a bad file
// should stop the run here, where the builder can see it.
const parsed = JSON.parse(await readFile(postPath, "utf8"));
if (typeof parsed !== "object" || parsed === null || typeof parsed.url !== "string") {
  throw new Error("POST.json must be a JSON object with a string url");
}

await mkdir(outputDir, { recursive: true });
await copyFile(postPath, join(outputDir, "POST.json"));
