import {
  AfterViewInit,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  input,
  model,
  output,
  signal,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { createClickOutside } from '../../../primitives/create-click-outside';
import { createDisclosure } from '../../../primitives/create-disclosure';
import { createPosition } from '../../../primitives/create-position';
import { Icon } from '../../primitive/icon/icon';

export interface ComboboxOption<T = unknown> {
  label: string;
  value: string;
  disabled?: boolean;
  raw?: T;
}

let nextId = 0;

@Component({
  imports: [Icon],
  selector: 'mrj-combobox',
  styleUrl: './combobox.scss',
  templateUrl: './combobox.html',
  encapsulation: ViewEncapsulation.None,
})
export class Combobox<T = unknown> implements FormValueControl<string | null>, AfterViewInit {
  // control
  readonly value = model<string | null>(null);
  readonly touched = model(false);
  readonly disabled = input(false);
  readonly invalid = input(false);
  readonly required = input(false);
  readonly readonly = input(false);

  // io
  readonly options = input.required<ComboboxOption<T>[]>();
  readonly placeholder = input<string>('Select an option...');
  readonly clearable = input<boolean>();
  // readonly filterFn = input<(option: ComboboxOption<T>, query: string) => boolean>();

  readonly select = output<ComboboxOption<T> | null>();
  readonly search = output<string>();

  // api
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly inputRef = viewChild.required<ElementRef<HTMLElement>>('input');
  protected readonly dropdownRef = viewChild<ElementRef<HTMLElement>>('dropdownRef');
  protected readonly controlRef = viewChild<ElementRef<HTMLElement>>('controlRef');

  protected readonly disclosure = createDisclosure({
    canOpen: () => !this.disabled() && !this.readonly(),
    onClose: () => {
      this.highlightedIndex.set(-1);
      this.query.set(null);
    },
  });

  protected readonly position = createPosition({
    matchWidth: true,
    placement: 'bottom-start',
    open: () => this.disclosure.isOpen(),
  });

  protected readonly listboxId = `v-combobox-${nextId++}`;
  protected readonly highlightedIndex = signal(-1);
  protected readonly query = signal<string | null>(null);

  protected readonly selectedOption = computed(() =>
    this.options().find((o) => o.value === this.value()),
  );
  protected readonly displayValue = computed(
    () => this.query() ?? this.selectedOption()?.label ?? '',
  );
  protected readonly filteredOptions = computed(() => {
    const q = this.query()?.trim();
    const options = this.options();
    if (!q) return options;
    // const fn = this.filterFn();
    // if (fn) return options.filter((o) => fn(o, q));
    const lower = q.toLowerCase();
    return options.filter((o) => o.label.toLowerCase().includes(lower));
  });

  constructor() {
    createClickOutside(
      () => this.host.nativeElement,
      () => this.disclosure.close(),
      {
        enabled: () => this.disclosure.isOpen(),
      },
    );

    effect(() => {
      if (this.disabled() || this.readonly()) this.disclosure.close();
    });

    effect(() => {
      this.position.setFloating(this.dropdownRef()?.nativeElement);
    });
  }

  protected optionId(index: number) {
    return `${this.listboxId}-opt-${index}`;
  }

  reset(): void {
    this.clearSelection();
  }

  protected selectOption(option: ComboboxOption<T>) {
    if (option.disabled) return;
    this.value.set(option.value);
    this.select.emit(option);
    this.disclosure.close();
  }

  protected clearSelection() {
    this.value.set(null);
    this.query.set(null);
    this.select.emit(null);
    this.inputRef().nativeElement.focus();
  }

  protected onInput(event: InputEvent) {
    this.query.set((event.target as HTMLInputElement).value);
    this.disclosure.open();
    this.highlightedIndex.set(this.filteredOptions().findIndex((o) => !o.disabled));
  }

  private moveHighlight(step: 1 | -1) {
    if (!this.disclosure.isOpen()) {
      this.disclosure.open();
      return;
    }
    const list = this.filteredOptions();
    const len = list.length;
    if (len === 0) return;

    let next = this.highlightedIndex();
    for (let i = 0; i < len; i++) {
      next = (next + step + len) % len;
      if (!list[next]?.disabled) {
        this.highlightedIndex.set(next);
        return; // the Solid version was missing this, so it landed on the last enabled option
      }
    }
  }

  protected onKeydown(event: KeyboardEvent) {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.moveHighlight(1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.moveHighlight(-1);
        break;
      case 'Enter': {
        const opt = this.filteredOptions()[this.highlightedIndex()];
        if (this.disclosure.isOpen() && opt) {
          event.preventDefault();
          this.selectOption(opt);
        }
        break;
      }
      case 'Escape':
        if (this.disclosure.isOpen()) {
          event.preventDefault();
          this.disclosure.close();
        }
        break;
      case 'Tab':
        this.disclosure.close();
        break;
    }
  }

  // Mark touched only when focus leaves the whole component, not just the input
  protected onFocusOut(event: FocusEvent) {
    const next = event.relatedTarget as Node | null;
    if (!next || !this.host.nativeElement.contains(next)) {
      this.touched.set(true);
    }
  }

  ngAfterViewInit(): void {
    this.position.setAnchor(this.controlRef()?.nativeElement);
  }
}
