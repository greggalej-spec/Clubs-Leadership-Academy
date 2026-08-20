/* Automated checks over the generated artboards and rendered PNGs.
   Exists because several failure modes here are INVISIBLE in the markup:
   a background variant applied to the wrong element silently produces
   navy text on navy, and a missing font falls back without erroring. */
import { readFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import ARTBOARDS from './artboards.mjs';
import { C } from './content.js';

const here = dirname(fileURLToPath(import.meta.url));
const exportDir = join(here, '..', 'export');
const fails = [];
const warns = [];
const fail = (m) => fails.push(m);
const warn = (m) => warns.push(m);

/* ---- 1. Variant classes must sit on .artboard, never inside the body.
   `.artboard.on-paper` sets the background, but `.on-paper .shout` is a
   descendant rule — putting the class on an inner div flips every text
   colour while the background stays navy. Invisible text, no error. */
for (const a of ARTBOARDS) {
  if (/class="[^"]*\bon-(paper|deep)\b/.test(a.body)) {
    fail(`${a.id}: 'on-paper/on-deep' inside body — use { variant: 'paper' } on the artboard instead`);
  }
}

/* ---- 2. The yellow-on-light contrast rule must stay encoded in CSS. */
const css = await readFile(join(here, '..', 'base.css'), 'utf8');
if (!/\.on-paper\s+\.shout\s*\{[^}]*color:\s*var\(--navy\)/.test(css)) {
  fail('base.css: missing `.on-paper .shout { color: var(--navy) }` — yellow text on paper fails 4.5:1');
}
if (!/\.on-paper\s+\.eyebrow\s*\{[^}]*color:\s*var\(--navy\)/.test(css)) {
  fail('base.css: missing `.on-paper .eyebrow` override — yellow eyebrow on paper fails 4.5:1');
}

/* ---- 2b. Nothing may set a small inline font-size against the ROOT em.
   Small ems are legitimate inside a large display heading (0.4em of a 4em
   headline is still huge), so only flag them outside an <h1>/.d context.
   This is the rule that keeps text readable after WhatsApp recompresses it. */
for (const a of ARTBOARDS) {
  // Strip display headings, where small ems are relative to something large.
  const outside = a.body.replace(/<h1[\s\S]*?<\/h1>/g, '');
  for (const m of outside.matchAll(/font-size:\s*(0?\.\d+)em/g)) {
    if (Number(m[1]) < 0.9) {
      fail(`${a.id}: inline font-size:${m[1]}em outside a heading is below the --tmin floor`);
    }
  }
}

/* ---- 3. Instagram Stories must keep content out of the platform UI. */
for (const a of ARTBOARDS.filter(a => a.cat === 'story')) {
  if (!a.body.includes('pad-story')) {
    fail(`${a.id}: story artboard is missing .pad-story (top/bottom safe zones)`);
  }
}

/* Assets that deliberately carry no printed URL. On a Story the link lives in
   the swipe-up/link sticker; on a link card or cover the URL is in the post
   itself; the highlight cover is an icon, not an advert. Listing them keeps
   the warning list meaningful instead of permanently noisy. */
const NO_URL_BY_DESIGN = new Set([
  'story-3-quote', 'story-5-engagement', 'story-7-logistics', 'story-9-photo-proof',
  'post-3-quote', 'media-1-link-card', 'media-4-x-card', 'media-7-fb-cover',
  'media-9-highlight-cover',
]);
const NO_DEADLINE_BY_DESIGN = new Set(['media-9-highlight-cover']);

/* ---- 4. Every asset must carry a way to act and a deadline.
   Checked against the GENERATED HTML, not the template source: links and
   dates arrive via component calls, so the raw template says nothing. */
