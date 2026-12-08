# Game improvement plan

_Created 2026-12-07 by Claude. Issues are labelled `ai:backlog`; move them to `ai:current` when you want them worked._

## Goal

Keep the daily game fresh and trustworthy for regular players, then make it easier to share, install and contribute to. Content quality and reliable play come before new features, as the README already says.

## What prompted this

- **The daily game repeats a lot.** The daily journey now draws 7 random questions from the 14-question Easy NZ pool each day (`createGame` with `difficulty: 'easy', seed: 0`). Across December 2026, 2 to 5 of each day's questions were also in the previous day's set. (The 2 Dec review's "repeats every 15 days" finding was about the older v1/v2 rotation, which now only serves old saves.)
- **Challenge questions never appear in the daily**, only in practice.
- **Several sources are generic homepages** (e.g. `japan.travel/en`, `pmc.gov.au/honours-and-symbols`, `australia.com/en`).
- **No Māori-language or local editorial review yet.**
- **The live site can't receive suggestions**, only offer a draft download.
- **README and PUBLISHING.md still say PR #1 isn't merged.** It was merged on 2 Dec and the site is live.

## Approach

Fix the daily selector first, because more questions alone won't stop day-to-day overlap. Then grow the Easy NZ pool so a no-repeat cycle lasts weeks, not days. Add an automated content lint so later content batches stay clean, and prepare a review pack so the human editorial pass is quick. After that, polish the release and add low-cost player features that don't need a backend.

## Milestones

### 1. Daily freshness
- [x] Stop the daily game repeating questions from recent days (#4, high priority; PR open)
- [ ] Add 20 Easy NZ questions, batch 1 (#5, high priority)
- [ ] Add 20 Easy NZ questions, batch 2 (#6): in review, PR open
- [ ] Make the daily journey get harder towards the end (#7)

### 2. Content quality
- [ ] Replace generic source links with answer-specific citations (#8)
- [ ] Add automated content checks to `npm run check` (#9)
- [ ] Prepare a Māori-language and local editorial review pack (#10, needs a human reviewer)
- [ ] Grow the Australia, Japan and UK question pools (#11)

### 3. Release polish
- [ ] Bring the README roadmap and PUBLISHING.md up to date (#12, high priority, quick)
- [ ] Smoke-test the live site and release edge cases (#13)
- [ ] Run an accessibility pass on the game screens (#14)

### 4. Players and sharing
- [ ] Let players send question suggestions from the live site via a GitHub issue form (#15)
- [ ] Improve the results share text (#16)
- [ ] Make the game installable on phones (#17)

### 5. Later options
- [ ] Add a daily archive to replay past days (#18)

Still out of scope until there's a backend: accounts, cross-device saves, leagues, measured answer popularity and server-side answer checking.

## Suggested order

#12 → #4 → #5 → #9 → #8 → #6 → #7 → #10 → #13 → then the rest as wanted. #4 and #5 should both land before about mid-December, when regular players will start noticing repeats.

## Decisions for Michael

- Who can do the Māori-language and local review (#10)?
- Is a GitHub account an acceptable requirement for online suggestions (#15)? If not, a hosted form or backend is needed.
