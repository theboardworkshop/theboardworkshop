// Downloads the current site's images from Square's CDN into public/.
// Run once on a machine with normal internet access: npm run fetch-images
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const manifest = JSON.parse(await readFile(new URL('../src/data/images.json', import.meta.url)));
const base = manifest._base;
for (const [local, file] of Object.entries(manifest)) {
  if (local.startsWith('_')) continue;
  const out = join('public', local);
  try { await access(out); console.log('skip', local); continue; } catch {}
  const res = await fetch(base + file);
  if (!res.ok) { console.error('FAILED', res.status, local); continue; }
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, Buffer.from(await res.arrayBuffer()));
  console.log('saved', local);
}
