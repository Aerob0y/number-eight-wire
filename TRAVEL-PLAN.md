# Travel update plan

## User goals
Make the game friendlier, turn wildlife into the moving traveller, visit other countries while retaining a New Zealand connection, animate departure flights, offer typo corrections, accept question suggestions, and start genuinely fresh games.

## Product decisions
- Keep seven questions and the existing scoring. Default new games to an Easy question pool; offer the existing Challenge pool as an option. No change to already saved games.
- Destinations: New Zealand, Australia, Japan and United Kingdom. Overseas games alternate 4 NZ + 3 destination questions and 3 NZ + 4 destination questions. Label each question's country.
- Daily remains deterministic. “Play new game” always creates a fresh practice journey with a persistent increasing seed, without overwriting the daily game or its streak. Pin question IDs in new saves and validate them.
- Use destination-appropriate coastlines and five route stops. Keep game kilometres explicitly fictional. The most recently earned animal replaces the dot marker and travels along the gold route. At departure use a small kiwi/traveller until a reward is earned.
- New overseas games show a short flight from NZ on an overview map before the first question timer starts. Include Skip flight and reduced-motion behaviour. A restored active game does not replay the flight.
- Typo suggestions appear after a wrong submission, including transposed letters and a mistyped first letter. Show at most three plausible choices; selecting one confirms the answer. Never silently award a fuzzy match.
- “Suggest a question” collects destination, category, prompt, scope, at least two answers and a reference URL. No personal details required. Validate client and server, save to a moderation inbox, acknowledge success only after durable storage. Never insert unreviewed content into live games. Static deployments without the endpoint offer an explicitly labelled local draft/export fallback.

## Contracts and ownership — Terra 5.6
1. Engine agent: src/engine.js, src/save-validation.js, tests/travel.test.js. Export journeyForGame(game). Extend createGame options {destinationId='nz',difficulty='easy',seed=0}; new v3 games pin questionIds, destinationId, difficulty and seed. Legacy v1/v2 games continue to resolve their original selection. Export getAnswerSuggestions(question,text) for confirmed fuzzy matches. Use travel-data exports below. Daily/new-game UI remains separate.
2. Content agent: src/travel-data.js and TRAVEL-CONTENT.md. Exports DESTINATIONS (array of {id,name,center:[lon,lat],route:{id,name,country,landmarks:[{name,km,lon,lat}]}}), EASY_NZ_QUESTIONS (>=14), TRAVEL_QUESTIONS (>=14 per overseas country). Question schema same as existing plus country='nz'|'au'|'jp'|'uk', difficulty='easy'; unique IDs easy-/au-/jp-/uk-. Include >=2 distinct answers each, one100km answer, complete and explicitly bounded answer sets, friendly commonly known prompts, aliases, source URLs. Do not copy existing105. Two questions/category where possible. Destinations may route Auckland-Wellington-Christchurch-Queenstown-Bluff; Sydney-Canberra-Melbourne-Adelaide-Uluru; Tokyo-Fuji-Kyoto-Osaka-Hiroshima; London-Bath-Cardiff-Liverpool-Edinburgh. Milestones0,120,280,450,700. Do not edit original bank.
3. UI/map agent: src/app.js, src/styles.css, src/journey-map.js, src/map.css, optional flight.js/css. Integrate destination/difficulty controls, fresh seed persistence, flight, animal traveller, country labels, typo choices. Use journeyForGame and createGame contract. Parent adds world coast asset and submission widget; avoid those files. Flight must not consume question time. Preserve daily and practice slots.
4. Parent: planning, integration review, question-submission widget + endpoint, country coastline data, docs, final testing and fixes. Register submission UI as standalone component after main game init, avoid conflicting app edits. Review agents' work rather than assuming success.

## Acceptance checks
- Existing saves continue and old daily question selection stays fixed. New destination games have exactly7 unique questions and correct NZ/local split. Easy mode uses only easy data.
- Repeated fresh games use different selections; refresh resumes pinned selection. Daily streak untouched by practice.
- Destination route landmarks/projected coast correct; wildlife moves; wrong answers do not move it; restored state snaps; reduced motion avoids travel animation.
- Flight skips/finishes exactly once, starts timer afterwards; switching home cancels it.
- Typos incl first-letter mistake/transposition suggest without auto-scoring; short/unrelated guesses do not expose the bank.
- Submission validation, size/rate limits, append-only durable file outside public routes, no unpublished content rendered as HTML; clear failure/local fallback.
- Tests/build pass; desktop/mobile previews checked, console errors checked. No deployment or push required by this request.
