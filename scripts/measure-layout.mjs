// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

// Runs in Chromium. Keep viewport coverage distinct from reading measure.
export function measureLayout({ paired, spaced }) {
  const all = selector => [...document.querySelectorAll(selector)];
  const problems = [];
  const visible = el => el.checkVisibility({ visibilityProperty: true }) &&
    !el.matches('.sr-only, .skip:not(:focus), .hero h1 span[aria-hidden]');
  const name = el => el.id ? '#' + el.id :
    [el.localName, ...el.classList].join('.');
  const bounds = el => el.getBoundingClientRect();
  // Apply DPR to numeric CSS sizes before rounding for comparison.
  const size = el => el.computedStyleMap().get('font-size').value;
  const width = document.documentElement.clientWidth;
  if (document.documentElement.scrollWidth > width) {
    problems.push('Document overflows horizontally');
  }
  for (const selector of ['.bar.wrap', 'main.wrap', '.foot.wrap']) {
    const el = document.querySelector(selector);
    if (!el || bounds(el).left !== 0 || bounds(el).right !== width) {
      problems.push(selector + ' does not span the viewport');
    }
  }
  // Check inside full-width wrappers. The present articles need no
  // IF-ACC-09 exception, including display maths and complete bit patterns.
  for (const el of all('body *')) {
    if (!(el instanceof HTMLElement) || !el.clientWidth || !visible(el)) {
      continue;
    }
    const style = getComputedStyle(el);
    const dx = el.scrollWidth - el.clientWidth;
    // Visible arrowheads extend slightly beyond their line segments.
    const arrow = el.matches('i:empty') && style.overflowX === 'visible';
    if (dx > 0 && !arrow && !el.matches('input, select, textarea')) {
      problems.push(name(el) + ' overflows by ' + dx + 'px');
    }
    if (el.scrollHeight > el.clientHeight &&
        /hidden|clip/.test(style.overflowY)) {
      problems.push(name(el) + ' clipped vertically');
    }
  }
  const stories = all('#stories .story');
  if (stories.length > 1 && all('[data-view=grid]').some(visible)) {
    const [first, second] = stories.map(bounds);
    const grid = document.querySelector('#stories').matches('.grid');
    if (grid ? second.left < first.right : second.top < first.bottom) {
      problems.push('Article placements do not match the selected layout');
    }
  }
  const essential = ['main h1'];
  if (location.pathname.includes('/articles/')) {
    essential.push('.standfirst', '.contents', '.feature-grid .prose p');
  }
  for (const selector of essential) {
    if (!all(selector).some(el => visible(el) && el.innerText.trim())) {
      problems.push('Missing visible ' + selector);
    }
  }
  for (const el of all('.contents a span')) {
    const range = document.createRange();
    range.selectNodeContents(el);
    if (visible(el) && range.getClientRects().length > 1) {
      problems.push('Wrapped section number ' + el.textContent);
    }
  }
  // A companion can move below its explanation. It must not cover it
  // or appear before it. This is independent of the CSS layout mechanism.
  for (const pair of all('.pair')) {
    const [lead, ...items] = [...pair.children].filter(visible);
    if (!lead?.matches('.explain') || !items.length) {
      problems.push('Missing explanation or companion');
    }
    for (const item of items) {
      const a = bounds(lead);
      const b = bounds(item);
      if (b.left < a.right && b.top < a.bottom) {
        problems.push(name(item) + ' overlaps or precedes ' + name(lead));
      }
    }
  }
  const prose = all('.prose > p, .explain > p, p.prose').filter(visible);
  const measure = Math.max(0, ...prose.map(p => bounds(p).width / size(p)));
  for (const p of prose) {
    // Chromium layout coordinates are quantised in 1/64 CSS pixel units.
    if (bounds(p).width > 30 * size(p) + 1 / 64) {
      problems.push('Reading measure above 30em: ' + p.innerText.slice(0, 36));
    }
  }
  const p = all('p').find(visible);
  if (spaced && p) {
    const style = getComputedStyle(p);
    for (const [property, factor] of Object.entries({
      lineHeight: 1.5, marginBlockEnd: 2, letterSpacing: .12, wordSpacing: .16,
    })) {
      if (Math.abs(parseFloat(style[property]) - factor * size(p)) > 1 / 64) {
        problems.push('Spacing override missing: ' + property);
      }
    }
  }
  for (const [selector, family] of [
    ['body', 'Lato'],
    ['.standfirst', 'Interface Text'],
    ['pre code, .word-view strong', 'JetBrains Mono Variable'],
    ['math', 'STIX Two Math'],
  ]) {
    const sample = all(selector).find(visible);
    if (!sample) continue;
    const font = getComputedStyle(sample).fontFamily;
    const loaded = [...document.fonts].some(face =>
      face.family.replace(/["']/g, '') === family && face.status === 'loaded');
    if (!font.includes(family) || !loaded) problems.push('Missing ' + family);
  }

  const sizes = {};
  if (paired) {
    for (const [role, selector] of Object.entries({
      heading: 'h1, h2, h3, h4',
      prose: 'p, .meta, a, .prose li, blockquote',
      caption: 'figcaption, caption, .fig-id',
      label: 'label, button, select, input, summary, th, td, dt, dd, output',
      formula: 'math',
      code: 'code, pre, kbd, samp, .word-view strong, .octets span, .pencil b',
      diagram: 'svg text',
    })) {
      // Include hidden siblings in the index so disappearing labels or
      // changes to repeated items cannot silently shift element matching.
      all(selector).forEach((el, index) => {
        if (!visible(el)) return;
        const text = el.textContent.trim().replace(/\s+/g, ' ').slice(0, 48);
        const id = [role, index, name(el), text].join(' ');
        const transform = el.getScreenCTM?.();
        const scale = transform ? Math.hypot(transform.c, transform.d) : 1;
        const css = size(el);
        sizes[id] = {
          family: getComputedStyle(el).fontFamily,
          physical: css * scale * devicePixelRatio,
        };
      });
    }
  }
  return {
    metrics: [screen.width, screen.height, innerWidth, innerHeight,
      devicePixelRatio],
    problems, measure, sizes,
  };
}
