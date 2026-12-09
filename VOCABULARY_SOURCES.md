# YKI vocabulary expansion

The YKI bank contains **5,000 distinct normalized Finnish entries**: 609 existing entries, preserved in their original order with their original storage keys, and 4,391 additions. Some existing entries are expressions. Multiple meanings of one headword stay on one card. The Daily Finns Word bank is unchanged.

This is a broad vocabulary bank for progressing toward B2, including necessary everyday foundations. It is not an official CEFR-graded word list or a guarantee of passing YKI. The Finnish National Agency for Education identifies intermediate YKI grade 4 with B2: https://www.oph.fi/en/education-and-qualifications/selecting-right-yki-test-test-days

## Sources and licenses

1. **User-supplied Sanastot.pdf**, https://drive.google.com/file/d/1u0HGNqTA7SSYQJ0LzWbRtz7WNRila64x/view
   - 283 pages. Pages 110–247 required OCR; pages 248–283 repeat the earlier uTalk section.
   - 3,227 new headwords were selected from extracted PDF candidates and checked against dictionary headwords and the news-frequency list.
   - Malformed OCR, unconfirmed spellings, full-sentence entries, proper names and lower-priority specialist words were not used to fill the target. No attempt is made to reproduce every entry from the PDF.
   - The PDF itself is not redistributed. The import uses headwords; meanings, examples and inflections come from the separately licensed dictionary below, with learner-oriented corrections.

2. **English Wiktionary contributors, via Kaikki.org / Wiktextract**, https://kaikki.org/dictionary/Finnish/
   - Dump dated 2026-10-01, extracted 2026-10-30; downloaded 2026-12-09.
   - Source: https://kaikki.org/dictionary/Finnish/kaikki.org-dictionary-Finnish.jsonl.gz
   - License: **Creative Commons Attribution-ShareAlike 4.0**, https://creativecommons.org/licenses/by-sa/4.0/
   - Individual headword and contributor histories: `https://en.wiktionary.org/wiki/<Finnish headword>` and that page's History tab.
   - Adaptations: selected headwords and senses; shortened definitions; removed grammatical boilerplate; corrected ambiguous learner meanings; selected short translated examples and positive present-tense forms; mapped conjugation templates to the six learner verb types; assigned learning categories.
   - The **imported vocabulary dataset** (`ykiImported` in `index.html`) and its adaptations are distributed under **CC BY-SA 4.0**. This does not relicense the existing app or its other content.
   - 1,111 additions include a translated example, and 831 include all six present-tense personal forms. Examples and forms are omitted where not available rather than fabricated. Negative verb `ei` is not assigned an ordinary verb type.

3. **Daniel Radice, Yle Uutisten taajuussanakirja**, https://github.com/danradice/yle-uutiset-taajuussanakirja
   - Source: `frequency_dicts/taajuussanakirja_top10000.tsv`, downloaded 2026-12-09.
   - License: **Creative Commons Attribution 4.0**, https://creativecommons.org/licenses/by/4.0/
   - Used to prioritize PDF headwords and select 1,164 additional frequent headwords. Frequency is a selection aid, not a CEFR classification. No Yle news article text is reproduced.

`vocabulary-manifest.json` records source page numbers, frequency ranks and SHA-256 checksums. PDF page numbers refer to the physical PDF pages, beginning at 1. Source matches are automated extraction evidence, not a claim of manual verification of every page or word.

## Integration and validation

- Append to the existing vocabulary-data pipeline; do not reorder or replace the original words, examples, grammar content or saved keys.
- Deduplicate by NFC-normalized, trimmed, Finnish-lowercased headword. Preserve separate meanings on a single card.
- Reuse the existing cards, filters, flashcards, quizzes, speech and conjugation display. No CSS or unrelated app content changed.
- Cache the static word pools and deduplicate in linear time so the larger bank does not repeat quadratic work on every action.
- Run `node --test tests/vocabulary.test.cjs` for data, grammar-filter, quiz, stable-key and duplicate checks.
- Browser checks also covered the 5,000-card list, all six verb-type filters, flashcard flipping, a complete quiz, saved progress, the unchanged daily bank and mobile layout. The initial local full-bank render took approximately 650 ms on the test machine; timing varies by device.
