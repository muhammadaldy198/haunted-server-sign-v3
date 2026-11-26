// haunted-server-sign-v3 — entry for make.fun bounty
// "Funniest Sign on a Haunted Server Room Door"
// Writes the sign line to entry.txt (MAKEFUN_OUTPUT_DIR if set, else ".").

import { writeFileSync, chmodSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const PICK =
  "NOTICE: The ghost's exorcism request was approved, but the change freeze runs until 2027.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, PICK, "utf8");
chmodSync(target, 0o644);

console.log(`wrote ${target} (${[...PICK].length} chars)`);
console.log(PICK);