const artDir = join(here, '..', 'artboards');
for (const a of ARTBOARDS) {
  let html;
  try { html = await readFile(join(artDir, `${a.id}.html`), 'utf8'); }
  catch { fail(`${a.id}: artboard HTML not generated`); continue; }

  const hasAction = html.includes(C.applyUrl) || /class="qr"/.test(html) || /Tap the link/.test(html);
  if (!hasAction && !NO_URL_BY_DESIGN.has(a.id)) warn(`${a.id}: no apply URL, QR or link prompt`);
  // "Sept 1" is the same fact as "September 1", just set larger.
  if (!html.includes(C.deadline) && !/Sept\b/.test(html) && !NO_DEADLINE_BY_DESIGN.has(a.id)) {
    warn(`${a.id}: no deadline reference`);
  }

  // No asset may name a month other than the two real ones: sessions run in
  // October, applications close in September. Anything else is invented.
  const months = html.match(/\b(January|February|March|April|May|June|July|August|November|December)\b/g);
  if (months) fail(`${a.id}: names an unsourced month: ${[...new Set(months)].join(', ')}`);
}

/* ---- 4b. No month may be hardcoded in an artboard template. A literal
   "Sept" survives a deadline change silently — the exact failure this
   content-file arrangement exists to prevent.

   This has to read the SOURCE FILES, not the artboard objects: a template
   literal interpolates when the module loads, so by the time `a.body` exists
   an interpolated month and a typed one are the same string. Stripping the
   ${...} expressions first leaves only what an author actually typed. */
for (const src of ['artboards.mjs', 'artboards-extra.mjs']) {
  const text = (await readFile(join(here, src), 'utf8'))
    .replace(/\$\{[\s\S]*?\}/g, '')   // drop interpolations
    .replace(/^\s*\/\/.*$/gm, '')     // and comments
    .replace(/\/\*[\s\S]*?\*\//g, '');
  const hits = text.match(/\b(January|February|March|April|June|July|August|November|December|Sept)\b/g);
  if (hits) {
    fail(`${src}: hardcoded month ${[...new Set(hits)].join(', ')} — use C.deadlineMonthShort / C.days`);
  }
}

/* ---- 5. Rendered PNGs must match their declared dimensions.
   Reads the IHDR chunk directly — no image library needed. */
const pngSize = async (path) => {
  const buf = await readFile(path);
  if (buf.readUInt32BE(0) !== 0x89504e47) throw new Error('not a PNG');
  return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
};

const present = new Set((await readdir(exportDir)).filter(f => f.endsWith('.png')));
for (const a of ARTBOARDS) {
  const file = `${a.id}.png`;
  if (!present.has(file)) { fail(`${a.id}: not rendered`); continue; }
  present.delete(file);
  const scale = a.scale || 1;
  const want = { w: a.w * scale, h: a.h * scale };
  const got = await pngSize(join(exportDir, file));
  if (got.w !== want.w || got.h !== want.h) {
    fail(`${a.id}: rendered ${got.w}x${got.h}, expected ${want.w}x${want.h}`);
  }
}
for (const orphan of present) warn(`export/${orphan}: stale file with no artboard`);

/* ---- 6. Fonts must be self-hosted, not fetched at render time. */
const fontCss = await readFile(join(here, '..', 'fonts', 'fonts.css'), 'utf8');
if (/https?:\/\//.test(fontCss.replace(/\/\*[\s\S]*?\*\//g, ''))) {
  fail('fonts.css references a remote URL — headless renders would depend on the network');
}
for (const fam of ['Anton', 'Hanken Grotesk']) {
  if (!fontCss.includes(fam)) fail(`fonts.css: missing @font-face for ${fam}`);
}

/* ---- 7. Tokens must still match the live site stylesheet. */
const siteCss = await readFile(join(here, '..', '..', 'assets', 'css', 'styles.css'), 'utf8');
const tokensCss = await readFile(join(here, '..', 'tokens.css'), 'utf8');
const rootOf = (s) => (/:root\s*\{([\s\S]*?)\}/.exec(s)?.[1] || '').replace(/\s+/g, ' ').trim();
if (rootOf(siteCss) !== rootOf(tokensCss)) {
  fail('tokens.css has drifted from assets/css/styles.css — run build/sync-tokens.mjs');
}

/* ---- report ---- */
for (const w of warns) console.log(`  warn  ${w}`);
for (const f of fails) console.error(`  FAIL  ${f}`);
console.log(`\n${ARTBOARDS.length} artboards checked — ${fails.length} failures, ${warns.length} warnings.`);
process.exit(fails.length ? 1 : 0);
