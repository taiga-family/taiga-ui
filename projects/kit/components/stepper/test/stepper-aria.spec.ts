import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {TestBed} from '@angular/core/testing';
import {provideRouter, Router, RouterLink, RouterLinkActive} from '@angular/router';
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

    @Component({
        imports: [RouterLink, RouterLinkActive, TuiStepper],
        template: `
            <tui-stepper>
                <a
                    routerLink="/first"
                    ariaCurrentWhenActive="page"
                    routerLinkActive
                    tuiStep
                >
                    First
                </a>
                <a
                    routerLink="/second"
                    ariaCurrentWhenActive="page"
                    routerLinkActive
                    tuiStep
                >
                    Second
                </a>
                <a
                    routerLink="/third"
                    routerLinkActive
                    tuiStep
                >
                    Third
                </a>
            </tui-stepper>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Routed {}

    it('leaves routed steps to RouterLinkActive', async () => {
        TestBed.configureTestingModule({
            imports: [Routed],
            providers: [provideTaiga(), provideRouter([{path: '**', children: []}])],
        });

        const fixture = TestBed.createComponent(Routed);
        const element: HTMLElement = fixture.nativeElement;

        const navigate = async (url: string): Promise<Array<string | null>> => {
            await TestBed.inject(Router).navigateByUrl(url);
            await fixture.whenStable();
            fixture.detectChanges();

            return Array.from(element.querySelectorAll('a')).map((step) =>
                step.getAttribute('aria-current'),
            );
        };

        fixture.detectChanges();

        expect(await navigate('/first')).toEqual(['page', null, null]);
        expect(await navigate('/second')).toEqual([null, 'page', null]);
        expect(await navigate('/second?page=2')).toEqual([null, 'page', null]);
        expect(await navigate('/third')).toEqual([null, null, null]);
    });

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
