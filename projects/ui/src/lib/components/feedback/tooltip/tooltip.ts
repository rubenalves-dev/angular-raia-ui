import { Directive, effect, ElementRef, inject, input, OnDestroy, signal } from '@angular/core';
import { createPosition } from '../../../primitives/create-position';
import { TooltipContextService } from '../../../services/tooltip-context/tooltip-context.service';

const TOOLTIP_ANIMATION_MS = 150;

@Directive({
  selector: '[mrjTooltip]',
  host: {
    '(mouseenter)': 'onEnter()',
    '(mouseleave)': 'onLeave()',
  },
})
export class Tooltip implements OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly ctx = inject(TooltipContextService, { optional: true });

  readonly text = input.required<string>({ alias: 'mrjTooltip' });
  readonly delay = input(500, { alias: 'tooltipDelay' });
  readonly fastDelay = input(40, { alias: 'tooltipFastDelay' });

  readonly position = createPosition({ placement: 'top' });

  private timer: ReturnType<typeof setTimeout> | null = null;
  private tooltipEl: HTMLElement | null = null;
  private readonly visible = signal(false);

  constructor() {
    this.position.setAnchor(this.host.nativeElement);

    effect(() => {
      const styles = this.position.styles();
      if (!this.tooltipEl) return;

      for (const [property, value] of Object.entries(styles)) {
        if (value === undefined) continue;
        const name = property.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`);
        this.tooltipEl.style.setProperty(name, String(value));
      }
    });
  }

  onEnter() {
    this.ctx?.keepAlive();
    const delay = (this.ctx?.active() ?? false) ? this.fastDelay() : this.delay();
    this.timer = setTimeout(() => {
      this.show();
      this.ctx?.activate();
    }, delay);
  }

  onLeave() {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    this.hide();
  }

  private show() {
    this.tooltipEl = document.createElement('div');
    this.tooltipEl.classList.add('v-tooltip');
    this.tooltipEl.textContent = this.text();
    document.body.appendChild(this.tooltipEl);

    this.position.setFloating(this.tooltipEl);

    requestAnimationFrame(() => {
      this.tooltipEl?.classList.add('v-tooltip--visible');
    });

    this.visible.set(true);
  }

  private hide() {
    if (!this.tooltipEl) return;
    this.tooltipEl.classList.remove('v-tooltip--visible');
    const el = this.tooltipEl;
    this.tooltipEl = null;
    this.visible.set(false);

    setTimeout(() => el.remove(), TOOLTIP_ANIMATION_MS);
  }

  ngOnDestroy(): void {
    if (this.timer) clearTimeout(this.timer);
    this.hide();
  }
}
