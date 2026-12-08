# Content and editorial notes

There are 105 Challenge questions (15 per category), plus a separate introductory travel bank documented in TRAVEL-CONTENT.md. Challenge records are in src/data.js, questions-a.js, questions-b.js and questions-music.js. Each record contains a reference URL, bounded prompt/scope, canonical answers and aliases. Music entries use album titles, not lyrics or track-list reproduction.

Daily dates published before the expanded bank keep the original 21-question rotation. Legacy saves carry or infer a bank version; new travel games pin seven question IDs so refreshing cannot silently choose another set. Do not remove published question IDs or change answer IDs during a live game without a migration.

Sources include DOC, the Reserve Bank, Te Ara, NZ History, Statistics NZ, official sporting bodies, national tourism organisations, author/artist catalogues and museums. Historical cutoffs keep changing sets bounded. Scope describes criteria rather than giving away accepted answers. An independent editorial review remains useful before a public launch, particularly for language, taxonomy and cultural traditions.

The wildlife bands award 10/25/40/55/75/100 game km. They are editorial familiarity estimates, not real popularity measurements or conservation classifications. The original SVG artwork is stylised. Game routes are not real travel distances or road navigation.

## Contribution rules

- Prefer easy, unambiguous prompts and complete finite answer sets. Do not choose an arbitrary handful of examples from a larger valid set.
- Store synonyms and spelling variants as aliases of the same answer, never separate scoring options.
- Include familiar aliases and accept Māori macrons without requiring them in typing.
- Use a reference URL that supports the particular fact, and put any date or geographic limit in the question/scope.
- Never cite a home page or a section landing page. `tests/sources.test.js` fails on bare domains and on generic pages that were used before.
- Run tests after changes. Structural tests catch collisions and missing data; they cannot prove factual correctness.
- Submitted questions enter a private pending-review JSONL inbox. They never become playable without editorial approval and a deliberate content update.

## Questions with more than one source

Each question has one `source` link. Where that page does not cover every answer, the other pages are listed here.

- `a-culture-directions` (north, south, east, west, up, down): Te Aka Māori Dictionary entries for raki, tonga, rāwhiti, uru, runga and raro. The question links the entry for raki.
- `a-culture-question-words` (who, what, where, when, how, how many): Te Aka entries for wai, aha, hea, āhea, pēhea and e hia. The question links the entry for pēhea.
- `a-geo-si-lakes`: Meridian's hydro page covers the Waitaki power stations; Meridian's [Waitaki scheme page](https://www.meridianenergy.co.nz/power-stations/hydro/about-the-waitaki-hydro-scheme) names Lake Tekapo, Lake Pūkaki and Lake Waitaki.
- `b-sport-rwc-coaches`: the NZ Rugby Database coach list gives each head coach's years; match them to the Rugby World Cup years (1987 to 2023).
- `easy-nz-summer` and `easy-nz-winter`: NIWA uses meteorological seasons (summer December to February, winter June to August). The summer link explains the convention; the winter link is NIWA's Winter 2024 summary.
- `easy-nz-trees`: DOC's [pōhutukawa page](https://www.doc.govt.nz/nature/native-plants/pohutukawa/) is linked; rimu and kauri are on DOC's [rimu](https://www.doc.govt.nz/nature/native-plants/rimu/) and [kauri](https://www.doc.govt.nz/nature/native-plants/kauri/) pages.

## Map attribution

src/assets/nz-coast.js and world-coasts.js derive from Natural Earth 1:50m country boundaries. world-overview.js derives from 1:110m boundaries. Source URLs are recorded in file headers. Natural Earth data is public domain: https://www.naturalearthdata.com/about/terms-of-use/ . Decorative symbols, route layout, wildlife and UI are original code-based artwork.
