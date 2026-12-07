import { TitleCasePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Badge, BadgeVariant, CellRenderer, CellRendererParams } from 'ui';
import { TeamMember, TeamStatus } from '../table-demo.types';

const STATUS_VARIANTS: Record<TeamStatus, BadgeVariant> = {
    active: 'success',
    invited: 'info',
    suspended: 'destructive',
};

@Component({
    selector: 'app-status-cell',
    imports: [Badge, TitleCasePipe],
    template: `
        @if (status(); as value) {
            <mrj-badge [variant]="variant()">{{ value | titlecase }}</mrj-badge>
        }
    `,
})
export class StatusCellRenderer implements CellRenderer<TeamMember> {
    readonly params = input.required<CellRendererParams<TeamMember>>();

    protected readonly status = computed(() => this.params()?.value as TeamStatus | undefined);
    protected readonly variant = computed<BadgeVariant>(() => {
        const status = this.status();
        return status ? STATUS_VARIANTS[status] : 'default';
    });

    // init(params: CellRendererParams<TeamMember>): void {
    //     this.params.set(params);
    // }
}
