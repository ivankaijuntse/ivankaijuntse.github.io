# Homepage maintenance notes

Read [AGENTS.md](AGENTS.md) for the shared Codex and Claude Code workflow.
[README.md](README.md) has the local server command.

## Recent work

Add the newest entry first. Record each action, its reason, affected files, checks
and any remaining work. Keep the reference sections below current.

- **2026-12-25** — Added contact info (agent-board #537, owner
  dispatch): a Contact section (`#contact`, with matching nav link)
  at the end of `index.html` giving
  [ivan.kj.tse@gmail.com](mailto:ivan.kj.tse@gmail.com) as a mailto
  link, a `.contact-desc` rule in `style.css`, and the same contact
  line in `README.md`. `scripts/check-site.mjs` now skips `mailto:`
  links instead of treating them as local files. Checked:
  `node scripts/check-site.mjs` passes locally (9 live links OK); CI
  `Link and HTML check` on the PR; live verification pending merge
  (integrator review/merge).

- **2026-12-23** — Added Chronic Disease Index as a project card in
  `index.html` under Projects (not Projects+; agent-board #389, owner
  dispatch): link `/chronic-disease-index/`, description "Interactive
  visualizations of chronic-disease death composition vs development
  indicators.", source link to the chronic-disease-index repo, no card
  icon. Existing Arbor/Egg/War cards and descriptions unchanged.
  `README.md` Projects list and the `AGENTS.md`/site-map reference
  sections updated to match. Checked: live
  https://ivankaijuntse.github.io/chronic-disease-index/ opened and
  serving; `node scripts/check-site.mjs` run locally (see PR); CI
  `Link and HTML check` on the PR; live homepage verification pending
  merge (integrator review/merge).

- **2026-12-23** — README rewritten for outside readers (board #351,
  owner dispatch): `README.md` now leads with the owner's bio
  (unchanged), the live homepage link, what is on the site (Arbor
  under Projects; Egg and War under Projects+, descriptions matching
  the site cards), status/tech, and the local-run command. The
  previous README is preserved verbatim (headings demoted one level)
  in the appendix at the end of this file, including the link/HTML
  check commands, site-editing rules, and AI-assistant pointers, so
  no operational content was lost. No site files changed. Checked:
  live homepage opened and serving the current cards;
  `node scripts/check-site.mjs` run locally (see PR); CI
  `Link and HTML check` on the PR.

