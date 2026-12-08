# Number Eight Wire status
_Last updated: 2026-12-08 by Claude_

## Goal
A welcoming daily New Zealand trivia road trip: seven questions, native wildlife rewards and an illustrated journey around New Zealand or overseas, easy to start and usable on phones.

## Plan
- [x] First playable release: daily and practice games, saves, timers, typo suggestions ([PLAN.md](PLAN.md), PR #1)
- [x] Illustrated maps, route milestones and travel modes for Australia, Japan and the UK ([VISUALS-PLAN.md](VISUALS-PLAN.md), [TRAVEL-PLAN.md](TRAVEL-PLAN.md))
- [x] GitHub Pages workflow: checks on PRs, deploys from `main`
- [ ] Publish the first release: merged and deployed; live smoke test still to do (check)
- [ ] Daily freshness: no-repeat daily schedule (#4) and difficulty curve (#7) in review; more Easy NZ questions next (#5)
- [ ] Review and expand the content: Māori spelling, citations, bigger easy pools (14 questions per country today)
- [ ] Receive online question suggestions: needs a hosted backend and a review workflow
- [ ] Release edge-case checks: NZ midnight rollover, clipboard failure, reduced motion, static submission fallback

## Done recently
- 2026-12-08: Daily journey gets harder towards the end: rounds 1 to 4 Easy, 5 to 7 Challenge, from 12 December (#7, PR open, builds on #4)
- 2026-12-08: Daily journey now walks through the Easy NZ pool with no repeats inside floor(pool / 7) days, from 9 December (#4, PR open)
- 2026-12-07: Improvement plan written ([plan](docs/plans/game-improvements.md)); 15 issues filed as `ai:backlog`
- 2026-12-04: AI workflow added; Pages deployed again from `main`
- 2026-12-02: First release merged (PR #1) and deployed to GitHub Pages
- 2026-12-02: Roadmap, contributor guidance, accessibility and content notes added
- 2026-12-01: Trivia journeys with illustrated maps and travel modes built

## Left to do
- Next: add Easy NZ questions (#5). With only 14 and 4 Easy rounds a day, Easy questions come back every 3 days (Challenge ones every 35). Once #5 is merged, add a new era to `DAILY_SCHEDULE` in `src/engine.js` with the larger pool
- Then: play the live site on a phone and a desktop (#13)
- Then: editorial review of the 161 questions, then add easy questions for each country
- Then: choose a backend for online suggestions
- Then: manual checks of the release edge cases above

## Blockers and decisions for Michael
- Review the daily schedule PR (#4), then the difficulty curve PR (#7), which builds on it. Their start dates are 9 and 12 December; move them to the day after merging if you prefer.
- Choose where online question suggestions should be stored (the site is static, so it needs a separate backend).
- The README roadmap still says PR #1 is awaiting merge; it was merged on 2 December (check and update the README).

## Screenshots
![Start screen](docs/status/start.png)
![A question round](docs/status/question.png)
![Phone view](docs/status/phone.png)
