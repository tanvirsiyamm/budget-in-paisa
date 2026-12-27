'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { paisa, remaining, format } = require('./index');

test('decimal fractions sum exactly', () => {
  assert.equal(remaining('0.30', ['0.10', '0.20']), 0n);
});

test('overspending remains visible', () => {
  assert.equal(format(remaining('1', ['1.05'])), '-0.05');
});

test('rejects unsupported precision and trailing text', () => {
  for (const input of ['1.001', '12abc', '-2', '']) assert.throws(() => paisa(input));
});

test('large amounts round-trip', () => {
  const value = '999999999999999999.99';
  assert.equal(format(paisa(value)), value);
});
