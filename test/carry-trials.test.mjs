// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { carryTrials } from '../src/logic/carry-trials.ts';
import { chainReading } from '../src/logic/adder-readings.ts';

for (const width of [4, 8]) {
  test(`${width}-bit carry trials match the selected word and its weight`, () => {
    const { presets, cleared } = carryTrials(width);
    const [sign, all, mid, none] = presets;
    const high = 2 ** (width - 1);
    assert.deepEqual(presets.map(t => [t.key, t.a, t.b]), [
      ['sign', high - 1, 1], ['all', 2 * high - 1, 1],
      ['mid', 5, 3], ['none', 2, 5],
    ]);
    assert.equal(sign.a ^ all.a, high);
    assert.ok(sign.reason.includes(`bit ${width - 1}`));
    assert.ok(all.reason.includes(`weighs ${2 * high}`));
    assert.equal(cleared.a, mid.a);
    assert.equal(cleared.b, mid.b & ~2);
    assert.equal(none.a & none.b, 0);
    for (const { a, b, result } of [...presets, cleared]) {
      const total = (a + b).toString(2).padStart(width + 1, '0');
      assert.equal(result, total[0] + ' | ' + total.slice(1));
      assert.equal(result, chainReading(a, b, 0, width, width, width - 1).answer);
    }
  });
}
