import { Component, input } from '@angular/core';

@Component({
    imports: [],
    selector: 'mrj-card-header, [cardHeader]',
    styleUrl: './card-header.scss',
    templateUrl: './card-header.html',
})
export class CardHeader {
    readonly title = input<string>();
    readonly description = input<string>();
}
