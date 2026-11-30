import { Component, computed, input, viewChildren } from '@angular/core';

export type DividerOrientation = 'horizontal' | 'vertical';
export interface DividerProps {
  orientation?: DividerOrientation;
  dashed?: boolean;
  decorative?: boolean;
}

@Component({
  imports: [],
  selector: 'mrj-divider',
  styleUrl: './divider.scss',
  templateUrl: './divider.html',
})
export class Divider {
  readonly orientation = input<DividerOrientation>('horizontal');
  readonly dashed = input(false);
  readonly decorative = input(false);

  readonly children = viewChildren(HTMLElement);

  readonly hasLabel = computed(
    () => this.orientation() === 'horizontal' && this.children()?.length > 0,
  );

  readonly classes = computed(() => {
    const classes = ['v-divider', `v-divider--${this.orientation()}`];
    if (this.dashed()) classes.push('v-divider--dashed');
    if (this.hasLabel()) classes.push('v-divider--with-label');

    return classes;
  });
}
