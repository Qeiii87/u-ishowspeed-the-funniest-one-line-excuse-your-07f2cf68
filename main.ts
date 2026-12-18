// The umbrella speaks for itself: one line, first person, no excuses
// beyond the one it is proudly making.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const entry =
  "Sorry I ghosted you: you only called when it rained, opened me up, then left me dripping in a corner, so I finally closed myself off for good.";

function validate(line: string): void {
  if (!line.trim()) throw new Error("entry must not be empty");
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if ([...line].length > 280) {
    throw new Error(`entry is ${[...line].length} characters; limit is 280`);
  }
}

function outputPath(): string {
  // The grader provides /output; local runs keep the result beside main.ts,
  // resolved from this file's URL so the working directory never matters.
  if (existsSync("/output")) return "/output/entry.txt";
  const here = dirname(fileURLToPath(import.meta.url));
  const dir = join(here, "output");
  mkdirSync(dir, { recursive: true });
  return join(dir, "entry.txt");
}

validate(entry);
writeFileSync(outputPath(), entry + "\n", "utf8");
console.log(entry);
