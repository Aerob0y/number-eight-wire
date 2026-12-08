import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);

test('manifest works under the Pages subpath and its icons exist', () => {
  const manifest = JSON.parse(readFileSync(new URL('manifest.webmanifest', root), 'utf8'));
  for (const key of ['start_url', 'scope', 'id']) assert.equal(manifest[key], './', key);
  assert.equal(manifest.display, 'standalone');
  assert.ok(manifest.name && manifest.short_name.length <= 12);
  for (const size of ['192x192', '512x512']) assert.ok(manifest.icons.some((icon) => icon.sizes === size && icon.type === 'image/png'), size);
  assert.ok(manifest.icons.some((icon) => icon.purpose === 'maskable'));
  for (const icon of manifest.icons) {
    assert.ok(!icon.src.startsWith('/'), `${icon.src} must be relative`);
    assert.ok(existsSync(new URL(icon.src, root)), icon.src);
  }
  const html = readFileSync(new URL('index.html', root), 'utf8');
  assert.match(html, /<link rel="manifest" href="\.\/manifest\.webmanifest"/);
  assert.match(html, /src="\.\/src\/pwa\.js"/);
});

test('build gives the service worker a content-hash cache and the full file list', () => {
  execFileSync(process.execPath, [new URL('scripts/build.mjs', root).pathname], { stdio: 'ignore' });
  const worker = readFileSync(new URL('dist/sw.js', root), 'utf8');
  const version = worker.match(/^const VERSION = '([0-9a-f]{12})';$/m)?.[1];
  assert.ok(version, 'version replaced');
  const files = JSON.parse(worker.match(/^const FILES = (\[.*\]);$/m)[1]);
  for (const file of ['./', './index.html', './manifest.webmanifest', './src/app.js', './src/styles.css', './icons/icon-192.png']) assert.ok(files.includes(file), file);
  assert.ok(!files.includes('./sw.js'));
  assert.ok(files.every((file) => file.startsWith('./')));
  assert.doesNotMatch(worker, /build:(version|files)/);
});
