# Ivan Kaijun Tse

Hi! I make small projects as I learn more about this space :) Check them out on my github.io page!

**[Visit the homepage](https://ivankaijuntse.github.io/)**

Contact: [ivan.kj.tse@gmail.com](mailto:ivan.kj.tse@gmail.com)

This repository is the source for that homepage: a small static site
that lists my projects, each of which lives in its own repository and
runs in the browser.

## What's on the site

### Projects

- **[Arbor](https://ivankaijuntse.github.io/arbor/)** — a notes app
  which visualizes connections between different notes.
  ([Source](https://github.com/ivankaijuntse/arbor))
- **[Chronic Disease Index](https://ivankaijuntse.github.io/chronic-disease-index/)** — interactive
  visualizations of chronic-disease death composition vs development
  indicators. ([Source](https://github.com/ivankaijuntse/chronic-disease-index))

### Projects+

Small projects made by my friend's little brother (with small
assistance from me):

- **[Egg](https://ivankaijuntse.github.io/egg/)** — a tower defense
  game. ([Source](https://github.com/ivankaijuntse/egg))
- **[War](https://ivankaijuntse.github.io/war/)** — a deployment-based
  strategy game. ([Source](https://github.com/ivankaijuntse/war))

## Status and tech

The site is live on GitHub Pages, which serves the files on `main`
directly. It is plain HTML, CSS, and SVG with no JavaScript, no
dependencies, and no build step — deliberately script-free, since it
shares a browser origin with Arbor and its saved notes.

## Run locally

From the repository root, run the following command and open
[localhost:8000](http://localhost:8000/). On Windows, `py` also works
in place of `python`.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

## Documentation

- [NOTES.md](NOTES.md) — maintenance notes: site map, how to add a
  project, link/HTML checks, and the record of past changes.
- [AGENTS.md](AGENTS.md) — shared instructions for AI coding assistants
  working on this site.
