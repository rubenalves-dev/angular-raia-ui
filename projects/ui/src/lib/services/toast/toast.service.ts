import { Service, signal } from '@angular/core';

export type ToastVariant = 'default' | 'success' | 'warning' | 'destructive' | 'info';

export interface ToastOptions {
  title: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
  dismissable?: boolean;
}

export interface ToastItem extends Required<Omit<ToastOptions, 'description'>> {
  id: string;
  description?: string;
}

export interface ToastItemOverrides extends Omit<
  ToastOptions,
  'title' | 'variant' | 'description'
> {}

@Service()
export class ToastService {
  private readonly _items = signal<ToastItem[]>([]);
  readonly items = this._items.asReadonly();

  private readonly timers = new Map<string, ReturnType<typeof setTimeout>>();
  private counter = 0;

  private getId() {
    return `v-toast-${++this.counter}`;
  }

  show(options: ToastOptions): string {
    const item: ToastItem = {
      id: this.getId(),
      title: options.title,
      description: options.description,
      variant: options.variant ?? 'default',
      duration: options.duration ?? 4000,
      dismissable: options.dismissable ?? true,
    };
    this._items.update((arr) => [...arr, item]);

    if (item.duration > 0) {
      const timer = setTimeout(() => this.dismiss(item.id), item.duration);
      this.timers.set(item.id, timer);
    }
    return item.id;
  }

  dismiss(id: string): void {
    const timer = this.timers.get(id);
    if (timer !== undefined) {
      clearTimeout(timer);
      this.timers.delete(id);
    }
    this._items.update((items) => items.filter((item) => item.id !== id));
  }

  success(title: string, description?: string, options: ToastItemOverrides = {}): string {
    return this.show({ title, description, variant: 'success', ...options });
  }
  error(title: string, description?: string, options: ToastItemOverrides = {}): string {
    return this.show({ title, description, variant: 'destructive', ...options });
  }
  info(title: string, description?: string, options: ToastItemOverrides = {}): string {
    return this.show({ title, description, variant: 'info', ...options });
  }
  warning(title: string, description?: string, options: ToastItemOverrides = {}): string {
    return this.show({ title, description, variant: 'warning', ...options });
  }

  reset(): void {
    this.timers.forEach((t) => clearTimeout(t));
    this.timers.clear();
    this._items.set([]);
  }
}
