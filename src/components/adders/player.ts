// SPDX-FileCopyrightText: 2026 Frédéric C. J. Ferragne
// SPDX-License-Identifier: AGPL-3.0-only

import { timeline } from '../../logic/timeline';

const labels = {
  ready: 'Trace from start',
  running: 'Pause',
  paused: 'Resume',
  completed: 'Replay',
};

// A figure can also hold static instructions, worked answers and tables.
// Only the live drawing, transport and changing readings sustain playback.
function watchRegions(root: HTMLElement, signal: AbortSignal,
  pause: () => void) {
  const regions = root.querySelectorAll('[data-play-region]');
  const mast = document.querySelector('.mast')!;
  let visibility: IntersectionObserver | undefined;
  // IntersectionObserver margins are immutable. Rebuild when the sticky
  // masthead changes size, including after a menu opens or text resizes.
  const size = new ResizeObserver(() => {
    if (signal.aborted) return;
    visibility?.disconnect();
    const inset = Math.ceil(mast.getBoundingClientRect().height);
    const visible = new Set<Element>();
    // The default zero threshold includes edge contact. Require a
    // positive area inside the reading window.
    visibility = new IntersectionObserver((entries, observer) => {
      if (signal.aborted || observer !== visibility) return;
      // Fold the whole batch before testing. One plot may enter the
      // reading area just as the controls leave it.
      for (const { target, intersectionRect: rect } of entries) {
        if (rect.height && rect.width) visible.add(target);
        else visible.delete(target);
      }
      if (!visible.size) pause();
    }, { rootMargin: `-${inset}px 0px 0px`, threshold: Number.EPSILON });
    for (const el of regions) visibility.observe(el);
  });
  size.observe(mast, { box: 'border-box' });
  signal.addEventListener('abort', () => {
    size.disconnect();
    visibility?.disconnect();
  });
}

// Render logical changes once per event. Only figures with a continuously
// moving quantity need a second callback, for the marker between events.
export function player(root: HTMLElement, total: number,
  render: (index: number, forward: boolean, printing: boolean) => void,
  duration = 1450,
  move?: (position: number) => void) {
  const bar = root.querySelector<HTMLElement>('.transport')!;
  const play = bar.querySelector<HTMLButtonElement>('[data-play]')!;
  const prev = bar.querySelector<HTMLButtonElement>('[data-prev]');
  const next = bar.querySelector<HTMLButtonElement>('[data-next]');
  const count = bar.querySelector<HTMLElement>('[data-count]');
  const speed = bar.querySelector('select');
  const clock = timeline(total, duration, () => performance.now());
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let index = -1;
  let displayed = total;
  // A reduced-motion run holds the last visible tick, even while paused.
  // Keep a hand-set fractional start until the next tick. The clock
  // retains its full precision so resuming preserves the remaining dwell.
  let steppedFrom: number | undefined;
  let frame: number;
  let watching: AbortController | undefined;

  function pause() {
    if (clock.state !== 'running') return;
    clock.pause();
    paint();
  }

  function tick() {
    if (!root.isConnected || document.hidden) return pause();
    clock.sample();
    paint();
  }

  function watch() {
    watching = new AbortController();
    const { signal } = watching;
    watchRegions(root, signal, pause);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) pause();
    }, { signal });
    window.addEventListener('pagehide', pause, { signal });
    reduced.addEventListener('change', pause, { signal });
  }

  function paint() {
    cancelAnimationFrame(frame);
    const running = clock.state === 'running';
    if (running) {
      if (!watching) watch();
      frame = requestAnimationFrame(tick);
    } else if (watching) {
      watching.abort();
      watching = undefined;
    }

    const event = clock.event;
    if (event !== index) {
      render(event, event === index + 1, false);
      index = event;
      if (count) count.textContent = `Step ${index} of ${total}`;
      next?.setAttribute('aria-disabled', String(index === total));
    }
    displayed = !move ? event : steppedFrom === undefined
      ? clock.position : Math.max(steppedFrom, event);
    move?.(displayed);
    if (prev) {
      const disabled = String(displayed === 0);
      if (prev.getAttribute('aria-disabled') !== disabled) {
        prev.setAttribute('aria-disabled', disabled);
      }
    }
    const label = labels[clock.state];
    if (play.dataset.play !== label) {
      play.querySelector('span')!.textContent = label;
      play.dataset.play = label;
    }
  }

  function reset(length = total) {
    steppedFrom = undefined;
    total = length;
    index = -1; // A new input can produce different data at the same event.
    clock.reset(length);
    paint();
  }
  function seek(to: number) {
    steppedFrom = undefined;
    clock.seek(to);
    paint();
  }
  function step(direction: -1 | 1) {
    steppedFrom = undefined;
    clock.step(direction, displayed);
    paint();
  }
  // Borrow the solved rendering for print without seeking the clock,
  // changing the speed or replacing the control that owns keyboard focus.
  let focus: HTMLElement | null = null;
  window.addEventListener('beforeprint', () => {
    pause();
    const active = document.activeElement;
    focus = active instanceof HTMLElement && root.contains(active)
      ? active : null;
    if (index !== total) {
      render(total, false, true);
      move?.(total);
    }
  });
  window.addEventListener('afterprint', () => {
    if (index !== total) {
      render(index, false, false);
      move?.(displayed);
    }
    if (document.activeElement === document.body) {
      focus?.focus({ preventScroll: true });
    }
    focus = null;
  });
  play.onclick = () => {
    if (clock.state === 'running') return pause();
    const start = clock.state === 'paused' ? displayed : 0;
    steppedFrom = reduced.matches ? start : undefined;
    clock.play();
    paint();
  };
  if (prev) prev.onclick = () => {
    if (prev.getAttribute('aria-disabled') !== 'true') step(-1);
  };
  if (next) next.onclick = () => {
    if (next.getAttribute('aria-disabled') !== 'true') step(1);
  };
  speed?.addEventListener('change', () => {
    clock.setSpeed(Number(speed.value));
    paint();
  });
  paint();
  bar.hidden = false;
  return { seek, reset, step, pause };
}
