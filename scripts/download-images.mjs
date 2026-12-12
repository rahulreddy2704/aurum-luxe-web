// Downloads every image in src/data/images.json from Unsplash into src/assets/images/.
// Usage: npm run images            (skips files that already exist)
//        npm run images -- --force (re-downloads everything)
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const outDir = path.join(root, 'src/assets/images');
const force = process.argv.includes('--force');
const { images } = JSON.parse(await readFile(path.join(root, 'src/data/images.json'), 'utf8'));

await mkdir(outDir, { recursive: true });
const failed = [];

for (const img of images) {
  const dest = path.join(outDir, img.file);
  if (!force) {
    try { await access(dest); console.log(`skip  ${img.file}`); continue; } catch {}
  }
  const url = `https://images.unsplash.com/photo-${img.id}?auto=format&fit=crop&fm=jpg&q=82&w=${img.w}`;
  try {
    const res = await fetch(url);
    const type = res.headers.get('content-type') || '';
    if (!res.ok || !type.startsWith('image/')) throw new Error(`HTTP ${res.status} ${type}`);
    await writeFile(dest, Buffer.from(await res.arrayBuffer()));
    console.log(`ok    ${img.file}`);
  } catch (err) {
    failed.push(img);
    console.log(`FAIL  ${img.file}  (${img.id}) ${err.message}`);
  }
}

if (failed.length) {
  console.log(`\n${failed.length} image(s) failed. Replace their "id" in src/data/images.json with another Unsplash photo of the same subject, then run again.`);
  process.exitCode = 1;
} else {
  console.log('\nAll images present.');
}
