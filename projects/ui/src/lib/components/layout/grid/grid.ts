import { Component, computed, input, ViewEncapsulation } from '@angular/core';

export type SpaceToken = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16 | (string & {});
export type GridType = 'fit' | 'fill';

@Component({
  imports: [],
  selector: '[mrjGrid]',
  styleUrl: './grid.scss',
  templateUrl: './grid.html',
  encapsulation: ViewEncapsulation.None,
  host: {
    '[class]': 'classes()',
    '[style.--grid-min]': 'minColWidth()',
    '[style.--grid-max-cols]': 'cols()',
    '[style.--grid-gap]': `resolveSpace(gap())`,
    '[style.--grid-gap-x]': `resolveSpace(rowGap())`,
    '[style.--grid-gap-y]': `resolveSpace(colGap())`,
    '[style.--grid-align]': 'align()',
  },
})
export class Grid {
  readonly cols = input<number>(4);
  readonly type = input<GridType>('fill');
  readonly minColWidth = input<string>('16rem');
  readonly gap = input<SpaceToken>(4);
  readonly rowGap = input<SpaceToken>(4);
  readonly colGap = input<SpaceToken>(4);
  readonly align = input<'start' | 'center' | 'end' | 'stretch'>('stretch');

  protected readonly classes = computed(() => {
    return ['v-grid', `v-grid--${this.type()}`];
  });

  resolveSpace(val: SpaceToken) {
    return typeof val === 'number' ? (val === 0 ? '0px' : `var(--space-${val})`) : val;
  }
}
