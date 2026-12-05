import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TableCellHost } from './table-cell-host';

describe('TableCellHost', () => {
    let component: TableCellHost;
    let fixture: ComponentFixture<TableCellHost>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [TableCellHost],
        }).compileComponents();

        fixture = TestBed.createComponent(TableCellHost);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
