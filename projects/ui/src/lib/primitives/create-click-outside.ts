interface ClickOutsideOptions {
  ignore?: HTMLElement[];
}

export function createClickOutside(
  element: HTMLElement | HTMLElement[],
  handler: (event: PointerEvent) => void,
  options: ClickOutsideOptions = {},
) {
  function h(event: PointerEvent) {
    const target = event.target;
    if (!(target instanceof Node)) return;

    const els = Array.isArray(element) ? element : [element];

    const isInside = els.some(
      (e) => e.contains(target) || options.ignore?.some((e) => e.contains(target)),
    );

    if (!isInside) {
      handler(event);
    }
  }

  document.addEventListener('pointerdown', h);

  return () => {
    document.removeEventListener('pointerdown', h);
  };
}
