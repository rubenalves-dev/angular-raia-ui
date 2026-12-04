import { TestBed } from '@angular/core/testing';
import { TooltipContextService } from './tooltip-context.service';

describe('TooltipContextService', () => {
    let service: TooltipContextService;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(TooltipContextService);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });
});
