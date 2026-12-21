// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  arithmetic, bitRuns, decode, integers, rounded, samples, subtractionRows,
  tieRows, views,
} from '../src/logic/numbers.ts';

test('the same bits give different integers and preserve both zeros', () => {
  assert.deepEqual(views(0x80000000).outputs,
    ['2147483648', '−0', '−2147483648', '−0']);
  const words = Array.from({length: 16}, (_,i) => integers(i, 4));
  assert.deepEqual(words[8], ['8', '−0', '−8']);
  assert.deepEqual(words[13], ['13', '−5', '−3']);
  assert.deepEqual(words[15], ['15', '−7', '−1']);
  assert.equal(new Set(words.map(row => row[2])).size, 16);
  assert.equal(new Set(words.map(row => row[1].replace('−0','0'))).size, 15);
});

test('changing bit 31 leaves two NaN encodings with the same payload', () => {
  for (const word of [0xffffffff, 0x7fffffff]) {
    const { fields, kind } = decode(BigInt(word), 32);
    assert.equal(fields[1], '11111111');
    assert.equal(fields[2], '1'.repeat(23));
    assert.equal(kind, 'NaN');
    assert.equal(views(word).outputs[3], 'NaN');
  }
});

test('two borrows, only one signed overflow', () => {
  assert.deepEqual(subtractionRows(), [
    ['0011 − 0101', '1110', '0', '0', 'No'],
    ['0111 − 1111', '1000', '1', '0', 'Yes'],
    ['1000 − 1000', '0000', '1', '1', 'No'],
  ]);
});

test('the odd significand loses both ties just above 2²⁴', () => {
  assert.deepEqual(tieRows(), [
    ['+1', '16,777,216 (0)', '16,777,218 (1)', '16,777,216'],
    ['+3', '16,777,218 (1)', '16,777,220 (0)', '16,777,220'],
  ]);
});

test('the four-bit adder and subtractor agree with exact arithmetic', () => {
  const signed = n => n < 8 ? n : n - 16;
  for (let a = 0; a < 16; a++) {
    for (let b = 0; b < 16; b++) {
      for (const subtract of [false, true]) {
        const r = arithmetic(a, b, subtract);
        const s = subtract ? -1 : 1;
        const exact = signed(a) + s * signed(b);
        assert.equal(r.sum, (a + s * b + 16) % 16);
        assert.equal(r.carry, Number(subtract ? a >= b : a + b >= 16));
        assert.equal(r.overflow, Number(exact < -8 || exact > 7));
        assert.equal(r.stored, r.overflow
          ? String(signed(r.sum)).replace('-', '−') : '');
        assert.equal(parseInt(r.rows[2], 2), subtract ? 15 - b : b);
        assert.equal(parseInt(r.rows[4], 2), r.sum);
        assert.equal(r.rows[3][3], String(Number(subtract)));
        assert.equal(r.rows[3].slice(0, 3), r.rows[5].slice(1));
      }
    }
  }
});

test('the worked words and decimal tenths have their exact values', () => {
  assert.equal(decode(0xc1540000n, 32).exact, '−13.25');
  assert.equal(decode(0xc02a800000000000n, 64).exact, '−13.25');
  assert.equal(decode(0xc1200000n, 32).exact, '−10');
  assert.equal(decode(0x41200000n, 32).exact, '10');
  assert.equal(decode(0x40100000n, 32).exact, '2.25');
  assert.equal(decode(0x3dcccccDn, 32).exact, '0.100000001490116119384765625');
  assert.equal(decode(0x3fb999999999999an, 64).exact,
    '0.1000000000000000055511151231257827021181583404541015625');
  assert.throws(() => decode(1n << 32n, 32), RangeError);
  assert.throws(() => decode(-1n, 64), RangeError);
});

for (const width of [32, 64]) {
  test('binary' + width + ' bit ranges cover each field once', () => {
    const { fields } = decode(BigInt('0x' + samples[0][width === 32 ? 1 : 2]),
      width);
    let left = width - 1;
    const ranges = fields.map(bits => {
      const runs = bitRuns(bits, left);
      assert.equal(runs.map(r => r.digits).join(''), bits);
      for (const { digits, high } of runs) {
        assert.ok(digits.length >= 1 && digits.length <= 4);
        assert.equal(high, left);
        left -= digits.length;
      }
      return runs.map(r => r.range);
    });
    assert.equal(left, -1);
    assert.deepEqual(ranges[0], [width === 32 ? '31' : '63']);
    assert.deepEqual(ranges[1], width === 32
      ? ['30–27', '26–23'] : ['62–60', '59–56', '55–52']);
    assert.equal(ranges[2][0], width === 32 ? '22–20' : '51–48');
    assert.equal(ranges[2].at(-1), '3–0');
  });

  test('binary' + width + ' field extremes match native reads', () => {
    const data = new DataView(new ArrayBuffer(8));
    const fraction = width === 32 ? 23n : 52n;
    const high = 1n << fraction;
    const sign = 1n << BigInt(width - 1);
    function check(word) {
      data.setBigUint64(0, word);
      const expected = width === 32 ? data.getFloat32(4) : data.getFloat64(0);
      const { fields, exact, hex } = decode(word, width);
      assert.equal(BigInt('0b' + fields.join('')), word);
      assert.equal(BigInt('0x' + hex), word);
      const actual = Number(exact.replace('−','-').replace('∞','Infinity'));
      assert.ok(Object.is(actual, expected), hex);
    }
    for (const row of samples) check(BigInt('0x' + row[width === 32 ? 1 : 2]));
    // Every possible exponent field, including both reserved values.
    for (let e = 0n; e < sign; e += high) {
      for (const f of [0n, 1n, high - 1n]) {
        check(e | f);
        check(sign | e | f);
      }
    }
    assert.equal(decode(1n, width).kind, 'Subnormal');
    assert.equal(decode(high - 1n, width).kind, 'Subnormal');
    assert.equal(decode(high, width).kind, 'Normal');
    assert.equal(decode(sign, width).exact, '−0');
    assert.equal(decode(sign - high, width).kind, 'Infinity');
    assert.equal(decode(sign - 1n, width).kind, 'NaN');
  });

  test('binary' + width + ' ties to even agree with native conversion', () => {
    for (let i = 0; i <= 4; i++) {
      const r = rounded(width, i);
      assert.equal(r.chosen, [0,0,2,4,4][i]);
      const n = BigInt(r.requested);
      const result = width === 32 ? Math.fround(Number(n)) : Number(n);
      assert.equal(BigInt(r.actual), BigInt(result));
    }
  });
}

test('the static article includes worked answers without any scripts', () => {
  const path = 'dist/articles/a-number-in-bits/index.html';
  const html = readFileSync(path, 'utf8');
  for (const value of ['−2147483648', '3 − 5 = −2', 'Normal · −13.25',
    '1.5 + 0.75 = 2.25', '0x41200000', '−1.10101₂ × 2^(3)',
    'Bits 30–27', 'Bits 22–20', 'Bits 3–0',
    '0011 − 0101', '0111 − 1111', '1000 − 1000',
    '16,777,216 (0)', '16,777,218 (1)', '16,777,220 (0)']) {
    assert.ok(html.includes(value), value);
  }
  assert.match(html, /Exact input[^]*?data-requested[^]*?<mn>16777217<\/mn>/);
  assert.match(html, /Stored value[^]*?data-actual[^]*?<mn>16777216<\/mn>/);
});
