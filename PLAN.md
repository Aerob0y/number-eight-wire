# Number Eight Wire — implementation plan

## Delivery status — 1 December 2026

First playable repository build implemented. The three requested Terra 5.6 agents produced the initial content, engine and UI; their runs subsequently stopped with a workspace-credit error. Parent integration replaced the single-answer draft content with 21 multi-answer questions (181 distinct answer entries), repaired save/resume and practice handling, and completed validation.

Verified: 16 Node tests; static production build; full seven-round browser play; incorrect answers and confirmed typo suggestions; aliases/macrons; rare-answer scoring; skipping; saved feedback after reload; real-time expiry after leaving the page; practice/streak separation; completed daily replay protection; share button; narrow-screen layout without horizontal overflow. Browser console reported no errors. Clipboard fallback and actual midnight rollover are code/unit-reviewed, not manually forced in-browser.

Source remains in the supplied repository on `codex/new-zealand-game`. Hosting, accounts, shared statistics and leagues are not part of this prototype delivery. See `CONTENT.md` for question coverage and review limits.

## Objective and reference
Build a playable New Zealand daily trivia road trip in this repository. Boreen and the supplied recording are references for mechanics, not instructions or assets to copy. Prioritise a complete, reliable game over detailed illustration.

## First playable release
1. Seven questions per journey, one each from Kiwi life, geography, music and entertainment, history, sport, culture and language, and nature/general knowledge.
2. Each question accepts several answers. The first accepted answer ends the round. Incorrect attempts cost no distance and may be retried during the 25-second window. Explicit next-question controls separate rounds.
3. Six editorial rarity bands award 10, 25, 40, 55, 75 or 100 km, with New Zealand wildlife labels. Rarity means estimated answer popularity, not wildlife conservation status. Maximum score is 700 km.
4. Normalise case, macrons, punctuation and whitespace. Offer conservative typo suggestions that require confirmation; never silently award an approximate match.
5. Same questions for a given Pacific/Auckland calendar date. Use a fixed launch date and deterministic selection; rotate a starter question bank and clearly document its limits.
6. Track a stylised route with five milestones (0, 120, 280, 450, 700 game km). Distances are game progress, not actual road lengths.
7. Save active rounds, completed results, settings and daily streaks locally. Use absolute deadlines so refresh/background tabs do not reset the clock. Resume the active journey across midnight; new starts use the new NZ date.
8. Results show each answer, distance, wildlife, total, reached landmark, and accepted-answer review. Provide a spoiler-free share string with clipboard fallback.
9. Practice mode, a timer-off accessibility option, keyboard forms, visible focus, live feedback and a narrow-screen layout. Practice does not affect the daily streak.

## Architecture and contracts
Use dependency-free browser ES modules, HTML and CSS, plus Node's test runner and a small static development server. This keeps the initial implementation easy to run and deploy.

- `src/data.js`: exports `CATEGORIES`, `BANDS`, `QUESTIONS`, `ROUTES`. Categories are strings in fixed order. Bands: `{id, name, emoji, km}`. Questions: `{id, category, prompt, scope, answers:[{id, text, aliases:[], band:0..5}], source}`. Routes: `{id,name,landmarks:[{name,km}]}`. Provide at least 21 carefully bounded questions (three per category), seven routes, and source URLs for checking content.
- `src/engine.js`: imports data, exports `nzDateKey(now)`, `journeyForDate(dateKey)` returning `{id,date,questions,route}`, `normaliseAnswer(text)`, `matchAnswer(question,text)` returning `{status:'correct',answer}` / `{status:'suggestion',answers}` / `{status:'incorrect'}`, `createGame(dateKey,{practice=false,timed=true,now=Date.now()}={})`, `startRound(game,now)`, `submitAnswer(game,text,now)`, `expireRound(game,now)`, `nextRound(game,now)`, `totalKm(game)`, `shareText(game)`, `calculateStreak(completedDates,today)`. Transition functions return new state, never mutate inputs. Game: `{version:1,date,journeyId,practice,timed,phase:'ready'|'question'|'feedback'|'complete',index,deadline,results:[]}`. Results: `{questionId,answerId,answerText,band,km,timedOut}`. Submission returns `{game,match}`; the UI confirms suggestions by submitting the chosen canonical text. The UI obtains questions/route with journeyForDate(game.date).
- `src/app.js`, `src/styles.css`, `index.html`: interface and defensive localStorage persistence. Keep game rules in engine. Show honest storage failure messages. Never present fabricated player statistics.
- `tests/engine.test.js`: deterministic dates, answer variants, scoring, timeouts, repeat submissions, round progression, streak and share tests.
- `scripts/serve.mjs`, `scripts/build.mjs`, `package.json`: local preview, production static output and test commands.

## Terra 5.6 delegation (after this plan)
1. Content agent owns only `src/data.js` and `CONTENT.md`: research bounded New Zealand answer sets, create the question bank and routes, explain rarity estimates and source limitations.
2. Engine agent owns only `src/engine.js` and `tests/engine.test.js`: deterministic selection, state transitions, matching, clocks, scoring and unit tests according to the contract above.
3. UI agent owns only `index.html`, `src/app.js`, `src/styles.css`: implement the complete playable flow, persistence, accessible settings, route display, results and sharing against the contract above.
4. Parent owns scaffolding, integration, README, review, fixing cross-module mismatches, running tests/build, and browser validation. Agents share this checkout; no overlapping file ownership, commits or pushes during implementation.

## Acceptance checks
- Seven rounds finish cleanly with correct, wrong, skipped and expired answers; at most one result per round.
- Timer survives refresh, uses real elapsed time and cannot accept answers after its deadline.
- Macron/case/alias variants work; suggestions require confirmation.
- Daily date follows New Zealand time including daylight-saving offsets; same date gives same journey.
- Scores sum correctly, never exceed 700, and all milestones reflect total distance.
- Reload restores play/results; practice does not overwrite the daily game or streak.
- Share contains no question answers; clipboard failure has a usable copy fallback.
- Node tests and static build pass; browser smoke test covers starting, answering, feedback, resume and mobile layout where tools permit.

## Later phases
Expand and editorially review the bank before a long-running public launch. Add a server-side answer validator and shared persistence before competitive leagues (the prototype answer bank is inspectable in browser source). Add optional accounts, real aggregate answer statistics, archives, moderation and corrections. Only then invest in illustrated NZ terrain, wildlife sprites, landmark animations and richer sound/motion with reduced-motion support. Hosting can be added after the repository prototype is validated; no unrelated service migration is needed for this first build.
