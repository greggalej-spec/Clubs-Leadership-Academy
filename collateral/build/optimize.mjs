/* Lossless PNG re-compression over export/. Chrome writes fast, lightly
   compressed PNGs; re-encoding at max compression typically saves a third
   with byte-identical pixels. Nothing is resized or re-sampled. */
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { readdir, stat, rename, unlink } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const run = promisify(execFile);
const here = dirname(fileURLToPath(import.meta.url));
const dir = join(here, '..', 'export');

const files = (await readdir(dir)).filter(f => f.endsWith('.png'));
let before = 0, after = 0, kept = 0;

for (const f of files) {
  const src = join(dir, f);
  const tmp = join(dir, `_opt_${f}`);
  const b = (await stat(src)).size;
  before += b;
  try {
    await run('ffmpeg', ['-y', '-loglevel', 'error', '-i', src,
                         '-compression_level', '100', tmp], { timeout: 120_000 });
    const a = (await stat(tmp)).size;
    if (a < b) { await rename(tmp, src); after += a; kept++; }
    else { await unlink(tmp); after += b; }
  } catch {
    after += b;
    try { await unlink(tmp); } catch {}
  }
}

const mb = (n) => (n / 1048576).toFixed(1);
console.log(`${files.length} PNGs: ${mb(before)} MB -> ${mb(after)} MB (${kept} improved)`);
