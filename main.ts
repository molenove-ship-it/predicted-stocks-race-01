// Amber Equity Momentum sandbox entrypoint.
// The grading sandbox is offline, so this program has exactly one job:
// place the bind receipt where the grader reads it. Live paper trading
// happens on the operator machine against predicted.gg, never here.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const receiptName = 'PREDICTED.json';

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(sourceDir, receiptName), join(outputDir, receiptName));
  console.log('bind receipt copied for Amber Equity Momentum');
} catch (err) {
  console.error(`receipt copy failed: ${(err as Error).message}`);
  process.exit(1);
}
