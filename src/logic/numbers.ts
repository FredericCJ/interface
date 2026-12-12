// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import { binary, ripple, signed } from './adders.ts';

export type Width = 32 | 64;
export const places = [3, 2, 1, 0];
export const fmt = (n: number | bigint) =>
  (Object.is(n, -0) ? '-0' : String(n)).replace('-', '−');

export function integers(word: number, width: 4 | 32) {
  const top = 2 ** (width - 1);
  const magnitude = word >= top ? -(word - top) : word;
  return [word, magnitude, signed(word, width)].map(fmt);
}

export function arithmetic(a: number, b: number, subtract: boolean) {
  const m = Number(subtract);
  const input = b ^ (m * 15);
  const result = ripple(a, input, m, 4);
  const { stages, sum, carry, overflow } = result;
  const rows = [a, b, input].map(word => binary(word, 4));
  for (const k of ['cin', 'sum', 'carry'] as const) {
    rows.push(places.map(i => stages[i][k]).join(''));
  }
  const left = signed(a, 4);
  const right = signed(b, 4);
  const operand = right < 0 ? '(' + fmt(right) + ')' : fmt(right);
  const exact = left + (subtract ? -right : right);
  const expression = fmt(left) + (subtract ? ' − ' : ' + ') + operand;
  const outcome = expression + ' = ' + fmt(exact)
    + (overflow ? ', stored as ' + fmt(signed(sum, 4)) : '');
  const flags = 'C4 = ' + carry + (subtract ? ', borrow = ' + (1 - carry) : '')
    + ', signed overflow = ' + overflow + '.';
  return { ...result, rows, outcome, flags };
}

export const samples = [
  ['−13.25', 'C1540000', 'C02A800000000000'],
  ['0.1 rounded', '3DCCCCCD', '3FB999999999999A'],
  ['One', '3F800000', '3FF0000000000000'],
  ['Next above one', '3F800001', '3FF0000000000001'],
  ['Smallest positive normal', '00800000', '0010000000000000'],
  ['Largest positive subnormal', '007FFFFF', '000FFFFFFFFFFFFF'],
  ['Smallest positive subnormal', '00000001', '0000000000000001'],
  ['Positive zero', '00000000', '0000000000000000'],
  ['Negative zero', '80000000', '8000000000000000'],
  ['Largest finite value', '7F7FFFFF', '7FEFFFFFFFFFFFFF'],
  ['Positive infinity', '7F800000', '7FF0000000000000'],
  ['Quiet NaN', '7FC00000', '7FF8000000000000'],
] as const;

// Write coefficient × 2^power exactly, including binary64 subnormals.
// For a negative power, multiply top and bottom by the same power of 5.
function decimal(coefficient: bigint, power: number) {
  if (coefficient === 0n) return '0';
  if (power >= 0) return String(coefficient << BigInt(power));
  const digits = String(coefficient * 5n ** BigInt(-power)).padStart(1 - power, '0');
  const fraction = digits.slice(power).replace(/0+$/, '');
  return digits.slice(0, power) + (fraction ? '.' + fraction : '');
}

export function decode(word: bigint, width: Width) {
  if (word < 0n || word >= 1n << BigInt(width)) throw new RangeError('Word size');
  const t = width === 32 ? 23 : 52;
  const bias = width === 32 ? 127 : 1023;
  const bits = word.toString(2).padStart(width, '0');
  const fields = [bits[0], bits.slice(1, -t), bits.slice(-t)];
  const negative = bits[0] === '1';
  const sign = negative ? '−' : '';
  const E = parseInt(fields[1], 2);
  const fraction = BigInt('0b' + fields[2]);
  const special = E === 2 * bias + 1;
  const kind = special ? (fraction ? 'NaN' : 'Infinity')
    : E ? 'Normal' : fraction ? 'Subnormal' : 'Zero';
  const exponent = Math.max(1, E) - bias;
  const leading = E ? 1 : 0;
  const coefficient = (BigInt(leading) << BigInt(t)) + fraction;
  const scale = exponent - t;
  const exact = special ? (fraction ? 'NaN' : sign + '∞')
    : sign + decimal(coefficient, scale);
  // Up to 53 bits in the coefficient, hence exactly represented by Number.
  const magnitude = Number(coefficient) * 2 ** scale;
  const compact = special || exact.length <= 20
    ? exact : '≈ ' + sign + String(magnitude);
  const headline = kind + (kind === 'NaN' ? '' : ' · ' + compact);
  const detail = special
    ? 'E = ' + E + '. All exponent bits are 1 and the fraction is '
      + (fraction ? 'nonzero.' : 'zero.')
    : 'E = ' + E + ', e = ' + fmt(exponent) + '. The leading bit is '
      + leading + '.';
  const fixed = fields[2].replace(/0+$/, '') || '0';
  const equation = special ? '' : sign + leading + '.' + fixed + '₂ × 2';
  const power = special ? '' : fmt(exponent);
  const hex = word.toString(16).toUpperCase().padStart(width / 4, '0');
  return { fields, kind, exact, compact, headline, detail, equation, power, hex };
}

export function views(word: number) {
  const integer = integers(word, 32);
  const fp = decode(BigInt(word), 32);
  return {
    hex: '0x' + fp.hex,
    bits: binary(word, 32).match(/.{8}/g)!,
    outputs: [...integer, fp.compact],
  };
}

// On [2^p, 2^(p+1)) the representable integers are two apart.
// At a tie the even significand corresponds to an offset divisible by four.
export function rounded(width: Width, offset: number) {
  const p = width === 32 ? 24 : 53;
  const base = 1n << BigInt(p);
  const stored = Math.round(offset / 4) * 4;
  const chosen = offset % 2 ? stored : offset;
  return {
    p, base, chosen,
    requested: String(base + BigInt(offset)),
    actual: String(base + BigInt(chosen)),
  };
}
