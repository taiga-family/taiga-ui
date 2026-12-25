import {TestBed} from '@angular/core/testing';
import {provideTaiga} from '@taiga-ui/core';
import {TuiFile} from '@taiga-ui/kit';

describe('TuiFile', () => {
    it('displays a file without an extension or a trailing dot', () => {
        TestBed.configureTestingModule({providers: [provideTaiga()]});

        const fixture = TestBed.createComponent(TuiFile);
        const element: HTMLElement = fixture.nativeElement;

        fixture.componentRef.setInput('file', {name: 'no-extension-file'});
        fixture.detectChanges();

        expect(element.querySelector('.t-name')?.textContent?.trim()).toBe(
            'no-extension-file',
        );
        expect(element.querySelector('.t-type')?.textContent?.trim()).toBe('');
    });
});
