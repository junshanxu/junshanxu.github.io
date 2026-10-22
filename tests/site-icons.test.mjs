import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import sharp from 'sharp';

test('cat icons preserve a transparent exterior and an opaque cream face', async () => {
  for (const [path, size] of [['../public/xiaodouni-icon.png', 512], ['../public/apple-touch-icon.png', 180]]) {
    const { data, info } = await sharp(await readFile(new URL(path, import.meta.url))).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    assert.equal(info.width, size);
    assert.equal(info.height, size);
    const alpha = (x, y) => data[(y * size + x) * 4 + 3];
    for (const [x, y] of [[0, 0], [size - 1, 0], [0, size - 1], [size - 1, size - 1]]) assert.equal(alpha(x, y), 0);
    assert.ok(alpha(Math.floor(size / 2), Math.floor(size * 0.7)) > 240, 'cream face must not be erased');
  }
});

test('favicon includes small and large browser sizes', async () => {
  const ico = await readFile(new URL('../app/favicon.ico', import.meta.url));
  assert.equal(ico.readUInt16LE(2), 1);
  assert.equal(ico.readUInt16LE(4), 4);
  assert.deepEqual([0, 1, 2, 3].map(i => ico[6 + i * 16] || 256), [16, 32, 48, 256]);
});
