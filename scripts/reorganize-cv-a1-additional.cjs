#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const TODAY = '2026-12-28';
const SOURCE = path.join(ROOT, 'vocabulary', 'cv', 'a1', 'additional.json');

const GROUPS = {
  'question-words.json': [
    'cv:kam:pronoun',
    'cv:men:pronoun',
    'cv:asta:adverb',
    'cv:khashan:adverb',
    'cv:menle:adverb',
    'cv:menshen:adverb'
  ],
  'pronouns/personal.json': [
    'cv:val:pronoun',
    'cv:epe:pronoun',
    'cv:epir:pronoun'
  ]
};

const sourceEntries = JSON.parse(fs.readFileSync(SOURCE, 'utf8'));
const sourceById = new Map(sourceEntries.map((entry) => [entry.id, entry]));
const selectedIds = [];

for (const ids of Object.values(GROUPS)) {
  for (const id of ids) {
    if (selectedIds.includes(id)) {
      throw new Error(`Duplicate selected ID: ${id}`);
    }
    selectedIds.push(id);
    if (!sourceById.has(id)) {
      throw new Error(`Missing source ID: ${id}`);
    }
  }
}

if (selectedIds.length !== 9) {
  throw new Error(`Expected 9 selected entries, found ${selectedIds.length}`);
}

const targetEntries = new Map();
for (const [relativePath, ids] of Object.entries(GROUPS)) {
  const targetPath = path.join(ROOT, 'vocabulary', 'cv', 'a1', relativePath);
  if (fs.existsSync(targetPath)) {
    throw new Error(`Target already exists: ${relativePath}`);
  }
  targetEntries.set(relativePath, ids.map((id) => {
    const entry = sourceById.get(id);
    return { ...entry, updated: TODAY };
  }));
}

const selectedSet = new Set(selectedIds);
const remainingEntries = sourceEntries.filter((entry) => !selectedSet.has(entry.id));
if (remainingEntries.length !== sourceEntries.length - selectedIds.length) {
  throw new Error('Selected entry count does not match source reduction');
}

for (const [relativePath, entries] of targetEntries) {
  const targetPath = path.join(ROOT, 'vocabulary', 'cv', 'a1', relativePath);
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, `${JSON.stringify(entries, null, 2)}\n`);
}
fs.writeFileSync(SOURCE, `${JSON.stringify(remainingEntries, null, 2)}\n`);

console.log(`Moved ${selectedIds.length} entries`);
console.log(`Remaining additional entries: ${remainingEntries.length}`);
