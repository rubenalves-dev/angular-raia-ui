import { TitleCasePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { TooltipContextService } from '../../../../services/tooltip-context/tooltip-context.service';
import { TableCellHost } from '../table-cell-host/table-cell-host';
import { ColumnDef } from '../utils/column-def';

@Component({
    imports: [TitleCasePipe, TableCellHost],
    providers: [TooltipContextService],
    selector: 'mrj-table',
    styleUrl: './table.scss',
    templateUrl: './table.html',
})
export class Table<T = unknown> {
    readonly data = input.required<T[]>();
    readonly columns = input.required<ColumnDef<T>[]>();

    readonly trackByFn = input<(item: T, index: number) => unknown>((item, index) => index);

    protected readonly hasStickyColumns = computed(() => this.columns().some((c) => c.sticky));

    getValue(row: T, col: ColumnDef<T>): unknown | null {
        return col.field ? row[col.field] : null;
    }

    trackColumn(col: ColumnDef<T>, index: number) {
        return col.field ?? index;
    }
}
