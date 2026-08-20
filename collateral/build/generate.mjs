/* Write one static HTML file per artboard into collateral/artboards/.
   Static output means a broken asset can be opened and debugged in a
   normal browser, rather than only existing inside the renderer. */
import { writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import ARTBOARDS from './artboards.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, '..', 'artboards');
await mkdir(outDir, { recursive: true });

const page = (a) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${a.id}</title>
<link rel="stylesheet" href="../base.css">
<style>
  body { display: grid; place-items: start center; }
  .artboard {
    --w: ${a.w}px; --h: ${a.h}px;${a.fsDiv ? `
    font-size: calc(var(--w) / ${a.fsDiv});` : ''}${a.tminDiv ? `
    /* Wide, short formats (link cards, email banners) are viewed at close to
       their native size in a feed or inbox rather than shrunk into a phone
       thumbnail, so the legibility floor is relaxed for them specifically. */
    --tmin: calc(var(--w) / ${a.tminDiv});` : ''}
  }
</style>
</head>
<body>
<div class="artboard${a.variant ? ` on-${a.variant}` : ''}">${a.body}</div>
<script>
/* Overflow probe — TWO kinds, because they fail differently.

   1. Past the canvas: the artboard is overflow:hidden, so content running off
      the sheet is clipped silently.
   2. Past its own container: a flex child (.grow) can be squeezed below its
      content height. The content then spills over the NEXT section and the
      text visibly overlaps — while every box still sits inside the artboard,
      so a bounds-only check reports all clear. This one shipped once already.

   build/probe.mjs reads the result back via --dump-dom. */
addEventListener('load', () => {
  const ab = document.querySelector('.artboard');
  const box = ab.getBoundingClientRect();
  let over = 0, el = '', kind = '';

  const note = (d, n, k) => {
    if (d <= over) return;
    over = d; kind = k;
    el = n.tagName + '.' + (n.className || '-') + ' :: ' + (n.textContent || '').trim().slice(0, 30);
  };

  for (const n of ab.querySelectorAll('*')) {
    if (!n.getClientRects().length) continue;
    const r = n.getBoundingClientRect();
    note(Math.max(r.bottom - box.bottom, r.right - box.right,
                  box.top - r.top, box.left - r.left), n, 'canvas');
  }

  /* Container overflow, measured from CHILD ELEMENT rects rather than
     scrollHeight. scrollHeight also counts glyphs poking outside a tight
     line box, so with line-height:0.93 every display heading looked broken.
     Child rects measure how the children actually STACK, which is the thing
     that makes one section print on top of the next. */
  const EXEMPT = /\b(ph-wrap|qr|artboard)\b/;
  for (const n of ab.querySelectorAll('div, section')) {
    if (EXEMPT.test(n.className || '')) continue;
    // Inline children report the GLYPH box, which legitimately exceeds a tight
    // line box — counting them flagged every large heading. Only block-level
    // children tell you how content actually stacks.
    const kids = [...n.children].filter(k => k.getClientRects().length &&
      getComputedStyle(k).display !== 'inline');
    if (!kids.length) continue;
    const cs = getComputedStyle(n);
    if (cs.position === 'absolute' || cs.display === 'none') continue;
    const r = n.getBoundingClientRect();
    const inner = r.bottom - parseFloat(cs.paddingBottom || 0);
    const lowest = Math.max(...kids.map(k => k.getBoundingClientRect().bottom));
    note(lowest - inner, n, 'self');
  }

  document.title = 'PROBE|' + Math.round(over) + '|' + kind + '|' +
                   String(el).replace(/[<>|]/g, ' ').slice(0, 80);
});
</script>
</body>
</html>`;

for (const a of ARTBOARDS) {
  await writeFile(join(outDir, `${a.id}.html`), page(a));
}

console.log(`Generated ${ARTBOARDS.length} artboards.`);
const byCat = ARTBOARDS.reduce((m, a) => ((m[a.cat] = (m[a.cat] || 0) + 1), m), {});
console.log(Object.entries(byCat).map(([k, v]) => `  ${k}: ${v}`).join('\n'));
