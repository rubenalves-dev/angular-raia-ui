import {
  AfterViewInit,
  Component,
  computed,
  effect,
  ElementRef,
  input,
  model,
  OnDestroy,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { createClickOutside } from '../../../primitives/create-click-outside';
import { createDisclosure } from '../../../primitives/create-disclosure';
import { createPosition } from '../../../primitives/create-position';
import { DEFAULT_DATE_FORMAT, formatDate, parseToIsoDate } from '../../../utils/date-formatters';
import { Button } from '../../primitive/button/button';
import { Icon } from '../../primitive/icon/icon';

export interface CalendarDay {
  date: Date;
  isoDate: string;
  dayNumber: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  isSelected: boolean;
}

@Component({
  imports: [Icon, Button],
  selector: 'mrj-date-picker',
  styleUrl: './date-picker.scss',
  templateUrl: './date-picker.html',
})
export class DatePicker implements FormValueControl<string>, AfterViewInit, OnDestroy {
  private readonly inputEl = viewChild.required<ElementRef<HTMLInputElement>>('inputEl');
  private readonly pickerEl = viewChild.required<ElementRef<HTMLElement>>('pickerEl');
  private readonly controlEl = viewChild<ElementRef<HTMLElement>>('controlEl');
  private readonly dropdownEl = viewChild<ElementRef<HTMLElement>>('dropdownEl');

  readonly MONTH_NAMES = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  readonly WEEK_DAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

  // interface
  readonly value = model.required<string>();
  readonly disabled = input(false);
  readonly invalid = input(false);
  readonly required = input(false);
  readonly readonly = input(false);
  readonly touched = input(false);
  readonly name = input('');
  readonly touch = output<void>();

  // inputs
  readonly format = input<string>(DEFAULT_DATE_FORMAT);
  readonly placeholder = input<string>();
  readonly clearable = input(true);

  // outputs
  readonly open = output();
  readonly close = output();

  // primitives
  readonly disclosure = createDisclosure({
    onOpen: () => this.open.emit(),
    onClose: () => {
      this.touch.emit();
      this.close.emit();
    },
  });
  readonly position = createPosition({
    placement: 'bottom-start',
    open: () => this.disclosure.isOpen(),
  });
  private outside?: ReturnType<typeof createClickOutside>;

  readonly viewDate = signal(new Date());
  readonly inputDisplay = signal('');
  readonly parseError = signal(false);

  readonly effectivePlaceholder = computed(() => this.placeholder() || this.format());
  readonly hasError = computed(() => Boolean(this.invalid() || this.parseError()));
  readonly monthYearLabel = computed(
    () => `${this.MONTH_NAMES[this.viewDate().getMonth()]} ${this.viewDate().getFullYear()}`,
  );
  readonly calendarDays = computed<CalendarDay[]>(() => {
    const vd = this.viewDate();
    const year = vd.getFullYear();
    const month = vd.getMonth();

    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);

    // Start week at MONDAY instead of SUNDAY
    let startDayOfWeek = firstDayOfMonth.getDay() - 1;
    if (startDayOfWeek === -1) startDayOfWeek = 6;

    const days: CalendarDay[] = [];
    const today = new Date();
    const todayIso = this.formatIsoDate(today.getFullYear(), today.getMonth() + 1, today.getDate());
    const selectedIso = this.value();

    // Previous month filter days
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = startDayOfWeek - 1; i >= 0; i--) {
      const d = prevMonthLastDay - 1;
      const iso = this.formatIsoDate(year, month, d);
      days.push({
        date: new Date(year, month - 1, d),
        isoDate: iso,
        dayNumber: d,
        isCurrentMonth: false,
        isToday: iso === todayIso,
        isSelected: iso === selectedIso,
      });
    }

    // Current month days
    for (let d = 1; d <= lastDayOfMonth.getDate(); d++) {
      const iso = this.formatIsoDate(year, month + 1, d);
      days.push({
        date: new Date(year, month, d),
        isoDate: iso,
        dayNumber: d,
        isCurrentMonth: true,
        isToday: iso === todayIso,
        isSelected: iso === selectedIso,
      });
    }

    // next month fillter days to complete a 42-day (6 * 7 grid)
    const remaining = 42 - days.length;
    for (let d = 1; d <= remaining; d++) {
      const iso = this.formatIsoDate(year, month + 2, d);
      days.push({
        date: new Date(year, month + 1, d),
        isoDate: iso,
        dayNumber: d,
        isCurrentMonth: false,
        isToday: iso === todayIso,
        isSelected: iso === selectedIso,
      });
    }

    return days;
  });

  readonly rootClasses = computed(() => {
    const classes = ['v-date-picker'];
    if (this.disclosure.isOpen()) classes.push('v-date-picker--open');
    if (this.disabled()) classes.push('v-date-picker--disabled');
    if (this.hasError()) classes.push('v-date-picker--invalid');
    return classes;
  });

  constructor() {
    effect(() => {
      this.position.setFloating(this.dropdownEl()?.nativeElement);
    });

    effect(() => {
      const parsed = this.parseIsoLocal(this.value());
      if (parsed) this.viewDate.set(parsed);

      if (!this.value()) {
        this.inputDisplay.set('');
        this.parseError.set(false);
        return;
      }

      this.parseError.set(false);
      this.inputDisplay.set(
        formatDate(this.value(), { pattern: this.format(), fallback: this.value() }),
      );
    });
  }

  // methods
  focus(options?: FocusOptions): void {
    this.inputEl()?.nativeElement.focus(options);
  }

  prevMonth(): void {
    const vd = this.viewDate();
    this.viewDate.set(new Date(vd.getFullYear(), vd.getMonth() - 1, 1));
  }

  nextMonth(): void {
    const vd = this.viewDate();
    this.viewDate.set(new Date(vd.getFullYear(), vd.getMonth() + 1, 1));
  }

  selectDay(day: CalendarDay) {
    if (this.disabled()) return;
    this.value.set(day.isoDate);
    this.disclosure.close();
  }

  selectToday() {
    if (this.disabled()) return;
    const today = new Date();
    this.value.set(this.formatIsoDate(today.getFullYear(), today.getMonth() + 1, today.getDate()));
  }

  clearValue() {
    if (this.disabled()) return;
    this.parseError.set(false);
    this.value.set('');
    this.disclosure.close();
  }

  onInputChange(event: Event): void {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    const val = target.value;
    this.inputDisplay.set(val);

    if (!val.trim()) {
      this.parseError.set(this.required() ?? false);
      if (!this.required()) this.value.set('');
      return;
    }

    const iso = parseToIsoDate(val, this.format());
    if (iso) {
      this.parseError.set(false);
      this.value.set(iso);
    } else {
      this.parseError.set(true);
    }
  }

  onInputBlur(): void {
    this.touch.emit();
    if (this.parseError()) {
      this.inputDisplay.set(
        this.value()
          ? formatDate(this.value(), { pattern: this.format(), fallback: this.value() })
          : '',
      );
    }
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape' && this.disclosure.isOpen()) {
      event.preventDefault();
      this.disclosure.close();
    }
  }

  // utils
  private formatIsoDate(year: number, month: number, day: number): string {
    const dt = new Date(year, month - 1, day);
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    const d = String(dt.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  private parseIsoLocal(iso: string): Date | null {
    if (!iso) return null;
    const parts = iso.split('-').map(Number);
    if (
      parts.length === 3 &&
      !parts.some(isNaN) &&
      parts[0] !== undefined &&
      parts[1] !== undefined &&
      parts[2] !== undefined
    ) {
      return new Date(parts[0], parts[1] - 1, parts[2]);
    }
    return null;
  }

  // lyfecycle
  ngOnDestroy(): void {
    this.outside?.();
  }

  ngAfterViewInit(): void {
    this.position.setAnchor(this.controlEl()?.nativeElement);
    this.outside = createClickOutside(this.pickerEl().nativeElement, () => this.disclosure.close());
  }
}