- **2026-12-22** — README intro now mirrors the owner's GitHub profile
  bio verbatim, with a clear link to the homepage
  (https://ivankaijuntse.github.io/) directly under it
  (agent-board #324). The run/check/edit/assistant sections below the
  intro are preserved unchanged; only the old intro sentence was
  replaced. Bio fetched from the public GitHub profile at edit time;
  if the profile bio changes, update the README intro to match.
  Checked by exact-text assertion of the bio and homepage link in
  the README; CI `Link and HTML check` on the PR; live verification
  pending merge (integrator review/merge).

- **2026-12-22** — Set the homepage project card descriptions verbatim
  (agent-board #284, after #283 merged): Arbor "A notes app which
  visualizes connections between different notes.", Egg "A tower
  defense game.", War "A deployment-based strategy game." Copy only in
  `index.html`; no other copy or layout changes. Checked by exact-text
  assertion on all three descriptions; CI `Link and HTML check` on the
  PR (local check script not run); live verification pending merge
  (integrator review/merge).

- **2026-12-22** — Split the homepage projects into two sections
  (agent-board #283): Arbor stays in Projects; Egg and War moved to a new
  Projects+ section (`#projects-plus`, with a matching nav link) carrying
  the owner's description verbatim. Card links/descriptions unchanged;
  added a `.section-desc` rule in `style.css` for the section
  description. Checked with `node scripts/check-site.mjs` and CI
  `Link and HTML check` on the PR; live verification pending merge
  (integrator review/merge).

- **2026-12-22** — Reframed Arbor on the homepage (agent-board #271) as
  notes visualization and connection, removing the old subject-area wording
  from the Arbor card description and the Open Graph description in
  `index.html` (copy only; layout and projects unchanged). Based on
  `main` after the intro-block/writing-section removal (agent-board #258,
  homepage PR #13) landed, so no rebase against it is needed. Audited the
  whole repository: those were the only matches for the old term. Checked
  with `node scripts/check-site.mjs` and a repository-wide grep (no
  matches after the change). Live-site verification pending merge
  (integrator review/merge).

- **2026-12-22** — Removed the intro block ("Ivan Kaijun Tse / I build
  small, local-first tools for thinking...") and the entire Writing
  section from `index.html`, along with the About and Writing nav links
  in the header (About pointed at the removed intro). Removed the
  now-dead `.intro`, `.intro-title`, `.intro p` and `.muted` rules from
  `style.css`. Arbor/Egg/War project cards and the rest of the layout
  are unchanged. Checked with `node scripts/check-site.mjs --offline`
  locally and CI `Link and HTML check` on the PR; live verification
  pending merge (integrator review/merge, agent-board #258).

- **2026-12-21** — Added War as a project card in `index.html` (link `/war/`,
  source `github.com/ivankaijuntse/war`) with a new `images/war.svg` castle
  card icon, matching the Arbor/Egg card shape. Miners earn gold, gold buys
  soldiers with progressing weapons to attack the enemy castle, and people
  are upgradeable. The game itself lives in the war repository; its GitHub
  Pages site was verified live (HTTP 200) before adding the card. Checked
  with `node scripts/check-site.mjs` (live links included).

- **2026-12-19** — Implemented the owner-picked logo B3-02 "roots and
  branches" (agent-board #125) as the live logo: `favicon.svg` now carries
  the exact batch-3 artwork (plus an SVG `<title>`), the header site name in
  `index.html` shows it at 32 × 32 beside the name (`.site-logo` in
  `style.css`), and all `logo-proposals/` batches were removed. The single
  SVG (`sizes="any"`) derives the 16/32/48 favicon sizes; at 16px the
  canopy dots, ground line and roots still read, though the finest inner
  twigs merge. Checked: favicon geometry byte-identical to the picked
  proposal apart from the title; CI `Link and HTML check` on the PR.
  Live-site verification pending merge (integrator review/merge).

- **2026-12-18** — Added `.github/workflows/links.yml` (check name
  `Link and HTML check`, pull_request + workflow_dispatch, read-only
  permissions, pinned actions) running `node scripts/check-site.mjs`,
  using the exact content prepared in the script PR, after workflow
  permissions were granted to agent tokens. Context updated in
  AGENTS.md/README.md/NOTES.md. Requiring the check in the
  `Protect published main` ruleset remains an owner option.

- **2026-12-18** — Link/HTML check script (`scripts/check-site.mjs`,
  dependency-free Node; `--offline` skips live fetches): checks
  `index.html`/`404.html` doctype, title, viewport/CSP meta, no
  `<script>`, image `alt`s, anchors, local targets, and fetches live
  `/arbor/`, `/egg/` and source links (5 live links OK at landing;
  a broken-anchor copy fails as expected). The matching workflow
  `.github/workflows/links.yml` (check name `Link and HTML check`) is
  **not** in this change: pushing workflow files with the agent token
  returns 403 (verified 2026-12-18 on a throwaway branch, since deleted),
  so the owner must add the file — exact content is in the PR description
  that added the script. Ruleset verified the same day:
  `Protect published main` (id 29515613) requires a PR (0 approvals) and
  blocks deletion/force pushes, with no required status checks; after the
  workflow lands, the owner can require `Link and HTML check` there.

- **2026-12-18** — Shipped the prepared Codex-list homepage improvements,
  reconciled with current `main` (Egg card kept): monogram `favicon.svg`,
  intro/About section and Writing placeholder in `index.html`, Arbor card
  Open Graph/Twitter meta (no preview image: the connector snapshot
  cannot push binary files, so `images/arbor-preview.png` stayed local), skip link
  and focus-visible styles in `style.css`, custom `404.html`. The prepared
  link-check workflow (`.github/workflows/links.yml`) was not shipped: the
  GitHub connector cannot push workflow files.
- **2026-12-17** — Added Egg as a project card in `index.html` (link `/egg/`,
  source `github.com/ivankaijuntse/egg`) with a new `images/egg.svg` card icon,
  matching the Arbor card shape. The game itself lives in the egg repository;
  its GitHub Pages site must be enabled there (branch `main`, root) for the
  card link to resolve.

- **2026-12-14** — Added a Content Security Policy to `index.html` and documented
  the shared origin in the README and agent instructions. Verified both themes,
  desktop and phone widths, keyboard order and Arbor navigation in Chrome.
- **2026-12-14** — Verified HTTPS enforcement, secret scanning and push protection.
  Enabled Dependabot alerts and GitHub's default CodeQL setup. No eligible languages
  were detected, so setup alone provides no code analysis here. Verified the active
  rules on `main` require a PR with zero approvals and block deletion and force pushes.

- **2026-12-14** — Added `AGENTS.md`, `CLAUDE.md` and these notes, and expanded
  `README.md` so future sessions have the same instructions and project context.
  Checked both themes in Chrome at 320, 390 and 1100 pixels. Verified the Projects
  anchor, keyboard order, source destination and navigation into a local copy of Arbor.
  No site files changed.
- **2026-12-14** — [PR #1](https://github.com/ivankaijuntse/ivankaijuntse.github.io/pull/1)
  gave the homepage its own black `favicon.svg` and added `images/arbor.svg` to the
  card in `index.html`. `style.css` aligns the image and title. Verified the two
  distinct bookmarks in Chrome and checked the published assets.

## Site map

| File | What to look for |
|---|---|
| `index.html` | Site name linking home, navigation, Projects, Projects+ and Contact sections, project card template, future section template and GitHub footer. |
| `style.css` | Theme tokens on `:root`, system dark mode via `prefers-color-scheme`, shared `.wrap`, responsive grid and card interactions. |
| `favicon.svg` | Owner-picked B3-02 "roots and branches" logo (2026-12-19): branches above a ground line mirrored by roots below, on cream. Used for the tab/bookmarks and at 32 × 32 in the header. |
| `images/arbor.svg` | Standalone copy of the tree from Arbor's inline favicon. Keep the dark tree (`#1c1916`) and light background (`#f5f0e6`) in sync with the app. |
| `images/egg.svg` | Egg on the game's map green, for the Egg card. Keep in sync with the egg game's look. |
| `images/war.svg` | Castle with a red flag on slate, for the War card. Keep in sync with the war game's look. |
| `.nojekyll` | Keeps the static files served directly by GitHub Pages. |
| `scripts/check-site.mjs` | Link/HTML check (tooling only, not loaded by the site), run by `.github/workflows/links.yml` on PRs. |
| `.github/workflows/links.yml` | CI: `Link and HTML check` job running the check script on pull requests and manual dispatch. |

The homepage, [Arbor](https://ivankaijuntse.github.io/arbor/),
[Chronic Disease Index](https://ivankaijuntse.github.io/chronic-disease-index/),
[Egg](https://ivankaijuntse.github.io/egg/) and
[War](https://ivankaijuntse.github.io/war/) share a domain but deploy from
separate repositories. The card images are copied, so changing an app's inline
SVG does not refresh the homepage. When the tree changes, compare it with the
[Arbor source](https://github.com/ivankaijuntse/arbor/blob/main/index.html) and update
the card asset as part of that work. Leave the homepage favicon independent.
Current project cards: Arbor ("A notes app which visualizes
connections between different notes.") and Chronic Disease Index
("Interactive visualizations of chronic-disease death composition vs
development indicators.", no card icon) in Projects; Egg ("A tower defense
game."), then War ("A deployment-based strategy game.") in Projects+.

## Adding a project or section

1. Copy the commented `article.card` inside `.card-grid`. Put the deployed URL on
   `.card-link`, a short description in `.card-desc` and the repository URL on
   the adjacent `.card-source`. The two links must be reachable separately by Tab.
2. For a logo, use a local asset in `images/` beside the title in `.card-title`.
   The current Arbor image is 32 × 32 pixels. Its empty alt avoids repeating the name.
3. For a new section, match the nav fragment to the section's unique `id`. Reuse
   `.section` and `.section-title`. Check the header and card grid for overflow
   at 320 pixels and check contrast in both themes.

## Local and live checks

Keep the CSP meta tag before styles and icons. The homepage allows same-origin
styles and images, with no scripts, background connections, base URLs or form
submissions. Normal links still work. A script on another page of this same origin
could access Arbor's storage. This policy applies to the homepage alone.

Serve from the repository root so `/favicon.svg` resolves. A local request to
`/arbor/` will return 404 when only this repository is served. Check the link target
locally and open the deployed app separately, or map `/arbor/` to an isolated checkout
of Arbor in a temporary server. Keep that checkout out of this repository.

After a merge, check GitHub Pages for the merged commit. Verify the homepage, changed
CSS or SVG paths and the Arbor destination. A fresh profile helps distinguish a cached
favicon from a broken link.

## Logo proposals (resolved 2026-12-19: B3-02 picked, proposals removed)

- **2026-12-19** — Added `logo-proposals/batch-2-typographic/` (three SVG
  wordmark concepts: editorial serif, lowercase ikt geometric, I K T grid,
  plus `preview.html` and a rationale README) as proposals for owner
  selection. No live logo, favicon, or existing file changed. SVGs carry
  dark-scheme variants using the site tokens; concepts 1 and 3 use generic
  font stacks and should be outlined before adoption. Checked: SVG XML
  parses, `node scripts/check-site.mjs --offline` passes. Remove the losing
  batches once a logo is picked.

- **2026-12-19** — Added three minimal geometric/monogram homepage logo
  concepts under `logo-proposals/batch-1-builder-1/` (branching I, IT bars,
  orbit node; SVG + `preview.svg` contact sheet + rationale README) for owner
  selection (agent-board #106). Live `favicon.svg` unchanged pending pick.
  Checked: SVG XML parses; no site files changed, so link check unaffected.

- **2026-12-19** — Logo concepts batch 3 (symbolic/illustrative, board #108): three SVGs + preview + rationale in `logo-proposals/batch-3-symbolic/` (branching canopy, roots and branches, seedling egg), site palette, live favicon unchanged pending owner pick. SVGs XML-validated; no site files changed.

## Google Search Console verification (2026-12-23)

- **2026-12-23** — Added `googleff4170087684406b.html` at the repo root (agent-board #339) with the exact single-line content `google-site-verification: googleff4170087684406b.html` for Google Search Console URL-prefix verification (needed for Google OAuth brand verification). **Do not remove or edit this file**: verification persists only while it is served verbatim at https://ivankaijuntse.github.io/googleff4170087684406b.html. Checked by exact byte readback on the PR branch; CI `Link and HTML check` on the PR; live URL verification pending merge (integrator review/merge).


## Appendix: maintainer instructions (moved from README.md, 2026-12-23, board #351)

The text below is the previous `README.md` preserved verbatim (headings
demoted one level) when the README was rewritten for outside readers.
It remains the reference for running the site locally, checking links
and HTML, editing the site, and working with AI assistants.

## Ivan Kaijun Tse

Hi! I make small projects as I learn more about this space :) Check them out on my github.io page!

Homepage: https://ivankaijuntse.github.io/

GitHub Pages serves the files on `main` directly.

### Run locally

From the repository root, run the following command and open
[localhost:8000](http://localhost:8000/). On Windows, `py` also works in place of `python`.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

No dependencies or build step are required for the site. The
[Arbor app](https://github.com/ivankaijuntse/arbor) has its own repository.

### Check links and HTML

```sh
node scripts/check-site.mjs           # also fetches live app/source links
node scripts/check-site.mjs --offline # local checks only
```

This verifies the pages' doctype, title, viewport and CSP meta, that the
site stays script-free, image `alt`s, in-page anchors and local targets.
CI runs the same check on pull requests via
`.github/workflows/links.yml` (check name `Link and HTML check`).

### Edit the site

- Add projects or sections using the commented templates in [index.html](index.html).
- Adjust colors, fonts and layout in [style.css](style.css).
- Keep the [homepage favicon](favicon.svg) separate from the [Arbor card logo](images/arbor.svg).
- Keep the homepage free of scripts. It shares a browser origin with Arbor, so its
  content policy permits only local styles and images. Submit changes through a pull request.

### Working with AI assistants

[AGENTS.md](AGENTS.md) holds the shared Codex and Claude Code instructions.
[CLAUDE.md](CLAUDE.md) imports them. Use [NOTES.md](NOTES.md) for design decisions,
testing details and the record of each project action.
