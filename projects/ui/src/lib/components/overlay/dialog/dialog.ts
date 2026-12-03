import { Component, ElementRef, input, output, viewChild } from '@angular/core';
import { Icon } from '../../primitive/icon/icon';

export type DialogSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

@Component({
  imports: [Icon],
  selector: 'mrj-dialog',
  styleUrl: './dialog.scss',
  templateUrl: './dialog.html',
})
export class Dialog {
  private dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  readonly size = input<DialogSize>('md');
  readonly title = input<string>();
  readonly description = input<string>();
  readonly role = input<'dialog' | 'alertdialog'>('dialog');
  readonly closeOnBackdrop = input(true);
  readonly closeOnEscape = input(true);
  readonly showCloseButton = input(true);

  readonly openOutput = output({ alias: 'open' });
  readonly closeOutput = output({ alias: 'close' });

  open() {
    const dialog = this.dialog().nativeElement;
    if (dialog.open) return;
    dialog.showModal();
    this.openOutput.emit();
  }

  close() {
    const dialog = this.dialog().nativeElement;
    if (!dialog.open) return;
    this.dialog().nativeElement.close();
  }

  protected onClose() {
    this.closeOutput.emit();
  }

  protected onCancel(event: Event) {
    if (!this.closeOnEscape()) {
      event.preventDefault();
    }
  }

  protected onBackdropClick(event: MouseEvent) {
    if (!this.closeOnBackdrop()) return;
    const dialog = this.dialog().nativeElement;
    if (!dialog || event.target !== dialog) return;

    const rect = dialog.getBoundingClientRect();
    const isInside =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;

    if (!isInside) {
      this.close();
    }
  }
}
