# Number Eight Wire

A New Zealand trivia road trip, inspired by [Boreen](https://boreen.ie/), with original artwork and questions. Seven rounds, native wildlife rewards, and an animated journey through New Zealand or overseas.

## Run locally

Requires Node.js 20.10 or newer. No packages or API keys are needed.

```sh
npm run dev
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

## Content and assets

The Challenge bank contains 105 questions across seven categories. The additional Easy/travel bank contains 56 questions: 14 NZ and 14 each for Australia, Japan and the UK. Each question records its scope and reference URL. The bank is finite; repeat play can revisit individual questions.

Coastlines use public-domain [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) data. Wildlife, terrain and landmark SVG artwork is original to this project. Fonts are requested from Google Fonts with system fallbacks. No Boreen source code, branding, illustrations or recordings are bundled.

See `TRAVEL-PLAN.md`, `VISUALS-PLAN.md`, `CONTENT.md`, and `TRAVEL-CONTENT.md` for design and editorial notes. Browser code is under `src/`, Node server/build helpers under `scripts/`, and automated checks under `tests/`.

## Prototype boundaries

This is a local playable prototype, not a deployed service. Content still benefits from local editorial and Māori-language review before a public launch. Answers ship to the browser and saves are convenience storage, so this is not a tamper-proof competition platform. Accounts, leagues, measured answer popularity and a moderation dashboard are outside the current implementation.
