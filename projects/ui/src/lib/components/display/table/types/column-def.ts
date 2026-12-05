import { Type } from '@angular/core';
import { CellRenderer } from './cell-renderer';

export interface ColumnDef<T> {
    field: keyof T & string;
    header?: string;

    cellRenderer?: Type<CellRenderer<T>>;
    cellRendererParams?: Record<string, unknown>;

    valueFormatter?: (value: unknown, row: T) => string;

    width?: string;
    minWidth?: string;

    sticky?: 'start' | 'end';

    // TODO: sortable, filterable, align, etc...
}
