import { Component, computed, inject, signal } from '@angular/core';
import {
  disabled,
  email,
  form,
  FormField,
  FormRoot,
  minLength,
  required,
  schema,
} from '@angular/forms/signals';
import {
  Alert,
  AlertVariant,
  Avatar,
  Badge,
  BadgeVariant,
  Button,
  ButtonSize,
  ButtonVariant,
  Card,
  CardFooter,
  CardHeader,
  CardPadding,
  CardVariant,
  Checkbox,
  Combobox,
  ComboboxOption,
  DatePicker,
  Dialog,
  DialogSize,
  Divider,
  FormField as FormFieldComponent,
  FormFieldError as FormFieldErrorComponent,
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
  Toast,
  ToastContainer,
  ToastService,
  ToastVariant,
  Toggle,
  Tooltip,
  TooltipContextService,
} from 'ui';
import { TableDemo } from './table-demo/table-demo';

type ProfileRole = 'engineering' | 'design' | 'product' | 'marketing';
type ProfilePlan = 'starter' | 'growth' | 'enterprise';

interface ProfileFormModel {
  fullName: string;
  email: string;
  role: ProfileRole | null;
  teamSize: string | null;
  startDate: string;
  plan: ProfilePlan | null;
  bio: string;
  newsletter: boolean;
  notifications: boolean;
  terms: boolean;
}

const EMPTY_PROFILE: ProfileFormModel = {
  fullName: '',
  email: '',
  role: null,
  teamSize: null,
  startDate: '',
  plan: null,
  bio: '',
  newsletter: true,
  notifications: false,
  terms: false,
};

@Component({
  selector: 'app-tooltip-context-demo',
  imports: [Button, Stack, Tooltip],
  providers: [TooltipContextService],
  template: `
    <div mrjStack direction="row" [gap]="3">
      <button mrjButton variant="secondary" mrjTooltip="Shared context tooltip">
        Hover me first
      </button>
      <button mrjButton variant="outline" mrjTooltip="Nearby tooltip opens faster">
        Then me
      </button>
      <button mrjButton variant="ghost" mrjTooltip="Still in the same context">And me</button>
    </div>
  `,
})
export class TooltipContextDemo {}

@Component({
  selector: 'app-root',
  imports: [
    Alert,
    Avatar,
    Badge,
    Button,
    Card,
    CardFooter,
    CardHeader,
    Checkbox,
    Combobox,
    DatePicker,
    Dialog,
    Divider,
    FormField,
    FormFieldComponent,
    FormFieldErrorComponent,
    FormRoot,
    Grid,
    Icon,
    Input,
    RadioGroup,
    Spinner,
    Stack,
    TableDemo,
    Textarea,
    Toast,
    ToastContainer,
    Toggle,
    Tooltip,
    TooltipContextDemo,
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

  protected readonly cardVariants: readonly CardVariant[] = [
    'default',
    'outlined',
    'elevated',
    'ghost',
  ];
  protected readonly cardPaddings: readonly CardPadding[] = ['none', 'sm', 'md', 'lg'];

  protected readonly roleOptions: RadioOption<ProfileRole>[] = [
    { label: 'Engineering', value: 'engineering', description: 'Build and ship the product' },
    { label: 'Design', value: 'design', description: 'Shape the experience' },
    { label: 'Product', value: 'product', description: 'Find and prioritize what matters' },
    { label: 'Marketing', value: 'marketing', description: 'Tell the story' },
  ];

  protected readonly planOptions: RadioOption<ProfilePlan>[] = [
    { label: 'Starter', value: 'starter' },
    { label: 'Growth', value: 'growth', description: 'Most popular' },
    { label: 'Enterprise', value: 'enterprise' },
  ];

  protected readonly teamSizeOptions: ComboboxOption[] = [
    { label: 'Just me', value: 'solo' },
    { label: '2–10 people', value: 'small' },
    { label: '11–50 people', value: 'medium' },
    { label: '51–200 people', value: 'large' },
    { label: '200+ people', value: 'enterprise' },
  ];

  protected readonly profileModel = signal<ProfileFormModel>({ ...EMPTY_PROFILE });
  protected readonly submitting = signal(false);
  protected readonly submitted = signal<ProfileFormModel | null>(null);
  protected readonly submittedJson = computed(() =>
    this.submitted() ? JSON.stringify(this.submitted(), null, 2) : '',
  );

  protected readonly profileForm = form(
    this.profileModel,
    schema((profile) => {
      required(profile.fullName, { message: 'Please enter your full name.' });
      minLength(profile.fullName, 2, { message: 'Name must be at least 2 characters.' });
      required(profile.email, { message: 'Please enter your work email.' });
      email(profile.email, { message: 'Enter a valid email address.' });
      required(profile.role, { message: 'Pick the role that fits you best.' });
      required(profile.teamSize, { message: 'Select your team size.' });
      required(profile.startDate, { message: 'Choose a start date.' });
      required(profile.plan, { message: 'Choose a plan.' });
      minLength(profile.bio, 20, { message: 'Please write at least 20 characters.' });
      required(profile.terms, { message: 'You must accept the terms to continue.' });
    }),
    {
      submission: {
        action: async (profile) => {
          this.submitting.set(true);
          try {
            await new Promise((resolve) => setTimeout(resolve, 650));
            this.submitted.set(structuredClone(profile().value()));
            return undefined;
          } finally {
            this.submitting.set(false);
          }
        },
        onInvalid: () => this.submitted.set(null),
      },
    },
  );

  protected resetProfileForm(): void {
    const empty = { ...EMPTY_PROFILE };
    this.profileModel.set(empty);
    this.profileForm().reset(empty);
    this.submitted.set(null);
  }

  protected readonly spinnerVariants: readonly SpinnerVariant[] = ['blocks', 'bars', 'ring'];
  protected readonly spinnerSizes: readonly SpinnerSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];

  protected readonly alertVariants: readonly AlertVariant[] = [
    'default',
    'info',
    'success',
    'warning',
    'destructive',
  ];
  protected readonly alertDismissed = signal(false);

  protected dismissAlert(): void {
    this.alertDismissed.set(true);
  }

  protected resetAlert(): void {
    this.alertDismissed.set(false);
  }

  private readonly toastService = inject(ToastService);
  protected readonly toastVariants: readonly ToastVariant[] = [
    'default',
    'success',
    'info',
    'warning',
    'destructive',
  ];

  protected showToast(variant: ToastVariant): void {
    this.toastService.show({
      title: `This is a ${variant} toast`,
      description: 'Toasts are queued and dismissed automatically after four seconds.',
      variant,
    });
  }

  protected clearToasts(): void {
    this.toastService.reset();
  }

  protected readonly dialogSizes: readonly DialogSize[] = ['sm', 'md', 'lg', 'xl', 'full'];
  protected readonly dialogSize = signal<DialogSize>('md');
  protected readonly dialogOpen = signal(false);

  protected setDialogSize(event: Event): void {
    this.dialogSize.set((event.target as HTMLSelectElement).value as DialogSize);
  }

  protected onDialogOpen(): void {
    this.dialogOpen.set(true);
  }

  protected onDialogClose(): void {
    this.dialogOpen.set(false);
  }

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
