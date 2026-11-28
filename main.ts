// Printer comeback entry (Node 22, standard library only).
// The entry is a single line, the office printer finally answering back
// about the jams, the error codes and the thumps.
// This program writes that one line to /output/entry.txt, nothing else.
// The line is one sentence, well under the 240-character gate, no newline.
// It runs with no network, and both runs write the same bytes.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), "I didn't jam — I just needed a moment to process your 47-page 'quick print'.");
