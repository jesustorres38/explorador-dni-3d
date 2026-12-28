import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildMrz, mrzCheckDigit } from '../src/three/textures/common.js';

test('mrzCheckDigit coincide con los ejemplos de OACI 9303', () => {
  assert.equal(mrzCheckDigit('D23145890'), '7');
  assert.equal(mrzCheckDigit('L898902C3'), '6');
  assert.equal(mrzCheckDigit('740812'), '2');
  assert.equal(mrzCheckDigit('120415'), '9');
});

test('buildMrz genera tres líneas TD1 de 30 caracteres válidos', () => {
  const lines = buildMrz();
  assert.equal(lines.length, 3);
  for (const line of lines) assert.match(line, /^[A-Z0-9<]{30}$/);
});

test('buildMrz coloca los datos y los dígitos de control', () => {
  // Datos del espécimen oficial (src/assets/referencia-reverso.png)
  const lines = buildMrz({
    surname1: 'ESPAÑOLA',
    surname2: 'ESPAÑOLA',
    name: 'CARMEN',
    sex: 'F',
    birth: '01 01 1980',
    expiry: '02 06 2031',
    dni: '99999999R',
    support: 'CAA000000',
  });
  assert.deepEqual(lines, [
    'IDESPCAA000000499999999R<<<<<<',
    '8001014F3106028ESP<<<<<<<<<<<1',
    'ESPANOLA<ESPANOLA<<CARMEN<<<<<',
  ]);
});
