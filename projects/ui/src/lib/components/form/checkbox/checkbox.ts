import { Component, input, model, output } from '@angular/core';
import { FormCheckboxControl } from '@angular/forms/signals';
import { Icon } from '../../primitive/icon/icon';

@Component({
  imports: [Icon],
  selector: 'mrj-checkbox',
  styleUrl: './checkbox.scss',
  templateUrl: './checkbox.html',
})
export class Checkbox implements FormCheckboxControl {
  readonly checked = model<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly required = input<boolean>(false);
  readonly invalid = input<boolean>(false);

  readonly touch = output();

  toggle() {
    if (this.disabled()) return;
    this.checked.update((prev) => !prev);
  }

  onBlur(): void {
    this.touch.emit();
  }
}
