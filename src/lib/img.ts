import { existsSync } from 'node:fs';
import { join } from 'node:path';
import manifest from '../data/images.json';

const m = manifest as Record<string, string>;

/** Local path if the file is in public/, otherwise the original Square CDN URL. */
export function img(path: string): string {
  if (existsSync(join(process.cwd(), 'public', path))) return path;
  const remote = m[path];
  return remote ? m._base + remote : path;
}
