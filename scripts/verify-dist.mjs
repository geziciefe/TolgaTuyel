import assert from 'node:assert/strict';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
for (const page of ['index.html', '404.html', 'robots.txt', 'sitemap.xml']) {
  assert(existsSync(join(dist, page)), `Missing generated file: ${page}`);
}
const html = readFileSync(join(dist, 'index.html'), 'utf8');
const localRefs = [...html.matchAll(/\b(?:src|href|srcset)="(\/(?!\/)[^"]*)"/g)].map(m => m[1]);
for (const ref of localRefs) {
  const path = new URL(ref, 'https://tolgatuyel.com').pathname;
  const file = join(dist, decodeURIComponent(path));
  assert(existsSync(file), `Missing referenced file: ${ref}`);
  if (statSync(file).isDirectory()) assert(existsSync(join(file, 'index.html')), `No index: ${ref}`);
}
const gallery = [...html.matchAll(/<img\b[^>]*\bsrc="(\/images\/gallery\/[^"]+)"/g)];
const webp = [...html.matchAll(/<source\b[^>]*\bsrcset="(\/images\/gallery\/[^"]+\.webp)"/g)];
assert.equal(gallery.length, 10, 'Expected ten gallery photographs');
assert.equal(webp.length, 10, 'Expected ten optimized WebP files');
assert.equal(new Set(gallery.map(m => m[1])).size, 10, 'Duplicate gallery photo');
console.log(`Verified ${localRefs.length} local asset references, ten gallery photographs, and four static routes.`);
