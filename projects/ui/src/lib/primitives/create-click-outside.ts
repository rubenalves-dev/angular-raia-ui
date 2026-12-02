import { effect } from '@angular/core';

export type ClickOutsideTarget = HTMLElement | HTMLElement[] | null | undefined;
export type ClickOutsideSource = ClickOutsideTarget | (() => ClickOutsideTarget);

export interface ClickOutsideOptions {
  ignore?: ClickOutsideSource;
  enabled?: () => boolean;
}

function toElements(value: ClickOutsideTarget): HTMLElement[] {
  if (!value) return [];
  return (Array.isArray(value) ? value : [value]).filter(Boolean);
}

function resolve(source: ClickOutsideSource | undefined): HTMLElement[] {
  if (typeof source === 'function') return toElements(source());
  return toElements(source);
}

/**
 * Reacts when a pointerdown happens outside the given target.
 *
 * `target` and `ignore` may be static elements or accessors (e.g. signals). Accessors
 * are re-evaluated whenever the signals they read change, so the listener follows the
 * elements automatically. The listener only exists while `enabled()` is `true` and is
 * removed when the host is destroyed — there is nothing to dispose manually.
 *
 * Must be called in an injection context (field initializer or constructor).
 */
export function createClickOutside(
  target: ClickOutsideSource,
  handler: (event: PointerEvent) => void,
  options: ClickOutsideOptions = {},
): void {
  effect((onCleanup) => {
    if (options.enabled && !options.enabled()) return;

    const elements = resolve(target);
    if (elements.length === 0) return;

    const ignored = resolve(options.ignore);

    const onPointerDown = (event: PointerEvent) => {
      const eventTarget = event.target;
      if (!(eventTarget instanceof Node)) return;

      const isInside = [...elements, ...ignored].some((element) => element.contains(eventTarget));

      if (!isInside) handler(event);
    };

    document.addEventListener('pointerdown', onPointerDown);

    onCleanup(() => document.removeEventListener('pointerdown', onPointerDown));
  });
}
