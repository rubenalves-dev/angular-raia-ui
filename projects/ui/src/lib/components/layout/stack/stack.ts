import { Component, input, ViewEncapsulation } from '@angular/core';
import { SpaceToken } from '../grid/grid';

export type StackDirection = 'row' | 'column' | 'row-reverse' | 'column-reverse';
export type StackAlign = 'start' | 'center' | 'end' | 'stretch' | 'baseline';
export type StackJustify = 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';

@Component({
  imports: [],
  selector: '[mrjStack]',
  styleUrl: './stack.scss',
  templateUrl: './stack.html',
  host: {
    '[style.display]': 'inline() ? "inline-flex" : "flex"',
    '[style.flex-direction]': 'direction()',
    '[style.gap]': 'resolveSpace(gap())',
    '[style.row-gap]': 'resolveSpace(rowGap())',
    '[style.col-gap]': 'resolveSpace(colGap())',
    '[style.align-items]': 'ALIGN_MAP[align()]',
    '[style.justify-content]': 'JUSTIFY_MAP[justify()]',
    '[style.flex-wrap]': 'wrap() ? "wrap" : "nowrap"',
  },
  encapsulation: ViewEncapsulation.None,
})
export class Stack {
  readonly direction = input<StackDirection>('row');
  readonly gap = input<SpaceToken>(4);
  readonly rowGap = input<SpaceToken>(4);
  readonly colGap = input<SpaceToken>(4);
  readonly align = input<StackAlign>('stretch');
  readonly justify = input<StackJustify>('start');
  readonly wrap = input<boolean>(true);
  readonly inline = input<boolean>(false);

  resolveSpace(val: SpaceToken) {
    return typeof val === 'number' ? (val === 0 ? '0px' : `var(--space-${val})`) : val;
  }

  readonly JUSTIFY_MAP: Record<StackJustify, string> = {
    start: 'flex-start',
    center: 'center',
    end: 'flex-end',
    between: 'space-between',
    around: 'space-around',
    evenly: 'space-evenly',
  };

  readonly ALIGN_MAP: Record<StackAlign, string> = {
    start: 'flex-start',
    center: 'center',
    end: 'flex-end',
    stretch: 'stretch',
    baseline: 'baseline',
  };
}
