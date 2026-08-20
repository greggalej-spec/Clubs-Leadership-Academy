# Cohort 4 campaign collateral

51 assets — 10 options in each of five categories, plus a large-font master
flyer — generated from one content file and the live site's own design tokens.

**Pick from `contact-sheet.html`** (open it in a browser). Finished files are in
`export/` (PNG) and `export-pdf/` (A4/A5/A3 PDFs with a clickable apply link).

## Change the deadline — or anything else

Everything routine lives in **`build/content.js`**. Change a value, run one
command, and all 51 assets plus the WhatsApp copy regenerate together.

```sh
node collateral/build/all.mjs
```

The deadline is deliberately a single value. It has already moved once
(August 22 → September 1) and the point of this build is that moving it again
is one edit rather than 51.

| What | Where |
|---|---|
| Deadline, apply URL, dates, venues | `build/content.js` |
| Which photos are used | `PHOTOS` in `build/content.js` |
| Colours and type | **Nothing here.** See "Design tokens" below. |
| A new asset | add an entry in `build/artboards.mjs` or `artboards-extra.mjs` |

If the apply link itself changes, regenerate the QR too:

```sh
npm i qrcode --no-save && node collateral/build/make-qr.mjs
```

## Design tokens are not defined here

`tokens.css` is **generated** from `../assets/css/styles.css` by
`build/sync-tokens.mjs`. The collateral and the website therefore cannot drift
apart: change a colour on the site and the campaign follows. Never hand-edit
`tokens.css`, and never hardcode a hex in `base.css` — if a colour is missing,
add it to the site's stylesheet.

Fonts (Anton, Hanken Grotesk) are **self-hosted** in `fonts/`. The site links
them from Google Fonts, but a headless render that fails to fetch a webfont
falls back silently to Arial Narrow — the HTML looks perfect while every
exported PNG is wrong. Local copies make the render deterministic.

## Why the type is as large as it is

`--tmin` in `base.css` sets a legibility floor of roughly `width / 32`, and
every body style is derived from it. The reasoning: a 1080px asset viewed
full-screen on a phone renders near 390 CSS px — a 0.36× reduction — and
WhatsApp and Instagram re-encode to JPEG on top of that. Text that reads
comfortably on a desktop monitor dies on the device the audience actually uses.

Denser formats (A4 flyers, link cards, email banners) relax the floor via
`tminDiv`, because they are read close-up or at close to native size rather
than shrunk into a thumbnail.

Related choices, all for the same reason: rules are `--hair` thick rather than
1px (hairlines vanish under chroma subsampling), QR codes are sized as a
fraction of canvas width, and the printed link drops `https://` — those eight
characters were long enough to collide with QR codes and deadline chips.

## Checks — run these before shipping anything

```sh
node collateral/build/verify.mjs   # facts, contrast rules, dimensions, tokens
node collateral/build/probe.mjs    # layout overflow (needs Chrome; ~2 min)
```

`verify.mjs` enforces that the deadline and an apply route appear on every
asset, that no unsourced month is ever named, that yellow is never used as text
on a light background (it fails 4.5:1), and that `tokens.css` still matches the
site.

`probe.mjs` catches two different layout failures, both invisible in the HTML:

1. **Content past the canvas.** The artboard is `overflow:hidden`, so anything
   running off the sheet is clipped silently.
2. **Content past its own container.** A flex child can be squeezed below its
   content height; the content then prints over the next section while every
   box still sits inside the artboard. A bounds-only check reports all clear.
   This one shipped once before it was caught by eye.

Neither check can see bad line breaks, orphans or unbalanced whitespace. For
those, regenerate the review sheets and **look at them** — at thumbnail size,
which is how they will actually be seen:

```sh
node collateral/build/shoot-sheet.mjs      # writes build/_review/<category>.png
```

## PDFs

`build/generate-pdf.mjs` re-anchors `--w` from pixels to millimetres. Because
every dimension in the system derives from `--w`, an entire sheet rescales to
true A4/A5/A3 with no per-element rework. The artboards use real `<a href>`
elements, so Chrome's `--print-to-pdf` emits clickable link annotations —
`render-pdf.mjs` verifies this by searching the finished PDF for the URL rather
than assuming it worked.

## Known issues to resolve

- **HTTPS is not provisioned on `weareleaders.academy`.** It serves GitHub's
  default certificate and the repo has no `CNAME` file; plain HTTP returns 200.
  Any visitor whose browser upgrades to HTTPS sees a security warning. Until
  it is fixed, every asset points at the tinyurl apply link, and the domain
  appears only as a brand reference.
- **Session count conflict.** The website (sourced from the 2025/26 brochure)
  describes 5 modules delivered as 3 online seminars + 2 live Saturday
  sessions. The Cohort 4 flyer says 6 sessions, all Saturdays in October. Both
  cannot describe Cohort 4 — the collateral follows the flyer, and the site's
  module copy has been left untouched pending a decision.
- **Cohort label.** `data/site-data.js` says `cohortYears: "2026/27"`; the
  flyers say "Cohort 4 · 2026". The collateral follows the flyers, to match
  material already in circulation.
