# A1 numbers content review (2026-12-26)

Scope: the 1,724 A1 entries in the `numbers` theme, plus the 14 Ordinal and 14 Quantities decks (140 and 175 cards). The review asked three questions for every definition and example: is the vocabulary at A1, is the grammar at A1, and is the situation suitable for an adult learner?

## What was checked

- `npm run audit:content` for above-level content words, unknown-heavy strings and long sentences.
- A manual pass over every Ordinal and Quantities card.
- A search of all A1 numbers examples for school and child contexts.
- A definition pass for grammar metalanguage (`countable`, `uncountable`, `determiner`, `quantifier`, `Nomen`, `Nominativ`, `որոշիչ`, `განსაზღვრება`, `билгеләүче`, `аныҡлаусы`, `кӑтартакан`, `Ger-kementiñ`).

The content audit reports no above-level string for an A1 numbers entry after the fixes. It still reports repository-wide issues outside this scope.

## Fixed

### Grammar

- `en:a-few` — restored the missing article: “There are a few apples in the basket.”
- `it:ottavo` — restored the article before the vowel: “È l'ottavo giorno della settimana.”
- `de:kein` and `de:wenige` — replaced perfect-tense school examples with present-tense adult examples.
- `fr:plus` — replaced the inaccurate definition “Un mot pour une quantité grande” with “Mot qui indique une quantité supérieure.”

### Adult situations

- 52 Quantities examples used pupils, students, classes, lessons or children. They now use people, friends, work, time, travel or everyday places.
- 12 counting examples used a child as the subject. They now use a person, a man or people.
- A search for school and child markers across all A1 numbers examples now returns zero.

### Lexical level of definitions

- The four English quantity definitions that used `countable` / `uncountable` now use “people or things” and “something”.
- Quantities definitions in Armenian, Bashkir, Breton, Chuvash, Georgian and Tatar were reduced from grammar terminology to short A1 descriptions.
- German `kein` / `keine` definitions now say “Wörter” instead of “Nomen”.

## Remaining review items

- The Quantities deck is labelled A1, but 40 of its 175 cards are entries whose own `level` is A2: English 11, French 3, Spanish 2, Italian 4, Portuguese 3, Russian 6, Greek 7, Armenian 2, Bashkir 1, Tatar 1. Their examples were made adult-neutral, but the deck cannot be strictly A1 without splitting it or releveling those entries. This needs an editorial decision.
- The Ordinal decks (A2) are deliberately regular: each language uses one repeated sentence pattern, such as “This is the first day of the week.” They are adult-neutral and grammatically simple, but not varied. A native reviewer may want more varied contexts.
- `tt:kim` still has the elliptical example “Бу ким түгел.” (“This is not less.”). It is grammatical but needs a native check for naturalness.
- Definitions of function words necessarily mention grammatical gender or position in some languages. The A1 numbers decks no longer use `determiner` / `quantifier` jargon, but the wider dictionary still does for grammar entries outside this scope.
- The repository-wide content audit still reports 3,403 above-level strings and 15,709 unknown-heavy strings outside the A1 numbers scope.

## Verification

- `npm run build` — pass
- `npm run validate` — pass
- `npm run audit:content` — pass, 0 definitions containing the headword
- `npm run build:quality-report` — 0 findings
- A1 numbers school/child marker search — 0
- `reports/quality.json` — 0 findings, 0 new
