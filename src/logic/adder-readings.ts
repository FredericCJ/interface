// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

// These labels are shared by the static page and the interactive traces.
import { binary, ripple, signed, timing, type full } from './adders.ts';

const fmt = (n: number) => String(n).replace('-', '−');

export function gateReading(cell: ReturnType<typeof full>, isFull: boolean,
  step = isFull ? 3 : 1) {
  const { a, b, cin, p, g, h, sum, carry } = cell;
  const terms = isFull ? [a, b, cin] : [a, b];
  const done = step === (isFull ? 3 : 1);
  const output = done ? `${carry}${sum}₂` : '?';
  const notes = [
    'Trace A and B from left to right. Each dot sends a signal to both gates.',
    isFull ? `A XOR B gives P = ${p}. A AND B gives G = ${g}.`
      : `XOR gives S = ${sum}. AND gives C = ${carry}. `
        + 'Read C first because it carries twice the weight of S.',
    `The second half adder takes P = ${p} and a carry of ${cin}. `
      + `It produces S = ${sum} and H = ${h}.`,
    `The sum bit is S = ${sum}. `
      + `The OR gate combines G = ${g} and H = ${h} `
      + `to give a carry of ${carry}.`,
  ];
  const source = g ? 'First half carries (G).'
    : h ? 'Second half carries (H).' : 'Neither half carries.';
  return {
    result: terms.join(' + ') + ' = ' + output,
    note: notes[step],
    source: isFull && done ? source : '',
  };
}

export const chainStart = { width: 4, a: 7, b: 1, cin: 0 } as const;

export function chainReading(a: number, b: number, c: number, width: 4 | 8,
  step: number, index: number) {
  const { stages, sum, carry, overflow } = ripple(a, b, c, width);
  const equation = [binary(a, width), binary(b, width), c].join(' + ');
  const pending = width - step;
  const bits = '?'.repeat(pending) + binary(sum, width).slice(pending);
  const result = `${equation} = ${step === width ? carry : '?'} | ${bits}`;
  const stage = stages[index];
  const note = !stage
    ? `Begin at bit 0 with a carry of ${c}. `
      + 'A question mark means the output is pending.'
    : index >= step
      ? `Bit ${index} · ${stage.mode}. Sum and carry out are pending. `
        + `Advance to step ${index + 1} to see both outputs.`
      : `Bit ${index} · ${stage.mode}. ${stage.a} + ${stage.b} + ${stage.cin} `
        + `gives sum ${stage.sum} and carry ${stage.carry}. `
        + `P = ${stage.p}, G = ${stage.g}, H = ${stage.h}.`;
  const sa = signed(a, width), sb = signed(b, width);
  const extra = c ? ' + 1' : '';
  const right = sb < 0 ? '(' + fmt(sb) + ')' : sb;
  return {
    stages, result, note, carry, overflow,
    check: `${stages[width - 1].cin} XOR ${carry} = ${overflow}`,
    unsigned: [`${a} + ${b}${extra}`, '= ' + (a + b + c)],
    signed: [`${fmt(sa)} + ${right}${extra}`, '= ' + fmt(sa + sb + c)],
    unsignedStored: 'Stored as ' + sum,
    signedStored: 'Stored as ' + fmt(signed(sum, width)),
  };
}

export const operands = [0b1111, 0b1011];
// The article compares the transient twelve with both final samples.
export function timingRows() {
  const plots = operands.map(a => timing(a, 0));
  return [3, 7, 8].map(t => [
    String(t),
    ...plots.map(frames => {
      const { carry, word } = frames[t + 1]; // The first tick is −1.
      return carry + ' | ' + binary(word, 4);
    }),
  ]);
}

export const stimulus = (a: number) =>
  `A = ${binary(a, 4)}, B = 0000. C0 rises at t = 0.`;

export const wireNames = ['C0','S0','C1','S1','C2','S2','C3','S3','C4'];

export function timeReading(frames: ReturnType<typeof timing>, step: number) {
  const { time, carry, word, signals } = frames[step];
  const label = 't = ' + fmt(time);
  const result = `${label} · C4 | S = ${carry} | ${binary(word, 4)}`;
  const changed = signals.map((bit, i) =>
    step > 0 && bit !== frames[step - 1].signals[i]);
  const changes = wireNames.flatMap((name, i) => changed[i]
    ? [name + (signals[i] ? ' rises to 1.' : ' falls to 0.')] : []);
  const settled = frames.slice(step + 1).every(frame =>
    frame.signals.every((bit, i) => bit === signals[i]));
  // For the selected operands, B is zero. A blocked carry stays low.
  const stop = frames.at(-1)!.signals.findIndex((v, i) => !(i % 2) && !v);
  const reason = !step
    ? 'The inputs have settled. The incoming carry is still 0.'
    : changed[0] ? 'The other wires still hold their previous values.'
    : !changes.length && stop > 0
      ? `Bit ${stop / 2 - 1} held ${wireNames[stop]} low. `
        + `No transition reaches bit ${stop / 2}.`
    : settled ? 'The outputs have settled.'
    : changed.some((v, i) => v && i % 2)
      ? 'This sum bit responds through one XOR gate.'
      : 'This carry follows the AND and OR gates.';
  return {
    label, result, changed, note: [...changes, reason].join(' '),
    cursor: (step + 0.5) / frames.length * 100 + '%',
  };
}
