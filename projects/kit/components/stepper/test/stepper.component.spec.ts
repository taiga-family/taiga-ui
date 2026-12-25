import {ChangeDetectionStrategy, Component, input} from '@angular/core';
import {type ComponentFixture, TestBed} from '@angular/core/testing';
import {provideTaiga, type TuiOrientation} from '@taiga-ui/core';
import {TuiStepper} from '@taiga-ui/kit';

describe('Stepper', () => {
    @Component({
        imports: [TuiStepper],
        template: `
            <tui-stepper [orientation]="orientation()">
                <button tuiStep>First</button>
                <button tuiStep>Second</button>
                <button tuiStep>Third</button>
            </tui-stepper>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Test {
        public readonly orientation = input<TuiOrientation>('horizontal');
    }

    let fixture: ComponentFixture<Test>;
    let steps: readonly HTMLElement[];

    beforeEach(async () => {
        TestBed.configureTestingModule({
            imports: [Test],
            providers: [provideTaiga()],
        });
        await TestBed.compileComponents();

        fixture = TestBed.createComponent(Test);
        fixture.detectChanges();
        steps = Array.from(fixture.nativeElement.querySelectorAll('[tuiStep]'));
    });

    afterEach(() => document.body.removeAttribute('dir'));

    function press(key: string): void {
        document.activeElement?.dispatchEvent(
            new KeyboardEvent('keydown', {key, bubbles: true, cancelable: true}),
        );
    }

    it.each([
        {page: 'ltr', dir: 'ltr', next: 'ArrowRight', previous: 'ArrowLeft'},
        {page: 'ltr', dir: 'rtl', next: 'ArrowLeft', previous: 'ArrowRight'},
        {page: 'rtl', dir: 'ltr', next: 'ArrowRight', previous: 'ArrowLeft'},
    ])(
        'moves focus in the visual direction in $dir inside $page',
        ({page, dir, next, previous}) => {
            document.body.dir = page;
            fixture.nativeElement.dir = dir;
            steps[1]?.focus();

            press(next);

            expect(document.activeElement).toBe(steps[2]);

            press(previous);
            press(previous);

            expect(document.activeElement).toBe(steps[0]);
        },
    );

    it('keeps the vertical arrow keys in RTL', () => {
        fixture.componentRef.setInput('orientation', 'vertical');
        fixture.nativeElement.dir = 'rtl';
        fixture.detectChanges();
        steps[1]?.focus();

        press('ArrowDown');

        expect(document.activeElement).toBe(steps[2]);

        press('ArrowUp');

        expect(document.activeElement).toBe(steps[1]);
    });
});
