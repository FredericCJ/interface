// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

// Signed requests and absolute limits in newton metres. The letters tag
// provenance in the teaching model. The two stores contain no such tags.
export const commands = {
  A: { request: 80, limit: 20 },
  B: { request: -10, limit: 80 },
} as const;

export type Origin = keyof typeof commands;
type Field = keyof typeof commands.A;
type Pair = Record<Field, number>;
type Memory = Record<Field, Origin>;
type Copy = Record<Field, Origin | null>;

export function limited({ request, limit }: Pair) {
  if (limit < 0) throw new RangeError('Expected a magnitude');
  return Math.max(-limit, Math.min(limit, request));
}

export function signed(value: number) {
  return value > 0 ? '+' + value : String(value).replace('-', '−');
}

// Each side performs two sequentially consistent accesses on separate
// atomic objects. Program order on each side is request, then limit.
export const orders = [
  'RRWW', 'RWRW', 'RWWR', 'WRRW', 'WRWR', 'WWRR',
] as const;
export type Order = typeof orders[number];

export function fieldValue(field: Field, source: Origin | null) {
  if (!source) return '—';
  const n = commands[source][field];
  return field === 'request' ? signed(n) : String(n);
}

function result(copy: Copy) {
  if (!copy.request || !copy.limit) return null;
  const pair = {
    request: commands[copy.request].request,
    limit: commands[copy.limit].limit,
  };
  return {
    ...pair,
    value: limited(pair),
    mixed: copy.request !== copy.limit,
  };
}

export function snapshot(order: Order) {
  const memory: Memory = { request: 'A', limit: 'A' };
  const copy: Copy = { request: null, limit: null };
  function frame(action: string, note: string, field?: Field) {
    return { action, note, field, memory: { ...memory }, copy: { ...copy },
      output: result(copy) };
  }
  const events = [frame('Start', 'Memory holds A. The reader has no copy.')];
  const first = new Set<string>();
  for (const actor of order) {
    const field = first.has(actor) ? 'limit' : 'request';
    first.add(actor);
    const read = actor === 'R';
    if (read) copy[field] = memory[field];
    else memory[field] = 'B';
    const source = memory[field];
    const value = fieldValue(field, source);
    const note = read ? 'The reader copies' : 'The writer stores';
    events.push(frame((read ? 'Read ' : 'Write ') + field,
      note + ' ' + source + '’s ' + field + ' of ' + value + ' N·m.', field));
  }
  return events;
}

export function conclusion(copy: Copy) {
  const output = result(copy);
  if (!output) return 'Waiting for both fields.';
  const origin = output.mixed ? 'Mixed copy' : 'Command ' + copy.request;
  return origin + ' gives ' + signed(output.value) + ' N·m.';
}

// Same attempted preemption each time. When the writer is blocked the
// reader continues. The symbols represent events, not processor time.
export function lockComparison() {
  const separate = snapshot('RWWR');
  const together = snapshot('RRWW');
  const field = [
    ['Start', 0, 'Free'],
    ['R1', 1, 'Free'],
    ['W1', 2, 'Free'],
    ['W2', 3, 'Free'],
    ['R2', 4, 'Free'],
    ['Done', 4, 'Free'],
  ] as const;
  const pair = [
    ['Start', 0, 'Free'],
    ['R1', 1, 'Reader'],
    ['Wait', 1, 'Reader'],
    ['R2', 2, 'Free'],
    ['W1', 3, 'Writer'],
    ['W2', 4, 'Free'],
  ] as const;
  return [field, pair].map((steps, lane) =>
    steps.map(([label, step, owner]) => {
      const frame = (lane ? together : separate)[step];
      const action = label === 'Wait' ? 'Writer waits'
        : label === 'Done' ? 'Both finished' : frame.action;
      return { label, action, owner, copy: frame.copy, output: frame.output };
    }));
}
