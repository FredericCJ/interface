// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

// A cell displays just one digit. Keep its position first in the spoken
// name and include that digit whenever the word or the selection changes.
export function showBit(button: HTMLButtonElement, value: number) {
  button.textContent = String(value);
  const name = button.dataset.placeName + ', value ' + value;
  button.setAttribute('aria-label', name);
  button.setAttribute('aria-pressed', String(value === 1));
}
