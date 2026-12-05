import { Component, signal } from '@angular/core';
import { CellRenderer, CellRendererParams } from 'ui';
import { TeamMember } from '../table-demo.types';

@Component({
    selector: 'app-member-cell',
    template: `
        @if (params(); as cell) {
            <div class="member-cell">
                <span class="member-cell__avatar">{{ initials(cell.data.name) }}</span>
                <span class="member-cell__details">
                    <span class="member-cell__name">{{ cell.data.name }}</span>
                    <span class="member-cell__email">{{ cell.data.email }}</span>
                </span>
            </div>
        }
    `,
    styles: `
        :host {
            display: block;
        }

        .member-cell {
            display: flex;
            align-items: center;
            gap: var(--space-3);
        }

        .member-cell__avatar {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 2rem;
            height: 2rem;
            border-radius: 50%;
            background: var(--primary);
            color: var(--on-primary);
            font-size: var(--text-xs);
            font-weight: var(--font-semibold);
        }

        .member-cell__details {
            display: flex;
            flex-direction: column;
            line-height: 1.25;
        }

        .member-cell__name {
            font-weight: var(--font-medium);
            color: var(--on-surface);
        }

        .member-cell__email {
            font-size: var(--text-xs);
            color: var(--on-surface);
            opacity: 0.7;
        }
    `,
})
export class MemberCellRenderer implements CellRenderer<TeamMember> {
    protected readonly params = signal<CellRendererParams<TeamMember> | null>(null);

    init(params: CellRendererParams<TeamMember>): void {
        this.params.set(params);
    }

    protected initials(name: string): string {
        return name
            .split(' ')
            .map((part) => part[0])
            .slice(0, 2)
            .join('')
            .toUpperCase();
    }
}
