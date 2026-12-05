import { Component, input } from '@angular/core';

@Component({
    imports: [],
    selector: 'mrj-card mrj-card-header, mrj-card [cardHeader]',
    styleUrl: './card-header.scss',
    templateUrl: './card-header.html',
})
export class CardHeader {
    readonly title = input<string>();
    readonly description = input<string>();
}
