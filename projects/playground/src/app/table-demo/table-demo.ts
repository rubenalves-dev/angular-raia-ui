import { Component } from '@angular/core';
import { ColumnDef, Table } from 'ui';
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

    protected readonly basicColumns: ColumnDef<TeamMember>[] = [
        { field: 'name', header: 'Member', width: '14rem' },
        { field: 'role' },
        { field: 'email', minWidth: '14rem' },
        { field: 'joined' },
    ];

    protected readonly formatterColumns: ColumnDef<TeamMember>[] = [
        { field: 'name', header: 'Member' },
        {
            field: 'joined',
            header: 'Joined',
            valueFormatter: (value) => dateFormatter.format(new Date(String(value))),
        },
        {
            field: 'salary',
            header: 'Salary',
            valueFormatter: (value) => currencyFormatter.format(Number(value)),
        },
        { field: 'progress', header: 'Onboarding', valueFormatter: (value) => `${value}%` },
    ];

    protected readonly rendererColumns: ColumnDef<TeamMember>[] = [
        {
            field: 'name',
            header: 'Member',
            cellRenderer: MemberCellRenderer,
            width: '16rem',
        },
        {
            field: 'status',
            header: 'Status',
            cellRenderer: StatusCellRenderer,
            width: '9rem',
        },
        {
            field: 'progress',
            header: 'Onboarding',
            cellRenderer: ProgressCellRenderer,
            cellRendererParams: { label: 'Onboarding' },
            width: '12rem',
        },
    ];

    protected readonly stickyColumns: ColumnDef<TeamMember>[] = [
        { field: 'name', header: 'Member', sticky: 'start', width: '13rem' },
        { field: 'email', minWidth: '16rem' },
        { field: 'role', minWidth: '10rem' },
        { field: 'joined', minWidth: '10rem' },
        { field: 'progress', minWidth: '10rem' },
        { field: 'salary', minWidth: '10rem' },
        { field: 'status', header: 'Status', sticky: 'end', width: '9rem' },
    ];
}
