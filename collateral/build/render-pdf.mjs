/* Print the PDF variants. Chrome carries <a href> through as real clickable
   link annotations, so the apply link and the QR are both tappable in the PDF. */
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { mkdir, stat, readFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { PDF_TARGETS, pdfPageFor } from './generate-pdf.mjs';
import { C } from './content.js';

const run = promisify(execFile);
const here = dirname(fileURLToPath(import.meta.url));
const srcDir = join(here, '..', 'artboards-pdf');
const outDir = join(here, '..', 'export-pdf');
await mkdir(outDir, { recursive: true });

const CHROME = process.env.CHROME_PATH ||
  'C:/Program Files/Google/Chrome/Application/chrome.exe';

let failed = 0;
for (const a of PDF_TARGETS) {
  const out = join(outDir, `${a.id}.pdf`);
  const args = [
    '--headless=new', '--disable-gpu', '--no-sandbox',
    '--allow-file-access-from-files',
    '--no-pdf-header-footer',
    '--virtual-time-budget=6000',
    `--print-to-pdf=${out}`,
    pathToFileURL(join(srcDir, `${a.id}.html`)).href,
  ];
  try {
    await run(CHROME, args, { timeout: 120_000 });
    const { size } = await stat(out);
    // A PDF link annotation stores the target as a literal string, so the
    // apply URL appearing in the file is direct evidence the link survived.
    const raw = await readFile(out, 'latin1');
    const linked = raw.includes(C.applyUrl);
    console.log(`  ok  ${a.id.padEnd(24)} ${pdfPageFor(a)}  ${(size / 1024).toFixed(0).padStart(5)} KB  ${linked ? 'link: OK' : 'link: MISSING'}`);
    if (!linked) failed++;
  } catch (err) {
    failed++;
    console.error(`  FAIL ${a.id}: ${err.message.split('\n')[0]}`);
  }
}

console.log(`\n${PDF_TARGETS.length - failed}/${PDF_TARGETS.length} PDFs with working links.`);
if (failed) process.exit(1);
