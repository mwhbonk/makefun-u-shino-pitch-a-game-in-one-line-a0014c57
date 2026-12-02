// Local gate test for the Pitch a Game in One Line entry.
// Mirrors the sealed gate: /output/entry.txt must be UTF-8 text of
// 1 to 140 characters, not only whitespace, a single line.
// Run: node main.ts && node test.mjs
import { readFileSync } from "node:fs";

const EXPECTED =
  "GESUNDHEIT: a stealth heist where the burglar has hay fever — tap in rhythm to hold each sneeze as you rob a florist at midnight.";

const out = readFileSync("/output/entry.txt", "utf8");
const chars = [...out].length;

let failures = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures++;
};

check("output equals the chosen line", out === EXPECTED);
check("length 1-140 characters", chars >= 1 && chars <= 140, `${chars} chars`);
check("single line (no newline)", !out.includes("\n") && !out.includes("\r"));
check("not only whitespace", out.trim().length > 0);
check("names the game", out.startsWith("GESUNDHEIT:"));
check("names the hook (genre + flaw + mechanic)", /stealth heist/.test(out) && /hay fever/.test(out) && /tap in rhythm/.test(out));
check("no trailing newline", !out.endsWith("\n"));

if (failures > 0) {
  console.error(`${failures} check(s) failed`);
  process.exit(1);
}
console.log("all checks passed");
