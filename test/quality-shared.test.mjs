// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  apply, initialCopy, memoryExample, orders, schedule, start,
} from '../src/logic/quality/shared.ts';

test('a write leaves the private copy unchanged until a new read', () => {
  const changed = apply(initialCopy, 'write');
  const current = apply(changed, 'read');
  assert.deepEqual(memoryExample, [initialCopy, changed, current]);
  assert.deepEqual(memoryExample.map(({ request, copy }) => [request, copy]),
    [['A', 'A'], ['B', 'A'], ['B', 'B']]);
  assert.deepEqual(apply(current, 'write'), current);
  assert.deepEqual(apply(initialCopy, 'read'), initialCopy);
  assert.throws(() => apply(start, 'approve'), /read before approval/);
});

test('preemption leaves the new request carrying an old approval', () => {
  const { events } = schedule('Between');
  assert.deepEqual(events.map(e => e.task), ['Check', 'Edit', 'Check']);
  assert.deepEqual(events.map(e => e.state), [
    { request: 'A', copy: 'A', ready: false },
    { request: 'B', copy: 'A', ready: false },
    { request: 'B', copy: 'A', ready: true },
  ]);
});

test('each position of the edit has a different result', () => {
  const runs = orders.map(schedule);
  assert.deepEqual(runs.map(r => r.events.map(e => e.action)), [
    ['write', 'read', 'approve'],
    ['read', 'write', 'approve'],
    ['read', 'approve', 'write'],
  ]);
  assert.deepEqual(runs.map(({ state, outcome }) =>
    [state.request, state.copy, state.ready, outcome]), [
    ['B', 'B', true, 'Current'],
    ['B', 'A', true, 'Stale'],
    ['B', 'A', false, 'Waiting'],
  ]);
  // Reordering the display must never mutate the reference states.
  assert.deepEqual(schedule('After'), runs[2]);
  assert.deepEqual(start, { request: 'A', copy: null, ready: false });
});
