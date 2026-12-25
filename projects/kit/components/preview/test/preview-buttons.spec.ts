import {TestBed} from '@angular/core/testing';
import {provideTaiga} from '@taiga-ui/core';
import {TuiPreviewComponent} from '@taiga-ui/kit';

describe('Preview', () => {
    it('all buttons have accessible names', () => {
        TestBed.configureTestingModule({providers: [provideTaiga()]});

        const fixture = TestBed.createComponent(TuiPreviewComponent);
        const element: HTMLElement = fixture.nativeElement;

        fixture.componentRef.setInput('rotatable', true);
        fixture.detectChanges();

        const names = Array.from(element.querySelectorAll('button')).map((button) =>
            button.textContent?.trim(),
        );

        expect(names).toEqual(['Rotate', 'Zoom out', 'Zoom in', 'Reset']);
    });
});
