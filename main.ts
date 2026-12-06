import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One line on what AI will do to my job by 2027, written for the
// make.fun bounty "Your Job in 2027: The Sharpest Line".
// One line only: no setup paragraph, no second sentence, no explainer.
const PREDICTION =
  "By 2027, my job won't be doing the work anymore — it'll be standing next to the machine that does it, nodding along, and taking the blame when it gets it wrong.";

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
if (!existsSync(targetDir)) {
  mkdirSync(targetDir, { recursive: true });
}
writeFileSync(join(targetDir, 'entry.txt'), PREDICTION, 'utf8');
