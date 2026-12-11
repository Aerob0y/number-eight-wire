# Number Eight Wire

A New Zealand trivia road trip, inspired by [Boreen](https://boreen.ie/), with original artwork and questions. Seven rounds, native wildlife rewards, and an animated journey through New Zealand or overseas.

## Direction and current status

The goal is an approachable daily trivia game with Kiwi roots: discover places and wildlife, earn distance through knowledge, and take fresh practice trips at home or abroad. Keep the game easy to start, usable on phones, and forgiving of spelling mistakes. Overseas journeys retain roughly equal NZ and destination content.

This is the current roadmap, updated **2 December 2026**. The first release is implemented on `codex/new-zealand-game` in [PR #1](https://github.com/Aerob0y/number-eight-wire/pull/1), which is ready for review but not yet merged at this update. The repository is public and GitHub Pages is configured for Actions; the first deployment awaits merge to `main`.

### Completed

- Seven-round daily and practice games, six wildlife scoring bands, results, sharing and local streaks.
- Saved-game validation and compatibility, absolute timers, timer-off play, aliases/macrons and confirmed typo suggestions.
- Illustrated NZ and overseas maps, route milestones, moving wildlife rewards, departure flights and reduced-motion handling.
- NZ, Australia, Japan and UK destinations, mixed-country questions, Easy/Challenge selection and fresh seeded practice games.
- 161 questions: 105 Challenge and 56 introductory/travel questions.
- Question-suggestion form, validated local server inbox, and an honest draft/download fallback for static hosting.
- PR checks and a Pages workflow that builds and deploys changes merged to `main`.

The latest implementation validation passed 30 automated tests, syntax checks for 26 JavaScript files, a static build and GitHub PR checks. Browser checks covered play, route movement, flights, typo confirmation, save/resume, responsive layouts and local submissions. This is a recorded baseline, not a substitute for checking subsequent changes.

### Next work, in priority order

1. **Publish the first release.** Review and merge PR #1, verify the Pages deployment, and smoke-test assets and gameplay under the repository URL. See [PUBLISHING.md](PUBLISHING.md) for deployment and rollback.
2. **Review and expand the content.** Check factual answer coverage, Māori spelling, regional wording and answer-specific citations. Expand the easy pools beyond 14 questions per country to reduce repetition. Keep rarity estimates clearly labelled as editorial.
3. **Receive online suggestions.** Choose and deploy a persistent backend compatible with the public site. Add a practical review/approve/reject/correct workflow; only deliberately approved content enters a release. The current local inbox is not an online moderation service.
4. **Finish release edge-case checks.** Manually exercise NZ midnight rollover, clipboard failure, reduced motion and the deployed static submission fallback. Some of these paths have code/test coverage but have not been manually verified end to end.

### Later options, not committed release scope

Accounts and cross-device saves; a browsable daily archive; real aggregate answer-popularity statistics; leagues and server-side answer validation; more destinations; richer landmark animation and optional sound. Competitive features require shared persistence and server-side validation first, because answers currently ship to the browser. Prioritise content quality and reliable play before these additions.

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

- Daily games use the date in `Pacific/Auckland`. Saved daily games retain their original selection; practice never changes the streak.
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

On the public GitHub Pages site, where the endpoint can't run, **Send via GitHub** opens a prefilled issue using the form in `.github/ISSUE_TEMPLATE/question-suggestion.yml`. Players need a GitHub account, and the issue is public. New suggestions get the `suggestion` label, which keeps them out of the `ai:` trays until Michael reviews them; nothing is published automatically. The draft download stays available as an alternative. The site footer also links straight to the blank form ([suggest a question](https://github.com/Aerob0y/number-eight-wire/issues/new?template=question-suggestion.yml)). The form asks for country, category, difficulty (Easy or Challenge), the question and its scope, the accepted answers and a specific source page; links to a bare homepage are rejected.

## Content and assets

The Challenge bank contains 105 questions across seven categories. The additional Easy/travel bank contains 56 questions: 14 NZ and 14 each for Australia, Japan and the UK. Each question records its scope and reference URL. The bank is finite; repeat play can revisit individual questions.

Coastlines use public-domain [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) data. Wildlife, terrain and landmark SVG artwork is original to this project. Fonts are requested from Google Fonts with system fallbacks. No Boreen source code, branding, illustrations or recordings are bundled.

See `TRAVEL-PLAN.md`, `VISUALS-PLAN.md`, `CONTENT.md`, and `TRAVEL-CONTENT.md` for design and editorial notes. Browser code is under `src/`, Node server/build helpers under `scripts/`, and automated checks under `tests/`.

## Prototype boundaries

This is a playable prototype with a configured publishing flow; see the dated status above for release progress. Content still benefits from local editorial and Māori-language review before a public launch. Answers ship to the browser and saves are convenience storage, so this is not a tamper-proof competition platform. Accounts, leagues, measured answer popularity and a moderation dashboard are outside the current implementation.
