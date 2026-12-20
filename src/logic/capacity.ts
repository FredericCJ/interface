// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

export const driveLabels = [1, 2, 4, 8, 12, 16, 20, 24];

// The largest offered drive is well within the exact integer range of Number.
// Only the final binary reading is rounded.
export function capacity(terabytes: number) {
  const bytes = terabytes * 10 ** 12;
  return {
    bytes: bytes.toLocaleString('en-US'),
    tb: String(terabytes),
    size: (bytes / 2 ** 40).toFixed(4),
  };
}

export function readings(terabytes: number) {
  const values = capacity(terabytes);
  const scales = [
    ['bytes', 'Exact count', 'B'],
    ['tb', 'Decimal', 'TB'],
    ['size', 'Binary', 'TiB'],
  ] as const;
  return scales.map(([key, label, unit]) => {
    const number = values[key];
    const rounded = key === 'size';
    const plain = (rounded ? '≈ ' : '') + number + ' ' + unit;
    const math = '<math><semantics><mrow>'
      + (rounded ? '<mo>≈</mo>' : '')
      + `<mn data-${key}>${number}</mn>`
      + `<mspace width=".22em"></mspace><mtext>${unit}</mtext>`
      + `</mrow><annotation encoding="text/plain">${plain}</annotation>`
      + '</semantics></math>';
    return { key, label, math };
  });
}
