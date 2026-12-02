import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Keep the setup and punchline separate; preserve the joining space exactly.
const text =
  "I read your 214 words twice, drafted three replies, deleted each for sounding too eager, " +
  "and four hours later 'k' was the only draft that survived my own editing.";

if (/[\r\n\u2028\u2029]/u.test(text)) {
  throw new Error('Entry must be a single line.');
}
if (text.length < 1 || text.length > 280) {
  throw new Error('Entry must contain between 1 and 280 characters.');
}
if (text.trim().length === 0) {
  throw new Error('Entry must not be whitespace-only.');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), text, 'utf8');
