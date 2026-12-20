// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

// Representative ABIs, with eight-bit bytes and default structure packing.
// The data model alone does not prescribe the alignment rules below.
export const profiles = [
  { model: 'ILP32', target: 'Arm Cortex-M · AAPCS32', long: 4, pointer: 4 },
  { model: 'LP64', target: 'Linux x86-64 · System V', long: 8, pointer: 8 },
  { model: 'LLP64', target: 'Windows x64 · Microsoft ABI', long: 4, pointer: 8 },
] as const;

type Profile = typeof profiles[number];

export function widths(profile: Profile) {
  return [
    ['int', 4], ['long', profile.long],
    ['long long', 8], ['void *', profile.pointer],
  ] as const;
}

// Field name, byte offset, byte count and unsigned value in the example.
export const bitmapFields = [
  ['biSize', 0, 4, 40],
  ['biWidth', 4, 4, 1920],
  ['biHeight', 8, 4, 1080],
  ['biPlanes', 12, 2, 1],
  ['biBitCount', 14, 2, 24],
] as const;

export function octets(value: number, size: 2 | 4) {
  return Array.from({ length: size }, (_, i) =>
    ((value >>> (8 * i)) & 255).toString(16).padStart(2, '0'));
}

// For these three fields on these ABIs, alignment equals field size.
export function layout(profile: Profile, idLast: boolean) {
  const sizes = { id: 4, len: profile.long, ptr: profile.pointer };
  const order = idLast ? ['len', 'ptr', 'id'] as const
    : ['id', 'len', 'ptr'] as const;
  type Field = keyof typeof sizes | 'pad';
  const segments: { name: Field; offset: number; size: number }[] = [];
  let offset = 0;
  function append(name: Field, size: number) {
    if (size) segments.push({ name, offset, size });
    offset += size;
  }
  function align(boundary: number) {
    append('pad', (boundary - offset % boundary) % boundary);
  }
  for (const name of order) {
    align(sizes[name]);
    append(name, sizes[name]);
  }
  align(Math.max(...Object.values(sizes)));
  return { segments, size: offset };
}

export const stride = 65536n;

export function productEquation(rows: bigint) {
  const a = stride.toLocaleString('en-US');
  const b = rows.toLocaleString('en-US');
  const exact = (stride * rows).toLocaleString('en-US');
  // Let the browser break at the equality on narrow screens.
  return '<math><semantics><mrow>'
    + `<mn>${a}</mn><mo>×</mo><mn>${b}</mn></mrow>`
    + `<annotation encoding="text/plain">${a} × ${b}</annotation>`
    + '</semantics></math> <math><semantics><mrow>'
    + `<mo>=</mo><mn>${exact}</mn>`
    + '<mspace width=".22em"></mspace><mtext>B</mtext></mrow>'
    + `<annotation encoding="text/plain">= ${exact} B</annotation>`
    + '</semantics></math>';
}

export function product(rows: bigint, longBytes: 4 | 8, widenFirst: boolean) {
  const bits = widenFirst ? 64 : 8 * longBytes;
  const exact = stride * rows;
  const stored = BigInt.asUintN(bits, exact);
  const hex = stored.toString(16).toUpperCase().padStart(16, '0');
  const lostHigh = stored === exact ? null
    : (exact >> BigInt(bits)).toString(16).toUpperCase().padStart(8, '0');
  return {
    bits, exact, stored, lostHigh,
    high: hex.slice(0, 8), low: hex.slice(8),
  };
}
