// Resolve a photo by its file name from src/data/images.json. Build-time only.
// Throws during the build if a name is missing, so a typo can never ship a broken image.
import type { ImageMetadata } from 'astro';
import { images as manifest } from '../data/images.json';

const modules = import.meta.glob<{ default: ImageMetadata }>('../assets/images/*.jpg', { eager: true });
const meta = new Map(manifest.map((i) => [i.file, i]));

export function photo(file: string): { src: ImageMetadata; alt: string } {
  const mod = modules[`../assets/images/${file}`];
  const entry = meta.get(file);
  if (!mod || !entry) throw new Error(`Unknown image "${file}". Add it to src/data/images.json and run npm run images.`);
  return { src: mod.default, alt: entry.alt };
}
