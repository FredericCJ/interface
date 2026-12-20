// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { headFrame, heads } from '../src/logic/quality/beam.ts';

test('both paths reach the turntable before the outputs diverge', () => {
  assert.equal(headFrame(0).entry, 4);
  assert.equal(headFrame(0.5).entry, 42);
  const arrival = headFrame(1);
  assert.equal(arrival.entry, 80);
  assert.equal(arrival.y, 80);
  assert.deepEqual(arrival.photons, Array(5).fill(arrival.scan));
  assert.equal(headFrame(1.5).y, 127);
  assert.equal(headFrame(2).y, 174);
});

test('the electron path sweeps while the photon fan stays symmetric', () => {
  const chamber = headFrame(2);
  const middle = headFrame(2.5);
  const end = headFrame(heads.length - 1);
  assert.equal(chamber.scan, chamber.photons[0]);
  assert.equal(middle.scan, 100);
  assert.equal(end.scan, end.photons.at(-1));
  assert.equal(end.y, 220);
  for (const { photons } of [chamber, middle, end]) {
    assert.equal(photons[2], 100);
    assert.equal(photons[0] + photons[4], 200);
    assert.equal(photons[1] + photons[3], 200);
  }
});
