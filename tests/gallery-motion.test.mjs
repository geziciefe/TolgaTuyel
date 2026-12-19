import test from 'node:test';
import assert from 'node:assert/strict';
import { galleryStep } from '../src/lib/gallery-motion.mjs';

test('auto advances one photograph, then gently reverses at both ends', () => {
  const offsets = [0, 220, 580, 800, 1160];
  const max = 970;
  let p = { left: 0, direction: 1 };
  const actual = [];
  for (let i = 0; i < 10; i++) {
    p = galleryStep(offsets, p.left, max, p.direction, true);
    actual.push(p.left);
  }
  assert.deepEqual(actual, [220, 580, 800, 970, 800, 580, 220, 0, 220, 580]);
});
test('manual navigation does not jump across the strip', () => {
  const offsets = [0, 250, 500, 750];
  assert.deepEqual(galleryStep(offsets, 650, 650, 1), { left: 650, direction: 1 });
  assert.deepEqual(galleryStep(offsets, 0, 650, -1), { left: 0, direction: -1 });
});
test('mobile fractional and overscroll coordinates are safe', () => {
  const offsets = [0, 201.5, 522.75];
  assert.equal(galleryStep(offsets, 400.1, 400.5, 1, true).left, 201.5);
  assert.equal(galleryStep(offsets, -12, 400.5, -1, true).left, 201.5);
  assert.equal(galleryStep(offsets, 900, 400.5, 1, true).left, 201.5);
  assert.equal(galleryStep(offsets, 0, 0, 1, true).left, 0);
});
