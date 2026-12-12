// Generates public/og-image.jpg (1200×630) from the signature photo. Run once: node scripts/make-og.mjs
// The output is committed, so builds do not need sharp to render text.
import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const src = path.join(root, 'src/assets/images/hero-signature.jpg');
const out = path.join(root, 'public/og-image.jpg');

const overlay = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2b2620" stop-opacity="0.25"/>
      <stop offset="1" stop-color="#2b2620" stop-opacity="0.9"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <text x="72" y="430" font-family="Georgia, serif" font-size="96" fill="#faf8f4">Aurum &amp; Co.</text>
  <text x="72" y="495" font-family="Georgia, serif" font-size="42" font-style="italic" fill="#c9a96e">Pieces made to be lived in.</text>
  <text x="72" y="560" font-family="Arial, sans-serif" font-size="26" fill="#efe7da">Fine gold, diamond and bridal jewellery, Hyderabad</text>
  <rect x="72" y="92" width="340" height="48" rx="24" fill="none" stroke="#efe7da" stroke-opacity="0.6"/>
  <text x="242" y="123" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" fill="#efe7da">Concept project · illustrative</text>
</svg>`);

const image = await sharp(await readFile(src))
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .composite([{ input: overlay }])
  .jpeg({ quality: 84, mozjpeg: true })
  .toBuffer();

await writeFile(out, image);
console.log(`wrote ${path.relative(root, out)} (${image.length} bytes)`);
