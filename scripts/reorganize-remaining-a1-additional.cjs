#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const TODAY = '2026-12-28';

const LANG_GROUPS = {
  hy: {
    'question-words.json': [
      'hy:ov:pronoun',
      'hy:vory:pronoun',
      'hy:vortegh:adverb',
      'hy:erb:adverb',
      'hy:inchou:adverb',
      'hy:inchpes:adverb',
      'hy:vor:determiner',
      'hy:inch:determiner'
    ],
    'pronouns/personal.json': [
      'hy:yes:pronoun',
      'hy:du:pronoun',
      'hy:na:pronoun',
      'hy:menk:pronoun',
      'hy:duk:pronoun',
      'hy:nrank:pronoun'
    ],
    'pronouns/possessive.json': [
      'hy:im:pronoun',
      'hy:ko:pronoun',
      'hy:nra:pronoun',
      'hy:mer:pronoun'
    ],
    'pronouns/demonstrative.json': [
      'hy:ays:pronoun',
      'hy:ayn:pronoun'
    ]
  },
  it: {
    'question-words.json': [
      'it:cosa:pronoun',
      'it:chi:pronoun',
      'it:dove:pronoun',
      'it:quando:adverb',
      'it:perche:conjunction',
      'it:come:adverb',
      'it:quanto:pronoun',
      'it:quale:pronoun',
      'it:che:pronoun'
    ],
    'pronouns/personal.json': [
      'it:io:pronoun',
      'it:tu:pronoun',
      'it:lui:pronoun',
      'it:lei:pronoun',
      'it:noi:pronoun',
      'it:voi:pronoun',
      'it:loro:pronoun'
    ],
    'pronouns/demonstrative.json': [
      'it:questo:pronoun',
      'it:quello:pronoun'
    ],
    'pronouns/possessive.json': [
      'it:mio:pronoun',
      'it:tuo:pronoun',
      'it:nostro:pronoun',
      'it:suo:pronoun',
      'it:vostro:pronoun'
    ],
    'pronouns/indefinite.json': [
      'it:qualcosa:pronoun',
      'it:nulla:pronoun'
    ]
  },
  ka: {
    'question-words.json': [
      'ka:romeli:pronoun',
      'ka:ramdeni:pronoun',
      'ka:ratom:adverb',
      'ka:rogor:adverb'
    ],
    'pronouns/personal.json': [
      'ka:me:pronoun',
      'ka:shen:pronoun',
      'ka:is:pronoun',
      'ka:chven:pronoun',
      'ka:tkven:pronoun',
      'ka:isini:pronoun'
    ],
    'pronouns/demonstrative.json': [
      'ka:es:pronoun'
    ],
    'pronouns/possessive.json': [
      'ka:sakutari:pronoun'
    ],
    'pronouns/indefinite.json': [
      'ka:qvela:pronoun',
      'ka:raime:pronoun',
      'ka:raghats:pronoun',
      'ka:vinme:pronoun',
      'ka:zogierti:pronoun'
    ]
  },
  pt: {
    'question-words.json': [
      'pt:o-que:pronoun',
      'pt:qual:determiner'
    ],
    'pronouns/personal.json': [
      'pt:eu:pronoun',
      'pt:tu:pronoun',
      'pt:ele:pronoun',
      'pt:ela:pronoun',
      'pt:nos:pronoun',
      'pt:eles:pronoun'
    ],
    'pronouns/possessive.json': [
      'pt:meu:pronoun',
      'pt:teu:pronoun'
    ],
    'pronouns/demonstrative.json': [
      'pt:isto:pronoun',
      'pt:isso:pronoun'
    ]
  },
  ru: {
    'question-words.json': [
      'ru:chto:pronoun',
      'ru:kto:pronoun',
      'ru:gde:pronoun',
      'ru:kogda:pronoun',
      'ru:pochemu:pronoun',
      'ru:kak:pronoun',
      'ru:skolko:pronoun',
      'ru:kakoi:pronoun',
      'ru:chei:pronoun',
      'ru:komu:pronoun',
      'ru:kotoryy:pronoun'
    ],
    'pronouns/personal.json': [
      'ru:ya:pronoun',
      'ru:ty:pronoun',
      'ru:on:pronoun',
      'ru:ona:pronoun',
      'ru:my:pronoun',
      'ru:vy:pronoun',
      'ru:oni:pronoun'
    ],
    'pronouns/demonstrative.json': [
      'ru:etot:pronoun',
      'ru:tot:pronoun'
    ],
    'pronouns/possessive.json': [
      'ru:moi:pronoun',
      'ru:tvoi:pronoun',
      'ru:nash:pronoun'
    ],
    'pronouns/indefinite.json': [
      'ru:neskolko:pronoun'
    ]
  },
  tt: {
    'question-words.json': [
      'tt:kem:pronoun',
      'tt:kayda:adverb',
      'tt:kaychan:adverb',
      'tt:nicek:adverb',
      'tt:nicha:adverb',
      'tt:ni-ochen:phrase',
      'tt:kaisy:determiner'
    ],
    'pronouns/personal.json': [
      'tt:min:pronoun',
      'tt:sin:pronoun',
      'tt:ul:pronoun',
      'tt:bez:pronoun',
      'tt:sez:pronoun',
      'tt:alar:pronoun'
    ],
    'pronouns/indefinite.json': [
      'tt:kayber:pronoun'
    ]
  }
};

const EXPECTED_COUNTS = {
  hy: 20,
  it: 25,
  ka: 17,
  pt: 12,
  ru: 24,
  tt: 14
};

for (const [lang, groups] of Object.entries(LANG_GROUPS)) {
  const source = path.join(ROOT, 'vocabulary', lang, 'a1', 'additional.json');
  const sourceEntries = JSON.parse(fs.readFileSync(source, 'utf8'));
  const sourceById = new Map(sourceEntries.map((entry) => [entry.id, entry]));
  const selectedIds = [];
  const targetEntries = new Map();

  for (const [relativePath, ids] of Object.entries(groups)) {
    const targetPath = path.join(ROOT, 'vocabulary', lang, 'a1', relativePath);
    if (fs.existsSync(targetPath)) {
      throw new Error(`Target already exists: ${lang}/${relativePath}`);
    }
    targetEntries.set(relativePath, ids.map((id) => {
      if (selectedIds.includes(id)) {
        throw new Error(`Duplicate selected ID: ${id}`);
      }
      selectedIds.push(id);
      if (!sourceById.has(id)) {
        throw new Error(`Missing source ID: ${id}`);
      }
      return { ...sourceById.get(id), updated: TODAY };
    }));
  }

  if (selectedIds.length !== EXPECTED_COUNTS[lang]) {
    throw new Error(`Expected ${EXPECTED_COUNTS[lang]} ${lang} entries, found ${selectedIds.length}`);
  }

  const selectedSet = new Set(selectedIds);
  const remainingEntries = sourceEntries.filter((entry) => !selectedSet.has(entry.id));
  if (remainingEntries.length !== sourceEntries.length - selectedIds.length) {
    throw new Error(`Selected entry count does not match ${lang} source reduction`);
  }

  for (const [relativePath, entries] of targetEntries) {
    const targetPath = path.join(ROOT, 'vocabulary', lang, 'a1', relativePath);
    fs.mkdirSync(path.dirname(targetPath), { recursive: true });
    fs.writeFileSync(targetPath, `${JSON.stringify(entries, null, 2)}\n`);
  }
  fs.writeFileSync(source, `${JSON.stringify(remainingEntries, null, 2)}\n`);

  console.log(`${lang}: moved ${selectedIds.length}, remaining ${remainingEntries.length}`);
}
