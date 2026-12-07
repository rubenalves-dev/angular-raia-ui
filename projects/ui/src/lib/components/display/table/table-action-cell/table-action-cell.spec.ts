import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TableActionCell } from './table-action-cell';

describe('TableActionCell', () => {
    let component: TableActionCell<unknown>;
    let fixture: ComponentFixture<TableActionCell<unknown>>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [TableActionCell],
        }).compileComponents();

        fixture = TestBed.createComponent(TableActionCell);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
