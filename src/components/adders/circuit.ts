// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import type { full } from '../../logic/adders';

type Cell = ReturnType<typeof full>;

export function signals(cell: Cell, fullAdder: boolean): Record<string, number> {
  const { a, b, cin, p, g, h, sum, carry } = cell;
  const inputs = { A: a, B: b, S: sum };
  return fullAdder
    ? { ...inputs, Cin: cin, P: p, G: g, H: h, Cout: carry }
    : { ...inputs, C: carry };
}

// Drive the wide schematic and its narrow, split equivalent from one state.
export function showCircuit(root: HTMLElement, cell: Cell, fullAdder: boolean,
  step: number, forward: boolean) {
  const values = signals(cell, fullAdder);
  const stage: Record<string, number> = {
    A: 0, B: 0, Cin: 0, P: 1, G: 1, H: 2, S: fullAdder ? 2 : 1, C: 1, Cout: 3,
  };
  const read = (key: string) => stage[key] <= step ? String(values[key]) : '?';
  for (const el of root.querySelectorAll<SVGElement>('[data-key]')) {
    const key = el.dataset.key!;
    el.dataset.bit = read(key);
    el.classList.toggle('flow', forward && stage[key] === step);
  }
  for (const el of root.querySelectorAll<SVGElement>('[data-value]')) {
    el.textContent = read(el.dataset.value!);
  }
  for (const el of root.querySelectorAll<SVGElement>('[data-level]')) {
    el.classList.toggle('active', step === Number(el.dataset.level));
  }
}
