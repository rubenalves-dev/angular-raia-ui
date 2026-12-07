import { Component, signal } from '@angular/core';
import { ActionDef, Table, TableColumnBuilder } from 'ui';
import { MemberCellRenderer } from './renderers/member-cell-renderer';
import { ProgressCellRenderer } from './renderers/progress-cell-renderer';
import { StatusCellRenderer } from './renderers/status-cell-renderer';
import { TeamMember } from './table-demo.types';

const dateFormatter = new Intl.DateTimeFormat('en', { dateStyle: 'medium' });
const currencyFormatter = new Intl.NumberFormat('en', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
});

@Component({
    selector: 'app-table-demo',
    imports: [Table],
    styleUrl: './table-demo.scss',
    templateUrl: './table-demo.html',
})
export class TableDemo {
    protected readonly lastAction = signal<string | null>(null);

    protected readonly members: TeamMember[] = [
        {
            id: 1,
            name: 'Ada Lovelace',
            email: 'ada@example.com',
            role: 'Engineering',
            status: 'active',
            progress: 100,
            joined: '2024-01-15',
            salary: 148000,
        },
        {
            id: 2,
            name: 'Grace Hopper',
            email: 'grace@example.com',
            role: 'Engineering',
            status: 'active',
            progress: 82,
            joined: '2024-03-04',
            salary: 156000,
        },
        {
            id: 3,
            name: 'Alan Turing',
            email: 'alan@example.com',
            role: 'Research',
            status: 'invited',
            progress: 45,
            joined: '2024-06-21',
            salary: 172000,
        },
        {
            id: 4,
            name: 'Katherine Johnson',
            email: 'katherine@example.com',
            role: 'Product',
            status: 'active',
            progress: 67,
            joined: '2024-09-09',
            salary: 139000,
        },
        {
            id: 5,
            name: 'Linus Torvalds',
            email: 'linus@example.com',
            role: 'Engineering',
            status: 'suspended',
            progress: 23,
            joined: '2025-02-11',
            salary: 161000,
        },
    ];

    private readonly memberActions: ActionDef<TeamMember>[] = [
        {
            id: 'view',
            icon: 'eye',
            onClick: (row) => this.handleAction('View', row),
        },
        {
            id: 'edit',
            icon: 'pencil',
            onClick: (row) => this.handleAction('Edit', row),
        },
        {
            id: 'suspend',
            icon: 'ban',
            visible: (row) => row.status !== 'suspended',
            onClick: (row) => this.handleAction('Suspend', row),
        },
        {
            id: 'delete',
            icon: 'trash',
            variant: 'destructive',
            onClick: (row) => this.handleAction('Delete', row),
        },
    ];

    protected readonly basicColumns = new TableColumnBuilder<TeamMember>()
        .addColumn({ field: 'name', header: 'Member', width: '14rem' })
        .addColumn({ field: 'role' })
        .addColumn({ field: 'email', minWidth: '14rem' })
        .addColumn({ field: 'joined' })
        .addActions(this.memberActions)
        .build();

    protected readonly formatterColumns = new TableColumnBuilder<TeamMember>()
        .addColumn({ field: 'name', header: 'Member' })
        .addColumn({
            field: 'joined',
            header: 'Joined',
            valueFormatter: (value) => dateFormatter.format(new Date(String(value))),
        })
        .addColumn({
            field: 'salary',
            header: 'Salary',
            valueFormatter: (value) => currencyFormatter.format(Number(value)),
        })
        .addColumn({
            field: 'progress',
            header: 'Onboarding',
            valueFormatter: (value) => `${value}%`,
        })
        .addActions(this.memberActions)
        .build();

    protected readonly rendererColumns = new TableColumnBuilder<TeamMember>()
        .addColumn({
            field: 'name',
            header: 'Member',
            cellRenderer: MemberCellRenderer,
            width: '16rem',
        })
        .addColumn({
            field: 'status',
            header: 'Status',
            cellRenderer: StatusCellRenderer,
            width: '9rem',
        })
        .addColumn({
            field: 'progress',
            header: 'Onboarding',
            cellRenderer: ProgressCellRenderer,
            cellRendererParams: { label: 'Onboarding' },
            width: '12rem',
        })
        .addActions(this.memberActions)
        .build();

    protected readonly stickyColumns = new TableColumnBuilder<TeamMember>()
        .addColumn({ field: 'name', header: 'Member', sticky: 'start', width: '13rem' })
        .addColumn({ field: 'email', minWidth: '16rem' })
        .addColumn({ field: 'role', minWidth: '10rem' })
        .addColumn({ field: 'joined', minWidth: '10rem' })
        .addColumn({ field: 'progress', minWidth: '10rem' })
        .addColumn({ field: 'salary', minWidth: '10rem' })
        .addColumn({ field: 'status', header: 'Status', width: '9rem' })
        .addActions(this.memberActions)
        .with({ header: 'Actions', sticky: 'end', minWidth: '14rem' })
        .build();

    private handleAction(action: string, row: TeamMember) {
        this.lastAction.set(`${action} · ${row.name}`);
    }
}
