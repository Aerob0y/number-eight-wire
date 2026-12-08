# Number Eight Wire status
_Last updated: 2026-12-08 by Claude_

## Goal
A welcoming daily New Zealand trivia road trip: seven questions, native wildlife rewards and an illustrated journey around New Zealand or overseas, easy to start and usable on phones.

## Plan
- [x] First playable release: daily and practice games, saves, timers, typo suggestions ([PLAN.md](PLAN.md), PR #1)
- [x] Illustrated maps, route milestones and travel modes for Australia, Japan and the UK ([VISUALS-PLAN.md](VISUALS-PLAN.md), [TRAVEL-PLAN.md](TRAVEL-PLAN.md))
- [x] GitHub Pages workflow: checks on PRs, deploys from `main`
- [ ] Publish the first release: merged and deployed; live smoke test still to do (check)
- [ ] Daily freshness ([plan](docs/plans/game-improvements.md)): no-repeat schedule merged (#4); Easy NZ batches 1 and 2 (#5, #6) in review
- [ ] Review and expand the content: Māori spelling, citations, bigger country pools (14 questions each for Australia, Japan and the UK)
- [ ] Receive online question suggestions: needs a hosted backend and a review workflow
- [ ] Release edge-case checks: NZ midnight rollover, clipboard failure, reduced motion, static submission fallback

## Done recently
- 2026-12-08: 20 more Easy NZ questions, batch 2 (#6), in review
- 2026-12-08: Daily journey walks through the Easy NZ pool with no repeats inside floor(pool / 7) days, from 9 December (#4, PR #20 merged)
- 2026-12-07: Improvement plan written ([plan](docs/plans/game-improvements.md)); 15 issues filed as `ai:backlog`
- 2026-12-04: AI workflow added; Pages deployed again from `main`
- 2026-12-02: First release merged (PR #1) and deployed to GitHub Pages
- 2026-12-02: Roadmap, contributor guidance, accessibility and content notes added
- 2026-12-01: Trivia journeys with illustrated maps and travel modes built

## Left to do
- Next: review and merge the Easy NZ batches (#5, #6). With both in, the pool is 54 questions; then add a `DAILY_SCHEDULE` era in `src/engine.js` with `poolSize: 54` from a future date, so the daily stops alternating between two sets of 7
- Then: play the live site on a phone and a desktop (#13)
- Then: editorial review of the questions, then add easy questions for each country
- Then: choose a backend for online suggestions

## Blockers and decisions for Michael
- Merge order for the Easy NZ batches: batch 1 (#5) first, then batch 2 (#6), which then needs a small rebase of its test counts.
- Choose where online question suggestions should be stored (the site is static, so it needs a separate backend).

## Screenshots
![Start screen](docs/status/start.png)
![A question round](docs/status/question.png)
![Phone view](docs/status/phone.png)
