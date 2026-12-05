import { ColumnDef } from './column-def';

export interface CellRendererParams<T> {
    data: T;
    value: unknown;
    colDef: ColumnDef<T>;
    params?: Record<string, unknown>;
}

export interface CellRenderer<T = unknown> {
    init(params: CellRendererParams<T>): void;
    refresh?(params: CellRendererParams<T>): boolean;
}
