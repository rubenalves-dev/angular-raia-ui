import { Component, computed, effect, input, signal } from '@angular/core';
import { Icon } from '../../primitive/icon/icon';

export const AVATAR_SIZES = {
    xs: 24,
    sm: 32,
    md: 40,
    lg: 48,
    xl: 64,
} as const;

export type AvatarSize = keyof typeof AVATAR_SIZES | number;
export type AvatarShape = 'circle' | 'square';

@Component({
    imports: [Icon],
    selector: 'mrj-avatar',
    styleUrl: './avatar.scss',
    templateUrl: './avatar.html',
})
export class Avatar {
    readonly src = input<string>();
    readonly alt = input<string>();
    readonly name = input<string>();
    readonly initials = input<string>();
    readonly size = input<AvatarSize>('md');
    readonly shape = input<AvatarShape>('circle');

    protected readonly hasImageError = signal(false);

    protected readonly pixelSize = computed(() => {
        const size = this.size();
        return typeof size === 'number' ? size : AVATAR_SIZES[size];
    });

    protected readonly computedInitials = computed(() => {
        if (this.initials()) return this.initials()?.slice(0, 2).toUpperCase();

        const name = this.name();
        if (!name) return '';
        const parts = name.trim().split(/\s+/) ?? [];
        const first = parts[0];
        const last = parts[parts.length - 1];
        if (parts.length === 1 && first) return first.slice(0, 2).toUpperCase();
        if (first && last) return `${first[0] ?? ''}${last[0] ?? ''}`.toUpperCase();
        return '';
    });

    protected readonly showImage = computed(() => Boolean(this.src()) && !this.hasImageError());
    protected readonly fontSize = computed(
        () => `${Math.max(10, Math.round(this.pixelSize() * 0.38))}px`,
    );
    protected readonly iconSize = computed(() => Math.round(this.pixelSize() * 0.5));
    protected readonly classes = computed(() => ['v-avatar', `v-avatar--${this.shape()}`]);

    constructor() {
        effect(() => {
            this.hasImageError.set(false);
        });
    }
}
