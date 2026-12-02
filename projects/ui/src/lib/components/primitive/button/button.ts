import {
  Component,
  ElementRef,
  ViewEncapsulation,
  booleanAttribute,
  computed,
  inject,
  input,
} from '@angular/core';
import { Spinner } from '../spinner/spinner';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

@Component({
  selector: 'a[mrjButton], button[mrjButton]',
  template: `
    @if (loading()) {
      <mrj-spinner class="v-btn__spinner" />
    }
    <span class="v-btn__content">
      <ng-content />
    </span>
  `,
  styleUrl: './button.scss',
  host: {
    '[class]': 'classes()',
    '[attr.type]': 'isButton ? type() : null',
    '[attr.disabled]': 'isButton ? isDisabled() ? true : null : null',
    '[attr.aria-disabled]': '!isButton && isDisabled() ? "true" : null',
    '[attr.aria-busy]': 'loading() ? "true" : null',
    '[attr.tabindex]': '!isButton && isDisabled() ? -1 : null',
    '(click)': 'onClick($event)',
  },
  encapsulation: ViewEncapsulation.None,
  imports: [Spinner],
})
export class Button {
  private readonly el = inject(ElementRef<HTMLButtonElement | HTMLAnchorElement>);

  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<ButtonSize>('md');
  readonly loading = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly type = input<'button' | 'submit' | 'reset'>('button');

  protected readonly isButton = this.el.nativeElement.tagName === 'BUTTON';

  readonly isDisabled = computed(() => this.disabled() || this.loading());

  protected readonly classes = computed(() => {
    const classes = [`v-btn`, `v-btn--${this.variant()}`, `v-btn--${this.size()}`];
    if (this.loading()) classes.push('v-btn--loading');
    if (this.disabled()) classes.push('v-btn--disabled');
    return classes.join(' ');
  });

  protected onClick(event: Event) {
    if (this.disabled() || this.loading()) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }
}
