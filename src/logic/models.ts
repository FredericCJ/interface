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

export function product(rows: bigint, longBytes: 4 | 8, widenFirst: boolean) {
  const bits = widenFirst ? 64 : 8 * longBytes;
  const exact = stride * rows;
  const stored = BigInt.asUintN(bits, exact);
  const hex = stored.toString(16).toUpperCase().padStart(16, '0');
  return {
    bits, exact, stored,
    high: hex.slice(0, 8), low: hex.slice(8),
  };
}
