# Publishing with GitHub Pages

This repository is public and GitHub Pages has been enabled with **GitHub Actions** as its publishing source. The first publish will occur after this pull request is merged to `main`; its expected address is [https://aerob0y.github.io/number-eight-wire/](https://aerob0y.github.io/number-eight-wire/). See [GitHub’s Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## One-time setup

The checked-in workflow runs syntax checks, tests, and the static build on every pull request. A merge to `main` deploys the `dist` artifact only after that build succeeds. You can also use **Run workflow** from the Actions page on `main` to deploy manually.

The artifact is limited to `dist`; it does not publish a moderation inbox or other server-side data. Keep any submissions data outside the public static tree.

## Operating and rolling back

Review the pull-request checks, merge to `main`, then use the workflow’s deployment URL or Settings → Pages to confirm the release. To retry a failed publish, re-run the workflow from Actions. To roll back, revert the deployed merge on `main` (or restore a known-good commit) and let the next successful workflow publish that commit.

GitHub Pages is static hosting. The question-submission API does not run there, so the app must present its clearly labelled local draft/download fallback instead of claiming a submission was received.

## Installable app and offline cache

The build adds `sw.js`, a service worker that caches every built file under a cache named after a hash of their contents. It fetches from the network first, so players get a new release the next time they open the game online, and it falls back to the cache offline. Each release's worker deletes older caches. To force everyone off a bad release, deploy a fix or a revert as usual; no cache clearing is needed. The manifest and icons live in `manifest.webmanifest` and `icons/` (the SVG is the master; the PNGs are rendered from it).
