// Link/HTML check for the static homepage. Dependency-free (Node 24).
//
//   node scripts/check-site.mjs [--offline]
//
// Checks index.html and 404.html for: doctype, <title>, viewport and
// Content-Security-Policy meta, no <script> (the homepage is script-free;
// it shares an origin with Arbor), every <img> carrying an alt attribute,
// in-page anchors resolving to an id in the same file, and local
// href/src targets existing in the repo. Root-relative app links
// (/arbor/, /egg/) and absolute http(s) links are fetched live unless
// --offline is passed. Exits 1 listing every problem found.
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const offline = process.argv.includes('--offline');
const problems = [];
const liveUrls = new Set();

for (const file of ['index.html', '404.html']) {
  const html = readFileSync(join(root, file), 'utf8');
  // Strip comments so the commented card/section templates are not checked.
  const live = html.replace(/<!--[\s\S]*?-->/g, '');
  const fail = msg => problems.push(`${file}: ${msg}`);

  if (!/^\s*<!DOCTYPE html>/i.test(live)) fail('missing <!DOCTYPE html>');
  if (!/<title>[^<]+<\/title>/i.test(live)) fail('missing <title>');
  if (!/<meta[^>]+name="viewport"/i.test(live)) fail('missing viewport meta');
  if (!/<meta[^>]+http-equiv="Content-Security-Policy"/i.test(live)) {
    fail('missing Content-Security-Policy meta');
  }
  if (/<script[\s>]/i.test(live)) fail('contains <script>; the homepage is script-free');
  for (const img of live.match(/<img\b[^>]*>/gi) || []) {
    if (!/\balt\s*=/.test(img)) fail(`<img> without alt: ${img}`);
  }

  const ids = new Set([...live.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]));
  for (const [, url] of live.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    if (url.startsWith('mailto:')) {
      // Contact links are not local files or fetchable live links.
    } else if (url.startsWith('#')) {
      if (!ids.has(url.slice(1))) fail(`anchor ${url} has no matching id`);
    } else if (/^https?:\/\//.test(url)) {
      liveUrls.add(url);
    } else if (url.startsWith('/')) {
      const path = url.split(/[?#]/)[0];
      if (path === '/') continue;
      // /arbor/ and /egg/ are sibling Pages sites, not files in this repo.
      if (/^\/[a-z0-9-]+\/$/.test(path)) liveUrls.add(`https://ivankaijuntse.github.io${path}`);
      else if (!existsSync(join(root, path))) fail(`local target ${url} does not exist`);
    } else if (!existsSync(join(root, url.split(/[?#]/)[0]))) {
      fail(`local target ${url} does not exist`);
    }
  }
}

if (!offline) {
  for (const url of [...liveUrls].sort()) {
    try {
      const res = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(15000) });
      if (!res.ok) problems.push(`live link ${url} returned HTTP ${res.status}`);
    } catch (err) {
      problems.push(`live link ${url} failed: ${err.message}`);
    }
  }
}

if (problems.length) {
  for (const problem of problems) console.error(`::error::check-site: ${problem}`);
  process.exit(1);
}
console.log(`check-site: index.html + 404.html OK` +
  (offline ? ' (offline; live links skipped)' : `, ${liveUrls.size} live link(s) OK`));
