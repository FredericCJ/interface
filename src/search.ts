// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

// Fold punctuation in words without losing C++, C#, signed values or
// the distinction between e.g. binary32 and binary64.
export function searchText(value: string) {
  return value.normalize('NFC').toLowerCase()
    .replace(/[‘’]/g, "'")
    .replace(/(?<=[\p{L}\p{N}])\p{Pd}(?=[\p{L}\p{N}])/gu, ' ')
    .replace(/\s+/gu, ' ').trim();
}
