/* Render each artboard to PNG with headless Chrome.

   --force-device-scale-factor gives true 2x output for print flyers
   without authoring anything at 2x. --virtual-time-budget makes Chrome
   wait for fonts and images to settle before the shot; without it you
   get intermittent blank or unstyled captures. */
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { mkdir, stat } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import ARTBOARDS from './artboards.mjs';

const run = promisify(execFile);
const here = dirname(fileURLToPath(import.meta.url));
const artDir = join(here, '..', 'artboards');
const outDir = join(here, '..', 'export');
await mkdir(outDir, { recursive: true });

const CHROME = process.env.CHROME_PATH ||
  'C:/Program Files/Google/Chrome/Application/chrome.exe';

const only = process.argv[2];
const targets = only ? ARTBOARDS.filter(a => a.id.includes(only)) : ARTBOARDS;
if (!targets.length) { console.error(`No artboard matches "${only}"`); process.exit(1); }

let failed = 0;
for (const a of targets) {
  const scale = a.scale || 1;
  const src = pathToFileURL(join(artDir, `${a.id}.html`)).href;
  const out = join(outDir, `${a.id}.png`);

  const args = [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-sandbox',
    '--allow-file-access-from-files',
    '--default-background-color=00000000',
    '--virtual-time-budget=4000',
    `--force-device-scale-factor=${scale}`,
    `--window-size=${a.w},${a.h}`,
    `--screenshot=${out}`,
    src,
  ];

  try {
    await run(CHROME, args, { timeout: 90_000 });
    const { size } = await stat(out);
    const px = `${a.w * scale}x${a.h * scale}`;
    console.log(`  ok  ${a.id.padEnd(26)} ${px.padStart(11)}  ${(size / 1024).toFixed(0).padStart(5)} KB`);
  } catch (err) {
    failed++;
    console.error(`  FAIL ${a.id}: ${err.message.split('\n')[0]}`);
  }
}

console.log(`\nRendered ${targets.length - failed}/${targets.length}.`);
if (failed) process.exit(1);
