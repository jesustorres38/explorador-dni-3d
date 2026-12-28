import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PARTS, PARTS_BY_ID, partAt } from '../src/data/parts.js';
import { FAQ } from '../src/data/faq.js';

test('los ids de las partes son únicos', () => {
  assert.equal(new Set(PARTS.map((p) => p.id)).size, PARTS.length);
});

test('cada región cae dentro de su cara', () => {
  for (const { id, side, region: r } of PARTS) {
    assert.ok(side === 'front' || side === 'back', id);
    assert.ok(r.x >= 0 && r.y >= 0 && r.w > 0 && r.h > 0, id);
    assert.ok(r.x + r.w <= 1 && r.y + r.h <= 1, id);
  }
});

test('partAt encuentra cada parte por el centro de su región', () => {
  for (const { id, side, region: r } of PARTS) {
    assert.equal(partAt(side, r.x + r.w / 2, r.y + r.h / 2)?.id, id);
  }
});

test('partAt distingue la cara y devuelve null fuera de las regiones', () => {
  assert.equal(partAt('front', 0.86, 0.85)?.id, 'can');
  assert.equal(partAt('back', 0.86, 0.85)?.id, 'mrz');
  assert.equal(partAt('front', 0, 0), null);
});

test('cada pregunta frecuente enlaza con una parte existente', () => {
  for (const { part, q } of FAQ) assert.ok(PARTS_BY_ID[part], q);
});
