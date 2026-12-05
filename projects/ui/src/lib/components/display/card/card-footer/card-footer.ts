import { Component, input } from '@angular/core';

@Component({
    imports: [],
    selector: 'mrj-card-footer, [cardFooter]',
    styleUrl: './card-footer.scss',
    templateUrl: './card-footer.html',
})
export class CardFooter {
    readonly align = input<AlignSetting>('start');
}
