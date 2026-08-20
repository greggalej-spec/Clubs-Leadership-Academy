/* Per-category review pages, each sized to fit one viewport, then screenshot.
   Reviewing at thumbnail scale is the point: bad wraps, orphans, collisions
   and unbalanced whitespace show up here and hide at 100%. */
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import ARTBOARDS from './artboards.mjs';

const run = promisify(execFile);
const here = dirname(fileURLToPath(import.meta.url));
const tmp = join(here, '_review');
await mkdir(tmp, { recursive: true });

const CHROME = process.env.CHROME_PATH ||
  'C:/Program Files/Google/Chrome/Application/chrome.exe';

const CATS = ['whatsapp', 'story', 'post', 'flyer', 'media'];
const only = process.argv[2];

for (const cat of CATS) {
  if (only && cat !== only) continue;
  const items = ARTBOARDS.filter(a => a.cat === cat);
  const cols = 5;
  const cellW = 340;
  // Tallest aspect in the group drives the row height.
  const maxAspect = Math.max(...items.map(a => a.h / a.w));
  const rows = Math.ceil(items.length / cols);
  const pageW = cols * (cellW + 20) + 60;
  const pageH = Math.round(rows * (cellW * maxAspect + 62)) + 120;

  const html = `<!doctype html><html><head><meta charset="utf-8">
<style>
  body{margin:0;background:#0e1a33;color:#dfe7f5;font:13px/1.3 system-ui,sans-serif;padding:24px 30px}
  h1{font-size:19px;margin:0 0 16px;color:#f2c530;letter-spacing:.05em;text-transform:uppercase}
  .g{display:grid;grid-template-columns:repeat(${cols},${cellW}px);gap:20px}
  .c img{width:${cellW}px;height:auto;display:block;background:#000}
  .c p{margin:6px 0 0;font-size:12px;color:#9fb0cd}
</style></head><body>
<h1>${cat} — ${items.length} options</h1>
<div class="g">${items.map(a => `<div class="c">
  <img src="../../export/${a.id}.png">
  <p>${a.id}</p></div>`).join('')}</div>
</body></html>`;

  const page = join(tmp, `${cat}.html`);
  await writeFile(page, html);
  const out = join(tmp, `${cat}.png`);
  await run(CHROME, [
    '--headless=new', '--disable-gpu', '--no-sandbox',
    '--allow-file-access-from-files', '--hide-scrollbars',
    '--virtual-time-budget=9000',
    `--window-size=${pageW},${pageH}`,
    `--screenshot=${out}`,
    pathToFileURL(page).href,
  ], { timeout: 180_000 });
  console.log(`  ${cat.padEnd(9)} ${pageW}x${pageH} -> ${out}`);
}
