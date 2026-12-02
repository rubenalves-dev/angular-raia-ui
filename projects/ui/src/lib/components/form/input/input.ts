import { Component, computed, inject } from '@angular/core';
import { FormField } from '@angular/forms/signals';

@Component({
  imports: [],
  selector: 'input[mrjInput]',
  styleUrl: './input.scss',
  templateUrl: './input.html',
  host: {
    class: 'v-input',
    '[class.v-input--invalid]': 'state()?.invalid()',
    '[class.v-input--disabled]': 'state()?.disabled()',
  },
})
export class Input {
  protected readonly formField = inject(FormField, { self: true, optional: true });
  readonly state = computed(() => this.formField?.state());
}
