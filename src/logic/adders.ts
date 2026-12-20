// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

/** Bits are numbered from the least significant (index 0). */
export const bit = (word: number, index: number) => (word >>> index) & 1;

export const binary = (word: number, width: number) =>
  word.toString(2).padStart(width, '0');

export const signed = (word: number, width: number) =>
  word - bit(word, width - 1) * 2 ** width;

export function half(a: number, b: number) {
  return { sum: a ^ b, carry: a & b };
}

export function full(a: number, b: number, cin: number) {
  const { sum: p, carry: g } = half(a, b);
  const { sum, carry: h } = half(p, cin);
  const mode = g ? 'Generate' : p ? 'Propagate' : 'Kill';
  return { a, b, cin, p, g, h, sum, carry: g | h, mode };
}

export function ripple(a: number, b: number, cin: number, width: 4 | 8) {
  const stages = [];
  let carry = cin;
  let sum = 0;
  for (let i = 0; i < width; i++) {
    const stage = full(bit(a, i), bit(b, i), carry);
    stages.push(stage);
    sum |= stage.sum << i;
    carry = stage.carry;
  }
  const overflow = stages[width - 1].cin ^ carry;
  return { stages, sum, carry, overflow };
}

/**
 * Four identical cells with P and G already stable. Only C0 rises at t=0.
 * Each XOR, AND or OR reads its inputs from the preceding time slice.
 */
export function timing(a: number, b: number) {
  const start = ripple(a, b, 0, 4).stages;
  const frames = [{
    cin: 0,
    cells: start.map(({ sum, h, carry }) => ({ sum, h, carry })),
  }];
  for (let t = 0; t <= 8; t++) {
    const prev = frames.at(-1)!;
    const cells = start.map(({ p, g }, i) => {
      const c = i === 0 ? prev.cin : prev.cells[i - 1].carry;
      return { sum: p ^ c, h: p & c, carry: g | prev.cells[i].h };
    });
    frames.push({ cin: 1, cells });
  }
  return frames.map(({ cin, cells }, k) => ({
    time: k - 1,
    signals: [cin, ...cells.flatMap(s => [s.sum, s.carry])],
    word: cells.reduce((v, s, i) => v | (s.sum << i), 0),
    carry: cells.at(-1)!.carry,
  }));
}

/** Each sample starts at its tick, centred in a ten-unit column. */
export function tracePath(frames: ReturnType<typeof timing>, signal: number) {
  let path = '';
  frames.forEach(({ signals }, index) => {
    const level = signals[signal] ? 4 : 26;
    if (index === 0) path = 'M5 ' + level;
    else if (signals[signal] !== frames[index - 1].signals[signal]) {
      path += ' H' + (index * 10 + 5) + ' V' + level;
    }
  });
  return path + ' H' + frames.length * 10;
}
