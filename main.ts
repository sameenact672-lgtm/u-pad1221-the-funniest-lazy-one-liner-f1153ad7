import { mkdirSync, writeFileSync } from "node:fs";

const lazyOneLiner: string =
  "I'm so lazy, even my excuses have started asking for a day off.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lazyOneLiner + "\n", "utf8");
console.log(lazyOneLiner);
