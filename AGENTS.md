# Homepage project instructions

Codex and Claude Code share this file. Before editing, read [NOTES.md](NOTES.md)
for the project map, decisions and recent work. See [README.md](README.md) for local setup.

## Scope

[The homepage](https://ivankaijuntse.github.io/) is a static GitHub Pages site.
Edit the root HTML, CSS and SVGs directly. Keep the site lightweight and preserve
`.nojekyll`. There is no build, package manager, JavaScript or backend.

- Keep the navigation targets and section IDs in sync. Reuse the templates in
  `index.html`, the theme variables in `style.css` and the existing two-space indentation.
- Keep the homepage script-free and retain the Content Security Policy before resource
  links. The site shares an origin with Arbor. Treat changes to script permissions or
  third-party resources as changes to the trust boundary for saved notes.
- Keep project names visible. Put the project link and source link in separate anchors.
  Give decorative images beside the visible title an empty `alt` and explicit dimensions.
- The site's `/favicon.svg` is the owner-picked B3-02 "roots and branches"
logo (also shown at 32 × 32 in the header). `404.html` is the
  custom not-found page. `images/arbor.svg` is the tree
  for the Arbor card, `images/egg.svg` is the egg for the Egg card and
  `images/war.svg` is the castle for the War card. The actual
  apps live in their own repositories — Arbor at `/arbor/`
  ([repo](https://github.com/ivankaijuntse/arbor)), Chronic Disease Index at
  `/chronic-disease-index/`
  ([repo](https://github.com/ivankaijuntse/chronic-disease-index); its card
  has no icon), the Egg station-defense
  game at `/egg/` ([repo](https://github.com/ivankaijuntse/egg)) and the War
  castle battle game at `/war/` ([repo](https://github.com/ivankaijuntse/war)).
  Make app
  changes there; this repo only lists them as project cards.

## Verification

Run `node scripts/check-site.mjs` (add `--offline` to skip live-link
fetches): it checks `index.html`/`404.html` for doctype, title, viewport
and CSP meta, no `<script>`, image `alt`s, in-page anchors and local
targets, and fetches the live app/source links. The script is CI/local
tooling only; the site itself stays script-free. Its workflow
(`.github/workflows/links.yml`, check name **Link and HTML check**) runs
on pull requests and manual dispatch (added 2026-12-18 after workflow
permissions were granted to agent tokens; content as prepared in the PR
that added the script). The `Protect published main` ruleset requires
only a PR (0 approvals) and blocks deletion/force pushes as of
2026-12-18; requiring `Link and HTML check` there remains an owner
option.
Serve the repository root over HTTP as described in the README. Check desktop and phone
widths, both system color schemes, keyboard navigation and visible focus. Verify image
requests, section anchors, project destinations and source URLs. Check the browser console.
For icon changes, open both sites and compare the tab or bookmark icons in a clean profile.
A homepage-only local server cannot serve Arbor. See NOTES.md for how to test the link.

## After each action

The owner wants Markdown kept current after every project action, including fixes,
reverts, documentation edits and investigations that lead to a decision.

1. Update [NOTES.md](NOTES.md) as you go. Under **Recent work**, add a dated entry for
   the action, the affected files, why it matters and how you checked it. Mark unfinished
   checks or follow-ups explicitly. Fill in results on the same entry as work progresses.
2. Correct the relevant reference sections too. Update [README.md](README.md) for changes
   to usage or setup, and this file for changes to the workflow or project constraints.
   Keep [CLAUDE.md](CLAUDE.md) importing this file so both assistants follow the same rules.
3. Include the updates in the same pull request as the work. For a change spanning both
   Arbor and the homepage, update each repository's own notes. Keep private data,
   credentials and full shared-space links out of these public files.

## Delivery

- GitHub requires a pull request for `main` with zero required approvals. Force pushes
  and deletion are blocked. Use GitHub's PR merge operation and verify the result.

- Start from current `main`, preserve unrelated work, and keep the branch and pull
  request focused. Exclude local profiles, screenshots and scratch scripts.
- The owner has requested automatic merging of completed work. Unless the current
  request says otherwise, open a PR, check the diff and required checks, then merge
  when clean. Respect branch protections. Leave blocked work open and explain why.
- Merging publishes through GitHub Pages. Check the deployment for the merged commit
  and verify the affected live URLs with a fresh query string. Report the PR, tests,
  skipped checks and any remaining issues. If the browser shows cached assets, try Ctrl+F5.
