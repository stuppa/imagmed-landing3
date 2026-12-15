import assert from 'node:assert/strict';
import test from 'node:test';
import { conteo, mesesRetorno } from './calculadora.ts';

test('mesesRetorno: «—» (null) sin inversión, sin ingreso o con un campo inválido', () => {
  assert.equal(mesesRetorno(1_196_800, 140_800, true), 8.5);
  assert.equal(mesesRetorno(0, 140_800, true), null);
  assert.equal(mesesRetorno(1_000, 0, true), null);
  assert.equal(mesesRetorno(1_000, 140_800, false), null);
});

test('conteo: nunca sale de [desde, hasta], aunque el cuadro traiga una hora anterior al inicio', () => {
  assert.equal(conteo(0, 8.5, -40), 0);
  assert.equal(conteo(2, 0, -40), 2);
  assert.equal(conteo(0, 8.5, 400), 8.5);
  for (let ms = -100; ms <= 500; ms += 10) {
    const v = conteo(3, 8.5, ms);
    assert.ok(v >= 3 && v <= 8.5, `${ms} ms → ${v}`);
  }
});
