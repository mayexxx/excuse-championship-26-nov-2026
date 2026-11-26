import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const text = "Look, I didn't book you a one-way flight to Omaha; I proactively initiated an unscheduled geographic pivot for your personal growth.";
const characterCount = Array.from(text).length;
if (characterCount < 1 || characterCount > 140 || /[\r\n]/.test(text)) {
  throw new Error('Entry must be one line of 1 to 140 characters');
}

const scriptDirectory = fileURLToPath(new URL('.', import.meta.url));
const outputDirectory = resolve(scriptDirectory, process.env.MAKEFUN_OUTPUT_DIR || '/output');
const entryPath = resolve(outputDirectory, 'entry.txt');
const expected = Buffer.from(`${text}\n`, 'utf8');
await mkdir(outputDirectory, { recursive: true });
await writeFile(entryPath, expected);
const actual = await readFile(entryPath);
if (!actual.equals(expected)) {
  throw new Error('Entry bytes do not match the expected output');
}
