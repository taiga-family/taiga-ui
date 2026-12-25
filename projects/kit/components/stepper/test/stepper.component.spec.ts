import {ChangeDetectionStrategy, Component, input} from '@angular/core';
import {type ComponentFixture, TestBed} from '@angular/core/testing';
import {provideTaiga, type TuiOrientation} from '@taiga-ui/core';
import {TuiStepper} from '@taiga-ui/kit';

describe('Stepper', () => {
    @Component({
        imports: [TuiStepper],
        template: `
            <tui-stepper
                [attr.dir]="dir()"
                [orientation]="orientation()"
            >
                <button tuiStep>First</button>
                <button tuiStep>Second</button>
                <button tuiStep>Third</button>
            </tui-stepper>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Test {
        public readonly orientation = input<TuiOrientation>('horizontal');
        public readonly dir = input('ltr');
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

    function press(key: string): void {
        document.activeElement?.dispatchEvent(
            new KeyboardEvent('keydown', {key, bubbles: true, cancelable: true}),
        );
    }

    it.each([
        {dir: 'ltr', next: 'ArrowRight', previous: 'ArrowLeft'},
        {dir: 'rtl', next: 'ArrowLeft', previous: 'ArrowRight'},
    ])('moves focus in the visual direction in $dir', ({dir, next, previous}) => {
        fixture.componentRef.setInput('dir', dir);
        fixture.detectChanges();
        steps[1]?.focus();

        press(next);

        expect(document.activeElement).toBe(steps[2]);

        press(previous);
        press(previous);

        expect(document.activeElement).toBe(steps[0]);
    });

    it('keeps the vertical arrow keys in RTL', () => {
        fixture.componentRef.setInput('orientation', 'vertical');
        fixture.componentRef.setInput('dir', 'rtl');
        fixture.detectChanges();
        steps[1]?.focus();

        press('ArrowDown');

        expect(document.activeElement).toBe(steps[2]);

        press('ArrowUp');

        expect(document.activeElement).toBe(steps[1]);
    });
});
