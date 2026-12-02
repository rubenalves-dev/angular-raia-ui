import { Component, inject, input } from '@angular/core';
import { Placement } from '../../../primitives/create-position';
import { ToastService } from '../../../services/toast/toast.service';
import { Toast } from '../toast/toast';

export type ToastPlacement = Placement;

@Component({
  imports: [Toast],
  selector: 'mrj-toast-container',
  styleUrl: './toast-container.scss',
  templateUrl: './toast-container.html',
})
export class ToastContainer {
  private readonly toastService = inject(ToastService);

  protected readonly position = input<ToastPlacement>('bottom-end');
  protected readonly disabled = input<boolean>(false);

  readonly toastItems = this.toastService.items;

  dismiss(id?: string) {
    if (id) {
      this.toastService.dismiss(id);
    }
  }
}
