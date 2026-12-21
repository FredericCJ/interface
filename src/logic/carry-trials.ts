// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import { binary, ripple } from './adders.ts';

// The selected width changes both the top bit and the value of its carry.
// Reuse these inputs and checks on screen, on paper and without scripting.
export function carryTrials(width: 4 | 8) {
  const high = width - 1;
  const maximum = 2 ** width - 1;
  function trial(a: number, b: number, reason: string) {
    const { sum, carry } = ripple(a, b, 0, width);
    return {
      a, b, label: `${a} + ${b}`, reason,
      result: `${carry} | ${binary(sum, width)}`,
    };
  }
  const presets = [
    {
      key: 'sign',
      question: 'Follow the carry from bit 0. Where does it stop?',
      ...trial(maximum >> 1, 1, 'Bit 0 generates a carry. '
        + `Bits 1 to ${high - 1} propagate it. The carry stops at bit ${high}. `
        + `Its value of ${2 ** high} goes into the sum.`),
    },
    {
      key: 'all',
      question: 'Set the top bit of A. Will the carry get through?',
      ...trial(maximum, 1, `Bit ${high} now propagates the carry. `
        + `That last carry weighs ${2 ** width}.`),
    },
    {
      key: 'mid',
      question: 'Compare bits 1 and 2. What if you clear B’s bit 1?',
      ...trial(5, 3, 'Bits 1 and 2 have their operands in opposite orders. '
        + 'Both propagate the carry from bit 0.'),
    },
    {
      key: 'none',
      question: 'For comparison, can any stage start a carry here?',
      ...trial(2, 5, 'No column has two ones. With the carry input low, '
        + 'every carry stays low.'),
    },
  ];
  const cleared = trial(5, 1, 'Bit 1 now has two zeros. It kills the carry '
    + 'and keeps a two in the sum. Bit 2 keeps its four, giving six.');
  return { presets, cleared };
}
