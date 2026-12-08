import { mkdir, cp, copyFile, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = new URL('../', import.meta.url);
const dist = fileURLToPath(new URL('dist/', root));
await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
for (const file of ['index.html', 'manifest.webmanifest']) await copyFile(new URL(file, root), new URL(`dist/${file}`, root));
await cp(new URL('src/', root), new URL('dist/src/', root), { recursive: true });
await cp(new URL('icons/', root), new URL('dist/icons/', root), { recursive: true });

// Service worker: precache every built file under a cache named after their content hash.
async function filesIn(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map((entry) => entry.isDirectory() ? filesIn(path.join(directory, entry.name)) : [path.join(directory, entry.name)]));
  return nested.flat();
}
const files = (await filesIn(dist)).map((file) => path.relative(dist, file).split(path.sep).join('/')).sort();
const hash = createHash('sha256');
for (const file of files) hash.update(file).update(await readFile(path.join(dist, file)));
const version = hash.digest('hex').slice(0, 12);
const template = await readFile(new URL('sw.js', root), 'utf8');
const worker = template
  .replace(/^const VERSION = .*\/\/ build:version$/m, `const VERSION = '${version}';`)
  .replace(/^const FILES = .*\/\/ build:files$/m, `const FILES = ${JSON.stringify(['./', ...files.map((file) => `./${file}`)])};`);
if (worker === template || worker.includes('build:')) throw new Error('sw.js build markers not found');
await writeFile(path.join(dist, 'sw.js'), worker);
console.log(`Built static game: ${dist} (${files.length} files, cache ${version})`);
