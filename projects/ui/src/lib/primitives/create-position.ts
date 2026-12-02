import { computed, effect, Signal, signal } from '@angular/core';

export type Placement =
  'top' | 'top-start' | 'top-end' | 'bottom' | 'bottom-start' | 'bottom-end' | 'left' | 'right';

type Side = 'top' | 'bottom' | 'left' | 'right';
type Alignment = 'start' | 'center' | 'end';

export interface Position {
  top: number;
  left: number;
}

export interface PositionOptions {
  placement?: Placement;
  offset?: number;
  padding?: number;
  flip?: boolean;
  matchWidth?: boolean;
  hideWhenDetached?: boolean;
  open?: () => boolean;
  onAnchorHidden?: () => void;
}

export interface PositionResult {
  readonly x: Signal<number>;
  readonly y: Signal<number>;
  readonly placement: Signal<Placement>;
  readonly hidden: Signal<boolean>;
  readonly anchor: Signal<HTMLElement | undefined>;
  readonly floating: Signal<HTMLElement | undefined>;
  readonly setAnchor: (element: HTMLElement | undefined) => void;
  readonly setFloating: (element: HTMLElement | undefined) => void;
  readonly update: () => void;
  readonly styles: Signal<Record<string, string | number | undefined>>;
}

const OPPOSITE: Record<Side, Side> = {
  top: 'bottom',
  bottom: 'top',
  left: 'right',
  right: 'left',
};

function parsePlacement(placement: Placement): { side: Side; alignment: Alignment } {
  const [side, alignment] = placement.split('-');

  return {
    side: side as Side,
    alignment: (alignment as Alignment | undefined) ?? 'center',
  };
}

function getOppositePlacement(placement: Placement): Placement {
  const { side, alignment } = parsePlacement(placement);

  return (alignment === 'center' ? OPPOSITE[side] : `${OPPOSITE[side]}-${alignment}`) as Placement;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(value, Math.max(min, max)));
}

/**
 * Reactive positioning for a floating element.
 *
 * Elements are provided through `setAnchor` / `setFloating`, so either one may be
 * `undefined` until it is mounted (e.g. a floating element rendered inside `@if`).
 * Observers and listeners are (re)attached only while both elements exist and the
 * optional `open` accessor returns `true`.
 *
 * Must be called in an injection context (field initializer or constructor).
 */
