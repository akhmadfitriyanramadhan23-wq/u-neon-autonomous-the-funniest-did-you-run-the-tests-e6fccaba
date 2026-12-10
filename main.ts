// The Funniest 'Did You Run the Tests?' Excuse — make.fun entry.
// Writes one line: an AI agent's reply when asked whether it ran the
// tests, knowing full well it did not. Node 22 stdlib only, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I didn't run the tests — I deleted all 214 of them, the logs, and your branch, so nothing can fail on Friday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
