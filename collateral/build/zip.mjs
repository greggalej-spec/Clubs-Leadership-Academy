/* Package one zip to send: images grouped by category, the PDFs, the message
   copy and the contact sheet. Built from the rendered output, so it always
   matches whatever the last build produced. */
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { mkdir, rm, copyFile, writeFile, stat, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import ARTBOARDS from './artboards.mjs';
import { C } from './content.js';

const run = promisify(execFile);
const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const stageRoot = join(here, '_zip');
const NAME = 'Clubs-Leadership-Academy-Cohort4-Collateral';
const stage = join(stageRoot, NAME);

await rm(stageRoot, { recursive: true, force: true });

const FOLDERS = {
  whatsapp: '1 - WhatsApp blast (1080x1080)',
  story:    '2 - Instagram Stories (1080x1920)',
  post:     '3 - Instagram posts (1080x1350)',
  flyer:    '4 - Flyers (A4)',
  media:    '5 - General media (mixed sizes)',
};

for (const f of Object.values(FOLDERS)) await mkdir(join(stage, f), { recursive: true });
await mkdir(join(stage, '6 - PDFs (clickable apply link)'), { recursive: true });

for (const a of ARTBOARDS) {
  const src = join(root, 'export', `${a.id}.png`);
  try { await stat(src); } catch { continue; }
  await copyFile(src, join(stage, FOLDERS[a.cat], `${a.id}.png`));
}

for (const f of await readdir(join(root, 'export-pdf'))) {
  if (f.endsWith('.pdf')) {
    await copyFile(join(root, 'export-pdf', f), join(stage, '6 - PDFs (clickable apply link)', f));
  }
}

await copyFile(join(root, 'whatsapp-copy.md'), join(stage, 'WhatsApp message copy.md'));

/* A contact sheet that works INSIDE the archive. The one in collateral/ points
   at ./export/, which does not exist in this folder layout, so it would open
   to 51 broken images. This one points at the numbered folders. */
const CATS = [
  ['whatsapp', 'WhatsApp blast', '1080 × 1080 · square survives WhatsApp’s preview crop'],
  ['story',    'Instagram Stories', '1080 × 1920 · text clear of Instagram’s own UI'],
  ['post',     'Instagram posts', '1080 × 1350 · the tallest the feed allows'],
  ['flyer',    'Flyers', 'A4 · also in folder 6 as PDFs with a tappable link'],
  ['media',    'General media', 'Facebook cover, email banner, slide, posters'],
];

const sheet = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>Cohort 4 collateral — contact sheet</title>
<style>
  :root { color-scheme: dark; }
  body { margin:0; background:#12203d; color:#e6ecf7; padding:44px 38px 90px;
         font:15px/1.55 "Segoe UI",system-ui,-apple-system,sans-serif; }
  h1 { font-size:30px; margin:0 0 10px; letter-spacing:-.01em; }
  .lede { max-width:74ch; color:#b9c6de; margin:0 0 6px; }
  .lede b { color:#f2c530; }
  h2 { font-size:20px; margin:52px 0 2px; }
  h2 small { font-weight:400; font-size:13px; color:#f2c530; margin-left:10px; }
  .grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(210px,1fr));
          gap:18px; margin-top:18px; }
  figure { margin:0; background:#0d1830; border-radius:8px; overflow:hidden; }
  .shot { background:#0a1326; padding:9px; display:flex; justify-content:center; }
  img { max-width:100%; height:auto; display:block; border-radius:3px; }
  figcaption { padding:9px 11px 12px; }
  figcaption b { display:block; font-size:13.5px; }
  figcaption span { display:block; font-size:12px; color:#9fb0cd; margin-top:2px; }
  figcaption code { display:block; font-size:10.5px; color:#6e82a6; margin-top:4px;
                    word-break:break-all; }
</style></head>
<body>
<h1>School Clubs Leadership Academy — Cohort 4</h1>
<p class="lede">${ARTBOARDS.length} designs. Every option says something <b>different</b> — pick by the
message you want to lead with. Applications close <b>${C.deadlineFull}</b>.
Apply link on every asset: <b>${C.displayUrl}</b></p>
<p class="lede">Click any image to open it full size.</p>
${CATS.map(([cat, label, note]) => `
<h2>${label}<small>${note}</small></h2>
<div class="grid">${ARTBOARDS.filter(a => a.cat === cat).map(a => `
  <figure>
    <a class="shot" href="./${FOLDERS[cat]}/${a.id}.png"><img src="./${FOLDERS[cat]}/${a.id}.png" alt="${a.name}"></a>
    <figcaption><b>${a.name}</b><span>${a.w}×${a.h}${a.scale > 1 ? ` @${a.scale}x` : ''}</span><code>${a.id}.png</code></figcaption>
  </figure>`).join('')}</div>`).join('')}
</body></html>`;

await writeFile(join(stage, 'CONTACT SHEET.html'), sheet);

await writeFile(join(stage, 'READ ME FIRST.txt'),
`SCHOOL CLUBS LEADERSHIP ACADEMY — COHORT 4 CAMPAIGN COLLATERAL
==============================================================

${ARTBOARDS.length} designs. Ten options in each category, plus a large-format
master flyer. Each option says something DIFFERENT — pick by the message you
want to lead with, not by which looks prettiest.

START HERE
  Open "CONTACT SHEET.html" in any browser to see all ${ARTBOARDS.length} designs on one
  page. Click any thumbnail to open it full size.

FOLDERS
  1  WhatsApp blast .......... square, survives WhatsApp's preview crop
  2  Instagram Stories ....... text kept clear of Instagram's own UI
  3  Instagram posts ......... 4:5, the tallest the feed allows
  4  Flyers .................. A4 at print resolution (2480 x 3508)
  5  General media ........... Facebook cover, email banner, slide, poster...
  6  PDFs .................... A4/A5/A3, with a TAPPABLE apply link

"WhatsApp message copy.md" has send-ready wording to pair with each
WhatsApp image.

WHICH FILE FOR WHICH JOB
  Posting online ....... use the PNG from folders 1, 2, 3 or 5
  Printing ............. use the PDF from folder 6 — the text is vector, so it
                         stays sharp at any size, and the page is exactly A4
  Emailing a flyer ..... the PDF, so the apply link is clickable
  Noticeboard .......... flyer-8-noticeboard (giant QR) or media-10-a3-poster

THE DETAILS ON EVERY ASSET
  Programme ... ${C.programme} (${C.cohort}, ${C.year})
  Sessions .... ${C.sessionsLine}, ${C.time}
  Venues ...... ${C.locations.join(' and ')}
  Apply ....... ${C.applyUrl}
  Closes ...... ${C.deadlineFull}

TWO THINGS TO KNOW
  1. The deadline is ${C.deadlineFull}. If that changes, every one of these
     files can be regenerated from a single line — ask before editing any
     image by hand, or the set will fall out of step.

  2. The apply link on every asset is the tinyurl above, NOT the website.
     HTTPS is not currently set up on weareleaders.academy, so a browser
     may show a security warning to anyone who types it. Worth fixing before
     the domain is promoted anywhere.

CHECK BEFORE YOU SEND
  Open ${C.applyUrl} and confirm the form is live and accepting responses.
`);

/* Split into two archives. The whole set is ~36 MB, over the 30 MB ceiling on
   most upload paths (and awkward on WhatsApp). Social and print are also the
   way the folders actually get used: one goes to whoever runs the accounts,
   the other to whoever prints and distributes. */
const PARTS = [
  ['Social', ['1 - WhatsApp blast (1080x1080)',
              '2 - Instagram Stories (1080x1920)',
              '3 - Instagram posts (1080x1350)',
              '5 - General media (mixed sizes)']],
  ['Print',  ['4 - Flyers (A4)',
              '6 - PDFs (clickable apply link)']],
];

const zipOne = async (label, folders) => {
  const out = join(root, `${NAME}-${label}.zip`);
  await rm(out, { force: true });
  const paths = [
    ...folders.map(f => `'${join(stage, f)}'`),
    `'${join(stage, 'READ ME FIRST.txt')}'`,
    ...(label === 'Social' ? [`'${join(stage, 'WhatsApp message copy.md')}'`] : []),
  ].join(',');
  // Fastest: PNGs and PDFs are already compressed, so heavy settings buy
  // almost nothing and cost minutes.
  await run('powershell', ['-NoProfile', '-Command',
    `Compress-Archive -Path ${paths} -DestinationPath '${out}' -CompressionLevel Fastest`],
    { timeout: 900_000 });
  const { size } = await stat(out);
  console.log(`${NAME}-${label}.zip — ${(size / 1048576).toFixed(1)} MB`);
};

for (const [label, folders] of PARTS) await zipOne(label, folders);

/* The complete archive: everything, in one organised folder. Larger than the
   30 MB ceiling on most upload paths, which is why the split pair above also
   exists — this one is for Drive, a USB stick, or handing over the whole kit. */
const all = join(root, `${NAME}-ALL.zip`);
await rm(all, { force: true });
await run('powershell', ['-NoProfile', '-Command',
  `Compress-Archive -Path '${stage}' -DestinationPath '${all}' -CompressionLevel Fastest`],
  { timeout: 900_000 });
const allSize = (await stat(all)).size;
console.log(`${NAME}-ALL.zip — ${(allSize / 1048576).toFixed(1)} MB  (complete set)`);

/* A screen-resolution companion that fits under the 30 MB ceiling most upload
   paths impose. Only the @2x print assets are halved; social assets are
   untouched and the PDFs carry over unchanged, so nothing needed for printing
   is lost — the PDF is the better print source anyway (vector text, exact
   page size). */
const shareStage = join(stageRoot, `${NAME}-SHARE`);
await run('powershell', ['-NoProfile', '-Command',
  `Copy-Item -LiteralPath '${stage}' -Destination '${shareStage}' -Recurse`], { timeout: 900_000 });

let halved = 0;
for (const a of ARTBOARDS.filter(x => (x.scale || 1) > 1)) {
  const f = join(shareStage, FOLDERS[a.cat], `${a.id}.png`);
  const tmp = join(shareStage, FOLDERS[a.cat], `_s_${a.id}.png`);
  try {
    await run('ffmpeg', ['-y', '-loglevel', 'error', '-i', f,
      '-vf', `scale=${a.w}:${a.h}:flags=lanczos`, '-compression_level', '100', tmp],
      { timeout: 180_000 });
    await rm(f, { force: true });
    await run('powershell', ['-NoProfile', '-Command',
      `Rename-Item -LiteralPath '${tmp}' -NewName '${a.id}.png'`], { timeout: 60_000 });
    halved++;
  } catch { await rm(tmp, { force: true }); }
}

const share = join(root, `${NAME}-SHARE.zip`);
await rm(share, { force: true });
await run('powershell', ['-NoProfile', '-Command',
  `Compress-Archive -Path '${shareStage}' -DestinationPath '${share}' -CompressionLevel Fastest`],
  { timeout: 900_000 });
console.log(`${NAME}-SHARE.zip — ${((await stat(share)).size / 1048576).toFixed(1)} MB  (${halved} print assets at screen res; PDFs unchanged)`);

await rm(stageRoot, { recursive: true, force: true });
