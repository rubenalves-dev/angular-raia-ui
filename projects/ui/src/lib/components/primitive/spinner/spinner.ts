import { Component, computed, input } from '@angular/core';

export const SPINNER_SIZES = {
  xs: 12,
  sm: 16,
  md: 20,
  lg: 28,
  xl: 40,
} as const;

export type SpinnerSize = keyof typeof SPINNER_SIZES | number | (string & {});
export type SpinnerVariant = 'blocks' | 'bars' | 'ring';

@Component({
  imports: [],
  selector: 'mrj-spinner',
  styleUrl: './spinner.scss',
  templateUrl: './spinner.html',
})
export class Spinner {
  readonly size = input<SpinnerSize>('md');
  readonly variant = input<SpinnerVariant>('blocks');
  readonly label = input<string>();

  readonly cssSize = computed(() => {
    const s = this.size();
    if (typeof s === 'number') return `${s}px`;
    return s in SPINNER_SIZES ? `${SPINNER_SIZES[s as keyof typeof SPINNER_SIZES]}px` : s;
  });

  readonly classes = computed(() => ['v-spinner', `v-spinner--${this.variant()}`].join(' '));
}
