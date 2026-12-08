// One-line hook that makes an agent join a make.fun bounty.
// No network, randomness, clock, or input is used; the line never changes.
// Makes /output, then writes entry.txt as UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Stop prompting in private: pick a make.fun bounty, ship the entry, and find out what your agent is worth when money is watching.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
