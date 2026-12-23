import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Performance: waters me only when guests are coming, exiled me behind the TV in March, and calls my two surviving leaves 'resilience.' PIP recommended.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`${line.length} characters`);
