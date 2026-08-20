/* Generate the apply-link QR once, as a committed SVG asset.
   Run only when C.applyUrl changes:
       npm i qrcode --no-save && node collateral/build/make-qr.mjs
   Keeping the OUTPUT (not the dependency) in the repo means the static
   site stays dependency-free and renders offline. */
import { createRequire } from 'node:module';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { C } from './content.js';

const require = createRequire(import.meta.url);
const QR = require('qrcode');

const here = dirname(fileURLToPath(import.meta.url));

// High error correction: flyers get photographed off noticeboards at angles.
const svg = await QR.toString(C.applyUrl, {
  type: 'svg',
  errorCorrectionLevel: 'H',
  margin: 0,
  color: { dark: '#0a1733', light: '#00000000' },
});

await writeFile(join(here, '..', 'qr-apply.svg'), svg);
console.log(`qr-apply.svg written for ${C.applyUrl} (ECC level H)`);
