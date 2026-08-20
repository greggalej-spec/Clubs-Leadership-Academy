/* One command to rebuild everything from build/content.js.
   Order matters: tokens are pulled from the site stylesheet first, then the
   artboards are written, checked, and only then rendered. */
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const run = promisify(execFile);
const here = dirname(fileURLToPath(import.meta.url));

const steps = [
  ['sync-tokens.mjs',   'pull design tokens from the live site stylesheet'],
  ['generate.mjs',      'write the artboards'],
  ['generate-pdf.mjs',  'write the print variants'],
  ['verify.mjs',        'check facts, contrast rules and tokens'],
  ['render.mjs',        'render PNGs'],
  ['render-pdf.mjs',    'render PDFs and confirm links survived'],
  ['copy.mjs',          'write the WhatsApp message copy'],
  ['contact-sheet.mjs', 'write the contact sheet'],
];

for (const [script, what] of steps) {
  process.stdout.write(`\n▸ ${what}\n`);
  try {
    const { stdout } = await run(process.execPath, [join(here, script)], {
      timeout: 1_800_000, maxBuffer: 32e6,
    });
    process.stdout.write(stdout.replace(/^/gm, '  '));
  } catch (err) {
    process.stdout.write((err.stdout || '').replace(/^/gm, '  '));
    console.error(`\n✗ ${script} failed:\n${(err.stderr || err.message).slice(0, 2000)}`);
    process.exit(1);
  }
}

console.log(`
▸ layout overflow check is NOT part of this run — it drives Chrome once per
  artboard and takes a couple of minutes. Run it after any layout change:

    node collateral/build/probe.mjs
    node collateral/build/shoot-sheet.mjs   # then LOOK at build/_review/*.png
`);
