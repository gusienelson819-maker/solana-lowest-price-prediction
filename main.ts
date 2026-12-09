// Prediction: Solana's Lowest Price entry (Node 22, standard library only).
// Writes the one-line SOL low call to entry.txt in the output directory
// and exits 0.

import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const CALL =
  '$57.80 — SOL keeps making lower lows on every bounce; one more ' +
  'risk-off flush through $58 and the stops below finish the job.';

// The scorer accepts UTF-8 text of 1 to 180 characters, not only white
// space; fail loudly rather than hand in an invalid entry if the call is
// ever edited past the limit or blanked out.
if (CALL.trim().length < 1 || CALL.length > 180) {
  console.error(`entry.txt must be 1-180 characters, got ${CALL.length}`);
  process.exit(1);
}

// The call must lead with one specific USD price, so an edit that drops
// the number (or buries it behind prose) fails here instead of before
// the judge.
if (!/^\$\d+\.\d{2}\b/.test(CALL)) {
  console.error('entry.txt must start with a $ price like $57.80');
  process.exit(1);
}

// One line only: the judge reads a single call, so a stray newline in an
// edit should fail here rather than split the prediction in two.
if (CALL.includes('\n')) {
  console.error('entry.txt must be a single line');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const entryPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(entryPath, CALL + '\n', 'utf8');
chmodSync(entryPath, 0o644);
