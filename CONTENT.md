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
- Run tests after changes. Structural tests catch collisions and missing data; they cannot prove factual correctness.
- Submitted questions enter a private pending-review JSONL inbox. They never become playable without editorial approval and a deliberate content update.

## Map attribution

src/assets/nz-coast.js and world-coasts.js derive from Natural Earth 1:50m country boundaries. world-overview.js derives from 1:110m boundaries. Source URLs are recorded in file headers. Natural Earth data is public domain: https://www.naturalearthdata.com/about/terms-of-use/ . Decorative symbols, route layout, wildlife and UI are original code-based artwork.
