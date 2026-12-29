// Makes the smaller photo copies that phones load (see src/lib/img.ts).
// For every photo in dist/public/assets it writes name-w800.jpg and name-w1200.jpg.
// A photo already narrower than the size is copied as it is, never enlarged.
// Run after the build:  node scripts/images.mjs   (needs sharp; set SHARP_MODULE to its path if not installed here)
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const ASSETS = path.resolve(here, '../dist/public/assets');
const modPath = process.env.SHARP_MODULE;
const sharp = (await import(modPath ? pathToFileURL(createRequire(import.meta.url).resolve(modPath)).href : 'sharp')).default;

let before = 0, small = 0, count = 0;
for (const f of fs.readdirSync(ASSETS)) {
  if (!/\.jpe?g$/i.test(f) || /-w(800|1200)\.jpg$/.test(f)) continue;
  const src = path.join(ASSETS, f);
  const base = src.replace(/\.jpe?g$/i, '');
  const { width } = await sharp(src).metadata();
  for (const w of [800, 1200]) {
    const out = `${base}-w${w}.jpg`;
    if (width <= w) { fs.copyFileSync(src, out); continue; }
    await sharp(src).rotate().resize({ width: w, kernel: 'lanczos3' }).jpeg({ quality: 82, mozjpeg: true }).toFile(out);
  }
  before += fs.statSync(src).size; small += fs.statSync(`${base}-w800.jpg`).size; count++;
}
console.log(`${count} photos: full size ${Math.round(before / 1024)} KB, phone copies (800) ${Math.round(small / 1024)} KB`);
