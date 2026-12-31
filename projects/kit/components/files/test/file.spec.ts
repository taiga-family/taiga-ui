import {type ComponentFixture, TestBed} from '@angular/core/testing';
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

    describe('object URL of an image preview', () => {
        const {createObjectURL, revokeObjectURL} = URL;
        const image = new File([''], 'image.png', {type: 'image/png'});
        const revoke = jest.fn();
        let fixture: ComponentFixture<TuiFile>;

        function getPreview(): string | null | undefined {
            const element: HTMLElement = fixture.nativeElement;

            return element.querySelector('img')?.getAttribute('src');
        }

        beforeEach(() => {
            let count = 0;

            revoke.mockClear();
            URL.createObjectURL = () => `blob:${++count}`;
            URL.revokeObjectURL = revoke;

            TestBed.configureTestingModule({providers: [provideTaiga()]});
            fixture = TestBed.createComponent(TuiFile);
            fixture.componentRef.setInput('size', 'l');
            fixture.componentRef.setInput('file', image);
            fixture.detectChanges();
        });

        afterEach(() => {
            URL.createObjectURL = createObjectURL;
            URL.revokeObjectURL = revokeObjectURL;
        });

        it('is kept while the preview is shown', () => {
            fixture.detectChanges();

            expect(getPreview()).toBe('blob:1');
            expect(revoke).not.toHaveBeenCalled();
        });

        it('is released when the file changes', () => {
            fixture.componentRef.setInput(
                'file',
                new File([''], 'another.png', {type: 'image/png'}),
            );
            fixture.detectChanges();

            expect(getPreview()).toBe('blob:2');
            expect(revoke.mock.calls).toEqual([['blob:1']]);
        });

        it('is released when the component is destroyed', () => {
            fixture.destroy();

            expect(revoke.mock.calls).toEqual([['blob:1']]);
        });

        it('is not released when it was provided from the outside', () => {
            fixture.componentRef.setInput('file', {name: 'image.png', src: 'blob:own'});
            fixture.detectChanges();
            revoke.mockClear();
            fixture.destroy();

            expect(revoke).not.toHaveBeenCalled();
        });
    });
});
