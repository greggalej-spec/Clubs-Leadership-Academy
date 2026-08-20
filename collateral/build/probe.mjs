/* Read each artboard's overflow probe back out of the rendered DOM.
   Catches content clipped by the fixed canvas — the failure mode that
   looks perfect in the HTML and loses a line of text in the PNG. */
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import ARTBOARDS from './artboards.mjs';

const run = promisify(execFile);
const here = dirname(fileURLToPath(import.meta.url));
const artDir = join(here, '..', 'artboards');
const CHROME = process.env.CHROME_PATH ||
  'C:/Program Files/Google/Chrome/Application/chrome.exe';

// A couple of px of subpixel rounding is not a real overflow.
const TOLERANCE = 3;
let bad = 0;

for (const a of ARTBOARDS) {
  const src = pathToFileURL(join(artDir, `${a.id}.html`)).href;
  const args = [
    '--headless=new', '--disable-gpu', '--no-sandbox',
    '--allow-file-access-from-files', '--virtual-time-budget=4000',
    `--window-size=${a.w},${a.h}`, '--dump-dom', src,
  ];
  let dom = '';
  try { ({ stdout: dom } = await run(CHROME, args, { timeout: 90_000, maxBuffer: 32e6 })); }
  catch (e) { console.error(`  ERR  ${a.id}: ${e.message.split('\n')[0]}`); bad++; continue; }

  const m = /<title>PROBE\|(-?\d+)\|([^|]*)\|([^<]*)<\/title>/.exec(dom);
  if (!m) { console.error(`  ERR  ${a.id}: probe did not run`); bad++; continue; }
  const px = Number(m[1]);
  if (px > TOLERANCE) {
    // "self" = content spilling out of its own squeezed container, which
    // shows up as text overlapping the next section in the render.
    console.error(`  OVERFLOW ${a.id.padEnd(24)} +${px}px  [${m[2]}]  (${m[3]})`);
    bad++;
  }
}

console.log(`\n${ARTBOARDS.length} probed — ${bad} with clipped content.`);
process.exit(bad ? 1 : 0);
