// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

// IF-PLATE-05. Evaluate in Chromium after fonts and layout have settled.
// CSS pixels map to points at 96 px per 72 pt in the unscaled print proof.
export function measurePlates() {
  const root = document.documentElement;
  const minimum = matchMedia('print').matches
    ? 8 * 96 / 72 : parseFloat(getComputedStyle(root).fontSize);
  const problems = new Set();
  const transforms = new Map();
  const counts = { labels: 0, scripts: 0 };

  // Compose the linear parts of the HTML transforms. Translation does not
  // affect glyph size. SVG's screen transform includes its viewBox and zoom.
  function matrix(el) {
    if (!el) return new DOMMatrix();
    if (transforms.has(el)) return transforms.get(el);
    const { rotate, scale, transform } = getComputedStyle(el);
    let m = matrix(el.parentElement);
    if (rotate !== 'none') m = m.rotate(parseFloat(rotate));
    if (scale !== 'none') m = m.scale(...scale.split(' ').map(Number));
    if (transform !== 'none') m = m.multiply(new DOMMatrix(transform));
    transforms.set(el, m);
    return m;
  }

  function size(el, style = getComputedStyle(el)) {
    const m = el instanceof SVGGraphicsElement
      ? el.getScreenCTM() : matrix(el).scale(el.currentCSSZoom);
    return Math.hypot(m.c, m.d) * parseFloat(style.fontSize);
  }

  function scriptParent(el, style) {
    // MathML can wrap a script in several nodes, and typesets the numerator
    // and denominator of a compact fraction at script depth too.
    if (el instanceof MathMLElement && Number(style.mathDepth) > 0) {
      let base = el.parentElement;
      while (getComputedStyle(base).mathDepth === style.mathDepth) {
        base = base.parentElement;
      }
      return base;
    }
    return el.closest('sub, sup, tspan.qualifier')?.parentElement;
  }

  function check(el, style, text) {
    const base = scriptParent(el, style);
    const floor = base ? .7 * size(base) : minimum;
    const px = size(el, style);
    counts[base ? 'scripts' : 'labels']++;
    // Computed font sizes are serialised with six significant digits.
    if (!(px + .0001 >= floor)) {
      const plate = el.closest('figure, .comparison, .inline-math, .formula');
      problems.add('IF-PLATE-05 ' + (plate?.id || plate?.className || 'math') +
        ' ' + el.localName + ' ' + text.trim().slice(0, 36) + ' ' +
        px.toFixed(3) + 'px below ' + floor.toFixed(3) + 'px');
    }
  }

  const text = node => node.nodeType === Node.TEXT_NODE && node.data.trim();
  const scope = '.prose :is(figure, .comparison, math) *';
  const visible = { visibilityProperty: true, opacityProperty: true };
  for (const el of document.querySelectorAll(scope)) {
    if (!el.checkVisibility(visible)) continue;
    const style = getComputedStyle(el);
    if (el.matches('.sr-only') && style.clipPath !== 'none') continue;
    if (el.matches('select, input[type=text], input[type=number]')) {
      check(el, style, el.value);
    } else if ([...el.childNodes].some(text)) {
      check(el, style, el.textContent);
    }
    if (el.matches('.listing .number, .slice > *, .timing :is(th, td)')) {
      const before = getComputedStyle(el, '::before');
      if (before.display !== 'none' && /^".+"/.test(before.content)) {
        check(el, before, before.content);
      }
    }
  }
  return { ...counts, problems: [...problems] };
}
