import { Component, computed, contentChild, input, output, ViewEncapsulation } from '@angular/core';
import { Icon } from '../../primitive/icon/icon';
import { IconName } from '../../primitive/icon/icons';

export type AlertVariant = 'success' | 'warning' | 'destructive' | 'info' | 'default';

@Component({
  imports: [Icon],
  selector: 'mrj-alert-icon',
  template: `<mrj-icon [name]="name()" size="sm" />`,
  host: {
    class: 'v-alert__icon',
  },
  encapsulation: ViewEncapsulation.None,
})
export class AlertIcon {
  readonly name = input.required<IconName>();
}

@Component({
  selector: 'mrj-alert-title',
  template: `<ng-content />`,
  host: {
    class: 'v-alert__title',
  },
  encapsulation: ViewEncapsulation.None,
})
export class AlertTitle {}

@Component({
  imports: [AlertIcon, AlertTitle],
  selector: 'mrj-alert',
  styleUrl: './alert.scss',
  templateUrl: './alert.html',
  host: {
    '[class]': '`v-alert v-alert--${variant()}`',
    role: 'alert',
    'aria-live': 'polite',
  },
})
export class Alert {
  protected readonly iconRef = contentChild(AlertIcon);
  protected readonly titleRef = contentChild(AlertTitle);
  protected readonly descriptionRef = contentChild('');

  protected readonly variant = input<AlertVariant>('default');
  protected readonly title = input<string>();
  protected readonly description = input<string>();
  protected readonly icon = input<IconName | boolean>(true);
  protected readonly dismissable = input(false);

  protected readonly dismiss = output();

  readonly DEFAULT_ICONS: Record<AlertVariant, IconName> = {
    success: 'check',
    warning: 'alert-triangle',
    destructive: 'alert-circle',
    info: 'info',
    default: 'info',
  };

  readonly resolvedIcon = computed(() => {
    if (this.icon() === false) return null;
    if (typeof this.icon() === 'string') return this.icon() as IconName;
    return this.DEFAULT_ICONS[this.variant()] ?? 'info';
  });

  readonly hasIcon = computed(() => this.resolvedIcon() !== null || !!this.iconRef());
  readonly hasTitle = computed(() => !!this.title() || !!this.titleRef());
}
