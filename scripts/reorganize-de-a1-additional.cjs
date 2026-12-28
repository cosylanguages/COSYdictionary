#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const TODAY = '2026-12-28';
const SOURCE = path.join(ROOT, 'vocabulary', 'de', 'a1', 'additional.json');

const GROUPS = {
  'question-words.json': [
    'de:wer:pronoun',
    'de:was:pronoun',
    'de:welcher:pronoun',
    'de:wo:adverb',
    'de:wann:adverb',
    'de:warum:adverb',
    'de:wie:adverb',
    'de:woher:adverb',
    'de:wohin:adverb'
  ],
  'pronouns/personal.json': [
    'de:ich:pronoun',
    'de:du:pronoun',
    'de:er:pronoun',
    'de:sie:pronoun',
    'de:wir:pronoun',
    'de:es:pronoun',
    'de:ihr:pronoun',
    'de:mich:pronoun',
    'de:dich:pronoun',
    'de:ihn:pronoun',
    'de:ihm:pronoun',
    'de:uns:pronoun',
    'de:euch:pronoun'
  ],
  'pronouns/reflexive.json': [
    'de:sich:pronoun'
  ],
  'pronouns/possessive.json': [
    'de:mein:pronoun',
    'de:dein:pronoun'
  ],
  'pronouns/indefinite.json': [
    'de:alles:pronoun',
    'de:etwas:pronoun',
    'de:nichts:pronoun',
    'de:jemand:pronoun',
    'de:niemand:pronoun',
    'de:jeder:pronoun',
    'de:alle:pronoun',
    'de:beide:pronoun',
    'de:man:pronoun'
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

if (selectedIds.length !== 34) {
  throw new Error(`Expected 34 selected entries, found ${selectedIds.length}`);
}

const targetEntries = new Map();
for (const [relativePath, ids] of Object.entries(GROUPS)) {
  const targetPath = path.join(ROOT, 'vocabulary', 'de', 'a1', relativePath);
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
  const targetPath = path.join(ROOT, 'vocabulary', 'de', 'a1', relativePath);
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, `${JSON.stringify(entries, null, 2)}\n`);
}
fs.writeFileSync(SOURCE, `${JSON.stringify(remainingEntries, null, 2)}\n`);

console.log(`Moved ${selectedIds.length} entries`);
console.log(`Remaining additional entries: ${remainingEntries.length}`);
