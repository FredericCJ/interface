// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import {
  full, half, ripple, signed, timing, tracePath,
} from '../src/logic/adders.ts';
import {
  chainReading, gateReading, timeReading, timingRows,
} from '../src/logic/adder-readings.ts';

test('trace readouts reveal only the bits that have reached the output', () => {
  const gate = full(1, 0, 1);
  assert.equal(gateReading(gate, true, 2).result, '1 + 0 + 1 = ?');
  assert.equal(gateReading(gate, true).result, '1 + 0 + 1 = 10₂');
  const sum = (step) => chainReading(7, 1, 0, 4, step, step - 1);
  assert.equal(sum(0).result, '0111 + 0001 + 0 = ? | ????');
  assert.equal(sum(3).result, '0111 + 0001 + 0 = ? | ?000');
  assert.equal(sum(4).result, '0111 + 0001 + 0 = 0 | 1000');
  assert.equal(sum(4).signedStored, 'Stored as −8');
  const trace = timing(15, 0);
  const lastSum = timeReading(trace, trace.length - 2);
  const carry = timeReading(trace, trace.length - 1);
  assert.match(lastSum.note, /S3 falls to 0/);
  assert.deepEqual([lastSum.label, lastSum.carry, lastSum.sum],
    ['t = 7', 0, '0000']);
  assert.match(carry.note, /C4 rises to 1/);
  assert.deepEqual([carry.label, carry.carry, carry.sum],
    ['t = 8', 1, '0000']);
  assert.equal(carry.cursor, '95%');
});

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

test('trace edges are centred on the labelled times, including t = 0', () => {
  const direct = timing(15, 0);
  assert.equal(tracePath(direct, 0), 'M5 26 H15 V4 H100');
  assert.equal(tracePath(direct, 1), 'M5 4 H25 V26 H100');
  assert.equal(tracePath(direct, 8), 'M5 26 H95 V4 H100');
  const stopped = timing(11, 0);
  assert.equal(tracePath(stopped, 5), 'M5 26 H65 V4 H100');
  assert.equal(tracePath(stopped, 8), 'M5 26 H100');
});

test('both timing tables and the stage descriptions exist before scripts', () => {
  const html = readFileSync('dist/articles/binary-adders/index.html', 'utf8');
  const tables = html.match(/<table[^>]*data-samples[^>]*>.*?<\/table>/gs);
  assert.equal(tables?.length, 2);
  for (const [i, a] of [15, 11].entries()) {
    const samples = [...tables[i].matchAll(/<tr[^>]*>(.*?)<\/tr>/gs)]
      .slice(1).map(row => row[1].replace(/<[^>]+>|\s/g, ''));
    const expected = timing(a, 0).map(({time, signals, word}) => {
      const carries = [8, 6, 4, 2, 0].map(j => signals[j]).join('');
      return (time < 0 ? '−1' : time) + carries + word.toString(2).padStart(4, '0');
    });
    assert.deepEqual(samples, expected);
  }
  assert.match(html, /Bit 3\. Carry in 1, sum 1,\s+carry out 0\./);
  assert.match(html, /G OR H gives carry out 1\./);
});

test('the article includes complete truth tables and solved examples without JavaScript', () => {
  const html = readFileSync('dist/articles/binary-adders/index.html', 'utf8');
  assert.equal(html.match(/data-row="/g)?.length, 12);
  for (const example of ['0111 + 0001 = 1000', '0 + 1 = 01₂', '1 + 0 + 1 = 10₂',
    '1011 + 0001']) {
    assert.ok(html.includes(example), example);
  }
  // The chain keeps the carry and sum in a separate unbroken span.
  const chain = html.match(/<figure[^>]*id="carry-chain".*?<strong[^>]*data-result[^>]*>(.*?)<\/strong>/s);
  assert.equal(chain[1].replace(/<[^>]+>/g, '').trim(), '0111 + 0001 + 0 = 0 | 1000');
  const outputs = html.match(/<figure[^>]*id="timing-diagram".*?<\/figure>/s)[0];
  const values = outputs.matchAll(/data-(tick|carry|sum)\b[^>]*>([^<]+)/g);
  assert.deepEqual([...values].map(([, field, value]) => [field, value]), [
    ['tick', 't = 8'], ['carry', '1'], ['sum', '0000'],
    ['carry', '0'], ['sum', '1100'],
  ]);
});

test('the two words distinguish a transient twelve from a settled one', () => {
  assert.deepEqual(timingRows(), [
    ['3', '0 | 1100', '0 | 1000'],
    ['7', '0 | 0000', '0 | 1100'],
    ['8', '1 | 0000', '0 | 1100'],
  ]);
});
