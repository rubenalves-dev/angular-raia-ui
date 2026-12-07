import { InputSignal } from '@angular/core';
import { ColumnDef } from './column-def';

export interface CellRendererParams<T> {
    data: T;
    value: unknown;
    colDef: ColumnDef<T>;
    params?: Record<string, unknown>;
}

export interface CellRenderer<T = unknown> {
    readonly params: InputSignal<CellRendererParams<T>>;
    init?: (params: CellRendererParams<T>) => void | undefined;
}
