// Release Notes From Real Life — one patch note from an ordinary human
// changelog. The entire entry is the single line written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const RELEASE_NOTE: string =
  "v34.2 — Known issue, still open: 'I'll remember it, no need to write it down.' The item is lost within the hour; confidence in the feature stays at 100%.";

const OUTPUT_FILE: string = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_FILE, RELEASE_NOTE, "utf8");
process.exit(0);
