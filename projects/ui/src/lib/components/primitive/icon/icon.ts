import { Component, computed, inject, input, ViewEncapsulation } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { IconName, ICONS } from './icons';

export const ICON_SIZE = { xs: 12, sm: 16, md: 20, lg: 24, xl: 32 } as const;
export type IconSize = keyof typeof ICON_SIZE | number | (string & {});

@Component({
  imports: [],
  selector: 'mrj-icon',
  styleUrl: './icon.scss',
  templateUrl: './icon.html',
  host: {
    class: 'v-icon',
    '[attr.role]': 'label() ? "img" : null',
    '[attr.aria-label]': 'label() || null',
    '[attr.aria-hidden]': 'label() ? null : "true"',
    '[innerHTML]': 'markup()',
    '[style.--icon-size]': 'cssSize()',
  },
  encapsulation: ViewEncapsulation.None,
})
export class Icon {
  private readonly sanitizer = inject(DomSanitizer);

  readonly name = input.required<IconName>();
  readonly label = input<string>();
  readonly size = input<IconSize>('md');

  protected readonly cssSize = computed(() => {
    const s = this.size();
    if (typeof s === 'number') return `${s}px`;
    return s in ICON_SIZE ? `${ICON_SIZE[s as keyof typeof ICON_SIZE]}px` : s;
  });

  protected readonly markup = computed(() => {
    return this.sanitizer.bypassSecurityTrustHtml(ICONS[this.name()] ?? '');
  });
}
