/* Print variants of the print-shaped artboards.

   The whole design system is expressed relative to --w (type, spacing, rules,
   QR size all derive from it), so re-anchoring --w from pixels to millimetres
   rescales an entire sheet to true A4/A5/A3 with no per-element rework.

   Links: the artboards already use real <a href> elements, and Chrome's
   --print-to-pdf turns those into clickable PDF link annotations. */
import { writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import ARTBOARDS from './artboards.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, '..', 'artboards-pdf');
await mkdir(outDir, { recursive: true });

const PAGES = { A3: [297, 420], A4: [210, 297], A5: [148, 210] };

/* Only sheets meant to be printed or sent as a document get a PDF. */
export const pdfPageFor = (a) => {
  if (a.id === 'media-5-handbill') return 'A5';
  if (a.id === 'media-10-a3-poster') return 'A3';
  if (a.cat === 'flyer') return 'A4';
  return null;
};

export const PDF_TARGETS = ARTBOARDS.filter(a => pdfPageFor(a));

const page = (a, size) => {
  const [wmm, hmm] = PAGES[size];
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${a.id}</title>
<link rel="stylesheet" href="../base.css">
<style>
  @page { size: ${size}; margin: 0; }
  html, body { background: #fff; margin: 0; padding: 0; }
  body { display: block; }
  /* Without this Chrome drops every background fill when printing, which
     would render the navy sheets as white paper with white text. */
  * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  .artboard {
    --w: ${wmm}mm; --h: ${hmm}mm;${a.fsDiv ? `
    font-size: calc(var(--w) / ${a.fsDiv});` : ''}${a.tminDiv ? `
    --tmin: calc(var(--w) / ${a.tminDiv});` : ''}
    /* Bleed-free: the sheet is exactly one page. */
    page-break-after: avoid;
  }
</style>
</head>
<body>
<div class="artboard${a.variant ? ` on-${a.variant}` : ''}">${a.body}</div>
</body>
</html>`;
};

if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, '/')}`) {
  for (const a of PDF_TARGETS) {
    await writeFile(join(outDir, `${a.id}.html`), page(a, pdfPageFor(a)));
  }
  console.log(`Generated ${PDF_TARGETS.length} print variants.`);
  for (const a of PDF_TARGETS) console.log(`  ${pdfPageFor(a).padEnd(3)} ${a.id}`);
}
