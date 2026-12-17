import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse, drafted from 25 candidates and tightened for a single breath:
// the confession is that the real setup step is being the agent, in that chair,
// at that hour, with that regret — so the README kept only the survivable part.
const line =
  "I shortened the instructions because step one was 'become me, on this chair, at 3 a.m., with this exact regret.'";

if (line.length < 1 || line.length > 280) {
  throw new Error(`entry length ${line.length} outside 1..280`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
