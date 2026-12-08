# Number Eight Wire

A New Zealand trivia road trip, inspired by [Boreen](https://boreen.ie/), with original artwork and questions. Seven rounds, native wildlife rewards, and an animated journey through New Zealand or overseas.

## Direction and current status

The goal is an approachable daily trivia game with Kiwi roots: discover places and wildlife, earn distance through knowledge, and take fresh practice trips at home or abroad. Keep the game easy to start, usable on phones, and forgiving of spelling mistakes. Overseas journeys retain roughly equal NZ and destination content.

This is the current roadmap, updated **8 December 2026**. The first release ([PR #1](https://github.com/Aerob0y/number-eight-wire/pull/1)) was merged on 2 December 2026. The Pages workflow deploys every merge to `main` to [https://aerob0y.github.io/number-eight-wire/](https://aerob0y.github.io/number-eight-wire/). [STATUS.md](STATUS.md) is the short project summary; the detailed backlog is the [game improvement plan](docs/plans/game-improvements.md), with one GitHub issue per task.

### Completed

- First release merged and deployed to GitHub Pages; PRs are checked and merges to `main` are published automatically.
- Seven-round daily and practice games, six wildlife scoring bands, results, sharing and local streaks.
- Saved-game validation and compatibility, absolute timers, timer-off play, aliases/macrons and confirmed typo suggestions.
- Illustrated NZ and overseas maps, route milestones, moving wildlife rewards, departure flights and reduced-motion handling.
- NZ, Australia, Japan and UK destinations, mixed-country questions, Easy/Challenge selection and fresh seeded practice games.
- 161 questions: 105 Challenge and 56 Easy/travel (14 Easy NZ, plus 14 each for Australia, Japan and the UK).
- Question-suggestion form, validated local server inbox, and an honest draft/download fallback for static hosting.

The daily journey is a New Zealand game drawn from the **Easy NZ pool** (14 questions at this update). From 9 December 2026 it walks through the pool so no question repeats within `floor(pool / 7)` days (#4); with 14 questions that is only 2 days, so the pool is being grown (#5, #6). Challenge questions appear only in practice games.

### Next work, in priority order

The [game improvement plan](docs/plans/game-improvements.md) holds the full list and its issues. In short:

1. **Daily freshness.** The no-repeat daily schedule is done (#4). Next: add 40 Easy NZ questions in two batches (#5, #6), and make the daily get harder towards the end (#7).
2. **Content quality.** Answer-specific citations (#8), automated content checks in `npm run check` (#9), a Māori-language and local editorial review pack (#10), and bigger Australia, Japan and UK pools (#11).
3. **Release polish.** Keep these docs current (#12), smoke-test the live site and the release edge cases: NZ midnight rollover, clipboard failure, reduced motion and the static submission fallback (#13), and an accessibility pass (#14).
4. **Player features that need no backend.** Suggestions via a GitHub issue form (#15), better share text (#16), installing on phones (#17) and a daily archive (#18).

Receiving suggestions directly on the site still needs a persistent backend and a review workflow; only deliberately approved content enters a release.

### Later options, not committed release scope

Accounts and cross-device saves; real aggregate answer-popularity statistics; leagues and server-side answer validation; more destinations; richer landmark animation and optional sound. Competitive features require shared persistence and server-side validation first, because answers currently ship to the browser. Prioritise content quality and reliable play before these additions.

[AGENTS.md](AGENTS.md) contains contributor/agent guidance. [PLAN.md](PLAN.md), [VISUALS-PLAN.md](VISUALS-PLAN.md) and [TRAVEL-PLAN.md](TRAVEL-PLAN.md) preserve the design and implementation plans for earlier phases; their historical status sections are not the current backlog.

## Run locally

Requires Node.js 20.10 or newer. No packages or API keys are needed.

```sh
npm run dev
npm run check
npm test
npm run build
```

Open http://127.0.0.1:5173. Set `PORT` to use another port. The build copies the browser application to `dist/` for static hosting. The development server also supports the question-submission inbox; static hosting alone does not provide that API.

## Play

- Daily games use the date in `Pacific/Auckland` and draw seven questions from the Easy NZ pool, without repeating recent days. Saved daily games retain their original selection; practice never changes the streak.
- Choose New Zealand, Australia, Japan or the United Kingdom. Overseas games mix three or four NZ questions with four or three destination questions.
- Easy uses a separate introductory pool. Challenge draws NZ questions from the original expanded bank; overseas questions remain introductory.
- **Play new game** creates a fresh seeded practice game. Resume continues the saved game. New games replace only the practice slot.
- Overseas games begin with a skippable flight. Question timing starts after landing; reduced-motion users skip the flight animation.
- A correct answer earns 10, 25, 40, 55, 75 or 100 km. The wildlife earned travels along the route. These bands are editorial familiarity estimates, not measured player statistics or conservation rankings.
- Wrong guesses cost nothing. Close spellings offer confirmation buttons; choosing a suggestion submits that answer. Case, macrons and common aliases are accepted.
- Timed rounds have absolute deadlines, including when a tab is hidden. Timer-free play is available for new games.
- Progress and drafts are stored in this browser; clearing site data removes them. There is no account/cloud sync.
- Game kilometres are scores. Routes are illustrated journeys, not driving directions or measured travel distances.

## Question suggestions

Choose **Suggest a question** on the home or results screen. Supply a country, category, question, scope, at least two distinct answers and a reference link. No contact information is required.

The local Node server accepts `POST /api/questions`, validates the payload and appends a pending-review record to `data/submissions/questions.jsonl`. This directory is ignored by Git and cannot be served through the public static routes. Read that file to review suggestions; approved content must be deliberately added to the question modules. Nothing is published automatically.

The endpoint limits body size and requests per IP, rejects cross-origin submissions, and confirms only after writing to disk. A public deployment needs a persistent writable data volume and the Node endpoint (or an equivalent hosted API). A static-only deployment offers a clearly labelled draft download instead of claiming successful submission. Drafts are retained locally when possible.

## Content and assets

The Challenge bank contains 105 questions across seven categories. The additional Easy/travel bank contains 56 questions: 14 NZ and 14 each for Australia, Japan and the UK. Each question records its scope and reference URL. The bank is finite; repeat play can revisit individual questions.

Coastlines use public-domain [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) data. Wildlife, terrain and landmark SVG artwork is original to this project. Fonts are requested from Google Fonts with system fallbacks. No Boreen source code, branding, illustrations or recordings are bundled.

See `TRAVEL-PLAN.md`, `VISUALS-PLAN.md`, `CONTENT.md`, and `TRAVEL-CONTENT.md` for design and editorial notes. Browser code is under `src/`, Node server/build helpers under `scripts/`, and automated checks under `tests/`.

## Prototype boundaries

This is a playable prototype, published on GitHub Pages; see the dated status above for release progress. Content still benefits from local editorial and Māori-language review before a public launch. Answers ship to the browser and saves are convenience storage, so this is not a tamper-proof competition platform. Accounts, leagues, measured answer popularity and a moderation dashboard are outside the current implementation.
