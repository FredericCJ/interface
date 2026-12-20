// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  duration, jobs, reading, schedule, schedules,
} from '../src/logic/quality/schedule.ts';

test('each Gantt bar accounts for exactly the work after release', () => {
  for (const { bars, slices } of schedules) {
    assert.equal(slices.length, duration);
    let cursor = 0;
    for (const { task, start, end } of bars) {
      assert.equal(start, cursor);
      assert.ok(start >= jobs[task].release && start < end);
      while (cursor < end) assert.equal(slices[cursor++].task, task);
    }
    assert.equal(cursor, duration);
    for (const [name, { work }] of Object.entries(jobs)) {
      assert.equal(slices.filter(s => s.task === name).length, work);
    }
  }
});

test('preemption costs H four milliseconds in the plain mutex case', () => {
  assert.deepEqual(schedules.map(s => s.slices.map(t => t.task).join('')),
    ['LLMMMMLHH', 'LLLHHMMMM', 'LLLHHMMMM']);
  assert.deepEqual(schedules.map(s => s.finish), [9, 5, 5]);
  assert.deepEqual(schedules.map(s => s.margin), [-3, 1, 1]);
  assert.deepEqual(schedules.map(s => s.slices[jobs.H.deadline].high),
    ['blocked', 'finished', 'finished']);
});

test('matching schedules differ at lock and release boundaries', () => {
  const inherit = schedule('inherit').slices;
  const ceiling = schedule('ceiling').slices;
  assert.deepEqual(inherit.slice(0, 4).map(s => s.boosted),
    [false, true, true, false]);
  assert.deepEqual(ceiling.slice(0, 4).map(s => s.boosted),
    [true, true, true, false]);
  assert.deepEqual(inherit.slice(0, 4).map(s => s.high),
    ['unreleased', 'blocked', 'blocked', 'running']);
  assert.deepEqual(ceiling.slice(0, 4).map(s => s.high),
    ['unreleased', 'ready', 'ready', 'running']);
});

test('each boundary yields the next slice or the final result', () => {
  for (let i = 0; i <= duration; i++) {
    const frame = reading(i);
    assert.ok(frame.note);
    assert.deepEqual(frame.running, schedules.map(s =>
      i < duration ? s.slices[i].task + ' runs' : s.result));
  }
  assert.deepEqual(reading(2).running, ['M runs', 'L runs', 'L runs']);
  for (const t of [-1, 1.5, NaN, duration + 1]) {
    assert.throws(() => reading(t), RangeError);
  }
});
