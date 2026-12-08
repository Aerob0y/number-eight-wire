# Number Eight Wire status
_Last updated: 2026-12-08 by Claude_

## Goal
A welcoming daily New Zealand trivia road trip: seven questions, native wildlife rewards and an illustrated journey around New Zealand or overseas, easy to start and usable on phones.

## Plan
- [x] First playable release: daily and practice games, saves, timers, typo suggestions ([PLAN.md](PLAN.md), PR #1)
- [x] Illustrated maps, route milestones and travel modes for Australia, Japan and the UK ([VISUALS-PLAN.md](VISUALS-PLAN.md), [TRAVEL-PLAN.md](TRAVEL-PLAN.md))
- [x] GitHub Pages workflow: checks on PRs, deploys from `main`
- [ ] Publish the first release: merged and deployed; live smoke test still to do (check)
- [ ] Review and expand the content: Māori spelling, citations, bigger easy pools (14 questions per country today). Automated content lint in review (#9)
- [ ] Receive online question suggestions: needs a hosted backend and a review workflow
- [ ] Release edge-case checks: NZ midnight rollover, clipboard failure, reduced motion, static submission fallback

## Done recently
- 2026-12-08: Content lint added to `npm run check` and `npm test`: duplicate IDs and prompts, duplicate answers, clashing aliases, generic source links, missing macrons (#9, in review)
- 2026-12-07: Improvement plan written ([plan](docs/plans/game-improvements.md)); 15 issues filed as `ai:backlog`
- 2026-12-04: AI workflow added; Pages deployed again from `main`
- 2026-12-02: First release merged (PR #1) and deployed to GitHub Pages
- 2026-12-02: Roadmap, contributor guidance, accessibility and content notes added
- 2026-12-01: Trivia journeys with illustrated maps and travel modes built

## Left to do
- Next: stop the daily game repeating questions (#4) and add Easy NZ questions (#5). Today the daily draws 7 of only 14 Easy NZ questions, so most days share 3 to 4 questions with the day before
- Then: play the live site on a phone and a desktop (#13)
- Then: replace the 33 generic source links allow-listed in `scripts/content-lint-allow.mjs` (#8)
- Then: editorial review of the 161 questions, then add easy questions for each country
- Then: choose a backend for online suggestions
- Then: manual checks of the release edge cases above

## Blockers and decisions for Michael
- Choose where online question suggestions should be stored (the site is static, so it needs a separate backend).
- The README roadmap still says PR #1 is awaiting merge; it was merged on 2 December (check and update the README).

## Screenshots
![Start screen](docs/status/start.png)
![A question round](docs/status/question.png)
![Phone view](docs/status/phone.png)
