# Number Eight Wire status
_Last updated: 2026-12-05 by Claude (scheduled run)_

## Goal
A welcoming daily New Zealand trivia road trip: seven questions, native wildlife rewards and an illustrated journey around New Zealand or overseas, easy to start and usable on phones.

## Plan
- [x] First playable release: daily and practice games, saves, timers, typo suggestions ([PLAN.md](PLAN.md), PR #1)
- [x] Illustrated maps, route milestones and travel modes for Australia, Japan and the UK ([VISUALS-PLAN.md](VISUALS-PLAN.md), [TRAVEL-PLAN.md](TRAVEL-PLAN.md))
- [x] GitHub Pages workflow: checks on PRs, deploys from `main`
- [ ] Publish the first release: merged and deployed; live smoke test still to do (check)
- [ ] Review and expand the content: Māori spelling, citations, bigger easy pools (14 questions per country today)
- [ ] Receive online question suggestions: needs a hosted backend and a review workflow
- [ ] Release edge-case checks: NZ midnight rollover, clipboard failure, reduced motion, static submission fallback

## Done recently
- 2026-12-04: AI workflow added; Pages deployed again from `main`
- 2026-12-02: First release merged (PR #1) and deployed to GitHub Pages
- 2026-12-02: Roadmap, contributor guidance, accessibility and content notes added
- 2026-12-01: Trivia journeys with illustrated maps and travel modes built

## Left to do
- Next: play the live site at https://aerob0y.github.io/number-eight-wire/ on a phone and a desktop, and check assets load under the repo path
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
