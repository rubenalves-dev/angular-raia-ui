import { signal } from '@angular/core';

interface DisclosureOptions {
  initial?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
  onToggle?: (isOpen: boolean) => void;
}

export function createDisclosure(options: DisclosureOptions = {}) {
  const isOpen = signal(options.initial ?? false);

  function open() {
    if (isOpen()) return;
    isOpen.set(true);
    options.onOpen?.();
    options.onToggle?.(true);
  }

  function close() {
    if (!isOpen()) return;
    isOpen.set(false);
    options.onClose?.();
    options.onToggle?.(false);
  }

  function toggle() {
    isOpen() ? close() : open();
  }

  return {
    isOpen,
    open,
    close,
    toggle,
  };
}
