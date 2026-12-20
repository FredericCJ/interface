// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

type State = 'ready' | 'running' | 'paused' | 'completed';

/**
 * One unit of model time separates two consecutive events. Keep elapsed
 * milliseconds relative to a fixed origin so a slow frame or a different
 * refresh rate cannot shift the events. Only the marker interpolates.
 */
export function timeline(total: number, duration: number, now: () => number) {
  let state: State = 'ready';
  let position = total;
  let rate = 1;
  let elapsed = 0;
  let origin = 0;

  function sample() {
    if (state !== 'running') return;
    position = (elapsed + (now() - origin) * rate) / duration;
    if (position >= total) {
      position = total;
      state = 'completed';
    }
  }

  function play() {
    if (state === 'running') return;
    if (state !== 'paused') position = 0;
    elapsed = position * duration;
    origin = now();
    state = 'running';
  }

  function pause() {
    sample();
    if (state === 'running') state = 'paused';
  }

  function setSpeed(speed: number) {
    if (state === 'running') {
      const time = now();
      elapsed += (time - origin) * rate;
      origin = time;
    }
    rate = speed;
    sample();
  }

  function seek(to: number) {
    position = Math.max(0, Math.min(to, total));
    state = position === total ? 'ready' : 'paused';
  }

  // Step from what the reader saw. In a discrete sequence the visible
  // position is an event number, even partway through its dwell time.
  function step(direction: -1 | 1, displayed = position) {
    const target = direction > 0 ? Math.floor(displayed) + 1
      : Math.ceil(displayed) - 1;
    if (target >= 0 && target <= total) seek(target);
  }

  function reset(length = total) {
    total = length;
    seek(total);
  }

  return {
    sample, play, pause, setSpeed, seek, step, reset,
    get position() { return position; },
    get event() { return Math.floor(position); },
    get state() { return state; },
  };
}
