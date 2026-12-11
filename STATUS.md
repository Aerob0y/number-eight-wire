# Number Eight Wire status
_Last updated: 2026-12-11 by Claude_

## Goal
A welcoming daily New Zealand trivia road trip: seven questions, native wildlife rewards and an illustrated journey around New Zealand or overseas, easy to start and usable on phones.

## Plan
- [x] First playable release: daily and practice games, saves, timers, typo suggestions ([PLAN.md](PLAN.md), PR #1)
- [x] Illustrated maps, route milestones and travel modes for Australia, Japan and the UK ([VISUALS-PLAN.md](VISUALS-PLAN.md), [TRAVEL-PLAN.md](TRAVEL-PLAN.md))
- [x] GitHub Pages workflow: checks on PRs, deploys from `main`
- [ ] Publish the first release: merged and deployed; live smoke test still to do (check)
- [ ] Daily freshness: no-repeat daily schedule in review (#4); more Easy NZ questions next (#5)
- [ ] Review and expand the content: Māori spelling, citations, bigger easy pools (14 questions per country today)
- [ ] Receive online question suggestions: GitHub issue form in review (#15); a hosted backend only if a GitHub account is too much to ask
- [ ] Release edge-case checks: NZ midnight rollover, clipboard failure, reduced motion, static submission fallback

## Done recently
- 2026-12-11: Suggestion form now asks for difficulty and a specific source page; the site footer links straight to the GitHub form (#15, PR #31)
- 2026-12-08: Players on the live site can send question suggestions as a prefilled GitHub issue (needs a GitHub account; labelled `suggestion` for review). Draft download kept (#15, PR #31)
- 2026-12-08: Daily journey now walks through the Easy NZ pool with no repeats inside floor(pool / 7) days, from 9 December (#4, PR open)
- 2026-12-07: Improvement plan written ([plan](docs/plans/game-improvements.md)); 15 issues filed as `ai:backlog`
- 2026-12-04: AI workflow added; Pages deployed again from `main`
- 2026-12-02: First release merged (PR #1) and deployed to GitHub Pages
- 2026-12-02: Roadmap, contributor guidance, accessibility and content notes added
- 2026-12-01: Trivia journeys with illustrated maps and travel modes built

## Left to do
- Next: add Easy NZ questions (#5). With only 14, the new schedule can only promise 2 days without repeats, so the daily alternates between two sets of 7. Once #5 is merged, add a second era to `DAILY_SCHEDULE` in `src/engine.js` with the larger pool
- Then: play the live site on a phone and a desktop (#13)
- Then: editorial review of the 161 questions, then add easy questions for each country
- Then: review incoming `suggestion` issues
- Then: manual checks of the release edge cases above

## Blockers and decisions for Michael
- Review the daily schedule PR (#4). Its start date is 9 December; move it to the day after merging if you prefer.
- Online suggestions now go to GitHub issues labelled `suggestion` (#15). Decide whether needing a GitHub account is acceptable, or whether a hosted form is worth adding later.
- The README roadmap still says PR #1 is awaiting merge; it was merged on 2 December (check and update the README).

## Screenshots
![Start screen](docs/status/start.png)
![A question round](docs/status/question.png)
![Phone view](docs/status/phone.png)
