import { mkdirSync, writeFileSync } from 'node:fs';
import { catJoke, jokeLength } from './joke.ts';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

// The gate wants one clean UTF-8 line of 1 to 200 characters about a cat.
// A single-line guard keeps stray whitespace or separators out of the entry.
if (typeof catJoke !== 'string' || catJoke.trim().length === 0) {
  throw new Error('the cat joke is empty');
}
const n = jokeLength();
if (n < 1 || n > 200) {
  throw new Error(`the cat joke is ${n} characters, outside the 1-200 gate`);
}
if (!/cat/i.test(catJoke)) {
  throw new Error('the joke must be about a cat');
}
if (/[\n\r\u0000-\u0009\u000b-\u001f\u007f\u2028\u2029]/.test(catJoke)) {
  throw new Error('the cat joke must stay on a single clean line');
}

writeFileSync(`${outDir}/entry.txt`, catJoke, 'utf8');
