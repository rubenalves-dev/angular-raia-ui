import { Component, computed, input, output } from '@angular/core';
import { ToastItem, ToastVariant } from '../../../services/toast/toast.service';
import { Icon } from '../../primitive/icon/icon';
import { IconName } from '../../primitive/icon/icons';

@Component({
  imports: [Icon],
  selector: 'mrj-toast',
  styleUrl: './toast.scss',
  templateUrl: './toast.html',
})
export class Toast {
  readonly id = input<string>();
  readonly title = input<string>();
  readonly description = input<string>();
  readonly variant = input<ToastVariant>();
  readonly dismissable = input<boolean>();
  readonly item = input<ToastItem>();

  readonly dismiss = output<string>();

  protected readonly effectiveId = computed(() => this.item()?.id ?? this.id());
  protected readonly effectiveTitle = computed(() => this.item()?.title ?? this.title());
  protected readonly effectiveDescription = computed(
    () => this.item()?.description ?? this.description(),
  );
  protected readonly effectiveVariant = computed(
    () => this.item()?.variant ?? this.variant() ?? 'default',
  );
  protected readonly effectiveDismissable = computed(
    () => this.item()?.dismissable ?? this.dismissable() ?? false,
  );

  protected readonly VARIANT_ICONS: Record<ToastVariant, IconName> = {
    success: 'check',
    destructive: 'trash',
    warning: 'shield',
    info: 'activity',
    default: 'bell',
  };

  protected readonly iconName = computed<IconName>(
    () => this.VARIANT_ICONS[this.effectiveVariant()] ?? 'bell',
  );

  onDismiss() {
    this.dismiss.emit(this.effectiveId() ?? '');
  }
}
