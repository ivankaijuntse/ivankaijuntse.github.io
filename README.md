# Ivan Kaijun Tse

Hi! I make small projects as I learn more about this space :) Check them out on my github.io page!

Homepage: https://ivankaijuntse.github.io/

GitHub Pages serves the files on `main` directly.

## Run locally

From the repository root, run the following command and open
[localhost:8000](http://localhost:8000/). On Windows, `py` also works in place of `python`.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

No dependencies or build step are required for the site. The
[Arbor app](https://github.com/ivankaijuntse/arbor) has its own repository.

## Check links and HTML

```sh
node scripts/check-site.mjs           # also fetches live app/source links
node scripts/check-site.mjs --offline # local checks only
```

This verifies the pages' doctype, title, viewport and CSP meta, that the
site stays script-free, image `alt`s, in-page anchors and local targets.
CI runs the same check on pull requests via
`.github/workflows/links.yml` (check name `Link and HTML check`).

## Edit the site

- Add projects or sections using the commented templates in [index.html](index.html).
- Adjust colors, fonts and layout in [style.css](style.css).
- Keep the [homepage favicon](favicon.svg) separate from the [Arbor card logo](images/arbor.svg).
- Keep the homepage free of scripts. It shares a browser origin with Arbor, so its
  content policy permits only local styles and images. Submit changes through a pull request.

## Working with AI assistants

[AGENTS.md](AGENTS.md) holds the shared Codex and Claude Code instructions.
[CLAUDE.md](CLAUDE.md) imports them. Use [NOTES.md](NOTES.md) for design decisions,
testing details and the record of each project action.
