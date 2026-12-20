// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  commands, conclusion, fieldValue, limited, lockComparison, orders, signed,
  snapshot,
} from '../src/logic/quality/torque.ts';

test('torque limits apply to the magnitude in either direction', () => {
  assert.equal(signed(limited(commands.A)), '+20');
  assert.equal(signed(limited(commands.B)), '−10');
  for (const limit of [0, 20, 80]) {
    for (const request of [-90, -limit, 0, limit, 90]) {
      const value = limited({ request, limit });
      assert.equal(Math.abs(value), Math.min(Math.abs(request), limit));
      assert.ok(value === 0 || Math.sign(value) === Math.sign(request));
    }
  }
  assert.throws(() => limited({ request: 5, limit: -1 }), RangeError);
});

test('all six sequentially consistent orders track each read independently',
  () => {
    // Exhaust every choice of two read positions. Each load must take the
    // value of the last store to its own field, even if the other changed.
    const all = [];
    for (let a = 0; a < 3; a++) {
      for (let b = a + 1; b < 4; b++) {
        const order = Array.from('WWWW', (s, i) =>
          i === a || i === b ? 'R' : s).join('');
        all.push(order);
        const frames = snapshot(order);
        assert.equal(frames.length, 5);
        for (const [step, frame] of frames.entries()) {
          const request = order.indexOf('W') < a ? 'B' : 'A';
          const limit = order.lastIndexOf('W') < b ? 'B' : 'A';
          assert.deepEqual(frame.copy, {
            request: step > a ? request : null,
            limit: step > b ? limit : null,
          });
          assert.deepEqual(frame.memory, {
            request: step > order.indexOf('W') ? 'B' : 'A',
            limit: step > order.lastIndexOf('W') ? 'B' : 'A',
          });
          if (step <= b) assert.equal(frame.output, null);
          else assert.equal(frame.output.mixed, request !== limit);
        }
      }
    }
    assert.deepEqual(orders, all);
    assert.deepEqual(orders.map(order => snapshot(order).at(-1).output.value),
      [20, 20, 80, -10, -10, -10]);
    assert.equal(conclusion(snapshot('WRRW').at(-1).copy),
      'Mixed copy gives −10 N·m.');
    assert.equal(fieldValue('limit', null), '—');
  });

test('one critical section retains ownership until the second read', () => {
  const [field, pair] = lockComparison();
  assert.equal(field.length, pair.length);
  assert.equal(field[1].owner, 'Free');
  assert.equal(pair[1].owner, 'Reader');
  assert.equal(pair[2].label, 'Wait');
  assert.deepEqual(pair[1].copy, pair[2].copy);
  assert.equal(pair[3].owner, 'Free');
  assert.equal(pair[4].owner, 'Writer');
  assert.equal(pair[5].owner, 'Free');
  assert.deepEqual(pair.map(frame => frame.output?.value ?? null),
    [null, null, null, 20, 20, 20]);
  assert.deepEqual(field.map(frame => frame.output?.value ?? null),
    [null, null, null, null, 80, 80]);
});
