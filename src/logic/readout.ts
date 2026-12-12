// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

// The simulators produce a small set of arithmetic readouts. Use the same
// MathML for the initial HTML and for each step, without shipping a TeX
// parser to the reader. Keep the original string as a plain-text alternative.
export function readout(expression: string) {
  const [sum, stored] = expression.split(', stored as ');
  const parts = sum.split(/(−|\+|=|→|\(|\))/u).map(token => token.trim());
  const body = parts.map(token => {
    if (!token) return '';
    if (/^[+−=→()]$/.test(token)) return '<mo>' + token + '</mo>';
    if (/^[01]+₂$/.test(token)) {
      return '<msub><mn>' + token.slice(0,-1) + '</mn><mn>2</mn></msub>';
    }
    if (/^(?:[0-9]+(?:\.[0-9]+)?|\?)$/.test(token)) {
      return '<mn>' + token + '</mn>';
    }
    throw new TypeError('Unexpected arithmetic token');
  });
  if (stored !== undefined) {
    if (!/^−?\d+$/.test(stored)) throw new TypeError('Invalid stored integer');
    body.push('<mtext>, stored as </mtext><mn>' + stored + '</mn>');
  }
  const plain = expression.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  return '<math><semantics><mrow>' + body.join('') + '</mrow>'
    + '<annotation encoding="text/plain">' + plain + '</annotation>'
    + '</semantics></math>';
}

export function showReadout(element: Element, expression: string) {
  element.innerHTML = readout(expression);
}
