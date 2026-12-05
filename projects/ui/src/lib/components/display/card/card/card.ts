import { Component, input, output, ViewEncapsulation } from '@angular/core';

export type CardVariant = 'default' | 'outlined' | 'elevated' | 'ghost';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

@Component({
    imports: [],
    selector: 'mrj-card',
    styleUrl: './card.scss',
    templateUrl: './card.html',
    encapsulation: ViewEncapsulation.None,
})
export class Card {
    readonly variant = input<CardVariant>('default');
    readonly padding = input<CardPadding>('md');
    readonly interactable = input(false);

    readonly click = output();
}
