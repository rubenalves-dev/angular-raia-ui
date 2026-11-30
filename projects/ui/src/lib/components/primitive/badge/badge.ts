import { Component, input, ViewEncapsulation } from '@angular/core';

export type BadgeVariant = 'default' | 'secondary' | 'outline' | 'destructive' | 'success' | 'info';

@Component({
  encapsulation: ViewEncapsulation.None,
  imports: [],
  selector: 'mrj-badge',
  styleUrl: './badge.scss',
  templateUrl: './badge.html',
})
export class Badge {
  readonly variant = input<BadgeVariant>('default');
}
