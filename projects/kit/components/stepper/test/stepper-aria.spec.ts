import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {provideTaiga} from '@taiga-ui/core';
import {TuiStepper} from '@taiga-ui/kit';

describe('Stepper aria-current', () => {
    @Component({
        imports: [TuiStepper],
        template: `
            <tui-stepper [(activeItemIndex)]="index">
                <button tuiStep>First</button>
                <button tuiStep>Second</button>
                <button tuiStep>Third</button>
            </tui-stepper>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Test {
        public readonly index = signal(1);
    }

    it('marks the active step only', () => {
        TestBed.configureTestingModule({imports: [Test], providers: [provideTaiga()]});

        const fixture = TestBed.createComponent(Test);
        const element: HTMLElement = fixture.nativeElement;

        const getState = (): Array<string | null> => {
            fixture.detectChanges();

            return Array.from(element.querySelectorAll('button')).map((step) =>
                step.getAttribute('aria-current'),
            );
        };

        expect(getState()).toEqual([null, 'step', null]);

        element.querySelectorAll('button')[2]?.click();

        expect(getState()).toEqual([null, null, 'step']);

        fixture.componentInstance.index.set(0);

        expect(getState()).toEqual(['step', null, null]);
    });
});
