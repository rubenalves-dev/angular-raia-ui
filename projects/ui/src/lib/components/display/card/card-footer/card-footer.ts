import { Component, input } from '@angular/core';

@Component({
    imports: [],
    selector: 'mrj-card mrj-card-footer, mrj-card [cardFooter]',
    styleUrl: './card-footer.scss',
    templateUrl: './card-footer.html',
})
export class CardFooter {
    readonly align = input<AlignSetting>('start');
}
