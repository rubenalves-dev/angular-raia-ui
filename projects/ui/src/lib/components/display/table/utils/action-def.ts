import { ButtonVariant } from '../../../primitive/button/button';
import { IconName } from '../../../primitive/icon/icons';
import { ColumnDef } from './column-def';

export interface ActionDef<T> {
    id: string;
    label?: string;
    icon?: IconName;
    tooltip?: string;
    variant?: ButtonVariant;

    visible?: boolean | ((row: T) => boolean);
    disabled?: boolean | ((row: T) => boolean);

    onClick: (row: T, event: MouseEvent) => void;
    // TODO: onDoubleClick, onRightClick, etc...
}

export type ActionColumnOptions<T = unknown> = Omit<
    ColumnDef<T>,
    'field' | 'cellRenderer' | 'cellRenderParams' | 'valueFormatter'
>;

export const DEFAULT_ACTION_COLUMN_OPTIONS: ActionColumnOptions = {
    header: 'Actions',
    sticky: 'end',
};
