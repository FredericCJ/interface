// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import assert from 'node:assert/strict';
import test from 'node:test';
import { timeline } from '../src/logic/timeline.ts';
import { timing } from '../src/logic/adders.ts';
import { timeReading } from '../src/logic/adder-readings.ts';

test('playing, seeking and pausing select the same event in both plots', () => {
  let time = 100;
  const clock = timeline(9, 1050, () => time);
  const reference = timeline(9, 1050, () => time);
  clock.play();
  for (let t = -1; t <= 8; t += .5) {
    time = 100 + (t + 1) * 1050;
    clock.sample();
    reference.seek(t + 1);
    assert.equal(clock.position, t + 1);
    assert.equal(clock.position, reference.position);
    assert.equal(clock.event, Math.floor(t) + 1);
    for (const operand of [15, 11]) {
      const frames = timing(operand, 0);
      const expected = frames.findIndex(frame => frame.time === Math.floor(t));
      assert.deepEqual(timeReading(frames, clock.event),
        timeReading(frames, expected));
    }
  }
  assert.equal(clock.state, 'completed');
  assert.equal(reference.state, 'ready');
  clock.play();
  assert.equal(clock.position, 0);
});

test('pause freezes fractional time and speed changes preserve phase', () => {
  let time = 0;
  const clock = timeline(9, 1000, () => time);
  clock.play();
  time += 1250;
  clock.setSpeed(2);
  assert.equal(clock.position, 1.25);
  time += 1625;
  clock.pause();
  assert.equal(clock.position, 4.5); // t = 3.5
  assert.equal(clock.event, 4);
  time += 60000;
  clock.sample();
  assert.equal(clock.position, 4.5);
  clock.play();
  time += 249;
  clock.sample();
  assert.equal(clock.event, 4);
  time++;
  clock.setSpeed(.5);
  assert.equal(clock.position, 5);
  time += 2000;
  clock.sample();
  assert.equal(clock.position, 6);
});

test('discrete steps start at the event displayed during a dwell', () => {
  let time = 0;
  const clock = timeline(4, 1450, () => time);
  clock.play();
  time = 3450;
  clock.pause();
  assert.equal(clock.event, 2);
  assert.ok(clock.position > 2);
  clock.step(-1, clock.event);
  assert.equal(clock.position, 1);
  clock.step(1, clock.event);
  assert.equal(clock.position, 2);
});

test('steps target adjacent events and seeking never resumes', () => {
  const clock = timeline(9, 1050, () => 0);
  clock.play();
  clock.seek(4.5);
  assert.equal(clock.state, 'paused');
  clock.step(-1);
  assert.equal(clock.position, 4);
  clock.step(-1);
  assert.equal(clock.position, 3);
  clock.seek(4.5);
  clock.step(1);
  assert.equal(clock.position, 5);
  clock.seek(-7);
  clock.step(-1);
  assert.equal(clock.position, 0);
  clock.play();
  clock.reset(4);
  assert.equal(clock.position, 4);
  assert.equal(clock.state, 'ready');
  clock.step(1);
  assert.equal(clock.position, 4);
});
