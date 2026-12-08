# Number Eight Wire status
_Last updated: 2026-12-08 by Claude_

## Goal
A welcoming daily New Zealand trivia road trip: seven questions, native wildlife rewards and an illustrated journey around New Zealand or overseas, easy to start and usable on phones.

## Plan
- [x] First playable release: daily and practice games, saves, timers, typo suggestions ([PLAN.md](PLAN.md), PR #1)
- [x] Illustrated maps, route milestones and travel modes for Australia, Japan and the UK ([VISUALS-PLAN.md](VISUALS-PLAN.md), [TRAVEL-PLAN.md](TRAVEL-PLAN.md))
- [x] GitHub Pages workflow: checks on PRs, deploys from `main`
- [ ] Publish the first release: merged and deployed; edge cases checked on a local Pages-like build (#13); a quick live play on a phone still to do
- [ ] Daily freshness: no-repeat daily schedule in review (#4); more Easy NZ questions next (#5)
- [ ] Review and expand the content: Māori spelling, citations, bigger easy pools (14 questions per country today)
- [ ] Receive online question suggestions: needs a hosted backend and a review workflow
- [x] Release edge-case checks: NZ midnight rollover, clipboard failure, reduced motion, timer off, save/resume, static submission fallback (#13)

## Done recently
- 2026-12-08: Release edge cases checked in a browser against a Pages-like build: midnight rollover, clipboard failure, reduced motion, timer off, save/resume, static suggestion fallback (21 checks pass). Fixed the home map showing an old route instead of the daily’s, and the phone layout leaving the suggestion button over the last item (#13, PR open)
- 2026-12-08: Daily journey now walks through the Easy NZ pool with no repeats inside floor(pool / 7) days, from 9 December (#4, PR open)
- 2026-12-07: Improvement plan written ([plan](docs/plans/game-improvements.md)); 15 issues filed as `ai:backlog`
- 2026-12-04: AI workflow added; Pages deployed again from `main`
- 2026-12-02: First release merged (PR #1) and deployed to GitHub Pages
- 2026-12-02: Roadmap, contributor guidance, accessibility and content notes added
- 2026-12-01: Trivia journeys with illustrated maps and travel modes built

## Left to do
- Next: add Easy NZ questions (#5). With only 14, the new schedule can only promise 2 days without repeats, so the daily alternates between two sets of 7. Once #5 is merged, add a second era to `DAILY_SCHEDULE` in `src/engine.js` with the larger pool
- Then: a quick play of the live site on a phone (#13 checked everything else)
- Then: editorial review of the 161 questions, then add easy questions for each country
- Then: choose a backend for online suggestions
- Then: manual checks of the release edge cases above

## Blockers and decisions for Michael
- The live site couldn’t be opened from the cloud sandbox (github.io is blocked there). The same commit is deployed (Pages run for 58e59b8 succeeded), but give the live site a quick play on your phone (#13).
- Review the daily schedule PR (#4). Its start date is 9 December; move it to the day after merging if you prefer.
- Choose where online question suggestions should be stored (the site is static, so it needs a separate backend).
- The README roadmap still says PR #1 is awaiting merge; it was merged on 2 December (check and update the README).

## Screenshots
![Start screen](docs/status/start.png)
![A question round](docs/status/question.png)
![Phone view](docs/status/phone.png)
