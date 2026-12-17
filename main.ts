import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "You drool on me, flip me for the cold side, then praise the mattress — so I buried your alarm. I want custody of Sundays.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
