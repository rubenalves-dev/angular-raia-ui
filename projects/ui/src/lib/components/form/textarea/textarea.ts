import {
  afterRenderEffect,
  booleanAttribute,
  Component,
  computed,
  ElementRef,
  inject,
  input,
  ViewEncapsulation,
} from '@angular/core';
import { FormField } from '@angular/forms/signals';

export type TextareaResize = 'none' | 'vertical' | 'horizontal' | 'both';

@Component({
  imports: [],
  selector: 'textarea[mrjTextarea]',
  styleUrl: './textarea.scss',
  templateUrl: './textarea.html',
  host: {
    class: 'v-textarea',
    '[class.v-textarea--invalid]': 'state()?.invalid()',
    '[class.v-textarea--disabled]': 'state()?.disabled()',
    '[class.v-textarea--auto-resize]': 'autoResize()',
    '[attr.aria-invalid]': "state()?.invalid() ? 'true' : null",
    '[style.resize]': "autoResize() ? 'none' : resize()",
    '[attr.rows]': 'rows()',
    '(input)': 'fit()',
  },
  encapsulation: ViewEncapsulation.None,
})
export class Textarea {
  private readonly el = inject<ElementRef<HTMLTextAreaElement>>(ElementRef).nativeElement;
  protected readonly formField = inject(FormField, { self: true, optional: true });
  readonly state = computed(() => this.formField?.state());

  readonly rows = input<number>(3);
  readonly resize = input<TextareaResize>('vertical');
  readonly autoResize = input<boolean>(false, { transform: booleanAttribute });

  constructor() {
    afterRenderEffect(() => {
      this.state()?.value();
      this.autoResize();
      this.fit();
    });
  }

  private fit() {
    if (!this.autoResize()) return;
    this.el.style.height = 'auto';
    this.el.style.height = `${this.el.scrollHeight}px`;
  }
}
