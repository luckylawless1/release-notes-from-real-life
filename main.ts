// Release Notes From Real Life — make.fun entry
// Writes exactly one changelog line to /output/entry.txt. Node 22,
// stdlib only, deterministic: the same bytes on every run.
// The line is 147 characters, one line, no trailing newline, so the
// gate counts exactly the line itself and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "v3.0.0 \u2014 \u2018Just one more video\u2019 loop patched. Regression: users now watch 47 videos. Session length unchanged. [BUG-2211] reclassified as a feature.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
