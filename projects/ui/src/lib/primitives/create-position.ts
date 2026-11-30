import { signal } from '@angular/core';

export type Placement =
  | 'top-start'
  | 'top-center'
  | 'top-end'
  | 'bottom-start'
  | 'bottom-center'
  | 'bottom-end'
  | 'inline-start'
  | 'inline-end';

type Side = 'top' | 'bottom' | 'inline-start' | 'inline-end';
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
}

interface ParsedPlacement {
  side: Side;
  alignment: Alignment;
}

const OPPOSITE: Record<Side, Side> = {
  top: 'bottom',
  bottom: 'top',
  'inline-start': 'inline-end',
  'inline-end': 'inline-start',
};

/**
 * Converts a placement into its side and alignment.
 */
function parsePlacement(placement: Placement): ParsedPlacement {
  const [side, alignment = 'center'] = placement.split('-');

  return {
    side: side as Side,
    alignment: alignment as Alignment,
  };
}

/**
 * Returns the opposite placement while preserving alignment.
 */
function getOppositePlacement(placement: Placement): Placement {
  const { side, alignment } = parsePlacement(placement);

  return `${OPPOSITE[side]}-${alignment}` as Placement;
}

/**
 * Calculates the position of the floating element.
 */
function calculatePosition(
  anchor: DOMRect,
  floating: DOMRect,
  placement: Placement,
  offset: number,
): Position {
  const { side, alignment } = parsePlacement(placement);

  let top: number;
  let left: number;

  // Vertical positioning
  switch (side) {
    case 'top':
      top = anchor.top - floating.height - offset;
      break;

    case 'bottom':
      top = anchor.bottom + offset;
      break;

    case 'inline-start':
    case 'inline-end':
      top = anchor.top + (anchor.height - floating.height) / 2;
      break;
  }

  // Horizontal positioning
  switch (side) {
    case 'inline-start':
      left = anchor.left - floating.width - offset;
      break;

    case 'inline-end':
      left = anchor.right + offset;
      break;

    default:
      switch (alignment) {
        case 'center':
          left = anchor.left + (anchor.width - floating.width) / 2;
          break;

        case 'end':
          left = anchor.right - floating.width;
          break;

        default:
          left = anchor.left;
          break;
      }
  }

  return { top, left };
}

/**
 * Checks whether there is enough viewport space
 * for a floating element on the requested side.
 */
function hasEnoughSpace(
  anchor: DOMRect,
  floating: DOMRect,
  placement: Placement,
  offset: number,
  padding: number,
): boolean {
  const { side } = parsePlacement(placement);

  switch (side) {
    case 'top':
      return anchor.top >= floating.height + offset + padding;

    case 'bottom':
      return window.innerHeight - anchor.bottom >= floating.height + offset + padding;

    case 'inline-start':
      return anchor.left >= floating.width + offset + padding;

    case 'inline-end':
      return window.innerWidth - anchor.right >= floating.width + offset + padding;
  }
}

/**
 * Keeps a coordinate within viewport boundaries.
 */
function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(value, Math.max(min, max)));
}

/**
 * Creates reactive positioning for a floating element.
 */
export function createPosition(
  anchorElement: HTMLElement,
  floatingElement: HTMLElement,
  options: PositionOptions = {},
) {
  const preferredPlacement = options.placement ?? 'bottom-start';
  const offset = options.offset ?? 4;
  const padding = options.padding ?? 8;
  const flip = options.flip ?? true;

  const coordinates = signal<Position>({
    top: 0,
    left: 0,
  });

  const placement = signal<Placement>(preferredPlacement);

  function update() {
    const anchor = anchorElement.getBoundingClientRect();
    const floating = floatingElement.getBoundingClientRect();

    let actualPlacement = preferredPlacement;

    // Flip to the opposite side if there isn't enough room.
    if (flip && !hasEnoughSpace(anchor, floating, actualPlacement, offset, padding)) {
      const opposite = getOppositePlacement(actualPlacement);

      if (hasEnoughSpace(anchor, floating, opposite, offset, padding)) {
        actualPlacement = opposite;
      }
    }

    const position = calculatePosition(anchor, floating, actualPlacement, offset);

    coordinates.set({
      top: clamp(position.top, padding, window.innerHeight - floating.height - padding),
      left: clamp(position.left, padding, window.innerWidth - floating.width - padding),
    });

    placement.set(actualPlacement);
  }

  // Observe changes to the anchor and floating elements.
  const resizeObserver = new ResizeObserver(update);

  resizeObserver.observe(anchorElement);
  resizeObserver.observe(floatingElement);

  // Recalculate on viewport resize and scrolling.
  window.addEventListener('resize', update);
  window.addEventListener('scroll', update, true);

  // Initial calculation.
  update();

  function destroy() {
    resizeObserver.disconnect();

    window.removeEventListener('resize', update);
    window.removeEventListener('scroll', update, true);
  }

  return {
    coordinates,
    placement,
    update,
    destroy,
  };
}
