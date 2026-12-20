// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

// Three jobs on one preemptive core. All releases and service times are
// integral milliseconds. Dispatch and the lock operations cost no time.
export const jobs = {
  L: { release: 0, work: 3 },
  H: { release: 1, work: 2, deadline: 6 },
  M: { release: 2, work: 4 },
} as const;
type Job = keyof typeof jobs;
export const duration = jobs.L.work + jobs.H.work + jobs.M.work;
export const policies = {
  plain: 'Plain mutex',
  inherit: 'Priority inheritance',
  ceiling: 'Immediate ceiling',
} as const;
type Policy = keyof typeof policies;

interface Slice {
  task: Job;
  boosted: boolean;
  high: 'unreleased' | 'blocked' | 'ready' | 'running' | 'finished';
}

// L takes the resource at 0 and keeps it for all of its work. H needs
// it on entry. With immediate ceiling, H cannot even start its request
// while L runs at H's priority. Under inheritance H has already blocked.
export function schedule(policy: Policy) {
  const remaining = { L: jobs.L.work, M: jobs.M.work, H: jobs.H.work };
  const slices: Slice[] = [];
  const bars: { task: Job; start: number; end: number }[] = [];
  for (let time = 0; time < duration; time++) {
    const locked = remaining.L > 0;
    const highReady = time >= jobs.H.release && remaining.H > 0;
    const boosted = locked && (policy === 'ceiling' ||
      (policy === 'inherit' && highReady));
    const mediumReady = time >= jobs.M.release && remaining.M > 0;
    const task = highReady && !locked ? 'H'
      : mediumReady && !boosted ? 'M' : 'L';
    const high = time < jobs.H.release ? 'unreleased'
      : !remaining.H ? 'finished'
      : task === 'H' ? 'running'
      : policy === 'ceiling' ? 'ready' : 'blocked';
    slices.push({ task, boosted, high });
    const last = bars.at(-1);
    if (last?.task === task) last.end++;
    else bars.push({ task, start: time, end: time + 1 });
    remaining[task]--;
  }
  const finish = slices.findLastIndex(s => s.task === 'H') + 1;
  const margin = jobs.H.deadline - finish;
  const reading = margin < 0 ? 'late' : 'on time';
  return {
    policy, slices, bars, finish, margin, label: policies[policy],
    result: `H finishes at ${finish} ms (${reading}).`,
    intervals: bars.map(b => `${b.task} ${b.start}–${b.end}`).join(', '),
  };
}

export const schedules = (Object.keys(policies) as Policy[]).map(schedule);

// Read the interval starting at this tick, except at the final boundary.
export function reading(time: number) {
  if (!Number.isInteger(time) || time < 0 || time > duration) {
    throw new RangeError('Expected a tick in the schedule');
  }
  const running = schedules.map(({ slices, result }) =>
    time === duration ? result : slices[time].task + ' runs');
  const notes = [
    'L takes the resource. Only the immediate ceiling raises its priority now.',
    'H arrives. Both mutexes block H. Inheritance now raises L’s priority. ' +
      'Under the ceiling H is ready but cannot yet run.',
    'M arrives. It preempts L only with the plain mutex. In the other ' +
      'two rows L runs at H’s priority and keeps the processor.',
    'L releases the resource in the last two rows. H starts its work there.',
    'H has one millisecond left to run in the last two rows. It is ' +
      'still blocked in the first.',
    'H has finished in the last two rows. M can run there now.',
    'H is due. With the plain mutex M has just finished and L resumes. ' +
      'H still has all its work ahead of it.',
    'L finally releases the plain mutex. H can start its work.',
    'H needs one more millisecond in the first row.',
    'H missed its deadline by ' + -schedules[0].margin + ' ms with the ' +
      'plain mutex. It finished ' + schedules[1].margin +
      ' ms early with either priority protocol.',
  ];
  return { running, note: notes[time] };
}
