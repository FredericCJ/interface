// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

// Leveson and Turner, IEEE Computer 26(7), 1993, especially “The software
// problem”. This is one explanatory order, not a log of the controller.
// Letters identify successive entries. They are not stored version fields.
export const entries = { A: 'X-ray', B: 'Electron' } as const;

type Entry = keyof typeof entries;
type Observation = {
  meos: Entry;
  preset?: Entry;
  watch?: boolean;
  geometry?: Entry;
  complete: boolean;
  note: string;
};

export const observations: readonly Observation[] = [
  {
    meos: 'A', complete: true,
    note: 'The keyboard handler has recorded A. The completion flag ' +
      'says that entry reached the command line.',
  },
  {
    meos: 'A', complete: true, preset: 'A', watch: true,
    note: 'Datent reads the high byte of A for the preset. Magnet starts ' +
      'setting the magnets and enables the edit check.',
  },
  {
    meos: 'A', complete: true, preset: 'A', watch: false,
    note: 'The first call to Ptime finds no edit and clears the flag ' +
      'that enables the check. The magnets are still settling.',
  },
  {
    meos: 'B', complete: true, preset: 'A', watch: false,
    note: 'The keyboard handler records the correction, B. The completion ' +
      'flag still reflects the earlier visit to the command line.',
  },
  {
    meos: 'B', complete: true, preset: 'A', watch: false,
    note: 'On a later call Ptime skips the edit check. The preset ' +
      'still comes from A.',
  },
  {
    meos: 'B', complete: true, preset: 'A', watch: false, geometry: 'B',
    note: 'Hand uses the low byte of B to position the turntable. ' +
      'The geometry and preset now belong to different entries.',
  },
  {
    meos: 'B', complete: true, preset: 'A', geometry: 'B',
    note: 'Datent sees completion and advances to the setup test. ' +
      'The preset still belongs to A and the turntable setting to B.',
  },
];

export const channels = [
  { key: 'meos', name: 'Keyboard · MEOS' },
  { key: 'complete', name: 'Completion flag' },
  { key: 'preset', name: 'Datent · preset' },
  { key: 'watch', name: 'Ptime · edit check' },
  { key: 'geometry', name: 'Hand · turntable' },
] as const;

export function reading(state: Observation, key: typeof channels[number]['key']) {
  if (key === 'complete') return state.complete ? 'Yes' : 'No';
  const value = state[key];
  if (value === undefined) return '—';
  if (typeof value === 'boolean') return value ? 'On' : 'Off';
  return value;
}

// Wider view of the same correction. The original X-ray selection put
// the conversion target in the path. Neither the delay to the movement
// nor its trajectory is known. Stop the illustration before irradiation.
export const display = [
  { mode: 'A', target: 'In', ready: false,
    note: 'The X-ray entry selects a high beam current and puts the ' +
      'target in the path.' },
  { mode: 'B', target: 'In', ready: false,
    note: 'The screen shows the correction to electron treatment. ' +
      'The beam current preset still belongs to the X-ray entry.' },
  { mode: 'B', target: 'Out', ready: false,
    note: 'The target moves out of the path. The high beam current ' +
      'preset remains.' },
  { mode: 'B', target: 'Out', ready: true,
    note: 'The console reports readiness for electron treatment. ' +
      'The target is out but the high current preset for X-ray production remains.' },
] as const;

export function consoleReading(step: number) {
  const state = display[step];
  return {
    mode: entries[state.mode],
    target: state.target,
    status: state.ready ? 'Beam ready' : 'Setting up',
    preset: 'High',
    note: state.note,
  };
}
