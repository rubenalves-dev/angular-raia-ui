import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  contentChildren,
  inject,
  input,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { FormField as FormFieldAngular } from '@angular/forms/signals';

let nextId = 0;
const LABELABLE = 'input, textarea, select, button';

/**
 * Picks the element that should carry the id / aria attributes:
 *  - native input/textarea/select → the host itself
 *  - custom control with its own role (e.g. a radiogroup) → the host, via aria-labelledby
 *  - custom control wrapping a real input (e.g. a combobox) → the inner input
 */
function resolveTarget(host: HTMLElement): { el: HTMLElement; labelable: boolean } {
  if (host.matches(LABELABLE)) return { el: host, labelable: true };
  if (host.hasAttribute('role')) return { el: host, labelable: false };
  const inner = host.querySelector<HTMLElement>(LABELABLE);
  return inner ? { el: inner, labelable: true } : { el: host, labelable: false };
}

/**
 * Wraps a control bound with [formField].
 * It owns no data: it finds the projected [formField], reads its state,
 * and wires ids / aria itself.
 */
@Component({
  imports: [],
  selector: 'mrj-form-field',
  styleUrl: './form-field.scss',
  templateUrl: './form-field.html',
  host: {
    class: 'v-form-field',
    '[class.v-form-field--inline]': "layout() === 'inline'",
    '[class.v-form-field--invalid]': 'showError()',
    '[class.v-form-field--disabled]': 'disabled()',
  },
  encapsulation: ViewEncapsulation.None,
})
export class FormField {
  readonly label = input<string>();
  readonly hint = input<string>();
  readonly layout = input<'stack' | 'inline'>('stack');

  private readonly uid = `v-field-${nextId++}`;
  readonly labelId = `${this.uid}-label`;
  readonly hintId = `${this.uid}-hint`;
  readonly errorId = `${this.uid}-error`;
  /** Id the label points to. Keeps an id you set yourself on the control. */
  protected readonly controlId = signal(this.uid);

  private readonly control = contentChild(FormFieldAngular);
  private readonly state = computed(() => this.control()?.state());
  protected readonly customErrors = contentChildren(FormFieldError);

  protected readonly disabled = computed(() => this.state()?.disabled() ?? false);
  // From the schema's required() rule, so the star can't drift from validation
  protected readonly required = computed(() => this.state()?.required() ?? false);

  readonly showError = computed(() => {
    const s = this.state();
    return !!s && s.touched() && s.invalid();
  });

  hasError(kind: string): boolean {
    return (
      this.state()
        ?.errors()
        .some((e) => e.kind === kind) ?? false
    );
  }

  protected readonly defaultError = computed(() =>
    this.showError() ? (this.state()?.errors()[0]?.message ?? 'This value is not valid') : null,
  );

  private readonly describedBy = computed(() => {
    if (this.showError()) {
      const custom = this.customErrors();
      if (!custom.length) return this.errorId;
      return (
        custom
          .filter((e) => e.visible())
          .map((e) => e.id)
          .join(' ') || null
      );
    }
    return this.hint() ? this.hintId : null;
  });

  constructor() {
    // Runs after render so custom controls (combobox, etc.) have their inner input in the DOM
    afterRenderEffect(() => {
      const control = this.control();
      if (!control) return;

      const { el, labelable } = resolveTarget(control.element);

      if (!el.id) el.id = this.uid;
      this.controlId.set(el.id);

      if (!labelable) el.setAttribute('aria-labelledby', this.labelId);

      const describedBy = this.describedBy();
      if (describedBy) el.setAttribute('aria-describedby', describedBy);
      else el.removeAttribute('aria-describedby');
    });
  }
}

/**
 * Optional: <v-error kind="required">Name is required</v-error>
 * Without any, the field shows the message from the schema rule.
 */
@Component({
  selector: 'mrj-error',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content />',
  host: {
    class: 'v-form-field__error',
    role: 'alert',
    '[id]': 'id',
    '[hidden]': '!visible()',
  },
})
export class FormFieldError {
  readonly kind = input<string>();
  readonly id = `v-error-${nextId++}`;
  private readonly field = inject(FormField);

  readonly visible = computed(() => {
    const kind = this.kind();
    return this.field.showError() && (!kind || this.field.hasError(kind));
  });
}
