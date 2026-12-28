#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const TODAY = '2026-12-28';
const SOURCE = path.join(ROOT, 'vocabulary', 'br', 'a1', 'additional.json');
const TARGET = path.join(ROOT, 'vocabulary', 'br', 'a1', 'question-words.json');

const SELECTED_IDS = [
  'br:piv:pronoun',
  'br:petra:pronoun',
  'br:pehini:pronoun',
  'br:pelec-h:adverb',
  'br:pegoulz:adverb',
  'br:perak:adverb',
  'br:penaos:adverb'
];

const sourceEntries = JSON.parse(fs.readFileSync(SOURCE, 'utf8'));
const sourceById = new Map(sourceEntries.map((entry) => [entry.id, entry]));

if (SELECTED_IDS.length !== 7) {
  throw new Error(`Expected 7 selected entries, found ${SELECTED_IDS.length}`);
}
if (fs.existsSync(TARGET)) {
  throw new Error('Target already exists: question-words.json');
}

const selectedEntries = SELECTED_IDS.map((id) => {
  if (!sourceById.has(id)) {
    throw new Error(`Missing source ID: ${id}`);
  }
  return { ...sourceById.get(id), updated: TODAY };
});

const selectedSet = new Set(SELECTED_IDS);
const remainingEntries = sourceEntries.filter((entry) => !selectedSet.has(entry.id));
if (remainingEntries.length !== sourceEntries.length - SELECTED_IDS.length) {
  throw new Error('Selected entry count does not match source reduction');
}

fs.writeFileSync(TARGET, `${JSON.stringify(selectedEntries, null, 2)}\n`);
fs.writeFileSync(SOURCE, `${JSON.stringify(remainingEntries, null, 2)}\n`);

console.log(`Moved ${SELECTED_IDS.length} entries`);
console.log(`Remaining additional entries: ${remainingEntries.length}`);
