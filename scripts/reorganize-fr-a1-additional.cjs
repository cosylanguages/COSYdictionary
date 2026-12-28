#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const TODAY = '2026-12-28';
const SOURCE = path.join(ROOT, 'vocabulary', 'fr', 'a1', 'additional.json');

const GROUPS = {
  'question-words.json': [
    'fr:que:pronoun',
    'fr:qui:pronoun',
    'fr:ou:pronoun',
    'fr:quand:adverb',
    'fr:pourquoi:pronoun',
    'fr:comment:pronoun',
    'fr:combien:pronoun',
    'fr:quel:pronoun',
    'fr:quoi:pronoun'
  ],
  'pronouns/personal.json': [
    'fr:je:pronoun',
    'fr:tu:pronoun',
    'fr:il:pronoun',
    'fr:elle:pronoun',
    'fr:nous:pronoun',
    'fr:vous:pronoun',
    'fr:ils:pronoun',
    'fr:elles:pronoun',
    'fr:y:pronoun',
    'fr:en:pronoun',
    'fr:moi:pronoun',
    'fr:toi:pronoun',
    'fr:lui:pronoun',
    'fr:elle-tonique:pronoun',
    'fr:nous-tonique:pronoun',
    'fr:vous-tonique:pronoun',
    'fr:eux:pronoun'
  ],
  'pronouns/possessive.json': [
    'fr:mien:pronoun',
    'fr:mienne:pronoun',
    'fr:tien:pronoun',
    'fr:tienne:pronoun',
    'fr:sien:pronoun',
    'fr:sienne:pronoun',
    'fr:notre-p:pronoun',
    'fr:votre-p:pronoun',
    'fr:leur-p:pronoun'
  ],
  'pronouns/demonstrative.json': [
    'fr:ceci:pronoun',
    'fr:cela:pronoun',
    'fr:celui-ci:pronoun',
    'fr:celui-la:pronoun',
    'fr:celle-ci:pronoun',
    'fr:celle-la:pronoun',
    'fr:ceux-ci:pronoun',
    'fr:ceux-la:pronoun',
    'fr:celles-ci:pronoun',
    'fr:celles-la:pronoun'
  ],
  'pronouns/indefinite.json': [
    'fr:chacun:pronoun',
    'fr:chacune:pronoun',
    'fr:quelqu-un:pronoun',
    'fr:aucun-p:pronoun',
    'fr:certains:pronoun',
    'fr:certaines:pronoun',
    'fr:meme-p:pronoun',
    'fr:autre-p:pronoun',
    'fr:tous-p:pronoun',
    'fr:toutes-p:pronoun',
    'fr:quiconque:pronoun',
    'fr:plusieurs:pronoun',
    'fr:tout:pronoun'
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

if (selectedIds.length !== 58) {
  throw new Error(`Expected 58 selected entries, found ${selectedIds.length}`);
}

const targetEntries = new Map();
for (const [relativePath, ids] of Object.entries(GROUPS)) {
  const targetPath = path.join(ROOT, 'vocabulary', 'fr', 'a1', relativePath);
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
  const targetPath = path.join(ROOT, 'vocabulary', 'fr', 'a1', relativePath);
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, `${JSON.stringify(entries, null, 2)}\n`);
}
fs.writeFileSync(SOURCE, `${JSON.stringify(remainingEntries, null, 2)}\n`);

console.log(`Moved ${selectedIds.length} entries`);
console.log(`Remaining additional entries: ${remainingEntries.length}`);
