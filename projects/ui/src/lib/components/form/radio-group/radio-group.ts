import {
  Component,
  computed,
  ElementRef,
  inject,
  input,
  model,
  viewChildren,
  ViewEncapsulation,
} from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';

export type RadioGroupOrientation = 'vertical' | 'horizontal';

export interface RadioOption<T> {
  label: string;
  value: T;
  description?: string;
  disabled?: boolean;
}

@Component({
  imports: [],
  selector: 'mrj-radio-group',
  styleUrl: './radio-group.scss',
  templateUrl: './radio-group.html',
  host: {
    role: 'radiogroup',
    class: 'v-radio-group',
    '[class.v-radio-group--vertical]': "orientation() === 'vertical'",
    '[class.v-radio-group--horizontal]': "orientation() === 'horizontal'",
    '[class.v-radio-group--disabled]': 'disabled()',
    '[class.v-radio-group--invalid]': 'invalid()',
    '[attr.aria-required]': "required() ? 'true' : null",
    '[attr.aria-invalid]': "invalid() ? 'true' : null",
    '[attr.aria-disabled]': "disabled() ? 'true' : null",
    '(focusout)': 'onFocusOut($event)',
  },
  encapsulation: ViewEncapsulation.None,
})
export class RadioGroup<T = unknown> implements FormValueControl<T | null> {
  readonly value = model<T | null>(null);
  readonly touched = model(false);
  readonly required = input(false);
  readonly disabled = input(false);
  readonly invalid = input(false);

  readonly options = input.required<RadioOption<T>[]>();
  readonly orientation = input<RadioGroupOrientation>('vertical');

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly items = viewChildren<ElementRef<HTMLButtonElement>>('item');

  protected readonly activeIndex = computed(() => {
    const options = this.options();
    const selected = options.findIndex((o) => o.value === this.value() && !o.disabled);
    return selected >= 0 ? selected : options.findIndex((o) => !o.disabled);
  });

  protected selectOption(option: RadioOption<T>, index: number): void {
    if (this.disabled() || option.disabled) return;
    this.value.set(option.value);
    this.items()[index]?.nativeElement.focus();
  }

  protected onKeydown(event: KeyboardEvent, currentIndex: number): void {
    let step: 1 | -1 | null = null;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') step = 1;
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') step = -1;
    if (!step) return;

    event.preventDefault();
    if (this.disabled()) return;

    const options = this.options();
    let next = currentIndex + step;
    while (next >= 0 && next < options.length) {
      const candidate = options[next];
      if (candidate && !candidate.disabled) {
        this.selectOption(candidate, next);
        return;
      }
      next += step;
    }
  }

  protected onFocusOut(event: FocusEvent): void {
    const related = event.relatedTarget;
    if (!(related instanceof Node) || !this.host.nativeElement.contains(related)) {
      this.touched.set(true);
    }
  }
}
