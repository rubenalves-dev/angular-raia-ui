import { Component, computed, input } from '@angular/core';
import { Tooltip } from '../../../feedback/tooltip/tooltip';
import { Button } from '../../../primitive/button/button';
import { Icon } from '../../../primitive/icon/icon';
import { ActionDef } from '../utils/action-def';
import { CellRenderer, CellRendererParams } from '../utils/cell-renderer';

@Component({
    imports: [Button, Icon, Tooltip],
    selector: 'mrj-table-action-cell',
    styleUrl: './table-action-cell.scss',
    templateUrl: './table-action-cell.html',
})
export class TableActionCell<T> implements CellRenderer<T> {
    readonly params = input.required<CellRendererParams<T>>();

    readonly actions = computed(() => {
        const raw = this.params().params?.['actions'];
        if (typeof raw === 'function') {
            return raw(this.params().data) as ActionDef<T>[];
        }
        return (raw as ActionDef<T>[]) || [];
    });

    readonly visibleActions = computed(() => {
        return this.actions().filter((a) => {
            if (typeof a.visible === 'function') {
                return a.visible(this.params().data);
            }
            return !!a.visible;
        });
    });

    isDisabled(action: ActionDef<T>): boolean {
        if (typeof action.disabled === 'function') {
            return action.disabled(this.params().data);
        }
        return !!action.disabled;
    }

    handleClick(action: ActionDef<T>, event: MouseEvent) {
        action.onClick(this.params().data, event);
    }
}
