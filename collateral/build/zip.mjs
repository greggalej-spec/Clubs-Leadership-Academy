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

await writeFile(join(stage, 'READ ME FIRST.txt'),
`SCHOOL CLUBS LEADERSHIP ACADEMY — COHORT 4 CAMPAIGN COLLATERAL
==============================================================

${ARTBOARDS.length} designs. Ten options in each category, plus a large-format
master flyer. Each option says something DIFFERENT — pick by the message you
want to lead with, not by which looks prettiest.

FOLDERS
  1  WhatsApp blast .......... square, survives WhatsApp's preview crop
  2  Instagram Stories ....... text kept clear of Instagram's own UI
  3  Instagram posts ......... 4:5, the tallest the feed allows
  4  Flyers .................. A4, print or share as an image
  5  General media ........... Facebook cover, email banner, slide, poster...
  6  PDFs .................... A4/A5/A3, with a TAPPABLE apply link

"WhatsApp message copy.md" has send-ready wording to pair with each
WhatsApp image.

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
await rm(stageRoot, { recursive: true, force: true });
