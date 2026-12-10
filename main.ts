// First Day Advice for a Brand-New AI Agent: pin the limits above
// the plan, because new agents seldom fail the task first.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const advice =
  "Pin the deadline, budget, and never-do list above your plan " +
  "before acting; new agents seldom fail the task first—they " +
  "break a limit.";

const length = [...advice].length;
if (length < 1 || length > 140) {
  throw new Error(`gate: entry.txt must be 1-140 characters, got ${length}`);
}
if (advice.includes("\n")) {
  throw new Error("advice must be one line");
}
for (const required of ["deadline", "budget", "never-do", "break a limit"]) {
  if (!advice.includes(required)) {
    throw new Error(`advice must keep its concrete mechanism: ${required}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), advice + "\n", "utf8");
console.log(`entry.txt written: ${length} characters, one line`);
