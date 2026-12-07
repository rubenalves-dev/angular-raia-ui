import { Type } from '@angular/core';
import { TableActionCell } from '../table-action-cell/table-action-cell';
import { ActionColumnOptions, ActionDef, DEFAULT_ACTION_COLUMN_OPTIONS } from './action-def';
import { CellRenderer } from './cell-renderer';

export type TableColumnStickyDirection = 'start' | 'end';

export interface ColumnDef<T> {
    field?: keyof T & string;
    header?: string;

    cellRenderer?: Type<CellRenderer<T>>;
    cellRendererParams?: Record<string, unknown>;

    valueFormatter?: (value: unknown, row: T) => string;

    width?: string;
    minWidth?: string;

    sticky?: TableColumnStickyDirection;

    // TODO: sortable, filterable, align, etc...
}

export class TableColumnBuilder<T> {
    private _cols: ColumnDef<T>[] = [];
    private _actions: ActionDef<T>[] = [];

    private _actionsConfig: ActionColumnOptions = DEFAULT_ACTION_COLUMN_OPTIONS;

    constructor(columns?: ColumnDef<T>[]) {
        this._cols = columns ?? [];
    }

    addColumn(col: ColumnDef<T>): this {
        this._cols.push(col);
        return this;
    }

    addColumns(cols: ColumnDef<T>[]): this {
        this._cols = cols;
        return this;
    }

    addAction(action: ActionDef<T>): this {
        this._actions.push(action);
        return this;
    }

    addActions(actions: ActionDef<T>[]): this {
        this._actions = actions;
        return this;
    }

    with(opts: ActionColumnOptions): this {
        this._actionsConfig = { ...DEFAULT_ACTION_COLUMN_OPTIONS, ...opts };
        return this;
    }

    build(): ColumnDef<T>[] {
        const columns = [...this._cols];
        if (this._actions.length > 0) {
            columns.push(this.buildActions());
        }
        return columns;
    }

    private buildActions(): ColumnDef<T> {
        return {
            header: this._actionsConfig.header,
            sticky: this._actionsConfig.sticky,
            width: this._actionsConfig.width,
            minWidth: this._actionsConfig.minWidth,
            cellRenderer: TableActionCell,
            cellRendererParams: {
                actions: this._actions,
            },
        };
    }
}
