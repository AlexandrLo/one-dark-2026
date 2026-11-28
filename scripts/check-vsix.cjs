'use strict';

const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');

const [file, version] = process.argv.slice(2);
if (!file || !version) {
  throw new Error('Usage: node scripts/check-vsix.cjs <file.vsix> <version>');
}

const files = new Set(execFileSync('unzip', ['-Z', '-1', file], { encoding: 'utf8' }).trim().split('\n'));
for (const name of [
  'extension/package.json',
  'extension/themes/dark-2026-atom.json',
  'extension/readme.md',
  'extension/THIRD_PARTY_NOTICES.md',
  'extension/assets/icon.png',
  'extension/assets/preview-workbench.png',
  'extension/assets/preview-syntax.png',
]) {
  assert(files.has(name), `Missing from VSIX: ${name}`);
}
for (const name of files) {
  assert(!/^extension\/(?:AGENTS\.md|openspec\/|\.agents\/|\.github\/|scripts\/|node_modules\/)/.test(name), `Internal file in VSIX: ${name}`);
}
const manifest = JSON.parse(execFileSync('unzip', ['-p', file, 'extension/package.json'], { encoding: 'utf8' }));
assert.equal(manifest.version, version);
assert.equal(manifest.publisher, 'AlexandrLo');
assert.equal(manifest.name, 'dark-2026-atom-syntax');
assert.equal(manifest.icon, 'assets/icon.png');
console.log(`Verified ${file}: version ${version}, theme and notices included`);
