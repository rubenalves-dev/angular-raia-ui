import { Component, input, model, output } from '@angular/core';
import { FormCheckboxControl } from '@angular/forms/signals';

@Component({
  imports: [],
  selector: 'mrj-toggle',
  styleUrl: './toggle.scss',
  templateUrl: './toggle.html',
})
export class Toggle implements FormCheckboxControl {
  readonly checked = model<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly required = input<boolean>(false);
  readonly invalid = input<boolean>(false);

  readonly touch = output();

  toggle(): void {
    if (this.disabled()) return;
    this.checked.update((prev) => !prev);
  }

  onBlur(): void {
    this.touch.emit();
  }
}
