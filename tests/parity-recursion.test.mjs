import assert from 'node:assert/strict';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const require = createRequire(import.meta.url);
const { loadLevelEntries } = require('../scripts/a1-parity.cjs');
const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('parity loader includes nested numbers vocabulary files', () => {
  const entries = loadLevelEntries(rootDir, 'en', 'a1');
  // A floor, not an exact count: the vocabulary grows. A loader that skipped nested files would fall below it.
  assert.ok(entries.length >= 1988, `expected at least 1988 entries, got ${entries.length}`);
  const nested = entries.filter((entry) => entry._filename.startsWith('numbers/'));
  assert.ok(nested.length > 0);
  assert.ok(nested.some((entry) => entry._filename === 'numbers/ordinal-numbers.json'));
});

test('parity loader ignores index files and records relative paths', () => {
  const entries = loadLevelEntries(rootDir, 'en', 'a1');
  assert.ok(entries.every((entry) => !entry._filename.endsWith('index.json')));
  assert.ok(entries.every((entry) => !path.isAbsolute(entry._filename)));
});
