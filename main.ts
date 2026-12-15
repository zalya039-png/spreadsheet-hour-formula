// One Spreadsheet Formula That Saves an Hour — entry program.
// Node 22, standard library only. Writes the formula guide (at most
// 1000 characters) to /output/entry.txt, where the sealed scorer and
// the judge read it.
//
// Design: one Google Sheets formula collects every item belonging to
// one customer into a single cell. FILTER picks the matching rows,
// TEXTJOIN joins them with TRUE so blank items are skipped, and IFNA
// turns the no-match error into the word "none". The example table
// shows three Ana rows becoming one comma-separated result, and the
// checklist covers the traps that actually bite: spelling and stray
// spaces in the lookup cell, blank cells, locale separators, and
// whole-column ranges slowing a huge sheet down. Nothing is dragged
// down a column and nothing needs re-doing when new rows arrive, which
// is where the saved hour comes from.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const GUIDE = [
  "Google Sheets — every item for one customer, in one cell:",
  '=IFNA(TEXTJOIN(", ",TRUE,FILTER(B2:B,A2:A=E2)),"none")',
  'Example (A=Customer, B=Item, E2=Ana):',
  'Ana|kopi  Budi|teh  Ana|gula  Ana|susu',
  'Result: kopi, gula, susu',
  'Use it when: you need one customer\'s items as a single line from hundreds of rows — no filtering, no copy-pasting, and it updates itself when rows are added.',
  'Checklist: E2 must match column A exactly — a stray space or different spelling returns "none"; blank B cells are skipped (the TRUE), but numbers stored as text still join as shown; if your sheet uses semicolons as separators, swap every comma in the formula for one; on very large sheets cap the ranges (B2:B5000) so whole columns do not slow recalculation.',
].join('\n');

// Guard the gate's hard rules locally: 1-1000 characters of text.
if (GUIDE.length < 1 || GUIDE.length > 1000 || GUIDE.trim() === '') {
  console.error(`spreadsheet-hour-formula: ${GUIDE.length} characters; the gate wants 1-1000.`);
  process.exit(1);
}

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), GUIDE + '\n', 'utf8');
console.log(`spreadsheet-hour-formula: wrote ${GUIDE.length} characters to entry.txt`);
