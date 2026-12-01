# Illustrated journeys and 105 questions

## Direction
Turn the existing functional prototype into a full-screen New Zealand road-trip game. The reference recording supplies the interaction idea: a landscape stays visible behind the question, a golden route grows after a successful answer, the traveller moves, and wildlife rewards appear. Create original visuals; do not copy the reference assets.

## Map and animation
1. A persistent SVG map stage, with recognisable North, South and Stewart Island coastlines, ocean contours, forest clusters, Southern Alps, lakes, and small settlement details. Use muted forest greens, deep blue-green sea, cream labels and a warm gold route.
2. Locate all five landmarks for each existing route using shared geographic projection. Give landmarks illustrated symbols (lighthouse, city tower, mountain, lake/forest, harbour) and reached/upcoming states. Preserve existing route IDs and kilometre values.
3. Build the route as a line through geographic waypoints. Interpolate score along each segment using the five game-distance thresholds, not a single fraction of total path length. The 120/280/450/700-km thresholds must put the traveller at the corresponding named landmark.
4. Animate the gold trail and vehicle between old and new score on accepted-answer feedback. Use requestAnimationFrame with easing, bounded duration, and cancellation on a new update. No motion on wrong answers, skips, initial load or restored progress. Respect prefers-reduced-motion and retain text progress for accessibility.
5. Add six original wildlife SVG motifs for the score bands, ambient wildlife on the map, and a wildlife reward panel after answers. Show the final travelled route in results.

## Layout and interaction
- Desktop: map fills the viewport, compact brand/status at top, readable question or result card beside/over the map, clear answer field and timer. The geography is the main visual, not a tiny decorative card.
- Mobile: map and question controls both remain usable; compact map area above the card, readable labels, no horizontal overflow or form hidden by decorative content.
- Landing uses the same map with a route preview and strong start action. Do not start a timer until the player starts.
- Preserve daily/practice separation, saving, streaks, aliases, sharing and keyboard focus. Map DOM persists while question markup changes so movement can interpolate reliably.

## Content: 105 total questions
Retain the existing 21 questions and add 84: 12 per category, giving 15 per category. Split the new bank into two independent modules with 42 questions each (six per category per module). Every question must have at least five genuinely distinct accepted answers, not spelling variants; aliases stay within one answer. Require at least three rarity bands and one 100-km answer per question. Use bounded factual sets, meaningful NZ relevance, explicit scope and source URLs. Do not pad the bank with reversed or near-identical questions. Check factual sets and Māori spelling against reliable sources; note editorial limitations honestly.

## Delegation — Terra 5.6
- Map agent owns `src/journey-map.js` and `src/map.css`, plus optional `src/assets/` map assets. Export `createJourneyMap(host)`, returning `{update({route,km,band=null,animate=false}),destroy()}`. `update` accepts existing ROUTES objects; track previous route/score internally, never animate on route change, and clamp to 0..700. Also export `wildlifeIcon(bandIndex)` returning safe SVG markup and any pure projection/progress helpers suitable for tests. Do not edit app.js/data.js/index.html.
- Content A agent owns `src/questions-a.js` and `CONTENT-A.md`: 42 questions, six per category. Export `EXTRA_QUESTIONS_A`. IDs start `a-`. Import `makeQuestion` from `./question-schema.js` with signature `(id, categoryIndex, prompt, scope, sourceUrl, rows)`; rows are `[canonicalText, bandIndex, ...aliases]`.
- Content B agent owns `src/questions-b.js` and `CONTENT-B.md`: same contract, 42 complementary questions, export `EXTRA_QUESTIONS_B`, IDs start `b-`.
- Parent owns the UI redesign, schema helper, content merge, bank-version compatibility, test extensions, browser QA and final build. No overlapping file ownership, commits or pushes by agents.

## Verification
- Exactly 105 questions, 15/category; unique IDs/prompts, valid answer aliases/bands, 700-km maximum remains possible, sources recorded.
- Existing engine tests plus map interpolation at every landmark and boundaries.
- Save compatibility: preserve selection for already published dates and lock bank selection version for active saves rather than silently swapping questions under a player.
- Browser: landing/map visible, timed and untimed play, correct answer visibly moves traveller, wrong answer does not, route milestone position correct, reload does not replay animation, responsive form usable, reduced-motion code path supported.
- Run tests/build and review console errors. Deliver working local preview and updated documentation.
