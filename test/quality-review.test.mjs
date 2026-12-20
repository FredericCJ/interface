// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  acknowledgementTrace, decisions, receive,
} from '../src/logic/quality/review.ts';

test('T1 exposes a premature ready bit before a valid reply masks it', () => {
  const trace = acknowledgementTrace('A');
  assert.deepEqual(trace.map(f => f.label), [
    'Before transmission', 'Send A · +20 N·m', 'Send B · −10 N·m',
    'Reply A', 'Reply B',
  ]);
  assert.deepEqual(trace.map(f => [f.bare, f.guarded]), [
    ['Idle', 'Idle'], ['A pending', 'A pending'], ['B pending', 'B pending'],
    ['B accepted', 'B pending'], ['B accepted', 'B accepted'],
  ]);
  assert.ok(trace[3].stale);
  assert.equal(trace[3].confirmed, null);
  assert.equal(trace[4].confirmed, 'B');
});

test('an old reply cannot erase the acknowledgement of B', () => {
  const frames = acknowledgementTrace('B');
  const [accepted, late] = frames.slice(3);
  assert.deepEqual(frames.slice(3).map(f => f.label), ['Reply B', 'Reply A']);
  assert.equal(accepted.confirmed, 'B');
  assert.equal(late.confirmed, 'B');
  assert.equal(late.stale, true);
  assert.match(late.note, /leaves B confirmed/);
});

test('a new send clears previous confirmation and a stale duplicate', () => {
  const [, first] = acknowledgementTrace('A');
  const reply = { kind: 'reply', id: 'A' };
  const a = receive(first, reply);
  assert.equal(a.confirmed, 'A');
  assert.deepEqual(receive(a, reply), a);
  const b = receive(a, { kind: 'send', id: 'B' });
  assert.deepEqual(b, { current: 'B', confirmed: null, ready: false });
  assert.deepEqual(receive(b, reply),
    { current: 'B', confirmed: null, ready: true });
});

test('the identity check assumes distinct IDs for outstanding replies', () => {
  const [, first] = acknowledgementTrace('A');
  // Model the gap in the evidence. Reusing A makes a previous session’s
  // reply indistinguishable from the acceptance of the new A.
  const oldReply = { kind: 'reply', id: 'A' };
  const afterRestart = receive(first, { kind: 'send', id: 'A' });
  assert.equal(receive(afterRestart, oldReply).confirmed, 'A');
  assert.match(decisions[2].reason, /restart/);
  assert.match(decisions[2].reason, /independent verification/);
});
