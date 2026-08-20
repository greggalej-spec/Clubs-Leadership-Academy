/* Build a contact sheet of every rendered asset, grouped by category.
   Thumbnails are shown near the size a phone actually renders them, which
   is the honest test for both legibility and layout: bad wraps, orphans and
   unbalanced whitespace are obvious here and invisible at 100%. */
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import ARTBOARDS from './artboards.mjs';
import { pdfPageFor } from './generate-pdf.mjs';

const here = dirname(fileURLToPath(import.meta.url));

const CATS = [
  ['whatsapp', 'WhatsApp blast', '1080 × 1080'],
  ['story',    'Instagram Stories', '1080 × 1920'],
  ['post',     'Instagram Posts', '1080 × 1350'],
  ['flyer',    'Flyers', 'A4 — PNG + clickable PDF'],
  ['media',    'General media', 'mixed platform sizes'],
];

const card = (a) => `
  <figure class="card">
    <div class="shot"><img src="./export/${a.id}.png" alt="${a.name}"></div>
    <figcaption>
      <b>${a.id.replace(/^[a-z]+-/, '').replace(/^\d+-/, '')}</b>
      <span>${a.name}</span>
      <code>${a.id}.png${pdfPageFor(a) ? ` · ${a.id}.pdf` : ''}</code>
    </figcaption>
  </figure>`;

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>Cohort 4 collateral — contact sheet</title>
<link rel="stylesheet" href="./base.css">
<style>
  html,body { background:#12203d; color:#e6ecf7; font-family:'Hanken Grotesk',system-ui,sans-serif; }
  body { display:block; padding:48px 40px 90px; }
  h1 { font-family:'Anton',sans-serif; font-size:44px; letter-spacing:.01em; text-transform:uppercase; }
  .lede { max-width:70ch; margin-top:12px; line-height:1.55; color:#b9c6de; font-size:16px; }
  h2 { font-family:'Anton',sans-serif; font-size:28px; text-transform:uppercase; margin:56px 0 4px; }
  h2 small { font-family:'Hanken Grotesk',sans-serif; font-weight:600; font-size:14px;
             letter-spacing:.14em; color:#f2c530; margin-left:12px; text-transform:uppercase; }
  .grid { display:grid; grid-template-columns:repeat(5,1fr); gap:22px; margin-top:22px; }
  .card { background:#0d1830; border-radius:8px; overflow:hidden; }
  .shot { background:#0a1326; display:flex; align-items:center; justify-content:center; padding:10px; }
  .shot img { max-width:100%; height:auto; display:block; border-radius:3px; }
  figcaption { padding:10px 12px 13px; display:flex; flex-direction:column; gap:3px; }
  figcaption b { font-size:14px; }
  figcaption span { font-size:12.5px; color:#9fb0cd; line-height:1.35; }
  figcaption code { font-size:10.5px; color:#6e82a6; word-break:break-all; margin-top:3px; }
</style></head>
<body>
<h1>Cohort 4 — campaign collateral</h1>
<p class="lede">
  ${ARTBOARDS.length} assets, 10 per category, each a different message angle rather than a
  colourway. Every asset is generated from one content file, so moving the deadline is a
  one-line change and a re-run. Flyers also export as PDFs with a clickable apply link.
</p>
${CATS.map(([cat, label, note]) => `
<h2>${label}<small>${note}</small></h2>
<div class="grid">${ARTBOARDS.filter(a => a.cat === cat).map(card).join('')}</div>`).join('')}
</body></html>`;

await writeFile(join(here, '..', 'contact-sheet.html'), html);
console.log(`contact-sheet.html written (${ARTBOARDS.length} assets).`);
