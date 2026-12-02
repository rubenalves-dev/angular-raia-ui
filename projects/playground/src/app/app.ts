import { Component, computed, signal } from '@angular/core';
import { disabled, form, FormField, required, schema } from '@angular/forms/signals';
import {
  Badge,
  BadgeVariant,
  Button,
  ButtonSize,
  ButtonVariant,
  Checkbox,
  Combobox,
  ComboboxOption,
  DatePicker,
  Divider,
  Grid,
  Icon,
  IconName,
  ICONS,
  Input,
  RadioGroup,
  RadioGroupOrientation,
  RadioOption,
  Spinner,
  SpinnerSize,
  SpinnerVariant,
  Stack,
  Textarea,
  TextareaResize,
  Toggle,
} from 'ui';

@Component({
  selector: 'app-root',
  imports: [
    Badge,
    Button,
    Checkbox,
    Combobox,
    DatePicker,
    Divider,
    FormField,
    Grid,
    Icon,
    Input,
    RadioGroup,
    Spinner,
    Stack,
    Textarea,
    Toggle,
  ],
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly badgeVariants: readonly BadgeVariant[] = [
    'default',
    'secondary',
    'outline',
    'destructive',
    'success',
    'info',
  ];

  protected readonly iconNames = Object.keys(ICONS) as IconName[];

  protected readonly spinnerVariants: readonly SpinnerVariant[] = ['blocks', 'bars', 'ring'];
  protected readonly spinnerSizes: readonly SpinnerSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];

  protected readonly variants: readonly ButtonVariant[] = [
    'primary',
    'secondary',
    'outline',
    'ghost',
    'destructive',
    'link',
  ];
  protected readonly sizes: readonly ButtonSize[] = ['sm', 'md', 'lg', 'icon'];

  protected readonly dateValue = signal('');
  protected readonly dateDisabled = signal(false);
  protected readonly dateInvalid = signal(false);
  protected readonly dateRequired = signal(false);

  protected readonly comboOptions: ComboboxOption[] = [
    { label: 'Apple', value: 'apple' },
    { label: 'Banana', value: 'banana' },
    { label: 'Cherry', value: 'cherry' },
    { label: 'Grape', value: 'grape', disabled: true },
    { label: 'Orange', value: 'orange' },
  ];
  protected readonly comboValue = signal<string | null>(null);
  protected readonly comboDisabled = signal(false);
  protected readonly comboInvalid = signal(false);
  protected readonly comboClearable = signal(true);

  protected readonly toggleChecked = signal(false);
  protected readonly toggleDisabled = signal(false);
  protected readonly toggleInvalid = signal(false);

  protected readonly checkboxChecked = signal(false);
  protected readonly checkboxDisabled = signal(false);
  protected readonly checkboxInvalid = signal(false);
  protected readonly checkboxRequired = signal(false);

  protected readonly radioOptions: RadioOption<string>[] = [
    { label: 'Small', value: 'sm' },
    { label: 'Medium', value: 'md', description: 'Recommended' },
    { label: 'Large', value: 'lg' },
    { label: 'Extra large', value: 'xl', disabled: true },
  ];
  protected readonly radioValue = signal<string | null>(null);
  protected readonly radioDisabled = signal(false);
  protected readonly radioInvalid = signal(false);
  protected readonly radioRequired = signal(false);
  protected readonly radioOrientation = signal<RadioGroupOrientation>('vertical');

  protected readonly inputModel = signal({ name: '', bio: '' });
  protected readonly inputDisabled = signal(false);
  protected readonly inputRequired = signal(false);
  protected readonly textareaRows = signal(2);
  protected readonly textareaResize = signal<TextareaResize>('vertical');
  protected readonly textareaResizeOptions: readonly TextareaResize[] = [
    'none',
    'vertical',
    'horizontal',
    'both',
  ];
  protected readonly textareaAutoResize = signal(false);
  protected readonly textareaDisabled = signal(false);
  protected readonly textareaRequired = signal(false);
  protected readonly inputForm = form(
    this.inputModel,
    schema((path) => {
      disabled(path.name, { when: () => this.inputDisabled() });
      required(path.name, { when: () => this.inputRequired() });
      disabled(path.bio, { when: () => this.textareaDisabled() });
      required(path.bio, { when: () => this.textareaRequired() });
    }),
  );

  protected readonly variant = signal<ButtonVariant>('primary');
  protected readonly size = signal<ButtonSize>('md');
  protected readonly loading = signal(false);
  protected readonly disabled = signal(false);
  protected readonly asLink = signal(false);

  protected readonly snippet = computed(() => {
    const tag = this.asLink() ? 'a href="/"' : 'button';
    const attrs = [
      'mrjButton',
      `variant="${this.variant()}"`,
      `size="${this.size()}"`,
      this.loading() ? 'loading' : '',
      this.disabled() ? 'disabled' : '',
    ]
      .filter(Boolean)
      .join(' ');

    return `<${tag} ${attrs}>Button</${tag}>`;
  });

  protected setVariant(event: Event) {
    this.variant.set((event.target as HTMLSelectElement).value as ButtonVariant);
  }

  protected setSize(event: Event) {
    this.size.set((event.target as HTMLSelectElement).value as ButtonSize);
  }

  protected setLoading(event: Event) {
    this.loading.set((event.target as HTMLInputElement).checked);
  }

  protected setDisabled(event: Event) {
    this.disabled.set((event.target as HTMLInputElement).checked);
  }

  protected setAsLink(event: Event) {
    this.asLink.set((event.target as HTMLInputElement).checked);
  }

  protected setDate(value: string) {
    this.dateValue.set(value);
  }

  protected setDateDisabled(event: Event) {
    this.dateDisabled.set((event.target as HTMLInputElement).checked);
  }

  protected setDateInvalid(event: Event) {
    this.dateInvalid.set((event.target as HTMLInputElement).checked);
  }

  protected setDateRequired(event: Event) {
    this.dateRequired.set((event.target as HTMLInputElement).checked);
  }

  protected setComboValue(value: string | null) {
    this.comboValue.set(value);
  }

  protected setComboDisabled(event: Event) {
    this.comboDisabled.set((event.target as HTMLInputElement).checked);
  }

  protected setComboInvalid(event: Event) {
    this.comboInvalid.set((event.target as HTMLInputElement).checked);
  }

  protected setComboClearable(event: Event) {
    this.comboClearable.set((event.target as HTMLInputElement).checked);
  }

  protected setToggleDisabled(event: Event) {
    this.toggleDisabled.set((event.target as HTMLInputElement).checked);
  }

  protected setToggleInvalid(event: Event) {
    this.toggleInvalid.set((event.target as HTMLInputElement).checked);
  }

  protected setCheckboxDisabled(event: Event) {
    this.checkboxDisabled.set((event.target as HTMLInputElement).checked);
  }

  protected setCheckboxInvalid(event: Event) {
    this.checkboxInvalid.set((event.target as HTMLInputElement).checked);
  }

  protected setCheckboxRequired(event: Event) {
    this.checkboxRequired.set((event.target as HTMLInputElement).checked);
  }

  protected setRadioDisabled(event: Event) {
    this.radioDisabled.set((event.target as HTMLInputElement).checked);
  }

  protected setRadioInvalid(event: Event) {
    this.radioInvalid.set((event.target as HTMLInputElement).checked);
  }

  protected setRadioRequired(event: Event) {
    this.radioRequired.set((event.target as HTMLInputElement).checked);
  }

  protected setRadioOrientation(event: Event) {
    this.radioOrientation.set((event.target as HTMLSelectElement).value as RadioGroupOrientation);
  }

  protected setInputDisabled(event: Event) {
    this.inputDisabled.set((event.target as HTMLInputElement).checked);
  }

  protected setInputRequired(event: Event) {
    this.inputRequired.set((event.target as HTMLInputElement).checked);
  }

  protected setTextareaRows(event: Event) {
    this.textareaRows.set(Number((event.target as HTMLSelectElement).value));
  }

  protected setTextareaResize(event: Event) {
    this.textareaResize.set((event.target as HTMLSelectElement).value as TextareaResize);
  }

  protected setTextareaAutoResize(event: Event) {
    this.textareaAutoResize.set((event.target as HTMLInputElement).checked);
  }

  protected setTextareaDisabled(event: Event) {
    this.textareaDisabled.set((event.target as HTMLInputElement).checked);
  }

  protected setTextareaRequired(event: Event) {
    this.textareaRequired.set((event.target as HTMLInputElement).checked);
  }
}
