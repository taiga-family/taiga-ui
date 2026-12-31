import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {type ComponentFixture, TestBed} from '@angular/core/testing';
import {provideTaiga} from '@taiga-ui/core';
import {TuiHighlight} from '@taiga-ui/kit';

describe('TuiHighlight directive', () => {
    @Component({
        imports: [TuiHighlight],
        template: `
            <div
                id="ica"
                tuiHighlight="ica"
            >
                HAPICA
            </div>
            <div
                id="dong"
                tuiHighlight="dong"
            >
                ding
            </div>
            <div
                id="aaa"
                tuiHighlight="aaa"
                tuiHighlightColor="yellow"
            >
                aaabbb
            </div>
            <div
                id="unicode"
                [tuiHighlight]="needle()"
            >
                {{ text() }}
            </div>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Test {
        public readonly text = signal('');
        public readonly needle = signal('');
    }

    let fixture: ComponentFixture<Test>;

    beforeEach(async () => {
        TestBed.configureTestingModule({
            imports: [Test],
            providers: [provideTaiga()],
        });
        await TestBed.compileComponents();
        fixture = TestBed.createComponent(Test);

        fixture.detectChanges();
    });

    it('highlight is shown', () => {
        const element = document.querySelector('#ica')?.firstElementChild as HTMLElement;

        expect(element.style.display).toBe('block');
    });

    it('highlight is not shown', () => {
        const element = document.querySelector('#dong')?.firstElementChild as HTMLElement;

        expect(element.style.display).toBe('none');
    });

    it.each([
        ['İx', 'x', 1, 2],
        ['İx', 'i', 0, 1],
        ['i\u0307x', 'İ', 0, 2],
        ['aİ bİ c', 'c', 6, 7],
        ['İx', '\u0307', 0, 1],
        ['a😀x', 'x', 3, 4],
        ['😀İx', 'x', 3, 4],
    ])(
        'highlights %s with query %s using original node offsets',
        (text, query, start, end) => {
            fixture.componentInstance.text.set(text);
            fixture.detectChanges();

            const element = document.querySelector('#unicode')!;
            const node = [...element.childNodes].find((child) =>
                child.nodeValue?.includes(text),
            )!;

            const prefix = node.nodeValue!.indexOf(text);
            const startSpy = jest.spyOn(Range.prototype, 'setStart');
            const endSpy = jest.spyOn(Range.prototype, 'setEnd');

            try {
                fixture.componentInstance.needle.set(query);
                fixture.detectChanges();

                expect(startSpy).toHaveBeenCalledWith(node, prefix + start);
                expect(endSpy).toHaveBeenCalledWith(node, prefix + end);
                expect((element.firstElementChild as HTMLElement).style.display).toBe(
                    'block',
                );
            } finally {
                startSpy.mockRestore();
                endSpy.mockRestore();
            }
        },
    );

    it('highlight color is yellow', () => {
        const element = document.querySelector('#aaa')?.firstElementChild as HTMLElement;

        expect(element.style.background).toBe('yellow');
    });
});
