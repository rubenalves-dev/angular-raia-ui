import { Component, computed, signal } from '@angular/core';
import {
  Badge,
  BadgeVariant,
  Button,
  ButtonSize,
  ButtonVariant,
  Divider,
  Icon,
  IconName,
  IconSize,
  Spinner,
  SpinnerSize,
  SpinnerVariant,
} from 'ui';

@Component({
  selector: 'app-root',
  imports: [Badge, Button, Divider, Icon, Spinner],
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly badgeVariants: readonly BadgeVariant[] = [
    'default',
    'secondary',
    'outline',
    'destructive',
    'success',
    'info',
  ];

  protected readonly iconNames: readonly IconName[] = [
    'eye',
    'search',
    'bell',
    'settings',
    'user',
    'trash',
    'download',
    'check',
  ];
  protected readonly iconSizes: readonly IconSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];

  protected readonly spinnerVariants: readonly SpinnerVariant[] = ['blocks', 'bars', 'ring'];
  protected readonly spinnerSizes: readonly SpinnerSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];

  protected readonly variants: readonly ButtonVariant[] = [
    'primary',
    'secondary',
    'outline',
    'ghost',
    'destructive',
    'link',
  ];
  protected readonly sizes: readonly ButtonSize[] = ['sm', 'md', 'lg', 'icon'];

  protected readonly variant = signal<ButtonVariant>('primary');
  protected readonly size = signal<ButtonSize>('md');
  protected readonly loading = signal(false);
  protected readonly disabled = signal(false);
  protected readonly asLink = signal(false);

  protected readonly snippet = computed(() => {
    const tag = this.asLink() ? 'a href="/"' : 'button';
    const attrs = [
      'mrjButton',
      `variant="${this.variant()}"`,
      `size="${this.size()}"`,
      this.loading() ? 'loading' : '',
      this.disabled() ? 'disabled' : '',
    ]
      .filter(Boolean)
      .join(' ');

    return `<${tag} ${attrs}>Button</${tag}>`;
  });

  protected setVariant(event: Event) {
    this.variant.set((event.target as HTMLSelectElement).value as ButtonVariant);
  }

  protected setSize(event: Event) {
    this.size.set((event.target as HTMLSelectElement).value as ButtonSize);
  }

  protected setLoading(event: Event) {
    this.loading.set((event.target as HTMLInputElement).checked);
  }

  protected setDisabled(event: Event) {
    this.disabled.set((event.target as HTMLInputElement).checked);
  }

  protected setAsLink(event: Event) {
    this.asLink.set((event.target as HTMLInputElement).checked);
  }
}
