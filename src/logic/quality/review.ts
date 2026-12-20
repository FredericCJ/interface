// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import { commands, limited, signed, type Origin } from './torque.ts';

// One session, two distinct commands. A reply records acceptance of a
// command. Nothing in this model senses the torque at the wheels.
export type Command = Origin;
export type Message = { kind: 'send' | 'reply', id: Command };

interface Receiver {
  current: Command | null;
  ready: boolean;
  confirmed: Command | null;
}

const empty: Receiver = { current: null, ready: false, confirmed: null };

export function receive(state: Receiver, message: Message): Receiver {
  const { kind, id } = message;
  if (kind === 'send') return { current: id, ready: false, confirmed: null };
  // Compare two policies against the very same arrival. The bare bit
  // remembers only that *some* reply arrived since the latest send.
  return {
    current: state.current,
    ready: true,
    confirmed: id === state.current ? id : state.confirmed,
  };
}

function snapshot(state: Receiver, message?: Message) {
  const { current, ready, confirmed } = state;
  const waiting = current ? current + ' pending' : 'Idle';
  const credited = (id: Command) => id + ' accepted';
  const bare = current && ready ? credited(current) : waiting;
  const guarded = confirmed ? credited(confirmed) : waiting;
  const stale = message?.kind === 'reply' && message.id !== current;
  let note = 'The controller has yet to send a command.';
  if (message) {
    if (message.kind === 'send') {
      note = message.id === 'A'
        ? 'Both policies wait for A.'
        : 'B supersedes A. The controller clears the ready bit.';
    } else if (stale) {
      note = confirmed
        ? 'The late reply for A leaves B confirmed.'
        : 'The bit credits B too early. The identity check rejects A and '
          + 'waits for B.';
    } else {
      note = 'The reply to B arrives. Both policies now have evidence for B.';
    }
  }
  return {
    ...state, message, bare, guarded, stale, note,
    label: !message ? 'Before transmission' : message.kind === 'send'
      ? `Send ${message.id} · ${signed(limited(commands[message.id]))} N·m`
      : `Reply ${message.id}`,
  };
}

export function acknowledgementTrace(first: Command) {
  const messages: Message[] = [
    { kind: 'send', id: 'A' }, { kind: 'send', id: 'B' },
    { kind: 'reply', id: first },
    { kind: 'reply', id: first === 'A' ? 'B' : 'A' },
  ];
  let state = empty;
  const frames = [snapshot(state)];
  for (const message of messages) {
    state = receive(state, message);
    frames.push(snapshot(state, message));
  }
  return frames;
}

export const decisions = [
  {
    action: 'Release now',
    verdict: 'This run leaves a gap.',
    reason: 'A and B have different identifiers. The test never asks what '
      + 'happens if a restart makes an old identifier current again.',
  },
  {
    action: 'Repeat this run, then release',
    verdict: 'Repetition keeps the same assumption.',
    reason: 'Even a thousand passes without a restart would leave identifier '
      + 'reuse untested. Change the sequence.',
  },
  {
    action: 'Hold for further evidence',
    verdict: 'Hold the release.',
    reason: 'Test the release build on the target. Delay a reply across a '
      + 'restart and reuse its identifier. Require independent verification '
      + 'that the old reply cannot authorise the new command.',
  },
] as const;
