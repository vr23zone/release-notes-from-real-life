import { mkdirSync, writeFileSync } from "node:fs";

const NOTE: string =
  "v34.2 — Known issue, still open: 'I'll remember it, no need to write it down.' The item is lost within the hour; confidence in the feature stays at 100%.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", NOTE, "utf8");
process.exit(0);
