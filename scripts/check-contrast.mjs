// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

// IV-CON. Run inside Chromium on each rendered state. Measure the solid
// paints before glyph antialiasing. Keep one example of each pair per state.
export function measureContrast() {
  const pairs = new Map();
  const problems = new Set();
  const clear = [0, 0, 0, 0];
  const colours = new Map();
  const layers = new Map();

  function rgba(value) {
    if (value === 'none') return clear;
    if (!colours.has(value)) {
      if (!/^rgba?\(/.test(value)) throw Error('Unsupported paint ' + value);
      const [r, g, b, a = 1] = value.match(/[\d.]+/g).map(Number);
      colours.set(value, [r, g, b, a]);
    }
    return colours.get(value);
  }

  function over(front, back) {
    if (!front[3]) return back;
    if (!back[3] || front[3] === 1) return front;
    const rest = back[3] * (1 - front[3]);
    const alpha = front[3] + rest;
    const mix = i => (front[i] * front[3] + back[i] * rest) / alpha;
    return [mix(0), mix(1), mix(2), alpha];
  }

  function fade(paint, opacity) {
    return opacity === 1 ? paint : [...paint.slice(0, 3), paint[3] * opacity];
  }

  // Apply group opacity after painting the contents of each ancestor.
  function render(node, paint) {
    for (; node; node = node.parentElement) {
      if (!layers.has(node)) {
        const style = getComputedStyle(node);
        // The timing diagram uses a solid paper halo at wire crossings.
        const halo = node.matches('.trace path') &&
          style.filter.startsWith('drop-shadow(');
        if (style.backgroundImage !== 'none' ||
            (style.filter !== 'none' && !halo) ||
            style.mixBlendMode !== 'normal') {
          problems.add('Review non-solid backing on ' + node.localName);
        }
        layers.set(node, [rgba(style.backgroundColor), Number(style.opacity)]);
      }
      const [back, opacity] = layers.get(node);
      paint = fade(over(paint, back), opacity);
    }
    if (paint[3] !== 1) problems.add('Unresolved transparent page canvas');
    return paint.slice(0, 3);
  }

  function luminance(rgb) {
    const [r, g, b] = rgb.map(channel => {
      const c = channel / 255;
      return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
    });
    return .2126 * r + .7152 * g + .0722 * b;
  }

  function svgPaint(style, name) {
    return fade(rgba(style[name]), Number(style[name + 'Opacity']));
  }

  function check(el, role, colour, node = el, backing = clear) {
    const kind = role === 'text' ? 'text' : 'non-text';
    let paint = typeof colour === 'string' ? rgba(colour) : colour;
    if (node !== el) paint = fade(paint, Number(getComputedStyle(el).opacity));
    const fg = render(node, over(paint, backing));
    const bg = render(node, backing);
    const foreground = 'rgb(' + fg.join(', ') + ')';
    const background = 'rgb(' + bg.join(', ') + ')';
    const key = kind + ' ' + foreground + ' on ' + background;
    if (pairs.has(key)) return;
    const a = luminance(fg), b = luminance(bg);
    const ratio = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
    const location = [el.parentElement, el].map(n =>
      n.id ? '#' + n.id : [n.localName, ...n.classList].join('.')
    ).join(' > ') + (role === 'text' ? '' : ' ' + role);
    pairs.set(key, { kind, location, foreground, background, ratio });
    if (ratio < (kind === 'text' ? 7 : 3)) {
      problems.add(location + ' ' + key + ' = ' + ratio);
    }
  }

  // During search the dimmed page is inert. Only the dialog is in use.
  const scope = document.querySelector('dialog:modal') ?? document.body;
  if (scope.matches('dialog')) {
    const style = getComputedStyle(scope);
    if (rgba(style.backgroundColor)[3] * style.opacity < 1) {
      problems.add('Review translucent dialog over variable content');
    }
  }
  for (const el of scope.querySelectorAll('*')) {
    if (!el.checkVisibility({ visibilityProperty: true }) ||
        el.matches('.skip:not(:focus), .sr-only')) continue;
    const style = getComputedStyle(el);
    if (el instanceof SVGElement) {
      if (el.matches('.feature-cover, .carry-cover, .chip')) {
        const swatch = name => {
          const hex = style.getPropertyValue('--' + name).trim();
          if (!/^#[0-9a-f]{6}$/i.test(hex)) throw Error('Missing ' + name);
          return [...hex.slice(1).match(/../g).map(x => parseInt(x, 16)), 1];
        };
        for (const face of ['ivory', 'fire', 'lapis', 'sea', 'sun']) {
          check(el, 'edge on ' + face, swatch('key'), el, swatch(face));
        }
        check(el, 'route', swatch('route'));
      } else if (el.matches('.drawing')) {
        // Check the silhouette where it meets the field, not the page.
        const field = el.querySelector(':scope > rect');
        const mark = el.querySelector('[data-mark]');
        if (!field || !mark) problems.add('Missing cover field or motif');
        else check(mark, 'motif', svgPaint(getComputedStyle(mark), 'fill'),
          mark, svgPaint(getComputedStyle(field), 'fill'));
      } else if (el.matches('text, tspan')) {
        // Gate names and terminal values sit on filled shapes in the SVG.
        const shape = el.closest('.logic-gate')?.querySelector('path') ??
          el.closest('text').previousElementSibling;
        const back = shape?.matches('rect, .logic-gate path')
          ? svgPaint(getComputedStyle(shape), 'fill') : clear;
        check(el, 'text', svgPaint(style, 'fill'), el, back);
      } else if (el instanceof SVGGeometryElement
          && !el.closest('.drawing, .feature-cover, .carry-cover')
          && el.closest('button, a, .board, .trace, .quality-panel')) {
        // The two beam paths cross over a strip of paper. The visible
        // mark there is the beam on that strip. Dots have a paper halo.
        if (el.matches('#accelerator-path path[data-gap]')) {
          const beam = el.parentElement.querySelector('[data-stage]');
          check(beam, 'beam on gap', svgPaint(getComputedStyle(beam), 'stroke'),
            beam, svgPaint(style, 'stroke'));
          continue;
        }
        if (el.matches('#accelerator-path [data-marker], ' +
            '#torque-path .point')) {
          check(el, 'dot on halo', svgPaint(style, 'fill'), el,
            svgPaint(style, 'stroke'));
          continue;
        }
        const mark = style.stroke === 'none' ? 'fill' : 'stroke';
        const paint = svgPaint(style, mark);
        check(el, mark, paint);
        if (el.matches('.trace path')) {
          for (const halo of style.filter.match(/rgba?\([^)]+\)/g) ?? []) {
            check(el, 'wire on halo', paint, el, rgba(halo));
          }
        }
      }
      continue;
    }
    const hasText = [...el.childNodes].some(n =>
      n.nodeType === Node.TEXT_NODE && n.data.trim());
    const field = el.matches('select, input') &&
      !el.matches('[type=radio], [type=checkbox], [type=range]');
    if (field || hasText) {
      check(el, 'text', style.color);
    }
    if (el.matches('summary, .slice > *, .listing .number')) {
      for (const pseudo of ['::before', '::after']) {
        const generated = getComputedStyle(el, pseudo);
        if (/^".+"/.test(generated.content) && generated.display !== 'none') {
          // An expanded disclosure draws the sign on its own filled disc.
          check(el, 'text', generated.color, el,
            rgba(generated.backgroundColor));
        }
      }
    }
    if (el.matches('.listing .number')) {
      const label = getComputedStyle(el, '::before');
      if (label.content !== '"' + el.dataset.line + '"' ||
          label.display === 'none') {
        problems.add('Missing listing number ' + el.dataset.line);
      }
      check(el, 'gutter', style.borderInlineEndColor);
    }
    if (el.matches('.listing .marked')) {
      if (!parseFloat(style.borderInlineStartWidth)) {
        problems.add('Missing listing emphasis rail');
      }
      check(el, 'emphasis', style.borderInlineStartColor);
    }
    if (el.matches('.formula, figure[data-figure]') &&
        parseFloat(style.borderTopWidth)) {
      check(el, 'top rule', style.borderTopColor);
    }
    if (el.matches('button, input, select, summary, a:focus-visible')) {
      // The outermost mark is seen against the surrounding surface.
      if (style.outlineStyle !== 'none' && parseFloat(style.outlineWidth)) {
        const inset = parseFloat(style.outlineOffset) <=
          -parseFloat(style.outlineWidth);
        check(el, 'outline', style.outlineColor, inset ? el : el.parentElement);
      } else if (el.matches(':focus-visible')) {
        problems.add('Missing focus outline on ' + (el.id || el.localName));
      } else if (parseFloat(style.borderTopWidth) &&
          rgba(style.borderTopColor)[3]) {
        check(el, 'border', style.borderTopColor, el.parentElement);
      }
      if (el.matches('input:checked, input[type=range]') &&
          style.accentColor !== 'auto') {
        check(el, 'accent', style.accentColor, el.parentElement);
      }
    }
    if (el.matches('.bytes span, .ticks .now') &&
        rgba(style.backgroundColor)[3]) {
      check(el, 'fill', style.backgroundColor, el.parentElement);
    }
    if (el.matches('.waves .trace')) {
      check(el, 'cursor', getComputedStyle(el, '::before').borderLeftColor);
    }
    if (el.matches('.bar nav [aria-current]')) {
      check(el, 'current page', style.borderBottomColor, el.parentElement);
    }
    if (el.matches('.key-line i')) check(el, 'key', style.borderTopColor);
  }
  return { pairs: [...pairs.values()], problems: [...problems] };
}
