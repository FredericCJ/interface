// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

// A teaching model with two individually valid requests. Each step is
// indivisible here. In particular, Edit also clears ready when it writes B.
type Version = 'A' | 'B';
type State = Readonly<{
  request: Version;
  copy: Version | null;
  ready: boolean;
}>;
type Action = 'read' | 'write' | 'approve';

export const start: State = { request: 'A', copy: null, ready: false };

export function apply(state: State, action: Action): State {
  switch (action) {
    case 'write': return { ...state, request: 'B', ready: false };
    case 'read': return { ...state, copy: state.request };
    case 'approve':
      if (!state.copy) throw new Error('Check must read before approval');
      return { ...state, ready: true };
  }
}

export const initialCopy = apply(start, 'read');
const changed = apply(initialCopy, 'write');
export const refreshed = apply(changed, 'read');
export const memoryExample = [initialCopy, changed, refreshed];

export const orders = ['Before', 'Between', 'After'] as const;
export type Order = typeof orders[number];

export function schedule(order: Order) {
  const actions: Action[] = ['read', 'approve'];
  actions.splice(orders.indexOf(order), 0, 'write');
  let state = start;
  const events = actions.map(action => {
    state = apply(state, action);
    const task = action === 'write' ? 'Edit' : 'Check';
    const label = action === 'read' ? 'Read ' + state.copy
      : action === 'write' ? 'Write ' + state.request
      : 'Set ready';
    return { action, task, label, state };
  });
  const outcome = !state.ready ? 'Waiting'
    : state.request === state.copy ? 'Current' : 'Stale';
  const note = !state.ready
    ? 'Edit clears ready. The new request still needs a check.'
    : state.request === state.copy
      ? 'Check reads the new request and approves that same version.'
      : 'Check approves its old copy. The new request has never been checked.';
  return { order, events, state, outcome, note };
}
