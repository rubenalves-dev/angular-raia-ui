import {
    Component,
    ComponentRef,
    effect,
    input,
    Type,
    viewChild,
    ViewContainerRef,
} from '@angular/core';
import { CellRenderer, CellRendererParams } from '../utils/cell-renderer';
import { ColumnDef } from '../utils/column-def';

@Component({
    imports: [],
    selector: 'mrj-table-cell-host',
    styleUrl: './table-cell-host.scss',
    templateUrl: './table-cell-host.html',
})
export class TableCellHost<T> {
    readonly renderer = input.required<Type<CellRenderer<T>>>();
    readonly row = input.required<T>();
    readonly colDef = input.required<ColumnDef<T>>();

    private readonly container = viewChild.required('container', { read: ViewContainerRef });
    private componentRef: ComponentRef<any> | null = null;

    constructor() {
        effect(() => {
            const renderer = this.renderer();
            const row = this.row();
            const colDef = this.colDef();
            const container = this.container();

            container.clear();
            this.componentRef = null;

            this.componentRef = container.createComponent(renderer);
            const params: CellRendererParams<T> = {
                data: row,
                value: colDef.field ? row[colDef.field] : null,
                colDef,
                params: colDef.cellRendererParams,
            };

            const instance = this.componentRef.instance;
            if ('init' in instance && !!instance.init && typeof instance.init === 'function') {
                instance.init?.(params);
            } else {
                this.componentRef.setInput('params', params);
            }
        });
    }
}
