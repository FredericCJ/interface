// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { full, half, ripple, signed, timing } from '../src/logic/adders.ts';

test('each input row conserves weight and at most one half adder carries', () => {
  for (const a of [0, 1]) {
    for (const b of [0, 1]) {
      assert.deepEqual(half(a, b), { sum: (a + b) % 2, carry: +(a + b === 2) });
      for (const cin of [0, 1]) {
        const f = full(a, b, cin);
        assert.equal(f.sum, (a + b + cin) % 2);
        assert.equal(f.carry, +(a + b + cin >= 2));
        assert.equal(f.g + f.h, f.carry);
        assert.equal(f.mode, ['Kill', 'Propagate', 'Generate'][a + b]);
      }
    }
  }
});

for (const width of [4, 8]) {
  test(width + '-bit ripple adder agrees with integer addition for every input', () => {
    const modulus = 2 ** width;
    const limit = modulus / 2;
    const decode = n => n < limit ? n : n - modulus;
    for (let a = 0; a < modulus; a++) {
      assert.equal(signed(a, width), decode(a));
      for (let b = 0; b < modulus; b++) {
        for (const cin of [0, 1]) {
          const { sum, carry, overflow, stages } = ripple(a, b, cin, width);
          const unsignedTotal = a + b + cin;
          const signedTotal = decode(a) + decode(b) + cin;
          assert.equal(sum, unsignedTotal % modulus);
          assert.equal(carry, +(unsignedTotal >= modulus));
          assert.equal(overflow, +(signedTotal < -limit || signedTotal >= limit));
          for (let i = 0; i < width; i++) {
            const weight = 2 ** (i + 1);
            const lower = (a % weight) + (b % weight) + cin;
            assert.equal(stages[i].carry, +(lower >= weight));
          }
        }
      }
    }
  });
}

test('each successive transition is one gate delay later along the carry path', () => {
  const frames = timing(15, 0);
  assert.deepEqual(frames.map(f => f.word), [15, 15, 14, 14, 12, 12, 8, 8, 0, 0]);
  assert.deepEqual(frames.map(f => f.carry), [0, 0, 0, 0, 0, 0, 0, 0, 0, 1]);
  for (let i = 1; i < frames.length; i++) {
    const { signals, time } = frames[i];
    const changes = signals.flatMap((v, j) => v !== frames[i - 1].signals[j] ? [j] : []);
    assert.deepEqual(changes, [time]);
  }
});

test('a kill at bit 2 stops the rising edge after the third sum bit', () => {
  const frames = timing(11, 0);
  assert.deepEqual(frames.map(f => f.word), [11, 11, 10, 10, 8, 8, 12, 12, 12, 12]);
  assert.ok(frames.every(f => f.signals[6] === 0 && f.signals[7] === 1 && f.carry === 0));
});

test('the article includes complete truth tables and solved examples without JavaScript', () => {
  const html = readFileSync('dist/articles/binary-adders/index.html', 'utf8');
  assert.equal(html.match(/data-row="/g)?.length, 12);
  for (const example of ['0111 + 0001 = 1000', '1 + 1 = 10₂', '1 + 0 + 1 = 10₂',
    '0111 + 0001 + 0 = 0 | 1000', 't = 8 · C4 | S = 1 | 0000', '1011 + 0001']) {
    assert.ok(html.includes(example), example);
  }
});
