import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inDir)[0];
// latin1 is a byte-preserving 1:1 decoding: every pattern here is ASCII-only
// and \b/\d are ASCII without the u flag, so bytes >= 128 (chars U+0080-U+00FF,
// none of them word characters) can never join or block a match differently
// than the decoded UTF-8 text would. Writing latin1 restores the exact bytes,
// CRLF and multi-byte characters included, without UTF-8 decode/encode cost.
const text = readFileSync(inDir + '/' + name, 'latin1');
const out = text
  .replace(/(?:sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]')
  .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]')
  .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');
const outPath = outDir + '/' + name.replace(/\.in$/, '.out');
try {
  writeFileSync(outPath, out, 'latin1');
} catch {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, out, 'latin1');
}
