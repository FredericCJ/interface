// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  channels, consoleReading, display, observations, reading,
} from '../src/logic/quality/tyler.ts';

test('a correction moves the target without revising the high preset', () => {
  const stages = display.map((_, i) => {
    const state = consoleReading(i);
    return [state.mode, state.target, state.preset, state.status];
  });
  assert.deepEqual(stages, [
    ['X-ray', 'In', 'High', 'Setting up'],
    ['Electron', 'In', 'High', 'Setting up'],
    ['Electron', 'Out', 'High', 'Setting up'],
    ['Electron', 'Out', 'High', 'Beam ready'],
  ]);
});

test('the two MEOS readers use different entries across a missed edit', () => {
  const rows = Object.fromEntries(channels.map(({ key }) =>
    [key, observations.map(state => reading(state, key))]));
  assert.deepEqual(rows, {
    meos: ['A', 'A', 'A', 'B', 'B', 'B', 'B'],
    complete: Array(7).fill('Yes'),
    preset: ['—', 'A', 'A', 'A', 'A', 'A', 'A'],
    watch: ['—', 'On', 'Off', 'Off', 'Off', 'Off', '—'],
    geometry: ['—', '—', '—', '—', '—', 'B', 'B'],
  });
  const final = observations.at(-1);
  assert.equal(final.meos, final.geometry);
  assert.notEqual(final.meos, final.preset);
  assert.equal(final.complete, true);
});
