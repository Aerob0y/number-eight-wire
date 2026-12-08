# Publishing with GitHub Pages

This repository is public and GitHub Pages publishes with **GitHub Actions**. The first release (PR #1) was merged on 2 December 2026, and every merge to `main` since has been deployed by the workflow to [https://aerob0y.github.io/number-eight-wire/](https://aerob0y.github.io/number-eight-wire/). A full smoke test of the live site is tracked in #13. See [GitHub’s Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## How the workflow runs

The checked-in workflow runs syntax checks, tests, and the static build on every pull request. A merge to `main` deploys the `dist` artifact only after that build succeeds. You can also use **Run workflow** from the Actions page on `main` to deploy manually.

The artifact is limited to `dist`; it does not publish a moderation inbox or other server-side data. Keep any submissions data outside the public static tree.

## Operating and rolling back

Review the pull-request checks, merge to `main`, then use the workflow’s deployment URL or Settings → Pages to confirm the release. To retry a failed publish, re-run the workflow from Actions. To roll back, revert the deployed merge on `main` (or restore a known-good commit) and let the next successful workflow publish that commit.

GitHub Pages is static hosting. The question-submission API does not run there, so the app must present its clearly labelled local draft/download fallback instead of claiming a submission was received.