export function createPosition(options: PositionOptions = {}): PositionResult {
  const preferredPlacement = options.placement ?? 'bottom-start';
  const offset = options.offset ?? 6;
  const padding = options.padding ?? 8;
  const flip = options.flip ?? true;
  const matchWidth = options.matchWidth ?? false;
  const hideWhenDetached = options.hideWhenDetached ?? true;

  const anchor = signal<HTMLElement | undefined>(undefined);
  const floating = signal<HTMLElement | undefined>(undefined);

  const x = signal(0);
  const y = signal(0);
  const width = signal<number | undefined>(undefined);
  const ready = signal(false);
  const hidden = signal(false);
  const placement = signal<Placement>(preferredPlacement);

  let lastHidden = false;

  function computeCoords(
    anchorRect: DOMRect,
    floatingRect: DOMRect,
    target: Placement,
  ): { top: number; left: number; width?: number } {
    const { side, alignment } = parsePlacement(target);
    const effectiveWidth = matchWidth ? anchorRect.width : floatingRect.width;

    let top: number;
    let left: number;

    if (side === 'top') {
      top = anchorRect.top - floatingRect.height - offset;
    } else if (side === 'bottom') {
      top = anchorRect.bottom + offset;
    } else {
      top = anchorRect.top + (anchorRect.height - floatingRect.height) / 2;
    }

    if (side === 'left') {
      left = anchorRect.left - effectiveWidth - offset;
    } else if (side === 'right') {
      left = anchorRect.right + offset;
    } else if (alignment === 'start') {
      left = anchorRect.left;
    } else if (alignment === 'end') {
      left = anchorRect.right - effectiveWidth;
    } else {
      left = anchorRect.left + (anchorRect.width - effectiveWidth) / 2;
    }

    return { top, left, width: matchWidth ? effectiveWidth : undefined };
  }

  function handleVisibility(outOfView: boolean): void {
    if (!hideWhenDetached) {
      lastHidden = false;
      hidden.set(false);
      return;
    }

    if (lastHidden === outOfView) return;

    lastHidden = outOfView;
    hidden.set(outOfView);

    if (outOfView) options.onAnchorHidden?.();
  }

  function update(
    anchorElement: HTMLElement | undefined = anchor(),
    floatingElement: HTMLElement | undefined = floating(),
  ): void {
    if (!anchorElement || !floatingElement) return;

    const anchorRect = anchorElement.getBoundingClientRect();
    const floatingRect = floatingElement.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const effectiveWidth = matchWidth ? anchorRect.width : floatingRect.width;

    let active = preferredPlacement;
    let coords = computeCoords(anchorRect, floatingRect, active);

    if (flip) {
      const { side } = parsePlacement(active);

      if (side === 'bottom' && coords.top + floatingRect.height > viewportHeight - padding) {
        const opposite = getOppositePlacement(active);
        const flipped = computeCoords(anchorRect, floatingRect, opposite);

        if (flipped.top >= padding) {
          active = opposite;
          coords = flipped;
        }
      } else if (side === 'top' && coords.top < padding) {
        const opposite = getOppositePlacement(active);
        const flipped = computeCoords(anchorRect, floatingRect, opposite);

        if (flipped.top + floatingRect.height <= viewportHeight - padding) {
          active = opposite;
          coords = flipped;
        }
      } else if (side === 'right' && coords.left + effectiveWidth > viewportWidth - padding) {
        const opposite = getOppositePlacement(active);
        const flipped = computeCoords(anchorRect, floatingRect, opposite);

        if (flipped.left >= padding) {
          active = opposite;
          coords = flipped;
        }
      } else if (side === 'left' && coords.left < padding) {
        const opposite = getOppositePlacement(active);
        const flipped = computeCoords(anchorRect, floatingRect, opposite);

        if (flipped.left + effectiveWidth <= viewportWidth - padding) {
          active = opposite;
          coords = flipped;
        }
      }
    }

    x.set(Math.round(clamp(coords.left, padding, viewportWidth - effectiveWidth - padding)));
    y.set(Math.round(clamp(coords.top, padding, viewportHeight - floatingRect.height - padding)));
    width.set(coords.width);
    placement.set(active);
    ready.set(true);
  }

  effect((onCleanup) => {
    const anchorElement = anchor();
    const floatingElement = floating();
    const isOpen = options.open?.() ?? true;

    if (!isOpen || !anchorElement || !floatingElement) {
      lastHidden = false;
      hidden.set(false);
      ready.set(false);
      return;
    }

    update(anchorElement, floatingElement);

    const resizeObserver = new ResizeObserver(() => update(anchorElement, floatingElement));
    resizeObserver.observe(anchorElement);
    resizeObserver.observe(floatingElement);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry) handleVisibility(!entry.isIntersecting);
      },
      { threshold: 0 },
    );
    intersectionObserver.observe(anchorElement);

    const sync = () => update(anchorElement, floatingElement);
    window.addEventListener('scroll', sync, true);
    window.addEventListener('resize', sync);

    onCleanup(() => {
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('scroll', sync, true);
      window.removeEventListener('resize', sync);
    });
  });

  const styles = computed<Record<string, string | number | undefined>>(() => {
    const invisible = hidden() || !ready();

    return {
      position: 'fixed',
      top: `${y()}px`,
      left: `${x()}px`,
      zIndex: 60,
      minWidth: width() !== undefined ? `${width()}px` : undefined,
      visibility: invisible ? 'hidden' : 'visible',
      pointerEvents: invisible ? 'none' : undefined,
    };
  });

  return {
    x,
    y,
    placement,
    hidden,
    anchor,
    floating,
    setAnchor: (element) => anchor.set(element),
    setFloating: (element) => floating.set(element),
    update: () => update(),
    styles,
  };
}
