import { Component, computed, signal } from '@angular/core';
import { CellRenderer, CellRendererParams } from 'ui';
import { TeamMember } from '../table-demo.types';

@Component({
    selector: 'app-progress-cell',
    template: `
        @if (params()) {
            <div class="progress-cell">
                <div class="progress-cell__meta">
                    <span>{{ label() }}</span>
                    <span>{{ value() }}%</span>
                </div>
                <div
                    class="progress-cell__track"
                    role="progressbar"
                    [attr.aria-valuenow]="value()"
                    aria-valuemin="0"
                    aria-valuemax="100"
                >
                    <span
                        class="progress-cell__bar"
                        [style.width.%]="value()"
                        [class.progress-cell__bar--complete]="value() === 100"
                    ></span>
                </div>
            </div>
        }
    `,
    styles: `
        :host {
            display: block;
        }

        .progress-cell {
            display: flex;
            flex-direction: column;
            gap: var(--space-1);
            min-width: 8rem;
        }

        .progress-cell__meta {
            display: flex;
            justify-content: space-between;
            font-size: var(--text-xs);
            color: var(--on-surface);
        }

        .progress-cell__track {
            height: 0.375rem;
            overflow: hidden;
            border-radius: var(--radius-full, 999px);
            background: var(--border);
        }

        .progress-cell__bar {
            display: block;
            height: 100%;
            border-radius: inherit;
            background: var(--primary);
            transition: width var(--transition-fast);
        }

        .progress-cell__bar--complete {
            background: var(--success, var(--primary));
        }
    `,
})
export class ProgressCellRenderer implements CellRenderer<TeamMember> {
    protected readonly params = signal<CellRendererParams<TeamMember> | null>(null);

    protected readonly value = computed(() => Number(this.params()?.value ?? 0));
    protected readonly label = computed(
        () => (this.params()?.params?.['label'] as string | undefined) ?? 'Progress',
    );

    init(params: CellRendererParams<TeamMember>): void {
        this.params.set(params);
    }
}
